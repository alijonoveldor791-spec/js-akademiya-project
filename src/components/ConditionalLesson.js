import { conditionalReading } from '../data/lessons/conditionals.js';
import { escapeHTML as e, formatInlineJS, highlightJavaScript } from './lessonText.js';

function diagram(kind) {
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
  if(block.type==='code')return `<pre class="code-sample"><code>${highlightJavaScript(block.text)}</code></pre>`;
  if(block.type==='heading')return `<h3>${e(block.text)}</h3>`;
  if(block.type==='open')return '<details>';
  if(block.type==='close')return '</details>';
  if(block.type==='summary')return `<summary>${e(block.text)}</summary>`;
  return `<p>${formatInlineJS(block.text)}</p>`;
 }).join('')+'</article>';
}
