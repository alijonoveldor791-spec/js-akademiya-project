import code01 from '../../public/projects/magazin/steps/lesson-01.js?raw';
import code02 from '../../public/projects/magazin/steps/lesson-02.js?raw';
import code03 from '../../public/projects/magazin/steps/lesson-03.js?raw';
import code04 from '../../public/projects/magazin/steps/lesson-04.js?raw';
import { magazinStages } from '../data/magazin.js';
import { escapeHTML as e, formatInlineJS, highlightJavaScript } from './lessonText.js';

const sources = { 'lesson-01': code01, 'lesson-02': code02, 'lesson-03': code03, 'lesson-04': code04 };

export function renderMagazinProject(container, lessonId) {
 const stage = magazinStages[lessonId];
 container.replaceChildren();
 if (!stage) return;
 const source = sources[lessonId].trimEnd();
 const checklist = stage.checklist || ['Avvalgi kod qatorlari saqlangan.', 'Konsol natijasi kutilgan qiymatlar bilan mos.', 'Uy vazifasidagi o‘zgarish alohida nusxada tekshirilgan.'];
 const path = `/projects/magazin/steps/${lessonId}.js`;
 container.innerHTML = `
  <section class="panel magazin-project" aria-labelledby="magazinProjectTitle">
   <div class="magazin-project-heading">
    <span class="magazin-project-badge">BITTA LOYIHA · QADAM ${lessonId.slice(-2)}</span>
    <h2 id="magazinProjectTitle">Telefon, kompyuter va elektron jihozlar CRM loyihasi</h2>
    <p>${e(stage.topic)}</p>
   </div>
   <h3>Hozirgi holat</h3>
   <p>${formatInlineJS(stage.current)}</p>
   <h3>Bugungi vazifa — CRM qismi: ${e(stage.topic)}</h3>
   <p>${formatInlineJS(stage.missing)}</p>
   <h3>Qadamlar</h3>
   <ol class="magazin-project-steps">${stage.steps.map(text => `<li>${formatInlineJS(text)}</li>`).join('')}</ol>
   <h3>Starter kod — shu paytgacha yozilgan loyiha</h3>
   <p>${e(stage.changeNote)}</p>
   <p class="magazin-code-legend"><span aria-hidden="true">+</span> Belgilangan qatorlar yangi yoki o‘zgartirilgan.</p>
   <section class="reading-code magazin-reading-code" aria-label="Loyiha kodi">
   <header class="magazin-code-toolbar">
    <span><i></i> JavaScript <small>&middot; ${e(lessonId)}.js</small></span>
    <div><button type="button" class="ghost-button" data-magazin-copy>Nusxalash</button>
    <a class="ghost-button" href="${path}" download="${lessonId}.js">JS faylni yuklash</a></div>
   </header>
   <pre class="magazin-code" tabindex="0" aria-label="Loyihaning to‘liq JavaScript kodi"><code>${source.split('\n').map((line, i) => {
    const changed = stage.changedLines.includes(i + 1);
    return `<span class="magazin-code-line${changed ? ' is-new' : ''}"${changed ? ' data-new-line="true"' : ''}><span class="magazin-line-number" aria-hidden="true">${i + 1}</span><span class="magazin-line-marker" aria-hidden="true">${changed ? '+' : ' '}</span><span>${highlightJavaScript(line)}</span></span>`;
   }).join('\n')}</code></pre>
   </section>
   <p class="magazin-copy-status" role="status" aria-live="polite"></p>
   <p class="muted">Fayl: <code>${e(path.slice(1))}</code>. Kodni brauzer DevTools → Console oynasiga qo‘yib bajaring.${lessonId === 'lesson-01' ? ' Terminalda ham bajara olasiz: <code>node public/projects/magazin/steps/lesson-01.js</code>.' : ' Ism so‘ralganda Aziza deb kiriting. prompt() uchun brauzer kerak; Node.js uni o‘zidan taqdim etmaydi.'} Bu namuna asosiy dars muharriri va progressingizni o‘zgartirmaydi.</p>
   <h3>Kutilgan natija</h3>
   <pre class="console magazin-result" aria-label="Kutilgan konsol natijasi">${e(stage.expected.join('\n'))}</pre>
   <p>${formatInlineJS(stage.resultNote)}</p>
   <h3>Tekshiruv ro‘yxati</h3>
   <ul class="magazin-checklist">${checklist.map(item => `<li>${formatInlineJS(item)}</li>`).join('')}</ul>
   <h3>Uy vazifasi</h3>
   <p>${formatInlineJS(stage.task)}</p>
   <details class="magazin-task-help"><summary>Yordamni ko‘rsatish</summary><p>${formatInlineJS(stage.hint)}</p><p><strong>Tekshiruv:</strong> ${e(stage.taskExpected)}</p></details>
  </section>`;
 container.querySelector('[data-magazin-copy]').addEventListener('click', async () => {
  const status = container.querySelector('.magazin-copy-status');
  try {
   await navigator.clipboard.writeText(source);
   status.textContent = 'To‘liq kod nusxalandi.';
  } catch {
   status.textContent = 'Nusxalash amalga oshmadi. JS faylni yuklab olishingiz mumkin.';
  }
 });
}
