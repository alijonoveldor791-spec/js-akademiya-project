import { attachCodeEditor, highlightJavaScript } from './CodeEditor.js';
import { escapeHTML as e } from './LessonViewer.js';
import { formatInlineJS as f } from './lessonText.js';
import { createExecution } from './codeRunner.js';
import { equalResult, validateInput } from '../services/exerciseChecker.js';
import { conditionalGroups, validConditionalInput } from '../data/exercises/conditionals.js';
import { getSourceMeta, renderExerciseDiagram } from './ExerciseVisuals.js';
export function renderExercises(container, exercises, state, onChange) {
    container.replaceChildren();
    if (!exercises.length) { container.innerHTML = '<p class="tip">Bu darsdagi vazifalar — qo‘shimcha amaliy mashqlar (manba kitobidan alohida). Amaliyot bo‘limidagi topshiriqlarni mustaqil bajaring.</p>'; return; }
    const grouped=exercises.every(exercise=>exercise.lessonId==='lesson-10'&&exercise.hints);
    const intro = document.createElement('p'); intro.className = 'tip'; intro.innerHTML = f(grouped?'Osondan qiyinga qarab 7 guruhda ishlang. Har guruhda boshqa vaziyatga oid misol bor. Starterdagi function solve va return qatorlari tayyor: ularni yozish yoki o‘zgartirish shart emas. Faqat ko‘rsatilgan joyda if / else bilan natija o‘zgaruvchilariga qiymat bering. Bir necha javobni ro‘yxatga yig‘ish ham tayyor. Funksiya va massivlar keyingi darslarda o‘rganiladi.':'Avval formulani qog‘ozda sinang. Tekshiruvchi solve nomli funksiyani chaqiradi: parametrlar — berilganlar, return — javob. Bu kichik o‘ram; funksiya mavzusi 17-darsda batafsil o‘rganiladi. Natijani console.log emas, return bilan qaytaring.'); container.append(intro);
    const groupMounts=new Map();
    if(grouped){
        exercises=[...exercises].sort((a,b)=>Number(a.id.slice(2))-Number(b.id.slice(2)));
        for(const group of conditionalGroups){
            const members=exercises.filter(exercise=>{const n=Number(exercise.id.slice(2));return n>=group.first&&n<=group.last;});
            if(!members.length)continue;
            const range=`IF${String(group.first).padStart(2,'0')}–IF${String(group.last).padStart(2,'0')}`;
            const section=document.createElement('section');section.className='conditional-exercise-group';section.dataset.ifGroup=range;
            const headingId=`if-group-${group.first}`;section.setAttribute('aria-labelledby',headingId);
            section.innerHTML=`<header class="panel"><div class="visual-kicker">${e(range)}</div><h2 id="${headingId}">${e(group.title)}</h2><p>${f(group.intro)}</p><p>${f(group.example)}</p><pre class="code-sample"><code>${highlightJavaScript(group.code)}</code></pre></header>`;
            container.append(section);for(const member of members)groupMounts.set(member.id,section);
        }
    }
    exercises.forEach((exercise,index) => {
        const displayLabel=exercise.lessonId==='lesson-05'?`${index+1}-masala`:exercise.id;
        const card = document.createElement('article'); card.className = 'panel exercise-card'; card.dataset.exercise = exercise.id;
        const result = state.exerciseResults[exercise.id];
        const sourceMeta = exercise.lessonId==='lesson-05'?{badge:'Amaliy masala'}:getSourceMeta(exercise.id);
        card.innerHTML = `<div class="between"><div><span class="visual-kicker">${e(sourceMeta.badge)}</span><h3>${e(displayLabel)}${exercise.title ? ' · ' + e(exercise.title) : ''}</h3></div><span class="exercise-status">${result?.passed ? '✓ Yechilgan' : 'Mustaqil yeching'}</span></div><p>${f(exercise.statement)}</p><div class="formula">${f(exercise.formula)}</div><div class="ex-diagram-mount">${renderExerciseDiagram(exercise, exercise.tests[0].args)}</div><details><summary>Bosqichma-bosqich yo‘riqnoma va algoritm</summary><ol>${exercise.steps.map(x => `<li>${f(x)}</li>`).join('')}</ol></details><p>Namuna: <code>${e(JSON.stringify(exercise.tests[0].args))}</code> → <code>${e(JSON.stringify(exercise.tests[0].expected))}</code></p><div class="test-inputs">${exercise.inputs.map((field, i) => `<label>${e(field.name)} ${field.integer ? '(butun son)' : ''}${field.min !== undefined ? ` ≥ ${field.min}` : ''}${field.max !== undefined ? ` ≤ ${field.max}` : ''}<input type="number" step="${field.integer ? '1' : 'any'}" data-input="${i}" value="${exercise.tests[0].args[i]}" aria-label="${e(displayLabel + ' ' + field.name)}"></label>`).join('')}</div><label class="search-label">Mustaqil yechim — JavaScript</label><textarea class="editor exercise-editor" spellcheck="false" aria-label="${e(displayLabel)} yechimi">${e(state.exerciseDrafts[exercise.id] ?? exercise.starter)}</textarea><div class="exercise-actions"><button class="primary-button" data-action="check">Tekshirish</button><button class="ghost-button" data-action="stop">To‘xtatish</button><button class="ghost-button" data-action="reset">Kodni tiklash</button><button class="ghost-button" data-action="solution" ${result?.attempts ? '' : 'disabled'}>Yechimni ko‘rsatish</button></div><p class="muted">Avval o‘zingiz urinib «Tekshirish»ni bosing. So‘ng namunaviy yechimni ochishingiz mumkin.</p><pre class="code-sample hidden" data-solution></pre><pre class="console" role="status">${result?.passed ? 'Barcha avtomatik sinovlar o‘tgan.' : 'Natija hali tekshirilmagan.'}</pre>`;
        if(exercise.hints){
            const guidance=card.querySelector('details');
            const help=document.createElement('div');help.className='exercise-hints';
            help.innerHTML=exercise.hints.map((hint,i)=>`<details data-hint-stage="${i+1}"><summary>${i+1}-bosqichli yordam: ${i===0?'qanday boshlaymiz?':'shartni qanday tuzamiz?'}</summary><p>${f(hint)}</p></details>`).join('');
            guidance.before(help);
            const sample=guidance.nextElementSibling;
            const example=exercise.tests[0];
            const inputText=exercise.inputs.map((field,i)=>`${field.name} = ${example.args[i]}`).join(', ');
            const values=Array.isArray(example.expected)?example.expected:[example.expected];
            sample.innerHTML=`<b>Kirish namunasi:</b> <code>${e(inputText)}</code><br><b>Chiqish namunasi:</b> <code>${e(values.map((value,i)=>`${exercise.outputNames[i]} = ${JSON.stringify(value)}`).join('; '))}</code>`;
        }
        const editor = card.querySelector('textarea'), output = card.querySelector('.console'), check = card.querySelector('[data-action="check"]'), solution = card.querySelector('[data-action="solution"]'), diagramMount = card.querySelector('.ex-diagram-mount'); let execution = null;
        attachCodeEditor(editor);
        card.querySelectorAll('[data-input]').forEach(inp => inp.addEventListener('input', () => {
            const vals = [...card.querySelectorAll('[data-input]')].map(x => Number(x.value));
            if (vals.every(v => Number.isFinite(v))) diagramMount.innerHTML = renderExerciseDiagram(exercise, vals);
        }));
        editor.oninput = () => { state.exerciseDrafts[exercise.id] = editor.value; onChange(); };
        const show = () => { const code = card.querySelector('[data-solution]'); code.innerHTML = highlightJavaScript(exercise.solution); code.classList.toggle('hidden'); }; solution.onclick = show;
        check.onclick = () => {
            execution?.stop();
            const raw = [...card.querySelectorAll('[data-input]')].map(x => x.value.trim()); const args = raw.map(Number);
            if (raw.some(x => !x) || !validateInput(args, exercise.inputs)) { output.textContent = 'Noto‘g‘ri kiritish: son turi va ko‘rsatilgan chegaralarni tekshiring.'; return; }
            if (exercise.id.startsWith('For') && exercise.inputs[0]?.name === 'a' && exercise.inputs[1]?.name === 'b' && (args[1] < args[0] || (exercise.id === 'For3' && args[0] === args[1]) || args[1] - args[0] > 10000)) { output.textContent = exercise.id === 'For3' ? 'a < b va oraliq uzunligi 10 000 dan oshmasin.' : 'a ≤ b va oraliq uzunligi 10 000 dan oshmasin.'; return; }
            if (!validConditionalInput(exercise.id,args)) { output.textContent = 'Kiritilgan qiymatlar masala shartiga mos emas. Tenglik, farqli son yoki nuqtalar haqidagi talablarni tekshiring.'; return; }
            const tests = exercise.tests; check.disabled = true; output.textContent = 'Sinovlar bajarilmoqda…';
            const previous = state.exerciseResults[exercise.id] || {};
            state.exerciseResults[exercise.id] = { ...previous, attempts: (Number(previous.attempts) || 0) + 1 }; solution.disabled = false; onChange();
            const finish = (passed, text) => { check.disabled = false; output.textContent = text; const old = state.exerciseResults[exercise.id]; state.exerciseResults[exercise.id] = { ...old, passed, correctAttempts: (Number(old.correctAttempts) || 0) + (passed ? 1 : 0), wrongAttempts: (Number(old.wrongAttempts) || 0) + (passed ? 0 : 1), lastAt: new Date().toISOString(), lastMessage: text }; card.querySelector('.exercise-status').textContent = passed ? '✓ Yechilgan' : 'Qayta urinib ko‘ring'; onChange(); };
            execution = createExecution({
                source: editor.value, mode: 'check', tests, timeout: 2500, onMessage: m => {
                    if (m.type === 'error' || m.type === 'timeout') finish(false, m.text);
                    if (m.type === 'results') {
                        const rows = tests.map((test, i) => ({ pass: equalResult(m.actual[i], test.expected), text: `${i + 1}. Kirish ${JSON.stringify(test.args)} → ${JSON.stringify(m.actual[i])}; kutilgan ${JSON.stringify(test.expected)}` }));
                        const passed = rows.every(x => x.pass); finish(passed, rows.map(x => (x.pass ? '✓ ' : '✕ ') + x.text).join('\n') + `\n${passed ? 'Barcha sinovlar o‘tdi!' : 'Formulani va return qiymatini tekshiring.'}`);
                        // Learner-selected valid input gets a separate run after reference cases.
                        execution = createExecution({ source: editor.value, mode: 'check', tests: [{ args }], timeout: 2500, onMessage: custom => { if (custom.type === 'results') output.textContent += '\nSizning kiritishingiz: ' + JSON.stringify(args) + ' → ' + JSON.stringify(custom.actual[0]); } });
                    }
                }
            });
        };
        card.querySelector('[data-action="stop"]').onclick = () => { execution?.stop(); check.disabled = false; output.textContent += '\nTekshiruv to‘xtatildi.'; };
        card.querySelector('[data-action="reset"]').onclick = () => { editor.value = exercise.starter; state.exerciseDrafts[exercise.id] = editor.value; onChange(); };
        (groupMounts.get(exercise.id)||container).append(card);
    });
}
