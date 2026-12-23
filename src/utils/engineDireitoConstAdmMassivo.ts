import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_CARREIRAS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_CF = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';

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

const VARIACOES_COMPETENCIA = 10;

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

export function gerarQuestoesConstAdmMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. COMPETÊNCIAS CONSTITUCIONAIS (28 matérias × 10 cenários × 2 formatos = 560 questões)
  for (let mIdx = 0; mIdx < MATERIAS_COMPETENCIA.length; mIdx++) {
    const m = MATERIAS_COMPETENCIA[mIdx];
    const outrosTipos = (['PRIVATIVA_UNIAO', 'CONCORRENTE', 'COMUM', 'MUNICIPAL'] as const).filter(
      (t) => t !== m.tipo
    );

    for (let cIdx = 0; cIdx < VARIACOES_COMPETENCIA; cIdx++) {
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
          enunciado: `Segundo a Constituição Federal de 1988, a competência relativa a "${m.materia}" é classificada como:`,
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
          enunciado: `Segundo a Constituição Federal de 1988, a competência relativa a "${m.materia}" é classificada como ${LABEL_TIPO[ehCerto ? m.tipo : tipoErrado].toLowerCase()}.`,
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
  const variacoesRemedio = 10;

  for (let rIdx = 0; rIdx < CASOS_REMEDIOS.length; rIdx++) {
    const r = CASOS_REMEDIOS[rIdx];
    for (let k = 0; k < variacoesRemedio; k++) {
      const banca = BANCAS_PADRAO[(rIdx + k) % BANCAS_PADRAO.length];
      const ano = 2023 + ((rIdx + k) % 4);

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
          enunciado: `Considere a seguinte situação: ${r.situacao}. Segundo a Constituição Federal e a jurisprudência do STF e do STJ, qual é a solução adequada?`,
          corretaTexto: r.remedioCorreto,
          corretaJust: `Conforme ${r.fundamento}: ${r.detalheChave}`,
          distratores: r.distratores.map((d) => ({
            texto: d,
            just: `Não se aplica ao caso narrado. O fundamento correto é ${r.fundamento}.`,
          })),
          explicacao: `${r.fundamento}. ${r.detalheChave}`,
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
          enunciado: `Considere a seguinte situação: ${r.situacao}. Julgue a conclusão: "${ehCerto ? r.remedioCorreto : errada}".`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${r.fundamento}. ${r.detalheChave}`,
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
            enunciado: `${pf.nome} tem ${pf.idade} anos completos, nacionalidade brasileira (${pf.status}) e pleno gozo dos direitos políticos e pretende investir-se no cargo de ${cg.cargo}. Segundo a CF/88, assinale a alternativa correta:`,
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
            enunciado: `Considere que ${pf.nome}, com ${pf.idade} anos completos, nacionalidade brasileira (${pf.status}) e pleno exercício dos direitos políticos, pretende o cargo de ${cg.cargo}. Nessa situação, à luz dos requisitos de nacionalidade e idade mínima da CF/88, ${pf.nome} ${afirmaQuePode ? 'atende plenamente às exigências constitucionais para ocupar o referido cargo' : 'encontra impedimento constitucional expresso para ocupar o referido cargo'}.`,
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

  return lista;
}
