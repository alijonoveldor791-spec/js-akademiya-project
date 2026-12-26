import { annotations } from './annotations.js';
import ternaryReading from './lesson11-reading.json' with { type: 'json' };
const h=text=>({type:'heading',text}), p=text=>({type:'paragraph',text}), c=text=>({type:'code',text});
const task=(level,task,samples,hint,solution)=>({level,task,samples,hint,solution,given:'Koddagi qiymatlar; ularni namunalarga mos almashtiring.',output:'Shartga mos yorliq konsolga chiqariladi.'});
const projectCode="const magazinNomi = \"Baraka elektron magazini\";\nconst xaridorIsmi = \"Aziza\";\nconst mahsulotNomi = \"Daftar\";\nconst narx = 12500.5;\nconst omborSoni = 10;\nconst mavjud = omborSoni > 0;\nconst kiritilganMiqdor = \"2\";\nconst miqdor = Number(kiritilganMiqdor);\nconst yaxlitNarx = Math.round(narx);\nconst buyurtmaRaqami = Math.floor(Math.random() * 9000) + 1000;\nconst savatSummasi = yaxlitNarx * miqdor;\nconst xaridorPuli = 100000;\nconst miqdorTogri = miqdor > 0 && miqdor % 1 === 0;\nconst sotibOlishMumkin = miqdorTogri && mavjud && miqdor <= omborSoni && xaridorPuli >= savatSummasi;\nlet chegirma = 0;\nif (savatSummasi >= 100000) {\n  chegirma = savatSummasi * 0.1;\n}\nlet yetkazish = 15000;\nif (savatSummasi >= 200000) {\n  yetkazish = 0;\n}\nconst tolov = savatSummasi - chegirma + yetkazish;\nconst yorliq = mavjud ? \"Bor\" : \"Tugagan\";\nconsole.log(magazinNomi);\nconsole.log(\"Salom, \" + xaridorIsmi + \"!\");\nconsole.log(\"Buyurtma raqami:\", buyurtmaRaqami);\nconsole.log(mahsulotNomi, \"—\", yorliq);\nconsole.log(\"Bir dona narxi:\", yaxlitNarx);\nconsole.log(\"Miqdor:\", miqdor);\nconsole.log(\"Savat:\", savatSummasi);\nconsole.log(\"Chegirma:\", chegirma);\nconsole.log(\"Yetkazish:\", yetkazish);\nconsole.log(\"To‘lov:\", tolov);\nif (sotibOlishMumkin && xaridorPuli >= tolov) {\n  console.log(\"Buyurtma qabul qilindi\");\n} else {\n  console.log(\"Miqdor, ombor yoki to‘liq to‘lov uchun pulni tekshiring\");\n}";
const code = "const sozlarSoni = 500;\nconst sovga = sozlarSoni >= 500 ? \"Velosiped\" : \"Kitob\";\n\nconsole.log(sovga); // Velosiped";
export const lesson11={
 schemaVersion:3,
 title:'Ternary operator',
 concept:'Ternary operator shartga qarab ikki qiymatdan birini tanlaydi.',
 intro:'500 ta so‘z yodlasangiz Velosiped, aks holda Kitob: ikki qiymatdan birini tanlaymiz.',
 principle:'shart ? rostQiymat : yolgonQiymat — bitta qiymat tanlash uchun ishlatiladi.',
 objectives:['Ternary operatorning uch qismini tushuntirish','Shartga qarab sovg‘a tanlash','499 va 500 chegarasidagi natijalarni tekshirish'],
 webUse:'Magazin katalogida mahsulotning mavjudlik yorlig‘ini ko‘rsatish',
 expectedExample:{expression:'500 >= 500 ? "Velosiped" : "Kitob"',result:'Velosiped'},
 reading:ternaryReading,
 projectReading:[
  h('Magazinga qo‘shamiz'),
  p('1. Magazin nomi, xaridor, mahsulot, narx va ombor qoldig‘ini saqlaymiz. Qadam mustaqil ishlashi uchun ism va kiritilgan miqdor tayyor qiymatlar bilan berilgan; ularni o‘zingiz o‘zgartiring.'),
  p('2. Miqdor matnini `Number()` bilan songa aylantiramiz. Narxni `Math.round()` bilan yaxlitlaymiz. `Math.floor(Math.random() * 9000) + 1000` bilan 1000–9999 oralig‘ida buyurtma raqami olamiz. Savat, chegirma va yetkazish haqini hisoblaymiz.'),
  p('3. Yangi qism: `mavjud ? "Bor" : "Tugagan"` bilan yorliq tanlaymiz. Buyurtmadan oldin miqdor musbat butun sonligini, omborni va yetkazish bilan birga to‘liq to‘lov uchun pul yetishini tekshiramiz.'),
  h('Loyihaning shu paytgacha bo‘lgan to‘liq kodi'),
  c(projectCode),
  p('Laboratoriyada yoki VS Code terminalida `node public/projects/magazin/steps/lesson-11.js` buyrug‘i bilan bajaring. Natija: «Daftar — Bor», savat 25002 so‘m, chegirma 0, yetkazish 15000, to‘lov 40002 so‘m. Buyurtma raqami har safar o‘zgarishi mumkin.'),
  p('Tekshiring: `omborSoni` 0 bo‘lsa «Tugagan» chiqishi va buyurtma rad etilishi kerak. Miqdorni "0", "-1", "2.5" yoki "salom" qiling. Nega bunday buyurtmalar qabul qilinmaydi?')
 ],
 code,
 legacyLabCode:projectCode,
 lineExplanations:code.split('\n').map((code,i)=>({line:i+1,code,explanation:annotations[10][i]})),
 bug:{code:'const sozlarSoni = 499;\nconst sovga = sozlarSoni >= 499 ? "Velosiped" : "Kitob";\nconsole.log(sovga);',hint:'Velosiped uchun kamida 500 ta so‘z kerak. Taqqoslash chegarasini tekshiring.'},
 practices:[
  task('1. Mahsulot yorlig‘i','Qoldiq musbat bo‘lsa «Bor», aks holda «Tugagan» chiqaring.','10 → Bor; 1 → Bor; 0 → Tugagan','Qoldiqni 0 bilan > orqali solishtiring.','const omborSoni = 10;\nconsole.log(omborSoni > 0 ? "Bor" : "Tugagan");'),
  task('2. Chegirma yorlig‘i','Savat 100000 yoki undan ko‘p bo‘lsa «10% chegirma», aks holda «Chegirmasiz» chiqaring.','99999 → Chegirmasiz; 100000 → 10% chegirma; 100001 → 10% chegirma','Tenglik holatini >= bilan kiriting.','const summa = 100000;\nconsole.log(summa >= 100000 ? "10% chegirma" : "Chegirmasiz");'),
  task('3. Xaridga ruxsat','Omborda mahsulot bo‘lsa va pul to‘liq to‘lovga yetsa «Buyurtma mumkin», aks holda «Tekshiring» chiqaring.','1 dona, 40002 so‘m → Buyurtma mumkin; 0 dona, 40002 so‘m → Tekshiring; 1 dona, 40001 so‘m → Tekshiring','Shartlarni && bilan bog‘lang.','const omborSoni = 1;\nconst pul = 40002;\nconst tolov = 40002;\nconsole.log(omborSoni > 0 && pul >= tolov ? "Buyurtma mumkin" : "Tekshiring");')
 ],
 practice:'Avval natijani taxmin qiling, keyin berilgan holatlar bilan kodni bajaring.',
 homeworkTasks:[
  task('1. Yetkazish yorlig‘i','Savat 200000 yoki undan ko‘p bo‘lsa «Bepul», aks holda «15000 so‘m» chiqaring.','199999 → 15000 so‘m; 200000 → Bepul; 200001 → Bepul','Bepul yetkazish chegarasi ham kiradi.','const summa = 200000;\nconsole.log(summa >= 200000 ? "Bepul" : "15000 so‘m");'),
  task('2. Ombor yetarliligi','Miqdor musbat butun son va qoldiqdan oshmasa «Yetarli», aks holda «Tekshiring» chiqaring.','10 dona qoldiq: 10 → Yetarli; 11 → Tekshiring; 0 → Tekshiring; 2.5 → Tekshiring','Musbatlikni, % 1 orqali butunlikni va <= orqali qoldiqni tekshiring.','const omborSoni = 10;\nconst miqdor = 10;\nconsole.log(miqdor > 0 && miqdor % 1 === 0 && miqdor <= omborSoni ? "Yetarli" : "Tekshiring");')
 ],
 home:'Ikki vazifani mustaqil bajaring. Chegaraviy holatlar natijalarini qaydlarga yozing.',
 check:'Ombor 0 va 1; savat 99999, 100000, 199999 va 200000; pul to‘lovga teng yoki bir so‘m kam bo‘lgan holatlarni sinang.',
 quiz:[
  ['Sintaksis','Mahsulot yorlig‘ini qaysi yozuv to‘g‘ri tanlaydi?',['son > 0 ? "Bor" : "Tugagan"','son > 0 : "Bor" ? "Tugagan"','son > 0 ? "Bor" ; "Tugagan"'],0,'Avval shart, ? dan keyin rost qiymat, : dan keyin yolg‘on qiymat.'],
  ['Natija','Omborda 0 dona: console.log(0 > 0 ? "Bor" : "Tugagan"); nima chiqaradi?',['Bor','Tugagan','false'],1,'0 > 0 yolg‘on. Operator false emas, «Tugagan» matnini qaytaradi.'],
  ['Xatoni topish','100000 so‘mga ham chegirma kerak. summa > 100000 ? 10 : 0 kodini qanday tuzatasiz?',['? o‘rniga : qo‘yaman','> o‘rniga >= yozaman','10 o‘rniga 100 yozaman'],1,'>= chegaradagi 100000 ni ham qabul qiladi.'],
  ['Mantiq','Mahsulot bor, pul yetmaydi: true && false ? "Buyurtma mumkin" : "Tekshiring" natijasi nima?',['Buyurtma mumkin','Tekshiring','true'],1,'&& uchun ikkala shart ham rost bo‘lishi kerak.'],
  ['Amaliy vaziyat','Ternary qaysi magazin vazifasi uchun qulay?',['Bor / Tugagan yorlig‘ini tanlash','Har yo‘lda o‘nta buyruq bajarish','Besh kategoriya uchun turli bloklar bajarish'],0,'Ternary ikki qiymatdan bittasini tanlash uchun qulay.']
 ].map(([type,question,options,answer,explanation],i)=>({id:`q${i+1}`,type,question,options,answer,explanation}))
};
