-- Default reference data. The Super Admin changes all of it from the console afterwards;
-- this migration runs once and never overwrites edited values.

INSERT INTO plan (id, name, modules, limits, sort) VALUES
  ('solo', 'Solo', ARRAY['core','people','attendance','fees','assessment','notices'],
    '{"max_teachers":1,"max_staff":1,"max_students":100,"max_branches":1,"custom_roles":false}', 1),
  ('starter', 'Starter', ARRAY['core','people','attendance','fees','assessment','notices','timetable','reports'],
    '{"max_staff":10,"max_students":500,"max_branches":1,"custom_roles":true}', 2),
  ('growth', 'Growth', ARRAY['core','people','attendance','fees','assessment','notices','timetable','reports','results','lms','operations'],
    '{"max_students":3000,"max_branches":3,"custom_roles":true,"period_attendance":true,"recordings":true,"online_tests":true}', 3),
  ('enterprise', 'Enterprise', ARRAY['core','people','attendance','fees','assessment','notices','timetable','reports','results','lms','operations','live','hr','transport','hostel','library'],
    '{"custom_roles":true,"period_attendance":true,"recordings":true,"online_tests":true,"sso":true,"api":true,"custom_domain":true}', 4)
ON CONFLICT (id) DO NOTHING;

-- Prices are "TBD" in the requirements: NULL until the Super Admin enters them.
INSERT INTO price_slab (min_students, max_students, custom) VALUES
  (1, 100, false), (101, 500, false), (501, 2000, false), (2001, 5000, false), (5001, NULL, true)
ON CONFLICT (min_students) DO NOTHING;

INSERT INTO country_profile (country, name, currency, region, timezone, pricing_mode, rounding_minor, tax_name, tax_rate_bp, rate_source) VALUES
  ('IN', 'India', 'INR', 'in', 'Asia/Kolkata', 'fixed', 1000, 'GST', 1800, 'gateway'),
  ('US', 'United States', 'USD', 'us', 'America/Los_Angeles', 'convert', 100, 'Sales tax', 0, 'none')
ON CONFLICT (country) DO NOTHING;

INSERT INTO platform_setting (key, value) VALUES
  ('trial_default_days', '21'),
  -- Review F5: limits while a tenant is trialing
  ('trial_limits', '{"sms_credits":50,"whatsapp_credits":50,"recording":false,"live_minutes":120,"max_signups_per_ip_per_day":3,"owner_phone_otp":true}'),
  ('grace_days', '{"solo":7,"starter":7,"growth":10,"enterprise":15}'),
  ('dunning_retry_days', '[1,3,7]'),
  ('default_plan_by_org_type', '{"individual":"solo","tuition":"starter","coaching":"starter","school":"growth","college":"growth"}'),
  ('reserved_subdomains', '["admin","www","api","app","console","status","help","support","mail"]')
ON CONFLICT (key) DO NOTHING;

INSERT INTO platform_role (id, name, permissions, builtin) VALUES
  ('super_admin', 'Super Admin', ARRAY['*'], true),
  ('platform_admin', 'Platform Admin', ARRAY['tenants.view','tenants.manage','trials.manage','complimentary.grant','billing.view','staff.manage','audit.view'], true),
  ('finance', 'Billing / Finance', ARRAY['tenants.view','billing.view','billing.refund'], true),
  ('support_lead', 'Support Lead', ARRAY['tenants.view','impersonation.request','impersonation.approve','audit.view'], true),
  ('support_agent', 'Support Agent', ARRAY['tenants.view','impersonation.request'], true),
  ('developer', 'Developer', ARRAY['flags.manage','system.view'], true),
  ('sre', 'DevOps / SRE', ARRAY['system.view','breakglass.approve'], true),
  ('sales', 'Sales / Onboarding', ARRAY['tenants.view','demo.create'], true)
ON CONFLICT (id) DO NOTHING;
