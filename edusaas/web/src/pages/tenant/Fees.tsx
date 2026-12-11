import { useState, type FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api, date, money } from '../../api';
import { Alert, Empty, Field, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { useMe } from './TenantLayout';
import { loadClasses, toMinor, todayLocal } from './school';

type Dues = { currency: string; totals: { total: number; paid: number; due: number; overdue: number }; students: { id: string; name: string; admission_no: string | null; guardian_phone: string | null; group_name: string | null; total: number; paid: number; due: number; overdue: number }[] };
type Item = { id: string; name: string; group_name: string; amount_minor: number; due_date: string; students: number; billed: number; concession: number };

export default function Fees() {
  const { sub } = useParams();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'dues';
  return (
    <>
      <PageTitle title="Fees" subtitle="Charge fees to classes, collect payments with numbered receipts, and follow up on dues."
        actions={
          <div className="flex rounded-md border border-slate-300 bg-white p-0.5 text-sm">
            {[['dues', 'Dues & collection'], ['items', 'Fee items']].map(([id, label]) => (
              <button key={id} className={`rounded px-3 py-1.5 ${tab === id ? 'bg-brand-600 text-white' : 'text-slate-600'}`} onClick={() => setParams({ tab: id })}>{label}</button>
            ))}
          </div>
        } />
      {tab === 'dues' ? <DuesView sub={sub!} /> : <ItemsView sub={sub!} />}
    </>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return <div className="card py-4"><div className="text-xs uppercase tracking-wide text-slate-500">{label}</div><div className={`mt-1 text-xl font-semibold ${tone ?? ''}`}>{value}</div></div>;
}

function DuesView({ sub }: { sub: string }) {
  const classes = useLoad(() => loadClasses(sub), [sub]);
  const [groupId, setGroupId] = useState('');
  const [onlyDue, setOnlyDue] = useState(true);
  const d = useLoad(() => api.get<Dues>(`/v1/t/${sub}/fees/dues${groupId ? `?groupId=${groupId}` : ''}`), [sub, groupId]);
  const rows = d.data?.students.filter((s) => !onlyDue || s.due > 0) ?? [];
  const cur = d.data?.currency ?? 'INR';
  return (
    <>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <label><span className="label">Class</span>
          <select className="input" value={groupId} onChange={(e) => setGroupId(e.target.value)}>
            <option value="">All classes</option>
            {classes.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" checked={onlyDue} onChange={(e) => setOnlyDue(e.target.checked)} /> Only students with dues</label>
      </div>
      <LoadState loading={d.loading && !d.data} error={d.error}>
        {d.data && (
          <>
            <div className="mb-4 grid gap-3 sm:grid-cols-4">
              <Stat label="Total fees" value={money(d.data.totals.total, cur)} />
              <Stat label="Collected" value={money(d.data.totals.paid, cur)} tone="text-emerald-700" />
              <Stat label="Outstanding" value={money(d.data.totals.due, cur)} />
              <Stat label="Overdue" value={money(d.data.totals.overdue, cur)} tone={d.data.totals.overdue ? 'text-red-700' : ''} />
            </div>
            <div className="card overflow-x-auto p-0">
              {rows.length === 0 ? <Empty>{onlyDue ? 'Nobody has dues here.' : 'No students.'}</Empty> : (
                <table className="w-full">
                  <thead><tr><th className="th">Student</th><th className="th">Class</th><th className="th">Guardian phone</th><th className="th text-right">Fees</th><th className="th text-right">Paid</th><th className="th text-right">Due</th><th className="th text-right">Overdue</th><th className="th"></th></tr></thead>
                  <tbody>
                    {rows.map((s) => (
                      <tr key={s.id}>
                        <td className="td"><div className="font-medium">{s.name}</div><div className="text-xs text-slate-500">{s.admission_no}</div></td>
                        <td className="td">{s.group_name ?? '—'}</td>
                        <td className="td text-slate-500">{s.guardian_phone ?? '—'}</td>
                        <td className="td text-right">{money(s.total, cur)}</td>
                        <td className="td text-right text-emerald-700">{money(s.paid, cur)}</td>
                        <td className="td text-right font-medium">{money(s.due, cur)}</td>
                        <td className={`td text-right ${s.overdue ? 'font-medium text-red-700' : 'text-slate-400'}`}>{money(s.overdue, cur)}</td>
                        <td className="td text-right"><Link to={`students/${s.id}`} className="btn-secondary px-2 py-1 text-xs">{s.due > 0 ? 'Collect' : 'Open'}</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </LoadState>
    </>
  );
}

function ItemsView({ sub }: { sub: string }) {
  const { can, me } = useMe();
  const classes = useLoad(() => loadClasses(sub), [sub]);
  const items = useLoad(() => api.get<{ items: Item[] }>(`/v1/t/${sub}/fees/items`).then((r) => r.items), [sub]);
  const [f, setF] = useState({ name: '', groupId: '', amount: '', dueDate: todayLocal() });
  const [done, setDone] = useState<string | null>(null);
  const act = useAction();
  const cur = me.tenant.currency;
  const create = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      const r = await api.post<{ students: number }>(`/v1/t/${sub}/fees/items`, { name: f.name, groupId: f.groupId || null, amountMinor: toMinor(f.amount), dueDate: f.dueDate });
      setDone(`Charged to ${r.students} student${r.students === 1 ? '' : 's'}.`);
      setF({ ...f, name: '', amount: '' });
      items.reload();
    });
  };
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="card overflow-x-auto p-0 lg:col-span-2">
        <LoadState loading={items.loading && !items.data} error={items.error}>
          {items.data?.length === 0 ? <Empty>No fee items yet.</Empty> : (
            <table className="w-full">
              <thead><tr><th className="th">Fee</th><th className="th">For</th><th className="th">Due</th><th className="th text-right">Per student</th><th className="th text-right">Students</th><th className="th text-right">Billed (after concessions)</th></tr></thead>
              <tbody>
                {items.data?.map((i) => (
                  <tr key={i.id}>
                    <td className="td font-medium">{i.name}</td><td className="td">{i.group_name}</td><td className="td">{date(i.due_date)}</td>
                    <td className="td text-right">{money(i.amount_minor, cur)}</td><td className="td text-right">{i.students}</td><td className="td text-right">{money(i.billed - i.concession, cur)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </LoadState>
      </div>
      {can('fees.manage') && (
        <form onSubmit={create} className="card h-fit space-y-3">
          <h2 className="font-medium">New fee</h2>
          <Field label="Name"><input className="input" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Term 1 tuition" /></Field>
          <Field label="Charge to">
            <select className="input" value={f.groupId} onChange={(e) => setF({ ...f, groupId: e.target.value })}>
              <option value="">All students</option>
              {classes.data?.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.students})</option>)}
            </select>
          </Field>
          <Field label={`Amount per student (${cur})`}><input className="input" required type="number" min="0.01" step="0.01" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></Field>
          <Field label="Due date" hint="Students who join later are charged if this date has not passed."><input className="input" required type="date" value={f.dueDate} onChange={(e) => setF({ ...f, dueDate: e.target.value })} /></Field>
          {act.error && <Alert>{act.error}</Alert>}
          {done && <Alert kind="success">{done}</Alert>}
          <button className="btn-primary w-full" disabled={act.busy}>Charge fee</button>
        </form>
      )}
    </div>
  );
}
