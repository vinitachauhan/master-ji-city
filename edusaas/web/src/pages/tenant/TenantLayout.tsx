import { createContext, useContext, useEffect } from 'react';
import { Link, NavLink, Outlet, useNavigate, useParams } from 'react-router-dom';
import { api, consoleApi, daysLeft, date, session } from '../../api';
import { Alert, Badge, Loading, useLoad } from '../../ui';

export type Me = {
  tenant: { id: string; name: string; orgType: string; subdomain: string; region: string; currency: string };
  state: string; plan: string; trialEndsAt: string | null; periodEnd: string | null; modules: string[];
  permissions: string[]; flags: string[]; impersonated: boolean;
};

const MeContext = createContext<{ me: Me; reload: () => void; can: (p: string) => boolean } | null>(null);
export const useMe = () => useContext(MeContext)!;

const NAV: { to: string; label: string; perm: string[] | null }[] = [
  { to: '', label: 'Overview', perm: null },
  { to: 'students', label: 'Students', perm: ['people.view'] },
  { to: 'attendance', label: 'Attendance', perm: ['attendance.view', 'attendance.mark'] },
  { to: 'fees', label: 'Fees', perm: ['fees.view'] },
  { to: 'branches', label: 'Branches', perm: ['branches.view'] },
  { to: 'audit', label: 'Audit log', perm: ['audit.view'] },
  { to: 'support-access', label: 'Support access', perm: ['impersonation.approve'] },
];

function StateBanner({ me }: { me: Me }) {
  const left = daysLeft(me.trialEndsAt);
  if (me.state === 'trialing' && left !== null) return <Alert kind="info">Free trial: {left > 0 ? `${left} day${left === 1 ? '' : 's'} left` : 'ends today'} (until {date(me.trialEndsAt)}).</Alert>;
  if (me.state === 'past_due') return <Alert kind="warning">Your last payment did not go through. Please pay to avoid read-only mode.</Alert>;
  if (me.state === 'read_only') return <Alert kind="warning">Read-only: you can see everything, but changes are paused until the subscription is paid. Paying restores full access straight away.</Alert>;
  if (me.state === 'complimentary') return <Alert kind="success">Complimentary access from the EduSaaS team.</Alert>;
  return null;
}

function SupportBanner() {
  const nav = useNavigate();
  const imp = session.impersonation();
  if (!imp) return null;
  const end = async () => {
    try { await consoleApi.post(`/impersonations/${imp.id}/end`); } catch { /* already ended */ }
    session.setImpersonation(null);
    nav('/console/impersonations');
  };
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 bg-red-600 px-4 py-2 text-sm text-white print:hidden">
      <span><b>Support session</b> — you are acting as this organisation's user. Everything is recorded in their audit log. Ends {date(imp.expiresAt)} {new Date(imp.expiresAt).toLocaleTimeString()}.</span>
      <button className="rounded bg-white/20 px-2 py-1 hover:bg-white/30" onClick={end}>End support session</button>
    </div>
  );
}

export default function TenantLayout() {
  const { sub } = useParams();
  const nav = useNavigate();
  const me = useLoad(() => api.get<Me>(`/v1/t/${sub}/me/permissions`), [sub]);
  const status = (me.error as any)?.status;
  useEffect(() => {
    if (status === 401) {
      if (session.impersonation()) { session.setImpersonation(null); nav('/console/impersonations'); } else nav('/login');
    }
  }, [status, nav]);

  if (me.error) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <Alert>{me.error.message}</Alert>
        <Link to="/orgs" className="btn-secondary mt-4">Back to my organisations</Link>
      </div>
    );
  }
  if (!me.data) return <div className="px-4"><Loading /></div>;
  const data = me.data;
  const can = (p: string) => data.permissions.includes(p);

  return (
    <MeContext.Provider value={{ me: data, reload: me.reload, can }}>
      <SupportBanner />
      <div className="flex min-h-screen">
        <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-white p-4 md:block print:hidden">
          <div className="mb-1 font-semibold text-slate-900">{data.tenant.name}</div>
          <div className="mb-5 flex items-center gap-2 text-xs text-slate-500"><span>{data.plan}</span><Badge value={data.state} /></div>
          <nav className="space-y-1">
            {NAV.filter((n) => !n.perm || n.perm.some(can)).map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === ''} className={({ isActive }) => `block rounded-md px-3 py-2 text-sm ${isActive ? 'bg-brand-50 font-medium text-brand-700' : 'text-slate-600 hover:bg-slate-50'}`}>{n.label}</NavLink>
            ))}
          </nav>
          {!data.impersonated && (
            <div className="mt-8 space-y-1 border-t border-slate-100 pt-4 text-sm">
              <Link to="/orgs" className="block text-slate-500 hover:text-slate-800">Switch organisation</Link>
              <button className="block text-slate-500 hover:text-slate-800" onClick={() => { session.setTenant(null); nav('/login'); }}>Log out</button>
            </div>
          )}
        </aside>
        <main className="flex-1 p-4 md:p-8">
          <nav className="mb-4 flex gap-2 overflow-x-auto md:hidden print:hidden">
            {NAV.filter((n) => !n.perm || n.perm.some(can)).map((n) => <NavLink key={n.to} to={n.to} end={n.to === ''} className="btn-secondary whitespace-nowrap">{n.label}</NavLink>)}
          </nav>
          <div className="mb-5 print:hidden"><StateBanner me={data} /></div>
          <Outlet />
        </main>
      </div>
    </MeContext.Provider>
  );
}
