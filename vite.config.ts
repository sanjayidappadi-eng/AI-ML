import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = (import.meta as unknown as { dirname: string }).dirname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': `${rootDir}/src`,
    },
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-motion': ['framer-motion', 'gsap'],
          'vendor-charts': ['recharts'],
        },
      },
    },
  },
});
