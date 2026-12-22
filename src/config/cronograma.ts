import type { ConfiguracaoCronograma } from '../types/autonomy';

/** Fica fora do motor do cronograma para a abertura do app não carregar o motor inteiro. */
export const CONFIG_CRONOGRAMA_PADRAO: ConfiguracaoCronograma = {
  horasPorDia: 3,
  diasSemanaAtivos: [1, 2, 3, 4, 5, 6], // Seg a Sáb
  dataProvaAlvo: '',
  incluirTAF: true,
  incluirDiscursiva: true,
};
