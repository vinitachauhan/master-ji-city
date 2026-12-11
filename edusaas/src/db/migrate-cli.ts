// npm run migrate            -> apply new migrations to control and every region
// npm run migrate -- down 1  -> roll back the last migration (asks nothing; use with care)
import '../env';
import { pgDb } from './db';
import { migrateDown, migrateUp } from './migrate';
import { regionUrls } from '../config';

const [cmd = 'up', stepsArg = '1'] = process.argv.slice(2);
const targets: { name: string; url: string; kind: 'control' | 'regional' }[] = [
  { name: 'control', url: process.env.DATABASE_URL_CONTROL || '', kind: 'control' },
  ...Object.entries(regionUrls()).map(([r, url]) => ({ name: `region ${r}`, url, kind: 'regional' as const })),
];

for (const t of targets) {
  if (!t.url) throw new Error(`No database URL for ${t.name}`);
  const db = pgDb(t.url);
  try {
    const done = cmd === 'down' ? await migrateDown(db, t.kind, Number(stepsArg)) : await migrateUp(db, t.kind);
    console.log(`${t.name}: ${cmd} ${done.length ? done.join(', ') : '(nothing to do)'}`);
  } finally {
    await db.close();
  }
}
