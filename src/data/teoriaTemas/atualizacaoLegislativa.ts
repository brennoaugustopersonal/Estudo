import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const AVISO_EDITAL =
  'Vale a lei em vigor na data que o edital fixar. Se ele nada disser, a banca costuma usar a data da publicação do edital: confira antes de decorar o número novo.';

export const MODULO_ATUALIZACAO_LEGISLATIVA: ModuloDisciplinaTeoria = {
  id: 'atualizacao-legislativa-2025-2026',
  nome: 'Atualização Legislativa 2025 e 2026',
  sigla: 'LEIS 26',
  concursosAlvo: ['pcma-investigador', 'pcto-investigador'],
  descricao:
    'O que mudou no Código Penal, no processo, na execução, nas leis especiais e na Constituição em 2025 e 2026, em quadros de antes e agora.',
  topicos: [
    aula({
      id: 'atual-penal-2025-2026',
      titulo: 'Código Penal: o que Mudou em 2025 e 2026',
      subtitulo: 'Furto, roubo, estelionato, receptação, vicaricídio, escolas, crime organizado e ação penal',
      disciplina: 'dir-penal',
      base: [
        'Lei 15.397, de 30/4/2026: penas e qualificadoras dos crimes patrimoniais; estelionato de ação incondicionada',
        'Lei 15.358, de 24/3/2026: marco legal do combate ao crime organizado',
        'Leis 15.159, 15.160, 15.163, 15.181 e 15.280, de 2025, e 15.384, 15.425, 15.438, 15.487 e 15.517, de 2026',
      ],
      resumo:
        'As penas dos crimes patrimoniais subiram em bloco em 30 de abril de 2026. Junto vieram crimes novos, como o vicaricídio, e regras de ação penal diferentes. Lei mais grave não retroage: o fato praticado antes segue a pena antiga, e é esse o ponto preferido das questões de aplicação da lei no tempo.',
      secoes: [
        [
          'Patrimônio: as penas novas',
          'Furto simples: de 1 a 4 para 1 a 6 anos; repouso noturno, aumento de 1/2, e não mais de 1/3. Furto por fraude eletrônica: 4 a 10 anos. Furto de celular, computador ou tablet, de animais de produção e de veículo levado para outro estado ou país: 4 a 10. Roubo simples: de 4 a 10 para 6 a 10. Latrocínio: mínimo de 20 para 24 anos, com teto de 30. Receptação simples: de 1 a 4 para 2 a 6. Estelionato: continua de 1 a 5, com nova figura para quem cede conta bancária a terceiros (conta laranja).',
          ['Lei 15.181/2025: cabos e equipamentos de energia e de dados, 2 a 8 anos.', 'Lei 15.517/2026: furto de combustível, 4 a 10, com aumento de 1/3 ou de 2/3.'],
        ],
        [
          'Ação penal e prazos',
          'O § 5º do art. 171 foi revogado: o estelionato voltou a ser de ação pública incondicionada. Entre janeiro de 2020 e abril de 2026, exigia representação, salvo exceções. Na violência doméstica, o prazo para queixa e representação passou de 6 para 12 meses (Lei 15.438, de 18/6/2026), contados do conhecimento da autoria. Fora desse contexto, continua o prazo de 6 meses.',
          ['A redução de prescrição e a atenuante por idade não valem para crime de violência sexual contra a mulher (Lei 15.160/2025).'],
        ],
        [
          'Vida e integridade',
          'Vicaricídio (art. 121-B, Lei 15.384, de 9/4/2026): matar filho, ascendente, dependente ou pessoa sob a guarda da mulher para causar sofrimento a ela; 20 a 40 anos, com aumento de 1/3 até a metade em três hipóteses. Homicídio em instituição de ensino passou a ser qualificado (Lei 15.159/2025). A Lei 15.358/2026 criou figura própria para o homicídio por integrante de organização ultraviolenta, com 20 a 40 anos. Abandono de incapaz e maus-tratos subiram para 2 a 5 anos na forma simples (Lei 15.163/2025).',
          ['No vicaricídio, a vítima morta pode ser homem ou mulher; o alvo do sofrimento é a mulher.'],
        ],
        [
          'Dignidade sexual e exercício ilegal',
          'A Lei 15.280/2025 aumentou as penas dos crimes sexuais contra vulnerável. A Lei 15.487, de 6/8/2026, elevou as penas dos crimes do ECA com material sexual de criança e adolescente e ampliou a infiltração de agentes na internet. A Lei 15.425, de 3/6/2026, incluiu o médico-veterinário no crime de exercício ilegal (art. 282), alcançando quem exerce com o registro suspenso ou cancelado.',
          ['O exercício ilegal continua com detenção de 6 meses a 2 anos.'],
        ],
        [
          'Crime organizado e associação',
          'Lei 15.358/2026: tipifica o domínio social estruturado por facção, milícia ou grupo paramilitar, com 20 a 40 anos, e o favorecimento, com 12 a 20; os dois são hediondos. Permite declarar inapto o CNPJ usado pelo grupo e interditar o administrador. A Lei 15.245/2025 criou crimes de obstrução das ações contra o crime organizado (arts. 21-A e 21-B da Lei 12.850) e pune quem contrata crime de integrante de associação. Lei 15.402, de 8/5/2026: nos crimes contra as instituições democráticas no mesmo contexto, aplica-se o concurso formal próprio.',
          ['Há ações no STF contra a Lei 15.358: acompanhe até a data da prova.'],
        ],
      ],
      tabela: {
        titulo: 'Antes e agora',
        colunas: ['Crime', 'Antes', 'Agora', 'Desde'],
        linhas: [
          ['Furto simples', '1 a 4 anos', '1 a 6 anos', '30/4/2026'],
          ['Furto noturno', '+1/3', '+1/2', '30/4/2026'],
          ['Roubo simples', '4 a 10 anos', '6 a 10 anos', '30/4/2026'],
          ['Latrocínio', '20 a 30 anos', '24 a 30 anos', '30/4/2026'],
          ['Receptação', '1 a 4 anos', '2 a 6 anos', '30/4/2026'],
          ['Estelionato', 'Representação', 'Incondicionada', '30/4/2026'],
          ['Queixa na violência doméstica', '6 meses', '12 meses', '18/6/2026'],
        ],
      },
      mnemonicos: [
        ['30 de abril dobra a esquina', 'Marco dos crimes patrimoniais', 'Fato até 29/4: penas antigas. Depois: penas novas.'],
        ['VICARio = no lugar de', 'Vicaricídio atinge um para ferir outra', 'A vítima indireta é a mulher.'],
      ],
      dicas: [
        AVISO_EDITAL,
        'Em questão antiga, resolva com a lei da época e depois refaça com a atual: o app marca as questões em que a resposta mudou.',
      ],
      pegadinhas: [
        ['Pena maior não retroage.', 'Aplicar 24 anos ao latrocínio de 2025.'],
        ['O furto simples deixou de caber, em regra, na fiança do delegado, limitada a pena máxima de até 4 anos.', 'Repetir que o delegado arbitra fiança em furto simples.'],
        ['O roubo simples ainda tem teto de 10 anos.', 'Dizer que máximo e mínimo subiram.'],
      ],
      armadilha: 'Crime permanente ou continuado que atravessa a mudança recebe a lei nova, mesmo mais grave (Súmula 711 do STF).',
      exemplo: {
        titulo: 'Dois furtos, duas leis',
        cenario: 'Uma pessoa furta uma bicicleta em 10/4/2026 e outra em 10/6/2026, em contextos independentes.',
        passos: [
          'Primeiro fato: lei antiga, 1 a 4 anos.',
          'Segundo fato: Lei 15.397, 1 a 6 anos.',
          'Se houvesse continuidade delitiva, a Súmula 711 levaria a lei nova para o conjunto.',
          'Fiança pelo delegado: cabe no primeiro; no segundo, o máximo passa de 4 anos e só o juiz pode arbitrar.',
        ],
        conclusao: 'A data do fato decide a pena e também quem pode conceder a fiança.',
      },
      quiz: [
        ['Desde 30/4/2026, o estelionato é processado por ação:', ['Privada', 'Condicionada, em regra', 'Pública incondicionada', 'Condicionada só para idoso'], 2, 'O § 5º do art. 171 foi revogado.'],
        ['A pena mínima do latrocínio passou a ser de:', ['18 anos', '20 anos', '24 anos', '30 anos'], 2, 'Lei 15.397/2026: 24 a 30 anos.'],
      ],
    }),
    aula({
      id: 'atual-processo-execucao-especiais-2025-2026',
      titulo: 'Processo Penal, Execução e Leis Especiais: o que Mudou',
      subtitulo: 'Custódia, preventiva, progressão de regime, Maria da Penha, ECA, armas, drogas e fauna',
      disciplina: 'dir-processual-penal',
      base: [
        'Lei 15.272, de 26/11/2025: critérios da preventiva e da custódia; Lei 15.358/2026: custódia por videoconferência',
        'Leis 15.358, de 24/3/2026, e 15.402, de 8/5/2026: progressão de regime (art. 112 da LEP)',
        'Leis 15.383, 15.384, 15.411, 15.412 e 15.438, de 2026: Maria da Penha; Lei 15.587, de 15/12/2026: fauna',
      ],
      resumo:
        'Três mudanças valem mais pontos: a audiência de custódia por videoconferência, os critérios escritos de periculosidade na preventiva e a tabela nova de progressão. Na Lei Maria da Penha, o delegado pode mandar colocar tornozeleira onde não há sede de comarca.',
      secoes: [
        [
          'Audiência de custódia',
          'O art. 310 do CPP manda promover a audiência em até 24 horas da prisão, por videoconferência em tempo real, com o preso, a defesa e o Ministério Público. O juiz relaxa a prisão ilegal, converte em preventiva ou concede liberdade provisória. A Lei 15.272/2025 listou situações que recomendam a conversão e exigiu decisão fundamentada. O art. 310-A prevê coleta de material genético na custódia em certos crimes, com prazo de 10 dias para fazê-la.',
          ['Antes de março de 2026, a regra escrita era a audiência presencial.'],
        ],
        [
          'Prisão preventiva',
          'Os §§ 3º e 4º do art. 312 dizem o que o juiz deve olhar para medir a periculosidade: modo de agir, participação em organização criminosa, natureza e quantidade de drogas e armas, e risco de repetição, inclusive por outros inquéritos e ações em curso. É vedada a preventiva com base só na gravidade abstrata do crime. O art. 313 ganhou o inciso V, para integrante de organização ultraviolenta, grupo paramilitar ou milícia, e o VI, da Lei 15.487/2026.',
          ['O juiz continua sem poder decretar a preventiva de ofício.'],
        ],
        [
          'Progressão de regime',
          'Regra geral: ao menos 1/6 da pena e mérito. Com violência ou grave ameaça: 25% o primário e 30% o reincidente. Reincidente sem violência: 20%. Hediondo: 70% o primário e 80% o reincidente específico. Hediondo com morte: 75% e 85%, sem livramento condicional. Também 75% para quem comanda organização criminosa voltada a hediondo e para o feminicídio de réu primário. Para fatos até 24/3/2026, valem as frações do Pacote Anticrime (16% a 70%). A regra geral de 1/6 é da Lei 15.402 e só alcança fatos posteriores a 8/5/2026; até ali, o primário sem violência segue com 16%.',
          ['Requisitos objetivos mais graves não retroagem.'],
        ],
        [
          'Lei Maria da Penha',
          'Monitoração eletrônica imediata se houver risco: pelo juiz ou, quando o município não for sede de comarca, pelo delegado, que comunica o juiz em 24 horas. O afastamento do lar passou a alcançar também o risco moral e patrimonial. A violência vicária virou a sexta forma de violência (art. 7º, VI). Violar a área de exclusão ou a tornozeleira aumenta a pena do descumprimento (art. 24-A) de 1/3 até a metade. As medidas de natureza cível, como alimentos, são título executivo. O prazo de representação é de 12 meses.',
          ['Na tornozeleira, a lei fala só em delegado; no afastamento do lar, o policial ainda pode agir se não houver delegado no momento.'],
        ],
        [
          'Outras leis especiais',
          'ECA (Lei 15.487/2026): infiltração virtual por 90 dias, renovável até 720; penas maiores nos arts. 240 a 244-A. Desarmamento e Drogas: ajustes ligados ao crime organizado, com concurso material entre tráfico e uso de arma. Fauna (Lei 15.587, de 15/12/2026): penas maiores para caça e tráfico de animais, e fim do perdão judicial na guarda doméstica. Trânsito: habilitação digital com o mesmo valor da física e exame toxicológico na primeira habilitação das categorias A e B.',
          ['Crimes contra criança, idoso e pessoa com deficiência: verifique sempre se a Lei 9.099 foi afastada.'],
        ],
      ],
      tabela: {
        titulo: 'Progressão: antes e agora',
        colunas: ['Situação', 'Até 24/3/2026', 'Agora'],
        linhas: [
          ['Primário, sem violência', '16%', '1/6'],
          ['Reincidente, sem violência', '20%', '20%'],
          ['Primário, com violência', '25%', '25%'],
          ['Reincidente, com violência', '30%', '30%'],
          ['Hediondo, primário', '40%', '70%'],
          ['Hediondo com morte, primário', '50%', '75%'],
          ['Hediondo, reincidente', '60%', '80%'],
          ['Hediondo com morte, reincidente', '70%', '85%'],
        ],
      },
      mnemonicos: [
        ['70-75-80-85', 'Escada do hediondo', 'Primário, primário com morte, reincidente, reincidente com morte.'],
        ['24 + 24', 'Tornozeleira pelo delegado', '24 horas para comunicar e 24 para o juiz decidir.'],
      ],
      dicas: [
        AVISO_EDITAL,
        'Para calcular progressão, comece pela data do fato. Só depois olhe a natureza do crime.',
      ],
      pegadinhas: [
        ['A custódia é por videoconferência, em até 24 horas.', 'Dizer que o vídeo é exceção.'],
        ['Inquérito em andamento pode pesar no risco de reiteração da preventiva.', 'Confundir com a Súmula 444 do STJ, que trata da pena-base.'],
        ['O delegado determina a monitoração só onde não há sede de comarca.', 'Estender o poder a qualquer cidade.'],
      ],
      armadilha: '1/6 é 16,66%, um pouco mais que os 16% anteriores. Para fato antigo, a fração menor é mais favorável ao condenado.',
      exemplo: {
        titulo: 'Tráfico em duas datas',
        cenario: 'Dois primários foram condenados a 10 anos por tráfico, sem privilégio: um por fato de janeiro e outro por fato de julho de 2026.',
        passos: [
          'Tráfico é equiparado a hediondo.',
          'Fato de janeiro: 40% = 4 anos.',
          'Fato de julho: 70% = 7 anos.',
        ],
        conclusao: 'Mesma pena, três anos de diferença no tempo até a progressão.',
      },
      quiz: [
        ['A progressão do primário em crime hediondo sem morte, para fato de dezembro de 2026, exige:', ['40%', '50%', '70%', '75%'], 2, 'Lei 15.358/2026.'],
        ['O prazo para o delegado comunicar ao juiz a monitoração eletrônica é de:', ['12 horas', '24 horas', '48 horas', '72 horas'], 1, 'O juiz decide em igual prazo.'],
      ],
    }),
    aula({
      id: 'atual-constituicao-ec142-administrativo-2026',
      titulo: 'Constituição e Administrativo: EC 142 e as Outras Emendas de 2025 e 2026',
      subtitulo: 'Nova segurança pública, polícias municipais, direitos políticos do preso, jornada de 40 horas e licitações',
      disciplina: 'constitucional',
      base: [
        'EC 142/2026: segurança pública (arts. 5º, 15, 22 a 24, 49 e 144 a 144-B)',
        'EC 138/2025 (acumulação do professor), EC 139 (tribunais de contas), EC 140 (agentes de saúde) e EC 141/2026 (jornada)',
        'EC 143/2026 (transparência de remunerações e campanhas); Decreto 12.807/2025 (valores da Lei 14.133)',
      ],
      resumo:
        'A EC 142 refez o capítulo da segurança pública: saiu a Polícia Ferroviária Federal, entraram as polícias municipais, a PRF ganhou ferrovias e hidrovias, e o SUSP foi para a Constituição. O preso provisório teve os direitos políticos suspensos. Quem estudou pelo texto antigo erra questão literal.',
      secoes: [
        [
          'O novo rol do art. 144',
          'Polícia Federal, Polícia Rodoviária Federal, polícias civis, polícias militares e corpos de bombeiros militares, polícias penais e polícias municipais. O inciso III, da Polícia Ferroviária Federal, foi revogado. A segurança é exercida em regime de cooperação federativa e com atuação integrada. A PF apura crimes de organizações criminosas e milícias com repercussão interestadual ou internacional e crimes contra o meio ambiente em área de interesse da União. A PRF faz o policiamento ostensivo de rodovias, ferrovias e hidrovias federais e pode proteger bens federais ou auxiliar governadores que pedirem.',
          ['A PRF continua sem função de polícia judiciária.', 'A polícia judiciária da União continua exclusiva da PF.'],
        ],
        [
          'Polícias e guardas municipais',
          'As guardas continuam no § 8º. O § 8º-A permite polícia municipal, de natureza civil e com carreira, para policiamento ostensivo e comunitário. Condições: receita própria compatível, cumprimento da lei das guardas, formação no padrão nacional e pactuação para integrar as ações. O conselho estadual faz a acreditação periódica. É vedado manter dois órgãos com atribuições sobrepostas no mesmo município. Guardas e polícias municipais se submetem ao controle externo do Ministério Público.',
          ['Guarda não vira polícia automaticamente.'],
        ],
        [
          'SUSP, polícia penal e controle',
          'O art. 144-A leva o SUSP para a Constituição, com forças-tarefa, sistemas que conversam entre si e troca de provas e informações. O art. 144-B cria o Sistema de Políticas Penais: a polícia penal aloca e transfere presos, executa o regime disciplinar e organiza visitas. Órgãos do sistema socioeducativo cuidam das suas unidades. Há corregedorias e ouvidorias com autonomia. Os Fundos de Segurança Pública e Penitenciário ganharam previsão constitucional.',
          ['Todos os órgãos podem enviar o registro de infração de menor potencial ofensivo direto ao Judiciário, por sistema eletrônico.'],
        ],
        [
          'Direitos e competências',
          'Art. 5º: a lei tratará com mais rigor integrantes e líderes de organizações de alta periculosidade (XLVI-A), e as vítimas têm direito a proteção, informação e participação (LXXX). Art. 15, III-A: a prisão provisória suspende os direitos políticos durante o recolhimento. Congresso: fixa a Política Nacional de Inteligência e fiscaliza a atividade. União: normas gerais de inteligência. Segurança pública passou a ser também matéria de competência comum e concorrente.',
          ['Até a EC 142, só a condenação definitiva suspendia os direitos políticos.'],
        ],
        [
          'Outras emendas e licitações',
          'EC 138: o cargo de professor pode ser acumulado com outro de qualquer natureza, se houver horário compatível e respeitado o teto. EC 139: tribunais de contas são permanentes e não podem ser extintos nem criados outros. EC 141: jornada máxima de 40 horas semanais, com dois dias de repouso. A redução é gradual: 42 horas dois meses após a publicação (dezembro de 2026) e 40 horas um ano depois. EC 143: todo valor pago a agente público deve ser divulgado de forma individual. Lei 14.133 em 2026: dispensa até R$ 130.984,20 para obras e serviços de engenharia e R$ 65.492,11 para os demais.',
          ['Os valores da Lei 14.133 mudam todo ano, por decreto: um novo decreto deve valer para 2027.'],
        ],
      ],
      tabela: {
        titulo: 'Art. 144: antes e agora',
        colunas: ['Ponto', 'Antes da EC 142', 'Agora'],
        linhas: [
          ['Polícia Ferroviária Federal', 'Inciso III', 'Revogada'],
          ['Polícias municipais', 'Não havia', 'Inciso VII e § 8º-A'],
          ['PRF', 'Rodovias federais', 'Rodovias, ferrovias e hidrovias federais'],
          ['SUSP', 'Só na Lei 13.675', 'Art. 144-A'],
          ['Preso provisório', 'Mantinha direitos políticos', 'Suspensos durante o recolhimento'],
          ['Controle das guardas', 'Sem previsão expressa', 'Ministério Público (§ 8º-B)'],
        ],
      },
      mnemonicos: [
        ['RO-FE-HI', 'ROdovias, FErrovias e HIdrovias', 'Área da PRF depois da EC 142.'],
        ['Saiu trem, entrou município', 'Troca no rol do art. 144', 'Ferroviária fora, polícias municipais dentro.'],
      ],
      dicas: [
        AVISO_EDITAL,
        'Em questão antiga sobre o rol do art. 144, o gabarito com a Polícia Ferroviária Federal estava certo na época.',
      ],
      pegadinhas: [
        ['Polícia municipal tem natureza civil.', 'Chamá-la de militar ou de força auxiliar do Exército.'],
        ['A criação é facultativa e depende de requisitos.', 'Dizer que todo município deve criá-la.'],
        ['Força Nacional não está no rol do art. 144.', 'Incluí-la como órgão permanente.'],
      ],
      armadilha: 'A segurança viária (§ 10) não mudou: continua com órgãos e agentes de trânsito, fora dos incisos do caput.',
      exemplo: {
        titulo: 'Município quer criar sua polícia',
        cenario: 'Um município com guarda municipal sem corregedoria, exigida pela Lei 13.022, quer criar a polícia municipal e manter a guarda no policiamento ostensivo.',
        passos: [
          'Exige-se cumprimento integral da lei das guardas: falta a corregedoria.',
          'É vedada a coexistência de órgãos com atribuições sobrepostas.',
          'Faltam a pactuação e a acreditação pelo conselho estadual.',
        ],
        conclusao: 'O município ainda não é elegível e não pode manter os dois órgãos com a mesma função.',
      },
      quiz: [
        ['Depois da EC 142/2026, NÃO integra o rol do art. 144:', ['Polícia penal', 'Polícia municipal', 'Polícia Ferroviária Federal', 'Polícia civil'], 2, 'O inciso III foi revogado.'],
        ['As polícias municipais têm natureza:', ['Militar', 'Civil', 'Mista', 'Autárquica'], 1, 'Art. 144, § 8º-A.'],
      ],
    }),
  ],
};
