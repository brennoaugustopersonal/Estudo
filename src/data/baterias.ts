import type { ConcursoId, Questao } from '../types';
import { criarCE, criarMC } from '../utils/questionEngineHelpers';

export const PLANALTO = 'https://www.planalto.gov.br/ccivil_03/';

export type ItemCE = [texto: string, gabarito: 'C' | 'E', comentario: string];
export interface Multipla {
  comando: string;
  certa: string;
  erradas: [texto: string, motivo: string][];
  comentario: string;
}
export interface BateriaDeAula {
  aula: string;
  disciplina: string;
  banca?: string;
  fonte: [nome: string, url: string];
  itens: ItemCE[];
  multiplas?: Multipla[];
}

/** Converte uma bateria autoral em questões ligadas à aula. */
export function questoesDaBateria(b: BateriaDeAula, titulo: string, carreiras: ConcursoId[], prefixo = 'aula'): Questao[] {
  const comuns = {
    concursoAlvo: carreiras,
    concursoOrigem: 'Questões por aula',
    cargoOrigem: 'Treino autoral',
    ano: 2026,
    disciplinaId: b.disciplina,
    topicoId: b.aula,
    topicoNome: titulo,
    conceitoChave: '',
    armadilha: '',
    estrategia: '',
    dificuldade: 'Médio' as const,
    fonteNome: b.fonte[0],
    fonteUrl: b.fonte[1],
  };
  return [
    ...b.itens.map(([enunciado, gabarito, explicacao], i) =>
      criarCE({ ...comuns, id: `${prefixo}-${b.aula}-ce-${i + 1}`, numeroOriginal: i + 1, enunciado, gabarito, explicacao, justC: '', justE: '' })
    ),
    ...(b.multiplas ?? []).map((m, i) =>
      criarMC({
        ...comuns,
        id: `${prefixo}-${b.aula}-mc-${i + 1}`,
        banca: b.banca ?? 'CEBRASPE / CESPE',
        numeroOriginal: b.itens.length + i + 1,
        enunciado: m.comando,
        corretaTexto: m.certa,
        corretaJust: m.comentario,
        distratores: m.erradas.map(([texto, just]) => ({ texto, just })),
        explicacao: m.comentario,
      })
    ),
  ];
}
