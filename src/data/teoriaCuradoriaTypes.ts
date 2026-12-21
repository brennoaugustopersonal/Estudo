import type { MiniQuestaoFixacao, SecaoDoutrinaria } from './teoriaCompleta';

/**
 * Conteúdo curado manualmente para completar tópicos de teoria sem recorrer a texto de modelo.
 * Cada campo só é usado quando o próprio tópico (ou o aprofundamento curado) não o traz.
 */
export interface CuradoriaTopicoTeoria {
  tabelaComparativa?: { titulo: string; colunas: string[]; linhas: string[][] };
  dicasProva?: string[];
  mnemonicos?: { sigla: string; significado: string; aplicacao: string }[];
  miniQuizFixacao?: MiniQuestaoFixacao[];
  /** Seções doutrinárias adicionais, escritas para o tópico (nunca geradas). */
  secoesExtras?: SecaoDoutrinaria[];
  /** Precedentes e súmulas reais. Tópicos técnicos (exatas, ciências) não têm jurisprudência. */
  jurisprudenciaVinculada?: string[];
}
