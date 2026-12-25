import { aula } from './construtor';

/** Conhecimentos gerais dos concursos do Governo do Maranhão (editais 01 e 02/2026, FCC). */
export const AULA_MA_PROVINCIA = aula({
  id: 'hist-maranhao-algodao-provincia',
  titulo: 'Maranhão do Algodão à Província: Pombal, Escravidão e Independência',
  subtitulo: 'Companhia de 1755, ciclo do algodão, escravidão indígena e africana, quilombos, adesão em 1823 e Setembrada',
  disciplina: 'geohistoria-imperatriz',
  base: ['Conteúdo programático dos editais 01 e 02/2026 do Governo do Maranhão (FCC)', 'Companhia Geral de Comércio do Grão-Pará e Maranhão (1755–1778)', 'Adesão do Maranhão à Independência: 28 de julho de 1823'],
  resumo:
    'Entre Bequimão (1684) e a Balaiada (1838) há um século e meio que a banca cobra pouco a pouco: Pombal cria uma companhia de comércio, o algodão enriquece São Luís à custa do trabalho escravizado e a província só adere à Independência em 28 de julho de 1823.',
  secoes: [
    [
      'Da pobreza ao algodão',
      'No começo do século XVIII, o Maranhão tinha pouca moeda, comércio fraco e mão de obra indígena. Em 1755, o Marquês de Pombal criou a Companhia Geral de Comércio do Grão-Pará e Maranhão. Ela recebeu o monopólio do comércio, financiou lavouras, trouxe escravizados da África em grande número e levou algodão e arroz para a Europa. A guerra de independência dos Estados Unidos, que reduziu a oferta de algodão americano à Inglaterra, abriu espaço para o produto maranhense.',
      ['Companhia de 1682: gerou a Revolta de Bequimão. Companhia de 1755: impulsionou o algodão.'],
    ],
    [
      'Reforma pombalina e indígenas',
      'Pombal proibiu a escravização dos indígenas, tirou dos missionários o governo das aldeias e expulsou os jesuítas do Império português em 1759. As aldeias passaram a ser administradas pelo Diretório dos Índios, que impôs a língua portuguesa e o trabalho para os colonos. Na prática, a liberdade foi vigiada, e a substituição por africanos escravizados se acelerou. Hoje vivem no estado, entre outros povos, os Guajajara (Tenetehara), Ka’apor, Awá, Canela, Krikati e Gavião.',
      ['Liberdade no papel, tutela na prática: é assim que a banca descreve o Diretório.'],
    ],
    [
      'Sociedade escravista e resistência',
      'Às vésperas da Independência, os escravizados eram mais da metade da população da província, uma das maiores proporções do Brasil. Os vales do Itapecuru e do Mearim concentravam as fazendas. A riqueza aparece nos sobrados com azulejos de São Luís e em Alcântara. A resistência veio por fugas, quilombos, irmandades e religiões de matriz africana. Os quilombos do século XIX explicam a presença atual: o Maranhão tem a segunda maior população quilombola do país, atrás da Bahia.',
      ['Itapecuru: algodão, escravidão e, depois, Balaiada.'],
    ],
    [
      'A Independência que demorou',
      'São Luís era ligada a Lisboa por comércio, família e correntes marítimas. A elite portuguesa resistiu à separação de 1822. Tropas do Piauí e do Ceará avançaram pelo interior e cercaram Caxias, e a esquadra do almirante Cochrane, a serviço de D. Pedro I, chegou a São Luís. A adesão foi proclamada em 28 de julho de 1823, data que hoje é feriado estadual.',
      ['Brasil: 7 de setembro de 1822. Maranhão: 28 de julho de 1823.'],
    ],
    [
      'A província em conflito',
      'A Independência não acabou com o poder dos portugueses no comércio e nos cargos. Em setembro de 1831, tropa e povo de São Luís exigiram a saída deles, na Setembrada. A queda do preço do algodão, o recrutamento forçado e a disputa entre liberais (bem-te-vis) e conservadores (cabanos) prepararam a Balaiada, de 1838 a 1841. Depois dela vieram o açúcar e, no fim do século, as fábricas de tecido de São Luís e Caxias.',
      ['Bem-te-vis: liberais. Cabanos do Maranhão: conservadores.'],
    ],
  ],
  tabela: {
    titulo: 'Duas companhias, dois resultados',
    colunas: ['Ponto', 'Companhia do Maranhão (1682)', 'Companhia do Grão-Pará e Maranhão (1755)'],
    linhas: [
      ['Quem criou', 'Coroa, na regência de D. Pedro, futuro Pedro II de Portugal', 'Marquês de Pombal'],
      ['Produto que marcou', 'Nenhum: faltaram navios e mercadorias', 'Algodão e arroz'],
      ['Mão de obra', 'Prometeu africanos e entregou poucos', 'Trouxe africanos em grande número'],
      ['Efeito', 'Revolta de Bequimão (1684)', 'Enriquecimento da elite de São Luís'],
    ],
  },
  mnemonicos: [
    ['55-23-31-38', 'Companhia, Adesão, Setembrada, Balaiada', '1755, 1823, 1831 e 1838: a linha do tempo entre Pombal e a Regência.'],
    ['28/7', 'Vinte e oito de julho', 'A data da adesão à Independência. É a que mais cai.'],
  ],
  dicas: ['Se o enunciado fala em algodão e Inglaterra, o século é o XVIII.', 'Se fala em bem-te-vis e cabanos, já é a Regência.'],
  pegadinhas: [
    ['O Maranhão aderiu à Independência em 1823.', 'Dizer que a adesão foi imediata, em setembro de 1822.'],
    ['A Companhia de 1755 estimulou o algodão.', 'Atribuir a ela a Revolta de Bequimão, que é de 1684.'],
    ['Cabanos, no Maranhão, eram os conservadores.', 'Confundir com a Cabanagem, revolta do Pará.'],
  ],
  armadilha: 'Balaiada e Cabanagem são revoltas regenciais diferentes. A primeira é do Maranhão, com reflexos no Piauí; a segunda, do Grão-Pará.',
  exemplo: {
    titulo: 'Qual companhia?',
    cenario: 'A questão descreve uma companhia de comércio que financiou o plantio de algodão e ampliou a entrada de africanos escravizados.',
    passos: ['Procure o produto: algodão aponta para o século XVIII.', 'Procure o governante: Pombal.', 'Descarte a companhia de 1682, que fracassou e gerou revolta.'],
    conclusao: 'É a Companhia Geral de Comércio do Grão-Pará e Maranhão, de 1755.',
  },
  quiz: [
    ['A adesão do Maranhão à Independência ocorreu em:', ['7 de setembro de 1822', '28 de julho de 1823', '15 de novembro de 1889', '8 de setembro de 1612'], 1, 'A elite ligada a Lisboa resistiu até a chegada de tropas e da esquadra de Cochrane.'],
    ['A Setembrada (1831) foi um movimento contra:', ['A escravidão', 'A presença de portugueses no comércio e nos cargos', 'A Companhia de Comércio', 'Os jesuítas'], 1, 'Tropa e povo pediram a saída dos portugueses.'],
  ],
});

export const AULA_MA_CULTURA = aula({
  id: 'cultura-maranhao-patrimonio-literatura',
  titulo: 'Cultura Maranhense: Patrimônio, Festas, Religiosidade e Literatura',
  subtitulo: 'Bumba meu boi e seus sotaques, tambor de crioula e de mina, reggae, centro histórico, escritores e personalidades',
  disciplina: 'geohistoria-imperatriz',
  base: ['Conteúdo programático dos editais 01 e 02/2026 do Governo do Maranhão (FCC)', 'Lista do Patrimônio Mundial e lista do Patrimônio Imaterial da Unesco', 'Lei nº 14.668/2023: São Luís, Capital Nacional do Reggae'],
  resumo:
    'Separe três coisas: patrimônio material (prédios e cidades), imaterial (festas, danças e saberes) e natural (paisagens). Depois ligue cada autor à sua obra. A banca troca pares: tambor de crioula por tambor de mina, Aluísio por Artur Azevedo.',
  secoes: [
    [
      'Material, imaterial e natural',
      'O centro histórico de São Luís é Patrimônio Mundial cultural desde 1997, pelo traçado do século XVII e pelos sobrados com azulejos. Alcântara tem o conjunto urbano tombado pelo Iphan desde 1948. Entre os bens imateriais estão o Tambor de Crioula, registrado pelo Iphan em 2007, e o Complexo Cultural do Bumba meu boi, registrado em 2011 e reconhecido pela Unesco em 2019. O Parque Nacional dos Lençóis Maranhenses é Patrimônio Mundial natural desde 2024. Prédio se tomba; festa e saber se registram.',
      ['Tombamento: bem material. Registro: bem imaterial.'],
    ],
    [
      'Bumba meu boi',
      'A festa junina conta a história de Catirina, grávida, que deseja comer a língua do boi mais bonito da fazenda. Pai Francisco mata o animal, é perseguido e o boi ressuscita. Une promessas a São João, teatro, música e bordado. Os sotaques são estilos de tocar e dançar: matraca (Ilha de São Luís, com pandeirões), zabumba (Guimarães, mais antigo e de marca africana), orquestra (região do Munim, com sopros e banjo), baixada ou Pindaré (com o cazumba mascarado) e costa de mão (Cururupu).',
      ['Cazumba: sotaque da baixada.', 'Instrumentos de sopro: sotaque de orquestra.'],
    ],
    [
      'Tambores, Divino e reggae',
      'Tambor de Crioula é dança circular de mulheres, as coreiras, ao som de três tambores, em louvor a São Benedito, com a punga (ou umbigada). Tambor de Mina é religião afro-brasileira, ligada a casas como a das Minas, de tradição jeje, e a de Nagô, em São Luís. A Festa do Divino Espírito Santo, forte em Alcântara, tem caixeiras, império e mastro; dela veio o cacuriá. O reggae chegou nos anos 1970 e tem radiolas e dança em par. A Lei nº 14.668/2023 deu a São Luís o título de Capital Nacional do Reggae.',
      ['Crioula é dança. Mina é religião.'],
    ],
    [
      'A “Atenas Brasileira”',
      'No século XIX, São Luís ficou conhecida pelos escritores. Gonçalves Dias, de Caxias, é o poeta romântico de “Canção do Exílio” e “I-Juca-Pirama”. João Lisboa escreveu o “Jornal de Timon”. Odorico Mendes traduziu Homero e Virgílio. Maria Firmina dos Reis publicou “Úrsula” em 1859, romance que dá voz a personagens escravizados. Sousândrade criou “O Guesa”. Aluísio Azevedo inaugurou o Naturalismo brasileiro com “O Mulato” (1881) e escreveu “O Cortiço” (1890). Artur Azevedo, seu irmão, foi nome central do teatro.',
      ['“O Mulato” critica o racismo da sociedade de São Luís.'],
    ],
    [
      'Do século XX aos dias de hoje',
      'Graça Aranha publicou “Canaã” (1902) e participou da Semana de Arte Moderna. Coelho Neto e Humberto de Campos foram muito lidos no início do século. Josué Montello escreveu “Os Tambores de São Luís”. Ferreira Gullar uniu o neoconcretismo e a poesia social no “Poema Sujo” (1976). Bandeira Tribuzi renovou a poesia local. Na música, Catulo da Paixão Cearense, nascido em São Luís, e João do Vale, de Pedreiras, autor de “Carcará”. Na medicina e na antropologia, Nina Rodrigues, de Vargem Grande, hoje criticado por suas teses raciais.',
      ['Gullar: “Poema Sujo”. Montello: “Os Tambores de São Luís”.'],
    ],
  ],
  tabela: {
    titulo: 'Reconhecimentos que caem em prova',
    colunas: ['Bem', 'Tipo', 'Órgão e ano'],
    linhas: [
      ['Centro histórico de São Luís', 'Material', 'Unesco, 1997'],
      ['Tambor de Crioula', 'Imaterial', 'Iphan, 2007'],
      ['Bumba meu boi do Maranhão', 'Imaterial', 'Iphan, 2011; Unesco, 2019'],
      ['Lençóis Maranhenses', 'Natural', 'Unesco, 2024'],
      ['Conjunto de Alcântara', 'Material', 'Iphan, 1948'],
    ],
  },
  mnemonicos: [
    ['MA-ZA-OR-BA-CO', 'Matraca, Zabumba, Orquestra, Baixada e Costa de mão', 'Os cinco sotaques do bumba meu boi.'],
    ['Crioula dança, Mina reza', 'Dança em louvor a São Benedito x religião', 'Separa os dois tambores.'],
    ['ALU corta, ARTUR atua', 'Aluísio: O Cortiço; Artur: teatro', 'Não troque os irmãos Azevedo.'],
  ],
  dicas: ['Viu “coreiras” e “punga”, marque Tambor de Crioula.', 'Viu “jeje” ou “vodum”, marque Tambor de Mina.'],
  pegadinhas: [
    ['O bumba meu boi é título de 2019 na Unesco.', 'Usar 2011, ano do registro no Iphan.'],
    ['“Úrsula” é de Maria Firmina dos Reis.', 'Atribuir o romance a Aluísio Azevedo.'],
    ['Festa se registra.', 'Dizer que o bumba meu boi foi tombado.'],
  ],
  armadilha: 'Catulo da Paixão Cearense tem “Cearense” no nome, mas nasceu em São Luís.',
  exemplo: {
    titulo: 'De que sotaque se trata?',
    cenario: 'O grupo desfila com clarinete, trombone e banjo, coreografia ensaiada e roupas de penas e canutilhos, em Rosário.',
    passos: ['Sopros e banjo são o traço que separa este sotaque dos demais.', 'A região do rio Munim é o berço dele.', 'Matraca e pandeirão apontariam para a Ilha.'],
    conclusao: 'É o sotaque de orquestra.',
  },
  quiz: [
    ['O Tambor de Crioula é:', ['Uma religião de origem jeje', 'Uma dança em louvor a São Benedito', 'Um sotaque do bumba meu boi', 'Um auto natalino'], 1, 'A religião é o Tambor de Mina.'],
    ['Autora de “Úrsula” (1859):', ['Maria Firmina dos Reis', 'Cecília Meireles', 'Rachel de Queiroz', 'Júlia Lopes de Almeida'], 0, 'Professora maranhense e pioneira do romance abolicionista.'],
  ],
});

export const AULA_INF_COLABORACAO = aula({
  id: 'inf-google-workspace-outlook-reunioes',
  titulo: 'Trabalho em Nuvem: Google Workspace, Outlook, Teams, Meet e Zoom',
  subtitulo: 'Compartilhamento, edição ao mesmo tempo, histórico de versões, e-mail, agenda e reuniões virtuais',
  disciplina: 'informatica',
  base: ['Noções de Informática dos editais 01 e 02/2026 do Governo do Maranhão (FCC)', 'Google Workspace: Docs, Planilhas, Apresentações, Drive, Gmail, Agenda e Meet', 'Microsoft 365: Word, Excel, PowerPoint, OneDrive, Outlook e Teams'],
  resumo:
    'O edital não quer só Word e Excel: pede as ferramentas de colaboração. Domine quem pode ver, comentar ou editar um arquivo, onde ficam as versões antigas, a diferença entre Cc e Cco e o que cada recurso de reunião faz.',
  secoes: [
    [
      'Arquivos no Drive e no OneDrive',
      'Google Drive e OneDrive guardam arquivos na nuvem e sincronizam com o computador. No Drive, o acesso compartilhado tem três níveis: leitor, comentador e editor. O link pode ser restrito às pessoas convidadas ou aberto a quem o tiver. Vários usuários editam o mesmo documento ao mesmo tempo, e cada mudança é salva sozinha. O histórico de versões permite ver quem alterou e restaurar uma versão anterior.',
      ['Comentador sugere e comenta, mas não altera o texto direto.', 'Remover o arquivo do computador sincronizado também o remove da nuvem.'],
    ],
    [
      'Docs, Planilhas e Apresentações',
      'Docs equivale ao Word, Planilhas ao Excel e Apresentações ao PowerPoint. Todos abrem no navegador e exportam para DOCX, XLSX, PPTX e PDF. Os formatos nativos do Google só existem na nuvem. O modo “Sugestões” do Docs corresponde ao “Controlar alterações” do Word. As funções das planilhas são quase iguais nas duas: SOMA, MÉDIA, SE, SOMASE, CONT.SE e PROCV. Google Forms cria questionários e joga as respostas numa planilha.',
      ['Fórmula começa com sinal de igual nos dois programas.', '$ trava linha ou coluna na cópia: $A$1.'],
    ],
    [
      'Gmail e Outlook',
      'Para: destinatário principal. Cc: cópia visível a todos. Cco: cópia que os demais não veem. “Responder a todos” inclui os de Cc, e não alcança os de Cco. O Gmail organiza por marcadores, e uma mensagem pode ter vários; o Outlook usa pastas e regras. Os dois têm assinatura, resposta automática, envio programado e agenda. Arquivar tira da caixa de entrada sem apagar. IMAP sincroniza com o servidor; POP3 costuma baixar para um só aparelho; SMTP envia.',
      ['Lista de endereços de pessoas que não se conhecem: use Cco.', 'Arquivo grande: envie o link da nuvem.'],
    ],
    [
      'Reuniões virtuais',
      'Teams, Meet e Zoom fazem chamada de vídeo com bate-papo, compartilhamento de tela, legenda e gravação, conforme o plano e a permissão. A sala de espera (ou lobby) deixa o organizador escolher quem entra. Salas simultâneas dividem os participantes em grupos. No Teams, a equipe se divide em canais, com arquivos e conversas por assunto, integrados ao Outlook, ao OneDrive e ao SharePoint. O Meet se liga à Agenda e ao Gmail.',
      ['Compartilhe a janela, e não a tela inteira, para não expor outros dados.', 'Avise antes de gravar.'],
    ],
    [
      'Cuidados no serviço público',
      'Use a conta institucional, e não a pessoal, para documentos do órgão. Dê o menor acesso que resolva o caso e revise os compartilhamentos quando alguém sai da equipe. Link aberto em documento com dado pessoal é incidente de segurança em potencial. Ative a verificação em duas etapas. Anexo inesperado, pressa e pedido de senha são sinais de phishing, mesmo que o remetente pareça ser o chefe.',
      ['Princípio do menor privilégio: só o acesso necessário.'],
    ],
  ],
  tabela: {
    titulo: 'Equivalências',
    colunas: ['Tarefa', 'Google', 'Microsoft'],
    linhas: [
      ['Texto', 'Docs', 'Word'],
      ['Planilha', 'Planilhas', 'Excel'],
      ['Arquivos em nuvem', 'Drive', 'OneDrive e SharePoint'],
      ['E-mail', 'Gmail (marcadores)', 'Outlook (pastas)'],
      ['Reunião e equipe', 'Meet e Chat', 'Teams'],
    ],
  },
  mnemonicos: [
    ['LCE', 'Leitor, Comentador, Editor', 'Os três níveis do Drive, do menor ao maior poder.'],
    ['Cco = “ó-culto”', 'Cópia oculta', 'Ninguém mais vê quem está nela.'],
  ],
  dicas: ['Questão com “desfazer mudança de ontem feita por colega” pede histórico de versões.', 'Salvamento automático não substitui backup.'],
  pegadinhas: [
    ['Quem está em Cco vê os destinatários de Para e Cc.', 'Dizer que ele não vê ninguém.'],
    ['Um e-mail do Gmail pode ter vários marcadores.', 'Dizer que marcador é igual a pasta exclusiva.'],
    ['Arquivar mantém a mensagem.', 'Igualar arquivar a excluir.'],
  ],
  armadilha: '“Sincronizado” não é “com backup”: se o arquivo é apagado ou corrompido num aparelho, a mudança chega à nuvem.',
  exemplo: {
    titulo: 'Minuta feita a seis mãos',
    cenario: 'Três servidores precisam escrever uma nota técnica. O chefe deve apenas comentar.',
    passos: ['Criar o documento na conta institucional.', 'Dar acesso de editor aos três e de comentador ao chefe.', 'Manter o link restrito às pessoas convidadas.', 'Usar o histórico de versões se um trecho sumir.'],
    conclusao: 'Um único arquivo, com autoria registrada, evita as cópias “final_v7”.',
  },
  quiz: [
    ['No Drive, quem pode sugerir mudanças sem alterar o texto diretamente é o:', ['Leitor', 'Comentador', 'Editor', 'Visitante'], 1, 'O comentador comenta e sugere.'],
    ['Para enviar um aviso a 200 inscritos sem expor os endereços, use:', ['Para', 'Cc', 'Cco', 'Responder a todos'], 2, 'A cópia oculta esconde os endereços uns dos outros.'],
  ],
});

export const AULA_GOVERNO_DIGITAL = aula({
  id: 'inf-governo-digital-assinaturas-ia',
  titulo: 'Governo Digital, Assinaturas Eletrônicas e Inteligência Artificial no Serviço Público',
  subtitulo: 'Leis 14.129/2021 e 14.063/2020, processo eletrônico, interoperabilidade, Copilot e Gemini com segurança',
  disciplina: 'informatica',
  base: ['Lei nº 14.129/2021: Governo Digital e eficiência pública', 'Lei nº 14.063/2020: assinaturas eletrônicas simples, avançada e qualificada', 'Lei nº 13.709/2018 (LGPD)'],
  resumo:
    'Governo digital é serviço público por canal único, com menos papel e sem pedir ao cidadão o que o Estado já sabe. A assinatura tem três níveis, conforme o risco. E a inteligência artificial ajuda a escrever e resumir, mas não decide nem assina.',
  secoes: [
    [
      'O que a Lei do Governo Digital quer',
      'A Lei nº 14.129/2021 busca eficiência por desburocratização, inovação, transformação digital e participação do cidadão. Entre as diretrizes: plataforma única de acesso, serviços também em celular, linguagem clara, dados abertos e proteção de dados pessoais. A oferta digital não elimina o atendimento presencial, quando necessário. O CPF ou o CNPJ é número suficiente para identificar a pessoa nos bancos de dados de serviços públicos.',
      ['Autosserviço: o cidadão resolve sozinho, sem mediação humana.', 'O acesso às plataformas é gratuito.'],
    ],
    [
      'Vale para os Estados?',
      'A lei se aplica diretamente à administração federal. Para Estados, Distrito Federal e Municípios, vale desde que adotem seus comandos por ato normativo próprio. É o detalhe mais importante. Empresas estatais só entram se prestarem serviço público. A lei convive com a Lei de Acesso à Informação, com a Lei nº 13.460/2017, que protege o usuário de serviços públicos, e com a LGPD.',
      ['Estado e Município: só com ato próprio de adesão.'],
    ],
    [
      'Três níveis de assinatura',
      'Simples: identifica o signatário e associa dados a ele; serve para interações de menor impacto, sem informação sigilosa. Avançada: usa certificado fora da ICP-Brasil ou outro meio aceito pelas partes, com ligação unívoca ao signatário, controle exclusivo e detecção de alteração posterior. Qualificada: usa certificado digital ICP-Brasil; é a de maior confiança, aceita em qualquer interação com o poder público e obrigatória em alguns atos, como os assinados por chefes de Poder. Cada ente fixa o nível mínimo exigido.',
      ['Só a qualificada exige certificado ICP-Brasil.', 'Imagem escaneada da assinatura não é assinatura qualificada.'],
    ],
    [
      'Processo eletrônico e interoperabilidade',
      'O processo eletrônico registra documentos, assinaturas e andamentos num sistema, com data, autor e controle de acesso. Documento nato-digital já nasce em meio eletrônico; digitalizado vem do papel. Interoperabilidade é a capacidade de sistemas diferentes trocarem e usarem dados, por padrões comuns. Com ela, o órgão consulta a certidão em outra base, em vez de pedi-la ao cidadão. Dados abertos são legíveis por máquina, em formato não proprietário e com licença livre.',
      ['PDF escaneado publicado no portal não é dado aberto: a máquina não o processa como tabela.'],
    ],
    [
      'Copilot, Gemini e uso responsável',
      'Assistentes de IA generativa, como o Copilot, da Microsoft, e o Gemini, do Google, redigem minutas, resumem reuniões, criam fórmulas e propõem slides. A qualidade depende do pedido (prompt): contexto, tarefa, formato e limite. Eles podem inventar leis, números e citações, o que se chama alucinação. Regra prática: não cole dado pessoal ou sigiloso em ferramenta não autorizada, confira tudo na fonte e assuma a autoria. Decisão administrativa exige motivação humana.',
      ['IA sugere; servidor confere, decide e responde.', 'A LGPD permite pedir revisão de decisão tomada só por tratamento automatizado.'],
    ],
  ],
  tabela: {
    titulo: 'Níveis de assinatura eletrônica',
    colunas: ['Nível', 'Como identifica', 'Uso típico'],
    linhas: [
      ['Simples', 'Dados associados ao signatário, como login e senha', 'Pedido de menor impacto, sem sigilo'],
      ['Avançada', 'Certificado fora da ICP-Brasil ou meio aceito, com integridade verificável', 'Interações que exigem mais segurança; atos em junta comercial'],
      ['Qualificada', 'Certificado digital ICP-Brasil', 'Qualquer interação; obrigatória nos casos da lei'],
    ],
  },
  mnemonicos: [
    ['SAQ', 'Simples, Avançada, Qualificada', 'Do menor ao maior nível de confiança.'],
    ['CTFL', 'Contexto, Tarefa, Formato e Limite', 'O que um bom pedido à IA precisa ter.'],
  ],
  dicas: ['“Certificado digital ICP-Brasil” na alternativa: pense em qualificada.', 'Prestação digital preferencial não quer dizer exclusiva.'],
  pegadinhas: [
    ['A Lei 14.129 depende de ato próprio para valer no Estado.', 'Dizer que obriga todos os entes de imediato.'],
    ['A assinatura avançada pode usar certificado fora da ICP-Brasil.', 'Exigir ICP-Brasil para as três.'],
    ['IA generativa pode inventar referência.', 'Afirmar que o texto vem sempre de fonte conferida.'],
  ],
  armadilha: 'Interoperar não é unificar tudo num só banco. Cada sistema continua com seu dono, mas os dados circulam por padrão comum e com finalidade definida.',
  exemplo: {
    titulo: 'Resumo de processo com IA',
    cenario: 'Uma servidora quer resumir um processo com nomes, CPFs e laudos médicos para uma reunião.',
    passos: ['Verificar se o órgão autoriza a ferramenta e se ela protege os dados.', 'Retirar dados pessoais e de saúde, que são sensíveis.', 'Conferir o resumo com os autos.', 'Indicar as páginas, e não a IA, como fonte.'],
    conclusao: 'O ganho de tempo é legítimo. O erro seria colar o processo inteiro num serviço aberto e confiar no resultado.',
  },
  quiz: [
    ['Assinatura que exige certificado ICP-Brasil:', ['Simples', 'Avançada', 'Qualificada', 'Digitalizada'], 2, 'É o nível mais alto da Lei nº 14.063/2020.'],
    ['Quando dois sistemas de órgãos diferentes trocam dados por padrão comum, há:', ['Redundância', 'Interoperabilidade', 'Alucinação', 'Criptografia'], 1, 'Ela evita pedir ao cidadão documento que o Estado já tem.'],
  ],
});

export const AULA_REDACAO_FCC = aula({
  id: 'red-fcc-dissertacao-criterios',
  titulo: 'Redação no Padrão FCC: Critérios, Estrutura e o que Zera a Prova',
  subtitulo: 'Tema de interesse geral, texto de apoio, 20 a 30 linhas, nota mínima 6 e divisão dos 10 pontos',
  disciplina: 'portugues',
  base: ['Edital 02/2026 do Governo do Maranhão (FCC), capítulo 10', 'Tema: até 7 pontos. Norma-padrão: até 3 pontos', 'Limite de 20 a 30 linhas; nota mínima 6,00'],
  resumo:
    'A FCC pede um texto dissertativo-argumentativo sobre assunto de interesse geral, a partir de textos de apoio. Sete dos dez pontos vêm do tema: recorte, leitura crítica dos textos e progressão das ideias. Gramática vale três. Quem escreve bonito e foge do recorte reprova.',
  secoes: [
    [
      'Como os 10 pontos se dividem',
      'Tema, até 7 pontos: recorte temático (2), interpretação crítica dos textos de apoio (2) e progressão textual (3). Norma-padrão, até 3 pontos: coesão (1,60), propriedade vocabular (0,80) e morfossintaxe (0,60). A banca avisa que os itens são avaliados em conjunto. Se a abordagem for tangencial, a nota diminui em todos os critérios. A aprovação exige 6,00.',
      ['Progressão textual é o item de maior peso: 3 pontos.', 'Coesão vale mais que ortografia, crase e concordância juntas.'],
    ],
    [
      'Ler a proposta',
      'A proposta traz um ou mais textos curtos e uma frase de comando. Sublinhe o assunto, o recorte (que parte dele) e o conflito (o que está em disputa). Escreva sua resposta em uma frase: é a tese. O texto de apoio deve ser discutido, e não copiado nem só parafraseado. Citar muitos autores também prejudica: a banca quer argumento seu.',
      ['Copiar trecho da prova prejudica a nota em todos os critérios.', 'Tese é posição, e não anúncio do assunto.'],
    ],
    [
      'Estrutura em quatro parágrafos',
      'Introdução (4 a 5 linhas): situa o recorte e apresenta a tese. Desenvolvimento 1 (7 a 8 linhas): argumento principal, com explicação e um exemplo concreto. Desenvolvimento 2 (7 a 8 linhas): outro ângulo, ou um contraponto respondido. Conclusão (4 a 5 linhas): retoma a tese e mostra a consequência dos argumentos. O edital diz que a conclusão não pode ser só uma lista de propostas soltas.',
      ['Cada parágrafo de desenvolvimento defende uma ideia só.', 'Proposta de solução é opcional e precisa nascer do argumento.'],
    ],
    [
      'Coesão que soma pontos',
      'Ligue os períodos com relações claras: causa (porque, uma vez que), oposição (porém, embora), consequência (por isso, de modo que), soma (além disso). Retome palavras por pronome, sinônimo ou expressão equivalente. Evite repetir “sendo assim” e “nesse sentido” como enfeite. Prefira períodos de até três linhas. Leia em voz baixa: se faltar ar, há período longo demais.',
      ['Conectivo errado muda a lógica do texto.'],
    ],
    [
      'O que zera',
      'Fuga total ao tema ou ao tipo de texto. Texto em versos, em outra língua ou só com desenhos. Assinatura ou sinal que identifique o candidato. Folha em branco ou letra ilegível. Até 7 linhas escritas. Texto igual ao de outro candidato ou copiado de modelo pronto. Texto com menos de 20 ou mais de 30 linhas não zera por isso, mas perde pontos. Não marque sinal de parágrafo: basta o recuo.',
      ['Só vale o que está na folha definitiva.', 'Reserve de 60 a 75 minutos das 4 horas para a redação.'],
    ],
  ],
  tabela: {
    titulo: 'Quadro de pontos do edital',
    colunas: ['Critério', 'Pontos', 'Como garantir'],
    linhas: [
      ['Recorte temático', '2,00', 'Repetir a palavra-chave do recorte na tese e nos tópicos'],
      ['Interpretação crítica dos textos de apoio', '2,00', 'Concordar, discordar ou ampliar uma ideia do texto'],
      ['Progressão textual', '3,00', 'Uma ideia nova por parágrafo, ligada à anterior'],
      ['Coesão', '1,60', 'Conectivos corretos e retomadas'],
      ['Vocabulário e morfossintaxe', '1,40', 'Palavra exata e revisão de crase e concordância'],
    ],
  },
  mnemonicos: [
    ['RIP', 'Recorte, Interpretação e Progressão', 'Os três itens do tema, que somam 7 pontos.'],
    ['ACC', 'Assunto, Corte e Conflito', 'O que sublinhar na proposta antes de escrever.'],
  ],
  dicas: ['Faça um esquema de quatro frases, uma por parágrafo, antes do rascunho.', 'Na revisão, confira nesta ordem: tema, conectivos, concordância, crase.'],
  pegadinhas: [
    ['A conclusão retoma os argumentos.', 'Fechar com uma proposta que não apareceu no texto.'],
    ['Texto de apoio se discute.', 'Resumir os textos e achar que cumpriu o tema.'],
    ['O tema é de interesse geral.', 'Estudar só temas técnicos do cargo.'],
  ],
  armadilha: 'Modelo decorado com lacunas (“Na obra X, o autor Y…”) serve a qualquer tema e por isso não serve a nenhum. O edital pune texto copiado de modelos.',
  exemplo: {
    titulo: 'Do tema à tese',
    cenario: 'Tema de treino: “A pressa como forma de vida”. O texto de apoio diz que nunca tivemos tantos meios de poupar tempo nem tanta queixa de falta dele.',
    passos: [
      'Assunto: tempo. Recorte: a pressa virou modo de viver. Conflito: tecnologia que poupa tempo e cansaço que cresce.',
      'Tese: a pressa persiste porque o tempo poupado é logo ocupado por novas exigências, e não devolvido às pessoas.',
      'Desenvolvimento 1: trabalho que segue pelo celular depois do expediente.',
      'Desenvolvimento 2: lazer medido como desempenho, com metas e exposição.',
      'Conclusão: sem limite coletivo, toda ferramenta nova só acelera a mesma corrida.',
    ],
    conclusao: 'O paradoxo do texto de apoio foi discutido, e cada parágrafo avançou a mesma tese.',
  },
  quiz: [
    ['No edital de 2026 do Maranhão, o critério de maior peso isolado é:', ['Morfossintaxe', 'Progressão textual', 'Propriedade vocabular', 'Recorte temático'], 1, 'A progressão textual vale 3,00 pontos.'],
    ['Escrever só 7 linhas leva a:', ['Desconto de 1 ponto', 'Nota zero', 'Correção normal', 'Perda só em coesão'], 1, 'O edital dá nota zero ao texto com até 7 linhas.'],
  ],
});
