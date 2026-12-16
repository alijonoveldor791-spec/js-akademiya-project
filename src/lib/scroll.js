// Replacing a long panel with a short result makes the browser clamp the old
// scroll position to the footer. Reveal the new content after layout instead.
export function revealContent(target,{focus=false}={}){
 if(!target)return;
 requestAnimationFrame(()=>{
  if(!target.isConnected||target.getClientRects().length===0)return;
  if(focus){const heading=target.querySelector('h1,h2,h3')||target;heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
  const header=document.querySelector('.site-navbar');
  const offset=Math.max(0,header?.getBoundingClientRect().bottom||0)+16;
  window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset),behavior:'instant'});
 });
}
