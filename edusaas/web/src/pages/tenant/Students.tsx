import { useState, type FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api, date } from '../../api';
import { Alert, Badge, Empty, Field, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { useMe } from './TenantLayout';
import { loadClasses } from './school';

type Student = { id: string; name: string; status: string; admission_no: string | null; guardian_name: string | null; guardian_phone: string | null; date_of_birth: string | null; group_id: string | null; group_name: string | null };
const blank = { name: '', admissionNo: '', guardianName: '', guardianPhone: '', dateOfBirth: '' };

export default function Students() {
  const { sub } = useParams();
  const { can } = useMe();
  const [params, setParams] = useSearchParams();
  const groupId = params.get('class') ?? '';
  const status = params.get('status') ?? 'active';
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const classes = useLoad(() => loadClasses(sub!), [sub]);
  const branches = useLoad(() => (can('branches.manage') ? api.get<{ branches: { id: string; name: string }[] }>(`/v1/t/${sub}/branches`).then((r) => r.branches) : Promise.resolve([])), [sub]);
  const list = useLoad(() => {
    const p = new URLSearchParams({ status });
    if (groupId) p.set('groupId', groupId);
    if (q) p.set('q', q);
    return api.get<{ students: Student[] }>(`/v1/t/${sub}/students?${p}`).then((r) => r.students);
  }, [sub, groupId, status, q]);

  const [adding, setAdding] = useState(false);
  const [f, setF] = useState(blank);
  const [newClass, setNewClass] = useState({ name: '', branchId: '' });
  const [moving, setMoving] = useState<{ id: string; groupId: string } | null>(null);
  const act = useAction();
  const reloadAll = () => { list.reload(); classes.reload(); };

  const admit = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      await api.post(`/v1/t/${sub}/students`, { ...f, groupId: groupId || classes.data?.[0]?.id, dateOfBirth: f.dateOfBirth || undefined });
      setF(blank); setAdding(false); reloadAll();
    });
  };
  const addClass = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      const r = await api.post<{ id: string }>(`/v1/t/${sub}/classes`, { name: newClass.name, branchId: newClass.branchId || branches.data?.[0]?.id });
      setNewClass({ name: '', branchId: '' }); classes.reload(); setParams({ class: r.id });
    });
  };
  const setStatus = (s: Student, to: string) => {
    const reason = to === 'active' ? 'Restored' : prompt(`Why is ${s.name} leaving? (recorded in the audit log)`);
    if (!reason) return;
    act.run(async () => { await api.post(`/v1/t/${sub}/students/${s.id}/status`, { status: to, reason }); reloadAll(); });
  };
  const move = () => moving && act.run(async () => { await api.post(`/v1/t/${sub}/students/${moving.id}/class`, { groupId: moving.groupId }); setMoving(null); reloadAll(); });

  const currentClass = classes.data?.find((c) => c.id === groupId);
  const canManage = can('people.manage');

  return (
    <>
      <PageTitle title="Students" subtitle="Admit students, organise them into classes, and see guardian details."
        actions={canManage && (classes.data?.length ?? 0) > 0 && <button className="btn-primary" onClick={() => setAdding(true)}>+ Admit student</button>} />
      {act.error && <div className="mb-4"><Alert>{act.error}</Alert></div>}
      <div className="grid gap-4 lg:grid-cols-4">
        <aside className="card h-fit p-3">
          <h2 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Classes</h2>
          <LoadState loading={classes.loading} error={classes.error}>
            <button className={`block w-full rounded px-2 py-1.5 text-left text-sm ${!groupId ? 'bg-brand-50 font-medium text-brand-700' : 'hover:bg-slate-50'}`} onClick={() => setParams({ status })}>All classes</button>
            {classes.data?.map((c) => (
              <button key={c.id} className={`flex w-full justify-between rounded px-2 py-1.5 text-left text-sm ${groupId === c.id ? 'bg-brand-50 font-medium text-brand-700' : 'hover:bg-slate-50'}`} onClick={() => setParams({ class: c.id, status })}>
                <span>{c.name}</span><span className="text-xs text-slate-400">{c.students}</span>
              </button>
            ))}
            {classes.data?.length === 0 && <p className="px-2 py-2 text-xs text-slate-500">No classes yet.</p>}
          </LoadState>
          {can('branches.manage') && (
            <form onSubmit={addClass} className="mt-3 space-y-2 border-t border-slate-100 px-2 pt-3">
              <input className="input" placeholder="New class, e.g. Class 6-A" required value={newClass.name} onChange={(e) => setNewClass({ ...newClass, name: e.target.value })} />
              {(branches.data?.length ?? 0) > 1 && (
                <select className="input" value={newClass.branchId} onChange={(e) => setNewClass({ ...newClass, branchId: e.target.value })}>
                  {branches.data?.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              )}
              <button className="btn-secondary w-full" disabled={act.busy}>Add class</button>
            </form>
          )}
        </aside>

        <section className="space-y-4 lg:col-span-3">
          {adding && (
            <form onSubmit={admit} className="card grid gap-3 sm:grid-cols-2">
              <h2 className="font-medium sm:col-span-2">Admit a student {currentClass ? `to ${currentClass.name}` : classes.data?.[0] ? `to ${classes.data[0].name}` : ''}</h2>
              <Field label="Full name"><input className="input" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoFocus /></Field>
              <Field label="Admission no. (optional)"><input className="input" value={f.admissionNo} onChange={(e) => setF({ ...f, admissionNo: e.target.value })} /></Field>
              <Field label="Guardian name"><input className="input" value={f.guardianName} onChange={(e) => setF({ ...f, guardianName: e.target.value })} /></Field>
              <Field label="Guardian mobile"><input className="input" type="tel" value={f.guardianPhone} onChange={(e) => setF({ ...f, guardianPhone: e.target.value })} /></Field>
              <Field label="Date of birth (optional)"><input className="input" type="date" value={f.dateOfBirth} onChange={(e) => setF({ ...f, dateOfBirth: e.target.value })} /></Field>
              <div className="flex items-end gap-2">
                <button type="button" className="btn-secondary" onClick={() => setAdding(false)}>Cancel</button>
                <button className="btn-primary" disabled={act.busy}>Admit</button>
              </div>
            </form>
          )}

          <div className="flex flex-wrap gap-2">
            <form className="flex flex-1 gap-2" onSubmit={(e) => { e.preventDefault(); setQ(search); }}>
              <input className="input max-w-xs" placeholder="Name, admission no. or phone" value={search} onChange={(e) => setSearch(e.target.value)} />
              <button className="btn-secondary">Search</button>
            </form>
            <select className="input max-w-[10rem]" value={status} onChange={(e) => setParams(groupId ? { class: groupId, status: e.target.value } : { status: e.target.value })}>
              <option value="active">Active</option><option value="archived">Left school</option><option value="transferred">Transferred</option>
            </select>
          </div>

          <div className="card overflow-x-auto p-0">
            <LoadState loading={list.loading} error={list.error}>
              {list.data?.length === 0 ? <Empty>{classes.data?.length === 0 ? 'Add a class first, then admit students.' : 'No students here yet.'}</Empty> : (
                <table className="w-full">
                  <thead><tr><th className="th">Student</th><th className="th">Class</th><th className="th">Guardian</th><th className="th">Born</th><th className="th"></th></tr></thead>
                  <tbody>
                    {list.data?.map((s) => (
                      <tr key={s.id}>
                        <td className="td"><div className="font-medium">{s.name}</div><div className="text-xs text-slate-500">{s.admission_no ?? '—'}{s.status !== 'active' && <> · <Badge value={s.status} /></>}</div></td>
                        <td className="td">
                          {moving?.id === s.id ? (
                            <div className="flex gap-1">
                              <select className="input py-1" value={moving.groupId} onChange={(e) => setMoving({ ...moving, groupId: e.target.value })}>{classes.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
                              <button className="btn-primary px-2 py-1 text-xs" onClick={move}>Move</button>
                              <button className="btn-secondary px-2 py-1 text-xs" onClick={() => setMoving(null)}>×</button>
                            </div>
                          ) : s.group_name ?? '—'}
                        </td>
                        <td className="td"><div>{s.guardian_name ?? '—'}</div><div className="text-xs text-slate-500">{s.guardian_phone}</div></td>
                        <td className="td text-slate-500">{date(s.date_of_birth)}</td>
                        <td className="td whitespace-nowrap text-right text-xs">
                          {can('fees.view') && <Link className="mr-3 text-brand-600 hover:underline" to={`../fees/students/${s.id}`}>Fees</Link>}
                          {canManage && s.status === 'active' && <>
                            <button className="mr-3 text-brand-600 hover:underline" onClick={() => setMoving({ id: s.id, groupId: s.group_id ?? classes.data?.[0]?.id ?? '' })}>Change class</button>
                            <button className="text-red-600 hover:underline" onClick={() => setStatus(s, 'archived')}>Left school</button>
                          </>}
                          {canManage && s.status !== 'active' && <button className="text-brand-600 hover:underline" onClick={() => setStatus(s, 'active')}>Restore</button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </LoadState>
          </div>
        </section>
      </div>
    </>
  );
}
