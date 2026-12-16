let teacher=null,sessionRevision=0,sessionLoaded=false;
const update=session=>{sessionRevision++;sessionLoaded=true;teacher=session.authenticated?session.profile:null;window.dispatchEvent(new CustomEvent('akademiya:teacher-session'));return teacher;};
async function api(url,options){
 let response;try{response=await fetch(url,{credentials:'same-origin',...options});}catch{throw Error('Server bilan bog‘lanib bo‘lmadi.');}
 let data;try{data=await response.json();}catch{throw Error('Server ishlamayapti. Sahifani yangilab ko‘ring.');}
 if(!response.ok)throw Error(data.error||'Amal bajarilmadi.');return data;
}
export const teacherProfile=()=>teacher;
export const currentUser=()=>teacher;
export const hasResolvedSession=()=>sessionLoaded;
export async function loginAdmin(login,password){return update(await api('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login,password})}));}
export async function googleConfig(){return api('/api/auth/google/config');}
export async function googleSignIn(credential,nonce,state){const data=await api('/api/auth/google',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({credential,nonce,state})});if(data.authenticated)update(data);return data;}
export async function loadTeacherSession(){const revision=sessionRevision;const session=await api('/api/teacher/session');return revision===sessionRevision?update(session):teacher;}
export async function loginTeacher(login,password){return loginAdmin(login,password);}
export async function logoutTeacher(){return update(await api('/api/teacher/logout',{method:'POST'}));}
export async function videoIndex(){return (await api('/api/lesson-videos')).videos;}
export async function lessonVideo(id){return (await api('/api/lesson-videos/'+id)).video;}
export function uploadLessonVideo(id,file,onProgress=()=>{}){
 const xhr=new XMLHttpRequest();
 const promise=new Promise((resolve,reject)=>{
  xhr.open('PUT',`/api/lesson-videos/${id}?name=${encodeURIComponent(file.name)}`);
  const type=file.type||({mp4:'video/mp4',webm:'video/webm',ogg:'video/ogg'}[file.name.split('.').at(-1).toLowerCase()]);
  xhr.setRequestHeader('Content-Type',type||'application/octet-stream');xhr.responseType='json';
  xhr.upload.onprogress=event=>{if(event.lengthComputable)onProgress(Math.round(event.loaded/event.total*100));};
  xhr.onload=()=>xhr.status>=200&&xhr.status<300?resolve(xhr.response.video):reject(Error(xhr.response?.error||'Video yuklanmadi.'));
  xhr.onerror=()=>reject(Error('Video yuklashda aloqa uzildi.'));xhr.onabort=()=>reject(Error('Video yuklash bekor qilindi.'));xhr.send(file);
 });return {promise,abort:()=>xhr.abort()};
}
