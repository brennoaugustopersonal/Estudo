import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';
import type { ConcursoId, Questao } from '../types';
import type {
  EstadoCronograma, EstadoTAF, MapaEditalVerticalizado, ProgressoLeiSeca, RegistroDiscursivaSalva,
} from '../types/autonomy';
import type { AreasSincronizadas, CorGrifo } from './studentStorage';
import {
  sanitizarConcursoId, sanitizarEditalVerticalizadoImportado, sanitizarEstadoCronogramaImportado, sanitizarEstadoTAFImportado,
  sanitizarHistoricoDiscursivasImportado, sanitizarQuestoesRecortadasImportadas,
} from './urlSecurity';

/**
 * Tudo o que o aluno escreve ou marca fora do caderno de erros vira um par "chave → texto JSON":
 * edital marcado, discursivas, rascunhos, cronograma, TAF, anotações de lei e de aula, recortes,
 * carreiras favoritas e última aula. Cada chave tem a própria hora, e a mais nova vence.
 */
export type Extras = Record<string, string>;
/** Hora da última mudança e marca do conteúdo; marca vazia é uma chave apagada. */
export type Carimbos = Record<string, [em: string, marca: string]>;
export type ExtrasRemotos = Record<string, { em: string; valor: string | null }>;

export interface FontesExtras {
  progressoLeiSeca: ProgressoLeiSeca;
  historicoDiscursivas: RegistroDiscursivaSalva[];
  estadoCronograma: EstadoCronograma;
  estadoTAF: EstadoTAF;
  editalVerticalizado: MapaEditalVerticalizado;
  questoesRecortadas: Questao[];
  areas: AreasSincronizadas;
}

const LIMITE_DISCURSIVAS = 50;
const LIMITE_TAF = 150;
const DATA = /^\d{4}-\d{2}-\d{2}$/;
const PROIBIDAS = new Set(['__proto__', 'constructor', 'prototype']);

/** JSON com os campos em ordem fixa, para o mesmo conteúdo dar sempre o mesmo texto. */
function escrever(valor: unknown): string {
  return JSON.stringify(valor, (_, v) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1)))
      : v);
}

function marcaDe(texto: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193);
  return `${texto.length.toString(36)}.${(h >>> 0).toString(36)}`;
}

const CONFIG_PADRAO = escrever(CONFIG_CRONOGRAMA_PADRAO);

export function extrairExtras(f: FontesExtras): Extras {
  const saida: Extras = {};
  const por = (chave: string, valor: unknown) => { saida[chave] = escrever(valor); };
  for (const [k, v] of Object.entries(f.editalVerticalizado)) por(`e:${k}`, v);
  for (const r of f.historicoDiscursivas) por(`d:${r.id}`, r);
  for (const [dia, ids] of Object.entries(f.estadoCronograma.blocosConcluidosPorData)) if (ids.length) por(`b:${dia}`, ids);
  if (escrever(f.estadoCronograma.config) !== CONFIG_PADRAO) por('c:config', f.estadoCronograma.config);
  if (f.estadoCronograma.estudadosHoje) por('h:hoje', f.estadoCronograma.estudadosHoje);
  if (f.estadoTAF.sexo !== 'MASCULINO') por('s:sexo', f.estadoTAF.sexo);
  for (const r of f.estadoTAF.registros) por(`p:${r.id}`, r);
  for (const [k, v] of Object.entries(f.progressoLeiSeca.notasArtigos)) por(`l:${k}`, v);
  for (const k of f.progressoLeiSeca.artigosFavoritos) por(`v:${k}`, 1);
  if (f.progressoLeiSeca.acertosLacunasTotal) por('k:lacunas', f.progressoLeiSeca.acertosLacunasTotal);
  for (const q of f.questoesRecortadas) por(`q:${q.id}`, q);
  for (const [k, v] of Object.entries(f.areas.notas.notasTopicos)) por(`a:${k}`, v);
  for (const [k, v] of Object.entries(f.areas.notas.grifosSecoes)) por(`g:${k}`, v);
  for (const [k, v] of Object.entries(f.areas.rascunhos)) por(`w:${k}`, v);
  for (const k of f.areas.carreiras) por(`y:${k}`, 1);
  for (const [k, v] of Object.entries(f.areas.aula)) por(`u:${k}`, v);
  return saida;
}

function trocar<T>(mapa: Record<string, T>, chave: string, valor: T | null): Record<string, T> {
  const { [chave]: _, ...resto } = mapa;
  return valor === null ? resto : { ...resto, [chave]: valor };
}

function trocarNaLista<T extends { id: string }>(lista: T[], id: string, novo: T | undefined): T[] {
  const i = lista.findIndex((x) => x.id === id);
  if (!novo) return i < 0 ? lista : lista.filter((x) => x.id !== id);
  return i < 0 ? [...lista, novo] : lista.map((x) => (x.id === id ? novo : x));
}

const trocarNoConjunto = <T extends string>(lista: T[], id: T, entra: boolean) =>
  entra === lista.includes(id) ? lista : entra ? [...lista, id] : lista.filter((x) => x !== id);

const maisNovos = <T extends { dataIso: string }>(lista: T[], limite: number) =>
  [...lista].sort((a, b) => (a.dataIso < b.dataIso ? 1 : a.dataIso > b.dataIso ? -1 : 0)).slice(0, limite);

/** Aplica as mudanças; `null` apaga a chave, e um valor que não passa na conferência é ignorado. */
export function aplicarExtras(fontes: FontesExtras, mudancas: Record<string, string | null>): FontesExtras {
  const f = { ...fontes };
  const lei = (parte: Partial<ProgressoLeiSeca>) => { f.progressoLeiSeca = { ...f.progressoLeiSeca, ...parte }; };
  const area = (parte: Partial<AreasSincronizadas>) => { f.areas = { ...f.areas, ...parte }; };
  let mudouDiscursivas = false;
  let mudouTaf = false;
  for (const [chave, json] of Object.entries(mudancas)) {
    const id = chave.slice(2);
    if (chave[1] !== ':' || !id || PROIBIDAS.has(id)) continue;
    let valor: unknown = null;
    if (json !== null) {
      try {
        valor = JSON.parse(json);
      } catch {
        continue;
      }
      if (valor === null) continue;
    }
    const apaga = json === null;
    const texto = typeof valor === 'string' && valor ? valor : null;
    switch (chave[0]) {
      case 'e': {
        const item = sanitizarEditalVerticalizadoImportado({ [id]: valor })[id];
        if (item || apaga) f.editalVerticalizado = trocar(f.editalVerticalizado, id, item ?? null);
        break;
      }
      case 'd': {
        const [item] = sanitizarHistoricoDiscursivasImportado([valor]);
        if (!apaga && item?.id !== id) break;
        f.historicoDiscursivas = trocarNaLista(f.historicoDiscursivas, id, item);
        mudouDiscursivas = true;
        break;
      }
      case 'b': {
        if (!DATA.test(id) || (!apaga && !(Array.isArray(valor) && valor.length && valor.every((v) => typeof v === 'string')))) break;
        f.estadoCronograma = {
          ...f.estadoCronograma,
          blocosConcluidosPorData: trocar(f.estadoCronograma.blocosConcluidosPorData, id, valor as string[] | null),
        };
        break;
      }
      case 'c':
        if (id === 'config') {
          f.estadoCronograma = {
            ...f.estadoCronograma, config: sanitizarEstadoCronogramaImportado({ config: valor }, CONFIG_CRONOGRAMA_PADRAO).config,
          };
        }
        break;
      case 'h': {
        const { estudadosHoje } = sanitizarEstadoCronogramaImportado({ estudadosHoje: valor }, CONFIG_CRONOGRAMA_PADRAO);
        if (id === 'hoje' && estudadosHoje) f.estadoCronograma = { ...f.estadoCronograma, estudadosHoje };
        break;
      }
      case 's':
        if (id === 'sexo') f.estadoTAF = { ...f.estadoTAF, sexo: valor === 'FEMININO' ? 'FEMININO' : 'MASCULINO' };
        break;
      case 'p': {
        const [item] = sanitizarEstadoTAFImportado({ registros: [valor] }).registros;
        if (!apaga && item?.id !== id) break;
        f.estadoTAF = { ...f.estadoTAF, registros: trocarNaLista(f.estadoTAF.registros, id, item) };
        mudouTaf = true;
        break;
      }
      case 'l':
        if (texto || apaga) lei({ notasArtigos: trocar(f.progressoLeiSeca.notasArtigos, id, texto) });
        break;
      case 'v':
        lei({ artigosFavoritos: trocarNoConjunto(f.progressoLeiSeca.artigosFavoritos, id, !apaga) });
        break;
      case 'k':
        if (id === 'lacunas' && (apaga || (Number.isSafeInteger(valor) && (valor as number) > 0))) {
          lei({ acertosLacunasTotal: (valor as number | null) ?? 0 });
        }
        break;
      case 'q': {
        const [item] = sanitizarQuestoesRecortadasImportadas([valor]);
        if (apaga || item?.id === id) f.questoesRecortadas = trocarNaLista(f.questoesRecortadas, id, item);
        break;
      }
      case 'a':
        if (texto || apaga) area({ notas: { ...f.areas.notas, notasTopicos: trocar(f.areas.notas.notasTopicos, id, texto) } });
        break;
      case 'g':
        if (apaga || ['amarelo', 'verde', 'azul', 'rosa'].includes(valor as string)) {
          area({ notas: { ...f.areas.notas, grifosSecoes: trocar(f.areas.notas.grifosSecoes, id, texto as CorGrifo | null) } });
        }
        break;
      case 'w':
        if (texto || apaga) area({ rascunhos: trocar(f.areas.rascunhos, id, texto) });
        break;
      case 'y':
        if (sanitizarConcursoId(id)) area({ carreiras: trocarNoConjunto(f.areas.carreiras, id as ConcursoId, !apaga) });
        break;
      case 'u': {
        const v = valor as { moduloId?: unknown; aulaId?: unknown } | null;
        if (apaga) area({ aula: trocar(f.areas.aula, id, null) });
        else if (typeof v?.moduloId === 'string' && typeof v.aulaId === 'string') {
          area({ aula: trocar(f.areas.aula, id, { moduloId: v.moduloId, aulaId: v.aulaId }) });
        }
        break;
      }
    }
  }
  if (mudouDiscursivas) f.historicoDiscursivas = maisNovos(f.historicoDiscursivas, LIMITE_DISCURSIVAS);
  if (mudouTaf) f.estadoTAF = { ...f.estadoTAF, registros: maisNovos(f.estadoTAF.registros, LIMITE_TAF) };
  return f;
}

export const FONTES_VAZIAS: FontesExtras = {
  progressoLeiSeca: { artigosLidos: [], artigosFavoritos: [], notasArtigos: {}, acertosLacunasTotal: 0 },
  historicoDiscursivas: [],
  estadoCronograma: { config: CONFIG_CRONOGRAMA_PADRAO, blocosConcluidosPorData: {} },
  estadoTAF: { sexo: 'MASCULINO', registros: [] },
  editalVerticalizado: {},
  questoesRecortadas: [],
  areas: { notas: { grifosSecoes: {}, notasTopicos: {} }, rascunhos: {}, carreiras: [], aula: {} },
};

/** O texto como este aparelho o escreveria, ou `undefined` se o valor não for aceito aqui. */
const conferir = (chave: string, valor: string): string | undefined =>
  extrairExtras(aplicarExtras(FONTES_VAZIAS, { [chave]: valor }))[chave];

/** Hora sempre maior que a anterior, mesmo se o relógio deste aparelho estiver atrasado. */
const horaDepoisDe = (anterior: string | undefined, agora: string) =>
  !anterior || agora > anterior || Number.isNaN(Date.parse(anterior)) ? agora : new Date(Date.parse(anterior) + 1).toISOString();

/**
 * Anota a hora do que mudou desde a última vez. `primeiraVez` vale para os dados de antes da nuvem,
 * que ficam sem hora. Na `abertura`, uma chave que sumiu do aparelho não é tratada como apagada pelo
 * aluno: a anotação é esquecida e o valor volta da nuvem.
 */
export function carimbar(
  carimbos: Carimbos, valores: Extras, agora: string, momento?: 'primeiraVez' | 'abertura'
): Carimbos {
  let saida: Carimbos | null = null;
  for (const [chave, valor] of Object.entries(valores)) {
    const atual = carimbos[chave];
    const marca = marcaDe(valor);
    if (atual?.[1] === marca) continue;
    saida ??= { ...carimbos };
    saida[chave] = [momento === 'primeiraVez' ? '' : horaDepoisDe(atual?.[0], agora), marca];
  }
  for (const [chave, [em, marca]] of Object.entries(carimbos)) {
    if (!marca || Object.hasOwn(valores, chave)) continue;
    saida ??= { ...carimbos };
    if (momento === 'abertura') delete saida[chave];
    else saida[chave] = [horaDepoisDe(em, agora), ''];
  }
  return saida ?? carimbos;
}

/** Duas versões de antes da nuvem, sem hora: nada do que o aluno escreveu ou marcou se perde. */
function fundir(chave: string, local: string, remoto: string): string {
  const a: unknown = JSON.parse(local);
  const b: unknown = JSON.parse(remoto);
  if ('alw'.includes(chave[0])) {
    const [x, y] = [String(a), String(b)];
    return escrever(x.includes(y) ? x : y.includes(x) ? y : [x, y].sort().join('\n\n'));
  }
  if (chave[0] === 'b') return escrever([...new Set([...(b as string[]), ...(a as string[])])]);
  if (chave[0] === 'k') return escrever(Math.max(a as number, b as number));
  if (chave[0] === 'e') {
    const [x, y] = [a, b] as Record<string, unknown>[];
    const nota = [...new Set([x.nota, y.nota])].filter((n) => typeof n === 'string').sort().join('\n\n').slice(0, 1000);
    return escrever({
      ...Object.fromEntries(['teoria', 'leiSeca', 'questoes', 'revisao1', 'revisao2'].map((c) => [c, !!x[c] || !!y[c]])),
      ...(nota ? { nota } : {}),
    });
  }
  return remoto;
}

/** O que mudar neste aparelho com o que chegou da nuvem. */
export function planejarRecebimento(carimbos: Carimbos, valores: Extras, remotos: ExtrasRemotos, agora: string) {
  const mudancas: Record<string, string | null> = {};
  let saida: Carimbos | null = null;
  for (const [chave, remoto] of Object.entries(remotos)) {
    const local = carimbos[chave];
    const atual = Object.hasOwn(valores, chave) ? valores[chave] : null;
    if (local && remoto.em < local[0]) continue;
    const valor = remoto.valor === null ? null : conferir(chave, remoto.valor);
    if (valor === undefined) continue;
    if (local && remoto.em === local[0] && valor === atual) continue;
    const semHora = local?.[0] === '' && atual !== null && valor !== null;
    const final = semHora ? fundir(chave, atual, valor) : valor;
    if (final !== atual) mudancas[chave] = final;
    saida ??= { ...carimbos };
    saida[chave] = [final === valor ? remoto.em : horaDepoisDe(remoto.em, agora), final === null ? '' : marcaDe(final)];
  }
  return { mudancas, carimbos: saida ?? carimbos };
}

/** O que a nuvem precisa conter. Uma chave ainda não carimbada espera a próxima vez. */
export function montarExtras(carimbos: Carimbos, valores: Extras): ExtrasRemotos {
  const saida: ExtrasRemotos = {};
  for (const [chave, [em, marca]] of Object.entries(carimbos)) {
    if (!marca) saida[chave] = { em, valor: null };
    else if (Object.hasOwn(valores, chave)) saida[chave] = { em, valor: valores[chave] };
  }
  return saida;
}

export function lerCarimbos(valor: unknown): Carimbos | null {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) return null;
  return Object.fromEntries(Object.entries(valor).filter((par): par is [string, [string, string]] =>
    !PROIBIDAS.has(par[0]) && Array.isArray(par[1]) && typeof par[1][0] === 'string' && typeof par[1][1] === 'string'));
}
