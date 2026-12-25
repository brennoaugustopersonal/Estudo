import type { SecaoDoutrinaria } from './teoriaCompleta';

/**
 * Pontos cobrados em provas oficiais do acervo que a aula ainda não explicava.
 * Cada seção entra no fim da aula. Artigos conferidos no texto integral das leis.
 */
export const COMPLEMENTOS_PROVAS: Record<string, SecaoDoutrinaria[]> = {
  'penal-aplicacao-pena-dosimetria': [
    {
      titulo: 'Medida de segurança',
      conteudo:
        'É a resposta para o inimputável que pratica fato criminoso. Há duas: internação em hospital de custódia e tratamento ambulatorial (art. 96). Em regra, interna-se; se o crime é punido com detenção, o juiz pode optar pelo ambulatório (art. 97). O prazo mínimo vai de um a três anos, e a perícia se repete todo ano. A saída é sempre condicional: volta a situação anterior se, antes de um ano, surgir fato que mostre que a periculosidade persiste. O Código não fixa prazo máximo, mas a Súmula 527 do STJ limita a medida ao máximo da pena do crime.',
      pontosChave: ['Extinta a punibilidade, não há medida de segurança.', 'Súmula 527 do STJ: teto é a pena máxima do crime.'],
    },
    {
      titulo: 'Efeitos da condenação',
      conteudo:
        'Automáticos (art. 91): obrigação de indenizar e perda, em favor da União, do produto do crime e dos instrumentos cujo uso ou porte seja ilícito. O direito da vítima e do terceiro de boa-fé fica preservado. Se o produto não for achado ou estiver no exterior, perdem-se bens de valor equivalente. Dependem de motivação, em regra (art. 92): perda do cargo, quando a pena é de um ano ou mais em crime com abuso de poder ou violação de dever, ou superior a quatro anos nos demais; e inabilitação para dirigir, se o veículo foi meio de crime doloso.',
      pontosChave: ['Carro comum usado no crime não é, por si só, instrumento ilícito.', 'Na tortura, a perda do cargo é automática (Lei 9.455/1997).'],
    },
  ],
  'cpp-procedimentos-citacoes-juri': [
    {
      titulo: 'Assistente de acusação, impedimento e suspeição',
      conteudo:
        'Na ação pública, a vítima pode atuar ao lado do Ministério Público como assistente (art. 268). Na falta dela, entram cônjuge, ascendente, descendente ou irmão. A entrada vale até o trânsito em julgado, e o assistente recebe o processo no estado em que está (art. 269). O corréu não pode ser assistente no mesmo processo (art. 270). Impedimento é ligação objetiva do juiz com o caso: ele ou parente até o terceiro grau atuou no processo ou é parte (art. 252). Suspeição é ligação pessoal: amizade íntima, inimizade capital, dívida, conselho dado à parte (art. 254).',
      pontosChave: ['Impedimento: ligação com o processo. Suspeição: ligação com as pessoas.', 'Da decisão sobre o assistente não cabe recurso (art. 273).'],
    },
  ],
  'crimes-contra-administracao-publica': [
    {
      titulo: 'Quem é funcionário público para a lei penal',
      conteudo:
        'O art. 327 é amplo: vale quem exerce cargo, emprego ou função pública, mesmo de passagem ou sem salário. Entram o jurado, o mesário e o advogado dativo nomeado pelo juiz. Também se equipara quem trabalha em entidade paraestatal ou em empresa contratada para atividade típica da administração. A pena sobe um terço para quem ocupa cargo em comissão ou função de direção.',
      pontosChave: ['Advogado dativo que pede dinheiro ao réu pode responder por corrupção passiva.'],
    },
  ],
  'lep-assistencias-trabalho-remicao': [
    {
      titulo: 'Visitas ao preso',
      conteudo:
        'A visita do cônjuge, da companheira, de parentes e de amigos em dias determinados é direito do preso (art. 41, X). Pode ser suspensa ou limitada, mas por ato motivado do juiz da execução (§ 1º). Criança pode visitar, acompanhada e com as regras do presídio. Nos presídios federais, a regra é o parlatório, com vidro e interfone (Lei 11.671/2008), e a visita por vídeo é admitida. Condenado por crime contra a mulher por razões da condição do sexo feminino não tem direito à visita íntima (§ 2º).',
      pontosChave: ['Suspensão de visita hoje depende do juiz, não só do diretor.'],
    },
  ],
  'art-5-garantias-fundamentais': [
    {
      titulo: 'Silêncio, religião e memória dos fatos',
      conteudo:
        'O preso é informado do direito de ficar calado (LXIII): ninguém é obrigado a produzir prova contra si, e o silêncio não vale como confissão. A liberdade de consciência e de crença é inviolável (VI), com proteção aos locais de culto; ela não autoriza praticar crime nem incitar ódio. Quem usa a crença para fugir de obrigação de todos e recusa a prestação alternativa pode sofrer restrição de direitos (VIII). No Tema 786, o STF decidiu que não existe um direito ao esquecimento que apague notícia verdadeira obtida de modo lícito; abusos se resolvem caso a caso.',
      pontosChave: ['Silêncio não é confissão nem prejudica a defesa.', 'Imprescritíveis: racismo e ação de grupos armados.'],
    },
  ],
  'const-teoria-aplicabilidade-normas': [
    {
      titulo: 'Classificação de Loewenstein',
      conteudo:
        'Compara o texto com a realidade do poder. Normativa: o texto limita de fato os governantes. Nominal: quer limitar, mas a realidade ainda não acompanha. Semântica: só dá aparência legal a quem já manda, sem limitar nada. As constituições de ditaduras são o exemplo comum da semântica.',
      pontosChave: ['Normativa: roupa que serve. Nominal: roupa grande, para crescer. Semântica: fantasia.'],
    },
  ],
  'const-poderes-funcoes-essenciais-defesa': [
    {
      titulo: 'O que o presidente pode delegar',
      conteudo:
        'Em regra, as competências do art. 84 são só dele. Três podem ser delegadas a ministros, ao procurador-geral da República ou ao advogado-geral da União: organizar a administração por decreto, sem aumentar despesa nem criar ou extinguir órgão, e extinguir cargo vago (VI); conceder indulto e comutar penas (XII); prover cargos federais (XXV, primeira parte). As constituições estaduais costumam repetir a regra para o governador.',
      pontosChave: ['DEI-PRO: DEcreto autônomo, Indulto, PROver cargos.'],
    },
  ],
  'adm-organizacao-administrativa': [
    {
      titulo: 'Função de governo e função administrativa',
      conteudo:
        'Governar é decidir os rumos: escolher prioridades e políticas, tarefa mais ligada ao direito constitucional. Administrar é executar a lei no caso concreto, sem esperar provocação, com atos que podem ser revistos. Os órgãos não têm personalidade jurídica, mas alguns têm capacidade para ir a juízo defender suas prerrogativas. É o caso da câmara de vereadores (Súmula 525 do STJ): ela pode defender direitos institucionais, não o interesse patrimonial do município.',
      pontosChave: ['Função jurisdicional depende de provocação; a administrativa, não.'],
    },
  ],
  'agentes-publicos-processo-administrativo': [
    {
      titulo: 'Revisão do processo disciplinar',
      conteudo:
        'Na Lei 8.112/1990, a revisão cabe a qualquer tempo, a pedido ou de ofício, quando surge fato novo ou circunstância que mostre a inocência do punido ou o exagero da pena (art. 174). O ônus da prova é de quem pede. Alegar só que a pena foi injusta não basta. A revisão não pode piorar a situação do servidor (art. 182). Estatutos estaduais seguem linha parecida, com prazos próprios. A falta de advogado no processo disciplinar não o anula (Súmula Vinculante 5).',
      pontosChave: ['Revisão: fato novo, sem prazo e sem piora.'],
    },
  ],
  'fin-orcamento-publico-lrf': [
    {
      titulo: 'Emendas impositivas',
      conteudo:
        'As emendas individuais são de execução obrigatória até 2% da receita corrente líquida do ano anterior ao envio do projeto, e metade vai para a saúde (CF, art. 166, §§ 9º e 11). As de bancada estadual vão até 1% (§ 12). Impedimento técnico afasta a obrigação (§ 13). Só a emenda individual pode usar a transferência especial, que cai direto no caixa do ente, sem convênio (art. 166-A). Esse dinheiro não paga pessoal nem dívida.',
      pontosChave: ['Transferência especial: só em emenda individual.'],
    },
    {
      titulo: 'Como a despesa é classificada',
      conteudo:
        'Institucional: quem gasta, por órgão e unidade orçamentária. Funcional: em que área, por função e subfunção. Programática: para quê, por programa e ação. Por natureza: o que se compra, com categoria econômica (corrente ou de capital), grupo, modalidade e elemento.',
      pontosChave: ['Quem? Institucional. Em quê? Funcional. Para quê? Programática. O quê? Natureza.'],
    },
  ],
  'trib-obrigacao-credito-ctn': [
    {
      titulo: 'Crime tributário e processo administrativo',
      conteudo:
        'Não há crime material contra a ordem tributária antes do lançamento definitivo (Súmula Vinculante 24). Por isso a representação fiscal para fins penais só segue ao Ministério Público depois da decisão administrativa final. A regra alcança também a apropriação indébita previdenciária (Lei 9.430/1996, art. 83), e o STF a validou na ADI 4.980. O pagamento integral extingue a punibilidade.',
      pontosChave: ['Primeiro termina a esfera administrativa; depois vai ao Ministério Público.'],
    },
  ],
  'civ-negocio-juridico-prescricao': [
    {
      titulo: 'O silêncio no negócio jurídico',
      conteudo:
        'Quem cala nem sempre consente. O silêncio só vale como aceitação quando as circunstâncias ou os usos permitem e a lei não exige declaração expressa (CC, art. 111). Exemplo: na doação pura, o donatário avisado do prazo que nada diz aceita (art. 539). Já a fiança e a renúncia pedem manifestação clara.',
    },
  ],
  'civ-responsabilidade-obrigacoes': [
    {
      titulo: 'Quando o dano não é ato ilícito',
      conteudo:
        'O art. 188 do Código Civil tira a ilicitude da legítima defesa, do exercício regular de um direito e do estado de necessidade. Passar do limite vira abuso de direito, que é ilícito (art. 187). No estado de necessidade, mesmo sem ilicitude, quem causa o dano indeniza a vítima que não criou o perigo e depois cobra do culpado (arts. 929 e 930).',
      pontosChave: ['Ato lícito também pode gerar indenização.'],
    },
  ],
  'eleit-propaganda-crimes-atuacao-policial': [
    {
      titulo: 'Pesquisas eleitorais',
      conteudo:
        'Toda pesquisa para divulgação deve ser registrada na Justiça Eleitoral até cinco dias antes de sair (Lei 9.504/1997, art. 33). O registro vale só para aquela pesquisa. Divulgar sem registro gera multa. Divulgar pesquisa fraudulenta é crime, com detenção de seis meses a um ano e multa. Enquete não é pesquisa e fica proibida no período de campanha.',
      pontosChave: ['Sem registro: multa. Fraudulenta: crime.', 'A punição depende da divulgação.'],
    },
  ],
  'leg-eca-ato-infracional-crimes': [
    {
      titulo: 'Autorização para viajar',
      conteudo:
        'Menor de 16 anos não viaja sozinho para fora da comarca sem ordem judicial (art. 83). Dispensa-se a autorização se a comarca for vizinha, no mesmo estado ou na mesma região metropolitana. Também se dispensa se ele for com ascendente ou parente colateral maior até o terceiro grau, com documento, ou com adulto autorizado pelos pais. Para o exterior, vai com os dois pais, ou com um deles e autorização do outro com firma reconhecida (art. 84). Sair com estrangeiro domiciliado fora do país exige ordem judicial (art. 85).',
      pontosChave: ['No Brasil, avós e tios bastam. No exterior, não.', 'A idade é 16 anos desde a Lei 13.812/2019.'],
    },
  ],
  'lei-maria-da-penha-desarmamento': [
    {
      titulo: 'Sinal Vermelho',
      conteudo:
        'A Lei 14.188/2021 criou o programa Sinal Vermelho contra a Violência Doméstica. A mulher mostra um X, de preferência na palma da mão e em vermelho, em farmácias, órgãos públicos e empresas parceiras. Quem atende aciona a polícia de forma discreta e, se possível, leva a vítima a um lugar reservado. A mesma lei criou o crime de violência psicológica contra a mulher (CP, art. 147-B).',
      pontosChave: ['Atendente não investiga nem confronta o agressor: acolhe e liga 190.'],
    },
  ],
  'amb-crimes-9605-lei-15587': [
    {
      titulo: 'Morte de peixes por poluição e pesca proibida',
      conteudo:
        'Lançar efluente que mata a fauna aquática é crime do art. 33, com detenção de um a três anos, ou multa, ou as duas. Pescar em período proibido ou lugar interditado é o art. 34. Pescar com explosivo ou substância tóxica é o art. 35, com reclusão de um a cinco anos. Pesca é qualquer ato tendente a retirar ou capturar espécimes, então a tentativa já consuma (art. 36). Abater animal para matar a fome do agente ou da família não é crime (art. 37, I).',
      pontosChave: ['Efluente que mata: art. 33. Veneno para pescar: art. 35.'],
    },
  ],
  'dh-teoria-geracoes-cadh': [
    {
      titulo: 'Dignidade como ponto de partida',
      conteudo:
        'A dignidade da pessoa humana é fundamento da República (CF, art. 1º, III) e orienta a leitura de todos os direitos, no plano interno e no internacional. Depois da Segunda Guerra, os direitos humanos passaram a constar de tratados: Carta da ONU (1945), Declaração Universal (1948) e os pactos de 1966. Moradia, água, alimentação e saúde ligam a dignidade às condições mínimas de vida.',
    },
  ],
  'tratados-dudh-pacto-san-jose': [
    {
      titulo: 'Pena de morte e adesão a tratados',
      conteudo:
        'Pela Convenção Americana, o Estado que aboliu a pena de morte não pode restabelecê-la (art. 4º, 3). Onde ela existe, só vale para os crimes mais graves e nunca para crime político. O Brasil a admite apenas em guerra declarada (CF, art. 5º, XLVII). A Convenção de Viena, promulgada pelo Decreto 7.030/2009, aceita a adesão como forma de entrar no tratado quando o texto permite, quando os negociadores assim quiseram ou quando todas as partes concordam depois.',
    },
  ],
  'estatuto-militares-to': [
    {
      titulo: 'Transgressões, sindicância e ausência',
      conteudo:
        'As transgressões são leves, médias e graves, e prescrevem em um, dois e cinco anos (art. 42). Comparecer fardado a reunião política, fora de serviço, é leve (art. 44). Abandonar o serviço ou mentir no âmbito da corporação é grave (art. 46). A sindicância apura a falta, com defesa, e termina em 30 dias, prorrogáveis por 20 (arts. 51 e 53). Ausente é quem falta por mais de 24 horas seguidas sem avisar (art. 112). São vantagens em dinheiro: diária, ajuda de custo, bolsa de estudo e pró-labore de magistério (art. 83).',
      pontosChave: ['Prescrição: leve 1 ano, média 2, grave 5.', 'A classificação da falta pode mudar, com motivação (art. 49).'],
    },
  ],
  'lei-organica-14751-2023': [
    {
      titulo: 'Tatuagem e escolaridade no ingresso',
      conteudo:
        'A lei não proíbe toda tatuagem visível. Veda as que aparecem com o uniforme e têm suástica, obscenidade, ideologia terrorista ou apologia à violência, às drogas ilícitas ou à discriminação. A escolaridade superior pode ser comprovada na admissão, na incorporação ou na formatura. Por isso o estado pode dar, no próprio curso de formação, o nível superior exigido.',
      pontosChave: ['O que se proíbe é o conteúdo, não a visibilidade.'],
    },
  ],
  'uso-diferenciado-forca-portaria-4226': [
    {
      titulo: 'Conveniência não é necessidade',
      conteudo:
        'A banca troca os conceitos. Necessidade: só se sobe o nível de força quando o menor não resolve. Conveniência, princípio que vinha da Portaria nº 4.226/2010 (revogada em 2025) e já apareceu em prova da PRF: mesmo legal e necessária, a força não deve ser usada se, naquele momento e lugar, o risco para outras pessoas superar o ganho. Atirar em suspeito armado no meio de uma multidão pode ser necessário e, ainda assim, inconveniente.',
      pontosChave: ['Escalonar é necessidade. Pesar o lugar e a hora é conveniência.'],
    },
  ],
  'ctb-registro-licenciamento-remocao-leilao': [
    {
      titulo: 'Chassi, placas e outros identificadores',
      conteudo:
        'O número gravado no chassi ou no monobloco identifica o veículo e se repete em outras partes (CTB, art. 114). Quem grava é o fabricante, com o ano de fabricação, que não muda. Regravar exige autorização prévia do órgão de trânsito. Etiquetas que se destroem ao ser retiradas, número do motor, da cabine e do eixo ajudam a descobrir adulteração. A placa acompanha o veículo até a baixa e não se reaproveita (art. 115). No padrão Mercosul, ela traz QR Code. Adulterar sinal identificador é crime (CP, art. 311).',
      pontosChave: ['Regravação sem autorização é irregular, mesmo com o mesmo número.'],
    },
  ],
  'civil-topografia-terraplenagem-pavimentacao': [
    {
      titulo: 'Superelevação e superlargura',
      conteudo:
        'Superelevação é a inclinação da pista na curva, com a borda externa mais alta, para ajudar o veículo a não sair pela tangente. Superlargura é o alargamento da pista na curva, porque o caminhão ocupa mais espaço ao virar. A banca costuma trocar as duas definições.',
    },
  ],
  'cbm-aph-xabcde-rcp-queimaduras': [
    {
      titulo: 'Chamado de socorro e posição lateral',
      conteudo:
        'Antes de tudo, garanta a segurança da cena. Ligue 192 (SAMU) ou 193 (bombeiros) e informe local, número de vítimas, estado de cada uma e riscos; só desligue quando o atendente liberar. A posição lateral de segurança serve para quem está inconsciente, mas respira, sem suspeita de trauma na coluna: mantém a via aérea livre e evita que a pessoa aspire vômito. Quem não respira precisa de RCP, não de posição lateral.',
      pontosChave: ['Inconsciente que respira: lateral. Que não respira: RCP.'],
    },
  ],
  'ml-traumatologia-instrumentos-paf': [
    {
      titulo: 'Resíduo de tiro na mão',
      conteudo:
        'A espoleta deixa partículas com chumbo, bário e antimônio na mão de quem atira. O exame químico com rodizonato de sódio é triagem: muda de cor com o chumbo e pode dar falso positivo. A microscopia eletrônica de varredura vê a forma e a composição de cada partícula, por isso é a mais confiável. Resultado negativo não prova que a pessoa não atirou: lavar as mãos remove o resíduo.',
      pontosChave: ['Mais confiável: microscopia eletrônica de varredura.'],
    },
  ],
  'estat-posicao-dispersao': [
    {
      titulo: 'Tipos de variável',
      conteudo:
        'Qualitativa descreve qualidade. É nominal se não há ordem (nome, sexo, cidade) e ordinal se há (escolaridade, patente). Quantitativa mede ou conta. É discreta se vem de contagem (número de filhos) e contínua se vem de medida (altura, peso). Número que só identifica, como CPF, é qualitativo nominal: não faz sentido tirar a média.',
      pontosChave: ['Contou: discreta. Mediu: contínua. Só identifica: qualitativa.'],
    },
  ],
  'hist-brasil-republica': [
    {
      titulo: 'Ideias e partidos que caem em prova',
      conteudo:
        'O positivismo de Auguste Comte marcou militares de 1889: governo guiado pela ciência, mérito e ordem; dele vem o lema da bandeira. O tenentismo dos anos 1920 queria voto secreto e fim da corrupção eleitoral, com o Forte de Copacabana (1922) e a Coluna Prestes. Nos anos 1930, a Ação Integralista Brasileira, de Plínio Salgado, tinha inspiração fascista, com camisas verdes e o lema “Deus, Pátria e Família”. Do outro lado estava a Aliança Nacional Libertadora, antifascista. A Lei Agamenon (1945) recriou partidos nacionais e marcou eleições; surgiram UDN, PSD e PTB.',
      pontosChave: ['PSD e PTB nasceram ligados a Vargas; a UDN, contra ele.'],
    },
  ],
  'geo-goias-df-sergipe': [
    {
      titulo: 'Campo no Distrito Federal e os Xokó em Sergipe',
      conteudo:
        'O Programa de Assentamento Dirigido do Distrito Federal (PAD-DF), de 1977, levou agricultura moderna de grãos ao Cerrado do entorno. Planaltina e Brazlândia já existiam antes de Brasília e viraram regiões administrativas, com forte crescimento urbano. Em Sergipe, o povo Xokó vive na Ilha de São Pedro, em Porto da Folha, às margens do São Francisco, depois de longa luta pela terra.',
    },
  ],
  'qui-atomistica-tabela-ligacoes': [
    {
      titulo: 'Números quânticos',
      conteudo:
        'Quatro números descrevem o elétron. Principal (n): nível, de 1 em diante. Secundário (l): subnível, de 0 até n − 1; s é 0, p é 1, d é 2, f é 3. Magnético (m): orbital, de −l até +l. Spin: +1/2 ou −1/2. Exemplo: para n = 1, só existe l = 0; l = 1 nesse nível é impossível. Pelo princípio de Pauli, dois elétrons do mesmo átomo não têm os quatro números iguais.',
      pontosChave: ['Confira nesta ordem: n ≥ 1, l < n e m entre −l e +l.'],
    },
  ],
  'cont-plano-contas-operacoes-diversas': [
    {
      titulo: 'Balancete de verificação',
      conteudo:
        'Lista as contas e testa se a soma dos débitos é igual à dos créditos. Com duas colunas, mostra só os saldos. Com quatro, movimento e saldos. Com seis, saldo inicial, movimento e saldo final. Com oito, acrescenta o saldo do período. Não prova que tudo está certo: lançamento em conta errada, com valor igual nos dois lados, passa sem ser visto.',
      pontosChave: ['Vai de duas a oito colunas.', 'Balancete fechado não garante ausência de erro.'],
    },
  ],
  'contab-estoques-depreciacao-provisoes': [
    {
      titulo: 'Perdas estimadas com clientes',
      conteudo:
        'A empresa estima quanto não vai receber e registra a perda antes do calote. Débito em despesa e crédito em conta redutora de clientes, no ativo. O valor bruto a receber continua visível, e o balanço mostra o líquido. Se o cliente não paga, a baixa usa a conta redutora, sem nova despesa. No IFRS atual (CPC 48), a estimativa segue a perda esperada.',
      pontosChave: ['A contrapartida é a conta redutora, não a própria conta de clientes.'],
    },
  ],
  'contab-bp-dre-lei6404': [
    {
      titulo: 'Operações descontinuadas',
      conteudo:
        'Quando a empresa encerra ou põe à venda uma linha de negócio importante, o resultado dela aparece separado na DRE, em linha única e líquido de tributos, depois do resultado das operações que continuam (CPC 31). Assim o leitor compara só o que vai seguir existindo. A lei não usa mais a expressão “resultado não operacional”.',
    },
  ],
  'contab-cpc00-equacao': [
    {
      titulo: 'Custo histórico e valor atual',
      conteudo:
        'Custo histórico usa o preço da transação que criou o item. É simples e fácil de conferir. Valor atual atualiza a medida: valor justo, valor em uso, valor de cumprimento e custo corrente. Passivo atuarial, como plano de aposentadoria, não tem preço de transação: depende de estimativas de vida, salário e juros. Por isso o custo histórico serve mal para ele.',
    },
  ],
  'inf-internet-busca-software-livre-ia': [
    {
      titulo: 'Como a IA generativa escreve',
      conteudo:
        'O modelo de linguagem divide o texto em pedaços, os tokens, e calcula qual é o próximo mais provável, dado o pedido e o que já escreveu. Repete o passo até terminar: isso é geração autorregressiva. Ele não consulta uma verdade guardada, então pode produzir erro com aparência de certeza, a chamada alucinação. Informação sensível não deve ser colada em ferramenta pública, e toda resposta usada no serviço precisa de conferência humana.',
      pontosChave: ['Token não é sinônimo de palavra: pode ser um pedaço dela.'],
    },
  ],
  'inf-office-calc-navegadores-lgpd': [
    {
      titulo: 'Preenchimento Relâmpago',
      conteudo:
        'No Excel, digite na primeira linha o resultado que você quer, como “Acre - AC” a partir de duas colunas, e use Dados > Preenchimento Relâmpago ou Ctrl+E. O programa percebe o padrão e completa as outras linhas. O resultado é texto fixo: se a origem mudar, ele não se atualiza, ao contrário de uma fórmula.',
      pontosChave: ['Ctrl+E no Excel em português e em inglês.'],
    },
  ],
  'inf-windows-linux-comandos-permissoes': [
    {
      titulo: 'Metadados do arquivo',
      conteudo:
        'São dados sobre o arquivo, não o conteúdo dele: tamanho, tipo, autor, datas de criação, de modificação e de último acesso. No Windows, veja em Propriedades, com o botão direito ou Alt+Enter. Copiar para outra pasta costuma mudar a data de criação e manter a de modificação. Na perícia, trabalha-se sobre uma cópia, porque abrir o original pode alterar esses dados.',
    },
  ],
  'arq-gestao-ciclo-classificacao': [
    {
      titulo: 'Espécie e tipo documental',
      conteudo:
        'Espécie é a forma do documento pelas informações que ele traz: relatório, ata, contrato, certidão. Tipo é a espécie somada à atividade que a gerou: relatório de investigação, ata de reunião, contrato de locação. Formato é a configuração física, como folha ou livro. Gênero é a linguagem: textual, iconográfico, sonoro.',
      pontosChave: ['Relatório: espécie. Relatório de investigação: tipo.'],
    },
  ],
  'penal-teoria-crime-erro': [
    {
      titulo: 'Culpa e omissão que vale como ação',
      conteudo:
        'Crime culposo nasce de imprudência (agir sem cuidado), negligência (deixar de cuidar) ou imperícia (falta de técnica de quem devia ter). Só é punido se a lei disser (CP, art. 18). Na culpa consciente, o agente prevê o resultado e acredita que vai evitá-lo; no dolo eventual, prevê e aceita. Na omissão imprópria, responde pelo resultado quem tinha o dever de evitá-lo e podia agir: por lei, por ter assumido a responsabilidade ou por ter criado o risco (art. 13, § 2º).',
      pontosChave: ['Salva-vidas que vê o afogamento e não age responde pela morte.', 'Poder agir também é requisito: ninguém é obrigado ao impossível.'],
    },
  ],
  'lei-drogas-porte-trafico': [
    {
      titulo: 'Perda dos bens do tráfico',
      conteudo:
        'Na sentença, o juiz decide sobre a perda dos bens apreendidos (Lei 11.343, art. 63), que vão para o Funad, o fundo nacional antidrogas. A apreensão de veículos e objetos é comunicada de imediato ao juízo (art. 61). Com interesse público, a polícia pode usar o bem, com ordem judicial, Ministério Público ouvido e avaliação feita antes (art. 62). Glebas com cultivo ilegal são expropriadas sem indenização (CF, art. 243).',
      pontosChave: ['Quem diz em dez dias se há interesse público no bem é o órgão gestor do Funad.'],
    },
  ],
  'inf-hardware-memorias-armazenamento': [
    {
      titulo: 'Discos ópticos',
      conteudo:
        'ROM só lê: o conteúdo vem gravado de fábrica. R grava uma vez. RW grava e regrava. A capacidade cresce do CD (cerca de 700 MB) para o DVD (4,7 GB em uma camada) e o Blu-ray (25 GB em uma camada). A leitura é por laser, não por campo magnético, como no HD.',
      pontosChave: ['R: uma vez. RW: várias vezes.'],
    },
  ],
  'qui-instrumental-espectro-cromatografia': [
    {
      titulo: 'Eficiência da coluna',
      conteudo:
        'A coluna cromatográfica é tratada como uma pilha de pratos teóricos. Quanto mais pratos (N), mais estreitos os picos e melhor a separação. A altura do prato é H = L/N, com L sendo o comprimento da coluna: quanto menor H, mais eficiente. Um cálculo comum é N = 16 · (tempo de retenção ÷ largura da base do pico)².',
      pontosChave: ['Muitos pratos baixos: coluna eficiente.'],
    },
  ],
};
