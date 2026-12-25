import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'dir-civil';

export const MODULO_DIREITO_CIVIL: ModuloDisciplinaTeoria = {
  id: 'direito-civil-empresarial',
  nome: 'Direito Civil e Noções de Empresarial',
  sigla: 'CIVIL',
  concursosAlvo: ['pcto-investigador', 'pf-agente'],
  descricao:
    'LINDB, pessoas, negócio jurídico, prescrição, responsabilidade civil, posse e propriedade e o essencial de Direito Empresarial.',
  topicos: [
    aula({
      id: 'civ-lindb-pessoas-personalidade',
      titulo: 'LINDB, Pessoa Natural, Personalidade e Pessoa Jurídica',
      subtitulo: 'Vigência da lei, capacidade, direitos da personalidade, domicílio e desconsideração da personalidade jurídica',
      disciplina,
      base: [
        'LINDB, art. 1º: a lei começa a vigorar 45 dias depois de publicada, salvo disposição contrária; no exterior, 3 meses',
        'Arts. 3º e 4º do CC: absolutamente incapaz é só o menor de 16 anos; relativamente incapazes, os de 16 a 18 e outros',
        'Arts. 11 a 21 do CC: direitos da personalidade são intransmissíveis e irrenunciáveis, com exceções previstas em lei',
        'Art. 50 do CC: desconsideração por abuso da personalidade, com desvio de finalidade ou confusão patrimonial',
      ],
      resumo:
        'Personalidade começa no nascimento com vida; a lei protege o nascituro desde a concepção. Capacidade de direito todos têm; a de exercício depende de idade e condição. Desde 2015, deficiência não torna ninguém absolutamente incapaz. Na pessoa jurídica, a regra é a separação do patrimônio; a desconsideração é exceção e exige abuso.',
      secoes: [
        [
          'LINDB: vigência, revogação e conflito de leis',
          'Entre a publicação e a vigência existe a vacatio legis, contada incluindo a data da publicação e o último dia do prazo; a lei entra em vigor no dia seguinte à consumação. Correção de texto de lei já em vigor é lei nova. A lei posterior revoga a anterior quando declara, quando é incompatível ou quando regula inteiramente a matéria. Não há repristinação automática. A lei nova respeita o ato jurídico perfeito, o direito adquirido e a coisa julgada. Na omissão, o juiz usa analogia, costumes e princípios gerais, nessa ordem.',
          ['Ninguém se escusa de cumprir a lei alegando que não a conhece.', 'Lei geral nova, a par da especial, não a revoga.'],
        ],
        [
          'Personalidade, capacidade e emancipação',
          'Absolutamente incapaz: menor de 16 anos; seus atos sem representação são nulos. Relativamente incapazes: maiores de 16 e menores de 18, ébrios habituais e viciados em tóxico, quem não pode exprimir a vontade e os pródigos; seus atos sem assistência são anuláveis. A emancipação ocorre por concessão dos pais em escritura pública (a partir de 16 anos, sem homologação judicial), por sentença, casamento, emprego público efetivo, colação de grau em curso superior ou estabelecimento com economia própria aos 16. A personalidade termina com a morte; a presumida, sem decretação de ausência, cabe quando é extremamente provável a morte de quem estava em perigo de vida ou do desaparecido em campanha até 2 anos após a guerra.',
          ['O pródigo só fica limitado em atos patrimoniais.', 'Comoriência: não sabendo quem morreu primeiro, presumem-se mortes simultâneas.'],
        ],
        [
          'Direitos da personalidade',
          'Protegem corpo, nome, imagem, honra e vida privada. É proibido dispor do próprio corpo quando importa diminuição permanente da integridade física, salvo por exigência médica ou para transplante. Ninguém é constrangido a tratamento médico com risco de vida. O pseudônimo usado em atividades lícitas tem a mesma proteção do nome. O morto tem a memória protegida: podem agir o cônjuge e os parentes em linha reta ou colateral até o quarto grau (no caso da imagem, cônjuge, ascendentes e descendentes). Biografias não precisam de autorização prévia (STF, ADI 4.815).',
          ['Uso não autorizado de imagem com fim econômico dispensa prova do prejuízo (Súmula 403 do STJ).'],
        ],
        [
          'Domicílio',
          'É o lugar onde a pessoa estabelece residência com ânimo definitivo. Quem tem várias residências onde vive alternadamente pode ser encontrado em qualquer delas. Para as relações profissionais, vale o lugar onde a profissão é exercida. Sem residência habitual, o lugar onde for encontrada. Têm domicílio necessário: o incapaz (o do representante), o servidor público (onde exerce permanentemente as funções), o militar (onde servir; Marinha e Aeronáutica, a sede do comando), o marítimo (onde o navio estiver matriculado) e o preso (onde cumpre a sentença).',
          ['Preso provisório não tem domicílio necessário: a lei fala em cumprir sentença.'],
        ],
        [
          'Pessoa jurídica e desconsideração',
          'A pessoa jurídica de direito privado nasce com o registro. Associação não tem fins econômicos; fundação nasce de dotação de bens, por escritura ou testamento, com fim previsto em lei e fiscalização do Ministério Público. A desconsideração exige desvio de finalidade (uso para lesar credores e praticar ilícitos) ou confusão patrimonial (ausência de separação de fato). Só atinge os sócios ou administradores beneficiados, direta ou indiretamente. O fim irregular da empresa ou a falta de bens, sozinhos, não bastam no Código Civil. No consumidor, vale a teoria menor: basta a insolvência ou o obstáculo ao ressarcimento.',
          ['Desconsideração inversa: atinge bens da empresa por dívida do sócio.', 'A mera existência de grupo econômico não autoriza a desconsideração.'],
        ],
      ],
      tabela: {
        titulo: 'Incapacidade e efeito do ato',
        colunas: ['Pessoa', 'Incapacidade', 'Como age', 'Ato sem isso'],
        linhas: [
          ['Menor de 16 anos', 'Absoluta', 'Representada', 'Nulo'],
          ['16 e 17 anos', 'Relativa', 'Assistida', 'Anulável'],
          ['Pródigo', 'Relativa', 'Assistido em atos patrimoniais', 'Anulável'],
          ['Pessoa com deficiência que exprime a vontade', 'Nenhuma', 'Por si', 'Válido'],
        ],
      },
      mnemonicos: [
        ['RIA e AIR', 'Relativamente Incapaz é Assistido; Absolutamente Incapaz é Representado', 'Leia as siglas ao contrário uma da outra e nunca mais troque assistência por representação.'],
        ['SIMMP', 'Servidor, Incapaz, Militar, Marítimo e Preso', 'As cinco pessoas com domicílio necessário (art. 76).'],
      ],
      dicas: [
        'Alternativa que lista "enfermos mentais" como absolutamente incapazes usa a redação anterior a 2016.',
        'Código Civil: abuso. Consumidor e ambiental: basta insolvência.',
      ],
      pegadinhas: [
        ['Só o menor de 16 anos é absolutamente incapaz.', 'Incluir pessoas com deficiência no rol do art. 3º.'],
        ['Pseudônimo lícito goza da proteção do nome.', 'Tratar pseudônimo como anonimato.'],
        ['A repristinação precisa ser expressa.', 'Dizer que revogada a lei revogadora, a antiga volta sozinha.'],
      ],
      armadilha: 'Na contagem da vacatio, inclui-se o dia da publicação e o último dia. É diferente da contagem dos prazos em geral, que exclui o primeiro.',
      exemplo: {
        titulo: 'Empresa sem bens',
        cenario: 'Credor civil descobre que a empresa devedora fechou sem dar baixa e não tem bens. Pede para penhorar a casa do sócio.',
        passos: [
          'Relação civil comum: aplica-se o art. 50 do CC, teoria maior.',
          'É preciso provar desvio de finalidade ou confusão patrimonial.',
          'Fechamento irregular e falta de bens não bastam.',
        ],
        conclusao: 'Pedido negado se não houver prova do abuso. Se fosse relação de consumo, a insolvência poderia bastar.',
      },
      quiz: [
        ['Lei publicada sem dizer quando entra em vigor vale, no Brasil, após:', ['30 dias', '45 dias', '3 meses', '1 ano'], 1, 'Art. 1º da LINDB.'],
        ['Contrato assinado por pessoa de 17 anos, sem assistência, é:', ['Nulo', 'Anulável', 'Inexistente', 'Válido sempre'], 1, 'Incapacidade relativa: art. 171, I, do CC.'],
      ],
    }),
    aula({
      id: 'civ-negocio-juridico-prescricao',
      titulo: 'Negócio Jurídico, Defeitos, Nulidades, Prescrição e Decadência',
      subtitulo: 'Erro, dolo, coação, estado de perigo, lesão, fraude, simulação, condição, termo e prazos',
      disciplina,
      base: [
        'Art. 104 do CC: agente capaz, objeto lícito, possível, determinado ou determinável, e forma prescrita ou não defesa em lei',
        'Arts. 138 a 165: defeitos que tornam o negócio anulável; prazo de decadência de 4 anos (art. 178)',
        'Arts. 166 e 167: negócio nulo e simulação',
        'Arts. 189 a 211: prescrição e decadência; prazo geral de 10 anos (art. 205)',
      ],
      resumo:
        'Guarde a divisão: defeito do consentimento (erro, dolo, coação, estado de perigo e lesão) e fraude contra credores tornam o negócio anulável; a simulação torna nulo. Nulo não se confirma nem se convalida com o tempo; anulável pode ser confirmado. Prescrição atinge a pretensão; decadência atinge o próprio direito.',
      secoes: [
        [
          'Defeitos do negócio jurídico',
          'Erro: engano espontâneo e substancial. Dolo: engano provocado por outro; o acidental só gera perdas e danos. Coação: ameaça que incute fundado temor de dano iminente à pessoa, à família ou aos bens; não é coação o exercício normal de um direito nem o simples temor reverencial. Estado de perigo: assume obrigação excessivamente onerosa para salvar a si ou a familiar de grave dano conhecido pela outra parte. Lesão: por premente necessidade ou inexperiência, assume prestação manifestamente desproporcional; não exige que o outro saiba. Fraude contra credores: devedor insolvente desfaz-se de bens.',
          ['Estado de perigo exige dolo de aproveitamento; lesão, não.', 'Na lesão, o negócio se salva se for oferecido suplemento ou redução do proveito.'],
        ],
        [
          'Nulo x anulável',
          'Nulo (arts. 166 e 167): celebrado por absolutamente incapaz, objeto ilícito, impossível ou indeterminável, motivo determinante comum ilícito, sem a forma ou a solenidade da lei, com o fim de fraudar lei imperativa, ou simulado. Pode ser alegado por qualquer interessado e pelo Ministério Público, e o juiz o reconhece de ofício. Anulável (art. 171): por incapacidade relativa ou vício. Só os interessados alegam, não há reconhecimento de ofício e pode ser confirmado. Prazo: 4 anos; quando a lei diz que é anulável sem prazo, 2 anos da conclusão do ato.',
          ['Na simulação, subsiste o negócio que se dissimulou, se válido na substância e na forma.', 'Instrumento antedatado ou pós-datado é caso de simulação.'],
        ],
        [
          'Condição, termo e encargo',
          'Condição: evento futuro e incerto, vindo só da vontade das partes; a suspensiva impede adquirir o direito; a resolutiva o extingue. Termo: evento futuro e certo; o inicial suspende o exercício, não a aquisição. Encargo ou modo: obrigação imposta em liberalidade; não suspende a aquisição nem o exercício. São ilícitas as condições que privam o negócio de todo efeito ou o sujeitam ao puro arbítrio de uma das partes.',
          ['Condição usa "se"; termo usa "quando"; encargo usa "para que".'],
        ],
        [
          'Prescrição',
          'Violado o direito, nasce a pretensão, que se extingue pela prescrição. Prazo geral: 10 anos. Especiais mais importantes: 1 ano (hospedeiros e fornecedores de víveres para consumo no local), 2 anos (prestação de alimentos), 3 anos (aluguéis, enriquecimento sem causa e reparação civil), 4 anos (tutela) e 5 anos (dívida líquida em instrumento e honorários). A Lei 15.579/2026 criou prazo de 20 anos, contado dos 18 anos da vítima, para a reparação civil de criança ou adolescente vítima de crime sexual. Os prazos não podem ser alterados pelas partes. A renúncia só vale depois de consumada. A interrupção ocorre uma única vez e reinicia o prazo. Não corre contra o absolutamente incapaz nem entre cônjuges na constância do casamento.',
          ['Contra o relativamente incapaz a prescrição corre.', 'O juiz reconhece a prescrição de ofício.'],
        ],
        [
          'Decadência e ato ilícito',
          'A decadência extingue direito potestativo, em geral de constituir ou desconstituir relação. Salvo disposição em contrário, não se suspende nem se interrompe, mas não corre contra o absolutamente incapaz. A legal não pode ser renunciada, e a renúncia é nula; a convencional pode ser alegada em qualquer grau pela parte, mas o juiz não a supre. Ato ilícito é violar direito e causar dano por ação ou omissão voluntária, negligência ou imprudência (art. 186); também o abuso de direito (art. 187). Não são ilícitos a legítima defesa, o exercício regular e a remoção de perigo iminente.',
          ['Renúncia à decadência legal: nula, e não anulável.'],
        ],
      ],
      tabela: {
        titulo: 'Prescrição x decadência',
        colunas: ['Critério', 'Prescrição', 'Decadência legal'],
        linhas: [
          ['O que extingue', 'A pretensão', 'O direito'],
          ['Suspende ou interrompe', 'Sim', 'Em regra, não'],
          ['Renúncia', 'Só depois de consumada', 'Nula'],
          ['Partes mudam o prazo', 'Não', 'Não; só a convencional é criada por elas'],
          ['Juiz de ofício', 'Sim', 'Sim'],
        ],
      },
      mnemonicos: [
        ['SIMULAÇÃO = NULO', 'É a única do grupo que gera nulidade', 'Erro, dolo, coação, estado de perigo, lesão e fraude contra credores: anulável.'],
        ['SE, QUANDO, PARA', 'Condição, termo e encargo', 'Palavras que denunciam cada elemento.'],
      ],
      dicas: [
        'Hospital que exige cheque caução para atender: estado de perigo.',
        'Coação gera anulabilidade e pode ser confirmada depois de cessada.',
      ],
      pegadinhas: [
        ['Coação torna o negócio anulável.', 'Dizer que é nulo de pleno direito e não admite confirmação.'],
        ['Simulação torna o negócio nulo.', 'Incluí-la entre as causas de anulabilidade, como no Código de 1916.'],
        ['As partes não podem mudar prazo de prescrição.', 'Aceitar cláusula que amplia o prazo.'],
      ],
      armadilha: 'Prazo para pedir a anulação por coação começa quando ela cessa; por erro, dolo, estado de perigo, lesão e fraude, do dia do negócio. A banca troca os marcos.',
      exemplo: {
        titulo: 'Venda pela metade do preço',
        cenario: 'Pessoa em apuros vende imóvel de R$ 400 mil por R$ 150 mil para pagar cirurgia do filho. O comprador não sabia do motivo.',
        passos: [
          'Prestação manifestamente desproporcional por premente necessidade.',
          'O comprador não sabia do perigo: não é estado de perigo.',
          'A lesão não exige conhecimento da outra parte.',
        ],
        conclusao: 'Lesão. O negócio é anulável em 4 anos, mas se mantém se o comprador completar o preço.',
      },
      quiz: [
        ['O negócio jurídico simulado é:', ['Válido', 'Anulável em 4 anos', 'Nulo', 'Inexistente'], 2, 'Art. 167 do CC.'],
        ['O prazo para anular negócio por dolo é de:', ['2 anos', '3 anos', '4 anos', '10 anos'], 2, 'Art. 178, II, do CC, contado do dia em que se realizou o negócio.'],
      ],
    }),
    aula({
      id: 'civ-responsabilidade-obrigacoes',
      titulo: 'Obrigações e Responsabilidade Civil',
      subtitulo: 'Solidariedade, pagamento, mora, dano moral, responsabilidade objetiva, por fato de terceiro e independência das instâncias',
      disciplina,
      base: [
        'Art. 927 do CC: quem causa dano por ato ilícito fica obrigado a repará-lo; parágrafo único: responsabilidade objetiva nos casos da lei ou em atividade de risco',
        'Arts. 932 e 933: pais, tutores, empregadores, hotéis e quem participou do produto do crime respondem ainda que sem culpa',
        'Art. 935: a responsabilidade civil independe da criminal, mas não se discute mais a existência do fato ou a autoria decididas no crime',
        'Art. 265: a solidariedade não se presume; resulta da lei ou da vontade das partes',
      ],
      resumo:
        'Para haver dever de indenizar: conduta, dano, nexo e, em regra, culpa. A responsabilidade objetiva dispensa a culpa, nunca o nexo. Pais respondem pelos filhos menores sem prova de culpa. Absolvição criminal por falta de provas não impede ação civil; absolvição por inexistência do fato ou negativa de autoria, sim.',
      secoes: [
        [
          'Modalidades e solidariedade',
          'Obrigações de dar, fazer e não fazer; divisíveis e indivisíveis; alternativas (a escolha é do devedor, se nada foi dito). Na solidariedade passiva, o credor cobra de qualquer devedor a dívida toda; quem paga tem direito de regresso pela cota dos demais. Convertida em perdas e danos, a solidariedade continua; a indivisibilidade cessa. A remissão feita a um devedor solidário aproveita aos outros só na parte dele.',
          ['Solidariedade nunca se presume.', 'Exonerar um devedor da solidariedade não libera os demais.'],
        ],
        [
          'Pagamento e mora',
          'O pagamento se faz, em regra, no domicílio do devedor (dívida quesível). A entrega do título ao devedor firma a presunção de pagamento, afastada se o credor provar a falta em 60 dias. O credor não é obrigado a receber coisa diversa, ainda que mais valiosa, nem por partes se não foi ajustado. Mora do devedor: não paga no tempo, lugar e forma; responde inclusive por caso fortuito, salvo se provar que o dano ocorreria de todo modo. Formas especiais: consignação, sub-rogação, imputação, dação, novação, compensação, confusão e remissão.',
          ['Quitação da última parcela presume pagas as anteriores.', 'Dação em pagamento exige acordo do credor.'],
        ],
        [
          'Responsabilidade subjetiva e objetiva',
          'Subjetiva: exige culpa em sentido amplo, em grau leve que seja. Objetiva: dispensa a culpa em atividade de risco, nas relações de consumo, no fato de animal, na ruína de prédio, na queda de coisas e na responsabilidade do Estado. Excluem o nexo: culpa exclusiva da vítima, fato exclusivo de terceiro, caso fortuito e força maior. Culpa concorrente reduz a indenização. O incapaz responde com seus bens, de forma subsidiária e equitativa, se o responsável não puder pagar.',
          ['Banco responde objetivamente por fraude de terceiro ligada à atividade (Súmula 479 do STJ).', 'Estado de necessidade não é ilícito, mas pode gerar dever de indenizar o dono da coisa que não causou o perigo.'],
        ],
        [
          'Fato de terceiro',
          'Respondem sem culpa própria: os pais pelos filhos menores sob sua autoridade e em sua companhia; o tutor e o curador; o empregador por empregados no exercício do trabalho ou em razão dele; os donos de hotéis e escolas que hospedam por dinheiro; e quem gratuitamente participou do produto do crime, até a quantia concorrente. Quem paga tem regresso, exceto contra descendente absoluta ou relativamente incapaz.',
          ['A responsabilidade é objetiva para o responsável, mas exige que o causador tenha agido com culpa.'],
        ],
        [
          'Danos e independência das instâncias',
          'Dano material abrange o que se perdeu e o que se deixou de ganhar. Dano moral, estético e material são cumuláveis (Súmulas 37 e 387 do STJ). Pessoa jurídica pode sofrer dano moral (Súmula 227). A condenação penal torna certa a obrigação de indenizar. A absolvição por inexistência do fato, por prova de que o réu não participou ou por excludente de ilicitude reconhecida repercute no cível; por falta de provas, por não ser crime ou por prescrição, não impede a ação.',
          ['A indenização mede-se pela extensão do dano (art. 944).', 'Prazo da reparação civil: 3 anos.'],
        ],
      ],
      tabela: {
        titulo: 'Sentença penal e ação civil',
        colunas: ['Decisão penal', 'Cabe indenização no cível?'],
        linhas: [
          ['Condenação definitiva', 'Sim, com obrigação certa'],
          ['Absolvição por inexistência do fato', 'Não'],
          ['Absolvição por prova de que não foi o autor', 'Não'],
          ['Absolvição por falta de provas', 'Sim'],
          ['Extinção da punibilidade', 'Sim'],
          ['Arquivamento do inquérito', 'Sim'],
        ],
      },
      mnemonicos: [
        ['CDN + C', 'Conduta, Dano, Nexo e Culpa', 'Os três primeiros são sempre exigidos; a culpa cai na objetiva.'],
        ['FATO e AUTOR', 'Só essas duas decisões criminais fecham a porta do cível', 'Art. 935 do CC.'],
      ],
      dicas: [
        'Responsabilidade objetiva sem nexo não existe: procure a quebra do nexo na narrativa.',
        'A alternativa "a solidariedade se presume" está sempre errada.',
      ],
      pegadinhas: [
        ['Pais respondem ainda que não haja culpa deles.', 'Exigir prova de falha na vigilância.'],
        ['Absolvição por falta de provas não impede a indenização.', 'Afirmar que toda absolvição faz coisa julgada no cível.'],
        ['Credor não é obrigado a receber coisa mais valiosa.', 'Dizer que ele deve aceitar porque não há prejuízo.'],
      ],
      armadilha: 'O art. 935 começa dizendo que a responsabilidade civil independe da criminal. A banca corta a segunda parte: quando o crime já decidiu a existência do fato e a autoria, isso não se rediscute.',
      exemplo: {
        titulo: 'Entregador e atropelamento',
        cenario: 'Entregador, a serviço da loja, atropela pedestre por excesso de velocidade. Na ação penal, é absolvido por falta de provas. O pedestre processa a loja.',
        passos: [
          'Houve conduta culposa do empregado, dano e nexo.',
          'A loja responde objetivamente pelo empregado (arts. 932, III, e 933).',
          'Absolvição por falta de provas não vincula o cível.',
        ],
        conclusao: 'A loja pode ser condenada e depois cobrar do empregado em ação de regresso.',
      },
      quiz: [
        ['A solidariedade entre devedores:', ['Presume-se', 'Decorre da lei ou da vontade das partes', 'Depende de sentença', 'Só existe em contrato público'], 1, 'Art. 265 do CC.'],
        ['Não se pode mais discutir no cível, quando já decididas no juízo criminal:', ['O valor do dano', 'A existência do fato e a autoria', 'A culpa concorrente', 'A mora'], 1, 'Art. 935 do CC.'],
      ],
    }),
    aula({
      id: 'civ-bens-posse-propriedade',
      titulo: 'Bens, Posse, Propriedade e Direitos Reais',
      subtitulo: 'Classificação dos bens, posse e detenção, usucapião, acessão, usufruto e servidão',
      disciplina,
      base: [
        'Arts. 79 a 103 do CC: bens imóveis, móveis, fungíveis, consumíveis, divisíveis, principais e públicos',
        'Art. 1.196: possuidor é quem tem de fato o exercício, pleno ou não, de algum dos poderes da propriedade',
        'Arts. 1.238 a 1.244 do CC e arts. 183 e 191 da CF: usucapião',
        'Art. 1.225: rol dos direitos reais',
      ],
      resumo:
        'Posse é situação de fato protegida pelo direito; propriedade é o direito. Quem conserva a coisa em nome de outro, como o caseiro, é detentor, e não possuidor. Na usucapião, a prova cobra prazos. Imóvel se transfere com registro; móvel, com a entrega.',
      secoes: [
        [
          'Classificação dos bens',
          'Imóveis: o solo e tudo que se incorpora a ele; por lei, também os direitos reais sobre imóveis e a sucessão aberta. Continuam imóveis as edificações removidas inteiras para outro local e os materiais separados provisoriamente para reemprego. Móveis: suscetíveis de movimento próprio ou remoção; por lei, energias com valor econômico, direitos reais sobre móveis e direitos pessoais patrimoniais. Fungíveis podem ser trocados por outros da mesma espécie, qualidade e quantidade. Pertenças se destinam ao uso de outro bem e, em regra, não seguem o principal.',
          ['Benfeitorias: necessárias conservam, úteis facilitam o uso, voluptuárias embelezam.', 'Bens públicos de uso comum e especial são inalienáveis enquanto conservarem a qualificação; nenhum bem público se usucape.'],
        ],
        [
          'Posse e seus efeitos',
          'Posse justa não é violenta, clandestina nem precária. Posse de boa-fé: o possuidor ignora o vício. O possuidor de boa-fé fica com os frutos percebidos, é indenizado pelas benfeitorias necessárias e úteis e tem direito de retenção; o de má-fé só é ressarcido pelas necessárias, sem retenção. Ações: reintegração (esbulho), manutenção (turbação) e interdito proibitório (ameaça). O possuidor pode se defender por força própria, desde que o faça logo e sem excesso.',
          ['O caseiro é fâmulo da posse: detentor.', 'Atos de mera permissão ou tolerância não induzem posse.'],
        ],
        [
          'Aquisição da propriedade imóvel',
          'Registro do título, acessão, usucapião e sucessão. Usucapião extraordinária: 15 anos, sem título nem boa-fé; 10 se houver moradia ou obras produtivas. Ordinária: 10 anos com justo título e boa-fé; 5 se o imóvel foi comprado com registro depois cancelado e há moradia ou investimento. Especial urbana: até 250 m², 5 anos, moradia, sem outro imóvel. Especial rural: até 50 hectares, 5 anos, moradia e trabalho. Familiar: até 250 m², 2 anos, contra quem abandonou o lar. Acessões: ilhas, aluvião, avulsão, abandono de álveo, plantações e construções.',
          ['Aluvião é lento e imperceptível; avulsão é súbita e pode gerar indenização em 1 ano.', 'Construção em terreno alheio de boa-fé que vale muito mais que o solo pode dar a propriedade ao construtor, com indenização.'],
        ],
        [
          'Aquisição de móveis',
          'Tradição é a regra. Também ocupação (coisa sem dono), achado de tesouro (metade para o dono do prédio e metade para quem achou por acaso), usucapião (3 anos com justo título e boa-fé; 5 sem), especificação (transformar matéria-prima alheia em espécie nova), confusão (líquidos), comistão (sólidos) e adjunção (justaposição). Quem acha coisa perdida deve restituir ou entregar à autoridade; não o fazendo em 15 dias, comete apropriação de coisa achada.',
          ['Achado não é furto nem dá propriedade.'],
        ],
        [
          'Direitos reais sobre coisa alheia',
          'Superfície: construir ou plantar em terreno alheio por tempo determinado. Servidão: utilidade de um prédio sobre outro; não se presume e precisa de registro. Usufruto: usar e perceber frutos; é inalienável, mas o exercício pode ser cedido; extingue-se com a morte do usufrutuário e não passa aos herdeiros. Uso: conforme as necessidades da família. Habitação: só morar, sem alugar nem emprestar. Garantias: penhor (móveis), hipoteca (imóveis) e anticrese (frutos do imóvel).',
          ['O nu-proprietário conserva a posse indireta e pode reaver a coisa.', 'Cláusula que autoriza o credor a ficar com o bem é nula.'],
        ],
      ],
      tabela: {
        titulo: 'Usucapião de imóveis',
        colunas: ['Espécie', 'Prazo', 'Exigência que a identifica'],
        linhas: [
          ['Extraordinária', '15 anos (10 com moradia ou obras)', 'Dispensa título e boa-fé'],
          ['Ordinária', '10 anos (5 em caso especial)', 'Justo título e boa-fé'],
          ['Especial urbana', '5 anos', 'Até 250 m², moradia, único imóvel'],
          ['Especial rural', '5 anos', 'Até 50 hectares, trabalho e moradia'],
          ['Familiar', '2 anos', 'Ex-cônjuge abandonou o lar, até 250 m²'],
        ],
      },
      mnemonicos: [
        ['ER · TM · AI', 'Esbulho, Reintegração; Turbação, Manutenção; Ameaça, Interdito proibitório', 'Escolha da ação possessória.'],
        ['GRUD', 'Gozar, Reaver, Usar e Dispor', 'Poderes do proprietário, art. 1.228.'],
      ],
      dicas: [
        'Se a questão fala em caseiro, motorista ou empregado, pense em detenção.',
        'Bem público não se usucape em nenhuma hipótese.',
      ],
      pegadinhas: [
        ['O usufruto termina com a morte do usufrutuário.', 'Transmiti-lo aos herdeiros.'],
        ['O possuidor de má-fé recebe pelas benfeitorias necessárias.', 'Negar qualquer ressarcimento.'],
        ['A propriedade do imóvel se transfere com o registro.', 'Afirmar que basta a escritura ou o contrato quitado.'],
      ],
      armadilha: 'Usufruto "transmissível aos herdeiros" e habitação "com direito de alugar" são frases feitas para errar: os dois são personalíssimos em sua medida.',
      exemplo: {
        titulo: 'Terreno ocupado há 6 anos',
        cenario: 'Uma família ocupa, há 6 anos e sem oposição, um terreno particular de 200 m² em área urbana, onde mora. Não tem outro imóvel nem documento.',
        passos: [
          'Área até 250 m², urbana, com moradia.',
          'Mais de 5 anos ininterruptos e sem oposição.',
          'Não é dona de outro imóvel.',
          'Título e boa-fé são dispensados.',
        ],
        conclusao: 'Preenche a usucapião especial urbana, desde que o imóvel não seja público.',
      },
      quiz: [
        ['Artesão que, de boa-fé, transforma mármore alheio em escultura adquire a propriedade por:', ['Ocupação', 'Tradição', 'Especificação', 'Comistão'], 2, 'Espécie nova que não pode voltar à forma anterior.'],
        ['A ação cabível contra o esbulho é:', ['Interdito proibitório', 'Reintegração de posse', 'Manutenção de posse', 'Imissão na posse'], 1, 'Esbulho é a perda da posse.'],
      ],
    }),
    aula({
      id: 'emp-nocoes-empresarial',
      titulo: 'Noções de Direito Empresarial',
      subtitulo: 'Empresário, estabelecimento, nome empresarial, sociedades, recuperação e falência',
      disciplina,
      base: [
        'Art. 966 do CC: empresário exerce profissionalmente atividade econômica organizada para a produção ou circulação de bens ou serviços',
        'Arts. 981 a 1.141 do CC: sociedades não personificadas e personificadas',
        'Arts. 1.052 a 1.087 do CC: sociedade limitada, inclusive com um único sócio',
        'Lei 11.101/2005: recuperação judicial, extrajudicial e falência',
      ],
      resumo:
        'Empresa é a atividade; empresário é quem a exerce; estabelecimento é o conjunto de bens. Não é empresário quem exerce profissão intelectual, científica, literária ou artística, salvo se isso for elemento de empresa. A sociedade por ações é sempre empresária; a cooperativa, sempre simples. Na limitada, a responsabilidade é restrita à quota, mas todos respondem pela integralização do capital.',
      secoes: [
        [
          'Empresário e registro',
          'A inscrição na Junta Comercial é obrigatória antes do início da atividade, mas não é ela que faz o empresário: quem exerce sem registro é irregular. O produtor rural só é equiparado a empresário se optar pelo registro. O incapaz pode continuar a empresa, com autorização judicial, mas não iniciar. São impedidos, entre outros, magistrados, membros do Ministério Público, servidores federais na gerência, militares da ativa e o condenado por crime falimentar não reabilitado. O impedido que exerce responde pelas obrigações.',
          ['Servidor pode ser sócio cotista ou acionista, sem administrar.'],
        ],
        [
          'Estabelecimento e nome',
          'Estabelecimento é o complexo de bens organizado para a empresa. No trespasse (venda), o adquirente responde pelos débitos anteriores contabilizados, e o alienante fica solidário por 1 ano. Sem autorização, o alienante não pode concorrer por 5 anos. Nome empresarial: firma usa nomes de sócios; denominação usa elemento de fantasia ou nome de sócio e indica o objeto. A limitada usa firma ou denominação com a palavra "limitada", cuja omissão torna os administradores responsáveis; a anônima usa só denominação, com indicação do objeto facultativa. O nome não pode ser vendido.',
          ['Marca é registrada no INPI, com proteção nacional; nome empresarial, na Junta, com proteção estadual.'],
        ],
        [
          'Tipos de sociedade',
          'Não personificadas: em comum (sem registro; sócios respondem ilimitada e solidariamente, com benefício de ordem, menos o que contratou) e em conta de participação (só o ostensivo aparece e responde). Personificadas: simples, em nome coletivo (só pessoas físicas, com responsabilidade solidária e ilimitada), comandita simples, limitada, anônima e comandita por ações. Na limitada, o sócio remisso é o que não integraliza: os demais podem cobrar, reduzir a quota ou excluí-lo.',
          ['Limitada unipessoal é permitida desde 2019; a EIRELI foi extinta.', 'O pacto interno que limita a responsabilidade no nome coletivo não vale contra terceiros.'],
        ],
        [
          'Dissolução e administração da limitada',
          'A sociedade se dissolve pelo fim do prazo, consenso unânime (prazo determinado), deliberação da maioria absoluta (prazo indeterminado), extinção da autorização para funcionar ou por decisão judicial. A falta de pluralidade de sócios deixou de ser causa. O sócio pode se retirar de sociedade por prazo indeterminado com aviso de 60 dias. O administrador não sócio pode ser designado.',
          ['Prazo indeterminado: maioria absoluta, e não unanimidade.'],
        ],
        [
          'Recuperação judicial e falência',
          'A recuperação judicial exige mais de 2 anos de atividade regular, não ser falido e não ter obtido recuperação nos últimos 5 anos. O plano é apresentado em 60 dias. O processamento suspende ações e execuções por 180 dias, prorrogáveis uma vez. Falência: por impontualidade em título acima de 40 salários mínimos, execução frustrada ou atos de falência. Na ordem dos créditos: trabalhistas até 150 salários mínimos por credor e acidentes de trabalho, garantia real até o valor do bem, tributários, quirografários, multas e subordinados. Não se aplica a empresa pública, sociedade de economia mista e instituição financeira.',
          ['Despesas do credor para tomar parte na recuperação ou falência não são exigíveis do devedor, salvo custas judiciais de litígio.', 'O foro é o do principal estabelecimento.'],
        ],
      ],
      tabela: {
        titulo: 'Responsabilidade dos sócios',
        colunas: ['Sociedade', 'Responsabilidade'],
        linhas: [
          ['Em comum', 'Ilimitada e solidária, subsidiária para quem não contratou'],
          ['Em nome coletivo', 'Ilimitada e solidária'],
          ['Limitada', 'Restrita à quota; todos respondem pela integralização'],
          ['Anônima', 'Preço de emissão das ações'],
        ],
      },
      mnemonicos: [
        ['ANÔNIMA sempre empresária, COOPERATIVA sempre simples', 'Classificação que não depende do objeto', 'Art. 982, parágrafo único, do CC.'],
      ],
      dicas: [
        'Procure se há registro: sem registro, sociedade em comum.',
        'Crédito trabalhista tem limite de 150 salários mínimos na falência; o excesso vira quirografário.',
      ],
      pegadinhas: [
        ['O registro não constitui a qualidade de empresário.', 'Dizer que sem registro não há empresário.'],
        ['Sociedade por prazo indeterminado se dissolve por maioria absoluta.', 'Exigir unanimidade.'],
        ['A EIRELI não existe mais.', 'Indicá-la como opção para atuar sozinho.'],
      ],
      armadilha: 'Na sociedade em comum, os bens particulares só respondem depois dos bens sociais, mas quem contratou pela sociedade perde esse benefício de ordem.',
      exemplo: {
        titulo: 'Loja sem registro',
        cenario: 'Duas pessoas abrem uma loja sem registrar o contrato. Uma delas compra mercadorias e não paga. O fornecedor quer penhorar o carro da outra.',
        passos: [
          'Sem registro: sociedade em comum.',
          'Os sócios respondem solidária e ilimitadamente.',
          'Quem não contratou tem benefício de ordem: primeiro os bens da sociedade.',
        ],
        conclusao: 'O carro só pode ser penhorado depois de esgotados os bens sociais. Já os bens de quem contratou respondem diretamente.',
      },
      quiz: [
        ['É sempre empresária, qualquer que seja o objeto:', ['Cooperativa', 'Sociedade simples', 'Sociedade por ações', 'Associação'], 2, 'Art. 982, parágrafo único.'],
        ['Para pedir recuperação judicial, a atividade regular deve ter mais de:', ['6 meses', '1 ano', '2 anos', '5 anos'], 2, 'Art. 48 da Lei 11.101/2005.'],
      ],
    }),
  ],
};
