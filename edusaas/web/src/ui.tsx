import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { ApiError } from './api';

/** Loads data and re-loads on demand; errors are shown, not thrown. */
export function useLoad<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<ApiError | Error | null>(null);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(() => {
    setLoading(true);
    fn().then((d) => { setData(d); setError(null); }).catch(setError).finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(reload, [reload]);
  return { data, error, loading, reload };
}

/** Runs an action with a busy flag and an error message. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async <T,>(fn: () => Promise<T>): Promise<T | undefined> => {
    setBusy(true);
    setError(null);
    try {
      return await fn();
    } catch (e) {
      setError((e as Error).message);
      return undefined;
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, setError, run };
}

export const Alert = ({ kind = 'error', children }: { kind?: 'error' | 'info' | 'success' | 'warning'; children: ReactNode }) => {
  const cls = { error: 'border-red-200 bg-red-50 text-red-800', info: 'border-brand-100 bg-brand-50 text-brand-700', success: 'border-emerald-200 bg-emerald-50 text-emerald-800', warning: 'border-amber-200 bg-amber-50 text-amber-900' }[kind];
  return <div role={kind === 'error' ? 'alert' : 'status'} className={`rounded-md border px-3 py-2 text-sm ${cls}`}>{children}</div>;
};

export const Loading = () => <p className="py-6 text-sm text-slate-500">Loading…</p>;

export function LoadState({ loading, error, children }: { loading: boolean; error: Error | null; children: ReactNode }) {
  if (error) return <Alert>{error.message}</Alert>;
  if (loading) return <Loading />;
  return <>{children}</>;
}

const STATE_STYLE: Record<string, string> = {
  trialing: 'bg-brand-100 text-brand-700', complimentary: 'bg-violet-100 text-violet-800', active: 'bg-emerald-100 text-emerald-800',
  past_due: 'bg-amber-100 text-amber-900', read_only: 'bg-orange-100 text-orange-900', suspended: 'bg-red-100 text-red-800',
  cancelled: 'bg-slate-200 text-slate-700', deleted: 'bg-slate-200 text-slate-500',
  requested: 'bg-amber-100 text-amber-900', awaiting_tenant: 'bg-violet-100 text-violet-800', approved: 'bg-brand-100 text-brand-700',
  started: 'bg-red-100 text-red-800', ended: 'bg-slate-200 text-slate-700', denied: 'bg-slate-200 text-slate-700',
  paid: 'bg-emerald-100 text-emerald-800', part_paid: 'bg-amber-100 text-amber-900', overdue: 'bg-red-100 text-red-800', due: 'bg-slate-100 text-slate-700',
  archived: 'bg-slate-200 text-slate-700', transferred: 'bg-slate-200 text-slate-700',
};
export const Badge = ({ value }: { value: string }) => (
  <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATE_STYLE[value] ?? 'bg-slate-100 text-slate-700'}`}>{value.replace(/_/g, ' ')}</span>
);

export const Field = ({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) => (
  <label className="block">
    <span className="label">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
  </label>
);

export const PageTitle = ({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) => (
  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
    </div>
    {actions}
  </div>
);

export const Empty = ({ children }: { children: ReactNode }) => <p className="py-6 text-center text-sm text-slate-500">{children}</p>;
