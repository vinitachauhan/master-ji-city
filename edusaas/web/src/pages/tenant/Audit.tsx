import { useParams } from 'react-router-dom';
import { api, dateTime } from '../../api';
import { Empty, LoadState, PageTitle, useLoad } from '../../ui';

type Entry = { id: number; at: string; actor_kind: string; actor_id: string | null; action: string; target: string | null; detail: Record<string, unknown> };

const ACTOR: Record<string, string> = { user: 'Your team', platform: 'EduSaaS support', system: 'System' };

export default function Audit() {
  const { sub } = useParams();
  const log = useLoad(() => api.get<{ entries: Entry[] }>(`/v1/t/${sub}/audit`), [sub]);
  return (
    <>
      <PageTitle title="Audit log" subtitle="Every change in your organisation, including any time EduSaaS support accessed it. Entries cannot be edited or deleted." />
      <div className="card overflow-x-auto p-0">
        <LoadState loading={log.loading} error={log.error}>
          {log.data?.entries.length === 0 ? <Empty>No entries yet.</Empty> : (
            <table className="w-full">
              <thead><tr><th className="th">When</th><th className="th">Who</th><th className="th">What</th><th className="th">Details</th></tr></thead>
              <tbody>
                {log.data?.entries.map((e) => (
                  <tr key={e.id} className={e.actor_kind === 'platform' ? 'bg-red-50/50' : ''}>
                    <td className="td whitespace-nowrap text-slate-500">{dateTime(e.at)}</td>
                    <td className="td">{ACTOR[e.actor_kind] ?? e.actor_kind}</td>
                    <td className="td font-medium">{e.action.replace(/[._]/g, ' ')}</td>
                    <td className="td max-w-md truncate font-mono text-xs text-slate-500" title={JSON.stringify(e.detail)}>{Object.keys(e.detail ?? {}).length ? JSON.stringify(e.detail) : ''}</td>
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
