import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const rootDir = (import.meta as unknown as { dirname: string }).dirname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': `${rootDir}/src`,
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
