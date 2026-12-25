import type { Concurso, DisciplinaEdital, TopicoEdital } from '../types';

/**
 * Perfis nacionais de Polícia Civil. A divisão das 100 questões segue o que as provas
 * oficiais do acervo cobraram de cada cargo (CEBRASPE e FGV, 2016 a 2026).
 */

type Topico = [aula: string, nome: string, ...subitens: string[]];
/** Aula que fica em outro módulo da teoria. */
type ItemEdital = Topico | { modulo: string; topico: Topico };

function disciplina(
  prefixo: string,
  id: string,
  nome: string,
  questoesQtd: number,
  modulo: string,
  topicos: ItemEdital[]
): DisciplinaEdital {
  return {
    id,
    nome,
    peso: 1,
    questoesQtd,
    topicos: topicos.map((item, i): TopicoEdital => {
      const [aula, titulo, ...subitens] = Array.isArray(item) ? item : item.topico;
      return {
        id: `${prefixo}-${id}-${i + 1}`,
        nome: `${i + 1}. ${titulo}`,
        subitens,
        teoriaModuloId: Array.isArray(item) ? modulo : item.modulo,
        teoriaTopicoId: aula,
        ...(Array.isArray(item) ? {} : { questoesDisciplinaId: id }),
      };
    }),
  };
}

const PENAL_COMUM: Topico[] = [
  ['penal-aplicacao-lei-tempo-espaco', 'Aplicação da Lei Penal', 'Legalidade, anterioridade e retroatividade da lei mais benéfica', 'Tempo do crime (art. 4º) e lugar do crime (art. 6º)', 'Lei excepcional e temporária; territorialidade e extraterritorialidade', 'Conflito aparente de normas'],
  ['teoria-do-crime-tripartite', 'Teoria do Crime', 'Fato típico: conduta, resultado, nexo causal e tipicidade', 'Dolo, culpa e preterdolo', 'Ilicitude e suas excludentes', 'Culpabilidade: imputabilidade, potencial consciência da ilicitude e exigibilidade'],
  ['penal-teoria-crime-erro', 'Iter Criminis e Erro', 'Tentativa, desistência voluntária e arrependimento eficaz', 'Arrependimento posterior e crime impossível', 'Erro de tipo, erro de proibição e descriminantes putativas'],
  ['penal-concurso-pessoas-crimes', 'Concurso de Pessoas e de Crimes', 'Autoria, coautoria e participação', 'Cooperação dolosamente distinta e circunstâncias incomunicáveis', 'Concurso material, formal e crime continuado'],
  ['crimes-contra-vida-feminicidio-2024', 'Crimes contra a Vida e Lesão Corporal', 'Homicídio simples, privilegiado, qualificado e culposo', 'Feminicídio como crime autônomo (art. 121-A)', 'Induzimento ao suicídio, infanticídio e aborto', 'Lesão corporal e violência doméstica'],
  ['crimes-contra-patrimonio', 'Crimes contra o Patrimônio', 'Furto e suas qualificadoras', 'Roubo próprio e impróprio, latrocínio e extorsão', 'Estelionato e fraude eletrônica', 'Apropriação indébita, receptação e escusas absolutórias'],
  ['crimes-contra-administracao-publica', 'Crimes contra a Administração Pública', 'Peculato e suas modalidades', 'Concussão, corrupção passiva e corrupção ativa', 'Prevaricação, condescendência criminosa e violação de sigilo', 'Resistência, desobediência e desacato'],
  ['penal-dignidade-sexual-lei-15280', 'Crimes contra a Dignidade Sexual', 'Estupro, estupro de vulnerável e importunação sexual', 'Assédio sexual e registro não autorizado da intimidade', 'Causas de aumento e ação penal'],
  ['penal-honra-liberdade-individual', 'Crimes contra a Honra e a Liberdade', 'Calúnia, difamação e injúria', 'Ameaça, perseguição e violência psicológica contra a mulher', 'Sequestro, cárcere privado e violação de domicílio'],
  ['penal-fe-publica-administracao-justica', 'Fé Pública e Administração da Justiça', 'Moeda falsa e falsificação de documento', 'Falsidade ideológica, uso de documento falso e falsa identidade', 'Denunciação caluniosa, comunicação falsa, falso testemunho e favorecimento'],
];

const PROCESSO_COMUM: ItemEdital[] = [
  ['inquerito-policial-caracteristicas', 'Inquérito Policial', 'Natureza, características e valor probatório', 'Instauração, notitia criminis e delatio criminis', 'Prazos, indiciamento, relatório e arquivamento'],
  ['cpp-investigacao-12830-identificacao-12037', 'Investigação e Identificação Criminal', 'Lei 12.830/2013: condução da investigação pelo delegado', 'Lei 12.037/2009: hipóteses de identificação criminal', 'Perfil genético e banco de dados'],
  ['cpp-acao-penal-anpp', 'Ação Penal e Acordo de Não Persecução', 'Ação pública condicionada e incondicionada', 'Ação privada, decadência, renúncia e perdão', 'Requisitos e efeitos do acordo de não persecução penal (art. 28-A)'],
  ['prisoes-flagrante-cautelares', 'Prisões e Medidas Cautelares', 'Flagrante próprio, impróprio, presumido, esperado e preparado', 'Auto de prisão em flagrante, nota de culpa e audiência de custódia', 'Prisão preventiva e temporária; medidas cautelares diversas e fiança'],
  ['cpp-provas-reconhecimento-226', 'Teoria da Prova e Reconhecimento', 'Prova ilícita e ilícita por derivação', 'Exame de corpo de delito, interrogatório, confissão e testemunhas', 'Reconhecimento de pessoas (art. 226) na leitura do STJ'],
  ['provas-busca-domiciliar-interceptacao', 'Busca, Apreensão e Interceptação', 'Busca pessoal e fundada suspeita', 'Busca domiciliar, mandado, horário e consentimento do morador', 'Interceptação telefônica: requisitos e prazo'],
  { modulo: 'estatuto-pcma-leis-policiais', topico: ['cadeia-custodia-provas', 'Cadeia de Custódia', 'Etapas do reconhecimento ao descarte (arts. 158-A a 158-F)', 'Isolamento do local, lacre e central de custódia', 'Consequências da quebra da cadeia'] },
  ['cpp-competencia-criminal', 'Competência', 'Lugar da infração, domicílio do réu e natureza da infração', 'Conexão, continência e prerrogativa de função', 'Justiça Federal e Justiça Estadual'],
];

const CONSTITUCIONAL_COMUM: Topico[] = [
  ['art-5-garantias-fundamentais', 'Direitos e Garantias Fundamentais', 'Direitos individuais e coletivos do art. 5º', 'Inviolabilidade do domicílio, das comunicações e presunção de inocência', 'Habeas corpus, mandado de segurança, habeas data, mandado de injunção e ação popular'],
  ['art-144-seguranca-publica', 'Segurança Pública (art. 144)', 'Órgãos de segurança pública e suas atribuições', 'Polícia civil: polícia judiciária e apuração de infrações penais', 'Polícia penal, guardas municipais e subordinação aos governadores'],
  ['administracao-publica-cf-37-41', 'Administração Pública (arts. 37 a 41)', 'Princípios, concurso público e acumulação de cargos', 'Remuneração, teto e estabilidade', 'Improbidade e responsabilidade civil do Estado'],
  ['const-organizacao-estado-competencias', 'Organização do Estado', 'União, estados, Distrito Federal e municípios', 'Competências exclusivas, privativas, comuns e concorrentes', 'Intervenção federal e estadual'],
  ['const-poderes-funcoes-essenciais-defesa', 'Poderes e Defesa do Estado', 'Legislativo: processo legislativo, imunidades e comissões de inquérito', 'Executivo: atribuições e responsabilidade', 'Estado de defesa e estado de sítio'],
  ['nacionalidade-direitos-politicos', 'Nacionalidade e Direitos Políticos', 'Brasileiros natos e naturalizados; perda da nacionalidade', 'Alistamento, elegibilidade e inelegibilidades', 'Perda e suspensão dos direitos políticos'],
];

const ADMINISTRATIVO_COMUM: Topico[] = [
  ['principios-atos-administrativos', 'Princípios e Atos Administrativos', 'Princípios expressos e implícitos', 'Requisitos, atributos e classificação dos atos', 'Anulação, revogação e convalidação'],
  ['adm-poderes-policia-servicos-publicos', 'Poderes e Serviços Públicos', 'Poder vinculado, discricionário, hierárquico, disciplinar e regulamentar', 'Poder de polícia: atributos, ciclo e delegação', 'Serviços públicos: princípios, concessão e permissão'],
  ['adm-organizacao-administrativa', 'Organização Administrativa', 'Centralização, descentralização e desconcentração', 'Autarquias, fundações, empresas públicas e sociedades de economia mista', 'Terceiro setor'],
  ['adm-agentes-publicos-8112', 'Agentes Públicos', 'Cargo, emprego e função pública', 'Provimento, vacância, estabilidade e vitaliciedade', 'Deveres, penalidades e processo disciplinar'],
  ['responsabilidade-civil-estado', 'Responsabilidade Civil do Estado', 'Teoria do risco administrativo (art. 37, § 6º)', 'Omissão, excludentes e atenuantes', 'Ação de regresso contra o agente'],
  ['improbidade-administrativa-14230', 'Improbidade Administrativa', 'Enriquecimento ilícito, lesão ao erário e ofensa aos princípios', 'Exigência de dolo e sanções', 'Procedimento e prescrição após a Lei 14.230/2021'],
];

const LEGISLACAO_COMUM: ItemEdital[] = [
  ['lei-drogas-porte-trafico', 'Lei de Drogas (11.343/2006)', 'Porte para consumo e Tema 506 do STF', 'Tráfico, tráfico privilegiado e associação', 'Procedimento, prazos do inquérito e destruição da droga'],
  { modulo: 'estatuto-pcma-leis-policiais', topico: ['lei-maria-da-penha-desarmamento', 'Maria da Penha (11.340/2006)', 'Formas de violência e âmbito de aplicação', 'Medidas protetivas e atuação da autoridade policial', 'Descumprimento de medida protetiva'] },
  ['leg-desarmamento-10826-completo', 'Estatuto do Desarmamento (10.826/2003)', 'Posse e porte de uso permitido e restrito', 'Disparo, comércio ilegal e tráfico internacional', 'Registro, porte funcional e causas de aumento'],
  ['abuso-autoridade-13869', 'Abuso de Autoridade (13.869/2019)', 'Sujeitos do crime e finalidade específica', 'Crimes em espécie ligados à prisão e à investigação', 'Efeitos da condenação e ação penal'],
  ['leg-hediondos-8072-atualizada', 'Crimes Hediondos (8.072/1990)', 'Rol dos hediondos e equiparados', 'Vedações, regime e progressão', 'Livramento condicional e prisão temporária'],
  ['organizacoes-criminosas-12850', 'Organizações Criminosas (12.850/2013)', 'Conceito e diferença para associação criminosa', 'Colaboração premiada, ação controlada e infiltração', 'Prazos e sigilo'],
  ['leg-interceptacao-9296-tortura-9455', 'Interceptação e Tortura', 'Interceptação telefônica e captação ambiental (9.296/1996)', 'Modalidades de tortura e omissão (9.455/1997)', 'Causas de aumento e efeitos da condenação'],
  ['leg-jecrim-9099', 'Juizados Especiais Criminais (9.099/1995)', 'Infração de menor potencial ofensivo e termo circunstanciado', 'Composição civil e transação penal', 'Suspensão condicional do processo'],
  ['leg-eca-ato-infracional-crimes', 'ECA: Ato Infracional e Crimes', 'Apreensão e apuração do ato infracional', 'Medidas socioeducativas', 'Crimes contra criança e adolescente'],
  ['leg-crimes-ciberneticos-provas-digitais', 'Crimes Cibernéticos e Prova Digital', 'Invasão de dispositivo e fraude eletrônica', 'Marco Civil: guarda e requisição de registros', 'Preservação da prova digital'],
];

const DIREITOS_HUMANOS: Topico[] = [
  ['dh-teoria-geracoes-cadh', 'Teoria Geral e Convenção Americana', 'Conceito, características e gerações', 'Convenção Americana: direitos protegidos e garantias judiciais', 'Comissão e Corte Interamericana'],
  ['tratados-dudh-pacto-san-jose', 'Tratados e Declaração Universal', 'Hierarquia dos tratados no direito brasileiro', 'Declaração Universal de 1948', 'Incidente de deslocamento de competência'],
  ['uso-forca-regras-mandela-vulneraveis', 'Uso da Força e Grupos Vulneráveis', 'Princípios da ONU sobre uso da força', 'Regras de Mandela e tratamento de presos', 'Atendimento a grupos vulneráveis'],
];

const PORTUGUES: Topico[] = [
  ['interpretacao-reescrita-coesao', 'Compreensão, Coesão e Reescrita', 'Ideias explícitas, implícitas e inferência', 'Elementos de coesão e referência', 'Reescrita com manutenção de sentido e correção'],
  ['port-interpretacao-semantica-provas', 'Sentido das Palavras', 'Sinônimos, antônimos, ambiguidade e polissemia', 'Denotação, conotação e ponto de vista', 'Substituição de palavras no contexto'],
  ['port-sintaxe-periodo-composto', 'Período Composto e Conectivos', 'Coordenação e subordinação', 'Valor lógico dos conectivos', 'Funções do que e do se'],
  ['pontuacao-virgula-sintaxe', 'Pontuação', 'Vírgula obrigatória, proibida e facultativa', 'Dois-pontos, travessão e ponto e vírgula', 'Orações adjetivas restritivas e explicativas'],
  ['concordancia-verbal-nominal', 'Concordância', 'Sujeito composto, expressões partitivas e verbos impessoais', 'Voz passiva sintética e índice de indeterminação', 'Concordância nominal'],
  ['regencia-pronomes-relativos', 'Regência e Pronomes', 'Regência de verbos e nomes frequentes', 'Preposição antes do pronome relativo', 'Pronomes pessoais e colocação'],
  ['crase-regras-ouro', 'Crase', 'Casos obrigatórios', 'Casos proibidos', 'Casos facultativos'],
];

const comum = {
  orgao: 'Polícias Civis dos estados e do Distrito Federal',
  banca: 'CEBRASPE / CESPE',
  bancaId: 'cebraspe',
  linkEdital: 'https://www.cebraspe.org.br/concursos',
  linkPaginaOficial: 'https://www.cebraspe.org.br/concursos',
  formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
  regrasPontuacao: {
    totalQuestoes: 100,
    pontuacaoMaxima: 100,
    temPenalizacaoErro: false,
    fatorPenalizacao: 0,
    notaMinimaAprovacao: 50,
    temDiscursiva: true,
    pesoDiscursiva: 20,
  },
  uf: 'BR',
  regiao: 'Nacional',
  categoria: 'OUTRAS',
  subcategoria: 'Polícia Civil',
} satisfies Partial<Concurso>;

const LEGISLACAO_BASE = [
  'Constituição Federal: arts. 5º, 37 a 41 e 144',
  'Código Penal (Decreto-Lei 2.848/1940)',
  'Código de Processo Penal (Decreto-Lei 3.689/1941)',
  'Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023)',
  'Leis penais especiais: 8.072/1990, 9.099/1995, 9.296/1996, 9.455/1997, 10.826/2003, 11.340/2006, 11.343/2006, 12.850/2013 e 13.869/2019',
];

export const EDITAIS_POLICIA_CIVIL_DATA: Concurso[] = [
  {
    ...comum,
    id: 'pc-agente',
    nome: 'Polícia Civil: Agente, Escrivão e Investigador',
    sigla: 'PC Agente',
    cargo: 'Agente, Escrivão ou Investigador de Polícia',
    escolaridade: 'Nível superior na maioria dos estados. CNH categoria B é exigida em vários editais',
    observacaoEdital:
      'Este perfil serve para qualquer estado. A divisão das questões vem das provas oficiais de agente, escrivão, investigador e inspetor que estão no app. Estatuto e lei orgânica do seu estado mudam de um edital para outro e precisam ser estudados à parte.',
    resumoBanca:
      'CEBRASPE e FGV aplicaram as provas de agente e escrivão que estão no app. O CEBRASPE usa certo ou errado em parte dos estados, com desconto por erro, e múltipla escolha em outros. A FGV usa cinco alternativas. Inquérito, prisões e provas são os assuntos mais importantes de processo penal.',
    legislacaoPrincipal: LEGISLACAO_BASE,
    disciplinas: [
      disciplina('pca', 'portugues', 'Língua Portuguesa', 18, 'lingua-portuguesa-completa', PORTUGUES),
      disciplina('pca', 'dir-penal', 'Direito Penal', 14, 'direito-penal-completo', PENAL_COMUM),
      disciplina('pca', 'dir-processual-penal', 'Direito Processual Penal', 14, 'direito-processual-penal-completo', PROCESSO_COMUM),
      disciplina('pca', 'dir-constitucional', 'Direito Constitucional', 12, 'direito-constitucional-seguranca', CONSTITUCIONAL_COMUM),
      disciplina('pca', 'dir-administrativo', 'Direito Administrativo', 11, 'direito-administrativo-completo', ADMINISTRATIVO_COMUM),
      disciplina('pca', 'legislacao-especial', 'Legislação Penal Especial', 11, 'legislacao-penal-extravagante', LEGISLACAO_COMUM),
      disciplina('pca', 'informatica', 'Noções de Informática', 10, 'informatica-seguranca-cibernetica', [
        ['inf-windows-linux-comandos-permissoes', 'Windows e Linux', 'Arquivos, pastas, atalhos e permissões', 'Comandos básicos do Linux', 'Configurações e recursos do sistema'],
        ['redes-protocolos-nuvem-navegadores', 'Redes, Internet e Nuvem', 'Protocolos HTTP, HTTPS, DNS, FTP e e-mail', 'Intranet, extranet e VPN', 'Modelos de computação em nuvem'],
        ['seguranca-informacao-malware', 'Segurança da Informação', 'Confidencialidade, integridade e disponibilidade', 'Vírus, worm, trojan, ransomware e phishing', 'Firewall, antivírus, criptografia e backup'],
        ['inf-word-powerpoint-writer', 'Textos e Apresentações', 'Word e Writer: formatação, estilos e revisão', 'PowerPoint e Impress', 'Atalhos mais importantes'],
        ['sistemas-operacionais-office-backup', 'Planilhas', 'Referências relativas, absolutas e mistas', 'Funções SE, SOMA, MÉDIA, CONT.SE e PROCV', 'Gráficos, filtros e classificação'],
      ]),
      disciplina('pca', 'rlm', 'Raciocínio Lógico e Matemática', 6, 'raciocinio-logico-matematico', [
        ['conectivos-tabelas-verdade', 'Proposições e Conectivos', 'Proposições simples e compostas', 'Tabela-verdade dos cinco conectivos', 'Tautologia, contradição e contingência'],
        ['negacao-equivalencia-de-morgan', 'Negação e Equivalência', 'Leis de De Morgan', 'Negação da condicional', 'Contrapositiva e equivalência com ou'],
        ['rlm-conjuntos-combinatoria', 'Conjuntos e Contagem', 'Diagramas e inclusão-exclusão', 'Princípio multiplicativo', 'Permutação, arranjo e combinação'],
        ['matematica-porcentagem-regra-tres-combinatoria', 'Porcentagem e Probabilidade', 'Razão, proporção e regra de três', 'Porcentagem e variação percentual', 'Probabilidade simples'],
      ]),
      disciplina('pca', 'direitos-humanos', 'Direitos Humanos', 4, 'direitos-humanos-completo', DIREITOS_HUMANOS),
    ],
  },
  {
    ...comum,
    id: 'pc-delegado',
    nome: 'Polícia Civil: Delegado',
    sigla: 'PC Delegado',
    cargo: 'Delegado de Polícia Civil',
    escolaridade: 'Bacharelado em Direito. A Lei 14.735/2023 também exige três anos de atividade jurídica ou policial',
    observacaoEdital:
      'Este perfil serve para qualquer estado. A divisão das questões vem das provas oficiais de delegado que estão no app. O concurso ainda tem provas discursivas, oral, física e de títulos, e cobra a lei orgânica da polícia do estado.',
    resumoBanca:
      'As provas de delegado do app são do CEBRASPE e da FGV, de 2016 a 2026. Direito penal, processo penal, constitucional e administrativo somam cerca de metade da prova. O restante se divide entre legislação penal especial, direito civil e empresarial, medicina legal, criminologia e matérias menores.',
    legislacaoPrincipal: [
      ...LEGISLACAO_BASE,
      'Lei 12.830/2013 (investigação conduzida por delegado)',
      'Código Civil (Lei 10.406/2002)',
      'Código Tributário Nacional (Lei 5.172/1966)',
      'Crimes ambientais (Lei 9.605/1998)',
      'Código Eleitoral (Lei 4.737/1965)',
    ],
    disciplinas: [
      disciplina('pcd', 'dir-penal', 'Direito Penal', 14, 'direito-penal-completo', [
        ...PENAL_COMUM,
        ['penal-aplicacao-pena-dosimetria', 'Penas e Dosimetria', 'Espécies de pena e regimes iniciais', 'Sistema trifásico, agravantes e atenuantes', 'Substituição, sursis e livramento condicional'],
        ['penal-extincao-punibilidade-crimes-especie', 'Extinção da Punibilidade', 'Causas do art. 107', 'Prescrição da pretensão punitiva e executória', 'Causas suspensivas e interruptivas'],
      ]),
      disciplina('pcd', 'dir-processual-penal', 'Direito Processual Penal', 14, 'direito-processual-penal-completo', [
        ...PROCESSO_COMUM,
        ['cpp-procedimentos-citacoes-juri', 'Procedimentos e Tribunal do Júri', 'Citação, intimação e suspensão do processo', 'Procedimento comum ordinário, sumário e sumaríssimo', 'Fases e quesitos do júri'],
        ['cpp-recursos-habeas-corpus-nulidades', 'Recursos, Habeas Corpus e Nulidades', 'Recurso em sentido estrito e apelação', 'Habeas corpus: cabimento e competência', 'Nulidade absoluta e relativa'],
      ]),
      disciplina('pcd', 'legislacao-especial', 'Legislação Penal Especial', 13, 'legislacao-penal-extravagante', [
        ...LEGISLACAO_COMUM,
        ['leg-orcrim-12850-lavagem-9613', 'Lavagem de Dinheiro (9.613/1998)', 'Fases e tipo penal', 'Autonomia em relação à infração antecedente', 'Medidas assecuratórias e alienação antecipada'],
        ['tortura-racismo-injuria-racial', 'Racismo e Injúria Racial (7.716/1989)', 'Condutas típicas e causas de aumento', 'Injúria racial como crime de racismo', 'Imprescritibilidade e inafiançabilidade'],
        ['leg-tributarios-consumidor-economica', 'Ordem Tributária e Consumo', 'Crimes materiais e Súmula Vinculante 24', 'Crimes contra a economia e as relações de consumo', 'Pagamento e extinção da punibilidade'],
        ['leg-idoso-pcd-crimes', 'Pessoa Idosa e Pessoa com Deficiência', 'Crimes do Estatuto da Pessoa Idosa', 'Crimes do Estatuto da Pessoa com Deficiência', 'Ação penal e procedimento'],
      ]),
      disciplina('pcd', 'dir-constitucional', 'Direito Constitucional', 12, 'direito-constitucional-seguranca', [
        ...CONSTITUCIONAL_COMUM,
        ['controle-constitucionalidade-funcoes-essenciais', 'Judiciário e Controle de Constitucionalidade', 'Controle difuso e concentrado', 'ADI, ADC, ADPF e ADO: legitimados e efeitos', 'Competências do STF e do STJ; Ministério Público'],
        ['const-teoria-aplicabilidade-normas', 'Teoria da Constituição', 'Classificação das constituições', 'Eficácia plena, contida e limitada', 'Hermenêutica e poder constituinte'],
      ]),
      disciplina('pcd', 'dir-administrativo', 'Direito Administrativo', 12, 'direito-administrativo-completo', [
        ...ADMINISTRATIVO_COMUM,
        ['adm-licitacoes-contratos-14133', 'Licitações e Contratos (14.133/2021)', 'Modalidades, critérios de julgamento e fases', 'Dispensa e inexigibilidade', 'Contratos, garantias, alterações e sanções'],
        ['adm-bens-publicos-intervencao', 'Bens Públicos e Intervenção na Propriedade', 'Classificação e regime dos bens públicos', 'Desapropriação, servidão, requisição e tombamento', 'Uso de bens por particulares'],
        ['adm-processo-9784-controle-improbidade', 'Processo Administrativo e Controle', 'Lei 9.784/1999: princípios, prazos e recursos', 'Controle interno, externo e judicial', 'Mandado de segurança e ação popular'],
      ]),
      disciplina('pcd', 'medicina-legal', 'Medicina Legal', 8, 'medicina-legal-pericia', [
        ['ml-tanatologia-tempo-morte', 'Tanatologia', 'Sinais abióticos imediatos e consecutivos', 'Fenômenos transformativos e conservadores', 'Estimativa do tempo de morte'],
        ['ml-traumatologia-instrumentos-paf', 'Traumatologia', 'Instrumentos perfurantes, cortantes, contundentes e mistos', 'Orifícios de entrada e saída de projétil', 'Distância do disparo'],
        ['ml-asfixias-energias', 'Asfixias e Energias', 'Enforcamento, estrangulamento e esganadura', 'Afogamento, soterramento e confinamento', 'Queimaduras, eletricidade e temperatura'],
        ['ml-sexologia-obstetricia-infanticidio', 'Sexologia Forense', 'Conjunção carnal e ato libidinoso', 'Parto, puerpério e aborto', 'Infanticídio e provas de vida extrauterina'],
        ['ml-toxicologia-pericias-documentos', 'Perícias e Documentos', 'Laudo, auto, parecer e atestado', 'Peritos oficiais e nomeados', 'Embriaguez e toxicologia'],
        ['ml-antropologia-identificacao', 'Antropologia e Identificação', 'Identidade e identificação', 'Papiloscopia e DNA', 'Estimativa de sexo, idade e estatura'],
      ]),
      disciplina('pcd', 'direito-civil', 'Direito Civil e Empresarial', 8, 'direito-civil-empresarial', [
        ['civ-lindb-pessoas-personalidade', 'LINDB e Pessoas', 'Vigência, revogação e aplicação da lei', 'Capacidade, emancipação e ausência', 'Pessoa jurídica e desconsideração'],
        ['civ-negocio-juridico-prescricao', 'Negócio Jurídico e Prescrição', 'Existência, validade e eficácia', 'Defeitos do negócio jurídico', 'Prescrição e decadência'],
        ['civ-responsabilidade-obrigacoes', 'Obrigações e Responsabilidade Civil', 'Modalidades e extinção das obrigações', 'Responsabilidade subjetiva e objetiva', 'Relação entre a esfera civil e a penal'],
        ['civ-bens-posse-propriedade', 'Bens, Posse e Propriedade', 'Classificação dos bens', 'Posse, ações possessórias e usucapião', 'Direitos reais'],
        ['emp-nocoes-empresarial', 'Direito Empresarial', 'Empresário e estabelecimento', 'Sociedades e títulos de crédito', 'Falência e recuperação judicial'],
      ]),
      disciplina('pcd', 'criminologia', 'Criminologia', 5, 'seguranca-criminologia-susp', [
        ['criminologia-escolas-cifra-negra', 'Conceito, Objeto e Escolas', 'Delito, delinquente, vítima e controle social', 'Escola clássica, positiva e de Chicago', 'Cifras da criminalidade'],
        ['crim-prevencao-vitimologia-reacao', 'Teorias, Vitimologia e Prevenção', 'Teorias do consenso e do conflito', 'Vitimização primária, secundária e terciária', 'Prevenção primária, secundária e terciária'],
      ]),
      disciplina('pcd', 'portugues', 'Língua Portuguesa', 4, 'lingua-portuguesa-completa', PORTUGUES),
      disciplina('pcd', 'direito-ambiental', 'Direito Ambiental', 3, 'direito-ambiental', [
        ['amb-constituicao-pnma-licenciamento', 'Constituição e Política Nacional', 'Art. 225 e princípios', 'Política Nacional do Meio Ambiente', 'Licenciamento ambiental'],
        ['amb-crimes-9605-lei-15587', 'Crimes Ambientais (9.605/1998)', 'Responsabilidade da pessoa jurídica', 'Crimes contra fauna, flora e poluição', 'Transação e suspensão do processo'],
        ['amb-florestal-snuc', 'Código Florestal e Unidades de Conservação', 'Área de preservação permanente e reserva legal', 'Proteção integral e uso sustentável', 'Infrações administrativas'],
      ]),
      disciplina('pcd', 'direito-tributario', 'Direito Tributário e Financeiro', 3, 'tributario-financeiro', [
        ['trib-especies-limitacoes', 'Tributos e Limitações', 'Conceito e espécies de tributo', 'Competência tributária', 'Imunidades, legalidade e anterioridade'],
        ['trib-obrigacao-credito-ctn', 'Obrigação e Crédito', 'Fato gerador e sujeitos', 'Lançamento', 'Suspensão, extinção e exclusão do crédito'],
        ['fin-orcamento-publico-lrf', 'Orçamento e Responsabilidade Fiscal', 'PPA, LDO e LOA', 'Receita e despesa pública', 'Limites da Lei de Responsabilidade Fiscal'],
      ]),
      disciplina('pcd', 'direitos-humanos', 'Direitos Humanos', 2, 'direitos-humanos-completo', DIREITOS_HUMANOS),
      disciplina('pcd', 'direito-eleitoral', 'Direito Eleitoral', 2, 'direito-eleitoral', [
        ['eleit-alistamento-justica-registro', 'Justiça Eleitoral, Alistamento e Registro', 'Órgãos e competências da Justiça Eleitoral', 'Alistamento e domicílio eleitoral', 'Registro de candidatura e partidos'],
        ['eleit-propaganda-crimes-atuacao-policial', 'Propaganda e Crimes Eleitorais', 'Propaganda permitida e proibida', 'Crimes eleitorais', 'Garantias do eleitor e prisão no período eleitoral'],
      ]),
    ],
  },
];
