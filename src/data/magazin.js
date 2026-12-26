// Project material is separate from lesson content and progress records.
export const magazinStages = {
  "lesson-01": {
    "topic": "Do‘kon nomi va salom",
    "current": "Baraka elektronika do‘koni loyihasini boshlaymiz. Bu do‘kon telefon, kompyuter va boshqa elektron jihozlarni sotadi. Dastlab konsolda ishlaymiz; keyinchalik shu koddan do‘konning CRM tizimini quramiz.",
    "missing": "Xaridor do‘kon nomini va salomlashuvni ko‘rishi kerak. console.log() bilan yozuvlarni konsolga chiqaramiz. Hozircha sahifa va mahsulotlar yo‘q.",
    "steps": [
      "Birinchi qatorda console.log() qavsiga \"Baraka elektronika do‘koni\" matnini yozing. Matn qo‘shtirnoq ichida bo‘ladi.",
      "Ikkinchi qatorda yana console.log() yozib, \"Salom! Elektronika do‘konimizga xush kelibsiz!\" matnini chiqaring.",
      "Kodni brauzerning DevTools → Console oynasida bajaring. Ikki buyruq yuqoridan pastga bajariladi. Natija veb-sahifaga emas, konsolga chiqadi."
    ],
    "changedLines": [
      1,
      2
    ],
    "changeNote": "Bu loyihaning boshlanishi: ikkala qator ham yangi.",
    "expected": [
      "Baraka elektronika do‘koni",
      "Salom! Elektronika do‘konimizga xush kelibsiz!"
    ],
    "resultNote": "Konsolda ikki alohida yozuv chiqadi.",
    "task": "Salomlashuvdan keyin alohida qatorda \"Bugungi mahsulot: Noutbuk\" yozuvini chiqaring.",
    "hint": "Yana bitta console.log() qo‘shing. Matnni qo‘shtirnoqqa oling; avvalgi ikki qatorni saqlang.",
    "taskExpected": "Oxirgi qatorda: Bugungi mahsulot: Noutbuk",
    "next": "02-darsda prompt() orqali xaridor ismini so‘raymiz.",
    "cleanup": "Hali oldingi kod yo‘q, olib tashlanadigan qator ham yo‘q. Faqat do‘kon nomi va xaridorga salomlashuvni chiqaramiz. console.log() bu bosqichda do‘konning konsoldagi chiqishi bo‘lib xizmat qiladi.",
    "experiments": [
      [
        "Birinchi qatordagi do‘kon nomini \"Baraka telefonlar bo‘limi\" bilan almashtiring.",
        "Faqat birinchi chiqish o‘zgaradi."
      ],
      [
        "Ikkinchi qatordagi salomlashuvni \"Xush kelibsiz, xaridor!\" qiling.",
        "Faqat ikkinchi chiqish o‘zgaradi."
      ],
      [
        "Salomlashuv matnini bo‘sh matn \"\" qiling.",
        "Do‘kon nomidan keyin bo‘sh qator chiqadi."
      ],
      [
        "Ikkinchi matnni \"Telefon, kompyuter, elektron jihozlar\" qiling.",
        "Ikkinchi qatorda do‘kon yo‘nalishlari chiqadi."
      ]
    ]
  },
  "lesson-02": {
    "topic": "Xaridor ismini so‘rash",
    "current": "01-darsda console.log() bilan matn chiqarishni o‘rgandik. Baraka elektronika do‘konining nomini chiqardik. Xaridorga salomlashuv qo‘shdik.",
    "missing": "Xaridor kimligini hali bilmaymiz. prompt() matn kiritish oynasini ochadi; console.log() kiritilgan ismni chiqaradi.",
    "steps": [
      "Avvalgi ikki qatorni o‘z holicha qoldiring.",
      "Uchinchi qatorda console.log() ichiga prompt(\"Xaridor ismini kiriting (masalan, Aziza):\") yozing. Avval ichkaridagi prompt() ismni oladi, keyin console.log() uni chiqaradi.",
      "Brauzer konsolida bajaring va oynaga Aziza deb yozing. Hali o‘zgaruvchi yaratmaymiz: ismni faqat bir marta chiqaramiz.",
      "Bekor qilish (Cancel) bosilsa null chiqadi. Hozircha bu holatga shart yozmaymiz; null ma’nosini 04-darsda o‘rganamiz."
    ],
    "changedLines": [
      3
    ],
    "changeNote": "Faqat uchinchi qator qo‘shildi. O‘zgaruvchilar va shart operatorlari hali ishlatilmaydi.",
    "expected": [
      "Baraka elektronika do‘koni",
      "Salom! Elektronika do‘konimizga xush kelibsiz!",
      "Aziza"
    ],
    "resultNote": "Bu natija prompt oynasiga Aziza kiritilganda chiqadi. Boshqa ism kiritilsa, o‘sha ism ko‘rinadi. prompt() brauzerda ishlaydi; oddiy Node.js terminalida mavjud emas.",
    "task": "Kiritish oynasidagi savolni \"Buyurtmachi ismini kiriting:\" deb o‘zgartiring va Aziza bilan sinang.",
    "hint": "Faqat prompt() ichidagi matnni almashtiring. console.log() va ikkala yopuvchi qavsni saqlang.",
    "taskExpected": "Savol matni yangilanadi, konsolning oxirgi qatorida Aziza chiqadi.",
    "next": "03-darsda xaridor ismi, mahsulot nomi, narxi va miqdorini o‘zgaruvchilarda saqlaymiz.",
    "cleanup": "01-darsdagi ikkala qator do‘konni tanishtiradi, shuning uchun ular qoladi. Ortiqcha namoyish buyruqlarini qo‘shmaymiz. Ismni hozir bir marta ishlatganimiz uchun prompt() natijasini bevosita chiqaramiz; o‘zgaruvchini 03-darsda o‘rganamiz.",
    "experiments": [
      [
        "Ism oynasiga Dilshod kiriting.",
        "Oxirgi qatorda Dilshod chiqadi."
      ],
      [
        "Ism oynasini bo‘sh qoldirib OK bosing.",
        "Oxirgi chiqish bo‘sh matn bo‘ladi."
      ],
      [
        "Ism o‘rniga 123 kiriting.",
        "123 chiqadi; prompt() uni matn sifatida qaytaradi."
      ],
      [
        "Ism oynasida Cancel bosing.",
        "null chiqadi; uning ma’nosini 04-darsda o‘rganamiz."
      ]
    ]
  },
  "lesson-03": {
    "topic": "Elektron mahsulot, narx va miqdor",
    "current": "01-darsda do‘kon nomi va salomlashuvni chiqardik. 02-darsda prompt() bilan xaridor ismini oldik. Ismni konsolda ko‘rsatdik, ammo hali saqlamadik.",
    "missing": "Mahsulot, narx va miqdorni keyingi hisob-kitoblar uchun nomlangan qiymatlarda saqlash kerak. const bilan o‘zgaruvchilar e’lon qilamiz.",
    "steps": [
      "02-darsdagi console.log(prompt(...)) qatorini ikki qatorga ajratamiz: const xaridorIsmi = prompt(...); va console.log(xaridorIsmi);. Sababi: ismni keyingi darslarda qayta ishlatish uchun saqlashimiz kerak. Kiritish oynasi bir marta ochiladi, natija o‘zgarmaydi.",
      "const mahsulotNomi = \"Noutbuk\"; yozing. Magazinimizda shu mahsulotdan boshlaymiz.",
      "const narx = 4500000.5; va const miqdor = 2; yozing. Narx bir dona noutbuk uchun so‘mda berilgan. Sonlarni qo‘shtirnoqsiz yozamiz.",
      "Har bir o‘zgaruvchini console.log() bilan alohida chiqaring. Jami summani hali hisoblamaymiz: ko‘paytirishni 05-darsda qo‘shamiz."
    ],
    "changedLines": [
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "changeNote": "3-qator qayta tuzildi, 4–10-qatorlar qo‘shildi. Ismni saqlash uchun avvalgi bitta buyruq ikkita bo‘ldi; 1–2-qatorlar saqlandi. Belgilangan qatorlar yangi yoki o‘zgartirilgan.",
    "expected": [
      "Baraka elektronika do‘koni",
      "Salom! Elektronika do‘konimizga xush kelibsiz!",
      "Aziza",
      "Noutbuk",
      "4500000.5",
      "2"
    ],
    "resultNote": "Aziza ismini kiritganda mahsulot nomi, bir dona narxi va tanlangan miqdor alohida qatorlarda chiqadi. Narx va miqdor barcha keyingi asosiy namunalarda shu qiymatlarda qoladi.",
    "task": "Asosiy namunadan alohida nusxa oling va unda miqdorni 3 qilib ko‘rsating.",
    "hint": "const miqdor = 2; qatoridagi 2 ni 3 bilan almashtiring. const o‘zgaruvchisiga keyin qayta qiymat bermang. Asosiy loyiha faylida miqdor 2 bo‘lib qolsin.",
    "taskExpected": "Mashq nusxasining oxirgi qatorida 3 chiqadi; narx 4500000.5 bo‘lib qoladi.",
    "next": "04-darsda mahsulot ma’lumotlarining turlarini ko‘ramiz: string, number, boolean, null va undefined.",
    "cleanup": "console.log(prompt(...)) o‘rniga ismni bir marta xaridorIsmi o‘zgaruvchisiga olamiz va shu o‘zgaruvchini chiqaramiz. Ism so‘rash oynasi yana ochilmaydi. Mahsulot, narx va miqdor bir martadan e’lon qilinadi; ularning chiqishi buyurtmaning hozirgi ma’lumotlarini ko‘rsatadi. Hisoblash va typeof hali qo‘shilmaydi.",
    "experiments": [
      [
        "Mahsulot nomini \"Telefon\" qiling.",
        "Noutbuk o‘rnida Telefon chiqadi, boshqa qiymatlar o‘zgarmaydi."
      ],
      [
        "Narxni 3000000 qiling.",
        "Narx qatorida 3000000 chiqadi; jami hali hisoblanmaydi."
      ],
      [
        "Miqdorni 3 qiling.",
        "Oxirgi qatorda 3 chiqadi; narx o‘zgarmaydi."
      ],
      [
        "Ism oynasiga Dilshod kiriting.",
        "Xaridor qatorida Dilshod chiqadi; mahsulot ma’lumotlari o‘zgarmaydi."
      ]
    ]
  },
  "lesson-04": {
    "topic": "Mahsulot ma’lumot turlari",
    "current": "01-darsda do‘konni tanishtirdik. 02-darsda xaridor ismini so‘rashni o‘rgandik. 03-darsda ism, Noutbuk mahsuloti, narx va miqdorni o‘zgaruvchilarda saqladik. Endi buyurtmaning asosiy ma’lumotlari bir martadan e’lon qilingan.",
    "missing": "Ombor qoldig‘i, mavjudlik va hali to‘ldirilmagan ma’lumotlarni farqlash kerak. Har bir qiymatning turi nima ekanini typeof bilan tekshiramiz.",
    "steps": [
      "Avvalgi o‘nta qatorni saqlang. const omborSoni = 10; bilan ombordagi noutbuklar sonini kiriting.",
      "const mavjud = true; yozing. true — mantiqiy rost qiymat, qo‘shtirnoqsiz yoziladi. Ombordan mavjudlikni hozircha avtomatik hisoblamaymiz: taqqoslashni 09-darsda qo‘shamiz.",
      "const chegirmaKodi = null; yozing: xaridor hozircha chegirma kodini tanlamagan. null — ataylab bo‘sh qoldirilgan qiymat.",
      "let yetkazishManzili; yozing. Qiymat bermaganimiz uchun u undefined bo‘ladi. Manzilni keyinchalik xaridordan olamiz.",
      "Yangi qiymatlarni chiqaring, keyin typeof mahsulotNomi, typeof narx, typeof miqdor, typeof mavjud va typeof yetkazishManzili ni console.log() bilan tekshiring. \"Noutbuk\" — string; 4500000.5 va 2 — number; true — boolean.",
      "Oxiriga console.log(typeof chegirmaKodi); qo‘shing. null va undefined bir xil emas: typeof null JavaScriptning tarixiy xususiyati sabab \"object\" qaytaradi. Bu yerda null obyekt yaratdi degani emas; u chegirma hali tanlanmaganini bildiradi. Obyekt sintaksisini hali ishlatmaymiz."
    ],
    "changedLines": [
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24
    ],
    "changeNote": "1–10-qatorlar saqlanadi. 11–24-qatorlar yangi: ombor ma’lumotlari va bugungi mavzuga kerakli tur tekshiruvlari.",
    "expected": [
      "Baraka elektronika do‘koni",
      "Salom! Elektronika do‘konimizga xush kelibsiz!",
      "Aziza",
      "Noutbuk",
      "4500000.5",
      "2",
      "10",
      "true",
      "null",
      "undefined",
      "string",
      "number",
      "number",
      "boolean",
      "undefined",
      "object"
    ],
    "resultNote": "Aziza kiritilganda yuqoridagi natija chiqadi. typeof qaytargan \"string\" kabi tur nomlari konsolda qo‘shtirnoqsiz ko‘rinishi mumkin. Hali savat summasi yoki chegirma hisoblanmaydi. Oxirgi object — null qiymatining typeof natijasi.",
    "task": "Mashq nusxasida mavjud qiymatini false qiling va natijani tekshiring.",
    "hint": "const mavjud = true; qatorida true o‘rniga false yozing. Qo‘shtirnoq qo‘ymang. typeof mavjud hamon boolean chiqarishi kerak. Asosiy faylda true qiymatini saqlang.",
    "taskExpected": "Mavjudlik qatorida false, tur tekshiruvida esa boolean chiqadi.",
    "next": "05-darsda arifmetika yordamida narxni miqdorga ko‘paytirib, savat summasini hisoblaymiz.",
    "cleanup": "03-darsdagi qatorlar buyurtma ma’lumotlarini chiqaradi, shuning uchun ular saqlanadi. Ombor qoldig‘i, mavjudlik, chegirma kodi va manzil bir martadan qo‘shiladi va ishlatiladi. typeof faqat bugungi ma’lumot turlari tekshiruvi uchun kerak; keyingi hisoblash bosqichida bu tekshiruv chiqishlarini olib tashlaymiz. Mavjudlikni hozir true bilan yozamiz, ombor asosidagi taqqoslashni tegishli darsda qo‘shamiz.",
    "experiments": [
      [
        "mavjud qiymatini false qiling.",
        "Mavjudlik false chiqadi; typeof mavjud hamon boolean bo‘ladi."
      ],
      [
        "narx qiymatini \"4500000.5\" matniga almashtiring.",
        "Narx ko‘rinishi o‘xshash, ammo typeof narx string bo‘ladi."
      ],
      [
        "yetkazishManzili e’loniga = \"Toshkent\" qo‘shing.",
        "Manzil Toshkent, typeof yetkazishManzili esa string bo‘ladi."
      ],
      [
        "chegirmaKodi qiymatini \"BARAKA\" qiling.",
        "Kod BARAKA chiqadi; typeof chegirmaKodi object o‘rniga string bo‘ladi."
      ]
    ]
  }
};
