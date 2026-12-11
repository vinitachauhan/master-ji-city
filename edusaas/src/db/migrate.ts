// Versioned, reversible migrations: db/<kind>/NNNN_name.up.sql and NNNN_name.down.sql.
// Each migration runs in its own transaction and is recorded in schema_migration.
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Db } from './db';

export type MigrationKind = 'control' | 'regional';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'db');

function list(kind: MigrationKind) {
  const dir = join(ROOT, kind);
  const ups = readdirSync(dir).filter((f) => f.endsWith('.up.sql')).sort();
  return ups.map((f) => {
    const version = f.replace('.up.sql', '');
    return { version, up: join(dir, f), down: join(dir, `${version}.down.sql`) };
  });
}

async function ensureTable(db: Db) {
  await db.exec(`CREATE TABLE IF NOT EXISTS schema_migration (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
}

export async function migrateUp(db: Db, kind: MigrationKind): Promise<string[]> {
  await ensureTable(db);
  const done = new Set((await db.query<{ version: string }>('SELECT version FROM schema_migration')).rows.map((r) => r.version));
  const applied: string[] = [];
  for (const m of list(kind)) {
    if (done.has(m.version)) continue;
    const sql = readFileSync(m.up, 'utf8');
    await db.transaction(async (tx) => {
      await tx.exec(sql);
      await tx.query('INSERT INTO schema_migration (version) VALUES ($1)', [m.version]);
    });
    applied.push(m.version);
  }
  return applied;
}

/** Rolls back the last `steps` applied migrations. */
export async function migrateDown(db: Db, kind: MigrationKind, steps = 1): Promise<string[]> {
  await ensureTable(db);
  const applied = (await db.query<{ version: string }>('SELECT version FROM schema_migration ORDER BY version DESC')).rows.map((r) => r.version);
  const byVersion = new Map(list(kind).map((m) => [m.version, m]));
  const rolled: string[] = [];
  for (const version of applied.slice(0, steps)) {
    const m = byVersion.get(version);
    if (!m) throw new Error(`No migration files for applied version ${version}`);
    const sql = readFileSync(m.down, 'utf8');
    await db.transaction(async (tx) => {
      await tx.exec(sql);
      await tx.query('DELETE FROM schema_migration WHERE version = $1', [version]);
    });
    rolled.push(version);
  }
  return rolled;
}
