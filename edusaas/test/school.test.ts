import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { makeEnv } from './helpers';
import { hashPassword } from '../src/lib/crypto';
import { withTenant } from '../src/db/tenant';

let env: Awaited<ReturnType<typeof makeEnv>>;
let owner = '';
let teacher = '';
let tenantId = '';
let classA = '';
let classB = '';
const ids: Record<string, string> = {};
const T = (path: string) => `/v1/t/sunrise${path}`;

/** Adds a staff login with one role limited to a scope (as the Org Owner will from the people screens later). */
async function addStaff(phone: string, roleKey: string, scope: { type: string; id: string | null }) {
  const u = await env.deps.control.query<{ id: string }>('INSERT INTO app_user (phone, password_hash) VALUES ($1, $2) RETURNING id', [phone, hashPassword('staff password 1')]);
  await env.deps.control.query(`INSERT INTO user_tenant (user_id, tenant_id, region) VALUES ($1, $2, 'in')`, [u.rows[0].id, tenantId]);
  await withTenant(env.deps.regions.in, tenantId, async (tx) => {
    const m = await tx.query<{ id: string }>('INSERT INTO membership (user_id, display_name) VALUES ($1, $2) RETURNING id', [u.rows[0].id, roleKey]);
    const r = await tx.query<{ id: string }>('SELECT id FROM role WHERE key = $1', [roleKey]);
    await tx.query('INSERT INTO membership_role (membership_id, role_id, scope_type, scope_id) VALUES ($1, $2, $3, $4)', [m.rows[0].id, r.rows[0].id, scope.type, scope.id]);
  });
  return env.loginAs(phone, 'staff password 1');
}

beforeAll(async () => {
  env = await makeEnv(); // clock: 2026-12-01 11:30 in India
  const s = await env.signupOrg({ subdomain: 'sunrise', email: 'owner@example.com' });
  tenantId = s.body.tenantId;
  owner = await env.loginAs('owner@example.com');
});
afterAll(() => env.close());

describe('classes and students', () => {
  it('creates classes in a branch', async () => {
    const branch = (await env.call('GET', T('/branches'), { token: owner })).body.branches[0].id;
    classA = (await env.call('POST', T('/classes'), { token: owner, body: { name: 'Class 5-A', branchId: branch } })).body.id;
    classB = (await env.call('POST', T('/classes'), { token: owner, body: { name: 'Class 5-B', branchId: branch } })).body.id;
    expect((await env.call('POST', T('/classes'), { token: owner, body: { name: 'class 5-a', branchId: branch } })).body.error).toBe('class_exists');
    expect((await env.call('GET', T('/classes'), { token: owner })).body.classes.map((c: any) => c.name)).toEqual(['Class 5-A', 'Class 5-B']);
  });

  it('admits students with unique admission numbers', async () => {
    for (const [key, name, cls, adm] of [['asha', 'Asha', classA, 'A001'], ['bilal', 'Bilal', classA, 'A002'], ['chen', 'Chen', classA, 'A003'], ['dev', 'Dev', classB, 'B001']] as const) {
      const r = await env.call('POST', T('/students'), { token: owner, body: { name, groupId: cls, admissionNo: adm, guardianName: `${name} parent`, guardianPhone: '+919800000000' } });
      expect(r.status).toBe(201);
      ids[key] = r.body.id;
    }
    expect((await env.call('POST', T('/students'), { token: owner, body: { name: 'Dup', groupId: classA, admissionNo: 'A001' } })).body.error).toBe('admission_no_taken');
    const list = await env.call('GET', T(`/students?groupId=${classA}`), { token: owner });
    expect(list.body.students.map((s: any) => s.name)).toEqual(['Asha', 'Bilal', 'Chen']);
    expect((await env.call('GET', T('/students?q=B00'), { token: owner })).body.students.map((s: any) => s.name)).toEqual(['Dev']);
  });

  it("enforces the plan's student limit", async () => {
    await env.deps.control.query(`UPDATE plan SET limits = limits || '{"max_students": 4}' WHERE id = 'growth'`);
    const r = await env.call('POST', T('/students'), { token: owner, body: { name: 'Extra', groupId: classB } });
    expect(r).toMatchObject({ status: 403, body: { error: 'plan_limit' } });
    await env.deps.control.query(`UPDATE plan SET limits = limits || '{"max_students": 3000}' WHERE id = 'growth'`);
  });
});

describe('attendance', () => {
  it('a subject teacher marks only their own class', async () => {
    teacher = await addStaff('+919811111111', 'subject_teacher', { type: 'group', id: classA });
    const classes = (await env.call('GET', T('/classes'), { token: teacher })).body.classes;
    expect(classes.map((c: any) => c.name)).toEqual(['Class 5-A']);

    const roster = await env.call('GET', T(`/attendance?groupId=${classA}&day=2026-12-01`), { token: teacher });
    expect(roster.body).toMatchObject({ canEdit: true, locked: false, marked: false });
    expect(roster.body.students).toHaveLength(3);

    const save = await env.call('PUT', T('/attendance'), { token: teacher, body: { groupId: classA, day: '2026-12-01', entries: [
      { studentId: ids.asha, status: 'present' }, { studentId: ids.bilal, status: 'absent' }, { studentId: ids.chen, status: 'late' }] } });
    expect(save.body.saved).toBe(3);
    expect((await env.call('PUT', T('/attendance'), { token: teacher, body: { groupId: classB, day: '2026-12-01', entries: [{ studentId: ids.dev, status: 'present' }] } })).body.error).toBe('out_of_scope');
    expect((await env.call('PUT', T('/attendance'), { token: teacher, body: { groupId: classA, day: '2026-12-01', entries: [{ studentId: ids.dev, status: 'present' }] } })).body.error).toBe('not_in_class');
    expect((await env.call('PUT', T('/attendance'), { token: teacher, body: { groupId: classA, day: '2026-12-02', entries: [{ studentId: ids.asha, status: 'present' }] } })).body.error).toBe('future_day');
  });

  it('locks past days: the teacher cannot change them, the owner can (audited)', async () => {
    env.clock.now = new Date('2026-12-02T06:00:00Z');
    teacher = await env.loginAs('+919811111111', 'staff password 1');
    owner = await env.loginAs('owner@example.com');
    const r = await env.call('GET', T(`/attendance?groupId=${classA}&day=2026-12-01`), { token: teacher });
    expect(r.body).toMatchObject({ locked: true, canEdit: false });
    const change = { groupId: classA, day: '2026-12-01', entries: [{ studentId: ids.bilal, status: 'leave' }] };
    expect((await env.call('PUT', T('/attendance'), { token: teacher, body: change })).body.error).toBe('no_role');
    expect((await env.call('PUT', T('/attendance'), { token: owner, body: change })).body.saved).toBe(1);
    const audit = (await env.call('GET', T('/audit'), { token: owner })).body.entries;
    expect(audit[0]).toMatchObject({ action: 'attendance.locked_day_changed', before: { changes: [{ studentId: ids.bilal, status: 'absent' }] }, after: { changes: [{ studentId: ids.bilal, status: 'leave' }] } });

    await env.call('PUT', T('/attendance'), { token: teacher, body: { groupId: classA, day: '2026-12-02', entries: [
      { studentId: ids.asha, status: 'present' }, { studentId: ids.bilal, status: 'present' }, { studentId: ids.chen, status: 'absent' }] } });
  });

  it('summarises attendance with percentages (late counts as present)', async () => {
    const s = await env.call('GET', T(`/attendance/summary?groupId=${classA}&from=2026-12-01&to=2026-12-31`), { token: owner });
    expect(s.body.daysMarked).toBe(2);
    const by = Object.fromEntries(s.body.students.map((x: any) => [x.name, x]));
    expect(by.Asha).toMatchObject({ present: 2, percent: 100 });
    expect(by.Bilal).toMatchObject({ present: 1, leave: 1, percent: 50 });
    expect(by.Chen).toMatchObject({ late: 1, absent: 1, percent: 50 });
    expect((await env.call('GET', T(`/attendance/summary?groupId=${classB}&from=2026-12-01&to=2026-12-31`), { token: teacher })).body.error).toBe('out_of_scope');
  });
});

describe('fees', () => {
  let tuition = '';
  it('charges a fee to everyone in the class', async () => {
    const r = await env.call('POST', T('/fees/items'), { token: owner, body: { name: 'Term 1 tuition', groupId: classA, amountMinor: 500000, dueDate: '2026-12-10' } });
    expect(r.body.students).toBe(3);
    tuition = r.body.id;
    const all = await env.call('POST', T('/fees/items'), { token: owner, body: { name: 'Annual day', groupId: null, amountMinor: 50000, dueDate: '2026-11-30' } });
    expect(all.body.students).toBe(4);
    expect((await env.call('POST', T('/fees/items'), { token: teacher, body: { name: 'x', groupId: classA, amountMinor: 1, dueDate: '2026-12-10' } })).body.error).toBe('no_role');
    const items = (await env.call('GET', T('/fees/items'), { token: owner })).body.items;
    expect(items.map((i: any) => [i.name, i.group_name, i.students])).toEqual([['Annual day', 'All students', 4], ['Term 1 tuition', 'Class 5-A', 3]]);
  });

  it('a student joining later gets only fees not yet due', async () => {
    const r = await env.call('POST', T('/students'), { token: owner, body: { name: 'Esha', groupId: classA } });
    ids.esha = r.body.id;
    const l = await env.call('GET', T(`/fees/students/${ids.esha}`), { token: owner });
    expect(l.body.fees.map((f: any) => f.name)).toEqual(['Term 1 tuition']);
    expect(l.body.due).toBe(500000);
  });

  it('concession, part payment with numbered receipts, no over-collection', async () => {
    const ledger = (await env.call('GET', T(`/fees/students/${ids.asha}`), { token: owner })).body;
    expect(ledger.due).toBe(550000);
    const feeRow = ledger.fees.find((f: any) => f.name === 'Term 1 tuition');
    expect((await env.call('POST', T(`/fees/student-fees/${feeRow.id}/concession`), { token: owner, body: { amountMinor: 100000, reason: 'Sibling discount' } })).status).toBe(204);

    const p1 = await env.call('POST', T('/fees/payments'), { token: owner, body: { studentId: ids.asha, amountMinor: 200000, method: 'cash' } });
    expect(p1.body).toMatchObject({ receiptNo: 1, due: 250000 });
    expect((await env.call('POST', T('/fees/payments'), { token: owner, body: { studentId: ids.asha, amountMinor: 100, method: 'upi' } })).body.error).toBe('reference_required');
    expect((await env.call('POST', T('/fees/payments'), { token: owner, body: { studentId: ids.asha, amountMinor: 250001, method: 'cash' } })).body.error).toBe('more_than_due');
    const p2 = await env.call('POST', T('/fees/payments'), { token: owner, body: { studentId: ids.bilal, amountMinor: 50000, method: 'upi', reference: 'UPI123' } });
    expect(p2.body.receiptNo).toBe(2);

    const after = (await env.call('GET', T(`/fees/students/${ids.asha}`), { token: owner })).body;
    expect(after.fees.map((f: any) => [f.name, f.status, f.paid])).toEqual([['Annual day', 'paid', 50000], ['Term 1 tuition', 'part_paid', 150000]]);
    const rc = await env.call('GET', T(`/fees/receipts/${p1.body.id}`), { token: owner });
    expect(rc.body).toMatchObject({ organisation: 'Sunrise School', receiptNo: 1, amountMinor: 200000, currency: 'INR', balanceAfter: 250000, student: { name: 'Asha', admission_no: 'A001', group_name: 'Class 5-A' } });

    // a concession cannot leave the student having paid more than they owe
    expect((await env.call('POST', T(`/fees/student-fees/${feeRow.id}/concession`), { token: owner, body: { amountMinor: 450000, reason: 'x' } })).body.error).toBe('already_paid');
  });

  it('shows dues and overdue amounts per class', async () => {
    const d = (await env.call('GET', T(`/fees/dues?groupId=${classA}`), { token: owner })).body;
    const by = Object.fromEntries(d.students.map((s: any) => [s.name, s]));
    expect(by.Asha).toMatchObject({ total: 450000, paid: 200000, due: 250000, overdue: 0 });
    expect(by.Chen).toMatchObject({ total: 550000, paid: 0, overdue: 50000 }); // annual day was due on 30 Nov
    expect(d.totals.due).toBe(250000 + 500000 + 550000 + 500000);
  });

  it('refunds a payment (once) and the due goes back up', async () => {
    const ledger = (await env.call('GET', T(`/fees/students/${ids.bilal}`), { token: owner })).body;
    const pay = ledger.payments[0];
    expect((await env.call('POST', T(`/fees/payments/${pay.id}/refund`), { token: owner, body: { reason: 'Paid twice by mistake' } })).status).toBe(204);
    expect((await env.call('POST', T(`/fees/payments/${pay.id}/refund`), { token: owner, body: { reason: 'again' } })).body.error).toBe('already_refunded');
    expect((await env.call('GET', T(`/fees/students/${ids.bilal}`), { token: owner })).body.due).toBe(550000);
    expect((await env.call('GET', T(`/fees/students/${ids.bilal}`), { token: teacher })).body.error).toBe('no_role'); // subject teachers do not see fees
  });

  it('overview numbers', async () => {
    const s = (await env.call('GET', T('/summary'), { token: owner })).body;
    expect(s).toMatchObject({ activeStudents: 5, attendanceToday: { marked: 3, present: 2 }, fees: { currency: 'INR', collectedThisMonth: 200000 } });
  });
});

describe('students leaving, and read-only mode', () => {
  it('archiving removes a student from the class roster; restoring brings them back', async () => {
    expect((await env.call('POST', T(`/students/${ids.chen}/status`), { token: owner, body: { status: 'archived', reason: 'Left school' } })).status).toBe(204);
    const roster = (await env.call('GET', T(`/attendance?groupId=${classA}&day=2026-12-02`), { token: owner })).body;
    expect(roster.students.map((s: any) => s.name)).not.toContain('Chen');
    expect((await env.call('POST', T(`/students/${ids.chen}/status`), { token: owner, body: { status: 'active', reason: 'Came back' } })).status).toBe(204);
    expect((await env.call('GET', T(`/students?groupId=${classA}`), { token: owner })).body.students.map((s: any) => s.name)).toContain('Chen');
  });

  it('moves a student to another class', async () => {
    expect((await env.call('POST', T(`/students/${ids.esha}/class`), { token: owner, body: { groupId: classB } })).status).toBe(204);
    expect((await env.call('GET', T(`/students?groupId=${classB}`), { token: owner })).body.students.map((s: any) => s.name)).toEqual(['Dev', 'Esha']);
  });

  it('read-only tenants can view but not change', async () => {
    await env.deps.control.query(`UPDATE subscription SET state = 'read_only' WHERE tenant_id = $1`, [tenantId]);
    expect((await env.call('GET', T(`/attendance?groupId=${classA}&day=2026-12-02`), { token: owner })).status).toBe(200);
    expect((await env.call('GET', T(`/fees/dues`), { token: owner })).status).toBe(200);
    expect((await env.call('PUT', T('/attendance'), { token: owner, body: { groupId: classA, day: '2026-12-02', entries: [{ studentId: ids.asha, status: 'absent' }] } })).body.error).toBe('read_only');
    expect((await env.call('POST', T('/fees/payments'), { token: owner, body: { studentId: ids.asha, amountMinor: 100, method: 'cash' } })).body.error).toBe('read_only');
  });
});
