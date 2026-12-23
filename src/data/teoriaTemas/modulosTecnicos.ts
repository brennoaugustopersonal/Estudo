import { AULAS_INFORMATICA_365, AULAS_POLICIA_JUDICIARIA } from './policiaJudiciaria';
import { AULAS_INVESTIGACAO_DIGITAL } from './investigacaoDigital';
import { AULAS_POLICIA_PENAL } from './policiaPenal';
import { AULAS_POLICIA_FEDERAL_LEIS, AULAS_POLICIA_RODOVIARIA } from './policiaFederal';
import { AULAS_POLICIA_FEDERAL_TI } from './policiaFederalInformatica';
import { AULAS_SUPORTE_INFORMATICA } from './tecnicosSead';
import { AULAS_CONTABILIDADE_PUBLICA } from './tecnicosSead';
import { AULAS_SEGURANCA_TRABALHO } from './segurancaTrabalho';
import { AULAS_PROCESSO_CIVIL } from './humanasSocioeducativo';
import { AULAS_TERAPIA_OCUPACIONAL } from './saudeSocioeducativo';
import { AULAS_NUTRICAO } from './saudeSocioeducativo';
import { AULAS_FARMACIA } from './saudeSocioeducativo';
import { AULA_SAUDE_TRABALHADOR } from './tecnicosSead';
import { AULAS_ENFERMAGEM_CLINICA } from './enfermagemClinica';
import { AULAS_ENFERMAGEM_SOCIOEDUCATIVO } from './saudeSocioeducativo';
import { AULAS_DEFESA_VEGETAL } from './defesaVegetal';
import { AULAS_DEFESA_ANIMAL } from './defesaAnimal';
import { AULAS_AGRONOMIA } from './agronomia';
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
  {
    id: 'agronomia-producao',
    nome: 'Agronomia, Produção Animal e Extensão Rural',
    sigla: 'AGRO',
    concursosAlvo: [],
    descricao: 'Fertilidade do solo, produção vegetal, irrigação, manejo de pragas, agroecologia, extensão rural, agricultura familiar e produção animal.',
    topicos: AULAS_AGRONOMIA,
  },
  {
    id: 'defesa-inspecao-agropecuaria',
    nome: 'Defesa e Inspeção Agropecuária',
    sigla: 'DEFESA-AGRO',
    concursosAlvo: [],
    descricao: 'Defesa vegetal, agrotóxicos, sementes, programas de sanidade animal, trânsito, inspeção de produtos de origem animal e autocontrole.',
    topicos: [...AULAS_DEFESA_VEGETAL, ...AULAS_DEFESA_ANIMAL],
  },
  {
    id: 'enfermagem-seguranca-crise',
    nome: 'Enfermagem: Segurança do Paciente e Saúde Mental do Adolescente',
    sigla: 'ENF-ADOL',
    concursosAlvo: [],
    descricao: 'Processo de enfermagem, segurança do paciente, registros, saúde mental, prevenção do suicídio e manejo de crise.',
    topicos: [...AULAS_ENFERMAGEM_SOCIOEDUCATIVO, AULA_SAUDE_TRABALHADOR],
  },
  {
    id: 'enfermagem-hospitalar',
    nome: 'Enfermagem Hospitalar: Clínica, Cirurgia, Parto e UTI',
    sigla: 'ENF-HOSP',
    concursosAlvo: [],
    descricao: 'Anatomia, patologia, clínica médica, fármacos e injeção, obstetrícia e pediatria, centro cirúrgico, UTI, transmissíveis, sondas e oxigênio.',
    topicos: AULAS_ENFERMAGEM_CLINICA,
  },
  {
    id: 'farmacia-assistencia',
    nome: 'Farmácia e Assistência Farmacêutica',
    sigla: 'FARMÁCIA',
    concursosAlvo: [],
    descricao: 'Ciclo da assistência, estoque, farmacologia, psicofármacos, legislação, controlados, farmácia clínica e resíduos.',
    topicos: AULAS_FARMACIA,
  },
  {
    id: 'nutricao-alimentacao',
    nome: 'Nutrição e Alimentação Coletiva',
    sigla: 'NUTRIÇÃO',
    concursosAlvo: [],
    descricao: 'Nutrientes, avaliação nutricional, dietas, cardápio, boas práticas, segurança alimentar e educação alimentar.',
    topicos: AULAS_NUTRICAO,
  },
  {
    id: 'terapia-ocupacional',
    nome: 'Terapia Ocupacional',
    sigla: 'TO',
    concursosAlvo: [],
    descricao: 'Ocupação, desempenho, análise da atividade, terapia ocupacional social, oficinas, PIA, saúde mental, inclusão e rede.',
    topicos: AULAS_TERAPIA_OCUPACIONAL,
  },
  {
    id: 'processo-civil',
    nome: 'Direito Processual Civil',
    sigla: 'DPC',
    concursosAlvo: [],
    descricao: 'Processo de conhecimento, recursos, execução, procedimentos especiais, Fazenda Pública em juízo e juizados.',
    topicos: AULAS_PROCESSO_CIVIL,
  },
  {
    id: 'seguranca-trabalho',
    nome: 'Segurança e Saúde no Trabalho',
    sigla: 'SST',
    concursosAlvo: [],
    descricao: 'PGR, PCMSO, SESMT, CIPA, EPI, insalubridade, ergonomia, atividades críticas e acidente do trabalho.',
    topicos: AULAS_SEGURANCA_TRABALHO,
  },
  {
    id: 'contabilidade-setor-publico',
    nome: 'Contabilidade Aplicada ao Setor Público',
    sigla: 'CASP',
    concursosAlvo: [],
    descricao: 'Estrutura Conceitual, elementos, mensuração, demonstrações da Lei nº 4.320/1964 e cálculos.',
    topicos: AULAS_CONTABILIDADE_PUBLICA,
  },
  {
    id: 'suporte-informatica',
    nome: 'Suporte Técnico e Redes',
    sigla: 'SUPORTE',
    concursosAlvo: [],
    descricao: 'Service Desk, ITIL, diagnóstico, peças, cabeamento, Wi-Fi, endereços, VoIP e monitoramento.',
    topicos: [...AULAS_SUPORTE_INFORMATICA, ...AULAS_INFORMATICA_365],
  },
  {
    id: 'policia-judiciaria',
    nome: 'Polícia Judiciária e Direitos Humanos',
    sigla: 'PJ',
    concursosAlvo: [],
    descricao: 'Lei Orgânica Nacional das Polícias Civis, oficial investigador, Estatuto da Juventude, pactos de 1966 e PNDH-3.',
    topicos: AULAS_POLICIA_JUDICIARIA,
  },
  {
    id: 'policia-penal-maranhao',
    nome: 'Polícia Penal do Maranhão e Política Penitenciária',
    sigla: 'PP-MA',
    concursosAlvo: [],
    descricao: 'Lei MA nº 11.342/2020 com as mudanças de 2026, resoluções do CNPCP, monitoração eletrônica, PNAISP e PNAMPE.',
    topicos: AULAS_POLICIA_PENAL,
  },
  {
    id: 'investigacao-digital',
    nome: 'Investigação Digital',
    sigla: 'INV. DIGITAL',
    concursosAlvo: [],
    descricao: 'IP e registros, anonimato, fraudes eletrônicas, evidência digital, dispositivos móveis, OSINT, IA, criptoativos e marco legal.',
    topicos: AULAS_INVESTIGACAO_DIGITAL,
  },
  {
    id: 'leis-policia-federal',
    nome: 'Leis e Tratados da PF e da PRF',
    sigla: 'PF E PRF',
    concursosAlvo: [],
    descricao: 'Segurança privada, produtos químicos, migração, refúgio, identificação civil, convenções da ONU, carreira da PRF e ética federal.',
    topicos: [...AULAS_POLICIA_FEDERAL_LEIS, ...AULAS_POLICIA_RODOVIARIA],
  },
  {
    id: 'informatica-policia-federal',
    nome: 'Informática da Polícia Federal',
    sigla: 'TI PF',
    concursosAlvo: [],
    descricao: 'Sistemas de informação, biometria, engenharia de dados, transmissão e redes sem fio.',
    topicos: AULAS_POLICIA_FEDERAL_TI,
  },
];
