# JavaScript Akademiya

OвЂzbekcha mustaqil taвЂ™lim platformasi: **6 tayyorgarlik darsi + 48 asosiy dars**, 45 algoritmik masala va 270 mini-test savoli. Vite va oddiy JavaScript bilan yozilgan.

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

OвЂquvchi progressi localStorageвЂ™da saqlanadi. Eski v1 format oвЂqiladi; eksport/import zaxira nusxa yaratadi. Xotira **protokol+host+port** boвЂyicha ajratiladi: localhost va 127.0.0.1 yoki boshqa port bir xil xotira emas. Manzilni almashtirishdan avval eksport qiling. OвЂqituvchi sessiyasi va yuklangan videolar serverda saqlanadi; oвЂquvchi progressi qurilmalararo sinxronlanmaydi.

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
    lessons.json           saqlangan 48 dars, video sozlamalari
    weeks.json             hafta va barqaror IDlar
    curriculum.js          umumiy standart va birlashtirish
    lessons/               setup, profiles, guides, annotations
    quizzes/knowledge.js   mavzuga xos savollar
    exercises/exercises.json 45 masala va testlar
  services/                progress, checker, worker runtime
  lib/                     navigatsiya va storage adapteri
  styles/main.css
public/projects/mini-test/  mustaqil yakuniy loyiha
tests/                     unit va brauzer sinovlari
docs/                      kontent standarti, manbalar, video
```

[Kontent standarti](docs/CONTENT_STANDARD.md), [manbalar va talqinlar](docs/SOURCES.md), [video qoвЂshish](docs/VIDEO_QOSHISH.md), [keyingi ishlar](docs/ROADMAP.md).

## Video darslar

Profil menyusidagi **OвЂqituvchi sifatida kirish** yoki `/teacher` sahifasi orqali oвЂqituvchi kabineti ochiladi. Hisobning parol xeshi `.local/teacher-account.json` faylida saqlanadi; parol frontend paketiga kiritilmaydi. Sessiya HttpOnly cookie bilan boshqariladi.

Kabinetda har bir darsga MP4, WebM yoki OGG video yuklash/almashtirish mumkin (1 GB gacha). Videolar `.local/videos/` ichida saqlanadi va shu serverga ulangan barcha oвЂquvchilarning **Video dars** tabida koвЂrinadi. Bu papkani va oвЂqituvchi hisobini server koвЂchirilganda saqlang. `.local/` Git va sayt fayllaridan ajratilgan.

**Dars** va **Amaliyot va uy vazifasi** boвЂlimlaridagi PDF, HTML va Word (.docx) tugmalari endi bir xil **toвЂliq toвЂplamni** yuklaydi: nazariya, kod va xatolar laboratoriyasi, barcha amaliy topshiriqlar, algoritmik mashqlarning formulalari, koвЂrsatmalari va sinovlari, uy vazifasi hamda konspekt. Saytdagi ranglar, kartochkalar, kod ranglanishi va diagrammalar saqlanadi. HTML uslublar va rasmlar bilan birga oflayn ochiladi. Laboratoriyalar statik koвЂrsatmalar va boshlangвЂich holati bilan eksport qilinadi; ularni bajarish uchun platforma yoki kod muharriri kerak. PDF va Word serverdagi Chromium orqali tayyorlanadi. Word dizaynni saqlaydigan sahifa rasmlaridan tuziladi, shu sabab undagi matn oddiy Word matni sifatida tahrirlanmaydi.

### Oquvchi hisobi va Google orqali kirish

Oquvchi Google akkaunti orqali kiradi. Birinchi kirishda Google tasdiqlagan email uchun `role: student` profil avtomatik yaratiladi. Keyingi kirishlar ayni emaildagi profilni topadi. Admin `/auth` sahifasidagi **Ustoz kirishi** formasidan `.env` dagi `ADMIN_LOGIN` va `ADMIN_PASSWORD` bilan kiradi. Admin kabineti `/teacher` manzilida.

Loyihada tashqi baza yoq: profillar `.local/student-accounts.json`, sessiyalar `.local/sessions.json` faylida saqlanadi. `.local/` papkasini zaxiralang va web serverdan tashqarida saqlang. Sessiya cookie httpOnly, sameSite va imzolangan; productionda Secure atributi qo‘shiladi. Server qayta ishga tushganda sessiyalar tiklanadi, logout ularni o‘chiradi. Admin API faqat admin roliga ochiq.

`.env.example` dan `.env` yarating. `GOOGLE_CLIENT_ID`, `ADMIN_LOGIN`, `ADMIN_PASSWORD`, `SESSION_SECRET` qiymatlarini toldiring. Kuchli admin paroli va kamida 32 bayt tasodifiy sessiya kalitini ishlating. Hozirgi `.env` faylida faqat `GOOGLE_CLIENT_ID` kaliti bor va uning qiymati bosh. `NODE_ENV=production` bolganda admin login/parol va sessiya kaliti bolmasa serverni ishga tushirishga ruxsat berilmaydi.

Google Cloud Console -> Google Auth Platform -> Clients -> Create client -> Web application. **Authorized JavaScript origins** ga `http://127.0.0.1:54149`, `http://localhost:54149` va production HTTPS originini kiriting. Ushbu Google Identity Services JavaScript credential oqimida **Authorized redirect URI kerak emas**; ishlatiladigan OAuth redirect callback yoq. Server ID tokenni `google-auth-library` bilan tekshiradi, `email_verified` va bir martalik nonce ni talab qiladi. Client ID ni `.env` dagi `GOOGLE_CLIENT_ID` ga yozing va serverni qayta ishga tushiring. Google client sozlash manbasi: https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid

### Server bilan ishga tushirish

```bash
npm run build
npm start
```

Standart server porti `3000`; `PORT` orqali oвЂzgartiriladi. `npm run dev` va `npm run preview` ham oвЂqituvchi APIвЂ™sini ulaydi. PDF uchun mavjud Windows Chrome/Edge ishlatiladi. Boshqa serverda `npx playwright install chromium` ni bajaring yoki `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` ga brauzer fayli yoвЂlini bering. Saqlash joyini `ACADEMY_DATA_DIR` orqali oвЂzgartirish mumkin.

Yangi serverda hisob yaratish/almashtirish uchun `TEACHER_LOGIN`, `TEACHER_PASSWORD` va ixtiyoriy `TEACHER_NAME` muhit oвЂzgaruvchilarini belgilang, soвЂng `npm run teacher:create` ni bajaring. Ushbu buyruq serverdagi oвЂqituvchi hisobini almashtiradi. Parolni repozitoriy yoki frontend fayllariga yozmang.
