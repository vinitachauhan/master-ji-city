// A small database interface so the same code runs on PostgreSQL (pg, production and Docker)
// and on PGlite (in-process PostgreSQL used by the test suite).
import pg from 'pg';

export interface Queryable {
  query<T = Record<string, any>>(sql: string, params?: unknown[]): Promise<{ rows: T[] }>;
  /** Runs one or more statements without parameters (migrations, SET LOCAL). */
  exec(sql: string): Promise<void>;
}

export interface Db extends Queryable {
  transaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T>;
  close(): Promise<void>;
}

export function pgDb(connectionString: string): Db {
  const pool = new pg.Pool({ connectionString, max: 10 });
  const wrap = (c: pg.Pool | pg.PoolClient): Queryable => ({
    query: async (sql, params) => {
      const r = await c.query(sql, params as any[]);
      return { rows: r.rows };
    },
    exec: async (sql) => {
      await c.query(sql);
    },
  });
  return {
    ...wrap(pool),
    async transaction(fn) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const out = await fn(wrap(client));
        await client.query('COMMIT');
        return out;
      } catch (e) {
        await client.query('ROLLBACK');
        throw e;
      } finally {
        client.release();
      }
    },
    close: () => pool.end(),
  };
}

/** PGlite adapter. `instance` is a PGlite object (typed loosely so production code does not import PGlite). */
export function pgliteDb(instance: any): Db {
  const wrap = (c: any): Queryable => ({
    query: async (sql, params) => {
      const r = await c.query(sql, params ?? []);
      return { rows: r.rows };
    },
    exec: async (sql) => {
      await c.exec(sql);
    },
  });
  return {
    ...wrap(instance),
    transaction: (fn) => instance.transaction((tx: any) => fn(wrap(tx))),
    close: () => instance.close(),
  };
}

/** Runs `fn` inside a savepoint so an expected failure does not abort the surrounding transaction. */
export async function trySavepoint<T>(tx: Queryable, fn: () => Promise<T>): Promise<{ ok: true; value: T } | { ok: false; error: Error }> {
  await tx.exec('SAVEPOINT sp');
  try {
    const value = await fn();
    await tx.exec('RELEASE SAVEPOINT sp');
    return { ok: true, value };
  } catch (error) {
    await tx.exec('ROLLBACK TO SAVEPOINT sp');
    return { ok: false, error: error as Error };
  }
}
