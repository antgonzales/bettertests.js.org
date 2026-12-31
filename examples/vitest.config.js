import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Pin the tsconfig. Vite otherwise walks up and parses the repo root
  // tsconfig.json too, which extends an Astro preset this package does not install.
  tsconfig: './tsconfig.json',
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.js'],
    include: ['rules/**/*.test.jsx', 'eval/**/*.test.mjs'],
    environmentMatchGlobs: [['eval/**', 'node']],
    restoreMocks: true,
  },
});
