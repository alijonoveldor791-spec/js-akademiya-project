// Project material is separate from lesson content and progress records.
export const magazinStages = {
  "lesson-01": {
    "topic": "Do‘kon nomi va salom",
    "current": "Bu loyihadagi birinchi dars. Hali oldingi kodimiz yo‘q. Birinchi buyruqni birga yozamiz.",
    "missing": "Xaridor do‘kon nomini va salomlashuvni ko‘rishi kerak. console.log() bilan yozuvlarni konsolga chiqaramiz. Hozircha sahifa va mahsulotlar yo‘q.",
    "steps": [
      "Xaridor qaysi do‘konga kelganini bilsin. Qo‘shtirnoq ichidagi yozuv o‘zgarmasdan chiqadi. > yoki » yoniga shu qatorni yozing va Enter bosing. Konsolda pastdagi do‘kon nomi ko‘rinadi.",
      "Konsolning yangi > yoki » qatoriga yozing va Enter bosing. Do‘kon nomidan keyin salomlashuv ko‘rinadi. Ikki buyruqni birgalikda terayotgan bo‘lsangiz, ularning orasida Shift+Enter, oxirida Enter bosing."
    ],
    "changedLines": [
      1,
      2
    ],
    "expected": [
      "Baraka elektronika do‘koni",
      "Salom! Elektronika do‘konimizga xush kelibsiz!"
    ],
    "resultNote": "Konsolda ikki alohida yozuv chiqadi.",
    "task": "Konsolda yangi qatorga Bugungi mahsulot: Noutbuk yozuvini chiqaradigan buyruqni o‘zingiz yozing. Enter bosishdan oldin natijani ayting. Keyin bajaring. Bugungi asosiy ikki qatorni kompyuteringizdagi oddiy matn muharririga ko‘chirib saqlab qo‘ying: keyingi darsda ularga davom qo‘shamiz. Muharrir — matn yozish uchun dastur; masalan, Windows’dagi Notepad yoki o‘rnatilgan VS Code.",
    "hint": "Yana bitta console.log() yozing. Mahsulot haqidagi matnni qo‘shtirnoqqa oling.",
    "taskExpected": "Oxirgi qatorda: Bugungi mahsulot: Noutbuk",
    "next": "02-darsda xaridorning ismini o‘zidan so‘raymiz. Asosiy loyihada bugungi do‘kon nomi va salomlashuv qoladi. Mashq va uy vazifasi qatorlarini undan alohida saqlang.",
    "cleanup": "Salom! kichik misol edi. Uni do‘kon kodi bilan birga yana yozmaymiz. Asosiy loyihada faqat do‘kon nomi va xaridorga salomlashuv qoladi. Oldingi konsol yozuvlarini o‘chirish uchun Chrome va Edge’da Ctrl+L bosing. Bu faqat ko‘rinadigan yozuvlarni tozalaydi; dasturni yangidan boshlash uchun keyingi darslarda F5 ishlatamiz.",
    "introduction": {
      "paragraphs": [
        "Tasavvur qiling. Siz telefon va noutbuk sotadigan do‘kon ochdingiz. Birinchi kuni 3 ta xaridor keldi va hammasini eslab qoldingiz. Bir oydan keyin ular 300 ta bo‘ldi. Kim nima oldi? Qaysi telefon tugadi? Bugun qancha savdo bo‘ldi? Daftarga yozib ulgurish qiyin.",
        "Har bir savdoda narxlarni qo‘shish, to‘lovni tekshirish va qolgan qarzni hisoblashga vaqt ketadi. Xaridor pulning bir qismini to‘lasa, qancha to‘laganini va qancha qarzi qolganini ham eslab qolish kerak. Hisob-kitob ko‘payganda adashish oson.",
        "Dasturlash nima? Bu kompyuterga bajariladigan ishni buyruqlar bilan yozib berish. JavaScript yordamida veb-sayt, telefon ilovasi, o‘yin va do‘kon boshqaruv tizimi yaratish mumkin.",
        "CRM nima? Mijozlar bilan ishlashni tartibga soladigan dastur. U mijoz kimligini, nima sotib olganini va buyurtmasi qaysi holatda ekanini saqlaydi. Bizning tizimda mahsulot va savdo hisobi ham bo‘ladi.",
        "Biz yaratadigan CRM xaridorning to‘lovini va qolgan qarzini ham saqlaydi. Sotuvchi kim qancha to‘laganini va kimdan qancha pul olish kerakligini ko‘ra oladi. Hozir salomlashuvdan boshlaymiz. Har darsda shu tizimga bitta imkoniyat qo‘shamiz."
      ],
      "roadmap": [
        "Do‘kon xaridor bilan salomlashadi.",
        "Mahsulot va narxlarni eslab qoladi.",
        "Savat summasini o‘zi hisoblaydi.",
        "Mahsulot bor-yo‘qligini tekshiradi.",
        "To‘lovni va qolgan qarzni hisobga oladi.",
        "Oxirida tugmalari va sahifalari bor CRM bo‘ladi."
      ]
    },
    "situation": "Birinchi xaridor keldi. Uni kutib olish uchun ikki yozuv kerak: do‘kon nomi va salomlashuv. Bugun shu ikki yozuvni chiqaramiz.",
    "concept": "Bugungi g‘oya — matnni chiqarish. Buyruq — kompyuter bajaradigan ko‘rsatma. console.log() yozilgan qiymatni konsolga chiqaradigan buyruqdir. Konsol — brauzerda dastur xabarlarini ko‘rsatadigan oyna. Matnni qo‘shtirnoq ichiga yozamiz. Qavs ichida nima chiqarishni ko‘rsatamiz. Qator oxiridagi ; belgisi buyruq tugaganini bildiradi.",
    "example": "console.log(\"Salom!\");",
    "exampleResult": "Salom!",
    "preparation": "Shu sahifadagi kichik misolni yuqoridagi tartibda bajarib ko‘rdingiz. Endi do‘konning ikki qatorini yozamiz. Har bir qatorni yozib, Enter bilan alohida bajarsa bo‘ladi. Bir nechta qatorni birgalikda yozish uchun qator oxirida Shift+Enter bosing: buyruq bajarilmaydi, yozish joyida yangi qator paydo bo‘ladi. Oxirgi qatordan keyin faqat Enter bosing: hamma qator yuqoridan pastga bajariladi.",
    "guidedSteps": [
      {
        "title": "Do‘kon nomini chiqaring",
        "code": "console.log(\"Baraka elektronika do‘koni\");",
        "why": "Xaridor qaysi do‘konga kelganini bilsin. Qo‘shtirnoq ichidagi yozuv o‘zgarmasdan chiqadi. > yoki » yoniga shu qatorni yozing va Enter bosing. Konsolda pastdagi do‘kon nomi ko‘rinadi.",
        "result": "Baraka elektronika do‘koni"
      },
      {
        "title": "Xaridorga salom bering",
        "code": "console.log(\"Salom! Elektronika do‘konimizga xush kelibsiz!\");",
        "why": "Konsolning yangi > yoki » qatoriga yozing va Enter bosing. Do‘kon nomidan keyin salomlashuv ko‘rinadi. Ikki buyruqni birgalikda terayotgan bo‘lsangiz, ularning orasida Shift+Enter, oxirida Enter bosing.",
        "result": "Salom! Elektronika do‘konimizga xush kelibsiz!"
      }
    ],
    "practice": {
      "task": "Konsolda yangi qatorga do‘konning salomlashuvini o‘zingiz yozing. Matn Xush kelibsiz, xaridor! bo‘lsin. Avval nima chiqishini ayting, keyin Enter bosing. Do‘kon nomini qayta yozish shart emas.",
      "hint": "console.log() o‘zgarmaydi. Faqat qavs ichidagi qo‘shtirnoqlar orasidagi matnni almashtiring.",
      "code": "console.log(\"Xush kelibsiz, xaridor!\");",
      "result": "Konsolga yangi xabar qo‘shiladi: Xush kelibsiz, xaridor! Avval chiqqan do‘kon nomi o‘z joyida qoladi."
    },
    "checks": [
      "Do‘kon nomi birinchi qatorda chiqdimi?",
      "Salomlashuv ikkinchi qatorda chiqdimi?",
      "Matnni almashtirsangiz, qaysi chiqish o‘zgarishini ayta olasizmi?"
    ],
    "mistake": {
      "text": "Matnni qo‘shtirnoqsiz yozish ko‘p uchraydi. Kompyuter Salom so‘zini matn deb tushunmaydi va xato beradi. To‘g‘ri ko‘rinishda ikki tomonda ham qo‘shtirnoq bor. Qizil yozuv chiqsa, ↑ bilan buyruqni qaytaring, tuzating va Enter bosing. To‘g‘ri xabardan keyingi undefined yozuvini xato deb o‘ylamang.",
      "wrong": "console.log(Salom);",
      "right": "console.log(\"Salom\");"
    },
    "workspaceSteps": [
      {
        "action": "Google Chrome yoki kompyuterdagi boshqa brauzerni (Edge, Firefox) oching.",
        "screen": "Brauzer oynasi ochiladi. Oynaning yuqori qismida manzil yoziladigan uzun maydon ko‘rinadi."
      },
      {
        "action": "Ctrl+T tugmalarini birga bosing. Ctrl tugmasini bosib turing, T ni bir marta bosing va ikkisini qo‘yib yuboring.",
        "screen": "Yangi bo‘sh sahifa ochiladi. Unda qidiruv maydoni yoki brauzerning bosh sahifasi bo‘lishi mumkin. Manzil maydoniga about:blank yozib Enter bosing: endi oq, bo‘sh sahifa ko‘rinadi. Akademiya darsini avvalgi sahifada ochiq qoldiring."
      },
      {
        "action": "Chrome va Edge’da Ctrl+Shift+J, Firefox’da Ctrl+Shift+K tugmalarini birga bosing.",
        "screen": "Sahifaning yonida yoki pastida Console deb nomlangan konsol ochiladi. Konsol — buyruq yozib, natijani ko‘radigan oyna. Oq sahifaning o‘zi hozircha o‘zgarmaydi."
      },
      {
        "action": "Konsoldagi > yoki » belgisi yonini sichqoncha bilan bosing. Klaviaturada console.log(\"Salom!\"); deb yozing. Hali Enter bosmang.",
        "screen": "Yozgan buyrug‘ingiz belgi yonida ko‘rinadi. Ba’zi brauzerlarda ranglar yoki buyruqni davom ettirish taklifi chiqadi. Qavslar va ikkala qo‘shtirnoq joyida ekanini tekshiring."
      },
      {
        "action": "Enter tugmasini bir marta bosing.",
        "screen": "Konsolda Salom! yozuvi chiqadi. Pastida undefined ham ko‘rinishi mumkin. Bu xato emas: console.log() xabarni chiqaradi, lekin qaytaradigan alohida qiymati yo‘q. Qizil xato yozuvi chiqsa, yangi > yoki » qatorini bosing, ↑ tugmasi bilan oldingi buyruqni qaytaring. Yetishmagan qo‘shtirnoq yoki qavsni tuzatib, Enter bosing. Endi Salom! chiqadi."
      }
    ],
    "commandParts": [
      [
        "console.log",
        "Konsolga xabar chiqaradigan buyruq. Kichik harflar va o‘rtadagi nuqta aynan shunday yoziladi."
      ],
      [
        "( )",
        "Qavs ichiga nima chiqarishni yozamiz. Ochilgan qavsning yopiladigan jufti bo‘lsin."
      ],
      [
        "\"Salom!\"",
        "Qo‘shtirnoqlar orasida matn turadi. Ikkala qo‘shtirnoq ham kerak. Natijada qo‘shtirnoq emas, ichidagi Salom! yozuvi chiqadi."
      ],
      [
        ";",
        "Nuqtali vergul buyruq tugaganini bildiradi. Uni yopuvchi qavsdan keyin yozamiz."
      ]
    ],
    "pasteNote": "Kodni nusxalab joylash ham mumkin: kodni belgilang, Ctrl+C bosing, konsoldagi > yoki » yonini bosing va Ctrl+V bosing. Barcha qatorlar yozish joyida ko‘rinadi. Ularni tekshirib Enter bosing. Brauzer joylashni ogohlantirish bilan cheklasa, kodni o‘zingiz tering. Faqat bu darsdagi o‘zingiz tushungan kodni bajaring.",
    "exampleExplanation": ""
  },
  "lesson-02": {
    "topic": "Xaridor ismini so‘rash",
    "current": "01-darsda console.log() bilan matn chiqardik. Konsolda do‘kon nomi va salomlashuv paydo bo‘ldi. Bugun shu ikki qatorni davom ettiramiz.",
    "missing": "Xaridor kimligini hali bilmaymiz. prompt() matn kiritish oynasini ochadi; console.log() kiritilgan ismni chiqaradi.",
    "steps": [
      "01-darsdagi ikki qatorning ortidan yangi > yoki » yoniga shu buyruqni yozib Enter bosing. Avval prompt() bajariladi: savol, yozish maydoni, OK va Cancel tugmalari bor oyna ochiladi. Maydonni bosing, Aziza deb yozing va OK bosing. Oyna yopiladi. Tashqaridagi console.log() javobni konsolga chiqaradi.",
      "Yangi > yoki » yonini bosing. ↑ bilan oxirgi buyruqni qaytaring va Enter bosing. Oyna ochilganda Dilshod yozib OK bosing: Dilshod chiqadi. Buyruqni yana takrorlang, bu safar Cancel bosing: oyna yopilib null chiqadi. Yana bajaring, maydonni bo‘sh qoldirib OK bosing: konsolda bo‘sh matn chiqadi."
    ],
    "changedLines": [
      3
    ],
    "expected": [
      "Baraka elektronika do‘koni",
      "Salom! Elektronika do‘konimizga xush kelibsiz!",
      "Aziza"
    ],
    "resultNote": "Bu natija prompt oynasiga Aziza kiritilganda chiqadi. Boshqa ism kiritilsa, o‘sha ism ko‘rinadi. prompt() brauzerda ishlaydi; oddiy Node.js terminalida mavjud emas.",
    "task": "Savolni Buyurtmachi ismini kiriting: deb o‘zingiz yozing. Shu buyruqni uch marta bajaring: Aziza bilan OK, Dilshod bilan OK, so‘ng Cancel. Har safar natijani oldindan ayting va konsolda tekshiring.",
    "hint": "Savolni bir marta o‘zgartiring. Har sinovda shu kodni qayta bajaring va boshqa ism kiriting.",
    "taskExpected": "Aziza bilan OK → Aziza. Dilshod bilan OK → Dilshod. Cancel → null.",
    "next": "03-darsda ism va mahsulot ma’lumotlarini nom berilgan joyda saqlaymiz. Do‘kon nomi, salomlashuv va ism so‘rashdan iborat uch qatorni matn muharririda saqlang. Mashq savolini asosiy savolga qo‘shib yubormang.",
    "cleanup": "Do‘kon nomi va salomlashuv qoladi. Kichik misoldagi Ismingiz? savolini asosiy kodga qo‘shmaymiz. Faqat quyidagi bitta savolni qo‘shamiz, shunda ism bir marta so‘raladi.",
    "situation": "Baraka elektronika do‘konida salomlashuv tayyor. Sotuvchi xaridorga ismi bilan murojaat qilmoqchi. Lekin xaridorning ismini hali bilmaymiz. Dastur ismni so‘rasin va javobni ko‘rsatsin.",
    "concept": "Bugungi g‘oya — foydalanuvchidan javob olish. Foydalanuvchi — dasturdan foydalanayotgan odam. prompt() brauzerda savol va matn yozish joyini ochadi. Odam javob yozib OK tugmasini bossa, prompt() yozilgan matnni beradi. Bu javobni console.log() bilan chiqaramiz. OK — yozgan javobingizni tasdiqlash. Cancel — javob bermay oynani yopish. Cancel bosilganda prompt() null beradi; null bu yerda javob yo‘qligini bildiradi. Hech narsa yozmay OK bossangiz esa bo‘sh matn olinadi. Bu ikkisi bir xil emas.",
    "example": "console.log(prompt(\"Ismingiz?\"));",
    "exampleResult": "Savol oynasiga Aziza yozib OK bosing. Oyna yopiladi va konsolda Aziza chiqadi. Cancel bossangiz null chiqadi.",
    "preparation": "Kichik misolda savol oynasi ochilishini ko‘rdingiz. Endi avvalgi do‘kon nomi va salomlashuvni bir martadan bajaring. Ular konsolda ikki qator bo‘lib ko‘rinadi. Ularning kodini oldingi darsdagi saqlagan matningizdan oling. Yozib bormagan bo‘lsangiz, shu darsning oxiridagi yopiq to‘liq kodni ochib, faqat dastlabki ikki qatorni oling. Quyidagi yangi buyruq uchinchi qator bo‘ladi.",
    "guidedSteps": [
      {
        "title": "Xaridordan ism so‘rang va javobni chiqaring",
        "code": "console.log(prompt(\"Xaridor ismini kiriting (masalan, Aziza):\"));",
        "why": "01-darsdagi ikki qatorning ortidan yangi > yoki » yoniga shu buyruqni yozib Enter bosing. Avval prompt() bajariladi: savol, yozish maydoni, OK va Cancel tugmalari bor oyna ochiladi. Maydonni bosing, Aziza deb yozing va OK bosing. Oyna yopiladi. Tashqaridagi console.log() javobni konsolga chiqaradi.",
        "result": "Aziza"
      },
      {
        "title": "Javob va bekor qilishni sinang",
        "code": "",
        "why": "Yangi > yoki » yonini bosing. ↑ bilan oxirgi buyruqni qaytaring va Enter bosing. Oyna ochilganda Dilshod yozib OK bosing: Dilshod chiqadi. Buyruqni yana takrorlang, bu safar Cancel bosing: oyna yopilib null chiqadi. Yana bajaring, maydonni bo‘sh qoldirib OK bosing: konsolda bo‘sh matn chiqadi.",
        "result": "Dilshod kiritib OK → Dilshod\nCancel → null\nBo‘sh maydon bilan OK → bo‘sh matn"
      }
    ],
    "practice": {
      "task": "Faqat savol qatorini alohida mashq sifatida yozing. Savol Buyurtmachi ismini kiriting: bo‘lsin. Enter bosing. Ochilgan oynaga Aziza yozing va OK bosing. Konsolda nima chiqishini tekshiring.",
      "hint": "prompt() qavsining ichidagi matnni almashtiring. Oxirida ikkita yopuvchi qavs kerak: biri prompt(), biri console.log() uchun.",
      "code": "console.log(prompt(\"Buyurtmachi ismini kiriting:\"));",
      "result": "Savol matni o‘zgaradi. Konsolda Aziza chiqadi."
    },
    "checks": [
      "Ism yozish oynasi bir marta ochildimi?",
      "Aziza o‘rniga Dilshod kiritsangiz, Dilshod chiqdimi?",
      "Savol matni va foydalanuvchi javobini farqlay olasizmi?"
    ],
    "mistake": {
      "text": "prompt() buyrug‘ini qo‘shtirnoq ichiga yozmang. Aks holda savol oynasi ochilmaydi, buyruq matn bo‘lib chiqadi. Faqat savol matni qo‘shtirnoqda bo‘lsin. Cancel — bekor qilish tugmasi; uni bossangiz null, ya’ni javob berilmaganini bildiradigan qiymat chiqadi. Hozir bu holatni faqat kuzatamiz.",
      "wrong": "console.log(\"prompt(ism)\");",
      "right": "console.log(prompt(\"Ismingiz?\"));"
    },
    "workspaceSteps": [
      {
        "action": "Brauzerda Ctrl+T bosing. Manzil maydoniga about:blank yozib Enter bosing.",
        "screen": "Dars avvalgi sahifada qoladi. Yangi sahifada oq, bo‘sh joy ko‘rinadi. Buyruqlarni shu yangi sahifaning konsolida bajaramiz."
      },
      {
        "action": "Chrome yoki Edge’da Ctrl+Shift+J, Firefox’da Ctrl+Shift+K bosing. > yoki » belgisi yonini bosing.",
        "screen": "Console oynasi va yozish joyi ko‘rinadi. Bu 01-darsda ishlatgan konsolimiz. Buyruq shu joyga yoziladi, natija ham shu oynada chiqadi."
      },
      {
        "action": "Bir nechta qatorni terishda har qator oxirida Shift+Enter bosing, oxirida Enter bosing. Yoki barcha qatorni belgilang, Ctrl+C, konsolda Ctrl+V, so‘ng Enter bosing.",
        "screen": "Shift+Enter yangi qator ochadi. Oxirgi Enter barcha qatorni bajaradi. Natijalar yuqoridan pastga ko‘rinadi. Nusxalash ogohlantirish bilan to‘xtatilsa, kodni qo‘lda tering."
      }
    ],
    "consoleNote": "console.log() bilan chiqarilgan yozuvdan keyin konsol undefined ko‘rsatishi mumkin. Bu qo‘shimcha yozuv xato emas. Qizil xabar chiqsa, ↑ tugmasi bilan oxirgi buyruqni qaytaring, xatosini tuzating va Enter bosing.",
    "repeatNote": "Savolni qayta ko‘rish uchun faqat prompt() bor qatorni yana yozib Enter bosing. Bu darsda ismni saqlaydigan o‘zgaruvchi hali yo‘q.",
    "exampleExplanation": ""
  },
  "lesson-03": {
    "topic": "Elektron mahsulot, narx va miqdor",
    "current": "01-darsda matnni konsolga chiqardik. 02-darsda xaridordan ism so‘radik. Javobni chiqardik, ammo kodda saqlamadik.",
    "missing": "Mahsulot, narx va miqdorni keyingi hisob-kitoblar uchun nomlangan qiymatlarda saqlash kerak. const bilan o‘zgaruvchilar e’lon qilamiz.",
    "steps": [
      "Sababi: ismni keyingi darslarda qayta ishlatish uchun saqlashimiz kerak. Birinchi qatorni tering, Shift+Enter bilan ikkinchi qatorga o‘ting va uni tering. Oxirida Enter bosing. Savol oynasi ochiladi. Aziza yozib OK bosing. Javob xaridorIsmi nomida saqlanadi va keyingi buyruq Aziza yozuvini chiqaradi.",
      "Har qator orasida Shift+Enter, oxirida Enter bosing. Uchta nom bir martadan yaratiladi. Noutbuk qo‘shtirnoqda: u matn. Narx va miqdor qo‘shtirnoqsiz: ular son. 4500000.5 bir dona mahsulotning so‘mdagi narxi. Kasr nuqta bilan ajratiladi. Hozircha hisoblash yo‘q.",
      "Uch qatorni Shift+Enter bilan tering va oxirida Enter bosing. Nomlarni qo‘shtirnoqsiz yozing: saqlangan qiymatlarni so‘rayapmiz. Konsolda uchta qiymat quyidagi tartibda ko‘rinadi."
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
    "expected": [
      "Baraka elektronika do‘koni",
      "Salom! Elektronika do‘konimizga xush kelibsiz!",
      "Aziza",
      "Noutbuk",
      "4500000.5",
      "2"
    ],
    "resultNote": "Aziza ismini kiritganda mahsulot nomi, bir dona narxi va tanlangan miqdor alohida qatorlarda chiqadi. Narx va miqdor barcha keyingi asosiy namunalarda shu qiymatlarda qoladi.",
    "task": "Matn muharriridagi mashq nusxasida const miqdor = 2; qatorini const miqdor = 3; ga almashtiring. Narxga tegmang. F5 bilan bo‘sh sahifani yangilang. To‘liq kodni boshidan bajaring, Aziza yozib OK bosing. Oxirgi natijani tekshiring.",
    "hint": "const miqdor = 3; deb yozing. Fayl oxiriga yana const miqdor qo‘shmang.",
    "taskExpected": "Oxirgi qatorda 3 chiqadi. Narx 4500000.5 bo‘lib qoladi.",
    "next": "04-darsda matn, son va boshqa qiymatlarning turini ajratamiz. Asosiy faylda mahsulot Noutbuk, narx 4500000.5 va miqdor 2 bo‘lib qolsin.",
    "cleanup": "Eski console.log(prompt(...)) qatorini asosiy koddan olib tashlang. Sababi: ismni keyingi darslarda qayta ishlatish uchun saqlashimiz kerak. Uning o‘rniga quyidagi ikki qator yoziladi. Shunda ism so‘rash bir marta qoladi. Do‘kon nomi va salomlashuv o‘zgarmaydi.",
    "situation": "Xaridor Noutbuk buyurtma qilmoqchi. Sotuvchi uning ismini, mahsulot nomini, narxini va miqdorini yozib olishi kerak. Bu ma’lumotni keyin ham ishlatamiz. Shuning uchun har biriga nom berib saqlaymiz.",
    "concept": "Bugungi g‘oya — qiymatni nom bilan saqlash. Qiymat — dastur ishlatadigan matn yoki son. O‘zgaruvchi — qiymat saqlanadigan nomli joy. E’lon qilish — shu joyni birinchi marta yaratish. const va let o‘zgaruvchi yaratadi. = belgisi o‘ngdagi qiymatni chapdagi nomga yozadi. const bilan yaratilgan nomga keyin boshqa qiymat berilmaydi. let bilan yaratilgan nomdagi qiymatni keyin almashtirish mumkin. Hozir asosiy mahsulot ma’lumotlari o‘zgarmasligi uchun const tanlaymiz. let farqini kichik misolda ko‘ramiz. Miqdor — xaridor oladigan mahsulot soni.",
    "example": "const sinovMahsulot = \"Telefon\";\nlet sinovSoni = 1;\nsinovSoni = 2;\nconsole.log(sinovMahsulot);\nconsole.log(sinovSoni);",
    "exampleResult": "Telefon\n2",
    "preparation": "Kichik misolni sinagach F5 bosing va Console yozish joyini qayta tanlang. Oldingi darsdagi dastlabki ikki qatorni oling: do‘kon nomi va salomlashuv. Ularni bir martadan bajaring. Konsolda ikki yozuv paydo bo‘ladi. Ismni to‘g‘ridan-to‘g‘ri chiqaradigan eski uchinchi qatorni bu safar bajarmang. Uning o‘rnini pastdagi ismni saqlash qadami egallaydi. Keyingi qadamlarni ham shu konsolda ketma-ket bajaring. Har qadam orasida F5 bosmang: saqlangan qiymatlar yo‘qolib qoladi.",
    "guidedSteps": [
      {
        "title": "Ismni saqlang",
        "code": "const xaridorIsmi = prompt(\"Xaridor ismini kiriting (masalan, Aziza):\");\nconsole.log(xaridorIsmi);",
        "why": "Sababi: ismni keyingi darslarda qayta ishlatish uchun saqlashimiz kerak. Birinchi qatorni tering, Shift+Enter bilan ikkinchi qatorga o‘ting va uni tering. Oxirida Enter bosing. Savol oynasi ochiladi. Aziza yozib OK bosing. Javob xaridorIsmi nomida saqlanadi va keyingi buyruq Aziza yozuvini chiqaradi.",
        "result": "Aziza"
      },
      {
        "title": "Mahsulot ma’lumotiga nom bering",
        "code": "const mahsulotNomi = \"Noutbuk\";\nconst narx = 4500000.5;\nconst miqdor = 2;",
        "why": "Har qator orasida Shift+Enter, oxirida Enter bosing. Uchta nom bir martadan yaratiladi. Noutbuk qo‘shtirnoqda: u matn. Narx va miqdor qo‘shtirnoqsiz: ular son. 4500000.5 bir dona mahsulotning so‘mdagi narxi. Kasr nuqta bilan ajratiladi. Hozircha hisoblash yo‘q.",
        "result": "Yangi mahsulot yozuvi hali chiqmaydi. Konsol undefined ko‘rsatishi mumkin — bu xato emas. Uchta qiymat saqlandi."
      },
      {
        "title": "Saqlangan qiymatlarni ko‘ring",
        "code": "console.log(mahsulotNomi);\nconsole.log(narx);\nconsole.log(miqdor);",
        "why": "Uch qatorni Shift+Enter bilan tering va oxirida Enter bosing. Nomlarni qo‘shtirnoqsiz yozing: saqlangan qiymatlarni so‘rayapmiz. Konsolda uchta qiymat quyidagi tartibda ko‘rinadi.",
        "result": "Noutbuk\n4500000.5\n2"
      }
    ],
    "practice": {
      "task": "Asosiy kodning matn muharriridagi nusxasida const mahsulotNomi = ...; qatorini toping. Faqat Noutbuk matnini Telefon qiling. Bo‘sh sahifada F5 bosing va barcha kodni boshidan bajaring. Ism oynasiga Aziza yozib OK bosing. Mahsulot qatorini tekshiring.",
      "hint": "Bir xil nomni yana const bilan yaratmang. Avvalgi e’lon qatorini almashtiring. F5 dan so‘ng dastlabki ikki qator va ism so‘rashni ham qo‘shib, to‘liq kodni qayta bajaring.",
      "code": "const mahsulotNomi = \"Telefon\";",
      "result": "Mahsulot qatorida Telefon chiqadi. Narx va miqdor o‘zgarmaydi."
    },
    "checks": [
      "Ism bir marta so‘ralib, bir marta chiqdimi?",
      "Mahsulot, narx va miqdor bir martadan e’lon qilinganmi?",
      "console.log(mahsulotNomi) va console.log(\"mahsulotNomi\") nimani chiqarishini ayta olasizmi?"
    ],
    "mistake": {
      "text": "O‘zgaruvchi nomini chiqarishda qo‘shtirnoq qo‘yish ko‘p uchraydi. Qo‘shtirnoq ichidagi mahsulotNomi oddiy matn bo‘ladi. Saqlangan Noutbuk qiymatini olish uchun nomni qo‘shtirnoqsiz yozing. Agar qizil Identifier ... has already been declared yozuvi chiqsa, bu nom oldin yaratilgan. Kodni yana boshlash uchun F5 bosing va to‘liq kodni qayta bajaring. Ctrl+L nomlarni o‘chirmaydi.",
      "wrong": "console.log(\"mahsulotNomi\");",
      "right": "console.log(mahsulotNomi);"
    },
    "workspaceSteps": [
      {
        "action": "Brauzerda Ctrl+T bosing. Manzil maydoniga about:blank yozib Enter bosing.",
        "screen": "Dars avvalgi sahifada qoladi. Yangi sahifada oq, bo‘sh joy ko‘rinadi. Buyruqlarni shu yangi sahifaning konsolida bajaramiz."
      },
      {
        "action": "Chrome yoki Edge’da Ctrl+Shift+J, Firefox’da Ctrl+Shift+K bosing. > yoki » belgisi yonini bosing.",
        "screen": "Console oynasi va yozish joyi ko‘rinadi. Bu 01-darsda ishlatgan konsolimiz. Buyruq shu joyga yoziladi, natija ham shu oynada chiqadi."
      },
      {
        "action": "Bir nechta qatorni terishda har qator oxirida Shift+Enter bosing, oxirida Enter bosing. Yoki barcha qatorni belgilang, Ctrl+C, konsolda Ctrl+V, so‘ng Enter bosing.",
        "screen": "Shift+Enter yangi qator ochadi. Oxirgi Enter barcha qatorni bajaradi. Natijalar yuqoridan pastga ko‘rinadi. Nusxalash ogohlantirish bilan to‘xtatilsa, kodni qo‘lda tering."
      }
    ],
    "consoleNote": "console.log() bilan chiqarilgan yozuvdan keyin konsol undefined ko‘rsatishi mumkin. Bu qo‘shimcha yozuv xato emas. Qizil xabar chiqsa, ↑ tugmasi bilan oxirgi buyruqni qaytaring, xatosini tuzating va Enter bosing.",
    "repeatNote": "const bor kodni qayta boshidan bajarishdan oldin bo‘sh sahifani tanlab F5 bosing. Oq sahifa qayta ochiladi. Console yopilib qolsa, yuqoridagi tugmalar bilan oching. Endi avvalgi nomlar o‘chgan bo‘ladi va kodni yana bajarish mumkin. Faqat Ctrl+L bilan konsolni tozalash bu nomlarni o‘chirmaydi. Kichik misoldan loyiha kodiga o‘tishda ham F5 bosing.",
    "exampleExplanation": "let sinovSoni = 1; son uchun nomli joy yaratdi. sinovSoni = 2; yangi joy yaratmaydi: avvalgi qiymatni almashtiradi. Shu sabab 2 chiqadi. const sinovMahsulot nomidagi Telefon qiymatini esa qayta almashtirmaymiz. Bu misoldagi sinov nomlari loyihaga kirmaydi."
  },
  "lesson-04": {
    "topic": "Mahsulot ma’lumot turlari",
    "current": "02-darsda xaridor ismini so‘radik. 03-darsda javob va mahsulot ma’lumotlarini o‘zgaruvchilarda saqladik. Endi ularning qanday qiymat ekanini tekshiramiz.",
    "missing": "Ombor qoldig‘i, mavjudlik va hali to‘ldirilmagan ma’lumotlarni farqlash kerak. Har bir qiymatning turi nima ekanini typeof bilan tekshiramiz.",
    "steps": [
      "Ikki qatorni Shift+Enter bilan yozing, oxirida Enter bosing. Omborda 10 dona Noutbuk bor deb saqlaymiz. mavjud qiymati true: sotuvchi mahsulot borligini belgiladi. true qo‘shtirnoqsiz yoziladi. Hozir bu qiymatni ombor sonidan hisoblamaymiz.",
      "Ikki qator orasida Shift+Enter, oxirida Enter bosing. Xaridor chegirma tanlamadi: null ataylab bo‘sh qiymatni bildiradi. Manzil esa hali kiritilmagan. 03-darsda ko‘rgan let qiymatni keyin almashtirishga imkon beradi. Shu sabab manzil uchun let yozamiz. Unga hozir qiymat bermaganimiz uchun undefined bo‘ladi.",
      "To‘rtta qatorni Shift+Enter bilan kiriting, oxirida Enter bosing. Har bir o‘zgaruvchining saqlangan qiymati quyidagi tartibda chiqadi. Bu yerda undefined aynan hali kiritilmagan manzilni bildiradi; u console.log() dan keyingi qo‘shimcha javob bilan bir xil yoziladi.",
      "Har qator orasida Shift+Enter, oxirida Enter bosing. typeof dan keyin tekshiriladigan nom turadi. Natijalar matn, son, son, mantiqiy qiymat, hali berilmagan qiymat tartibida chiqadi. Mantiqiy qiymat — rost yoki yolg‘on javob. Oxirgi object — typeof null ning tarixiy natijasi. Bu yerda null bo‘sh qiymat bo‘lib qoladi; object nomini hozir yodlash shart emas."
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
    "task": "Matn muharriridagi mashq nusxasida narxni \"4500000.5\" deb qo‘shtirnoqqa oling. F5 bosing. Barcha kodni qayta bajaring, Aziza bilan OK bosing. Narx ko‘rinishi va typeof narx natijasini tekshiring. Keyin narxdagi qo‘shtirnoqlarni olib tashlang, yana F5 bilan qayta boshlang va ikki turni solishtiring.",
    "hint": "Faqat const narx = ...; qatorini o‘zgartiring. typeof narx qatoriga tegmang.",
    "taskExpected": "Qo‘shtirnoqli narxning turi string. Qo‘shtirnoqsiz narxning turi number. Konsoldagi narx yozuvi o‘xshash ko‘rinishi mumkin.",
    "next": "05-darsda narxni miqdorga ko‘paytirib, buyurtma summasini topamiz. Asosiy faylda narx son, mavjud qiymati true bo‘lib qolsin.",
    "cleanup": "Avvalgi qatorlar buyurtma ma’lumotlarini chiqaradi, shuning uchun ular qoladi. Quyidagi yangi qiymatlar ham bir martadan e’lon qilinadi. typeof qatorlari bugungi tur tekshiruvi uchun kerak. Keyingi hisoblash darsida ularni sababi bilan olib tashlaymiz. Hozir mavjudlikni ombordan hisoblamaymiz; faqat uning turini o‘rganamiz.",
    "situation": "Buyurtma ma’lumotlari saqlandi. Endi sotuvchi omborda nechta Noutbuk borligini ham yozmoqchi. Mahsulot borligi, tanlanmagan chegirma va kiritilmagan manzil bir xil ma’lumot emas. Dasturda ularni qanday farqlaymiz?",
    "concept": "Bugungi g‘oya — qiymatning turi. Tur qiymat qanday ma’lumot ekanini bildiradi. string — matn, masalan \"Noutbuk\". number — son, masalan 10. boolean — faqat true (rost) yoki false (yolg‘on) bo‘ladigan qiymat. null — ataylab bo‘sh qoldirilgan qiymat. undefined — hali qiymat berilmagan holat. typeof qiymat turining nomini beradi. Bugun shu farqlarni bitta buyurtma ichida ko‘ramiz.",
    "example": "console.log(typeof \"Noutbuk\");\nconsole.log(typeof 10);",
    "exampleResult": "string\nnumber",
    "preparation": "Kichik misoldan keyin F5 bosing. Console yozish joyini qayta tanlang. 03-darsdagi o‘nta qatorni oling va birgalikda bajaring. Ism oynasiga Aziza yozib OK bosing. Konsolda do‘kon nomi, salomlashuv, Aziza, Noutbuk, 4500000.5 va 2 ko‘rinadi. Kodni saqlamagan bo‘lsangiz, oxirdagi yopiq to‘liq koddan dastlabki o‘nta qatorni oling. Endi quyidagi yangi qadamlarni shu konsolda davom ettiring. Qadamlar orasida F5 bosmang.",
    "guidedSteps": [
      {
        "title": "Ombor soni va mavjudlikni saqlang",
        "code": "const omborSoni = 10;\nconst mavjud = true;",
        "why": "Ikki qatorni Shift+Enter bilan yozing, oxirida Enter bosing. Omborda 10 dona Noutbuk bor deb saqlaymiz. mavjud qiymati true: sotuvchi mahsulot borligini belgiladi. true qo‘shtirnoqsiz yoziladi. Hozir bu qiymatni ombor sonidan hisoblamaymiz.",
        "result": "Yangi mahsulot yozuvi chiqmaydi. Konsol undefined ko‘rsatishi mumkin — bu xato emas. 10 va true saqlandi."
      },
      {
        "title": "Ikki xil bo‘sh holatni yozing",
        "code": "const chegirmaKodi = null;\nlet yetkazishManzili;",
        "why": "Ikki qator orasida Shift+Enter, oxirida Enter bosing. Xaridor chegirma tanlamadi: null ataylab bo‘sh qiymatni bildiradi. Manzil esa hali kiritilmagan. 03-darsda ko‘rgan let qiymatni keyin almashtirishga imkon beradi. Shu sabab manzil uchun let yozamiz. Unga hozir qiymat bermaganimiz uchun undefined bo‘ladi.",
        "result": "Chegirma null, manzil undefined bo‘lib saqlanadi. Ularni hali chiqarmadik. Konsolning qo‘shimcha undefined javobi xato emas."
      },
      {
        "title": "Yangi ma’lumotlarni chiqaring",
        "code": "console.log(omborSoni);\nconsole.log(mavjud);\nconsole.log(chegirmaKodi);\nconsole.log(yetkazishManzili);",
        "why": "To‘rtta qatorni Shift+Enter bilan kiriting, oxirida Enter bosing. Har bir o‘zgaruvchining saqlangan qiymati quyidagi tartibda chiqadi. Bu yerda undefined aynan hali kiritilmagan manzilni bildiradi; u console.log() dan keyingi qo‘shimcha javob bilan bir xil yoziladi.",
        "result": "10\ntrue\nnull\nundefined"
      },
      {
        "title": "Qiymat turlarini tekshiring",
        "code": "console.log(typeof mahsulotNomi);\nconsole.log(typeof narx);\nconsole.log(typeof miqdor);\nconsole.log(typeof mavjud);\nconsole.log(typeof yetkazishManzili);\nconsole.log(typeof chegirmaKodi);",
        "why": "Har qator orasida Shift+Enter, oxirida Enter bosing. typeof dan keyin tekshiriladigan nom turadi. Natijalar matn, son, son, mantiqiy qiymat, hali berilmagan qiymat tartibida chiqadi. Mantiqiy qiymat — rost yoki yolg‘on javob. Oxirgi object — typeof null ning tarixiy natijasi. Bu yerda null bo‘sh qiymat bo‘lib qoladi; object nomini hozir yodlash shart emas.",
        "result": "string\nnumber\nnumber\nboolean\nundefined\nobject"
      }
    ],
    "practice": {
      "task": "Asosiy kodning matn muharriridagi nusxasida const mavjud = true; qatorini toping. true o‘rniga false yozing. Natija va turni oldindan ayting. F5 bosing, barcha kodni boshidan bajaring va Aziza bilan OK bosing. Mavjudlik yozuvi va boolean yozuvini tekshiring.",
      "hint": "Faqat avvalgi e’lon qatorini almashtiring. false qo‘shtirnoqsiz bo‘lsin. typeof mavjud qatori o‘zgarmaydi. Bo‘sh sahifani F5 bilan yangilagach, faqat o‘zgargan qatorni emas, barcha kodni qayta bajaring.",
      "code": "const mavjud = false;",
      "result": "Qiymat false bo‘ladi. Uning turi hamon boolean bo‘lib qoladi."
    },
    "checks": [
      "\"10\" bilan 10 ning turi nimasi bilan farq qiladi?",
      "false qiymatining turi ham boolean ekanini tekshirdingizmi?",
      "Manzil hali berilmasa, uning qiymati va turi qanday chiqadi?",
      "typeof null natijasini ko‘rib, uni bo‘sh qiymat sifatida tushuntira olasizmi?"
    ],
    "mistake": {
      "text": "false so‘zini qo‘shtirnoqqa olish uning turini o‘zgartiradi. \"false\" — matn. false — mantiqiy qiymat. mavjud uchun mantiqiy qiymat kerak. Sinovda ombor soni o‘zgarmaydi: mavjudlikni ombordan avtomatik aniqlashni keyin qo‘shamiz. Kodni qayta boshlashda const nomi takrorlangani haqida qizil xabar chiqsa, F5 bosing. Keyin avvalgi dars qatorlarini ham qo‘shib, barcha kodni qayta bajaring.",
      "wrong": "const mavjud = \"false\";",
      "right": "const mavjud = false;"
    },
    "workspaceSteps": [
      {
        "action": "Brauzerda Ctrl+T bosing. Manzil maydoniga about:blank yozib Enter bosing.",
        "screen": "Dars avvalgi sahifada qoladi. Yangi sahifada oq, bo‘sh joy ko‘rinadi. Buyruqlarni shu yangi sahifaning konsolida bajaramiz."
      },
      {
        "action": "Chrome yoki Edge’da Ctrl+Shift+J, Firefox’da Ctrl+Shift+K bosing. > yoki » belgisi yonini bosing.",
        "screen": "Console oynasi va yozish joyi ko‘rinadi. Bu 01-darsda ishlatgan konsolimiz. Buyruq shu joyga yoziladi, natija ham shu oynada chiqadi."
      },
      {
        "action": "Bir nechta qatorni terishda har qator oxirida Shift+Enter bosing, oxirida Enter bosing. Yoki barcha qatorni belgilang, Ctrl+C, konsolda Ctrl+V, so‘ng Enter bosing.",
        "screen": "Shift+Enter yangi qator ochadi. Oxirgi Enter barcha qatorni bajaradi. Natijalar yuqoridan pastga ko‘rinadi. Nusxalash ogohlantirish bilan to‘xtatilsa, kodni qo‘lda tering."
      }
    ],
    "consoleNote": "console.log() bilan chiqarilgan yozuvdan keyin konsol undefined ko‘rsatishi mumkin. Bu qo‘shimcha yozuv xato emas. Qizil xabar chiqsa, ↑ tugmasi bilan oxirgi buyruqni qaytaring, xatosini tuzating va Enter bosing.",
    "repeatNote": "const bor kodni qayta boshidan bajarishdan oldin bo‘sh sahifani tanlab F5 bosing. Oq sahifa qayta ochiladi. Console yopilib qolsa, yuqoridagi tugmalar bilan oching. Endi avvalgi nomlar o‘chgan bo‘ladi va kodni yana bajarish mumkin. Faqat Ctrl+L bilan konsolni tozalash bu nomlarni o‘chirmaydi. Kichik misoldan loyiha kodiga o‘tishda ham F5 bosing.",
    "exampleExplanation": ""
  }
};
