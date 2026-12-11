import { useEffect, useState } from 'react';
import { consoleApi, dateTime } from '../../api';
import { Alert, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { useStaff } from './ConsoleLayout';

type Tables = {
  plans: { id: string; name: string; modules: string[]; limits: Record<string, unknown> }[];
  slabs: { id: number; min_students: number; max_students: number | null; monthly_usd_cents: number | null; annual_usd_cents: number | null; custom: boolean }[];
  countries: { country: string; name: string; currency: string; pricing_mode: 'fixed' | 'convert'; tax_name: string | null; tax_rate_bp: number; rounding_minor: number }[];
  prices: { country: string; slab_id: number; monthly_minor: string | null; annual_minor: string | null }[];
  rates: { currency: string; per_usd: string; source: string; fetched_at: string }[];
};

const toMajor = (v: number | string | null) => (v === null || v === undefined ? '' : String(Number(v) / 100));
const toMinor = (v: string) => (v.trim() === '' ? null : Math.round(Number(v) * 100));
const range = (s: Tables['slabs'][number]) => (s.max_students ? `${s.min_students}–${s.max_students}` : `${s.min_students}+`);

/** One readOnly price row: monthly and annual per student. */
function PriceRow({ label, initial, currency, disabled, onSave }: { label: string; initial: [string, string]; currency: string; disabled: boolean; onSave: (m: number | null, a: number | null) => Promise<unknown> }) {
  const [m, setM] = useState(initial[0]);
  const [a, setA] = useState(initial[1]);
  useEffect(() => { setM(initial[0]); setA(initial[1]); }, [initial[0], initial[1]]);
  const act = useAction();
  const changed = m !== initial[0] || a !== initial[1];
  return (
    <tr>
      <td className="td font-medium">{label}</td>
      <td className="td"><input className="input w-28" type="number" min="0" step="0.01" disabled={disabled} placeholder="not set" value={m} onChange={(e) => setM(e.target.value)} /></td>
      <td className="td"><input className="input w-28" type="number" min="0" step="0.01" disabled={disabled} placeholder="not set" value={a} onChange={(e) => setA(e.target.value)} /></td>
      <td className="td text-xs text-slate-500">{currency} per student</td>
      <td className="td">
        {!disabled && <button className="btn-secondary px-2 py-1 text-xs" disabled={!changed || act.busy} onClick={() => act.run(() => onSave(toMinor(m), toMinor(a)))}>Save</button>}
        {act.error && <span className="ml-2 text-xs text-red-700">{act.error}</span>}
      </td>
    </tr>
  );
}

export default function Pricing() {
  const { can } = useStaff();
  const t = useLoad(() => consoleApi.get<Tables>('/pricing'));
  const readOnly = !can('pricing.manage');
  return (
    <>
      <PageTitle title="Plans & pricing" subtitle="Per active student, by slab. Prices left empty show as “not set” in quotes. Converted currencies use the day's rate, locked on each invoice." />
      <LoadState loading={t.loading && !t.data} error={t.error}>
        {t.data && (
          <div className="space-y-6">
            {readOnly && <Alert kind="info">You can view prices; changing them needs the pricing.manage permission.</Alert>}
            <section className="card overflow-x-auto p-0">
              <h2 className="px-5 pt-4 font-medium">Base price (USD)</h2>
              <p className="px-5 text-xs text-slate-500">Used for every country that converts from USD.</p>
              <table className="mt-2 w-full">
                <thead><tr><th className="th">Students</th><th className="th">Monthly</th><th className="th">Annual</th><th className="th"></th><th className="th"></th></tr></thead>
                <tbody>
                  {t.data.slabs.map((s) => s.custom ? (
                    <tr key={s.id}><td className="td font-medium">{range(s)}</td><td className="td text-sm text-slate-500" colSpan={4}>Custom quote (sales)</td></tr>
                  ) : (
                    <PriceRow key={s.id} label={range(s)} currency="USD" disabled={readOnly} initial={[toMajor(s.monthly_usd_cents), toMajor(s.annual_usd_cents)]}
                      onSave={async (m, a) => { await consoleApi.put(`/pricing/slabs/${s.id}`, { monthlyUsdCents: m, annualUsdCents: a }); t.reload(); }} />
                  ))}
                </tbody>
              </table>
            </section>

            {t.data.countries.filter((c) => c.pricing_mode === 'fixed').map((c) => (
              <section key={c.country} className="card overflow-x-auto p-0">
                <h2 className="px-5 pt-4 font-medium">{c.name} price book ({c.currency})</h2>
                <p className="px-5 text-xs text-slate-500">Fixed local prices, not converted. {c.tax_name} {c.tax_rate_bp / 100}% is added on invoices.</p>
                <table className="mt-2 w-full">
                  <thead><tr><th className="th">Students</th><th className="th">Monthly</th><th className="th">Annual</th><th className="th"></th><th className="th"></th></tr></thead>
                  <tbody>
                    {t.data!.slabs.filter((s) => !s.custom).map((s) => {
                      const p = t.data!.prices.find((x) => x.country === c.country && x.slab_id === s.id);
                      return (
                        <PriceRow key={s.id} label={range(s)} currency={c.currency} disabled={readOnly} initial={[toMajor(p?.monthly_minor ?? null), toMajor(p?.annual_minor ?? null)]}
                          onSave={async (m, a) => { await consoleApi.put(`/pricing/countries/${c.country}/slabs/${s.id}`, { monthlyMinor: m, annualMinor: a }); t.reload(); }} />
                      );
                    })}
                  </tbody>
                </table>
              </section>
            ))}

            <div className="grid gap-4 lg:grid-cols-2">
              <section className="card">
                <h2 className="mb-3 font-medium">Countries</h2>
                {t.data.countries.map((c) => (
                  <div key={c.country} className="flex justify-between border-t border-slate-100 py-1.5 text-sm first:border-0">
                    <span>{c.name} · {c.currency}</span>
                    <span className="text-slate-500">{c.pricing_mode === 'fixed' ? 'local price book' : 'converted from USD'} · {c.tax_name ?? 'no tax'} {c.tax_rate_bp / 100}%</span>
                  </div>
                ))}
              </section>
              <section className="card">
                <h2 className="mb-3 font-medium">Latest exchange rates</h2>
                {t.data.rates.length === 0 ? <p className="text-sm text-slate-500">None needed yet (no converted currency other than USD).</p> : t.data.rates.map((r) => (
                  <div key={r.currency} className="flex justify-between border-t border-slate-100 py-1.5 text-sm first:border-0"><span>1 USD = {Number(r.per_usd)} {r.currency}</span><span className="text-slate-500">{r.source} · {dateTime(r.fetched_at)}</span></div>
                ))}
              </section>
            </div>

            <section className="card overflow-x-auto p-0">
              <h2 className="px-5 pt-4 font-medium">Plans</h2>
              <table className="mt-2 w-full">
                <thead><tr><th className="th">Plan</th><th className="th">Modules</th><th className="th">Limits</th></tr></thead>
                <tbody>
                  {t.data.plans.map((p) => (
                    <tr key={p.id}>
                      <td className="td font-medium">{p.name}</td>
                      <td className="td text-xs">{p.modules.join(', ')}</td>
                      <td className="td text-xs text-slate-500">{Object.entries(p.limits).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join(' · ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        )}
      </LoadState>
    </>
  );
}
