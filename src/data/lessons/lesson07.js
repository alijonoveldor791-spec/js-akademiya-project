import content from './lesson07-content.json' with {type:'json'};
const explanations=[
 'Math.PI — aylana uzunligining diametriga nisbati bo‘lgan pi doimiysi.',
 'Math.sqrt(81) = 9, chunki 9 × 9 = 81.',
 'Math.abs() sonning modulini qaytaradi: Math.abs(-12) = 12.',
 '10, 25 va 19 orasidagi eng katta qiymat 25.',
 'Math.ceil() yuqoriga yaxlitlaydi: 4.1 dan keyingi butun son 5.',
 'Math.floor() kichikroq butun songa tushiradi: -4.2 uchun -5.',
 'Math.trunc() kasr qismini olib tashlaydi: -7.9 → -7.',
 'Math.pow(3, 3) = 3 × 3 × 3 = 27.',
 'Math.cbrt(-27) = -3, chunki (-3)³ = -27.',
 'Math.sign(0) nol qiymatini qaytaradi.',
 'Math.random() natijasi 0 dan kichik bo‘lmaydi va 1 dan kichik: 0 ≤ x < 1.',
 'random() * 6 oralig‘i 0–6 bo‘ladi (6 kirmaydi); floor 0–5, +1 esa 1–6 hosil qiladi.',
 'Math.sin(), cos() va tan() burchakni radianda qabul qiladi. Gradusni Math.PI / 180 ga ko‘paytiring.',
 '10³ = 1000 bo‘lgani uchun Math.log10(1000) = 3.',
 'Math.hypot(3, 4) = √(3² + 4²) = 5.',
 'Argument berilmagan Math.max() -Infinity qaytaradi.',
 '0 ning 32 bitli yozuvida barcha 32 ta bit nol: Math.clz32(0) = 32.',
 'Math.tanh() chekli haqiqiy sonlarni -1 va 1 oralig‘iga siqadi.',
 'Math.atan2(y, x) tartibida birinchi argument y, ikkinchisi x koordinatadir.',
 'Math.fround() qiymatni 32 bitli suzuvchi nuqta aniqligiga yaxlitlaydi.'
];
export const lesson07={
 schemaVersion:3,
 quiz:content.quiz.map((question,i)=>({...question,explanation:explanations[i]})),
 practices:content.tasks.map(task=>({level:task.diff,task:task.prompt})),
 practice:'16 ta topshiriqni mustaqil bajaring. Javob yoki JavaScript kodini yozib, natijani tekshiring. To‘g‘ri ishlangan topshiriqlar avtomatik belgilanadi.',
 home:'Smart Calculator, Smart Geometry, Random Game va Smart Grade loyihalarini Amaliyot bo‘limidagi shartlar asosida mustaqil bajaring.'
};
