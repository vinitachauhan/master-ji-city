import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The API (npm run dev or npm run demo in edusaas/) listens on 4100; the dev server forwards /v1 to it.
export default defineConfig({
  plugins: [react()],
  server: { port: 5180, proxy: { '/v1': 'http://127.0.0.1:4100', '/health': 'http://127.0.0.1:4100' } },
  preview: { port: 5180, proxy: { '/v1': 'http://127.0.0.1:4100' } },
});
