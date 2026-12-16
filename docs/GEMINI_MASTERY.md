# Tahlil va o‘zlashtirish

## O‘rnatish

Node.js 22 yoki yangirog‘i va loyiha katalogida:

```sh
npm install
# @google/genai package.json ichida allaqachon bor.
# Alohida qo‘shish zarur bo‘lsa: npm install @google/genai
npm run dev
```

`.env` faylida mavjud Google/login sozlamalariga qo‘shimcha:

```dotenv
GEMINI_API_KEY=AI_Studio_kalitingiz
GEMINI_MODEL=gemini-3.8-flash
AI_RATE_PER_MIN=3
AI_RATE_PER_DAY=12
```

Model nomini AI Studio hisobingizda ishlaydigan modelga moslang. `.env` faylini o‘zgartirgach serverni qayta ishga tushiring. Gemini kaliti faqat serverda o‘qiladi. Brauzerga kalit yuborilmaydi. Production:

```sh
npm run test:unit
npm run build
npm start
```

PowerShell skript siyosati `npm.ps1` ni bloklasa, xuddi shu buyruqlarni `npm.cmd` bilan bajaring. Production porti odatda 3000; dev porti 54149.

## Ishlatish

1. O‘quvchi sifatida tizimga kiring va dars testini topshiring.
2. Natijadagi **AI tahlilni ko‘rish** tugmasini bosing yoki `/review/lesson-01` sahifasini oching. `?attempt=...` berilmasa, server progressidagi oxirgi urinish tanlanadi.
3. Zaif mavzu kartasida **Boshqacha tushuntir** yoki **Tushundim, tekshir** ni tanlang.
4. Mashqdan kamida 80% olinsa mavzu o‘zlashtirilgan hisoblanadi. Aks holda keyingi bosqich tavsiya qilinadi. Uchta muvaffaqiyatsiz bosqichdan keyin ustoz yordami tavsiya qilinadi.
5. Dashboard har darsning zaif mavzusi va holatini ko‘rsatadi. `/teacher` panelida mavzular kesimidagi umumiy statistika bor.

## API va tekshirish

Barcha AI POST endpointlari sessiyadagi o‘quvchiga tegishli. Admin ushbu o‘quvchi endpointlaridan foydalana olmaydi. Faqat admin statistikani oladi.

| Endpoint | Kirish | Natija |
| --- | --- | --- |
| `POST /api/tests/:lessonId/submit` | `deliveryId, answers` | Server hisoblagan va saqlangan urinish |
| `POST /api/ai/review` | `attemptId` | Tahlil, mavzular natijasi va mastery; disk keshi |
| `POST /api/ai/reexplain` | `attemptId, topicId, round` | Boshqa yondashuv, kod va kichik qadamlar |
| `POST /api/ai/practice` | `attemptId, topicIds` | 4–6 savol, variantlar va deliveryId; kalitsiz |
| `POST /api/ai/practice/submit` | `deliveryId, answers` | Server bahosi, mavzu holatlari va tavsiya |
| `GET /api/admin/ai/stats` | Admin sessiyasi | Har dars/mavzu foizi va qiynalgan o‘quvchilar soni |

`answers` — savol ID sini tanlangan variantning noldan boshlanuvchi indeksiga bog‘lovchi obyekt. Frontenddan score yoki correct qabul qilinmaydi. Savollar va variantlar rasmiy test uchun serverda aralashtiriladi.

Gemini chaqiruvlari, jumladan test banki generatori ishlatadigan adapter, faqat `server/ai.mjs` da joylashgan. SDK `ai.interactions.create({model,input,system_instruction,response_format})` orqali ishlatiladi; `response_format` JSON sxemasini oladi. Javob serverda rekursiv sxema va qo‘shimcha biznes qoidalari bilan tekshiriladi. Yaroqsiz JSON uchun faqat bir marta qayta urinish bor. Provayder xatosi, API kaliti va ichki stack frontendga qaytarilmaydi.

Mashq savollarining ikkinchi mustaqil auditiga javob kaliti va izoh berilmaydi. Audit javobi generator javobiga mos bo‘lmasa savol chiqarib tashlanadi. `code-output` savollari `node:vm` ichida 500 ms chegarasi bilan ishlatiladi; konsol natijasi tanlangan to‘g‘ri variantga aynan teng bo‘lishi kerak. Takroriy savol matnlari chiqarib tashlanadi. Yetarli savol qolmasa dastlabki generatsiyadan keyin ko‘pi bilan yana ikki marta generatsiya qilinadi. Tasdiqlangan savollar osondan qiyinga tartiblanadi. Mashq savollari javoblari topshirilguncha yuborilmaydi; keyin xato javoblarning to‘g‘risi qaytariladi.

## Saqlash

`ACADEMY_DATA_DIR` berilmasa hammasi `.local/` ostida:

| Joy | Ma’lumot |
| --- | --- |
| `attempts/<userHash>.json` | Oxirgi 300 rasmiy urinish; byTopic va chosen/correct bilan wrong |
| `reviews/<userHash>/<attemptId>.json` | Urinish bo‘yicha keshlangan tahlil |
| `reexplanations/<userHash>/<attemptId>.json` | Har mavzuning oldingi tushuntirishlari |
| `practice-banks/<userHash>/*.json` | Serverdagi tekshirilgan savollar va javob kalitlari |
| `ai-practice/<userHash>/<attemptId>.json` | Oxirgi 30 mustahkamlash natijasi |
| `ai-rate/<userHash>.json` | Server qayta ishga tushganda ham saqlanadigan limitlar |
| `progress/<userId>.json` | Rasmiy tests va alohida mastery |

Mastery formati: `mastery[lessonId][topicId] = {status, rounds, lastScore, updatedAt}`. Ichki statuslar `mastered`, `review`, `help`; interfeysda **O‘zlashtirildi**, **Takrorlash kerak**, **ustozdan yordam so‘rang** ko‘rsatiladi. Yozuv yo‘q bo‘lsa **Yangi**. Progress PUT serverdagi mastery va rasmiy tests ni saqlab qoladi. Mashq rasmiy tests yoki dars balliga yozmaydi.

## Qilingan taxminlar

- Zaif mavzu — rasmiy urinishda **70% dan past**. Mashqdan o‘zlashtirish — **kamida 80%**. Chegaralar yaxlitlanmagan nisbat bilan tekshiriladi; interfeys foizni yaxlitlaydi.
- Bosqichlar foydalanuvchi + dars + mavzu bo‘yicha sanaladi. Boshqa rasmiy urinish ochish uch bosqich chegarasini yangilamaydi. Bir bosqichning ikki oynasi bo‘lsa, faqat bittasi topshiriladi.
- Qayta tushuntirishlar alohida 1–3 ketma-ket bosqichda saqlanadi. Boshlang‘ich tahlil va oldingi tushuntirishlar keyingi promptga qo‘shiladi.
- Topic bor bo‘lsa saqlanadi. Yetishmasa mavjud savol turi nomi bo‘yicha barqaror topic ID yaratiladi (`src/data/topics.js`). Bu sodda dastlabki guruhlash; yanada aniq pedagogik mavzular kerak bo‘lsa savolga `{topic:{id,name}}` yozish yetarli. Mavjud savollar qayta tartiblansa ID o‘zgarmaydi.
- Tasdiqlangan tashqi test banki yo‘q bo‘lsa, loyihada mavjud dars savollari server test banki sifatida ishlatiladi. Ularning mavjud 3 yoki 4 varianti saqlanadi; yangi AI mashqlarida doim 4 variant bo‘ladi. Setup darslarida mavjud loyihadagidek test yo‘q.
- Limitlar foydalanuvchining **keshlanmagan AI amallari** uchun: suriluvchi 60 soniya va 24 soat. Bir mashq amali ichidagi generatsiya/auditlar bitta amal hisoblanadi; har biri alohida pulli Gemini chaqiruvi bo‘lishi mumkin. Keshni o‘qish va javob topshirish limit sarflamaydi.
- Test/mashq delivery sessiyasi 30 daqiqa davom etadi, xotirada saqlanadi va server qayta ishga tushganda yangidan olinadi. Savollar banki va natijalar diskda qoladi.
- JSON saqlash uchun bitta Node server jarayoni faraz qilindi. Shu jarayon ichida bir o‘quvchining so‘rovlari ketma-ket bajarilib, kesh va progress yozuvlari to‘qnashuvi oldi olinadi. Bir papkaga bir nechta Node jarayoni yozishi uchun alohida fayl qulfi kerak bo‘ladi.
- Admin statistikasida har bir o‘quvchining har darsdagi eng so‘nggi urinishidan foydalaniladi; ko‘p takror topshirgan bitta o‘quvchi statistikani og‘dirib yubormaydi.

## Sinov natijalari

`npm.cmd run test:unit`: 32/32 muvaffaqiyatli. Gemini mock qilingan. Egalik, kesh va bir vaqtdagi so‘rov, yaroqsiz JSON, kalitni yashirish, mustaqil audit, 80% qoidasi, 3 bosqich chegarasi, qayta generatsiya chegarasi, vm va progress himoyasi tekshirildi.

Brauzer smoke sinovi: 375 px va 1280 px kenglikda tahlil → qayta tushuntirish → mashq → topshirish → o‘zlashtirildi oqimi mock API bilan tekshirildi; gorizontal sig‘maslik va JavaScript xatolari kuzatilmadi. `npm.cmd run build` muvaffaqiyatli; Vite katta bundle haqidagi ogohlantirishni chiqaradi.

Haqiqiy Gemini kaliti bilan pulli so‘rov bajarilmadi. Integratsiya SDK adapteri va mock javoblar bilan tekshirildi.

SDK shakli uchun tekshirilgan manba: [Google Gemini API JavaScript qo‘llanmasi](https://ai.google.dev/gemini-api/docs/get-started?lang=node).
