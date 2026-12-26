import { conditionalReading } from '../data/lessons/conditionals.js';
import { escapeHTML as e, formatInlineJS, highlightJavaScript } from './lessonText.js';
import {renderDiagramSVG} from './VisualDiagrams.js';

function diagram(kind) {
 if(kind==='switch')return `<figure class="switch-flow" style="margin:24px 0"><div class="diagram-stage">${renderDiagramSVG('switch-routing','switch operatori blok-sxemasi')}</div><figcaption>Bitta qiymat mos case yo‘lini tanlaydi. break switchdan chiqadi; mos qiymat bo‘lmasa default ishlaydi.</figcaption></figure>`;
 if(kind==='ternary')return `<figure class="ternary-flow" style="margin:24px 0">
  <svg viewBox="0 0 880 420" role="img" aria-label="Ternary operator blok-sxemasi" style="display:block;width:100%;height:auto;background:#10151d;border-radius:16px;font-family:system-ui">
   <title>Ternary: shartga qarab ikki qiymatdan birini tanlash</title>
   <defs><marker id="ternaryArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#aab4c3"/></marker></defs>
   <text x="440" y="38" text-anchor="middle" fill="#eef1fa" font-size="24">shart ? rostBolsaQiymat : yolgonBolsaQiymat</text>
   <polygon points="440,65 640,130 440,195 240,130" fill="#40321a" stroke="#efb539" stroke-width="2"/>
   <text x="440" y="136" text-anchor="middle" fill="#eef1fa" font-size="21">sozlarSoni ≥ 500?</text>
   <path d="M240 130 H170 V235 M640 130 H710 V235" fill="none" stroke="#aab4c3" stroke-width="3" marker-end="url(#ternaryArrow)"/>
   <text x="170" y="210" text-anchor="middle" fill="#49d890" font-size="20">Rost · ? dan keyin</text>
   <text x="710" y="210" text-anchor="middle" fill="#ff747e" font-size="20">Yolg‘on · : dan keyin</text>
   <rect x="60" y="240" width="220" height="65" rx="15" fill="#173b2c" stroke="#49d890" stroke-width="2"/>
   <text x="170" y="280" text-anchor="middle" fill="#eef1fa" font-size="23">"Velosiped"</text>
   <rect x="600" y="240" width="220" height="65" rx="15" fill="#45252c" stroke="#ff747e" stroke-width="2"/>
   <text x="710" y="280" text-anchor="middle" fill="#eef1fa" font-size="23">"Kitob"</text>
   <path d="M170 305 V340 H440 M710 305 V340 H440 V365" fill="none" stroke="#aab4c3" stroke-width="3" marker-end="url(#ternaryArrow)"/>
   <text x="440" y="395" text-anchor="middle" fill="#eef1fa" font-size="22">Tanlangan qiymat → sovga</text>
  </svg>
  <figcaption>Shart rost bo‘lsa Velosiped, yolg‘on bo‘lsa Kitob tanlanadi.</figcaption>
 </figure>`;
 const chain=kind==='chain', traffic=kind==='traffic';
 const title=chain?'else if — qo‘shimcha shart':traffic?'Svetofor — if va else':kind==='if'?'if — bitta shart':'if va else — ikki yo‘l';
 const box=(x,y,w,h,text,fill='#242c39',stroke='#8190a4')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+7}" text-anchor="middle" fill="#eef1fa" font-size="20">${e(text)}</text>`;
 const path=(d,color='#aab4c3')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="3"/>`;
 const diamond=(x,y,text)=>`<polygon points="${x},${y-48} ${x+175},${y} ${x},${y+48} ${x-175},${y}" fill="#40321a" stroke="#efb539" stroke-width="2"/><text x="${x}" y="${y+7}" text-anchor="middle" fill="#eef1fa" font-size="20">${e(text)}</text>`;
 const no=kind==='if'?'if bloki o‘tkazib yuboriladi':traffic?'Kutib turing':'Keyingi oy uchun yangi shart';
 return `<figure style="margin:24px 0"><svg viewBox="0 0 880 ${chain?650:530}" role="img" aria-label="${e(title)} blok-sxemasi" style="display:block;width:100%;height:auto;background:#10151d;border-radius:16px;font-family:system-ui"><title>${e(title)}</title><text x="440" y="40" fill="#eef1fa" font-size="28" text-anchor="middle">${e(title)}</text>${box(350,70,180,44,'Boshlash')}${path('M440 114 V150')}${diamond(440,200,traffic?'Chiroq yashilmi?':'So‘zlar soni ≥ 500?')}${path('M265 200 H155 V300','#49d890')}${path(chain?'M615 200 H665 V322':'M615 200 H725 V300','#ff747e')}<text x="90" y="182" fill="#49d890" font-size="18">Rost · true</text><text x="650" y="182" fill="#ff747e" font-size="18">Yolg‘on · false</text>${box(20,300,275,70,traffic?'O‘tish mumkin':'Velosiped haqidagi xabar','#173b2c','#49d890')}${chain?`${diamond(665,370,'So‘zlar soni ≥ 300?')}${path('M490 370 H420 V475','#49d890')}${path('M665 418 V475','#ff747e')}<text x="355" y="350" fill="#49d890" font-size="18">Rost · true</text><text x="680" y="450" fill="#ff747e" font-size="18">Yolg‘on · false</text>${box(290,475,260,65,'Kitob haqidagi xabar','#173b2c','#49d890')}${box(570,475,290,65,no,'#45252c','#ff747e')}${path('M155 370 V570 H665 V540 M420 540 V570 M440 570 V595')}${box(350,595,180,44,'Tugatish')}`:`${box(585,300,275,70,no,'#45252c','#ff747e')}${path('M155 370 V450 H725 V370 M440 450 V480')}${box(350,480,180,40,'Tugatish')}`}</svg><figcaption>${e(title)}: chiziqlar shart natijasiga qarab bajarilish yo‘lini ko‘rsatadi.</figcaption></figure>`;
}

export function renderConditionalLesson(container,reading=conditionalReading,label='if, else va else if darsi') {
 container.innerHTML='<article class="lesson-reading" aria-label="'+e(label)+'">'+reading.map(block=>{
  if(block.type==='diagram')return diagram(block.kind);
  if(block.type==='code')return `<section class="reading-code"><header><span><i></i> JavaScript <small>&middot; namuna.js</small></span><button type="button" class="copy-reading-code">Nusxalash</button></header><pre class="code-sample"><code>${block.text.split('\n').map((line,i)=>`<span class="reading-code-line"><span class="reading-line-number" aria-hidden="true">${i+1}</span><span>${highlightJavaScript(line)}</span></span>`).join('\n')}</code></pre></section>`;
  if(block.type==='heading')return block.level===1?`<h2>${e(block.text)}</h2>`:`<h3>${e(block.text)}</h3>`;
  if(block.type==='list'){const tag=block.ordered?'ol':'ul';return `<${tag}>${block.items.map(item=>`<li>${formatInlineJS(item)}</li>`).join('')}</${tag}>`;}
  if(block.type==='open')return '<details>';
  if(block.type==='close')return '</details>';
  if(block.type==='summary')return `<summary>${e(block.text)}</summary>`;
  return `<p>${formatInlineJS(block.text)}</p>`;
  }).join('')+'</article>';
 // Static renderers can consume the same markup without requiring a DOM.
 if(typeof container.querySelectorAll !== 'function')return;
 container.querySelectorAll('.reading-code').forEach(block=>{ const next=block.nextElementSibling; if(next?.tagName==='P' && /^Natija/.test(next.textContent)){next.classList.add('reading-result');} });
 container.querySelectorAll('.copy-reading-code').forEach(button => {
  button.onclick = async () => {
   const code = [...button.closest('.reading-code').querySelectorAll('.reading-code-line > span:last-child')].map(line => line.textContent).join('\n');
   try { await navigator.clipboard.writeText(code); button.textContent = 'Nusxalandi \u2713'; }
   catch { button.textContent = 'Nusxalanmadi'; }
   setTimeout(() => { button.textContent = 'Nusxalash'; }, 1800);
  };
 });
 const terms = {const:'Qayta qiymat berilmaydigan o‘zgaruvchini e’lon qiladi.',let:'Qiymati o‘zgarishi mumkin bo‘lgan o‘zgaruvchi.',boolean:'Faqat true yoki false qiymatini oladigan tur.',if:'Shart rost bo‘lsa, kod blokini bajaradi.',else:'Oldingi shart yolg‘on bo‘lsa bajariladigan blok.',true:'Mantiqiy rost qiymat.',false:'Mantiqiy yolg‘on qiymat.'};
 const explanation = document.createElement('div');
 explanation.className = 'term-explanation'; explanation.hidden = true; explanation.setAttribute('role','status');
 container.append(explanation);
 container.querySelectorAll('p code').forEach(code => {
  const meaning = terms[code.textContent.trim()];
  if (!meaning) return;
  const button = document.createElement('button'); button.type='button'; button.className='term-button'; button.innerHTML=code.outerHTML;
  button.setAttribute('aria-expanded','false');
  code.replaceWith(button);
  button.onclick=()=>{
   const wasOpen=button.getAttribute('aria-expanded')==='true';
   container.querySelectorAll('.term-button').forEach(el=>el.setAttribute('aria-expanded','false'));
   explanation.hidden=wasOpen; button.setAttribute('aria-expanded',String(!wasOpen));
   explanation.textContent=button.textContent+' \u2014 '+meaning;
  };
 });
 container.addEventListener('keydown',event=>{if(event.key==='Escape'){explanation.hidden=true;container.querySelectorAll('.term-button').forEach(el=>el.setAttribute('aria-expanded','false'));}});

}
