import type { Concurso, Questao, TentativaRegistro } from '../types';
import type { MapaEditalVerticalizado } from '../types/autonomy';
import {
  calcularEstatisticasEditalVerticalizado,
  disciplinasDeTreino,
  gerarChaveSubitemEdital,
  resolverLinksTopicoEdital,
} from './editalLinks';
import { resolverPerfilBanca } from '../data/bancasPerfil';
import { normalizarNomeBanca } from './examClipper';

export interface EstatisticaDisciplinaBanca {
  disciplinaId: string;
  disciplinaNome: string;
  totalQuestoes: number;
  percentual: number;
}

export interface RaioXBanca {
  bancaId: string;
  bancaFiltroCanonica: string | null;
  totalQuestoesBanco: number;
  questoesReaisOficiais: number;
  percentualCertoErrado: number;
  percentualMultiplaEscolha: number;
  topDisciplinas: EstatisticaDisciplinaBanca[];
  dificuldadeDistribuicao: {
    facil: number;
    media: number;
    dificil: number;
  };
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
  prioridade: 'Alta' | 'Média' | 'Baixa';
  percentualChecklist: number;
  taxaAcertoDisciplina: number | null;
  scoreImpacto: number;
  motivo: string;
  acaoRecomendada: 'teoria' | 'questoes' | 'leiSeca';
  teoriaModuloId?: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId?: string;
  leiSecaDiplomaId?: string;
  leiSecaBusca?: string;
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

export function questaoPertenceABanca(questao: Questao, bancaId: string): boolean {
  const chave = resolverPerfilBanca(bancaId) ?? normalizarTexto(bancaId);
  if (!chave) return false;
  const aliases = Object.hasOwn(ALIASES_BANCA, chave) ? ALIASES_BANCA[chave] : [chave];
  // O solver atribui DECEx / VUNESP ao filtro VUNESP. Use a mesma partição aqui.
  const banca = normalizarTexto(normalizarNomeBanca(questao.banca || '')).replace(/[^a-z0-9]+/g, ' ');
  return aliases.some((alias) => ` ${banca} `.includes(` ${alias} `));
}

export function calcularRaioXBanca(
  bancaId: string,
  questoes: Questao[],
  tentativas: TentativaRegistro[]
): RaioXBanca {
  const questoesBanca = questoes.filter((q) => questaoPertenceABanca(q, bancaId));
  const total = questoesBanca.length;

  let reais = 0;
  let certoErrado = 0;
  let multipla = 0;
  let facil = 0;
  let media = 0;
  let dificil = 0;

  const porDisciplina = new Map<string, { nome: string; count: number }>();
  const idsBanca = new Set<string>();

  for (const q of questoesBanca) {
    idsBanca.add(q.id);
    // Recortes importados pelo aluno não passam pela conferência documental.
    if (q.tipo === 'REAL' && !q.id.startsWith('recorte-')) reais++;
    if (q.formato === 'CERTO_ERRADO') certoErrado++;
    else multipla++;

    const dif = normalizarTexto(q.nivelDificuldade || 'medio');
    if (dif.includes('facil')) facil++;
    else if (dif.includes('dificil')) dificil++;
    else media++;

    const atual = porDisciplina.get(q.disciplinaId);
    if (atual) atual.count++;
    else porDisciplina.set(q.disciplinaId, { nome: q.disciplinaNome, count: 1 });
  }

  const topDisciplinas: EstatisticaDisciplinaBanca[] = Array.from(porDisciplina.entries())
    .map(([disciplinaId, info]) => ({
      disciplinaId,
      disciplinaNome: info.nome,
      totalQuestoes: info.count,
      percentual: total > 0 ? Math.round((info.count / total) * 100) : 0,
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
      'Sem questões desta banca no banco ativo. O perfil é qualitativo e as porcentagens não têm amostra.';
  } else if (resolvidas === 0) {
    vereditoTatico = `Comece com até ${Math.min(total, 15)} questões para avaliar seu desempenho.`;
  } else if ((taxaAcerto ?? 0) >= 80) {
    vereditoTatico = `Excelente domínio nesta banca (${taxaAcerto}% em ${resolvidas} questões). Mantenha revisões espaçadas e foco em tempo de prova.`;
  } else if ((taxaAcerto ?? 0) >= 60) {
    vereditoTatico = `Bom ritmo nesta banca (${taxaAcerto}% em ${resolvidas} questões). Ataque os distratores típicos para romper a barreira dos 80%.`;
  } else {
    vereditoTatico = `Atenção prioritária: ${taxaAcerto}% de acerto em ${resolvidas} questões desta banca. Revise as pegadinhas abaixo antes do próximo simulado.`;
  }

  return {
    bancaId,
    bancaFiltroCanonica: questoesBanca.length > 0 ? normalizarNomeBanca(questoesBanca[0].banca) : null,
    totalQuestoesBanco: total,
    questoesReaisOficiais: reais,
    percentualCertoErrado: total > 0 ? Math.round((certoErrado / total) * 100) : 0,
    percentualMultiplaEscolha: total > 0 ? Math.round((multipla / total) * 100) : 0,
    topDisciplinas,
    dificuldadeDistribuicao: { facil, media, dificil },
    desempenhoAluno: {
      resolvidas,
      acertos,
      taxaAcerto,
      tempoMedioSegundos,
    },
    vereditoTatico: total
      ? `As porcentagens mostram a composição do treino disponível. ${reais ? '' : 'Sem itens oficiais verificados. '}${vereditoTatico}`
      : vereditoTatico,
  };
}

export function calcularDominioDisciplinasEdital(
  concurso: Concurso,
  questoes: Questao[],
  tentativas: TentativaRegistro[]
): Record<string, DominioDisciplinaEdital> {
  const mapaQuestaoDisciplina = new Map<string, string>();
  for (const q of questoes) {
    mapaQuestaoDisciplina.set(q.id, q.disciplinaId);
  }

  const contagemPorDisciplina = new Map<string, { resolvidas: number; acertos: number }>();
  for (const t of tentativas) {
    const discId = mapaQuestaoDisciplina.get(t.questaoId);
    if (!discId) continue;
    const prev = contagemPorDisciplina.get(discId) || { resolvidas: 0, acertos: 0 };
    prev.resolvidas++;
    if (t.acertou) prev.acertos++;
    contagemPorDisciplina.set(discId, prev);
  }

  const resultado: Record<string, DominioDisciplinaEdital> = {};
  for (const disc of concurso.disciplinas) {
    let resolvidas = 0;
    let acertos = 0;
    for (const id of disciplinasDeTreino(concurso.id, disc)) {
      const stats = contagemPorDisciplina.get(id);
      resolvidas += stats?.resolvidas ?? 0;
      acertos += stats?.acertos ?? 0;
    }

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
  limite = 5
): ProximoPassoEdital[] {
  const candidatos: ProximoPassoEdital[] = [];

  for (const disc of concurso.disciplinas) {
    const peso = Math.max(1, Number(disc.peso) || 1);
    const dominio = dominioPorDisciplina[disc.id];
    const taxa = dominio?.taxaAcerto ?? null;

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
      const lerLei = faltaLei && links.leiSecaDiplomaId;
      if (!faltaTeoria && !faltaQuestoes && !lerLei && !faltaRevisao && (taxa === null || taxa >= 80)) {
        continue;
      }

      const pesoPrioridade =
        topico.prioridadeEstudo === 'Alta' ? 3 : topico.prioridadeEstudo === 'Média' ? 2 : 1;
      const fatorLacunaChecklist = (100 - percentualChecklist) / 100;
      const fatorDominio =
        taxa === null ? 1.15 : taxa < 55 ? 1.45 : taxa < 75 ? 1.15 : 0.75;

      const scoreImpacto = Math.round(
        peso * pesoPrioridade * (0.4 + fatorLacunaChecklist) * fatorDominio * 10
      );

      let acaoRecomendada: ProximoPassoEdital['acaoRecomendada'] = 'questoes';
      let motivo: string;
      if (faltaTeoria && links.teoriaModuloId) {
        acaoRecomendada = 'teoria';
        motivo = 'Estude a base teórica pendente.';
      } else if (faltaQuestoes) {
        motivo = 'Pratique com questões para consolidar a teoria.';
      } else if (lerLei) {
        acaoRecomendada = 'leiSeca';
        motivo = 'Confira o diploma de referência e marque a leitura.';
      } else if (faltaRevisao && links.teoriaModuloId) {
        acaoRecomendada = 'teoria';
        motivo = 'Revise a aula e registre a revisão no checklist.';
      } else {
        motivo = 'Reforce a disciplina com outra bateria de questões.';
      }
      if (taxa !== null && taxa < 55) {
        motivo = `Ponto crítico em ${disc.nome} (${taxa}% de acerto). ${motivo}`;
      }

      candidatos.push({
        disciplinaId: disc.id,
        disciplinaNome: disc.nome,
        pesoDisciplina: peso,
        topicoId: topico.id,
        topicoNome: topico.nome,
        prioridade: topico.prioridadeEstudo,
        percentualChecklist,
        taxaAcertoDisciplina: taxa,
        scoreImpacto,
        motivo,
        acaoRecomendada,
        teoriaModuloId: links.teoriaModuloId,
        teoriaTopicoId: links.teoriaTopicoId,
        questoesDisciplinaId: links.questoesDisciplinaId,
        leiSecaDiplomaId: links.leiSecaDiplomaId,
        leiSecaBusca: links.leiSecaBusca,
      });
    }
  }

  return candidatos.sort((a, b) => b.scoreImpacto - a.scoreImpacto).slice(0, limite);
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
        titulo: '1. Base Sólida',
        subtitulo: 'Construção de repertório teórico e primeiras baterias',
        concluida: baseConcluida,
        atual: etapaAtual === 'BASE',
        progressoPercentual: progBase,
        criterioTexto: '≥ 40% Teoria do edital + ≥ 50 questões resolvidas',
      },
      {
        id: 'CONSOLIDACAO',
        titulo: '2. Consolidação Tática',
        subtitulo: 'Fechamento de lacunas e acerto consistente',
        concluida: consolidacaoConcluida,
        atual: etapaAtual === 'CONSOLIDACAO',
        progressoPercentual: progConsolidacao,
        criterioTexto: '≥ 70% Teoria/Questões + ≥ 65% de acerto médio',
      },
      {
        id: 'PROVA_REAL',
        titulo: '3. Simulação',
        subtitulo: 'Revisão espaçada ativa e performance competitiva',
        concluida: provaRealConcluida,
        atual: etapaAtual === 'PROVA_REAL',
        progressoPercentual: progProvaReal,
        criterioTexto: '≥ 85% Edital + ≥ 50% Revisão R1 + ≥ 75% acerto',
      },
    ],
  };
}
