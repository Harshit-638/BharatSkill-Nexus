import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  root: fs.existsSync(process.cwd()) ? fs.realpathSync(process.cwd()) : undefined,
  server: {
    port: 5173,
    host: true
  }
});
