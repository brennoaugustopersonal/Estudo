import { TeseJurisprudencial } from './jurisprudencia';

/**
 * 32 novas teses STF/STJ para elevar o módulo de Jurisprudência & Súmulas de 40 para 72 teses.
 */
export const JURISPRUDENCIA_EXPANSAO: TeseJurisprudencial[] = [
  {
    id: 'stf-tema-656-re608588-gm',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 656 STF (RE 608.588 / 2025)',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'Guardas Municipais podem realizar ações de segurança urbana e policiamento ostensivo comunitário, vedada polícia judiciária.',
    resumo: true,
    textoIntegral:
      'É constitucional, no âmbito dos municípios, o exercício de ações de segurança urbana pelas guardas municipais, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos de segurança pública do art. 144 da CF e excluída qualquer atividade de polícia judiciária, submetendo-se ao controle externo do Ministério Público.',
    aplicacaoPraticaPolicial:
      'Consolidou definitivamente a atuação comunitária e as prisões em flagrante das Guardas Municipais (GMI Imperatriz e demais GCMs), sob controle externo do MP (art. 129, VII CF).',
    pegadinhaBanca: 'Dizer que a Guarda Municipal pode presidir inquérito policial ou substituir a Polícia Civil na investigação criminal.',
    artigosCorrelacionados: ['Art. 144, § 8º CF', 'Art. 129, VII CF', 'Lei 13.022/2014'],
  },
  {
    id: 'stj-rhc-158580-busca-pessoal',
    tribunal: 'STJ',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STJ — RHC 158.580 (Busca Pessoal)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Busca pessoal e veicular exigem fundada suspeita baseada em elementos objetivos concretos.',
    resumo: true,
    textoIntegral:
      'Não satisfazem a exigência legal da fundada suspeita do art. 244 do CPP impressões subjetivas, nervosismo genérico, denúncia anônima isolada ou características pessoais. A ilicitude da abordagem contamina as provas dela derivadas.',
    aplicacaoPraticaPolicial:
      'Fundamental em abordagens da PM, GMI, PRF, PCMA e PC-TO: o boletim de ocorrência deve descrever fatos objetivos observados antes da revista.',
    pegadinhaBanca: 'Validar busca pessoal fundada apenas em "atitude suspeita" ou "denúncia anônima sem averiguação prévia".',
    artigosCorrelacionados: ['Art. 244 CPP', 'Art. 157 CPP'],
  },
  {
    id: 'stj-hc-598886-reconhecimento',
    tribunal: 'STJ',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STJ — HC 598.886 (Reconhecimento Pessoal)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'As formalidades do art. 226 do CPP são garantias mínimas obrigatórias para reconhecimento de pessoas.',
    resumo: true,
    textoIntegral:
      'O reconhecimento de pessoas, presencial ou fotográfico, deve observar o procedimento do art. 226 do CPP, sob pena de invalidade. O reconhecimento fotográfico isolado não serve como fundamento único para condenação.',
    aplicacaoPraticaPolicial:
      'Exige descrição prévia do suspeito pela vítima/testemunha e alinhamento com pessoas semelhantes na delegacia.',
    pegadinhaBanca: 'Tratar o rito do art. 226 do CPP como mera recomendação (entendimento antigo superado!).',
    artigosCorrelacionados: ['Art. 226 CPP'],
  },
  {
    id: 'stj-agrg-aresp-cadeia-custodia',
    tribunal: 'STJ',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STJ — Quebra da Cadeia de Custódia',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'A quebra da cadeia de custódia não gera nulidade automática, exigindo avaliação da confiabilidade da prova.',
    resumo: true,
    textoIntegral:
      'A inobservância de formalidade da cadeia de custódia (arts. 158-A a 158-F do CPP) não acarreta nulidade absoluta automática da prova pericial; o magistrado deve avaliar no caso concreto o prejuízo à autenticidade e integridade do vestígio.',
    aplicacaoPraticaPolicial:
      'Diferencie rigor operacional (obrigatório registrar lacre/etapas) de consequência processual (não é nulidade automática).',
    pegadinhaBanca: 'Afirmar que qualquer falha no acondicionamento gera "nulidade absoluta automática" de todo o processo penal.',
    artigosCorrelacionados: ['Arts. 158-A a 158-F CPP'],
  },
  {
    id: 'stf-sv-24-tributario',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante nº 24',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Não se tipifica crime material contra a ordem tributária antes do lançamento definitivo do tributo.',
    textoIntegral:
      'Não se tipifica crime material contra a ordem tributária, previsto no art. 1º, incisos I a IV, da Lei nº 8.137/90, antes do lançamento definitivo do tributo.',
    aplicacaoPraticaPolicial:
      'Enquanto pendente recurso administrativo fiscal, não cabe inquérito nem denúncia nos crimes materiais do art. 1º (não alcança os crimes formais do art. 2º!).',
    pegadinhaBanca: 'Estender a Súmula Vinculante 24 aos crimes formais do art. 2º da Lei 8.137/90.',
    artigosCorrelacionados: ['Lei nº 8.137/90, Art. 1º'],
  },
  {
    id: 'stf-sv-10-reserva-plenario',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante nº 10',
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'Viola a cláusula de reserva de plenário decisão de órgão fracionário que afasta incidência de lei sem declarar inconstitucionalidade.',
    textoIntegral:
      'Viola a cláusula de reserva de plenário (CF, art. 97) a decisão de órgão fracionário de tribunal que, embora não declare expressamente a inconstitucionalidade de lei ou ato normativo do Poder Público, afasta sua incidência, no todo ou em parte.',
    aplicacaoPraticaPolicial:
      'Aplicável em Direito Constitucional em provas da PF, PC-TO e PCMA.',
    pegadinhaBanca: 'Estender a reserva de plenário a juízes singulares de primeiro grau (só se aplica a tribunais!).',
    artigosCorrelacionados: ['Art. 97 CF/88'],
  },
  {
    id: 'stf-sv-46-competencia-juri',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante nº 46',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Definição de crimes de responsabilidade e normas de processo competem privativamente à União.',
    textoIntegral:
      'A definição dos crimes de responsabilidade e o estabelecimento das respectivas normas de processo e julgamento são da competência legislativa privativa da União.',
    aplicacaoPraticaPolicial:
      'Constituição estadual não pode criar crimes de responsabilidade nem alterar seu rito.',
    pegadinhaBanca: 'Atribuir aos Estados competência concorrente para legislar sobre crimes de responsabilidade.',
    artigosCorrelacionados: ['Art. 22, I CF/88'],
  },
  {
    id: 'stj-sumula-42-sem',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 42 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Compete à Justiça Comum Estadual processar e julgar causas cíveis/criminais de interesse de sociedade de economia mista.',
    textoIntegral:
      'Compete à Justiça Comum Estadual processar e julgar as causas cíveis em que é parte sociedade de economia mista e os crimes praticados em seu detrimento.',
    aplicacaoPraticaPolicial:
      'Fraude contra Banco do Brasil ou Petrobras = Justiça Estadual (PCMA/PC-TO). Fraude contra Caixa Econômica ou Correios = Justiça Federal (PF).',
    pegadinhaBanca: 'Incluir Banco do Brasil na competência da Justiça Federal e da Polícia Federal.',
    artigosCorrelacionados: ['Art. 109, IV CF/88'],
  },
  {
    id: 'stj-sumula-73-moeda-falsa',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 73 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Papel-moeda grosseiramente falsificado configura estelionato (Justiça Estadual), não moeda falsa.',
    textoIntegral:
      'A utilização de papel-moeda grosseiramente falsificado configura, em tese, o crime de estelionato, da competência da Justiça Estadual.',
    aplicacaoPraticaPolicial:
      'Se a falsificação for apta a enganar o homem médio = moeda falsa (art. 289 CP â Justiça Federal/PF). Se grosseira = estelionato (Justiça Estadual/PC).',
    pegadinhaBanca: 'Manter a competência na Justiça Federal quando a falsificação for grosseira.',
    artigosCorrelacionados: ['Art. 289 CP', 'Art. 171 CP'],
  },
  {
    id: 'stj-sumula-140-indigena',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 140 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Crime em que indígena figura como autor ou vítima é da Justiça Estadual, salvo disputa sobre direitos indígenas.',
    textoIntegral:
      'Compete à Justiça Comum Estadual processar e julgar crime em que o indígena figure como autor ou vítima.',
    aplicacaoPraticaPolicial:
      'Somente a disputa sobre direitos coletivos indígenas (art. 109, XI CF) atrai a Justiça Federal.',
    pegadinhaBanca: 'Dizer que todo delito envolvendo indígena é automaticamente federal.',
    artigosCorrelacionados: ['Art. 109, XI CF/88'],
  },
  {
    id: 'stj-sumula-38-contravencao',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 38 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Compete à Justiça Estadual Comum o processo por contravenção penal, ainda que contra bens/serviços da União.',
    textoIntegral:
      'Compete à Justiça Estadual Comum, na vigência da Constituição de 1988, o processo por contravenção penal, ainda que praticada em detrimento de bens, serviços ou interesse da União ou de suas entidades.',
    aplicacaoPraticaPolicial:
      'Mesmo jogo do bicho ou vias de fato dentro de repartição federal vai para a Justiça Estadual.',
    pegadinhaBanca: 'Atribuir contravenção penal à Justiça Federal.',
    artigosCorrelacionados: ['Art. 109, IV CF/88'],
  },
  {
    id: 'stj-sumula-231-atenuante',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 231 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'A incidência da circunstância atenuante não pode conduzir à redução da pena abaixo do mínimo legal.',
    textoIntegral:
      'A incidência da circunstância atenuante não pode conduzir à redução da pena abaixo do mínimo legal.',
    aplicacaoPraticaPolicial:
      'Na 2ª fase da dosimetria, atenuantes não rompem o piso; apenas causas de diminuição (3ª fase) podem reduzir abaixo do mínimo.',
    pegadinhaBanca: 'Permitir que confissão espontânea reduza pena abaixo do mínimo legal.',
    artigosCorrelacionados: ['Arts. 65 e 68 CP'],
  },
  {
    id: 'stj-sumula-522-identidade',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 522 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Atribuir-se falsa identidade perante autoridade policial é típico mesmo alegando autodefesa.',
    textoIntegral:
      'A conduta de atribuir-se falsa identidade perante autoridade policial é típica, ainda que em situação de alegada autodefesa.',
    aplicacaoPraticaPolicial:
      'Conduzido que fornece nome de irmão na delegacia para esconder mandado responde pelo art. 307 CP.',
    pegadinhaBanca: 'Afirmar que mentir o próprio nome para o policial é exercício legítimo do direito ao silêncio.',
    artigosCorrelacionados: ['Art. 307 CP'],
  },
  {
    id: 'stj-sumula-536-lmp',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 536 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Suspensão condicional do processo e transação penal não se aplicam aos delitos sujeitos à Lei Maria da Penha.',
    textoIntegral:
      'A suspensão condicional do processo e a transação penal não se aplicam na hipótese de delitos sujeitos ao rito da Lei Maria da Penha.',
    aplicacaoPraticaPolicial:
      'Fecha o ciclo de vedações da Lei 9.099/95 na violência doméstica contra a mulher.',
    pegadinhaBanca: 'Admitir transação penal em crime de ameaça contra a mulher no âmbito doméstico.',
    artigosCorrelacionados: ['Art. 41 Lei 11.340/2006'],
  },
  {
    id: 'stj-sumula-589-insignificancia-lmp',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 589 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'É inaplicável o princípio da insignificância nos crimes ou contravenções contra a mulher no âmbito doméstico.',
    textoIntegral:
      'É inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas.',
    aplicacaoPraticaPolicial:
      'Impede o trancamento de lesão levíssima ou vias de fato domésticas por bagatela.',
    pegadinhaBanca: 'Aplicar insignificância a "empurrão sem marca" em contexto de violência doméstica.',
    artigosCorrelacionados: ['Lei nº 11.340/2006'],
  },
  {
    id: 'stj-sumula-591-emprestada',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 591 STJ',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'É permitida a prova emprestada no processo administrativo disciplinar, se autorizada judicialmente e com contraditório.',
    textoIntegral:
      'É permitida a "prova emprestada" no processo administrativo disciplinar, desde que devidamente autorizada pelo juízo competente e respeitados o contraditório e a ampla defesa.',
    aplicacaoPraticaPolicial:
      'Interceptação telefônica colhida em inquérito penal pode subsidiar PAD de demissão na PCMA/PC-TO/PF.',
    pegadinhaBanca: 'Dizer que prova penal de interceptação nunca pode ser usada em PAD.',
    artigosCorrelacionados: ['Lei 9.296/96', 'Art. 5º, LV CF'],
  },
  {
    id: 'stj-sumula-606-descaminho',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 606 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Não se aplica o princípio da insignificância a casos de transmissão clandestina de sinal de internet (gato-net).',
    textoIntegral:
      'Não se aplica o princípio da insignificância a casos de transmissão clandestina de sinal de internet via radiofrequência, que caracteriza o fato típico previsto no art. 183 da Lei nº 9.472/1997.',
    aplicacaoPraticaPolicial:
      'Incide na investigação de crimes de telecomunicações de atribuição da Polícia Federal.',
    pegadinhaBanca: 'Aplicar insignificância a provedor clandestino de radiofrequência de pequeno porte.',
    artigosCorrelacionados: ['Lei nº 9.472/1997, Art. 183'],
  },
  {
    id: 'stj-sumula-611',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 611 STJ (PAD — Denúncia Anônima)',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'Desde que devidamente motivada e com amparo em investigação prévia, é permitida a instauração de PAD com base em denúncia anônima.',
    textoIntegral:
      'Desde que devidamente motivada e com amparo em investigação ou sindicância, é permitida a instauração de processo administrativo disciplinar com base em denúncia anônima, em face do poder-dever de autotutela imposto à Administração.',
    aplicacaoPraticaPolicial:
      'A denúncia anônima isolada não basta, mas autoriza averiguação preliminar/sindicância.',
    pegadinhaBanca: 'Vedar completamente a instauração de sindicância a partir de notícia apócrifa.',
    artigosCorrelacionados: ['Lei 8.112/90', 'Lei TO 3.461/19'],
  },
  {
    id: 'stj-sumula-636',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 636 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'A folha de antecedentes criminais é documento suficiente para comprovar maus antecedentes e reincidência.',
    textoIntegral:
      'A folha de antecedentes criminais é documento suficiente a comprovar os maus antecedentes e a reincidência.',
    aplicacaoPraticaPolicial:
      'Dispensa certidão cartorária detalhada se a folha contiver trânsito em julgado.',
    pegadinhaBanca: 'Exigir certidão narrativa judicial de inteiro teor como único meio válido.',
    artigosCorrelacionados: ['Art. 59 e 63 CP'],
  },
  {
    id: 'stj-sumula-645-fraude-licit',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 645 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'O crime de fraude à licitação é formal, consumando-se com a mera frustração do caráter competitivo.',
    textoIntegral:
      'O crime de fraude à licitação é formal, e sua consumação prescinde da comprovação do prejuízo ou da obtenção de vantagem.',
    aplicacaoPraticaPolicial:
      'Basta comprovar o conluio para frustrar a competitividade do certame licitatório (hoje art. 337-F do CP).',
    pegadinhaBanca: 'Exigir dano efetivo ao erário para consumar fraude em licitação.',
    artigosCorrelacionados: ['Art. 337-F CP', 'Lei 14.133/2021'],
  },
  {
    id: 'stj-sumula-312-transito',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 312 STJ',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'No processo administrativo de multa de trânsito exige-se dupla notificação (autuação e imposição da penalidade).',
    textoIntegral:
      'No processo administrativo para imposição de multa de trânsito, são necessárias as notificações da autuação e da aplicação da pena decorrente da infração.',
    aplicacaoPraticaPolicial:
      'Aplica-se integralmente à SETRAN-ITZ, DETRANs e PRF.',
    pegadinhaBanca: 'Dispensar a Notificação de Autuação quando houver abordagem em flagrante sem assinatura do condutor.',
    artigosCorrelacionados: ['Arts. 280–282 CTB', 'Res. CONTRAN 918/22'],
  },
  {
    id: 'stf-tema-472-gm-transito',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 472 STF (RE 658.570)',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'É constitucional a atribuição às guardas municipais do exercício de poder de polícia de trânsito.',
    textoIntegral:
      'É constitucional a atribuição às guardas municipais do exercício de poder de polícia de trânsito, inclusive para imposição de sanções administrativas legalmente previstas.',
    aplicacaoPraticaPolicial:
      'Permite à GMI de Imperatriz fiscalizar vias municipais e aplicar autuações em cooperação com a SETRAN.',
    pegadinhaBanca: 'Afirmar que somente o agente exclusivo de trânsito pode autuar infrações municipais.',
    artigosCorrelacionados: ['Art. 144, § 8º CF', 'Art. 5º, VI Lei 13.022/14'],
  },
  {
    id: 'stf-tema-532-ciclo-policia',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 532 STF (RE 633.782)',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'É constitucional delegar fases de consentimento, fiscalização e sanção do poder de polícia a estatal não concorrencial.',
    textoIntegral:
      'É constitucional a delegação do poder de polícia, por meio de lei, a pessoas jurídicas de direito privado integrantes da Administração Pública indireta de capital social majoritariamente público que prestem exclusivamente serviço público de atuação própria do Estado e em regime não concorrencial.',
    aplicacaoPraticaPolicial:
      'Permite a sociedades de economia mista de trânsito (ex.: BHTrans) aplicar multas de trânsito.',
    pegadinhaBanca: 'Dizer que a fase de sanção (multa) nunca pode ser delegada a estatal de direito privado.',
    artigosCorrelacionados: ['Art. 78 CTN'],
  },
  {
    id: 'stf-hc-118533-trafico-priv',
    tribunal: 'STF',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STF — HC 118.533 (Tráfico Privilegiado)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'O tráfico privilegiado (art. 33, § 4º) NÃO tem natureza hedionda.',
    resumo: true,
    textoIntegral:
      'O tráfico de entorpecentes privilegiado não é crime hediondo nem equiparado, permitindo progressão de regime nos percentuais de crime comum (art. 112, § 5º da LEP).',
    aplicacaoPraticaPolicial:
      'O STF decidiu assim no HC 118.533, o STJ cancelou a Súmula 512 em 2016 e a Lei 13.964/2019 pôs a regra no art. 112, § 5º, da LEP. A Súmula Vinculante 59 trata de outro ponto: regime aberto e troca da prisão por penas restritivas de direitos no tráfico privilegiado.',
    pegadinhaBanca: 'Manter caráter equiparado a hediondo no tráfico privilegiado.',
    artigosCorrelacionados: ['Art. 33, § 4º Lei 11.343/06', 'Art. 112, § 5º LEP'],
  },
  {
    id: 'stj-sumula-582',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 582 STJ (Consumação do Roubo/Furto)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Consuma-se o crime de roubo/furto com a inversão da posse do bem (Teoria da Amotio), dispensando posse mansa e pacífica.',
    textoIntegral:
      'Consuma-se o crime de roubo com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata ao agente e recuperação da coisa roubada, sendo prescindível a posse mansa e pacífica ou desvigiada.',
    aplicacaoPraticaPolicial:
      'Se o ladrão segura o celular e corre 50m sendo preso logo depois, o crime é CONSUMADO (não tentado!).',
    pegadinhaBanca: 'Exigir que o autor escape da perseguição para consumar furto ou roubo.',
    artigosCorrelacionados: ['Arts. 155 e 157 CP'],
  },
  {
    id: 'stj-sumula-526',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 526 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Falta grave por crime doloso não depende de condenação transitada em julgado.',
    textoIntegral:
      'O reconhecimento de falta grave decorrente do cometimento de fato definido como crime doloso no cumprimento da pena prescinde do trânsito em julgado de sentença penal condenatória no processo penal instaurado para apuração do fato.',
    aplicacaoPraticaPolicial:
      'A administração prisional apura a falta sem esperar o fim da ação penal pelo mesmo fato.',
    pegadinhaBanca:
      'Condicionar a falta grave ao trânsito em julgado da condenação, em nome da presunção de inocência.',
    artigosCorrelacionados: ['Art. 52 LEP', 'Art. 118, I LEP'],
  },
  {
    id: 'stj-sumula-533',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 533 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Falta disciplinar na execução penal exige procedimento administrativo com defesa técnica.',
    textoIntegral:
      'Para o reconhecimento da prática de falta disciplinar no âmbito da execução penal, é imprescindível a instauração de procedimento administrativo pelo diretor do estabelecimento prisional, assegurado o direito de defesa, a ser realizado por advogado constituído ou defensor público nomeado.',
    aplicacaoPraticaPolicial:
      'O diretor instaura o procedimento e garante advogado ou defensor. O STF atenuou a exigência no Tema 941: a oitiva do condenado pelo juiz da execução, com defensor e Ministério Público, afasta a necessidade do PAD prévio e supre a falta de defesa técnica nele.',
    pegadinhaBanca:
      'Aplicar aqui a Súmula Vinculante 5, que dispensa advogado no PAD do servidor. Na execução penal, a defesa técnica é exigida. E leia o comando: "segundo o STJ" pede a súmula; "segundo o STF", o Tema 941.',
    artigosCorrelacionados: ['Art. 59 LEP', 'Tema 941 STF'],
  },
  {
    id: 'stj-sumula-534',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 534 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Falta grave zera a contagem do prazo para progressão de regime.',
    textoIntegral:
      'A prática de falta grave interrompe a contagem do prazo para a progressão de regime de cumprimento de pena, o qual se reinicia a partir do cometimento dessa infração.',
    aplicacaoPraticaPolicial:
      'A contagem recomeça na data da falta e considera a pena que resta cumprir.',
    pegadinhaBanca:
      'Estender a interrupção ao livramento condicional (Súmula 441), ao indulto ou à comutação (Súmula 535).',
    artigosCorrelacionados: ['Art. 112, § 6º LEP', 'Súmula 441 STJ'],
  },
  {
    id: 'stj-sumula-535',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 535 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Falta grave não interrompe o prazo de comutação de pena ou indulto.',
    textoIntegral:
      'A prática de falta grave não interrompe o prazo para fim de comutação de pena ou indulto.',
    aplicacaoPraticaPolicial:
      'Vale o que estiver no decreto de indulto; a falta grave, sozinha, não reinicia a contagem.',
    pegadinhaBanca:
      'Trocar os efeitos: a falta grave interrompe a progressão, mas não interrompe indulto, comutação nem livramento condicional.',
    artigosCorrelacionados: ['Art. 112, § 6º LEP', 'Súmula 534 STJ'],
  },
  {
    id: 'stj-sumula-53',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 53 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Civil que comete crime contra instituição militar estadual é julgado pela Justiça Comum Estadual.',
    textoIntegral:
      'Compete à Justiça Comum Estadual processar e julgar civil acusado de prática de crime contra instituições militares estaduais.',
    aplicacaoPraticaPolicial:
      'A Justiça Militar estadual só julga militares dos Estados (art. 125, § 4º, da CF). O crime doloso contra a vida de civil praticado por militar estadual vai ao Júri.',
    pegadinhaBanca:
      'Mandar para a Justiça Militar estadual o civil que desacata policial militar. Só a Justiça Militar da União pode julgar civil, e em casos restritos.',
    artigosCorrelacionados: ['Art. 125, § 4º CF', 'Art. 9º CPM'],
  },
  {
    id: 'stj-sumula-545',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 545 STJ (nova redação, 2025)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'A confissão atenua a pena mesmo quando o juiz não a usa para condenar.',
    textoIntegral:
      'A confissão do autor possibilita a atenuação da pena prevista no art. 65, III, d, do Código Penal, independentemente de ser utilizada na formação do convencimento do julgador.',
    aplicacaoPraticaPolicial:
      'A Terceira Seção mudou o enunciado em setembro de 2025, no Tema 1.194. A redação anterior só garantia a atenuante quando a confissão tivesse servido para formar o convencimento do juiz.',
    pegadinhaBanca:
      'Cobrar a redação antiga. Provas até 2025 podem trazer como certo que a atenuante depende do uso da confissão na sentença; hoje isso está errado.',
    artigosCorrelacionados: ['Art. 65, III, d CP', 'Tema 1.194 STJ'],
  },
  {
    id: 'stj-sumula-630',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 630 STJ (revista em 2025)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'No tráfico, admitir só a posse para uso próprio também atenua a pena, em proporção menor.',
    resumo: true,
    textoIntegral:
      'O enunciado antigo negava a atenuante a quem admitia apenas a posse ou a propriedade da droga para uso próprio. Com o Tema 1.194, julgado em setembro de 2025, a atenuante passou a incidir também nesse caso, em proporção inferior à da confissão plena.',
    aplicacaoPraticaPolicial:
      'Quem confessa o tráfico recebe a atenuante inteira; quem admite a droga, mas alega uso próprio, recebe uma redução menor.',
    pegadinhaBanca:
      'Repetir a regra antiga, que exigia o reconhecimento da traficância para qualquer atenuação.',
    artigosCorrelacionados: ['Art. 65, III, d CP', 'Art. 33 da Lei nº 11.343/2006', 'Tema 1.194 STJ'],
  },
];
