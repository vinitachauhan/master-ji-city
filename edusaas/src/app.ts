// HTTP API (Fastify). Tenant app routes live under /v1/t/:sub, the Super Admin console under /v1/console
// (answers only on config.consoleHost when that is set).
import Fastify, { type FastifyRequest } from 'fastify';
import { AppError, forbidden, notFound } from './lib/errors';
import type { Deps } from './services/deps';
import { requestSignupOtp, signup } from './services/signup';
import { login, myTenants, permissionsOf, sessionFromToken, tenantContext } from './services/auth';
import { createBranch, listBranches, tenantAuditLog } from './services/tenantOps';
import {
  changeState, consoleLogin, grantComplimentary, listTenants, platformAuditLog, quoteForTenant,
  requirePlatform, setCountryPrice, setSlabPrice, setTrialEnd, staffFromToken,
} from './services/console';
import { listImpersonations, pendingTenantImpersonations, pricingTables, signupOptions, tenantDetail } from './services/views';
import { changeClass, createGroup, createStudent, listGroups, listStudents, setStudentStatus, updateStudent } from './services/school/people';
import { attendanceSummary, getRoster, saveAttendance } from './services/school/attendance';
import { collectPayment, createFeeItem, dues, giveConcession, listFeeItems, receipt, refundPayment, schoolSummary, studentLedger } from './services/school/fees';
import { recordOfflinePayment } from './services/billing';
import { flagsForTenant, listFlags, setFlag } from './services/flags';
import { approveImpersonation, endImpersonation, requestImpersonation, startImpersonation, tenantDecideImpersonation } from './services/impersonation';

const bearer = (req: FastifyRequest) => {
  const h = req.headers.authorization;
  return h?.startsWith('Bearer ') ? h.slice(7) : undefined;
};

export function buildApp(deps: Deps) {
  const app = Fastify({ logger: deps.config.env === 'development', trustProxy: true, bodyLimit: 1_000_000 });

  app.setErrorHandler((err, req, reply) => {
    if (err instanceof AppError) return reply.status(err.status).send({ error: err.code, message: err.message });
    if ((err as any).validation) return reply.status(400).send({ error: 'invalid_request', message: (err as Error).message });
    if ((err as any).statusCode >= 400 && (err as any).statusCode < 500) return reply.status((err as any).statusCode).send({ error: 'invalid_request', message: (err as Error).message });
    req.log.error(err);
    return reply.status(500).send({ error: 'internal', message: 'Something went wrong' });
  });

  app.get('/health', async () => ({ ok: true }));

  // ---------- public: signup and login ----------
  app.get('/v1/signup/options', async () => signupOptions(deps));
  app.post('/v1/signup/otp', async (req) => requestSignupOtp(deps, (req.body as any)?.phone));
  app.post('/v1/signup', async (req, reply) => {
    const b = (req.body ?? {}) as any;
    const out = await signup(deps, { ...b, ip: req.ip });
    return reply.status(201).send(out);
  });
  app.post('/v1/auth/login', async (req) => login(deps, (req.body ?? {}) as any));
  app.get('/v1/me/tenants', async (req) => {
    const s = await sessionFromToken(deps, bearer(req));
    return { tenants: await myTenants(deps, s.userId) };
  });

  // ---------- tenant app ----------
  const ctxOf = async (req: FastifyRequest) => {
    const s = await sessionFromToken(deps, bearer(req));
    return tenantContext(deps, (req.params as any).sub, s);
  };
  app.get('/v1/t/:sub/me/permissions', async (req) => {
    const ctx = await ctxOf(req);
    return { tenant: { id: ctx.tenant.id, name: ctx.tenant.name, orgType: ctx.tenant.org_type, subdomain: ctx.tenant.subdomain, region: ctx.tenant.region, currency: ctx.tenant.currency }, state: ctx.access.state, plan: ctx.subscription.planId, trialEndsAt: ctx.subscription.trialEndsAt, periodEnd: ctx.subscription.periodEnd, modules: ctx.access.planModules, permissions: permissionsOf(ctx), flags: await flagsForTenant(deps, { tenantId: ctx.tenant.id, orgType: ctx.tenant.org_type }), impersonated: !!ctx.session.impersonationId };
  });
  app.get('/v1/t/:sub/branches', async (req) => ({ branches: await listBranches(deps, await ctxOf(req)) }));
  app.post('/v1/t/:sub/branches', async (req, reply) => reply.status(201).send(await createBranch(deps, await ctxOf(req), (req.body as any)?.name)));
  app.get('/v1/t/:sub/audit', async (req) => ({ entries: await tenantAuditLog(deps, await ctxOf(req)) }));
  // ---------- school modules: classes, students, attendance, fees ----------
  const P = (req: FastifyRequest) => req.params as any;
  const Q = (req: FastifyRequest) => req.query as any;
  const Bd = (req: FastifyRequest) => (req.body ?? {}) as any;
  app.get('/v1/t/:sub/summary', async (req) => schoolSummary(deps, await ctxOf(req)));
  app.get('/v1/t/:sub/classes', async (req) => ({ classes: await listGroups(deps, await ctxOf(req)) }));
  app.post('/v1/t/:sub/classes', async (req, reply) => reply.status(201).send(await createGroup(deps, await ctxOf(req), Bd(req))));
  app.get('/v1/t/:sub/students', async (req) => ({ students: await listStudents(deps, await ctxOf(req), Q(req)) }));
  app.post('/v1/t/:sub/students', async (req, reply) => reply.status(201).send(await createStudent(deps, await ctxOf(req), Bd(req))));
  app.patch('/v1/t/:sub/students/:id', async (req, reply) => { await updateStudent(deps, await ctxOf(req), P(req).id, Bd(req)); return reply.status(204).send(); });
  app.post('/v1/t/:sub/students/:id/class', async (req, reply) => { await changeClass(deps, await ctxOf(req), P(req).id, Bd(req).groupId); return reply.status(204).send(); });
  app.post('/v1/t/:sub/students/:id/status', async (req, reply) => { await setStudentStatus(deps, await ctxOf(req), P(req).id, Bd(req).status, Bd(req).reason ?? ''); return reply.status(204).send(); });
  app.get('/v1/t/:sub/attendance', async (req) => getRoster(deps, await ctxOf(req), Q(req).groupId, Q(req).day));
  app.put('/v1/t/:sub/attendance', async (req) => saveAttendance(deps, await ctxOf(req), Bd(req)));
  app.get('/v1/t/:sub/attendance/summary', async (req) => attendanceSummary(deps, await ctxOf(req), Q(req).groupId, Q(req).from, Q(req).to));
  app.get('/v1/t/:sub/fees/items', async (req) => ({ items: await listFeeItems(deps, await ctxOf(req)) }));
  app.post('/v1/t/:sub/fees/items', async (req, reply) => reply.status(201).send(await createFeeItem(deps, await ctxOf(req), Bd(req))));
  app.get('/v1/t/:sub/fees/dues', async (req) => dues(deps, await ctxOf(req), Q(req).groupId || undefined));
  app.get('/v1/t/:sub/fees/students/:id', async (req) => studentLedger(deps, await ctxOf(req), P(req).id));
  app.post('/v1/t/:sub/fees/student-fees/:id/concession', async (req, reply) => { await giveConcession(deps, await ctxOf(req), P(req).id, Bd(req)); return reply.status(204).send(); });
  app.post('/v1/t/:sub/fees/payments', async (req, reply) => reply.status(201).send(await collectPayment(deps, await ctxOf(req), Bd(req))));
  app.post('/v1/t/:sub/fees/payments/:id/refund', async (req, reply) => { await refundPayment(deps, await ctxOf(req), P(req).id, Bd(req).reason); return reply.status(204).send(); });
  app.get('/v1/t/:sub/fees/receipts/:id', async (req) => receipt(deps, await ctxOf(req), P(req).id));

  app.get('/v1/t/:sub/impersonations', async (req) => ({ requests: await pendingTenantImpersonations(deps, await ctxOf(req)) }));
  app.post('/v1/t/:sub/impersonations/:id/decision', async (req) =>
    tenantDecideImpersonation(deps, await ctxOf(req), (req.params as any).id, (req.body as any)?.approve === true));

  // ---------- Super Admin console ----------
  app.register(async (c) => {
    c.addHook('onRequest', async (req) => {
      const host = String(req.headers.host || '').split(':')[0];
      if (deps.config.consoleHost && host !== deps.config.consoleHost) throw notFound();
    });
    const staff = (req: FastifyRequest) => staffFromToken(deps, bearer(req));
    const body = (req: FastifyRequest) => (req.body ?? {}) as any;
    const params = (req: FastifyRequest) => req.params as any;

    c.post('/login', async (req) => consoleLogin(deps, body(req)));
    c.get('/me', async (req) => {
      const s = await staff(req);
      return { id: s.id, email: s.email, permissions: s.permissions };
    });
    c.get('/tenants', async (req) => ({ tenants: await listTenants(deps, await staff(req), req.query as any) }));
    c.get('/tenants/:id', async (req) => tenantDetail(deps, await staff(req), params(req).id));
    c.get('/pricing', async (req) => pricingTables(deps, await staff(req)));
    c.get('/impersonations', async (req) => ({ requests: await listImpersonations(deps, await staff(req)) }));
    c.post('/tenants/:id/trial', async (req) => setTrialEnd(deps, await staff(req), params(req).id, new Date(body(req).endsAt)));
    c.post('/tenants/:id/complimentary', async (req) => {
      const b = body(req);
      return grantComplimentary(deps, await staff(req), params(req).id, { endsAt: b.endsAt ? new Date(b.endsAt) : null, reason: b.reason });
    });
    c.post('/tenants/:id/state', async (req) => {
      const b = body(req);
      if (!['suspend', 'admin_reactivate', 'archive'].includes(b.event)) throw forbidden('invalid_event', 'Event must be suspend, admin_reactivate or archive');
      return changeState(deps, await staff(req), params(req).id, b.event, b.reason);
    });
    c.get('/tenants/:id/quote', async (req) => {
      const s = await staff(req);
      requirePlatform(s, 'billing.view');
      const q = req.query as any;
      return quoteForTenant(deps, params(req).id, { students: q.students ? Number(q.students) : undefined, cycle: q.cycle });
    });
    c.put('/pricing/slabs/:id', async (req, reply) => {
      await setSlabPrice(deps, await staff(req), Number(params(req).id), body(req));
      return reply.status(204).send();
    });
    c.put('/pricing/countries/:country/slabs/:id', async (req, reply) => {
      await setCountryPrice(deps, await staff(req), params(req).country, Number(params(req).id), body(req));
      return reply.status(204).send();
    });
    c.post('/tenants/:id/payments', async (req) => {
      const b = body(req);
      return recordOfflinePayment(deps, await staff(req), params(req).id, {
        gateway: b.method, gatewayRef: b.reference, currency: b.currency, amountMinor: b.amountMinor,
        periodStart: new Date(b.periodStart), periodEnd: new Date(b.periodEnd),
      });
    });
    c.get('/flags', async (req) => ({ flags: await listFlags(deps, await staff(req)) }));
    c.put('/flags/:key', async (req, reply) => {
      await setFlag(deps, await staff(req), params(req).key, body(req));
      return reply.status(204).send();
    });
    c.get('/audit', async (req) => ({ entries: await platformAuditLog(deps, await staff(req), req.query as any) }));
    c.post('/impersonations', async (req, reply) => reply.status(201).send(await requestImpersonation(deps, await staff(req), body(req))));
    c.post('/impersonations/:id/approve', async (req) => approveImpersonation(deps, await staff(req), params(req).id));
    c.post('/impersonations/:id/start', async (req) => startImpersonation(deps, await staff(req), params(req).id));
    c.post('/impersonations/:id/end', async (req) => endImpersonation(deps, await staff(req), params(req).id));
  }, { prefix: '/v1/console' });

  return app;
}
