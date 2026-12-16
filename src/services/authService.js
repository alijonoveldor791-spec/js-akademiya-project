let teacher=null,sessionRevision=0,sessionLoaded=false;
const update=session=>{sessionRevision++;sessionLoaded=true;teacher=session.authenticated?session.profile:null;window.dispatchEvent(new CustomEvent('akademiya:auth-session'));return teacher;};
async function api(url,options){
 let response;try{response=await fetch(url,{credentials:'same-origin',...options});}catch{throw Error('Server bilan bog‘lanib bo‘lmadi.');}
 let data;try{data=await response.json();}catch{throw Error('Server ishlamayapti. Sahifani yangilab ko‘ring.');}
 if(!response.ok)throw Error(data.error||'Amal bajarilmadi.');return data;
}
export const teacherProfile=()=>teacher;
export const currentUser=()=>teacher;
export const hasResolvedSession=()=>sessionLoaded;
export function updateCurrentProfile(profile){if(teacher?.role==='student'){teacher={...teacher,name:profile.fullName,photo:profile.avatar,profile};window.dispatchEvent(new CustomEvent('akademiya:auth-session'));}return teacher;}
export async function loginAccount(login,password){return update(await api('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({login,password})}));}
export async function completeGooglePassword(password,reset=false){return update(await api(reset?'/api/auth/password/reset':'/api/auth/password/setup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})}));}
export async function getServerProgress(){return (await api('/api/progress')).state;}
export async function saveServerProgress(state){return api('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({state})});}
export async function saveServerProfile(profile){return (await api('/api/profile',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({profile})})).profile;}
export async function getLessonTest(lessonId,topics=[]){const query=topics.length?`?topics=${encodeURIComponent(topics.join(','))}`:'';return api(`/api/tests/${encodeURIComponent(lessonId)}${query}`);}
export async function submitLessonTest(lessonId,deliveryId,answers){const result=await api(`/api/tests/${encodeURIComponent(lessonId)}/submit`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({deliveryId,answers})});window.dispatchEvent(new CustomEvent('akademiya:progress-updated'));return result.attempt;}
export async function adminTestBank(){return (await api('/api/admin/tests')).tests;}
export async function updateAdminTest(lessonId,questionId,action,question){return api(`/api/admin/tests/${encodeURIComponent(lessonId)}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({questionId,action,question})});}
export async function requestAIReview(attemptId){return api('/api/ai/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({attemptId})});}
export async function requestAIReexplanation(attemptId,topicId,round){return api('/api/ai/reexplain',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({attemptId,topicId,round})});}
export async function requestAIPractice(attemptId,topicIds){return api('/api/ai/practice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({attemptId,topicIds})});}
export async function submitAIPractice(deliveryId,answers){const result=await api('/api/ai/practice/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({deliveryId,answers})});window.dispatchEvent(new CustomEvent('akademiya:progress-updated'));return result;}
export async function adminAIStats(){return (await api('/api/admin/ai/stats')).topics;}
export async function googleConfig(){return api('/api/auth/google/config');}
export async function googleSignIn(credential,nonce,state,mode='login'){const data=await api('/api/auth/google',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({credential,nonce,state,mode})});if(data.authenticated)update(data);return data;}
export async function loadTeacherSession(){const revision=sessionRevision;const session=await api('/api/auth/session');return revision===sessionRevision?update(session):teacher;}
export async function loginTeacher(login,password){return loginAccount(login,password);}
export async function logoutTeacher(){return update(await api('/api/auth/logout',{method:'POST'}));}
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
