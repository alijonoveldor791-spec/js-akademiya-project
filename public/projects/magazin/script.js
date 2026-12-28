console.log("Baraka elektronika do‘koni");
console.log("Salom! Elektronika do‘konimizga xush kelibsiz!");
const xaridorIsmi = prompt("Xaridor ismini kiriting (masalan, Aziza):");
console.log(xaridorIsmi);
const mahsulotNomi = "Noutbuk";
const narx = 4500000.5;
const miqdor = Number(prompt("Nechta Noutbuk olasiz? (masalan, 2):"));
const omborSoni = 10;
const tolangan = Number(prompt("Qancha pul to‘ladingiz? (masalan, 5000000):"));
const yaxlitNarx = Math.round(narx);
const buyurtmaRaqami = Math.floor(Math.random() * 9000) + 1000;
const savatSummasi = yaxlitNarx * miqdor;
const omborQoldigi = omborSoni - miqdor;
let chegirma = 0;
if (savatSummasi >= 100000) {
  chegirma = Math.round(savatSummasi * 0.1);
}
let yetkazish = 15000;
if (savatSummasi >= 200000) {
  yetkazish = 0;
}
const tolov = savatSummasi - chegirma + yetkazish;
const miqdorTogri = miqdor > 0 && miqdor % 1 === 0;
const sotibOlishMumkin = miqdorTogri && miqdor <= omborSoni && tolangan >= tolov;
const qarz = tolov > tolangan ? tolov - tolangan : 0;
console.log("Buyurtma raqami:", buyurtmaRaqami);
console.log("Mahsulot:", mahsulotNomi);
console.log("Miqdor:", miqdor);
console.log("Bir dona narxi:", yaxlitNarx);
console.log("Savat summasi:", savatSummasi);
console.log("Chegirma:", chegirma);
console.log("Yetkazish:", yetkazish);
console.log("To‘lov:", tolov);
console.log("To‘langan pul:", tolangan);
console.log("Qarz:", qarz);
console.log("Ombordagi qoldiq:", omborQoldigi);
if (sotibOlishMumkin) {
  console.log("Buyurtma qabul qilindi");
} else {
  console.log("Buyurtma qabul qilinmadi: miqdor, ombor yoki to‘lovni tekshiring");
}
const omborHolati = omborQoldigi > 0 ? "Bor" : "Tugagan";
const tolovHolati = qarz > 0 ? "Qarz bor" : "To‘liq to‘langan";

console.log("Omborda:", omborHolati, omborQoldigi);
console.log("To‘lov holati:", tolovHolati);

const tanlov = Number(prompt("1 - Mahsulot, 2 - Xaridor, 3 - Buyurtma, 4 - To‘lov"));

switch (tanlov) {
  case 1:
    console.log("Mahsulot:", mahsulotNomi, "-", omborHolati);
    break;
  case 2:
    console.log("Xaridor:", xaridorIsmi);
    break;
  case 3:
    console.log("Buyurtma:", miqdor, "dona, jami", tolov);
    break;
  case 4:
    console.log("To‘lov holati:", tolovHolati, "Qarz:", qarz);
    break;
  default:
    console.log("Bunday bo‘lim yo‘q");
}
