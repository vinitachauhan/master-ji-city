import { useMe } from './TenantLayout';
import { PageTitle } from '../../ui';

const MODULE_LABEL: Record<string, string> = {
  core: 'Core', people: 'People', attendance: 'Attendance', timetable: 'Timetable', notices: 'Notices', reports: 'Reports',
  assessment: 'Assessment', results: 'Results', fees: 'Fees', lms: 'Learning', operations: 'Operations', live: 'Live classes',
  hr: 'HR', transport: 'Transport', hostel: 'Hostel', library: 'Library',
};

export default function Overview() {
  const { me } = useMe();
  const groups = me.permissions.reduce<Record<string, string[]>>((acc, p) => {
    const area = p.split('.')[0];
    (acc[area] ??= []).push(p.split('.').slice(1).join('.'));
    return acc;
  }, {});
  return (
    <>
      <PageTitle title={me.tenant.name} subtitle={`${me.tenant.subdomain} · ${me.tenant.orgType} · data stored in ${me.tenant.region.toUpperCase()} · billed in ${me.tenant.currency}`} />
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
