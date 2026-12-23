import type { ProvaDiscursivaCaso } from './discursivas';

type Aspecto = [aspecto: string, pontos: number, descricao: string];

const FORMATO_PCTO = 'Redação no formato do edital de 2026: até 15 linhas, 20 pontos, mínimo de 10.';
const FORMATO_PCMA = 'Redação no formato do edital de 2026: até 30 linhas, 20 pontos, mínimo de 10.';

const FORMATO_SEAP = 'Redação no formato do edital de 2026 (Inspetor e Monitor): até 30 linhas, 10 pontos, mínimo de 5. Até 0,50 ponto vale a apresentação e a estrutura do texto.';

const caso = (concursoId: string, formato: string, linhas: number, prefixo: string, para?: string[]) =>
  (n: string, titulo: string, situacao: string, aspectos: Aspecto[], padrao: string, dicas: string[]): ProvaDiscursivaCaso => ({
    id: `discursiva-${prefixo}-${n}`,
    concursoId,
    ...(para && { para }),
    titulo,
    contextoCasoPratico: `${formato}\n\n${situacao}`,
    perguntaComando: `Redija um texto dissertativo de até ${linhas} linhas e aborde, necessariamente:\n${aspectos.filter((a) => a !== APRESENTACAO).map(([a], i) => `${i + 1}. ${a}`).join(';\n')}.`,
    padraoRespostaOficial: padrao,
    criteriosAvaliacao: aspectos.map(([criterio, pesoMaximo, descricao]) => ({ criterio, pesoMaximo, descricao })),
    dicasRedacaoBanca: dicas,
  });

const pcto = caso('pcto-investigador', FORMATO_PCTO, 15, 'pcto');
const pcma = caso('pcma-investigador', FORMATO_PCMA, 30, 'pcma-red');
const seap = caso('pp-ma', FORMATO_SEAP, 30, 'ppma', ['ma-monitor-ressocializacao']);

const DESCONTO = 'A nota é NC − (4 × NE ÷ TL). Em 15 linhas, cada erro de português custa cerca de 0,27 ponto: guarde dois minutos para revisar.';

const DESCONTO_SEAP = 'A nota é NC − (2 × NE ÷ TL). Em 30 linhas, cada erro de português custa cerca de 0,07 ponto. Texto mais curto aumenta esse custo.';
const APRESENTACAO: Aspecto = ['apresentação e estrutura do texto', 0.5, 'Letra legível, margens respeitadas, parágrafos marcados e ideias em ordem.'];

/** Casos escritos para treino, com as leis conferidas nos textos do app. Só os marcados como “tema oficial” caíram em prova. */
export const CASOS_DISCURSIVOS_POLICIAIS: ProvaDiscursivaCaso[] = [
  pcto('01', 'PC-TO: oficial investigador e cadeia de custódia do celular apreendido',
    'Em diligência em Palmas, um oficial investigador encontra um celular no local de um furto mediante fraude eletrônica. Um colega afirma que só o antigo escrivão poderia cuidar do aparelho e sugere guardá-lo no bolso até a delegacia.',
    [
      ['o cargo de oficial investigador depois da Lei Estadual nº 4.653/2025', 6, 'Dizer que o cargo reuniu os de agente e de escrivão, extintos pela lei estadual, na linha da Lei nº 14.735/2023.'],
      ['o início da cadeia de custódia e o dever de quem reconhece o vestígio', 7, 'Citar a preservação do local ou a detecção do vestígio e o dever de preservar de quem o reconhece (CPP, art. 158-A, §§ 1º e 2º).'],
      ['os cuidados com o vestígio digital', 7, 'Mencionar isolamento da rede, embalagem individual lacrada, registro de cada etapa e cálculo do hash na extração.'],
    ],
    'A Lei Estadual nº 4.653/2025 reuniu os cargos de agente e de escrivão no de oficial investigador, na linha da Lei nº 14.735/2023. Por isso, investigar e documentar a investigação cabem ao mesmo cargo, e a objeção do colega não procede.\nA cadeia de custódia começa com a preservação do local ou com o ato em que se detecta o vestígio. Quem o reconhece como de interesse para a perícia fica responsável por sua preservação, conforme o art. 158-A do CPP. Guardar o aparelho no bolso rompe esse registro.\nO celular deve ser isolado da rede, descrito, colocado em embalagem individual lacrada e encaminhado com o registro de quem o manuseou. Na extração, calcula-se o hash, que permite provar que os dados não mudaram. Assim, a prova chega íntegra ao processo.',
    ['Três aspectos em 15 linhas: um parágrafo de quatro ou cinco linhas para cada um.', DESCONTO]),
  pcto('02', 'PC-TO: entrada em domicílio sem mandado e crime permanente',
    'Em Araguaína, uma equipe recebe denúncia anônima de que há drogas em uma casa. Às 23 horas, sem campana nem mandado, um policial propõe entrar, porque o tráfico é crime permanente.',
    [
      ['a licitude da entrada, conforme a Constituição e o Tema 280 do STF', 8, 'Exigir fundadas razões anteriores à entrada, justificadas depois, e afastar a denúncia anônima isolada.'],
      ['a validade das provas obtidas', 6, 'Apontar a ilicitude das provas e das derivadas, com desentranhamento (CPP, art. 157).'],
      ['o horário para cumprir mandado de busca domiciliar', 6, 'Citar o período diurno da Constituição e o crime de cumprir mandado após 21h ou antes das 5h (Lei nº 13.869/2019, art. 22).'],
    ],
    'A entrada seria ilícita. A Constituição admite o ingresso sem mandado em flagrante, a qualquer hora, mas o STF decidiu, no Tema 280, que isso exige fundadas razões, anteriores à entrada e justificadas depois. A denúncia anônima, sem nenhuma verificação, não basta, mesmo no crime permanente.\nEm consequência, as drogas apreendidas e as provas delas derivadas seriam ilícitas e deveriam ser retiradas do processo, segundo o art. 157 do CPP.\nO caminho correto é apurar a denúncia, reunir elementos e representar pelo mandado. A Constituição autoriza cumpri-lo durante o dia. A Lei nº 13.869/2019 pune como abuso de autoridade a busca domiciliar feita após as 21 horas ou antes das 5 horas. Respeitar o domicílio, portanto, também protege a investigação.',
    ['Comece pela conclusão: “A entrada seria ilícita”. A banca corrige o conteúdo, e não o suspense.', DESCONTO]),
  pcto('03', 'PC-TO: algemas, exposição do preso e processo disciplinar',
    'Em Gurupi, um oficial investigador algema um preso que não resistiu e o obriga, sob ameaça, a posar para fotos. Diante da repercussão, um superior propõe demitir o servidor de imediato.',
    [
      ['o uso de algemas segundo a Súmula Vinculante nº 11', 7, 'Indicar resistência, receio de fuga ou perigo, com justificativa escrita.'],
      ['a consequência penal da exposição do preso', 6, 'Reconhecer o abuso de autoridade do art. 13 da Lei nº 13.869/2019, presente a finalidade exigida na lei.'],
      ['a impossibilidade de punição sem processo na Lei Estadual nº 3.461/2019', 7, 'Exigir apuração com contraditório e ampla defesa e admitir medidas cautelares da Corregedoria.'],
    ],
    'O uso das algemas foi irregular. A Súmula Vinculante nº 11 só o admite em caso de resistência, fundado receio de fuga ou perigo à integridade física, com justificativa por escrito. O preso não resistiu, e nada foi justificado.\nObrigar o preso, sob ameaça, a exibir-se à curiosidade pública é conduta prevista no art. 13 da Lei nº 13.869/2019. Há crime se presente a finalidade exigida pela lei, como prejudicar alguém ou satisfazer interesse pessoal.\nA demissão imediata, porém, é inválida. A Lei Estadual nº 3.461/2019 exige processo disciplinar, com contraditório e ampla defesa. Enquanto apura o fato, o corregedor-geral pode afastar o servidor por até 60 dias, prorrogáveis por igual período, sem prejuízo do subsídio. A resposta ao abuso precisa seguir a lei que o abuso violou.',
    ['Separe as esferas: penal, disciplinar e processual. Elas são independentes.', DESCONTO]),
  pcto('04', 'PC-TO: rodovias, agronegócio e furto de cargas no Tocantins',
    'O Tocantins é cortado pela BR-153 e pela Ferrovia Norte-Sul e integra o Matopiba, fronteira agrícola que reúne áreas de Maranhão, Tocantins, Piauí e Bahia. O fluxo de cargas atrai grupos especializados em furto e receptação.',
    [
      ['a importância da localização do Tocantins para o escoamento da produção', 6, 'Relacionar BR-153, Ferrovia Norte-Sul e produção de grãos.'],
      ['os efeitos desse fluxo sobre a criminalidade', 7, 'Citar furto e roubo de cargas, receptação e crimes ambientais, sem afirmar números.'],
      ['a atuação integrada da Polícia Civil', 7, 'Propor troca de informações, investigação da receptação e trabalho conjunto no Susp (Lei nº 13.675/2018).'],
    ],
    'O Tocantins liga o Centro-Oeste ao Norte do país. A BR-153 e a Ferrovia Norte-Sul escoam a produção de grãos do estado e de áreas vizinhas do Matopiba, o que gera emprego e renda em cidades como Araguaína e Gurupi.\nO mesmo fluxo cria oportunidades para o crime. Cargas valiosas em longos trechos de estrada atraem furto e roubo, que só dão lucro porque há quem compre. A abertura de novas áreas também pressiona o Cerrado e favorece crimes ambientais.\nPor isso, a Polícia Civil deve investigar o receptador, e não apenas o autor do furto. O Sistema Único de Segurança Pública, da Lei nº 13.675/2018, permite cruzar dados com a Polícia Militar, a PRF e outros estados. Seguir a carga e o dinheiro é o que desfaz o grupo.',
    ['Em tema regional, não invente estatística. Um dado errado enfraquece o texto; uma relação bem explicada o sustenta.', DESCONTO]),
  pcto('05', 'PC-TO: golpe da falsa central e preservação dos registros',
    'Moradora de Porto Nacional transfere R$ 12 mil depois de ligação de um falso funcionário do banco. Ela registra a ocorrência no mesmo dia, com o número do telefone e o comprovante.',
    [
      ['o enquadramento penal da conduta', 7, 'Reconhecer a fraude eletrônica do art. 171, § 2º-A, do CP e distinguir do furto mediante fraude.'],
      ['as primeiras providências da investigação', 7, 'Comunicar o banco, preservar mensagens e comprovantes e identificar contas e linhas.'],
      ['os limites para obter registros de conexão', 6, 'Permitir pedido de guarda cautelar e exigir ordem judicial para a entrega (Lei nº 12.965/2014).'],
    ],
    'A conduta é estelionato por fraude eletrônica, do art. 171, § 2º-A, do Código Penal, com pena de reclusão de quatro a oito anos. A própria vítima fez a transferência, enganada por contato telefônico. Se o dinheiro tivesse sido retirado sem a sua participação, por programa malicioso, haveria furto mediante fraude.\nO tempo é decisivo. A equipe deve orientar a vítima a avisar o banco, para tentar bloquear o valor, guardar o comprovante e o registro da chamada e identificar a conta de destino e a linha usada.\nPara chegar ao autor, podem ser necessários registros de conexão. O Marco Civil permite à autoridade policial requerer que o provedor os conserve, mas a entrega depende de ordem judicial, a ser pedida em até 60 dias. Agir rápido e dentro da lei preserva a prova e o dinheiro.',
    ['Estelionato: a vítima entrega. Furto: o agente retira. Diga isso em uma linha.', DESCONTO]),
  pcto('06', 'PC-TO: atendimento à mulher em situação de violência',
    'Em município que não é sede de comarca, uma mulher chega à delegacia com lesões e diz que o companheiro a ameaçou de morte e está em casa com os filhos. O delegado está em outra cidade.',
    [
      ['o atendimento devido à vítima', 7, 'Citar proteção, encaminhamento à saúde e ao IML, transporte, informação de direitos e não revitimização.'],
      ['o afastamento imediato do agressor do lar', 8, 'Aplicar o art. 12-C da Lei nº 11.340/2006 e a comunicação ao juiz em até 24 horas.'],
      ['o registro e as provas', 5, 'Citar boletim, oitiva, exame de corpo de delito e remessa do pedido de medidas em 48 horas.'],
    ],
    'A Lei nº 11.340/2006 obriga a polícia a proteger a vítima, encaminhá-la ao serviço de saúde e ao IML, oferecer transporte para local seguro, se houver risco, e informar seus direitos. A oitiva deve ocorrer sem contato com o agressor e sem perguntas repetidas sobre a vida privada.\nHá risco à vida da mulher e dos filhos. O art. 12-C permite afastar o agressor do lar de imediato. Como o município não é sede de comarca e não há delegado disponível, o próprio policial pode fazê-lo. O juiz deve ser comunicado em até 24 horas e decide em igual prazo.\nAo mesmo tempo, registram-se a ocorrência e as declarações, providencia-se o exame de corpo de delito e remete-se ao juiz, em 48 horas, o pedido de medidas protetivas. A rapidez, nesse caso, salva vidas.',
    ['Não troque os prazos: 24 horas para comunicar o afastamento; 48 horas para remeter o pedido da ofendida.', DESCONTO]),
  pcto('07', 'PC-TO: reconhecimento de pessoa por foto única',
    'Vítima de roubo em Paraíso do Tocantins recebe, por mensagem, a foto de um suspeito e diz que “parece ser ele”. Não há outra prova. A equipe pretende representar pela prisão preventiva.',
    [
      ['o procedimento legal de reconhecimento', 8, 'Descrever o art. 226 do CPP: descrição prévia, pessoas semelhantes ao lado e auto pormenorizado.'],
      ['o valor do reconhecimento feito sem esse procedimento', 7, 'Dizer que não serve, sozinho, para condenar ou prender, segundo a jurisprudência do STJ.'],
      ['as diligências que devem ser feitas', 5, 'Citar imagens, localização autorizada, testemunhas, bens subtraídos e álibi.'],
    ],
    'O art. 226 do CPP manda que a pessoa primeiro descreva quem viu. Depois, o suspeito é colocado, se possível, ao lado de outros com ele parecidos, e o ato é registrado em auto detalhado, com duas testemunhas. Mostrar uma única foto por mensagem não cumpre nada disso e ainda induz a resposta.\nPara o STJ, essas regras são obrigatórias. O reconhecimento irregular não sustenta condenação nem prisão, sobretudo quando é o único elemento e a vítima diz apenas que “parece ser ele”.\nA equipe deve buscar provas independentes: imagens de câmeras, testemunhas, destino dos objetos roubados, dados de localização obtidos com ordem judicial e verificação do álibi. Investigar melhor evita prender um inocente e deixar o autor do roubo solto.',
    ['O erro comum é escrever só que “a foto é nula”. Mostre o procedimento certo e o que fazer agora.', DESCONTO]),
  pcto('08', 'PC-TO: uso diferenciado da força e veículo que fura bloqueio',
    'Em bloqueio montado para cumprir mandado de prisão, um carro desobedece à ordem de parada e segue. Não há sinal de arma nem de atropelamento. Um policial pergunta se deve atirar nos pneus.',
    [
      ['os princípios do uso da força', 6, 'Citar legalidade, necessidade e proporcionalidade, com arma de fogo como último recurso.'],
      ['a resposta ao caso', 8, 'Afirmar que o disparo não é legítimo sem risco de morte ou lesão (Lei nº 13.060/2014 e Decreto nº 12.341/2024).'],
      ['as providências quando a força causa ferimento ou morte', 6, 'Citar socorro, comunicação à família e relatório circunstanciado.'],
    ],
    'O uso da força obedece, entre outros, aos princípios da legalidade, da necessidade e da proporcionalidade. O policial escolhe o menor meio capaz de resolver a situação, começa pela comunicação e deixa a arma de fogo para o último recurso.\nNo caso, o disparo não é legítimo. A Lei nº 13.060/2014 e o Decreto nº 12.341/2024 proíbem atirar contra veículo que desrespeita bloqueio, salvo se o ato representar risco de morte ou lesão a agentes ou terceiros. Mirar nos pneus não muda a regra. A equipe deve anotar placa e características, avisar outras unidades e fazer o cerco.\nSe a força causar ferimento ou morte, deve haver socorro imediato, comunicação à família ou a pessoa indicada e relatório circunstanciado. O registro protege a vítima, o policial e a instituição.',
    ['Fuga, sozinha, não autoriza tiro. O que muda a resposta é o risco à vida.', DESCONTO]),

  pcma('01', 'PC-MA: golpes digitais e o papel da Polícia Civil',
    'Ligações falsas, páginas clonadas e perfis invadidos levaram para o ambiente digital crimes antes cometidos na rua. A investigação precisa de rapidez, técnica e respeito ao sigilo.',
    [
      ['os motivos que facilitam os golpes digitais', 6, 'Discutir exposição de dados, distância entre autor e vítima, contas de terceiros e pouca educação digital.'],
      ['as dificuldades da investigação', 7, 'Citar provas voláteis, atuação em vários estados e necessidade de ordem judicial para registros e conteúdo.'],
      ['as medidas de prevenção e de repressão', 7, 'Propor registro rápido, equipes capacitadas, cooperação com bancos e plataformas e educação da população.'],
    ],
    'A vida financeira passou para o celular, e o crime foi junto. O golpe digital custa pouco, alcança muitas pessoas ao mesmo tempo e dispensa o contato físico. A exposição de dados pessoais, o uso de contas de terceiros e a pressa imposta à vítima completam o cenário. Idosos e pessoas com pouca familiaridade com a tecnologia ficam mais expostos.\nInvestigar esses casos é difícil porque a prova some depressa. Mensagens são apagadas, o dinheiro passa por várias contas em minutos e o autor pode estar em outro estado. O Marco Civil da Internet permite que a polícia peça a conservação dos registros, mas a entrega depende de ordem judicial. Sem pedido rápido e bem fundamentado, perde-se a pista. Além disso, a coleta malfeita quebra a cadeia de custódia e enfraquece a acusação.\nA resposta exige três frentes. Na repressão, equipes capacitadas em prova digital e análise financeira, com cooperação entre estados, bancos e plataformas. No atendimento, registro simples e imediato, para tentar bloquear o valor. Na prevenção, campanhas claras: banco não pede senha por telefone, e urgência é sinal de golpe.\nO oficial investigador tem papel central nas três. É quem acolhe a vítima, preserva o vestígio e liga um caso ao outro. Quando a delegacia enxerga o conjunto, deixa de perseguir golpes isolados e alcança o grupo que os organiza.',
    ['Em 30 linhas, faça quatro parágrafos: contexto, dificuldades, medidas e papel do cargo.', 'Só cite número de pesquisa que você saiba de fato. Argumento bem explicado vale mais que estatística inventada.']),
  pcma('02', 'PC-MA: violência contra a mulher e investigação qualificada',
    'A Lei nº 11.340/2006 prevê atendimento policial especializado, ininterrupto e prestado por servidores capacitados. Em muitos municípios, porém, a primeira porta de entrada é a delegacia comum.',
    [
      ['a importância do primeiro atendimento', 6, 'Relacionar acolhimento, não revitimização e confiança da vítima.'],
      ['os instrumentos legais de proteção imediata', 7, 'Citar medidas protetivas, afastamento do agressor e prazos da lei.'],
      ['a contribuição da investigação para evitar novas agressões', 7, 'Discutir prova técnica, registro de reincidência, armas e integração com a rede.'],
    ],
    'O primeiro atendimento costuma decidir se a mulher seguirá com a denúncia. Quem procura a delegacia já superou medo, dependência econômica e, muitas vezes, a pressão da própria família. Ser ouvida com respeito, sem contato com o agressor e sem repetir a mesma história a vários servidores não é favor. É dever previsto na Lei nº 11.340/2006.\nA lei oferece proteção rápida. O pedido de medidas protetivas deve ser remetido ao juiz em 48 horas. Se houver risco atual ou iminente, o agressor é afastado do lar pelo juiz ou, onde não há sede de comarca, pelo delegado e, na falta dele, pelo próprio policial, com comunicação ao juiz em até 24 horas. A autoridade também verifica se o agressor tem registro de arma.\nA investigação qualificada completa a proteção. Fotografias, exame de corpo de delito, mensagens e relatos de vizinhos evitam que o caso dependa só da palavra da vítima. O registro de ocorrências anteriores mostra a escalada da violência e ajuda a avaliar o risco. A integração com saúde, assistência social e Ministério Público impede que ela volte, sem apoio, para a mesma casa.\nCombater a violência doméstica, portanto, não é só punir a última agressão. É reconhecer os sinais e agir antes da próxima. Cabe ao oficial investigador transformar o relato em prova e a prova em proteção.',
    ['Ligue a lei ao trabalho do cargo. Listar artigos sem dizer o que o policial faz não sustenta a nota de conteúdo.', 'Evite expressões que culpem a vítima, mesmo como citação.']),
  pcma('03', 'PC-MA: inteligência artificial na investigação criminal',
    'Ferramentas de inteligência artificial organizam grandes volumes de dados, transcrevem áudios e comparam rostos. Também erram, e o erro pode atingir pessoas inocentes.',
    [
      ['os ganhos do uso dessas ferramentas', 6, 'Citar triagem de dados, ligação entre casos e economia de tempo.'],
      ['os riscos para direitos fundamentais', 7, 'Discutir falso positivo, viés, sigilo e proteção de dados.'],
      ['os limites que devem orientar a polícia', 7, 'Propor conferência humana, registro do método, prova independente e ordem judicial quando exigida.'],
    ],
    'Uma investigação atual pode reunir milhares de mensagens, horas de áudio e extensas planilhas bancárias. A inteligência artificial ajuda a separar o que importa: transcreve conversas, aponta transações repetidas e encontra ligações entre casos de cidades diferentes. O tempo poupado volta para o trabalho de rua e para a análise.\nO risco está em tratar o resultado como verdade. O reconhecimento facial pode apontar a pessoa errada, sobretudo com imagem ruim ou com dados de treinamento pouco variados. Transcrições trocam palavras. Se o erro não é percebido, um inocente pode ser preso, e a presunção de inocência deixa de valer na prática. Há ainda o sigilo: dados de investigação não podem ser colocados em serviço externo sem controle.\nPor isso, a tecnologia deve indicar caminhos, nunca concluir sozinha. O resultado precisa ser conferido por servidor, confirmado por prova independente e descrito nos autos, com a ferramenta e o método usados, para que a defesa possa contestá-lo. O acesso a comunicações e a registros continua a depender de ordem judicial, por mais fácil que seja obtê-los.\nUsada assim, a inteligência artificial torna a investigação mais rápida sem torná-la menos justa. A máquina organiza; quem responde pela conclusão é o agente público.',
    ['Mostre os dois lados e feche com uma posição. Texto que só elogia ou só critica perde força.', 'Dê um exemplo concreto de erro e a conferência que o evitaria.']),
  seap('01', 'SEAP/MA 2026, tema oficial do Inspetor: o trabalho obrigatório como fator de ressocialização',
    'Tema da prova de 13/12/2026, com o espelho reescrito em resumo a partir do padrão de resposta do Cebraspe.\n\nO art. 31 da Lei de Execução Penal obriga o condenado à pena privativa de liberdade ao trabalho, na medida de suas aptidões e capacidade. Faltam vagas de trabalho nas unidades, e parte das que existem não ensina uma profissão.',
    [
      ['o trabalho como dever e direito, com finalidade educativa e de reinserção social', 4, 'Tratar dos quatro pontos do espelho: dever, direito, finalidade educativa e reinserção. Ajudam a recusa como falta grave, a remuneração e a remição de um dia por três trabalhados.'],
      ['o contraste entre qualificação e mera exploração', 3.5, 'Comparar trabalho que forma com ocupação repetitiva ou mão de obra barata e ligar o contraste à superlotação e à falta de vagas.'],
      ['o respeito aos direitos humanos na aplicação do art. 31 da LEP', 2, 'Distinguir trabalho obrigatório de trabalho forçado e citar salubridade, segurança, integridade e remuneração.'],
      APRESENTACAO,
    ],
    'O trabalho do condenado é, ao mesmo tempo, dever e direito. É dever porque a Lei de Execução Penal o impõe a quem cumpre pena privativa de liberdade e trata a recusa como falta grave. É direito porque o Estado precisa oferecê-lo, com remuneração não inferior a três quartos do salário mínimo e remição de um dia de pena a cada três trabalhados. A finalidade é educar, disciplinar e preparar a volta ao convívio social.\nNa prática, esse ideal esbarra na superlotação e na falta de vagas. Muitas atividades são repetitivas, limitam-se à manutenção da própria unidade ou servem para reduzir custos. Trabalho assim ocupa o tempo, mas não forma. Sem qualificação ligada ao mercado, o egresso sai como entrou, e a reincidência tende a se manter.\nPor fim, obrigatório não significa forçado. O preso conserva todos os direitos não atingidos pela perda da liberdade. O trabalho exige salubridade, segurança, respeito à integridade física e moral e pagamento justo, sem violência nem castigo. Só nessas condições a obrigação do art. 31 se torna instrumento de cidadania.',
    ['O primeiro aspecto vale 4 pontos: dê a ele o maior parágrafo.', 'O espelho pede a realidade carcerária no segundo aspecto. Texto só teórico perde nota ali.', DESCONTO_SEAP]),
  seap('02', 'SEAP/MA 2026, tema oficial do Monitor: petróleo e gás na Margem Equatorial brasileira',
    'Tema da prova de 13/12/2026, com o espelho reescrito em resumo a partir do padrão de resposta do Cebraspe. A prova não informou quanto vale cada aspecto: a divisão abaixo é do app.\n\nA Margem Equatorial vai do Amapá ao Rio Grande do Norte e é tratada como nova fronteira do petróleo no país. Os projetos animam a economia e encontram resistência de órgãos ambientais e de organizações sociais.',
    [
      ['as áreas do território maranhense que integram a Margem Equatorial', 3, 'Citar as bacias do Pará-Maranhão e de Barreirinhas e dizer que a exploração é sobretudo no mar, com uma faixa em terra em Barreirinhas.'],
      ['os impactos econômicos dessa exploração no Maranhão', 3.25, 'Citar dois ou mais: empregos, royalties, aumento do PIB, fornecedores locais e fortalecimento do polo de energia.'],
      ['os impactos socioambientais dessa exploração no Maranhão', 3.25, 'Citar dois ou mais: risco ao Parcel de Manuel Luís e aos manguezais, prejuízo à pesca artesanal e contradição com a transição energética.'],
      APRESENTACAO,
    ],
    'O Maranhão ocupa posição central na Margem Equatorial, pois abriga duas de suas cinco bacias sedimentares: a do Pará-Maranhão e a de Barreirinhas. A exploração se concentra no mar, em águas profundas, mas Barreirinhas também tem uma pequena faixa em terra firme, com produção em escala reduzida.\nOs ganhos econômicos podem ser expressivos. Estudos do setor, como os da federação das indústrias do estado, projetam aumento do PIB e dezenas de milhares de empregos diretos e indiretos. Royalties e tributos ampliariam a capacidade de investir em saúde, educação e infraestrutura, e pequenas empresas locais poderiam fornecer serviços às plataformas.\nOs riscos, porém, são graves. Um vazamento atingiria o Parcel de Manuel Luís, grande formação de corais, e uma extensa faixa de manguezais. Pescadores artesanais e comunidades ribeirinhas dependem dessas áreas para viver. Além disso, abrir nova fronteira de combustível fóssil contraria as metas de combate à mudança do clima. O licenciamento rigoroso e a escuta dessas comunidades são condições mínimas para que o ganho de poucos não vire prejuízo de muitos.',
    ['O espelho dá o conceito máximo a quem cita dois ou mais impactos em cada aspecto. Um exemplo só não basta.', 'Número de estudo só entra com a fonte ao lado. Sem lembrar a fonte, escreva a ideia sem o número.', DESCONTO_SEAP]),
  seap('03', 'SEAP/MA: educação de pessoas privadas de liberdade',
    'Tema de treino, no estilo do edital.\n\nA Lei de Execução Penal prevê assistência educacional ao preso e permite reduzir a pena pelo estudo. Muitas unidades, porém, não têm sala de aula suficiente nem professores para todos.',
    [
      ['a educação como direito e como instrumento de reinserção', 3.5, 'Citar a assistência educacional da LEP (instrução escolar e formação profissional) e a remição de um dia a cada 12 horas de estudo.'],
      ['os obstáculos para oferecer ensino nas unidades prisionais', 3, 'Discutir superlotação, falta de espaço e de professores, rotina de segurança e baixa escolaridade.'],
      ['medidas para ampliar o acesso e o papel dos servidores', 3, 'Propor parcerias com a rede de ensino, bibliotecas, ensino a distância e rotina de segurança que permita a aula.'],
      APRESENTACAO,
    ],
    'A pena retira a liberdade, mas não o direito de aprender. A Lei de Execução Penal inclui a instrução escolar e a formação profissional entre as assistências devidas ao preso e permite remir um dia de pena a cada doze horas de frequência escolar. Estudar amplia as chances de emprego e ajuda a romper o ciclo que leva muitos de volta à prisão.\nO acesso, contudo, ainda é limitado. Celas superlotadas ocupam o espaço que seria da escola, faltam professores e a movimentação de presos exige escolta. Parte dos internos chega sem saber ler, o que torna insuficiente a oferta apenas de cursos avançados.\nO avanço depende de convênios com as redes de ensino, de bibliotecas em todas as unidades e de aulas a distância onde não houver professor. Também depende dos servidores: uma rotina de segurança bem planejada garante que a aula aconteça no horário, sem expor ninguém a risco. Escola aberta dentro do presídio protege também quem está fora dele.',
    ['Três aspectos, três parágrafos. A conclusão pode caber na última frase do terceiro.', 'Não invente percentual de presos que estudam. A ideia vale sem o número.', DESCONTO_SEAP]),
  seap('04', 'SEAP/MA: desinformação e inteligência artificial',
    'Tema de treino, no estilo do edital.\n\nVídeos, áudios e imagens criados por inteligência artificial circulam como se fossem reais. Eles já foram usados para aplicar golpes, atacar pessoas e espalhar boatos.',
    [
      ['como a inteligência artificial facilita a desinformação', 3.5, 'Explicar que ficou barato e rápido criar voz, rosto e texto falsos e que as redes espalham o que provoca reação.'],
      ['as consequências para as pessoas e para o serviço público', 3, 'Citar golpes, dano à honra, descrença em fontes confiáveis e boatos que atrapalham a segurança e a saúde.'],
      ['as formas de enfrentar o problema sem ferir a liberdade de expressão', 3, 'Propor educação digital, checagem, transparência das plataformas e responsabilização prevista em lei.'],
      APRESENTACAO,
    ],
    'Criar uma mentira convincente ficou fácil. Ferramentas de inteligência artificial imitam vozes, trocam rostos em vídeos e escrevem textos em segundos. As redes sociais completam o serviço, porque dão mais alcance ao que provoca medo ou raiva, e não ao que é verdadeiro.\nAs consequências atingem a todos. Famílias perdem dinheiro com ligações que imitam a voz de um parente, e pessoas têm a imagem destruída por montagens. No serviço público, o boato de uma rebelião ou de uma vacina perigosa mobiliza equipes, assusta a população e enfraquece a confiança nas fontes oficiais.\nO combate não exige censura. A escola pode ensinar a verificar a origem de uma informação antes de compartilhá-la. As plataformas devem identificar conteúdo sintético e explicar como distribuem as publicações. Já quem usa a mentira para lesar alguém deve responder na Justiça, com direito de defesa. Liberdade de expressão protege a opinião; não protege a fraude.',
    ['Evite listar ferramentas e marcas. A banca avalia o argumento.', 'O terceiro aspecto tem uma restrição: a solução precisa respeitar a liberdade de expressão.', DESCONTO_SEAP]),
];
