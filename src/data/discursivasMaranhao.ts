import type { ProvaDiscursivaCaso } from './discursivas';

type Criterio = ProvaDiscursivaCaso['criteriosAvaliacao'][number];

/** Pontuação da redação nos Editais nº 01 e nº 02/2026 do Governo do Maranhão (FCC), item 10.4. */
const CRITERIOS_FCC: Criterio[] = [
  { criterio: 'Tema: recorte temático', pesoMaximo: 2, descricao: 'Recorte consistente e projeto de texto claro. Abordar o tema de lado derruba a nota de todos os critérios.' },
  { criterio: 'Tema: interpretação crítica do texto de apoio', pesoMaximo: 2, descricao: 'Discute a ideia do texto de apoio em vez de repeti-la com outras palavras.' },
  { criterio: 'Tema: progressão textual', pesoMaximo: 3, descricao: 'A introdução anuncia as ideias, o desenvolvimento avança e a conclusão se liga aos argumentos.' },
  { criterio: 'Norma-padrão: propriedade vocabular', pesoMaximo: 0.8, descricao: 'Palavras exatas, que deixam o texto claro e objetivo.' },
  { criterio: 'Norma-padrão: coesão textual', pesoMaximo: 1.6, descricao: 'Conectivos, pronomes e retomadas que fazem a argumentação andar.' },
  { criterio: 'Norma-padrão: morfossintaxe', pesoMaximo: 0.6, descricao: 'Ortografia, acentuação, concordância, regência, flexão, tempos verbais e crase.' },
];
const TECNICA: Criterio = { criterio: 'Clareza e linguagem técnica', pesoMaximo: 2, descricao: 'Resposta direta, na ordem do comando, com termos corretos e norma-padrão.' };
const REDACAO = 'Redija um texto dissertativo-argumentativo, de 20 a 30 linhas, em que você defenda um ponto de vista sobre a questão:';

/** Redações no modelo da FCC e casos práticos para os cargos do Governo do Maranhão e de Imperatriz. */
export const DISCURSIVAS_MARANHAO: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-ma-redacao-servico-digital',
    concursoId: 'ma-sead-administracao', para: ['GOVERNO_MA', 'IMPERATRIZ'],
    titulo: 'Redação FCC: o serviço público que só existe na tela',
    contextoCasoPratico:
      'Texto de apoio (autoral)\n\nPor muito tempo, a fila foi a imagem da repartição. Hoje, boa parte dela sumiu da calçada: virou senha, cadastro e código enviado ao celular. Quem domina a tela resolve em minutos o que antes tomava a manhã. Quem não domina continua esperando, só que agora ninguém vê.',
    perguntaComando: `${REDACAO} a digitalização dos serviços públicos aproxima ou afasta o cidadão do Estado?`,
    padraoRespostaOficial:
      'Caminho possível: a digitalização aproxima quem já tem acesso e pode afastar quem não tem. Por isso, ela só amplia direitos quando a tela é uma opção, e não a única porta.\n\n1. Introdução. Apresenta a ambiguidade do texto de apoio, em que a fila não acaba, mas fica invisível, e anuncia a tese.\n\n2. Primeiro argumento. O serviço digital reduz deslocamento, custo e margem para favorecimento, já que registra cada etapa. Para quem mora longe da sede do órgão, isso é acesso concreto.\n\n3. Segundo argumento. Sem conexão, aparelho ou familiaridade com a leitura de telas, o cidadão passa a depender de terceiros para exercer um direito. A exclusão deixa de aparecer nas estatísticas da repartição, porque quem desiste não gera protocolo.\n\n4. Conclusão. Retoma a imagem da fila: modernizar é diminuir a espera de todos, e não apenas escondê-la. O atendimento presencial assistido faz parte do serviço digital, e não do passado.',
    criteriosAvaliacao: CRITERIOS_FCC,
    dicasRedacaoBanca: ['A pergunta pede posição. “Depende” só vale se você disser de quê.', 'Não copie frases do texto de apoio: a FCC desconta trecho reproduzido.', 'A conclusão deve sair dos seus argumentos. Proposta solta, sem ligação com o texto, perde ponto.'],
  },
  {
    id: 'discursiva-ma-redacao-cultura-turismo',
    concursoId: 'ma-sead-administracao', para: ['GOVERNO_MA', 'IMPERATRIZ'],
    titulo: 'Redação FCC: a festa, o turista e quem faz a festa',
    contextoCasoPratico:
      'Texto de apoio (autoral)\n\nO bumba meu boi do Maranhão é reconhecido pela Unesco como patrimônio cultural da humanidade. Em junho, a brincadeira que nasceu de promessa e vizinhança divide o palco com câmeras, patrocínio e roteiro de viagem. O brincante borda o couro do boi durante meses. O visitante o fotografa em segundos.',
    perguntaComando: `${REDACAO} quando a cultura popular se torna atração turística, ela se fortalece ou perde o sentido?`,
    padraoRespostaOficial:
      'Caminho possível: o turismo fortalece a cultura popular quando quem a produz decide como ela será mostrada e participa dos ganhos. Sem isso, a festa vira cenário.\n\n1. Introdução. Parte do contraste entre meses de bordado e segundos de fotografia para definir o problema: o tempo de quem faz e o tempo de quem consome.\n\n2. Primeiro argumento. A visibilidade gera renda, atrai jovens e dá peso político a grupos antes ignorados. Tradição sem público e sem recurso também pode desaparecer.\n\n3. Segundo argumento. O risco está em ajustar a manifestação ao gosto do visitante, com apresentação encurtada, repertório repetido e ganho concentrado em intermediários. A cultura não é peça de museu e sempre mudou, mas é diferente mudar por escolha da comunidade ou por exigência do contrato.\n\n4. Conclusão. O sentido não se perde porque alguém assiste. Perde-se quando o brincante deixa de ser autor da própria festa.',
    criteriosAvaliacao: CRITERIOS_FCC,
    dicasRedacaoBanca: ['Evite o elogio genérico à “riqueza da nossa cultura”. A banca quer argumento.', 'Use um exemplo que você conheça e explique o que ele prova.', 'Citar autores famosos sem necessidade pode prejudicar o recorte do tema.'],
  },
  {
    id: 'discursiva-ma-redacao-ia-decisao',
    concursoId: 'ma-sead-administracao', para: ['GOVERNO_MA', 'IMPERATRIZ'],
    titulo: 'Redação FCC: a decisão da máquina e a responsabilidade humana',
    contextoCasoPratico:
      'Texto de apoio (autoral)\n\nUm programa lê milhares de pedidos por hora e sugere quais devem ser negados. O servidor, com a mesa cheia, clica em “confirmar”. Meses depois, um cidadão pergunta por que perdeu o benefício. O servidor responde que foi o sistema. O sistema não responde.',
    perguntaComando: `${REDACAO} é possível transferir decisões à inteligência artificial sem transferir também a responsabilidade?`,
    padraoRespostaOficial:
      'Caminho possível: a máquina pode apoiar a decisão, mas a responsabilidade continua humana. Isso só é verdade na prática se houver tempo, informação e autoridade para discordar do sistema.\n\n1. Introdução. Usa o silêncio do sistema no texto de apoio para mostrar o vazio de responsabilidade.\n\n2. Primeiro argumento. Ferramentas automáticas aceleram tarefas repetitivas e podem tratar casos iguais do mesmo modo. Recusá-las por princípio também prejudica quem espera.\n\n3. Segundo argumento. O sistema aprende com dados do passado e pode repetir seus erros. Quando o servidor apenas confirma, a revisão humana vira formalidade. No serviço público, quem decide precisa dizer o motivo, e “o sistema negou” não é motivo.\n\n4. Conclusão. Responsabilidade é poder explicar e corrigir. Onde ninguém consegue fazer isso, a decisão não foi delegada, foi abandonada.',
    criteriosAvaliacao: CRITERIOS_FCC,
    dicasRedacaoBanca: ['Responda à pergunta logo na introdução.', 'Não transforme o texto em descrição da tecnologia: o tema é responsabilidade.', 'Releia só para conferir crase e concordância antes de passar a limpo.'],
  },
  {
    id: 'discursiva-ma-redacao-confianca',
    concursoId: 'ma-sead-administracao', para: ['GOVERNO_MA', 'IMPERATRIZ'],
    titulo: 'Redação FCC: pequenas vantagens, grandes desconfianças',
    contextoCasoPratico:
      'Texto de apoio (autoral)\n\nHá quem denuncie a corrupção no jantar e, na manhã seguinte, peça ao conhecido da repartição para passar o processo na frente. Não vê contradição: o primeiro caso é crime, o segundo é jeito. O vizinho, que não conhece ninguém lá dentro, espera.',
    perguntaComando: `${REDACAO} por que toleramos em nós aquilo que condenamos nos outros?`,
    padraoRespostaOficial:
      'Caminho possível: julgamos o outro pela regra e a nós mesmos pela circunstância. Essa medida dupla parece inofensiva, mas corrói a confiança de que a vida em comum depende.\n\n1. Introdução. Retoma a cena do texto de apoio e formula a tese da medida dupla.\n\n2. Primeiro argumento. O favor pessoal parece pequeno porque sua vítima não aparece. Quem pede vantagem vê a própria urgência, e não a pessoa que ficou para trás.\n\n3. Segundo argumento. Quando o atalho se torna comum, seguir a regra passa a parecer ingenuidade. A desconfiança se espalha, e cada um justifica sua exceção com a exceção alheia.\n\n4. Conclusão. A ética pública não começa no escândalo distante. Começa quando aceitamos para nós a mesma espera que exigimos do vizinho.',
    criteriosAvaliacao: CRITERIOS_FCC,
    dicasRedacaoBanca: ['O tema é o comportamento de quem julga. Falar só de corrupção política é tangenciar.', 'Prefira “nós” ou “a pessoa” com constância, sem trocar no meio do texto.', 'Evite tom de sermão: explique por que isso acontece.'],
  },
  {
    id: 'discursiva-ma-caso-fracionamento',
    concursoId: 'ma-sead-administracao', para: ['ADMINISTRATIVO'],
    titulo: 'Caso prático: compra dividida para fugir da licitação',
    contextoCasoPratico:
      'Em um órgão estadual, o setor de compras adquiriu material de escritório em março, junho e setembro do mesmo ano, por dispensa de licitação em razão do valor. Cada compra ficou abaixo do limite legal, mas a soma o ultrapassou. O consumo era o mesmo do ano anterior e estava previsto desde janeiro. Os três processos não tinham justificativa de preço.',
    perguntaComando:
      'Responda, com base na Lei nº 14.133/2021: (1) as três compras podem ser consideradas separadamente para verificar o limite da dispensa? (2) Que falhas há na instrução dos processos? (3) O que o órgão deve fazer para o próximo ano?',
    padraoRespostaOficial:
      '1. Não. O art. 75, § 1º, manda somar o que a unidade gestora gasta no exercício financeiro com objetos da mesma natureza, isto é, do mesmo ramo de atividade. A soma ultrapassou o limite, e a demanda era previsível. Houve fracionamento indevido da despesa.\n\n2. Falta a justificativa de preço, exigida pelo art. 72, VII. O processo de contratação direta também precisa de documento de formalização da demanda, estimativa da despesa, demonstração de recursos orçamentários, razão da escolha do contratado e autorização da autoridade competente.\n\n3. O órgão deve planejar a necessidade anual, incluí-la no plano de contratações e licitar o total. O pregão é a modalidade indicada para bens comuns, e o registro de preços permite entregas parceladas. O fato deve ser comunicado à autoridade competente para apurar responsabilidades.',
    criteriosAvaliacao: [
      { criterio: 'Soma das despesas e fracionamento', pesoMaximo: 3, descricao: 'Art. 75, § 1º: exercício financeiro, mesma unidade gestora e objetos da mesma natureza.' },
      { criterio: 'Falhas de instrução', pesoMaximo: 2.5, descricao: 'Justificativa de preço e demais documentos do art. 72.' },
      { criterio: 'Medidas para o próximo ano', pesoMaximo: 2.5, descricao: 'Planejamento anual, pregão ou registro de preços e apuração.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Responda na ordem dos três itens, um parágrafo para cada.', 'Não cite o valor do limite: ele é atualizado todo ano por decreto.'],
  },
  {
    id: 'discursiva-ma-caso-acesso-informacao',
    concursoId: 'ma-sead-administracao', para: ['ADMINISTRATIVO'],
    titulo: 'Caso prático: pedido de informação sem resposta',
    contextoCasoPratico:
      'Uma cidadã pediu a uma autarquia estadual a lista de contratos de limpeza do último ano, com valores pagos. Trinta e cinco dias depois, sem aviso de prorrogação, recebeu a mensagem: “Pedido negado, pois a requerente não informou para que deseja os dados”. A resposta não citava recurso nem autoridade.',
    perguntaComando:
      'Com base na Lei nº 12.527/2011, analise: (1) o motivo da negativa; (2) o prazo da resposta; e (3) o que deveria constar da decisão e como a cidadã pode reagir.',
    padraoRespostaOficial:
      '1. O motivo é ilegal. A lei proíbe exigir do interessado as razões do pedido de informação de interesse público (art. 10, § 3º). Contratos e valores pagos são, aliás, dados que o órgão deve divulgar por iniciativa própria (art. 8º).\n\n2. A informação disponível deve ser entregue de imediato. Se isso não for possível, o prazo é de até 20 dias, prorrogável por mais 10 com justificativa expressa e ciência da requerente (art. 11, §§ 1º e 2º). A resposta veio em 35 dias, sem prorrogação comunicada. O prazo foi descumprido.\n\n3. A negativa precisa indicar as razões de fato ou de direito. A requerente tem direito ao inteiro teor da decisão (art. 14) e pode recorrer em 10 dias, contados da ciência, à autoridade hierarquicamente superior, que se manifesta em 5 dias (art. 15). A negativa sem fundamento sujeita o responsável a medidas disciplinares.',
    criteriosAvaliacao: [
      { criterio: 'Ilegalidade do motivo', pesoMaximo: 3, descricao: 'Vedação de exigir motivação e dever de divulgar contratos.' },
      { criterio: 'Prazos', pesoMaximo: 2.5, descricao: 'Acesso imediato; 20 dias, mais 10 com justificativa.' },
      { criterio: 'Conteúdo da decisão e recurso', pesoMaximo: 2.5, descricao: 'Fundamentação, inteiro teor e recurso em 10 dias à autoridade superior.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Faça a conta dos dias no texto: 20 + 10 = 30, e a resposta saiu em 35.', 'Diferencie prazo de resposta (20 dias) e prazo de recurso (10 dias).'],
  },
  {
    id: 'discursiva-ma-caso-atendimento',
    concursoId: 'ma-sead-administracao', para: ['ADMINISTRATIVO'],
    titulo: 'Caso prático: reclamação na ouvidoria',
    contextoCasoPratico:
      'Um senhor de 72 anos esperou duas horas em uma unidade de atendimento. No balcão, ouviu que deveria voltar com cópia autenticada de um documento que a própria repartição havia emitido. Registrou manifestação na ouvidoria e, depois de 70 dias, não recebeu resposta nem pedido de prorrogação.',
    perguntaComando:
      'Com base na Lei nº 13.460/2017 e na prioridade legal de atendimento: (1) aponte os direitos desrespeitados no balcão; (2) avalie o prazo da ouvidoria; e (3) proponha duas melhorias que a unidade possa adotar.',
    padraoRespostaOficial:
      '1. O usuário tem direito a atendimento respeitoso, à informação precisa e à prioridade da pessoa idosa. A Lei nº 13.460/2017 inclui entre as diretrizes do serviço a eliminação de exigências cujo custo econômico ou social supere o risco envolvido. Também prevê a atuação integrada do órgão na expedição de documentos (art. 6º, V). Pedir cópia autenticada de papel emitido pela própria repartição é exigência desnecessária.\n\n2. A ouvidoria deve enviar a decisão final em 30 dias, prorrogáveis uma única vez por igual período, com justificativa (art. 16). Mesmo com prorrogação, o limite seria de 60 dias. Os 70 dias, sem aviso, descumprem a lei.\n\n3. Melhorias possíveis: organizar senhas com fila prioritária e tempo de espera visível; revisar a lista de documentos e consultar os que já estão no próprio órgão. A Carta de Serviços deve informar requisitos, prazos e etapas. O relatório anual da ouvidoria serve para medir o resultado.',
    criteriosAvaliacao: [
      { criterio: 'Direitos do usuário', pesoMaximo: 3, descricao: 'Prioridade, urbanidade, informação e dispensa de exigência inútil.' },
      { criterio: 'Prazo da ouvidoria', pesoMaximo: 2.5, descricao: '30 dias, prorrogáveis uma vez por igual período, com justificativa.' },
      { criterio: 'Melhorias viáveis', pesoMaximo: 2.5, descricao: 'Duas medidas concretas ligadas às falhas do caso.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Cada melhoria deve resolver um problema citado no caso.', 'Não responda só com princípios. Mostre o dispositivo aplicado ao fato.'],
  },
  {
    id: 'discursiva-ma-caso-recursos-previdenciarios',
    concursoId: 'ma-iprev-tecnico', para: ['PREVIDENCIA'],
    titulo: 'Caso prático: dinheiro da previdência em outra despesa',
    contextoCasoPratico:
      'No fim do exercício, a direção de um ente federativo propõe usar parte do saldo do fundo previdenciário dos servidores para pagar fornecedores e devolver o valor no ano seguinte, com correção. A área técnica do instituto é chamada a opinar.',
    perguntaComando:
      'Elabore a manifestação técnica e trate de: (1) a possibilidade constitucional e legal da operação; (2) em que despesas os recursos podem ser usados; e (3) uma consequência possível para o ente que descumprir as normas gerais de previdência.',
    padraoRespostaOficial:
      '1. A operação é vedada. O art. 167, XII, da Constituição, incluído pela EC nº 103/2019, proíbe usar recursos de regime próprio em despesas distintas do pagamento dos benefícios do respectivo fundo e das despesas necessárias à sua organização e ao seu funcionamento. A promessa de devolução com correção não afasta a proibição: a lei também veda empréstimo ao próprio ente com esses recursos.\n\n2. Pelo art. 1º, III, da Lei nº 9.717/1998, contribuições e recursos vinculados servem apenas para pagar benefícios do regime, ressalvadas as despesas administrativas, dentro do limite fixado nas normas gerais.\n\n3. O descumprimento pode impedir transferências voluntárias da União, acordos, empréstimos e financiamentos com órgãos e instituições federais. Também pode gerar responsabilização dos dirigentes. A manifestação deve concluir contra a proposta e registrar os riscos por escrito.',
    criteriosAvaliacao: [
      { criterio: 'Vedação da operação', pesoMaximo: 3.5, descricao: 'Art. 167, XII, da Constituição, e irrelevância da promessa de devolução.' },
      { criterio: 'Usos permitidos', pesoMaximo: 2.5, descricao: 'Benefícios do regime e despesas administrativas no limite legal.' },
      { criterio: 'Consequência e conclusão', pesoMaximo: 2, descricao: 'Restrições federais ou responsabilização, com parecer contrário.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Manifestação técnica termina com posição clara: favorável ou contrária.', 'Separe despesa administrativa do instituto e despesa geral do governo.'],
  },
  {
    id: 'discursiva-ma-caso-pensao-acumulacao',
    concursoId: 'ma-iprev-tecnico', para: ['PREVIDENCIA'],
    titulo: 'Caso prático: pensão por morte e aposentadoria ao mesmo tempo',
    contextoCasoPratico:
      'Uma servidora aposentada pelo regime próprio do Estado ficou viúva em 2026. O marido era segurado do INSS. Ela pergunta se pode receber a pensão e manter a aposentadoria. O valor da aposentadoria é de quatro salários mínimos, e o da pensão, de dois salários mínimos.',
    perguntaComando:
      'Com base no art. 24 da EC nº 103/2019: (1) diga se a acumulação é permitida; (2) explique como fica o valor e calcule a parte da pensão, em salários mínimos; e (3) aponte uma acumulação que a regra proíbe.',
    padraoRespostaOficial:
      '1. A acumulação é permitida. O art. 24, § 1º, II, admite somar pensão deixada por cônjuge com aposentadoria do Regime Geral ou de regime próprio.\n\n2. O benefício mais vantajoso é pago por inteiro: a aposentadoria de quatro salários mínimos. Do outro, paga-se uma parte por faixas, somadas. O texto da Emenda começa a primeira faixa no valor que exceder um salário mínimo: 60% do que vai de um a dois. A parcela de até um salário mínimo não sofre redução. Então, da pensão de dois salários mínimos, ela recebe 1 + 60% de 1 = 1,6 salário mínimo. O total é de 5,6 salários mínimos.\n\n3. É vedado acumular mais de uma pensão deixada por cônjuge ou companheiro no mesmo regime, salvo as do mesmo instituidor decorrentes de cargos acumuláveis (art. 24, caput). A redução também não alcança quem já tinha direito adquirido aos dois benefícios antes da Emenda (§ 4º).',
    criteriosAvaliacao: [
      { criterio: 'Permissão da acumulação', pesoMaximo: 2, descricao: 'Pensão de um regime com aposentadoria de outro ou do mesmo regime.' },
      { criterio: 'Regra e cálculo', pesoMaximo: 4, descricao: 'Benefício maior integral; pensão de 1,6 salário mínimo; total de 5,6.' },
      { criterio: 'Hipótese vedada', pesoMaximo: 2, descricao: 'Duas pensões de cônjuge ou companheiro no mesmo regime.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Mostre a conta. O resultado sem o caminho vale menos.', 'O valor integral é o do benefício mais vantajoso, e não o do mais antigo.'],
  },
  {
    id: 'discursiva-itz-caso-violencia-sexual',
    concursoId: 'itz-semed-psicologo', para: ['SEMED'],
    titulo: 'Caso prático: relato de violência na escola',
    contextoCasoPratico:
      'Uma aluna de 9 anos conta à professora que um parente a toca e pede segredo. A professora leva a criança à coordenação, onde três pessoas pedem que ela repita a história. A direção sugere chamar a família antes de comunicar o fato, “para não expor a escola”. Você integra a equipe multiprofissional.',
    perguntaComando:
      'Explique: (1) os erros na condução do caso; (2) a quem e quando comunicar; e (3) como a equipe deve acolher a criança e acompanhar o caso, com base no ECA e na Lei nº 13.431/2017.',
    padraoRespostaOficial:
      '1. A criança foi exposta a relatos repetidos, o que causa nova violência. O relato deve se limitar ao necessário para proteger e encaminhar. A escola não investiga nem confronta suspeito. Avisar a família antes é arriscado, porque o suspeito é parente e pode haver pressão sobre a criança.\n\n2. A comunicação é obrigatória e imediata, mesmo em caso de suspeita. O ECA manda o dirigente da escola comunicar ao Conselho Tutelar os maus-tratos que envolvam seus alunos (art. 56, I), e deixar de comunicar é infração administrativa (art. 245). O art. 13 da Lei nº 13.431/2017 permite acionar também o serviço de denúncias ou a autoridade policial.\n\n3. Uma pessoa de referência deve ouvir sem interromper, sem induzir e sem prometer segredo. Registram-se as palavras da criança, com acesso restrito ao documento. A escuta especializada cabe a órgão da rede de proteção, e o depoimento especial, à autoridade policial ou judiciária. A equipe articula saúde e assistência social, cuida da permanência da aluna na escola e protege sua privacidade.',
    criteriosAvaliacao: [
      { criterio: 'Erros na condução', pesoMaximo: 2.5, descricao: 'Repetição do relato, investigação informal e aviso prévio à família.' },
      { criterio: 'Comunicação obrigatória', pesoMaximo: 3, descricao: 'Imediata, na suspeita, ao Conselho Tutelar, com base no ECA.' },
      { criterio: 'Acolhimento e rede', pesoMaximo: 2.5, descricao: 'Escuta sem indução, registro restrito, encaminhamento e acompanhamento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Não confunda escuta especializada (rede de proteção) com depoimento especial (polícia e Justiça).', 'Suspeita já obriga a comunicar. Não escreva que é preciso ter prova.'],
  },
  {
    id: 'discursiva-itz-caso-cyberbullying',
    concursoId: 'itz-semed-psicologo', para: ['SEMED'],
    titulo: 'Caso prático: grupo de mensagens e humilhação de um aluno',
    contextoCasoPratico:
      'Alunos do 8º ano criaram um grupo de mensagens para publicar montagens de um colega, todos os dias, há dois meses. Ele passou a faltar. A direção quer suspender os envolvidos e encerrar o assunto, alegando que tudo aconteceu fora da escola.',
    perguntaComando:
      'Apresente um plano de atuação da equipe multiprofissional que: (1) caracterize a situação; (2) responda ao argumento da direção; e (3) indique ações com a vítima, com os autores, com a turma e com a rede.',
    padraoRespostaOficial:
      '1. Há intimidação sistemática virtual, ou cyberbullying: os atos são repetidos, intencionais e humilhantes, com desequilíbrio de poder e uso de meio digital. A Lei nº 13.185/2015 trata do tema, e a Lei nº 14.811/2024 incluiu os crimes no art. 146-A do Código Penal. Como os autores são adolescentes, a eventual responsabilização segue o ECA.\n\n2. O meio é externo, mas a relação nasce na escola e o efeito está nela: o aluno deixou de frequentar. A LDB inclui entre os deveres da escola promover medidas de prevenção e combate à violência, em especial ao bullying (art. 12, IX). A suspensão, sozinha, não protege a vítima nem muda a convivência.\n\n3. Vítima: acolhimento, plano de retorno, pessoa de referência e contato com a família. Autores: conversa individual, com as famílias, e medida educativa com reparação. Turma: trabalho sobre papel de quem assiste e compartilha. Rede: preservação das provas, comunicação ao Conselho Tutelar quando houver violação de direitos e encaminhamento à saúde, se necessário. O plano deve ter responsáveis, prazos e reavaliação.',
    criteriosAvaliacao: [
      { criterio: 'Caracterização', pesoMaximo: 2, descricao: 'Repetição, intenção, desequilíbrio e meio virtual, com base legal.' },
      { criterio: 'Dever da escola', pesoMaximo: 2.5, descricao: 'Efeito sobre a frequência e dever de prevenir e combater.' },
      { criterio: 'Plano de ação', pesoMaximo: 3.5, descricao: 'Ações para vítima, autores, turma e rede, com acompanhamento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Organize a resposta por público: vítima, autores, turma e rede.', 'Não proponha atendimento clínico prolongado na escola: o caminho é encaminhar à saúde.'],
  },
  {
    id: 'discursiva-itz-caso-evasao',
    concursoId: 'itz-semed-assistente-social', para: ['SEMED'],
    titulo: 'Caso prático: faltas, trabalho infantil e Bolsa Família',
    contextoCasoPratico:
      'Um aluno de 12 anos faltou a muitas aulas no bimestre. A escola soube que ele ajuda a mãe em uma feira nas manhãs. A família recebe o Bolsa Família e teme perder o benefício. A secretaria propõe afixar no mural a lista de alunos faltosos beneficiários.',
    perguntaComando:
      'Analise: (1) a proposta de afixar a lista; (2) as providências da escola diante das faltas; e (3) um plano de trabalho com a família e a rede.',
    padraoRespostaOficial:
      '1. A lista não pode ser afixada. A Lei nº 14.601/2023 proíbe, no descumprimento de condicionalidades, procedimentos punitivos e exposição vexatória (art. 10, § 1º, IV). A medida também viola a privacidade da criança e da família.\n\n2. A frequência mínima no programa, para quem tem de 6 a 18 anos incompletos e não concluiu a educação básica, é de 75%. A escola deve registrar o motivo das faltas, procurar a família e fazer a busca ativa. Quando as faltas passam de 30% do percentual permitido em lei, a LDB manda notificar o Conselho Tutelar (art. 12, VIII). O ECA prevê a comunicação das faltas reiteradas, esgotados os recursos escolares (art. 56, II).\n\n3. O trabalho na feira, aos 12 anos, é trabalho infantil: a Constituição proíbe qualquer trabalho antes dos 16, salvo como aprendiz a partir dos 14. O plano inclui visita e escuta da família sem julgamento, orientação de que a condicionalidade busca garantir direitos, encaminhamento ao CRAS ou ao CREAS, conforme o caso, reforço pedagógico e acompanhamento da frequência com metas e datas.',
    criteriosAvaliacao: [
      { criterio: 'Vedação da exposição', pesoMaximo: 2, descricao: 'Lei do Bolsa Família e direito à privacidade.' },
      { criterio: 'Providências da escola', pesoMaximo: 3, descricao: 'Registro, busca ativa, frequência mínima e notificação ao Conselho Tutelar.' },
      { criterio: 'Plano com a família e a rede', pesoMaximo: 3, descricao: 'Trabalho infantil, escuta, assistência social e acompanhamento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Cuidado com o cálculo: 30% do percentual de faltas permitido, e não 30% das aulas.', 'Evite culpar a família. A banca procura análise das condições de vida.'],
  },
  {
    id: 'discursiva-itz-caso-inclusao',
    concursoId: 'itz-semed-psicologo', para: ['SEMED'],
    titulo: 'Caso prático: “só com laudo”',
    contextoCasoPratico:
      'Uma mãe procura a escola municipal porque o filho de 6 anos não fala com os colegas, sai da sala com barulho e ainda não acompanha a turma. A direção responde que o atendimento educacional especializado só começa com laudo médico e sugere que ele fique em casa até a consulta, marcada para daqui a cinco meses.',
    perguntaComando:
      'Com base na legislação da educação inclusiva: (1) avalie a exigência do laudo e a sugestão de afastamento; (2) descreva o estudo de caso; e (3) indique o papel da equipe multiprofissional.',
    padraoRespostaOficial:
      '1. As duas condutas são irregulares. O Decreto nº 12.686/2025, que trata da Política Nacional de Educação Especial Inclusiva, proíbe condicionar o atendimento a diagnóstico, laudo ou documento de profissional de saúde (art. 11, § 7º). Manter a criança em casa nega o direito à educação e à permanência na escola.\n\n2. O estudo de caso é a etapa inicial e tem natureza pedagógica. Identifica demandas e barreiras, analisa o contexto escolar, levanta potencialidades e necessidades de apoio e define estratégias e recursos. O estudante e a família participam. O resultado fundamenta o Plano de Atendimento Educacional Especializado (PAEE) e o Plano Educacional Individualizado (PEI).\n\n3. A equipe apoia professores e família, observa a criança nas situações escolares, ajuda a reduzir barreiras, como o excesso de ruído, e articula saúde e assistência social. Não cabe a ela dar diagnóstico para liberar matrícula ou atendimento. A consulta médica segue em paralelo e pode complementar o estudo.',
    criteriosAvaliacao: [
      { criterio: 'Laudo e afastamento', pesoMaximo: 3, descricao: 'Ilegalidade da exigência e direito de frequentar a escola.' },
      { criterio: 'Estudo de caso', pesoMaximo: 2.5, descricao: 'Etapas, participação da família, PAEE e PEI.' },
      { criterio: 'Papel da equipe', pesoMaximo: 2.5, descricao: 'Apoio institucional, redução de barreiras e articulação da rede.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Mostre que a barreira está no ambiente, e não só na criança.', 'Não arrisque diagnóstico: o caso não fornece um.'],
  },
];
