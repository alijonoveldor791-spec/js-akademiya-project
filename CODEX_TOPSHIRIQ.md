# Codex uchun topshiriq: darslarni "Elektron magazin" loyihasi bilan bog‘lash

## Maqsad
JavaScript Akademiya darslari bir-birini to‘ldirsin. Har bir dars bitta elektron magazinga yangi qism qo‘shsin. Oxirgi darsda o‘quvchida tayyor, ishlaydigan loyiha bo‘lsin.

## Umumiy qoidalar
1. Ishni `feature/magazin` branchida bajar. `main` ga to‘g‘ridan-to‘g‘ri push qilma.
2. Dars uslubi `lesson-10` (`src/data/lessons/conditionals.js`) kabi bo‘lsin: o‘zbekcha sodda til, hayotiy hikoya, qadam-baqadam kod, o‘ylantiruvchi savol.
3. Faqat shu darsgacha o‘tilgan sintaksisni ishlat. Yangi narsa kerak bo‘lsa, avval shu darsda tushuntir.
4. Har bir dars tuzilishi:
   - "O‘tgan darsda magazinimizda nima qildik"
   - "Bugungi muammo" (magazin uchun nima yetishmayapti)
   - yangi mavzu nazariyasi va kichik misollar
   - "Magazinga qo‘shamiz": qadamlar va loyihaning shu paytgacha bo‘lgan to‘liq kodi
   - 3 ta amaliy topshiriq, 2 ta uy vazifasi, 5 ta mazmunli test
   - "Keyingi darsda nima qo‘shamiz"
5. Mavjud dars ID’larini o‘zgartirma. `lesson-08` yo‘q, uni qo‘shma.
6. Har bir qadam kodini `public/projects/magazin/steps/lesson-XX.js` da saqla. Har biri alohida ishga tushsin va oldingi qadam imkoniyatlarini buzmasin.
7. `annotations.js` dagi izohlar soni dars kodidagi qatorlar soniga teng bo‘lsin.
8. Sayt ichidagi kod laboratoriyasi ES modul importlarini va to‘liq DOM’ni qo‘llamaydi (README’ga qara). Bunday qadamlarni VS Code’da bajariladigan qilib yoz.
9. Mahsulotlar ma’lumoti loyiha ichida tursin. Laboratoriya faqat `jsonplaceholder.typicode.com` ga ulana oladi.

## Darslar bo‘yicha magazin rejasi

| Dars | Magazinga qo‘shiladigan qism |
|---|---|
| 01 | Magazin nomi va salomlashuv |
| 02 | Xaridor ismini so‘rash |
| 03 | Mahsulot nomi, narxi, soni |
| 04 | Mahsulot haqida turli ma’lumot turlari (mavjud/mavjud emas) |
| 05 | Savat summasi |
| 06 | Xaridor kiritgan miqdorni songa aylantirish |
| 07 | Narxni yaxlitlash, tasodifiy buyurtma raqami |
| 09 | Omborda borligi va puli yetishini tekshirish |
| 10 | Chegirma va yetkazib berish shartlari |
| 11 | "Bor" / "Tugagan" yorlig‘i (ternary) |
| 12 | Kategoriya menyusi (switch) |
| 13 | Mahsulot raqamlarini chiqarish (for) |
| 14 | Savat jami summasini sikl bilan hisoblash |
| 15 | Miqdor to‘g‘ri kiritilmaguncha qayta so‘rash |
| 16 | Qidiruvni topilganda to‘xtatish |
| 17 | `jamiHisobla`, `chegirmaHisobla` funksiyalari |
| 18 | Arrow funksiyalar, savat o‘zgaruvchilari doirasi |
| 19 | Mahsulot nomlari massivi |
| 20 | Katalogni va savatni sikl bilan chiqarish |
| 21 | Filtrlash, qidirish, jami summa |
| 22 | Nom bo‘yicha qidiruv |
| 23 | Mahsulot obyekti |
| 24 | Katalog: obyektlar massivi va JSON |
| 25 | Magazin HTML sahifasi |
| 26 | Elementlarni `querySelector` bilan topib to‘ldirish |
| 27 | "Savatga qo‘shish" tugmasi |
| 28 | `classList` bilan tanlangan va tugagan mahsulot ko‘rinishi |
| 29 | Buyurtma formasi va tekshiruv |
| 30 | Mahsulot kartochkalarini `createElement` bilan yaratish |
| 31 | Savatdan o‘chirish (event delegation) |
| 32 | Savatni `localStorage` da saqlash |
| 33 | Destructuring va spread bilan savatni yangilash |
| 34 | Buzilgan saqlangan ma’lumotni `try/catch` bilan ushlash |
| 35 | "Savatga qo‘shildi" xabari va aksiya taymeri |
| 36 | Kodni modullarga ajratish |
| 37 | Buyurtma yuborishni Promise bilan taqlid qilish |
| 38 | `fetch` bilan so‘rov yuborish |
| 39 | API javobidan kartochkalar |
| 40 | Yuklanmoqda, bo‘sh va xato holatlari |
| 41 | Fayl va papkalar tuzilishi |
| 42 | Yakuniy mahsulotlar bazasi |
| 43 | Katalog va savat sahifalarini to‘liq chiqarish |
| 44 | Chek: jami, chegirma, yetkazish |
| 45 | Buyurtmani tasdiqlash muddati |
| 46 | Saralash va sahifalash |
| 47 | Hisob-kitob funksiyalari uchun testlar |
| 48 | GitHub va Netlify’ga joylash, yakuniy himoya |

42–46-darslar hozir "mini test" loyihasiga bag‘ishlangan. Ularning nomi, kodi, testlari va mashqlarini magazinga moslab qayta yoz.

## Bosqichlar
Har bosqichdan keyin to‘xta, o‘zgarishlarni ko‘rsat va tasdiqlashimni kut.
1. `lesson11.patch` bo‘lsa, `git apply` qil. 11-darsni magazin mavzusiga o‘tkaz.
2. 01–10-darslar: mavjud mazmunni o‘chirma, faqat "Magazinga qo‘shamiz" bo‘limini qo‘sh.
3. 12–16
4. 17–24
5. 25–32
6. 33–40
7. 41–48

## Har bosqich tekshiruvi
- `npm run test:unit` va `npm run build` muvaffaqiyatli o‘tsin.
- Testlar eski mazmunni kutsa, ularni yangi mazmunga mosla. Testni o‘chirib tashlama.
- Har bir `steps/lesson-XX.js` ni va topshiriq yechimlarini ishga tushirib tekshir.
- Saytni brauzerda ochib, yangi darslar ko‘rinishini tekshir.
- Commit: `feat(lessons): magazin XX-YY darslari`
