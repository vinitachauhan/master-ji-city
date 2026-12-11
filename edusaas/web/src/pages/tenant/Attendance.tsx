import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { api } from '../../api';
import { Alert, Empty, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { loadClasses, todayLocal } from './school';

type Status = 'present' | 'absent' | 'late' | 'leave';
type Roster = { day: string; today: string; locked: boolean; future: boolean; canEdit: boolean; marked: boolean; students: { id: string; name: string; admission_no: string | null; status: Status | null }[] };
type Summary = { daysMarked: number; students: { id: string; name: string; admission_no: string | null; present: number; absent: number; late: number; leave: number; marked: number; percent: number | null }[] };

const STATUSES: { id: Status; label: string; short: string; on: string }[] = [
  { id: 'present', label: 'Present', short: 'P', on: 'bg-emerald-600 text-white border-emerald-600' },
  { id: 'absent', label: 'Absent', short: 'A', on: 'bg-red-600 text-white border-red-600' },
  { id: 'late', label: 'Late', short: 'L', on: 'bg-amber-500 text-white border-amber-500' },
  { id: 'leave', label: 'Leave', short: 'Lv', on: 'bg-slate-600 text-white border-slate-600' },
];
const monthStart = (d: string) => `${d.slice(0, 7)}-01`;

export default function Attendance() {
  const { sub } = useParams();
  const [params, setParams] = useSearchParams();
  const classes = useLoad(() => loadClasses(sub!), [sub]);
  const groupId = params.get('class') || classes.data?.[0]?.id || '';
  const day = params.get('day') || todayLocal();
  const tab = params.get('tab') || 'mark';
  const set = (k: string, v: string) => { const p = new URLSearchParams(params); p.set(k, v); if (!p.get('class') && groupId) p.set('class', groupId); setParams(p); };

  return (
    <>
      <PageTitle title="Attendance" subtitle="Mark the class register each day. Past days are locked; only staff with permission can change them, and every change is recorded." />
      <LoadState loading={classes.loading} error={classes.error}>
        {classes.data?.length === 0 ? <div className="card"><Empty>No classes you can mark yet.</Empty></div> : (
          <>
            <div className="mb-4 flex flex-wrap items-end gap-3">
              <label><span className="label">Class</span>
                <select className="input" value={groupId} onChange={(e) => set('class', e.target.value)}>{classes.data?.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.students})</option>)}</select>
              </label>
              {tab === 'mark' && <label><span className="label">Day</span><input className="input" type="date" value={day} max={todayLocal()} onChange={(e) => set('day', e.target.value)} /></label>}
              <div className="ml-auto flex rounded-md border border-slate-300 bg-white p-0.5 text-sm">
                {[['mark', 'Register'], ['summary', 'Summary']].map(([id, label]) => (
                  <button key={id} className={`rounded px-3 py-1.5 ${tab === id ? 'bg-brand-600 text-white' : 'text-slate-600'}`} onClick={() => set('tab', id)}>{label}</button>
                ))}
              </div>
            </div>
            {groupId && (tab === 'mark' ? <Register sub={sub!} groupId={groupId} day={day} /> : <SummaryView sub={sub!} groupId={groupId} />)}
          </>
        )}
      </LoadState>
    </>
  );
}

function Register({ sub, groupId, day }: { sub: string; groupId: string; day: string }) {
  const roster = useLoad(() => api.get<Roster>(`/v1/t/${sub}/attendance?groupId=${groupId}&day=${day}`), [sub, groupId, day]);
  const [marks, setMarks] = useState<Record<string, Status>>({});
  const [saved, setSaved] = useState<string | null>(null);
  const act = useAction();
  useEffect(() => {
    setSaved(null);
    if (roster.data) setMarks(Object.fromEntries(roster.data.students.filter((s) => s.status).map((s) => [s.id, s.status!])));
  }, [roster.data]);

  const r = roster.data;
  const counts = STATUSES.map((s) => ({ ...s, n: Object.values(marks).filter((m) => m === s.id).length }));
  const unmarked = (r?.students.length ?? 0) - Object.keys(marks).length;
  const save = () => act.run(async () => {
    const res = await api.put<{ saved: number }>(`/v1/t/${sub}/attendance`, { groupId, day, entries: Object.entries(marks).map(([studentId, status]) => ({ studentId, status })) });
    setSaved(res.saved ? `Saved ${res.saved} change${res.saved === 1 ? '' : 's'}.` : 'Nothing changed.');
    roster.reload();
  });

  return (
    <LoadState loading={roster.loading && !r} error={roster.error}>
      {r && (
        <div className="card p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-4 py-3 text-sm">
            {counts.map((c) => <span key={c.id}><b>{c.n}</b> {c.label.toLowerCase()}</span>)}
            {unmarked > 0 && <span className="text-amber-700"><b>{unmarked}</b> not marked</span>}
            {r.canEdit && <button className="btn-secondary ml-auto px-2 py-1 text-xs" onClick={() => setMarks((m) => ({ ...Object.fromEntries(r.students.map((s) => [s.id, 'present' as Status])), ...m }))}>Mark the rest present</button>}
          </div>
          {r.locked && <div className="px-4 pt-3"><Alert kind={r.canEdit ? 'warning' : 'info'}>{r.canEdit ? 'This day is locked. Your changes will be recorded in the audit log with the old and new marks.' : 'This day is locked. Ask someone with permission to change locked attendance.'}</Alert></div>}
          {r.students.length === 0 ? <Empty>No students in this class on {r.day}.</Empty> : (
            <ul className="divide-y divide-slate-100">
              {r.students.map((s, i) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
                  <span className="text-sm"><span className="mr-2 inline-block w-6 text-right text-xs text-slate-400">{i + 1}</span>{s.name}{s.admission_no && <span className="ml-2 text-xs text-slate-400">{s.admission_no}</span>}</span>
                  <div className="flex gap-1" role="radiogroup" aria-label={`Attendance for ${s.name}`}>
                    {STATUSES.map((st) => (
                      <button key={st.id} type="button" role="radio" aria-checked={marks[s.id] === st.id} title={st.label} disabled={!r.canEdit}
                        className={`h-8 min-w-[2.25rem] rounded border px-2 text-xs font-semibold transition disabled:cursor-default ${marks[s.id] === st.id ? st.on : 'border-slate-300 bg-white text-slate-600 enabled:hover:bg-slate-50'}`}
                        onClick={() => setMarks((m) => ({ ...m, [s.id]: st.id }))}>{st.short}</button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {r.canEdit && r.students.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 px-4 py-3">
              <button className="btn-primary" disabled={act.busy || Object.keys(marks).length === 0} onClick={save}>{act.busy ? 'Saving…' : 'Save attendance'}</button>
              {saved && <span className="text-sm text-emerald-700">{saved}</span>}
              {act.error && <span className="text-sm text-red-700">{act.error}</span>}
            </div>
          )}
        </div>
      )}
    </LoadState>
  );
}

function SummaryView({ sub, groupId }: { sub: string; groupId: string }) {
  const [range, setRange] = useState({ from: monthStart(todayLocal()), to: todayLocal() });
  const s = useLoad(() => api.get<Summary>(`/v1/t/${sub}/attendance/summary?groupId=${groupId}&from=${range.from}&to=${range.to}`), [sub, groupId, range.from, range.to]);
  return (
    <div className="card p-0">
      <div className="flex flex-wrap items-end gap-3 border-b border-slate-100 px-4 py-3">
        <label><span className="label">From</span><input className="input" type="date" value={range.from} onChange={(e) => setRange({ ...range, from: e.target.value })} /></label>
        <label><span className="label">To</span><input className="input" type="date" value={range.to} onChange={(e) => setRange({ ...range, to: e.target.value })} /></label>
        {s.data && <span className="pb-2 text-sm text-slate-500">{s.data.daysMarked} day{s.data.daysMarked === 1 ? '' : 's'} marked</span>}
      </div>
      <LoadState loading={s.loading && !s.data} error={s.error}>
        {s.data?.students.length === 0 ? <Empty>No students.</Empty> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr><th className="th">Student</th><th className="th">Present</th><th className="th">Late</th><th className="th">Absent</th><th className="th">Leave</th><th className="th">Attendance</th></tr></thead>
              <tbody>
                {s.data?.students.map((x) => (
                  <tr key={x.id}>
                    <td className="td font-medium">{x.name}</td>
                    <td className="td">{x.present}</td><td className="td">{x.late}</td><td className="td">{x.absent}</td><td className="td">{x.leave}</td>
                    <td className="td">
                      {x.percent === null ? '—' : (
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 overflow-hidden rounded bg-slate-100"><div className={`h-full ${x.percent >= 75 ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: `${x.percent}%` }} /></div>
                          <span className={x.percent < 75 ? 'font-medium text-red-700' : ''}>{x.percent}%</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="px-4 py-2 text-xs text-slate-500">Late counts as present. Below 75% is shown in red.</p>
          </div>
        )}
      </LoadState>
    </div>
  );
}
