import type { TopicoTeoriaItem } from '../teoriaCompleta';
import { aula } from './construtor';

export const AULAS_PORTUGUES: TopicoTeoriaItem[] = [
  aula({
    id: 'port-interpretacao-semantica-provas',
    titulo: 'Interpretação de Textos: Inferência, Sentido das Palavras e Ponto de Vista',
    subtitulo: 'O que está escrito, o que se conclui, sinônimos no contexto, ambiguidade, pressuposto e ironia',
    disciplina: 'portugues',
    base: [
      'Compreensão: informação que está no texto; interpretação ou inferência: conclusão que o texto autoriza',
      'Semântica: sinonímia, antonímia, polissemia, homonímia, paronímia, denotação e conotação',
      'Coesão (ligação entre partes) e coerência (sentido do conjunto)',
    ],
    resumo:
      'É a parte que mais cai em toda banca. O erro mais comum é aceitar uma frase verdadeira no mundo, mas que o texto não diz. Leia primeiro o comando, descubra se ele pede o que está escrito ou o que se pode concluir e procure no texto a frase que sustenta cada alternativa.',
    secoes: [
      [
        'Leia o comando antes do texto',
        '"Segundo o texto", "o autor afirma": a resposta está escrita, talvez com outras palavras. "Infere-se", "depreende-se", "conclui-se": a resposta não está literal, mas decorre do que foi dito. "A ideia central": o que vale para o texto todo, e não para um parágrafo. "O sentido se mantém": troque a palavra ou a frase no próprio trecho e releia.',
        ['Se você precisou de conhecimento de fora para marcar, desconfie.'],
      ],
      [
        'Três erros que as bancas fabricam',
        'Extrapolação: acrescenta o que o texto não diz. Redução: toma uma parte como se fosse o todo. Contradição: inverte uma relação, troca causa por consequência ou apaga um "não". Olhe com cuidado para palavras absolutas (sempre, nunca, todos, apenas, exclusivamente) e para verbos que mudam a força da afirmação (pode x deve, sugere x comprova).',
        ['O texto diz "pode reduzir" e a alternativa diz "reduz": extrapolou.', 'O texto cita um exemplo e a alternativa o trata como regra: reduziu.'],
      ],
      [
        'Sentido no contexto',
        'Sinônimo perfeito quase não existe: a troca só vale naquele trecho. Verifique também regência e concordância depois da troca. Homônimos têm mesma forma ou som (sessão, seção, cessão); parônimos são parecidos (ratificar, confirmar; retificar, corrigir; infligir, aplicar; infringir, violar; iminente, próximo; eminente, ilustre; flagrante, evidente; fragrante, perfumado; mandado, ordem; mandato, representação). Denotação é sentido próprio; conotação, figurado.',
        ['Descriminar é retirar o caráter de crime; discriminar é separar ou distinguir.', 'Hiperônimo é o termo geral (veículo); hipônimo, o específico (moto).'],
      ],
      [
        'Implícitos, ironia e ponto de vista',
        'Pressuposto vem marcado por uma palavra: "ele parou de fumar" pressupõe que fumava; "ainda", "já", "até", "só" e "voltou a" fazem isso. Subentendido depende da situação e pode ser negado por quem falou. Ironia diz uma coisa para significar o contrário. Para achar o ponto de vista, procure adjetivos, advérbios de avaliação (felizmente, infelizmente) e a frase que resume a tese, em geral no começo ou no fim.',
        ['Negar a frase não apaga o pressuposto: "não parou de fumar" continua dizendo que fumava.'],
      ],
      [
        'Coesão e ambiguidade',
        'Retomada: pronomes, sinônimos, repetição e elipse. "Este" costuma apontar para o que vem ou para o último termo; "esse", para o que já foi dito; "aquele", para o mais distante. Conectivos mostram relação: mas (oposição), portanto (conclusão), embora (concessão), porque (causa), se (condição). Ambiguidade aparece quando um pronome ou um termo pode se ligar a dois nomes: "o policial encontrou o suspeito com sua arma".',
        ['"Posto que" tem valor concessivo na norma-padrão; não é "porque".', '"Na medida em que" indica causa; "à medida que", proporção.'],
      ],
    ],
    tabela: {
      titulo: 'Parônimos campeões de prova',
      colunas: ['Par', 'Primeiro', 'Segundo'],
      linhas: [
        ['Ratificar / retificar', 'Confirmar', 'Corrigir'],
        ['Infligir / infringir', 'Aplicar pena', 'Violar regra'],
        ['Iminente / eminente', 'Prestes a ocorrer', 'Ilustre'],
        ['Mandado / mandato', 'Ordem', 'Representação, período'],
        ['Descriminar / discriminar', 'Deixar de ser crime', 'Distinguir, segregar'],
        ['Emergir / imergir', 'Vir à tona', 'Mergulhar'],
      ],
    },
    mnemonicos: [
      ['ERC', 'Extrapolação, Redução e Contradição', 'Teste cada alternativa contra esses três defeitos.'],
      ['raTIficar = TÁ certo; reTIficar = REfazer', 'Confirmar e corrigir', 'A letra E lembra "emendar".'],
    ],
    dicas: [
      'Sublinhe no texto a linha que comprova sua resposta. Se não achar, elimine.',
      'No CEBRASPE, uma palavra absoluta que o texto não usa costuma tornar o item errado.',
    ],
    pegadinhas: [
      ['Verdade no mundo pode ser errada para o texto.', 'Marcar por concordar com a frase.'],
      ['"Pode" indica possibilidade.', 'Transformar possibilidade em certeza.'],
      ['Troca de sinônimo exige olhar a regência.', 'Aceitar a troca só pelo sentido.'],
    ],
    armadilha: 'Alternativas que copiam palavras do texto parecem certas. A banca copia o vocabulário e muda a relação entre as ideias.',
    exemplo: {
      titulo: 'Texto curto, três alternativas',
      cenario: 'Texto: "Câmeras corporais já reduziram as queixas contra policiais em algumas cidades, embora ainda faltem estudos no interior do país."',
      passos: [
        '"Câmeras reduzem queixas em todo o país": extrapola, porque o texto diz algumas cidades.',
        '"Não há estudos sobre câmeras": reduz e contradiz, porque a falta é no interior.',
        '"Há localidades em que se observou queda nas queixas": é o que o texto afirma, com outras palavras.',
      ],
      conclusao: 'A terceira é a correta. "Já" pressupõe que o efeito começou a ser percebido; "embora" introduz a ressalva.',
    },
    quiz: [
      ['Em "ele voltou a investigar o caso", o pressuposto é que:', ['Desistiu do caso', 'Já o havia investigado', 'O caso foi resolvido', 'Ele é o chefe'], 1, 'A expressão "voltou a" indica repetição.'],
      ['A autoridade que confirma um ato anterior:', ['Retifica', 'Ratifica', 'Infringe', 'Imerge'], 1, 'Ratificar é confirmar.'],
    ],
  }),
  aula({
    id: 'port-tipologia-figuras-funcoes-linguagem',
    titulo: 'Tipos e Gêneros Textuais, Funções e Figuras de Linguagem',
    subtitulo: 'Narração, descrição, dissertação, injunção, metáfora, metonímia, discurso direto e indireto e variação',
    disciplina: 'portugues',
    base: [
      'Tipos: narrativo, descritivo, expositivo, argumentativo e injuntivo; gêneros são ilimitados (notícia, ofício, boletim, crônica)',
      'Jakobson: funções referencial, emotiva, conativa, fática, metalinguística e poética',
      'Figuras: metáfora, comparação, metonímia, ironia, hipérbole, eufemismo, prosopopeia e outras',
    ],
    resumo:
      'Tipo é a estrutura; gênero é o texto que existe na vida real. Um boletim de ocorrência é gênero e mistura narração e descrição. Para figuras, pergunte se há comparação, troca, exagero ou suavização. Para funções, pergunte em qual elemento da comunicação está o foco.',
    secoes: [
      [
        'Tipos e gêneros',
        'Narrativo: fatos em sequência, personagens, tempo e espaço, verbos de ação no passado. Descritivo: características, verbos de estado, sem passagem de tempo. Expositivo: explica sem defender opinião. Argumentativo: defende tese com argumentos. Injuntivo: orienta o que fazer, com imperativo ou infinitivo, como manual, receita e edital. Gêneros mudam com a sociedade: e-mail, notícia, editorial, crônica, ofício, relatório.',
        ['Editorial é argumentativo; notícia é predominantemente narrativa e referencial.', 'O predomínio decide o tipo: quase todo texto mistura.'],
      ],
      [
        'Funções da linguagem',
        'Referencial: foco no assunto, linguagem objetiva. Emotiva: foco em quem fala, primeira pessoa, opinião. Conativa ou apelativa: foco em quem ouve, imperativo, publicidade. Fática: testa ou mantém o contato ("alô", "entendeu?"). Metalinguística: a língua fala da língua, como dicionário e gramática. Poética: foco na forma da mensagem, com som, ritmo e jogo de palavras.',
        ['Boletim de ocorrência: referencial. Campanha de trânsito: conativa.'],
      ],
      [
        'Figuras de palavra e de pensamento',
        'Comparação usa conectivo ("como"); metáfora compara sem conectivo. Metonímia troca por relação real: autor pela obra, continente pelo conteúdo, parte pelo todo. Catacrese é metáfora gasta ("pé da mesa"). Sinestesia mistura sentidos. Antítese opõe ideias; paradoxo junta ideias que se excluem no mesmo ser. Hipérbole exagera; eufemismo suaviza; ironia inverte; prosopopeia dá ação humana a coisa ou animal; gradação ordena em crescendo ou decrescendo.',
        ['"Li Machado": metonímia. "Seus olhos são faróis": metáfora. "Olhos como faróis": comparação.'],
      ],
      [
        'Figuras de construção e som',
        'Elipse omite termo que se percebe; zeugma omite termo já dito. Polissíndeto repete conjunção; assíndeto a elimina. Anáfora repete a palavra no início de versos ou frases. Pleonasmo reforça uma ideia; quando não acrescenta nada, é vício ("subir para cima"). Hipérbato inverte a ordem. Silepse concorda com a ideia, e não com a palavra ("os brasileiros somos"). Aliteração repete consoantes; assonância, vogais; onomatopeia imita som.',
        ['Vícios: ambiguidade, cacofonia, barbarismo, solecismo e pleonasmo vicioso.'],
      ],
      [
        'Discurso e variação',
        'Direto reproduz a fala, com travessão ou aspas. Indireto conta o que foi dito, com verbo de dizer e "que": o presente vira imperfeito, o perfeito vira mais-que-perfeito, o futuro do presente vira futuro do pretérito, "hoje" vira "naquele dia" e "aqui" vira "ali". Indireto livre mistura a voz do narrador com a do personagem. A variação pode ser regional, social, histórica ou de situação; a norma-padrão é uma das variedades, exigida em situação formal.',
        ['"Vou sair", disse ele, passa a: ele disse que ia sair.'],
      ],
    ],
    tabela: {
      titulo: 'Funções da linguagem pelo foco',
      colunas: ['Função', 'Foco', 'Exemplo'],
      linhas: [
        ['Referencial', 'Assunto', 'Notícia'],
        ['Emotiva', 'Quem fala', 'Diário'],
        ['Conativa', 'Quem ouve', 'Propaganda'],
        ['Fática', 'Canal', '"Alô, está ouvindo?"'],
        ['Metalinguística', 'Código', 'Dicionário'],
        ['Poética', 'Mensagem', 'Poema'],
      ],
    },
    mnemonicos: [
      ['NaDEIA', 'NArrar, Descrever, Expor, Injungir (instruir) e Argumentar', 'Os cinco tipos textuais.'],
      ['Tem COMO, é COMparação', 'Com conectivo, comparação; sem, metáfora', 'Resolve a dupla mais cobrada.'],
    ],
    dicas: [
      'Imperativo dirigido ao leitor: injuntivo e conativo.',
      'Relação real entre os termos: metonímia. Semelhança: metáfora.',
    ],
    pegadinhas: [
      ['Paradoxo junta contrários no mesmo ser.', 'Chamar de antítese toda oposição.'],
      ['Crônica é gênero, não tipo.', 'Tratar gênero como tipo textual.'],
      ['Eufemismo suaviza.', 'Confundir com ironia.'],
    ],
    armadilha: 'A questão pede "predominância". Um parágrafo descritivo dentro de uma narrativa não muda o tipo do texto.',
    exemplo: {
      titulo: 'Trecho de relatório',
      cenario: '"Às 22h, a equipe chegou ao local. O portão estava aberto e a sala, escura. Um homem de camisa azul correu para o quintal."',
      passos: [
        'Há ações em sequência no tempo: chegou, correu.',
        'Há trechos descritivos: portão aberto, sala escura.',
        'O foco está nos fatos, com linguagem objetiva.',
      ],
      conclusao: 'Tipo predominante: narrativo, com passagens descritivas. Função: referencial.',
    },
    quiz: [
      ['"Bebi dois copos" é exemplo de:', ['Metáfora', 'Metonímia', 'Hipérbole', 'Catacrese'], 1, 'O continente pelo conteúdo.'],
      ['Manual de instruções é texto:', ['Narrativo', 'Injuntivo', 'Argumentativo', 'Descritivo'], 1, 'Orienta o que fazer.'],
    ],
  }),
];

export const AULAS_INFORMATICA: TopicoTeoriaItem[] = [
  aula({
    id: 'inf-hardware-memorias-armazenamento',
    titulo: 'Hardware: Processador, Memórias, Armazenamento e Periféricos',
    subtitulo: 'CPU, RAM, ROM, cache, SSD, unidades de medida, portas, backup e BIOS/UEFI',
    disciplina: 'informatica',
    base: [
      'Arquitetura de von Neumann: processador, memória, entrada e saída',
      'Hierarquia: registradores, cache, RAM, SSD ou HD e nuvem',
      'Sistema binário: 1 byte tem 8 bits; múltiplos de 1.024 (KiB) ou 1.000 (KB)',
    ],
    resumo:
      'Quanto mais perto do processador, mais rápida, mais cara e menor é a memória. RAM perde os dados sem energia; SSD, HD e ROM não. A banca costuma narrar um problema de lentidão e pedir a peça responsável.',
    secoes: [
      [
        'Processador',
        'A CPU busca, decodifica e executa instruções. A unidade de controle coordena; a unidade lógica e aritmética calcula; os registradores guardam dados imediatos. Frequência (GHz) mede ciclos por segundo; núcleos permitem executar tarefas ao mesmo tempo. Processador de 64 bits endereça mais memória e roda programas de 32 bits na maioria dos sistemas. A GPU faz cálculos gráficos e paralelos.',
        ['Mais GHz não significa sempre mais desempenho: núcleos, cache e arquitetura contam.'],
      ],
      [
        'Memórias',
        'RAM: volátil, de leitura e escrita, guarda programas em uso. ROM: não volátil, guarda o programa de inicialização. Cache: volátil, muito rápida, dentro do processador, em níveis L1, L2 e L3. Memória virtual: espaço do disco usado como extensão da RAM; é bem mais lenta. Flash é não volátil e regravável, usada em pendrive, cartão e SSD.',
        ['DRAM precisa de atualização constante; SRAM, usada na cache, não.', 'Falta de RAM faz o sistema usar o disco e ficar lento.'],
      ],
      [
        'Armazenamento',
        'HD usa discos magnéticos e partes móveis. SSD usa memória flash, sem partes móveis, mais rápido, silencioso e resistente a impacto. Interfaces: SATA e NVMe, esta mais rápida. RAID 0 divide os dados e ganha velocidade, sem proteção; RAID 1 espelha; RAID 5 distribui paridade e exige três discos. Fragmentação atrapalha HD; em SSD não se desfragmenta, usa-se o comando TRIM.',
        ['RAID não substitui backup.', 'Formatação rápida não apaga os dados de forma segura.'],
      ],
      [
        'Unidades, portas e periféricos',
        'Ordem: bit, byte, KB, MB, GB, TB, PB. Velocidade de rede é em bits por segundo (Mb/s); arquivo, em bytes (MB). Portas: USB (dados e energia), HDMI e DisplayPort (vídeo e áudio), RJ-45 (rede). Entrada: teclado, mouse, scanner, microfone. Saída: monitor, impressora comum, caixa de som. Entrada e saída: tela sensível ao toque, multifuncional e placa de rede. Driver é o programa que faz o sistema conversar com o dispositivo.',
        ['Internet de 100 Mb/s baixa, no máximo, 12,5 MB por segundo.'],
      ],
      [
        'Inicialização',
        'Ao ligar, o firmware (BIOS ou UEFI) testa os componentes (POST) e procura o sistema operacional. UEFI é o sucessor da BIOS: aceita discos maiores, com GPT, e inicialização segura. Firmware é programa gravado no equipamento. Software básico inclui o sistema operacional; aplicativo atende o usuário; utilitário faz manutenção.',
        ['Secure Boot impede carregar sistema com assinatura inválida.'],
      ],
    ],
    tabela: {
      titulo: 'Memórias comparadas',
      colunas: ['Memória', 'Perde sem energia?', 'Velocidade', 'Uso'],
      linhas: [
        ['Cache', 'Sim', 'Muito alta', 'Dados mais usados pela CPU'],
        ['RAM', 'Sim', 'Alta', 'Programas abertos'],
        ['SSD', 'Não', 'Média', 'Arquivos e sistema'],
        ['HD', 'Não', 'Baixa', 'Grande volume'],
        ['ROM', 'Não', 'Varia', 'Inicialização'],
      ],
    },
    mnemonicos: [
      ['RAM: Rápida, mAs Morre', 'Volátil', 'Sem energia, o conteúdo se perde.'],
      ['Divida por 8', 'De megabits para megabytes', 'Internet em Mb/s, arquivo em MB.'],
    ],
    dicas: [
      'Computador lento com muitos programas abertos: falta RAM. Demora para ligar e abrir arquivos: disco.',
      '"b" minúsculo é bit; "B" maiúsculo é byte.',
    ],
    pegadinhas: [
      ['SSD não tem parte móvel.', 'Dizer que usa discos giratórios.'],
      ['Memória virtual usa o disco.', 'Confundir com memória cache.'],
      ['RAID 0 não protege dados.', 'Afirmar que todo RAID traz redundância.'],
    ],
    armadilha: '"Memória principal" é a RAM; "memória secundária" ou "de massa" é o disco. Quem lê depressa troca as duas.',
    exemplo: {
      titulo: 'Computador da delegacia',
      cenario: 'A máquina tem 4 GB de RAM e HD. Com o sistema, o navegador e um editor abertos, tudo trava e a luz do disco não para de piscar.',
      passos: [
        'Pouca RAM para os programas abertos.',
        'O sistema passa a usar memória virtual no HD, que é lento.',
        'Aumentar a RAM resolve a causa; trocar o HD por SSD reduz o impacto.',
      ],
      conclusao: 'A primeira medida é ampliar a RAM; a segunda, instalar SSD.',
    },
    quiz: [
      ['É volátil:', ['SSD', 'ROM', 'RAM', 'Pendrive'], 2, 'Perde os dados sem energia.'],
      ['Conexão de 80 Mb/s transfere, por segundo, até:', ['8 MB', '10 MB', '80 MB', '640 MB'], 1, '80 dividido por 8.'],
    ],
  }),
  aula({
    id: 'inf-word-powerpoint-writer',
    titulo: 'Editores de Texto e Apresentações: Word, Writer, PowerPoint e Impress',
    subtitulo: 'Estilos, quebras, seções, mala direta, revisão, mestre de slides, atalhos e formatos',
    disciplina: 'informatica',
    base: [
      'Microsoft 365: guias Página Inicial, Inserir, Layout, Referências, Correspondências, Revisão e Exibição',
      'LibreOffice: formatos abertos ODT, ODS e ODP',
      'Formatos: DOCX, DOTX (modelo), PPTX, PPSX (abre em apresentação) e PDF',
    ],
    resumo:
      'As bancas pedem onde fica o comando e o que ele faz. Guarde por lógica: o que se insere está em Inserir; margens e colunas, em Layout; sumário e notas, em Referências; mala direta, em Correspondências; controlar alterações, em Revisão.',
    secoes: [
      [
        'Formatação e estilos',
        'Estilo guarda um conjunto de formatações; os de Título alimentam o sumário automático. O pincel copia formatação. Recuo afasta o parágrafo da margem; espaçamento separa linhas e parágrafos. Alinhamentos: esquerda, centralizar, direita e justificar. Marcas de parágrafo mostram espaços, tabulações e quebras. Clique duplo seleciona a palavra; triplo, o parágrafo.',
        ['Sumário automático depende dos estilos de título, e não do tamanho da letra.'],
      ],
      [
        'Quebras, seções e páginas',
        'Quebra de página começa nova página (Ctrl+Enter). Quebra de seção permite mudar orientação, margens, colunas, cabeçalho e numeração só em parte do documento. Cabeçalho e rodapé repetem conteúdo; podem ser diferentes na primeira página ou em páginas pares e ímpares, e o vínculo com a seção anterior pode ser desligado.',
        ['Uma única página em paisagem no meio do texto pede duas quebras de seção.'],
      ],
      [
        'Referências, revisão e mala direta',
        'Referências: sumário, nota de rodapé (fim da página), nota de fim (fim do documento ou seção), citações, legendas e índice. Revisão: ortografia, comentários, Controlar Alterações (registra o que mudou e permite aceitar ou rejeitar), comparar e restringir edição. Mala direta une um documento principal a uma lista de dados para gerar cartas, etiquetas e e-mails.',
        ['Comentário não altera o texto; alteração controlada, sim, até ser aceita ou rejeitada.'],
      ],
      [
        'Apresentações',
        'O slide mestre define fontes, cores e logotipo de todos os slides. Transição é o efeito na troca de slides; animação é o efeito em objetos do slide. F5 inicia do começo; Shift+F5, do slide atual. Modo do Apresentador mostra anotações só para quem apresenta. PPSX abre direto em apresentação. Classificação de slides facilita reordenar.',
        ['Slide oculto não aparece na apresentação, mas continua no arquivo.'],
      ],
      [
        'Atalhos e diferenças',
        'No Word em português: Ctrl+N negrito, Ctrl+I itálico, Ctrl+S sublinhado, Ctrl+B salvar, Ctrl+T selecionar tudo, Ctrl+L localizar, Ctrl+U substituir, Ctrl+O novo e Ctrl+A abrir. No LibreOffice Writer em português: Ctrl+B negrito, Ctrl+S salvar, Ctrl+A selecionar tudo e Ctrl+N novo. O Word abre ODT e o Writer abre DOCX, com possível diferença de formatação. Copiar é Ctrl+C, colar é Ctrl+V, desfazer é Ctrl+Z em ambos.',
        ['O Word abre e edita PDF, convertendo o conteúdo.', 'Coautoria exige arquivo na nuvem, no OneDrive ou SharePoint.'],
      ],
    ],
    tabela: {
      titulo: 'Atalhos que se invertem',
      colunas: ['Ação', 'Word (português)', 'Writer (português)'],
      linhas: [
        ['Negrito', 'Ctrl+N', 'Ctrl+B'],
        ['Salvar', 'Ctrl+B', 'Ctrl+S'],
        ['Sublinhado', 'Ctrl+S', 'Ctrl+U'],
        ['Selecionar tudo', 'Ctrl+T', 'Ctrl+A'],
        ['Abrir', 'Ctrl+A', 'Ctrl+O'],
      ],
    },
    mnemonicos: [
      ['Word fala português; Writer fala inglês', 'N de Negrito e T de Tudo; B de Bold e A de All', 'Lógica dos atalhos.'],
      ['TRANSição TRANSfere de slide', 'Animação mexe com objeto', 'Diferença mais cobrada em apresentações.'],
    ],
    dicas: [
      'Mudou só uma parte do documento? A resposta passa por quebra de seção.',
      'Logotipo em todos os slides: mestre.',
    ],
    pegadinhas: [
      ['Nota de fim fica no final do documento ou da seção.', 'Trocar por nota de rodapé.'],
      ['Transição é entre slides.', 'Chamar de transição o efeito de um texto.'],
      ['Shift+F5 inicia do slide atual.', 'Atribuir isso a F5.'],
    ],
    armadilha: 'Ctrl+B salva no Word em português e aplica negrito no Writer. A questão diz qual programa: leia antes de responder.',
    exemplo: {
      titulo: 'Relatório com planilha larga',
      cenario: 'Relatório de 20 páginas em retrato precisa de uma tabela na horizontal só na página 12.',
      passos: [
        'Inserir quebra de seção antes e depois da página 12.',
        'Mudar a orientação apenas da seção do meio.',
        'Conferir se o rodapé continua a numeração.',
      ],
      conclusao: 'A orientação muda só naquela página; quebra de página simples não faria isso.',
    },
    quiz: [
      ['Para gerar cartas iguais com nomes diferentes, usa-se:', ['Slide mestre', 'Mala direta', 'Sumário', 'Macro de seção'], 1, 'Guia Correspondências.'],
      ['Repetir o logotipo em todos os slides, com uma só edição:', ['Transição', 'Slide mestre', 'Animação', 'Classificação'], 1, 'Alteração no mestre vale para todos.'],
    ],
  }),
  aula({
    id: 'inf-internet-busca-software-livre-ia',
    titulo: 'Internet, Buscas, Software Livre e Inteligência Artificial',
    subtitulo: 'Operadores do Google, cookies, navegação anônima, licenças, dado e informação, IA generativa e deepfake',
    disciplina: 'informatica',
    base: [
      'Lei 12.965/2014: Marco Civil da Internet; guarda de registros de conexão por 1 ano e de aplicação por 6 meses',
      'Licenças: GPL, LGPL, BSD, MIT e domínio público; as quatro liberdades do software livre',
      'Lei 13.709/2018 (LGPD): tratamento de dados pessoais, inclusive decisões automatizadas',
    ],
    resumo:
      'Busca boa usa operadores. Navegação anônima apaga o rastro no computador, não na rede. Software livre fala de liberdade, não de preço. Sobre inteligência artificial, as provas recentes cobram conceitos: aprendizado de máquina, modelos generativos, alucinação, viés e conteúdo falso.',
    secoes: [
      [
        'Operadores de busca',
        'Aspas procuram a expressão exata. Sinal de menos exclui termo. "site:" limita a um domínio. "filetype:" limita ao formato. "intitle:" busca no título. "OR" aceita um ou outro. Asterisco substitui palavra desconhecida. Dois pontos finais indicam intervalo de números. O sinal de menos vai colado à palavra excluída, e o operador vai colado ao valor.',
        ['Exemplo: "polícia civil" edital site:gov.br filetype:pdf -estágio.'],
      ],
      [
        'Navegação e privacidade',
        'URL traz protocolo, domínio e caminho. Cookies guardam dados de sessão e preferências; não são vírus. Cache guarda cópias de páginas para abrir mais rápido. A navegação anônima não salva histórico, cookies nem formulários no aparelho, mas o provedor, a empresa e o site continuam vendo o acesso; downloads e favoritos permanecem. Deep web é o que os buscadores não indexam; dark web exige programa próprio, como o Tor.',
        ['HTTPS indica conexão cifrada, e não que o site é honesto.', 'O navegador sincroniza dados quando há conta conectada.'],
      ],
      [
        'Software livre e licenças',
        'As quatro liberdades: executar, estudar e modificar, redistribuir e distribuir versões modificadas. Pode ser vendido. GPL exige que a versão modificada distribuída mantenha a mesma licença (copyleft). LGPL permite ligar biblioteca livre a programa proprietário. BSD e MIT são permissivas. Freeware é grátis, mas fechado. Shareware é teste. Código aberto permite ver o código. Licença proprietária restringe uso, cópia e mudança.',
        ['Gratuito não é sinônimo de livre.', 'Linux é núcleo livre; Ubuntu, Debian e Fedora são distribuições.'],
      ],
      [
        'Dado, informação e conhecimento',
        'Dado é registro bruto ("38"). Informação é o dado com contexto ("38 °C de temperatura do paciente"). Conhecimento é a informação interpretada por experiência ("está com febre; precisa de avaliação"). Dado estruturado tem formato fixo, como tabela; não estruturado, não, como vídeo e texto; semiestruturado tem marcas, como XML e JSON. Big data se descreve por volume, velocidade, variedade, veracidade e valor.',
        ['Planilha de ocorrências: dados estruturados. Relato em áudio: não estruturado.'],
      ],
      [
        'Inteligência artificial',
        'Aprendizado de máquina encontra padrões em dados: supervisionado usa exemplos rotulados; não supervisionado agrupa sem rótulo; por reforço aprende com recompensa. Redes profundas têm muitas camadas. IA generativa cria texto, imagem, áudio e vídeo; modelos de linguagem preveem a próxima palavra e podem inventar resposta falsa (alucinação). Viés nos dados gera decisão injusta, como em reconhecimento facial. Deepfake é imagem, voz ou vídeo falsificado por IA. Resultado de IA precisa de conferência humana e de cuidado com dados sigilosos.',
        ['Classificar e-mails como spam com exemplos marcados: supervisionado.', 'A LGPD garante revisão de decisão tomada só por tratamento automatizado.'],
      ],
    ],
    tabela: {
      titulo: 'Tipos de licença',
      colunas: ['Tipo', 'Grátis?', 'Código aberto?', 'Exemplo'],
      linhas: [
        ['Livre (GPL)', 'Em geral, mas pode ser vendido', 'Sim', 'LibreOffice, Linux'],
        ['Freeware', 'Sim', 'Não', 'Leitores de PDF gratuitos'],
        ['Shareware', 'Por tempo ou com limite', 'Não', 'Versões de teste'],
        ['Proprietário', 'Não', 'Não', 'Microsoft Office'],
      ],
    },
    mnemonicos: [
      ['E-E-R-D', 'Executar, Estudar, Redistribuir e Distribuir modificado', 'Quatro liberdades do software livre.'],
      ['5 V', 'Volume, Velocidade, Variedade, Veracidade e Valor', 'Características do big data.'],
    ],
    dicas: [
      'Navegação anônima protege de quem usa o mesmo computador, e só.',
      'Todo sistema de IA pode errar com segurança: confira na fonte.',
    ],
    pegadinhas: [
      ['Software livre pode ser pago.', 'Igualar livre a gratuito.'],
      ['Cookie não é código malicioso.', 'Classificá-lo como vírus.'],
      ['HTTPS cifra o tráfego.', 'Garantir que o site é confiável.'],
    ],
    armadilha: 'Site falso também pode ter HTTPS e cadeado. Confira o domínio: "gov.br.exemplo.com" pertence a exemplo.com.',
    exemplo: {
      titulo: 'Achar o edital oficial',
      cenario: 'Você quer o edital em PDF, só em sites do governo, sem resultados de estágio.',
      passos: [
        'Expressão exata entre aspas: "polícia penal".',
        'Domínio: site:gov.br.',
        'Formato: filetype:pdf.',
        'Exclusão: -estágio.',
      ],
      conclusao: 'Busca final: "polícia penal" edital site:gov.br filetype:pdf -estágio.',
    },
    quiz: [
      ['Para excluir uma palavra da busca, usa-se:', ['Aspas', 'Sinal de menos', 'Asterisco', 'site:'], 1, 'Colado à palavra.'],
      ['Resposta falsa apresentada como verdadeira por um modelo de linguagem é chamada de:', ['Deepfake', 'Alucinação', 'Phishing', 'Cache'], 1, 'Exige verificação humana.'],
    ],
  }),
];
