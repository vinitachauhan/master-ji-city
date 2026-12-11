# EduSaaS — Stage A backend (foundation)

The multi-tenant core from the requirements draft v0.1. It uses the resolutions from the review (F1–F13); each one is a setting the Super Admin can change.

## What is here

| Area | Where |
|---|---|
| Control plane DB (global): plans, slabs, country pricing, tenants, subscriptions, logins, staff, impersonation, platform audit | `db/control/` |
| Regional data plane (one DB per region: `in`, `us`): every table has `tenant_id` and row-level security | `db/regional/` |
| Tenant isolation: `withTenant()` → `SET LOCAL ROLE app_tenant` + `app.tenant_id` | `src/db/tenant.ts` |
| Flow 1 signup → trial (owner phone OTP, per-IP limit, default plan by org type) | `src/services/signup.ts` |
| One login across tenants and the tenant switcher | `src/services/auth.ts` |
| Flow 3 authorisation: plan → role → scope | `src/domain/authorize.ts` |
| Subscription lifecycle (trial, complimentary, active, past due, read-only, suspended …) | `src/domain/subscription.ts` |
| Pricing: per-student slabs in USD, fixed INR price book with GST (F4), billing on the average of nightly counts (F2) | `src/domain/pricing.ts`, `src/services/jobs.ts` |
| Super Admin console: mandatory MFA (TOTP), tenants, trials, complimentary access, suspend/reactivate, prices, quotes, audit | `src/services/console.ts` |
| Support "log in as": ticket + reason + time box, a second staff member approves, the tenant approves when required (F9), shown in the tenant audit log | `src/services/impersonation.ts` |
| Payments (gateway webhooks call `recordPayment`; offline payments from the console). Dunning: past due → grace days → read-only → suspended after 60 days; paying restores access | `src/services/billing.ts`, `src/services/jobs.ts` |
| Exchange rates for converted currencies (pluggable source, bad values skipped) | `refreshRates` in `src/services/billing.ts` |
| Feature flags: named tenants, plan, org type, stable % rollout | `src/domain/flags.ts`, `src/services/flags.ts` |
| Nightly run: metering + subscription clock (`npm run jobs`) | `src/jobs-cli.ts` |
| **Students and classes**: admission (unique admission no., guardian), class changes, leaving and restoring, plan student limit | `src/services/school/people.ts` |
| **Attendance**: daily register per class; teachers mark only their classes; past days locked (`attendance.edit_locked`, audited with before/after); summary with % | `src/services/school/attendance.ts` |
| **Fees**: fee items per class or for everyone; late joiners charged fees not yet due; concessions; collection with numbered receipts; refunds; dues and overdue | `src/services/school/fees.ts` |
| HTTP API (Fastify) | `src/app.ts` |

## Try it without Docker (demo mode)

```bash
cd edusaas && npm install && npm run demo        # API on :4100, PGlite data in edusaas/.demo-data
cd edusaas/web && npm install && npm run dev     # open http://localhost:5180 (second terminal)
```

The demo comes with:

- a seeded Super Admin, `admin@demo.local` / `demo-admin-password`;
- a Support Lead, `lead@demo.local` / `demo-lead-password`;
- a school, `owner@demo.local` / `demo-owner-password`, with organisation `sunrise`: 3 classes, 36 students with guardians, two fees, some payments, yesterday's attendance, and prices.

Outside production, the console login screen shows the authenticator code and the signup screen shows the OTP. To start fresh, delete `.demo-data`.

## Frontend (`web/`)

React 18 + Vite + Tailwind, one app with three parts:

| Part | Pages |
|---|---|
| Public | `/` · `/signup` (details → OTP → ready) · `/login` · `/orgs` (tenant switcher) |
| Tenant app | `/t/:sub`: overview (today's numbers, plan, permissions), **students** (classes, admit, change class, left school), **attendance** (register with P/A/L/Leave, locked days, summary), **fees** (dues and collection, fee items, student ledger with concessions and refunds, printable receipt), branches, audit log, support-access approvals. It also shows trial, read-only, past-due and support-session banners. Menus follow the user's permissions. |
| Super Admin console | `/console`: MFA login and enrolment, tenants, tenant detail (trial, complimentary access, suspend / reactivate / archive, offline payment, quote, request support access), support access (approve / start / end), plans & pricing (USD slabs, INR price book), feature flags, audit log |

In production the tenant app is served on `<subdomain>.edusaas.app` and the console on its own host (`EDUSAAS_CONSOLE_HOST`). Locally, both run on the one dev server, which forwards `/v1` to the API.

## Run locally

Requires Node 20.12+ and Docker Desktop.

```bash
cd edusaas
npm install
docker compose up -d          # Postgres 16 on port 5433 with edusaas_control, edusaas_in, edusaas_us
cp env.example .env           # then fill in the two token secrets and the Super Admin login
npm run migrate               # control + every DATABASE_URL_<REGION>
npm run seed                  # first Super Admin (MFA is set up at first console login)
npm run dev                   # http://localhost:4100
npm run jobs                  # the nightly run (schedule it once a day)
```

The database login used by the app may own the tables. Tenant queries always switch to the `app_tenant` role, so row-level security applies to them even under a superuser login. In production, still use a non-superuser login.

## Tests

```bash
npm run typecheck
npm test
```

The tests do not need Docker. They run the real migrations on PGlite, which is PostgreSQL compiled to WebAssembly, using three databases: control, India and US. They cover:

- cross-tenant reads and writes blocked by row-level security;
- migrations up, down and up again;
- the signup flow;
- the tenant switcher across regions;
- OTP and per-IP limits;
- console MFA;
- staff permissions;
- trial expiry → read-only;
- suspend and reactivate;
- complimentary access;
- INR and USD quotes;
- metering;
- the impersonation approval chain;
- payments and dunning;
- exchange rates;
- feature flags.

## API (Stage A)

```
GET  /health
POST /v1/signup/otp                    { phone }
POST /v1/signup                        { orgName, orgType, country, subdomain, owner{name,email?,phone,password}, otp{challengeId,code} }
POST /v1/auth/login                    { login, password }               -> { token }
GET  /v1/me/tenants                                                      (tenant switcher)
GET  /v1/t/:sub/me/permissions
GET  /v1/t/:sub/branches     POST /v1/t/:sub/branches { name }
GET  /v1/t/:sub/audit
POST /v1/t/:sub/impersonations/:id/decision { approve }

POST /v1/console/login                 { email, password, code? }
GET  /v1/console/me | /tenants?q=&state= | /audit?tenantId=
POST /v1/console/tenants/:id/trial | /complimentary | /state
GET  /v1/console/tenants/:id/quote?students=&cycle=
PUT  /v1/console/pricing/slabs/:id | /pricing/countries/:country/slabs/:id
POST /v1/console/tenants/:id/payments  { method, reference, currency, amountMinor, periodStart, periodEnd }
GET  /v1/console/flags       PUT /v1/console/flags/:key { enabled, plans, orgTypes, tenants, percent }
POST /v1/console/impersonations  and  /:id/approve | /:id/start | /:id/end
```

## Not in this step (rest of Stage A)

- Staff management in the tenant app (invite staff, give roles and scopes): roles and scopes are enforced today, but staff are added from the database.
- Further modules: timetable, notices, marks and results, and the rest (later stages).
- Online fee payment for parents and SMS/WhatsApp due reminders.
- Payment gateway adapters: Razorpay or Cashfree for INR, Stripe for USD. Checkout, webhooks that call `recordPayment` / `recordRenewalFailed`, the retry schedule, and invoices with GST.
- A DLT-registered SMS / WhatsApp OTP sender. Development prints codes to the console.
- Hosting the nightly `npm run jobs` on a scheduler, and choosing the exchange-rate source.
- Support ticketing, CI/CD and environments.
