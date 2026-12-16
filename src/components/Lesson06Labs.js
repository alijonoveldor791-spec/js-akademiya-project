// Scoped conversion laboratories adapted from the supplied lesson.
import {escapeHTML} from './lessonText.js';
import {bindConversionPractice} from './Lesson06Practice.js';
export function bindLesson06Labs(roots,{state,record,persist,onLearningChange,notify}){
 const byId=id=>roots.map(root=>root.querySelector('#'+CSS.escape(id))).find(Boolean);
 const queryAll=selector=>roots.flatMap(root=>[...root.querySelectorAll(selector)]);
    let sec1Mode = 'raw';
    function setSec1Mode(mode) {
      sec1Mode = mode;
      const btnRaw = byId('sec1BtnRaw');
      const btnNum = byId('sec1BtnNum');
      if (mode === 'raw') {
        btnRaw.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-rose-600 text-white transition';
        btnNum.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition';
      } else {
        btnNum.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white transition';
        btnRaw.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition';
      }
      updateSec1Sim();
    }

    function updateSec1Sim() {
      const v1 = byId('sec1In1').value;
      const v2 = byId('sec1In2').value;
      const exprEl = byId('sec1ExprLine');
      const valEl = byId('sec1OutVal');
      const typeEl = byId('sec1OutType');

      if (sec1Mode === 'raw') {
        const res = String(v1) + String(v2);
        exprEl.textContent = `"${v1}" + "${v2}"`;
        valEl.textContent = `"${res}"`;
        valEl.className = 'text-2xl sm:text-3xl font-mono font-extrabold text-rose-400 mb-1';
        typeEl.textContent = 'Ma’lumot turi: string';
      } else {
        const res = Number(v1) + Number(v2);
        exprEl.textContent = `Number("${v1}") + Number("${v2}")`;
        valEl.textContent = String(res);
        valEl.className = 'text-2xl sm:text-3xl font-mono font-extrabold text-emerald-400 mb-1';
        typeEl.textContent = 'Ma’lumot turi: number';
      }
    }

    // =========================================================================
    // SECTION 4: LAB 1 — Number() CONVERTER
    // =========================================================================
    function setLab1Preset(val) {
      byId('lab1Input').value = val;
      updateLab1();
    }
    function updateLab1() {
      const raw = byId('lab1Input').value;
      const num = Number(raw);
      byId('lab1OrigVal').textContent = `${JSON.stringify(raw)}`;
      byId('lab1ConvVal').textContent = String(num);
      byId('lab1ConvVal').className = Number.isNaN(num)
        ? 'text-xl font-mono font-bold text-rose-400 mb-1'
        : 'text-xl font-mono font-bold text-emerald-400 mb-1';
      byId('lab1CodePreview').textContent =
`let matn = "${raw}";
let son = Number(matn);
console.log(son); // ${num}`;
      byId('lab1StatusNote').textContent = Number.isNaN(num)
        ? 'Diqqat: Qiymatni haqiqiy songa aylantirib bo‘lmadi (NaN).'
        : 'Qiymat Number turiga aylantirildi.';
      byId('lab1StatusNote').className = Number.isNaN(num)
        ? 'text-xs font-medium text-rose-400'
        : 'text-xs font-medium text-emerald-400';
    }

    // =========================================================================
    // SECTION 5: RADIX LABORATORY
    // =========================================================================
    let currentRadix = 2;
    function setRadix(r) {
      currentRadix = r;
      [2, 8, 10, 16].forEach(val => {
        const btn = byId(`radBtn-${val}`);
        btn.className = val === r
          ? 'rad-btn py-2.5 rounded-xl bg-purple-600 text-white font-mono text-xs font-bold'
          : 'rad-btn py-2.5 rounded-xl bg-surface border border-borderLine text-slate-300 font-mono text-xs font-bold';
      });
      updateRadixLab();
    }
    function updateRadixLab() {
      const val = byId('radixInput').value;
      const res = parseInt(val, currentRadix);
      byId('radixCodeLine').textContent = `parseInt("${val}", ${currentRadix})`;
      byId('radixResultVal').textContent = String(res);
    }

    // =========================================================================
    // SECTION 6: FUEL CALCULATOR
    // =========================================================================
    function updateFuelCalc() {
      const km = Number(byId('fuelDistSlider').value);
      const rate = Number(byId('fuelRateSlider').value);
      const total = Number(((km / 100) * rate).toFixed(2));

      byId('fuelDistLabel').textContent = `${km} km`;
      byId('fuelRateLabel').textContent = `${rate} litr`;
      byId('fuelOutBadge').textContent = `${total} litr`;
      byId('fuelResultBig').textContent = `${total} litr`;
      byId('fuelCodeBlock').textContent =
`let sarf = parseFloat("${rate} litr");
let masofa = parseFloat("${km} km");
console.log(masofa / 100 * sarf); // ${total}`;
    }

    // =========================================================================
    // SECTION 8: LAB 2 — UNIVERSAL CONVERTER
    // =========================================================================
    function setLab2Preset(val) {
      byId('lab2Input').value = val;
      updateLab2();
    }
    function updateLab2() {
      const x = byId('lab2Input').value;
      const rNum = Number(x);
      const rInt = parseInt(x, 10);
      const rFlt = parseFloat(x);
      const rPlus = +x;

      const setCard = (idRes, idTag, val) => {
        const isBad = Number.isNaN(val);
        byId(idRes).textContent = String(val);
        byId(idRes).className = isBad
          ? 'text-xl font-mono font-extrabold text-rose-400 mb-1'
          : 'text-xl font-mono font-extrabold text-emerald-400 mb-1';
        byId(idTag).textContent = isBad ? 'Aylantirib bo‘lmadi' : 'Sonli natija';
        byId(idTag).className = isBad ? 'text-[11px] text-rose-300' : 'text-[11px] text-emerald-300';
      };

      setCard('lab2ResNum', 'lab2TagNum', rNum);
      setCard('lab2ResInt', 'lab2TagInt', rInt);
      setCard('lab2ResFlt', 'lab2TagFlt', rFlt);
      setCard('lab2ResPlus', 'lab2TagPlus', rPlus);

      byId('lab2CodeBlock').textContent =
`let x = "${x}";
console.log(Number(x));
console.log(parseInt(x, 10));
console.log(parseFloat(x));
console.log(+x);`;
      byId('lab2ConsoleOut').innerHTML = `${rNum}<br>${rInt}<br>${rFlt}<br>${rPlus}`;
    }

    // =========================================================================
    // SECTION 9: LAB 3 — PROMPT() SIMULATOR
    // =========================================================================
    function runPromptSim(isOk) {
      const raw = isOk ? byId('promptSimInput').value : null;
      const num = Number(raw);
      byId('promptRawOut').textContent = raw === null ? 'null' : `"${raw}"`;
      byId('promptRawType').textContent = `typeof: ${typeof raw}`;
      byId('promptPlusOneOut').textContent = String(num + 1);
      byId('promptNumNote').textContent = raw === null ? 'Number(null) + 1 = 0 + 1' : `Number("${raw}") + 1`;
    }

    // =========================================================================
    // SECTION 10: HTML INPUT INSPECTOR
    // =========================================================================
    function updateSec10Inspector() {
      const inp = byId('sec10LiveInput');
      const v = inp.value;
      const vAsNum = inp.valueAsNumber;
      const nVal = Number(v);
      byId('sec10ValOut').textContent = `"${v}" (${typeof v})`;
      byId('sec10AsNumOut').textContent = `${vAsNum} (${typeof vAsNum})`;
      byId('sec10NumValOut').textContent = `${nVal} (${typeof nVal})`;
    }

    // =========================================================================
    // SECTION 12: LAB 4 — VALIDATION GRADE CHECKER
    // =========================================================================
    function setLab4Preset(val) {
      byId('lab4Input').value = val;
      updateLab4();
    }
    function updateLab4() {
      const matn = byId('lab4Input').value;
      const notEmpty = matn.trim() !== '';
      const ball = Number(matn);
      const isFin = notEmpty && Number.isFinite(ball);
      const inRange = isFin && ball >= 0 && ball <= 100;

      const setChk = (id, ok, text) => {
        const el = byId(id);
        el.textContent = (ok ? '✓ ' : '✕ ') + text;
        el.className = ok
          ? 'px-3.5 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
          : 'px-3.5 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300';
      };

      setChk('lab4Chk1', notEmpty, 'Maydon bo‘sh emas');
      setChk('lab4Chk2', isFin, 'Chekli songa aylantirildi');
      setChk('lab4Chk3', inRange, '0–100 oralig‘ida');

      const badge = byId('lab4GradeBadge');
      const status = byId('lab4StatusText');
      const big = byId('lab4ScoreBig');
      const card = byId('lab4ResultCard');

      if (!notEmpty) {
        badge.textContent = 'Ball kiritilmadi!';
        badge.className = 'text-sm font-bold text-rose-400';
        status.textContent = 'Maydon bo‘sh qolgan';
        big.textContent = '—';
        big.className = 'text-3xl font-mono font-extrabold text-rose-400';
        card.className = 'bg-surface border border-rose-500/40 rounded-xl p-5 flex items-center justify-between';
      } else if (!isFin) {
        badge.textContent = "To'g'ri son kiriting!";
        badge.className = 'text-sm font-bold text-rose-400';
        status.textContent = 'Chekli son emas (NaN yoki Infinity)';
        big.textContent = 'NaN';
        big.className = 'text-3xl font-mono font-extrabold text-rose-400';
        card.className = 'bg-surface border border-rose-500/40 rounded-xl p-5 flex items-center justify-between';
      } else if (!inRange) {
        badge.textContent = "Ball 0 dan 100 gacha bo'lishi kerak!";
        badge.className = 'text-sm font-bold text-amber-400';
        status.textContent = 'Chegaradan tashqari qiymat';
        big.textContent = String(ball);
        big.className = 'text-3xl font-mono font-extrabold text-amber-400';
        card.className = 'bg-surface border border-amber-500/40 rounded-xl p-5 flex items-center justify-between';
      } else {
        const label = ball >= 86 ? 'A’lo' : ball >= 71 ? 'Yaxshi' : ball >= 56 ? 'Qoniqarli' : 'Qoniqarsiz';
        badge.textContent = label;
        badge.className = 'text-sm font-bold text-emerald-400';
        status.textContent = 'Qabul qilingan ball';
        big.textContent = String(ball);
        big.className = 'text-3xl font-mono font-extrabold text-emerald-400';
        card.className = 'bg-surface border border-emerald-500/40 rounded-xl p-5 flex items-center justify-between';
      }
    }

    // =========================================================================
    // SECTION 13: LAB 5 — OPERATORS & STRINGS
    // =========================================================================
    function updateLab5() {
      const a = byId('lab5StrA').value;
      const b = byId('lab5StrB').value;
      const ops = [
        { op: '+', val: a + b },
        { op: '-', val: a - b },
        { op: '*', val: a * b },
        { op: '/', val: a / b },
        { op: '%', val: a % b },
        { op: '**', val: a ** b },
      ];
      byId('lab5TableBody').innerHTML = ops.map(item => {
        const isStr = typeof item.val === 'string';
        const formatted = isStr ? `"${item.val}"` : String(item.val);
        return `<tr>
          <td class="py-2.5 px-4 text-amber-400 font-bold">${item.op}</td>
          <td class="py-2.5 px-4 ${isStr ? 'text-blue-400' : 'text-emerald-400'} font-bold">${escapeHTML(formatted)}</td>
          <td class="py-2.5 px-4 text-slate-400">${typeof item.val}</td>
        </tr>`;
      }).join('');
    }

    // =========================================================================
    // SECTION 14: ERRORS LABORATORY (7 ERRORS)
    // =========================================================================
    const errorsData = [
      {
        num: 1,
        title: 'Xato №1. Matnlarni qo‘shish',
        badCode: 'let a = "25";\nlet b = "15";\nconsole.log(a + b);',
        problem: 'Natija "2515" bo‘ladi. 40 chiqishi kerak.',
        fixExplain: 'Matnlarni qo‘shishdan oldin Number() funksiyasi bilan songa aylantirish kerak.',
        goodCode: 'let a = Number("25");\nlet b = Number("15");\nconsole.log(a + b); // 40'
      },
      {
        num: 2,
        title: 'Xato №2. Kasr qismini yo‘qotish',
        badCode: 'let vazn = parseInt("65.8 kg", 10);\nconsole.log(vazn);',
        problem: '65 chiqadi. 65.8 kerak edi.',
        fixExplain: 'Kasrli qismni saqlab qolish uchun parseInt() o‘rniga parseFloat() ishlatiladi.',
        goodCode: 'let vazn = parseFloat("65.8 kg");\nconsole.log(vazn); // 65.8'
      },
      {
        num: 3,
        title: 'Xato №3. O‘lchov birligini aylantirish',
        badCode: 'console.log(Number("120px"));',
        problem: 'Natija NaN.',
        fixExplain: 'Number() oxiridagi "px" belgisini qabul qilmaydi. Boshidagi sonni ajratish uchun parseInt() qo‘llang.',
        goodCode: 'console.log(parseInt("120px", 10)); // 120'
      },
      {
        num: 4,
        title: 'Xato №4. Vergul bilan yozilgan kasr',
        badCode: 'console.log(Number("3,14"));',
        problem: 'Natija NaN.',
        fixExplain: 'JavaScriptda kasr nuqta (.) bilan yoziladi. Avval vergulni nuqtaga almashtirish kerak.',
        goodCode: 'console.log(Number("3,14".replace(",", "."))); // 3.14'
      },
      {
        num: 5,
        title: 'Xato №5. NaN qiymatini noto‘g‘ri tekshirish',
        badCode: 'let son = Number("Salom");\nconsole.log(son === NaN);',
        problem: 'Natija false.',
        fixExplain: 'NaN o‘ziga ham teng emas (NaN === NaN -> false). Uni tekshirish uchun Number.isNaN() ishlatiladi.',
        goodCode: 'let son = Number("Salom");\nconsole.log(Number.isNaN(son)); // true'
      },
      {
        num: 6,
        title: 'Xato №6. Bo‘sh qiymatni qabul qilish',
        badCode: 'let son = Number("");\nconsole.log(son);',
        problem: '0 chiqadi, ammo foydalanuvchi son kiritmagan.',
        fixExplain: 'Number() chaqirishdan avval matn.trim() === "" shartini tekshirish zarur.',
        goodCode: 'let matn = "";\nif (matn.trim() === "") {\n  console.log("Son kiritilmadi!");\n}'
      },
      {
        num: 7,
        title: 'Xato №7. Yaxlitlash bilan adashtirish',
        badCode: 'console.log(parseInt("19.99", 10));',
        problem: '19 chiqadi, 20 kerak edi.',
        fixExplain: 'parseInt() yaxlitlamaydi, kasr qismini kesib tashlaydi. Yaxlitlash uchun Math.round(Number("19.99")) kerak.',
        goodCode: 'console.log(Math.round(Number("19.99"))); // 20'
      }
    ];

    function initErrorsLab() {
      const container = byId('errorsLabContainer');
      container.innerHTML = errorsData.map(err => `
        <div class="bg-[#0b101b] border border-borderLine rounded-2xl p-5">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 class="font-bold text-white text-sm sm:text-base">${err.title}</h3>
            <button data-event-click="toggleErrorSolution(${err.num})" class="px-3.5 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/35 border border-blue-500/40 text-blue-300 text-xs font-semibold transition">
              To‘g‘ri yechimni ko‘rish
            </button>
          </div>
          <pre class="bg-surface border border-rose-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-rose-300 mb-2 overflow-x-auto">${err.badCode}</pre>
          <p class="text-xs text-slate-400">${err.problem}</p>
          <div id="errFix-${err.num}" class="hidden mt-4 pt-4 border-t border-borderLine">
            <p class="text-xs sm:text-sm text-emerald-300 mb-2">✓ ${err.fixExplain}</p>
            <pre class="bg-surface border border-emerald-500/30 rounded-xl p-3.5 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto">${err.goodCode}</pre>
          </div>
        </div>
      `).join('');
    }

    // =========================================================================
    // SECTION 15: SMART CALCULATOR WIDGET
    // =========================================================================
    let scOp = '+';
    function setSmartCalcOp(op) {
      scOp = op;
      queryAll('.sc-op-btn').forEach(btn => {
        btn.className = btn.id === `scOp-${op}`
          ? 'sc-op-btn py-2 px-3 rounded-xl bg-blue-600 text-white font-mono text-xs font-bold'
          : 'sc-op-btn py-2 px-3 rounded-xl bg-surface border border-borderLine text-slate-300 font-mono text-xs font-bold';
      });
      updateSmartCalc();
    }
    function resetSmartCalc() {
      byId('scInputA').value = '125';
      byId('scInputB').value = '25';
      setSmartCalcOp('+');
    }
    function updateSmartCalc() {
      const rawA = byId('scInputA').value;
      const rawB = byId('scInputB').value;
      const exprEl = byId('scExprDisplay');
      const resEl = byId('scResultDisplay');
      const codeEl = byId('scCodePreview');

      exprEl.textContent = `${rawA || '""'} ${scOp} ${rawB || '""'}`;
      codeEl.textContent =
`let a = Number(${JSON.stringify(rawA)});
let b = Number(${JSON.stringify(rawB)});
console.log(a ${scOp} b);`;

      if (rawA.trim() === '' || rawB.trim() === '') {
        resEl.textContent = 'Sonlarni kiriting!';
        resEl.className = 'text-xl sm:text-2xl font-mono font-extrabold text-amber-400';
        return;
      }
      const a = Number(rawA);
      const b = Number(rawB);
      if (!Number.isFinite(a) || !Number.isFinite(b)) {
        resEl.textContent = "To'g'ri son kiriting!";
        resEl.className = 'text-xl sm:text-2xl font-mono font-extrabold text-rose-400';
        return;
      }
      if ((scOp === '/' || scOp === '%') && b === 0) {
        resEl.textContent = 'Nolga bo‘lish mumkin emas!';
        resEl.className = 'text-xl sm:text-2xl font-mono font-extrabold text-rose-400';
        return;
      }
      let ans = 0;
      if (scOp === '+') ans = a + b;
      if (scOp === '-') ans = a - b;
      if (scOp === '*') ans = a * b;
      if (scOp === '/') ans = Number((a / b).toFixed(6));
      if (scOp === '%') ans = a % b;
      if (scOp === '**') ans = a ** b;

      resEl.textContent = String(ans);
      resEl.className = 'text-3xl sm:text-4xl font-mono font-extrabold text-emerald-400';
    }

    // =========================================================================
    // SECTION 16: 12 PRACTICE TASKS
    // =========================================================================
    function checkSmartMarket() {
      const val = Number(byId('smartMarketInput').value);
      const fb = byId('smartMarketFeedback');
      fb.classList.remove('hidden');
      const correct = 7925000;
      if (val === correct) {
        fb.innerHTML = `<div class="text-emerald-400 font-bold mb-1">✓ Tabriklaymiz! To‘g‘ri hisobladingiz: 7 925 000 so‘m</div>
          <pre class="text-slate-300 font-mono text-xs overflow-x-auto mt-2">let narx = parseFloat("4500000 so'm"); // 4500000
let miqdor = parseInt("2 dona", 10);   // 2
let chegirma = parseFloat("12.5%");    // 12.5
let yetkazish = parseFloat("50000 so'm"); // 50000

let jami = narx * miqdor;              // 9000000
let chegirmaSumma = jami * chegirma / 100; // 1125000
let yakuniy = jami - chegirmaSumma + yetkazish; // 7925000</pre>`;
      } else {
        fb.innerHTML = `<div class="text-amber-400 font-bold mb-1">Kiritilgan javob: ${val || 0}. Qayta urinib ko‘ring!</div>
          <p class="text-slate-400">Maslahat: (4 500 000 × 2) dan 12.5% chegirmani ayiring va 50 000 so‘m yetkazib berish narxini qo‘shing.</p>`;
      }
    }

    // =========================================================================
    // SECTION 20: MASTERY CHECKLIST
    // =========================================================================
    const masteryItems = [
      'String va Number o‘rtasidagi farqni bilaman.',
      'Number() funksiyasidan foydalana olaman.',
      'parseInt() yordamida butun sonni ajrata olaman.',
      'parseFloat() yordamida kasrli sonni ajrata olaman.',
      'Unary plus operatorini tushunaman.',
      'prompt() orqali ma’lumot qabul qila olaman.',
      'HTML input maydonidan qiymat ola olaman.',
      'NaN qiymatini tekshira olaman.',
      'Bo‘sh va noto‘g‘ri qiymatlarni aniqlay olaman.',
      'Mustaqil hisoblash dasturini yarata olaman.'
    ];

    function initMastery() {
      const box = byId('masteryChecklist');
      box.innerHTML = masteryItems.map((text, idx) => `
        <label class="flex items-center gap-3 p-3.5 rounded-xl bg-[#0b101b] hover:bg-surfaceAlt border border-borderLine cursor-pointer transition">
          <input type="checkbox" data-event-change="updateMasteryProgress()" ${(state.labStorage.lesson06Mastery||[]).includes(idx)?'checked':''} class="mastery-chk w-4 h-4 accent-emerald-500 rounded" />
          <span class="text-xs sm:text-sm text-slate-200">${text}</span>
        </label>
      `).join('');
    }
    function updateMasteryProgress() {
      const chks = queryAll('.mastery-chk');
      let checked = 0;
      chks.forEach(c => { if (c.checked) checked++; });
      const pct = Math.round((checked / chks.length) * 100);
      byId('masteryPctBadge').textContent = `Mavzuni o‘zlashtirish: ${pct}%`;
      byId('masteryBarFill').style.width = pct + '%';
      state.labStorage.lesson06Mastery=[...chks].flatMap((c,i)=>c.checked?[i]:[]);persist();
    }

    // =========================================================================
    // SECTION 21: GLOSSARY
    // =========================================================================
    const glossaryData = [
      ['String', 'Matnli ma’lumot'],
      ['Number', 'Sonli ma’lumot'],
      ['Type Conversion', 'Ma’lumot turini o‘zgartirish'],
      ['Type Coercion', 'Avtomatik tur o‘zgarishi'],
      ['Parsing', 'Qiymatni tahlil qilib ajratish'],
      ['Integer', 'Butun son'],
      ['Floating-point', 'Suzuvchi nuqtali son'],
      ['NaN', 'Yaroqsiz sonli natija'],
      ['Radix', 'Sanoq tizimining asosi'],
      ['Input', 'Ma’lumot kiritish maydoni'],
      ['Output', 'Chiqariladigan natija'],
      ['Validation', 'Ma’lumotni tekshirish'],
      ['Unary operator', 'Bitta operandli operator'],
      ['Concatenation', 'Matnlarni birlashtirish']
    ];

    function renderGlossary(list) {
      byId('glossaryTableBody').innerHTML = list.map(([en, uz]) => `
        <tr class="hover:bg-surfaceAlt transition">
          <td class="py-2.5 px-4 font-mono font-bold text-blue-300">${en}</td>
          <td class="py-2.5 px-4 text-slate-200">${uz}</td>
        </tr>
      `).join('');
    }
    function filterGlossary() {
      const q = byId('glossarySearch').value.toLowerCase();
      renderGlossary(glossaryData.filter(([en, uz]) => en.toLowerCase().includes(q) || uz.toLowerCase().includes(q)));
    }

    // =========================================================================

 const practiceActions=bindConversionPractice(roots[1],{state,record,persist,onLearningChange});
 const toggleErrorSolution=index=>byId('errFix-'+index).classList.toggle('hidden');
 const copyCode=async button=>{try{await navigator.clipboard.writeText(button.closest('.code-box').querySelector('pre').textContent);notify('Kod nusxalandi');}catch{notify('Kodni belgilab, Ctrl+C yordamida nusxalang.');}};
 const actions={setSec1Mode,updateSec1Sim,setLab1Preset,updateLab1,setRadix,updateRadixLab,updateFuelCalc,setLab2Preset,updateLab2,runPromptSim,updateSec10Inspector,setLab4Preset,updateLab4,updateLab5,initErrorsLab,setSmartCalcOp,resetSmartCalc,updateSmartCalc,checkSmartMarket,initMastery,updateMasteryProgress,renderGlossary,filterGlossary,...practiceActions,toggleErrorSolution,copyCode};
 for(const root of roots)for(const type of ['click','input','change'])root.addEventListener(type,event=>{
  const target=event.target.closest('[data-event-'+type+']');if(!target||!root.contains(target))return;
  const [,name,args]=target.getAttribute('data-event-'+type).match(/^(\w+)\((.*)\)$/)||[];
  if(!Object.hasOwn(actions,name))return;
  const values=args==='this'?[target]:JSON.parse('['+args.replaceAll("'",'"')+']');
  actions[name](...values);
 });
 for(const initialize of [updateSec1Sim,updateLab1,updateRadixLab,updateFuelCalc,updateLab2,updateSec10Inspector,updateLab4,updateLab5,initErrorsLab,updateSmartCalc,initMastery,updateMasteryProgress])initialize();
 renderGlossary(glossaryData);
}
