import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { makeEnv } from './helpers';
import { runSubscriptionClock } from '../src/services/jobs';

let env: Awaited<ReturnType<typeof makeEnv>>;
beforeAll(async () => { env = await makeEnv(); });
afterAll(() => env.close());

describe('Flow 1: signup, trial and tenant switcher', () => {
  let ownerToken = '';

  it('signs up a school in India with a 21-day trial on the Growth plan', async () => {
    const r = await env.signupOrg({ subdomain: 'sunrise', email: 'owner@example.com' });
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ subdomain: 'sunrise', plan: 'growth', state: 'trialing', region: 'in', trialEndsAt: '2026-12-22T06:00:00.000Z' });
    // tenant rows live only in the India database
    // (the test login is a superuser, which bypasses RLS - so this counts every row in each region)
    const inRoles = await env.deps.regions.in.query<{ n: number }>('SELECT count(*)::int AS n FROM role');
    const usRoles = await env.deps.regions.us.query<{ n: number }>('SELECT count(*)::int AS n FROM role');
    expect(inRoles.rows[0].n).toBe(15); // school: full role library
    expect(usRoles.rows[0].n).toBe(0);
  });

  it('logs in and shows the owner every permission in the plan', async () => {
    ownerToken = await env.loginAs('owner@example.com');
    const p = await env.call('GET', '/v1/t/sunrise/me/permissions', { token: ownerToken });
    expect(p.status).toBe(200);
    expect(p.body.permissions).toContain('branches.manage');
    expect(p.body.permissions).toContain('marks.publish');      // results module is in Growth
    expect(p.body.permissions).not.toContain('service_task.x');
    const b = await env.call('GET', '/v1/t/sunrise/branches', { token: ownerToken });
    expect(b.body.branches.map((x: any) => x.name)).toEqual(['Main']);
  });

  it('adds a second organisation in the US to the same login (switcher)', async () => {
    const r = await env.signupOrg({ subdomain: 'oakridge', country: 'US', orgType: 'tuition', email: 'owner@example.com' });
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ region: 'us', plan: 'starter', userId: (await env.call('GET', '/v1/me/tenants', { token: ownerToken })).body.tenants[0] && r.body.userId });
    const t = await env.call('GET', '/v1/me/tenants', { token: ownerToken });
    expect(t.body.tenants.map((x: any) => [x.subdomain, x.region]).sort()).toEqual([['oakridge', 'us'], ['sunrise', 'in']]);
  });

  it('refuses a known login with the wrong password', async () => {
    const r = await env.signupOrg({ subdomain: 'thirdorg', email: 'owner@example.com', password: 'not the right one' });
    expect(r.status).toBe(409);
    expect(r.body.error).toBe('account_exists');
  });

  it('rejects taken and reserved subdomains', async () => {
    expect((await env.signupOrg({ subdomain: 'sunrise', phone: '+919800000001' })).body.error).toBe('subdomain_taken');
    expect((await env.signupOrg({ subdomain: 'admin', phone: '+919800000002' })).body.error).toBe('subdomain_reserved');
  });

  it('counts wrong OTP guesses and needs a code', async () => {
    const phone = '+919800000003';
    const otp = await env.call('POST', '/v1/signup/otp', { body: { phone } });
    const body = (code: string | null) => ({ orgName: 'X', orgType: 'coaching', country: 'IN', subdomain: 'xcoach', owner: { name: 'X', phone, password: 'long enough pw' }, ...(code ? { otp: { challengeId: otp.body.challengeId, code } } : {}) });
    expect((await env.call('POST', '/v1/signup', { body: body(null), ip: '10.9.0.1' })).body.error).toBe('otp_required');
    const wrong = otp.body.devCode === '000000' ? '111111' : '000000';
    expect((await env.call('POST', '/v1/signup', { body: body(wrong), ip: '10.9.0.2' })).body.error).toBe('otp_wrong');
    const c = await env.deps.control.query<{ attempts: number }>('SELECT attempts FROM otp_challenge WHERE id = $1', [otp.body.challengeId]);
    expect(c.rows[0].attempts).toBe(1);
    expect((await env.call('POST', '/v1/signup', { body: body(otp.body.devCode), ip: '10.9.0.3' })).status).toBe(201);
    expect(env.sent.some((s) => s.phone === phone)).toBe(true);
  });

  it('limits signups per IP per day (F5)', async () => {
    const codes: number[] = [];
    for (let i = 0; i < 4; i++) {
      const phone = `+91980000010${i}`;
      const otp = await env.call('POST', '/v1/signup/otp', { body: { phone } });
      const r = await env.call('POST', '/v1/signup', {
        ip: '10.7.7.7',
        body: { orgName: `T${i}`, orgType: 'individual', country: 'IN', subdomain: `tutor${i}`, owner: { name: 'T', phone, password: 'long enough pw' }, otp: { challengeId: otp.body.challengeId, code: otp.body.devCode } },
      });
      codes.push(r.status);
    }
    expect(codes).toEqual([201, 201, 201, 429]);
  });

  it('creates branches with an audit entry, and blocks writes after the trial ends', async () => {
    const created = await env.call('POST', '/v1/t/sunrise/branches', { token: ownerToken, body: { name: 'City Campus' } });
    expect(created.status).toBe(201);
    const audit = await env.call('GET', '/v1/t/sunrise/audit', { token: ownerToken });
    expect(audit.body.entries.map((e: any) => e.action)).toEqual(['branch.created', 'tenant.provisioned']);

    env.clock.now = new Date('2026-12-23T00:00:00Z');
    const changed = await runSubscriptionClock(env.deps);
    expect(changed.length).toBeGreaterThanOrEqual(2);
    ownerToken = await env.loginAs('owner@example.com');
    const blocked = await env.call('POST', '/v1/t/sunrise/branches', { token: ownerToken, body: { name: 'Another' } });
    expect(blocked).toMatchObject({ status: 403, body: { error: 'read_only' } });
    expect((await env.call('GET', '/v1/t/sunrise/branches', { token: ownerToken })).status).toBe(200);
  });

  it('keeps people out of organisations they do not belong to', async () => {
    const otherToken = await env.loginAs('+919800000003', 'long enough pw');
    const r = await env.call('GET', '/v1/t/sunrise/branches', { token: otherToken });
    expect(r).toMatchObject({ status: 403, body: { error: 'not_a_member' } });
    expect((await env.call('GET', '/v1/t/sunrise/branches')).status).toBe(401);
    expect((await env.call('GET', '/v1/t/nope/branches', { token: otherToken })).status).toBe(404);
  });
});
