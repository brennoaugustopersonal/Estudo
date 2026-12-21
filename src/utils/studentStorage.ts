const areas = {
  dados: 'concursos_plataforma_dados_v2',
  recortes: 'concursos_recortes_v1',
  simulado: 'metaconcursos_simulado_session_v3',
  carreiras: 'metaconcursos_favoritos_v1',
  flashcards: 'metaconcursos_flashcards_v1',
  notas: 'metaconcursos_notas_teoria_v1',
  recuperacao: 'metaconcursos_antes_de_restaurar_v1',
};

// Não há como atribuir o armazenamento legado ao primeiro usuário a entrar.
export function chaveAluno(uid: string, area: keyof typeof areas): string {
  if (!uid?.trim()) throw new Error('Conta indisponível');
  return `${areas[area]}:${encodeURIComponent(uid)}`;
}
