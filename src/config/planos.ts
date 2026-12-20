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
    subtitulo: 'Flexibilidade total para a reta final',
    precoTotalCentavos: 3990,
    precoTotalReais: 39.9,
    precoMensalEquivalente: 39.9,
    duracaoDias: 30,
    descontoPercentual: 0,
    beneficios: [
      'Acesso total a todos os 26 estados + DF (PM, CBM, CFO e PP)',
      'Forças Armadas (ESA, EEAR, EsPCEx, CFN), PRF e PF',
      '16 mil+ questões comentadas e Modo Imersivo',
      'Lei Seca grifada, Simulados cronometrados e TAF por UF',
    ],
  },
  {
    id: 'trimestral',
    nome: 'Trimestral',
    subtitulo: 'Ideal para o ciclo de um edital publicado',
    precoTotalCentavos: 8970,
    precoTotalReais: 89.7,
    precoMensalEquivalente: 29.9,
    duracaoDias: 90,
    descontoPercentual: 25,
    selo: '25% OFF',
    parcelamentoTexto: 'Pix ou cartão recorrente a cada 3 meses',
    beneficios: [
      'Tudo do plano Mensal com 25% de economia',
      'Gráficos de evolução temporal e ritmo por item',
      'Sincronização na nuvem entre celular e computador',
      'Novas atualizações de editais e bancas inclusas',
    ],
  },
  {
    id: 'anual',
    nome: 'Anual Militar Pro',
    subtitulo: 'Melhor custo-benefício até a aprovação',
    precoTotalCentavos: 23880,
    precoTotalReais: 238.8,
    precoMensalEquivalente: 19.9,
    duracaoDias: 365,
    descontoPercentual: 50,
    destaque: true,
    selo: 'Mais escolhido · 50% OFF',
    parcelamentoTexto: 'Pix ou cartão recorrente anual',
    beneficios: [
      '1 ano completo por menos de R$ 0,67 por dia',
      'Catálogo nacional completo: 149 carreiras em 27 UFs',
      'Cronograma adaptativo, Caderno de Erros e Patentes',
      'Prioridade em novos simulados, discursivas e bancas',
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
