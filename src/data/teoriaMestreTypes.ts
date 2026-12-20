import type { SecaoDoutrinaria } from './teoriaCompleta';

/**
 * Complemento doutrinário aditivo aplicado sobre qualquer tópico existente em
 * enriquecerTopicoTeoria(), preservando 100% do conteúdo curado anterior e
 * elevando profundidade, exceções, jurisprudência, divergências e pegadinhas.
 */
export interface ComplementoMestreTopico {
  secoesExtras: SecaoDoutrinaria[];
  pegadinhasExtras: {
    certo: string;
    pegadinha: string;
  }[];
  jurisprudenciaExtra?: string[];
  dicasExtras?: string[];
}
