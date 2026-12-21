import type {
  GrauConfiancaUsuario,
  NivelDificuldade,
  Questao,
  TentativaRegistro,
  TipoErroClassificacao,
} from '../types';
import {
  formatarSegundosCurto,
  type PeriodoGrafico,
} from './dashboardCharts';
import { obterRotuloTipoErro } from './studyAnalytics';

export type FiltroResultadoHistorico =
  | 'todos'
  | 'acertos'
  | 'erros'
  | 'alta_confianca_erro'
  | 'chute_ou_baixa';

export interface DesempenhoDisciplinaItem {
  disciplinaId: string;
  disciplinaNome: string;
  total: number;
  acertos: number;
  erros: number;
  taxaAcerto: number;
  tempoMedioSeg: number;
  status: 'Forte' | 'Em evolução' | 'Prioridade';
}

export interface DesempenhoDificuldadeItem {
  nivel: NivelDificuldade;
  total: number;
  acertos: number;
  erros: number;
  taxaAcerto: number;
  tempoMedioSeg: number;
}

export interface DesempenhoBancaItem {
  banca: string;
  total: number;
  acertos: number;
  erros: number;
  taxaAcerto: number;
  tempoMedioSeg: number;
}

export interface CalibracaoConfiancaItem {
  confianca: GrauConfiancaUsuario;
  rotulo: string;
  total: number;
  acertos: number;
  erros: number;
  taxaAcerto: number;
  alerta?: string;
}

export interface ErroTaxonomiaItem {
  tipo: TipoErroClassificacao;
  rotulo: string;
  quantidade: number;
  percentual: number;
}

export interface TopicoCriticoItem {
  chave: string;
  disciplinaId: string;
  disciplinaNome: string;
  topicoId: string;
  topicoNome: string;
  total: number;
  acertos: number;
  erros: number;
  taxaAcerto: number;
  tempoMedioSeg: number;
}

export interface ItemHistoricoDetalhado {
  tentativaId: string;
  questaoId: string;
  dataTentativa: string;
  dataFormatada: string;
  disciplinaId: string;
  disciplinaNome: string;
  topicoNome: string;
  banca: string;
  nivelDificuldade: NivelDificuldade | 'N/D';
  acertou: boolean;
  respostaUsuario: string;
  gabaritoOficial: string;
  tempoSegundos: number;
  confianca: GrauConfiancaUsuario;
  tipoErro?: TipoErroClassificacao;
  enunciadoResumo: string;
}

export interface AnaliseHistoricoQuestoes {
  tentativasFiltradas: TentativaRegistro[];
  disciplinasDisponiveis: { id: string; nome: string }[];
  totalResolvidas: number;
  totalAcertos: number;
  totalErros: number;
  taxaAcerto: number;
  tempoTotalSeg: number;
  tempoMedioSeg: number;
  streakAtualDias: number;
  maiorStreakDias: number;
  diaSemanaMaisAtivo: string | null;
  melhorDiaTaxa: { dataLabel: string; taxaAcerto: number; questoes: number } | null;
  errosAltaConfianca: number;
  acertosBaixaConfianca: number;
  porDisciplina: DesempenhoDisciplinaItem[];
  porDificuldade: DesempenhoDificuldadeItem[];
  porBanca: DesempenhoBancaItem[];
  calibracaoConfianca: CalibracaoConfiancaItem[];
  taxonomiaErros: ErroTaxonomiaItem[];
  topicosCriticos: TopicoCriticoItem[];
  historicoDetalhado: ItemHistoricoDetalhado[];
}

const DIAS_SEMANA_PT = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
];

const ORDEM_DIFICULDADE: NivelDificuldade[] = ['Fácil', 'Médio', 'Difícil'];

const ROTULOS_CONFIANCA: Record<GrauConfiancaUsuario, string> = {
  ALTA: 'Alta confiança',
  MEDIA: 'Média confiança',
  BAIXA: 'Baixa / chute',
};

function normalizarTempoSegundos(valor: unknown): number {
  if (typeof valor !== 'number' || !Number.isFinite(valor) || valor <= 0) return 0;
  return Math.min(900, Math.round(valor));
}

function extrairDataChaveLocal(dataBruta: string): { chave: string; date: Date } | null {
  if (!dataBruta || typeof dataBruta !== 'string') return null;
  const parsed = new Date(dataBruta);
  if (Number.isNaN(parsed.getTime())) return null;
  const ano = parsed.getFullYear();
  const mes = String(parsed.getMonth() + 1).padStart(2, '0');
  const dia = String(parsed.getDate()).padStart(2, '0');
  return { chave: `${ano}-${mes}-${dia}`, date: parsed };
}

function formatarDataHoraCurta(data: Date): string {
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const hh = String(data.getHours()).padStart(2, '0');
  const mm = String(data.getMinutes()).padStart(2, '0');
  return `${dia}/${mes} ${hh}:${mm}`;
}

function classificarStatusDisciplina(taxa: number): 'Forte' | 'Em evolução' | 'Prioridade' {
  if (taxa >= 80) return 'Forte';
  if (taxa >= 60) return 'Em evolução';
  return 'Prioridade';
}

function calcularStreaks(chavesUnicasOrdenadas: string[], agora: Date): {
  streakAtualDias: number;
  maiorStreakDias: number;
} {
  if (chavesUnicasOrdenadas.length === 0) {
    return { streakAtualDias: 0, maiorStreakDias: 0 };
  }

  const parseDia = (chave: string) => {
    const [a, m, d] = chave.split('-').map(Number);
    return new Date(a, m - 1, d).getTime();
  };

  const MS_DIA = 24 * 60 * 60 * 1000;
  let maior = 1;
  let atual = 1;

  for (let i = 1; i < chavesUnicasOrdenadas.length; i++) {
    const diffDias = Math.round(
      (parseDia(chavesUnicasOrdenadas[i]) - parseDia(chavesUnicasOrdenadas[i - 1])) / MS_DIA
    );
    if (diffDias === 1) {
      atual++;
      if (atual > maior) maior = atual;
    } else if (diffDias > 1) {
      atual = 1;
    }
  }

  const hojeInicio = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()).getTime();
  const ultimoDia = parseDia(chavesUnicasOrdenadas[chavesUnicasOrdenadas.length - 1]);
  const distHoje = Math.round((hojeInicio - ultimoDia) / MS_DIA);

  if (distHoje > 1) {
    return { streakAtualDias: 0, maiorStreakDias: maior };
  }

  let streakAtual = 1;
  for (let i = chavesUnicasOrdenadas.length - 2; i >= 0; i--) {
    const diff = Math.round(
      (parseDia(chavesUnicasOrdenadas[i + 1]) - parseDia(chavesUnicasOrdenadas[i])) / MS_DIA
    );
    if (diff === 1) {
      streakAtual++;
    } else if (diff > 1) {
      break;
    }
  }

  return { streakAtualDias: streakAtual, maiorStreakDias: maior };
}

function resumirTexto(texto: string | undefined, max = 110): string {
  if (!texto) return 'Questão não localizada no catálogo atual.';
  const limpo = texto.replace(/\s+/g, ' ').trim();
  if (limpo.length <= max) return limpo;
  return `${limpo.slice(0, max - 1).trimEnd()}…`;
}

export function analisarHistoricoQuestoes(params: {
  tentativas: TentativaRegistro[];
  todasQuestoes: Questao[];
  periodo: PeriodoGrafico;
  disciplinaFiltro?: string;
  agora?: Date;
}): AnaliseHistoricoQuestoes {
  const agora = params.agora ?? new Date();
  const disciplinaFiltro = params.disciplinaFiltro || 'todas';
  const mapaQuestoes = new Map<string, Questao>(params.todasQuestoes.map((q) => [q.id, q]));

  let limiteMs: number | null = null;
  if (params.periodo === '7d' || params.periodo === '30d') {
    const dias = params.periodo === '7d' ? 7 : 30;
    const inicio = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
    inicio.setDate(inicio.getDate() - (dias - 1));
    limiteMs = inicio.getTime();
  }

  // Disciplinas disponíveis no período (antes do filtro de disciplina)
  const mapaDiscDisponiveis = new Map<string, string>();
  const tentativasNoPeriodo: { t: TentativaRegistro; q?: Questao; chaveDia: string; data: Date }[] = [];

  for (const t of params.tentativas) {
    const infoData = extrairDataChaveLocal(t.dataTentativa);
    if (!infoData) continue;
    const diaMs = new Date(
      infoData.date.getFullYear(),
      infoData.date.getMonth(),
      infoData.date.getDate()
    ).getTime();
    if (limiteMs !== null && diaMs < limiteMs) continue;

    const q = mapaQuestoes.get(t.questaoId);
    const discId = q?.disciplinaId || 'nao-catalogada';
    const discNome = q?.disciplinaNome || 'Não catalogada';
    if (!mapaDiscDisponiveis.has(discId)) {
      mapaDiscDisponiveis.set(discId, discNome);
    }

    tentativasNoPeriodo.push({ t, q, chaveDia: infoData.chave, data: infoData.date });
  }

  const filtradas = tentativasNoPeriodo.filter((item) => {
    if (disciplinaFiltro === 'todas') return true;
    const discId = item.q?.disciplinaId || 'nao-catalogada';
    return discId === disciplinaFiltro;
  });

  const disciplinasDisponiveis = Array.from(mapaDiscDisponiveis.entries())
    .map(([id, nome]) => ({ id, nome }))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  let totalAcertos = 0;
  let tempoTotalSeg = 0;
  let errosAltaConfianca = 0;
  let acertosBaixaConfianca = 0;

  const mapaDisc = new Map<string, { nome: string; total: number; acertos: number; tempo: number }>();
  const mapaDif = new Map<NivelDificuldade, { total: number; acertos: number; tempo: number }>();
  const mapaBanca = new Map<string, { total: number; acertos: number; tempo: number }>();
  const mapaConf = new Map<GrauConfiancaUsuario, { total: number; acertos: number; erros: number }>();
  const mapaErros = new Map<TipoErroClassificacao, number>();
  const mapaTopicos = new Map<
    string,
    { discId: string; discNome: string; topicoId: string; topicoNome: string; total: number; acertos: number; tempo: number }
  >();
  const mapaDias = new Map<string, { questoes: number; acertos: number }>();
  const contagemDiaSemana = new Array<number>(7).fill(0);

  for (const item of filtradas) {
    const { t, q, chaveDia, data } = item;
    const tempo = normalizarTempoSegundos(t.tempoSegundos);
    tempoTotalSeg += tempo;
    if (t.acertou) totalAcertos++;

    contagemDiaSemana[data.getDay()] += 1;
    const diaAgg = mapaDias.get(chaveDia) ?? { questoes: 0, acertos: 0 };
    diaAgg.questoes++;
    if (t.acertou) diaAgg.acertos++;
    mapaDias.set(chaveDia, diaAgg);

    // Disciplina
    const dId = q?.disciplinaId || 'nao-catalogada';
    const dNome = q?.disciplinaNome || 'Não catalogada';
    const dAgg = mapaDisc.get(dId) ?? { nome: dNome, total: 0, acertos: 0, tempo: 0 };
    dAgg.total++;
    if (t.acertou) dAgg.acertos++;
    dAgg.tempo += tempo;
    mapaDisc.set(dId, dAgg);

    // Dificuldade
    if (q?.nivelDificuldade) {
      const fAgg = mapaDif.get(q.nivelDificuldade) ?? { total: 0, acertos: 0, tempo: 0 };
      fAgg.total++;
      if (t.acertou) fAgg.acertos++;
      fAgg.tempo += tempo;
      mapaDif.set(q.nivelDificuldade, fAgg);
    }

    // Banca
    const banca = q?.banca?.trim() || 'Outra';
    const bAgg = mapaBanca.get(banca) ?? { total: 0, acertos: 0, tempo: 0 };
    bAgg.total++;
    if (t.acertou) bAgg.acertos++;
    bAgg.tempo += tempo;
    mapaBanca.set(banca, bAgg);

    // Confiança
    const conf: GrauConfiancaUsuario =
      t.confianca === 'ALTA' || t.confianca === 'MEDIA' || t.confianca === 'BAIXA'
        ? t.confianca
        : 'MEDIA';
    const cAgg = mapaConf.get(conf) ?? { total: 0, acertos: 0, erros: 0 };
    cAgg.total++;
    if (t.acertou) cAgg.acertos++;
    else cAgg.erros++;
    mapaConf.set(conf, cAgg);

    if (!t.acertou && conf === 'ALTA') errosAltaConfianca++;
    if (t.acertou && conf === 'BAIXA') acertosBaixaConfianca++;

    // Taxonomia de erro
    if (!t.acertou) {
      const tipo = t.tipoErro || 'FALTA_CONHECIMENTO';
      mapaErros.set(tipo, (mapaErros.get(tipo) ?? 0) + 1);
    } else if (t.tipoErro === 'CHUTE') {
      mapaErros.set('CHUTE', (mapaErros.get('CHUTE') ?? 0) + 1);
    }

    // Tópico
    if (q?.topicoId || q?.topicoNome) {
      const tId = q.topicoId || q.topicoNome;
      const chaveTop = `${dId}::${tId}`;
      const topAgg = mapaTopicos.get(chaveTop) ?? {
        discId: dId,
        discNome: dNome,
        topicoId: tId,
        topicoNome: q.topicoNome || tId,
        total: 0,
        acertos: 0,
        tempo: 0,
      };
      topAgg.total++;
      if (t.acertou) topAgg.acertos++;
      topAgg.tempo += tempo;
      mapaTopicos.set(chaveTop, topAgg);
    }
  }

  const totalResolvidas = filtradas.length;
  const totalErros = totalResolvidas - totalAcertos;
  const taxaAcerto = totalResolvidas > 0 ? Math.round((totalAcertos / totalResolvidas) * 100) : 0;
  const tempoMedioSeg = totalResolvidas > 0 ? Math.round(tempoTotalSeg / totalResolvidas) : 0;

  const chavesDiasOrdenadas = Array.from(mapaDias.keys()).sort();
  const { streakAtualDias, maiorStreakDias } = calcularStreaks(chavesDiasOrdenadas, agora);

  let diaSemanaMaisAtivo: string | null = null;
  let maxDiaSemana = 0;
  contagemDiaSemana.forEach((qtd, idx) => {
    if (qtd > maxDiaSemana) {
      maxDiaSemana = qtd;
      diaSemanaMaisAtivo = DIAS_SEMANA_PT[idx];
    }
  });

  let melhorDiaTaxa: { dataLabel: string; taxaAcerto: number; questoes: number } | null = null;
  for (const [chave, info] of mapaDias.entries()) {
    if (info.questoes < 3) continue;
    const tx = Math.round((info.acertos / info.questoes) * 100);
    if (
      !melhorDiaTaxa ||
      tx > melhorDiaTaxa.taxaAcerto ||
      (tx === melhorDiaTaxa.taxaAcerto && info.questoes > melhorDiaTaxa.questoes)
    ) {
      const [, m, d] = chave.split('-');
      melhorDiaTaxa = { dataLabel: `${d}/${m}`, taxaAcerto: tx, questoes: info.questoes };
    }
  }

  const porDisciplina: DesempenhoDisciplinaItem[] = Array.from(mapaDisc.entries())
    .map(([disciplinaId, d]) => {
      const tx = d.total > 0 ? Math.round((d.acertos / d.total) * 100) : 0;
      return {
        disciplinaId,
        disciplinaNome: d.nome,
        total: d.total,
        acertos: d.acertos,
        erros: d.total - d.acertos,
        taxaAcerto: tx,
        tempoMedioSeg: d.total > 0 ? Math.round(d.tempo / d.total) : 0,
        status: classificarStatusDisciplina(tx),
      };
    })
    .sort((a, b) => a.taxaAcerto - b.taxaAcerto || b.total - a.total);

  const porDificuldade: DesempenhoDificuldadeItem[] = ORDEM_DIFICULDADE.map((nivel) => {
    const f = mapaDif.get(nivel);
    if (!f || f.total === 0) {
      return { nivel, total: 0, acertos: 0, erros: 0, taxaAcerto: 0, tempoMedioSeg: 0 };
    }
    return {
      nivel,
      total: f.total,
      acertos: f.acertos,
      erros: f.total - f.acertos,
      taxaAcerto: Math.round((f.acertos / f.total) * 100),
      tempoMedioSeg: Math.round(f.tempo / f.total),
    };
  });

  const porBanca: DesempenhoBancaItem[] = Array.from(mapaBanca.entries())
    .map(([banca, b]) => ({
      banca,
      total: b.total,
      acertos: b.acertos,
      erros: b.total - b.acertos,
      taxaAcerto: b.total > 0 ? Math.round((b.acertos / b.total) * 100) : 0,
      tempoMedioSeg: b.total > 0 ? Math.round(b.tempo / b.total) : 0,
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 8);

  const calibracaoConfianca: CalibracaoConfiancaItem[] = (['ALTA', 'MEDIA', 'BAIXA'] as GrauConfiancaUsuario[]).map(
    (conf) => {
      const c = mapaConf.get(conf) ?? { total: 0, acertos: 0, erros: 0 };
      const tx = c.total > 0 ? Math.round((c.acertos / c.total) * 100) : 0;
      let alerta: string | undefined;
      if (conf === 'ALTA' && c.erros > 0) {
        alerta = `${c.erros} erro(s) com alta certeza — risco de pegadinha`;
      } else if (conf === 'BAIXA' && c.acertos > 0) {
        alerta = `${c.acertos} acerto(s) inseguro(s) — vale revisar a base`;
      }
      return {
        confianca: conf,
        rotulo: ROTULOS_CONFIANCA[conf],
        total: c.total,
        acertos: c.acertos,
        erros: c.erros,
        taxaAcerto: tx,
        alerta,
      };
    }
  );

  const totalErrosTaxonomia = Array.from(mapaErros.values()).reduce((a, b) => a + b, 0);
  const taxonomiaErros: ErroTaxonomiaItem[] = Array.from(mapaErros.entries())
    .map(([tipo, quantidade]) => ({
      tipo,
      rotulo: obterRotuloTipoErro(tipo),
      quantidade,
      percentual:
        totalErrosTaxonomia > 0 ? Math.round((quantidade / totalErrosTaxonomia) * 100) : 0,
    }))
    .sort((a, b) => b.quantidade - a.quantidade);

  const topicosCriticos: TopicoCriticoItem[] = Array.from(mapaTopicos.entries())
    .map(([chave, top]) => ({
      chave,
      disciplinaId: top.discId,
      disciplinaNome: top.discNome,
      topicoId: top.topicoId,
      topicoNome: top.topicoNome,
      total: top.total,
      acertos: top.acertos,
      erros: top.total - top.acertos,
      taxaAcerto: top.total > 0 ? Math.round((top.acertos / top.total) * 100) : 0,
      tempoMedioSeg: top.total > 0 ? Math.round(top.tempo / top.total) : 0,
    }))
    .filter((top) => top.erros > 0)
    .sort((a, b) => a.taxaAcerto - b.taxaAcerto || b.erros - a.erros)
    .slice(0, 8);

  const historicoDetalhado: ItemHistoricoDetalhado[] = [...filtradas]
    .sort((a, b) => b.data.getTime() - a.data.getTime())
    .map(({ t, q, data }) => ({
      tentativaId: t.id,
      questaoId: t.questaoId,
      dataTentativa: t.dataTentativa,
      dataFormatada: formatarDataHoraCurta(data),
      disciplinaId: q?.disciplinaId || 'nao-catalogada',
      disciplinaNome: q?.disciplinaNome || 'Não catalogada',
      topicoNome: q?.topicoNome || 'Tópico geral',
      banca: q?.banca || '—',
      nivelDificuldade: q?.nivelDificuldade || 'N/D',
      acertou: t.acertou,
      respostaUsuario: t.respostaUsuario || '—',
      gabaritoOficial: q?.gabaritoOficial || '—',
      tempoSegundos: normalizarTempoSegundos(t.tempoSegundos),
      confianca: t.confianca || 'MEDIA',
      tipoErro: t.tipoErro,
      enunciadoResumo: resumirTexto(q?.enunciado),
    }));

  return {
    tentativasFiltradas: filtradas.map((f) => f.t),
    disciplinasDisponiveis,
    totalResolvidas,
    totalAcertos,
    totalErros,
    taxaAcerto,
    tempoTotalSeg,
    tempoMedioSeg,
    streakAtualDias,
    maiorStreakDias,
    diaSemanaMaisAtivo,
    melhorDiaTaxa,
    errosAltaConfianca,
    acertosBaixaConfianca,
    porDisciplina,
    porDificuldade,
    porBanca,
    calibracaoConfianca,
    taxonomiaErros,
    topicosCriticos,
    historicoDetalhado,
  };
}

export function filtrarHistoricoDetalhado(
  itens: ItemHistoricoDetalhado[],
  filtroResultado: FiltroResultadoHistorico,
  busca: string
): ItemHistoricoDetalhado[] {
  const termo = busca.trim().toLowerCase();
  return itens.filter((item) => {
    if (filtroResultado === 'acertos' && !item.acertou) return false;
    if (filtroResultado === 'erros' && item.acertou) return false;
    if (filtroResultado === 'alta_confianca_erro' && (item.acertou || item.confianca !== 'ALTA')) {
      return false;
    }
    if (
      filtroResultado === 'chute_ou_baixa' &&
      item.confianca !== 'BAIXA' &&
      item.tipoErro !== 'CHUTE'
    ) {
      return false;
    }
    if (!termo) return true;
    return (
      item.disciplinaNome.toLowerCase().includes(termo) ||
      item.topicoNome.toLowerCase().includes(termo) ||
      item.banca.toLowerCase().includes(termo) ||
      item.enunciadoResumo.toLowerCase().includes(termo) ||
      item.questaoId.toLowerCase().includes(termo)
    );
  });
}

export function formatarDuracaoTotal(segundos: number): string {
  const seg = Math.max(0, Math.round(segundos));
  if (seg < 3600) return formatarSegundosCurto(seg);
  const totalMin = Math.round(seg / 60);
  const h = Math.floor(totalMin / 60);
  const min = totalMin % 60;
  return min > 0 ? `${h}h${String(min).padStart(2, '0')}m` : `${h}h`;
}
