import { useParams } from 'react-router-dom';
import { api, dateTime } from '../../api';
import { Alert, Empty, LoadState, PageTitle, useAction, useLoad } from '../../ui';

type Req = { id: string; ticket_ref: string; reason: string; minutes: number; created_at: string };

/** Requests from EduSaaS support to log in as a user here. Nothing happens without your approval. */
export default function SupportAccess() {
  const { sub } = useParams();
  const list = useLoad(() => api.get<{ requests: Req[] }>(`/v1/t/${sub}/impersonations`), [sub]);
  const act = useAction();
  const decide = (id: string, approve: boolean) => act.run(async () => {
    await api.post(`/v1/t/${sub}/impersonations/${id}/decision`, { approve });
    list.reload();
  });
  return (
    <>
      <PageTitle title="Support access requests" subtitle="EduSaaS support needs your approval before logging in as one of your users. Each session is time-limited and shown in your audit log." />
      {act.error && <div className="mb-4"><Alert>{act.error}</Alert></div>}
      <LoadState loading={list.loading} error={list.error}>
        {list.data?.requests.length === 0 ? <div className="card"><Empty>No requests waiting.</Empty></div> : (
          <div className="space-y-3">
            {list.data?.requests.map((r) => (
              <div key={r.id} className="card flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm">
                  <div className="font-medium">Ticket {r.ticket_ref} · up to {r.minutes} minutes</div>
                  <div className="mt-1 text-slate-600">{r.reason}</div>
                  <div className="mt-1 text-xs text-slate-400">Requested {dateTime(r.created_at)}</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary" disabled={act.busy} onClick={() => decide(r.id, false)}>Deny</button>
                  <button className="btn-primary" disabled={act.busy} onClick={() => decide(r.id, true)}>Approve</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </LoadState>
    </>
  );
}
