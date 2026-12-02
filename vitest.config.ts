import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: [
      'app/*.test.mjs',
      'tests/**/*.test.ts',
      'core/**/*.test.ts',
      'stats/**/*.test.ts',
      'ia/**/*.test.ts',
      'factory/**/*.test.ts',
    ],
    exclude: ['**/node_modules/**', 'tests/e2e/**'],
    environment: 'node',
  },
});
