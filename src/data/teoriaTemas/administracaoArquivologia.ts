import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'administracao-geral';

export const MODULO_ADMINISTRACAO_ARQUIVOLOGIA: ModuloDisciplinaTeoria = {
  id: 'administracao-arquivologia',
  nome: 'Administração Geral, Gestão Pública e Arquivologia',
  sigla: 'ADM-ARQ',
  concursosAlvo: ['pf-agente', 'pcma-investigador', 'pcto-investigador'],
  descricao:
    'Funções administrativas, níveis de planejamento, motivação, qualidade, gestão documental, classificação e conservação de arquivos.',
  topicos: [
    aula({
      id: 'admg-funcoes-planejamento-estrutura',
      titulo: 'Funções Administrativas, Planejamento e Estrutura Organizacional',
      subtitulo: 'Planejar, organizar, dirigir e controlar; níveis; SWOT; departamentalização; centralização',
      disciplina,
      base: [
        'Fayol: prever, organizar, comandar, coordenar e controlar; versão atual: planejar, organizar, dirigir e controlar',
        'Taylor: administração científica, com ênfase nas tarefas; Weber: burocracia; Mayo: relações humanas',
        'Decreto-Lei 200/1967: planejamento, coordenação, descentralização, delegação de competência e controle',
      ],
      resumo:
        'Leia a questão procurando o verbo: definir objetivo é planejar; dividir trabalho e recursos é organizar; motivar e liderar é dirigir; comparar resultado com padrão é controlar. Depois identifique o nível: estratégico (organização toda, longo prazo), tático (departamento, médio prazo) ou operacional (tarefa, curto prazo).',
      secoes: [
        [
          'As quatro funções',
          'Planejar é definir objetivos e o caminho para chegar a eles. Organizar é dividir o trabalho, agrupar atividades, distribuir autoridade e recursos. Dirigir é lidar com pessoas: liderar, motivar e comunicar. Controlar é fixar padrões, medir o desempenho, comparar e corrigir. As funções formam um ciclo e se influenciam. O controle pode ser prévio, simultâneo ou posterior.',
          ['Corrigir desvios faz parte do controle, não do planejamento.'],
        ],
        [
          'Níveis do planejamento',
          'Estratégico: cúpula, longo prazo, organização inteira, conteúdo genérico, ambiente externo. Tático: gerência, médio prazo, uma área, conteúdo menos genérico. Operacional: supervisão, curto prazo, tarefa, conteúdo detalhado. Missão é a razão de existir; visão, onde se quer chegar; valores, o que orienta a conduta. O planejamento estratégico responde a mudanças e precisa ser revisto.',
          ['Eficiência é usar bem os recursos; eficácia é alcançar o resultado; efetividade é gerar impacto.'],
        ],
        [
          'Ferramentas',
          'SWOT cruza forças e fraquezas (ambiente interno, controlável) com oportunidades e ameaças (ambiente externo). O Balanced Scorecard equilibra quatro perspectivas: financeira, clientes, processos internos e aprendizado e crescimento. O 5W2H organiza o plano de ação: o quê, por quê, onde, quando, quem, como e quanto custa. As cinco forças de Porter analisam a competição. A matriz GUT prioriza por gravidade, urgência e tendência.',
          ['Greve de servidores da própria casa é fator interno; mudança de lei é externo.'],
        ],
        [
          'Estrutura',
          'Linear: unidade de comando e autoridade única. Funcional: especialização, com vários chefes por assunto. Linha-staff: linha decide, assessoria aconselha. Matricial: combina função e projeto, com dupla subordinação. Departamentalização por função, produto, cliente, área geográfica, processo ou projeto. Amplitude de controle é o número de subordinados por chefe: amplitude grande gera estrutura achatada; pequena, estrutura alta.',
          ['Centralizar é concentrar decisão no topo; descentralizar é distribuí-la.', 'Delegar é transferir tarefa e autoridade; a responsabilidade final continua com quem delegou.'],
        ],
        [
          'Teorias e modelos de administração pública',
          'Científica (tarefa), clássica (estrutura), relações humanas (pessoas e grupos informais), burocrática (regras), estruturalista, sistêmica (organização aberta ao ambiente) e contingencial (não existe um único melhor modo). No setor público: patrimonialismo confunde o público com o privado; burocracia combate a corrupção com controle dos meios; gerencialismo busca resultado com foco no cidadão. O modelo gerencial aproveita princípios da burocracia, como o mérito.',
          ['Experiência de Hawthorne: a produção depende também das relações sociais.'],
        ],
      ],
      tabela: {
        titulo: 'Níveis de planejamento',
        colunas: ['Nível', 'Prazo', 'Abrangência', 'Quem decide'],
        linhas: [
          ['Estratégico', 'Longo', 'Organização toda', 'Alta direção'],
          ['Tático', 'Médio', 'Departamento', 'Gerência'],
          ['Operacional', 'Curto', 'Tarefa', 'Supervisão'],
        ],
      },
      mnemonicos: [
        ['PODC', 'Planejar, Organizar, Dirigir e Controlar', 'Funções administrativas, na ordem.'],
        ['FOFA', 'Forças, Oportunidades, Fraquezas e Ameaças', 'SWOT: F e F são internas; O e A, externas.'],
      ],
      dicas: [
        'Procure o verbo do caso: comparar com padrão é controle.',
        'Fez certo as coisas: eficiência. Fez a coisa certa: eficácia.',
      ],
      pegadinhas: [
        ['Ameaça é fator externo.', 'Classificar falta de pessoal treinado como ameaça.'],
        ['Quem delega continua responsável.', 'Dizer que a delegação transfere toda a responsabilidade.'],
        ['O gerencialismo não elimina a burocracia.', 'Afirmar que rompeu totalmente com ela.'],
      ],
      armadilha: 'Desconcentração e descentralização administrativas têm sentido jurídico diferente do sentido de administração geral, em que descentralizar é apenas distribuir decisões.',
      exemplo: {
        titulo: 'Delegacia com atraso nos inquéritos',
        cenario: 'A chefia fixa a meta de 60 dias, divide os casos por equipe, faz reunião para engajar o grupo e, no fim do mês, compara o tempo real com a meta.',
        passos: [
          'Fixar meta: planejar.',
          'Dividir os casos: organizar.',
          'Engajar o grupo: dirigir.',
          'Comparar e corrigir: controlar.',
        ],
        conclusao: 'As quatro funções aparecem no mesmo caso; a questão costuma perguntar só uma.',
      },
      quiz: [
        ['Dividir tarefas e atribuir autoridade é função de:', ['Planejamento', 'Organização', 'Direção', 'Controle'], 1, 'Organizar é estruturar trabalho e recursos.'],
        ['Na SWOT, nova lei que corta verba do órgão é:', ['Fraqueza', 'Força', 'Ameaça', 'Oportunidade'], 2, 'Fator externo e desfavorável.'],
      ],
    }),
    aula({
      id: 'admg-pessoas-motivacao-qualidade-processos',
      titulo: 'Gestão de Pessoas, Liderança, Qualidade, Processos e Projetos',
      subtitulo: 'Motivação, clima, cultura, competências, avaliação, PDCA, ferramentas da qualidade e PMBOK',
      disciplina,
      base: [
        'Maslow: hierarquia das necessidades; Herzberg: fatores higiênicos e motivacionais; McGregor: teorias X e Y',
        'Decreto 9.991/2019: política de desenvolvimento de pessoas na administração federal',
        'Deming: ciclo PDCA e melhoria contínua',
      ],
      resumo:
        'Motivação é interna; o gestor cria condições. Em Herzberg, salário evita insatisfação, mas não motiva sozinho. Cultura é profunda e muda devagar; clima é a percepção do momento. Em qualidade, saiba o que cada ferramenta mostra: causa e efeito, prioridade ou variação.',
      secoes: [
        [
          'Teorias de motivação',
          'Maslow, da base ao topo: fisiológicas, segurança, sociais, estima e autorrealização. Herzberg separa higiênicos (salário, chefia, condições, política), que evitam insatisfação, e motivacionais (reconhecimento, conteúdo do trabalho, crescimento), que geram satisfação. McClelland: realização, afiliação e poder. Vroom: a motivação depende de expectativa, instrumentalidade e valência. McGregor: teoria X supõe que as pessoas evitam o trabalho; teoria Y, que podem se autodirigir. Equidade (Adams): a pessoa compara o que dá e recebe com os outros.',
          ['Maslow e Herzberg são teorias de conteúdo; Vroom e Adams, de processo.'],
        ],
        [
          'Liderança e comunicação',
          'Estilos: autocrático (decide sozinho), democrático (decide com o grupo) e liberal (deixa o grupo decidir). Liderança situacional (Hersey e Blanchard): dirigir, persuadir, compartilhar e delegar, conforme a maturidade da equipe. Transacional troca recompensa por resultado; transformacional inspira mudança. Poder formal vem do cargo; pessoal, do conhecimento ou da referência. Na comunicação, ruído é tudo que atrapalha; o feedback fecha o ciclo.',
          ['Nenhum estilo é o melhor em toda situação.'],
        ],
        [
          'Cultura, clima e desempenho',
          'Cultura tem três níveis (Schein): artefatos visíveis, valores declarados e pressupostos básicos, os mais difíceis de mudar. Clima é o retrato da satisfação em dado período e pode ser medido por pesquisa. Avaliação de desempenho: escala gráfica, incidentes críticos, comparação aos pares, escolha forçada e 360 graus. Erros do avaliador: efeito halo (uma característica contamina todas), tendência central, recenticidade, leniência e severidade. Competência reúne conhecimento, habilidade e atitude.',
          ['Clima muda rápido; cultura, devagar.', 'Recrutar é atrair; selecionar é escolher.'],
        ],
        [
          'Qualidade e processos',
          'PDCA: planejar, executar, verificar e agir corretivamente. Ishikawa (espinha de peixe): causas de um problema. Pareto: 80% dos problemas vêm de 20% das causas; serve para priorizar. Fluxograma: sequência do processo. Histograma: distribuição. Carta de controle: variação no tempo. Diagrama de dispersão: relação entre duas variáveis. 5S: utilização, ordenação, limpeza, padronização e disciplina. Processo é contínuo e repetitivo; pode ser finalístico, de apoio ou gerencial. Reengenharia muda radicalmente; melhoria contínua muda aos poucos.',
          ['BPMN é notação para desenhar processos.'],
        ],
        [
          'Projetos',
          'Projeto é temporário e gera resultado exclusivo. Grupos de processos clássicos: iniciação, planejamento, execução, monitoramento e controle e encerramento. A EAP decompõe o escopo em entregas. Caminho crítico é a sequência mais longa e define a duração mínima; atividades nele têm folga zero. Restrição tripla: escopo, prazo e custo. Métodos ágeis trabalham em ciclos curtos, com revisão frequente.',
          ['Atrasar atividade do caminho crítico atrasa o projeto.'],
        ],
      ],
      tabela: {
        titulo: 'Ferramenta certa para cada pergunta',
        colunas: ['Pergunta', 'Ferramenta'],
        linhas: [
          ['Por que o problema ocorre?', 'Diagrama de Ishikawa'],
          ['Qual causa atacar primeiro?', 'Diagrama de Pareto'],
          ['O processo está estável?', 'Carta de controle'],
          ['Qual é a sequência das etapas?', 'Fluxograma'],
          ['Há relação entre duas variáveis?', 'Diagrama de dispersão'],
        ],
      },
      mnemonicos: [
        ['FI-SE-SO-ES-AU', 'FIsiológicas, SEgurança, SOciais, EStima e AUtorrealização', 'Pirâmide de Maslow, da base ao topo.'],
        ['CHA', 'Conhecimento, Habilidade e Atitude', 'Saber, saber fazer e querer fazer.'],
      ],
      dicas: [
        'Salário em Herzberg: higiênico. Reconhecimento: motivacional.',
        'Projeto acaba; processo se repete.',
      ],
      pegadinhas: [
        ['O oposto de insatisfação, em Herzberg, é nenhuma insatisfação.', 'Dizer que melhorar o salário gera satisfação.'],
        ['Pareto prioriza causas.', 'Atribuir a ele a identificação das causas, que é papel de Ishikawa.'],
        ['Efeito halo generaliza uma característica.', 'Confundi-lo com tendência central.'],
      ],
      armadilha: 'Na letra C do PDCA (check) ocorre a comparação com a meta; no A (act), a correção ou padronização. A banca troca as duas.',
      exemplo: {
        titulo: 'Avaliação injusta',
        cenario: 'O chefe dá nota máxima em todos os itens a um policial porque ele é muito pontual, sem olhar a qualidade dos relatórios.',
        passos: [
          'Uma característica positiva influenciou as demais.',
          'Isso é o efeito halo.',
          'Prevenção: critérios separados, registro de fatos e mais de um avaliador.',
        ],
        conclusao: 'O erro é de generalização, e não de tendência central ou recenticidade.',
      },
      quiz: [
        ['Para Herzberg, é fator motivacional:', ['Salário', 'Condições de trabalho', 'Reconhecimento', 'Supervisão'], 2, 'Ligado ao conteúdo do cargo.'],
        ['O diagrama que organiza as causas de um problema é o de:', ['Pareto', 'Ishikawa', 'Gantt', 'Dispersão'], 1, 'Também chamado espinha de peixe.'],
      ],
    }),
    aula({
      id: 'arq-gestao-ciclo-classificacao',
      titulo: 'Arquivologia: Gestão de Documentos, Ciclo de Vida e Protocolo',
      subtitulo: 'Idades do arquivo, princípios, tabela de temporalidade, avaliação, classificação e acesso à informação',
      disciplina,
      base: [
        'Lei 8.159/1991: política nacional de arquivos públicos e privados',
        'Lei 12.527/2011 (LAI): acesso à informação, prazos e graus de sigilo',
        'Conarq: normas, tabela de temporalidade e classificação das atividades-meio',
      ],
      resumo:
        'Arquivo guarda documentos produzidos no exercício de uma atividade; biblioteca coleciona; museu reúne objetos. O ciclo tem três idades: corrente, intermediária e permanente. Quem decide o destino é a tabela de temporalidade, e documento permanente nunca é eliminado.',
      secoes: [
        [
          'Conceitos e princípios',
          'Arquivo é o conjunto de documentos produzidos e recebidos por órgão, entidade ou pessoa em razão de suas atividades, em qualquer suporte. Proveniência ou respeito aos fundos: não misturar documentos de produtores diferentes. Ordem original: manter a organização dada pelo produtor. Organicidade: os documentos refletem as relações e funções de quem os produziu. Unicidade: cada documento tem lugar único em seu contexto. Indivisibilidade: o fundo não se dispersa. Cumulatividade: o arquivo se forma naturalmente, não por coleção.',
          ['Fundo fechado não recebe novos documentos porque o produtor deixou de existir.'],
        ],
        [
          'Três idades',
          'Corrente: uso frequente, perto de quem produz, valor primário. Intermediária: uso raro, guarda por razão administrativa, legal ou fiscal, aguarda destinação; acesso ainda restrito ao produtor ou com sua autorização. Permanente: valor secundário (probatório ou informativo), guarda definitiva, aberto ao público. Passar da corrente à intermediária é transferência; passar ao permanente é recolhimento.',
          ['Nem todo documento passa pelas três idades.', 'Permanente é inalienável e imprescritível, se público.'],
        ],
        [
          'Gestão documental',
          'Conjunto de procedimentos de produção, tramitação, uso, avaliação e arquivamento nas fases corrente e intermediária, para eliminação ou recolhimento. Fases: produção, utilização e destinação. O plano de classificação organiza por função ou assunto; a tabela de temporalidade fixa prazos e destinação final. A avaliação é feita por comissão permanente. A eliminação em órgão público depende de autorização da instituição arquivística na sua esfera.',
          ['A classificação vem antes da avaliação.', 'Digitalizar não autoriza, sozinho, eliminar o original permanente.'],
        ],
        [
          'Protocolo e métodos de arquivamento',
          'Protocolo: recebimento, classificação, registro, autuação, distribuição, controle da tramitação e expedição. Métodos básicos: alfabético, geográfico, numérico (simples, cronológico e dígito-terminal) e ideográfico (por assunto: enciclopédico, dicionário, decimal, duplex). Sistema direto dispensa índice (alfabético, geográfico); indireto precisa de índice (numérico). Regras de alfabetação: último sobrenome primeiro; não separar sobrenome composto, como Castelo Branco; "Filho", "Júnior" e "Neto" acompanham o sobrenome anterior; partículas ("de", "da") não contam.',
          ['Paulo Santos Filho vira Santos Filho, Paulo.', 'Nome estrangeiro espanhol entra pelo penúltimo sobrenome.'],
        ],
        [
          'Acesso à informação',
          'Publicidade é a regra; sigilo, exceção. Ultrassecreta: 25 anos, prorrogável uma vez. Secreta: 15. Reservada: 5. Informação pessoal: acesso restrito por até 100 anos. O pedido não precisa de motivação; a resposta deve ser imediata ou em até 20 dias, prorrogáveis por 10. Negado o acesso, cabe recurso em 10 dias. Não se nega informação necessária à tutela de direitos fundamentais nem sobre violação de direitos humanos por agente público.',
          ['Só a ultrassecreta admite prorrogação.', 'Transparência ativa divulga sem pedido; passiva atende a pedido.'],
        ],
      ],
      tabela: {
        titulo: 'As três idades',
        colunas: ['Idade', 'Uso', 'Valor', 'Entrada'],
        linhas: [
          ['Corrente', 'Frequente', 'Primário', 'Produção'],
          ['Intermediária', 'Esporádico', 'Primário', 'Transferência'],
          ['Permanente', 'Pesquisa', 'Secundário', 'Recolhimento'],
        ],
      },
      mnemonicos: [
        ['Transfere no meio, recolhe no fim', 'Transferência leva ao intermediário; recolhimento, ao permanente', 'Nomes das duas passagens.'],
        ['25 · 15 · 5', 'Ultrassecreta, secreta e reservada', 'Prazos máximos de sigilo.'],
      ],
      dicas: [
        'Valor primário interessa a quem produziu; secundário, a terceiros e à história.',
        'Tabela de temporalidade: prazo e destino. Plano de classificação: organização.',
      ],
      pegadinhas: [
        ['Documento permanente não é eliminado.', 'Falar em prazo para descartar arquivo permanente.'],
        ['Método numérico é indireto.', 'Dizer que dispensa índice.'],
        ['O pedido de acesso não exige motivo.', 'Negar porque o cidadão não justificou.'],
      ],
      armadilha: 'Arquivamento e arquivo são coisas diferentes: arquivar é guardar em ordem; não significa que o documento chegou à idade permanente.',
      exemplo: {
        titulo: 'Processo encerrado há 3 anos',
        cenario: 'Processo administrativo encerrado há 3 anos, quase nunca consultado. A tabela manda guardar mais 5 anos e depois eliminar.',
        passos: [
          'Uso esporádico e valor primário ainda presente: idade intermediária.',
          'A saída da idade corrente se dá por transferência.',
          'Cumprido o prazo, elimina-se com autorização e registro.',
        ],
        conclusao: 'Deve ser transferido agora e eliminado depois do prazo, sem passar pelo arquivo permanente.',
      },
      quiz: [
        ['A passagem do arquivo intermediário ao permanente chama-se:', ['Transferência', 'Recolhimento', 'Expedição', 'Avaliação'], 1, 'Transferência é a passagem do corrente ao intermediário.'],
        ['Prazo máximo da informação reservada:', ['5 anos', '10 anos', '15 anos', '25 anos'], 0, 'Art. 24 da LAI.'],
      ],
    }),
    aula({
      id: 'arq-descricao-preservacao-digital',
      titulo: 'Arquivologia: Descrição (NOBRADE), Preservação e Documento Digital',
      subtitulo: 'Arranjo, instrumentos de pesquisa, conservação, microfilmagem, SIGAD e assinatura eletrônica',
      disciplina,
      base: [
        'NOBRADE: norma brasileira de descrição arquivística, com 8 áreas e 28 elementos',
        'Lei 5.433/1968: microfilmagem; Lei 12.682/2012 e Decreto 10.278/2020: digitalização',
        'e-ARQ Brasil: requisitos de sistemas informatizados de gestão arquivística (SIGAD)',
      ],
      resumo:
        'Descrição vai do geral para o particular e não repete informação. Entre os instrumentos de pesquisa, guia é o mais amplo; inventário descreve o fundo; catálogo, peça por peça; índice aponta onde está. No digital, autenticidade depende de cadeia de custódia e metadados, e não só de assinatura.',
      secoes: [
        [
          'Arranjo e níveis',
          'Arranjo é a organização intelectual e física na fase permanente. Níveis da NOBRADE: 0 entidade custodiadora, 1 fundo ou coleção, 2 seção, 3 série, 4 dossiê ou processo e 5 item documental. São obrigatórios sete elementos: código de referência, título, datas, nível de descrição, dimensão e suporte, nome do produtor e condições de acesso (este só nos níveis 0 e 1).',
          ['Descrição multinível: do geral ao particular, com informação própria de cada nível.', 'Quadro de arranjo é para o permanente; plano de classificação, para o corrente.'],
        ],
        [
          'Instrumentos de pesquisa',
          'Guia: visão geral da instituição e de seus fundos. Inventário: descreve um fundo ou parte dele, em geral por séries. Catálogo: descreve documentos um a um, segundo critério temático, cronológico, geográfico ou onomástico. Repertório ou catálogo seletivo: seleciona documentos de um ou mais fundos. Índice: lista ordenada de nomes, lugares ou assuntos com localização. Edição de fontes: publica o texto integral.',
          ['Se a questão fala em visão panorâmica, é guia.'],
        ],
        [
          'Conservação e restauração',
          'Preservação é o conjunto de políticas; conservação, a ação que retarda a deterioração; restauração, a intervenção no documento já danificado. Agentes físicos: luz, temperatura e umidade. Químicos: poluição, acidez da tinta e do papel. Biológicos: insetos, fungos e roedores. Para papel, recomenda-se ambiente estável, com temperatura perto de 20 °C e umidade entre 45% e 55%. Limpar com trincha macia; evitar fita adesiva, clipe metálico e exposição ao sol.',
          ['A oscilação de temperatura e umidade é pior que um valor constante um pouco fora do ideal.', 'Laminação e velatura são técnicas de restauração.'],
        ],
        [
          'Microfilme e digitalização',
          'O microfilme feito conforme a lei tem o mesmo valor legal do original e dura muito; o original permanente não pode ser eliminado depois de microfilmado. A digitalização que segue os requisitos do Decreto 10.278/2020 (assinatura digital, padrões técnicos e metadados) produz os mesmos efeitos do original, que pode ser descartado, salvo valor histórico. A digitalização facilita o acesso e reduz o manuseio; não é, sozinha, preservação.',
          ['Microfilme e digitalizado não são iguais a nato-digital.'],
        ],
        [
          'Documento digital',
          'Nato-digital nasce em meio eletrônico; digitalizado vem do papel. O SIGAD controla o ciclo de vida com requisitos arquivísticos, inclusive de documentos em papel; o GED cuida de arquivos eletrônicos sem essa exigência. Preservação digital: migração, emulação, replicação e atualização de suporte. Autenticidade junta identidade e integridade. Assinaturas da Lei 14.063/2020: simples, avançada e qualificada; esta usa certificado ICP-Brasil. Repositório confiável (RDC-Arq) guarda o permanente digital.',
          ['SIGAD não é sinônimo de GED.', 'Migrar muda formato ou suporte; emular reproduz o ambiente antigo.'],
        ],
      ],
      tabela: {
        titulo: 'Instrumento de pesquisa pela extensão',
        colunas: ['Instrumento', 'O que descreve'],
        linhas: [
          ['Guia', 'Toda a instituição e seus fundos'],
          ['Inventário', 'Um fundo, por séries'],
          ['Catálogo', 'Documento a documento'],
          ['Índice', 'Termos e onde encontrá-los'],
        ],
      },
      mnemonicos: [
        ['Gu-In-Ca-Í', 'GUia, INventário, CAtálogo e Índice', 'Do mais amplo ao mais específico.'],
        ['MERA', 'Migração, Emulação, Replicação e Atualização', 'Estratégias de preservação digital.'],
      ],
      dicas: [
        'Preservar é política; conservar é prevenir; restaurar é consertar.',
        'SIGAD tem requisito arquivístico; GED, não necessariamente.',
      ],
      pegadinhas: [
        ['O original permanente microfilmado deve ser mantido.', 'Autorizar a eliminação.'],
        ['A descrição vai do geral ao particular.', 'Começar pelo item documental.'],
        ['Digitalizar reduz o manuseio.', 'Dizer que a digitalização substitui a política de preservação.'],
      ],
      armadilha: 'Classificação fala da fase corrente; arranjo, da permanente. Os dois organizam, mas a banca pede o nome certo da fase.',
      exemplo: {
        titulo: 'Fotos antigas de operações',
        cenario: 'O arquivo permanente de uma polícia quer divulgar fotografias dos anos 1960, frágeis e muito procuradas.',
        passos: [
          'Descrever cada foto em catálogo, ligada à sua série.',
          'Digitalizar com padrão técnico e metadados.',
          'Oferecer a cópia digital e guardar o original em ambiente controlado.',
        ],
        conclusao: 'O acesso aumenta, o manuseio diminui e o original permanente continua preservado.',
      },
      quiz: [
        ['Instrumento que dá visão geral do acervo da instituição:', ['Catálogo', 'Guia', 'Índice', 'Inventário'], 1, 'É o mais abrangente.'],
        ['Reproduzir por software o ambiente antigo para abrir um arquivo é:', ['Migração', 'Emulação', 'Replicação', 'Microfilmagem'], 1, 'A emulação não altera o objeto digital.'],
      ],
    }),
  ],
};
