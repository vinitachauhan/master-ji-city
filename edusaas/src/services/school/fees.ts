// Student fees: fee items charged to a class (or everyone), concessions, collection with numbered
// receipts, refunds, and dues. Amounts are minor units (paise / cents) in the organisation's currency.
import type { Queryable } from '../../db/db';
import { badRequest, conflict, notFound } from '../../lib/errors';
import { tenantAudit } from '../audit';
import type { TenantContext } from '../auth';
import type { Deps } from '../deps';
import { actor } from '../tenantOps';
import { allGroups, can, groupResource, groupResourceFrom, isoDay, minor, requirePermission, studentResource, toDay, todayIn, tx } from './common';

const METHODS = ['cash', 'upi', 'card', 'bank_transfer', 'cheque', 'other'] as const;
const n = (v: unknown) => Number(v ?? 0);

// ---------- fee items ----------
export async function listFeeItems(deps: Deps, ctx: TenantContext) {
  return tx(deps, ctx, async (q) => {
    const groups = await allGroups(q);
    const items = (await q.query<{ id: string; name: string; group_id: string | null; amount_minor: string; due_date: Date; created_at: Date; students: number; billed: string; concession: string }>(
      `SELECT f.id, f.name, f.group_id, f.amount_minor, f.due_date, f.created_at,
              count(sf.id)::int AS students, COALESCE(sum(sf.amount_minor), 0) AS billed, COALESCE(sum(sf.concession_minor), 0) AS concession
         FROM fee_item f LEFT JOIN student_fee sf ON sf.fee_item_id = f.id
        GROUP BY f.id ORDER BY f.due_date, f.name`)).rows;
    const hasAny = ctx.access.grants.some((g) => g.permissions.includes('fees.view'));
    const visible = items.filter((i) => (i.group_id ? can(ctx, 'fees.view', groupResourceFrom(groups, i.group_id)) : hasAny && can(ctx, 'fees.view', {})));
    if (!visible.length) requirePermission(ctx, 'fees.view', {}); // explains why the list is empty when nothing is allowed
    const names = new Map(groups.map((g) => [g.id, g.name]));
    return visible.map((i) => ({ ...i, due_date: toDay(i.due_date), group_name: i.group_id ? names.get(i.group_id) ?? '' : 'All students', amount_minor: n(i.amount_minor), billed: n(i.billed), concession: n(i.concession) }));
  });
}

/** Charges the fee to every student currently active in the class (or in the organisation). */
export async function createFeeItem(deps: Deps, ctx: TenantContext, input: { name: string; groupId?: string | null; amountMinor: number; dueDate: string }) {
  const name = String(input.name || '').trim();
  if (!name) throw badRequest('name_required', 'Fee name is required');
  const amount = minor(input.amountMinor);
  const due = isoDay(input.dueDate, 'Due date');
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    requirePermission(ctx, 'fees.manage', input.groupId ? await groupResource(q, input.groupId) : {});
    const f = await q.query<{ id: string }>('INSERT INTO fee_item (name, group_id, amount_minor, due_date, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [name, input.groupId || null, amount, due, ctx.session.userId]);
    const charged = await q.query(
      `INSERT INTO student_fee (student_id, fee_item_id, amount_minor)
       SELECT DISTINCT s.id, $1::uuid, $2::bigint FROM student s JOIN enrolment e ON e.student_id = s.id
        WHERE s.status = 'active' AND e.start_date <= $3::date AND (e.end_date IS NULL OR e.end_date >= $3::date) AND ($4::uuid IS NULL OR e.group_id = $4)
       RETURNING id`, [f.rows[0].id, amount, today, input.groupId || null]);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'fee.item_created', target: f.rows[0].id, after: { name, groupId: input.groupId || null, amountMinor: amount, dueDate: due }, detail: { ...a.detail, students: charged.rows.length } });
    return { id: f.rows[0].id, students: charged.rows.length };
  });
}

// ---------- balances ----------
async function balance(q: Queryable, studentId: string) {
  const r = await q.query<{ net: string; paid: string }>(
    `SELECT (SELECT COALESCE(sum(amount_minor - concession_minor), 0) FROM student_fee WHERE student_id = $1) AS net,
            (SELECT COALESCE(sum(amount_minor), 0) FROM fee_payment WHERE student_id = $1 AND refunded_at IS NULL) AS paid`, [studentId]);
  return { net: n(r.rows[0].net), paid: n(r.rows[0].paid), due: n(r.rows[0].net) - n(r.rows[0].paid) };
}

/** Dues for every active student in a class (or every student the user may see). Overdue = unpaid part of fees past their due date. */
export async function dues(deps: Deps, ctx: TenantContext, groupId?: string) {
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    const groups = await allGroups(q);
    if (groupId) requirePermission(ctx, 'fees.view', groupResourceFrom(groups, groupId));
    const rows = (await q.query<{ id: string; name: string; admission_no: string | null; guardian_phone: string | null; group_id: string | null; group_name: string | null; net: string; net_due_now: string; paid: string }>(
      `SELECT s.id, s.name, s.admission_no, s.guardian_phone, e.group_id, g.name AS group_name,
              COALESCE((SELECT sum(sf.amount_minor - sf.concession_minor) FROM student_fee sf WHERE sf.student_id = s.id), 0) AS net,
              COALESCE((SELECT sum(sf.amount_minor - sf.concession_minor) FROM student_fee sf JOIN fee_item f ON f.id = sf.fee_item_id WHERE sf.student_id = s.id AND f.due_date < $1::date), 0) AS net_due_now,
              COALESCE((SELECT sum(p.amount_minor) FROM fee_payment p WHERE p.student_id = s.id AND p.refunded_at IS NULL), 0) AS paid
         FROM student s
         LEFT JOIN LATERAL (SELECT group_id FROM enrolment WHERE student_id = s.id AND start_date <= $1::date AND (end_date IS NULL OR end_date >= $1::date) ORDER BY start_date DESC LIMIT 1) e ON true
         LEFT JOIN grp g ON g.id = e.group_id
        WHERE s.status = 'active' AND ($2::uuid IS NULL OR e.group_id = $2)
        ORDER BY g.name NULLS LAST, s.name`, [today, groupId || null])).rows;
    const visible = rows.filter((r) => (r.group_id ? can(ctx, 'fees.view', { ...groupResourceFrom(groups, r.group_id), selfIds: [r.id] }) : can(ctx, 'fees.view', { selfIds: [r.id] })));
    if (!groupId && !visible.length && rows.length) requirePermission(ctx, 'fees.view', {});
    const students = visible.map((r) => {
      const net = n(r.net), paid = n(r.paid);
      return { id: r.id, name: r.name, admission_no: r.admission_no, guardian_phone: r.guardian_phone, group_id: r.group_id, group_name: r.group_name, total: net, paid, due: net - paid, overdue: Math.max(0, n(r.net_due_now) - paid) };
    });
    const sum = (k: 'total' | 'paid' | 'due' | 'overdue') => students.reduce((a, s) => a + s[k], 0);
    return { currency: ctx.tenant.currency, totals: { total: sum('total'), paid: sum('paid'), due: sum('due'), overdue: sum('overdue') }, students };
  });
}

export async function studentLedger(deps: Deps, ctx: TenantContext, studentId: string) {
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    requirePermission(ctx, 'fees.view', await studentResource(q, studentId, today));
    const student = (await q.query('SELECT id, name, admission_no, guardian_name, guardian_phone, status FROM student WHERE id = $1', [studentId])).rows[0];
    const fees = (await q.query<{ id: string; name: string; due_date: Date; amount_minor: string; concession_minor: string; concession_reason: string | null }>(
      `SELECT sf.id, f.name, f.due_date, sf.amount_minor, sf.concession_minor, sf.concession_reason FROM student_fee sf JOIN fee_item f ON f.id = sf.fee_item_id
        WHERE sf.student_id = $1 ORDER BY f.due_date, f.name`, [studentId])).rows;
    const payments = (await q.query<{ id: string; receipt_no: number; amount_minor: string; method: string; reference: string | null; paid_at: Date; refunded_at: Date | null; refund_reason: string | null }>(
      'SELECT id, receipt_no, amount_minor, method, reference, paid_at, refunded_at, refund_reason FROM fee_payment WHERE student_id = $1 ORDER BY paid_at', [studentId])).rows;
    // allocate payments to fees oldest due date first, to show what is paid
    let pool = payments.filter((p) => !p.refunded_at).reduce((a, p) => a + n(p.amount_minor), 0);
    const feeRows = fees.map((f) => {
      const net = n(f.amount_minor) - n(f.concession_minor);
      const paid = Math.min(net, pool);
      pool -= paid;
      const dueDate = toDay(f.due_date);
      return { id: f.id, name: f.name, due_date: dueDate, amount_minor: n(f.amount_minor), concession_minor: n(f.concession_minor), concession_reason: f.concession_reason, net, paid, status: paid >= net ? 'paid' : dueDate < today ? 'overdue' : paid > 0 ? 'part_paid' : 'due' };
    });
    return {
      currency: ctx.tenant.currency, student, fees: feeRows,
      payments: payments.map((p) => ({ ...p, amount_minor: n(p.amount_minor) })),
      ...(await balance(q, studentId)),
    };
  });
}

// ---------- changes ----------
export async function giveConcession(deps: Deps, ctx: TenantContext, studentFeeId: string, input: { amountMinor: number; reason: string }) {
  const amount = Number(input.amountMinor);
  if (!Number.isInteger(amount) || amount < 0) throw badRequest('invalid_amount', 'Concession must be zero or more (minor units)');
  if (!input.reason?.trim()) throw badRequest('reason_required', 'A reason is required');
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    const sf = (await q.query<{ student_id: string; amount_minor: string; concession_minor: string }>('SELECT student_id, amount_minor, concession_minor FROM student_fee WHERE id = $1', [studentFeeId])).rows[0];
    if (!sf) throw notFound('Fee not found');
    requirePermission(ctx, 'fees.manage', await studentResource(q, sf.student_id, today));
    if (amount > n(sf.amount_minor)) throw badRequest('concession_too_large', 'Concession cannot be more than the fee');
    const b = await balance(q, sf.student_id);
    if (b.net - (amount - n(sf.concession_minor)) < b.paid) throw conflict('already_paid', 'The student has already paid more than this would leave. Refund first.');
    await q.query('UPDATE student_fee SET concession_minor = $2, concession_reason = $3 WHERE id = $1', [studentFeeId, amount, input.reason.trim()]);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'fee.concession', target: studentFeeId, before: { concessionMinor: n(sf.concession_minor) }, after: { concessionMinor: amount }, detail: { ...a.detail, studentId: sf.student_id, reason: input.reason.trim() } });
  });
}

export async function collectPayment(deps: Deps, ctx: TenantContext, input: { studentId: string; amountMinor: number; method: string; reference?: string }) {
  const amount = minor(input.amountMinor);
  if (!METHODS.includes(input.method as any)) throw badRequest('invalid_method', `Method must be one of ${METHODS.join(', ')}`);
  if (['upi', 'card', 'bank_transfer', 'cheque'].includes(input.method) && !input.reference?.trim()) throw badRequest('reference_required', 'Enter the transaction / cheque reference');
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    requirePermission(ctx, 'fees.collect', await studentResource(q, input.studentId, today));
    const b = await balance(q, input.studentId);
    if (amount > b.due) throw badRequest('more_than_due', `Only ${b.due} is due`);
    const no = (await q.query<{ no: number }>(
      `INSERT INTO receipt_counter (next_no) VALUES (2) ON CONFLICT (tenant_id) DO UPDATE SET next_no = receipt_counter.next_no + 1 RETURNING next_no - 1 AS no`)).rows[0].no;
    const p = await q.query<{ id: string }>(
      'INSERT INTO fee_payment (student_id, receipt_no, amount_minor, method, reference, collected_by, paid_at) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
      [input.studentId, no, amount, input.method, input.reference?.trim() || null, ctx.session.userId, deps.now()]);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'fee.collected', target: p.rows[0].id, after: { receiptNo: no, amountMinor: amount, method: input.method }, detail: { ...a.detail, studentId: input.studentId } });
    return { id: p.rows[0].id, receiptNo: no, due: b.due - amount };
  });
}

export async function refundPayment(deps: Deps, ctx: TenantContext, paymentId: string, reason: string) {
  if (!reason?.trim()) throw badRequest('reason_required', 'A reason is required');
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    const p = (await q.query<{ student_id: string; refunded_at: Date | null; amount_minor: string; receipt_no: number }>('SELECT student_id, refunded_at, amount_minor, receipt_no FROM fee_payment WHERE id = $1', [paymentId])).rows[0];
    if (!p) throw notFound('Payment not found');
    requirePermission(ctx, 'fees.refund', await studentResource(q, p.student_id, today));
    if (p.refunded_at) throw conflict('already_refunded', 'This payment was already refunded');
    await q.query('UPDATE fee_payment SET refunded_at = $2, refunded_by = $3, refund_reason = $4 WHERE id = $1', [paymentId, deps.now(), ctx.session.userId, reason.trim()]);
    const a = actor(ctx);
    await tenantAudit(q, { ...a, action: 'fee.refunded', target: paymentId, detail: { ...a.detail, studentId: p.student_id, receiptNo: p.receipt_no, amountMinor: n(p.amount_minor), reason: reason.trim() } });
  });
}

export async function receipt(deps: Deps, ctx: TenantContext, paymentId: string) {
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    const p = (await q.query('SELECT * FROM fee_payment WHERE id = $1', [paymentId])).rows[0];
    if (!p) throw notFound('Receipt not found');
    requirePermission(ctx, 'fees.view', await studentResource(q, p.student_id, today));
    const s = (await q.query<{ name: string; admission_no: string | null; group_name: string | null }>(
      `SELECT s.name, s.admission_no, g.name AS group_name FROM student s
         LEFT JOIN LATERAL (SELECT group_id FROM enrolment WHERE student_id = s.id ORDER BY start_date DESC LIMIT 1) e ON true LEFT JOIN grp g ON g.id = e.group_id
        WHERE s.id = $1`, [p.student_id])).rows[0];
    return {
      organisation: ctx.tenant.name, currency: ctx.tenant.currency, receiptNo: p.receipt_no, paidAt: p.paid_at, amountMinor: n(p.amount_minor),
      method: p.method, reference: p.reference, refundedAt: p.refunded_at, refundReason: p.refund_reason,
      student: s, balanceAfter: (await balance(q, p.student_id)).due,
    };
  });
}

/** Numbers for the overview page (only what the user may see). */
export async function schoolSummary(deps: Deps, ctx: TenantContext) {
  const today = todayIn(ctx.tenant.timezone, deps.now());
  return tx(deps, ctx, async (q) => {
    const out: Record<string, unknown> = { today };
    if (can(ctx, 'people.view')) out.activeStudents = (await q.query<{ n: number }>(`SELECT count(*)::int AS n FROM student WHERE status = 'active'`)).rows[0].n;
    if (can(ctx, 'attendance.view')) {
      const r = (await q.query<{ marked: number; present: number; classes: number }>(
        `SELECT count(*)::int AS marked, count(*) FILTER (WHERE status IN ('present', 'late'))::int AS present, count(DISTINCT group_id)::int AS classes FROM attendance_record WHERE day = $1`, [today])).rows[0];
      out.attendanceToday = { ...r, percent: r.marked ? Math.round((r.present / r.marked) * 1000) / 10 : null };
    }
    if (can(ctx, 'fees.view')) {
      const monthStart = `${today.slice(0, 7)}-01`;
      const r = (await q.query<{ collected: string; billed: string; paid: string }>(
        `SELECT (SELECT COALESCE(sum(amount_minor), 0) FROM fee_payment WHERE refunded_at IS NULL AND paid_at >= $1::date) AS collected,
                (SELECT COALESCE(sum(amount_minor - concession_minor), 0) FROM student_fee) AS billed,
                (SELECT COALESCE(sum(amount_minor), 0) FROM fee_payment WHERE refunded_at IS NULL) AS paid`, [monthStart])).rows[0];
      out.fees = { currency: ctx.tenant.currency, collectedThisMonth: n(r.collected), outstanding: n(r.billed) - n(r.paid) };
    }
    return out;
  });
}
