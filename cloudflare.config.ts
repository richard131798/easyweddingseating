import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'YOUR_CLOUDFLARE_ACCOUNT_ID',
  worker: {
    name: 'easyweddingseating',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-11-30',
    domains: ['easyweddingseating.com', 'www.easyweddingseating.com'],
    assets: {
      runWorkerFirst: true,
      notFoundHandling: '404-page',
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: '40998cac-6bd4-4b6e-83cf-e827104407ba',
        name: 'easyweddingseating-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      CREEM_WEBHOOK_SECRET: bindings.secret(),
    },
  },
});
