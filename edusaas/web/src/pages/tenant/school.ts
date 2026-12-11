// Shared types and helpers for the school pages.
import { api } from '../../api';

export type ClassRow = { id: string; name: string; kind: string; branch_id: string; branch_name: string; parent_id: string | null; students: number };
export const loadClasses = (sub: string) => api.get<{ classes: ClassRow[] }>(`/v1/t/${sub}/classes`).then((r) => r.classes);

/** Major units typed by a person (e.g. 1250.50) to minor units (125050). */
export const toMinor = (v: string) => Math.round(Number(v) * 100);
export const todayLocal = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

export const METHOD_LABEL: Record<string, string> = { cash: 'Cash', upi: 'UPI', card: 'Card', bank_transfer: 'Bank transfer', cheque: 'Cheque', other: 'Other' };
