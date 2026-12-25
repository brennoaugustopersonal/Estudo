import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Aprofundamento de nível apostila para Constitucional (10), Penal (9) e CPP (8) — 27 tópicos.
 * Foco em exceções constitucionais, prazos, súmulas vinculantes, divergências STF/STJ e pegadinhas reais.
 */
export const TEORIA_MESTRE_DIREITO_A: Record<string, ComplementoMestreTopico> = {
  // === DIREITO CONSTITUCIONAL (10) ===
  'art-144-seguranca-publica': {
    secoesExtras: [
      {
        titulo: '4. Evolução Jurisprudencial: Polícias Penais (EC 104/19), Guardas (ADPF 995 / RE 608.588) e Trânsito',
        conteudo:
          'O art. 144 passou por reformas essenciais: (a) EC 82/2014 incluiu a segurança viária (§10), exercida por agentes de trânsito estruturados em carreira; (b) EC 104/2019 constitucionalizou as Polícias Penais federal, estaduais e distrital (inciso VI), vinculadas ao órgão administrador do sistema penal; (c) na ADPF 995 (2023) e no Tema 656 (RE 608.588, 2025), o STF consolidou que as Guardas Municipais integram o Sistema de Segurança Pública e podem realizar policiamento ostensivo e comunitário voltado à proteção de bens, serviços e instalações municipais e da segurança urbana local — vedada função de polícia judiciária/investigativa.',
        pontosChave: [
          'Polícia Federal apura infrações contra a União, tráfico internacional e exerce polícia marítima, aeroportuária e de fronteiras (NÃO é a PRF quem faz polícia de fronteira marítima/aeroportuária!).',
          'Rol do art. 144 é taxativo para os Estados (não podem criar órgão policial estadual paralelo).',
        ],
      },
      {
        titulo: '5. Polícia Judiciária vs. Polícia Administrativa e Competência Concorrente',
        conteudo:
          'A Polícia Militar e a PRF exercem preponderantemente polícia administrativa/ostensiva (preventiva, visando evitar o ilícito), enquanto a Polícia Civil e a Polícia Federal exercem polícia judiciária e investigativa (repressiva, atuando após o delito para subsidiar a ação penal). Atenção à exceção clássica: os crimes militares próprios e impróprios (art. 9º CPM) são apurados por Inquérito Policial Militar (IPM), presidido por autoridade militar — não pela Polícia Civil! Já crimes dolosos contra a vida de civil praticados por policial militar estadual são julgados pelo Tribunal do Júri (art. 125, §4º CF/88).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A polícia marítima, aeroportuária e de fronteiras é atribuição exclusiva da Polícia Federal (art. 144, §1º, III).',
        pegadinha: 'A Polícia Rodoviária Federal exerce com exclusividade as funções de polícia de fronteiras e polícia aeroportuária.',
      },
      {
        certo: 'As Polícias Militares, Corpos de Bombeiros, Polícias Civis e Polícias Penais subordinam-se aos Governadores dos Estados, do DF e dos Territórios.',
        pegadinha: 'As Polícias Militares subordinam-se diretamente ao Ministério da Defesa e as Polícias Civis ao Ministério Público.',
      },
    ],
    jurisprudenciaExtra: ['STF ADPF 995 (2023) e Tema 656 / RE 608.588 (2025)', 'EC nº 82/2014 (Segurança Viária) e EC nº 104/2019 (Polícias Penais)'],
  },
  'art-5-garantias-fundamentais': {
    secoesExtras: [
      {
        titulo: '4. Eficácia Horizontal, Relatividade e Princípios Penais do Art. 5º',
        conteudo:
          'Nenhum direito fundamental é absoluto — todos admitem ponderação diante de colisão com outros bens constitucionais (inclusive o direito à vida, mitigado em guerra declarada — pena de morte, art. 5º, XLVII, "a"). Os direitos fundamentais possuem eficácia VERTICAL (Estado → cidadão) e HORIZONTAL (relações entre particulares, ex.: devido processo antes de exclusão de sócio — RE 201.819 STF). Nos princípios penais, lembre: (a) legalidade/anterioridade (XXXIX e XL); (b) irretroatividade da lei penal mais gravosa (retroage apenas para beneficiar — salvo leis temporárias e excepcionais, art. 3º CP); (c) individualização e intranscendência da pena (XLV — obrigação de reparar o dano passa aos herdeiros ATÉ o limite do valor do patrimônio transferido!).',
        pontosChave: [
          'Multa penal NÃO passa aos herdeiros; obrigação civil de reparar o dano passa ATÉ o limite da herança.',
          'Tribunal do Júri (XXXVIII): plenitude de defesa, sigilo das votações, soberania dos veredictos e competência para crimes dolosos contra a vida.',
        ],
      },
      {
        titulo: '5. Racismo, Crimes Inafiançáveis e Extradição (Brasileiro Nato vs. Naturalizado)',
        conteudo:
          'Memorize a tabela de crimes inafiançáveis: (1) Imprescritíveis + Inafiançáveis: RAÇÃO (RAcismo + injúria racial — Lei 14.532/23 + STF HC 154.248 — e AÇÃO de grupos armados); (2) Insuscetíveis de graça/anistia + Inafiançáveis (mas PRESCRITÍVEIS!): 3TH (Tortura, Tráfico, Terrorismo e Hediondos). Quanto à extradição (art. 5º, LI): brasileiro NATO nunca é extraditado; NATURALIZADO pode ser extraditado em crime comum praticado ANTES da naturalização, ou por tráfico ilícito de drogas a QUALQUER TEMPO (antes ou depois!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Os crimes de tortura, tráfico, terrorismo e hediondos são inafiançáveis e insuscetíveis de graça/anistia, porém são PRESCRITÍVEIS.',
        pegadinha: 'A Constituição Federal declara os crimes hediondos e o tráfico de drogas imprescritíveis.',
      },
      {
        certo: 'O brasileiro naturalizado pode ser extraditado por tráfico ilícito de drogas praticado tanto antes quanto depois da naturalização.',
        pegadinha: 'O brasileiro naturalizado jamais pode ser extraditado por crime cometido após a naturalização.',
      },
    ],
    jurisprudenciaExtra: ['STF HC 154.248 (Injúria racial equiparada a racismo = imprescritível)', 'STF RE 201.819 (Eficácia horizontal dos direitos fundamentais)'],
  },
  'nacionalidade-direitos-politicos': {
    secoesExtras: [
      {
        titulo: '4. Cargos Privativos de Nato (MP3.COM), Extradição e Perda pós-EC nº 131/2023',
        conteudo:
          'A Emenda Constitucional nº 131/2023 revolucionou a perda da nacionalidade brasileira (art. 12, §4º): hoje o brasileiro NÃO perde mais a nacionalidade ao adquirir voluntariamente outra nacionalidade! A perda ocorre apenas por: (I) cancelamento da naturalização por sentença judicial em virtude de fraude relacionada ao processo ou atentado contra a ordem constitucional/Estado Democrático; ou (II) pedido expresso de perda perante autoridade brasileira competente (vedada se gerar apatridia!), admitindo-se reaquisição. Os cargos privativos de brasileiro nato seguem o mnemônico MP3.COM: Ministro do STF, Presidente/Vice da República, Presidentes da Câmara e do Senado, Carreira diplomática, Oficial das Forças Armadas e Ministro de Estado da Defesa.',
        pontosChave: [
          'EC 131/2023: adquirir outra nacionalidade NÃO acarreta mais perda automática da nacionalidade brasileira!',
          'Ministro do STJ NÃO é privativo de nato (apenas do STF!).',
        ],
      },
      {
        titulo: '5. Direitos Políticos: Alistabilidade, Elegibilidade e Reeleição (Art. 14)',
        conteudo:
          'Alistamento/voto: facultativo para analfabetos, maiores de 70 anos e jovens de 16–17 anos; obrigatório entre 18 e 70 anos; proibido para estrangeiros e conscritos (durante o serviço militar obrigatório). Condições de elegibilidade incluem idades mínimas: 18 (Vereador), 21 (Deputado, Prefeito, Vice-Prefeito, Juiz de Paz), 30 (Governador/Vice) e 35 (Presidente/Vice, Senador). Atenção à perda vs. suspensão de direitos políticos (art. 15 CF): é VEDADA a cassação de direitos políticos! Condenação criminal transitada em julgado gera SUSPENSÃO enquanto durarem seus efeitos (inclusive pena restritiva de direitos — Tema 370 STF).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Após a EC nº 131/2023, a aquisição voluntária de outra nacionalidade não implica mais perda da nacionalidade brasileira.',
        pegadinha: 'O brasileiro nato que solicita cidadania europeia por residência perde automaticamente a nacionalidade brasileira.',
      },
      {
        certo: 'Entre os ministros de tribunais superiores, apenas os Ministros do STF precisam ser brasileiros natos.',
        pegadinha: 'Os cargos de Ministro do STJ e de Governador de Estado são privativos de brasileiros natos.',
      },
    ],
    jurisprudenciaExtra: ['EC nº 131/2023 (Nova regra de perda de nacionalidade)', 'STF Tema 370 (Suspensão de direitos políticos durante pena alternativa)'],
  },
  'administracao-publica-cf-37-41': {
    secoesExtras: [
      {
        titulo: '4. Concurso Público, Prazo de Validade, Acumulação e Teto Remuneratório',
        conteudo:
          'O prazo de validade do concurso público é de ATÉ 2 anos, prorrogável UMA vez por igual período (se o edital fixar 1 ano, prorroga-se por mais 1 ano — jamais por 2!). No tema acumulação remunerada (art. 37, XVI), a regra é a proibição, salvo havendo compatibilidade de horários e respeito ao teto: (a) 2 cargos de professor; (b) 1 de professor + 1 de qualquer natureza (até a EC 138/2025, o segundo precisava ser técnico ou científico); (c) 2 cargos/empregos privativos de profissionais de saúde com profissões regulamentadas. Segundo o STF (Tema 377), nos casos de acumulação lícita, o teto constitucional aplica-se INDIVIDUALMENTE a cada vínculo (não sobre a soma!).',
        pontosChave: [
          'STF Tema 161: candidato aprovado dentro do número de vagas tem direito subjetivo à nomeação (salvo situações excepcionalíssimas).',
          'Súmula Vinculante 13: veda nepotismo até 3º grau em cargos em comissão/confiança — não alcança cargos políticos (salvo fraude/falta de qualificação).',
        ],
      },
      {
        titulo: '5. Aposentadoria, Estabilidade e Responsabilidade Civil (Art. 37, §6º)',
        conteudo:
          'A estabilidade alcança exclusivamente ocupantes de cargos efetivos após 3 anos de efetivo exercício e avaliação especial de desempenho (art. 41). A perda do cargo estável ocorre em quatro hipóteses constitucionais: sentença judicial transitada em julgado, processo administrativo com ampla defesa, avaliação periódica de desempenho (na forma de lei complementar) e corte de despesas com pessoal (art. 169, §4º — após corte de 20% em cargos em comissão e exoneração de não estáveis). Quanto à responsabilidade civil (art. 37, §6º), o Estado responde OBJETIVAMENTE perante a vítima, com direito de regresso contra o agente apenas em caso de dolo ou culpa (tese da dupla garantia — RE 1.027.633 STF).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Um concurso com validade inicial de 1 ano pode ser prorrogado uma única vez por mais 1 ano ("igual período").',
        pegadinha: 'Mesmo que o edital estabeleça validade de 1 ano, a prorrogação pode ser feita por mais 2 anos.',
      },
      {
        certo: 'Na acumulação lícita de dois cargos públicos, o teto remuneratório incide isoladamente sobre cada remuneração (Tema 377 STF).',
        pegadinha: 'O teto constitucional é aplicado sobre a soma conjunta dos dois cargos licitamente acumulados.',
      },
    ],
    jurisprudenciaExtra: ['STF Tema 377 (Teto individualizado na acumulação)', 'STF Tema 161 (Direito subjetivo à nomeação) e RE 1.027.633 (Dupla garantia)'],
  },
  'controle-constitucionalidade-funcoes-essenciais': {
    secoesExtras: [
      {
        titulo: '4. Controle Concentrado (ADI, ADC, ADO, ADPF) e Efeitos da Decisão',
        conteudo:
          'No controle concentrado perante o STF, legitimam-se os 9 do art. 103 CF (divididos entre universais — dispensam pertinência temática: PR, Mesa do Senado/Câmara, PGR, OAB, partido com representação no Congresso — e especiais — exigem pertinência temática: Governadores, Mesas de Assembleias/Câmara Legislativa, confederação sindical/entidade de classe nacional). Regra geral das decisões de mérito: efeitos erga omnes, vinculantes e ex tunc (retroativos). Por maioria de 2/3 dos membros (8 ministros!), o STF pode modular efeitos (ex nunc ou pro futuro) por razões de segurança jurídica ou excepcional interesse social.',
        pontosChave: [
          'ADPF tem caráter SUBSIDIÁRIO (só cabe se não houver outro meio eficaz — ex.: normas pré-constitucionais ou municipais!).',
          'Cláusula de Reserva de Plenário (art. 97 / SV 10 STF): órgão fracionário de tribunal não pode declarar inconstitucionalidade nem afastar incidência de lei sem submeter ao Plenário ou Órgão Especial.',
        ],
      },
      {
        titulo: '5. Funções Essenciais à Justiça (MP, Advocacia Pública e Defensoria)',
        conteudo:
          'Ministério Público (arts. 127–130): princípios institucionais são unidade, indivisibilidade e independência funcional (atenção: hierarquia administrativa existe perante PGJ/PGR, mas independência funcional impede ordem sobre o convencimento jurídico!). Garantias: vitaliciedade (2 anos), inamovibilidade e irredutibilidade de subsídio. Defensoria Pública (art. 134): autonomia funcional e administrativa, vedada advocacia fora das atribuições, e seus membros têm inamovibilidade e irredutibilidade, porém NÃO têm vitaliciedade constitucional (possuem estabilidade!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Conselho Federal da OAB e partidos políticos com representação no Congresso são legitimados universais (dispensam pertinência temática).',
        pegadinha: 'A OAB precisa comprovar pertinência temática para ajuizar ADI no STF, assim como os Governadores.',
      },
      {
        certo: 'A modulação de efeitos na ADI/ADC exige voto de 2/3 dos membros do STF (8 ministros).',
        pegadinha: 'A maioria absoluta (6 ministros) é suficiente para modular temporalmente os efeitos de declaração de inconstitucionalidade.',
      },
    ],
    jurisprudenciaExtra: ['Súmula Vinculante 10 STF (Reserva de Plenário)', 'Lei nº 9.868/99 (Art. 27 — modulação de efeitos)'],
  },
  'const-teoria-aplicabilidade-normas': {
    secoesExtras: [
      {
        titulo: '4. Classificação de José Afonso da Silva, Recepção e Repristinação',
        conteudo:
          'Normas de eficácia PLENA têm aplicabilidade direta, imediata e integral (ex.: art. 2º separação dos poderes). CONTIDA têm aplicabilidade direta e imediata, porém não integral — podem ser restringidas por lei posterior (ex.: art. 5º, XIII exercício profissional; art. 5º, XI inviolabilidade). LIMITADA têm aplicabilidade indireta, mediata e reduzida (dependem de lei integradora; porém possuem eficácia mínima negativa: revogam normas anteriores incompatíveis e impedem normas futuras contrárias!). No fenômeno da RECEPÇÃO, a nova Constituição recepciona apenas leis anteriores materialmente compatíveis (não existe "inconstitucionalidade superveniente" no STF — trata-se de não recepção!). A REPRISTINAÇÃO (volta à vigência de lei revogada) NÃO é automática no Brasil, salvo disposição expressa.',
      },
      {
        titulo: '5. Mutação Constitucional e Poder Constituinte',
        conteudo:
          'Poder Constituinte Originário é inicial, ilimitado juridicamente, incondicionado e permanente. O Derivado Reformador (emendas constitucionais) respeita limites formais (quórum 3/5 em 2 turnos nas 2 Casas), circunstanciais (vedada em intervenção federal, estado de defesa e estado de sítio) e materiais (cláusulas pétreas — art. 60, §4º: forma federativa, voto direto/secreto/universal/periódico, separação dos poderes e direitos e garantias individuais). Já a mutação constitucional altera o SENTIDO da norma sem mudar uma vírgula de seu texto!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'As normas de eficácia limitada já produzem efeitos jurídicos mínimos imediatos, como revogar leis anteriores incompatíveis e vincular o legislador.',
        pegadinha: 'Normas constitucionais de eficácia limitada são desprovidas de qualquer eficácia jurídica até a edição de lei regulamentadora.',
      },
      {
        certo: 'O Brasil não admite repristinação automática de lei revogada; é necessária previsão legal expressa.',
        pegadinha: 'Revogada uma lei revogadora, a lei originária anteriormente revogada volta automaticamente a vigorar.',
      },
    ],
    jurisprudenciaExtra: ['STF ADI 2 (Teoria da não recepção, afastada inconstitucionalidade superveniente)'],
  },
  'const-nacionalidade-direitos-politicos': {
    secoesExtras: [
      {
        titulo: '4. Inelegibilidades Reflexas, Súmula Vinculante 18 e Desincompatibilização',
        conteudo:
          'No território de jurisdição do titular, são inelegíveis o cônjuge e os parentes consanguíneos ou afins até o 2º grau (ou por adoção) do Presidente, Governador ou Prefeito — salvo se já titular de mandato eletivo e candidato à reeleição (art. 14, §7º). Atenção à Súmula Vinculante 18 do STF: a dissolução da sociedade ou do vínculo conjugal NO CURSO DO MANDATO não afasta a inelegibilidade reflexa! Já a desincompatibilização para chefes do Executivo que desejam concorrer a OUTRO cargo exige renúncia em até 6 meses antes do pleito (art. 14, §6º).',
      },
      {
        titulo: '5. Policiais e Direitos Políticos (Art. 14, §8º — Militares Elegíveis)',
        conteudo:
          'O militar alistável é elegível atendendo a duas regras: (a) se contar MENOS de 10 anos de serviço, deverá afastar-se da atividade; (b) se contar MAIS de 10 anos de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente para a inatividade no ato da diplomação. Policiais civis (servidores civis) seguem a regra geral dos servidores públicos (afastamento para campanha/licença e regras do art. 38 CF).',
      },
      {
        titulo: '6. EC 131/2023 — Fim da Perda Automática de Nacionalidade',
        conteudo:
          'A Emenda Constitucional nº 131/2023 alterou profundamente o art. 12, §4º da CF/88: acabou com a perda automática da nacionalidade brasileira para quem adquire outra nacionalidade voluntariamente! Atualmente, perde a nacionalidade o brasileiro que: (I) tiver cancelada sua naturalização por sentença judicial (em virtude de fraude relacionada ao processo de naturalização ou de atentado contra a ordem constitucional e o Estado Democrático); ou (II) fizer pedido expresso de perda/renúncia perante autoridade brasileira competente, ressalvadas situações que acarretem apatridia (ninguém pode ficar sem nenhuma nacionalidade!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A dissolução do casamento no curso do mandato não afasta a inelegibilidade reflexa do cônjuge (SV 18 STF).',
        pegadinha: 'O divórcio realizado um mês antes da eleição habilita o ex-cônjuge a concorrer à sucessão do prefeito.',
      },
      {
        certo: 'Militar com mais de 10 anos de serviço eleito passa à inatividade no ato da diplomação.',
        pegadinha: 'O militar com mais de 10 anos deve pedir demissão definitiva antes de registrar a candidatura.',
      },
      {
        certo: 'Após a EC 131/2023, o brasileiro que adquire voluntariamente outra nacionalidade não perde a nacionalidade brasileira, salvo mediante pedido expresso de renúncia (vedada apatridia).',
        pegadinha: 'Afirmar que a aquisição voluntária de cidadania europeia ou norte-americana ainda gera perda automática da nacionalidade brasileira.',
      },
    ],
    jurisprudenciaExtra: [
      'Súmula Vinculante 18 STF (Inelegibilidade reflexa e divórcio no mandato)',
      'EC 131/2023 (Art. 12, §4º e §5º CF/88 — renúncia expressa e vedação à apatridia)',
    ],
  },
  'const-organizacao-estado-competencias': {
    secoesExtras: [
      {
        titulo: '4. Repartição de Competências: Privativa (Delegável) vs. Exclusiva (Indelegável)',
        conteudo:
          'Competências da União: (a) EXCLUSIVA material/administrativa (art. 21) — indelegável (ex.: emitir moeda, declarar guerra); (b) PRIVATIVA legislativa (art. 22 — CAPACETE DE PM: Civil, Agrário, Penal, Aeronáutico, Comercial, Espacial, Trabalho, Eleitoral, Desapropriação, Processual, Marítimo) — delegável aos Estados mediante LEI COMPLEMENTAR federal para questões específicas! (c) CONCORRENTE legislativa (art. 24 — União, Estados e DF; municípios não entram no rol do art. 24, mas suplementam no interesse local — art. 30, II): União edita normas gerais; inexistindo lei federal, Estados exercem competência plena; superveniente lei federal suspende (não revoga!) a eficácia da norma estadual contrária.',
      },
      {
        titulo: '5. Intervenção Federal (Art. 34), Estado de Defesa e Estado de Sítio',
        conteudo:
          'As hipóteses de intervenção federal são taxativas (art. 34). Estado de Defesa (art. 136 — decretação direta pelo Presidente ouvidos os Conselhos da República e de Defesa Nacional, submetido ao Congresso em 24h; prazo máximo 30 dias + 30 dias). Estado de Sítio (art. 137 — exige autorização PRÉVIA do Congresso por maioria absoluta; comoção grave 30 dias renováveis por igual período; guerra: todo o período).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A superveniência de lei federal de normas gerais suspende a eficácia da lei estadual no que lhe for contrário (art. 24, §4º).',
        pegadinha: 'A edição de norma geral federal revoga definitivamente a lei estadual anteriormente editada.',
      },
      {
        certo: 'A delegação de competência legislativa privativa da União (art. 22) aos Estados exige lei complementar.',
        pegadinha: 'A União pode delegar aos Estados a competência para legislar sobre Direito Penal por meio de decreto presidencial.',
      },
    ],
    jurisprudenciaExtra: ['Art. 22, parágrafo único e art. 24, §§ 1º–4º da CF/88'],
  },
  'const-poderes-funcoes-essenciais-defesa': {
    secoesExtras: [
      {
        titulo: '4. CPIs (Poderes e Limites — Reserva de Jurisdição)',
        conteudo:
          'Comissões Parlamentares de Inquérito (art. 58, §3º) têm poderes de investigação próprios das autoridades judiciais: podem convocar testemunhas (condução coercitiva), quebrar sigilo fiscal, bancário e de DADOS telefônicos (registros de ligações). Porém, NÃO podem violar a reserva de jurisdição: vedado decretar prisão (salvo flagrante), busca e apreensão domiciliar, interceptação telefônica, indisponibilidade de bens ou afastamento de direitos fundamentais sem juiz!',
      },
      {
        titulo: '5. Processo Legislativo: Medidas Provisórias (Art. 62) e Cláusulas Pétreas',
        conteudo:
          'MP tem prazo de 60 + 60 dias (suspenso no recesso); entra em regime de urgência após 45 dias (tranca pauta apenas de matérias passíveis de MP — STF). Vedada MP sobre Direito Penal, Processual Penal, Processual Civil, cidadania, direitos políticos, orçamento (salvo crédito extraordinário) e matéria reservada a lei complementar. O STF admitiu excepcionalmente MP em matéria penal apenas quando FAVORÁVEL ao réu (descriminalização temporária — ex.: entrega de armas).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'CPI pode quebrar sigilo bancário, fiscal e de dados telefônicos, mas NÃO pode determinar interceptação telefônica nem busca domiciliar.',
        pegadinha: 'Por possuir poderes instrutórios de juiz, a CPI pode decretar prisão preventiva e interceptação telefônica.',
      },
      {
        certo: 'É vedada a edição de medida provisória sobre matéria relativa a direito penal, processual penal e processual civil.',
        pegadinha: 'O Presidente da República pode tipificar novos crimes hediondos por medida provisória em caso de relevância e urgência.',
      },
    ],
    jurisprudenciaExtra: ['STF MS 23.452 (Limites das CPIs e reserva de jurisdição)'],
  },
  'pf-competencias-federais-109': {
    secoesExtras: [
      {
        titulo: '4. Súmulas do STJ Mais importantes em Competência da Justiça Federal',
        conteudo:
          'Pacote obrigatório para PF e PC-TO: Súmula 42 STJ (crime contra sociedade de economia mista federal, como Banco do Brasil e Petrobras → Justiça ESTADUAL!); Súmula 73 STJ (uso de papel-moeda grosseiramente falsificado → ESTELIONATO na Justiça Estadual; falsificação apta a iludir → Moeda Falsa na Justiça Federal!); Súmula 122 STJ (conexão entre crime federal e estadual → prevalece a Justiça FEDERAL!); Súmula 147 STJ (crime contra funcionário público federal no exercício da função → Justiça Federal!).',
      },
      {
        titulo: '5. Federalização de Graves Violações de Direitos Humanos (IDC — Art. 109, §5º)',
        conteudo:
          'O Incidente de Deslocamento de Competência (IDC, introduzido pela EC 45/2004) permite que o PROCURADOR-GERAL DA REPÚBLICA (exclusivamente!) requeira ao STJ (não ao STF!) o deslocamento de inquérito ou processo criminal da Justiça Estadual para a Federal em grave violação de direitos humanos, com o objetivo de assegurar cumprimento de tratados internacionais.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Crime praticado contra sociedade de economia mista federal (como Banco do Brasil ou Petrobras) é julgado pela Justiça Estadual (Súmula 42 STJ).',
        pegadinha: 'Qualquer crime patrimonial contra o Banco do Brasil ou a Petrobras desloca a competência para a Justiça Federal.',
      },
      {
        certo: 'O Incidente de Deslocamento de Competência (IDC) é suscitado exclusivamente pelo PGR perante o STJ.',
        pegadinha: 'Qualquer Delegado Federal ou juiz estadual pode suscitar IDC diretamente ao STF.',
      },
    ],
    jurisprudenciaExtra: ['Súmulas 42, 73, 122, 140 e 147 do STJ', 'Art. 109, §5º CF/88 (IDC)'],
  },

  // === DIREITO PENAL (9) ===
  'teoria-do-crime-tripartite': {
    secoesExtras: [
      {
        titulo: '4. Erro de Tipo vs. Erro de Proibição e Crime Impossível',
        conteudo:
          'Erro de tipo essencial (art. 20 CP — incide sobre elementar fática): SEMPRE exclui o dolo; se invencível, exclui também a culpa; se vencível, permite punição culposa se prevista em lei. Erro de proibição (art. 21 CP — incide sobre a ilicitude do fato): se invencível, isenta de pena (exclui a culpabilidade por falta de potencial consciência da ilicitude); se vencível, reduz a pena de 1/6 a 1/3. No crime impossível (art. 17 CP — teoria objetiva temperada), há atipicidade por ineficácia absoluta do meio ou impropriedade absoluta do objeto (Súmula 567 STJ: sistema de vigilância eletrônica em loja NÃO torna o furto impossível!).',
      },
      {
        titulo: '5. Princípio da Insignificância (STF — Vetores M-A-R-I) e Exceções STJ',
        conteudo:
          'Os 4 vetores cumulativos (HC 84.412 STF) são: Mínima ofensividade da conduta, Ausência de periculosidade social da ação, Reduzidíssimo grau de reprovabilidade e Inexpressividade da lesão jurídica (causa supralegal de exclusão da tipicidade MATERIAL). NÃO cabe insignificância em: violência doméstica contra mulher (Súmula 589 STJ), crimes contra a Administração Pública (Súmula 599 STJ — exceção raríssima para descaminho até R$ 20 mil em âmbito federal!), moeda falsa, tráfico de drogas e crimes com violência/grave ameaça.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A existência de câmeras ou segurança em estabelecimento comercial não torna o furto crime impossível (Súmula 567 STJ).',
        pegadinha: 'O furto praticado em loja monitorada por câmeras e vigilantes configura crime impossível por ineficácia absoluta do meio.',
      },
      {
        certo: 'O erro de tipo essencial sempre exclui o dolo, admitindo punição por culpa apenas se vencível e prevista em lei.',
        pegadinha: 'O erro de tipo escusável exclui a culpabilidade, mantendo íntegra a tipicidade dolosa do delito.',
      },
    ],
    jurisprudenciaExtra: ['Súmulas 567, 589 e 599 STJ', 'STF HC 84.412 (Vetores da insignificância)'],
  },
  'crimes-contra-administracao-publica': {
    secoesExtras: [
      {
        titulo: '4. Distinções Finais: Peculato-Furto, Concussão, Corrupção Passiva e Prevaricação',
        conteudo:
          'Memorize os núcleos verbais exatos: PECULATO-APROPRIAÇÃO (apropriar-se, já tinha posse); PECULATO-DESVIO (desviar); PECULATO-FURTO (subtrair, NÃO tinha posse, vale-se da facilidade do cargo); PECULATO CULPOSO (concorre culposamente — reparação do dano ANTES da sentença irrecorrível extingue a punibilidade; DEPOIS, reduz a pena pela metade!). CONCUSSÃO (EXIGIR vantagem indevida — reclusão 2 a 12 anos, igual à corrupção passiva após o Pacote Anticrime!); CORRUPÇÃO PASSIVA (SOLICITAR, receber ou aceitar promessa — aumenta 1/3 se retarda/omite ato); PREVARICAÇÃO (retardar/deixar de praticar ato de ofício para satisfazer interesse ou sentimento PESSOAL!).',
      },
      {
        titulo: '5. Súmula 599 STJ, Princípio da Consunção e Desacato (STJ/STF)',
        conteudo:
          'A Súmula 599 do STJ veda a aplicação do princípio da insignificância aos crimes contra a Administração Pública (protege-se a moralidade administrativa, não apenas o valor patrimonial!). O STF (ADPF 496) e o STJ confirmaram que o crime de DESACATO (art. 331 CP) foi recepcionado pela Constituição Federal e continua vigente (não viola o Pacto de San José da Costa Rica!). Já na corrupção ativa (art. 333), o núcleo é oferecer ou prometer — NÃO existe "dar" isolado sem prévia oferta (se o servidor exige e o particular paga apenas para evitar mal injusto, o particular não comete corrupção ativa!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Só no peculato culposo a reparação do dano anterior à sentença irrecorrível extingue a punibilidade; se posterior, reduz a pena de metade. No doloso, a reparação voluntária até o recebimento da denúncia pode apenas reduzir a pena (art. 16 do CP).',
        pegadinha: 'No peculato doloso, o ressarcimento integral antes da denúncia extingue automaticamente a punibilidade.',
      },
      {
        certo: 'Após o Pacote Anticrime (Lei 13.964/19), a pena máxima de concussão foi elevada para 12 anos (2 a 12 anos), igualando-se à corrupção passiva.',
        pegadinha: 'O crime de concussão continua sujeito à pena de 2 a 8 anos de reclusão, inferior à da corrupção passiva.',
      },
    ],
    jurisprudenciaExtra: ['STF ADPF 496 (Constitucionalidade do desacato)', 'Súmula 599 STJ e Art. 312, §3º CP (Peculato culposo)'],
  },
  'crimes-contra-vida-feminicidio-2024': {
    secoesExtras: [
      {
        titulo: '4. Pacote Antifeminicídio (Lei nº 14.994/2024) — Todas as Mudanças Críticas',
        conteudo:
          'A Lei nº 14.994/2024 retirou o feminicídio do rol de qualificadoras do homicídio (art. 121) e criou o TIPO PENAL AUTÔNOMO no art. 121-A do Código Penal, com pena de RECLUSÃO DE 20 A 40 ANOS (maior pena do Código Penal!), além de: (a) manter natureza hedionda; (b) endurecer a progressão de regime do primário (55% em 2024; hoje 75%, art. 112, VI, "d", da LEP, com a Lei 15.358/2026); (c) VEDAR livramento condicional; (d) VEDAR visita íntima/conjugal; (e) agravar penas de lesão corporal, ameaça, calúnia/injúria/difamação contra mulher por razões da condição do sexo feminino; e (f) prever perda automática do cargo e do poder familiar, além da proibição de nomeação ou diplomação até o cumprimento da pena (art. 92, § 2º, do CP)!',
      },
      {
        titulo: '5. Homicídio Qualificado-Privilegiado e Competência do Tribunal do Júri',
        conteudo:
          'É plenamente compatível o homicídio QUALIFICADO-PRIVILEGIADO (ex.: eutanásia por relevante valor moral mediante veneno), desde que a qualificadora seja OBJETIVA (meio ou modo de execução — art. 121, §2º, III e IV) — jamais subjetiva (motivo fútil/torpe). Segundo o STJ, o homicídio privilegiado-qualificado NÃO é hediondo! No Tribunal do Júri, são julgados os crimes dolosos contra a vida (homicídio doloso, induzimento/instigação/auxílio ao suicídio ou automutilação, infanticídio e aborto) e os crimes conexos. Latrocínio (art. 157, §3º, II) é crime contra o patrimônio — julgado por juiz singular (Súmula 603 STF)!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Pela Lei nº 14.994/2024, o feminicídio passou a ser tipo penal autônomo (art. 121-A CP), com pena de 20 a 40 anos de reclusão e vedação de livramento condicional.',
        pegadinha: 'O feminicídio permanece sendo mera qualificadora do homicídio simples com pena de 12 a 30 anos e direito a livramento condicional.',
      },
      {
        certo: 'O latrocínio é julgado por juiz singular, não pelo Tribunal do Júri (Súmula 603 STF).',
        pegadinha: 'Por resultar em morte dolosa, o crime de latrocínio é julgado obrigatoriamente pelo Tribunal do Júri.',
      },
    ],
    jurisprudenciaExtra: ['Lei nº 14.994/2024 (Pacote Antifeminicídio)', 'Súmula 603 STF (Latrocínio = juiz singular)'],
  },
  'crimes-contra-patrimonio': {
    secoesExtras: [
      {
        titulo: '4. Súmulas Essenciais de Furto, Roubo, Latrocínio e Estelionato',
        conteudo:
          'Súmula 442 STJ: é inadmissível aplicar, no furto qualificado, pelo concurso de agentes, a majorante do roubo! Súmula 443 STJ: o aumento na 3ª fase da dosimetria no roubo circunstanciado exige fundamentação concreta (não basta só o número de majorantes). Súmula 582 STJ: consuma-se o roubo com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata (teoria da amotio — dispensada posse mansa e pacífica!). Súmula 610 STF: há crime de LATROCÍNIO consumado quando o homicídio se consuma, ainda que não se realize o agente a subtração de bens da vítima.',
      },
      {
        titulo: '5. Fraude Eletrônica (Lei nº 14.155/21) e Ação Penal no Estelionato',
        conteudo:
          'A ação penal no estelionato (art. 171) mudou duas vezes: o Pacote Anticrime (Lei 13.964/19) passou a exigir representação como regra, e a Lei nº 15.397/2026 revogou essa exigência (§ 5º). Hoje a ação é pública INCONDICIONADA; a representação só interessa a fatos anteriores à revogação. A mesma lei criou a cessão de conta laranja (art. 171, § 2º, VII). Já o art. 171, §2º-A (fraude eletrônica via PIX/redes/WhatsApp — Lei 14.155/21) tem pena de 4 a 8 anos de reclusão (e aumenta 1/3 a 2/3 se praticado com servidor fora do Brasil!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Há latrocínio consumado quando ocorre a morte da vítima, ainda que o agente não consiga subtrair os bens (Súmula 610 STF).',
        pegadinha: 'Se o agente mata a vítima mas foge sem levar os bens, responde apenas por tentativa de latrocínio.',
      },
      {
        certo: 'A consumação do furto e do roubo ocorre com a inversão da posse (teoria da amotio), dispensando posse mansa e pacífica (Súmula 582 STJ).',
        pegadinha: 'Se o assaltante for preso em perseguição imediata antes de se afastar do local, o roubo é sempre tentado.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 610 STF (Latrocínio consumado)', 'Súmulas 442, 443 e 582 STJ e Lei nº 14.155/2021'],
  },
  'excludentes-ilicitude-concurso-pessoas': {
    secoesExtras: [
      {
        titulo: '4. Legítima Defesa do Agente de Segurança (Pacote Anticrime) & Excesso',
        conteudo:
          'O parágrafo único do art. 25 do CP (incluído pela Lei 13.964/19) explicita a legítima defesa do agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes — observados os requisitos da moderação e dos meios necessários (NÃO é licença irrestrita para matar!). No excesso (art. 23, parágrafo único), o agente responde tanto pelo excesso doloso quanto pelo culposo; apenas o excesso exculpante (por medo/surpresa/perturbação de ânimo — construção doutrinária/alemã) pode afastar a culpabilidade.',
      },
      {
        titulo: '5. Concurso de Pessoas: Teoria Monista e Exceções Pluralísticas',
        conteudo:
          'O Código Penal adota como regra a teoria MONISTA ou unitária (todos respondem pelo mesmo crime, na medida de sua culpabilidade — art. 29), exigindo 4 requisitos: pluralidade de agentes, relevância causal, liame subjetivo e unidade de infração penal. Atenção às exceções pluralísticas clássicas: aborto (gestante art. 124 × terceiro art. 126), corrupção ativa (art. 333) × passiva (art. 317), bigamia e facilitação de contrabando. No art. 30, circunstâncias pessoais se comunicam APENAS quando forem elementares do crime (ex.: particular que ajuda servidor a cometer peculato sabendo da condição pública!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'As circunstâncias de caráter pessoal só se comunicam aos partícipes quando forem elementares do crime e conhecidas por eles (art. 30 CP).',
        pegadinha: 'O particular que auxilia funcionário público a subtrair bem do órgão responde sempre por furto, nunca por peculato.',
      },
      {
        certo: 'O estado de necessidade admite ofensas entre bens legítimos (ex.: salvar a própria vida sacrificando bem alheio), exigindo não ter sido provocado voluntariamente pelo agente.',
        pegadinha: 'Na legítima defesa e no estado de necessidade, ambos pressupõem sempre injusta agressão humana.',
      },
    ],
    jurisprudenciaExtra: ['Art. 25, parágrafo único CP (Lei 13.964/19) e Arts. 29–30 CP (Teoria Monista e elementares)'],
  },
  'penal-aplicacao-lei-tempo-espaco': {
    secoesExtras: [
      {
        titulo: '4. Leis Temporárias/Excepcionais (Ultratividade) & Súmula 711 STF',
        conteudo:
          'As leis excepcionais e temporárias (art. 3º CP) são ULTRATIVAS: aplicam-se aos fatos praticados durante sua vigência mesmo após cessadas as circunstâncias ou decorrido o prazo fixado (evita impunidade programada!). Quanto aos crimes permanentes ou continuados, incide a Súmula 711 do STF: aplica-se a lei penal mais GRAVE se sua vigência for anterior à cessação da continuidade ou da permanência! Tempo do crime = teoria da ATIVIDADE (art. 4º); Lugar do crime = teoria da UBIQUIDADE (art. 6º) — mnemônico LUTA (Lugar = Ubiquidade / Tempo = Atividade).',
      },
      {
        titulo: '5. Extraterritorialidade Incondicionada vs. Condicionada (Art. 7º)',
        conteudo:
          'Na extraterritorialidade INCONDICIONADA (art. 7º, I — crimes contra vida/liberdade do Presidente da República, patrimônio da União, Administração Pública por quem está a seu serviço e genocídio por brasileiro/domiciliado), o agente é punido pela lei brasileira MESMO QUE absolvido ou condenado no estrangeiro (desconta-se a pena cumprida — art. 8º CP)!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A lei penal mais grave aplica-se ao crime continuado ou permanente se entrou em vigor antes de cessada a permanência (Súmula 711 STF).',
        pegadinha: 'No crime permanente iniciado sob lei branda e encerrado sob lei mais severa, aplica-se obrigatoriamente a lei anterior mais benéfica.',
      },
      {
        certo: 'As leis penais temporárias e excepcionais continuam regendo os fatos cometidos durante sua vigência (ultratividade).',
        pegadinha: 'Encerrado o prazo de vigência de uma lei temporária, ocorre abolitio criminis para todos os fatos praticados sob seu império.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 711 STF (Crime permanente/continuado)', 'Arts. 3º, 4º, 6º e 7º do Código Penal'],
  },
  'penal-teoria-crime-erro': {
    secoesExtras: [
      {
        titulo: '4. Erro de Tipo Acidental (Aberratio Ictus, Criminis e Error in Persona)',
        conteudo:
          'Diferente do erro essencial, o erro ACIDENTAL não exclui dolo nem culpa — o agente responde normalmente pelo crime! Principais espécies: (a) Erro sobre a pessoa (art. 20, §3º): consideram-se as condições da vítima VIRTUAL (pretendida), não da real; (b) Aberratio ictus / erro na execução (art. 73): também considera a vítima pretendida (se atingir ambas, concurso formal!); (c) Aberratio criminis / resultado diverso do pretendido (art. 74): responde por culpa se o fato for punível culposamente; (d) Erro de execução dolo geral (aberratio causae): irrelevante para o resultado pretendido.',
      },
      {
        titulo: '5. Desistência Voluntária, Arrependimento Eficaz e Posterior',
        conteudo:
          'Ponte de Ouro (art. 15 CP): desistência voluntária (interrompe execução) e arrependimento eficaz (impede consumação após esgotar meios) só exigem VOLUNTARIEDADE (não espontaneidade!) — agente responde apenas pelos atos já praticados! Ponte de Prata (art. 16 CP — arrependimento posterior): após consumado o crime sem violência/grave ameaça, se houver reparação integral/restituição até o recebimento da denúncia/queixa, a pena reduz de 1/3 a 2/3!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Na desistência voluntária e no arrependimento eficaz (art. 15), basta voluntariedade — não é exigida espontaneidade.',
        pegadinha: 'Se o agente desiste de prosseguir após conselho de terceiro, não cabe desistência voluntária por ausência de espontaneidade.',
      },
      {
        certo: 'No erro sobre a pessoa (art. 20, §3º), levam-se em conta as qualidades da vítima pretendida, e não da efetivamente atingida.',
        pegadinha: 'Quem mata um estranho pensando tratar-se de seu próprio pai responde por homicídio simples sem agravante.',
      },
    ],
    jurisprudenciaExtra: ['Arts. 15, 16, 20 §3º, 73 e 74 do Código Penal'],
  },
  'penal-concurso-pessoas-crimes': {
    secoesExtras: [
      {
        titulo: '4. Concurso Material vs. Formal (Próprio/Impróprio) vs. Crime Continuado',
        conteudo:
          'Concurso material (art. 69): 2+ condutas e 2+ crimes → soma das penas (cúmulo material). Concurso formal (art. 70): 1 conduta e 2+ crimes → (a) PRÓPRIO/perfeito (sem desígnios autônomos): aplica a maior pena aumentada de 1/6 a 1/2 (exasperação); (b) IMPRÓPRIO/imperfeito (com desígnios autônomos): soma das penas! Crime continuado (art. 71): 2+ crimes da mesma espécie em condições semelhantes de tempo (STJ: até 30 dias!), lugar e modo de execução → aumenta de 1/6 a 2/3 (ou até o triplo se violentes/graves).',
      },
      {
        titulo: '5. Concurso Material Benéfico e Participação de Menor Importância',
        conteudo:
          'Se o sistema da exasperação no concurso formal próprio resultar em pena SUPERIOR à simples soma, aplica-se a soma das penas (concurso material benéfico — art. 70, parágrafo único). No concurso de pessoas, a participação de menor importância (art. 29, §1º) reduz a pena de 1/6 a 1/3; na cooperação dolosamente distinta (art. 29, §2º), quem quis participar de crime menos grave responde por ele (aumentado até a metade se o resultado mais grave era previsível).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'No concurso formal impróprio (desígnios autônomos), as penas são somadas como no concurso material.',
        pegadinha: 'Em qualquer espécie de concurso formal, adota-se obrigatoriamente o sistema da exasperação (1/6 a 1/2).',
      },
      {
        certo: 'A participação de menor importância permite redução de pena de 1/6 a 1/3 (art. 29, §1º CP).',
        pegadinha: 'A participação de menor importância torna a conduta atípica.',
      },
    ],
    jurisprudenciaExtra: ['STJ: limite referencial de 30 dias para continuidade delitiva (art. 71 CP)'],
  },
  'penal-extincao-punibilidade-crimes-especie': {
    secoesExtras: [
      {
        titulo: '4. Prescrição (Pena em Abstrato, Concreto, Retroativa e Marcos Interruptivos)',
        conteudo:
          'A prescrição (art. 107, IV) extingue a punibilidade do Estado. Atenção às regras fatais: (a) menores de 21 anos na data do fato OU maiores de 70 anos na data da sentença têm os prazos prescricionais REDUZIDOS PELA METADE (art. 115 CP)! (b) Súmula 438 STJ: é inadmissível a extinção da punibilidade pela prescrição da pretensão punitiva com fundamento em pena hipotética (prescrição virtual!); (c) o recebimento da denúncia e a publicação da sentença condenatória recorrível interrompem (zeram) o prazo prescricional.',
      },
      {
        titulo: '5. Crimes de Falsidade, Prevaricação e Abuso de Incapaz / Perigo',
        conteudo:
          'Na falsificação de documento público (art. 297 — 2 a 6 anos) vs. particular (art. 298 — 1 a 5 anos), lembre que testamento particular, cheque, nota promissória e ações societárias equiparam-se a documento PÚBLICO por força do §2º do art. 297! Já a Súmula 17 do STJ consagra a consunção: quando o falso se exaure no estelionato, sem mais potencialidade lesiva, é por este absorvido.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'É inadmissível reconhecer a prescrição em perspectiva/virtual com base em pena hipotética (Súmula 438 STJ).',
        pegadinha: 'O juiz pode extinguir antecipadamente a punibilidade pela prescrição virtual se estimar pena mínima provável.',
      },
      {
        certo: 'Cheque e testamento particular equiparam-se a documento público para fins do crime de falsificação (art. 297, §2º CP).',
        pegadinha: 'A adulteração de cheque configura apenas falsificação de documento particular (art. 298 CP).',
      },
    ],
    jurisprudenciaExtra: ['Súmulas 17 e 438 do STJ e Arts. 107, 115 e 297 §2º CP'],
  },

  // === DIREITO PROCESSUAL PENAL (8) ===
  'inquerito-policial-caracteristicas': {
    secoesExtras: [
      {
        titulo: '4. Prazos do Inquérito Policial (Tabela Comparativa CPP × Leis Especiais)',
        conteudo:
          'Memorize todos os prazos sem misturar: (a) CPP comum: 10 dias preso (improrrogável no CPP, mas Pacote Anticrime admite +15 dias pelo Juiz das Garantias — art. 3º-B §2º) / 30 dias solto (prorrogável); (b) Justiça Federal (Lei 5.010/66): 15 + 15 dias preso / 30 solto; (c) Lei de Drogas (11.343/06): 30 + 30 dias preso / 90 + 90 dias solto; (d) Crimes contra economia popular (1.521/51): 10 dias preso ou solto; (e) IPM (CPPM): 20 dias preso / 40 + 20 dias solto.',
      },
      {
        titulo: '5. Súmula Vinculante 14 STF e Vícios no Inquérito Policial',
        conteudo:
          'O sigilo do IP (art. 20 CPP) é inoponível ao juiz, ao MP e ao defensor no que tange às diligências JÁ DOCUMENTADAS (Súmula Vinculante 14 STF) — mas o advogado NÃO tem acesso a diligências ainda em andamento (ex.: interceptação telefônica em curso). Por ser peça meramente informativa, eventuais vícios no IP (salvo prova ilícita!) NÃO contaminam automaticamente a ação penal.',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Na Lei de Drogas (11.343/06), o prazo do IP é de 30 dias (preso) e 90 dias (solto), ambos duplicáveis mediante decisão judicial.',
        pegadinha: 'Em crimes da Lei de Drogas, o IP segue rigorosamente o prazo de 10 dias para réu preso e 30 dias para réu solto.',
      },
      {
        certo: 'A SV 14 garante ao defensor acesso apenas aos elementos de prova já documentados nos autos, preservado o sigilo de diligências em andamento.',
        pegadinha: 'A SV 14 assegura ao advogado acesso prévio em tempo real a interceptações telefônicas ainda não concluídas.',
      },
    ],
    jurisprudenciaExtra: ['Súmula Vinculante 14 STF', 'Art. 51 da Lei nº 11.343/2006 e Art. 66 da Lei nº 5.010/1966'],
  },
  'prisoes-flagrante-cautelares': {
    secoesExtras: [
      {
        titulo: '4. Audiência de Custódia (24h), Vedação de Prisão de Ofício e Preventiva',
        conteudo:
          'Após o Pacote Anticrime (Lei 13.964/19), o juiz NÃO pode mais decretar prisão preventiva ou temporária de OFÍCIO em nenhuma fase — nem mesmo durante a instrução processual! Exige-se requerimento do MP, querelante, assistente ou representação da autoridade policial. A audiência de custódia (art. 310 CPP) ocorre em até 24 horas após a realização da prisão, por videoconferência como regra desde a Lei 15.358/2026, para aferir legalidade e integridade física do preso (e eventual tortura). A revisão da necessidade da prisão preventiva deve ocorrer a cada 90 dias (art. 316, p. único — STF definiu que a ultrapassagem não gera soltura automática, exigindo reavaliação!).',
      },
      {
        titulo: '5. Prisão Temporária (Lei nº 7.960/89) e Espécies de Flagrante',
        conteudo:
          'A prisão temporária só cabe na fase do INQUÉRITO POLICIAL (nunca na ação penal!), para o rol taxativo do art. 1º, III (ex.: homicídio doloso, roubo, tráfico, extorsão): prazo de 5 + 5 dias (comuns) ou 30 + 30 dias (hediondos e equiparados). No flagrante: flagrante PREPARADO (agente provocador) é crime impossível (Súmula 145 STF — ilegal!); flagrante ESPERADO (vigilância sem induzimento) é perfeitamente lícito; flagrante FORJADO é ilegal e configura crime contra o agente!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Desde a Lei nº 13.964/2019, é vedado ao juiz decretar prisão preventiva de ofício, tanto no inquérito quanto no curso do processo.',
        pegadinha: 'Durante a instrução processual, o magistrado pode decretar prisão preventiva de ofício sempre que houver risco à ordem pública.',
      },
      {
        certo: 'A não revisão da prisão preventiva no prazo de 90 dias (art. 316, p. único CPP) não acarreta soltura automática (STF).',
        pegadinha: 'Ultrapassado o 90º dia sem reavaliação judicial, o juiz deve expedir alvará de soltura imediato independentemente da periculosidade.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 145 STF (Flagrante preparado)', 'STF: revisão nonagesimal da preventiva (art. 316, p. único CPP)'],
  },
  'provas-busca-domiciliar-interceptacao': {
    secoesExtras: [
      {
        titulo: '4. Interceptação Telefônica (Lei nº 9.296/96) vs. Escuta e Gravação Clandestina',
        conteudo:
          'Interceptação telefônica: captação por terceiro sem conhecimento de nenhum interlocutor (exige ordem judicial!). Escuta telefônica: terceiro capta com conhecimento de UM interlocutor. Gravação telefônica/ambiental: um dos próprios interlocutores grava a conversa (lícita, mesmo sem ciência do outro — STF RE 583.937, salvo violação de sigilo profissional ou intimidade ilegal). Na Lei 9.296/96, prazo máximo é de 15 dias, renovável por iguais períodos indefinidamente enquanto indispensável (STF — Tema 661 / RE 625.263). Não cabe interceptação se o crime for punido apenas com DETENÇÃO!',
      },
      {
        titulo: '5. Busca Pessoal, Busca Veicular e "Fundada Suspeita" (STJ RHC 158.580)',
        conteudo:
          'O art. 244 do CPP exige FUNDADA SUSPEITA para busca pessoal (ou veicular) sem mandado — segundo o STJ (RHC 158.580), denúncia anônima isolada, cor da pele, nervosismo subjetivo ou mero tirocínio policial não bastam como fundada suspeita; exigem-se elementos objetivos concretos indicativos de posse de arma ou corpo de delito!',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A gravação ambiental ou telefônica realizada por um dos próprios interlocutores sem conhecimento do outro é, em regra, lícita (STF RE 583.937).',
        pegadinha: 'Toda gravação telefônica feita sem ordem judicial prévia é ilícita, mesmo quando realizada pela própria vítima.',
      },
      {
        certo: 'É inadmissível decretar interceptação telefônica para investigar infração punida apenas com pena de detenção.',
        pegadinha: 'Admite-se interceptação telefônica em crimes punidos com detenção desde que haja risco à ordem pública.',
      },
    ],
    jurisprudenciaExtra: ['STF RE 583.937 (Gravação clandestina) e Tema 661 (Prorrogações sucessivas)', 'STJ RHC 158.580 (Busca pessoal)'],
  },
  'acao-penal-competencia-anpp': {
    secoesExtras: [
      {
        titulo: '4. Acordo de Não Persecução Penal (Art. 28-A CPP) — Requisitos e Vedações',
        conteudo:
          'Cabível quando NÃO for caso de arquivamento, em infrações sem violência ou grave ameaça, com pena mínima INFERIOR a 4 anos, desde que o investigado confesse formal e circunstancialmente a infração. É proposto exclusivamente pelo Ministério Público (jamais pelo Delegado!) e homologado pelo juiz. Vedações expressas: cabimento de transação penal (JECRIM), reincidência/conduta criminal habitual, ter se beneficiado nos últimos 5 anos de ANPP/transação/suspensão condicional, e crimes praticados no âmbito de violência doméstica ou familiar contra a mulher.',
      },
      {
        titulo: '5. Ação Penal Privada Subsidiária da Pública e Súmula 714 STF',
        conteudo:
          'Ocorre apenas se o MP permanecer INERTE no prazo legal (5 dias preso / 15 dias solto) — NÃO cabe se o MP pediu arquivamento! O prazo decadencial para o ofendido ingressar com queixa é de 6 meses contados do esgotamento do prazo ministerial. Na Súmula 714 STF (crime contra honra de servidor público em razão da função), há legitimidade concorrente entre ação penal pública condicionada (representação) e ação penal privada (queixa).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O ANPP exige pena mínima INFERIOR a 4 anos e confissão formal e circunstancial, sendo vedado na violência doméstica contra a mulher.',
        pegadinha: 'O ANPP pode ser oferecido em crimes com pena mínima igual ou inferior a 4 anos, dispensada a confissão do investigado.',
      },
      {
        certo: 'Não cabe ação penal privada subsidiária da pública quando o Ministério Público requer o arquivamento do inquérito.',
        pegadinha: 'Diante do pedido de arquivamento pelo MP, a vítima pode ajuizar queixa-crime subsidiária.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 714 STF (Legitimidade concorrente na honra de servidor)', 'Art. 28-A CPP (Lei 13.964/19)'],
  },
  'cpp-acao-penal-anpp': {
    secoesExtras: [
      {
        titulo: '4. Condições da Ação, Renúncia, Perdão e Perempção',
        conteudo:
          'Na ação penal privada exclusiva, os institutos extintivos da punibilidade obedecem à cronologia: ANTES do oferecimento da queixa = renúncia (unilateral, não depende de aceite!) e decadência (6 meses, ou 12 na violência doméstica e familiar contra a mulher — prazo fatal!); APÓS o oferecimento da queixa = perdão do ofendido (BILATERAL — exige aceitação do querelado!) e perempção (desídia processual do querelante, ex.: deixar de pedir condenação nas alegações finais). Atenção: o princípio da indivisibilidade rege a ação privada (renúncia/perdão a um aproveita a todos!).',
      },
      {
        titulo: '5. Aplicação Retroativa do ANPP (STF HC 185.913)',
        conteudo:
          'No HC 185.913 (2024), o STF pacificou que o ANPP é norma híbrida (processual-penal benéfica) e pode ser oferecido mesmo a processos já em curso antes do Pacote Anticrime, desde que ainda não haja trânsito em julgado — devendo o MP fundamentar eventual recusa (cujo controle cabe ao órgão superior ministerial, art. 28-A, §14).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O perdão do ofendido ocorre após o início da ação penal privada e depende de aceitação do querelado (ato bilateral).',
        pegadinha: 'O perdão do ofendido é ato unilateral que extingue a punibilidade mesmo com a recusa expressa do réu.',
      },
      {
        certo: 'Em regra, o prazo decadencial para representação ou queixa é de 6 meses contados do conhecimento da autoria do crime (12 meses na violência doméstica e familiar contra a mulher).',
        pegadinha: 'O prazo de decadência inicia-se sempre na data da consumação do fato, ainda que desconhecida a autoria.',
      },
    ],
    jurisprudenciaExtra: ['STF HC 185.913 (2024 — Retroatividade do ANPP até o trânsito em julgado)'],
  },
  'cpp-competencia-criminal': {
    secoesExtras: [
      {
        titulo: '4. Fixação de Competência: Lugar da Infração (Resultado), Domicílio e Prevenção',
        conteudo:
          'Cuidado para não confundir Direito Penal com Processo Penal! No Direito Penal (art. 6º), o lugar do crime para fins de lei brasileira segue a UBIQUIDADE. No Processo Penal (art. 70 CPP), a competência territorial interna segue, como regra, o lugar da CONSUMAÇÃO (teoria do resultado!). Exceção dos crimes dolosos contra a vida: o STJ admite o foro do local da conduta (execução) quando facilita a colheita de provas (ex.: vítima baleada em cidade A e morre no hospital em cidade B). No estelionato mediante transferência/PIX (art. 70, §4º — Lei 14.155/21), a competência é do local do DOMICÍLIO DA VÍTIMA!',
      },
      {
        titulo: '5. Foro por Prerrogativa de Função (STF AP 937 e Revisão 2025)',
        conteudo:
          'Segundo a Súmula 721 / SV 45 do STF, a competência constitucional do Tribunal do Júri prevalece sobre o foro por prerrogativa de função fixado EXCLUSIVAMENTE por constituição estadual! Já no STF, a competência para deputados e senadores restringe-se a crimes praticados no exercício e em razão do cargo (AP 937 — com modulação em 2025 mantendo foro mesmo após encerramento do mandato para fatos ligados ao cargo).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'No estelionato por depósito, cheque sem fundo ou transferência bancária, a competência é do domicílio da vítima (art. 70, §4º CPP).',
        pegadinha: 'Nos golpes via PIX, a competência fixa-se obrigatoriamente na agência bancária onde o criminoso sacou o dinheiro.',
      },
      {
        certo: 'A competência do Tribunal do Júri prevalece sobre o foro especial criado apenas por Constituição Estadual (SV 45 STF).',
        pegadinha: 'Secretário de Estado acusado de homicídio doloso é julgado pelo TJ por força do foro previsto na Constituição Estadual.',
      },
    ],
    jurisprudenciaExtra: ['Súmula Vinculante 45 STF (Júri × Foro Estadual)', 'Art. 70, §4º CPP (Lei 14.155/21)'],
  },
  'cpp-provas-reconhecimento-226': {
    secoesExtras: [
      {
        titulo: '4. Formalidades Obrigatórias do Art. 226 CPP (STJ HC 598.886)',
        conteudo:
          'A 6ª Turma do STJ (HC 598.886) e o entendimento pacificado da Corte superaram a antiga tese de que o art. 226 era "mera recomendação": hoje suas formalidades são OBRIGATÓRIAS para validade do reconhecimento pessoal ou fotográfico! Etapas: (1) descrição prévia da pessoa pela vítima/testemunha; (2) alinhamento com outras pessoas que tiverem qualquer semelhança (proibido show-up isolado!); (3) lavratura de auto pormenorizado. O reconhecimento fotográfico irregular NÃO serve como prova única para condenação nem para prisão preventiva!',
      },
      {
        titulo: '5. Corpo de Delito, Testemunhas e Direito de Não Produzir Prova contra Si ("Nemo Tenetur Se Detegere")',
        conteudo:
          'Nas infrações que deixam vestígios (art. 158 CPP), o exame de corpo de delito (direto ou indireto) é indispensável — NÃO podendo supri-lo a confissão do acusado! Se desaparecidos os vestígios, a prova testemunhal pode suprir a falta (art. 167 CPP). Pelo princípio da não autoincriminação, o investigado não é obrigado a fornecer padrões vocais, gráficos, participar de reconstituição ou realizar teste de bafômetro (embora a recusa gere sanção administrativa do art. 165-A CTB!).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O reconhecimento de pessoas ou fotográfico exige observância rigorosa das formalidades do art. 226 CPP (STJ HC 598.886).',
        pegadinha: 'O reconhecimento fotográfico feito por envio isolado de foto no WhatsApp basta, por si só, para sustentar sentença condenatória.',
      },
      {
        certo: 'Nos crimes que deixam vestígios, a confissão do réu não supre o exame de corpo de delito (art. 158 CPP).',
        pegadinha: 'Havendo confissão formal na delegacia, fica dispensada a realização do exame de corpo de delito.',
      },
    ],
    jurisprudenciaExtra: ['STJ HC 598.886 (Obrigatoriedade do art. 226 CPP)', 'Arts. 158 e 167 CPP'],
  },
  'cpp-recursos-habeas-corpus-nulidades': {
    secoesExtras: [
      {
        titulo: '4. Principais Recursos Criminais: Apelação vs. RESE vs. Embargos',
        conteudo:
          'Prazos fundamentais do CPP: (a) Apelação (art. 593): interposição em 5 dias + razões em 8 dias (contra sentença condenatória/absolutória do juiz singular ou decisões do Júri); (b) RESE — Recurso em Sentido Estrito (art. 581): interposição em 5 dias + razões em 2 dias (decisão que rejeita denúncia, pronúncia, impronúncia? ATENÇÃO: IMPRONÚNCIA E ABSOLVIÇÃO SUMÁRIA NO JÚRI = APELAÇÃO, NÃO RESE!); (c) Embargos de Declaração: 2 dias (no CPP; 5 dias no JECRIM!); (d) Revisão Criminal: ação autônoma exclusiva da defesa, sem prazo (até após a morte do réu!).',
      },
      {
        titulo: '5. Sistema de Nulidades (Pas de Nullité Sans Grief) e Súmula 523 STF',
        conteudo:
          'No CPP vigora a regra de que nenhum ato será declarado nulo se não resultar prejuízo para a acusação ou para a defesa (art. 563 — pas de nullité sans grief!). Atenção à Súmula 523 do STF: a FALTA de defesa constitui nulidade ABSOLUTA; mas a sua DEFICIÊNCIA só anulará o processo se houver prova de prejuízo para o réu! No Habeas Corpus (art. 647 ss.), não se exige advogado nem custas, mas NÃO cabe HC contra punição disciplinar militar quanto ao mérito (apenas legalidade — art. 142, §2º CF) nem para trancar pena já extinta (Súmula 695 STF).',
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Contra sentença de impronúncia ou absolvição sumária no Tribunal do Júri cabe APELAÇÃO; contra pronúncia cabe RESE.',
        pegadinha: 'Tanto da decisão de pronúncia quanto da impronúncia cabe recurso em sentido estrito (RESE).',
      },
      {
        certo: 'Segundo a Súmula 523 do STF, a falta de defesa gera nulidade absoluta, enquanto a deficiência depende de demonstração de prejuízo.',
        pegadinha: 'Qualquer deficiência técnica na defesa anula automaticamente o processo penal, presumindo-se o prejuízo.',
      },
    ],
    jurisprudenciaExtra: ['Súmula 523 STF e Súmula 695 STF', 'Arts. 416, 563, 581 e 593 do CPP'],
  },
};
