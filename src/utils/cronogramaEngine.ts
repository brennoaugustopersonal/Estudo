import { Concurso, ItemRevisaoEspacada, Questao, TentativaRegistro } from '../types';
import {
  BlocoEstudoDia,
  ConfiguracaoCronograma,
  ProgressoLeiSeca,
} from '../types/autonomy';

export const CONFIG_CRONOGRAMA_PADRAO: ConfiguracaoCronograma = {
  horasPorDia: 3,
  diasSemanaAtivos: [1, 2, 3, 4, 5, 6], // Seg a Sáb
  dataProvaAlvo: '',
  incluirTAF: true,
  incluirDiscursiva: true,
};

export const NOMES_DIAS_SEMANA = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
];

export interface DisciplinaPrioridade {
  disciplinaId: string;
  disciplinaNome: string;
  pesoEdital: number;
  taxaAcerto: number | null;
  totalTentativas: number;
  scorePrioridade: number;
  motivo: string;
}

export function calcularPrioridadesDisciplinas(params: {
  concurso: Concurso;
  tentativas: TentativaRegistro[];
  todasQuestoes: Questao[];
}): DisciplinaPrioridade[] {
  const { concurso, tentativas, todasQuestoes } = params;
  const mapaQuestoes = new Map(todasQuestoes.map((q) => [q.id, q]));

  const statsPorDisc = new Map<string, { total: number; acertos: number }>();
  tentativas.forEach((t) => {
    const q = mapaQuestoes.get(t.questaoId);
    if (!q) return;
    const atual = statsPorDisc.get(q.disciplinaId) || { total: 0, acertos: 0 };
    atual.total += 1;
    if (t.acertou) atual.acertos += 1;
    statsPorDisc.set(q.disciplinaId, atual);
  });

  return concurso.disciplinas
    .map((d) => {
      const st = statsPorDisc.get(d.id);
      const taxaAcerto = st && st.total > 0 ? Math.round((st.acertos / st.total) * 100) : null;
      const pesoEdital = Math.round((d.peso || 1) * (d.questoesQtd || 10));

      // Multiplicador de fraqueza: quanto menor o acerto (ou se nunca praticou), maior a prioridade
      let multFraqueza = 1.25;
      let motivo = `Peso alto no edital (${d.questoesQtd} questões previstas) — ainda sem bateria registrada.`;

      if (taxaAcerto !== null) {
        if (taxaAcerto < 55) {
          multFraqueza = 1.85;
          motivo = `Ponto crítico: aproveitamento de ${taxaAcerto}% em ${st!.total} questões. Requer reforço imediato.`;
        } else if (taxaAcerto < 75) {
          multFraqueza = 1.35;
          motivo = `Em evolução (${taxaAcerto}% de acerto). Consolidar teoria + bateria focada.`;
        } else {
          multFraqueza = 0.85;
          motivo = `Bom domínio (${taxaAcerto}%). Manter revisão ativa de Lei Seca e questões difíceis.`;
        }
      }

      return {
        disciplinaId: d.id,
        disciplinaNome: d.nome,
        pesoEdital,
        taxaAcerto,
        totalTentativas: st?.total || 0,
        scorePrioridade: Math.round(pesoEdital * multFraqueza * 10) / 10,
        motivo,
      };
    })
    .sort((a, b) => b.scorePrioridade - a.scorePrioridade);
}

export function gerarCronogramaSemanalAdaptativo(params: {
  concurso: Concurso;
  config: ConfiguracaoCronograma;
  tentativas: TentativaRegistro[];
  todasQuestoes: Questao[];
  itensRevisao: ItemRevisaoEspacada[];
  progressoLeiSeca: ProgressoLeiSeca;
}): {
  prioridades: DisciplinaPrioridade[];
  blocosPorDia: Record<number, BlocoEstudoDia[]>;
  diasRestantesProva: number | null;
  revisoesVencidasHoje: number;
} {
  const { concurso, config, tentativas, todasQuestoes, itensRevisao, progressoLeiSeca } = params;

  const prioridades = calcularPrioridadesDisciplinas({
    concurso,
    tentativas,
    todasQuestoes,
  });

  const hojeIso = new Date().toISOString().split('T')[0];
  const revisoesVencidasHoje = itensRevisao.filter(
    (item) => item.proximaRevisaoData <= hojeIso
  ).length;

  let diasRestantesProva: number | null = null;
  if (config.dataProvaAlvo) {
    const diffMs = new Date(`${config.dataProvaAlvo}T00:00:00`).getTime() - new Date(`${hojeIso}T00:00:00`).getTime();
    diasRestantesProva = Math.max(0, Math.ceil(diffMs / (1000 * 3600 * 24)));
  }

  const diasAtivos = config.diasSemanaAtivos.length > 0 ? config.diasSemanaAtivos : [1, 2, 3, 4, 5, 6];
  const minutosTotaisDia = Math.max(60, Math.min(480, Math.round(config.horasPorDia * 60)));
  const blocosPorDia: Record<number, BlocoEstudoDia[]> = {
    0: [],
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
  };

  let cursorDisc = 0;
  const proximaDisc = () => {
    if (prioridades.length === 0) {
      return {
        disciplinaId: 'geral',
        disciplinaNome: 'Disciplinas do Edital',
        motivo: 'Ciclo geral do concurso ativo.',
        taxaAcerto: null,
        scorePrioridade: 10,
      };
    }
    const item = prioridades[cursorDisc % prioridades.length];
    cursorDisc += 1;
    return item;
  };

  const ultimoDiaAtivo = diasAtivos[diasAtivos.length - 1];

  diasAtivos.forEach((diaSemana, idxDia) => {
    const blocos: BlocoEstudoDia[] = [];
    let minutosRestantes = minutosTotaisDia;
    const diaLabel = NOMES_DIAS_SEMANA[diaSemana] || `Dia ${diaSemana}`;

    // 1. Bloco de Revisão SM-2 (sempre no início do dia para blindar memória)
    const minRevisao = Math.min(30, Math.round(minutosTotaisDia * 0.2));
    blocos.push({
      id: `crono-${concurso.id}-d${diaSemana}-sm2`,
      diaSemana,
      diaLabel,
      tipo: 'REVISAO_SM2',
      titulo: revisoesVencidasHoje > 0 ? `Revisão Espaçada SM-2 (${revisoesVencidasHoje} pendentes)` : 'Revisão Espaçada & Caderno de Erros',
      disciplinaNome: 'Memória de Longo Prazo',
      duracaoMinutos: minRevisao,
      prioridade: revisoesVencidasHoje > 5 ? 'CRITICA' : 'ALTA',
      motivoAdaptativo:
        revisoesVencidasHoje > 0
          ? `Você possui ${revisoesVencidasHoje} revisões SM-2 vencidas ou para hoje.`
          : 'Revisar erros recentes impede a curva de esquecimento.',
      abaDestino: 'revisao',
    });
    minutosRestantes -= minRevisao;

    // 2. Dia de Simulado + Discursiva (último dia ativo da semana)
    if (diaSemana === ultimoDiaAtivo && diasAtivos.length >= 4) {
      const minSim = Math.min(Math.max(45, Math.round(minutosRestantes * 0.6)), minutosRestantes);
      blocos.push({
        id: `crono-${concurso.id}-d${diaSemana}-simulado`,
        diaSemana,
        diaLabel,
        tipo: 'SIMULADO',
        titulo: `Caderno Completo Cronometrado (${concurso.sigla})`,
        disciplinaNome: 'Simulado Geral / Textos Longos',
        duracaoMinutos: minSim,
        prioridade: 'CRITICA',
        motivoAdaptativo: 'Treina resistência de leitura longa e controle de tempo real da banca.',
        abaDestino: 'simulado',
      });
      minutosRestantes -= minSim;

      if (config.incluirDiscursiva && minutosRestantes >= 30) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-discursiva`,
          diaSemana,
          diaLabel,
          tipo: 'DISCURSIVA',
          titulo: 'Treino de Redação / Estudo de Caso + Corretor',
          disciplinaNome: 'Prova Discursiva',
          duracaoMinutos: minutosRestantes,
          prioridade: 'ALTA',
          motivoAdaptativo: 'Prática semanal de 20–30 linhas com correção objetiva pelo espelho oficial.',
          abaDestino: 'discursiva',
        });
        minutosRestantes = 0;
      }
    } else {
      // 3. Bloco de Lei Seca Ativa (Modo Lacuna) — 25 a 35 min
      const minLei = Math.min(35, Math.max(20, Math.round(minutosRestantes * 0.25)));
      const artigosLidosCount = progressoLeiSeca.artigosLidos.length;
      blocos.push({
        id: `crono-${concurso.id}-d${diaSemana}-leiseca`,
        diaSemana,
        diaLabel,
        tipo: 'LEI_SECA',
        titulo: 'Lei Seca Grifada + Modo Lacuna',
        disciplinaNome: `Vade Mecum ${concurso.sigla}`,
        duracaoMinutos: minLei,
        prioridade: artigosLidosCount < 10 ? 'CRITICA' : 'ALTA',
        motivoAdaptativo:
          artigosLidosCount < 10
            ? artigosLidosCount === 1
              ? 'Apenas 1 artigo marcado como lido. Literalidade legal responde por alta parcela da prova.'
              : `Apenas ${artigosLidosCount} artigos marcados como lidos. Literalidade legal responde por alta parcela da prova.`
            : 'Mantenha leitura diária de prazos, exceções e pegadinhas no Modo Lacuna.',
        abaDestino: 'lei-seca',
      });
      minutosRestantes -= minLei;

      // 4. Bloco Principal: Teoria + Questões da Disciplina Prioritária
      const discA = proximaDisc();
      const minTeoria = Math.max(25, Math.round(minutosRestantes * 0.45));
      blocos.push({
        id: `crono-${concurso.id}-d${diaSemana}-teoria-${discA.disciplinaId}`,
        diaSemana,
        diaLabel,
        tipo: 'TEORIA',
        titulo: `Teoria Aprofundada: ${discA.disciplinaNome}`,
        disciplinaNome: discA.disciplinaNome,
        duracaoMinutos: minTeoria,
        prioridade: discA.taxaAcerto !== null && discA.taxaAcerto < 60 ? 'CRITICA' : 'ALTA',
        motivoAdaptativo: discA.motivo,
        abaDestino: 'teoria',
      });
      minutosRestantes -= minTeoria;

      // 5. Bateria de Questões (Disciplina A ou B se sobrar tempo)
      const discB = minutosRestantes >= 45 ? proximaDisc() : discA;
      const minQuestoes = Math.max(20, minutosRestantes - (config.incluirTAF && idxDia % 2 === 0 ? 30 : 0));
      if (minQuestoes >= 15) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-questoes-${discB.disciplinaId}`,
          diaSemana,
          diaLabel,
          tipo: 'QUESTOES',
          titulo: `Bateria de Questões (${concurso.banca.split(' ')[0]}): ${discB.disciplinaNome}`,
          disciplinaNome: discB.disciplinaNome,
          duracaoMinutos: minQuestoes,
          prioridade: 'ALTA',
          motivoAdaptativo: `Fixação ativa de ${discB.disciplinaNome} com classificação de erro imediata.`,
          abaDestino: 'questoes',
        });
        minutosRestantes -= minQuestoes;
      }

      // 6. Bloco TAF (3x por semana em dias alternados)
      if (config.incluirTAF && idxDia % 2 === 0) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-taf`,
          diaSemana,
          diaLabel,
          tipo: 'TAF',
          titulo: `Treino Físico TAF (${concurso.sigla})`,
          disciplinaNome: 'Condicionamento Físico',
          duracaoMinutos: Math.max(30, minutosRestantes),
          prioridade: 'NORMAL',
          motivoAdaptativo: '3 sessões semanais consistentes evitam reprovação eliminatória na etapa física.',
          abaDestino: 'cronograma',
        });
      }
    }

    blocosPorDia[diaSemana] = blocos;
  });

  return {
    prioridades,
    blocosPorDia,
    diasRestantesProva,
    revisoesVencidasHoje,
  };
}
