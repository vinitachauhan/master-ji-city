-- Regional data plane (one database per region: in, us). Every table carries tenant_id and is
-- protected by row-level security: a session sees only the tenant set in app.tenant_id.
-- The application switches to the app_tenant role inside each tenant transaction
-- (see src/db/tenant.ts), so RLS applies even when the login role owns the tables.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_tenant') THEN
    CREATE ROLE app_tenant NOLOGIN;
  END IF;
END $$;

CREATE FUNCTION current_tenant() RETURNS uuid LANGUAGE sql STABLE AS $$
  SELECT NULLIF(current_setting('app.tenant_id', true), '')::uuid
$$;

CREATE TABLE membership (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id     uuid NOT NULL DEFAULT current_tenant(),
  user_id       uuid NOT NULL,                 -- global login id (control plane app_user)
  display_name  text NOT NULL,
  status        text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
  created_at    timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, user_id)
);

CREATE TABLE branch (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   uuid NOT NULL DEFAULT current_tenant(),
  name        text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, name)
);

CREATE TABLE department (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   uuid NOT NULL DEFAULT current_tenant(),
  branch_id   uuid NOT NULL REFERENCES branch ON DELETE CASCADE,
  name        text NOT NULL
);

-- One entity for class/section, programme/semester and course/batch; kind and labels come from the org type.
CREATE TABLE grp (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id      uuid NOT NULL DEFAULT current_tenant(),
  branch_id      uuid NOT NULL REFERENCES branch ON DELETE CASCADE,
  department_id  uuid REFERENCES department ON DELETE SET NULL,
  parent_id      uuid REFERENCES grp ON DELETE CASCADE,
  kind           text NOT NULL,
  name           text NOT NULL,
  active         boolean NOT NULL DEFAULT true
);

CREATE TABLE role (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id    uuid NOT NULL DEFAULT current_tenant(),
  key          text NOT NULL,
  name         text NOT NULL,
  permissions  text[] NOT NULL,
  is_default   boolean NOT NULL DEFAULT false,
  enabled      boolean NOT NULL DEFAULT true,
  UNIQUE (tenant_id, key)
);

-- A user can hold several roles, each limited to a scope.
CREATE TABLE membership_role (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id      uuid NOT NULL DEFAULT current_tenant(),
  membership_id  uuid NOT NULL REFERENCES membership ON DELETE CASCADE,
  role_id        uuid NOT NULL REFERENCES role ON DELETE CASCADE,
  scope_type     text NOT NULL CHECK (scope_type IN ('tenant', 'branch', 'department', 'group', 'self')),
  scope_id       uuid,
  CHECK ((scope_type = 'tenant') = (scope_id IS NULL))
);

CREATE TABLE student (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   uuid NOT NULL DEFAULT current_tenant(),
  name        text NOT NULL,
  status      text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived', 'transferred', 'demo')),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE enrolment (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   uuid NOT NULL DEFAULT current_tenant(),
  student_id  uuid NOT NULL REFERENCES student ON DELETE CASCADE,
  group_id    uuid NOT NULL REFERENCES grp ON DELETE CASCADE,
  start_date  date NOT NULL,
  end_date    date,
  CHECK (end_date IS NULL OR end_date >= start_date)
);

-- Tenant-visible audit log (includes our staff's impersonation sessions). Append-only.
CREATE TABLE tenant_audit_log (
  id          bigserial PRIMARY KEY,
  tenant_id   uuid NOT NULL DEFAULT current_tenant(),
  at          timestamptz NOT NULL DEFAULT now(),
  actor_kind  text NOT NULL CHECK (actor_kind IN ('user', 'platform', 'system')),
  actor_id    uuid,
  action      text NOT NULL,
  target      text,
  before      jsonb,
  after       jsonb,
  detail      jsonb NOT NULL DEFAULT '{}'
);

CREATE FUNCTION forbid_audit_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit log is append-only';
END $$;

CREATE TRIGGER tenant_audit_append_only BEFORE UPDATE OR DELETE ON tenant_audit_log
  FOR EACH ROW EXECUTE FUNCTION forbid_audit_change();

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['membership','branch','department','grp','role','membership_role','student','enrolment','tenant_audit_log'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY tenant_isolation ON %I USING (tenant_id = current_tenant()) WITH CHECK (tenant_id = current_tenant())', t);
    EXECUTE format('CREATE INDEX %I ON %I (tenant_id)', t || '_tenant', t);
    IF t = 'tenant_audit_log' THEN
      EXECUTE format('GRANT SELECT, INSERT ON %I TO app_tenant', t);
    ELSE
      EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I TO app_tenant', t);
    END IF;
  END LOOP;
END $$;

GRANT USAGE ON SEQUENCE tenant_audit_log_id_seq TO app_tenant;
