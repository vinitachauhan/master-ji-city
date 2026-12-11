-- Dunning: when the subscription went past due (grace days count from here).
ALTER TABLE subscription ADD COLUMN past_due_since timestamptz;

-- Payments recorded against a subscription (the gateway webhook calls recordPayment).
CREATE TABLE payment (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id     uuid NOT NULL REFERENCES tenant ON DELETE CASCADE,
  gateway       text NOT NULL,
  gateway_ref   text NOT NULL,
  currency      text NOT NULL,
  amount_minor  bigint NOT NULL CHECK (amount_minor > 0),
  period_start  timestamptz NOT NULL,
  period_end    timestamptz NOT NULL CHECK (period_end > period_start),
  paid_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE (gateway, gateway_ref)
);

-- A new flag with no percentage given reaches everyone its filters match.
ALTER TABLE feature_flag ALTER COLUMN percent SET DEFAULT 100;
ALTER TABLE feature_flag ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();

INSERT INTO platform_setting (key, value) VALUES ('suspend_after_read_only_days', '60')
ON CONFLICT (key) DO NOTHING;

-- Offline payments (bank transfer, cheque, UPI to account) are recorded by Finance.
UPDATE platform_role SET permissions = array_append(permissions, 'billing.record')
 WHERE id IN ('finance', 'platform_admin') AND NOT ('billing.record' = ANY (permissions));
