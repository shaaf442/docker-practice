import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // @ts-ignore - Tells strict Docker TypeScript to ignore the unknown test property
  test: {
    environment: 'jsdom',
    globals: true,
  }
});