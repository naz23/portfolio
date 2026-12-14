import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const buildDate = new Date().toISOString().slice(0, 10);

export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  ssr: {
    noExternal: ['react-icons'],
  },
});
