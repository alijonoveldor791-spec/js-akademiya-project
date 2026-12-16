// Best-effort UI restriction; browsers cannot reliably detect OS screenshots.
export function bindSolutionProtection(container) {
 const selector='[data-protected-solution], [data-solution]';
 const roots=()=>[...container.querySelectorAll('#practicePanel '+selector+', #exercisePanel '+selector)];
 const belongs=target=>target instanceof Element && Boolean(target.closest(selector));
 const block=event=>{
  const selection=window.getSelection();
  if(belongs(event.target)||belongs(selection?.anchorNode?.parentElement)||belongs(selection?.focusNode?.parentElement))event.preventDefault();
 };
 let timer;
 const hide=()=>roots().forEach(node=>node.classList.add('solution-obscured'));
 const reveal=()=>roots().forEach(node=>node.classList.remove('solution-obscured'));
 const key=event=>{
  if(event.key==='PrintScreen'||(event.metaKey&&event.shiftKey&&['3','4','5'].includes(event.key))||(event.metaKey&&event.shiftKey&&event.code==='KeyS')){
   hide();clearTimeout(timer);timer=setTimeout(reveal,5000);
  }
 };
 const focus=()=>{clearTimeout(timer);reveal();};
 for(const type of ['copy','cut','contextmenu','dragstart'])container.addEventListener(type,block);
 window.addEventListener('keydown',key,true);
 window.addEventListener('keyup',key,true);
 window.addEventListener('blur',hide);
 window.addEventListener('focus',focus);
 return ()=>{
  clearTimeout(timer);
  for(const type of ['copy','cut','contextmenu','dragstart'])container.removeEventListener(type,block);
  window.removeEventListener('keydown',key,true);
  window.removeEventListener('keyup',key,true);
  window.removeEventListener('blur',hide);
  window.removeEventListener('focus',focus);
 };
}
