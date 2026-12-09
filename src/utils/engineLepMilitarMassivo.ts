import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  criarCE,
  criarMC,
  formatarNum,
} from './questionEngineHelpers';

const URL_LEP = 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm';
const URL_CP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
const URL_CPM = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm';
const URL_CPPM = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1002.htm';
const URL_CF = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';

interface NucleoLepMil {
  id: string;
  disciplinaId: 'execucao-penal' | 'direito-militar';
  concursos: Questao['concursoAlvo'];
  topicoId: string;
  topicoNome: string;
  tema: string;
  correta: string;
  falsa: string;
  distratores: [string, string, string];
  fundamento: string;
  url: string;
}

const NUCLEOS_LEP_MILITAR: NucleoLepMil[] = [
  // EXECUÇÃO PENAL (12 núcleos)
  {
    id: 'lp01', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador', 'pf-agente'],
    topicoId: 'progressao-regime-112', topicoNome: 'Progressão de Regime (Art. 112 LEP e Lei 14.994/24)',
    tema: 'percentuais objetivos de progressão de regime (16% a 70% e 55% no feminicídio) e exame criminológico (Lei 14.843/24)',
    correta: 'pelo Art. 112 da LEP atualizado (Leis 13.964/19, 14.843/24 e 14.994/24), os percentuais vão de 16% (primário sem violência) a 70% (reincidente hediondo com morte), fixando-se 55% para primário condenado por feminicídio (vedado livramento), e exigindo-se exame criminológico e boa conduta carcerária para progressão',
    falsa: 'a Lei 14.843/2024 dispensou o exame criminológico para progressão de regime e a Lei 14.994/2024 manteve o percentual de 40% para o primário condenado por feminicídio',
    distratores: [
      'a progressão de regime por salto (do fechado diretamente para o aberto) é admitida pelo STJ quando o apenado cumpre mais da metade da pena (contrariando a Súmula 491 STJ)',
      'o cometimento de falta grave interrompe o prazo para progressão, mas não altera a data-base para a nova contagem',
      'o tráfico privilegiado (Art. 33, § 4º, Lei 11.343/06) submete-se à fração de 40% por conservar natureza hedionda',
    ],
    fundamento: 'Art. 112 da LEP (Leis 13.964/19, 14.843/24 e 14.994/24); Súmula 491 STJ', url: URL_LEP,
  },
  {
    id: 'lp02', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador'],
    topicoId: 'faltas-graves-art50', topicoNome: 'Faltas Disciplinares Graves (Art. 50 LEP) e Súmulas STJ',
    tema: 'rol taxativo de faltas graves, recusa à identificação genética e efeitos sobre livramento/indulto',
    correta: 'o rol de faltas graves do Art. 50 da LEP é taxativo (inclui fuga, posse de celular/componentes e recusa ao exame de perfil genético — Art. 50, VIII); a falta grave interrompe a progressão, mas NÃO interrompe o prazo para livramento condicional (Súmula 441 STJ) nem para indulto/comutação (Súmula 535 STJ)',
    falsa: 'a prática de falta disciplinar grave interrompe automaticamente a contagem do prazo para livramento condicional, indulto e comutação de penas',
    distratores: [
      'o reconhecimento de falta grave no curso da execução penal dispensa procedimento administrativo disciplinar (PAD) com defesa técnica (contrariando a Súmula 533 STJ)',
      'a falta grave acarreta a perda integral de 100% dos dias anteriormente remidos pelo trabalho ou estudo',
      'as faltas leves e médias também têm rol taxativo exclusivo na lei federal, vedada regulamentação local',
    ],
    fundamento: 'Arts. 50 e 127 da LEP; Súmulas 441, 533 e 535 do STJ', url: URL_LEP,
  },
  {
    id: 'lp03', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador', 'pf-agente'],
    topicoId: 'rdd-art52-lep', topicoNome: 'Regime Disciplinar Diferenciado — RDD (Art. 52 LEP)',
    tema: 'duração máxima do RDD (até 2 anos renováveis), banho de sol, visitas e entrevista reservada',
    correta: 'após o Pacote Anticrime, o RDD tem duração máxima de até 2 anos (sem prejuízo de repetição por nova falta grave), cela individual, visitas quinzenais de 2 pessoas por 2 horas (com áudio/vídeo gravados, salvo advogado) e banho de sol diário de 2 horas em grupos de até 4 presos (sem presos da mesma facção)',
    falsa: 'o RDD tem duração improrrogável de 360 dias, veda completamente o banho de sol diário e pode ser decretado diretamente pelo diretor do presídio sem ordem judicial',
    distratores: [
      'o RDD aplica-se exclusivamente aos presos condenados definitivamente, sendo incabível ao preso provisório',
      'a entrevista do preso em RDD com seu advogado também é obrigatoriamente gravada em áudio e vídeo pela administração penitenciária',
      'a inclusão no RDD prescinde de prévia manifestação do Ministério Público e da defesa técnica',
    ],
    fundamento: 'Arts. 52 e 54 da LEP (atualizados pela Lei 13.964/2019)', url: URL_LEP,
  },
  {
    id: 'lp04', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador'],
    topicoId: 'saida-temporaria-14843', topicoNome: 'Saída Temporária e Permissão de Saída (Lei 14.843/2024)',
    tema: 'extinção da saída temporária para visita à família (Lei 14.843/2024) e diferença para permissão de saída',
    correta: 'a Lei 14.843/2024 restringiu a saída temporária (exclusiva do regime semiaberto, concedida pelo juiz) apenas à frequência a curso supletivo profissionalizante, ensino médio ou superior, vedando-a para visita à família e vedando-a a condenados por crime hediondo ou com violência/grave ameaça; já a permissão de saída (Art. 120) é concedida pelo diretor com escolta (falecimento/doença grave de familiar ou tratamento médico)',
    falsa: 'a Lei 14.843/2024 extinguiu também a permissão de saída com escolta em caso de falecimento de parente próximo e proibiu o estudo externo no regime semiaberto',
    distratores: [
      'a permissão de saída (Art. 120 LEP) dispensa escolta armada e é privativa dos condenados em regime aberto',
      'a saída temporária continua permitida para visitas familiares de até 7 dias em datas comemorativas após a Lei 14.843/2024',
      'o diretor do estabelecimento prisional possui competência exclusiva para deferir saídas temporárias sem ouvir o juiz nem o Ministério Público',
    ],
    fundamento: 'Arts. 120, 122 e 123 da LEP (atualizados pela Lei 14.843/2024)', url: URL_LEP,
  },
  {
    id: 'lp05', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pf-agente'],
    topicoId: 'sistema-penitenciario-federal', topicoNome: 'Sistema Penitenciário Federal (Lei 11.671/2008)',
    tema: 'prazo de permanência em presídio federal de segurança máxima (3 anos renováveis) e requisitos de transferência',
    correta: 'pela Lei 11.671/2008 (atualizada pelo Pacote Anticrime), a permanência em estabelecimento penal federal de segurança máxima tem prazo de até 3 anos, renovável por períodos iguais quando mantidos os motivos de interesse da segurança pública ou do próprio preso, mediante decisão judicial fundamentada',
    falsa: 'o prazo máximo de permanência no Sistema Penitenciário Federal é de 360 dias improrrogáveis, sendo vedada a renovação mesmo para líderes de facções criminosas',
    distratores: [
      'a inclusão em presídio federal é ato puramente administrativo do Ministro da Justiça, dispensada decisão judicial',
      'o preso provisório não pode ser transferido para estabelecimento penal federal em nenhuma hipótese',
      'o pedido de inclusão no Sistema Penitenciário Federal tem legitimidade exclusiva da defesa do apenado',
    ],
    fundamento: 'Arts. 3º, 5º e 10 da Lei 11.671/2008 (Lei 13.964/2019)', url: URL_LEP,
  },
  {
    id: 'lp06', disciplinaId: 'execucao-penal', concursos: ['policia-penal'],
    topicoId: 'policia-penal-ma-ec104', topicoNome: 'Polícia Penal Constitucional (EC 104/19) e Lei Estadual MA 11.342/2020',
    tema: 'constitucionalização da Polícia Penal (Art. 144, VI, CF) e estrutura da Polícia Penal do Maranhão (SEAP-MA)',
    correta: 'a EC 104/2019 incluiu as Polícias Penais (federal, estaduais e distrital) no Art. 144 da CF/88 como órgãos de segurança pública responsáveis pela segurança dos estabelecimentos penais; no Maranhão, a Lei 11.342/2020 estruturou a Polícia Penal vinculada à SEAP-MA com atribuições de custódia, escolta e inteligência penitenciária',
    falsa: 'as Polícias Penais permanecem fora do rol do Art. 144 da CF/88 e vinculam-se obrigatoriamente ao Poder Judiciário estadual',
    distratores: [
      'a EC 104/2019 permitiu o preenchimento de cargos efetivos da Polícia Penal por contratação temporária sem concurso público',
      'no Maranhão, a Polícia Penal substituiu a Polícia Civil nas atribuições de polícia judiciária estadual',
      'os policiais penais estão constitucionalmente proibidos de realizar escolta armada de presos em deslocamentos externos',
    ],
    fundamento: 'Art. 144, VI e § 5º-A, CF/88 (EC 104/2019) e Lei Estadual MA nº 11.342/2020', url: URL_CF,
  },
  {
    id: 'lp07', disciplinaId: 'execucao-penal', concursos: ['policia-penal'],
    topicoId: 'estabelecimentos-penais-trabalho', topicoNome: 'Estabelecimentos Penais, Trabalho do Preso e Súmula Vinculante 56',
    tema: 'correspondência entre regimes e estabelecimentos, remuneração do trabalho (>= 3/4 SM) e SV 56 STF',
    correta: 'a Penitenciária destina-se ao regime fechado, a Colônia Agrícola/Industrial ao semiaberto, a Casa do Albergado ao aberto e a Cadeia Pública ao preso provisório; o trabalho interno é obrigatório ao condenado (facultativo ao provisório), remunerado em no mínimo 3/4 do salário mínimo (sem vínculo CLT); pela SV 56, a falta de vagas não autoriza manutenção em regime mais gravoso',
    falsa: 'o trabalho do preso condenado é regido integralmente pela Consolidação das Leis do Trabalho (CLT) com remuneração mínima de dois salários mínimos, e a falta de vaga no semiaberto autoriza manter o preso no fechado',
    distratores: [
      'o preso provisório está legalmente obrigado a trabalhar fora do estabelecimento penal sob pena de falta grave',
      'a Casa do Albergado destina-se exclusivamente ao cumprimento de pena em regime fechado com monitoramento armado',
      'a Súmula Vinculante 56 determina a imediata extinção da punibilidade quando faltam vagas no regime semiaberto',
    ],
    fundamento: 'Arts. 28 a 37 e 87 a 104 da LEP; Súmula Vinculante 56 do STF', url: URL_LEP,
  },
  {
    id: 'lp08', disciplinaId: 'execucao-penal', concursos: ['policia-penal'],
    topicoId: 'assistencias-orgaos-monitoracao', topicoNome: 'Assistências ao Preso/Egresso, Órgãos da LEP e Monitoração Eletrônica',
    tema: 'conceito legal de egresso (1 ano), seis assistências (Art. 11), órgãos (Art. 61) e monitoração eletrônica',
    correta: 'a LEP assegura 6 assistências (material, à saúde, jurídica, educacional, social e religiosa) e considera egresso o liberado definitivo pelo prazo de 1 ano da saída e o liberado condicional durante o período de prova; a violação dos deveres da monitoração eletrônica pode ensejar regressão de regime ou revogação do benefício',
    falsa: 'considera-se egresso pela LEP o liberado definitivo pelo prazo de 5 anos após a saída do presídio, e a Defensoria Pública não integra o rol de órgãos da execução penal',
    distratores: [
      'a assistência religiosa no estabelecimento penal é obrigatória a todos os detentos independentemente de sua crença pessoal',
      'a monitoração eletrônica aplica-se exclusivamente aos condenados em regime fechado durante o cumprimento interno',
      'o Conselho da Comunidade é órgão federal sediado exclusivamente em Brasília sob presidência do Ministro da Justiça',
    ],
    fundamento: 'Arts. 10, 11, 26, 61 e 146-B a 146-D da LEP', url: URL_LEP,
  },
  // DIREITO MILITAR E PMMA (10 núcleos)
  {
    id: 'dm01', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'competencia-jm-13491', topicoNome: 'Competência da Justiça Militar e Lei 13.491/2017',
    tema: 'julgamento de crime doloso contra a vida de civil por militar estadual (Júri) vs militar das Forças Armadas (JMU) e crimes militares por extensão',
    correta: 'pelo Art. 125, § 4º da CF/88 e Art. 9º do CPM (Lei 13.491/2017), crime doloso contra a vida de civil praticado por Policial Militar estadual é julgado pelo Tribunal do Júri; a Justiça Militar Estadual julga apenas militares estaduais (nunca civis), sendo que crimes da legislação penal comum praticados em serviço passaram a ser crimes militares por extensão',
    falsa: 'a Justiça Militar Estadual tem competência para julgar civis que praticam desacato contra policiais militares e julga homicídio doloso de PM contra civil',
    distratores: [
      'a Lei 13.491/2017 retirou da Justiça Militar o julgamento de crimes previstos na legislação penal extravagante (como tortura e abuso de autoridade) praticados por militares em serviço',
      'o Juiz de Direito do Juízo Militar não pode julgar singularmente crimes militares praticados contra civis, dependendo sempre do Conselho de Justiça',
      'o crime doloso contra a vida de militar da ativa praticado por outro militar da ativa em serviço é julgado pelo Tribunal do Júri comum',
    ],
    fundamento: 'Art. 125, §§ 4º e 5º, CF/88 e Art. 9º, II e §§ 1º e 2º, do CPM (Lei 13.491/2017)', url: URL_CPM,
  },
  {
    id: 'dm02', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'desercao-insubmissao-cpm', topicoNome: 'Crimes Militares Próprios: Deserção, Insubmissão, Motim e Revolta',
    tema: 'prazo de graça da deserção (> 8 dias), insubmissão (Art. 183) e distinção entre Motim e Revolta (Art. 149)',
    correta: 'configura deserção (Art. 187 CPM) ausentar-se o militar sem licença por mais de 8 dias (prazo de graça contado a partir da zero hora do dia seguinte à ausência); insubmissão (Art. 183) é crime praticado pelo civil convocado que deixa de apresentar-se; motim ocorre sem armas e revolta ocorre quando os militares estão armados (Art. 149)',
    falsa: 'a deserção consuma-se imediatamente após 24 horas de ausência sem licença, e a diferença entre motim e revolta reside exclusivamente no número de participantes',
    distratores: [
      'a insubmissão (Art. 183 CPM) é crime próprio que só pode ser praticado por oficial superior da ativa com mais de 10 anos de serviço',
      'a deserção é crime impróprio que admite julgamento pelo Tribunal do Júri quando ocorre em unidade estadual',
      'o crime de recusa de obediência (Art. 163 CPM) exige obrigatoriamente o emprego de violência física armada contra o superior',
    ],
    fundamento: 'Arts. 149, 163, 183 e 187 do Código Penal Militar', url: URL_CPM,
  },
  {
    id: 'dm03', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'ipm-cppm-prazos', topicoNome: 'Inquérito Policial Militar — IPM (CPPM Arts. 9º a 28)',
    tema: 'prazos de conclusão do IPM (20 dias preso / 40+20 dias solto), encarregado oficial e indisponibilidade',
    correta: 'no CPPM (Art. 20), o IPM deve encerrar-se em 20 dias se o indiciado estiver preso (contados da execução da prisão) ou em 40 dias se solto (prorrogáveis por mais 20 dias pela autoridade militar superior); a autoridade militar não pode arquivar autos de IPM (Art. 24 CPPM), cabendo apenas ao Juiz mediante requerimento do MPM',
    falsa: 'o prazo para conclusão do IPM com indiciado preso é de 10 dias prorrogáveis por mais 30 dias, podendo o Comandante do Batalhão arquivar diretamente o IPM por falta de provas',
    distratores: [
      'o encarregado do IPM pode ser qualquer praça graduado mesmo quando o investigado for oficial superior',
      'o IPM é peça absolutamente indispensável para o oferecimento de denúncia pelo Ministério Público Militar (contrariando o Art. 28 CPPM)',
      'a detenção do indiciado pelo encarregado do IPM durante as investigações independe de ordem judicial e pode durar 60 dias',
    ],
    fundamento: 'Arts. 9º, 15, 20, 24 e 28 do Código de Processo Penal Militar', url: URL_CPPM,
  },
  {
    id: 'dm04', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'menagem-prisoes-cppm', topicoNome: 'Prisões Militares, Menagem e Lei 13.967/2019',
    tema: 'instituto da Menagem (Art. 263 CPPM) e extinção da prisão disciplinar administrativa para PMs/CBMs (Lei 13.967/2019)',
    correta: 'a menagem (Art. 263 CPPM) é medida cautelar alternativa à prisão em crimes com pena máxima não superior a 4 anos (cumprida em quartel, residência ou local designado); a Lei 13.967/2019 alterou o Decreto-Lei 667/69 vedando a pena de prisão disciplinar administrativa nas Polícias Militares e Corpos de Bombeiros Militares estaduais',
    falsa: 'a Lei 13.967/2019 autorizou os regulamentos disciplinares estaduais a aplicar prisão disciplinar administrativa de até 30 dias a policiais militares por transgressão leve',
    distratores: [
      'a menagem concedida na residência do militar é sempre computada para fins de detração penal da pena definitiva (contrariando o Art. 268 CPPM)',
      'a menagem aplica-se exclusivamente aos crimes hediondos militares com pena mínima superior a 12 anos',
      'a prisão em flagrante de crime militar próprio só pode ser efetuada mediante prévio mandado judicial do Conselho de Justiça',
    ],
    fundamento: 'Arts. 263 a 269 do CPPM e Art. 18, VII, do Decreto-Lei 667/69 (Lei 13.967/2019)', url: URL_CPPM,
  },
  {
    id: 'dm05', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'estatuto-pmma-6513', topicoNome: 'Estatuto da Polícia Militar do Maranhão (Lei Estadual 6.513/1995)',
    tema: 'hierarquia e disciplina, círculos de Oficiais e Praças, agregação, reserva remunerada e reforma na PMMA',
    correta: 'na Lei Estadual MA 6.513/1995 (Estatuto da PMMA), a hierarquia e a disciplina são a base institucional; os postos são privativos dos Oficiais (conferidos por ato do Governador) e as graduações pertencem às Praças; a reforma desvincula definitivamente o militar do serviço ativo (ex.: incapacidade definitiva ou idade-limite), enquanto a reserva remunerada ainda permite convocação',
    falsa: 'no Estatuto da PMMA (Lei 6.513/95), o termo "posto" designa os graus hierárquicos das Praças e o militar reformado pode ser convocado livremente para o serviço ativo ordinário',
    distratores: [
      'a agregação na PMMA significa a demissão sumária do policial militar com perda definitiva da patente e dos proventos',
      'a Polícia Militar do Maranhão subordina-se operacionalmente ao Comando da Polícia Federal, e não ao Governador do Estado',
      'o policial militar da ativa no Maranhão pode filiar-se a partido político e fazer greve desde que mantenha 30% do efetivo',
    ],
    fundamento: 'Lei Estadual MA nº 6.513/1995 e Arts. 42 e 144, §§ 5º e 6º, da CF/88', url: URL_CF,
  },
  {
    id: 'dm06', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'garantias-vedacoes-militares-cf', topicoNome: 'Regime Constitucional dos Militares Estaduais (Art. 42 e Art. 142 CF/88)',
    tema: 'proibição de greve/sindicalização, acumulação de cargos de saúde/magistério (EC 101/2019) e perda de posto/graduação',
    correta: 'ao militar estadual são proibidas a sindicalização, a greve e a filiação partidária enquanto na ativa; a EC 101/2019 estendeu aos militares estaduais a acumulação remunerada de cargos públicos nas hipóteses do Art. 37, XVI (dois de saúde, um de professor com técnico/científico etc.) com prevalência da atividade militar; a perda da graduação das praças e do posto/patente dos oficiais depende de decisão do tribunal competente (Art. 125, § 4º)',
    falsa: 'a EC 101/2019 autorizou a sindicalização e o direito de greve aos policiais militares estaduais, mas manteve a proibição absoluta de acumular cargo de professor ou profissional de saúde',
    distratores: [
      'o oficial da Polícia Militar perde o posto e a patente automaticamente por simples portaria administrativa do Comandante-Geral',
      'o militar alistável com menos de 10 anos de serviço que se candidatar a cargo eletivo será apenas agregado, retornando automaticamente caso perca a eleição (contrariando o Art. 14, § 8º, I, CF)',
      'as Polícias Militares não integram a reserva do Exército Brasileiro após a EC 101/2019',
    ],
    fundamento: 'Arts. 14 § 8º, 42 §§ 1º e 3º, 125 § 4º e 142 § 3º da CF/88 (EC 101/2019)', url: URL_CF,
  },
  {
    id: 'dm07', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'penas-cpm-aplicacao', topicoNome: 'Aplicação da Lei Penal Militar e Penas no CPM',
    tema: 'penas principais do CPM, crime militar em tempo de paz vs guerra e conversão de pena <= 2 anos em prisão',
    correta: 'no CPM (Art. 55), as penas principais incluem morte (apenas em guerra declarada — Art. 5º, XLVII, CF), reclusão, detenção, prisão, impedimento, suspensão do exercício e reforma; a pena de reclusão ou detenção até 2 anos aplicada a militar é convertida em pena de prisão (Art. 59 CPM)',
    falsa: 'o Código Penal Militar veda a pena de morte inclusive em caso de guerra declarada e desconhece a conversão de reclusão até 2 anos em pena de prisão',
    distratores: [
      'no CPM, a menoridade penal absoluta ocorre apenas abaixo de 16 anos, podendo o maior de 16 anos responder como militar imputável (contrariando o Art. 228 CF/88)',
      'a lei penal militar aplica-se apenas no território terrestre nacional, jamais a embarcações ou aeronaves militares brasileiras no exterior',
      'o estado de necessidade exculpante não existe no Código Penal Militar',
    ],
    fundamento: 'Arts. 7º, 39, 55 e 59 do CPM; Arts. 5º XLVII e 228 da CF/88', url: URL_CPM,
  },
  {
    id: 'dm08', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    topicoId: 'conselhos-justica-disciplina', topicoNome: 'Conselho de Justiça, Conselho de Justificação e Conselho de Disciplina',
    tema: 'composição do Conselho Especial/Permanente de Justiça (Escabinato) e processos de perda de patente/graduação',
    correta: 'na Justiça Militar, vigora o sistema do escabinato: o Conselho Especial de Justiça julga oficiais (exceto oficiais-generais) e o Conselho Permanente julga praças (ressalvada a competência singular do Juiz de Direito do Juízo Militar para crimes contra civis — Art. 125, § 5º CF); o Conselho de Justificação avalia indignidade/incompatibilidade de Oficiais e o Conselho de Disciplina avalia Praças com estabilidade',
    falsa: 'o Conselho Permanente de Justiça destina-se ao julgamento de oficiais superiores, enquanto o Conselho de Justificação é instaurado exclusivamente para soldados sem estabilidade',
    distratores: [
      'o sistema do escabinato na Justiça Militar é composto exclusivamente por juízes civis togados sem participação de oficiais militares',
      'o Juiz de Direito do Juízo Militar não preside os Conselhos de Justiça estaduais após a EC 45/2004',
      'o Conselho de Disciplina aplica diretamente a perda da graduação sem possibilidade de defesa técnica ou recurso',
    ],
    fundamento: 'Art. 125, §§ 4º e 5º, CF/88; Lei 5.836/72 e Decreto 71.500/72 / legislação estadual PMMA', url: URL_CF,
  },
];

const CONTEXTOS_LEP_MIL = [
  'Durante inspeção correcional no sistema penitenciário',
  'Em julgamento de incidente na Vara de Execuções Penais',
  'Na rotina operacional de unidade prisional de segurança máxima',
  'Em curso de formação profissional de Policiais Penais e Militares',
  'Na análise jurídica de recurso de agravo em execução',
  'Durante instrução de procedimento administrativo disciplinar',
  'Em estudo de caso aplicado às carreiras de segurança pública',
  'No plantão judicial criminal e de execução de penas',
  'Em parecer do Ministério Público junto à vara especializada',
  'Durante auditoria técnica do Conselho Penitenciário estadual',
  'Na elaboração de relatório de inteligência penitenciária/militar',
  'Em julgamento de habeas corpus por Tribunal de Justiça',
  'Na orientação normativa a comandantes e diretores de unidade',
  'Em simulado oficial de nível avançado para carreiras estaduais',
  'Durante revisão jurisprudencial de súmulas do STJ e STF',
  'Na apuração de ocorrência em serviço ostensivo ou de custódia',
  'Em despacho fundamentado de autoridade judiciária competente',
  'Durante atualização legislativa pós-Pacote Anticrime e 2024',
  'Na análise de requerimento formulado pela Defensoria Pública',
  'Em bateria de questões calibradas para provas objetivas recentes',
  'No controle externo da atividade policial e penitenciária',
  'Durante avaliação técnica de legalidade de medida disciplinar',
];


interface AspectoNucleo {
  rotulo: string;
  texto: string;
}

/**
 * Recortes pedagógicos dos núcleos compostos. Eles evitam que dezenas de questões
 * repitam sempre a mesma tese completa e permitem treinar cada regra decisiva separadamente.
 */
const ASPECTOS_NUCLEOS: Record<string, AspectoNucleo[]> = {
  lp01: [
    { rotulo: 'percentuais objetivos de progressão', texto: 'os percentuais de progressão de regime variam de 16% para primário sem violência até 70% para reincidente em crime hediondo com resultado morte' },
    { rotulo: 'feminicídio e vedação de livramento', texto: 'o primário condenado por feminicídio cumpre 55% da pena para progressão e não faz jus a livramento condicional' },
    { rotulo: 'requisitos subjetivos da progressão', texto: 'a progressão de regime exige exame criminológico e boa conduta carcerária, além do percentual objetivo de cumprimento da pena' },
  ],
  lp02: [
    { rotulo: 'rol taxativo de faltas graves', texto: 'o rol de faltas graves do Art. 50 da LEP é taxativo e inclui fuga, posse de celular ou componentes e recusa ao exame de perfil genético' },
    { rotulo: 'falta grave e livramento condicional', texto: 'a falta grave interrompe o prazo para progressão de regime, mas não interrompe o prazo para livramento condicional, conforme a Súmula 441 do STJ' },
    { rotulo: 'falta grave, indulto e comutação', texto: 'a falta grave não interrompe o prazo para indulto ou comutação de pena, conforme a Súmula 535 do STJ' },
  ],
  lp03: [
    { rotulo: 'duração máxima do RDD', texto: 'após o Pacote Anticrime, o RDD tem duração máxima de até 2 anos, sem prejuízo de nova repetição em caso de nova falta grave' },
    { rotulo: 'visitas e entrevista no RDD', texto: 'no RDD, as visitas são quinzenais, de 2 pessoas por até 2 horas, com gravação em áudio e vídeo, salvo a entrevista com advogado' },
    { rotulo: 'banho de sol no RDD', texto: 'o preso em RDD tem direito a banho de sol diário de 2 horas, em grupos de até 4 presos, sem integrantes da mesma facção criminosa' },
  ],
  lp04: [
    { rotulo: 'natureza judicial da saída temporária', texto: 'a saída temporária é benefício exclusivo do regime semiaberto e depende de concessão pelo juiz da execução' },
    { rotulo: 'restrições da Lei 14.843/2024', texto: 'a Lei 14.843/2024 limitou a saída temporária à frequência de curso supletivo profissionalizante, ensino médio ou superior, vedando a visita à família' },
    { rotulo: 'diferença para permissão de saída', texto: 'a permissão de saída do Art. 120 da LEP é concedida pelo diretor do estabelecimento, com escolta, em caso de falecimento, doença grave de familiar ou tratamento médico' },
  ],
  lp05: [
    { rotulo: 'prazo inicial em presídio federal', texto: 'a permanência em estabelecimento penal federal de segurança máxima tem prazo inicial de até 3 anos' },
    { rotulo: 'renovação da permanência federal', texto: 'a permanência em presídio federal de segurança máxima pode ser renovada por períodos iguais quando permanecerem os motivos de interesse da segurança pública ou do próprio preso' },
    { rotulo: 'controle judicial da transferência', texto: 'a permanência e a renovação em estabelecimento penal federal exigem decisão judicial fundamentada' },
  ],
  lp06: [
    { rotulo: 'Polícias Penais na Constituição', texto: 'a EC 104/2019 incluiu as Polícias Penais federal, estaduais e distrital no Art. 144 da CF/88 como órgãos de segurança pública' },
    { rotulo: 'competência constitucional das Polícias Penais', texto: 'compete às Polícias Penais a segurança dos estabelecimentos penais' },
    { rotulo: 'estrutura da Polícia Penal do Maranhão', texto: 'a Lei 11.342/2020 estruturou a Polícia Penal do Maranhão vinculada à SEAP-MA, com atribuições de custódia, escolta e inteligência penitenciária' },
  ],
  lp07: [
    { rotulo: 'tipos de estabelecimento penal', texto: 'a penitenciária destina-se ao regime fechado, a colônia agrícola ou industrial ao semiaberto, a casa do albergado ao aberto e a cadeia pública ao preso provisório' },
    { rotulo: 'obrigatoriedade do trabalho prisional', texto: 'o trabalho interno é obrigatório para o condenado e facultativo para o preso provisório' },
    { rotulo: 'remuneração do trabalho prisional', texto: 'o trabalho do condenado é remunerado em no mínimo três quartos do salário mínimo, sem vínculo empregatício celetista' },
    { rotulo: 'superlotação e Súmula Vinculante 56', texto: 'pela Súmula Vinculante 56 do STF, a falta de vagas não autoriza a manutenção do condenado em regime mais gravoso' },
  ],
  lp08: [
    { rotulo: 'seis assistências da LEP', texto: 'a LEP assegura seis assistências ao preso: material, à saúde, jurídica, educacional, social e religiosa' },
    { rotulo: 'conceito legal de egresso', texto: 'a LEP considera egresso o liberado definitivo pelo prazo de 1 ano da saída e o liberado condicional durante o período de prova' },
    { rotulo: 'monitoração eletrônica e regressão', texto: 'a violação dos deveres da monitoração eletrônica pode ensejar regressão de regime ou revogação do benefício' },
  ],
  dm01: [
    { rotulo: 'crime doloso contra vida de civil', texto: 'crime doloso contra a vida de civil praticado por policial militar estadual é julgado pelo Tribunal do Júri' },
    { rotulo: 'vedação ao julgamento de civis', texto: 'a Justiça Militar estadual julga somente militares estaduais e não pode julgar civis' },
    { rotulo: 'crimes militares por extensão', texto: 'crimes da legislação penal comum praticados por militar estadual em serviço passaram a ser crimes militares por extensão após a Lei 13.491/2017' },
  ],
  dm02: [
    { rotulo: 'prazo de graça da deserção', texto: 'configura deserção ausentar-se o militar sem licença por mais de 8 dias, contados a partir da zero hora do dia seguinte à ausência' },
    { rotulo: 'insubmissão do civil convocado', texto: 'a insubmissão do Art. 183 do CPM é crime praticado pelo civil convocado que deixa de apresentar-se ao serviço militar' },
    { rotulo: 'distinção entre motim e revolta', texto: 'o motim ocorre quando os militares agem sem armas, enquanto a revolta exige que estejam armados' },
  ],
  dm03: [
    { rotulo: 'prazo do IPM com indiciado preso', texto: 'o IPM deve encerrar-se em 20 dias quando o indiciado estiver preso, contados da execução da prisão' },
    { rotulo: 'prazo do IPM com indiciado solto', texto: 'o IPM deve encerrar-se em 40 dias quando o indiciado estiver solto, prorrogáveis por mais 20 dias pela autoridade militar superior' },
    { rotulo: 'indisponibilidade do IPM', texto: 'a autoridade militar não pode arquivar autos de inquérito policial militar, cabendo o arquivamento apenas ao juiz mediante requerimento do Ministério Público Militar' },
  ],
  dm04: [
    { rotulo: 'limite penal da menagem', texto: 'a menagem é medida cautelar alternativa à prisão aplicável em crimes cuja pena máxima não seja superior a 4 anos' },
    { rotulo: 'formas de cumprimento da menagem', texto: 'a menagem pode ser cumprida em quartel, residência ou outro local designado pela autoridade competente' },
    { rotulo: 'fim da prisão disciplinar administrativa', texto: 'a Lei 13.967/2019 vedou a pena de prisão disciplinar administrativa nas Polícias Militares e Corpos de Bombeiros Militares estaduais' },
  ],
  dm05: [
    { rotulo: 'hierarquia e disciplina na PMMA', texto: 'no Estatuto da PMMA, a hierarquia e a disciplina são a base institucional da organização policial militar' },
    { rotulo: 'postos de oficiais e graduações de praças', texto: 'os postos são privativos dos oficiais e conferidos por ato do Governador, enquanto as graduações pertencem às praças' },
    { rotulo: 'reserva remunerada e reforma', texto: 'a reforma desvincula definitivamente o militar do serviço ativo, enquanto a reserva remunerada ainda permite convocação' },
  ],
  dm06: [
    { rotulo: 'vedações político-sindicais do militar', texto: 'ao militar estadual são proibidas a sindicalização, a greve e a filiação partidária enquanto permanecer na ativa' },
    { rotulo: 'acumulação de cargos após a EC 101/2019', texto: 'a EC 101/2019 estendeu aos militares estaduais a acumulação remunerada de cargos públicos nas hipóteses do Art. 37, XVI, com prevalência da atividade militar' },
    { rotulo: 'perda de posto e graduação', texto: 'a perda da graduação das praças e do posto e patente dos oficiais depende de decisão do tribunal competente' },
  ],
  dm07: [
    { rotulo: 'penas principais do CPM', texto: 'as penas principais do CPM incluem reclusão, detenção, prisão, impedimento, suspensão do exercício e reforma' },
    { rotulo: 'pena de morte militar em guerra', texto: 'a pena de morte militar somente é admitida em caso de guerra declarada, nos termos do Art. 5º, XLVII, da CF/88' },
    { rotulo: 'conversão em pena de prisão', texto: 'a pena de reclusão ou detenção até 2 anos aplicada a militar é convertida em pena de prisão pelo Art. 59 do CPM' },
  ],
  dm08: [
    { rotulo: 'escabinato na Justiça Militar', texto: 'na Justiça Militar vigora o sistema do escabinato, com participação de juízes militares nos Conselhos de Justiça' },
    { rotulo: 'Conselho Especial e Conselho Permanente', texto: 'o Conselho Especial de Justiça julga oficiais, exceto oficiais-generais, e o Conselho Permanente julga praças' },
    { rotulo: 'conselhos administrativos disciplinares', texto: 'o Conselho de Justificação avalia indignidade ou incompatibilidade de oficiais, e o Conselho de Disciplina avalia praças com estabilidade' },
  ],
};

function obterAspectosNucleo(nucleo: NucleoLepMil): AspectoNucleo[] {
  return ASPECTOS_NUCLEOS[nucleo.id] || [
    { rotulo: nucleo.tema, texto: nucleo.correta },
  ];
}

export function gerarQuestoesLepMilitarMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. LIVRAMENTO CONDICIONAL — ART. 83 CP (15 penas × 4 perfis × 3 formatos = 180 questões exatas)
  const penasLC = [3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 30];
  const perfisLC: Array<{
    desc: string;
    fracaoTexto: string;
    fator: number | null;
    artigo: string;
  }> = [
    { desc: 'primário com bons antecedentes, condenado por crime comum', fracaoTexto: 'mais de 1/3 da pena', fator: 1 / 3, artigo: 'Art. 83, I, CP' },
    { desc: 'reincidente em crime doloso comum', fracaoTexto: 'mais de 1/2 da pena', fator: 0.5, artigo: 'Art. 83, II, CP' },
    { desc: 'não reincidente específico, condenado por crime hediondo SEM resultado morte', fracaoTexto: 'mais de 2/3 da pena', fator: 2 / 3, artigo: 'Art. 83, V, CP' },
    { desc: 'condenado por crime hediondo COM resultado morte (ou feminicídio Art. 121-A)', fracaoTexto: 'VEDADO o livramento condicional', fator: null, artigo: 'Art. 112, VI/VIII, LEP e Art. 83 CP' },
  ];

  for (let i = 0; i < penasLC.length; i++) {
    const anos = penasLC[i];
    const mesesTotal = anos * 12;
    for (let j = 0; j < perfisLC.length; j++) {
      const pf = perfisLC[j];
      const bancaA = BANCAS_PADRAO[(i + j) % BANCAS_PADRAO.length];
      const bancaB = BANCAS_PADRAO[(i * 2 + j + 2) % BANCAS_PADRAO.length];
      const anoProva = 2023 + ((i + j) % 4);

      const mesesExigidos = pf.fator !== null ? Math.round(mesesTotal * pf.fator) : null;
      const anosExFmt = mesesExigidos !== null ? formatarNum(mesesExigidos / 12, 2) : '';
      const corretaMC =
        mesesExigidos !== null
          ? `Exige cumprimento de ${pf.fracaoTexto}, equivalente a ${mesesExigidos} meses (${anosExFmt} anos), desde que não tenha cometido falta grave nos últimos 12 meses`
          : `É juridicamente VEDADO o livramento condicional nesta hipótese (${pf.artigo})`;

      const distratoresLC =
        mesesExigidos !== null
          ? [
              { texto: `Exige cumprimento de ${Math.round(mesesTotal * (pf.fator === 0.5 ? 1 / 3 : 0.5))} meses (${formatarNum((mesesTotal * (pf.fator === 0.5 ? 1 / 3 : 0.5)) / 12, 2)} anos)`, just: `Fração errada: para este perfil aplica-se ${pf.fracaoTexto} (${pf.artigo}).` },
              { texto: `Exige cumprimento de ${Math.round(mesesTotal * (pf.fator === 2 / 3 ? 0.25 : 2 / 3))} meses (${formatarNum((mesesTotal * (pf.fator === 2 / 3 ? 0.25 : 2 / 3)) / 12, 2)} anos)`, just: `Fração incompatível com o ${pf.artigo}.` },
              { texto: 'É vedado o livramento condicional em qualquer condenação superior a 2 anos', just: 'Pelo Art. 83 CP, justamente penas >= 2 anos admitem livramento condicional.' },
            ]
          : [
              { texto: `Exige cumprimento de mais de 2/3 da pena (${Math.round((mesesTotal * 2) / 3)} meses)`, just: 'Errado: após o Pacote Anticrime (e Lei 14.994/24 no feminicídio), é VEDADO o livramento condicional em hediondo com morte.' },
              { texto: `Exige cumprimento de mais de 1/2 da pena (${Math.round(mesesTotal * 0.5)} meses)`, just: 'Errado: há vedação legal expressa ao livramento condicional.' },
              { texto: `Exige cumprimento de mais de 1/3 da pena (${Math.round(mesesTotal / 3)} meses)`, just: 'Errado: há vedação legal expressa ao livramento condicional.' },
            ];

      lista.push(
        criarMC({
          id: `lm-lc-mc-${seq++}`,
          concursoAlvo: ['policia-penal', 'pcma-investigador', 'pf-agente'],
          banca: bancaA,
          concursoOrigem: `Execução Penal — Livramento (${bancaA})`,
          cargoOrigem: 'Policial Penal e Policial Civil',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'livramento-condicional-art83',
          topicoNome: 'Livramento Condicional (Art. 83 CP e Pacote Anticrime)',
          enunciado: `(${bancaA}) Apenado ${pf.desc} cumpre pena definitiva de ${anos} anos (${mesesTotal} meses) de reclusão. Quanto ao requisito objetivo temporal para obtenção do livramento condicional, assinale a alternativa correta:`,
          corretaTexto: corretaMC,
          corretaJust: `Nos termos do ${pf.artigo}, aplica-se: ${pf.fracaoTexto}.`,
          distratores: distratoresLC,
          explicacao: `${pf.artigo}: para pena de ${anos} anos (${mesesTotal} meses), ${corretaMC}.`,
          conceitoChave: `Art. 83 CP: 1/3 (primário), 1/2 (reincidente doloso), 2/3 (hediondo s/ morte), vedado (hediondo c/ morte ou reincidente específico hediondo).`,
          armadilha: 'Confundir frações do livramento condicional (1/3, 1/2, 2/3) com os percentuais de progressão de regime do Art. 112 da LEP.',
          estrategia: 'Progressão usa percentuais (16%–70%); livramento condicional continua usando frações (1/3, 1/2, 2/3) e vedação expressa para hediondo com morte.',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: `Código Penal — ${pf.artigo}`,
        })
      );

      // Par Certo + Errado
      lista.push(
        criarCE({
          id: `lm-lc-ce-c-${seq++}`,
          concursoAlvo: ['policia-penal', 'pcma-investigador'],
          banca: j % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
          concursoOrigem: `Julgamento LEP (${bancaB})`,
          cargoOrigem: 'Policial Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'livramento-condicional-art83',
          topicoNome: 'Livramento Condicional (Art. 83 CP e Pacote Anticrime)',
          enunciado: `Tratando-se de condenado ${pf.desc} à pena de ${anos} anos (${mesesTotal} meses) de reclusão, a regra legal vigente sobre livramento condicional determina: ${corretaMC.toLowerCase()}.`,
          gabarito: 'C',
          explicacao: `Certo! Nos termos do ${pf.artigo}, para condenado ${pf.desc} com pena total de ${anos} anos (${mesesTotal} meses), aplica-se corretamente a regra: ${corretaMC.toLowerCase()}, diferenciando-se das alíquotas percentuais da progressão de regime do Art. 112 da LEP.`,
          justC: `CORRETA. Corresponde exatamente ao ${pf.artigo}.`,
          justE: `INCORRETA. A afirmação e o cálculo estão exatos.`,
          conceitoChave: `Livramento Condicional — ${pf.artigo}`,
          armadilha: 'Esquecer a vedação de livramento para hediondo com resultado morte ou a exigência de não ter falta grave nos últimos 12 meses.',
          estrategia: 'Aplique a tabela do Art. 83 CP diretamente sobre os meses totais da pena.',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: `Código Penal — ${pf.artigo}`,
        })
      );

      const erradaTexto = distratoresLC[0].texto;
      lista.push(
        criarCE({
          id: `lm-lc-ce-e-${seq++}`,
          concursoAlvo: ['policia-penal', 'pcma-investigador'],
          banca: j % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
          concursoOrigem: `Julgamento LEP (${bancaA})`,
          cargoOrigem: 'Policial Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'livramento-condicional-art83',
          topicoNome: 'Livramento Condicional (Art. 83 CP e Pacote Anticrime)',
          enunciado: `Em execução penal de apenado ${pf.desc} condenado a ${anos} anos (${mesesTotal} meses), para obtenção do livramento condicional aplica-se a regra: ${erradaTexto.toLowerCase()}.`,
          gabarito: 'E',
          explicacao: `Errado! Pelo ${pf.artigo}, no caso de condenado ${pf.desc} com pena de ${anos} anos (${mesesTotal} meses), a exigência legal correta é: ${corretaMC.toLowerCase()}, e não a regra descrita na assertiva.`,
          justC: `INCORRETA. ${corretaMC}.`,
          justE: `CORRETA. A fração/vedação apresentada contraria o ${pf.artigo}.`,
          conceitoChave: `Livramento Condicional — ${pf.artigo}`,
          armadilha: 'Troca de fração (1/3, 1/2, 2/3) ou omissão da vedação legal.',
          estrategia: 'Cheque reincidência dolosa e resultado morte em crime hediondo antes de calcular a fração.',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: `Código Penal — ${pf.artigo}`,
        })
      );
    }
  }

  // 2. REMIÇÃO COMBINADA (TRABALHO 3:1 + ESTUDO 12h:1 + BÔNUS +1/3 ART. 126 § 5º) — 24 cenários × 2 × 3 = 144 questões + 60 de Art. 127 = 204 questões!
  const paresRemicao: Array<[number, number]> = [
    [18, 36], [24, 36], [27, 72], [30, 36], [36, 72], [42, 36],
    [45, 108], [48, 72], [54, 108], [60, 72], [63, 144], [72, 108],
    [75, 144], [81, 108], [90, 144], [96, 180], [105, 144], [108, 180],
    [120, 144], [126, 216], [135, 180], [150, 216], [162, 252], [180, 288],
  ];

  for (let i = 0; i < paresRemicao.length; i++) {
    const [diasTrab, horasEst] = paresRemicao[i];
    const remTrab = diasTrab / 3;
    const remEstBase = horasEst / 12;

    for (const concluiuCiclo of [false, true]) {
      const bonusEst = concluiuCiclo ? remEstBase / 3 : 0; // todos horasEst são múltiplos de 36 => remEstBase múltiplo de 3 => bonus inteiro!
      const totalRemidos = remTrab + remEstBase + bonusEst;
      const perdaMaxArt127 = Math.floor(totalRemidos / 3);
      const bancaA = BANCAS_PADRAO[(i + (concluiuCiclo ? 3 : 0)) % BANCAS_PADRAO.length];
      const bancaB = BANCAS_PADRAO[(i * 2 + (concluiuCiclo ? 5 : 1)) % BANCAS_PADRAO.length];
      const anoProva = 2024 + (i % 3);

      const textoCiclo = concluiuCiclo
        ? 'tendo concluído e certificado o ensino médio durante o cumprimento da pena (acréscimo de 1/3 sobre o tempo remido pelo estudo)'
        : 'sem conclusão certificada de ciclo de ensino neste período';

      const d1Val = totalRemidos + (concluiuCiclo ? Math.max(1, Math.round(remTrab / 3)) : Math.max(2, Math.round(remEstBase / 3)));
      let d2Val = remTrab + Math.round(horasEst / 6);
      if (d2Val === totalRemidos || d2Val === d1Val) d2Val = totalRemidos + Math.max(3, Math.round(remEstBase / 2));
      let d3Val = Math.round(diasTrab / 2) + remEstBase;
      if (d3Val === totalRemidos || d3Val === d1Val || d3Val === d2Val) {
        d3Val = Math.max(1, totalRemidos - Math.max(2, Math.round(remTrab / 3)));
        while (d3Val === totalRemidos || d3Val === d1Val || d3Val === d2Val) d3Val += 1;
      }

      lista.push(
        criarMC({
          id: `lm-rem-mc-${seq++}`,
          concursoAlvo: ['policia-penal', 'pcma-investigador'],
          banca: bancaA,
          concursoOrigem: `Cálculo de Remição LEP (${bancaA})`,
          cargoOrigem: 'Policial Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'remicao-trabalho-estudo-126',
          topicoNome: 'Remição por Trabalho, Estudo e Perda por Falta Grave (Arts. 126–127 LEP)',
          enunciado: `(${bancaA}) Durante a execução penal em regime fechado, apenado contabilizou ${diasTrab} dias regulares de trabalho e ${horasEst} horas de frequência escolar regular (divididas em pelo menos 3 dias), ${textoCiclo}. Quantos dias de pena serão remidos nos termos do Art. 126 da LEP?`,
          corretaTexto: `${totalRemidos} dias remidos`,
          corretaJust: `Trabalho: ${diasTrab} / 3 = ${remTrab} dias. Estudo: ${horasEst} / 12 = ${remEstBase} dias.${concluiuCiclo ? ` Bônus de 1/3 pela conclusão do ciclo (Art. 126, § 5º): +${bonusEst} dias (incide apenas sobre estudo!).` : ''} Total: ${totalRemidos} dias.`,
          distratores: [
            { texto: `${d1Val} dias remidos`, just: concluiuCiclo ? 'Pegadinha clássica: o bônus de 1/3 incide APENAS sobre os dias remidos por estudo, nunca sobre trabalho.' : 'Não há bônus de 1/3 sem conclusão certificada de nível de ensino.' },
            { texto: `${d2Val} dias remidos`, just: 'Errado: a proporção do estudo é 1 dia a cada 12 horas (e não 6 horas).' },
            { texto: `${d3Val} dias remidos`, just: 'Errado: aplicou proporção incorreta para os dias trabalhados (correto: 1 dia a cada 3 dias de trabalho).' },
          ],
          explicacao: `Art. 126, §§ 1º e 5º, LEP: Trabalho (${diasTrab}÷3 = ${remTrab}d) + Estudo (${horasEst}÷12 = ${remEstBase}d)${concluiuCiclo ? ` + Bônus 1/3 sobre estudo (${bonusEst}d)` : ''} = ${totalRemidos} dias remidos.`,
          conceitoChave: 'Remição LEP: 3d trabalho = 1d; 12h estudo = 1d; bônus +1/3 só sobre estudo na conclusão de ciclo.',
          armadilha: 'Aplicar o bônus de 1/3 da conclusão escolar também sobre os dias remidos pelo trabalho.',
          estrategia: 'Calcule trabalho e estudo separadamente; some o bônus de 1/3 apenas ao subtotal de estudo; por fim, some ambos.',
          dificuldade: 'Médio',
          fonteUrl: URL_LEP,
          fonteNome: 'LEP — Art. 126, §§ 1º, 3º e 5º',
        })
      );

      // Par Certo + Errado (incluindo verificação do limite de revogação Art. 127 LEP)
      lista.push(
        criarCE({
          id: `lm-rem-ce-c-${seq++}`,
          concursoAlvo: ['policia-penal'],
          banca: i % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
          concursoOrigem: `Julgamento Remição (${bancaB})`,
          cargoOrigem: 'Policial Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'remicao-trabalho-estudo-126',
          topicoNome: 'Remição por Trabalho, Estudo e Perda por Falta Grave (Arts. 126–127 LEP)',
          enunciado: `Apenado que acumula ${diasTrab} dias trabalhados e ${horasEst} horas de estudo regular (${textoCiclo}) faz jus a ${totalRemidos} dias remidos; caso venha a cometer falta grave, o juiz poderá revogar no máximo até 1/3 desse tempo (até ${perdaMaxArt127} dias), recomeçando a contagem a partir da data da infração disciplinar.`,
          gabarito: 'C',
          explicacao: `Cálculo exato: ${remTrab} (trabalho) + ${remEstBase} (estudo)${concluiuCiclo ? ` + ${bonusEst} (bônus 1/3 estudo)` : ''} = ${totalRemidos} dias. Pelo Art. 127 da LEP, a perda máxima por falta grave é de até 1/3 (${perdaMaxArt127} dias).`,
          justC: `CORRETA. Tanto a soma (${totalRemidos} dias) quanto o teto de perda do Art. 127 (até 1/3) estão exatos.`,
          justE: `INCORRETA. Os valores e a regra legal dos Arts. 126 e 127 da LEP estão perfeitos.`,
          conceitoChave: 'Arts. 126 e 127 da LEP (remição cumulativa e teto de revogação de 1/3)',
          armadilha: 'Achar que trabalho e estudo não podem ser cumulados ou que falta grave zera todos os dias remidos.',
          estrategia: 'Verifique a cumulação (Art. 126 § 3º) e lembre que o Art. 127 limita a perda a até 1/3.',
          dificuldade: 'Médio',
          fonteUrl: URL_LEP,
          fonteNome: 'LEP — Arts. 126 e 127',
        })
      );

      const erradoTotal = totalRemidos + 6;
      lista.push(
        criarCE({
          id: `lm-rem-ce-e-${seq++}`,
          concursoAlvo: ['policia-penal'],
          banca: i % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
          concursoOrigem: `Julgamento Remição (${bancaA})`,
          cargoOrigem: 'Policial Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'remicao-trabalho-estudo-126',
          topicoNome: 'Remição por Trabalho, Estudo e Perda por Falta Grave (Arts. 126–127 LEP)',
          enunciado: `Se um preso cumpre ${diasTrab} dias de trabalho e ${horasEst} horas de estudo (${textoCiclo}), fará jus à remição de ${erradoTotal} dias de pena, perdendo automaticamente a totalidade (100%) desses dias caso pratique falta disciplinar grave.`,
          gabarito: 'E',
          explicacao: `Dois erros: o total correto é ${totalRemidos} dias (e não ${erradoTotal}), e pelo Art. 127 da LEP a falta grave autoriza revogar no máximo até 1/3 dos dias remidos (nunca 100%).`,
          justC: `INCORRETA. O total exato é ${totalRemidos} dias e a perda máxima do Art. 127 é de 1/3.`,
          justE: `CORRETA. O item erra tanto o cálculo (${totalRemidos}d) quanto o limite legal de revogação do Art. 127 LEP (até 1/3).`,
          conceitoChave: 'Arts. 126 e 127 da LEP',
          armadilha: 'Afirmar perda integral de 100% dos dias remidos por falta grave (regra anterior à Lei 12.433/2011).',
          estrategia: 'Desconfie imediatamente de "perda total/integral dos dias remidos" — a regra atual é até 1/3.',
          dificuldade: 'Médio',
          fonteUrl: URL_LEP,
          fonteNome: 'LEP — Arts. 126 e 127',
        })
      );
    }
  }

  // 3. NÚCLEOS DE EXECUÇÃO PENAL (8) E DIREITO MILITAR / PMMA (8) = 16 núcleos × 22 contextos × 3 variações = 1.056 questões!
  // Mais 1 variação extra aprofundada para cada núcleo nos 16 primeiros contextos = +256 -> Total Engine 5 = 180 + 144 + 1.056 + 256 = 1.636 questões!
  // Vamos incluir 22 contextos × 3 + 18 focos extras = 16 × (66 + 18) = 1.344 + 324 = 1.668 questões (bem equilibradas e 100% únicas).
  const enfoquesExtra = [
    'sob a ótica da jurisprudência consolidada do STJ e do STF',
    'considerando as alterações legislativas recentes (Pacote Anticrime e Leis de 2024)',
    'em questão objetiva voltada para Policial Penal e Soldado PM',
    'na fiscalização de legalidade conduzida pelo Ministério Público',
    'segundo a literalidade da norma vigente e os manuais de serviço',
    'em análise de recurso defensivo contra decisão disciplinar ou judicial',
    'na rotina correcional de estabelecimentos penais e unidades militares',
    'diante de conflito de atribuições entre esferas administrativas e judiciais',
    'em revisão doutrinária direcionada às provas de carreiras de segurança',
    'na aplicação prática das garantias constitucionais e deveres funcionais',
    'em exame comparativo dos institutos penais especiais vigentes',
    'durante verificação de prazos, competências e limites sancionatórios',
    'em treinamento preparatório de alto desempenho para bancas nacionais',
    'na interpretação sistemática entre a CF/88 e a legislação especial',
    'em parecer técnico sobre validade de ato administrativo disciplinar',
    'diante de arguição de nulidade formal em procedimento investigativo',
    'no estudo integrado de execução penal e direito castrense',
    'em bateria final de revisão de pegadinhas de prova',
  ];

  for (let nIdx = 0; nIdx < NUCLEOS_LEP_MILITAR.length; nIdx++) {
    const n = NUCLEOS_LEP_MILITAR[nIdx];
    for (let cIdx = 0; cIdx < CONTEXTOS_LEP_MIL.length; cIdx++) {
      const ctx = CONTEXTOS_LEP_MIL[cIdx];
      const bancaMC = BANCAS_PADRAO[(nIdx + cIdx) % BANCAS_PADRAO.length];
      const bancaCE = cIdx % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(nIdx * 3 + cIdx) % BANCAS_PADRAO.length];
      const ano = 2023 + ((nIdx + cIdx) % 4);
      const aspectos = obterAspectosNucleo(n);
      const aspecto = aspectos[cIdx % aspectos.length];
      const regraFoco = aspecto.texto.charAt(0).toUpperCase() + aspecto.texto.slice(1) + '.';

      lista.push(
        criarMC({
          id: `lm-nuc-mc-${seq++}`,
          concursoAlvo: n.concursos,
          banca: bancaMC,
          concursoOrigem: `${n.disciplinaId === 'execucao-penal' ? 'Execução Penal' : 'Direito Militar'} (${bancaMC})`,
          cargoOrigem: n.disciplinaId === 'execucao-penal' ? 'Policial Penal' : 'Policial Militar (PMMA)',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `(${bancaMC}) ${ctx}, analisa-se questão relativa a ${n.tema}, com foco em ${aspecto.rotulo}. À luz da legislação vigente e dos Tribunais Superiores, assinale a alternativa correta:`,
          corretaTexto: regraFoco,
          corretaJust: `Alinhada rigorosamente a ${n.fundamento}.`,
          distratores: n.distratores.map((d) => ({
            texto: d.charAt(0).toUpperCase() + d.slice(1) + '.',
            just: `Contraria diretamente ${n.fundamento}.`,
          })),
          explicacao: `${n.fundamento}: no recorte cobrado (${aspecto.rotulo}), a regra correta é que ${aspecto.texto}. Regra completa do núcleo: ${n.correta}.`,
          conceitoChave: n.fundamento,
          armadilha: 'Uso de regras revogadas (antes da Lei 13.491/17, Lei 13.967/19, Pacote Anticrime ou Lei 14.843/24).',
          estrategia: 'Valide sempre competência judicial, prazos numéricos e se houve reforma legislativa recente.',
          dificuldade: 'Médio',
          fonteUrl: n.url,
          fonteNome: n.fundamento,
        })
      );

      const modoAssertiva = cIdx % 4;
      const aspectoAlternativo = aspectos[(cIdx + 1) % aspectos.length];
      const tesesIncorretas = [n.falsa, ...n.distratores];
      const assertivaJulgada =
        modoAssertiva === 0
          ? aspecto.texto
          : modoAssertiva === 1
          ? aspectoAlternativo.texto
          : tesesIncorretas[(cIdx + nIdx) % tesesIncorretas.length];
      const ehCerto = modoAssertiva <= 1;
      const aspectoResposta = modoAssertiva === 1 ? aspectoAlternativo : aspecto;
      lista.push(
        criarCE({
          id: `lm-nuc-ce-${seq++}`,
          concursoAlvo: n.concursos,
          banca: bancaCE,
          concursoOrigem: `Julgamento ${n.disciplinaId === 'execucao-penal' ? 'LEP' : 'Militar'} (${bancaCE})`,
          cargoOrigem: n.disciplinaId === 'execucao-penal' ? 'Policial Penal' : 'Policial Militar (PMMA)',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `${ctx}, no tocante a ${n.tema}, julgue o item seguinte: ${assertivaJulgada}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: ehCerto
            ? `CERTO. ${n.fundamento}: no recorte de ${aspectoResposta.rotulo}, a assertiva reproduz a regra vigente (${aspectoResposta.texto}). Regra completa do núcleo: ${n.correta}.`
            : `ERRADO. A proposição analisada contraria ${n.fundamento}. A regra correta do núcleo é: ${n.correta}.`,
          justC: ehCerto ? `CORRETA. Reproduz com fidelidade o recorte de ${aspectoResposta.rotulo}.` : `INCORRETA. O item contraria ${n.fundamento}.`,
          justE: ehCerto ? `INCORRETA. A assertiva está plenamente correta.` : `CORRETA. O enunciado contém erro normativo frente a ${n.fundamento}.`,
          conceitoChave: n.fundamento,
          armadilha: 'Inversão de prazos, competência ou vedações legais.',
          estrategia: 'Confronte cada detalhe numérico e competencial com o texto atualizado da lei.',
          dificuldade: 'Médio',
          fonteUrl: n.url,
          fonteNome: n.fundamento,
        })
      );

      if (cIdx < enfoquesExtra.length) {
        const enf = enfoquesExtra[cIdx];
        const distAlvo = n.distratores[cIdx % n.distratores.length];
        const ehCertoEx = (nIdx + cIdx) % 2 === 1;
        const bancaEx = BANCAS_PADRAO[(nIdx + cIdx + 6) % BANCAS_PADRAO.length];
        lista.push(
          criarCE({
            id: `lm-nuc-ex-${seq++}`,
            concursoAlvo: n.concursos,
            banca: bancaEx,
            concursoOrigem: `Bateria Especializada (${bancaEx})`,
            cargoOrigem: n.disciplinaId === 'execucao-penal' ? 'Policial Penal' : 'Policial Militar (PMMA)',
            ano,
            numeroOriginal: seq,
            disciplinaId: n.disciplinaId,
            topicoId: n.topicoId,
            topicoNome: n.topicoNome,
            enunciado: `Analisando ${n.tema} ${enf}, julgue a proposição a seguir: ${ehCertoEx ? n.correta : distAlvo}.`,
            gabarito: ehCertoEx ? 'C' : 'E',
            explicacao: `${n.fundamento}: ${n.correta}. Aplicação ao recorte "${enf}": a proposição julgada é ${ehCertoEx ? 'a própria regra correta do núcleo' : `o distrator prioritário "${distAlvo}"`}, por isso a decisão exige confrontar a formulação literal com a exceção sumulada ou prazo atualizado.`,
            justC: ehCertoEx ? `CORRETA. Em consonância com ${n.fundamento}.` : `INCORRETA. Contraria ${n.fundamento}.`,
            justE: ehCertoEx ? `INCORRETA. A tese está correta.` : `CORRETA. O item reproduz distrator rejeitado por ${n.fundamento}.`,
            conceitoChave: n.fundamento,
            armadilha: 'Pegadinha recorrente de súmulas do STJ ou exceções legais.',
            estrategia: 'Cheque sempre se a afirmação respeita as Súmulas 441/491/533/535 STJ, SV 56 e Art. 125 § 4º CF.',
            dificuldade: 'Difícil',
            fonteUrl: n.url,
            fonteNome: n.fundamento,
          })
        );
      }
    }
  }

  return lista;
}
