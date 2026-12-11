// Subscription lifecycle (requirements: Flow 1 and Flow 2). Pure functions; services persist the result.

export const SUB_STATES = ['trialing', 'complimentary', 'active', 'past_due', 'read_only', 'suspended', 'cancelled', 'deleted'] as const;
export type SubState = (typeof SUB_STATES)[number];

export type SubEvent =
  | 'payment_succeeded'      // first payment, renewal, or paying off dues: always back to active
  | 'trial_expired'          // trial ended with no payment
  | 'renewal_failed'         // dunning starts (retries on day 1, 3, 7)
  | 'grace_expired'          // past_due for longer than the plan's grace days
  | 'cancelled_period_ended' // owner cancelled; paid period is over
  | 'suspend'                // read-only too long, or Super Admin action
  | 'admin_reactivate'
  | 'complimentary_granted'
  | 'complimentary_ended'
  | 'archive'                // suspended tenant archived: data kept, export or deletion on request
  | 'delete';                // deletion requested by the tenant (after export)

const T: Record<SubEvent, Partial<Record<SubState, SubState>>> = {
  payment_succeeded: { trialing: 'active', complimentary: 'active', active: 'active', past_due: 'active', read_only: 'active', suspended: 'active', cancelled: 'active' },
  trial_expired: { trialing: 'read_only' },
  renewal_failed: { active: 'past_due' },
  grace_expired: { past_due: 'read_only' },
  cancelled_period_ended: { active: 'read_only' },
  suspend: { trialing: 'suspended', active: 'suspended', past_due: 'suspended', read_only: 'suspended', complimentary: 'suspended' },
  admin_reactivate: { suspended: 'active', read_only: 'active' },
  complimentary_granted: { trialing: 'complimentary', active: 'complimentary', past_due: 'complimentary', read_only: 'complimentary', suspended: 'complimentary', cancelled: 'complimentary', complimentary: 'complimentary' },
  complimentary_ended: { complimentary: 'read_only' },
  archive: { suspended: 'cancelled' },
  delete: { cancelled: 'deleted', suspended: 'deleted' },
};

export function transition(state: SubState, event: SubEvent): SubState {
  const next = T[event][state];
  if (!next) throw new Error(`Subscription cannot go from "${state}" on "${event}"`);
  return next;
}

export type Access = 'full' | 'read' | 'none';

/** What a tenant's users can do in each state. Paying at any stage returns the tenant to full access. */
export function accessLevel(state: SubState): Access {
  switch (state) {
    case 'trialing':
    case 'complimentary':
    case 'active':
    case 'past_due':
      return 'full';
    case 'read_only':
      return 'read';
    default:
      return 'none';
  }
}
