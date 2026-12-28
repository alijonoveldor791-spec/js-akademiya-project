export const magazinStage04 = {
  'lesson-04': {
    topic: 'Ma’lumotlarning turlari',
    situation: 'Do‘kon mahsulot nomi, narxi, ombor holati va hali kiritilmagan manzilni saqlaydi. Ularni bir xil qiymat deb qabul qilmaslik kerak.',
    current: '03-darsda xaridor, mahsulot, narx va miqdorni o‘zgaruvchilarda saqladik. Bugun ular matnmi, sonmi yoki boshqa qiymatmi, tekshiramiz.',
    concept: 'Ma’lumot turi qiymat qanday ko‘rinishda ekanini bildiradi. String — matn, number — son, boolean — true yoki false javobi. null — ataylab bo‘sh qoldirilgan qiymat. undefined — hali qiymat berilmagan nom. typeof qiymat turining nomini ko‘rsatadi.',
    example: 'console.log(typeof "Noutbuk");\nconsole.log(typeof 4500000.5);\nconsole.log(typeof true);',
    exampleResult: 'string\nnumber\nboolean',
    preparation: '03-darsdagi script.js davom etadi. Bugun faqat yangi ma’lumotlar va typeof tekshiruvlarini qo‘shamiz.',
    cleanup: 'Mahsulot, narx va miqdorni qayta e’lon qilmang. Ular avvalgi kodda bor. Yangi qatorlarni mavjud mahsulot ma’lumotlaridan keyin qo‘shamiz.',
    guidedSteps: [
      { title: 'Ombor va bo‘sh qiymatlarni saqlang', code: 'const omborSoni = 10;\nconst mavjud = true;\nconst chegirmaKodi = null;\nlet yetkazishManzili;', why: 'Mahsulot ma’lumotlaridan keyin yozing. true mahsulot borligini bildiradi. null ataylab bo‘sh qiymat. yetkazishManzili ga hali qiymat bermadik.', result: '10\ntrue\nnull\nundefined' },
      { title: 'Qiymat turlarini tekshiring', code: 'console.log(typeof mahsulotNomi);\nconsole.log(typeof narx);\nconsole.log(typeof miqdor);\nconsole.log(typeof mavjud);\nconsole.log(typeof yetkazishManzili);\nconsole.log(typeof chegirmaKodi);', why: 'Yangi ma’lumotlar qatorlaridan keyin qo‘shing. typeof har bir nomning qaysi tur ekanini ko‘rsatadi. null uchun JavaScript tarixan object deb javob beradi; bu o‘ziga xos istisno.', result: 'string\nnumber\nnumber\nboolean\nundefined\nobject' }
    ],
    practice: { task: 'narx qiymatini 4500000.5 matniga aylantirib ko‘ring: faqat qiymat atrofidagi qo‘shtirnoqlarni qo‘shing. typeof narx natijasi qanday bo‘lishini ayting.', hint: 'typeof qatoriga tegmang. Faqat const narx = ...; qatoridagi qiymatni o‘zgartiring.', code: 'const narx = "4500000.5";', result: 'typeof narx natijasi string bo‘ladi. Qo‘shtirnoqni olib tashlasangiz number bo‘ladi.' },
    checks: ['Noutbuk uchun typeof string chiqadimi?', '4500000.5 uchun typeof number chiqadimi?', 'null uchun typeof object chiqishi JavaScript istisnosi ekanini bildingizmi?'],
    mistake: { text: 'Sonni qo‘shtirnoqqa olsangiz, u matn bo‘lib qoladi. null qiymatini esa typeof tekshirganda object deb ko‘rsatish JavaScriptdagi eski istisno.', wrong: 'const narx = "4500000.5";', right: 'const narx = 4500000.5;' },
    task: 'mavjud qiymatini false qiling. Uning turi va qiymatini taxmin qiling, keyin tekshiring.',
    hint: 'false ham boolean turiga kiradi. Qo‘shtirnoq qo‘ymang.',
    taskExpected: 'Qiymat false, typeof mavjud natijasi boolean.',
    next: '05-darsda narxni miqdorga ko‘paytirib savat va qarzni hisoblaymiz.',
    expectedIntro: 'Ismga Aziza deb javob bering. Keyin mahsulot qiymatlari va turlari chiqadi:',
    expected: ['Noutbuk', '4500000.5', '2', '10', 'true', 'null', 'undefined', 'string', 'number', 'number', 'boolean', 'undefined', 'object'],
    changedLines: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]
  }
};
