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
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'Guardas Municipais podem realizar ações de segurança urbana e policiamento ostensivo comunitário, vedada polícia judiciária.',
    textoIntegral:
      'É constitucional, no âmbito dos municípios, o exercício de ações de segurança urbana pelas guardas municipais, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos de segurança pública do art. 144 da CF e excluída qualquer atividade de polícia judiciária, submetendo-se ao controle externo do Ministério Público.',
    aplicacaoPraticaPolicial:
      'Consolidou definitivamente a atuação comunitária e as prisões em flagrante das Guardas Municipais (GMI Imperatriz e demais GCMs), sob controle externo do MP (art. 129, VII CF).',
    pegadinhaBanca: 'Dizer que a Guarda Municipal pode presidir inquérito policial ou substituir a Polícia Civil na investigação criminal.',
    bancasCobradoras: ['CEBRASPE', 'FSADU', 'IDECAN', 'FGV'],
    artigosCorrelacionados: ['Art. 144, § 8º CF', 'Art. 129, VII CF', 'Lei 13.022/2014'],
  },
  {
    id: 'stj-rhc-158580-busca-pessoal',
    tribunal: 'STJ',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STJ — RHC 158.580 (Busca Pessoal)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Busca pessoal e veicular exigem fundada suspeita baseada em elementos objetivos concretos.',
    textoIntegral:
      'Não satisfazem a exigência legal da fundada suspeita do art. 244 do CPP impressões subjetivas, nervosismo genérico, denúncia anônima isolada ou características pessoais. A ilicitude da abordagem contamina as provas dela derivadas.',
    aplicacaoPraticaPolicial:
      'Fundamental em abordagens da PM, GMI, PRF, PCMA e PC-TO: o boletim de ocorrência deve descrever fatos objetivos observados antes da revista.',
    pegadinhaBanca: 'Validar busca pessoal fundada apenas em "atitude suspeita" ou "denúncia anônima sem averiguação prévia".',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC'],
    artigosCorrelacionados: ['Art. 244 CPP', 'Art. 157 CPP'],
  },
  {
    id: 'stj-hc-598886-reconhecimento',
    tribunal: 'STJ',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STJ — HC 598.886 (Reconhecimento Pessoal)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'As formalidades do art. 226 do CPP são garantias mínimas obrigatórias para reconhecimento de pessoas.',
    textoIntegral:
      'O reconhecimento de pessoas, presencial ou fotográfico, deve observar o procedimento do art. 226 do CPP, sob pena de invalidade. O reconhecimento fotográfico isolado não serve como fundamento único para condenação.',
    aplicacaoPraticaPolicial:
      'Exige descrição prévia do suspeito pela vítima/testemunha e alinhamento com pessoas semelhantes na delegacia.',
    pegadinhaBanca: 'Tratar o rito do art. 226 do CPP como mera recomendação (entendimento antigo superado!).',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
    artigosCorrelacionados: ['Art. 226 CPP'],
  },
  {
    id: 'stj-agrg-aresp-cadeia-custodia',
    tribunal: 'STJ',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STJ — Quebra da Cadeia de Custódia',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'A quebra da cadeia de custódia não gera nulidade automática, exigindo avaliação da confiabilidade da prova.',
    textoIntegral:
      'A inobservância de formalidade da cadeia de custódia (arts. 158-A a 158-F do CPP) não acarreta nulidade absoluta automática da prova pericial; o magistrado deve avaliar no caso concreto o prejuízo à autenticidade e integridade do vestígio.',
    aplicacaoPraticaPolicial:
      'Diferencie rigor operacional (obrigatório registrar lacre/etapas) de consequência processual (não é nulidade automática).',
    pegadinhaBanca: 'Afirmar que qualquer falha no acondicionamento gera "nulidade absoluta automática" de todo o processo penal.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Arts. 158-A a 158-F CPP'],
  },
  {
    id: 'stf-tema-506-maconha',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 506 STF (RE 635.659 / 2024)',
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'Porte de maconha para uso pessoal até 40g ou 6 plantas fêmeas presume usuário (ilícito administrativo).',
    textoIntegral:
      'Não comete infração penal quem adquire, guarda, deposita, transporta ou traz consigo, para consumo pessoal, cannabis sativa. Até 40 gramas ou 6 plantas fêmeas presume-se consumo pessoal, mantendo-se a natureza ilícita extrapenal/administrativa com apreensão da substância.',
    aplicacaoPraticaPolicial:
      'A presunção é relativa: se houver balança de precisão, caderno de contabilidade ou fracionamento indicando mercancia, cabe flagrante por tráfico (art. 33).',
    pegadinhaBanca: 'Dizer que o STF legalizou o tráfico abaixo de 40g ou impediu a apreensão da droga pela polícia.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC'],
    artigosCorrelacionados: ['Art. 28 Lei 11.343/2006'],
  },
  {
    id: 'stf-tema-1199-improbidade',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 1.199 STF (ARE 843.989)',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'A revogação da improbidade culposa retroage para processos sem trânsito em julgado, mas não aos já transitados.',
    textoIntegral:
      'A nova Lei 14.230/2021 exige dolo específico em todos os atos de improbidade. A extinção da modalidade culposa aplica-se a processos em andamento (sem condenação definitiva), mas os novos prazos prescricionais não retroagem.',
    aplicacaoPraticaPolicial:
      'Muito cobrado em Direito Administrativo para PCMA, PC-TO e PF.',
    pegadinhaBanca: 'Afirmar que os novos prazos prescricionais de 8/4 anos retroagem livremente para beneficiar réus em processos antigos.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
    artigosCorrelacionados: ['Lei 8.429/92', 'Lei 14.230/2021'],
  },
  {
    id: 'stf-sv-25-depositario',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante nº 25',
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito.',
    textoIntegral:
      'É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito.',
    aplicacaoPraticaPolicial:
      'Demonstra o efeito paralisante do status supralegal do Pacto de San José da Costa Rica; apenas a dívida de alimentos admite prisão civil.',
    pegadinhaBanca: 'Dizer que o depositário infiel pode ser preso se a CF/88 menciona essa hipótese no art. 5º, LXVII.',
    bancasCobradoras: ['CEBRASPE', 'FCC', 'VUNESP'],
    artigosCorrelacionados: ['Art. 5º, LXVII CF', 'CADH'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Lei nº 8.137/90, Art. 1º'],
  },
  {
    id: 'stf-sv-56-regime',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante nº 56',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Falta de estabelecimento adequado não autoriza manter preso em regime mais gravoso.',
    textoIntegral:
      'A falta de estabelecimento penal adequado não autoriza a manutenção do condenado em regime prisional mais gravoso, devendo-se observar os parâmetros do RE 641.320 (antecipação da saída, liberdade eletronicamente monitorada, etc.).',
    aplicacaoPraticaPolicial:
      'Tema obrigatório em Execução Penal (Polícia Penal).',
    pegadinhaBanca: 'Afirmar que na ausência de vaga no semiaberto o preso aguarda provisoriamente no fechado.',
    bancasCobradoras: ['CEBRASPE', 'IBFC', 'IDECAN'],
    artigosCorrelacionados: ['LEP, Arts. 91–95'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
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
    bancasCobradoras: ['CEBRASPE', 'FCC'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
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
      'Se a falsificação for apta a enganar o homem médio = moeda falsa (art. 289 CP -> Justiça Federal/PF). Se grosseira = estelionato (Justiça Estadual/PC).',
    pegadinhaBanca: 'Manter a competência na Justiça Federal quando a falsificação for grosseira.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'VUNESP'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV'],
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
    bancasCobradoras: ['CEBRASPE', 'FCC'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'VUNESP'],
    artigosCorrelacionados: ['Arts. 65 e 68 CP'],
  },
  {
    id: 'stj-sumula-444-inqueritos',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 444 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Inquéritos e ações penais em curso não podem agravar a pena-base.',
    textoIntegral:
      'É vedada a utilização de inquéritos policiais e ações penais em curso para agravar a pena-base.',
    aplicacaoPraticaPolicial:
      'Respeito direto à presunção de inocência (art. 5º, LVII CF).',
    pegadinhaBanca: 'Permitir que BO ou IP em andamento caracterizem maus antecedentes.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC'],
    artigosCorrelacionados: ['Art. 59 CP', 'Art. 5º, LVII CF'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FSADU'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC'],
    artigosCorrelacionados: ['Art. 41 Lei 11.340/2006'],
  },
  {
    id: 'stj-sumula-545-confissao',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 545 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Quando a confissão for utilizada para formar o convencimento do julgador, o réu faz jus à atenuante.',
    textoIntegral:
      'Quando a confissão for utilizada para a formação do convencimento do julgador, o réu fará jus à atenuante prevista no art. 65, III, d, do Código Penal.',
    aplicacaoPraticaPolicial:
      'Vale mesmo na confissão parcial ou qualificada (ex.: confessa que atirou, mas alega legítima defesa).',
    pegadinhaBanca: 'Exigir confissão integral e pura para aplicação da atenuante.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Art. 65, III, d CP'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IDECAN'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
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
    bancasCobradoras: ['CEBRASPE'],
    artigosCorrelacionados: ['Lei nº 9.472/1997, Art. 183'],
  },
  {
    id: 'stj-sumula-610-suicidio-seguro',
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
    artigosCorrelacionados: ['Lei 8.112/90', 'Lei TO 1.818/07'],
  },
  {
    id: 'stj-sumula-636-cnh',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 636 STJ',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'A folha de antecedentes criminais é documento suficiente para comprovar maus antecedentes e reincidência.',
    textoIntegral:
      'A folha de antecedentes criminais é documento suficiente a comprovar os maus antecedentes e a reincidência.',
    aplicacaoPraticaPolicial:
      'Dispensa certidão cartorária detalhada se a folha contiver trânsito em julgado.',
    pegadinhaBanca: 'Exigir certidão narrativa judicial de inteiro teor como único meio válido.',
    bancasCobradoras: ['CEBRASPE', 'VUNESP'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV'],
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
    bancasCobradoras: ['FSADU', 'IBFC', 'FCC', 'CEBRASPE'],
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
    bancasCobradoras: ['FSADU', 'IDECAN', 'CEBRASPE'],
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
    artigosCorrelacionados: ['Art. 78 CTN'],
  },
  {
    id: 'stf-tema-940-dupla-garantia',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 940 STF (RE 1.027.633)',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'Ação indenizatória por dano causado por agente público deve ser ajuizada apenas contra o Estado (dupla garantia).',
    textoIntegral:
      'A teor do disposto no art. 37, § 6º, da Constituição Federal, a ação por danos causados por agente público deve ser ajuizada contra o Estado ou a pessoa jurídica de direito privado prestadora de serviço público, sendo parte ilegítima para a ação o autor do ato, assegurado o direito de regresso.',
    aplicacaoPraticaPolicial:
      'Protege diretamente o policial em serviço contra ações pessoais diretas de indenização.',
    pegadinhaBanca: 'Autorizar a vítima a escolher demandar diretamente o policial ou o Estado em litisconsórcio.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
    artigosCorrelacionados: ['Art. 37, § 6º CF/88'],
  },
  {
    id: 'stf-hc-118533-trafico-priv',
    tribunal: 'STF',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STF — HC 118.533 (Tráfico Privilegiado)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'O tráfico privilegiado (art. 33, § 4º) NÃO tem natureza hedionda.',
    textoIntegral:
      'O tráfico de entorpecentes privilegiado não é crime hediondo nem equiparado, permitindo progressão de regime nos percentuais de crime comum (art. 112, § 5º da LEP).',
    aplicacaoPraticaPolicial:
      'Pacificado também pela Lei 13.964/19 (Pacote Anticrime) e pela Súmula Vinculante / jurisprudência do STJ.',
    pegadinhaBanca: 'Manter caráter equiparado a hediondo no tráfico privilegiado.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC'],
    artigosCorrelacionados: ['Art. 33, § 4º Lei 11.343/06', 'Art. 112, § 5º LEP'],
  },
  {
    id: 'stj-sumula-613-consumado-furto',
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
    bancasCobradoras: ['CEBRASPE', 'FGV', 'VUNESP', 'IBFC'],
    artigosCorrelacionados: ['Arts. 155 e 157 CP'],
  },
];
