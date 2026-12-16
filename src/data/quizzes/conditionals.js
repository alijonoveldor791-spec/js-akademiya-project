export const conditionalQuiz = [
  {
    id: 'q1', type: 'Sintaksis',
    question: 'if / else bloklari qaysi variantda to‘g‘ri yozilgan?',
    options: ['if (ball >= 60) { console.log("O‘tdi"); } else { console.log("O‘tmadi"); }', 'if ball >= 60 { console.log("O‘tdi"); } else { console.log("O‘tmadi"); }', 'else { console.log("O‘tmadi"); } if (ball >= 60) { console.log("O‘tdi"); }'],
    answer: 0,
    explanation: 'if sharti yumaloq qavsda yoziladi. Shart rost bo‘lsa if bloki, yolg‘on bo‘lsa undan keyingi else bloki bajariladi.'
  },
  {
    id: 'q2', type: 'Natija',
    question: 'Konsolda nima chiqadi?\nlet yosh = 16;\nif (yosh >= 18) { console.log("Ruxsat"); } else { console.log("Taqiq"); }',
    options: ['Ruxsat', 'Taqiq', 'Ruxsat va Taqiq'], answer: 1,
    explanation: '16 >= 18 yolg‘on. Shuning uchun faqat else bloki bajarilib, "Taqiq" chiqadi.'
  },
  {
    id: 'q3', type: 'Xatoni topish',
    question: '60 ball ham o‘tishi kerak. Qaysi tuzatish kerak?\nlet ball = 60;\nif (ball > 60) { console.log("O‘tdi"); } else { console.log("O‘tmadi"); }',
    options: ['Shartni ball < 60 qilish', 'else blokini olib tashlash', 'Shartni ball >= 60 qilish'], answer: 2,
    explanation: '>= operatori tenglikni ham tekshiradi. ball 60 bo‘lganda if bloki bajarilishi kerak.'
  },
  {
    id: 'q4', type: 'Tarmoqlanish',
    question: 'Konsolda nima chiqadi?\nlet ball = 95;\nif (ball >= 90) { console.log("A’lo"); } else if (ball >= 60) { console.log("Yaxshi"); } else { console.log("Qayta urinib ko‘ring"); }',
    options: ['Faqat A’lo', 'A’lo va Yaxshi', 'Faqat Yaxshi'], answer: 0,
    explanation: 'Birinchi shart rost bo‘lgani uchun "A’lo" chiqadi. if / else if / else zanjirida qolgan tarmoqlar bajarilmaydi.'
  },
  {
    id: 'q5', type: 'Mustaqil shartlar',
    question: 'Konsolda nima chiqadi?\nlet n = 5;\nif (n > 0) { n = n + 1; }\nif (n > 5) { n = n * 2; }\nconsole.log(n);',
    options: ['6', '12', '10'], answer: 1,
    explanation: 'Birinchi if n ni 6 qiladi. Ikkinchi if alohida tekshiriladi: 6 > 5 rost, demak n 12 bo‘ladi.'
  }
];
