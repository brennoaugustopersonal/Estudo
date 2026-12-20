import type { Concurso, Questao, TentativaRegistro } from '../types';
import { normalizarNomeBanca } from './examClipper';
import { disciplinasDeTreino } from './editalLinks';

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
  multibancas?: boolean;
}

export interface ResultadoSimuladoAdaptativo {
  aviso: string | null;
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
    disciplinaNomeNorm.length >= 6 && qNomeNorm.length >= 6 &&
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

function agruparPorDisciplina(concurso: Concurso, questoes: Questao[]) {
  const disciplinas = concurso.disciplinas.map(d => ({
    id: d.id,
    treino: disciplinasDeTreino(concurso.id, d),
    nomeNorm: normalizarTexto(d.nome),
    idNorm: normalizarTexto(d.id),
  }));
  const porDisciplina = new Map(disciplinas.map(d => [d.id, [] as Questao[]]));
  // Nos vínculos compartilhados, prefira o bloco específico ao bloco geral.
  const porEspecificidade = [...disciplinas].sort((a, b) => a.treino.size - b.treino.size);
  const disciplinaPorQuestao = new Map<string, string>();
  const aliases = new Map<string, string | undefined>();
  for (const q of questoes) {
    if (disciplinaPorQuestao.has(q.id)) continue;
    let id: string | undefined = q.disciplinaId;
    if (!porDisciplina.has(id)) {
      const chave = JSON.stringify([q.disciplinaId, q.disciplinaNome]);
      if (!aliases.has(chave)) {
        const disc = porEspecificidade.find(d => d.treino.has(q.disciplinaId))
          ?? disciplinas.find(d => questaoPertenceDisciplina(q, d.id, d.nomeNorm, d.idNorm));
        aliases.set(chave, disc?.id);
      }
      id = aliases.get(chave);
    }
    if (!id) continue;
    porDisciplina.get(id)!.push(q);
    disciplinaPorQuestao.set(q.id, id);
  }
  return { porDisciplina, disciplinaPorQuestao };
}

export function calcularPesosAdaptativos(
  concurso: Concurso,
  tentativas: TentativaRegistro[],
  questoes: Questao[],
  totalDesejado = 30
): PesoDisciplinaAdaptativo[] {
  return distribuirCotas(concurso, tentativas, agruparPorDisciplina(concurso, questoes), totalDesejado);
}

function distribuirCotas(
  concurso: Concurso,
  tentativas: TentativaRegistro[],
  { porDisciplina, disciplinaPorQuestao }: ReturnType<typeof agruparPorDisciplina>,
  totalDesejado: number
): PesoDisciplinaAdaptativo[] {
  const statsPorDiscId = new Map<string, { total: number; erros: number }>();
  for (const t of tentativas) {
    const id = disciplinaPorQuestao.get(t.questaoId);
    if (!id) continue;
    const atual = statsPorDiscId.get(id) || { total: 0, erros: 0 };
    atual.total += 1;
    if (!t.acertou) atual.erros += 1;
    statsPorDiscId.set(id, atual);
  }

  const baseSemCota = concurso.disciplinas.map((disc) => {
    const stats = statsPorDiscId.get(disc.id);
    const tentativasQtd = stats?.total ?? 0;
    const errosQtd = stats?.erros ?? 0;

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
      disponiveisQtd: porDisciplina.get(disc.id)!.length,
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

export function criarFiltroPerfilProva(concurso: Concurso, apenasConcursoAlvo = true, multibancas = false) {
  const bancas = new Set([concurso.banca, ...concurso.banca.split('/')].map(normalizarNomeBanca));
  const certoErrado = concurso.formatoProva === 'Certo / Errado com Penalidade';
  const formato = certoErrado ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA';
  const letras = certoErrado ? 'CE' : concurso.formatoProva.endsWith('E)') ? 'ABCDE' : 'ABCD';
  return (q: Questao) => {
    if (q.formato !== formato || q.foiAnulada) return false;
    if (apenasConcursoAlvo && !q.concursoAlvo.includes(concurso.id)) return false;
    if (!multibancas && !bancas.has(normalizarNomeBanca(q.banca))) return false;
    if (!letras.includes(q.gabaritoOficial.toUpperCase()) || q.gabaritoOficial.length !== 1) return false;
    return !q.alternativas || q.alternativas.map(a => a.letra.toUpperCase()).join('') === letras;
  };
}

export function montarSimuladoAdaptativo({
  concurso,
  tentativas,
  questoes,
  totalDesejado,
  formatoPreferido = 'TODOS',
  apenasConcursoAlvo = true,
  multibancas = false,
}: ParamsSimuladoAdaptativo): ResultadoSimuladoAdaptativo {
  const alvo = Math.max(1, Math.round(totalDesejado));
  const compativel = criarFiltroPerfilProva(concurso, apenasConcursoAlvo, multibancas);
  const candidatas = questoes.filter(q =>
    (formatoPreferido === 'TODOS' || q.formato === formatoPreferido) && compativel(q)
  );
  const grupos = agruparPorDisciplina(concurso, candidatas);
  const ultimaTentativaPorQuestao = construirMapaUltimaTentativa(tentativas);
  const disponiveis = grupos.disciplinaPorQuestao.size;
  const distribuicao = distribuirCotas(concurso, tentativas, grupos, Math.min(alvo, disponiveis));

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
  const restantes: Questao[] = [];

  for (const dist of distribuicao) {
    const itens = grupos.porDisciplina.get(dist.disciplinaId)!;
    itens.sort(ordenarPrioridadeQuestao);
    escolhidas.push(...itens.slice(0, dist.cotaQuestoes));
    restantes.push(...itens.slice(dist.cotaQuestoes));
  }

  // Completa até o total desejado se alguma disciplina do edital não tiver questões suficientes no banco
  if (escolhidas.length < alvo) {
    restantes.sort(ordenarPrioridadeQuestao);
    escolhidas.push(...restantes.slice(0, alvo - escolhidas.length));
  }

  // A prévia deve refletir a redistribuição das vagas quando uma matéria se esgota.
  for (const dist of distribuicao) {
    dist.cotaQuestoes = escolhidas.filter(q => grupos.disciplinaPorQuestao.get(q.id) === dist.disciplinaId).length;
  }
  distribuicao.sort((a, b) => b.cotaQuestoes - a.cotaQuestoes || b.prioridadeScore - a.prioridadeScore);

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
    ? concurso.regrasPontuacao.fatorPenalizacao
    : 0;

  const duracaoMinutosSugerida = Math.max(20, Math.round(escolhidas.length * 3));

  return {
    aviso: escolhidas.length < alvo
      ? `Banco insuficiente para este perfil. Disponíveis ${escolhidas.length} de ${alvo} itens solicitados.`
      : null,
    questoes: escolhidas,
    distribuicao,
    titulo: `${multibancas ? 'Treino multibancas' : 'Simulado Adaptativo'} · ${concurso.sigla} (${escolhidas.length} itens)`,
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
