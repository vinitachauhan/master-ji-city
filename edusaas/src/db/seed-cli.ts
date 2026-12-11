// Creates the first Super Admin from EDUSAAS_SUPER_ADMIN_EMAIL / EDUSAAS_SUPER_ADMIN_PASSWORD.
// MFA is enrolled at the first console login (the login answer carries the authenticator secret).
import '../env';
import { pgDb } from './db';
import { createPlatformUser } from '../services/console';
import { consoleOtpSender, loadConfig } from '../config';

const email = process.env.EDUSAAS_SUPER_ADMIN_EMAIL;
const password = process.env.EDUSAAS_SUPER_ADMIN_PASSWORD;
if (!email || !password) throw new Error('Set EDUSAAS_SUPER_ADMIN_EMAIL and EDUSAAS_SUPER_ADMIN_PASSWORD');

const control = pgDb(process.env.DATABASE_URL_CONTROL || '');
try {
  const exists = await control.query('SELECT 1 FROM platform_user WHERE email = $1', [email.toLowerCase()]);
  if (exists.rows.length) {
    console.log('Super Admin already exists - nothing changed.');
  } else {
    await createPlatformUser({ control, regions: {}, config: loadConfig(), otp: consoleOtpSender, now: () => new Date() },
      { email, name: 'Super Admin', password, roles: ['super_admin'] }, null);
    console.log('Super Admin created. Log in to the console to set up the authenticator app.');
  }
} finally {
  await control.close();
}
