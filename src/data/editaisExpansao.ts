import { Concurso, TopicoEdital } from '../types';
import { aplicarDisciplinasExtrasEditais } from './editaisExpansaoCompleta';

/**
 * Tópicos complementares das carreiras ainda descritas à mão (sem duplicar IDs existentes).
 */
const TOPICOS_EXTRAS_POR_DISCIPLINA: Record<string, Record<string, TopicoEdital[]>> = {
  'transito-nacional': {
    'ctb-especifica': [
      {
        id: 'trans-br-prf-fisica',
        nome: '4. Física Aplicada a Sinistros de Trânsito & Cinemática (Padrão PRF)',
        subitens: [
          'Movimento uniforme (MU), uniformemente variado (MUV), desaceleração e distância de frenagem',
          'Conservação da quantidade de movimento (colisões elásticas e inelásticas) e impulso',
          'Energia cinética (E = mv²/2), atrito pneu-asfalto e leitura técnica de marcas de frenagem',
        ],
        teoriaModuloId: 'contran-mbft',
        teoriaTopicoId: 'prf-fisica-veicular-cinematica',
        questoesDisciplinaId: 'fisica-militar',
      },
    ],
    'contran-mbft': [
      {
        id: 'trans-br-prf-direitos-etica',
        nome: '4. Ética no Serviço Público, Geopolítica Brasileira & Atualidades Viárias (PRF)',
        subitens: [
          'Decreto nº 1.171/1994 (Código de Ética Profissional do Servidor Público Civil Federal)',
          'Integração rodoviária nacional, corredores logísticos, fronteiras e segurança viária',
          'Resolução CONTRAN nº 1.031/2026 e atualização do Manual Brasileiro de Fiscalização (MBFT)',
        ],
        teoriaModuloId: 'direito-administrativo-completo',
        teoriaTopicoId: 'prf-etica-servico-publico',
        questoesDisciplinaId: 'dir-administrativo',
      },
    ],
  },
};

export function aplicarExpansaoEditais(concursos: Concurso[]): Concurso[] {
  const comTopicosExtras = concursos.map((concurso) => {
    const extrasDoConcurso = TOPICOS_EXTRAS_POR_DISCIPLINA[concurso.id];
    if (!extrasDoConcurso) return concurso;

    return {
      ...concurso,
      disciplinas: concurso.disciplinas.map((disc) => {
        const extras = extrasDoConcurso[disc.id];
        if (!extras || extras.length === 0) return disc;
        const idsExistentes = new Set(disc.topicos.map((t) => t.id));
        const novos = extras.filter((t) => !idsExistentes.has(t.id));
        if (novos.length === 0) return disc;
        return {
          ...disc,
          topicos: [...disc.topicos, ...novos],
        };
      }),
    };
  });
  return aplicarDisciplinasExtrasEditais(comTopicosExtras);
}
