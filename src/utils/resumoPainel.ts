import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { QUESTOES_DATA, QUESTOES_REPETIDAS } from '../data/questoes';

const ids = new Set([
  ...[...QUESTOES_DATA, ...CADERNOS_COMPLETOS_DATA.flatMap(c => c.questoes)].map(q => q.id),
  ...QUESTOES_REPETIDAS.keys(),
]);
export const versoesQuestoes = Object.fromEntries(
  [...ids].filter(id => id.endsWith('-v2') && !ids.has(id.slice(0, -3)))
    .map(id => [id.slice(0, -3), id])
);

// Executado pela configuração do Vite. Só os campos usados no painel vão ao cliente.
export const resumoPainel = {
  cadernos: CADERNOS_COMPLETOS_DATA.map(({ id, banca, concursoId, questoes }) => ({
    id, banca, concursoId, totalItens: questoes.length,
  })),
  diplomas: DIPLOMAS_LEI_SECA.map(({ concursosAlvo, artigos }) => ({
    concursosAlvo, artigos: artigos.map((artigo) => artigo.id),
  })),
};
