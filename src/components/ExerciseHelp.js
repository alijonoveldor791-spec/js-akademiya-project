import { highlightJavaScript } from './lessonText.js';

export function renderExerciseHelp() {
 return `<section class="lesson-reading" aria-label="Masalalar oynasidan foydalanish">
 <h3>Avval tanishib olaylik: masalalar oynasidan qanday foydalaniladi?</h3>
 <p>Har bir mavzuning yuqorisida <b>Algoritmik masalalar</b> bo‘limi bor. Bu yerda masalani o‘qib, JavaScriptda yechim yozasiz va natijani tekshirasiz. Quyidagi yo‘riqnoma keyingi darslarda ham kerak bo‘ladi.</p>
 <ol>
 <li><b>Masala shartini o‘qing.</b> Nimalar berilganini va qanday javob topish kerakligini aniqlang. <b>Namuna</b>dagi chap tomon kirish qiymatlari, o‘ng tomon kutilgan javobdir. Masalan, <code>[2, 3] → 5</code> ikki son berilib, ularning yig‘indisi topilishini bildiradi.</li>
 <li><b>Qiymatlarni kiriting.</b> A, B yoki boshqa nomlar bilan berilgan maydonlar o‘zingiz tanlagan sonlarni sinash uchun ishlatiladi. “Butun son” yozilgan maydonga kasr kiritmang. Masala shartidagi chegaralarga amal qiling.</li>
 <li><b>Yordamni oching.</b> “Bosqichma-bosqich yo‘riqnoma va algoritm” bandini bossangiz, yechish qadamlari ko‘rinadi. Avval shu qadamlarni tushunib oling, keyin kod yozing.</li>
 <li><b>“Mustaqil yechim — JavaScript” maydonida kod yozing.</b> Tayyor <code>function solve(a, b) { … }</code> qobig‘ini saqlang. Hozircha uni javobni hisoblaydigan kichik quti deb tasavvur qiling: <code>a</code> va <code>b</code> — unga beriladigan sonlar. Nomlar katta-kichik harfga sezgir: <code>A</code> va <code>a</code> boshqa nomlardir. Funksiyalarni keyingi mavzularda batafsil o‘rganamiz.</li>
 </ol>
 <p><b>Kichik namuna.</b> Ikki sonning yig‘indisini topish kerak bo‘lsa, kod quyidagicha bo‘ladi:</p>
 <pre class="code-sample"><code>${highlightJavaScript('function solve(a, b) {\n  return a + b;\n}')}</code></pre>
 <p><code>return</code> hisoblangan javobni tekshiruvchiga qaytaradi. <code>solve</code> ni o‘zingiz chaqirishingiz shart emas — “Tekshirish” tugmasi uni kerakli qiymatlar bilan chaqiradi. Masalan, <code>a = 2</code> va <code>b = 3</code> bo‘lsa, javob <code>5</code> bo‘ladi.</p>
 <p><b>Ikki ish maydonini ajrating:</b> darsdagi “Kodni o‘zimiz sinaymiz” laboratoriyasida natijani <code>console.log()</code> bilan ko‘rasiz. Algoritmik masalalar tekshiruvchisida esa javobni <code>return</code> bilan qaytarasiz. Faqat <code>console.log()</code> yozish tekshiruvchiga javob qaytarmaydi.</p>
 <p>Agar masala ikkita natija talab qilsa, masalada ko‘rsatilgan tartibda <code>return [birinchi, ikkinchi];</code> yoziladi. Kvadrat qavs ichidagi yozuv — bir nechta qiymatni birga berish usuli. Masala bitta son talab qilsa, faqat o‘sha sonni qaytaring.</p>
 <h3>Tugmalar nima qiladi?</h3>
 <ul>
 <li><b>Tekshirish</b> — kodingizni tayyor sinovlarda tekshiradi. So‘ng maydonlarga o‘zingiz kiritgan qiymatlar uchun ham natija chiqaradi. Shuning uchun maydonlarni o‘zgartirish tayyor sinovlarni almashtirmaydi.</li>
 <li><b>To‘xtatish</b> — davom etayotgan tekshiruvni to‘xtatadi.</li>
 <li><b>Kodni tiklash</b> — yozgan yechimingizni boshlang‘ich qobiq bilan almashtiradi. Kerakli kodingizni avval qaydlaringizga saqlang.</li>
 <li><b>Yechimni ko‘rsatish</b> — avval “Tekshirish”ni bosib urinib ko‘rganingizdan keyin faollashadi. Namunaviy yechimni ko‘rib, yoping va o‘zingiz qayta yozing.</li>
 </ul>
 <h3>Tekshiruv natijasini qanday o‘qiymiz?</h3>
 <p><b>✓</b> — shu sinovdagi javob to‘g‘ri. <b>✕</b> — javob kutilgan natijaga mos kelmadi. Natijalar oynasida kirish qiymatlari, dasturingiz qaytargan javob va kutilgan javobni solishtiring. Xato bo‘lsa, shart va hisoblashni tekshirib, yana “Tekshirish”ni bosing. Barcha sinovlar o‘tgach, masala “Yechilgan” deb belgilanadi.</p>
 <p class="tip">Ish tartibi: shartni o‘qing → javobni qo‘lda hisoblang → kod yozing → tekshiring → xatoni tuzating. Kod yozishdan oldin natijani taxmin qilishni odat qiling.</p>
 </section>`;
}
