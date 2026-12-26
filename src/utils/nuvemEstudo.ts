import type { ItemRevisaoEspacada, TentativaRegistro } from '../types';
import type { Medalha, RegistroHistoricoXP } from '../types/gamification';
import type { ExtrasRemotos } from './extrasNuvem';
import type { AvaliacaoCard, RegistroFlashcard, RegistrosFlashcards } from './flashcards';
import {
  sanitizarHistoricoXPImportado, sanitizarItensRevisaoImportados, sanitizarMapaSeguro, sanitizarTentativasImportadas,
} from './urlSecurity';

/**
 * Estudo do aluno na nuvem: `estudos/{uid}/partes/{parte}`.
 *
 * Cada registro vira uma linha [id, carimbo, ...campos] e as linhas ficam repartidas em documentos
 * pequenos, para gravar só o que mudou. Unir é sempre "o que falta entra, o mais novo vence, no
 * empate fica o que já estava": dois aparelhos chegam ao mesmo resultado em qualquer ordem.
 */
export type Linha = [id: string, carimbo: string, ...campos: (string | number)[]];
export type Partes = Map<string, Linha[]>;
export interface ParteRemota { geracao: string; linhas: Linha[] }

/** Texto e hora da última edição; texto vazio marca uma anotação apagada. */
export type Notas = Record<string, { texto: string; em: string }>;

export interface Estudo {
  tentativas: TentativaRegistro[];
  itensRevisao: ItemRevisaoEspacada[];
  notas: Notas;
  flashcards: RegistrosFlashcards;
  historicoXP: RegistroHistoricoXP[];
  /** Data de desbloqueio de cada medalha já ganha. */
  medalhas: Record<string, string>;
  /** Edital marcado, discursivas, cronograma, TAF, anotações de lei e de aula, recortes (ver extrasNuvem). */
  extras: ExtrasRemotos;
}

/** O Firestore aceita 1 MiB por documento; a folga cobre os outros campos. */
export const LIMITE_PARTE_BYTES = 950_000;
export const LIMITE_TENTATIVAS = 25_000;

const REPARTIDAS = { r: 8, n: 4, f: 4 };
const NOTAS_FLASHCARD: AvaliacaoCard[] = ['ERREI', 'DIFICIL', 'BOM', 'FACIL'];

function parteDoId(tipo: keyof typeof REPARTIDAS, id: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 0x01000193);
  return `${tipo}-${(h >>> 0) % REPARTIDAS[tipo]}`;
}

/**
 * Os extras usam números de `f-` que os flashcards não usam: as regras publicadas já aceitam, e uma
 * versão antiga do app, ainda aberta em outro aparelho, descarta as linhas em vez de ler errado.
 * Textos longos (discursivas, rascunhos e recortes) ficam à parte, para uma marcação não regravar todos.
 */
const PRIMEIRA_PARTE_EXTRAS = 10;
const ehParteDeExtras = (parte: string) => parte[0] === 'f' && Number(parte.slice(2)) >= PRIMEIRA_PARTE_EXTRAS;

function parteDoExtra(chave: string): string {
  const n = Number(parteDoId('r', chave).slice(2));
  return `f-${PRIMEIRA_PARTE_EXTRAS + n + ('dwq'.includes(chave[0]) ? REPARTIDAS.r : 0)}`;
}

/** Dez dias por documento: "t-2026-12-2" guarda de 20 a 29 de dezembro. */
function parteDoDia(tipo: 't' | 'x', dataIso: string): string {
  const dezena = dataIso.slice(0, 9);
  return `${tipo}-${/^20(2[4-9]|3\d)-(0[1-9]|1[0-2])-[0-3]$/.test(dezena) ? dezena : '2024-01-0'}`;
}

export function repartir(estudo: Estudo): Partes {
  const partes: Partes = new Map();
  const por = (parte: string, linha: Linha) => {
    const lista = partes.get(parte);
    if (lista) lista.push(linha);
    else partes.set(parte, [linha]);
  };
  for (const t of estudo.tentativas) {
    por(parteDoDia('t', t.dataTentativa), [
      t.id, t.atualizadoEm ?? '', t.questaoId, t.respostaUsuario, t.acertou ? 1 : 0, t.tempoSegundos,
      t.confianca, t.tipoErro ?? '', t.dataTentativa,
    ]);
  }
  for (const i of estudo.itensRevisao) {
    por(parteDoId('r', i.questaoId), [
      i.questaoId, i.atualizadoEm ?? i.ultimaRevisaoData, i.topicoId, i.disciplinaId, i.intervaloDias,
      i.fatorFacilidade, i.repeticoes, i.proximaRevisaoData, i.ultimaRevisaoData,
      i.historicoAcertos.map(Number).join(''),
      i.intervaloAnteriorDias ?? '', i.fatorFacilidadeAnterior ?? '', i.repeticoesAnteriores ?? '',
    ]);
  }
  for (const [id, { texto, em }] of Object.entries(estudo.notas)) {
    if (texto || em) por(parteDoId('n', id), [id, em, texto]);
  }
  for (const [id, r] of Object.entries(estudo.flashcards)) {
    por(parteDoId('f', id), [id, String(r.atualizadoEm ?? ''), r.avaliacao, r.intervalo ?? '', r.proxima ?? '', r.primeira ?? '']);
  }
  for (const h of estudo.historicoXP) {
    // As boas-vindas nascem de novo em cada aparelho.
    if (h.id !== 'xp-init') por(parteDoDia('x', h.data), [h.id, '', h.descricao, h.pontosXP, h.data, h.origem]);
  }
  for (const [chave, { em, valor }] of Object.entries(estudo.extras)) por(parteDoExtra(chave), [chave, em, valor ?? '']);
  for (const [id, data] of Object.entries(estudo.medalhas)) por('m-0', [id, '', data]);
  return partes;
}

/** Lê o campo `dados` de um documento; o que não for linha é ignorado. */
export function lerLinhas(dados: unknown): Linha[] {
  try {
    const lista: unknown = JSON.parse(String(dados));
    if (!Array.isArray(lista)) return [];
    return lista.filter((l): l is Linha => Array.isArray(l) && typeof l[0] === 'string' && !!l[0] && typeof l[1] === 'string');
  } catch {
    return [];
  }
}

export function juntar(partes: Iterable<[string, Linha[]]>): Estudo {
  const tentativas: unknown[] = [];
  const itensRevisao: unknown[] = [];
  const historicoXP: unknown[] = [];
  const notas: Record<string, unknown> = {};
  const flashcards: Record<string, unknown> = {};
  const medalhas: Record<string, unknown> = {};
  const extras: Record<string, unknown> = {};
  const numero = (v: unknown) => (typeof v === 'number' ? v : undefined);
  const texto = (v: unknown) => (typeof v === 'string' && v ? v : undefined);
  for (const [parte, linhas] of partes) {
    for (const [id, em, ...c] of linhas) {
      if (ehParteDeExtras(parte)) {
        extras[id] = { em, valor: texto(c[0]) ?? null };
      } else if (parte[0] === 't') {
        tentativas.push({
          id, questaoId: c[0], respostaUsuario: c[1], acertou: c[2] === 1, tempoSegundos: c[3], confianca: c[4],
          tipoErro: c[5], dataTentativa: c[6], atualizadoEm: em,
        });
      } else if (parte[0] === 'r') {
        itensRevisao.push({
          questaoId: id, topicoId: c[0], disciplinaId: c[1], intervaloDias: c[2], fatorFacilidade: c[3], repeticoes: c[4],
          proximaRevisaoData: c[5], ultimaRevisaoData: c[6], historicoAcertos: Array.from(String(c[7] ?? ''), (a) => a === '1'),
          // Sem hora própria, o carimbo é o dia da revisão e não precisa ser guardado de novo.
          atualizadoEm: em === c[6] ? undefined : em,
          ...(numero(c[8]) !== undefined ? { intervaloAnteriorDias: c[8] } : {}),
          ...(numero(c[9]) !== undefined ? { fatorFacilidadeAnterior: c[9] } : {}),
          ...(numero(c[10]) !== undefined ? { repeticoesAnteriores: c[10] } : {}),
        });
      } else if (parte[0] === 'n') {
        notas[id] = { texto: String(c[0] ?? ''), em };
      } else if (parte[0] === 'f') {
        flashcards[id] = {
          avaliacao: c[0], atualizadoEm: em,
          ...(numero(c[1]) !== undefined ? { intervalo: c[1] } : {}),
          ...(texto(c[2]) ? { proxima: c[2] } : {}),
          ...(texto(c[3]) ? { primeira: c[3] } : {}),
        };
      } else if (parte[0] === 'x') {
        historicoXP.push({ id, descricao: c[0], pontosXP: c[1], data: c[2], origem: c[3] });
      } else if (parte[0] === 'm') {
        medalhas[id] = String(c[0] ?? '');
      }
    }
  }
  return {
    tentativas: sanitizarTentativasImportadas(tentativas),
    itensRevisao: sanitizarItensRevisaoImportados(itensRevisao),
    notas: sanitizarMapaSeguro(notas, (v): v is Notas[string] => !!v),
    flashcards: sanitizarMapaSeguro(flashcards, (v): v is RegistroFlashcard =>
      NOTAS_FLASHCARD.includes((v as RegistroFlashcard).avaliacao)),
    historicoXP: sanitizarHistoricoXPImportado(historicoXP),
    medalhas: sanitizarMapaSeguro(medalhas, (v): v is string => typeof v === 'string'),
    extras: sanitizarMapaSeguro(extras, (v): v is ExtrasRemotos[string] => !!v),
  };
}

/** Duas versões sem hora de edição (de antes da nuvem): nenhuma se perde. */
function unirTextos(a: string, b: string): string {
  if (a.includes(b)) return a;
  if (b.includes(a)) return b;
  return [a, b].sort().join('\n\n');
}

/** Devolve a própria `base` quando `novas` não acrescenta nada. */
export function unirLinhas(base: Linha[], novas: Linha[], ehNota = false): Linha[] {
  const posicao = new Map(base.map((l, i) => [l[0], i]));
  let saida: Linha[] | null = null;
  let livre = 0;
  const tamanho = (v: unknown) => new TextEncoder().encode(JSON.stringify(v)).length + 1;
  for (const nova of novas) {
    const i = posicao.get(nova[0]);
    const atual = i === undefined ? undefined : (saida ?? base)[i];
    let linha = nova;
    if (atual && nova[1] <= atual[1]) {
      if (!ehNota || nova[1] !== atual[1]) continue;
      const texto = unirTextos(String(atual[2]), String(nova[2]));
      if (texto === atual[2]) continue;
      linha = [nova[0], nova[1], texto];
    }
    if (!saida) {
      saida = [...base];
      livre = LIMITE_PARTE_BYTES - tamanho(base);
    }
    const custo = tamanho(linha) - (atual ? tamanho(atual) : 0);
    if (custo > livre) continue; // Documento cheio: a linha segue só neste aparelho.
    livre -= custo;
    if (i === undefined) {
      posicao.set(linha[0], saida.length);
      saida.push(linha);
    } else saida[i] = linha;
  }
  return saida && saida.some((l, i) => l !== base[i]) ? saida : base;
}

/**
 * O que gravar para a nuvem conter também o que há neste aparelho. `null` manda apagar o documento:
 * é de antes do último reinício ou restauração, e não vale mais.
 */
export function planejarEnvio(remotas: ReadonlyMap<string, ParteRemota>, locais: Partes, geracao: string) {
  const envio = new Map<string, Linha[] | null>();
  for (const [parte, { geracao: g }] of remotas) if (g !== geracao) envio.set(parte, null);
  for (const [parte, linhas] of locais) {
    const remota = remotas.get(parte);
    const base = remota?.geracao === geracao ? remota.linhas : [];
    const unida = unirLinhas(base, linhas, parte[0] === 'n');
    if (unida !== base) envio.set(parte, unida);
  }
  return envio;
}

/** Acrescenta a `base` o que falta e troca o que tem carimbo mais novo; sem novidade, devolve a própria `base`. */
function unirPorId<T>(base: T[], outros: T[], id: (v: T) => string, carimbo: (v: T) => string): T[] {
  const posicao = new Map(base.map((v, i) => [id(v), i]));
  let saida: T[] | null = null;
  for (const outro of outros) {
    const i = posicao.get(id(outro));
    if (i !== undefined && carimbo(outro) <= carimbo((saida ?? base)[i])) continue;
    saida ??= [...base];
    if (i === undefined) {
      posicao.set(id(outro), saida.length);
      saida.push(outro);
    } else saida[i] = outro;
  }
  return saida ?? base;
}

const maisNovoAntes = (a: string, b: string) => (a < b ? 1 : a > b ? -1 : 0);

export function unirTentativas(local: TentativaRegistro[], remotas: TentativaRegistro[]) {
  const unidas = unirPorId(local, remotas, (t) => t.id, (t) => t.atualizadoEm ?? '');
  if (unidas === local) return local;
  // As telas contam com a ordem da mais nova para a mais antiga.
  return unidas.sort((a, b) => maisNovoAntes(a.dataTentativa, b.dataTentativa)).slice(0, LIMITE_TENTATIVAS);
}

export const unirRevisoes = (local: ItemRevisaoEspacada[], remotas: ItemRevisaoEspacada[]) =>
  unirPorId(local, remotas, (i) => i.questaoId, (i) => i.atualizadoEm ?? i.ultimaRevisaoData);

export function unirHistoricoXP(local: RegistroHistoricoXP[], remoto: RegistroHistoricoXP[]) {
  const unido = unirPorId(local, remoto, (h) => h.id, () => '');
  return unido === local ? local : unido.sort((a, b) => maisNovoAntes(a.data, b.data));
}

/** Na tela, as anotações são só textos; a hora de cada edição anda ao lado. */
export function juntarNotas(textos: Record<string, string>, em: Record<string, string>): Notas {
  return Object.fromEntries(Object.keys({ ...em, ...textos }).map((id) => [id, { texto: textos[id] ?? '', em: em[id] ?? '' }]));
}

export function separarNotas(notas: Notas): { textos: Record<string, string>; em: Record<string, string> } {
  const itens = Object.entries(notas);
  return {
    textos: Object.fromEntries(itens.flatMap(([id, n]) => (n.texto ? [[id, n.texto]] : []))),
    em: Object.fromEntries(itens.flatMap(([id, n]) => (n.em ? [[id, n.em]] : []))),
  };
}

export function unirNotas(local: Notas, remotas: Notas): Notas {
  let saida: Notas | null = null;
  for (const [id, remota] of Object.entries(remotas)) {
    const atual = Object.hasOwn(local, id) ? local[id] : undefined;
    let nota = remota;
    if (atual && remota.em <= atual.em) {
      if (remota.em < atual.em) continue;
      const texto = unirTextos(atual.texto, remota.texto);
      if (texto === atual.texto) continue;
      nota = { texto, em: atual.em };
    }
    saida ??= { ...local };
    saida[id] = nota;
  }
  return saida ?? local;
}

export const medalhasGanhas = (medalhas: Medalha[]) =>
  Object.fromEntries(medalhas.flatMap((m) => (m.desbloqueada ? [[m.id, m.dataDesbloqueio ?? '']] : [])));

export function unirMedalhas(local: Medalha[], ganhas: Record<string, string>): Medalha[] {
  if (!local.some((m) => !m.desbloqueada && Object.hasOwn(ganhas, m.id))) return local;
  return local.map((m) => (m.desbloqueada || !Object.hasOwn(ganhas, m.id) ? m : {
    ...m, desbloqueada: true, progressoAtual: m.metaProgresso, ...(ganhas[m.id] ? { dataDesbloqueio: ganhas[m.id] } : {}),
  }));
}
