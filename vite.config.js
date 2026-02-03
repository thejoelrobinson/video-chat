import { defineConfig } from 'vite';

export default defineConfig({
  base: '/video-chat/',
  server: {
    port: 5173,
    open: false,
    https: false
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
