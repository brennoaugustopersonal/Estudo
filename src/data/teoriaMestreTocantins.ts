import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Aprofundamento máximo dos 10 tópicos de Tocantins (Estatuto PC-TO 3.461/19,
 * Lei de Unificação 4.653/25, Lei Civil 1.818/07 e História/Geografia do TO).
 * Mantém separação absoluta em relação à legislação do Maranhão.
 */
export const TEORIA_MESTRE_TOCANTINS: Record<string, ComplementoMestreTopico> = {
  'pcto-estatuto-3461-carreira-unificada': {
    secoesExtras: [
      {
        titulo: '4. Estrutura Remuneratória, Garantias Institucionais e Lei Orgânica Nacional (Lei nº 14.735/2023)',
        conteudo:
          'A Lei Estadual nº 4.653/2025 promoveu no Tocantins a convergência pioneira com a Lei Orgânica Nacional das Polícias Civis (Lei Federal nº 14.735/2023), unificando os antigos cargos de Agente de Polícia e Escrivão de Polícia no cargo único de OFICIAL INVESTIGADOR DE POLÍCIA (nível superior em qualquer área de formação). No plano orgânico, a PC-TO é órgão permanente, dirigido por Delegado de Polícia de carreira (em observância ao art. 144, §4º da CF/88 e à Lei nº 14.735/2023), cabendo-lhe as funções de polícia judiciária e apuração de infrações penais estaduais (exceto as militares). A jurisprudência do STF reforça que cargos de natureza policial judiciária não podem ser substituídos por delegação administrativa a servidores estranhos à carreira, nem confundidos com atribuições de policiamento ostensivo preventivo.',
        pontosChave: [
          'Unificação PC-TO: Agente + Escrivão → Oficial Investigador de Polícia (Lei TO nº 4.653/2025).',
          'Escolaridade: nível superior completo (não se exige bacharelado em Direito para Oficial Investigador — apenas para Delegado!).',
          'Não confundir com a legislação maranhense (no MA vigem as Leis 8.508/2006 e 6.107/1994).',
        ],
      },
      {
        titulo: '5. Quadro de Divergências, Etapas Eliminatórias e Armadilhas CEBRASPE',
        conteudo:
          'O CEBRASPE explora em provas estaduais de Polícia Civil três frentes recorrentes: (a) atribuições (o Oficial Investigador cumpre diligências, oitivas, lavratura de procedimentos, análise de dados e gestão do inquérito sob presidência da Autoridade Policial — NÃO preside o inquérito penal nem decreta prisão preventiva ou interceptação telefônica); (b) etapas do concurso (prova objetiva/discursiva, exame médico, TAF, avaliação psicológica, investigação social e curso de formação profissional — todas com caráter eliminatório, e objetiva/discursiva/CFP também classificatórios); e (c) regime de dedicação exclusiva e acumulação (vedada acumulação remunerada fora das exceções do art. 37, XVI da CF/88, como um cargo de professor quando houver compatibilidade de horários).',
        pontosChave: [
          'Investigação social na PC-TO avalia idoneidade moral pregressa e atual — STF (RE 560.900 / Tema 22) proíbe eliminação automática por mero inquérito ou ação penal sem trânsito em julgado!',
          'TAF exige previsão legal expressa e critérios objetivos (Súmula vinculada ao entendimento STF).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Lei nº 4.653/2025 unificou os cargos de Agente e Escrivão da PC-TO em Oficial Investigador de Polícia, exigindo nível superior em qualquer área.',
        pegadinha: 'Para o cargo de Oficial Investigador da PC-TO, exige-se exclusivamente bacharelado em Direito e três anos de atividade jurídica.',
      },
      {
        certo: 'Segundo o Tema 22 do STF (RE 560.900), a existência de inquérito policial ou ação penal em curso não autoriza, por si só, a eliminação na investigação social.',
        pegadinha: 'Qualquer registro de boletim de ocorrência ou inquérito policial arquivado gera eliminação automática e irrecorrível na investigação social da PC-TO.',
      },
      {
        certo: 'O regime estatutário da PC-TO é disciplinado pela Lei Estadual nº 3.461/2019 (com aplicação subsidiária da Lei TO nº 1.818/2007).',
        pegadinha: 'O Estatuto dos Policiais Civis do Tocantins é regido pela Lei Estadual nº 8.508/2006 e subsidiariamente pela Lei nº 6.107/1994.',
      },
    ],
    jurisprudenciaExtra: [
      'STF Tema 22 (RE 560.900): Presunção de inocência em investigação social de concursos públicos',
      'Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)',
    ],
    dicasExtras: [
      'Nunca confunda os números de lei: TO = 3.461/19 + 4.653/25 + 1.818/07 | MA = 8.508/06 + 6.107/94.',
      'Oficial Investigador NÃO preside IP — quem preside e indicia é o Delegado de Polícia.',
    ],
  },
  'pcto-regime-disciplinar-pad-3461': {
    secoesExtras: [
      {
        titulo: '4. Rito do PAD, Garantias da Ampla Defesa e Jurisprudência Aplicável (STJ / STF)',
        conteudo:
          'Na apuração de transgressões disciplinares na PC-TO (Lei nº 3.461/2019), o devido processo legal exige portaria instauradora (com exposição dos fatos e nomeação da comissão), instrução probatória (oitiva de testemunhas, perícias, interrogatório do acusado ao final), indiciação motivada, prazo para defesa escrita e relatório final conclusivo. A Súmula Vinculante 5 do STF estabelece que a falta de defesa técnica por advogado no processo administrativo disciplinar NÃO ofende a Constituição — desde que oportunizada ampla defesa e contraditório! Por outro lado, o STJ (Súmula 592) alerta que o excesso de prazo na conclusão do PAD não gera nulidade automática se não ficar demonstrado prejuízo efetivo à defesa (princípio pas de nullité sans grief).',
        pontosChave: [
          'Súmula 591 STJ: é permitida a prova emprestada de interceptação telefônica penal no PAD, desde que autorizada judicialmente e submetida ao contraditório.',
          'Súmula 650 STJ: a autoridade administrativa não dispõe de discricionariedade para deixar de aplicar a demissão quando configurada hipótese legal expressa.',
        ],
      },
      {
        titulo: '5. Independência das Instâncias e Repercussão da Absolvição Penal',
        conteudo:
          'As esferas penal, civil e administrativa disciplinar são independentes (pode haver punição no PAD mesmo antes do trânsito em julgado penal). A sentença penal só vincula obrigatoriamente a esfera administrativa quando absolver o policial por INEXISTÊNCIA MATERIAL DO FATO ou NEGATIVA DE AUTORIA (art. 386, I e IV do CPP). Absolvição penal por "falta de provas" (art. 386, VII do CPP) NÃO impede a manutenção da punição administrativa pelo chamado "resíduo administrativo" (Súmula 18 STF)! Além disso, a prescrição disciplinar é interrompida pela abertura da sindicância punitiva ou instauração do PAD.',
        pontosChave: [
          'Vincula e tranca o PAD: inexistência do fato + negativa de autoria.',
          'NÃO vincula o PAD: absolvição por insuficiência de provas (resíduo administrativo — Súmula 18 STF).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Conforme a Súmula Vinculante 5 do STF, a ausência de advogado no PAD não ofende a Constituição Federal.',
        pegadinha: 'É absolutamente nulo todo PAD na PC-TO conduzido sem defesa técnica subscrita por advogado constituído ou dativo.',
      },
      {
        certo: 'A absolvição criminal por falta de provas não afasta eventual sanção administrativa quando houver falta disciplinar residual (Súmula 18 STF).',
        pegadinha: 'Qualquer absolvição criminal, inclusive por insuficiência de provas, obriga a anulação imediata da demissão aplicada no PAD.',
      },
      {
        certo: 'A prova obtida por interceptação telefônica lícita em processo penal pode ser compartilhada no PAD como prova emprestada (Súmula 591 STJ).',
        pegadinha: 'Por vedação constitucional absoluta, interceptações telefônicas autorizadas por juiz criminal jamais podem ser utilizadas em processo administrativo disciplinar.',
      },
    ],
    jurisprudenciaExtra: [
      'Súmula Vinculante 5 STF (Defesa técnica facultativa no PAD)',
      'Súmula 591 STJ (Prova emprestada), Súmula 592 STJ (Excesso de prazo) e Súmula 650 STJ (Demissão vinculada)',
    ],
    dicasExtras: [
      'Lembre: Súmula 18 STF — resíduo administrativo subsiste quando absolvição é por falta de provas.',
    ],
  },
  'to-lei-1818-provimento-vacancia': {
    secoesExtras: [
      {
        titulo: '4. Provimento Originário vs. Derivado, Recondução, Reintegração e Readaptação',
        conteudo:
          'A Lei Estadual TO nº 1.818/2007 (aplicada subsidiariamente aos policiais civis do Tocantins) distingue provimento ORIGINÁRIO (nomeação — única forma originária!) de provimentos DERIVADOS (promoção, readaptação, reintegração, aproveitamento, recondução e reversão). Atenção às definições que o CEBRASPE troca o tempo todo: REINTEGRAÇÃO = retorno do servidor estável cuja demissão foi invalidada por decisão judicial ou administrativa (com ressarcimento integral de vantagens!); RECONDUÇÃO = retorno do servidor estável ao cargo anterior por inabilitação em estágio probatório de outro cargo OU reintegração do anterior ocupante; READAPTAÇÃO = investidura em cargo compatível com limitação física ou mental superveniente; REVERSÃO = retorno do servidor aposentado; APROVEITAMENTO = retorno do servidor em disponibilidade.',
        pontosChave: [
          'Vacância ≠ Provimento: exoneração, demissão, falecimento, aposentadoria, posse em outro cargo inacumulável.',
          'Exoneração NÃO tem caráter punitivo (ocorre a pedido ou de ofício — ex.: reprovação no estágio probatório ou livre nomeação); demissão é sanção disciplinar.',
        ],
      },
      {
        titulo: '5. Acumulação de Cargos, Estabilidade e Diferenças com a Lei nº 8.112/90',
        conteudo:
          'Na Lei nº 1.818/2007, a estabilidade constitucional exige 3 anos de efetivo exercício e aprovação na avaliação especial de desempenho (CF/88, art. 41 — jamais 2 anos!). O servidor público estadual em estágio probatório pode exercer cargos em comissão ou funções de confiança, desde que compatível com a legislação local. Quanto à exoneração de cargo efetivo vs. demissão, atenção à jurisprudência do STF: o servidor estável que é aprovado em outro concurso inacumulável e pede vacância por posse em outro cargo inacumulável pode ser reconduzido ao cargo anterior caso não obtenha aprovação no novo estágio probatório (Súmula/entendimento consolidado STJ — inclusive se desistir do estágio antes do término).',
        pontosChave: [
          'Estabilidade = 3 anos + avaliação especial de desempenho (art. 41 CF/88).',
          'Reintegração desfaz demissão inválida; se o cargo estiver ocupado, o eventual ocupante é reconduzido, aproveitado ou posto em disponibilidade (art. 41 §2º CF).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A única forma de provimento originário é a nomeação; reintegração, recondução e reversão são provimentos derivados.',
        pegadinha: 'A reintegração e a promoção constituem formas de provimento originário no regime da Lei TO nº 1.818/2007.',
      },
      {
        certo: 'A exoneração por reprovação em estágio probatório não possui natureza punitiva.',
        pegadinha: 'A inabilitação no estágio probatório gera aplicação da penalidade disciplinar de demissão a bem do serviço público.',
      },
      {
        certo: 'A reversão é o retorno do servidor aposentado à atividade, enquanto o aproveitamento é o retorno do servidor em disponibilidade.',
        pegadinha: 'Reversão é o retorno do servidor estável demitido injustamente ao cargo de origem.',
      },
    ],
    jurisprudenciaExtra: [
      'Art. 41, §§ 1º a 4º da CF/88 (Estabilidade em 3 anos e efeitos da reintegração)',
      'Jurisprudência STJ: direito de recondução por desistência ou inabilitação no novo estágio probatório',
    ],
    dicasExtras: [
      'REINTEGRAÇÃO = Demitido voltou | RECONDUÇÃO = Voltou ao cargo anterior | REVERSÃO = Aposentado voltou | APROVEITAMENTO = Disponível voltou.',
    ],
  },
  'to-constituicao-seguranca-publica': {
    secoesExtras: [
      {
        titulo: '4. Simetria Constitucional (Art. 144 CF/88) e Limites da Constituição do Tocantins',
        conteudo:
          'Pelo princípio da simetria federativa, a Constituição do Estado do Tocantins NÃO pode criar órgãos policiais estaduais fora do rol taxativo do art. 144 da CF/88 nem retirar do Delegado de Polícia de carreira a direção da Polícia Civil. A Emenda Constitucional nº 104/2019 incluiu a Polícia Penal no art. 144, VI e § 5º-A (custódia, ordem, disciplina e segurança dos estabelecimentos penais, na redação da EC nº 142/2026), reproduzida no plano estadual. Também por simetria, a Constituição estadual não pode estender foro privilegiado ou prerrogativas judiciais em desacordo com o STF nem atribuir função investigativa criminal à Polícia Militar ou às Guardas Municipais.',
        pontosChave: [
          'Polícia Civil do TO = polícia judiciária e apuração de infrações penais estaduais (ressalvadas as militares e federais).',
          'Polícia Penal = custódia, ordem, disciplina e segurança dos estabelecimentos penais (EC nº 104/2019 e EC nº 142/2026).',
        ],
      },
      {
        titulo: '5. Direitos Políticos, Organização Estadual e Controle Externo pelo Ministério Público',
        conteudo:
          'Nos termos do art. 129, VII da CF/88 (reproduzido nas constituições estaduais), compete ao Ministério Público exercer o CONTROLE EXTERNO da atividade policial (fiscalização de delegacias, legalidade das prisões, custódia de provas e investigação de crimes cometidos por policiais). Atenção à distinção clássica cobrada pelo CEBRASPE: controle EXTERNO pelo MP não significa subordinação hierárquica administrativa da Polícia Civil ao Ministério Público! Além disso, o STF reconhece poder investigatório direto ao MP (Tema 184 / RE 593.727), desde que respeitadas garantias constitucionais e reserva de jurisdição.',
        pontosChave: [
          'Controle externo (MP) ≠ subordinação hierárquica/administrativa (PC continua vinculada ao Executivo estadual).',
          'Tema 184 STF: MP pode investigar infrações penais por procedimento próprio (PIC), sob prazo razoável.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O controle externo exercido pelo Ministério Público não gera subordinação administrativa da Polícia Civil ao MP.',
        pegadinha: 'A Polícia Civil do Tocantins integra a estrutura administrativa do Ministério Público Estadual e se subordina ao Procurador-Geral de Justiça.',
      },
      {
        certo: 'A Polícia Civil é dirigida por Delegado de Polícia de carreira e vincula-se ao Poder Executivo estadual (art. 144, §§ 4º e 6º CF/88).',
        pegadinha: 'A Constituição do Tocantins pode atribuir a direção da Polícia Civil a oficial superior da Polícia Militar ou a juiz estadual.',
      },
      {
        certo: 'A Emenda Constitucional nº 104/2019 constitucionalizou as Polícias Penais estaduais, distrital e federal.',
        pegadinha: 'A segurança dos estabelecimentos penais permanece como atribuição exclusiva da Polícia Civil estadual.',
      },
    ],
    jurisprudenciaExtra: [
      'STF Tema 184 (RE 593.727): Poder de investigação criminal do Ministério Público',
      'EC nº 104/2019 (Polícias Penais) e art. 144, §§ 4º–6º da CF/88',
    ],
    dicasExtras: [
      'Lembre: vínculo da PC/PM/CBM/PP = Governador do Estado (Poder Executivo).',
    ],
  },
  'to-leis-especiais-policia-judiciaria': {
    secoesExtras: [
      {
        titulo: '4. Integração Normativa: Juiz das Garantias, Pacote Anticrime e Cadeia de Custódia na PC-TO',
        conteudo:
          'A atuação da Polícia Judiciária tocantinense opera em harmonia com as alterações do Pacote Anticrime (Lei nº 13.964/2019), validadas nas ADIs 6.298, 6.299, 6.300 e 6.305 pelo STF (2023): (a) Juiz das Garantias obrigatório na 1ª instância (ressalvados Tribunal do Júri, violência doméstica, crimes eleitorais e competência originária); (b) Acordo de Não Persecução Penal (art. 28-A CPP — atribuição do MP, nunca do Delegado); (c) arquivamento do IP (comunicação às partes/revisão ministerial, mantendo vedação de arquivamento pelo Delegado — art. 17 CPP); e (d) cadeia de custódia rigorosa (arts. 158-A a 158-F CPP), inclusive para vestígios digitais.',
        pontosChave: [
          'Delegado de Polícia NUNCA arquiva inquérito policial (art. 17 CPP) e NUNCA propõe ANPP (art. 28-A CPP).',
          'ADIs 6.298–6.305 STF: validaram o Juiz das Garantias com exceções (Júri, Maria da Penha, etc.).',
        ],
      },
      {
        titulo: '5. Lei Orgânica Nacional das Polícias Civis (Lei nº 14.735/2023) & Atuação Integrada',
        conteudo:
          'A Lei nº 14.735/2023 estabelece normas gerais aplicáveis às Polícias Civis de todos os Estados (incluindo PC-TO e PCMA!), fixando princípios de proteção de direitos humanos, modernização tecnológica, inteligência policial, atuação integrada no SUSP e prerrogativas institucionais (como o porte de arma funcional com validade em todo o território nacional e a aposentadoria especial policial nos termos da LC 51/85 e EC 103/19). Atenção às provas de 2026–2027: os artigos vetados parcialmente e os dispositivos de autonomia operacional e científica da perícia são alvos frequentes do CEBRASPE.',
        pontosChave: [
          'Normas gerais federais da Lei 14.735/23 alcançam todas as PCs estaduais e do DF.',
          'Garante estruturação de carreira única de Oficial Investigador (seguida pela Lei TO 4.653/2025).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A autoridade policial não pode mandar arquivar autos de inquérito policial (art. 17 CPP), nem celebrar acordo de não persecução penal.',
        pegadinha: 'Concluída a investigação sem indícios de autoria, o Delegado de Polícia deve arquivar diretamente o inquérito policial com força de coisa julgada.',
      },
      {
        certo: 'Nas ADIs 6.298–6.305, o STF afastou a aplicação do Juiz das Garantias aos processos de competência do Tribunal do Júri e de violência doméstica.',
        pegadinha: 'O Juiz das Garantias aplica-se obrigatoriamente a todos os crimes, inclusive Tribunal do Júri e ações originárias do STF.',
      },
      {
        certo: 'A Lei nº 14.735/2023 institui normas gerais nacionais para todas as Polícias Civis dos Estados e do Distrito Federal.',
        pegadinha: 'A Lei nº 14.735/2023 aplica-se exclusivamente à Polícia Federal, não abrangendo a PC-TO.',
      },
    ],
    jurisprudenciaExtra: [
      'STF ADIs 6.298, 6.299, 6.300 e 6.305 (Juiz das Garantias e Pacote Anticrime)',
      'Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)',
    ],
    dicasExtras: [
      'Lembre das 2 vedações do Delegado: arquivar IP e celebrar ANPP.',
    ],
  },
  'to-colonizacao-movimentos-separatistas': {
    secoesExtras: [
      {
        titulo: '4. Da Comarca de São João das Duas Barras (1809) à Emancipação de 1988',
        conteudo:
          'A luta pela autonomia do antigo Norte Goiano remonta ao período colonial e imperial! Em 1809, o Príncipe Regente D. João criou a Comarca do Norte (São João das Duas Barras), sendo seu primeiro ouvidor Joaquim Teotônio Segurado — patrono histórico da luta emancipacionista tocantinense, que em 1821 proclamou o governo autônomo em Cavalcante (transferindo-se depois para Arraias). No século XX, a pauta ganhou força com a Comissão de Estudos dos Problemas do Norte Goiano (CENOG, década de 1950) e o movimento liderado por José Wilson Siqueira Campos (CONORTE), culminando na criação constitucional do Estado do Tocantins pelo art. 13 do ADCT da CF/88 (5 de outubro de 1988), instalado oficialmente em 1º de janeiro de 1989.',
        pontosChave: [
          '1809: Comarca do Norte / São João das Duas Barras (Teotônio Segurado).',
          'Século XX: CENOG / CONORTE / Siqueira Campos → criação em 05/10/1988 (art. 13 ADCT) e instalação em 01/01/1989.',
        ],
      },
      {
        titulo: '5. A Influência da Mineração Aurífera e do Eixo Belém–Brasília (BR-153)',
        conteudo:
          'Os primeiros arraiais coloniais surgiram no século XVIII com o ciclo do ouro (Natividade, Arraias, Paranã, Porto Nacional/Porto Real). Após o declínio aurífero, a região viveu relativo isolamento econômico voltado à pecuária extensiva e à navegação nos rios Tocantins e Araguaia. A grande transformação estrutural veio na década de 1960 com a abertura da rodovia Belém–Brasília (BR-153), durante o governo de Juscelino Kubitschek, que reorientou o eixo econômico do rio para a estrada, fazendo surgir e crescer cidades como Araguaína, Gurupi, Paraíso do Tocantins e Guaraí.',
        pontosChave: [
          'Diferença decisiva de prova: o Tocantins nasceu da divisão de GOIÁS (1988, ADCT art. 13), nunca do Maranhão!',
          'Ciclo do ouro (Natividade/Arraias) → pecuária/rios → rodovia BR-153 (década de 1960).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O Estado do Tocantins foi criado pelo art. 13 do ADCT da Constituição de 1988 a partir do desmembramento do norte de Goiás, sendo instalado em 1º de janeiro de 1989.',
        pegadinha: 'O Tocantins foi criado por decreto presidencial de 1964 mediante desmembramento do sul do Maranhão e do Pará.',
      },
      {
        certo: 'A rodovia Belém–Brasília (BR-153), aberta no governo JK, deslocou o eixo econômico tocantinense dos rios para as rodovias.',
        pegadinha: 'A criação de cidades como Araguaína e Gurupi decorreu exclusivamente da expansão da mineração de ouro no século XVIII.',
      },
      {
        certo: 'Joaquim Teotônio Segurado foi o primeiro ouvidor da Comarca do Norte (1809) e ícone pioneiro da autonomia tocantinense.',
        pegadinha: 'Teotônio Segurado liderou a Balaiada no Maranhão em 1838.',
      },
    ],
    jurisprudenciaExtra: [
      'Art. 13 do ADCT da Constituição Federal de 1988 (Criação do Estado do Tocantins)',
    ],
    dicasExtras: [
      'Nunca confunda Balaiada (MA, 1838–41) com a luta emancipacionista de Teotônio Segurado (TO/Norte Goiano, 1809–1821)!',
    ],
  },
  'to-criacao-palmas-organizacao-politica': {
    secoesExtras: [
      {
        titulo: '4. Capital Provisória (Miracema) vs. Capital Planejada (Palmas)',
        conteudo:
          'Instalado em 1º de janeiro de 1989, o Estado do Tocantins teve como primeira capital PROVISÓRIA o município de Miracema do Norte (hoje Miracema do Tocantins). Em 20 de maio de 1989, foi lançada a pedra fundamental de PALMAS — a última capital estadual completamente planejada do século XX no Brasil — inaugurada oficialmente em 1º de janeiro de 1990. Seu projeto urbanístico (arquitetos Luiz Fernando Cruvinel Teixeira e Walfredo Antunes de Oliveira Filho) estruturou a cidade em quadras arborizadas, grandes avenidas axiais (como a Teotônio Segurado e a JK), a Praça dos Girassóis (uma das maiores praças cívicas do mundo, reunindo os três Poderes) e a orla do lago formado pela Usina Hidrelétrica de Lajeado.',
        pontosChave: [
          'Miracema do Tocantins = capital provisória (1989).',
          'Palmas = pedra fundamental em 20/05/1989; capital definitiva a partir de 01/01/1990.',
        ],
      },
      {
        titulo: '5. Organização Política, Divisão Regional e Limites Interestaduais',
        conteudo:
          'O Tocantins possui 139 municípios e faz divisa com SEIS estados brasileiros: Goiás (ao sul), Mato Grosso (a oeste), Pará (a noroeste/norte), Maranhão (a nordeste/norte), Piauí (a leste) e Bahia (a sudeste/leste). Atenção à pegadinha geográfica clássica: o Tocantins pertence à REGIÃO NORTE do Brasil (IBGE), embora apresente fortes características ambientais de transição entre Cerrado e Amazônia! O estado é governado segundo a Constituição Estadual de 5 de outubro de 1989, com Poder Legislativo unicameral (Assembleia Legislativa — 24 deputados estaduais).',
        pontosChave: [
          'Região IBGE do TO = NORTE (e não Centro-Oeste, como Goiás!).',
          '6 vizinhos do TO: GO, MT, PA, MA, PI, BA (139 municípios).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O Tocantins integra oficialmente a Região Norte do IBGE e possui 139 municípios.',
        pegadinha: 'Por ter sido desmembrado de Goiás, o Tocantins permanece classificado pelo IBGE na Região Centro-Oeste.',
      },
      {
        certo: 'A capital provisória do Tocantins em 1989 foi Miracema do Tocantins; Palmas tornou-se capital definitiva em 1º de janeiro de 1990.',
        pegadinha: 'Porto Nacional foi a capital provisória oficial durante os cinco primeiros anos do estado.',
      },
      {
        certo: 'O Tocantins faz divisa com seis estados: GO, MT, PA, MA, PI e BA.',
        pegadinha: 'O Tocantins faz fronteira internacional direta com a Bolívia e divisa apenas com GO, PA e MA.',
      },
    ],
    jurisprudenciaExtra: [
      'Constituição do Estado do Tocantins (5 de outubro de 1989) e IBGE — Divisão Regional do Brasil',
    ],
    dicasExtras: [
      'Memorize os 6 vizinhos do TO no sentido horário: PA, MA, PI, BA, GO, MT.',
    ],
  },
  'to-geografia-cerrado-hidrografia': {
    secoesExtras: [
      {
        titulo: '4. Ilha do Bananal, Jalapão e Bacia Tocantins–Araguaia',
        conteudo:
          'O Tocantins abriga três marcos geográficos de altíssima incidência em provas: (1) a ILHA DO BANANAL (no rio Araguaia, sudoeste do estado) — considerada a maior ilha fluvial do mundo (~20 mil km²), onde se localizam o Parque Nacional do Araguaia e terras indígenas (Karajá/Iny e Javaé); (2) o PARQUE ESTADUAL DO JALAPÃO (leste, divisa com BA/PI/MA) — famoso pelas dunas douradas de arenito, fervedouros (nascentes de ressurgência sob pressão) e artesanato de capim-dourado; e (3) a Bacia Hidrográfica do Tocantins–Araguaia, integralmente brasileira, cuja calha principal viabiliza geração hidrelétrica (UHE Luís Eduardo Magalhães/Lajeado, Estreito, Peixe Angical, São Salvador).',
        pontosChave: [
          'Ilha do Bananal = maior ilha fluvial do mundo, formada pelo rio Araguaia.',
          'Bacia Tocantins–Araguaia = maior bacia hidrográfica totalmente situada em território brasileiro.',
        ],
      },
      {
        titulo: '5. Clima Tropical Típico, Sazonalidade e Ecotensão Amazônica',
        conteudo:
          'Predomina no Tocantins o clima TROPICAL TÍPICO (Aw na classificação de Köppen), com duas estações bem definidas: verão chuvoso (outubro a abril) e inverno seco (maio a setembro, período de baixa umidade relativa e risco de queimadas). Na vegetação, cerca de 87% do território pertence ao bioma CERRADO (savana brasileira, com solos ácidos corrigidos por calagem para o agronegócio), enquanto o extremo norte — região do Bico do Papagaio — apresenta transição para a Floresta Amazônica (floresta ombrófila e mata de cocais/babaçu).',
        pontosChave: [
          'Não confundir clima semiárido com tropical típico Aw (no TO há estação chuvosa expressiva no verão).',
          'Bico do Papagaio (extremo norte) = zona de transição Cerrado–Amazônia na tríplice divisa TO/PA/MA.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Ilha do Bananal está localizada no rio Araguaia (sudoeste tocantinense) e é a maior ilha fluvial do mundo.',
        pegadinha: 'A Ilha do Bananal situa-se na foz do rio Tocantins e possui origem oceânica.',
      },
      {
        certo: 'A maior parte do território do Tocantins (~87%) é ocupada pelo bioma Cerrado, com transição amazônica no norte (Bico do Papagaio).',
        pegadinha: 'Por integrar a Região Norte, o território tocantinense é integralmente coberto pela Floresta Amazônica equatorial.',
      },
      {
        certo: 'Os fervedouros do Jalapão resultam da ressurgência de águas subterrâneas sob pressão em meio a areia fina.',
        pegadinha: 'O Jalapão é uma depressão marítima salgada localizada na porção oeste do Tocantins.',
      },
    ],
    jurisprudenciaExtra: [
      'Atlas do Tocantins (SEPLAN) e Zoneamento Ecológico-Econômico do Estado do Tocantins',
    ],
    dicasExtras: [
      'Região Norte no mapa IBGE ≠ Bioma Amazônico predominante (TO é predominantemente Cerrado!).',
    ],
  },
  'to-economia-matopiba-infraestrutura': {
    secoesExtras: [
      {
        titulo: '4. MATOPIBA, Ferrovia Norte-Sul e Integração com o Porto do Itaqui',
        conteudo:
          'O Tocantins é peça estratégica da fronteira agrícola do MATOPIBA (acrônimo de Maranhão, Tocantins, Piauí e Bahia — região de expansão de soja, milho, algodão e pecuária de corte em solos de Cerrado corrigidos por tecnologia). No escoamento de grãos, destaca-se a intermodalidade: a produção sai pelas rodovias (BR-153 e BR-010/Belém–Brasília), embarca nos pátios multimodais da FERROVIA NORTE-SUL (ex.: Porto Nacional, Guaraí, Colinas, Palmeirante) e se conecta à Estrada de Ferro Carajás rumo ao PORTO DO ITAQUI (São Luís/MA) — reduzindo drasticamente o custo logístico do Arco Norte em relação aos portos do Sudeste (Santos/Paranaguá).',
        pontosChave: [
          'MATOPIBA = MA + TO + PI + BA (NÃO inclui Mato Grosso nem Pará!).',
          'Escoamento estratégico: Ferrovia Norte-Sul → EFC → Porto do Itaqui (MA).',
        ],
      },
      {
        titulo: '5. Setor de Serviços, Polos Regionais e Desafios Socioeconômicos',
        conteudo:
          'Apesar da força do agronegócio (alta produtividade de grãos e rebanho bovino expressivo), o maior peso no PIB tocantinense ainda pertence ao SETOR TERCIÁRIO (comércio, serviços e administração pública, sobretudo em Palmas). Os principais polos econômicos regionais são: Palmas (capital administrativa, serviços e educação), Araguaína (capital do boi gordo / comércio do norte), Gurupi (agroindústria e comércio no sul), Porto Nacional (hub ferroviário e universitário) e Paraíso do Tocantins (eixo central da BR-153).',
        pontosChave: [
          'Araguaína = principal polo pecuário/comercial do norte do TO; Gurupi = principal polo do sul.',
          'Maior participação no PIB estadual: setor de serviços (terciário).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A sigla MATOPIBA refere-se exclusivamente à fronteira agrícola formada por Maranhão, Tocantins, Piauí e Bahia.',
        pegadinha: 'O acrônimo MATOPIBA inclui Mato Grosso, Tocantins, Pará e Bahia.',
      },
      {
        certo: 'A Ferrovia Norte-Sul permite escoar grãos do Tocantins em direção ao Porto do Itaqui (MA), via Estrada de Ferro Carajás.',
        pegadinha: 'O escoamento ferroviário do Tocantins destina-se exclusivamente ao Porto de Santos através da Ferrovia Transnordestina.',
      },
      {
        certo: 'O setor de serviços (terciário) responde pela maior fatia do PIB tocantinense, seguido pelo agronegócio/indústria.',
        pegadinha: 'A indústria pesada automobilística e siderúrgica representa mais de 70% do PIB do Estado do Tocantins.',
      },
    ],
    jurisprudenciaExtra: [
      'Embrapa — Delimitação Territorial do MATOPIBA e Dados Econômicos IBGE/SEPLAN-TO',
    ],
    dicasExtras: [
      'Lembre sempre: MA-TO-PI-BA (Maranhão, Tocantins, Piauí, Bahia).',
    ],
  },
  'to-sociedade-cultura-povos-indigenas': {
    secoesExtras: [
      {
        titulo: '4. Povos Indígenas, Quilombolas e Proteção Constitucional (Art. 231 CF/88)',
        conteudo:
          'O Tocantins possui significativa diversidade étnica e cultural. Destacam-se povos indígenas como os Xerente (Tocantínia), Karajá/Iny e Javaé (Ilha do Bananal), Apinajé (norte/Tocantinópolis) e Krahô (Goianorte/Itacajá), além de comunidades quilombolas históricas como a comunidade Mumbuca (no Jalapão, berço do manejo sustentável do capim-dourado) e comunidades remanescentes Kalunga/Barra da Aroeira. Na prova policial, o art. 231 da CF/88 e o art. 109, XI (competência da Justiça Federal em disputas sobre direitos indígenas — Súmula 140 STJ) são conexões jurídicas frequentes!',
        pontosChave: [
          'Súmula 140 STJ: compete à Justiça ESTADUAL julgar crime comum em que o indígena figure como autor ou vítima, salvo se envolver disputa de direitos indígenas (aí é Justiça Federal!).',
          'Comunidade Mumbuca (Jalapão/Mateiros) = ícone quilombola e do artesanato em capim-dourado.',
        ],
      },
      {
        titulo: '5. Patrimônio Histórico, Manifestações Culturais e Demografia',
        conteudo:
          'No patrimônio cultural e religioso sobressaem a Festa do Divino Espírito Santo (especialmente em Natividade e Monte do Carmo), as Cavalhadas de Taguatinga, a Romaria do Senhor do Bonfim (Natividade), a arquitetura colonial de Natividade e Porto Nacional e a culinária regional (chambari, peixe na telha, arroz com pequi e doces de buriti/mangaba). Demograficamente, o estado passou por forte urbanização desde 1989, impulsionada pelo crescimento acelerado de Palmas e pela consolidação da rede urbana ao longo da BR-153.',
        pontosChave: [
          'Patrimônio colonial mais antigo do TO: Natividade, Arraias e Porto Nacional.',
          'Prato símbolo típico: chambari e culinária do Cerrado (pequi, buriti).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Pela Súmula 140 do STJ, compete à Justiça Estadual julgar crime envolvendo indígena quando não houver disputa sobre direitos indígenas.',
        pegadinha: 'Todo e qualquer crime em que um indígena seja vítima ou autor é obrigatoriamente julgado pela Justiça Federal.',
      },
      {
        certo: 'Os povos Xerente, Karajá/Iny, Apinajé e Krahô integram o patrimônio indígena do Tocantins.',
        pegadinha: 'Não existem terras indígenas demarcadas nem comunidades quilombolas reconhecidas no território do Tocantins.',
      },
      {
        certo: 'A comunidade quilombola Mumbuca, no Jalapão, é nacionalmente reconhecida pelo artesanato sustentável em capim-dourado.',
        pegadinha: 'A produção artesanal em capim-dourado é originária do litoral maranhense dos Lençóis Maranhenses.',
      },
    ],
    jurisprudenciaExtra: [
      'Art. 231 da CF/88 e Súmula 140 do STJ (Competência criminal envolvendo indígenas)',
    ],
    dicasExtras: [
      'Lembre: Súmula 140 STJ conecta História/Cultura TO com Processo Penal!',
    ],
  },
};
