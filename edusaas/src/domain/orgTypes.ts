// Org type sets the default roles, terminology and group kinds at signup.
// The Org Owner can later rename or switch off roles and create custom ones.
import { ALL_TENANT_PERMISSIONS, VIEW_PERMISSIONS, type TenantPermission } from './permissions';

export const ORG_TYPES = ['school', 'college', 'coaching', 'tuition', 'individual'] as const;
export type OrgType = (typeof ORG_TYPES)[number];

export type ScopeType = 'tenant' | 'branch' | 'department' | 'group' | 'self';
type RoleDef = { name: string; permissions: TenantPermission[]; defaultScope: ScopeType };

const TEACHER_BASE: TenantPermission[] = ['attendance.view', 'marks.view', 'timetable.view', 'notices.view', 'people.view'];

export const ROLE_LIBRARY: Record<string, RoleDef> = {
  org_owner: { name: 'Org Owner', permissions: ALL_TENANT_PERMISSIONS, defaultScope: 'tenant' },
  director: { name: 'Director', permissions: [...VIEW_PERMISSIONS], defaultScope: 'tenant' },
  manager: { name: 'Manager', permissions: [...VIEW_PERMISSIONS, 'people.manage', 'admissions.manage', 'timetable.manage', 'notices.post', 'service_task.manage'], defaultScope: 'branch' },
  principal: { name: 'Principal', permissions: [...VIEW_PERMISSIONS, 'people.manage', 'marks.moderate', 'marks.publish', 'attendance.edit_locked', 'timetable.manage', 'notices.post'], defaultScope: 'branch' },
  vice_principal: { name: 'Vice Principal', permissions: [...VIEW_PERMISSIONS.filter((p) => p !== 'audit.view'), 'people.manage', 'marks.moderate', 'attendance.edit_locked', 'timetable.manage', 'notices.post'], defaultScope: 'branch' },
  hod: { name: 'Department HOD', permissions: [...TEACHER_BASE, 'marks.moderate', 'notices.post'], defaultScope: 'department' },
  accountant: { name: 'Accountant', permissions: ['fees.view', 'fees.collect', 'fees.manage', 'fees.refund', 'reports.view', 'people.view'], defaultScope: 'branch' },
  receptionist: { name: 'Receptionist and Coordinator', permissions: ['admissions.manage', 'people.view', 'notices.view'], defaultScope: 'branch' },
  service_team: { name: 'Service team', permissions: ['service_task.view', 'service_task.update'], defaultScope: 'branch' },
  teacher: { name: 'Teacher', permissions: TEACHER_BASE, defaultScope: 'group' },
  subject_teacher: { name: 'Subject Teacher', permissions: [...TEACHER_BASE, 'attendance.mark', 'marks.enter'], defaultScope: 'group' },
  class_teacher: { name: 'Class Teacher', permissions: [...TEACHER_BASE, 'attendance.mark', 'results.view', 'notices.post'], defaultScope: 'group' },
  // Review F12: student-posted notices need moderation; Class Representatives get read-only + notices by default.
  class_rep: { name: 'Class Representative', permissions: ['notices.view', 'notices.post', 'timetable.view'], defaultScope: 'group' },
  student: { name: 'Student', permissions: ['timetable.view', 'attendance.view', 'results.view', 'fees.view', 'notices.view'], defaultScope: 'self' },
  parent: { name: 'Parent / Guardian', permissions: ['attendance.view', 'results.view', 'fees.view', 'notices.view'], defaultScope: 'self' },
};

const ROLES_BY_TYPE: Record<OrgType, string[]> = {
  school: Object.keys(ROLE_LIBRARY),
  college: Object.keys(ROLE_LIBRARY).filter((r) => r !== 'class_rep'),
  coaching: ['org_owner', 'director', 'manager', 'accountant', 'receptionist', 'teacher', 'subject_teacher', 'student', 'parent'],
  tuition: ['org_owner', 'manager', 'accountant', 'receptionist', 'teacher', 'student', 'parent'],
  individual: ['org_owner', 'student', 'parent'],
};

export const defaultRolesFor = (type: OrgType) => ROLES_BY_TYPE[type].map((key) => ({ key, ...ROLE_LIBRARY[key] }));

/** Group kinds from the top of the hierarchy down; the UI uses them as labels. */
export const TERMINOLOGY: Record<OrgType, string[]> = {
  school: ['Class', 'Section'],
  college: ['Department', 'Programme', 'Semester', 'Batch'],
  coaching: ['Course', 'Batch'],
  tuition: ['Course', 'Batch'],
  individual: ['Batch'],
};
