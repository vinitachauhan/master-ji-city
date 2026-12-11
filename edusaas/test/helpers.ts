// Test environment: three in-process PostgreSQL databases (PGlite) - control, India, US - with the real
// migrations, a fixed clock, and an OTP sender that records codes.
import { PGlite } from '@electric-sql/pglite';
import { pgliteDb, type Db } from '../src/db/db';
import { migrateUp } from '../src/db/migrate';
import { buildApp } from '../src/app';
import { totp } from '../src/lib/crypto';
import { createPlatformUser } from '../src/services/console';
import type { Config, Deps } from '../src/services/deps';

export async function freshDb(kind: 'control' | 'regional'): Promise<Db> {
  const db = pgliteDb(await PGlite.create());
  await migrateUp(db, kind);
  return db;
}

export async function makeEnv(config: Partial<Config> = {}) {
  const clock = { now: new Date('2026-12-01T06:00:00Z') };
  const sent: { phone: string; code: string }[] = [];
  const deps: Deps = {
    control: await freshDb('control'),
    regions: { in: await freshDb('regional'), us: await freshDb('regional') },
    config: { env: 'test', tokenSecret: 'test-tenant-secret-0123456789abcdef', consoleTokenSecret: 'test-console-secret-0123456789abcdef', sessionHours: 12, ...config },
    otp: { send: async (phone, code) => void sent.push({ phone, code }) },
    now: () => clock.now,
  };
  const app = buildApp(deps);
  await app.ready();

  const call = async (method: string, url: string, opts: { token?: string; body?: unknown; ip?: string; host?: string } = {}) => {
    const r = await app.inject({
      method: method as any, url, payload: opts.body as any, remoteAddress: opts.ip ?? '10.0.0.1',
      headers: { ...(opts.token ? { authorization: `Bearer ${opts.token}` } : {}), ...(opts.host ? { host: opts.host } : {}) },
    });
    return { status: r.statusCode, body: r.body ? r.json() : null };
  };

  let ipCounter = 1;
  /** Full signup over HTTP with a fresh IP and the OTP that was "sent". */
  const signupOrg = async (o: { orgName?: string; orgType?: string; country?: string; subdomain: string; phone?: string; email?: string; password?: string }) => {
    const phone = o.phone ?? '+919812345678';
    const otp = await call('POST', '/v1/signup/otp', { body: { phone } });
    const r = await call('POST', '/v1/signup', {
      ip: `10.1.0.${ipCounter++}`,
      body: {
        orgName: o.orgName ?? 'Sunrise School', orgType: o.orgType ?? 'school', country: o.country ?? 'IN', subdomain: o.subdomain,
        owner: { name: 'Owner', email: o.email, phone, password: o.password ?? 'correct horse battery' },
        otp: { challengeId: otp.body.challengeId, code: otp.body.devCode },
      },
    });
    return r;
  };

  const loginAs = async (login: string, password = 'correct horse battery') => (await call('POST', '/v1/auth/login', { body: { login, password } })).body.token as string;

  /** Creates a staff member and logs in through MFA enrolment. */
  const secrets: Record<string, string> = {};
  const staffLogin = async (email: string, roles: string[]) => {
    await createPlatformUser(deps, { email, name: email, password: 'staff-password-123', roles }, null);
    const first = await call('POST', '/v1/console/login', { body: { email, password: 'staff-password-123' } });
    secrets[email] = first.body.secret;
    return staffRelogin(email);
  };
  /** Logs an enrolled staff member in again (console sessions last 8 hours). */
  const staffRelogin = async (email: string) => {
    const code = totp(secrets[email], clock.now.getTime());
    const ok = await call('POST', '/v1/console/login', { body: { email, password: 'staff-password-123', code } });
    return ok.body.token as string;
  };

  const close = async () => {
    await app.close();
    await deps.control.close();
    for (const d of Object.values(deps.regions)) await d.close();
  };

  return { deps, app, call, clock, sent, signupOrg, loginAs, staffLogin, staffRelogin, close };
}
