import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { makeEnv } from './helpers';
import { recordPayment, recordRenewalFailed, refreshRates } from '../src/services/billing';
import { runSubscriptionClock } from '../src/services/jobs';
import { flagOn, bucket } from '../src/domain/flags';

let env: Awaited<ReturnType<typeof makeEnv>>;
let tenant = '';
let ownerToken = '';
let admin = '';
let finance = '';
const state = async () => (await env.deps.control.query<{ state: string }>('SELECT state FROM subscription WHERE tenant_id = $1', [tenant])).rows[0].state;
const pay = (ref: string, extra: object = {}) => recordPayment(env.deps, tenant, {
  gateway: 'razorpay', gatewayRef: ref, currency: 'INR', amountMinor: 236000,
  periodStart: env.clock.now, periodEnd: new Date(env.clock.now.getTime() + 30 * 86_400_000), ...extra,
});

beforeAll(async () => {
  env = await makeEnv();
  tenant = (await env.signupOrg({ subdomain: 'sunrise', email: 'owner@example.com' })).body.tenantId;
  ownerToken = await env.loginAs('owner@example.com');
  admin = await env.staffLogin('admin@platform.test', ['super_admin']);
  finance = await env.staffLogin('fin@platform.test', ['finance']);
});
afterAll(() => env.close());

describe('payments and dunning', () => {
  it('a payment during the trial makes the tenant active, once per gateway reference', async () => {
    expect((await pay('pay_1')).state).toBe('active');
    expect(await pay('pay_1')).toMatchObject({ duplicate: true, state: 'active' });
    await expect(pay('pay_2', { currency: 'USD' })).rejects.toMatchObject({ code: 'wrong_currency' });
    const n = await env.deps.control.query<{ n: number }>('SELECT count(*)::int AS n FROM payment WHERE tenant_id = $1', [tenant]);
    expect(n.rows[0].n).toBe(1);
  });

  it('a failed renewal starts the grace period; after it the tenant is read-only', async () => {
    expect((await recordRenewalFailed(env.deps, tenant)).state).toBe('past_due');
    expect((await recordRenewalFailed(env.deps, tenant)).state).toBe('past_due'); // retry failed again
    expect((await env.call('POST', '/v1/t/sunrise/branches', { token: ownerToken, body: { name: 'Still works' } })).status).toBe(201);

    env.clock.now = new Date(env.clock.now.getTime() + 9 * 86_400_000); // Growth grace = 10 days
    await runSubscriptionClock(env.deps);
    expect(await state()).toBe('past_due');
    env.clock.now = new Date(env.clock.now.getTime() + 2 * 86_400_000);
    await runSubscriptionClock(env.deps);
    expect(await state()).toBe('read_only');
  });

  it('read-only for 60 days means suspended; paying brings it straight back', async () => {
    env.clock.now = new Date(env.clock.now.getTime() + 61 * 86_400_000);
    await runSubscriptionClock(env.deps);
    expect(await state()).toBe('suspended');
    expect((await pay('pay_3')).state).toBe('active');
    const sub = await env.deps.control.query<{ past_due_since: Date | null }>('SELECT past_due_since FROM subscription WHERE tenant_id = $1', [tenant]);
    expect(sub.rows[0].past_due_since).toBeNull();
  });

  it('Finance records an offline payment from the console; support cannot', async () => {
    const support = await env.staffLogin('agent@platform.test', ['support_agent']);
    finance = await env.staffRelogin('fin@platform.test');
    admin = await env.staffRelogin('admin@platform.test');
    ownerToken = await env.loginAs('owner@example.com');
    const body = { method: 'neft', reference: 'UTR123', currency: 'INR', amountMinor: 236000, periodStart: '2027-03-01T00:00:00Z', periodEnd: '2027-04-01T00:00:00Z' };
    expect((await env.call('POST', `/v1/console/tenants/${tenant}/payments`, { token: support, body })).status).toBe(403);
    const r = await env.call('POST', `/v1/console/tenants/${tenant}/payments`, { token: finance, body });
    expect(r).toMatchObject({ status: 200, body: { state: 'active', duplicate: false } });
    const bad = await env.call('POST', `/v1/console/tenants/${tenant}/payments`, { token: finance, body: { ...body, reference: 'UTR124', periodEnd: '2027-02-01T00:00:00Z' } });
    expect(bad.body.error).toBe('invalid_period');
  });
});

describe('exchange rates', () => {
  it('stores rates only for converted currencies and skips bad values', async () => {
    expect(await refreshRates(env.deps, async () => ({}), 'test')).toEqual({}); // IN is fixed, US is USD
    await env.deps.control.query(`INSERT INTO country_profile (country, name, currency, region, timezone, pricing_mode, rounding_minor, tax_name, tax_rate_bp, rate_source)
      VALUES ('AE', 'UAE', 'AED', 'in', 'Asia/Dubai', 'convert', 100, 'VAT', 500, 'ecb')`);
    expect(await refreshRates(env.deps, async () => ({ AED: 3.6725 }), 'ecb')).toEqual({ AED: 3.6725 });
    expect(await refreshRates(env.deps, async () => ({ AED: -1 }), 'ecb')).toEqual({});
  });
});

describe('feature flags', () => {
  it('evaluates named tenants, filters and a stable rollout bucket', () => {
    const base = { key: 'new_dashboard', enabled: true, plans: [], org_types: [], tenants: [], percent: 100 };
    const t = { tenantId: 'a1b2c3d4-0000-4000-8000-000000000001', planId: 'growth', orgType: 'school' };
    expect(flagOn(base, t)).toBe(true);
    expect(flagOn({ ...base, enabled: false }, t)).toBe(false);
    expect(flagOn({ ...base, enabled: false, tenants: [t.tenantId] }, t)).toBe(true);
    expect(flagOn({ ...base, plans: ['enterprise'] }, t)).toBe(false);
    expect(flagOn({ ...base, org_types: ['coaching'] }, t)).toBe(false);
    expect(flagOn({ ...base, percent: 0 }, t)).toBe(false);
    expect(bucket('x', t.tenantId)).toBe(bucket('x', t.tenantId));
    const on = Array.from({ length: 1000 }, (_, i) => flagOn({ ...base, percent: 30 }, { ...t, tenantId: `t-${i}` })).filter(Boolean).length;
    expect(on).toBeGreaterThan(220);
    expect(on).toBeLessThan(380);
  });

  it('is managed in the console and reaches the tenant app', async () => {
    expect((await env.call('PUT', '/v1/console/flags/new_dashboard', { token: finance, body: { enabled: true } })).status).toBe(403);
    expect((await env.call('PUT', '/v1/console/flags/new_dashboard', { token: admin, body: { enabled: true, plans: ['growth'] } })).status).toBe(204);
    expect((await env.call('PUT', '/v1/console/flags/beta_lms', { token: admin, body: { enabled: true, plans: ['enterprise'] } })).status).toBe(204);
    expect((await env.call('PUT', '/v1/console/flags/Bad Key', { token: admin, body: {} })).status).toBe(400);
    const me = await env.call('GET', '/v1/t/sunrise/me/permissions', { token: ownerToken });
    expect(me.body.flags).toEqual(['new_dashboard']);
    expect((await env.call('GET', '/v1/console/flags', { token: admin })).body.flags).toHaveLength(2);
  });
});
