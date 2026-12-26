import { criarBusca, termosDaBusca } from './buscaTexto';
import { obterDataChaveLocal } from './engagementEngine';
import {
  ItemRevisaoEspacada,
  Questao,
  TentativaRegistro,
  TipoErroClassificacao,
} from '../types';
import { RegistroHistoricoXP } from '../types/gamification';
import { ModuloDisciplinaTeoria, TopicoTeoriaItem } from '../data/teoriaCompleta';

export const ROTULOS_TIPO_ERRO: Record<TipoErroClassificacao, string> = {
  FALTA_CONHECIMENTO: 'Falta de Conhecimento Teórico',
  ESQUECIMENTO: 'Esquecimento da Regra',
  INTERPRETACAO: 'Erro de Interpretação do Enunciado',
  DESATENCAO: 'Desatenção / Pegadinha da Banca',
  CONFUSAO_CONCEITUAL: 'Confusão entre Conceitos Afins',
  ERRO_CALCULO: 'Erro de Cálculo / Aplicação',
  APLICACAO_INADEQUADA: 'Aplicação Inadequada da Regra',
  FALTA_TEMPO: 'Falta de Tempo de Resolução',
  CHUTE: 'Acerto por Chute (Não consolidado)',
};

export function obterRotuloTipoErro(tipo?: string): string {
  if (!tipo) return ROTULOS_TIPO_ERRO.FALTA_CONHECIMENTO;
  return ROTULOS_TIPO_ERRO[tipo as TipoErroClassificacao] || tipo;
}

export interface CausaMaisFrequenteResultado {
  tipo: TipoErroClassificacao;
  rotulo: string;
  quantidade: number;
}

export function calcularCausaMaisFrequente(
  distribuicaoErros: Partial<Record<TipoErroClassificacao, number>>
): CausaMaisFrequenteResultado | null {
  let maiorTipo: TipoErroClassificacao | null = null;
  let maiorQtd = 0;

  for (const [tipo, qtd] of Object.entries(distribuicaoErros) as [
    TipoErroClassificacao,
    number | undefined,
  ][]) {
    if (typeof qtd === 'number' && qtd > maiorQtd) {
      maiorQtd = qtd;
      maiorTipo = tipo;
    }
  }

  if (!maiorTipo || maiorQtd <= 0) {
    return null;
  }

  return {
    tipo: maiorTipo,
    rotulo: obterRotuloTipoErro(maiorTipo),
    quantidade: maiorQtd,
  };
}

export interface MetricasReaisProntidao {
  questoesDificeisResolvidas: number;
  questoesDificeisAcertadas: number;
  simuladosCompletados: number;
  simuladosAprovados: number;
}

export function calcularMetricasReaisProntidao(params: {
  tentativas: TentativaRegistro[];
  todasQuestoes: Questao[];
  historicoXP: RegistroHistoricoXP[];
}): MetricasReaisProntidao {
  const { tentativas, todasQuestoes, historicoXP } = params;
  const mapaQuestoes = new Map<string, Questao>(
    todasQuestoes.map((q) => [q.id, q])
  );

  let questoesDificeisResolvidas = 0;
  let questoesDificeisAcertadas = 0;

  for (const tentativa of tentativas) {
    const questao = mapaQuestoes.get(tentativa.questaoId);
    if (questao?.nivelDificuldade === 'Difícil') {
      questoesDificeisResolvidas += 1;
      if (tentativa.acertou) {
        questoesDificeisAcertadas += 1;
      }
    }
  }

  const registrosSimulados = historicoXP.filter((h) => h.origem === 'SIMULADO');
  const simuladosCompletados = registrosSimulados.length;
  const simuladosAprovados = registrosSimulados.filter(
    (h) => h.pontosXP >= 150 || /aprovad/i.test(h.descricao)
  ).length;

  return {
    questoesDificeisResolvidas,
    questoesDificeisAcertadas,
    simuladosCompletados,
    simuladosAprovados,
  };
}

export function formatarDataIsoPtBr(dataIso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dataIso);
  if (!match) return dataIso;
  const [, ano, mes, dia] = match;
  return `${dia}/${mes}/${ano}`;
}

export function obterProximaDataRevisaoFormatada(
  itensRevisao: ItemRevisaoEspacada[],
  hojeIso: string = obterDataChaveLocal()
): string {
  if (!itensRevisao || itensRevisao.length === 0) {
    return 'Nenhuma agendada';
  }

  let menorData = itensRevisao[0].proximaRevisaoData;
  for (const item of itensRevisao) {
    if (item.proximaRevisaoData && item.proximaRevisaoData < menorData) {
      menorData = item.proximaRevisaoData;
    }
  }

  if (menorData <= hojeIso) {
    return 'Hoje';
  }

  return formatarDataIsoPtBr(menorData);
}

export function contarAnotacoesPreenchidas(
  anotacoes: Record<string, string> | undefined
): number {
  if (!anotacoes) return 0;
  return Object.values(anotacoes).filter((texto) => texto && texto.trim().length > 0).length;
}

export interface ResultadoBuscaTeoria {
  disciplinaId: string;
  disciplinaNome: string;
  disciplinaSigla: string;
  topico: TopicoTeoriaItem;
}

export function buscarTopicosTeoriaGlobal(
  modulos: ModuloDisciplinaTeoria[],
  termoBusca: string
): ResultadoBuscaTeoria[] {
  if (!termosDaBusca(termoBusca).length) return [];
  const encontra = criarBusca(termoBusca);

  const resultados: ResultadoBuscaTeoria[] = [];

  for (const modulo of modulos) {
    for (const topico of modulo.topicos) {
      const artigos = (topico.artigosOuFundamentos || []).join(' ');
      const mnemonicos = (topico.mnemonicos || [])
        .map((m) => `${m.sigla} ${m.significado} ${m.aplicacao}`)
        .join(' ');
      const textoIndexado =
        `${modulo.nome} ${modulo.sigla} ${topico.titulo} ${topico.subtitulo} ${topico.resumoDoutrinario} ${topico.armadilhaBanca || ''} ${artigos} ${mnemonicos}`;

      if (encontra(textoIndexado)) {
        resultados.push({
          disciplinaId: modulo.id,
          disciplinaNome: modulo.nome,
          disciplinaSigla: modulo.sigla,
          topico,
        });
      }
    }
  }

  // Quem tem o assunto no título vem antes de quem só o cita.
  return resultados.sort((a, b) => Number(encontra(b.topico.titulo)) - Number(encontra(a.topico.titulo)));
}
