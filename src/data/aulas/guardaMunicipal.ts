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
    'III - Patrulhamento preventivo comunitário',
    'IV - Compromisso com a evolução social da comunidade',
    'V - Uso progressivo e comedido da força',
  ],
  competenciasGeraisEEspecificas: [
    {
      tipo: 'GERAL',
      descricao: 'Proteção de bens, serviços, logradouros públicos municipais e instalações do Município.',
      artigo: 'Art. 4º da Lei 13.022/14 c/c Art. 144, § 8º CF',
    },
    {
      tipo: 'ESPECÍFICA',
      descricao: 'Zelar pelos bens, equipamentos e prédios públicos do Município, prevenindo vandalismo.',
      artigo: 'Art. 5º, I',
    },
    {
      tipo: 'ESPECÍFICA',
      descricao: 'Atuar preventiva e permanentemente no território do Município, para a proteção sistêmica da população que utiliza os bens e serviços municipais.',
      artigo: 'Art. 5º, III',
    },
    {
      tipo: 'ESPECÍFICA',
      descricao: 'Exercer as competências de trânsito que lhes forem conferidas, nas vias e logradouros municipais, nos termos da Lei nº 9.503/97 (CTB).',
      artigo: 'Art. 5º, VI (Confirmado pelo STF no Tema 472)',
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
      detalhes: 'As guardas municipais são instituições de caráter estritamente civil, uniformizadas e armadas, sob chefia direta do Prefeito. É proibida a utilização de denominação militar para postos e graduações.',
    },
    {
      regra: 'Porte de Arma de Fogo',
      detalhes: 'O STF (ADI 5.948 e ADI 5.538) derrubou as restrições populacionais do Estatuto do Desarmamento: todos os integrantes das guardas municipais têm direito ao porte de arma de fogo em serviço e fora dele, preenchidos os requisitos técnicos da Polícia Federal.',
    },
    {
      regra: 'Controle Interno e Externo',
      detalhes: 'Controle interno por Corregedoria (obrigatória em cidades com mais de 50 mil habitantes ou onde haja porte de arma) e Ouvidoria independente para receber elogios e denúncias da comunidade.',
    },
  ],
  armadilhasBanca: [
    'A banca afirma que as Guardas Municipais possuem estrutura militar e podem adotar patentes como Capitão ou Sargento. PROIBIDO pelo art. 19 da Lei 13.022/14.',
    'Dizer que a Guarda Municipal não pode prender ninguém. QUALQUER pessoa do povo e forças policiais/guardas podem prender quem esteja em flagrante delito (art. 301 CPP).',
    'Afirmar que a Guarda Municipal só tem porte de arma em horário de serviço. O STF julgou inconstitucional essa limitação territorial/populacional.',
    'Confundir competência de trânsito: a Guarda Municipal PODE fiscalizar e multar no trânsito conforme convênio municipal e Tema 472 STF.',
  ],
};
