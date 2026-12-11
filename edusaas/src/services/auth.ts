// Tenant-app login (one login across tenants), tenant switcher and request context.
import { withTenant } from '../db/tenant';
import { signToken, verifyPassword, verifyToken } from '../lib/crypto';
import { forbidden, notFound, unauthorized } from '../lib/errors';
import { authorize, effectivePermissions, type AccessContext, type Grant, type Resource } from '../domain/authorize';
import type { SubState } from '../domain/subscription';
import { regionDb, type Deps } from './deps';

export type TenantRow = { id: string; name: string; org_type: string; subdomain: string; country: string; region: string; timezone: string; currency: string; status: string; settings: any };

export async function login(deps: Deps, input: { login: string; password: string }) {
  const id = String(input.login || '').trim().toLowerCase();
  const r = await deps.control.query<{ id: string; password_hash: string }>('SELECT id, password_hash FROM app_user WHERE email = $1 OR phone = $1', [id]);
  const u = r.rows[0];
  // same error for unknown user and wrong password
  if (!u || !verifyPassword(String(input.password || ''), u.password_hash)) throw unauthorized('Login or password is not correct');
  const token = signToken({ sub: u.id, aud: 'tenant-app' }, deps.config.tokenSecret, deps.config.sessionHours * 3600, deps.now().getTime());
  return { token, userId: u.id };
}

/** Tenant switcher: every organisation this login belongs to, across regions. */
export async function myTenants(deps: Deps, userId: string) {
  const r = await deps.control.query<{ id: string; name: string; subdomain: string; org_type: string; region: string; state: string }>(
    `SELECT t.id, t.name, t.subdomain, t.org_type, t.region, s.state
       FROM user_tenant ut JOIN tenant t ON t.id = ut.tenant_id JOIN subscription s ON s.tenant_id = t.id
      WHERE ut.user_id = $1 AND t.status = 'ready' ORDER BY t.name`, [userId]);
  return r.rows;
}

export type Session = { userId: string; impersonationId?: string };

/** Verifies a tenant-app token. Impersonation tokens are also checked against their live session. */
export async function sessionFromToken(deps: Deps, token: string | undefined): Promise<Session> {
  if (!token) throw unauthorized();
  const p = verifyToken(token, deps.config.tokenSecret, 'tenant-app', deps.now().getTime());
  if (!p) throw unauthorized('Session expired. Log in again.');
  if (typeof p.imp === 'string') {
    const s = await deps.control.query<{ state: string; expires_at: Date }>('SELECT state, expires_at FROM impersonation_session WHERE id = $1', [p.imp]);
    const row = s.rows[0];
    if (!row || row.state !== 'started' || new Date(row.expires_at) <= deps.now()) throw unauthorized('Impersonation session has ended');
    return { userId: p.sub, impersonationId: p.imp };
  }
  return { userId: p.sub };
}

export async function tenantBySubdomain(deps: Deps, subdomain: string): Promise<TenantRow> {
  const r = await deps.control.query<TenantRow>(`SELECT id, name, org_type, subdomain, country, region, timezone, currency, status, settings FROM tenant WHERE subdomain = $1`, [subdomain]);
  const t = r.rows[0];
  if (!t || t.status !== 'ready') throw notFound('Organisation not found');
  return t;
}

export type TenantContext = { tenant: TenantRow; session: Session; membershipId: string; access: AccessContext; subscription: { planId: string; trialEndsAt: Date | null; periodEnd: Date | null } };

/** Builds everything Flow 3 needs: subscription state and plan modules (control), roles and scopes (region). */
export async function tenantContext(deps: Deps, subdomain: string, session: Session): Promise<TenantContext> {
  const tenant = await tenantBySubdomain(deps, subdomain);
  const link = await deps.control.query('SELECT 1 FROM user_tenant WHERE user_id = $1 AND tenant_id = $2', [session.userId, tenant.id]);
  if (!link.rows.length) throw forbidden('not_a_member', 'You are not a member of this organisation');

  const sub = await deps.control.query<{ state: SubState; modules: string[]; plan_id: string; trial_ends_at: Date | null; current_period_end: Date | null }>(
    'SELECT s.state, p.modules, s.plan_id, s.trial_ends_at, s.current_period_end FROM subscription s JOIN plan p ON p.id = s.plan_id WHERE s.tenant_id = $1', [tenant.id]);
  if (!sub.rows[0]) throw forbidden('no_subscription', 'This organisation has no subscription');

  const { membershipId, grants } = await withTenant(regionDb(deps, tenant.region), tenant.id, async (tx) => {
    const m = await tx.query<{ id: string }>(`SELECT id FROM membership WHERE user_id = $1 AND status = 'active'`, [session.userId]);
    if (!m.rows[0]) throw forbidden('membership_disabled', 'Your access to this organisation is switched off');
    const g = await tx.query<{ key: string; permissions: string[]; scope_type: Grant['scope']['type']; scope_id: string | null }>(
      `SELECT r.key, r.permissions, mr.scope_type, mr.scope_id
         FROM membership_role mr JOIN role r ON r.id = mr.role_id
        WHERE mr.membership_id = $1 AND r.enabled`, [m.rows[0].id]);
    return {
      membershipId: m.rows[0].id,
      grants: g.rows.map((x) => ({ roleKey: x.key, permissions: x.permissions, scope: { type: x.scope_type, id: x.scope_id } })),
    };
  });
  const sr = sub.rows[0];
  return { tenant, session, membershipId, access: { state: sr.state, planModules: sr.modules, grants }, subscription: { planId: sr.plan_id, trialEndsAt: sr.trial_ends_at, periodEnd: sr.current_period_end } };
}

export function requirePermission(ctx: TenantContext, permission: string, resource: Resource = {}) {
  const d = authorize(ctx.access, permission, resource);
  if (!d.allowed) {
    const msg: Record<string, string> = {
      subscription_inactive: 'This organisation’s subscription is not active',
      read_only: 'This organisation is read-only until the subscription is paid',
      not_in_plan: 'This feature is not in your plan',
      no_role: 'Your role does not allow this',
      out_of_scope: 'This is outside your branch, department or class',
      unknown_permission: 'Unknown permission',
    };
    throw forbidden(d.reason, msg[d.reason]);
  }
  return d;
}

export const permissionsOf = (ctx: TenantContext) => effectivePermissions(ctx.access);
