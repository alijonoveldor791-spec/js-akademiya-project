import content from './lesson05-content.json' with {type:'json'};
import {arithmeticQuiz} from '../quizzes/arithmetic.js';
export const lesson05={
 schemaVersion:3,
 quiz:[...content.quiz,...arithmeticQuiz],
 practice:'Avval natijani taxmin qiling, keyin darsdagi laboratoriyada tekshiring. Mustaqil kod yozib bo‘lgach, topshiriqni bajarilgan deb belgilang.',
 practices:[
  {level:'1 · Jamg‘arma',task:content.sourceTask+' Natijani o‘zgaruvchilar va console.log yordamida chiqaring.'},
  {level:'2 · Savatcha',task:'2 ta sichqoncha (80 000 so‘mdan) va 1 ta klaviatura (150 000 so‘m) uchun jami narxni toping. 10% chegirmani hisoblab, yakuniy to‘lovni chiqaring.'},
  {level:'3 · Matn va son',task:'"10" + 5, 10 + 5, "10" - 5 va "Salom" * 5 natijalarini taxmin qiling. Ularni konsolda tekshirib, natija va typeof qiymatini yozing.'},
  {level:'4 · Ko‘paytirish va bo‘lish',task:'Kunlik maosh 150 000 so‘m, ish kunlari 22 ta. Oylikni hisoblang. Keyin 4 ta fan bahosining o‘rtachasini toping.'},
  {level:'5 · Qoldiq',task:'17 ta mahsulotni sig‘imi 8 ta bo‘lgan qutilarga joylang. To‘liq qutilar sonini va ortib qolgan mahsulotlarni hisoblang. 48 va 49 ning juft yoki toqligini % yordamida aniqlang.'},
  {level:'6 · Daraja',task:'Tomoni 5 cm bo‘lgan kvadratning yuzi va kubning hajmini ** yordamida toping. Tomon 1 va 10 bo‘lganda ham tekshiring.'},
  {level:'7 · Amal tartibi',task:'5 + 2 ** 3 * 4 - 10 / 2 ifodasini bosqichma-bosqich hisoblang. let a = 5; let b = a++; va let a = 5; let b = ++a; kodlarida a va b qiymatlarini taqqoslang.'}
 ],
 home:'Darsdagi savatcha dasturini uchta mahsulot uchun mustaqil yozing. Narx, miqdor, chegirma, jami summa va yakuniy to‘lovni alohida o‘zgaruvchilarda saqlang.'
};
