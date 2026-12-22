import type { TopicoTeoriaItem } from '../teoriaCompleta';
import { aula } from './construtor';

export const AULAS_CONSTITUCIONAL: TopicoTeoriaItem[] = [
  aula({
    id: 'const-fundamentos-principios-internacionais',
    titulo: 'Princípios Fundamentais, Direitos Sociais e Poder Constituinte',
    subtitulo: 'Arts. 1º a 11 da CF, fundamentos, objetivos, relações internacionais, reforma e cláusulas pétreas',
    disciplina: 'constitucional',
    lei: 'cf88-seguranca',
    base: [
      'Art. 1º da CF: fundamentos; art. 3º: objetivos fundamentais; art. 4º: princípios nas relações internacionais',
      'Arts. 6º a 11: direitos sociais, com a jornada de 40 horas da EC 141/2026',
      'Art. 60: emenda à Constituição e cláusulas pétreas',
      'Art. 103-A: súmula vinculante',
    ],
    resumo:
      'A banca embaralha três listas: fundamentos (o que o Brasil é), objetivos (o que quer alcançar) e princípios internacionais (como se relaciona com outros países). Fundamento é substantivo; objetivo começa com verbo. No poder constituinte, decore o quórum da emenda e os quatro grupos de cláusula pétrea.',
    secoes: [
      [
        'Fundamentos, objetivos e relações internacionais',
        'Fundamentos: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político. Objetivos: construir uma sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; promover o bem de todos, sem preconceito. Nas relações internacionais: independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo, cooperação e concessão de asilo político.',
        ['Pluralismo é político, e não apenas partidário.', 'O Brasil busca a integração da América Latina, e não só da América do Sul.'],
      ],
      [
        'Forma, sistema e Poderes',
        'Forma de Estado: federação. Forma de governo: república. Sistema: presidencialismo. Regime político: democracia semidireta, com eleições, plebiscito, referendo e iniciativa popular. O pacto federativo é indissolúvel. União, Estados, Distrito Federal e Municípios são autônomos; soberana é a República. Os Poderes são independentes e harmônicos.',
        ['Territórios integram a União e não têm autonomia.', 'A república não é cláusula pétrea expressa; a forma federativa, sim.'],
      ],
      [
        'Direitos sociais',
        'São direitos sociais educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados. O trabalhador tem, entre outros, FGTS, décimo terceiro, adicional noturno, férias com um terço, licença e, desde a EC 141/2026, jornada de até 8 horas diárias e 40 semanais, com dois dias de repouso. Alguns direitos não alcançam o servidor, como aviso prévio, FGTS e seguro-desemprego. A greve é direito do trabalhador; militares não podem fazer greve, e o STF estendeu a proibição a todos os servidores da área de segurança.',
        ['O sindicato é único por categoria na mesma base, no mínimo um Município.', 'Ninguém é obrigado a filiar-se nem a continuar filiado.'],
      ],
      [
        'Poder constituinte e emendas',
        'Originário: inicial, ilimitado juridicamente e incondicionado. Derivado reformador: limitado pela própria Constituição. Decorrente: dos Estados, para suas constituições. A emenda pode ser proposta por um terço da Câmara ou do Senado, pelo Presidente ou por mais da metade das Assembleias, cada uma por maioria relativa. Aprova-se em dois turnos, em cada Casa, por três quintos. É promulgada pelas Mesas da Câmara e do Senado, sem sanção. Não pode haver emenda durante intervenção federal, estado de defesa ou de sítio.',
        ['Proposta rejeitada não volta na mesma sessão legislativa.', 'Cidadãos não têm iniciativa expressa de emenda na Constituição Federal.'],
      ],
      [
        'Cláusulas pétreas e mutação',
        'Não será objeto de deliberação a proposta tendente a abolir a forma federativa, o voto direto, secreto, universal e periódico, a separação dos Poderes e os direitos e garantias individuais. A Constituição pode mudar sem alterar o texto: é a mutação constitucional, por nova interpretação. A súmula vinculante exige dois terços dos ministros do STF e reiteradas decisões; vincula o Judiciário e a administração, mas não o Legislativo na função de legislar.',
        ['Voto obrigatório não é cláusula pétrea.', 'Emenda pode ampliar direito individual; não pode aboli-lo.'],
      ],
    ],
    tabela: {
      titulo: 'Três listas que a banca mistura',
      colunas: ['Lista', 'Pista', 'Exemplo'],
      linhas: [
        ['Fundamentos (art. 1º)', 'Substantivos', 'Soberania, cidadania'],
        ['Objetivos (art. 3º)', 'Verbos no infinitivo', 'Construir, garantir, erradicar, promover'],
        ['Relações internacionais (art. 4º)', 'Entre países', 'Não intervenção, asilo político'],
      ],
    },
    mnemonicos: [
      ['SO-CI-DI-VA-PLU', 'SOberania, CIdadania, DIgnidade, VAlores sociais do trabalho e da livre iniciativa, PLUralismo político', 'Fundamentos.'],
      ['CONGA ERRA PRO', 'CONstruir, GArantir, ERRAdicar e PROmover', 'Objetivos fundamentais.'],
      ['FO-DI-VO-SE', 'FOrma federativa, DIreitos individuais, VOto e SEparação dos Poderes', 'Cláusulas pétreas.'],
    ],
    dicas: [
      'Se a alternativa começa com verbo, pertence aos objetivos.',
      'Edital publicado antes da EC 141/2026 cobra a jornada de 44 horas.',
    ],
    pegadinhas: [
      ['Erradicar a pobreza é objetivo.', 'Apresentar como fundamento.'],
      ['A emenda não vai à sanção.', 'Dizer que o Presidente pode vetá-la.'],
      ['Só a República é soberana.', 'Atribuir soberania à União ou aos Estados.'],
    ],
    armadilha: '"Dignidade da pessoa humana" é fundamento; "prevalência dos direitos humanos" é princípio internacional. Parecem a mesma coisa e estão em artigos diferentes.',
    exemplo: {
      titulo: 'Proposta de voto facultativo',
      cenario: 'Um senador apresenta sozinho proposta de emenda para tornar o voto facultativo.',
      passos: [
        'Iniciativa: exige um terço do Senado, 27 senadores.',
        'Obrigatoriedade do voto não é cláusula pétrea.',
        'Com a iniciativa correta, a matéria pode ser votada em dois turnos, por três quintos.',
      ],
      conclusao: 'O defeito está na iniciativa, e não no tema.',
    },
    quiz: [
      ['É objetivo fundamental da República:', ['Cidadania', 'Pluralismo político', 'Garantir o desenvolvimento nacional', 'Independência nacional'], 2, 'Art. 3º, II, da CF.'],
      ['Quórum para aprovar emenda constitucional:', ['Maioria absoluta', 'Dois terços', 'Três quintos em dois turnos', 'Maioria simples em dois turnos'], 2, 'Art. 60, § 2º.'],
    ],
  }),
  aula({
    id: 'const-ordem-social-seguridade-familia',
    titulo: 'Ordem Social: Seguridade, Saúde, Educação, Família e Povos Indígenas',
    subtitulo: 'Arts. 193 a 232 da CF, objetivos da seguridade, SUS, assistência, ensino e proteção especial',
    disciplina: 'constitucional',
    lei: 'cf88-seguranca',
    base: [
      'Arts. 194 e 195 da CF: seguridade social e seu financiamento',
      'Arts. 196 a 204: saúde, previdência e assistência social',
      'Arts. 205 a 217: educação, cultura e desporto',
      'Arts. 226 a 232: família, criança, adolescente, jovem, idoso e indígenas',
    ],
    resumo:
      'Seguridade social é só saúde, previdência e assistência. Saúde é para todos, sem pagar; assistência, para quem precisar, sem pagar; previdência exige contribuição. Na educação, os percentuais mínimos e a faixa obrigatória dos 4 aos 17 anos são os pontos mais cobrados.',
    secoes: [
      [
        'Seguridade social',
        'Conjunto integrado de ações dos Poderes Públicos e da sociedade em saúde, previdência e assistência. Objetivos: universalidade da cobertura e do atendimento; uniformidade e equivalência entre urbanos e rurais; seletividade e distributividade; irredutibilidade do valor dos benefícios; equidade no custeio; diversidade da base de financiamento; e gestão democrática e quadripartite, com trabalhadores, empregadores, aposentados e Governo. Nenhum benefício é criado sem fonte de custeio total.',
        ['Educação não integra a seguridade.', 'Contribuição para a seguridade só pode ser cobrada depois de 90 dias.'],
      ],
      [
        'Saúde e SUS',
        'Direito de todos e dever do Estado, com acesso universal e igualitário. O SUS é rede regionalizada e hierarquizada, com três diretrizes: descentralização com direção única em cada esfera, atendimento integral com prioridade para a prevenção e participação da comunidade. A iniciativa privada pode atuar de forma livre e complementar, com preferência para entidades filantrópicas e sem fins lucrativos. É proibido destinar recurso público para auxílio a instituição privada com fins lucrativos.',
        ['A responsabilidade dos entes por tratamento é solidária.', 'Compete ao SUS, entre outras, a saúde do trabalhador e a vigilância sanitária.'],
      ],
      [
        'Previdência e assistência',
        'O regime geral é contributivo e de filiação obrigatória. Cobre incapacidade, idade avançada, maternidade, desemprego involuntário, salário-família e auxílio-reclusão para dependentes de segurado de baixa renda e pensão por morte. A assistência é prestada a quem dela necessitar, sem contribuição; garante um salário mínimo à pessoa com deficiência e ao idoso que não tenham meios de se manter. O auxílio-reclusão é pago aos dependentes, e não ao preso.',
        ['Benefício de prestação continuada: 65 anos para o idoso.'],
      ],
      [
        'Educação e cultura',
        'Dever do Estado e da família. Educação básica obrigatória e gratuita dos 4 aos 17 anos. Aplicação mínima da receita de impostos: União 18%, Estados, Distrito Federal e Municípios 25%. Municípios atuam com prioridade no ensino fundamental e na educação infantil; Estados e Distrito Federal, no fundamental e no médio. As universidades têm autonomia didático-científica, administrativa e de gestão financeira. O ensino religioso é de matrícula facultativa. O patrimônio cultural inclui bens materiais e imateriais.',
        ['O acesso ao ensino obrigatório é direito público subjetivo.', 'Cobrar taxa de matrícula em universidade pública é inconstitucional (Súmula Vinculante 12).'],
      ],
      [
        'Família, criança, idoso e indígenas',
        'O casamento é civil e gratuita a celebração. A união estável, inclusive entre pessoas do mesmo sexo (STF, ADI 4.277), é entidade familiar, como a família formada por um dos pais e seus filhos. Criança, adolescente e jovem têm absoluta prioridade; menores de 18 anos são inimputáveis. Filhos têm os mesmos direitos, havidos ou não do casamento. Maiores de 65 anos têm transporte coletivo urbano gratuito. As terras tradicionalmente ocupadas pelos indígenas são da União, destinam-se à posse permanente deles e são inalienáveis e imprescritíveis.',
        ['Lavra de minério em terra indígena depende de autorização do Congresso, ouvidas as comunidades.', 'Conflito sobre direitos indígenas é julgado pela Justiça Federal.'],
      ],
    ],
    tabela: {
      titulo: 'Os três ramos da seguridade',
      colunas: ['Ramo', 'Quem tem direito', 'Exige contribuição?'],
      linhas: [
        ['Saúde', 'Todos', 'Não'],
        ['Assistência social', 'Quem dela necessitar', 'Não'],
        ['Previdência', 'Segurados e dependentes', 'Sim'],
      ],
    },
    mnemonicos: [
      ['PAS', 'Previdência, Assistência e Saúde', 'Seguridade social. Se aparecer educação, está errado.'],
      ['18 x 25', 'União 18%; demais entes 25%', 'Mínimo da receita de impostos no ensino.'],
    ],
    dicas: [
      'Gestão quadripartite tem quatro lados: trabalhadores, empregadores, aposentados e Governo.',
      '"Terra indígena" pertence à União; aos indígenas cabem a posse e o usufruto.',
    ],
    pegadinhas: [
      ['A assistência independe de contribuição.', 'Condicionar o benefício a tempo de contribuição.'],
      ['O auxílio-reclusão é dos dependentes.', 'Dizer que é pago ao preso.'],
      ['A iniciativa privada participa do SUS de forma complementar.', 'Falar em participação suplementar ou proibida.'],
    ],
    armadilha: 'A Constituição escreve gratuidade no transporte urbano aos 65 anos; o Estatuto da Pessoa Idosa protege a partir dos 60. A idade depende do direito perguntado.',
    exemplo: {
      titulo: 'Idoso que nunca contribuiu',
      cenario: 'Pessoa de 67 anos, sem renda e que nunca pagou previdência, pede aposentadoria.',
      passos: [
        'Aposentadoria é previdência: exige contribuição.',
        'Sem contribuição, o caminho é a assistência social.',
        'Com 65 anos ou mais e sem meios de se manter, cabe um salário mínimo mensal.',
      ],
      conclusao: 'Não tem direito à aposentadoria, mas pode receber o benefício assistencial.',
    },
    quiz: [
      ['Integram a seguridade social:', ['Saúde, educação e trabalho', 'Saúde, previdência e assistência', 'Previdência e educação', 'Segurança e saúde'], 1, 'Art. 194 da CF.'],
      ['A União aplica no ensino, da receita de impostos, no mínimo:', ['10%', '15%', '18%', '25%'], 2, 'Art. 212 da CF.'],
    ],
  }),
];

export const AULAS_ADMINISTRATIVO: TopicoTeoriaItem[] = [
  aula({
    id: 'adm-poderes-policia-servicos-publicos',
    titulo: 'Poderes Administrativos, Poder de Polícia e Serviços Públicos',
    subtitulo: 'Hierárquico, disciplinar, regulamentar, polícia administrativa, abuso de poder, concessão, permissão e PPP',
    disciplina: 'dir-administrativo',
    lei: 'licitacoes-improbidade',
    base: [
      'Art. 78 do CTN: conceito legal de poder de polícia',
      'Art. 175 da CF e Lei 8.987/1995: concessão e permissão de serviços públicos',
      'Lei 11.079/2004: parcerias público-privadas',
      'STF, Tema 532: delegação do poder de polícia a estatal prestadora de serviço',
    ],
    resumo:
      'Poder de polícia limita direito individual em favor do interesse público e recai sobre bens, direitos e atividades; a polícia judiciária recai sobre pessoas. Seus atributos são discricionariedade, autoexecutoriedade e coercibilidade. Nos serviços públicos, diferencie concessão, permissão e autorização e conheça as formas de extinção.',
    secoes: [
      [
        'Os poderes',
        'Hierárquico: dar ordens, fiscalizar, rever, delegar e avocar; só existe dentro da mesma pessoa jurídica. Disciplinar: punir servidores e particulares com vínculo especial, como contratados e alunos de escola pública. Regulamentar: decretos para a fiel execução da lei; não pode criar obrigação nova. O decreto autônomo existe em dois casos: organizar a administração sem aumento de despesa nem criação ou extinção de órgãos, e extinguir cargo ou função vagos. De polícia: atinge particulares em geral.',
        ['Entre a União e uma autarquia há vinculação, não hierarquia.', 'Multa a contratado: disciplinar. Multa a motorista: polícia.'],
      ],
      [
        'Poder de polícia',
        'Atributos: discricionariedade (há atos vinculados, como a licença), autoexecutoriedade (executar sem ordem judicial, quando a lei permite ou há urgência) e coercibilidade. Ciclo: ordem, consentimento, fiscalização e sanção. A ordem não se delega. O STF admitiu a delegação das outras fases, inclusive multa, a estatal de capital majoritariamente público que preste serviço público próprio do Estado, sem concorrência. Licença é vinculada; autorização é discricionária e precária. Punição prescreve em 5 anos, na esfera federal.',
        ['A cobrança da multa não é autoexecutória: exige execução judicial.', 'É ilegal exigir pagamento de multa sem notificação do infrator (Súmulas 127 e 312 do STJ).'],
      ],
      [
        'Abuso de poder',
        'Excesso de poder: o agente ultrapassa sua competência. Desvio de poder ou de finalidade: tem competência, mas busca fim diferente do previsto. O abuso pode vir de ação ou omissão. Excesso, em regra, admite convalidação, se a competência não for exclusiva; desvio de finalidade gera nulidade.',
        ['Remoção de servidor para puni-lo é o exemplo clássico de desvio de finalidade.'],
      ],
      [
        'Serviços públicos',
        'Princípios: continuidade, generalidade, modicidade das tarifas, atualidade, regularidade, segurança, eficiência e cortesia. Pode ser interrompido em emergência ou, após aviso, por razões técnicas ou inadimplência, observado o interesse da coletividade; a interrupção por falta de pagamento não pode começar na sexta, no fim de semana, no feriado ou na véspera. Classificam-se em gerais (indivisíveis, pagos por impostos) e individuais (divisíveis, por taxa ou tarifa).',
        ['Quem presta serviço público responde objetivamente, inclusive perante quem não é usuário.'],
      ],
      [
        'Concessão, permissão e PPP',
        'Concessão: contrato com pessoa jurídica ou consórcio, por concorrência ou diálogo competitivo, prazo certo. Permissão: contrato de adesão, precário, com pessoa física ou jurídica. Autorização: ato unilateral e precário. A concessão se extingue pelo fim do prazo, encampação (interesse público, com lei e indenização prévia), caducidade (falha do concessionário, por decreto), rescisão (falha do poder público, em ação judicial), anulação e falência. PPP patrocinada: tarifa mais pagamento público; administrativa: a administração é a usuária. PPP exige mínimo de R$ 10 milhões e prazo de 5 a 35 anos.',
        ['Na rescisão, o concessionário não pode parar antes do trânsito em julgado.', 'Encerrada a concessão, os bens reversíveis voltam ao poder concedente.'],
      ],
    ],
    tabela: {
      titulo: 'Polícia administrativa x polícia judiciária',
      colunas: ['Ponto', 'Administrativa', 'Judiciária'],
      linhas: [
        ['Atua sobre', 'Bens, direitos e atividades', 'Pessoas'],
        ['Ilícito', 'Administrativo', 'Penal'],
        ['Predomínio', 'Preventivo', 'Repressivo'],
        ['Quem exerce', 'Diversos órgãos', 'Polícia Civil e Polícia Federal'],
      ],
    },
    mnemonicos: [
      ['DAC', 'Discricionariedade, Autoexecutoriedade e Coercibilidade', 'Atributos do poder de polícia.'],
      ['O-CO-FI-SA', 'Ordem, COnsentimento, FIscalização e SAnção', 'Ciclo de polícia. A ordem não se delega.'],
      ['Encampação é por interesse; caducidade é por culpa', 'Duas extinções que a banca troca', 'Interesse público pede lei e indenização prévia; culpa da empresa pede processo.'],
    ],
    dicas: [
      'Vínculo especial com a administração: disciplinar. Particular qualquer: polícia.',
      'Licença com "c" de cumpriu, tem direito; autorização depende da vontade da administração.',
    ],
    pegadinhas: [
      ['Decreto regulamentar não cria obrigação nova.', 'Dizer que o decreto pode inovar para completar a lei.'],
      ['Caducidade decorre de falha da concessionária.', 'Chamar de caducidade a retomada por interesse público.'],
      ['Não há hierarquia entre ente e entidade da administração indireta.', 'Falar em subordinação da autarquia ao ministério.'],
    ],
    armadilha: 'Desvio de finalidade não é o mesmo que excesso. No desvio, a autoridade podia praticar o ato; o problema é o motivo escondido.',
    exemplo: {
      titulo: 'Fiscal fecha restaurante',
      cenario: 'Fiscal sanitário encontra comida estragada e interdita o restaurante na hora. O dono alega que só o juiz poderia fechar.',
      passos: [
        'Risco imediato à saúde: urgência.',
        'A autoexecutoriedade permite agir sem ordem judicial.',
        'A defesa vem depois, com contraditório diferido.',
      ],
      conclusao: 'A interdição é válida se proporcional e registrada em auto; a defesa será assegurada no processo.',
    },
    quiz: [
      ['A retomada do serviço por interesse público, com lei e indenização prévia, é:', ['Caducidade', 'Encampação', 'Rescisão', 'Reversão'], 1, 'Art. 37 da Lei 8.987/1995.'],
      ['Fase do ciclo de polícia que não pode ser delegada:', ['Ordem', 'Consentimento', 'Fiscalização', 'Sanção, no caso de estatal'], 0, 'STF, Tema 532.'],
    ],
  }),
  aula({
    id: 'adm-licitacoes-contratos-14133',
    titulo: 'Licitações e Contratos (Lei 14.133/2021)',
    subtitulo: 'Modalidades, fases, julgamento, contratação direta, valores de 2026, contratos e sanções',
    disciplina: 'dir-administrativo',
    lei: 'licitacoes-improbidade',
    base: [
      'Art. 28: pregão, concorrência, concurso, leilão e diálogo competitivo',
      'Art. 17: preparatória, edital, propostas e lances, julgamento, habilitação, recursal e homologação',
      'Arts. 72 a 75: contratação direta, com valores do Decreto 12.807/2025 para 2026',
      'Arts. 104 a 107, 124 a 126 e 155 a 163: prerrogativas, prazos, alterações e sanções',
    ],
    resumo:
      'Tomada de preços e convite acabaram; surgiu o diálogo competitivo. O julgamento vem antes da habilitação. Dispensa é quando a competição seria possível, mas a lei permite não licitar; inexigibilidade é quando competir é inviável. Confira os valores do ano da prova: são atualizados por decreto todo janeiro.',
    secoes: [
      [
        'Princípios, modalidades e julgamento',
        'Pregão: obrigatório para bens e serviços comuns, inclusive serviços comuns de engenharia; julga por menor preço ou maior desconto. Concorrência: bens e serviços especiais e obras. Concurso: trabalho técnico, científico ou artístico, com prêmio. Leilão: alienação de imóveis e de móveis inservíveis ou apreendidos. Diálogo competitivo: objeto inovador ou complexo, em que a administração conversa com licitantes para achar a solução. É proibido criar modalidade ou combinar as existentes. Critérios: menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance e maior retorno econômico.',
        ['Segregação de funções, planejamento e desenvolvimento nacional sustentável são princípios expressos.', 'A modalidade é definida pelo objeto, e não mais pelo valor.'],
      ],
      [
        'Fases e agentes',
        'Ordem: preparatória, divulgação do edital, propostas e lances, julgamento, habilitação, recursal e homologação. A habilitação pode vir antes, com justificativa. A forma eletrônica é preferencial. O agente de contratação, servidor efetivo ou empregado do quadro permanente, conduz o processo; no pregão chama-se pregoeiro; em bens e serviços especiais pode haver comissão de no mínimo três membros. Habilitação: jurídica, técnica, fiscal, social e trabalhista e econômico-financeira. O prazo de recurso é de 3 dias úteis, numa fase única.',
        ['O orçamento estimado pode ser sigiloso, menos para os órgãos de controle.', 'Pequena empresa mantém o tratamento favorecido da LC 123, com limites de valor.'],
      ],
      [
        'Contratação direta',
        'Inexigível quando a competição é inviável: fornecedor exclusivo, artista consagrado, serviço técnico especializado com notória especialização, credenciamento e imóvel cuja localização torne necessária a escolha. Publicidade não entra em notória especialização. Dispensa em 2026: obras, serviços de engenharia e manutenção de veículos abaixo de R$ 130.984,20; outros serviços e compras abaixo de R$ 65.492,11. Também em licitação deserta ou fracassada há menos de 1 ano, emergência (contrato de até 1 ano, sem prorrogação nem recontratação da mesma empresa), guerra e casos específicos da lei.',
        ['Pagamento indevido por contratação direta ilegal: contratado e agente respondem solidariamente em caso de dolo, fraude ou erro grosseiro.', 'Os valores dobram para consórcio público e agência executiva.'],
      ],
      [
        'Contratos',
        'A administração pode modificar unilateralmente, extinguir, fiscalizar, sancionar e ocupar provisoriamente bens e pessoal em serviço essencial. O contratado deve aceitar acréscimos ou supressões de até 25%; em reforma de edifício ou equipamento, acréscimo de até 50%. Serviços e fornecimentos contínuos: até 5 anos, prorrogáveis até 10. O contratado pode pedir a extinção se houver atraso de pagamento superior a 2 meses ou suspensão superior a 3 meses. Contrato verbal é nulo, salvo pequenas compras ou serviços de pronto pagamento (até R$ 13.098,41 em 2026).',
        ['Cláusulas econômico-financeiras não mudam sem acordo do contratado.', 'A administração responde solidariamente pelos encargos previdenciários em serviço contínuo com dedicação exclusiva de mão de obra e subsidiariamente pelos trabalhistas, se falhar na fiscalização.'],
      ],
      [
        'Sanções e crimes',
        'Advertência: inexecução parcial leve. Multa: de 0,5% a 30% do valor do contrato, cumulável com as outras. Impedimento de licitar e contratar: até 3 anos, no ente que aplicou. Declaração de inidoneidade: de 3 a 6 anos, em todos os entes. A defesa tem 15 dias úteis; impedimento e inidoneidade exigem processo conduzido por comissão. A reabilitação exige reparação do dano, pagamento da multa e prazo mínimo de 1 ano no impedimento ou 3 na inidoneidade. Os crimes de licitação estão nos arts. 337-E a 337-P do Código Penal.',
        ['Inidoneidade é aplicada por ministro, secretário ou autoridade máxima.'],
      ],
    ],
    tabela: {
      titulo: 'Dispensa x inexigibilidade',
      colunas: ['Ponto', 'Dispensa', 'Inexigibilidade'],
      linhas: [
        ['Competição', 'Possível, mas a lei permite não licitar', 'Inviável'],
        ['Lista na lei', 'Taxativa', 'Exemplificativa ("em especial")'],
        ['Exemplo', 'Baixo valor, emergência', 'Fornecedor exclusivo, artista'],
      ],
    },
    mnemonicos: [
      ['PRE-ED-PRO-JU-HA-RE-HO', 'PREparatória, EDital, PROpostas, JUlgamento, HAbilitação, REcursal, HOmologação', 'Ordem das fases. Julgamento vem antes de Habilitação.'],
      ['25 e 50', 'Alteração unilateral geral e reforma', 'Os 50% valem só para acréscimo.'],
      ['Impedimento é local, inidoneidade é geral', 'Alcance das duas sanções mais graves', 'Até 3 anos em um ente; de 3 a 6 em todos.'],
    ],
    dicas: [
      'Convite e tomada de preços só aparecem como alternativa errada.',
      'Os valores de dispensa mudam todo ano: use os do edital.',
    ],
    pegadinhas: [
      ['A lista de inexigibilidade é exemplificativa.', 'Chamá-la de taxativa.'],
      ['Imóvel público é vendido por leilão.', 'Exigir concorrência, como na lei antiga.'],
      ['Emergência permite contrato de até 1 ano.', 'Citar os 180 dias da lei revogada.'],
    ],
    armadilha: 'Licitação deserta (ninguém apareceu) permite dispensa só se mantidas as condições do edital e se a licitação tiver menos de 1 ano.',
    exemplo: {
      titulo: 'Compra de coletes',
      cenario: 'Órgão de segurança quer comprar coletes com especificação usual de mercado por R$ 800 mil.',
      passos: [
        'Bem comum, com padrão definido em edital: pregão.',
        'Valor acima do limite de dispensa.',
        'Há vários fabricantes: não é inexigível.',
        'Julgamento por menor preço ou maior desconto, antes da habilitação.',
      ],
      conclusao: 'Pregão, preferencialmente eletrônico.',
    },
    quiz: [
      ['Não é modalidade da Lei 14.133/2021:', ['Pregão', 'Diálogo competitivo', 'Tomada de preços', 'Concurso'], 2, 'Art. 28: cinco modalidades.'],
      ['A declaração de inidoneidade dura:', ['Até 2 anos', 'Até 3 anos', 'De 3 a 6 anos', 'Prazo indeterminado'], 2, 'Art. 156, § 5º.'],
    ],
  }),
];
