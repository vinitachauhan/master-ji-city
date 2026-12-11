DELETE FROM platform_role WHERE builtin;
DELETE FROM platform_setting WHERE key IN ('trial_default_days','trial_limits','grace_days','dunning_retry_days','default_plan_by_org_type','reserved_subdomains');
DELETE FROM country_price;
DELETE FROM country_profile WHERE country IN ('IN','US');
DELETE FROM price_slab;
DELETE FROM plan WHERE id IN ('solo','starter','growth','enterprise');
