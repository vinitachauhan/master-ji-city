// npm run demo - the full API on PGlite (PostgreSQL in WebAssembly), no Docker needed.
// Data is kept in edusaas/.demo-data between runs; delete that folder to start fresh.
// For trying the product locally only: development settings, demo logins printed below.
import { mkdirSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { pgliteDb } from './db/db';
import { migrateUp } from './db/migrate';
import { withTenant } from './db/tenant';
import { buildApp } from './app';
import { consoleOtpSender } from './config';
import { createPlatformUser, setCountryPrice, setSlabPrice } from './services/console';
import { signup, requestSignupOtp } from './services/signup';
import { runMetering } from './services/jobs';
import type { Deps } from './services/deps';

const DIR = '.demo-data';
mkdirSync(DIR, { recursive: true });
const open = async (name: string) => pgliteDb(await PGlite.create(`${DIR}/${name}`));

const deps: Deps = {
  control: await open('control'),
  regions: { in: await open('in'), us: await open('us') },
  config: { env: 'development', tokenSecret: 'demo-only-tenant-secret-not-for-production', consoleTokenSecret: 'demo-only-console-secret-not-for-production', sessionHours: 12 },
  otp: consoleOtpSender,
  now: () => new Date(),
};
await migrateUp(deps.control, 'control');
for (const db of Object.values(deps.regions)) await migrateUp(db, 'regional');

const DEMO = { adminEmail: 'admin@demo.local', adminPassword: 'demo-admin-password', leadEmail: 'lead@demo.local', leadPassword: 'demo-lead-password', ownerPhone: '+919812345678', ownerEmail: 'owner@demo.local', ownerPassword: 'demo-owner-password' };

const seeded = await deps.control.query('SELECT 1 FROM platform_user LIMIT 1');
if (!seeded.rows.length) {
  await createPlatformUser(deps, { email: DEMO.adminEmail, name: 'Demo Super Admin', password: DEMO.adminPassword, roles: ['super_admin'] }, null);
  // a second staff member, because support access needs someone other than the requester to approve
  await createPlatformUser(deps, { email: DEMO.leadEmail, name: 'Demo Support Lead', password: DEMO.leadPassword, roles: ['support_lead'] }, null);
  const staff = { id: (await deps.control.query<{ id: string }>('SELECT id FROM platform_user WHERE email = $1', [DEMO.adminEmail])).rows[0].id, email: DEMO.adminEmail, permissions: ['*'] };
  const slabs = (await deps.control.query<{ id: number }>('SELECT id FROM price_slab WHERE NOT custom ORDER BY min_students')).rows;
  const inr = [[4000, 40000], [3500, 35000], [3000, 30000], [2500, 25000]];
  const usd = [[150, 1500], [120, 1200], [100, 1000], [80, 800]];
  for (const [i, s] of slabs.entries()) {
    await setCountryPrice(deps, staff, 'IN', s.id, { monthlyMinor: inr[i][0], annualMinor: inr[i][1] });
    await setSlabPrice(deps, staff, s.id, { monthlyUsdCents: usd[i][0], annualUsdCents: usd[i][1] });
  }
  const otp = await requestSignupOtp(deps, DEMO.ownerPhone);
  const t = await signup(deps, {
    orgName: 'Sunrise Public School', orgType: 'school', country: 'IN', subdomain: 'sunrise', ip: '127.0.0.1',
    owner: { name: 'Demo Owner', email: DEMO.ownerEmail, phone: DEMO.ownerPhone, password: DEMO.ownerPassword },
    otp: { challengeId: otp.challengeId, code: (otp as any).devCode },
  });
  await withTenant(deps.regions.in, t.tenantId, async (tx) => {
    const b = (await tx.query<{ id: string }>('SELECT id FROM branch LIMIT 1')).rows[0].id;
    for (const cls of ['Class 5-A', 'Class 5-B', 'Class 6-A']) {
      const g = (await tx.query<{ id: string }>(`INSERT INTO grp (branch_id, kind, name) VALUES ($1, 'section', $2) RETURNING id`, [b, cls])).rows[0].id;
      for (let i = 1; i <= 12; i++) {
        const s = (await tx.query<{ id: string }>('INSERT INTO student (name) VALUES ($1) RETURNING id', [`${cls} student ${i}`])).rows[0].id;
        await tx.query('INSERT INTO enrolment (student_id, group_id, start_date) VALUES ($1, $2, $3)', [s, g, '2026-04-01']);
      }
    }
  });
  await runMetering(deps);
}

const app = buildApp(deps);
const port = Number(process.env.PORT || 4100);
await app.listen({ port, host: '127.0.0.1' });
console.log(`
EduSaaS demo API on http://localhost:${port}  (data in edusaas/${DIR})
  Console : ${DEMO.adminEmail} / ${DEMO.adminPassword}  (Super Admin)
            ${DEMO.leadEmail} / ${DEMO.leadPassword}  (Support Lead - approves support access)
            The authenticator code is shown on screen in demo mode.
  School  : ${DEMO.ownerEmail} / ${DEMO.ownerPassword}  -> organisation "sunrise"
  Signup codes are printed here.
`);
