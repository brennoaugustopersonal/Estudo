export interface AulaGuardaMunicipal {
  id: string;
  disciplinaId: string;
  titulo: string;
  subtitulo: string;
  leiReferencia: string;
  principiosMinimos: string[];
  competenciasGeraisEEspecificas: {
    tipo: 'GERAL' | 'ESPECÍFICA';
    descricao: string;
    artigo: string;
  }[];
  porteArmaERegras: {
    regra: string;
    detalhes: string;
  }[];
  armadilhasBanca: string[];
}

export const AULA_GUARDA_MUNICIPAL: AulaGuardaMunicipal = {
  id: 'aula-guarda-municipal-13022',
  disciplinaId: 'guarda-13022',
  titulo: 'Estatuto Geral das Guardas Municipais (Lei nº 13.022/2014)',
  subtitulo: 'Regime Jurídico, Princípios de Atuação Preventiva, Competências e Controle Interno/Externo',
  leiReferencia: 'Lei Federal nº 13.022, de 8 de agosto de 2014 c/c Art. 144, § 8º da CF/88',
  principiosMinimos: [
    'I - Proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas',
    'II - Preservação da vida, redução do sofrimento e diminuição das perdas',
    'III - Patrulhamento preventivo',
    'IV - Compromisso com a evolução social da comunidade',
    'V - Uso progressivo da força',
  ],
  competenciasGeraisEEspecificas: [
    {
      tipo: 'GERAL',
      descricao: 'Proteção de bens, serviços, logradouros públicos municipais e instalações do Município.',
      artigo: 'Art. 4º da Lei 13.022/14 c/c Art. 144, § 8º CF',
    },
    {
      tipo: 'ESPECÍFICA',
      descricao: 'Zelar pelos bens, equipamentos e prédios públicos do Município.',
      artigo: 'Art. 5º, I',
    },
    {
      tipo: 'ESPECÍFICA',
      descricao: 'Atuar preventiva e permanentemente no território do Município, para a proteção sistêmica da população que utiliza os bens, serviços e instalações municipais.',
      artigo: 'Art. 5º, III',
    },
    {
      tipo: 'ESPECÍFICA',
      descricao: 'Exercer as competências de trânsito que lhes forem conferidas, nas vias e logradouros municipais, nos termos do CTB, ou de forma concorrente, mediante convênio com órgão de trânsito estadual ou municipal.',
      artigo: 'Art. 5º, VI (STF, Tema 472: a guarda pode aplicar multa de trânsito)',
    },
    {
      tipo: 'ESPECÍFICA',
      descricao: 'Encaminhar ao delegado de polícia, diante de flagrante delito, o autor da infração, preservando o local do crime, quando possível e sempre que necessário.',
      artigo: 'Art. 5º, XIV c/c Art. 301 do CPP',
    },
  ],
  porteArmaERegras: [
    {
      regra: 'Natureza Civil e Desmilitarização',
      detalhes: 'As guardas municipais são instituições de caráter civil, uniformizadas e armadas conforme previsto em lei (art. 2º), subordinadas ao chefe do Poder Executivo municipal. Não podem usar denominação idêntica à das forças militares em postos, graduações, títulos, uniformes, distintivos e condecorações (art. 19), nem seguir regulamento disciplinar militar (art. 14).',
    },
    {
      regra: 'Porte de Arma de Fogo',
      detalhes: 'O STF (ADC 38, ADI 5.538 e ADI 5.948) derrubou o corte por número de habitantes do Estatuto do Desarmamento. O porte vale em serviço e fora dele, mas depende de formação em estabelecimento de ensino de atividade policial e de mecanismos de fiscalização e controle interno (Lei 10.826/2003, art. 6º, § 3º).',
    },
    {
      regra: 'Controle Interno e Externo',
      detalhes: 'Controle interno por corregedoria, nas guardas com efetivo superior a 50 servidores e em todas as que usam arma de fogo. Controle externo por ouvidoria independente, qualquer que seja o número de servidores (art. 13).',
    },
  ],
  armadilhasBanca: [
    'A banca pode afirmar que as Guardas Municipais possuem estrutura militar e podem usar postos como Capitão ou Sargento. PROIBIDO pelo art. 19 da Lei 13.022/14.',
    'Dizer que a Guarda Municipal não pode prender ninguém. Qualquer do povo pode prender quem esteja em flagrante (art. 301 do CPP), e a guarda deve encaminhar o autor ao delegado (art. 5º, XIV).',
    'Trocar o critério da corregedoria: são mais de 50 SERVIDORES da guarda, e não 50 mil habitantes.',
    'Afirmar que a Guarda Municipal só tem porte de arma em horário de serviço. O STF derrubou o limite por população, que restringia o porte ao serviço nas cidades menores.',
    'Confundir competência de trânsito: a Guarda Municipal PODE fiscalizar e multar no trânsito quando essa competência lhe for conferida (art. 5º, VI, e Tema 472 do STF).',
  ],
};
