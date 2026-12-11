import './env';
import { buildApp } from './app';
import { buildDeps } from './config';

const deps = buildDeps();
const app = buildApp(deps);
const port = Number(process.env.PORT || 4100);

app.listen({ port, host: '0.0.0.0' }).then(() => console.log(`EduSaaS API on http://localhost:${port}`));

for (const sig of ['SIGINT', 'SIGTERM'] as const) {
  process.on(sig, async () => {
    await app.close();
    await deps.control.close();
    for (const db of Object.values(deps.regions)) await db.close();
    process.exit(0);
  });
}
