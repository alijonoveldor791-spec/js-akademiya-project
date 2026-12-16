const KEY='js-akademiya-progress-v1';
let storageAccount=null;
export function setStorageAccount(login){storageAccount=typeof login==='string'&&login?login.toLowerCase():null;}
const storageKey=()=>storageAccount?`${KEY}:user:${storageAccount}`:KEY;
const EMPTY={completed:[],notes:{},drafts:{},theme:'dark',pace:'standard',curriculumView:'modules',profile:{fullName:'',goal:'',bio:'',avatar:''},lastLesson:'setup-01',records:{},mastery:{},exerciseDrafts:{},exerciseResults:{},setupChecks:{},versions:{node:'',npm:''},videoProgress:{},labStorage:{},positions:{}};
const map=x=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).filter(([k])=>!['__proto__','constructor','prototype'].includes(k))):{};
function normalizeProfile(raw){
 const p=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 const avatar=typeof p.avatar==='string'&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(p.avatar)&&p.avatar.length<=600000?p.avatar:'';
 return {
  fullName:typeof p.fullName==='string'?p.fullName.slice(0,80):'',
  goal:typeof p.goal==='string'?p.goal.slice(0,120):'',
  bio:typeof p.bio==='string'?p.bio.slice(0,300):'',
  avatar
 };
}
export function normalizeState(value={}){
 const result=structuredClone(EMPTY);
 result.completed=Array.isArray(value.completed)?[...new Set(value.completed.filter(x=>typeof x==='string'&&/^(lesson|setup)-\d{2}$/.test(x)))]:[];
 result.theme=value.theme==='light'?'light':'dark';
 result.pace=value.pace==='fast'?'fast':'standard';
 result.curriculumView=value.curriculumView==='weeks'?'weeks':'modules';
 result.profile=normalizeProfile(value.profile);
 if(typeof value.lastLesson==='string'&&/^(lesson|setup)-\d{2}$/.test(value.lastLesson))result.lastLesson=value.lastLesson;
 for(const key of ['notes','drafts','exerciseDrafts'])result[key]=Object.fromEntries(Object.entries(map(value[key])).filter(([,v])=>typeof v==='string'));
 for(const key of ['records','mastery','exerciseResults','setupChecks','versions','videoProgress','labStorage','positions'])result[key]=map(value[key]);
 return result;
}
export function mergeProgressStates(remote={},local={}){
 const server=normalizeState(remote),guest=normalizeState(local),merged=normalizeState({...server,...guest});
 merged.completed=[...new Set([...server.completed,...guest.completed])];
 for(const key of ['notes','drafts','exerciseDrafts','records','mastery','exerciseResults','setupChecks','versions','videoProgress','labStorage','positions']){
  const output={...server[key]};
  for(const [id,value] of Object.entries(guest[key])){
   const old=output[id];if(!old){output[id]=value;continue;}
   if(key==='records'){
    const timestamp=item=>Date.parse(item?.at||item?.updatedAt||item?.completedAt||item?.startedAt||'')||0;
    const newer=timestamp(value)>=timestamp(old)?value:old,older=newer===value?old:value;
    output[id]={...older,...newer,tests:{...(value.tests||{}),...(old.tests||{})}};
    continue;
   }
   const timestamp=item=>Date.parse(item?.at||item?.updatedAt||item?.completedAt||item?.startedAt||'')||0;
   if(timestamp(value)>=timestamp(old))output[id]=value;
  }
  merged[key]=output;
 }
 merged.mastery=server.mastery;
 merged.profile=Object.values(guest.profile).some(Boolean)?guest.profile:server.profile;
 return normalizeState(merged);
}
export function loadState(){try{return normalizeState(JSON.parse(localStorage.getItem(storageKey())||'{}'));}catch{return structuredClone(EMPTY);}}
export function saveState(state){try{localStorage.setItem(storageKey(),JSON.stringify(state));return true;}catch{return false;}}
export function exportProgress(state){const blob=new Blob([JSON.stringify({version:2,exportedAt:new Date().toISOString(),...state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='js-akademiya-natijalar.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export async function importProgress(file){if(file.size>5000000)throw new Error('Fayl 5 MB dan kichik bo‘lsin');const value=JSON.parse(await file.text());if(!value||!Array.isArray(value.completed)||!value.notes||!value.drafts||typeof value.notes!=='object'||typeof value.drafts!=='object')throw new Error('Fayl formati mos emas');return normalizeState(value);}
