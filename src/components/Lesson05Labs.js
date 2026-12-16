// Local state and delegated events adapted from the supplied arithmetic lesson.
import {bindArithmeticExtensions} from './Lesson05Extensions.js';
export function bindLesson05Labs(container){
 const byId=id=>container.querySelector('#'+id);
    // Helper for simple code run buttons
    function runCodeBlock(outputId) {
      const el = byId(outputId);
      el.classList.remove('hidden');
    }

    // =========================================================================
    // SECTION 2: EXPRESSION TOOLTIPS
    // =========================================================================
    const exprTooltips = {
      expression: '🟣 <strong>Ifoda (Expression):</strong> <code>10 + 5</code> — qiymat hisoblab chiqaradigan yaxlit kod bo‘lagi.',
      operand1: '🔵 <strong>Chap operand (10):</strong> Ustida qo‘shish amali bajarilayotgan birinchi son.',
      operator: '🟠 <strong>Operator (+):</strong> Ikkita operandni bir-biriga qo‘shish amalini bajaruvchi belgi.',
      operand2: '🔵 <strong>O‘ng operand (5):</strong> Ustida qo‘shish amali bajarilayotgan ikkinchi son.',
    };
    function showExprTooltip(key) {
      const box = byId('exprTooltipBox');
      box.innerHTML = exprTooltips[key];
      box.classList.add('border-blue-500');
    }

    // =========================================================================
    // SECTION 3: INTERACTIVE OPERATORS TABLE SIMULATOR
    // =========================================================================
    const operatorsData = [
      { sym: '+', name: 'Qo‘shish', calc: (a, b) => a + b, code: (a, b, r) => `let x = ${a}, y = ${b};\nconsole.log(x + y); // ${r}` },
      { sym: '-', name: 'Ayirish', calc: (a, b) => a - b, code: (a, b, r) => `let x = ${a}, y = ${b};\nconsole.log(x - y); // ${r}` },
      { sym: '*', name: 'Ko‘paytirish', calc: (a, b) => a * b, code: (a, b, r) => `let x = ${a}, y = ${b};\nconsole.log(x * y); // ${r}` },
      { sym: '/', name: 'Bo‘lish', calc: (a, b) => b === 0 ? 'Infinity' : Number((a / b).toFixed(4)), code: (a, b, r) => `let x = ${a}, y = ${b};\nconsole.log(x / y); // ${r}` },
      { sym: '%', name: 'Qoldiq', calc: (a, b) => b === 0 ? 'NaN' : a % b, code: (a, b, r) => `let x = ${a}, y = ${b};\nconsole.log(x % y); // ${r}` },
      { sym: '**', name: 'Daraja', calc: (a, b) => a ** b, code: (a, b, r) => `let x = ${a}, y = ${b};\nconsole.log(x ** y); // ${r}` },
      { sym: '++', name: 'Bittaga oshirish (Increment)', calc: (a) => a + 1, code: (a, _, r) => `let x = ${a};\nx++;\nconsole.log(x); // ${r}` },
      { sym: '--', name: 'Bittaga kamaytirish (Decrement)', calc: (a) => a - 1, code: (a, _, r) => `let x = ${a};\nx--;\nconsole.log(x); // ${r}` },
    ];
    let selectedOpIdx = 0;

    function selectOperatorRow(idx) {
      selectedOpIdx = idx;
      container.querySelectorAll('.op-row').forEach((row, i) => {
        row.classList.toggle('bg-blue-500/10', i === idx);
      });
      const isUnary = idx >= 6;
      byId('opSimB').classList.toggle('hidden', isUnary);
      updateOperatorSimulator();
    }

    function updateOperatorSimulator() {
      const op = operatorsData[selectedOpIdx];
      const a = Number(byId('opSimA').value) || 0;
      const b = Number(byId('opSimB').value) || 0;
      const res = op.calc(a, b);

      byId('opSimTitle').textContent = `Tanlangan operator: ${op.sym} (${op.name})`;
      byId('opSimSymbol').textContent = op.sym;
      byId('opSimResult').textContent = res;
      byId('opSimCode').textContent = op.code(a, b, res);
    }

    // =========================================================================
    // 2. SECTION 1: SHOPPING CART SIMULATOR
    // =========================================================================
    let cartState = {
      mouseQty: 2,
      keyboardQty: 1,
    };

    function formatSom(num) {
      return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
    }

    function changeCartQty(item, delta) {
      if (item === 'mouse') {
        cartState.mouseQty = Math.max(0, cartState.mouseQty + delta);
        byId('mouseQtyDisplay').textContent = cartState.mouseQty;
      } else {
        cartState.keyboardQty = Math.max(0, cartState.keyboardQty + delta);
        byId('keyboardQtyDisplay').textContent = cartState.keyboardQty;
      }
      updateCart();
    }

    function updateCart() {
      const mousePrice = Math.max(0, Number(byId('mousePriceInput').value) || 0);
      const keyboardPrice = Math.max(0, Number(byId('keyboardPriceInput').value) || 0);
      const discountPct = Math.min(100, Math.max(0, Number(byId('discountPercentInput').value) || 0));

      const mouseSub = cartState.mouseQty * mousePrice;
      const keyboardSub = cartState.keyboardQty * keyboardPrice;
      const total = mouseSub + keyboardSub;
      const discountAmount = (total * discountPct) / 100;
      const finalPay = total - discountAmount;

      byId('mouseSubtotalDisplay').textContent = formatSom(mouseSub);
      byId('keyboardSubtotalDisplay').textContent = formatSom(keyboardSub);
      byId('cartTotalDisplay').textContent = formatSom(total);
      byId('cartDiscountDisplay').textContent = '−' + formatSom(discountAmount);
      byId('cartFinalDisplay').textContent = formatSom(finalPay);

      byId('cartCodePreview').textContent =
`let sichqoncha = ${cartState.mouseQty} * ${mousePrice}; // ${mouseSub}
let klaviatura = ${cartState.keyboardQty} * ${keyboardPrice}; // ${keyboardSub}
let jami = sichqoncha + klaviatura; // ${total}
let chegirma = jami * ${discountPct} / 100; // ${discountAmount}
let yakuniyTolov = jami - chegirma; // ${finalPay}`;
    }

    function resetCart() {
      cartState.mouseQty = 2;
      cartState.keyboardQty = 1;
      byId('mouseQtyDisplay').textContent = '2';
      byId('keyboardQtyDisplay').textContent = '1';
      byId('mousePriceInput').value = '80000';
      byId('keyboardPriceInput').value = '150000';
      byId('discountPercentInput').value = '10';
      updateCart();
    }

    // =========================================================================
    // 3. SECTION 4: ALI TASK & CONCATENATION SANDBOX
    // =========================================================================
    function toggleAliAnswer() {
      const box = byId('aliAnswerBox');
      const btn = byId('toggleAliBtn');
      const isHidden = box.classList.contains('hidden');
      box.classList.toggle('hidden');
      btn.textContent = isHidden ? 'Javobni yashirish' : 'Javobni ko‘rish';
    }

    let concatTypes = { 1: 'string', 2: 'number' };

    function setConcatType(index, type) {
      concatTypes[index] = type;
      const numBtn = byId(`type${index}NumBtn`);
      const strBtn = byId(`type${index}StrBtn`);
      if (type === 'number') {
        numBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition bg-slate-700 text-white';
        strBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition text-slate-400 hover:text-white';
      } else {
        strBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition bg-slate-700 text-white';
        numBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold transition text-slate-400 hover:text-white';
      }
      updateConcatSandbox();
    }

    function updateConcatSandbox() {
      const raw1 = byId('concatVal1').value;
      const raw2 = byId('concatVal2').value;

      const val1 = concatTypes[1] === 'number' ? Number(raw1) : String(raw1);
      const val2 = concatTypes[2] === 'number' ? Number(raw2) : String(raw2);

      const codeArg1 = concatTypes[1] === 'string' ? `"${raw1}"` : (Number.isNaN(val1) ? 'NaN' : val1);
      const codeArg2 = concatTypes[2] === 'string' ? `"${raw2}"` : (Number.isNaN(val2) ? 'NaN' : val2);

      const res = val1 + val2;
      const resType = typeof res;
      const formattedRes = resType === 'string' ? `"${res}"` : String(res);

      byId('concatCodeLine').textContent = `console.log(${codeArg1} + ${codeArg2});`;
      byId('concatResultValue').textContent = formattedRes;
      byId('concatResultType').textContent = `Ma’lumot turi: ${resType}`;
    }

    // =========================================================================
    // 4. SECTION 5: HERO HP SIMULATOR
    // =========================================================================
    function adjustHpDamage(delta) {
      const slider = byId('damageSlider');
      const nextVal = Math.min(100, Math.max(0, Number(slider.value) + delta));
      slider.value = nextVal;
      updateHpSimulator();
    }

    function updateHpSimulator() {
      const damage = Number(byId('damageSlider').value);
      const hp = 100 - damage;
      byId('damageValLabel').textContent = damage;
      byId('hpRatioLabel').textContent = `${hp}/100`;

      const bar = byId('hpBarFill');
      bar.style.width = `${hp}%`;
      bar.className = 'h-full rounded-full transition-all duration-200 ' +
        (hp > 50 ? 'bg-emerald-500' : hp > 20 ? 'bg-amber-500' : 'bg-rose-500');

      byId('hpCodeLine').textContent = `sogliq = 100 - ${damage};`;
      byId('hpResultLine').innerHTML = `Natija: <span class="${hp > 50 ? 'text-emerald-400' : hp > 20 ? 'text-amber-400' : 'text-rose-400'}">${hp} HP</span>`;
    }

    // =========================================================================
    // SECTION 6: MATRIX & SALARY SIMULATOR
    // =========================================================================
    function updateMatrixGrid() {
      const rows = Number(byId('matrixRowsSlider').value);
      const cols = Number(byId('matrixColsSlider').value);
      const rowColors = ['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-500', 'bg-rose-500'];

      byId('matrixRowsLabel').textContent = `${rows} qator`;
      byId('matrixColsLabel').textContent = `${cols} ta`;
      byId('matrixCaption').textContent = `${cols} tadan element (${rows} qator)`;
      byId('matrixExprLabel').textContent = `${rows} × ${cols}`;
      byId('matrixTotalLabel').textContent = rows * cols;

      const container = byId('matrixGridContainer');
      container.innerHTML = '';
      for (let r = 0; r < rows; r++) {
        let cells = '';
        for (let c = 0; c < cols; c++) {
          cells += `<div class="w-8 h-8 sm:w-9 sm:h-9 rounded-lg ${rowColors[r % rowColors.length]} shadow-sm"></div>`;
        }
        container.insertAdjacentHTML('beforeend', `<div class="flex gap-2 justify-center">${cells}</div>`);
      }
    }

    function updateSalaryCalc() {
      const daily = Math.max(0, Number(byId('dailySalaryInput').value) || 0);
      const days = Math.max(0, Number(byId('workDaysInput').value) || 0);
      const monthly = daily * days;
      byId('salaryCodeBlock').textContent =
`let kunlikMaosh = ${daily};
let ishKunlari = ${days};
let oylik = kunlikMaosh * ishKunlari;
console.log(oylik); // ${monthly.toLocaleString('uz-UZ')}`;
    }

    // =========================================================================
    // 5. SECTION 7: AVERAGE GRADE CALCULATOR
    // =========================================================================
    function updateAverageGrade() {
      const g1 = Number(byId('grade1').value);
      const g2 = Number(byId('grade2').value);
      const g3 = Number(byId('grade3').value);
      const g4 = Number(byId('grade4').value);
      const sum = g1 + g2 + g3 + g4;
      const avg = sum / 4;

      byId('gradeCodePreview').textContent =
`let jamiBaho = ${g1} + ${g2} + ${g3} + ${g4};
let fanlarSoni = 4;
let ortacha = jamiBaho / fanlarSoni;
console.log(ortacha); // ${avg}`;

      byId('gradeFractionFormula').textContent = `(${g1} + ${g2} + ${g3} + ${g4}) / 4 = ${sum} / 4 = ${avg}`;
      byId('gradeAvgResult').textContent = avg;
    }

    // =========================================================================
    // 8. SECTION 10: INTERACTIVE COUNTER & PREFIX/POSTFIX ANIMATOR
    // =========================================================================
    let counterVal = 10;
    function updateCounter(delta) {
      counterVal += delta;
      const el = byId('counterDisplay');
      el.textContent = counterVal;


    }
    function resetCounter() {
      counterVal = 10;
      byId('counterDisplay').textContent = counterVal;
    }

    let ppStep = 1;
    function stepPrefixPostfix() {
      ppStep = ppStep >= 3 ? 1 : ppStep + 1;
      renderPrefixPostfix();
    }
    function resetPrefixPostfix() {
      ppStep = 1;
      renderPrefixPostfix();
    }
    function renderPrefixPostfix() {
      for (let i = 1; i <= 3; i++) {
        const preEl = byId(`preStep${i}`);
        const postEl = byId(`postStep${i}`);
        preEl.classList.toggle('opacity-50', i > ppStep);
        postEl.classList.toggle('opacity-50', i > ppStep);
        preEl.classList.toggle('border-emerald-500', i === ppStep);
        postEl.classList.toggle('border-blue-500', i === ppStep);
      }
    }

    // =========================================================================
    // SECTION 11: COMPOUND ASSIGNMENT PLAYGROUND
    // =========================================================================
    let compoundX = 20;
    function applyCompound(op, val) {
      const prev = compoundX;
      if (op === '+=') compoundX += val;
      if (op === '-=') compoundX -= val;
      if (op === '*=') compoundX *= val;
      if (op === '/=') compoundX = Number((compoundX / val).toFixed(2));
      byId('compoundXVal').textContent = compoundX;
      byId('compoundLogBox').textContent = `x ${op} ${val};  // ${prev} ${op[0]} ${val} = ${compoundX}`;
    }
    function resetCompound() {
      compoundX = 20;
      byId('compoundXVal').textContent = 20;
      byId('compoundLogBox').textContent = 'let x = 20; // Qayta tiklandi';
    }

    // =========================================================================
    // SECTION 13: INTERACTIVE TYPE COERCION TABLE
    // =========================================================================
    const coercionRows = [
      { expr: '10 + 5', res: '15', type: 'Number', color: 'text-emerald-400' },
      { expr: '"10" + 5', res: '"105"', type: 'String', color: 'text-blue-400' },
      { expr: '"10" - 5', res: '5', type: 'Number', color: 'text-emerald-400' },
      { expr: '"10" * 5', res: '50', type: 'Number', color: 'text-emerald-400' },
      { expr: '"10" / 5', res: '2', type: 'Number', color: 'text-emerald-400' },
      { expr: 'true + 5', res: '6', type: 'Number', color: 'text-emerald-400' },
      { expr: 'false + 5', res: '5', type: 'Number', color: 'text-emerald-400' },
      { expr: 'null + 5', res: '5', type: 'Number', color: 'text-emerald-400' },
      { expr: 'undefined + 5', res: 'NaN', type: 'Number', color: 'text-amber-400' },
      { expr: '"Salom" * 5', res: 'NaN', type: 'Number', color: 'text-amber-400' },
      { expr: '10n + 5n', res: '15n', type: 'BigInt', color: 'text-purple-400' },
      { expr: '10n + 5', res: 'TypeError', type: 'Xatolik', color: 'text-rose-400' },
    ];

    function buildCoercionTable() {
      const tbody = byId('coercionTableBody');
      tbody.innerHTML = coercionRows.map((r, i) => `
        <tr class="hover:bg-cardHover transition">
          <td class="py-2.5 px-4 text-slate-200">${r.expr}</td>
          <td class="py-2.5 px-4 font-bold ${r.color}">
            <span id="coer-res-${i}" class="opacity-0 select-none transition-all duration-200">${r.res}</span>
          </td>
          <td class="py-2.5 px-4 text-slate-400">
            <span id="coer-type-${i}" class="opacity-0 select-none transition-all duration-200">${r.type}</span>
          </td>
          <td class="py-2.5 px-4 text-right">
            <button data-event-click="revealCoercionRow(${i})" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white text-xs transition">
              Sinash
            </button>
          </td>
        </tr>
      `).join('');
    }
    function revealCoercionRow(idx) {
      byId(`coer-res-${idx}`).classList.remove('opacity-0', 'select-none');
      byId(`coer-type-${idx}`).classList.remove('opacity-0', 'select-none');
    }
    function revealAllCoercion() {
      coercionRows.forEach((_, idx) => revealCoercionRow(idx));
    }

    // =========================================================================
    // 9. SECTION 12: STEP-BY-STEP PRECEDENCE STEPPER
    // =========================================================================
    const precedenceSteps = [
      { expr: '5 + 2 ** 3 * 4 - 10 / 2', desc: 'Boshlang‘ich ifoda: avval eng yuqori ustuvorlikdagi darajaga ko‘tarish (**) bajariladi.' },
      { expr: '5 + 8 * 4 - 10 / 2', desc: 'Darajaga ko‘tarish: 2 ** 3 = 8' },
      { expr: '5 + 32 - 10 / 2', desc: 'Ko‘paytirish (chapdan o‘ngga): 8 * 4 = 32' },
      { expr: '5 + 32 - 5', desc: 'Bo‘lish: 10 / 2 = 5' },
      { expr: '37 - 5', desc: 'Qo‘shish (chapdan o‘ngga): 5 + 32 = 37' },
      { expr: '32', desc: 'Ayirish va yakuniy natija: 37 - 5 = 32' },
    ];
    let currentStepIdx = 0;

    function renderStep() {
      const s = precedenceSteps[currentStepIdx];
      byId('stepIndicatorText').textContent = `${currentStepIdx + 1}/${precedenceSteps.length}`;
      byId('stepProgressBar').style.width = `${((currentStepIdx + 1) / precedenceSteps.length) * 100}%`;
      byId('stepExprDisplay').textContent = s.expr;
      byId('stepExplanationText').textContent = s.desc;
      byId('prevStepBtn').disabled = currentStepIdx === 0;
      byId('nextStepBtn').disabled = currentStepIdx === precedenceSteps.length - 1;
    }
    function changeStep(delta) {
      currentStepIdx = Math.min(precedenceSteps.length - 1, Math.max(0, currentStepIdx + delta));
      renderStep();
    }
    function setStep(idx) {
      currentStepIdx = idx;
      renderStep();
    }

    // =========================================================================

 const {updateBoxesLab,updateEvenOdd,updateGeometryCalc}=bindArithmeticExtensions(container);
 const actions={runCodeBlock,showExprTooltip,selectOperatorRow,updateOperatorSimulator,formatSom,changeCartQty,updateCart,resetCart,toggleAliAnswer,setConcatType,updateConcatSandbox,adjustHpDamage,updateHpSimulator,updateMatrixGrid,updateSalaryCalc,updateAverageGrade,updateCounter,resetCounter,stepPrefixPostfix,resetPrefixPostfix,renderPrefixPostfix,applyCompound,resetCompound,buildCoercionTable,revealCoercionRow,revealAllCoercion,renderStep,changeStep,setStep,updateBoxesLab,updateEvenOdd,updateGeometryCalc};
 for(const type of ['click','input','change'])container.addEventListener(type,event=>{
  const target=event.target.closest('[data-event-'+type+']');
  if(!target||!container.contains(target))return;
  const [,name,args]=target.getAttribute('data-event-'+type).match(/^(\w+)\((.*)\)$/)||[];
  if(!Object.hasOwn(actions,name))return;
  const values=JSON.parse('['+args.replaceAll("'",'"')+']');
  actions[name](...values);
 });
 container.addEventListener('keydown',event=>{if(event.target.matches('tr[data-event-click]')&&['Enter',' '].includes(event.key)){event.preventDefault();event.target.click();}});
 for(const initialize of [updateOperatorSimulator,updateCart,updateConcatSandbox,updateHpSimulator,updateMatrixGrid,updateSalaryCalc,updateAverageGrade,updateBoxesLab,updateEvenOdd,updateGeometryCalc,renderPrefixPostfix,renderStep,buildCoercionTable])initialize();
}
