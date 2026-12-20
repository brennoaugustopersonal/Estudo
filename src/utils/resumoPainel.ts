import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';

// Executado pela configuração do Vite. Só os campos usados no painel vão ao cliente.
export const resumoPainel = {
  cadernos: CADERNOS_COMPLETOS_DATA.map(({ id, banca, concursoId, questoes }) => ({
    id, banca, concursoId, totalItens: questoes.length,
  })),
  diplomas: DIPLOMAS_LEI_SECA.map(({ concursosAlvo, artigos }) => ({
    concursosAlvo, artigos: artigos.map((artigo) => artigo.id),
  })),
};
