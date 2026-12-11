DROP TABLE IF EXISTS platform_audit_log, feature_flag, impersonation_session, platform_user_role, platform_user, platform_role,
  otp_challenge, signup_attempt, usage_snapshot, complimentary_grant, subscription, user_tenant, tenant, app_user,
  platform_setting, exchange_rate, country_price, country_profile, price_slab, plan CASCADE;
DROP FUNCTION IF EXISTS forbid_audit_change();
