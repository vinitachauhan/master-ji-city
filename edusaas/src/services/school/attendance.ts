// Daily attendance per class. Teachers mark their own classes (group scope); past days are locked and
// need attendance.edit_locked to change (every locked change is audited with before and after).
import { badRequest } from '../../lib/errors';
import { tenantAudit } from '../audit';
import type { TenantContext } from '../auth';
import type { Deps } from '../deps';
import { actor } from '../tenantOps';
import { can, groupResource, isoDay, requirePermission, todayIn, tx } from './common';

export const ATTENDANCE_STATUSES = ['present', 'absent', 'late', 'leave'] as const;
type Status = (typeof ATTENDANCE_STATUSES)[number];

const ROSTER = `
  SELECT s.id, s.name, s.admission_no, a.status, a.marked_at
    FROM student s
    JOIN enrolment e ON e.student_id = s.id AND e.group_id = $1 AND e.start_date <= $2::date AND (e.end_date IS NULL OR e.end_date >= $2::date)
    LEFT JOIN attendance_record a ON a.student_id = s.id AND a.group_id = $1 AND a.day = $2::date
   WHERE s.status = 'active'
   ORDER BY s.name`;

export async function getRoster(deps: Deps, ctx: TenantContext, groupId: string, dayIn: string) {
  const day = isoDay(dayIn, 'Day');
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    const res = await groupResource(q, groupId);
    if (!can(ctx, 'attendance.view', res) && !can(ctx, 'attendance.mark', res)) requirePermission(ctx, 'attendance.view', res);
    const rows = (await q.query<{ id: string; name: string; admission_no: string | null; status: Status | null; marked_at: Date | null }>(ROSTER, [groupId, day])).rows;
    const locked = day < today;
    const canEdit = day <= today && can(ctx, 'attendance.mark', res) && (!locked || can(ctx, 'attendance.edit_locked', res));
    return { groupId, day, today, locked, future: day > today, canEdit, marked: rows.some((r) => r.status), students: rows };
  });
}

export async function saveAttendance(deps: Deps, ctx: TenantContext, input: { groupId: string; day: string; entries: { studentId: string; status: Status }[] }) {
  const day = isoDay(input.day, 'Day');
  const today = todayIn(ctx.tenant.timezone, deps.now());
  if (day > today) throw badRequest('future_day', 'Attendance cannot be marked for a future day');
  if (!Array.isArray(input.entries) || !input.entries.length) throw badRequest('no_entries', 'Mark at least one student');
  for (const e of input.entries) if (!ATTENDANCE_STATUSES.includes(e.status)) throw badRequest('invalid_status', `Status must be one of ${ATTENDANCE_STATUSES.join(', ')}`);

  return tx(deps, ctx, async (q) => {
    const res = await groupResource(q, input.groupId);
    requirePermission(ctx, 'attendance.mark', res);
    const locked = day < today;
    if (locked) requirePermission(ctx, 'attendance.edit_locked', res);

    const roster = (await q.query<{ id: string; status: Status | null }>(ROSTER, [input.groupId, day])).rows;
    const inClass = new Map(roster.map((r) => [r.id, r.status]));
    const unknown = input.entries.filter((e) => !inClass.has(e.studentId));
    if (unknown.length) throw badRequest('not_in_class', `${unknown.length} student(s) are not in this class on ${day}`);

    const a = actor(ctx);
    const changes: { studentId: string; from: Status | null; to: Status }[] = [];
    for (const e of input.entries) {
      const from = inClass.get(e.studentId) ?? null;
      if (from === e.status) continue;
      await q.query(
        `INSERT INTO attendance_record (group_id, student_id, day, status, marked_by, marked_at) VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (tenant_id, group_id, student_id, day) DO UPDATE SET status = EXCLUDED.status, marked_by = EXCLUDED.marked_by, marked_at = EXCLUDED.marked_at`,
        [input.groupId, e.studentId, day, e.status, ctx.session.userId, deps.now()]);
      changes.push({ studentId: e.studentId, from, to: e.status });
    }
    if (changes.length) {
      const counts = ATTENDANCE_STATUSES.reduce<Record<string, number>>((acc, s) => ({ ...acc, [s]: input.entries.filter((e) => e.status === s).length }), {});
      await tenantAudit(q, {
        ...a, action: locked ? 'attendance.locked_day_changed' : 'attendance.marked', target: `${input.groupId}/${day}`,
        ...(locked ? { before: { changes: changes.map((c) => ({ studentId: c.studentId, status: c.from })) }, after: { changes: changes.map((c) => ({ studentId: c.studentId, status: c.to })) } } : {}),
        detail: { ...a.detail, day, changed: changes.length, ...counts },
      });
    }
    return { saved: changes.length };
  });
}

/** Per-student totals for a class over a date range; percentage counts late as present. */
export async function attendanceSummary(deps: Deps, ctx: TenantContext, groupId: string, fromIn: string, toIn: string) {
  const from = isoDay(fromIn, 'From');
  const to = isoDay(toIn, 'To');
  if (to < from) throw badRequest('invalid_range', '"To" must be on or after "From"');
  return tx(deps, ctx, async (q) => {
    requirePermission(ctx, 'attendance.view', await groupResource(q, groupId));
    const days = (await q.query<{ n: number }>('SELECT count(DISTINCT day)::int AS n FROM attendance_record WHERE group_id = $1 AND day BETWEEN $2 AND $3', [groupId, from, to])).rows[0].n;
    const rows = (await q.query<{ id: string; name: string; admission_no: string | null; present: number; absent: number; late: number; leave: number }>(
      `SELECT s.id, s.name, s.admission_no,
              count(*) FILTER (WHERE a.status = 'present')::int AS present, count(*) FILTER (WHERE a.status = 'absent')::int AS absent,
              count(*) FILTER (WHERE a.status = 'late')::int AS late, count(*) FILTER (WHERE a.status = 'leave')::int AS leave
         FROM student s
         JOIN enrolment e ON e.student_id = s.id AND e.group_id = $1 AND e.start_date <= $3::date AND (e.end_date IS NULL OR e.end_date >= $2::date)
         LEFT JOIN attendance_record a ON a.student_id = s.id AND a.group_id = $1 AND a.day BETWEEN $2 AND $3
        WHERE s.status = 'active'
        GROUP BY s.id ORDER BY s.name`, [groupId, from, to])).rows;
    return {
      groupId, from, to, daysMarked: days,
      students: rows.map((r) => {
        const marked = r.present + r.absent + r.late + r.leave;
        return { ...r, marked, percent: marked ? Math.round(((r.present + r.late) / marked) * 1000) / 10 : null };
      }),
    };
  });
}
