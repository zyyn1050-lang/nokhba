import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Keep the development server bound to the local machine only.
    host: '127.0.0.1'
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
