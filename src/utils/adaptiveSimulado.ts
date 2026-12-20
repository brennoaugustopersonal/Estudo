import type { Concurso, Questao, TentativaRegistro } from '../types';

export interface PesoDisciplinaAdaptativo {
  disciplinaId: string;
  nome: string;
  pesoEdital: number;
  questoesEdital: number;
  tentativasQtd: number;
  errosQtd: number;
  taxaErro: number; // 0..1 (para disciplinas sem histórico, usa 0 em exibicao e neutro no score)
  semHistorico: boolean;
  multiplicadorAdaptativo: number;
  prioridadeScore: number;
  cotaQuestoes: number;
  disponiveisQtd: number;
}

export interface ParamsSimuladoAdaptativo {
  concurso: Concurso;
  tentativas: TentativaRegistro[];
  questoes: Questao[];
  totalDesejado: number;
  formatoPreferido?: 'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO';
  apenasConcursoAlvo?: boolean;
}

export interface ResultadoSimuladoAdaptativo {
  questoes: Questao[];
  distribuicao: PesoDisciplinaAdaptativo[];
  titulo: string;
  resumo: string;
  totalErrosPriorizados: number;
  totalIneditas: number;
  fatorPenalidadeSugerido: number;
  duracaoMinutosSugerida: number;
}

function normalizarTexto(valor: string): string {
  return valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function construirMapaUltimaTentativa(tentativas: TentativaRegistro[]): Map<string, TentativaRegistro> {
  const mapa = new Map<string, TentativaRegistro>();
  for (const t of tentativas) {
    const anterior = mapa.get(t.questaoId);
    if (!anterior) {
      mapa.set(t.questaoId, t);
    } else if (t.dataTentativa >= anterior.dataTentativa) {
      mapa.set(t.questaoId, t);
    }
  }
  return mapa;
}

function questaoPertenceDisciplina(
  q: Questao,
  disciplinaId: string,
  disciplinaNomeNorm: string,
  disciplinaIdNorm: string
): boolean {
  if (q.disciplinaId === disciplinaId) return true;
  const qIdNorm = normalizarTexto(q.disciplinaId);
  const qNomeNorm = normalizarTexto(q.disciplinaNome);
  if (qIdNorm === disciplinaIdNorm || qNomeNorm === disciplinaNomeNorm) return true;
  if (
    disciplinaNomeNorm.length >= 6 &&
    (qNomeNorm.includes(disciplinaNomeNorm) || disciplinaNomeNorm.includes(qNomeNorm))
  ) {
    return true;
  }
  return false;
}

function alocarCotasMaiorResto(scores: number[], total: number): number[] {
  const n = scores.length;
  if (n === 0 || total <= 0) return scores.map(() => 0);
  const soma = scores.reduce((acc, s) => acc + Math.max(0, s), 0);
  if (soma <= 0) {
    const base = Math.floor(total / n);
    let resto = total - base * n;
    return scores.map(() => {
      if (resto > 0) {
        resto -= 1;
        return base + 1;
      }
      return base;
    });
  }

  const exatos = scores.map((s) => (Math.max(0, s) / soma) * total);
  const inteiros = exatos.map((v) => Math.floor(v));
  let faltam = total - inteiros.reduce((acc, v) => acc + v, 0);

  const ordemRestos = exatos
    .map((v, idx) => ({ idx, frac: v - Math.floor(v), score: scores[idx] }))
    .sort((a, b) => (b.frac !== a.frac ? b.frac - a.frac : b.score - a.score));

  let cursor = 0;
  while (faltam > 0 && cursor < ordemRestos.length) {
    inteiros[ordemRestos[cursor].idx] += 1;
    faltam -= 1;
    cursor += 1;
    if (cursor >= ordemRestos.length && faltam > 0) cursor = 0;
  }

  return inteiros;
}

export function calcularPesosAdaptativos(
  concurso: Concurso,
  tentativas: TentativaRegistro[],
  questoes: Questao[],
  totalDesejado = 30
): PesoDisciplinaAdaptativo[] {
  const disciplinas = concurso.disciplinas;
  if (!disciplinas || disciplinas.length === 0) return [];

  const questaoPorId = new Map<string, Questao>();
  for (const q of questoes) {
    questaoPorId.set(q.id, q);
  }

  // Estatísticas de tentativas agrupadas por disciplinaId real da questão e nome normalizado
  const statsPorDiscId = new Map<string, { total: number; erros: number }>();
  for (const t of tentativas) {
    const q = questaoPorId.get(t.questaoId);
    if (!q) continue;
    const atual = statsPorDiscId.get(q.disciplinaId) || { total: 0, erros: 0 };
    atual.total += 1;
    if (!t.acertou) atual.erros += 1;
    statsPorDiscId.set(q.disciplinaId, atual);
  }

  const baseSemCota = disciplinas.map((disc) => {
    const discNomeNorm = normalizarTexto(disc.nome);
    const discIdNorm = normalizarTexto(disc.id);

    const questoesDaDisc = questoes.filter((q) =>
      questaoPertenceDisciplina(q, disc.id, discNomeNorm, discIdNorm)
    );
    const idsDisc = new Set(questoesDaDisc.map((q) => q.disciplinaId));
    idsDisc.add(disc.id);

    let tentativasQtd = 0;
    let errosQtd = 0;
    for (const id of idsDisc) {
      const st = statsPorDiscId.get(id);
      if (st) {
        tentativasQtd += st.total;
        errosQtd += st.erros;
      }
    }

    const semHistorico = tentativasQtd === 0;
    const taxaErroReal = semHistorico ? 0 : errosQtd / tentativasQtd;
    // Sem histórico recebe leve viés neutro (0.35) para não perder espaço para disciplinas ainda não vistas
    const taxaErroEfetiva = semHistorico ? 0.35 : taxaErroReal;
    const multiplicadorAdaptativo = Number((1 + taxaErroEfetiva * 1.4).toFixed(3));
    const questoesEdital = Math.max(1, disc.questoesQtd || 1);
    const pesoEdital = questoesEdital * Math.max(1, disc.peso || 1);
    const prioridadeScore = Number((pesoEdital * multiplicadorAdaptativo).toFixed(3));

    return {
      disciplinaId: disc.id,
      nome: disc.nome,
      pesoEdital,
      questoesEdital,
      tentativasQtd,
      errosQtd,
      taxaErro: taxaErroReal,
      semHistorico,
      multiplicadorAdaptativo,
      prioridadeScore,
      cotaQuestoes: 0,
      disponiveisQtd: questoesDaDisc.length,
    };
  });

  const cotas = alocarCotasMaiorResto(
    baseSemCota.map((d) => d.prioridadeScore),
    Math.max(0, Math.round(totalDesejado))
  );

  return baseSemCota
    .map((item, idx) => ({
      ...item,
      cotaQuestoes: cotas[idx],
    }))
    .sort((a, b) => b.cotaQuestoes - a.cotaQuestoes || b.prioridadeScore - a.prioridadeScore);
}

export function montarSimuladoAdaptativo({
  concurso,
  tentativas,
  questoes,
  totalDesejado,
  formatoPreferido = 'TODOS',
  apenasConcursoAlvo = false,
}: ParamsSimuladoAdaptativo): ResultadoSimuladoAdaptativo {
  const alvo = Math.max(1, Math.min(Math.round(totalDesejado), questoes.length || 1));
  const poolBase = questoes.filter((q) => {
    if (formatoPreferido !== 'TODOS' && q.formato !== formatoPreferido) return false;
    if (apenasConcursoAlvo && !q.concursoAlvo.includes(concurso.id)) return false;
    return true;
  });

  const poolEfetivo = poolBase.length > 0 ? poolBase : questoes;
  const ultimaTentativaPorQuestao = construirMapaUltimaTentativa(tentativas);
  const distribuicao = calcularPesosAdaptativos(concurso, tentativas, poolEfetivo, alvo);

  const ordenarPrioridadeQuestao = (a: Questao, b: Questao): number => {
    const aAlvo = a.concursoAlvo.includes(concurso.id) ? 0 : 1;
    const bAlvo = b.concursoAlvo.includes(concurso.id) ? 0 : 1;
    if (aAlvo !== bAlvo) return aAlvo - bAlvo;

    const ta = ultimaTentativaPorQuestao.get(a.id);
    const tb = ultimaTentativaPorQuestao.get(b.id);
    const prioA = ta ? (ta.acertou ? 2 : 0) : 1; // 0 = errou por último, 1 = inédita, 2 = acertou
    const prioB = tb ? (tb.acertou ? 2 : 0) : 1;
    if (prioA !== prioB) return prioA - prioB;

    // Dentro da mesma faixa, prioriza mais recente e depois id estável
    if (b.ano !== a.ano) return b.ano - a.ano;
    return a.id.localeCompare(b.id);
  };

  const escolhidas: Questao[] = [];
  const idsUsados = new Set<string>();

  for (const dist of distribuicao) {
    if (dist.cotaQuestoes <= 0) continue;
    const discNomeNorm = normalizarTexto(dist.nome);
    const discIdNorm = normalizarTexto(dist.disciplinaId);

    const candidatas = poolEfetivo
      .filter(
        (q) =>
          !idsUsados.has(q.id) &&
          questaoPertenceDisciplina(q, dist.disciplinaId, discNomeNorm, discIdNorm)
      )
      .sort(ordenarPrioridadeQuestao);

    const selecionadas = candidatas.slice(0, dist.cotaQuestoes);
    for (const q of selecionadas) {
      idsUsados.add(q.id);
      escolhidas.push(q);
    }
  }

  // Completa até o total desejado se alguma disciplina do edital não tiver questões suficientes no banco
  if (escolhidas.length < alvo) {
    const restantes = poolEfetivo
      .filter((q) => !idsUsados.has(q.id))
      .sort(ordenarPrioridadeQuestao);

    for (const q of restantes) {
      if (escolhidas.length >= alvo) break;
      idsUsados.add(q.id);
      escolhidas.push(q);
    }
  }

  const totalErrosPriorizados = escolhidas.filter((q) => {
    const t = ultimaTentativaPorQuestao.get(q.id);
    return Boolean(t && !t.acertou);
  }).length;

  const totalIneditas = escolhidas.filter((q) => !ultimaTentativaPorQuestao.has(q.id)).length;
  const top3 = distribuicao
    .filter((d) => d.cotaQuestoes > 0)
    .slice(0, 3)
    .map((d) => `${d.nome} (${d.cotaQuestoes})`);

  const fatorPenalidadeSugerido = concurso.regrasPontuacao.temPenalizacaoErro
    ? concurso.regrasPontuacao.fatorPenalizacao || 1
    : 0;

  const duracaoMinutosSugerida = Math.max(20, Math.round(escolhidas.length * 3));

  return {
    questoes: escolhidas,
    distribuicao,
    titulo: `Simulado Adaptativo · ${concurso.sigla} (${escolhidas.length} itens)`,
    resumo:
      top3.length > 0
        ? `Priorizou ${top3.join(', ')} · ${totalErrosPriorizados} revisão(ões) de erro e ${totalIneditas} inédita(s).`
        : `${escolhidas.length} questões selecionadas pelos pesos do edital.`,
    totalErrosPriorizados,
    totalIneditas,
    fatorPenalidadeSugerido,
    duracaoMinutosSugerida,
  };
}
