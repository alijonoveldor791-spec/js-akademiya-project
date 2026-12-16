const task=(title,task,samples,hint,solution,extra={})=>({level:title,task,samples,hint,solution,...extra});
export const conditionalPractices=[
 task('1. Velosiped yoki kitob','Yodlangan so‘zlar soni kamida 500 bo‘lsa “Velosiped”, kamida 300 bo‘lsa “Kitob”, aks holda “Yangi shart” chiqaring.','299 → Yangi shart; 300 → Kitob; 499 → Kitob; 500 → Velosiped','Avval eng yuqori chegarani tekshiring.',`const sozlarSoni = 350;
if (sozlarSoni >= 500) {
  console.log("Velosiped");
} else if (sozlarSoni >= 300) {
  console.log("Kitob");
} else {
  console.log("Yangi shart");
}`),
 task('2. Juft yoki toq','Butun son juft yoki toqligini aniqlang.','8 → Juft; 7 → Toq; 0 → Juft; -3 → Toq','Sonni 2 ga bo‘lgandagi qoldiqni tekshiring.',`const son = 8;
if (son % 2 === 0) {
  console.log("Juft");
} else {
  console.log("Toq");
}`),
 task('3. Test natijasi','0–100 oralig‘idagi butun ball uchun: 90–100 “A’lo”, 60–89 “O‘tdi”, 0–59 “Qayta topshiradi” chiqaring.','59 → Qayta topshiradi; 60 → O‘tdi; 89 → O‘tdi; 90 → A’lo','90 chegarasini 60 dan oldin tekshiring.',`const ball = 76;
if (ball >= 90) {
  console.log("A’lo");
} else if (ball >= 60) {
  console.log("O‘tdi");
} else {
  console.log("Qayta topshiradi");
}`),
 task('4. Xatoni toping','Boshlang‘ich koddagi ikkita xatoni tuzating: 500 ta so‘zga velosiped, 300–499 taga kitob berilishi kerak.','299 → Yangi shart; 300 → Kitob; 500 → Velosiped','Shartlar tartibi va chegaradagi tenglikka e’tibor bering.',`const sozlarSoni = 500;
if (sozlarSoni >= 500) {
  console.log("Velosiped");
} else if (sozlarSoni >= 300) {
  console.log("Kitob");
} else {
  console.log("Yangi shart");
}`,{starter:`const sozlarSoni = 500;
if (sozlarSoni > 300) {
  console.log("Kitob");
} else if (sozlarSoni > 500) {
  console.log("Velosiped");
} else {
  console.log("Yangi shart");
}`}),
 task('5. Qiymatni qadam-baqadam kuzating','Quyidagi kodda ball har bir if dan keyin nechaga teng bo‘lishini avval taxmin qiling. Keyingi if yangilangan qiymatni tekshiradi.','20 → 30 → 23 → 25; yakuniy natija: 25','Bu alohida if bloklari: har biri tekshiriladi. Qiymatni o‘zgartirish uchun let kerak.',`let ball = 20;
if (ball >= 20) {
  ball = ball + 10;
}
if (ball >= 30) {
  ball = ball - 7;
}
if (ball < 25) {
  ball = ball + 2;
}
console.log(ball);`,{trace:true})
];
export const conditionalHomework=[
 task('1. Musbat, manfiy yoki nol','Sonning holatini chiqaring.','9 → Musbat; -4 → Manfiy; 0 → Nol','Avval noldan katta, keyin noldan kichik holatni tekshiring.',`const son = -4;
if (son > 0) {
  console.log("Musbat");
} else if (son < 0) {
  console.log("Manfiy");
} else {
  console.log("Nol");
}`),
 task('2. Ikki sondan kattasi','Katta sonni, sonlar teng bo‘lsa “Teng” xabarini chiqaring.','8, 12 → 12; 12, 8 → 12; 8, 8 → Teng','Uchta holat bor: a > b, a < b va tenglik.',`const a = 8;
const b = 12;
if (a > b) {
  console.log(a);
} else if (a < b) {
  console.log(b);
} else {
  console.log("Teng");
}`),
 task('3. Xarid chegirmasi','Manfiy bo‘lmagan xarid summasi uchun: 100 000 so‘mdan boshlab 10%, 50 000 so‘mdan boshlab 5% chegirma qo‘llang. Yakuniy narxni chiqaring.','49999 → 49999; 50000 → 47500; 75000 → 71250; 100000 → 90000','10% chegirmada summaning 90%, 5% chegirmada 95% qismi to‘lanadi.',`let summa = 75000;
if (summa >= 100000) {
  summa = summa * 0.9;
} else if (summa >= 50000) {
  summa = summa * 0.95;
}
console.log(summa);`),
 task('4. Kirishni tekshirish','Mashqdagi login “oquvchi” va parol “js123” bo‘lsa “Xush kelibsiz”, aks holda “Login yoki parol xato” chiqaring.','oquvchi, js123 → Xush kelibsiz; oquvchi, xato → Login yoki parol xato','Ikkala taqqoslashni && bilan bog‘lang.',`const login = "oquvchi";
const parol = "js123";
if (login === "oquvchi" && parol === "js123") {
  console.log("Xush kelibsiz");
} else {
  console.log("Login yoki parol xato");
}`),
 task('5. Kichik loyiha: baholash dasturi','Butun ball 0–100 oralig‘idan tashqarida bo‘lsa “Noto‘g‘ri ball” chiqaring. Aks holda 90 dan boshlab “A’lo”, 60 dan boshlab “O‘tdi”, qolganida “Qayta topshiradi” chiqaring.','-1 → Noto‘g‘ri ball; 0 → Qayta topshiradi; 60 → O‘tdi; 90 → A’lo; 101 → Noto‘g‘ri ball','Noto‘g‘ri oraliqni avval tekshiring: ball < 0 || ball > 100.',`const ball = 101;
if (ball < 0 || ball > 100) {
  console.log("Noto‘g‘ri ball");
} else if (ball >= 90) {
  console.log("A’lo");
} else if (ball >= 60) {
  console.log("O‘tdi");
} else {
  console.log("Qayta topshiradi");
}`),
 task('6. Bonus va xarajat','let balans = 50000 bilan boshlang. Balans kamida 50000 bo‘lsa 10000 bonus qo‘shing. Keyin yangilangan balans kamida 60000 bo‘lsa 25000 ayiring. So‘ng balans 40000 dan kam bo‘lsa 5000 qo‘shing. Har bosqichdagi va yakuniy qiymatni chiqaring.','Boshlanish: 50000; bonusdan keyin: 60000; xarajatdan keyin: 35000; yordamdan keyin: 40000','Uchta alohida if yozing. Har biri oldingi bosqichdan qolgan qiymatni oladi.',`let balans = 50000;
console.log("Boshlanish:", balans);
if (balans >= 50000) {
  balans = balans + 10000;
}
console.log("Bonusdan keyin:", balans);
if (balans >= 60000) {
  balans = balans - 25000;
}
console.log("Xarajatdan keyin:", balans);
if (balans < 40000) {
  balans = balans + 5000;
}
console.log("Yordamdan keyin:", balans);`)
];

const statements = [
 ['O‘quvchi bir oy davomida ingliz tilidan yangi so‘zlar yod oldi. Otasi unga 500 ta yoki undan ko‘p so‘z uchun velosiped, 300 tadan 499 tagacha so‘z uchun kitob va’da qildi. Agar o‘quvchi 300 tadan kam so‘z yod olsa, keyingi oy uchun yangi shart belgilanadi. Yodlangan so‘zlar soniga qarab tegishli xabarni chiqaruvchi dastur yozing.', 'sozlarSoni — yodlangan so‘zlar sonini bildiruvchi manfiy bo‘lmagan butun son.', 'Konsolga aynan bitta xabar chiqaring: “Velosiped”, “Kitob” yoki “Yangi shart”.'],
 ['Butun son berilgan. Agar son 2 ga qoldiqsiz bo‘linsa, u juft, aks holda toq hisoblanadi. Berilgan sonning juft yoki toqligini aniqlovchi dastur yozing. Nol ham juft son hisoblanadi.', 'son — musbat, manfiy yoki nolga teng butun son.', 'Konsolga “Juft” yoki “Toq” xabarini chiqaring.'],
 ['O‘quvchi testdan 0 dan 100 gacha ball oldi. 90–100 ball olgan o‘quvchiga “A’lo”, 60–89 ball olganiga “O‘tdi”, 0–59 ball olganiga “Qayta topshiradi” natijasi beriladi. Ballga mos natijani aniqlovchi dastur yozing. Barcha oraliqlarning ikkala chegarasi ham hisobga olinadi.', 'ball — 0–100 oralig‘idagi butun son.', 'Konsolga ballga mos bitta natija xabarini chiqaring.'],
 ['Quyida o‘quvchiga sovg‘a tanlaydigan xato kod berilgan. Dastur 500 ta va undan ko‘p so‘z uchun “Velosiped”, 300–499 ta so‘z uchun “Kitob”, 0–299 ta so‘z uchun “Yangi shart” chiqarishi kerak. Shartlarning tartibini va taqqoslash belgilarini tuzatib, kodni barcha ko‘rsatilgan oraliqlarda to‘g‘ri ishlaydigan qiling.', 'sozlarSoni — manfiy bo‘lmagan butun son; tuzatiladigan kod quyida berilgan.', 'Tuzatilgan dastur konsolga faqat bitta mos xabarni chiqarsin. Uni 299, 300, 499 va 500 qiymatlarida tekshiring.'],
 ['O‘yindagi boshlang‘ich ball 20 ga teng. Birinchi bosqichda ball kamida 20 bo‘lsa, unga 10 qo‘shiladi. Ikkinchi bosqichda shu paytdagi ball kamida 30 bo‘lsa, undan 7 ayiriladi. Uchinchi bosqichda shu paytdagi ball 25 dan kichik bo‘lsa, unga 2 qo‘shiladi. Bosqichlar shu tartibda, bir martadan bajariladi. Kodni ishga tushirishdan oldin har bir bosqichdan keyingi ballni hisoblang va yakuniy natijani aniqlang.', 'let ball = 20; har bir bosqich oldingi bosqichda yangilangan ball bilan ishlaydi.', 'Qaydlarga boshlang‘ich va uch bosqichdan keyingi qiymatlarni yozing. Dastur konsolga yakuniy ballni chiqarsin.'],
 ['Butun son berilgan. Uning noldan katta, noldan kichik yoki nolga teng ekanini aniqlovchi dastur yozing.', 'son — istalgan butun son.', 'Son noldan katta bo‘lsa “Musbat”, noldan kichik bo‘lsa “Manfiy”, nolga teng bo‘lsa “Nol” chiqaring.'],
 ['Ikkita son berilgan. Ularni taqqoslab, kattasini aniqlovchi dastur yozing. Agar ikkala son bir xil qiymatga ega bo‘lsa, tenglik haqida xabar bering.', 'a va b — ikkita son. Ular manfiy, musbat yoki nol bo‘lishi mumkin.', 'Konsolga katta sonning qiymatini, sonlar teng bo‘lsa “Teng” xabarini chiqaring.'],
 ['Do‘kon xarid summasiga qarab chegirma beradi. Xarid 100 000 so‘m yoki undan ko‘p bo‘lsa 10%, 50 000 so‘mdan boshlab 100 000 so‘mgacha bo‘lsa 5% chegirma beriladi; bunda 100 000 so‘m ikkinchi oraliqqa kirmaydi. 50 000 so‘mdan kam xaridga chegirma berilmaydi. Faqat bitta chegirma qo‘llanadi. Xaridor to‘lashi kerak bo‘lgan yakuniy summani hisoblang.', 'summa — xaridning chegirmagacha bo‘lgan, manfiy bo‘lmagan qiymati, so‘mda.', 'Konsolga chegirma ayirilganidan keyingi summani son ko‘rinishida chiqaring. Kasrli natijani yaxlitlash talab qilinmaydi.'],
 ['O‘quv tizimiga kirish uchun login va parol tekshiriladi. To‘g‘ri login — “oquvchi”, to‘g‘ri parol — “js123”. Faqat ikkala qiymat ham mos kelganda kirishga ruxsat beriladi. Ulardan bittasi yoki ikkalasi xato bo‘lsa, xato xabarini chiqaruvchi dastur yozing. Katta-kichik harflar farqlanadi.', 'login va parol — tekshiriladigan ikkita matn qiymati.', 'Ikkalasi to‘g‘ri bo‘lsa “Xush kelibsiz”, aks holda “Login yoki parol xato” chiqaring.'],
 ['Test natijasini baholaydigan dastur yozing. Avval ballning 0–100 oralig‘ida ekanini tekshiring. Ball 0 dan kichik yoki 100 dan katta bo‘lsa, uni baholamang va xato xabarini chiqaring. To‘g‘ri ball uchun 90–100 oralig‘ida “A’lo”, 60–89 oralig‘ida “O‘tdi”, 0–59 oralig‘ida “Qayta topshiradi” natijasini chiqaring.', 'ball — istalgan butun son; u 0–100 oralig‘idan tashqarida ham bo‘lishi mumkin.', 'Konsolga aynan bitta xabar chiqaring: “Noto‘g‘ri ball”, “A’lo”, “O‘tdi” yoki “Qayta topshiradi”.'],
 ['Hisobda dastlab 50 000 so‘m bor. Amallar quyidagi tartibda bir martadan bajariladi: balans kamida 50 000 so‘m bo‘lsa, 10 000 so‘m bonus qo‘shiladi; keyin yangilangan balans kamida 60 000 so‘m bo‘lsa, xarajat uchun 25 000 so‘m ayiriladi; so‘ng qolgan balans 40 000 so‘mdan kam bo‘lsa, 5 000 so‘m yordam qo‘shiladi. Shart bajarilmagan bosqichda balans o‘zgarmaydi. Uchta alohida if yordamida balans o‘zgarishini hisoblovchi dastur yozing.', 'let balans = 50000; barcha summalar so‘mda. Har bir shart eng oxirgi yangilangan balansni tekshiradi.', 'Konsolga to‘rt qatorda boshlang‘ich balansni, bonusdan keyingi, xarajatdan keyingi va yordamdan keyingi balansni tegishli izoh bilan chiqaring.']
];
// Masala sharti, berilganlar va chiqarish talabi barcha ko‘rinishlarda bir xil.
[...conditionalPractices,...conditionalHomework].forEach((item,index)=>{
 const [statement,given,output]=statements[index];
 Object.assign(item,{task:statement,given,output});
});

Object.assign(conditionalPractices[0], {
 level: '1. Yetkazib berish narxi',
 task: 'Onlayn do‘kon buyurtmani manzilgacha yetkazib beradi. Manzilgacha bo‘lgan masofa 5 km yoki undan kam bo‘lsa, yetkazib berish 10 000 so‘m turadi. Masofa 5 km dan katta, lekin 10 km yoki undan kam bo‘lsa, narx 20 000 so‘m bo‘ladi. Masofa 10 km dan katta bo‘lsa, narx 30 000 so‘m bo‘ladi. Berilgan masofaga qarab yetkazib berish narxini aniqlovchi dastur yozing.',
 given: 'masofa — do‘kondan manzilgacha bo‘lgan, noldan katta son, kilometrda. Masofa kasr son ham bo‘lishi mumkin.',
 output: 'Konsolga yetkazib berish narxini son ko‘rinishida chiqaring: 10000, 20000 yoki 30000.',
 samples: '3 → 10000; 5 → 10000; 5.5 → 20000; 10 → 20000; 11 → 30000',
 hint: 'Avval masofa <= 5 shartini, keyin masofa <= 10 shartini tekshiring. Qolgan holat else ga tegishli.',
 solution: `const masofa = 7;
if (masofa <= 5) {
  console.log(10000);
} else if (masofa <= 10) {
  console.log(20000);
} else {
  console.log(30000);
}`
});
