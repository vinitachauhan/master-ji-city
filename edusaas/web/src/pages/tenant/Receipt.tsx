import { Link, useParams } from 'react-router-dom';
import { api, dateTime, money } from '../../api';
import { LoadState, useLoad } from '../../ui';
import { METHOD_LABEL } from './school';

type R = { organisation: string; currency: string; receiptNo: number; paidAt: string; amountMinor: number; method: string; reference: string | null; refundedAt: string | null; refundReason: string | null; student: { name: string; admission_no: string | null; group_name: string | null }; balanceAfter: number };

/** Printable fee receipt. Navigation is hidden when printing. */
export default function Receipt() {
  const { sub, id } = useParams();
  const r = useLoad(() => api.get<R>(`/v1/t/${sub}/fees/receipts/${id}`), [sub, id]);
  return (
    <LoadState loading={r.loading} error={r.error}>
      {r.data && (
        <div className="mx-auto max-w-lg">
          <div className="mb-4 flex justify-between print:hidden">
            <Link to={-1 as any} className="btn-secondary">← Back</Link>
            <button className="btn-primary" onClick={() => window.print()}>Print</button>
          </div>
          <div className="card relative print:border-0 print:shadow-none">
            {r.data.refundedAt && <div className="absolute right-4 top-4 rotate-6 rounded border-2 border-red-600 px-2 py-1 text-sm font-bold uppercase text-red-600">Refunded</div>}
            <div className="border-b border-slate-200 pb-3 text-center">
              <h1 className="text-lg font-semibold">{r.data.organisation}</h1>
              <p className="text-sm text-slate-500">Fee receipt</p>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              {[
                ['Receipt no.', `#${r.data.receiptNo}`],
                ['Date', dateTime(r.data.paidAt)],
                ['Student', r.data.student.name],
                ['Admission no.', r.data.student.admission_no ?? '—'],
                ['Class', r.data.student.group_name ?? '—'],
                ['Paid by', `${METHOD_LABEL[r.data.method] ?? r.data.method}${r.data.reference ? ` (${r.data.reference})` : ''}`],
              ].map(([k, v]) => <div key={k} className="flex justify-between"><dt className="text-slate-500">{k}</dt><dd className="font-medium">{v}</dd></div>)}
            </dl>
            <div className="mt-4 flex justify-between border-y border-slate-200 py-3 text-lg font-semibold"><span>Amount received</span><span>{money(r.data.amountMinor, r.data.currency)}</span></div>
            <div className="mt-2 flex justify-between text-sm"><span className="text-slate-500">Balance due now</span><span>{money(r.data.balanceAfter, r.data.currency)}</span></div>
            {r.data.refundedAt && <p className="mt-3 text-sm text-red-700">Refunded on {dateTime(r.data.refundedAt)}: {r.data.refundReason}</p>}
            <p className="mt-8 text-right text-xs text-slate-400">Computer-generated receipt</p>
          </div>
        </div>
      )}
    </LoadState>
  );
}
