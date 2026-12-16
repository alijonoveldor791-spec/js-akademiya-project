import {existsSync,readFileSync} from 'node:fs';
import {parseEnv} from 'node:util';

export function loadLocalEnv({file='.env',override=false}={}){
 if(!existsSync(file))return;
 for(const [name,value] of Object.entries(parseEnv(readFileSync(file,'utf8')))){
  if(override||process.env[name]===undefined)process.env[name]=value;
 }
}
loadLocalEnv();
