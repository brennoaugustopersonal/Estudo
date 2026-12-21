export interface MetasEstudo {
  metaQuestoesDiaria: number;
  metaLicoesDiaria: number;
  diasMetaSemanal: number;
  /** Meta semanal escolhida pelo aluno (onboarding); evita arredondar 100 → 98 ao converter da diária. */
  metaQuestoesSemanal?: number;
}

export interface ProgressoDiario {
  data: string; // YYYY-MM-DD
  diaSemanaIndex: number; // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
  diaSemanaRotulo: string; // 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'
  questoesResolvidas: number;
  questoesAcertos: number;
  licoesCompletadas: number;
  atingiuMetaQuestoes: boolean;
  atingiuMetaLicoes: boolean;
  atingiuMetaCompleta: boolean;
  isHoje: boolean;
}

export interface ProgressoMetasSemanais {
  metas: MetasEstudo;
  // Progresso Diário (Hoje)
  questoesHoje: number;
  licoesHoje: number;
  percentualQuestoesHoje: number;
  percentualLicoesHoje: number;
  metaHojeBatida: boolean;

  // Progresso Semanal
  inicioSemana: string;
  fimSemana: string;
  diasDaSemana: ProgressoDiario[];
  diasComMetasBatidasSemana: number;
  percentualDiasSemana: number;

  questoesTotalSemana: number;
  questoesMetaSemanalTotal: number;
  percentualQuestoesSemana: number;

  licoesTotalSemana: number;
  licoesMetaSemanalTotal: number;
  percentualLicoesSemana: number;

  streakAtualDias: number;
}
