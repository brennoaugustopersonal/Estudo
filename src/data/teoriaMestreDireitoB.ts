import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Aprofundamento nível apostila para Administrativo (10), Legislação Penal Especial (9)
 * e Direitos Humanos (5) — 24 tópicos.
 */
export const TEORIA_MESTRE_DIREITO_B: Record<string, ComplementoMestreTopico> = {
  // === DIREITO ADMINISTRATIVO (10) ===
  'principios-atos-administrativos': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A convalidação aplica-se apenas a vícios sanáveis de competência (não exclusiva) e forma (não essencial) — FO-CO.',
        pegadinha: 'Vícios de finalidade e motivo podem ser livremente convalidados pela autoridade superior.',
      },
      {
        certo: 'Mesmo em atos dispensados de motivação, se o gestor indicar um motivo falso, o ato torna-se nulo (Teoria dos Motivos Determinantes).',
        pegadinha: 'A falsidade do motivo alegado na exoneração de cargo em comissão não afeta a validade do ato por ser ele discricionário.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 473 STF (Autotutela) e Art. 54 da Lei nº 9.784/99 (Decadência em 5 anos)'],
  },
  'improbidade-administrativa-14230': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Nas ADIs 7.042 e 7.043, o STF manteve a legitimidade concorrente entre o Ministério Público e os entes públicos lesados para propor ação de improbidade.',
        pegadinha: 'Após a Lei nº 14.230/2021, apenas o Ministério Público pode propor ação de improbidade administrativa.',
      },
      {
        certo: 'Atos de improbidade contra princípios (art. 11) não ensejam suspensão de direitos políticos nem perda da função pública.',
        pegadinha: 'A violação a princípios da Administração (art. 11) acarreta suspensão de direitos políticos por até 14 anos.',
      },
    ],
    jurisprudenciaExtra: ['STF ADIs 7.042/7.043 e Tema 1.199 (Irretroatividade ao trânsito em julgado)'],
  },
  'organizacao-administrativa-indireta': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Autarquias são criadas diretamente por lei específica; empresas públicas e sociedades de economia mista têm sua criação autorizada por lei.',
        pegadinha: 'Tanto autarquias quanto empresas públicas adquirem personalidade jurídica imediatamente com a publicação da lei criadora.',
      },
      {
        certo: 'As sociedades de economia mista somente podem adotar a forma jurídica de sociedade anônima (S/A).',
        pegadinha: 'Uma sociedade de economia mista pode constituir-se como sociedade limitada (LTDA) com capital privado majoritário.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 556 STF e Súmula 42 STJ (Foro das SEMs)', 'Art. 37, XIX CF/88'],
  },
  'responsabilidade-civil-estado': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Segundo o STF (RE 1.027.633), a vítima deve propor ação indenizatória contra o Estado, não diretamente contra o agente público.',
        pegadinha: 'A vítima de dano causado por viatura policial pode escolher processar exclusivamente o motorista no polo passivo.',
      },
      {
        certo: 'A responsabilidade estatal por morte de detento sob custódia é, em regra, objetiva (STF Tema 592).',
        pegadinha: 'A morte de preso em presídio estadual nunca gera responsabilidade civil do Estado por se tratar de conduta omissiva.',
      },
    ],
    jurisprudenciaExtra: ['STF Tema 592 (RE 841.526 — Morte sob custódia)', 'STF Tema 940 (RE 1.027.633 — Dupla garantia)'],
  },
  'agentes-publicos-processo-administrativo': {
    secoesExtras: [
      {
        titulo: '4. Classificação dos Agentes e Remédios do Processo (Lei nº 9.784/99)',
        conteudo:
          'Agentes públicos abrangem: agentes políticos, servidores estatutários, empregados públicos, temporários (art. 37, IX) e particulares em colaboração (mesários, jurados, concessionários). Na Lei nº 9.784/99: prazo de decadência para anular atos favoráveis = 5 anos (salvo má-fé); recurso administrativo tramita por até 3 instâncias administrativas e tem prazo de 10 dias (regra geral, SEM efeito suspensivo automático!); vedada exigência de depósito prévio para recorrer (SV 21 STF!).',
      },
      {
        titulo: '5. Impedimento vs. Suspeição e Delegação/Avocação',
        conteudo:
          'NÃO podem ser objeto de delegação (CE-NO-RA): atos de caráter normativo, decisão de recursos administrativos e matérias de competência exclusiva! A delegação é admissível mesmo SEM subordinação hierárquica; a avocação é excepcional, temporária e exige subordinação hierárquica.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'É vedada a delegação da edição de atos normativos, da decisão de recursos administrativos e das matérias de competência exclusiva (CE-NO-RA).',
        pegadinha: 'Qualquer autoridade administrativa pode delegar a decisão de recursos administrativos a órgão subordinado.',
      },
      {
        certo: 'A exigência de depósito prévio ou arrolamento de bens para recurso administrativo é inconstitucional (SV 21 STF).',
        pegadinha: 'O recurso administrativo só é conhecido mediante caução de 30% do valor da multa questionada.',
      },
    ],
    jurisprudenciaExtra: ['Súmula Vinculante 21 STF (Vedação a depósito prévio)', 'Art. 13 da Lei nº 9.784/99 (CE-NO-RA)'],
  },
  'adm-organizacao-administrativa': {
    secoesExtras: [
      {
        titulo: '5. Agências Reguladoras e Executivas',
        conteudo:
          'Agências reguladoras são autarquias em regime especial (mandatos fixos de diretores, autonomia reforçada, ausência de subordinação hierárquica). Agências executivas são autarquias ou fundações comuns que celebram contrato de gestão com a União para ampliar autonomia gerencial.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Órgãos públicos não possuem personalidade jurídica própria; seus atos são imputados à pessoa jurídica a que pertencem.',
        pegadinha: 'Os Ministérios e Secretarias de Segurança Pública possuem personalidade jurídica de direito público independente.',
      },
      {
        certo: 'A teoria da imputação volitiva explica que o agente público manifesta a vontade do próprio Estado.',
        pegadinha: 'A relação entre o Estado e seus agentes públicos rege-se atualmente pela teoria do mandato civil.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 525 STJ (Capacidade processual de órgãos públicos em defesa de prerrogativas)'],
  },
  'adm-agentes-publicos-8112': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Na Lei nº 8.112/90, a posse ocorre em até 30 dias da nomeação, e o exercício em até 15 dias da posse.',
        pegadinha: 'O servidor nomeado possui 15 dias para tomar posse e 30 dias para entrar em exercício.',
      },
      {
        certo: 'A prescrição disciplinar na Lei nº 8.112/90 começa a correr da data em que o fato se tornou conhecido pela Administração.',
        pegadinha: 'O prazo prescricional disciplinar inicia-se sempre no dia da prática da infração, mesmo que desconhecida pelo órgão.',
      },
    ],
    jurisprudenciaExtra: ['Arts. 13, 15, 142 e 145–152 da Lei nº 8.112/90', 'Súmula 635 STJ (Prazo prescricional após 140 dias)'],
  },
  'adm-bens-publicos-intervencao': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Bens públicos dominicais não se sujeitam a usucapião (Súmula 340 STF), embora possam ser alienados nos termos da lei.',
        pegadinha: 'Por serem alienáveis, os bens públicos dominicais podem ser adquiridos por particular mediante usucapião extraordinário.',
      },
      {
        certo: 'Na requisição administrativa (iminente perigo público), a indenização é ulterior e apenas se houver dano.',
        pegadinha: 'A requisição administrativa depende de autorização judicial e pagamento prévio em dinheiro.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 340 STF (Imprescritibilidade dos bens públicos)', 'Art. 243 CF/88 (Expropriação confiscatória)'],
  },
  'adm-processo-9784-controle-improbidade': {
    secoesExtras: [
      {
        titulo: '4. Nova Lei de Licitações (Lei nº 14.133/2021) — Modalidades e Dispensa/Inexigibilidade',
        conteudo:
          'A Lei nº 14.133/2021 extinguiu tomada de preços e convite! Modalidades atuais (art. 28): pregão, concorrência, concurso, leilão e DIÁLOGO COMPETITIVO (nova!). Fases na ordem padrão: preparatória → divulgação → apresentação de propostas → julgamento → habilitação (inversão do antigo sistema!) → recursal → homologação. Contratação direta: INEXIGIBILIDADE (inviabilidade de competição — rol exemplificativo, ex.: fornecedor exclusivo, notória especialização); DISPENSA (competição viável, mas lei permite dispensar — rol taxativo!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Lei nº 14.133/2021 extinguiu as modalidades convite e tomada de preços e criou o diálogo competitivo.',
        pegadinha: 'Pela Lei nº 14.133/2021, o convite permanece sendo a modalidade obrigatória para obras de pequeno valor.',
      },
      {
        certo: 'A apreciação da legalidade do ato de concessão inicial de aposentadoria pelo TCU dispensa contraditório prévio (SV 3 STF).',
        pegadinha: 'É nulo o julgamento inicial de legalidade de aposentadoria pelo TCU sem prévia citação pessoal do servidor.',
      },
    ],
    jurisprudenciaExtra: ['Súmula Vinculante 3 STF', 'Lei nº 14.133/2021 (Arts. 17, 28, 74 e 75)'],
  },
  'prf-etica-servico-publico': {
    secoesExtras: [
      {
        titulo: '4. Código de Ética PRF, Integridade e Responsabilização Simultânea',
        conteudo:
          'A ética na PRF exige postura exemplar tanto na rodovia quanto fora do serviço (art. 144, §2º CF + Decreto 1.171/94 + normas internas de conduta). Lembre-se de que o parecer de CENSURA da Comissão de Ética NÃO impede a abertura paralela de Processo Administrativo Disciplinar (Lei 8.112/90), inquérito penal ou ação de improbidade (Lei 14.230/21).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A aplicação de censura pela Comissão de Ética independe de eventual penalidade disciplinar na Lei nº 8.112/90.',
        pegadinha: 'Uma vez aplicada censura ética, fica vedada a instauração de PAD pelos mesmos fatos sob pena de bis in idem.',
      },
      {
        certo: 'Permitir a formação de longas filas por desleixo ou atraso injustificado é considerado grave dano moral pelo Código de Ética Federal.',
        pegadinha: 'A demora no atendimento ao cidadão constitui mera falha operacional sem relevância ética.',
      },
    ],
    jurisprudenciaExtra: ['Decreto nº 1.171/1994 e Decreto nº 6.029/2007'],
  },

  // === LEGISLAÇÃO PENAL EXTRAVAGANTE (9) ===
  'lei-drogas-porte-trafico': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'O tráfico privilegiado (art. 33, §4º) e a associação para o tráfico (art. 35) não têm natureza hedionda.',
        pegadinha: 'Tanto o tráfico privilegiado quanto a associação para o tráfico são equiparados a crimes hediondos.',
      },
      {
        certo: 'O Tema 506 do STF descriminalizou penalmente o porte de até 40g ou 6 plantas-fêmeas de Cannabis para uso pessoal, mantendo o ilícito administrativo.',
        pegadinha: 'O STF legalizou irrestritamente a comercialização e o porte de todas as espécies de entorpecentes no país.',
      },
    ],
    jurisprudenciaExtra: ['STF Tema 506 (RE 635.659 — 2024)', 'STF HC 118.533 e Súmula 512/STJ superada pelo art. 112 §5º LEP'],
  },
  'abuso-autoridade-13869': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A perda do cargo público e a inabilitação (1 a 5 anos) na Lei 13.869/19 exigem reincidência específica em crime de abuso e motivação expressa.',
        pegadinha: 'A primeira condenação por abuso de autoridade gera perda automática e irrecorrível do cargo público.',
      },
      {
        certo: 'Pela Lei 13.869/19, é crime cumprir mandado de busca domiciliar entre 21h e 5h (com dolo específico).',
        pegadinha: 'O horário noturno proibido pela Lei de Abuso de Autoridade inicia-se às 18h e encerra-se às 6h.',
      },
    ],
    jurisprudenciaExtra: ['Lei nº 13.869/2019 (Arts. 1º §1º, 4º, 13, 15, 22 §1º III e 32)'],
  },
  'crimes-hediondos-8072': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A Lei nº 8.072/90 adota o sistema legal (rol taxativo), e o STF declarou inconstitucional a obrigatoriedade automática do regime inicial fechado.',
        pegadinha: 'Todo crime hediondo impõe obrigatoriamente o cumprimento integral ou inicial da pena em regime fechado.',
      },
      {
        certo: 'A Lei nº 14.811/2024 incluiu novos crimes contra crianças e adolescentes no rol de delitos hediondos.',
        pegadinha: 'O rol dos crimes hediondos permanece inalterado desde a publicação original da Lei nº 8.072/1990.',
      },
    ],
    jurisprudenciaExtra: ['STF HC 111.840', 'Leis nº 14.811/2024 e nº 14.994/2024'],
  },
  'tortura-racismo-injuria-racial': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A condenação por tortura gera perda automática do cargo e interdição pelo dobro do prazo da pena aplicada (art. 1º, §5º).',
        pegadinha: 'Assim como na Lei de Abuso de Autoridade, a perda do cargo na tortura exige reincidência específica.',
      },
      {
        certo: 'Com a Lei nº 14.532/2023, a injúria racial passou a integrar a Lei nº 7.716/89, com ação pública incondicionada e imprescritibilidade.',
        pegadinha: 'A injúria racial permanece sendo crime de ação penal pública condicionada à representação da vítima no art. 140 §3º do CP.',
      },
    ],
    jurisprudenciaExtra: ['Lei nº 14.532/2023 (Injúria racial = art. 2º-A da Lei 7.716/89)', 'STF HC 154.248'],
  },
  'organizacoes-criminosas-12850': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A ação controlada na Lei nº 12.850/13 exige apenas prévia comunicação ao juiz competente; na Lei de Drogas exige autorização judicial.',
        pegadinha: 'Na Lei de Organizações Criminosas, a ação controlada depende de prévia autorização judicial sob pena de nulidade.',
      },
      {
        certo: 'O conceito legal de organização criminosa exige associação de 4 ou mais pessoas com pena máxima superior a 4 anos (ou transnacional).',
        pegadinha: 'Três pessoas associadas para cometer crimes com pena máxima de 2 anos já configuram organização criminosa.',
      },
    ],
    jurisprudenciaExtra: ['Art. 1º §1º, art. 4º §16 e art. 8º da Lei nº 12.850/2013'],
  },
  'leg-drogas-11343-tema506': {
    secoesExtras: [
      {
        titulo: '4. Medidas Educativas, Destruição de Drogas e Perda de Bens',
        conteudo:
          'No art. 28, aplicam-se advertência, prestação de serviços ou medida educativa (prazo máx. 5 meses; 10 meses na reincidência!), prescrevendo em 2 anos! O rito judicial da Lei de Drogas prevê defesa prévia ANTES do recebimento da denúncia (art. 55 — 10 dias). A destruição de drogas apreendidas sem prisão ocorre em 30 dias da apreensão; havendo prisão em flagrante, o juiz tem 10 dias para conferir o laudo de constatação e mandar destruir a droga, e o delegado executa a destruição em 15 dias (art. 50, §§ 3º e 4º), sempre guardando amostra para o laudo definitivo.',
      },
      {
        titulo: '5. Causas de Aumento (Art. 40) e Financiamento do Tráfico (Art. 36)',
        conteudo:
          'Atenção à Súmula 587 STJ: para incidência da majorante do tráfico INTERESTADUAL (art. 40, V), NÃO é necessária a efetiva transposição da divisa estadual — basta demonstração inequívoca de que a droga se destinava a outro Estado! Já a transnacionalidade (art. 40, I) fixa competência na Justiça Federal.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Para incidir a majorante do tráfico interestadual (art. 40, V), basta comprovar o destino a outro Estado, dispensada a efetiva travessia da divisa (Súmula 587 STJ).',
        pegadinha: 'O tráfico interestadual só se configura se o agente for abordado depois de cruzar fisicamente a divisa estadual.',
      },
      {
        certo: 'O prazo prescricional das penas previstas no art. 28 da Lei de Drogas é de 2 anos.',
        pegadinha: 'Por não prever prisão, o porte para uso pessoal (art. 28) é imprescritível.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 587 STJ (Tráfico interestadual)', 'Arts. 30, 50 e 55 da Lei nº 11.343/06'],
  },
  'leg-hediondos-8072-atualizada': {
    secoesExtras: [
      {
        titulo: '4. Crimes Hediondos por Equiparação vs. Homicídios e Crimes Patrimoniais',
        conteudo:
          'São EQUIPARADOS a hediondos (3T): Tortura, Tráfico (exceto privilegiado!) e Terrorismo. Atenção aos crimes QUE NÃO SÃO hediondos (pegadinha!): homicídio simples (salvo grupo de extermínio!), homicídio qualificado-privilegiado, associação para o tráfico (art. 35), porte ilegal de arma de fogo de uso PERMITIDO (art. 14), aborto e tráfico privilegiado!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O porte ilegal de arma de uso permitido (art. 14) não é crime hediondo; já a posse/porte de arma de uso proibido é hediondo.',
        pegadinha: 'Todo crime previsto no Estatuto do Desarmamento possui natureza hedionda.',
      },
      {
        certo: 'O homicídio qualificado-privilegiado não configura crime hediondo.',
        pegadinha: 'Havendo qualquer qualificadora objetiva, o homicídio é sempre hediondo mesmo se privilegiado.',
      },
    ],
    jurisprudenciaExtra: ['Lei nº 8.072/90 e Lei nº 13.964/19 (Porte/posse arma proibida)'],
  },
  'leg-orcrim-12850-lavagem-9613': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Qualquer infração penal — inclusive contravenção penal — pode figurar como antecedente da lavagem de dinheiro (Lei 12.683/12).',
        pegadinha: 'A lavagem de dinheiro no Brasil continua exigindo rol taxativo de crimes graves antecedentes (tráfico ou corrupção).',
      },
      {
        certo: 'A punição por lavagem de dinheiro independe de condenação prévia ou extinção de punibilidade da infração penal antecedente.',
        pegadinha: 'Prescrita a infração penal antecedente, extingue-se automaticamente a punibilidade do crime de lavagem de dinheiro.',
      },
    ],
    jurisprudenciaExtra: ['Lei nº 9.613/98 com redação da Lei nº 12.683/2012 (Art. 2º, §1º)'],
  },
  'leg-interceptacao-9296-tortura-9455': {
    secoesExtras: [
      {
        titulo: '4. Captação Ambiental (Art. 8º-A da Lei nº 9.296/96 — Pacote Anticrime)',
        conteudo:
          'O art. 8º-A (Lei 13.964/19) disciplinou a captação ambiental de sinais eletromagnéticos, ópticos ou acústicos mediante autorização judicial em crimes com pena máxima SUPERIOR a 4 anos (prazo 15 dias renováveis). Porém, o §4º autoriza a captação ambiental realizada por UM dos interlocutores sem prévia ordem judicial quando usada EM MATÉRIA DE DEFESA, desde que demonstrada a integridade da gravação!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A captação ambiental realizada por um dos interlocutores em matéria de defesa dispensa autorização judicial prévia (art. 8º-A, §4º).',
        pegadinha: 'É sempre criminosa a captação ambiental realizada sem mandado, mesmo quando utilizada pelo réu em defesa própria.',
      },
      {
        certo: 'Na descoberta fortuita de crime não conexo durante interceptação lícita, o elemento serve como notícia-crime válida para nova investigação.',
        pegadinha: 'A descoberta de crime diverso daquele investigado anula integralmente a interceptação telefônica originária.',
      },
    ],
    jurisprudenciaExtra: ['Art. 8º-A da Lei nº 9.296/96 (Pacote Anticrime) e Serendipidade no STF/STJ'],
  },

  // === DIREITOS HUMANOS (5) ===
  'tratados-dudh-pacto-san-jose': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A Declaração Universal dos Direitos Humanos (1948) foi aprovada como Resolução da Assembleia Geral da ONU, não como tratado formal.',
        pegadinha: 'A DUDH possui status formal de emenda constitucional no Brasil após aprovação em dois turnos pelo Congresso.',
      },
      {
        certo: 'Apenas a Comissão IDH e os Estados-partes têm legitimidade para submeter casos diretamente à Corte Interamericana de Direitos Humanos.',
        pegadinha: 'Qualquer cidadão brasileiro pode ajuizar ação diretamente na Corte IDH após esgotar as instâncias internas.',
      },
    ],
    jurisprudenciaExtra: ['STF RE 466.343 e SV 25 (Prisão do depositário infiel ilícita)'],
  },
  'uso-forca-regras-mandela-vulneraveis': {
    secoesExtras: [
      {
        titulo: '5. Regras de Bangkok (Mulheres Encarceradas) e Lei nº 13.060/14',
        conteudo:
          'As Regras de Bangkok (2010) protegem mulheres privadas de liberdade: vedação de algemas durante o parto e puerpério imediato (também expressa no art. 292, parágrafo único CPP!), revistas íntimas dignas e manutenção de filhos em creche/berçário prisional. Em paralelo, a Lei nº 13.060/14 veda disparo contra pessoa desarmada em fuga e contra fura-bloqueio sem risco imediato.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'É vedado o uso de algemas em mulheres presas durante o trabalho de parto e no período de puerpério imediato (art. 292, p. único CPP e Regras de Bangkok).',
        pegadinha: 'Por segurança hospitalar, é obrigatório manter a presa algemada ao leito durante o parto normal.',
      },
      {
        certo: 'As Regras de Mandela proíbem expressamente o confinamento solitário prolongado (superior a 15 dias consecutivos) e indefinido.',
        pegadinha: 'As Regras de Mandela autorizam cela escura por até 30 dias como punição disciplinar grave.',
      },
    ],
    jurisprudenciaExtra: ['Art. 292, parágrafo único CPP (Lei 13.434/17) e Regras de Mandela/Bangkok'],
  },
  'dh-teoria-geracoes-cadh': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'O surgimento de uma nova dimensão de direitos humanos não revoga nem substitui as dimensões anteriores (cumulatividade).',
        pegadinha: 'Os direitos de 3ª geração revogaram os direitos individuais clássicos de 1ª geração.',
      },
      {
        certo: 'O direito ao meio ambiente ecologicamente equilibrado e o direito à autodeterminação dos povos integram a 3ª dimensão.',
        pegadinha: 'Os direitos civis e políticos pertencem à 2ª dimensão de direitos fundamentais.',
      },
    ],
    jurisprudenciaExtra: ['Convenção Americana sobre Direitos Humanos (Decreto nº 678/1992)'],
  },
  'dh-regras-mandela-bangkok-uso-forca': {
    secoesExtras: [
      {
        titulo: '4. Controle de Convencionalidade (Difuso e Concentrado)',
        conteudo:
          'Qualquer juiz brasileiro pode realizar o controle difuso de convencionalidade, deixando de aplicar norma interna ordinária incompatível com tratado de direitos humanos de status supralegal (ex.: CADH) ou constitucional! Esse controle complementa o controle de constitucionalidade clássico.',
      },
      {
        titulo: '5. Direito à Não Discriminação e Proteção de Grupos Vulneráveis',
        conteudo:
          'Na atividade policial (abordagem, custódia e investigação), o agente deve assegurar atendimento prioritário e respeitoso a mulheres vítimas de violência (Lei 11.340/06), idosos (Lei 10.741/03), pessoas com deficiência (Lei 13.146/15 — Estatuto da Pessoa com Deficiência) e população em situação de rua (ADPF 976 STF).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O juiz nacional pode exercer controle difuso de convencionalidade afastando lei interna incompatível com o Pacto de San José.',
        pegadinha: 'Apenas a Corte Interamericana pode verificar a compatibilidade de uma lei brasileira com tratados de direitos humanos.',
      },
      {
        certo: 'Os direitos humanos vinculam também as empresas e particulares (eficácia horizontal), não apenas o Estado.',
        pegadinha: 'Tratados de direitos humanos jamais produzem reflexos jurídicos nas relações entre particulares.',
      },
    ],
    jurisprudenciaExtra: ['STF ADPF 976 (População em situação de rua) e Controle de Convencionalidade'],
  },
  'prf-geopolitica-direitos-rodovias': {
    secoesExtras: [
      {
        titulo: '5. Crimes Ambientais em Rodovias e Fiscalização de Carga Perigosa',
        conteudo:
          'Transporte ilegal de madeira nativa da Amazônia Legal, tráfico de fauna silvestre e produtos perigosos exigem fiscalização integrada (PRF + IBAMA + PF). A Lei de Crimes Ambientais (Lei nº 9.605/98) admite responsabilidade penal da PESSOA JURÍDICA — e o STF afastou a exigência de "dupla imputação" (pode denunciar apenas a PJ!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Para configurar redução a condição análoga à de escravo (art. 149 CP), bastam jornada exaustiva ou condições degradantes, dispensada privação física de liberdade.',
        pegadinha: 'O crime do art. 149 CP só ocorre quando o trabalhador é mantido acorrentado ou trancado em alojamento.',
      },
      {
        certo: 'O STF admite a responsabilização penal da pessoa jurídica por crime ambiental independentemente da condenação simultânea da pessoa física.',
        pegadinha: 'Pelo princípio da dupla imputação obrigatória, a absolvição do sócio impõe o arquivamento da ação penal contra a empresa.',
      },
    ],
    jurisprudenciaExtra: ['STF RE 548.181 (Fim da dupla imputação ambiental)', 'Art. 149 e art. 149-A do CP'],
  },
};
