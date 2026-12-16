import {createTeacherAPI} from './teacher-api.mjs';
export function teacherAPIPlugin(){return {name:'academy-teacher-api',configureServer(server){server.middlewares.use(createTeacherAPI());},configurePreviewServer(server){server.middlewares.use(createTeacherAPI());}};}
