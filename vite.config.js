import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  build: { assetsDir: 'static', cssCodeSplit: false },
  ssr: { noExternal: ['framer-motion'] },
});
