# JavaScript Akademiya

O‘zbekcha mustaqil ta’lim platformasi: **6 tayyorgarlik darsi + 47 asosiy dars**, 62 algoritmik masala va 293 mavjud mini-test savoli. Vite va oddiy JavaScript bilan yozilgan.

## VS CodeвЂ™da ishga tushirish

1. [Node.js LTS](https://nodejs.org/en/download/) va [VS Code](https://code.visualstudio.com/docs/setup/windows) oвЂrnating.
2. File в†’ Open Folder bilan loyiha papkasini oching.
3. Terminal в†’ New Terminal oching, `node -v` va `npm -v` bilan tekshiring.

```bash
npm install
npm run dev
```

Manzil: **http://127.0.0.1:54149/**. Port band boвЂlsa Vite avtomatik keyingi boвЂsh portni tanlaydi; aniq manzil terminalda koвЂrsatiladi. Boshqa port uchun, masalan, `npm run dev -- --port 8080` ishlating.

PowerShell `npm.ps1` ni bloklasa `npm.cmd install`, `npm.cmd run dev` ishlating yoki Command Prompt terminalini tanlang. Platformaning 0-moduli oвЂrnatishlarni bosqichma-bosqich tushuntiradi. Brauzer oвЂrnatishni oвЂzi aniqlay olmaydi: oвЂquvchi haqiqiy terminal natijalarini kiritib tasdiqlaydi.

## OвЂrganish oqimi

- Har dars: hayotiy vaziyat, maqsadlar, nazariya, qatorlar izohi, natijali misol, kod laboratoriyasi, uch darajali amaliyot, xatolar laboratoriyasi va 5 savol.
- Masalalar: formula, kirish sohasi, bosqichli yordam, mustaqil kod va avtomatik sinovlar. Yechim birinchi tekshirish urinishidan keyin ochiladi.
- Yakunlash: uch amaliy vazifani tasdiqlash, testdan kamida 4/5 olish, biriktirilgan masalalarni yechish. Amaliy veb-vazifalar oвЂzini tekshirish orqali tasdiqlanadi, toвЂliq veb-loyiha avtomatik baholanmaydi.
- 0.3-darsda Node.js/npm tasdiqlanmasdan keyingi darslarni tugatilgan deb belgilab boвЂlmaydi; darslarni koвЂrish ochiq.
- Qaydlar, kod/masala qoralamalari, urinishlar, test tarixi, mavzu rivoji, oxirgi dars, boвЂlim va sahifa joyi saqlanadi. Kun/tun rejimi, qidiruv, oldingi/keyingi navigatsiya va mobil koвЂrinish mavjud.

O‘quvchi progressining asosiy nusxasi serverda `.local/progress/` ichida, foydalanuvchi hisobiga alohida JSON faylda saqlanadi. Brauzer `localStorage` keshini, eski v1 formati va eksport/import zaxira nusxasini davom ettiradi. Birinchi login’da mehmon progressi hisob bilan birlashtiriladi; keyingi qurilmalarda server nusxasi yuklanadi. Mehmon holati esa protokol, host va port bo‘yicha ajratiladi.

## Kod laboratoriyasi

Kod faqat tugma bosilganda ishga tushadi. Muharrir sintaksisni ranglaydi; nusxalash, tiklash va toвЂxtatish bor.

Kod asosiy sahifada bajarilmaydi: `sandbox="allow-scripts"` iframe ichidagi alohida WorkerвЂ™da ishlaydi. Oddiy kod uchun **15 soniya**, masala tekshiruvi uchun **2,5 soniya** chegara bor. Cheksiz sikl ham ishchi muhit olib tashlanganda tugaydi. Konsol va chiziladigan DOM hajmi cheklangan.

OвЂquv DOM adapteri oddiy elementlar, textContent, asosiy style/classList, sodda querySelector, append/remove, click/input/change/submit va delegatsiyani qoвЂllaydi. Natija ruxsat etilgan teg/atributlardan chiziladi. ToвЂliq CSS selektorlari, layout APIlari, murakkab HTML va ES modul importlari qoвЂllanmaydi. alert/prompt/confirm soddalashtirilgan. Haqiqiy brauzer tajribalarini 0-moduldagi uch faylli loyihada bajaring.

Tarmoq faqat `https://jsonplaceholder.typicode.com` oвЂquv APIвЂ™iga ochiq; boshqa manzillar va asosiy ilova originвЂ™i CSP orqali bloklanadi. localStorage adapteri darsga ajratilgan. Bu mahalliy taвЂ™lim muhiti, serverda ishonchsiz kodni bajaruvchi ishlab chiqarish judge tizimi emas.

## Yakuniy loyiha

**http://127.0.0.1:54149/projects/mini-test/index.html** вЂ” ishlaydigan mustaqil mini-test. Savollar banki, saqlanadigan javoblar, oldingi/keyingi, FisherвЂ“Yates aralashtirish, muddat boвЂyicha taymer, bir martalik yakunlash va izohli natijalar bor.

Manba: `public/projects/mini-test/`. MaвЂ™lumotlar, hisoblash va interfeys alohida fayllarda. OвЂquvchi avval oвЂzi ishlab, keyin namuna bilan solishtiradi.

## Tekshiruv va build

```bash
npm run test:unit
npm test
npm run build
npm run preview
```

Playwright mahalliy Chrome mavjud boвЂlsa undan foydalanadi. Boshqa kompyuterda bir marta `npx playwright install chromium` bajaring. Testlar alohida brauzer profilida ishlaydi. `npm run build` в†’ `dist/`. Statik hosting: build command `npm run build`, publish directory `dist`. GitHubga avtomatik push yoki deploy bajarilmaydi.

## Tuzilma

```text
src/
  main.js                  navigatsiya va ulash
  components/              LessonViewer, CodeEditor, Quiz, ExerciseCard,
                           ProgressTracker, codeRunner, video
  data/
    lessons.json           saqlangan 47 asosiy dars, video sozlamalari
    weeks.json             hafta va barqaror IDlar
    curriculum.js          umumiy standart va birlashtirish
    lessons/               setup, profiles, guides, annotations
    quizzes/knowledge.js   mavzuga xos savollar
    exercises/exercises.json 62 masala va testlar
  services/                progress, checker, worker runtime
  lib/                     navigatsiya va storage adapteri
  styles/main.css
public/projects/mini-test/  mustaqil yakuniy loyiha
tests/                     unit va brauzer sinovlari
docs/                      kontent standarti, manbalar, video
```

[Kontent standarti](docs/CONTENT_STANDARD.md), [manbalar va talqinlar](docs/SOURCES.md), [video qoвЂshish](docs/VIDEO_QOSHISH.md), [keyingi ishlar](docs/ROADMAP.md).

## Video darslar

`/teacher` sahifasi faqat admin roliga ochiq. Ustoz hisobi faqat `.env` dagi `ADMIN_LOGIN`, `ADMIN_PASSWORD` va `ADMIN_NAME` bilan belgilanadi; parol xeshi alohida faylda saqlanmaydi. Sessiya imzolangan HttpOnly cookie bilan boshqariladi.

Kabinetda har bir darsga MP4, WebM yoki OGG video yuklash/almashtirish mumkin (1 GB gacha). Videolar `.local/videos/` ichida saqlanadi va shu serverga ulangan barcha oвЂquvchilarning **Video dars** tabida koвЂrinadi. Bu papkani va oвЂqituvchi hisobini server koвЂchirilganda saqlang. `.local/` Git va sayt fayllaridan ajratilgan.

**Dars** va **Amaliyot va uy vazifasi** boвЂlimlaridagi PDF, HTML va Word (.docx) tugmalari endi bir xil **toвЂliq toвЂplamni** yuklaydi: nazariya, kod va xatolar laboratoriyasi, barcha amaliy topshiriqlar, algoritmik mashqlarning formulalari, koвЂrsatmalari va sinovlari, uy vazifasi hamda konspekt. Saytdagi ranglar, kartochkalar, kod ranglanishi va diagrammalar saqlanadi. HTML uslublar va rasmlar bilan birga oflayn ochiladi. Laboratoriyalar statik koвЂrsatmalar va boshlangвЂich holati bilan eksport qilinadi; ularni bajarish uchun platforma yoki kod muharriri kerak. PDF va Word serverdagi Chromium orqali tayyorlanadi. Word dizaynni saqlaydigan sahifa rasmlaridan tuziladi, shu sabab undagi matn oddiy Word matni sifatida tahrirlanmaydi.

### O‘quvchi hisobi va kirish

O‘quvchi Google akkaunti bilan ro‘yxatdan o‘tadi, keyin parol o‘rnatadi. Keyingi safar barcha foydalanuvchilar `/auth` dagi yagona login yoki email va parol formasidan foydalanadi; Google orqali tezkor kirish ham mavjud. Parolni unutganda Google qayta tasdiqlashi bilan yangilanadi. Admin shu formaga `.env` dagi `ADMIN_LOGIN` va `ADMIN_PASSWORD` ni kiritadi. Admin kabineti `/teacher` manzilida.

Loyihada tashqi baza yo‘q: profillar `.local/student-accounts.json`, sessiyalar token xeshi bilan `.local/sessions.json`, progress `.local/progress/` ichida saqlanadi. `.local/` papkasini zaxiralang va web serverdan tashqarida saqlang. Sessiya cookie HttpOnly, SameSite=Lax va imzolangan; productionda Secure atributi qo‘shiladi. Server qayta ishga tushganda sessiyalar tiklanadi, logout ularni o‘chiradi. Admin API faqat admin roliga ochiq.

`.env.example` dan `.env` yarating. `GOOGLE_CLIENT_ID`, `ADMIN_LOGIN`, `ADMIN_PASSWORD`, `ADMIN_NAME`, `SESSION_SECRET` qiymatlarini kiriting. AI funksiyasi uchun `GEMINI_API_KEY` va ixtiyoriy `GEMINI_MODEL` ni belgilang. Kuchli admin paroli va kamida 32 bayt tasodifiy sessiya kalitini ishlating. `NODE_ENV=production` bo‘lganda admin login/parol/ism va sessiya kaliti talab qilinadi. `.env` Git’dan chetda qoladi.

Google Cloud Console -> Google Auth Platform -> Clients -> `.env` dagi `GOOGLE_CLIENT_ID` bilan bir xil Web application client. **Authorized JavaScript origins** ga `http://127.0.0.1:54149`, `http://localhost:54149` va production HTTPS originini kiriting. `origin_mismatch` chiqsa, brauzer manzilidagi origin (scheme + host + port) shu ro‘yxatda aynan borligini tekshiring; masalan, `127.0.0.1` bilan `localhost` Google uchun alohida origin. Dev server 54149 porti band bo‘lsa avtomatik boshqa portga o‘tmaydi. Ushbu Google Identity Services JavaScript credential oqimida **Authorized redirect URI kerak emas**. Server ID tokenni `google-auth-library` bilan tekshiradi, `email_verified` va bir martalik nonce ni talab qiladi. Client ID ni `.env` dagi `GOOGLE_CLIENT_ID` ga yozing va serverni qayta ishga tushiring. Google client sozlash manbasi: https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid

### Server bilan ishga tushirish

```bash
npm run build
npm start
```

Standart server porti `3000`; `PORT` orqali oвЂzgartiriladi. `npm run dev` va `npm run preview` ham oвЂqituvchi APIвЂ™sini ulaydi. PDF uchun mavjud Windows Chrome/Edge ishlatiladi. Boshqa serverda `npx playwright install chromium` ni bajaring yoki `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` ga brauzer fayli yoвЂlini bering. Saqlash joyini `ACADEMY_DATA_DIR` orqali oвЂzgartirish mumkin.

Test bankini dars mazmunidan yaratish uchun `GEMINI_API_KEY` ni `.env` ga qo‘ying va `npm run tests:generate` ni bajaring. Bitta darsni yaratishda `npm run tests:generate -- lesson-01` deb ko‘rsating. Yangi savollar avval `draft` bo‘ladi; admin `/teacher` panelida ko‘rib tasdiqlaydi. AI tahlil endpointi faqat foydalanuvchining o‘z urinishini qabul qiladi va natijani keshlaydi.

Curriculum’da `lesson-07` dan keyin `lesson-09` keladi; `lesson-08` mavjud emas. Saqlangan progress va urinishlarning ID’lari buzilmasligi uchun mavjud ID’lar o‘zgartirilmaydi. Agar dars qo‘shilsa, yangi ma’lumot `lesson-08` uchun alohida migratsiya va barcha bog‘langan kontent bilan yaratilishi kerak.

### Gemini: tahlil va o‘zlashtirish

`/review/:lessonId` sahifasida server tekshirgan test natijasi, mavzular diagrammasi, qayta tushuntirish va mustaqil tekshirilgan mashqlar mavjud. Mashqlar rasmiy dars bahosini o‘zgartirmaydi. O‘rnatish, API, saqlash tuzilmasi va qilingan taxminlar: [Gemini yo‘riqnomasi](docs/GEMINI_MASTERY.md).
