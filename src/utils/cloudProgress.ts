import { compactarArtigos, expandirArtigos } from './artigosLidos';
import { sanitizarConcursoId, sanitizarListaIdsImportada, sanitizarMapaSeguro } from './urlSecurity';
import { vinculos } from './versoesQuestoes';

type Nivel = 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO';
const niveis: Nivel[] = ['LIDO', 'PRATICADO', 'REVISADO', 'DOMINADO'];
type Resumo = Record<string, { q: number; a: number; t: number }>;
const inteiro = (n: unknown, max: number) => typeof n === 'number' && Number.isFinite(n)
  ? Math.min(max, Math.max(0, Math.trunc(n))) : 0;

export interface ResumoSimuladoCompacto {
  id: string;
  titulo: string;
  acertos: number;
  total: number;
  dataIso: string;
}

export const LIMITE_LICOES_SYNC = 100;
export const LIMITE_SIMULADOS_RECENTES_SYNC = 20;
export const MIN_META_SEMANAL_QUESTOES = 10;
export const MAX_META_SEMANAL_QUESTOES = 2000;

export function sanitizarMetaSemanal(val: unknown): number | undefined {
  if (typeof val !== 'number' || !Number.isFinite(val)) return undefined;
  return Math.min(MAX_META_SEMANAL_QUESTOES, Math.max(MIN_META_SEMANAL_QUESTOES, Math.round(val)));
}

export function sanitizarSimuladosRecentes(lista: unknown): ResumoSimuladoCompacto[] {
  if (!Array.isArray(lista)) return [];
  const limpos: ResumoSimuladoCompacto[] = [];
  const vistos = new Set<string>();
  for (const item of lista) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as Record<string, unknown>;
    const id = typeof raw.id === 'string' ? raw.id.trim().slice(0, 80) : '';
    const titulo = typeof raw.titulo === 'string' ? raw.titulo.trim().slice(0, 120) : 'Simulado';
    const dataIso = typeof raw.dataIso === 'string' ? raw.dataIso.trim().slice(0, 40) : '';
    const total = inteiro(raw.total, 1000);
    const acertos = inteiro(raw.acertos, total);
    if (!id || !dataIso || total <= 0 || vistos.has(id)) continue;
    vistos.add(id);
    limpos.push({ id, titulo: titulo || 'Simulado', acertos, total, dataIso });
  }
  return limpos
    .sort((a, b) => b.dataIso.localeCompare(a.dataIso))
    .slice(0, LIMITE_SIMULADOS_RECENTES_SYNC);
}

export function lerProgresso(dados: Record<string, unknown> = {}) {
  const totalResolvidas = inteiro(dados.totalResolvidas, 1000000);
  const metaSemanalQuestoes = sanitizarMetaSemanal(dados.metaSemanalQuestoes);
  const onboardingConcluido = dados.onboardingConcluido === true;
  const licoesConcluidas = sanitizarListaIdsImportada(dados.licoesConcluidas).slice(0, LIMITE_LICOES_SYNC);
  const simuladosRecentes = sanitizarSimuladosRecentes(dados.simuladosRecentes);
  return {
    geracao: typeof dados.geracao === 'string' && dados.geracao.length <= 64 ? dados.geracao : '',
    concursoAtivoId: sanitizarConcursoId(dados.concursoAtivoId),
    xpTotal: inteiro(dados.xpTotal, 10000000),
    totalResolvidas,
    totalAcertos: inteiro(dados.totalAcertos, totalResolvidas),
    tempoMedioSegundos: inteiro(dados.tempoMedioSegundos, 36000),
    resumoDiario: sanitizarMapaSeguro(dados.resumoDiario, (v): v is Resumo[string] =>
      !!v && typeof v === 'object' && ['q', 'a', 't'].every(k => Number.isFinite((v as Record<string, unknown>)[k]))),
    topicosEstudados: sanitizarMapaSeguro(dados.topicosEstudados, (v): v is Nivel => niveis.includes(v as Nivel)),
    questoesFavoritas: vinculos.favoritas(sanitizarListaIdsImportada(dados.questoesFavoritas)),
    artigosLidos: expandirArtigos(sanitizarListaIdsImportada(dados.artigosLidos)),
    ...(metaSemanalQuestoes !== undefined ? { metaSemanalQuestoes } : {}),
    ...(onboardingConcluido ? { onboardingConcluido: true } : {}),
    licoesConcluidas,
    simuladosRecentes,
  };
}

export type ProgressoCompacto = ReturnType<typeof lerProgresso>;

export function documentoProgresso({ geracao, ...progresso }: ProgressoCompacto) {
  const resumo = { ...progresso, artigosLidos: compactarArtigos(progresso.artigosLidos).slice(0, 500) };
  // Até o primeiro reset ou restauração, mantenha o formato das regras anteriores.
  return geracao ? { ...resumo, geracao } : resumo;
}

export function temProgressoParaRecuperar(dados: {
  xpTotal: number;
  tentativas: unknown[];
  itensRevisao: unknown[];
  topicosEstudados: object;
  questoesFavoritas: string[];
  artigosLidos: string[];
  licoesConcluidas: string[];
  historicoXP: { id: string }[];
  medalhas: { desbloqueada: boolean }[];
}): boolean {
  return dados.tentativas.length > 0 || dados.itensRevisao.length > 0 ||
    dados.questoesFavoritas.length > 0 || dados.artigosLidos.length > 0 ||
    Object.keys(dados.topicosEstudados).length > 0 || dados.licoesConcluidas.length > 0 ||
    dados.medalhas.some(m => m.desbloqueada) || dados.historicoXP.some(h => h.id !== 'xp-init') ||
    (dados.xpTotal > 0 && !(
      dados.xpTotal === 80 && dados.historicoXP.some(h => h.id === 'xp-init')
    ));
}

export function unirTopicos(remoto: Record<string, Nivel>, local: Record<string, Nivel>) {
  const resultado = { ...remoto };
  for (const [id, nivel] of Object.entries(local)) {
    if (niveis.indexOf(nivel) > niveis.indexOf(resultado[id])) resultado[id] = nivel;
  }
  return resultado;
}

// Só remove itens que esta sessão chegou a carregar. Preserva inclusões simultâneas.
function reconciliarLista(remota: string[], local: string[], anterior: string[], limite: number) {
  const antigos = new Set(anterior);
  const atuais = new Set(local);
  return [...new Set([
    ...remota.filter(id => !antigos.has(id) || atuais.has(id)),
    ...local.filter(id => !antigos.has(id)),
  ])].slice(0, limite);
}

function unirSimuladosRecentes(
  remoto: ResumoSimuladoCompacto[],
  local: ResumoSimuladoCompacto[]
): ResumoSimuladoCompacto[] {
  const mapa = new Map<string, ResumoSimuladoCompacto>();
  for (const s of [...remoto, ...local]) {
    if (!mapa.has(s.id)) mapa.set(s.id, s);
  }
  return Array.from(mapa.values())
    .sort((a, b) => b.dataIso.localeCompare(a.dataIso))
    .slice(0, LIMITE_SIMULADOS_RECENTES_SYNC);
}

export function reconciliarProgresso(remoto: ProgressoCompacto, local: ProgressoCompacto, anterior: ProgressoCompacto, geracaoBase?: string) {
  if (remoto.geracao !== local.geracao) {
    if (geracaoBase !== remoto.geracao || !local.geracao) return remoto;
    remoto = lerProgresso({ geracao: local.geracao });
    anterior = remoto;
  }
  const resumo = { ...remoto.resumoDiario };
  for (const [dia, dados] of Object.entries(local.resumoDiario)) {
    if (!resumo[dia] || resumo[dia].q <= dados.q) resumo[dia] = dados;
  }
  const maior = remoto.totalResolvidas > local.totalResolvidas ? remoto : local;
  const topicos = unirTopicos(remoto.topicosEstudados, local.topicosEstudados);
  for (const [id, nivel] of Object.entries(anterior.topicosEstudados)) {
    if (!Object.hasOwn(local.topicosEstudados, id) && remoto.topicosEstudados[id] === nivel) {
      delete topicos[id];
    }
  }
  const metaSemanalQuestoes =
    local.metaSemanalQuestoes !== undefined && local.metaSemanalQuestoes !== anterior.metaSemanalQuestoes
      ? local.metaSemanalQuestoes
      : (remoto.metaSemanalQuestoes ?? local.metaSemanalQuestoes);
  const onboardingConcluido = Boolean(remoto.onboardingConcluido || local.onboardingConcluido);

  return {
    ...maior,
    concursoAtivoId: local.concursoAtivoId === anterior.concursoAtivoId && remoto.concursoAtivoId
      ? remoto.concursoAtivoId : local.concursoAtivoId,
    xpTotal: Math.max(remoto.xpTotal, local.xpTotal),
    resumoDiario: Object.fromEntries(Object.keys(resumo).sort().slice(-365).map(d => [d, resumo[d]])),
    topicosEstudados: Object.fromEntries(Object.entries(topicos).slice(0, 600)),
    questoesFavoritas: reconciliarLista(remoto.questoesFavoritas, local.questoesFavoritas, anterior.questoesFavoritas, 300),
    artigosLidos: reconciliarLista(remoto.artigosLidos, local.artigosLidos, anterior.artigosLidos, 10000),
    ...(metaSemanalQuestoes !== undefined ? { metaSemanalQuestoes } : {}),
    ...(onboardingConcluido ? { onboardingConcluido: true } : {}),
    licoesConcluidas: reconciliarLista(remoto.licoesConcluidas, local.licoesConcluidas, anterior.licoesConcluidas, LIMITE_LICOES_SYNC),
    simuladosRecentes: unirSimuladosRecentes(remoto.simuladosRecentes, local.simuladosRecentes),
  };
}
