// Flow 1 - self-signup, provisioning and trial.
// Control plane first (login, tenant, subscription, switcher index), then the tenant's region
// (default branch, roles for the org type, owner membership). The two databases cannot share one
// transaction, so the tenant stays 'provisioning' until the regional step succeeds, and is marked
// 'failed' (for the cleanup job and support) if it does not.
import type { Queryable } from '../db/db';
import { withTenant } from '../db/tenant';
import { hashPassword, verifyPassword, newOtpCode, hashCode } from '../lib/crypto';
import { badRequest, conflict, tooMany, AppError } from '../lib/errors';
import { ORG_TYPES, defaultRolesFor, type OrgType } from '../domain/orgTypes';
import { platformAudit, tenantAudit } from './audit';
import { getSetting, regionDb, type Deps } from './deps';

const PHONE = /^\+[1-9]\d{7,14}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBDOMAIN = /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/;
const OTP_MINUTES = 10;
const OTP_MAX_ATTEMPTS = 5;

type TrialLimits = { max_signups_per_ip_per_day: number; owner_phone_otp: boolean; sms_credits: number; whatsapp_credits: number; recording: boolean; live_minutes: number };

export async function requestSignupOtp(deps: Deps, phone: string) {
  if (!PHONE.test(phone)) throw badRequest('invalid_phone', 'Phone must be in international format, e.g. +919812345678');
  const code = newOtpCode();
  const expires = new Date(deps.now().getTime() + OTP_MINUTES * 60_000);
  const r = await deps.control.query<{ id: string }>(
    `INSERT INTO otp_challenge (phone, purpose, code_hash, expires_at) VALUES ($1, 'signup', $2, $3) RETURNING id`,
    [phone, hashCode(code), expires],
  );
  await deps.otp.send(phone, code, 'signup');
  return { challengeId: r.rows[0].id, ...(deps.config.env !== 'production' ? { devCode: code } : {}) };
}

async function consumeOtp(q: Queryable, now: Date, challengeId: string, phone: string, code: string) {
  const r = await q.query<{ id: string; code_hash: string; attempts: number; expires_at: Date; consumed_at: Date | null }>(
    `SELECT id, code_hash, attempts, expires_at, consumed_at FROM otp_challenge WHERE id = $1 AND phone = $2 AND purpose = 'signup' FOR UPDATE`,
    [challengeId, phone],
  );
  const c = r.rows[0];
  if (!c || c.consumed_at || new Date(c.expires_at) <= now || c.attempts >= OTP_MAX_ATTEMPTS) throw badRequest('otp_invalid', 'The code has expired. Ask for a new one.');
  await q.query('UPDATE otp_challenge SET attempts = attempts + 1 WHERE id = $1', [c.id]);
  if (hashCode(String(code)) !== c.code_hash) throw badRequest('otp_wrong', 'The code is not correct.');
  await q.query('UPDATE otp_challenge SET consumed_at = $2 WHERE id = $1', [c.id, now]);
}

export type SignupInput = {
  orgName: string;
  orgType: OrgType;
  country: string;
  subdomain: string;
  owner: { name: string; email?: string; phone: string; password: string };
  otp?: { challengeId: string; code: string };
  ip: string;
};

export async function signup(deps: Deps, input: SignupInput) {
  const now = deps.now();
  const { owner } = input;
  const subdomain = String(input.subdomain || '').toLowerCase();
  const email = owner.email ? owner.email.trim().toLowerCase() : null;

  // ---- validation ----
  if (!input.orgName?.trim()) throw badRequest('org_name_required', 'Organisation name is required');
  if (!ORG_TYPES.includes(input.orgType)) throw badRequest('invalid_org_type', `Org type must be one of ${ORG_TYPES.join(', ')}`);
  if (!SUBDOMAIN.test(subdomain)) throw badRequest('invalid_subdomain', 'Subdomain: 3-40 lowercase letters, digits or hyphens');
  if (!owner?.name?.trim()) throw badRequest('owner_name_required', 'Owner name is required');
  if (!PHONE.test(owner.phone || '')) throw badRequest('invalid_phone', 'Owner phone must be in international format');
  if (email && !EMAIL.test(email)) throw badRequest('invalid_email', 'Email is not valid');
  if (!owner.password || owner.password.length < 10) throw badRequest('weak_password', 'Password must be at least 10 characters');

  const reserved = await getSetting<string[]>(deps.control, 'reserved_subdomains', []);
  if (reserved.includes(subdomain)) throw badRequest('subdomain_reserved', 'This subdomain is reserved');
  const limits = await getSetting<TrialLimits>(deps.control, 'trial_limits', { max_signups_per_ip_per_day: 3, owner_phone_otp: true } as TrialLimits);

  // ---- review F5: per-IP signup limit ----
  const dayAgo = new Date(now.getTime() - 24 * 3600_000);
  const attempts = await deps.control.query<{ n: number }>('SELECT count(*)::int AS n FROM signup_attempt WHERE ip = $1 AND at > $2', [input.ip, dayAgo]);
  if (attempts.rows[0].n >= limits.max_signups_per_ip_per_day) throw tooMany('Too many signups from this network today. Contact support.');
  await deps.control.query('INSERT INTO signup_attempt (ip, at) VALUES ($1, $2)', [input.ip, now]);

  const countryRow = await deps.control.query<{ country: string; region: string; timezone: string; currency: string }>(
    'SELECT country, region, timezone, currency FROM country_profile WHERE country = $1', [input.country]);
  const country = countryRow.rows[0];
  if (!country) throw badRequest('country_not_supported', 'We do not serve this country yet');
  const db = regionDb(deps, country.region);

  const planByType = await getSetting<Record<string, string>>(deps.control, 'default_plan_by_org_type', {});
  const planId = planByType[input.orgType] ?? 'starter';
  const trialDays = await getSetting<number>(deps.control, 'trial_default_days', 21);
  const trialEnds = new Date(now.getTime() + trialDays * 86_400_000);
  // review F9: tenants that must approve support impersonation first
  const requireImpApproval = country.country === 'US' || planId === 'enterprise';

  const taken = await deps.control.query('SELECT 1 FROM tenant WHERE subdomain = $1', [subdomain]);
  if (taken.rows.length) throw conflict('subdomain_taken', 'This subdomain is already taken');

  // OTP is checked outside the main transaction, so a wrong guess still counts as an attempt.
  if (limits.owner_phone_otp) {
    if (!input.otp) throw badRequest('otp_required', 'Verify the owner phone with the code we sent');
    await consumeOtp(deps.control, now, input.otp.challengeId, owner.phone, input.otp.code);
  }

  // ---- control plane (one transaction) ----
  const { tenantId, userId } = await deps.control.transaction(async (tx) => {
    const raced = await tx.query('SELECT 1 FROM tenant WHERE subdomain = $1', [subdomain]);
    if (raced.rows.length) throw conflict('subdomain_taken', 'This subdomain is already taken');

    // one person, one login: reuse an existing login only with its password
    const existing = await tx.query<{ id: string; password_hash: string; email: string | null; phone: string | null }>(
      'SELECT id, password_hash, email, phone FROM app_user WHERE ($1::text IS NOT NULL AND email = $1) OR phone = $2', [email, owner.phone]);
    let userId: string;
    if (existing.rows.length > 1) throw conflict('account_conflict', 'This email and phone belong to two different accounts');
    if (existing.rows.length === 1) {
      const u = existing.rows[0];
      if (!verifyPassword(owner.password, u.password_hash)) throw conflict('account_exists', 'An account with this email or phone exists. Use its password to add another organisation.');
      userId = u.id;
      await tx.query('UPDATE app_user SET email = COALESCE(email, $2), phone = COALESCE(phone, $3), phone_verified_at = COALESCE(phone_verified_at, $4) WHERE id = $1',
        [userId, email, owner.phone, limits.owner_phone_otp ? now : null]);
    } else {
      const u = await tx.query<{ id: string }>(
        'INSERT INTO app_user (email, phone, password_hash, phone_verified_at) VALUES ($1, $2, $3, $4) RETURNING id',
        [email, owner.phone, hashPassword(owner.password), limits.owner_phone_otp ? now : null]);
      userId = u.rows[0].id;
    }

    const t = await tx.query<{ id: string }>(
      `INSERT INTO tenant (name, org_type, subdomain, country, region, timezone, currency, owner_user_id, settings)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
      [input.orgName.trim(), input.orgType, subdomain, country.country, country.region, country.timezone, country.currency, userId,
        JSON.stringify({ require_impersonation_approval: requireImpApproval, trial_limits: limits })]);
    const tenantId = t.rows[0].id;
    await tx.query(`INSERT INTO subscription (tenant_id, plan_id, state, trial_ends_at, updated_at) VALUES ($1, $2, 'trialing', $3, $4)`,
      [tenantId, planId, trialEnds, now]);
    await tx.query('INSERT INTO user_tenant (user_id, tenant_id, region) VALUES ($1, $2, $3)', [userId, tenantId, country.region]);
    await platformAudit(tx, { actorKind: 'user', actorId: userId, action: 'tenant.signup', tenantId, detail: { orgType: input.orgType, plan: planId, country: country.country, ip: input.ip } });
    return { tenantId, userId };
  });

  // ---- data plane in the tenant's region ----
  try {
    await withTenant(db, tenantId, async (tx) => {
      const b = await tx.query<{ id: string }>('INSERT INTO branch (name) VALUES ($1) RETURNING id', ['Main']);
      let ownerRoleId = '';
      for (const r of defaultRolesFor(input.orgType)) {
        const row = await tx.query<{ id: string }>(
          'INSERT INTO role (key, name, permissions, is_default) VALUES ($1, $2, $3, true) RETURNING id', [r.key, r.name, r.permissions]);
        if (r.key === 'org_owner') ownerRoleId = row.rows[0].id;
      }
      const m = await tx.query<{ id: string }>('INSERT INTO membership (user_id, display_name) VALUES ($1, $2) RETURNING id', [userId, owner.name.trim()]);
      await tx.query(`INSERT INTO membership_role (membership_id, role_id, scope_type) VALUES ($1, $2, 'tenant')`, [m.rows[0].id, ownerRoleId]);
      await tenantAudit(tx, { actorKind: 'system', action: 'tenant.provisioned', detail: { branchId: b.rows[0].id, orgType: input.orgType } });
    });
  } catch (e) {
    await deps.control.query(`UPDATE tenant SET status = 'failed' WHERE id = $1`, [tenantId]);
    await platformAudit(deps.control, { actorKind: 'system', action: 'tenant.provisioning_failed', tenantId, detail: { error: (e as Error).message } });
    throw new AppError(500, 'provisioning_failed', 'Your organisation could not be set up. Our team has been told.');
  }
  await deps.control.query(`UPDATE tenant SET status = 'ready' WHERE id = $1`, [tenantId]);

  return { tenantId, userId, subdomain, plan: planId, state: 'trialing' as const, trialEndsAt: trialEnds.toISOString(), region: country.region };
}
