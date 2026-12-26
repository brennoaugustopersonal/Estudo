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
  { id: 'c01', materia: 'direito civil, comercial, penal, processual, eleitoral e do trabalho', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, I, CF/88', regraDelegacao: 'Lei complementar federal pode autorizar os Estados a legislar sobre questões específicas (Art. 22, parágrafo único).' },
  { id: 'c02', materia: 'trânsito e transporte', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XI, CF/88', regraDelegacao: 'Competência privativa da União; Estados só atuam sobre questão específica mediante lei complementar federal.' },
  { id: 'c03', materia: 'nacionalidade, cidadania e naturalização', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XIII, CF/88', regraDelegacao: 'Só a União legisla. Lei complementar pode autorizar os Estados a tratar de questões específicas (art. 22, parágrafo único).' },
  { id: 'c04', materia: 'desapropriação', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, II, CF/88', regraDelegacao: 'Legislar sobre desapropriação é privativo da União (embora todos os entes possam declarar utilidade pública e executar).' },
  { id: 'c05', materia: 'requisições civis e militares em caso de iminente perigo e em tempo de guerra', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, III, CF/88', regraDelegacao: 'Matéria legislativa privativa da União (Art. 22, III).' },
  { id: 'c06', materia: 'águas, energia, informática, telecomunicações e radiodifusão', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, IV, CF/88', regraDelegacao: 'Competência legislativa privativa da União.' },
  { id: 'c07', materia: 'serviço postal e sistema monetário', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, V e VI, CF/88', regraDelegacao: 'Competência legislativa privativa da União.' },
  { id: 'c08', materia: 'seguridade social', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XXIII, CF/88', regraDelegacao: 'Seguridade social é privativa da União (Art. 22, XXIII); previdência social é concorrente (Art. 24, XII).' },
  { id: 'c09', materia: 'normas gerais de organização, efetivos, material bélico, garantias e convocação das polícias militares e dos corpos de bombeiros militares', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XXI, CF/88', regraDelegacao: 'Privativa da União editar normas gerais das PMs e CBMs.' },
  { id: 'c10', materia: 'normas gerais de licitação e contratação para administrações públicas diretas, autárquicas e fundacionais', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XXVII, CF/88', regraDelegacao: 'União edita normas gerais (Lei 14.133/21); Estados e Municípios editam normas específicas.' },
  { id: 'c11', materia: 'registros públicos e sistemas de consórcios e sorteios', tipo: 'PRIVATIVA_UNIAO', artigo: 'Art. 22, XX e XXV, CF/88', regraDelegacao: 'Competência legislativa privativa da União (Súmula Vinculante 2 sobre bingos/sorteios).' },
  { id: 'c12', materia: 'direito tributário, financeiro, penitenciário, econômico e urbanístico', tipo: 'CONCORRENTE', artigo: 'Art. 24, I, CF/88', regraDelegacao: 'União edita normas gerais; Estados e DF exercem competência suplementar (ou plena na ausência de lei federal).' },
  { id: 'c13', materia: 'juntas comerciais e custas dos serviços forenses', tipo: 'CONCORRENTE', artigo: 'Art. 24, III e IV, CF/88', regraDelegacao: 'Competência legislativa concorrente entre União, Estados e DF.' },
  { id: 'c14', materia: 'produção e consumo e responsabilidade por dano ao meio ambiente e ao consumidor', tipo: 'CONCORRENTE', artigo: 'Art. 24, V e VIII, CF/88', regraDelegacao: 'União fixa normas gerais; Estados/DF suplementam; superveniência de lei federal suspende eficácia da estadual no que for contrária.' },
  { id: 'c15', materia: 'florestas, caça, pesca, fauna, conservação da natureza e proteção do meio ambiente', tipo: 'CONCORRENTE', artigo: 'Art. 24, VI, CF/88', regraDelegacao: 'Competência legislativa concorrente (Art. 24, VI).' },
  { id: 'c16', materia: 'procedimentos em matéria processual', tipo: 'CONCORRENTE', artigo: 'Art. 24, XI, CF/88', regraDelegacao: 'Atenção à pegadinha: direito processual é privativo da União (Art. 22, I); procedimentos em matéria processual são concorrentes (Art. 24, XI).' },
  { id: 'c17', materia: 'previdência social, proteção e defesa da saúde', tipo: 'CONCORRENTE', artigo: 'Art. 24, XII, CF/88', regraDelegacao: 'Previdência social é concorrente (Art. 24, XII), enquanto seguridade social é privativa da União (Art. 22, XXIII).' },
  { id: 'c18', materia: 'organização, garantias, direitos e deveres das polícias civis', tipo: 'CONCORRENTE', artigo: 'Art. 24, XVI, CF/88', regraDelegacao: 'As polícias civis estão na competência concorrente (art. 24, XVI). As normas gerais das polícias militares e dos bombeiros são privativas da União (art. 22, XXI). A EC 142/2026 também pôs segurança pública e defesa social no rol concorrente (art. 24, XVII).' },
  { id: 'c19', materia: 'educação, cultura, ensino, desporto, ciência, tecnologia e inovação', tipo: 'CONCORRENTE', artigo: 'Art. 24, IX, CF/88', regraDelegacao: 'Diretrizes e bases da educação são privativas da União (Art. 22, XXIV); educação/ensino em geral é concorrente (Art. 24, IX).' },
  { id: 'c20', materia: 'zelar pela guarda da Constituição, das leis e das instituições democráticas e conservar o patrimônio público', tipo: 'COMUM', artigo: 'Art. 23, I, CF/88', regraDelegacao: 'Competência material/administrativa comum de União, Estados, DF e Municípios.' },
  { id: 'c21', materia: 'cuidar da saúde e assistência pública, da proteção e garantia das pessoas com deficiência', tipo: 'COMUM', artigo: 'Art. 23, II, CF/88', regraDelegacao: 'Competência administrativa comum de todos os entes federativos.' },
  { id: 'c22', materia: 'proteger o meio ambiente e combater a poluição em qualquer de suas formas', tipo: 'COMUM', artigo: 'Art. 23, VI, CF/88', regraDelegacao: 'Competência material comum a União, Estados, DF e Municípios (LC 140/2011).' },
  { id: 'c23', materia: 'estabelecer e implantar política de educação para a segurança do trânsito', tipo: 'COMUM', artigo: 'Art. 23, XII, CF/88', regraDelegacao: 'Atenção à pegadinha: legislar sobre trânsito é privativo da União (Art. 22, XI), mas política de educação para segurança do trânsito é comum (Art. 23, XII).' },
  { id: 'c24', materia: 'combater as causas da pobreza e os fatores de marginalização, promovendo a integração social', tipo: 'COMUM', artigo: 'Art. 23, X, CF/88', regraDelegacao: 'Competência administrativa comum (Art. 23, X).' },
  { id: 'c25', materia: 'legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber', tipo: 'MUNICIPAL', artigo: 'Art. 30, I e II, CF/88', regraDelegacao: 'Competência legislativa própria dos Municípios (Art. 30, I e II).' },
  { id: 'c26', materia: 'organizar e prestar, diretamente ou sob concessão ou permissão, o transporte coletivo de caráter essencial no âmbito local', tipo: 'MUNICIPAL', artigo: 'Art. 30, V, CF/88', regraDelegacao: 'Competência expressa dos Municípios (Art. 30, V).' },
  { id: 'c27', materia: 'promover o adequado ordenamento territorial, mediante planejamento e controle do uso, do parcelamento e da ocupação do solo urbano', tipo: 'MUNICIPAL', artigo: 'Art. 30, VIII, CF/88', regraDelegacao: 'Competência municipal (Plano Diretor obrigatório acima de 20 mil habitantes).' },
  { id: 'c28', materia: 'constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações', tipo: 'MUNICIPAL', artigo: 'Art. 144, § 8º, CF/88', regraDelegacao: 'O STF admite que as guardas façam policiamento ostensivo e comunitário (Tema 656). A EC 142/2026 também permite ao Município criar polícia municipal, nas condições do § 8º-A.' },
];

const VARIACOES_COMPETENCIA = 10;

const minuscula = (texto: string) => texto.charAt(0).toLowerCase() + texto.slice(1);

const LABEL_TIPO: Record<MateriaCompetencia['tipo'], string> = {
  PRIVATIVA_UNIAO: 'Competência legislativa privativa da União (delegável em questão específica via lei complementar)',
  CONCORRENTE: 'Competência legislativa concorrente entre União (normas gerais), Estados e DF (suplementar)',
  COMUM: 'Competência administrativa/material comum à União, Estados, DF e Municípios',
  MUNICIPAL: 'Competência constitucional própria dos Municípios',
};

/** Por que cada esfera não serve, conforme a esfera certa. */
const MOTIVO_COMPETENCIA: Record<MateriaCompetencia['tipo'], Partial<Record<MateriaCompetencia['tipo'], string>>> = {
  PRIVATIVA_UNIAO: {
    CONCORRENTE: 'Nesta matéria, os Estados não legislam em conjunto com a União.',
    COMUM: 'A competência comum é de executar, e aqui se trata de legislar.',
    MUNICIPAL: 'A matéria é nacional, e não assunto de interesse local.',
  },
  CONCORRENTE: {
    PRIVATIVA_UNIAO: 'Os Estados e o DF também legislam, para suplementar as normas gerais da União.',
    COMUM: 'A competência comum é de executar, e aqui se trata de legislar.',
    MUNICIPAL: 'O art. 24 cita União, Estados e DF; o Município não está na lista.',
  },
  COMUM: {
    PRIVATIVA_UNIAO: 'O art. 22 trata de legislar; aqui a tarefa é de execução.',
    CONCORRENTE: 'O art. 24 trata de legislar; aqui a tarefa é de execução.',
    MUNICIPAL: 'A tarefa cabe também à União, aos Estados e ao DF.',
  },
  MUNICIPAL: {
    PRIVATIVA_UNIAO: 'A Constituição entrega esta tarefa ao Município, e não à União.',
    CONCORRENTE: 'O art. 24 cita União, Estados e DF, sem o Município.',
    COMUM: 'A Constituição não divide esta tarefa entre todos os entes.',
  },
};

interface CasoRemedio {
  id: string;
  situacao: string;
  remedioCorreto: string;
  fundamento: string;
  detalheChave: string;
  /** Cada alternativa errada com o motivo do erro. */
  distratores: [texto: string, motivo: string][];
  /** Quando o caso não é de escolha do remédio constitucional. */
  armadilha?: string;
  estrategia?: string;
}

const CASOS_REMEDIOS: CasoRemedio[] = [
  {
    id: 'r01',
    situacao: 'uma pessoa está ameaçada de prisão ilegal em inquérito sem justa causa',
    remedioCorreto: 'Cabe habeas corpus preventivo',
    fundamento: 'Art. 5º, LXVIII e LXXVII, da CF/88',
    detalheChave: 'O habeas corpus protege a liberdade de locomoção, inclusive contra simples ameaça. É gratuito, e qualquer pessoa pode impetrá-lo, sem advogado.',
    distratores: [
      ['Cabe mandado de segurança preventivo', 'O mandado de segurança só protege direito não amparado por habeas corpus ou habeas data. Aqui, o direito é a liberdade de locomoção.'],
      ['Cabe habeas data', 'O habeas data serve para conhecer ou corrigir informações pessoais, não para evitar prisão.'],
      ['Cabe ação popular', 'A ação popular protege o patrimônio público, a moralidade administrativa, o meio ambiente e o patrimônio histórico e cultural.'],
    ],
  },
  {
    id: 'r02',
    situacao: 'uma candidata aprovada dentro das vagas do edital não foi nomeada até o fim da validade do concurso, e tem todos os documentos que provam isso',
    remedioCorreto: 'Cabe mandado de segurança',
    fundamento: 'Art. 5º, LXIX, da CF/88 e Lei 12.016/2009',
    detalheChave: 'O direito é líquido e certo, com prova já pronta, e não envolve locomoção nem dados pessoais. O prazo é de 120 dias, contados da ciência do ato.',
    distratores: [
      ['Cabe habeas corpus', 'O habeas corpus protege apenas a liberdade de locomoção.'],
      ['Cabe mandado de injunção', 'O mandado de injunção supre a falta de norma regulamentadora. Aqui a norma existe e foi descumprida.'],
      ['Cabe habeas data', 'A candidata não busca informação pessoal nem correção de registro.'],
    ],
  },
  {
    id: 'r03',
    situacao: 'um órgão público se recusa a corrigir dado errado sobre um cidadão no banco de dados que mantém',
    remedioCorreto: 'Cabe habeas data',
    fundamento: 'Art. 5º, LXXII e LXXVII, da CF/88, Lei 9.507/1997 e Súmula 2 do STJ',
    detalheChave: 'O habeas data garante o acesso e a correção de dados pessoais em registros públicos ou de caráter público. É gratuito e exige recusa anterior da via administrativa.',
    distratores: [
      ['Cabe mandado de segurança', 'O mandado de segurança é residual: não cabe quando o direito é protegido por habeas data.'],
      ['Cabe habeas corpus', 'Não há ameaça à liberdade de locomoção.'],
      ['Cabe mandado de injunção', 'Não falta norma: a Lei 9.507/1997 já regula a correção dos dados.'],
    ],
  },
  {
    id: 'r04',
    situacao: 'uma categoria não consegue exercer direito previsto na Constituição porque a lei que o regulamenta nunca foi feita',
    remedioCorreto: 'Cabe mandado de injunção',
    fundamento: 'Art. 5º, LXXI, da CF/88 e Lei 13.300/2016',
    detalheChave: 'O mandado de injunção, individual ou coletivo, cabe quando a falta de norma regulamentadora inviabiliza o exercício do direito.',
    distratores: [
      ['Cabe mandado de segurança coletivo', 'O mandado de segurança combate ato ilegal de autoridade. O problema aqui é a ausência da lei.'],
      ['Cabe ação popular', 'A ação popular anula ato lesivo ao patrimônio público ou à moralidade. Não supre omissão de lei.'],
      ['Cabe habeas data', 'O habeas data trata de informações pessoais, não de falta de lei.'],
    ],
  },
  {
    id: 'r05',
    situacao: 'uma eleitora quer anular contrato superfaturado de uma prefeitura',
    remedioCorreto: 'Cabe ação popular',
    fundamento: 'Art. 5º, LXXIII, da CF/88 e Lei 4.717/1965',
    detalheChave: 'Só o cidadão pode propor a ação popular. Ele fica isento de custas e do ônus da sucumbência, salvo comprovada má-fé. Pessoa jurídica não tem essa legitimidade (Súmula 365 do STF).',
    distratores: [
      ['Cabe mandado de segurança coletivo', 'Um cidadão, sozinho, não tem legitimidade para o mandado de segurança coletivo.'],
      ['Cabe ação direta de inconstitucionalidade', 'O cidadão não está entre os legitimados do art. 103 da Constituição.'],
      ['Cabe habeas data', 'O habeas data trata de informações pessoais, não da anulação de contratos.'],
    ],
  },
  {
    id: 'r06',
    situacao: 'uma associação criada há 18 meses quer defender direito líquido e certo de seus associados contra portaria ilegal',
    remedioCorreto: 'Cabe mandado de segurança coletivo',
    fundamento: 'Art. 5º, LXX, b, da CF/88 e Súmulas 629 e 630 do STF',
    detalheChave: 'A associação precisa estar constituída e funcionando há pelo menos um ano, e não depende de autorização dos associados para impetrar.',
    distratores: [
      ['Não cabe mandado de segurança coletivo, pois a associação precisa de três anos de funcionamento', 'A Constituição exige pelo menos um ano, e a associação já tem 18 meses.'],
      ['Cabe mandado de segurança coletivo, desde que cada associado autorize por escrito', 'A Súmula 629 do STF dispensa a autorização dos associados.'],
      ['Cabe ação popular em nome da associação', 'Pessoa jurídica não tem legitimidade para propor ação popular (Súmula 365 do STF).'],
    ],
  },
  {
    id: 'r07',
    situacao: 'um militar é punido com prisão disciplinar por autoridade sem competência para isso',
    remedioCorreto: 'Cabe habeas corpus, limitado à legalidade da punição',
    fundamento: 'Art. 142, § 2º, da CF/88 e jurisprudência do STF',
    detalheChave: 'A Constituição afasta o habeas corpus contra punição disciplinar militar, mas o STF o admite para examinar a legalidade, como a competência de quem puniu. O mérito da punição fica fora.',
    distratores: [
      ['Não cabe habeas corpus em nenhuma hipótese de punição militar', 'O STF admite o habeas corpus para controlar a legalidade da punição. Só o mérito fica fora.'],
      ['Cabe habeas corpus, inclusive para rever se a punição foi justa', 'Rever a justiça da punição é examinar o mérito, o que o art. 142, § 2º, impede.'],
      ['Cabe mandado de injunção', 'Não falta norma regulamentadora. O problema é a ilegalidade da punição.'],
    ],
  },
  {
    id: 'r08',
    situacao: 'uma repartição se recusa a entregar certidão de tempo de serviço pedida por servidora para defender direito próprio',
    remedioCorreto: 'Cabe mandado de segurança',
    fundamento: 'Art. 5º, XXXIV, b, e LXIX, da CF/88',
    detalheChave: 'O direito à certidão é líquido e certo, e a prova da recusa já está pronta.',
    distratores: [
      ['Cabe habeas data', 'O habeas data serve para conhecer ou corrigir dados pessoais, e não para obter certidão.'],
      ['Cabe habeas corpus', 'Não há ameaça à liberdade de locomoção.'],
      ['Cabe mandado de injunção', 'O direito de obter certidão já pode ser exercido. Não falta norma.'],
    ],
  },
  {
    id: 'r09',
    situacao: 'uma pessoa condenada apenas ao pagamento de multa quer discutir nulidade do processo penal',
    remedioCorreto: 'Não cabe habeas corpus',
    fundamento: 'Súmula 693 do STF',
    detalheChave: 'Sem risco à liberdade de locomoção, não cabe habeas corpus. A multa penal não paga é cobrada como dívida de valor e não vira prisão (art. 51 do CP). A Súmula 695 segue a mesma lógica quando a pena de prisão já foi extinta.',
    distratores: [
      ['Cabe habeas corpus, porque a multa não paga vira prisão', 'Isso não existe mais: a multa não paga é executada como dívida de valor (art. 51 do CP).'],
      ['Cabe habeas corpus, porque ele serve para qualquer nulidade penal', 'Ele só cabe se houver risco à liberdade de locomoção.'],
      ['Cabe habeas data', 'O habeas data trata de informações pessoais, não de nulidade de processo.'],
    ],
  },
  {
    id: 'r10',
    situacao: 'policiais entram à noite em uma casa, sem mandado e sem consentimento, apenas com base em denúncia anônima, e acham drogas',
    remedioCorreto: 'A entrada foi ilegal, e a prova é ilícita',
    fundamento: 'Art. 5º, XI e LVI, da CF/88 e Tema 280 do STF',
    detalheChave: 'Mesmo em crime permanente, entrar sem mandado exige fundadas razões anteriores à entrada, que indiquem flagrante. A denúncia anônima, sozinha, não basta.',
    armadilha: 'Achar que o crime permanente ou a droga encontrada depois legitimam a entrada sem mandado.',
    estrategia: 'Pergunte o que os policiais sabiam antes de entrar. Sem fundadas razões anteriores, a entrada é ilegal.',
    distratores: [
      ['A entrada foi legal, porque o tráfico é crime permanente', 'O crime permanente não dispensa as fundadas razões anteriores à entrada (Tema 280).'],
      ['A entrada foi legal, porque a droga encontrada confirmou a denúncia', 'O que se acha depois não legitima a entrada. As razões precisam existir antes.'],
      ['A entrada foi ilegal, mas a prova pode ser usada', 'A Constituição não admite no processo prova obtida por meio ilícito (art. 5º, LVI).'],
    ],
  },
  {
    id: 'r11',
    situacao: 'policiais cumprem às 22h30 mandado de busca em uma casa, sem consentimento do morador e sem flagrante',
    remedioCorreto: 'A diligência é ilegal, por causa do horário',
    fundamento: 'Art. 5º, XI, da CF/88 e art. 22, § 1º, III, da Lei 13.869/2019',
    detalheChave: 'Ordem judicial só autoriza a entrada durante o dia. À noite, sem consentimento, só em flagrante delito, desastre ou para prestar socorro. Cumprir o mandado depois das 21h ou antes das 5h pode ser crime de abuso de autoridade.',
    armadilha: 'Parar na existência do mandado e esquecer o horário da diligência.',
    estrategia: 'Separe as duas perguntas: havia autorização para entrar? O horário era permitido?',
    distratores: [
      ['A diligência é legal, porque havia ordem judicial', 'A Constituição limita ao dia a entrada por ordem judicial.'],
      ['A diligência é legal, se duas testemunhas acompanharem a busca', 'A presença de testemunhas não corrige o horário proibido.'],
      ['A diligência é legal, porque o mandado estava dentro do prazo', 'O prazo do mandado não afasta o limite de horário.'],
    ],
  },
  {
    id: 'r12',
    situacao: 'um crime de repercussão interestadual exige repressão uniforme, e discute-se quem deve investigá-lo',
    remedioCorreto: 'A investigação cabe à Polícia Federal, sem prejuízo da atuação dos órgãos estaduais',
    fundamento: 'Art. 144, § 1º, I, b, da CF/88',
    detalheChave: 'A Polícia Federal apura infrações de repercussão interestadual ou internacional que exijam repressão uniforme. A Constituição ressalva as atribuições das polícias estaduais e do Ministério Público.',
    armadilha: 'Ver a palavra “interestadual” e pensar na Polícia Rodoviária Federal.',
    estrategia: 'Procure dois sinais: repercussão interestadual ou internacional e necessidade de repressão uniforme. Juntos, levam à Polícia Federal.',
    distratores: [
      ['A investigação cabe à Polícia Rodoviária Federal, por envolver mais de um Estado', 'A Polícia Rodoviária Federal faz policiamento ostensivo de rodovias, ferrovias e hidrovias federais.'],
      ['A investigação cabe só à Polícia Civil do Estado em que o crime começou', 'A repercussão interestadual com necessidade de repressão uniforme atrai a Polícia Federal.'],
      ['A investigação cabe à Força Nacional, por exigir repressão uniforme', 'A Força Nacional não está entre os órgãos do art. 144 e não é polícia judiciária.'],
    ],
  },
];

interface CargoNacionalidade {
  cargo: string;
  privativoNato: boolean;
  idadeMin: number;
  /** Ausente: "idade mínima de N anos". Nulo: a Constituição não fixa idade para o cargo. */
  idadeTexto?: string | null;
  obs: string;
}

const CARGOS_NATO: CargoNacionalidade[] = [
  { cargo: 'Presidente da República', privativoNato: true, idadeMin: 35, obs: 'Art. 12, § 3º, I e Art. 14, § 3º, VI, "a", CF/88' },
  { cargo: 'Vice-Presidente da República', privativoNato: true, idadeMin: 35, obs: 'Art. 12, § 3º, I e Art. 14, § 3º, VI, "a", CF/88' },
  { cargo: 'Presidente da Câmara dos Deputados', privativoNato: true, idadeMin: 21, obs: 'Art. 12, § 3º, II, CF/88 (deputado federal pode ser naturalizado, mas Presidente da Câmara só nato)' },
  { cargo: 'Presidente do Senado Federal', privativoNato: true, idadeMin: 35, obs: 'Art. 12, § 3º, III, CF/88 (senador pode ser naturalizado, mas Presidente do Senado só nato)' },
  { cargo: 'Ministro do Supremo Tribunal Federal', privativoNato: true, idadeMin: 36, idadeTexto: 'mais de 35 e menos de 70 anos', obs: 'Art. 12, § 3º, IV, e art. 101 da CF/88 (nato, com mais de 35 e menos de 70 anos)' },
  { cargo: 'Integrante da Carreira Diplomática', privativoNato: true, idadeMin: 18, idadeTexto: null, obs: 'Art. 12, § 3º, V, da CF/88. A Constituição não fixa idade própria para a carreira' },
  { cargo: 'Oficial das Forças Armadas', privativoNato: true, idadeMin: 18, idadeTexto: null, obs: 'Art. 12, § 3º, VI, da CF/88. Praças podem ser naturalizados; oficiais, só natos. A Constituição não fixa idade própria para o oficialato' },
  { cargo: 'Ministro de Estado da Defesa', privativoNato: true, idadeMin: 21, obs: 'Art. 12, § 3º, VII, CF/88 (único Ministro de Estado que exige ser nato)' },
  { cargo: 'Governador de Estado ou do Distrito Federal', privativoNato: false, idadeMin: 30, obs: 'Não consta no rol taxativo do Art. 12, § 3º; idade mínima de 30 anos (Art. 14, § 3º, VI, "b")' },
  { cargo: 'Senador da República (membro comum, fora da Presidência)', privativoNato: false, idadeMin: 35, obs: 'Pode ser brasileiro naturalizado; idade mínima 35 anos (Art. 14, § 3º, VI, "a")' },
  { cargo: 'Deputado Federal (membro comum, fora da Presidência)', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Deputado Estadual ou Distrital', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Prefeito e Vice-Prefeito Municipal', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Juiz de Paz', privativoNato: false, idadeMin: 21, obs: 'Pode ser brasileiro naturalizado; idade mínima 21 anos (Art. 14, § 3º, VI, "c")' },
  { cargo: 'Vereador Municipal', privativoNato: false, idadeMin: 18, obs: 'Pode ser brasileiro naturalizado; idade mínima 18 anos (Art. 14, § 3º, VI, "d") — aferida na data-limite do pedido de registro' },
  { cargo: 'Ministro do Superior Tribunal de Justiça', privativoNato: false, idadeMin: 36, idadeTexto: 'mais de 35 e menos de 70 anos', obs: 'Não está no rol do art. 12, § 3º, que é taxativo. O art. 104 da CF/88 exige brasileiro com mais de 35 e menos de 70 anos' },
  { cargo: 'Ministro de Estado da Justiça e Segurança Pública', privativoNato: false, idadeMin: 21, obs: 'Não é privativo de nato (apenas o Ministro da Defesa está no Art. 12, § 3º, VII)' },
  { cargo: 'Ministro do Tribunal Superior do Trabalho', privativoNato: false, idadeMin: 36, idadeTexto: 'mais de 35 e menos de 70 anos', obs: 'Não está no rol do art. 12, § 3º, que é taxativo. O art. 111-A da CF/88 exige brasileiro com mais de 35 e menos de 70 anos' },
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
          corretaJust: `Nos termos do ${m.artigo}, trata-se de ${minuscula(LABEL_TIPO[m.tipo])}. ${m.regraDelegacao}`,
          distratores: outrosTipos.map((t) => ({
            texto: LABEL_TIPO[t],
            just: MOTIVO_COMPETENCIA[m.tipo][t]!,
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
          enunciado: `Segundo a Constituição Federal de 1988, a competência relativa a "${m.materia}" é classificada como ${minuscula(LABEL_TIPO[ehCerto ? m.tipo : tipoErrado])}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `O ${m.artigo} classifica "${m.materia}" como ${minuscula(LABEL_TIPO[m.tipo])}. ${m.regraDelegacao}`,
          justC: ehCerto ? `CORRETA. Corresponde exatamente ao ${m.artigo}.` : `INCORRETA. Na CF/88 (${m.artigo}), trata-se de ${minuscula(LABEL_TIPO[m.tipo])}.`,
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
          enunciado: `Considere a seguinte situação: ${r.situacao}. Segundo a Constituição e a jurisprudência do STF e do STJ, assinale a alternativa correta.`,
          corretaTexto: r.remedioCorreto,
          corretaJust: `${r.detalheChave} Fundamento: ${r.fundamento}.`,
          distratores: r.distratores.map(([texto, motivo]) => ({ texto, just: motivo })),
          explicacao: `${r.remedioCorreto}. ${r.detalheChave} Fundamento: ${r.fundamento}.`,
          conceitoChave: r.fundamento,
          armadilha: r.armadilha ?? 'Confundir cabimento de HC, HD, MS, MI e Ação Popular.',
          estrategia: r.estrategia ?? 'Identifique o bem jurídico violado: locomoção (HC), dado pessoal/recusa (HD), direito líquido e certo residual (MS), omissão normativa (MI), patrimônio público por cidadão (AP).',
          dificuldade: 'Médio',
          fonteUrl: URL_CF,
          fonteNome: r.fundamento,
        })
      );

      const ehCerto = (rIdx + k) % 2 === 0;
      const [errada, motivoErrada] = r.distratores[k % r.distratores.length];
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
          explicacao: `${ehCerto ? '' : `${motivoErrada} `}${r.remedioCorreto}. ${r.detalheChave} Fundamento: ${r.fundamento}.`,
          justC: ehCerto ? `CORRETA. ${r.detalheChave}` : `INCORRETA. A conclusão correta é: ${r.remedioCorreto}.`,
          justE: ehCerto ? `INCORRETA. O item está certo. Fundamento: ${r.fundamento}.` : `CORRETA. ${motivoErrada}`,
          conceitoChave: r.fundamento,
          armadilha: r.armadilha ?? 'Trocar o remédio constitucional adequado ou ignorar súmula do STF/STJ.',
          estrategia: r.estrategia ?? 'Verifique primeiro se há ameaça à locomoção, recusa de dados pessoais, omissão legislativa ou lesão ao patrimônio público.',
          dificuldade: 'Médio',
          fonteUrl: URL_CF,
          fonteNome: r.fundamento,
        })
      );
    }
  }

  // 3. NACIONALIDADE (ART. 12 §3º) E IDADES DE ELEGIBILIDADE (ART. 14 §3º) (18 cargos × 16 perfis = 288 questões)
  const perfisCandidato = [
    { nome: 'Lucas', gentilico: 'brasileiro nato', idade: 18, status: 'nato' as const },
    { nome: 'Mariana', gentilico: 'brasileira naturalizada', idade: 19, status: 'naturalizado' as const },
    { nome: 'Rafael', gentilico: 'brasileiro nato', idade: 21, status: 'nato' as const },
    { nome: 'Camila', gentilico: 'brasileira naturalizada', idade: 22, status: 'naturalizado' as const },
    { nome: 'Thiago', gentilico: 'brasileiro nato', idade: 25, status: 'nato' as const },
    { nome: 'Beatriz', gentilico: 'brasileira naturalizada', idade: 29, status: 'naturalizado' as const },
    { nome: 'Gustavo', gentilico: 'brasileiro nato', idade: 30, status: 'nato' as const },
    { nome: 'Fernanda', gentilico: 'brasileira naturalizada', idade: 31, status: 'naturalizado' as const },
    { nome: 'Eduardo', gentilico: 'brasileiro nato', idade: 34, status: 'nato' as const },
    { nome: 'Juliana', gentilico: 'brasileira naturalizada', idade: 34, status: 'naturalizado' as const },
    { nome: 'Henrique', gentilico: 'brasileiro nato', idade: 35, status: 'nato' as const },
    { nome: 'Patrícia', gentilico: 'brasileira naturalizada', idade: 36, status: 'naturalizado' as const },
    { nome: 'Rodrigo', gentilico: 'brasileiro nato', idade: 40, status: 'nato' as const },
    { nome: 'Larissa', gentilico: 'brasileira naturalizada', idade: 42, status: 'naturalizado' as const },
    { nome: 'Marcelo', gentilico: 'brasileiro nato', idade: 45, status: 'nato' as const },
    { nome: 'Aline', gentilico: 'brasileira naturalizada', idade: 50, status: 'naturalizado' as const },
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

      const exigencia = cg.idadeTexto ?? `idade mínima de ${cg.idadeMin} anos`;
      const opPode = `Pode ocupar o cargo, pois cumpre as exigências constitucionais de nacionalidade${cg.idadeTexto === null ? '' : ' e de idade'}`;
      const opNato = 'Não pode ocupar o cargo, pois ele é privativo de brasileiro nato';
      const opIdade = `Não pode ocupar o cargo, pois a Constituição exige ${cg.idadeTexto === null ? 'idade mínima de 35 anos' : exigencia}`;
      const opDois = `Não pode ocupar o cargo, pois ele é privativo de brasileiro nato e exige ${cg.idadeTexto === null ? 'idade mínima de 35 anos' : exigencia}`;
      const motivoCorreto = podeOcupar ? opPode : !atendeNac && !atendeIdade ? opDois : !atendeNac ? opNato : opIdade;

      if ((i + j) % 2 === 0) {
        const semNato = !cg.privativoNato
          ? 'O cargo aceita brasileiro naturalizado.'
          : pf.status === 'nato'
            ? `O cargo é privativo de nato, e ${pf.nome} é ${pf.gentilico}: requisito cumprido.`
            : 'A resposta está incompleta: a idade também impede.';
        const semIdade = cg.idadeTexto === null
          ? 'A Constituição não fixa idade para este cargo.'
          : atendeIdade
            ? `A exigência é de ${exigencia}, e ${pf.nome} tem ${pf.idade}: requisito cumprido.`
            : 'A resposta está incompleta: a nacionalidade também impede.';
        const motivoDistrator: Record<string, string> = {
          [opPode]: [
            atendeNac ? '' : `O cargo é privativo de brasileiro nato, e ${pf.nome} é ${pf.gentilico}.`,
            atendeIdade ? '' : `A exigência é de ${exigencia}, e ${pf.nome} tem ${pf.idade}.`,
          ].filter(Boolean).join(' '),
          [opNato]: semNato,
          [opIdade]: semIdade,
          [opDois]: [atendeNac ? semNato : '', atendeIdade ? semIdade : ''].filter(Boolean).join(' '),
        };
        const todasOpcoes = [
          opPode,
          opNato,
          opIdade,
          opDois,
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
            enunciado: `${pf.nome} é ${pf.gentilico}, tem ${pf.idade} anos completos, está em pleno gozo dos direitos políticos e pretende investir-se no cargo de ${cg.cargo}. Segundo a CF/88, assinale a alternativa correta:`,
            corretaTexto: motivoCorreto,
            corretaJust: `${cg.obs}. ${pf.nome} é ${pf.gentilico} e tem ${pf.idade} anos.`,
            distratores: todasOpcoes.slice(0, 3).map((d) => ({
              texto: d,
              just: motivoDistrator[d],
            })),
            explicacao: `${pf.nome} é ${pf.gentilico} e tem ${pf.idade} anos. ${motivoCorreto}. ${cg.obs}.`,
            conceitoChave: 'Mnemônico MP3.COM (cargos privativos de nato) e tabela 35-30-21-18 anos.',
            armadilha: 'Confundir Senador e Deputado, cargos abertos a naturalizados, com a presidência das Casas, privativa de natos. Outro erro comum é trocar a idade mínima.',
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
            enunciado: `Considere que ${pf.nome}, ${pf.gentilico}, com ${pf.idade} anos completos e em pleno exercício dos direitos políticos, pretende o cargo de ${cg.cargo}. Nessa situação, à luz dos requisitos de nacionalidade e idade mínima da CF/88, ${pf.nome} ${afirmaQuePode ? 'cumpre as exigências constitucionais para ocupar o cargo' : 'encontra na Constituição impedimento para ocupar o cargo'}.`,
            gabarito,
            explicacao: `${pf.nome} é ${pf.gentilico} e tem ${pf.idade} anos. ${motivoCorreto}. ${cg.obs}.`,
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
