export const magazinStage03 = {
  'lesson-03': {
    topic: 'Do‘kon kodini faylda saqlaymiz',
    situation: 'Noutbuk sotuvchisi xaridor ismini, mahsulot nomini, narxini va miqdorini saqlab qo‘ymoqchi. Konsolga har safar boshidan yozmaslik uchun kodni do‘kon papkasidagi faylda saqlaymiz.',
    current: '01-darsda do‘kon nomi va salomlashuvni chiqardik. 02-darsda xaridordan ism so‘radik. Bugun shu kodni faylga joylab, mahsulot ma’lumotlarini qo‘shamiz.',
    concept: 'Fayl — kompyuterda saqlanadigan hujjat. Papka fayllarni bir joyda saqlaydi. index.html — brauzer ochadigan sahifa; script.js — JavaScript buyruqlari yoziladigan fayl. Sahifaga script.js ulangan bo‘lsa, brauzer uni ishga tushiradi.',
    example: '<script src="./script.js"></script>',
    exampleResult: 'Brauzer sahifani ochadi va unga ulangan JavaScript kodini bajaradi.',
    exampleExplanation: 'Bu bitta HTML qatori. Uni index.html faylida saqlaymiz. JavaScript buyruqlari esa script.js faylida bo‘ladi.',
    preparation: 'VS Code o‘rnatilmagan bo‘lsa, 0-moduldagi VS Code o‘rnatish darsiga o‘ting. O‘rnatib bo‘lgach, yana shu darsga qayting.',
    cleanup: '02-darsdagi console.log(prompt(...)) qatori ismni faqat chiqarardi. Uni olib tashlaymiz va o‘rniga ismni xaridorIsmi nomida saqlaymiz. Do‘kon nomi va salomlashuv qatorlari qoladi.',
    guidedSteps: [
      { title: 'Ismni saqlab qoling', code: 'const xaridorIsmi = prompt("Xaridor ismini kiriting (masalan, Aziza):");\nconsole.log(xaridorIsmi);', why: 'script.js ichida eski console.log(prompt(...)) qatorini o‘chiring va shu ikki qatorni uning o‘rniga yozing. Birinchi qator ismni so‘rab saqlaydi. Ikkinchi qator saqlangan ismni ko‘rsatadi. Koddagi eski ism so‘rash qatorini qoldirmang.', result: 'Aziza yozib OK bossangiz, Aziza chiqadi.' },
      { title: 'Mahsulot va miqdorni saqlang', code: 'const mahsulotNomi = "Noutbuk";\nconst narx = 4500000.5;\nconst miqdor = 2;', why: 'Ism qatorlaridan keyin qo‘shing. Mahsulot matn bo‘lgani uchun qo‘shtirnoqda. Narx va miqdor son bo‘lgani uchun qo‘shtirnoqsiz yoziladi.', result: 'Mahsulot Noutbuk, narx 4500000.5, miqdor 2 bo‘lib saqlanadi.' },
      { title: 'Saqlangan qiymatlarni chiqarib ko‘ring', code: 'console.log(mahsulotNomi);\nconsole.log(narx);\nconsole.log(miqdor);', why: 'Mahsulot ma’lumotlari qatorlaridan keyin qo‘shing. Nomlarni qo‘shtirnoqsiz yozing, chunki qiymatlarni ko‘rsatmoqchimiz. Barcha qatorlarni script.js ga yozib bo‘lgach Ctrl+S bosing. Brauzerdagi sahifaga qayting va F5 bosing; natijalar Console oynasida chiqadi.', result: 'Noutbuk\n4500000.5\n2' }
    ],
    practice: { task: 'script.js ichidan mahsulotNomi yozilgan qatorni toping. Faqat Noutbuk so‘zini Telefon bilan almashtiring. Faylni saqlab, sahifani yangilang. Oxirida nima chiqishini oldindan ayting.', hint: 'Qatorni o‘chirmang va yangi mahsulotNomi qatori qo‘shmang. Mavjud qator ichidagi qo‘shtirnoqlar orasidagi so‘zni almashtiring.', code: 'const mahsulotNomi = "Telefon";', result: 'Mahsulot qatorida Telefon chiqadi. Narx va miqdor o‘zgarmaydi.' },
    checks: ['index.html ichida script.js ulanganmi?', 'Mahsulot, narx va miqdor bir martadan yozilganmi?', 'Mahsulot nomi qo‘shtirnoqda, narx va miqdor qo‘shtirnoqsizmi?'],
    mistake: { text: 'JavaScript kodini index.html o‘rniga yozmang. HTML fayl sahifani ochadi; script.js ichida JavaScript buyruqlari turadi. Fayllar bir papkada bo‘lishi kerak, aks holda sahifa script.js ni topmaydi.', wrong: 'const mahsulotNomi = Noutbuk;', right: 'const mahsulotNomi = "Noutbuk";' },
    task: 'script.js dagi miqdorni 3 qiling. Narxga tegmang. Saqlang va brauzerda yangilang. Oxirgi uchta chiqishni tekshiring.',
    hint: 'Faqat const miqdor = 2; qatorini const miqdor = 3; qilib o‘zgartiring.',
    taskExpected: 'Oxirgi chiqishlar: Noutbuk, 4500000.5, 3.',
    next: '04-darsda matn, son, rost-yolg‘on va bo‘sh qiymatlarning turini ajratamiz.',
    expectedIntro: 'Ism oynasiga Aziza yozib OK bosing. Keyingi qatorlarda quyidagilar chiqadi:',
    expected: ['Baraka elektronika do‘koni', 'Salom! Elektronika do‘konimizga xush kelibsiz!', 'Aziza', 'Noutbuk', '4500000.5', '2'],
    changedLines: [3, 4, 5, 6, 7, 8, 9, 10]
  }
};
