import fs from 'node:fs';
import {chromium} from 'playwright';

async function withDocument(html,render){
 const candidates=[process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'];
 const executablePath=candidates.find(file=>file&&fs.existsSync(file));
 const browser=await chromium.launch({...(executablePath?{executablePath}:{}),headless:true});
 try{
  const context=await browser.newContext({javaScriptEnabled:false,serviceWorkers:'block',viewport:{width:1000,height:1400},deviceScaleFactor:1});
  await context.route('**/*',route=>route.abort());
  const page=await context.newPage();page.setDefaultTimeout(15000);
  await page.setContent(html,{waitUntil:'load',timeout:15000});
  return await render(page);
 }finally{await browser.close();}
}
export async function makePDF(html){return withDocument(html,page=>page.pdf({format:'A4',printBackground:true,margin:{top:'12mm',right:'12mm',bottom:'14mm',left:'12mm'},displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="width:100%;text-align:center;font-size:9px;color:#64748b"><span class="pageNumber"></span> / <span class="totalPages"></span></div>'}));}

export async function makeDocumentPages(html){
 return withDocument(html,async page=>{
  const {height,lines}=await page.evaluate(()=>{
   const lines=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   while(walker.nextNode()){
    const node=walker.currentNode;if(!node.textContent.trim()||!node.parentElement.checkVisibility())continue;
    const range=document.createRange();range.selectNodeContents(node);
    for(const rect of range.getClientRects())if(rect.height>0)lines.push([Math.floor(rect.top+scrollY),Math.ceil(rect.bottom+scrollY)]);
   }
   document.querySelectorAll('img,svg,tr').forEach(element=>{const rect=element.getBoundingClientRect();if(rect.height&&rect.height<1300)lines.push([Math.floor(rect.top+scrollY),Math.ceil(rect.bottom+scrollY)]);});
   return {height:Math.ceil(document.documentElement.scrollHeight),lines};
  });
  if(height>1400*200)throw Object.assign(Error('Hujjat juda katta.'),{status:413});
  const pages=[];
  for(let top=0;top<height;){
   let end=Math.min(height,top+1400);
   // Move the boundary above text lines or diagrams that cross it.
   for(let i=0;i<100;i++){const crossing=lines.filter(([a,b])=>a<end&&b>end&&a>top+100);if(!crossing.length)break;end=Math.min(...crossing.map(([a])=>a));}
   const offset=await page.evaluate(y=>{window.scrollTo({top:y,behavior:'instant'});return scrollY;},top);
   const image=await page.screenshot({type:'png',clip:{x:0,y:top-offset,width:1000,height:end-top},animations:'disabled'});
   pages.push({data:image.toString('base64'),width:1000,height:end-top});top=end;
  }
  return pages;
 });
}
