import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Complementos doutrinários e pegadinhas extras para os 22 tópicos de Básicas:
 * - Língua Portuguesa (10)
 * - Raciocínio Lógico e Matemática (7)
 * - Informática e Segurança Cibernética (5)
 */
export const TEORIA_MESTRE_BASICAS: Record<string, ComplementoMestreTopico> = {
  // === LÍNGUA PORTUGUESA (10) ===
  'crase-regras-ouro': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Em "refiro-me a demandas complexas", o uso do acento grave é proibido porque o "a" no singular antecede substantivo feminino no plural.',
        pegadinha: 'Empregar crase no singular ("à demandas") sob o pretexto de o substantivo ser feminino.',
      },
      {
        certo: 'Na frase "O evento começa após as 18h", não ocorre crase porque já há a preposição "após" antes do artigo "as".',
        pegadinha: 'Colocar acento indicativo de crase em "após às 18h" ou "desde às 9h".',
      },
    ],
  },

  'concordancia-verbal-nominal': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Na locução "Deve haver falhas graves no edital", tanto o verbo auxiliar quanto o principal permanecem no singular porque "haver" (= existir) é impessoal.',
        pegadinha: 'Flexionar o verbo auxiliar para o plural ("Devem haver falhas") em razão do substantivo plural seguinte.',
      },
      {
        certo: 'Na construção "Precisa-se de novos agentes", o "se" é índice de indeterminação do sujeito e mantém o verbo no singular.',
        pegadinha: 'Flexionar VTI com preposição ("Precisam-se de agentes" ou "Tratam-se de casos graves").',
      },
    ],
  },

  'interpretacao-reescrita-coesao': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A conjunção "posto que" possui valor concessivo (equivalente a "embora"), ao passo que "porquanto" possui valor causal/explicativo.',
        pegadinha: 'Substituir "já que" (causa) por "conquanto" ou "posto que" alegando equivalência semântica plena.',
      },
      {
        certo: 'Em "A lei onde se prevê a pena", há inadequação gramatical porque "lei" não é lugar físico; o correto é "em que / na qual".',
        pegadinha: 'Aceitar o uso indiscriminado de "onde" para retomar conceitos abstratos como "situação", "momento", "lei" ou "decisão".',
      },
    ],
  },

  'regencia-pronomes-relativos': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'No sentido de "acarretar", o verbo "implicar" é transitivo direto ("A conduta implica demissão"), dispensando a preposição "em".',
        pegadinha: 'Construir "A infração implica em suspensão da CNH" ou "Prefiro estudar mais do que revisar".',
      },
      {
        certo: 'É incorreto empregar artigo definido imediatamente após o pronome relativo "cujo" (ex.: "cujo o projeto").',
        pegadinha: 'Aceitar "A cidade cuja a polícia foi reestruturada" em reescrita de prova.',
      },
    ],
  },

  'pontuacao-virgula-sintaxe': {
    secoesExtras: [
      {
        titulo: '5. Ponto e Vírgula, Dois-Pontos e Travessão na Reescrita',
        conteudo:
          'Na substituição de sinais de pontuação, duas vírgulas isolando aposto explicativo ou oração intercalada podem ser trocadas por DOIS travessões ou DOIS parênteses, mantendo correção e sentido (mas nunca misturando um travessão e uma vírgula — erro de simetria!). O ponto e vírgula (;) é usado para separar itens de enumeração, orações coordenadas já dotadas de vírgulas internas ou orações com conjunção adversativa/conclusiva deslocada. Já a vírgula antes de "e" só ocorre em três casos principais: (1) sujeitos diferentes ("O juiz sentenciou, e o réu recorreu"); (2) polissíndeto (repetição enfática do "e"); (3) valor adversativo (= "mas": "Estudou muito, e não passou").',
        pontosChave: [
          'Vírgula dupla = pode virar travessão duplo ou parênteses (jamais abrir travessão e fechar vírgula).',
          'Vírgula antes de "e": lícita se sujeitos distintos ou valor adversativo ("mas").',
          'Retirar vírgula de oração adjetiva explicativa altera o SENTIDO (vira restritiva)!',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A retirada das vírgulas que isolam uma oração adjetiva explicativa transforma-a em restritiva, alterando significativamente o sentido original.',
        pegadinha: 'Dizer que retirar as vírgulas em "Os presos, que fugiram, foram capturados" preserva exatamente o mesmo sentido.',
      },
      {
        certo: 'Não se emprega vírgula isolada entre o sujeito longo e o verbo principal na ordem direta.',
        pegadinha: 'Inserir vírgula de "pausa respiratória" logo após um sujeito oracional ou muito extenso antes do verbo.',
      },
    ],
  },

  'ortografia-acentuacao-colocacao-pronominal': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A palavra "ideia" e a forma "assembleia" perderam o acento agudo por serem paroxítonas com ditongo aberto; já "herói" e "papéis" mantêm o acento por serem oxítonas.',
        pegadinha: 'Retirar o acento de oxítonas como "papéis" ou manter acento em "vôo", "idéia" e "jibóia".',
      },
      {
        certo: 'Com verbo no particípio ou no futuro do presente/pretérito sem fator de próclise, proíbe-se terminantemente a ênclise ("diria-se", "feito-me").',
        pegadinha: 'Aceitar "Informarei-lhe o resultado" ou "Tinha dado-lhe a senha" como construções corretas na norma culta.',
      },
    ],
  },

  'port-morfologia-vozes-verbais': {
    secoesExtras: [
      {
        titulo: '4. "Que" e "Se": Principais Classificações Morfossintáticas',
        conteudo:
          'Duas palavras mudam de função conforme a frase: (a) "QUE": pronome relativo (substituível por "o qual/a qual" — inicia oração adjetiva!); conjunção integrante (inicia oração substantiva — toda a oração pode ser substituída por "ISSO": "Espero que passe" = "Espero isso"!); conjunção consecutiva ("tão... que"); explicativa/causal; partícula expletiva/realce (pode ser retirada sem prejuízo: "O que é que você quer?"). (b) "SE": pronome apassivador (VTD/VTDI, concorda com sujeito paciente); índice de indeterminação (VTI/VI/VL, verbo no singular); conjunção subordinativa condicional ("caso") ou integrante ("se" = "isso": "Não sei se virá" = "Não sei isso"); parte integrante do verbo (arrepender-se, queixar-se) ou pronome reflexivo/recíproco.',
        pontosChave: [
          'Teste da conjunção integrante ("que/se"): substitua a oração subordinada inteira por "ISSO"!',
          'Teste do pronome relativo ("que"): substitua por "o qual / a qual / os quais / as quais".',
          'Voz passiva analítica: "O agente lavrou o auto" → "O auto foi lavrado pelo agente" (só VTD/VTDI aceitam voz passiva!).',
        ],
      },
      {
        titulo: '5. Formas Nominais e Conversão Entre Vozes Verbais',
        conteudo:
          'Na transposição da voz ativa para a voz passiva analítica, o tempo e o modo verbais DEVEM ser preservados rigorosamente: o verbo "ser" assume exatamente o mesmo tempo/modo do verbo principal da ativa, seguido do particípio do verbo original! Exemplo: "A polícia investigava o crime" (pret. imperfeito) → "O crime era investigado pela polícia" (era = pret. imperfeito!). "Os peritos terão analisado os dados" (fut. do presente composto) → "Os dados terão sido analisados pelos peritos". Atenção aos verbos abundantes: com "ter/haver" usa-se o particípio REGULAR ("havia aceitado, imprimido, pagado, acendido"); com "ser/estar" usa-se o particípio IRREGULAR ("foi aceito, impresso, pago, aceso").',
        pontosChave: [
          'Ter / Haver + particípio REGULAR ("tinha salvado/pagado"). Ser / Estar + IRREGULAR ("foi salvo/pago").',
          '"Chego" e "trago" não são particípios na norma-padrão: use "tinha chegado" e "tinha trazido". "Pego" é aceito nas gramáticas atuais.',
          'Verbos VTI/VI/VL não admitem transposição para voz passiva (salvo exceção histórica de obedecer/desobedecer/perdoar/pagar).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Na norma culta tradicional, os auxiliares "ter" e "haver" combinam-se com o particípio regular ("tinha imprimido", "havia acendido"), enquanto "ser" e "estar" pedem o irregular ("foi impresso").',
        pegadinha: 'Considerar "tinha chego" ou "foi imprimido" como o padrão recomendado pela gramática normativa clássica.',
      },
      {
        certo: 'Em "Não se sabe se o acusado comparecerá", o primeiro "se" é pronome apassivador e o segundo é conjunção subordinativa integrante.',
        pegadinha: 'Classificar ambos os vocábulos "se" como conjunções condicionais.',
      },
    ],
  },

  'port-sintaxe-periodo-composto': {
    secoesExtras: [
      {
        titulo: '4. Orações Subordinadas Substantivas vs. Adjetivas vs. Adverbiais',
        conteudo:
          'Organize a análise sintática: (1) Substantivas — substituíveis por "ISSO" (podem ser subjetiva, objetiva direta, objetiva indireta, completiva nominal, predicativa ou apositiva; ex.: "É necessário que estudem" → "É necessário ISSO" = subjetiva!). (2) Adjetivas — iniciadas por pronome relativo (que, o qual, cujo, onde), qualificam um substantivo antecedente (restritivas = sem vírgula; explicativas = com vírgula!). (3) Adverbiais — expressam circunstâncias (mnemônico "6C-F-P-T": Causa, Comparação, Concessão, Condição, Conformidade, Consequência, Finalidade, Proporção, Tempo). Atenção especial à diferença entre Complemento Nominal e Adjunto Adnominal com substantivo abstrato + "de": se o termo PRATICA a ação = Adjunto Adnominal ("a resposta DO réu"); se SOFRE a ação = Complemento Nominal ("a prisão DO réu"!).',
        pontosChave: [
          'Substantivo abstrato + "de": agente = Adjunto Adnominal | paciente = Complemento Nominal.',
          'Adjetivo/Advérbio + preposição: SEMPRE Complemento Nominal (nunca adjunto adnominal!).',
          'Substantivo concreto + "de": SEMPRE Adjunto Adnominal (ex.: "casa de madeira", "caderno do aluno").',
        ],
      },
      {
        titulo: '5. Orações Reduzidas (Infinitivo, Gerúndio e Particípio)',
        conteudo:
          'Orações reduzidas não trazem conjunção nem pronome relativo e apresentam o verbo em forma nominal (infinitivo, gerúndio ou particípio). Para classificá-las sem erro, DESENVOLVA a oração! Ex.: "Estudando com método, você passará" → "Se/Quando você estudar com método..." (adverbial condicional/temporal reduzida de gerúndio). "Ao chegar à delegacia, o agente lavrou o termo" → "Quando chegou..." (adverbial temporal reduzida de infinitivo). "Encerrada a instrução, o juiz sentenciou" → "Logo que foi encerrada a instrução..." (adverbial temporal reduzida de particípio). Lembre: "para" + infinitivo expressa, quase sempre, finalidade ("para garantir a ordem").',
        pontosChave: [
          'Sempre desenvolva a oração reduzida para descobrir seu real valor semântico (ex.: causa vs. condição vs. tempo).',
          'Substituir "ao + infinitivo" por "quando" costuma preservar sentido temporal (não causal puro).',
          'Concessiva reduzida: "Mesmo estando ferido" = "Embora estivesse ferido".',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Em "A investigação do crime durou meses", "do crime" é complemento nominal (paciente da ação do substantivo abstrato "investigação").',
        pegadinha: 'Classificar todo termo preposicionado ligado a substantivo abstrato como adjunto adnominal sem checar agente x paciente.',
      },
      {
        certo: 'Em "É preciso que todos cumpram o prazo", a oração introduzida por "que" é subordinada substantiva subjetiva (sujeito da forma "é preciso").',
        pegadinha: 'Classificá-la como objetiva direta por vir imediatamente após o predicado nominal.',
      },
    ],
  },

  'port-pontuacao-avancada': {
    secoesExtras: [
      {
        titulo: '4. Pontuação Expressiva e Coesiva: Elipse, Zeugma e Anacoluto',
        conteudo:
          'A vírgula também marca a elipse ou zeugma verbal (omissão de um verbo já expresso anteriormente): "O delegado assinou o auto; o escrivão, o termo de entrega" (vírgula substitui "assinou"!). Em paralelismo sintático, o ponto e vírgula separa os blocos maiores, evitando ambiguidade com as vírgulas internas. Atenção aos dois-pontos (:): podem introduzir citação, enumeração, aposto enumerativo, explicação ou consequência. No emprego de aspas, além de citações diretas e estrangeirismos não aportuguesados, servem para indicar ironia, neologismos ou distanciamento discursivo do autor.',
        pontosChave: [
          'Vírgula vicária (zeugma): indica omissão intencional de verbo já dito ("Uns estudam direito; outros, exatas").',
          'Aspas de distanciamento/ironia: o autor NÃO endossa integralmente o termo entre aspas.',
          'Parênteses: aceitam explicações acessórias, siglas e referências legais; preservam a sintaxe se suprimidos.',
        ],
      },
      {
        titulo: '5. Erros Clássicos de Pontuação com Oração Causal e "Pois"',
        conteudo:
          'Analise a diferença de pontuação: (a) "Pois" ANTES do verbo = conjunção explicativa → antecedida por vírgula ("Não corra, pois a pista está molhada"). (b) "Pois" APÓS o verbo (ou intercalado) = conjunção conclusiva → obrigatoriamente ENTRE vírgulas ("A pista está molhada; dirija, pois, com cautela"). Em orações adjetivas, retirar uma única vírgula de uma dupla é sempre erro grave ("Os servidores, que compareceram trabalharam" = ERRO FATAL!). A vírgula antes de "etc." divide os gramáticos: como a abreviatura vem de "et cetera" ("e outras coisas"), muitos a dispensam, mas o uso com vírgula também é aceito.',
        pontosChave: [
          'Nunca deixe apenas uma vírgula em aposto/oração intercalada — ou duas (abre e fecha) ou nenhuma!',
          'Dois-pontos seguidos de minúscula (explicação/enumeração) vs. maiúscula (citação direta).',
          '"Porém/contudo/todavia" em início de frase podem vir sem vírgula; deslocados no meio exigem dupla vírgula.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A conjunção "pois" deslocada após o verbo ("A norma é clara; cumpra-se, pois, o prazo") adquire valor conclusivo e deve ficar isolada entre vírgulas.',
        pegadinha: 'Tratar "pois" posposto ao verbo como explicativo ou dispensar a segunda vírgula que o isola.',
      },
      {
        certo: 'Na frase "Os agentes redigiram os autos; os peritos, os laudos", a vírgula após "peritos" marca a zeugma (omissão do verbo "redigiram").',
        pegadinha: 'Classificar essa vírgula como erro de separação entre sujeito e objeto.',
      },
    ],
  },

  'port-semantica-tipologia-redacao-oficial': {
    secoesExtras: [
      {
        titulo: '4. Tipologias Textuais vs. Gêneros Textuais e Funções da Linguagem',
        conteudo:
          'Tipologias (tipos textuais) são estruturas linguísticas limitadas e fechadas: narração (tempo, personagens, progressão de fatos), descrição (estática, adjetivação, retrato de características), dissertação (expositiva = informa sem defender tese; argumentativa = defende ponto de vista com argumentos!), injunção (instrução/ordem, verbos no imperativo — ex.: edital, lei, manual, receita) e diálogo. Gêneros textuais são realizações sociocomunicativas abertas (notícia, relatório policial, boletim de ocorrência, ofício, artigo de opinião, charge). Nas funções da linguagem (Jakobson): referencial/denotativa (foco no contexto — típica de textos jornalísticos e oficiais!); emotiva (eu/emissor); conativa/apelativa (tu/receptor — persuasão); metalinguística (código explicando o código); fática (canal/saudações); poética (mensagem/estética).',
        pontosChave: [
          'Dissertação EXPOSITIVA (informa objetivamente) ≠ DISSERTAÇÃO ARGUMENTATIVA (defende tese).',
          'Injunção (edital, estatuto, bula) orienta condutas com verbos no imperativo ou infinitivo/futuro normativo.',
          'Redação oficial: predomina a função REFERENCIAL (objetiva, impessoal, denotativa e concisa).',
        ],
      },
      {
        titulo: '5. Figuras de Linguagem e Relações Semânticas (Parônimos/Homônimos)',
        conteudo:
          'Parônimos da linguagem policial e jurídica: ratificar (confirmar) × retificar (corrigir); flagrante (evidente/no ato) × fragrante (perfumado); mandado (ordem judicial) × mandato (período de representação eletiva); deferir (conceder) × diferir (adiar ou distinguir-se); prescrição (perda de prazo/determinação) × proscrição (banimento); imergir (mergulhar) × emergir (vir à tona). Homônimos/expressões: cessão (ato de ceder) × sessão (reunião/tempo) × seção (divisão/setor); a fim de (finalidade — separado!) × afim (semelhante/parentesco — junto!); acerca de (a respeito de) × há cerca de (tempo passado aproximado) × a cerca de (distância/tempo futuro aproximado!).',
        pontosChave: [
          'Ratificar = confirmar | Retificar = corrigir. Mandado = ordem judicial | Mandato = cargo político.',
          'Sessão (reunião) | Seção (setor/departamento) | Cessão (ato de ceder direito/bens).',
          'A fim de = finalidade ("estudou a fim de passar") | Afim = afinidade/semelhança.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: '"Retificar" significa corrigir/emendar; "ratificar" significa confirmar/validar um ato anterior.',
        pegadinha: 'Trocar os parônimos dizendo que "retificar o edital" significa confirmar seus termos sem alteração.',
      },
      {
        certo: 'A expressão correta para indicar "a respeito de" é "acerca de", enquanto "há cerca de" expressa tempo decorrido aproximado.',
        pegadinha: 'Grafar "cerca de" ou "a cerca de" para se referir a fatos passados ("a cerca de três anos").',
      },
    ],
  },

  // === RACIOCÍNIO LÓGICO E MATEMÁTICO (7) ===
  'conectivos-tabelas-verdade': {
    secoesExtras: [
      {
        titulo: '4. Frases Que NÃO São Proposições Lógicas',
        conteudo:
          'Proposição lógica é toda sentença declarativa fechada que pode ser valorada univocamente como Verdadeira (V) ou Falsa (F) (Princípios da Identidade, Não Contradição e Terceiro Excluído). NÃO são proposições lógicas: (1) Interrogativas ("Você estudou hoje?"); (2) Exclamativas ("Que prova difícil!"); (3) Imperativas/ordens ("Estude direito penal!"); (4) Optativas/desejos ("Que Deus o ajude!"); (5) Sentenças abertas (com variável livre sem quantificador: "x + 3 = 10", "Ele é delegado"); (6) Paradoxos ("Esta frase é falsa"). Atenção: "Todo x ∈ ℝ satisfaz x² ≥ 0" TEM quantificador, logo É proposição (fechada e verdadeira)!',
        pontosChave: [
          'Interrogativa, exclamativa, imperativa, sentença aberta e paradoxo = NÃO são proposições!',
          'Frases falsas ("2 + 2 = 9") ou opiniões? "2 + 2 = 9" É proposição lógica (com valor lógico F)!',
          '"x > 5" não é proposição; "Existe x tal que x > 5" É proposição (fechada por quantificador).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A expressão "p é condição necessária para q" traduz-se logicamente por q → p (e não p → q).',
        pegadinha: 'Traduzir "ser brasileiro nato é condição necessária para ser Presidente" como "Se é brasileiro nato, então é Presidente".',
      },
      {
        certo: 'Uma sentença declarativa matematicamente falsa (ex.: "3 × 4 = 15") é uma proposição lógica válida, cujo valor lógico é F.',
        pegadinha: 'Descartar frases falsas ou com erro matemático dizendo que não configuram proposições.',
      },
    ],
  },

  'negacao-equivalencia-de-morgan': {
    secoesExtras: [
      {
        titulo: '5. Negação da Bicondicional e da Disjunção Exclusiva',
        conteudo:
          'Como p ↔ q é verdadeira quando os valores são IGUAIS e p ⊻ q é verdadeira quando são DIFERENTES, uma é a exata NEGAÇÃO da outra! Logo: ~(p ↔ q) ≡ p ⊻ q (e também ≡ (p ∧ ~q) ∨ (q ∧ ~p)), e ~(p ⊻ q) ≡ p ↔ q! Além disso, memorize a negação de "nem p nem q" (= ~p ∧ ~q): pela Lei de De Morgan, sua negação é p ∨ q ("p ou q"). Por fim, a negação dupla ~~p ≡ p restaura a proposição original.',
        pontosChave: [
          '~(p ↔ q) ≡ p ⊻ q ("ou... ou")! ~(p ⊻ q) ≡ p ↔ q ("se e somente se")!',
          '"Nem A nem B" = ~A ∧ ~B → sua negação é "A ou B" (A ∨ B).',
          '"Se não p, então q" (~p → q) equivale a p ∨ q (NEYMA!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A negação lógica de "Se chove, então a pista fica molhada" é "Chove E a pista NÃO fica molhada" (p ∧ ~q).',
        pegadinha: 'Negar uma condicional com outra condicional ("Se não chove, então a pista não fica molhada").',
      },
      {
        certo: 'A negação da disjunção "Estudo Português ou estudo Penal" é "Não estudo Português E não estudo Penal" (troca "ou" por "e").',
        pegadinha: 'Manter o conectivo "ou" ao aplicar a Lei de De Morgan.',
      },
    ],
  },

  'conjuntos-diagramas-quantificadores': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A negação lógica de "Todos os candidatos são formados em Direito" é "Pelo menos um candidato não é formado em Direito".',
        pegadinha: 'Negar "Todo A é B" dizendo "Nenhum candidato é formado em Direito".',
      },
      {
        certo: 'A afirmação "Alguns peritos são engenheiros" garante interseção não vazia entre peritos e engenheiros, mas NÃO impede que todos os peritos sejam engenheiros.',
        pegadinha: 'Deduzir automaticamente de "Algum A é B" que "Algum A não é B".',
      },
    ],
  },

  'matematica-porcentagem-regra-tres-combinatoria': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Um aumento de 20% seguido de desconto de 20% resulta em queda líquida de 4% (1,2 × 0,8 = 0,96).',
        pegadinha: 'Achar que aumento e desconto de mesmo percentual se anulam exatamente.',
      },
      {
        certo: 'Na escolha de uma comissão de 3 servidores sem cargos distintos dentre 8 candidatos, usa-se Combinação C(8,3) = 56 (e não Arranjo).',
        pegadinha: 'Usar Arranjo (8 × 7 × 6 = 336) quando a ordem dos integrantes não gera um grupo diferente.',
      },
    ],
  },

  'rlm-argumentacao-diagramas-silogismos': {
    secoesExtras: [
      {
        titulo: '5. Silogismos Categóricos e Associação Lógica',
        conteudo:
          'Nos silogismos com "Todo / Algum / Nenhum", desenhe sempre o pior cenário (diagrama contraexemplo!) para tentar DERRUBAR a conclusão. Se for impossível desenhar um diagrama em que as premissas sejam verdadeiras e a conclusão seja falsa, então a conclusão é válida! Por exemplo: "Todo policial treina" (P ⊂ T) e "Algum atleta treina" (A ∩ T ≠ ∅) → NÃO garante que "Algum atleta é policial" (o círculo A pode tocar T fora de P!). Na associação lógica (nomes × profissões × cidades), monte uma matriz cruzada marcando "X" (falso) e "✓" (verdadeiro) eliminando linha e coluna a cada certeza.',
        pontosChave: [
          'Para testar validade de silogismo: tente desenhar o diagrama que invalida a conclusão mantendo as premissas verdadeiras.',
          'Duas premissas particulares ("Algum... Algum...") ou duas negativas ("Nenhum... Nenhum...") não geram conclusão válida clássica!',
          'Regra de eliminação: em uma tabela de associação, cada "✓" elimina todas as outras células da mesma linha e coluna.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A inferência "Se chove, a rua molha; a rua está molhada; logo, choveu" é uma falácia (afirmação do consequente — argumento inválido).',
        pegadinha: 'Aceitar que a veracidade do consequente (q) em p → q permite concluir logicamente o antecedente (p).',
      },
      {
        certo: 'A validade formal de um argumento lógico independe da verdade factual das premissas no mundo real.',
        pegadinha: 'Classificar um silogismo formalmente válido como inválido apenas porque uma premissa é absurdamente falsa na realidade.',
      },
    ],
  },

  'rlm-conjuntos-combinatoria': {
    secoesExtras: [
      {
        titulo: '4. Partições, Subconjuntos e Princípio da Casa dos Pombos (Dirichlet)',
        conteudo:
          'Princípio da Casa dos Pombos: se distribuirmos (n + 1) objetos em n recipientes, pelo menos um recipiente conterá 2 ou mais objetos. Nas questões de "número mínimo de retiradas para GARANTIR k itens iguais", adote sempre a estratégia do AZAR MÁXIMO: some primeiro o pior caso possível (pegar todos os demais itens que NÃO completam k iguais) e ao final some + 1! Exemplo: urna com 5 bolas pretas, 4 azuis e 3 brancas — mínimo para garantir 2 bolas da mesma cor = 1P + 1A + 1B + 1 = 4 retiradas; mínimo para garantir 2 bolas PRETAS = 4A + 3B + 2P = 9 retiradas!',
        pontosChave: [
          'Pior caso / azar máximo: esgote tudo o que pode impedir o evento e depois some +1!',
          'Garantir "2 da mesma cor" (3 cores) → 3 + 1 = 4. Garantir "2 de uma cor específica (preta)" → todas as outras + 2!',
          'União disjunta: se A ∩ B = ∅, então n(A ∪ B) = n(A) + n(B).',
        ],
      },
      {
        titulo: '5. Combinações Especiais, Restrições e Contagem de Caminhos',
        conteudo:
          'Em contagem com restrição ("dois amigos não podem ficar juntos"), use o método da subtração: Total sem restrição − Casos proibidos (juntos!). Para contar casos "juntos", amarre os dois elementos em um único "bloco" (reduzindo o número de objetos e multiplicando pelas permutações internas do bloco: 2! se dois, 3! se três!). Em permutação circular de n elementos ao redor de mesa redonda: PC(n) = (n − 1)!. Já na combinação com repetição (distribuir k objetos idênticos em n caixas distintas — método "pauzinho e bolinha"): CR(n,k) = C(k + n − 1, n − 1).',
        pontosChave: [
          'Elementos sempre juntos → trate como 1 bloco × permutação interna do bloco!',
          'Elementos nunca juntos → Total − (sempre juntos) [ou método dos espaços!].',
          'Permutação circular: PC(n) = (n − 1)! (não n!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Para garantir duas bolas da mesma cor em urna com 4 cores diferentes (havendo ≥2 de cada), bastam 5 retiradas (4 + 1).',
        pegadinha: 'Confundir "garantir 2 da mesma cor" com "garantir 2 de uma cor específica (ex.: azuis)".',
      },
      {
        certo: 'Em uma mesa circular com 5 pessoas, o número de disposições distintas é (5 − 1)! = 24.',
        pegadinha: 'Calcular 5! = 120 como se fosse uma fila linear.',
      },
    ],
  },

  'rlm-matrizes-sistemas-juros-compostos': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Para uma matriz quadrada A de ordem 3, det(2A) = 2³ · det(A) = 8 · det(A).',
        pegadinha: 'Afirmar que det(2A) = 2 · det(A) ignorando o expoente relativo à ordem da matriz.',
      },
      {
        certo: 'Em regime de juros compostos, a taxa mensal de 10% equivale a uma taxa bimestral de 21% (1,10² − 1 = 0,21).',
        pegadinha: 'Somar linearmente 10% + 10% = 20% em regime de capitalização composta.',
      },
    ],
  },

  // === INFORMÁTICA E SEGURANÇA CIBERNÉTICA (5) ===
  'seguranca-informacao-malware': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A assinatura digital garante autenticidade, integridade e irretratabilidade (não-repúdio), mas não garante confidencialidade (sigilo) do conteúdo por si só.',
        pegadinha: 'Incluir "confidencialidade" entre as garantias automáticas fornecidas pela assinatura digital.',
      },
      {
        certo: 'No pharming ocorre envenenamento de DNS/arquivo hosts, redirecionando o usuário mesmo quando ele digita a URL legítima corretamente.',
        pegadinha: 'Confundir pharming com phishing comum (que depende de clicar em link fraudulento).',
      },
    ],
  },

  'redes-protocolos-nuvem-navegadores': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A navegação em modo anônimo impede o registro local de histórico e cookies após fechar a janela, mas não impede que o provedor de internet ou o administrador da rede rastreiem os acessos.',
        pegadinha: 'Dizer que o modo anônimo criptografa todo o tráfego e oculta o endereço IP exatamente como uma VPN ou rede Tor.',
      },
      {
        certo: 'O protocolo SMTP envia e-mails (saída), enquanto POP3 e IMAP são protocolos de recebimento (POP3 baixa em regra removendo do servidor; IMAP sincroniza remotamente).',
        pegadinha: 'Trocar SMTP por POP3 dizendo que o SMTP baixa mensagens do servidor para o celular.',
      },
    ],
  },

  'sistemas-operacionais-office-backup': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Para restaurar dados após 1 backup completo (segunda) e 3 incrementais (terça, quarta e quinta), são necessários o completo e todos os 3 incrementais.',
        pegadinha: 'Dizer que bastam o backup completo e apenas o último backup incremental de quinta-feira.',
      },
      {
        certo: 'Na fórmula "=SOMA(A1;A5)", somam-se exatamente duas células (A1 e A5), enquanto "=SOMA(A1:A5)" soma o intervalo de cinco células (A1 a A5).',
        pegadinha: 'Tratar ponto e vírgula (;) e dois-pontos (:) como equivalentes em planilhas eletrônicas.',
      },
    ],
  },

  'inf-windows-linux-comandos-permissoes': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'O comando "chmod 754 script.sh" concede rwx ao dono (7), r-x ao grupo (5) e apenas r-- (leitura) aos outros usuários (4).',
        pegadinha: 'Dizer que o número 4 representa permissão de execução ou que "chmod 754" permite escrita para o grupo.',
      },
      {
        certo: 'No Windows, arrastar um arquivo entre pastas da mesma partição executa a ação de MOVER; entre partições diferentes, COPIA.',
        pegadinha: 'Inverter a regra afirmando que arrastar entre pastas da mesma unidade cria cópia duplicada por padrão.',
      },
    ],
  },

  'inf-office-calc-navegadores-lgpd': {
    secoesExtras: [
      {
        titulo: '5. Navegadores, Phishing, Extensões e Formatos Abertos (ODF / PDF)',
        conteudo:
          'No LibreOffice (suíte aberta adotada por órgãos públicos): extensões nativas ODF são ".odt" (Writer/texto), ".ods" (Calc/planilha), ".odp" (Impress/apresentação), ".odg" (Draw). Já no Microsoft Office (OOXML): ".docx", ".xlsx", ".pptx". Lembre que arquivos com macros (".docm" / ".xlsm") podem carregar código malicioso e são vetores clássicos de ransomware! No gerenciamento de navegadores, atalhos universais cobrados em provas: Ctrl+T (nova aba), Ctrl+Shift+T (reabrir última aba fechada!), Ctrl+H (histórico), Ctrl+J (downloads), Ctrl+Shift+Del (limpar dados de navegação), Ctrl+Shift+N (anônima no Chrome/Edge) / Ctrl+Shift+P (privativa no Firefox!).',
        pontosChave: [
          'ODF: .odt (texto) | .ods (planilha) | .odp (apresentação). Com macro: .docm / .xlsm (atenção a malware!).',
          'Aba anônima: Ctrl+Shift+N (Chrome/Edge) × Ctrl+Shift+P (Firefox).',
          'Dado pseudonimizado (reversível com chave separada) continua sendo DADO PESSOAL na LGPD!',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A LGPD (art. 4º, III) não se aplica ao tratamento de dados realizado para fins exclusivos de segurança pública e investigação e repressão de infrações penais.',
        pegadinha: 'Dizer que inquéritos policiais e bancos criminais se submetem integralmente às multas e ao consentimento prévio da LGPD.',
      },
      {
        certo: 'O Encarregado (DPO) atua como canal de comunicação entre controlador, titulares e ANPD, mas não é quem decide sozinho as finalidades do tratamento (função do Controlador).',
        pegadinha: 'Trocar o papel do Operador pelo do Controlador na definição estratégica das bases legais do tratamento.',
      },
    ],
  },
};
