import { useState } from 'react';
import { Link } from 'react-router-dom';
import { consoleApi, date } from '../../api';
import { Badge, Empty, LoadState, PageTitle, useLoad } from '../../ui';

type Row = { id: string; name: string; subdomain: string; org_type: string; country: string; region: string; status: string; plan_id: string; state: string; trial_ends_at: string | null; created_at: string; active_students: number | null };
const STATES = ['', 'trialing', 'complimentary', 'active', 'past_due', 'read_only', 'suspended', 'cancelled'];

export default function Tenants() {
  const [q, setQ] = useState('');
  const [state, setState] = useState('');
  const [query, setQuery] = useState({ q: '', state: '' });
  const list = useLoad(() => {
    const p = new URLSearchParams();
    if (query.q) p.set('q', query.q);
    if (query.state) p.set('state', query.state);
    return consoleApi.get<{ tenants: Row[] }>(`/tenants?${p}`);
  }, [query.q, query.state]);

  return (
    <>
      <PageTitle title="Tenants" subtitle="Every organisation on the platform (latest 200)." />
      <form className="mb-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setQuery({ q, state }); }}>
        <input className="input max-w-xs" placeholder="Search name or subdomain" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input max-w-[12rem]" value={state} onChange={(e) => { setState(e.target.value); setQuery({ q, state: e.target.value }); }}>
          {STATES.map((s) => <option key={s} value={s}>{s ? s.replace('_', ' ') : 'Any state'}</option>)}
        </select>
        <button className="btn-secondary">Search</button>
      </form>
      <div className="card overflow-x-auto p-0">
        <LoadState loading={list.loading} error={list.error}>
          {list.data?.tenants.length === 0 ? <Empty>No tenants match.</Empty> : (
            <table className="w-full">
              <thead><tr><th className="th">Organisation</th><th className="th">Type</th><th className="th">Region</th><th className="th">Plan</th><th className="th">State</th><th className="th">Students</th><th className="th">Trial ends</th><th className="th">Joined</th></tr></thead>
              <tbody>
                {list.data?.tenants.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="td"><Link to={`/console/tenants/${t.id}`} className="font-medium text-brand-600 hover:underline">{t.name}</Link><div className="text-xs text-slate-500">{t.subdomain}{t.status !== 'ready' && <span className="ml-1 text-red-600">({t.status})</span>}</div></td>
                    <td className="td">{t.org_type}</td>
                    <td className="td">{t.country} / {t.region.toUpperCase()}</td>
                    <td className="td">{t.plan_id}</td>
                    <td className="td"><Badge value={t.state} /></td>
                    <td className="td">{t.active_students ?? '—'}</td>
                    <td className="td text-slate-500">{t.state === 'trialing' ? date(t.trial_ends_at) : '—'}</td>
                    <td className="td text-slate-500">{date(t.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </LoadState>
      </div>
    </>
  );
}
