import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, session } from '../../api';
import { Badge, Empty, LoadState, PageTitle, useLoad } from '../../ui';

type Org = { id: string; name: string; subdomain: string; org_type: string; region: string; state: string };

/** Tenant switcher: every organisation this login belongs to, in any region. */
export default function Orgs() {
  const nav = useNavigate();
  const orgs = useLoad(() => api.get<{ tenants: Org[] }>('/v1/me/tenants'));
  useEffect(() => {
    if ((orgs.error as any)?.status === 401) nav('/login');
  }, [orgs.error, nav]);
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <PageTitle title="Your organisations" subtitle="Choose where to work. One login works for all of them."
        actions={<button className="btn-secondary" onClick={() => { session.setTenant(null); nav('/login'); }}>Log out</button>} />
      <LoadState loading={orgs.loading} error={(orgs.error as any)?.status === 401 ? null : orgs.error}>
        <div className="space-y-3">
          {orgs.data?.tenants.length === 0 && <Empty>No organisations yet.</Empty>}
          {orgs.data?.tenants.map((o) => (
            <Link key={o.id} to={`/t/${o.subdomain}`} className="card flex items-center justify-between hover:border-brand-500">
              <div>
                <div className="font-medium">{o.name}</div>
                <div className="text-xs text-slate-500">{o.subdomain} · {o.org_type} · data in {o.region.toUpperCase()}</div>
              </div>
              <Badge value={o.state} />
            </Link>
          ))}
        </div>
        <Link to="/signup" className="btn-secondary mt-6">+ Add another organisation</Link>
      </LoadState>
    </div>
  );
}
