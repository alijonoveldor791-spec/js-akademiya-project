import './load-env.mjs';
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import {createAPI} from './api.mjs';
if(process.env.NODE_ENV==='production'&&(!process.env.ADMIN_LOGIN||!process.env.ADMIN_PASSWORD||!process.env.ADMIN_NAME||!process.env.SESSION_SECRET))throw Error('Production uchun ADMIN_LOGIN, ADMIN_PASSWORD, ADMIN_NAME va SESSION_SECRET talab qilinadi.');
const directory=path.resolve('dist'),port=Number(process.env.PORT)||3000;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const api=createAPI();
http.createServer((req,res)=>api(req,res,async()=>{
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),file=path.resolve(directory,'.'+pathname);
  if(!file.startsWith(directory+path.sep)&&file!==directory){res.writeHead(403);return res.end();}
  let target=file;try{if(!(await fsp.stat(target)).isFile())target=path.join(directory,'index.html');}catch{target=path.join(directory,'index.html');}
  const stat=await fsp.stat(target);res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Content-Length':stat.size,'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin','Permissions-Policy':'camera=(), microphone=(), geolocation=()'});
  if(req.method==='HEAD')return res.end();fs.createReadStream(target).on('error',()=>res.destroy()).pipe(res);
 }catch{if(!res.headersSent)res.writeHead(404);res.end('Not found');}
})).listen(port,'0.0.0.0',()=>console.log(`JavaScript Akademiya: http://localhost:${port}`));
