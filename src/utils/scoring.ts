/**
 * Sistema de pontuação e cálculo de resultados para editais oficiais:
 * - CEBRASPE: Suporte a pontuação líquida (1 erro anula 1 acerto ou penalidade proporcional),
 *   bem como modelo de pontuação direta sem penalidade dependendo do edital.
 * - FSADU (Fundação Sousândrade): Múltipla escolha tradicional com pontuação direta por peso.
 */

export interface RespostaSimuladoItem {
  questaoId: string;
  respostaUsuario: string;
  gabaritoOficial: string;
  foiAnulada?: boolean;
  peso?: number;
}

export interface RegrasPontuacaoSimulado {
  temPenalizacaoErro: boolean;
  fatorPenalizacao: number; // Ex: 1.0 = cada erro anula 1 acerto; 0.5 = 2 erros anulam 1 acerto
  notaMinimaAprovacao: number;
  pontuacaoMaxima: number;
}

export interface ResultadoSimuladoCalculado {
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

export function calcularResultadoSimulado(
  respostas: RespostaSimuladoItem[],
  regras: RegrasPontuacaoSimulado
): ResultadoSimuladoCalculado {
  let acertos = 0;
  let erros = 0;
  let emBranco = 0;
  let anuladas = 0;
  let pontosBrutos = 0;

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
    }
  }

  const penalidadeTotal = regras.temPenalizacaoErro ? erros * regras.fatorPenalizacao : 0;
  const pontosLiquidosCalculados = pontosBrutos - penalidadeTotal;
  // Pontuação líquida mínima é 0
  const pontosLiquidos = Math.max(0, Math.round(pontosLiquidosCalculados * 100) / 100);

  const totalQuestoes = respostas.length;
  const percentualAproveitamento = totalQuestoes > 0
    ? Math.round((pontosLiquidos / regras.pontuacaoMaxima) * 1000) / 10
    : 0;

  const aprovado = pontosLiquidos >= regras.notaMinimaAprovacao;
  const mensagemCriterio = aprovado
    ? `Atingiu a nota de corte mínima de ${regras.notaMinimaAprovacao} pontos.`
    : `Abaixo da pontuação mínima exigida (${regras.notaMinimaAprovacao} pontos).`;

  return {
    totalQuestoes,
    totalRespondidas: acertos + erros,
    totalEmBranco: emBranco,
    totalAcertos: acertos,
    totalErros: erros,
    totalAnuladas: anuladas,
    pontosBrutos,
    penalidadeTotal,
    pontosLiquidos,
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
    }
  }

  return Array.from(mapa.values())
    .map((entry) => {
      const penalidade = fatorPenalizacao > 0 ? entry.erros * fatorPenalizacao : 0;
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

