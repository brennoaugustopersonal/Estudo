// Auditoria de conteúdo do MetaConcursos: integridade das questões, teoria, mnemônicos,
// discursivas, editais e cadernos, mais varredura de legislação desatualizada.
// Uso: npx tsx scripts/auditoria-conteudo.ts [--json caminho] [--estrito]
// Com --estrito, sai com código 1 se houver qualquer achado de severidade "erro".
import fs from 'node:fs';
import { QUESTOES_DATA } from '../src/data/questoes';
import { TEORIA_COMPLETA_DATA } from '../src/data/teoriaCompleta';
import { enriquecerTopicoTeoria } from '../src/utils/teoriaEnrichment';
import { CASOS_DISCURSIVOS } from '../src/data/discursivas';
import { CONCURSOS_DATA } from '../src/data/concursos';
import { CADERNOS_COMPLETOS_DATA } from '../src/data/cadernosLongosData';
import { ESQUEMAS_MNEMONICOS_POR_MODULO } from '../src/data/esquemasMnemonicos';
import { FLASHCARDS_BANCO } from '../src/data/flashcardsBanco';
import { JURISPRUDENCIA_DATA } from '../src/data/jurisprudencia';
import { DIPLOMAS_LEI_SECA } from '../src/data/leiSecaData';

type Severidade = 'erro' | 'alerta';
interface Achado { area: string; regra: string; severidade: Severidade; id: string; detalhe: string }
const achados: Achado[] = [];
const add = (area: string, regra: string, severidade: Severidade, id: string, detalhe: string) =>
  achados.push({ area, regra, severidade, id, detalhe: detalhe.slice(0, 220) });

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

// ---------------- Legislação desatualizada (vale para todo texto) ----------------
// Cada regra só dispara quando o texto afirma a regra antiga sem mencionar a nova.
interface RegraLegal { id: string; padrao: RegExp; salvo?: RegExp; nota: string }
const REGRAS_LEGAIS: RegraLegal[] = [
  { id: 'feminicidio-qualificadora', padrao: /feminic[ií]dio[^.]{0,120}(qualificadora|121,?\s*§\s*2[ºo°]?,?\s*(inc\.?|inciso)?\s*VI\b)|121,?\s*§\s*2[ºo°]?,?\s*(inc\.?|inciso)?\s*VI\b[^.]{0,80}feminic/i,
    salvo: /121-A|14\.994/, nota: 'Lei 14.994/2024: feminicídio é crime autônomo (art. 121-A CP, 20 a 40 anos).' },
  { id: 'injuria-racial-140', padrao: /inj[uú]ria racial[^.]{0,120}140,?\s*§\s*3|140,?\s*§\s*3[ºo°]?[^.]{0,120}(ra[çc]a|cor|etnia)/i,
    salvo: /14\.532|7\.716[^.]{0,40}2[ºo°]?-A|2[ºo°]-A/, nota: 'Lei 14.532/2023: injúria racial migrou para o art. 2º-A da Lei 7.716/89 (2 a 5 anos).' },
  { id: 'lei-8666-vigente', padrao: /lei\s*(n[ºo°.]*\s*)?8\.666/i, salvo: /14\.133|revogad/i,
    nota: 'Lei 8.666/93 foi revogada; licitações seguem a Lei 14.133/2021.' },
  { id: 'abuso-autoridade-4898', padrao: /lei\s*(n[ºo°.]*\s*)?4\.898/i, salvo: /13\.869|revogad/i,
    nota: 'Lei 4.898/65 revogada pela Lei 13.869/2019 (abuso de autoridade).' },
  { id: 'lsn-7170', padrao: /lei\s*(n[ºo°.]*\s*)?7\.170|lei de seguran[çc]a nacional/i, salvo: /14\.197|revogad/i,
    nota: 'LSN (Lei 7.170/83) revogada pela Lei 14.197/2021 (crimes contra o Estado Democrático de Direito).' },
  { id: 'crime-organizado-9034', padrao: /lei\s*(n[ºo°.]*\s*)?9\.034/i, salvo: /12\.850|revogad/i,
    nota: 'Lei 9.034/95 revogada pela Lei 12.850/2013.' },
  { id: 'atentado-violento-pudor', padrao: /atentado violento ao pudor/i, salvo: /12\.015|revogad|antigo|extint|deixou de existir|unificad/i,
    nota: 'Desde a Lei 12.015/2009 o atentado violento ao pudor foi absorvido pelo estupro (art. 213 CP).' },
  { id: 'limite-pena-30-anos', padrao: /(limite|tempo m[aá]ximo)[^.]{0,80}(cumprimento|pena)[^.]{0,60}30 anos|30 anos[^.]{0,60}(art\.?\s*75)/i, salvo: /40 anos|13\.964/,
    nota: 'Art. 75 CP (Lei 13.964/2019): limite de cumprimento é 40 anos.' },
  { id: 'progressao-fracoes-antigas', padrao: /progress[ãa]o[^.]{0,120}(1\/6|um sexto|2\/5|dois quintos|3\/5|tr[eê]s quintos)/i, salvo: /13\.964|16\s*%|antes do pacote|regra antiga|anterior/i,
    nota: 'Art. 112 LEP (Lei 13.964/2019): progressão por percentuais (16% a 70%).' },
  { id: 'saidinha-visita-familia', padrao: /sa[ií]da tempor[aá]ria[^.]{0,160}visita[^.]{0,20}fam[ií]lia/i, salvo: /14\.843|revogad|n[ãa]o (mais )?(permite|autoriza)/i,
    nota: 'Lei 14.843/2024: saída temporária só para estudo; visita à família foi extinta.' },
  { id: 'improbidade-culposa', padrao: /improbidade[^.]{0,120}(culpa|culposa|culposo)/i, salvo: /14\.230|exige dolo|somente (na forma )?dolosa|apenas dolo|n[ãa]o (h[aá]|existe|admite)[^.]{0,30}culpos/i,
    nota: 'Lei 14.230/2021: improbidade exige dolo; a modalidade culposa foi extinta.' },
  { id: 'perturbacao-tranquilidade', padrao: /perturba[çc][ãa]o da tranquilidade/i, salvo: /14\.132|revogad|147-A/,
    nota: 'Art. 65 da LCP revogado pela Lei 14.132/2021 (stalking, art. 147-A CP).' },
  { id: 'juiz-garantias-suspenso', padrao: /juiz das garantias[^.]{0,120}(suspens|liminar)/i, salvo: /2023|julgou|constitucional|ADI 6298/i,
    nota: 'STF (ADIs 6298 e outras, ago/2023) validou o juiz das garantias com prazo de implantação.' },
  { id: 'estatuto-idoso-nome', padrao: /estatuto do idoso/i, salvo: /pessoa idosa|14\.423/i,
    nota: 'Lei 14.423/2022 renomeou para Estatuto da Pessoa Idosa.' },
  { id: 'maconha-crime-sem-tema-506', padrao: /(porte|portar|posse)[^.]{0,60}maconha[^.]{0,120}\b(é|configura|constitui) crime/i, salvo: /506|635\.659|2024|il[ií]cito administrativo/i,
    nota: 'STF, Tema 506 (2024): porte de maconha para consumo é ilícito administrativo, não crime.' },
  { id: 'lei-13967-vigente', padrao: /13\.967/, salvo: /6\.?595|inconstitucional/i,
    nota: 'Lei 13.967/2019 (fim da prisão disciplinar militar) foi declarada inconstitucional na ADI 6.595.' },
  { id: 'dl-667-lei-organica', padrao: /(decreto-lei|DL)\s*(n[ºo°.]*\s*)?667/i, salvo: /14\.751|substitu|revog|anterior|antig/i,
    nota: 'A Lei 14.751/2023 é a Lei Orgânica Nacional das PMs e CBMs.' },
  { id: 'cnh-20-pontos-antigo', padrao: /20 pontos[^.]{0,80}suspens/i, salvo: /30|40|14\.071|gravíssima/i,
    nota: 'Lei 14.071/2020: suspensão com 20, 30 ou 40 pontos conforme as infrações gravíssimas.' },
  { id: 'custodia-prazo-errado', padrao: /audi[êe]ncia de cust[óo]dia[^.]{0,80}\b(48|72) horas/i,
    nota: 'Audiência de custódia: até 24 horas após a prisão (art. 310 CPP).' },
  { id: 'cnh-validade-5-anos', padrao: /validade[^.]{0,40}(cnh|habilita[çc][ãa]o)[^.]{0,60}\b5 anos\b(?![^.]{0,60}(50|cinquenta))/i, salvo: /14\.071|10 anos/,
    nota: 'Lei 14.071/2020: CNH vale 10 anos (até 49), 5 (50–69) e 3 (70+).' },
]

function varrerLegislacao(area: string, id: string, texto: string) {
  if (!texto) return;
  for (const r of REGRAS_LEGAIS) {
    const m = texto.match(r.padrao);
    if (m && !(r.salvo && r.salvo.test(texto))) {
      const i = Math.max(0, (m.index ?? 0) - 60);
      add(area, `legislacao:${r.id}`, 'erro', id, `${r.nota} Trecho: "…${texto.slice(i, i + 200)}…"`);
    }
  }
}
const textoDe = (obj: unknown): string => JSON.stringify(obj ?? '');

// ---------------- Questões ----------------
const idsQuestoes = new Set<string>();
const porEnunciado = new Map<string, string>();
const letrasCE = new Set(['C', 'E']);
for (const q of QUESTOES_DATA) {
  if (idsQuestoes.has(q.id)) add('questoes', 'id-duplicado', 'erro', q.id, 'ID repetido');
  idsQuestoes.add(q.id);
  const gab = (q.gabaritoOficial || '').trim().toUpperCase();
  if (q.formato === 'MULTIPLA_ESCOLHA') {
    const alts = q.alternativas || [];
    const letras = alts.map(a => a.letra.trim().toUpperCase());
    if (alts.length < 4 || alts.length > 5) add('questoes', 'qtd-alternativas', 'erro', q.id, `${alts.length} alternativas`);
    if (new Set(letras).size !== letras.length) add('questoes', 'letra-repetida', 'erro', q.id, letras.join(','));
    if (!q.foiAnulada && !letras.includes(gab)) add('questoes', 'gabarito-fora-das-alternativas', 'erro', q.id, `gabarito ${gab} em ${letras.join('')}`);
    // Sem remover acentos: em questões de crase as alternativas diferem só por "à"/"a".
    const textos = alts.map(a => a.texto.toLowerCase().replace(/\s+/g, ' ').trim());
    if (textos.some(t => t.length === 0)) add('questoes', 'alternativa-vazia', 'erro', q.id, '');
    if (new Set(textos).size !== textos.length) add('questoes', 'alternativas-iguais', 'erro', q.id, '');
    if (q.justificativaAlternativas) {
      for (const k of Object.keys(q.justificativaAlternativas)) {
        if (!letras.includes(k.toUpperCase())) add('questoes', 'justificativa-letra-inexistente', 'alerta', q.id, k);
      }
    }
  } else if (q.formato === 'CERTO_ERRADO') {
    if (!q.foiAnulada && !letrasCE.has(gab)) add('questoes', 'gabarito-ce-invalido', 'erro', q.id, gab);
  }
  const exp = q.explicacao || '';
  if (exp.trim().length < 80) add('questoes', 'explicacao-curta', 'alerta', q.id, `${exp.trim().length} caracteres`);
  // explicação que afirma outra letra como correta
  const mExp = exp.match(/\b(?:gabarito|resposta correta|alternativa correta|correta [ée] a)\s*(?:oficial)?\s*[:\-–]?\s*(?:letra\s*)?\(?([A-E])\)?(?![a-zà-ú])/i);
  if (q.formato === 'MULTIPLA_ESCOLHA' && mExp && mExp[1].toUpperCase() !== gab && !q.foiAnulada) {
    add('questoes', 'explicacao-contradiz-gabarito', 'erro', q.id, `explicação cita ${mExp[1]}, gabarito ${gab}: ${mExp[0]}`);
  }
  if (q.formato === 'CERTO_ERRADO' && !q.foiAnulada) {
    const ini = norm(exp).slice(0, 40);
    if ((gab === 'C' && /^(errado|item errado|incorreto)/.test(ini)) || (gab === 'E' && /^(certo|item certo|correto)\b/.test(ini))) {
      add('questoes', 'explicacao-contradiz-gabarito', 'erro', q.id, `gabarito ${gab}, explicação começa "${exp.slice(0, 40)}"`);
    }
  }
  if (q.ano < 1990 || q.ano > 2027) add('questoes', 'ano-implausivel', 'erro', q.id, String(q.ano));
  if (!/^https:\/\//.test(q.fonteOficialUrl || '')) add('questoes', 'fonte-sem-https', 'alerta', q.id, q.fonteOficialUrl);
  const chave = norm(q.enunciado + (q.alternativas || []).map(a => a.texto).join('|'));
  const dono = porEnunciado.get(chave);
  if (dono) add('questoes', 'questao-duplicada', 'alerta', q.id, `igual a ${dono}`);
  else porEnunciado.set(chave, q.id);
  // Alternativas erradas e itens "Errado" são falsos de propósito: varre só o que a questão afirma como certo.
  const altCorreta = (q.alternativas || []).find(a => a.letra.trim().toUpperCase() === gab)?.texto ?? '';
  const enunciadoAfirmado = q.formato === 'CERTO_ERRADO' && gab === 'E' ? '' : q.enunciado;
  varrerLegislacao('questoes', q.id, `${enunciadoAfirmado} ${altCorreta} ${exp}`);
}

// ---------------- Teoria ----------------
const ASSINATURAS_MODELO: [string, RegExp][] = [
  ['mnemonico-falso', /Fixe a regra central de /],
  ['exemplo-modelo', /^Roteiro de Resolução em Prova — /],
  ['quiz-modelo', /Em nenhuma hipótese aplica-se |As regras de exceção prevalecem sem necessidade de fundamentação legal/],
  ['secao-enchimento', /Síntese Verticalizada e Checklist de Véspera|Guia de Prova Discursiva e Conexão Interdisciplinar|Aplicação Prática, Jurisprudência & Revisão Ativa para/],
  ['dicas-modelo', /Priorize na leitura final a literalidade de: |Chave de gabarito recorrente: /],
  ['tabela-modelo', /^Quadro Comparativo de Prova — /],
];
let topicos = 0;
const contagemModelo: Record<string, number> = {};
for (const modulo of TEORIA_COMPLETA_DATA) {
  for (const topico of modulo.topicos) {
    topicos++;
    const id = `${modulo.id}/${topico.id}`;
    const e = enriquecerTopicoTeoria(modulo, topico);
    const partes: Record<string, string> = {
      'mnemonico-falso': textoDe(e.mnemonicos),
      'exemplo-modelo': e.exemploAplicado?.titulo || '',
      'quiz-modelo': textoDe(e.miniQuizFixacao),
      'secao-enchimento': textoDe(e.secoesDoutrina.map(s => s.titulo)),
      'dicas-modelo': textoDe(e.dicasProva),
      'tabela-modelo': (e as { tabelaComparativa?: { titulo: string } }).tabelaComparativa?.titulo || '',
    };
    for (const [nome, re] of ASSINATURAS_MODELO) {
      if (re.test(partes[nome])) {
        contagemModelo[nome] = (contagemModelo[nome] || 0) + 1;
        add('teoria', `texto-de-modelo:${nome}`, 'erro', id, topico.titulo);
      }
    }
    const art = new Set(topico.artigosOuFundamentos.map(norm));
    if (e.jurisprudenciaVinculada.length > 0 && e.jurisprudenciaVinculada.every(j => art.has(norm(j)))) {
      add('teoria', 'jurisprudencia-e-artigo', 'erro', id, 'jurisprudência vinculada é cópia dos artigos');
    }
    for (const mq of e.miniQuizFixacao) {
      if (mq.corretaIndex < 0 || mq.corretaIndex >= mq.opcoes.length) add('teoria', 'quiz-indice-invalido', 'erro', id, mq.pergunta);
      // Sem remover acentos: em crase as opções diferem justamente por "à"/"a".
      if (new Set(mq.opcoes.map(o => o.toLowerCase().trim())).size !== mq.opcoes.length) add('teoria', 'quiz-opcoes-iguais', 'erro', id, mq.pergunta);
    }
    for (const p of e.pegadinhasComparadas) if (norm(p.certo) === norm(p.pegadinha)) add('teoria', 'pegadinha-igual-certo', 'erro', id, p.certo);
    for (const qid of topico.questoesRelacionadasIds || []) if (!idsQuestoes.has(qid)) add('teoria', 'questao-relacionada-inexistente', 'erro', id, qid);
    if (topico.resumoDoutrinario.trim().length < 400) add('teoria', 'resumo-curto', 'alerta', id, `${topico.resumoDoutrinario.length} caracteres`);
    varrerLegislacao('teoria', id, textoDe({ ...e, questoesRelacionadasIds: undefined }));
    if (/recomende-se/.test(textoDe(e))) add('teoria', 'portugues', 'erro', id, '"recomende-se" (correto: recomenda-se)');
  }
}

// ---------------- Mnemônicos (siglas vs. expansão) ----------------
function siglaConfere(sigla: string, expansao: string): boolean {
  const letras = sigla.replace(/[^A-Za-zÀ-ÿ]/g, '').toUpperCase();
  if (letras.length < 2 || letras.length > 12) return true; // não é acróstico
  const palavras = expansao.split(/[,;/+|–—\-]|\s+e\s+|\n/).map(p => p.trim()).filter(Boolean);
  const iniciais = palavras.map(p => p.replace(/^[^A-Za-zÀ-ÿ]+/, '')[0]?.toUpperCase() || '').join('');
  const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return semAcento(iniciais).startsWith(semAcento(letras)) || semAcento(iniciais) === semAcento(letras);
}
for (const [moduloId, central] of Object.entries(ESQUEMAS_MNEMONICOS_POR_MODULO)) {
  for (const m of central.mnemonicosAvancados) {
    if (!siglaConfere(m.sigla, m.expansao)) add('mnemonicos', 'sigla-nao-confere', 'alerta', `${moduloId}/${m.sigla}`, m.expansao);
    varrerLegislacao('mnemonicos', `${moduloId}/${m.sigla}`, textoDe(m));
  }
  for (const esq of central.esquemas) varrerLegislacao('esquemas', `${moduloId}/${esq.id}`, textoDe(esq));
}
for (const modulo of TEORIA_COMPLETA_DATA) for (const t of modulo.topicos) for (const m of t.mnemonicos || []) {
  if (!siglaConfere(m.sigla, m.significado)) add('mnemonicos', 'sigla-nao-confere', 'alerta', `${modulo.id}/${t.id}/${m.sigla}`, m.significado);
}

// ---------------- Discursivas ----------------
for (const d of CASOS_DISCURSIVOS) {
  const soma = d.criteriosAvaliacao.reduce((a, c) => a + c.pesoMaximo, 0);
  if (d.criteriosAvaliacao.length < 2) add('discursivas', 'poucos-criterios', 'erro', d.id, `${d.criteriosAvaliacao.length}`);
  if (soma <= 0) add('discursivas', 'peso-zero', 'erro', d.id, '');
  if (d.padraoRespostaOficial.trim().length < 300) add('discursivas', 'padrao-resposta-curto', 'alerta', d.id, `${d.padraoRespostaOficial.length}`);
  if (d.dicasRedacaoBanca.length === 0) add('discursivas', 'sem-dicas', 'alerta', d.id, '');
  varrerLegislacao('discursivas', d.id, textoDe(d));
}

// ---------------- Editais ----------------
const modulosTeoria = new Map(TEORIA_COMPLETA_DATA.map(m => [m.id, new Set(m.topicos.map(t => t.id))]));
const disciplinasQuestoes = new Set(QUESTOES_DATA.map(q => q.disciplinaId));
for (const c of CONCURSOS_DATA) {
  const disc = (c as { disciplinas?: { id: string; nome: string; peso: number; questoesQtd: number; topicos: { id: string; nome: string; incidenciaHistorica: number; teoriaModuloId?: string; teoriaTopicoId?: string; questoesDisciplinaId?: string }[] }[] }).disciplinas || [];
  if (disc.length === 0) add('editais', 'sem-disciplinas', 'erro', c.id, c.nome);
  for (const d of disc) {
    if (d.topicos.length === 0) add('editais', 'disciplina-sem-topicos', 'erro', `${c.id}/${d.id}`, d.nome);
    for (const t of d.topicos) {
      if (t.incidenciaHistorica < 0 || t.incidenciaHistorica > 100) add('editais', 'incidencia-fora-0-100', 'erro', `${c.id}/${t.id}`, String(t.incidenciaHistorica));
      if (t.teoriaModuloId && !modulosTeoria.has(t.teoriaModuloId)) add('editais', 'modulo-teoria-inexistente', 'erro', `${c.id}/${t.id}`, t.teoriaModuloId);
      if (t.teoriaModuloId && t.teoriaTopicoId && !modulosTeoria.get(t.teoriaModuloId)?.has(t.teoriaTopicoId)) add('editais', 'topico-teoria-inexistente', 'erro', `${c.id}/${t.id}`, `${t.teoriaModuloId}/${t.teoriaTopicoId}`);
      if (t.questoesDisciplinaId && !disciplinasQuestoes.has(t.questoesDisciplinaId)) add('editais', 'disciplina-questoes-inexistente', 'alerta', `${c.id}/${t.id}`, t.questoesDisciplinaId);
    }
  }
  // O conteúdo programático reproduz o edital publicado, que pode citar leis depois invalidadas.
  varrerLegislacao('editais', c.id, textoDe(c).replace(/13\.967\/2019/g, ''));
}

// ---------------- Cadernos, flashcards, jurisprudência, lei seca ----------------
for (const cad of CADERNOS_COMPLETOS_DATA as unknown as { id: string; questoes?: { id: string }[] }[]) {
  if (!cad.questoes || cad.questoes.length === 0) add('cadernos', 'caderno-vazio', 'erro', cad.id, '');
}
for (const f of FLASHCARDS_BANCO as unknown as { id: string; frente?: string; verso?: string; pergunta?: string; resposta?: string }[]) {
  const frente = f.frente ?? f.pergunta ?? '';
  const verso = f.verso ?? f.resposta ?? '';
  if (!frente.trim() || !verso.trim()) add('flashcards', 'flashcard-vazio', 'erro', f.id, '');
  else if (norm(frente) === norm(verso)) add('flashcards', 'frente-igual-verso', 'erro', f.id, frente);
  varrerLegislacao('flashcards', f.id, `${frente} ${verso}`);
}
for (const j of JURISPRUDENCIA_DATA as unknown as { id: string }[]) varrerLegislacao('jurisprudencia', j.id, textoDe(j));
for (const d of DIPLOMAS_LEI_SECA as unknown as { id: string; nome?: string }[]) varrerLegislacao('lei-seca', d.id, textoDe(d));

// ---------------- Relatório ----------------
const porRegra = new Map<string, { area: string; regra: string; severidade: Severidade; n: number; exemplos: string[] }>();
for (const a of achados) {
  const k = `${a.area}|${a.regra}|${a.severidade}`;
  const g = porRegra.get(k) ?? { area: a.area, regra: a.regra, severidade: a.severidade, n: 0, exemplos: [] };
  g.n++;
  if (g.exemplos.length < 3) g.exemplos.push(`${a.id}: ${a.detalhe}`);
  porRegra.set(k, g);
}
const grupos = [...porRegra.values()].sort((a, b) => (a.severidade === b.severidade ? b.n - a.n : a.severidade === 'erro' ? -1 : 1));
console.log(`Base: ${QUESTOES_DATA.length} questões · ${TEORIA_COMPLETA_DATA.length} módulos/${topicos} tópicos · ${CASOS_DISCURSIVOS.length} discursivas · ${CONCURSOS_DATA.length} carreiras · ${FLASHCARDS_BANCO.length} flashcards`);
for (const g of grupos) {
  console.log(`[${g.severidade.toUpperCase()}] ${g.area} · ${g.regra}: ${g.n}`);
  for (const e of g.exemplos) console.log(`    - ${e}`);
}
const erros = achados.filter(a => a.severidade === 'erro').length;
console.log(`TOTAL: ${erros} erro(s), ${achados.length - erros} alerta(s)`);
const iJson = process.argv.indexOf('--json');
if (iJson > 0) fs.writeFileSync(process.argv[iJson + 1], JSON.stringify(achados, null, 1));
if (process.argv.includes('--estrito') && erros > 0) process.exit(1);
