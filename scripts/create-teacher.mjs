import {initializeTeacher} from '../server/teacher-api.mjs';
const login=process.env.TEACHER_LOGIN,password=process.env.TEACHER_PASSWORD;
if(!login||!password){console.error('TEACHER_LOGIN va TEACHER_PASSWORD muhit o‘zgaruvchilarini kiriting.');process.exit(1);}
await initializeTeacher({login,password,name:process.env.TEACHER_NAME||'Eldor Alijonov'});
console.log('O‘qituvchi hisobi saqlandi.');
