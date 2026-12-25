// Adapted from the supplied data types lesson; no global document listeners.
import {escapeHTML} from './lessonText.js';
export function bindDataTypeLabs(container, projectContainer){
 const byId=id=>container.querySelector('#'+id) || projectContainer?.querySelector('#'+id);
      // 2. LAB 1: Variable Box ("O'zgaruvchi qutisi")
      const varBoxInput = byId('varBoxInput');
      const varBoxBlueCard = byId('varBoxBlueCard');
      const varBoxCodeVal = byId('varBoxCodeVal');
      const varBoxConsole = byId('varBoxConsole');

      varBoxInput.addEventListener('input', () => {
        const val = varBoxInput.value;
        varBoxBlueCard.textContent = val === '' ? '""' : val;
        varBoxCodeVal.textContent = JSON.stringify(val);
        varBoxConsole.textContent = val;
      });

      // 3. LAB 2: String Concatenation ("O'zing sinab ko'r")
      const strFirstName = byId('strFirstName');
      const strLastName = byId('strLastName');
      const strAddSpace = byId('strAddSpace');
      const strPill1 = byId('strPill1');
      const strPill2 = byId('strPill2');
      const strPillSpace = byId('strPillSpace');
      const strPlus2 = byId('strPlus2');
      const strCodeFirst = byId('strCodeFirst');
      const strCodeLast = byId('strCodeLast');
      const strCodeExpr = byId('strCodeExpr');
      const strConsoleOut = byId('strConsoleOut');

      function updateStringLab() {
        const first = strFirstName.value;
        const last = strLastName.value;
        const withSpace = strAddSpace.checked;

        strPill1.textContent = JSON.stringify(first);
        strPill2.textContent = JSON.stringify(last);
        strCodeFirst.textContent = JSON.stringify(first);
        strCodeLast.textContent = JSON.stringify(last);

        if (withSpace) {
          strPillSpace.classList.remove('hidden');
          strPlus2.classList.remove('hidden');
          strCodeExpr.textContent = 'ism + " " + familiya';
          strConsoleOut.textContent = first + ' ' + last;
        } else {
          strPillSpace.classList.add('hidden');
          strPlus2.classList.add('hidden');
          strCodeExpr.textContent = 'ism + familiya';
          strConsoleOut.textContent = first + last;
        }
      }
      strFirstName.addEventListener('input', updateStringLab);
      strLastName.addEventListener('input', updateStringLab);
      strAddSpace.addEventListener('change', updateStringLab);

      // Collapsible Phone Answer ("O'zingni tekshir")
      const togglePhoneAnswerBtn = byId('togglePhoneAnswerBtn');
      const phoneAnswerBox = byId('phoneAnswerBox');
      const togglePhoneIcon = byId('togglePhoneIcon');
      togglePhoneAnswerBtn.addEventListener('click', () => {
        const isHidden = phoneAnswerBox.classList.toggle('hidden');
        togglePhoneIcon.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
      });

      // 4. LAB 3: Interactive Calculator
      const calcNum1 = byId('calcNum1');
      const calcNum2 = byId('calcNum2');
      const calcOpBtns = container.querySelectorAll('.calc-op-btn');
      const calcCodeA = byId('calcCodeA');
      const calcCodeB = byId('calcCodeB');
      const calcCodeExpr = byId('calcCodeExpr');
      const calcConsoleOut = byId('calcConsoleOut');
      let currentCalcOp = '+';

      function updateCalculator() {
        const a = parseFloat(calcNum1.value) || 0;
        const b = parseFloat(calcNum2.value) || 0;
        calcCodeA.textContent = a;
        calcCodeB.textContent = b;
        calcCodeExpr.textContent = `a ${currentCalcOp} b`;

        let res;
        switch (currentCalcOp) {
          case '+': res = a + b; break;
          case '-': res = a - b; break;
          case '*': res = a * b; break;
          case '/': res = b === 0 ? 'Infinity (0 ga bo‘lib bo‘lmaydi)' : Number((a / b).toFixed(4)); break;
          case '%': res = b === 0 ? 'NaN' : a % b; break;
          case '**': res = a ** b; break;
        }
        calcConsoleOut.textContent = res;
      }

      calcOpBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          currentCalcOp = btn.dataset.op;
          calcOpBtns.forEach(b => {
            b.className = 'calc-op-btn h-11 w-11 rounded-full font-mono font-bold text-base bg-zinc-800 text-zinc-200 border border-zinc-700 hover:bg-zinc-700 transition';
          });
          btn.className = 'calc-op-btn h-11 w-11 rounded-full font-mono font-bold text-base bg-white text-zinc-950 shadow transition';
          updateCalculator();
        });
      });
      calcNum1.addEventListener('input', updateCalculator);
      calcNum2.addEventListener('input', updateCalculator);

      // 5. LAB 4: Number vs String Difference
      const diffVal1 = byId('diffVal1');
      const diffVal2 = byId('diffVal2');
      const diffNumExpr = byId('diffNumExpr');
      const diffNumRes = byId('diffNumRes');
      const diffStrExpr = byId('diffStrExpr');
      const diffStrRes = byId('diffStrRes');

      function updateDiffLab() {
        const raw1 = diffVal1.value === '' ? '0' : diffVal1.value;
        const raw2 = diffVal2.value === '' ? '0' : diffVal2.value;
        const n1 = parseFloat(raw1) || 0;
        const n2 = parseFloat(raw2) || 0;

        diffNumExpr.textContent = `${n1} + ${n2}`;
        diffNumRes.textContent = n1 + n2;

        diffStrExpr.textContent = `"${raw1}" + "${raw2}"`;
        diffStrRes.textContent = `"${raw1}${raw2}"`;
      }
      diffVal1.addEventListener('input', updateDiffLab);
      diffVal2.addEventListener('input', updateDiffLab);

      // 6. LAB 5: Boolean Elektron Davomat
      const boolAttended = byId('boolAttended');
      const boolHomework = byId('boolHomework');
      const boolCode1 = byId('boolCode1');
      const boolCode2 = byId('boolCode2');
      const boolOut1 = byId('boolOut1');
      const boolOut2 = byId('boolOut2');

      function updateBooleanLab() {
        const v1 = boolAttended.checked;
        const v2 = boolHomework.checked;
        boolCode1.textContent = v1;
        boolCode1.className = v1 ? 'text-emerald-400' : 'text-rose-400';
        boolCode2.textContent = v2;
        boolCode2.className = v2 ? 'text-emerald-400' : 'text-rose-400';
        boolOut1.textContent = v1;
        boolOut2.textContent = v2;
      }
      boolAttended.addEventListener('change', updateBooleanLab);
      boolHomework.addEventListener('change', updateBooleanLab);

      // 7. LAB 6: Null vs Undefined Tabs
      const nullTabBtns = container.querySelectorAll('.null-tab-btn');
      const nullVisualBox = byId('nullVisualBox');
      const nullCodeLine = byId('nullCodeLine');
      const nullDescText = byId('nullDescText');

      const nullStates = {
        undefined: {
          display: 'undefined',
          borderClass: 'border-rose-500 bg-rose-950/30 text-rose-300',
          code: 'let telefon;',
          desc: 'O‘zgaruvchi yaratildi, lekin unga hali hech qanday qiymat berilmadi.'
        },
        null: {
          display: 'null',
          borderClass: 'border-amber-500 bg-amber-950/30 text-amber-300',
          code: 'let telefon = null;',
          desc: 'O‘zgaruvchiga ataylab bo‘sh (null) qiymat berildi.'
        },
        string: {
          display: '+998901234567',
          borderClass: 'border-emerald-500 bg-emerald-950/30 text-white',
          code: 'let telefon = "+998901234567";',
          desc: 'O‘zgaruvchiga matnli qiymat berildi.'
        }
      };

      nullTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const st = nullStates[btn.dataset.state];
          nullTabBtns.forEach(b => {
            b.className = 'null-tab-btn rounded-full px-4 py-1.5 text-xs font-bold text-zinc-400 hover:text-white transition';
          });
          btn.className = 'null-tab-btn rounded-full px-4 py-1.5 text-xs font-bold bg-zinc-700 text-white shadow transition';
          nullVisualBox.textContent = st.display;
          nullVisualBox.className = `mx-auto max-w-md rounded-2xl border-2 py-10 px-6 font-mono text-2xl sm:text-3xl font-extrabold shadow-lg transition-all ${st.borderClass}`;
          nullCodeLine.textContent = st.code;
          nullDescText.textContent = st.desc;
        });
      });

      // 8. LAB 7: Object Builder ("O'zing avtomobil obyektini yarat")
      const carNameInput = byId('carNameInput');
      const carColorSelect = byId('carColorSelect');
      const carYearInput = byId('carYearInput');
      const carPriceInput = byId('carPriceInput');
      const carAvailableCheck = byId('carAvailableCheck');
      const carObjectOutput = byId('carObjectOutput');

      function updateCarObject() {
        const nomi = JSON.stringify(carNameInput.value);
        const rangi = JSON.stringify(carColorSelect.value);
        const yili = parseInt(carYearInput.value, 10) || 2025;
        const narxi = parseInt(carPriceInput.value, 10) || 0;
        const mavjud = carAvailableCheck.checked;

        carObjectOutput.textContent =
`let avtomobil = {
    nomi: ${nomi},
    rangi: ${rangi},
    yili: ${yili},
    narxi: ${narxi},
    mavjud: ${mavjud}
};`;
      }
      updateCarObject();
      carNameInput.addEventListener('input', updateCarObject);
      carColorSelect.addEventListener('change', updateCarObject);
      carYearInput.addEventListener('input', updateCarObject);
      carPriceInput.addEventListener('input', updateCarObject);
      carAvailableCheck.addEventListener('change', updateCarObject);

      // 9. LAB 8: Array Index Selector
      const mevalar = ['Olma', 'Banan', 'Uzum', 'Nok'];
      const arrFruitBtns = container.querySelectorAll('.arr-fruit-btn');
      const arrCodeIdx = byId('arrCodeIdx');
      const arrConsoleOut = byId('arrConsoleOut');

      arrFruitBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.idx, 10);
          arrFruitBtns.forEach(b => {
            b.className = 'arr-fruit-btn rounded-2xl border border-zinc-800 bg-[#0d1117] p-4 text-center transition hover:border-blue-500';
            b.querySelector('div:last-child').className = 'text-xs text-zinc-400 mt-0.5';
          });
          btn.className = 'arr-fruit-btn rounded-2xl border border-blue-500 bg-blue-600 p-4 text-center text-white shadow-lg shadow-blue-600/20 transition';
          btn.querySelector('div:last-child').className = 'text-xs text-blue-100 mt-0.5';
          arrCodeIdx.textContent = idx;
          arrConsoleOut.textContent = mevalar[idx];
        });
      });

      // 10. LAB 9: typeof Laboratory
      const typeofItems = [
        { label: '"Salom"', result: '"string"', note: 'Tirnoq ichidagi matn har doim "string" turiga kiradi.' },
        { label: '25', result: '"number"', note: 'Butun sonlar "number" turiga kiradi.' },
        { label: '3.14', result: '"number"', note: 'Kasr sonlar ham JavaScriptda "number" turiga kiradi.' },
        { label: 'true', result: '"boolean"', note: 'true va false mantiqiy ("boolean") qiymatlardir.' },
        { label: 'null', result: '"object"', note: 'Tarixiy xususiyat tufayli typeof null natijasi "object" chiqadi, lekin aslida u Primitive.' },
        { label: 'undefined', result: '"undefined"', note: 'Qiymat berilmagan o‘zgaruvchi turi "undefined" bo‘ladi.' },
        { label: '9007199254740993n', result: '"bigint"', note: 'Oxirida n harfi bo‘lgan katta butun son "bigint" turiga kiradi.' },
        { label: 'Symbol("Ali")', result: '"symbol"', note: 'Symbol() funksiyasi noyob "symbol" qiymat yaratadi.' },
        { label: '{ nomi: "Cobalt" }', result: '"object"', note: 'Kalit-qiymat juftliklaridan iborat obyekt turi "object".' },
        { label: '[1, 2, 3]', result: '"object"', note: 'Massivlar ham obyekt turiga kiradi. Aniq tekshirish uchun Array.isArray() ishlatiladi.' },
        { label: 'function salom() {}', result: '"function"', note: 'Funksiyalar uchun typeof maxsus "function" natijasini qaytaradi.' }
      ];

      const typeofSelect = byId('typeofSelect');
      const typeofValueBox = byId('typeofValueBox');
      const typeofHintLabel = byId('typeofHintLabel');
      const typeofResultVal = byId('typeofResultVal');
      const typeofNoteText = byId('typeofNoteText');
      const typeofRevealBtn = byId('typeofRevealBtn');

      typeofSelect.addEventListener('change', () => {
        const item = typeofItems[parseInt(typeofSelect.value, 10)];
        typeofValueBox.textContent = item.label;
        typeofHintLabel.textContent = 'Natijani avval o‘zing taxmin qil';
        typeofResultVal.textContent = '?';
        typeofNoteText.classList.add('hidden');
      });

      typeofRevealBtn.addEventListener('click', () => {
        const item = typeofItems[parseInt(typeofSelect.value, 10)];
        typeofHintLabel.textContent = 'Konsol natijasi:';
        typeofResultVal.textContent = item.result;
        typeofNoteText.textContent = item.note;
        typeofNoteText.classList.remove('hidden');
      });

      // 11. LAB 10: Aqlli Do'kon
      const shopName = byId('shopName');
      const shopPrice = byId('shopPrice');
      const shopQty = byId('shopQty');
      const shopDiscount = byId('shopDiscount');
      const shopAvailable = byId('shopAvailable');

      const shopQtyLabel = byId('shopQtyLabel');
      const shopDiscountLabel = byId('shopDiscountLabel');
      const shopTotalDisplay = byId('shopTotalDisplay');
      const shopDiscountDisplay = byId('shopDiscountDisplay');
      const shopPayBar = byId('shopPayBar');
      const shopDiscBar = byId('shopDiscBar');
      const shopFinalDisplay = byId('shopFinalDisplay');
      const shopLiveCode = byId('shopLiveCode');
      const shopReceiptBtn = byId('shopReceiptBtn');
      const shopReceiptCard = byId('shopReceiptCard');
      const receiptBody = byId('receiptBody');

      function formatSom(num) {
        return num.toLocaleString('en-US') + ' so‘m';
      }

      function updateSmartShop() {
        const mahsulot = shopName.value || 'Mahsulot';
        const narx = Math.max(0, parseInt(shopPrice.value, 10) || 0);
        const soni = parseInt(shopQty.value, 10) || 1;
        const chegirma = parseInt(shopDiscount.value, 10) || 0;
        const mavjud = shopAvailable.checked;

        shopQtyLabel.textContent = `${soni} dona`;
        shopDiscountLabel.textContent = `${chegirma}%`;

        const jami = narx * soni;
        const chegirmaSumma = Math.round(jami * chegirma / 100);
        const tolov = jami - chegirmaSumma;

        shopTotalDisplay.textContent = formatSom(jami);
        shopDiscountDisplay.textContent = formatSom(chegirmaSumma);
        shopFinalDisplay.textContent = formatSom(tolov);

        const discPct = jami > 0 ? Math.min(100, Math.round((chegirmaSumma / jami) * 100)) : 0;
        const payPct = 100 - discPct;
        shopPayBar.style.width = `${payPct}%`;
        shopDiscBar.style.width = `${discPct}%`;

        shopLiveCode.textContent =
`let mahsulot = ${JSON.stringify(mahsulot)};
let narx = ${narx};
let soni = ${soni};
let chegirma = ${chegirma};
let mavjud = ${mavjud};

let jami = narx * soni;
let chegirmaSumma = Math.round(jami * chegirma / 100);
let tolov = jami - chegirmaSumma;

console.log(tolov); // ${tolov}`;
      }

      updateSmartShop();
      [shopName, shopPrice, shopQty, shopDiscount, shopAvailable].forEach(el => {
        el.addEventListener('input', updateSmartShop);
        el.addEventListener('change', updateSmartShop);
      });

      shopReceiptBtn.addEventListener('click', () => {
        const mahsulot = shopName.value || 'Mahsulot';
        const narx = Math.max(0, parseInt(shopPrice.value, 10) || 0);
        const soni = parseInt(shopQty.value, 10) || 1;
        const chegirma = parseInt(shopDiscount.value, 10) || 0;
        const mavjud = shopAvailable.checked;
        const jami = narx * soni;
        const chegirmaSumma = Math.round(jami * chegirma / 100);
        const tolov = jami - chegirmaSumma;

        receiptBody.innerHTML = `
          <div class="flex justify-between"><span>Mahsulot:</span><span class="font-bold text-white">${escapeHTML(mahsulot)}</span></div>
          <div class="flex justify-between"><span>Holati:</span><span class="${mavjud ? 'text-emerald-400' : 'text-rose-400'}">${mavjud ? 'Sotuvda mavjud' : 'Sotuvda yo‘q'}</span></div>
          <div class="flex justify-between"><span>1 dona narxi:</span><span>${formatSom(narx)}</span></div>
          <div class="flex justify-between"><span>Miqdori:</span><span>${soni} dona</span></div>
          <div class="flex justify-between"><span>Jami summa:</span><span>${formatSom(jami)}</span></div>
          <div class="flex justify-between text-amber-300"><span>Chegirma (${chegirma}%):</span><span>-${formatSom(chegirmaSumma)}</span></div>
          <div class="flex justify-between text-sm font-bold text-emerald-400 pt-1 border-t border-zinc-800"><span>YAKUNIY TO‘LOV:</span><span>${formatSom(tolov)}</span></div>
        `;
        shopReceiptCard.classList.remove('hidden');
      });

      // 12. Independent Tasks Counter (0/8)

}
