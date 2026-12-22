import type { TopicoTeoriaItem } from '../teoriaCompleta';

/**
 * Formato compacto das aulas escritas a partir dos assuntos mais cobrados nas provas oficiais.
 * Cada campo vira o campo correspondente de `TopicoTeoriaItem`; nada é gerado automaticamente.
 */
export interface RoteiroAula {
  id: string;
  titulo: string;
  subtitulo: string;
  base: string[];
  resumo: string;
  /** [título, conteúdo, pontos-chave?] */
  secoes: [string, string, string[]?][];
  tabela: { titulo: string; colunas: string[]; linhas: string[][] };
  /** [sigla, significado, aplicação] */
  mnemonicos: [string, string, string][];
  dicas: string[];
  /** [certo, pegadinha] */
  pegadinhas: [string, string][];
  armadilha: string;
  exemplo: { titulo: string; cenario: string; passos: string[]; conclusao: string };
  jurisprudencia?: string[];
  /** [pergunta, opções, índice da correta, explicação] */
  quiz: [string, string[], number, string][];
  disciplina: string;
  lei?: string;
  leiBusca?: string;
}

export function aula(r: RoteiroAula): TopicoTeoriaItem {
  return {
    id: r.id,
    titulo: r.titulo,
    subtitulo: r.subtitulo,
    artigosOuFundamentos: r.base,
    resumoDoutrinario: r.resumo,
    secoesDoutrina: r.secoes.map(([titulo, conteudo, pontosChave], i) => ({
      titulo: `${i + 1}. ${titulo}`,
      conteudo,
      pontosChave,
    })),
    tabelaComparativa: r.tabela,
    mnemonicos: r.mnemonicos.map(([sigla, significado, aplicacao]) => ({ sigla, significado, aplicacao })),
    dicasProva: r.dicas,
    pegadinhasComparadas: r.pegadinhas.map(([certo, pegadinha]) => ({ certo, pegadinha })),
    armadilhaBanca: r.armadilha,
    exemploAplicado: {
      titulo: r.exemplo.titulo,
      cenario: r.exemplo.cenario,
      analisePassoAPasso: r.exemplo.passos,
      conclusaoBanca: r.exemplo.conclusao,
    },
    jurisprudenciaVinculada: r.jurisprudencia,
    miniQuizFixacao: r.quiz.map(([pergunta, opcoes, corretaIndex, explicacao]) => ({
      pergunta,
      opcoes,
      corretaIndex,
      explicacao,
    })),
    questoesRelacionadasIds: [],
    questoesDisciplinaId: r.disciplina,
    leiSecaDiplomaId: r.lei,
    leiSecaBusca: r.leiBusca,
  };
}
