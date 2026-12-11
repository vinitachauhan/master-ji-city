// Two append-only audit logs: platform (control plane, our staff) and tenant (regional, visible to the tenant admin).
import type { Queryable } from '../db/db';

type ActorKind = 'platform' | 'user' | 'system';

export async function platformAudit(q: Queryable, e: { actorKind: ActorKind; actorId?: string | null; action: string; tenantId?: string | null; target?: string | null; detail?: object }) {
  await q.query(
    'INSERT INTO platform_audit_log (actor_kind, actor_id, action, tenant_id, target, detail) VALUES ($1, $2, $3, $4, $5, $6)',
    [e.actorKind, e.actorId ?? null, e.action, e.tenantId ?? null, e.target ?? null, JSON.stringify(e.detail ?? {})],
  );
}

/** Must be called inside withTenant(); tenant_id comes from the session. */
export async function tenantAudit(tx: Queryable, e: { actorKind: ActorKind; actorId?: string | null; action: string; target?: string | null; before?: object | null; after?: object | null; detail?: object }) {
  await tx.query(
    'INSERT INTO tenant_audit_log (actor_kind, actor_id, action, target, before, after, detail) VALUES ($1, $2, $3, $4, $5, $6, $7)',
    [e.actorKind, e.actorId ?? null, e.action, e.target ?? null, e.before ? JSON.stringify(e.before) : null, e.after ? JSON.stringify(e.after) : null, JSON.stringify(e.detail ?? {})],
  );
}
