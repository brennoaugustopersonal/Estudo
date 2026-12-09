import { Medalha, NivelUsuario, RegistroHistoricoXP } from '../types/gamification';
import { TentativaRegistro, ItemRevisaoEspacada } from '../types';

export const NIVEIS_DEFINICAO = [
  { nivel: 1, titulo: 'Recruta do Edital', xpMin: 0, xpMax: 150 },
  { nivel: 2, titulo: 'Aspirante Operacional', xpMin: 150, xpMax: 400 },
  { nivel: 3, titulo: 'Agente Tático Investigador', xpMin: 400, xpMax: 800 },
  { nivel: 4, titulo: 'Especialista em Bancas', xpMin: 800, xpMax: 1500 },
  { nivel: 5, titulo: 'Perito de Gabarito Definitivo', xpMin: 1500, xpMax: 2500 },
  { nivel: 6, titulo: 'Futuro Servidor Aprovado', xpMin: 2500, xpMax: 5000 },
];

export function calcularNivelUsuario(xpTotal: number): NivelUsuario {
  const xp = Math.max(0, xpTotal || 0);

  let nivelObj = NIVEIS_DEFINICAO[0];
  for (let i = NIVEIS_DEFINICAO.length - 1; i >= 0; i--) {
    if (xp >= NIVEIS_DEFINICAO[i].xpMin) {
      nivelObj = NIVEIS_DEFINICAO[i];
      break;
    }
  }

  const intervaloNivel = nivelObj.xpMax - nivelObj.xpMin;
  const xpNoNivelAtual = xp - nivelObj.xpMin;
  const progressoNivelPercentual = Math.min(
    100,
    Math.max(0, Math.round((xpNoNivelAtual / intervaloNivel) * 100))
  );

  return {
    nivel: nivelObj.nivel,
    titulo: nivelObj.titulo,
    xpAtual: xp,
    xpMinimoNivelAtual: nivelObj.xpMin,
    xpProximoNivel: nivelObj.xpMax,
    progressoNivelPercentual,
  };
}

export const MEDALHAS_PADRAO: Medalha[] = [
  {
    id: 'badge-primeiro-tiro',
    titulo: 'Primeiro Tiro',
    descricao: 'Resolva sua primeira questão no banco de dados oficial.',
    icone: 'Target',
    categoria: 'questoes',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 1,
    xpRecompensa: 50,
  },
  {
    id: 'badge-olho-clinico',
    titulo: 'Olho Clínico',
    descricao: 'Acerte 5 questões com grau de certeza declarado em Alta Confiança.',
    icone: 'CheckCheck',
    categoria: 'questoes',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 5,
    xpRecompensa: 100,
  },
  {
    id: 'badge-mestre-crase',
    titulo: 'Mestre da Crase',
    descricao: 'Conclua a unidade de 23 subtemas de Crase e o diagnóstico de 6 etapas.',
    icone: 'BookOpen',
    categoria: 'aulas',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 1,
    xpRecompensa: 150,
  },
  {
    id: 'badge-sentinela-imperatriz',
    titulo: 'Sentinela de Imperatriz',
    descricao: 'Acerte 3 questões sobre a Legislação de Imperatriz ou Estatuto das Guardas.',
    icone: 'Shield',
    categoria: 'questoes',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 3,
    xpRecompensa: 100,
  },
  {
    id: 'badge-agente-asfalto',
    titulo: 'Agente do Asfalto',
    descricao: 'Acerte 3 questões de Legislação de Trânsito (CTB) sem confundir penalidade e medida.',
    icone: 'Navigation',
    categoria: 'questoes',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 3,
    xpRecompensa: 100,
  },
  {
    id: 'badge-sem-chute',
    titulo: 'Estrategista Consciente',
    descricao: 'Resolva 10 questões com fundamentação técnica sem utilizar Chute.',
    icone: 'Brain',
    categoria: 'questoes',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 10,
    xpRecompensa: 120,
  },
  {
    id: 'badge-maratona-simulado',
    titulo: 'Gabaritou no Tempo',
    descricao: 'Finalize um simulado nos padrões oficiais obtendo aprovação.',
    icone: 'Award',
    categoria: 'simulados',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 1,
    xpRecompensa: 200,
  },
  {
    id: 'badge-memoria-aco',
    titulo: 'Memória Blindada',
    descricao: 'Realize 5 avaliações na fila de Repetição Espaçada SM-2.',
    icone: 'RotateCw',
    categoria: 'revisao',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 5,
    xpRecompensa: 120,
  },
  {
    id: 'badge-prontidao-competitiva',
    titulo: 'Prontidão Competitiva',
    descricao: 'Atinja 35% ou mais no Índice de Prontidão de Preparação no Dashboard.',
    icone: 'TrendingUp',
    categoria: 'geral',
    desbloqueada: false,
    progressoAtual: 0,
    metaProgresso: 35,
    xpRecompensa: 150,
  },
];

export function contarAvaliacoesRevisaoRealizadas(itens: ItemRevisaoEspacada[]): number {
  return itens.reduce(
    (total, item) => total + Math.max(0, (item.historicoAcertos?.length || 1) - 1),
    0
  );
}

export function normalizarProgressoMemoriaAco(
  medalhas: Medalha[],
  itensRevisao: ItemRevisaoEspacada[]
): Medalha[] {
  const revisoesRealizadas = contarAvaliacoesRevisaoRealizadas(itensRevisao);
  return medalhas.map((medalha) =>
    medalha.id === 'badge-memoria-aco' && !medalha.desbloqueada
      ? { ...medalha, progressoAtual: Math.min(medalha.metaProgresso, revisoesRealizadas) }
      : medalha
  );
}

export interface VerificacaoMedalhasEntrada {
  tentativas: TentativaRegistro[];
  licoesConcluidas: string[];
  simuladosAprovados: number;
  revisoesRealizadas: number;
  prontidaoPercentual: number;
  medalhasAtuais: Medalha[];
}

export interface ResultadoVerificacaoMedalhas {
  medalhasAtualizadas: Medalha[];
  novasMedalhasDesbloqueadas: Medalha[];
  xpGanhoTotal: number;
  historicoNovos: RegistroHistoricoXP[];
}

export function verificarMedalhas(
  entrada: VerificacaoMedalhasEntrada,
  dataIso: string = new Date().toISOString()
): ResultadoVerificacaoMedalhas {
  const {
    tentativas,
    licoesConcluidas,
    simuladosAprovados,
    revisoesRealizadas,
    prontidaoPercentual,
    medalhasAtuais,
  } = entrada;

  const medalhasBase = medalhasAtuais.length > 0 ? medalhasAtuais : MEDALHAS_PADRAO;
  const novasDesbloqueadas: Medalha[] = [];
  const historicoNovos: RegistroHistoricoXP[] = [];
  let xpGanhoTotal = 0;

  // Cálculos de progresso do candidato
  const totalQuestoesResolvidas = tentativas.length;
  const acertosAltaConfianca = tentativas.filter((t) => t.acertou && t.confianca === 'ALTA').length;
  const questoesSemChute = tentativas.filter(
    (t) => t.tipoErro !== 'CHUTE' && t.confianca !== 'BAIXA'
  ).length;

  // Questões específicas de imperatriz / segurança
  const acertosImperatrizOuGuarda = tentativas.filter(
    (t) => t.acertou && (t.questaoId.includes('fsadu') || t.questaoId.includes('gmi'))
  ).length;

  const acertosTransito = tentativas.filter(
    (t) => t.acertou && (t.questaoId.includes('transito') || t.questaoId.includes('ctb'))
  ).length;

  const medalhasAtualizadas = medalhasBase.map((med) => {
    let progresso = med.progressoAtual;

    switch (med.id) {
      case 'badge-primeiro-tiro':
        progresso = totalQuestoesResolvidas;
        break;
      case 'badge-olho-clinico':
        progresso = acertosAltaConfianca;
        break;
      case 'badge-mestre-crase':
        progresso = licoesConcluidas.includes('aula-crase-23-subtopicos') ? 1 : 0;
        break;
      case 'badge-sentinela-imperatriz':
        progresso = acertosImperatrizOuGuarda;
        break;
      case 'badge-agente-asfalto':
        progresso = acertosTransito;
        break;
      case 'badge-sem-chute':
        progresso = questoesSemChute;
        break;
      case 'badge-maratona-simulado':
        progresso = simuladosAprovados;
        break;
      case 'badge-memoria-aco':
        progresso = revisoesRealizadas;
        break;
      case 'badge-prontidao-competitiva':
        progresso = Math.round(prontidaoPercentual);
        break;
    }

    const desbloqueouAgora = !med.desbloqueada && progresso >= med.metaProgresso;

    if (desbloqueouAgora) {
      const medalhaDesbloqueada: Medalha = {
        ...med,
        progressoAtual: Math.min(progresso, med.metaProgresso),
        desbloqueada: true,
        dataDesbloqueio: dataIso,
      };
      novasDesbloqueadas.push(medalhaDesbloqueada);
      xpGanhoTotal += med.xpRecompensa;

      historicoNovos.push({
        id: `xp-badge-${med.id}-${Date.now()}`,
        descricao: `Medalha desbloqueada: ${med.titulo}`,
        pontosXP: med.xpRecompensa,
        data: dataIso,
        origem: 'MEDALHA',
      });

      return medalhaDesbloqueada;
    }

    return {
      ...med,
      progressoAtual: Math.min(progresso, med.metaProgresso),
    };
  });

  return {
    medalhasAtualizadas,
    novasMedalhasDesbloqueadas: novasDesbloqueadas,
    xpGanhoTotal,
    historicoNovos,
  };
}
