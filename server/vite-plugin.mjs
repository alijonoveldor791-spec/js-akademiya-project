import {createAPI} from './api.mjs';
export function apiPlugin(){return {name:'academy-api',configureServer(server){server.middlewares.use(createAPI());},configurePreviewServer(server){server.middlewares.use(createAPI());}};}
