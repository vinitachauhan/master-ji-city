import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import { pgliteDb, trySavepoint, type Db } from '../src/db/db';
import { migrateDown, migrateUp } from '../src/db/migrate';
import { withTenant } from '../src/db/tenant';
import { freshDb } from './helpers';

const A = '11111111-1111-4111-8111-111111111111';
const B = '22222222-2222-4222-8222-222222222222';

describe('tenant isolation (row-level security)', () => {
  let db: Db;
  beforeAll(async () => {
    db = await freshDb('regional');
    await withTenant(db, A, (tx) => tx.query(`INSERT INTO branch (name) VALUES ('A main')`));
    await withTenant(db, B, (tx) => tx.query(`INSERT INTO branch (name) VALUES ('B main')`));
  });
  afterAll(() => db.close());

  it('a tenant sees only its own rows', async () => {
    const rows = await withTenant(db, A, async (tx) => (await tx.query<{ name: string; tenant_id: string }>('SELECT name, tenant_id FROM branch')).rows);
    expect(rows).toEqual([{ name: 'A main', tenant_id: A }]);
  });

  it('cannot write rows for another tenant, or change or delete them', async () => {
    await withTenant(db, A, async (tx) => {
      const ins = await trySavepoint(tx, () => tx.query(`INSERT INTO branch (tenant_id, name) VALUES ($1, 'sneaky')`, [B]));
      expect(ins.ok).toBe(false);
      const upd = await tx.query(`UPDATE branch SET name = 'hacked' WHERE tenant_id = $1 RETURNING id`, [B]);
      expect(upd.rows).toHaveLength(0);
      const del = await tx.query(`DELETE FROM branch WHERE tenant_id = $1 RETURNING id`, [B]);
      expect(del.rows).toHaveLength(0);
    });
    const bRows = await withTenant(db, B, async (tx) => (await tx.query('SELECT name FROM branch')).rows);
    expect(bRows).toEqual([{ name: 'B main' }]);
  });

  it('sees nothing when no tenant is set', async () => {
    const rows = await db.transaction(async (tx) => {
      await tx.exec('SET LOCAL ROLE app_tenant');
      return (await tx.query('SELECT * FROM branch')).rows;
    });
    expect(rows).toHaveLength(0);
  });

  it('rejects a tenant id that is not a UUID', async () => {
    await expect(withTenant(db, "x' OR 1=1 --", async () => 1)).rejects.toThrow(/UUID/);
  });

  it('keeps the tenant audit log append-only', async () => {
    await withTenant(db, A, async (tx) => {
      await tx.query(`INSERT INTO tenant_audit_log (actor_kind, action) VALUES ('system', 'test')`);
      const upd = await trySavepoint(tx, () => tx.query(`UPDATE tenant_audit_log SET action = 'changed'`));
      expect(upd.ok).toBe(false);
      const del = await trySavepoint(tx, () => tx.query('DELETE FROM tenant_audit_log'));
      expect(del.ok).toBe(false);
    });
  });
});

describe('migrations', () => {
  for (const kind of ['control', 'regional'] as const) {
    it(`${kind}: up, down to empty, and up again`, async () => {
      const db = pgliteDb(await PGlite.create());
      const first = await migrateUp(db, kind);
      expect(first.length).toBeGreaterThan(0);
      expect(await migrateUp(db, kind)).toEqual([]);
      expect(await migrateDown(db, kind, first.length)).toEqual([...first].reverse());
      const tables = await db.query<{ n: number }>(`SELECT count(*)::int AS n FROM pg_tables WHERE schemaname = 'public' AND tablename <> 'schema_migration'`);
      expect(tables.rows[0].n).toBe(0);
      expect(await migrateUp(db, kind)).toEqual(first);
      await db.close();
    });
  }

  it('control: platform audit log is append-only', async () => {
    const db = await freshDb('control');
    await db.query(`INSERT INTO platform_audit_log (actor_kind, action) VALUES ('system', 'x')`);
    await expect(db.query('DELETE FROM platform_audit_log')).rejects.toThrow(/append-only/);
    await db.close();
  });
});
