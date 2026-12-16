import { defineConfig } from 'vite';
import {teacherAPIPlugin} from './server/vite-plugin.mjs';

export default defineConfig({
  plugins:[teacherAPIPlugin()],
  server: {
    host: '127.0.0.1',
    port: 54149,
    allowedHosts: true,
    fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/.local/**']},
  },
});
