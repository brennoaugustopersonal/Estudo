import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — DIREITO PENAL (7 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_PENAL: Record<string, ConteudoAprofundadoTopico> = {
  'crimes-contra-vida-feminicidio-2024': {
    secoesDoutrina: [
      {
        titulo: '1. Homicídio Privilegiado, Qualificado e Feminicídio Autônomo (Lei nº 14.994/2024)',
        conteudo:
          'REFORMA HISTÓRICA DA LEI Nº 14.994/2024 (Pacote Antifeminicídio): O feminicídio deixou de ser mera qualificadora do homicídio (antigo Art. 121, § 2º, VI) e tornou-se CRIME AUTÔNOMO no novo Art. 121-A do Código Penal ("Matar mulher por razões da condição do sexo feminino"), com pena elevadíssima de RECLUSÃO DE 20 A 40 ANOS! Consideram-se razões da condição do sexo feminino quando o crime envolve violência doméstica e familiar OU menosprezo/discriminação à condição de mulher.',
        pontosChave: [
          'Pacote Antifeminicídio (2024): progressão de regime mais rigorosa no feminicídio (55% em 2024 e 75% desde a Lei 15.358/2026, se primário, vedado livramento condicional!) e transferência para presídio de outro Estado, inclusive da União, de quem ameaçar a vítima ou os familiares (art. 86, § 4º, da LEP).',
          'Homicídio Privilegiado-Qualificado (híbrido): É POSSÍVEL coexistirem desde que a qualificadora seja de natureza OBJETIVA (ex: motivo de relevante valor moral + meio cruel/asfixia) — continua sendo crime NÃO HEDIONDO (STJ).',
          'O feminicídio é crime hediondo, e o condenado não tem direito a visita íntima.',
          'A Lei nº 14.994/2024 também agravou a lesão corporal, a ameaça e os crimes contra a honra praticados por razões da condição do sexo feminino.',
          'Efeitos da condenação (CP, art. 92, § 2º): perda do cargo e do poder familiar e proibição de nomeação até o fim da pena.',
        ],
      },
      {
        titulo: '2. Induzimento ao Suicídio (Art. 122), Infanticídio (Art. 123) e Aborto (Arts. 124–128)',
        conteudo:
          'Art. 122 CP (alterado pela Lei 13.968/19 e 14.811/24): Induzir, instigar ou prestar auxílio material a suicídio ou AUTOMUTILAÇÃO já é crime formal consumado mesmo sem morte ou lesão grave (reclusão 6 meses a 2 anos), com pena duplicada se o motivo é egoístico, torpe ou fútil ou se a vítima é menor, e aumentada até o dobro se a conduta ocorre pela internet. Se a vítima tem menos de 14 anos ou não pode resistir e sofre lesão gravíssima ou morre, o agente responde por lesão gravíssima ou por homicídio. No aborto, são hipóteses legais (excludentes de ilicitude do Art. 128): aborto necessário (risco à vida da gestante), aborto humanitário/sentimental (gravidez resultante de estupro). Fora do Código, o STF afastou o crime na antecipação do parto de feto anencéfalo (ADPF 54).',
        pontosChave: [
          'Infanticídio (Art. 123 CP): Matar o próprio filho, sob a influência do estado puerperal, durante o parto ou logo após — crime próprio da mãe (comunicável a eventual coautor/partícipe segundo doutrina majoritária, Art. 30 CP).',
          'Homicídio culposo na direção de veículo automotor: responde pelo Art. 302 do CTB (lex specialis), não pelo Art. 121 § 3º do CP.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso de Prova 2025/2026 — Lei 14.994/2024 (Feminicídio Autônomo)',
      cenario:
        'Agressor mata sua ex-companheira por ciúmes após o término do relacionamento e a denúncia o enquadra no crime do Art. 121-A do Código Penal, aplicando pena base entre 20 e 40 anos.',
      analisePassoAPasso: [
        '1º — Pela Lei nº 14.994/2024, o feminicídio passou para o Art. 121-A do CP como tipo penal autônomo (20 a 40 anos de reclusão).',
        '2º — Continua sendo crime doloso contra a vida de competência do Tribunal do Júri e crime hediondo, com progressão em 75% para o primário (Lei 15.358/2026) e perda automática de cargo/função/mandato eletivo e poder familiar.',
      ],
      conclusaoBanca: 'Enquadramento correto no Art. 121-A do CP; atenção máxima a questões desatualizadas que ainda citam 12 a 30 anos.',
    },
    jurisprudenciaVinculada: [
      'Lei nº 14.994/2024 (Art. 121-A CP): Elevou o feminicídio a tipo autônomo com pena de 20 a 40 anos e vedou livramento condicional.',
      'STF ADPF 54: atipicidade da antecipação terapêutica do parto de feto anencéfalo.',
    ],
    mnemonicos: [
      {
        sigla: 'FEMINICÍDIO 2024 = Art. 121-A · 20 a 40 anos · Autônomo',
        significado: 'Principal atualização legislativa penal para provas policiais',
        aplicacao: 'Qualquer alternativa dizendo que o feminicídio continua sendo apenas qualificadora do Art. 121 com pena de 12-30 anos está desatualizada.',
      },
    ],
    dicasProva: [
      'Qualificadora subjetiva (motivo torpe/fútil) NÃO se comunica em concurso de pessoas e NÃO coexiste com privilégio (relevante valor social/moral). Qualificadora objetiva (meio/modo de execução) PODE coexistir com o privilégio.',
      'Matar agente de segurança pública no exercício da função ou em decorrência dela (ou seu cônjuge/parente até 3º grau em razão dessa condição) é homicídio funcional qualificado (Art. 121, § 2º, VII CP).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Com a Lei nº 14.994/2024, o feminicídio é crime autônomo (Art. 121-A CP), punido com reclusão de 20 a 40 anos.',
        pegadinha: 'Afirmar que o feminicídio é qualificadora do Art. 121 § 2º com pena de 12 a 30 anos (texto revogado!).',
      },
      {
        certo: 'O homicídio privilegiado-qualificado (com qualificadora objetiva) não possui natureza hedionda segundo a jurisprudência do STJ.',
        pegadinha: 'Dizer que qualquer homicídio com qualificadora objetiva somada a privilégio continua sendo hediondo.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Após a entrada em vigor da Lei nº 14.994/2024, o crime de feminicídio no Código Penal brasileiro passou a:',
        opcoes: [
          'Constituir tipo penal autônomo no Art. 121-A com pena de reclusão de 20 a 40 anos.',
          'Permanecer como mera causa de aumento de 1/3 no homicídio simples.',
          'Ser julgado por juiz singular da Vara de Violência Doméstica, fora do Júri.',
        ],
        corretaIndex: 0,
        explicacao: 'O Art. 121-A criou o tipo autônomo de feminicídio com reclusão de 20 a 40 anos, mantendo a competência constitucional do Tribunal do Júri.',
      },
      {
        pergunta: 'Um crime de homicídio praticado por motivo de relevante valor moral (privilegiado) mediante emprego de veneno (qualificadora objetiva):',
        opcoes: [
          'Admite a coexistência de privilégio e qualificadora e não é considerado hediondo.',
          'É juridicamente impossível pela incompatibilidade entre privilégio e qualificadora.',
          'Permanece classificado como hediondo pela gravidade do meio.',
        ],
        corretaIndex: 0,
        explicacao: 'Qualificadoras objetivas (veneno, asfixia, emboscada) coexistem com privilégios subjetivos e afastam a hediondez.',
      },
    ],
  },

  'crimes-contra-patrimonio': {
    secoesDoutrina: [
      {
        titulo: '1. Furto (Art. 155), Roubo (Art. 157), Extorsão (Art. 158) e Teoria da Amotio',
        conteudo:
          'Furto = subtrair coisa alheia móvel SEM violência ou grave ameaça à pessoa (violência contra a COISA, como quebrar vidro de carro, continua sendo furto qualificado por rompimento de obstáculo!). Roubo = subtrair MEDIANTE violência, grave ameaça ou redução da capacidade de resistência (ex: boa-noite Cinderela). Tanto no furto quanto no roubo, o STF e o STJ adotam a TEORIA DA AMOTIO / APPREHENSIO (Súmula 582 STJ): consuma-se no instante em que o agente inverte a posse do bem, AINDA QUE por breve espaço de tempo e mesmo sem posse mansa e pacífica!',
        pontosChave: [
          'Roubo Próprio (Art. 157, caput): violência/grave ameaça ANTES ou DURANTE a subtração. Roubo Impróprio (Art. 157, § 1º): agente subtrai sem violência e, LOGO DEPOIS, emprega violência/grave ameaça para assegurar a impunidade ou a detenção da coisa.',
          'Aumento de pena no Roubo pós-Pacote Anticrime: emprego de arma BRANCA = +1/3 até 1/2 (Art. 157, § 2º, VII); emprego de arma de fogo de USO PERMITIDO = +2/3 (§ 2º-A, I); emprego de arma de fogo de USO RESTRITO OU PROIBIDO = pena em DOBRO (§ 2º-B)!',
          'Furto mediante fraude (Art. 155 § 4º II) vs Estelionato (Art. 171): No furto com fraude, a fraude distrai a vítima para o agente SUBTRAIR sem ela perceber; no estelionato, a fraude engana a vítima para ELA MESMA ENTREGAR voluntariamente o bem.',
          'Súmula 442 do STJ: não se aplica ao furto qualificado pelo concurso de agentes a majorante do roubo.',
          'Súmula 443 do STJ: o aumento na terceira fase do roubo exige fundamentação concreta; não basta contar as majorantes.',
        ],
      },
      {
        titulo: 'Tabela de penas depois da Lei nº 15.397/2026',
        conteudo:
          'A Lei nº 15.397, de 30/4/2026, refez as penas dos crimes patrimoniais, e questão antiga pode trazer número velho. Furto simples: 1 a 6 anos (era 1 a 4). Repouso noturno: aumento de metade (era 1/3). Furto qualificado do § 4º: 2 a 8 anos. Furto com pena de 4 a 10 anos: fraude eletrônica (§ 4º-B), explosivo (§ 4º-A), veículo levado a outro Estado ou ao exterior (§ 5º), animal de produção ou doméstico, celular, computador ou tablet (§ 6º), arma de fogo ou explosivos (§ 7º). Roubo simples: 6 a 10 anos (era 4 a 10). Latrocínio: 24 a 30 anos (era 20 a 30). Receptação simples: 2 a 6 anos (era 1 a 4); a qualificada continua 3 a 8.',
        pontosChave: [
          'O roubo de celular ou de arma de fogo passou a ter causa de aumento de 1/3 até metade (art. 157, § 2º, IX e X).',
          'Com pena máxima de 6 anos, o furto simples deixou de admitir fiança pelo delegado (art. 322 do CPP: até 4 anos) e segue fora do JECRIM.',
          'São normas mais graves: não alcançam fatos anteriores (art. 5º, XL, da CF).',
        ],
      },
      {
        titulo: '2. Extorsão (Art. 158), Estelionato Digital, Receptação e Latrocínio',
        conteudo:
          'Extorsão (Art. 158) difere do Roubo pela exigência de COLABORAÇÃO DA VÍTIMA (fazer, tolerar ou deixar de fazer algo, ex: digitar senha no caixa eletrônico ou transferir via PIX sob coação). Pela Súmula 96 STJ, a extorsão consuma-se independentemente da obtenção da vantagem indevida (crime formal!). Latrocínio (Art. 157, § 3º, II): e se a morte se consuma, mas a subtração não? Pela Súmula 610 STF, há latrocínio CONSUMADO quando o homicídio se consuma, AINDA QUE o agente não realize a subtração dos bens da vítima!',
        pontosChave: [
          'Súmula 567 STJ: Sistema de vigilância eletrônica (câmeras/segurança de mercado) NÃO torna o crime de furto impossível.',
          'Estelionato: a Lei nº 15.397/2026 revogou o § 5º do art. 171, e a ação voltou a ser PÚBLICA INCONDICIONADA. A representação só continua exigida, como regra, para fatos anteriores (norma mais favorável ao réu).',
          'Fraude eletrônica: estelionato do art. 171, § 2º-A = 4 a 8 anos; furto do art. 155, § 4º-B = 4 a 10 anos (Lei 15.397/2026). Nos dois o delegado não pode arbitrar fiança, porque a pena máxima passa de 4 anos.',
          'Conta laranja: quem cede conta bancária para circular dinheiro de crime responde por estelionato (art. 171, § 2º, VII, incluído em 2026).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais Súmulas 582, 567 e 96 STJ / Súmula 610 STF',
      cenario:
        'Ladrão dispara contra vítima em assalto, mata-a na hora, mas foge sem levar a carteira por causa de sirene policial próxima.',
      analisePassoAPasso: [
        '1º — Pela Súmula 610 do STF, o latrocínio é julgado pelo juiz singular (não vai ao Júri — Súmula 603 STF) e se CONSUMA com a morte da vítima, ainda que a subtração patrimonial tenha permanecido tentada.',
        '2º — Caso houvesse apenas tentativa de morte com subtração consumada = tentativa de latrocínio!',
      ],
      conclusaoBanca: 'Responde por latrocínio CONSUMADO perante juiz singular (Súmulas 603 e 610 STF).',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 582: Consuma-se o roubo (e o furto) com a inversão da posse do bem, prescindível a posse mansa e pacífica (Teoria da Amotio).',
      'STF Súmula 610 e 603: Latrocínio consuma-se com a morte mesmo sem subtração, e é da competência do juiz singular (crime contra o patrimônio).',
      'STJ Súmula 567 e Súmula 96: Monitoramento por câmeras não configura crime impossível; extorsão é crime formal.',
    ],
    mnemonicos: [
      {
        sigla: 'ROUBO ARMADO: Branca (+1/3 a 1/2) · Permitida (+2/3) · Restrita (DOBRO)',
        significado: 'Majorantes do Roubo no Art. 157 do CP pós-Lei 13.654/18 e 13.964/19',
        aplicacao: 'Simulacro (arma de brinquedo) NÃO majora o roubo (caracteriza apenas grave ameaça do roubo simples)!',
      },
      {
        sigla: 'SÚMULA 610 STF: MATOU + NÃO SUBTRAIU = LATROCÍNIO CONSUMADO',
        significado: 'Resultado morte dita a consumação do latrocínio',
        aplicacao: 'Subtraído o bem mas vítima sobreviveu à tentativa de homicídio = latrocínio TENTADO.',
      },
    ],
    dicasProva: [
      'Se o autor arromba a vitrine de uma loja fechada à noite para furtar celulares, é furto qualificado pelo rompimento de obstáculo (NÃO é roubo, pois não há violência contra pessoa!).',
      'Não cabe o princípio da insignificância no crime de roubo (ou furto qualificado como regra, salvo excepcionalidades raríssimas) nem na violência doméstica contra mulher (Súmula 589 STJ).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O emprego de simulacro de arma de fogo (arma de brinquedo) configura grave ameaça para o roubo simples, mas não aplica a causa de aumento de emprego de arma de fogo.',
        pegadinha: 'Aplicar o aumento de 2/3 ao roubo praticado com simulacro plástico ou arma comprovadamente inapta a efetuar disparos.',
      },
      {
        certo: 'O latrocínio é crime contra o patrimônio julgado pelo juiz criminal comum de 1º grau (Súmula 603 STF).',
        pegadinha: 'Enviar o autor de latrocínio ao Tribunal do Júri sob o argumento de que houve resultado morte.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Assaltante aponta revólver real para vítima, exige seu celular, mas é capturado na esquina seguinte após 20 segundos de perseguição com o celular no bolso. O crime é:',
        opcoes: [
          'Roubo majorado consumado (Teoria da Amotio — Súmula 582 STJ).',
          'Roubo tentado, pois não houve posse mansa e pacífica do bem.',
          'Furto qualificado pelo concurso eventual.',
        ],
        corretaIndex: 0,
        explicacao: 'Basta a inversão da posse por curto instante (amotio) para consumar furto ou roubo, dispensada posse mansa e pacífica.',
      },
      {
        pergunta: 'Qual a ação penal do estelionato praticado em agosto de 2026 contra vítima adulta de 35 anos?',
        opcoes: [
          'Ação penal pública condicionada à representação da vítima.',
          'Ação penal pública incondicionada.',
          'Ação penal privada exclusiva mediante queixa-crime.',
        ],
        corretaIndex: 1,
        explicacao: 'A Lei nº 15.397/2026 revogou o § 5º do art. 171, que exigia representação como regra. Depois dela, a ação é pública incondicionada.',
      },
    ],
  },

  'excludentes-ilicitude-concurso-pessoas': {
    secoesDoutrina: [
      {
        titulo: '1. Excludentes de Ilicitude e Excessos Puníveis (Arts. 23 a 25 CP)',
        conteudo:
          'O Art. 23 traz as quatro causas de exclusão da ilicitude (antijuridicidade): Estado de Necessidade (Art. 24), Legítima Defesa (Art. 25), Estrito Cumprimento de Dever Legal e Exercício Regular de Direito. Diferença vital entre Estado de Necessidade e Legítima Defesa: no Estado de Necessidade há CONFLITO DE BENS JURÍDICOS lícitos diante de perigo atual (não provocado voluntariamente pelo agente), podendo atingir bem de terceiro inocente; na Legítima Defesa há REAÇÃO contra INJUSTA AGRESSÃO humana atual ou iminente (nunca futura nem passada!), dirigida ao agressor.',
        pontosChave: [
          'Legítima Defesa (Parágrafo único Art. 25 — Pacote Anticrime): inclui expressamente o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes (é meramente declaratório dos requisitos gerais de moderação e necessidade!).',
          'Ofendículos (cacos de vidro no muro, cerca elétrica sinalizada): enquanto apenas instalados, são exercício regular de direito; no momento em que atuam contra invasor, configuram legítima defesa preordenada.',
          'Excesso Punível (Art. 23, parágrafo único): O agente responde pelo excesso DOLOSO ou CULPOSO (nunca por responsabilidade objetiva!). Se houver excesso exculpante por medo/surpresa invencível, pode excluir a culpabilidade.',
        ],
      },
      {
        titulo: '2. Concurso de Pessoas (Arts. 29 a 31 CP) — Teoria Monista Mitigada',
        conteudo:
          'O Código Penal adota a TEORIA MONISTA (ou Unitária) mitigada: quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, na medida de sua culpabilidade (Art. 29). Requisitos (PLIR): Pluralidade de agentes/condutas + Relevância causal + Liame subjetivo (vínculo psicológico consciente de aderir à conduta alheia, não exige ajuste prévio) + Identidade de infração penal.',
        pontosChave: [
          'Participação de menor importância (§ 1º Art. 29): diminui a pena de 1/6 a 1/3.',
          'Cooperação dolosamente distinta / Desvio subjetivo de condutas (§ 2º Art. 29): se um comparsa quis participar de crime MENOS grave (ex: combinou só um furto e o parceiro matou o vigia sem seu conhecimento), aplica-se a pena do crime menos grave — aumentada até metade caso o resultado mais grave fosse PREVISÍVEL.',
          'Art. 30 CP: NÃO se comunicam as circunstâncias/condições de caráter PESSOAL (subjetivas, ex: reincidência, motivo fútil), SALVO quando elementares do crime (ex: ser funcionário público no peculato!).',
          'Exceções pluralísticas (cada um responde por um crime): gestante (art. 124) e terceiro que faz o aborto (art. 126); corrupção passiva (art. 317) e ativa (art. 333); descaminho ou contrabando (arts. 334 e 334-A) e facilitação (art. 318).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Penais — Particular no Peculato (Art. 30) & Cooperação Dolosamente Distinta',
      cenario:
        'Particular combina com amigo servidor público subtrair computadores da repartição pública (peculato-furto, Art. 312 § 1º); paralelamente, outro comparsa fica apenas de vigia esperando furto simples sem armas, mas o executor saca arma escondida e mata o guarda.',
      analisePassoAPasso: [
        '1º — Particular + Servidor no Peculato: a condição "funcionário público" é ELEMENTAR do Art. 312, logo COMUNICA-SE ao particular que tinha ciência dela (ambos respondem por peculato!).',
        '2º — Desvio subjetivo: o vigia que quis apenas furto responde por furto (e não latrocínio), podendo ter a pena aumentada até metade se o latrocínio fosse previsível.',
      ],
      conclusaoBanca: 'Elementares comunicam-se se conhecidas pelo comparsa; desvios imprevisíveis não se transferem objetivamente.',
    },
    jurisprudenciaVinculada: [
      'CP Arts. 29 § 2º e 30: Rejeitam responsabilidade penal objetiva no concurso de agentes e diferenciam elementares comunicáveis de circunstâncias pessoais.',
      'STF / Doutrina Majoritária: Em casos de "aberratio ictus" na legítima defesa (atirou no agressor e acertou terceiro inocente por erro na execução), mantém-se a legítima defesa putativa/real contra o resultado, respondendo apenas no cível.',
    ],
    mnemonicos: [
      {
        sigla: 'P-L-I-R (Concurso de Pessoas)',
        significado: 'Pluralidade · Liame subjetivo · Identidade de infração · Relevância causal',
        aplicacao: 'Sem liame subjetivo não há coautoria, mas sim autoria colateral (ex: dois atiradores independentes).',
      },
      {
        sigla: 'ELEMENTAR COMUNICA · CIRCUNSTÂNCIA PESSOAL NÃO (Art. 30)',
        significado: 'Exceção expressa à incomunicabilidade das condições pessoais',
        aplicacao: 'Particular responde por peculato com o funcionário público; primário não herda agravante de reincidência do comparsa.',
      },
    ],
    dicasProva: [
      'Não existe legítima defesa contra legítima defesa real (ex: A agride injustamente B → B reage em legítima defesa → A NÃO pode invocar legítima defesa contra a reação lícita de B!). Mas é possível legítima defesa REAL contra legítima defesa PUTATIVA.',
      'Na legítima defesa de agressão de animal: se o animal atacou sozinho = Estado de Necessidade; se foi usado como arma pelo dono = Legítima Defesa contra o dono.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A condição de funcionário público, por ser elementar do peculato, comunica-se ao particular que concorre ciente dessa qualidade.',
        pegadinha: 'Afirmar que o particular que auxilia servidor no peculato responde obrigatoriamente por furto simples em razão do Art. 30 do CP.',
      },
      {
        certo: 'Não há concurso de pessoas na chamada autoria colateral por ausência de vínculo subjetivo entre os agentes.',
        pegadinha: 'Reconhecer coautoria quando dois agentes atiram na mesma vítima simultaneamente sem um saber da intenção do outro.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Um particular auxilia dolosamente um servidor público (ciente do cargo deste) a desviar verba da delegacia. Pelo Art. 30 do CP, o particular responde por:',
        opcoes: [
          'Peculato (Art. 312 CP), pois a qualidade de funcionário público é elementar do tipo e se comunica.',
          'Apropriação indébita comum, pois não possui vínculo estatutário.',
          'Conduta atípica pela regra da incomunicabilidade absoluta.',
        ],
        corretaIndex: 0,
        explicacao: 'As condições pessoais não se comunicam, salvo quando ELEMENTARES do crime (caso do funcionário público no peculato).',
      },
      {
        pergunta: 'Para que exista concurso de pessoas (coautoria ou participação), o liame subjetivo exige:',
        opcoes: [
          'Adesão consciente de uma conduta à outra, ainda que sem acordo prévio anterior.',
          'Contrato ou ajuste prévio formal antes do início da execução.',
          'Apenas a coincidência simultânea de duas condutas direcionadas ao mesmo resultado.',
        ],
        corretaIndex: 0,
        explicacao: 'Basta a ciência e adesão voluntária à ação alheia (dispensa acordo prévio), diferenciando concurso de autoria colateral.',
      },
    ],
  },

  'penal-aplicacao-lei-tempo-espaco': {
    secoesDoutrina: [
      {
        titulo: '1. Princípio da Legalidade, Lei Penal no Tempo (LUTA) e Crimes Permanentes',
        conteudo:
          'Anterioridade e Reserva Legal (Art. 1º CP e Art. 5º XXXIX CF): não há crime sem lei anterior em sentido estrito (MEDIDA PROVISÓRIA NÃO pode criar crimes ou agravar penas — Art. 62 § 1º I "b" CF). Para o TEMPO DO CRIME, o Código Penal adota a TEORIA DA ATIVIDADE (Art. 4º CP): considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado. Para o LUGAR DO CRIME, adota-se a TEORIA DA UBIQUIDADE (Art. 6º CP): tanto o local da ação quanto onde ocorreu ou deveria ocorrer o resultado.',
        pontosChave: [
          'Mnemônico LUTA: Lugar = Ubiquidade; Tempo = Atividade.',
          'Súmula 711 STF: A lei penal mais grave aplica-se ao crime CONTINUADO ou ao crime PERMANENTE (ex: extorsão mediante sequestro, tráfico em depósito), se a sua vigência é anterior à cessação da continuidade ou da permanência!',
          'Leis excepcionais e temporárias (Art. 3º CP): possuem ULTRATIVIDADE (aplicam-se aos fatos praticados durante sua vigência mesmo depois de revogado ou encerrado o período!).',
          'Exemplo: quem atira aos 17 anos responde pelo ECA, mesmo que a vítima morra depois que o autor fez 18. Vale o momento da ação (art. 4º).',
        ],
      },
      {
        titulo: '2. Territorialidade Temperada, Extraterritorialidade (Art. 7º CP) e Contagem de Prazo',
        conteudo:
          'Territorialidade temperada (Art. 5º CP): aplica-se a lei brasileira aos crimes cometidos no território nacional (incluindo embarcações e aeronaves brasileiras de natureza pública ou a serviço do governo onde quer que se encontrem, e mercantes/privadas em alto-mar ou espaço aéreo livre). Extraterritorialidade INCONDICIONADA (Art. 7º, I): crimes contra a vida/liberdade do Presidente; patrimônio/fé pública da União/Estados/Municípios/autarquias/estatais; administração pública por quem está a seu serviço; e genocídio por brasileiro ou domiciliado no Brasil (pune-se no Brasil mesmo absolvido ou condenado no estrangeiro — aplica-se Art. 8º descontando eventual pena já cumprida fora!).',
        pontosChave: [
          'Prazo Penal (Art. 10 CP): INCLUI o dia do começo e EXCLUI o dia do vencimento (meses e anos contam pelo calendário comum — fração de dia é desprezada). Diferente do prazo PROCESSUAL PENAL (Art. 798 § 1º CPP), que EXCLUI o dia do começo e inclui o do vencimento!',
          'Vacatio legis de lei mais benéfica: STF/STJ entendem que a lei penal benéfica em período de vacatio legis não gera efeitos imediatos antes da entrada em vigor (regra predominante em provas objetivas).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — Súmula 711 STF & Crime a Bordo de Navio/Embaixada',
      cenario:
        'Sequestrador mantém vítima em cativeiro desde 2023; em 2025 entra em vigor lei aumentando a pena do crime para 20 anos antes do resgate policial.',
      analisePassoAPasso: [
        '1º — Sequestro/cárcere privado é crime PERMANENTE (consumação se protrai no tempo enquanto a vítima estiver privada de liberdade).',
        '2º — Pela Súmula 711 STF, aplica-se a lei nova MAIS GRAVE, pois entrou em vigor antes de cessar a permanência (não configura retroatividade maléfica!).',
      ],
      conclusaoBanca: 'Aplica-se integralmente a lei nova mais gravosa conforme a Súmula 711 do STF.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 711: Lei penal mais grave aplica-se ao crime continuado ou permanente se vigente antes de cessar a continuidade/permanência.',
      'STF Súmula 611: Transitada em julgado a sentença condenatória, compete ao juízo das execuções a aplicação de lei mais benigna.',
    ],
    mnemonicos: [
      {
        sigla: 'L-U-T-A (Lugar = Ubiquidade · Tempo = Atividade)',
        significado: 'Arts. 4º e 6º do Código Penal',
        aplicacao: 'No conflito de leis no tempo olha-se o dia da ação (Atividade); nos crimes à distância Brasil-Exterior olha-se ambos (Ubiquidade).',
      },
      {
        sigla: 'PRAZO PENAL = INCLUI 1º DIA · PRAZO PROCESSUAL = EXCLUI 1º DIA',
        significado: 'Art. 10 do CP vs Art. 798 do CPP',
        aplicacao: 'Ex: prisão em flagrante contada em dias de pena (penal) inclui o dia da captura; recurso (processual) exclui o dia da intimação.',
      },
    ],
    dicasProva: [
      'Embaixadas estrangeiras no Brasil NÃO são extensão do território estrangeiro! Crime cometido dentro de embaixada estrangeira em Brasília é crime cometido no território brasileiro (salvo eventual imunidade diplomática do agente).',
      'Combinação de leis penais ("Lex Tertia"): A Súmula 501 do STJ PROÍBE combinar partes favoráveis de duas leis penais distintas (aplica-se integralmente a que, no todo, for mais benéfica).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'É vedada a combinação de leis penais sucessivas para criar uma terceira lei híbrida (Súmula 501 STJ).',
        pegadinha: 'Autorizar o juiz a aplicar a pena-base da lei antiga combinada com a causa de diminuição da lei nova.',
      },
      {
        certo: 'Em caso de crime permanente ou continuado, aplica-se a nova lei penal mais severa vigente antes da cessação da permanência (Súmula 711 STF).',
        pegadinha: 'Dizer que a Súmula 711 STF viola a irretroatividade da lei penal mais gravosa.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Adolescente de 17 anos e 11 meses atira na vítima hoje, que falece no hospital 15 dias depois (quando o atirador já completou 18 anos). Ele responde pelo:',
        opcoes: [
          'ECA (ato infracional), pois o Art. 4º do CP adota a Teoria da Atividade (momento da ação).',
          'Código Penal como adulto imputável, pois a morte ocorreu após os 18 anos.',
          'Regime misto entre ECA e Código Penal pela Teoria da Ubiquidade.',
        ],
        corretaIndex: 0,
        explicacao: 'Teoria da Atividade (Art. 4º CP): o tempo do crime é o momento da ação (disparo), quando tinha 17 anos.',
      },
      {
        pergunta: 'Para a contagem dos prazos de direito material penal (como duração da pena ou decadência do Art. 38 CPP com reflexo material), segundo o Art. 10 do CP:',
        opcoes: [
          'Inclui-se o dia do começo no cômputo do prazo.',
          'Exclui-se o dia do começo e inclui-se o do vencimento, prorrogando para dia útil.',
          'Desprezam-se apenas os sábados e domingos.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 10 do CP: o dia do começo inclui-se no cômputo do prazo penal (que é improrrogável).',
      },
    ],
  },

  'penal-teoria-crime-erro': {
    secoesDoutrina: [
      {
        titulo: '1. Iter Criminis, Tentativa, Desistência Voluntária, Arrependimento e Crime Impossível',
        conteudo:
          'Fases do Iter Criminis: Cogitação (impunível), Preparação (regra impunível, salvo crimes autônomos como associação criminosa ou posse de arma), Execução e Consumação. Tentativa (Art. 14, II): iniciada a execução, não se consuma por circunstâncias ALHEIAS à vontade do agente (reduz pena de 1/3 a 2/3). Na Desistência Voluntária ("Posso prosseguir, mas não quero") e no Arrependimento Eficaz ("Já executei, mas impeço voluntariamente o resultado"), o agente responde APENAS pelos atos já praticados (Ponte de Ouro — Art. 15 CP).',
        pontosChave: [
          'Arrependimento Posterior (Art. 16 CP): Crime SEM violência ou grave ameaça, dano reparado ou coisa restituída até o RECEBIMENTO da denúncia/queixa → NÃO exclui o crime, mas reduz a pena de 1/3 a 2/3!',
          'Crime Impossível (Art. 17 CP): ineficácia ABSOLUTA do meio ou impropriedade ABSOLUTA do objeto (ex: arma quebrada sem percussor ou atirar em cadáver já morto). Se a ineficácia for RELATIVA (ex: câmera no mercado, revólver que falha na primeira tentativa), há crime TENTADO!',
          'Desistência voluntária e arrependimento eficaz exigem voluntariedade, e não espontaneidade: vale a desistência a conselho de outra pessoa.',
        ],
      },
      {
        titulo: '2. Erro de Tipo (Art. 20) vs Erro de Proibição (Art. 21) e Descriminantes Putativas',
        conteudo:
          'ERRO DE TIPO (Art. 20 CP): O agente NÃO SABE O QUE FAZ (falsa percepção da realidade fática — ex: pega mochila idêntica de colega achando que é a sua). SEMPRE exclui o DOLO! Se for inevitável (escusável), exclui dolo e culpa (atipicidade); se for evitável (inescusável), permite punição por crime CULPOSO se previsto em lei. ERRO DE PROIBIÇÃO (Art. 21 CP): O agente sabe o que faz, mas acha que É PERMITIDO / LÍCITO. Se inevitável, ISENTA DE PENA (exclui a culpabilidade por falta de potencial consciência da ilicitude); se evitável, reduz a pena de 1/6 a 1/3.',
        pontosChave: [
          'Erro sobre a pessoa ("error in persona" — Art. 20 § 3º): considera as qualidades da vítima VIRTUAL (a quem queria atingir), e não da vítima real acertada.',
          'Aberratio Ictus (erro na execução — Art. 73 CP): por erro de pontaria, acerta pessoa diversa — aplicam-se também as qualidades da vítima pretendida! Se atingir ambas = concurso formal de crimes.',
          'O erro acidental não exclui dolo nem culpa. No dolo geral (aberratio causae), o engano sobre a causa não muda o resultado pretendido.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Penais — Ponte de Ouro vs Arrependimento Posterior & Erro de Tipo',
      cenario:
        'Durante discussão sem testemunhas, autor atira uma vez na perna da vítima, vê que pode disparar novamente para matar, mas desiste e leva a vítima imediatamente ao hospital, salvando-lhe a vida.',
      analisePassoAPasso: [
        '1º — O agente podia continuar os disparos, mas voluntariamente interrompeu a execução e impediu o resultado morte.',
        '2º — Art. 15 do CP (Ponte de Ouro): afasta a tentativa de homicídio, respondendo o autor exclusivamente pelas lesões corporais já causadas.',
      ],
      conclusaoBanca: 'Não há tentativa de homicídio; responde apenas pelos atos já praticados (lesão corporal).',
    },
    jurisprudenciaVinculada: [
      'CP Art. 15 e Art. 16: Distinção entre causa de atipicidade da tentativa (Ponte de Ouro) e causa de diminuição de pena (Ponte de Prata — Arrependimento Posterior).',
      'STF Súmula 145: Não há crime quando a preparação do flagrante pela polícia torna impossível a sua consumação (flagrante preparado/provocado = crime impossível).',
    ],
    mnemonicos: [
      {
        sigla: 'ERRO DE TIPO = Exclui DOLO (não sabe o que faz) · ERRO PROIBIÇÃO = Exclui CULPABILIDADE (acha que pode)',
        significado: 'Art. 20 vs Art. 21 do CP',
        aplicacao: 'Erro de Tipo inevitável exclui dolo e culpa; Erro de Proibição inevitável exclui potencial consciência da ilicitude.',
      },
      {
        sigla: 'DESISTÊNCIA = "Posso, não quero" · TENTATIVA = "Quero, não posso"',
        significado: 'Fórmula de Frank para distinguir Art. 14 II de Art. 15 do CP',
        aplicacao: 'Use nas questões de interrupção do iter criminis.',
      },
    ],
    dicasProva: [
      'A desistência voluntária exige voluntariedade, mas NÃO precisa ser espontânea (pode ser provocada por apelo da vítima ou conselho de terceiro!).',
      'No flagrante ESPERADO (a polícia apenas vigia sem induzir), o crime é válido e punível — diferente do flagrante PREPARADO (Súmula 145 STF), em que o agente provocador induz o delito tornando impossível a consumação.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na Súmula 145 do STF, o flagrante preparado pela polícia que torna impossível a consumação configura crime impossível.',
        pegadinha: 'Confundir flagrante esperado (lícito) com flagrante preparado/provocado (atípico — crime impossível).',
      },
      {
        certo: 'O arrependimento posterior (Art. 16 CP) exige reparação do dano até o recebimento da denúncia ou queixa.',
        pegadinha: 'Dizer que o arrependimento posterior pode ocorrer após a sentença ou em crimes praticados com violência/grave ameaça.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Agente entra para furtar joia, é visto pelo vigia antes de sair, devolve o colar intacto ao delegado na semana seguinte antes do recebimento da denúncia. Isso caracteriza:',
        opcoes: [
          'Arrependimento posterior (Art. 16 CP), reduzindo a pena de 1/3 a 2/3 se o crime já tiver se consumado sem violência.',
          'Arrependimento eficaz (Art. 15 CP), excluindo completamente o crime de furto.',
          'Crime impossível por ineficácia relativa do meio.',
        ],
        corretaIndex: 0,
        explicacao: 'Após a consumação do furto sem violência, a restituição integral voluntária até o recebimento da denúncia gera arrependimento posterior (Art. 16 CP).',
      },
      {
        pergunta: 'Caçador atira em arbusto à noite pensando ser um javali, mas acerta e mata seu colega acidentalmente. Esse erro clássico denomina-se:',
        opcoes: [
          'Erro de tipo essencial (exclui o dolo, permitindo culpa se vencível).',
          'Erro de proibição direto (exclui a culpabilidade).',
          'Aberratio criminis com dolo eventual.',
        ],
        corretaIndex: 0,
        explicacao: 'Não saber que estava atirando em um ser humano é falsa percepção sobre elementar fática do tipo ("alguém") = erro de tipo (Art. 20 CP).',
      },
    ],
  },

  'penal-concurso-pessoas-crimes': {
    secoesDoutrina: [
      {
        titulo: '1. Teoria do Domínio do Fato, Autoria Mediata e Conivência ("Participação Negativa")',
        conteudo:
          'Pela Teoria Objetivo-Formal (tradicional), autor é quem pratica o núcleo do tipo; partícipe é quem auxilia moral ou materialmente fora do núcleo. Já pela Teoria do Domínio do Fato (Roxin, aplicável aos crimes dolosos comissivos), autor também é o "homem de trás" que controla o se e o como da execução (ex: chefe do cartel que ordena o homicídio — autoria intelectual/mediata). Na AUTORIA MEDIATA, o agente utiliza um terceiro sem culpabilidade ou sem dolo como instrumento (ex: médico que manda enfermeira inocente aplicar veneno achando ser remédio).',
        pontosChave: [
          'Conivência (participação negativa): quem simplesmente assiste ao crime sem ter dever jurídico de agir (não é garante do Art. 13 § 2º) NÃO responde pelo delito!',
          'Crimes culposos NÃO admitem participação segundo jurisprudência predominante brasileira — todo concorrente em crime culposo é COAUTOR.',
        ],
      },
      {
        titulo: '2. Crimes em Espécie — Concussão, Corrupção, Advocacia Administrativa e Condescendência',
        conteudo:
          'Nos crimes funcionais contra a Administração: (a) Concussão (Art. 316): EXIGIR vantagem (consuma-se com a mera exigência — crime formal!); se o agente exige tributo indevido = Excesso de Exação (§ 1º Art. 316); (b) Corrupção Passiva (Art. 317): SOLICITAR, RECEBER ou ACEITAR promessa (se pratica ou deixa de praticar o ato cedendo a pedido ou influência de outrem = Corrupção Passiva Privilegiada, Art. 317 § 2º!); (c) Prevaricação (Art. 319): retardar/deixar de praticar ato por interesse ou sentimento PESSOAL; (d) Condescendência Criminosa (Art. 320): deixar por INDULGÊNCIA de responsabilizar subordinado que cometeu infração.',
        pontosChave: [
          'Particular que oferece vantagem ao policial = Corrupção ATIVA (Art. 333 CP). Se o policial EXIGE e o particular cede pagando para não ser preso, o particular NÃO comete corrupção ativa (vítima de concussão!).',
          'Falsidade Ideológica (Art. 299) vs Falsidade Material (Art. 297/298): na ideológica o documento é autenticamente emitido/assinado, mas seu CONTEÚDO é mentiroso; na material a FORMA física é adulterada/forjada.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Penais — Particular Paga Propina Exigida & Corrupção Passiva Privilegiada',
      cenario:
        'Durante blitz, agente de trânsito EXIGE R$ 500 para não autuar condutor embriagado; em outra situação, agente deixa de autuar o sobrinho sem nada pedir ou receber, apenas por piedade e afeto familiar.',
      analisePassoAPasso: [
        '1º — Exigir vantagem = CONCUSSÃO (Art. 316 CP) para o agente; o condutor coagido não pratica corrupção ativa pois não ofereceu nem prometeu espontaneamente.',
        '2º — Deixar de praticar ato de ofício por sentimento pessoal (afeto familiar) = PREVARICAÇÃO (Art. 319 CP) — não é corrupção passiva privilegiada porque ninguém pediu.',
      ],
      conclusaoBanca: 'Diferenciação cirúrgica entre Concussão (exigência), Corrupção Privilegiada (ceder a pedido) e Prevaricação (sentimento próprio).',
    },
    jurisprudenciaVinculada: [
      'CP Art. 317 § 2º vs Art. 319: Se o servidor age para atender pedido alheio = Corrupção Passiva Privilegiada; se age por sentimento/interesse próprio sem pedido = Prevaricação.',
      'STJ Jurisprudência: Corrupção ativa e passiva são crimes autônomos (exceção à teoria monista): um pode existir sem o outro.',
    ],
    mnemonicos: [
      {
        sigla: 'CEDEU A PEDIDO = Corrupção Privilegiada · SENTIMENTO PRÓPRIO = Prevaricação · INDULGÊNCIA COM SUBORDINADO = Condescendência',
        significado: 'Tríade dos crimes omissivos funcionais do CP (Arts. 317 § 2º, 319 e 320)',
        aplicacao: 'Ajuda a separar os institutos na hora da prova.',
      },
    ],
    dicasProva: [
      'Prevaricação Imprópria (Art. 319-A CP): Deixar o Diretor de Penitenciária e/ou agente público de cumprir seu dever de vedar ao preso o acesso a aparelho telefônico, de rádio ou similar que permita comunicação externa.',
      'Facilitar fuga ou entrada de celular sem autorização em presídio: atenção ao Art. 319-A (omissão de vedação, detenção 3 meses a 1 ano) vs Art. 349-A (ingressar/promover entrada de celular em presídio sem autorização, detenção 3 meses a 1 ano — qualquer pessoa!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na concussão, o crime se consuma com a simples exigência da vantagem indevida, mesmo que a vítima não entregue o dinheiro.',
        pegadinha: 'Exigir o efetivo recebimento da quantia para consumar a concussão (o recebimento é mero exaurimento!).',
      },
      {
        certo: 'A condescendência criminosa exige que o subordinado tenha cometido infração no exercício do cargo e o superior deixe de responsabilizá-lo por indulgência.',
        pegadinha: 'Enquadrar como condescendência criminosa o agente que deixa de autuar um amigo particular fora da hierarquia funcional (isso é prevaricação!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Delegado de polícia deixa de cumprir ordem de prisão contra conhecido porque um deputado influente lhe pediu um favor pessoal, embora sem promessa de dinheiro. Qual crime configura?',
        opcoes: [
          'Corrupção passiva privilegiada (Art. 317, § 2º CP).',
          'Prevaricação (Art. 319 CP).',
          'Concussão tentada (Art. 316 CP).',
        ],
        corretaIndex: 0,
        explicacao: 'Ceder a pedido ou influência de outrem para praticar/omitir ato de ofício é corrupção passiva privilegiada.',
      },
      {
        pergunta: 'Diretor de presídio que, dolosamente, deixa de cumprir seu dever de impedir o acesso de preso a aparelho celular comete:',
        opcoes: [
          'Prevaricação imprópria (Art. 319-A do CP).',
          'Condescendência criminosa (Art. 320 do CP).',
          'Favorecimento real (Art. 349 do CP).',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 319-A tipifica especificamente a omissão do diretor/agente público em vedar o acesso de preso a aparelho de comunicação.',
      },
    ],
  },

  'penal-extincao-punibilidade-crimes-especie': {
    secoesDoutrina: [
      {
        titulo: '1. Extinção da Punibilidade (Art. 107 CP) e Prescrição Penal',
        conteudo:
          'Causas extintivas do Art. 107: morte do agente (com certidão de óbito — Art. 62 CPP), anistia (Congresso Nacional por lei federal), graça (individual, Presidente) e indulto (coletivo, Presidente via decreto), abolitio criminis (lei nova deixa de considerar o fato crime — apaga efeitos penais principais e secundários, mantendo apenas obrigação civil de reparar!), decadência/perempção, renúncia/perdão do ofendido, retratação do agente nos casos admitidos em lei (ex: calúnia/difamação antes da sentença; falso testemunho antes da sentença do processo!) e prescrição.',
        pontosChave: [
          'Súmula 438 STJ: É inadmissível a extinção da punibilidade pela prescrição da pretensão punitiva com fundamento em pena hipotética (prescrição virtual/antecipada é PROIBIDA!).',
          'Súmula 497 STF: Quando se tratar de crime continuado, a prescrição regula-se pela pena imposta na sentença, NÃO se computando o acréscimo decorrente da continuação.',
          'Redução do prazo prescricional pela METADE (Art. 115 CP): criminoso menor de 21 anos NA DATA DO FATO ou maior de 70 anos NA DATA DA SENTENÇA.',
          'O recebimento da denúncia e a publicação da sentença condenatória recorrível interrompem a prescrição: o prazo recomeça do zero.',
        ],
      },
      {
        titulo: '2. Crimes contra a Fé Pública, Administração da Justiça e Honra',
        conteudo:
          'Moeda Falsa (Art. 289 CP): competência exclusiva da Justiça Federal (Súmula 73 STJ excepciona: se a falsificação for GROSSEIRA e incapaz de iludir o homem médio, NÃO há moeda falsa, podendo configurar mero ESTELIONATO na Justiça Estadual!). Crimes contra a Honra: Calúnia (imputar FATO falso definido como CRIME — admite exceção da verdade em regra e atinge até os mortos!); Difamação (imputar FATO ofensivo à reputação); Injúria (ofender dignidade/decoro com xingamento/qualidade negativa — lembre-se que Injúria Racial foi equiparada ao racismo na Lei 7.716/89 pela Lei 14.532/23!).',
        pontosChave: [
          'Denunciação Caluniosa (Art. 339) vs Comunicação Falsa de Crime (Art. 340): Na Denunciação Caluniosa, aponta-se PESSOA DETERMINADA que se sabe inocente para instaurar IP/processo/PAD; na Comunicação Falsa, inventa-se crime SEM apontar autor determinado ("roubaram meu carro" para golpe no seguro).',
          'Autoacusação Falsa (Art. 341): assumir crime inexistente ou praticado por outrem (detenção 3 meses a 2 anos).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — Nota Falsa Grosseira, Injúria Racial e Comunicação Falsa de Crime',
      cenario:
        'Estelionatário tenta pagar corrida com fotocópia em preto-e-branco de nota de R$ 100 em folha A4 recortada; paralelamente, proprietário registra B.O. falso na delegacia afirmando que seu carro foi furtado por desconhecidos para receber o seguro.',
      analisePassoAPasso: [
        '1º — Pela Súmula 73 do STJ, falsificação grosseira incapaz de enganar afasta Moeda Falsa (Justiça Federal) e configura Estelionato (ou tentativa) na Justiça Estadual.',
        '2º — Comunicar ocorrência de crime inexistente sem imputar a pessoa específica = Comunicação Falsa de Crime (Art. 340 CP), em concurso/absorção eventual com fraude para seguro.',
      ],
      conclusaoBanca: 'Súmula 73 STJ (Justiça Estadual) + Art. 340 CP (sem imputação individual).',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 73: A utilização de papel-moeda grosseiramente falsificado configura, em tese, estelionato da competência da Justiça Estadual.',
      'STJ Súmula 438: Vedada prescrição da pretensão punitiva com base em pena hipotética (prescrição virtual).',
    ],
    mnemonicos: [
      {
        sigla: 'DENUNCIAÇÃO (339) = Tem Alvo Certo · COMUNICAÇÃO FALSA (340) = Crime Inventado Sem Alvo',
        significado: 'Distinção clássica em delegacias nos crimes contra a Administração da Justiça',
        aplicacao: 'Imputar falsamente crime a fulano específico na delegacia é Denunciação Caluniosa (reclusão de 2 a 8 anos).',
      },
    ],
    dicasProva: [
      'Imprescritíveis pela CF/88 (Art. 5º XLII e XLIV): Racismo (incluindo Injúria Racial e Homotransfobia!) e Ação de Grupos Armados contra a ordem constitucional e o Estado Democrático.',
      'Abolitio criminis retroage inclusive após o trânsito em julgado, mas NÃO apaga os efeitos civis da condenação (obrigação de indenizar o dano à vítima).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A redução do prazo prescricional pela metade aplica-se ao agente menor de 21 anos na data do fato ou maior de 70 anos na data da sentença.',
        pegadinha: 'Dizer que o agente que completa 70 anos apenas na fase recursal ou na execução penal tem direito à redução da prescrição pela metade (STF exige 70 anos até a sentença!).',
      },
      {
        certo: 'O crime de falso testemunho deixa de ser punível se o agente se retrata antes da sentença no processo em que ocorreu o ilícito.',
        pegadinha: 'Afirmar que a retratação no falso testemunho é irrelevante ou pode ocorrer após o trânsito em julgado.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Cidadão registra boletim de ocorrência atribuindo falsamente um furto ao seu vizinho, sabendo-o inocente, motivando abertura de inquérito policial. Cometeu:',
        opcoes: [
          'Denunciação caluniosa (Art. 339 CP).',
          'Comunicação falsa de crime (Art. 340 CP).',
          'Mera calúnia (Art. 138 CP).',
        ],
        corretaIndex: 0,
        explicacao: 'Dar causa à instauração de investigação contra pessoa que sabe inocente caracteriza Denunciação Caluniosa (mais grave que calúnia).',
      },
      {
        pergunta: 'Aplicar papel-moeda falsificado grosseiramente em comércio local configura, segundo a Súmula 73 do STJ:',
        opcoes: [
          'Estelionato (tentado ou consumado), de competência da Justiça Estadual.',
          'Moeda falsa atenuada, de competência da Justiça Federal.',
          'Fato penalmente atípico pela teoria do crime impossível em qualquer caso.',
        ],
        corretaIndex: 0,
        explicacao: 'Falsificação grosseira afasta a fé pública federal do Art. 289 e desloca para estelionato na Justiça Estadual.',
      },
    ],
  },
};
