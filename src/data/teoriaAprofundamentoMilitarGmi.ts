import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — DIREITO MILITAR (5) + GUARDAS MUNICIPAIS / LEI 13.022 (3)
 */
export const TEORIA_APROFUNDAMENTO_MILITAR_GMI: Record<string, ConteudoAprofundadoTopico> = {
  'cpm-crimes-especie': {
    secoesDoutrina: [
      {
        titulo: '1. Crimes Militares em Espécie (Arts. 149 a 354 CPM): Deserção, Desrespeito, Insubordinação e Abandono',
        conteudo:
          'Os crimes propriamente militares (só podem ser praticados por militar) estruturam a hierarquia e a disciplina: (1) MOTIM (Art. 149 CPM): reunirem-se militares agindo contra ordem de superior, recusando obediência ou praticando violência (se ESTIVEREM ARMADOS = REVOLTA, Art. 149 § único!); (2) DESERÇÃO (Art. 187 CPM): ausentar-se o militar, sem licença, da unidade onde serve ou do lugar em que deve permanecer, por MAIS DE 8 DIAS (conta-se da 0h do dia seguinte à verificação da ausência — a consumação ocorre no 9º dia! A praça sem estabilidade só pode ser denunciada depois de reincluída no serviço ativo — Súmula 12 do STM); (3) ABANDONO DE POSTO (Art. 195 CPM): abandonar, sem ordem superior, o posto ou lugar de serviço que lhe tenha sido designado (crime instantâneo — basta sair temporariamente!).',
        pontosChave: [
          'Recusa de Obediência (Art. 163) vs Desobediência (Art. 301): na Recusa de Obediência há desrespeito direto a ordem de superior sobre assunto ou matéria de serviço militar (crime propriamente militar!); na Desobediência (Art. 301) trata-se de ordem legal de autoridade militar em geral (crime impropriamente militar, praticável até por civil contra Forças Armadas!).',
          'Embriaguez em serviço (Art. 202 CPM) vs Dormir em serviço (Art. 203 CPM): Dormir em serviço é punido mesmo sem resultado danoso, desde que em serviço de quarto/vigia/sentinela!',
          'Conspiração (art. 152): exceção em que a lei pune o simples ajuste, que é ato preparatório.',
          'Desrespeito a superior (art. 160) só existe diante de outro militar.',
        ],
      },
      {
        titulo: '2. Crimes Militares contra a Administração Militar e a Pessoa (Arts. 205–354 CPM)',
        conteudo:
          'Com a Lei nº 13.491/2017, o Art. 9º, II do CPM ampliou os crimes militares impróprios para abranger TODOS os crimes previstos no Código Penal e na Legislação Penal Extravagante (como tortura, abuso de autoridade, tráfico, organização criminosa e Maria da Penha — atenção ao contexto militar!) quando praticados por militar da ativa nas hipóteses do Art. 9º! Peculato militar (Art. 303): admite modalidade culposa se concorrer culposamente para o crime de outrem (art. 303, § 3º). A reparação do dano antes da sentença irrecorrível extingue a punibilidade; depois dela, reduz a pena à metade (§ 4º).',
        pontosChave: [
          'Homicídio doloso praticado por militar estadual contra CIVIL em serviço: a competência constitucional é do TRIBUNAL DO JÚRI da Justiça Comum (Art. 125, § 4º CF/88)! Exceção: militar federal (Exército/Marinha/Aeronáutica) em missão de GLO/defesa nacional vai à Justiça Militar da União (art. 9º, § 2º, do CPM). A regra é questionada no STF pela ADI 5901.',
          'Crimes dolosos contra a vida de MILITAR contra outro MILITAR DA ATIVA em situação do Art. 9º: competência da JUSTIÇA MILITAR (Conselho de Justiça, NÃO vai ao Tribunal do Júri!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PMMA — Deserção (Prazo de Graça de 8 Dias) & Júri vs Justiça Militar',
      cenario:
        'Soldado da PMMA falta injustificadamente ao quartel durante 6 dias consecutivos, retornando voluntariamente no 7º dia; em outra ocorrência, policial militar em serviço dispara dolosamente contra um civil desarmado, causando sua morte.',
      analisePassoAPasso: [
        '1º — A deserção (Art. 187 CPM) exige ausência superior a 8 DIAS (prazo de graça: 8 dias). Como voltou no 7º dia, NÃO houve crime de deserção (apenas transgressão disciplinar administrativa no RDPM!).',
        '2º — Homicídio doloso de PM contra CIVIL é julgado pelo Tribunal do Júri da Justiça Comum (Art. 125 § 4º CF/88).',
      ],
      conclusaoBanca: 'Faltar até 8 dias = transgressão disciplinar; mais de 8 dias = deserção; PM que mata civil dolosamente = Tribunal do Júri.',
    },
    jurisprudenciaVinculada: [
      'CF/88 Art. 125 § 4º e Súmula 90 STJ: Justiça Militar estadual julga militares dos Estados em crimes militares, ressalvada a competência do Tribunal do Júri quando a vítima for civil.',
      'Lei nº 13.491/2017 (Art. 9º, II CPM): Incluiu crimes da legislação penal extravagante no conceito de crime militar por extensão.',
    ],
    mnemonicos: [
      {
        sigla: 'DESERÇÃO = + DE 8 DIAS · MOTIM (Desarmado) → REVOLTA (Armado)',
        significado: 'Art. 187 e Art. 149 do CPM',
        aplicacao: 'Contagem do prazo de graça da deserção começa à 0h do dia seguinte ao da ausência verificada.',
      },
    ],
    dicasProva: [
      'A Justiça Militar ESTADUAL nunca julga CIVIS (Art. 125 § 4º CF)! Apenas a Justiça Militar da UNIÃO pode julgar civis (em crimes militares contra instituições militares federais).',
      'Desacato a superior (Art. 298) vs Desrespeito a superior (Art. 160): no Desrespeito exige-se presença de OUTRO militar!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Justiça Militar Estadual não possui competência constitucional para processar e julgar civis, mesmo em coautoria com policial militar.',
        pegadinha: 'Afirmar que o civil que pratica roubo em conjunto com policial militar contra armamento do quartel estadual é julgado pela Auditoria Militar Estadual.',
      },
      {
        certo: 'A deserção só se consuma após transcorrerem mais de 8 dias de ausência injustificada.',
        pegadinha: 'Dizer que o militar que falta 3 dias seguidos ao serviço já consumou o crime militar de deserção.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Se militares em atividade reúnem-se recusando obediência a ordem de superior e encontram-se ARMADOS, o CPM tipifica o crime de:',
        opcoes: ['Revolta (Art. 149, parágrafo único).', 'Motim simples (Art. 149, caput).', 'Insubmissão militar.'],
        corretaIndex: 0,
        explicacao: 'Motim com agentes armados qualifica o crime para Revolta.',
      },
      {
        pergunta: 'Qual juízo é competente para julgar crime doloso contra a vida praticado por policial militar estadual em serviço contra um cidadão civil?',
        opcoes: ['Tribunal do Júri da Justiça Comum Estadual.', 'Conselho Permanente de Justiça Militar Estadual.', 'Justiça Militar da União.'],
        corretaIndex: 0,
        explicacao: 'Art. 125, § 4º da CF/88 ressalva expressamente a competência do Tribunal do Júri quando a vítima for civil.',
      },
    ],
  },

  'cppm-ipm-prisao-militar': {
    secoesDoutrina: [
      {
        titulo: 'Inquérito Policial Militar (IPM — Arts. 9º–28 CPPM): Prazos e Autoridades',
        conteudo: 'O Inquérito Policial Militar é a apuração sumária de fato que, nos termos legais, configure crime militar e de sua autoria. Atenção aos prazos (MUITO diferentes do CPP comum!): indiciado PRESO → 20 DIAS (improrrogáveis — art. 20 CPPM!); indiciado SOLTO → 40 DIAS (prorrogáveis por mais 20 dias pela autoridade militar superior, se houver exame ou perícia não concluídos ou diligência indispensável — art. 20, § 1º). Compare com o CPP comum (10 dias preso / 30 dias solto!). O IPM também é sigiloso (mas o advogado tem acesso às peças já documentadas — SV 14 STF), inquisitivo e dispensável se já houver justa causa. O encarregado do IPM deve ter posto superior ao do indiciado. Se não for possível, serve oficial do mesmo posto, desde que mais antigo (art. 7º, §§ 2º e 3º).',
        pontosChave: [
          'Prazos do IPM (art. 20 CPPM): 20 dias PRESO | 40 + 20 dias SOLTO (não confundir com CPP comum!).',
          'Encarregado do IPM: oficial de posto superior (ou mais antigo, se mesmo posto) ao do investigado.',
          'Arquivamento do IPM: exclusivo da autoridade JUDICIÁRIA (vedado ao comandante arquivar — art. 24 CPPM).',
          'Compare os prazos do inquérito: CPP, 10 dias (preso) e 30 (solto); Justiça Federal, 15 + 15 e 30; Lei de Drogas, 30 + 30 e 90 + 90; IPM, 20 e 40 + 20.',
          'Incomunicabilidade (art. 17 do CPPM): o texto de 1969 permitia até 3 dias. A Constituição veda a incomunicabilidade do preso até no estado de defesa (art. 136, § 3º, IV).',
        ],
      },
      {
        titulo: '2. Prisão em Flagrante Militar, Prisão Preventiva e Menagem (Arts. 243–269 CPPM)',
        conteudo:
          'No CPPM, quem lavra o Auto de Prisão em Flagrante Delito (APFD) é a autoridade militar comandante/oficial de dia ou oficial encarregado — se o preso for oficial de posto superior, passa-se a condução a oficial mais antigo! Prazo da nota de culpa no CPPM: 24 horas após a prisão (art. 247). Atenção à PRISÃO CAUTELAR DE OFICIAL: o oficial militar preso em flagrante ou preventivamente fica recolhido em quartel da corporação ou prisão especial adequada ao posto, sob comando de oficial de posto igual ou superior!',
        pontosChave: [
          'Detenção de Indiciado pelo Encarregado do IPM (Art. 18 CPPM): O texto literal do Art. 18 previa detenção administrativa por até 30 dias (+20) pelo encarregado para averiguações — depois da CF/88 (art. 5º, LXI), prisão sem flagrante e sem ordem judicial só é admitida na transgressão militar e no crime PROPRIAMENTE militar. Fora disso, o encarregado precisa pedir a prisão ao juiz.',
          'Deserção e insubmissão: o STF não aceita a proibição automática de liberdade provisória. A prisão precisa de fundamentação concreta.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos CPPM — Prazos do IPM (20/40+20) & Encarregado Mais Moderno',
      cenario:
        'Capitão da PMMA é investigado em IPM por peculato militar e o Comandante designa como encarregado do IPM um 1º Tenente recém-formado; além disso, o Capitão está preso preventivamente há 25 dias sem conclusão do IPM.',
      analisePassoAPasso: [
        '1º — Art. 15 CPPM: o encarregado do IPM deve ser oficial de posto SUPERIOR (ou, no mesmo posto, mais antigo) ao do indiciado — 1º Tenente NÃO pode presidir IPM contra Capitão!',
        '2º — Art. 20 CPPM: com indiciado PRESO, o prazo improrrogável de conclusão do IPM é de 20 DIAS!',
      ],
      conclusaoBanca: 'Nulidade/irregularidade na designação hierárquica do encarregado e excesso de prazo no IPM de réu preso (> 20 dias).',
    },
    jurisprudenciaVinculada: [
      'CF/88 Art. 5º LXI: Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar definidos em lei.',
      'CPPM Art. 20: Prazos de conclusão do IPM — 20 dias preso e 40 dias solto (prorrogáveis por mais 20 dias).',
    ],
    mnemonicos: [
      {
        sigla: 'IPM (CPPM): 20 PRESO · 40 SOLTO (+20)',
        significado: 'Prazos literais do Art. 20 do Código de Processo Penal Militar',
        aplicacao: 'Dobra exatamente o prazo clássico do CPP comum (10 preso / 30 solto) no preso e soma 10 no solto.',
      },
    ],
    dicasProva: [
      'A Ação Penal Militar é EXCLUSIVAMENTE PÚBLICA INCONDICIONADA (o CPPM não conhece queixa-crime privada nem representação do ofendido, salvo ação privada subsidiária da pública prevista na CF Art. 5º LIX!).',
      'No CPPM, o inquérito pode ser substituído pela própria peça informativa da Corregedoria/Sindicância quando já trouxer prova suficiente da materialidade e autoria para o MP Militar oferecer denúncia (Art. 28 CPPM).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A ação penal militar é pública e, em regra, incondicionada. A exceção são os crimes dos arts. 136 a 141 do CPM, que dependem de requisição (art. 122 do CPM e art. 31 do CPPM).',
        pegadinha: 'Afirmar que o crime militar de lesão corporal leve ou calúnia exige queixa-crime privada ou representação no CPPM.',
      },
      {
        certo: 'O encarregado do IPM deve possuir posto superior ou maior antiguidade em relação ao militar investigado.',
        pegadinha: 'Dizer que qualquer oficial da corporação, mesmo subordinado ou mais moderno que o indiciado, pode presidir o IPM se designado pelo comandante.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo o Art. 20 do Código de Processo Penal Militar (CPPM), estando o indiciado SOLTO, o IPM deve terminar em:',
        opcoes: [
          '40 dias, podendo ser prorrogado por mais 20 dias pela autoridade militar superior.',
          '30 dias, prorrogáveis por mais 30 dias pelo juiz auditor.',
          '15 dias, prorrogáveis uma única vez por mais 15 dias.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 20 CPPM: 20 dias (preso) e 40 dias + 20 de prorrogação (solto).',
      },
      {
        pergunta: 'No processo penal militar, se um soldado sofrer ofensa à honra praticada por outro soldado em lugar sujeito à administração militar, a ação penal será:',
        opcoes: [
          'Pública incondicionada, promovida pelo Ministério Público Militar.',
          'Privada exclusiva mediante queixa-crime do ofendido.',
          'Pública condicionada à representação em até 6 meses.',
        ],
        corretaIndex: 0,
        explicacao: 'O Art. 29 do CPPM estabelece que a ação penal é pública e só pode ser promovida por denúncia do MP (incondicionada).',
      },
    ],
  },

  'mil-crimes-autoridade-disciplina-servico': {
    secoesDoutrina: [
      {
        titulo: '1. Violência contra Superior e Inferior (Arts. 157 a 176 CPM) & Rigor Excessivo',
        conteudo:
          'Violência contra SUPERIOR (Art. 157 CPM): praticar violência contra superior (detenção de 3 meses a 2 anos; se o superior for comandante da unidade do agente ou oficial-general, reclusão de 3 a 9 anos; se resultar lesão, soma-se a pena do crime contra a pessoa; se resultar morte, reclusão de 12 a 30 anos). Violência contra INFERIOR (art. 175): detenção de 3 meses a 2 anos, na redação da Lei nº 14.688/2023. Rigor excessivo (art. 174): exceder a faculdade de punir o subordinado, com rigor não permitido, ou ofendê-lo por palavra, ato ou escrito (detenção de 1 a 2 anos).',
        pontosChave: [
          'Oposição a ordem de sentinela (Art. 164 CPM) e Violência contra militar de serviço (Art. 158): protegem o militar que está em serviço de guarda/vigilância/policiamento mesmo contra superior hierárquico se a ordem da sentinela decorrer de consignação legal!',
          'Desrespeito a superior (Art. 160): exige que o desrespeito aconteça DIANTE DE OUTRO MILITAR. Sem outro militar presente, o art. 160 não se aplica. O fato pode ser transgressão disciplinar, injúria ou desacato a superior (art. 298), conforme o caso.',
        ],
      },
      {
        titulo: '2. Deserção Especial (Art. 190), Insubmissão (Art. 183) e Concussão/Corrupção Militar',
        conteudo:
          'Deserção Especial (Art. 190 CPM): deixar o militar de apresentar-se no momento da partida do navio ou aeronave de que é tripulante, ou do deslocamento da unidade em que serve (consuma-se INSTANTANEAMENTE sem os 8 dias de graça!). Insubmissão (Art. 183 CPM): deixar de apresentar-se o convocado à incorporação dentro do prazo marcado ou ausentar-se antes do ato oficial de incorporação — crime que só o CONVOCADO pratica, antes de se tornar militar da ativa. A doutrina diverge se ele é propriamente militar, justamente porque o autor ainda é civil.',
        pontosChave: [
          'Atenção à distinção INSUBMISSÃO (Art. 183 — convocado civil que não comparece para incorporação inicial) vs INSUBORDINAÇÃO (Arts. 163–166 — crimes contra a autoridade como recusa de obediência, oposição a sentinela, reunião ilícita)!',
          'Atenuante especial da Deserção (Art. 189): se o desertor se apresentar voluntariamente dentro de 8 dias após a consumação do crime, a pena é diminuída pela METADE; se entre o 9º e o 60º dia, diminui de 1/3!',
          'A insubmissão é julgada na Justiça Militar da União e não ocorre na PM.',
          'Crítica indevida (art. 166): criticar publicamente ato de superior ou assunto de disciplina militar.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos CPM — Desrespeito a Sós vs Em Público & Deserção de Viatura/Navio',
      cenario:
        'Cabo da PMMA profere palavras desrespeitosas a um Sargento dentro de sala fechada sem nenhum outro militar presente; em outro caso, marinheiro falta propositalmente ao embarque programado de navio de guerra que suspende âncora.',
      analisePassoAPasso: [
        '1º — Art. 160 CPM: o crime de Desrespeito a Superior exige a prática "diante de outro militar". Sem outro militar presente, não se tipifica o Art. 160 (pode configurar Desacato a superior Art. 298 se preencher o dolo de humilhar a função ou transgressão disciplinar!).',
        '2º — Art. 190 CPM: na deserção no momento da partida de navio/aeronave/tropa, a consumação é imediata (dispensa os 8 dias!).',
      ],
      conclusaoBanca: 'Desrespeito exige outro militar presente; deserção em partida de navio/tropa consuma-se imediatamente.',
    },
    jurisprudenciaVinculada: [
      'CPM Art. 160 vs Art. 298: Desrespeito a superior exige presença de outro militar; Desacato a superior independe de outro militar se ofende a dignidade/decoro.',
      'STM Súmula 12: a praça sem estabilidade não pode ser denunciada por deserção sem ter readquirido o status de militar (reinclusão). STM Súmula 3: alegações de ordem particular ou familiar, sem prova, não excluem a culpabilidade na deserção.',
    ],
    mnemonicos: [
      {
        sigla: 'INSUBMISSÃO = Não foi incorporar · INSUBORDINAÇÃO = Desobedeceu em serviço',
        significado: 'Art. 183 vs Arts. 163–166 do CPM',
        aplicacao: 'Insubmissão é falta à convocação militar inicial; insubordinação é recusa/oposição já na vida militar.',
      },
    ],
    dicasProva: [
      'Na deserção comum (art. 187), a consumação ocorre passados os 8 dias. Mesmo vencido o prazo da prescrição, a punibilidade do desertor só se extingue aos 45 anos de idade ou, se oficial, aos 60 (art. 132 do CPM).',
      'Concussão, corrupção passiva e prevaricação militares estão nos Arts. 305, 308 e 319 do CPM com estrutura similar ao Código Penal.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A deserção especial no momento da partida de embarcação, aeronave ou deslocamento de unidade consuma-se instantaneamente sem prazo de graça de 8 dias.',
        pegadinha: 'Aplicar o prazo de graça de 8 dias à deserção especial do Art. 190 do CPM.',
      },
      {
        certo: 'O crime de desrespeito a superior (Art. 160 CPM) exige como elementar que a conduta ocorra diante de outro militar.',
        pegadinha: 'Condenar pelo Art. 160 CPM o militar que resmunga em conversa privada a sós apenas com seu superior sem nenhuma testemunha militar.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para que reste configurado o crime de Desrespeito a Superior previsto no Art. 160 do Código Penal Militar, é indispensável:',
        opcoes: [
          'Que a conduta desrespeitosa seja praticada diante de outro militar.',
          'Que resulte lesão corporal leve no superior ofendido.',
          'Que o agente esteja cumprindo punição disciplinar de detenção.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 160 CPM: "Desrespeitar superior diante de outro militar".',
      },
      {
        pergunta: 'Qual a diferença básica entre Insubmissão e Deserção no CPM?',
        opcoes: [
          'Na insubmissão o convocado deixa de se apresentar à incorporação; na deserção o já militar ausenta-se sem licença por mais de 8 dias.',
          'A insubmissão é crime do militar da ativa; a deserção é crime do convocado.',
          'Ambas são praticadas exclusivamente por oficiais superiores.',
        ],
        corretaIndex: 0,
        explicacao: 'Insubmissão = falta do convocado à incorporação inicial (Art. 183); Deserção = abandono da unidade por quem já está incorporado por > 8 dias (Art. 187).',
      },
    ],
  },

  'mil-ipm-prisao-menagem-cppm': {
    secoesDoutrina: [
      {
        titulo: '1. Menagem (Arts. 263 a 269 CPPM) — Instituto Cautelar Típico da Justiça Militar',
        conteudo:
          'A MENAGEM é medida cautelar alternativa à prisão provisória privativa de liberdade, concedida pelo juiz, depois de ouvir o Ministério Público (art. 264, § 1º), em crimes cuja pena máxima privativa de liberdade NÃO exceda 4 ANOS! Consiste em permanecer o indiciado/acusado livre dentro de determinado local — para o militar, o lugar onde residia quando ocorreu o crime, a sede do juízo ou quartel, navio, acampamento ou estabelecimento militar; para o civil, a sede do juízo ou lugar sujeito à administração militar (CPPM, art. 264).',
        pontosChave: [
          'DETRAÇÃO PENAL NA MENAGEM (Art. 268 CPPM): A menagem cumprida em RESIDÊNCIA ou CIDADE NÃO É COMPUTADA na detração (não abate da pena final!); JÁ a menagem cumprida em RECINTO MILITAR / QUARTEL ou NAVIO É COMPUTADA PARA DETRAÇÃO na execução da pena!',
          'Cessação/Revogação da Menagem: se o beneficiado retirar-se do lugar para o qual foi concedida a menagem ou não comparecer a ato judicial sem justa causa, a menagem é cassada (art. 265) e a situação é comunicada ao juiz.',
        ],
      },
      {
        titulo: '2. Conselhos de Justiça (Especial vs Permanente) & Competência Monocrática do Juiz de Direito',
        conteudo:
          'Na Justiça Militar Estadual (Art. 125 § 5º CF/88 — EC 45/2004): (1) Compete ao JUIZ DE DIREITO DO JUÍZO MILITAR julgar SINGULARMENTE (monocraticamente!) os crimes militares cometidos contra CIVIS e as ações judiciais contra atos disciplinares militares! (2) Compete ao CONSELHO DE JUSTIÇA (presidido pelo Juiz de Direito + 4 oficiais militares!) julgar os demais crimes militares (praticados contra outros militares ou contra instituições/patrimônio militar!).',
        pontosChave: [
          'Conselho ESPECIAL de Justiça (Art. 16 LOJM/CPPM): constituído para julgar OFICIAIS e dissolvido ao fim de cada processo. Na Justiça Militar da União, os oficiais-generais são julgados pelo STM. Nos Estados não há oficial-general: o coronel também vai ao Conselho Especial.',
          'Conselho PERMANENTE de Justiça: constituído trimestralmente para julgar PRAÇAS (soldados, cabos, sargentos e subtenentes)!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos CPPM — Menagem em Quartel vs Residência & Julgamento de Crime contra Civil',
      cenario:
        'Sargento obtém menagem a ser cumprida no pátio/alojamento do próprio quartel por 3 meses; simultaneamente, outro PM responde por abuso de autoridade e lesão corporal contra cidadão civil durante abordagem.',
      analisePassoAPasso: [
        '1º — Art. 268 CPPM: como a menagem foi cumprida em QUARTEL (estabelecimento militar), os 3 meses serão descontados da pena (detração)! Se fosse em residência, não contaria na detração.',
        '2º — Art. 125, § 5º CF/88: crime militar praticado contra CIVIL (que não seja doloso contra a vida, pois doloso contra vida vai ao Júri!) é julgado SINGULARMENTE pelo Juiz de Direito do Juízo Militar (sem Conselho de Justiça!).',
      ],
      conclusaoBanca: 'Menagem em quartel gera detração; crime militar não doloso contra vida de civil é julgado pelo juiz auditor singularmente.',
    },
    jurisprudenciaVinculada: [
      'CF/88 Art. 125 § 5º: Juiz de Direito do Juízo Militar julga singularmente ações disciplinares e crimes militares contra civis.',
      'CPPM Art. 268: Menagem em quartel/navio computa-se na pena; menagem em residência/cidade não se computa.',
    ],
    mnemonicos: [
      {
        sigla: 'MENAGEM <= 4 ANOS · NO QUARTEL = DETRAÇÃO · EM CASA = SEM DETRAÇÃO',
        significado: 'Arts. 263 e 268 do CPPM',
        aplicacao: 'Decore que apenas a menagem em recinto militar abate da pena definitiva.',
      },
      {
        sigla: 'CONSELHO ESPECIAL = Oficiais · CONSELHO PERMANENTE = Praças · JUIZ SINGULAR = Contra Civis/Disciplinar',
        significado: 'Divisão de competência no 1º grau da Justiça Militar Estadual',
        aplicacao: 'Cuidado: nos Estados sem Tribunal de Justiça Militar (como o Maranhão!), o 2º grau é o próprio TJMA!',
      },
    ],
    dicasProva: [
      'Nos Estados com efetivo da PM e CBM SUPERIOR a 20.000 integrantes, a CF faculta a criação de Tribunal de Justiça Militar (TJM) — apenas SP, MG e RS possuem TJM! Nos demais Estados (como o Maranhão), a 2ª instância militar é o próprio Tribunal de Justiça (TJMA)!',
      'Não se concede menagem ao reincidente (art. 269 do CPPM) nem em crimes cuja pena máxima privativa de liberdade exceda 4 anos.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A menagem cumprida na residência do acusado não é computada para fins de detração penal na condenação.',
        pegadinha: 'Afirmar que qualquer período de menagem — inclusive domiciliar — desconta integralmente na pena privativa de liberdade final.',
      },
      {
        certo: 'O Conselho Permanente de Justiça Militar julga exclusivamente praças, renovando-se sua composição trimestralmente.',
        pegadinha: 'Inverter os conselhos e dizer que o Conselho Permanente julga oficiais superiores.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No processo penal militar estadual, o julgamento de crime militar de lesão corporal leve cometido por policial militar em serviço contra cidadão civil compete:',
        opcoes: [
          'Ao Juiz de Direito do Juízo Militar, atuando singularmente (sem os oficiais do Conselho).',
          'Ao Tribunal do Júri da Justiça Comum.',
          'Ao Conselho Permanente de Justiça Militar Estadual.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 125 § 5º CF: crime militar não doloso contra a vida praticado contra civil compete ao juiz singular do juízo militar.',
      },
      {
        pergunta: 'Quanto à menagem prevista no Art. 263 e Art. 268 do CPPM, assinale a afirmação correta:',
        opcoes: [
          'Quando cumprida em quartel ou estabelecimento militar, é computada no cumprimento da pena (detração).',
          'É cabível para crimes punidos com pena máxima superior a 12 anos.',
          'Pode ser concedida diretamente pelo Comandante-Geral sem decisão judicial.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 268 CPPM: apenas a menagem em residência/cidade não é computada na execução da pena; em quartel/navio há detração.',
      },
    ],
  },

  'mil-estatuto-pmma-rdpm': {
    secoesDoutrina: [
      {
        titulo: '1. Estatuto dos Policiais Militares do Maranhão (Lei Estadual nº 6.513/1995): Hierarquia, Disciplina e Carreira',
        conteudo:
          'A Polícia Militar do Maranhão (PMMA) — regida pela Lei Estadual nº 6.513/1995 (Estatuto da PMMA) e subordinada ao Governador do Estado via SSP/MA — é força auxiliar e reserva do Exército Brasileiro, organizada com base na HIERARQUIA (ordenação da autoridade em níveis diferentes dentro da estrutura, por postos e graduações) e na DISCIPLINA (rigorosa observância e acatamento integral às leis, regulamentos e ordens)! Círculos Hierárquicos: (1) Oficiais Superiores (Coronel, Tenente-Coronel, Major); (2) Oficiais Intermediários (Capitão); (3) Oficiais Subalternos (1º Tenente, 2º Tenente); (4) Praças Especiais (Aspirante a Oficial e Aluno Oficial/Cadete); (5) Praças (Subtenente, 1º/2º/3º Sargentos, Cabos e Soldados).',
        pontosChave: [
          'POSTO = grau hierárquico do OFICIAL (conferido por ato do Governador do Estado — Carta Patente!); GRADUAÇÃO = grau hierárquico da PRAÇA (conferida pelo Comandante-Geral da PMMA)!',
          'Estabilidade da praça: 5 anos de efetivo exercício no estatuto da PMMA (art. 62, III, a). A Lei nº 14.751/2023, nacional, fala em 3 anos. Veja qual lei o enunciado cita.',
          'Regra Constitucional das Forças Armadas/PM (Art. 142, § 3º, IV CF): Ao militar são PROIBIDAS a SINDICALIZAÇÃO e a GREVE! E enquanto em serviço ativo, NÃO pode estar filiado a partidos políticos (Art. 142, § 3º, V)!',
        ],
      },
      {
        titulo: '2. Conselho de Justificação (Oficiais) vs Conselho de Disciplina (Praças) & RDPM',
        conteudo:
          'No regime disciplinar militar estadual: (1) O OFICIAL da PMMA só perde o posto e a patente se for julgado indigno do oficialato ou com ele incompatível por decisão do TRIBUNAL competente (TJMA, em caráter permanente!) mediante Conselho de Justificação — inclusive se condenado na Justiça comum ou militar a pena privativa de liberdade SUPERIOR A 2 ANOS (Art. 142, § 3º, VI e VII CF)! (2) A PRAÇA com estabilidade assegurada submete-se a Conselho de Disciplina (CD) antes da exclusão/licenciamento a bem da disciplina, garantida ampla defesa e contraditório (Súmula 673 STF: a perda da graduação das praças pode decorrer do processo judicial militar OU de processo administrativo regular — CD!).',
        pontosChave: [
          'Crime e transgressão: As responsabilidades penal, civil e disciplinar são independentes. Mas, se o mesmo fato for crime militar e transgressão, aplica-se somente a pena do crime (art. 55, § 2º, do estatuto).',
          'O oficial submetido a Conselho de Justificação é afastado das funções automaticamente; a praça e o Aspirante submetidos a Conselho de Disciplina também são afastados das atividades (arts. 60, § 1º, e 61, § 1º).',
          'Tema 1.200 do STF: a perda da graduação pode ser efeito secundário da condenação, por crime militar ou comum.',
          'O habeas corpus contra punição disciplinar militar examina só a legalidade, e não o mérito.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PMMA (Lei 6.513/95 & Art. 142 CF) — Perda do Posto vs Graduação & Greve',
      cenario:
        'Capitão da PMMA é condenado definitivamente por crime de peculato a 3 anos de reclusão; paralelamente, associação de cabos e soldados convoca paralisação salarial por 48h.',
      analisePassoAPasso: [
        '1º — Art. 142 § 3º VII CF/88: condenado a pena privativa de liberdade superior a 2 anos, o Oficial será submetido a julgamento específico pelo Tribunal competente (TJMA) para decidir sobre a perda do posto e da patente (não é efeito automático da sentença de 1º grau!).',
        '2º — Art. 142 § 3º IV CF/88: militares estaduais são proibidos de sindicalizar-se e fazer greve.',
      ],
      conclusaoBanca: 'Perda do posto de oficial exige julgamento específico no TJ (> 2 anos); greve militar é constitucionalmente proibida.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 673: O art. 125, § 4º, da Constituição não impede a perda da graduação de militar mediante procedimento administrativo.',
      'CF/88 Art. 142 § 3º IV e V: Proibição absoluta de sindicalização, greve e filiação partidária ao militar da ativa.',
    ],
    mnemonicos: [
      {
        sigla: 'OFICIAL tem POSTO (Governador) · PRAÇA tem GRADUAÇÃO (Comandante-Geral)',
        significado: 'Quem tem posto, quem tem graduação e quem confere cada um',
        aplicacao: 'Aspirante a Oficial e Cadete/Aluno-Oficial pertencem ao círculo das PRAÇAS ESPECIAIS!',
      },
    ],
    dicasProva: [
      'Alistamento e Candidatura Política do Militar (Art. 14 § 8º CF): Militar alistável é elegível; se tiver MENOS de 10 anos de serviço, afasta-se definitivamente da atividade ao registrar candidatura; se tiver MAIS de 10 anos, será agregado e, se eleito, passa automaticamente à inatividade no ato da diplomação!',
      'Uniforme: é proibido em reunião ou propaganda político-partidária. Na inatividade, só em solenidade militar e, com autorização, em cerimônia cívica, data nacional ou ato social solene (art. 103, § 1º).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A condenação criminal definitiva a mais de 2 anos de prisão não retira automaticamente o posto e a patente do oficial — exige julgamento específico pelo Tribunal competente.',
        pegadinha: 'Afirmar que o juiz de 1ª instância pode decretar diretamente a perda imediata da patente do Capitão ou Coronel na própria sentença condenatória.',
      },
      {
        certo: 'Os Aspirantes a Oficial e Alunos-Oficiais integram o círculo de Praças Especiais, e não o de Oficiais Subalternos.',
        pegadinha: 'Classificar o Aspirante a Oficial como Oficial Subalterno (Oficiais Subalternos são apenas 1º e 2º Tenentes!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos do Estatuto dos Policiais Militares do Maranhão (Lei 6.513/95) e da CF/88, o grau hierárquico do Oficial e da Praça denominam-se, respectivamente:',
        opcoes: [
          'Posto e Graduação.',
          'Graduação e Posto.',
          'Patente e Posto.',
        ],
        corretaIndex: 0,
        explicacao: 'Oficiais ocupam POSTOS (conferidos pelo Governador); Praças possuem GRADUAÇÕES (conferidas pelo Comandante-Geral).',
      },
      {
        pergunta: 'Se um Soldado PM com 6 anos de efetivo serviço registrar candidatura a cargo político-eletivo nas eleições municipais:',
        opcoes: [
          'Deverá afastar-se definitivamente da atividade policial militar.',
          'Será apenas agregado durante a campanha e retornará à ativa se perder.',
          'Fica proibido de concorrer por ser absolutamente inalistável.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 14, § 8º, I CF/88: militar com menos de 10 anos de serviço que se candidata deve afastar-se definitivamente da ativa.',
      },
    ],
  },

  'criacao-investidura-controle-13022': {
    secoesDoutrina: [
      {
        titulo: '1. Criação, Capacitação e Requisitos de Investidura (Arts. 6º a 12 Lei nº 13.022/2014)',
        conteudo:
          'O Município pode criar por LEI sua Guarda Municipal, subordinada ao CHEFE DO PODER EXECUTIVO MUNICIPAL (Prefeito — jamais vinculada a comando militar!). Limites máximos de efetivo (Art. 7º): NÃO pode exceder: (a) 0,4% da população em Municípios com até 50.000 habitantes; (b) 0,3% da população entre 50.001 e 500.000 habitantes (faixa de Imperatriz/MA!); (c) 0,2% da população nos Municípios com mais de 500.000 habitantes (em cada faixa, o teto nunca fica abaixo do teto da faixa anterior: na faixa média, pelo menos 200 guardas!).',
        pontosChave: [
          'Requisitos BÁSICOS de investidura (Art. 10): (I) Nacionalidade brasileira; (II) Gozo dos direitos políticos; (III) Quitação com obrigações militares e eleitorais; (IV) Nível MÉDIO completo de escolaridade; (V) Idade mínima de 18 ANOS; (VI) Aptidão física, mental e psicológica; (VII) Idoneidade moral comprovada por investigação social e certidões expedidas perante Poder Judiciário estadual, federal e distrital.',
          'Cargo em comissão na GMI (Art. 15 e § 1º): Os cargos em comissão das guardas municipais deverão ser providos por MEMBROS EFETIVOS DO QUADRO DE CARREIRA do órgão ou entidade (nos primeiros 4 anos de funcionamento, a guarda pode ser dirigida por profissional de fora do quadro, de preferência com experiência em segurança ou defesa social: § 1º). A lei municipal define percentual mínimo de ocupação dos cargos em todos os níveis da carreira para o sexo feminino (§ 2º) e deve garantir a progressão funcional em todos os níveis (§ 3º).',
          'Acima de 500 mil habitantes, o teto nunca fica abaixo de 1.500 guardas, que é o da faixa anterior.',
        ],
      },
      {
        titulo: '2. Controle Interno/Externo, Capacitação e Prerrogativas (Arts. 11–18 Lei 13.022/14)',
        conteudo:
          'Capacitação (Art. 11 e 12): O exercício das atribuições exige capacitação específica, com matriz curricular compatível; a matriz nacional da SENASP pode ser adaptada. Os municípios podem formar suas guardas por convênio ou consórcio. O Estado também pode manter órgão de formação por convênio, mas NÃO o mesmo que forma forças militares (Art. 12, § 3º)! Controle Interno = CORREGEDORIA própria e autônoma (OBRIGATÓRIA em guardas com efetivo SUPERIOR A 50 guardas E em TODAS as que utilizarem arma de fogo, qualquer que seja o efetivo!). Controle Externo = OUVIDORIA independente com mandato!',
        pontosChave: [
          'Prerrogativa do Art. 19: A estrutura hierárquica da Guarda Municipal NÃO pode utilizar denominação idêntica à das forças militares (proibido chamar cargos da GM de Coronel, Major, Cabo, Soldado!)!',
          'Número telefônico nacional padronizado das Guardas Municipais (Art. 17): 153! E garantia de cela separada dos demais presos antes da condenação definitiva (Art. 18)!',
          'Corregedor e ouvidor têm mandato. A perda depende de decisão da maioria absoluta da Câmara Municipal, por relevante razão de fato (art. 13, § 2º).',
          'A guarda não pode ficar sujeita a regulamento disciplinar de natureza militar (art. 14, parágrafo único).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos GMI / Imperatriz — Limites de Efetivo (0,3%), Corregedoria e Patentes',
      cenario:
        'Projeto de lei municipal de cidade com 260 mil habitantes prevê guarda municipal com 30 guardas armados sem Corregedoria própria, chefiada por Coronel PM indicado livremente sem vínculo efetivo na guarda e usando patentes de Cabo e Sargento.',
      analisePassoAPasso: [
        '1º — Art. 13, I, da Lei 13.022/14: se a guarda utilizar ARMA DE FOGO, é OBRIGATÓRIA a criação de Corregedoria própria, mesmo com efetivo abaixo de 50 guardas!',
        '2º — Art. 15: cargos de chefia/comissão devem ser providos por membros EFETIVOS do quadro da Guarda (salvo nos primeiros 4 anos de criação). Art. 19: é PROIBIDO usar denominações idênticas às patentes militares!',
      ],
      conclusaoBanca: 'Três ilegalidades diretas diante da Lei nº 13.022/2014 (falta de corregedoria com arma, chefia externa e patentes militares).',
    },
    jurisprudenciaVinculada: [
      'Lei nº 13.022/2014 Art. 13 e 15: Controle interno por corregedoria obrigatória (>50 ou armadas), ouvidoria externa e comando por efetivo de carreira.',
      'Lei nº 13.022/2014 Art. 19 e 21: Proibição de patentes militares; uniforme azul-marinho preferencial (Art. 21).',
    ],
    mnemonicos: [
      {
        sigla: 'LIMITE EFETIVO: 0,4% (<=50k) · 0,3% (50k–500k) · 0,2% (>500k)',
        significado: 'Teto populacional do Art. 7º da Lei 13.022/14',
        aplicacao: 'Imperatriz (~273 mil hab.) enquadra-se na faixa de 0,3% da população.',
      },
      {
        sigla: 'CORREGEDORIA OBRIGATÓRIA = > 50 GUARDAS OU ARMA DE FOGO',
        significado: 'Art. 13, I, da Lei nº 13.022/14',
        aplicacao: 'Guarda com apenas 15 guardas, se armada, já precisa obrigatoriamente de Corregedoria!',
      },
    ],
    dicasProva: [
      'Requisitos do Art. 10 da Lei 13.022/14 pedem Nível MÉDIO completo (lei local pode exigir superior se quiser ampliar no plano municipal, mas o mínimo nacional federal é Médio completo) e idade mínima de 18 anos!',
      'A Guarda Municipal pode atuar colaborando com a proteção de recursos hídricos e meio ambiente, patrimônio ecológico, cultural e escolar do município.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'As Guardas Municipais não podem adotar denominações hierárquicas idênticas às das forças militares (Art. 19).',
        pegadinha: 'Afirmar que a Guarda Municipal pode organizar seus efetivos nos postos de Tenente, Capitão e Major para manter a disciplina.',
      },
      {
        certo: 'Toda Guarda Municipal que utilize arma de fogo deve manter Corregedoria própria, independentemente do tamanho do efetivo.',
        pegadinha: 'Dizer que a Corregedoria só é exigida quando a Guarda Municipal tiver mais de 100 servidores armados.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Conforme o Art. 13 da Lei Federal nº 13.022/2014, a criação de órgão de controle interno (Corregedoria) é obrigatória:',
        opcoes: [
          'Nas guardas municipais com efetivo superior a 50 guardas e em todas as que utilizam arma de fogo.',
          'Apenas nas capitais dos Estados com população superior a 500 mil habitantes.',
          'Somente quando a Guarda Municipal firmar convênio de trânsito com a PRF.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 13, I, da Lei 13.022/14: > 50 servidores OU qualquer efetivo que porte arma de fogo.',
      },
      {
        pergunta: 'Qual é o número telefônico nacional padronizado pelo Art. 17 da Lei nº 13.022/2014 para atendimento das Guardas Municipais?',
        opcoes: ['153.', '190.', '191.'],
        corretaIndex: 0,
        explicacao: '153 = Guarda Municipal; 190 = PM; 191 = PRF; 197 = PC.',
      },
    ],
  },

  'porte-arma-susp-jurisprudencia-gmi': {
    secoesDoutrina: [
      {
        titulo: 'Evolução do Porte de Arma das Guardas Municipais (ADC 38 / ADIs 5538 e 5948)',
        conteudo: 'Historicamente, o art. 6º da Lei nº 10.826/2003 (Estatuto do Desarmamento) impunha restrições populacionais ao porte de arma de fogo de guardas municipais: cidades com mais de 500 mil habitantes teriam porte dentro e fora de serviço; entre 50 mil e 500 mil habitantes, apenas em serviço; abaixo de 50 mil habitantes, nenhum porte. Em fevereiro de 2021, o STF (ADI 5.538, ADI 5.948 e ADC 38, rel. Min. Alexandre de Moraes) declarou INCONSTITUCIONAL essa discriminação populacional, reconhecendo o direito ao porte de arma de fogo a TODOS os integrantes das guardas municipais, inclusive em municípios menores e fora de serviço, desde que atendidos os requisitos legais da Polícia Federal (capacitação técnica, aptidão psicológica, mecanismos de fiscalização e corregedoria/ouvidoria — art. 6º, §3º).',
        pontosChave: [
          'STF (2021): inconstitucional a limitação populacional (50 mil / 500 mil) para porte de arma de GM.',
          'Porte não é automático: depende de convênio/requisitos técnicos, psicotécnico e órgãos de controle (PF/estatuto).',
          'Limite territorial: válido nos limites do Estado da respectiva corporação, conforme regulamentação aplicável.',
          'Suspensão do porte (Lei 13.022/2014, art. 16, parágrafo único): por restrição médica, por decisão judicial ou por medida justificada do dirigente.',
        ],
      },
      {
        titulo: '2. Integração ao SUSP (Lei 13.675/18 — ADPF 995) e Poder de Polícia de Trânsito (Tema 472)',
        conteudo:
          'Duas teses vinculantes fundamentais do STF solidificam a natureza policial-municipal da Guarda: (1) ADPF 995 (2023): O STF reconheceu expressamente que as Guardas Municipais integram o SISTEMA ÚNICO DE SEGURANÇA PÚBLICA (SUSP — Lei 13.675/18) e são ÓRGÃOS DE SEGURANÇA PÚBLICA (não são meros vigilantes patrimoniais!), devendo receber recursos do FNSP; (2) Tema 472 (RE 658.570): É constitucional a atribuição às Guardas Municipais do exercício de PODER DE POLÍCIA DE TRÂNSITO, inclusive para imposição de sanções administrativas (multas de trânsito), porque a fiscalização de trânsito não é exclusiva das polícias estaduais nem dos agentes de trânsito!',
        pontosChave: [
          'Competência específica da GM (Art. 5º Lei 13.022/14): encarregada de proteger patrimônio/logradouros municipais, atuar preventivamente em grandes eventos, encaminhar à delegacia de polícia o autor de infração penal preso em flagrante (Art. 5º, XIV) e integrar conselhos de segurança.',
          'Atuação em violência doméstica (Patrulha Maria da Penha): apoia-se no Art. 5º, XVI (ações de prevenção primária à violência), em cooperação com os demais órgãos!',
          'A guarda é integrante operacional do SUSP (Lei nº 13.675/2018, art. 9º, § 2º, VII), mas isso não a autoriza a investigar no lugar da Polícia Civil.',
          'O guarda preso antes da condenação definitiva fica em cela separada (Lei nº 13.022/2014, art. 18).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos GMI — Porte de Arma em Município Pequeno & Autuação de Trânsito',
      cenario:
        'Guarda Municipal de município vizinho com 35 mil habitantes, devidamente habilitado e com Corregedoria instalada, é detido fora do expediente portando pistola institucional registrada no SINARM; em outro caso, GMI de Imperatriz lavra auto de infração de trânsito por estacionamento em guia rebaixada.',
      analisePassoAPasso: [
        '1º — STF ADC 38 / ADIs 5538 e 5948: o critério populacional do Estatuto do Desarmamento foi derrubado; o GM capacitado possui porte funcional em serviço e fora de serviço, mesmo em município < 50 mil habitantes!',
        '2º — STF Tema 472 (RE 658.570): a GMI possui plena legitimidade constitucional para exercer poder de polícia de trânsito e lavrar multas municipais!',
      ],
      conclusaoBanca: 'Porte funcional vale fora de serviço sem corte populacional (ADC 38) e GM pode autuar no trânsito (Tema 472).',
    },
    jurisprudenciaVinculada: [
      'STF ADC 38 / ADIs 5538 e 5948: Inconstitucional a restrição populacional ao porte de arma das Guardas Municipais (porte válido em serviço e de folga).',
      'STF ADPF 995: Guardas Municipais são órgãos integrantes da Segurança Pública e do SUSP.',
      'STF RE 658.570 (Tema 472): Constitucionalidade da atuação das GMs na fiscalização e aplicação de sanções de trânsito.',
    ],
    mnemonicos: [
      {
        sigla: 'ADC 38 (Porte sem limite de população) · ADPF 995 (GM é Segurança Pública) · TEMA 472 (Trânsito)',
        significado: 'Três precedentes do STF sobre as Guardas Municipais',
        aplicacao: 'Qualquer alternativa citando esses 3 julgados merece atenção: são os julgados centrais do tema.',
      },
    ],
    dicasProva: [
      'A Guarda Municipal NÃO possui atribuição de Polícia Judiciária (quem apura infrações penais e lavra IP é a Polícia Civil/PF — a GM encaminha o preso em flagrante ao delegado, isolando o local do crime!).',
      'O porte de arma institucional é válido quando o município possui convênio com a PF e mantém mecanismos de controle (Corregedoria e Ouvidoria) e treinamento anual obrigatório.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Segundo o STF (ADC 38 / ADI 5538), todas as Guardas Municipais têm direito ao porte de arma funcional, independentemente da população do município.',
        pegadinha: 'Cobrar o texto literal antigo do Art. 6º do Estatuto do Desarmamento que limitava o porte apenas a cidades com mais de 50 mil habitantes.',
      },
      {
        certo: 'A Guarda Municipal encaminha o preso em flagrante ao Delegado de Polícia e preserva o local do crime até a chegada da Polícia Civil/Perícia.',
        pegadinha: 'Afirmar que o comandante da Guarda Municipal pode instaurar Inquérito Policial ou arbitrar fiança.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No julgamento da ADC 38 e das ADIs 5538 e 5948, o Supremo Tribunal Federal decidiu sobre o porte de arma dos Guardas Municipais que:',
        opcoes: [
          'É inconstitucional a restrição baseada no número de habitantes do município, valendo o porte em serviço e fora dele cumpridos os requisitos legais.',
          'Somente municípios com mais de 500 mil habitantes podem armar suas guardas.',
          'O porte funcional é proibido fora do horário de escala de plantão.',
        ],
        corretaIndex: 0,
        explicacao: 'O STF afastou a discriminação populacional, reconhecendo porte funcional integral (inclusive fora de serviço) aos GMs capacitados.',
      },
      {
        pergunta: 'De acordo com a tese fixada pelo STF no Tema 472 (RE 658.570), é constitucional:',
        opcoes: [
          'A atribuição às Guardas Municipais do exercício do poder de polícia de trânsito, inclusive imposição de sanções administrativas.',
          'A conversão da Guarda Municipal em polícia judiciária municipal para lavratura de inquéritos.',
          'O julgamento de guardas municipais pela Justiça Militar Estadual.',
        ],
        corretaIndex: 0,
        explicacao: 'Tema 472 STF validou o exercício do poder de polícia de trânsito (inclusive aplicação de multas) pelas Guardas Municipais.',
      },
    ],
  },

  'gmi-stf-re608588-poder-policia-2025': {
    secoesDoutrina: [
      {
        titulo: 'STF RE 608.588 (Tema 656 — Fevereiro/2025): Tese Vinculante de Policiamento Urbano',
        conteudo: 'Em 20 de fevereiro de 2025, o Plenário do STF julgou o RE 608.588 (Tema 656 da Repercussão Geral, rel. Min. Luiz Fux) e fixou tese histórica delimitando o poder de polícia das Guardas Municipais: "É constitucional, no âmbito dos municípios, o exercício de ações de segurança urbana pelas guardas municipais, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos de segurança pública previstas no art. 144 da Constituição Federal e excluída qualquer atividade de polícia judiciária, sendo submetidas ao controle externo da atividade policial pelo Ministério Público, nos termos do art. 129, VII, da CF." A decisão superou a antiga visão restritiva que prendia a GM somente ao portão de prédios públicos, mas preservou rigorosamente duas travas: proibição de polícia judiciária e sujeição ao controle externo do Ministério Público.',
        pontosChave: [
          'Autorizado: ações de segurança urbana e policiamento ostensivo COMUNITÁRIO nos limites do município.',
          'Proibido: qualquer atividade de POLÍCIA JUDICIÁRIA (investigação/inquérito).',
          'Controle externo expresso: Ministério Público (art. 129, VII, CF/88) — além da Ouvidoria municipal.',
          'A lei estadual e a municipal podem definir formas de cooperação. A guarda não fica subordinada à PM nem à Polícia Civil.',
        ],
      },
      {
        titulo: '2. Busca Pessoal pela Guarda Municipal (Jurisprudência Recente STJ/STF)',
        conteudo:
          'Tema conexo: A Guarda Municipal pode realizar busca pessoal (revista — Art. 244 CPP) em flagrante delito OU diante de FUNDADA SUSPEITA diretamente vinculada às suas finalidades institucionais de proteção de bens, serviços e instalações municipais e segurança urbana (RE 608.588)! Atenção: o STJ anteriormente restringia bastante a busca pessoal pela GM fora de flagrante/patrimônio municipal, mas após a consolidação da ADPF 995 e do RE 608.588 (2025) no STF, consolidou-se que a GM realiza policiamento preventivo e ostensivo urbano — porém, continua exigindo FUNDADA SUSPEITA OBJETIVA E CONCRETA (Art. 244 CPP) e jamais invasão de domicílio sem flagrante concreto!',
        pontosChave: [
          'Mera intuição, "atitude suspeita" genérica ou denúncia anônima isolada NÃO autorizam busca pessoal nem pela PM nem pela GM!',
          'Na posse de situação clara de flagrante delito (Art. 301 CPP + RE 608.588), a GM efetua a prisão em flagrante e conduz imediatamente à Polícia Judiciária (PCMA/PF).',
          'Nervosismo isolado também não autoriza a busca.',
          'Entrada em domicílio sem mandado exige fundadas razões de flagrante, justificadas depois (Tema 280 do STF).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Atualização 2025/2026 — RE 608.588 (Tema 656 STF) na Prova da GMI',
      cenario:
        'Em patrulhamento preventivo em praça municipal de Imperatriz, equipe da GMI realiza policiamento ostensivo comunitário, sendo questionada pela defesa de um preso em flagrante sob a tese de que o Art. 144 § 8º proíbe policiamento ostensivo à GM e que o MP não exerce controle externo sobre ela.',
      analisePassoAPasso: [
        '1º — Pela tese do STF no RE 608.588 (2025), é CONSTITUCIONAL o policiamento ostensivo e comunitário urbano pelas Guardas Municipais no âmbito dos municípios.',
        '2º — Pelo mesmo RE 608.588, as Guardas Municipais submetem-se ao controle externo do Ministério Público (Art. 129, VII CF) e estão vedadas de realizar polícia judiciária.',
      ],
      conclusaoBanca: 'A tese da defesa cai por terra diante do RE 608.588/2025 (Tema 656 STF).',
    },
    jurisprudenciaVinculada: [
      'STF RE 608.588 (Tema 656 — Fev/2025): Legitimidade de policiamento ostensivo e comunitário pelas Guardas Municipais + controle externo pelo MP + proibição de polícia judiciária.',
      'STF ADPF 995 + Tema 472: Integração plena ao SUSP e exercício de poder de polícia de trânsito.',
    ],
    mnemonicos: [
      {
        sigla: 'RE 608.588 (2025): PODE Policiamento Ostensivo · NÃO PODE Polícia Judiciária · CONTROLE pelo MP',
        significado: 'Os 3 pilares da tese do Tema 656 do STF',
        aplicacao: 'Decisão de 2025 que muda a resposta de prova antiga sobre Guarda Municipal.',
      },
    ],
    dicasProva: [
      'Atente à expressão da tese do STF: "ações de segurança urbana, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos do Art. 144 e excluída atividade de polícia judiciária".',
      'Se a questão falar em "Polícia Judiciária Municipal" criada por lei municipal de Imperatriz → INCONSTITUCIONAL!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'As Guardas Municipais estão submetidas ao controle externo da atividade policial exercido pelo Ministério Público (Tema 656 STF / 2025).',
        pegadinha: 'Afirmar que o controle externo do MP (Art. 129, VII CF) recai apenas sobre a Polícia Civil e Militar, excluindo a Guarda Municipal.',
      },
      {
        certo: 'A Lei Municipal pode autorizar a Guarda Municipal a realizar policiamento ostensivo comunitário urbano sem invadir atribuições investigativas da Polícia Civil.',
        pegadinha: 'Dizer que o Art. 144 § 8º da CF reduz a Guarda Municipal exclusivamente à função de vigia noturno patrimonial estático de prédios.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Conforme tese firmada pelo STF no Tema 656 (RE 608.588, julgado em 2025), é correto afirmar sobre as Guardas Municipais:',
        opcoes: [
          'Podem exercer policiamento ostensivo e comunitário urbano, vedada polícia judiciária e sujeitando-se ao controle externo do Ministério Público.',
          'Não podem fazer policiamento ostensivo sob nenhuma hipótese nem se submetem ao controle externo do MP.',
          'Podem exercer funções completas de polícia judiciária municipal em crimes de menor potencial ofensivo.',
        ],
        corretaIndex: 0,
        explicacao: 'A tese do RE 608.588 validou o policiamento ostensivo/comunitário, manteve a vedação de polícia judiciária e submeteu ao controle externo do MP.',
      },
      {
        pergunta: 'Qual órgão exerce o controle externo da atividade policial sobre as Guardas Municipais segundo a decisão do STF no RE 608.588?',
        opcoes: ['O Ministério Público (Art. 129, VII CF).', 'O Comando Militar do Exército na região.', 'A Corregedoria da Polícia Civil estadual.'],
        corretaIndex: 0,
        explicacao: 'O controle externo da atividade policial constitucionalmente atribuído ao MP aplica-se igualmente às Guardas Municipais.',
      },
    ],
  },
};
