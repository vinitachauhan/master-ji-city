// Feature flags: managed in the console, evaluated per tenant (plan, org type, named tenants, % rollout).
import { badRequest } from '../lib/errors';
import { flagOn, type Flag } from '../domain/flags';
import { platformAudit } from './audit';
import { requirePlatform, type Staff } from './console';
import type { Deps } from './deps';

const KEY = /^[a-z][a-z0-9_.-]{1,62}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function listFlags(deps: Deps, staff: Staff) {
  requirePlatform(staff, 'flags.manage');
  return (await deps.control.query('SELECT * FROM feature_flag ORDER BY key')).rows;
}

export async function setFlag(deps: Deps, staff: Staff, key: string, input: { description?: string; enabled?: boolean; plans?: string[]; orgTypes?: string[]; tenants?: string[]; percent?: number }) {
  requirePlatform(staff, 'flags.manage');
  if (!KEY.test(key)) throw badRequest('invalid_key', 'Flag key: lowercase letters, digits, dot, dash or underscore');
  const percent = input.percent ?? 100;
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) throw badRequest('invalid_percent', 'Percent must be 0 to 100');
  const tenants = input.tenants ?? [];
  if (!tenants.every((t) => UUID.test(t))) throw badRequest('invalid_tenant', 'Tenants must be tenant ids');
  await deps.control.transaction(async (tx) => {
    const before = (await tx.query('SELECT * FROM feature_flag WHERE key = $1', [key])).rows[0] ?? null;
    await tx.query(
      `INSERT INTO feature_flag (key, description, enabled, plans, org_types, tenants, percent, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (key) DO UPDATE SET description = EXCLUDED.description, enabled = EXCLUDED.enabled, plans = EXCLUDED.plans,
         org_types = EXCLUDED.org_types, tenants = EXCLUDED.tenants, percent = EXCLUDED.percent, updated_at = EXCLUDED.updated_at`,
      [key, input.description ?? '', !!input.enabled, input.plans ?? [], input.orgTypes ?? [], tenants, percent, deps.now()]);
    await platformAudit(tx, { actorKind: 'platform', actorId: staff.id, action: 'flag.changed', target: key, detail: { before, after: { ...input, percent } } });
  });
}

/** Flags that are on for one tenant (sent to the tenant app with the permissions). */
export async function flagsForTenant(deps: Deps, t: { tenantId: string; orgType: string }) {
  const plan = await deps.control.query<{ plan_id: string }>('SELECT plan_id FROM subscription WHERE tenant_id = $1', [t.tenantId]);
  const flags = (await deps.control.query<Flag>('SELECT key, enabled, plans, org_types, tenants, percent FROM feature_flag')).rows;
  const target = { tenantId: t.tenantId, orgType: t.orgType, planId: plan.rows[0]?.plan_id ?? '' };
  return flags.filter((f) => flagOn(f, target)).map((f) => f.key).sort();
}
