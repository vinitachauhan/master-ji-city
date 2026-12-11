// Shared helpers for the school modules: tenant transactions, resource scopes and dates.
import type { Queryable } from '../../db/db';
import { withTenant } from '../../db/tenant';
import { badRequest, notFound } from '../../lib/errors';
import { authorize, type Resource } from '../../domain/authorize';
import { requirePermission, type TenantContext } from '../auth';
import { regionDb, type Deps } from '../deps';

export const tx = <T>(deps: Deps, ctx: TenantContext, fn: (q: Queryable) => Promise<T>) => withTenant(regionDb(deps, ctx.tenant.region), ctx.tenant.id, fn);

export type GroupRow = { id: string; name: string; kind: string; branch_id: string; department_id: string | null; parent_id: string | null; active: boolean };

export async function allGroups(q: Queryable): Promise<GroupRow[]> {
  return (await q.query<GroupRow>('SELECT id, name, kind, branch_id, department_id, parent_id, active FROM grp ORDER BY name')).rows;
}

/** Where a group sits: its branch, department, itself and every parent group (scope checks use all of them). */
export function groupResourceFrom(groups: GroupRow[], groupId: string): Resource {
  const byId = new Map(groups.map((g) => [g.id, g]));
  const g = byId.get(groupId);
  if (!g) throw notFound('Class not found');
  const chain: string[] = [];
  for (let cur: GroupRow | undefined = g; cur && !chain.includes(cur.id); cur = cur.parent_id ? byId.get(cur.parent_id) : undefined) chain.push(cur.id);
  return { branchId: g.branch_id, departmentId: g.department_id ?? undefined, groupIds: chain };
}

export async function groupResource(q: Queryable, groupId: string) {
  return groupResourceFrom(await allGroups(q), groupId);
}

/** A student's scope comes from the class they are in today; selfIds lets students and parents see their own record. */
export async function studentResource(q: Queryable, studentId: string, day: string): Promise<Resource> {
  const s = await q.query<{ id: string }>('SELECT id FROM student WHERE id = $1', [studentId]);
  if (!s.rows[0]) throw notFound('Student not found');
  const e = await q.query<{ group_id: string }>(
    `SELECT group_id FROM enrolment WHERE student_id = $1 AND start_date <= $2::date AND (end_date IS NULL OR end_date >= $2::date) ORDER BY start_date DESC LIMIT 1`, [studentId, day]);
  const base = e.rows[0] ? await groupResource(q, e.rows[0].group_id) : {};
  return { ...base, selfIds: [studentId] };
}

export const can = (ctx: TenantContext, permission: string, resource: Resource = {}) => authorize(ctx.access, permission, resource).allowed;
export { requirePermission };

/** Today's date in the organisation's timezone (attendance locks and due dates use it). */
export const todayIn = (timezone: string, now: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

const DAY = /^\d{4}-\d{2}-\d{2}$/;
export function isoDay(v: unknown, field = 'date'): string {
  const s = String(v ?? '');
  if (!DAY.test(s) || isNaN(new Date(`${s}T00:00:00Z`).getTime())) throw badRequest('invalid_date', `${field} must be YYYY-MM-DD`);
  return s;
}

export const toDay = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));

export function minor(v: unknown, field = 'amount'): number {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0) throw badRequest('invalid_amount', `${field} must be a positive whole number of minor units (paise / cents)`);
  return n;
}
