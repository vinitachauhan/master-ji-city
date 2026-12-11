// npm run jobs  - the nightly run: active-student metering, then trial / complimentary / grace / suspension rules.
// Schedule it once a day (cron, Cloud Scheduler). Running it twice on the same day is safe.
// Exchange rates: plug a real source into refreshRates() once a converted currency is enabled.
import './env';
import { buildDeps } from './config';
import { runMetering, runSubscriptionClock } from './services/jobs';

const deps = buildDeps();
try {
  const counts = await runMetering(deps);
  console.log(`metering: ${Object.keys(counts).length} tenants counted`);
  const changed = await runSubscriptionClock(deps);
  for (const c of changed) console.log(`subscription ${c.tenantId}: ${c.from} -> ${c.to}`);
  console.log(`subscription clock: ${changed.length} changes`);
} finally {
  await deps.control.close();
  for (const db of Object.values(deps.regions)) await db.close();
}
