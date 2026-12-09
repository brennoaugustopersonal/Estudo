import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_CARREIRAS,
  TODAS_POLICIAS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_CF = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
const URL_LIC = 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm';
const URL_LIA = 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm';
const URL_PA = 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm';

interface MateriaCompetencia {
  id: string;
  materia: string;
  tipo: 'PRIVATIVA_UNIAO' | 'CONCORRENTE' | 'COMUM' | 'MUNICIPAL';
  artigo: string;
  regraDelegacao: string;
}

const MATERIAS_COMPETENCIA: MateriaCompetencia[] = [
  { id: 'c01', materia: 'direito civil, comercial, penal, processual e eleitoral', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, I, CF/88', regraDelegacao: 'Lei complementar federal pode autorizar os Estados a legislar sobre questões específicas (Art. 22, parágrafo único).' },
  { id: 'c02', materia: 'trânsito e transporte', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XI, CF/88', regraDelegacao: 'Competência privativa da União; Estados só atuam sobre questão específica mediante lei complementar federal.' },
  { id: 'c03', materia: 'material bélico', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XXI, CF/88', regraDelegacao: 'Privativa da União, podendo lei complementar delegar questão específica aos Estados.' },
  { id: 'c04', materia: 'desapropriação', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, II, CF/88', regraDelegacao: 'Legislar sobre desapropriação é privativo da União (embora todos os entes possam declarar utilidade pública e executar).' },
  { id: 'c05', materia: 'requisições civis e militares em caso de iminente perigo e em tempo de guerra', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, III, CF/88', regraDelegacao: 'Matéria legislativa privativa da União (Art. 22, III).' },
  { id: 'c06', materia: 'águas, energia, informática, telecomunicações e radiodifusão', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, IV, CF/88', regraDelegacao: 'Competência legislativa privativa da União.' },
  { id: 'c07', materia: 'serviço postal e sistema monetário', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, V e VI, CF/88', regraDelegacao: 'Competência legislativa privativa da União.' },
  { id: 'c08', materia: 'seguridade social', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XXIII, CF/88', regraDelegacao: 'Seguridade social é privativa da União (Art. 22, XXIII); previdência social é concorrente (Art. 24, XII).' },
  { id: 'c09', materia: 'normas gerais de organização, efetivos, garantias e convocação das polícias militares e corpos de bombeiros militares', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XXI, CF/88 (EC 103/19)', regraDelegacao: 'Privativa da União editar normas gerais das PMs e CBMs.' },
  { id: 'c10', materia: 'normas gerais de licitação e contratação para administrações públicas diretas, autárquicas e fundacionais', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XXVII, CF/88', regraDelegacao: 'União edita normas gerais (Lei 14.133/21); Estados e Municípios editam normas específicas.' },
  { id: 'c11', materia: 'registros públicos e sistemas de consórcios e sorteios', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XX e XXV, CF/88', regraDelegacao: 'Competência legislativa privativa da União (Súmula Vinculante 2 sobre bingos/sorteios).' },
  { id: 'c12', materia: 'direito tributário, financeiro, penitenciário, econômico e urbanístico', tipo: 'CONCORRENTE', artigo: 'Art. 24, I, CF/88', regraDelegacao: 'União edita normas gerais; Estados e DF exercem competência suplementar (ou plena na ausência de lei federal).' },
  { id: 'c13', materia: 'juntas comerciais e custas dos serviços forenses', tipo: 'CONCORRENTE', artigo: 'Art. 24, III e IV, CF/88', regraDelegacao: 'Competência legislativa concorrente entre União, Estados e DF.' },
  { id: 'c14', materia: 'produção e consumo e responsabilidade por dano ao meio ambiente e ao consumidor', tipo: 'CONCORRENTE', artigo: 'Art. 24, V e VIII, CF/88', regraDelegacao: 'União fixa normas gerais; Estados/DF suplementam; superveniência de lei federal suspende eficácia da estadual no que for contrária.' },
  { id: 'c15', materia: 'florestas, caça, pesca, fauna, conservação da natureza e proteção do meio ambiente', tipo: 'CONCORRENTE', artigo: 'Art. 24, VI, CF/88', regraDelegacao: 'Competência legislativa concorrente (Art. 24, VI).' },
  { id: 'c16', materia: 'procedimentos em matéria processual', tipo: 'CONCORRENTE', artigo: 'Art. 24, XI, CF/88', regraDelegacao: 'Atenção à pegadinha: direito processual é privativo da União (Art. 22, I); procedimentos em matéria processual são concorrentes (Art. 24, XI).' },
  { id: 'c17', materia: 'previdência social, proteção e defesa da saúde', tipo: 'CONCORRENTE', artigo: 'Art. 24, XII, CF/88', regraDelegacao: 'Previdência social é concorrente (Art. 24, XII), enquanto seguridade social é privativa da União (Art. 22, XXIII).' },
  { id: 'c18', materia: 'organização, garantias, direitos e deveres das polícias civis', tipo: 'CONCORRENTE', artigo: 'Art. 24, XVI, CF/88', regraDelegacao: 'Atenção: Polícias Civis estão na competência concorrente (Art. 24, XVI); PMs e CBMs estão no Art. 22, XXI.' },
  { id: 'c19', materia: 'educação, cultura, ensino, desporto, ciência, tecnologia e inovação', tipo: 'CONCORRENTE', artigo: 'Art. 24, IX, CF/88', regraDelegacao: 'Diretrizes e bases da educação são privativas da União (Art. 22, XXIV); educação/ensino em geral é concorrente (Art. 24, IX).' },
  { id: 'c20', materia: 'zelar pela guarda da Constituição, das leis e das instituições democráticas e conservar o patrimônio público', tipo: 'COMUM', artigo: 'Art. 23, I, CF/88', regraDelegacao: 'Competência material/administrativa comum de União, Estados, DF e Municípios.' },
  { id: 'c21', materia: 'cuidar da saúde e assistência pública, da proteção e garantia das pessoas com deficiência', tipo: 'COMUM', artigo: 'Art. 23, II, CF/88', regraDelegacao: 'Competência administrativa comum de todos os entes federativos.' },
  { id: 'c22', materia: 'proteger o meio ambiente e combater a poluição em qualquer de suas formas', tipo: 'COMUM', artigo: 'Art. 23, VI, CF/88', regraDelegacao: 'Competência material comum a União, Estados, DF e Municípios (LC 140/2011).' },
  { id: 'c23', materia: 'estabelecer e implantar política de educação para a segurança do trânsito', tipo: 'COMUM', artigo: 'Art. 23, XII, CF/88', regraDelegacao: 'Atenção à pegadinha: legislar sobre trânsito é privativo da União (Art. 22, XI), mas política de educação para segurança do trânsito é comum (Art. 23, XII).' },
  { id: 'c24', materia: 'combater as causas da pobreza e os fatores de marginalização, promovendo a integração social', tipo: 'COMUM', artigo: 'Art. 23, X, CF/88', regraDelegacao: 'Competência administrativa comum (Art. 23, X).' },
  { id: 'c25', materia: 'legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber', tipo: 'MUNICIPAL', artigo: 'Art. 30, I e II, CF/88', regraDelegacao: 'Competência legislativa própria dos Municípios (Art. 30, I e II).' },
  { id: 'c26', materia: 'organizar e prestar, diretamente ou sob concessão ou permissão, o transporte coletivo de caráter essencial no âmbito local', tipo: 'MUNICIPAL', artigo: 'Art. 30, V, CF/88', regraDelegacao: 'Competência expressa dos Municípios (Art. 30, V).' },
  { id: 'c27', materia: 'promover o adequado ordenamento territorial, mediante planejamento e controle do uso, do parcelamento e da ocupação do solo urbano', tipo: 'MUNICIPAL', artigo: 'Art. 30, VIII, CF/88', regraDelegacao: 'Competência municipal (Plano Diretor obrigatório acima de 20 mil habitantes).' },
  { id: 'c28', materia: 'constituir guardas municipais destinadas à proteção de bens, serviços e instalações e policiamento ostensivo comunitário (STF RE 608.588)', tipo: 'MUNICIPAL', artigo: 'Art. 144, § 8º, CF/88', regraDelegacao: 'Municípios possuem competência constitucional para instituir guardas municipais (Tema 656 STF/2025).' },
];

const CENARIOS_COMPETENCIA = [
  'Assembleia Legislativa do Maranhão edita projeto de lei estadual',
  'Câmara Municipal de Imperatriz aprova norma local',
  'Senado Federal e Câmara dos Deputados discutem anteprojeto de lei',
  'Procuradoria-Geral de Estado elabora parecer sobre repartição federativa',
  'Governador de Estado suscita conflito de competência federativa no STF',
  'Município de médio porte pretende regulamentar diretamente o tema',
  'Comissão de Constituição e Justiça analisa constitucionalidade formal de projeto',
  'Órgão de controle interno avalia validade de decreto regulamentar estadual',
  'Defensoria Pública questiona invasão de competência federativa em ADI',
  'Ministério Público analisa a validade de norma local que trata do assunto',
];

const LABEL_TIPO: Record<MateriaCompetencia['tipo'], string> = {
  PRIVATIVA_UNIAO: 'Competência legislativa privativa da União (delegável em questão específica via lei complementar)',
  CONCORRENTE: 'Competência legislativa concorrente entre União (normas gerais), Estados e DF (suplementar)',
  COMUM: 'Competência administrativa/material comum à União, Estados, DF e Municípios',
  MUNICIPAL: 'Competência constitucional própria dos Municípios',
};

interface CasoRemedio {
  id: string;
  situacao: string;
  remedioCorreto: string;
  fundamento: string;
  detalheChave: string;
  distratores: [string, string, string];
}

const CASOS_REMEDIOS: CasoRemedio[] = [
  {
    id: 'r01',
    situacao: 'cidadão sofre ameaça iminente de prisão ilegal determinada por autoridade policial em inquérito sem justa causa',
    remedioCorreto: 'Habeas Corpus preventivo (salvo-conduto), ação gratuita que independe de advogado',
    fundamento: 'Art. 5º, LXVIII e LXXVII, CF/88',
    detalheChave: 'Tutela exclusivamente a liberdade de locomoção (ir, vir e permanecer), sendo gratuito e impetrável por qualquer pessoa.',
    distratores: [
      'Mandado de Segurança preventivo, por se tratar de ato coator de autoridade pública',
      'Habeas Data, para acesso e retificação das peças do inquérito policial',
      'Ação Popular, proposta por qualquer cidadão em gozo dos direitos políticos',
    ],
  },
  {
    id: 'r02',
    situacao: 'candidato aprovado dentro do número de vagas em edital tem sua nomeação negada ilegalmente após o prazo de validade, com prova documental pré-constituída',
    remedioCorreto: 'Mandado de Segurança individual (direito líquido e certo não amparado por HC ou HD)',
    fundamento: 'Art. 5º, LXIX, CF/88 e Lei 12.016/2009',
    detalheChave: 'Prazo decadencial de 120 dias da ciência do ato; exige prova pré-constituída (sem dilação probatória) e advogado.',
    distratores: [
      'Habeas Corpus repressivo, pois afeta a dignidade e o sustento do candidato',
      'Mandado de Injunção individual, por omissão normativa da banca examinadora',
      'Ação Civil Pública individual, isenta de custas e honorários advocatícios',
    ],
  },
  {
    id: 'r03',
    situacao: 'servidor público tem negado administrativamente o pedido de retificação de registro incorreto sobre sua pessoa constante em banco de dados público federal',
    remedioCorreto: 'Habeas Data (ação gratuita que exige prévia recusa ou omissão administrativa — Súmula 2 STJ)',
    fundamento: 'Art. 5º, LXXII e LXXVII, CF/88 e Lei 9.507/1997',
    detalheChave: 'Cabe para assegurar conhecimento ou retificação de informações pessoais em registros governamentais ou de caráter público, após recusa administrativa.',
    distratores: [
      'Mandado de Segurança, dispensada qualquer tentativa prévia na via administrativa',
      'Habeas Corpus, por envolver sigilo cadastral e intimidade do servidor',
      'Ação Popular, voltada à anulação de registros cadastrais equivocados',
    ],
  },
  {
    id: 'r04',
    situacao: 'categoria profissional de policiais vê inviabilizado o exercício de direito constitucional previsto em norma de eficácia limitada pela falta de lei regulamentadora',
    remedioCorreto: 'Mandado de Injunção (individual ou coletivo, regido pela Lei 13.300/2016)',
    fundamento: 'Art. 5º, LXXI, CF/88 e Lei 13.300/2016',
    detalheChave: 'Combate a síndrome de inefetividade das normas constitucionais de eficácia limitada; STF adota posição concretista.',
    distratores: [
      'Mandado de Segurança coletivo, para obrigar o Legislativo a votar o projeto em 30 dias',
      'Ação Popular coletiva, impetrada por sindicato legalmente constituído há 1 ano',
      'Habeas Data coletivo, destinado a suprir lacuna normativa de caráter geral',
    ],
  },
  {
    id: 'r05',
    situacao: 'eleitor em pleno gozo dos direitos políticos pretende anular contrato administrativo superfaturado lesivo ao patrimônio público e à moralidade administrativa',
    remedioCorreto: 'Ação Popular (legitimidade exclusiva de cidadão/eleitor, isento de custas salvo comprovada má-fé)',
    fundamento: 'Art. 5º, LXXIII, CF/88 e Lei 4.717/1965',
    detalheChave: 'Pessoa jurídica não tem legitimidade ativa para Ação Popular (Súmula 365 STF); autor fica isento de custas e sucumbência, salvo má-fé.',
    distratores: [
      'Mandado de Segurança popular, que pode ser ajuizado inclusive por pessoa jurídica estrangeira',
      'Ação Direta de Inconstitucionalidade ajuizada diretamente pelo cidadão no STF',
      'Habeas Data patrimonial, para acesso e anulação de contrato superfaturado',
    ],
  },
  {
    id: 'r06',
    situacao: 'associação legalmente constituída e em funcionamento há 18 meses deseja defender direito líquido e certo de seus associados contra portaria ilegal',
    remedioCorreto: 'Mandado de Segurança Coletivo (associação exige constituição e funcionamento há pelo menos 1 ano)',
    fundamento: 'Art. 5º, LXX, "b", CF/88 e Súmula 629/630 STF',
    detalheChave: 'Apenas associações exigem 1 ano de funcionamento (sindicatos, partidos com representação no CN e entidades de classe não precisam do prazo de 1 ano).',
    distratores: [
      'Ação Popular coletiva, dispensado o requisito de cidadania de seus membros',
      'Mandado de Segurança Coletivo é incabível, pois associações exigem 3 anos de existência',
      'Mandado de Injunção preventivo, pois a portaria substitui lei complementar',
    ],
  },
  {
    id: 'r07',
    situacao: 'preso provisório sofre punição disciplinar administrativa militar com cerceamento ilegal de liberdade (discussão sobre legalidade formal do ato punitivo)',
    remedioCorreto: 'Habeas Corpus restrito aos pressupostos de legalidade (vedado apenas o exame do mérito disciplinar — Art. 142, § 2º)',
    fundamento: 'Art. 142, § 2º, CF/88 e jurisprudência pacífica do STF',
    detalheChave: 'Não cabe HC contra o mérito da punição disciplinar militar, mas cabe HC para controlar legalidade (competência, hierarquia, devido processo).',
    distratores: [
      'Vedação absoluta de Habeas Corpus em qualquer hipótese envolvendo militar da ativa',
      'Mandado de Injunção militar perante o Superior Tribunal Militar',
      'Ação Popular para revisão de sindicância disciplinar castrense',
    ],
  },
  {
    id: 'r08',
    situacao: 'requerente pede certidão administrativa de tempo de serviço de interesse particular e a repartição pública se recusa a fornecer o documento (sem caráter de banco de dados)',
    remedioCorreto: 'Mandado de Segurança (direito de certidão negado desafia MS, e não Habeas Data)',
    fundamento: 'Art. 5º, XXXIV, "b" e LXIX, CF/88',
    detalheChave: 'A recusa de fornecimento de certidão para defesa de direitos ou esclarecimento de situações pessoais enseja Mandado de Segurança.',
    distratores: [
      'Habeas Data, pois toda certidão emitida por órgão público configura banco de dados',
      'Habeas Corpus, por restringir a autonomia documental do administrado',
      'Mandado de Injunção, por ausência de norma interna disciplinando o prazo da certidão',
    ],
  },
  {
    id: 'r09',
    situacao: 'condenado a pena exclusivamente pecuniária (multa) ou já extinta a punibilidade tenta impetrar remédio para discutir nulidade do processo penal',
    remedioCorreto: 'Incabível Habeas Corpus (Súmulas 693 e 695 do STF: sem ameaça atual à liberdade de locomoção)',
    fundamento: 'Súmulas 693 e 695 do STF',
    detalheChave: 'Não cabe HC contra decisão condenatória a pena de multa nem quando já extinta a pena privativa de liberdade.',
    distratores: [
      'Cabe Habeas Corpus normalmente, pois a multa penal pode ser convertida em prisão',
      'Cabe Habeas Data criminal para desconstituir a coisa julgada penal',
      'Cabe Ação Popular penal perante o Juizado Especial Criminal',
    ],
  },
  {
    id: 'r10',
    situacao: 'polícia civil entra em residência sem mandado judicial às 23h apenas com base em denúncia anônima isolada, sem fundadas razões prévias de flagrante',
    remedioCorreto: 'Violação à inviolabilidade domiciliar (Art. 5º, XI, CF/88 e Tema 280 STF): prova ilícita e nulidade da diligência',
    fundamento: 'Art. 5º, XI e LVI, CF/88; Tema 280 STF; STJ HC 598.051',
    detalheChave: 'Ingresso domiciliar sem mandado em crime permanente exige fundadas razões prévias devidamente justificadas a posteriori; denúncia anônima isolada não basta.',
    distratores: [
      'Diligência plenamente válida, pois crimes permanentes dispensam qualquer indício prévio',
      'Validade condicionada apenas à confirmação posterior da apreensão de objetos ilícitos',
      'Ato regular de poder de polícia administrativa, independente de flagrante ou mandado',
    ],
  },
  {
    id: 'r11',
    situacao: 'autoridade policial cumpre mandado judicial de busca e apreensão domiciliar às 22h30 sem consentimento do morador e sem flagrante delito',
    remedioCorreto: 'Ilegalidade manifesta: mandado judicial de ingresso domiciliar só pode ser cumprido durante o dia (Art. 5º, XI, CF/88)',
    fundamento: 'Art. 5º, XI, CF/88 e Art. 22, § 1º, III, Lei 13.869/2019',
    detalheChave: 'À noite só se entra em casa sem consentimento em flagrante delito, desastre ou para prestar socorro — jamais por ordem judicial (salvo consentimento).',
    distratores: [
      'Legalidade plena, pois a ordem judicial prevalece sobre o horário noturno',
      'Legalidade condicionada à presença de duas testemunhas do bairro',
      'Mera irregularidade administrativa sem reflexo na licitude das provas colhidas',
    ],
  },
  {
    id: 'r12',
    situacao: 'órgão policial federal realiza investigação de infração penal com repercussão interestadual que exige repressão uniforme, além de polícia marítima, aeroportuária e de fronteiras',
    remedioCorreto: 'Atribuição constitucional expressa da Polícia Federal (Art. 144, § 1º, CF/88)',
    fundamento: 'Art. 144, § 1º, I a IV, CF/88',
    detalheChave: 'A PF exerce com exclusividade as funções de polícia judiciária da União e atua como polícia marítima, aeroportuária e de fronteiras.',
    distratores: [
      'Atribuição concorrente da Polícia Rodoviária Federal com exclusividade de polícia judiciária',
      'Atribuição privativa da Polícia Civil do Estado onde se iniciou a conduta',
      'Competência residual da Força Nacional de Segurança Pública prevista no Art. 144, § 1º',
    ],
  },
];

const CARGOS_NATO = [
  { cargo: 'Presidente da República', privativoNato: true, idadeMin: 35, obs: 'Art. 12, § 3º, I e Art. 14, § 3º, VI, "a", CF/88' },
  { cargo: 'Vice-Presidente da República', privativoNato: true, idadeMin: 35, obs: 'Art. 12, § 3º, I e Art. 14, § 3º, VI, "a", CF/88' },
  { cargo: 'Presidente da Câmara dos Deputados', privativoNato: true, idadeMin: 21, obs: 'Art. 12, § 3º, II, CF/88 (deputado federal pode ser naturalizado, mas Presidente da Câmara só nato)' },
  { cargo: 'Presidente do Senado Federal', privativoNato: true, idadeMin: 35, obs: 'Art. 12, § 3º, III, CF/88 (senador pode ser naturalizado, mas Presidente do Senado só nato)' },
  { cargo: 'Ministro do Supremo Tribunal Federal', privativoNato: true, idadeMin: 35, obs: 'Art. 12, § 3º, IV e Art. 101 CF/88 (entre 35 e 70 anos — EC 122/2022)' },
  { cargo: 'Integrante da Carreira Diplomática', privativoNato: true, idadeMin: 18, obs: 'Art. 12, § 3º, V, CF/88' },
  { cargo: 'Oficial das Forças Armadas', privativoNato: true, idadeMin: 18, obs: 'Art. 12, § 3º, VI, CF/88 (praças podem ser naturalizados; oficiais só natos)' },
  { cargo: 'Ministro de Estado da Defesa', privativoNato: true, idadeMin: 21, obs: 'Art. 12, § 3º, VII, CF/88 (único Ministro de Estado que exige ser nato)' },
  { cargo: 'Governador de Estado ou do Distrito Federal', privativoNato: false, idadeMin: 30, obs: 'Não consta no rol taxativo do Art. 12, § 3º; idade mínima de 30 anos (Art. 14, § 3º, VI, "b")' },
  { cargo: 'Senador da República (membro comum, fora da Presidência)', privativoNato: false, idadeMin: 35, obs: 'Pode ser brasileiro naturalizado; idade mínima 35 anos (Art. 14, § 3º, VI, "a")' },
  { cargo: 'Deputado Federal (membro comum, fora da Presidência)', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Deputado Estadual ou Distrital', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Prefeito e Vice-Prefeito Municipal', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Juiz de Paz', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Vereador Municipal', privativoNato: false, idadeMin: 18, obs: 'Pode ser brasileiro naturalizado; idade mínima 18 anos (Art. 14, § 3º, VI, "d") — aferida na data-limite do pedido de registro' },
  { cargo: 'Ministro do Superior Tribunal de Justiça (STJ)', privativoNato: false, idadeMin: 35, obs: 'Não é privativo de nato (rol do Art. 12, § 3º é taxativo; exige apenas brasileiro, 35 a 70 anos)' },
  { cargo: 'Ministro de Estado da Justiça e Segurança Pública', privativoNato: false, idadeMin: 21, obs: 'Não é privativo de nato (apenas o Ministro da Defesa está no Art. 12, § 3º, VII)' },
  { cargo: 'Delegado de Polícia Federal ou Civil', privativoNato: false, idadeMin: 18, obs: 'Não consta no rol taxativo do Art. 12, § 3º; brasileiro naturalizado pode ocupar o cargo' },
];

interface RegraAdministrativo {
  id: string;
  topicoId: string;
  topicoNome: string;
  nucleo: string;
  afirmacaoVerdadeira: string;
  afirmacaoFalsa: string;
  distratores: [string, string, string];
  fundamento: string;
  url: string;
}

const REGRAS_ADM: RegraAdministrativo[] = [
  {
    id: 'a01', topicoId: 'atos-administrativos', topicoNome: 'Atos Administrativos: Atributos e Extinção',
    nucleo: 'anulação vs revogação de atos administrativos (Súmula 473 STF)',
    afirmacaoVerdadeira: 'a anulação incide sobre atos ilegais com efeitos ex tunc (retroativos), podendo ser feita pela Administração ou pelo Judiciário; a revogação incide sobre atos válidos por conveniência/oportunidade com efeitos ex nunc, exclusiva da Administração',
    afirmacaoFalsa: 'o Poder Judiciário pode revogar atos administrativos discricionários válidos por motivos de conveniência e oportunidade, com efeitos retroativos ex tunc',
    distratores: [
      'a revogação alcança atos ilegais com efeitos ex tunc e pode ser decretada de ofício pelo Poder Judiciário',
      'a anulação produz efeitos exclusivamente prospectivos (ex nunc) e só pode ser declarada pelo Legislativo',
      'tanto a revogação quanto a anulação alcançam atos já consumados e direitos adquiridos sem qualquer limite temporal',
    ],
    fundamento: 'Súmula 473 STF e Art. 53–54 da Lei 9.784/1999', url: URL_PA,
  },
  {
    id: 'a02', topicoId: 'atos-administrativos', topicoNome: 'Atos Administrativos: Atributos e Extinção',
    nucleo: 'atributos dos atos administrativos (PATI)',
    afirmacaoVerdadeira: 'a presunção de legitimidade e a tipicidade estão presentes em todos os atos administrativos, enquanto a autoexecutoriedade e a imperatividade não se fazem presentes em todos os atos (ex.: cobrança judicial de multa não é autoexecutória)',
    afirmacaoFalsa: 'a autoexecutoriedade está presente em 100% dos atos administrativos, inclusive na cobrança forçada de multas pecuniárias sem necessidade de execução fiscal',
    distratores: [
      'a presunção de legitimidade é absoluta (jure et de jure), impedindo o administrado de produzir prova em contrário',
      'a imperatividade aplica-se plenamente aos atos negociais, como licenças e autorizações, impondo-os contra a vontade do particular',
      'a autoexecutoriedade dispensa previsão legal e dispensa urgência, autorizando coação física em qualquer ato de expediente',
    ],
    fundamento: 'Doutrina majoritária (Di Pietro / Celso Antônio) e Súmulas do STJ', url: URL_PA,
  },
  {
    id: 'a03', topicoId: 'atos-administrativos', topicoNome: 'Atos Administrativos: Elementos e Convalidação',
    nucleo: 'requisitos de validade (COFIFOMO) e convalidação de atos',
    afirmacaoVerdadeira: 'competência, finalidade e forma são, em regra, elementos vinculados; vícios sanáveis de competência (não exclusiva) e forma (não essencial) admitem convalidação com efeitos retroativos (ex tunc)',
    afirmacaoFalsa: 'vícios no motivo, no objeto ou na finalidade (desvio de poder) são sempre sanáveis mediante convalidação pela autoridade superior',
    distratores: [
      'motivo e objeto são sempre elementos vinculados em todo e qualquer ato administrativo, jamais admitindo mérito',
      'a delegação de competência é irrestrita, alcançando inclusive a edição de atos normativos e decisão de recursos administrativos',
      'a convalidação produz efeitos exclusivamente futuros (ex nunc), mantendo a nulidade no período anterior ao saneamento',
    ],
    fundamento: 'Arts. 11 a 15 e Art. 55 da Lei 9.784/1999', url: URL_PA,
  },
  {
    id: 'a04', topicoId: 'licitacoes-14133', topicoNome: 'Nova Lei de Licitações (Lei 14.133/2021)',
    nucleo: 'modalidades de licitação na Lei 14.133/2021',
    afirmacaoVerdadeira: 'a Lei 14.133/2021 prevê cinco modalidades: pregão, concorrência, concurso, leilão e diálogo competitivo, tendo extinto tomada de preços e convite',
    afirmacaoFalsa: 'a Lei 14.133/2021 manteve as modalidades tomada de preços e convite ao lado do pregão e do diálogo competitivo',
    distratores: [
      'a Lei 14.133/2021 define a modalidade de licitação exclusivamente em função do valor estimado da contratação',
      'o pregão tornou-se obrigatório para obras de engenharia especial e serviços técnicos predominantemente intelectuais',
      'o diálogo competitivo substituiu o leilão na alienação de bens imóveis inservíveis da Administração',
    ],
    fundamento: 'Art. 28 da Lei 14.133/2021', url: URL_LIC,
  },
  {
    id: 'a05', topicoId: 'licitacoes-14133', topicoNome: 'Nova Lei de Licitações (Lei 14.133/2021)',
    nucleo: 'diálogo competitivo e critérios de julgamento (Lei 14.133/2021)',
    afirmacaoVerdadeira: 'o diálogo competitivo destina-se à contratação de obras, serviços e compras com inovação tecnológica ou técnica em que a Administração dialoga com licitantes previamente selecionados para desenvolver soluções antes das propostas finais',
    afirmacaoFalsa: 'o diálogo competitivo é modalidade simplificada destinada exclusivamente a compras de bens comuns de baixo valor em substituição ao antigo convite',
    distratores: [
      'no diálogo competitivo é vedado à Administração exigir requisitos objetivos de pré-seleção dos licitantes participantes',
      'o critério de maior retorno econômico aplica-se exclusivamente à modalidade leilão de bens móveis apreendidos',
      'na Lei 14.133/2021, a fase de habilitação antecede sempre, sem exceção, a fase de julgamento das propostas',
    ],
    fundamento: 'Arts. 17, 32 e 33 da Lei 14.133/2021', url: URL_LIC,
  },
  {
    id: 'a06', topicoId: 'licitacoes-14133', topicoNome: 'Nova Lei de Licitações (Lei 14.133/2021)',
    nucleo: 'inexigibilidade vs dispensa de licitação (Arts. 74 e 75, Lei 14.133/2021)',
    afirmacaoVerdadeira: 'o rol de inexigibilidade (Art. 74, inviabilidade de competição) é exemplificativo, enquanto o rol de dispensa de licitação (Art. 75, competição viável) é taxativo',
    afirmacaoFalsa: 'o rol de hipóteses de dispensa de licitação do Art. 75 é meramente exemplificativo, enquanto o de inexigibilidade do Art. 74 é taxativo',
    distratores: [
      'a contratação de profissional do setor artístico consagrado pela crítica enquadra-se em licitação dispensável pelo valor',
      'a aquisição ou locação de imóvel cujas características tornem necessária sua escolha deixou de ser inexigibilidade na Lei 14.133/2021',
      'na contratação direta por dispensa ou inexigibilidade fica dispensado o processo administrativo formal de instrução e justificativa de preço',
    ],
    fundamento: 'Arts. 72, 74 e 75 da Lei 14.133/2021', url: URL_LIC,
  },
  {
    id: 'a07', topicoId: 'improbidade-14230', topicoNome: 'Improbidade Administrativa (Lei 8.429/92 atualizada Lei 14.230/21)',
    nucleo: 'elemento subjetivo doloso e fim da modalidade culposa na Improbidade',
    afirmacaoVerdadeira: 'após a Lei 14.230/2021, todos os atos de improbidade administrativa exigem dolo específico (vontade livre e consciente de alcançar o resultado ilícito), não existindo mais improbidade culposa',
    afirmacaoFalsa: 'os atos de improbidade que causam lesão ao erário continuam sendo punidos tanto na modalidade dolosa quanto na culposa grave após a Lei 14.230/2021',
    distratores: [
      'o mero exercício da função pública sem comprovação de finalidade ilícita presume o dolo para fins de condenação por improbidade',
      'os atos que atentam contra princípios da Administração possuem rol meramente exemplificativo após a reforma de 2021',
      'a ação de improbidade administrativa continua podendo ser ajuizada isoladamente por qualquer cidadão eleitor',
    ],
    fundamento: 'Art. 1º, §§ 1º a 3º, e Art. 11 da Lei 8.429/92 (Lei 14.230/21) e Tema 1199 STF', url: URL_LIA,
  },
  {
    id: 'a08', topicoId: 'improbidade-14230', topicoNome: 'Improbidade Administrativa (Lei 8.429/92 atualizada Lei 14.230/21)',
    nucleo: 'prescrição na Improbidade Administrativa e legitimidade ativa (STF ADI 7042/7043)',
    afirmacaoVerdadeira: 'o prazo prescricional geral da ação de improbidade é de 8 anos contados da ocorrência do fato (ou da cessação nas infrações permanentes), com legitimidade concorrente do Ministério Público e da pessoa jurídica interessada (STF ADI 7042/7043)',
    afirmacaoFalsa: 'o prazo prescricional da ação de improbidade é de 5 anos contados do término do mandato e o Ministério Público detém legitimidade ativa exclusiva segundo o STF',
    distratores: [
      'a prescrição intercorrente foi expressamente vedada na Lei 14.230/2021 por violar o interesse público indisponível',
      'as sanções de suspensão dos direitos políticos podem chegar a 20 anos nos atos que atentam contra princípios da Administração',
      'o ressarcimento integral ao erário por ato doloso de improbidade prescreve no prazo fatal de 8 anos (contrariando o Tema 897 STF)',
    ],
    fundamento: 'Art. 23 da Lei 8.429/92 (Lei 14.230/21); STF ADIs 7042/7043 e Tema 897 STF', url: URL_LIA,
  },
  {
    id: 'a09', topicoId: 'organizacao-administrativa', topicoNome: 'Organização Administrativa: Direta e Indireta',
    nucleo: 'diferenças entre Autarquia, Fundação Pública, Empresa Pública e Sociedade de Economia Mista',
    afirmacaoVerdadeira: 'autarquias são pessoas jurídicas de direito público criadas diretamente por lei específica; empresas públicas e sociedades de economia mista são de direito privado cuja criação é autorizada por lei específica',
    afirmacaoFalsa: 'empresas públicas e sociedades de economia mista são pessoas jurídicas de direito público criadas diretamente por lei, com foro privativo na Justiça Federal em qualquer esfera',
    distratores: [
      'sociedades de economia mista podem adotar qualquer forma societária admitida em direito e possuem capital 100% público',
      'empresas públicas devem ser obrigatoriamente constituídas sob a forma de sociedade anônima com capital misto',
      'entre a Administração Direta e as autarquias existe relação de subordinação hierárquica plena, permitindo avocação irrestrita',
    ],
    fundamento: 'Art. 37, XIX, CF/88 e Decreto-Lei 200/1967', url: URL_CF,
  },
  {
    id: 'a10', topicoId: 'organizacao-administrativa', topicoNome: 'Organização Administrativa: Desconcentração e Descentralização',
    nucleo: 'desconcentração (órgãos internos) vs descentralização (novas pessoas jurídicas)',
    afirmacaoVerdadeira: 'a desconcentração distribui competências internamente dentro da mesma pessoa jurídica criando órgãos públicos (sem personalidade jurídica própria) com vínculo hierárquico; a descentralização transfere competências a outra pessoa jurídica com controle finalístico (tutela)',
    afirmacaoFalsa: 'a desconcentração cria novas pessoas jurídicas autônomas integrantes da Administração Indireta ligadas por mero controle finalístico sem hierarquia',
    distratores: [
      'órgãos públicos possuem personalidade jurídica própria e respondem diretamente com patrimônio autônomo perante terceiros',
      'a descentralização por outorga (serviços) transfere apenas a execução temporária via contrato administrativo de concessão',
      'a desconcentração extingue o controle hierárquico entre a autoridade central e o órgão desconcentrado',
    ],
    fundamento: 'Teoria do Órgão (Otto Gierke) e Decreto-Lei 200/1967', url: URL_CF,
  },
  {
    id: 'a11', topicoId: 'responsabilidade-civil-estado', topicoNome: 'Responsabilidade Civil do Estado (Art. 37, § 6º)',
    nucleo: 'teoria do risco administrativo, omissão estatal e direito de regresso',
    afirmacaoVerdadeira: 'a responsabilidade civil do Estado por atos comissivos de seus agentes é objetiva (teoria do risco administrativo, admitindo excludentes como culpa exclusiva da vítima), enquanto a ação regressiva contra o agente exige prova de dolo ou culpa (subjetiva)',
    afirmacaoFalsa: 'o Brasil adota como regra geral a teoria do risco integral no Art. 37, § 6º, de modo que o Estado não pode alegar culpa exclusiva da vítima nem caso fortuito, respondendo o agente objetivamente em regresso',
    distratores: [
      'segundo o STF (Tema 940), a vítima pode escolher ajuizar a ação indenizatória diretamente contra o agente público ou contra o Estado',
      'prestadoras de serviço público de direito privado respondem subjetivamente perante terceiros não usuários do serviço',
      'na morte de detento sob custódia estatal, aplica-se a responsabilidade subjetiva exigindo prova de negligência específica do agente',
    ],
    fundamento: 'Art. 37, § 6º, CF/88; Tema 940 STF (tese da dupla garantia) e Tema 592 STF', url: URL_CF,
  },
  {
    id: 'a12', topicoId: 'processo-administrativo-9784', topicoNome: 'Processo Administrativo Federal (Lei 9.784/1999)',
    nucleo: 'decadência administrativa de 5 anos (Art. 54) e prazos recursais',
    afirmacaoVerdadeira: 'o direito da Administração de anular atos favoráveis aos destinatários decai em 5 anos da data em que foram praticados, salvo comprovada má-fé; o prazo geral para recurso administrativo é de 10 dias',
    afirmacaoFalsa: 'a Administração pode anular atos administrativos favoráveis a qualquer tempo sem limite decadencial, mesmo presentes a boa-fé do administrado e o transcurso de mais de 5 anos',
    distratores: [
      'no processo administrativo federal é obrigatória a presença de advogado sob pena de nulidade absoluta (contrariando a SV 5 STF)',
      'o recurso administrativo tramita no máximo por cinco instâncias administrativas e exige depósito prévio de 30% do valor discutido',
      'a reformatio in pejus é expressamente proibida em recursos administrativos no âmbito da Lei 9.784/1999',
    ],
    fundamento: 'Arts. 54, 56, 59 e 64 da Lei 9.784/1999; Súmulas Vinculantes 5 e 21 do STF', url: URL_PA,
  },
  {
    id: 'a13', topicoId: 'poderes-administrativos', topicoNome: 'Poderes Administrativos e Poder de Polícia',
    nucleo: 'delegação do ciclo de polícia (STF Tema 532) e atributos do poder de polícia',
    afirmacaoVerdadeira: 'segundo o STF (Tema 532), é constitucional a delegação do poder de polícia (inclusive consentimento, fiscalização e sanção) a pessoas jurídicas de direito privado integrantes da Administração Indireta de capital social majoritariamente público que prestem serviço público exclusivo em regime não concorrencial',
    afirmacaoFalsa: 'o STF veda de forma absoluta a delegação de qualquer fase do ciclo de polícia, inclusive fiscalização e sanção, a sociedades de economia mista prestadoras de serviço público exclusivo',
    distratores: [
      'o poder de polícia judiciária é tipicamente preventivo e incide sobre bens e atividades particulares, sendo exercido por fiscais sanitários',
      'a ordem de polícia (legislação) pode ser delegada livremente a empresas privadas contratadas por terceirização',
      'a sanção de polícia administrativa tem prazo prescricional de 10 anos na esfera federal (contrariando a Lei 9.873/1999)',
    ],
    fundamento: 'Art. 78 CTN e STF RE 633.782 (Tema 532)', url: URL_CF,
  },
  {
    id: 'a14', topicoId: 'agentes-publicos-8112', topicoNome: 'Agentes Públicos e Regime Estatutário (Lei 8.112/90)',
    nucleo: 'provimento derivado (reintegração, reversão, readaptação, recondução e aproveitamento)',
    afirmacaoVerdadeira: 'reintegração é o retorno do servidor estável demitido ilegalmente (com ressarcimento integral); reversão é o retorno do aposentado (por invalidez cessada ou no interesse da Administração); recondução é o retorno do estável ao cargo anterior por inabilitação em estágio probatório ou reintegração do anterior ocupante',
    afirmacaoFalsa: 'reversão é o retorno do servidor demitido ilegalmente por decisão judicial, enquanto reintegração é o retorno do servidor colocado em disponibilidade',
    distratores: [
      'aproveitamento é o retorno do servidor aposentado voluntariamente no prazo de 5 anos por conveniência da Administração',
      'readaptação é o retorno do servidor estável ao cargo de origem quando reprovado no estágio probatório de outro cargo',
      'a ascensão e a transferência continuam válidas como formas constitucionais de provimento derivado na Lei 8.112/90 (contrariando a SV 43)',
    ],
    fundamento: 'Arts. 8º, 24, 25, 28, 29 e 30 da Lei 8.112/1990; Súmula Vinculante 43 STF', url: URL_CF,
  },
  {
    id: 'a15', topicoId: 'agentes-publicos-8112', topicoNome: 'Agentes Públicos e Regime Disciplinar (Lei 8.112/90)',
    nucleo: 'prescrição disciplinar (Art. 142, Lei 8.112/90) e limites da sindicância',
    afirmacaoVerdadeira: 'a ação disciplinar prescreve em 5 anos para demissão/cassação/destituição, em 2 anos para suspensão e em 180 dias para advertência, contados da data em que o fato se tornou conhecido; a sindicância punitiva aplica no máximo advertência ou suspensão até 30 dias',
    afirmacaoFalsa: 'o prazo prescricional para demissão na Lei 8.112/90 é de 2 anos contados da data do fato, e a sindicância pode aplicar diretamente suspensão de até 90 dias',
    distratores: [
      'a instauração de sindicância meramente investigativa interrompe definitivamente o prazo prescricional disciplinar (contrariando o STJ)',
      'quando a falta disciplinar também configurar crime, aplicam-se sempre os prazos da Lei 8.112/90 mesmo que a lei penal preveja prazo maior',
      'a absolvição criminal por insuficiência de provas vincula obrigatoriamente a esfera administrativa, impedindo a demissão',
    ],
    fundamento: 'Arts. 126, 142 e 145 da Lei 8.112/1990 e Súmula 635 STJ', url: URL_CF,
  },
  {
    id: 'a16', topicoId: 'controle-administracao', topicoNome: 'Controle da Administração Pública e Tribunais de Contas',
    nucleo: 'atribuições dos Tribunais de Contas (Art. 71 CF/88) e Súmula Vinculante 3',
    afirmacaoVerdadeira: 'o Tribunal de Contas julga as contas dos administradores e emite parecer prévio sobre as contas do Chefe do Executivo (julgadas pelo Legislativo); na sustação de contrato administrativo, a competência primária é do Poder Legislativo (Art. 71, § 1º)',
    afirmacaoFalsa: 'o Tribunal de Contas da União tem competência para julgar definitivamente as contas anuais do Presidente da República e sustar diretamente contratos administrativos sem comunicação prévia ao Congresso Nacional',
    distratores: [
      'na apreciação inicial da legalidade do ato de concessão de aposentadoria, o TCU é obrigado a assegurar contraditório prévio mesmo antes de 5 anos (contrariando SV 3 e Tema 445)',
      'os Tribunais de Contas integram organicamente o Poder Judiciário e suas decisões formam coisa julgada judicial imutável',
      'as decisões dos Tribunais de Contas das quais resulte imputação de débito ou multa não possuem eficácia de título executivo',
    ],
    fundamento: 'Art. 71, I, II, X, § 1º e § 3º, CF/88; SV 3 e Tema 445 STF', url: URL_CF,
  },
];

const CONTEXTOS_ADM = [
  'Em auditoria realizada na Secretaria de Segurança Pública',
  'Durante correição extraordinária da Corregedoria-Geral',
  'No julgamento de recurso hierárquico por comissão administrativa',
  'Em parecer normativo da Advocacia Pública estadual',
  'Na análise de edital de licitação e contrato de compras policiais',
  'Em treinamento de formação para Delegados e Investigadores',
  'Durante inspeção técnica do Tribunal de Contas competente',
  'Ao analisar impugnação apresentada por servidor público estável',
  'Em ação judicial de controle de legalidade de ato estatal',
  'Na rotina operacional da Diretoria de Administração e Finanças',
  'Em sindicância administrativa instaurada por portaria ministerial',
  'Ao revisar minuta de decreto regulamentar da Chefia do Executivo',
  'Em avaliação de risco jurídico sobre contratação direta emergencial',
  'Durante mesa técnica sobre governança e integridade pública',
  'Na apuração de responsabilidade civil por operação policial',
  'Ao examinar requerimento administrativo de particular interessado',
  'Em prova objetiva para carreiras policiais e de fiscalização',
  'Durante revisão de procedimentos internos de controle administrativo',
  'No exame de legalidade conduzido por Procuradoria Municipal',
  'Em estudo de caso sobre regime jurídico administrativo brasileiro',
];

export function gerarQuestoesConstAdmMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. COMPETÊNCIAS CONSTITUCIONAIS (28 matérias × 10 cenários × 2 formatos = 560 questões)
  for (let mIdx = 0; mIdx < MATERIAS_COMPETENCIA.length; mIdx++) {
    const m = MATERIAS_COMPETENCIA[mIdx];
    const outrosTipos = (['PRIVATIVA_UNIAO', 'CONCORRENTE', 'COMUM', 'MUNICIPAL'] as const).filter(
      (t) => t !== m.tipo
    );

    for (let cIdx = 0; cIdx < CENARIOS_COMPETENCIA.length; cIdx++) {
      const cenario = CENARIOS_COMPETENCIA[cIdx];
      const bancaMC = BANCAS_PADRAO[(mIdx + cIdx) % BANCAS_PADRAO.length];
      const ano = 2023 + ((mIdx + cIdx) % 4);

      lista.push(
        criarMC({
          id: `ca-comp-mc-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: bancaMC,
          concursoOrigem: `Treino Constitucional (${bancaMC})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'constitucional',
          topicoId: 'organizacao-estado-competencias',
          topicoNome: 'Repartição Constitucional de Competências',
          enunciado: `(${bancaMC}) Cenário federativo: ${cenario} envolvendo "${m.materia}". À luz da Constituição Federal de 1988, qual é o enquadramento constitucional correto dessa competência?`,
          corretaTexto: LABEL_TIPO[m.tipo],
          corretaJust: `Nos termos do ${m.artigo}, trata-se de ${LABEL_TIPO[m.tipo].toLowerCase()}. ${m.regraDelegacao}`,
          distratores: outrosTipos.map((t) => ({
            texto: LABEL_TIPO[t],
            just: `Incorreta: a matéria "${m.materia}" não pertence a essa esfera, mas ao ${m.artigo}.`,
          })),
          explicacao: `Fundamento expresso no ${m.artigo}. ${m.regraDelegacao}`,
          conceitoChave: `Repartição de competências: ${m.artigo}`,
          armadilha: 'Confundir competência privativa da União (Art. 22) com concorrente (Art. 24) ou material comum (Art. 23).',
          estrategia: 'Identifique se o verbo indica legislar (Arts. 22/24/30) ou executar/cuidar/proteger (Art. 23 comum).',
          dificuldade: 'Médio',
          fonteUrl: URL_CF,
          fonteNome: `CF/88 — ${m.artigo}`,
        })
      );

      // Item Certo/Errado alternado 50/50
      const ehCerto = (mIdx + cIdx) % 2 === 0;
      const tipoErrado = outrosTipos[(mIdx + cIdx) % outrosTipos.length];
      const bancaCE = cIdx % 3 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(mIdx * 3 + cIdx) % BANCAS_PADRAO.length];
      lista.push(
        criarCE({
          id: `ca-comp-ce-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: bancaCE,
          concursoOrigem: `Julgamento Federativo (${bancaCE})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'constitucional',
          topicoId: 'organizacao-estado-competencias',
          topicoNome: 'Repartição Constitucional de Competências',
          enunciado: `Julgue o item no contexto em que ${cenario.toLowerCase()}: conforme a CF/88, a atribuição relativa a "${m.materia}" enquadra-se como ${LABEL_TIPO[ehCerto ? m.tipo : tipoErrado].toLowerCase()}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `O ${m.artigo} classifica "${m.materia}" como ${LABEL_TIPO[m.tipo].toLowerCase()}. ${m.regraDelegacao}`,
          justC: ehCerto ? `CORRETA. Corresponde exatamente ao ${m.artigo}.` : `INCORRETA. Na CF/88 (${m.artigo}), trata-se de ${LABEL_TIPO[m.tipo].toLowerCase()}.`,
          justE: ehCerto ? `INCORRETA. A assertiva reproduz fielmente o ${m.artigo}.` : `CORRETA. O item trocou a classificação constitucional do ${m.artigo}.`,
          conceitoChave: `Competências CF/88 (${m.artigo})`,
          armadilha: 'Troca sutil entre privativa da União (Art. 22), concorrente (Art. 24) e comum (Art. 23).',
          estrategia: 'Memorize pares clássicos de pegadinha: trânsito (22) vs educação p/ trânsito (23); direito processual (22) vs procedimentos (24); seguridade (22) vs previdência (24).',
          dificuldade: 'Médio',
          fonteUrl: URL_CF,
          fonteNome: `CF/88 — ${m.artigo}`,
        })
      );
    }
  }

  // 2. REMÉDIOS CONSTITUCIONAIS, ART. 5º E ART. 144 (12 casos × 10 bancas × 2 = 240 questões)
  const contextosRemedio = [
    'Em plantão judiciário criminal e constitucional',
    'Na análise de caso prático pela Defensoria Pública',
    'Em consulta jurídica submetida ao Ministério Público',
    'Durante exame de legalidade na Corregedoria de Polícia',
    'Em recurso constitucional apreciado por Tribunal de Justiça',
    'Na capacitação operacional de agentes de segurança pública',
    'Ao avaliar medida judicial urgente impetrada por advogado',
    'Em simulado intensivo de Direito Constitucional Policial',
    'Durante despacho saneador de juízo federal competente',
    'Na revisão jurisprudencial de garantias fundamentais do STF',
  ];

  for (let rIdx = 0; rIdx < CASOS_REMEDIOS.length; rIdx++) {
    const r = CASOS_REMEDIOS[rIdx];
    for (let k = 0; k < contextosRemedio.length; k++) {
      const banca = BANCAS_PADRAO[(rIdx + k) % BANCAS_PADRAO.length];
      const ano = 2023 + ((rIdx + k) % 4);
      const erradaFoco = r.distratores[k % r.distratores.length];
      const analiseRemedio = `No recorte "${contextosRemedio[k]}", a solução correta deve ser distinguida da tese inadequada "${erradaFoco}". O ponto decisivo é reconhecer o bem jurídico efetivamente vulnerado e aplicar ${r.fundamento} com o detalhe operacional: ${r.detalheChave}`;

      lista.push(
        criarMC({
          id: `ca-rem-mc-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca,
          concursoOrigem: `Constitucional Prático (${banca})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'constitucional',
          topicoId: 'direitos-garantias-art5',
          topicoNome: 'Direitos Fundamentais, Remédios e Segurança Pública',
          enunciado: `(${banca}) ${contextosRemedio[k]}, verifica-se situação em que ${r.situacao}. Conforme a Constituição Federal e a jurisprudência do STF/STJ, qual é a solução jurídica adequada?`,
          corretaTexto: r.remedioCorreto,
          corretaJust: `Conforme ${r.fundamento}: ${r.detalheChave}`,
          distratores: r.distratores.map((d) => ({
            texto: d,
            just: `Não se aplica ao caso narrado. O fundamento correto é ${r.fundamento}.`,
          })),
          explicacao: `${r.fundamento}. ${r.detalheChave} ${analiseRemedio}`,
          conceitoChave: r.fundamento,
          armadilha: 'Confundir cabimento de HC, HD, MS, MI e Ação Popular ou flexibilizar a reserva de jurisdição domiciliar.',
          estrategia: 'Identifique o bem jurídico violado: locomoção (HC), dado pessoal/recusa (HD), direito líquido e certo residual (MS), omissão normativa (MI), patrimônio público por cidadão (AP).',
          dificuldade: 'Médio',
          fonteUrl: URL_CF,
          fonteNome: r.fundamento,
        })
      );

      const ehCerto = (rIdx + k) % 2 === 0;
      const errada = r.distratores[k % r.distratores.length];
      lista.push(
        criarCE({
          id: `ca-rem-ce-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: k % 2 === 0 ? 'CEBRASPE / CESPE' : banca,
          concursoOrigem: `Julgamento Constitucional (${banca})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'constitucional',
          topicoId: 'direitos-garantias-art5',
          topicoNome: 'Direitos Fundamentais, Remédios e Segurança Pública',
          enunciado: `${contextosRemedio[k]}, considerando hipótese em que ${r.situacao}, julgue a conclusão: "${ehCerto ? r.remedioCorreto : errada}".`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${r.fundamento}. ${r.detalheChave} ${analiseRemedio}`,
          justC: ehCerto ? `CORRETA. Alinhada ao ${r.fundamento}.` : `INCORRETA. A conclusão correta é: ${r.remedioCorreto}.`,
          justE: ehCerto ? `INCORRETA. A assertiva está correta segundo o ${r.fundamento}.` : `CORRETA. O item apresenta remédio ou tese inadequada ao caso.`,
          conceitoChave: r.fundamento,
          armadilha: 'Trocar o remédio constitucional adequado ou ignorar súmula do STF/STJ.',
          estrategia: 'Verifique primeiro se há ameaça à locomoção, recusa de dados pessoais, omissão legislativa ou lesão ao patrimônio público.',
          dificuldade: 'Médio',
          fonteUrl: URL_CF,
          fonteNome: r.fundamento,
        })
      );
    }
  }

  // 3. NACIONALIDADE (ART. 12 §3º) E IDADES DE ELEGIBILIDADE (ART. 14 §3º) (18 cargos × 16 perfis = 288 questões)
  const perfisCandidato = [
    { nome: 'Lucas', idade: 18, status: 'nato' as const },
    { nome: 'Mariana', idade: 19, status: 'naturalizado' as const },
    { nome: 'Rafael', idade: 21, status: 'nato' as const },
    { nome: 'Camila', idade: 22, status: 'naturalizado' as const },
    { nome: 'Thiago', idade: 25, status: 'nato' as const },
    { nome: 'Beatriz', idade: 29, status: 'naturalizado' as const },
    { nome: 'Gustavo', idade: 30, status: 'nato' as const },
    { nome: 'Fernanda', idade: 31, status: 'naturalizado' as const },
    { nome: 'Eduardo', idade: 34, status: 'nato' as const },
    { nome: 'Juliana', idade: 34, status: 'naturalizado' as const },
    { nome: 'Henrique', idade: 35, status: 'nato' as const },
    { nome: 'Patrícia', idade: 36, status: 'naturalizado' as const },
    { nome: 'Rodrigo', idade: 40, status: 'nato' as const },
    { nome: 'Larissa', idade: 42, status: 'naturalizado' as const },
    { nome: 'Marcelo', idade: 45, status: 'nato' as const },
    { nome: 'Aline', idade: 50, status: 'naturalizado' as const },
  ];

  for (let i = 0; i < CARGOS_NATO.length; i++) {
    const cg = CARGOS_NATO[i];
    for (let j = 0; j < perfisCandidato.length; j++) {
      const pf = perfisCandidato[j];
      const atendeNac = !cg.privativoNato || pf.status === 'nato';
      const atendeIdade = pf.idade >= cg.idadeMin;
      const podeOcupar = atendeNac && atendeIdade;
      const banca = BANCAS_PADRAO[(i + j) % BANCAS_PADRAO.length];
      const ano = 2024 + ((i + j) % 3);

      const motivoCorreto = podeOcupar
        ? `Pode ocupar o cargo de ${cg.cargo}, pois preenche tanto o requisito de nacionalidade quanto a idade mínima (${cg.idadeMin} anos)`
        : !atendeNac && !atendeIdade
          ? `Não pode ocupar o cargo por dois impedimentos: é privativo de brasileiro nato (Art. 12, § 3º) e exige idade mínima de ${cg.idadeMin} anos`
          : !atendeNac
            ? `Não pode ocupar o cargo, pois trata-se de cargo privativo de brasileiro nato (Art. 12, § 3º, CF/88)`
            : `Não pode ocupar o cargo por insuficiência etária, pois a CF/88 exige idade mínima de ${cg.idadeMin} anos`;

      if ((i + j) % 2 === 0) {
        const todasOpcoes = [
          `Pode ocupar o cargo de ${cg.cargo}, pois preenche tanto o requisito de nacionalidade quanto a idade mínima (${cg.idadeMin} anos)`,
          `Não pode ocupar o cargo, pois trata-se de cargo privativo de brasileiro nato (Art. 12, § 3º, CF/88)`,
          `Não pode ocupar o cargo por insuficiência etária, pois a CF/88 exige idade mínima de ${cg.idadeMin} anos`,
          `Não pode ocupar o cargo por dois impedimentos: é privativo de brasileiro nato (Art. 12, § 3º) e exige idade mínima de ${cg.idadeMin} anos`,
          `Pode ocupar o cargo apenas mediante autorização especial do Congresso Nacional por maioria absoluta`,
        ].filter((op) => op !== motivoCorreto);

        lista.push(
          criarMC({
            id: `ca-nac-mc-${seq++}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca,
            concursoOrigem: `Nacionalidade e Elegibilidade (${banca})`,
            cargoOrigem: 'Carreiras Policiais e Trânsito',
            ano,
            numeroOriginal: seq,
            disciplinaId: 'constitucional',
            topicoId: 'nacionalidade-direitos-politicos',
            topicoNome: 'Nacionalidade (Art. 12) e Direitos Políticos (Art. 14)',
            enunciado: `(${banca}) ${pf.nome}, brasileiro(a) ${pf.status} com ${pf.idade} anos completos e em pleno gozo dos direitos políticos, pretende investir-se no cargo de ${cg.cargo}. Segundo a CF/88, assinale a alternativa correta:`,
            corretaTexto: motivoCorreto,
            corretaJust: `${cg.obs}. Perfil avaliado: ${pf.status}, ${pf.idade} anos (mínimo ${cg.idadeMin}).`,
            distratores: todasOpcoes.slice(0, 3).map((d) => ({
              texto: d,
              just: `Incorreta segundo o regime constitucional do cargo (${cg.obs}).`,
            })),
            explicacao: `${cg.obs}. ${motivoCorreto}.`,
            conceitoChave: 'Mnemônico MP3.COM (cargos privativos de nato) e tabela 35-30-21-18 anos.',
            armadilha: 'Confundir Senador/Deputado comum (admite naturalizado) com Presidente das Casas (privativo de nato) ou errar a idade mínima.',
            estrategia: 'Cheque primeiro o MP3.COM (Min. STF, Pres/Vice, Pres Câmara, Pres Senado, Carreira Diplomática, Oficial FA, Min Defesa) e depois a idade 35/30/21/18.',
            dificuldade: 'Fácil',
            fonteUrl: URL_CF,
            fonteNome: 'CF/88 — Arts. 12, § 3º e 14, § 3º, VI',
          })
        );
      } else {
        // Garantir equilíbrio C/E alternando afirmação de aptidão
        const afirmaQuePode = (i * 3 + j) % 2 === 0;
        const gabarito: 'C' | 'E' = afirmaQuePode === podeOcupar ? 'C' : 'E';
        lista.push(
          criarCE({
            id: `ca-nac-ce-${seq++}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca: j % 3 === 0 ? 'CEBRASPE / CESPE' : banca,
            concursoOrigem: `Julgamento Nacionalidade (${banca})`,
            cargoOrigem: 'Carreiras Policiais e Trânsito',
            ano,
            numeroOriginal: seq,
            disciplinaId: 'constitucional',
            topicoId: 'nacionalidade-direitos-politicos',
            topicoNome: 'Nacionalidade (Art. 12) e Direitos Políticos (Art. 14)',
            enunciado: `Considere que ${pf.nome}, brasileiro(a) ${pf.status} de ${pf.idade} anos completos e em pleno exercício dos direitos políticos, almeja o cargo de ${cg.cargo}. Nessa situação, à luz dos requisitos de nacionalidade e idade mínima da CF/88, ${pf.nome} ${afirmaQuePode ? 'atende plenamente às exigências constitucionais para ocupar o referido cargo' : 'encontra impedimento constitucional expresso para ocupar o referido cargo'}.`,
            gabarito,
            explicacao: `${cg.obs}. Resultado real: ${motivoCorreto}.`,
            justC: gabarito === 'C' ? `CORRETA. ${motivoCorreto}.` : `INCORRETA. ${motivoCorreto}.`,
            justE: gabarito === 'E' ? `CORRETA. ${motivoCorreto}.` : `INCORRETA. ${motivoCorreto}.`,
            conceitoChave: 'Art. 12, § 3º (MP3.COM) e Art. 14, § 3º, VI, CF/88',
            armadilha: 'Ignorar um dos dois filtros simultâneos (nacionalidade nata + idade mínima).',
            estrategia: 'Teste separadamente: (1) exige nato? (2) idade >= mínimo? Ambos precisam ser satisfeitos.',
            dificuldade: 'Fácil',
            fonteUrl: URL_CF,
            fonteNome: 'CF/88 — Arts. 12 e 14',
          })
        );
      }
    }
  }

  // 4. DIREITO ADMINISTRATIVO MASSIVO (16 regras × 20 contextos × 2 formatos = 640 questões)
  for (let aIdx = 0; aIdx < REGRAS_ADM.length; aIdx++) {
    const r = REGRAS_ADM[aIdx];
    for (let cIdx = 0; cIdx < CONTEXTOS_ADM.length; cIdx++) {
      const ctx = CONTEXTOS_ADM[cIdx];
      const banca = BANCAS_PADRAO[(aIdx + cIdx) % BANCAS_PADRAO.length];
      const ano = 2023 + ((aIdx + cIdx) % 4);
      const alvo = aIdx % 3 === 0 ? TODAS_CARREIRAS : TODAS_POLICIAS;

      const distratorAdm = r.distratores[cIdx % r.distratores.length];
      const analiseAdm = `No recorte "${ctx}", contraste a regra correta com a formulação errada "${r.afirmacaoFalsa}" e com o distrator prioritário "${distratorAdm}". A solução depende de aplicar literalmente ${r.fundamento}, observando reformas e exceções.`;

      lista.push(
        criarMC({
          id: `ca-adm-mc-${seq++}`,
          concursoAlvo: alvo,
          banca,
          concursoOrigem: `Direito Administrativo (${banca})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'dir-administrativo',
          topicoId: r.topicoId,
          topicoNome: r.topicoNome,
          enunciado: `(${banca}) ${ctx}, surge controvérsia jurídica acerca de ${r.nucleo}. Considerando a legislação vigente e a jurisprudência dos Tribunais Superiores, assinale a alternativa correta:`,
          corretaTexto: r.afirmacaoVerdadeira.charAt(0).toUpperCase() + r.afirmacaoVerdadeira.slice(1) + '.',
          corretaJust: `Correta nos termos de ${r.fundamento}.`,
          distratores: r.distratores.map((d) => ({
            texto: d.charAt(0).toUpperCase() + d.slice(1) + '.',
            just: `Contraria diretamente ${r.fundamento}.`,
          })),
          explicacao: `Regra vigente (${r.fundamento}): ${r.afirmacaoVerdadeira}. ${analiseAdm}`,
          conceitoChave: r.fundamento,
          armadilha: 'Pegadinha clássica de inversão de requisitos legais ou uso de redação anterior a 2021 (Lei 14.133/21 e Lei 14.230/21).',
          estrategia: 'Elimine imediatamente assertivas que falem em improbidade culposa, tomada de preços/convite ou revogação judicial de mérito.',
          dificuldade: 'Médio',
          fonteUrl: r.url,
          fonteNome: r.fundamento,
        })
      );

      const ehCerto = (aIdx + cIdx) % 2 === 0;
      lista.push(
        criarCE({
          id: `ca-adm-ce-${seq++}`,
          concursoAlvo: alvo,
          banca: cIdx % 2 === 0 ? 'CEBRASPE / CESPE' : banca,
          concursoOrigem: `Julgamento Administrativo (${banca})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'dir-administrativo',
          topicoId: r.topicoId,
          topicoNome: r.topicoNome,
          enunciado: `${ctx}, acerca de ${r.nucleo}, julgue o item a seguir: ${ehCerto ? r.afirmacaoVerdadeira : r.afirmacaoFalsa}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `Conforme ${r.fundamento}, ${r.afirmacaoVerdadeira}. ${analiseAdm}`,
          justC: ehCerto ? `CORRETA. Reproduz fielmente ${r.fundamento}.` : `INCORRETA. O enunciado inverte a regra vigente em ${r.fundamento}.`,
          justE: ehCerto ? `INCORRETA. A assertiva está em perfeita consonância com ${r.fundamento}.` : `CORRETA. O item apresenta erro técnico grave frente a ${r.fundamento}.`,
          conceitoChave: r.fundamento,
          armadilha: 'Inversão de prazos, elementos vinculados/discricionários ou legislação revogada.',
          estrategia: 'Atenção redobrada às reformas de 2021 (Leis 14.133/21 e 14.230/21) e às teses vinculantes do STF.',
          dificuldade: 'Médio',
          fonteUrl: r.url,
          fonteNome: r.fundamento,
        })
      );
    }
  }

  return lista;
}
