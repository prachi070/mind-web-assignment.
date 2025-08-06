import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  base:'/mind-web-assignment.',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
