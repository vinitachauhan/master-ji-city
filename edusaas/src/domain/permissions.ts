// Fine-grained permissions. Custom roles are built from these lists.
// Every tenant permission belongs to a module, so the plan check in authorize() can switch it off.

export const MODULES = ['core', 'people', 'attendance', 'timetable', 'notices', 'reports', 'assessment', 'results', 'fees', 'lms', 'operations', 'live', 'hr', 'transport', 'hostel', 'library'] as const;
export type Module = (typeof MODULES)[number];

type PermInfo = { module: Module; readOnly?: boolean; description: string };

export const TENANT_PERMISSIONS = {
  'tenant.settings.manage': { module: 'core', description: 'Change organisation settings' },
  'billing.manage': { module: 'core', description: 'Plan, invoices and payment method with us' },
  'roles.manage': { module: 'core', description: 'Create and edit roles and assign them' },
  'branches.view': { module: 'core', readOnly: true, description: 'See branches and structure' },
  'branches.manage': { module: 'core', description: 'Create and edit branches, departments and groups' },
  'audit.view': { module: 'core', readOnly: true, description: 'Read the tenant audit log' },
  'impersonation.approve': { module: 'core', description: 'Approve a support "log in as" request' },
  'dashboard.view': { module: 'reports', readOnly: true, description: 'Dashboards' },
  'reports.view': { module: 'reports', readOnly: true, description: 'Reports' },
  'people.view': { module: 'people', readOnly: true, description: 'See student, staff and parent profiles' },
  'people.manage': { module: 'people', description: 'Add and edit people' },
  'admissions.manage': { module: 'people', description: 'Enquiries and admissions' },
  'attendance.view': { module: 'attendance', readOnly: true, description: 'See attendance' },
  'attendance.mark': { module: 'attendance', description: 'Mark attendance' },
  'attendance.edit_locked': { module: 'attendance', description: 'Change attendance after the lock time' },
  'timetable.view': { module: 'timetable', readOnly: true, description: 'See timetables' },
  'timetable.manage': { module: 'timetable', description: 'Build timetables and substitutions' },
  'notices.view': { module: 'notices', readOnly: true, description: 'Read notices' },
  'notices.post': { module: 'notices', description: 'Post notices' },
  'marks.view': { module: 'assessment', readOnly: true, description: 'See marks' },
  'marks.enter': { module: 'assessment', description: 'Enter marks' },
  'marks.moderate': { module: 'assessment', description: 'Moderate marks' },
  'marks.publish': { module: 'results', description: 'Publish results' },
  'results.view': { module: 'results', readOnly: true, description: 'See results' },
  'fees.view': { module: 'fees', readOnly: true, description: 'See fees and dues' },
  'fees.collect': { module: 'fees', description: 'Collect fees, issue receipts' },
  'fees.manage': { module: 'fees', description: 'Fee structures, concessions' },
  'fees.refund': { module: 'fees', description: 'Refund fees' },
  'service_task.view': { module: 'operations', readOnly: true, description: 'See service tasks' },
  'service_task.update': { module: 'operations', description: 'Update an assigned service task' },
  'service_task.manage': { module: 'operations', description: 'Raise and assign service tasks' },
} satisfies Record<string, PermInfo>;

export type TenantPermission = keyof typeof TENANT_PERMISSIONS;
export const ALL_TENANT_PERMISSIONS = Object.keys(TENANT_PERMISSIONS) as TenantPermission[];
export const VIEW_PERMISSIONS = ALL_TENANT_PERMISSIONS.filter((p) => (TENANT_PERMISSIONS[p] as PermInfo).readOnly);

export const isTenantPermission = (p: string): p is TenantPermission => p in TENANT_PERMISSIONS;

// ---------- our side ----------
export const PLATFORM_PERMISSIONS = [
  'tenants.view', 'tenants.manage', 'trials.manage', 'complimentary.grant',
  'plans.manage', 'pricing.manage', 'billing.view', 'billing.record', 'billing.refund',
  'staff.manage', 'impersonation.request', 'impersonation.approve',
  'flags.manage', 'audit.view', 'system.view', 'breakglass.approve', 'demo.create',
] as const;
export type PlatformPermission = (typeof PLATFORM_PERMISSIONS)[number];

export const hasPlatformPermission = (granted: string[], p: PlatformPermission) => granted.includes('*') || granted.includes(p);
