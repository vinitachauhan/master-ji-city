import { createContext, useContext, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { consoleApi, session } from '../../api';
import { Loading, useLoad } from '../../ui';

export type StaffMe = { id: string; email: string; permissions: string[] };
const StaffContext = createContext<{ staff: StaffMe; can: (p: string) => boolean } | null>(null);
export const useStaff = () => useContext(StaffContext)!;

const NAV = [
  { to: '/console', label: 'Tenants', perm: 'tenants.view' },
  { to: '/console/impersonations', label: 'Support access', perm: ['impersonation.request', 'impersonation.approve'] },
  { to: '/console/pricing', label: 'Plans & pricing', perm: ['pricing.manage', 'billing.view'] },
  { to: '/console/flags', label: 'Feature flags', perm: 'flags.manage' },
  { to: '/console/audit', label: 'Audit log', perm: 'audit.view' },
];

export default function ConsoleLayout() {
  const nav = useNavigate();
  const me = useLoad(() => (session.consoleToken() ? consoleApi.get<StaffMe>('/me') : Promise.reject(Object.assign(new Error('Login required'), { status: 401 }))));
  const status = (me.error as any)?.status;
  useEffect(() => {
    if (status === 401) { session.setConsole(null); nav('/console/login'); }
  }, [status, nav]);
  if (!me.data) return <div className="p-6">{me.error && status !== 401 ? <p className="text-red-700">{me.error.message}</p> : <Loading />}</div>;
  const staff = me.data;
  const can = (p: string) => staff.permissions.includes('*') || staff.permissions.includes(p);
  const allowed = (perm: string | string[]) => (Array.isArray(perm) ? perm : [perm]).some(can);

  return (
    <StaffContext.Provider value={{ staff, can }}>
      <div className="min-h-screen">
        <header className="bg-slate-900 text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
            <span className="font-semibold">EduSaaS Console</span>
            <nav className="flex flex-wrap gap-1">
              {NAV.filter((n) => allowed(n.perm)).map((n) => (
                <NavLink key={n.to} to={n.to} end className={({ isActive }) => `rounded px-3 py-1.5 text-sm ${isActive ? 'bg-white/15' : 'text-slate-300 hover:text-white'}`}>{n.label}</NavLink>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-3 text-sm text-slate-300">
              <span>{staff.email}</span>
              <button className="rounded border border-white/20 px-2 py-1 hover:bg-white/10" onClick={() => { session.setConsole(null); nav('/console/login'); }}>Log out</button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6"><Outlet /></main>
      </div>
    </StaffContext.Provider>
  );
}
