import { defineConfig } from 'vite';
import { apiPlugin } from './server/vite-plugin.mjs';

export default defineConfig({
  plugins: [apiPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    open: '/',
    allowedHosts: true,
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.local/**'] },
  },
});
