-- Control plane (global). Holds no tenant academic data and no tenant_id-scoped rows except
-- the tenant/subscription records themselves. Review decision F1: identity here is minimal
-- (login identifier + password hash); names and everything else live in the tenant's region.

CREATE TABLE plan (
  id            text PRIMARY KEY,                -- solo, starter, growth, enterprise
  name          text NOT NULL,
  modules       text[] NOT NULL,                 -- modules switched on by this plan
  limits        jsonb NOT NULL DEFAULT '{}',     -- max_students, max_staff, max_branches, custom_roles, ...
  active        boolean NOT NULL DEFAULT true,
  sort          int NOT NULL DEFAULT 0
);

-- Per-active-student slabs. Prices are in USD cents and stay NULL until the Super Admin sets them.
CREATE TABLE price_slab (
  id               serial PRIMARY KEY,
  min_students     int NOT NULL UNIQUE CHECK (min_students >= 1),
  max_students     int CHECK (max_students IS NULL OR max_students >= min_students),
  monthly_usd_cents int CHECK (monthly_usd_cents >= 0),   -- per student per month
  annual_usd_cents  int CHECK (annual_usd_cents >= 0),    -- per student per year
  custom           boolean NOT NULL DEFAULT false          -- 5,000+ is priced by sales
);

CREATE TABLE country_profile (
  country        text PRIMARY KEY,                          -- ISO 3166-1 alpha-2
  name           text NOT NULL,
  currency       text NOT NULL,                             -- ISO 4217
  region         text NOT NULL,                             -- data region: in, us
  timezone       text NOT NULL,
  pricing_mode   text NOT NULL CHECK (pricing_mode IN ('convert', 'fixed')),  -- review F4: India = fixed INR price book
  rounding_minor int NOT NULL DEFAULT 100 CHECK (rounding_minor >= 1),      -- round local totals to this many minor units
  tax_name       text,
  tax_rate_bp    int NOT NULL DEFAULT 0 CHECK (tax_rate_bp >= 0),         -- basis points: 1800 = 18%
  rate_source    text NOT NULL DEFAULT 'manual'
);

-- Fixed local prices for countries with pricing_mode = 'fixed' (minor units, per student).
CREATE TABLE country_price (
  country        text NOT NULL REFERENCES country_profile,
  slab_id        int NOT NULL REFERENCES price_slab ON DELETE CASCADE,
  monthly_minor  bigint CHECK (monthly_minor >= 0),
  annual_minor   bigint CHECK (annual_minor >= 0),
  PRIMARY KEY (country, slab_id)
);

CREATE TABLE exchange_rate (
  id          bigserial PRIMARY KEY,
  currency    text NOT NULL,
  per_usd     numeric(18, 6) NOT NULL CHECK (per_usd > 0),
  source      text NOT NULL,
  fetched_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX exchange_rate_latest ON exchange_rate (currency, fetched_at DESC);

CREATE TABLE platform_setting (
  key         text PRIMARY KEY,
  value       jsonb NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- One person, one login across tenants.
CREATE TABLE app_user (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email          text UNIQUE,
  phone          text UNIQUE,
  password_hash  text NOT NULL,
  phone_verified_at timestamptz,
  created_at     timestamptz NOT NULL DEFAULT now(),
  CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

CREATE TABLE tenant (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name           text NOT NULL,
  org_type       text NOT NULL CHECK (org_type IN ('school', 'college', 'coaching', 'tuition', 'individual')),
  subdomain      text NOT NULL UNIQUE CHECK (subdomain ~ '^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$'),
  country        text NOT NULL REFERENCES country_profile,
  region         text NOT NULL,           -- fixed at signup (data residency)
  timezone       text NOT NULL,
  currency       text NOT NULL,
  status         text NOT NULL DEFAULT 'provisioning' CHECK (status IN ('provisioning', 'ready', 'failed')),
  owner_user_id  uuid NOT NULL REFERENCES app_user,
  gstin          text,
  settings       jsonb NOT NULL DEFAULT '{}',
  created_at     timestamptz NOT NULL DEFAULT now()
);

-- Tenant switcher index: which tenants a login belongs to, and in which region their data lives.
CREATE TABLE user_tenant (
  user_id    uuid NOT NULL REFERENCES app_user ON DELETE CASCADE,
  tenant_id  uuid NOT NULL REFERENCES tenant ON DELETE CASCADE,
  region     text NOT NULL,
  PRIMARY KEY (user_id, tenant_id)
);

CREATE TABLE subscription (
  id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id             uuid NOT NULL UNIQUE REFERENCES tenant ON DELETE CASCADE,
  plan_id               text NOT NULL REFERENCES plan,
  cycle                 text NOT NULL DEFAULT 'monthly' CHECK (cycle IN ('monthly', 'annual')),
  state                 text NOT NULL CHECK (state IN ('trialing', 'active', 'past_due', 'read_only', 'suspended', 'cancelled', 'deleted', 'complimentary')),
  trial_ends_at         timestamptz,
  current_period_start  timestamptz,
  current_period_end    timestamptz,
  cancel_at_period_end  boolean NOT NULL DEFAULT false,
  locked_currency       text,
  locked_rate           numeric(18, 6),
  locked_rate_source    text,
  updated_at            timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE complimentary_grant (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   uuid NOT NULL REFERENCES tenant ON DELETE CASCADE,
  granted_by  uuid NOT NULL,
  starts_at   timestamptz NOT NULL DEFAULT now(),
  ends_at     timestamptz,                 -- NULL = no end date
  reason      text NOT NULL,
  revoked_at  timestamptz
);

-- Review F2: nightly count of active students; billing uses the average over the period.
CREATE TABLE usage_snapshot (
  tenant_id        uuid NOT NULL REFERENCES tenant ON DELETE CASCADE,
  day              date NOT NULL,
  active_students  int NOT NULL CHECK (active_students >= 0),
  PRIMARY KEY (tenant_id, day)
);

-- Review F5: signup abuse limits.
CREATE TABLE signup_attempt (
  id   bigserial PRIMARY KEY,
  ip   text NOT NULL,
  at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX signup_attempt_ip ON signup_attempt (ip, at);

CREATE TABLE otp_challenge (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone        text NOT NULL,
  purpose      text NOT NULL CHECK (purpose IN ('signup', 'login')),
  code_hash    text NOT NULL,
  attempts     int NOT NULL DEFAULT 0,
  expires_at   timestamptz NOT NULL,
  consumed_at  timestamptz,
  created_at   timestamptz NOT NULL DEFAULT now()
);

-- Our staff.
CREATE TABLE platform_role (
  id           text PRIMARY KEY,
  name         text NOT NULL,
  permissions  text[] NOT NULL,
  builtin      boolean NOT NULL DEFAULT false
);

CREATE TABLE platform_user (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email          text NOT NULL UNIQUE,
  name           text NOT NULL,
  password_hash  text NOT NULL,
  mfa_secret     text,
  mfa_enabled    boolean NOT NULL DEFAULT false,
  active         boolean NOT NULL DEFAULT true,
  created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE platform_user_role (
  platform_user_id  uuid NOT NULL REFERENCES platform_user ON DELETE CASCADE,
  role_id           text NOT NULL REFERENCES platform_role,
  PRIMARY KEY (platform_user_id, role_id)
);

CREATE TABLE impersonation_session (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requested_by        uuid NOT NULL REFERENCES platform_user,
  tenant_id           uuid NOT NULL REFERENCES tenant ON DELETE CASCADE,
  target_user_id      uuid NOT NULL REFERENCES app_user,
  ticket_ref          text NOT NULL CHECK (length(ticket_ref) > 0),
  reason              text NOT NULL CHECK (length(reason) > 0),
  minutes             int NOT NULL CHECK (minutes BETWEEN 5 AND 120),
  state               text NOT NULL CHECK (state IN ('requested', 'awaiting_tenant', 'approved', 'denied', 'started', 'ended')),
  approved_by         uuid REFERENCES platform_user,
  tenant_approved_by  uuid REFERENCES app_user,
  approved_at         timestamptz,
  expires_at          timestamptz,
  ended_at            timestamptz,
  created_at          timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE feature_flag (
  key          text PRIMARY KEY,
  description  text NOT NULL DEFAULT '',
  enabled      boolean NOT NULL DEFAULT false,
  plans        text[] NOT NULL DEFAULT '{}',
  org_types    text[] NOT NULL DEFAULT '{}',
  tenants      uuid[] NOT NULL DEFAULT '{}',
  percent      int NOT NULL DEFAULT 0 CHECK (percent BETWEEN 0 AND 100)
);

-- Every platform-staff action. Append-only.
CREATE TABLE platform_audit_log (
  id                bigserial PRIMARY KEY,
  at                timestamptz NOT NULL DEFAULT now(),
  actor_kind        text NOT NULL CHECK (actor_kind IN ('platform', 'user', 'system')),
  actor_id          uuid,
  action            text NOT NULL,
  tenant_id         uuid,
  target            text,
  detail            jsonb NOT NULL DEFAULT '{}'
);
CREATE INDEX platform_audit_tenant ON platform_audit_log (tenant_id, at DESC);

CREATE FUNCTION forbid_audit_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit log is append-only';
END $$;

CREATE TRIGGER platform_audit_append_only BEFORE UPDATE OR DELETE ON platform_audit_log
  FOR EACH ROW EXECUTE FUNCTION forbid_audit_change();
