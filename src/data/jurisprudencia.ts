import { JURISPRUDENCIA_EXPANSAO } from './jurisprudenciaExpansao';

export interface TeseJurisprudencial {
  id: string;
  tribunal: 'STF' | 'STJ';
  tipo: 'SÚMULA VINCULANTE' | 'REPERCUSSÃO GERAL' | 'RECURSO REPETITIVO' | 'SÚMULA' | 'JULGADO RELEVANTE';
  identificador: string;
  ramoDireito: 'Penal' | 'Processo Penal' | 'Constitucional' | 'Administrativo' | 'Trânsito & Municipal';
  enunciadoResumido: string;
  textoIntegral: string;
  aplicacaoPraticaPolicial: string;
  pegadinhaBanca: string;
  bancasCobradoras: string[];
  artigosCorrelacionados: string[];
}

const JURISPRUDENCIA_BASE: TeseJurisprudencial[] = [
  {
    id: 'stf-tema-280',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 280 do STF (RE 603.616)',
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'Entrada em domicílio sem mandado judicial exige justa causa prévia e fundadas razões.',
    textoIntegral:
      'A entrada forçada em domicílio sem mandado judicial só é lícita, mesmo em período noturno, quando amparada em fundadas razões, devidamente justificadas a posteriori, que indiquem que dentro da casa ocorre situação de flagrante delito, sob pena de responsabilidade disciplinar, civil e penal do agente ou da autoridade e de nulidade dos atos praticados.',
    aplicacaoPraticaPolicial:
      'Denúncia anônima ou mera atitude suspeita (como indivíduo que corre ao avistar a viatura) NÃO autorizam, por si sós, a violação do domicílio. É obrigatória investigação preliminar e elementos concretos prévios que justifiquem a urgência.',
    pegadinhaBanca:
      'O Cebraspe adora afirmar que "por ser o tráfico de drogas crime permanente, a autoridade policial tem salvo-conduto irrestrito para ingressar em qualquer residência a qualquer hora com base em denúncia anônima". Isso está ERRADO!',
    bancasCobradoras: ['CEBRASPE', 'FSADU', 'FGV', 'VUNESP'],
    artigosCorrelacionados: ['Art. 5º, XI da CF/88', 'Art. 157 do CPP', 'Art. 33 da Lei 11.343/2006'],
  },
  {
    id: 'stf-sv-11',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante nº 11',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'O uso de algemas é medida excepcional e exige justificativa expressa por escrito.',
    textoIntegral:
      'Só é lícito o uso de algemas em casos de resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, por parte do preso ou de terceiros, justificada a excepcionalidade por escrito, sob pena de responsabilidade disciplinar, civil e penal do agente ou da autoridade e de nulidade da prisão ou do ato processual a que se refere, sem prejuízo da responsabilidade civil do Estado.',
    aplicacaoPraticaPolicial:
      'Regra mnemônica do PRD: Perigo à integridade, Resistência física ou Desejo/Receio de fuga. Deve ser sempre consignado no boletim de ocorrência e no auto de prisão os motivos concretos do algemamento.',
    pegadinhaBanca:
      'A banca afirma que "o crime inafiançável ou grave justifica o algemamento automático de todos os presos". Incorreto: a gravidade abstrata do delito não autoriza algemas sem os requisitos fáticos do PRD.',
    bancasCobradoras: ['CEBRASPE', 'FSADU'],
    artigosCorrelacionados: ['Art. 5º, III da CF/88', 'Art. 284 e 292 do CPP', 'Decreto 8.858/2016'],
  },
  {
    id: 'stf-sv-14',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante nº 14',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Defensor tem direito de consultar elementos de prova já documentados no inquérito policial.',
    textoIntegral:
      'É direito do defensor, no interesse do representado, ter amplo acesso aos elementos de prova que, já documentados em procedimento investigatório realizado por órgão com competência de polícia judiciária, digam respeito ao exercício do direito de defesa.',
    aplicacaoPraticaPolicial:
      'Diligências em andamento (como escuta telefônica em curso ou mandado de busca não cumprido) permanecem sob sigilo operacional legal. Provas já colhidas e acostadas aos autos não podem ser sonegadas ao advogado constituído.',
    pegadinhaBanca:
      'Afirmar que o advogado pode acompanhar em tempo real as escutas em andamento ou que o delegado comete crime se restringir atos ainda não finalizados. A restrição a atos em andamento é plenamente legítima.',
    bancasCobradoras: ['CEBRASPE', 'FSADU'],
    artigosCorrelacionados: ['Art. 7º, XIV da Lei 8.906/94 (EOAB)', 'Art. 20 do CPP'],
  },
  {
    id: 'stj-sumula-599',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 599 do STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Princípio da insignificância é inaplicável aos crimes contra a administração pública.',
    textoIntegral:
      'O princípio da insignificância é inaplicável aos crimes contra a administração pública.',
    aplicacaoPraticaPolicial:
      'A moralidade administrativa e a probidade do serviço público são bens jurídicos indisponíveis. Mesmo subtrações de valor ínfimo (como uma resma de papel por servidor ou desacato leve) não admitem trancamento por insignificância.',
    pegadinhaBanca:
      'Atenção à exceção do crime de Descaminho (tributário), onde STF e STJ admitem insignificância até R$ 20.000,00. Nos crimes funcionais contra a administração (peculato, corrupção), a súmula 599 aplica-se rigidamente.',
    bancasCobradoras: ['CEBRASPE', 'FSADU'],
    artigosCorrelacionados: ['Art. 312 a 327 do Código Penal (Crimes Funcionais)'],
  },
  {
    id: 'stj-sumula-542',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 542 do STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Lesão corporal leve em violência doméstica contra a mulher é de ação penal pública incondicionada.',
    textoIntegral:
      'A ação penal por crime de lesão corporal leve praticada em detrimento da mulher, no âmbito doméstico e familiar, é pública incondicionada.',
    aplicacaoPraticaPolicial:
      'A autoridade policial DEVE instaurar o inquérito e lavrar o flagrante independentemente da manifestação de vontade ou retratação da vítima. Renúncia à representação (art. 16 da Lei Maria da Penha) só é admitida para crimes que dependem de representação (como ameaça), e perante o juiz em audiência específica.',
    pegadinhaBanca:
      'O Cebraspe frequentemente confunde os candidatos dizendo que "a vítima de lesão corporal leve pode perdoar o agressor na própria delegacia perante o investigador e arquivar o procedimento". Errado!',
    bancasCobradoras: ['CEBRASPE', 'FSADU'],
    artigosCorrelacionados: ['Art. 129, § 13 do CP', 'Lei 11.340/2006 (Lei Maria da Penha)'],
  },
  {
    id: 'stf-adi-4103-ctb',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 1.079 STF (RE 1.224.374) / ADI 4.103',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'Constitucionalidade da penalidade por recusa ao teste do etilômetro (Art. 165-A do CTB).',
    textoIntegral:
      'É constitucional a imposição das sanções do art. 165-A do CTB ao condutor que se recuse a se submeter a teste de alcoolemia, não havendo violação ao princípio da não autoincriminação no âmbito administrativo.',
    aplicacaoPraticaPolicial:
      'O agente de trânsito pode e deve lavrar o auto de infração gravíssima (fator x10, suspensão por 12 meses e retenção do veículo) pela simples recusa, mesmo que o condutor não aparente embriaguez externa.',
    pegadinhaBanca:
      'A banca alega que "o condutor só pode ser multado se consentir com o bafômetro ou se houver laudo pericial". Errado: a recusa é infração de trânsito autônoma e objetiva.',
    bancasCobradoras: ['FSADU', 'CEBRASPE'],
    artigosCorrelacionados: ['Art. 165-A e 277 do CTB', 'Art. 306 do CTB'],
  },
  {
    id: 'stf-tema-guardas-transito',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 472 STF (RE 658.570)',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'Guarda Municipal pode exercer poder de polícia de trânsito e aplicar multas.',
    textoIntegral:
      'É constitucional o exercício do poder de polícia de trânsito pela Guarda Municipal, inclusive para a imposição de sanções administrativas legalmente previstas.',
    aplicacaoPraticaPolicial:
      'Guarda Municipal pode fiscalizar o tráfego, lavrar autuações e aplicar medidas administrativas no perímetro urbano do município, atuando conjuntamente com agentes de trânsito da SETRAN.',
    pegadinhaBanca:
      'Questões costumam alegar que a Guarda Municipal só pode cuidar de patrimônio físico (prédios públicos) e não pode multar infrações de trânsito. A tese do STF pacificou que a atuação no trânsito é legítima e constitucional.',
    bancasCobradoras: ['FSADU', 'CEBRASPE'],
    artigosCorrelacionados: ['Art. 144, § 8º da CF/88', 'Lei 13.022/2014 (Estatuto Geral das Guardas)', 'Art. 24 do CTB'],
  },
  {
    id: 'stf-adpf-995-susp-guardas',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'ADPF 995 STF (Guardas Municipais no SUSP)',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'Guardas Municipais integram formalmente o Sistema Único de Segurança Pública (SUSP).',
    textoIntegral:
      'O Plenário do STF julgou procedente a ADPF 995 para declarar que as Guardas Municipais são reconhecidamente órgãos de segurança pública integrantes do Sistema Único de Segurança Pública (SUSP — Lei nº 13.675/2018), afastando interpretações judiciais que lhes negavam tal condição.',
    aplicacaoPraticaPolicial:
      'Reforça a legitimidade constitucional das Guardas Municipais no policiamento comunitário preventivo urbano e na cooperação integrada com Polícia Civil e Polícia Militar, respeitados os limites da Lei 13.022/14 e vedada a polícia judiciária.',
    pegadinhaBanca:
      'Alegar que, por estarem no § 8º e não nos incisos do caput do Art. 144 da CF, as Guardas Municipais não fazem parte do SUSP.',
    bancasCobradoras: ['FSADU', 'CEBRASPE'],
    artigosCorrelacionados: ['Art. 144, § 8º CF/88', 'Lei 13.675/2018 (SUSP)', 'Lei 13.022/2014'],
  },
  {
    id: 'stf-adc-38-porte-arma-gmi',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'ADC 38 / ADIs 5.538 e 5.948 STF',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'Porte de arma de fogo para Guardas Municipais sem restrição populacional.',
    textoIntegral:
      'O STF declarou inconstitucionais as restrições do Estatuto do Desarmamento (Lei nº 10.826/2003) baseadas no número de habitantes do município, assegurando o direito ao porte de arma de fogo a todos os integrantes das Guardas Municipais do país que cumpram os requisitos legais de capacitação e controle.',
    aplicacaoPraticaPolicial:
      'Mesmo municípios com menos de 50 mil habitantes podem armar suas guardas municipais, desde que mantenham formação funcional adequada, avaliação psicológica/técnica e corregedoria própria (Art. 13 da Lei 13.022/14).',
    pegadinhaBanca:
      'Cobrar a regra antiga derrubada de que apenas cidades acima de 500 mil habitantes têm porte fora de serviço ou de que cidades com menos de 50 mil não podem ter guarda armada.',
    bancasCobradoras: ['FSADU', 'CEBRASPE'],
    artigosCorrelacionados: ['Lei 10.826/2003 (Art. 6º)', 'Lei 13.022/2014 (Arts. 13 e 16)'],
  },
  {
    id: 'stf-tema-280-domicilio',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 280 STF (RE 603.616)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Ingresso forçado em domicílio sem mandado judicial exige fundadas razões prévias.',
    textoIntegral:
      'A entrada forçada em domicílio sem mandado judicial só é lícita, mesmo em período noturno, quando amparada em fundadas razões, devidamente justificadas a posteriori, que indiquem que dentro da casa ocorre situação de flagrante delito, sob pena de responsabilidade disciplinar, civil e penal do agente e de nulidade dos atos praticados.',
    aplicacaoPraticaPolicial:
      'Denúncia anônima isolada ou mero nervosismo na rua NÃO autorizam arrombamento residencial sem diligências investigativas prévias. O encontro posterior de drogas não convalida a invasão ilegal.',
    pegadinhaBanca:
      'Dizer que em crimes permanentes (como tráfico de drogas) a polícia pode entrar em qualquer casa sem mandado e sem indícios concretos prévios.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FSADU'],
    artigosCorrelacionados: ['Art. 5º, XI CF/88', 'Art. 157 e Art. 240 CPP'],
  },
  {
    id: 'stf-sv-14-inquerito',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante 14 STF',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Direito do defensor ao acesso amplo às provas já documentadas no Inquérito Policial.',
    textoIntegral:
      'É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, já documentados em procedimento investigatório realizado por órgão com competência de polícia judiciária, digam respeito ao exercício do direito de defesa.',
    aplicacaoPraticaPolicial:
      'O Delegado e os Investigadores devem franquear vista ao advogado quanto a laudos, oitivas e relatórios JÁ JUNTADOS aos autos, mantendo sigilo estrito apenas sobre diligências em andamento (ex.: interceptação telefônica em curso ou mandado ainda não cumprido).',
    pegadinhaBanca:
      'Estender o acesso da SV 14 a diligências futuras ou em andamento não documentadas (errado — isso frustraria a investigação).',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Art. 20 CPP', 'Art. 7º, XIV do Estatuto da OAB', 'Art. 103-A CF/88'],
  },
  {
    id: 'stj-sumulas-567-582-patrimonio',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmulas 567 e 582 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Câmeras de vigilância não tornam o furto crime impossível; roubo/furto consumam-se com a inversão da posse.',
    textoIntegral:
      'Súmula 567: Sistema de vigilância realizado por monitoramento eletrônico ou por existência de segurança no interior de estabelecimento comercial, por si só, não torna impossível a configuração do crime de furto. Súmula 582: Consuma-se o crime de roubo com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata ao agente e recuperação da coisa roubada, sendo prescindível a posse mansa e pacífica ou desvigiada.',
    aplicacaoPraticaPolicial:
      'Ao lavrar flagrante de furto ou roubo seguido de captura imediata na rua com recuperação do celular/mercadoria, o crime já é CONSUMADO (Teoria da Amotio), e não meramente tentado.',
    pegadinhaBanca:
      'Classificar o furto em loja com câmeras como crime impossível ou o roubo com recuperação imediata como roubo tentado.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FSADU'],
    artigosCorrelacionados: ['Arts. 17, 155 e 157 do Código Penal'],
  },
  {
    id: 'stj-sumulas-589-599-insignificancia',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmulas 589 e 599 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Inaplicabilidade do princípio da insignificância na Lei Maria da Penha e contra a Administração Pública.',
    textoIntegral:
      'Súmula 589: É inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas. Súmula 599: O princípio da insignificância é inaplicável aos crimes contra a Administração Pública.',
    aplicacaoPraticaPolicial:
      'Mesmo que o valor subtraído por um servidor público (peculato) ou o dano material em violência doméstica seja mínimo, não se aplica a bagatela para trancar a investigação ou excluir a tipicidade material.',
    pegadinhaBanca:
      'Alegar que furto de bens de baixo valor da repartição por servidor público configura fato atípico pela insignificância.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Lei 11.340/2006', 'Arts. 312 a 327 do Código Penal'],
  },
  {
    id: 'stf-tema-940-responsabilidade-estado',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 940 STF (RE 1.027.633)',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'Tese da Dupla Garantia: ação indenizatória deve ser ajuizada contra o Estado, e não diretamente contra o servidor.',
    textoIntegral:
      'A teor do disposto no art. 37, § 6º, da Constituição Federal, a ação por danos causados por agente público deve ser ajuizada contra o Estado ou a pessoa jurídica de direito privado prestadora de serviço público, sendo parte ilegítima para a ação o autor do ato, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
    aplicacaoPraticaPolicial:
      'Protege o policial, guarda municipal ou agente de trânsito de ações indenizatórias cíveis diretas por atos de serviço: o cidadão demanda o ente público (responsabilidade objetiva), que depois apura dolo ou culpa em regresso (responsabilidade subjetiva).',
    pegadinhaBanca:
      'Afirmar que a vítima tem opção de processar diretamente o servidor público causador do dano na esfera cível.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FSADU'],
    artigosCorrelacionados: ['Art. 37, § 6º da CF/88'],
  },
  {
    id: 'stf-tema-541-greve-policial',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 541 STF (ARE 654.432)',
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'É inconstitucional a greve de policiais civis e demais servidores da segurança pública.',
    textoIntegral:
      'O exercício do direito de greve, sob qualquer forma ou modalidade, é vedado aos policiais civis e a todos os servidores públicos que atuem diretamente na área de segurança pública. É obrigatória a participação do Poder Público em mediação instaurada pelos órgãos classistas das carreiras de segurança pública.',
    aplicacaoPraticaPolicial:
      'Mesmo sendo servidores civis (e não militares), policiais civis, federais, rodoviários federais e penais não podem fazer greve nem operação-padrão paralisante.',
    pegadinhaBanca:
      'Dizer que a proibição constitucional de greve alcança exclusivamente os militares e que policiais civis podem paralisar mantendo 30% do efetivo.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Art. 37, VII e Art. 142, § 3º, IV da CF/88'],
  },
  {
    id: 'stj-sumula-533-534-535-lep',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmulas 526, 533, 534 e 535 STJ (LEP)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Falta grave exige PAD com defesa técnica, interrompe progressão (não interrompe livramento condicional nem indulto) e dispensa trânsito em julgado.',
    textoIntegral:
      'Súmula 526: O reconhecimento de falta grave decorrente do cometimento de fato definido como crime doloso no cumprimento da pena prescinde do trânsito em julgado de sentença penal condenatória. Súmula 533: Para o reconhecimento da prática de falta disciplinar no âmbito da execução penal, é imprescindível a instauração de procedimento administrativo pelo diretor do estabelecimento prisional, assegurado o direito de defesa, a ser realizado por advogado constituído ou defensor público nomeado. Súmula 534: A prática de falta grave interrompe a contagem do prazo para a progressão de regime de cumprimento de pena. Súmula 535: A prática de falta grave não interrompe o prazo para fim de comutação de pena ou indulto (e Súmula 441: não interrompe o prazo para livramento condicional).',
    aplicacaoPraticaPolicial:
      'Bíblia absoluta da Polícia Penal (SEAP-MA e SENAPPEN/DEPEN): na apuração de falta grave, o Diretor DEVE instaurar PAD com advogado/defensor; uma vez reconhecida, zera o prazo da progressão, mas NÃO interrompe o prazo do livramento condicional (Súmula 441) nem do indulto/comutação (Súmula 535).',
    pegadinhaBanca:
      'Afirmar que falta grave interrompe a contagem do livramento condicional ou que depende de condenação criminal definitiva (ambas ERRADAS!).',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC'],
    artigosCorrelacionados: ['Arts. 50, 59, 112 e 127 da LEP (Lei 7.210/84)'],
  },
  {
    id: 'stf-sv-56-falta-vagas-regime',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante 56 STF',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'A falta de estabelecimento penal adequado não autoriza a manutenção do condenado em regime prisional mais gravoso.',
    textoIntegral:
      'A falta de estabelecimento penal adequado não autoriza a manutenção do condenado em regime prisional mais gravoso, devendo-se observar, nessa hipótese, os parâmetros fixados no RE 641.320/RS (saída antecipada, liberdade eletronicamente monitorada ou prisão domiciliar).',
    aplicacaoPraticaPolicial:
      'Se o apenado já progrediu ao semiaberto e não há vaga em colônia agrícola/industrial, não pode permanecer indefinidamente no regime fechado por deficiência estrutural do Estado.',
    pegadinhaBanca:
      'Dizer que o preso deve aguardar vaga no regime fechado enquanto não surge vaga no semiaberto.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Art. 5º, XLVI e XLVIII CF/88', 'Arts. 112 a 117 LEP'],
  },
  {
    id: 'stj-sumula-312-dupla-notificacao',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 312 STJ (Trânsito)',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'No processo administrativo de trânsito são necessárias duas notificações: da autuação e da aplicação da penalidade.',
    textoIntegral:
      'No processo administrativo para imposição de multa de trânsito, são necessárias as notificações da autuação e da aplicação da pena decorrente da infração.',
    aplicacaoPraticaPolicial:
      'Base da Resolução CONTRAN nº 918/2022 e dos arts. 281 e 282 do CTB: sem expedição da Notificação da Autuação em até 30 dias (defesa prévia) e posterior Notificação da Penalidade (recurso à JARI), a multa é nula por cerceamento de defesa.',
    pegadinhaBanca:
      'Afirmar que basta enviar diretamente o boleto da multa ao proprietário sem prévia notificação da autuação.',
    bancasCobradoras: ['FSADU', 'CEBRASPE', 'FGV', 'IBFC', 'VUNESP'],
    artigosCorrelacionados: ['Arts. 281 e 282 CTB', 'Resolução CONTRAN nº 918/2022'],
  },
  {
    id: 'stj-sumula-42-73-pf-federal',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmulas 42 e 73 STJ (Competência PF)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Sociedade de economia mista (BB/Petrobras) e nota grosseiramente falsa são da Justiça Estadual; Empresa Pública (CEF/Correios) e moeda falsa apta a enganar são da Justiça Federal.',
    textoIntegral:
      'Súmula 42: Compete à Justiça Comum Estadual processar e julgar as causas cíveis em que é parte sociedade de economia mista e os crimes praticados em seu detrimento. Súmula 73: A utilização de papel-moeda grosseiramente falsificado configura, em tese, o crime de estelionato, da competência da Justiça Estadual.',
    aplicacaoPraticaPolicial:
      'Define imediatamente se a investigação compete à Polícia Federal (Caixa Econômica, Correios, INSS, moeda falsa idônea) ou à Polícia Civil Estadual (Banco do Brasil, Petrobras, cédula grosseiramente falsificada).',
    pegadinhaBanca:
      'Atribuir à Polícia Federal/Justiça Federal a investigação de fraude contra o Banco do Brasil ou passagem de nota evidentemente falsa.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Art. 109, IV CF/88', 'Art. 289 e Art. 171 CP'],
  },
  {
    id: 'stj-sumula-492-eca-trafico',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 492 STJ (ECA)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'O ato infracional análogo ao tráfico de drogas, por si só, não conduz obrigatoriamente à imposição de medida socioeducativa de internação.',
    textoIntegral:
      'O ato infracional análogo ao tráfico de drogas, por si só, não conduz obrigatoriamente à imposição de medida socioeducativa de internação do adolescente.',
    aplicacaoPraticaPolicial:
      'Como o tráfico de drogas não envolve, por si só, violência ou grave ameaça à pessoa (Art. 122, I, ECA), a internação só cabe se houver reiteração de infrações graves ou descumprimento reiterado de medida anterior.',
    pegadinhaBanca:
      'Afirmar que por ser equiparado a hediondo, o ato infracional análogo ao tráfico impõe internação obrigatória ao adolescente.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FSADU'],
    artigosCorrelacionados: ['Art. 122 do ECA (Lei 8.069/90)'],
  },
  {
    id: 'stj-hc-598886-reconhecimento-226',
    tribunal: 'STJ',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STJ HC 598.886 (Art. 226 CPP)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'A observância do procedimento do art. 226 do CPP para reconhecimento pessoal/fotográfico é obrigatória, sob pena de nulidade.',
    textoIntegral:
      'O reconhecimento de pessoas deve observar estritamente o procedimento previsto no art. 226 do Código de Processo Penal (descrição prévia + colocação ao lado de pessoas semelhantes), cujas formalidades constituem garantia mínima para quem se encontra na condição de suspeito, não podendo o reconhecimento fotográfico isolado servir de fundamento exclusivo para condenação.',
    aplicacaoPraticaPolicial:
      'O Oficial Investigador e o Agente da PF devem sempre colher a descrição detalhada do autor ANTES de exibir qualquer fotografia e organizar alinhamento padronizado, evitando a anulação de toda a investigação.',
    pegadinhaBanca:
      'Cobrar a jurisprudência antiga que dizia ser o art. 226 do CPP "mera recomendação legal" (entendimento SUPERADO pelo STJ!).',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Art. 226 do CPP'],
  },
  {
    id: 'stf-sumula-473-autotutela',
    tribunal: 'STF',
    tipo: 'SÚMULA',
    identificador: 'Súmula 473 STF (Autotutela)',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'A Administração pode anular seus próprios atos eivados de ilegalidade ou revogá-los por conveniência e oportunidade.',
    textoIntegral:
      'A administração pode anular seus próprios atos, quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos; ou revogá-los, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciação judicial.',
    aplicacaoPraticaPolicial:
      'Anulação (ilegalidade, efeitos ex tunc — retroativos, feita pela Administração ou Judiciário) vs. Revogação (mérito/conveniência, efeitos ex nunc — prospectivos, feita APENAS pela Administração, nunca pelo Judiciário sobre ato de outro Poder).',
    pegadinhaBanca:
      'Dizer que o Judiciário pode revogar ato administrativo discricionário inconveniente ou que a revogação produz efeitos retroativos (ex tunc).',
    bancasCobradoras: ['CEBRASPE', 'FSADU', 'FGV', 'FCC', 'IBFC'],
    artigosCorrelacionados: ['Art. 53 e 54 da Lei 9.784/99'],
  },
  {
    id: 'stf-adi-5032-justica-militar',
    tribunal: 'STF',
    tipo: 'JULGADO RELEVANTE',
    identificador: 'STF ADI 5.032 / Art. 125 § 4º CF',
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'Justiça Militar Estadual julga apenas militares estaduais (nunca civis); crimes dolosos contra a vida de civil vão ao Júri.',
    textoIntegral:
      'Compete à Justiça Militar estadual processar e julgar os militares dos Estados, nos crimes militares definidos em lei, ressalvada a competência do júri quando a vítima for civil. Os militares estaduais em atuação na segurança pública que pratiquem crime doloso contra a vida de civil submetem-se ao Tribunal do Júri da Justiça Comum.',
    aplicacaoPraticaPolicial:
      'Essencial para PMMA e PCMA: homicídio doloso de policial militar contra civil vai para o Tribunal do Júri; lesão corporal ou abuso de autoridade (pós-Lei 13.491/17) praticado por PM em serviço é julgado pela Justiça Militar Estadual.',
    pegadinhaBanca:
      'Afirmar que civil que desacata policial militar estadual é julgado pela Justiça Militar Estadual (ERRADO — Justiça Militar Estadual nunca julga civis!).',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FSADU'],
    artigosCorrelacionados: ['Art. 125, § 4º CF/88', 'Art. 9º do CPM (Lei 13.491/17)'],
  },
  {
    id: 'stj-sumula-545-confissao',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmulas 545 e 630 STJ (Dosimetria)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Confissão utilizada para fundamentar a condenação atenua a pena mesmo que parcial ou qualificada; incidência da atenuante não reduz abaixo do mínimo legal (Súmula 231).',
    textoIntegral:
      'Súmula 545: Quando a confissão for utilizada para a formação do convencimento do julgador, o réu fará jus à atenuante prevista no art. 65, III, d, do Código Penal. Súmula 231: A incidência da circunstância atenuante não pode conduzir à redução da pena abaixo do mínimo legal.',
    aplicacaoPraticaPolicial:
      'Lembre-se do critério trifásico de Nelson Hungria (Art. 68 CP): 1ª fase (pena-base — art. 59), 2ª fase (atenuantes/agravantes — NÃO sai dos limites mínimo e máximo, Súmula 231 STJ), 3ª fase (causas de diminuição/aumento — PODE ir abaixo do mínimo ou acima do máximo!).',
    pegadinhaBanca:
      'Afirmar que atenuante (2ª fase) pode reduzir a pena abaixo do mínimo legal ou que majorante (3ª fase) não pode ultrapassar o máximo legal.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Arts. 59, 65 e 68 do Código Penal'],
  },
  {
    id: 'stf-tema-990-coaf-lavagem',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 990 STF (RE 1.055.941 — COAF)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'É constitucional o compartilhamento de Relatórios de Inteligência Financeira (RIF) do COAF e da Receita Federal com polícia e MP sem prévia autorização judicial.',
    textoIntegral:
      'É constitucional o compartilhamento dos relatórios de inteligência financeira da UIF (COAF) e da íntegra do procedimento fiscalizatório da Receita Federal do Brasil com os órgãos de persecução penal para fins criminais, sem a obrigatoriedade de prévia autorização judicial, devendo ser resguardado o sigilo das informações em procedimentos formalmente instaurados.',
    aplicacaoPraticaPolicial:
      'Precedente fundamental para investigações de lavagem de capitais na Polícia Federal e PCMA: a autoridade policial pode requisitar RIFs ao COAF diretamente sem depender de mandado judicial, mas NÃO pode acessar diretamente extratos bancários brutos completos sem quebra judicial de sigilo.',
    pegadinhaBanca:
      'Dizer que o compartilhamento de RIF do COAF com a Polícia Federal exige prévia autorização judicial (ERRADO — Tema 990 STF dispensou!).',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Lei nº 9.613/1998 (Lavagem de Capitais)', 'LC nº 105/2001'],
  },
  {
    id: 'stf-tema-506-maconha-uso-pessoal',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 506 STF (RE 635.659 — 2024)',
    ramoDireito: 'Penal',
    enunciadoResumido: 'Porte de cannabis para uso pessoal até 40g ou 6 plantas fêmeas configura ilícito administrativo, mantendo-se a apreensão e a criminalização do tráfico.',
    textoIntegral:
      'Não comete infração penal quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo, para consumo pessoal, a substância cannabis sativa, sem prejuízo do reconhecimento da ilicitude extrapenal da conduta, com apreensão da droga e aplicação de sanções de advertência e medida educativa. Presume-se usuário quem porta até 40 gramas ou 6 plantas fêmeas, salvo indícios concretos de tráfico.',
    aplicacaoPraticaPolicial:
      'A abordagem policial continua legítima e a substância segue sendo apreendida. Havendo balança de precisão, anotações de venda, fracionamento comercial ou outros elementos de mercancia, subsiste a prisão em flagrante por tráfico mesmo abaixo de 40g.',
    pegadinhaBanca:
      'Afirmar que o STF legalizou a venda de maconha ou proibiu a apreensão policial da substância abaixo de 40 gramas.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC', 'IDECAN'],
    artigosCorrelacionados: ['Arts. 28 e 33 da Lei nº 11.343/2006'],
  },
  {
    id: 'stf-tema-656-re608588-guardas-2025',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 656 STF (RE 608.588 — 2025)',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'É constitucional lei municipal atribuir às Guardas Municipais policiamento ostensivo comunitário e prisões em flagrante, respeitados os limites da CF.',
    textoIntegral:
      'É constitucional, no âmbito dos municípios, o exercício de ações de segurança urbana pelas guardas municipais, inclusive o policiamento ostensivo comunitário, respeitadas as atribuições dos demais órgãos de segurança pública previstas no art. 144 da Constituição Federal e excluída qualquer atividade de polícia judiciária, sendo submetidas ao controle externo do Ministério Público.',
    aplicacaoPraticaPolicial:
      'Consolida definitivamente o patrulhamento preventivo e comunitário das Guardas Municipais (como a GMI de Imperatriz) e sua competência para realizar prisões em flagrante, vedando apenas atos investigativos típicos de polícia judiciária.',
    pegadinhaBanca:
      'Dizer que o STF proibiu Guardas Municipais de realizar patrulhamento ostensivo ou que autorizou a GM a instaurar inquérito policial.',
    bancasCobradoras: ['FSADU', 'CEBRASPE', 'FGV', 'VUNESP', 'QUADRIX'],
    artigosCorrelacionados: ['Art. 144, §§ 8º, 8º-A e 8º-B CF', 'Lei nº 13.022/2014'],
  },
  {
    id: 'stj-sumula-593-estupro-vulneravel',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 593 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'No estupro de vulnerável (menor de 14 anos), consentimento, experiência sexual anterior ou namoro são absolutamente irrelevantes.',
    textoIntegral:
      'O crime de estupro de vulnerável se configura com a conjunção carnal ou prática de ato libidinoso com menor de 14 anos, sendo irrelevante eventual consentimento da vítima para a prática do ato, sua experiência sexual anterior ou existência de relacionamento amoroso com o agente.',
    aplicacaoPraticaPolicial:
      'Presunção absoluta de vulnerabilidade (incorporada também no Art. 217-A, §5º do CP). Não cabe relativização baseada em consentimento dos pais ou união estável.',
    pegadinhaBanca:
      'Alegar que o consentimento dos pais ou namoro público afasta a tipicidade do estupro de vulnerável.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC', 'VUNESP'],
    artigosCorrelacionados: ['Art. 217-A, § 5º do Código Penal'],
  },
  {
    id: 'stj-sumula-444-inqueritos-pena-base',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 444 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'É vedada a utilização de inquéritos policiais e ações penais em curso para agravar a pena-base.',
    textoIntegral:
      'É vedada a utilização de inquéritos policiais e ações penais em curso para agravar a pena-base.',
    aplicacaoPraticaPolicial:
      'Decorre diretamente do princípio constitucional da presunção de inocência (Art. 5º, LVII CF). Maus antecedentes exigem sentença condenatória transitada em julgado.',
    pegadinhaBanca:
      'Afirmar que múltiplos inquéritos policiais em andamento servem para majorar a pena-base como maus antecedentes.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC', 'IBFC'],
    artigosCorrelacionados: ['Art. 5º, LVII CF', 'Art. 59 do Código Penal'],
  },
  {
    id: 'stj-sumula-441-falta-grave-livramento',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 441 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'A falta grave NÃO interrompe o prazo para obtenção de livramento condicional.',
    textoIntegral:
      'A falta grave não interrompe o prazo para obtenção de livramento condicional.',
    aplicacaoPraticaPolicial:
      'Contraste essencial na Polícia Penal: a falta grave INTERROMPE a contagem para progressão de regime (Súm. 534 STJ), mas NÃO interrompe o prazo do livramento condicional (Súm. 441 STJ) nem do indulto/comutação (Súm. 535 STJ).',
    pegadinhaBanca:
      'Afirmar que a falta grave interrompe simultaneamente a progressão de regime e o livramento condicional.',
    bancasCobradoras: ['CEBRASPE', 'IBFC', 'IDECAN', 'IADES'],
    artigosCorrelacionados: ['Art. 83 CP', 'Arts. 50 e 112 LEP'],
  },
  {
    id: 'stf-sv-05-pad-advogado',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante 5 STF',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'A falta de defesa técnica por advogado no Processo Administrativo Disciplinar (PAD) não ofende a Constituição.',
    textoIntegral:
      'A falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição.',
    aplicacaoPraticaPolicial:
      'No PAD contra policiais civis, militares, penais ou guardas, assegura-se o direito de constituir advogado, mas a opção do servidor por se defender sozinho (ou por defensor dativo servidor) não gera nulidade.',
    pegadinhaBanca:
      'Afirmar que é obrigatória a presença de advogado no PAD sob pena de nulidade absoluta (regra antiga da Súmula 343 STJ, superada pela SV 5 STF!).',
    bancasCobradoras: ['CEBRASPE', 'FSADU', 'FGV', 'FCC', 'VUNESP'],
    artigosCorrelacionados: ['Art. 5º, LV CF', 'Lei nº 8.112/1990', 'Lei nº 8.508/2006 (PCMA)'],
  },
  {
    id: 'stf-sv-21-deposito-previo-recurso',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante 21 STF',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'É inconstitucional exigir depósito ou arrolamento prévio de dinheiro (como pagamento de multa de trânsito) para admissibilidade de recurso administrativo.',
    textoIntegral:
      'É inconstitucional a exigência de depósito ou arrolamento prévios de dinheiro ou bens para admissibilidade de recurso administrativo.',
    aplicacaoPraticaPolicial:
      'Garante que o condutor autuado possa recorrer à JARI e ao CETRAN independentemente do pagamento prévio da multa (também refletido no Art. 286 do CTB).',
    pegadinhaBanca:
      'Afirmar que o recurso em 2ª instância ao CETRAN exige recolhimento prévio do valor da multa para ser conhecido.',
    bancasCobradoras: ['FSADU', 'IBFC', 'FCC', 'FGV', 'VUNESP'],
    artigosCorrelacionados: ['Art. 5º, LV CF', 'Art. 286 e 288 CTB'],
  },
  {
    id: 'stf-sv-25-depositario-infiel',
    tribunal: 'STF',
    tipo: 'SÚMULA VINCULANTE',
    identificador: 'Súmula Vinculante 25 STF',
    ramoDireito: 'Constitucional',
    enunciadoResumido: 'É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito (efeito supralegal do Pacto de San José).',
    textoIntegral:
      'É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito.',
    aplicacaoPraticaPolicial:
      'Demonstra na prática a eficácia paralisante dos tratados de Direitos Humanos com status supralegal: a única prisão civil vigente no Brasil é a do devedor voluntário e inescusável de pensão alimentícia.',
    pegadinhaBanca:
      'Dizer que a CF/88 ainda permite na prática a prisão civil do depositário infiel por constar expressamente no texto literal do Art. 5º, LXVII.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC', 'IDECAN'],
    artigosCorrelacionados: ['Art. 5º, LXVII CF', 'Art. 7º, 7 do Pacto de San José da Costa Rica'],
  },
  {
    id: 'stf-tema-907-ctb-305-fuga',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 907 STF (RE 971.959 — Art. 305 CTB)',
    ramoDireito: 'Trânsito & Municipal',
    enunciadoResumido: 'A tipificação penal da fuga do local do acidente de trânsito (Art. 305 CTB) é constitucional e não viola o direito de não autoincriminação.',
    textoIntegral:
      'A regra que prevê o crime do art. 305 do Código de Trânsito Brasileiro (Lei nº 9.503/97) é constitucional, posto não infirmar o princípio da não incriminação, garantido o direito ao silêncio e as hipóteses de exclusão de tipicidade e antijuridicidade.',
    aplicacaoPraticaPolicial:
      'O condutor envolvido em sinistro que se afasta do local para fugir à responsabilidade penal ou civil pratica o crime do Art. 305 do CTB, respondendo inclusive em concurso com eventual lesão ou embriaguez.',
    pegadinhaBanca:
      'Sustentar que o Art. 305 do CTB foi declarado inconstitucional pelo STF por ofensa ao princípio nemo tenetur se detegere.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC', 'IBFC', 'FSADU'],
    artigosCorrelacionados: ['Art. 305 do CTB', 'Art. 5º, LXIII CF'],
  },
  {
    id: 'stf-tema-1199-nova-improbidade',
    tribunal: 'STF',
    tipo: 'REPERCUSSÃO GERAL',
    identificador: 'Tema 1.199 STF (ARE 843.989 — Nova LIA)',
    ramoDireito: 'Administrativo',
    enunciadoResumido: 'A extinção da improbidade culposa (Lei 14.230/21) exige dolo específico e retroage a ações ainda sem trânsito em julgado, mas os novos prazos prescricionais são irretroativos.',
    textoIntegral:
      'É necessária a comprovação de responsabilidade subjetiva para a tipificação dos atos de improbidade administrativa, exigindo-se a presença do elemento subjetivo dolo. A norma benéfica da Lei 14.230/2021 aplica-se aos atos culposos em ações sem trânsito em julgado; o novo regime prescricional de 8 anos é irretroativo.',
    aplicacaoPraticaPolicial:
      'Essencial para Direito Administrativo na PF, PCMA, PMMA e Trânsito: não existe mais improbidade por culpa grave; porém, condenações transitadas em julgado antes da Lei 14.230/21 não são automaticamente desconstituídas.',
    pegadinhaBanca:
      'Afirmar que o novo prazo prescricional de 8 anos da Lei 14.230/21 retroage para extinguir ações antigas (o STF definiu que o prazo prescricional é IRRETROATIVO!).',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC', 'VUNESP'],
    artigosCorrelacionados: ['Lei nº 8.429/1992 (redação da Lei nº 14.230/2021)'],
  },
  {
    id: 'stf-sumula-711-crime-permanente',
    tribunal: 'STF',
    tipo: 'SÚMULA',
    identificador: 'Súmula 711 STF',
    ramoDireito: 'Penal',
    enunciadoResumido: 'A lei penal mais grave aplica-se ao crime continuado ou ao crime permanente se sua vigência é anterior à cessação da continuidade ou permanência.',
    textoIntegral:
      'A lei penal mais grave aplica-se ao crime continuado ou ao crime permanente, se a sua vigência é anterior à cessação da continuidade ou da permanência.',
    aplicacaoPraticaPolicial:
      'Exemplo clássico: extorsão mediante sequestro (crime permanente) iniciada antes de lei que aumentou a pena e encerrada depois → aplica-se a lei MAIS GRAVE sem violar a irretroatividade.',
    pegadinhaBanca:
      'Afirmar que se aplica sempre a lei vigente no início do sequestro mesmo que a vítima só seja libertada após lei mais severa.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC', 'IBFC'],
    artigosCorrelacionados: ['Arts. 2º e 71 do Código Penal'],
  },
  {
    id: 'stj-sumula-501-combinacao-leis',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 501 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'É cabível a aplicação retroativa da Lei 11.343/06, desde que o resultado da incidência das suas disposições, na íntegra, seja mais favorável — vedada a combinação de leis.',
    textoIntegral:
      'É cabível a aplicação retroativa da Lei n. 11.343/2006, desde que o resultado da incidência das suas disposições, na íntegra, seja mais favorável ao réu do que o advindo da aplicação da Lei n. 6.368/1976, sendo vedada a combinação de leis.',
    aplicacaoPraticaPolicial:
      'Consagra a Teoria da Ponderação Unitária: o juiz não pode atuar como legislador positivo criando uma "lex tertia" misturando o melhor de duas leis.',
    pegadinhaBanca:
      'Afirmar que o juiz pode combinar a pena-base da lei antiga com o redutor do tráfico privilegiado da lei nova.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
    artigosCorrelacionados: ['Art. 2º CP', 'Art. 33, § 4º Lei nº 11.343/2006'],
  },
  {
    id: 'stj-sumula-528-trafico-correios',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 528 STJ (CANCELADA em 2022)',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Cancelada: na droga remetida do exterior pelos Correios, com destinatário conhecido, julga o juiz federal do local de DESTINO, e não o do local da apreensão.',
    textoIntegral:
      'Texto cancelado: "Compete ao juiz federal do local da apreensão da droga remetida do exterior pela via postal processar e julgar o crime de tráfico internacional." A Terceira Seção do STJ cancelou o enunciado em 23/2/2022, depois de decidir no CC 177.882 que, conhecido o endereço de destino, a competência é do juízo do local de destino da droga.',
    aplicacaoPraticaPolicial:
      'Se droga vinda da Europa é interceptada pela Receita ou pela PF no centro postal de Curitiba, com destinatário em Imperatriz, a competência é da Justiça Federal do local de DESTINO (Imperatriz), onde a investigação consegue chegar ao destinatário.',
    pegadinhaBanca:
      'Cobrar o texto antigo da Súmula 528, como se a competência ainda fosse do local da apreensão. Material anterior a 2022 costuma trazer a regra cancelada.',
    bancasCobradoras: ['CEBRASPE', 'FGV'],
    artigosCorrelacionados: ['Art. 70 CPP', 'Art. 109, V CF', 'Lei nº 11.343/2006'],
  },
  {
    id: 'stj-sumula-122-conexao-federal',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 122 STJ',
    ramoDireito: 'Processo Penal',
    enunciadoResumido: 'Compete à Justiça Federal o processo e julgamento unificado dos crimes conexos de competência federal e estadual.',
    textoIntegral:
      'Compete à Justiça Federal o processo e julgamento unificado dos crimes conexos de competência federal e estadual, não se aplicando a regra do art. 78, II, "a", do Código de Processo Penal.',
    aplicacaoPraticaPolicial:
      'Havendo conexão entre crime federal (ex.: contrabando) e crime estadual comum (ex.: porte ilegal de arma), a Justiça Federal atrai o julgamento conjunto de ambos.',
    pegadinhaBanca:
      'Dizer que prevalece a Justiça do crime de pena mais grave entre Justiça Federal e Justiça Estadual comum (prevalece sempre a Federal pela Súmula 122 STJ!).',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'FCC'],
    artigosCorrelacionados: ['Arts. 76–79 CPP', 'Art. 109 CF'],
  },
  {
    id: 'stj-sumula-588-maria-penha-prd',
    tribunal: 'STJ',
    tipo: 'SÚMULA',
    identificador: 'Súmula 588 STJ',
    ramoDireito: 'Penal',
    enunciadoResumido: 'A prática de crime ou contravenção penal contra a mulher com violência ou grave ameaça no ambiente doméstico impossibilita a substituição da pena privativa de liberdade por restritiva de direitos.',
    textoIntegral:
      'A prática de crime ou contravenção penal contra a mulher com violência ou grave ameaça no ambiente doméstico impossibilita a substituição da pena privativa de liberdade por restritiva de direitos.',
    aplicacaoPraticaPolicial:
      'Integra o bloco de rigor protetivo da Lei Maria da Penha (junto com Súmula 536, 542 e 589 STJ), reforçado pela Lei nº 14.994/2024.',
    pegadinhaBanca:
      'Afirmar que na contravenção de vias de fato contra mulher no âmbito doméstico cabe substituição por pena restritiva de direitos por ser infração de menor potencial ofensivo.',
    bancasCobradoras: ['CEBRASPE', 'FGV', 'IBFC', 'IDECAN'],
    artigosCorrelacionados: ['Art. 44, I CP', 'Lei nº 11.340/2006'],
  },
];

const IDS_JURISPRUDENCIA_BASE = new Set(JURISPRUDENCIA_BASE.map((t) => t.id));
export const JURISPRUDENCIA_DATA: TeseJurisprudencial[] = [
  ...JURISPRUDENCIA_BASE,
  ...JURISPRUDENCIA_EXPANSAO.filter((t) => !IDS_JURISPRUDENCIA_BASE.has(t.id)),
];


