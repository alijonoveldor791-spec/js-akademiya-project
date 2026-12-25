import statements from './ifStatements.json' with {type:'json'};

// Inputs, reference code, and independently specified boundary examples.
const definitions=[
 ['n','if (n > 0) n = n + 1; return n;',[[[5],6],[[0],0],[[-3],-3]]],
 ['n','if (n > 0) n++; else n -= 2; return n;',[[[5],6],[[0],-2],[[-3],-5]]],
 ['n','if (n > 0) n++; else if (n < 0) n -= 2; else n = 10; return n;',[[[5],6],[[0],10],[[-3],-5]]],
 ['a,b,c','let count=0; if(a>0)count++; if(b>0)count++; if(c>0)count++; return count;',[[[1,-2,3],2],[[0,0,0],0],[[1,2,3],3]]],
 ['a,b,c','let p=0,m=0; if(a>0)p++; else if(a<0)m++; if(b>0)p++; else if(b<0)m++; if(c>0)p++; else if(c<0)m++; return [p,m];',[[[1,-2,0],[1,1]],[[-1,-2,-3],[0,3]],[[0,0,0],[0,0]]]],
 ['a,b','if(a>b)return a; return b;',[[[3,8],8],[[8,3],8],[[4,4],4]]],
 ['a,b','if(a<b)return 1; return 2;',[[[3,8],1],[[8,3],2]]],
 ['a,b','if(a>b)return [a,b]; return [b,a];',[[[3,8],[8,3]],[[8,3],[8,3]],[[4,4],[4,4]]]],
 ['a,b','if(a>b){const t=a; a=b; b=t;} return [a,b];',[[[5.5,2],[2,5.5]],[[2,5],[2,5]],[[3,3],[3,3]]]],
 ['a,b','if(a!==b){const sum=a+b; a=sum; b=sum;} else {a=0;b=0;} return [a,b];',[[[2,3],[5,5]],[[4,4],[0,0]],[[-3,1],[-2,-2]]]],
 ['a,b','if(a!==b){if(a>b)b=a; else a=b;} else {a=0;b=0;} return [a,b];',[[[2,3],[3,3]],[[4,4],[0,0]],[[-3,-1],[-1,-1]]]],
 ['a,b,c','let m=a; if(b<m)m=b; if(c<m)m=c; return m;',[[[9,2,5],2],[[2,2,3],2],[[-1,-7,0],-7]]],
 ['a,b,c','if(a>b){const t=a;a=b;b=t;} if(b>c){const t=b;b=c;c=t;} if(a>b){const t=a;a=b;b=t;} return b;',[[[9,2,5],5],[[2,2,3],2],[[3,2,1],2]]],
 ['a,b,c','let min=a,max=a; if(b<min)min=b; if(c<min)min=c; if(b>max)max=b; if(c>max)max=c; return [min,max];',[[[9,2,5],[2,9]],[[2,2,2],[2,2]],[[-8,3,-1],[-8,3]]]],
 ['a,b,c','if(a>b){const t=a;a=b;b=t;} if(b>c){const t=b;b=c;c=t;} if(a>b){const t=a;a=b;b=t;} return [b,c];',[[[9,2,5],[5,9]],[[2,2,3],[2,3]],[[-8,-3,-1],[-3,-1]]]],
 ['a,b,c','if(a<b && b<c)return [2*a,2*b,2*c]; return [-a,-b,-c];',[[[1,2,3],[2,4,6]],[[3,2,1],[-3,-2,-1]],[[1,1,2],[-1,-1,-2]]]],
 ['a,b,c','if((a<b && b<c)||(a>b && b>c))return [2*a,2*b,2*c]; return [-a,-b,-c];',[[[1,2,3],[2,4,6]],[[3,2,1],[6,4,2]],[[1,1,2],[-1,-1,-2]]]],
 ['a,b,c','if(a===b)return 3; if(a===c)return 2; return 1;',[[[4,4,9],3],[[4,9,4],2],[[9,4,4],1]]],
 ['a,b,c,d','if(b===c && c===d)return 1; if(a===c && c===d)return 2; if(a===b && b===d)return 3; return 4;',[[[9,4,4,4],1],[[4,9,4,4],2],[[4,4,9,4],3],[[4,4,4,9],4]]],
 ['a,b,c','const db=Math.abs(a-b),dc=Math.abs(a-c); if(db<dc)return ["B",db]; if(dc<db)return ["C",dc]; return ["Teng",db];',[[[0,2,5],["B",2]],[[0,5,2],["C",2]],[[0,-2,2],["Teng",2]]]],
 ['x,y','if(x===0 && y===0)return 0; if(y===0)return 1; if(x===0)return 2; return 3;',[[[0,0],0],[[3,0],1],[[0,-3],2],[[2,3],3]]],
 ['x,y','if(x>0 && y>0)return 1; if(x<0 && y>0)return 2; if(x<0 && y<0)return 3; return 4;',[[[2,3],1],[[-2,3],2],[[-2,-3],3],[[2,-3],4]]],
 ['x1,y1,x2,y2,x3,y3','let x,y; if(x1===x2)x=x3; else if(x1===x3)x=x2; else x=x1; if(y1===y2)y=y3; else if(y1===y3)y=y2; else y=y1; return [x,y];',[[[0,0,0,3,4,0],[4,3]],[[1,2,5,6,1,6],[5,2]],[[0,3,4,0,4,3],[0,0]]]],
 ['x','if(x>0)return 2*Math.sin(x); return x-6;',[[[0],-6],[[-2],-8],[[1.5707963267948966],2]]],
 ['x','if(x < -2 || x > 2)return 2*x; return -3*x;',[[[-3],-6],[[-2],6],[[2],-6],[[3],6]]],
 ['x','if(x<=0)return -x; if(x<2)return x*x; return 4;',[[[-3],3],[[0],0],[[1.5],2.25],[[2],4]]],
 ['x','if(x<0)return 0; if(Math.floor(x)%2===0)return 1; return -1;',[[[-0.5],0],[[0],1],[[0.9],1],[[1],-1],[[2],1],[[3],-1]]],
 ['year','if(year%400===0 || (year%4===0 && year%100!==0))return 366; return 365;',[[[2000],366],[[1900],365],[[2024],366],[[2023],365],[[1200],366],[[1300],365]]],
 ['n','if(n===0)return "Son nolga teng"; let s; if(n>0)s="Musbat"; else s="Manfiy"; if(n%2===0)return s+" juft son"; return s+" toq son";',[[[7],'Musbat toq son'],[[-8],'Manfiy juft son'],[[0],'Son nolga teng'],[[-3],'Manfiy toq son']]],
 ['n','let s; if(n<10)s="Bir"; else if(n<100)s="Ikki"; else s="Uch"; if(n%2===0)return s+" xonali juft son"; return s+" xonali toq son";',[[[1],'Bir xonali toq son'],[[10],'Ikki xonali juft son'],[[36],'Ikki xonali juft son'],[[107],'Uch xonali toq son'],[[999],'Uch xonali toq son']]]
];
const functions={
 24:'x > 0 bo‘lsa f(x) = 2 × sin(x); aks holda f(x) = x − 6. Math.sin(x) radianlarda ishlaydi.',
 25:'x < −2 yoki x > 2 bo‘lsa f(x) = 2x; −2 ≤ x ≤ 2 bo‘lsa f(x) = −3x.',
 26:'x ≤ 0 bo‘lsa f(x) = −x; 0 < x < 2 bo‘lsa f(x) = x²; x ≥ 2 bo‘lsa f(x) = 4.',
 27:'x < 0 bo‘lsa f(x) = 0. x ≥ 0 bo‘lganda [0,1), [2,3), [4,5), … oraliqlarida 1; [1,2), [3,4), [5,6), … oraliqlarida −1 qaytaring. Chap chegara kiradi, o‘ng chegara kirmaydi.'
};
export const conditionalGroups=[
 {first:1,last:3,title:'Bitta son, shartlar',intro:'Avval bitta sonning ishorasiga qaraymiz. Musbat, manfiy va nol holatlarini alohida o‘ylang. Shartga kirmagan qiymatga nima bo‘lishini ham tekshiring.',example:'O‘xshash misol: harorat 5 dan past bo‘lsa «Kurtka kiying», aks holda «Yengil kiyim yetadi» deb yozing.',code:'const harorat = 3;\nif (harorat < 5) {\n  console.log("Kurtka kiying");\n} else {\n  console.log("Yengil kiyim yetadi");\n}'},
 {first:4,last:5,title:'Musbat va manfiy sonlarni sanash',intro:'Sanagichni 0 dan boshlang. Har bir sonni alohida tekshiring: birinchi son mos kelishi keyingisini tekshirishga xalaqit bermasin. Nol musbat ham, manfiy ham emas.',example:'O‘xshash misol: ikki qutidan nechtasida kamida 5 ta qalam borligini sanaymiz. Bu yerda ishora emas, qalamlar miqdori tekshiriladi.',code:'const quti1 = 7;\nconst quti2 = 3;\nlet sanoq = 0;\nif (quti1 >= 5) sanoq = sanoq + 1;\nif (quti2 >= 5) sanoq = sanoq + 1;\nconsole.log(sanoq); // 1'},
 {first:6,last:11,title:'Ikkita son',intro:'Ikki qiymatni taqqoslang, keyin tenglik holatini tekshiring. Ikkala qiymatni yangilash kerak bo‘lsa, birini o‘zgartirishdan oldin kerakli eski qiymatni saqlang.',example:'O‘xshash misol: ikki buyurtmaning vazni teng bo‘lsa «Bir xil», aks holda «Har xil» deb yozamiz. Bu misol katta-kichikni topmaydi va qiymatlarni almashtirmaydi.',code:'const vazn1 = 4;\nconst vazn2 = 6;\nif (vazn1 === vazn2) {\n  console.log("Bir xil");\n} else {\n  console.log("Har xil");\n}'},
 {first:12,last:19,title:'Uch va to‘rt son',intro:'Bir necha qiymatni birdan taxmin qilish o‘rniga ularni juftlab solishtiring. Qat’iy tartibda tenglik bo‘lmaydi. Farqli sonni izlash masalalarida nechta qiymat tengligi oldindan berilgan.',example:'O‘xshash misol: uchta bahoning hammasi kamida 3 bo‘lsa «Qabul qilindi» deb yozamiz. Bu eng kichik, o‘rtadagi yoki farqli sonni topish yechimi emas.',code:'const baho1 = 4;\nconst baho2 = 3;\nconst baho3 = 5;\nif (baho1 >= 3 && baho2 >= 3 && baho3 >= 3) {\n  console.log("Qabul qilindi");\n} else {\n  console.log("Qayta ishlang");\n}'},
 {first:20,last:23,title:'Koordinatalar',intro:'Sonlar o‘qida masofa manfiy bo‘lmaydi: Math.abs() modulni beradi. Tekislikda x gorizontal, y vertikal joylashuvni bildiradi. O‘q ustida bo‘lish bilan chorak ichida bo‘lishni ajrating.',example:'O‘xshash misol: nuqta x = 5 vertikal chiziqning o‘ngidami? Bu masalalardagi yaqinlik, chorak yoki to‘rtinchi uchni hisoblamaydi.',code:'const x = 7;\nif (x > 5) {\n  console.log("Chiziqning o‘ngida");\n} else {\n  console.log("Chiziqda yoki chapida");\n}'},
 {first:24,last:27,title:'Funksiyalarni hisoblash',intro:'Bu yerda «funksiya» matematik qoida: x ning qaysi oraliqda ekaniga qarab formula tanlanadi. JavaScript funksiyasini o‘zingiz yozmaysiz — o‘ram tayyor. [a,b) da a kiradi, b kirmaydi. Math.floor(x) pastga yaxlitlaydi, Math.sin(x) esa radiandagi sinusni hisoblaydi.',example:'O‘xshash misol: vazn 5 dan kichik bo‘lsa xizmat haqi vaznning 10 baravari, aks holda 50. Chegarani qaysi yo‘l qabul qilishiga e’tibor bering.',code:'const vazn = 4;\nlet haq;\nif (vazn < 5) {\n  haq = vazn * 10;\n} else {\n  haq = 50;\n}\nconsole.log(haq); // 40'},
 {first:28,last:30,title:'Murakkab shartlar',intro:'Murakkab shartni kichik savollarga ajrating. % qoldiqni topadi; qoldiq 0 bo‘lsa son qoldiqsiz bo‘linadi. && uchun ikkala, || uchun kamida bitta shart rost bo‘lishi kerak. Qavslar tekshirish tartibini aniq qiladi.',example:'O‘xshash misol: taklifnoma bor va yosh kamida 12 bo‘lsa, yoki kuzatuvchi bor bo‘lsa, tadbirga kirish mumkin. Bu kabisa yili va son tavsifi masalalarining yechimi emas.',code:'const yosh = 11;\nconst taklifnoma = true;\nconst kuzatuvchi = true;\nif ((taklifnoma && yosh >= 12) || kuzatuvchi) {\n  console.log("Kirish mumkin");\n} else {\n  console.log("Kirish mumkin emas");\n}'}
];

const hints=[
 ['Musbatlik n > 0 bilan tekshiriladi.','Natijani avval n ga tenglang; faqat musbat holatda bittaga oshiring.'],
 ['Bu masalada nol ham aks holda yo‘liga kiradi.','n > 0 bo‘lsa oshiring, else ichida 2 ni ayiring.'],
 ['Musbat, manfiy va nol — uchta alohida holat.','Avval n > 0, keyin n < 0 ni tekshiring; oxirgi else nolga tegishli.'],
 ['Har bir son mustaqil tekshiriladi.','natija ni 0 dan boshlang; har musbat son uchun unga 1 qo‘shing. Alohida if lar yozing.'],
 ['Nolni ikkala sanagichga ham qo‘shmang.','musbatlarSoni va manfiylarSoni ni 0 dan boshlang. Har son uchun > 0 va < 0 holatlarini tekshiring.'],
 ['Ikki son teng bo‘lishi ham mumkin.','a > b holatida natija ga a ni, aks holda b ni bering.'],
 ['Sonning o‘zi emas, turgan o‘rni kerak. Kirishdagi sonlar turli bo‘lishi shart.','a < b bo‘lsa birinchi o‘rin, aks holda ikkinchi o‘rin tanlanadi. natija ga o‘rin raqamini bering.'],
 ['Katta qiymat birinchi chiqishi kerak.','a va b ni taqqoslab birinchi va ikkinchi o‘zgaruvchilariga mos qiymatlarni bering; tenglikni ham sinang.'],
 ['Qiymatlarni almashtirganda eski a yo‘qolib qolmasin.','a > b bo‘lgandagina vaqtinchalik o‘zgaruvchi ishlating. Oxirida birinchi ga a, ikkinchi ga b ni yozing.'],
 ['Yig‘indini qiymatlarni o‘zgartirishdan oldin hisoblang.','Teng bo‘lsa ikkala chiqish 0. Teng bo‘lmasa dastlabki a + b ni bir marta hisoblab ikkala chiqishga bering.'],
 ['Tenglik va teng emaslik yo‘llarini ajrating.','Teng bo‘lsa ikkala chiqishga 0 bering. Aks holda katta qiymatni aniqlab ikkala chiqishga bering.'],
 ['Eng kichik nomzod sifatida a dan boshlash mumkin.','natija ga a ni bering; b kichikroq bo‘lsa yangilang, so‘ng c bilan ham solishtiring.'],
 ['O‘rtadagi qiymat doim b degani emas.','Vaqtinchalik qiymat yordamida a va b, b va c, yana a va b juftlarini o‘sish tartibiga keltirishni o‘ylang. Tenglik mumkin.'],
 ['Eng kichik va eng kattani alohida kuzating.','birinchi va ikkinchi ni a dan boshlang. b va c ni har ikki chegara bilan mustaqil solishtiring.'],
 ['Yig‘indisi eng katta bo‘lishi uchun eng kichik qiymat juftlikdan tashqarida qoladi.','Uch sonni o‘sish tartibiga keltiring; oxirgi ikki qiymatni kichikdan kattaga chiqaring. Teng sonlarni yo‘qotmang.'],
 ['a < b < c JavaScriptda shu ko‘rinishda yozilmaydi.','a < b && b < c ni tekshiring. Uchala chiqishda ham bir xil yo‘l: ikki baravar qilish yoki ishorani almashtirish.'],
 ['Qat’iy o‘sish yoki qat’iy kamayishning bittasi yetarli.','(a < b && b < c) || (a > b && b > c) shartini o‘ylang. Tenglik bu shartga kirmaydi.'],
 ['Aynan ikkita son teng. Teng juftlikni topsangiz, qolganining o‘rni javob bo‘ladi.','a === b va a === c holatlarini navbat bilan tekshiring. Ikkalasi ham yolg‘on bo‘lsa, b va c teng bo‘lishi kerak.'],
 ['Aynan uchta son teng, bittasi farqli.','Bir sonni chetda qoldirib, qolgan uchta son tengligini && bilan tekshiring. Javob — chetda qolgan sonning o‘rni.'],
 ['Masofalar Math.abs(a - b) va Math.abs(a - c) bilan topiladi.','Masofalarni taqqoslang; nuqta ga "B", "C" yoki "Teng", masofa ga mos musbat masofani bering. Nol masofa ham mumkin.'],
 ['Avval koordinatalar boshini tekshiring; u ikkala o‘qda ham yotadi.','x va y ikkalasi 0 bo‘lsa birinchi holat. Keyin y === 0, keyin x === 0 va qolgan holatlarni ajrating.'],
 ['Bu masalada x ham, y ham nol bo‘lishi mumkin emas.','Ishora juftliklari: (+,+), (−,+), (−,−), (+,−). Ularni 1, 2, 3, 4-choraklar bilan bog‘lang.'],
 ['Har bir x va y koordinatasi to‘rtburchak uchlarida ikki martadan uchraydi.','Uchta x orasidagi bir marta uchragan qiymatni toping; y lar uchun ham shu fikrni qo‘llang. Tayyor x4 va y4 ni to‘ldiring.'],
 ['x > 0 va x ≤ 0 yo‘llarini ajrating.','Musbat yo‘lda Math.sin(x) radianlarda ishlaydi; nol uchun esa x − 6 yo‘li tanlanadi.'],
 ['−2 va 2 chegaralari ichki oraliqqa kiradi.','Tashqarida ekanlik x < -2 || x > 2 bilan tekshiriladi. Chegaralarda 2x emas, −3x qo‘llanadi.'],
 ['0 birinchi, 2 esa oxirgi holatga tegishli.','Avval x <= 0 ni tekshiring; undan keyingi x < 2 tekshiruvi faqat musbat qiymatlarga qoladi. Kvadrat x * x bilan yoziladi.'],
 ['Manfiy qiymatlarni avval ajrating. Musbat oraliqlarning chap uchlari 0, 1, 2, 3, …','x ≥ 0 bo‘lganda Math.floor(x) oraliqning chap uchini beradi. Shu butun sonning % 2 qoldig‘i bilan 1 yoki −1 ni tanlang.'],
 ['Faqat 4 ga bo‘linishning o‘zi yetarli emas: asr yillariga e’tibor bering.','400 ga bo‘linishni yoki (4 ga bo‘linish va 100 ga bo‘linmaslik) holatini tekshiring. 1900 va 2000 ni taqqoslang.'],
 ['Nol alohida xabar beradi; boshqa sonlarda ishora va juftlik mustaqil belgilar.','Avval nolni ajrating. Keyin ishora matniga n % 2 === 0 natijasiga mos juft/toq matnini qo‘shing. Manfiy toq son qoldig‘i 1 bo‘lishi shart emas.'],
 ['Kirish faqat 1–999. Xonalar soni uchun 10 va 100 chegaralarini tekshiring.','Avval n < 10, keyin n < 100 ni tekshiring; qolganlari uch xonali. So‘ng % 2 orqali juft/toq matnini qo‘shing.']
];
const extraCases={
 1:[[[-1],-1]],2:[[[-1],-3]],3:[[[-1],-3]],
 4:[[[-1,-2,-3],0],[[0,2,-1],1]],5:[[[1,2,3],[3,0]]],
 6:[[[-5,-2],-2],[[0,0],0]],7:[[[-2,0],1],[[0,-2],2]],8:[[[-3,0],[0,-3]]],9:[[[-1,0],[-1,0]],[[0,-1],[-1,0]]],
 10:[[[0,0],[0,0]]],11:[[[0,0],[0,0]]],12:[[[0,0,0],0]],13:[[[0,0,0],0],[[-4,0,-2],-2]],
 14:[[[0,0,0],[0,0]]],15:[[[0,0,0],[0,0]]],16:[[[0,0,0],[0,0,0]],[[-3,-2,-1],[-6,-4,-2]]],17:[[[0,0,0],[0,0,0]],[[-1,-2,-3],[-2,-4,-6]]],
 18:[[[0,-1,0],2]],19:[[[0,0,0,-1],4]],20:[[[-3,-3,0],["B",0]],[[-2,-4,0],["Teng",2]]],
 21:[[[-3,0],1],[[0,3],2],[[-2,-3],3]],22:[[[-0.5,0.5],2]],23:[[[-2,-1,-2,3,4,-1],[4,3]]],
 24:[[[0.0001],2*Math.sin(0.0001)]],25:[[[-2.001],-4.002],[[-1.999],5.997],[[0],0],[[1.999],-5.997],[[2.001],4.002]],
 26:[[[-0.001],0.001],[[0.001],0.000001],[[1.999],3.996001],[[2.001],4]],
 27:[[[-0.001],0],[[0.999],1],[[1.001],-1],[[1.999],-1],[[2.001],1],[[2.999],1],[[3.001],-1],[[3.999],-1],[[4],1],[[4.999],1],[[5],-1]],
 28:[[[1],365],[[2100],365]],29:[[[2],'Musbat juft son'],[[-1],'Manfiy toq son']],30:[[[9],'Bir xonali toq son'],[[99],'Ikki xonali toq son'],[[100],'Uch xonali juft son']]
};
export const conditionalExercises=definitions.map(([params,body,cases],i)=>{
 const n=i+1,source=statements[i];
 let statement=functions[n]||source.statement;
 if(n===15)statement+=' Tanlangan juftlikni kichikdan kattaga tartiblab qaytaring. Teng qiymatli sonlar alohida sonlar sifatida hisoblanadi.';
 const output=n===5?'[musbatlarSoni, manfiylarSoni]':n===20?'["B", masofa], ["C", masofa] yoki masofalar teng bo‘lsa ["Teng", masofa]':n===23?'[x4, y4]':[8,9,10,11,14,15].includes(n)?'[birinchi, ikkinchi]':[16,17].includes(n)?'[A, B, C]':'bitta son yoki shartda ko‘rsatilgan matn';
 const integer=n<=8||n===10||n===11||n===18||n===19||n===21||n>=28;
 const outputNames=n===5?['musbatlarSoni','manfiylarSoni']:n===20?['nuqta','masofa']:n===23?['x4','y4']:[8,9,10,11,14,15].includes(n)?['birinchi','ikkinchi']:[16,17].includes(n)?['birinchi','ikkinchi','uchinchi']:['natija'];
 return {id:source.id,title:source.title,lessonId:'lesson-10',statement,hints:hints[i],outputNames,inputs:params.split(',').map(name=>({name,integer,...(n===28?{min:1}:n===30?{min:1,max:999}:{})})),
 formula:'Natijani qaytarish: '+output,
 starter:`// Funksiya o‘rami va return tayyor. Ularni o‘zgartirmang.\nfunction solve(${params}) {\n  let ${outputNames.join(', ')};\n  // Shu yerda if / else yozib, ${outputNames.join(', ')} qiymatlarini hisoblang.\n\n  return ${outputNames.length===1?outputNames[0]:'['+outputNames.join(', ')+']'};\n}`,
 solution:`function solve(${params}) {\n  ${body.replaceAll('; ',';\n  ')}\n}`,
 tests:[...cases,...(extraCases[n]||[])].map(([args,expected])=>({args,expected})),
 steps:['Berilgan qiymatlar va masala shartidagi cheklovlarni aniqlang.','Holatlarni ajrating va har bir holatda qanday natija qaytishini yozing.','Shartlarni if / else if / else bilan tekshiring.','solve funksiyasidan '+output+' qaytaring.','Oddiy holatlarni, tenglikni va oraliq chegaralarini tekshiring.']};
});

export function validConditionalInput(id,a){
 if(id==='IF07')return a[0]!==a[1];
 if(id==='IF18'){const [x,y,z]=a;return (x===y&&x!==z)||(x===z&&x!==y)||(y===z&&y!==x);}
 if(id==='IF19')return a.some((x,i)=>a.filter(v=>v===x).length===3&&a.some((v,j)=>j!==i&&v!==x));
 if(id==='IF22')return a[0]!==0&&a[1]!==0;
 if(id==='IF23'){
  const points=[[a[0],a[1]],[a[2],a[3]],[a[4],a[5]]];
  return new Set(points.map(p=>p.join(','))).size===3&&new Set(points.map(p=>p[0])).size===2&&new Set(points.map(p=>p[1])).size===2;
 }
 return true;
}
