import { defineConfig } from '@playwright/test';
import fs from 'node:fs';
const localChrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const port=Number(process.env.PLAYWRIGHT_PORT)||3000;
export default defineConfig({
 testDir:'./tests',testMatch:'**/*.spec.js',fullyParallel:false,workers:1,timeout:45000,
 use:{baseURL:`http://127.0.0.1:${port}`,headless:true,launchOptions:fs.existsSync(localChrome)?{executablePath:localChrome}:{}},
 webServer:{command:`npm run dev -- --port ${port}`,url:`http://127.0.0.1:${port}`,reuseExistingServer:true},
 reporter:'list'
});
