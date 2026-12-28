export const magazinStages05to07 = {
  'lesson-05': {
    topic: 'Savat, qarz va ombor qoldig‘i',
    situation: 'Xaridor 2 ta Noutbuk oladi va 5000000 so‘m to‘laydi. Sotuvchi savat, qolgan qarz va ombordagi sonni hisoblashi kerak.',
    current: '03-darsda Noutbuk, narx va miqdorni saqladik. 04-darsda qiymatlarning turini ko‘rdik. Bugun sonlar bilan hisoblaymiz.',
    concept: '+ qo‘shadi, - ayiradi, * ko‘paytiradi, / bo‘ladi. % bo‘lishdan qolgan qoldiqni beradi. Masalan, 10 % 3 = 1: 10 ichida 3 dan uchta bor, 1 ortib qoladi.',
    example: 'console.log(10 % 3);\nconsole.log(2 * 4500000.5);\nconsole.log(9000001 - 5000000);',
    exampleResult: '1\n9000001\n4000001',
    preparation: '04-darsdagi qiymatlar saqlanadi. Yangi hisob qatorlarini script.js ichida miqdor va pul qiymatlaridan keyin yozing.',
    cleanup: 'Mahsulot, narx va miqdorni qayta yozmang. Bugun faqat savat, qarz va ombor qoldig‘i uchun uchta yangi hisob qo‘shamiz.',
    guidedSteps: [
      { title: 'Savat summasini toping', code: 'const savatSummasi = narx * miqdor;', why: 'Narx va miqdor qatorlaridan keyin yozing. Bir dona narxni dona soniga ko‘paytiramiz.', result: '4500000.5 × 2 = 9000001' },
      { title: 'Qarz va ombor qoldig‘ini toping', code: 'const qarz = savatSummasi - tolangan;\nconst omborQoldigi = omborSoni - miqdor;', why: 'Savat qatoridan keyin yozing. Avval to‘langan pulni savatdan ayiramiz. So‘ng sotilgan donani ombor sonidan ayiramiz.', result: 'Qarz: 9000001 - 5000000 = 4000001\nOmbor: 10 - 2 = 8' },
      { title: 'Uch natijani ko‘rsating', code: 'console.log("Savat summasi:", savatSummasi);\nconsole.log("Qarz:", qarz);\nconsole.log("Ombordagi qoldiq:", omborQoldigi);', why: 'Hisob qatorlaridan keyin qo‘shing. Har bir natijada avval hisoblangan qiymat nomidan foydalanamiz; hisobni qayta yozmaymiz.', result: 'Savat summasi: 9000001\nQarz: 4000001\nOmbordagi qoldiq: 8' }
    ],
    practice: { task: 'Miqdorni 3 qiling. Savat, qarz va ombor qoldig‘ini oldindan hisoblang, keyin tekshiring.', hint: 'Noutbuk narxi 4500000.5. Uni 3 ga ko‘paytiring. So‘ng 5000000 ni ayiring va ombordan 3 ni ayiring.', code: 'const miqdor = 3;', result: 'Savat 13500001.5, qarz 8500001.5, ombor qoldig‘i 7.' },
    checks: ['2 ta mahsulot uchun savat 9000001 chiqdimi?', 'To‘langan pul ayirilganda qarz 4000001 bo‘ldimi?', '10 % 3 qoldiq 1 ekanini tushuntira olasizmi?'],
    mistake: { text: 'Savat uchun narxni miqdorga ko‘paytiring. Qarz uchun esa savat summasidan to‘langan pulni ayiring. % foiz emas, bo‘lishdan qolgan qoldiq.', wrong: 'const qarz = tolangan - savatSummasi;', right: 'const qarz = savatSummasi - tolangan;' },
    task: 'Miqdorni 1 qiling, qolgan qiymatlarni o‘zgartirmang. Savat, qarz va ombor qoldig‘ini hisoblang.',
    hint: '4500000.5 dan 5000000 ni ayirganda manfiy son chiqadi. Bu bosqichda kod qarzni hozircha oddiy ayirma sifatida ko‘rsatadi.',
    taskExpected: 'Savat 4500000.5, qarz -499999.5, ombor qoldig‘i 9.',
    next: '06-darsda miqdor va to‘langan pulni xaridordan so‘rab olamiz.',
    expectedIntro: 'Miqdor 2 va to‘lov 5000000 bo‘lganda:',
    expected: ['Baraka elektronika do‘koni', 'Salom! Elektronika do‘konimizga xush kelibsiz!', 'Aziza', 'Mahsulot: Noutbuk', 'Miqdor: 2', 'Savat summasi: 9000001', 'To‘langan pul: 5000000', 'Qarz: 4000001', 'Ombordagi qoldiq: 8'],
    changedLines: [9, 10, 11, 12, 13, 14]
  },
  'lesson-06': {
    topic: 'Miqdor va to‘lovni xaridordan so‘rash',
    situation: 'Har xaridor turli miqdorda oladi va turli pul to‘laydi. Dastur bu sonlarni savol oynasidan oladi.',
    current: '05-darsda savat, qarz va ombor qoldig‘ini hisobladik. Bugun miqdor va pulni o‘zimiz yozmaymiz, xaridordan so‘raymiz.',
    concept: 'prompt() javobni matn qilib beradi. Shuning uchun "2" + "3" qo‘shilmay, "23" bo‘ladi. Number() matnni songa aylantiradi: Number("2") + Number("3") natijasi 5. Harf kiritilsa NaN chiqadi; Cancel bosilsa javob null bo‘ladi va Number(null) 0 beradi.',
    example: 'console.log("2" + "3");\nconsole.log(Number("2") + Number("3"));',
    exampleResult: '23\n5',
    preparation: '05-darsdagi script.js davom etadi. Miqdor va to‘langan pul saqlangan qatorlarini yangi savol qatorlari bilan almashtiring.',
    cleanup: 'const miqdor = 2; va const tolangan = 5000000; qatorlarini olib tashlang. Ularning o‘rniga prompt() va Number() ishlatadigan qatorlar keladi. Eski hisob qatorlari qoladi.',
    guidedSteps: [
      { title: 'Miqdorni so‘rang', code: 'const miqdor = Number(prompt("Nechta Noutbuk olasiz? (masalan, 2):"));', why: 'Eski miqdor qatorining o‘rniga yozing. Oynaga 2 kiriting va OK bosing. Number() javobni hisoblash mumkin bo‘lgan songa aylantiradi.', result: 'Miqdor: 2' },
      { title: 'To‘langan pulni so‘rang', code: 'const tolangan = Number(prompt("Qancha pul to‘ladingiz? (masalan, 5000000):"));', why: 'Eski tolangan qatori o‘rniga yozing. Oynaga 5000000 kiriting va OK bosing.', result: 'Savat summasi: 9000001\nTo‘langan pul: 5000000\nQarz: 4000001\nOmbordagi qoldiq: 8' },
      { title: 'Harf va Cancel ni sinang', code: '', why: 'Miqdor oynasiga 2, pul oynasiga harf yozing va OK bosing. Keyin yana bajaring, pul oynasida Cancel bosing. Har sinovdan oldin sahifani yangilang.', result: 'Harf kiritilsa NaN. Cancel bosilganda tolangan 0 bo‘ladi.' }
    ],
    practice: { task: 'Miqdorga 3, to‘langan pulga 6000000 kiriting. Savat va qarzni oldindan hisoblang.', hint: 'Narx 4500000.5 ni 3 ga ko‘paytiring. Natijadan 6000000 ni ayiring.', code: 'const miqdor = Number(prompt("Nechta Noutbuk olasiz? (masalan, 3):"));\nconst tolangan = Number(prompt("Qancha pul to‘ladingiz? (masalan, 6000000):"));', result: 'Savat summasi 13500001.5, qarz 7500001.5, ombor qoldig‘i 7.' },
    checks: ['"2" + "3" nima uchun 23 chiqardi?', 'Number("2") + Number("3") 5 bo‘ldimi?', 'Harf kiritilganda NaN, Cancel bosilganda 0 bo‘ldimi?'],
    mistake: { text: 'prompt() javobini Number() ga o‘ramasangiz, javob matn bo‘lib qoladi. Miqdor va to‘langan pulning har birini faqat bir marta e’lon qiling.', wrong: 'const miqdor = prompt("Miqdor:");', right: 'const miqdor = Number(prompt("Miqdor:"));' },
    task: 'Miqdorga 2 kiriting. To‘lovda avval 9000001, keyin harf, so‘ng Cancel sinang. Har safar qarz natijasini yozing.',
    hint: 'To‘lov to‘liq bo‘lsa qarz 0. Harf NaN beradi. Cancel son sifatida 0 ga aylanadi.',
    taskExpected: '9000001 to‘lovda qarz 0; harfda qarz NaN; Cancel da qarz 9000001.',
    next: '07-darsda narxni yaxlitlab, tasodifiy buyurtma raqami yaratamiz.',
    expectedIntro: 'Ismga Aziza, miqdorga 2 va pulga 5000000 deb javob bering:',
    expected: ['Baraka elektronika do‘koni', 'Salom! Elektronika do‘konimizga xush kelibsiz!', 'Aziza', 'Mahsulot: Noutbuk', 'Miqdor: 2', 'Savat summasi: 9000001', 'To‘langan pul: 5000000', 'Qarz: 4000001', 'Ombordagi qoldiq: 8'],
    changedLines: [7, 9]
  },
  'lesson-07': {
    topic: 'Narxni yaxlitlash va buyurtma raqami',
    situation: 'Noutbuk narxida kasr bor. Sotuvchi bir dona narxni butun so‘mga yaxlitlaydi va har buyurtmaga to‘rt xonali raqam beradi.',
    current: '05-darsda hisob-kitob qildik. 06-darsda miqdor va pulni xaridordan so‘radik. Bugun shu qiymatlar bilan davom etamiz.',
    concept: 'Math.round() eng yaqin butun songa yaxlitlaydi. Math.floor() pastga, Math.ceil() yuqoriga yaxlitlaydi. Math.max() eng katta sonni topadi. Math.random() har ishga tushganda tasodifiy son beradi; shuning uchun buyurtma raqami o‘zgarishi mumkin.',
    example: 'console.log(Math.round(4500000.5));\nconsole.log(Math.floor(4.9));\nconsole.log(Math.ceil(4.1));\nconsole.log(Math.max(1000, 5000, 3000));',
    exampleResult: '4500001\n4\n5\n5000',
    exampleExplanation: 'round narxni yaxlitlaydi, floor pastga tushiradi, ceil yuqoriga chiqaradi. max berilgan sonlardan eng kattasini tanlaydi.',
    preparation: '06-darsdagi script.js davom etadi. Yangi narx va buyurtma raqami qatorlari savat hisobidan oldin turadi.',
    cleanup: 'Eski savatSummasi = narx * miqdor qatorini almashtiramiz, chunki endi savat yaxlitlangan narxdan hisoblanadi. Qolgan qiymatlar o‘zgarmaydi.',
    guidedSteps: [
      { title: 'Bir dona narxni yaxlitlang', code: 'const yaxlitNarx = Math.round(narx);', why: 'narx qatoridan keyin yozing. 4500000.5 eng yaqin butun songa yaxlitlanadi.', result: 'yaxlitNarx = 4500001' },
      { title: 'To‘rt xonali buyurtma raqami yarating', code: 'const buyurtmaRaqami = Math.floor(Math.random() * 9000) + 1000;', why: 'yaxlitNarx qatoridan keyin yozing. floor tasodifiy kasrni butun songa tushiradi; 1000 qo‘shilgach raqam 1000 dan 9999 gacha bo‘ladi.', result: 'Masalan: 5500. Sizda raqam boshqacha chiqishi mumkin.' },
      { title: 'Savat qatorini almashtiring', code: 'const savatSummasi = yaxlitNarx * miqdor;', why: 'Eski const savatSummasi = narx * miqdor; qatori o‘rniga yozing. Ikki savatSummasi qatori qolmasin.', result: 'Miqdor 2 bo‘lsa, savat 9000002.' }
    ],
    practice: { task: 'Miqdorni 3, to‘lovni 10000000 qilib sinang. Savat, qarz va ombor qoldig‘ini hisoblang. Buyurtma raqamini ham tekshiring.', hint: 'Bir dona yaxlit narx 4500001. Uni 3 ga ko‘paytiring. Ombordagi 10 tadan 3 tasi olinadi.', code: 'const miqdor = Number(prompt("Nechta Noutbuk olasiz? (masalan, 3):"));\nconst tolangan = Number(prompt("Qancha pul to‘ladingiz? (masalan, 10000000):"));', result: 'Savat 13500003, qarz 3500003, ombor qoldig‘i 7. Sizda 1000 dan 9999 gacha boshqa raqam chiqishi mumkin.' },
    checks: ['4500000.5 yaxlitlanganda 4500001 bo‘ldimi?', '2 dona uchun savat 9000002 chiqdimi?', 'Buyurtma raqami to‘rt xonali bo‘ldimi?'],
    mistake: { text: 'Avval bir dona narxni yaxlitlang, keyin miqdorga ko‘paytiring. Tasodifiy raqam o‘zgarsa, bu xato emas.', wrong: 'const savatSummasi = Math.round(narx * miqdor);', right: 'const savatSummasi = yaxlitNarx * miqdor;' },
    task: 'Narxni 4500000.4 qilib sinang. Yaxlit narxni taxmin qiling. Tekshirgach, narxni 4500000.5 ga qaytaring.',
    hint: '0.4 eng yaqin butun songa yaxlitlanganda pastga tushadi.',
    taskExpected: 'Yaxlit narx 4500000, savat 9000000, qarz 4000000, ombor qoldig‘i 8.',
    next: 'Keyingi mavjud dars 09: ombor, miqdor va pul yetarliligini tekshiramiz.',
    expectedIntro: 'Aziza, miqdor 2 va to‘lov 5000000 kiriting. Sizda raqam boshqacha chiqishi mumkin:',
    expected: ['Baraka elektronika do‘koni', 'Salom! Elektronika do‘konimizga xush kelibsiz!', 'Aziza', 'Buyurtma raqami: 5500', 'Mahsulot: Noutbuk', 'Miqdor: 2', 'Bir dona narxi: 4500001', 'Savat summasi: 9000002', 'To‘langan pul: 5000000', 'Qarz: 4000002', 'Ombordagi qoldiq: 8'],
    changedLines: [10, 11, 12, 15, 18]
  }
};
