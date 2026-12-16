const questions=[
 ['Arifmetik ifodada amal bajariladigan qiymat nima deb ataladi?',['Operator','Operand','Natija','Sintaksis'],1,'Amal bajariladigan qiymat operand, amal belgisi esa operator deb ataladi.'],
 ['Quyidagi qaysi misolda unar (bitta operandli) operator qo‘llanilgan?',['10 + 5','10 - 5','-5','10 * 5'],2,'-5 yozuvidagi unar minus bitta operand — 5 bilan ishlaydi.'],
 ['let a = 10; let b = 5; let natija = a + b; kodida a + b qismi nima deb ataladi?',['Operator','Operand','Ifoda (Expression)','O‘zgaruvchi'],2,'a + b hisoblanadigan qiymat hosil qiladi, shu sababli u ifoda hisoblanadi.'],
 ['JavaScriptda qo‘shish (+), ayirish (-), ko‘paytirish (*), bo‘lish (/), qoldiq (%) va darajaga ko‘tarish (**) operatorlaridan tashqari yana qaysi ikkita arifmetik operator mavjud?',['+= va -=','++ va --','&& va ||','== va ==='],1,'++ qiymatni bittaga oshiradi, -- esa bittaga kamaytiradi. += va -= biriktirilgan tayinlash operatorlaridir.'],
 ['Quyidagi kod bajarilganda konsolda qanday natija chiqadi?\nconsole.log(10 + "5");',['15','"105"','NaN','50'],1,'Operandlardan biri matn bo‘lgani uchun + ularni birlashtirib, "105" matnini hosil qiladi.'],
 ['Son va matn + operatori orqali birlashtirilganda natijaning matnga aylanish jarayoni nima deb ataladi?',['TypeError','Exponentiation','Concatenation','Decrement'],2,'Bu holatda + matnlarni birlashtiradi. Matnlarni birlashtirish concatenation deb ataladi.'],
 ['console.log("10" + "5"); ifodasining natijasi va ma’lumot turi qanday bo‘ladi?',['15 — Number','"105" — String','"15" — String','NaN — Number'],1,'Ikki matn + bilan ulanadi: natija "105", uning turi String.'],
 ['O‘yin qahramonining sog‘lig‘i (let jon = 100;) bo‘lib, unga let zarar = 35; miqdorida zarba berildi. jon = jon - zarar; amalidan keyin jon qiymati nechaga teng bo‘ladi?',['135','35','65','100'],2,'100 dan 35 ayiriladi: jon = 65.'],
 ['JavaScriptda ikki sonni ko‘paytirish uchun qaysi belgidan foydalaniladi?',['×','x','*','**'],2,'JavaScriptda ko‘paytirish belgisi *, darajaga ko‘tarish belgisi esa **.'],
 ['Xodim kuniga 150000 so‘mdan 22 kun ishladi. 150000 * 22 ifodasi qanday natija qaytaradi?',['330000','3300000','3000000','3500000'],1,'150000 × 22 = 3300000 so‘m.'],
 ['console.log(10 / 4); kodining natijasi nima bo‘ladi?',['2','2.5','3','0.4'],1,'Oddiy Number qiymatlarini bo‘lish kasr natija ham qaytaradi: 10 / 4 = 2.5.'],
 ['To‘rtta fandan 5, 4, 5 va 3 baholar olindi. (5 + 4 + 5 + 3) / 4 ifodasining natijasi nechaga teng?',['4','4.5','4.25','4.75'],2,'Baholar yig‘indisi 17. O‘rtacha qiymat 17 / 4 = 4.25.'],
 ['JavaScriptda % operatori qanday vazifani bajaradi?',['Sonning foizini hisoblaydi','Butun qismini ajratadi','Bo‘lishdan ortib qolgan qoldiqni hisoblaydi','Sonni darajaga ko‘taradi'],2,'% operatori bo‘lish qoldig‘ini qaytaradi; u foizni bevosita hisoblamaydi.'],
 ['console.log(3 % 5); ifodasi konsolga qanday qiymat chiqaradi?',['0','2','3','5'],2,'3 ichida 5 ta to‘liq birlik yo‘q: 3 = 5 × 0 + 3. Qoldiq 3.'],
 ['17 ta mahsulotni sig‘imi 8 ta bo‘lgan qutilarga joylashtirganda ortib qolgan mahsulotlar sonini qaysi ifoda aniqlaydi?',['17 / 8','17 % 8','8 % 17','17 * 8'],1,'17 % 8 = 1: ikkita to‘liq qutidan keyin bitta mahsulot ortadi.'],
 ['Butun sonning juft yoki toq ekanligini aniqlash uchun qaysi tekshiruvdan foydalaniladi?',['son / 2 === 0','son % 2 === 0','son ** 2 === 0','son - 2 === 0'],1,'Butun sonni 2 ga bo‘lgandagi qoldiq 0 bo‘lsa, u juft son hisoblanadi.'],
 ['console.log(2 ** 3); ifodasining natijasi nechaga teng?',['6','5','8','9'],2,'2 ** 3 = 2 × 2 × 2 = 8.'],
 ['JavaScriptda 25 sonining kvadrat ildizini daraja operatori (**) yordamida qanday hisoblash mumkin?',['25 ** 2','25 ** -2','25 ** 0.5','25 ** 0'],2,'0.5 daraja musbat sonning kvadrat ildizini beradi: 25 ** 0.5 = 5.'],
 ['console.log(10 ** 0); ifodasining natijasi nima bo‘ladi?',['0','1','10','NaN'],1,'Nol darajaga ko‘tarilgan noldan farqli son 1 ga teng: 10 ** 0 = 1.'],
 ['Quyidagi kod bajarilgandan so‘ng a va b o‘zgaruvchilari qanday qiymatga ega bo‘ladi?\nlet a = 5;\nlet b = a++;',['a = 5, b = 5','a = 6, b = 6','a = 6, b = 5','a = 5, b = 6'],2,'Postfix a++ avval eski qiymatni b ga beradi, keyin a ni oshiradi: a = 6, b = 5.'],
 ['Quyidagi kod bajarilgandan so‘ng a va b o‘zgaruvchilari qanday qiymatga ega bo‘ladi?\nlet a = 5;\nlet b = ++a;',['a = 6, b = 5','a = 6, b = 6','a = 5, b = 6','a = 5, b = 5'],1,'Prefix ++a avval a ni oshiradi, so‘ng yangi qiymatni b ga beradi: ikkalasi ham 6.'],
 ['let jon = 5; jon--; kodidan so‘ng jon ning qiymati nechaga teng bo‘ladi?',['6','5','4','3'],2,'-- qiymatni bittaga kamaytiradi: 5 − 1 = 4.'],
 ['Arifmetik amallar bajarilish tartibida (ustuvorlik bo‘yicha) eng yuqori o‘rinda qaysi belgi turadi?',['** (darajaga ko‘tarish)','*, /, %','() (qavslar)','+, -'],2,'Qavs ichidagi ifoda avval hisoblanadi. Qavslar odatiy amal tartibini boshqaradi.'],
 ['let natija = 5 + 2 ** 3 * 4 - 10 / 2; ifodasining yakuniy qiymati nechaga teng?',['32','14','27','19'],0,'Avval 2 ** 3 = 8, keyin 8 × 4 = 32 va 10 / 2 = 5. So‘ng 5 + 32 − 5 = 32.'],
 ['Darajaga ko‘tarish (**) amallari ketma-ket kelganda qaysi yo‘nalishda guruhlanadi?',['Chapdan o‘ngga','O‘ngdan chapga','Faqat qavs qo‘yilganda ishlaydi','Kichik sondan katta songa'],1,'** operatori o‘ngdan chapga guruhlanadi: a ** b ** c = a ** (b ** c).'],
 ['console.log(2 ** 3 ** 2); ifodasining natijasi nechaga teng?',['64','12','512','36'],2,'2 ** (3 ** 2) = 2 ** 9 = 512.'],
 ['JavaScript ayrim arifmetik amallarda qiymatlarni avtomatik ravishda boshqa turga o‘tkazishi nima deb ataladi?',['Concatenation','Type coercion','Operator precedence','BigInt conversion'],1,'Qiymatlarning avtomatik tur o‘zgarishi type coercion deb ataladi.'],
 ['console.log("10" - 5); ifodasi qanday natija qaytaradi?',['"105"','5','"5"','NaN'],1,'Ayirish operatori "10" matnini songa aylantiradi: 10 − 5 = 5. Natija Number.'],
 ['console.log(true + 5); va console.log(null + 5); ifodalari mos ravishda qanday natijalar qaytaradi?',['6 va 5','5 va NaN','NaN va 5','TypeError va 5'],0,'Sonli kontekstda true → 1, null → 0. Shu sababli natijalar 6 va 5 bo‘ladi.'],
 ['Quyidagi qaysi ifoda bajarilganda TypeError xatoligi yuzaga keladi?',['undefined + 5','"Salom" * 5','10n + 5n','10n + 5'],3,'10n — BigInt, 5 esa Number. Ularni bevosita qo‘shish TypeError beradi. Dastlabki ikki ifoda NaN, 10n + 5n esa 15n qaytaradi.']
];

export const arithmeticQuiz=questions.map(([question,options,answer,explanation],i)=>({
 id:`arithmetic-extra-${i+1}`,type:'Arifmetik operatorlar',question,options,answer,explanation
}));
