import type { ModuloDisciplinaTeoria } from './teoriaCompleta';

/**
 * 3 Módulos Jurídicos, Regionais e Operacionais Militares completos:
 * 4. direito-militar-estadual-14751 (Lei 14.751/23 + MA 6.513/95 vs TO 2.578/12 vs PI 3.808/81 vs CE 13.729/06 & 13.407/03)
 * 5. historia-geo-pi-ce-brasil-militar (PI, CE & Brasil Militar)
 * 6. aph-combate-incendio-cbmma (Teoria do fogo, extintores, XABCDE/RCP, Defesa Civil 12.608/12 & Lei Kiss)
 */
export const TEORIA_MILITARES_DIREITO_OPER: ModuloDisciplinaTeoria[] = [
  // =========================================================================
  // 4. DIREITO MILITAR ESTADUAL & LEI ORGÂNICA NACIONAL 14.751/2023
  // =========================================================================
  {
    id: 'direito-militar-estadual-14751',
    nome: 'Lei Orgânica Nacional (14.751/23) & Estatutos Estaduais (MA/TO/PI/CE)',
    sigla: 'DIR-MIL-EST',
    concursosAlvo: ['pmma-soldado', 'cfo-pmma', 'cbmma-soldado', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
    descricao:
      'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023), fim da prisão disciplinar (Lei nº 13.967/2019) e estatutos estaduais rigorosamente separados: MA 6.513/95, TO 2.578/12, PI 3.808/81 e CE 13.729/06 & 13.407/03.',
    topicos: [
      {
        id: 'lei-organica-14751-2023',
        titulo: 'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023) & Lei nº 13.967/2019',
        subtitulo: 'Princípios, Competências Privativas, Garantias, Vedação à Prisão Disciplinar e Código de Ética',
        artigosOuFundamentos: [
          'Lei Federal nº 14.751/2023: institui a Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares',
          'Lei Federal nº 13.967/2019: alterou o art. 18 do DL 667/69 para VEDAR prisão administrativa disciplinar para PM/BM',
          'CF/88, Art. 42 e Art. 142, § 3º, IV: proibição de sindicalização e greve; vedação de filiação partidária na ativa',
          'CF/88, Art. 144, § 5º e § 6º: PMs (polícia ostensiva/ordem pública) e CBMs (defesa civil) subordinados aos Governadores',
        ],
        resumoDoutrinario:
          'Promulgada em dezembro de 2023, a Lei nº 14.751/2023 substituiu normas antigas do Decreto-Lei 667/69 e passou a ser o principal diploma nacional das PMs e CBMs em concursos a partir de 2024. Ela padroniza quadros, garantias, simetria de direitos, competências de polícia ostensiva/preservação da ordem e defesa civil, além de reafirmar que o Código de Ética e Disciplina NÃO pode prever medida privativa ou restritiva de liberdade (Lei 13.967/2019).',
        secoesDoutrina: [
          {
            titulo: '1. Competências Institucionais na Lei nº 14.751/2023',
            conteudo:
              'Às PMs cabem o planejamento, coordenação e execução do policiamento ostensivo e a preservação da ordem pública, bem como polícia judiciária militar e apoio aos demais órgãos de segurança. Aos CBMs incumbem atividades de proteção e defesa civil, prevenção e combate a incêndios, busca, salvamento e atendimento pré-hospitalar (APH), além de vistorias técnicas em edificações.',
            pontosChave: [
              'As PMs e CBMs continuam como forças auxiliares e reserva do Exército Brasileiro (art. 144, § 6º, CF).',
              'O comando-geral cabe privativamente a oficial da ativa do último posto (Coronel) do quadro combatente.',
            ],
          },
          {
            titulo: '2. Quadros, Ingresso e Garantias',
            conteudo:
              'A Lei 14.751/2023 estrutura os quadros de Oficiais (QOPM/QOBM, saúde, complementares) e Praças (QPPM/QPBM). Como regra de transição e uniformização nacional, prevê exigência de nível superior para o ingresso no quadro de Oficiais e regras claras de promoção, prerrogativas, porte de arma em serviço e fora dele, além de assistência jurídica em atos praticados no estrito cumprimento do dever.',
            pontosChave: [
              'É garantido o livre porte de arma de fogo ao militar estadual na ativa e na reserva (conforme regulamentação legal).',
              'A perda do posto e da patente de oficial exige decisão judicial do Tribunal competente (TJ/TJM).',
            ],
          },
          {
            titulo: '3. O Fim da Prisão Administrativa Disciplinar (Lei nº 13.967/2019)',
            conteudo:
              'Uma das questões mais cobradas atualmente! A Lei nº 13.967/2019 proibiu expressamente medidas privativas e restritivas de liberdade nos códigos de ética e regulamentos disciplinares das PMs e CBMs estaduais (extinguindo a detenção/prisão administrativa disciplinar). Atenção: isso NÃO impediu a prisão em flagrante ou preventiva por CRIME militar (CPPM)!',
            pontosChave: [
              'Transgressão disciplinar PM/BM → PROIBIDA prisão administrativa disciplinar.',
              'Crime militar (CPM/CPPM) → CONTINUA admitindo prisão em flagrante, preventiva e pena privativa.',
            ],
          },
          {
            titulo: '4. Vedações Constitucionais dos Militares Estaduais',
            conteudo:
              'Por força do art. 42 c/c art. 142, § 3º, IV e V, da CF/88, são proibidas ao militar estadual a sindicalização e a greve. Enquanto em serviço ativo, não pode estar filiado a partido político. Para concorrer a cargo eletivo: menos de 10 anos de serviço → deve se afastar da atividade; mais de 10 anos → será agregado e, se eleito, passa automaticamente para a inatividade no ato da diplomação.',
            pontosChave: [
              'Cuidado: militar ativo é alistável (pode votar) e elegível (observada a regra dos 10 anos!).',
              'Conscrito (serviço militar obrigatório) é inalistável e inelegível.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Diferença Crucial: Lei 14.751/23 vs. Lei 14.735/23 vs. Lei 13.022/14',
          colunas: ['Diploma Legal', 'Instituição Abrangida', 'Natureza Jurídica'],
          linhas: [
            ['Lei nº 14.751/2023', 'Polícias Militares e Corpos de Bombeiros Militares', 'Militares dos Estados (reserva do Exército)'],
            ['Lei nº 14.735/2023', 'Polícias Civis dos Estados e DF', 'Polícia Judiciária Civil (delegados de carreira)'],
            ['Lei nº 13.022/2014', 'Guardas Municipais', 'Servidores civis municipais (Art. 144, § 8º)'],
          ],
        },
        mnemonicos: [
          {
            sigla: '14.751 = PM/BM · 14.735 = PC',
            significado: 'Os dois marcos orgânicos nacionais de 2023 — nunca inverta o número!',
            aplicacao: 'A banca adora trocar 14.751 (militar) por 14.735 (civil).',
          },
        ],
        exemploAplicado: {
          titulo: 'Punição Disciplinar por Atraso na Escala',
          cenario:
            'Um comandante estadual determinou 5 dias de prisão administrativa disciplinar a um Soldado da PM por atraso injustificado no serviço, baseando-se em texto antigo do regulamento disciplinar estadual de 2003.',
          analisePassoAPasso: [
            '1. Atraso injustificado constitui transgressão disciplinar administrativa (não crime militar).',
            '2. Desde a Lei Federal nº 13.967/2019 (ratificada pela Lei nº 14.751/2023), são VEDADAS penas privativas ou restritivas de liberdade em âmbito disciplinar para PM e BM.',
            '3. A sanção de prisão disciplinar é ilegal; cabem apenas sanções não restritivas de liberdade (advertência, repreensão, suspensão/permanência nos termos da nova legislação estadual).',
          ],
          conclusaoBanca: 'A lei federal posterior derrogou os dispositivos estaduais antigos que previam prisão disciplinar.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A Lei nº 14.751/2023 é a Lei Orgânica Nacional das PMs e CBMs; a Lei nº 14.735/2023 é a Lei Orgânica das Polícias Civis.',
            pegadinha: 'Inverter os números das leis orgânicas de 2023 para confundir candidatos de PC e PM.',
          },
          {
            certo: 'A Lei nº 13.967/2019 proibiu prisão administrativa disciplinar para PM/BM, mantendo intacta a prisão penal por crime militar.',
            pegadinha: 'Afirmar que a Lei 13.967/2019 impediu a prisão em flagrante de policial militar que comete crime.',
          },
          {
            certo: 'Militares estaduais não podem fazer greve nem sindicalizar-se, sendo proibida filiação partidária na ativa.',
            pegadinha: 'Dizer que a Lei 14.751/2023 passou a permitir associação sindical e greve policial militar pacífica.',
          },
          {
            certo: 'PM e CBM são forças auxiliares e reserva do Exército, subordinadas aos Governadores dos Estados/DF.',
            pegadinha: 'Afirmar que a Lei 14.751/2023 transferiu o comando ordinário das PMs para o Ministério da Defesa.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual lei federal proibiu expressamente a aplicação de prisão administrativa disciplinar por transgressão militar nas PMs e CBMs?',
            opcoes: ['Lei nº 13.967/2019', 'Lei nº 13.022/2014', 'Lei nº 11.343/2006', 'Lei nº 14.735/2023'],
            corretaIndex: 0,
            explicacao: 'A Lei nº 13.967/2019 alterou o art. 18 do Decreto-Lei 667/1969 para abolir sanções privativas de liberdade em regulamentos disciplinares de PMs e CBMs.',
          },
          {
            pergunta: 'Um policial militar da ativa com 12 anos de serviço deseja candidatar-se a vereador. Qual a regra constitucional (Art. 14, § 8º)?',
            opcoes: ['É inelegível por ser militar', 'Deve se afastar definitivamente antes da convenção', 'Será agregado pela autoridade superior e, se eleito, passará para a inatividade na diplomação', 'Pode acumular integralmente o cargo de vereador com o serviço ativo na PM'],
            corretaIndex: 2,
            explicacao: 'Mais de 10 anos de serviço → agregação na candidatura e passagem automática para inatividade no ato da diplomação se eleito.',
          },
        ],
        armadilhaBanca: 'Trocar Lei 14.751/23 (PM/BM) por 14.735/23 (PC) ou confundir proibição de prisão disciplinar com prisão criminal.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direito-militar-estadual',
        leiSecaDiplomaId: 'lei-14751-militares',
      },
      {
        id: 'estatutos-comparados-to-pi-ce-ma',
        titulo: 'Estatutos Militares Estaduais Comparados (MA · TO · PI · CE)',
        subtitulo: 'Separação Legal Obrigatória: MA 6.513/95 × TO 2.578/12 × PI 3.808/81 × CE 13.729/06',
        artigosOuFundamentos: [
          'MARANHÃO (PMMA / CFO-PMMA / CBMMA): Lei Estadual MA nº 6.513/1995',
          'TOCANTINS (PMTO): Lei Estadual TO nº 2.578/2012 e LC TO nº 128/2021 (Organização Básica)',
          'PIAUÍ (PMPI): Lei Estadual PI nº 3.808/1981',
          'CEARÁ (PMCE): Lei Estadual CE nº 13.729/2006 (Estatuto) e Lei CE nº 13.407/2003 (Código Disciplinar)',
        ],
        resumoDoutrinario:
          'Este quadro comparativo blinda o candidato contra a armadilha fatal de estudar para mais de uma PM e trocar leis estaduais! Embora a estrutura clássica dos estatutos militares (hierarquia, disciplina, círculos de oficiais/praças, agregação, reversão, reserva remunerada, reforma, exclusão e demissão) seja semelhante, cada estado possui lei própria, nomenclatura e órgãos disciplinares específicos.',
        secoesDoutrina: [
          {
            titulo: '1. Maranhão — Lei Estadual MA nº 6.513/1995 (PMMA & CBMMA)',
            conteudo:
              'Rege tanto os Policiais Militares quanto os Bombeiros Militares do Maranhão. Não confundir com a Lei MA nº 8.508/2006 (Estatuto da Polícia Civil do MA) nem com a Lei MA nº 6.107/1994 (Servidores Civis do MA). Disciplina os postos (de 2º Tenente a Coronel), graduações (de Soldado a Subtenente), estabilidade de praças (após 10 anos de efetivo serviço no texto estatutário clássico, atentando-se ao diálogo constitucional), agregação, ausência (> 24h) e deserção (> 8 dias).',
            pontosChave: [
              'Militar ausente: falta sem licença por mais de 24 horas consecutivas.',
              'Deserção: ausência injustificada por mais de 8 dias (CPM art. 187).',
            ],
          },
          {
            titulo: '2. Tocantins — Lei Estadual TO nº 2.578/2012 & LC TO nº 128/2021 (PMTO)',
            conteudo:
              'No Tocantins, o Estatuto dos Policiais Militares e Bombeiros Militares é a Lei Estadual nº 2.578/2012 (revogando a antiga Lei 125/90), enquanto a Lei Complementar nº 128/2021 trata da Organização Básica da PMTO (órgãos de direção geral/setorial, apoio e execução). Jamais confunda com a Lei TO nº 3.461/2019 (Polícia Civil do Tocantins) ou Lei nº 1.818/2007 (servidores civis TO).',
            pontosChave: [
              'PMTO = Lei 2.578/2012 (Estatuto) + LC 128/2021 (Organização Básica).',
              'PC-TO = Lei 3.461/2019 + Lei 4.653/2025 (unificação civil).',
            ],
          },
          {
            titulo: '3. Piauí — Lei Estadual PI nº 3.808/1981 (PMPI)',
            conteudo:
              'Estatuto dos Policiais Militares do Estado do Piauí (Lei nº 3.808/1981). Muito cobrada pela banca NUCEPE/UESPI em sua literalidade: hierarquia (ordenação da autoridade em níveis diferentes dentro da estrutura), disciplina (rigorosa observância e acatamento integral das leis e regulamentos), postos/graduações, precedência (antiguidade no posto/graduação), direitos, remuneração, licenças, agregação e passagem à inatividade (reserva remunerada ou reforma).',
            pontosChave: [
              'Posto = grau hierárquico do Oficial (conferido por ato do Governador — Carta Patente).',
              'Graduação = grau hierárquico da Praça (conferido pelo Comandante-Geral).',
            ],
          },
          {
            titulo: '4. Ceará — Lei Estadual CE nº 13.729/2006 (PMCE)',
            conteudo:
              'A Lei Estadual CE nº 13.729/2006 regula a situação, obrigações, deveres, direitos e prerrogativas dos militares estaduais do Ceará (PMCE e CBMCE). A prova IDECAN costuma distinguir claramente Agregação (situação transitória de militar na ativa fora de vaga do quadro), Reversão (retorno à ativa após cessar o motivo da agregação), Reserva Remunerada (pode ser convocado em situações legais) e Reforma (inatividade definitiva por idade-limite, invalidez ou decisão disciplinar/judicial).',
            pontosChave: [
              'Reserva remunerada ≠ Reforma: na reserva ainda cabe convocação; na reforma o desligamento é definitivo.',
              'Conselho de Justificação (Oficiais) ≠ Conselho de Disciplina (Praças com estabilidade).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Matriz de Separação Legal — Nunca Misture os Estados!',
          colunas: ['Estado / Carreira', 'Estatuto Militar', 'Lei Complementar / Disciplinar', 'Polícia Civil (NÃO confundir)'],
          linhas: [
            ['MA (PMMA/CFO/CBMMA)', 'Lei MA nº 6.513/1995', 'Lei 14.751/23 + RDPM', 'Lei MA nº 8.508/2006'],
            ['TO (PMTO)', 'Lei TO nº 2.578/2012', 'LC TO nº 128/2021 (LOB)', 'Lei TO nº 3.461/2019'],
            ['PI (PMPI)', 'Lei PI nº 3.808/1981', 'Lei 14.751/23 + RDPM-PI', 'Estatuto PC-PI (LC 37/04)'],
            ['CE (PMCE)', 'Lei CE nº 13.729/2006', 'Lei CE nº 13.407/2003 (CDM)', 'Estatuto PC-CE'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'MA-6513 · TO-2578 · PI-3808 · CE-13729',
            significado: 'Quatro números de estatuto, quatro estados distintos',
            aplicacao: 'Cheque sempre o número da lei antes de marcar alternativa de legislação estadual.',
          },
        ],
        exemploAplicado: {
          titulo: 'Situação de Agregação e Reforma (Padrão NUCEPE/IDECAN/FGV)',
          cenario:
            'Um Sargento estável da PM passa a exercer cargo público civil temporário não eletivo por mais de 2 anos contínuos e, anos depois, sofre acidente em serviço que o torna definitivamente incapaz para todo trabalho.',
          analisePassoAPasso: [
            '1. Ao ultrapassar 2 anos em cargo civil temporário não eletivo, o militar é agregado e pode passar à reserva (conforme regra do art. 142 §3º III CF).',
            '2. A incapacidade definitiva para o serviço policial militar leva à REFORMA (inatividade definitiva), nunca à simples reserva remunerada.',
            '3. Como decorreu de acidente em serviço, os proventos da reforma são integrais conforme o estatuto estadual.',
          ],
          conclusaoBanca: 'Distinção clássica entre Agregação (ativa fora do quadro), Reserva e Reforma.',
        },
        pegadinhasComparadas: [
          {
            certo: 'Na PMTO vigem a Lei Estadual TO nº 2.578/2012 (Estatuto) e a LC TO nº 128/2021 (Organização Básica).',
            pegadinha: 'Aplicar à PMTO a Lei TO nº 3.461/2019 (Estatuto da Polícia Civil) ou a Lei MA nº 6.513/1995.',
          },
          {
            certo: 'Posto é o grau hierárquico do Oficial (conferido por ato do Governador); graduação é o da Praça (conferido pelo Comandante-Geral).',
            pegadinha: 'Chamar Cabo ou Sargento de "posto" ou dizer que o Comandante-Geral expede carta patente de Oficial.',
          },
          {
            certo: 'O militar da Reserva Remunerada pode ser convocado em situações previstas em lei; o militar Reformado está definitivamente dispensado da ativa.',
            pegadinha: 'Inverter os conceitos de reserva remunerada e reforma.',
          },
          {
            certo: 'Conselho de Justificação julga a capacidade de permanência de Oficiais; Conselho de Disciplina julga Praças com estabilidade.',
            pegadinha: 'Atribuir julgamento de Oficial a Conselho de Disciplina ou de Soldado estável a Conselho de Justificação.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual lei estadual institui o Estatuto dos Policiais Militares do Estado do Tocantins (PMTO)?',
            opcoes: ['Lei Estadual nº 3.461/2019', 'Lei Estadual nº 2.578/2012', 'Lei Estadual nº 6.513/1995', 'Lei Estadual nº 3.808/1981'],
            corretaIndex: 1,
            explicacao: 'A Lei TO nº 2.578/2012 é o Estatuto PM/BM-TO. (3.461/19 = PC-TO; 6.513/95 = MA; 3.808/81 = PI.)',
          },
          {
            pergunta: 'Qual é o Estatuto dos Policiais Militares do Estado do Piauí (PMPI)?',
            opcoes: ['Lei Estadual PI nº 3.808/1981', 'Lei Estadual CE nº 13.729/2006', 'Lei Estadual MA nº 6.513/1995', 'Lei Estadual CE nº 13.407/2003'],
            corretaIndex: 0,
            explicacao: 'O Estatuto dos Policiais Militares do Piauí é a Lei Estadual nº 3.808/1981.',
          },
        ],
        armadilhaBanca: 'Trocar o estatuto estadual de um estado pelo de outro (especialmente TO 2.578 x PC-TO 3.461).',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direito-militar-estadual',
        leiSecaDiplomaId: 'lei-14751-militares',
      },
      {
        id: 'codigo-disciplinar-ceara-13407',
        titulo: 'Código Disciplinar da PMCE e CBMCE (Lei Estadual CE nº 13.407/2003)',
        subtitulo: 'Deontologia, Transgressões (Leve/Média/Grave), Sanções, Prescrição e Conselho de Disciplina',
        artigosOuFundamentos: [
          'Lei Estadual CE nº 13.407/2003: Código Disciplinar dos Militares Estaduais do Ceará (PMCE e CBMCE)',
          'Art. 14–16: Transgressões disciplinares classificadas em Leves, Médias e Graves',
          'Sanções disciplinares originais vs. Lei Federal nº 13.967/2019 (vedação à prisão administrativa!)',
          'Comportamento militar: Excelente, Ótimo, Bom, Regular e Mau (praças)',
        ],
        resumoDoutrinario:
          'Campeã absoluta de questões na banca IDECAN para a PMCE! A Lei nº 13.407/2003 disciplina a deontologia policial militar, hierarquia, manifestação de respeito, classificação das transgressões (leve, média e grave), prazos prescricionais, recursos (reconsideração de ato, queixa e representação), e processos administrativos (Conselho de Justificação, Conselho de Disciplina e PAD militar).',
        secoesDoutrina: [
          {
            titulo: '1. Valores, Deontologia e Transgressões Disciplinares',
            conteudo:
              'A deontologia militar reúne deveres éticos e funcionais como o civismo, a probidade, a coragem, a lealdade e a preservação da vida e da dignidade humana. Toda violação desses deveres que não constitua crime configura transgressão disciplinar — classificada em Leve, Média ou Grave (arts. 14 a 16).',
            pontosChave: [
              'Concurso de crime e transgressão: aplica-se a punição mais grave na esfera criminal, podendo subsistir resíduo disciplinar.',
              'Atentar às causas de justificação (força maior, legítima defesa, estrito cumprimento do dever) que isentam punição!',
            ],
          },
          {
            titulo: '2. Classificação de Comportamento e Recursos Disciplinares',
            conteudo:
              'Apenas as PRAÇAS possuem classificação de comportamento militar (Excelente, Ótimo, Bom, Regular e Mau). Ao ingressar, a praça inicia no comportamento BOM. Contra punição aplicada, o militar pode interpor reconsideração de ato (dirigida à mesma autoridade que puniu, prazo de 5 dias úteis) ou recurso hierárquico superior conforme o CDM.',
            pontosChave: [
              'Oficiais NÃO têm comportamento classificado em Excelente/Ótimo/Bom/Regular/Mau.',
              'A reconsideração de ato não pode agravar a punição do recorrente (vedação à reformatio in pejus).',
            ],
          },
          {
            titulo: '3. Competência para Aplicação das Sanções',
            conteudo:
              'Na Lei nº 13.407/2003, têm competência disciplinar: Governador do Estado (todos os militares estaduais), Secretário da Segurança (SSPDS), Comandante-Geral, Controlador-Geral de Disciplina (CGD — órgão civil de controle externo no CE!), e oficiais em função de comando/direção/chefia em relação aos seus subordinados.',
            pontosChave: [
              'Demissão/expulsão exige processo regular com ampla defesa e contraditório (Súmula Vinculante 5 e CF art. 5º LV).',
            ],
          },
          {
            titulo: '4. Adequação Obrigatória à Lei Federal nº 13.967/2019',
            conteudo:
              'Ponto decisivo na prova IDECAN: embora o texto histórico de 2003 mencione "permanência disciplinar" e "custódia disciplinar", a Lei Federal nº 13.967/2019 proibiu sanções privativas/restritivas de liberdade nos códigos disciplinares militares estaduais. Em prova, leia com atenção se o comando pergunta pela "letra literal da Lei 13.407/03" ou pela "vigência compatibilizada com a Lei 13.967/19".',
            pontosChave: [
              'Prescrição disciplinar na Lei 13.407/03: 5 anos para apuração/punição das transgressões (art. 45).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Classificação do Comportamento da Praça (Lei CE nº 13.407/2003)',
          colunas: ['Comportamento', 'Regra Geral'],
          linhas: [
            ['Excelente', '9 anos de serviço sem qualquer punição disciplinar'],
            ['Ótimo', '4 anos sem punição mais grave que repreensão / limite de pontos'],
            ['Bom', 'Classificação inicial ao ingressar na corporação'],
            ['Regular', 'Acumula transgressões médias/graves abaixo do nível Mau'],
            ['Mau', 'Excede limite de punições graves no período de 2 anos'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'E-O-B-R-M (Só Praça!)',
            significado: 'Excelente · Ótimo · Bom (inicial) · Regular · Mau',
            aplicacao: 'Lembra tanto a ordem quanto que Oficiais não recebem essa classificação.',
          },
        ],
        exemploAplicado: {
          titulo: 'Competência e Defesa na PMCE (Padrão IDECAN)',
          cenario:
            'Um Cabo da PMCE, recém-ingresso no comportamento Bom, sofre punição disciplinar injusta e interpõe reconsideração de ato. A autoridade decide puni-lo mais severamente apenas por ter recorrido.',
          analisePassoAPasso: [
            '1. O direito de petição e reconsideração de ato é garantia expressa do CDM-CE.',
            '2. É vedado agravar a sanção no julgamento de recurso do próprio punido (proibição de reformatio in pejus).',
            '3. A decisão agravada é nula, cabendo anulação pela autoridade superior ou pelo Judiciário.',
          ],
          conclusaoBanca: 'Questão recorrente na IDECAN unindo CDM-CE e garantias constitucionais.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A classificação de comportamento militar (Excelente, Ótimo, Bom, Regular e Mau) aplica-se apenas às praças.',
            pegadinha: 'Afirmar que Oficiais Superiores são reclassificados para o comportamento Mau ao sofrerem punição.',
          },
          {
            certo: 'Ao ingressar na corporação, a praça inicia automaticamente no comportamento BOM.',
            pegadinha: 'Dizer que o Soldado recém-formado ingressa no comportamento Excelente ou Ótimo.',
          },
          {
            certo: 'A prescrição da punição disciplinar na Lei CE nº 13.407/2003 ocorre em 5 anos.',
            pegadinha: 'Reduzir o prazo prescricional geral do CDM-CE para 180 dias ou 1 ano.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual classificação de comportamento militar é atribuída inicialmente à praça ao ingressar na PMCE?',
            opcoes: ['Excelente', 'Ótimo', 'Bom', 'Regular'],
            corretaIndex: 2,
            explicacao: 'Nos termos da Lei CE nº 13.407/2003, toda praça ingressa no comportamento BOM.',
          },
          {
            pergunta: 'Qual órgão civil de controle externo estadual atua na apuração disciplinar de militares no Ceará?',
            opcoes: ['Controladoria-Geral de Disciplina (CGD)', 'Ministério da Defesa', 'Conselho Nacional de Justiça', 'Tribunal de Contas da União'],
            corretaIndex: 0,
            explicacao: 'No Ceará, a CGD é o órgão autônomo competente para apuração disciplinar dos órgãos de segurança pública estaduais.',
          },
        ],
        armadilhaBanca: 'Dizer que Oficiais têm comportamento classificado ou que praça ingressa no "Excelente".',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direito-militar-estadual',
        leiSecaDiplomaId: 'lei-14751-militares',
      },
    ],
  },

  // =========================================================================
  // 5. HISTÓRIA & GEOGRAFIA (PIAUÍ, CEARÁ & BRASIL MILITAR)
  // =========================================================================
  {
    id: 'historia-geo-pi-ce-brasil-militar',
    nome: 'História & Geografia (Piauí, Ceará & Brasil Militar)',
    sigla: 'GEO-MIL',
    concursosAlvo: ['cfo-pmma', 'pmpi-soldado', 'pmce-soldado'],
    descricao:
      'História e Geografia do Piauí (Jenipapo, Teresina, Parnaíba), do Ceará (Abolição 1884, Juazeiro, Castanhão, Pecém) e História Militar do Brasil.',
    topicos: [
      {
        id: 'historia-geo-piaui',
        titulo: 'História e Geografia do Estado do Piauí (Foco NUCEPE / PMPI)',
        subtitulo: 'Povoamento pelo Interior, Batalha do Jenipapo (1823), Teresina (1852), Delta e Serra da Capivara',
        artigosOuFundamentos: [
          'Colonização do interior para o litoral (frente pastoril do São Francisco / gado)',
          'Batalha do Jenipapo (13 de março de 1823, Campo Maior/PI) — Independência do Brasil',
          'Mudança da capital de Oeiras para Teresina em 16 de agosto de 1852 (Conselheiro Saraiva)',
          'Biomas e destaques: Delta do Parnaíba, Parque Nacional da Serra da Capivara e Cerrado (MATOPIBA)',
        ],
        resumoDoutrinario:
          'Diferentemente da maioria dos estados nordestinos, o Piauí foi colonizado DO INTERIOR para o litoral através da pecuária extensiva vinda da Bahia e de Pernambuco (Mafrense e Domingos Jorge Velho). Sua participação decisiva na Independência ocorreu na Batalha do Jenipapo (1823), e sua geografia une litoral curto (66 km com o único delta em mar aberto das Américas), semiárido/Caatinga, Mata dos Cocais e a fronteira agrícola do Cerrado no Sul (Uruçuí, Bom Jesus, Ribeiro Gonçalves).',
        secoesDoutrina: [
          {
            titulo: '1. Colonização Pastoril e Criação da Capitania',
            conteudo:
              'A ocupação deu-se pelos vales dos rios Gurgueia, Piauí, Canindé e Parnaíba, baseada em fazendas de gado (Mafrense / Companhia de Jesus). Em 1718 foi criada a Capitania de São José do Piauí (instalada efetivamente em 1759 em Oeiras — primeira capital).',
            pontosChave: [
              'Não foi o açúcar do litoral, mas o GADO no sertão que povoou o Piauí!',
            ],
          },
          {
            titulo: '2. Batalha do Jenipapo (1823) e Teresina (1852)',
            conteudo:
              'Em 13 de março de 1823, em Campo Maior, sertanejos piauienses, maranhenses e cearenses enfrentaram as tropas portuguesas do Major João José da Cunha Fidié. Mesmo sofrendo muitas baixas, desgastaram Fidié (rendido em Caxias/MA), garantindo a unidade do Norte/Nordeste ao Brasil independente! Em 1852, o presidente da província José Antônio Saraiva transferiu a capital de Oeiras para Teresina (planejada em tabuleiro de xadrez na confluência Poti-Parnaíba).',
            pontosChave: [
              'Primeira capital: Oeiras (colonial) · Capital atual: Teresina (1852, única capital nordestina não litorânea!).',
            ],
          },
          {
            titulo: '3. Hidrografia, Relevo e Parques Naturais',
            conteudo:
              'A Bacia do Rio Parnaíba drena quase todo o estado e forma a fronteira natural entre Piauí e Maranhão. Na foz situa-se o Delta do Parnaíba (único em mar aberto das Américas). No sudeste, o Parque Nacional da Serra da Capivara (São Raimundo Nonato — Patrimônio Mundial da UNESCO) abriga o maior acervo de arte rupestre das Américas.',
            pontosChave: [
              'Teresina é a "Cidade Verde" (entre os rios Parnaíba e Poti).',
              'Litoral piauiense tem apenas 66 km (Luís Correia, Parnaíba, Cajueiro da Praia e Ilha Grande).',
            ],
          },
          {
            titulo: '4. Economia Contemporânea e MATOPIBA',
            conteudo:
              'O Sul do Piauí integra a fronteira agrícola do MATOPIBA (soja, milho, algodão), enquanto o semiárido destaca-se na geração de energia EÓLICA e SOLAR (complexos de Lagoa do Barro, São João do Piauí e Queimada Nova) e na apicultura/cajucultura.',
            pontosChave: [
              'O Piauí tornou-se potência nacional em energias renováveis (solar e eólica).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Marcos Essenciais do Piauí (Padrão NUCEPE)',
          colunas: ['Marco', 'Data / Local', 'Relevância'],
          linhas: [
            ['Batalha do Jenipapo', '13/03/1823 — Campo Maior', 'Impediu a separação do Norte/Nordeste na Independência'],
            ['Transferência para Teresina', '16/08/1852 — Rio Parnaíba/Poti', 'Planejada por Conselheiro Saraiva (substituiu Oeiras)'],
            ['Serra da Capivara', 'São Raimundo Nonato', 'Patrimônio UNESCO — arqueologia pré-histórica'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'GADO → JENIPAPO → TERESINA (1852)',
            significado: 'Interior p/ litoral (gado) · 1823 (Fidié) · Saraiva (1852)',
            aplicacao: 'Linha do tempo certeira da prova NUCEPE.',
          },
        ],
        exemploAplicado: {
          titulo: 'Questão Clássica de Geografia do Piauí',
          cenario: 'Um enunciado afirma que Teresina é a capital estadual nordestina fundada diretamente na foz oceânica do Rio Parnaíba.',
          analisePassoAPasso: [
            '1. Na foz oceânica fica o Delta do Parnaíba (Parnaíba / Ilha Grande / Luís Correia).',
            '2. Teresina situa-se no interior (confluência Parnaíba–Poti), sendo a ÚNICA capital nordestina não litorânea.',
          ],
          conclusaoBanca: 'Afirmativa falsa — distrator clássico da banca NUCEPE.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A colonização do Piauí ocorreu do interior para o litoral, impulsionada pela pecuária extensiva.',
            pegadinha: 'Afirmar que o Piauí foi povoado a partir da cana-de-açúcar no litoral.',
          },
          {
            certo: 'A Batalha do Jenipapo (1823) ocorreu em Campo Maior contra tropas portuguesas comandadas pelo Major Fidié.',
            pegadinha: 'Situar a Batalha do Jenipapo durante a Confederação do Equador ou Guerra do Paraguai.',
          },
          {
            certo: 'Teresina (1852) é a única capital da Região Nordeste que não está localizada no litoral.',
            pegadinha: 'Atribuir essa condição a Feira de Santana ou afirmar que Teresina fica na foz oceânica.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual município piauiense sediou a Batalha do Jenipapo em 13 de março de 1823?',
            opcoes: ['Oeiras', 'Campo Maior', 'Parnaíba', 'Floriano'],
            corretaIndex: 1,
            explicacao: 'A Batalha do Jenipapo ocorreu às margens do riacho Jenipapo, em Campo Maior/PI.',
          },
          {
            pergunta: 'Qual rio separa naturalmente os estados do Piauí e do Maranhão?',
            opcoes: ['Rio São Francisco', 'Rio Tocantins', 'Rio Parnaíba', 'Rio Jaguaribe'],
            corretaIndex: 2,
            explicacao: 'O Rio Parnaíba forma a fronteira natural entre o Piauí e o Maranhão.',
          },
        ],
        armadilhaBanca: 'Inverter Oeiras/Teresina ou confundir o povoamento pastoril com o ciclo açucareiro.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'geohistoria-militar',
      },
      {
        id: 'historia-geo-ceara',
        titulo: 'História e Geografia do Estado do Ceará (Foco IDECAN / PMCE)',
        subtitulo: 'Abolição em 1884 (Dragão do Mar), Sedição de Juazeiro, Caatinga, Castanhão e Porto do Pecém',
        artigosOuFundamentos: [
          'Abolição precoce da escravatura no Ceará: 25 de março de 1884 (4 anos antes da Lei Áurea!)',
          'Francisco José do Nascimento ("Dragão do Mar") e greve dos jangadeiros (1881)',
          'Sedição de Juazeiro (1914) — Padre Cícero e Floro Bartolomeu na República Velha',
          'Geografia: Bacia do Jaguaribe, Açude Castanhão, Complexo do Pecém e transição energética (hidrogênio verde)',
        ],
        resumoDoutrinario:
          'O Ceará ocupa lugar de destaque na história social brasileira por ter abolido a escravidão em 1884 ("Terra da Luz") e pela projeção política do Cariri (Padre Cícero e Sedição de Juazeiro, 1914). Na Geografia física e econômica, a banca IDECAN cobra o domínio da Caatinga e dos brejos de altitude (serras úmidas: Baturité, Ibiapaba, Araripe), o Açude Castanhão e o polo industrial-portuário do Pecém.',
        secoesDoutrina: [
          {
            titulo: '1. Abolição Precoce (1884) — "Terra da Luz"',
            conteudo:
              'Em 1881, liderados pelo jangadeiro Francisco José do Nascimento (o "Dragão do Mar"), os jangadeiros de Fortaleza recusaram-se a embarcar escravizados para venda no Sudeste ("No porto do Ceará não se embarcam mais escravos"). Em 25 de março de 1884 — quatro anos antes da Lei Áurea — o Ceará extinguiu oficialmente a escravidão em seu território, recebendo de José do Patrocínio o título de "Terra da Luz".',
            pontosChave: [
              'A vila de Redenção (antiga Acarape) foi o primeiro município brasileiro a libertar seus escravos (1883).',
            ],
          },
          {
            titulo: '2. Sedição de Juazeiro (1914) e Campos de Concentração',
            conteudo:
              'Durante a Política das Salvações do presidente Hermes da Fonseca, a deposição do governador Franco Rabelo resultou na Sedição de Juazeiro (1914), articulada por Floro Bartolomeu e apoiada pelos seguidores de Padre Cícero. Nas grandes secas (1915 e 1932), o governo estadual criou os "currais do governo" (campos de concentração da seca) para impedir a chegada de retirantes a Fortaleza.',
            pontosChave: [
              'A seca de 1915 é eternizada no romance "O Quinze", de Rachel de Queiroz.',
            ],
          },
          {
            titulo: '3. Relevo, Serras Úmidas e Recursos Hídricos',
            conteudo:
              'O relevo cearense é dominado pela Depressão Sertaneja (semiárido/Caatinga), cercada por chapadas e serras úmidas de clima tropical de altitude (Maciço de Baturité, Serra da Ibiapaba e Chapada do Araripe). A maior bacia interna é a do Rio Jaguaribe, onde se encontra o Açude Castanhão (maior reservatório de água doce construído pelo homem no Nordeste).',
            pontosChave: [
              'Eixo Norte da Transposição do São Francisco reforça a segurança hídrica do Jaguaribe/Castanhão.',
            ],
          },
          {
            titulo: '4. Economia Moderna: Pecém, Turismo e Energias Limpas',
            conteudo:
              'O Complexo Industrial e Portuário do Pecém (São Gonçalo do Amarante) integra porto de águas profundas, siderurgia, termelétricas e a primeira ZPE do país, consolidando o Ceará como hub estratégico de cabos submarinos de internet, energia eólica offshore e projetos de hidrogênio verde.',
            pontosChave: [
              'Região Metropolitana de Fortaleza concentra grande parte do PIB de serviços e comércio estadual.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Ceará: Marcos Históricos e Geográficos',
          colunas: ['Tema', 'Referência Exata', 'Observação de Prova'],
          linhas: [
            ['Abolição no Ceará', '25/03/1884 (Redenção: 1883)', 'Dragão do Mar e jangadeiros (1881)'],
            ['Sedição de Juazeiro', '1914 — Cariri', 'Padre Cícero e Floro Bartolomeu vs Franco Rabelo'],
            ['Maior açude cearense', 'Açude Castanhão (Jaguaribe)', 'Principal reserva hídrica da Região Metropolitana'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'REDENÇÃO (1883) → CEARÁ (1884)',
            significado: 'Primeiro município e primeira província a abolir a escravidão',
            aplicacao: 'Não confunda 1884 (Ceará) com 1888 (Lei Áurea nacional).',
          },
        ],
        exemploAplicado: {
          titulo: 'Obra de Infraestrutura e Serras Úmidas (IDECAN)',
          cenario: 'Questão afirma que o Açude Castanhão pertence à bacia do Rio Parnaíba e foi construído apenas após a transposição do São Francisco.',
          analisePassoAPasso: [
            '1. O Castanhão pertence à bacia do Rio Jaguaribe (a maior totalmente cearense), não à bacia do Parnaíba.',
            '2. Foi inaugurado em 2002/2003, muito antes da chegada das águas da transposição do São Francisco.',
          ],
          conclusaoBanca: 'Dois erros objetivos: bacia hidrográfica e cronologia.',
        },
        pegadinhasComparadas: [
          {
            certo: 'O Ceará aboliu a escravidão em 25 de março de 1884, quatro anos antes da Lei Áurea (13 de maio de 1888).',
            pegadinha: 'Dizer que o Ceará foi a última província ou situar o Dragão do Mar no século XX.',
          },
          {
            certo: 'O Açude Castanhão está localizado na bacia do Rio Jaguaribe.',
            pegadinha: 'Vincular o Castanhão à bacia do Rio Parnaíba ou do Rio Capibaribe.',
          },
          {
            certo: 'O Complexo Portuário do Pecém localiza-se em São Gonçalo do Amarante (RMF), voltado à indústria e exportação.',
            pegadinha: 'Localizar o Porto do Pecém no Cariri ou confundi-lo com o antigo Porto do Mucuripe.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual data marca a abolição da escravidão na Província do Ceará ("Terra da Luz")?',
            opcoes: ['13 de maio de 1888', '25 de março de 1884', '7 de setembro de 1822', '15 de novembro de 1889'],
            corretaIndex: 1,
            explicacao: 'Em 25 de março de 1884, o Ceará extinguiu a escravidão — 4 anos antes da Lei Áurea.',
          },
          {
            pergunta: 'Qual importante reservatório integra a Bacia do Rio Jaguaribe no Ceará?',
            opcoes: ['Sobradinho', 'Castanhão', 'Boa Esperança', 'Tucuruí'],
            corretaIndex: 1,
            explicacao: 'O Açude Castanhão fica no Rio Jaguaribe e abastece Fortaleza e região via Eixão das Águas.',
          },
        ],
        armadilhaBanca: 'Trocar datas da abolição cearense ou errar a bacia hidrográfica do Castanhão.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'geohistoria-militar',
      },
      {
        id: 'historia-brasil-militar-republica',
        titulo: 'História do Brasil Militar, República & Constitucionalismo',
        subtitulo: 'Guerra do Paraguai, República da Espada, Tenentismo, FEB (2ª Guerra) e Constituições',
        artigosOuFundamentos: [
          'Guerra do Paraguai (1864–1870): Tríplice Aliança (Brasil, Argentina, Uruguai) e Duque de Caxias',
          'Proclamação da República (15/11/1889): República da Espada (Deodoro e Floriano Peixoto)',
          'Tenentismo (anos 1920): 18 do Forte (1922), Coluna Prestes e busca pelo voto secreto',
          'FEB (1944–1945): "A cobra vai fumar" — campanha da Itália (Monte Castelo) na 2ª Guerra Mundial',
        ],
        resumoDoutrinario:
          'Tema clássico de História do Brasil no CFO-PMMA (UEMA/PAES) e em provas militares estaduais. Compreender a evolução institucional do Exército Brasileiro e das forças estaduais desde a Independência, passando pela profissionalização na Guerra do Paraguai, o papel político do Tenentismo, a participação da FEB na Segunda Guerra e a transição democrática da Constituição de 1988.',
        secoesDoutrina: [
          {
            titulo: '1. Da Independência à Guerra do Paraguai (1864–1870)',
            conteudo:
              'A Guerra do Paraguai (Tríplice Aliança: Brasil, Argentina e Uruguai contra o Paraguai de Solano López) fortaleceu o Exército Brasileiro como instituição profissional e abolicionista — muitos escravizados lutaram como Voluntários da Pátria. Ao final do conflito, emergiu a "Questão Militar", minando a sustentabilidade política do Segundo Reinado.',
            pontosChave: [
              'Duque de Caxias (Luís Alves de Lima e Silva): patrono do Exército Brasileiro e comandante na fase decisiva da Guerra do Paraguai.',
              'Almirante Tamandaré: patrono da Marinha (Batalha Naval do Riachuelo — Barroso) · Eduardo Gomes / Santos Dumont na Aeronáutica.',
              'Questão Militar: choques disciplinares entre oficiais e o Império sobre política e abolição que aceleraram o golpe de 15/11/1889.',
            ],
          },
          {
            titulo: '2. República da Espada (1889–1894) e Tenentismo',
            conteudo:
              'Os dois primeiros presidentes foram militares: Marechal Deodoro da Fonseca (promulgação da Constituição de 1891 — federalismo, laicidade e presidencialismo) e Marechal Floriano Peixoto ("Marechal de Ferro", consolidador da República contra a Revolta da Armada e a Revolução Federalista). Na década de 1920, jovens oficiais (movimento tenentista) rebelaram-se contra a República Oligárquica ("café com leite"), exigindo voto secreto, moralização política e justiça eleitoral (18 do Forte de Copacabana 1922, Revolta de 1924 e Coluna Prestes).',
            pontosChave: [
              'A Revolução de 1930 (Getúlio Vargas) absorveu parte das demandas tenentistas (voto secreto e Justiça Eleitoral) e encerrou a República Velha.',
              'Revolta da Chibata (1910): marinheiros liderados por João Cândido contra castigos corporais na Marinha.',
            ],
          },
          {
            titulo: '3. Segunda Guerra Mundial e a Força Expedicionária Brasileira (FEB)',
            conteudo:
              'Após o torpedeamento de navios mercantes brasileiros na costa atlântica, o Brasil declarou guerra às potências do Eixo (1942) e enviou ~25 mil soldados da FEB à Itália (1944–1945) sob comando do Marechal Mascarenhas de Moraes, além do 1º Grupo de Aviação de Caça da FAB ("Senta a Pua!"). Destacaram-se as conquistas de Monte Castelo, Castelnuovo e Montese. O paradoxo de combater o fascismo na Europa enquanto vivia o Estado Novo acelerou a redemocratização em 1945.',
            pontosChave: [
              'A participação na Itália expôs a contradição da ditadura do Estado Novo, levando à queda de Vargas em outubro de 1945.',
              'O lema "A cobra vai fumar" nasceu da ironia popular de que era mais fácil uma cobra fumar do que o Brasil entrar na guerra.',
            ],
          },
          {
            titulo: '4. Linha do Tempo das 7 Constituições Brasileiras',
            conteudo:
              '1824 (Império — Poder Moderador, voto censitário); 1891 (1ª Republicana — federalismo/presidencialismo); 1934 (Vargas — voto feminino e direitos trabalhistas); 1937 (Estado Novo — "Polaca", autoritária); 1946 (Redemocratização); 1967/EC 1-1969 (Regime Militar — Atos Institucionais como o AI-5/1968); 1988 ("Constituição Cidadã" — Estado Democrático de Direito, direitos fundamentais e Art. 144 sobre segurança pública).',
            pontosChave: [
              'Constituições promulgadas (democráticas): 1891, 1934, 1946 e 1988.',
              'Constituições outorgadas (impostas): 1824, 1937 e 1967 (e EC 1/69).',
              'Desde 1988, as Polícias Militares e Corpos de Bombeiros Militares são forças auxiliares e reserva do Exército (Art. 144, §6º).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Constituições do Brasil — Origem e Marca Principal',
          colunas: ['Ano', 'Origem', 'Marca Essencial'],
          linhas: [
            ['1824', 'Outorgada', 'Poder Moderador (D. Pedro I) e voto censitário'],
            ['1891', 'Promulgada', 'República, federalismo e laicidade'],
            ['1934', 'Promulgada', 'Voto feminino, Justiça Eleitoral e direitos sociais'],
            ['1937', 'Outorgada', 'Estado Novo ("Polaca"), centralização total'],
            ['1988', 'Promulgada', 'Constituição Cidadã — garantias amplas e Art. 144'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'OUT = 24 · 37 · 67',
            significado: 'Outorgadas (impostas) — todas as demais (91, 34, 46, 88) foram Promulgadas',
            aplicacao: 'Acerto imediato em qualquer questão de história constitucional.',
          },
        ],
        exemploAplicado: {
          titulo: 'Impacto Interno da FEB em 1945',
          cenario: 'Questão UEMA pergunta qual foi a consequência política interna direta da participação brasileira ao lado dos Aliados na 2ª Guerra Mundial.',
          analisePassoAPasso: [
            '1. O Brasil lutava contra ditaduras nazi-fascistas na Europa enquanto vivia sob a ditadura do Estado Novo (1937–1945).',
            '2. Essa contradição fortaleceu a oposição liberal e militar pela volta das eleições e da Constituição.',
            '3. Resultado: deposição de Vargas em outubro de 1945 e promulgação da Constituição democrática de 1946.',
          ],
          conclusaoBanca: 'Foco analítico típico do PAES/UEMA.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A Guerra do Paraguai ocorreu entre 1864 e 1870, envolvendo Brasil, Argentina e Uruguai (Tríplice Aliança) contra o Paraguai.',
            pegadinha: 'Incluir o Chile ou o Peru como integrantes da Tríplice Aliança ou situá-la na República.',
          },
          {
            certo: 'As Constituições brasileiras promulgadas (democráticas) foram 1891, 1934, 1946 e 1988.',
            pegadinha: 'Classificar a Carta de 1937 ("Polaca") ou a de 1824 como promulgadas por assembleia democrática.',
          },
          {
            certo: 'A FEB combateu no teatro europeu (Itália — Monte Castelo), sob comando de Mascarenhas de Moraes.',
            pegadinha: 'Dizer que tropas brasileiras desembarcaram na Normandia (Dia D) ou combateram no Pacífico.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual Constituição brasileira instituiu pela primeira vez o voto feminino e a Justiça Eleitoral?',
            opcoes: ['1891', '1934', '1937', '1967'],
            corretaIndex: 1,
            explicacao: 'A Constituição promulgada de 1934 incorporou o voto feminino (Código Eleitoral de 1932) e os direitos trabalhistas.',
          },
          {
            pergunta: 'Em qual país europeu a Força Expedicionária Brasileira (FEB) combateu durante a Segunda Guerra Mundial?',
            opcoes: ['França', 'Alemanha Oriental', 'Itália', 'Grécia'],
            corretaIndex: 2,
            explicacao: 'A FEB atuou na Campanha da Itália (1944–1945), destacando-se na tomada de Monte Castelo.',
          },
        ],
        armadilhaBanca: 'Confundir Constituições outorgadas com promulgadas ou situar a FEB na Normandia.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'geohistoria-militar',
      },
    ],
  },

  // =========================================================================
  // 6. APH, COMBATE A INCÊNDIO & DEFESA CIVIL (CBMMA)
  // =========================================================================
  {
    id: 'aph-combate-incendio-cbmma',
    nome: 'Combate a Incêndio, APH & Defesa Civil (CBMMA)',
    sigla: 'CBM-OPER',
    concursosAlvo: ['cbmma-soldado'],
    descricao:
      'Teoria do fogo, classes A/B/C/D/K, agentes extintores, flashover/backdraft, APH (XABCDE/RCP/DEA/Queimaduras), salvamento e Defesa Civil (Lei 12.608/12 e Lei Kiss).',
    topicos: [
      {
        id: 'cbm-teoria-fogo-classes-extintores',
        titulo: 'Teoria do Fogo, Classes de Incêndio (A/B/C/D/K) & Agentes Extintores',
        subtitulo: 'Triângulo e Tetraedro, Métodos de Extinção, Flashover e Backdraft',
        artigosOuFundamentos: [
          'Tetraedro do Fogo: Combustível + Comburente (O₂) + Calor + Reação em Cadeia',
          'Métodos de extinção: Resfriamento (calor), Abafamento (O₂), Isolamento (combustível) e Extinção Química (reação em cadeia)',
          'Classes: A (sólidos comuns) · B (líquidos/gases inflamáveis) · C (elétricos energizados) · D (metais pirofóricos) · K (óleos/gorduras de cozinha)',
          'Fenômenos extremos: Flashover (inflamação generalizada) vs. Backdraft (explosão por entrada súbita de O₂)',
        ],
        resumoDoutrinario:
          'Núcleo absoluto de qualquer prova de Corpo de Bombeiros Militar. Saber escolher o extintor correto para cada classe (e reconhecer onde a ÁGUA é PROIBIDA — Classes B em jato pleno, C energizado, D e K!), além de diferenciar flashover de backdraft, garante pontuação direta na objetiva e na discursiva.',
        secoesDoutrina: [
          {
            titulo: '1. Triângulo vs. Tetraedro e os 4 Métodos de Extinção',
            conteudo:
              'O Triângulo clássico reúne combustível, comburente (O₂ acima de ~16% para chama viva) e calor. O Tetraedro acrescenta o 4º lado: reação em cadeia. Cada método retira um lado: Isolamento retira o combustível (fechar registro de gás, aceiro florestal); Resfriamento retira o calor (água); Abafamento reduz o O₂ (espuma, CO₂, tampa na panela); Extinção Química quebra a reação em cadeia (PQS).',
            pontosChave: [
              'Retirar a reação em cadeia caracteriza especificamente a extinção química (não abafamento!).',
            ],
          },
          {
            titulo: '2. As 5 Classes de Incêndio e Agentes Recomendados',
            conteudo:
              'Classe A: sólidos fibrosos que queimam em superfície e profundidade e deixam cinzas (papel, madeira, tecido) → melhor agente: ÁGUA (resfriamento). Classe B: líquidos e gases inflamáveis que queimam só na superfície sem deixar resíduos (gasolina, álcool, GLP) → ESPUMA/PQS/CO₂ (NÃO use jato pleno de água!). Classe C: equipamentos elétricos energizados → CO₂ ou PQS (NÃO use água ou espuma!). Classe D: metais combustíveis pirofóricos (magnésio, sódio, titânio, potássio) → Pó Especial Classe D (NUNCA água!). Classe K: óleos e gorduras animais/vegetais em cozinhas comerciais → agente químico úmido alcalino (saponificação).',
            pontosChave: [
              'Se desligar a energia elétrica, o equipamento Classe C passa a comportar-se como Classe A/B.',
              'Em Classe K (fritadeira), jogar água causa projeção violenta de óleo fervente!',
            ],
          },
          {
            titulo: '3. Flashover vs. Backdraft (Fenômenos Fatais em Confinamento)',
            conteudo:
              'Flashover (inflamação generalizada): em ambiente ventilado com acúmulo extremo de calor irradiado, todos os materiais combustíveis atingem sua temperatura de ignição quase simultaneamente. Backdraft (explosão por retrofluxo): em ambiente FECHADO, pobre em O₂, mas repleto de fumaça superaquecida e gases inflamáveis não queimados; quando alguém abre uma porta/janela de repente, o O₂ entra e provoca explosão violenta! Sinais de backdraft: fumaça amarelo-escura pulsante saindo por frestas, janelas enegrecidas e quentes.',
            pontosChave: [
              'Flashover = ambiente ventilado/superaquecido · Backdraft = ambiente confinado/falta de O₂ + abertura súbita.',
            ],
          },
          {
            titulo: '4. Fases do Incêndio em Compartimento',
            conteudo:
              'Evolução típica: (1) Fase Inicial / Ignição → (2) Desenvolvimento / Crescimento → (3) Incêndio Totalmente Desenvolvido (pós-flashover) → (4) Decaimento / Extinção (por consumo do combustível ou falta de oxigênio).',
            pontosChave: [
              'Na fase inicial ainda há boa visibilidade e temperaturas menores junto ao piso.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Classes de Incêndio × Extintores Corretos (Guia CBMMA)',
          colunas: ['Classe', 'Material', 'Agente Ideal', 'PROIBIDO!'],
          linhas: [
            ['A', 'Madeira, papel, tecido (deixa cinza)', 'Água pressurizada', '—'],
            ['B', 'Gasolina, óleo, álcool, GLP', 'Espuma, PQS ou CO₂', 'Jato pleno de água'],
            ['C', 'Quadros e equipamentos energizados', 'CO₂ ou PQS', 'Água / Espuma'],
            ['D', 'Magnésio, sódio, titânio, potássio', 'Pó químico especial D', 'Água / CO₂ / PQS comum'],
            ['K', 'Óleos/gorduras de cozinha comercial', 'Agente úmido (Classe K)', 'Água (explosão de vapor!)'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'A-B-C-D-K',
            significado: 'A(Sólido/Água) · B(Líquido/Espuma) · C(Corrente/CO₂) · D(Metal/Pó D) · K(Kitchen/Óleo)',
            aplicacao: 'Acerto instantâneo em questões de agente extintor.',
          },
        ],
        exemploAplicado: {
          titulo: 'Identificação de Backdraft na Entrada Tática',
          cenario:
            'A guarnição chega a uma loja trancada: vidros escurecidos e muito quentes, ausência de chamas visíveis e fumaça densa amarelada "respirando" pelas frestas da porta.',
          analisePassoAPasso: [
            '1. Sinais clássicos de ambiente confinado rico em gases inflamáveis e pobre em oxigênio.',
            '2. Risco iminente de BACKDRAFT (não de flashover comum!).',
            '3. Conduta: NÃO arrombar a porta frontalmente! Realizar ventilação vertical controlada ou resfriamento prévio da camada gasosa.',
          ],
          conclusaoBanca: 'A questão sempre tenta induzir o candidato a marcar "arrombar rapidamente" ou "flashover".',
        },
        pegadinhasComparadas: [
          {
            certo: 'Backdraft ocorre em ambiente confinado pobre em oxigênio quando há entrada súbita de ar fresco.',
            pegadinha: 'Confundir backdraft com flashover (que ocorre por acúmulo extremo de calor em ambiente com O₂ disponível).',
          },
          {
            certo: 'Extintores de água ou espuma são proibidos em incêndios Classe C (energizados) pelo risco de choque elétrico.',
            pegadinha: 'Recomendar extintor de espuma mecânica para apagar fogo em transformador energizado.',
          },
          {
            certo: 'Classe K refere-se a óleos e gorduras de cozinha, combatida por agente químico úmido (saponificação).',
            pegadinha: 'Classificar incêndio em fritadeira industrial apenas como Classe B comum e recomendar jato de água.',
          },
          {
            certo: 'O extintor de Pó Químico Seco (PQS) atua principalmente por extinção química (quebra da reação em cadeia).',
            pegadinha: 'Dizer que o método principal da água é a reação em cadeia química (água atua por resfriamento!).',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual extintor deve ser utilizado para combater incêndio em painel elétrico energizado (Classe C)?',
            opcoes: ['Água pressurizada', 'Espuma mecânica', 'CO₂ (gás carbônico) ou PQS', 'Jato de neblina contínuo sem desenergização'],
            corretaIndex: 2,
            explicacao: 'CO₂ e PQS não conduzem corrente elétrica, evitando eletrocussão e dano secundário grave.',
          },
          {
            pergunta: 'Qual método de extinção consiste em retirar o combustível do alcance do fogo (ex.: fazer aceiros em incêndio florestal)?',
            opcoes: ['Resfriamento', 'Abafamento', 'Isolamento', 'Saponificação'],
            corretaIndex: 2,
            explicacao: 'Retirar o combustível da área de propagação denomina-se isolamento.',
          },
        ],
        armadilhaBanca: 'Trocar flashover por backdraft ou indicar água/espuma para equipamentos energizados (Classe C).',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'aph-incendio',
      },
      {
        id: 'cbm-aph-xabcde-rcp-queimaduras',
        titulo: 'Atendimento Pré-Hospitalar (APH): XABCDE, RCP/DEA & Queimaduras',
        subtitulo: 'Controle de Hemorragia, BLS (30:2 · 100–120/min), OVENG e Regra dos Nove',
        artigosOuFundamentos: [
          'Protocolo PHTLS (XABCDE): X = Hemorragia exsanguinante · A = Via aérea/cervical · B = Boa respiração · C = Circulação · D = Neurológico · E = Exposição/hipotermia',
          'RCP adulto (AHA/BLS): 100 a 120 compressões/min, profundidade 5 a 6 cm, relação 30:2 (1 ou 2 socorristas!)',
          'Queimaduras: 1º grau (epiderme/eritema), 2º grau (derme/bolhas-flictenas), 3º grau (necrose indolor)',
          'Regra dos Nove (adulto): cabeça 9%, cada braço 9%, tronco anterior 18%, tronco posterior 18%, cada perna 18%, períneo 1%',
        ],
        resumoDoutrinario:
          'O protocolo atualizado do trauma (PHTLS 9ª/10ª ed.) colocou o "X" (controle imediato de hemorragias externas graves com torniquete ou curativo compressivo) ANTES da via aérea ("A")! No suporte básico de vida (RCP), as diretrizes da American Heart Association cobram números exatos (100–120/min, 5–6 cm, retorno total do tórax e uso precoce do DEA).',
        secoesDoutrina: [
          {
            titulo: '1. Protocolo XABCDE no Trauma',
            conteudo:
              'Antes mesmo de tocar na vítima, avalie a CENA (segurança do socorrista!). Em seguida: X (hemorragia maciça/exsanguinante → torniquete proximal ou preenchimento hemostático); A (via aérea pérvia + controle cervical); B (respiração/ventilação); C (circulação, pulso, perfusão capilar); D (estado neurológico — Escala de Coma de Glasgow); E (exposição rápida + prevenção de hipotermia).',
            pontosChave: [
              'Na suspeita de trauma cervical, abra a via aérea por Jaw-Thrust (tração da mandíbula), sem hiperestender o pescoço.',
              'Torniquete tático aplicado 5–7 cm acima da ferida (nunca sobre articulação!) com registro obrigatório do horário exato da aplicação.',
            ],
          },
          {
            titulo: '2. RCP Adulto, Pediátrico e DEA',
            conteudo:
              'Em adulto sem resposta e sem respiração normal/pulso (checar por no máximo 10 segundos!): inicie compressões fortes e rápidas (100–120/min, 5–6 cm de profundidade, permitindo retorno total do tórax e minimizando interrupções abaixo de 10 segundos). Relação adulto: 30 compressões para 2 ventilações (1 ou 2 socorristas). Em crianças/lactentes com 2 socorristas, cai para 15:2! Use o DEA assim que disponível (enxugar tórax molhado, raspar pelos excessivos e afastar todos durante a análise e o choque).',
            pontosChave: [
              'Choque do DEA indicado apenas em Fibrilação Ventricular (FV) e Taquicardia Ventricular sem pulso (TVSP)!',
              'Assistolia e AESP NÃO são ritmos chocáveis — mantenha RCP de alta qualidade e acione o suporte avançado (SAV)!',
            ],
          },
          {
            titulo: '3. Queimaduras e Regra dos Nove',
            conteudo:
              '1º grau: apenas epiderme (vermelhidão/eritema e dor, sem bolha). 2º grau: atinge derme (BOLHAS/flictenas, dor intensa, aspecto úmido). 3º grau: atinge todas as camadas até tecido subcutâneo/músculo/osso (aspecto seco/carbonizado/esbranquiçado, frequentemente indolor no centro por destruição das terminações nervosas). Conduta pré-hospitalar: resfriar com água corrente limpa em temperatura ambiente por 10–15 min e cobrir com curativo estéril não aderente — NUNCA estourar bolhas nem aplicar gelo direto, café, pasta de dente ou manteiga!',
            pontosChave: [
              'Regra dos Nove no adulto soma 100%: 9 (cabeça) + 18 (2 braços) + 36 (tronco frente/costas) + 36 (2 pernas) + 1 (períneo).',
              'Queimaduras circulares no tórax ou face/pescoço exigem vigilância máxima de via aérea por risco de edema de glote.',
            ],
          },
          {
            titulo: '4. Engasgo (OVENG) e Estado de Choque',
            conteudo:
              'Engasgo grave em adulto/criança consciente: manobra de Heimlich (compressões abdominais para dentro e para cima). Em gestantes e obesos: compressões TORÁCICAS. Em lactentes (< 1 ano): 5 pancadas interescapulares + 5 compressões torácicas (nunca Heimlich abdominal!). Se a vítima ficar inconsciente, deite-a e inicie RCP imediatamente. Quanto ao choque (hipoperfusão tecidual), os principais tipos cobrados em Bombeiro são: hipovolêmico (hemorragia/queimadura), cardiogênico, obstrutivo (pneumotórax hipertensivo/tamponamento) e distributivo (anafilático, séptico e neurogênico).',
            pontosChave: [
              'No engasgo leve (vítima tosse e fala), apenas incentive a tosse — não dê tapas nas costas!',
              'No choque neurogênico há hipotensão com bradicardia (pele quente/seca), diferente do hipovolêmico (taquicardia e pele fria/pegajosa).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'RCP por Faixa Etária (AHA / BLS)',
          colunas: ['Parâmetro', 'Adulto', 'Criança (1 ano – puberdade)', 'Lactente (< 1 ano)'],
          linhas: [
            ['Frequência', '100–120/min', '100–120/min', '100–120/min'],
            ['Profundidade', '5 a 6 cm', '~5 cm (1/3 do tórax)', '~4 cm (1/3 do tórax)'],
            ['Relação (1 socorrista)', '30:2', '30:2', '30:2'],
            ['Relação (2 socorristas)', '30:2', '15:2', '15:2'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'X antes do A (PHTLS)',
            significado: 'eXsanguinação primeiro! Um sangramento arterial mata antes da falta de ar.',
            aplicacao: 'Prioridade máxima em ocorrências com ferimentos graves.',
          },
        ],
        exemploAplicado: {
          titulo: 'Cálculo da Superfície Corporal Queimada (Regra dos Nove)',
          cenario: 'Um trabalhador adulto sofre queimaduras de 2º grau em todo o membro superior direito e em toda a face anterior do tronco. Qual a SCQ estimada?',
          analisePassoAPasso: [
            '1. Membro superior direito completo = 9%.',
            '2. Face anterior (frente) do tronco = 18%.',
            '3. Soma = 9% + 18% = 27% de superfície corporal queimada (grande queimado!).',
          ],
          conclusaoBanca: 'Questão clássica e direta de provas de Bombeiro Militar.',
        },
        pegadinhasComparadas: [
          {
            certo: 'No protocolo PHTLS atualizado (XABCDE), a letra "X" (hemorragia exsanguinante) precede a via aérea ("A").',
            pegadinha: 'Dizer que se deve primeiro ventilar o paciente antes de conter um sangramento arterial jorrante.',
          },
          {
            certo: 'Na RCP de adulto, a relação compressão:ventilação é 30:2 tanto com 1 quanto com 2 socorristas.',
            pegadinha: 'Aplicar 15:2 para adulto com dois socorristas (15:2 vale apenas para criança/lactente com 2 socorristas!).',
          },
          {
            certo: 'Queimadura de 2º grau caracteriza-se pela presença de bolhas (flictenas) e intensa dor; nunca se devem estourar as bolhas.',
            pegadinha: 'Atribuir bolhas ao 1º grau ou recomendar perfurar bolhas e passar pomadas caseiras no APH.',
          },
          {
            certo: 'Em lactentes (< 1 ano) engasgados, realizam-se 5 tapas nas costas + 5 compressões torácicas.',
            pegadinha: 'Recomendar compressões abdominais de Heimlich em bebês menores de 1 ano.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é a frequência correta de compressões torácicas por minuto na RCP de adulto segundo a AHA?',
            opcoes: ['60 a 80/min', '80 a 100/min', '100 a 120/min', '130 a 160/min'],
            corretaIndex: 2,
            explicacao: 'A faixa oficial AHA/BLS é de 100 a 120 compressões por minuto, com profundidade de 5 a 6 cm.',
          },
          {
            pergunta: 'Quais ritmos cardíacos são CHOCÁVEIS pelo Desfibrilador Externo Automático (DEA)?',
            opcoes: ['Assistolia e AESP', 'Fibrilação Ventricular (FV) e Taquicardia Ventricular sem pulso (TVSP)', 'Apenas assistolia', 'Qualquer bradicardia sinusal'],
            corretaIndex: 1,
            explicacao: 'Somente FV e TVSP recebem choque do DEA; assistolia e AESP são tratadas com RCP e drogas no suporte avançado.',
          },
        ],
        armadilhaBanca: 'Trocar 30:2 por 15:2 em adultos ou esquecer que bolha = 2º grau.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'aph-incendio',
      },
      {
        id: 'cbm-salvamento-defesa-civil-12608',
        titulo: 'Salvamento, Proteção e Defesa Civil (Lei nº 12.608/12) & Lei Kiss (13.425/17)',
        subtitulo: 'SINPDEC, 5 Ações de Defesa Civil, Prevenção em Edificações e Salvamento Aquático/Altura',
        artigosOuFundamentos: [
          'Lei Federal nº 12.608/2012: Política Nacional de Proteção e Defesa Civil (PNPDEC) e SINPDEC',
          '5 ações integradas: Prevenção, Mitigação, Preparação, Resposta e Recuperação',
          'Lei Federal nº 13.425/2017 ("Lei Kiss"): diretrizes de prevenção e combate a incêndio em estabelecimentos de reunião de público',
          'Salvamento aquático: graus de afogamento (Szpilman 1 a 6) e princípio da segurança da equipe',
        ],
        resumoDoutrinario:
          'A Constituição Federal (art. 144, § 5º) confere aos Corpos de Bombeiros Militares a execução de atividades de DEFESA CIVIL além das atribuições definidas em lei. Este tópico cobre a espinha dorsal legal (Lei 12.608/12 e Lei Kiss 13.425/17) somada aos princípios operacionais de salvamento aquático e em altura.',
        secoesDoutrina: [
          {
            titulo: '1. Lei nº 12.608/2012 (PNPDEC e SINPDEC)',
            conteudo:
              'Reúne ações de prevenção, mitigação, preparação, resposta e recuperação voltadas à redução de riscos de desastres. A incerteza científica absoluta NÃO pode impedir a adoção de medidas preventivas (princípio da precaução!). Os Municípios têm dever legal de mapear áreas de risco e elaborar Plano de Contingência.',
            pontosChave: [
              'As 5 fases (P-M-P-R-R): Prevenção, Mitigação, Preparação, Resposta e Recuperação.',
              'Prevenção evita a instalação do risco; Mitigação reduz o impacto de um desastre já previsível.',
            ],
          },
          {
            titulo: '2. Lei nº 13.425/2017 ("Lei Kiss")',
            conteudo:
              'Editada após a tragédia da Boate Kiss (Santa Maria/RS, 2013), estabelece diretrizes gerais de prevenção e combate a incêndio e desastres em estabelecimentos, edificações e áreas de reunião de público. Integra a fiscalização dos CBMs e das Prefeituras, vedando alvará definitivo sem vistoria/laudo de segurança contra incêndio.',
            pontosChave: [
              'Estabelecimentos de reunião de público devem manter visíveis a lotação máxima e as saídas de emergência desobstruídas.',
              'A Lei Kiss impõe responsabilidade solidária e dever de fiscalização técnica integrada (CBM + Município).',
            ],
          },
          {
            titulo: '3. Princípios de Salvamento Aquático (Szpilman)',
            conteudo:
              'Ordem de segurança do socorrista: "Alcance, Arremesse, Reme e só depois Vá (nade)". Na classificação de Szpilman para afogamento: Grau 1 (tosse, espuma ausente), Grau 2 (pouca espuma na boca/nariz), Grau 3 (muita espuma, pulso radial palpável), Grau 4 (muita espuma, SEM pulso radial), Grau 5 (parada respiratória isolada), Grau 6 (parada cardiorrespiratória — PCR!).',
            pontosChave: [
              'Vítima consciente em pânico representa risco extremo ao socorrista — aproxime-se sempre oferecendo flutuador primeiro.',
            ],
          },
          {
            titulo: '4. Salvamento em Altura (Conceitos Fundamentais)',
            conteudo:
              'Utiliza cabos (cordas semiestáticas para resgate e dinâmicas para escalada), cadeirinhas, mosquetões com trava, freio oito e sistema de redundância (ponto de ancoragem duplo/equalizado). O nó "oito duplo" é referência para encordamento por manter alta resistência residual da corda.',
            pontosChave: [
              'Regra de ouro em altura: toda operação crítica exige sistema principal + linha de segurança (backup) independente.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'As 5 Fases da Defesa Civil (Lei nº 12.608/2012)',
          colunas: ['Fase', 'Momento', 'Exemplo Prático'],
          linhas: [
            ['Prevenção', 'Antes (evita o desastre)', 'Proibir construções em encostas de risco'],
            ['Mitigação', 'Antes (reduz o impacto)', 'Muro de contenção e drenagem urbana'],
            ['Preparação', 'Antes (treina equipes)', 'Simulados de evacuação e alertas SMS'],
            ['Resposta', 'Durante o evento', 'Resgate, abrigo, alimentação e atendimento médico'],
            ['Recuperação', 'Depois do evento', 'Reconstrução de pontes, casas e assistência social'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'P-M-P-R-R (Defesa Civil)',
            significado: 'Prevenção · Mitigação · Preparação · Resposta · Recuperação',
            aplicacao: 'Decorar a sequência exata exigida pelo art. 3º da Lei 12.608/2012.',
          },
        ],
        exemploAplicado: {
          titulo: 'Princípio da Precaução na Lei nº 12.608/2012',
          cenario: 'Um prefeito adia a evacuação de uma encosta instável alegando que ainda não há laudo científico 100% conclusivo sobre o dia exato do deslizamento.',
          analisePassoAPasso: [
            '1. O art. 2º, § 2º da Lei nº 12.608/2012 consagra expressamente que a incerteza quanto ao risco de desastre NÃO constituirá óbice para adoção das medidas preventivas.',
            '2. A omissão viola a política nacional de proteção e defesa civil e pode gerar responsabilização.',
          ],
          conclusaoBanca: 'Clássica pegadinha de concurso de Bombeiros e Defesa Civil.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A incerteza quanto ao risco de desastre NÃO impede a adoção de medidas preventivas (Lei 12.608/12, art. 2º, § 2º).',
            pegadinha: 'Afirmar que medidas preventivas só podem ser adotadas após laudo pericial definitivo com 100% de certeza.',
          },
          {
            certo: 'A Lei nº 13.425/2017 ("Lei Kiss") aplica-se à prevenção e combate a incêndio em estabelecimentos de reunião de público.',
            pegadinha: 'Restringir a Lei Kiss apenas a boates noturnas acima de 5.000 pessoas.',
          },
          {
            certo: 'No salvamento em altura para resgate e rapel tático utilizam-se cordas semiestáticas com ancoragem redundante.',
            pegadinha: 'Recomendar uso de ancoragem única sem linha de segurança (backup) em operações de salvamento.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é a sequência correta das 5 ações abrangidas pela Política Nacional de Proteção e Defesa Civil (Lei nº 12.608/2012)?',
            opcoes: [
              'Prevenção, Mitigação, Preparação, Resposta e Recuperação',
              'Investigação, Punição, Prisão, Reabilitação e Retenção',
              'Planejamento, Fiscalização, Autuação, Embargo e Demolição',
              'Alerta, Resgate, Perícia, Ressarcimento e Arquivamento',
            ],
            corretaIndex: 0,
            explicacao: 'Art. 3º da Lei nº 12.608/2012: Prevenção, Mitigação, Preparação, Resposta e Recuperação.',
          },
          {
            pergunta: 'Na classificação de afogamento de Szpilman, qual grau corresponde à vítima em Parada Cardiorrespiratória (PCR)?',
            opcoes: ['Grau 2', 'Grau 4', 'Grau 5', 'Grau 6'],
            corretaIndex: 3,
            explicacao: 'Grau 5 é parada respiratória isolada; Grau 6 é parada cardiorrespiratória (PCR).',
          },
        ],
        armadilhaBanca: 'Trocar o princípio da precaução ou confundir Grau 5 (parada respiratória) com Grau 6 (PCR).',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'aph-incendio',
      },
    ],
  },
];
