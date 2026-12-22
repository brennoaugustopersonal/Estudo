import { obterDataChaveLocal } from './engagementEngine';
import { ConcursoId, ItemRevisaoEspacada, Questao, TentativaRegistro } from '../types';

export interface PerfilAdaptativoInput {
  tentativas: TentativaRegistro[];
  itensRevisao: ItemRevisaoEspacada[];
  concursoAtivoId?: ConcursoId;
  dataReferencia?: string;
  /** Banco completo usado para reconstruir o histórico por tópico mesmo quando filtros/manuais reduzem as candidatas. */
  questoesReferencia?: Questao[];
}

export interface PrioridadeAdaptativa {
  score: number;
  motivos: string[];
  revisaoVencida: boolean;
  fragilidadeTopico: number;
  jaVista: boolean;
  recentementeTentada: boolean;
}

export interface ResultadoSelecaoAdaptativa {
  selecionadas: Questao[];
  estatisticas: {
    totalCandidatas: number;
    revisoesVencidas: number;
    topicosFragis: number;
    naoVistas: number;
    questoesReais: number;
  };
  motivosPorQuestao: Record<string, string[]>;
}

interface ContextoAdaptativoPreparado {
  hoje: string;
  concursoAtivoId?: ConcursoId;
  statsTopico: Map<string, { total: number; falhas: number }>;
  statsQuestao: Map<string, { total: number; ultimaCorretaSemChute: boolean }>;
  idsRecentes: Set<string>;
  revisaoPorQuestao: Map<string, ItemRevisaoEspacada>;
  topicosComRevisaoVencida: Set<string>;
}

function hashEstavel(texto: string): number {
  let hash = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    hash ^= texto.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function dataIso(dataReferencia?: string): string {
  return dataReferencia || obterDataChaveLocal();
}

function prepararContextoAdaptativo(
  perfil: PerfilAdaptativoInput,
  questoesReferencia: Questao[]
): ContextoAdaptativoPreparado {
  const hoje = dataIso(perfil.dataReferencia);
  const questaoPorId = new Map(questoesReferencia.map((q) => [q.id, q]));
  const statsTopico: ContextoAdaptativoPreparado['statsTopico'] = new Map();
  const statsQuestao: ContextoAdaptativoPreparado['statsQuestao'] = new Map();

  perfil.tentativas.forEach((tentativa) => {
    const questao = questaoPorId.get(tentativa.questaoId);
    if (questao) {
      const atualTopico = statsTopico.get(questao.topicoId) || { total: 0, falhas: 0 };
      atualTopico.total += 1;
      if (!tentativa.acertou || tentativa.tipoErro === 'CHUTE' || tentativa.confianca === 'BAIXA') {
        atualTopico.falhas += 1;
      }
      statsTopico.set(questao.topicoId, atualTopico);
    }

    const atualQuestao = statsQuestao.get(tentativa.questaoId) || {
      total: 0,
      ultimaCorretaSemChute: false,
    };
    atualQuestao.total += 1;
    statsQuestao.set(tentativa.questaoId, atualQuestao);
  });

  const tentativasOrdenadas = [...perfil.tentativas].sort((a, b) =>
    b.dataTentativa.localeCompare(a.dataTentativa)
  );
  const questoesComUltimaComputada = new Set<string>();
  tentativasOrdenadas.forEach((tentativa) => {
    if (questoesComUltimaComputada.has(tentativa.questaoId)) return;
    const atual = statsQuestao.get(tentativa.questaoId);
    if (atual) {
      atual.ultimaCorretaSemChute = tentativa.acertou && tentativa.tipoErro !== 'CHUTE';
      questoesComUltimaComputada.add(tentativa.questaoId);
    }
  });

  const revisaoPorQuestao = new Map<string, ItemRevisaoEspacada>();
  const topicosComRevisaoVencida = new Set<string>();
  perfil.itensRevisao.forEach((item) => {
    if (!revisaoPorQuestao.has(item.questaoId)) {
      revisaoPorQuestao.set(item.questaoId, item);
    }
    if (item.proximaRevisaoData <= hoje) {
      topicosComRevisaoVencida.add(item.topicoId);
    }
  });

  return {
    hoje,
    concursoAtivoId: perfil.concursoAtivoId,
    statsTopico,
    statsQuestao,
    idsRecentes: new Set(tentativasOrdenadas.slice(0, 10).map((t) => t.questaoId)),
    revisaoPorQuestao,
    topicosComRevisaoVencida,
  };
}

function calcularComContexto(
  questao: Questao,
  contexto: ContextoAdaptativoPreparado
): PrioridadeAdaptativa {
  const motivos: string[] = [];
  let score = 0;

  const statsQuestao = contexto.statsQuestao.get(questao.id);
  const jaVista = Boolean(statsQuestao?.total);
  const recentementeTentada = contexto.idsRecentes.has(questao.id);

  const itemRevisaoExato = contexto.revisaoPorQuestao.get(questao.id);
  const revisaoVencida = Boolean(itemRevisaoExato && itemRevisaoExato.proximaRevisaoData <= contexto.hoje);
  if (revisaoVencida) {
    score += 100;
    motivos.push('revisão vencida desta questão');
  } else if (contexto.topicosComRevisaoVencida.has(questao.topicoId)) {
    score += 28;
    motivos.push('tema com revisão vencida');
  }

  const statsTopico = contexto.statsTopico.get(questao.topicoId) || { total: 0, falhas: 0 };
  const fragilidadeTopico = statsTopico.total ? statsTopico.falhas / statsTopico.total : 0;

  if (statsTopico.total === 0) {
    score += 18;
    motivos.push('tema ainda não medido');
  } else if (fragilidadeTopico >= 0.5) {
    score += 46;
    motivos.push('alta fragilidade no tema');
  } else if (fragilidadeTopico >= 0.25) {
    score += 28;
    motivos.push('fragilidade moderada no tema');
  } else if (statsTopico.total >= 3) {
    score += 4;
  }

  if (!jaVista) {
    score += 14;
    motivos.push('questão ainda não vista');
  }

  if (statsTopico.total >= 3 && fragilidadeTopico < 0.25) {
    if (questao.nivelDificuldade === 'Difícil') {
      score += 14;
      motivos.push('desafio adequado para tema forte');
    } else if (questao.nivelDificuldade === 'Médio') {
      score += 8;
    }
  } else if (fragilidadeTopico >= 0.5) {
    if (questao.nivelDificuldade === 'Fácil') {
      score += 12;
      motivos.push('reconstrução gradual do tema frágil');
    } else if (questao.nivelDificuldade === 'Médio') {
      score += 9;
    } else {
      score -= 5;
    }
  } else if (questao.nivelDificuldade === 'Médio') {
    score += 8;
  } else if (questao.nivelDificuldade === 'Fácil') {
    score += 6;
  }

  if (contexto.concursoAtivoId && questao.concursoAlvo.includes(contexto.concursoAtivoId)) {
    score += 15;
    motivos.push('aderente ao concurso ativo');
  }

  if (questao.tipo === 'REAL') {
    score += 15;
    motivos.push('questão real catalogada');
  } else if (questao.tipo === 'ADAPTADA') {
    score += 5;
  }

  if (recentementeTentada) {
    score -= 38;
    motivos.push('repetida recentemente — penalizada');
  } else if (jaVista && !revisaoVencida && statsQuestao?.ultimaCorretaSemChute) {
    score -= 8;
  }

  score += (hashEstavel(questao.id) % 1000) / 250; // desempate determinístico, sem aleatoriedade oculta

  return {
    score,
    motivos,
    revisaoVencida,
    fragilidadeTopico,
    jaVista,
    recentementeTentada,
  };
}

/**
 * Calcula prioridade pedagógica transparente. O score não é uma caixa-preta:
 * cada motivo retornado explica por que a questão entrou no caderno adaptativo.
 */
export function calcularPrioridadeAdaptativa(
  questao: Questao,
  perfil: PerfilAdaptativoInput
): PrioridadeAdaptativa {
  const contexto = prepararContextoAdaptativo(perfil, perfil.questoesReferencia || [questao]);
  return calcularComContexto(questao, contexto);
}

/**
 * Seleciona um caderno adaptativo com diversificação por disciplina/tópico.
 * A ordenação é determinística para facilitar testes e reprodução de sessões.
 */
export function selecionarQuestoesAdaptativas(
  candidatas: Questao[],
  perfil: PerfilAdaptativoInput,
  quantidade: number
): ResultadoSelecaoAdaptativa {
  const limite = Math.max(0, Math.min(quantidade, candidatas.length));
  const mapaQuestaoPorId = new Map((perfil.questoesReferencia || candidatas).map((q) => [q.id, q]));
  candidatas.forEach((q) => mapaQuestaoPorId.set(q.id, q));
  const contexto = prepararContextoAdaptativo(perfil, Array.from(mapaQuestaoPorId.values()));
  const avaliadas = candidatas.map((questao) => ({
    questao,
    prioridade: calcularComContexto(questao, contexto),
  }));
  const restantes = [...avaliadas].sort((a, b) => b.prioridade.score - a.prioridade.score);
  const selecionadas: typeof avaliadas = [];
  const contagemDisciplina = new Map<string, number>();
  const contagemTopico = new Map<string, number>();

  while (selecionadas.length < limite && restantes.length > 0) {
    let melhorIndice = 0;
    let melhorScoreAjustado = Number.NEGATIVE_INFINITY;
    const janela = Math.min(restantes.length, 250);
    for (let i = 0; i < janela; i++) {
      const item = restantes[i];
      const repeticaoDisciplina = contagemDisciplina.get(item.questao.disciplinaId) || 0;
      const repeticaoTopico = contagemTopico.get(item.questao.topicoId) || 0;
      const scoreAjustado =
        item.prioridade.score - repeticaoDisciplina * 6 - repeticaoTopico * 14;
      if (scoreAjustado > melhorScoreAjustado) {
        melhorScoreAjustado = scoreAjustado;
        melhorIndice = i;
      }
    }

    const [escolhido] = restantes.splice(melhorIndice, 1);
    selecionadas.push(escolhido);
    contagemDisciplina.set(
      escolhido.questao.disciplinaId,
      (contagemDisciplina.get(escolhido.questao.disciplinaId) || 0) + 1
    );
    contagemTopico.set(
      escolhido.questao.topicoId,
      (contagemTopico.get(escolhido.questao.topicoId) || 0) + 1
    );
  }

  return {
    selecionadas: selecionadas.map((item) => item.questao),
    estatisticas: {
      totalCandidatas: candidatas.length,
      revisoesVencidas: selecionadas.filter((item) => item.prioridade.revisaoVencida).length,
      topicosFragis: selecionadas.filter((item) => item.prioridade.fragilidadeTopico >= 0.5).length,
      naoVistas: selecionadas.filter((item) => !item.prioridade.jaVista).length,
      questoesReais: selecionadas.filter((item) => item.questao.tipo === 'REAL').length,
    },
    motivosPorQuestao: Object.fromEntries(
      selecionadas.map((item) => [item.questao.id, item.prioridade.motivos])
    ),
  };
}
