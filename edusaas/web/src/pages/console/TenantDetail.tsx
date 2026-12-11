import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { consoleApi, date, dateTime, money } from '../../api';
import { Alert, Badge, Empty, Field, LoadState, PageTitle, useAction, useLoad } from '../../ui';
import { useStaff } from './ConsoleLayout';

type Detail = {
  tenant: { id: string; name: string; subdomain: string; org_type: string; country: string; region: string; timezone: string; currency: string; status: string; settings: Record<string, any>; created_at: string; plan_id: string; cycle: string; state: string; trial_ends_at: string | null; current_period_start: string | null; current_period_end: string | null; past_due_since: string | null; owner_user_id: string };
  users: { id: string; email: string | null; phone: string | null }[];
  usage: { day: string; active_students: number }[];
  complimentary: { starts_at: string; ends_at: string | null; reason: string; revoked_at: string | null }[];
  payments: { gateway: string; gateway_ref: string; currency: string; amount_minor: string; period_start: string; period_end: string; paid_at: string }[];
};
type Quote = { status: 'ok'; currency: string; students: number; unitMinor: number; subtotalMinor: number; taxName: string | null; taxMinor: number; totalMinor: number; cycle: string; rate: number | null }
  | { status: 'custom' | 'price_not_set' | 'no_rate' };

const Panel = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="card"><h2 className="mb-3 font-medium">{title}</h2>{children}</section>
);
const Row = ({ k, v }: { k: string; v: ReactNode }) => <div className="flex justify-between gap-4 border-t border-slate-100 py-1.5 text-sm first:border-0"><span className="text-slate-500">{k}</span><span className="text-right">{v}</span></div>;
const inDays = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);

export default function TenantDetail() {
  const { id } = useParams();
  const { can } = useStaff();
  const d = useLoad(() => consoleApi.get<Detail>(`/tenants/${id}`), [id]);
  const act = useAction();
  const [msg, setMsg] = useState<string | null>(null);
  const done = (text: string) => { setMsg(text); d.reload(); };
  const run = (fn: () => Promise<unknown>, ok: string) => act.run(async () => { setMsg(null); await fn(); done(ok); });

  return (
    <LoadState loading={d.loading && !d.data} error={d.error}>
      {d.data && <Body d={d.data} can={can} run={run} busy={act.busy} />}
      <div className="mt-4 space-y-2">
        {msg && <Alert kind="success">{msg}</Alert>}
        {act.error && <Alert>{act.error}</Alert>}
      </div>
    </LoadState>
  );
}

function Body({ d, can, run, busy }: { d: Detail; can: (p: string) => boolean; run: (fn: () => Promise<unknown>, ok: string) => void; busy: boolean }) {
  const t = d.tenant;
  const [trialEnd, setTrialEnd] = useState(inDays(14));
  const [comp, setComp] = useState({ reason: '', endsAt: '' });
  const [stateReason, setStateReason] = useState('');
  const [pay, setPay] = useState({ method: 'neft', reference: '', amount: '', periodStart: inDays(0), periodEnd: inDays(30) });
  const [quoteIn, setQuoteIn] = useState({ students: '', cycle: t.cycle });
  const [quote, setQuote] = useState<Quote | null>(null);
  const [imp, setImp] = useState<{ userId: string; ticketRef: string; reason: string; minutes: number } | null>(null);
  const nav = useNavigate();

  const getQuote = (e: FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams({ cycle: quoteIn.cycle });
    if (quoteIn.students) p.set('students', quoteIn.students);
    run(async () => setQuote(await consoleApi.get<Quote>(`/tenants/${t.id}/quote?${p}`)), 'Quote calculated');
  };

  return (
    <>
      <PageTitle title={t.name} subtitle={<><Link to="/console" className="text-brand-600 hover:underline">Tenants</Link> / {t.subdomain}</>} actions={<Badge value={t.state} />} />
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Organisation">
          <Row k="Type" v={t.org_type} />
          <Row k="Country / data region" v={`${t.country} / ${t.region.toUpperCase()}`} />
          <Row k="Timezone" v={t.timezone} />
          <Row k="Currency" v={t.currency} />
          <Row k="Provisioning" v={t.status} />
          <Row k="Support access needs tenant approval" v={t.settings?.require_impersonation_approval ? 'Yes' : 'No'} />
          <Row k="Joined" v={date(t.created_at)} />
        </Panel>
        <Panel title="Subscription">
          <Row k="Plan" v={`${t.plan_id} (${t.cycle})`} />
          <Row k="State" v={<Badge value={t.state} />} />
          {t.state === 'trialing' && <Row k="Trial ends" v={date(t.trial_ends_at)} />}
          <Row k="Paid period" v={t.current_period_end ? `${date(t.current_period_start)} – ${date(t.current_period_end)}` : '—'} />
          {t.past_due_since && <Row k="Past due since" v={date(t.past_due_since)} />}
          <Row k="Active students (latest night)" v={d.usage[0]?.active_students ?? '—'} />
        </Panel>
        <Panel title="Price quote">
          <form onSubmit={getQuote} className="flex flex-wrap items-end gap-2">
            <label className="w-24"><span className="label">Students</span><input className="input" type="number" min={1} placeholder={String(d.usage[0]?.active_students ?? 1)} value={quoteIn.students} onChange={(e) => setQuoteIn({ ...quoteIn, students: e.target.value })} /></label>
            <label><span className="label">Cycle</span><select className="input" value={quoteIn.cycle} onChange={(e) => setQuoteIn({ ...quoteIn, cycle: e.target.value })}><option value="monthly">Monthly</option><option value="annual">Annual</option></select></label>
            <button className="btn-secondary" disabled={busy}>Quote</button>
          </form>
          {quote && (quote.status === 'ok' ? (
            <div className="mt-3">
              <Row k={`${quote.students} × ${money(quote.unitMinor, quote.currency)}`} v={money(quote.subtotalMinor, quote.currency)} />
              {quote.taxName && <Row k={quote.taxName} v={money(quote.taxMinor, quote.currency)} />}
              <Row k={<b>Total per {quote.cycle === 'annual' ? 'year' : 'month'}</b> as any} v={<b>{money(quote.totalMinor, quote.currency)}</b>} />
            </div>
          ) : <div className="mt-3"><Alert kind="warning">{{ custom: 'Custom pricing — this size needs a sales quote.', price_not_set: 'No price set for this slab yet (Plans & pricing).', no_rate: 'No exchange rate for this currency yet.' }[quote.status]}</Alert></div>)}
        </Panel>
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Actions</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {can('trials.manage') && t.state === 'trialing' && (
          <Panel title="Change trial end">
            <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); run(() => consoleApi.post(`/tenants/${t.id}/trial`, { endsAt: new Date(`${trialEnd}T23:59:59`).toISOString() }), 'Trial updated'); }}>
              <label><span className="label">New end date</span><input className="input" type="date" required value={trialEnd} onChange={(e) => setTrialEnd(e.target.value)} /></label>
              <button className="btn-primary" disabled={busy}>Save</button>
            </form>
          </Panel>
        )}
        {can('complimentary.grant') && (
          <Panel title="Complimentary access">
            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); run(() => consoleApi.post(`/tenants/${t.id}/complimentary`, { reason: comp.reason, endsAt: comp.endsAt ? new Date(`${comp.endsAt}T23:59:59`).toISOString() : null }), 'Complimentary access granted'); }}>
              <Field label="Reason (recorded in the audit log)"><input className="input" required value={comp.reason} onChange={(e) => setComp({ ...comp, reason: e.target.value })} placeholder="e.g. pilot partner, NGO school" /></Field>
              <Field label="Ends on" hint="Leave empty for no end date. Ends automatically when they pay."><input className="input" type="date" value={comp.endsAt} onChange={(e) => setComp({ ...comp, endsAt: e.target.value })} /></Field>
              <button className="btn-primary" disabled={busy}>Grant free access</button>
            </form>
          </Panel>
        )}
        {can('tenants.manage') && (
          <Panel title="Suspend or reactivate">
            <div className="space-y-3">
              <Field label="Reason (recorded in the audit log)"><input className="input" value={stateReason} onChange={(e) => setStateReason(e.target.value)} /></Field>
              <div className="flex flex-wrap gap-2">
                {['suspended', 'read_only'].includes(t.state) && <button className="btn-primary" disabled={busy || !stateReason} onClick={() => run(() => consoleApi.post(`/tenants/${t.id}/state`, { event: 'admin_reactivate', reason: stateReason }), 'Reactivated')}>Reactivate</button>}
                {['trialing', 'active', 'past_due', 'read_only', 'complimentary'].includes(t.state) && <button className="btn-danger" disabled={busy || !stateReason} onClick={() => confirm(`Suspend ${t.name}? Their users lose access until reactivated.`) && run(() => consoleApi.post(`/tenants/${t.id}/state`, { event: 'suspend', reason: stateReason }), 'Suspended')}>Suspend</button>}
                {t.state === 'suspended' && <button className="btn-secondary" disabled={busy || !stateReason} onClick={() => confirm('Archive this tenant? Data is kept; export or deletion happens on request.') && run(() => consoleApi.post(`/tenants/${t.id}/state`, { event: 'archive', reason: stateReason }), 'Archived')}>Archive</button>}
              </div>
            </div>
          </Panel>
        )}
        {can('billing.record') && (
          <Panel title="Record an offline payment">
            <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => {
              e.preventDefault();
              run(() => consoleApi.post(`/tenants/${t.id}/payments`, { method: pay.method, reference: pay.reference, currency: t.currency, amountMinor: Math.round(Number(pay.amount) * 100), periodStart: new Date(pay.periodStart).toISOString(), periodEnd: new Date(pay.periodEnd).toISOString() }), 'Payment recorded');
            }}>
              <Field label="Method"><select className="input" value={pay.method} onChange={(e) => setPay({ ...pay, method: e.target.value })}><option value="neft">Bank transfer (NEFT/RTGS)</option><option value="upi">UPI</option><option value="cheque">Cheque</option><option value="cash">Cash</option><option value="wire">Wire</option></select></Field>
              <Field label="Reference (UTR / cheque no.)"><input className="input" required value={pay.reference} onChange={(e) => setPay({ ...pay, reference: e.target.value })} /></Field>
              <Field label={`Amount (${t.currency}, incl. tax)`}><input className="input" required type="number" min="0.01" step="0.01" value={pay.amount} onChange={(e) => setPay({ ...pay, amount: e.target.value })} /></Field>
              <div />
              <Field label="Period from"><input className="input" type="date" required value={pay.periodStart} onChange={(e) => setPay({ ...pay, periodStart: e.target.value })} /></Field>
              <Field label="Period to"><input className="input" type="date" required value={pay.periodEnd} onChange={(e) => setPay({ ...pay, periodEnd: e.target.value })} /></Field>
              <button className="btn-primary sm:col-span-2" disabled={busy}>Record payment</button>
            </form>
          </Panel>
        )}
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">People and history</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Logins in this organisation">
          {d.users.length === 0 ? <Empty>No users.</Empty> : d.users.map((u) => (
            <div key={u.id} className="flex items-center justify-between gap-2 border-t border-slate-100 py-2 text-sm first:border-0">
              <span>{u.email ?? u.phone}{u.id === t.owner_user_id && <span className="ml-2 rounded bg-slate-100 px-1.5 text-xs">owner</span>}</span>
              {can('impersonation.request') && <button className="btn-secondary px-2 py-1 text-xs" onClick={() => setImp({ userId: u.id, ticketRef: '', reason: '', minutes: 15 })}>Request support access</button>}
            </div>
          ))}
          {imp && (
            <form className="mt-3 space-y-3 rounded-md bg-slate-50 p-3" onSubmit={(e) => { e.preventDefault(); run(async () => { await consoleApi.post('/impersonations', { tenantId: t.id, targetUserId: imp.userId, ticketRef: imp.ticketRef, reason: imp.reason, minutes: imp.minutes }); setImp(null); nav('/console/impersonations'); }, 'Request sent for approval'); }}>
              <Field label="Support ticket"><input className="input" required value={imp.ticketRef} onChange={(e) => setImp({ ...imp, ticketRef: e.target.value })} placeholder="SUP-1234" /></Field>
              <Field label="Reason"><input className="input" required value={imp.reason} onChange={(e) => setImp({ ...imp, reason: e.target.value })} /></Field>
              <Field label="Time limit (minutes, 5–120)"><input className="input" type="number" min={5} max={120} value={imp.minutes} onChange={(e) => setImp({ ...imp, minutes: Number(e.target.value) })} /></Field>
              <div className="flex gap-2"><button type="button" className="btn-secondary" onClick={() => setImp(null)}>Cancel</button><button className="btn-primary" disabled={busy}>Send for approval</button></div>
            </form>
          )}
        </Panel>
        <Panel title="Payments">
          {d.payments.length === 0 ? <Empty>No payments yet.</Empty> : d.payments.map((p) => (
            <Row key={p.gateway + p.gateway_ref} k={`${dateTime(p.paid_at)} · ${p.gateway} ${p.gateway_ref}`} v={<>{money(p.amount_minor, p.currency)}<div className="text-xs text-slate-400">{date(p.period_start)} – {date(p.period_end)}</div></>} />
          ))}
        </Panel>
        <Panel title="Active students (nightly count)">
          {d.usage.length === 0 ? <Empty>Not counted yet (runs nightly).</Empty> : d.usage.slice(0, 10).map((u) => <Row key={u.day} k={date(u.day)} v={u.active_students} />)}
        </Panel>
        <Panel title="Complimentary grants">
          {d.complimentary.length === 0 ? <Empty>None.</Empty> : d.complimentary.map((c, i) => (
            <Row key={i} k={`${date(c.starts_at)} → ${c.ends_at ? date(c.ends_at) : 'no end date'}`} v={<>{c.reason}{c.revoked_at && <div className="text-xs text-slate-400">ended {date(c.revoked_at)}</div>}</>} />
          ))}
        </Panel>
      </div>
    </>
  );
}
