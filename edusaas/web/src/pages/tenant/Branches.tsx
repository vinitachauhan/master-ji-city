import { useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { api, date } from '../../api';
import { Alert, Empty, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { useMe } from './TenantLayout';

export default function Branches() {
  const { sub } = useParams();
  const { can } = useMe();
  const list = useLoad(() => api.get<{ branches: { id: string; name: string; created_at: string }[] }>(`/v1/t/${sub}/branches`), [sub]);
  const [name, setName] = useState('');
  const act = useAction();
  const add = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      await api.post(`/v1/t/${sub}/branches`, { name });
      setName('');
      list.reload();
    });
  };
  return (
    <>
      <PageTitle title="Branches" subtitle="Campuses or centres. Classes, departments and staff roles can be limited to a branch." />
      {can('branches.manage') && (
        <form onSubmit={add} className="card mb-4 flex flex-wrap items-end gap-3">
          <label className="min-w-[14rem] flex-1"><span className="label">New branch</span><input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. City Campus" /></label>
          <button className="btn-primary" disabled={act.busy}>Add branch</button>
          {act.error && <div className="w-full"><Alert>{act.error}</Alert></div>}
        </form>
      )}
      <div className="card overflow-x-auto p-0">
        <LoadState loading={list.loading} error={list.error}>
          {list.data?.branches.length === 0 ? <Empty>No branches.</Empty> : (
            <table className="w-full">
              <thead><tr><th className="th">Name</th><th className="th">Created</th></tr></thead>
              <tbody>{list.data?.branches.map((b) => <tr key={b.id}><td className="td font-medium">{b.name}</td><td className="td text-slate-500">{date(b.created_at)}</td></tr>)}</tbody>
            </table>
          )}
        </LoadState>
      </div>
    </>
  );
}
