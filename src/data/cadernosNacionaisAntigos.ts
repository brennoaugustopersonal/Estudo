import type { ConcursoId, Concurso } from '../types';

const LISTAS = {
  exatas: [
    'nac-ffaa-est-01', 'nac-ffaa-rde-02', 'nac-ffaa-mat-01', 'nac-ffaa-fis-01', 'nac-ffaa-qui-01', 'nac-ffaa-ing-01',
    'nac-ffaa-geohist-01',
  ],
  sargento: [
    'nac-ffaa-est-01', 'nac-ffaa-mat-01', 'nac-ffaa-fis-01', 'nac-ffaa-ing-01', 'nac-ffaa-rde-02', 'nac-ffaa-geohist-01',
  ],
  prf: ['nac-prf-ctb-01', 'nac-prf-geo-02', 'nac-ffaa-fis-01', 'nac-ffaa-ing-01', 'nac-reg-co-01', 'nac-pm-cpm-02'],
  bombeiros: [
    'nac-cbm-aph-01', 'nac-cbm-fogo-02', 'nac-ffaa-fis-01', 'nac-ffaa-qui-01', 'nac-pm-14751-01-v2', 'nac-pm-cpm-02',
  ],
  penal: [
    'nac-pp-lep-01', 'nac-pp-ec104-02', 'nac-reg-sul-01', 'nac-reg-nordeste-01', 'nac-reg-norte-01', 'nac-prf-geo-02',
  ],
  policiaMilitar: [
    'nac-pm-14751-01-v2', 'nac-pm-cpm-02', 'nac-reg-norte-01', 'nac-reg-nordeste-01', 'nac-reg-co-01', 'nac-reg-sudeste-01',
    'nac-reg-sul-01',
  ],
};

const POR_CONCURSO: Partial<Record<ConcursoId, keyof typeof LISTAS>> = {
  'esa-sargento': 'exatas',
  'espcex-cadete': 'exatas',
  'eear-sargento': 'sargento',
  'cfn-fuzileiro': 'sargento',
  'prf-policial': 'prf',
};

/**
 * Até dezembro de 2026, 134 carreiras tinham cadernos fixos com as mesmas seis ou sete questões nacionais, copiadas com
 * outro ID. O caderno da carreira os substituiu. Este mapa liga cada cópia à original para preservar o histórico do aluno.
 */
export function apelidosDosCadernosAntigos(concursos: Pick<Concurso, 'id' | 'categoria'>[]): [string, string][] {
  return concursos.flatMap(({ id, categoria }) => {
    const lista = POR_CONCURSO[id] ?? (categoria === 'CBM' ? 'bombeiros' : categoria === 'POLICIA_PENAL' ? 'penal' : 'policiaMilitar');
    return LISTAS[lista].map((base, i): [string, string] =>
      [`caderno-completo-${id}-q${i + 1}${base.endsWith('-v2') ? '-v2' : ''}`, base]);
  });
}
