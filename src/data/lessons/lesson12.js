import reading from './lesson12-reading.json' with {type:'json'};
import {annotations} from './annotations.js';
const codeBlocks=reading.filter(block=>block.type==='code');
const code=codeBlocks[1].text;
export const switchFallthroughCode=codeBlocks[2].text;

// Assessment, stable ID and progress schema are inherited unchanged by curriculum.
export const lesson12={
 reading,
 legacyLabCodes:["const kun = 2;\n\nswitch (kun) {\n  case 1:\n    console.log(\"Dushanba\");\n    break;\n  case 2:\n    console.log(\"Seshanba\");\n    break;\n  case 3:\n    console.log(\"Chorshanba\");\n    break;\n  default:\n    console.log(\"Bunday kun yo‘q\");\n}"],
 code,
 lineExplanations:code.split('\n').map((code,i)=>({line:i+1,code,explanation:annotations[11][i]})),
 legacyLabCode:'let kun = 3;\nswitch(kun) {\n case 1: console.log("Dushanba"); break;\n case 2: console.log("Seshanba"); break;\n case 3: console.log("Chorshanba"); break;\n default: console.log("Noma’lum kun");\n}'
};
