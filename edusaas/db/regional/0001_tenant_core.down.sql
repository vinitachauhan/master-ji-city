DROP TABLE IF EXISTS tenant_audit_log, enrolment, student, membership_role, role, grp, department, branch, membership CASCADE;
DROP FUNCTION IF EXISTS forbid_audit_change();
DROP FUNCTION IF EXISTS current_tenant();
-- The app_tenant role is shared by every regional database on the cluster, so it is not dropped here.
