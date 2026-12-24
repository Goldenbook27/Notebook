import { defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }
import { bindings } from 'cf/config'
export default defineConfig({
  worker: {
    name: 'backend',
    compatibilityDate: '2026-12-08',
    entrypoint,
    env: {
      // Declare bindings here with `import { bindings, defineConfig } from 'cf/config'`.
      // No options are needed for local development:
      // MY_KV: bindings.kv(),
      // MY_DB: bindings.d1(),
      // MY_BUCKET: bindings.r2(),
      // MY_VAR: bindings.text('my-variable'),
      DATABASE_URL: bindings.secret(),
      JWT_SECRET: bindings.secret()
    }
  }
})
