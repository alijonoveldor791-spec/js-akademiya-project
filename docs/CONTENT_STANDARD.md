# Dars ma’lumotlari standarti

UI `src/data/curriculum.js` dan `lessons`, `weeks`, `exercises` oladi. 47 asosiy darsning IDlari va bazaviy mazmuni `lessons.json` ichida qolgan. `lesson-08` mavjud emas; oldingi progress buzilmasligi uchun ID’lar saqlanadi. Yangilangan ma’lumot qatlami UI komponentlaridan tashqarida saqlanadi.

Birlashtirilgan dars maydonlari:

```js
{
  schemaVersion: 2,
  id: 'lesson-01', number: 1, week: 1,
  title: '...', durationMinutes: 90,
  intro: 'Hayotiy vaziyat', objectives: ['...'],
  concept: '...', explain: '...', principle: '...',
  guide: ['Sarlavha', 'Nazariya', 'Algoritm izohi', 'Kod', 'Natija'],
  code: 'console.log("Salom");',
  lineExplanations: [{line:1, code:'...', explanation:'...'}],
  practices: [{level:'Oson',task:'...'}, {level:'O‘rta',task:'...'}, {level:'Murakkab',task:'...'}],
  bug: {code:'...', hint:'...'},
  quiz: [{id:'q1',type:'Sintaksis',question:'...',options:['A','B','C'],answer:0,explanation:'...'}],
  exerciseIds: ['Begin1'], homework: ['Begin1'],
  webUse: 'Haqiqiy vebdagi qo‘llanish',
  video: {title:'',type:'file',src:'',poster:'',duration:null,subtitles:[],transcript:''}
}
```

`profiles.js` vaziyat, qoida, natija, xato va amaliyotni; `guides.js` kengroq nazariyani; `annotations.js` namuna qatorlari izohini; `quizzes/knowledge.js` mavzuga xos savollarni saqlaydi. Qo‘shimcha dars shu ma’lumotlar va `weeks.json` mundarijasiga qo‘shiladi. LessonViewer, Quiz yoki ExerciseCard ichiga yangi dars uchun maxsus kod yozilmaydi. IDni keyin o‘zgartirmang: progress unga bog‘langan.

Masala: `id`, `lessonId`, `statement`, `inputs`, `formula`, `starter`, `solution`, `tests`, `steps`. Har testda `args` va mustaqil hisoblangan `expected` bo‘ladi. `solve` natijani return orqali qaytaradi. `inputs` nom, butunlik va chegaralarni belgilaydi. `exercises.json` ga yangi masala qo‘shish komponentlarni o‘zgartirishni talab qilmaydi.

`scripts/create-exercises.mjs` mashqlar bankini qayta yaratadi. Hozir curriculum’da 62 mashq bor. Qo‘lda qo‘shilgan kontent bo‘lsa bu skriptni o‘ylamasdan qayta bajarmang: yangi masalalarni avval generatorga ham kiriting.

## Magazin loyihasini saqlash tartibi

- 01–02 darslar brauzerning Console oynasida qoladi.
- 03-darsdan oxirgi darsgacha bitta `magazin` loyiha papkasi ishlatiladi. Har dars boshida “magazin papkasini VS Code’da oching” ko‘rsatmasi bo‘ladi.
- 03-darsdagi “Loyiha uchun papka ochamiz” bo‘limi foydalanuvchi taqdim qilgan matn asosida yoziladi. VS Code o‘rnatilmagan bo‘lsa, `/learn/setup-02` dagi 0-modul o‘rnatish darsiga havola beriladi.
- Mavjud fayllar har darsda qayta yaratilmaydi. Oldingi toza kod o‘sha fayllarda davom ettiriladi; olib tashlanadigan va almashtiriladigan qatorlar sababi bilan tushuntiriladi.
- Yangi fayl yoki `css`, `js`, `data` kabi ichki papka faqat kerak bo‘lgan darsda yaratiladi. Uni qaysi papka ichida, VS Code’dagi qaysi tugma bilan va nima uchun yaratish aytiladi. Hali o‘tilmagan sintaksis kiritilmaydi.
- Har dars oxirida o‘sha bosqichdagi haqiqiy papka tuzilishi ko‘rsatiladi. Hali kerak bo‘lmagan papkalar oldindan ochilmaydi.
- Uy vazifalari `magazin` ichidagi alohida `homework` papkasida bajariladi. Uy vazifasi asosiy loyiha fayllarini o‘zgartirmaydi. Yangi mashq fayli kerak bo‘lsa, uni yaratish ham tushuntiriladi.
- VS Code’dagi fayllar asosiy saqlanadigan kod hisoblanadi. Console yoki Chrome Snippets undan kodni sinash uchun ishlatilsa, ko‘chirish va bajarish tartibi aniq yoziladi; har dars uchun alohida yangi loyiha papkasi yaratilmaydi.
- Bu tartib keyin yoziladigan darslarga ham tatbiq etiladi. Dars IDlari, nazariya, test savollari va progress qoidalari o‘zgartirilmaydi.

## Xizmatlar chegarasi

- `lib/storage.js`: mahalliy saqlash, import normalizatsiyasi va eksport.
- `services/progressService.js`: boshlash, tugatish talablari va o‘zlashtirish.
- `services/exerciseChecker.js`: natija va kirish sohasi tekshiruvlari.
- `components/codeRunner.js`: bajarish transporti, to‘xtatish va xavfsiz DOM chizish.
- `services/workerRuntime.js`: faqat Worker’da ishlaydigan muhit.

Backend qo‘shishda storage adapteri asinxron APIga almashtiriladi va UI saqlash chaqiruvlari await/navbat bilan moslashtiriladi. Hozir server, akkaunt va baza yaratilmagan. Client progress mustaqil o‘qish uchun, buzib bo‘lmaydigan attestatsiya tizimi emas.
