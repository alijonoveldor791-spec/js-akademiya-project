import { escapeHTML as e, formatInlineJS as f, highlightJavaScript } from './lessonText.js';

export function renderConditionalTask(task,index,checked=false) {
 const code=value=>`<pre class="code-sample"><code>${highlightJavaScript(value)}</code></pre>`;
 return `<article class="exercise-card">
 <h3>${e(task.level)}</h3><p><b>Masala sharti.</b> ${f(task.task)}</p>
 <p><b>Berilganlar:</b> ${f(task.given)}</p>
 <p><b>Chiqarish:</b> ${f(task.output)}</p>
 ${task.starter?`<p><b>Tuzatiladigan kod:</b></p>${code(task.starter)}`:''}
 ${task.trace?`<p><b>Kuzatiladigan kod:</b></p>${code(task.solution)}<p>Har bir if uchun: oldingi qiymat → shart natijasi → yangi qiymat tartibida yozing. Alohida if larni else if bilan almashtirsangiz, natija qanday o‘zgaradi?</p>`:''}
 <p><b>Namuna kirish → kutilgan natija:</b> ${e(task.samples)}</p>
 <details><summary>Yordam</summary><p>${f(task.hint)}</p></details>
 <details><summary>Yechimni ko‘rish</summary><div data-protected-solution>${code(task.solution)}</div></details>
 ${index!==undefined?`<label class="practice-task"><input type="checkbox" data-practice="${index}" ${checked?'checked':''}><span>Mashqni bajardim va natijalarni tekshirdim</span></label>`:''}
 </article>`;
}
