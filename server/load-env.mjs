import {existsSync} from 'node:fs';

const envFile='.env';
if(existsSync(envFile)&&typeof process.loadEnvFile==='function')process.loadEnvFile(envFile);
