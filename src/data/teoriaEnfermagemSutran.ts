import type { ModuloDisciplinaTeoria } from './teoriaCompleta';

export const TEORIA_ENFERMAGEM_SUTRAN: ModuloDisciplinaTeoria[] = [
  // ==========================================================
  // MÓDULO 34: SUS, POLÍTICAS DE SAÚDE & ÉTICA EM ENFERMAGEM
  // ==========================================================
  {
    id: 'enfermagem-sus-legislacao',
    nome: 'SUS, Legislação em Saúde & Ética Profissional (COFEN)',
    sigla: 'SUS/ÉTICA',
    concursosAlvo: ['tec-enfermagem-imperatriz'],
    descricao:
      'Constituição Federal (Arts. 196–200), Leis nº 8.080/1990 e nº 8.142/1990, PNAB/ESF, Vigilância em Saúde, Lei do Exercício Profissional (7.498/86) e Código de Ética (COFEN 564/2017).',
    topicos: [
      {
        id: 'enf-sus-8080-8142-cf',
        titulo: 'CF/88 (Arts. 196–200), Lei nº 8.080/90 & Lei nº 8.142/90',
        subtitulo: 'Princípios doutrinários, diretrizes organizativas, controle social e financiamento do SUS',
        artigosOuFundamentos: [
          'CF/88 Art. 196: saúde é direito de todos e dever do Estado',
          'Lei nº 8.080/90 Art. 7º: universalidade, integralidade, equidade, descentralização e comando único',
          'Lei nº 8.142/90: Conferência (4 em 4 anos) e Conselho de Saúde (permanente, deliberativo e paritário)',
          'CF/88 Art. 199: iniciativa privada em caráter complementar (preferência para filantrópicas/sem fins lucrativos)',
        ],
        resumoDoutrinario:
          'O Sistema Único de Saúde (SUS) estrutura-se a partir dos artigos 196 a 200 da Constituição Federal de 1988, regulamentado pela Lei Orgânica da Saúde (Lei nº 8.080/1990) e pela Lei nº 8.142/1990, que disciplina a participação comunitária e as transferências intergovernamentais. Os princípios doutrinários ou finalísticos orientam a concepção de justiça sanitária (Universalidade, Integralidade e Equidade), enquanto as diretrizes organizativas definem a forma de gestão (Descentralização com direção única em cada esfera, Regionalização, Hierarquização, Resolubilidade e Participação Social). Na Lei nº 8.142/90, a Conferência de Saúde avalia a situação e propõe diretrizes a cada quatro anos, enquanto o Conselho de Saúde possui caráter permanente e deliberativo com composição paritária: metade das vagas é dos usuários. A divisão da outra metade em 25% de trabalhadores e 25% de gestores e prestadores vem da Resolução CNS nº 453/2012.',
        secoesDoutrina: [
          {
            titulo: '1. Base Constitucional (Arts. 196 a 200 da CF/88) e Iniciativa Privada',
            conteudo:
              'O artigo 196 consagra a saúde como direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário. As ações e serviços de saúde têm relevância pública (Art. 197), podendo ser executados diretamente ou por terceiros, inclusive pessoa física ou jurídica de direito privado. O Art. 199 dispõe que a assistência à saúde é livre à iniciativa privada, mas no âmbito do SUS sua participação ocorre apenas de forma complementar, mediante contrato de direito público ou convênio, tendo preferência as entidades filantrópicas e as sem fins lucrativos. É expressamente vedada a destinação de recursos públicos para auxílios ou subvenções às instituições privadas com fins lucrativos, bem como a participação direta ou indireta de empresas ou capitais estrangeiros na assistência à saúde no País, salvo nos casos previstos em lei (como exceções introduzidas pela Lei nº 13.097/2015).',
            pontosChave: [
              'Saúde = direito de todos e dever do Estado (CF, Art. 196).',
              'Iniciativa privada no SUS = caráter COMPLEMENTAR (preferência: filantrópicas e sem fins lucrativos).',
              'Atuação direta do SUS: controle de alimentos, vigilância sanitária/epidemiológica, saneamento básico e saúde do trabalhador.',
            ],
          },
          {
            titulo: '2. Lei nº 8.080/90 — Princípios Doutrinários vs Diretrizes Organizativas',
            conteudo:
              'A Lei nº 8.080/1990 (LOS) define que os níveis de saúde expressam a organização social e econômica do País, listando como fatores determinantes e condicionantes: alimentação, moradia, saneamento básico, meio ambiente, trabalho, renda, educação, atividade física, transporte, lazer e o acesso aos bens e serviços essenciais. No artigo 7º, a banca explora insistentemente a diferença entre princípios doutrinários e organizativos. Universalidade significa acesso garantido a todas as pessoas sem discriminação ou contribuição prévia. Integralidade abrange prevenção, promoção, cura e reabilitação, atendendo o indivíduo como um todo em todos os níveis de complexidade. Equidade (princípio doutrinário extraído da igualdade material) significa tratar desigualmente os desiguais, priorizando quem tem maior necessidade ou vulnerabilidade. Já as diretrizes organizativas incluem descentralização político-administrativa com direção única em cada esfera (MS na União, SES nos Estados e SEMUS nos Municípios), regionalização, hierarquização da rede e direito à informação às pessoas assistidas.',
            pontosChave: [
              'Doutrinários (U-I-E): Universalidade, Integralidade e Equidade.',
              'Nota de prova: a palavra "equidade" não aparece literalmente no texto original do Art. 7º da Lei 8.080/90 — o texto usa "igualdade da assistência à saúde, sem preconceitos ou privilégios".',
              'Descentralização com ênfase na municipalização e comando único em cada esfera de governo.',
            ],
          },
          {
            titulo: '3. Competências do SUS (União, Estados e Municípios — SEMUS)',
            conteudo:
              'A distribuição de competências segue a lógica de quem está mais próximo do cidadão executa a ação assistencial direta. À direção municipal do SUS (como a SEMUS em Imperatriz) compete planejar, organizar, controlar e avaliar as ações e serviços de saúde em nível local, gerir e executar os serviços públicos de saúde, executar serviços de vigilância epidemiológica, sanitária, de alimentação e nutrição, de saneamento básico e de saúde do trabalhador, além de formar consórcios administrativos intermunicipais e celebrar contratos com entidades prestadoras. À direção estadual compete coordenar em caráter complementar e apoiar tecnicamente os municípios. À direção nacional (Ministério da Saúde) compete formular políticas, definir normas gerais, coordenar o PNI e os sistemas de vigilância em âmbito nacional, além de participar da formulação da política de saneamento e executar ações de saúde indígena.',
            pontosChave: [
              'Município (SEMUS): executa diretamente a maioria dos serviços e ações de atenção básica e vigilância local.',
              'Estado (SES): coordena redes regionais e atua em caráter suplementar/complementar.',
              'União (MS): normatização nacional, coordenação do PNI, saúde indígena e vigilância de portos/aeroportos/fronteiras.',
            ],
          },
          {
            titulo: '4. Lei nº 8.142/90 — Controle Social, Paridade e Repasses Fundo a Fundo',
            conteudo:
              'A Lei nº 8.142/1990 nasceu após os vetos presidenciais aos artigos de participação popular da Lei 8.080/90 e consagrou duas instâncias colegiadas obrigatórias em cada esfera de governo: a Conferência de Saúde e o Conselho de Saúde. A Conferência reúne-se a cada 4 anos com representação dos vários segmentos sociais para avaliar a situação de saúde e propor diretrizes. O Conselho de Saúde atua em caráter permanente e deliberativo, formulando estratégias e controlando a execução da política de saúde, inclusive nos aspectos econômicos e financeiros, com decisões homologadas pelo chefe do poder legalmente constituído. A representação dos usuários é paritária em relação ao conjunto dos demais segmentos: 50% das vagas são dos usuários. A divisão da outra metade em 25% de trabalhadores e 25% de gestores e prestadores vem da Resolução CNS nº 453/2012. Para receber recursos federais fundo a fundo, o município precisa comprovar seis requisitos: Fundo de Saúde, Conselho de Saúde, Plano de Saúde, Relatórios de Gestão, contrapartida no orçamento e comissão de elaboração do PCCS (Plano de Carreira, Cargos e Salários).',
            pontosChave: [
              'Conferência = 4 em 4 anos (avaliar e propor diretrizes).',
              'Conselho = permanente, deliberativo e paritário: 50% usuários (lei); 25% trabalhadores e 25% gestores e prestadores (Resolução CNS nº 453/2012).',
              'Requisitos para repasse (Art. 4º): Fundo, Conselho, Plano, Relatório de Gestão, Contrapartida e PCCS.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Comparativo Obrigatório: Conferência vs Conselho de Saúde (Lei nº 8.142/90)',
          colunas: ['Característica', 'Conferência de Saúde', 'Conselho de Saúde'],
          linhas: [
            ['Periodicidade', 'A cada 4 anos (ordinariamente)', 'Caráter permanente (reuniões periódicas mensais)'],
            ['Natureza / Função', 'Avaliar a situação e propor diretrizes', 'Formular estratégias e fiscalizar (deliberativo)'],
            ['Convocação', 'Poder Executivo ou extraordinariamente pelo Conselho', 'Regimento interno próprio do colegiado'],
            ['Composição Paritária', '50% usuários / 50% demais segmentos', '50% usuários / 50% demais segmentos (25% + 25% pela Resolução CNS nº 453/2012)'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'U-I-E (Doutrinários)',
            significado: 'Universalidade, Integralidade e Equidade',
            aplicacao: 'Separe os princípios filosóficos/finalísticos das diretrizes organizativas (descentralização, regionalização, hierarquização).',
          },
          {
            sigla: 'FC-PR-CP (Art. 4º Lei 8.142)',
            significado: 'Fundo, Conselho, Plano, Relatório de gestão, Contrapartida, PCCS',
            aplicacao: 'Checklist dos 6 requisitos exigidos para repasse regular e automático fundo a fundo.',
          },
        ],
        exemploAplicado: {
          titulo: 'Análise de Caso FSADU — Composição e Caráter do Conselho Municipal de Saúde',
          cenario:
            'Durante auditoria na SEMUS de Imperatriz, o gestor determinou que o Conselho Municipal de Saúde teria apenas caráter consultivo, com 40% de usuários e 60% de representantes da prefeitura e hospitais conveniados, reunindo-se apenas a cada quatro anos.',
          analisePassoAPasso: [
            '1º Verificar a natureza do Conselho: pela Lei 8.142/90 é permanente e DELIBERATIVO (não meramente consultivo).',
            '2º Conferir a paridade: usuários devem ocupar 50% das vagas (nunca 40%).',
            '3º Checar a periodicidade: reunir-se a cada 4 anos é regra da Conferência de Saúde, não do Conselho.',
          ],
          conclusaoBanca:
            'A medida do gestor é integralmente ilegal por violar o caráter permanente, deliberativo e paritário (50% usuários) previsto na Lei nº 8.142/1990.',
        },
        jurisprudenciaVinculada: [
          'STF RE 855.178 (Tema 793): responsabilidade solidária dos entes federados no dever de prestar assistência à saúde.',
          'Lei nº 14.313/2022 (altera a Lei nº 8.080/90): processo de incorporação de tecnologias e medicamentos no SUS.',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Segundo a Lei nº 8.142/1990, qual é o percentual de vagas destinado aos usuários nos Conselhos de Saúde?',
            opcoes: ['25% das vagas totais', '50% das vagas totais (paritário ao conjunto dos demais segmentos)', '75% das vagas totais'],
            corretaIndex: 1,
            explicacao: 'A Lei nº 8.142/1990 garante a paridade: metade das vagas é dos usuários. A divisão da outra metade (25% trabalhadores, 25% gestores e prestadores) vem da Resolução CNS nº 453/2012.',
          },
          {
            pergunta: 'Na participação da iniciativa privada no SUS (CF/88, Art. 199 §1º), têm preferência as entidades:',
            opcoes: ['Multinacionais de capital aberto', 'Filantrópicas e sem fins lucrativos', 'Sociedades empresárias com fins lucrativos exclusivamente'],
            corretaIndex: 1,
            explicacao: 'A participação privada é complementar e dá preferência expressa às entidades filantrópicas e às sem fins lucrativos.',
          },
        ],
        dicasProva: [
          'Desconfie quando a alternativa atribuir "exclusividade" ao setor público ou vedar totalmente a iniciativa privada na saúde.',
          'Memorize: o texto literal da Lei 8.080/90 diz "igualdade da assistência", enquanto a doutrina sintetiza como "equidade".',
          'Decore a tabela dos 4 anos (Conferência) vs permanente/deliberativo (Conselho) — a banca troca um pelo outro.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'O Conselho de Saúde é permanente e deliberativo, com 50% de representantes dos usuários.',
            pegadinha: 'Afirmar que o Conselho de Saúde é órgão consultivo que se reúne apenas de 4 em 4 anos.',
          },
          {
            certo: 'A participação da iniciativa privada no SUS ocorre em caráter complementar.',
            pegadinha: 'Dizer que a iniciativa privada é proibida ou substitui prioritariamente o Estado no SUS.',
          },
          {
            certo: 'A saúde independe de contribuição prévia à Seguridade Social (acesso universal).',
            pegadinha: 'Confundir Saúde com Previdência Social, exigindo filiação ou carência contributiva.',
          },
        ],
        armadilhaBanca: 'Trocar o caráter deliberativo do Conselho por "consultivo" e misturar a periodicidade quadrienal da Conferência.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-sus',
      },
      {
        id: 'enf-pnab-esf-vigilancia',
        titulo: 'Atenção Primária (PNAB/ESF), Redes de Atenção & Vigilância em Saúde',
        subtitulo: 'Territorialização, composição mínima da eSF, notificação compulsória e sistemas SINAN/SIM/SINASC',
        artigosOuFundamentos: [
          'PNAB (Portaria de Consolidação nº 2/2017): APS como porta de entrada preferencial e coordenadora do cuidado',
          'eSF mínima: médico, enfermeiro, auxiliar/técnico de enfermagem e Agente Comunitário de Saúde (ACS)',
          'População adscrita por equipe: 2.000 a 3.500 pessoas',
          'Sistemas de informação: SINAN (agravos), SIM (mortalidade), SINASC (nascidos vivos) e SI-PNI (vacinas)',
        ],
        resumoDoutrinario:
          'A Política Nacional de Atenção Básica (PNAB) consolida a Atenção Primária à Saúde (APS) como principal porta de entrada e centro de comunicação das Redes de Atenção à Saúde (RAS), guiada pelos atributos de primeiro contato, longitudinalidade, integralidade e coordenação do cuidado. A Estratégia Saúde da Família (ESF) é o modelo prioritário de reorganização, operando com equipe multiprofissional responsável por território delimitado e população adscrita entre 2.000 e 3.500 pessoas (média recomendada). Em paralelo, a Vigilância em Saúde integra as dimensões epidemiológica, sanitária, ambiental e saúde do trabalhador, apoiada nos sistemas nacionais (SINAN, SIM, SINASC, e-SUS APS) e na Lista Nacional de Notificação Compulsória de doenças e agravos.',
        secoesDoutrina: [
          {
            titulo: '1. Atributos e Princípios da Atenção Primária à Saúde (PNAB)',
            conteudo:
              'Segundo Barbara Starfield e a PNAB vigente, a Atenção Primária distingue-se por quatro atributos essenciais: (1) Acesso de primeiro contato — ser o local procurado a cada novo problema de saúde; (2) Longitudinalidade — vínculo contínuo da equipe com a família ao longo da vida; (3) Integralidade — abordagem ampla das necessidades biológicas, psicológicas e sociais; e (4) Coordenação do cuidado — integração entre UBS, UPA, hospitais e especialistas. Somam-se três atributos derivados: orientação familiar, orientação comunitária e competência cultural. Em Imperatriz, as Unidades Básicas de Saúde (UBS) estruturam a porta de entrada territorial, enquanto o Técnico de Enfermagem atua na sala de vacinas, curativos, triagem, pré-consulta, visitas domiciliares programadas e ações coletivas de educação em saúde.',
            pontosChave: [
              '4 atributos essenciais: Primeiro contato, Longitudinalidade, Integralidade e Coordenação.',
              'APS é a porta de entrada PREFERENCIAL (não exclusiva — urgências e CAPS também são portas abertas).',
              'Adscrição recomendada: 2.000 a 3.500 pessoas por Equipe de Saúde da Família (eSF).',
            ],
          },
          {
            titulo: '2. Composição da Equipe de Saúde da Família (eSF) e Territorialização',
            conteudo:
              'A equipe mínima da ESF é composta por: médico (preferencialmente de medicina de família e comunidade), enfermeiro (preferencialmente especialista em saúde da família), auxiliar e/ou técnico de enfermagem e Agentes Comunitários de Saúde (ACS). Podem ser acrescentados profissionais de saúde bucal (cirurgião-dentista, auxiliar/técnico em saúde bucal) e Agentes de Combate às Endemias (ACE). Na territorialização, o espaço geográfico é mapeado por microáreas (cada ACS acompanha até 750 pessoas), identificando barreiras, fatores de risco ambiental, vulnerabilidade social e grupos prioritários (gestantes, crianças menores de 2 anos, hipertensos, diabéticos, acamados e idosos frágeis). A carga horária padrão da eSF é de 40 horas semanais para os integrantes (com flexibilizações previstas na PNAB apenas para equipes de Atenção Primária — eAP).',
            pontosChave: [
              'Mínimo obrigatório eSF: Médico + Enfermeiro + Técnico/Auxiliar de Enfermagem + ACS.',
              'Cada ACS acompanha no máximo 750 pessoas em sua microárea.',
              'Cadastramento e territorialização permitem planejamento ativo baseado em risco e vulnerabilidade.',
            ],
          },
          {
            titulo: '3. Vigilância Epidemiológica, Sanitária, Ambiental e do Trabalhador',
            conteudo:
              'A vigilância epidemiológica fornece recomendações e informações para o controle de doenças e agravos, realizando coleta de dados, investigação de surtos e bloqueio vacinal. A vigilância sanitária (ANVISA/VISA local) elimina, diminui ou previne riscos à saúde relacionados a produtos, alimentos, medicamentos, cosméticos e serviços de saúde (incluindo alvará sanitário e fiscalização de esterilização). A vigilância ambiental monitora água (Vigiagua), ar, solo, desastres e vetores (dengue, chikungunya, zika). A vigilância em saúde do trabalhador atua sobre riscos ocupacionais, acidentes com perfurocortantes (CAT/SINAN) e doenças relacionadas ao trabalho.',
            pontosChave: [
              'Epidemiológica = doenças, agravos, surtos e notificação compulsória.',
              'Sanitária = alimentos, medicamentos, produtos e serviços (poder de polícia sanitário).',
              'Ambiental = água, solo, vetores e riscos físicos/químicos ambientais.',
            ],
          },
          {
            titulo: '4. Sistemas de Informação em Saúde e Notificação Compulsória',
            conteudo:
              'A notificação compulsória pode ter periodicidade IMEDIATA (em até 24 horas à autoridade sanitária — ex.: sarampo, raiva humana, dengue óbito, botulismo, violência sexual/tentativa de suicídio, acidente de trabalho grave, febre amarela) ou SEMANAL (ex.: dengue caso suspeito, tuberculose, hanseníase, sífilis adquirida, HIV/aids). Qualquer profissional de saúde (incluindo o Técnico de Enfermagem) e responsáveis por estabelecimentos públicos ou privados são obrigados a notificar. Os principais sistemas cobrados pela FSADU são: SINAN (Sistema de Informação de Agravos de Notificação), SIM (Sistema de Informações sobre Mortalidade — alimentado pela Declaração de Óbito), SINASC (Nascidos Vivos — alimentado pela Declaração de Nascido Vivo), SI-PNI (imunizações) e e-SUS APS (prontuário e produção da atenção básica).',
            pontosChave: [
              'Notificação imediata = até 24 horas; semanal = em até 7 dias.',
              'Notificação é obrigatória mesmo na SUSPEITA clínica (não espere confirmação laboratorial!).',
              'SIM = Declaração de Óbito (DO); SINASC = Declaração de Nascido Vivo (DNV).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Sistemas Nacionais de Informação em Saúde (Mais importantes)',
          colunas: ['Sigla', 'Nome / Finalidade', 'Documento-Base Principal'],
          linhas: [
            ['SINAN', 'Agravos de Notificação Compulsória', 'Ficha Individual de Notificação / Investigação'],
            ['SIM', 'Mortalidade no Brasil (causas de óbito)', 'Declaração de Óbito (DO)'],
            ['SINASC', 'Nascidos Vivos e condições de parto', 'Declaração de Nascido Vivo (DNV)'],
            ['SI-PNI', 'Cobertura vacinal e lotes de imunobiológicos', 'Cartão/Registro de Vacinação no e-SUS'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'P-L-I-C (APS)',
            significado: 'Primeiro contato, Longitudinalidade, Integralidade, Coordenação',
            aplicacao: 'Os 4 atributos essenciais da Atenção Primária à Saúde na PNAB.',
          },
          {
            sigla: 'I-24h / S-7d',
            significado: 'Imediata = até 24 horas | Semanal = até 7 dias',
            aplicacao: 'Prazos clássicos da Lista Nacional de Notificação Compulsória.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso Prático UBS — Notificação de Suspeita de Sarampo e Dengue Grave',
          cenario:
            'Na sala de triagem de uma UBS de Imperatriz, o técnico de enfermagem acolhe criança com febre alta, exantema maculopapular, tosse, coriza e conjuntivite (suspeita de sarampo).',
          analisePassoAPasso: [
            '1º Identificar que o sarampo é doença de notificação compulsória IMEDIATA (até 24h).',
            '2º Comunicar imediatamente ao enfermeiro/médico e acionar a vigilância epidemiológica mesmo sem exame confirmatório.',
            '3º Instituir precaução respiratória por AEROSSÓIS (máscara N95/PFF2 para equipe e máscara cirúrgica no paciente) e registrar no SINAN.',
          ],
          conclusaoBanca:
            'A notificação imediata em até 24h deve ocorrer diante da simples suspeita clínica, acompanhada do isolamento respiratório adequado para prevenir surto.',
        },
        jurisprudenciaVinculada: [
          'Portaria GM/MS nº 217/2023 e atualizações da Lista Nacional de Notificação Compulsória.',
          'Portaria de Consolidação nº 2/2017 (PNAB) e Política Nacional de Atenção Básica atualizada.',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual sistema de informação em saúde é alimentado pela Declaração de Nascido Vivo (DNV)?',
            opcoes: ['SIM', 'SINASC', 'SINAN'],
            corretaIndex: 1,
            explicacao: 'SINASC registra os nascidos vivos via DNV; SIM registra óbitos via DO; SINAN registra agravos de notificação compulsória.',
          },
          {
            pergunta: 'Segundo a PNAB, quantas pessoas no máximo cada Agente Comunitário de Saúde (ACS) deve acompanhar?',
            opcoes: ['Até 350 pessoas', 'Até 750 pessoas', 'Até 2.000 pessoas'],
            corretaIndex: 1,
            explicacao: 'A microárea de cada ACS comporta até 750 pessoas, enquanto a equipe completa (eSF) acompanha de 2.000 a 3.500 pessoas.',
          },
        ],
        dicasProva: [
          'Nunca diga que é preciso aguardar confirmação laboratorial para notificar doença de notificação compulsória.',
          'Lembre: a Rede de Atenção à Saúde não é uma pirâmide rígida — ela é poliárquica com a APS como centro ordenador.',
          'Grave a diferença entre vigilância epidemiológica (doenças/surtos) e sanitária (produtos/serviços/alimentos).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A notificação compulsória imediata ocorre em até 24 horas a partir da simples suspeita.',
            pegadinha: 'Exigir resultado laboratorial definitivo antes de notificar à vigilância epidemiológica.',
          },
          {
            certo: 'A APS é a porta de entrada preferencial da Rede de Atenção à Saúde.',
            pegadinha: 'Afirmar que a UBS é a porta de entrada exclusiva do SUS, impedindo procura direta a UPA/urgência.',
          },
          {
            certo: 'A eSF acompanha entre 2.000 e 3.500 pessoas; cada ACS até 750 pessoas.',
            pegadinha: 'Inverter os números dizendo que cada ACS acompanha 3.500 pessoas sozinho.',
          },
        ],
        armadilhaBanca: 'Confundir os prazos de notificação ou atribuir à Atenção Primária exclusividade como porta de entrada do SUS.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-sus',
      },
      {
        id: 'enf-etica-cofen-7498',
        titulo: 'Lei nº 7.498/86 (Exercício Profissional) & Código de Ética (COFEN 564/2017)',
        subtitulo: 'Atribuições privativas do enfermeiro vs competências do técnico, sigilo e penalidades éticas',
        artigosOuFundamentos: [
          'Lei nº 7.498/86 Art. 11: competências privativas do Enfermeiro (direção, consulta, prescrição e cuidados de maior complexidade)',
          'Lei nº 7.498/86 Art. 12: atribuições do Técnico de Enfermagem (sob supervisão do Enfermeiro)',
          'Resolução COFEN nº 564/2017: advertência verbal, multa, censura, suspensão (até 90 dias) e cassação',
          'Lei nº 14.434/2022: Piso Nacional da Enfermagem (Enfermeiro, Técnico, Auxiliar e Parteira)',
        ],
        resumoDoutrinario:
          'O exercício profissional da Enfermagem no Brasil é privativo de Enfermeiros, Técnicos de Enfermagem, Auxiliares de Enfermagem e Parteiras inscritos no respectivo Conselho Regional (COREN-MA), nos termos da Lei nº 7.498/1986 e do Decreto nº 94.406/1987. As atividades de nível médio (Técnico e Auxiliar) somente podem ser exercidas sob orientação e supervisão do Enfermeiro. O Código de Ética dos Profissionais de Enfermagem (Resolução COFEN nº 564/2017) organiza direitos, deveres, proibições, infrações e penalidades — que variam de advertência verbal, multa e censura até suspensão (até 90 dias) e cassação do direito ao exercício profissional (aplicada exclusivamente pelo COFEN).',
        secoesDoutrina: [
          {
            titulo: '1. Atribuições Privativas do Enfermeiro (Art. 11 da Lei nº 7.498/86)',
            conteudo:
              'São atos privativos do Enfermeiro: direção do órgão de enfermagem e chefia de serviço/unidade; organização e direção dos serviços técnicos; planejamento, organização, coordenação, execução e avaliação dos serviços da assistência de enfermagem; consultoria, auditoria e emissão de parecer; CONSULTA de enfermagem; PRESCRIÇÃO da assistência de enfermagem; cuidados diretos de enfermagem a pacientes graves com risco de vida; e cuidados de enfermagem de maior complexidade técnica e que exijam conhecimentos de base científica e capacidade de tomar decisões imediatas. O técnico NÃO realiza consulta de enfermagem, NÃO prescreve cuidados de enfermagem e NÃO assume chefia privativa de unidade de enfermagem.',
            pontosChave: [
              'Privativo do Enfermeiro: Consulta, Prescrição de enfermagem, Direção/Chefia, Auditoria e Pacientes graves com risco de vida.',
              'Nota de prova: como integrante da equipe de saúde (não privativo), o Enfermeiro prescreve medicamentos em programas de saúde pública e rotinas aprovadas.',
            ],
          },
          {
            titulo: '2. Competências do Técnico de Enfermagem (Art. 12) e Supervisão Obrigatória',
            conteudo:
              'O Técnico de Enfermagem exerce atividade de nível médio envolvendo orientação e acompanhamento do trabalho de enfermagem em grau auxiliar e participação no planejamento da assistência de enfermagem. Cabe-lhe especialmente: participar da programação da assistência; executar ações assistenciais de enfermagem (exceto as privativas do Enfermeiro); participar da orientação e supervisão do trabalho de enfermagem em grau auxiliar; e participar da equipe de saúde. Em conjunto com o Auxiliar (atividades de natureza repetitiva e higiene/conforto/sinais vitais), ambos dependem obrigatoriamente de orientação e supervisão do Enfermeiro (Art. 15 da Lei 7.498/86), jamais podendo atuar de forma autônoma em instituições públicas ou privadas.',
            pontosChave: [
              'Art. 15: atividades de Técnico e Auxiliar SOMENTE sob orientação e supervisão de Enfermeiro.',
              'O Técnico participa do planejamento e apoia em cuidados de média complexidade; Auxiliar foca em cuidados simples e repetitivos.',
            ],
          },
          {
            titulo: '3. Código de Ética (COFEN 564/2017): Direitos, Deveres e Sigilo',
            conteudo:
              'O Código de Ética protege o paciente e o profissional. Entre os DIREITOS, destaca-se recusar-se a executar atividades que não sejam de sua competência técnica, científica, ética e legal ou que não ofereçam segurança (art. 22). Entre os DEVERES, incluem-se recusar-se a executar prescrição sem assinatura e número de registro do prescritor, exceto em situação de urgência e emergência (art. 46), registrar informações completas e fidedignas no prontuário (Anotação de Enfermagem), prestar assistência livre de danos por imperícia, imprudência ou negligência e manter sigilo sobre fato de que tenha conhecimento em razão da atividade profissional (mesmo após a morte do paciente!), ressalvadas situações de dever legal (ex.: notificação compulsória, ordem judicial) ou consentimento escrito.',
            pontosChave: [
              'Imperícia = falta de técnica/conhecimento; Imprudência = ação precipitada/sem cautela; Negligência = omissão/descuido.',
              'Sigilo permanece mesmo após falecimento do paciente e em redes sociais (é proibido postar fotos de pacientes!).',
              'Recusar prescrição sem assinatura e registro é DEVER (art. 46), exceto em urgência e emergência. Recusar atividade fora da sua competência é DIREITO (art. 22).',
            ],
          },
          {
            titulo: '4. Penalidades Éticas, Competência COREN vs COFEN e Piso (Lei 14.434/22)',
            conteudo:
              'As penalidades previstas no Art. 108 da Resolução COFEN nº 564/2017 são cinco: (1) Advertência verbal (admoestação reservada registrada no prontuário do inscrito); (2) Multa (1 a 10 vezes o valor da anuidade); (3) Censura (repreensão divulgada em publicações oficiais); (4) Suspensão do exercício profissional (até 90 dias); e (5) Cassação do direito ao exercício profissional (perda do registro, por até 30 anos). Pegadinha clássica: o COREN aplica advertência verbal, multa, censura e suspensão; já a CASSAÇÃO é competência exclusiva do COFEN! Quanto à Lei nº 14.434/2022, o Piso Nacional da Enfermagem fixou R$ 4.750 (Enfermeiro), 70% para Técnico (R$ 3.325) e 50% para Auxiliar/Parteira (R$ 2.375).',
            pontosChave: [
              '5 penalidades: Advertência verbal, Multa (1–10 anuidades), Censura, Suspensão (até 90 dias) e Cassação (até 30 anos).',
              'Cassação = exclusiva do COFEN; demais penalidades = COREN.',
              'Piso 14.434/22: 100% Enfermeiro (R$ 4.750) | 70% Técnico (R$ 3.325) | 50% Auxiliar/Parteira (R$ 2.375).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Penalidades Ético-Disciplinares (COFEN nº 564/2017)',
          colunas: ['Penalidade', 'Alcance / Característica', 'Órgão Competente'],
          linhas: [
            ['Advertência verbal', 'Reservada; registrada no prontuário do profissional', 'COREN'],
            ['Multa', 'Pagamento de 1 a 10 vezes o valor da anuidade', 'COREN'],
            ['Censura', 'Repreensão divulgada em publicação oficial', 'COREN'],
            ['Suspensão', 'Proibição do exercício por até 90 dias', 'COREN'],
            ['Cassação', 'Perda do direito ao exercício por até 30 anos', 'Exclusiva do COFEN'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'AM-C-SC (Penalidades)',
            significado: 'Advertência verbal, Multa, Censura, Suspensão (90d), Cassação (30 anos)',
            aplicacao: 'Ordem crescente de gravidade das sanções éticas no COFEN 564/2017.',
          },
          {
            sigla: 'I-I-N (Culpa)',
            significado: 'Imperícia (não sabe), Imprudência (foi além/precipitou), Negligência (omitiu)',
            aplicacao: 'Diferencia rapidamente os três elementos da culpa em questões de responsabilidade ética.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso Ético FSADU — Prescrição Sem Assinatura e Foto em Rede Social',
          cenario:
            'Em plantão hospitalar de rotina (sem risco iminente de morte), o técnico recebeu prescrição verbal ilegível sem carimbo/assinatura e, paralelamente, outro servidor fotografou a ferida de um paciente para postar em grupo público de WhatsApp.',
          analisePassoAPasso: [
            '1º Prescrição sem identificação fora de urgência/emergência: o técnico tem o DEVER de recusar a execução (COFEN 564/2017, art. 46).',
            '2º Publicar imagem de paciente sem autorização expressa viola o sigilo e a dignidade profissional, configurando infração ética grave.',
            '3º Caso resulte em processo disciplinar com pena de cassação, somente o COFEN pode aplicá-la.',
          ],
          conclusaoBanca:
            'A recusa de prescrição não identificada é obrigatória fora de urgência e emergência, e a divulgação de imagem do paciente em aplicativo público constitui infração ética sujeita a processo no COREN.',
        },
        jurisprudenciaVinculada: [
          'STF ADI 7222: constitucionalidade do Piso Nacional da Enfermagem (Lei nº 14.434/2022) vinculado à assistência financeira complementar da União para entes públicos.',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual órgão possui competência para aplicar a penalidade de CASSAÇÃO do exercício profissional de enfermagem?',
            opcoes: ['COREN regional', 'Conselho Federal de Enfermagem (COFEN)', 'Secretaria Municipal de Saúde'],
            corretaIndex: 1,
            explicacao: 'Advertência verbal, multa, censura e suspensão cabem ao COREN; apenas a cassação é exclusiva do COFEN.',
          },
          {
            pergunta: 'Pela Lei nº 7.498/1986, o Técnico de Enfermagem deve executar suas funções:',
            opcoes: ['De forma totalmente independente em clínicas privadas', 'Sempre sob orientação e supervisão do Enfermeiro', 'Apenas com autorização do Conselho Municipal de Saúde'],
            corretaIndex: 1,
            explicacao: 'O Art. 15 da Lei 7.498/86 determina expressamente orientação e supervisão do Enfermeiro.',
          },
        ],
        dicasProva: [
          'Na dúvida sobre culpa: deixou de fazer = negligência; fez precipitado/com risco = imprudência; fez sem saber a técnica = imperícia.',
          'Verbalize "C-O-F-E-N" para cassação: só o Federal cassa!',
          'Cheque se o enunciado diz "exceto em urgência e emergência" ao falar de recusa de prescrição sem assinatura.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A cassação do direito ao exercício profissional é aplicada pelo COFEN (até 30 anos).',
            pegadinha: 'Dizer que o COREN pode aplicar diretamente a pena definitiva de cassação.',
          },
          {
            certo: 'Consulta de enfermagem e prescrição de enfermagem são privativas do Enfermeiro.',
            pegadinha: 'Incluir consulta de enfermagem ou chefia de unidade entre as atribuições do Técnico.',
          },
          {
            certo: 'A suspensão do exercício profissional vai até 90 dias (e não 180 ou 365 dias).',
            pegadinha: 'Trocar o limite máximo da suspensão para 180 dias ou 1 ano.',
          },
        ],
        armadilhaBanca: 'Atribuir ao COREN a pena de cassação ou dar autonomia plena ao Técnico sem supervisão do Enfermeiro.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-sus',
      },
    ],
  },

  // ==========================================================
  // MÓDULO 35: FUNDAMENTOS, BIOSSEGURANÇA, CME & PNI
  // ==========================================================
  {
    id: 'enfermagem-pratica-calculos-pni',
    nome: 'Fundamentos, Biossegurança, NR-32, CME & Imunização (PNI)',
    sigla: 'ENF/PNI',
    concursosAlvo: ['tec-enfermagem-imperatriz'],
    descricao:
      'Sinais vitais e terminologia clínica, curativos e lesões por pressão, biossegurança, NR-32, precauções (contato/gotículas/aerossóis), CME/esterilização e PNI/Rede de Frio.',
    topicos: [
      {
        id: 'enf-sinais-vitais-curativos',
        titulo: 'Sinais Vitais, Terminologia Clínica, Curativos & Escala de Braden',
        subtitulo: 'Parâmetros normais de PA/FC/FR/T/SpO₂, tipos de feridas, coberturas e prevenção de lesão por pressão',
        artigosOuFundamentos: [
          'Sinais vitais adultos: FC 60–100 bpm | FR 12–20 irpm | Temp. axilar 35,5–37,0 °C | SpO₂ ≥ 95%',
          'PA ótima/normal adulto (Diretriz Brasileira): < 120 × 80 mmHg (hipertensão ≥ 140 × 90 mmHg)',
          'Escala de Braden: avalia risco de Lesão por Pressão (quanto MENOR a pontuação, MAIOR o risco — ≤ 12 alto risco)',
          'Mudança de decúbito: a cada 2 horas em pacientes acamados/restritos ao leito',
        ],
        resumoDoutrinario:
          'O controle fidedigno dos sinais vitais (Temperatura, Pulso/Frequência Cardíaca, Frequência Respiratória, Pressão Arterial, Saturação de O₂ e Dor — o 5º sinal vital) permite detectar precocemente deterioração clínica. As bancas cobram terminologia exata (taquipneia, bradicardia, normotensão, febre/hiperpirexia, afebril, dispneia, ortopneia). Nos cuidados com a pele, a prevenção de Lesão por Pressão (LPP) utiliza a Escala de Braden (pontuação 6 a 23: quanto menor o escore, maior o risco!) e mudança de decúbito a cada 2 horas. Já nos curativos, a regra de limpeza é sempre da área menos contaminada para a mais contaminada (ex.: ferida cirúrgica limpa â de dentro para fora; ferida aberta contaminada â de fora para dentro).',
        secoesDoutrina: [
          {
            titulo: '1. Valores de Referência e Terminologia dos Sinais Vitais no Adulto',
            conteudo:
              'Para fins de concurso público de Técnico de Enfermagem, os parâmetros de referência do adulto em repouso são: Temperatura axilar normotérmica (afebril) de 35,5 °C a 37,0 °C; estado subfebril 37,1–37,7 °C; febre ≥ 37,8 °C; hiperpirexia ≥ 40 °C; hipotermia < 35,5 °C. Pulso/FC (normocardia): 60 a 100 bpm (abaixo = bradicardia; acima = taquicardia; pulso fino/filiforme = choque). Frequência respiratória (eupneia): 12 a 20 irpm (abaixo = bradipneia; acima = taquipneia; ausência = apneia; dificuldade = dispneia; necessidade de sentar = ortopneia). Saturação periférica de oxigênio (SpO₂): ≥ 95% (90–94% alerta; < 90% hipoxemia grave).',
            pontosChave: [
              'FC 60–100 bpm (eucardia/normocardia) | FR 12–20 irpm (eupneia).',
              'Ortopneia = dispneia ao deitar (alivia ao sentar/elevar cabeceira).',
              'Dor é reconhecida como o 5º sinal vital e deve ser avaliada por escala visual/numérica (0–10).',
            ],
          },
          {
            titulo: '2. Técnica de Verificação da Pressão Arterial e Posições Clínicas',
            conteudo:
              'A aferição correta da PA exige repouso de 5 minutos, bexiga vazia, não ter fumado/tomado café/praticado exercício nos últimos 30–60 minutos, pernas descruzadas, pés apoiados, braço na altura do coração e manguito proporcional à circunferência braquial (manguito estreito demais superestima a PA!). Na clínica e no centro cirúrgico, cobram-se as posições: Fowler (semi-sentado 45° — indicada em dispneia/alimentação), Trendelenburg (cabeça mais baixa que os pés), Sims (decúbito lateral esquerdo com perna direita fletida — usada para clister/enema/exame retal), Litotomia/Ginecológica (pernas flexionadas em perneiras) e Decúbito Ventral (prona — usada em SDRA grave).',
            pontosChave: [
              'Manguito apertado/estreito = leitura FALSA ALTA; manguito largo demais = leitura FALSA BAIXA.',
              'Fowler = dispneia; Sims = lavagem intestinal/enema; Litotomia = parto/ginecológico.',
            ],
          },
          {
            titulo: '3. Lesão por Pressão (Estágios 1–4) e Escala de Braden',
            conteudo:
              'Lesões por pressão ocorrem sobre proeminências ósseas (sacro, calcâneo, trocânter, ísquio) por pressão/cisalhamento prolongados. Estágio 1: pele íntegra com eritema que NÃO embranquece à digitopressão. Estágio 2: perda parcial da espessura da pele com exposição da derme (bolha íntegra ou aberta, leito rosado/úmido). Estágio 3: perda total da espessura da pele (gordura/tecido subcutâneo visível, sem expor osso/tendão). Estágio 4: perda total com exposição direta de osso, tendão ou músculo. A Escala de Braden soma 6 domínios (percepção sensorial, umidade, atividade, mobilidade, nutrição e fricção/cisalhamento): 15–18 risco leve; 13–14 risco moderado; 10–12 risco alto; ≤ 9 risco muito alto.',
            pontosChave: [
              'Estágio 1 = eritema NÃO branqueável com pele íntegra.',
              'Braden: escore ≤ 12 = ALTO risco (quanto menor o número, pior o risco!).',
              'NUNCA massagear proeminências ósseas hiperemiadas — piora o dano tecidual!',
            ],
          },
          {
            titulo: '4. Curativos: Sentido da Limpeza e Principais Coberturas',
            conteudo:
              'Em curativos assépticos, limpa-se sempre do local MENOS contaminado para o MAIS contaminado utilizando soro fisiológico 0,9% em jato (temperatura morna preserva a mitose celular). Na incisão cirúrgica limpa, inicia-se sobre a linha de sutura para as bordas. Principais coberturas cobradas em prova: Hidrocoloide (feridas secas/baixa exsudação, promove meio úmido e autólise; vedado em ferida infectada), Hidrogel (hidrata tecido seco/necrose seca/esfacelo), Alginato de cálcio (feridas exsudativas e sangrantes — hemostático), Carvão ativado com prata (feridas fétidas e infectadas) e Sulfadiazina de prata 1% (queimaduras de 2º e 3º graus).',
            pontosChave: [
              'Hidrocoloide = meio úmido (não usar em ferida infectada!).',
              'Alginato de cálcio = alto exsudato + efeito hemostático (sangramento).',
              'Carvão ativado com prata = odor fétido + ação antimicrobiana.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Guia Rápido de Coberturas para Curativos',
          colunas: ['Cobertura', 'Indicação Principal', 'Contraindicação / Alerta'],
          linhas: [
            ['Hidrogel', 'Desbridamento autolítico em ferida seca/necrótica', 'Exige cobertura secundária; evitar em excesso de exsudato'],
            ['Hidrocoloide', 'Prevenção e LPP não infectada de leve exsudato', 'NÃO usar em ferida infectada ou com tecido necrótico espesso'],
            ['Alginato de cálcio', 'Feridas muito exsudativas e/ou sangrantes', 'Não usar em feridas secas (resseca o leito)'],
            ['Carvão ativado + prata', 'Feridas infectadas e com odor fétido intenso', 'Não recortar a placa de carvão'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'B-MENOR = RISCO',
            significado: 'Braden baixa = risco alto de Lesão por Pressão (≤ 9 muito alto; 10–12 alto)',
            aplicacao: 'Evita a armadilha de marcar "Braden alta = alto risco".',
          },
          {
            sigla: 'M-E-A (Limpeza)',
            significado: 'MENOS contaminado â MAIS contaminado (e jato de SF 0,9%)',
            aplicacao: 'Regra de ouro em qualquer questão de técnica de curativo.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso Clínico — Paciente Acamado com Eritema Sacral e Exsudato Sanguinolento',
          cenario:
            'Paciente idoso restrito ao leito apresentou pontuação 11 na Escala de Braden e área avermelhada na região sacral que não embranquece ao toque. Em outro paciente, uma úlcera apresenta exsudato moderado/alto e pequeno sangramento.',
          analisePassoAPasso: [
            '1º Braden 11 = ALTO risco de LPP â reforçar mudança de decúbito 2/2h e proteção com filme/hidrocoloide preventivo.',
            '2º Eritema que não embranquece com pele íntegra = Estágio 1 (jamais massagear a região!).',
            '3º Úlcera exsudativa e sangrante = indicação clássica de Alginato de cálcio.',
          ],
          conclusaoBanca:
            'A lesão sacral classifica-se como Estágio 1 com alto risco (Braden 11), e a cobertura indicada para ferida exsudativa/sangrante é o alginato de cálcio.',
        },
        jurisprudenciaVinculada: [
          'NPUAP/EPUAP (Classificação Internacional de Lesões por Pressão).',
          'Diretrizes Brasileiras de Hipertensão Arterial (SBC/SBH).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual pontuação na Escala de Braden indica ALTO risco para desenvolvimento de Lesão por Pressão?',
            opcoes: ['21 a 23 pontos', '10 a 12 pontos', '19 a 20 pontos'],
            corretaIndex: 1,
            explicacao: 'Quanto menor o escore de Braden, maior o risco: 10–12 pontos indica risco alto e ≤ 9 indica risco muito alto.',
          },
          {
            pergunta: 'Em paciente com dispneia intensa, qual é a posição mais indicada no leito?',
            opcoes: ['Trendelenburg', 'Fowler (semi-sentado)', 'Sims'],
            corretaIndex: 1,
            explicacao: 'A posição de Fowler (45°) facilita a expansão pulmonar e melhora a mecânica respiratória.',
          },
        ],
        dicasProva: [
          'Decore "menino pequeno = risco grande" para lembrar que Braden baixa = alto risco.',
          'Proeminência óssea avermelhada? NÃO massagear — apenas aliviar pressão e hidratar pele íntegra ao redor.',
          'Manguito estreito demais sempre resulta em PA falsamente elevada!',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Na Escala de Braden, quanto MENOR a pontuação, MAIOR o risco de Lesão por Pressão.',
            pegadinha: 'Afirmar que Braden 22 significa risco extremo de lesão por pressão.',
          },
          {
            certo: 'A limpeza do curativo parte sempre da área menos contaminada para a mais contaminada.',
            pegadinha: 'Limpar a ferida aberta começando da borda suja em direção ao centro limpo.',
          },
          {
            certo: 'É contraindicado massagear áreas de proeminência óssea hiperemiadas (Estágio 1).',
            pegadinha: 'Recomendar massagem vigorosa com álcool ou óleo sobre região sacral avermelhada.',
          },
        ],
        armadilhaBanca: 'Inverter a lógica da Escala de Braden ou indicar hidrocoloide para ferida infectada.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-clinica',
      },
      {
        id: 'enf-biosseguranca-nr32-cme',
        titulo: 'Biossegurança, NR-32, Precauções-Padrão & CME / Esterilização',
        subtitulo: '5 momentos OMS, contato vs gotículas vs aerossóis, descarte de RSS e esterilização em autoclave',
        artigosOuFundamentos: [
          '5 momentos de higienização das mãos (OMS): antes paciente, antes asséptico, após fluidos, após paciente, após áreas próximas',
          'Precaução por GOTÍCULAS (> 5 µm): máscara cirúrgica | AEROSSÓIS (≤ 5 µm): máscara N95/PFF2 + quarto com pressão negativa',
          'NR-32: proíbe reencape de agulhas, adornos, calçados abertos e consumo de alimentos em postos assistenciais',
          'Esterilização padrão ouro na CME: Autoclave (calor úmido sob pressão — destrói inclusive esporos)',
        ],
        resumoDoutrinario:
          'A Biossegurança visa prevenir acidentes e infecções relacionadas à assistência à saúde (IRAS). A Norma Regulamentadora nº 32 (NR-32) veda o reencape e desconexão manual de agulhas, o uso de adornos (anéis, relógios, pulseiras), calçados abertos e a ingestão de alimentos nos postos de trabalho. As precauções específicas baseiam-se no modo de transmissão: Contato (luva e avental), Gotículas (máscara cirúrgica a até 1 m — meningite meningocócica, coqueluche, influenza, rubéola) e Aerossóis (máscara N95/PFF2 e quarto com pressão negativa — tuberculose bacilífera, sarampo, varicela). Na Central de Material e Esterilização (CME), artigos críticos exigem esterilização (preferencialmente autoclave), semicríticos exigem desinfecção de alto nível ou esterilização e não críticos exigem limpeza/desinfecção de baixo nível.',
        secoesDoutrina: [
          {
            titulo: '1. Os 5 Momentos da Higienização das Mãos (OMS) e NR-32',
            conteudo:
              'A higienização das mãos é a medida isolada mais eficaz contra infecções hospitalares. Os 5 momentos oficiais da OMS são: (1) Antes de tocar o paciente; (2) Antes de realizar procedimento limpo/asséptico; (3) Após risco de exposição a fluidos corporais; (4) Após tocar o paciente; e (5) Após tocar superfícies próximas ao paciente. Água e sabão são obrigatórios quando houver sujidade visível, contato com fluidos ou suspeita de Clostridium difficile (álcool não mata esporos!). Já a NR-32 exige descarte imediato de perfurocortantes em recipiente rígido (Descarpack — trocar com 3/4 da capacidade ou na linha marcada pelo fabricante, conforme o art. 87 da RDC 222/2018), vedando expressamente reencapar agulhas, usar unhas postiças/adornos e guardar alimentos em geladeira de medicamentos/vacinas.',
            pontosChave: [
              'Mãos visivelmente sujas ou esporos (C. difficile) = ÁGUA + SABÃO (álcool gel não substitui!).',
              'Caixa de perfurocortante (Descarpack) = trocar quando chegar a 3/4 da capacidade (RDC 222/2018, art. 87) ou à marca do fabricante.',
              'NR-32: ZERO reencape de agulha, ZERO adornos, ZERO sapato aberto.',
            ],
          },
          {
            titulo: '2. Precauções Baseadas na Transmissão (Contato, Gotículas e Aerossóis)',
            conteudo:
              'Esta é a tabela mais importante em concursos de Enfermagem. Precaução de CONTATO (MRSA, escabiose, pediculose, diarreia por C. difficile, KPC): luva de procedimento e avental ao entrar em contato com o paciente/leito. Precaução para GOTÍCULAS (> 5 micrômetros, atingem até 1–1,5 metro): máscara cirúrgica (no profissional e no paciente durante transporte) — clássicos: meningite meningocócica, coqueluche, difteria, influenza, caxumba e rubéola. Precaução para AEROSSÓIS (≤ 5 micrômetros, ficam suspensos no ar por horas e alcançam longas distâncias): máscara N95/PFF2 para o profissional, máscara cirúrgica para o paciente durante transporte e quarto privativo com porta fechada e pressão negativa — clássicos: tuberculose pulmonar/laríngea, sarampo, varicela (catapora) e herpes-zóster disseminado.',
            pontosChave: [
              'AEROSSÓIS (T-S-V): Tuberculose, Sarampo e Varicela â máscara N95/PFF2 + pressão negativa.',
              'GOTÍCULAS: Meningite, Influenza, Coqueluche, Caxumba, Rubéola â máscara cirúrgica.',
              'No transporte do paciente com tuberculose/sarampo, QUEM usa máscara cirúrgica é o PACIENTE (N95 fica com o profissional).',
            ],
          },
          {
            titulo: '3. Classificação de Spaulding e Processamento na CME',
            conteudo:
              'Os produtos para saúde classificam-se pelo risco de infecção (Classificação de Spaulding): artigos CRÍTICOS (penetram tecidos estéreis ou sistema vascular — bisturi, agulhas, pinças cirúrgicas, implantes) exigem ESTERILIZAÇÃO obrigatória; artigos SEMICRÍTICOS (tocam mucosas íntegras ou pele não íntegra — endoscópios, laringoscópios, circuitos respiratórios) exigem desinfecção de alto nível (ou esterilização); artigos NÃO CRÍTICOS (tocam apenas pele íntegra — estetoscópio, termômetro, esfigmomanômetro, comadre) exigem limpeza e desinfecção de baixo/médio nível. A esterilização em autoclave (calor úmido sob pressão, tipicamente 121 °C ou 134 °C) é o método de escolha por eficácia, custo e segurança. O controle de qualidade exige monitorização física (temperatura/pressão/tempo), química (indicador classe 5/6 e teste Bowie-Dick) e biológica (esporos Geobacillus stearothermophilus — padrão ouro semanal/diário conforme carga).',
            pontosChave: [
              'Críticos = esterilização; Semicríticos = desinfecção alto nível; Não críticos = limpeza/desinfecção baixo nível.',
              'Desinfecção NÃO elimina todos os esporos bacterianos; apenas a ESTERILIZAÇÃO elimina esporos.',
              'Indicador biológico da autoclave usa esporo de Geobacillus stearothermophilus.',
            ],
          },
          {
            titulo: '4. Resíduos de Serviços de Saúde (RDC ANVISA nº 222/2018)',
            conteudo:
              'Os resíduos classificam-se em cinco grupos: Grupo A (biológico/infectante — saco branco leitoso com símbolo de risco biológico); Grupo B (químico — medicamentos vencidos, reveladores, desinfetantes — recipiente resistente identificado); Grupo C (radioativo — símbolo trifólio); Grupo D (comum — reciclável ou não, saco preto/cinza ou cores da coleta seletiva); e Grupo E (perfurocortantes — agulhas, lâminas, ampolas de vidro — caixa rígida amarela Descarpack). A segregação correta ocorre no MOMENTO e no LOCAL de sua geração.',
            pontosChave: [
              'A = Infectante (branco leitoso) | B = Químico | C = Radioativo | D = Comum | E = Perfurocortante (caixa rígida).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Quadro Mestre de Precauções (Isolamento Hospitalar)',
          colunas: ['Tipo de Precaução', 'EPI Obrigatório (Profissional)', 'Doenças Clássicas de Prova'],
          linhas: [
            ['Contato', 'Luvas + Avental (quarto privativo/coorte)', 'KPC, MRSA, escabiose, C. difficile'],
            ['Gotículas (> 5 µm)', 'Máscara cirúrgica (até 1 m)', 'Meningite meningocócica, influenza, coqueluche, rubéola, caxumba'],
            ['Aerossóis (≤ 5 µm)', 'Máscara N95/PFF2 + pressão negativa', 'Tuberculose bacilífera, sarampo, varicela, herpes-zóster disseminado'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'T-S-V = N95',
            significado: 'Tuberculose, Sarampo e Varicela â Aerossóis (máscara N95/PFF2)',
            aplicacao: 'Se a doença é uma das três, a máscara é N95/PFF2; se não, confira se é gotícula.',
          },
          {
            sigla: 'A-B-C-D-E (RSS)',
            significado: 'A=Biológico, B=Químico, C=Radioativo, D=Comum, E=Perfurocortante',
            aplicacao: 'Classificação obrigatória da RDC ANVISA nº 222/2018.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso Hospitalar — Transporte de Paciente com Tuberculose e Descarte',
          cenario:
            'Um paciente com tuberculose pulmonar bacilífera precisa ser conduzido ao raio-X. Em seguida, o técnico precisa descartar uma seringa com agulha usada na enfermaria.',
          analisePassoAPasso: [
            '1º Tuberculose pulmonar exige precaução para AEROSSÓIS: técnico usa máscara N95/PFF2.',
            '2º Durante o transporte fora do quarto, coloca-se máscara CIRÚRGICA no paciente.',
            '3º A agulha NÃO deve ser reencapada (NR-32) e é descartada no Grupo E (caixa rígida, trocada com até 3/4 da capacidade).',
          ],
          conclusaoBanca:
            'Técnico com N95, paciente com máscara cirúrgica no transporte e descarte imediato sem reencape em caixa rígida (Grupo E).',
        },
        jurisprudenciaVinculada: [
          'NR-32 (Segurança e Saúde no Trabalho em Serviços de Saúde — MTE).',
          'RDC ANVISA nº 222/2018 (Boas Práticas de Gerenciamento de Resíduos de Serviços de Saúde) e RDC nº 15/2012 (CME).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual máscara deve ser utilizada pelo profissional de enfermagem ao cuidar de paciente com sarampo?',
            opcoes: ['Apenas luva de procedimento', 'Máscara cirúrgica simples', 'Máscara N95 / PFF2 (precaução para aerossóis)'],
            corretaIndex: 2,
            explicacao: 'Sarampo, tuberculose bacilífera e varicela transmitem-se por aerossóis, exigindo máscara N95/PFF2.',
          },
          {
            pergunta: 'Na classificação de resíduos (RDC 222/2018), agulhas e lâminas de bisturi pertencem ao:',
            opcoes: ['Grupo A (biológico)', 'Grupo D (comum)', 'Grupo E (perfurocortantes)'],
            corretaIndex: 2,
            explicacao: 'Materiais perfurocortantes integram o Grupo E e vão para caixa rígida, trocada com até 3/4 da capacidade.',
          },
        ],
        dicasProva: [
          'Meningite bacteriana = GOTÍCULAS (cirúrgica). Tuberculose = AEROSSÓIS (N95). Nunca troque!',
          'Desinfecção de alto nível não substitui esterilização em artigos críticos (que penetram tecidos estéreis).',
          'Em acidente com perfurocortante: lavar com água e sabão (sem espremer!), notificar e iniciar protocolo PEP.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Tuberculose, sarampo e varicela exigem precaução para aerossóis (máscara N95/PFF2).',
            pegadinha: 'Indicar apenas máscara cirúrgica simples para paciente com tuberculose bacilífera.',
          },
          {
            certo: 'É proibido reencapar agulhas e encher a caixa rígida além de 3/4 da capacidade.',
            pegadinha: 'Orientar o reencape cuidadoso da agulha usada antes de jogá-la no saco branco infectante.',
          },
          {
            certo: 'Apenas a esterilização elimina esporos bacterianos; desinfecção não atinge todos os esporos.',
            pegadinha: 'Dizer que álcool 70% promove esterilização completa de pinças cirúrgicas.',
          },
        ],
        armadilhaBanca: 'Trocar gotículas por aerossóis ou dizer que álcool 70% esteriliza artigos críticos.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-clinica',
      },
      {
        id: 'enf-pni-calendario-rede-frio',
        titulo: 'PNI, Calendário Nacional de Vacinação & Rede de Frio',
        subtitulo: 'Conservação +2 °C a +8 °C, vias de aplicação (ID/SC/IM/VO) e vacinas vivas vs inativadas',
        artigosOuFundamentos: [
          'Sala de vacina local: faixa obrigatória de +2 °C a +8 °C (ideal +5 °C)',
          'BCG = Intradérmica (ID), braço direito, ao nascer (prevenção de formas graves de TB)',
          'Vivas atenuadas: BCG, Rotavírus, Tríplice Viral, Varicela, Febre Amarela (contraindicadas em gestantes/imunossuprimidos em regra)',
          'Regra de ouro: NÃO se perde oportunidade de vacinação; vacinas atrasadas não reiniciam esquema (apenas completam)',
        ],
        resumoDoutrinario:
          'O Programa Nacional de Imunizações (PNI) do SUS exige domínio absoluto de três pilares: (1) Rede de Frio na sala local (+2 °C a +8 °C, com termômetro digital de máxima, mínima e momento registrado diariamente); (2) Vias e locais corretos de aplicação (Intradérmica: BCG; Subcutânea: Tríplice Viral, Febre Amarela, Varicela; Intramuscular: Hepatite B, Pentavalente, VIP, Pneumo 10 e 20, Meningo C e ACWY, DTP, dTpa, VSR, Influenza; Oral: Rotavírus); e (3) Diferença entre vacinas vivas atenuadas (maior imunogenicidade, contraindicadas para gestantes e imunossuprimidos graves) e vacinas inativadas (seguras para gestantes e imunossuprimidos).',
        secoesDoutrina: [
          {
            titulo: '1. Rede de Frio (+2 °C a +8 °C) e Organização da Câmara Fria',
            conteudo:
              'Na instância local (sala de vacinação da UBS), todas as vacinas do calendário ficam armazenadas em câmara refrigerada científica entre +2 °C e +8 °C (ponto ideal +5 °C). A temperatura (momento, máxima e mínima) deve ser verificada e registrada no mínimo duas vezes ao dia (início e fim da jornada). Em refrigeradores domésticos (ainda cobrados em provas antigas), o congelador leva bobinas de gelo, a 1ª prateleira armazena vacinas virais (suportam temperaturas mais baixas), a 2ª prateleira recebe vacinas bacterianas e toxoides (ex.: DTP, dT, TT, Hib, Pentavalente — NUNCA congelar!), e a 3ª prateleira guarda diluentes e soros. Em caso de queda de energia, mantenha a porta fechada e siga o plano de contingência local.',
            pontosChave: [
              'Faixa obrigatória da sala local: +2 °C a +8 °C (ideal +5 °C).',
              'Vacinas com adjuvante de alumínio (Hepatite B, DTP, dT, Pentavalente) JAMAIS podem congelar!',
              'Câmara refrigerada não dispensa monitoramento diário (mínimo 2x ao dia: abertura e fechamento).',
            ],
          },
          {
            titulo: '2. Vias de Administração, Doses e Ângulos de Agulha',
            conteudo:
              'Dominar a via de cada vacina resolve múltiplas questões da FSADU: (a) Intradérmica (ID — 15°, bisel para cima, músculo deltoide direito): BCG ao nascer (dose única, protege contra tuberculose miliar e meníngea). (b) Subcutânea (SC — 45° ou 90° conforme tamanho da agulha): Tríplice Viral (sarampo, caxumba, rubéola), Tetra Viral, Varicela, Febre Amarela e Dengue. (c) Intramuscular (IM — 90°, vasto lateral da coxa em < 2 anos e deltoide em maiores/adultos): Hepatite B, Pentavalente (DTP+Hib+HepB), VIP (pólio inativada), Pneumo 10 e 20, Meningo C e ACWY, DTP, dT/dTpa, VSR, HPV e Influenza. (d) Oral (VO): Rotavírus humano (atenção aos limites rígidos de idade!) é a única vacina oral do calendário da criança. A gotinha contra a pólio (VOP) saiu em novembro de 2024: hoje as doses e os reforços são só com VIP, injetável.',
            pontosChave: [
              'BCG = ID no deltoide DIREITO (não fazer massagem nem colocar álcool antes se já higienizado).',
              'Menores de 2 anos: IM preferencialmente no VASTO LATERAL da coxa (não no glúteo!).',
              'Tríplice viral e Febre amarela = Subcutânea (SC).',
            ],
          },
          {
            titulo: '3. Calendário Infantil e da Gestante (Destaques de Prova)',
            conteudo:
              'Calendário de 2026 (Instrução Normativa do Ministério da Saúde). Ao nascer: BCG + Hepatite B. 2 meses: Penta + VIP + Pneumo 20 + Rotavírus. 3 meses: Meningo C. 4 meses: 2ª dose de Penta, VIP, Pneumo (com a Pneumo 10, durante a transição) e Rotavírus. 5 meses: Meningo C. 6 meses: 3ª dose de Penta e VIP + início de Influenza e Covid-19. 9 meses: Febre Amarela. 12 meses: Tríplice Viral + reforço com Pneumo 20 + reforço com Meningo ACWY. 15 meses: 1º reforço de DTP e de VIP + 2ª dose da Tríplice Viral + Varicela + Hepatite A. 4 anos: 2º reforço de DTP e de VIP + reforço da Febre Amarela + 2ª dose da Varicela. 9 anos: HPV em dose única. 10 anos: Dengue, em 2 doses. Gestantes recebem: dTpa a partir da 20ª semana e VSR a partir da 28ª semana, as duas em TODA gestação, Influenza e Covid-19 em qualquer fase, e Hepatite B e dT se o esquema estiver incompleto. O que mudou: até 2025, a pneumocócica da criança era só a Pneumo 10 e não havia o reforço da VIP aos 4 anos.',
            pontosChave: [
              'Ao nascer: BCG + Hepatite B (de preferência nas primeiras 12 horas de vida).',
              'Gestante: dTpa a partir da 20ª semana e VSR a partir da 28ª, em TODA gestação (mesmo já vacinada antes!).',
              'Tríplice Viral: NÃO aplicar em gestante (vacina viva atenuada)!',
            ],
          },
          {
            titulo: '4. Intervalos, Vacinas Vivas vs Inativadas e Contraindicações Reais',
            conteudo:
              'Vacinas inativadas (Hepatite B, DTP, Penta, VIP, Influenza, HPV, dTpa) podem ser aplicadas simultaneamente ou em qualquer intervalo com outras vacinas. Entre as vivas atenuadas injetáveis, a regra é aplicar no mesmo dia ou esperar 30 dias. A exceção é a mais importante: em menores de 2 anos, Tríplice Viral (ou Tetra Viral) e Febre Amarela NÃO são aplicadas no mesmo dia. Espera-se 30 dias entre elas, salvo emergência epidemiológica. Não são contraindicações reais: febre baixa, resfriado comum, diarreia leve, desnutrição, uso de antibiótico comum ou prematuridade clinicamente estável.',
            pontosChave: [
              'Esquema vacinal atrasado: NUNCA reiniciar do zero — apenas completar doses faltantes.',
              'Febre baixa / resfriado / antibiótico comum NÃO contraindicam vacinação!',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Mapa Rápido das Vacinas Mais importantes (PNI)',
          colunas: ['Vacina', 'Via / Local', 'Tipo', 'Idade / Destaque'],
          linhas: [
            ['BCG', 'ID (deltoide direito)', 'Viva atenuada', 'Ao nascer (dose única)'],
            ['Hepatite B', 'IM (vasto lateral RN)', 'Inativada', 'Ao nascer (+ Penta 2/4/6 meses)'],
            ['Pentavalente', 'IM (vasto lateral)', 'Inativada', '2, 4 e 6 meses (DTP+Hib+HepB)'],
            ['Tríplice Viral', 'SC', 'Viva atenuada', '12 e 15 meses (contraindicada na gestação)'],
            ['dTpa', 'IM (deltoide)', 'Inativada (toxoide)', 'Gestantes a partir da 20ª semana'],
          ],
        },
        mnemonicos: [
          {
            sigla: '2 a 8 (ideal 5)',
            significado: '+2 °C a +8 °C na sala local da Rede de Frio',
            aplicacao: 'Valor mais importante em concursos municipais de saúde.',
          },
          {
            sigla: 'B-D-I (BCG)',
            significado: 'BCG = Braço Direito, Intradérmica (ao nascer)',
            aplicacao: 'Não deixa dúvida sobre via e membro padrão nacional.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso UBS — Gestante com 24 Semanas e Criança com Esquema Atrasado',
          cenario:
            'Chegam à sala de vacina de Imperatriz: (a) gestante de 24 semanas sem dose de dTpa nessa gestação e pedindo tríplice viral; (b) criança de 8 meses com resfriado leve e apenas 1 dose de pentavalente.',
          analisePassoAPasso: [
            '1º Gestante (24 sem): aplicar dTpa (indicada a partir da 20ª semana em toda gestação) e CONTRAINDICAR Tríplice Viral (vacina viva atenuada!).',
            '2º Criança com resfriado leve: NÃO é contraindicação! Prosseguir o esquema sem reiniciar do zero (aplicar 2ª dose da Penta).',
            '3º Conferir termômetro digital da câmara (+2 °C a +8 °C) e registrar lote/validade no SI-PNI.',
          ],
          conclusaoBanca:
            'A gestante recebe dTpa e tem a tríplice viral adiada para o puerpério; a criança apenas completa as doses faltantes sem reiniciar o esquema.',
        },
        jurisprudenciaVinculada: [
          'Manual de Normas e Procedimentos para Vacinação — Ministério da Saúde (PNI).',
          'Manual de Rede de Frio do Programa Nacional de Imunizações (MS).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é a faixa ideal e obrigatória de conservação das vacinas na sala local (UBS)?',
            opcoes: ['-2 °C a +2 °C', '+2 °C a +8 °C', '+8 °C a +15 °C'],
            corretaIndex: 1,
            explicacao: 'Todas as vacinas na sala local devem permanecer rigorosamente entre +2 °C e +8 °C (ponto ideal +5 °C).',
          },
          {
            pergunta: 'Qual vacina é administrada pela via intradérmica (ID) no deltoide direito ao nascer?',
            opcoes: ['Hepatite B', 'BCG', 'Pentavalente'],
            corretaIndex: 1,
            explicacao: 'A BCG é intradérmica (15°, deltoide direito) e protege contra formas graves da tuberculose.',
          },
        ],
        dicasProva: [
          'A maioria das vacinas é IM; decore as exceções: BCG (ID), Tríplice/FA/Varicela/Dengue (SC) e Rotavírus (VO). A VOP, da gotinha, foi trocada pela VIP em 2024.',
          'Jamais congele vacinas com adjuvante de alumínio (HepB, DTP, Pentavalente, dTpa).',
          'Criança atrasada NÃO recomeça esquema — aproveite sempre a visita para colocar em dia.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A sala local conserva vacinas entre +2 °C e +8 °C (com verificação mínima 2x/dia).',
            pegadinha: 'Indicar congelamento (-15 °C) para vacinas pentavalente e hepatite B na UBS.',
          },
          {
            certo: 'Tríplice viral é contraindicada durante a gestação por ser vacina viva atenuada.',
            pegadinha: 'Recomendar aplicação rotineira de tríplice viral ou febre amarela em gestante.',
          },
          {
            certo: 'Esquemas vacinais atrasados são continuados a partir da última dose comprovada.',
            pegadinha: 'Mandar reiniciar todo o esquema vacinal do zero caso atrase 3 meses.',
          },
        ],
        armadilhaBanca: 'Trocar temperatura da sala local ou contraindicar vacina por resfriado leve/uso de antibiótico.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-clinica',
      },
    ],
  },

  // ==========================================================
  // MÓDULO 36: CÁLCULO DE MEDICAÇÃO, URGÊNCIA & SAÚDE COLETIVA
  // ==========================================================
  {
    id: 'enfermagem-medicacao-urgencia',
    nome: 'Cálculo de Medicação, Urgência/Emergência & Saúde Coletiva',
    sigla: 'CALC/URG',
    concursosAlvo: ['tec-enfermagem-imperatriz'],
    descricao:
      'Os 9/13 certos da medicação segura, fórmulas de gotejamento, diluição e insulina, RCP/DEA/XABCDE, tipos de choque, saúde da mulher, criança, idoso, HAS/DM e dengue.',
    topicos: [
      {
        id: 'enf-calculo-medicacao-gotejamento',
        titulo: 'Cálculo de Medicação, Regra de Três, Diluição & Gotejamento',
        subtitulo: 'Fórmulas exatas de gotas/min e microgotas/min, ângulos de injeção e administração segura',
        artigosOuFundamentos: [
          'Macrogotas/min = Volume (mL) ÷ (Tempo em horas × 3)',
          'Microgotas/min = Volume (mL) ÷ Tempo em horas (equivale a macrogotas × 3)',
          'Conversões essenciais: 1 mL = 20 macrogotas = 60 microgotas | 1 g = 1.000 mg | 1 L = 1.000 mL',
          'Ângulos parenterais: ID = 15° | SC = 45° (ou 90° caneta) | EV/IV = 25°–30° | IM = 90°',
        ],
        resumoDoutrinario:
          'Cálculo de medicação se resolve com conversões básicas e duas fórmulas de gotejamento. Em macrogotas por minuto (horas inteiras): G = V ÷ (T × 3). Em microgotas por minuto: M = V ÷ T (ou simplesmente macrogotas × 3). Quando o tempo for dado em MINUTOS: G = (V × 20) ÷ minutos; M = (V × 60) ÷ minutos. Para dosagem de comprimidos, frascos ou insulina, aplica-se regra de três simples preservando sempre a mesma unidade de medida (converta gramas para miligramas antes!). Na segurança do paciente, aplicam-se os 9 (ou 13) Certos: paciente, medicamento, via, hora, dose, registro, orientação, forma farmacêutica e resposta.',
        secoesDoutrina: [
          {
            titulo: '1. Os Certos da Administração Segura e Ângulos das Vias Parenterais',
            conteudo:
              'A administração segura previne eventos adversos graves (protocolo ANVISA/Ministério da Saúde). Os 9 certos clássicos são: (1) Paciente certo (2 identificadores: nome completo + data de nascimento!); (2) Medicamento certo; (3) Via certa; (4) Hora certa; (5) Dose certa; (6) Registro certo; (7) Orientação certa; (8) Forma farmacêutica certa; e (9) Resposta certa. Quanto às vias parenterais: Intradérmica (ID) = 15°, pequeno volume (até 0,5 mL), face interna do antebraço ou deltoide direito (BCG). Subcutânea (SC) = 45° (agulha 13×4,5), volume até 1,5 mL, abdome/coxa/braço (insulina, heparina). Endovenosa (IV) = 25°–30° bisel para cima, absorção imediata. Intramuscular (IM) = 90° (até 4–5 mL no adulto; ventroglútea é considerada a mais segura!).',
            pontosChave: [
              'Identificação segura = no mínimo 2 identificadores (JAMAIS usar número do leito!).',
              'Via ventroglútea (Hochstetter) = local IM mais seguro (longe do nervo ciático e grandes vasos).',
              'Ângulos: ID 15° | IV 25° | SC 45° | IM 90°.',
            ],
          },
          {
            titulo: '2. Fórmulas de Gotejamento (Macrogotas e Microgotas)',
            conteudo:
              'Memorize a equivalência fundamental: 1 mL = 20 macrogotas = 60 microgotas. Para infusão em HORAS: Macrogotas/min = V ÷ (T × 3) e Microgotas/min = V ÷ T. Exemplo clássico: 500 mL de SF 0,9% em 8 horas â Macro = 500 ÷ (8 × 3) = 500 ÷ 24 = 20,83 ≈ 21 gotas/min. Micro = 500 ÷ 8 = 62,5 ≈ 63 microgotas/min. Para infusão em MINUTOS (ex.: 100 mL em 30 min): Macro = (100 × 20) ÷ 30 = 66,67 ≈ 67 gotas/min; Micro = (100 × 60) ÷ 30 = 200 microgotas/min. Dica de arredondamento: fração ≥ 0,5 arredonda para cima; < 0,5 mantém para baixo.',
            pontosChave: [
              'Horas â Macro: V/(T×3) | Micro: V/T.',
              'Minutos â Macro: (V×20)/min | Micro: (V×60)/min.',
              'Sempre 1 microgota/min = 1 mL/h (útil em bomba de infusão contínua!).',
            ],
          },
          {
            titulo: '3. Regra de Três em Comprimidos, Frascos e Penicilina/Insulina',
            conteudo:
              'Antes de montar a regra de três, converta unidades diferentes! Se a prescrição pede 500 mg e o frasco tem 1 g em 4 mL, converta 1 g = 1.000 mg: 1.000 mg está para 4 mL, assim como 500 mg está para X â X = (500 × 4) ÷ 1.000 = 2 mL. Na insulina (quando se usa frasco de 100 UI/mL e seringa comum de mL ou seringa graduada): em seringa de insulina (100 UI), aspira-se direto a dose em UI; se usar seringa graduada de mL para 20 UI de insulina 100 UI/mL: 100 UI — 1 mL; 20 UI — X â X = 0,2 mL. Na transformação de soro (ex.: transformar SG 5% 500 mL em SG 10%), calcula-se primeiro quantos gramas de glicose já existem (5% = 5 g por 100 mL â 25 g) e quantos faltam (50 g - 25 g = 25 g) para completar com ampolas de glicose hipertônica (25% ou 50%).',
            pontosChave: [
              '1 g = 1.000 mg | 1 mg = 1.000 mcg | 5% = 5 g em 100 mL.',
              'Sempre iguale as unidades antes de multiplicar cruzado!',
            ],
          },
          {
            titulo: '4. Armadilhas frequentes em Provas da FSADU',
            conteudo:
              'As bancas frequentemente fornecem "1 Litro" esperando que você esqueça de multiplicar por 1.000 mL; trocam "gotas" por "microgotas" no enunciado (fator de erro 3×!); pedem tempo em minutos (ex.: 40 min) usando a fórmula de horas; ou dão a concentração em "%" (ex.: SF 0,9% = 0,9 g em 100 mL = 4,5 g em 500 mL). Confira o volume final, a unidade do comando ("gotas/min" ou "microgotas/min") e o arredondamento antes de marcar o gabarito.',
            pontosChave: [
              'Sublinhe a pergunta final: GOTAS ou MICROGOTAS?',
              'Transforme litros em mL e gramas em mg no primeiro segundo.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Formulário de Bolso — Cálculo de Medicação',
          colunas: ['Situação', 'Fórmula Direta', 'Exemplo Rápido'],
          linhas: [
            ['Macrogotas em horas', 'V (mL) ÷ (T × 3)', '600 mL / 4h â 600 / 12 = 50 gts/min'],
            ['Microgotas em horas', 'V (mL) ÷ T (h)', '600 mL / 4h â 600 / 4 = 150 mcgts/min'],
            ['Macrogotas em minutos', '(V × 20) ÷ T (min)', '150 mL / 30 min â 3000 / 30 = 100 gts/min'],
            ['Microgotas em minutos', '(V × 60) ÷ T (min)', '150 mL / 30 min â 9000 / 30 = 300 mcgts/min'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'V / 3T',
            significado: 'Gotas/min = Volume ÷ (3 × Tempo em horas)',
            aplicacao: 'Vale para gotas por minuto com o tempo em horas; para microgotas, use V ÷ T.',
          },
          {
            sigla: 'MICRO = 3× MACRO',
            significado: '1 macrogota = 3 microgotas (e mL/h = microgotas/min)',
            aplicacao: 'Conferência rápida para nunca errar a unidade pedida.',
          },
        ],
        exemploAplicado: {
          titulo: 'Questão Clássica — Gotejamento em Macrogotas e Dose de Antibiótico',
          cenario:
            'Prescrição médica: 1.000 mL de SF 0,9% para correr em 8 horas (macrogotas/min) e Ceftriaxona 500 mg EV (disponível frasco de 1 g diluído em 10 mL).',
          analisePassoAPasso: [
            '1º Gotejamento: 1.000 ÷ (8 × 3) = 1.000 ÷ 24 = 41,67 â arredonda para 42 macrogotas/min.',
            '2º Conversão: 1 g = 1.000 mg. Montar regra de três: 1.000 mg está para 10 mL, assim como 500 mg está para X.',
            '3º Resolver: X = (500 × 10) ÷ 1.000 = 5 mL.',
          ],
          conclusaoBanca:
            'Velocidade de 42 macrogotas/min e volume exato de 5 mL do antibiótico reconstituído.',
        },
        jurisprudenciaVinculada: [
          'Protocolo de Segurança na Prescrição, Uso e Administração de Medicamentos (Ministério da Saúde / ANVISA).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Quantas macrogotas por minuto são necessárias para infundir 500 mL de soro em 5 horas?',
            opcoes: ['33 macrogotas/min', '100 macrogotas/min', '16 macrogotas/min'],
            corretaIndex: 0,
            explicacao: 'G = 500 ÷ (5 × 3) = 500 ÷ 15 = 33,33 ≈ 33 macrogotas/min (100 seriam microgotas/min!).',
          },
          {
            pergunta: 'Qual é o ângulo clássico de aplicação da injeção intramuscular (IM)?',
            opcoes: ['15°', '45°', '90°'],
            corretaIndex: 2,
            explicacao: 'IM = 90° | SC = 45° | IV = 25°–30° | ID = 15°.',
          },
        ],
        dicasProva: [
          'Nunca esqueça de multiplicar o tempo por 3 em macrogotas!',
          'Quando o paciente é identificado, use SEMPRE nome completo e data de nascimento — jamais o número do leito.',
          'Em soro glicosado 5%, há 5 gramas de glicose em cada 100 mL.',
        ],
        pegadinhasComparadas: [
          {
            certo: '500 mL em 5h em macrogotas = 33 gts/min (microgotas = 100 mcgts/min).',
            pegadinha: 'Colocar o valor de microgotas (100) na alternativa que pergunta macrogotas.',
          },
          {
            certo: 'Converter 1 g em 1.000 mg antes de aplicar a regra de três.',
            pegadinha: 'Calcular 1 ÷ 500 misturando gramas com miligramas na mesma equação.',
          },
          {
            certo: 'Identificação segura usa pelo menos dois dados (nome completo + data de nascimento).',
            pegadinha: 'Identificar o paciente apenas pelo número do leito ou diagnóstico clínico.',
          },
        ],
        armadilhaBanca: 'Trocar gotas por microgotas ou esquecer a conversão de gramas para miligramas.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-clinica',
      },
      {
        id: 'enf-urgencia-emergencia-choque',
        titulo: 'Urgência, Emergência, APH (XABCDE), RCP/DEA & Tipos de Choque',
        subtitulo: 'Protocolos AHA/PHTLS atualizados, engasgo, convulsão, queimaduras e classificação de Manchester',
        artigosOuFundamentos: [
          'RCP adulto: 100–120 compressões/min, profundidade 5–6 cm, relação 30:2 (retorno total do tórax)',
          'RCP pediátrica: 30:2 (1 socorrista) e 15:2 (2 socorristas)',
          'Ritmos chocáveis (DEA): Fibrilação Ventricular (FV) e Taquicardia Ventricular sem pulso (TVsp)',
          'Protocolo de Manchester: Vermelho (0 min), Laranja (10 min), Amarelo (60 min), Verde (120 min), Azul (240 min)',
        ],
        resumoDoutrinario:
          'No atendimento de emergência e pré-hospitalar (SAMU/UPA/Hospitais), a sequência XABCDE prioriza o controle de hemorragias exsanguinantes externas (X) antes da abertura de vias aéreas com proteção cervical (A), ventilação (B), circulação (C), avaliação neurológica/Glasgow (D) e exposição com prevenção de hipotermia (E). Na Parada Cardiorrespiratória (PCR), a checagem de pulso carotídeo dura no máximo 10 segundos; confirmada a PCR, iniciam-se compressões de alta qualidade (100–120/min, 5–6 cm no adulto, relação 30:2) e aplicação imediata do DEA (choque apenas em FV e TV sem pulso). No acolhimento hospitalar, o Protocolo de Manchester classifica o risco por gravidade clínica, nunca por ordem de chegada.',
        secoesDoutrina: [
          {
            titulo: '1. Suporte Básico de Vida (RCP) e Desfibrilador Externo Automático (DEA)',
            conteudo:
              'Diante de vítima inconsciente: garantir segurança da cena, avaliar responsividade, acionar ajuda/SAMU 192 e solicitar DEA, checar respiração e pulso simultaneamente por no mínimo 5 e no máximo 10 segundos. Na ausência de pulso: iniciar RCP imediatamente (C-A-B). No adulto: 100 a 120 compressões/min, profundidade de 5 a 6 cm, retorno total do tórax, mínimas interrupções e relação 30:2 (1 ou 2 socorristas sem via aérea avançada). Na criança/lactente: 30:2 com 1 socorrista e 15:2 com 2 socorristas (profundidade 1/3 do diâmetro anteroposterior). Ritmos chocáveis pelo DEA: Fibrilação Ventricular (FV) e Taquicardia Ventricular sem pulso (TVsp). Assistolia e AESP NÃO são chocáveis — mantém-se RCP e epinefrina!',
            pontosChave: [
              'Checagem de pulso = máximo 10 segundos.',
              'Adulto = 30:2 (sempre) | Pediátrico = 30:2 (1 socorrista) ou 15:2 (2 socorristas).',
              'Chocáveis = FV e TVsp | NÃO chocáveis = Assistolia e AESP.',
            ],
          },
          {
            titulo: '2. XABCDE, Engasgo (OVACE), Convulsão e Queimaduras',
            conteudo:
              'No trauma, X = controle de hemorragia grave externa (compressão direta/torniquete). Em engasgo grave (OVACE) em adulto consciente: ciclos de 5 golpes nas costas e 5 compressões abdominais (diretriz AHA 2025; antes, só a manobra de Heimlich); em gestantes/obesos: compressões torácicas; em lactentes (< 1 ano): 5 tapas interescapulares alternados com 5 compressões torácicas com a base de uma das mãos (AHA 2025; antes, com dois dedos). Na convulsão: proteger a cabeça, afastar objetos, lateralizar após o término (posição de recuperação), marcar a duração e JAMAIS introduzir dedos/objetos na boca nem conter os movimentos à força! Nas queimaduras: resfriar com água corrente em temperatura ambiente (nunca gelo, pasta de dente ou manteiga!).',
            pontosChave: [
              'Lactente engasgado = 5 tapas nas costas + 5 compressões torácicas (NUNCA Heimlich abdominal!).',
              'Convulsão = NÃO colocar objeto na boca e NÃO conter à força.',
              'Queimadura = água corrente fresca; não estourar bolhas (2º grau).',
            ],
          },
          {
            titulo: '3. Tipos de Choque e Reconhecimento Precoce',
            conteudo:
              'Choque é a falência da perfusão tecidual com hipóxia celular. Tipos principais: Hipovolêmico (perda de sangue/fluidos — taquicardia, hipotensão, pele fria e pálida), Cardiogênico (falha da bomba cardíaca, ex.: IAM), Distributivo — inclui Séptico (infecção grave), Anafilático (reação alérgica grave â adrenalina IM!) e Neurogênico (lesão medular â bradicardia + hipotensão com pele quente!) — e Obstrutivo (tamponamento cardíaco, pneumotórax hipertensivo, TEP).',
            pontosChave: [
              'Choque anafilático = tratamento imediato com ADRENALINA (epinefrina) IM no vasto lateral.',
              'Choque neurogênico = hipotensão + BRADICARDIA + pele quente (exceção clássica!).',
            ],
          },
          {
            titulo: '4. Classificação de Risco — Protocolo de Manchester',
            conteudo:
              'O acolhimento com classificação de risco prioriza pelo risco clínico (equidade no SUS!): Vermelho = Emergência (0 minutos — risco imediato de morte); Laranja = Muito Urgente (até 10 minutos); Amarelo = Urgente (até 60 minutos); Verde = Pouco Urgente (até 120 minutos); Azul = Não Urgente (até 240 minutos).',
            pontosChave: [
              'V-L-A-V-A: 0 / 10 / 60 / 120 / 240 minutos.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Protocolo de Manchester — Cores e Tempos Máximos',
          colunas: ['Cor', 'Classificação', 'Tempo Máximo Alvo', 'Exemplo Típico'],
          linhas: [
            ['Vermelho', 'Emergência', '0 min (imediato)', 'PCR, hemorragia exsanguinante, coma'],
            ['Laranja', 'Muito Urgente', '10 min', 'Dor torácica aguda típica, dispneia grave'],
            ['Amarelo', 'Urgente', '60 min', 'Febre alta persistente, dor moderada'],
            ['Verde', 'Pouco Urgente', '120 min', 'Quadro viral leve, dor crônica leve'],
            ['Azul', 'Não Urgente', '240 min', 'Renovação de receita, queixa crônica estável'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'FV / TVsp = CHOQUE',
            significado: 'Apenas Fibrilação Ventricular e Taquicardia Ventricular sem pulso são chocáveis',
            aplicacao: 'Assistolia e AESP nunca recebem choque no DEA.',
          },
          {
            sigla: '0 - 10 - 60 - 120 - 240',
            significado: 'Vermelho, Laranja, Amarelo, Verde, Azul (minutos)',
            aplicacao: 'Sequência exata do Protocolo de Manchester.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso UPA — Lactente Engasgado e Paciente em PCR em Assistolia',
          cenario:
            'Dois cenários simultâneos: (a) bebê de 6 meses engasgado sem emitir som; (b) adulto monitorado em assistolia (linha reta).',
          analisePassoAPasso: [
            '1º Bebê engasgado (< 1 ano): aplicar 5 tapas nas costas seguidos de 5 compressões torácicas (proibido compressão abdominal).',
            '2º Assistolia: ritmo NÃO chocável — checar cabos, manter RCP de alta qualidade (30:2) e epinefrina conforme prescrição.',
          ],
          conclusaoBanca:
            'Em lactentes não se executa manobra abdominal de Heimlich; e a assistolia não é ritmo chocável.',
        },
        jurisprudenciaVinculada: [
          'Diretrizes de RCP e ACE da American Heart Association (AHA) e PHTLS (10ª ed.).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'No Protocolo de Manchester, qual é o tempo máximo de atendimento para a cor LARANJA (Muito Urgente)?',
            opcoes: ['0 minutos', '10 minutos', '60 minutos'],
            corretaIndex: 1,
            explicacao: 'Vermelho = 0 min; Laranja = 10 min; Amarelo = 60 min; Verde = 120 min; Azul = 240 min.',
          },
          {
            pergunta: 'Em caso de PCR em paciente adulto (sem via aérea avançada), qual é a relação compressão/ventilação?',
            opcoes: ['15:2', '30:2', '50:2'],
            corretaIndex: 1,
            explicacao: 'No adulto é sempre 30:2 (100–120/min, 5–6 cm de profundidade).',
          },
        ],
        dicasProva: [
          'Grave: Assistolia = NÃO choca! AESP = NÃO choca!',
          'Protocolo de Manchester concretiza o princípio doutrinário da EQUIDADE no SUS.',
          'Em queimadura química/térmica: água corrente em temperatura ambiente (nunca gelo nem pasta de dente).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Apenas FV e TV sem pulso são ritmos chocáveis pelo DEA.',
            pegadinha: 'Indicar choque imediato em paciente em assistolia ou atividade elétrica sem pulso.',
          },
          {
            certo: 'Em lactentes engasgados realizam-se 5 tapas interescapulares e 5 compressões torácicas.',
            pegadinha: 'Executar manobra abdominal de Heimlich em bebê de 5 meses.',
          },
          {
            certo: 'Durante crise convulsiva deve-se proteger a cabeça e aguardar, sem introduzir objetos na boca.',
            pegadinha: 'Segurar a língua do paciente ou puxar o maxilar com colher durante a convulsão.',
          },
        ],
        armadilhaBanca: 'Indicar choque em assistolia ou Heimlich abdominal em lactentes.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-clinica',
      },
      {
        id: 'enf-saude-mulher-crianca-idoso',
        titulo: 'Saúde da Mulher, Criança, Idoso, HAS/DM & Vigilância de Dengue',
        subtitulo: 'Pré-natal de baixo risco, aleitamento exclusivo, teste do pezinho, doenças crônicas e sinais de alarme',
        artigosOuFundamentos: [
          'Pré-natal (Rede Alyne, 2024): início até a 12ª semana e mínimo de 7 consultas (antes, eram 6: 1 + 2 + 3)',
          'Aleitamento materno exclusivo (AME): até os 6 meses (sem água, chá ou outro leite!)',
          'Teste do pezinho: ideal entre o 3º e o 5º dia de vida',
          'Dengue: sinais de alarme (dor abdominal intensa, vômitos persistentes, sangramento de mucosas, letargia, aumento progressivo do hematócrito)',
        ],
        resumoDoutrinario:
          'Na Atenção Básica municipal (ESF/SEMUS Imperatriz), o Técnico de Enfermagem atua diretamente nas linhas de cuidado prioritárias. Na Saúde da Mulher, destaca-se o mínimo de 7 consultas no pré-natal (eram 6 até a Rede Alyne, de 2024), rastreamento do câncer do colo do útero (25 a 64 anos, após o início da vida sexual: teste de DNA-HPV, em implantação no SUS desde agosto de 2025, com repetição a cada 5 anos quando negativo; onde ainda não chegou, segue o Papanicolau, com dois exames anuais normais e depois a cada 3 anos) e suplementação de ácido fólico/sulfato ferroso. Na Saúde da Criança, o aleitamento materno exclusivo (AME) vai até os 6 meses de vida (complementado até 2 anos ou mais) e o teste do pezinho deve ser colhido entre o 3º e o 5º dia. Nas condições crônicas e epidemiológicas do Maranhão, dominam-se os sinais de hipoglicemia/hiperglicemia, controle da HAS, tratamento da tuberculose/hanseníase e os grupos A–D da Dengue.',
        secoesDoutrina: [
          {
            titulo: '1. Saúde da Mulher: Pré-Natal e Rastreamento do Câncer',
            conteudo:
              'Segundo o Ministério da Saúde, o pré-natal exige no mínimo 7 consultas, intercaladas entre médico e enfermeiro, com captação precoce até a 12ª semana (Rede Alyne, Portaria GM/MS nº 5.350/2024). Prova anterior usa o mínimo de 6 consultas (1 no 1º trimestre, 2 no 2º e 3 no 3º). O acompanhamento inclui testes rápidos (HIV, sífilis, hepatites B e C). O rastreamento do câncer do colo do útero alcança mulheres de 25 a 64 anos que já tiveram atividade sexual. Desde agosto de 2025, o SUS vem trocando o Papanicolau pelo teste molecular de DNA-HPV como primeiro exame, que, se negativo, só se repete em até 5 anos. Onde o teste novo ainda não foi implantado, vale a regra clássica do citopatológico: após 2 exames anuais consecutivos normais, um a cada 3 anos. A mamografia de rastreamento também mudou: desde setembro de 2025 é bienal dos 50 aos 74 anos (antes, até 69), e mulheres de 40 a 49 anos têm acesso ao exame mesmo sem sintomas.',
            pontosChave: [
              'Pré-natal mínimo = 7 consultas desde a Rede Alyne (2024). Prova anterior usa 6 (1 + 2 + 3).',
              'Colo do útero = 25–64 anos: DNA-HPV a cada 5 anos se negativo; Papanicolau (anual 2x â depois 3/3 anos) onde o teste novo não chegou.',
              'Mamografia de rastreamento = 50–74 anos a cada 2 anos (até setembro de 2025, 50–69). Prova antiga usa 69.',
            ],
          },
          {
            titulo: '2. Saúde da Criança: Aleitamento Materno e Triagem Neonatal',
            conteudo:
              'O Aleitamento Materno Exclusivo (AME) deve ocorrer do nascimento até os 6 meses de vida — sem água, chá, suco ou qualquer outro líquido (exceto gotas/xaropes de vitaminas ou medicamentos). Após os 6 meses, inicia-se alimentação complementar mantendo o leite materno até os 2 anos ou mais. Na triagem neonatal: Teste do Pezinho (ideal entre o 3º e o 5º dia de vida — detecta fenilcetonúria, hipotireoidismo congênito, doença falciforme, fibrose cística, hiperplasia adrenal congênita e deficiência de biotinidase, ampliado pela Lei 14.154/21), Teste da Orelhinha, Teste do Olhinho e Teste do Coraçãozinho (oximetria entre 24h e 48h de vida).',
            pontosChave: [
              'AME = 0 a 6 meses (NÃO dar água nem chá!).',
              'Teste do pezinho = ideal 3º ao 5º dia de vida.',
              'Teste do coraçãozinho = oximetria entre 24h e 48h.',
            ],
          },
          {
            titulo: '3. Hipertensão (HAS), Diabetes (DM) e Tuberculose/Hanseníase',
            conteudo:
              'Em HAS e DM, o Técnico realiza aferição padronizada, glicemia capilar, orientação de rodízio de aplicação de insulina (prevenindo lipodistrofia) e identificação imediata de hipoglicemia (< 70 mg/dL: sudorese fria, tremores, confusão — ofertar carboidrato simples se consciente!). Na tuberculose (Mycobacterium tuberculosis — esquema básico 6 meses: RHZE por 2m + RH por 4m, via TDO), sintomas clássicos são tosse há ≥ 3 semanas, febre vespertina, sudorese noturna e emagrecimento. Na hanseníase (Mycobacterium leprae), avalia-se mancha esbranquiçada/avermelhada com alteração de sensibilidade térmica/dolorosa/tátil (poliquimioterapia: Paucibacilar vs Multibacilar).',
            pontosChave: [
              'Hipoglicemia (< 70 mg/dL) = tremores, suor frio, confusão (risco agudo maior que hiperglicemia leve!).',
              'TB = tosse ≥ 3 semanas + TDO (tratamento diretamente observado — 6 meses).',
              'Rodízio de insulina evita lipodistrofia (nódulos no subcutâneo).',
            ],
          },
          {
            titulo: '4. Dengue e Arboviroses (Hidratação e Sinais de Alarme)',
            conteudo:
              'Na dengue (Aedes aegypti), o tratamento base é hidratação vigorosa e antitérmico seguro (paracetamol/dipirona). SÃO CONTRAINDICADOS o ácido acetilsalicílico (AAS) e anti-inflamatórios não esteroides (AINEs como ibuprofeno/nimesulida) pelo risco aumentado de sangramento! Os principais sinais de alarme (Grupo C — surgem geralmente na defervescência da febre!) incluem: dor abdominal intensa e contínua, vômitos persistentes, acúmulo de líquidos, hipotensão postural, letargia/irritabilidade, hepatomegalia dolorosa (> 2 cm), sangramento de mucosas e aumento progressivo do hematócrito.',
            pontosChave: [
              'Dengue: PROIBIDO AAS e AINEs (ibuprofeno/diclofenaco/nimesulida)!',
              'Sinais de alarme surgem quando a febre cede (3º–5º dia) â exigem hidratação venosa imediata!',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Linhas de Cuidado na Atenção Básica (Números de Ouro)',
          colunas: ['Programa / Linha', 'Parâmetro Oficial MS', 'Alerta de Prova'],
          linhas: [
            ['Pré-natal baixo risco', 'Mínimo de 7 consultas (era 6 até 2024)', 'Captação precoce até a 12ª semana'],
            ['Aleitamento exclusivo', 'Até 6 meses', 'Proibido oferecer água ou chá nesse período'],
            ['Teste do pezinho', '3º ao 5º dia de vida', 'Colher preferencialmente após 48h de amamentação'],
            ['Dengue (medicamento)', 'Dipirona / Paracetamol + Hidratação', 'NUNCA usar AAS ou ibuprofeno (AINEs)'],
          ],
        },
        mnemonicos: [
          {
            sigla: '12 e 7',
            significado: 'Pré-natal: começar até a 12ª semana e ter no mínimo 7 consultas',
            aplicacao: 'Regra da Rede Alyne (2024). Em prova anterior, a conta era 1 + 2 + 3 = 6 consultas.',
          },
          {
            sigla: 'SEM AAS/AINE',
            significado: 'Na suspeita de dengue, vedado AAS e anti-inflamatórios não esteroides',
            aplicacao: 'Pegadinha clássica em prescrições de arboviroses.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso ESF — Lactente em AME e Paciente com Suspeita de Dengue',
          cenario:
            'Mãe pergunta se pode dar chá de erva-doce para cólica do bebê de 2 meses em AME. Na mesma manhã, jovem com dengue suspeita relata ter tomado ibuprofeno e apresenta dor abdominal intensa e vômitos persistentes no 4º dia.',
          analisePassoAPasso: [
            '1º Bebê de 2 meses em AME: NÃO dar chá nem água até completar 6 meses.',
            '2º Jovem com dengue: SUSPENDER ibuprofeno (AINE proibido pelo risco hemorrágico).',
            '3º Dor abdominal intensa + vômitos persistentes = SINAIS DE ALARME (Grupo C) â encaminhamento imediato para hidratação venosa e avaliação médica.',
          ],
          conclusaoBanca:
            'AME exclui água/chá até os 6 meses; e a suspeita de dengue com sinais de alarme exige hidratação imediata e suspensão absoluta de AINEs/AAS.',
        },
        jurisprudenciaVinculada: [
          'Cadernos de Atenção Básica do Ministério da Saúde (Pré-natal, Saúde da Criança, HAS/DM e Manejo Clínico da Dengue 6ª ed.).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o período ideal recomendado pelo Ministério da Saúde para coleta do Teste do Pezinho?',
            opcoes: ['Nas primeiras 2 horas de vida', 'Entre o 3º e o 5º dia de vida', 'Aos 30 dias de vida'],
            corretaIndex: 1,
            explicacao: 'A coleta ideal ocorre entre o 3º e o 5º dia de vida do recém-nascido.',
          },
          {
            pergunta: 'Na suspeita de dengue, qual medicamento é expressamente CONTRAINDICADO pelo risco de sangramento?',
            opcoes: ['Dipirona', 'Paracetamol', 'Ácido Acetilsalicílico (AAS)'],
            corretaIndex: 2,
            explicacao: 'AAS e AINEs (ibuprofeno, nimesulida, diclofenaco) aumentam o risco de sangramento e são proibidos na dengue.',
          },
        ],
        dicasProva: [
          'Não confunda a faixa do rastreamento do colo do útero (25–64) com a da mamografia (50–74 desde setembro de 2025; 50–69 nas provas anteriores).',
          'Sinais de alarme da dengue pioram na fase crítica, justamente quando a febre começa a baixar!',
          'Na hipoglicemia com paciente inconsciente, NÃO dê nada por via oral (risco de broncoaspiração).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'O aleitamento materno exclusivo vai até os 6 meses sem água, chá ou sucos.',
            pegadinha: 'Recomendar oferta diária de água fervida nos dias quentes ao bebê de 3 meses em AME.',
          },
          {
            certo: 'Na dengue são contraindicados AAS e anti-inflamatórios não esteroides (AINEs).',
            pegadinha: 'Prescrever ibuprofeno ou AAS para aliviar a febre e dor articular na dengue.',
          },
          {
            certo: 'O pré-natal tem mínimo de 7 consultas desde a Rede Alyne, de 2024 (antes, 6).',
            pegadinha: 'Afirmar que 3 consultas totais bastam segundo as diretrizes do Ministério da Saúde.',
          },
        ],
        armadilhaBanca: 'Liberar água/chá no AME ou permitir uso de AAS/AINEs na dengue.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'enfermagem-clinica',
      },
    ],
  },

  // ==========================================================
  // MÓDULO 37: DETRAN / SUTRAN — ENGENHARIA, MBFT & FISCALIZAÇÃO
  // ==========================================================
  {
    id: 'sutran-detran-engenharia-fiscalizacao',
    nome: 'DETRAN/SUTRAN: Competências, Sinalização, MBFT & Crimes',
    sigla: 'DETRAN/SUTRAN',
    concursosAlvo: ['detran-sutran', 'transito-imperatriz', 'transito-nacional'],
    descricao:
      'Divisão Art. 22 (DETRAN) vs Art. 24 (SUTRAN/Município), sinalização (Res. 973/22), MBFT (Res. 985/22), AIT, Res. 996/23, direção defensiva e crimes de trânsito (Arts. 291–312-B).',
    topicos: [
      {
        id: 'sutran-competencias-art22-art24',
        titulo: 'Sistema Nacional de Trânsito: Art. 22 (DETRAN) vs Art. 24 (SUTRAN/Município)',
        subtitulo: 'Competências privativas, fiscalização concorrente e mudanças da Lei nº 14.599/2023',
        artigosOuFundamentos: [
          'CTB Art. 5º–24: órgãos normativos (CONTRAN, CETRAN, CONTRANDIFE) vs executivos (SENATRAN, DETRAN, SUTRAN/SMTT)',
          'Art. 22 (DETRAN): registro, emplacamento, licenciamento, vistoria, formação de condutores e CNH',
          'Art. 24 (Município/SUTRAN): engenharia, sinalização, educação e fiscalização das infrações do CTB, salvo as reservadas ao Estado (art. 22, § 2º)',
          'Lei nº 14.599/2023: tornou concorrente a fiscalização, com listas privativas do Estado (art. 22, § 2º) e do Município (art. 24, § 4º)',
        ],
        resumoDoutrinario:
          'O Sistema Nacional de Trânsito (SNT) divide-se em órgãos normativos/consultivos (CONTRAN no nível federal; CETRAN nos estados; CONTRANDIFE no DF), órgãos executivos de trânsito (SENATRAN, DETRAN nos estados e SUTRAN/SETRAN/SMTT nos municípios integrados), órgãos executivos rodoviários (DNIT, DERs), órgãos de fiscalização (PRF, PM mediante convênio) e órgãos julgadores de recursos (JARI). Para gabaritar provas de DETRAN e SUTRAN, memorize a regra de ouro atualizada pela Lei nº 14.599/2023: questões de REGISTRO, LICENCIAMENTO, HABILITAÇÃO (CNH) e FORMAÇÃO pertencem ao DETRAN (Art. 22); questões de SINALIZAÇÃO URBANA e ENGENHARIA VIÁRIA pertencem ao Município/SUTRAN (Art. 24). Na fiscalização, ESTACIONAMENTO, PARADA e VELOCIDADE são só do Município, e a maior parte das outras infrações é concorrente!',
        secoesDoutrina: [
          {
            titulo: '1. Arquitetura do SNT: Normativos, Executivos, Rodoviários e Julgadores',
            conteudo:
              'O CONTRAN é o órgão máximo NORMATIVO e consultivo da União (edita resoluções como 918/22, 973/22, 985/22 e 996/23). A SENATRAN (antigo DENATRAN) é o órgão máximo EXECUTIVO de trânsito da União (mantém RENAVAM, RENACH e RENAINF). Nos Estados e DF atuam o CETRAN/CONTRANDIFE (normativos estaduais e 2ª instância de recursos municipais/estaduais) e o DETRAN (executivo estadual). Nas rodovias federais atuam o DNIT (engenharia/obras/radares rodoviários) e a PRF (patrulhamento ostensivo e fiscalização). As JARIs (Juntas Administrativas de Recursos de Infrações) funcionam junto a cada órgão autuador para julgar recursos em 1ª instância.',
            pontosChave: [
              'CONTRAN = normativo federal (NÃO executa, NÃO multa!).',
              'SENATRAN = executivo federal (administra RENACH/RENAVAM).',
              'JARI = órgão colegiado julgador de recursos (1ª instância).',
            ],
          },
          {
            titulo: '2. Competências do DETRAN (Art. 22 CTB)',
            conteudo:
              'Ao órgão executivo estadual de trânsito (DETRAN) compete especialmente: realizar, fiscalizar e controlar o processo de formação, aperfeiçoamento, reciclagem e suspensão de condutores; expedir e cassar a Licença de Aprendizagem, PPD e CNH (por delegação da SENATRAN); vistoriar, inspecionar condições de segurança veicular, registrar, emplacar e licenciar veículos, expedindo CRLV; credenciar clínicas médicas/psicológicas, CFCs e empresas de vistoria/estampagem; e aplicar penalidade de suspensão e cassação da CNH em regra.',
            pontosChave: [
              'CNH + Veículo (registro/emplacamento/licenciamento/vistoria) = DETRAN (Art. 22).',
              'DETRAN credencia CFCs, clínicas e vistorias.',
            ],
          },
          {
            titulo: '3. Competências do Município / SUTRAN (Art. 24 CTB)',
            conteudo:
              'Ao órgão executivo de trânsito municipal (SUTRAN/SETRAN/SMTT), desde que integrado ao SNT, compete: planejar, projetar, regulamentar e operar o trânsito de veículos, pedestres e animais; implantar, manter e operar o sistema de sinalização e dispositivos de controle viário; fiscalizar e autuar as infrações do CTB, salvo as reservadas ao Estado no art. 22, § 2º; conceder autorização para conduzir veículos de propulsão humana/tração animal; implantar áreas de estacionamento rotativo (Zona Azul); e promover educação para o trânsito no município.',
            pontosChave: [
              'Estacionamento + Parada + Velocidade + Engenharia/Sinalização urbana = Município/SUTRAN (Art. 24).',
              'Sem integração ao SNT, o Município NÃO pode aplicar penalidades de trânsito.',
            ],
          },
          {
            titulo: '4. Reforma da Lei nº 14.599/2023 (Competências Concorrentes)',
            conteudo:
              'A Lei nº 14.599/2023 redesenhou os Arts. 22 e 24 do CTB para acabar com lacunas de fiscalização! Hoje, órgãos estaduais (DETRAN) e municipais integrados (SUTRAN) possuem competência CONCORRENTE em diversas infrações de trânsito (inclusive embriaguez ao volante Art. 165/165-A, licenciamento vencido, falta de CNH, equipamento obrigatório e descarga livre), sem necessidade de convênio exclusivo para autuar condutas que afetam diretamente a segurança viária urbana.',
            pontosChave: [
              'Lei 14.599/23: ampliou fiscalização concorrente — agente municipal/SUTRAN e estadual/DETRAN atuam em infrações críticas.',
              'Competência privativa do DETRAN continua quanto a expedir/cassar CNH e registrar/licenciar veículos.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Art. 22 (DETRAN) vs Art. 24 (SUTRAN/Município)',
          colunas: ['Atribuição', 'DETRAN (Art. 22)', 'SUTRAN / Município (Art. 24)'],
          linhas: [
            ['CNH / Formação / CFC', 'Competência principal (por delegação)', 'Não expede nem cassa CNH'],
            ['Registro / Licenciamento / Vistoria', 'Competência principal', 'Não registra nem licencia veículos'],
            ['Sinalização / Engenharia Urbana', 'Apenas apoio/educação', 'Competência principal nas vias urbanas'],
            ['Parada / Estacionamento / Velocidade', 'Não autua (art. 24, § 4º)', 'Competência privativa nas vias urbanas'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'DETRAN = DOC/CNH',
            significado: 'Registro, Licenciamento, Vistoria, Emplacamento e CNH (Art. 22)',
            aplicacao: 'Separa rapidamente as atribuições cartoriais/habilitação do Estado.',
          },
          {
            sigla: 'SUTRAN = C-E-P-S',
            significado: 'Circulação, Estacionamento, Parada e Sinalização urbana (Art. 24)',
            aplicacao: 'Núcleo clássico da fiscalização municipal integrada ao SNT.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso Prático FSADU — Emissão de CNH vs Pintura de Faixa de Pedestre',
          cenario:
            'Um município integrado ao SNT (com SUTRAN ativa) pretende suspender diretamente a CNH de um motorista e credenciar uma clínica para exame psicotécnico, além de pintar faixas de pedestres em avenida municipal.',
          analisePassoAPasso: [
            '1º Pintar faixas de pedestre / sinalização urbana: LÍCITO (Art. 24 CTB — competência municipal).',
            '2º Credenciar clínicas, expedir e cassar CNH e suspender por pontos: DETRAN (Art. 22 CTB). O Município só suspende quando a própria infração prevê a suspensão, como a do art. 165 (Art. 24, XXII).',
            '3º Autuar o condutor por avanço de sinal vermelho ou falta de CNH: LÍCITO pela competência concorrente (Lei 14.599/23).',
          ],
          conclusaoBanca:
            'A SUTRAN executa engenharia/sinalização e autua infrações nas vias urbanas, mas não credencia clínicas nem expede/cassa CNH.',
        },
        jurisprudenciaVinculada: [
          'STF Tema 472 (RE 658.570): constitucionalidade da fiscalização de trânsito e aplicação de multas pelas Guardas Municipais.',
          'Lei nº 14.599/2023 (redistribuição de competências do Art. 22 e Art. 24 do CTB).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual órgão é o máximo NORMATIVO e consultivo do Sistema Nacional de Trânsito?',
            opcoes: ['SENATRAN', 'CONTRAN', 'DETRAN'],
            corretaIndex: 1,
            explicacao: 'CONTRAN é normativo; SENATRAN é executivo máximo da União; DETRAN é executivo estadual.',
          },
          {
            pergunta: 'Nos termos do Art. 22 do CTB, registrar, emplacar e licenciar veículos compete ao:',
            opcoes: ['DETRAN', 'JARI', 'SUTRAN municipal'],
            corretaIndex: 0,
            explicacao: 'Registro, emplacamento, licenciamento, vistoria e CNH integram o núcleo do Art. 22 (DETRAN).',
          },
        ],
        dicasProva: [
          'Atenção à pegadinha histórica: o antigo DENATRAN agora chama-se SENATRAN!',
          'JARI julga recurso em 1ª instância; CETRAN julga em 2ª instância (esferas estadual e municipal).',
          'Município só multa se estiver formalmente integrado ao SNT.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'CONTRAN é órgão normativo/consultivo e NÃO aplica multas diretamente.',
            pegadinha: 'Atribuir ao CONTRAN poder de realizar blitze e emitir CRLV.',
          },
          {
            certo: 'O órgão municipal integrado pode fiscalizar vias urbanas conforme Art. 24 e Lei 14.599/23.',
            pegadinha: 'Dizer que o agente municipal só pode autuar se houver policial rodoviário federal junto.',
          },
          {
            certo: 'Expedição de CNH e registro/licenciamento de veículos pertencem ao DETRAN (Art. 22).',
            pegadinha: 'Transferir à SUTRAN municipal a atribuição de emplacar veículos e emitir CNH.',
          },
        ],
        armadilhaBanca: 'Trocar funções normativas (CONTRAN) por executivas (SENATRAN/DETRAN) ou ignorar a Lei 14.599/23.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'ctb-especifica',
      },
      {
        id: 'sutran-sinalizacao-mbft-985',
        titulo: 'MBFT (Res. 985/22), AIT & Sinalização Viária (Res. 973/22)',
        subtitulo: 'Requisitos do Auto de Infração, ordem de prevalência do Art. 89 e sinalização vertical/horizontal',
        artigosOuFundamentos: [
          'CTB Art. 89 (hierarquia): ordens do agente > semáforo > demais sinais (placas/marcas) > normas gerais',
          'Resolução CONTRAN nº 985/2022: Manual Brasileiro de Fiscalização de Trânsito (MBFT)',
          'CTB Art. 280: requisitos obrigatórios do AIT (tipificação, local/data/hora, placa/marca, órgão/agente)',
          'Resolução CONTRAN nº 918/2022: notificação da autuação em até 30 dias (sob pena de arquivamento)',
        ],
        resumoDoutrinario:
          'Na rotina do agente de trânsito (DETRAN ou SUTRAN), a validade jurídica da autuação depende do estrito cumprimento do Art. 280 do CTB, do Manual Brasileiro de Fiscalização de Trânsito (MBFT — Resolução CONTRAN nº 985/2022) e do rito administrativo da Resolução nº 918/2022. Paralelamente, a Resolução nº 973/2022 consolida a engenharia de sinalização viária (Vertical: Regulamentação vermelha/circular, Advertência amarela/losangular, Indicação; Horizontal: amarela = sentidos opostos / branca = mesmo sentido; Semafórica; Obras laranja). O Art. 89 do CTB fixa a ordem absoluta de prevalência: ordens do agente > indicações do semáforo > demais sinais > normas gerais.',
        secoesDoutrina: [
          {
            titulo: '1. Ordem de Prevalência da Sinalização (Art. 89 do CTB)',
            conteudo:
              'As ordens do agente de trânsito prevalecem sobre as normas de circulação e outros sinais (inclusive sobre o semáforo vermelho!). Em segundo lugar vêm as indicações do semáforo, que prevalecem sobre os demais sinais (placas verticais e faixas no chão). Em terceiro lugar, as indicações dos sinais prevalecem sobre as demais normas gerais de circulação e conduta (por exemplo, uma placa R-19 definindo 40 km/h prevalece sobre o limite geral de 60 km/h de via arterial). Por fim, aplicam-se as normas gerais do CTB na ausência de sinalização específica.',
            pontosChave: [
              '1º Ordens do Agente | 2º Semáforo | 3º Demais sinais (placas/marcas) | 4º Normas gerais.',
              'Dica: se o agente mandar avançar o sinal vermelho, o condutor DEVE obedecer ao agente!',
            ],
          },
          {
            titulo: '2. Sinalização Vertical e Horizontal (Resolução CONTRAN nº 973/2022)',
            conteudo:
              'Placas de REGULAMENTAÇÃO: formato circular, fundo branco e borda vermelha (exceções clássicas: R-1 PARE octogonal e R-2 Dê a Preferência triangular invertida) — o desrespeito constitui infração! Placas de ADVERTÊNCIA: formato quadrado rotacionado (losango), fundo amarelo e símbolos pretos — têm caráter preventivo/alerta (exceções: Cruz de Santo André e placa de sentido único/duplo). Sinalização HORIZONTAL: cor AMARELA regula fluxos de sentidos opostos (e proibição de estacionar/parar); cor BRANCA separa fluxos de mesmo sentido, faixas de pedestres e legendas; cor VERMELHA identifica ciclovias; cor AZUL indica vagas especiais (deficiência/gestante).',
            pontosChave: [
              'Regulamentação = obrigatória (desrespeitar gera multa); exceções R-1 octogonal e R-2 triangular.',
              'Horizontal AMARELA = sentidos opostos; BRANCA = mesmo sentido.',
              'Linha contínua = proibido ultrapassar; seccionada = permitido ultrapassar.',
            ],
          },
          {
            titulo: '3. Requisitos do AIT (Art. 280) e MBFT (Resolução nº 985/2022)',
            conteudo:
              'O Auto de Infração de Trânsito (AIT) deve conter obrigatoriamente: tipificação da infração, local, data e hora do cometimento, caracteres da placa de identificação, marca e espécie, prontuário do condutor (sempre que possível), identificação do órgão/entidade e assinatura/matrícula do agente (dispensada quando eletrônico) e assinatura do infrator (sempre que possível, valendo como notificação do cometimento!). A assinatura do infrator NÃO significa confissão de culpa. Pelo MBFT (Res. 985/22), o agente pode autuar com ou sem abordagem conforme a ficha de enquadramento, mas deve registrar observações claras da situação fática.',
            pontosChave: [
              'Assinatura do infrator no AIT = apenas ciência (NÃO é confissão!).',
              'Notificação de autuação (NA) deve ser expedida em até 30 dias da infração (senão o AIT é arquivado).',
              'Mínimo de 30 dias para defesa prévia (Art. 281-A CTB / Res. 918/22).',
            ],
          },
          {
            titulo: '4. Limites de Velocidade Sem Sinalização (Art. 61 CTB)',
            conteudo:
              'Onde não existir sinalização regulamentadora, aplicam-se os limites gerais: Vias Urbanas — Trânsito rápido: 80 km/h | Arterial: 60 km/h | Coletora: 40 km/h | Local: 30 km/h. Vias Rurais — Rodovias de pista dupla: 110 km/h (automóveis, camionetas, caminhonetes e motos) e 90 km/h (demais veículos); Rodovias de pista simples: 100 km/h (leves/motos) e 90 km/h (demais); Estradas (não pavimentadas): 60 km/h para todos! Velocidade mínima: não poderá ser inferior à METADE da máxima estabelecida (Art. 62).',
            pontosChave: [
              'Urbanas: 80 / 60 / 40 / 30 (T-A-C-L).',
              'Rodovia dupla: 110/90 | simples: 100/90 | Estrada de terra: 60 km/h.',
              'Velocidade mínima = 50% da máxima.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Velocidades Máximas Sem Sinalização (Art. 61 do CTB)',
          colunas: ['Tipo de Via', 'Leves / Motocicletas', 'Ônibus / Caminhões / Demais'],
          linhas: [
            ['Urbana — Trânsito Rápido', '80 km/h', '80 km/h'],
            ['Urbana — Arterial', '60 km/h', '60 km/h'],
            ['Urbana — Coletora', '40 km/h', '40 km/h'],
            ['Urbana — Local', '30 km/h', '30 km/h'],
            ['Rural — Rodovia Pista Dupla', '110 km/h', '90 km/h'],
            ['Rural — Rodovia Pista Simples', '100 km/h', '90 km/h'],
            ['Rural — Estrada (não pavimentada)', '60 km/h', '60 km/h'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'A - S - D - N (Art. 89)',
            significado: 'Agente > Semáforo > Demais sinais > Normas gerais',
            aplicacao: 'Hierarquia exata da sinalização viária.',
          },
          {
            sigla: 'T-A-C-L (80-60-40-30)',
            significado: 'Trânsito rápido 80, Arterial 60, Coletora 40, Local 30',
            aplicacao: 'Velocidades urbanas máximas sem placa.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso Prático — Semáforo Vermelho vs Gesto do Agente e Prazos da NA',
          cenario:
            'Durante congestionamento em avenida arterial de Imperatriz, o agente da SUTRAN faz gesto ordenando avançar mesmo com o semáforo vermelho. Em outro fato, o motorista se recusa a assinar o AIT e recebe a notificação de autuação após 45 dias.',
          analisePassoAPasso: [
            '1º Avançar sob ordem do agente: NÃO há infração — ordens do agente prevalecem sobre o semáforo (Art. 89).',
            '2º Recusa em assinar o AIT: não invalida o auto (o agente apenas anota a recusa).',
            '3º Notificação expedida em 45 dias (> 30 dias): decadência! O auto deve ser arquivado (Art. 281 CTB).',
          ],
          conclusaoBanca:
            'A ordem do agente sobrepõe-se ao semáforo, e a não expedição da notificação em até 30 dias torna o AIT insubsistente.',
        },
        jurisprudenciaVinculada: [
          'Súmula 312 STJ: obrigatoriedade de dupla notificação (autuação e imposição da penalidade).',
          'Resoluções CONTRAN nº 918/2022, nº 973/2022 e nº 985/2022 (MBFT).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o prazo máximo para expedição da Notificação de Autuação ao proprietário após a infração?',
            opcoes: ['15 dias', '30 dias', '60 dias'],
            corretaIndex: 1,
            explicacao: 'Pelo Art. 281 do CTB, não sendo expedida a notificação em até 30 dias, o AIT será arquivado.',
          },
          {
            pergunta: 'Qual é a velocidade máxima em via COLETORA urbana sem sinalização regulamentadora?',
            opcoes: ['30 km/h', '40 km/h', '60 km/h'],
            corretaIndex: 1,
            explicacao: 'T-A-C-L: Trânsito rápido 80, Arterial 60, Coletora 40, Local 30 km/h.',
          },
        ],
        dicasProva: [
          'Diferencie "expedir" (postagem em até 30 dias) de "receber" na casa do condutor.',
          'Placas R-1 (PARE) e R-2 (Dê a Preferência) são as únicas de regulamentação que NÃO são circulares!',
          'Via com linha contínua amarela simples ou dupla = proibido ultrapassar nos dois sentidos.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A assinatura do condutor no AIT serve apenas como ciência, sem implicar confissão.',
            pegadinha: 'Dizer que a recusa de assinatura invalida o auto ou que assinar equivale a confessar culpa.',
          },
          {
            certo: 'Em rodovia de pista simples sem sinalização, a máxima para ônibus/caminhão é 90 km/h.',
            pegadinha: 'Aplicar 100 km/h ou 110 km/h para caminhões em rodovia não sinalizada.',
          },
          {
            certo: 'A ordem do agente de trânsito prevalece sobre o semáforo vermelho.',
            pegadinha: 'Afirmar que o semáforo sempre prevalece sobre os sinais manuais do agente.',
          },
        ],
        armadilhaBanca: 'Trocar "expedição em 30 dias" por "recebimento" ou inverter a hierarquia do Art. 89.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'contran-mbft',
      },
      {
        id: 'sutran-direcao-crimes-transito',
        titulo: 'Direção Defensiva, Primeiros Socorros, Res. 996/23 & Crimes de Trânsito',
        subtitulo: 'Art. 306 embriaguez, homicídio/lesão culposa, racha, mobilidade elétrica e atendimento inicial no sinistro',
        artigosOuFundamentos: [
          'CTB Art. 306 (embriaguez ao volante): crime de perigo abstrato (0,3 mg/L no etilômetro ou sinais notórios)',
          'CTB Art. 301: proibido prender em flagrante/exigir fiança se o condutor prestar pronto e integral socorro',
          'Resolução CONTRAN nº 996/2023: diferença entre bicicleta elétrica, autopropelido e ciclomotor',
          'Direção defensiva: 5 elementos (conhecimento, atenção, previsão, decisão, habilidade)',
        ],
        resumoDoutrinario:
          'Os crimes de trânsito (Arts. 291–312-B do CTB) distinguem-se entre culposos (homicídio culposo Art. 302 e lesão culposa Art. 303) e dolosos/de perigo (embriaguez Art. 306, racha Art. 308, omissão de socorro Art. 304, fuga Art. 305 e inovação artificiosa Art. 312). No plano preventivo, a direção defensiva reduz sinistros com os cinco pilares (Conhecimento, Atenção, Previsão, Decisão e Habilidade) e a regra dos 2 segundos de distância de seguimento. A Resolução CONTRAN nº 996/2023 regulamenta bicicletas elétricas (até 1.000 W e 32 km/h, pedal assistido, sem CNH) e ciclomotores (exigem registro, emplacamento e ACC/CNH A).',
        secoesDoutrina: [
          {
            titulo: '1. Principais Crimes de Trânsito (Arts. 301 a 312-B CTB)',
            conteudo:
              'Art. 301: ao condutor envolvido em sinistro com vítima que prestar pronto e integral socorro NÃO se imporá prisão em flagrante nem se exigirá fiança! Art. 302 (homicídio culposo) e Art. 303 (lesão corporal culposa): atenção à qualificadora por embriaguez (pena reclusão 5–8 anos no Art. 302 §3º — veda substituição por restritiva de direitos!). Art. 306 (embriaguez ao volante): crime de perigo abstrato (basta dirigir com capacidade alterada: ≥ 6 dg/L sangue, ≥ 0,3 mg/L ar alveolar, vídeo, testemunhas ou termo de constatação!). Art. 304 (omissão de socorro): só se aplica quando o condutor NÃO causou o crime de lesão/homicídio culposo (senão incide causa de aumento nos Arts. 302/303!). Art. 305 (fuga do local para escapar à responsabilidade — constitucional pelo STF, Tema 907). Art. 308 (racha/disputa não autorizada).',
            pontosChave: [
              'Art. 165-A (recusa ao etilômetro) = infração administrativa gravíssima ×10 (STF Tema 1079 — constitucional!).',
              'Art. 306 (crime) = ≥ 0,30 mg/L (valor medido ≥ 0,34 mg/L com margem) OU sinais notórios.',
              'Art. 301 = prestou pronto e integral socorro â SEM flagrante e SEM fiança.',
            ],
          },
          {
            titulo: '2. Direção Defensiva e Condições Adversas',
            conteudo:
              'Os cinco elementos da direção defensiva são: Conhecimento, Atenção, Previsão, Decisão e Habilidade. As condições adversas clássicas são Luz, Tempo (chuva/neblina — aquaplanagem!), Via, Trânsito, Veículo e Condutor. Em aquaplanagem (perda de contato do pneu com o asfalto por lâmina d’água): NÃO frear bruscamente nem girar o volante — tirar o pé do acelerador e manter a direção reta! Regra dos 2 segundos: distância segura de seguimento em pista seca (dobrar para 4 segundos sob chuva/noite).',
            pontosChave: [
              'Aquaplanagem = tirar pé do acelerador, segurar volante firme, NÃO frear bruscamente.',
              '5 elementos: C-A-P-D-H (Conhecimento, Atenção, Previsão, Decisão, Habilidade).',
            ],
          },
          {
            titulo: '3. Primeiros Socorros no Trânsito (Atuação do Agente)',
            conteudo:
              'A regra máxima no sinistro viário é: primeiro garanta sua segurança, sinalize a via (triângulo em passos largos/metros — velocidade da via × 1, dobrando à noite ou com chuva!), acione socorro especializado (SAMU 192 / Bombeiros 193 / PRF 191) e só então avalie a vítima. NUNCA mova a vítima (risco de lesão medular!), NÃO retire o capacete de motociclista, NÃO dê água ou líquidos e NÃO retire objetos encravados. Exceção de remoção: risco imediato de morte (incêndio, explosão ou afogamento).',
            pontosChave: [
              'Sinalização sob chuva/noite: dobrar distância (ex.: via 60 km/h seca = 60 passos; chuva = 120 passos).',
              'NÃO retirar capacete, NÃO dar água, NÃO movimentar salvo risco iminente (fogo/afogamento).',
            ],
          },
          {
            titulo: '4. Resolução CONTRAN nº 996/2023 (Mobilidade Elétrica)',
            conteudo:
              'A Resolução nº 996/2023 trouxe critérios objetivos para distinguir: (a) Bicicleta elétrica: motor até 1.000 W, velocidade máxima de fabricação 32 km/h, acionamento SOMENTE por pedal assistido (sem acelerador manual) — dispensada de registro, emplacamento e CNH; (b) Equipamento de mobilidade individual autopropelido (patinete, skate elétrico ou veículo parecido com bicicleta, com acelerador): até 1.000 W, velocidade até 32 km/h, largura até 70 cm e entre-eixos até 130 cm — dispensado de registro e CNH; (c) Ciclomotor (50cc ou elétrico até 4 kW, velocidade máxima 50 km/h): EXIGE registro, emplacamento, licenciamento e ACC ou CNH categoria A!',
            pontosChave: [
              'Bicicleta elétrica (≤ 1.000 W, ≤ 32 km/h, pedal assistido) = SEM CNH e SEM placa.',
              'Ciclomotor (≤ 50 km/h, ≤ 50cc ou ≤ 4 kW) = COM registro, placa e ACC/CNH A.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Embriaguez Administrativa (Art. 165/165-A) vs Criminal (Art. 306)',
          colunas: ['Critério', 'Infração Adm (Art. 165 / 165-A)', 'Crime de Trânsito (Art. 306)'],
          linhas: [
            ['Concentração álcool', 'Qualquer concentração (≥ 0,05 mg/L medido)', '≥ 0,34 mg/L medido (ou sinais de alteração)'],
            ['Recusa ao etilômetro', 'Gravíssima ×10 + suspensão 12 meses', 'Pode ser provado por vídeo/testemunha/termo'],
            ['Natureza / Sanção', 'Multa + retenção + recolhimento CNH', 'Detenção 6 meses a 3 anos + suspensão/proibição'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'C-A-P-D-H',
            significado: 'Conhecimento, Atenção, Previsão, Decisão, Habilidade',
            aplicacao: 'Os 5 elementos obrigatórios da Direção Defensiva.',
          },
          {
            sigla: '996: 32 vs 50',
            significado: 'Até 32 km/h = bike/autopropelido (sem placa) | Até 50 km/h = ciclomotor (placa + ACC/CNH A)',
            aplicacao: 'Resumo direto da Resolução CONTRAN nº 996/2023.',
          },
        ],
        exemploAplicado: {
          titulo: 'Caso Blitz — Recusa ao Bafômetro e Sinais Notórios de Embriaguez',
          cenario:
            'Abordado pela SUTRAN, o condutor recusa o teste do etilômetro, mas apresenta hálito etílico acentuado, fala arrastada, olhos vermelhos e cambaleio, registrados em vídeo e termo de constatação assinado por duas testemunhas.',
          analisePassoAPasso: [
            '1º Há recusa e há pelo menos dois sinais de alteração: a autuação é pelo Art. 165 (gravíssima ×10, suspensão de 12 meses). Sem dois sinais, seria pelo Art. 165-A, com as mesmas penalidades (Resolução CONTRAN nº 1.031/2026, art. 8º, §§ 1º e 2º).',
            '2º Os sinais notórios documentados em termo/vídeo provam o crime do Art. 306 independentemente do bafômetro!',
            '3º Condutor deve ser encaminhado à autoridade policial (não é liberado dirigindo!).',
          ],
          conclusaoBanca:
            'Cabem ao mesmo tempo a autuação administrativa, que é pelo Art. 165 por haver dois sinais, e a responsabilização criminal do Art. 306, comprovada pelos mesmos sinais.',
        },
        jurisprudenciaVinculada: [
          'STF Tema 1079 (RE 1.224.374): constitucionalidade da multa por recusa ao etilômetro (Art. 165-A CTB).',
          'STF Tema 907 (RE 971.959): constitucionalidade do crime de fuga do local do acidente (Art. 305 CTB).',
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual medida deve ser adotada se o veículo entrar em aquaplanagem durante chuva intensa?',
            opcoes: ['Frear bruscamente e virar o volante', 'Tirar o pé do acelerador e manter o volante firme sem frear bruscamente', 'Puxar o freio de mão'],
            corretaIndex: 1,
            explicacao: 'Frear bruscamente trava as rodas e causa perda total de controle; deve-se desacelerar suavemente.',
          },
          {
            pergunta: 'Pela Resolução CONTRAN nº 996/2023, qual veículo EXIGE registro, emplacamento e ACC ou CNH categoria A?',
            opcoes: ['Bicicleta elétrica com pedal assistido até 32 km/h', 'Ciclomotor até 50 km/h', 'Patinete elétrico até 20 km/h'],
            corretaIndex: 1,
            explicacao: 'Apenas o ciclomotor exige emplacamento, licenciamento e habilitação (ACC ou CNH A).',
          },
        ],
        dicasProva: [
          'Nunca confunda os limites: 0,05 mg/L = infração adm; 0,34 mg/L = crime (valores medidos).',
          'Art. 301 só afasta flagrante/fiança se o socorro for PRONTO e INTEGRAL.',
          'Em acidente de moto, jamais remova o capacete — risco de lesão irreversível na coluna cervical.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A embriaguez criminal (Art. 306) pode ser provada por vídeo, testemunhas ou termo de constatação.',
            pegadinha: 'Afirmar que sem exame de sangue ou bafômetro é impossível configurar o crime do Art. 306.',
          },
          {
            certo: 'O STF julgou constitucional a punição administrativa pela recusa ao bafômetro (Art. 165-A).',
            pegadinha: 'Dizer que o Art. 165-A viola o direito à não autoincriminação e foi derrubado pelo STF.',
          },
          {
            certo: 'Bicicletas elétricas com pedal assistido até 32 km/h dispensam CNH e emplacamento.',
            pegadinha: 'Exigir CNH categoria A e licenciamento anual para qualquer bicicleta elétrica.',
          },
        ],
        armadilhaBanca: 'Exigir bafômetro obrigatório para crime do Art. 306 ou confundir bicicleta elétrica com ciclomotor.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'ctb-especifica',
      },
    ],
  },
];
