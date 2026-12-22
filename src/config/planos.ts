import { ACERVO, numero } from './numeros';

export type PlanoAssinaturaId = 'mensal' | 'trimestral' | 'anual';

export interface PlanoAssinaturaConfig {
  id: PlanoAssinaturaId;
  nome: string;
  subtitulo: string;
  precoTotalCentavos: number;
  precoTotalReais: number;
  precoMensalEquivalente: number;
  duracaoDias: number;
  descontoPercentual: number;
  destaque?: boolean;
  selo?: string;
  parcelamentoTexto?: string;
  beneficios: string[];
}

export const TRIAL_DIAS = 7;

export const CARREIRAS_MILITARES_IDS = [
  'esa-sargento',
  'eear-sargento',
  'espcex-cadete',
  'cfn-fuzileiro',
  'prf-policial',
  'pf-agente',
  'pmma-soldado',
  'cfo-pmma',
  'cbmma-soldado',
  'pmsp-soldado',
  'pmmg-soldado',
  'pmerj-soldado',
  'pmba-soldado',
  'pmpr-soldado',
  'pmrs-soldado',
  'pmdf-soldado',
  'pmto-soldado',
  'pmpi-soldado',
  'pmce-soldado',
] as const;

export const PLANOS_ASSINATURA: PlanoAssinaturaConfig[] = [
  {
    id: 'mensal',
    nome: 'Mensal',
    subtitulo: 'Para começar ou para a reta final',
    precoTotalCentavos: 3990,
    precoTotalReais: 39.9,
    precoMensalEquivalente: 39.9,
    duracaoDias: 30,
    descontoPercentual: 0,
    beneficios: [
      `Acesso completo às ${ACERVO.carreiras} carreiras`,
      `${numero(ACERVO.questoesOficiais)} questões de provas oficiais e ${numero(ACERVO.questoesTreino)} de treino`,
      'Teoria, lei seca, simulados, discursivas e revisão',
    ],
  },
  {
    id: 'trimestral',
    nome: 'Trimestral',
    subtitulo: 'Para o ciclo de um edital publicado',
    precoTotalCentavos: 8970,
    precoTotalReais: 89.7,
    precoMensalEquivalente: 29.9,
    duracaoDias: 90,
    descontoPercentual: 25,
    selo: '25% OFF',
    parcelamentoTexto: 'Pix ou cartão recorrente a cada 3 meses',
    beneficios: [
      'O mesmo acesso completo do Mensal',
      'Três meses com 25% de desconto',
      'Uma cobrança por trimestre',
    ],
  },
  {
    id: 'anual',
    nome: 'Anual Militar Pro',
    subtitulo: 'O menor valor por mês',
    precoTotalCentavos: 23880,
    precoTotalReais: 238.8,
    precoMensalEquivalente: 19.9,
    duracaoDias: 365,
    descontoPercentual: 50,
    destaque: true,
    selo: '50% OFF',
    parcelamentoTexto: 'Pix ou cartão recorrente anual',
    beneficios: [
      'O mesmo acesso completo do Mensal',
      'Um ano com 50% de desconto, menos de R$ 0,67 por dia',
      'Uma cobrança por ano',
    ],
  },
];

export const MAPA_PLANOS: Record<PlanoAssinaturaId, PlanoAssinaturaConfig> = {
  mensal: PLANOS_ASSINATURA[0],
  trimestral: PLANOS_ASSINATURA[1],
  anual: PLANOS_ASSINATURA[2],
};

export function formatarBRL(valorReais: number): string {
  return valorReais.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
