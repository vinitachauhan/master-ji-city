// Small fetch wrapper. Tenant sessions live in localStorage; a support ("log in as") session lives in
// sessionStorage for that tab only and takes priority; console sessions are kept separately.
export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

const KEYS = { tenant: 'edusaas.token', imp: 'edusaas.imp', console: 'edusaas.console' } as const;

export const session = {
  tenantToken: () => sessionStorage.getItem(KEYS.imp) || localStorage.getItem(KEYS.tenant),
  setTenant: (t: string | null) => (t ? localStorage.setItem(KEYS.tenant, t) : localStorage.removeItem(KEYS.tenant)),
  impersonation: () => {
    const raw = sessionStorage.getItem(`${KEYS.imp}.meta`);
    return raw ? (JSON.parse(raw) as { id: string; subdomain: string; expiresAt: string }) : null;
  },
  setImpersonation: (token: string | null, meta?: { id: string; subdomain: string; expiresAt: string }) => {
    if (token && meta) {
      sessionStorage.setItem(KEYS.imp, token);
      sessionStorage.setItem(`${KEYS.imp}.meta`, JSON.stringify(meta));
    } else {
      sessionStorage.removeItem(KEYS.imp);
      sessionStorage.removeItem(`${KEYS.imp}.meta`);
    }
  },
  consoleToken: () => localStorage.getItem(KEYS.console),
  setConsole: (t: string | null) => (t ? localStorage.setItem(KEYS.console, t) : localStorage.removeItem(KEYS.console)),
};

async function request<T>(method: string, path: string, token: string | null, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method,
    headers: { ...(body !== undefined ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.error ?? 'error', data.message ?? `Request failed (${res.status})`);
  return data as T;
}

/** Public and tenant-app calls. */
export const api = {
  get: <T>(path: string) => request<T>('GET', path, session.tenantToken()),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, session.tenantToken(), body ?? {}),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, session.tenantToken(), body ?? {}),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, session.tenantToken(), body ?? {}),
};

/** Super Admin console calls. */
export const consoleApi = {
  get: <T>(path: string) => request<T>('GET', `/v1/console${path}`, session.consoleToken()),
  post: <T>(path: string, body?: unknown) => request<T>('POST', `/v1/console${path}`, session.consoleToken(), body ?? {}),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', `/v1/console${path}`, session.consoleToken(), body ?? {}),
};

// ---------- formatting ----------
export const money = (minor: number | string | null | undefined, currency: string) =>
  minor === null || minor === undefined ? '—' : new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency }).format(Number(minor) / 100);

export const date = (d: string | null | undefined) => (d ? new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
export const dateTime = (d: string | null | undefined) => (d ? new Date(d).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—');
export const daysLeft = (d: string | null | undefined) => (d ? Math.ceil((new Date(d).getTime() - Date.now()) / 86_400_000) : null);
