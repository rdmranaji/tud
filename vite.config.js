import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// BASE lets the same site run under a sub-path, e.g. GitHub Pages at /tud/ (pages.yml sets BASE=/tud/).
export default defineConfig({
  base: process.env.BASE || '/',
  plugins: [react()],
  build: { assetsDir: 'static', cssCodeSplit: false },
  ssr: { noExternal: ['framer-motion'] },
});
