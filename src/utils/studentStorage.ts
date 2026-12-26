import type { ConcursoId } from '../types';
import type { RegistrosFlashcards } from './flashcards';

const areas = {
  dados: 'concursos_plataforma_dados_v2',
  recortes: 'concursos_recortes_v1',
  simulado: 'metaconcursos_simulado_session_v3',
  carreiras: 'metaconcursos_favoritos_v1',
  flashcards: 'metaconcursos_flashcards_v1',
  notas: 'metaconcursos_notas_teoria_v1',
  rascunhos: 'metaconcursos_rascunhos_discursiva_v1',
  aula: 'metaconcursos_ultima_aula_v1',
  recuperacao: 'metaconcursos_antes_de_restaurar_v1',
};

// Não há como atribuir o armazenamento legado ao primeiro usuário a entrar.
export function chaveAluno(uid: string, area: keyof typeof areas): string {
  if (!uid?.trim()) throw new Error('Conta indisponível');
  return `${areas[area]}:${encodeURIComponent(uid)}`;
}

/** Áreas guardadas fora do histórico principal, que também vão no backup em arquivo. */
const AREAS_DO_BACKUP = ['notas', 'flashcards', 'rascunhos'] as const;
export type AreasLocais = Partial<Record<(typeof AREAS_DO_BACKUP)[number], object>>;

const ehObjeto = (v: unknown): v is object => !!v && typeof v === 'object' && !Array.isArray(v);

export function filtrarAreasLocais(valor: unknown): AreasLocais {
  if (!ehObjeto(valor)) return {};
  const origem = valor as Record<string, unknown>;
  return Object.fromEntries(AREAS_DO_BACKUP.flatMap((a) => (ehObjeto(origem[a]) ? [[a, origem[a]]] : [])));
}

export function lerAreasLocais(uid: string): AreasLocais {
  const lidas: Record<string, unknown> = {};
  for (const area of AREAS_DO_BACKUP) {
    try {
      lidas[area] = JSON.parse(localStorage.getItem(chaveAluno(uid, area)) ?? 'null');
    } catch {
      // Conteúdo ilegível não entra no backup.
    }
  }
  return filtrarAreasLocais(lidas);
}

/** Backups antigos não têm essas áreas: o que já está no aparelho fica como está. */
export function gravarAreasLocais(uid: string, dados: AreasLocais) {
  for (const area of AREAS_DO_BACKUP) {
    if (area === 'flashcards') {
      if (dados.flashcards) gravarFlashcards(uid, validarFlashcards(dados.flashcards));
    } else if (dados[area]) localStorage.setItem(chaveAluno(uid, area), JSON.stringify(dados[area]));
  }
  areasEmMemoria = null;
  avisarAreas();
}

// ---- Anotações de aula, rascunhos, carreiras favoritas e última aula: telas e nuvem leem daqui ----

export type CorGrifo = 'amarelo' | 'verde' | 'azul' | 'rosa';
export interface AreasSincronizadas {
  notas: { grifosSecoes: Record<string, CorGrifo>; notasTopicos: Record<string, string> };
  rascunhos: Record<string, string>;
  carreiras: ConcursoId[];
  aula: Record<string, { moduloId: string; aulaId: string }>;
}

let areasEmMemoria: { uid: string; dados: AreasSincronizadas } | null = null;
const ouvintesAreas = new Set<() => void>();
const avisarAreas = () => ouvintesAreas.forEach((f) => f());

function filtrarMapa<V>(valor: unknown, serve: (v: unknown) => v is V): Record<string, V> {
  return ehObjeto(valor) ? Object.fromEntries(Object.entries(valor).filter((par): par is [string, V] => serve(par[1]))) : {};
}
const ehTexto = (v: unknown): v is string => typeof v === 'string' && !!v;
const ehGrifo = (v: unknown): v is CorGrifo => ['amarelo', 'verde', 'azul', 'rosa'].includes(v as string);
const ehAula = (v: unknown): v is { moduloId: string; aulaId: string } =>
  ehObjeto(v) && 'moduloId' in v && 'aulaId' in v && ehTexto(v.moduloId) && ehTexto(v.aulaId);

function lerArea(uid: string, area: keyof typeof areas): unknown {
  try {
    return JSON.parse(localStorage.getItem(chaveAluno(uid, area)) ?? 'null');
  } catch {
    return null;
  }
}

function lerAreasDoNavegador(uid: string): AreasSincronizadas {
  const notas = lerArea(uid, 'notas') as { grifosSecoes?: unknown; notasTopicos?: unknown } | null;
  const carreiras = lerArea(uid, 'carreiras');
  return {
    notas: { grifosSecoes: filtrarMapa(notas?.grifosSecoes, ehGrifo), notasTopicos: filtrarMapa(notas?.notasTopicos, ehTexto) },
    rascunhos: filtrarMapa((lerArea(uid, 'rascunhos') as { textos?: unknown } | null)?.textos, ehTexto),
    carreiras: Array.isArray(carreiras) ? carreiras.filter((c): c is ConcursoId => ehTexto(c)) : [],
    aula: filtrarMapa(lerArea(uid, 'aula'), ehAula),
  };
}

/** Devolve a mesma referência enquanto nada mudar. */
export function lerAreasSincronizadas(uid: string): AreasSincronizadas {
  if (areasEmMemoria?.uid !== uid) areasEmMemoria = { uid, dados: lerAreasDoNavegador(uid) };
  return areasEmMemoria.dados;
}

export function gravarAreasSincronizadas(uid: string, parte: Partial<AreasSincronizadas>) {
  const antes = lerAreasSincronizadas(uid);
  const mudou = (Object.keys(parte) as (keyof AreasSincronizadas)[]).filter((a) => parte[a] !== antes[a]);
  if (!mudou.length) return;
  const dados = { ...antes, ...parte };
  areasEmMemoria = { uid, dados };
  for (const area of mudou) {
    const valor = area === 'rascunhos' ? { ultimo: lerUltimoRascunho(uid), textos: dados.rascunhos } : dados[area];
    try {
      localStorage.setItem(chaveAluno(uid, area), JSON.stringify(valor));
    } catch {
      // Sem espaço no aparelho: o conteúdo segue na tela e a nuvem ainda recebe.
    }
  }
  avisarAreas();
}

/** Última discursiva aberta: só serve para reabrir a tela no mesmo ponto deste aparelho. */
export function lerUltimoRascunho(uid: string): string | undefined {
  const ultimo = (lerArea(uid, 'rascunhos') as { ultimo?: unknown } | null)?.ultimo;
  return ehTexto(ultimo) ? ultimo : undefined;
}

export function gravarRascunho(uid: string, id: string, texto: string) {
  const { [id]: _, ...outros } = lerAreasSincronizadas(uid).rascunhos;
  try {
    localStorage.setItem(chaveAluno(uid, 'rascunhos'), JSON.stringify({ ultimo: id, textos: lerAreasSincronizadas(uid).rascunhos }));
  } catch {
    // Sem espaço no aparelho: a tela só não lembra qual discursiva estava aberta.
  }
  if (texto.trim()) gravarAreasSincronizadas(uid, { rascunhos: { ...outros, [id]: texto } });
  else if (_ !== undefined) gravarAreasSincronizadas(uid, { rascunhos: outros });
}

export function ouvirAreas(aoMudar: () => void) {
  // Outra aba do mesmo navegador também grava.
  const deOutraAba = (e: StorageEvent) => {
    if (!areasEmMemoria || !e.key) return;
    const { uid } = areasEmMemoria;
    if (!(['notas', 'rascunhos', 'carreiras', 'aula'] as const).some((a) => e.key === chaveAluno(uid, a))) return;
    areasEmMemoria = { uid, dados: lerAreasDoNavegador(uid) };
    aoMudar();
  };
  ouvintesAreas.add(aoMudar);
  window.addEventListener('storage', deOutraAba);
  return () => {
    ouvintesAreas.delete(aoMudar);
    window.removeEventListener('storage', deOutraAba);
  };
}

// ---- Flashcards: a tela e a sincronização com a nuvem usam os mesmos registros ----

export function unirFlashcards(local: RegistrosFlashcards, remotos: RegistrosFlashcards): RegistrosFlashcards {
  const novos = Object.entries(remotos).filter(([id, r]) =>
    !Object.hasOwn(local, id) || r.atualizadoEm > String(local[id].atualizadoEm ?? ''));
  return novos.length ? { ...local, ...Object.fromEntries(novos) } : local;
}

let emMemoria: { uid: string; registros: RegistrosFlashcards } | null = null;
let chegadasDaNuvem = 0;
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((f) => f());

function validarFlashcards(valor: unknown): RegistrosFlashcards {
  if (!ehObjeto(valor)) return {};
  return Object.fromEntries(
    Object.entries(valor as RegistrosFlashcards).filter(([, r]) => ['ERREI', 'DIFICIL', 'BOM', 'FACIL'].includes(r?.avaliacao))
  );
}

function lerFlashcardsDoNavegador(uid: string): RegistrosFlashcards {
  try {
    return validarFlashcards(JSON.parse(localStorage.getItem(chaveAluno(uid, 'flashcards')) ?? 'null'));
  } catch {
    return {};
  }
}

/** Devolve a mesma referência enquanto nada mudar. */
export function lerFlashcards(uid: string): RegistrosFlashcards {
  if (emMemoria?.uid !== uid) emMemoria = { uid, registros: lerFlashcardsDoNavegador(uid) };
  return emMemoria.registros;
}

export function gravarFlashcards(uid: string, registros: RegistrosFlashcards) {
  emMemoria = { uid, registros };
  try {
    localStorage.setItem(chaveAluno(uid, 'flashcards'), JSON.stringify(registros));
  } catch {
    // Sem espaço no aparelho: a rodada segue e a nuvem ainda recebe.
  }
  avisar();
}

export function receberFlashcardsDaNuvem(uid: string, remotos: RegistrosFlashcards) {
  const atuais = lerFlashcards(uid);
  const unidos = unirFlashcards(atuais, remotos);
  if (unidos === atuais) return;
  chegadasDaNuvem++;
  gravarFlashcards(uid, unidos);
}

export const contarChegadasDaNuvem = () => chegadasDaNuvem;

export function ouvirFlashcards(aoMudar: () => void) {
  // Outra aba do mesmo navegador também grava.
  const deOutraAba = (e: StorageEvent) => {
    if (!emMemoria || e.key !== chaveAluno(emMemoria.uid, 'flashcards')) return;
    emMemoria = { ...emMemoria, registros: unirFlashcards(emMemoria.registros, lerFlashcardsDoNavegador(emMemoria.uid)) };
    aoMudar();
  };
  ouvintes.add(aoMudar);
  window.addEventListener('storage', deOutraAba);
  return () => {
    ouvintes.delete(aoMudar);
    window.removeEventListener('storage', deOutraAba);
  };
}
