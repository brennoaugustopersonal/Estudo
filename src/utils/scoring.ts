/**
 * Sistema de pontuação e cálculo de resultados para editais oficiais:
 * - CEBRASPE: Suporte a pontuação líquida (1 erro anula 1 acerto ou penalidade proporcional),
 *   bem como modelo de pontuação direta sem penalidade dependendo do edital.
 * - FSADU (Fundação Sousândrade): Múltipla escolha tradicional com pontuação direta por peso.
 */

import type { Concurso, Questao } from '../types';
import type { BlocoCaderno } from '../types/autonomy';

export interface RespostaSimuladoItem {
  questaoId: string;
  respostaUsuario: string;
  gabaritoOficial: string;
  foiAnulada?: boolean;
  peso?: number;
}

export interface RegrasPontuacaoSimulado {
  temPenalizacaoErro: boolean;
  fatorPenalizacao: number; // Ex: 1.0 = cada erro anula 1 acerto do mesmo peso; 0.5 = 2 erros anulam 1 acerto
  notaMinimaAprovacao: number;
  pontuacaoMaxima: number;
  blocos?: BlocoCaderno[];
}

export interface ResultadoSimuladoCalculado {
  notaMinimaAprovacao: number;
  blocos: (BlocoCaderno & { pontosLiquidos: number; totalQuestoes: number; atingiuMinimo: boolean })[];
  totalQuestoes: number;
  totalRespondidas: number;
  totalEmBranco: number;
  totalAcertos: number;
  totalErros: number;
  totalAnuladas: number;
  pontosBrutos: number;
  penalidadeTotal: number;
  pontosLiquidos: number;
  percentualAproveitamento: number;
  aprovado: boolean;
  mensagemCriterio: string;
}

/** `total` é a soma dos pontos do simulado; sem pesos, é o número de questões. */
export function calcularCorteProporcional(total: number, regras: Concurso['regrasPontuacao']): number {
  return Math.ceil((total * regras.notaMinimaAprovacao) / regras.pontuacaoMaxima);
}

// O boletim inclui omissões e anulações. Só respostas avaliáveis geram tentativas e SM-2.
export function avaliarSimulado(
  questoes: Questao[],
  respostas: Record<string, string>,
  temposPorQuestao: Record<string, number>,
  regras: RegrasPontuacaoSimulado,
  pesos: Record<string, number> = {}
) {
  const itens = questoes.map(q => ({
    questaoId: q.id,
    peso: pesos[q.id],
    respostaUsuario: respostas[q.id]?.trim() || '',
    gabaritoOficial: q.gabaritoOficial,
    foiAnulada: q.foiAnulada,
  }));
  const entradas = itens.flatMap((item, i) => {
    if (item.foiAnulada || !item.respostaUsuario) return [];
    return [{
      questao: questoes[i],
      respostaUsuario: item.respostaUsuario,
      tempoSegundos: Math.max(1, temposPorQuestao[item.questaoId] || 0),
      confianca: 'MEDIA' as const,
    }];
  });
  return { resultado: calcularResultadoSimulado(itens, regras), entradas };
}

function pontuarItens(
  respostas: RespostaSimuladoItem[],
  regras: RegrasPontuacaoSimulado
) {
  let acertos = 0;
  let erros = 0;
  let emBranco = 0;
  let anuladas = 0;
  let pontosBrutos = 0;
  let pesoErrado = 0;

  for (const item of respostas) {
    if (item.foiAnulada) {
      anuladas++;
      // Em concursos públicos, questão anulada geralmente atribui ponto a todos os candidatos
      const peso = item.peso ?? 1;
      pontosBrutos += peso;
      acertos++;
      continue;
    }

    if (!item.respostaUsuario || item.respostaUsuario.trim() === '') {
      emBranco++;
      continue;
    }

    const peso = item.peso ?? 1;
    if (item.respostaUsuario.toUpperCase() === item.gabaritoOficial.toUpperCase()) {
      acertos++;
      pontosBrutos += peso;
    } else {
      erros++;
      pesoErrado += peso;
    }
  }

  // O edital aplica o peso ao saldo (acertos menos erros): o erro custa o mesmo que o acerto vale.
  const penalidadeTotal = regras.temPenalizacaoErro ? Math.round(pesoErrado * regras.fatorPenalizacao * 100) / 100 : 0;
  const pontosLiquidosCalculados = pontosBrutos - penalidadeTotal;
  // Pontuação líquida mínima é 0
  const pontosLiquidos = Math.max(0, Math.round(pontosLiquidosCalculados * 100) / 100);

  return {
    totalQuestoes: respostas.length,
    totalRespondidas: acertos + erros - anuladas,
    totalEmBranco: emBranco,
    totalAcertos: acertos,
    totalErros: erros,
    totalAnuladas: anuladas,
    pontosBrutos,
    penalidadeTotal,
    pontosLiquidos,
  };
}

export function calcularResultadoSimulado(
  respostas: RespostaSimuladoItem[],
  regras: RegrasPontuacaoSimulado
): ResultadoSimuladoCalculado {
  const total = pontuarItens(respostas, regras);
  const percentualAproveitamento = regras.pontuacaoMaxima > 0
    ? Math.round((total.pontosLiquidos / regras.pontuacaoMaxima) * 1000) / 10
    : 0;
  const blocos = (regras.blocos ?? []).map(bloco => {
    const ids = new Set(bloco.questoesIds);
    const itens = respostas.filter(item => ids.has(item.questaoId));
    const { pontosLiquidos } = pontuarItens(itens, regras);
    return {
      ...bloco,
      totalQuestoes: itens.length,
      pontosLiquidos,
      atingiuMinimo: pontosLiquidos >= (bloco.notaMinimaBloco ?? 0),
    };
  });
  const insuficientes = blocos.filter(b => !b.atingiuMinimo);
  const atingiuCorte = total.pontosLiquidos >= regras.notaMinimaAprovacao;
  const aprovado = atingiuCorte && insuficientes.length === 0;
  let mensagemCriterio = atingiuCorte
    ? `Você passou do corte que definiu: ${regras.notaMinimaAprovacao.toLocaleString('pt-BR')} pontos.`
    : `Abaixo do corte que você definiu: ${regras.notaMinimaAprovacao.toLocaleString('pt-BR')} pontos.`;
  if (insuficientes.length) {
    mensagemCriterio += ` Mínimo não atingido em ${insuficientes.map(b => b.nome).join(', ')}.`;
  }
  return {
    ...total,
    notaMinimaAprovacao: regras.notaMinimaAprovacao,
    blocos,
    percentualAproveitamento,
    aprovado,
    mensagemCriterio,
  };
}

export interface ItemRespostaPorDisciplina {
  disciplinaId: string;
  disciplinaNome: string;
  respostaUsuario: string;
  gabaritoOficial: string;
  foiAnulada?: boolean;
  peso?: number;
}

export interface DesempenhoDisciplina {
  disciplinaId: string;
  disciplinaNome: string;
  totalQuestoes: number;
  acertos: number;
  erros: number;
  emBranco: number;
  pontosLiquidos: number;
  percentual: number;
}

export function calcularDesempenhoPorDisciplina(
  itens: ItemRespostaPorDisciplina[],
  fatorPenalizacao: number
): DesempenhoDisciplina[] {
  const mapa = new Map<
    string,
    {
      disciplinaId: string;
      disciplinaNome: string;
      totalQuestoes: number;
      acertos: number;
      erros: number;
      emBranco: number;
      pontosBrutos: number;
      pesoErrado: number;
      pontuacaoMaxima: number;
    }
  >();

  for (const item of itens) {
    const id = item.disciplinaId || 'geral';
    const nome = item.disciplinaNome || 'Geral';
    const peso = item.peso ?? 1;

    if (!mapa.has(id)) {
      mapa.set(id, {
        disciplinaId: id,
        disciplinaNome: nome,
        totalQuestoes: 0,
        acertos: 0,
        erros: 0,
        emBranco: 0,
        pontosBrutos: 0,
        pesoErrado: 0,
        pontuacaoMaxima: 0,
      });
    }

    const acc = mapa.get(id)!;
    acc.totalQuestoes += 1;
    acc.pontuacaoMaxima += peso;

    if (item.foiAnulada) {
      acc.acertos += 1;
      acc.pontosBrutos += peso;
      continue;
    }

    if (!item.respostaUsuario || item.respostaUsuario.trim() === '') {
      acc.emBranco += 1;
      continue;
    }

    if (item.respostaUsuario.toUpperCase() === item.gabaritoOficial.toUpperCase()) {
      acc.acertos += 1;
      acc.pontosBrutos += peso;
    } else {
      acc.erros += 1;
      acc.pesoErrado += peso;
    }
  }

  return Array.from(mapa.values())
    .map((entry) => {
      const penalidade = fatorPenalizacao > 0 ? entry.pesoErrado * fatorPenalizacao : 0;
      const pontosLiquidos = Math.max(
        0,
        Math.round((entry.pontosBrutos - penalidade) * 100) / 100
      );
      const percentual =
        entry.pontuacaoMaxima > 0
          ? Math.round((pontosLiquidos / entry.pontuacaoMaxima) * 1000) / 10
          : 0;

      return {
        disciplinaId: entry.disciplinaId,
        disciplinaNome: entry.disciplinaNome,
        totalQuestoes: entry.totalQuestoes,
        acertos: entry.acertos,
        erros: entry.erros,
        emBranco: entry.emBranco,
        pontosLiquidos,
        percentual,
      };
    })
    .sort((a, b) => b.totalQuestoes - a.totalQuestoes || a.disciplinaNome.localeCompare(b.disciplinaNome));
}
