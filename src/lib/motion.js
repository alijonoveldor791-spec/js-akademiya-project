// Shared, event-driven motion. No scroll observers or per-frame update loops.
export const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const motionScrollBehavior=()=>reducedMotion()?'instant':'smooth';

export function installMotion(root=document.body){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const active=new Set(),running=new WeakMap(),lastUpdate=new WeakMap();
 const prepared=new WeakSet(),detailsReady=new WeakSet(),closeTimers=new WeakMap(),progressValues=new Map();
 const outputSelector='.lesson07-content [data-live-result], .lesson06-content [data-live-result], .console, output, .arithmetic-live, .memory-box-val, .op-grid strong, .array-cell strong, .ex-diagram-mount svg, .fn-machine-grid .sim-card:last-child strong, #varBoxBlueCard, #varBoxCodeVal, #varBoxConsole, #strPill1, #strPill2, #strConsoleOut, #calcConsoleOut, #diffNumRes, #diffStrRes, #boolOut1, #boolOut2, #nullVisualBox, #carObjectOutput, #arrConsoleOut, #typeofResultVal, #shopFinalDisplay';
 const revealSelector='.lesson07-content [data-reveal], .lesson07-content [id^=bugAns], .lesson06-content [data-reveal], .lesson06-content [id^=errFix-], #aliAnswerBox, .lesson05-content [id^=out-], #phoneAnswerBox, #shopReceiptCard, #typeofNoteText, [data-feedback], [data-solution], #labTraceMount, .quiz-summary';
 const tokens=()=>getComputedStyle(document.documentElement);
 const durationFor=token=>parseFloat(tokens().getPropertyValue(token))||0;
 function animate(element,frames,duration){
  if(preference.matches||!element.isConnected||element.closest('.hidden,[inert]'))return;
  running.get(element)?.cancel();
  const animation=element.animate(frames,{duration:durationFor(duration),easing:tokens().getPropertyValue('--ease-smooth').trim()||'cubic-bezier(0.22, 1, 0.36, 1)'});
  running.set(element,animation);active.add(animation);
  const clear=()=>{active.delete(animation);if(running.get(element)===animation)running.delete(element);};
  animation.onfinish=animation.oncancel=clear;
 }
 function updateValue(element){
  if(!element||element.closest('.code-editor-shell,textarea,input'))return;
  const now=performance.now();
  // Keep rapid typing and streaming logs legible; don't repeatedly fade them out.
  if(now-(lastUpdate.get(element)||0)<durationFor('--dur-control'))return;
  lastUpdate.set(element,now);
  animate(element,[{opacity:.82},{opacity:1}],'--dur-control');
 }
 function setReveal(element){
  const shell=element.closest('.motion-reveal');
  if(!shell)return;
  const open=!element.classList.contains('hidden')&&!element.hidden&&Boolean(element.textContent.trim()||element.children.length);
  shell.classList.toggle('is-open',open);
  element.inert=!open;
  element.setAttribute('aria-hidden',String(!open));
 }
 function prepareReveal(element){
  if(prepared.has(element))return;
  prepared.add(element);
  const shell=document.createElement('div');shell.className='motion-reveal';
  const clip=document.createElement('div');clip.className='motion-reveal-clip';
  element.before(shell);shell.append(clip);clip.append(element);
  element.classList.add('motion-reveal-content');
  setReveal(element);
 }
 function prepareDetails(details){
  if(detailsReady.has(details))return;
  const summary=details.querySelector(':scope > summary');if(!summary)return;
  detailsReady.add(details);
  const shell=document.createElement('div');shell.className='motion-reveal motion-details';
  const clip=document.createElement('div');clip.className='motion-reveal-clip';
  for(const child of [...details.childNodes])if(child!==summary)clip.append(child);
  shell.append(clip);details.append(shell);
  shell.classList.toggle('is-open',details.open);
  summary.setAttribute('aria-expanded',String(details.open));
  summary.addEventListener('click',event=>{
   event.preventDefault();clearTimeout(closeTimers.get(details));
   const open=!shell.classList.contains('is-open');
   if(open)details.open=true;
   // Establish the collapsed geometry before opening a previously closed details.
   if(open&&!preference.matches)shell.getBoundingClientRect();
   shell.classList.toggle('is-open',open);clip.inert=!open;
   summary.setAttribute('aria-expanded',String(open));
   if(!open){
    if(preference.matches)details.open=false;
    else closeTimers.set(details,setTimeout(()=>{if(!shell.classList.contains('is-open'))details.open=false;},durationFor('--dur-reveal')));
   }
  });
  details.addEventListener('toggle',()=>{
   if(!details.open){shell.classList.remove('is-open');clip.inert=true;summary.setAttribute('aria-expanded','false');}
  });
 }
 function scan(node){
  if(!(node instanceof Element))return;
  if(node.closest('[data-export-host]'))return;
  if(node.matches(revealSelector))prepareReveal(node);
  node.querySelectorAll(revealSelector).forEach(prepareReveal);
  if(node.matches('details'))prepareDetails(node);
  node.querySelectorAll('details').forEach(prepareDetails);
  if(node.matches(outputSelector))updateValue(node);
  node.querySelectorAll(outputSelector).forEach(updateValue);
  const bars=[...(node.matches('.progress-track > div')?[node]:[]),...node.querySelectorAll('.progress-track > div')];
  for(const bar of bars){
   const scope=bar.closest('[id]');
   const key=bar.id||`${scope?.id}:${[...(scope||root).querySelectorAll('.progress-track > div')].indexOf(bar)}`;
   const value=bar.style.width,previous=progressValues.get(key);
   if(previous!==undefined&&value!==previous)animate(bar,[{width:previous},{width:value}],'--dur-slow');
   progressValues.set(key,value);
  }
 }
 scan(root);
 const observer=new MutationObserver(records=>{
  const changed=new Set();
  for(const record of records){
   const target=record.target instanceof Element?record.target:record.target.parentElement;
   if(!target)continue;
   if(target.closest('[data-export-host]'))continue;
   if(record.type==='childList'){
    record.addedNodes.forEach(scan);
    if(prepared.has(target))setReveal(target);
   }
   if(record.type==='attributes'){
    if(prepared.has(target))setReveal(target);
    if(record.attributeName==='class'&&record.oldValue?.split(/\s+/).includes('hidden')&&!target.classList.contains('hidden')){
     if(target.matches('.tab-panel'))animate(target,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],'--dur-tab');
    }
   }else{
    const output=target.closest(outputSelector);if(output)changed.add(output);
    const reveal=target.closest(revealSelector);if(reveal&&prepared.has(reveal))setReveal(reveal);
   }
  }
  changed.forEach(updateValue);
 });
 observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden'],attributeOldValue:true});
 const onPreference=()=>{if(preference.matches)for(const animation of active)animation.cancel();};
 preference.addEventListener('change',onPreference);
 return ()=>{observer.disconnect();preference.removeEventListener('change',onPreference);for(const animation of active)animation.cancel();};
}
