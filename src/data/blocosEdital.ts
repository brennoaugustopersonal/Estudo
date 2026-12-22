/**
 * Catálogo de tópicos dos editais militares: [nome, aula, itens separados por "|"].
 * A chave compõe o ID do tópico na carreira ("pm-al-port-interp") e o índice do item compõe a
 * chave de progresso do aluno: não renomeie chaves nem mude a ordem dos itens; acrescente no fim.
 */
export type Bloco = [nome: string, aula: string, itens: string];

export const BLOCOS_EDITAL = {
  // Língua Portuguesa
  'port-interp': ['Interpretação de Texto, Coesão e Reescrita', 'interpretacao-reescrita-coesao', 'Compreensão, inferência e ideia central|Coesão: referência, conectivos e sequência|Reescrita de frases com o mesmo sentido'],
  'port-tipos': ['Tipos e Gêneros Textuais, Figuras e Funções da Linguagem', 'port-tipologia-figuras-funcoes-linguagem', 'Narração, descrição, dissertação, exposição e injunção|Gêneros textuais e variação linguística|Figuras e funções da linguagem'],
  'port-ortog': ['Ortografia, Acentuação e Colocação Pronominal', 'ortografia-acentuacao-colocacao-pronominal', 'Ortografia oficial e emprego do hífen|Regras de acentuação gráfica|Próclise, mesóclise e ênclise'],
  'port-morf': ['Classes de Palavras, Verbos e Vozes Verbais', 'port-morfologia-vozes-verbais', 'Classes de palavras e seu emprego|Tempos, modos e correlação verbal|Voz ativa, passiva e reflexiva|Formação de palavras'],
  'port-sint': ['Sintaxe da Oração e do Período', 'port-sintaxe-periodo-composto', 'Termos da oração|Orações coordenadas e subordinadas|Valor das conjunções'],
  'port-pont': ['Pontuação', 'pontuacao-virgula-sintaxe', 'Vírgula entre os termos da oração|Vírgula nas orações adjetivas e adverbiais|Ponto e vírgula, dois-pontos, travessão e aspas'],
  'port-gram': ['Crase', 'crase-regras-ouro', 'Casos obrigatórios|Casos proibidos|Casos facultativos'],
  'port-conc': ['Concordância Verbal e Nominal', 'concordancia-verbal-nominal', 'Sujeito simples, composto e expressões partitivas|Haver, fazer e partícula "se"|Concordância nominal'],
  'port-reg': ['Regência e Pronomes Relativos', 'regencia-pronomes-relativos', 'Regência verbal|Regência nominal|Preposição antes do pronome relativo'],
  'port-sem': ['Significação das Palavras', 'port-interpretacao-semantica-provas', 'Sinônimos, antônimos, homônimos e parônimos|Denotação, conotação e polissemia|Ambiguidade e efeito de sentido'],
  'port-redof': ['Redação Oficial', 'port-semantica-tipologia-redacao-oficial', 'Atributos da redação oficial|Padrão ofício, fecho e pronomes de tratamento|Adequação da linguagem ao documento'],
  'port-lit': ['Literatura Brasileira', 'port-literatura-escolas', 'Quinhentismo, Barroco e Arcadismo|Romantismo, Realismo, Parnasianismo e Simbolismo|Modernismo e literatura contemporânea'],
  'geo-red': ['Redação Dissertativa', 'red-dissertacao-policial-cebraspe', 'Tese, argumentos e conclusão|Coesão, coerência e atendimento ao tema|Norma-padrão e limite de linhas'],

  // Línguas estrangeiras
  'ing-read': ['Inglês: Leitura e Vocabulário', 'le-ingles-instrumental-prf', 'Compreensão de texto e inferência|Cognatos, falsos cognatos e vocabulário em contexto|Conectivos e referência pronominal'],
  'ing-gram': ['Inglês: Gramática Aplicada', 'le-textos-tecnicos-internacionais', 'Tempos verbais e verbos modais|Voz passiva, condicionais e discurso indireto|Preposições, pronomes e comparativos'],
  esp: ['Espanhol: Leitura e Gramática', 'le-espanhol-instrumental-prf', 'Compreensão de texto|Falsos cognatos|Artigos, pronomes, verbos e conectivos'],

  // Raciocínio lógico e matemática
  'rlm-logica': ['Proposições, Conectivos e Tabela-Verdade', 'conectivos-tabelas-verdade', 'Proposição simples e composta|Tabela-verdade, tautologia e contradição|Condição suficiente e necessária'],
  'rlm-neg': ['Negação e Equivalência Lógica', 'negacao-equivalencia-de-morgan', 'Leis de De Morgan|Negação e equivalências da condicional|Negação de quantificadores'],
  'rlm-arg': ['Argumentação e Diagramas Lógicos', 'rlm-argumentacao-diagramas-silogismos', 'Premissas, conclusão e validade|Silogismos e diagramas|Verdades, mentiras e associação lógica'],
  'rlm-conj': ['Conjuntos', 'conjuntos-diagramas-quantificadores', 'Pertinência, inclusão e operações|Problemas com dois e três conjuntos|Conjuntos numéricos'],
  'rlm-mat': ['Razão, Proporção, Regra de Três e Porcentagem', 'matematica-porcentagem-regra-tres-combinatoria', 'Regra de três e divisão proporcional|Aumentos, descontos e juros simples|Porcentagem em situações-problema'],
  'rlm-comb': ['Contagem e Probabilidade', 'rlm-conjuntos-combinatoria', 'Princípio fundamental da contagem|Permutação, arranjo e combinação|Probabilidade de eventos simples e compostos'],
  'mat-fin': ['Juros e Sistemas Lineares', 'rlm-matrizes-sistemas-juros-compostos', 'Juros simples e compostos|Descontos e taxas|Sistemas de equações'],
  'mat-basica': ['Números, Frações, MMC, MDC e Equações', 'mat-basica-numeros-equacoes', 'Operações com inteiros, frações e decimais|MMC, MDC e divisibilidade|Potenciação e radiciação|Equações e sistemas do 1º e do 2º grau|Unidades de medida'],
  'mat-func': ['Funções, Logaritmos e Progressões', 'mat-funcoes-pa-pg-log', 'Função afim e quadrática|Função exponencial e logarítmica|Progressões aritméticas e geométricas'],
  'mat-geo': ['Geometria Plana, Espacial e Trigonometria', 'mat-geometria-trigonometria', 'Áreas e perímetros|Volumes de prismas, cilindros, cones e esferas|Pitágoras e razões trigonométricas'],
  'mat-matriz': ['Matrizes, Determinantes, Sistemas e Combinatória', 'mat-combinatoria-probabilidade-matrizes', 'Matrizes e determinantes|Sistemas lineares|Binômio de Newton e probabilidade'],
  'mat-poli': ['Polinômios, Complexos e Geometria Analítica', 'mat-polinomios-complexos-analitica', 'Polinômios e equações algébricas|Números complexos|Reta e circunferência|Cônicas'],
  estat: ['Estatística Básica', 'estat-posicao-dispersao', 'Média, moda e mediana|Variância e desvio-padrão|Leitura de tabelas e gráficos'],

  // Informática
  'inf-so': ['Windows e Linux', 'inf-windows-linux-comandos-permissoes', 'Arquivos, pastas e atalhos|Configurações e gerenciador de tarefas|Linux: comandos e permissões'],
  'inf-off': ['Editores de Texto e Apresentações', 'inf-word-powerpoint-writer', 'Word e Writer: formatação e revisão|PowerPoint e Impress|Atalhos e formatos de arquivo'],
  'inf-plan': ['Planilhas', 'inf-office-calc-navegadores-lgpd', 'Fórmulas e funções|Referências relativas e absolutas|Gráficos e filtros'],
  'inf-net': ['Redes, Internet, Navegadores e Nuvem', 'redes-protocolos-nuvem-navegadores', 'Internet, intranet e protocolos|Navegadores e correio eletrônico|Armazenamento e computação em nuvem'],
  'inf-seg': ['Segurança da Informação', 'seguranca-informacao-malware', 'Vírus, worms, ransomware e phishing|Antivírus, firewall e senhas|Backup'],
  'inf-hw': ['Hardware e Memórias', 'inf-hardware-memorias-armazenamento', 'Processador, memórias e armazenamento|Periféricos e interfaces|Unidades de medida'],
  'inf-ia': ['Busca, Software Livre e Inteligência Artificial', 'inf-internet-busca-software-livre-ia', 'Operadores de busca|Software livre e licenças|Noções de inteligência artificial'],

  // Direito Constitucional
  'const-princ': ['Princípios Fundamentais', 'const-fundamentos-principios-internacionais', 'Fundamentos e objetivos da República|Separação dos poderes|Relações internacionais'],
  'const-5': ['Direitos e Garantias Fundamentais (art. 5º)', 'art-5-garantias-fundamentais', 'Direitos individuais e coletivos|Prisão, domicílio e sigilo|Remédios constitucionais'],
  'const-nac': ['Nacionalidade e Direitos Políticos', 'nacionalidade-direitos-politicos', 'Brasileiros natos e naturalizados|Alistamento e elegibilidade|Inelegibilidade, perda e suspensão|Partidos políticos'],
  'const-org': ['Organização do Estado', 'const-organizacao-estado-competencias', 'União, estados, Distrito Federal e municípios|Competências|Intervenção'],
  'const-adm': ['Administração Pública e Servidores (arts. 37 a 42)', 'administracao-publica-cf-37-41', 'Princípios e concurso público|Acumulação, teto e estabilidade|Militares dos estados (art. 42)'],
  'const-pod': ['Poderes e Funções Essenciais à Justiça', 'const-poderes-funcoes-essenciais-defesa', 'Legislativo, Executivo e Judiciário|Ministério Público, Advocacia e Defensoria|Estado de defesa, estado de sítio e Forças Armadas'],
  'const-144': ['Segurança Pública (art. 144)', 'art-144-seguranca-publica', 'Órgãos de segurança e suas competências|Polícias militares e corpos de bombeiros|Guardas municipais e segurança viária'],
  'const-ordsoc': ['Ordem Social', 'const-ordem-social-seguridade-familia', 'Seguridade social|Educação, meio ambiente e povos indígenas|Família, criança, adolescente e idoso'],
  'const-teoria': ['Teoria da Constituição e Aplicação das Normas', 'const-teoria-aplicabilidade-normas', 'Conceito e classificação|Eficácia das normas|Poder constituinte e interpretação'],
  'const-cc': ['Controle de Constitucionalidade', 'controle-constitucionalidade-funcoes-essenciais', 'Controle difuso e concentrado|Ações do controle concentrado|Efeitos da decisão'],

  // Direito Administrativo
  'adm-atos': ['Princípios e Atos Administrativos', 'principios-atos-administrativos', 'Princípios expressos e implícitos|Requisitos e atributos do ato|Anulação, revogação e convalidação'],
  'adm-org': ['Organização Administrativa', 'organizacao-administrativa-indireta', 'Centralização, descentralização e desconcentração|Autarquias, fundações e empresas estatais|Terceiro setor'],
  'adm-pod': ['Poderes Administrativos e Serviços Públicos', 'adm-poderes-policia-servicos-publicos', 'Poder hierárquico, disciplinar e regulamentar|Poder de polícia|Uso e abuso do poder|Concessão e permissão de serviços'],
  'adm-lic': ['Licitações e Contratos (Lei 14.133/2021)', 'adm-licitacoes-contratos-14133', 'Modalidades e fases|Dispensa e inexigibilidade|Contratos e sanções'],
  'adm-improb': ['Improbidade Administrativa', 'improbidade-administrativa-14230', 'Dolo e sujeitos do ato|Enriquecimento ilícito, dano ao erário e violação de princípios|Sanções e prescrição'],
  'adm-ag': ['Agentes Públicos', 'agentes-publicos-processo-administrativo', 'Cargo, emprego e função|Provimento e vacância|Responsabilidades'],
  'adm-resp': ['Responsabilidade Civil do Estado', 'responsabilidade-civil-estado', 'Responsabilidade objetiva e risco administrativo|Omissão do Estado|Excludentes e ação de regresso'],
  'adm-proc': ['Processo Administrativo e Controle', 'adm-processo-9784-controle-improbidade', 'Lei 9.784/1999: princípios e prazos|Recurso e decadência|Controle interno, externo e judicial'],
  'adm-lai': ['Acesso à Informação e Proteção de Dados', 'adm-lai-lgpd', 'Lei 12.527/2011: transparência e prazos|Informação sigilosa e informação pessoal|Lei 13.709/2018: conceitos, bases legais e direitos'],

  // Direito Penal
  'penal-lei': ['Aplicação da Lei Penal', 'penal-aplicacao-lei-tempo-espaco', 'Legalidade e anterioridade|Lei penal no tempo|Lei penal no espaço'],
  'penal-geral': ['Teoria do Crime', 'teoria-do-crime-tripartite', 'Fato típico: conduta, resultado e nexo|Dolo, culpa e erro|Consumação, tentativa e desistência voluntária'],
  'penal-ilic': ['Ilicitude, Culpabilidade e Concurso de Pessoas', 'excludentes-ilicitude-concurso-pessoas', 'Legítima defesa, estado de necessidade e estrito cumprimento|Imputabilidade|Autoria e participação'],
  'penal-conc': ['Concurso de Pessoas e de Crimes', 'penal-concurso-pessoas-crimes', 'Concurso de pessoas|Concurso material, formal e crime continuado|Erro na execução'],
  'penal-pena': ['Penas e Dosimetria', 'penal-aplicacao-pena-dosimetria', 'Espécies de pena e regimes|Dosimetria em três fases|Substituição e suspensão da pena'],
  'penal-ext': ['Extinção da Punibilidade', 'penal-extincao-punibilidade-crimes-especie', 'Prescrição|Decadência, perempção e renúncia|Anistia, graça e indulto'],
  'penal-vida': ['Crimes contra a Pessoa', 'crimes-contra-vida-feminicidio-2024', 'Homicídio e feminicídio|Lesão corporal|Aborto, infanticídio e auxílio ao suicídio'],
  'penal-honra': ['Crimes contra a Honra e a Liberdade Individual', 'penal-honra-liberdade-individual', 'Calúnia, difamação e injúria|Ameaça, perseguição e constrangimento ilegal|Sequestro e violação de domicílio'],
  'penal-patr': ['Crimes contra o Patrimônio', 'crimes-contra-patrimonio', 'Furto e roubo|Extorsão e sequestro|Estelionato, apropriação e receptação'],
  'penal-sex': ['Crimes contra a Dignidade Sexual', 'penal-dignidade-sexual-lei-15280', 'Estupro e estupro de vulnerável|Importunação e assédio sexual|Ação penal e aumento de pena'],
  'penal-fe': ['Crimes contra a Fé Pública e a Administração da Justiça', 'penal-fe-publica-administracao-justica', 'Falsidade documental e de identidade|Denunciação caluniosa e falso testemunho|Favorecimento e fuga'],
  'penal-adm': ['Crimes contra a Administração Pública', 'crimes-contra-administracao-publica', 'Peculato, concussão e corrupção passiva|Prevaricação e condescendência|Resistência, desobediência e desacato'],

  // Direito Processual Penal
  'cpp-ip': ['Inquérito Policial', 'inquerito-policial-caracteristicas', 'Características e instauração|Prazos e diligências|Arquivamento'],
  'cpp-acao': ['Ação Penal e Acordo de Não Persecução', 'acao-penal-competencia-anpp', 'Ação pública e ação privada|Representação e requisição|Acordo de não persecução penal'],
  'cpp-prisao': ['Prisão em Flagrante e Medidas Cautelares', 'prisoes-flagrante-cautelares', 'Espécies de flagrante|Nota de culpa e audiência de custódia|Preventiva, temporária e fiança'],
  'cpp-prova': ['Provas, Busca Pessoal e Cadeia de Custódia', 'provas-busca-domiciliar-interceptacao', 'Meios de prova e prova ilícita|Busca pessoal e domiciliar|Cadeia de custódia'],
  'cpp-comp': ['Jurisdição e Competência', 'cpp-competencia-criminal', 'Lugar da infração|Conexão e continência|Prerrogativa de função'],
  'cpp-rec': ['Habeas Corpus, Recursos e Nulidades', 'cpp-recursos-habeas-corpus-nulidades', 'Habeas corpus|Recursos|Nulidades'],
  'cpp-proc': ['Procedimentos e Tribunal do Júri', 'cpp-procedimentos-citacoes-juri', 'Procedimento comum|Citação e intimação|Tribunal do Júri'],

  // Legislação extravagante
  'leg-drogas': ['Lei de Drogas (11.343/2006)', 'lei-drogas-porte-trafico', 'Porte para consumo|Tráfico e causas de aumento|Procedimento e apreensão'],
  'leg-armas': ['Estatuto do Desarmamento (10.826/2003)', 'leg-desarmamento-10826-completo', 'Posse e porte|Disparo, tráfico e comércio ilegal|Registro e apreensão'],
  'leg-abuso': ['Abuso de Autoridade (13.869/2019)', 'abuso-autoridade-13869', 'Sujeitos e finalidade específica|Crimes em espécie|Efeitos da condenação'],
  'leg-tortura': ['Tortura, Racismo e Injúria Racial', 'tortura-racismo-injuria-racial', 'Lei 9.455/1997: modalidades de tortura|Lei 7.716/1989: racismo|Injúria racial'],
  'leg-hediondos': ['Crimes Hediondos (8.072/1990)', 'crimes-hediondos-8072', 'Rol dos crimes|Vedações e regime|Progressão'],
  'leg-orcrim': ['Organizações Criminosas (12.850/2013)', 'organizacoes-criminosas-12850', 'Conceito e crimes|Colaboração premiada|Meios de obtenção de prova'],
  'leg-penha': ['Lei Maria da Penha (11.340/2006)', 'lei-maria-da-penha-desarmamento', 'Formas de violência|Medidas protetivas de urgência|Atendimento policial e descumprimento'],
  'leg-eca': ['Estatuto da Criança e do Adolescente', 'leg-eca-ato-infracional-crimes', 'Direitos fundamentais e conselho tutelar|Ato infracional e apreensão|Crimes do ECA'],
  'leg-jecrim': ['Juizados Especiais Criminais (9.099/1995)', 'leg-jecrim-9099', 'Infração de menor potencial ofensivo|Termo circunstanciado|Transação e suspensão do processo'],
  'leg-idoso': ['Idoso e Pessoa com Deficiência', 'leg-idoso-pcd-crimes', 'Estatuto da Pessoa Idosa|Estatuto da Pessoa com Deficiência|Crimes em espécie'],
  'leg-amb': ['Crimes Ambientais (9.605/1998)', 'amb-crimes-9605-lei-15587', 'Crimes contra a fauna e a flora|Poluição|Responsabilidade da pessoa jurídica'],
  'leg-intercep': ['Interceptação Telefônica (9.296/1996)', 'leg-interceptacao-9296-tortura-9455', 'Requisitos e prazo|Captação ambiental|Crimes da lei'],
  'leg-lavagem': ['Lavagem de Dinheiro (9.613/1998)', 'leg-orcrim-12850-lavagem-9613', 'Fases e condutas|Crime antecedente|Colaboração e COAF'],
  'leg-contrav': ['Lei das Contravenções Penais', 'leg-contravencoes-3688', 'Parte geral do Decreto-Lei 3.688/1941|Contravenções em espécie|Competência e ação penal'],
  'leg-henry': ['Lei Henry Borel (14.344/2022)', 'leg-henry-borel-14344', 'Violência doméstica contra criança e adolescente|Medidas protetivas e afastamento do agressor|Dever de comunicar'],
  'leg-igual': ['Igualdade Racial e de Gênero', 'leg-igualdade-racial-genero', 'Estatuto da Igualdade Racial (Lei 12.288/2010)|Racismo e injúria racial|Convenções internacionais e políticas de gênero'],
  'leg-lep': ['Execução Penal (7.210/1984)', 'lep-progressao-remicao-saida', 'Direitos e deveres do preso|Faltas e sanções|Progressão e benefícios'],
  ctb: ['Crimes de Trânsito', 'ctb-crimes-transito-302-312b', 'Homicídio e lesão culposos na direção|Embriaguez ao volante|Racha, fuga e omissão de socorro'],
  'ctb-normas': ['Normas de Circulação e Conduta', 'ctb-normas-circulacao-preferencia', 'Preferência e ultrapassagem|Velocidade e estacionamento|Pedestres e veículos de emergência'],
  'ctb-pen': ['Infrações, Penalidades e Medidas Administrativas', 'ctb-penalidades-medidas-adm', 'Infrações e pontuação|Penalidades|Medidas administrativas'],

  // Direitos humanos, segurança pública e gestão
  'dh-teoria': ['Teoria dos Direitos Humanos', 'dh-teoria-geracoes-cadh', 'Conceito, gerações e características|Direitos humanos na Constituição|Grupos vulneráveis'],
  'dh-trat': ['Declaração Universal e Pacto de San José', 'tratados-dudh-pacto-san-jose', 'Declaração Universal|Convenção Americana|Hierarquia dos tratados'],
  'dh-forca': ['Uso da Força', 'uso-forca-regras-mandela-vulneraveis', 'Princípios do uso da força|Lei 13.060/2014 e instrumentos de menor potencial ofensivo|Abordagem de grupos vulneráveis'],
  susp: ['Sistema Único de Segurança Pública (13.675/2018)', 'susp-lei-13675-2018', 'Princípios e objetivos|Integrantes|Conselhos e fundos'],
  crimin: ['Criminologia: Conceito, Objeto e Escolas', 'criminologia-escolas-cifra-negra', 'Conceito, métodos e objetos|Escolas criminológicas|Teorias sociológicas do crime'],
  'crimin-prev': ['Prevenção, Vitimologia e Reação Social', 'crim-prevencao-vitimologia-reacao', 'Prevenção primária, secundária e terciária|Vitimologia|Modelos de reação ao crime'],
  intel: ['Atividade de Inteligência', 'int-atividade-inteligencia-pni-sisbin', 'Inteligência e contrainteligência|Sistema Brasileiro de Inteligência|Produção do conhecimento'],
  etica: ['Ética no Serviço Público', 'prf-etica-servico-publico', 'Ética e moral|Deveres e vedações do servidor|Conflito entre legalidade e conduta'],
  admg: ['Administração: Planejamento e Estrutura', 'admg-funcoes-planejamento-estrutura', 'Funções administrativas|Planejamento estratégico, tático e operacional|Estruturas organizacionais'],
  'admg-pes': ['Gestão de Pessoas, Qualidade e Processos', 'admg-pessoas-motivacao-qualidade-processos', 'Motivação, liderança e comunicação|Qualidade e melhoria contínua|Gestão por processos'],
  relint: ['Relações Interpessoais no Trabalho', 'admg-relacoes-interpessoais', 'Comunicação e escuta|Trabalho em equipe e conflitos|Inteligência emocional e atendimento'],
  civil: ['Direito Civil: Parte Geral', 'civ-lindb-pessoas-personalidade', 'Pessoas naturais e jurídicas|Bens|Fatos e negócios jurídicos'],
  pciv: ['Processo Civil', 'civ-processo-civil-tutelas', 'Normas fundamentais|Atos e prazos|Tutelas provisórias'],

  // Direito militar
  'mil-cpm': ['Crime Militar (art. 9º do CPM)', 'cpm-crime-militar-art9', 'Crime propriamente e impropriamente militar|Art. 9º e Lei 13.491/2017|Penas principais e acessórias'],
  'mil-cpm-esp': ['Crimes Militares em Espécie', 'cpm-crimes-especie', 'Motim, revolta e violência contra superior|Deserção e abandono de posto|Crimes contra a pessoa e o patrimônio'],
  'mil-cpm-disc': ['Crimes contra a Autoridade, a Disciplina e o Serviço', 'mil-crimes-autoridade-disciplina-servico', 'Desrespeito e desacato a superior|Insubordinação e recusa de obediência|Embriaguez e dormir em serviço'],
  'mil-cppm': ['Inquérito Policial Militar e Prisão', 'cppm-ipm-prisao-militar', 'Polícia judiciária militar|IPM: prazos e encarregado|Prisão em flagrante'],
  'mil-cppm-caut': ['Menagem, Prisão Preventiva e Processo Militar', 'mil-ipm-prisao-menagem-cppm', 'Menagem|Prisão preventiva e provisória|Deserção e procedimentos especiais'],
  'mil-14751': ['Lei Orgânica Nacional das PMs e dos CBMs (14.751/2023)', 'lei-organica-14751-2023', 'Princípios, diretrizes e competências|Ingresso, hierarquia, garantias e vedações|Organização básica e quadros'],
  'cbm-leg-14751': ['Lei Orgânica Nacional das PMs e dos CBMs (14.751/2023)', 'lei-organica-14751-2023', 'Princípios, diretrizes e competências|Ingresso, hierarquia, garantias e vedações|Organização básica e quadros'],
  'mil-r200': ['Decreto-Lei 667/1969 e Regulamento R-200', 'mil-dl667-r200', 'Competência e estrutura das polícias militares|Hierarquia e pessoal|Conceitos do Decreto 88.777/1983'],
  'est-mil': ['Estatuto dos Militares (Lei 6.880/1980)', 'mil-estatuto-militares-6880', 'Hierarquia, disciplina e círculos|Valor, ética e deveres militares|Direitos, prerrogativas e situações especiais'],

  // Bombeiros
  'cbm-fogo': ['Teoria do Fogo, Classes de Incêndio e Extintores', 'cbm-teoria-fogo-classes-extintores', 'Tetraedro do fogo e fases do incêndio|Classes A, B, C, D e K|Métodos de extinção e agentes extintores'],
  'cbm-aph': ['Primeiros Socorros e Atendimento Pré-Hospitalar', 'cbm-aph-xabcde-rcp-queimaduras', 'Avaliação da vítima (XABCDE) e hemorragias|Reanimação cardiopulmonar e DEA|Queimaduras, fraturas e transporte'],
  'cbm-defciv': ['Salvamento, Proteção e Defesa Civil', 'cbm-salvamento-defesa-civil-12608', 'Lei 12.608/2012 e ciclo da defesa civil|Salvamento em altura, terrestre e aquático|Sistema de comando de incidentes'],
  'cbm-sci': ['Segurança contra Incêndio e Pânico', 'cbm-seguranca-incendio-panico', 'Medidas de segurança e saídas de emergência|Licenciamento, vistoria e fiscalização|Lei 13.425/2017 e normas estaduais'],

  // Física
  'fis-mec': ['Mecânica', 'fis-mecanica-dinamica-energia', 'Cinemática|Leis de Newton e atrito|Trabalho, energia, impulso e colisões'],
  'fis-termo': ['Calor e Termodinâmica', 'fis-termodinamica-calorimetria', 'Escalas, dilatação e calorimetria|Condução, convecção e irradiação|Gases e leis da termodinâmica'],
  'fis-hidro': ['Hidrostática e Eletricidade', 'fis-hidrostatica-eletricidade', 'Pressão, Stevin, Pascal e empuxo|Vazão e continuidade|Corrente, resistores e potência'],
  'fis-opt': ['Óptica e Ondas', 'fis-optica-ondas', 'Reflexão, refração, espelhos e lentes|Ondas: velocidade, frequência e comprimento|Som e efeito Doppler|Movimento harmônico simples'],
  'fis-mag': ['Eletrostática e Magnetismo', 'fis-eletromagnetismo', 'Carga, campo e potencial elétrico|Campo e força magnética|Indução eletromagnética'],

  // Química
  'qui-atom': ['Átomo, Tabela Periódica, Ligações e Radioatividade', 'qui-atomistica-tabela-ligacoes', 'Modelos e partículas atômicas|Tabela periódica e propriedades|Ligações iônica, covalente e metálica|Radioatividade e meia-vida'],
  'qui-comb': ['Estequiometria, Gases e Combustão', 'qui-combustao-gases-estequiometria', 'Mol, balanceamento e cálculo estequiométrico|Combustão completa e incompleta|Leis dos gases'],
  'qui-perig': ['Funções Inorgânicas, Soluções e pH', 'qui-acidos-bases-solucoes-perigosos', 'Ácidos, bases, sais e óxidos|Concentração e diluição|pH e produtos perigosos'],
  'qui-org': ['Química Orgânica e Oxirredução', 'qui-oxirreducao-organica-incendio', 'Hidrocarbonetos e funções orgânicas|Isomeria e reações|Oxidação e redução'],
  'qui-term': ['Termoquímica, Cinética, Equilíbrio e Eletroquímica', 'qui-termoquimica-cinetica-equilibrio', 'Reações endotérmicas e exotérmicas|Velocidade das reações|Equilíbrio químico|Pilhas e eletrólise'],

  // Biologia
  'bio-cel': ['Célula, Metabolismo e Divisão Celular', 'bio-celula-metabolismo-divisao', 'Estruturas da célula|Respiração, fotossíntese e fermentação|Mitose e meiose'],
  'bio-gen': ['Genética e Evolução', 'bio-genetica-evolucao', 'Leis de Mendel e grupos sanguíneos|DNA, RNA e síntese de proteínas|Teorias evolutivas'],
  'bio-eco': ['Corpo Humano, Seres Vivos e Ecologia', 'bio-corpo-humano-seres-vivos-ecologia', 'Sistemas do corpo humano|Vírus, bactérias, fungos, plantas e animais|Cadeias alimentares, ciclos e impactos ambientais'],
  ambiental: ['Meio Ambiente e Política Ambiental', 'amb-constituicao-pnma-licenciamento', 'Meio ambiente na Constituição|Política Nacional do Meio Ambiente|Licenciamento e sustentabilidade'],
  'amb-flor': ['Código Florestal e Unidades de Conservação', 'amb-florestal-snuc', 'Áreas de preservação permanente e reserva legal|Unidades de conservação|Fiscalização'],

  // História, geografia e humanidades
  'hist-br': ['História do Brasil: Colônia e Império', 'hist-brasil-colonia-imperio', 'Colonização, economia e escravidão|Independência e Primeiro Reinado|Regências, Segundo Reinado e abolição'],
  'geo-brasil': ['História do Brasil: República', 'hist-brasil-republica', 'República Velha e Revolução de 1930|Era Vargas e período democrático|Regime militar, redemocratização e Constituições'],
  'hist-mil': ['Participação Militar na História do Brasil', 'historia-brasil-militar-republica', 'Guerra do Paraguai|Tenentismo e Revolução de 1930|Força Expedicionária Brasileira'],
  'hist-geral': ['História Geral: da Antiguidade às Revoluções', 'hist-geral-antiga-moderna', 'Grécia, Roma e Idade Média|Renascimento, Reformas e absolutismo|Iluminismo, Revolução Industrial e Revolução Francesa'],
  'hist-cont': ['História Contemporânea', 'hist-geral-contemporanea', 'Imperialismo e Primeira Guerra|Revolução Russa, crise de 1929 e fascismos|Segunda Guerra, Guerra Fria e descolonização'],
  'geo-br': ['Geografia do Brasil', 'geo-brasil-populacao-territorio-transportes', 'Relevo, clima, vegetação e hidrografia|População, migrações e urbanização|Indústria, agropecuária, energia e transportes'],
  'geo-mundo': ['Geopolítica e Atualidades', 'geo-mundo-geopolitica-contemporanea', 'Globalização e blocos econômicos|Conflitos e organismos internacionais|Temas atuais de política, economia e sociedade'],
  'ma-hist-col': ['Maranhão Colonial: Franceses, Holandeses e Revolta de Bequimão', 'hist-maranhao-colonia', 'França Equinocial, fundação de São Luís e Guaxenduba|Invasão e expulsão dos holandeses|Companhia de Comércio e Revolta de Bequimão|Capitães-mores e Estado do Maranhão'],
  'ma-hist-adesao': ['Adesão do Maranhão, Balaiada e Província', 'balaiada-maranhao', 'Batalha do Jenipapo e adesão à Independência|Balaiada: causas, líderes e desfecho|Economia algodoeira e escravidão'],
  'ma-hist-rep': ['Maranhão Republicano', 'hist-maranhao-republica', 'Proclamação e Primeira República|Revolução de 1930 e interventorias|Política e economia na segunda metade do século XX'],
  'ma-geo-fis': ['Geografia Física e Ambiental do Maranhão', 'geo-maranhao-fisica', 'Localização, limites e pontos extremos|Relevo, clima, vegetação e bacias hidrográficas|Parques nacionais e áreas de proteção ambiental'],
  'ma-geo-eco': ['População, Economia e Transportes do Maranhão', 'geo-maranhao-economia', 'População e cultura maranhense|Agropecuária, extrativismo, indústria e serviços|Rodovias, ferrovias, portos e aeroportos'],
  'to-hist': ['Formação Histórica do Tocantins', 'to-colonizacao-movimentos-separatistas', 'Mineração e colonização do norte goiano|Movimentos separatistas|Economia do século XIX e XX'],
  'to-pol': ['Criação do Estado e Fundação de Palmas', 'to-criacao-palmas-organizacao-politica', 'Constituição de 1988 e a criação do estado|Miracema e Palmas|Organização política e administrativa'],
  'to-geo': ['Geografia Física do Tocantins', 'to-geografia-cerrado-hidrografia', 'Cerrado, Jalapão e transição amazônica|Bacia Tocantins-Araguaia e Ilha do Bananal|Unidades de conservação'],
  'to-eco': ['Economia e Infraestrutura do Tocantins', 'to-economia-matopiba-infraestrutura', 'Agropecuária e MATOPIBA|Rodovia Belém-Brasília e Ferrovia Norte-Sul|Hidrelétricas e energia'],
  'to-cult': ['População e Cultura do Tocantins', 'to-sociedade-cultura-povos-indigenas', 'Povos indígenas|Comunidades quilombolas|Manifestações culturais'],
  'ma-leg-pm': ['Organização Básica da PMMA (Lei 12.896/2026)', 'ma-lei-organizacao-pmma-cbmma', 'Competências e estrutura da PMMA|Órgãos de direção, apoio e execução|Relação com a Lei 14.751/2023'],
  'ma-leg-cbm': ['Organização do CBMMA (Lei 10.230/2015)', 'ma-lei-organizacao-pmma-cbmma', 'Competências do CBMMA|Estrutura e órgãos|Quadros e efetivo'],
  'ma-leg-sci': ['Segurança contra Incêndio no Maranhão (Lei 11.390/2020)', 'ma-lei-11390-incendio', 'Aplicação e medidas de segurança|Certificação e fiscalização|Infrações e sanções'],
  'ce-13407': ['Código Disciplinar dos Militares do Ceará (13.407/2003)', 'codigo-disciplinar-ceara-13407', 'Valores e deveres militares|Transgressões e sanções|Processos regulares e recursos'],
  soc: ['Noções de Sociologia e Filosofia', 'soc-filosofia-sociologia', 'Cultura, socialização e controle social|Violência, desigualdade e cidadania|Pensamento político: do contratualismo aos direitos humanos'],
} satisfies Record<string, Bloco>;

export type BlocoId = keyof typeof BLOCOS_EDITAL;
