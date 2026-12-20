import { sanitizarConcursoId, sanitizarListaIdsImportada, sanitizarMapaSeguro } from './urlSecurity';
import { vinculos } from './versoesQuestoes';

type Nivel = 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO';
const niveis: Nivel[] = ['LIDO', 'PRATICADO', 'REVISADO', 'DOMINADO'];
type Resumo = Record<string, { q: number; a: number; t: number }>;
const inteiro = (n: unknown, max: number) => typeof n === 'number' && Number.isFinite(n)
  ? Math.min(max, Math.max(0, Math.trunc(n))) : 0;

export function lerProgresso(dados: Record<string, unknown> = {}) {
  const totalResolvidas = inteiro(dados.totalResolvidas, 1000000);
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
    artigosLidos: sanitizarListaIdsImportada(dados.artigosLidos),
  };
}

export type ProgressoCompacto = ReturnType<typeof lerProgresso>;

export function documentoProgresso({ geracao, ...resumo }: ProgressoCompacto) {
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
  return {
    ...maior,
    concursoAtivoId: local.concursoAtivoId === anterior.concursoAtivoId && remoto.concursoAtivoId
      ? remoto.concursoAtivoId : local.concursoAtivoId,
    xpTotal: Math.max(remoto.xpTotal, local.xpTotal),
    resumoDiario: Object.fromEntries(Object.keys(resumo).sort().slice(-365).map(d => [d, resumo[d]])),
    topicosEstudados: Object.fromEntries(Object.entries(topicos).slice(0, 600)),
    questoesFavoritas: reconciliarLista(remoto.questoesFavoritas, local.questoesFavoritas, anterior.questoesFavoritas, 300),
    artigosLidos: reconciliarLista(remoto.artigosLidos, local.artigosLidos, anterior.artigosLidos, 500),
  };
}
