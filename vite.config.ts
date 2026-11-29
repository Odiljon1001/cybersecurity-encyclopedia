/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config'; // <-- Важно: импорт из vitest, а не из vite!
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // Nisbiy yo‘l: GitHub Pages'dagi /repo-nomi/ ichida ham ishlaydi (HashRouter bilan birga)
  base: './',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    testTimeout: 15000,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
