export function bindArithmeticExtensions(container){
 const el=id=>container.querySelector('#'+id);
 const set=(id,value)=>{el(id).textContent=value;};
 function updateBoxesLab(){
  const items=Number(el('itemsSlider').value),capacity=Number(el('capacitySlider').value);
  const full=Math.floor(items/capacity),remainder=items%capacity;
  set('itemsCountLabel',`${items} ta`);set('boxCapacityLabel',`${capacity} ta`);
  set('fullBoxesCount',full);set('fullBoxesFormula',`Math.floor(${items} / ${capacity})`);
  set('remainderItemsCount',remainder);set('remainderFormula',`${items} % ${capacity}`);
  const grid=el('boxesVisualContainer');grid.replaceChildren();
  for(let box=0;box<Math.ceil(items/capacity);box++){
   const count=box<full?capacity:remainder;
   const card=document.createElement('div');card.className='arithmetic-box';
   card.setAttribute('aria-label',`${box+1}-quti: ${count}/${capacity} mahsulot`);
   for(let i=0;i<capacity;i++){const dot=document.createElement('span');dot.className=i<count?'filled':'';card.append(dot);}
   const label=document.createElement('small');label.textContent=`${count}/${capacity}`;card.append(label);grid.append(card);
  }
 }
 function updateEvenOdd(){
  const value=Number(el('evenOddSlider').value),even=value%2===0;
  set('evenOddNumLabel',value);set('evenOddExpr',`${value} % 2 = ${value%2}`);
  const badge=el('evenOddBadge');badge.textContent=even?'Juft son':'Toq son';badge.dataset.parity=even?'even':'odd';
 }
 function updateGeometryCalc(){
  const side=Number(el('sideSlider').value),area=side**2,volume=side**3;
  for(const id of ['sideLengthLabel','squareSideText','cubeSideText'])set(id,`${side} cm`);
  set('squareAreaCenter',`${area} cm²`);set('squareFormulaCode',`${side} ** 2 = ${area}`);
  set('cubeVolSvgText',volume);set('cubeFormulaCode',`${side} ** 3 = ${volume}`);
  set('geometryCodeBlock',`let tomon = ${side};\nlet yuza = tomon ** 2;\nlet hajm = tomon ** 3;\nconsole.log(yuza); // ${area}\nconsole.log(hajm); // ${volume}`);
 }
 return {updateBoxesLab,updateEvenOdd,updateGeometryCalc};
}
