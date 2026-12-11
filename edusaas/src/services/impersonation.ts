// Support "log in as" (requirements: impersonation; review F9).
// request (ticket + reason + time box) -> approve by a different staff member -> [tenant approves, when the
// tenant requires it] -> start (short-lived tenant-app token marked imp) -> end. Each step is audited on our
// side, and start/end are also written to the tenant's own audit log so the school can see them.
import { withTenant } from '../db/tenant';
import { signToken } from '../lib/crypto';
import { badRequest, conflict, forbidden, notFound } from '../lib/errors';
import { platformAudit, tenantAudit } from './audit';
import { requirePlatform, type Staff } from './console';
import { requirePermission, type TenantContext } from './auth';
import { regionDb, type Deps } from './deps';

type ImpRow = {
  id: string; requested_by: string; tenant_id: string; target_user_id: string; ticket_ref: string; reason: string;
  minutes: number; state: string; approved_by: string | null; expires_at: Date | null;
};

async function load(deps: Deps, id: string): Promise<ImpRow> {
  const r = await deps.control.query<ImpRow>('SELECT * FROM impersonation_session WHERE id = $1', [id]);
  if (!r.rows[0]) throw notFound('Impersonation request not found');
  return r.rows[0];
}

async function setState(deps: Deps, id: string, from: string, to: string, extra: Record<string, unknown> = {}) {
  const cols = Object.keys(extra);
  const sets = ['state = $3', ...cols.map((c, i) => `${c} = $${i + 4}`)].join(', ');
  const r = await deps.control.query(`UPDATE impersonation_session SET ${sets} WHERE id = $1 AND state = $2 RETURNING id`, [id, from, to, ...cols.map((c) => extra[c])]);
  if (!r.rows.length) throw conflict('state_changed', 'This request changed meanwhile. Reload and try again.');
}

export async function requestImpersonation(deps: Deps, staff: Staff, input: { tenantId: string; targetUserId: string; ticketRef: string; reason: string; minutes: number }) {
  requirePlatform(staff, 'impersonation.request');
  if (!input.ticketRef?.trim()) throw badRequest('ticket_required', 'A support ticket reference is required');
  if (!input.reason?.trim()) throw badRequest('reason_required', 'A reason is required');
  if (!Number.isInteger(input.minutes) || input.minutes < 5 || input.minutes > 120) throw badRequest('invalid_minutes', 'Time box must be 5 to 120 minutes');
  const member = await deps.control.query('SELECT 1 FROM user_tenant WHERE user_id = $1 AND tenant_id = $2', [input.targetUserId, input.tenantId]);
  if (!member.rows.length) throw badRequest('not_a_member', 'That user is not a member of this tenant');
  const r = await deps.control.query<{ id: string }>(
    `INSERT INTO impersonation_session (requested_by, tenant_id, target_user_id, ticket_ref, reason, minutes, state, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, 'requested', $7) RETURNING id`,
    [staff.id, input.tenantId, input.targetUserId, input.ticketRef.trim(), input.reason.trim(), input.minutes, deps.now()]);
  await platformAudit(deps.control, { actorKind: 'platform', actorId: staff.id, action: 'impersonation.requested', tenantId: input.tenantId, target: input.targetUserId, detail: { id: r.rows[0].id, ticket: input.ticketRef, minutes: input.minutes } });
  return { id: r.rows[0].id, state: 'requested' };
}

/** Second pair of eyes on our side. Goes to the tenant next when the tenant requires approval. */
export async function approveImpersonation(deps: Deps, staff: Staff, id: string) {
  requirePlatform(staff, 'impersonation.approve');
  const s = await load(deps, id);
  if (s.requested_by === staff.id) throw forbidden('self_approval', 'Another staff member must approve your request');
  if (s.state !== 'requested') throw conflict('invalid_state', `Request is ${s.state}`);
  const t = await deps.control.query<{ settings: any }>('SELECT settings FROM tenant WHERE id = $1', [s.tenant_id]);
  const needsTenant = !!t.rows[0]?.settings?.require_impersonation_approval;
  const next = needsTenant ? 'awaiting_tenant' : 'approved';
  await setState(deps, id, 'requested', next, { approved_by: staff.id, approved_at: deps.now() });
  await platformAudit(deps.control, { actorKind: 'platform', actorId: staff.id, action: 'impersonation.approved', tenantId: s.tenant_id, detail: { id, next } });
  return { id, state: next };
}

/** The tenant's admin approves or denies (tenants with require_impersonation_approval). */
export async function tenantDecideImpersonation(deps: Deps, ctx: TenantContext, id: string, approve: boolean) {
  requirePermission(ctx, 'impersonation.approve');
  if (ctx.session.impersonationId) throw forbidden('impersonating', 'Support staff cannot approve their own access');
  const s = await load(deps, id);
  if (s.tenant_id !== ctx.tenant.id) throw notFound('Impersonation request not found');
  if (s.state !== 'awaiting_tenant') throw conflict('invalid_state', `Request is ${s.state}`);
  const next = approve ? 'approved' : 'denied';
  await setState(deps, id, 'awaiting_tenant', next, { tenant_approved_by: ctx.session.userId });
  await withTenant(regionDb(deps, ctx.tenant.region), ctx.tenant.id, (tx) =>
    tenantAudit(tx, { actorKind: 'user', actorId: ctx.session.userId, action: approve ? 'impersonation.tenant_approved' : 'impersonation.tenant_denied', detail: { id, ticket: s.ticket_ref, reason: s.reason, minutes: s.minutes } }));
  await platformAudit(deps.control, { actorKind: 'user', actorId: ctx.session.userId, action: `impersonation.tenant_${next}`, tenantId: s.tenant_id, detail: { id } });
  return { id, state: next };
}

/** Only the requester starts the session. Returns a tenant-app token that ends with the time box. */
export async function startImpersonation(deps: Deps, staff: Staff, id: string) {
  requirePlatform(staff, 'impersonation.request');
  const s = await load(deps, id);
  if (s.requested_by !== staff.id) throw forbidden('not_requester', 'Only the requester can start this session');
  if (s.state !== 'approved') throw conflict('invalid_state', `Request is ${s.state}`);
  const expires = new Date(deps.now().getTime() + s.minutes * 60_000);
  await setState(deps, id, 'approved', 'started', { expires_at: expires });
  const t = await deps.control.query<{ region: string; subdomain: string }>('SELECT region, subdomain FROM tenant WHERE id = $1', [s.tenant_id]);
  await withTenant(regionDb(deps, t.rows[0].region), s.tenant_id, (tx) =>
    tenantAudit(tx, { actorKind: 'platform', actorId: staff.id, action: 'impersonation.started', target: s.target_user_id, detail: { id, ticket: s.ticket_ref, reason: s.reason, expiresAt: expires } }));
  await platformAudit(deps.control, { actorKind: 'platform', actorId: staff.id, action: 'impersonation.started', tenantId: s.tenant_id, target: s.target_user_id, detail: { id } });
  const token = signToken({ sub: s.target_user_id, aud: 'tenant-app', imp: id, by: staff.id }, deps.config.tokenSecret, s.minutes * 60, deps.now().getTime());
  return { token, subdomain: t.rows[0].subdomain, expiresAt: expires.toISOString() };
}

export async function endImpersonation(deps: Deps, staff: Staff, id: string) {
  const s = await load(deps, id);
  if (s.requested_by !== staff.id) requirePlatform(staff, 'impersonation.approve');
  if (s.state !== 'started') throw conflict('invalid_state', `Request is ${s.state}`);
  await setState(deps, id, 'started', 'ended', { ended_at: deps.now() });
  const t = await deps.control.query<{ region: string }>('SELECT region FROM tenant WHERE id = $1', [s.tenant_id]);
  await withTenant(regionDb(deps, t.rows[0].region), s.tenant_id, (tx) =>
    tenantAudit(tx, { actorKind: 'platform', actorId: staff.id, action: 'impersonation.ended', target: s.target_user_id, detail: { id } }));
  await platformAudit(deps.control, { actorKind: 'platform', actorId: staff.id, action: 'impersonation.ended', tenantId: s.tenant_id, detail: { id } });
  return { id, state: 'ended' };
}
