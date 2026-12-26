import { QUESTOES_DATA } from '../../src/data/questoes';
import { writeFileSync } from 'node:fs';
let x=Number(process.env.SEED||20261225); const r=()=>{x=(x*1664525+1013904223)%4294967296;return x/4294967296};
const q:any[]=(QUESTOES_DATA as any[]).slice().sort((a,b)=>a.id<b.id?-1:1);
const n=Number(process.env.N||120); const s=new Set<number>(); while(s.size<n) s.add(Math.floor(r()*q.length));
let o=''; let k=0;
for(const i of s){const a=q[i];k++; if(k===1&&process.env.V) console.log(JSON.stringify(a));
 o+=`#${k} ${a.id} [${a.topicoId}]\n${a.enunciado}\n${(a.alternativas||a.opcoes||[]).map((z:any)=>`${z.letra||z.id||''}) ${z.texto||z}`).join(' | ')}\nGAB ${a.gabaritoOficial} — ${a.explicacao||a.comentario||a.justificativa||''}\n\n`}
writeFileSync(process.env.O!,o); console.log(q.length,o.length);
