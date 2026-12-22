import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { AULAS_AGUA_POLUICAO } from './aguaPoluicao';
import { AULAS_BIODIVERSIDADE } from './biodiversidade';
import { AULAS_GESTAO_AMBIENTAL } from './gestaoAmbiental';
import { AULAS_MAR_PESCA, AULAS_METEOROLOGIA } from './marClima';
import { AULAS_QUIMICA_AMBIENTAL } from './quimicaAmbiental';
import { AULAS_SOCIOEDUCATIVO } from './socioeducativo';

/** Módulos dos cargos técnicos e ambientais do Maranhão: SEMA, AGED, FASE e técnicos da SEAD. */
export const MODULOS_TECNICOS: ModuloDisciplinaTeoria[] = [
  {
    id: 'atendimento-socioeducativo',
    nome: 'Atendimento Socioeducativo',
    sigla: 'SINASE',
    concursosAlvo: [],
    descricao: 'Proteção integral, ato infracional, medidas socioeducativas, SINASE, PIA, direitos do adolescente e prevenção da tortura.',
    topicos: AULAS_SOCIOEDUCATIVO,
  },
  {
    id: 'gestao-ambiental-licenciamento',
    nome: 'Gestão Ambiental e Licenciamento',
    sigla: 'GEST-AMB',
    concursosAlvo: [],
    descricao: 'Princípios, instrumentos, avaliação de impacto, EIA/RIMA, licenças da Lei nº 15.190/2025, compensação e monitoramento.',
    topicos: AULAS_GESTAO_AMBIENTAL,
  },
  {
    id: 'agua-saneamento-poluicao',
    nome: 'Água, Saneamento e Controle da Poluição',
    sigla: 'ÁGUA-POL',
    concursosAlvo: [],
    descricao: 'Qualidade da água, tratamento, efluentes, resíduos, drenagem, hidrologia, barragens, ar, ruído, solo contaminado e clima.',
    topicos: AULAS_AGUA_POLUICAO,
  },
  {
    id: 'biodiversidade-fauna-flora',
    nome: 'Biodiversidade, Fauna, Flora e Restauração',
    sigla: 'BIODIV',
    concursosAlvo: [],
    descricao: 'Populações, paisagem, fauna silvestre, vegetação do Maranhão, ecotoxicologia, limnologia, restauração e silvicultura.',
    topicos: AULAS_BIODIVERSIDADE,
  },
  {
    id: 'quimica-laboratorio-ambiental',
    nome: 'Química Ambiental e Laboratório',
    sigla: 'QUI-AMB',
    concursosAlvo: [],
    descricao: 'Soluções, química analítica, espectroscopia, cromatografia, amostragem, qualidade de laboratório, biossegurança e microbiologia ambiental.',
    topicos: AULAS_QUIMICA_AMBIENTAL,
  },
  {
    id: 'mar-costa-pesca',
    nome: 'Oceanografia, Zona Costeira e Pesca',
    sigla: 'MAR-PESCA',
    concursosAlvo: [],
    descricao: 'Água do mar, marés, estuários, gerenciamento costeiro, poluição marinha, Lei da Pesca, estatística pesqueira e aquicultura.',
    topicos: AULAS_MAR_PESCA,
  },
  {
    id: 'meteorologia-clima',
    nome: 'Meteorologia e Clima do Maranhão',
    sigla: 'METEO',
    concursosAlvo: [],
    descricao: 'Atmosfera, estabilidade, nuvens, circulação, clima do Maranhão, previsão, radar, eventos extremos e alerta.',
    topicos: AULAS_METEOROLOGIA,
  },
];
