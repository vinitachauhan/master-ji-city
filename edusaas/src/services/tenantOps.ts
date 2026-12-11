// Tenant-side operations for Stage A: branches and the tenant audit log. Every call goes through
// requirePermission (plan + role + scope) and runs inside withTenant (row-level security).
import { withTenant } from '../db/tenant';
import { badRequest, conflict } from '../lib/errors';
import { tenantAudit } from './audit';
import { requirePermission, type TenantContext } from './auth';
import { regionDb, type Deps } from './deps';

export const actor = (ctx: TenantContext) =>
  ctx.session.impersonationId
    ? { actorKind: 'platform' as const, actorId: null, detail: { impersonation: ctx.session.impersonationId, asUser: ctx.session.userId } }
    : { actorKind: 'user' as const, actorId: ctx.session.userId, detail: {} };

export async function listBranches(deps: Deps, ctx: TenantContext) {
  requirePermission(ctx, 'branches.view');
  return withTenant(regionDb(deps, ctx.tenant.region), ctx.tenant.id, async (tx) =>
    (await tx.query('SELECT id, name, created_at FROM branch ORDER BY created_at')).rows);
}

export async function createBranch(deps: Deps, ctx: TenantContext, name: string) {
  requirePermission(ctx, 'branches.manage');
  const clean = String(name || '').trim();
  if (!clean) throw badRequest('name_required', 'Branch name is required');
  return withTenant(regionDb(deps, ctx.tenant.region), ctx.tenant.id, async (tx) => {
    const dup = await tx.query('SELECT 1 FROM branch WHERE lower(name) = lower($1)', [clean]);
    if (dup.rows.length) throw conflict('branch_exists', 'A branch with this name exists');
    const r = await tx.query<{ id: string; name: string }>('INSERT INTO branch (name) VALUES ($1) RETURNING id, name', [clean]);
    const a = actor(ctx);
    await tenantAudit(tx, { actorKind: a.actorKind, actorId: a.actorId, action: 'branch.created', target: r.rows[0].id, after: { name: clean }, detail: a.detail });
    return r.rows[0];
  });
}

export async function tenantAuditLog(deps: Deps, ctx: TenantContext) {
  requirePermission(ctx, 'audit.view');
  return withTenant(regionDb(deps, ctx.tenant.region), ctx.tenant.id, async (tx) =>
    (await tx.query('SELECT id, at, actor_kind, actor_id, action, target, before, after, detail FROM tenant_audit_log ORDER BY id DESC LIMIT 200')).rows);
}
