import type { TopicoTeoriaItem } from './teoriaCompleta';

/**
 * Aprofundamento complementar das disciplinas existentes para cobertura integral
 * dos subitens de PCMA, GMI, SETRAN-ITZ, Agentes de Trânsito Estaduais, PMMA,
 * Polícia Penal e Polícia Federal.
 */
export const TEORIA_EXPANSAO_CARREIRAS_1: Record<string, TopicoTeoriaItem[]> = {
  'legislacao-especial': [
    {
      id: 'lavagem-capitais-9613',
      titulo: 'Lavagem de Dinheiro / Capitais (Lei nº 9.613/1998 e Lei 12.683/2012)',
      subtitulo: 'Fases (Colocação, Ocultação, Integração), 3ª Geração e COAF',
      artigosOuFundamentos: [
        'Lei nº 9.613/1998 (Art. 1º: ocultar ou dissimular natureza, origem, localização, disposição, movimentação ou propriedade)',
        'Lei nº 12.683/2012 (extinguiu o rol taxativo de crimes antecedentes — 3ª geração)',
        'Pena: reclusão de 3 a 10 anos e multa (aumentada de 1/3 a 2/3 se de forma reiterada, por ORCRIM ou por meio de ativos virtuais — Lei 14.478/2022)',
        'Autonomia processual (Art. 2º, II): independe da condenação prévia da infração penal antecedente',
      ],
      resumoDoutrinario:
        'A Lei de Lavagem de Capitais (núcleo essencial da Polícia Federal e da PCMA) adota a 3ª geração: QUALQUER infração penal (crime ou contravenção penal, como jogo do bicho) pode ser antecedente da lavagem. A doutrina divide a lavagem em 3 fases clássicas (não obrigatórias cumulativamente para consumação): Colocação (Placement — inserção do dinheiro ilícito no sistema financeiro), Ocultação/Camadas (Layering — pulverização por empresas de fachada, criptoativos, paraísos fiscais) e Integração (Integration — retorno com aparência lícita). O crime se consuma já na ocultação ou dissimulação. Pessoas obrigadas (bancos, cartórios, joalherias, exchanges de criptoativos) devem comunicar operações suspeitas ao COAF.',
      tabelaComparativa: {
        titulo: 'Fases da Lavagem de Capitais & Atualizações Legais',
        colunas: ['Fase / Instituto', 'Mecanismo Típico', 'Regra de Prova (CEBRASPE / FGV)'],
        linhas: [
          ['1. Colocação (Placement)', 'Depósitos fracionados (smurfing), compras em espécie', 'Introduz o capital ilícito na economia formal'],
          ['2. Ocultação (Layering)', 'Múltiplas transferências, laranjas, offshores, criptoativos', 'Quebra o rastro contábil (rastreabilidade)'],
          ['3. Integração (Integration)', 'Compra de imóveis, empresas, investimentos regulares', 'Recicla o dinheiro com aparência de licitude'],
          ['Majorante Ativos Virtuais', 'Lei nº 14.478/2022 (Marco Legal dos Criptoativos)', 'Aumenta a pena de 1/3 a 2/3 no Art. 1º, § 4º'],
        ],
      },
      mnemonicos: [
        {
          sigla: 'C-O-I (Colocação, Ocultação, Integração)',
          significado: 'As três fases clássicas da lavagem de capitais',
          aplicacao: 'CUIDADO: Não é necessário percorrer as 3 fases para consumar o crime — basta ocultar ou dissimular!',
        },
      ],
      armadilhaBanca:
        'Afirmar que a lavagem de dinheiro exige crime antecedente previsto em rol taxativo ou que contravenção penal não pode ser antecedente. ERRADO! Desde a Lei 12.683/2012, qualquer infração penal (crime ou contravenção) serve de antecedente.',
      questoesRelacionadasIds: ['carreira-pf-lavagem-01'],
    },
    {
      id: 'orcrim-12850',
      titulo: 'Organizações Criminosas (Lei nº 12.850/2013) e Meios de Obtenção de Prova',
      subtitulo: 'Requisitos (4+ pessoas, pena > 4 anos), Colaboração Premiada, Ação Controlada e Infiltração',
      artigosOuFundamentos: [
        'Art. 1º, § 1º: associação de 4 ou mais pessoas estruturalmente ordenada, divisão de tarefas, objetivo de vantagem mediante infrações com pena máxima superior a 4 anos (ou transnacionais)',
        'Art. 3º: Colaboração premiada, captação ambiental, ação controlada, infiltração policial (inclusive virtual — Lei 13.964/19)',
        'Art. 8º: Ação controlada independe de prévia autorização judicial (basta comunicação prévia ao juiz, que estabelecerá limites)',
        'Art. 10: Infiltração de agentes exige autorização judicial circunstanciada, prazo de até 6 meses (prorrogável)',
      ],
      resumoDoutrinario:
        'Não confunda Associação Criminosa (Art. 288 CP: 3 ou mais pessoas, qualquer crime), Associação para o Tráfico (Art. 35 Lei 11.343/06: 2 ou mais pessoas) e Organização Criminosa (Lei 12.850/13: 4 ou mais pessoas + estrutura ordenada + divisão de tarefas + pena máxima SUPERIOR a 4 anos ou caráter transnacional). Na ação controlada (flagrante diferido/prorrogado), a polícia retarda a intervenção para o momento mais eficaz; na Lei 12.850/13 exige apenas COMUNICAÇÃO PRÉVIA ao juiz (diferente da Lei de Drogas Art. 53, II, que exige AUTORIZAÇÃO judicial). O acordo de colaboração premiada é negócio jurídico processual e meio de obtenção de prova — nunca pode fundamentar condenação ou cautelares isoladamente sem corroboração externa (Art. 4º, § 16).',
      tabelaComparativa: {
        titulo: 'Associação Criminosa vs. Tráfico vs. ORCRIM',
        colunas: ['Tipo Penal', 'Mínimo de Agentes', 'Requisito Especial'],
        linhas: [
          ['Associação para o Tráfico (Art. 35 Lei 11.343/06)', '2 ou mais pessoas', 'Fim de praticar crimes dos arts. 33/34'],
          ['Associação Criminosa (Art. 288 CP)', '3 ou mais pessoas', 'Fim específico de cometer crimes (qualquer pena)'],
          ['Organização Criminosa (Lei 12.850/13)', '4 ou mais pessoas', 'Estrutura ordenada + divisão de tarefas + pena máx. > 4 anos'],
        ],
      },
      armadilhaBanca:
        'Dizer que a ação controlada na Lei de Organizações Criminosas (Lei 12.850/13) exige autorização judicial prévia. ERRADO! Na Lei 12.850/13 basta comunicação prévia ao juiz; é na Lei de Drogas (Art. 53, II) que se exige autorização judicial!',
      questoesRelacionadasIds: ['carreira-pf-orcrim-01'],
    },
    {
      id: 'interceptacao-telefonica-9296',
      titulo: 'Interceptação Telefônica e Captação Ambiental (Lei nº 9.296/1996)',
      subtitulo: 'Reserva de Jurisdição, Requisitos Cumulativos, Prazos e Encontro Fortuito (Serendipidade)',
      artigosOuFundamentos: [
        'Art. 5º, XII da CF/88 e Art. 1º da Lei 9.296/1996 (exclusivamente por ordem judicial, para investigação criminal ou instrução penal)',
        'Art. 2º: NÃO admitida se: (I) sem indícios razoáveis; (II) prova puder ser feita por outros meios; (III) crime punido no máximo com DETENÇÃO',
        'Art. 5º: Prazo não excederá 15 dias, renovável por igual tempo uma vez comprovada a indispensabilidade (STF/STJ admitem múltiplas renovações motivadas)',
        'Art. 8º-A (Pacote Anticrime): Captação ambiental para crimes com pena máxima > 4 anos, prazo de 15 dias prorrogável',
      ],
      resumoDoutrinario:
        'A interceptação das comunicações telefônicas e de sistemas de informática/telemática (Art. 1º, parágrafo único) está sujeita à cláusula de reserva de jurisdição (juiz competente — jamais CPI ou Delegado de Polícia). É medida subsidiária (ultima ratio) e restrita a crimes punidos com RECLUSÃO. Contudo, o STF admite o encontro fortuito de provas (serendipidade) quanto a crimes punidos com detenção descobertos licitamente durante interceptação regular de crime com reclusão (se conexos). A gravação clandestina feita por um dos interlocutores (sem conhecimento do outro) NÃO é interceptação telefônica e dispensa ordem judicial, sendo em regra prova lícita para defesa ou comprovação de crime.',
      armadilhaBanca:
        'Confundir interceptação telefônica (terceiro capta sem conhecimento dos dois interlocutores — exige ordem judicial) com gravação ambiental/telefônica feita por um dos próprios interlocutores (em regra lícita sem mandado) ou quebra de sigilo de dados cadastrais/extratos (CPI pode quebrar dados telefônicos, mas NÃO pode interceptar conversas em tempo real).',
      questoesRelacionadasIds: ['carreira-pf-intercep-01'],
    },
    {
      id: 'eca-estatuto-idoso',
      titulo: 'ECA (Lei nº 8.069/1990) e Estatuto da Pessoa Idosa (Lei nº 10.741/2003)',
      subtitulo: 'Ato Infracional, Medidas Socioeducativas, Apreensão em Flagrante e Crimes contra Idosos',
      artigosOuFundamentos: [
        'ECA Art. 2º: Criança até 12 anos incompletos; Adolescente entre 12 e 18 anos',
        'ECA Art. 105: Criança que pratica ato infracional sofre apenas Medidas de Proteção (Art. 101) — NUNCA medida socioeducativa',
        'ECA Art. 121: Internação máxima de 3 anos, reavaliação obrigatória a cada 6 meses, liberação compulsória aos 21 anos',
        'Lei 10.741/2003 (Art. 1º e 95): Pessoa idosa com idade igual ou superior a 60 anos; crimes do Estatuto são de ação penal pública incondicionada',
      ],
      resumoDoutrinario:
        'Para todas as polícias (PCMA, GMI, PMMA, PF e Polícia Penal), a abordagem de menores exige rigor absoluto do ECA: criança (até 12 anos incompletos) NUNCA recebe medida socioeducativa (apenas medida protetiva); adolescente (12 a 18 anos) responde por ato infracional com medidas socioeducativas (advertência, obrigação de reparar dano, PSC, liberdade assistida, semiliberdade e internação — esta última apenas em caso de grave ameaça/violência, reiteração de infrações graves ou descumprimento reiterado, Súmula 492 STJ: tráfico isolado NÃO autoriza internação automática). No Estatuto da Pessoa Idosa (60+ anos), todos os crimes previstos na lei são de ação penal pública incondicionada (Art. 95) e há prioridade especial aos maiores de 80 anos.',
      armadilhaBanca:
        'Afirmar que criança de 11 anos pode cumprir medida socioeducativa de advertência ou liberdade assistida, ou que o tráfico de drogas por si só impõe internação compulsória do adolescente (Súmula 492 STJ proíbe!).',
      questoesRelacionadasIds: ['carreira-pcma-eca-01'],
    },
  ],
  'legislacao-imperatriz': [
    {
      id: 'lei-organica-imperatriz',
      titulo: 'Lei Orgânica do Município de Imperatriz (Estrutura, Poderes e Competências)',
      subtitulo: 'Autonomia Municipal, Poder Legislativo/Executivo, Bens Municipais e Segurança Urbana',
      artigosOuFundamentos: [
        'CF/88 Arts. 29 e 30 c/c Lei Orgânica de Imperatriz (promulgada em 1990 com emendas posteriores)',
        'Competência privativa do Município: legislar sobre assuntos de interesse local, suplementar legislação federal/estadual, organizar trânsito e transporte coletivo local',
        'Guarda Municipal prevista para proteção de bens, serviços e instalações do Município (Art. 144, § 8º CF)',
        'Bens Municipais: uso comum do povo, uso especial e dominicais; alienação de imóveis exige autorização legislativa, interesse público e licitação',
      ],
      resumoDoutrinario:
        'A Lei Orgânica funciona como a "Constituição" do Município de Imperatriz, votada em dois turnos pela Câmara Municipal com interstício mínimo de 10 dias e aprovada por 2/3 dos vereadores (Art. 29 CF). Disciplina a organização dos Poderes Executivo (Prefeito e Secretários) e Legislativo (Câmara de Vereadores — não existe Poder Judiciário Municipal!), a fiscalização contábil (com auxílio do Tribunal de Contas do Estado do Maranhão — TCE/MA), o processo legislativo municipal, a gestão dos bens municipais e as políticas de mobilidade urbana (SETRAN) e segurança municipal (GMI).',
      armadilhaBanca:
        'Afirmar que a Lei Orgânica Municipal é promulgada pelo Prefeito ou que o Município de Imperatriz possui Poder Judiciário próprio ou Tribunal de Contas Municipal. ERRADO! A Lei Orgânica é promulgada pela própria Câmara Municipal, não existe Judiciário municipal e as contas de Imperatriz são fiscalizadas pelo TCE-MA.',
      questoesRelacionadasIds: ['carreira-itz-lom-01'],
    },
  ],
  'administrativo': [
    {
      id: 'licitacoes-14133',
      titulo: 'Nova Lei de Licitações e Contratos (Lei nº 14.133/2021)',
      subtitulo: 'Modalidades (Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo), Dispensa e Inexigibilidade',
      artigosOuFundamentos: [
        'Lei nº 14.133/2021 (revogou integralmente a Lei 8.666/93, Lei do Pregão 10.520/02 e RDC)',
        'Art. 28: 5 modalidades — Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (EXTINTAS: Tomada de Preços e Convite)',
        'Art. 74: Inexigibilidade (inviabilidade de competição — rol exemplificativo)',
        'Art. 75: Dispensa de licitação (competição viável, mas dispensada por lei — rol taxativo)',
      ],
      resumoDoutrinario:
        'A Lei nº 14.133/2021 é obrigatória em todos os concursos policiais atuais (PF, PCMA, Polícia Penal, PMMA e Agentes de Trânsito). As modalidades antigas "Tomada de Preços" e "Convite" foram EXTINTAS, surgindo o "Diálogo Competitivo" para soluções inovadoras. A fase de julgamento de propostas agora precede, como regra, a fase de habilitação (inversão de fases como regra geral). Memorize a diferença de ouro: Inexigibilidade (Art. 74) = competição IMPOSSÍVEL (fornecedor exclusivo, artista consagrado, rol exemplificativo); Dispensa (Art. 75) = competição POSSÍVEL, mas a lei autoriza contratar direto (baixo valor, emergência/calamidade, licitação deserta/fracassada — rol taxativo).',
      mnemonicos: [
        {
          sigla: 'PRE-CON-CON-LEI-DI',
          significado: 'Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo',
          aplicacao: 'As 5 únicas modalidades da Lei 14.133/2021. Se a questão citar Convite ou Tomada de Preços como vigentes = ERRADO!',
        },
      ],
      armadilhaBanca:
        'Incluir "Tomada de Preços" ou "Convite" como modalidades vigentes ou inverter rol taxativo (dispensa) com rol exemplificativo (inexigibilidade).',
      questoesRelacionadasIds: ['carreira-adm-14133-01'],
    },
    {
      id: 'controle-servicos-publicos',
      titulo: 'Controle da Administração Pública e Serviços Públicos (Lei 8.987/95)',
      subtitulo: 'Controle Interno, Externo (TCU/TCE), Judicial (Mérito vs. Legalidade) e Concessão/Permissão',
      artigosOuFundamentos: [
        'CF/88 Arts. 70 a 74: Controle externo pelo Poder Legislativo com auxílio do Tribunal de Contas',
        'Súmula 473 STF: Autotutela (anulação por ilegalidade e revogação por conveniência/oportunidade)',
        'Controle Judicial: restrito à legalidade e juridicidade — Judiciário NÃO revoga ato administrativo por mérito',
        'Lei 8.987/95: Concessão (contrato bilateral, PJ ou consórcio, concorrência/diálogo competitivo) vs Permissão (contrato de adesão, precário, PF ou PJ)',
      ],
      resumoDoutrinario:
        'O controle da Administração divide-se em interno (exercido por cada Poder sobre seus próprios atos, como Corregedorias e Controladorias), externo (Congresso/Assembleias/Câmaras com auxílio dos Tribunais de Contas) e judicial (Sistema Inglês/Jurisdição Una — Art. 5º, XXXV CF). O Poder Judiciário pode anular atos administrativos ilegais (inclusive discricionários quando extrapolam razoabilidade/proporcionalidade), mas JAMAIS pode revogar ato válido por conveniência ou oportunidade. Nos serviços públicos, o princípio da continuidade impede interrupção arbitrária, admitindo corte por inadimplência apenas mediante aviso prévio (Lei 8.987/95).',
      armadilhaBanca:
        'Afirmar que o Poder Judiciário pode revogar ato administrativo discricionário inconveniente, ou que a permissão de serviço público exige exclusivamente pessoa jurídica (errado: permissão admite pessoa física ou jurídica, enquanto concessão exige pessoa jurídica ou consórcio).',
      questoesRelacionadasIds: ['carreira-adm-controle-01'],
    },
  ],
  'constitucional': [
    {
      id: 'organizacao-estado-competencias',
      titulo: 'Organização do Estado, Repartição de Competências e Poderes (Arts. 18 a 32 e 109 CF)',
      subtitulo: 'União, Estados, DF e Municípios — Competência Privativa (Trânsito/Penal) vs. Concorrente e Justiça Federal',
      artigosOuFundamentos: [
        'Art. 18 CF: União, Estados, DF e Municípios são todos entes autônomos (soberania pertence apenas à República Federativa do Brasil)',
        'Art. 22, I e XI CF: Compete PRIVATIVAMENTE à União legislar sobre Direito Penal, Processual e TRÂNSITO E TRANSPORTE',
        'Art. 23, XII CF: Competência material COMUM (todos os entes) estabelecer e implantar política de educação para segurança do trânsito',
        'Art. 109 CF: Competência dos Juízes Federais (crimes contra bens/serviços/interesses da União, autarquias e empresas públicas federais — EXCLUI Sociedades de Economia Mista!)',
      ],
      resumoDoutrinario:
        'Ponto de máxima cobrança para Polícia Federal, Trânsito e PCMA: a União tem competência PRIVATIVA para legislar sobre trânsito, direito penal e processual (Art. 22 — delegável aos Estados via Lei Complementar apenas para questões específicas), razão pela qual lei municipal ou estadual NÃO pode criar novas infrações ou isentar penalidades do CTB. Já educar para a segurança no trânsito é competência material COMUM (Art. 23, XII). Na competência criminal federal (Art. 109, IV CF — crucial para PF), crimes praticados em detrimento de bens/serviços de autarquias (INSS) e empresas públicas federais (Caixa Econômica, Correios) são da Justiça Federal; crimes contra Sociedades de Economia Mista federais (Banco do Brasil, Petrobras) vão para a JUSTIÇA ESTADUAL (Súmula 42 STJ)!',
      armadilhaBanca:
        'Dizer que furto/roubo contra o Banco do Brasil ou Petrobras é de competência da Justiça Federal/Polícia Federal (ERRADO — Súmula 42 STJ: Sociedade de Economia Mista = Justiça Estadual; Caixa Econômica Federal/Correios = Empresa Pública = Justiça Federal).',
      questoesRelacionadasIds: ['carreira-const-comp-01'],
    },
  ],
  'penal': [
    {
      id: 'crimes-fe-publica',
      titulo: 'Crimes contra a Fé Pública (Arts. 289 a 311-A do Código Penal)',
      subtitulo: 'Moeda Falsa, Falsidade Documental (Pública vs. Particular), Falsidade Ideológica e Uso de Documento Falso',
      artigosOuFundamentos: [
        'Art. 289 CP: Moeda Falsa — competência da Justiça Federal (salvo falsificação grosseira: estelionato na Justiça Estadual — Súmula 73 STJ)',
        'Art. 297 CP: Falsificação de documento público (reclusão 2 a 6 anos; § 2º equipara testamento particular, duplicata, cheque e cartão de crédito/débito)',
        'Art. 299 CP: Falsidade Ideológica (documento materialmente verdadeiro, mas com conteúdo/declaração falsa)',
        'Art. 304 CP: Uso de documento falso (crime formal; se o próprio falsificador usa o documento, absorve-se o uso — post factum impunível)',
      ],
      resumoDoutrinario:
        'Tema favorito de PF, PCMA e Agentes de Trânsito (CNH/CRLV falsos): na falsidade MATERIAL (Arts. 297/298), altera-se a forma física do documento (rasura, montagem, adulteração de papel/chip); na falsidade IDEOLÓGICA (Art. 299), a forma é autêntica, mas o conteúdo intelectual inserido é mentiroso. Atenção à Súmula 73 do STJ: a utilização de papel-moeda grosseiramente falsificado configura, em tese, o crime de ESTELIONATO (da competência da Justiça Estadual), e não moeda falsa! Já a falsificação de moeda capaz de enganar o homem médio atrai a competência da Polícia Federal e da Justiça Federal (Art. 109 CF), sem aplicação do princípio da insignificância.',
      armadilhaBanca:
        'Confundir falsidade material (adulterar CNH ou diploma) com falsidade ideológica (declarar dado falso em documento verdadeiro), ou aplicar o crime de moeda falsa quando a nota é grosseiramente falsa (Súmula 73 STJ = estelionato estadual!).',
      questoesRelacionadasIds: ['carreira-penal-fe-01'],
    },
  ],
  'processual-penal': [
    {
      id: 'provas-nulidades-cpp',
      titulo: 'Teoria Geral das Provas, Provas Ilícitas e Reconhecimento de Pessoas (Arts. 155 a 250 CPP)',
      subtitulo: 'Livre Convencimento Motivado, Frutos da Árvore Envenenada, Fonte Independente e Art. 226 CPP (STJ)',
      artigosOuFundamentos: [
        'Art. 155 CPP: O juiz NÃO pode fundamentar condenação EXCLUSIVAMENTE nos elementos informativos colhidos na investigação (ressalvadas provas cautelares, não repetíveis e antecipadas)',
        'Art. 157 CPP: Provas ilícitas e ilícitas por derivação devem ser desentranhadas — exceções: fonte independente e descoberta inevitável',
        'Art. 226 CPP (STJ HC 598.886): O procedimento de reconhecimento fotográfico/pessoal é OBRIGATÓRIO (não mera recomendação), sob pena de nulidade do reconhecimento',
        'Art. 158 CPP: Exame de corpo de delito obrigatório nas infrações que deixam vestígios (confissão do acusado NÃO o supre)',
      ],
      resumoDoutrinario:
        'No processo penal brasileiro vigora o sistema do Livre Convencimento Motivado (persuasão racional) — não existe hierarquia absoluta entre provas (a confissão NÃO é a rainha das provas e não supre o exame de corpo de delito nos crimes não transeuntes, Art. 158). As provas ilícitas (obtidas com violação constitucional/legal) contaminam as provas derivadas (Teoria dos Frutos da Árvore Envenenada), salvo se demonstrada fonte independente ou descoberta inevitável (Art. 157, §§ 1º e 2º). Atenção máxima à jurisprudência recente do STJ: o reconhecimento de suspeitos previsto no Art. 226 do CPP (descrição prévia + alinhamento com semelhantes) é garantia mínima obrigatória; o mero reconhecimento fotográfico informal em delegacia sem observância do Art. 226 é inválido.',
      armadilhaBanca:
        'Afirmar que a confissão detalhada do réu dispensa o exame de corpo de delito em crimes que deixam vestígios (ERRADO — Art. 158 CPP veda!), ou que o rito do Art. 226 do CPP é mera recomendação facultativa.',
      questoesRelacionadasIds: ['carreira-cpp-provas-01'],
    },
  ],
  'portugues': [
    {
      id: 'redacao-oficial-mrpr',
      titulo: 'Redação Oficial (Manual de Redação da Presidência da República — 3ª Edição)',
      subtitulo: 'Atributos, Padrão Ofício, Pronomes de Tratamento e Fechos (Atenciosamente vs. Respeitosamente)',
      artigosOuFundamentos: [
        'Atributos da Redação Oficial: Clareza, Precisão, Objetividade, Concisão, Coesão, Coerência, Impessoalidade, Formalidade e Padronização',
        'Padrão Ofício (3ª Ed. MRPR): unificou Ofício, Aviso e Memorando em um único expediente — o OFÍCIO',
        'Fechos oficiais: "Respeitosamente," (para autoridades superiores, inclusive Presidente da República) e "Atenciosamente," (mesma hierarquia ou inferior)',
        'Concordância com pronomes de tratamento (Vossa Excelência / Vossa Senhoria): verbo na 3ª PESSOA (e adjetivo concorda com o SEXO da autoridade)',
      ],
      resumoDoutrinario:
        'Cobrado constantemente em PF, PCMA, Polícia Penal, PMMA e DETRANs: a 3ª edição do Manual de Redação da Presidência da República (MRPR) aboliu a distinção entre Ofício, Aviso e Memorando — todos adotam o Padrão Ofício. Use "Vossa Excelência" para falar COM a autoridade e "Sua Excelência" para falar SOBRE ela. Os verbos e pronomes possessivos ficam SEMPRE na 3ª pessoa ("Vossa Excelência encaminhou seu ofício", nunca "vosso"). Já os adjetivos concordam com o gênero real da pessoa ("Vossa Excelência está atento" para homem / "atenta" para mulher — silepse de gênero). O vocativo para o Presidente da República é "Excelentíssimo Senhor Presidente da República," e para demais autoridades de Vossa Excelência é "Senhor [Cargo],".',
      armadilhaBanca:
        'Usar "vosso" com Vossa Excelência ("Vossa Excelência assinou vosso parecer" = ERRADO; correto: "seu parecer") ou usar "Digníssimo" / "Ilustríssimo" (ambos abolidos pelo MRPR!).',
      questoesRelacionadasIds: ['carreira-port-mrpr-01'],
    },
  ],
};
