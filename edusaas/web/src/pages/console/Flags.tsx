import { useState, type FormEvent } from 'react';
import { consoleApi, dateTime } from '../../api';
import { Alert, Empty, Field, LoadState, PageTitle, useAction, useLoad } from '../../ui';

type Flag = { key: string; description: string; enabled: boolean; plans: string[]; org_types: string[]; tenants: string[]; percent: number; updated_at: string };
const PLANS = ['solo', 'starter', 'growth', 'enterprise'];
const ORG_TYPES = ['school', 'college', 'coaching', 'tuition', 'individual'];
const blank = { key: '', description: '', enabled: false, plans: [] as string[], orgTypes: [] as string[], tenants: '', percent: 100 };

const Checks = ({ options, value, onChange }: { options: string[]; value: string[]; onChange: (v: string[]) => void }) => (
  <div className="flex flex-wrap gap-3">
    {options.map((o) => (
      <label key={o} className="flex items-center gap-1 text-sm">
        <input type="checkbox" checked={value.includes(o)} onChange={(e) => onChange(e.target.checked ? [...value, o] : value.filter((x) => x !== o))} />{o}
      </label>
    ))}
  </div>
);

export default function Flags() {
  const list = useLoad(() => consoleApi.get<{ flags: Flag[] }>('/flags'));
  const [f, setF] = useState(blank);
  const [editing, setEditing] = useState(false);
  const act = useAction();

  const edit = (x: Flag) => { setF({ key: x.key, description: x.description, enabled: x.enabled, plans: x.plans, orgTypes: x.org_types, tenants: x.tenants.join(', '), percent: x.percent }); setEditing(true); };
  const save = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      await consoleApi.put(`/flags/${encodeURIComponent(f.key)}`, {
        description: f.description, enabled: f.enabled, plans: f.plans, orgTypes: f.orgTypes, percent: Number(f.percent),
        tenants: f.tenants.split(/[\s,]+/).filter(Boolean),
      });
      setF(blank); setEditing(false); list.reload();
    });
  };

  return (
    <>
      <PageTitle title="Feature flags" subtitle="Turn features on for chosen organisations, plans or org types, or for a percentage of tenants. Listed tenants always get the feature." />
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="card overflow-x-auto p-0 lg:col-span-3">
          <LoadState loading={list.loading} error={list.error}>
            {list.data?.flags.length === 0 ? <Empty>No flags yet.</Empty> : (
              <table className="w-full">
                <thead><tr><th className="th">Flag</th><th className="th">Who gets it</th><th className="th"></th></tr></thead>
                <tbody>
                  {list.data?.flags.map((x) => (
                    <tr key={x.key}>
                      <td className="td"><div className="font-mono text-sm font-medium">{x.key}</div><div className="text-xs text-slate-500">{x.description}</div></td>
                      <td className="td text-xs">
                        <span className={x.enabled ? 'font-medium text-emerald-700' : 'text-slate-500'}>{x.enabled ? `On · ${x.percent}%` : 'Off'}</span>
                        {x.plans.length > 0 && <div>plans: {x.plans.join(', ')}</div>}
                        {x.org_types.length > 0 && <div>types: {x.org_types.join(', ')}</div>}
                        {x.tenants.length > 0 && <div>{x.tenants.length} named tenant(s)</div>}
                        <div className="text-slate-400">changed {dateTime(x.updated_at)}</div>
                      </td>
                      <td className="td text-right"><button className="btn-secondary px-2 py-1 text-xs" onClick={() => edit(x)}>Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </LoadState>
        </div>
        <form onSubmit={save} className="card space-y-4 lg:col-span-2">
          <h2 className="font-medium">{editing ? `Edit ${f.key}` : 'New flag'}</h2>
          <Field label="Key" hint="lowercase, e.g. new_fee_reports"><input className="input font-mono" required disabled={editing} value={f.key} onChange={(e) => setF({ ...f, key: e.target.value })} /></Field>
          <Field label="Description"><input className="input" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} /> Enabled</label>
          <Field label="Plans (none ticked = all)"><Checks options={PLANS} value={f.plans} onChange={(plans) => setF({ ...f, plans })} /></Field>
          <Field label="Org types (none ticked = all)"><Checks options={ORG_TYPES} value={f.orgTypes} onChange={(orgTypes) => setF({ ...f, orgTypes })} /></Field>
          <Field label={`Rollout: ${f.percent}% of matching tenants`}><input type="range" min={0} max={100} className="w-full" value={f.percent} onChange={(e) => setF({ ...f, percent: Number(e.target.value) })} /></Field>
          <Field label="Always on for these tenant ids" hint="Comma-separated; works even when the flag is off."><textarea className="input font-mono text-xs" rows={2} value={f.tenants} onChange={(e) => setF({ ...f, tenants: e.target.value })} /></Field>
          {act.error && <Alert>{act.error}</Alert>}
          <div className="flex gap-2">
            {editing && <button type="button" className="btn-secondary" onClick={() => { setF(blank); setEditing(false); }}>Cancel</button>}
            <button className="btn-primary" disabled={act.busy}>Save flag</button>
          </div>
        </form>
      </div>
    </>
  );
}
