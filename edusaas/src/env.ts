// Loads edusaas/.env when it exists (Node 20.12+). Real deployments set variables in the host instead.
import { existsSync } from 'node:fs';

if (existsSync('.env') && typeof (process as any).loadEnvFile === 'function') (process as any).loadEnvFile('.env');
