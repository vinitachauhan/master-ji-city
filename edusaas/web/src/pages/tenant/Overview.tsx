import { Link, useParams } from 'react-router-dom';
import { api, money } from '../../api';
import { useLoad } from '../../ui';
import { PageTitle } from '../../ui';
import { useMe } from './TenantLayout';

type Summary = { today: string; activeStudents?: number; attendanceToday?: { marked: number; present: number; classes: number; percent: number | null }; fees?: { currency: string; collectedThisMonth: number; outstanding: number } };

const MODULE_LABEL: Record<string, string> = {
  core: 'Core', people: 'People', attendance: 'Attendance', timetable: 'Timetable', notices: 'Notices', reports: 'Reports',
  assessment: 'Assessment', results: 'Results', fees: 'Fees', lms: 'Learning', operations: 'Operations', live: 'Live classes',
  hr: 'HR', transport: 'Transport', hostel: 'Hostel', library: 'Library',
};

function Tile({ label, value, note, to }: { label: string; value: string; note?: string; to: string }) {
  return (
    <Link to={to} className="card block py-4 hover:border-brand-500">
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {note && <div className="mt-1 text-xs text-slate-500">{note}</div>}
    </Link>
  );
}

export default function Overview() {
  const { sub } = useParams();
  const { me } = useMe();
  const s = useLoad(() => api.get<Summary>(`/v1/t/${sub}/summary`), [sub]);
  const d = s.data;
  const groups = me.permissions.reduce<Record<string, string[]>>((acc, p) => {
    const area = p.split('.')[0];
    (acc[area] ??= []).push(p.split('.').slice(1).join('.'));
    return acc;
  }, {});
  return (
    <>
      <PageTitle title={me.tenant.name} subtitle={`${me.tenant.subdomain} · ${me.tenant.orgType} · data stored in ${me.tenant.region.toUpperCase()} · billed in ${me.tenant.currency}`} />
      {d && (
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {d.activeStudents !== undefined && <Tile to="students" label="Active students" value={String(d.activeStudents)} />}
          {d.attendanceToday && <Tile to="attendance" label="Attendance today" value={d.attendanceToday.percent === null ? 'Not marked' : `${d.attendanceToday.percent}%`} note={d.attendanceToday.marked ? `${d.attendanceToday.present} of ${d.attendanceToday.marked} present · ${d.attendanceToday.classes} class${d.attendanceToday.classes === 1 ? '' : 'es'}` : undefined} />}
          {d.fees && <Tile to="fees" label="Collected this month" value={money(d.fees.collectedThisMonth, d.fees.currency)} />}
          {d.fees && <Tile to="fees" label="Outstanding fees" value={money(d.fees.outstanding, d.fees.currency)} />}
        </div>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card">
          <h2 className="mb-3 font-medium">Modules in your plan ({me.plan})</h2>
          <div className="flex flex-wrap gap-2">
            {me.modules.map((m) => <span key={m} className="rounded-md bg-slate-100 px-2 py-1 text-xs">{MODULE_LABEL[m] ?? m}</span>)}
          </div>
          {me.flags.length > 0 && (
            <>
              <h3 className="mb-2 mt-5 text-sm font-medium">Early-access features</h3>
              <div className="flex flex-wrap gap-2">{me.flags.map((f) => <span key={f} className="rounded-md bg-violet-100 px-2 py-1 text-xs text-violet-800">{f}</span>)}</div>
            </>
          )}
        </section>
        <section className="card">
          <h2 className="mb-3 font-medium">What you can do</h2>
          {Object.keys(groups).length === 0 && <p className="text-sm text-slate-500">Nothing right now.</p>}
          <dl className="space-y-2 text-sm">
            {Object.entries(groups).map(([area, actions]) => (
              <div key={area} className="flex gap-3">
                <dt className="w-28 shrink-0 font-medium capitalize text-slate-700">{area.replace(/_/g, ' ')}</dt>
                <dd className="text-slate-600">{actions.map((a) => a.replace(/_/g, ' ')).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
