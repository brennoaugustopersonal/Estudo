import type { Concurso, ConcursoId, DisciplinaEdital, TopicoEdital, UFBrasil } from '../types';
import { MAPA_MODULO_TEORIA_PARA_ESTUDO } from '../utils/editalLinks';
import { aulaDoTopico } from '../utils/indiceTeoria';
import { BLOCOS_EDITAL, type Bloco } from './blocosEdital';
import { ESTADOS_BRASIL_META, type EstadoBrasilMeta } from './brasilEstados';
import { EDITAIS_REFERENCIA, type EditalReferencia } from './editaisReferencia';

const DE_UF: Record<UFBrasil, string> = {
  AC: 'do Acre', AL: 'de Alagoas', AP: 'do Amapá', AM: 'do Amazonas', BA: 'da Bahia', CE: 'do Ceará',
  DF: 'do Distrito Federal', ES: 'do Espírito Santo', GO: 'de Goiás', MA: 'do Maranhão', MT: 'de Mato Grosso',
  MS: 'de Mato Grosso do Sul', MG: 'de Minas Gerais', PA: 'do Pará', PB: 'da Paraíba', PR: 'do Paraná',
  PE: 'de Pernambuco', PI: 'do Piauí', RJ: 'do Rio de Janeiro', RN: 'do Rio Grande do Norte',
  RS: 'do Rio Grande do Sul', RO: 'de Rondônia', RR: 'de Roraima', SC: 'de Santa Catarina', SP: 'de São Paulo',
  SE: 'de Sergipe', TO: 'do Tocantins',
};

const AULA_GEOHISTORIA: Partial<Record<UFBrasil, string>> = {
  AM: 'geo-amazonia-rondonia-amazonas', RO: 'geo-amazonia-rondonia-amazonas',
  GO: 'geo-goias-df-sergipe', DF: 'geo-goias-df-sergipe', SE: 'geo-goias-df-sergipe',
  PI: 'historia-geo-piaui', CE: 'historia-geo-ceara',
};

/** Aulas guardadas em módulo de outra carreira, cujas questões ficam em outra disciplina do banco. */
const DISCIPLINA_DA_AULA: Record<string, string> = {
  'lei-maria-da-penha-desarmamento': 'legislacao-especial',
  'cadeia-custodia-provas': 'dir-processual-penal',
};

type Familia = 'PM' | 'CBM' | 'CFO_PM' | 'CFO_CBM';

/** Blocos que mudam de estado para estado: lei de pessoal e história e geografia locais. */
function blocoEstadual(chave: string, estado?: EstadoBrasilMeta, familia?: Familia): Bloco | undefined {
  if (!estado) return undefined;
  const ehBombeiro = familia === 'CBM' || familia === 'CFO_CBM';
  const aulaDoEstado = estado.uf === 'MA' ? 'estatuto-pmma-6513' : `estatuto-militares-${estado.ufLower}`;
  // Sem o texto oficial da lei estadual em mãos, o tópico leva à aula da base comum, que indica qual lei ler.
  // O bombeiro de Goiás tem estatuto próprio, diferente do da PM.
  const temAulaPropria = Boolean(aulaDoTopico(aulaDoEstado)) && !(estado.uf === 'GO' && ehBombeiro);
  const aulaEstatuto = temAulaPropria ? aulaDoEstado : 'mil-estatuto-militares-6880';
  switch (chave) {
    case 'mil-estatuto':
    case 'cbm-cpm':
      return [
        `Estatuto e Legislação de Pessoal: ${ehBombeiro ? estado.estatutoCBM : estado.estatutoPM}`,
        aulaEstatuto,
        'Hierarquia, disciplina e ingresso|Valores, deveres e transgressões|Direitos, agregação, reserva, reforma e exclusão',
      ];
    case 'cbm-org-mt':
      return ['História e Organização do CBMMT', 'lei-organica-14751-2023', 'Origem e emancipação da corporação|Organização básica|Quadros e carreiras'];
    case 'geo-uf':
      return [
        `História e Geografia ${DE_UF[estado.uf]}`,
        AULA_GEOHISTORIA[estado.uf] ?? `geohistoria-${estado.ufLower}`,
        'Ocupação e formação histórica|Relevo, clima, vegetação e hidrografia|População, economia e atualidades',
      ];
  }
  return undefined;
}

function montarTopico(
  texto: string, indice: number, prefixo: string, disciplinaId: string, estado?: EstadoBrasilMeta, familia?: Familia
): TopicoEdital {
  const [chave, idAntigo] = texto.split('=');
  const bloco = blocoEstadual(chave, estado, familia) ?? (BLOCOS_EDITAL as Record<string, Bloco>)[chave];
  if (!bloco) throw new Error(`Bloco de edital desconhecido: ${chave}`);
  const [nome, aula, itens] = bloco;
  const entrada = aulaDoTopico(aula);
  if (!entrada) throw new Error(`Aula ${aula} do bloco ${chave} fora do índice de teoria`);
  return {
    id: idAntigo ?? `${prefixo}-${chave}`,
    nome: `${indice + 1}. ${nome}`,
    subitens: itens.split('|'),
    teoriaModuloId: entrada.moduloId,
    teoriaTopicoId: aula,
    questoesDisciplinaId: DISCIPLINA_DA_AULA[aula] ?? MAPA_MODULO_TEORIA_PARA_ESTUDO[entrada.moduloId]?.questoesDisciplinaId ?? disciplinaId,
  };
}

function montarDisciplinas(quadro: string[], prefixo: string, estado?: EstadoBrasilMeta, familia?: Familia): DisciplinaEdital[] {
  return quadro.map((linha) => {
    const [id, nome, questoes, peso, blocos] = linha.split('|');
    return {
      id,
      nome,
      peso: Number(peso),
      questoesQtd: Number(questoes),
      topicos: blocos.trim().split(/\s+/).map((b, i) => montarTopico(b, i, prefixo, id, estado, familia)),
    };
  });
}

const FORMATO = {
  CE: 'Certo / Errado com Penalidade',
  ME4: 'Múltipla Escolha (A, B, C, D)',
  ME5: 'Múltipla Escolha (A, B, C, D, E)',
} as const;

const LEIS_POR_BLOCO: [RegExp, string][] = [
  [/-const-/, 'Constituição Federal de 1988'],
  [/14751|pmma-lei-14751|lei-14751/, 'Lei Orgânica Nacional das PMs e dos CBMs (Lei nº 14.751/2023)'],
  [/-mil-cpm|14751-cpm/, 'Código Penal Militar (Decreto-Lei nº 1.001/1969)'],
  [/-mil-cppm/, 'Código de Processo Penal Militar (Decreto-Lei nº 1.002/1969)'],
  [/-penal-/, 'Código Penal (Decreto-Lei nº 2.848/1940)'],
  [/-cpp-/, 'Código de Processo Penal (Decreto-Lei nº 3.689/1941)'],
  [/defciv|defesa-civil/, 'Política Nacional de Proteção e Defesa Civil (Lei nº 12.608/2012)'],
  [/-ctb-/, 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)'],
  [/-adm-lic/, 'Lei de Licitações e Contratos (Lei nº 14.133/2021)'],
  [/-fin-4320/, 'Normas de Direito Financeiro (Lei nº 4.320/1964)'],
  [/-fin-lrf/, 'Lei de Responsabilidade Fiscal (LC nº 101/2000)'],
  [/-prev-rpps/, 'Normas gerais dos regimes próprios (Lei nº 9.717/1998)'],
  [/-atend/, 'Defesa do usuário do serviço público (Lei nº 13.460/2017)'],
  [/-rh-clt/, 'Consolidação das Leis do Trabalho'],
  [/-edu-ldb/, 'Diretrizes e Bases da Educação Nacional (Lei nº 9.394/1996)'],
  [/-edu-ppp/, 'Psicologia e Serviço Social na educação básica (Lei nº 13.935/2019)'],
  [/-edu-viol/, 'Proteção contra a violência escolar (Lei nº 14.811/2024)'],
  [/-ss-8662/, 'Regulamentação da profissão de assistente social (Lei nº 8.662/1993)'],
  [/-itz-(estat|prov|disc)|estatuto-imperatriz/, 'Estatuto do Servidor de Imperatriz (Lei Municipal nº 1.593/2015)'],
  [/lei-organica-imperatriz/, 'Lei Orgânica do Município de Imperatriz'],
  [/pj-lei-organica-14735/, 'Lei Orgânica Nacional das Polícias Civis (Lei nº 14.735/2023)'],
  [/pcto-estatuto-3461/, 'Estatuto dos Servidores da Polícia Civil do Tocantins (Lei TO nº 3.461/2019, com a Lei TO nº 4.653/2025)'],
  [/estatuto-pcma-8508/, 'Estatuto da Polícia Civil do Maranhão (Lei MA nº 8.508/2006)'],
  [/maranhao-6107/, 'Estatuto dos Servidores do Maranhão (Lei MA nº 6.107/1994)'],
  [/guardas-principios/, 'Estatuto Geral das Guardas Municipais (Lei nº 13.022/2014)'],
  [/susp-lei-13675/, 'Sistema Único de Segurança Pública (Lei nº 13.675/2018)'],
  [/lei-drogas-porte/, 'Lei de Drogas (Lei nº 11.343/2006)'],
  [/leg-desarmamento-10826|porte-arma-susp/, 'Estatuto do Desarmamento (Lei nº 10.826/2003)'],
  [/abuso-autoridade-13869/, 'Lei de Abuso de Autoridade (Lei nº 13.869/2019)'],
  [/tortura-racismo/, 'Lei de Tortura (Lei nº 9.455/1997) e Lei do Racismo (Lei nº 7.716/1989)'],
  [/crimes-hediondos-8072/, 'Lei dos Crimes Hediondos (Lei nº 8.072/1990)'],
  [/organizacoes-criminosas-12850/, 'Lei das Organizações Criminosas (Lei nº 12.850/2013)'],
  [/crime-organizado-15358/, 'Marco Legal do Combate ao Crime Organizado (Lei nº 15.358/2026)'],
  [/-lep-|lep-progressao-remicao/, 'Lei de Execução Penal (Lei nº 7.210/1984)'],
  [/pp-sistema-penitenciario-federal/, 'Presídios federais de segurança máxima (Lei nº 11.671/2008)'],
  [/pp-ma-lei-11342/, 'Polícia Penal do Maranhão (Lei MA nº 11.342/2020)'],
  [/lei-maria-da-penha/, 'Lei Maria da Penha (Lei nº 11.340/2006)'],
  [/leg-eca-ato/, 'Estatuto da Criança e do Adolescente (Lei nº 8.069/1990)'],
  [/amb-crimes-9605/, 'Lei de Crimes Ambientais (Lei nº 9.605/1998)'],
  [/invdig-marco-legal/, 'Marco Civil da Internet (Lei nº 12.965/2014) e LGPD (Lei nº 13.709/2018)'],
];

const leisCobradas = (disciplinas: DisciplinaEdital[], estatuto?: string): string[] => {
  const topicos = disciplinas.flatMap((d) => d.topicos);
  const leis = LEIS_POR_BLOCO.filter(([regra]) => topicos.some((t) => regra.test(`${t.id}|${t.teoriaTopicoId}`))).map(([, lei]) => lei);
  if (estatuto && topicos.some((t) => t.nome.includes('Estatuto e Legislação de Pessoal'))) leis.push(estatuto);
  return leis;
};

const lista = (itens: string[]) => (itens.length < 2 ? itens.join('') : `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}`);

/** Resumo tirado dos próprios números do quadro: quais matérias decidem a nota. */
function resumoDoQuadro(disciplinas: DisciplinaEdital[], formato: EditalReferencia['formato'], discursiva?: string): string {
  const pontos = (d: DisciplinaEdital) => d.questoesQtd * (d.valorQuestao ?? d.peso);
  const total = disciplinas.reduce((s, d) => s + pontos(d), 0);
  const maiores = [...disciplinas].sort((a, b) => pontos(b) - pontos(a)).slice(0, 3);
  const fatia = Math.round((maiores.reduce((s, d) => s + pontos(d), 0) / total) * 100);
  const unidade = formato === 'CE' ? 'itens Certo/Errado, com desconto por erro' : `questões de A a ${formato === 'ME4' ? 'D' : 'E'}, sem desconto por erro`;
  const partes = [`São ${unidade}.`];
  if (disciplinas.length > 3) partes.push(`${lista(maiores.map((d) => d.nome))} somam ${fatia}% dos pontos da objetiva.`);
  partes.push(discursiva ? `Também há prova escrita: ${discursiva.charAt(0).toLowerCase()}${discursiva.slice(1)}.` : '');
  return partes.filter(Boolean).join(' ');
}

export type Identidade = Pick<
  Concurso,
  'nome' | 'sigla' | 'orgao' | 'cargo' | 'linkPaginaOficial' | 'uf' | 'regiao' | 'categoria' | 'subcategoria' | 'destaque' | 'remuneracao' | 'situacao' | 'semTaf'
>;

/** Valor de cada questão na escala de 0 a 10 quando a nota é a média ponderada das provas. */
function aplicarMediaPonderada(disciplinas: DisciplinaEdital[]): DisciplinaEdital[] {
  const pesos = [...new Set(disciplinas.map((d) => d.peso))];
  const somaPesos = pesos.reduce((s, p) => s + p, 0);
  const questoes = (peso: number) => disciplinas.filter((d) => d.peso === peso).reduce((s, d) => s + d.questoesQtd, 0);
  return disciplinas.map((d) => ({ ...d, valorQuestao: (10 * d.peso) / somaPesos / questoes(d.peso) }));
}

export function montarConcurso(
  id: string, identidade: Identidade, ref: EditalReferencia, prefixo: string, estado?: EstadoBrasilMeta, familia?: Familia
): Concurso {
  const quadro = montarDisciplinas(ref.quadro, prefixo, estado, familia);
  const disciplinas = ref.mediaPonderada ? aplicarMediaPonderada(quadro) : quadro;
  const totalQuestoes = disciplinas.reduce((s, d) => s + d.questoesQtd, 0);
  const estatuto = familia === 'CBM' || familia === 'CFO_CBM' ? estado?.estatutoCBM : estado?.estatutoPM;
  return {
    ...identidade,
    id: id as ConcursoId,
    banca: ref.banca,
    bancaId: ref.bancaId,
    anoReferencia: Number(ref.ano),
    linkEdital: ref.fonteUrl,
    totalVagas: ref.vagas && (/\bvagas?\b/.test(ref.vagas) ? ref.vagas : `${ref.vagas} vagas`),
    escolaridade: ref.escolaridade ?? 'Confira no edital',
    formatoProva: FORMATO[ref.formato],
    regrasPontuacao: {
      totalQuestoes,
      pontuacaoMaxima: ref.pontos,
      temPenalizacaoErro: ref.formato === 'CE',
      fatorPenalizacao: ref.formato === 'CE' ? 1 : 0,
      notaMinimaAprovacao: ref.minimo ?? ref.pontos / 2,
      temDiscursiva: Boolean(ref.discursiva),
    },
    edital: {
      documento: ref.edital,
      regraMinima: ref.regraMinima,
      discursiva: ref.discursiva,
      duracao: ref.duracao,
      divisaoEstimada: ref.divisaoEstimada,
    },
    observacaoEdital: ref.observacao,
    resumoBanca: resumoDoQuadro(disciplinas, ref.formato, ref.discursiva),
    legislacaoPrincipal: leisCobradas(disciplinas, estatuto),
    disciplinas,
  };
}

const JURIDICO_CFO = [
  'constitucional|Direito Constitucional|9|1|const-princ const-5 const-nac const-org const-adm const-pod const-144 const-teoria',
  'dir-administrativo|Direito Administrativo|9|1|adm-atos adm-org adm-pod adm-lic adm-improb adm-ag adm-resp adm-proc',
  'dir-penal|Direito Penal|8|1|penal-lei penal-geral penal-ilic penal-conc penal-pena penal-vida penal-patr penal-adm',
  'dir-processual-penal|Direito Processual Penal|8|1|cpp-ip cpp-acao cpp-prisao cpp-prova cpp-comp cpp-rec',
  'legislacao-especial|Legislação Extravagante e Direitos Humanos|8|1|leg-drogas leg-armas leg-abuso leg-tortura leg-hediondos leg-orcrim leg-penha leg-eca leg-jecrim dh-trat',
  'direito-militar|Direito Penal Militar e Processual Penal Militar|10|1|mil-cpm mil-cpm-esp mil-cpm-disc mil-cppm mil-cppm-caut',
  'direito-militar-estadual|Legislação Institucional|8|1|mil-estatuto mil-14751',
];

/** Quadros usados quando nenhum edital da carreira foi localizado: matérias mais comuns da mesma carreira em outros estados. */
const MODELOS: Record<Familia, string[]> = {
  PM: [
    'portugues|Língua Portuguesa|14|1|port-interp port-tipos port-ortog port-morf port-sint port-pont port-gram port-conc port-reg port-sem geo-red',
    'raciocinio-logico|Raciocínio Lógico e Matemática|8|1|rlm-logica rlm-neg rlm-arg rlm-conj rlm-mat rlm-comb',
    'informatica|Informática|6|1|inf-so inf-off inf-plan inf-net inf-seg',
    'constitucional|Direito Constitucional|6|1|const-princ const-5 const-nac const-org const-adm const-144',
    'dir-administrativo|Direito Administrativo|4|1|adm-atos adm-pod adm-improb adm-resp',
    'dir-penal|Direito Penal|5|1|penal-lei penal-geral penal-ilic penal-vida penal-patr penal-adm',
    'dir-processual-penal|Direito Processual Penal|3|1|cpp-ip cpp-prisao cpp-prova',
    'legislacao-especial|Legislação Extravagante e Direitos Humanos|5|1|leg-drogas leg-armas leg-abuso leg-tortura leg-penha leg-eca dh-trat',
    'direito-militar|Direito Penal Militar|4|1|mil-cpm mil-cpm-esp mil-cppm',
    'direito-militar-estadual|Legislação Institucional|5|1|mil-estatuto mil-14751',
  ],
  CBM: [
    'portugues|Língua Portuguesa|12|1|port-interp port-tipos port-ortog port-morf port-sint port-pont port-gram port-conc port-reg port-sem geo-red',
    'matematica-militar|Matemática e Raciocínio Lógico|10|1|mat-basica rlm-mat rlm-conj rlm-comb mat-func mat-geo rlm-logica',
    'fisica-militar|Física|8|1|fis-mec fis-termo fis-hidro',
    'quimica-militar|Química|8|1|qui-atom qui-comb qui-perig qui-org',
    'biologia|Biologia|4|1|bio-cel bio-eco',
    'constitucional|Noções de Direito|4|1|const-5 const-adm const-144 adm-atos adm-pod',
    'direito-militar-estadual|Legislação Institucional|6|1|cbm-cpm cbm-leg-14751',
    'aph-incendio|Atividade Bombeiro Militar|8|1|cbm-fogo cbm-aph cbm-defciv cbm-sci',
  ],
  CFO_PM: [
    'portugues|Língua Portuguesa e Redação|12|1|port-interp port-tipos port-ortog port-morf port-sint port-pont port-gram port-conc port-reg port-sem geo-red',
    'raciocinio-logico|Raciocínio Lógico|4|1|rlm-logica rlm-neg rlm-arg rlm-conj rlm-comb',
    'informatica|Informática|4|1|inf-so inf-off inf-plan inf-net inf-seg',
    ...JURIDICO_CFO,
  ],
  CFO_CBM: [
    'portugues|Língua Portuguesa e Redação|12|1|port-interp port-tipos port-ortog port-morf port-sint port-pont port-gram port-conc port-reg port-sem geo-red',
    'lingua-estrangeira|Língua Inglesa|4|1|ing-read ing-gram',
    'matematica-militar|Matemática e Raciocínio Lógico|12|1|mat-basica rlm-mat rlm-comb mat-func mat-geo mat-matriz rlm-logica',
    'fisica-militar|Física|10|1|fis-mec fis-termo fis-hidro fis-opt fis-mag',
    'quimica-militar|Química|10|1|qui-atom qui-comb qui-perig qui-org qui-term',
    'biologia|Biologia|5|1|bio-cel bio-gen bio-eco',
    'constitucional|Noções de Direito|6|1|const-5 const-adm const-144 adm-atos adm-pod adm-lic adm-improb',
    'direito-militar-estadual|Legislação Institucional|6|1|mil-estatuto mil-14751',
    'aph-incendio|Atividade Bombeiro Militar|5|1|cbm-fogo cbm-aph cbm-defciv',
  ],
};

const FAMILIAS: { familia: Familia; id: (e: EstadoBrasilMeta) => string; prefixo: (e: EstadoBrasilMeta) => string }[] = [
  { familia: 'PM', id: (e) => `pm${e.ufLower}-soldado`, prefixo: (e) => `pm-${e.ufLower}` },
  { familia: 'CBM', id: (e) => `cbm${e.ufLower}-soldado`, prefixo: (e) => `cbm-${e.ufLower}` },
  { familia: 'CFO_PM', id: (e) => `cfo-pm${e.ufLower}`, prefixo: (e) => `cfo-pm-${e.ufLower}` },
  { familia: 'CFO_CBM', id: (e) => `cfo-cbm${e.ufLower}`, prefixo: (e) => `cfo-cbm-${e.ufLower}` },
];

function identidadeEstadual(estado: EstadoBrasilMeta, familia: Familia): Identidade {
  const de = DE_UF[estado.uf];
  const base = { uf: estado.uf, regiao: estado.regiao, destaque: familia === 'CFO_CBM' ? undefined : estado.destaque };
  const pm = { linkPaginaOficial: estado.linkPM };
  const cbm = { linkPaginaOficial: estado.linkCBM };
  switch (familia) {
    case 'PM':
      return { ...base, ...pm, nome: `Polícia Militar ${de}`, sigla: estado.siglaPM, orgao: `Polícia Militar ${de} (${estado.siglaPM})`, cargo: 'Soldado PM', categoria: 'PM', subcategoria: 'Praça · Soldado PM' };
    case 'CBM':
      return { ...base, ...cbm, nome: `Corpo de Bombeiros Militar ${de}`, sigla: estado.siglaCBM, orgao: `Corpo de Bombeiros Militar ${de} (${estado.siglaCBM})`, cargo: 'Soldado BM', categoria: 'CBM', subcategoria: 'Praça · Soldado Bombeiro' };
    case 'CFO_PM':
      return { ...base, ...pm, nome: `CFO ${estado.siglaPM}: Oficial da Polícia Militar ${de}`, sigla: `CFO-${estado.siglaPM}`, orgao: `Polícia Militar ${de} (${estado.siglaPM})`, cargo: 'Cadete / Oficial PM', categoria: 'CFO', subcategoria: 'Oficial · CFO PM' };
    case 'CFO_CBM':
      return { ...base, ...cbm, nome: `CFO ${estado.siglaCBM}: Oficial do Corpo de Bombeiros Militar ${de}`, sigla: `CFO-${estado.siglaCBM}`, orgao: `Corpo de Bombeiros Militar ${de} (${estado.siglaCBM})`, cargo: 'Cadete / Oficial BM', categoria: 'CFO', subcategoria: 'Oficial · CFO Bombeiro' };
  }
}

/** Sem edital próprio, banca e formato vêm do edital mais próximo do mesmo estado, e a tela avisa. */
function modeloDeReferencia(estado: EstadoBrasilMeta, familia: Familia): Concurso {
  const irmaos = FAMILIAS.map((f) => ({ ...f, idIrmao: f.id(estado) })).filter((f) => EDITAIS_REFERENCIA[f.idIrmao]);
  const mesmaCorporacao = (f: Familia) => f.endsWith('CBM') === familia.endsWith('CBM');
  const irmao = irmaos.find((f) => mesmaCorporacao(f.familia)) ?? irmaos[0];
  const base = EDITAIS_REFERENCIA[irmao.idIrmao];
  const alvo = FAMILIAS.find((f) => f.familia === familia)!;
  const identidade = identidadeEstadual(estado, familia);
  const quadro = MODELOS[familia];
  const pontos = quadro.reduce((s, l) => s + Number(l.split('|')[2]), 0);
  const concurso = montarConcurso(
    alvo.id(estado),
    identidade,
    { banca: base.banca, bancaId: base.bancaId, ano: base.ano, edital: base.edital, fonteUrl: identidade.linkPaginaOficial, formato: base.formato, pontos, discursiva: 'Redação', quadro },
    alvo.prefixo(estado),
    estado,
    familia
  );
  return {
    ...concurso,
    anoReferencia: undefined,
    edital: undefined,
    escolaridade: 'Confira no edital quando sair',
    modeloReferencia: `Não localizamos edital desta carreira. As matérias e os números abaixo são um modelo do app, montado com o que a mesma carreira cobra em outros estados. A banca (${base.banca}) e o formato vêm do último edital localizado no estado: ${identidadeEstadual(estado, irmao.familia).sigla} ${base.ano}.`,
  };
}

const FORCAS_ARMADAS: [id: string, prefixo: string, identidade: Identidade][] = [
  ['esa-sargento', 'esa', { nome: 'ESA: Escola de Sargentos das Armas (Exército Brasileiro)', sigla: 'ESA', orgao: 'Exército Brasileiro (DECEx / ESA)', cargo: 'Sargento de Carreira (Área Geral / Combatente)', linkPaginaOficial: 'https://esa.eb.mil.br', uf: 'BR', regiao: 'Nacional', categoria: 'FORCAS_ARMADAS', subcategoria: 'Sargento · Exército', destaque: true }],
  ['eear-sargento', 'eear', { nome: 'EEAR: Escola de Especialistas de Aeronáutica', sigla: 'EEAR', orgao: 'Força Aérea Brasileira (EEAR)', cargo: 'Sargento Especialista (CFS)', linkPaginaOficial: 'https://ingresso.eear.aer.mil.br', uf: 'BR', regiao: 'Nacional', categoria: 'FORCAS_ARMADAS', subcategoria: 'Sargento · Aeronáutica', destaque: true }],
  ['espcex-cadete', 'espcex', { nome: 'EsPCEx: Escola Preparatória de Cadetes do Exército', sigla: 'EsPCEx', orgao: 'Exército Brasileiro (DECEx / EsPCEx)', cargo: 'Cadete do Exército', linkPaginaOficial: 'https://www.espcex.eb.mil.br', uf: 'BR', regiao: 'Nacional', categoria: 'FORCAS_ARMADAS', subcategoria: 'Oficial · Exército', destaque: true }],
  ['cfn-fuzileiro', 'cfn', { nome: 'CFN: Corpo de Fuzileiros Navais (Marinha do Brasil)', sigla: 'CFN', orgao: 'Marinha do Brasil (CPesFN)', cargo: 'Soldado Fuzileiro Naval', linkPaginaOficial: 'https://www.marinha.mil.br/cgcfn', uf: 'BR', regiao: 'Nacional', categoria: 'FORCAS_ARMADAS', subcategoria: 'Praça · Marinha', destaque: true }],
];

export const CARREIRAS_MILITARES_DATA: Concurso[] = [
  ...FORCAS_ARMADAS.map(([id, prefixo, identidade]) => montarConcurso(id, identidade, EDITAIS_REFERENCIA[id], prefixo)),
  ...ESTADOS_BRASIL_META.flatMap((estado) =>
    FAMILIAS.map(({ familia, id, prefixo }) => {
      const ref = EDITAIS_REFERENCIA[id(estado)];
      return ref
        ? montarConcurso(id(estado), identidadeEstadual(estado, familia), ref, prefixo(estado), estado, familia)
        : modeloDeReferencia(estado, familia);
    })
  ),
];

export const IDS_CARREIRAS_MILITARES: ReadonlySet<string> = new Set(CARREIRAS_MILITARES_DATA.map((c) => c.id));
