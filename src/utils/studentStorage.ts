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
