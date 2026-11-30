import path from 'node:path';
import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import { compile } from '@inlang/paraglide-js';
import { defineConfig } from 'vitest/config';

// Test dependencies reuse packages/jobs; this test worker has no production bindings.
export default defineConfig(async () => {
  const site = path.join(import.meta.dirname, '..');
  // Page tests load every message of both locales. Compiled the way the dev server compiles them, one module per
  // locale, that is more code than the test worker can start with, so tests get their own per-message build.
  // src/paraglide is left alone: the dev server and typecheck own it.
  const paraglideTest = path.join(site, 'node_modules/.paraglide-test');
  await compile({
    project: path.join(site, 'project.inlang'),
    outdir: paraglideTest,
    strategy: ['cookie', 'baseLocale'],
  });
  return {
    root: import.meta.dirname,
    resolve: {
      alias: [
        { find: /^~\/paraglide\//, replacement: `${paraglideTest}/` },
        { find: '~', replacement: path.join(site, 'src') },
      ],
    },
    plugins: [
      cloudflareTest({
        wrangler: { configPath: path.join(import.meta.dirname, 'wrangler.test.jsonc') },
        miniflare: {
          bindings: {
            TEST_MIGRATIONS: await readD1Migrations(path.join(import.meta.dirname, '../migrations')),
          },
        },
      }),
    ],
    test: { include: ['./*.test.ts'], setupFiles: ['./apply-migrations.ts'] },
  };
});
