import { GrauConfiancaUsuario, ItemRevisaoEspacada, TentativaRegistro, TipoErroClassificacao } from '../types';
import { obterDataChaveLocal } from './engagementEngine';

export interface ParametrosRevisaoItem {
  intervaloAtualDias: number;
  fatorFacilidade: number; // Padrão inicial: 2.5
  repeticoesConsecutivas: number;
  acertou: boolean;
  confianca: GrauConfiancaUsuario;
  tipoErro?: TipoErroClassificacao;
}

export interface ProximaRevisaoResultado {
  novoIntervaloDias: number;
  novoFatorFacilidade: number;
  novasRepeticoes: number;
  proximaDataIso: string;
  requerIntervencaoDidatica: boolean;
  intervencaoRecomendada: string;
}

/**
 * Motor adaptativo de repetição espaçada e recuperação ativa.
 * Combina princípios do SM-2 com adaptações para concurso público brasileiro:
 * - Chute correto não consolida domínio (mantém intervalo mínimo de 1 dia).
 * - Erros conceituais reduzem fator de facilidade e exigem revisão em 24h.
 * - Desatenção programa revisão curta (1 dia) para checagem rápida.
 */
export function calcularProximaRevisao(
  params: ParametrosRevisaoItem,
  dataBase: Date = new Date()
): ProximaRevisaoResultado {
  let { intervaloAtualDias, fatorFacilidade, repeticoesConsecutivas } = params;

  // Garante valores mínimos razoáveis
  fatorFacilidade = Math.max(1.3, fatorFacilidade || 2.5);
  intervaloAtualDias = Math.max(0, intervaloAtualDias || 0);

  let novoIntervaloDias = 1;
  let novoFatorFacilidade = fatorFacilidade;
  let novasRepeticoes = repeticoesConsecutivas;
  let requerIntervencaoDidatica = false;
  let intervencaoRecomendada = '';

  const foiChute = params.tipoErro === 'CHUTE';

  if (!params.acertou) {
    // ERRO
    novasRepeticoes = 0;
    novoIntervaloDias = 1; // Revisão obrigatória em 24h
    requerIntervencaoDidatica = true;

    switch (params.tipoErro) {
      case 'FALTA_CONHECIMENTO':
        novoFatorFacilidade = Math.max(1.3, fatorFacilidade - 0.25);
        intervencaoRecomendada = 'Recomenda-se estudar a aula teórica completa e resolver exemplos guiados antes da próxima tentativa.';
        break;
      case 'CONFUSAO_CONCEITUAL':
        novoFatorFacilidade = Math.max(1.3, fatorFacilidade - 0.20);
        intervencaoRecomendada = 'Consulte a tabela comparativa de conceitos afins e revise a distinção das regras no motor de ensino.';
        break;
      case 'APLICACAO_INADEQUADA':
        novoFatorFacilidade = Math.max(1.3, fatorFacilidade - 0.15);
        intervencaoRecomendada = 'Utilize o método passo a passo de decisão para verificar se a regra se aplica ao caso concreto.';
        break;
      case 'DESATENCAO':
        novoFatorFacilidade = Math.max(1.3, fatorFacilidade - 0.05);
        intervencaoRecomendada = 'Atenção aos distratores com troca de prazos, inversão de conectivos ou sujeitos.';
        break;
      case 'FALTA_TEMPO':
        novoFatorFacilidade = Math.max(1.3, fatorFacilidade - 0.10);
        intervencaoRecomendada = 'Treine resolução com cronômetro para identificar alternativas descartáveis mais rápido.';
        break;
      case 'ESQUECIMENTO':
      default:
        novoFatorFacilidade = Math.max(1.3, fatorFacilidade - 0.15);
        intervencaoRecomendada = 'Pratique os flashcards do tópico para reativação da memória de longo prazo.';
        break;
    }
  } else {
    // ACERTO
    if (foiChute) {
      // Regra fundamental do prompt: "Uma questão acertada por chute não deve ser tratada como domínio consolidado"
      novasRepeticoes = 0;
      novoIntervaloDias = 1;
      requerIntervencaoDidatica = true;
      intervencaoRecomendada = 'Acerto por chute! A questão foi reagendada para revisão em 24h para garantir domínio efetivo.';
    } else {
      novasRepeticoes += 1;

      // Ajuste de fator de facilidade baseado na confiança
      if (params.confianca === 'ALTA') {
        novoFatorFacilidade = Math.min(2.8, fatorFacilidade + 0.1);
      } else if (params.confianca === 'BAIXA') {
        novoFatorFacilidade = Math.max(1.3, fatorFacilidade - 0.1);
      }

      // Progressão de intervalos SM-2 adaptada
      if (novasRepeticoes === 1) {
        novoIntervaloDias = params.confianca === 'ALTA' ? 2 : 1;
      } else if (novasRepeticoes === 2) {
        novoIntervaloDias = params.confianca === 'ALTA' ? 5 : 3;
      } else {
        novoIntervaloDias = Math.round(intervaloAtualDias * novoFatorFacilidade);
        // Teto de 30 dias para preparação intensiva de concurso
        novoIntervaloDias = Math.min(30, Math.max(novoIntervaloDias, intervaloAtualDias + 2));
      }
    }
  }

  const proximaData = new Date(dataBase.getTime());
  proximaData.setUTCDate(proximaData.getUTCDate() + novoIntervaloDias);

  return {
    novoIntervaloDias,
    novoFatorFacilidade: Math.round(novoFatorFacilidade * 100) / 100,
    novasRepeticoes,
    proximaDataIso: obterDataChaveLocal(proximaData),
    requerIntervencaoDidatica,
    intervencaoRecomendada,
  };
}

/**
 * Recalcula o agendamento da última tentativa quando o usuário reclassifica a causa
 * do erro/acerto. Usa o estado SM-2 anterior àquela tentativa para não acumular
 * penalidades ou bônus sobre um valor já calculado com a classificação antiga.
 */
export function recalcularRevisaoAposReclassificacao(
  item: ItemRevisaoEspacada,
  tentativa: Pick<TentativaRegistro, 'acertou' | 'confianca' | 'tipoErro'>,
  dataBase: Date = new Date()
): ItemRevisaoEspacada | null {
  if (
    item.intervaloAnteriorDias === undefined ||
    item.fatorFacilidadeAnterior === undefined ||
    item.repeticoesAnteriores === undefined
  ) {
    return null;
  }

  const recalculado = calcularProximaRevisao(
    {
      intervaloAtualDias: item.intervaloAnteriorDias,
      fatorFacilidade: item.fatorFacilidadeAnterior,
      repeticoesConsecutivas: item.repeticoesAnteriores,
      acertou: tentativa.acertou,
      confianca: tentativa.confianca,
      tipoErro: tentativa.tipoErro,
    },
    dataBase
  );

  return {
    ...item,
    intervaloDias: recalculado.novoIntervaloDias,
    fatorFacilidade: recalculado.novoFatorFacilidade,
    repeticoes: recalculado.novasRepeticoes,
    proximaRevisaoData: recalculado.proximaDataIso,
  };
}
