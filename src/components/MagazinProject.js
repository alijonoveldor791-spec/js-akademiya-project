import code01 from '../../public/projects/magazin/steps/lesson-01.js?raw';
import code02 from '../../public/projects/magazin/steps/lesson-02.js?raw';
import code03 from '../../public/projects/magazin/steps/lesson-03.js?raw';
import code04 from '../../public/projects/magazin/steps/lesson-04.js?raw';
import code05 from '../../public/projects/magazin/steps/lesson-05.js?raw';
import code06 from '../../public/projects/magazin/steps/lesson-06.js?raw';
import code07 from '../../public/projects/magazin/steps/lesson-07.js?raw';
import code09 from '../../public/projects/magazin/steps/lesson-09.js?raw';
import code10 from '../../public/projects/magazin/steps/lesson-10.js?raw';
import code11 from '../../public/projects/magazin/steps/lesson-11.js?raw';
import code12 from '../../public/projects/magazin/steps/lesson-12.js?raw';
import { magazinStages } from '../data/magazin.js';
import { magazinStage03 } from '../data/magazinStage03.js';
import { magazinStage04 } from '../data/magazinStage04.js';
import { magazinStages05to07 } from '../data/magazinStages05to07.js';
import { magazinStages09to12 } from '../data/magazinStages09to12.js';
import { escapeHTML as e, formatInlineJS as f, highlightJavaScript } from './lessonText.js';

const sources = { 'lesson-01': code01, 'lesson-02': code02, 'lesson-03': code03, 'lesson-04': code04, 'lesson-05': code05, 'lesson-06': code06, 'lesson-07': code07, 'lesson-09': code09, 'lesson-10': code10, 'lesson-11': code11, 'lesson-12': code12 };
const stages = { ...magazinStages, ...magazinStage03, ...magazinStage04, ...magazinStages05to07, ...magazinStages09to12 };
const codeBlock = source => `<pre class="code-sample"><code>${highlightJavaScript(source)}</code></pre>`;
const resultBlock = text => `<pre class="console magazin-result">${e(text)}</pre>`;

export function renderMagazinProject(container, lessonId) {
 const stage = stages[lessonId];
 container.replaceChildren();
 if (!stage) return;
 const source = sources[lessonId].trimEnd();
 const isProjectFileLesson = Number(lessonId.slice(-2)) >= 4;
 container.innerHTML = `
  <section class="panel magazin-project" aria-labelledby="magazinProjectTitle">
   <div class="magazin-project-heading">
    <span class="magazin-project-badge">BIRGA QURAMIZ · ${lessonId.slice(-2)}-DARS</span>
    <h2 id="magazinProjectTitle">Baraka elektronika do‘koni</h2>
    <p>${e(stage.topic)}</p>
   </div>
   ${lessonId === 'lesson-01' ? `
    <section aria-labelledby="magazinIntroductionTitle">
     <h3 id="magazinIntroductionTitle">Biz nima yaratamiz?</h3>
     ${stage.introduction.paragraphs.map(text => `<p>${e(text)}</p>`).join('')}
     <p>Yo‘limiz:</p>
     <ol class="magazin-project-steps">${stage.introduction.roadmap.map(text => `<li>${e(text)}</li>`).join('')}</ol>
    </section>` : ''}
   <h3>1. Do‘kondagi hayotiy vaziyat</h3>
   <p>${f(stage.situation)}</p>
   ${lessonId === 'lesson-01' ? '' : `<h3>2. Avval nimani o‘rgandik</h3><p>${f(stage.current)}</p>`}
   <h3>3. Yangi tushuncha</h3>
   <p>${f(stage.concept)}</p>
   <p><strong>Kichik misol:</strong></p>${codeBlock(stage.example)}
   <p><strong>Shunday chiqishi kerak:</strong></p>${resultBlock(stage.exampleResult)}
   ${stage.exampleExplanation ? `<p>${f(stage.exampleExplanation)}</p>` : ''}
   ${lessonId === 'lesson-03' ? '<p>Endi do‘kon kodini saqlaydigan papka va fayllarni tayyorlaymiz.</p>' : ''}
   <h3>4. Qayerga yozamiz</h3>
   ${lessonId === 'lesson-03' ? `<p>VS Code o‘rnatilmagan bo‘lsa, <a href="/learn/setup-02">0-moduldagi VS Code o‘rnatish darsi</a>ni avval bajaring. Keyin shu darsga qayting.</p>
   <ol class="magazin-project-steps">
    <li><p><strong>Magazin papkasini oching.</strong> Kompyuteringizda saqlamoqchi bo‘lgan joyga, masalan Hujjatlar papkasiga kiring. VS Code’da File → Open Folder ni bosing. New Folder orqali <code>magazin</code> nomli papka yarating, uni tanlang va Open bosing.</p><p><strong>Ekranda:</strong> VS Code chap tomonida bo‘sh <code>magazin</code> papkasi ko‘rinadi.</p></li>
    <li><p><strong>index.html faylini yarating.</strong> Chapdagi papka nomiga o‘ng tugma bosing, New File ni tanlang, <code>index.html</code> deb yozib Enter bosing. Quyidagi kodni faylga yozing va Ctrl+S bosing.</p><pre class="code-sample"><code>${highlightJavaScript('<!doctype html>\n<html lang="uz">\n<head>\n  <meta charset="UTF-8">\n  <title>Magazin</title>\n</head>\n<body>\n  <script src="./script.js"></script>\n</body>\n</html>')}</code></pre><p><strong>Ekranda:</strong> index.html nomi chapdagi fayllar ro‘yxatida turadi. Bu fayl sahifani ochib, script.js ni ulaydi.</p></li>
    <li><p><strong>script.js faylini yarating.</strong> Yana papka nomiga o‘ng tugma bosing, New File ni tanlang, <code>script.js</code> deb yozib Enter bosing. Darsdagi JavaScript kodini shu faylga yozamiz. Hozircha uni bo‘sh qoldiring.</p><p><strong>Ekranda:</strong> chap tomonda index.html va script.js degan ikkita fayl ko‘rinadi.</p></li>
    <li><p><strong>Sahifani brauzerda oching.</strong> Fayllarni saqlang. Kompyuteringizdagi <code>magazin</code> papkasini ochib, index.html faylini ikki marta bosing. Sahifa brauzerda ochiladi. Chrome yoki Edge’da Ctrl+Shift+J, Firefox’da Ctrl+Shift+K bosing.</p><p><strong>Ekranda:</strong> sahifa ochiladi, brauzerning Console oynasida kod natijasi ko‘rinadi. Keyingi darslarda shu sahifani F5 bilan yangilaysiz.</p></li>
   </ol>` : isProjectFileLesson ? `<p>▶ script.js ni saqlang (Ctrl+S), brauzerda F5 bosing.</p>${lessonId === 'lesson-04' ? '<p>Natija brauzerdagi Console oynasida ko‘rinadi.</p>' : ''}` : `<ol class="magazin-project-steps">${(stage.workspaceSteps || []).map((step, index) => `
    <li><p><strong>Nima qilamiz?</strong> ${f(step.action)}</p>
     <p><strong>Ekranda nima ko‘rinadi?</strong> ${f(step.screen)}</p>
     ${stage.commandParts && index === 3 ? `<table class="classification-table">
      <caption>Buyruqning har bir qismi</caption>
      <thead><tr><th scope="col">Qism</th><th scope="col">Ma’nosi</th></tr></thead>
      <tbody>${stage.commandParts.map(([part, meaning]) => `<tr><th scope="row"><code>${e(part)}</code></th><td>${e(meaning)}</td></tr>`).join('')}</tbody>
     </table>` : ''}
    </li>`).join('')}</ol>`}
   ${!isProjectFileLesson && stage.pasteNote ? `<p>${f(stage.pasteNote)}</p>` : ''}
   ${!isProjectFileLesson && stage.consoleNote ? `<p>${f(stage.consoleNote)}</p>` : ''}
   ${!isProjectFileLesson && stage.repeatNote ? `<p><strong>Qayta boshlash:</strong> ${f(stage.repeatNote)}</p>` : ''}
   <p>${f(stage.preparation)}</p>
   <h3>5. Bitta-bitta qadam</h3>
   <p><strong>Avval kodni tayyorlaymiz.</strong> ${f(stage.cleanup)}</p>
   <ol class="magazin-project-steps">${stage.guidedSteps.map(step => `
    <li><p><strong>${e(step.title)}</strong></p>
     ${step.code ? `<p>Nima yozamiz?</p>${codeBlock(step.code)}` : ''}
     <p><strong>${step.code ? 'Nega yozamiz?' : 'Nima qilamiz?'}</strong> ${f(step.why)}</p>
     <p><strong>Shunday chiqishi kerak:</strong></p>${resultBlock(step.result)}
    </li>`).join('')}</ol>
   <h3>6. Endi siz</h3>
   <p>${f(stage.practice.task)}</p>
   <details class="magazin-task-help" data-practice-hint>
    <summary>Yordam kerak bo‘lsa</summary><p>${f(stage.practice.hint)}</p>
   </details>
   <details class="magazin-task-help" data-practice-solution>
    <summary>Yozib bo‘lgach, yechim bilan solishtiring</summary>
    <p>${e(stage.practice.replacementNote || 'Agar shu qiymat avval yozilgan bo‘lsa, uning qatorini almashtiring.')}</p>
    ${codeBlock(stage.practice.code)}<p>${f(stage.practice.result)}</p>
   </details>
   <h3>7. O‘zingizni tekshiring va ko‘p uchraydigan xato</h3>
   <ul class="magazin-checklist">${stage.checks.map(text => `<li>${f(text)}</li>`).join('')}</ul>
   <section class="magazin-expected-output" data-expected-output>
    <h3>Shunday chiqishi kerak</h3>
    <p>${e(stage.expectedIntro || (lessonId === 'lesson-01' ? 'Ikkala qatorni bajarganingizda:' : 'Kodni boshidan bajaring. Ism so‘ralganda Aziza deb yozing:'))}</p>
    <pre class="console magazin-result" aria-label="Kutilgan konsol natijasi">${e(stage.expected.join('\n'))}</pre>
   </section>
   <p><strong>Ko‘p uchraydigan xato.</strong> ${f(stage.mistake.text)}</p>
   <p>Xato yozilishi:</p>${codeBlock(stage.mistake.wrong)}
   <p>To‘g‘ri yozilishi:</p>${codeBlock(stage.mistake.right)}
   <h3>8. Uy vazifasi va keyingi dars</h3>
   <p>${f(stage.task)}</p>
   <details class="magazin-task-help">
    <summary>Uy vazifasiga yordam</summary><p>${f(stage.hint)}</p>
    <p><strong>O‘zingizni tekshiring:</strong> ${f(stage.taskExpected)}</p>
   </details>
   <p><strong>Keyingi qadam:</strong> ${f(stage.next)}</p>
   <details class="magazin-task-help" data-full-code>
    <summary>Dars oxirida to‘liq kod bilan solishtiring</summary>
    <p>Avval qadamlarni o‘zingiz yozib chiqing. So‘ng kodingizni quyidagi kod bilan solishtiring. Yashil belgi bugun qo‘shilgan yoki o‘zgargan qatorni bildiradi.</p>
    <section class="reading-code magazin-reading-code" aria-label="Loyiha kodi">
     <header class="magazin-code-toolbar">
      <span>JavaScript <small>· Bugungi loyiha kodi</small></span>
      <div><button type="button" class="ghost-button" data-magazin-copy>Nusxalash</button>
      </div>
     </header>
     <pre class="magazin-code" tabindex="0" aria-label="Loyihaning to‘liq JavaScript kodi"><code>${source.split('\n').map((line, i) => {
      const changed = stage.changedLines.includes(i + 1);
      return `<span class="magazin-code-line${changed ? ' is-new' : ''}"${changed ? ' data-new-line="true"' : ''}><span class="magazin-line-number" aria-hidden="true">${i + 1}</span><span class="magazin-line-marker" aria-hidden="true">${changed ? '+' : ' '}</span><span>${highlightJavaScript(line)}</span></span>`;
     }).join('\n')}</code></pre>
    </section>
    <p class="magazin-copy-status" role="status" aria-live="polite"></p>
   </details>
  </section>`;
 container.querySelector('[data-magazin-copy]').addEventListener('click', async () => {
  const status = container.querySelector('.magazin-copy-status');
  try {
   await navigator.clipboard.writeText(source);
   status.textContent = 'To‘liq kod nusxalandi.';
  } catch {
   status.textContent = 'Nusxalash amalga oshmadi. Kodni tanlab, Ctrl+C bosing.';
  }
 });
}
