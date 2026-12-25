const magazinNomi = "Baraka elektron magazini";
const xaridorIsmi = "Aziza";
const mahsulotNomi = "Daftar";
const narx = 12500.5;
const omborSoni = 10;
const mavjud = omborSoni > 0;
const kiritilganMiqdor = "2";
const miqdor = Number(kiritilganMiqdor);
const yaxlitNarx = Math.round(narx);
const buyurtmaRaqami = Math.floor(Math.random() * 9000) + 1000;
const savatSummasi = yaxlitNarx * miqdor;
const xaridorPuli = 100000;
const miqdorTogri = miqdor > 0 && miqdor % 1 === 0;
const sotibOlishMumkin = miqdorTogri && mavjud && miqdor <= omborSoni && xaridorPuli >= savatSummasi;
let chegirma = 0;
if (savatSummasi >= 100000) {
  chegirma = savatSummasi * 0.1;
}
let yetkazish = 15000;
if (savatSummasi >= 200000) {
  yetkazish = 0;
}
const tolov = savatSummasi - chegirma + yetkazish;
const yorliq = mavjud ? "Bor" : "Tugagan";
console.log(magazinNomi);
console.log("Salom, " + xaridorIsmi + "!");
console.log("Buyurtma raqami:", buyurtmaRaqami);
console.log(mahsulotNomi, "—", yorliq);
console.log("Bir dona narxi:", yaxlitNarx);
console.log("Miqdor:", miqdor);
console.log("Savat:", savatSummasi);
console.log("Chegirma:", chegirma);
console.log("Yetkazish:", yetkazish);
console.log("To‘lov:", tolov);
if (sotibOlishMumkin && xaridorPuli >= tolov) {
  console.log("Buyurtma qabul qilindi");
} else {
  console.log("Miqdor, ombor yoki to‘liq to‘lov uchun pulni tekshiring");
}
