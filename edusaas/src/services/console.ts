// Super Admin console: platform staff login (MFA is mandatory), tenant management, plans and pricing.
// Every action checks a platform permission and writes the platform audit log.
import { hashPassword, newTotpSecret, signToken, totp, verifyPassword, verifyToken, verifyTotp } from '../lib/crypto';
import { badRequest, conflict, forbidden, notFound, unauthorized } from '../lib/errors';
import { hasPlatformPermission, type PlatformPermission } from '../domain/permissions';
import { transition, type SubState } from '../domain/subscription';
import { quote, type Cycle, type Slab, type CountryProfile, type CountryPrice } from '../domain/pricing';
import { platformAudit } from './audit';
import type { Deps } from './deps';

export type Staff = { id: string; email: string; permissions: string[] };

// ---------- staff accounts ----------
export async function createPlatformUser(deps: Deps, input: { email: string; name: string; password: string; roles: string[] }, actor: Staff | null) {
  if (actor) requirePlatform(actor, 'staff.manage');
  if (!input.password || input.password.length < 12) throw badRequest('weak_password', 'Staff passwords need at least 12 characters');
  return deps.control.transaction(async (tx) => {
    const u = await tx.query<{ id: string }>('INSERT INTO platform_user (email, name, password_hash) VALUES ($1, $2, $3) RETURNING id',
      [input.email.toLowerCase(), input.name, hashPassword(input.password)]);
    for (const r of input.roles) await tx.query('INSERT INTO platform_user_role (platform_user_id, role_id) VALUES ($1, $2)', [u.rows[0].id, r]);
    await platformAudit(tx, { actorKind: actor ? 'platform' : 'system', actorId: actor?.id ?? null, action: 'staff.created', target: input.email, detail: { roles: input.roles } });
    return { id: u.rows[0].id };
  });
}

async function staffPermissions(deps: Deps, staffId: string) {
  const r = await deps.control.query<{ permissions: string[] }>(
    'SELECT pr.permissions FROM platform_user_role ur JOIN platform_role pr ON pr.id = ur.role_id WHERE ur.platform_user_id = $1', [staffId]);
  return [...new Set(r.rows.flatMap((x) => x.permissions))];
}

// Outside production the current code is returned, like the signup OTP, so local demos work without a phone.
const devCodeFor = (deps: Deps) => (secret: string) => (deps.config.env !== 'production' ? { devCode: totp(secret, deps.now().getTime()) } : {});

/** Step 1: password. Staff without MFA get an enrolment secret and must confirm a code before any session. */
export async function consoleLogin(deps: Deps, input: { email: string; password: string; code?: string }) {
  const r = await deps.control.query<{ id: string; email: string; password_hash: string; mfa_secret: string | null; mfa_enabled: boolean; active: boolean }>(
    'SELECT id, email, password_hash, mfa_secret, mfa_enabled, active FROM platform_user WHERE email = $1', [String(input.email || '').toLowerCase()]);
  const u = r.rows[0];
  if (!u || !u.active || !verifyPassword(String(input.password || ''), u.password_hash)) throw unauthorized('Email or password is not correct');
  const devCode = devCodeFor(deps);

  if (!u.mfa_enabled) {
    let secret = u.mfa_secret;
    if (!secret) {
      secret = newTotpSecret();
      await deps.control.query('UPDATE platform_user SET mfa_secret = $2 WHERE id = $1', [u.id, secret]);
    }
    if (!input.code) {
      return { status: 'mfa_enrolment_required' as const, secret, otpauthUrl: `otpauth://totp/EduSaaS%20Console:${encodeURIComponent(u.email)}?secret=${secret}&issuer=EduSaaS%20Console`, ...devCode(secret) };
    }
    if (!verifyTotp(secret, input.code, deps.now().getTime())) throw unauthorized('The authenticator code is not correct');
    await deps.control.query('UPDATE platform_user SET mfa_enabled = true WHERE id = $1', [u.id]);
    await platformAudit(deps.control, { actorKind: 'platform', actorId: u.id, action: 'staff.mfa_enrolled' });
  } else {
    if (!input.code) return { status: 'mfa_required' as const, ...devCode(u.mfa_secret!) };
    if (!verifyTotp(u.mfa_secret!, input.code, deps.now().getTime())) throw unauthorized('The authenticator code is not correct');
  }
  await platformAudit(deps.control, { actorKind: 'platform', actorId: u.id, action: 'staff.login' });
  const token = signToken({ sub: u.id, aud: 'console' }, deps.config.consoleTokenSecret, 8 * 3600, deps.now().getTime());
  return { status: 'ok' as const, token };
}

export async function staffFromToken(deps: Deps, token: string | undefined): Promise<Staff> {
  if (!token) throw unauthorized();
  const p = verifyToken(token, deps.config.consoleTokenSecret, 'console', deps.now().getTime());
  if (!p) throw unauthorized('Console session expired');
  const r = await deps.control.query<{ id: string; email: string; active: boolean; mfa_enabled: boolean }>('SELECT id, email, active, mfa_enabled FROM platform_user WHERE id = $1', [p.sub]);
  const u = r.rows[0];
  if (!u || !u.active || !u.mfa_enabled) throw unauthorized('Console access is switched off');
  return { id: u.id, email: u.email, permissions: await staffPermissions(deps, u.id) };
}

export function requirePlatform(staff: Staff, p: PlatformPermission) {
  if (!hasPlatformPermission(staff.permissions, p)) throw forbidden('missing_platform_permission', `Needs platform permission ${p}`);
}

// ---------- tenants ----------
export async function listTenants(deps: Deps, staff: Staff, filter: { q?: string; state?: string } = {}) {
  requirePlatform(staff, 'tenants.view');
  const r = await deps.control.query(
    `SELECT t.id, t.name, t.subdomain, t.org_type, t.country, t.region, t.status, s.plan_id, s.state, s.trial_ends_at, t.created_at,
            (SELECT active_students FROM usage_snapshot u WHERE u.tenant_id = t.id ORDER BY day DESC LIMIT 1) AS active_students
       FROM tenant t JOIN subscription s ON s.tenant_id = t.id
      WHERE ($1::text IS NULL OR t.name ILIKE '%' || $1 || '%' OR t.subdomain ILIKE '%' || $1 || '%')
        AND ($2::text IS NULL OR s.state = $2)
      ORDER BY t.created_at DESC LIMIT 200`, [filter.q ?? null, filter.state ?? null]);
  return r.rows;
}

async function subOf(deps: Deps, tenantId: string) {
  const r = await deps.control.query<{ state: SubState; trial_ends_at: Date | null; plan_id: string }>('SELECT state, trial_ends_at, plan_id FROM subscription WHERE tenant_id = $1', [tenantId]);
  if (!r.rows[0]) throw notFound('Tenant not found');
  return r.rows[0];
}

/** Shorten or extend a trial: set a new end date (only while trialing). */
export async function setTrialEnd(deps: Deps, staff: Staff, tenantId: string, endsAt: Date) {
  requirePlatform(staff, 'trials.manage');
  const s = await subOf(deps, tenantId);
  if (s.state !== 'trialing') throw conflict('not_trialing', `Tenant is ${s.state}, not trialing`);
  if (isNaN(endsAt.getTime())) throw badRequest('invalid_date', 'Invalid end date');
  await deps.control.transaction(async (tx) => {
    await tx.query('UPDATE subscription SET trial_ends_at = $2, updated_at = $3 WHERE tenant_id = $1', [tenantId, endsAt, deps.now()]);
    await platformAudit(tx, { actorKind: 'platform', actorId: staff.id, action: 'trial.changed', tenantId, detail: { from: s.trial_ends_at, to: endsAt } });
  });
  return { tenantId, trialEndsAt: endsAt.toISOString() };
}

/** Free access for as long as the Super Admin chooses (endsAt null = no end date). Converts on first payment. */
export async function grantComplimentary(deps: Deps, staff: Staff, tenantId: string, input: { endsAt: Date | null; reason: string }) {
  requirePlatform(staff, 'complimentary.grant');
  if (!input.reason?.trim()) throw badRequest('reason_required', 'A reason is required');
  const s = await subOf(deps, tenantId);
  const next = transition(s.state, 'complimentary_granted');
  await deps.control.transaction(async (tx) => {
    await tx.query('UPDATE complimentary_grant SET revoked_at = $2 WHERE tenant_id = $1 AND revoked_at IS NULL', [tenantId, deps.now()]);
    await tx.query('INSERT INTO complimentary_grant (tenant_id, granted_by, starts_at, ends_at, reason) VALUES ($1, $2, $3, $4, $5)',
      [tenantId, staff.id, deps.now(), input.endsAt, input.reason.trim()]);
    await tx.query('UPDATE subscription SET state = $2, updated_at = $3 WHERE tenant_id = $1', [tenantId, next, deps.now()]);
    await platformAudit(tx, { actorKind: 'platform', actorId: staff.id, action: 'complimentary.granted', tenantId, detail: { from: s.state, endsAt: input.endsAt, reason: input.reason } });
  });
  return { tenantId, state: next };
}

/** Admin state changes that follow the lifecycle rules (suspend, reactivate, archive). */
export async function changeState(deps: Deps, staff: Staff, tenantId: string, event: 'suspend' | 'admin_reactivate' | 'archive', reason: string) {
  requirePlatform(staff, 'tenants.manage');
  if (!reason?.trim()) throw badRequest('reason_required', 'A reason is required');
  const s = await subOf(deps, tenantId);
  let next: SubState;
  try {
    next = transition(s.state, event);
  } catch (e) {
    throw conflict('invalid_transition', (e as Error).message);
  }
  await deps.control.transaction(async (tx) => {
    await tx.query('UPDATE subscription SET state = $2, updated_at = $3 WHERE tenant_id = $1', [tenantId, next, deps.now()]);
    await platformAudit(tx, { actorKind: 'platform', actorId: staff.id, action: `tenant.${event}`, tenantId, detail: { from: s.state, to: next, reason } });
  });
  return { tenantId, state: next };
}

// ---------- pricing ----------
export async function setSlabPrice(deps: Deps, staff: Staff, slabId: number, input: { monthlyUsdCents: number | null; annualUsdCents: number | null }) {
  requirePlatform(staff, 'pricing.manage');
  const ok = (v: number | null) => v === null || (Number.isInteger(v) && v >= 0);
  if (!ok(input.monthlyUsdCents) || !ok(input.annualUsdCents)) throw badRequest('invalid_price', 'Prices are whole USD cents');
  await deps.control.transaction(async (tx) => {
    const r = await tx.query('UPDATE price_slab SET monthly_usd_cents = $2, annual_usd_cents = $3 WHERE id = $1 RETURNING id', [slabId, input.monthlyUsdCents, input.annualUsdCents]);
    if (!r.rows.length) throw notFound('Slab not found');
    await platformAudit(tx, { actorKind: 'platform', actorId: staff.id, action: 'pricing.slab_changed', target: String(slabId), detail: input });
  });
}

export async function setCountryPrice(deps: Deps, staff: Staff, country: string, slabId: number, input: { monthlyMinor: number | null; annualMinor: number | null }) {
  requirePlatform(staff, 'pricing.manage');
  await deps.control.transaction(async (tx) => {
    await tx.query(
      `INSERT INTO country_price (country, slab_id, monthly_minor, annual_minor) VALUES ($1, $2, $3, $4)
       ON CONFLICT (country, slab_id) DO UPDATE SET monthly_minor = EXCLUDED.monthly_minor, annual_minor = EXCLUDED.annual_minor`,
      [country, slabId, input.monthlyMinor, input.annualMinor]);
    await platformAudit(tx, { actorKind: 'platform', actorId: staff.id, action: 'pricing.country_price_changed', target: `${country}/${slabId}`, detail: input });
  });
}

export async function recordExchangeRate(deps: Deps, currency: string, perUsd: number, source: string) {
  await deps.control.query('INSERT INTO exchange_rate (currency, per_usd, source, fetched_at) VALUES ($1, $2, $3, $4)', [currency, perUsd, source, deps.now()]);
}

/** Quote for a tenant from its latest active-student count (or a given count). Used for invoices and upgrade prompts. */
export async function quoteForTenant(deps: Deps, tenantId: string, opts: { students?: number; cycle?: Cycle } = {}) {
  const t = await deps.control.query<{ country: string; cycle: Cycle }>('SELECT t.country, s.cycle FROM tenant t JOIN subscription s ON s.tenant_id = t.id WHERE t.id = $1', [tenantId]);
  if (!t.rows[0]) throw notFound('Tenant not found');
  const country = (await deps.control.query<CountryProfile>('SELECT * FROM country_profile WHERE country = $1', [t.rows[0].country])).rows[0];
  const slabs = (await deps.control.query<Slab>('SELECT * FROM price_slab ORDER BY min_students')).rows;
  const countryPrices = (await deps.control.query<CountryPrice>('SELECT slab_id, monthly_minor, annual_minor FROM country_price WHERE country = $1', [country.country])).rows
    .map((p) => ({ slab_id: p.slab_id, monthly_minor: p.monthly_minor === null ? null : Number(p.monthly_minor), annual_minor: p.annual_minor === null ? null : Number(p.annual_minor) }));
  const rateRow = (await deps.control.query<{ per_usd: string; source: string }>('SELECT per_usd, source FROM exchange_rate WHERE currency = $1 ORDER BY fetched_at DESC LIMIT 1', [country.currency])).rows[0];
  let students = opts.students;
  if (students === undefined) {
    const u = await deps.control.query<{ active_students: number }>('SELECT active_students FROM usage_snapshot WHERE tenant_id = $1 ORDER BY day DESC LIMIT 1', [tenantId]);
    students = u.rows[0]?.active_students ?? 1;
  }
  return quote({ slabs, country, countryPrices, rate: rateRow ? { per_usd: Number(rateRow.per_usd), source: rateRow.source } : null, students, cycle: opts.cycle ?? t.rows[0].cycle });
}

export async function platformAuditLog(deps: Deps, staff: Staff, filter: { tenantId?: string } = {}) {
  requirePlatform(staff, 'audit.view');
  const r = await deps.control.query('SELECT * FROM platform_audit_log WHERE ($1::uuid IS NULL OR tenant_id = $1) ORDER BY id DESC LIMIT 200', [filter.tenantId ?? null]);
  return r.rows;
}
