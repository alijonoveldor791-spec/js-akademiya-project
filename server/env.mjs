import fs from 'node:fs';

// Read local configuration in both Vite and the production server.
if (fs.existsSync('.env')) process.loadEnvFile('.env');
