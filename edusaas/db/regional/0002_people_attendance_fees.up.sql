-- Stage B starter modules: student details, attendance, fees. Same rules as every regional table:
-- tenant_id defaults to the session tenant and row-level security keeps tenants apart.

ALTER TABLE student
  ADD COLUMN admission_no    text,
  ADD COLUMN guardian_name   text,
  ADD COLUMN guardian_phone  text,
  ADD COLUMN date_of_birth   date;
CREATE UNIQUE INDEX student_admission_no ON student (tenant_id, admission_no) WHERE admission_no IS NOT NULL;

-- One mark per student, class and day. Days before "today" (tenant timezone) are locked:
-- changing them needs attendance.edit_locked.
CREATE TABLE attendance_record (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   uuid NOT NULL DEFAULT current_tenant(),
  group_id    uuid NOT NULL REFERENCES grp ON DELETE CASCADE,
  student_id  uuid NOT NULL REFERENCES student ON DELETE CASCADE,
  day         date NOT NULL,
  status      text NOT NULL CHECK (status IN ('present', 'absent', 'late', 'leave')),
  marked_by   uuid,
  marked_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, group_id, student_id, day)
);
CREATE INDEX attendance_by_group_day ON attendance_record (tenant_id, group_id, day);

-- A fee (e.g. "Term 1 tuition") charged to every active student of a class, or of the whole organisation.
CREATE TABLE fee_item (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id     uuid NOT NULL DEFAULT current_tenant(),
  name          text NOT NULL,
  group_id      uuid REFERENCES grp ON DELETE SET NULL,   -- NULL = all students
  amount_minor  bigint NOT NULL CHECK (amount_minor > 0),
  due_date      date NOT NULL,
  created_by    uuid,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- What each student owes for a fee item, less any concession.
CREATE TABLE student_fee (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id          uuid NOT NULL DEFAULT current_tenant(),
  student_id         uuid NOT NULL REFERENCES student ON DELETE CASCADE,
  fee_item_id        uuid NOT NULL REFERENCES fee_item ON DELETE CASCADE,
  amount_minor       bigint NOT NULL CHECK (amount_minor >= 0),
  concession_minor   bigint NOT NULL DEFAULT 0 CHECK (concession_minor >= 0),
  concession_reason  text,
  CHECK (concession_minor <= amount_minor),
  UNIQUE (tenant_id, student_id, fee_item_id)
);

-- Payments are made against the student's total dues; receipts are numbered per organisation.
CREATE TABLE fee_payment (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id      uuid NOT NULL DEFAULT current_tenant(),
  student_id     uuid NOT NULL REFERENCES student ON DELETE RESTRICT,
  receipt_no     int NOT NULL,
  amount_minor   bigint NOT NULL CHECK (amount_minor > 0),
  method         text NOT NULL CHECK (method IN ('cash', 'upi', 'card', 'bank_transfer', 'cheque', 'other')),
  reference      text,
  collected_by   uuid,
  paid_at        timestamptz NOT NULL DEFAULT now(),
  refunded_at    timestamptz,
  refunded_by    uuid,
  refund_reason  text,
  UNIQUE (tenant_id, receipt_no)
);
CREATE INDEX fee_payment_student ON fee_payment (tenant_id, student_id);

CREATE TABLE receipt_counter (
  tenant_id  uuid PRIMARY KEY DEFAULT current_tenant(),
  next_no    int NOT NULL DEFAULT 1
);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['attendance_record','fee_item','student_fee','fee_payment','receipt_counter'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY tenant_isolation ON %I USING (tenant_id = current_tenant()) WITH CHECK (tenant_id = current_tenant())', t);
    IF t <> 'receipt_counter' THEN
      EXECUTE format('CREATE INDEX %I ON %I (tenant_id)', t || '_tenant', t);
    END IF;
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I TO app_tenant', t);
  END LOOP;
END $$;
