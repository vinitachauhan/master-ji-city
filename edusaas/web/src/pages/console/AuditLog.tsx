import { useSearchParams } from 'react-router-dom';
import { consoleApi, dateTime } from '../../api';
import { Empty, LoadState, PageTitle, useLoad } from '../../ui';

type Entry = { id: number; at: string; actor_kind: string; actor_id: string | null; action: string; tenant_id: string | null; target: string | null; detail: Record<string, unknown> };

export default function AuditLog() {
  const [params, setParams] = useSearchParams();
  const tenantId = params.get('tenantId') ?? '';
  const log = useLoad(() => consoleApi.get<{ entries: Entry[] }>(`/audit${tenantId ? `?tenantId=${encodeURIComponent(tenantId)}` : ''}`), [tenantId]);
  return (
    <>
      <PageTitle title="Platform audit log" subtitle="Every staff, system and signup action (latest 200). Append-only." />
      <form className="mb-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get('t') as string; setParams(v ? { tenantId: v } : {}); }}>
        <input name="t" className="input max-w-md font-mono text-xs" placeholder="Filter by tenant id" defaultValue={tenantId} />
        <button className="btn-secondary">Filter</button>
      </form>
      <div className="card overflow-x-auto p-0">
        <LoadState loading={log.loading} error={log.error}>
          {log.data?.entries.length === 0 ? <Empty>No entries.</Empty> : (
            <table className="w-full">
              <thead><tr><th className="th">When</th><th className="th">Actor</th><th className="th">Action</th><th className="th">Tenant / target</th><th className="th">Detail</th></tr></thead>
              <tbody>
                {log.data?.entries.map((e) => (
                  <tr key={e.id}>
                    <td className="td whitespace-nowrap text-slate-500">{dateTime(e.at)}</td>
                    <td className="td">{e.actor_kind}</td>
                    <td className="td font-medium">{e.action}</td>
                    <td className="td font-mono text-xs text-slate-500">{e.tenant_id ? <button className="hover:underline" onClick={() => setParams({ tenantId: e.tenant_id! })}>{e.tenant_id.slice(0, 8)}</button> : ''}{e.target ? ` ${e.target}` : ''}</td>
                    <td className="td max-w-md truncate font-mono text-xs text-slate-500" title={JSON.stringify(e.detail)}>{JSON.stringify(e.detail)}</td>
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
