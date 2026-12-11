UPDATE platform_role SET permissions = array_remove(permissions, 'billing.record') WHERE id IN ('finance', 'platform_admin');
DELETE FROM platform_setting WHERE key = 'suspend_after_read_only_days';
ALTER TABLE feature_flag DROP COLUMN updated_at;
ALTER TABLE feature_flag ALTER COLUMN percent SET DEFAULT 0;
DROP TABLE payment;
ALTER TABLE subscription DROP COLUMN past_due_since;
