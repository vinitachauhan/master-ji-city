// Feature flags: on for listed tenants always; otherwise the flag must be enabled, the plan and org type
// must match (empty list = any), and the tenant must fall inside the rollout percentage. The bucket is a
// stable hash of flag key + tenant id, so a tenant does not flip on and off between requests.
import { createHash } from 'node:crypto';

export type Flag = { key: string; enabled: boolean; plans: string[]; org_types: string[]; tenants: string[]; percent: number };
export type FlagTarget = { tenantId: string; planId: string; orgType: string };

export const bucket = (key: string, tenantId: string) => createHash('sha256').update(`${key}:${tenantId}`).digest().readUInt32BE(0) % 100;

export function flagOn(f: Flag, t: FlagTarget): boolean {
  if (f.tenants.includes(t.tenantId)) return true;
  if (!f.enabled) return false;
  if (f.plans.length && !f.plans.includes(t.planId)) return false;
  if (f.org_types.length && !f.org_types.includes(t.orgType)) return false;
  return bucket(f.key, t.tenantId) < f.percent;
}
