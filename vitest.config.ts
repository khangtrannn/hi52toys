import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const appRoot = fileURLToPath(new URL('./projects/storefront/src/app', import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@app': appRoot,
      '@core': `${appRoot}/core`,
      '@layout': `${appRoot}/layout`,
      '@ui': `${appRoot}/ui`,
      '@feature': `${appRoot}/feature`,
      '@pattern': `${appRoot}/pattern`,
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['projects/**/*.spec.ts'],
    setupFiles: ['projects/storefront/src/test-setup.ts'],
  },
});
