import { Concurso, ItemRevisaoEspacada, Questao, TentativaRegistro } from '../types';
import {
  BlocoEstudoDia,
  ConfiguracaoCronograma,
  ProgressoLeiSeca,
} from '../types/autonomy';
import { resolverLinksTopicoEdital } from './editalLinks';
import { calcularDominioDisciplinasEdital } from './bancaEditalIntelligence';
import { formatarDataIsoLocal, obterDiasDaSemana } from './goals';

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
  teoriaModuloId?: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId: string;
  questoesOutrasCarreiras: boolean;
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
  const dominio = calcularDominioDisciplinasEdital(concurso, todasQuestoes, tentativas);
  const disciplinasCarreira = new Set<string>();
  for (const q of todasQuestoes) {
    if (q.concursoAlvo.includes(concurso.id)) disciplinasCarreira.add(q.disciplinaId);
  }

  return concurso.disciplinas
    .map((d) => {
      const links = d.topicos.map(t => resolverLinksTopicoEdital(concurso.id, d.id, t));
      const ids = [...links.map(link => link.questoesDisciplinaId), d.id];
      const questoesDisciplinaId = ids.find(id => disciplinasCarreira.has(id)) ?? ids[0];
      const { taxaAcerto, resolvidas: total } = dominio[d.id];
      const pesoEdital = Math.round((d.peso || 1) * (d.questoesQtd || 10));

      // Multiplicador de fraqueza: quanto menor o acerto (ou se nunca praticou), maior a prioridade
      let multFraqueza = 1.25;
      let motivo = `Peso alto no edital (${d.questoesQtd} questões previstas) — ainda sem bateria registrada.`;

      if (taxaAcerto !== null) {
        if (taxaAcerto < 55) {
          multFraqueza = 1.85;
          motivo = `Ponto crítico: aproveitamento de ${taxaAcerto}% em ${total} questões. Requer reforço imediato.`;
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
        teoriaModuloId: links[0]?.teoriaModuloId,
        teoriaTopicoId: links[0]?.teoriaTopicoId,
        questoesDisciplinaId,
        questoesOutrasCarreiras: !disciplinasCarreira.has(questoesDisciplinaId),
        pesoEdital,
        taxaAcerto,
        totalTentativas: total,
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
  hoje?: Date;
}): {
  prioridades: DisciplinaPrioridade[];
  blocosPorDia: Record<number, BlocoEstudoDia[]>;
  datasPorDia: Record<number, string>;
  avisosPorDia: Record<number, string>;
  diasRestantesProva: number | null;
  revisoesVencidasHoje: number;
} {
  const { concurso, config, tentativas, todasQuestoes, itensRevisao, progressoLeiSeca } = params;

  const prioridades = calcularPrioridadesDisciplinas({
    concurso,
    tentativas,
    todasQuestoes,
  });

  const hoje = params.hoje ?? new Date();
  const hojeIso = formatarDataIsoLocal(hoje);
  const semana = obterDiasDaSemana(hoje);
  const datasPorDia = Object.fromEntries(semana.map(d => [d.getDay(), formatarDataIsoLocal(d)]));
  const avisosPorDia: Record<number, string> = {};
  const revisoesVencidasHoje = itensRevisao.filter(
    (item) => item.proximaRevisaoData <= hojeIso
  ).length;

  let diasRestantesProva: number | null = null;
  if (config.dataProvaAlvo) {
    const diffMs = Date.parse(config.dataProvaAlvo) - Date.parse(hojeIso);
    if (Number.isFinite(diffMs)) diasRestantesProva = Math.max(0, diffMs / 86_400_000);
  }

  const diasAtivos = semana.map(d => d.getDay()).filter(d => config.diasSemanaAtivos.includes(d));
  if (!diasAtivos.length) diasAtivos.push(...CONFIG_CRONOGRAMA_PADRAO.diasSemanaAtivos);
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
        teoriaModuloId: undefined,
        teoriaTopicoId: undefined,
        questoesDisciplinaId: undefined,
        questoesOutrasCarreiras: false,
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
  let cursorAtividade = 0;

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
      const cabeDiscursiva = config.incluirDiscursiva && minutosRestantes >= 45 + 30;
      const minSim = cabeDiscursiva ? Math.round(minutosRestantes * 0.6) : minutosRestantes;
      if (config.incluirDiscursiva && !cabeDiscursiva) {
        avisosPorDia[diaSemana] = 'Discursiva adiada. Após a revisão, são necessários 45 min de simulado e 30 min de redação.';
      }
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

      if (cabeDiscursiva) {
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
      }
    } else {
      // Reserve o treino antes de repartir o saldo entre os blocos de estudo.
      const minTAF = config.incluirTAF && idxDia % 2 === 0 ? 30 : 0;
      const saldo = minutosRestantes - minTAF;
      let minLei = Math.min(35, Math.max(20, Math.round(saldo * 0.25)));
      let minTeoria = Math.max(25, Math.round((saldo - minLei) * 0.45));
      let minQuestoes = saldo - minLei - minTeoria;

      if (saldo < 20 + 25 + 20) {
        // Em dias curtos, alterne uma ou duas atividades em vez de criar sobras de poucos minutos.
        const minutos = [0, 0, 0];
        const quantidade = saldo >= 40 ? 2 : 1;
        minutos[cursorAtividade++ % 3] = Math.ceil(saldo / quantidade);
        if (quantidade === 2) minutos[cursorAtividade++ % 3] = Math.floor(saldo / 2);
        [minTeoria, minQuestoes, minLei] = minutos;
        const adiadas = ['Teoria', 'Questões', 'Lei Seca'].filter((_, i) => !minutos[i]);
        avisosPorDia[diaSemana] = `Rodízio para respeitar a carga diária. Atividades adiadas: ${adiadas.join(' e ')}.`;
      }

      if (minLei) {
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
      }

      const discA = minTeoria || minQuestoes ? proximaDisc() : null;
      if (discA && minTeoria) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-teoria-${discA.disciplinaId}`,
          diaSemana,
          diaLabel,
          tipo: 'TEORIA',
          titulo: `Teoria Aprofundada: ${discA.disciplinaNome}`,
          disciplinaNome: discA.disciplinaNome,
          disciplinaId: discA.disciplinaId,
          teoriaModuloId: discA.teoriaModuloId,
          teoriaTopicoId: discA.teoriaTopicoId,
          duracaoMinutos: minTeoria,
          prioridade: discA.taxaAcerto !== null && discA.taxaAcerto < 60 ? 'CRITICA' : 'ALTA',
          motivoAdaptativo: discA.motivo,
          abaDestino: 'teoria',
        });
      }

      if (discA && minQuestoes) {
        const discB = minTeoria && minQuestoes >= 45 ? proximaDisc() : discA;
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-questoes-${discB.disciplinaId}`,
          diaSemana,
          diaLabel,
          tipo: 'QUESTOES',
          titulo: `Bateria de Questões: ${discB.disciplinaNome}`,
          disciplinaNome: discB.disciplinaNome,
          disciplinaId: discB.disciplinaId,
          questoesDisciplinaId: discB.questoesDisciplinaId,
          questoesOutrasCarreiras: discB.questoesOutrasCarreiras,
          duracaoMinutos: minQuestoes,
          prioridade: 'ALTA',
          motivoAdaptativo: discB.questoesOutrasCarreiras
            ? 'Treino desta disciplina com questões de outras carreiras.'
            : `Fixação ativa de ${discB.disciplinaNome} com classificação de erro imediata.`,
          abaDestino: 'questoes',
        });
      }

      if (minTAF) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-taf`,
          diaSemana,
          diaLabel,
          tipo: 'TAF',
          titulo: `Treino Físico TAF (${concurso.sigla})`,
          disciplinaNome: 'Condicionamento Físico',
          duracaoMinutos: minTAF,
          prioridade: 'NORMAL',
          motivoAdaptativo: 'Acompanhe suas marcas e confira as exigências do edital vigente.',
          abaDestino: 'cronograma',
        });
      }
    }

    blocosPorDia[diaSemana] = blocos;
  });

  return {
    prioridades,
    blocosPorDia,
    datasPorDia,
    avisosPorDia,
    diasRestantesProva,
    revisoesVencidasHoje,
  };
}
