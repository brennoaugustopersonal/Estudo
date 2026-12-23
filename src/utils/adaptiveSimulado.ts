import type { Concurso, Questao, TentativaRegistro } from '../types';
import { normalizarNomeBanca } from './examClipper';
import { assuntosDeTreino, disciplinasDeTreino } from './editalLinks';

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
  /** A duração sugerida é a do edital, e não a estimada por questão. */
  tempoDoEdital: boolean;
  /** Pontos por questão, quando o edital dá pesos diferentes às matérias. */
  pesos?: Record<string, number>;
  pontosMaximos: number;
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
  const assuntoDoTopico = new Map<string, string>();
  const disciplinas = concurso.disciplinas.map(d => {
    const assuntos = assuntosDeTreino(concurso.id, d);
    for (const { assunto, topicos } of assuntos) {
      for (const t of topicos) if (!assuntoDoTopico.has(t)) assuntoDoTopico.set(t, assunto);
    }
    return {
      id: d.id,
      treino: disciplinasDeTreino(concurso.id, d),
      topicos: new Set(assuntos.flatMap(a => a.topicos)),
      nomeNorm: normalizarTexto(d.nome),
      idNorm: normalizarTexto(d.id),
    };
  });
  const porDisciplina = new Map(disciplinas.map(d => [d.id, [] as Questao[]]));
  // Nos vínculos compartilhados, prefira o bloco específico ao bloco geral.
  const porEspecificidade = [...disciplinas].sort((a, b) => a.treino.size - b.treino.size);
  // O tópico do edital decide primeiro: cada banca reparte as mesmas matérias em disciplinas diferentes.
  const donosDoTopico = new Map<string, string[]>();
  for (const d of [...disciplinas].sort((a, b) => a.topicos.size - b.topicos.size)) {
    for (const t of d.topicos) donosDoTopico.set(t, [...(donosDoTopico.get(t) ?? []), d.id]);
  }
  const disciplinaPorQuestao = new Map<string, string>();
  const usosDoTopico = new Map<string, number>();
  const aliases = new Map<string, string | undefined>();
  for (const q of questoes) {
    if (disciplinaPorQuestao.has(q.id)) continue;
    const donos = donosDoTopico.get(q.topicoId);
    let id: string | undefined = donos?.[0];
    if (donos && donos.length > 1) {
      // Assunto cobrado em duas matérias do edital, como a geografia do estado: as questões se alternam entre elas.
      const uso = usosDoTopico.get(q.topicoId) ?? 0;
      usosDoTopico.set(q.topicoId, uso + 1);
      id = [...donos].sort((a, b) => Number(b === q.disciplinaId) - Number(a === q.disciplinaId))[uso % donos.length];
    }
    id ??= q.disciplinaId;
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
  return { porDisciplina, disciplinaPorQuestao, assuntoDoTopico };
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

  // Na prova completa valem as quantidades do edital; nos simulados menores, os erros do aluno pesam.
  const total = Math.max(0, Math.round(totalDesejado));
  const provaCompleta = total === baseSemCota.reduce((s, d) => s + d.questoesEdital, 0);
  const cotas = provaCompleta
    ? baseSemCota.map((d) => d.questoesEdital)
    : alocarCotasMaiorResto(baseSemCota.map((d) => d.prioridadeScore), total);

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
    const daQuestao = q.alternativas?.map(a => a.letra.toUpperCase()).join('') ?? letras;
    return daQuestao === letras || (letras === 'ABCD' && daQuestao === 'ABCDE' && q.tipo !== 'REAL');
  };
}

/** Em prova de A a D, a questão autoral entra sem a quinta alternativa. */
function ajustarAlternativas(concurso: Concurso, q: Questao): Questao {
  if (q.tipo === 'REAL' || q.alternativas?.length !== 5 || !concurso.formatoProva.endsWith('D)')) return q;
  const { E: _quinta, ...justificativaAlternativas } = q.justificativaAlternativas ?? {};
  return { ...q, alternativas: q.alternativas.slice(0, 4), justificativaAlternativas };
}

/** "4h30" vira 270. Prova em mais de um dia não tem tempo único. */
export function minutosDaProva(duracao?: string): number | null {
  const m = duracao?.match(/^(\d+)(?:h(\d{2})?| horas?)(?: na objetiva.*)?$/);
  return m ? Number(m[1]) * 60 + Number(m[2] ?? 0) : null;
}

/** Pontos de cada questão quando o edital dá pesos diferentes às matérias. */
function pesosDoEdital(concurso: Concurso, questoes: Questao[], disciplinaPorQuestao: Map<string, string>) {
  if (!concurso.edital || concurso.disciplinas.every((d) => d.peso === 1)) return undefined;
  const peso = new Map(concurso.disciplinas.map((d) => [d.id, d.valorQuestao ?? d.peso]));
  return Object.fromEntries(questoes.map((q) => [q.id, peso.get(disciplinaPorQuestao.get(q.id)!)!]));
}

/** Disciplinas na sequência do edital e questões do mesmo texto juntas, como no caderno da banca. */
function emOrdemDeProva(concurso: Concurso, questoes: Questao[], disciplinaPorQuestao: Map<string, string>): Questao[] {
  const posicao = new Map(concurso.disciplinas.map((d, i) => [d.id, i]));
  // Um bloco do edital pode reunir várias matérias: cada uma sai inteira antes da próxima.
  const materias = new Map(concurso.disciplinas.map((d) => [d.id, [...new Set([d.id, ...d.topicos.map((t) => t.questoesDisciplinaId)])]]));
  const primeiraDoTexto = new Map<string, number>();
  questoes.forEach((q, i) => {
    if (q.textoBase && !primeiraDoTexto.has(q.textoBase)) primeiraDoTexto.set(q.textoBase, i);
  });
  return questoes
    .map((q, i) => {
      const disciplinaId = disciplinaPorQuestao.get(q.id)!;
      return {
        q,
        disciplina: posicao.get(disciplinaId)!,
        materia: materias.get(disciplinaId)!.indexOf(q.disciplinaId),
        grupo: q.textoBase ? primeiraDoTexto.get(q.textoBase)! : i,
      };
    })
    .sort((a, b) => a.disciplina - b.disciplina || a.materia - b.materia || a.grupo - b.grupo)
    .map(({ q }) => q);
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

  const bancasDoEdital = new Set([concurso.banca, ...concurso.banca.split('/')].map(normalizarNomeBanca));
  // Prova do próprio cargo, prova da mesma banca, outra prova oficial, treino e, por fim, gabarito de lei já alterada.
  const origem = (q: Questao): number =>
    q.tipo !== 'REAL' ? 3
    : q.notaAdaptacao ? 4
    : q.provaDoCargo?.includes(concurso.id) ? 0
    : bancasDoEdital.has(normalizarNomeBanca(q.banca)) ? 1 : 2;
  /** 0 = errou por último, 1 = inédita, 2 = acertou. Questões fora do cargo vêm depois de todas as do cargo. */
  const faixa = (q: Questao): number => {
    const ultima = ultimaTentativaPorQuestao.get(q.id);
    return (q.concursoAlvo.includes(concurso.id) ? 0 : 3) + (ultima ? (ultima.acertou ? 2 : 0) : 1);
  };
  const assunto = (q: Questao): string => grupos.assuntoDoTopico.get(q.topicoId) ?? q.topicoId;
  const jaFeitas = new Map<string, number>();
  for (const q of candidatas) {
    if (ultimaTentativaPorQuestao.has(q.id)) jaFeitas.set(assunto(q), (jaFeitas.get(assunto(q)) ?? 0) + 1);
  }

  /**
   * Alterna os assuntos do edital, começando pelos menos treinados. Em cada assunto, a prova oficial vem antes do treino.
   * O assunto que só tem treino, como a lei do próprio órgão, entra intercalado para não ficar sempre de fora.
   */
  const ordenar = (itens: Questao[]): Questao[] => {
    const vezes = new Map<string, number>();
    const rodadas = new Map<string, { oficiais: Questao[]; treino: Questao[] }>();
    const emOrdem = [...itens].sort((a, b) => faixa(a) - faixa(b) || origem(a) - origem(b) || b.ano - a.ano || a.id.localeCompare(b.id));
    for (const q of emOrdem) {
      const f = faixa(q);
      const chave = `${f}|${assunto(q)}`;
      const vez = vezes.get(chave) ?? 0;
      vezes.set(chave, vez + 1);
      const rodada = `${f}|${String(vez + (f % 3 === 1 ? jaFeitas.get(assunto(q)) ?? 0 : 0)).padStart(5, '0')}`;
      const grupo = rodadas.get(rodada) ?? { oficiais: [], treino: [] };
      grupo[origem(q) < 3 ? 'oficiais' : 'treino'].push(q);
      rodadas.set(rodada, grupo);
    }
    return [...rodadas.keys()].sort().flatMap((r) => {
      const { oficiais, treino } = rodadas.get(r)!;
      return [oficiais, treino]
        .flatMap((lista) => lista.map((q, i) => ({ q, posicao: (i + 0.5) / lista.length })))
        .sort((a, b) => a.posicao - b.posicao)
        .map(({ q }) => q);
    });
  };

  const escolhidas: Questao[] = [];
  const restantes: Questao[] = [];

  for (const dist of distribuicao) {
    const ordenadas = ordenar(grupos.porDisciplina.get(dist.disciplinaId)!);
    // Os erros voltam em até metade da matéria. O resto é questão nova, para o simulado não virar repetição.
    const erros = ordenadas.filter((q) => faixa(q) === 0);
    const limite = Math.ceil(dist.cotaQuestoes / 2);
    const itens = [...erros.slice(0, limite), ...ordenadas.filter((q) => faixa(q) !== 0), ...erros.slice(limite)];
    escolhidas.push(...itens.slice(0, dist.cotaQuestoes));
    restantes.push(...itens.slice(dist.cotaQuestoes));
  }

  // Completa até o total desejado se alguma disciplina do edital não tiver questões suficientes no banco
  if (escolhidas.length < alvo) {
    escolhidas.push(...ordenar(restantes).slice(0, alvo - escolhidas.length));
  }

  const questoesDaProva = emOrdemDeProva(concurso, escolhidas, grupos.disciplinaPorQuestao).map(q => ajustarAlternativas(concurso, q));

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

  // Itens de certo ou errado pedem menos tempo que questões com quatro ou cinco alternativas.
  const minutosPorItem = concurso.formatoProva.startsWith('Certo') ? 2 : 3;
  const provaInteira = escolhidas.length === concurso.regrasPontuacao.totalQuestoes;
  const tempoDoEdital = provaInteira ? minutosDaProva(concurso.edital?.duracao) : null;
  const duracaoMinutosSugerida = tempoDoEdital ?? Math.max(20, Math.round(escolhidas.length * minutosPorItem));
  const pesos = pesosDoEdital(concurso, escolhidas, grupos.disciplinaPorQuestao);
  const pontosMaximos = pesos ? Object.values(pesos).reduce((s, p) => s + p, 0) : escolhidas.length;

  return {
    aviso: escolhidas.length < alvo
      ? `Há ${escolhidas.length} de ${alvo} questões com essas condições.`
      : null,
    questoes: questoesDaProva,
    pesos,
    pontosMaximos,
    tempoDoEdital: tempoDoEdital !== null,
    distribuicao,
    titulo: `Simulado ${concurso.sigla} (${escolhidas.length} questões)`,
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
