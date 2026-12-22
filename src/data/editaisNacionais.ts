import type {
  CategoriaCarreira,
  Concurso,
  ConcursoId,
  DisciplinaEdital,
  RegiaoBrasil,
  UFBrasil,
} from '../types';
import { ESTADOS_BRASIL_META, EstadoBrasilMeta } from './brasilEstados';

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

const EDITAIS_NACIONAIS_CIVIS: Concurso[] = [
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

function gerarEditaisPoliciaPenal(): Concurso[] {
  const lista: Concurso[] = [];

  for (const estado of ESTADOS_BRASIL_META) {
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
        linkEdital: `https://www.${estado.ufLower}.gov.br`,
        linkPaginaOficial: `https://www.${estado.ufLower}.gov.br`,
        modeloReferencia: `Não localizamos edital desta carreira. As matérias, os números e a banca (${estado.bancaPP.nome}) são um modelo do app, montado com o que a Polícia Penal costuma cobrar em outros estados.`,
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
        resumoBanca: `O peso maior costuma ficar em Lei de Execução Penal (LEP), Regras de Mandela/Bangkok, EC nº 104/2019, Direitos Humanos e Direito Penal.`,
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
  ...EDITAIS_NACIONAIS_CIVIS,
  ...gerarEditaisPoliciaPenal(),
];

const METADADOS_LEGADOS: Record<
  string,
  { uf: UFBrasil | 'BR'; regiao: RegiaoBrasil; categoria: CategoriaCarreira; subcategoria: string; destaque?: boolean }
> = {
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
