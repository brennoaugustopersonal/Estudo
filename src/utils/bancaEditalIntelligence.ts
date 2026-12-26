import type { Concurso, Questao, TentativaRegistro } from '../types';
import type { MapaEditalVerticalizado } from '../types/autonomy';
import {
  calcularEstatisticasEditalVerticalizado,
  disciplinasDeTreino,
  gerarChaveSubitemEdital,
  resolverLinksTopicoEdital,
  topicosDeTreino,
} from './editalLinks';
import type { RefLei } from '../data/leis/leisPorAula';
import { PERFIS_BANCAS, resolverPerfilBanca, type BancaPerfilKey } from '../data/bancasPerfil';
import { normalizarNomeBanca } from './examClipper';

export interface EstatisticaDisciplinaBanca {
  disciplinaId: string;
  disciplinaNome: string;
  totalQuestoes: number;
  percentual: number;
}

/** Com menos que isso, as porcentagens dizem mais sobre o acaso do que sobre a banca. */
const MINIMO_OFICIAIS_RAIO_X = 60;

export interface RaioXBanca {
  bancaId: string;
  bancaFiltroCanonica: string | null;
  totalQuestoesBanco: number;
  questoesReaisOficiais: number;
  /** De onde saem as porcentagens abaixo: só das provas oficiais ou de todo o treino. */
  amostra: 'OFICIAL' | 'TREINO';
  /** Primeiro e último ano das provas da amostra oficial. */
  anosOficiais: [number, number] | null;
  percentualCertoErrado: number;
  percentualMultiplaEscolha: number;
  /** Parcela de itens "certo" entre as questões de certo ou errado da amostra oficial. */
  percentualGabaritoCerto: number | null;
  topDisciplinas: EstatisticaDisciplinaBanca[];
  topTopicos: { topicoId: string; topicoNome: string; disciplinaId: string; totalQuestoes: number }[];
  desempenhoAluno: {
    resolvidas: number;
    acertos: number;
    taxaAcerto: number | null;
    tempoMedioSegundos: number | null;
  };
  vereditoTatico: string;
}

export type NivelDominioDisciplina = 'NAO_INICIADO' | 'CRITICO' | 'EM_EVOLUCAO' | 'CONSOLIDADO';

export interface DominioDisciplinaEdital {
  disciplinaId: string;
  disciplinaNome: string;
  resolvidas: number;
  acertos: number;
  taxaAcerto: number | null;
  nivel: NivelDominioDisciplina;
}

export interface ProximoPassoEdital {
  disciplinaId: string;
  disciplinaNome: string;
  pesoDisciplina: number;
  topicoId: string;
  topicoNome: string;
  /** Questões deste assunto em provas oficiais do acervo. */
  questoesOficiais: number;
  percentualChecklist: number;
  taxaAcertoDisciplina: number | null;
  scoreImpacto: number;
  motivo: string;
  acaoRecomendada: 'teoria' | 'questoes' | 'leiSeca';
  teoriaModuloId?: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId?: string;
  leis: RefLei[];
}

export type EtapaTrilhaId = 'BASE' | 'CONSOLIDACAO' | 'PROVA_REAL';

export interface EtapaTrilhaProgressao {
  id: EtapaTrilhaId;
  titulo: string;
  subtitulo: string;
  concluida: boolean;
  atual: boolean;
  progressoPercentual: number;
  criterioTexto: string;
}

export interface TrilhaProgressaoEdital {
  etapaAtual: EtapaTrilhaId;
  progressoGeral: number;
  taxaAcertoEdital: number | null;
  totalResolvidasEdital: number;
  proximaMeta: string;
  etapas: EtapaTrilhaProgressao[];
}

function normalizarTexto(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const ALIASES_BANCA: Record<string, string[]> = {
  cebraspe: ['cebraspe', 'cespe', 'unb'],
  fgv: ['fgv', 'getulio vargas'],
  vunesp: ['vunesp'],
  fcc: ['fcc', 'carlos chagas'],
  ibfc: ['ibfc'],
  idecan: ['idecan'],
  aocp: ['aocp', 'instituto aocp'],
  fundatec: ['fundatec'],
  selecon: ['selecon'],
  fsadu: ['fsadu', 'sousa andrade', 'sousandrade'],
  uema: ['uema', 'paes'],
  nucepe: ['nucepe'],
  decex: ['decex', 'esa', 'espcex', 'exercito'],
  depens: ['depens', 'eear', 'fab', 'aeronautica'],
  marinha: ['marinha', 'cfn', 'cpespm', 'fuzileiro'],
  cesgranrio: ['cesgranrio'],
  quadrix: ['quadrix'],
  iades: ['iades'],
  consulplan: ['consulplan'],
};

export function questaoPertenceABanca(questao: Pick<Questao, 'banca'>, bancaId: string): boolean {
  const chave = resolverPerfilBanca(bancaId) ?? normalizarTexto(bancaId);
  if (!chave) return false;
  const aliases = Object.hasOwn(ALIASES_BANCA, chave) ? ALIASES_BANCA[chave] : [chave];
  // O solver atribui DECEx / VUNESP ao filtro VUNESP. Use a mesma partição aqui.
  const banca = normalizarTexto(normalizarNomeBanca(questao.banca || '')).replace(/[^a-z0-9]+/g, ' ');
  return aliases.some((alias) => ` ${banca} `.includes(` ${alias} `));
}

/** Perfil correspondente ao nome de banca que está no edital. */
export function perfilDaBanca(banca: string): BancaPerfilKey | undefined {
  return (Object.keys(PERFIS_BANCAS) as BancaPerfilKey[]).find((id) => questaoPertenceABanca({ banca }, id));
}

export function calcularRaioXBanca(
  bancaId: string,
  questoes: Questao[],
  tentativas: TentativaRegistro[]
): RaioXBanca {
  const questoesBanca = questoes.filter((q) => questaoPertenceABanca(q, bancaId));
  const total = questoesBanca.length;

  const idsBanca = new Set(questoesBanca.map((q) => q.id));
  // Recortes importados pelo aluno não passam pela conferência documental.
  const oficiais = questoesBanca.filter((q) => q.tipo === 'REAL' && !q.id.startsWith('recorte-'));
  const reais = oficiais.length;
  const usaOficiais = reais >= MINIMO_OFICIAIS_RAIO_X;
  const amostra = usaOficiais ? oficiais : questoesBanca;
  const percentual = (n: number, de = amostra.length) => (de > 0 ? Math.round((n / de) * 100) : 0);

  const porDisciplina = new Map<string, { nome: string; count: number }>();
  const porTopico = new Map<string, RaioXBanca['topTopicos'][number]>();
  const certoErrado = amostra.filter((q) => q.formato === 'CERTO_ERRADO');

  for (const q of amostra) {
    const atual = porDisciplina.get(q.disciplinaId);
    if (atual) atual.count++;
    else porDisciplina.set(q.disciplinaId, { nome: q.disciplinaNome, count: 1 });

    if (q.topicoId.endsWith('-outros')) continue; // reúne assuntos diversos, não é um assunto
    const topico = porTopico.get(q.topicoId);
    if (topico) topico.totalQuestoes++;
    else {
      porTopico.set(q.topicoId, {
        topicoId: q.topicoId, topicoNome: q.topicoNome, disciplinaId: q.disciplinaId, totalQuestoes: 1,
      });
    }
  }

  const topDisciplinas: EstatisticaDisciplinaBanca[] = Array.from(porDisciplina.entries())
    .map(([disciplinaId, info]) => ({
      disciplinaId,
      disciplinaNome: info.nome,
      totalQuestoes: info.count,
      percentual: percentual(info.count),
    }))
    .sort((a, b) => b.totalQuestoes - a.totalQuestoes)
    .slice(0, 5);

  const tentativasBanca = tentativas.filter((t) => idsBanca.has(t.questaoId));
  const resolvidas = tentativasBanca.length;
  const acertos = tentativasBanca.filter((t) => t.acertou).length;
  const taxaAcerto = resolvidas > 0 ? Math.round((acertos / resolvidas) * 100) : null;
  const tempoMedioSegundos =
    resolvidas > 0
      ? Math.round(
          tentativasBanca.reduce((acc, t) => acc + Math.max(0, t.tempoSegundos || 0), 0) / resolvidas
        )
      : null;

  let vereditoTatico: string;
  if (total === 0) {
    vereditoTatico =
      'Sem questões desta banca. Use as pegadinhas abaixo como guia de estudo.';
  } else if (resolvidas === 0) {
    vereditoTatico = `Comece com até ${Math.min(total, 15)} questões para avaliar seu desempenho.`;
  } else if ((taxaAcerto ?? 0) >= 80) {
    vereditoTatico = `Você acerta ${taxaAcerto}% nesta banca, em ${resolvidas} questões. Mantenha as revisões e treine o tempo de prova.`;
  } else if ((taxaAcerto ?? 0) >= 60) {
    vereditoTatico = `Você acerta ${taxaAcerto}% nesta banca, em ${resolvidas} questões. Estude as pegadinhas abaixo para passar de 80%.`;
  } else {
    vereditoTatico = `Você acerta ${taxaAcerto}% nesta banca, em ${resolvidas} questões. Revise as pegadinhas abaixo antes do próximo simulado.`;
  }

  return {
    bancaId,
    bancaFiltroCanonica: questoesBanca.length > 0 ? normalizarNomeBanca(questoesBanca[0].banca) : null,
    totalQuestoesBanco: total,
    questoesReaisOficiais: reais,
    amostra: usaOficiais ? 'OFICIAL' : 'TREINO',
    anosOficiais: usaOficiais
      ? [Math.min(...oficiais.map((q) => q.ano)), Math.max(...oficiais.map((q) => q.ano))]
      : null,
    percentualCertoErrado: percentual(certoErrado.length),
    percentualMultiplaEscolha: percentual(amostra.length - certoErrado.length),
    percentualGabaritoCerto: usaOficiais && certoErrado.length
      ? percentual(certoErrado.filter((q) => q.gabaritoOficial === 'C').length, certoErrado.length)
      : null,
    topDisciplinas,
    topTopicos: usaOficiais
      ? [...porTopico.values()].sort((a, b) => b.totalQuestoes - a.totalQuestoes).slice(0, 8)
      : [],
    desempenhoAluno: {
      resolvidas,
      acertos,
      taxaAcerto,
      tempoMedioSegundos,
    },
    vereditoTatico,
  };
}

export function calcularDominioDisciplinasEdital(
  concurso: Concurso,
  questoes: Questao[],
  tentativas: TentativaRegistro[]
): Record<string, DominioDisciplinaEdital> {
  const porId = new Map(questoes.map((q) => [q.id, q]));
  const respondidas = tentativas.flatMap((t) => {
    const q = porId.get(t.questaoId);
    return q ? [{ disciplinaId: q.disciplinaId, topicoId: q.topicoId, acertou: t.acertou }] : [];
  });

  const resultado: Record<string, DominioDisciplinaEdital> = {};
  for (const disc of concurso.disciplinas) {
    // Conta também o que foi praticado por um item do edital, mesmo que o banco classifique em outra disciplina.
    const disciplinas = disciplinasDeTreino(concurso.id, disc);
    const topicos = topicosDeTreino(concurso.id, disc);
    const daDisciplina = respondidas.filter((r) => disciplinas.has(r.disciplinaId) || topicos.has(r.topicoId));
    const resolvidas = daDisciplina.length;
    const acertos = daDisciplina.filter((r) => r.acertou).length;

    const taxaAcerto = resolvidas > 0 ? Math.round((acertos / resolvidas) * 100) : null;
    let nivel: NivelDominioDisciplina = 'NAO_INICIADO';
    if (taxaAcerto !== null) {
      if (taxaAcerto < 55) nivel = 'CRITICO';
      else if (taxaAcerto < 75) nivel = 'EM_EVOLUCAO';
      else nivel = 'CONSOLIDADO';
    }

    resultado[disc.id] = {
      disciplinaId: disc.id,
      disciplinaNome: disc.nome,
      resolvidas,
      acertos,
      taxaAcerto,
      nivel,
    };
  }

  return resultado;
}

export function calcularProximosPassosEdital(
  concurso: Concurso,
  editalVerticalizado: MapaEditalVerticalizado,
  dominioPorDisciplina: Record<string, DominioDisciplinaEdital>,
  limite = 5,
  incidencia: Record<string, number> = {}
): ProximoPassoEdital[] {
  const candidatos: ProximoPassoEdital[] = [];

  for (const disc of concurso.disciplinas) {
    const peso = Math.max(1, Number(disc.peso) || 1);
    const dominio = dominioPorDisciplina[disc.id];
    const taxa = dominio?.taxaAcerto ?? null;
    // Questões que a prova reserva a cada tópico, puxadas para os assuntos que mais caíram.
    const questoesPorTopico = (Math.max(1, disc.questoesQtd) * peso) / disc.topicos.length;
    const maiorIncidencia = Math.max(0, ...disc.topicos.map((t) => incidencia[t.id] ?? 0));

    for (const topico of disc.topicos) {
      const totalSub = topico.subitens.length;
      if (!totalSub) continue;
      let marcados = 0;
      let faltaTeoria = false;
      let faltaQuestoes = false;
      let faltaLei = false;
      let faltaRevisao = false;
      topico.subitens.forEach((_, idx) => {
        const prog = editalVerticalizado[gerarChaveSubitemEdital(concurso.id, topico.id, idx)];
        if (!prog?.teoria) faltaTeoria = true;
        if (!prog?.questoes) faltaQuestoes = true;
        if (!prog?.leiSeca) faltaLei = true;
        if (!prog?.revisao1 || !prog?.revisao2) faltaRevisao = true;
        marcados += [prog?.teoria, prog?.questoes, prog?.leiSeca, prog?.revisao1, prog?.revisao2].filter(Boolean).length;
      });

      const percentualChecklist = Math.round((marcados / (totalSub * 5)) * 100);
      const links = resolverLinksTopicoEdital(concurso.id, disc.id, topico);
      const lerLei = faltaLei && links.leis.length > 0;
      if (!faltaTeoria && !faltaQuestoes && !lerLei && !faltaRevisao && (taxa === null || taxa >= 80)) {
        continue;
      }

      const questoesOficiais = incidencia[topico.id] ?? 0;
      // Sem prova no acervo não é sinal de que o assunto não cai: fica neutro, e não no fim da fila.
      const fatorIncidencia = questoesOficiais > 0 ? 0.75 + (0.75 * questoesOficiais) / maiorIncidencia : 1;
      const fatorLacunaChecklist = (100 - percentualChecklist) / 100;
      const fatorDominio =
        taxa === null ? 1.15 : taxa < 55 ? 1.45 : taxa < 75 ? 1.15 : 0.75;

      const scoreImpacto = Math.round(
        questoesPorTopico * fatorIncidencia * (0.4 + fatorLacunaChecklist) * fatorDominio * 10
      );

      let acaoRecomendada: ProximoPassoEdital['acaoRecomendada'] = 'questoes';
      let motivo: string;
      if (faltaTeoria && links.teoriaModuloId) {
        acaoRecomendada = 'teoria';
        motivo = 'Comece pela aula.';
      } else if (faltaQuestoes) {
        motivo = 'Aula concluída. Agora resolva questões.';
      } else if (lerLei) {
        acaoRecomendada = 'leiSeca';
        motivo = 'Leia os artigos ligados a este tópico.';
      } else if (faltaRevisao && links.teoriaModuloId) {
        acaoRecomendada = 'teoria';
        motivo = 'Hora de revisar a aula.';
      } else {
        motivo = 'Resolva mais questões desta disciplina.';
      }
      if (taxa !== null && taxa < 55) {
        motivo = `Você acerta ${taxa}% nesta disciplina. ${motivo}`;
      }

      candidatos.push({
        disciplinaId: disc.id,
        disciplinaNome: disc.nome,
        pesoDisciplina: peso,
        topicoId: topico.id,
        topicoNome: topico.nome,
        questoesOficiais,
        percentualChecklist,
        taxaAcertoDisciplina: taxa,
        scoreImpacto,
        motivo,
        acaoRecomendada,
        teoriaModuloId: links.teoriaModuloId,
        teoriaTopicoId: links.teoriaTopicoId,
        questoesDisciplinaId: links.questoesDisciplinaId,
        leis: links.leis,
      });
    }
  }

  // Um assunto por disciplina em cada rodada: a lista curta não vira uma matéria só.
  const rodadas = new Map<string, number>();
  return candidatos
    .sort((a, b) => b.scoreImpacto - a.scoreImpacto || b.questoesOficiais - a.questoesOficiais)
    .map((passo) => {
      const rodada = rodadas.get(passo.disciplinaId) ?? 0;
      rodadas.set(passo.disciplinaId, rodada + 1);
      return { passo, rodada };
    })
    .sort((a, b) => a.rodada - b.rodada)
    .slice(0, limite)
    .map(({ passo }) => passo);
}

export function calcularTrilhaProgressaoEdital(
  concurso: Concurso,
  editalVerticalizado: MapaEditalVerticalizado,
  dominioPorDisciplina: Record<string, DominioDisciplinaEdital>,
  questoes?: Questao[],
  tentativas?: TentativaRegistro[]
): TrilhaProgressaoEdital {
  const statsEdital = calcularEstatisticasEditalVerticalizado(concurso, editalVerticalizado);

  let totalResolvidasEdital = 0;
  let totalAcertosEdital = 0;

  if (questoes && tentativas) {
    const discIdsEdital = new Set<string>();
    for (const disc of concurso.disciplinas) {
      for (const id of disciplinasDeTreino(concurso.id, disc)) discIdsEdital.add(id);
    }
    const mapaQuestaoDisc = new Map(questoes.map((q) => [q.id, q.disciplinaId]));
    for (const t of tentativas) {
      const discId = mapaQuestaoDisc.get(t.questaoId);
      if (discId && discIdsEdital.has(discId)) {
        totalResolvidasEdital++;
        if (t.acertou) totalAcertosEdital++;
      }
    }
  } else {
    const dominios = Object.values(dominioPorDisciplina);
    totalResolvidasEdital = dominios.reduce((acc, d) => acc + d.resolvidas, 0);
    totalAcertosEdital = dominios.reduce((acc, d) => acc + d.acertos, 0);
  }

  const taxaAcertoEdital =
    totalResolvidasEdital > 0 ? Math.round((totalAcertosEdital / totalResolvidasEdital) * 100) : null;

  const pctTeoria =
    statsEdital.totalSubitens > 0
      ? Math.round((statsEdital.subitensComTeoria / statsEdital.totalSubitens) * 100)
      : 0;
  const pctQuestoesChecklist =
    statsEdital.totalSubitens > 0
      ? Math.round((statsEdital.subitensComQuestoes / statsEdital.totalSubitens) * 100)
      : 0;
  const pctRevisao =
    statsEdital.totalSubitens > 0
      ? Math.round((statsEdital.subitensComRev1 / statsEdital.totalSubitens) * 100)
      : 0;

  const progBase = Math.min(
    100,
    Math.round((Math.min(1, pctTeoria / 40) * 50 + Math.min(1, totalResolvidasEdital / 50) * 50))
  );
  const baseConcluida = pctTeoria >= 40 && totalResolvidasEdital >= 50;

  const progConsolidacao = Math.min(
    100,
    Math.round(
      (Math.min(1, ((pctTeoria + pctQuestoesChecklist) / 2) / 70) * 60 +
        Math.min(1, (taxaAcertoEdital ?? 0) / 65) * 40)
    )
  );
  const consolidacaoConcluida =
    baseConcluida &&
    (pctTeoria + pctQuestoesChecklist) / 2 >= 70 &&
    (taxaAcertoEdital ?? 0) >= 65;

  const progProvaReal = Math.min(
    100,
    Math.round(
      (Math.min(1, statsEdital.percentualGeral / 85) * 40 +
        Math.min(1, pctRevisao / 50) * 30 +
        Math.min(1, (taxaAcertoEdital ?? 0) / 75) * 30)
    )
  );
  const provaRealConcluida =
    consolidacaoConcluida &&
    statsEdital.percentualGeral >= 85 &&
    pctRevisao >= 50 &&
    (taxaAcertoEdital ?? 0) >= 75;

  const etapaAtual: EtapaTrilhaId = !baseConcluida
    ? 'BASE'
    : !consolidacaoConcluida
      ? 'CONSOLIDACAO'
      : 'PROVA_REAL';

  let proximaMeta = '';
  if (!baseConcluida) {
    proximaMeta =
      pctTeoria < 40
        ? `Avance a Teoria do edital até 40% (atual: ${pctTeoria}%) e resolva pelo menos 50 questões.`
        : `Resolva mais ${Math.max(1, 50 - totalResolvidasEdital)} questões do edital para concluir a etapa Base.`;
  } else if (!consolidacaoConcluida) {
    proximaMeta =
      (taxaAcertoEdital ?? 0) < 65
        ? `Eleve sua taxa média de acerto no edital para ≥ 65% (atual: ${taxaAcertoEdital ?? 0}%).`
        : `Complete 70% de Teoria + Questões nos subitens do edital (atual: ${Math.round((pctTeoria + pctQuestoesChecklist) / 2)}%).`;
  } else if (!provaRealConcluida) {
    proximaMeta = `Atinja ≥ 85% do checklist, ≥ 50% em Revisão 1 e ≥ 75% de acerto para fechar o nível de simulação.`;
  } else {
    proximaMeta = `Meta de simulação atingida! Foque em simulados cronometrados e manutenção de revisões espaçadas.`;
  }

  const progressoGeral = Math.round((progBase + progConsolidacao + progProvaReal) / 3);

  return {
    etapaAtual,
    progressoGeral,
    taxaAcertoEdital,
    totalResolvidasEdital,
    proximaMeta,
    etapas: [
      {
        id: 'BASE',
        titulo: '1. Base',
        subtitulo: 'Construção de repertório teórico e primeiras baterias',
        concluida: baseConcluida,
        atual: etapaAtual === 'BASE',
        progressoPercentual: progBase,
        criterioTexto: '40% da teoria estudada e 50 questões resolvidas',
      },
      {
        id: 'CONSOLIDACAO',
        titulo: '2. Consolidação',
        subtitulo: 'Fechamento de lacunas e acerto consistente',
        concluida: consolidacaoConcluida,
        atual: etapaAtual === 'CONSOLIDACAO',
        progressoPercentual: progConsolidacao,
        criterioTexto: '70% de teoria e questões, com 65% de acerto',
      },
      {
        id: 'PROVA_REAL',
        titulo: '3. Simulação',
        subtitulo: 'Revisão espaçada ativa e performance competitiva',
        concluida: provaRealConcluida,
        atual: etapaAtual === 'PROVA_REAL',
        progressoPercentual: progProvaReal,
        criterioTexto: '85% do edital, metade revisado, com 75% de acerto',
      },
    ],
  };
}
