// Nightly jobs: active-student metering (review F2) and subscription time rules (trial end, complimentary end).
// Run once a day from a scheduler (cron / Cloud Scheduler). Each job is safe to run twice on the same day.
import { withTenant } from '../db/tenant';
import { billableStudents } from '../domain/pricing';
import { transition, type SubState } from '../domain/subscription';
import { platformAudit } from './audit';
import { getSetting, regionDb, type Deps } from './deps';

const DAY = 86_400_000;

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** An active student: status 'active' and enrolled in an active group on that day (demo/archived do not count). */
export async function countActiveStudents(deps: Deps, tenantId: string, region: string, day: string) {
  return withTenant(regionDb(deps, region), tenantId, async (tx) => {
    const r = await tx.query<{ n: number }>(
      `SELECT count(DISTINCT s.id)::int AS n
         FROM student s JOIN enrolment e ON e.student_id = s.id JOIN grp g ON g.id = e.group_id
        WHERE s.status = 'active' AND g.active
          AND e.start_date <= $1::date AND (e.end_date IS NULL OR e.end_date >= $1::date)`, [day]);
    return r.rows[0].n;
  });
}

export async function runMetering(deps: Deps, day = isoDay(deps.now())) {
  const tenants = await deps.control.query<{ id: string; region: string }>(
    `SELECT t.id, t.region FROM tenant t JOIN subscription s ON s.tenant_id = t.id WHERE t.status = 'ready' AND s.state <> 'deleted'`);
  const out: Record<string, number> = {};
  for (const t of tenants.rows) {
    const n = await countActiveStudents(deps, t.id, t.region, day);
    await deps.control.query(
      `INSERT INTO usage_snapshot (tenant_id, day, active_students) VALUES ($1, $2, $3)
       ON CONFLICT (tenant_id, day) DO UPDATE SET active_students = EXCLUDED.active_students`, [t.id, day, n]);
    out[t.id] = n;
  }
  return out;
}

/** Billable count for an invoice period: average of the nightly counts, rounded up. */
export async function billableForPeriod(deps: Deps, tenantId: string, from: string, to: string) {
  const r = await deps.control.query<{ active_students: number }>(
    'SELECT active_students FROM usage_snapshot WHERE tenant_id = $1 AND day >= $2::date AND day <= $3::date', [tenantId, from, to]);
  return billableStudents(r.rows.map((x) => x.active_students));
}

/** Trials past their end go read-only; complimentary grants past their end go read-only. */
export async function runSubscriptionClock(deps: Deps) {
  const now = deps.now();
  const changed: { tenantId: string; from: SubState; to: SubState }[] = [];
  const apply = async (tenantId: string, from: SubState, event: 'trial_expired' | 'complimentary_ended' | 'grace_expired' | 'suspend') => {
    const to = transition(from, event);
    await deps.control.transaction(async (tx) => {
      const r = await tx.query('UPDATE subscription SET state = $3, updated_at = $4 WHERE tenant_id = $1 AND state = $2 RETURNING tenant_id', [tenantId, from, to, now]);
      if (r.rows.length) {
        await platformAudit(tx, { actorKind: 'system', action: `subscription.${event}`, tenantId, detail: { from, to } });
        changed.push({ tenantId, from, to });
      }
    });
  };
  const trials = await deps.control.query<{ tenant_id: string }>(`SELECT tenant_id FROM subscription WHERE state = 'trialing' AND trial_ends_at <= $1`, [now]);
  for (const t of trials.rows) await apply(t.tenant_id, 'trialing', 'trial_expired');
  const comp = await deps.control.query<{ tenant_id: string }>(
    `SELECT s.tenant_id FROM subscription s
      WHERE s.state = 'complimentary'
        AND NOT EXISTS (SELECT 1 FROM complimentary_grant g WHERE g.tenant_id = s.tenant_id AND g.revoked_at IS NULL AND (g.ends_at IS NULL OR g.ends_at > $1))`, [now]);
  for (const t of comp.rows) await apply(t.tenant_id, 'complimentary', 'complimentary_ended');

  // dunning: past due longer than the plan's grace days -> read-only
  const grace = await getSetting<Record<string, number>>(deps.control, 'grace_days', {});
  const pastDue = await deps.control.query<{ tenant_id: string; plan_id: string; past_due_since: Date | null }>(
    `SELECT tenant_id, plan_id, past_due_since FROM subscription WHERE state = 'past_due'`);
  for (const t of pastDue.rows) {
    const since = new Date(t.past_due_since ?? now);
    if (since.getTime() + (grace[t.plan_id] ?? 7) * DAY <= now.getTime()) await apply(t.tenant_id, 'past_due', 'grace_expired');
  }

  // read-only (unpaid) for too long -> suspended; data is kept
  const roDays = await getSetting<number>(deps.control, 'suspend_after_read_only_days', 60);
  const ro = await deps.control.query<{ tenant_id: string }>(`SELECT tenant_id FROM subscription WHERE state = 'read_only' AND updated_at <= $1`, [new Date(now.getTime() - roDays * DAY)]);
  for (const t of ro.rows) await apply(t.tenant_id, 'read_only', 'suspend');
  return changed;
}
