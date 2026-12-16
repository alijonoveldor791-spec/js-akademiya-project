import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {loadLocalEnv} from '../server/load-env.mjs';

test('Vite env reload replaces a previously loaded model; normal startup preserves external environment',async t=>{
 const directory=await mkdtemp(path.join(os.tmpdir(),'academy-env-reload-'));
 const file=path.join(directory,'.env'),name='ACADEMY_ENV_RELOAD_TEST';
 const previous=process.env[name];
 t.after(async()=>{if(previous===undefined)delete process.env[name];else process.env[name]=previous;await rm(directory,{recursive:true,force:true});});
 process.env[name]='old-model';await writeFile(file,`${name}=new-model\n`);
 loadLocalEnv({file});assert.equal(process.env[name],'old-model');
 loadLocalEnv({file,override:true});assert.equal(process.env[name],'new-model');
 await writeFile(file,`${name}=latest-model\n`);loadLocalEnv({file,override:true});assert.equal(process.env[name],'latest-model');
});
