import { TEORIA_EXPANSAO_PARTE_1 } from './teoriaExpansaoParte1';
import { TEORIA_EXPANSAO_PARTE_2 } from './teoriaExpansaoParte2';
import { TEORIA_EXPANSAO_CARREIRAS_1 } from './teoriaExpansaoCarreiras1';
import { TEORIA_NOVOS_MODULOS_CARREIRAS } from './teoriaExpansaoCarreiras2';
import { TEORIA_EXPANSAO_PROFUNDA_1 } from './teoriaExpansaoProfunda1';
import { TEORIA_EXPANSAO_PROFUNDA_2 } from './teoriaExpansaoProfunda2';
import { TEORIA_EXPANSAO_PROFUNDA_3 } from './teoriaExpansaoProfunda3';
import { TEORIA_EXPANSAO_PF_PRF } from './teoriaExpansaoPFPRF';
import { TEORIA_MODULOS_TOCANTINS } from './teoriaTocantins';
import { TEORIA_NOVOS_MODULOS_COMPLETOS } from './teoriaNovosModulosCompletos';
import { TEORIA_MILITARES_CIENCIAS } from './teoriaMilitaresCiencias';
import { TEORIA_MILITARES_DIREITO_OPER } from './teoriaMilitaresDireitoOper';
import { TEORIA_ENFERMAGEM_SUTRAN } from './teoriaEnfermagemSutran';
import { TEORIA_AULAS_TEMAS, TEORIA_MODULOS_TEMAS } from './teoriaTemas';

export interface SecaoDoutrinaria {
  titulo: string;
  conteudo: string;
  pontosChave?: string[];
}

export interface ExemploAplicadoBanca {
  titulo: string;
  cenario: string;
  analisePassoAPasso: string[];
  conclusaoBanca: string;
}

export interface MiniQuestaoFixacao {
  pergunta: string;
  opcoes: string[];
  corretaIndex: number;
  explicacao: string;
}

export interface TopicoTeoriaItem {
  id: string;
  titulo: string;
  subtitulo: string;
  artigosOuFundamentos: string[];
  resumoDoutrinario: string;
  tabelaComparativa?: {
    titulo: string;
    colunas: string[];
    linhas: string[][];
  };
  mnemonicos?: {
    sigla: string;
    significado: string;
    aplicacao: string;
  }[];
  dicasProva?: string[];
  pegadinhasComparadas?: {
    certo: string;
    pegadinha: string;
  }[];
  armadilhaBanca: string;
  questoesRelacionadasIds: string[];
  secoesDoutrina?: SecaoDoutrinaria[];
  exemploAplicado?: ExemploAplicadoBanca;
  jurisprudenciaVinculada?: string[];
  miniQuizFixacao?: MiniQuestaoFixacao[];
  questoesDisciplinaId?: string;
  leiSecaDiplomaId?: string;
  leiSecaBusca?: string;
}

export interface ModuloDisciplinaTeoria {
  id: string;
  nome: string;
  sigla: string;
  concursosAlvo: string[];
  descricao: string;
  topicos: TopicoTeoriaItem[];
}

const TEORIA_BASE_DATA: ModuloDisciplinaTeoria[] = [
  // 1. HISTÓRIA E GEOGRAFIA DE IMPERATRIZ E DO MARANHÃO
  {
    id: 'historia-geo-imperatriz-ma',
    nome: 'História & Geografia de Imperatriz e Maranhão',
    sigla: 'HIST/GEO',
    concursosAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    descricao: 'Formação histórica de Imperatriz, fundação por Frei Manoel Procópio, ciclo da madeira, Balaiada, hidrografia e bacia do Tocantins.',
    topicos: [
      {
        id: 'fundacao-imperatriz',
        titulo: 'Fundação e Origens de Imperatriz',
        subtitulo: 'A Expedição de 1852, Frei Manoel Procópio e a Colônia Militar de Santa Teresa',
        artigosOuFundamentos: [
          'Fundação oficial: 16 de julho de 1852',
          'Fundador: Frei Manoel Procópio do Coração de Maria (capelão da expedição)',
          'Primeira denominação: Povoação de Santa Teresa do Tocantins',
          'Elevação a Cidade: Lei Estadual nº 1.179 de 22 de abril de 1924',
        ],
        resumoDoutrinario:
          'Imperatriz surgiu a partir de uma expedição militar e religiosa liderada por Frei Manoel Procópio do Coração de Maria, que partiu da cidade de Belém do Pará pelo Rio Tocantins em direção ao sul do Maranhão. O objetivo era catequizar as populações indígenas, estabelecer um ponto de apoio militar na fronteira fluvial e conectar o litoral às áreas do sertão. A primeira povoação recebeu o nome de "Povoação de Santa Teresa do Tocantins" em homenagem à Imperatriz Teresa Cristina Maria de Bourbon, esposa de Dom Pedro II. Posteriormente, foi renomeada para Imperatriz.',
        tabelaComparativa: {
          titulo: 'Evolução Político-Administrativa de Imperatriz',
          colunas: ['Ano', 'Marco Histórico', 'Significado / Efeito'],
          linhas: [
            ['1852', 'Fundação Fluvial', 'Instalação do povoado na margem direita do Rio Tocantins por Frei Manoel Procópio.'],
            ['1856', 'Freguesia / Distrito', 'Criação da Freguesia de Santa Teresa de Imperatriz pela Província do Maranhão.'],
            ['1882', 'Vila Autônoma', 'Desmembramento de Carolina e elevação à condição de Vila de Imperatriz.'],
            ['1924', 'Elevação a Cidade', 'Lei Estadual nº 1.179 concede foro de cidade a Imperatriz.'],
            ['1958-60', 'Abertura da BR-010', 'Construção da Rodovia Belém-Brasília rompe o isolamento fluvial e deflagra o boom migratório.'],
          ],
        },
        mnemonicos: [
          {
            sigla: '16-07-1852 (SANTA TERESA)',
            significado: 'Dia da Fundação de Imperatriz por Frei Manoel Procópio',
            aplicacao: 'A FSADU cobra com frequência a data exata e o nome do capelão fundador.',
          },
        ],
        armadilhaBanca:
          'A banca costuma afirmar que Imperatriz nasceu em decorrência da ferrovia de Carajás. ERRADO! A ferrovia é da década de 1980; Imperatriz foi fundada no século XIX (1852) via navegação fluvial pelo Rio Tocantins.',
        questoesRelacionadasIds: ['fsadu-gmi-historia-01'],
      },
      {
        id: 'geografia-imperatriz-tocantins',
        titulo: 'Geografia, Bacia do Rio Tocantins e Economia Regional',
        subtitulo: 'Hidrografia, Biomas de Transição, BR-010 e Papel de Capital da Região Tocantina',
        artigosOuFundamentos: [
          'Localização: Região Oeste do Maranhão (Mesorregião do Oeste Maranhense)',
          'Hidrografia: Bacia Hidrográfica do Rio Tocantins (margem direita)',
          'Clima: Tropical semiúmido (com período seco e chuvoso bem definidos)',
          'Relevo e Vegetação: Planície fluvial e chapadas; transição de Cerrado e Floresta Amazônica',
        ],
        resumoDoutrinario:
          'Imperatriz é o segundo município mais populoso e o segundo maior polo econômico do Maranhão. É banhada pelo Rio Tocantins, que delimita a divisa natural com o estado do Tocantins. A economia do município viveu ciclos marcantes: o ciclo inicial da borracha e castanha, o ciclo da madeira nas décadas de 1960 e 1970 impulsionado pela rodovia Belém-Brasília (BR-010), o ciclo agropecuário e, modernamente, consolida-se como polo de serviços, comércio atacadista, polo universitário e indústria de celulose (Suzano).',
        armadilhaBanca:
          'Atenção: A FSADU frequentemente troca o rio principal da cidade, afirmando ser o Rio Itapecuru ou Rio Parnaíba. Imperatriz é banhada pelo RIO TOCANTINS!',
        questoesRelacionadasIds: ['fsadu-gmi-geografia-01'],
      },
      {
        id: 'balaiada-maranhao',
        titulo: 'A Balaiada (1838–1841) no Maranhão',
        subtitulo: 'A Maior Revolta Popular do Maranhão Regencial e a Pacificação de Caxias',
        artigosOuFundamentos: [
          'Período: 1838 a 1841 (Período Regencial brasileiro)',
          'Líderes populares: Manuel dos Anjos Ferreira ("o Balaio"), Raimundo Gomes ("o Cara Preta") e Cosme Bento das Chagas (líder quilombola)',
          'Conflito partidário: Cabanos (conservadores) vs Bem-te-vis (liberais)',
          'Comandante imperial: Coronel Luís Alves de Lima e Silva (futuro Duque de Caxias)',
        ],
        resumoDoutrinario:
          'A Balaiada foi um levante de caráter popular ocorrido na Província do Maranhão que eclodiu devido à insatisfação de vaqueiros, artesãos, sertanejos e pessoas escravizadas contra a opressão dos grandes fazendeiros e governantes. A revolta iniciou-se em Vila da Manga com a invasão da cadeia por Raimundo Gomes para libertar seu irmão e amigos, alastrando-se com Manuel dos Anjos (fabricante de balaios que jurou vingança pela violência sofrida por suas filhas). Mais de 3.000 negros aquilombados liderados por Cosme Bento uniram-se à luta. O governo imperial enviou Luís Alves de Lima e Silva, que derrotou os rebeldes e recebeu o título de Barão de Caxias.',
        armadilhaBanca:
          'Afirmar que a Balaiada foi um movimento elitista da aristocracia do algodão. FALSO! Foi uma revolta essencialmente popular de sertanejos, negros escravizados e trabalhadores livres marginalizados.',
        questoesRelacionadasIds: ['cebraspe-pcma-balaiada-01'],
      },
    ],
  },

  // 2. RACIOCÍNIO LÓGICO MATEMÁTICO (RLM)
  {
    id: 'raciocinio-logico-matematico',
    nome: 'Raciocínio Lógico Matemático (RLM)',
    sigla: 'RLM',
    concursosAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    descricao: 'Proposições lógicas, conectivos, tabelas-verdade, negações das compostas (Leis de De Morgan) e equivalências lógicas da FSADU.',
    topicos: [
      {
        id: 'conectivos-tabelas-verdade',
        titulo: 'Proposições e Tabela-Verdade dos Conectivos Lógicos',
        subtitulo: 'Conjunção, Disjunção Inclusiva, Condicional e Bicondicional',
        artigosOuFundamentos: [
          'Proposição: Sentença declarativa que admite exclusivamente V ou F (Princípio do Terceiro Excluído e da Não-Contradição)',
          'Frases interrogativas, exclamativas e imperativas NÃO são proposições lógicas',
        ],
        resumoDoutrinario:
          'O estudo de RLM para a banca FSADU baseia-se na identificação precisa das condições de verdade de cada conectivo lógico fundamental.',
        tabelaComparativa: {
          titulo: 'Regra de Ouro dos Conectivos Lógicos',
          colunas: ['Conectivo', 'Símbolo', 'Nome', 'Regra de Ouro (Macete de Prova)'],
          linhas: [
            ['e', '^', 'Conjunção', 'Só é VERDADE quando TODAS forem verdades (V ^ V = V). Basta um falso para ser falso.'],
            ['ou', 'v', 'Disjunção Inclusiva', 'Só é FALSO se TODAS forem falsas (F v F = F). Basta um verdadeiro para ser verdadeiro.'],
            ['se... então', '->', 'Condicional', 'Só é FALSO no caso "VERA FISCHER": V -> F = FALSO. Nos demais casos, é sempre verdadeiro.'],
            ['ou... ou', 'v_', 'Disjunção Exclusiva', 'Só é VERDADE se os valores forem DIFERENTES (V e F ou F e V).'],
            ['se e somente se', '<->', 'Bicondicional', 'Só é VERDADE quando os valores forem IGUAIS (V <-> V = V e F <-> F = V).'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'VERA FISCHER (V -> F = F)',
            significado: 'Condicional Se... Então só dá Falso na ordem V com F',
            aplicacao: 'A FSADU coloca dezenas de questões explorando a condicional.',
          },
        ],
        armadilhaBanca:
          'Classificar perguntas ou ordens como proposição lógica. Frases como "Faça a ronda no centro!" ou "Quem está dirigindo?" NÃO possuem valor lógico.',
        questoesRelacionadasIds: ['fsadu-rlm-proposicoes-01'],
      },
      {
        id: 'negacao-equivalencia-de-morgan',
        titulo: 'Negação de Proposições Compostas e Equivalências Lógicas',
        subtitulo: 'Negação da Conjunção, Disjunção e da Condicional (Regra do MANÉ)',
        artigosOuFundamentos: [
          'Negação de P ^ Q: ~P v ~Q (Nega a primeira, troca o E por OU, nega a segunda)',
          'Negação de P v Q: ~P ^ ~Q (Nega a primeira, troca o OU por E, nega a segunda)',
          'Negação de P -> Q: P ^ ~Q (Regra do MANÉ: Mantém a primeira E Nega a segunda)',
          'Equivalência da Condicional: P -> Q <-> ~Q -> ~P (Contrapositiva)',
        ],
        resumoDoutrinario:
          'As questões mais recorrentes de RLM cobram a negação da condicional "Se... então". O candidato deve aplicar a técnica do "MANÉ": Mantém a primeira proposição na íntegra, substitui o "Se... então" pela conjunção "E", e Nega a segunda proposição.',
        mnemonicos: [
          {
            sigla: 'MA-NÉ (Mantém E Nega)',
            significado: 'Negação de P -> Q vira: Mantém P E Nega Q (P ^ ~Q)',
            aplicacao: 'Exemplo: "Se bebo, não dirijo" -> Negação: "Bebo E dirijo".',
          },
        ],
        armadilhaBanca:
          'A banca costuma negar "Se chove, fico em casa" dizendo "Se não chove, não fico em casa". ERRADO! A negação de uma condicional NUNCA vira outra condicional.',
        questoesRelacionadasIds: ['fsadu-rlm-negacao-01'],
      },
    ],
  },

  // 3. LEGISLAÇÃO MUNICIPAL DE IMPERATRIZ (LEI Nº 1.593/2015)
  {
    id: 'legislacao-municipal-imperatriz',
    nome: 'Legislação Municipal de Imperatriz (Lei nº 1.593/2015)',
    sigla: 'LEI 1.593',
    concursosAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    descricao: 'Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015): direitos, deveres, prazos de posse e exercício, licenças e regime disciplinar municipal.',
    topicos: [
      {
        id: 'estatuto-imperatriz-prazos',
        titulo: 'Estatuto dos Servidores de Imperatriz (Lei Municipal nº 1.593/2015)',
        subtitulo: 'Regime Jurídico dos Servidores Públicos Municipais Efetivos de Imperatriz',
        artigosOuFundamentos: [
          'Lei Ordinária Municipal nº 1.593, de 08 de julho de 2015 (Estatuto do Servidor Público Municipal Efetivo de Imperatriz)',
          'Posse: 30 dias contados da publicação do ato de provimento (prorrogável por mais 30)',
          'Exercício: 15 dias contados da data da posse no Município de Imperatriz',
          'Estabilidade: 3 anos de efetivo exercício com avaliação especial de desempenho (Art. 41 CF/88)',
        ],
        resumoDoutrinario:
          'A Lei Municipal nº 1.593/2015 instituiu e consolidou o Estatuto do Servidor Público Municipal Efetivo de Imperatriz, regendo direitos, deveres, provimento e regime disciplinar dos servidores efetivos municipais, incluindo Guardas Municipais e Agentes de Trânsito da SETRAN. Um ponto clássico de cobrança em relação à Lei Estadual 6.107/94 do Maranhão é a comparação de prazos de posse, exercício e estágio probatório — sempre confira o texto atualizado da lei municipal no Portal da Câmara de Imperatriz.',
        tabelaComparativa: {
          titulo: 'Comparativo de Prazos Estatutários: Estado do Maranhão vs Município de Imperatriz',
          colunas: ['Ato Funcional', 'Lei Estadual 6.107/94 (PCMA)', 'Lei Municipal nº 1.593/2015 (Imperatriz - GMI/SETRAN)'],
          linhas: [
            ['Prazo para Posse', '30 dias da nomeação (prorrogável por +30d)', '30 dias da nomeação (prorrogável por +30d)'],
            ['Prazo para Exercício', '30 dias a contar da posse', '15 DIAS a contar da posse (ATENÇÃO!)'],
            ['Efeito de não entrar em exercício', 'Exoneração de ofício', 'Exoneração de ofício'],
            ['Estabilidade Constitucional', '3 anos (36 meses)', '3 anos (36 meses)'],
          ],
        },
        armadilhaBanca:
          'A FSADU adora colocar 30 dias para o exercício no concurso de Imperatriz, pegando candidatos que estudaram apenas o Estatuto Estadual do Maranhão. No Município de Imperatriz, o exercício é em 15 DIAS!',
        questoesRelacionadasIds: ['fsadu-gmi-estatuto-848-01'],
      },
    ],
  },

  // 4. DIREITO CONSTITUCIONAL & SEGURANÇA PÚBLICA
  {
    id: 'direito-constitucional-seguranca',
    nome: 'Direito Constitucional & Segurança Pública (Art. 144)',
    sigla: 'DIR CONST',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz', 'transito-imperatriz'],
    descricao: 'Artigo 5º da CF/88 (Direitos Fundamentais, Remédios, Inviolabilidades) e Artigo 144 da CF/88 (Segurança Pública, Polícia Civil e Guardas Municipais).',
    topicos: [
      {
        id: 'art-144-seguranca-publica',
        titulo: 'Artigo 144 da CF/88: Sistema Constitucional de Segurança Pública',
        subtitulo: 'Órgãos Policiais Federais e Estaduais e o Papel das Guardas Municipais',
        artigosOuFundamentos: [
          'Art. 144, caput: A segurança pública é dever do Estado, direito e responsabilidade de todos',
          'Rol dos órgãos: Polícia Federal, PRF, Polícias Civis, Polícias Militares e Corpos de Bombeiros, Polícias Penais (EC 104/2019) e Polícias Municipais (EC 142/2026)',
          'Art. 144, § 2º: a PRF faz o policiamento ostensivo das rodovias, ferrovias e hidrovias federais (EC 142/2026)',
          'Art. 144, § 4º: Às polícias civis incumbem as funções de polícia judiciária e a apuração de infrações penais (exceto as militares)',
          'Art. 144, § 8º: Os municípios poderão constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações',
          'Art. 144, § 8º-A: Os municípios poderão constituir polícias municipais, de natureza civil, para policiamento ostensivo e comunitário (EC 142/2026)',
        ],
        resumoDoutrinario:
          'O art. 144 da Constituição Federal organiza os órgãos executores da segurança pública. A Polícia Civil exerce a função repressiva de polícia judiciária (investigação criminal pós-delito) sob a chefia de delegados de carreira. Já a Guarda Municipal foi autorizada pelo § 8º como instituição de segurança pública municipal, tendo o STF reconhecido na ADPF 995 que as guardas integram o Sistema Único de Segurança Pública (SUSP - Lei 13.675/18) e, no Tema 472 (RE 658.570), a constitucionalidade do exercício do poder de polícia de trânsito.',
        mnemonicos: [
          {
            sigla: 'PF - PRF - PC - PM/CBM - PP - PMun',
            significado: 'Rol dos órgãos do art. 144 depois da EC 142/2026: incisos I, II, IV, V, VI e VII (o III, da Polícia Ferroviária Federal, foi revogado)',
            aplicacao: 'Guarda Municipal continua no § 8º (fora dos incisos, mas integra o SUSP). Quem está no inciso VII é a polícia municipal.',
          },
        ],
        armadilhaBanca:
          'O Cebraspe afirma que a Polícia Penal não é órgão constitucional de segurança pública. ERRADO: a Emenda Constitucional 104/2019 incluiu expressamente as polícias penais federal, estaduais e distrital no rol do art. 144, inciso VI.',
        questoesRelacionadasIds: ['cebraspe-pcma-const-01'],
      },
      {
        id: 'art-5-garantias-fundamentais',
        titulo: 'Artigo 5º da CF/88: Inviolabilidades e Remédios Constitucionais',
        subtitulo: 'Domicílio, Sigilo das Comunicações, Prisão e Ações Constitucionais',
        artigosOuFundamentos: [
          'Art. 5º, XI: Inviolabilidade domiciliar (flagrante delito, desastre, socorro ou, de dia, por mandado judicial)',
          'Art. 5º, XII: Sigilo de correspondência e dados telefônicos (interceptação telefônica por ordem judicial para fins penais)',
          'Habeas Corpus (art. 5º, LXVIII): Tutela a liberdade de locomoção',
          'Mandado de Segurança (art. 5º, LXIX): Tutela direito líquido e certo não amparado por HC ou HD',
        ],
        resumoDoutrinario:
          'O domicílio é asilo inviolável do indivíduo. Ninguém nele pode penetrar sem consentimento, salvo em 4 hipóteses constitucionais: 1) Flagrante delito (dia ou noite); 2) Desastre (dia ou noite); 3) Prestar socorro (dia ou noite); 4) Por determinação judicial (APENAS DURANTE O DIA). O mandado judicial de busca domiciliar NUNCA pode ser cumprido à noite, nem mesmo com ordem do juiz!',
        armadilhaBanca:
          'Afirmar que a autoridade policial, de posse de mandado judicial, pode arrombar a residência à meia-noite. PROIBIDO! Com mandado, APENAS durante o dia (art. 5º, XI da CF c/c Lei de Abuso de Autoridade).',
        questoesRelacionadasIds: ['cebraspe-pcma-const-02'],
      },
    ],
  },

  // 5. DIREITO PENAL & TEORIA DO CRIME
  {
    id: 'direito-penal-completo',
    nome: 'Direito Penal: Parte Geral & Especial',
    sigla: 'DIR PENAL',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz', 'transito-imperatriz'],
    descricao: 'Conceito analítico de crime, excludentes de ilicitude, crimes contra a pessoa, patrimônio e administração pública.',
    topicos: [
      {
        id: 'teoria-do-crime-tripartite',
        titulo: 'Teoria Analítica do Crime: Fato Típico, Ilicitude e Culpabilidade',
        subtitulo: 'Conduta, Resultado, Nexo Causal, Tipicidade e Excludentes',
        artigosOuFundamentos: [
          'Conceito Tripartite: Crime = Fato Típico + Ilicitude + Culpabilidade (adotado pelo CP brasileiro)',
          'Excludentes de Ilicitude (Art. 23 CP): Estado de necessidade, Legítima defesa, Estrito cumprimento de dever legal e Exercício regular de direito',
          'Elementos da Culpabilidade: Imputabilidade, Potencial consciência da ilicitude e Exigibilidade de conduta diversa',
        ],
        resumoDoutrinario:
          'Para que exista crime, a conduta humana deve preencher cumulativamente os três substratos analíticos: ser típica (prevista em lei penal com conduta, dolo/culpa, nexo e tipicidade), ilícita (contrária ao ordenamento jurídico e sem excludentes do art. 23) e culpável (reprovabilidade social sobre o autor imputável). Se o policial militar ou civil efetua disparo em legítima defesa de terceiro, a conduta continua sendo fato típico, mas NÃO há crime em virtude da exclusão da ilicitude.',
        tabelaComparativa: {
          titulo: 'Excludentes de Ilicitude (Art. 23 do Código Penal)',
          colunas: ['Excludente', 'Requisitos Legais', 'Exemplo Prático na Segurança'],
          linhas: [
            ['Legítima Defesa (Art. 25 CP)', 'Repelir injusta agressão, atual ou iminente, a direito seu ou de outrem, usando moderadamente dos meios necessários.', 'Investigador dispara contra assaltante que aponta arma para a vítima.'],
            ['Estado de Necessidade (Art. 24 CP)', 'Praticar o fato para salvar de perigo atual (não provocado por sua vontade nem evitável de outro modo) direito próprio ou alheio.', 'Policial arromba porta de imóvel em chamas para salvar uma criança.'],
            ['Estrito Cumprimento do Dever Legal', 'Cumprimento de obrigação imposta diretamente pela lei ao agente público.', 'Oficial de justiça ou policial que executa ordem legal de penhora ou busca apreensão de dia.'],
            ['Exercício Regular de Direito', 'Prática de conduta expressamente facultada pelo ordenamento jurídico.', 'Cirurgião que amputa membro para salvar paciente ou atleta em esporte de contato regrado.'],
          ],
        },
        armadilhaBanca:
          'Dizer que a legítima defesa ampara agressão futura ou passada (vingança). A agressão deve ser ATUAL (acontecendo) ou IMINENTE (prestes a acontecer).',
        questoesRelacionadasIds: ['cebraspe-pcma-penal-01'],
      },
      {
        id: 'crimes-contra-administracao-publica',
        titulo: 'Crimes Praticados por Funcionário Público contra a Administração',
        subtitulo: 'Peculato (Art. 312), Concussão (Art. 316), Corrupção Passiva (Art. 317) e Prevaricação (Art. 319)',
        artigosOuFundamentos: [
          'Art. 312: Peculato (apropriação, desvio, furto e culposo)',
          'Art. 316: Concussão (EXIGIR para si ou para outrem vantagem indevida)',
          'Art. 317: Corrupção Passiva (SOLICITAR, RECEBER ou ACEITAR promessa de vantagem)',
          'Art. 319: Prevaricação (RETARDAR ou DEIXAR de praticar ato para satisfazer interesse pessoal)',
        ],
        resumoDoutrinario:
          'A distinção clássica dos crimes funcionais é cobrança obrigatória: se o agente EXIGE, comete Concussão (verbo impositivo com coação); se o agente SOLICITA ou RECEBE, comete Corrupção Passiva; se o policial deixa de autuar um amigo por mero afeto pessoal ou interesse próprio, comete Prevaricação.',
        mnemonicos: [
          {
            sigla: 'EXIGE = CONCUSSÃO / PEDE = CORRUPÇÃO PASSIVA / DEIXA DE FAZER P/ SI = PREVARICAÇÃO',
            significado: 'Verbos nucleares dos crimes contra a administração pública',
            aplicacao: 'Cai em todas as provas de carreiras policiais do Brasil.',
          },
        ],
        armadilhaBanca:
          'Dizer que o policial que EXIGE dinheiro comete corrupção passiva. EXIGIR É CONCUSSÃO (art. 316), punida mais severamente com reclusão de 2 a 12 anos.',
        questoesRelacionadasIds: ['cebraspe-pcma-penal-02'],
      },
    ],
  },

  // 6. DIREITO PROCESSUAL PENAL
  {
    id: 'direito-processual-penal-completo',
    nome: 'Direito Processual Penal & Prisões',
    sigla: 'PROC PENAL',
    concursosAlvo: ['pcma-investigador'],
    descricao: 'Inquérito policial, prazos do réu preso/solto, novo art. 28 do CPP (arquivamento), flagrante delito, prisão temporária e preventiva.',
    topicos: [
      {
        id: 'inquerito-policial-caracteristicas',
        titulo: 'Inquérito Policial: Natureza, Características e Novo Arquivamento',
        subtitulo: 'Inquisitivo, Escrito, Sigiloso, Indispensável? Prazos e Art. 28 do Pacote Anticrime',
        artigosOuFundamentos: [
          'Natureza: Procedimento administrativo informativo preliminar de polícia judiciária',
          'Características: Escrito, Inquisitorial, Sigiloso, Oficial, Oficioso, Indisponível (Art. 17 CPP) e Dispensável',
          'Prazos regra CPP: Preso em 10 dias (improrrogável) / Solto em 30 dias (prorrogável)',
          'Art. 17 CPP: A autoridade policial (delegado) NUNCA poderá mandar arquivar autos de inquérito',
        ],
        resumoDoutrinario:
          'O inquérito policial prepara a ação penal. Suas características essenciais são sintetizadas no mnemônico "SEIDO". O delegado de polícia preside o inquérito, mas jamais pode arquivá-lo. Com o Pacote Anticrime (Lei 13.964/19), o arquivamento do inquérito passa a ser ato do próprio Ministério Público no modelo acusatório, submetido à instância de revisão ministerial interna.',
        mnemonicos: [
          {
            sigla: 'S-E-I-D-O (Inquérito Policial)',
            significado: 'Sigiloso, Escrito, Inquisitivo, Dispensável, Oficioso/Oficial e Indisponível',
            aplicacao: 'Ajuda a memorizar as 6 características cobradas em questões conceituais.',
          },
        ],
        armadilhaBanca:
          'O examinador afirma que "o delegado de polícia pode arquivar o inquérito se constatar que o fato é manifestamente atípico". NUNCA! O art. 17 do CPP veda categoricamente o arquivamento pelo delegado.',
        questoesRelacionadasIds: ['cebraspe-pcma-procpenal-01'],
      },
      {
        id: 'prisoes-flagrante-cautelares',
        titulo: 'Espécies de Prisão: Flagrante, Preventiva e Temporária',
        subtitulo: 'Flagrante Próprio, Impróprio e Ficto; Prazo de Audiência de Custódia e Nota de Culpa',
        artigosOuFundamentos: [
          'Art. 302 do CPP: Espécies de flagrante (próprio incisos I e II; impróprio inciso III; ficto inciso IV)',
          'Audiência de Custódia: Prazo improrrogável de 24 horas após a realização da prisão (Art. 310 CPP)',
          'Prisão Temporária (Lei 7.960/89): Prazo de 5 dias (+5) em crimes comuns e 30 dias (+30) em crimes hediondos',
        ],
        resumoDoutrinario:
          'O flagrante delito divide-se em: 1) Flagrante Próprio (está cometendo ou acabou de cometer); 2) Flagrante Impróprio/Quase-flagrante (é perseguido logo após em situação que faça presumir ser ele o autor); 3) Flagrante Ficto/Presumido (é encontrado logo depois com instrumentos, armas ou objetos que façam presumir ser o autor). Lavrado o flagrante, a autoridade policial tem 24h para entregar a nota de culpa ao preso e encaminhar o auto à justiça e à Defensoria Pública para a audiência de custódia.',
        armadilhaBanca:
          'A banca costuma trocar a perseguição (impróprio) com o encontro dos objetos (ficto). Memorize: PERSEGUIÇÃO = IMPRÓPRIO; ENCONTRO DOS BENS = FICTO/PRESUMIDO.',
        questoesRelacionadasIds: ['cebraspe-pcma-procpenal-02'],
      },
    ],
  },

  // 7. LÍNGUA PORTUGUESA NORMATIVA & APLICADA
  {
    id: 'lingua-portuguesa-completa',
    nome: 'Língua Portuguesa: Crase & Concordância',
    sigla: 'PORTUGUÊS',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz', 'transito-imperatriz'],
    descricao: 'Gramática aplicada a textos de segurança pública: crase obrigatória, facultativa e proibida, regência verbal/nominal e concordância.',
    topicos: [
      {
        id: 'crase-regras-ouro',
        titulo: 'Emprego do Sinal Indicativo de Crase',
        subtitulo: 'Regra Geral de Fusão, Proibições Categóricas e Casos Facultativos',
        artigosOuFundamentos: [
          'Conceito: Crase é a fusão da preposição "a" exigida por termo regente com o artigo feminino "a(s)" ou pronomes demonstrativos (aquele, aquela, aquilo)',
          'Casos Proibidos: Antes de palavra masculina, verbo no infinitivo, pronomes em geral (salvo senhora/senhorita) e com "a" singular antes de plural',
          'Casos Facultativos: Diante de pronome possessivo feminino singular, nomes próprios femininos e após a preposição "até"',
          'Locuções Femininas: Sempre recebem crase (à noite, às pressas, à medida que, à proporção que)',
        ],
        resumoDoutrinario:
          'A crase nunca é um acento tonal; é um fenômeno fonético de craseamento indicado pelo acento grave (`). Para haver crase, é indispensável a existência concomitante da preposição "a" (regência de verbo ou nome) e do artigo feminino "a" determinado. Nos três editais (PCMA pelo Cebraspe e GMI/SETRAN pela FSADU), crase responde por pelo menos 1 a 2 questões por prova, frequentemente associada ao vocabulário policial (à disposição da justiça, às ordens judiciais, à viatura).',
        tabelaComparativa: {
          titulo: 'Tríade Regulatória da Crase',
          colunas: ['Classificação', 'Regra Gramatical', 'Exemplo de Prova'],
          linhas: [
            ['Proibida Categórica', 'Antes de verbo, palavra masculina ou "a" singular + plural', 'O agente começou a investigar / Andou a pé / Falou a pessoas.'],
            ['Obrigatória', 'VTD/VTI que rege "a" + substantivo feminino determinado', 'O policial deu cumprimento às ordens judiciais.'],
            ['Facultativa', 'Mnemônico "Até a sua Maria": até, possessivo feminino, nome de mulher', 'Entregou a arma até à/a barreira / Foi à/a sua viatura / Falou a/à Maria.'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'ATÉ A SUA MARIA',
            significado: 'Casos em que o uso do acento grave é FACULTATIVO',
            aplicacao: 'Após "ATÉ", antes de pronome possessivo feminino ("SUA") e antes de nome próprio feminino ("MARIA").',
          },
        ],
        armadilhaBanca:
          'O Cebraspe adora trocar um termo feminino por um masculino plural (ex: "solicitou apoio a peritos") e afirmar que a crase é "facultativa". ERRADO: antes de palavra masculina a crase é PROIBIDA!',
        questoesRelacionadasIds: ['cebraspe-pcma-port-01', 'inedita-crase-pcma-01'],
      },
      {
        id: 'concordancia-verbal-nominal',
        titulo: 'Sintaxe de Concordância Verbal & Nominal',
        subtitulo: 'Impessoalidade dos Verbos Haver/Fazer e Partícula Apassivadora "SE"',
        artigosOuFundamentos: [
          'Verbo Haver (sentido de existir ou ocorrer): É IMPESSOAL, mantendo-se na 3ª pessoa do singular (ex: Havia muitas armas)',
          'Verbo Fazer (tempo decorrido ou clima): É IMPESSOAL no singular (ex: Faz três meses que o inquérito foi instaurado)',
          'VTD + Partícula "SE": A partícula é APASSIVADORA; o verbo concorda com o sujeito paciente (ex: Apuraram-se os fatos)',
          'VTI / VI + Partícula "SE": A partícula é ÍNDICE DE INDETERMINAÇÃO DO SUJEITO; o verbo fica fixo na 3ª pessoa do singular (ex: Precisa-se de testemunhas)',
        ],
        resumoDoutrinario:
          'A concordância verbal com o verbo haver no sentido existencial e com a partícula "se" apassivadora constitui o ponto de maior índice de erro nas provas policiais. Se o verbo for transitivo direto, a presença do "se" transforma o complemento em sujeito paciente: logo, se o sujeito estiver no plural, o verbo DEVE ir para o plural ("Identificaram-se os suspeitos"). Por outro lado, o verbo haver JAMAIS vai para o plural no sentido de existir ("Haviam suspeitos" é erro crasso; o correto é "Havia suspeitos").',
        mnemonicos: [
          {
            sigla: 'HAVER = EXISTIR -> CONGELA NO SINGULAR',
            significado: 'Verbo haver no sentido de existir não tem sujeito e fica no singular',
            aplicacao: 'Havia muitas pistas (e nunca "haviam muitas pistas").',
          },
        ],
        armadilhaBanca:
          'A FSADU e o Cebraspe flexionam "haviam muitas irregularidades" para induzir o candidato que concorda pelo ouvido. Verbo haver no sentido de existir é sempre singular!',
        questoesRelacionadasIds: ['cebraspe-pcma-concordancia-01'],
      },
    ],
  },

  // 8. LEGISLAÇÃO DE TRÂNSITO — CTB INTEGRAL
  {
    id: 'ctb-legislacao-transito',
    nome: 'Legislação de Trânsito: CTB Completo',
    sigla: 'CTB',
    concursosAlvo: ['transito-imperatriz', 'gmi-imperatriz'],
    descricao: 'Código de Trânsito Brasileiro (Lei nº 9.503/97), competências dos agentes, distinção entre medidas administrativas e penalidades, alcoolemia e crimes.',
    topicos: [
      {
        id: 'ctb-penalidades-medidas-adm',
        titulo: 'Penalidades vs Medidas Administrativas no CTB',
        subtitulo: 'Competência da Autoridade de Trânsito vs Atuação Prática do Agente na Via',
        artigosOuFundamentos: [
          'Art. 256 do CTB: Rol taxativo das Penalidades (advertência, multa, suspensão do direito de dirigir, cassação da CNH/PPD e frequência obrigatória em reciclagem)',
          'Art. 269 do CTB: Rol das Medidas Administrativas (retenção, remoção, recolhimento de documentos, teste de alcoolemia)',
          'Penalidade: Aplicada exclusivamente pela AUTORIDADE DE TRÂNSITO (Diretor da SETRAN), com contraditório e ampla defesa',
          'Medida Administrativa: Adotada no local da abordagem pelo AGENTE DE TRÂNSITO para cessar a irregularidade',
        ],
        resumoDoutrinario:
          'Para a prova da FSADU de Agente de Trânsito e Guarda Municipal, a distinção dogmática entre penalidade e medida administrativa é tema compulsório. O agente de trânsito em campo NUNCA aplica multa no ato da blitz; ele lavra o Auto de Infração de Trânsito (AIT) e aplica as Medidas Administrativas necessárias (como reter o veículo até que o condutor coloque o cinto de segurança). Quem aplica a penalidade pecuniária de multa é o dirigente do órgão executivo de trânsito após o devido processo administrativo.',
        tabelaComparativa: {
          titulo: 'Diferenciação Dogmática: Penalidade vs Medida Administrativa',
          colunas: ['Critério', 'Penalidade (Art. 256 CTB)', 'Medida Administrativa (Art. 269 CTB)'],
          linhas: [
            ['Quem aplica', 'Autoridade de Trânsito (Diretor do órgão)', 'Agente da Autoridade (em campo na abordagem)'],
            ['Momento', 'Após notificação e prazo para defesa', 'Imediato, no ato da constatação da infração'],
            ['Exemplos', 'Multa, Advertência por escrito, Suspensão da CNH', 'Retenção do veículo, Remoção (guincho), Recolhimento CNH'],
            ['Mnemônico da letra inicial', 'NÃO começam com R', 'QUASE TODAS começam com "R" (Reter, Remover, Recolher)'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'REGRA DA LETRA "R"',
            significado: 'Começa com "R" = MEDIDA ADMINISTRATIVA do agente de rua',
            aplicacao: 'Retenção, Remoção, Recolhimento de documento, Realização de teste = MEDIDAS ADMINISTRATIVAS.',
          },
        ],
        armadilhaBanca:
          'A FSADU afirma que o agente de trânsito, ao flagrar o motorista sem cinto, "aplica penalidade de multa no local". ERRADO! O agente aplica a MEDIDA ADMINISTRATIVA de retenção até a colocação do cinto e autua.',
        questoesRelacionadasIds: ['fsadu-transito-ctb-01'],
      },
      {
        id: 'ctb-alcool-recusa-crimes',
        titulo: 'Alcoolemia, Recusa ao Teste e Crimes de Trânsito',
        subtitulo: 'Art. 165, Art. 165-A, Art. 306 e a Jurisprudência do STF no Tema 1.079',
        artigosOuFundamentos: [
          'Art. 165 CTB: Dirigir sob a influência de álcool (Infração Gravíssima x10 + suspensão de 12 meses + recolhimento CNH e retenção)',
          'Art. 165-A CTB: Recusa à realização de teste/bafômetro (mesmas sanções administrativas do art. 165)',
          'Tema 1.079 STF: Plena constitucionalidade da sanção administrativa de multa pela recusa ao bafômetro',
          'Art. 306 CTB: Crime de Embriaguez ao Volante (exige alteração psicomotora com >= 0,34 mg/L no ar alveolar ou 6 dg/L no sangue ou sinais clínicos notórios)',
        ],
        resumoDoutrinario:
          'O sistema de fiscalização de alcoolemia do CTB atua em duas órbitas distintas: a administrativa e a penal. A recusa ao teste do etilômetro (Art. 165-A) é infração administrativa autônoma e gravíssima, gerando multa multiplicada por 10 (R$ 2.934,70) e suspensão do direito de dirigir por 12 meses. O STF pacificou que tal punição administrativa não ofende o direito de não autoincriminação. Por outro lado, para haver o CRIME do Art. 306 (detenção de 6 meses a 3 anos), é obrigatória a demonstração de alteração da capacidade psicomotora.',
        armadilhaBanca:
          'Afirmar que quem se recusa a soprar o bafômetro comete crime inafiançável e deve ser preso em flagrante. FALSO! A recusa simples é mera INFRAÇÃO ADMINISTRATIVA GRAVÍSSIMA, não sendo crime por si só.',
        questoesRelacionadasIds: ['inedita-ctb-fsadu-01'],
      },
    ],
  },

  // 9. ESTATUTO GERAL DAS GUARDAS MUNICIPAIS (LEI FEDERAL 13.022/2014)
  {
    id: 'estatuto-guardas-13022',
    nome: 'Estatuto Geral das Guardas Municipais',
    sigla: 'LEI 13.022',
    concursosAlvo: ['gmi-imperatriz'],
    descricao: 'Lei Federal nº 13.022/2014: princípios de atuação, competências gerais e específicas, controle interno/externo e prerrogativas da Guarda Municipal de Imperatriz.',
    topicos: [
      {
        id: 'guardas-principios-competencias',
        titulo: 'Princípios de Atuação, Competências e Regime da GMI',
        subtitulo: 'Os 5 Princípios Mínimos do Art. 3º, Competências do Art. 5º e Controle Fiscalizatório',
        artigosOuFundamentos: [
          'Art. 3º da Lei 13.022/14: 5 Princípios Mínimos (Direitos Humanos, Preservação da Vida, Patrulhamento Preventivo, Evolução Social e Uso Progressivo da Força)',
          'Art. 4º c/c Art. 144, § 8º CF: Competência geral de proteção preventiva de bens, serviços, logradouros e instalações municipais',
          'Art. 5º, VI: Competência de trânsito compartilhada para lavrar infrações e fiscalizar vias municipais (validada pelo STF no Tema 472 — RE 658.570)',
          'Art. 13 e 14: Controle Interno exercido por Corregedoria (onde houver mais de 50 guardas ou porte de arma) e Externo por Ouvidoria independente',
        ],
        resumoDoutrinario:
          'A Guarda Municipal é instituição civil de segurança pública municipal, de base comunitária e natureza essencialmente preventiva. O Art. 3º estabelece os cinco princípios mínimos que balizam cada ação operacional em Imperatriz. O STF reconheceu no Tema 472 (RE 658.570) que as Guardas Municipais possuem plena legitimidade para fiscalizar o trânsito e aplicar multas nas vias municipais, além de confirmar na ADPF 995 sua integração ao Sistema Único de Segurança Pública (SUSP - Lei 13.675/18).',
        mnemonicos: [
          {
            sigla: 'D-V-P-E-F (Princípios das Guardas)',
            significado: 'Direitos Humanos, Vida, Patrulhamento Preventivo, Evolução Social e Força Progressiva',
            aplicacao: 'A FSADU cobra categoricamente a identificação dos 5 princípios do Art. 3º em questões de exceção.',
          },
        ],
        armadilhaBanca:
          'A banca costuma inserir "subordinação hierárquica às Forças Armadas" ou "natureza militar" entre os princípios. As guardas municipais são civis e subordinadas unicamente ao Prefeito Municipal!',
        questoesRelacionadasIds: ['fsadu-gmi-especifica-01'],
      },
    ],
  },

  // 10. LEGISLAÇÃO PENAL EXTRAVAGANTE
  {
    id: 'legislacao-penal-extravagante',
    nome: 'Legislação Penal Especial & Extravagante',
    sigla: 'LEIS ESPECIAIS',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    descricao: 'Lei de Drogas (Lei 11.343/06), Lei de Abuso de Autoridade (Lei 13.869/19) e Estatuto do Desarmamento (Lei 10.826/03).',
    topicos: [
      {
        id: 'lei-drogas-porte-trafico',
        titulo: 'Lei de Drogas (Lei nº 11.343/2006): Art. 28 vs Art. 33',
        subtitulo: 'Despenalização do Porte para Consumo, Tráfico Ilícito e Tráfico Privilegiado (§ 4º)',
        artigosOuFundamentos: [
          'Art. 28: Porte de droga para consumo pessoal (penas restritivas: advertência, serviços comunitários e comparecimento a programa)',
          'Art. 48, § 2º: VEDAÇÃO expressa de prisão em flagrante para o usuário do art. 28 (lavra-se TCO)',
          'Art. 33: Tráfico de entorpecentes (18 verbos nucleares; reclusão de 5 a 15 anos e pagamento de 500 a 1.500 dias-multa)',
          'Art. 33, § 4º: Tráfico Privilegiado (redução de 1/6 a 2/3 para agente primário, de bons antecedentes, que não integre organização criminosa)',
        ],
        resumoDoutrinario:
          'O art. 28 da Lei 11.343/06 despenalizou o consumo pessoal, eliminando qualquer sanção de prisão (nem detenção, nem reclusão). Não cabe prisão em flagrante nem fiança; a autoridade policial lavra TCO e encaminha ao Juizado Especial Criminal. Por outro lado, o crime de tráfico (art. 33) é formal e equiparado a hediondo, bastando guardar ou transportar para caracterizar o tipo. O tráfico privilegiado (§ 4º) afasta a hediondez (STF e Lei 13.964/19).',
        armadilhaBanca:
          'O Cebraspe afirma que a reincidência do usuário do art. 28 autoriza conversão em pena de prisão. FALSO! A reincidência apenas eleva o prazo de prestação de serviços de 5 para 10 meses.',
        questoesRelacionadasIds: ['cebraspe-pcma-drogas-01'],
      },
      {
        id: 'abuso-autoridade-13869',
        titulo: 'Lei de Abuso de Autoridade (Lei nº 13.869/2019)',
        subtitulo: 'Dolo Específico Obrigatório, Vedação ao Crime de Hermenêutica e Sanções Aplicáveis',
        artigosOuFundamentos: [
          'Art. 1º, § 1º: Exigência INDISPENSÁVEL do elemento subjetivo especial (prejudicar outrem, beneficiar a si/terceiro ou por mero capricho/satisfação)',
          'Art. 1º, § 2º: Vedação ao crime de hermenêutica (a divergência na interpretação de lei ou na valoração de provas NÃO configura abuso)',
          'Inexistência de crime culposo: Todas as infrações da Lei 13.869/19 são estritamente DOLOSAS',
          'Efeitos da condenação: A perda do cargo só é aplicável em caso de reincidência em crime de abuso e exige fundamentação expressa na sentença',
        ],
        resumoDoutrinario:
          'A Lei 13.869/19 estabelece que nenhum policial civil, militar ou guarda municipal comete abuso de autoridade por mera conduta objetiva. É obrigatório demonstrar a intenção maldosa ou caprichosa de prejudicar a vítima ou beneficiar a si mesmo. Sem essa prova do dolo específico, o fato é penalmente atípico. Ademais, a autoridade policial que conclui por tipificação jurídica diversa da tese da defesa não pode ser processada por abuso (vedação ao crime de hermenêutica).',
        mnemonicos: [
          {
            sigla: 'DOLO ESPECÍFICO = PREJUDICAR, BENEFICIAR OU CAPRICHO',
            significado: 'Finalidade especial de agir indispensável em todos os tipos da Lei 13.869/19',
            aplicacao: 'Se o enunciado relatar atuação técnica com zelo funcional, não há abuso.',
          },
        ],
        armadilhaBanca:
          'Dizer que a perda do cargo público é efeito automático da primeira condenação por abuso. ERRADO: a perda do cargo é CONDICIONADA à reincidência específica e NÃO é automática.',
        questoesRelacionadasIds: ['cebraspe-pcma-abuso-01'],
      },
    ],
  },

  // 11. NOÇÕES DE INFORMÁTICA & SEGURANÇA CIBERNÉTICA
  {
    id: 'informatica-seguranca-cibernetica',
    nome: 'Noções de Informática & Segurança Cibernética',
    sigla: 'INFORMÁTICA',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    descricao: 'Segurança da informação para investigação policial: tipos de malware (ransomware, phishing, spyware), princípios CID (Confidencialidade, Integridade e Disponibilidade).',
    topicos: [
      {
        id: 'seguranca-informacao-malware',
        titulo: 'Segurança da Informação, Redes e Códigos Maliciosos',
        subtitulo: 'Classificação de Malwares (Ransomware, Spyware, Trojan), Princípios da Segurança e Golpes',
        artigosOuFundamentos: [
          'Tríade CID: Confidencialidade (acesso restrito), Integridade (exatidão sem alteração não autorizada) e Disponibilidade (acesso quando necessário)',
          'Ransomware: Malware que criptografa arquivos corporativos e exige resgate monetário (ransom)',
          'Phishing: Engenharia social fraudulenta para "pescar" dados bancários e senhas mediante e-mails ou páginas falsas',
          'Spyware (Keylogger e Screenlogger): Software espião que monitora e captura digitação e cliques secretamente',
        ],
        resumoDoutrinario:
          'O Cebraspe e a FSADU cobram informática com foco prático no ambiente operacional e na repressão a fraudes cibernéticas. O candidato precisa distinguir precisamente o comportamento de cada vetor de ataque: enquanto o ransomware bloqueia o equipamento ou criptografa os dados para extorsão, o spyware permanece oculto apenas coletando informações confidenciais sem danificar os arquivos.',
        tabelaComparativa: {
          titulo: 'Taxonomia dos Principais Códigos Maliciosos em Provas',
          colunas: ['Tipo de Malware', 'Comportamento Característico', 'Objetivo Principal'],
          linhas: [
            ['Ransomware', 'Criptografa/bloqueia arquivos do sistema', 'Extorsão financeira exigindo resgate (bitcoins)'],
            ['Phishing', 'Mensagens fraudulentas simulando órgãos oficiais', 'Roubo de credenciais e senhas por indução ao erro'],
            ['Spyware / Keylogger', 'Grava toques no teclado e telas do usuário', 'Espionagem de dados pessoais e senhas'],
            ['Trojan (Cavalo de Troia)', 'Apresenta-se como programa legítimo e útil', 'Abre portas dos fundos (backdoor) para o invasor'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'C-I-D (Segurança da Informação)',
            significado: 'Confidencialidade, Integridade e Disponibilidade',
            aplicacao: 'A autenticidade e a irretratabilidade complementam os pilares fundamentais.',
          },
        ],
        armadilhaBanca:
          'A banca costuma definir um ataque que criptografa arquivos e pede resgate e rotulá-lo como spyware. ERRADO: criptografia com pedido de resgate é exclusivamente RANSOMWARE.',
        questoesRelacionadasIds: ['cebraspe-pcma-info-01', 'fsadu-gmi-info-01'],
      },
    ],
  },

  // 12. NOÇÕES DE DIREITO ADMINISTRATIVO
  {
    id: 'direito-administrativo-completo',
    nome: 'Noções de Direito Administrativo',
    sigla: 'ADMINISTRATIVO',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    descricao: 'Princípios constitucionais (LIMPE), atos administrativos (anulação x revogação, Súmula 473 STF), poderes da Administração e Nova Lei de Improbidade Administrativa (Lei nº 14.230/21).',
    topicos: [
      {
        id: 'principios-atos-administrativos',
        titulo: 'Princípios (LIMPE), Poderes e Extinção dos Atos Administrativos',
        subtitulo: 'Art. 37 da CF/88, Atributos (PATI), Autotutela, Anulação (ex tunc) e Revogação (ex nunc)',
        artigosOuFundamentos: [
          'Art. 37, caput, CF/88: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (LIMPE)',
          'Atributos do Ato Administrativo (PATI): Presunção de legitimidade, Autoexecutoriedade, Tipicidade e Imperatividade',
          'Súmula 473 STF: A Administração pode anular seus próprios atos ilegais (ex tunc) ou revogá-los por conveniência e oportunidade (ex nunc), respeitados os direitos adquiridos',
          'Poder de Polícia: Limitar ou disciplinar direito, interesse ou liberdade em prol do interesse público (atributos: Discricionariedade, Autoexecutoriedade e Coercibilidade — DAC)',
        ],
        resumoDoutrinario:
          'No regime jurídico administrativo, a Administração Pública goza de prerrogativas (supremacia do interesse público) equilibradas por sujeições (indisponibilidade do interesse público). Pelo princípio da autotutela, a própria Administração corrige seus atos sem depender do Judiciário: atos com vício de legalidade são ANULADOS (efeito retroativo ex tunc), enquanto atos válidos e discricionários que se tornam inconvenientes podem ser REVOGADOS exclusivamente pela Administração (efeito prospectivo ex nunc). O Poder Judiciário controla apenas a legalidade, nunca o mérito administrativo.',
        tabelaComparativa: {
          titulo: 'Anulação x Revogação de Atos Administrativos (Súmula 473 STF)',
          colunas: ['Critério', 'Anulação', 'Revogação'],
          linhas: [
            ['Motivo', 'Vício de legalidade (ato ilegal)', 'Conveniência e oportunidade (ato válido)'],
            ['Quem pode praticar', 'Administração Pública ou Poder Judiciário', 'EXCLUSIVAMENTE a Administração Pública'],
            ['Efeitos temporais', 'Ex tunc (retroage à origem)', 'Ex nunc (vale daqui para frente)'],
            ['Atinge ato vinculado?', 'Sim (se houver ilegalidade)', 'Não (ato vinculado não tem mérito)'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'LIMPE · PATI · DAC',
            significado: 'Princípios (LIMPE), Atributos do Ato (PATI) e Atributos do Poder de Polícia (DAC)',
            aplicacao: 'Use PATI para atributos do ato e CO-FI-FO-MO-OB (Competência, Finalidade, Forma, Motivo, Objeto) para os 5 requisitos de validade.',
          },
        ],
        armadilhaBanca:
          'O Cebraspe afirma que o Poder Judiciário pode revogar ato administrativo inconveniente ou que a anulação gera efeitos ex nunc. Ambos são FALSOS!',
        questoesRelacionadasIds: ['cebraspe-pcma-adm-01'],
      },
      {
        id: 'improbidade-administrativa-14230',
        titulo: 'Nova Lei de Improbidade Administrativa (Lei nº 14.230/2021)',
        subtitulo: 'Exigência Universal de Dolo Específico, Fim da Modalidade Culposa e Art. 11 Taxativo',
        artigosOuFundamentos: [
          'Art. 1º, §§ 1º e 2º da Lei 8.429/92: Exige DOLO ESPECÍFICO em todas as espécies de improbidade (arts. 9º, 10 e 11)',
          'Extinção da improbidade culposa: Não existe mais lesão culposa ao erário no Art. 10',
          'Art. 11 (Princípios): Passou a ter rol TAXATIVO (somente as hipóteses listadas nos incisos)',
          'Prescrição: Prazo único de 8 anos contados da ocorrência do fato (ou da cessação em infrações permanentes)',
        ],
        resumoDoutrinario:
          'A reforma promovida pela Lei nº 14.230/2021 revolucionou a Lei nº 8.429/1992. Hoje não existe improbidade administrativa culposa em nenhuma hipótese: exige-se vontade livre e consciente de alcançar o resultado ilícito tipificado na lei (dolo específico). Além disso, o Art. 11 (atos contra os princípios da Administração) deixou de ser exemplificativo e tornou-se taxativo, e a ação de improbidade tem natureza repressiva cível/político-administrativa, não penal.',
        armadilhaBanca:
          'Questões desatualizadas ou pegadinhas dizem que o Art. 10 (prejuízo ao erário) ainda admite modalidade culposa. Pós-2021, isso está ERRADO.',
        questoesRelacionadasIds: ['cebraspe-pcma-adm-02'],
      },
    ],
  },

  // 13. DIREITOS HUMANOS
  {
    id: 'direitos-humanos-completo',
    nome: 'Direitos Humanos & Tratados Internacionais',
    sigla: 'DIR. HUMANOS',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    descricao: 'Declaração Universal dos Direitos Humanos (DUDH/1948), Pacto de San José da Costa Rica, hierarquia constitucional/supralegal dos tratados (STF) e uso progressivo da força.',
    topicos: [
      {
        id: 'tratados-dudh-pacto-san-jose',
        titulo: 'Hierarquia dos Tratados, DUDH (1948) e Pacto de San José',
        subtitulo: 'Art. 5º, § 3º CF/88, Status Supralegal (STF), Súmula Vinculante 25 e Garantias Judiciais',
        artigosOuFundamentos: [
          'Art. 5º, § 3º CF/88: Tratado de DH aprovado em 2 Casas, 2 turnos, por 3/5 dos votos = status de Emenda Constitucional',
          'STF (RE 466.343): Tratado de DH aprovado pelo rito ordinário (como o Pacto de San José) = status SUPRALEGAL (acima das leis, abaixo da Constituição)',
          'DUDH (1948): Resolução da Assembleia Geral da ONU (não é tratado formal, mas integra o núcleo imperativo internacional)',
          'Pacto de San José (Art. 7º, 7 e SV 25 STF): Proíbe prisão civil por dívida, salvo inadimplemento de obrigação alimentar; proíbe restabelecimento da pena de morte (Art. 4º, 3)',
        ],
        resumoDoutrinario:
          'Para a atividade policial, Direitos Humanos constituem limite e fundamento de legitimidade da atuação estatal. No Brasil, o STF firmou o sistema de dupla hierarquia para tratados internacionais de direitos humanos: se aprovados pelo rito qualificado do Art. 5º, § 3º (3/5 em dois turnos em cada Casa), equivalem a Emenda Constitucional; se aprovados pelo rito comum, possuem status supralegal, paralisando a eficácia de toda legislação ordinária contrária (como ocorreu com a prisão civil do depositário infiel, derrubada pela SV 25).',
        tabelaComparativa: {
          titulo: 'Pirâmide Hierárquica dos Tratados Internacionais no STF',
          colunas: ['Espécie de Tratado', 'Rito de Aprovação', 'Status Normativo no Brasil'],
          linhas: [
            ['Direitos Humanos (qualificado)', '2 Casas · 2 turnos · 3/5 dos votos', 'Equivalente a Emenda Constitucional'],
            ['Direitos Humanos (comum — ex.: Pacto de San José)', 'Rito legislativo ordinário', 'Supralegal (acima das leis, abaixo da CF)'],
            ['Matéria Comum (comercial, tributário)', 'Rito legislativo ordinário', 'Lei Ordinária Federal'],
          ],
        },
        armadilhaBanca:
          'Afirmar que o Pacto de San José tem status de Emenda Constitucional ou de Lei Ordinária. Errado: por ter sido ratificado em 1992 (antes da EC 45/2004), seu status é SUPRALEGAL.',
        questoesRelacionadasIds: ['cebraspe-pcma-dh-01'],
      },
    ],
  },

  // 14. ESTATUTO DA PCMA, MARIA DA PENHA & DESARMAMENTO
  {
    id: 'estatuto-pcma-leis-policiais',
    nome: 'Estatuto da PCMA, Maria da Penha & Desarmamento',
    sigla: 'ESTATUTO & LEIS',
    concursosAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    descricao: 'Lei Estadual nº 8.508/2006 (Estatuto da Polícia Civil do Maranhão), Lei Maria da Penha (11.340/06 + Súmulas STJ), Estatuto do Desarmamento (10.826/03) e Cadeia de Custódia (CPP).',
    topicos: [
      {
        id: 'estatuto-pcma-8508',
        titulo: 'Estatuto da Polícia Civil do Maranhão (Lei Estadual nº 8.508/2006)',
        subtitulo: 'Competência de Polícia Judiciária, Direção por Delegado de Carreira e Regime Disciplinar',
        artigosOuFundamentos: [
          'Art. 144, § 4º CF/88 e Lei 8.508/06: Polícia Civil é órgão permanente do Poder Executivo estadual, dirigida por Delegado de Polícia de carreira',
          'Atribuição: Polícia judiciária e apuração de infrações penais, exceto as militares e as de competência da União',
          'Princípios institucionais: Hierarquia, disciplina, indivisibilidade funcional e autonomia técnico-investigativa',
          'Regime disciplinar: Toda sanção disciplinar (advertência, suspensão, demissão) exige devido processo legal, contraditório e ampla defesa',
        ],
        resumoDoutrinario:
          'A Polícia Civil do Estado do Maranhão integra o Poder Executivo estadual (subordinada ao Governador do Estado) e exerce função essencial à Justiça na investigação criminal e formalização do inquérito policial. O Oficial Investigador de Polícia atua sob coordenação da autoridade policial em diligências de campo, oitivas, cumprimento de mandados e preservação de provas.',
        armadilhaBanca:
          'Dizer que a Polícia Civil é vinculada ao Poder Judiciário ou que pode ser chefiada por oficial militar. Ambas são inconstitucionais.',
        questoesRelacionadasIds: ['cebraspe-pcma-estatuto-01'],
      },
      {
        id: 'lei-maria-da-penha-desarmamento',
        titulo: 'Lei Maria da Penha (11.340/06) & Estatuto do Desarmamento (10.826/03)',
        subtitulo: 'Súmulas 536/542/588/589 do STJ, Art. 12-C e Distinção Posse (Art. 12) x Porte (Art. 14)',
        artigosOuFundamentos: [
          'Lei 11.340/06 (Art. 41 e Súmulas STJ): Vedada a Lei 9.099/95, vedada cesta básica, vedada insignificância (Súm. 589) e vedada substituição por restritiva de direitos em violência/grave ameaça (Súm. 588)',
          'Súmula 542 STJ: Ação penal na lesão corporal em violência doméstica contra mulher é PÚBLICA INCONDICIONADA',
          'Art. 12-C (Lei 11.340/06): Afastamento imediato do agressor do lar pelo Delegado (município não sede de comarca) ou Policial (ausência de delegado), com comunicação ao juiz em 24h',
          'Lei 10.826/03: Posse irregular (Art. 12 — dentro de casa/trabalho, detenção 1–3a) x Porte ilegal (Art. 14 — fora de casa/via pública, reclusão 2–4a) x Uso restrito/numeração raspada (Art. 16)',
        ],
        resumoDoutrinario:
          'Nas carreiras policiais, Maria da Penha e Desarmamento figuram entre os tópicos mais frequentes. Na Lei Maria da Penha, memorize o bloco de vedações protetivas do STJ (sem 9.099, sem insignificância, sem cesta básica, lesão corporal incondicionada). No Estatuto do Desarmamento, o divisor central é geográfico: manter arma irregular intramuros (residência ou estabelecimento do qual seja titular) é POSSE (Art. 12); sair com a arma para rua ou carro é PORTE (Art. 14); se a arma for de uso restrito/proibido ou tiver numeração suprimida, incide o Art. 16.',
        armadilhaBanca:
          'Cebraspe tenta cobrar a antiga regra de inafiançabilidade do Art. 14 do Estatuto do Desarmamento — o STF (ADI 3112) declarou essa vedação inconstitucional.',
        questoesRelacionadasIds: ['cebraspe-pcma-maria-penha-01', 'cebraspe-pcma-desarmamento-01'],
      },
      {
        id: 'cadeia-custodia-provas',
        titulo: 'Cadeia de Custódia dos Vestígios (CPP Arts. 158-A a 158-F)',
        subtitulo: 'Início na Preservação do Local, Dever do Primeiro Agente Público e Coleta pelo Perito Oficial',
        artigosOuFundamentos: [
          'Art. 158-A, § 1º CPP: Inicia-se com a preservação do local de crime ou com procedimentos policiais/periciais que detectem vestígio',
          'Art. 158-A, § 2º CPP: O agente público que reconhecer elemento de interesse pericial fica responsável por sua preservação',
          'Art. 158-C CPP: A coleta deve ser realizada preferencialmente por perito oficial, que encaminha o material à central de custódia',
          'Art. 158-C, § 2º CPP: Entrada em local isolado ou remoção de vestígio antes da liberação do perito configura fraude processual',
        ],
        resumoDoutrinario:
          'Introduzida pelo Pacote Anticrime (Lei 13.964/2019), a cadeia de custódia documenta toda a história cronológica do vestígio em 10 etapas (reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte), garantindo rastreabilidade e confiabilidade da prova pericial.',
        armadilhaBanca:
          'Afirmar que a cadeia de custódia só começa na perícia laboratorial ou que qualquer policial deve realizar a coleta. Preservar cabe ao primeiro agente; coletar cabe preferencialmente ao perito oficial.',
        questoesRelacionadasIds: ['cebraspe-pcdf-custodia-01', 'cebraspe-pcdf-custodia-02'],
      },
    ],
  },
];

const CONCURSOS_EXTRA_POR_MODULO: Record<string, string[]> = {
  'historia-geo-imperatriz-ma': ['pmma-soldado', 'policia-penal', 'transito-nacional', 'cfo-pmma', 'cbmma-soldado', 'detran-sutran', 'tec-enfermagem-imperatriz'],
  'raciocinio-logico-matematico': ['pf-agente', 'pmma-soldado', 'policia-penal', 'transito-nacional', 'pcma-investigador', 'pcto-investigador', 'cbmma-soldado', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado', 'detran-sutran'],
  'direito-constitucional-seguranca': ['pf-agente', 'pmma-soldado', 'policia-penal', 'transito-nacional', 'gmi-imperatriz', 'pcto-investigador', 'cfo-pmma', 'cbmma-soldado', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado', 'detran-sutran'],
  'direito-penal-completo': ['pf-agente', 'pmma-soldado', 'policia-penal', 'gmi-imperatriz', 'pcto-investigador', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
  'direito-processual-penal-completo': ['pf-agente', 'pmma-soldado', 'policia-penal', 'pcto-investigador', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
  'lingua-portuguesa-completa': ['pf-agente', 'pmma-soldado', 'policia-penal', 'transito-nacional', 'gmi-imperatriz', 'transito-imperatriz', 'pcto-investigador', 'cfo-pmma', 'cbmma-soldado', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado', 'detran-sutran', 'tec-enfermagem-imperatriz'],
  'ctb-legislacao-transito': ['transito-nacional', 'pmma-soldado', 'gmi-imperatriz', 'detran-sutran'],
  'contran-mbft': ['detran-sutran'],
  'legislacao-penal-extravagante': ['pf-agente', 'pmma-soldado', 'policia-penal', 'pcto-investigador', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
  'informatica-seguranca-cibernetica': ['pf-agente', 'pmma-soldado', 'policia-penal', 'transito-nacional', 'gmi-imperatriz', 'transito-imperatriz', 'pcto-investigador', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado', 'detran-sutran', 'tec-enfermagem-imperatriz'],
  'direito-administrativo-completo': ['pf-agente', 'pmma-soldado', 'policia-penal', 'transito-nacional', 'gmi-imperatriz', 'pcto-investigador', 'pmce-soldado', 'detran-sutran'],
  'legislacao-municipal-imperatriz': ['tec-enfermagem-imperatriz', 'detran-sutran'],
  'direitos-humanos-completo': ['pf-agente', 'pmma-soldado', 'policia-penal', 'gmi-imperatriz', 'transito-nacional', 'pcto-investigador', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
  'direito-militar': ['cfo-pmma', 'cbmma-soldado', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
  'estatuto-pcma-leis-policiais': ['policia-penal'],
  'contabilidade-pf': ['pcto-investigador'],
  'estatistica-pf': ['pcto-investigador'],
  'ti-avancada-pf': ['pcto-investigador'],
  'historia-geo-tocantins': ['pmto-soldado'],
  'seguranca-criminologia-susp': ['pmce-soldado', 'pmto-soldado', 'pmpi-soldado', 'pmma-soldado'],
  'redacao-oficial-discursiva': ['cfo-pmma', 'cbmma-soldado', 'pmto-soldado', 'pmpi-soldado'],
};

const TODOS_MODULOS_BRUTOS: ModuloDisciplinaTeoria[] = [
  ...TEORIA_BASE_DATA,
  ...TEORIA_NOVOS_MODULOS_CARREIRAS,
  ...TEORIA_MODULOS_TOCANTINS,
  ...TEORIA_NOVOS_MODULOS_COMPLETOS,
  ...TEORIA_MILITARES_CIENCIAS,
  ...TEORIA_MILITARES_DIREITO_OPER,
  ...TEORIA_ENFERMAGEM_SUTRAN,
  ...TEORIA_MODULOS_TEMAS,
];

export const TEORIA_COMPLETA_DATA: ModuloDisciplinaTeoria[] = TODOS_MODULOS_BRUTOS.map((modulo) => ({
  ...modulo,
  concursosAlvo: Array.from(
    new Set([...modulo.concursosAlvo, ...(CONCURSOS_EXTRA_POR_MODULO[modulo.id] || [])])
  ),
  topicos: [
    ...modulo.topicos,
    ...(TEORIA_EXPANSAO_PARTE_1[modulo.id] || []),
    ...(TEORIA_EXPANSAO_PARTE_2[modulo.id] || []),
    ...(TEORIA_EXPANSAO_CARREIRAS_1[modulo.id] || []),
    ...(TEORIA_EXPANSAO_PROFUNDA_1[modulo.id] || []),
    ...(TEORIA_EXPANSAO_PROFUNDA_2[modulo.id] || []),
    ...(TEORIA_EXPANSAO_PROFUNDA_3[modulo.id] || []),
    ...(TEORIA_EXPANSAO_PF_PRF[modulo.id] || []),
    ...(TEORIA_AULAS_TEMAS[modulo.id] || []),
  ],
}));
