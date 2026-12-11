// Billing events. Payment gateways (Razorpay / Cashfree for INR, Stripe for USD) call recordPayment and
// recordRenewalFailed from their webhooks; Finance records offline payments from the console.
// The nightly clock (jobs.ts) moves past-due tenants to read-only after the plan's grace days.
import { badRequest, conflict, notFound } from '../lib/errors';
import { transition, type SubState } from '../domain/subscription';
import { platformAudit } from './audit';
import { requirePlatform, type Staff } from './console';
import type { Deps } from './deps';

export type PaymentInput = { gateway: string; gatewayRef: string; currency: string; amountMinor: number; periodStart: Date; periodEnd: Date };

/** Paying at any stage returns the tenant to full access. Safe to call twice for the same gateway reference. */
export async function recordPayment(deps: Deps, tenantId: string, p: PaymentInput, actor: { kind: 'system' | 'platform'; id?: string } = { kind: 'system' }) {
  if (!p.gateway || !p.gatewayRef) throw badRequest('payment_ref_required', 'Gateway and reference are required');
  if (!Number.isInteger(p.amountMinor) || p.amountMinor <= 0) throw badRequest('invalid_amount', 'Amount must be a positive whole number of minor units');
  if (isNaN(p.periodStart.getTime()) || isNaN(p.periodEnd.getTime()) || p.periodEnd <= p.periodStart) throw badRequest('invalid_period', 'Period end must be after period start');
  return deps.control.transaction(async (tx) => {
    const s = await tx.query<{ state: SubState }>('SELECT state FROM subscription WHERE tenant_id = $1 FOR UPDATE', [tenantId]);
    if (!s.rows[0]) throw notFound('Tenant not found');
    const t = await tx.query<{ currency: string }>('SELECT currency FROM tenant WHERE id = $1', [tenantId]);
    if (t.rows[0].currency !== p.currency) throw badRequest('wrong_currency', `This tenant is billed in ${t.rows[0].currency}`);
    const dup = await tx.query<{ tenant_id: string }>('SELECT tenant_id FROM payment WHERE gateway = $1 AND gateway_ref = $2', [p.gateway, p.gatewayRef]);
    if (dup.rows[0]) {
      if (dup.rows[0].tenant_id !== tenantId) throw conflict('payment_ref_used', 'This payment reference belongs to another tenant');
      return { tenantId, state: s.rows[0].state, duplicate: true };
    }
    let next: SubState;
    try {
      next = transition(s.rows[0].state, 'payment_succeeded');
    } catch (e) {
      throw conflict('invalid_transition', (e as Error).message);
    }
    await tx.query('INSERT INTO payment (tenant_id, gateway, gateway_ref, currency, amount_minor, period_start, period_end, paid_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
      [tenantId, p.gateway, p.gatewayRef, p.currency, p.amountMinor, p.periodStart, p.periodEnd, deps.now()]);
    await tx.query(`UPDATE subscription SET state = $2, current_period_start = $3, current_period_end = $4, past_due_since = NULL, updated_at = $5 WHERE tenant_id = $1`,
      [tenantId, next, p.periodStart, p.periodEnd, deps.now()]);
    // a payment ends any complimentary grant
    await tx.query('UPDATE complimentary_grant SET revoked_at = $2 WHERE tenant_id = $1 AND revoked_at IS NULL', [tenantId, deps.now()]);
    await platformAudit(tx, { actorKind: actor.kind, actorId: actor.id ?? null, action: 'payment.recorded', tenantId, target: `${p.gateway}:${p.gatewayRef}`, detail: { from: s.rows[0].state, to: next, amountMinor: p.amountMinor, currency: p.currency } });
    return { tenantId, state: next, duplicate: false };
  });
}

export async function recordOfflinePayment(deps: Deps, staff: Staff, tenantId: string, p: PaymentInput) {
  requirePlatform(staff, 'billing.record');
  return recordPayment(deps, tenantId, { ...p, gateway: `offline:${p.gateway}` }, { kind: 'platform', id: staff.id });
}

/** A renewal charge failed: active -> past_due. Grace days count from the first failure. */
export async function recordRenewalFailed(deps: Deps, tenantId: string, detail: object = {}) {
  return deps.control.transaction(async (tx) => {
    const s = await tx.query<{ state: SubState }>('SELECT state FROM subscription WHERE tenant_id = $1 FOR UPDATE', [tenantId]);
    if (!s.rows[0]) throw notFound('Tenant not found');
    if (s.rows[0].state === 'past_due') return { tenantId, state: 'past_due' as SubState }; // a retry failed again
    const next = transition(s.rows[0].state, 'renewal_failed');
    await tx.query('UPDATE subscription SET state = $2, past_due_since = $3, updated_at = $3 WHERE tenant_id = $1', [tenantId, next, deps.now()]);
    await platformAudit(tx, { actorKind: 'system', action: 'subscription.renewal_failed', tenantId, detail });
    return { tenantId, state: next };
  });
}

// ---------- exchange rates ----------
export type RateFetcher = (currencies: string[]) => Promise<Record<string, number>>;

/** Fetches today's rate for every currency priced by conversion (review: rate locked per quote/invoice). */
export async function refreshRates(deps: Deps, fetcher: RateFetcher, source: string) {
  const r = await deps.control.query<{ currency: string }>(`SELECT DISTINCT currency FROM country_profile WHERE pricing_mode = 'convert' AND currency <> 'USD'`);
  const currencies = r.rows.map((x) => x.currency);
  if (!currencies.length) return {};
  const rates = await fetcher(currencies);
  const saved: Record<string, number> = {};
  for (const c of currencies) {
    const v = rates[c];
    if (typeof v !== 'number' || !(v > 0)) continue; // keep yesterday's rate rather than store a bad one
    await deps.control.query('INSERT INTO exchange_rate (currency, per_usd, source, fetched_at) VALUES ($1, $2, $3, $4)', [c, v, source, deps.now()]);
    saved[c] = v;
  }
  return saved;
}
