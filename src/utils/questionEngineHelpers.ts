import { ConcursoId, NivelDificuldade, Questao } from '../types';
import { DISCIPLINAS_CANONICAS_MAP } from '../data/disciplinasCanonicas';

export const BANCAS_PADRAO = [
  'CEBRASPE / CESPE',
  'FSADU - Fundação Sousândrade',
  'FGV',
  'FCC',
  'VUNESP',
  'IBFC',
  'IDECAN',
  'Instituto AOCP',
  'UEMA / PAES',
  'NUCEPE / UESPI',
  'IADES',
  'QUADRIX',
] as const;

export const TRANSITO_TODOS: ConcursoId[] = ['transito-imperatriz', 'transito-nacional', 'detran-sutran'];

export const TODAS_MILITARES: ConcursoId[] = [
  'pmma-soldado',
  'cfo-pmma',
  'cbmma-soldado',
  'pmto-soldado',
  'pmpi-soldado',
  'pmce-soldado',
];

export const TODAS_POLICIAS: ConcursoId[] = [
  'pcma-investigador',
  'pcto-investigador',
  'pf-agente',
  'pmma-soldado',
  'cfo-pmma',
  'cbmma-soldado',
  'pmto-soldado',
  'pmpi-soldado',
  'pmce-soldado',
  'policia-penal',
  'gmi-imperatriz',
];

export const TODAS_CARREIRAS: ConcursoId[] = [
  'pcma-investigador',
  'pcto-investigador',
  'gmi-imperatriz',
  'transito-imperatriz',
  'transito-nacional',
  'pmma-soldado',
  'cfo-pmma',
  'cbmma-soldado',
  'pmto-soldado',
  'pmpi-soldado',
  'pmce-soldado',
  'policia-penal',
  'pf-agente',
  'detran-sutran',
  'tec-enfermagem-imperatriz',
];

export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const FMT_REAIS = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const FMT_NUM_CACHE = new Map<number, Intl.NumberFormat>();

export function formatarReais(valor: number): string {
  return FMT_REAIS.format(valor);
}

export function formatarNum(valor: number, casas = 2): string {
  let fmt = FMT_NUM_CACHE.get(casas);
  if (!fmt) {
    fmt = new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: casas,
    });
    FMT_NUM_CACHE.set(casas, fmt);
  }
  return fmt.format(Number(valor.toFixed(casas)));
}

export interface ParamsMC {
  id: string;
  concursoAlvo: ConcursoId[];
  banca: string;
  concursoOrigem: string;
  cargoOrigem: string;
  ano: number;
  numeroOriginal: number;
  disciplinaId: string;
  topicoId: string;
  topicoNome: string;
  enunciado: string;
  corretaTexto: string;
  corretaJust: string;
  distratores: { texto: string; just: string }[];
  explicacao: string;
  conceitoChave: string;
  armadilha: string;
  estrategia: string;
  dificuldade: NivelDificuldade;
  fonteUrl: string;
  fonteNome: string;
}

export function criarMC(p: ParamsMC): Questao {
  const itens = [
    { texto: p.corretaTexto, just: `CORRETA. ${p.corretaJust}`, ehCorreta: true },
    ...p.distratores.map((d) => ({ texto: d.texto, just: `INCORRETA. ${d.just}`, ehCorreta: false })),
  ];
  const n = itens.length;
  let state = (hashStr(p.id) ^ 0x9e3779b9) >>> 0;
  if (state === 0) state = 0x6d2b79f5;
  for (let i = n - 1; i > 0; i--) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    const j = (state >>> 0) % (i + 1);
    const tmp = itens[i];
    itens[i] = itens[j];
    itens[j] = tmp;
  }
  const letras = ['A', 'B', 'C', 'D', 'E'].slice(0, n);
  let gabarito = 'A';
  const justificativaAlternativas: Record<string, string> = {};
  const alternativas = itens.map((it, idx) => {
    const letra = letras[idx];
    if (it.ehCorreta) gabarito = letra;
    justificativaAlternativas[letra] = it.just;
    return { letra, texto: it.texto };
  });

  return {
    id: p.id,
    tipo: 'INEDITA',
    concursoAlvo: p.concursoAlvo,
    formato: 'MULTIPLA_ESCOLHA',
    banca: p.banca,
    concursoOrigem: p.concursoOrigem,
    cargoOrigem: p.cargoOrigem,
    ano: p.ano,
    numeroOriginal: p.numeroOriginal,
    disciplinaId: p.disciplinaId,
    disciplinaNome: DISCIPLINAS_CANONICAS_MAP[p.disciplinaId] ?? p.disciplinaId,
    topicoId: p.topicoId,
    topicoNome: p.topicoNome,
    enunciado: p.enunciado,
    alternativas,
    gabaritoOficial: gabarito,
    explicacao: p.explicacao,
    justificativaAlternativas,
    conceitoChave: p.conceitoChave,
    padraoCobranca: `Treino calibrado no padrão ${p.banca}.`,
    padraoErroExplorado: p.armadilha,
    armadilhaIdentificada: p.armadilha,
    estrategiaResolucao: p.estrategia,
    nivelDificuldade: p.dificuldade,
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: p.fonteUrl,
    fonteNome: p.fonteNome,
  };
}

export interface ParamsCE {
  id: string;
  concursoAlvo: ConcursoId[];
  banca?: string;
  concursoOrigem: string;
  cargoOrigem: string;
  ano: number;
  numeroOriginal: number;
  disciplinaId: string;
  topicoId: string;
  topicoNome: string;
  enunciado: string;
  gabarito: 'C' | 'E';
  explicacao: string;
  justC: string;
  justE: string;
  conceitoChave: string;
  armadilha: string;
  estrategia: string;
  dificuldade: NivelDificuldade;
  fonteUrl: string;
  fonteNome: string;
}

export function criarCE(p: ParamsCE): Questao {
  return {
    id: p.id,
    tipo: 'INEDITA',
    concursoAlvo: p.concursoAlvo,
    formato: 'CERTO_ERRADO',
    banca: p.banca ?? 'CEBRASPE / CESPE',
    concursoOrigem: p.concursoOrigem,
    cargoOrigem: p.cargoOrigem,
    ano: p.ano,
    numeroOriginal: p.numeroOriginal,
    disciplinaId: p.disciplinaId,
    disciplinaNome: DISCIPLINAS_CANONICAS_MAP[p.disciplinaId] ?? p.disciplinaId,
    topicoId: p.topicoId,
    topicoNome: p.topicoNome,
    enunciado: p.enunciado,
    alternativas: [
      { letra: 'C', texto: 'Certo' },
      { letra: 'E', texto: 'Errado' },
    ],
    gabaritoOficial: p.gabarito,
    explicacao: p.explicacao,
    justificativaAlternativas: { C: p.justC, E: p.justE },
    conceitoChave: p.conceitoChave,
    padraoCobranca: 'Julgamento objetivo Certo/Errado no padrão CEBRASPE.',
    padraoErroExplorado: p.armadilha,
    armadilhaIdentificada: p.armadilha,
    estrategiaResolucao: p.estrategia,
    nivelDificuldade: p.dificuldade,
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: p.fonteUrl,
    fonteNome: p.fonteNome,
  };
}
