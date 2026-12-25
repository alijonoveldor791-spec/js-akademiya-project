export const conditionalReading = [
  {
    "type": "heading",
    "text": "JavaScriptda if, else va else if"
  },
  {
    "type": "paragraph",
    "text": "Assalomu alaykum, bo‘lajak dasturchi! Bugun siz bilan dasturlashning yuragi bo‘lmish shart operatorlari — if va else bilan tanishamiz. Dasturlarda shartga qarab qaror qabul qilishni bu operatorlarsiz tasavvur qilish qiyin."
  },
  {
    "type": "paragraph",
    "text": "if va elseni tushunib olishingiz uchun kichik hikoya va misollar tayyorlab qo‘ydim. Erinmasdan, dangasalikni yengib, har bir qismni diqqat bilan o‘qing. Mashqlarni bajaring va kodlarni satrma-satr o‘zingiz yozing. Haqiqiy dasturchi bo‘lish uchun hozirdanoq intizom bilan harakat qiling."
  },
  {
    "type": "heading",
    "text": "Velosiped olish uchun qo‘yilgan shart"
  },
  {
    "type": "paragraph",
    "text": "Tasavvur qiling, dadangiz sizga velosiped olib berish uchun bir shart qo‘ydilar."
  },
  {
    "type": "paragraph",
    "text": "Agar sen bu oy ingliz tilidan 500 ta yangi so‘z yod olsang, senga velosiped olib beraman. Aks holda, keyingi oy uchun yangi shart o‘ylab ko‘ramiz."
  },
  {
    "type": "paragraph",
    "text": "Faraz qilaylik, siz bu shartga rozi bo‘ldingiz va bir oyda 500 ta yangi so‘z yod oldingiz. Dadangiz va’dalariga amal qilib, sizga velosiped olib berdilar."
  },
  {
    "type": "paragraph",
    "text": "Endi o‘ylab ko‘ring. Agar 500 tadan kam so‘z yod olganingizda nima bo‘lardi? Dadangiz bilan keyingi oy uchun yangi shart o‘ylab ko‘rardingiz. Demak, natija shartning bajarilishiga bog‘liq."
  },
  {
    "type": "paragraph",
    "text": "JavaScript va boshqa dasturlash tillarida ham dastur shartga qarab qaysi buyruqni bajarishni tanlaydi. Dasturlashda buning uchun if va else ishlatiladi."
  },
  {
    "type": "paragraph",
    "text": "- if — «agar». Shart rost bo‘lsa, if blokidagi buyruq bajariladi."
  },
  {
    "type": "paragraph",
    "text": "- else — «aks holda». Shart yolg‘on bo‘lsa, else blokidagi buyruq bajariladi."
  },
  {
    "type": "heading",
    "text": "if va elsening dasturdagi sintaksisi"
  },
  {
    "type": "paragraph",
    "text": "Sintaksis — kodni yozish qoidasi. if va else quyidagicha yoziladi."
  },
  {
    "type": "code",
    "text": "if (shart) {\n  // Shart bajarilgandagi buyruq\n} else {\n  // Shart bajarilmagandagi buyruq\n}"
  },
  {
    "type": "paragraph",
    "text": "Bu sintaksisdagi shart — dadangiz qo‘ygan shart, ya’ni bir oyda 500 ta yangi so‘z yod olish."
  },
  {
    "type": "paragraph",
    "text": "ifdan keyingi ( ) qavslar ichiga tekshiriladigan shart yoziladi. { } qavslar ichiga esa bajariladigan buyruqlar yoziladi. Yuqoridagi // bilan boshlangan satrlar izoh bo‘lib, buyruq qayerga yozilishini ko‘rsatadi."
  },
  {
    "type": "paragraph",
    "text": "Oy oxirida dadangiz yod olgan so‘zlaringiz sonini tekshiradilar. JavaScript ham if qavsidagi shartni tekshirib, ikki yo‘ldan birini tanlaydi."
  },
  {
    "type": "paragraph",
    "text": "- 500 ta yoki undan ko‘p so‘z yod olgan bo‘lsangiz, shart rost (true) va if bloki bajariladi. Hikoyamizda dadangiz sizga velosiped olib beradilar."
  },
  {
    "type": "paragraph",
    "text": "- 500 tadan kam so‘z yod olgan bo‘lsangiz, shart yolg‘on (false) va else bloki bajariladi. Hikoyamizda dadangiz bilan keyingi oy uchun yangi shart o‘ylab ko‘rasiz."
  },
  {
    "type": "paragraph",
    "text": "O‘ylab ko‘ring. Bir oyda 499 ta so‘z yod olsangiz, qaysi blok bajariladi? Yana bitta so‘z yod olsangiz, natija qanday o‘zgaradi?"
  },
  {
    "type": "heading",
    "text": "1-qadam. Avval if bilan tanishamiz"
  },
  {
    "type": "paragraph",
    "text": "Dadangiz qo‘ygan shartni bir necha qadamga bo‘lib, JavaScriptda tahlil qilamiz. Avval dadangizning gapidan birinchi qismni olaylik."
  },
  {
    "type": "paragraph",
    "text": "Agar bu oy 500 ta yangi so‘z yod olsang, senga velosiped olib beraman."
  },
  {
    "type": "paragraph",
    "text": "Bu gapda shart va amal bor. Shart — kamida 500 ta so‘z yod olish. Amal — velosiped olib berish. JavaScriptda shu fikrni if yordamida yozamiz."
  },
  {
    "type": "code",
    "text": "const sozlarSoni = 500;\nif (sozlarSoni >= 500) {\n  console.log(\"Senga velosiped olib beraman.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Kodni yuqoridan pastga qarab yozib, tahlil qilamiz."
  },
  {
    "type": "paragraph",
    "text": "1. const sozlarSoni = 500; — yod olingan so‘zlar sonini sozlarSoni nomi bilan saqlaymiz."
  },
  {
    "type": "paragraph",
    "text": "2. if (sozlarSoni >= 500) — «Yod olingan so‘zlar soni 500 ga tengmi yoki undan ko‘pmi?» degan savolni tekshiramiz. >= belgisi «katta yoki teng» degani."
  },
  {
    "type": "paragraph",
    "text": "3. Shart rost bo‘lsa, { } ichidagi buyruq bajariladi. console.log() xabarni konsolga chiqaradi."
  },
  {
    "type": "heading",
    "text": "if qanday ishlaydi? Blok-sxema"
  },
  {
    "type": "diagram",
    "kind": "if"
  },
  {
    "type": "paragraph",
    "text": "Sxemadagi romb tekshiriladigan shartni bildiradi. Undan chiqadigan ikkita strelka shartning rost yoki yolg‘on bo‘lishiga qarab dastur qaysi yo‘ldan borishini ko‘rsatadi."
  },
  {
    "type": "paragraph",
    "text": "Birinchi qatordagi 500ni 499ga o‘zgartirib ko‘ring. Endi 499 >= 500 sharti yolg‘on bo‘ladi. Dastur if blokini o‘tkazib yuboradi va konsolga hech qanday xabar chiqmaydi."
  },
  {
    "type": "heading",
    "text": "2-qadam. Endi elseni qo‘shamiz"
  },
  {
    "type": "paragraph",
    "text": "Dadangiz gaplarining ikkinchi qismini eslaylik."
  },
  {
    "type": "paragraph",
    "text": "Aks holda, keyingi oy uchun yangi shart o‘ylab ko‘ramiz."
  },
  {
    "type": "paragraph",
    "text": "Shu gapni dasturga qo‘shish uchun else yozamiz."
  },
  {
    "type": "code",
    "text": "const sozlarSoni = 499;\nif (sozlarSoni >= 500) {\n  console.log(\"Senga velosiped olib beraman.\");\n} else {\n  console.log(\"Keyingi oy uchun yangi shart o‘ylab ko‘ramiz.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Dastur avval if yonidagi shartni tekshiradi. Hozir sozlarSoni qiymati 499, shuning uchun shart yolg‘on va else ichidagi xabar chiqadi. else yoniga alohida shart yozilmaydi. U ifdagi shart yolg‘on bo‘lganda ishlaydi."
  },
  {
    "type": "diagram",
    "kind": "else"
  },
  {
    "type": "heading",
    "text": "Svetofor yordamida tushunamiz"
  },
  {
    "type": "paragraph",
    "text": "Tasavvur qiling, siz piyodalar o‘tish joyiga keldingiz. Bu mashqda piyodalar svetoforining ikki holatini olamiz — yashil va qizil. Dastur «Chiroq yashilmi?» degan savolni tekshiradi. Yashil bo‘lsa, «O‘tish mumkin», aks holda, «Kutib turing» degan xabar chiqaradi."
  },
  {
    "type": "diagram",
    "kind": "traffic"
  },
  {
    "type": "code",
    "text": "const chiroq = \"qizil\";\nif (chiroq === \"yashil\") {\n  console.log(\"O‘tish mumkin.\");\n} else {\n  console.log(\"Kutib turing.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "=== belgisi qiymatlar tengligini tekshiradi. Bu yerda chiroq qiymati \"qizil\", shuning uchun ifdagi shart yolg‘on va konsolga «Kutib turing» degan xabar chiqadi. Endi \"qizil\"ni \"yashil\"ga almashtirib, natijani tekshiring."
  },
  {
    "type": "paragraph",
    "text": "if va else bo‘yicha mustaqil mashqlar"
  },
  {
    "type": "paragraph",
    "text": "Bo‘lajak dasturchi, dadangiz qo‘ygan shart misolida if va else qanday ishlashini tushungan bo‘lsangiz, bilimingiz va zehningizni sinash uchun quyidagi mashqlarni bajaring. Avval kodni o‘zingiz yozing, keyin javoblarni ko‘ring."
  },
  {
    "type": "heading",
    "text": "1-mashq. Daftar sotib olish"
  },
  {
    "type": "paragraph",
    "text": "Daftar 8 000 so‘m turadi. Agar pulingiz daftar narxiga yetsa, konsolga «Daftar sotib olaman» degan xabar chiqsin. Aks holda, «Pulim yetmaydi» degan xabar chiqsin."
  },
  {
    "type": "code",
    "text": "const pul = 8000;\nconst daftarNarxi = 8000;\nif (/* shartni yozing */) {\n  // Pul yetsa, chiqadigan xabarni yozing.\n} else {\n  // Pul yetmasa, chiqadigan xabarni yozing.\n}"
  },
  {
    "type": "open"
  },
  {
    "type": "summary",
    "text": "Javobni ko‘rish"
  },
  {
    "type": "code",
    "text": "const pul = 8000;\nconst daftarNarxi = 8000;\nif (pul >= daftarNarxi) {\n  console.log(\"Daftar sotib olaman.\");\n} else {\n  console.log(\"Pulim yetmaydi.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Natija — Daftar sotib olaman. Pul daftar narxiga aynan teng bo‘lgani uchun shart rost."
  },
  {
    "type": "close"
  },
  {
    "type": "heading",
    "text": "2-mashq. Testga qo‘shimcha vaqt berish"
  },
  {
    "type": "paragraph",
    "text": "O‘quvchi testni ishlayapti. Agar test tugashiga 10 daqiqadan kam vaqt qolgan bo‘lsa, o‘qituvchi unga 5 daqiqa qo‘shimcha vaqt beradi. Aks holda, qolgan vaqt o‘zgarishsiz qoladi."
  },
  {
    "type": "paragraph",
    "text": "Masalan, test tugashiga 7 daqiqa qolgan bo‘lsa, qo‘shimcha vaqtdan keyin o‘quvchida 12 daqiqa bo‘ladi."
  },
  {
    "type": "open"
  },
  {
    "type": "summary",
    "text": "Yechimni ko‘rish"
  },
  {
    "type": "code",
    "text": "let qolganVaqt = 7;\nif (qolganVaqt < 10) {\n  qolganVaqt = qolganVaqt + 5;\n} else {\n  // Qolgan vaqt o‘zgarishsiz qoladi.\n}\nconsole.log(\"Qolgan vaqt:\", qolganVaqt, \"daqiqa\");"
  },
  {
    "type": "paragraph",
    "text": "Natija — Qolgan vaqt: 12 daqiqa. qolganVaqt = qolganVaqt + 5 buyrug‘i avval 7 + 5ni hisoblaydi, keyin 12ni qolganVaqtga saqlaydi. Qolgan vaqt 10 daqiqa bo‘lsa, else tarmog‘ida qiymat o‘z holicha qoladi."
  },
  {
    "type": "close"
  },
  {
    "type": "heading",
    "text": "3-qadam. else if bilan ikkinchi shartni tekshiramiz"
  },
  {
    "type": "paragraph",
    "text": "Ajoyib! Yuqoridagi misollarni ishlab bo‘lgan bo‘lsangiz, if va else bilan bog‘liq yana bir yangi narsani o‘rganamiz. Yuqoridagi hikoyamiz esingizdami? Esingizda bo‘lsa, boshladik!"
  },
  {
    "type": "paragraph",
    "text": "Faraz qilaylik, dadangiz velosiped haqidagi gaplariga yana bir shart qo‘shdilar."
  },
  {
    "type": "paragraph",
    "text": "Agar bu oy 500 ta yoki undan ko‘p yangi so‘z yod olsang, senga velosiped olib beraman. Aks holda, agar kamida 300 ta so‘z yod olsang, senga kitob olib beraman. Qolgan holatda keyingi oy uchun yangi shart o‘ylab ko‘ramiz."
  },
  {
    "type": "paragraph",
    "text": "Endi dasturimizda ikkita shart bor. Ikkinchi shartni tekshirish uchun if bilan else orasiga else if yozamiz. Uni «aks holda, agar…» deb o‘qish mumkin."
  },
  {
    "type": "paragraph",
    "text": "Dastur kodi quyidagicha bo‘ladi."
  },
  {
    "type": "code",
    "text": "const sozlarSoni = 350;\nif (sozlarSoni >= 500) {\n  console.log(\"Senga velosiped olib beraman.\");\n} else if (sozlarSoni >= 300) {\n  console.log(\"Senga kitob olib beraman.\");\n} else {\n  console.log(\"Keyingi oy uchun yangi shart o‘ylab ko‘ramiz.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Dastur 350 ta so‘z uchun qanday ishlaydi?"
  },
  {
    "type": "paragraph",
    "text": "1. Avval if sharti tekshiriladi. 350 >= 500 yolg‘on, shuning uchun dastur keyingi shartga o‘tadi."
  },
  {
    "type": "paragraph",
    "text": "2. Keyin else if sharti tekshiriladi. 350 >= 300 rost, shuning uchun konsolga «Senga kitob olib beraman» degan xabar chiqadi."
  },
  {
    "type": "paragraph",
    "text": "3. Dastur mos yo‘lni topgach, else blokini o‘tkazib yuboradi."
  },
  {
    "type": "paragraph",
    "text": "Shartlarning tartibiga e’tibor bering. JavaScript yuqoridan pastga qarab tekshiradi va birinchi rost shartning blokini bajaradi. Agar >= 300 shartini avval yozsak, 500 ta so‘z ham shu shartga mos keladi va kitob haqidagi xabar chiqadi. Shuning uchun bu misolda 500 chegarasi avval tekshiriladi."
  },
  {
    "type": "diagram",
    "kind": "chain"
  },
  {
    "type": "paragraph",
    "text": "else if bo‘yicha beshta mustahkamlash mashqi"
  },
  {
    "type": "paragraph",
    "text": "else ifni tushungan bo‘lsangiz, quyidagi misollarni bajaring. Har birida avval qaysi shart tekshirilishini va konsolga nima chiqishini taxmin qiling, keyin yechim bilan solishtiring."
  },
  {
    "type": "heading",
    "text": "1-mashq. Test natijasini chiqarish"
  },
  {
    "type": "paragraph",
    "text": "O‘quvchi testdan 76 ball oldi. Ball 90 yoki undan yuqori bo‘lsa, «A’lo» chiqsin. Aks holda, ball kamida 60 bo‘lsa, «O‘tdi» chiqsin. Qolgan holatlarda «Qayta topshiradi» chiqsin."
  },
  {
    "type": "paragraph",
    "text": "Yechim"
  },
  {
    "type": "code",
    "text": "const ball = 76;\nif (ball >= 90) {\n  console.log(\"A’lo\");\n} else if (ball >= 60) {\n  console.log(\"O‘tdi\");\n} else {\n  console.log(\"Qayta topshiradi\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Natija — O‘tdi. 76 >= 90 yolg‘on, 76 >= 60 esa rost. Birinchi shart yolg‘on bo‘lgani uchun dastur ikkinchi shartni tekshirdi."
  },
  {
    "type": "heading",
    "text": "2-mashq. Xaridga chegirma qo‘llash"
  },
  {
    "type": "paragraph",
    "text": "Do‘konda xarid summasi 100 000 so‘m yoki undan ko‘p bo‘lsa, summadan 10 000 so‘m ayiriladi. Aks holda, xarid summasi kamida 50 000 so‘m bo‘lsa, undan 5 000 so‘m ayiriladi. Qolgan holatlarda summa o‘zgarishsiz qoladi. Xaridor 75 000 so‘mlik mahsulot olsa, qancha to‘laydi?"
  },
  {
    "type": "paragraph",
    "text": "Yechim"
  },
  {
    "type": "code",
    "text": "let summa = 75000;\nif (summa >= 100000) {\n  summa = summa - 10000;\n} else if (summa >= 50000) {\n  summa = summa - 5000;\n} else {\n  console.log(\"Chegirma berilmadi.\");\n}\nconsole.log(\"To‘lanadigan summa\", summa, \"so‘m\");"
  },
  {
    "type": "paragraph",
    "text": "Natija — To‘lanadigan summa 70000 so‘m. Ikkinchi shart rost bo‘lgani uchun dastur 75000 - 5000ni hisoblab, natijani yana summaga saqlaydi. summaning qiymati o‘zgarishi mumkin, shuning uchun let ishlatdik."
  },
  {
    "type": "heading",
    "text": "3-mashq. Tanlovga saralash — && («va»)"
  },
  {
    "type": "paragraph",
    "text": "O‘quvchi 85 ball oldi va amaliy ishni topshirdi. Tanlovga qabul qilinish uchun u kamida 80 ball olishi va amaliy ishni topshirishi kerak. Agar shu ikki talabdan kamida biri bajarilmasa, lekin o‘quvchi kamida 60 ball olgan bo‘lsa, u zaxira ro‘yxatiga kiritiladi. Qolgan holatlarda u saralashdan o‘tmaydi."
  },
  {
    "type": "paragraph",
    "text": "Yechim"
  },
  {
    "type": "code",
    "text": "const ball = 85;\nconst amaliyIshTopshirildi = true;\nif (ball >= 80 && amaliyIshTopshirildi) {\n  console.log(\"Tanlovga qabul qilindi.\");\n} else if (ball >= 60) {\n  console.log(\"Zaxira ro‘yxatiga kiritildi.\");\n} else {\n  console.log(\"Saralashdan o‘tmadi.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Natija — Tanlovga qabul qilindi. && bilan bog‘langan ikkala shart ham rost. amaliyIshTopshirildi qiymatini false qilib ko‘ring. Ball 85 bo‘lib turganida qaysi xabar chiqadi?"
  },
  {
    "type": "heading",
    "text": "4-mashq. Dars xabarini chiqarish — || («yoki»)"
  },
  {
    "type": "paragraph",
    "text": "Agar bugun dam olish kuni yoki bayram kuni bo‘lsa, «Bugun dars yo‘q» chiqsin. Aks holda, dars boshlanishiga 5 daqiqa yoki undan kam qolgan bo‘lsa, «Dars tez orada boshlanadi» chiqsin. Qolgan holatlarda «Dars boshlanishiga hali vaqt bor» chiqsin."
  },
  {
    "type": "paragraph",
    "text": "Yechim"
  },
  {
    "type": "code",
    "text": "const damOlishKuni = false;\nconst bayramKuni = true;\nconst qolganDaqiqa = 3;\nif (damOlishKuni || bayramKuni) {\n  console.log(\"Bugun dars yo‘q.\");\n} else if (qolganDaqiqa <= 5) {\n  console.log(\"Dars tez orada boshlanadi.\");\n} else {\n  console.log(\"Dars boshlanishiga hali vaqt bor.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Natija — Bugun dars yo‘q. || uchun shartlardan bittasi rost bo‘lishi yetarli. Misolda bugun bayram kuni bo‘lgani uchun dastur qolgan daqiqalarni tekshirishga o‘tmaydi."
  },
  {
    "type": "heading",
    "text": "5-mashq. Kutubxonadagi kitob — ! («emas»)"
  },
  {
    "type": "paragraph",
    "text": "O‘quvchi kutubxonadan kitob olmoqchi. Agar kitob mavjud bo‘lmasa, «Kitob hozir mavjud emas» chiqsin. Aks holda, kitob boshqa o‘quvchi uchun band qilingan bo‘lsa, «Kitob band qilingan» chiqsin. Qolgan holatlarda «Kitobni olishingiz mumkin» chiqsin."
  },
  {
    "type": "paragraph",
    "text": "Yechim"
  },
  {
    "type": "code",
    "text": "const kitobMavjud = false;\nconst kitobBand = false;\nif (!kitobMavjud) {\n  console.log(\"Kitob hozir mavjud emas.\");\n} else if (kitobBand) {\n  console.log(\"Kitob band qilingan.\");\n} else {\n  console.log(\"Kitobni olishingiz mumkin.\");\n}"
  },
  {
    "type": "paragraph",
    "text": "Natija — Kitob hozir mavjud emas. ! mantiqiy qiymatni teskarisiga o‘zgartiradi. kitobMavjud qiymati false bo‘lgani uchun !kitobMavjud rost bo‘ladi va if bloki bajariladi."
  },
  {
    "type": "heading",
    "text": "Darsdan keyin bilimingizni mustahkamlang"
  },
  {
    "type": "paragraph",
    "text": "Aziz dasturchi, bugungi mavzuni yaxshi tushunib oldingiz, degan umiddaman. «Dars» bo‘limini tugatgach, sahifaning yuqori qismidagi keyingi bo‘limlarga o‘ting."
  },
  {
    "type": "paragraph",
    "text": "1. «Amaliyot va uy vazifasi» bo‘limida kodlarni mustaqil yozing. Shart chegarasidagi qiymatlarni ham sinab ko‘ring. Masalan, velosiped misolida 499 va 500ni tekshiring."
  },
  {
    "type": "paragraph",
    "text": "2. «Algoritmik masalalar» bo‘limida har bir masalani avval so‘z bilan yeching. Qaysi shart tekshiriladi? U rost bo‘lsa nima qilinadi? Yolg‘on bo‘lsa-chi? Shundan keyin kod yozing."
  },
  {
    "type": "paragraph",
    "text": "3. «Bilimni tekshirish» bo‘limida o‘zingizni sinang. Xato qilgan savolingizda shartlarni yuqoridan pastga qarab qayta tekshiring."
  },
  {
    "type": "paragraph",
    "text": "4. «Video dars» bo‘limida qiyin bo‘lgan joylarni qayta ko‘ring va videodagi kodni o‘zingiz yozib ko‘ring."
  },
  {
    "type": "paragraph",
    "text": "5. «Qaydlar» bo‘limida if, else if va else qachon ishlashini o‘z so‘zlaringiz bilan yozib qo‘ying."
  }
];
