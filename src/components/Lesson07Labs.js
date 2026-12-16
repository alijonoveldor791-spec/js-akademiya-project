// Math labs use local state and references scoped to the three lesson panels.
import {bindMathPractice} from './Lesson07Practice.js';
export function bindLesson07Labs(roots,{state,record,persist,onLearningChange}){
 const byId=id=>roots.map(root=>root.querySelector('#'+CSS.escape(id))).find(Boolean);
 const queryAll=selector=>roots.flatMap(root=>[...root.querySelectorAll(selector)]);
    const mindMapGroups = [
      { title: 'Konstantalar (8 ta)', color: 'sky', items: ['Math.PI', 'Math.E', 'Math.SQRT2', 'Math.SQRT1_2', 'Math.LN2', 'Math.LN10', 'Math.LOG2E', 'Math.LOG10E'] },
      { title: 'Yaxlitlash (4 ta)', color: 'emerald', items: ['Math.round()', 'Math.ceil()', 'Math.floor()', 'Math.trunc()'] },
      { title: 'Modul, Ishora, Min/Max (4 ta)', color: 'amber', items: ['Math.abs()', 'Math.sign()', 'Math.max()', 'Math.min()'] },
      { title: 'Daraja, Ildiz & Random (4 ta)', color: 'indigo', items: ['Math.pow()', 'Math.sqrt()', 'Math.cbrt()', 'Math.random()'] },
      { title: 'Trigonometriya (7 ta)', color: 'fuchsia', items: ['Math.sin()', 'Math.cos()', 'Math.tan()', 'Math.asin()', 'Math.acos()', 'Math.atan()', 'Math.atan2()'] },
      { title: 'Logarifm & Eksponent (6 ta)', color: 'cyan', items: ['Math.log()', 'Math.log2()', 'Math.log10()', 'Math.log1p()', 'Math.exp()', 'Math.expm1()'] },
      { title: 'Giperbolik (6 ta)', color: 'rose', items: ['Math.sinh()', 'Math.cosh()', 'Math.tanh()', 'Math.asinh()', 'Math.acosh()', 'Math.atanh()'] },
      { title: 'Bit, Aniqlik & Qo‘shimcha (5 ta)', color: 'teal', items: ['Math.clz32()', 'Math.fround()', 'Math.f16round()', 'Math.hypot()', 'Math.imul()'] },
    ];

    function buildMindMap() {
      const grid = byId('mindMapGrid');
      grid.innerHTML = mindMapGroups.map(g => `
        <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/40 transition space-y-2.5">
          <div class="font-bold text-sm text-white">${g.title}</div>
          <div class="flex flex-wrap gap-1.5">
            ${g.items.map(m => `<span class="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 font-mono text-[11px] text-sky-300">${m}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // =========================================================
    // 3. LAB-01: CIRCLE
    // =========================================================
    const lab01Slider = byId('lab01Slider');
    function updateLab01() {
      const r = Number(lab01Slider.value);
      const area = (Math.PI * r ** 2).toFixed(2);
      const circum = (2 * Math.PI * r).toFixed(2);
      byId('lab01RadiusVal').textContent = `${r} cm`;
      byId('lab01Area').textContent = `${area} cm²`;
      byId('lab01Circum').textContent = `${circum} cm`;
      byId('lab01Code').textContent = `let r = ${r};\nlet S = Math.PI * r ** 2;\nlet L = 2 * Math.PI * r;\nconsole.log(S.toFixed(2)); // "${area}"\nconsole.log(L.toFixed(2)); // "${circum}"`;

      const visualR = 14 + r * 4;
      byId('lab01SvgCircle').setAttribute('r', visualR);
      byId('lab01SvgRadius').setAttribute('x2', 110 + visualR);
      byId('lab01SvgText').textContent = `r = ${r}`;
    }
    lab01Slider.addEventListener('input', updateLab01);

    // =========================================================
    // 4. LAB-02: ROUNDING
    // =========================================================
    const lab02Slider = byId('lab02Slider');
    function updateLab02(val) {
      const n = Number(val);
      lab02Slider.value = n;
      byId('lab02NumDisplay').textContent = n;
      byId('lab02RoundLabel').textContent = `Math.round(${n})`;
      byId('lab02RoundVal').textContent = Math.round(n);
      byId('lab02CeilLabel').textContent = `Math.ceil(${n})`;
      byId('lab02CeilVal').textContent = Math.ceil(n);
      byId('lab02FloorLabel').textContent = `Math.floor(${n})`;
      byId('lab02FloorVal').textContent = Math.floor(n);
      byId('lab02TruncLabel').textContent = `Math.trunc(${n})`;
      byId('lab02TruncVal').textContent = Math.trunc(n);
    }
    function setLab02(v) { updateLab02(v); }
    lab02Slider.addEventListener('input', e => updateLab02(e.target.value));

    // =========================================================
    // 5. LAB-03: ABS & SIGN
    // =========================================================
    const lab03Slider = byId('lab03Slider');
    lab03Slider.addEventListener('input', e => {
      const n = Number(e.target.value);
      byId('lab03Val').textContent = n;
      byId('lab03AbsLabel').textContent = `Math.abs(${n})`;
      byId('lab03AbsVal').textContent = Math.abs(n);
      byId('lab03SignLabel').textContent = `Math.sign(${n})`;
      byId('lab03SignVal').textContent = Math.sign(n);
    });

    // =========================================================
    // 6. LAB-04: POW, SQRT, CBRT
    // =========================================================
    function updateLab04() {
      const x = Number(byId('lab04Base').value) || 0;
      const y = Number(byId('lab04Exp').value) || 0;
      byId('lab04PowLabel').textContent = `Math.pow(${x}, ${y})`;
      byId('lab04PowVal').textContent = Number(Math.pow(x, y).toFixed(6));
      byId('lab04SqrtLabel').textContent = `Math.sqrt(${x})`;
      const sq = Math.sqrt(x);
      byId('lab04SqrtVal').textContent = Number.isNaN(sq) ? 'NaN' : Number(sq.toFixed(6));
      byId('lab04CbrtLabel').textContent = `Math.cbrt(${x})`;
      byId('lab04CbrtVal').textContent = Number(Math.cbrt(x).toFixed(6));
    }
    byId('lab04Base').addEventListener('input', updateLab04);
    byId('lab04Exp').addEventListener('input', updateLab04);

    // =========================================================
    // 7. LAB-05: STUDENT GRADES
    // =========================================================
    function updateLab05() {
      const a = Number(byId('gradeAli').value) || 0;
      const v = Number(byId('gradeVali').value) || 0;
      const h1 = Number(byId('gradeHasan').value) || 0;
      const h2 = Number(byId('gradeHusan').value) || 0;
      const o = Number(byId('gradeOlim').value) || 0;
      byId('lab05Min').textContent = Math.min(a, v, h1, h2, o);
      byId('lab05Max').textContent = Math.max(a, v, h1, h2, o);
      byId('lab05Avg').textContent = ((a + v + h1 + h2 + o) / 5).toFixed(1);
    }
    queryAll('.grade-input').forEach(inp => inp.addEventListener('input', updateLab05));

    // =========================================================
    // 8. LAB-06: VIRTUAL DICE
    // =========================================================
    let diceCounts = [0, 0, 0, 0, 0, 0];
    let totalRolls = 0;

    function renderDiceFace(num) {
      const pips = {
        1: [[40, 40]],
        2: [[24, 24], [56, 56]],
        3: [[24, 24], [40, 40], [56, 56]],
        4: [[24, 24], [56, 24], [24, 56], [56, 56]],
        5: [[24, 24], [56, 24], [40, 40], [24, 56], [56, 56]],
        6: [[24, 22], [56, 22], [24, 40], [56, 40], [24, 58], [56, 58]],
      };
      const svg = byId('diceSvg');
      svg.innerHTML = pips[num].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#38bdf8"/>`).join('');
    }

    function renderDiceStats() {
      byId('diceTotalCount').textContent = totalRolls;
      const grid = byId('diceStatsGrid');
      grid.innerHTML = diceCounts.map((c, idx) => `
        <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center">
          <div class="text-xs font-bold text-sky-400">🎲 ${idx + 1}</div>
          <div class="font-mono text-sm font-extrabold text-white mt-0.5">${c}</div>
        </div>
      `).join('');
    }

    function rollDice(times) {
      let last = 1;
      for (let i = 0; i < times; i++) {
        last = Math.floor(Math.random() * 6) + 1;
        diceCounts[last - 1]++;
        totalRolls++;
      }
      renderDiceFace(last);
      byId('diceResultText').textContent = last;

      renderDiceStats();
    }

    function resetDice() {
      diceCounts = [0, 0, 0, 0, 0, 0];
      totalRolls = 0;
      renderDiceFace(1);
      byId('diceResultText').textContent = '1';
      renderDiceStats();
    }

    // =========================================================
    // 9. LAB-07: TRIGONOMETRIC CIRCLE
    // =========================================================
    const lab07Slider = byId('lab07Slider');
    function updateLab07(degVal) {
      const deg = Number(degVal);
      lab07Slider.value = deg;
      const rad = deg * Math.PI / 180;
      const s = Math.sin(rad);
      const c = Math.cos(rad);
      byId('lab07DegText').textContent = `${deg}°`;
      byId('lab07Sin').textContent = s.toFixed(4);
      byId('lab07Cos').textContent = c.toFixed(4);
      byId('lab07Tan').textContent = Math.abs(c) < 1e-10 ? '∞' : Math.tan(rad).toFixed(4);

      const x = 120 + 85 * c;
      const y = 120 - 85 * s;
      byId('trigCosLine').setAttribute('x2', x);
      byId('trigSinLine').setAttribute('x1', x);
      byId('trigSinLine').setAttribute('x2', x);
      byId('trigSinLine').setAttribute('y2', y);
      byId('trigHypLine').setAttribute('x2', x);
      byId('trigHypLine').setAttribute('y2', y);
      byId('trigDot').setAttribute('cx', x);
      byId('trigDot').setAttribute('cy', y);
    }
    function setLab07(d) { updateLab07(d); }
    lab07Slider.addEventListener('input', e => updateLab07(e.target.value));

    // =========================================================
    // 10. LAB-08: ATAN2 AIMING
    // =========================================================
    function updateLab08() {
      const x = Number(byId('lab08X').value) || 0;
      const y = Number(byId('lab08Y').value) || 0;
      const deg = (Math.atan2(y, x) * 180 / Math.PI).toFixed(2);
      byId('lab08Angle').textContent = `${deg}°`;
      byId('lab08Formula').textContent = `Math.atan2(${y}, ${x}) * 180 / Math.PI`;

      const clampedX = Math.max(-10, Math.min(10, x));
      const clampedY = Math.max(-10, Math.min(10, y));
      const svgX = 110 + clampedX * 9;
      const svgY = 110 - clampedY * 9;
      byId('aimLine').setAttribute('x2', svgX);
      byId('aimLine').setAttribute('y2', svgY);
      byId('aimTarget').setAttribute('cx', svgX);
      byId('aimTarget').setAttribute('cy', svgY);
      byId('aimTargetCore').setAttribute('cx', svgX);
      byId('aimTargetCore').setAttribute('cy', svgY);
    }
    byId('lab08X').addEventListener('input', updateLab08);
    byId('lab08Y').addEventListener('input', updateLab08);

    // =========================================================
    // 11. LAB-09: LOGARITHMS
    // =========================================================
    function updateLab09(val) {
      const n = Number(val);
      byId('lab09Input').value = n;
      const fmt = v => Number.isNaN(v) ? 'NaN' : (!Number.isFinite(v) ? String(v) : Number(v.toFixed(6)));
      byId('lab09Log').textContent = fmt(Math.log(n));
      byId('lab09Log2').textContent = fmt(Math.log2(n));
      byId('lab09Log10').textContent = fmt(Math.log10(n));
      byId('lab09Log1p').textContent = fmt(Math.log1p(n));
    }
    function setLab09(v) { updateLab09(v); }
    byId('lab09Input').addEventListener('input', e => updateLab09(e.target.value));

    // =========================================================
    // 13. LAB-10: HYPERBOLIC
    // =========================================================
    let currentHyp = 'tanh';
    function setLab10Func(fn) {
      currentHyp = fn;
      queryAll('.hyp-btn').forEach(b => {
        b.className = b.dataset.hypBtn === fn
          ? 'hyp-btn px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-mono text-xs font-bold'
          : 'hyp-btn px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-mono text-xs font-bold';
      });
      updateLab10();
    }
    function updateLab10() {
      const x = Number(byId('lab10Slider').value);
      byId('lab10XVal').textContent = x.toFixed(1);
      byId('lab10CodeLabel').textContent = `Math.${currentHyp}(${x.toFixed(1)})`;
      byId('lab10ResultVal').textContent = Math[currentHyp](x).toFixed(6);
    }
    byId('lab10Slider').addEventListener('input', updateLab10);

    // =========================================================
    // 14. LAB-11 & LAB-12: CLZ32 & FLOAT PRECISION
    // =========================================================
    function updateLab11() {
      const val = Math.max(0, Math.floor(Number(byId('lab11Input').value) || 0));
      const zeros = Math.clz32(val);
      const bin = (val >>> 0).toString(2).padStart(32, '0');
      byId('lab11Label').textContent = `Math.clz32(${val}) = `;
      byId('lab11Count').textContent = zeros;

      const grid = byId('lab11BitsGrid');
      grid.innerHTML = bin.split('').map((bit, i) => {
        const isLeadingZero = i < zeros;
        const cls = isLeadingZero
          ? 'bg-sky-500/25 border-sky-500/40 text-sky-300'
          : (bit === '1' ? 'bg-emerald-500/25 border-emerald-500/50 text-emerald-300 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400');
        return `<div class="py-1 text-center rounded border ${cls}">${bit}</div>`;
      }).join('');
    }
    byId('lab11Input').addEventListener('input', updateLab11);

    function updateLab12() {
      const n = Number(byId('lab12Input').value) || 0;
      byId('lab12Bit64').textContent = n;
      byId('lab12Bit32').textContent = Math.fround(n);
      byId('lab12Bit16').textContent = typeof Math.f16round === 'function' ? Math.f16round(n) : 'Brauzer qo‘llab-quvvatlamaydi';
    }
    byId('lab12Input').addEventListener('input', updateLab12);

    // =========================================================
    // 15. LAB-13: HYPOT
    // =========================================================
    function updateLab13() {
      const a = Number(byId('lab13A').value) || 0;
      const b = Number(byId('lab13B').value) || 0;
      byId('lab13Label').textContent = `Math.hypot(${a}, ${b})`;
      byId('lab13Res').textContent = `${Math.hypot(a, b).toFixed(4)} m`;
    }
    byId('lab13A').addEventListener('input', updateLab13);
    byId('lab13B').addEventListener('input', updateLab13);

    // =========================================================
    // 16. UNIVERSAL LAB (ALL 36 METHODS)
    // =========================================================
    const all36Methods = [
      { name: 'pow', args: 2, d1: 5, d2: 2, desc: 'x sonini y darajaga ko‘taradi.' },
      { name: 'sqrt', args: 1, d1: 25, desc: 'Sonning kvadrat ildizini qaytaradi.' },
      { name: 'cbrt', args: 1, d1: 27, desc: 'Sonning kub ildizini qaytaradi.' },
      { name: 'round', args: 1, d1: 4.6, desc: 'Eng yaqin butun songa yaxlitlaydi.' },
      { name: 'ceil', args: 1, d1: 4.1, desc: 'Yuqoridagi butun songa yaxlitlaydi.' },
      { name: 'floor', args: 1, d1: 4.9, desc: 'Pastdagi butun songa yaxlitlaydi.' },
      { name: 'trunc', args: 1, d1: -4.9, desc: 'Kasr qismini olib tashlaydi.' },
      { name: 'abs', args: 1, d1: -18, desc: 'Sonning modulini (musbat qiymatini) qaytaradi.' },
      { name: 'sign', args: 1, d1: -9, desc: 'Son ishorasini (-1, 0 yoki 1) qaytaradi.' },
      { name: 'max', args: 2, d1: 42, d2: 95, desc: 'Berilgan sonlar ichidan eng kattasini topadi.' },
      { name: 'min', args: 2, d1: 42, d2: 95, desc: 'Berilgan sonlar ichidan eng kichigini topadi.' },
      { name: 'random', args: 0, desc: '0 va 1 oralig‘ida tasodifiy son qaytaradi.' },
      { name: 'sin', args: 1, d1: 0.5236, desc: 'Radian burchakning sinusini hisoblaydi.' },
      { name: 'cos', args: 1, d1: 1.0472, desc: 'Radian burchakning kosinusini hisoblaydi.' },
      { name: 'tan', args: 1, d1: 0.7854, desc: 'Radian burchakning tangensini hisoblaydi.' },
      { name: 'asin', args: 1, d1: 0.5, desc: 'Arksinusni (radianda) qaytaradi.' },
      { name: 'acos', args: 1, d1: 0.5, desc: 'Arkkosinusni (radianda) qaytaradi.' },
      { name: 'atan', args: 1, d1: 1, desc: 'Arktangensni (radianda) qaytaradi.' },
      { name: 'atan2', args: 2, d1: 4, d2: 3, desc: '(y, x) koordinata yo‘nalish burchagini radianda qaytaradi.' },
      { name: 'log', args: 1, d1: 2.71828, desc: 'e asosli natural logarifmni hisoblaydi.' },
      { name: 'log2', args: 1, d1: 8, desc: '2 asosli logarifmni hisoblaydi.' },
      { name: 'log10', args: 1, d1: 1000, desc: '10 asosli logarifmni hisoblaydi.' },
      { name: 'log1p', args: 1, d1: 1, desc: 'ln(1 + x) qiymatini hisoblaydi.' },
      { name: 'exp', args: 1, d1: 1, desc: 'e sonini x darajaga ko‘taradi.' },
      { name: 'expm1', args: 1, d1: 1, desc: 'eˣ - 1 qiymatini hisoblaydi.' },
      { name: 'sinh', args: 1, d1: 1, desc: 'Giperbolik sinusni hisoblaydi.' },
      { name: 'cosh', args: 1, d1: 1, desc: 'Giperbolik kosinusni hisoblaydi.' },
      { name: 'tanh', args: 1, d1: 1, desc: 'Giperbolik tangensni hisoblaydi.' },
      { name: 'asinh', args: 1, d1: 1, desc: 'Teskari giperbolik sinusni hisoblaydi.' },
      { name: 'acosh', args: 1, d1: 2, desc: 'Teskari giperbolik kosinusni hisoblaydi.' },
      { name: 'atanh', args: 1, d1: 0.5, desc: 'Teskari giperbolik tangensni hisoblaydi.' },
      { name: 'clz32', args: 1, d1: 5, desc: '32 bitli son boshidagi nol bitlar sonini qaytaradi.' },
      { name: 'fround', args: 1, d1: 0.1, desc: '32 bitli float aniqligiga yaxlitlaydi.' },
      { name: 'f16round', args: 1, d1: 0.1, desc: '16 bitli float aniqligiga yaxlitlaydi.' },
      { name: 'hypot', args: 2, d1: 3, d2: 4, desc: 'Katetlar bo‘yicha gipotenuzani hisoblaydi.' },
      { name: 'imul', args: 2, d1: 5, d2: 6, desc: '32 bitli butun son ko‘paytmasini hisoblaydi.' },
    ];

    function initUniversalLab() {
      const sel = byId('universalMethodSelect');
      sel.innerHTML = all36Methods.map((m, idx) => `<option value="${idx}">Math.${m.name}()</option>`).join('');
      sel.addEventListener('change', () => {
        const m = all36Methods[Number(sel.value)];
        byId('univArg1').value = m.d1 ?? 0;
        byId('univArg2').value = m.d2 ?? 0;
        runUniversalLab();
      });
      byId('univArg1').addEventListener('input', runUniversalLab);
      byId('univArg2').addEventListener('input', runUniversalLab);
      runUniversalLab();
    }

    function runUniversalLab() {
      const m = all36Methods[Number(byId('universalMethodSelect').value)];
      const a1 = Number(byId('univArg1').value);
      const a2 = Number(byId('univArg2').value);
      byId('univArg1Wrap').classList.toggle('hidden',m.args<1);
      byId('univArg2Wrap').classList.toggle('hidden',m.args!==2);
      byId('univMethodDesc').textContent = `Math.${m.name}() — ${m.desc}`;

      let codeStr = '';
      let res;
      if (m.args === 0) {
        codeStr = `Math.${m.name}();`;
        res = Math[m.name]();
      } else if (m.args === 1) {
        codeStr = `Math.${m.name}(${a1});`;
        res = typeof Math[m.name] === 'function' ? Math[m.name](a1) : 'Qo‘llab-quvvatlanmaydi';
      } else {
        codeStr = `Math.${m.name}(${a1}, ${a2});`;
        res = Math[m.name](a1, a2);
      }
      byId('univCodeOutput').textContent = codeStr;
      byId('univResultOutput').textContent = res;
    }

    // =========================================================
    // 17. INTERACTIVE RUNNERS FOR 4 PRACTICES (NO ALERT/CONFIRM)
    // =========================================================
    function runPractice1() {
      const r = 7;
      const S = Math.PI * r ** 2;
      const L = 2 * Math.PI * r;
      const out = byId('prac1Out');
      out.classList.remove('hidden');
      out.innerHTML = `Radius = ${r} uchun:<br>Doira yuzi: ${S.toFixed(2)}<br>Aylana uzunligi: ${L.toFixed(2)}`;
    }
    function runPractice2() {
      const pul = 100000, narx = 15000;
      const soni = Math.floor(pul / narx);
      const qoldiq = pul - soni * narx;
      const out = byId('prac2Out');
      out.classList.remove('hidden');
      out.innerHTML = `Pul: 100 000, Narx: 15 000:<br>Mahsulot soni: ${soni}<br>Qolgan pul: ${qoldiq}`;
    }
    function runPractice3() {
      const a = Math.floor(Math.random() * 10) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      const out = byId('prac3Out');
      out.classList.remove('hidden');
      out.innerHTML = `Yangi misol: ${a} × ${b} = ?<br>To'g'ri javob: ${a * b}`;
    }
    function runPractice4() {
      const a = 78, b = 94, c = 85;
      const out = byId('prac4Out');
      out.classList.remove('hidden');
      out.innerHTML = `Ballar: 78, 94, 85:<br>Eng yuqori: ${Math.max(a, b, c)} | Eng past: ${Math.min(a, b, c)} | O'rtacha: ${Math.round((a + b + c) / 3)}`;
    }

    // =========================================================
    // 18. 8 BUGS DEBUGGING CARDS
    // =========================================================
    const bugsData = [
      { id: 1, bad: 'math.sqrt(25)', reason: 'JavaScript katta-kichik harflarni farqlaydi. Math katta harf bilan yozilishi shart.', fix: 'Math.sqrt(25) // 5' },
      { id: 2, bad: 'Math.PI()', reason: 'Math.PI — metod emas, o‘zgarmas konstanta! Unga qavs qo‘yilmaydi.', fix: 'Math.PI // 3.141592653589793' },
      { id: 3, bad: 'Math.sin(30) // 30 gradus uchun', reason: 'Math.sin() gradusni emas, radianni qabul qiladi.', fix: 'Math.sin(30 * Math.PI / 180) // 0.5' },
      { id: 4, bad: 'Math.floor(-4.9) // -4 deb hisoblangan', reason: 'Math.floor() har doim kichikroq (chapdagi) butun songa tushadi: -4.9 dan kichik butun son -5.', fix: 'Math.trunc(-4.9) // -4 (yoki floor natijasi -5)' },
      { id: 5, bad: 'Math.random() * 6 // butun kubik soni uchun', reason: 'Bu 0 dan 5.999... gacha kasr son beradi. Butun 1–6 uchun yaxlitlash va +1 kerak.', fix: 'Math.floor(Math.random() * 6) + 1' },
      { id: 6, bad: 'Math.sqrt(-25) // 5 deb hisoblangan', reason: 'Haqiqiy sonlarda manfiy sondan kvadrat ildiz chiqmaydi, JavaScript NaN qaytaradi.', fix: 'Math.sqrt(Math.abs(-25)) // 5' },
      { id: 7, bad: "Math.pow(2, 3) + '5'", reason: "8 soniga '5' matni qo‘shilsa, konkatenatsiya bo‘lib '85' matni hosil bo‘ladi.", fix: 'Math.pow(2, 3) + 5 // 13' },
      { id: 8, bad: 'Math.round(3.14159) // 3.14 kerak', reason: 'Math.round() faqat butun songacha (3) yaxlitlaydi.', fix: 'Number(3.14159.toFixed(2)) // 3.14' },
    ];

    function buildBugs() {
      const grid = byId('bugsGrid');
      grid.innerHTML = bugsData.map(b => `
        <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-mono font-bold text-rose-400">${b.id}-xato</span>
            <button data-event-click="toggleBug(${b.id})" class="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-semibold transition">
              Xatoni tekshirish
            </button>
          </div>
          <pre class="bg-slate-950 p-3 rounded-xl font-mono text-xs text-rose-300 border border-rose-500/20"><code>${b.bad}</code></pre>
          <div id="bugAns${b.id}" class="hidden p-3.5 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-1.5 text-xs">
            <p class="text-slate-300"><strong class="text-amber-300">Sababi:</strong> ${b.reason}</p>
            <p class="font-mono text-emerald-400"><strong>To‘g‘ri kod:</strong> ${b.fix}</p>
          </div>
        </div>
      `).join('');
    }

    // =========================================================
    // 19. 16 INDEPENDENT PRACTICE TASKS
    // =========================================================
    const checklistItems = [
      'Math obyektining vazifasini tushunaman.',
      'Konstanta va metodni farqlay olaman.',
      'To‘rtta yaxlitlash metodini farqlay olaman.',
      'Daraja va ildizlarni hisoblay olaman.',
      'Sonning moduli va ishorasini aniqlay olaman.',
      'Minimum va maksimumni topa olaman.',
      'Istalgan kichik butun sonli oraliqda tasodifiy son yarata olaman.',
      'Gradus va radianni farqlay olaman.',
      'Trigonometrik metodlarni ishlata olaman.',
      'Logarifmik va eksponensial metodlarni tushunaman.',
      'Giperbolik metodlar haqida tushunchaga egaman.',
      'Maxsus bit va aniqlik metodlarini bilaman.',
      'Math yordamida mustaqil dastur yarata olaman.',
    ];

    let checkedState = checklistItems.map((_,i)=>(state.labStorage.lesson07Mastery||[]).includes(i));

    function buildChecklist() {
      const container = byId('checklistContainer');
      container.innerHTML = checklistItems.map((text, idx) => `
        <label class="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 cursor-pointer transition">
          <input type="checkbox" ${checkedState[idx]?'checked':''} data-event-change="toggleChecklist(${idx})" class="w-4 h-4 accent-emerald-500 rounded" />
          <span class="text-xs sm:text-sm text-slate-200">${text}</span>
        </label>
      `).join('');
    }

    function toggleChecklist(idx) {
      checkedState[idx] = !checkedState[idx];
      const count = checkedState.filter(Boolean).length;
      const pct = Math.round((count / checklistItems.length) * 100);
      byId('checklistPercent').textContent = `${pct}%`;
      byId('checklistBar').style.width = `${pct}%`;

      state.labStorage.lesson07Mastery=checkedState.flatMap((v,i)=>v?[i]:[]);persist();
    }

    // =========================================================

 const practiceActions=bindMathPractice(roots[1],{state,record,persist,onLearningChange});
 const toggleBug=index=>byId('bugAns'+index).classList.toggle('hidden');
 const actions={buildMindMap,updateLab01,updateLab02,setLab02,updateLab04,updateLab05,renderDiceFace,renderDiceStats,rollDice,resetDice,updateLab07,setLab07,updateLab08,updateLab09,setLab09,setLab10Func,updateLab10,updateLab11,updateLab12,updateLab13,initUniversalLab,runUniversalLab,runPractice1,runPractice2,runPractice3,runPractice4,buildBugs,buildChecklist,toggleChecklist,...practiceActions,toggleBug};
 for(const root of roots)for(const type of ['click','input','change'])root.addEventListener(type,event=>{
  const target=event.target.closest('[data-event-'+type+']');if(!target||!root.contains(target))return;
  const [,name,args]=target.getAttribute('data-event-'+type).match(/^(\w+)\((.*)\)$/)||[];if(!Object.hasOwn(actions,name))return;
  actions[name](...JSON.parse('['+args.replaceAll("'",'"')+']'));
 });
 buildMindMap();updateLab01();updateLab02(4.7);updateLab04();updateLab05();renderDiceFace(1);renderDiceStats();updateLab07(30);updateLab08();updateLab09(100);updateLab10();updateLab11();updateLab12();updateLab13();initUniversalLab();buildBugs();buildChecklist();
 const percent=Math.round(checkedState.filter(Boolean).length/checklistItems.length*100);byId('checklistPercent').textContent=percent+'%';byId('checklistBar').style.width=percent+'%';
}
