// Reads settings from environment variables (see env.example). Secrets are never logged.
import { pgDb, type Db } from './db/db';
import type { Config, Deps, OtpSender } from './services/deps';

function need(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable ${name} (see env.example)`);
  return v;
}

export function loadConfig(): Config {
  const env = (process.env.NODE_ENV as Config['env']) || 'development';
  const tokenSecret = need('EDUSAAS_TOKEN_SECRET');
  const consoleTokenSecret = need('EDUSAAS_CONSOLE_TOKEN_SECRET');
  if (tokenSecret === consoleTokenSecret) throw new Error('EDUSAAS_TOKEN_SECRET and EDUSAAS_CONSOLE_TOKEN_SECRET must differ');
  if (env === 'production' && (tokenSecret.length < 32 || consoleTokenSecret.length < 32)) throw new Error('Token secrets must be at least 32 characters in production');
  return { env, tokenSecret, consoleTokenSecret, consoleHost: process.env.EDUSAAS_CONSOLE_HOST || undefined, sessionHours: Number(process.env.EDUSAAS_SESSION_HOURS || 12) };
}

/** Region databases come from DATABASE_URL_<REGION>, e.g. DATABASE_URL_IN, DATABASE_URL_US. */
export function regionUrls(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(process.env)) {
    const m = /^DATABASE_URL_([A-Z]{2})$/.exec(k);
    if (m && v) out[m[1].toLowerCase()] = v;
  }
  return out;
}

/** Development OTP sender: prints the code. Production plugs in a DLT-registered SMS / WhatsApp gateway. */
export const consoleOtpSender: OtpSender = {
  async send(phone, code, purpose) {
    if (process.env.NODE_ENV === 'production') throw new Error('No SMS gateway configured');
    console.log(`[otp] ${purpose} code for ${phone.slice(0, 4)}******: ${code}`);
  },
};

export function buildDeps(): Deps {
  const control: Db = pgDb(need('DATABASE_URL_CONTROL'));
  const regions = Object.fromEntries(Object.entries(regionUrls()).map(([r, url]) => [r, pgDb(url)]));
  if (!Object.keys(regions).length) throw new Error('Set at least one DATABASE_URL_<REGION> (e.g. DATABASE_URL_IN)');
  return { control, regions, config: loadConfig(), otp: consoleOtpSender, now: () => new Date() };
}
