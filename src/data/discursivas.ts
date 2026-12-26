import { CASOS_DISCURSIVOS_EXPANSAO } from './discursivasExpansao';
import { CASOS_DISCURSIVOS_POLICIAIS } from './discursivasPoliciais';
import { DISCURSIVAS_AMBIENTAL_SOCIAL } from './discursivasAmbientalSocial';
import { DISCURSIVAS_CONTROLE } from './discursivasControle';
import { DISCURSIVAS_MARANHAO } from './discursivasMaranhao';
import { CASOS_DISCURSIVOS_MILITARES } from './discursivasMilitares';
import { CASOS_DISCURSIVOS_SUTRAN_ENFERMAGEM } from './discursivasSutranEnfermagem';
import { TEMAS_MILITARES } from './discursivasTemasMilitares';
import { completarDiscursivasNacionais } from './discursivasNacionais';
import { CASOS_DISCURSIVOS_DELEGADO } from './discursivasDelegado';

export interface ProvaDiscursivaCaso {
  id: string;
  concursoId: string;
  /** Grupos de carreira para os quais o caso foi escrito, além da própria. */
  para?: string[];
  titulo: string;
  contextoCasoPratico: string;
  perguntaComando: string;
  padraoRespostaOficial: string;
  criteriosAvaliacao: {
    criterio: string;
    pesoMaximo: number;
    descricao: string;
  }[];
  dicasRedacaoBanca: string[];
}

const CASOS_DISCURSIVOS_BASE: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-pcma-01',
    concursoId: 'pcma-investigador',
    para: ['pc-agente'],
    titulo: 'Caso Prático: Prisão em Flagrante, Inviolabilidade de Domicílio e Cadeia de Custódia',
    contextoCasoPratico:
      'Durante patrulhamento de rotina em São Luís/MA, agentes da Polícia Civil receberam denúncia anônima informando que em determinado imóvel estaria ocorrendo armazenamento de substâncias entorpecentes e armas de fogo. Sem prévia investigação preliminar e sem mandado judicial, os policiais adentraram na residência durante a noite, arrombando a porta. No local, encontraram 2 kg de pasta-base de cocaína e prenderam em flagrante o morador Carlos. As substâncias apreendidas foram acondicionadas em sacola plástica comum, sem aposição de lacre inviolável numerado e sem registro da cadeia de custódia na guia de encaminhamento pericial.',
    perguntaComando:
      'Na qualidade de Oficial Investigador de Polícia, elabore um parecer técnico-operacional fundamentado respondendo aos seguintes questionamentos:\n1. A entrada dos policiais na residência foi legítima à luz da jurisprudência do STF (Tema 280 da Repercussão Geral)? Justifique.\n2. Quais as consequências processuais do vício na quebra da cadeia de custódia do material apreendido (art. 158-A a 158-F do CPP)?\n3. Como a autoridade policial deve proceder quanto à formalização do auto de prisão em flagrante e audiência de custódia?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Ilegitimidade do Ingresso Domiciliar: O STF fixou no Tema 280 (RE 603.616) que a entrada forçada em domicílio sem mandado judicial, mesmo em crime permanente (como tráfico de drogas), só é lícita se houver FUNDADAS RAZÕES prévias, justificadas a posteriori. Denúncia anônima desacompanhada de diligências prévias não autoriza a violação do domicílio (art. 5º, XI da CF). O que foi apreendido na casa é prova ilícita (art. 157, caput, do CPP), e o que decorrer dela é ilícito por derivação (art. 157, § 1º).\n\n2. Quebra da Cadeia de Custódia: O Pacote Anticrime (Lei 13.964/19) disciplinou a cadeia de custódia (art. 158-A a 158-F do CPP), exigindo o isolamento, acondicionamento em recipiente lacrado e rastreabilidade cronológica. A inobservância desses requisitos compromete a higidez da prova pericial, podendo gerar a sua imprestabilidade ou valoração atenuada pelo magistrado.\n\n3. Formalização do Flagrante e Custódia: A autoridade policial lavra o APF, ouve condutor, testemunhas e o conduzido (garantindo-lhe o direito ao silêncio e assistência de advogado), expede a nota de culpa em até 24 horas e encaminha cópia integral ao juiz competente e, se o autuado não indicar advogado, à Defensoria Pública. A prisão também é comunicada ao Ministério Público (art. 306 do CPP). O autuado deverá ser apresentado em audiência de custódia no prazo de 24 horas (art. 310 do CPP).',
    criteriosAvaliacao: [
      { criterio: 'Domínio do Conteúdo Jurídico (Tema 280 STF e Art. 5º, XI CF)', pesoMaximo: 8, descricao: 'Demonstrar correta subsunção da inviolabilidade domiciliar e ilicitude das provas derivadas.' },
      { criterio: 'Legislação Processual Penal (Cadeia de Custódia Lei 13.964/19)', pesoMaximo: 6, descricao: 'Identificar as fases e consequências da violação dos arts. 158-A a 158-F do CPP.' },
      { criterio: 'Procedimento da Lavratura do APF e Prazos da Audiência de Custódia', pesoMaximo: 4, descricao: 'Citar nota de culpa em 24h, comunicação ao MP/Juiz/DPE e custódia em 24h.' },
      { criterio: 'Estrutura Formal, Coesão Textual e Clareza Vernácula', pesoMaximo: 2, descricao: 'Texto formal em parágrafos estruturados, sem desvios gramaticais.' },
    ],
    dicasRedacaoBanca: [
      'Inicie cada parágrafo respondendo diretamente ao quesito formulado.',
      'Cite expressamente os dispositivos legais: art. 5º, XI da CF; art. 157 e 158-A do CPP; Tema 280 STF.',
      'Mantenha neutralidade técnica de polícia judiciária no parecer.',
    ],
  },
  {
    id: 'discursiva-gmi-transito-01',
    concursoId: 'gmi-imperatriz',
    titulo: 'Estudo de Caso: Atuação Integrada da Guarda Municipal e SETRAN na Segurança Urbana',
    contextoCasoPratico:
      'Em operação conjunta de ordenamento urbano no centro comercial de Imperatriz (Avenida Dorgival Pinheiro de Sousa), Guardas Municipais e Agentes de Trânsito se deparam com indivíduos praticando manobras perigosas com motocicletas adulteradas, perturbando o tráfego e ameaçando pedestres em frente a um colégio público municipal.',
    perguntaComando:
      'Discorra sobre os limites e atribuições constitucionais e infraconstitucionais da Guarda Municipal (Lei 13.022/14) e dos Agentes de Trânsito (CTB), apontando as medidas preventivas, administrativas e repressivas imediatas a serem deflagradas.',
    padraoRespostaOficial:
      'A Guarda Municipal atua na proteção de bens, serviços e instalações municipais (art. 144, § 8º da CF), bem como na segurança comunitária preventiva e apoio aos órgãos de trânsito (art. 5º, incisos VI e XII da Lei 13.022/14). O Agente de Trânsito exerce a fiscalização viária, autuando as infrações de direção perigosa (art. 175 CTB) e aplicando as medidas administrativas de retenção/remoção dos veículos e recolhimento da habilitação. Em caso de flagrante delito (art. 308 ou 309 do CTB, além do art. 311 do Código Penal se houver adulteração de sinal identificador da motocicleta), qualquer cidadão e as forças de segurança podem efetuar a prisão e condução imediata à Delegacia de Polícia Civil de Imperatriz.',
    criteriosAvaliacao: [
      { criterio: 'Competências da Guarda Municipal (Lei 13.022/14)', pesoMaximo: 8, descricao: 'Definir atuação preventiva, integração e proteção dos cidadãos.' },
      { criterio: 'Poder de Polícia de Trânsito (CTB)', pesoMaximo: 8, descricao: 'Medidas administrativas de trânsito cabíveis no local.' },
      { criterio: 'Clareza, Objetividade e Norma Padrão', pesoMaximo: 4, descricao: 'Linguagem técnico-administrativa sem gírias.' },
    ],
    dicasRedacaoBanca: [
      'Destaque o princípio da integração federativa entre órgãos municipais.',
      'Separe as atribuições de trânsito da tutela patrimonial e preventiva.',
    ],
  },
  {
    id: 'discursiva-transito-02',
    concursoId: 'transito-imperatriz',
    titulo: 'Estudo de Caso: Fiscalização de Alcoolemia, Recusa ao Teste e Crime de Trânsito',
    contextoCasoPratico:
      'Durante blitz de trânsito da SETRAN na Avenida Bernardo Sayão, em Imperatriz, condutor de caminhonete em zigue-zague é abordado apresentando olhos vermelhos, hálito com odor etílico e agressividade verbal. Convidado a realizar o teste do etilômetro, o motorista recusa-se categoricamente alegando o princípio constitucional da não autoincriminação (nemo tenetur se detegere). Ele ainda ameaça os agentes de trânsito afirmando conhecer autoridades municipais.',
    perguntaComando:
      'Na condição de Agente de Trânsito municipal, redija relatório fundamentado respondendo:\n1. A recusa ao teste do etilômetro configura infração de trânsito autônoma? Qual a base legal no CTB e o entendimento dos tribunais superiores?\n2. Como deve o agente constatar a alteração da capacidade psicomotora para fins de crime de trânsito (art. 306 do CTB) na ausência do bafômetro?\n3. Quais as medidas administrativas e procedimentais a serem adotadas de imediato quanto ao condutor e ao veículo?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Infração Autônoma de Recusa: A recusa ao teste de alcoolemia constitui infração gravíssima autônoma prevista expressamente no art. 165-A do CTB. O STF (ADI 4.103) fixou a constitucionalidade da autuação por recusa, não havendo ofensa ao princípio do nemo tenetur se detegere na esfera administrativa fiscalizatória.\n\n2. Constatação por Meios Supletivos: Diante da recusa, a alteração da capacidade psicomotora pode ser comprovada por prova testemunhal, vídeos e termo de constatação com pelo menos dois sinais (olhos vermelhos, odor de álcool, fala alterada, desordem nas vestes), conforme o art. 306, § 1º, II, do CTB e a Resolução CONTRAN nº 1.031/2026, art. 7º, caracterizando crime de trânsito do art. 306.\n\n3. Medidas Imediatas: Como há pelo menos dois sinais de alteração, a autuação é pelo art. 165, e não pelo art. 165-A (Resolução CONTRAN nº 1.031/2026, art. 8º, §§ 1º e 2º). O veículo fica retido até a apresentação de condutor habilitado, também fiscalizado, ou vai ao depósito (art. 11). O CTB prevê o recolhimento da habilitação, mas o art. 12 da mesma resolução diz que o agente não o promove. Seguem-se a voz de prisão e a condução à Central de Flagrantes da Polícia Civil pelo crime do art. 306 do CTB. O que foi dito aos agentes vai registrado no relatório, para a autoridade policial avaliar se há ameaça (art. 147 do CP) ou desacato (art. 331).',
    criteriosAvaliacao: [
      { criterio: 'Constitucionalidade do Art. 165-A do CTB e Jurisprudência do STF', pesoMaximo: 7, descricao: 'Enfrentar o princípio nemo tenetur se detegere e a validade da infração autônoma de recusa.' },
      { criterio: 'Meios de Prova e Caracterização do Crime do Art. 306 do CTB', pesoMaximo: 7, descricao: 'Indicar sinais clínicos e prova testemunhal/vídeo admitidos em resolução do Contran.' },
      { criterio: 'Medidas Administrativas de Trânsito e Condução Policial', pesoMaximo: 6, descricao: 'Enquadramento no art. 165 pelos dois sinais, retenção ou depósito do veículo e encaminhamento à autoridade policial civil.' },
    ],
    dicasRedacaoBanca: [
      'Diferencie a esfera administrativa (art. 165-A) da esfera penal (art. 306 do CTB).',
      'Cite as medidas administrativas compulsórias do art. 269 do CTB.',
      'Estruture o parecer em 3 parágrafos objetivos correspondentes aos três quesitos.',
    ],
  },
  {
    id: 'discursiva-pcma-02',
    concursoId: 'pcma-investigador',
    para: ['pc-agente'],
    titulo: 'Caso Prático: Inquérito Policial, Súmula Vinculante 14 e Sigilo das Diligências',
    contextoCasoPratico:
      'Em investigação sigilosa conduzida pela Delegacia de Homicídios da PCMA em Imperatriz/MA, apura-se a autoria de crime praticado por organização criminosa. Um dos investigados comparece à delegacia acompanhado de advogado, que exige vista imediata e irrestrita de todos os autos do inquérito policial, inclusive das escutas telefônicas e mandados de busca e apreensão que se encontram em pleno cumprimento naquele instante. O delegado indefere o acesso aos atos ainda em andamento.',
    perguntaComando:
      'Analise a controvérsia jurídica respondendo:\n1. A decisão do delegado violou o Estatuto da OAB ou a Súmula Vinculante 14 do STF? Qual o limite do direito de vista do defensor no inquérito policial?\n2. O inquérito policial é indispensável para o oferecimento da denúncia pelo Ministério Público? Fundamente.\n3. Qual o remédio constitucional cabível caso haja recusa ilegítima de acesso aos elementos já documentados?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Legalidade da Restrição Conforme a SV 14: A decisão do delegado foi escorreita. A Súmula Vinculante 14 do STF e o art. 7º, § 11 da Lei 8.906/94 (EOAB) asseguram ao defensor amplo acesso exclusivamente aos elementos de prova que já se encontrem DOCUMENTADOS nos autos. Diligências em andamento (interceptações telefônicas, mandados de busca pendentes de cumprimento) podem ter seu sigilo resguardado para garantir o êxito da investigação e o interesse público.\n\n2. Dispensabilidade do Inquérito Policial: O inquérito policial é procedimento administrativo de natureza inquisitorial e informativa, sendo dispensável para a propositura da ação penal pública caso o Ministério Público ou o querelante já disponha de justa causa (elementos mínimos de autoria e materialidade), conforme art. 39, § 5º e art. 46, § 1º do CPP.\n\n3. Remédio Constitucional Cabível: Caso haja negativa indevida de acesso a provas já formalizadas e anexadas, a via adequada perante o STF é a Reclamação Constitucional (art. 103-A, § 3º da CF), sem prejuízo de Mandado de Segurança ou Habeas Corpus perante o juízo competente da comarca.',
    criteriosAvaliacao: [
      { criterio: 'Aplicação da Súmula Vinculante nº 14 do STF e Art. 7º, § 11 do EOAB', pesoMaximo: 8, descricao: 'Diferenciar diligências documentadas de diligências em andamento para sigilo.' },
      { criterio: 'Natureza Inquisitorial e Dispensabilidade do Inquérito Policial', pesoMaximo: 6, descricao: 'Fundamentar na titularidade da ação penal e existência de elementos mínimos prévios.' },
      { criterio: 'Instrumentos de Impugnação (Reclamação Constitucional STF)', pesoMaximo: 4, descricao: 'Apontar a Reclamação Constitucional (art. 103-A CF) como remédio específico.' },
      { criterio: 'Coesão, Terminologia Jurídica e Gramática Formal', pesoMaximo: 2, descricao: 'Adequação formal e linguagem processual precisa de polícia judiciária.' },
    ],
    dicasRedacaoBanca: [
      'Inicie citando categoricamente o enunciado da Súmula Vinculante 14 do STF.',
      'Não confunda o sigilo externo das investigações com cerceamento de defesa.',
      'Responda cada quesito em parágrafo próprio.',
    ],
  },
  {
    id: 'discursiva-pcma-03',
    concursoId: 'pcma-investigador',
    para: ['pc-agente'],
    titulo: 'Caso Prático: Feminicídio Autônomo (Lei nº 14.994/2024) e Medidas Protetivas da Lei Maria da Penha',
    contextoCasoPratico:
      'Em Imperatriz/MA, um ex-companheiro descumpriu medida protetiva de urgência deferida há dois meses e invadiu a residência da vítima durante o período noturno, matando-a com golpes de arma branca na presença da filha menor de 10 anos de idade. Conduzido à Delegacia Especial da Mulher (DEM), a defesa alegou que o crime configuraria apenas homicídio qualificado (art. 121, § 2º, VI, do CP) com pena base de 12 a 30 anos e que a ausência de nova representação da vítima quanto ao descumprimento anterior impediria a apuração conjunta.',
    perguntaComando:
      'Na qualidade de investigador da Polícia Civil, elabore parecer técnico fundamentado respondendo:\n1. Qual a tipificação penal vigente após a Lei nº 14.994/2024 (Pacote Antifeminicídio) e qual a pena abstrata cominada, inclusive diante da causa de aumento pela prática na presença de descendente?\n2. O descumprimento de medida protetiva de urgência (art. 24-A da Lei nº 11.340/2006) depende de representação da vítima e admite arbitramento de fiança pela autoridade policial?\n3. A conduta admite a incidência do princípio da insignificância ou a substituição da pena por prestação pecuniária à luz das Súmulas do STJ?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Tipificação Autônoma e Pena (Lei nº 14.994/2024): A Lei nº 14.994/2024 revogou o inciso VI do § 2º do art. 121 do CP e criou o crime autônomo de Feminicídio no art. 121-A do Código Penal, com pena de reclusão de 20 (vinte) a 40 (quarenta) anos. Ademais, a prática do delito na presença física ou virtual de descendente ou ascendente da vítima, bem como em descumprimento das medidas protetivas de urgência, constitui causa de aumento de pena de 1/3 (um terço) até a metade (art. 121-A, § 2º, III e IV, do CP).\n\n2. Descumprimento de Medida Protetiva (Art. 24-A da Lei Maria da Penha): O crime do art. 24-A da Lei nº 11.340/2006 (reclusão de 2 a 5 anos e multa, com redação atualizada pela Lei 14.994/2024) é de ação penal pública incondicionada, independendo de representação da ofendida. Além disso, o § 2º do art. 24-A estabelece expressamente que, na hipótese de prisão em flagrante, apenas a autoridade judicial poderá conceder fiança, sendo vedado ao Delegado de Polícia arbitrá-la.\n\n3. Vedação à Insignificância e Penas Alternativas (STJ): A Súmula 589 do STJ veda categoricamente a aplicação do princípio da insignificância aos crimes ou contravenções praticados contra a mulher no âmbito das relações domésticas. No mesmo sentido, o art. 17 da Lei nº 11.340/2006 e a Súmula 588 do STJ proíbem a substituição da pena privativa de liberdade por cestas básicas, multa isolada ou prestação pecuniária.',
    criteriosAvaliacao: [
      { criterio: 'Atualização Legislativa (Art. 121-A CP — Lei 14.994/2024)', pesoMaximo: 8, descricao: 'Identificar o feminicídio como tipo penal autônomo com pena de 20 a 40 anos e majorantes.' },
      { criterio: 'Regime do Art. 24-A da Lei 11.340/2006 (Ação Penal e Fiança)', pesoMaximo: 6, descricao: 'Explicar ação penal pública incondicionada e competência exclusiva judicial para fiança.' },
      { criterio: 'Jurisprudência Consolidada do STJ (Súmulas 588 e 589)', pesoMaximo: 4, descricao: 'Afastar insignificância e penas pecuniárias substitutivas com base nas súmulas.' },
      { criterio: 'Clareza Técnica, Coesão e Norma-Padrão', pesoMaximo: 2, descricao: 'Redação técnico-jurídica clara, impessoal e estruturada por quesitos.' },
    ],
    dicasRedacaoBanca: [
      'Jamais responda que feminicídio ainda é qualificadora de 12 a 30 anos — cite expressamente o art. 121-A do CP (Lei 14.994/2024).',
      'Destaque a vedação de fiança pelo Delegado de Polícia no art. 24-A, § 2º.',
      'Cite as Súmulas 588 e 589 do STJ para pontuação máxima em jurisprudência.',
    ],
  },
  {
    id: 'discursiva-gmi-02',
    concursoId: 'gmi-imperatriz',
    titulo: 'Caso Prático: Guarda Municipal, Porte de Arma, Segurança Pública (ADPF 995) e Busca Pessoal',
    contextoCasoPratico:
      'Durante patrulhamento preventivo noturno nas imediações da Beira-Rio em Imperatriz/MA, uma guarnição da Guarda Municipal (GMI) avistou um indivíduo que, ao notar a aproximação da viatura caracterizada, arremessou rapidamente uma embalagem plástica sob um banco da praça e tentou se evadir acelerando o passo. Os guardas realizaram abordagem e busca pessoal, localizando porções de entorpecentes e uma arma de fogo de uso permitido com numeração raspada. No processo, a defesa sustentou duas teses: (a) a Guarda Municipal não integra o Sistema Único de Segurança Pública (SUSP) nem poderia realizar busca pessoal; e (b) guardas de municípios com menos de 500 mil habitantes não poderiam portar arma de fogo fora de serviço.',
    perguntaComando:
      'Considerando o Estatuto Geral das Guardas Municipais (Lei nº 13.022/2014), o CPP e a jurisprudência vinculante do STF, elabore parecer respondendo:\n1. A Guarda Municipal integra o Sistema de Segurança Pública? Qual o entendimento firmado pelo STF na ADPF 995 e no RE 608.588 (Tema 656)?\n2. A busca pessoal efetuada pelos guardas municipais no caso concreto foi lícita? Diferencie a fundada suspeita objetiva (art. 244 do CPP) da abordagem meramente subjetiva.\n3. É válida a restrição do porte de arma de fogo aos guardas municipais baseada no critério populacional do município? Cite o precedente do STF (ADC 38 / ADIs 5.538 e 5.948).',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Integração à Segurança Pública (ADPF 995 e RE 608.588 STF): O STF julgou procedente a ADPF 995 para declarar inconstitucional toda interpretação judicial que exclua as Guardas Municipais do rol de órgãos integrantes do Sistema de Segurança Pública (SUSP — Lei nº 13.675/2018). Além disso, no julgamento do Tema 656 (RE 608.588), a Suprema Corte reconheceu a constitucionalidade da atuação das guardas municipais no policiamento ostensivo comunitário e preventivo voltado à proteção de bens, serviços, instalações e cidadãos, respeitados os limites constitucionais e em cooperação com as demais forças.\n\n2. Licitude da Busca Pessoal no Caso Concreto: Nos termos do art. 244 do CPP e da jurisprudência do STF/STJ, a busca pessoal sem mandado exige FUNDADA SUSPEITA baseada em elementos objetivos e concretos (e não mero "tirocínio" ou intuição subjetiva). No caso narrado, o agente dispensou objeto suspeito ao avistar a viatura e empreendeu fuga — circunstância concreta que caracteriza situação de flagrância/fundada suspeita e legitima a abordagem, apreensão e condução à Delegacia de Polícia Civil (art. 301 do CPP e art. 5º, XIV, da Lei 13.022/14).\n\n3. Porte de Arma Sem Critério Populacional (ADC 38 / ADIs 5.538 e 5.948 STF): A tese defensiva é improcedente. O STF declarou inconstitucionais as restrições do Estatuto do Desarmamento (Lei 10.826/2003) que condicionavam o porte de arma funcional e fora de serviço das Guardas Municipais ao número de habitantes do município. Atualmente, todos os guardas municipais — independentemente do porte populacional da cidade (incluindo Imperatriz/MA) — têm direito ao porte de arma de fogo em serviço e fora dele, desde que cumpridos os requisitos de capacitação técnica, avaliação psicológica e controle da Polícia Federal.',
    criteriosAvaliacao: [
      { criterio: 'Jurisprudência do STF sobre Guardas Municipais (ADPF 995 e Tema 656)', pesoMaximo: 7, descricao: 'Demonstrar integração ao SUSP e legitimidade do policiamento comunitário preventivo.' },
      { criterio: 'Requisitos Objetivos da Busca Pessoal (Art. 244 CPP e Flagrante)', pesoMaximo: 7, descricao: 'Subsumir o descarte do invólucro e tentativa de fuga como fundada suspeita concreta.' },
      { criterio: 'Porte de Arma de Fogo (ADC 38 / ADIs 5.538 e 5.948 STF)', pesoMaximo: 4, descricao: 'Rejeitar o critério populacional e apontar os requisitos técnicos da Polícia Federal.' },
      { criterio: 'Linguagem Técnico-Administrativa e Estruturação', pesoMaximo: 2, descricao: 'Coesão textual, correção gramatical e resposta direta a cada quesito.' },
    ],
    dicasRedacaoBanca: [
      'Cite expressamente ADPF 995 e ADC 38 / ADIs 5.538 e 5.948: são os precedentes centrais sobre Guardas Municipais.',
      'Deixe claro que a Guarda Municipal não exerce funções de polícia judiciária/investigativa, devendo encaminhar o preso à Delegacia.',
      'Diferencie abordagem aleatória (ilícita) de fundada suspeita objetiva (lícita).',
    ],
  },
  {
    id: 'discursiva-transito-03',
    concursoId: 'transito-imperatriz',
    titulo: 'Estudo de Caso: Retenção vs. Remoção de Veículos (Arts. 270 e 271 CTB) e Advertência por Escrito (Art. 267 CTB)',
    contextoCasoPratico:
      'Em operação de fiscalização viária da SETRAN na Avenida Getúlio Vargas, em Imperatriz/MA, um Agente de Trânsito constatou duas situações distintas no mesmo turno:\n• Situação A: Um motorista dirigia automóvel com o limpador de para-brisa inoperante (equipamento obrigatório; infração grave do art. 230, IX, sujeita a retenção do veículo para regularização). O condutor possuía a peça de reposição no porta-malas e se prontificou a realizar a troca em cinco minutos no próprio local seguro da blitz.\n• Situação B: Outro condutor estacionou automóvel sobre a faixa de pedestres em frente a um hospital, obstruindo a travessia e ausentando-se do local. Além disso, o proprietário requereu posteriormente a conversão de uma multa gravíssima de estacionamento em vaga de pessoa com deficiência em "advertência por escrito", alegando nunca ter cometido infração nos últimos 12 meses.',
    perguntaComando:
      'Na qualidade de Agente Municipal de Trânsito de Imperatriz (SETRAN), analise fundamentadamente ambas as situações:\n1. Na Situação A, o agente deve remover o veículo ao pátio ou aplicar a retenção com liberação após saneamento no local? Explique a regra do art. 270 do CTB (incluindo a hipótese em que a irregularidade não puder ser sanada no local sem risco à segurança).\n2. Na Situação B, qual a medida administrativa cabível diante do estacionamento irregular e qual a consequência, pelo art. 271, § 9º, do CTB, caso o condutor chegue antes do início da operação do guincho?\n3. É cabível o deferimento da penalidade de advertência por escrito (art. 267 do CTB, alterado pela Lei nº 14.071/2020) para a infração gravíssima mencionada?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Retenção e Saneamento no Local (Art. 270 do CTB): Na Situação A, aplica-se a medida administrativa de RETENÇÃO do veículo para regularização (art. 270 do CTB), e não a remoção ao pátio. Como a irregularidade (limpador inoperante) pode ser sanada no próprio local em segurança, o veículo deverá ser liberado imediatamente após a troca, sem prejuízo da lavratura do Auto de Infração de Trânsito (AIT). Caso não fosse possível sanar a falha no local, mas o veículo oferecesse condições seguras de circulação, o art. 270, § 2º, determina a liberação mediante recolhimento do CLA (ou registro eletrônico) com prazo não superior a 30 dias para regularização.\n\n2. Remoção ao Depósito e Regra do Guincho (Art. 271 do CTB): Na Situação B, o estacionamento sobre faixa de pedestres exige a medida administrativa de REMOÇÃO do veículo ao depósito (art. 271 do CTB), pois prejudica a segurança e fluidez viária. Contudo, pelo art. 271, § 9º, não cabe remoção quando a irregularidade é sanada no local da infração. Se o condutor chega antes da remoção e retira o veículo, a irregularidade cessou: o veículo não é removido e permanece a autuação. O § 9º-A cuida de hipótese diversa, a da irregularidade que não pode ser sanada no local, com liberação por recibo e prazo de até 15 dias.\n\n3. Incabimento da Advertência por Escrito (Art. 267 do CTB — Lei 14.071/2020): O pedido de conversão deve ser INDEFERIDO. Com a nova redação dada pela Lei nº 14.071/2020 ao art. 267 do CTB, a imposição da penalidade de advertência por escrito passou a ser OBRIGATÓRIA (ato vinculado da autoridade de trânsito), mas EXCLUSIVAMENTE para infrações de natureza LEVE ou MÉDIA, desde que o infrator não tenha cometido nenhuma outra infração nos últimos 12 (doze) meses. Como a infração de estacionar em vaga destinada a PCD é de natureza GRAVÍSSIMA (art. 181, XX, CTB), não admite conversão em advertência por escrito.',
    criteriosAvaliacao: [
      { criterio: 'Distinção Retenção x Remoção (Arts. 270 e 271 do CTB)', pesoMaximo: 8, descricao: 'Aplicar saneamento no local, regra dos 30 dias (art. 270, § 2º) e irregularidade sanada antes da remoção (art. 271, § 9º).' },
      { criterio: 'Penalidade de Advertência por Escrito (Art. 267 CTB — Lei 14.071/20)', pesoMaximo: 8, descricao: 'Explicar natureza vinculada/obrigatória e restrição estrita a infrações leves ou médias.' },
      { criterio: 'Adequação Formal, Clareza e Precisão Técnica do CTB', pesoMaximo: 4, descricao: 'Diferenciar corretamente medidas administrativas (art. 269) de penalidades (art. 256).' },
    ],
    dicasRedacaoBanca: [
      'Memorize o macete do CTB: Medidas Administrativas começam com "R" ou "T" (Retenção, Remoção, Recolhimento, Transbordo, Teste) e são aplicadas pelo Agente no local; Penalidades (Advertência, Multa, Suspensão, Cassação, Curso de reciclagem) são aplicadas pela Autoridade de Trânsito.',
      'A Lei 14.071/2020 tornou a advertência por escrito OBRIGATÓRIA para infrações leves e médias, se não houve nenhuma outra infração em 12 meses — nunca se aplica a graves ou gravíssimas.',
    ],
  },
  {
    id: 'discursiva-pcma-04',
    concursoId: 'pcma-investigador',
    para: ['pc-agente'],
    titulo: 'Caso Prático: Prisão Temporária (Lei nº 7.960/89), Súmula Vinculante 11 e Abuso de Autoridade (Lei nº 13.869/2019)',
    contextoCasoPratico:
      'No bojo de investigação de roubo majorado pelo emprego de arma de fogo em São Luís/MA, o Delegado de Polícia representou pela prisão temporária do suspeito Marcos por 60 dias, de uma só vez, fundamentando o pedido na necessidade de assegurar a realização de diligências imprescindíveis e no fato de o investigado não possuir residência fixa. Durante o cumprimento do mandado judicial, Marcos não ofereceu qualquer resistência, encontrava-se desarmado e cooperou com a equipe, mas um dos agentes decidiu algemá-lo diante da imprensa local e manteve-o preso na mesma cela que presos definitivos, deixando de comunicar a prisão à família.',
    perguntaComando:
      'Analise a situação hipotética à luz da Lei nº 7.960/1989, da Súmula Vinculante nº 11 do STF e da Lei nº 13.869/2019 (Abuso de Autoridade):\n1. O prazo requerido pelo Delegado (60 dias de uma só vez) está correto para o crime de roubo majorado? Explique os prazos legais da prisão temporária em crimes comuns e hediondos, bem como a interpretação conforme do STF (ADIs 3.360 e 4.109).\n2. A utilização de algemas no caso concreto observou os parâmetros da Súmula Vinculante nº 11 do STF? Quais as consequências jurídicas do descumprimento?\n3. Quais crimes da Lei de Abuso de Autoridade (Lei nº 13.869/2019) e qual elemento subjetivo específico (dolo específico) precisam estar presentes para a responsabilização penal do agente público?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Prazos e Requisitos da Prisão Temporária (Lei 7.960/89 e STF): O prazo requerido de 60 dias está INCORRETO. Conforme o art. 2º da Lei nº 7.960/1989, o prazo regra da prisão temporária é de 5 (cinco) dias, prorrogável por igual período (5 + 5) em caso de extrema e comprovada necessidade. Se o crime for hediondo ou equiparado (como o roubo circunstanciado pelo emprego de arma de fogo, incluído no rol da Lei 8.072/90 pelo Pacote Anticrime — art. 1º, II, "b"), o prazo passa a ser de 30 (trinta) dias, prorrogável por igual período (30 + 30), conforme art. 2º, § 4º, da Lei nº 8.072/1990. Além disso, nas ADIs 3.360 e 4.109, o STF fixou que a prisão temporária exige cumulação de requisitos, sendo indispensável contemporaneidade, adequação e imprescindibilidade real para as investigações (não cabendo decretação automática nem para "interrogatório").\n\n2. Uso Indevido de Algemas (Súmula Vinculante 11 do STF): A conduta violou frontalmente a SV 11 do STF, que somente admite o uso de algemas em casos de resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, justificada a excepcionalidade por escrito. A inobservância acarreta responsabilidade disciplinar, civil e penal do agente ou da autoridade, além de nulidade da prisão ou do ato processual a que se refere, sem prejuízo da responsabilidade civil do Estado.\n\n3. Lei de Abuso de Autoridade (Lei nº 13.869/2019): O agente poderá responder, em tese, por deixar de comunicar imediatamente a prisão e o local onde o preso está à família ou à pessoa indicada (art. 12, parágrafo único, II). A exposição do preso à curiosidade pública só é crime do art. 13, I, se ele for constrangido mediante violência, grave ameaça ou redução de sua capacidade de resistência: isso precisa ser demonstrado no caso. O uso indevido de algemas não tem tipo próprio na lei, pois o art. 17 foi vetado; as consequências são as da SV 11. Manter preso temporário com condenados viola o art. 3º da Lei nº 7.960/1989 e o art. 84 da LEP, mas não é o crime do art. 21, que pune manter presos de ambos os sexos, ou criança ou adolescente com adultos, na mesma cela. Contudo, por força do art. 1º, § 1º, da Lei 13.869/2019, todos os crimes de abuso de autoridade exigem DOLO ESPECÍFICO: finalidade de prejudicar outrem, beneficiar a si mesmo ou a terceiro, ou agir por mero capricho ou satisfação pessoal — não existindo modalidade culposa nem crime de hermenêutica (§ 2º).',
    criteriosAvaliacao: [
      { criterio: 'Prisão Temporária (Prazos 5+5 / 30+30 e Roubo com Arma de Fogo Hediondo)', pesoMaximo: 7, descricao: 'Identificar o erro do prazo de 60 dias e citar a inclusão do roubo com arma de fogo como hediondo pelo Pacote Anticrime.' },
      { criterio: 'Súmula Vinculante 11 do STF (Hipóteses e Consequências)', pesoMaximo: 6, descricao: 'Listar resistência, receio de fuga e perigo à integridade + justificativa por escrito e tríplice responsabilização.' },
      { criterio: 'Lei nº 13.869/2019 (Tipos Penais e Dolo Específico do Art. 1º, § 1º)', pesoMaximo: 5, descricao: 'Apontar o art. 12, parágrafo único, II, a finalidade específica exigida pelo art. 1º, § 1º, e a inexistência de modalidade culposa.' },
      { criterio: 'Clareza, Objetividade e Correção Gramatical', pesoMaximo: 2, descricao: 'Estrutura dissertativa clara em parágrafos correspondentes aos quesitos.' },
    ],
    dicasRedacaoBanca: [
      'Atenção à pegadinha do Pacote Anticrime: roubo circunstanciado pelo emprego de arma de fogo passou a ser CRIME HEDIONDO (art. 1º, II, "b", da Lei 8.072/90), logo o prazo da temporária é de 30+30 dias!',
      'Na Lei de Abuso de Autoridade, sempre mencione o elemento subjetivo específico (art. 1º, § 1º).',
      'Não cite crime próprio de "algemas indevidas": o art. 17 da Lei nº 13.869/2019 foi vetado. O fundamento é a Súmula Vinculante 11.',
    ],
  },
  {
    id: 'discursiva-pf-01',
    concursoId: 'pf-agente',
    titulo: 'Estudo de Caso PF: Lavagem de Capitais com Criptoativos, RIF do COAF (Tema 990 STF) e Cadeia de Custódia Digital',
    contextoCasoPratico:
      'Em inquérito conduzido pela Polícia Federal, uma organização criminosa composta por seis integrantes estruturados em núcleos financeiros utilizava exchanges de criptoativos e empresas de fachada para pulverizar valores oriundos da exploração ilegal de jogos de azar (contravenção penal) e tráfico internacional. O COAF encaminhou espontaneamente Relatório de Inteligência Financeira (RIF) à Polícia Federal sem prévia ordem judicial. Na fase operacional, a equipe apreendeu servidores e carteiras digitais, calculando imediatamente o hash criptográfico SHA-256 das imagens forenses.',
    perguntaComando:
      'Na qualidade de Agente de Polícia Federal, redija texto dissertativo fundamentado respondendo:\n1. Contravenção penal pode figurar como infração antecedente do crime de lavagem de capitais (Lei nº 9.613/1998)? Qual o efeito penal do uso reiterado de ativos virtuais (Lei nº 14.478/2022)?\n2. O compartilhamento do RIF pelo COAF com a Polícia Federal sem prévia autorização judicial é válido à luz do STF (Tema 990)?\n3. Qual a finalidade técnica e processual do cálculo do hash SHA-256 no contexto da cadeia de custódia (arts. 158-A a 158-F do CPP)?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Lavagem de Capitais de 3ª Geração e Criptoativos: Sim. Desde a reforma promovida pela Lei nº 12.683/2012, o Brasil adotou a 3ª geração de leis antilavagem, eliminando o rol taxativo de crimes antecedentes e passando a admitir QUALQUER infração penal (crime ou contravenção penal, como jogo do bicho) como antecedente. Além disso, a Lei nº 14.478/2022 alterou o art. 1º, § 4º, da Lei nº 9.613/1998 para prever causa de aumento de pena de 1/3 a 2/3 quando o crime for cometido de forma reiterada, por intermédio de organização criminosa ou por meio da utilização de ativo virtual.\n\n2. Licitude do Compartilhamento do RIF (Tema 990 STF): A remessa é plenamente constitucional. No RE 1.055.941 (Tema 990), o STF decidiu que é lícito o compartilhamento de Relatórios de Inteligência Financeira (RIF) do COAF e procedimentos fiscalizatórios da Receita Federal com a Polícia e o Ministério Público para fins criminais, independentemente de prévia autorização judicial, desde que resguardado o sigilo em procedimento formalmente instaurado. No caso, o envio foi espontâneo. A requisição direta pela polícia é tema diverso, em julgamento no Tema 1.404.\n\n3. Hash SHA-256 e Cadeia de Custódia Digital: A função hash criptográfica (SHA-256) gera uma assinatura resumo irreversível e única do arquivo binário original. No contexto dos arts. 158-A a 158-F do CPP, o cálculo e registro do hash no momento da coleta/espelhamento garante a INTEGRIDADE e a auditabilidade da evidência digital ao longo de todas as etapas da cadeia de custódia, provando que nenhum bit foi alterado entre a apreensão e a perícia.',
    criteriosAvaliacao: [
      { criterio: 'Lei de Lavagem (3ª Geração + Majorante Ativos Virtuais Lei 14.478/22)', pesoMaximo: 7, descricao: 'Confirmar contravenção como antecedente e citar aumento de 1/3 a 2/3.' },
      { criterio: 'Jurisprudência STF (Tema 990 — Compartilhamento do RIF do COAF)', pesoMaximo: 6, descricao: 'Explicar dispensa de autorização judicial prévia e resguardo do sigilo.' },
      { criterio: 'Forense Digital (Hash SHA-256 e Cadeia de Custódia CPP)', pesoMaximo: 5, descricao: 'Relacionar hash unidirecional à garantia de integridade da prova digital.' },
      { criterio: 'Coesão, Clareza Técnica e Padrão CEBRASPE', pesoMaximo: 2, descricao: 'Texto objetivo respondendo sequencialmente aos três tópicos.' },
    ],
    dicasRedacaoBanca: [
      'Responda diretamente a cada item do comando, na ordem apresentada.',
      'Diferencie RIF do COAF (dispensa ordem judicial) de quebra integral de extratos bancários diretamente junto aos bancos (exige ordem judicial).',
    ],
  },
  {
    id: 'discursiva-pp-01',
    concursoId: 'policia-penal',
    para: ['POLICIA_PENAL'],
    titulo: 'Estudo de Caso Polícia Penal: Falta Grave (Art. 50 LEP), RDD (Art. 52) e Progressão/Remição',
    contextoCasoPratico:
      'Durante revista estrutural em penitenciária estadual, policiais penais encontraram um aparelho celular escondido na cela do condenado João (primário, condenado a 10 anos por crime hediondo sem resultado morte praticado em abril de 2026, já tendo trabalhado 90 dias no presídio). Diante da gravidade e da suspeita de comando de facção criminosa, o Diretor do presídio aplicou imediatamente a inclusão definitiva de João no Regime Disciplinar Diferenciado (RDD) pelo prazo de 2 anos, sem oitiva de advogado, e declarou perdidos 100% dos dias remidos pelo trabalho.',
    perguntaComando:
      'Na qualidade de Policial Penal, analise juridicamente o caso à luz da LEP (Lei nº 7.210/1984) e das Súmulas do STJ:\n1. A posse de celular configura falta grave? O Diretor do estabelecimento poderia decretar diretamente o RDD sem decisão judicial e sem PAD com defesa técnica (Súmula 533 STJ)?\n2. É legal a declaração de perda de 100% dos dias remidos (90 dias trabalhados = quantos dias remidos)? Qual o limite previsto no art. 127 da LEP?\n3. Qual o percentual mínimo de cumprimento de pena exigido para progressão de regime de João (art. 112 da LEP) e qual o efeito da falta grave sobre a contagem da progressão e do livramento condicional (Súmulas 441 e 534 STJ)?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Falta Grave, Competência do RDD e Súmula 533 STJ: A posse de aparelho telefônico/celular no interior de estabelecimento prisional configura FALTA GRAVE expressa no art. 50, VII, da LEP. Contudo, o Diretor agiu de forma ILEGAL em dois pontos: (a) a inclusão no RDD (art. 52 da LEP, duração de até 2 anos após o Pacote Anticrime) é de competência EXCLUSIVA do Juiz da Execução Penal, cabendo ao Diretor apenas o isolamento preventivo por até 10 dias (art. 60); (b) nos termos da Súmula 533 do STJ, o reconhecimento de falta grave exige obrigatoriamente PAD instaurado pelo diretor com defesa técnica (advogado ou defensor público).\n\n2. Cálculo e Limite de Perda da Remição (Arts. 126 e 127 LEP): Na razão legal de 1 dia de pena para cada 3 dias de trabalho (art. 126, § 1º, II), 90 dias trabalhados geram 30 dias remidos. O art. 127 da LEP proíbe a revogação integral: em caso de falta grave, o juiz poderá revogar ATÉ 1/3 (um terço) do tempo remido (no máximo 10 dias), e não 100%.\n\n3. Progressão Art. 112 e Súmulas 441 e 534 STJ: Por se tratar de condenado primário por crime hediondo sem resultado morte, o art. 112, V, da LEP, na redação da Lei nº 15.358/2026 (aplicável porque o fato é de abril de 2026), exige o cumprimento de 70% da pena (7 anos de 10 anos) para progressão, além de boa conduta e exame criminológico (Lei 14.843/2024). Se o fato fosse anterior a 25/3/2026, o percentual seria de 40%, porque a lei penal mais grave não retroage. Reconhecida a falta grave em PAD regular, interrompe-se a contagem do prazo para a PROGRESSÃO de regime (Súmula 534 STJ), mas NÃO se interrompe o prazo para LIVRAMENTO CONDICIONAL (Súmula 441 STJ) nem para indulto/comutação (Súmula 535 STJ).',
    criteriosAvaliacao: [
      { criterio: 'Art. 50 VII, Reserva Judicial do RDD (Art. 52/60) e Súmula 533 STJ', pesoMaximo: 8, descricao: 'Apontar ilegalidade do RDD pelo diretor e exigência de PAD com defesa técnica.' },
      { criterio: 'Remição 3:1 (30 dias) e Limite de Perda de até 1/3 (Art. 127 LEP)', pesoMaximo: 6, descricao: 'Calcular 30 dias remidos e limitar revogação judicial a até 1/3 (10 dias).' },
      { criterio: 'Progressão (70% Art. 112 V) e Súmulas 441/534 STJ', pesoMaximo: 4, descricao: 'Distinguir interrupção da progressão vs. não interrupção do livramento condicional.' },
      { criterio: 'Norma-Padrão e Clareza Técnica', pesoMaximo: 2, descricao: 'Redação clara e fundamentada em artigos da LEP.' },
    ],
    dicasRedacaoBanca: [
      'Mostre o cálculo explícito: 90 ÷ 3 = 30 dias remidos; perda máxima de 1/3 = 10 dias.',
      'Cite as Súmulas 533, 534 e 441 do STJ.',
    ],
  },
  {
    id: 'discursiva-pmma-01',
    concursoId: 'pmma-soldado',
    titulo: 'Estudo de Caso PMMA: Crime Militar (Art. 9º CPM), Competência do Júri e Prazos do IPM',
    contextoCasoPratico:
      'Durante patrulhamento ostensivo noturno em São Luís/MA, um Soldado da PMMA de serviço envolveu-se em duas ocorrências distintas no mesmo mês: (a) em abordagem policial, praticou crime de abuso de autoridade contra cidadão civil (sem resultado morte); e (b) na semana seguinte, em ocorrência armada, efetuou disparos dolosos que levaram à morte um civil fora de qualquer hipótese de legítima defesa. Além disso, o Comandante determinou a abertura de Inquérito Policial Militar (IPM) com o indiciado preso.',
    perguntaComando:
      'À luz da Constituição Federal (Art. 125, § 4º), do Código Penal Militar (Art. 9º, após a Lei nº 13.491/2017) e do CPPM (Art. 20), responda:\n1. Qual a Justiça competente para julgar o crime de abuso de autoridade praticado pelo policial militar em serviço após a Lei nº 13.491/2017?\n2. Qual o órgão judicial competente para julgar o homicídio doloso praticado pelo policial militar estadual contra vítima civil?\n3. Quais os prazos legais de conclusão do Inquérito Policial Militar (IPM) para indiciado preso e indiciado solto (art. 20 do CPPM), e pode o encarregado do IPM arquivar diretamente o inquérito?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Abuso de Autoridade e Lei nº 13.491/2017: Com a alteração promovida pela Lei nº 13.491/2017 no art. 9º, II, do Código Penal Militar, ampliou-se o conceito de crime militar por extensão (impróprio) para abranger crimes previstos na legislação penal comum e extravagante (como a Lei de Abuso de Autoridade — Lei nº 13.869/2019) quando praticados por militar em serviço ou em razão da função. Portanto, o abuso de autoridade praticado por PM em serviço será julgado pela JUSTIÇA MILITAR ESTADUAL.\n\n2. Homicídio Doloso contra Civil — Tribunal do Júri: Por expressa determinação do art. 125, § 4º, da Constituição Federal e do art. 9º, § 1º, do CPM, os crimes dolosos contra a vida praticados por policiais militares estaduais contra civis são de competência do TRIBUNAL DO JÚRI (Justiça Comum Estadual), e não da Justiça Militar.\n\n3. Prazos e Indisponibilidade do IPM (Art. 20 e 24 CPPM): O prazo legal de conclusão do IPM é de 20 (vinte) dias se o indiciado estiver PRESO (improrrogável) e de 40 (quarenta) dias se estiver SOLTO (prorrogável por mais 20 dias pela autoridade militar superior). Ademais, o art. 24 do CPPM proíbe expressamente a autoridade militar de mandar arquivar autos de inquérito, cabendo tal requerimento exclusivamente ao Ministério Público.',
    criteriosAvaliacao: [
      { criterio: 'Ampliação do Art. 9º, II CPM pela Lei nº 13.491/2017', pesoMaximo: 7, descricao: 'Reconhecer competência da Justiça Militar Estadual para abuso de autoridade em serviço.' },
      { criterio: 'Competência Constitucional do Tribunal do Júri (Art. 125, § 4º CF)', pesoMaximo: 6, descricao: 'Aplicar a ressalva do Júri para crime doloso contra a vida de civil.' },
      { criterio: 'Prazos do IPM (20 preso / 40+20 solto) e Art. 24 CPPM', pesoMaximo: 5, descricao: 'Diferenciar os prazos do CPPM do CPP comum e vedar arquivamento pela autoridade militar.' },
      { criterio: 'Estrutura Formal e Clareza', pesoMaximo: 2, descricao: 'Precisão técnico-jurídica militar.' },
    ],
    dicasRedacaoBanca: [
      'Não confunda os prazos do IPM (20 preso / 40+20 solto) com os do IP comum (10 preso / 30 solto).',
      'Destaque sempre que a Justiça Militar Estadual NUNCA julga civis.',
    ],
  },
  {
    id: 'discursiva-transito-nacional-01',
    concursoId: 'transito-nacional',
    para: ['detran-sutran'],
    titulo: 'Estudo de Caso Trânsito Nacional: MBFT (Res. 985/22), Res. 996/23 (Ciclomotores) e Dupla Notificação (Res. 918/22)',
    contextoCasoPratico:
      'Em fiscalização viária realizada por órgão estadual/municipal de trânsito, um agente abordou condutor sem habilitação pilotando um veículo elétrico de duas rodas com acelerador de punho, motor de 3.000W (3 kW) e velocidade máxima de 45 km/h, sem placa de identificação e sem capacete. O agente lavrou dois autos de infração: um por dirigir sem possuir CNH/ACC (art. 162, I) e outro por conduzir veículo sem portar o documento de habilitação (art. 232). Posteriormente, o órgão expediu a Notificação da Autuação apenas 45 dias após o cometimento da infração.',
    perguntaComando:
      'À luz do CTB e das Resoluções CONTRAN nº 918/2022, nº 985/2022 (MBFT) e nº 996/2023, redija parecer técnico respondendo:\n1. Como se classifica o veículo elétrico abordado (bicicleta elétrica, autopropelido ou ciclomotor) segundo a Resolução CONTRAN nº 996/2023? Exige emplacamento, capacete e ACC/CNH A?\n2. Foi correta a lavratura simultânea dos autos pelos arts. 162, I (sem CNH) e 232 (não portar CNH) à luz das regras de infrações concorrentes e concomitantes do MBFT (Res. 985/2022)?\n3. Qual a consequência jurídica da expedição da Notificação da Autuação após 45 dias (art. 281 CTB, Res. 918/2022 e Súmula 312 STJ)?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Classificação pela Resolução CONTRAN nº 996/2023: Por possuir acelerador manual, potência de 3.000W (superior ao limite de 1.000W das bicicletas elétricas, e dentro do limite de até 4 kW) e velocidade até 50 km/h, trata-se de CICLOMOTOR. Nos termos da Res. 996/2023 e do CTB, ciclomotores exigem obrigatoriamente registro e licenciamento junto ao DETRAN, placa de identificação, uso de capacete de segurança e habilitação na categoria ACC ou CNH categoria A.\n\n2. Erro nas Infrações Concorrentes (MBFT — Res. 985/2022): A dupla autuação pelos arts. 162, I e 232 foi INCORRETA. Segundo o Manual Brasileiro de Fiscalização de Trânsito (Res. 985/2022), essas duas infrações são CONCORRENTES (uma é pressuposto lógico da outra: quem não possui CNH obviamente não pode portá-la), devendo o agente lavrar APENAS UM auto de infração (art. 162, I). Já as infrações de ausência de capacete (art. 244, I) e ausência de placa e de registro (art. 230, IV e V) são CONCOMITANTES (autônomas) e permitem autuações próprias distintas.\n\n3. Decadência pela Expedição Intempestiva (Art. 281 CTB e Res. 918/2022): O art. 281, § 1º, II, do CTB e a Resolução CONTRAN nº 918/2022 estabelecem o prazo máximo decadencial de 30 (trinta) dias para a expedição da Notificação da Autuação (respeitando a dupla notificação da Súmula 312 STJ). Expedida após 45 dias, o Auto de Infração deverá ser obrigatoriamente ARQUIVADO e seu registro julgado insubsistente.',
    criteriosAvaliacao: [
      { criterio: 'Resolução CONTRAN nº 996/2023 (Ciclomotor vs. Bicicleta Elétrica)', pesoMaximo: 7, descricao: 'Classificar corretamente como ciclomotor e listar placa, capacete e ACC/CNH A.' },
      { criterio: 'MBFT Resolução nº 985/2022 (Concorrentes vs. Concomitantes)', pesoMaximo: 7, descricao: 'Rejeitar dupla autuação de 162 I + 232 e diferenciar das infrações concomitantes.' },
      { criterio: 'Prazo de 30 Dias (Art. 281 CTB / Res. 918/22 / Súmula 312 STJ)', pesoMaximo: 4, descricao: 'Apontar arquivamento obrigatório e insubsistência do AIT.' },
      { criterio: 'Objetividade e Terminologia Técnica de Trânsito', pesoMaximo: 2, descricao: 'Uso preciso de AIT, NA, ACC e fichas do MBFT.' },
    ],
    dicasRedacaoBanca: [
      'A diferenciação entre infrações concorrentes (1 AIT) e concomitantes (2+ AITs) está no MBFT: diga qual regra se aplica a cada infração do caso.',
      'Lembre sempre: prazo da Notificação da Autuação = 30 dias para EXPEDIÇÃO (não recebimento).',
    ],
  },
  {
    id: 'discursiva-pf-cyber-coaf-02',
    concursoId: 'pf-agente',
    titulo: 'Discursiva PF: Combate à Lavagem de Capitais, Criptoativos, COAF (Tema 990 STF) e Segurança Cibernética',
    contextoCasoPratico:
      'A Polícia Federal investiga organização criminosa transnacional que utiliza fraudes eletrônicas (phishing e invasão de contas bancárias) para desviar recursos de autarquias federais e dissimulá-los mediante múltiplas transferências em criptoativos e empresas de fachada. No inquérito já instaurado, a equipe recebeu Relatório de Inteligência Financeira (RIF) enviado de ofício pelo COAF, sem autorização judicial prévia. O Delegado estuda requisitar um relatório complementar.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo (até 30 linhas, padrão CEBRASPE/PF) abordando obrigatoriamente:\n1. A licitude do compartilhamento direto do RIF do COAF com a Polícia Federal sem prévia autorização judicial (Tema 990 STF), a situação da requisição direta pelo Delegado (Tema 1.404 STF) e os limites frente à quebra de sigilo bancário;\n2. As três fases clássicas da lavagem de capitais (Lei nº 9.613/1998) aplicadas ao caso e a autonomia do delito de lavagem;\n3. O papel da tecnologia, da perícia forense digital e do cumprimento da cadeia de custódia (Arts. 158-A a 158-F CPP) na rastreabilidade de criptoativos.',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado (CEBRASPE/PF):\n\n1. Compartilhamento de RIF (Tema 990 STF): O Supremo Tribunal Federal firmou tese de repercussão geral reconhecendo a constitucionalidade do compartilhamento direto de Relatórios de Inteligência Financeira (RIF) da UIF/COAF e de dados fiscais da Receita Federal com a polícia judiciária e o Ministério Público sem necessidade de autorização judicial prévia, desde que em procedimento formalmente instaurado e resguardado o sigilo. O envio de ofício é, portanto, lícito. Já a requisição direta do relatório pela autoridade policial é objeto do Tema 1.404, ainda sem julgamento de mérito: por liminar do relator, de 27/3/2026, só é admitida em procedimento formal já aberto, o que existe no caso. Contudo, o acesso irrestrito a extratos bancários brutos completos continua sujeito à reserva de jurisdição (LC 105/2001).\n\n2. Fases da Lavagem de Capitais (Lei 9.613/98): A conduta percorre as fases de colocação (inserção dos valores desviados no sistema financeiro/exchanges), ocultação ou dissimulação/layering (múltiplas transações em criptoativos e contas de fachada para apagar a origem ilícita) e integração (reintrodução do capital com aparência lícita). A lei brasileira (3ª geração) admite qualquer infração penal antecedente e independe de condenação prévia pelo crime originário.\n\n3. Perícia Forense e Cadeia de Custódia: O enfrentamento ao cibercrime exige ferramentas de análise de blockchain, correlação de dados (Big Data) e rigorosa observância das 10 etapas da cadeia de custódia digital (Arts. 158-A a 158-F CPP), com geração de hash criptográfico (SHA-256) para comprovar integridade e autenticidade dos vestígios digitais em juízo.',
    criteriosAvaliacao: [
      { criterio: 'Tema 990 STF e Limites da Reserva de Jurisdição', pesoMaximo: 7, descricao: 'Explicar a licitude do RIF enviado sem mandado, distinguir a requisição direta (Tema 1.404) e apontar o limite frente a extratos bancários brutos.' },
      { criterio: 'Três Fases da Lavagem e Autonomia (Lei 9.613/98)', pesoMaximo: 6, descricao: 'Detalhar colocação, ocultação e integração aplicadas ao caso.' },
      { criterio: 'Perícia Digital, Hash e Cadeia de Custódia (CPP)', pesoMaximo: 5, descricao: 'Articular preservação de vestígios digitais e integridade probatória.' },
      { criterio: 'Domínio da Norma Culta e Coesão (Padrão PF)', pesoMaximo: 2, descricao: 'Clareza, progressão temática e ausência de erros gramaticais.' },
    ],
    dicasRedacaoBanca: [
      'No padrão CEBRASPE/PF, dedique exatamente 1 parágrafo objetivo para cada tópico do comando, sem introdução genérica longa.',
      'Cite expressamente o Tema 990 do STF e o algoritmo hash/Art. 158-A do CPP para maximizar nota de conteúdo.',
    ],
  },
  {
    id: 'discursiva-pcma-reconhecimento-domicilio-02',
    concursoId: 'pcma-investigador',
    titulo: 'Estudo de Caso PCMA: Inviolabilidade Domiciliar (Tema 280 STF), Reconhecimento (Art. 226 CPP) e Lei Maria da Penha',
    contextoCasoPratico:
      'Após denúncia anônima isolada indicando que um suspeito de roubo estaria escondido em uma residência no período noturno, agentes ingressaram no imóvel sem mandado judicial e sem elementos prévios concretos de flagrante. Na delegacia, a vítima realizou reconhecimento fotográfico isolado em tela de celular, sem descrição prévia nem alinhamento de semelhantes (Art. 226 CPP). Na mesma noite, em outra ocorrência, a polícia atendeu violência doméstica contra mulher com lesão corporal leve em município que não é sede de comarca.',
    perguntaComando:
      'Responda fundamentadamente segundo a CF/88, o CPP, a Lei nº 11.340/2006 e a jurisprudência do STF/STJ:\n1. A entrada domiciliar noturna baseada apenas em denúncia anônima é lícita? Quais os requisitos do Tema 280 STF?\n2. Qual a validade do reconhecimento fotográfico realizado em desacordo com o Art. 226 do CPP segundo o STJ?\n3. Na ocorrência de violência doméstica em município que não é sede de comarca, o Delegado ou o Policial pode determinar o afastamento imediato do agressor do lar? Qual a natureza da ação penal na lesão corporal contra mulher (Súmula 542 STJ)?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Inviolabilidade Domiciliar (Art. 5º, XI CF e Tema 280 STF): A entrada foi ILÍCITA. O STF firmou no Tema 280 (RE 603.616) que o ingresso forçado sem mandado exige fundadas razões prévias (justa causa objetiva) de situação de flagrante delito no interior do imóvel. Denúncia anônima isolada, desacompanhada de diligências preliminares que confirmem o flagrante, não autoriza a invasão domiciliar, gerando ilicitude da prova (Art. 157 CPP).\n\n2. Nulidade do Reconhecimento (Art. 226 CPP — HC 598.886 STJ): O STJ pacificou que a observância do procedimento formal do Art. 226 do CPP (descrição prévia da pessoa e colocação junto a semelhantes) é garantia mínima obrigatória, sob pena de NULIDADE do reconhecimento. O reconhecimento fotográfico isolado e informal não pode fundamentar condenação.\n\n3. Lei Maria da Penha (Art. 12-C e Súmula 542 STJ): Nos termos do Art. 12-C da Lei nº 11.340/2006, verificada existência de risco atual ou iminente à vida ou integridade da mulher, o agressor será imediatamente afastado do lar pelo DELEGADO de polícia quando o município não for sede de comarca, ou pelo POLICIAL quando o município não for sede de comarca e não houver delegado disponível, comunicando-se o juiz em até 24 horas. Conforme a Súmula 542 do STJ, a ação penal na lesão corporal resultante de violência doméstica é PÚBLICA INCONDICIONADA.',
    criteriosAvaliacao: [
      { criterio: 'Tema 280 STF e Denúncia Anônima Isolada', pesoMaximo: 7, descricao: 'Reconhecer ilicitude do ingresso sem fundadas razões prévias e consequência do Art. 157 CPP.' },
      { criterio: 'Obrigatoriedade do Art. 226 CPP (STJ)', pesoMaximo: 6, descricao: 'Apontar nulidade do reconhecimento fotográfico informal.' },
      { criterio: 'Art. 12-C Lei 11.340/06 e Súmula 542 STJ', pesoMaximo: 5, descricao: 'Explicar escalonamento Juiz/Delegado/Policial em 24h e ação pública incondicionada.' },
      { criterio: 'Coesão e Linguagem Jurídica', pesoMaximo: 2, descricao: 'Precisão técnica e clareza.' },
    ],
    dicasRedacaoBanca: [
      'Sempre cite o prazo de comunicação judicial de 24 horas previsto no Art. 12-C, §1º da Lei Maria da Penha.',
      'Enfatize que a descoberta posterior de objetos ilícitos dentro da casa NÃO convalida invasão feita sem justa causa prévia.',
    ],
  },
  {
    id: 'discursiva-policia-penal-rdd-remicao-02',
    concursoId: 'policia-penal',
    titulo: 'Estudo de Caso Polícia Penal: RDD, Falta Grave (Celular), Remição e Lei 14.843/2024',
    contextoCasoPratico:
      'Durante revista rotineira em unidade prisional do Maranhão, policiais penais apreenderam um aparelho celular funcional oculto na cela de um condenado definitivo que já possuía 90 dias de pena remidos por trabalho. O diretor da unidade determinou imediatamente a inclusão definitiva do preso no Regime Disciplinar Diferenciado (RDD) pelo prazo de 360 dias e declarou perdidos integralmente todos os 90 dias remidos.',
    perguntaComando:
      'Com base na Lei de Execução Penal (Lei nº 7.210/1984 atualizada pelo Pacote Anticrime e Lei nº 14.843/2024) e na jurisprudência do STF/STJ, analise:\n1. A posse de aparelho celular configura falta grave? Qual o erro do diretor ao impor o RDD diretamente e qual o prazo máximo atual do RDD?\n2. É legal o diretor revogar integralmente os 90 dias remidos? Qual o limite legal do Art. 127 da LEP e a quem compete essa decisão?\n3. Quais os efeitos da falta grave sobre a progressão de regime (Súm. 534 STJ), o livramento condicional (Súm. 441 STJ) e a necessidade de PAD (Súm. 533 STJ)?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Falta Grave e Competência do RDD (Arts. 50, VII, 52 e 54 LEP): Sim, possuir aparelho telefônico ou de rádio comunicação configura falta grave (Art. 50, VII LEP). Entretanto, o diretor agiu com ILEGALIDADE ao impor diretamente o RDD: nos termos do Art. 54 da LEP, a inclusão no RDD é de competência EXCLUSIVA do JUIZ da execução penal, mediante decisão fundamentada após oitiva do MP e da defesa (ao diretor cabe apenas isolamento preventivo de até 10 dias). Além disso, após o Pacote Anticrime (Lei 13.964/19), o prazo máximo do RDD passou a ser de até 2 (dois) anos, sem prejuízo de repetição.\n\n2. Perda dos Dias Remidos (Art. 127 LEP): A revogação integral dos 90 dias pelo diretor é DUPLAMENTE ILEGAL: (a) a revogação compete exclusivamente ao JUIZ da execução; e (b) o Art. 127 da LEP limita a perda a no máximo 1/3 (um terço) do tempo remido (ou seja, no máximo 30 dias no caso concreto), não havendo direito adquirido à parcela que o juiz pode revogar.\n\n3. Súmulas do STJ (533, 534 e 441): O reconhecimento judicial da falta grave exige instauração de PAD com direito à defesa técnica (Súmula 533 STJ). A falta grave INTERROMPE a contagem do prazo para progressão de regime (Súmula 534 STJ e Art. 112 §6º LEP), mas NÃO interrompe o prazo para livramento condicional (Súmula 441 STJ) nem para indulto ou comutação (Súmula 535 STJ).',
    criteriosAvaliacao: [
      { criterio: 'Art. 50 VII, Reserva Judicial do RDD e Prazo de 2 Anos', pesoMaximo: 7, descricao: 'Apontar incompetência do diretor, isolamento preventivo de 10d e novo limite de 2 anos.' },
      { criterio: 'Art. 127 LEP (Limite de 1/3 e Competência Judicial)', pesoMaximo: 6, descricao: 'Calcular máximo de 30 dias perdidos e exigir decisão judicial.' },
      { criterio: 'Trilogia de Súmulas STJ (533, 534 e 441)', pesoMaximo: 5, descricao: 'Diferenciar efeitos sobre progressão vs livramento condicional e exigir PAD.' },
      { criterio: 'Redação Técnica Penitenciária', pesoMaximo: 2, descricao: 'Clareza e fundamentação normativa.' },
    ],
    dicasRedacaoBanca: [
      'Mostre o cálculo exato no texto: 1/3 de 90 dias = no máximo 30 dias revogáveis pelo Juiz.',
      'Diferencie o que o Diretor pode (isolamento preventivo até 10d e sanção de isolamento até 30d) do que só o Juiz pode (RDD e perda de até 1/3 da remição).',
    ],
  },
  {
    id: 'discursiva-pmma-uso-forca-desercao-02',
    concursoId: 'pmma-soldado',
    titulo: 'Estudo de Caso PMMA: Uso Progressivo da Força (Lei 13.060/14), Deserção (Art. 187 CPM) e Hierarquia (Lei 6.513/95)',
    contextoCasoPratico:
      'Durante bloqueio viário noturno em rodovia estadual do Maranhão, um motorista desobedeceu à ordem de parada e empreendeu fuga sem jogar o veículo contra a guarnição e sem portar armas. Um policial militar da equipe efetuou disparos de arma de fogo contra os pneus do automóvel em fuga. Na mesma semana, outro praça da companhia ausentou-se do quartel sem licença por exatos 10 dias consecutivos.',
    perguntaComando:
      'À luz da Lei nº 13.060/2014, do Código Penal Militar (Art. 187) e do Estatuto da PMMA (Lei Estadual nº 6.513/1995), responda:\n1. Os disparos contra o veículo em fuga que desrespeitou o bloqueio policial são legítimos à luz da Lei nº 13.060/2014? Quais os princípios do uso diferenciado da força?\n2. O militar que se ausentou sem licença por 10 dias cometeu crime militar ou mera transgressão disciplinar? Qual o prazo de graça do Art. 187 do CPM?\n3. No Estatuto da PMMA (Lei 6.513/95), qual a distinção técnica entre Posto e Graduação e como se define a precedência hierárquica entre militares do mesmo grau?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Uso Progressivo da Força (Lei nº 13.060/2014): Os disparos foram ILEGÍTIMOS. O Art. 2º, parágrafo único, inciso II, da Lei nº 13.060/2014 PROÍBE expressamente o uso de arma de fogo contra veículo que desrespeite bloqueio policial em via pública, a menos que o ato represente risco de morte ou lesão aos agentes de segurança pública ou a terceiros. A atuação deve observar os princípios da legalidade, necessidade, razoabilidade e proporcionalidade, priorizando instrumentos de menor potencial ofensivo.\n\n2. Crime Militar de Deserção (Art. 187 CPM): Cometeu o CRIME PROPRIAMENTE MILITAR de DESERÇÃO. O Art. 187 do CPM tipifica a ausência sem licença da unidade por MAIS DE 8 (OITO) DIAS (consumando-se no 9º dia). Como o militar ausentou-se por 10 dias, ultrapassou o período de graça legal, não se tratando de mera falta disciplinar.\n\n3. Estatuto da PMMA (Lei nº 6.513/1995): POSTO é o grau hierárquico do OFICIAL, conferido por ato do Governador do Estado e confirmado em Carta Patente; GRADUAÇÃO é o grau hierárquico da PRAÇA, conferido pelo Comandante-Geral da Corporação. Em igualdade de posto ou graduação, a precedência hierárquica é definida pela antiguidade no respectivo grau.',
    criteriosAvaliacao: [
      { criterio: 'Vedação Expressa da Lei nº 13.060/2014 (Art. 2º, § único, II)', pesoMaximo: 7, descricao: 'Rejeitar disparo contra veículo em fuga sem risco de morte ou lesão e citar os 4 princípios.' },
      { criterio: 'Deserção (Art. 187 CPM — >8 dias)', pesoMaximo: 6, descricao: 'Classificar como crime propriamente militar consumado no 9º dia.' },
      { criterio: 'Posto x Graduação e Precedência (Lei 6.513/95)', pesoMaximo: 5, descricao: 'Distinguir Oficial/Governador de Praça/Comandante-Geral.' },
      { criterio: 'Organização e Correção Gramatical', pesoMaximo: 2, descricao: 'Objetividade e padrão formal.' },
    ],
    dicasRedacaoBanca: [
      'A proibição de disparo contra veículo que fura bloqueio sem risco de morte ou lesão está no art. 2º, parágrafo único, II, da Lei 13.060/14: cite o dispositivo.',
      'Nunca troque Posto (Oficial) por Graduação (Praça).',
    ],
  },
  {
    id: 'discursiva-gmi-stf-re608588-02',
    concursoId: 'gmi-imperatriz',
    titulo: 'Estudo de Caso GMI Imperatriz: Policiamento Comunitário (RE 608.588 STF 2025), Lei 13.022/14 e Porte de Arma',
    contextoCasoPratico:
      'Durante patrulhamento preventivo em praça pública de Imperatriz, uma equipe da Guarda Municipal flagrou um indivíduo subtraindo mediante grave ameaça o celular de uma estudante, efetuando a prisão em flagrante e conduzindo o autor à Delegacia de Polícia Civil. A defesa alegou nulidade absoluta sustentando que a Guarda Municipal só poderia proteger prédios públicos e não poderia efetuar policiamento ostensivo ou portar arma de fogo fora de serviço.',
    perguntaComando:
      'Responda segundo a CF/88 (Art. 144, §8º), a Lei nº 13.022/2014 e a jurisprudência atual do STF (ADPF 995, ADI 5538 e RE 608.588/2025):\n1. A prisão em flagrante e o patrulhamento ostensivo comunitário pela GMI são válidos segundo o Tema 656 (RE 608.588/STF) e a ADPF 995?\n2. Quais os limites constitucionais da atuação da Guarda Municipal em face da Polícia Civil e da Polícia Militar?\n3. Qual o entendimento do STF sobre o porte de arma funcional e particular para Guardas Municipais frente ao critério populacional?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Validade da Atuação (ADPF 995 e RE 608.588 / Tema 656 STF 2025): A alegação da defesa é IMPROCEDENTE. O STF reconheceu na ADPF 995 que as Guardas Municipais integram o Sistema de Segurança Pública (SUSP) e firmou no RE 608.588 (2025) ser constitucional o exercício de policiamento ostensivo comunitário e prisões em flagrante diante de condutas lesivas a pessoas, bens e serviços municipais, em consonância com os Arts. 3º e 5º da Lei nº 13.022/2014.\n\n2. Limites Constitucionais: As Guardas Municipais atuam de forma preventiva, protetiva e comunitária em cooperação com os demais órgãos, estando submetidas ao controle externo do Ministério Público, mas é VEDADO o exercício de funções de polícia judiciária/investigativa (privativas da Polícia Civil e da Polícia Federal).\n\n3. Porte de Arma (ADI 5538/5948 STF): O STF declarou inconstitucional a restrição populacional do Estatuto do Desarmamento, estendendo o direito ao porte de arma de fogo (em serviço e fora dele, atendidos os requisitos de capacitação, avaliação psicológica e controle da PF) a TODAS as Guardas Municipais do Brasil, independentemente do número de habitantes do município.',
    criteriosAvaliacao: [
      { criterio: 'ADPF 995 e Tema 656 / RE 608.588 (STF 2025)', pesoMaximo: 7, descricao: 'Validar policiamento comunitário, integração ao SUSP e flagrante.' },
      { criterio: 'Limites frente à Polícia Judiciária e Controle do MP', pesoMaximo: 6, descricao: 'Ressaltar vedação à investigação criminal e controle externo do MP.' },
      { criterio: 'Porte de Arma sem Trava Populacional (ADI 5538)', pesoMaximo: 5, descricao: 'Afastar critério de 50 mil habitantes e citar requisitos legais.' },
      { criterio: 'Clareza e Rigor Técnico', pesoMaximo: 2, descricao: 'Redação clara e fundamentada.' },
    ],
    dicasRedacaoBanca: [
      'Cite as três decisões do STF sobre guardas municipais: ADPF 995, ADI 5.538 e RE 608.588 (2025).',
    ],
  },
  {
    id: 'discursiva-transito-etilometro-1031-02',
    concursoId: 'transito-imperatriz',
    titulo: 'Estudo de Caso Trânsito: Etilômetro (Res. CONTRAN 1.031/2026), Art. 165 x 165-A x 306 CTB e Competências (Lei 14.599/23)',
    contextoCasoPratico:
      'Em blitz de fiscalização na Av. Bernardo Sayão em Imperatriz, um Agente Municipal de Trânsito abordou um condutor que aceitou realizar o teste do etilômetro, registrando medição bruta de 0,35 mg/L de álcool no ar alveolar. Outro condutor abordado no mesmo ponto recusou-se a soprar o aparelho, sem apresentar sinais notórios de embriaguez.',
    perguntaComando:
      'Com base no CTB (Arts. 24, 165, 165-A, 277 e 306), na Lei nº 14.599/2023 e na Resolução CONTRAN nº 1.031/2026 (que revogou a nº 432/2013), responda:\n1. O Agente Municipal de Trânsito tem competência legal para autuar embriaguez ao volante (Arts. 165 e 165-A) após a Lei nº 14.599/2023?\n2. Para o primeiro condutor (medição bruta 0,35 mg/L), considerando o erro máximo admissível do etilômetro, configura-se apenas infração administrativa ou também crime de trânsito (Art. 306 CTB)?\n3. Quais as penalidades e medidas administrativas aplicáveis ao segundo condutor que recusou o teste (Art. 165-A CTB)?',
    padraoRespostaOficial:
      'Padrão de Resposta Esperado:\n\n1. Competência Municipal (Art. 24 CTB pós-Lei 14.599/2023): SIM. A Lei nº 14.599/2023 reformulou a repartição de competências do CTB, consolidando a competência concorrente dos órgãos executivos municipais de trânsito (como a SETRAN de Imperatriz) para fiscalizar e autuar infrações relacionadas à alcoolemia (Arts. 165 e 165-A), habilitação e segurança veicular.\n\n2. Medição 0,35 mg/L (Crime + Infração): Pela tabela do Anexo I da Resolução nº 1.031/2026, a leitura de 0,35 mg/L corresponde ao valor considerado de 0,31 mg/L — igual ou superior ao limite legal de 0,30 mg/L (medição bruta ≥ 0,34 mg/L). Portanto, configura SIMULTANEAMENTE infração administrativa gravíssima ×10 (Art. 165 CTB) e CRIME DE TRÂNSITO (Art. 306 CTB), exigindo encaminhamento à Polícia Judiciária.\n\n3. Recusa ao Etilômetro (Art. 165-A CTB — constitucional segundo STF Tema 1.079): A recusa configura infração administrativa autônoma de natureza GRAVÍSSIMA, com penalidade de multa multiplicada por 10 (R$ 2.934,70 — dobro na reincidência em 12 meses) e suspensão do direito de dirigir por 12 meses, além da retenção do veículo até a apresentação de condutor habilitado. O CTB também prevê o recolhimento da habilitação, mas o art. 12 da Resolução nº 1.031/2026 diz que o agente não o promove. O enquadramento é o do art. 165-A porque não havia pelo menos dois sinais de alteração (art. 8º, § 1º, da resolução); com dois sinais, seria o do art. 165.',
    criteriosAvaliacao: [
      { criterio: 'Competência Municipal pós-Lei nº 14.599/2023', pesoMaximo: 5, descricao: 'Reconhecer competência concorrente do município para autuar Arts. 165 e 165-A.' },
      { criterio: 'Cálculo do Erro Máximo Admissível (0,35 - 0,04 = 0,31 mg/L)', pesoMaximo: 7, descricao: 'Demonstrar superação do patamar de 0,30 mg/L (≥0,34 bruto) e enquadramento no Art. 306.' },
      { criterio: 'Regime do Art. 165-A e Tema 1.079 STF', pesoMaximo: 6, descricao: 'Listar multa ×10, suspensão de 12 meses e retenção do veículo, e explicar por que não é o art. 165 (sem dois sinais).' },
      { criterio: 'Precisão Técnica Viária', pesoMaximo: 2, descricao: 'Distinção nítida entre penalidades e medidas administrativas.' },
    ],
    dicasRedacaoBanca: [
      'Memorize os dois números mágicos do bafômetro: ≥ 0,05 mg/L bruto = Infração Art. 165; ≥ 0,34 mg/L bruto = Crime Art. 306!',
    ],
  },
];

const IDS_DISCURSIVAS_BASE = new Set(CASOS_DISCURSIVOS_BASE.map((c) => c.id));
export const CASOS_DISCURSIVOS: ProvaDiscursivaCaso[] = completarDiscursivasNacionais([
  ...CASOS_DISCURSIVOS_DELEGADO,
  ...CASOS_DISCURSIVOS_BASE,
  ...CASOS_DISCURSIVOS_POLICIAIS,
  ...CASOS_DISCURSIVOS_EXPANSAO.filter((c) => !IDS_DISCURSIVAS_BASE.has(c.id)),
  ...CASOS_DISCURSIVOS_MILITARES.filter((c) => !IDS_DISCURSIVAS_BASE.has(c.id)),
  ...CASOS_DISCURSIVOS_SUTRAN_ENFERMAGEM.filter((c) => !IDS_DISCURSIVAS_BASE.has(c.id)),
  ...TEMAS_MILITARES,
  ...DISCURSIVAS_MARANHAO,
  ...DISCURSIVAS_CONTROLE,
  ...DISCURSIVAS_AMBIENTAL_SOCIAL,
]);


