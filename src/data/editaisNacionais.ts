import type {
  CategoriaCarreira,
  Concurso,
  ConcursoId,
  DisciplinaEdital,
  RegiaoBrasil,
  UFBrasil,
} from '../types';
import { ESTADOS_BRASIL_META, EstadoBrasilMeta } from './brasilEstados';

function diplomaRegionalPorRegiao(regiao: Exclude<RegiaoBrasil, 'Nacional'>): string {
  switch (regiao) {
    case 'Norte':
      return 'estatutos-regionais-norte';
    case 'Nordeste':
      return 'estatutos-regionais-nordeste';
    case 'Centro-Oeste':
      return 'estatutos-regionais-centro-oeste';
    case 'Sudeste':
      return 'estatutos-regionais-sudeste';
    case 'Sul':
      return 'estatutos-regionais-sul';
  }
}

function disciplinasPM(estado: EstadoBrasilMeta, prefixo: string): DisciplinaEdital[] {
  const dipReg = diplomaRegionalPorRegiao(estado.regiao);
  return [
    {
      id: 'portugues',
      nome: 'Língua Portuguesa',
      peso: 1.5,
      questoesQtd: 12,
      topicos: [
        {
          id: `${prefixo}-port-interp`,
          nome: '1. Interpretação de Texto, Coesão e Reescrita',
          subitens: [
            'Compreensão e inferência textual em gêneros variados',
            'Coesão referencial, conectivos e equivalência semântica',
            'Reescrita de frases e parágrafos com preservação de sentido',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'interpretacao-reescrita-coesao',
          questoesDisciplinaId: 'portugues',
        },
        {
          id: `${prefixo}-port-gram`,
          nome: '2. Crase, Regência, Concordância e Pontuação',
          subitens: [
            'Emprego obrigatório, facultativo e proibido do acento grave',
            'Concordância verbal (haver/fazer impessoais) e nominal',
            'Vírgula em adjetivas restritivas vs explicativas e colocação pronominal',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'crase-regras-ouro',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'raciocinio-logico',
      nome: 'Matemática / Raciocínio Lógico',
      peso: 1,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-rlm-logica`,
          nome: '1. Proposições, Conectivos, Negação e Equivalência',
          subitens: [
            'Tabelas-verdade, tautologia e contradição',
            'Leis de De Morgan e equivalências da condicional (contrapositiva)',
            'Diagramas lógicos e argumentação válida',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'conectivos-tabelas-verdade',
          questoesDisciplinaId: 'raciocinio-logico',
        },
        {
          id: `${prefixo}-rlm-mat`,
          nome: '2. Porcentagem, Razão, Proporção e Probabilidade',
          subitens: [
            'Regra de três simples/composta e divisões proporcionais',
            'Juros simples, compostos e variação percentual',
            'Princípio fundamental da contagem e probabilidade básica',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'rlm-conjuntos-combinatoria',
          questoesDisciplinaId: 'raciocinio-logico',
        },
      ],
    },
    {
      id: 'constitucional',
      nome: 'Direito Constitucional & Direitos Humanos',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-const-5`,
          nome: '1. Direitos e Garantias Fundamentais (Art. 5º CF)',
          subitens: [
            'Inviolabilidade domiciliar (Tema 280 STF) e sigilo de comunicações',
            'Prisões, direito ao silêncio, uso de algemas (SV 11) e remédios constitucionais',
            'Direitos sociais, nacionalidade e direitos políticos (Arts. 6º a 16)',
          ],
          teoriaModuloId: 'direito-constitucional-seguranca',
          teoriaTopicoId: 'art-5-garantias-fundamentais',
          questoesDisciplinaId: 'constitucional',
        },
        {
          id: `${prefixo}-const-144`,
          nome: '2. Segurança Pública (Art. 144) e Militares dos Estados (Art. 42)',
          subitens: [
            'Competências da PM, CBM, PC, PF, PRF e Polícias Penais',
            'Regime constitucional dos militares estaduais e vedações (greve/sindicalização)',
            'Declaração Universal dos Direitos Humanos e Pacto de San José',
          ],
          teoriaModuloId: 'direito-constitucional-seguranca',
          teoriaTopicoId: 'art-144-seguranca-publica',
          questoesDisciplinaId: 'constitucional',
        },
      ],
    },
    {
      id: 'dir-administrativo',
      nome: 'Direito Administrativo',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: `${prefixo}-adm-atos`,
          nome: '1. Princípios (LIMPE), Atos e Poderes Administrativos',
          subitens: [
            'Poder de polícia (atributos DAC), hierárquico e disciplinar',
            'Requisitos do ato (COFIFOMOB), anulação vs revogação e convalidação',
            'Responsabilidade civil do Estado (teoria do risco administrativo)',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'principios-atos-administrativos',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: `${prefixo}-adm-improb`,
          nome: '2. Improbidade Administrativa (Lei 14.230/21) e Agentes',
          subitens: [
            'Exigência exclusiva de dolo específico após a Lei 14.230/21',
            'Tipologia dos atos de improbidade (arts. 9º, 10 e 11) e prescrição',
            'Organização administrativa direta e indireta',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'improbidade-administrativa-14230',
          questoesDisciplinaId: 'dir-administrativo',
        },
      ],
    },
    {
      id: 'dir-penal',
      nome: 'Direito Penal & Processual Penal',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-penal-geral`,
          nome: '1. Teoria do Crime, Excludentes e Crimes em Espécie',
          subitens: [
            'Fato típico, ilicitude (legítima defesa e estrito cumprimento) e culpabilidade',
            'Crimes contra a vida (incluindo feminicídio autônomo — Lei 14.994/24)',
            'Crimes contra o patrimônio e contra a Administração Pública',
          ],
          teoriaModuloId: 'direito-penal-completo',
          teoriaTopicoId: 'teoria-do-crime-tripartite',
          questoesDisciplinaId: 'dir-penal',
        },
        {
          id: `${prefixo}-cpp-prisao`,
          nome: '2. Prisões em Flagrante, Inquérito e Cadeia de Custódia',
          subitens: [
            'Espécies de flagrante (próprio, impróprio, presumido — Art. 302 CPP)',
            'Nota de culpa em 24h, audiência de custódia e busca domiciliar',
            'Vestígios e etapas da cadeia de custódia (Arts. 158-A a 158-F CPP)',
          ],
          teoriaModuloId: 'direito-processual-penal-completo',
          teoriaTopicoId: 'prisoes-flagrante-cautelares',
          questoesDisciplinaId: 'dir-processual-penal',
        },
      ],
    },
    {
      id: 'direito-militar',
      nome: `Direito Militar & Estatuto (${estado.siglaPM})`,
      peso: 2,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-mil-cpm`,
          nome: '1. CPM, CPPM e Lei nº 13.491/2017 (Crimes Militares)',
          subitens: [
            'Crimes propriamente militares vs impropriamente militares (Art. 9º CPM)',
            'Deserção, insubmissão, desrespeito a superior e abandono de posto',
            'Inquérito Policial Militar (IPM), prazos (20d preso / 40+20d solto) e prisão militar',
          ],
          teoriaModuloId: 'direito-militar',
          teoriaTopicoId: 'cpm-crime-militar-art9',
          questoesDisciplinaId: 'direito-militar',
        },
        {
          id: `${prefixo}-mil-estatuto`,
          nome: `2. Lei Orgânica 14.751/23 e ${estado.estatutoPM}`,
          subitens: [
            'Hierarquia, disciplina, ética militar e postos/graduações',
            'Prisão disciplinar e inconstitucionalidade da Lei nº 13.967/2019 (ADI 6.595)',
            `Normas estaduais de referência de ${estado.nome} (${estado.siglaPM})`,
          ],
          teoriaModuloId: 'direito-militar-estadual-14751',
          teoriaTopicoId: 'lei-organica-14751-2023',
          questoesDisciplinaId: 'direito-militar-estadual',
          leiDaCarreira: dipReg,
        },
      ],
    },
  ];
}

function disciplinasCBM(estado: EstadoBrasilMeta, prefixo: string): DisciplinaEdital[] {
  const dipReg = diplomaRegionalPorRegiao(estado.regiao);
  return [
    {
      id: 'portugues',
      nome: 'Língua Portuguesa',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-port-interp`,
          nome: '1. Interpretação Textual, Coesão e Norma-Padrão',
          subitens: [
            'Compreensão textual e relação entre parágrafos',
            'Reescrita frasal, regência e emprego do sinal indicativo de crase',
            'Concordância verbal e nominal e pontuação',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'interpretacao-reescrita-coesao',
          questoesDisciplinaId: 'portugues',
        },
        {
          id: `${prefixo}-port-sint`,
          nome: '2. Sintaxe do Período e Redação Oficial',
          subitens: [
            'Orações coordenadas e subordinadas (sentido das conjunções)',
            'Colocação pronominal e vozes verbais',
            'Atributos da redação oficial e padronização de relatórios',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'port-sintaxe-periodo-composto',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'aph-incendio',
      nome: 'APH, Combate a Incêndio & Defesa Civil',
      peso: 2,
      questoesQtd: 14,
      topicos: [
        {
          id: `${prefixo}-cbm-fogo`,
          nome: '1. Teoria do Fogo, Classes de Incêndio e Extintores',
          subitens: [
            'Tetraedro do fogo (combustível, comburente, calor e reação em cadeia)',
            'Classes A, B, C, D e K e agentes extintores adequados',
            'Métodos de extinção (resfriamento, abafamento, isolamento e quebra química)',
          ],
          teoriaModuloId: 'aph-combate-incendio-cbmma',
          teoriaTopicoId: 'cbm-teoria-fogo-classes-extintores',
          questoesDisciplinaId: 'aph-incendio',
        },
        {
          id: `${prefixo}-cbm-aph`,
          nome: '2. Atendimento Pré-Hospitalar (XABCDE), RCP e Defesa Civil',
          subitens: [
            'Protocolo XABCDE do trauma, controle de hemorragias graves e vias aéreas',
            'RCP adulto/pediátrico, queimaduras (regra dos nove) e choque',
            'Política Nacional de Proteção e Defesa Civil (Lei nº 12.608/2012)',
          ],
          teoriaModuloId: 'aph-combate-incendio-cbmma',
          teoriaTopicoId: 'cbm-aph-xabcde-rcp-queimaduras',
          questoesDisciplinaId: 'aph-incendio',
        },
      ],
    },
    {
      id: 'fisica-militar',
      nome: 'Física Aplicada',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-fis-termo`,
          nome: '1. Termodinâmica, Calorimetria e Propagação de Calor',
          subitens: [
            'Condução, convecção e irradiação em incêndios estruturais',
            'Calor sensível, latente e gases ideais (Clapeyron)',
            'Dilatação térmica e prevenção de BLEVE / flashover',
          ],
          teoriaModuloId: 'fisica-bombeiros-cfo',
          teoriaTopicoId: 'fis-termodinamica-calorimetria',
          questoesDisciplinaId: 'fisica-militar',
        },
        {
          id: `${prefixo}-fis-hidro`,
          nome: '2. Hidrostática, Hidrodinâmica e Mecânica',
          subitens: [
            'Pressão hidrostática (Stevin), Pascal e empuxo (Arquimedes)',
            'Vazão, equação da continuidade e perdas de carga em mangueiras',
            'Cinemática, leis de Newton, trabalho e energia',
          ],
          teoriaModuloId: 'fisica-bombeiros-cfo',
          teoriaTopicoId: 'fis-hidrostatica-eletricidade',
          questoesDisciplinaId: 'fisica-militar',
        },
      ],
    },
    {
      id: 'quimica-militar',
      nome: 'Química Aplicada & Produtos Perigosos',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-qui-comb`,
          nome: '1. Combustão, Estequiometria e Gases',
          subitens: [
            'Combustão completa vs incompleta (CO vs CO2) e toxicidade da fumaça',
            'Balanceamento de equações químicas e cálculo estequiométrico',
            'Lei dos gases e comportamento sob alta temperatura',
          ],
          teoriaModuloId: 'quimica-militar-bombeiros',
          teoriaTopicoId: 'qui-combustao-gases-estequiometria',
          questoesDisciplinaId: 'quimica-militar',
        },
        {
          id: `${prefixo}-qui-perig`,
          nome: '2. Ácidos, Bases, Soluções e Produtos Perigosos',
          subitens: [
            'Escala de pH, neutralização e manuseio de corrosivos',
            'Oxirredução, reações exotérmicas e riscos de explosão',
            'Soluções, concentrações e diluição de espumas/agentes químicos',
          ],
          teoriaModuloId: 'quimica-militar-bombeiros',
          teoriaTopicoId: 'qui-acidos-bases-solucoes-perigosos',
          questoesDisciplinaId: 'quimica-militar',
        },
      ],
    },
    {
      id: 'matematica-militar',
      nome: 'Matemática & Raciocínio Lógico',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: `${prefixo}-mat-func`,
          nome: '1. Funções, Progressões e Razão/Proporção',
          subitens: [
            'Funções afim, quadrática, exponencial e logarítmica',
            'PA, PG e problemas de escala e densidade',
            'Estatística básica e porcentagem',
          ],
          teoriaModuloId: 'matematica-militar-cfo',
          teoriaTopicoId: 'mat-funcoes-pa-pg-log',
          questoesDisciplinaId: 'matematica-militar',
        },
        {
          id: `${prefixo}-mat-geo`,
          nome: '2. Geometria Plana, Espacial e Trigonometria',
          subitens: [
            'Cálculo de áreas e volumes (tanques, cilindros e reservatórios)',
            'Triângulo retângulo, teorema de Pitágoras e razões trigonométricas',
            'Relações de ângulos e vetores aplicados ao salvamento',
          ],
          teoriaModuloId: 'matematica-militar-cfo',
          teoriaTopicoId: 'mat-geometria-trigonometria',
          questoesDisciplinaId: 'matematica-militar',
        },
      ],
    },
    {
      id: 'direito-militar-estadual',
      nome: `Legislação Institucional (${estado.siglaCBM}) & CF/88`,
      peso: 1.5,
      questoesQtd: 8,
      topicos: [
        {
          id: `${prefixo}-cbm-leg-14751`,
          nome: `1. Lei 14.751/23 e ${estado.estatutoCBM}`,
          subitens: [
            'Competências constitucionais de defesa civil (Art. 144, §5º e §6º CF)',
            'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023)',
            `Estatuto e regulamento disciplinar de ${estado.nome} (${estado.siglaCBM})`,
          ],
          teoriaModuloId: 'direito-militar-estadual-14751',
          teoriaTopicoId: 'lei-organica-14751-2023',
          questoesDisciplinaId: 'direito-militar-estadual',
          leiDaCarreira: dipReg,
        },
        {
          id: `${prefixo}-cbm-cpm`,
          nome: '2. Noções de CPM, CPPM e Direitos Humanos',
          subitens: [
            'Crimes militares em tempo de paz (Art. 9º CPM)',
            'Prisão militar e inquérito policial militar (IPM)',
            'Princípios constitucionais e proteção a grupos vulneráveis',
          ],
          teoriaModuloId: 'direito-militar',
          teoriaTopicoId: 'cpm-crime-militar-art9',
          questoesDisciplinaId: 'direito-militar',
        },
      ],
    },
  ];
}

function disciplinasCFO(
  estado: EstadoBrasilMeta,
  prefixo: string,
  tipo: 'PM' | 'CBM'
): DisciplinaEdital[] {
  const base = tipo === 'PM' ? disciplinasPM(estado, prefixo) : disciplinasCBM(estado, prefixo);
  const discCiencias: DisciplinaEdital = {
    id: 'geohistoria-militar',
    nome: 'História, Geografia & Atualidades Militares',
    peso: 1,
    questoesQtd: 10,
    topicos: [
      {
        id: `${prefixo}-geo-brasil`,
        nome: '1. Formação Histórica do Brasil e Geopolítica',
        subitens: [
          'Brasil República, Forças Armadas na história e Constituições brasileiras',
          `Aspectos geográficos, econômicos e históricos de ${estado.nome}`,
          'Fronteiras nacionais, biomas brasileiros e segurança regional',
        ],
        teoriaModuloId: 'historia-geo-pi-ce-brasil-militar',
        teoriaTopicoId: 'historia-brasil-militar-republica',
        questoesDisciplinaId: 'geohistoria-militar',
      },
      {
        id: `${prefixo}-geo-red`,
        nome: '2. Redação Dissertativo-Argumentativa & Comando',
        subitens: [
          'Tese, argumentos fundamentados e proposta de intervenção operacional',
          'Ética, liderança de tropa e segurança pública contemporânea',
          'Coesão, coerência e rigor gramatical no padrão oficial',
        ],
        teoriaModuloId: 'redacao-oficial-discursiva',
        teoriaTopicoId: 'red-dissertacao-policial-cebraspe',
        questoesDisciplinaId: 'portugues',
      },
    ],
  };

  if (tipo === 'PM') {
    const discMat: DisciplinaEdital = {
      id: 'matematica-militar',
      nome: 'Matemática Militar (Nível Oficial)',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-cfo-mat-func`,
          nome: '1. Funções, Logaritmos, PA/PG e Matrizes',
          subitens: [
            'Funções afim, quadrática, exponencial e logarítmica',
            'Progressões aritméticas e geométricas',
            'Matrizes, determinantes, sistemas lineares e combinatória',
          ],
          teoriaModuloId: 'matematica-militar-cfo',
          teoriaTopicoId: 'mat-combinatoria-probabilidade-matrizes',
          questoesDisciplinaId: 'matematica-militar',
        },
        {
          id: `${prefixo}-cfo-mat-geom`,
          nome: '2. Geometria Espacial e Trigonometria',
          subitens: [
            'Áreas de figuras planas e volumes de sólidos geométricos',
            'Lei dos senos, cossenos e equações trigonométricas',
            'Probabilidade condicional e análise de gráficos',
          ],
          teoriaModuloId: 'matematica-militar-cfo',
          teoriaTopicoId: 'mat-geometria-trigonometria',
          questoesDisciplinaId: 'matematica-militar',
        },
      ],
    };
    return [...base, discMat, discCiencias];
  }
  return [...base, discCiencias];
}

function disciplinasPP(estado: EstadoBrasilMeta, prefixo: string): DisciplinaEdital[] {
  return [
    {
      id: 'portugues',
      nome: 'Língua Portuguesa',
      peso: 1.5,
      questoesQtd: 12,
      topicos: [
        {
          id: `${prefixo}-pp-port-1`,
          nome: '1. Compreensão Textual, Coesão e Reescrita',
          subitens: [
            'Interpretação de textos jornalísticos e jurídicos',
            'Coesão sequencial, pronomes e substituição lexical',
            'Reescrita sem alteração de sentido e norma-padrão',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'interpretacao-reescrita-coesao',
          questoesDisciplinaId: 'portugues',
        },
        {
          id: `${prefixo}-pp-port-2`,
          nome: '2. Crase, Concordância, Regência e Pontuação',
          subitens: [
            'Uso do acento grave e verbos com dupla regência',
            'Concordância verbal com sujeito composto e oracional',
            'Redação oficial (Padrão Ofício — Manual da Presidência)',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'crase-regras-ouro',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'execucao-penal',
      nome: 'Execução Penal (LEP) & Regras de Mandela',
      peso: 2,
      questoesQtd: 14,
      topicos: [
        {
          id: `${prefixo}-pp-lep-1`,
          nome: '1. Assistências, Trabalho, Remição e Classificação (LEP)',
          subitens: [
            'Assistências material, à saúde, jurídica, educacional, social e religiosa',
            'Remição pelo trabalho (3:1), estudo (12h = 1d) e leitura (Res. CNJ 391)',
            'Órgãos da execução penal (Conselho Nacional, Juízo, MP, Defensoria)',
          ],
          teoriaModuloId: 'execucao-penal',
          teoriaTopicoId: 'lep-orgaos-classificacao-assistencias',
          questoesDisciplinaId: 'execucao-penal',
        },
        {
          id: `${prefixo}-pp-lep-2`,
          nome: '2. Faltas Disciplinares, RDD e Progressão (Pacote Anticrime)',
          subitens: [
            'Rol taxativo de faltas graves (Art. 50 LEP) e sanções disciplinares',
            'Regime Disciplinar Diferenciado — RDD (até 2 anos, renovável)',
            'Progressão de regime em percentuais (16% a 70% — Art. 112 LEP)',
          ],
          teoriaModuloId: 'execucao-penal',
          teoriaTopicoId: 'lep-faltas-sancoes-rdd',
          questoesDisciplinaId: 'execucao-penal',
        },
      ],
    },
    {
      id: 'constitucional',
      nome: 'Direito Constitucional & Direitos Humanos',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-pp-const-1`,
          nome: '1. Garantias do Preso (Art. 5º), EC 104/2019 e Art. 144',
          subitens: [
            'Respeito à integridade física e moral do preso e vedação à tortura',
            'Criação das Polícias Penais pela EC nº 104/2019 (Art. 144, §5º-A CF)',
            'Prisões, habeas corpus e mandado de segurança',
          ],
          teoriaModuloId: 'direito-constitucional-seguranca',
          teoriaTopicoId: 'art-144-seguranca-publica',
          questoesDisciplinaId: 'constitucional',
        },
        {
          id: `${prefixo}-pp-dh`,
          nome: '2. Regras de Mandela, Regras de Bangkok e Uso da Força',
          subitens: [
            'Regras mínimas da ONU para tratamento de presos e proibição de castigos cruéis',
            'Regras de Bangkok (mulheres presas, gestantes e maternidade)',
            'Uso diferenciado da força e Súmula Vinculante nº 11 (algemas)',
          ],
          teoriaModuloId: 'direitos-humanos-completo',
          teoriaTopicoId: 'dh-regras-mandela-bangkok-uso-forca',
          questoesDisciplinaId: 'direitos-humanos',
        },
      ],
    },
    {
      id: 'dir-penal',
      nome: 'Direito Penal & Legislação Especial',
      peso: 1.5,
      questoesQtd: 10,
      topicos: [
        {
          id: `${prefixo}-pp-penal`,
          nome: '1. Crimes contra a Adm. Pública e Fuga / Motim de Presos',
          subitens: [
            'Fuga de pessoa presa, arrebatamento, motim e entrada de celular (Art. 349-A CP)',
            'Peculato, concussão, corrupção passiva e prevaricação imprópria',
            'Lei de Tortura (9.455/97) e Abuso de Autoridade (13.869/19)',
          ],
          teoriaModuloId: 'direito-penal-completo',
          teoriaTopicoId: 'crimes-contra-administracao-publica',
          questoesDisciplinaId: 'dir-penal',
        },
        {
          id: `${prefixo}-pp-leg`,
          nome: '2. Crimes Hediondos, Drogas e Organizações Criminosas',
          subitens: [
            'Lei nº 8.072/90 atualizada e reflexos na execução penal',
            'Lei de Drogas (11.343/06) e facções / Lei 12.850/13',
            `Regulamento e Estatuto da Polícia Penal (${estado.siglaPP})`,
          ],
          teoriaModuloId: 'legislacao-penal-extravagante',
          teoriaTopicoId: 'leg-orcrim-12850-lavagem-9613',
          questoesDisciplinaId: 'legislacao-especial',
        },
      ],
    },
    {
      id: 'dir-administrativo',
      nome: 'Direito Administrativo & Informática',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: `${prefixo}-pp-adm`,
          nome: '1. Atos, Poder Disciplinar e Improbidade (14.230/21)',
          subitens: [
            'Deveres do servidor, PAD e garantias do contraditório',
            'Atos administrativos e responsabilidade civil do Estado por custodiados',
            'Lei de Improbidade Administrativa (dolo específico)',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'responsabilidade-civil-estado',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: `${prefixo}-pp-inf`,
          nome: '2. Segurança da Informação e Sistemas de Registro',
          subitens: [
            'Noções de Windows/Linux, planilhas e navegadores',
            'Malwares, phishing, backup e LGPD aplicada ao setor público',
            'Sistemas de informação de segurança pública',
          ],
          teoriaModuloId: 'informatica-seguranca-cibernetica',
          teoriaTopicoId: 'seguranca-informacao-malware',
          questoesDisciplinaId: 'informatica',
        },
      ],
    },
    {
      id: 'raciocinio-logico',
      nome: 'Raciocínio Lógico',
      peso: 1,
      questoesQtd: 6,
      topicos: [
        {
          id: `${prefixo}-pp-rlm`,
          nome: '1. Lógica Proposicional, Conjuntos e Proporção',
          subitens: [
            'Conectivos lógicos, negações e equivalências',
            'Diagramas de Venn, razão, proporção e porcentagem',
            'Sequências numéricas e raciocínio analítico',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'conectivos-tabelas-verdade',
          questoesDisciplinaId: 'raciocinio-logico',
        },
        {
          id: `${prefixo}-pp-rlm-2`,
          nome: '2. Probabilidade e Combinatória Básica',
          subitens: [
            'Princípio multiplicativo, arranjos e combinações simples',
            'Probabilidade de eventos independentes e união',
            'Análise de tabelas e gráficos estatísticos',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'rlm-conjuntos-combinatoria',
          questoesDisciplinaId: 'raciocinio-logico',
        },
      ],
    },
  ];
}

// =========================================================================
// 5 EDITAIS NACIONAIS DEDICADOS: ESA, EEAR, EsPCEx, CFN e PRF
// =========================================================================

const EDITAIS_FORCAS_NACIONAIS: Concurso[] = [
  // 1. ESA — Escola de Sargentos das Armas (Exército Brasileiro)
  {
    id: 'esa-sargento',
    nome: 'ESA — Escola de Sargentos das Armas (Exército Brasileiro)',
    sigla: 'ESA',
    orgao: 'Exército Brasileiro (DECEx / ESA)',
    cargo: 'Sargento de Carreira (Área Geral / Combatente)',
    banca: 'DECEx / Exército',
    bancaId: 'exercito',
    linkEdital: 'https://esa.eb.mil.br',
    linkPaginaOficial: 'https://esa.eb.mil.br',
    escolaridade: 'Ensino Médio Completo (idade conforme edital)',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 50,
      pontuacaoMaxima: 50,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 25,
      temDiscursiva: true,
      pesoDiscursiva: 10,
    },
    resumoBanca:
      'Concurso nacional anual do Exército Brasileiro com 50 questões objetivas (A–E) divididas entre Matemática (14), Português (14), História/Geografia do Brasil (12) e Inglês (10), além de Redação eliminatória (dissertativo-argumentativa). Exige nota mínima em cada disciplina.',
    legislacaoPrincipal: [
      'Estatuto dos Militares (Lei nº 6.880/1980)',
      'Regulamento Disciplinar do Exército — RDE (Decreto nº 4.346/2002)',
      'Constituição Federal de 1988 (Art. 142 — Forças Armadas)',
      'Código Penal Militar (Decreto-Lei nº 1.001/1969)',
    ],
    uf: 'BR',
    regiao: 'Nacional',
    categoria: 'FORCAS_ARMADAS',
    subcategoria: 'Sargento · Exército',
    destaque: true,
    disciplinas: [
      {
        id: 'matematica-militar',
        nome: 'Matemática (ESA)',
        peso: 2,
        questoesQtd: 14,
        topicos: [
          {
            id: 'esa-mat-func',
            nome: '1. Funções, PA/PG, Exponenciais e Logaritmos',
            subitens: [
              'Função afim, quadrática, modular, exponencial e logarítmica',
              'Progressão aritmética e progressão geométrica',
              'Análise combinatória, probabilidade e binômio de Newton',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-funcoes-pa-pg-log',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'esa-mat-geom',
            nome: '2. Geometria Plana, Espacial, Analítica e Trigonometria',
            subitens: [
              'Relações métricas, áreas e volumes de prismas, cilindros, cones e esferas',
              'Razões trigonométricas, lei dos senos e cossenos',
              'Matrizes, determinantes, sistemas lineares e distância entre pontos',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-geometria-trigonometria',
            questoesDisciplinaId: 'matematica-militar',
          },
        ],
      },
      {
        id: 'portugues',
        nome: 'Língua Portuguesa & Literatura (ESA)',
        peso: 2,
        questoesQtd: 14,
        topicos: [
          {
            id: 'esa-port-gram',
            nome: '1. Interpretação, Morfossintaxe e Concordância',
            subitens: [
              'Leitura, inferência, tipologia textual e figuras de linguagem',
              'Classes gramaticais, análise sintática do período simples e composto',
              'Concordância verbal/nominal, regência e crase',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'concordancia-verbal-nominal',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'esa-port-pont',
            nome: '2. Pontuação, Ortografia e Redação Dissertativa',
            subitens: [
              'Acentuação, ortografia oficial e colocação pronominal',
              'Pontuação e reescrita frasal',
              'Estrutura dissertativo-argumentativa eliminatória da ESA',
            ],
            teoriaModuloId: 'redacao-oficial-discursiva',
            teoriaTopicoId: 'red-dissertacao-policial-cebraspe',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'geohistoria-militar',
        nome: 'História e Geografia do Brasil (ESA)',
        peso: 1.5,
        questoesQtd: 12,
        topicos: [
          {
            id: 'esa-hist',
            nome: '1. História do Brasil (Colônia, Império e República)',
            subitens: [
              'Expansão territorial, ciclos econômicos e movimentos nativistas/emancipacionistas',
              'Primeiro e Segundo Reinado, Guerra do Paraguai e Abolição',
              'República Velha, Era Vargas, FEB e República Contemporânea',
            ],
            teoriaModuloId: 'historia-geo-pi-ce-brasil-militar',
            teoriaTopicoId: 'historia-brasil-militar-republica',
            questoesDisciplinaId: 'geohistoria-militar',
          },
          {
            id: 'esa-geo',
            nome: '2. Geografia Física, Demográfica e Econômica do Brasil',
            subitens: [
              'Relevo, climas, domínios morfoclimáticos e hidrografia brasileira',
              'Industrialização, matriz energética, agropecuária e urbanização',
              'Fronteiras, geopolítica e população brasileira',
            ],
            teoriaModuloId: 'etica-geopolitica-prf',
            teoriaTopicoId: 'geopolitica-brasileira-fronteiras-prf',
            questoesDisciplinaId: 'geohistoria-militar',
          },
        ],
      },
      {
        id: 'direito-militar',
        nome: 'Língua Inglesa & Base Militar (Estatuto / RDE)',
        peso: 1,
        questoesQtd: 10,
        topicos: [
          {
            id: 'esa-ing',
            nome: '1. Língua Inglesa Instrumental (Leitura e Gramática)',
            subitens: [
              'Interpretação textual, cognatos, falsos cognatos e inferência',
              'Tempos verbais, modais, preposições e vozes verbais',
              'Pronomes, comparativos e conectivos (linking words)',
            ],
            teoriaModuloId: 'lingua-estrangeira-prf',
            teoriaTopicoId: 'le-ingles-instrumental-prf',
            questoesDisciplinaId: 'direito-militar',
          },
          {
            id: 'esa-est-mil',
            nome: '2. Estatuto dos Militares (Lei 6.880/80) e RDE (Introdução)',
            subitens: [
              'Hierarquia, disciplina, ética e dever militar (Art. 142 CF)',
              'Prerrogativas, postos, graduações e deveres básicos',
              'Classificação das transgressões disciplinares no RDE',
            ],
            teoriaModuloId: 'direito-militar',
            teoriaTopicoId: 'cpm-crime-militar-art9',
            questoesDisciplinaId: 'direito-militar',
            leiDaCarreira: 'estatuto-militares',
          },
        ],
      },
    ],
  },

  // 2. EEAR — Escola de Especialistas de Aeronáutica (FAB)
  {
    id: 'eear-sargento',
    nome: 'EEAR — Escola de Especialistas de Aeronáutica (FAB)',
    sigla: 'EEAR',
    orgao: 'Força Aérea Brasileira (DEPENS / EEAR)',
    cargo: 'Sargento Especialista da Aeronáutica (CFS)',
    banca: 'DEPENS / FAB',
    bancaId: 'fab',
    linkEdital: 'https://ingresso.eear.aer.mil.br',
    linkPaginaOficial: 'https://ingresso.eear.aer.mil.br',
    escolaridade: 'Ensino Médio Completo',
    formatoProva: 'Múltipla Escolha (A, B, C, D)',
    regrasPontuacao: {
      totalQuestoes: 96,
      pontuacaoMaxima: 96,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 48,
      temDiscursiva: false,
    },
    resumoBanca:
      'Concurso semestral da Força Aérea Brasileira com 96 questões objetivas de 4 alternativas (A–D), distribuídas igualmente em 4 disciplinas (24 questões cada): Português, Inglês, Matemática e Física. Não há prova de redação.',
    legislacaoPrincipal: [
      'Estatuto dos Militares (Lei nº 6.880/1980)',
      'Constituição Federal de 1988 (Art. 142 — Forças Armadas)',
      'Código Penal Militar (Decreto-Lei nº 1.001/1969)',
    ],
    uf: 'BR',
    regiao: 'Nacional',
    categoria: 'FORCAS_ARMADAS',
    subcategoria: 'Sargento · Aeronáutica',
    destaque: true,
    disciplinas: [
      {
        id: 'portugues',
        nome: 'Língua Portuguesa (EEAR)',
        peso: 1,
        questoesQtd: 24,
        topicos: [
          {
            id: 'eear-port-morf',
            nome: '1. Interpretação, Morfologia e Sintaxe do Período',
            subitens: [
              'Compreensão de textos literários, técnicos e jornalísticos',
              'Termos essenciais, integrantes e acessórios da oração',
              'Orações subordinadas substantivas, adjetivas e adverbiais',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'port-sintaxe-periodo-composto',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'eear-port-conc',
            nome: '2. Concordância, Regência, Crase e Pontuação',
            subitens: [
              'Concordância verbal/nominal e vozes verbais',
              'Regência, crase e colocação pronominal',
              'Ortografia, acentuação gráfica e figuras de linguagem',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'regencia-pronomes-relativos',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'matematica-militar',
        nome: 'Matemática (EEAR)',
        peso: 1,
        questoesQtd: 24,
        topicos: [
          {
            id: 'eear-mat-alg',
            nome: '1. Funções, Trigonometria, Complexos e Polinômios',
            subitens: [
              'Funções afim, quadrática, exponencial, logarítmica e modular',
              'Ciclo trigonométrico, identidades e equações trigonométricas',
              'PA/PG, matrizes, determinantes, análise combinatória e probabilidade',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-funcoes-pa-pg-log',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'eear-mat-geom',
            nome: '2. Geometria Plana, Espacial e Analítica',
            subitens: [
              'Áreas, semelhança de triângulos e polígonos inscritos',
              'Prismas, pirâmides, cilindros, cones e esferas',
              'Retas, circunferências e estatística básica',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-geometria-trigonometria',
            questoesDisciplinaId: 'matematica-militar',
          },
        ],
      },
      {
        id: 'fisica-militar',
        nome: 'Física (EEAR)',
        peso: 1,
        questoesQtd: 24,
        topicos: [
          {
            id: 'eear-fis-mec',
            nome: '1. Mecânica, Hidrostática e Termologia',
            subitens: [
              'Cinemática (MRU/MRUV/MCU), dinâmica (Newton) e energia/impulso',
              'Estática, hidrostática, calorimetria e termodinâmica',
              'Gases perfeitos e dilatação térmica',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-mecanica-dinamica-energia',
            questoesDisciplinaId: 'fisica-militar',
          },
          {
            id: 'eear-fis-ele',
            nome: '2. Eletricidade, Magnetismo, Óptica e Ondulatória',
            subitens: [
              'Leis de Ohm, circuitos elétricos, potência e associação de resistores',
              'Campo magnético, indução e óptica geométrica (lentes e espelhos)',
              'Ondas, som, efeito Doppler e MHS',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-hidrostatica-eletricidade',
            questoesDisciplinaId: 'fisica-militar',
          },
        ],
      },
      {
        id: 'direito-militar',
        nome: 'Língua Inglesa (EEAR)',
        peso: 1,
        questoesQtd: 24,
        topicos: [
          {
            id: 'eear-ing-read',
            nome: '1. Interpretação Textual & Vocabulário Técnico',
            subitens: [
              'Reading comprehension de textos aeronáuticos e cotidianos',
              'False cognates, idioms, phrasal verbs e preposições',
              'Advérbios, adjetivos (comparative/superlative) e numerais',
            ],
            teoriaModuloId: 'lingua-estrangeira-prf',
            teoriaTopicoId: 'le-ingles-instrumental-prf',
            questoesDisciplinaId: 'direito-militar',
          },
          {
            id: 'eear-ing-gram',
            nome: '2. Gramática Essencial (Verb Tenses, Passive, Conditionals)',
            subitens: [
              'Simple/Continuous/Perfect tenses e Modal Verbs',
              'Passive voice, Reported Speech e If-Clauses',
              'Question tags, pronouns e quantifiers',
            ],
            teoriaModuloId: 'lingua-estrangeira-prf',
            teoriaTopicoId: 'le-textos-tecnicos-internacionais',
            questoesDisciplinaId: 'direito-militar',
          },
        ],
      },
    ],
  },

  // 3. EsPCEx — Escola Preparatória de Cadetes do Exército (Oficial / AMAN)
  {
    id: 'espcex-cadete',
    nome: 'EsPCEx — Escola Preparatória de Cadetes do Exército',
    sigla: 'EsPCEx',
    orgao: 'Exército Brasileiro (DECEx / EsPCEx — AMAN)',
    cargo: 'Cadete / Futuro Oficial Combatente do Exército',
    banca: 'DECEx / VUNESP',
    bancaId: 'exercito',
    linkEdital: 'https://espcex.eb.mil.br',
    linkPaginaOficial: 'https://espcex.eb.mil.br',
    escolaridade: 'Ensino Médio Completo',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 100,
      pontuacaoMaxima: 100,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 50,
      temDiscursiva: true,
      pesoDiscursiva: 10,
    },
    resumoBanca:
      'Prova aplicada em 2 dias consecutivos (100 questões A–E + Redação). Dia 1: Português (20), Física (12), Química (12) e Redação. Dia 2: Matemática (20), História (12), Geografia (12) e Inglês (12). Exige nota mínima em cada disciplina.',
    legislacaoPrincipal: [
      'Estatuto dos Militares (Lei nº 6.880/1980)',
      'Regulamento Disciplinar do Exército — RDE (Decreto nº 4.346/2002)',
      'Constituição Federal de 1988 (Art. 142)',
    ],
    uf: 'BR',
    regiao: 'Nacional',
    categoria: 'FORCAS_ARMADAS',
    subcategoria: 'Oficial / Cadete · Exército',
    destaque: true,
    disciplinas: [
      {
        id: 'matematica-militar',
        nome: 'Matemática (Dia 2 · EsPCEx)',
        peso: 2,
        questoesQtd: 20,
        topicos: [
          {
            id: 'espcex-mat-1',
            nome: '1. Funções, Polinômios, Complexos e Combinatória',
            subitens: [
              'Funções afim, quadrática, modular, exponencial, logarítmica e trigonométricas',
              'Números complexos, polinômios e equações algébricas',
              'Binômio de Newton, combinatória, probabilidade e matrizes',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-combinatoria-probabilidade-matrizes',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'espcex-mat-2',
            nome: '2. Geometria Plana, Espacial e Analítica (Cônicas)',
            subitens: [
              'Geometria euclidiana plana e espacial métrica',
              'Retas, circunferência, elipse, hipérbole e parábola',
              'Sequências numéricas (PA/PG) e trigonometria avançada',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-geometria-trigonometria',
            questoesDisciplinaId: 'matematica-militar',
          },
        ],
      },
      {
        id: 'portugues',
        nome: 'Língua Portuguesa, Literatura & Redação (Dia 1)',
        peso: 2,
        questoesQtd: 20,
        topicos: [
          {
            id: 'espcex-port-1',
            nome: '1. Interpretação, Gramática Normativa e Literatura',
            subitens: [
              'Compreensão textual, coesão, coerência e semântica',
              'Análise sintática completa, concordância, regência e crase',
              'Escolas literárias brasileiras (Quinhentismo ao Modernismo)',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'espcex-red',
            nome: '2. Redação Dissertativo-Argumentativa Eliminatória',
            subitens: [
              'Tema social, geopolítico ou ético-cívico em 25 a 30 linhas',
              'Coesão argumentativa, domínio da norma culta e título adequado',
              'Critérios eliminatórios de fuga ao tema e estrutura',
            ],
            teoriaModuloId: 'redacao-oficial-discursiva',
            teoriaTopicoId: 'red-dissertacao-policial-cebraspe',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'fisica-militar',
        nome: 'Física (Dia 1 · EsPCEx)',
        peso: 1.5,
        questoesQtd: 12,
        topicos: [
          {
            id: 'espcex-fis-1',
            nome: '1. Mecânica, Gravitação, Estática e Termodinâmica',
            subitens: [
              'Cinemática vetorial, dinâmica, trabalho, energia e colisões',
              'Gravitação universal, estática de corpos rígidos e hidrostática',
              'Termometria, calorimetria e ciclos termodinâmicos',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-mecanica-dinamica-energia',
            questoesDisciplinaId: 'fisica-militar',
          },
          {
            id: 'espcex-fis-2',
            nome: '2. Eletromagnetismo, Óptica e Ondulatória',
            subitens: [
              'Eletrostática, circuitos elétricos, magnetismo e lei de Faraday',
              'Espelhos, lentes e interferência/refração luminosa',
              'MHS e acústica',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-hidrostatica-eletricidade',
            questoesDisciplinaId: 'fisica-militar',
          },
        ],
      },
      {
        id: 'quimica-militar',
        nome: 'Química (Dia 1 · EsPCEx)',
        peso: 1.5,
        questoesQtd: 12,
        topicos: [
          {
            id: 'espcex-qui-1',
            nome: '1. Química Geral, Físico-Química e Estequiometria',
            subitens: [
              'Modelos atômicos, tabela periódica e ligações químicas',
              'Estequiometria, soluções, termoquímica e cinética química',
              'Equilíbrio químico, pH/pOH e eletroquímica (pilhas/eletrólise)',
            ],
            teoriaModuloId: 'quimica-militar-bombeiros',
            teoriaTopicoId: 'qui-combustao-gases-estequiometria',
            questoesDisciplinaId: 'quimica-militar',
          },
          {
            id: 'espcex-qui-2',
            nome: '2. Química Orgânica e Radioatividade',
            subitens: [
              'Funções orgânicas, nomenclatura IUPAC e isomeria',
              'Reações orgânicas, polímeros e acidez/basicidade',
              'Decaimento radioativo e meia-vida',
            ],
            teoriaModuloId: 'quimica-militar-bombeiros',
            teoriaTopicoId: 'qui-oxirreducao-organica-incendio',
            questoesDisciplinaId: 'quimica-militar',
          },
        ],
      },
      {
        id: 'geohistoria-militar',
        nome: 'História e Geografia (Dia 2 · EsPCEx)',
        peso: 1.5,
        questoesQtd: 24,
        topicos: [
          {
            id: 'espcex-hist',
            nome: '1. História Geral e do Brasil (12 questões)',
            subitens: [
              'Antiguidade, Idade Média, Idade Moderna e Revoluções',
              'Guerras Mundiais, Guerra Fria e Mundo Contemporâneo',
              'História do Brasil: Colônia, Império e República',
            ],
            teoriaModuloId: 'historia-geo-pi-ce-brasil-militar',
            teoriaTopicoId: 'historia-brasil-militar-republica',
            questoesDisciplinaId: 'geohistoria-militar',
          },
          {
            id: 'espcex-geo',
            nome: '2. Geografia Geral, Geopolítica e Brasil (12 questões)',
            subitens: [
              'Cartografia, relevo, clima, biomas e hidrografia',
              'Geopolítica global, blocos econômicos e conflitos contemporâneos',
              'Economia, população e energia do Brasil',
            ],
            teoriaModuloId: 'etica-geopolitica-prf',
            teoriaTopicoId: 'geopolitica-brasileira-fronteiras-prf',
            questoesDisciplinaId: 'geohistoria-militar',
          },
        ],
      },
      {
        id: 'direito-militar',
        nome: 'Língua Inglesa (Dia 2 · EsPCEx)',
        peso: 1,
        questoesQtd: 12,
        topicos: [
          {
            id: 'espcex-ing-1',
            nome: '1. Interpretação de Textos Militares e Científicos',
            subitens: [
              'Leitura crítica de artigos militares, históricos e científicos',
              'Sinônimos, referências pronominais e inferências contextuais',
              'Identificação de ideia principal e tom do autor',
            ],
            teoriaModuloId: 'lingua-estrangeira-prf',
            teoriaTopicoId: 'le-ingles-instrumental-prf',
            questoesDisciplinaId: 'direito-militar',
          },
          {
            id: 'espcex-ing-2',
            nome: '2. Gramática Aplicada, Modal Verbs e Linking Words',
            subitens: [
              'Modal verbs, tempos verbais e passive voice em textos técnicos',
              'Linking words (contraste, causa, consequência e concessão)',
              'Phrasal verbs, preposições e falsos cognatos recorrentes',
            ],
            teoriaModuloId: 'lingua-estrangeira-prf',
            teoriaTopicoId: 'le-ingles-instrumental-prf',
            questoesDisciplinaId: 'direito-militar',
          },
        ],
      },
    ],
  },

  // 4. CFN — Corpo de Fuzileiros Navais (Marinha do Brasil)
  {
    id: 'cfn-fuzileiro',
    nome: 'CFN — Soldado Fuzileiro Naval (Marinha do Brasil)',
    sigla: 'CFN',
    orgao: 'Marinha do Brasil (CPESPM / Corpo de Fuzileiros Navais)',
    cargo: 'Soldado Fuzileiro Naval (SD-FN)',
    banca: 'CPESPM / Marinha',
    bancaId: 'marinha',
    linkEdital: 'https://www.marinha.mil.br/cgcfn',
    linkPaginaOficial: 'https://www.marinha.mil.br/cgcfn',
    escolaridade: 'Ensino Fundamental / Médio conforme edital anual',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 50,
      pontuacaoMaxima: 100,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 50,
      temDiscursiva: false,
    },
    resumoBanca:
      'Exame de Escolaridade direto e objetivo da Marinha do Brasil: 25 questões de Língua Portuguesa + 25 questões de Matemática (50 questões no total, sem redação), seguido de TAF rigoroso com natação e corrida.',
    legislacaoPrincipal: [
      'Estatuto dos Militares (Lei nº 6.880/1980)',
      'Constituição Federal de 1988 (Art. 142 — Forças Armadas)',
    ],
    uf: 'BR',
    regiao: 'Nacional',
    categoria: 'FORCAS_ARMADAS',
    subcategoria: 'Praça · Marinha (Fuzileiro)',
    destaque: true,
    disciplinas: [
      {
        id: 'portugues',
        nome: 'Língua Portuguesa (CFN)',
        peso: 2,
        questoesQtd: 25,
        topicos: [
          {
            id: 'cfn-port-1',
            nome: '1. Compreensão de Texto, Ortografia e Pontuação',
            subitens: [
              'Interpretação textual, compreensão global e inferências diretas',
              'Sinônimos, antônimos, polissemia e sentido denotativo/conotativo',
              'Ortografia oficial e emprego dos porquês',
              'Acentuação gráfica (regras gerais, hiatos e diferenciais)',
              'Emprego dos sinais de pontuação (vírgula, ponto e vírgula, dois-pontos)',
              'Classes de palavras e flexão nominal e verbal (plural dos compostos)',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'cfn-port-2',
            nome: '2. Sintaxe, Concordância, Regência e Crase',
            subitens: [
              'Tipos de sujeito, predicado e termos essenciais da oração',
              'Termos integrantes e acessórios (objeto direto/indireto, adjunto e aposto)',
              'Concordância verbal (sujeito composto e verbos impessoais) e nominal',
              'Regência verbal e nominal dos verbos mais cobrados em prova',
              'Emprego obrigatório, facultativo e proibido do acento grave (crase)',
              'Colocação pronominal (próclise, ênclise e mesóclise) e vozes verbais',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'crase-regras-ouro',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'matematica-militar',
        nome: 'Matemática (CFN)',
        peso: 2,
        questoesQtd: 25,
        topicos: [
          {
            id: 'cfn-mat-1',
            nome: '1. Aritmética, Frações, Porcentagem e Equações',
            subitens: [
              'Operações com números inteiros, naturais, decimais e racionais',
              'Divisibilidade, fatoração, MMC e MDC em problemas contextualizados',
              'Frações, dízimas periódicas, potenciação e radiciação',
              'Razão, proporção e regra de três simples e composta',
              'Porcentagem, acréscimos/descontos sucessivos e juros simples',
              'Equações e sistemas do 1º e 2º graus e funções afim/quadrática',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-funcoes-pa-pg-log',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'cfn-mat-2',
            nome: '2. Geometria Plana, Espacial e Trigonometria Básica',
            subitens: [
              'Ângulos, retas paralelas cortadas por transversal e polígonos',
              'Triângulos, semelhança e relações métricas no triângulo retângulo',
              'Teorema de Pitágoras e razões trigonométricas (seno, cosseno e tangente)',
              'Perímetro e áreas das principais figuras planas',
              'Volume e área de prismas, cilindros, cones e esferas',
              'Conversão de unidades de medida (comprimento, área, volume e tempo)',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-geometria-trigonometria',
            questoesDisciplinaId: 'matematica-militar',
          },
        ],
      },
    ],
  },

  // 5. PRF — Polícia Rodoviária Federal (Cebraspe Certo/Errado)
  {
    id: 'prf-policial',
    nome: 'Polícia Rodoviária Federal (PRF)',
    sigla: 'PRF',
    orgao: 'Ministério da Justiça e Segurança Pública (PRF)',
    cargo: 'Policial Rodoviário Federal',
    banca: 'CEBRASPE / CESPE',
    bancaId: 'cebraspe',
    anoReferencia: 2021,
    linkEdital: 'https://www.cebraspe.org.br/concursos/prf_21',
    linkPaginaOficial: 'https://www.gov.br/prf',
    escolaridade: 'Nível Superior em qualquer área + CNH categoria B ou superior',
    formatoProva: 'Certo / Errado com Penalidade',
    regrasPontuacao: {
      totalQuestoes: 120,
      pontuacaoMaxima: 120,
      temPenalizacaoErro: true,
      fatorPenalizacao: 1,
      notaMinimaAprovacao: 50,
      temDiscursiva: true,
      pesoDiscursiva: 20,
    },
    resumoBanca:
      'Clássico modelo CEBRASPE de 120 itens Certo/Errado (1 erro anula 1 acerto) em 3 blocos: Bloco I (Português, RLM, Informática, Física, Ética, Geopolítica, Língua Estrangeira — 55 itens), Bloco II (Legislação de Trânsito — 30 itens, peso decisivo!) e Bloco III (Direitos — 35 itens), além de Discursiva de 30 linhas.',
    legislacaoPrincipal: [
      'Código de Trânsito Brasileiro (Lei nº 9.503/1997 e atualizações)',
      'Resoluções CONTRAN (918, 973, 985/MBFT, 996)',
      'Constituição Federal de 1988 (Art. 5º e Art. 144, §2º)',
      'Código Penal, CPP e Legislação Especial de Segurança Pública',
    ],
    uf: 'BR',
    regiao: 'Nacional',
    categoria: 'PF_PRF',
    subcategoria: 'Polícia Federal / Rodoviária',
    destaque: true,
    disciplinas: [
      {
        id: 'ctb-especifica',
        nome: 'Bloco II — Legislação de Trânsito (CTB & CONTRAN)',
        peso: 3,
        questoesQtd: 30,
        topicos: [
          {
            id: 'prf-ctb-normas',
            nome: '1. SNT, Competências PRF (Art. 20), Normas e Infrações',
            subitens: [
              'Competências da PRF nas rodovias federais e integração ao SNT',
              'Infrações, penalidades, medidas administrativas e processo (Res. 918)',
              'Manual Brasileiro de Fiscalização de Trânsito — MBFT (Res. 985)',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-penalidades-medidas-adm',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'prf-ctb-crimes',
            nome: '2. Alcoolemia (165 / 165-A), Crimes de Trânsito e Sinalização',
            subitens: [
              'Crimes em espécie (Arts. 302 a 312-B CTB) e alterações recentes',
              'Recusa ao etilômetro (ADI 4.103 STF) e meios supletivos de prova',
              'Sinalização viária (Res. 973) e pesos/dimensões de veículos',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-alcool-recusa-crimes',
            questoesDisciplinaId: 'contran-mbft',
          },
        ],
      },
      {
        id: 'portugues',
        nome: 'Bloco I — Língua Portuguesa & Língua Estrangeira',
        peso: 1,
        questoesQtd: 25,
        topicos: [
          {
            id: 'prf-port',
            nome: '1. Interpretação, Reescrita e Coesão (Padrão Cebraspe)',
            subitens: [
              'Compreensão, inferência textual e tipologia discursiva',
              'Reescrita frasal com preservação semântica e correção gramatical',
              'Pontuação, crase, regência, concordância e colocação pronominal',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'prf-redacao-oficial-lingua',
            nome: '2. Redação Oficial e Língua Estrangeira Instrumental',
            subitens: [
              'Manual de Redação da Presidência da República (padrão ofício)',
              'Inglês ou Espanhol instrumental (interpretação de textos técnicos)',
              'Vocabulário de segurança viária, direitos humanos e cooperação internacional',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'crase-regras-ouro',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'fisica-militar',
        nome: 'Bloco I — Física Aplicada, RLM, Informática & Geopolítica',
        peso: 1,
        questoesQtd: 30,
        topicos: [
          {
            id: 'prf-fis',
            nome: '1. Física Aplicada a Sinistros e Cinemática Veicular',
            subitens: [
              'MRUV, distância de frenagem, atrito e curvas (força centrípeta)',
              'Conservação de energia, impulso e colisões elásticas/inelásticas',
              'Noções de ética (Decreto 1.171/94) e geopolítica de fronteiras',
            ],
            teoriaModuloId: 'fisica-prf',
            teoriaTopicoId: 'fis-cinematica-frenagem',
            questoesDisciplinaId: 'fisica-militar',
          },
          {
            id: 'prf-rlm-inf',
            nome: '2. Raciocínio Lógico, Informática e Geopolítica',
            subitens: [
              'Proposições, análise combinatória, estatística descritiva e funções',
              'Redes, segurança cibernética, computação em nuvem e Linux/Windows',
              'Fronteiras terrestres, modais de transporte e integração sul-americana',
            ],
            teoriaModuloId: 'etica-geopolitica-prf',
            teoriaTopicoId: 'geopolitica-brasileira-fronteiras-prf',
            questoesDisciplinaId: 'raciocinio-logico',
          },
        ],
      },
      {
        id: 'constitucional',
        nome: 'Bloco III — Direitos (Const., Adm., Penal, CPP, Leg. Esp. e DH)',
        peso: 1.5,
        questoesQtd: 35,
        topicos: [
          {
            id: 'prf-dir-const',
            nome: '1. Constitucional, Administrativo e Direitos Humanos',
            subitens: [
              'Art. 5º, Art. 144 (§2º PRF), Poderes e Organização Político-Administrativa',
              'Atos, Poder de Polícia, Lei 8.112/90 e Improbidade (14.230/21)',
              'Tratados de DH, uso da força e proteção de direitos fundamentais',
            ],
            teoriaModuloId: 'direito-constitucional-seguranca',
            teoriaTopicoId: 'art-144-seguranca-publica',
            questoesDisciplinaId: 'constitucional',
          },
          {
            id: 'prf-dir-penal',
            nome: '2. Penal, Processo Penal e Legislação Especial',
            subitens: [
              'Teoria do crime, crimes contra a vida, patrimônio e Adm. Pública',
              'Inquérito, prisões, cadeia de custódia e interceptação',
              'Drogas (11.343/06), Desarmamento (10.826/03), Abuso (13.869/19) e Hediondos',
            ],
            teoriaModuloId: 'direito-penal-completo',
            teoriaTopicoId: 'teoria-do-crime-tripartite',
            questoesDisciplinaId: 'dir-penal',
          },
        ],
      },
    ],
  },
];

function gerarEditaisEstaduais(): Concurso[] {
  const lista: Concurso[] = [];

  for (const estado of ESTADOS_BRASIL_META) {
    const dipReg = diplomaRegionalPorRegiao(estado.regiao);

    // 1. PM Soldado (pula apenas os 4 que já existem como editais detalhados)
    if (!estado.pmExistenteId) {
      const id = `pm${estado.ufLower}-soldado` as ConcursoId;
      const totalQ = 60;
      lista.push({
        id,
        nome: `Polícia Militar de ${estado.nome} (${estado.siglaPM})`,
        sigla: estado.siglaPM,
        orgao: `Polícia Militar de ${estado.nome} (${estado.siglaPM})`,
        cargo: `Soldado PM (${estado.uf})`,
        banca: estado.bancaPM.nome,
        bancaId: estado.bancaPM.id,
        linkEdital: estado.linkPM,
        linkPaginaOficial: estado.linkPM,
        escolaridade: estado.escolaridadePM,
        formatoProva: estado.formatoPM,
        regrasPontuacao: {
          totalQuestoes: totalQ,
          pontuacaoMaxima: totalQ,
          temPenalizacaoErro: estado.formatoPM === 'Certo / Errado com Penalidade',
          fatorPenalizacao: estado.formatoPM === 'Certo / Errado com Penalidade' ? 1 : 0,
          notaMinimaAprovacao: 30,
          temDiscursiva: true,
          pesoDiscursiva: 10,
        },
        resumoBanca: `Referência ${estado.bancaPM.nome} para ${estado.siglaPM} (${estado.nome}). Combina núcleo comum de Português, RLM, Constitucional, Administrativo, Penal e CPP com Direito Militar (CPM/CPPM) e legislação estadual de ${estado.uf}.`,
        legislacaoPrincipal: [
          'Constituição Federal de 1988 (Arts. 5º, 42 e 144 §5º)',
          'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023)',
          'Código Penal Militar (Decreto-Lei nº 1.001/1969)',
          'Código de Processo Penal Militar (Decreto-Lei nº 1.002/1969)',
          estado.estatutoPM,
        ],
        disciplinas: disciplinasPM(estado, `pm-${estado.ufLower}`),
        uf: estado.uf,
        regiao: estado.regiao,
        categoria: 'PM',
        subcategoria: 'Praça · Soldado PM',
        destaque: estado.destaque,
      });
    }

    // 2. CBM Soldado (pula apenas CBMMA que já existe)
    if (!estado.cbmExistenteId) {
      const id = `cbm${estado.ufLower}-soldado` as ConcursoId;
      const totalQ = 60;
      lista.push({
        id,
        nome: `Corpo de Bombeiros Militar de ${estado.nome} (${estado.siglaCBM})`,
        sigla: estado.siglaCBM,
        orgao: `Corpo de Bombeiros Militar de ${estado.nome} (${estado.siglaCBM})`,
        cargo: `Soldado BM (${estado.uf})`,
        banca: estado.bancaCBM.nome,
        bancaId: estado.bancaCBM.id,
        linkEdital: estado.linkCBM,
        linkPaginaOficial: estado.linkCBM,
        escolaridade: estado.escolaridadePM,
        formatoProva: estado.formatoPM,
        regrasPontuacao: {
          totalQuestoes: totalQ,
          pontuacaoMaxima: totalQ,
          temPenalizacaoErro: estado.formatoPM === 'Certo / Errado com Penalidade',
          fatorPenalizacao: estado.formatoPM === 'Certo / Errado com Penalidade' ? 1 : 0,
          notaMinimaAprovacao: 30,
          temDiscursiva: true,
          pesoDiscursiva: 10,
        },
        resumoBanca: `Referência ${estado.bancaCBM.nome} para ${estado.siglaCBM} (${estado.nome}). Ênfase em APH, Combate a Incêndio, Defesa Civil, Física, Química, Matemática e legislação militar de ${estado.uf}.`,
        legislacaoPrincipal: [
          'Constituição Federal de 1988 (Arts. 42 e 144 §5º)',
          'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023)',
          'Política Nacional de Defesa Civil (Lei nº 12.608/2012)',
          estado.estatutoCBM,
        ],
        disciplinas: disciplinasCBM(estado, `cbm-${estado.ufLower}`),
        uf: estado.uf,
        regiao: estado.regiao,
        categoria: 'CBM',
        subcategoria: 'Praça · Soldado Bombeiro',
        destaque: estado.destaque,
      });
    }

    // 3. CFO-PM Estadual (pula apenas CFO-PMMA que já existe)
    if (!estado.cfoPmExistenteId) {
      const id = `cfo-pm${estado.ufLower}` as ConcursoId;
      const totalQ = 80;
      lista.push({
        id,
        nome: `CFO ${estado.siglaPM} — Oficiais da Polícia Militar de ${estado.nome}`,
        sigla: `CFO-${estado.siglaPM}`,
        orgao: `Polícia Militar de ${estado.nome} — Academia de Oficiais`,
        cargo: `Cadete / Oficial PM (${estado.uf})`,
        banca: estado.bancaCFO.nome,
        bancaId: estado.bancaCFO.id,
        linkEdital: estado.linkPM,
        linkPaginaOficial: estado.linkPM,
        escolaridade: 'Ensino Médio ou Superior conforme lei estadual (ref. Lei 14.751/23)',
        formatoProva: estado.formatoPM,
        regrasPontuacao: {
          totalQuestoes: totalQ,
          pontuacaoMaxima: totalQ,
          temPenalizacaoErro: estado.formatoPM === 'Certo / Errado com Penalidade',
          fatorPenalizacao: estado.formatoPM === 'Certo / Errado com Penalidade' ? 1 : 0,
          notaMinimaAprovacao: 40,
          temDiscursiva: true,
          pesoDiscursiva: 20,
        },
        resumoBanca: `Trilha de Oficialato (${estado.siglaPM}) referência ${estado.bancaCFO.nome}: inclui núcleo jurídico aprofundado, Direito Militar, Matemática de nível oficial, História/Geografia e redação eliminatória.`,
        legislacaoPrincipal: [
          'Constituição Federal de 1988 (Arts. 42, 125 §4º e 144)',
          'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023)',
          'Código Penal Militar e CPPM',
          estado.estatutoPM,
        ],
        disciplinas: disciplinasCFO(estado, `cfo-pm-${estado.ufLower}`, 'PM'),
        uf: estado.uf,
        regiao: estado.regiao,
        categoria: 'CFO',
        subcategoria: 'Oficial · CFO PM',
        destaque: estado.destaque,
      });
    }

    // 4. CFO-CBM Estadual (todos os 27 estados + DF)
    {
      const id = `cfo-cbm${estado.ufLower}` as ConcursoId;
      const totalQ = 70;
      lista.push({
        id,
        nome: `CFO ${estado.siglaCBM} — Oficiais Bombeiro Militar de ${estado.nome}`,
        sigla: `CFO-${estado.siglaCBM}`,
        orgao: `Corpo de Bombeiros Militar de ${estado.nome} — Academia de Oficiais`,
        cargo: `Cadete / Oficial BM (${estado.uf})`,
        banca: estado.bancaCFO.nome,
        bancaId: estado.bancaCFO.id,
        linkEdital: estado.linkCBM,
        linkPaginaOficial: estado.linkCBM,
        escolaridade: 'Ensino Médio ou Superior conforme lei estadual (ref. Lei 14.751/23)',
        formatoProva: estado.formatoPM,
        regrasPontuacao: {
          totalQuestoes: totalQ,
          pontuacaoMaxima: totalQ,
          temPenalizacaoErro: estado.formatoPM === 'Certo / Errado com Penalidade',
          fatorPenalizacao: estado.formatoPM === 'Certo / Errado com Penalidade' ? 1 : 0,
          notaMinimaAprovacao: 35,
          temDiscursiva: true,
          pesoDiscursiva: 20,
        },
        resumoBanca: `Trilha de Oficial Bombeiro (${estado.siglaCBM}) referência ${estado.bancaCFO.nome}: foco em Física, Química, Matemática, APH/Combate a Incêndio, Defesa Civil, legislação estadual (${dipReg}) e redação.`,
        legislacaoPrincipal: [
          'Constituição Federal de 1988 (Arts. 42 e 144 §5º)',
          'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023)',
          'Política Nacional de Defesa Civil (Lei nº 12.608/2012)',
          estado.estatutoCBM,
        ],
        disciplinas: disciplinasCFO(estado, `cfo-cbm-${estado.ufLower}`, 'CBM'),
        uf: estado.uf,
        regiao: estado.regiao,
        categoria: 'CFO',
        subcategoria: 'Oficial · CFO Bombeiro',
      });
    }

    // 5. Polícia Penal Estadual (todos os 27 estados + DF)
    {
      const id = `pp-${estado.ufLower}` as ConcursoId;
      const totalQ = 60;
      lista.push({
        id,
        nome: `Polícia Penal de ${estado.nome} (${estado.siglaPP})`,
        sigla: `PP-${estado.uf}`,
        orgao: estado.orgaoPP,
        cargo: `Policial Penal Estadual (${estado.uf})`,
        banca: estado.bancaPP.nome,
        bancaId: estado.bancaPP.id,
        linkEdital: estado.linkPM,
        linkPaginaOficial: estado.linkPM,
        escolaridade: 'Nível Médio ou Superior conforme lei estadual',
        formatoProva: estado.formatoPP,
        regrasPontuacao: {
          totalQuestoes: totalQ,
          pontuacaoMaxima: totalQ,
          temPenalizacaoErro: estado.formatoPP === 'Certo / Errado com Penalidade',
          fatorPenalizacao: estado.formatoPP === 'Certo / Errado com Penalidade' ? 1 : 0,
          notaMinimaAprovacao: 30,
          temDiscursiva: true,
          pesoDiscursiva: 10,
        },
        resumoBanca: `Referência ${estado.bancaPP.nome} para Polícia Penal de ${estado.nome} (${estado.siglaPP}). Foco em Lei de Execução Penal (LEP), Regras de Mandela/Bangkok, EC nº 104/2019, Direitos Humanos e Direito Penal.`,
        legislacaoPrincipal: [
          'Emenda Constitucional nº 104/2019 (Polícias Penais — Art. 144 §5º-A)',
          'Lei de Execução Penal (Lei nº 7.210/1984 e Pacote Anticrime)',
          'Regras de Mandela e Regras de Bangkok (ONU)',
          estado.estatutoPP,
        ],
        disciplinas: disciplinasPP(estado, `pp-${estado.ufLower}`),
        uf: estado.uf,
        regiao: estado.regiao,
        categoria: 'POLICIA_PENAL',
        subcategoria: 'Polícia Penal Estadual',
        destaque: estado.destaque,
      });
    }
  }

  return lista;
}

export const EDITAIS_NACIONAIS_DATA: Concurso[] = [
  ...EDITAIS_FORCAS_NACIONAIS,
  ...gerarEditaisEstaduais(),
];

const METADADOS_LEGADOS: Record<
  string,
  { uf: UFBrasil | 'BR'; regiao: RegiaoBrasil; categoria: CategoriaCarreira; subcategoria: string; destaque?: boolean }
> = {
  'pmma-soldado': { uf: 'MA', regiao: 'Nordeste', categoria: 'PM', subcategoria: 'Praça · Soldado PM', destaque: true },
  'cfo-pmma': { uf: 'MA', regiao: 'Nordeste', categoria: 'CFO', subcategoria: 'Oficial · CFO PM', destaque: true },
  'cbmma-soldado': { uf: 'MA', regiao: 'Nordeste', categoria: 'CBM', subcategoria: 'Praça · Soldado Bombeiro', destaque: true },
  'pmto-soldado': { uf: 'TO', regiao: 'Norte', categoria: 'PM', subcategoria: 'Praça · Soldado PM', destaque: true },
  'pmpi-soldado': { uf: 'PI', regiao: 'Nordeste', categoria: 'PM', subcategoria: 'Praça · Soldado PM', destaque: true },
  'pmce-soldado': { uf: 'CE', regiao: 'Nordeste', categoria: 'PM', subcategoria: 'Praça · Soldado PM', destaque: true },
  'pf-agente': { uf: 'BR', regiao: 'Nacional', categoria: 'PF_PRF', subcategoria: 'Polícia Federal', destaque: true },
  'policia-penal': { uf: 'BR', regiao: 'Nacional', categoria: 'POLICIA_PENAL', subcategoria: 'Federal / SENAPPEN', destaque: true },
  'pcma-investigador': { uf: 'MA', regiao: 'Nordeste', categoria: 'OUTRAS', subcategoria: 'Polícia Civil' },
  'pcto-investigador': { uf: 'TO', regiao: 'Norte', categoria: 'OUTRAS', subcategoria: 'Polícia Civil' },
  'gmi-imperatriz': { uf: 'MA', regiao: 'Nordeste', categoria: 'OUTRAS', subcategoria: 'Guarda Municipal' },
  'transito-imperatriz': { uf: 'MA', regiao: 'Nordeste', categoria: 'OUTRAS', subcategoria: 'Trânsito Municipal' },
  'transito-nacional': { uf: 'BR', regiao: 'Nacional', categoria: 'OUTRAS', subcategoria: 'Trânsito Nacional' },
  'detran-sutran': { uf: 'MA', regiao: 'Nordeste', categoria: 'OUTRAS', subcategoria: 'DETRAN / SUTRAN' },
  'tec-enfermagem-imperatriz': { uf: 'MA', regiao: 'Nordeste', categoria: 'OUTRAS', subcategoria: 'Saúde Municipal' },
};

export function enriquecerConcursoMetadados(concurso: Concurso): Concurso {
  if (concurso.uf && concurso.regiao && concurso.categoria) return concurso;
  const meta = METADADOS_LEGADOS[concurso.id];
  if (!meta) return concurso;
  return {
    ...concurso,
    uf: meta.uf,
    regiao: meta.regiao,
    categoria: meta.categoria,
    subcategoria: meta.subcategoria,
    destaque: meta.destaque ?? concurso.destaque,
  };
}
