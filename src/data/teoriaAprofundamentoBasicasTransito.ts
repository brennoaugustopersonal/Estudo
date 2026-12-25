import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

export const TEORIA_APROFUNDAMENTO_BASICAS_TRANSITO: Record<string, ConteudoAprofundadoTopico> = {
  'crase-regras-ouro': {
    secoesDoutrina: [
      {
        titulo: '1. Essência Fonética e Sintática da Crase: Os 6 Passos',
        conteudo:
          'Crase NÃO é um acento — é a contração (fusão) da preposição "a" (exigida por um verbo ou nome anterior) com o artigo definido feminino "a(s)" (ou com o "a" inicial dos pronomes demonstrativos aquele/aquela/aquilo ou relativo a qual/as quais). O acento indicador (`) chama-se acento grave. Para não errar, execute mentalmente os 3 testes: (1) O termo regente exige preposição "a"? (quem vai, vai A algum lugar; quem obedece, obedece A alguém; quem se refere, refere-se A algo); (2) A palavra seguinte é feminina e aceita artigo definido "a"?; (3) Substitua o substantivo feminino por um masculino equivalente: se "a" virar "AO" (ou "os" virar "AOS"), EXISTE CRASE! Ex.: "Entregou o laudo à delegada" → "Entregou o laudo AO delegado" (tem crase!). "Visitou a delegacia" → "Visitou O quartel" (não deu "AO", não tem crase!).',
        pontosChave: [
          'Troque por palavra masculina: A → AO = CRASE OBRIGATÓRIA! (Ex.: Refiro-me à lei = Refiro-me AO código).',
          'Nomes geográficos (Cidades/Estados/Países): "Vou A, volto DA = crase HÁ! Vou A, volto DE = crase PRA QUÊ?" Ex.: Foi à Bahia (volto DA Bahia). Foi a Imperatriz (volto DE Imperatriz → SEM crase! Salvo se especificada: Foi à Imperatriz do Rio Tocantins → crase!).',
        ],
      },
      {
        titulo: '2. Proibições Categóricas vs Casos Obrigatórios (Locuções, Horas e Pronomes)',
        conteudo:
          'Proibições absolutas: (1) Antes de palavra masculina ("Andou a pé", "Pagamento a prazo", "Solicitou apoio a peritos"); (2) Antes de verbo no infinitivo ("Passou a investigar", "Estou disposto a colaborar"); (3) Com "a" NO SINGULAR antes de palavra no PLURAL ("Dirigiu-se a autoridades competentes" → sem artigo, portanto sem crase!; se colocar "às autoridades", há artigo plural + preposição, logo COM crase); (4) Antes de artigo indefinido ("um/uma") e pronomes pessoais, indefinidos, relativos ("que/quem/cujo") e demonstrativos ("esta/essa"); (5) Entre palavras repetidas ("cara a cara", "gota a gota", "frente a frente"). Já são OBRIGATÓRIOS: locuções adverbiais, prepositivas e conjuntivas de base feminina ("à noite", "às vezes", "à medida que", "à proporção que", "às claras", "à vista") e indicação de horas exatas determinadas ("O plantão inicia às 19 horas" — salvo se precedido das preposições para/desde/após/entre: "Agendado para as 19h").',
        pontosChave: [
          '"A distância": só recebe crase se vier DETERMINADA ("Ficou à distância de 50 metros") ou no sentido de "à distância de"; indeterminada não leva crase ("Ensino a distância", "Observou a distância").',
          '"À moda de": sempre com crase mesmo antes de palavra masculina se subentendida a expressão ("Gol à [moda de] Pelé", "Bife à milanesa").',
          '"À medida que" indica proporção; "na medida em que" indica causa.',
        ],
      },
      {
        titulo: '3. Os 3 Casos Facultativos (Mnemônico "ATÉ A SUA MARIA") & Pronomes Demonstrativos',
        conteudo:
          'Existem exatamente três situações em que a norma culta admite o acento grave como FACULTATIVO: (1) Após a preposição ATÉ ("Seguiu a viatura até a / à avenida"); (2) Antes de pronome possessivo feminino singular ("Reportou o fato a / à sua chefia" — atenção: se o substantivo vier subentendido ou no plural sem artigo, há regras próprias; no singular expresso com artigo opcional é facultativa); (3) Antes de nome próprio feminino de pessoa ("Entregou a intimação a / à Maria"). Quanto aos pronomes demonstrativos "aquele(s), aquela(s), aquilo": ocorre crase sempre que o termo regente exigir a preposição "a"! Troque por "a este(a)/a isto": "Refiro-me àquele processo" (= Refiro-me a este processo — tem crase!).',
        pontosChave: [
          'Casa / Terra: Sem especificação = SEM crase ("Voltou a casa cedo", "Os marinheiros desceram a terra"). Especificadas = COM crase ("Voltou à casa dos pais", "Chegou à terra natal").',
          'CEBRASPE cobra reescrita: se o enunciado diz que a retirada do acento grave mantém a correção gramatical, só será verdadeira se o caso for FACULTATIVO OU se a alteração mudar o artigo sem erro sintático (mas cuidado com alteração de sentido!).',
          'Lugares: "Vou a, volto da: crase há. Vou a, volto de: crase pra quê?" (à Bahia; a Brasília).',
          'Lugar especificado leva crase: "Vou à Brasília dos grandes monumentos".',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Resolução guiada: preenchimento & Reescrita de Crase',
      cenario:
        'Analise a frase: "O agente encaminhou ___ autoridade competente o relatório referente ___ ocorrências registradas ___ 14 horas junto ___ sua seção."',
      analisePassoAPasso: [
        'Lacuna 1 ("encaminhou ___ autoridade"): encaminhar algo A alguém (VTD+I) + "autoridade" (subst. feminino com artigo) → trocando por masculino: "encaminhou AO delegado" → À.',
        'Lacuna 2 ("referente ___ ocorrências"): "a" no singular antes de plural? NÃO cabe "à ocorrências"! Se o substantivo está no plural e exige artigo plural, seria "às"; se está sem artigo determinado, usa-se apenas "a" (preposição pura) → a (ou às se opção plural).',
        'Lacuna 3 ("registradas ___ 14 horas"): indicação precisa de hora determinada → ÀS.',
        'Lacuna 4 ("junto ___ sua seção"): antes de pronome possessivo feminino singular ("sua") → CRASE FACULTATIVA (a ou à).',
      ],
      conclusaoBanca:
        'Sequência padrão em prova: À autoridade / a ocorrências (ou às ocorrências) / às 14 horas / a (ou à) sua seção.',
    },
    jurisprudenciaVinculada: [
      'Padrão CEBRASPE: Trocar crase facultativa antes de possessivo feminino plural ("às suas normas") x singular ("à/a sua norma") — no plural "às suas", se houver "as", só mantém a correção se o artigo plural acompanhar ("a suas" = preposição pura sem artigo; "às suas" = preposição + artigo).',
      'Formato comum: questão direta com 4 lacunas combinando verbo no infinitivo (sem crase), masculino (sem crase), hora exata (com crase) e locução adverbial feminina (com crase).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Assinale a alternativa em que o emprego do sinal indicativo de crase está INTEGRALMENTE CORRETO segundo a norma culta:',
        opcoes: [
          'O investigador saiu às pressas, pois precisava entregar o auto à juíza até à meia-noite.',
          'O suspeito recusou-se à assinar o termo perante à testemunha.',
          'Foram encaminhados ofícios à delegados de toda a regional.',
        ],
        corretaIndex: 0,
        explicacao:
          '"Às pressas" (locução adverbial feminina = obrigatória), "à juíza" (entregar A + A juíza = obrigatória) e "até à meia-noite" (facultativa após "até"). Nas demais: antes de verbo ("à assinar") e antes de masculino plural ("à delegados") é PROIBIDA.',
      },
      {
        pergunta:
          'Na frase "O agente foi ___ Brasília em missão e depois retornou ___ Imperatriz do Maranhão", as lacunas devem ser preenchidas respectivamente com:',
        opcoes: ['a / à', 'à / a', 'à / à'],
        corretaIndex: 0,
        explicacao:
          '"Quem volta DE Brasília" (não leva artigo → a Brasília). "Imperatriz do Maranhão" está especificada/determinada pelo adjunto → leva artigo → retornou À Imperatriz do Maranhão.',
      },
    ],
  },

  'concordancia-verbal-nominal': {
    secoesDoutrina: [
      {
        titulo: '1. Verbos Impessoais (Haver, Fazer, Ser) e Sujeitos Oracionais',
        conteudo:
          'Verbo impessoal NÃO tem sujeito e, por isso, permanece obrigatoriamente na 3ª pessoa do SINGULAR! Os dois casos principais são: (1) HAVER no sentido de existir, ocorrer ou acontecer ("Havia dezenas de vestígios no local", "Deve haver novas provas" — ATENÇÃO: em locução verbal, o verbo auxiliar contamina-se pela impessoalidade do principal e também fica no singular: "Pode haver falhas", "Vai haver mudanças"); (2) FAZER indicando tempo decorrido ou fenômeno da natureza ("Faz três meses que o PAD foi instaurado", "Deve fazer dez anos"). Já os verbos EXISTIR, OCORRER e ACONTECER são PESSOAIS — têm sujeito e concordam com ele no plural! Ex.: "Existem várias hipóteses" (correto) = "Há várias hipóteses" (correto).',
        pontosChave: [
          'Cuidado com HAVER como verbo auxiliar de outro verbo pessoal: "Eles haviam chegado cedo" (aqui é sinônimo de "tinham", logo é PESSOAL e vai para o plural!).',
          'Sujeito oracional ("Importa que todos compareçam", "Faltava entregar os relatórios"): o verbo fica sempre no singular.',
        ],
      },
      {
        titulo: '2. A Regra de Ouro da Partícula "SE": Apassivadora (PA) vs Indeterminação (IIS)',
        conteudo:
          'É o ponto de concordância que mais confunde. Analise a transitividade do verbo antes do "se": (A) Verbo Transitivo Direto (VTD) ou VTDI + "se": o "se" é PRONOME APASSIVADOR. O termo sem preposição que vem depois NÃO é objeto direto — ele é SUJEITO PACIENTE! Logo, se o sujeito estiver no plural, o verbo DEVE ir para o plural! Teste mental: converta para a voz passiva analítica ("Alugam-se viaturas" = "Viaturas são alugadas" → correto!). (B) Verbo Transitivo Indireto (VTI), Verbo Intransitivo (VI) ou Verbo de Ligação (VL) + "se": o "se" é ÍNDICE DE INDETERMINAÇÃO DO SUJEITO. Como há preposição regida ou ausência de objeto direto, NÃO existe sujeito paciente — o verbo fica travado na 3ª pessoa do SINGULAR! Ex.: "Precisa-se de novos agentes" (VTI → singular!), "Confia-se nas instituições" (singular!).',
        pontosChave: [
          'Regra segura com VTD+SE: "Apuraram-se todos os fatos" (Os fatos foram apurados → plural obrigatório!).',
          'SEMPRE singular com preposição após o verbo: "Trata-se de crimes graves" (NUNCA "tratam-se de crimes graves"!).',
        ],
      },
      {
        titulo: '3. Expressões Partitivas, Porcentagem, Concordância do Verbo SER e Concordância Nominal',
        conteudo:
          'Nas expressões partitivas ("a maioria de", "grande parte de", "metade de") seguidas de nome no plural, o verbo pode ficar no singular (concordando com o núcleo "maioria") ou ir para o plural (concordando com o especificador). Com porcentagem ("1% dos agentes faltou/faltaram", "25% da tropa apoiou/apoiaram"), o verbo concorda com o numeral ou com o substantivo especificador, exceto se o numeral vier precedido de artigo determinante ("Os 25% da tropa apoiaram"). Na concordância nominal, atente para expressões invariáveis x variáveis: "É proibido entrada" (sem artigo = masculino singular invariável) vs "É proibida A entrada" (com artigo = concorda!); "Bastante" como advérbio é invariável ("estão bastante cansados") e como adjetivo/pronome varia ("há bastantes provas" = muitas provas); "Anexo", "incluso", "obrigado", "próprio" e "mesmo" concordam com o substantivo ("Seguem anexas as cópias"); já "EM ANEXO" é expressão invariável!',
        pontosChave: [
          '"Menos" e "alerta" são invariáveis ("menos ocorrências", "os policiais ficaram alerta").',
          '"Haja vista": pode ficar invariável ("haja vista os fatos") ou concordar sem preposição ("hajam vista os fatos").',
          'Teste do "bastante": troque por "muito". Se a troca variar ("muitas provas"), "bastante" também varia ("bastantes provas").',
          '"Meio" varia quando quer dizer metade ("meia hora") e não varia quando quer dizer um pouco ("ela ficou meio confusa").',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Análise CEBRASPE — Reescrita com Troca de Verbo e Partícula SE',
      cenario:
        'A frase original do texto diz: "Existem graves inconsistências nos registros e trata-se de indícios que podem causar anulação." A banca propõe reescrever para: "Há graves inconsistências nos registros e tratam-se de indícios que podem causar anulação."',
      analisePassoAPasso: [
        '1º trecho ("Há graves inconsistências"): substituir "Existem" (pessoal) por "Há" (impessoal no singular) está 100% CORRETO.',
        '2º trecho ("tratam-se de indícios"): o verbo "tratar-se de" é transitivo indireto com preposição "de". O "se" é Índice de Indeterminação do Sujeito — portanto o verbo JAMAIS pode ir para o plural ("tratam-se").',
      ],
      conclusaoBanca:
        'Item ERRADO: a primeira substituição ("Há") está perfeita, mas a flexão "tratam-se de" torna a reescrita agramatical.',
    },
    jurisprudenciaVinculada: [
      'A pegadinha mistura troca semântica correta com erro sutil de "se" indeterminador vs apassivador para invalidar reescritas.',
      'A banca cobra lacunas diretas de concordância nominal com "anexo/em anexo", "é necessário/é necessária a" e "bastante/bastantes".',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Assinale a opção em que a concordância verbal está CORRETA conforme a norma padrão:',
        opcoes: [
          'Devem haver novos concursos para a área policial no próximo ano.',
          'Analisaram-se cuidadosamente todas as imagens das câmeras da avenida.',
          'Tratam-se de investigações sigilosas conduzidas pela delegacia.',
        ],
        corretaIndex: 1,
        explicacao:
          '"Analisar" é VTD, portanto "se" é partícula apassivadora e "todas as imagens" é sujeito paciente plural (Todas as imagens foram analisadas). Nas outras, "dever" auxiliar de "haver" existencial fica no singular ("Deve haver"), e "tratar-se de" tem sujeito indeterminado e também fica no singular ("Trata-se").',
      },
      {
        pergunta:
          'Complete corretamente: "Seguem ___ os autos do inquérito; porém, para o sucesso da operação, é ___ máxima discrição."',
        opcoes: [
          'anexos / necessária',
          'anexos / necessário',
          'anexo / necessária',
        ],
        corretaIndex: 1,
        explicacao:
          '"Anexos" concorda com "os autos" (masculino plural). Já "máxima discrição" NÃO tem artigo determinante ("a máxima discrição"), logo o predicativo fica no masculino neutro invariável: "é necessário máxima discrição".',
      },
    ],
  },

  'interpretacao-reescrita-coesao': {
    secoesDoutrina: [
      {
        titulo: '1. Compreensão vs Interpretação, Pressupostos e Subentendidos',
        conteudo:
          'Em provas do CEBRASPE e da FGV/FSADU, é vital distinguir o que o texto DIZ explicitamente (compreensão) do que se pode INFERIR validamente a partir dele (interpretação). Um erro a evitar é marcar inferências verdadeiras no mundo real, mas NÃO sustentadas pelo texto (extrapolação), ou afirmações opostas ao texto (contradição), ou ainda alterar o alcance de quantificadores ("alguns" transformado em "todos" = redução/ampliação indevida). Atenção aos implícitos: PRESSUPOSTO é uma ideia lógica irrefutável marcada por palavra ou expressão gramatical no próprio texto (ex.: "O guarda DEIXOU DE fumar" pressupõe irrefutavelmente que antes ele fumava!); SUBENTENDIDO é uma insinuação sugestiva que depende do contexto e pode ser negada pelo emissor.',
        pontosChave: [
          'Cuidado com termos totalizadores ("sempre", "nunca", "exclusivamente", "todos") quando o texto usa modalizadores ("frequentemente", "em regra", "tende a").',
          'Fato vs Opinião: expressões valorativas ("lamentavelmente", "fundamental", "é necessário") marcam juízo de valor/opinião argumentativa.',
        ],
      },
      {
        titulo: '2. Coesão Referencial (Anáfora, Catáfora, Dêixis) e Coesão Sequencial (Conectivos)',
        conteudo:
          'A coesão referencial evita repetições retomando ou antecipando termos: ANÁFORA retoma um referente já citado anteriormente no texto (pronomes relativos "que/onde/cujo", demonstrativos "esse/essa/isso/este — atenção ao CEBRASPE: "este" retoma o último elemento citado em uma enumeração de dois termos, enquanto "aquele" retoma o primeiro!; "mesmo", sinônimos e hiperônimos); CATÁFORA anuncia algo que ainda será dito ("Só peço isto: atenção redobrada"). Já a coesão sequencial estabelece as relações lógico-semânticas entre orações e parágrafos por meio de conectivos (conjunções e preposições): Adversidade/Oposição (mas, porém, contudo, todavia, entretanto, no entanto), Concessão (embora, ainda que, conquanto, posto que, a despeito de, não obstante — ATENÇÃO: "conquanto" = EMBORA! Nunca confunda com "portanto"!), Conclusão (logo, portanto, destarte, dessarte, por conseguinte), Explicação/Causa (pois — antes do verbo! —, visto que, uma vez que, porquanto) e Finalidade (a fim de que, para que, com o fito de).',
        pontosChave: [
          '"Posto que" e "Conquanto" têm valor CONCESSIVO (= embora) — exigem subjuntivo e se confundem com "já que" e "portanto".',
          '"Porquanto" tem valor CAUSAL/EXPLICATIVO (= porque, visto que) — nunca concessivo!',
          '"Pois" antes do verbo = explicativo (= porque); "Pois" POSPOSTO ao verbo entre vírgulas = CONCLUSIVO (= portanto)! Ex.: "Estudou muito; merece, pois, aprovação."',
          '"Onde" indica lugar físico; "aonde" acompanha verbo de movimento que pede "a". Para situação ou ideia, use "em que" ou "no qual".',
        ],
      },
      {
        titulo: '3. Técnica de Reescrita Frasal CEBRASPE: Correção Gramatical + Manutenção de Sentido',
        conteudo:
          'Questões de reescrita cobram DUAS condições simultâneas (se o enunciado pedir ambas): (1) Correção Gramatical (ortografia, pontuação, regência, crase, concordância, colocação pronominal); e (2) Preservação do Sentido Original. Nunca analise apenas uma! Exemplos clássicos de alteração de sentido que mantêm a gramática correta (mas tornam o item ERRADO por mudar o sentido): trocar vírgula de oração adjetiva explicativa para restritiva (e vice-versa); trocar voz ativa por passiva alterando o sujeito agente quando necessário; substituir conjunção adversativa ("mas", que dá ênfase à 2ª ideia) por concessiva ("embora", que subordina a ideia); trocar "se" condicional por "quando" temporal.',
        pontosChave: [
          'Antes de validar uma reescrita: verifique 1º se há erro de crase/concordância/vírgula entre sujeito e verbo; 2º se os sujeitos/verbos/conectivos preservaram exatamente o mesmo sentido lógico.',
          '"Embora" pede subjuntivo; "apesar de" pede infinitivo ou substantivo.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso CEBRASPE — Substituição de Conectivos & Vírgula em Oração Adjetiva',
      cenario:
        'Texto original: "Os agentes, que concluíram o curso de tiro, receberam o armamento; conquistaram, pois, autonomia operacional." Proposta: substituir ", pois," por ", contudo," e suprimir as vírgulas de ", que concluíram o curso de tiro,".',
      analisePassoAPasso: [
        '1º — "pois" posposto ao verbo e entre vírgulas tem valor CONCLUSIVO (= portanto). Trocar por "contudo" (adversativo) altera totalmente o sentido lógico.',
        '2º — Suprimir as vírgulas de "que concluíram o curso de tiro" transforma uma oração adjetiva EXPLICATIVA (todos os agentes concluíram e receberam) em RESTRITIVA (apenas os agentes que concluíram receberam) — alteração radical de sentido!',
      ],
      conclusaoBanca:
        'Ambas as alterações mantêm correção gramatical possível, mas DESTROEM o sentido original do período.',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE: "À medida que" (proporcional — sempre com crase) vs "Na medida em que" (causal — sem crase e com "em"). Trocar uma pela outra altera o valor semântico!',
      'CEBRASPE: "Haja vista" nunca pode virar "Haja visto".',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Na frase "O candidato estudou todo o edital; logrou, pois, excelente classificação", a palavra "pois" pode ser substituída sem alteração de sentido por:',
        opcoes: ['porque', 'portanto', 'embora'],
        corretaIndex: 1,
        explicacao:
          'Quando o "pois" aparece deslocado (posposto ao verbo e isolado por vírgulas), tem valor estritamente CONCLUSIVO (= portanto, logo).',
      },
      {
        pergunta:
          'O conectivo "conquanto" presente em "Conquanto a prova fosse extensa, o candidato concluiu no prazo" expressa relação semântica de:',
        opcoes: ['Conclusão (equivalente a portanto).', 'Concessão (equivalente a embora).', 'Condição (equivalente a caso).'],
        corretaIndex: 1,
        explicacao:
          '"Conquanto" é conjunção subordinativa concessiva (= embora, ainda que), exigindo o verbo no modo subjuntivo.',
      },
    ],
  },

  'ctb-penalidades-medidas-adm': {
    secoesDoutrina: [
      {
        titulo: '1. A Fronteira Dogmática do CTB: Penalidades (Art. 256) vs Medidas Administrativas (Art. 269)',
        conteudo:
          'A banca testa se o candidato sabe separar o que é PENALIDADE do que é MEDIDA ADMINISTRATIVA. As Penalidades (Art. 256 CTB) possuem natureza sancionatória punitiva e são aplicadas EXCLUSIVAMENTE pela AUTORIDADE DE TRÂNSITO (dirigente do órgão executivo ou rodoviário: DETRAN, PRF ou órgão municipal), após o devido processo administrativo com direito à defesa prévia e recurso. Já as Medidas Administrativas (Art. 269 CTB) possuem natureza acautelatória/preventiva imediata para fazer cessar o risco viário ou preservar a fiscalização e são adotadas DIRETAMENTE NA VIA PELO AGENTE DE TRÂNSITO no instante da abordagem — sem substituir e sem depender da imposição posterior da multa!',
        pontosChave: [
          'As 6 penalidades vigentes (Art. 256 CTB): I – Advertência por escrito; II – Multa; III – Suspensão do direito de dirigir; V – Cassação da CNH; VI – Cassação da PPD; VII – Frequência obrigatória em curso de reciclagem. (Apreensão do veículo foi REVOGADA pela Lei 13.281/2016!).',
          'Mnemônico das Medidas Administrativas: quase todas começam pela letra "R" (Retenção do veículo, Remoção do veículo, Recolhimento da CNH/PPD/ACC, Recolhimento do CRV/CRLV, Realização de teste de alcoolemia, Recolhimento de animais, Realização de exames de aptidão). Exceções de "R": Transbordo do excesso de carga (começa com T, é Medida Adm!) e Advertência/Multa/Reciclagem (Reciclagem começa com R mas é PENALIDADE!).',
        ],
      },
      {
        titulo: '2. Retenção (Art. 270) vs Remoção ao Depósito (Art. 271) e Regra da Lei nº 14.229/2021',
        conteudo:
          'RETENÇÃO do veículo consiste na imobilização temporária no próprio local da abordagem para que a irregularidade seja sanada imediatamente (ex.: motorista sem cinto de segurança coloca o cinto; limpador de para-brisa inoperante consertado no local). Se a irregularidade NÃO puder ser sanada no local, o veículo é liberado a condutor regularmente habilitado mediante recolhimento do CRLV/recibo com prazo máximo de 30 dias para regularização e vistoria (Art. 270 §2º) — desde que ofereça condições de segurança para circulação! Já a REMOÇÃO ao depósito/pátio (guincho — Art. 271) aplica-se quando previsto em lei (ex.: estacionamento irregular, veículo não licenciado ou sem condições de segurança e impossibilidade de sanar). Não cabe remoção se a irregularidade for sanada no local da infração (Art. 271, § 9º). Se não puder ser sanada e o veículo tiver condições de segurança, ele é entregue a condutor habilitado, contra recibo, com prazo de até 15 dias para regularizar (Art. 271, § 9º-A, da Lei 14.229/2021). Essa liberação por recibo NÃO vale para o veículo sem registro ou licenciamento (Art. 230, V) nem para o transporte irregular de pessoas ou bens (Art. 231, VIII), por força do § 9º-B.',
        pontosChave: [
          'Súmula 510 STJ: A liberação do veículo retido apenas por transporte irregular de passageiros não está condicionada ao pagamento de multas e despesas (regra geral: despesas de estada e remoção limitam-se a até 6 meses para remoção/leilão — Art. 328 CTB).',
          'Agente de trânsito NUNCA "apreende veículo" (a penalidade de apreensão do veículo foi revogada do CTB em 2016) e NUNCA aplica "multa no local" (ele lavra o AIT!).',
          'Lâmpada queimada, sozinha, gera multa por infração média, sem retenção (art. 230, XXII).',
          'Veículo não reclamado em 60 dias pode ir a leilão (art. 328).',
          'Desconto no pagamento até o vencimento (art. 284): 20% na regra geral; 40% para quem usa a notificação eletrônica e abre mão de defesa e recurso.',
        ],
      },
      {
        titulo: '3. Suspensão (Art. 261), Cassação (Art. 263) e Conversão em Advertência (Art. 267)',
        conteudo:
          'Com a Lei nº 14.071/2020, o sistema de pontos para suspensão do direito de dirigir passou a ser escalonado em 12 meses: 20 pontos (se houver 2 ou mais infrações gravíssimas no período); 30 pontos (se houver apenas 1 infração gravíssima); 40 pontos (se NÃO houver nenhuma infração gravíssima, OU sempre 40 pontos para quem exerce Atividade Remunerada - EAR, independentemente da gravidade das infrações!). Além da pontuação, certas infrações gravíssimas são "autossuficientes" (mandatórias), gerando suspensão direta com apenas 1 autuação (ex.: dirigir alcoolizado Art. 165 — 12 meses; racha Art. 173; velocidade >50% acima da máxima Art. 218 III). Quanto à Advertência por Escrito (Art. 267), após a Lei 14.071/20 tornou-se OBRIGATÓRIA (não mais facultativa!) para infrações leves ou médias se o infrator não tiver cometido nenhuma outra infração nos últimos 12 meses.',
        pontosChave: [
          'Prazos de Suspensão: Por pontos = 6 meses a 1 ano (reincidente em 12 meses: 8 meses a 2 anos). Por infração autossuficiente = regra de 2 a 8 meses (reincidente: 8 a 18 meses), salvo prazo específico como 12 meses no Art. 165/165-A.',
          'Cassação da CNH (Art. 263): conduzir veículo com o direito de dirigir suspenso; reincidência em 12 meses em crimes/infrações específicas (Arts. 162 III, 163, 164, 165, 173, 174, 175); condenação judicial por delito de trânsito. Prazo para requerer reabilitação: 2 anos.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso prático: motociclista sem capacete na blitz',
      cenario:
        'Durante uma fiscalização, o agente de trânsito aborda motociclista conduzindo sem capacete (Art. 244, I CTB — infração gravíssima com multa, suspensão do direito de dirigir, retenção do veículo e recolhimento da CNH). O condutor traz o capacete no braço e o coloca imediatamente.',
      analisePassoAPasso: [
        '1º — Conduta do agente no ato: lavrar o Auto de Infração de Trânsito (AIT) pela infração do Art. 244, I.',
        '2º — O agente NÃO aplica a multa nem suspende a CNH na rua: ele recolhe o documento de habilitação (medida administrativa) e aplica a retenção do veículo até sanar (colocação imediata do capacete).',
        '3º — Quem aplicará as penalidades de multa e suspensão do direito de dirigir? Exclusivamente as autoridades competentes (órgão autuador e DETRAN) após notificação e prazo de defesa.',
      ],
      conclusaoBanca:
        'Retenção e recolhimento da CNH são Medidas Administrativas do agente; Multa e Suspensão são Penalidades privativas da Autoridade de Trânsito.',
    },
    jurisprudenciaVinculada: [
      'CTB Art. 267 (Lei 14.071/20): Conversão de multa leve ou média em advertência por escrito passou a ser DEVER vinculado da autoridade se não houver outra infração nos últimos 12 meses.',
      'CTB Art. 261 §5º: Condutor com EAR (Exerce Atividade Remunerada) tem teto único de 40 pontos em 12 meses, mesmo cometendo infrações gravíssimas.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Assinale a alternativa que apresenta APENAS Medidas Administrativas de competência do Agente da Autoridade de Trânsito (Art. 269 CTB):',
        opcoes: [
          'Multa, retenção do veículo e advertência por escrito.',
          'Retenção do veículo, remoção do veículo, recolhimento de CNH e transbordo de excesso de carga.',
          'Suspensão do direito de dirigir, remoção do veículo e frequência em curso de reciclagem.',
        ],
        corretaIndex: 1,
        explicacao:
          'Multa, advertência, suspensão e frequência em curso de reciclagem são PENALIDADES (Art. 256). Retenção, remoção, recolhimento e transbordo de excesso de carga são MEDIDAS ADMINISTRATIVAS (Art. 269).',
      },
      {
        pergunta:
          'Motorista sem registro de EAR na CNH comete, dentro do período de 12 meses, exatamente 1 infração gravíssima e outras infrações graves/médias. Quantos pontos precisa atingir para ter instaurada a suspensão por pontuação?',
        opcoes: ['20 pontos.', '30 pontos.', '40 pontos.'],
        corretaIndex: 1,
        explicacao:
          'Regra do Art. 261, I CTB: 20 pontos se houver 2+ gravíssimas; 30 pontos se houver 1 gravíssima; 40 pontos se não houver nenhuma gravíssima (ou sempre 40 pontos para EAR).',
      },
    ],
  },

  'ctb-alcool-recusa-crimes': {
    secoesDoutrina: [
      {
        titulo: 'Tolerância Zero (Art. 165) vs. Recusa ao Bafômetro (Art. 165-A) vs. Crime (Art. 306)',
        conteudo: 'Domine a tabela de três degraus da Lei Seca: (1) Infração administrativa art. 165 (dirigir sob influência de álcool/substância psicoativa): qualquer concentração de álcool ≥ 0,05 mg/L no etilômetro (descontada a margem de erro metrológico de 0,04 mg/L do Inmetro!) ou pelo menos dois sinais de alteração psicomotora → gravíssima × 10 (R$ 2.934,70), suspensão de 12 meses e retenção do veículo até condutor habilitado. O CTB ainda prevê o recolhimento da CNH, mas o art. 12 da Resolução CONTRAN nº 1.031/2026 diz que o agente não o promove. Se reincidente em 12 meses → multa × 20 (R$ 5.869,40) e cassação! (2) Recusa ao teste (art. 165-A): MESMAS penalidades e medidas do art. 165! No Tema 1.079 da Repercussão Geral (STF), foi declarada CONSTITUCIONAL a multa do art. 165-A (não viola o direito ao silêncio/nemo tenetur). (3) Crime de embriaguez ao volante (art. 306): exige concentração ≥ 0,34 mg/L no etilômetro (0,3 mg/L após desconto) ou ≥ 6 dg/L de sangue ou sinais comprovados de capacidade psicomotora alterada — detenção de 6 meses a 3 anos, multa e suspensão/proibição.',
        pontosChave: [
          'Etilômetro: 0,00–0,04 mg/L (margem de erro = nada); 0,05–0,33 mg/L (só infração adm.); ≥0,34 mg/L (infração adm. + CRIME art. 306!).',
          'STF Tema 1.079: art. 165-A (multa pela recusa) é CONSTITUCIONAL!',
          'Crime do art. 306: perigo ABSTRATO (não exige manobra em zigue-zague nem acidente para se consumar).',
          'A recusa ao teste não autoriza, sozinha, a prisão em flagrante pelo crime do art. 306: é preciso outra prova da embriaguez.',
        ],
      },
      {
        titulo: '2. Crime de Embriaguez ao Volante (Art. 306 CTB) e Meios de Prova',
        conteudo:
          'Para a configuração do CRIME do Art. 306 do CTB (detenção de 6 meses a 3 anos, multa e suspensão/proibição de se obter CNH), é indispensável comprovar a condução de veículo automotor com CAPACIDADE PSICOMOTORA ALTERADA em razão da influência de álcool ou outra substância psicoativa que determine dependência. A alteração pode ser constatada por QUALQUER destes meios (Art. 306, §1º e §2º): (1) Concentração igual ou superior a 6 dg/L de sangue OU igual ou superior a 0,30 mg/L de ar alveolar (considerando margem de tolerância metrológica no visor: medição >= 0,34 mg/L = crime!); OU (2) Sinais que indiquem alteração da capacidade psicomotora (pelo menos dois, em conjunto, descritos no auto ou em termo próprio, com apoio de vídeo e testemunhas — inclusive quando o motorista recusou o etilômetro!).',
        pontosChave: [
          'Memorize os números exatos: 0,05 mg/L (infração adm. 165 após desconto) até 0,33 mg/L (só infração adm.); a partir de 0,34 mg/L no etilômetro = INFRAÇÃO + CRIME do Art. 306!',
          'Crime do Art. 306 é de perigo abstrato segundo o STF/STJ: basta dirigir alterado na via pública, mesmo sem gerar risco concreto a vítima determinada.',
        ],
      },
      {
        titulo: '3. Homicídio e Lesão Culposos no Trânsito (Arts. 302–303), Fuga (305) e Racha (308)',
        conteudo:
          'Com as Leis nº 13.546/2017 e 14.071/2020, o agente que pratica homicídio culposo na direção (Art. 302 §3º) ou lesão corporal grave/gravíssima (Art. 303 §2º) sob influência de álcool ou outra substância psicoativa sofre penas severas de RECLUSÃO (5 a 8 anos no homicídio; 2 a 5 anos na lesão) e fica PROIBIDO DE SUBSTITUIR a pena privativa de liberdade por restritiva de direitos (Art. 44 CP c/c Art. 312-B CTB)! Outro ponto: o Art. 305 (afastar-se do local do acidente para fugir à responsabilidade penal ou civil) foi declarado CONSTITUCIONAL pelo STF no Tema 907 (RE 971.959). E no Art. 301 CTB: ao condutor que prestar pronto e integral socorro à vítima, NÃO se imporá prisão em flagrante nem se exigirá fiança!',
        pontosChave: [
          'Art. 301 CTB (Imunidade ao flagrante): Se o condutor envolvido em sinistro prestar pronto e integral socorro à vítima, NÃO pode ser preso em flagrante (responde em liberdade!).',
          'Art. 291 §1º CTB: Aplica-se a Lei 9.099/95 (transação penal) à lesão corporal culposa de trânsito (Art. 303), EXCETO se o agente estiver embriagado, em racha (308) ou trafegando >50 km/h acima da máxima!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático — Recusa ao Bafômetro com Sinais Notórios de Embriaguez',
      cenario:
        'Em abordagem de rotina, motorista com forte odor etílico, fala arrastada, olhos avermelhados e desequilíbrio recusa soprar o etilômetro. O agente preenche o termo de constatação de sinais, com duas testemunhas e vídeo.',
      analisePassoAPasso: [
        '1º — Esfera administrativa: como há pelo menos dois sinais, o AIT é do Art. 165, e não do Art. 165-A (Resolução CONTRAN nº 1.031/2026, art. 8º, §§ 1º e 2º). A multa e a suspensão são as mesmas nos dois artigos.',
        '2º — Esfera penal: embora não exista exame de ar alveolar, o Art. 306 §2º e a Resolução CONTRAN 1.031/26 admitem a constatação de alteração psicomotora por prova testemunhal, vídeo e sinais clínicos descritos pelo agente.',
      ],
      conclusaoBanca:
        'Recusa com dois ou mais sinais: autuação pelo Art. 165 e condução à delegacia pelo crime do Art. 306. Recusa sem esses sinais: só o Art. 165-A.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 1.079: Constitucionalidade das sanções administrativas do Art. 165-A CTB pela recusa ao teste do etilômetro.',
      'STF Tema 907 (RE 971.959): O Art. 305 do CTB (fuga do local do acidente) é constitucional e não viola a vedação à autoincriminação.',
      'STJ Súmula 575: Constitui crime a conduta de permitir, confiar ou entregar a direção de veículo automotor a pessoa que não seja habilitada ou que se encontre sem condições (Art. 310 CTB — crime de perigo abstrato).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Condutor envolvido em sinistro com vítima permanece no local e presta pronto e integral socorro. Segundo o Art. 301 do CTB:',
        opcoes: [
          'Deverá ser preso em flagrante e pagar fiança arbitrada pelo delegado.',
          'Não lhe será imposta a prisão em flagrante nem se exigirá fiança.',
          'Responderá automaticamente por homicídio doloso eventual.',
        ],
        corretaIndex: 1,
        explicacao:
          'Art. 301 do CTB: ao condutor que prestar pronto e integral socorro à vítima, NÃO se imporá prisão em flagrante, nem se exigirá fiança.',
      },
      {
        pergunta:
          'Se um motorista se recusar a fazer o teste do bafômetro e NÃO apresentar quaisquer sinais de alteração psicomotora:',
        opcoes: [
          'Não sofre qualquer sanção administrativa ou penal.',
          'Sofre as sanções administrativas do Art. 165-A (multa gravíssima x10 e suspensão 12m), mas não responde pelo crime do Art. 306.',
          'Deve ser preso em flagrante por desobediência e embriaguez.',
        ],
        corretaIndex: 1,
        explicacao:
          'Sem prova da alteração da capacidade psicomotora não há crime do Art. 306; porém a mera recusa configura a infração administrativa autônoma do Art. 165-A.',
      },
    ],
  },

  'fundacao-imperatriz': {
    secoesDoutrina: [
      {
        titulo: '1. Origens Históricas: Frei Manoel Procópio e a Expedição de 1852',
        conteudo:
          'A história de Imperatriz está ligada à política imperial de ocupação estratégica do interior brasileiro e navegação dos grandes rios no século XIX. No dia 16 de julho de 1852 (data oficial comemorativa do aniversário da cidade), uma expedição militar e religiosa partida de Belém do Pará pelo Rio Tocantins, liderada por Frei Manoel Procópio do Coração de Maria (capelão da força expedicionária enviada inicialmente para conter conflitos e criar entreposto fluvial), fundou o núcleo inicial batizado de "Povoação de Santa Teresa do Tocantins" em homenagem à Imperatriz Teresa Cristina Maria de Bourbon, consorte de Dom Pedro II. Em 1856, tornou-se Vila Nova da Imperatriz (Lei Provincial nº 398) e, pela Lei Estadual nº 1.179 de 22 de abril de 1924, foi elevada à categoria de cidade, já com o nome Imperatriz.',
        pontosChave: [
          'Data de fundação: 16 de julho de 1852 (e elevação a cidade em 22 de abril de 1924).',
          'Principal eixo natural fundador: Rio Tocantins (limite natural entre o Maranhão e o estado do Tocantins, antiga porção norte de Goiás).',
          '27/08/1856: elevação a Vila Nova da Imperatriz, desmembrada de Chapada, atual Grajaú. A elevação a cidade, em 1924, foi no governo Godofredo Viana.',
        ],
      },
      {
        titulo: '2. Os Ciclos Econômicos: Navegação Fluvial, Arroz, Madeira, Garimpo e Celulose',
        conteudo:
          'A economia imperatrizense passou por transformações profundas em menos de dois séculos: (1) Ciclo da Navegação Fluvial e Pecuária Extensiva (fins do séc. XIX e primeira metade do séc. XX): isolamento terrestre compensado pelo comércio pelos rios Tocantins e Araguaia; (2) Abertura da Rodovia Belém-Brasília (BR-010) na década de 1958–1960 (governo Juscelino Kubitschek): divisor absoluto que conectou Imperatriz ao resto do país e provocou explosão demográfica; (3) Ciclo do Arroz e da Madeira ("Portal da Amazônia", décadas de 1960–1980), seguido pelo impacto migratório do garimpo de Serra Pelada (anos 1980); (4) Ciclo Contemporâneo de Serviços, Comércio Regional, Agronegócio e Indústria de Papel e Celulose (Suzano), consolidando Imperatriz como segunda maior economia e polo universitário/médico do Maranhão.',
        pontosChave: [
          'A construção da BR-010 (Belém-Brasília) foi o maior catalisador do crescimento urbano de Imperatriz no século XX.',
          'Imperatriz exerce influência direta sobre a Região Tocantina maranhense e municípios vizinhos do Pará (Marabá/Dom Eliseu) e Tocantins (Bico do Papagaio).',
          'Até a década de 1950, o rio Tocantins ligava a cidade a Belém: babaçu, gado e borracha desciam por ele, e o contato com São Luís era pequeno.',
          'A Belém–Brasília trouxe migrantes do Piauí, do Ceará, de Pernambuco, de Goiás e de Minas Gerais.',
        ],
      },
      {
        titulo: '3. Geografia Física, Bacia Hidrográfica e Eixos de Mobilidade Urbana',
        conteudo:
          'Localizada no oeste maranhense, Imperatriz integra a bacia hidrográfica do Rio Tocantins (cujos afluentes locais incluem os riachos Cacau, Santa Teresa, Bacuri e Capivara). Seu clima é tropical subúmido/úmido com duas estações bem definidas (período chuvoso entre novembro e abril e estiagem seca entre maio e outubro), em zona de transição ecotonal entre Cerrado e Floresta Amazônica (Mata dos Cocais). Na malha urbana viária destacam-se a Rodovia BR-010 (que corta o perímetro urbano gerando tráfego misto pesado e urbano), a Avenida Bernardo Sayão (homenagem ao engenheiro construtor da Belém-Brasília), a Avenida Dorgival Pinheiro de Sousa, a Avenida Getúlio Vargas e a Avenida Pedro Neiva de Santana (ligação à região metropolitana de João Lisboa e Senador La Rocque).',
        pontosChave: [
          'Região Metropolitana do Sudoeste Maranhense (RMSM): tem Imperatriz como município-polo (com João Lisboa, Davinópolis, Governador Edison Lobão, Senador La Rocque e outros).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Questão Típica FSADU — Cronologia Histórica e Vetor de Crescimento de Imperatriz',
      cenario:
        'A prova da Guarda Municipal e de Agente de Trânsito de Imperatriz pergunta qual infraestrutura federal rompeu o isolamento geográfico de Imperatriz no final da década de 1950, transformando o antigo porto fluvial em polo comercial da Região Tocantina.',
      analisePassoAPasso: [
        '1º — Identificar o período: final da década de 1950 (governo JK).',
        '2º — Associar ao projeto viário de integração nacional Norte-Centro-Sul liderado por Bernardo Sayão: Rodovia BR-010 (Belém-Brasília).',
      ],
      conclusaoBanca:
        'A abertura da Rodovia BR-010 (Belém-Brasília) impulsionou os ciclos do arroz, madeira e comércio que consolidaram Imperatriz como segunda maior cidade do Maranhão.',
    },
    jurisprudenciaVinculada: [
      'Perfil FSADU: Não confunda o fundador de Imperatriz (Frei Manoel Procópio, 1852) com os fundadores franceses de São Luís (Daniel de La Touche, 1612).',
      'Perfil FSADU: Lembre que o primeiro nome foi Santa Teresa do Tocantins (em homenagem à Imperatriz Teresa Cristina).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual foi o nome original atribuído à povoação fundada por Frei Manoel Procópio em 16 de julho de 1852, que deu origem ao município de Imperatriz?',
        opcoes: [
          'São Luís do Tocantins.',
          'Povoação de Santa Teresa do Tocantins.',
          'Vila Franca do Mearim.',
        ],
        corretaIndex: 1,
        explicacao:
          'Frei Manoel Procópio batizou o núcleo inicial de "Povoação de Santa Teresa do Tocantins" em homenagem à Imperatriz Teresa Cristina.',
      },
      {
        pergunta:
          'Qual marco infraestrutural dos anos 1950–1960 impulsionou decisivamente a explosão urbana e econômica de Imperatriz?',
        opcoes: [
          'A construção da Ferrovia São Luís–Teresina.',
          'A abertura da Rodovia Belém–Brasília (BR-010).',
          'A instalação da hidrelétrica de Tucuruí dentro do perímetro urbano.',
        ],
        corretaIndex: 1,
        explicacao:
          'A abertura da BR-010 (Belém-Brasília), conectando a Região Tocantina aos grandes mercados nacionais, desencadeou o rápido crescimento populacional e econômico de Imperatriz.',
      },
    ],
  },
};
