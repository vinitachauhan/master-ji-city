import type { Db, Queryable } from '../db/db';
import { AppError } from '../lib/errors';

export type Config = {
  env: 'development' | 'test' | 'production';
  tokenSecret: string;         // tenant app sessions
  consoleTokenSecret: string;  // platform console sessions (separate secret and audience)
  consoleHost?: string;        // when set, console routes answer only on this host (e.g. admin.example.com)
  sessionHours: number;
};

/** Sends one-time codes. Stage A ships a console sender; the DLT-registered SMS gateway plugs in here (review F7). */
export interface OtpSender {
  send(phone: string, code: string, purpose: string): Promise<void>;
}

export type Deps = {
  control: Db;
  regions: Record<string, Db>; // data plane per region: { in: Db, us: Db }
  config: Config;
  otp: OtpSender;
  now: () => Date;
};

export function regionDb(deps: Deps, region: string): Db {
  const db = deps.regions[region];
  if (!db) throw new AppError(500, 'region_unavailable', `No database configured for region "${region}"`);
  return db;
}

export async function getSetting<T>(q: Queryable, key: string, fallback: T): Promise<T> {
  const r = await q.query<{ value: T }>('SELECT value FROM platform_setting WHERE key = $1', [key]);
  return r.rows[0] ? r.rows[0].value : fallback;
}
