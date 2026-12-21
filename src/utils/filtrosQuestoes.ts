import type { Questao, TentativaRegistro } from '../types';
import { filtrarQuestoesPorEstadoEstudo, type FiltroEstadoQuestao } from './simuladoQuestoesIntelligence';

export function filtrarQuestoesPorIds(questoes: Questao[], ids: Iterable<string>): Questao[] {
  const selecionados = new Set(ids);
  return questoes.filter((q) => selecionados.has(q.id));
}

// Mantém a ordem do banco mesmo quando uma resposta tira um item do filtro ativo.
export function filtrarEstadoDaSessao(
  questoes: Questao[],
  tentativas: TentativaRegistro[],
  estado: FiltroEstadoQuestao,
  mantidos: string[],
  favoritas: string[] = []
) {
  const filtradas = filtrarQuestoesPorEstadoEstudo(questoes, tentativas, estado, favoritas);
  if (!mantidos.length || (estado !== 'NAO_RESOLVIDAS' && estado !== 'ERRADAS_RECENTES')) {
    return filtradas;
  }
  return filtrarQuestoesPorIds(questoes, [...mantidos, ...filtradas.map((q) => q.id)]);
}

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Índice sob demanda. Recortes substituídos com o mesmo ID recebem seu próprio texto.
export function criarBuscaQuestoes() {
  const indice = new WeakMap<Questao, string>();
  return (questoes: Questao[], termo: string) => {
    const chave = normalizar(termo).trim();
    if (!chave) return questoes;
    return questoes.filter((q) => {
      let texto = indice.get(q);
      if (texto === undefined) {
        texto = normalizar(`${q.enunciado} ${q.topicoNome} ${q.assunto ?? ''} ${q.conceitoChave} ${q.concursoOrigem} ${q.cargoOrigem} ${q.ano}`);
        indice.set(q, texto);
      }
      return texto.includes(chave);
    });
  };
}
