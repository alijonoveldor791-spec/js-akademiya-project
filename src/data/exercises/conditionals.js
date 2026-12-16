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
export const conditionalExercises=definitions.map(([params,body,cases],i)=>{
 const n=i+1,source=statements[i];
 let statement=functions[n]||source.statement;
 if(n===15)statement+=' Tanlangan juftlikni kichikdan kattaga tartiblab qaytaring. Teng qiymatli sonlar alohida sonlar sifatida hisoblanadi.';
 const output=n===5?'[musbatlarSoni, manfiylarSoni]':n===20?'["B", masofa], ["C", masofa] yoki masofalar teng bo‘lsa ["Teng", masofa]':n===23?'[x4, y4]':[8,9,10,11,14,15].includes(n)?'[birinchi, ikkinchi]':[16,17].includes(n)?'[A, B, C]':'bitta son yoki shartda ko‘rsatilgan matn';
 const integer=n<=8||n===10||n===11||n===18||n===19||n===21||n>=28;
 return {id:source.id,title:source.title,lessonId:'lesson-10',statement,inputs:params.split(',').map(name=>({name,integer,...(n===28?{min:1}:n===30?{min:1,max:999}:{})})),
 formula:'Natijani qaytarish: '+output,
 starter:`function solve(${params}) {\n  // Shartlarni tekshiring va natijani return bilan qaytaring.\n}`,
 solution:`function solve(${params}) {\n  ${body.replaceAll('; ',';\n  ')}\n}`,
 tests:cases.map(([args,expected])=>({args,expected})),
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
