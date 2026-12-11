// Flow 3 - request authorisation. Three checks, in order:
//   1. plan check   - subscription state allows it, and the permission's module is in the plan
//   2. role check   - one of the user's roles has the permission
//   3. scope check  - that role's scope covers the resource (branch, department, group, self)
// The database then enforces tenant isolation again through row-level security.
import { TENANT_PERMISSIONS, isTenantPermission } from './permissions';
import { accessLevel, type SubState } from './subscription';
import type { ScopeType } from './orgTypes';

export type Grant = { roleKey: string; permissions: string[]; scope: { type: ScopeType; id: string | null } };

/** Where the thing being acted on sits. Empty = a tenant-wide action. */
export type Resource = { branchId?: string; departmentId?: string; groupIds?: string[]; selfIds?: string[] };

export type AccessContext = { state: SubState; planModules: string[]; grants: Grant[] };

export type Decision = { allowed: true; via: string } | { allowed: false; reason: 'unknown_permission' | 'subscription_inactive' | 'read_only' | 'not_in_plan' | 'no_role' | 'out_of_scope' };

function covers(scope: Grant['scope'], r: Resource): boolean {
  switch (scope.type) {
    case 'tenant': return true;
    case 'branch': return !!scope.id && r.branchId === scope.id;
    case 'department': return !!scope.id && r.departmentId === scope.id;
    case 'group': return !!scope.id && !!r.groupIds?.includes(scope.id);   // groupIds = the group and its ancestors
    case 'self': return !!scope.id && !!r.selfIds?.includes(scope.id);
  }
}

export function authorize(ctx: AccessContext, permission: string, resource: Resource = {}): Decision {
  if (!isTenantPermission(permission)) return { allowed: false, reason: 'unknown_permission' };
  const info = TENANT_PERMISSIONS[permission] as { module: string; readOnly?: boolean };

  // 1. plan check
  const access = accessLevel(ctx.state);
  if (access === 'none') return { allowed: false, reason: 'subscription_inactive' };
  if (access === 'read' && !info.readOnly) return { allowed: false, reason: 'read_only' };
  if (!ctx.planModules.includes(info.module)) return { allowed: false, reason: 'not_in_plan' };

  // 2. role check
  const withPerm = ctx.grants.filter((g) => g.permissions.includes(permission));
  if (!withPerm.length) return { allowed: false, reason: 'no_role' };

  // 3. scope check (permissions are the union of roles, each limited by its own scope)
  const g = withPerm.find((x) => covers(x.scope, resource));
  return g ? { allowed: true, via: g.roleKey } : { allowed: false, reason: 'out_of_scope' };
}

/** Permissions the user has anywhere in the tenant (for building menus). */
export function effectivePermissions(ctx: AccessContext): string[] {
  const set = new Set<string>();
  for (const g of ctx.grants) for (const p of g.permissions) {
    const probe = authorize({ ...ctx, grants: [{ ...g, scope: { type: 'tenant', id: null } }] }, p);
    if (probe.allowed) set.add(p);
  }
  return [...set].sort();
}
