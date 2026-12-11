// Every tenant query runs inside withTenant(): the transaction switches to the app_tenant role
// and stamps app.tenant_id, so PostgreSQL row-level security filters every table to that tenant.
// This is the database half of tenant isolation; the app-layer checks are in services/access.ts.
import type { Db, Queryable } from './db';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function withTenant<T>(db: Db, tenantId: string, fn: (tx: Queryable) => Promise<T>): Promise<T> {
  if (!UUID.test(tenantId)) throw new Error('withTenant: tenantId must be a UUID');
  return db.transaction(async (tx) => {
    await tx.exec('SET LOCAL ROLE app_tenant');
    await tx.query(`SELECT set_config('app.tenant_id', $1, true)`, [tenantId]);
    return fn(tx);
  });
}
