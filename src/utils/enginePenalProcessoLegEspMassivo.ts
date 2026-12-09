import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_CARREIRAS,
  TODAS_POLICIAS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_CP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
const URL_CPP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm';
const URL_DROGAS = 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm';
const URL_MARIA = 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm';
const URL_ABUSO = 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm';
const URL_DH = 'https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm';

interface NucleoJuridico {
  id: string;
  disciplinaId: 'dir-penal' | 'dir-processual-penal' | 'legislacao-especial' | 'direitos-humanos';
  topicoId: string;
  topicoNome: string;
  tema: string;
  correta: string;
  falsa: string;
  distratores: [string, string, string];
  fundamento: string;
  url: string;
}

const NUCLEOS_PPL: NucleoJuridico[] = [
  // DIREITO PENAL
  {
    id: 'p01', disciplinaId: 'dir-penal', topicoId: 'aplicacao-lei-penal', topicoNome: 'Aplicação da Lei Penal no Tempo e Espaço',
    tema: 'teorias do tempo e do lugar do crime (Arts. 4º e 6º do CP)',
    correta: 'o Código Penal adota a teoria da atividade para o tempo do crime (momento da ação ou omissão) e a teoria da ubiquidade para o lugar do crime (onde ocorreu a ação/omissão ou o resultado)',
    falsa: 'o Código Penal adota a teoria do resultado para o tempo do crime e a teoria da atividade para o lugar do crime',
    distratores: [
      'o Código Penal adota a teoria da ubiquidade tanto para o tempo quanto para o lugar do crime',
      'a lei penal mais grave nunca se aplica ao crime continuado ou permanente, mesmo que entre em vigor antes da cessação (contrariando a Súmula 711 STF)',
      'as leis excepcionais e temporárias perdem a ultratividade assim que encerra o período de sua vigência',
    ],
    fundamento: 'Arts. 3º, 4º e 6º do CP; Súmula 711 STF (mnemônico LUTA)', url: URL_CP,
  },
  {
    id: 'p02', disciplinaId: 'dir-penal', topicoId: 'erro-tipo-proibicao', topicoNome: 'Teoria do Crime: Erro de Tipo e Erro de Proibição',
    tema: 'consequências jurídicas do erro de tipo essencial e do erro de proibição',
    correta: 'o erro sobre elemento constitutivo do tipo (erro de tipo) exclui sempre o dolo, mas permite a punição por crime culposo se previsto em lei; o erro de proibição inevitável isenta de pena por excluir a culpabilidade',
    falsa: 'o erro de tipo escusável exclui a culpabilidade por inexigibilidade de conduta diversa, mantendo íntegro o dolo do agente',
    distratores: [
      'o erro de proibição evitável isenta integralmente o réu de pena por ausência de tipicidade material',
      'no erro sobre a pessoa (Art. 20, § 3º), consideram-se as qualidades da vítima real atingida e não da vítima pretendida',
      'a descriminante putativa sobre a existência da norma autorizadora (erro de proibição indireto) exclui sempre o dolo do fato típico',
    ],
    fundamento: 'Arts. 20 e 21 do Código Penal', url: URL_CP,
  },
  {
    id: 'p03', disciplinaId: 'dir-penal', topicoId: 'iter-criminis', topicoNome: 'Iter Criminis: Tentativa, Desistência e Arrependimento',
    tema: 'diferença entre tentativa, desistência voluntária, arrependimento eficaz e arrependimento posterior',
    correta: 'na desistência voluntária e no arrependimento eficaz (Art. 15 CP — ponte de ouro), o agente responde apenas pelos atos já praticados; no arrependimento posterior (Art. 16 CP — ponte de prata), há redução de pena de 1/3 a 2/3 nos crimes sem violência ou grave ameaça',
    falsa: 'o arrependimento posterior aplica-se a qualquer crime, inclusive roubo com violência, desde que a reparação ocorra até a sentença condenatória',
    distratores: [
      'na desistência voluntária exige-se espontaneidade absoluta do agente, não bastando a voluntariedade sugerida por terceiro',
      'o crime impossível por ineficácia relativa do meio impede a punição da tentativa em qualquer hipótese',
      'o arrependimento posterior pode ser reconhecido mesmo quando a restituição da coisa ocorre após o recebimento da denúncia',
    ],
    fundamento: 'Arts. 14, 15, 16 e 17 do Código Penal', url: URL_CP,
  },
  {
    id: 'p04', disciplinaId: 'dir-penal', topicoId: 'crimes-contra-pessoa', topicoNome: 'Crimes contra a Pessoa e Feminicídio (Lei 14.994/2024)',
    tema: 'autonomia típica e pena do Feminicídio após a Lei 14.994/2024',
    correta: 'com a Lei 14.994/2024, o feminicídio passou a ser tipo penal autônomo no Art. 121-A do CP, com pena de reclusão de 20 a 40 anos, mantendo natureza hedionda e vedação de livramento condicional',
    falsa: 'o feminicídio continua previsto exclusivamente como qualificadora do homicídio no Art. 121, § 2º, VI, com pena de 12 a 30 anos',
    distratores: [
      'a Lei 14.994/2024 reduziu a pena mínima do feminicídio para 15 anos e permitiu progressão de regime com 40% para primários',
      'o feminicídio só se configura quando há vínculo conjugal formal entre agressor e vítima',
      'com a autonomia do Art. 121-A, o feminicídio deixou de ser crime doloso contra a vida de competência do Tribunal do Júri',
    ],
    fundamento: 'Art. 121-A do CP (inserido pela Lei 14.994/2024)', url: URL_CP,
  },
  {
    id: 'p05', disciplinaId: 'dir-penal', topicoId: 'crimes-patrimonio', topicoNome: 'Crimes contra o Patrimônio',
    tema: 'consumação do furto e do roubo (Teoria da Amotio — Súmula 582 STJ)',
    correta: 'consumam-se o furto e o roubo com a inversão da posse do bem mediante subtração (teoria da amotio/apprehensio), sendo prescindível a posse mansa, pacífica ou desvigiada',
    falsa: 'o roubo e o furto somente se consumam quando o agente logra retirar o bem da esfera de vigilância da vítima com posse mansa e pacífica',
    distratores: [
      'a existência de sistema de monitoramento eletrônico em supermercado torna o furto crime impossível por ineficácia absoluta (contrariando a Súmula 567 STJ)',
      'o emprego de arma branca no roubo deixou de constituir causa de aumento de pena após o Pacote Anticrime',
      'no latrocínio, se o agente mata a vítima mas não consegue subtrair o bem, responde apenas por tentativa de latrocínio (contrariando a Súmula 610 STF)',
    ],
    fundamento: 'Súmulas 582 e 567 STJ; Súmula 610 STF; Art. 157, § 2º, VII, CP', url: URL_CP,
  },
  {
    id: 'p06', disciplinaId: 'dir-penal', topicoId: 'crimes-adm-publica', topicoNome: 'Crimes contra a Administração Pública',
    tema: 'distinção entre Peculato, Concussão, Corrupção Passiva e Prevaricação',
    correta: 'na concussão (Art. 316) o funcionário exige vantagem indevida; na corrupção passiva (Art. 317) solicita, recebe ou aceita promessa; na prevaricação (Art. 319) retarda/deixa de praticar ato de ofício para satisfazer interesse ou sentimento pessoal',
    falsa: 'na corrupção passiva o verbo nuclear é exigir vantagem indevida, ao passo que na concussão o funcionário solicita ou recebe vantagem mediante acordo bilateral',
    distratores: [
      'a concussão exige o efetivo recebimento da vantagem indevida para sua consumação, tratando-se de crime material',
      'o peculato admite modalidade culposa apenas quando o servidor apropria-se dolosamente de dinheiro público',
      'a advocacia administrativa ocorre quando o particular oferece vantagem indevida a funcionário público para retardar ato de ofício',
    ],
    fundamento: 'Arts. 312, 316, 317, 319 e 321 do Código Penal', url: URL_CP,
  },
  {
    id: 'p07', disciplinaId: 'dir-penal', topicoId: 'concurso-crimes', topicoNome: 'Concurso de Crimes e Prescrição Penal',
    tema: 'concurso material, concurso formal (próprio/impróprio) e crime continuado',
    correta: 'no concurso material (Art. 69) somam-se as penas (cúmulo material); no concurso formal próprio (Art. 70, 1ª parte) aplica-se a exasperação, mas havendo desígnios autônomos (formal impróprio) somam-se as penas',
    falsa: 'no concurso formal impróprio, caracterizado por desígnios autônomos em crimes dolosos, aplica-se obrigatoriamente a regra da exasperação (pena mais grave aumentada de 1/6 até metade)',
    distratores: [
      'a pena do concurso formal próprio pode exceder a soma das penas que resultaria do concurso material (ignorando o concurso material benéfico)',
      'no crime continuado específico (crimes dolosos contra vítimas diferentes com violência/grave ameaça), a pena pode ser aumentada apenas de 1/6 a 2/3',
      'no concurso de crimes, a extinção da punibilidade pela prescrição incide sobre o total das penas somadas (contrariando o Art. 119 CP)',
    ],
    fundamento: 'Arts. 69, 70, 71 e 119 do Código Penal', url: URL_CP,
  },
  // DIREITO PROCESSUAL PENAL
  {
    id: 'pp01', disciplinaId: 'dir-processual-penal', topicoId: 'inquerito-policial', topicoNome: 'Inquérito Policial e Arquivamento (Art. 28 CPP)',
    tema: 'características do Inquérito Policial, Súmula Vinculante 14 e prazo de conclusão',
    correta: 'o inquérito policial é dispensável, inquisitivo, escrito, sigiloso (resguardado o acesso amplo do defensor aos elementos já documentados — SV 14) e indisponível (autoridade policial não pode mandar arquivar — Art. 17 CPP)',
    falsa: 'a autoridade policial pode arquivar diretamente o inquérito policial quando constatar atipicidade manifesta, sendo o defensor impedido de acessar peças já documentadas',
    distratores: [
      'a Súmula Vinculante 14 garante ao advogado acesso prévio às diligências investigativas ainda em andamento, como interceptações telefônicas não concluídas',
      'o prazo ordinário do inquérito policial estadual com investigado preso é de 30 dias, prorrogável indefinidamente sem controle judicial',
      'o vício ocorrido no inquérito policial contamina de nulidade absoluta a ação penal subsequente em qualquer hipótese',
    ],
    fundamento: 'Arts. 9º, 10, 17 e 20 do CPP; Súmula Vinculante 14 do STF', url: URL_CPP,
  },
  {
    id: 'pp02', disciplinaId: 'dir-processual-penal', topicoId: 'prisoes-cautelares', topicoNome: 'Prisões: Flagrante, Preventiva e Temporária',
    tema: 'modalidades de flagrante, audiência de custódia e vedação de preventiva de ofício',
    correta: 'é vedado ao juiz decretar prisão preventiva de ofício ou converter o flagrante em preventiva sem requerimento do MP, querelante, assistente ou representação da autoridade policial (Art. 311 CPP); o preso deve ser apresentado à audiência de custódia em até 24 horas',
    falsa: 'o juiz pode converter de ofício a prisão em flagrante em prisão preventiva durante a audiência de custódia, independentemente de requerimento do Ministério Público ou representação policial',
    distratores: [
      'o flagrante preparado (delito de ensaio) é plenamente válido para fundamentar condenação criminal (contrariando a Súmula 145 STF)',
      'a prisão temporária (Lei 7.960/89) pode ser decretada durante o curso da ação penal após o recebimento da denúncia',
      'nos crimes comuns, o prazo da prisão temporária é de 30 dias prorrogáveis por igual período',
    ],
    fundamento: 'Arts. 302, 310, 311 do CPP; Súmula 145 STF; Lei 7.960/89', url: URL_CPP,
  },
  {
    id: 'pp03', disciplinaId: 'dir-processual-penal', topicoId: 'cadeia-custodia-provas', topicoNome: 'Teoria da Prova e Cadeia de Custódia (Arts. 158-A a 158-F)',
    tema: 'etapas da cadeia de custódia, provas ilícitas por derivação e reconhecimento (Art. 226 CPP)',
    correta: 'a cadeia de custódia compreende 10 etapas (do reconhecimento ao descarte), inicia-se com a preservação do local ou procedimentos policiais/periciais; o procedimento de reconhecimento de pessoas do Art. 226 CPP é obrigatório sob pena de nulidade (STJ)',
    falsa: 'a cadeia de custódia inicia-se apenas com a chegada do vestígio ao Instituto de Criminalística, e o procedimento do Art. 226 do CPP constitui mera recomendação facultativa',
    distratores: [
      'a coleta de vestígios deve ser realizada preferencialmente por qualquer agente administrativo, dispensado o perito oficial mesmo quando disponível',
      'o ordenamento brasileiro rejeita a teoria da fonte independente e da descoberta inevitável como exceções às provas ilícitas por derivação',
      'a confissão do acusado supre integralmente a ausência do exame de corpo de delito nos crimes que deixam vestígios (contrariando o Art. 158 CPP)',
    ],
    fundamento: 'Arts. 157, 158, 158-A a 158-F e 226 do CPP; STJ HC 598.886', url: URL_CPP,
  },
  {
    id: 'pp04', disciplinaId: 'dir-processual-penal', topicoId: 'anpp-acao-penal', topicoNome: 'Ação Penal e ANPP (Art. 28-A CPP)',
    tema: 'requisitos objetivos e subjetivos do Acordo de Não Persecução Penal (Art. 28-A CPP)',
    correta: 'o ANPP exige confissão formal e circunstanciada, infração penal sem violência ou grave ameaça e pena mínima inferior a 4 anos, sendo vedado nos crimes praticados no âmbito de violência doméstica ou contra a mulher por razões do sexo feminino',
    falsa: 'o ANPP aplica-se a crimes com pena máxima inferior a 4 anos, dispensa confissão do investigado e é cabível em crimes de violência doméstica contra a mulher',
    distratores: [
      'o ANPP constitui direito subjetivo absoluto do investigado, podendo o juiz celebrá-lo diretamente mesmo contra a recusa motivada do Ministério Público',
      'o cumprimento integral do ANPP gera maus antecedentes e reincidência pelo prazo de 5 anos na folha criminal',
      'a autoridade policial tem legitimidade para propor e homologar o ANPP diretamente na fase de inquérito',
    ],
    fundamento: 'Art. 28-A do Código de Processo Penal (Lei 13.964/2019)', url: URL_CPP,
  },
  {
    id: 'pp05', disciplinaId: 'dir-processual-penal', topicoId: 'busca-apreensao-competencia', topicoNome: 'Busca Pessoal/Veicular (Art. 244 CPP) e Competência',
    tema: 'busca pessoal e veicular sem mandado judicial e critérios de fundada suspeita (STJ)',
    correta: 'a busca pessoal/veicular sem mandado exige fundada suspeita baseada em elementos objetivos e concretos de posse de arma proibida ou objetos/papéis que constituam corpo de delito, não bastando mero "tirocínio" subjetivo ou denúncia anônima isolada',
    falsa: 'a busca pessoal e veicular prescinde de fundada suspeita objetiva, bastando a intuição subjetiva do agente de segurança ou abordagem aleatória por atitude genérica',
    distratores: [
      'o acesso irrestrito aos dados e conversas de WhatsApp do celular do preso em flagrante independe de autorização judicial ou consentimento válido',
      'a busca domiciliar com mandado judicial pode ser executada durante a madrugada se houver autorização expressa do juiz',
      'na conexão entre crime de competência da Justiça Federal e crime da Justiça Estadual, os processos devem tramitar separadamente (contrariando a Súmula 122 STJ)',
    ],
    fundamento: 'Arts. 240 e 244 do CPP; STJ RHC 158.580; Súmula 122 STJ', url: URL_CPP,
  },
  {
    id: 'pp06', disciplinaId: 'dir-processual-penal', topicoId: 'recursos-tribunal-juri', topicoNome: 'Prazos Processuais, Recursos e Tribunal do Júri',
    tema: 'prazos de apelação, RESE, embargos de declaração e competência do Júri',
    correta: 'em regra no CPP, os prazos correm da intimação (Súmula 710 STF); a apelação e o RESE têm prazo de 5 dias e os embargos de declaração têm prazo de 2 dias; o Tribunal do Júri julga crimes dolosos contra a vida (consumados ou tentados) e conexos',
    falsa: 'no processo penal, os prazos recursais contam-se da juntada do mandado cumprido aos autos e o latrocínio é julgado pelo Tribunal do Júri',
    distratores: [
      'o prazo para interposição de embargos de declaração no CPP é de 5 dias úteis, suspendendo a prescrição',
      'os prazos processuais penais do CPP contam-se exclusivamente em dias úteis, por aplicação subsidiária do CPC/2015',
      'a decisão de pronúncia encerra o julgamento de mérito condenando o réu antes da submissão ao Conselho de Sentença',
    ],
    fundamento: 'Arts. 74, § 1º, 586, 593, 619 e 798 do CPP; Súmulas 603 e 710 STF', url: URL_CPP,
  },
  // LEGISLAÇÃO ESPECIAL E DIREITOS HUMANOS
  {
    id: 'le01', disciplinaId: 'legislacao-especial', topicoId: 'lei-drogas-11343', topicoNome: 'Lei de Drogas (11.343/06) e Tema 506 STF',
    tema: 'porte de maconha para uso pessoal (Tema 506 STF/2024) e tráfico privilegiado',
    correta: 'no Tema 506 (STF/2024), o porte de maconha para uso pessoal (critério quantitativo relativo de até 40g ou 6 plantas fêmeas) foi descriminalizado, permanecendo ilícito administrativo; o tráfico privilegiado (Art. 33, § 4º) não tem natureza hedionda (Art. 112, § 5º, LEP)',
    falsa: 'o STF legalizou a comercialização de maconha até 40 gramas e manteve o tráfico privilegiado do Art. 33, § 4º como crime equiparado a hediondo',
    distratores: [
      'o porte de 40g de maconha impede absolutamente a configuração de tráfico mesmo quando apreendidos balança de precisão e contabilidade do comércio ilícito',
      'o crime de associação para o tráfico (Art. 35) exige no mínimo três agentes reunidos com estabilidade e permanência',
      'a pena do tráfico privilegiado permite redução apenas de 1/6 a 1/3 e veda a substituição por penas restritivas de direitos',
    ],
    fundamento: 'Arts. 28, 33 § 4º e 35 da Lei 11.343/06; STF Tema 506 (RE 635.659)', url: URL_DROGAS,
  },
  {
    id: 'le02', disciplinaId: 'legislacao-especial', topicoId: 'lei-maria-penha-11340', topicoNome: 'Lei Maria da Penha (11.340/2006)',
    tema: 'ação penal na lesão corporal, medidas protetivas e vedações (Súmulas 536, 542 e 589 STJ)',
    correta: 'a ação penal na lesão corporal (mesmo leve) em violência doméstica contra a mulher é pública incondicionada (Súmula 542 STJ); é inaplicável o princípio da insignificância (Súmula 589 STJ), a Lei 9.099/95 e penas de cesta básica ou multa isolada',
    falsa: 'na lesão corporal leve praticada contra mulher no âmbito doméstico, a ação penal depende de representação da ofendida e admite transação penal ou suspensão condicional do processo',
    distratores: [
      'as medidas protetivas de urgência dependem necessariamente da instauração prévia de inquérito policial ou ação penal (contrariando a Lei 14.550/2023)',
      'o descumprimento de medida protetiva de urgência (Art. 24-A) configura apenas infração administrativa de desobediência civil',
      'o delegado de polícia nunca pode aplicar medida de afastamento do lar, mesmo em município que não seja sede de comarca',
    ],
    fundamento: 'Arts. 12-C, 17, 19 § 5º, 24-A e 41 da Lei 11.340/06; Súmulas 536, 542, 588 e 589 STJ', url: URL_MARIA,
  },
  {
    id: 'le03', disciplinaId: 'legislacao-especial', topicoId: 'lei-abuso-autoridade-13869', topicoNome: 'Lei de Abuso de Autoridade (13.869/2019)',
    tema: 'dolo específico, crime de hermenêutica e efeitos da condenação',
    correta: 'os crimes da Lei 13.869/2019 exigem dolo específico (prejudicar outrem, beneficiar a si/terceiro ou mero capricho/satisfação pessoal); a divergência na interpretação de lei não configura abuso; perda do cargo exige reincidência específica e motivação',
    falsa: 'os crimes de abuso de autoridade admitem modalidade culposa grave e geram automaticamente a perda do cargo público já na primeira condenação',
    distratores: [
      'a ação penal nos crimes da Lei 13.869/2019 é pública condicionada à representação da vítima',
      'o particular jamais pode responder como partícipe em crime de abuso de autoridade, ainda que ciente da condição de agente público do autor',
      'o uso de algemas é crime em qualquer prisão, independentemente de resistência ou fundado receio de fuga',
    ],
    fundamento: 'Arts. 1º, §§ 1º e 2º, 3º e 4º da Lei 13.869/2019; Súmula Vinculante 11 STF', url: URL_ABUSO,
  },
  {
    id: 'le04', disciplinaId: 'legislacao-especial', topicoId: 'lei-orcrim-12850', topicoNome: 'Organizações Criminosas (12.850/13) e Lavagem (9.613/98)',
    tema: 'conceito legal de organização criminosa, colaboração premiada e fases da lavagem de dinheiro',
    correta: 'organização criminosa exige 4 ou mais pessoas estruturalmente ordenadas com divisão de tarefas para infrações com pena máxima superior a 4 anos (ou transnacionais); a lavagem de dinheiro (3ª geração) admite qualquer infração penal antecedente e independe de condenação prévia pelo crime antecedente',
    falsa: 'organização criminosa configura-se a partir de 3 pessoas para qualquer contravenção penal, e a lavagem de dinheiro exige rol taxativo fechado de crimes antecedentes já transitados em julgado',
    distratores: [
      'a condenação criminal pode fundamentar-se exclusivamente nas declarações do agente colaborador, dispensando provas de corroboração',
      'a infiltração de agentes policiais em organização criminosa pode ser autorizada diretamente pelo Delegado de Polícia sem ordem judicial',
      'na lavagem de capitais, as três fases (colocação, ocultação/dissimulação e integração) devem ocorrer obrigatoriamente de forma cumulativa para consumação',
    ],
    fundamento: 'Arts. 1º, 4º § 16 e 10 da Lei 12.850/13; Arts. 1º e 2º da Lei 9.613/98', url: URL_CP,
  },
  {
    id: 'le05', disciplinaId: 'legislacao-especial', topicoId: 'estatuto-desarmamento-10826', topicoNome: 'Estatuto do Desarmamento (10.826/03) e Interceptação (9.296/96)',
    tema: 'posse irregular vs porte ilegal, crime de perigo abstrato e prazo de interceptação telefônica',
    correta: 'posse irregular (Art. 12) ocorre no interior da residência ou local de trabalho (titular/responsável legal); porte ilegal (Art. 14/16) ocorre fora desses limites e é crime de perigo abstrato; a interceptação telefônica (Lei 9.296/96) tem prazo inicial de 15 dias renováveis fundamentadamente',
    falsa: 'o porte ilegal de arma de fogo desmuniciada é atípico por ausência de potencialidade lesiva, e a interceptação telefônica só pode ser prorrogada uma única vez por mais 15 dias',
    distratores: [
      'a interceptação telefônica é admitida para apurar infrações punidas com detenção ou contravenções penais se houver requerimento do MP',
      'o delegado de polícia pode autorizar diretamente a captação ambiental e a interceptação telefônica em casos urgentes',
      'o porte de arma de fogo de uso restrito (Art. 16) é punido com detenção de 1 a 3 anos e admite fiança policial',
    ],
    fundamento: 'Arts. 12, 14 e 16 da Lei 10.826/03; Arts. 2º e 5º da Lei 9.296/96; STF/STJ', url: URL_CP,
  },
  {
    id: 'le06', disciplinaId: 'legislacao-especial', topicoId: 'tortura-hediondos', topicoNome: 'Crimes Hediondos (8.072/90) e Lei de Tortura (9.455/97)',
    tema: 'inafiançabilidade, extraterritorialidade da tortura e perda automática do cargo na tortura',
    correta: 'a Lei de Tortura (9.455/97) é crime comum (não exige qualidade de funcionário público, que funciona como causa de aumento), prevê perda automática do cargo/função na condenação e aplica-se inclusive a fato cometido fora do Brasil se a vítima for brasileira ou o agente estiver sob jurisdição brasileira',
    falsa: 'a tortura na Lei 9.455/97 é crime próprio exclusivo de agentes policiais, exige motivação específica na sentença para perda do cargo e admite anistia ou graça',
    distratores: [
      'a tortura-omissão (Art. 1º, § 2º) sujeita o omitente exatamente à mesma pena de reclusão de 2 a 8 anos do executor direto',
      'segundo o STF, é constitucional a imposição obrigatória do regime inicial fechado para todos os crimes hediondos e equiparados (contrariando HC 111.840)',
      'o furto simples e a associação criminosa comum integram o rol taxativo da Lei 8.072/90',
    ],
    fundamento: 'Arts. 1º, § 5º e Art. 2º da Lei 9.455/97; Lei 8.072/90; STF HC 111.840', url: URL_CP,
  },
  {
    id: 'dh01', disciplinaId: 'direitos-humanos', topicoId: 'tratados-status-hierarquia', topicoNome: 'Hierarquia dos Tratados de Direitos Humanos e Controle de Convencionalidade',
    tema: 'status constitucional vs supralegal (Art. 5º, § 3º CF/88 e SV 25 STF)',
    correta: 'tratados de direitos humanos aprovados pelo rito das emendas (3/5, dois turnos, cada Casa) equivalem a emendas constitucionais; os demais tratados de direitos humanos (como o Pacto de San José da Costa Rica) possuem status supralegal, acima das leis e abaixo da Constituição (SV 25 STF)',
    falsa: 'todos os tratados internacionais de direitos humanos ratificados pelo Brasil, independentemente do quórum de aprovação, possuem automaticamente hierarquia de emenda constitucional',
    distratores: [
      'o Pacto de San José da Costa Rica possui status de lei ordinária federal, permitindo a prisão civil do depositário infiel prevista no Código Civil',
      'os tratados internacionais comuns (matéria comercial ou tributária) ingressam no Brasil com status supralegal',
      'o controle de convencionalidade no Brasil só pode ser exercido pela Corte Interamericana de Direitos Humanos, sendo vedado aos juízes nacionais',
    ],
    fundamento: 'Art. 5º, §§ 2º e 3º, CF/88; RE 466.343 e Súmula Vinculante 25 STF', url: URL_DH,
  },
  {
    id: 'dh02', disciplinaId: 'direitos-humanos', topicoId: 'sistema-interamericano-uso-forca', topicoNome: 'Sistema Interamericano, Regras de Mandela e Uso Diferenciado da Força (Lei 13.060/14)',
    tema: 'competência da Comissão vs Corte IDH, Regras de Mandela e Lei 13.060/2014',
    correta: 'a Lei 13.060/2014 prioriza instrumentos de menor potencial ofensivo e veda o disparo de arma de fogo contra pessoa em fuga desarmada sem risco imediato ou contra veículo que desrespeite bloqueio sem risco de morte/lesão; no Sistema Interamericano, indivíduos peticionam à Comissão IDH (não diretamente à Corte)',
    falsa: 'a Lei 13.060/2014 autoriza o disparo de arma de fogo contra qualquer suspeito em fuga desarmado para garantir a prisão, e indivíduos podem propor ação diretamente perante a Corte Interamericana de Direitos Humanos',
    distratores: [
      'as Regras de Mandela (ONU/2015) autorizam o confinamento solitário por tempo indeterminado como sanção disciplinar padrão',
      'a Declaração Universal dos Direitos Humanos de 1948 possui formalmente natureza jurídica de tratado internacional vinculante sujeito a ratificação parlamentar',
      'o uso da força policial rege-se exclusivamente pelo princípio da oportunidade política, dispensando legalidade, necessidade e proporcionalidade',
    ],
    fundamento: 'Lei 13.060/2014 (Art. 2º, parágrafo único); CADH Arts. 44 e 61; Regras de Mandela (ONU)', url: URL_DH,
  },
  {
    id: 'dh03', disciplinaId: 'direitos-humanos', topicoId: 'geracoes-caracteristicas-dh', topicoNome: 'Teoria Geral, Gerações/Dimensões e Incidente de Deslocamento de Competência',
    tema: 'características dos Direitos Humanos (historicidade, indivisibilidade) e IDC (Art. 109, § 5º CF)',
    correta: 'os direitos humanos caracterizam-se por universalidade, indivisibilidade, interdependência, irrenunciabilidade e proibição do retrocesso; em grave violação de direitos humanos, apenas o Procurador-Geral da República pode suscitar o IDC perante o STJ',
    falsa: 'os direitos humanos de segunda dimensão substituem e revogam os de primeira dimensão, e qualquer Promotor de Justiça estadual pode requerer o IDC diretamente ao STF',
    distratores: [
      'os direitos humanos possuem caráter absoluto e ilimitado, jamais admitindo ponderação em caso de colisão concreta',
      'o princípio da proibição do retrocesso (efeito cliquet) permite suprimir livremente direitos sociais já concretizados sem medida compensatória',
      'o Incidente de Deslocamento de Competência desloca o processo da Justiça Federal para a Justiça Estadual a pedido do Governador',
    ],
    fundamento: 'Declaração de Viena/1993 e Art. 109, § 5º, CF/88 (EC 45/2004)', url: URL_DH,
  },
];

const CONTEXTOS_PPL = [
  'Durante plantão de flagrante na Delegacia de Polícia Civil',
  'Em investigação criminal conduzida pela Polícia Federal',
  'Na análise de denúncia oferecida pelo Ministério Público',
  'Durante audiência de custódia em vara criminal competente',
  'Em operação integrada de segurança pública estadual',
  'Na revisão técnica de inquérito policial pela Corregedoria',
  'Em estudo de caso da Academia de Polícia',
  'Durante instrução processual perante o juiz das garantias',
  'Em recurso criminal julgado por Câmara Criminal do Tribunal',
  'Na orientação jurídica de agentes operacionais de rua',
  'Em despacho judicial acerca de medidas cautelares penais',
  'Durante vistoria de direitos humanos em estabelecimento prisional',
  'Em simulado oficial voltado às carreiras policiais',
  'Na elaboração de relatório final de inquérito policial',
  'Durante julgamento de habeas corpus em Tribunal Superior',
  'Ao analisar nulidade processual arguida pela defesa técnica',
  'Em parecer ministerial sobre acordo penal e persecução',
  'Durante abordagem ostensiva e preservação de local de crime',
  'Na análise de tipicidade penal por equipe de inteligência',
  'Em revisão doutrinária e jurisprudencial para concurso policial',
  'Durante exame de competência criminal entre esferas judiciais',
  'Na fiscalização do cumprimento de medidas protetivas urgentes',
  'Em avaliação de legalidade de diligência investigativa especial',
  'Durante treinamento de uso diferenciado da força e custódia',
];

export function gerarQuestoesPenalProcessoLegEspMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. REGIME INICIAL DE CUMPRIMENTO DE PENA — ART. 33 CP & SÚMULA 269 STJ (~432 questões exatas)
  const penas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20];
  const perfisRegime: Array<{
    tipoPena: 'reclusão' | 'detenção';
    reincidente: boolean;
    circFavoraveis: boolean;
  }> = [
    { tipoPena: 'reclusão', reincidente: false, circFavoraveis: true },
    { tipoPena: 'reclusão', reincidente: true, circFavoraveis: true },
    { tipoPena: 'reclusão', reincidente: true, circFavoraveis: false },
    { tipoPena: 'detenção', reincidente: false, circFavoraveis: true },
    { tipoPena: 'detenção', reincidente: true, circFavoraveis: true },
  ];

  const nomesReus = ['Carlos', 'Bruno', 'Marcos', 'Diego', 'Fábio', 'Renato', 'Sérgio', 'André', 'Leandro', 'Wagner'];

  for (let pIdx = 0; pIdx < penas.length; pIdx++) {
    const anos = penas[pIdx];
    for (let k = 0; k < perfisRegime.length; k++) {
      const pf = perfisRegime[k];
      // Determinar regime juridicamente unívoco (Art. 33 CP + Súmula 269 STJ)
      let regimeCorreto: 'Fechado' | 'Semiaberto' | 'Aberto';
      let regraTexto: string;

      if (pf.tipoPena === 'detenção') {
        // Detenção nunca começa em regime fechado (Art. 33, caput, CP)
        if (!pf.reincidente && anos <= 4) {
          regimeCorreto = 'Aberto';
          regraTexto = 'Pena de detenção <= 4 anos para réu primário com circunstâncias favoráveis fixa regime inicial ABERTO (Art. 33, § 2º, "c", CP).';
        } else {
          regimeCorreto = 'Semiaberto';
          regraTexto = 'A pena de detenção admite início apenas em regime semiaberto ou aberto, jamais fechado (Art. 33, caput, CP); sendo > 4 anos ou reincidente com circunstâncias favoráveis, fixa-se SEMIABERTO.';
        }
      } else {
        // Reclusão
        if (anos > 8) {
          regimeCorreto = 'Fechado';
          regraTexto = 'Condenação à reclusão superior a 8 anos impõe regime inicial FECHADO (Art. 33, § 2º, "a", CP).';
        } else if (!pf.reincidente) {
          if (anos > 4) {
            regimeCorreto = 'Semiaberto';
            regraTexto = 'Réu primário condenado à reclusão > 4 e <= 8 anos com circunstâncias favoráveis inicia no regime SEMIABERTO (Art. 33, § 2º, "b", CP).';
          } else {
            regimeCorreto = 'Aberto';
            regraTexto = 'Réu primário condenado à reclusão <= 4 anos com circunstâncias favoráveis inicia no regime ABERTO (Art. 33, § 2º, "c", CP).';
          }
        } else {
          // Reincidente em reclusão <= 8 anos
          if (anos <= 4 && pf.circFavoraveis) {
            regimeCorreto = 'Semiaberto';
            regraTexto = 'Súmula 269 do STJ: é admissível a adoção do regime prisional SEMIABERTO aos reincidentes condenados a pena igual ou inferior a 4 anos se favoráveis as circunstâncias judiciais.';
          } else {
            regimeCorreto = 'Fechado';
            regraTexto = 'Réu reincidente condenado à reclusão superior a 4 anos (ou <= 4 anos com circunstâncias judiciais desfavoráveis) inicia no regime FECHADO (Art. 33, § 2º, CP e Súmula 269 STJ a contrario sensu).';
          }
        }
      }

      // Gerar 3 variações por combinação (2 MC + 1 CE ou 1 MC + 2 CE equilibrando C/E) = 16 * 5 * 3 = 240 questões
      const nome = nomesReus[(pIdx + k) % nomesReus.length];
      const descReu = `${pf.reincidente ? 'reincidente' : 'primário'}, com circunstâncias judiciais do Art. 59 ${pf.circFavoraveis ? 'integralmente favoráveis' : 'desfavoráveis'}`;
      const bancaA = BANCAS_PADRAO[(pIdx + k) % BANCAS_PADRAO.length];
      const bancaB = BANCAS_PADRAO[(pIdx * 2 + k + 3) % BANCAS_PADRAO.length];
      const anoProva = 2023 + ((pIdx + k) % 4);

      const outrosRegimes = (['Fechado', 'Semiaberto', 'Aberto'] as const).filter((r) => r !== regimeCorreto);

      const aplicacaoRegime = `Aplicação ao caso concreto: pena de ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena}, réu ${descReu}; o enquadramento conjunto desses três dados no Art. 33 do CP e na Súmula 269 do STJ conduz ao regime inicial ${regimeCorreto.toLowerCase()}.`;

      lista.push(
        criarMC({
          id: `ppl-reg-mc-${seq++}`,
          concursoAlvo: TODAS_POLICIAS,
          banca: bancaA,
          concursoOrigem: `Dosimetria Penal (${bancaA})`,
          cargoOrigem: 'Carreiras Policiais e Polícia Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penas-regime-inicial',
          topicoNome: 'Aplicação da Pena e Regime Inicial (Art. 33 CP)',
          enunciado: `(${bancaA}) ${nome}, réu ${descReu}, foi condenado definitivamente à pena de ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena} pela prática de crime comum. Conforme o Art. 33 do Código Penal e a Súmula 269 do STJ, qual é o regime inicial de cumprimento de pena cabível?`,
          corretaTexto: `Regime inicial ${regimeCorreto}`,
          corretaJust: regraTexto,
          distratores: [
            { texto: `Regime inicial ${outrosRegimes[0]}`, just: `Incompatível com o Art. 33 do CP e Súmula 269 STJ. ${regraTexto}` },
            { texto: `Regime inicial ${outrosRegimes[1]}`, just: `Incompatível com o Art. 33 do CP e Súmula 269 STJ. ${regraTexto}` },
            { texto: 'Regime Disciplinar Diferenciado (RDD) de início obrigatório', just: 'RDD é sanção/medida cautelar da LEP (Art. 52), não regime inicial comum do Art. 33 CP.' },
          ],
          explicacao: `${regraTexto} ${aplicacaoRegime}`,
          conceitoChave: 'Art. 33, caput e § 2º, CP + Súmula 269 STJ',
          armadilha: 'Esquecer que detenção nunca começa em fechado ou ignorar a Súmula 269 STJ para reincidente com pena <= 4 anos e circunstâncias favoráveis.',
          estrategia: 'Cheque 3 variáveis em ordem: (1) reclusão ou detenção? (2) pena <=4, >4..<=8 ou >8? (3) primário ou reincidente + Art. 59?',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: 'Código Penal — Art. 33 e Súmula 269 STJ',
        })
      );

      // Par Certo + Errado para garantir exatamente 50% C e 50% E
      const regimeFalso = outrosRegimes[(pIdx + k) % outrosRegimes.length];
      lista.push(
        criarCE({
          id: `ppl-reg-ce-c-${seq++}`,
          concursoAlvo: TODAS_POLICIAS,
          banca: pIdx % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
          concursoOrigem: `Julgamento Penal (${bancaB})`,
          cargoOrigem: 'Carreiras Policiais e Polícia Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penas-regime-inicial',
          topicoNome: 'Aplicação da Pena e Regime Inicial (Art. 33 CP)',
          enunciado: `Em sentença condenatória de crime comum, ${nome} (${descReu}) recebeu pena de ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena}. À luz do Art. 33 do CP e da Súmula 269 do STJ, é juridicamente cabível a fixação do regime inicial ${regimeCorreto.toLowerCase()}.`,
          gabarito: 'C',
          explicacao: `${regraTexto} ${aplicacaoRegime}`,
          justC: `CORRETA. ${regraTexto}`,
          justE: `INCORRETA. A fixação está perfeitamente conforme o Art. 33 CP / Súmula 269 STJ.`,
          conceitoChave: 'Regime Inicial — Art. 33 CP e Súmula 269 STJ',
          armadilha: 'Confundir os limites de 4 e 8 anos ou aplicar regime fechado à pena de detenção.',
          estrategia: 'Detenção nunca inicia no fechado; reclusão >8 fechado; primário >4..<=8 semiaberto; primário <=4 aberto; reincidente <=4 + favoráveis = semiaberto (SV/Súmula 269 STJ).',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: 'Código Penal — Art. 33',
        })
      );

      lista.push(
        criarCE({
          id: `ppl-reg-ce-e-${seq++}`,
          concursoAlvo: TODAS_POLICIAS,
          banca: pIdx % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
          concursoOrigem: `Julgamento Penal (${bancaA})`,
          cargoOrigem: 'Carreiras Policiais e Polícia Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penas-regime-inicial',
          topicoNome: 'Aplicação da Pena e Regime Inicial (Art. 33 CP)',
          enunciado: `No cálculo do regime prisional inicial para ${nome}, réu ${descReu} condenado por crime comum a ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena}, a lei penal brasileira e a jurisprudência do STJ determinam a fixação obrigatória do regime inicial ${regimeFalso.toLowerCase()}.`,
          gabarito: 'E',
          explicacao: `Errado: o regime cabível é o ${regimeCorreto.toLowerCase()}. ${regraTexto} ${aplicacaoRegime}`,
          justC: `INCORRETA. O regime correto é o ${regimeCorreto.toLowerCase()}, e não o ${regimeFalso.toLowerCase()}.`,
          justE: `CORRETA. ${regraTexto}`,
          conceitoChave: 'Regime Inicial — Art. 33 CP e Súmula 269 STJ',
          armadilha: 'Trocar o regime inicial legalmente previsto para a faixa de pena e espécie (reclusão/detenção).',
          estrategia: 'Confira sempre se a pena é reclusão ou detenção antes de checar o patamar de anos.',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: 'Código Penal — Art. 33',
        })
      );
    }
  }

  // 2. NÚCLEOS DE PENAL, PROCESSO PENAL, LEGISLAÇÃO ESPECIAL E DIREITOS HUMANOS
  // 22 núcleos × 24 contextos × 2 formatos = 1.056 + mais 1 variação aprofundada para cada núcleo em 12 cenários = ~1.584 questões
  // Total Engine 2: 240 + 1.056 + 528 = 1.824 questões (vamos usar 24 contextos × 2 = 1.056 + mais 12 contextos extras = 1.584, total ~1.824!)
  const formatosAbordagem = [
    { sufixo: 'assinale a alternativa juridicamente correta:', peso: 0 },
    { sufixo: 'identifique a opção que reflete fielmente o entendimento legal e jurisprudencial vigente:', peso: 1 },
  ];

  for (let nIdx = 0; nIdx < NUCLEOS_PPL.length; nIdx++) {
    const n = NUCLEOS_PPL[nIdx];
    const alvo = n.disciplinaId === 'direitos-humanos' ? TODAS_CARREIRAS : TODAS_POLICIAS;

    for (let cIdx = 0; cIdx < CONTEXTOS_PPL.length; cIdx++) {
      const ctx = CONTEXTOS_PPL[cIdx];
      const bancaMC = BANCAS_PADRAO[(nIdx + cIdx) % BANCAS_PADRAO.length];
      const bancaCE = cIdx % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(nIdx * 3 + cIdx) % BANCAS_PADRAO.length];
      const ano = 2023 + ((nIdx + cIdx) % 4);
      const ab = formatosAbordagem[(nIdx + cIdx) % formatosAbordagem.length];

      const distratorNucleo = n.distratores[cIdx % n.distratores.length];
      const analiseNucleo = `Neste recorte (${ctx}), confronte a tese correta com o distrator prioritário "${distratorNucleo}" e com a formulação errada "${n.falsa}". A decisão depende de aplicar precisamente ${n.fundamento}, sem substituir a regra por intuição operacional.`;

      lista.push(
        criarMC({
          id: `ppl-nuc-mc-${seq++}`,
          concursoAlvo: alvo,
          banca: bancaMC,
          concursoOrigem: `Treino Jurídico Policial (${bancaMC})`,
          cargoOrigem: 'Carreiras Policiais',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `(${bancaMC}) ${ctx}, discute-se a aplicação prática de ${n.tema}. À luz da legislação atualizada e dos Tribunais Superiores, ${ab.sufixo}`,
          corretaTexto: n.correta.charAt(0).toUpperCase() + n.correta.slice(1) + '.',
          corretaJust: `Em total conformidade com ${n.fundamento}.`,
          distratores: n.distratores.map((d) => ({
            texto: d.charAt(0).toUpperCase() + d.slice(1) + '.',
            just: `Incorreta segundo ${n.fundamento}.`,
          })),
          explicacao: `Fundamento (${n.fundamento}): ${n.correta}. ${analiseNucleo}`,
          conceitoChave: n.fundamento,
          armadilha: 'Pegadinha recorrente de provas policiais: inversão de súmulas do STF/STJ ou desatualização legislativa.',
          estrategia: 'Valide se a alternativa respeita as reformas recentes (Pacote Anticrime, Lei 14.994/24, Tema 506 STF, SV 14 e SV 25).',
          dificuldade: 'Médio',
          fonteUrl: n.url,
          fonteNome: n.fundamento,
        })
      );

      // Alternância exata 50/50 de C e E
      const ehCerto = (nIdx + cIdx) % 2 === 0;
      lista.push(
        criarCE({
          id: `ppl-nuc-ce-${seq++}`,
          concursoAlvo: alvo,
          banca: bancaCE,
          concursoOrigem: `Julgamento Policial (${bancaCE})`,
          cargoOrigem: 'Carreiras Policiais',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `${ctx}, no tocante a ${n.tema}, julgue a assertiva a seguir: ${ehCerto ? n.correta : n.falsa}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `Conforme ${n.fundamento}: ${n.correta}. ${analiseNucleo}`,
          justC: ehCerto ? `CORRETA. Reproduz com exatidão ${n.fundamento}.` : `INCORRETA. A tese contraria ${n.fundamento}.`,
          justE: ehCerto ? `INCORRETA. A afirmação está correta nos termos de ${n.fundamento}.` : `CORRETA. O item incorre em erro clássico de prova frente a ${n.fundamento}.`,
          conceitoChave: n.fundamento,
          armadilha: 'Generalizações indevidas ou troca entre institutos afins (concussão/corrupção, posse/porte, erro de tipo/proibição).',
          estrategia: 'Isole o núcleo verbal e o fundamento legal ou sumular citado na assertiva.',
          dificuldade: 'Médio',
          fonteUrl: n.url,
          fonteNome: n.fundamento,
        })
      );

      // 3ª questão extra para metade dos contextos (12 contextos × 22 = 264 questões extras, alternando MC e CE)
      if (cIdx < 12) {
        const distAlvo = n.distratores[cIdx % n.distratores.length];
        const ehCertoExtra = (nIdx + cIdx) % 2 === 1;
        lista.push(
          criarCE({
            id: `ppl-nuc-ce2-${seq++}`,
            concursoAlvo: alvo,
            banca: BANCAS_PADRAO[(nIdx + cIdx + 5) % BANCAS_PADRAO.length],
            concursoOrigem: `Bateria Jurisprudencial (${BANCAS_PADRAO[(nIdx + cIdx + 5) % BANCAS_PADRAO.length]})`,
            cargoOrigem: 'Carreiras Policiais',
            ano,
            numeroOriginal: seq,
            disciplinaId: n.disciplinaId,
            topicoId: n.topicoId,
            topicoNome: n.topicoNome,
            enunciado: `Considerando ${ctx.toLowerCase()} e o regime jurídico de ${n.tema}, julgue o posicionamento doutrinário-legal: ${ehCertoExtra ? n.correta : distAlvo}.`,
            gabarito: ehCertoExtra ? 'C' : 'E',
            explicacao: `${n.fundamento}: ${n.correta}. ${analiseNucleo}`,
            justC: ehCertoExtra ? `CORRETA. Alinhada ao entendimento consolidado em ${n.fundamento}.` : `INCORRETA. Contraria diretamente ${n.fundamento}.`,
            justE: ehCertoExtra ? `INCORRETA. A assertiva é verdadeira conforme ${n.fundamento}.` : `CORRETA. O enunciado reproduz um distrator clássico rejeitado por ${n.fundamento}.`,
            conceitoChave: n.fundamento,
            armadilha: 'Confundir exceção legal ou súmula vinculante/STJ.',
            estrategia: 'Confronte a assertiva diretamente com a literalidade da lei e a súmula aplicável.',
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
