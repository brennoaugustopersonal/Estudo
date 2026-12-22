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

/** Áreas que só existem neste aparelho e por isso vão junto no backup em arquivo. */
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
    if (dados[area]) localStorage.setItem(chaveAluno(uid, area), JSON.stringify(dados[area]));
  }
}
