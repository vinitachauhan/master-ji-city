// Classes (groups) and students: admission, class changes, archiving. Respects the plan's student limit.
import type { Queryable } from '../../db/db';
import { badRequest, conflict, forbidden, notFound } from '../../lib/errors';
import { tenantAudit } from '../audit';
import type { TenantContext } from '../auth';
import type { Deps } from '../deps';
import { actor } from '../tenantOps';
import { allGroups, can, groupResource, groupResourceFrom, requirePermission, studentResource, toDay, todayIn, tx, isoDay } from './common';

const VISIBLE_WITH = ['people.view', 'attendance.view', 'attendance.mark', 'fees.view', 'marks.view'];

/** Classes this user may work with (any school permission in the class's scope). */
export async function listGroups(deps: Deps, ctx: TenantContext) {
  return tx(deps, ctx, async (q) => {
    const groups = await allGroups(q);
    const counts = await q.query<{ group_id: string; n: number }>(
      `SELECT e.group_id, count(DISTINCT s.id)::int AS n FROM enrolment e JOIN student s ON s.id = e.student_id
        WHERE s.status = 'active' AND e.start_date <= $1::date AND (e.end_date IS NULL OR e.end_date >= $1::date) GROUP BY e.group_id`,
      [todayIn(ctx.tenant.timezone, deps.now())]);
    const n = new Map(counts.rows.map((c) => [c.group_id, c.n]));
    const branches = new Map((await q.query<{ id: string; name: string }>('SELECT id, name FROM branch')).rows.map((b) => [b.id, b.name]));
    return groups
      .filter((g) => VISIBLE_WITH.some((p) => can(ctx, p, groupResourceFrom(groups, g.id))))
      .map((g) => ({ ...g, branch_name: branches.get(g.branch_id) ?? '', students: n.get(g.id) ?? 0 }));
  });
}

export async function createGroup(deps: Deps, ctx: TenantContext, input: { name: string; branchId: string; kind?: string; parentId?: string | null }) {
  const name = String(input.name || '').trim();
  if (!name) throw badRequest('name_required', 'Class name is required');
  return tx(deps, ctx, async (q) => {
    const b = await q.query('SELECT 1 FROM branch WHERE id = $1', [input.branchId]);
    if (!b.rows.length) throw badRequest('invalid_branch', 'Choose a branch');
    requirePermission(ctx, 'branches.manage', { branchId: input.branchId });
    if (input.parentId) await groupResource(q, input.parentId);
    const dup = await q.query('SELECT 1 FROM grp WHERE branch_id = $1 AND lower(name) = lower($2) AND parent_id IS NOT DISTINCT FROM $3', [input.branchId, name, input.parentId ?? null]);
    if (dup.rows.length) throw conflict('class_exists', 'A class with this name exists in this branch');
    const r = await q.query<{ id: string }>('INSERT INTO grp (branch_id, kind, name, parent_id) VALUES ($1, $2, $3, $4) RETURNING id', [input.branchId, input.kind || 'class', name, input.parentId ?? null]);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'class.created', target: r.rows[0].id, after: { name, branchId: input.branchId }, detail: a.detail });
    return { id: r.rows[0].id, name };
  });
}

export type StudentRow = { id: string; name: string; status: string; admission_no: string | null; guardian_name: string | null; guardian_phone: string | null; date_of_birth: string | null; group_id: string | null; group_name: string | null };

const STUDENT_SELECT = `
  SELECT s.id, s.name, s.status, s.admission_no, s.guardian_name, s.guardian_phone, s.date_of_birth, e.group_id, g.name AS group_name
    FROM student s
    LEFT JOIN LATERAL (SELECT group_id FROM enrolment WHERE student_id = s.id AND start_date <= $1::date AND (end_date IS NULL OR end_date >= $1::date) ORDER BY start_date DESC LIMIT 1) e ON true
    LEFT JOIN grp g ON g.id = e.group_id`;

export async function listStudents(deps: Deps, ctx: TenantContext, filter: { groupId?: string; q?: string; status?: string }) {
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    if (filter.groupId) requirePermission(ctx, 'people.view', await groupResource(q, filter.groupId));
    else requirePermission(ctx, 'people.view');
    const r = await q.query<StudentRow>(
      `${STUDENT_SELECT}
        WHERE ($2::uuid IS NULL OR e.group_id = $2) AND s.status = COALESCE($3, 'active')
          AND ($4::text IS NULL OR s.name ILIKE '%' || $4 || '%' OR s.admission_no ILIKE $4 || '%' OR s.guardian_phone LIKE '%' || $4 || '%')
        ORDER BY g.name NULLS LAST, s.name LIMIT 500`,
      [today, filter.groupId || null, filter.status || null, filter.q?.trim() || null]);
    return r.rows.map((s) => ({ ...s, date_of_birth: s.date_of_birth ? toDay(s.date_of_birth) : null }));
  });
}

async function planStudentLimit(deps: Deps, ctx: TenantContext): Promise<number | null> {
  const r = await deps.control.query<{ limits: { max_students?: number } }>('SELECT p.limits FROM subscription s JOIN plan p ON p.id = s.plan_id WHERE s.tenant_id = $1', [ctx.tenant.id]);
  return r.rows[0]?.limits?.max_students ?? null;
}

/** Fee items of a class (and organisation-wide ones) that are not yet due get charged to a student joining it. */
async function chargeOpenFees(q: Queryable, studentId: string, groupId: string, today: string) {
  await q.query(
    `INSERT INTO student_fee (student_id, fee_item_id, amount_minor)
     SELECT $1, f.id, f.amount_minor FROM fee_item f WHERE (f.group_id = $2 OR f.group_id IS NULL) AND f.due_date >= $3::date
     ON CONFLICT (tenant_id, student_id, fee_item_id) DO NOTHING`, [studentId, groupId, today]);
}

export type StudentInput = { name: string; groupId: string; admissionNo?: string; guardianName?: string; guardianPhone?: string; dateOfBirth?: string };

export async function createStudent(deps: Deps, ctx: TenantContext, input: StudentInput) {
  const name = String(input.name || '').trim();
  if (!name) throw badRequest('name_required', 'Student name is required');
  if (!input.groupId) throw badRequest('class_required', 'Choose a class');
  const dob = input.dateOfBirth ? isoDay(input.dateOfBirth, 'Date of birth') : null;
  const today = todayIn(ctx.tenant.timezone, deps.now());
  const limit = await planStudentLimit(deps, ctx);
  return tx(deps, ctx, async (q) => {
    requirePermission(ctx, 'people.manage', await groupResource(q, input.groupId));
    if (limit !== null) {
      const n = (await q.query<{ n: number }>(`SELECT count(*)::int AS n FROM student WHERE status = 'active'`)).rows[0].n;
      if (n >= limit) throw forbidden('plan_limit', `Your plan allows ${limit} active students. Upgrade to add more.`);
    }
    const adm = input.admissionNo?.trim() || null;
    if (adm && (await q.query('SELECT 1 FROM student WHERE admission_no = $1', [adm])).rows.length) throw conflict('admission_no_taken', `Admission number ${adm} is already used`);
    const s = await q.query<{ id: string }>(
      'INSERT INTO student (name, admission_no, guardian_name, guardian_phone, date_of_birth) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [name, adm, input.guardianName?.trim() || null, input.guardianPhone?.trim() || null, dob]);
    const id = s.rows[0].id;
    await q.query('INSERT INTO enrolment (student_id, group_id, start_date) VALUES ($1, $2, $3)', [id, input.groupId, today]);
    await chargeOpenFees(q, id, input.groupId, today);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'student.admitted', target: id, after: { name, admissionNo: adm, groupId: input.groupId }, detail: a.detail });
    return { id };
  });
}

export async function updateStudent(deps: Deps, ctx: TenantContext, studentId: string, input: Partial<Omit<StudentInput, 'groupId'>>) {
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    requirePermission(ctx, 'people.manage', await studentResource(q, studentId, today));
    const before = (await q.query('SELECT name, admission_no, guardian_name, guardian_phone, date_of_birth FROM student WHERE id = $1', [studentId])).rows[0];
    const adm = input.admissionNo === undefined ? before.admission_no : input.admissionNo?.trim() || null;
    if (adm && adm !== before.admission_no && (await q.query('SELECT 1 FROM student WHERE admission_no = $1 AND id <> $2', [adm, studentId])).rows.length) throw conflict('admission_no_taken', `Admission number ${adm} is already used`);
    const name = input.name === undefined ? before.name : String(input.name).trim();
    if (!name) throw badRequest('name_required', 'Student name is required');
    const after = {
      name, admission_no: adm,
      guardian_name: input.guardianName === undefined ? before.guardian_name : input.guardianName?.trim() || null,
      guardian_phone: input.guardianPhone === undefined ? before.guardian_phone : input.guardianPhone?.trim() || null,
      date_of_birth: input.dateOfBirth === undefined ? before.date_of_birth : input.dateOfBirth ? isoDay(input.dateOfBirth, 'Date of birth') : null,
    };
    await q.query('UPDATE student SET name = $2, admission_no = $3, guardian_name = $4, guardian_phone = $5, date_of_birth = $6 WHERE id = $1',
      [studentId, after.name, after.admission_no, after.guardian_name, after.guardian_phone, after.date_of_birth]);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'student.updated', target: studentId, before, after, detail: a.detail });
  });
}

/** Move to another class from today. Attendance and fees already recorded stay with the old class. */
export async function changeClass(deps: Deps, ctx: TenantContext, studentId: string, groupId: string) {
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    requirePermission(ctx, 'people.manage', await studentResource(q, studentId, today));
    requirePermission(ctx, 'people.manage', await groupResource(q, groupId));
    const cur = await q.query<{ id: string; group_id: string; start_date: Date }>(
      `SELECT id, group_id, start_date FROM enrolment WHERE student_id = $1 AND start_date <= $2::date AND (end_date IS NULL OR end_date >= $2::date) ORDER BY start_date DESC LIMIT 1`, [studentId, today]);
    const c = cur.rows[0];
    if (c?.group_id === groupId) return;
    if (c && toDay(c.start_date) === today) await q.query('UPDATE enrolment SET group_id = $2 WHERE id = $1', [c.id, groupId]);
    else {
      if (c) await q.query(`UPDATE enrolment SET end_date = $2::date - 1 WHERE id = $1`, [c.id, today]);
      await q.query('INSERT INTO enrolment (student_id, group_id, start_date) VALUES ($1, $2, $3)', [studentId, groupId, today]);
    }
    await chargeOpenFees(q, studentId, groupId, today);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'student.class_changed', target: studentId, before: { groupId: c?.group_id ?? null }, after: { groupId }, detail: a.detail });
  });
}

/** Archive (left the school) or transfer out; restoring makes the student active again in their last class. */
export async function setStudentStatus(deps: Deps, ctx: TenantContext, studentId: string, status: 'active' | 'archived' | 'transferred', reason: string) {
  if (!['active', 'archived', 'transferred'].includes(status)) throw badRequest('invalid_status', 'Status must be active, archived or transferred');
  const today = todayIn(ctx.tenant.timezone, deps.now());
  const limit = status === 'active' ? await planStudentLimit(deps, ctx) : null;
  return tx(deps, ctx, async (q) => {
    const s = await q.query<{ status: string }>('SELECT status FROM student WHERE id = $1', [studentId]);
    if (!s.rows[0]) throw notFound('Student not found');
    const last = await q.query<{ id: string; group_id: string }>('SELECT id, group_id FROM enrolment WHERE student_id = $1 ORDER BY start_date DESC LIMIT 1', [studentId]);
    const res = last.rows[0] ? { ...(await groupResource(q, last.rows[0].group_id)), selfIds: [studentId] } : { selfIds: [studentId] };
    requirePermission(ctx, 'people.manage', res);
    if (s.rows[0].status === status) return;
    if (status === 'active') {
      if (limit !== null && (await q.query<{ n: number }>(`SELECT count(*)::int AS n FROM student WHERE status = 'active'`)).rows[0].n >= limit) throw forbidden('plan_limit', `Your plan allows ${limit} active students.`);
      if (last.rows[0]) await q.query('INSERT INTO enrolment (student_id, group_id, start_date) VALUES ($1, $2, $3)', [studentId, last.rows[0].group_id, today]);
    } else {
      await q.query(`UPDATE enrolment SET end_date = GREATEST(start_date, $2::date) WHERE student_id = $1 AND (end_date IS NULL OR end_date > $2::date)`, [studentId, today]);
    }
    await q.query('UPDATE student SET status = $2 WHERE id = $1', [studentId, status]);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: `student.${status === 'active' ? 'restored' : status}`, target: studentId, before: { status: s.rows[0].status }, after: { status }, detail: { ...a.detail, reason } });
  });
}
