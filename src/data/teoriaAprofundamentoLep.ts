import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — EXECUÇÃO PENAL / LEP / POLÍCIA PENAL (5 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_LEP: Record<string, ConteudoAprofundadoTopico> = {
  'lep-orgaos-classificacao-assistencias': {
    secoesDoutrina: [
      {
        titulo: '1. Objeto da LEP (Lei nº 7.210/1984), Classificação dos Condenados e Exame Criminológico',
        conteudo:
          'A LEP tem dupla finalidade (Art. 1º): efetivar as disposições de sentença ou decisão criminal e proporcionar condições para a harmônica integração social do condenado e do internado. Aplica-se igualmente ao PRESO PROVISÓRIO e ao submetido a medida de segurança! Classificação (Art. 5º): os condenados serão classificados segundo seus antecedentes e personalidade para orientar a INDIVIDUALIZAÇÃO da execução pela Comissão Técnica de Classificação (CTC — presidida pelo diretor e composta por no mínimo 2 chefes de serviço, 1 psiquiatra, 1 psicólogo e 1 assistente social para pena privativa de liberdade).',
        pontosChave: [
          'NOVIDADE LEI Nº 14.843/2024: O EXAME CRIMINOLÓGICO voltou a ser OBRIGATÓRIO para progressão de regime (Art. 112, § 1º LEP)! Atenção se a banca opuser a redação nova de 2024 (exame criminológico obrigatório para progressão) vs Súmula 439 STJ antiga (que dizia facultativo mediante decisão motivada)!',
          'Identificação do perfil genético (Art. 9º-A LEP, redação da Lei nº 15.295/2025): OBRIGATÓRIA para todo condenado a reclusão em regime inicial fechado, no ingresso no presídio, por extração de DNA indolor. A redação antiga listava crimes, e a banca pode usá-la como erro. A recusa configura FALTA GRAVE (§ 8º).',
          'A amostra de DNA só serve para identificação. É proibida a fenotipagem (art. 9º-A, § 5º).',
        ],
      },
      {
        titulo: '2. Estabelecimentos Penais (Penitenciária, Colônia, Casa do Albergado, Cadeia Pública)',
        conteudo:
          'Cada regime ou situação exige estabelecimento específico na LEP: (1) PENITENCIÁRIA (Arts. 87–90): destinada ao condenado à pena de reclusão em REGIME FECHADO (cela individual com área mínima de 6m², aparelho sanitário e lavatório!); (2) COLÔNIA AGRÍCOLA, INDUSTRIAL OU SIMILAR (Arts. 91–92): destinada ao cumprimento da pena em REGIME SEMIABERTO; (3) CASA DO ALBERGADO (Arts. 93–95): destinada ao REGIME ABERTO e à pena de limitação de fim de semana (sem obstáculos físicos contra fuga!); (4) CADEIA PÚBLICA (Arts. 102–104): destinada ao recolhimento de PRESOS PROVISÓRIOS; (5) Hospital de Custódia e Tratamento Psiquiátrico: inimputáveis em medida de segurança.',
        pontosChave: [
          'Mulheres e maiores de 60 anos serão recolhidos a estabelecimento próprio adequado à sua condição pessoal (Art. 82, § 1º). A penitenciária de mulheres deve contar exclusivamente com agentes do sexo feminino na segurança de suas dependências internas (Art. 77, § 2º).',
          'Súmula Vinculante 56 STF: A falta de estabelecimento penal adequado NÃO autoriza a manutenção do condenado em regime prisional mais gravoso (soluções: saída antecipada, liberdade eletrônica monitorada ou prisão domiciliar!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos de Polícia Penal — Súmula Vinculante 56 STF & Recusa de Perfil Genético',
      cenario:
        'Condenado ao regime semiaberto é mantido em presídio fechado por falta de vagas em colônia agrícola; outro condenado por estupro recusa-se a fornecer amostra de saliva para extração de DNA.',
      analisePassoAPasso: [
        '1º — Pela Súmula Vinculante 56 do STF, é proibido manter o preso em regime mais gravoso (fechado) por omissão estrutural do Estado em ofertar vaga no semiaberto.',
        '2º — Pelo Art. 9º-A, § 8º da LEP, a recusa do condenado elegível em submeter-se à identificação do perfil genético constitui FALTA GRAVE.',
      ],
      conclusaoBanca: 'SV 56 proíbe regime mais gravoso por falta de vaga; recusa ao banco de DNA configura falta grave.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 56: Falta de estabelecimento adequado não permite manutenção em regime mais gravoso.',
      'Lei nº 14.843/2024 (Art. 112 § 1º LEP): Exige exame criminológico como condição para aferição do requisito subjetivo na progressão de regime.',
      'LEP, art. 9º-A (redação da Lei 15.295/2025): a coleta de DNA alcança todo condenado à pena de reclusão em regime inicial fechado, no ingresso no presídio. A constitucionalidade é discutida no STF (Tema 905, RE 973.837): confira o andamento antes da prova.',
    ],
    mnemonicos: [
      {
        sigla: 'FECHADO = Penitenciária · SEMIABERTO = Colônia · ABERTO = Casa do Albergado · PROVISÓRIO = Cadeia Pública',
        significado: 'Correspondência exata dos estabelecimentos penais da LEP',
        aplicacao: 'Preso provisório fica em Cadeia Pública (e jamais misturado com condenados definitivos — Art. 84 LEP).',
      },
    ],
    dicasProva: [
      'Centro de Observação Criminológica (Art. 96 LEP): realiza os exames gerais e o criminológico cujos resultados são encaminhados à CTC.',
      'Prisão Domiciliar na LEP (Art. 117): exclusiva de condenado em REGIME ABERTO que seja > 70 anos, acometido de doença grave, gestante ou com filho menor/deficiente físico ou mental (para preso provisório aplicam-se as regras do Art. 318 do CPP!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A LEP aplica-se também ao preso provisório e ao submetido à medida de segurança.',
        pegadinha: 'Afirmar que a Lei de Execução Penal se aplica exclusivamente aos condenados com sentença penal transitada em julgado.',
      },
      {
        certo: 'A Cadeia Pública destina-se ao recolhimento de presos provisórios, devendo ficar situada próximo ao centro urbano.',
        pegadinha: 'Trocar Cadeia Pública por Casa do Albergado (Casa do Albergado é para o regime aberto definitivo e limitação de fim de semana!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos da Lei de Execução Penal, qual estabelecimento se destina especificamente ao cumprimento de pena em regime ABERTO e de limitação de fim de semana?',
        opcoes: ['Casa do Albergado.', 'Colônia Agrícola, Industrial ou Similar.', 'Cadeia Pública.'],
        corretaIndex: 0,
        explicacao: 'Art. 93 LEP: Casa do Albergado = regime aberto e limitação de fim de semana; Colônia = semiaberto; Cadeia Pública = preso provisório.',
      },
      {
        pergunta: 'Conforme o Art. 9º-A da LEP, a recusa do condenado a reclusão em regime inicial fechado em submeter-se à identificação do perfil genético (DNA):',
        opcoes: [
          'Constitui falta grave na execução penal.',
          'É direito constitucional absoluto ao silêncio sem qualquer consequência disciplinar.',
          'Autoriza apenas advertência verbal reservada pela CTC.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 9º-A, § 8º da LEP: a recusa à identificação do perfil genético configura falta grave.',
      },
    ],
  },

  'policia-penal-ma-federal-mandela': {
    secoesDoutrina: [
      {
        titulo: 'EC nº 104/2019 e Regime Constitucional das Polícias Penais',
        conteudo: 'A Emenda Constitucional nº 104/2019 acrescentou o inciso VI ao caput e o §5º-A ao art. 144 da CF/88, criando as Polícias Penais federal, estaduais e distrital, vinculadas ao órgão administrador do sistema penal da respectiva unidade federativa. Cabem a elas a custódia, a ordem e disciplina e a segurança dos estabelecimentos penais, na redação da EC nº 142/2026. O preenchimento dos quadros dá-se exclusivamente por concurso público ou pela transformação dos cargos isolados/carreiras dos atuais agentes penitenciários equivalentes — sendo inconstitucional a absorção de cargos meramente administrativos ou terceirizados. As polícias penais são órgãos de segurança pública de natureza civil, com direito à aposentadoria especial (EC 103/2019) e porte de arma institucional.',
        pontosChave: [
          'EC 104/2019: incluiu a Polícia Penal no art. 144, VI, CF/88 (§5º-A).',
          'Vinculação: órgão administrador do sistema penal (ex.: SEAP no Maranhão, SENAPPEN na União).',
          'Ingresso: concurso público OU transformação dos cargos equivalentes de agentes penitenciários.',
          'Diretor de estabelecimento penal (LEP, art. 75): diploma superior em Direito, Psicologia, Ciências Sociais, Pedagogia ou Serviços Sociais, experiência administrativa na área, idoneidade moral e aptidão para a função.',
          'Atividades do cargo: custódia, escolta, inteligência penitenciária e prevenção de motins e fugas.',
        ],
      },
      {
        titulo: '2. Direitos dos Presos (Art. 41 LEP) & Deveres Disciplinares (Art. 39 LEP)',
        conteudo:
          'Art. 41 da LEP (Direitos do Preso): alimentação suficiente e vestuário; atribuição de trabalho e remuneração; previdência social; constituição de pecúlio; proporcionalidade na distribuição do tempo para trabalho, descanso e recreação; exercício de atividades profissionais, intelectuais, artísticas e desportivas; assistência material, à saúde, jurídica, educacional, social e religiosa; proteção contra qualquer forma de sensacionalismo; entrevista pessoal e reservada com advogado; visita do cônjuge/companheiro/parentes/amigos; chamamento nominal (jamais por número ou apelido humilhante!); igualdade de tratamento salvo exigências da individualização; representação e petição a qualquer autoridade!',
        pontosChave: [
          'Direitos que podem ser suspensos ou restringidos (art. 41, § 1º, da LEP): apenas os dos incisos V (proporcionalidade do tempo), X (visita) e XV (contato com o mundo exterior). Desde a Lei nº 14.994/2024, a decisão é do JUIZ da execução penal, por ato motivado. Antes, cabia ao diretor do estabelecimento.',
          'O condenado por crime contra a mulher por razões da condição do sexo feminino não tem direito à visita íntima ou conjugal (art. 41, § 2º).',
          'Deveres do Preso (Art. 39 LEP): comportamento disciplinado, obediência ao servidor e respeito, urbanidade, conduta oposta a movimentos de fuga ou subversão, execução do trabalho/tarefas e higiene pessoal/conservação da cela.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Quem pode suspender visitas e correspondência (art. 41, § 1º, da LEP)',
      cenario:
        'Depois de uma rebelião controlada, o diretor de um presídio estadual suspende, por conta própria, as visitas por 15 dias e a correspondência escrita. Também impede um preso de conversar reservadamente com seu advogado.',
      analisePassoAPasso: [
        '1º — Visita (inciso X) e correspondência (inciso XV) podem ser suspensas ou restringidas, mas a decisão motivada é do juiz da execução penal (art. 41, § 1º, na redação da Lei nº 14.994/2024). O diretor deve pedir ao juiz.',
        '2º — A entrevista pessoal e reservada com o advogado (inciso IX) não está entre os direitos que podem ser suspensos. Nem o diretor nem o juiz podem retirá-la com base no § 1º.',
      ],
      conclusaoBanca: 'Só os direitos dos incisos V, X e XV podem ser suspensos ou restringidos, e quem decide é o juiz da execução penal. O acesso ao advogado fica fora dessa regra.',
    },
    jurisprudenciaVinculada: [
      'CF/88 Art. 144 § 5º-A (EC 104/19): Polícia Penal cuida da custódia, da ordem e disciplina e da segurança dos estabelecimentos penais (redação da EC 142/2026) e é vinculada ao órgão administrador do sistema penal.',
      'LEP, art. 41, § 1º (redação da Lei nº 14.994/2024): os direitos dos incisos V, X e XV podem ser suspensos ou restringidos por ato motivado do juiz da execução penal.',
    ],
    mnemonicos: [
      {
        sigla: 'O JUIZ SUSPENDE = V · X · XV (Tempo · Visita · Mundo exterior)',
        significado: 'Únicos direitos do art. 41 da LEP que podem ser suspensos ou restringidos, por ato motivado do juiz da execução',
        aplicacao: 'Alimentação, saúde, chamamento nominal, petição e entrevista com advogado ficam fora da lista. Prova antiga pode trazer "diretor": era a redação anterior à Lei nº 14.994/2024.',
      },
    ],
    dicasProva: [
      'O preso tem direito ao chamamento nominal (Art. 41, XI LEP) — chamá-lo pelo número de prontuário ou alcunha viola expressamente a lei!',
      'A Polícia Penal exerce a segurança dos estabelecimentos penais; a apuração de crimes cometidos no interior do presídio (polícia judiciária) continua sendo atribuição da Polícia Civil (ou PF em presídio federal).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A EC 104/2019 proibiu o provimento de cargos de policial penal por contratação temporária ou ascensão sem concurso público específico.',
        pegadinha: 'Afirmar que policiais militares da reserva podem ingressar automaticamente na carreira efetiva da Polícia Penal sem concurso.',
      },
      {
        certo: 'A suspensão de visitas e de correspondência cabe ao juiz da execução penal, por ato motivado (art. 41, § 1º, da LEP).',
        pegadinha: 'Dizer que o diretor do presídio pode suspender as visitas por ato próprio. Essa era a regra antes da Lei nº 14.994/2024.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Pelo art. 41, § 1º, da LEP, quais direitos do preso podem ser suspensos ou restringidos por ato motivado do juiz da execução penal?',
        opcoes: [
          'Proporcionalidade na distribuição do tempo, visita de familiares/amigos e contato com o mundo exterior.',
          'Entrevista reservada com advogado e alimentação suficiente.',
          'Assistência à saúde, religiosa e chamamento nominal.',
        ],
        corretaIndex: 0,
        explicacao: 'A lei cita só os incisos V, X e XV: distribuição do tempo, visitas e contato com o mundo exterior. Desde a Lei nº 14.994/2024, a decisão é do juiz da execução, e não do diretor.',
      },
      {
        pergunta: 'Segundo a Emenda Constitucional nº 104/2019, a Polícia Penal vincula-se:',
        opcoes: [
          'Ao órgão administrador do sistema penal da unidade federativa a que pertence.',
          'Exclusivamente ao Poder Judiciário Estadual (Vara de Execuções Penais).',
          'Ao comando operacional do Corpo de Bombeiros Militar.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 144, § 5º-A da CF: vincula-se ao órgão administrador do sistema penal do respectivo ente federado.',
      },
    ],
  },

  'lep-assistencias-trabalho-remicao': {
    secoesDoutrina: [
      {
        titulo: '1. As assistências da LEP, trabalho interno e externo e remuneração',
        conteudo:
          'A assistência ao preso e ao internado é de seis tipos: material, à saúde, jurídica, educacional, social e religiosa (art. 11 da LEP). Ela se estende ao EGRESSO: quem foi liberado definitivamente, por 1 ano a contar da saída, e o liberado condicional, durante o período de prova (art. 26). Sobre o TRABALHO DO PRESO (Arts. 28 a 37): é DEVER social e condição de dignidade humana; NÃO está sujeito ao regime da CLT! Jornada de trabalho: mínima de 6 horas e máxima de 8 horas diárias, com descanso nos domingos e feriados. Remuneração: NÃO pode ser inferior a 3/4 (75%) do salário mínimo!',
        pontosChave: [
          'Obrigatoriedade do trabalho: É OBRIGATÓRIO para o condenado definitivo à pena privativa de liberdade (a recusa injustificada ao trabalho imposto é FALTA GRAVE — Art. 50, VI LEP!), mas é FACULTATIVO para o preso PROVISÓRIO e para o condenado por crime POLÍTICO!',
          'Trabalho EXTERNO (Art. 36–37): admitido para regime FECHADO somente em serviço/obra pública (limitado a 10% do total de empregados na obra!) após cumprimento mínimo de 1/6 DA PENA, aptidão e disciplina!',
        ],
      },
      {
        titulo: '2. Remição da Pena pelo Trabalho, Estudo e Leitura (Art. 126 LEP & Súmulas STJ)',
        conteudo:
          'Cálculo: (1) Pelo TRABALHO (exclusivo de regimes FECHADO e SEMIABERTO): 3 DIAS de trabalho = 1 DIA de pena remido! (2) Pelo ESTUDO (todos os regimes — fechado, semiaberto, aberto e livramento condicional!): 12 HORAS de frequência escolar (divididas no mínimo em 3 dias!) = 1 DIA de pena remido! (3) Bônus de Conclusão (Art. 126 § 5º): o tempo remido por estudo será ACRESCIDO DE 1/3 no caso de conclusão do ensino fundamental, médio ou superior durante o cumprimento da pena (certificada pelo órgão educacional competente)!',
        pontosChave: [
          'Acidente de trabalho ou impossibilidade médica: se o preso que vinha trabalhando ou estudando ficar impossibilitado por ACIDENTE, CONTINUARÁ a se beneficiar da remição (Art. 126, § 4º LEP)!',
          'Perda de dias remidos por falta grave (Art. 127 LEP): em caso de FALTA GRAVE, o juiz PODERÁ revogar ATÉ 1/3 (um terço!) do tempo remido (a perda já não é total: a Lei nº 12.433/2011 fixou o limite de 1/3), recomeçando a contagem a partir da data da infração!',
          'Prisão domiciliar: cumprir a pena em casa não impede a remição (Art. 126, § 9º, incluído pela Lei nº 15.402/2026).',
          'Remição pela LEITURA (Resolução CNJ 391/2021): cada obra literária lida com resenha aprovada permite remir 4 dias de pena (máximo de 12 obras/48 dias por ano)! Súmula 562 STJ: é possível a remição de parte do tempo de execução da pena quando o condenado, em regime fechado ou semiaberto, desempenha atividade laborativa, ainda que extramuros.',
          'Não há remição ficta só porque o Estado deixou de oferecer trabalho.',
          'No regime fechado, o trabalho para entidade privada depende do consentimento expresso do preso (art. 36, § 3º).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos de Cálculo na LEP — Trabalho + Estudo + Falta Grave',
      cenario:
        'Preso no regime semiaberto trabalha 18 dias regulares no mês e também frequenta aulas por 36 horas distribuídas em 9 dias; posteriormente pratica falta grave tendo 60 dias já remidos.',
      analisePassoAPasso: [
        '1º — Trabalho e estudo podem se CUMULAR (Art. 126 § 3º LEP): 18 / 3 = 6 dias (trabalho) + 36 / 12 = 3 dias (estudo) = 9 dias remidos!',
        '2º — Pela falta grave (Art. 127), o juiz pode revogar no MÁXIMO até 1/3 de 60 dias (ou seja, até 20 dias remidos), jamais os 60 dias inteiros.',
      ],
      conclusaoBanca: 'Remição por trabalho e estudo acumulam no mesmo dia; perda máxima por falta grave é de até 1/3.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 341: A frequência a curso de ensino formal é causa de remição de parte do tempo de execução de pena sob regime fechado ou semiaberto (hoje também aberto e livramento condicional pela Lei 12.433/11!).',
      'LEP, arts. 127 e 128: Revogação de até 1/3 dos dias remidos por falta grave; remição computada como pena cumprida para TODOS os efeitos (inclusive progressão e livramento!).',
    ],
    mnemonicos: [
      {
        sigla: 'TRABALHO = 3 dias → 1 dia (só Fechado/Semiaberto) · ESTUDO = 12h (mín. 3d) → 1 dia (Todos)',
        significado: 'Regras aritméticas exatas do Art. 126 da LEP',
        aplicacao: 'Trabalho e estudo no mesmo dia somam juntos se houver compatibilidade de horários!',
      },
      {
        sigla: 'CONCLUIU ENSINO = +1/3 · FALTA GRAVE = PERDE ATÉ 1/3 · SALÁRIO >= 3/4 SM',
        significado: 'Três frações vitais da LEP',
        aplicacao: 'Decore: conclusão (+1/3), perda por falta (até 1/3), remuneração mínima (>= 3/4 do salário mínimo).',
      },
    ],
    dicasProva: [
      'Os dias remidos são considerados como PENA EFETIVAMENTE CUMPRIDA para todos os efeitos legais (Art. 128 LEP) — ou seja, somam-se ao tempo cumprido para alcançar a fração/percentual de progressão!',
      'Preso no regime ABERTO ou em Livramento Condicional NÃO pode remir pena pelo trabalho (pois trabalhar já é condição obrigatória do regime aberto!), mas PODE remir pelo ESTUDO!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O trabalho do preso não está sujeito ao regime da Consolidação das Leis do Trabalho (CLT) e sua remuneração não pode ser inferior a 3/4 do salário mínimo.',
        pegadinha: 'Afirmar que o trabalho interno carcerário gera vínculo empregatício celetista com direito a FGTS e piso salarial integral de 1 salário mínimo.',
      },
      {
        certo: 'Cometida falta grave, o juiz pode revogar no máximo até 1/3 do tempo remido até então.',
        pegadinha: 'Dizer que o condenado perde integralmente (100%) todos os dias remidos por ocasião da falta grave.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'De acordo com o Art. 126 da LEP, a remição da pena pelo ESTUDO dá-se na razão de:',
        opcoes: [
          '1 dia de pena a cada 12 horas de frequência escolar, divididas no mínimo em 3 dias.',
          '1 dia de pena a cada 8 horas de estudo concentradas em 1 único dia.',
          '1 dia de pena a cada 3 dias de trabalho ou estudo exclusivamente no regime fechado.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 126, § 1º, I LEP: 12 horas de frequência escolar divididas em no mínimo 3 dias = 1 dia de pena.',
      },
      {
        pergunta: 'Para qual categoria de presos o trabalho prisional interno NÃO é obrigatório segundo o Art. 31 e Art. 200 da LEP?',
        opcoes: [
          'Preso provisório e condenado por crime político.',
          'Condenado definitivo em regime fechado por crime sem violência.',
          'Condenado definitivo ao regime semiaberto.',
        ],
        corretaIndex: 0,
        explicacao: 'Ao preso provisório o trabalho é facultativo (só pode ser executado no interior do estabelecimento); condenado por crime político não está obrigado ao trabalho.',
      },
    ],
  },

  'lep-faltas-graves-rdd-sancoes': {
    secoesDoutrina: [
      {
        titulo: '1. Faltas Graves (Art. 50 e 52 LEP) — Rol Taxativo e Reserva Legal',
        conteudo:
          'Pelo princípio da legalidade disciplinar (Art. 45 LEP), NÃO há falta nem sanção disciplinar sem expressa e anterior previsão em lei ou regulamento! As faltas LEVES e MÉDIAS são definidas pela legislação local (estadual); já as FALTAS GRAVES são definidas TAXATIVAMENTE na Lei Federal (Art. 50 da LEP)! Comete falta grave o condenado à pena privativa de liberdade que: (I) incitar ou participar de movimento para subverter a ordem ou a disciplina; (II) fugir; (III) possuir, indevidamente, instrumento capaz de ofender a integridade física de outrem; (IV) provocar acidente de trabalho; (V) descumprir, no regime aberto, as condições impostas; (VI) inobservar deveres previstos nos incisos II e V do art. 39 (obediência e trabalho); (VII) TIVER EM SUA POSSE, UTILIZAR OU FORNECER APARELHO TELEFÔNICO, DE RÁDIO OU SIMILAR que permita comunicação com outros presos ou ambiente externo! (VIII) recusar submeter-se ao procedimento de identificação do perfil genético; (IX) aproximar-se da casa ou do trabalho da vítima de violência doméstica, havendo medida protetiva (incluído pela Lei nº 15.410/2026). O art. 52 completa a lista: praticar fato previsto como crime doloso também é falta grave.',
        pontosChave: [
          'Súmula 533 STJ (ESSENCIAL!): Para o reconhecimento da prática de falta disciplinar no âmbito da execução penal, é IMPRESCINDÍVEL a instauração de PROCEDIMENTO ADMINISTRATIVO DISCIPLINAR (PAD) pelo diretor do estabelecimento prisional, assegurado o direito de defesa a ser realizado por advogado constituído ou defensor público nomeado!',
          'Súmula 534 STJ e Súmula 441 STJ: A falta grave INTERROMPE a contagem do prazo para concessão de progressão de regime (Art. 112 § 6º LEP — reinicia a contagem sobre a PENA RESTANTE!), MAS a falta grave NÃO interrompe o prazo para LIVRAMENTO CONDICIONAL (Súmula 441 STJ), nem para comutação/indulto (Súmula 535 STJ)!',
        ],
      },
      {
        titulo: '2. Regime Disciplinar Diferenciado — RDD (Art. 52 LEP pós-Pacote Anticrime) & Sanções',
        conteudo:
          'Sanções disciplinares (Art. 53 LEP): Advertência verbal; Repreensão; Suspensão ou restrição de direitos (máximo 30 dias — Art. 58); Isolamento na própria cela ou local adequado (máximo 30 dias!); Inclusão no Regime Disciplinar Diferenciado (RDD). O RDD (Art. 52, reformado pela Lei 13.964/19) tem regras próprias: (1) Duração máxima de ATÉ 2 ANOS, sem prejuízo de repetição por nova falta grave da mesma espécie; (2) Cela INDIVIDUAL; (3) Visitas QUINZENAIS de 2 pessoas por vez por 2 horas (sem contato físico, em instalação que impeça a passagem de objetos); (4) Banho de sol diário de 2 HORAS em grupos de até 4 presos sem ligação com a mesma ORCRIM; (5) Monitoramento de áudio/vídeo das entrevistas (salvo com advogado) e fiscalização do conteúdo da correspondência!',
        pontosChave: [
          'Quem decreta o RDD? EXCLUSIVAMENTE O JUIZ DA EXECUÇÃO PENAL (nunca o diretor do presídio!), mediante requerimento circunstanciado do diretor ou outra autoridade administrativa, com oitiva prévia do MP e defesa!',
          'Isolamento preventivo pelo diretor do estabelecimento: o diretor pode determinar o isolamento preventivo do faltoso por no MÁXIMO 10 DIAS (computado no período de isolamento eventual); inclusão preventiva no RDD cabe somente à autoridade judicial!',
          'Tentativa de falta disciplinar pune-se com a sanção correspondente à falta consumada (Art. 49, parágrafo único LEP)!',
          'São proibidas a sanção coletiva e a que coloque em perigo a integridade do condenado (art. 45).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos de Polícia Penal — Celular na Cela, Súmula 533 STJ e RDD Pós-2019',
      cenario:
        'Policial penal encontra chip e bateria de celular escondidos no colchão de um preso; diretor pune o preso sem instaurar PAD e pede a inclusão no RDD por 3 anos.',
      analisePassoAPasso: [
        '1º — Possuir celular OU seus componentes essenciais (chip/placa/bateria, segundo o STJ!) configura falta grave do Art. 50, VII — e a tentativa pune-se com a mesma pena da consumada!',
        '2º — Pela Súmula 533 do STJ, a falta grave exige PAD com advogado ou defensor público. O STF (Tema 941) admite que a audiência de justificação, com defensor e Ministério Público, supra a falta do PAD. A duração do RDD é de até 2 ANOS, com prorrogação por períodos de 1 ano se o risco ou o vínculo com o grupo criminoso persistir.',
      ],
      conclusaoBanca: 'Chip/bateria = falta grave; PAD com defesa técnica é obrigatório (Súmula 533 STJ); RDD = até 2 anos por decisão judicial.',
    },
    jurisprudenciaVinculada: [
      'STJ, Súmula 533: PAD com advogado ou defensor público para reconhecer falta grave. STF, Tema 941: a audiência de justificação, com defensor e Ministério Público, supre a falta do PAD.',
      'STJ Súmula 441 e Súmula 535: Falta grave NÃO interrompe o prazo para livramento condicional nem para indulto/comutação.',
      'STJ Jurisprudência: Posse de componente essencial de celular (como chip ou bateria) caracteriza a falta grave do Art. 50, VII.',
    ],
    mnemonicos: [
      {
        sigla: 'RDD PÓS-2019: 2 ANOS · 2 HORAS VISITA (Quinzenal, 2 pessoas) · 2 HORAS SOL (até 4 presos)',
        significado: 'Parâmetros numéricos do Art. 52 da LEP (Pacote Anticrime)',
        aplicacao: 'Antigamente eram 360 dias de RDD; hoje o máximo inicial é de ATÉ 2 ANOS!',
      },
      {
        sigla: 'FALTA GRAVE INTERROMPE: Progressão · NÃO INTERROMPE: Livramento (441) e Indulto (535)',
        significado: 'Efeitos executórios da falta grave no STJ',
        aplicacao: 'Cuidado também com a Súmula 526 STJ: falta grave pode ser reconhecida mesmo antes da sentença penal por novo crime doloso!',
      },
    ],
    dicasProva: [
      'Súmula 526 STJ: O reconhecimento de falta grave decorrente do cometimento de fato definido como crime doloso no cumprimento da pena prescinde do trânsito em julgado da sentença penal condenatória no processo penal instaurado para apuração do fato.',
      'É vedada a aplicação de isolamento preventivo por mais de 10 dias sem autorização judicial (o isolamento sancionatório máximo aplicado pelo diretor é de 30 dias — Art. 58).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A inclusão do preso no Regime Disciplinar Diferenciado (RDD) exige prévia decisão judicial fundamentada.',
        pegadinha: 'Afirmar que o diretor do presídio ou o Secretário de Administração Penitenciária pode decretar diretamente a inclusão definitiva do preso no RDD.',
      },
      {
        certo: 'Na LEP, a tentativa de falta disciplinar pune-se exatamente com a sanção correspondente à falta consumada (Art. 49 § único).',
        pegadinha: 'Aplicar redução de pena de 1/3 a 2/3 do Código Penal à tentativa de fuga no âmbito disciplinar prisional.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Conforme o Art. 52 da LEP (redação do Pacote Anticrime), a inclusão no Regime Disciplinar Diferenciado (RDD) tem duração máxima inicial de:',
        opcoes: ['Até 2 anos.', 'Até 360 dias.', 'Até 5 anos improrrogáveis.'],
        corretaIndex: 0,
        explicacao: 'A Lei 13.964/19 elevou o prazo do RDD de 360 dias para até 2 anos (repetível por nova falta ou manutenção do risco na liderança de ORCRIM).',
      },
      {
        pergunta: 'Para que o juiz da execução reconheça falta disciplinar grave praticada no presídio, a Súmula 533 do STJ exige como requisito imprescindível:',
        opcoes: [
          'Instauração de Procedimento Administrativo Disciplinar (PAD) com defesa técnica por advogado ou Defensor Público.',
          'Confissão extrajudicial na presença de dois policiais penais, dispensando o PAD.',
          'Condenação criminal definitiva com trânsito em julgado quando a falta configurar crime.',
        ],
        corretaIndex: 0,
        explicacao: 'Súmula 533 STJ: PAD com defesa técnica é indispensável (diferente do PAD estatutário comum da SV 5, aqui exige advogado ou defensor!).',
      },
    ],
  },

  'lep-orgaos-execucao-incidentes': {
    secoesDoutrina: [
      {
        titulo: '1. Os 8 Órgãos da Execução Penal (Art. 61 LEP) & Competência do Juiz da Execução',
        conteudo:
          'O Art. 61 da LEP enumera TAXATIVAMENTE os 8 Órgãos da Execução Penal: (I) Conselho Nacional de Política Criminal e Penitenciária (CNPCP); (II) Juízo da Execução; (III) Ministério Público; (IV) Conselho Penitenciário; (V) Departamentos Penitenciários (DEPEN/SENAPPEN e estaduais); (VI) Patronato; (VII) Conselho da Comunidade; (VIII) DEFENSORIA PÚBLICA! (Inserida posteriormente pela Lei 12.313/2010 — atenção: POLÍCIA CIVIL e OAB NÃO estão nesse rol literal do Art. 61!).',
        pontosChave: [
          'Súmula 192 STJ: Compete ao Juízo das Execuções Penais do ESTADO a execução das penas impostas a sentenciados pela Justiça Federal, Militar ou Eleitoral, quando recolhidos a estabelecimentos sujeitos à administração ESTADUAL!',
          'Competência privativa do Juiz da Execução (Art. 66 LEP): aplicar lei posterior mais benigna (Súmula 611 STF), somar ou unificar penas, declarar extinta a punibilidade, autorizar saídas temporárias, progressão/regressão de regime, remição, detração e conversão de penas!',
          'A Polícia Penal não está na lista do art. 61: é órgão de segurança pública (CF, art. 144, VI).',
          'Súmula 716 do STF: cabe progressão de regime antes do trânsito em julgado. Súmula 717: a prisão especial não impede a progressão.',
          'Recurso contra decisão do juiz da execução: agravo (LEP, art. 197), em 5 dias (Súmula 700 do STF), sem efeito suspensivo.',
        ],
      },
      {
        titulo: '2. Saída Temporária (Lei nº 14.843/2024!), Permissão de Saída, Agravo em Execução e Incidentes',
        conteudo:
          'DIFERENÇA CENTRAL + ATUALIZAÇÃO 2024: (1) PERMISSÃO DE SAÍDA (Art. 120 LEP): concedida pelo DIRETOR DO ESTABELECIMENTO, COM ESCOLTA, aos condenados do FECHADO, SEMIABERTO e aos PRESOS PROVISÓRIOS, em caso de falecimento/doença grave de cônjuge/pais/filhos/irmãos ou necessidade de tratamento médico! (2) SAÍDA TEMPORÁRIA ("Saidinha" — Arts. 122–125 LEP, ALTERADA PELA LEI Nº 14.843/2024!): exclusiva do REGIME SEMIABERTO, concedida pelo JUIZ, SEM vigilância direta (pode ter tornozeleira eletrônica); PÓS-2024, NÃO É MAIS CABÍVEL visita à família ou participação em atividades sociais fora — a Lei 14.843/24 RESTRINGIU a saída temporária APENAS para frequência a curso supletivo profissionalizante, ensino médio ou superior na comarca do Juízo da Execução (e PROIBIU qualquer saída temporária a condenados por crime hediondo ou com violência/grave ameaça à pessoa!).',
        pontosChave: [
          'Recurso cabível contra TODAS as decisões proferidas pelo Juiz da Execução Penal: AGRAVO EM EXECUÇÃO (Art. 197 LEP), sem efeito suspensivo em regra, no PRAZO DE 5 DIAS (Súmula 700 STF!) seguindo o rito do RESE!',
          'Transferência de preso perigoso para presídio federal (Lei 11.671/08): prazo de até 3 ANOS, renovável por iguais períodos, exigindo decisão judicial motivada!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Atualização 2024/2026 — Saída Temporária (Lei 14.843/24) vs Permissão de Saída & Súmula 700 STF',
      cenario:
        'Preso condenado por roubo com grave ameaça no regime semiaberto requer saída temporária de 7 dias para visitar a família no Natal; o juiz nega e a defesa recorre após 8 dias com recurso de Apelação.',
      analisePassoAPasso: [
        '1º — Pela Lei nº 14.843/2024, condenado por crime com violência ou grave ameaça (ou hediondo) NÃO tem direito à saída temporária — e a própria visita à família foi revogada do Art. 122!',
        '2º — Contra decisão do Juízo da Execução cabe AGRAVO EM EXECUÇÃO (Art. 197 LEP) no prazo de 5 DIAS (Súmula 700 STF), logo o recurso interposto no 8º dia é intempestivo!',
      ],
      conclusaoBanca: 'Lei 14.843/24 restringiu severamente a saída temporária; Agravo em Execução tem prazo de 5 dias.',
    },
    jurisprudenciaVinculada: [
      'Lei nº 14.843/2024 (Art. 122 LEP): Revogou saída temporária para visita familiar/convívio social e vedou saída temporária a condenados por crimes hediondos ou com violência/grave ameaça.',
      'STF Súmula 700: É de cinco dias o prazo para interposição de agravo contra decisão do juiz da execução penal.',
      'STJ Súmula 192: Juízo das Execuções Estadual executa pena de condenado federal recolhido em presídio estadual.',
    ],
    mnemonicos: [
      {
        sigla: 'PERMISSÃO DE SAÍDA = Diretor + Com Escolta + Fechado/Semi/Provisório · SAÍDA TEMPORÁRIA = Juiz + Sem Escolta + Só Semiaberto (Estudo)',
        significado: 'Arts. 120 vs 122 da LEP pós-Lei 14.843/24',
        aplicacao: 'Não confunda: falecimento de mãe dá direito a Permissão de Saída com escolta concedida pelo diretor!',
      },
    ],
    dicasProva: [
      'A Súmula 611 do STF assegura que, após o trânsito em julgado da condenação, cabe ao Juízo das Execuções aplicar a lei penal mais benigna (abolitio criminis ou novatio legis in mellius).',
      'O Conselho da Comunidade deve existir em cada comarca (composto no mínimo por representante de associação comercial/industrial, advogado indicado pela OAB, Defensor Público e assistente social)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A permissão de saída do art. 120 continua em vigor: em caso de morte ou doença grave de familiar próximo, alcança também o preso provisório e o condenado em regime fechado, com escolta.',
        pegadinha: 'Afirmar que a Permissão de Saída do Art. 120 foi revogada em 2024 (a Lei 14.843/24 alterou a Saída Temporária do Art. 122, mantendo intacta a Permissão de Saída por doença/óbito familiar!).',
      },
      {
        certo: 'O prazo do Agravo em Execução Penal (Art. 197 LEP) é de 5 dias (Súmula 700 STF).',
        pegadinha: 'Dizer que o prazo do Agravo em Execução é de 10 dias ou 15 dias como no processo civil.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Após a alteração promovida pela Lei nº 14.843/2024 na LEP, a Saída Temporária no regime semiaberto ficou restrita exclusivamente à:',
        opcoes: [
          'Frequência a curso supletivo profissionalizante ou ensino médio/superior (vedada aos condenados por crime hediondo ou com violência/grave ameaça).',
          'Visita periódica à família durante os feriados de Natal, Páscoa e Dia das Mães.',
          'Saída livre de fim de semana com escolta da Polícia Penal em regime fechado.',
        ],
        corretaIndex: 0,
        explicacao: 'A Lei 14.843/24 revogou os incisos de visita à família e participação social, restringindo ao estudo (e proibindo a hediondos/violentos).',
      },
      {
        pergunta: 'Qual recurso é cabível contra a decisão do Juiz da Execução Penal que indefere pedido de progressão de regime, e qual o seu prazo legal (Súmula 700 STF)?',
        opcoes: [
          'Agravo em Execução, no prazo de 5 dias.',
          'Apelação Criminal, no prazo de 15 dias.',
          'Correição Parcial, no prazo de 48 horas.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 197 da LEP + Súmula 700 STF: Agravo em Execução no prazo de 5 dias.',
      },
    ],
  },
};
