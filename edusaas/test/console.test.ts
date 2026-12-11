import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { makeEnv } from './helpers';
import { totp } from '../src/lib/crypto';
import { createPlatformUser } from '../src/services/console';
import { withTenant } from '../src/db/tenant';
import { runMetering, billableForPeriod } from '../src/services/jobs';

let env: Awaited<ReturnType<typeof makeEnv>>;
let admin = '';
let support = '';
let lead = '';
let ownerToken = '';
let inTenant = '';
let usTenant = '';
let ownerId = '';

beforeAll(async () => {
  env = await makeEnv();
  const a = await env.signupOrg({ subdomain: 'sunrise', email: 'owner@example.com' });
  const b = await env.signupOrg({ orgName: 'Maple Academy', subdomain: 'maple', country: 'US', email: 'us-owner@example.com', phone: '+14155550100' });
  inTenant = a.body.tenantId;
  usTenant = b.body.tenantId;
  ownerId = a.body.userId;
  ownerToken = await env.loginAs('owner@example.com');
  admin = await env.staffLogin('admin@platform.test', ['super_admin']);
  support = await env.staffLogin('agent@platform.test', ['support_agent']);
  lead = await env.staffLogin('lead@platform.test', ['support_lead']);
});
afterAll(() => env.close());

describe('console login', () => {
  it('requires MFA enrolment, then a code every time', async () => {
    await createPlatformUser(env.deps, { email: 'new@platform.test', name: 'New', password: 'staff-password-123', roles: ['finance'] }, null);
    const step1 = await env.call('POST', '/v1/console/login', { body: { email: 'new@platform.test', password: 'staff-password-123' } });
    expect(step1.body.status).toBe('mfa_enrolment_required');
    expect(step1.body.otpauthUrl).toMatch(/^otpauth:\/\/totp\//);
    const bad = await env.call('POST', '/v1/console/login', { body: { email: 'new@platform.test', password: 'staff-password-123', code: '000000' } });
    expect(bad.status).toBe(401);
    const ok = await env.call('POST', '/v1/console/login', { body: { email: 'new@platform.test', password: 'staff-password-123', code: totp(step1.body.secret, env.clock.now.getTime()) } });
    expect(ok.body.status).toBe('ok');
    const again = await env.call('POST', '/v1/console/login', { body: { email: 'new@platform.test', password: 'staff-password-123' } });
    expect(again.body).toMatchObject({ status: 'mfa_required' });
    expect((await env.call('POST', '/v1/console/login', { body: { email: 'new@platform.test', password: 'wrong-password' } })).status).toBe(401);
  });

  it('never returns the authenticator code in production', async () => {
    const prod = await makeEnv({ env: 'production' });
    await createPlatformUser(prod.deps, { email: 'p@platform.test', name: 'P', password: 'staff-password-123', roles: ['finance'] }, null);
    const r = await prod.call('POST', '/v1/console/login', { body: { email: 'p@platform.test', password: 'staff-password-123' } });
    expect(r.body.status).toBe('mfa_enrolment_required');
    expect(r.body.devCode).toBeUndefined();
    await prod.close();
  });

  it('keeps tenant and console tokens apart', async () => {
    expect((await env.call('GET', '/v1/console/me', { token: ownerToken })).status).toBe(401);
    expect((await env.call('GET', '/v1/t/sunrise/branches', { token: admin })).status).toBe(401);
  });

  it('answers only on the console host when one is set', async () => {
    const env2 = await makeEnv({ consoleHost: 'admin.edusaas.test' });
    expect((await env2.call('POST', '/v1/console/login', { body: {}, host: 'sunrise.edusaas.test' })).status).toBe(404);
    expect((await env2.call('POST', '/v1/console/login', { body: { email: 'x@y.z', password: 'nope' }, host: 'admin.edusaas.test' })).status).toBe(401);
    await env2.close();
  });
});

describe('tenant management', () => {
  it('lists tenants and filters them', async () => {
    const all = await env.call('GET', '/v1/console/tenants', { token: admin });
    expect(all.body.tenants.map((t: any) => t.subdomain).sort()).toEqual(['maple', 'sunrise']);
    const q = await env.call('GET', '/v1/console/tenants?q=sun', { token: support });
    expect(q.body.tenants).toHaveLength(1);
  });

  it('extends a trial', async () => {
    const r = await env.call('POST', `/v1/console/tenants/${inTenant}/trial`, { token: admin, body: { endsAt: '2027-01-31T00:00:00Z' } });
    expect(r.body.trialEndsAt).toBe('2027-01-31T00:00:00.000Z');
  });

  it('refuses actions the staff role does not allow', async () => {
    const r = await env.call('POST', `/v1/console/tenants/${inTenant}/complimentary`, { token: support, body: { reason: 'friend', endsAt: null } });
    expect(r).toMatchObject({ status: 403, body: { error: 'missing_platform_permission' } });
  });

  it('suspends and reactivates through the lifecycle rules', async () => {
    const s = await env.call('POST', `/v1/console/tenants/${inTenant}/state`, { token: admin, body: { event: 'suspend', reason: 'abuse report' } });
    expect(s.body.state).toBe('suspended');
    expect((await env.call('GET', '/v1/t/sunrise/branches', { token: ownerToken })).body.error).toBe('subscription_inactive');
    expect((await env.call('POST', `/v1/console/tenants/${inTenant}/state`, { token: admin, body: { event: 'suspend', reason: 'again' } })).body.error).toBe('invalid_transition');
    const r = await env.call('POST', `/v1/console/tenants/${inTenant}/state`, { token: admin, body: { event: 'admin_reactivate', reason: 'resolved' } });
    expect(r.body.state).toBe('active');
  });

  it('grants complimentary access with no end date', async () => {
    const r = await env.call('POST', `/v1/console/tenants/${usTenant}/complimentary`, { token: admin, body: { reason: 'pilot partner', endsAt: null } });
    expect(r.body.state).toBe('complimentary');
  });

  it('writes every action to the platform audit log', async () => {
    const r = await env.call('GET', `/v1/console/audit?tenantId=${inTenant}`, { token: admin });
    const actions = r.body.entries.map((e: any) => e.action);
    expect(actions).toEqual(expect.arrayContaining(['tenant.signup', 'trial.changed', 'tenant.suspend', 'tenant.admin_reactivate']));
    expect((await env.call('GET', '/v1/console/audit', { token: support })).status).toBe(403);
  });
});

describe('pricing and metering', () => {
  it('quotes India from the INR price book with GST, after metering', async () => {
    expect((await env.call('GET', `/v1/console/tenants/${inTenant}/quote`, { token: admin })).body.status).toBe('price_not_set');
    const slabs = await env.deps.control.query<{ id: number }>('SELECT id FROM price_slab ORDER BY min_students');
    expect((await env.call('PUT', `/v1/console/pricing/countries/IN/slabs/${slabs.rows[0].id}`, { token: admin, body: { monthlyMinor: 4000, annualMinor: 40000 } })).status).toBe(204);
    expect((await env.call('PUT', `/v1/console/pricing/slabs/${slabs.rows[0].id}`, { token: support, body: { monthlyUsdCents: 99, annualUsdCents: 990 } })).status).toBe(403);
    expect((await env.call('PUT', `/v1/console/pricing/slabs/${slabs.rows[0].id}`, { token: admin, body: { monthlyUsdCents: 99, annualUsdCents: 990 } })).status).toBe(204);

    // 3 active students, 1 demo student, 1 whose enrolment ended
    await withTenant(env.deps.regions.in, inTenant, async (tx) => {
      const b = (await tx.query<{ id: string }>('SELECT id FROM branch LIMIT 1')).rows[0].id;
      const g = (await tx.query<{ id: string }>(`INSERT INTO grp (branch_id, kind, name) VALUES ($1, 'class', '5-A') RETURNING id`, [b])).rows[0].id;
      const add = async (name: string, status: string, end: string | null) => {
        const s = (await tx.query<{ id: string }>('INSERT INTO student (name, status) VALUES ($1, $2) RETURNING id', [name, status])).rows[0].id;
        await tx.query('INSERT INTO enrolment (student_id, group_id, start_date, end_date) VALUES ($1, $2, $3, $4)', [s, g, '2026-11-01', end]);
      };
      await add('A', 'active', null); await add('B', 'active', null); await add('C', 'active', null);
      await add('Demo', 'demo', null); await add('Left', 'active', '2026-11-15');
    });
    const counts = await runMetering(env.deps, '2026-12-01');
    expect(counts[inTenant]).toBe(3);
    expect(counts[usTenant]).toBe(0);
    await env.deps.control.query(`INSERT INTO usage_snapshot (tenant_id, day, active_students) VALUES ($1, '2026-11-30', 4)`, [inTenant]);
    expect(await billableForPeriod(env.deps, inTenant, '2026-11-30', '2026-12-01')).toBe(4); // ceil((4 + 3) / 2)

    const q = await env.call('GET', `/v1/console/tenants/${inTenant}/quote`, { token: admin });
    expect(q.body).toMatchObject({ status: 'ok', currency: 'INR', students: 3, unitMinor: 4000, subtotalMinor: 12000, taxName: 'GST', taxMinor: 2160, totalMinor: 14160 });
    const us = await env.call('GET', `/v1/console/tenants/${usTenant}/quote?students=40&cycle=annual`, { token: admin });
    expect(us.body).toMatchObject({ status: 'ok', currency: 'USD', subtotalMinor: 39600 });
  });
});

describe('impersonation (support "log in as")', () => {
  const ask = (token: string, tenantId: string, extra: object = {}) =>
    env.call('POST', '/v1/console/impersonations', { token, body: { tenantId, targetUserId: ownerId, ticketRef: 'SUP-101', reason: 'Owner cannot see fee report', minutes: 15, ...extra } });

  it('needs a ticket, a reason and a time box', async () => {
    expect((await ask(support, inTenant, { ticketRef: '' })).body.error).toBe('ticket_required');
    expect((await ask(support, inTenant, { minutes: 600 })).body.error).toBe('invalid_minutes');
  });

  it('India tenant: request, second approval, start, use, end', async () => {
    const req = await ask(support, inTenant);
    expect(req.status).toBe(201);
    const id = req.body.id;
    expect((await env.call('POST', `/v1/console/impersonations/${id}/start`, { token: support })).body.error).toBe('invalid_state');
    expect((await env.call('POST', `/v1/console/impersonations/${id}/approve`, { token: support })).status).toBe(403);
    expect((await env.call('POST', `/v1/console/impersonations/${id}/approve`, { token: lead })).body.state).toBe('approved');
    expect((await env.call('POST', `/v1/console/impersonations/${id}/start`, { token: lead })).body.error).toBe('not_requester');

    const start = await env.call('POST', `/v1/console/impersonations/${id}/start`, { token: support });
    expect(start.body.subdomain).toBe('sunrise');
    const asOwner = start.body.token;
    const me = await env.call('GET', '/v1/t/sunrise/me/permissions', { token: asOwner });
    expect(me.body.impersonated).toBe(true);

    await env.call('POST', '/v1/t/sunrise/branches', { token: asOwner, body: { name: 'Support test branch' } });
    const audit = (await env.call('GET', '/v1/t/sunrise/audit', { token: ownerToken })).body.entries;
    expect(audit[0]).toMatchObject({ action: 'branch.created', actor_kind: 'platform' });
    expect(audit.map((e: any) => e.action)).toContain('impersonation.started');

    expect((await env.call('POST', `/v1/console/impersonations/${id}/end`, { token: support })).body.state).toBe('ended');
    expect((await env.call('GET', '/v1/t/sunrise/branches', { token: asOwner })).status).toBe(401);
  });

  it('a session stops working when its time box runs out', async () => {
    const id = (await ask(support, inTenant)).body.id;
    await env.call('POST', `/v1/console/impersonations/${id}/approve`, { token: lead });
    const tok = (await env.call('POST', `/v1/console/impersonations/${id}/start`, { token: support })).body.token;
    expect((await env.call('GET', '/v1/t/sunrise/branches', { token: tok })).status).toBe(200);
    const saved = env.clock.now;
    env.clock.now = new Date(saved.getTime() + 16 * 60_000);
    expect((await env.call('GET', '/v1/t/sunrise/branches', { token: tok })).status).toBe(401);
    env.clock.now = saved;
  });

  it('US tenant (F9): the tenant must approve too', async () => {
    const id = (await ask(support, usTenant, { targetUserId: (await env.deps.control.query<{ owner_user_id: string }>('SELECT owner_user_id FROM tenant WHERE id = $1', [usTenant])).rows[0].owner_user_id })).body.id;
    expect((await env.call('POST', `/v1/console/impersonations/${id}/approve`, { token: lead })).body.state).toBe('awaiting_tenant');
    expect((await env.call('POST', `/v1/console/impersonations/${id}/start`, { token: support })).body.error).toBe('invalid_state');
    const usOwner = await env.loginAs('us-owner@example.com');
    expect((await env.call('POST', `/v1/t/sunrise/impersonations/${id}/decision`, { token: ownerToken, body: { approve: true } })).body.error).toBe('not_found');
    const d = await env.call('POST', `/v1/t/maple/impersonations/${id}/decision`, { token: usOwner, body: { approve: true } });
    expect(d.body.state).toBe('approved');
    expect((await env.call('POST', `/v1/console/impersonations/${id}/start`, { token: support })).status).toBe(200);
    const audit = (await env.call('GET', '/v1/t/maple/audit', { token: usOwner })).body.entries.map((e: any) => e.action);
    expect(audit).toEqual(expect.arrayContaining(['impersonation.tenant_approved', 'impersonation.started']));
  });
});
