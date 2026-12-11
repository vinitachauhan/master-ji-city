import { useNavigate } from 'react-router-dom';
import { consoleApi, dateTime, session } from '../../api';
import { Alert, Badge, Empty, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { useStaff } from './ConsoleLayout';

type Req = { id: string; state: string; ticket_ref: string; reason: string; minutes: number; created_at: string; expires_at: string | null; requested_by: string; requested_by_email: string; tenant_id: string; tenant_name: string; subdomain: string; target_email: string | null; target_phone: string | null };

const NEXT: Record<string, string> = {
  requested: 'Waiting for a second staff member to approve',
  awaiting_tenant: 'Waiting for the organisation to approve',
  approved: 'Approved — the requester can start it',
  started: 'In progress',
};

export default function Impersonations() {
  const { staff, can } = useStaff();
  const nav = useNavigate();
  const list = useLoad(() => consoleApi.get<{ requests: Req[] }>('/impersonations'));
  const act = useAction();
  const go = (fn: () => Promise<unknown>) => act.run(async () => { await fn(); list.reload(); });

  const start = (r: Req) => act.run(async () => {
    const s = await consoleApi.post<{ token: string; subdomain: string; expiresAt: string }>(`/impersonations/${r.id}/start`);
    session.setImpersonation(s.token, { id: r.id, subdomain: s.subdomain, expiresAt: s.expiresAt });
    nav(`/t/${s.subdomain}`);
  });

  return (
    <>
      <PageTitle title="Support access (log in as)" subtitle="Every session needs a ticket, a reason and a time limit, and a second staff member must approve it. Some organisations must approve too. Start a request from the tenant's page." />
      {act.error && <div className="mb-4"><Alert>{act.error}</Alert></div>}
      <div className="card overflow-x-auto p-0">
        <LoadState loading={list.loading} error={list.error}>
          {list.data?.requests.length === 0 ? <Empty>No requests yet.</Empty> : (
            <table className="w-full">
              <thead><tr><th className="th">Organisation / user</th><th className="th">Ticket and reason</th><th className="th">Requested by</th><th className="th">State</th><th className="th"></th></tr></thead>
              <tbody>
                {list.data?.requests.map((r) => {
                  const mine = r.requested_by === staff.id;
                  return (
                    <tr key={r.id}>
                      <td className="td"><div className="font-medium">{r.tenant_name}</div><div className="text-xs text-slate-500">{r.target_email ?? r.target_phone}</div></td>
                      <td className="td"><div>{r.ticket_ref} · {r.minutes} min</div><div className="max-w-xs text-xs text-slate-500">{r.reason}</div></td>
                      <td className="td"><div>{mine ? 'You' : r.requested_by_email}</div><div className="text-xs text-slate-500">{dateTime(r.created_at)}</div></td>
                      <td className="td"><Badge value={r.state} /><div className="mt-1 text-xs text-slate-500">{NEXT[r.state] ?? ''}</div></td>
                      <td className="td whitespace-nowrap text-right">
                        {r.state === 'requested' && can('impersonation.approve') && !mine && <button className="btn-primary px-2 py-1 text-xs" disabled={act.busy} onClick={() => go(() => consoleApi.post(`/impersonations/${r.id}/approve`))}>Approve</button>}
                        {r.state === 'approved' && mine && <button className="btn-primary px-2 py-1 text-xs" disabled={act.busy} onClick={() => start(r)}>Start session</button>}
                        {r.state === 'started' && (mine || can('impersonation.approve')) && <button className="btn-danger px-2 py-1 text-xs" disabled={act.busy} onClick={() => go(async () => { await consoleApi.post(`/impersonations/${r.id}/end`); if (session.impersonation()?.id === r.id) session.setImpersonation(null); })}>End</button>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </LoadState>
      </div>
    </>
  );
}
