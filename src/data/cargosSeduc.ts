import type { Cargo } from './editaisGovernoMA';

const BASE = { orgao: 'Secretaria de Estado da Educação do Maranhão (SEDUC)', siglaOrgao: 'SEDUC-MA', edital: 'e1', nivel: 'superior' } as const;
const REMUNERACAO = 'R$ 4.219,88 mais gratificação de magistério de 120,32% (40 horas)';

/** Legislação que a retificação de 11/12/2026 incluiu no programa de todos os cargos da SEDUC. */
const LEIS = 'edu-ldb edu-em edu-bncc edu-incl';
const legislacao = (questoes: number, extras = '') => `educacao|Legislação e Políticas Educacionais|${questoes}|2|${LEIS}${extras && ` ${extras}`}`;

const RESOLUCOES =
  'O programa inclui as Resoluções CNE/CEB nº 2/2024 e nº 4/2026. Leia as duas na íntegra no site do Conselho Nacional de Educação: o app traz a lei do ensino médio e a LDB, mas não o texto dessas resoluções.';

const licenciatura = (area: string) => `Licenciatura plena em ${area}, ou outra formação aceita no item 2.1 do edital`;

type Linha = [id: string, materia: string, vagas: string, escolaridade: string, especificas: string[], gerais?: string[]];

const PORT = 'port-interp port-tipos port-ortog port-form port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof';
const MARANHAO = 'ma-hist-col ma-hist-prov ma-hist-adesao ma-hist-rep ma-geo-fis ma-geo-eco ma-cult';
const INFO = 'inf-hw inf-so inf-off inf-plan inf-colab inf-net inf-seg inf-ia inf-gov';

const PROFESSORES: Linha[] = [
  ['arte', 'Arte', '79', licenciatura('Arte, em qualquer das linguagens, ou Educação Artística'), [
    'arte|Arte e Ensino de Arte|20|2|art-ens art-hist art-br art-ling art-pop',
    legislacao(10, 'edu-did edu-etnico'),
  ]],
  ['aee', 'Atendimento Educacional Especializado', '185', 'Licenciatura plena e curso de 120 horas na área de deficiência intelectual', [
    'educacao-especial|Atendimento Educacional Especializado|20|2|edu-aee edu-pee edu-dua lib-leg bra-dv edu-did edu-etnico',
    legislacao(10, 'edu-ppp'),
  ]],
  ['biologia', 'Biologia', '167', licenciatura('Biologia ou Ciências Biológicas'), [
    'biologia|Biologia|22|2|bio-bioq bio-cel bio-gen bio-biot bio-class bio-repr bio-fisio bio-eco bio-ecol',
    legislacao(8, 'cie-ens'),
  ]],
  ['educacao-fisica', 'Educação Física', '118', 'Licenciatura plena em Educação Física e registro no CREF, ou outra formação aceita no item 2.1 do edital', [
    'educacao-fisica|Educação Física Escolar|21|2|ef-abord ef-esp ef-prat ef-saude ef-motor',
    legislacao(9, 'edu-did edu-etnico'),
  ]],
  ['filosofia', 'Filosofia', '102', licenciatura('Filosofia'), [
    'filosofia|Filosofia|22|2|fil-ant fil-cien fil-etic fil-est fil-exis',
    legislacao(8, 'edu-did'),
  ]],
  ['fisica', 'Física', '123', licenciatura('Física'), [
    'fisica-militar|Física|22|2|fis-cin fis-mec fis-rot fis-hidro fis-termo fis-opt fis-mag fis-circ fis-luz fis-mod',
    legislacao(8, 'cie-ens'),
  ]],
  ['geografia', 'Geografia', '141', licenciatura('Geografia'), [
    'geohistoria-militar|Geografia Geral e do Brasil|18|2|geo-cart geo-nat geo-ind geo-pop geo-mundo geo-br geo-ens',
    'geografia-maranhao|Geografia do Maranhão|4|2|ma-geo-fis ma-geo-eco',
    legislacao(8),
  ]],
  ['historia', 'História', '163', licenciatura('História'), [
    'geohistoria-militar|História Geral e do Brasil|18|2|hist-geral hist-ind hist-afr hist-ideo hist-cont geo-mundo hist-br hist-resist geo-brasil hist-ens',
    'historia-maranhao|História e Cultura do Maranhão|4|2|ma-hist-prov ma-hist-adesao ma-hist-rep ma-cult',
    legislacao(8, 'edu-etnico'),
  ]],
  ['instrutor-libras', 'Instrutor de Libras', '5', 'Licenciatura plena e curso de Libras de 120 horas', [
    'libras|Libras e Educação de Surdos|22|2|lib-ling lib-hist lib-ens lib-leg edu-pee edu-did',
    legislacao(8),
  ]],
  ['interprete-libras', 'Intérprete de Libras', '5', 'Licenciatura plena e curso de Libras de 120 horas', [
    'libras|Libras, Tradução e Interpretação|22|2|lib-ling lib-hist lib-trad lib-int lib-leg edu-pee',
    legislacao(8),
  ]],
  ['ingles', 'Língua Inglesa', '121', licenciatura('Letras com habilitação em Inglês'), [
    'lingua-estrangeira|Língua Inglesa|22|2|ing-read ing-tense ing-modal ing-pron ing-gram ing-ens',
    legislacao(8, 'edu-did'),
  ]],
  ['portugues', 'Língua Portuguesa', '291', licenciatura('Letras com habilitação em Língua Portuguesa'), [
    `portugues|Leitura, Gramática e Produção de Textos|16|2|${PORT} port-ens red-fcc`,
    'literatura|Literatura Brasileira e Maranhense|7|2|lit-rom lit-real lit-mod port-lit',
    legislacao(7),
  ], [
    'raciocinio-logico|Matemática e Raciocínio Lógico|7|1|rlm-assoc rlm-mat mat-basica estat',
    `geohistoria-imperatriz|Geografia e História do Maranhão|7|1|${MARANHAO}`,
    `informatica|Noções de Informática|6|1|${INFO}`,
  ]],
  ['matematica', 'Matemática', '277', licenciatura('Matemática'), [
    'matematica-militar|Matemática|18|2|mat-basica rlm-mat mat-func mat-fin mat-matriz mat-poli mat-geo mat-anal mat-ens',
    'raciocinio-logico|Conjuntos, Contagem e Estatística|5|2|rlm-conj rlm-comb estat',
    legislacao(7),
  ], [
    `portugues|Língua Portuguesa e Redação|8|1|${PORT} red-fcc`,
    `geohistoria-imperatriz|Geografia e História do Maranhão|6|1|${MARANHAO}`,
    `informatica|Noções de Informática|6|1|${INFO}`,
  ]],
  ['quimica', 'Química', '142', licenciatura('Química'), [
    'quimica-militar|Química|22|2|qui-atom qui-geom qui-comb qui-perig qui-sol qui-term qui-org qui-reac',
    legislacao(8, 'cie-ens'),
  ]],
  ['revisor-braille', 'Revisor de Braille', '4', 'Licenciatura plena e curso de Braille de 120 horas', [
    'braille|Sistema Braille: Normas, Revisão e Produção|22|2|bra-sis bra-norm bra-prod bra-dv edu-dua edu-pee',
    legislacao(8),
  ]],
  ['sociologia', 'Sociologia', '76', licenciatura('Ciências Sociais ou graduação em Sociologia'), [
    'sociologia|Sociologia|22|2|soc-clas soc-cult soc-desig soc-trab soc-br',
    legislacao(8, 'edu-did'),
  ]],
  ['transcritor-braille', 'Transcritor de Braille', '1', 'Licenciatura plena e curso de Braille de 120 horas', [
    'braille|Sistema Braille: Transcrição e Produção|22|2|bra-sis bra-norm bra-prod bra-dv edu-dua edu-pee',
    legislacao(8),
  ]],
];

export const CARGOS_SEDUC: Cargo[] = [
  {
    ...BASE, id: 'ma-seduc-supervisao', prefixo: 'ma-seduc-sup', destaque: true,
    cargo: 'Especialista em Educação II: Supervisão Escolar', sigla: 'SEDUC-MA Supervisão',
    escolaridade: 'Licenciatura plena em Pedagogia', vagas: '170', remuneracao: REMUNERACAO, observacao: RESOLUCOES,
    especificas: [
      'pedagogia|Fundamentos, Didática e Supervisão|14|2|edu-fund psi-teo edu-did edu-sup edu-ppp edu-etnico',
      'socioeducacao|Socioeducação, EJA e Rede de Proteção|8|2|edu-eja edu-rede edu-viol',
      legislacao(8, 'edu-aee'),
    ],
  },
  ...PROFESSORES.map(([id, materia, vagas, escolaridade, especificas, gerais]): Cargo => ({
    ...BASE, id: `ma-seduc-${id}`, prefixo: `ma-seduc-${id}`, destaque: Number(vagas) > 100,
    cargo: `Professor III: ${materia}`, sigla: `SEDUC-MA ${materia === 'Atendimento Educacional Especializado' ? 'AEE' : materia}`,
    escolaridade, vagas, remuneracao: REMUNERACAO, observacao: RESOLUCOES, especificas, gerais,
  })),
];
