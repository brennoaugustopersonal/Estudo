import { TentativaRegistro } from '../types';
import { obterDataChaveLocal } from './engagementEngine';
import { RegistroHistoricoXP } from '../types/gamification';
import { MetasEstudo, ProgressoDiario, ProgressoMetasSemanais } from '../types/goals';

export const METAS_PADRAO: MetasEstudo = {
  metaQuestoesDiaria: 15,
  metaLicoesDiaria: 2,
  diasMetaSemanal: 6,
};

/**
 * Converte Date em formato YYYY-MM-DD local
 */
export function formatarDataIsoLocal(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

/** Meio-dia do dia corrente em Brasília: metas, cronograma e revisões viram o dia juntos. */
export const hojeEmBrasilia = () => new Date(`${obterDataChaveLocal()}T12:00:00`);

/**
 * Extrai YYYY-MM-DD de uma string ISO ou timestamp
 */
export function extrairDataLocalDeString(dataIso: string): string {
  if (!dataIso) return '';
  try {
    const d = new Date(dataIso);
    if (isNaN(d.getTime())) return '';
    return dataIso.length === 10 ? dataIso : obterDataChaveLocal(d);
  } catch {
    return '';
  }
}

/**
 * Retorna os 7 dias da semana corrente (Segunda a Domingo) contendo a data de referência.
 */
export function obterDiasDaSemana(dataReferencia: Date = new Date()): Date[] {
  const data = new Date(dataReferencia);
  data.setHours(12, 0, 0, 0); // evita problemas com horário de verão

  // getDay(): 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
  const diaSemana = data.getDay();
  // Se for domingo (0), queremos que seja o 7º dia da semana anterior (segunda = dia - 6)
  const diferencaParaSegunda = diaSemana === 0 ? -6 : 1 - diaSemana;

  const segunda = new Date(data);
  segunda.setDate(data.getDate() + diferencaParaSegunda);

  const dias: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(segunda);
    d.setDate(segunda.getDate() + i);
    dias.push(d);
  }

  return dias;
}

const ROTULOS_DIAS_SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

/**
 * Calcula sequência ininterrupta (streak) de dias ativos até hoje.
 */
export function calcularSequenciaDiasAtivos(
  diasComAtividade: Set<string>,
  dataReferencia: Date = new Date()
): number {
  if (diasComAtividade.size === 0) return 0;

  const hojeStr = formatarDataIsoLocal(dataReferencia);
  const ontem = new Date(dataReferencia);
  ontem.setDate(dataReferencia.getDate() - 1);
  const ontemStr = formatarDataIsoLocal(ontem);

  // Se não teve atividade hoje nem ontem, a sequência quebrou
  let dataCursor = new Date(dataReferencia);
  if (!diasComAtividade.has(hojeStr)) {
    if (!diasComAtividade.has(ontemStr)) {
      return 0;
    }
    // Começa contando a partir de ontem
    dataCursor = ontem;
  }

  let streak = 0;
  while (true) {
    const cursorStr = formatarDataIsoLocal(dataCursor);
    if (diasComAtividade.has(cursorStr)) {
      streak++;
      dataCursor.setDate(dataCursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

/**
 * Sanitiza metas para garantir limites válidos e seguros
 */
export function sanitizarMetas(metas?: Partial<MetasEstudo>): MetasEstudo {
  const semanal = Number(metas?.metaQuestoesSemanal);
  return {
    metaQuestoesDiaria: Math.max(1, Math.min(200, metas?.metaQuestoesDiaria || METAS_PADRAO.metaQuestoesDiaria)),
    metaLicoesDiaria: Math.max(1, Math.min(20, metas?.metaLicoesDiaria || METAS_PADRAO.metaLicoesDiaria)),
    diasMetaSemanal: Math.max(1, Math.min(7, metas?.diasMetaSemanal || METAS_PADRAO.diasMetaSemanal)),
    ...(Number.isInteger(semanal) && semanal >= 10 && semanal <= 2000 ? { metaQuestoesSemanal: semanal } : {}),
  };
}

/** Meta diária equivalente a uma meta semanal (mínimo 2 por dia). */
export function metaDiariaDaSemanal(metaSemanal: number): number {
  return Math.min(200, Math.max(2, Math.round(metaSemanal / 7)));
}

/**
 * Meta semanal de questões exibida e sincronizada. Usa a escolha exata do aluno enquanto ela
 * continuar coerente com a meta diária; se a diária mudou depois, volta a derivar dela.
 */
export function obterMetaSemanalQuestoes(metas: MetasEstudo): number {
  const semanal = metas.metaQuestoesSemanal;
  if (semanal !== undefined && metaDiariaDaSemanal(semanal) === metas.metaQuestoesDiaria) return semanal;
  return Math.min(2000, Math.max(10, Math.round(metas.metaQuestoesDiaria * 7)));
}

/**
 * Calcula o progresso diário e semanal com base nas tentativas, lições concluídas e metas configuradas.
 */
export function ehLicaoConcluida(h: RegistroHistoricoXP) {
  return h.origem === 'LICAO' && /^(Conclusão da Lição:|Estudo Completo Dominado:|Aula concluída:|Lição )/.test(h.descricao);
}

export function calcularProgressoMetasSemanais(params: {
  tentativas: TentativaRegistro[];
  historicoXP?: RegistroHistoricoXP[];
  licoesIdsConcluidas?: string[];
  metas?: Partial<MetasEstudo>;
  dataReferencia?: Date;
}): ProgressoMetasSemanais {
  const dataRef = params.dataReferencia || hojeEmBrasilia();
  const hojeStr = formatarDataIsoLocal(dataRef);
  const metas = sanitizarMetas(params.metas);

  // Agrupar tentativas por dia
  const questoesPorDia: Record<string, { total: number; acertos: number }> = {};
  const diasAtivos = new Set<string>();

  params.tentativas.forEach((t) => {
    const dataDia = extrairDataLocalDeString(t.dataTentativa);
    if (!dataDia) return;

    if (!questoesPorDia[dataDia]) {
      questoesPorDia[dataDia] = { total: 0, acertos: 0 };
    }
    questoesPorDia[dataDia].total += 1;
    if (t.acertou) {
      questoesPorDia[dataDia].acertos += 1;
    }
    diasAtivos.add(dataDia);
  });

  // Agrupar lições por dia através do histórico de XP
  const licoesPorDia: Record<string, number> = {};
  if (params.historicoXP) {
    params.historicoXP.forEach((h) => {
      if (ehLicaoConcluida(h)) {
        const dataDia = extrairDataLocalDeString(h.data);
        if (dataDia) {
          licoesPorDia[dataDia] = (licoesPorDia[dataDia] || 0) + 1;
          diasAtivos.add(dataDia);
        }
      }
    });
  }

  // Obter dias da semana atual (Segunda a Domingo)
  const diasSemanaDates = obterDiasDaSemana(dataRef);
  const inicioSemanaStr = formatarDataIsoLocal(diasSemanaDates[0]);
  const fimSemanaStr = formatarDataIsoLocal(diasSemanaDates[6]);

  let questoesTotalSemana = 0;
  let licoesTotalSemana = 0;
  let diasComMetasBatidasSemana = 0;

  const diasDaSemana: ProgressoDiario[] = diasSemanaDates.map((dataObj, index) => {
    const diaStr = formatarDataIsoLocal(dataObj);
    const dadosQuestoes = questoesPorDia[diaStr] || { total: 0, acertos: 0 };
    const totalLicoes = licoesPorDia[diaStr] || 0;

    const atingiuMetaQuestoes = dadosQuestoes.total >= metas.metaQuestoesDiaria;
    const atingiuMetaLicoes = totalLicoes >= metas.metaLicoesDiaria;
    const atingiuMetaCompleta = atingiuMetaQuestoes && atingiuMetaLicoes;

    questoesTotalSemana += dadosQuestoes.total;
    licoesTotalSemana += totalLicoes;

    if (atingiuMetaCompleta || (dadosQuestoes.total > 0 && totalLicoes > 0 && atingiuMetaQuestoes)) {
      diasComMetasBatidasSemana++;
    }

    return {
      data: diaStr,
      diaSemanaIndex: dataObj.getDay(),
      diaSemanaRotulo: ROTULOS_DIAS_SEMANA[index],
      questoesResolvidas: dadosQuestoes.total,
      questoesAcertos: dadosQuestoes.acertos,
      licoesCompletadas: totalLicoes,
      atingiuMetaQuestoes,
      atingiuMetaLicoes,
      atingiuMetaCompleta,
      isHoje: diaStr === hojeStr,
    };
  });

  // Métricas de Hoje
  const dadosHojeQuestoes = questoesPorDia[hojeStr] || { total: 0, acertos: 0 };
  const questoesHoje = dadosHojeQuestoes.total;
  const licoesHoje = licoesPorDia[hojeStr] || 0;

  const percentualQuestoesHoje = Math.min(100, Math.round((questoesHoje / metas.metaQuestoesDiaria) * 100));
  const percentualLicoesHoje = Math.min(100, Math.round((licoesHoje / metas.metaLicoesDiaria) * 100));
  const metaHojeBatida = questoesHoje >= metas.metaQuestoesDiaria && licoesHoje >= metas.metaLicoesDiaria;

  // Metas Totais da Semana
  const questoesMetaSemanalTotal = metas.metaQuestoesDiaria * metas.diasMetaSemanal;
  const licoesMetaSemanalTotal = metas.metaLicoesDiaria * metas.diasMetaSemanal;

  const percentualQuestoesSemana = Math.min(
    100,
    Math.round((questoesTotalSemana / (questoesMetaSemanalTotal || 1)) * 100)
  );
  const percentualLicoesSemana = Math.min(
    100,
    Math.round((licoesTotalSemana / (licoesMetaSemanalTotal || 1)) * 100)
  );
  const percentualDiasSemana = Math.min(
    100,
    Math.round((diasComMetasBatidasSemana / (metas.diasMetaSemanal || 1)) * 100)
  );

  const streakAtualDias = calcularSequenciaDiasAtivos(diasAtivos, dataRef);

  return {
    metas,
    questoesHoje,
    licoesHoje,
    percentualQuestoesHoje,
    percentualLicoesHoje,
    metaHojeBatida,

    inicioSemana: inicioSemanaStr,
    fimSemana: fimSemanaStr,
    diasDaSemana,
    diasComMetasBatidasSemana,
    percentualDiasSemana,

    questoesTotalSemana,
    questoesMetaSemanalTotal,
    percentualQuestoesSemana,

    licoesTotalSemana,
    licoesMetaSemanalTotal,
    percentualLicoesSemana,

    streakAtualDias,
  };
}
