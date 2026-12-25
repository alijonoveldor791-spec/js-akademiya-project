import { defineConfig } from 'vite';
import {apiPlugin} from './server/vite-plugin.mjs';

export default defineConfig({
  plugins:[apiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 54149,
    open: '/',
    strictPort: true,
    allowedHosts: true,
    fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/.local/**']},
  },
});
