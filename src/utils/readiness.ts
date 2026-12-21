/**
 * Motor de cálculo de Prontidão de Preparação (Readiness Score).
 * 
 * Regra inegociável: Não declare que o aluno domina um tópico apenas porque concluiu sua leitura.
 * Não prometa garantir 100% de aprovação. O índice mede a prontidão metodológica baseada
 * em evidências: cobertura do edital, percentual de acertos ponderado por dificuldade,
 * retenção em revisões espaçadas e tempo médio.
 */

export interface DadosProntidaoEntrada {
  totalTopicosEdital: number;
  topicosLidos: number;
  topicosPraticados: number;
  topicosRevisados: number;
  topicosDominados: number;
  questoesTotaisResolvidas: number;
  questoesAcertadas: number;
  questoesDificeisResolvidas: number;
  questoesDificeisAcertadas: number;
  simuladosCompletados: number;
}

export interface ResultadoProntidao {
  indiceGeralProntidao: number; // 0 a 100%
  nivelClassificacao: 'Iniciante' | 'Em Construção' | 'Intermediário Consolidado' | 'Competitivo' | 'Altamente Preparado';
  coberturaEditalPercentual: number;
  taxaAproveitamentoGeral: number;
  taxaAproveitamentoQuestoesDificeis: number;
  estabilidadeRetencao: number;
  grauConfiancaEstatistica: 'Baixo (dados preliminares)' | 'Médio (amostra regular)' | 'Alto (amostra representativa)';
  diagnosticoPedagogico: string;
  proximosPassosPrioritarios: string[];
  limitesEstimativaAviso: string;
}

export function calcularProntidaoPreparacao(dados: DadosProntidaoEntrada): ResultadoProntidao {
  const totalTopicos = Math.max(1, dados.totalTopicosEdital);

  // 1. Cobertura efetiva: Leitura vale 10%, Prática 30%, Revisão 30%, Domínio 30%
  const pontosCobertura =
    (dados.topicosLidos * 0.1 +
      dados.topicosPraticados * 0.3 +
      dados.topicosRevisados * 0.3 +
      dados.topicosDominados * 0.3) / totalTopicos;
  const coberturaEditalPercentual = Math.min(100, Math.round(pontosCobertura * 1000) / 10);

  // 2. Taxa de acerto geral ponderada pelo tamanho da amostra (mínimo de 30 questões para peso integral)
  const fatorMaturidadeAmostra = Math.min(1.0, dados.questoesTotaisResolvidas / 30);
  const taxaAproveitamentoBruta = dados.questoesTotaisResolvidas > 0
    ? Math.round((dados.questoesAcertadas / dados.questoesTotaisResolvidas) * 1000) / 10
    : 0;
  const taxaAproveitamentoGeral = Math.round(taxaAproveitamentoBruta * fatorMaturidadeAmostra * 10) / 10;

  // 3. Taxa em questões difíceis ponderada
  const taxaAproveitamentoDificeisBruta = dados.questoesDificeisResolvidas > 0
    ? Math.round((dados.questoesDificeisAcertadas / dados.questoesDificeisResolvidas) * 1000) / 10
    : 0;
  const taxaAproveitamentoQuestoesDificeis = Math.round(taxaAproveitamentoDificeisBruta * fatorMaturidadeAmostra * 10) / 10;

  // 4. Estabilidade de retenção (contagens cumulativas: DOMINADO já integra REVISADO)
  const revisadosOuDominados = Math.max(dados.topicosRevisados, dados.topicosDominados);
  const estabilidadeRetencao = totalTopicos > 0
    ? Math.min(100, Math.round((revisadosOuDominados / totalTopicos) * 100))
    : 0;

  // 5. Cálculo do Índice Geral Ponderado
  // Cobertura do Edital: 45%, Aproveitamento Consolidado: 35%, Questões Difíceis: 15%, Simulados: 5%
  const bonusSimulados = Math.min(5, dados.simuladosCompletados * 1.5);
  const scoreBase =
    (coberturaEditalPercentual * 0.45) +
    (taxaAproveitamentoGeral * 0.35) +
    (taxaAproveitamentoQuestoesDificeis * 0.15) +
    bonusSimulados;

  const indiceGeralProntidao = Math.min(100, Math.max(0, Math.round(scoreBase * 10) / 10));

  // Nível
  let nivelClassificacao: ResultadoProntidao['nivelClassificacao'] = 'Iniciante';
  if (indiceGeralProntidao >= 85) {
    nivelClassificacao = 'Altamente Preparado';
  } else if (indiceGeralProntidao >= 70) {
    nivelClassificacao = 'Competitivo';
  } else if (indiceGeralProntidao >= 50) {
    nivelClassificacao = 'Intermediário Consolidado';
  } else if (indiceGeralProntidao >= 25) {
    nivelClassificacao = 'Em Construção';
  }

  // Grau de confiança na amostra
  let grauConfiancaEstatistica: ResultadoProntidao['grauConfiancaEstatistica'] = 'Baixo (dados preliminares)';
  if (dados.questoesTotaisResolvidas >= 150 && dados.simuladosCompletados >= 3) {
    grauConfiancaEstatistica = 'Alto (amostra representativa)';
  } else if (dados.questoesTotaisResolvidas >= 40) {
    grauConfiancaEstatistica = 'Médio (amostra regular)';
  }

  const proximosPassosPrioritarios: string[] = [];
  if (dados.topicosLidos > dados.topicosPraticados) {
    proximosPassosPrioritarios.push('Resolver questões dos tópicos lidos para fixação prática imediata.');
  }
  if (taxaAproveitamentoQuestoesDificeis < 50 && dados.questoesDificeisResolvidas > 0) {
    proximosPassosPrioritarios.push('Analisar o padrão de distratores da banca nas questões de nível difícil.');
  }
  if (dados.simuladosCompletados < 2) {
    proximosPassosPrioritarios.push('Realizar simulação completa com controle de tempo oficial de prova.');
  }
  if (proximosPassosPrioritarios.length === 0) {
    proximosPassosPrioritarios.push('Manter fila de revisão espaçada ativa para evitar esquecimento dos tópicos dominados.');
  }

  const diagnosticoPedagogico = `O aluno apresenta ${coberturaEditalPercentual}% de cobertura ponderada do edital, com aproveitamento global de ${taxaAproveitamentoGeral}%. Classificação atual: ${nivelClassificacao}.`;

  const limitesEstimativaAviso =
    'Aviso metodológico: Este índice mede a prontidão técnica e a cobertura dos tópicos estudados na plataforma. Não constitui garantia de aprovação futura, pois o resultado em prova depende de fatores subjetivos, concorrência e variantes do caderno oficial.';

  return {
    indiceGeralProntidao,
    nivelClassificacao,
    coberturaEditalPercentual,
    taxaAproveitamentoGeral,
    taxaAproveitamentoQuestoesDificeis,
    estabilidadeRetencao,
    grauConfiancaEstatistica,
    diagnosticoPedagogico,
    proximosPassosPrioritarios,
    limitesEstimativaAviso,
  };
}

export interface ContagemTopicosEdital {
  totalTopicosEdital: number;
  topicosLidos: number;
  topicosPraticados: number;
  topicosRevisados: number;
  topicosDominados: number;
  topicosAvancadosUnicos: number;
}

/**
 * Converte o mapa de status único por tópico (LIDO | PRATICADO | REVISADO | DOMINADO)
 * em contagens cumulativas restritas aos tópicos do edital ativo, alinhadas com a fórmula
 * de calcularProntidaoPreparacao (onde DOMINADO também conta como LIDO, PRATICADO e REVISADO).
 */
export function contarTopicosCumulativosEdital(
  idsTopicosEdital: string[],
  topicosEstudados: Record<string, string | undefined>
): ContagemTopicosEdital {
  const unicos = Array.from(new Set(idsTopicosEdital));
  let topicosLidos = 0;
  let topicosPraticados = 0;
  let topicosRevisados = 0;
  let topicosDominados = 0;
  let topicosAvancadosUnicos = 0;

  for (const id of unicos) {
    const status = topicosEstudados[id];
    if (!status) continue;
    if (status === 'DOMINADO') {
      topicosLidos++;
      topicosPraticados++;
      topicosRevisados++;
      topicosDominados++;
      topicosAvancadosUnicos++;
    } else if (status === 'REVISADO') {
      topicosLidos++;
      topicosPraticados++;
      topicosRevisados++;
      topicosAvancadosUnicos++;
    } else if (status === 'PRATICADO') {
      topicosLidos++;
      topicosPraticados++;
      topicosAvancadosUnicos++;
    } else if (status === 'LIDO') {
      topicosLidos++;
    }
  }

  return {
    totalTopicosEdital: unicos.length,
    topicosLidos,
    topicosPraticados,
    topicosRevisados,
    topicosDominados,
    topicosAvancadosUnicos,
  };
}

