// amostra com justificativas, dicas, armadilhas e nota de lei
import { writeFileSync } from 'fs';
import { QUESTOES_DATA } from '../../src/data/questoes';
import { BANCO_PROVAS } from '../../src/utils/bancoProvasTeste';
let s=+(process.env.SEED??1); const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff; return s/0x7fffffff;};
const pega=(a:any[],n:number)=>{const r:any[]=[];const v=new Set<number>();while(r.length<n){const i=Math.floor(rnd()*a.length);if(!v.has(i)){v.add(i);r.push(a[i]);}}return r;};
const T=(QUESTOES_DATA as any[]).filter(q=>q.tipo!=='REAL');
const out=[...pega(T,45),...pega(BANCO_PROVAS.questoes as any[],25)].map((q0,i)=>{const q=q0; return `#${i+1} ${q.id} (${q.banca} ${q.ano}) [${q.topicoNome}]\n${q.enunciado.slice(-700)}\n`+q.alternativas.map((a:any)=>`${a.letra}) ${a.texto} => ${(q.justificativaAlternativas as any)?.[a.letra]?.texto??JSON.stringify((q.justificativaAlternativas as any)?.[a.letra]??(q.justificativaAlternativas as any[])?.find?.((j:any)=>j.letra===a.letra))}`).join('\n')+`\nGAB ${q.gabaritoOficial}\nEXP ${q.explicacao.slice(0,500)}\nCH ${q.conceitoChave} | ARM ${q.armadilhaIdentificada} | EST ${q.estrategiaResolucao} | PAD ${q.padraoCobranca} | NOTA ${q.notaAdaptacao??''}\n`;});
writeFileSync(process.env.O!,out.join('\n'));
