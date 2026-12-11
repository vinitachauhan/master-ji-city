import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, date, dateTime, money } from '../../api';
import { Alert, Badge, Empty, Field, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { useMe } from './TenantLayout';
import { METHOD_LABEL, toMinor } from './school';

type Ledger = {
  currency: string; net: number; paid: number; due: number;
  student: { id: string; name: string; admission_no: string | null; guardian_name: string | null; guardian_phone: string | null };
  fees: { id: string; name: string; due_date: string; amount_minor: number; concession_minor: number; concession_reason: string | null; net: number; paid: number; status: string }[];
  payments: { id: string; receipt_no: number; amount_minor: number; method: string; reference: string | null; paid_at: string; refunded_at: string | null; refund_reason: string | null }[];
};
const METHODS = [['cash', 'Cash'], ['upi', 'UPI'], ['card', 'Card'], ['bank_transfer', 'Bank transfer'], ['cheque', 'Cheque'], ['other', 'Other']];

export default function StudentFees() {
  const { sub, id } = useParams();
  const { can } = useMe();
  const l = useLoad(() => api.get<Ledger>(`/v1/t/${sub}/fees/students/${id}`), [sub, id]);
  const [pay, setPay] = useState({ amount: '', method: 'cash', reference: '' });
  const [concession, setConcession] = useState<{ id: string; amount: string; reason: string } | null>(null);
  const [last, setLast] = useState<{ id: string; receiptNo: number } | null>(null);
  const act = useAction();
  const cur = l.data?.currency ?? 'INR';

  const collect = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      const r = await api.post<{ id: string; receiptNo: number }>(`/v1/t/${sub}/fees/payments`, { studentId: id, amountMinor: toMinor(pay.amount), method: pay.method, reference: pay.reference || undefined });
      setLast(r); setPay({ amount: '', method: 'cash', reference: '' }); l.reload();
    });
  };
  const saveConcession = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => { await api.post(`/v1/t/${sub}/fees/student-fees/${concession!.id}/concession`, { amountMinor: toMinor(concession!.amount || '0'), reason: concession!.reason }); setConcession(null); l.reload(); });
  };
  const refund = (p: Ledger['payments'][number]) => {
    const reason = prompt(`Refund receipt #${p.receipt_no} (${money(p.amount_minor, cur)})? Enter the reason:`);
    if (reason) act.run(async () => { await api.post(`/v1/t/${sub}/fees/payments/${p.id}/refund`, { reason }); l.reload(); });
  };

  return (
    <LoadState loading={l.loading && !l.data} error={l.error}>
      {l.data && (
        <>
          <PageTitle title={l.data.student.name} subtitle={<><Link to="../fees" className="text-brand-600 hover:underline">Fees</Link> / {l.data.student.admission_no ?? 'no admission no.'} · guardian {l.data.student.guardian_name ?? '—'} {l.data.student.guardian_phone ?? ''}</>} />
          {act.error && <div className="mb-4"><Alert>{act.error}</Alert></div>}
          {last && <div className="mb-4"><Alert kind="success">Payment saved — receipt #{last.receiptNo}. <Link className="font-medium underline" to={`../fees/receipts/${last.id}`}>Print receipt</Link></Alert></div>}
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <section className="card overflow-x-auto p-0">
                <h2 className="px-5 pt-4 font-medium">Fees</h2>
                {l.data.fees.length === 0 ? <Empty>No fees charged.</Empty> : (
                  <table className="mt-2 w-full">
                    <thead><tr><th className="th">Fee</th><th className="th">Due</th><th className="th text-right">Amount</th><th className="th text-right">Concession</th><th className="th text-right">Paid</th><th className="th">Status</th><th className="th"></th></tr></thead>
                    <tbody>
                      {l.data.fees.map((f) => (
                        <tr key={f.id}>
                          <td className="td font-medium">{f.name}</td>
                          <td className="td">{date(f.due_date)}</td>
                          <td className="td text-right">{money(f.amount_minor, cur)}</td>
                          <td className="td text-right" title={f.concession_reason ?? ''}>{f.concession_minor ? money(f.concession_minor, cur) : '—'}</td>
                          <td className="td text-right">{money(f.paid, cur)}</td>
                          <td className="td"><Badge value={f.status} /></td>
                          <td className="td text-right">{can('fees.manage') && <button className="text-xs text-brand-600 hover:underline" onClick={() => setConcession({ id: f.id, amount: f.concession_minor ? String(f.concession_minor / 100) : '', reason: f.concession_reason ?? '' })}>Concession</button>}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {concession && (
                  <form onSubmit={saveConcession} className="m-4 flex flex-wrap items-end gap-2 rounded-md bg-slate-50 p-3">
                    <label className="w-32"><span className="label">Concession ({cur})</span><input className="input" type="number" min="0" step="0.01" value={concession.amount} onChange={(e) => setConcession({ ...concession, amount: e.target.value })} /></label>
                    <label className="flex-1"><span className="label">Reason</span><input className="input" required value={concession.reason} onChange={(e) => setConcession({ ...concession, reason: e.target.value })} placeholder="e.g. sibling discount, scholarship" /></label>
                    <button type="button" className="btn-secondary" onClick={() => setConcession(null)}>Cancel</button>
                    <button className="btn-primary" disabled={act.busy}>Save</button>
                  </form>
                )}
              </section>
              <section className="card overflow-x-auto p-0">
                <h2 className="px-5 pt-4 font-medium">Payments</h2>
                {l.data.payments.length === 0 ? <Empty>No payments yet.</Empty> : (
                  <table className="mt-2 w-full">
                    <thead><tr><th className="th">Receipt</th><th className="th">Date</th><th className="th">Method</th><th className="th text-right">Amount</th><th className="th"></th></tr></thead>
                    <tbody>
                      {l.data.payments.map((p) => (
                        <tr key={p.id} className={p.refunded_at ? 'text-slate-400' : ''}>
                          <td className="td">#{p.receipt_no}</td>
                          <td className="td">{dateTime(p.paid_at)}</td>
                          <td className="td">{METHOD_LABEL[p.method] ?? p.method}{p.reference && <span className="ml-1 text-xs text-slate-500">{p.reference}</span>}</td>
                          <td className="td text-right">{p.refunded_at ? <s>{money(p.amount_minor, cur)}</s> : money(p.amount_minor, cur)}{p.refunded_at && <div className="text-xs">refunded: {p.refund_reason}</div>}</td>
                          <td className="td whitespace-nowrap text-right text-xs">
                            <Link className="mr-3 text-brand-600 hover:underline" to={`../fees/receipts/${p.id}`}>Receipt</Link>
                            {can('fees.refund') && !p.refunded_at && <button className="text-red-600 hover:underline" onClick={() => refund(p)}>Refund</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            </div>
            <aside className="space-y-4">
              <section className="card">
                <div className="flex justify-between text-sm"><span className="text-slate-500">Total fees</span><span>{money(l.data.net, cur)}</span></div>
                <div className="mt-1 flex justify-between text-sm"><span className="text-slate-500">Paid</span><span className="text-emerald-700">{money(l.data.paid, cur)}</span></div>
                <div className="mt-3 flex justify-between border-t border-slate-100 pt-3 font-semibold"><span>Due</span><span>{money(l.data.due, cur)}</span></div>
              </section>
              {can('fees.collect') && l.data.due > 0 && (
                <form onSubmit={collect} className="card space-y-3">
                  <h2 className="font-medium">Collect payment</h2>
                  <Field label={`Amount (${cur})`}>
                    <div className="flex gap-2">
                      <input className="input" required type="number" min="0.01" step="0.01" max={l.data.due / 100} value={pay.amount} onChange={(e) => setPay({ ...pay, amount: e.target.value })} />
                      <button type="button" className="btn-secondary whitespace-nowrap px-2 text-xs" onClick={() => setPay({ ...pay, amount: String(l.data!.due / 100) })}>Full due</button>
                    </div>
                  </Field>
                  <Field label="Method"><select className="input" value={pay.method} onChange={(e) => setPay({ ...pay, method: e.target.value })}>{METHODS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></Field>
                  {pay.method !== 'cash' && <Field label="Reference (UPI / transaction / cheque no.)"><input className="input" required={pay.method !== 'other'} value={pay.reference} onChange={(e) => setPay({ ...pay, reference: e.target.value })} /></Field>}
                  <button className="btn-primary w-full" disabled={act.busy}>{act.busy ? 'Saving…' : 'Save and issue receipt'}</button>
                </form>
              )}
            </aside>
          </div>
        </>
      )}
    </LoadState>
  );
}
