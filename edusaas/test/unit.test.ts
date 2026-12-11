import { describe, expect, it } from 'vitest';
import { transition, accessLevel } from '../src/domain/subscription';
import { quote, billableStudents, type Slab, type CountryProfile } from '../src/domain/pricing';
import { authorize, effectivePermissions } from '../src/domain/authorize';
import { signToken, verifyToken, totp, verifyTotp, base32Encode, hashPassword, verifyPassword } from '../src/lib/crypto';

describe('subscription state machine', () => {
  it('follows the lifecycle', () => {
    expect(transition('trialing', 'trial_expired')).toBe('read_only');
    expect(transition('read_only', 'payment_succeeded')).toBe('active');
    expect(transition('active', 'renewal_failed')).toBe('past_due');
    expect(transition('past_due', 'grace_expired')).toBe('read_only');
    expect(transition('trialing', 'complimentary_granted')).toBe('complimentary');
    expect(transition('complimentary', 'payment_succeeded')).toBe('active');
    expect(() => transition('trialing', 'renewal_failed')).toThrow();
    expect(() => transition('deleted', 'payment_succeeded')).toThrow();
  });
  it('maps states to access', () => {
    expect(accessLevel('past_due')).toBe('full');
    expect(accessLevel('read_only')).toBe('read');
    expect(accessLevel('suspended')).toBe('none');
  });
});

describe('pricing', () => {
  const slabs: Slab[] = [
    { id: 1, min_students: 1, max_students: 100, monthly_usd_cents: 100, annual_usd_cents: 1000, custom: false },
    { id: 2, min_students: 101, max_students: 500, monthly_usd_cents: 80, annual_usd_cents: null, custom: false },
    { id: 3, min_students: 501, max_students: null, monthly_usd_cents: null, annual_usd_cents: null, custom: true },
  ];
  const IN: CountryProfile = { country: 'IN', currency: 'INR', pricing_mode: 'fixed', rounding_minor: 1000, tax_name: 'GST', tax_rate_bp: 1800, rate_source: 'gateway' };
  const XX: CountryProfile = { country: 'XX', currency: 'EUR', pricing_mode: 'convert', rounding_minor: 100, tax_name: null, tax_rate_bp: 0, rate_source: 'ecb' };
  const US: CountryProfile = { country: 'US', currency: 'USD', pricing_mode: 'convert', rounding_minor: 100, tax_name: null, tax_rate_bp: 0, rate_source: 'none' };

  it('uses the fixed INR price book with GST (F4)', () => {
    const q = quote({ slabs, country: IN, countryPrices: [{ slab_id: 1, monthly_minor: 5000, annual_minor: null }], rate: null, students: 40, cycle: 'monthly' });
    expect(q).toMatchObject({ status: 'ok', currency: 'INR', unitMinor: 5000, subtotalMinor: 200000, taxMinor: 36000, totalMinor: 236000 });
  });
  it('reports a missing price instead of guessing', () => {
    expect(quote({ slabs, country: IN, countryPrices: [], rate: null, students: 40, cycle: 'monthly' }).status).toBe('price_not_set');
    expect(quote({ slabs, country: US, countryPrices: [], rate: null, students: 200, cycle: 'annual' }).status).toBe('price_not_set');
  });
  it('converts with the locked rate and rounds', () => {
    const q = quote({ slabs, country: XX, countryPrices: [], rate: { per_usd: 0.9234, source: 'ecb' }, students: 33, cycle: 'monthly' });
    expect(q).toMatchObject({ status: 'ok', subtotalMinor: 3000, rate: 0.9234 }); // 33 * 92.34 = 3047.22 -> 3000
    expect(quote({ slabs, country: XX, countryPrices: [], rate: null, students: 33, cycle: 'monthly' }).status).toBe('no_rate');
  });
  it('USD needs no rate; big tenants get a custom quote', () => {
    expect(quote({ slabs, country: US, countryPrices: [], rate: null, students: 150, cycle: 'monthly' })).toMatchObject({ status: 'ok', subtotalMinor: 12000 });
    expect(quote({ slabs, country: US, countryPrices: [], rate: null, students: 900, cycle: 'monthly' }).status).toBe('custom');
  });
  it('bills the rounded-up average of nightly counts (F2)', () => {
    expect(billableStudents([100, 101, 101])).toBe(101);
    expect(billableStudents([])).toBe(0);
  });
});

describe('authorize (Flow 3)', () => {
  const teacher = { roleKey: 'subject_teacher', permissions: ['attendance.mark', 'attendance.view'], scope: { type: 'group' as const, id: 'g1' } };
  const ctx = { state: 'active' as const, planModules: ['core', 'attendance'], grants: [teacher] };
  it('checks plan, role and scope in order', () => {
    expect(authorize(ctx, 'attendance.mark', { groupIds: ['g1', 'parent'] })).toEqual({ allowed: true, via: 'subject_teacher' });
    expect(authorize(ctx, 'attendance.mark', { groupIds: ['g2'] })).toEqual({ allowed: false, reason: 'out_of_scope' });
    expect(authorize(ctx, 'fees.collect')).toEqual({ allowed: false, reason: 'not_in_plan' });
    expect(authorize({ ...ctx, planModules: ['core', 'attendance', 'fees'] }, 'fees.collect')).toEqual({ allowed: false, reason: 'no_role' });
    expect(authorize({ ...ctx, state: 'read_only' }, 'attendance.mark', { groupIds: ['g1'] })).toEqual({ allowed: false, reason: 'read_only' });
    expect(authorize({ ...ctx, state: 'read_only' }, 'attendance.view', { groupIds: ['g1'] }).allowed).toBe(true);
    expect(authorize({ ...ctx, state: 'suspended' }, 'attendance.view').allowed).toBe(false);
    expect(authorize(ctx, 'made.up')).toEqual({ allowed: false, reason: 'unknown_permission' });
  });
  it('lists effective permissions for menus', () => {
    expect(effectivePermissions({ ...ctx, state: 'read_only' })).toEqual(['attendance.view']);
  });
});

describe('crypto', () => {
  it('signs and verifies tokens with audience and expiry', () => {
    const t = signToken({ sub: 'u1', aud: 'tenant-app' }, 's1', 60, 1_000_000);
    expect(verifyToken(t, 's1', 'tenant-app', 1_000_000)?.sub).toBe('u1');
    expect(verifyToken(t, 's1', 'console', 1_000_000)).toBeNull();
    expect(verifyToken(t, 's2', 'tenant-app', 1_000_000)).toBeNull();
    expect(verifyToken(t, 's1', 'tenant-app', 1_000_000 + 61_000)).toBeNull();
    expect(verifyToken(t.slice(0, -2) + 'xx', 's1', 'tenant-app', 1_000_000)).toBeNull();
  });
  it('matches the RFC 6238 TOTP test vector', () => {
    const secret = base32Encode(Buffer.from('12345678901234567890'));
    expect(totp(secret, 59_000, 30, 8)).toBe('94287082');
    expect(verifyTotp(secret, totp(secret, 1_111_111_109_000), 1_111_111_109_000 + 30_000)).toBe(true);
    expect(verifyTotp(secret, '000000', 1_111_111_109_000)).toBe(false);
  });
  it('hashes passwords', () => {
    const h = hashPassword('secret-pass');
    expect(verifyPassword('secret-pass', h)).toBe(true);
    expect(verifyPassword('wrong', h)).toBe(false);
  });
});
