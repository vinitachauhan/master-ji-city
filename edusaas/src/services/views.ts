// Read-only views the frontends need (lists and detail pages). Writes stay in their own services.
import { notFound } from '../lib/errors';
import { ORG_TYPES, TERMINOLOGY } from '../domain/orgTypes';
import { requirePlatform, type Staff } from './console';
import { requirePermission, type TenantContext } from './auth';
import type { Deps } from './deps';

/** Public: what the signup form offers. */
export async function signupOptions(deps: Deps) {
  const c = await deps.control.query<{ country: string; name: string; currency: string }>('SELECT country, name, currency FROM country_profile ORDER BY name');
  return { countries: c.rows, orgTypes: ORG_TYPES.map((t) => ({ id: t, groups: TERMINOLOGY[t] })) };
}

export async function tenantDetail(deps: Deps, staff: Staff, tenantId: string) {
  requirePlatform(staff, 'tenants.view');
  const t = await deps.control.query(
    `SELECT t.id, t.name, t.subdomain, t.org_type, t.country, t.region, t.timezone, t.currency, t.status, t.settings, t.created_at,
            s.plan_id, s.cycle, s.state, s.trial_ends_at, s.current_period_start, s.current_period_end, s.past_due_since, t.owner_user_id
       FROM tenant t JOIN subscription s ON s.tenant_id = t.id WHERE t.id = $1`, [tenantId]);
  if (!t.rows[0]) throw notFound('Tenant not found');
  const [users, usage, grants, payments] = await Promise.all([
    deps.control.query('SELECT u.id, u.email, u.phone FROM user_tenant ut JOIN app_user u ON u.id = ut.user_id WHERE ut.tenant_id = $1 ORDER BY u.email', [tenantId]),
    deps.control.query('SELECT day, active_students FROM usage_snapshot WHERE tenant_id = $1 ORDER BY day DESC LIMIT 30', [tenantId]),
    deps.control.query('SELECT starts_at, ends_at, reason, revoked_at FROM complimentary_grant WHERE tenant_id = $1 ORDER BY starts_at DESC', [tenantId]),
    deps.control.query('SELECT gateway, gateway_ref, currency, amount_minor, period_start, period_end, paid_at FROM payment WHERE tenant_id = $1 ORDER BY paid_at DESC LIMIT 20', [tenantId]),
  ]);
  return { tenant: t.rows[0], users: users.rows, usage: usage.rows, complimentary: grants.rows, payments: payments.rows };
}

export async function pricingTables(deps: Deps, staff: Staff) {
  if (!staff.permissions.includes('*') && !staff.permissions.includes('pricing.manage')) requirePlatform(staff, 'billing.view');
  const [plans, slabs, countries, prices, rates] = await Promise.all([
    deps.control.query('SELECT id, name, modules, limits FROM plan WHERE active ORDER BY sort'),
    deps.control.query('SELECT * FROM price_slab ORDER BY min_students'),
    deps.control.query('SELECT * FROM country_profile ORDER BY country'),
    deps.control.query('SELECT * FROM country_price ORDER BY country, slab_id'),
    deps.control.query('SELECT DISTINCT ON (currency) currency, per_usd, source, fetched_at FROM exchange_rate ORDER BY currency, fetched_at DESC'),
  ]);
  return { plans: plans.rows, slabs: slabs.rows, countries: countries.rows, prices: prices.rows, rates: rates.rows };
}

export async function listImpersonations(deps: Deps, staff: Staff) {
  if (!staff.permissions.includes('*') && !staff.permissions.includes('impersonation.approve')) requirePlatform(staff, 'impersonation.request');
  const r = await deps.control.query(
    `SELECT i.id, i.state, i.ticket_ref, i.reason, i.minutes, i.created_at, i.expires_at, i.requested_by, i.tenant_id,
            t.name AS tenant_name, t.subdomain, p.email AS requested_by_email, u.email AS target_email, u.phone AS target_phone
       FROM impersonation_session i JOIN tenant t ON t.id = i.tenant_id JOIN platform_user p ON p.id = i.requested_by JOIN app_user u ON u.id = i.target_user_id
      ORDER BY i.created_at DESC LIMIT 100`);
  return r.rows;
}

/** Support access requests waiting for this tenant's approval. */
export async function pendingTenantImpersonations(deps: Deps, ctx: TenantContext) {
  requirePermission(ctx, 'impersonation.approve');
  const r = await deps.control.query(
    `SELECT id, ticket_ref, reason, minutes, created_at FROM impersonation_session WHERE tenant_id = $1 AND state = 'awaiting_tenant' ORDER BY created_at`, [ctx.tenant.id]);
  return r.rows;
}
