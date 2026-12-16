import {loadLocalEnv} from './load-env.mjs';
import {createAPI} from './api.mjs';
export function apiPlugin(){
 const configure=server=>{loadLocalEnv({override:true});server.middlewares.use(createAPI());};
 return {name:'academy-api',configureServer:configure,configurePreviewServer:configure};
}
