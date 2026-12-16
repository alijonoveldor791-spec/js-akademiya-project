import { defineConfig } from 'vite';
import {apiPlugin} from './server/vite-plugin.mjs';

export default defineConfig({
  plugins:[apiPlugin()],
  server: {
    host: '127.0.0.1',
    port: 54149,
    strictPort: true,
    allowedHosts: true,
    fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/.local/**']},
  },
});
