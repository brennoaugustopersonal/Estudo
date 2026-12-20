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
      {
        titulo: '4. Casos Proibidos, Facultativos e Topônimos ("Volto da / Volto de")',
        conteudo:
          'A crase resulta da fusão da preposição "a" com o artigo definido feminino "a(s)" (ou com o "a" inicial de aquele/aquela/aquilo). É terminantemente PROIBIDA antes de: verbos ("a partir", "a receber"); palavras masculinas (salvo subentendendo "à moda de / à maneira de": "bife à milanesa", "gol à Pelé"); pronomes pessoais/indefinidos/tratamento em regra (exceto senhora, senhorita, dona e madame); palavras repetidas ("cara a cara", "dia a dia"); "a" no singular seguido de palavra no plural ("refiro-me a alunas" = só preposição!). São os três casos clássicos FACULTATIVOS (mnemônico "A-M-P"): (1) após a preposição "até" ("até a/à porta"); (2) antes de pronome possessivo feminino singular adjetivo ("à/a minha amiga"); (3) antes de nome próprio feminino não especificado ("referi-me à/a Maria").',
        pontosChave: [
          'Macete dos lugares: "Vou a, volto da → crase há! Vou a, volto de → crase pra quê?" (ex.: volto da Bahia = à Bahia; volto de Brasília = a Brasília).',
          'Exceção do lugar especificado: mesmo "de" exige crase se vier determinado ("Vou à Brasília dos grandes monumentos").',
          'Singular antes de plural ("a pessoas") = NUNCA recebe crase!',
        ],
      },
      {
        titulo: '5. "Casa", "Terra", "Distância" e Horas Exatas',
        conteudo:
          'Três palavras com regra especial campeã em CEBRASPE/FGV: (a) "Casa" (no sentido de lar/moradia própria): sem especificação = SEM crase ("voltei a casa"); especificada = COM crase ("voltei à casa de meus pais"). (b) "Terra" (no sentido oposto a bordo/mar): sem especificação = SEM crase ("os marinheiros desceram a terra"); especificada ou planeta = COM crase ("retornamos à terra natal" / "chegaram à Terra"). (c) "Distância": só leva crase se especificada ("à distância de 50 metros"); indeterminada = sem crase ("ensino a distância", embora alguns gramáticos aceitem facultativa). Horas exatas levam crase ("às 14h"), exceto após preposições como "após", "desde", "entre", "para" ("após as 14h", "desde as 8h") — salvo "até", que é facultativo!',
        pontosChave: [
          'Locuções adverbiais/prepositivas/conjuntivas femininas: à noite, às vezes, à medida que, à proporção que (sempre com crase).',
          'Atenção à confusão de sentido: "à medida que" (proporcionalidade) ≠ "na medida em que" (causa)!',
          'Após "para", "desde", "após", "entre" e "com": nunca ocorre crase em horas.',
        ],
      },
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
      {
        titulo: '4. Verbos Impessoais (Haver, Fazer), Voz Passiva Sintética e Partitivos',
        conteudo:
          'Os verbos impessoais (sem sujeito) permanecem rigorosamente na 3ª pessoa do singular — e contagiam o verbo auxiliar na locução verbal! Memorize os principais: "HAVER" no sentido de existir/ocorrer/tempo decorrido ("Deve haver erros", nunca "Devem haver erros!"); "FAZER" indicando tempo decorrido ou clima ("Vai fazer dois anos", nunca "Vão fazer dois anos!"). Atenção ao contraste: "EXISTIR", "OCORRER" e "ACONTECER" SÃO PESSOAIS e concordam normalmente com o sujeito ("Devem existir soluções"). Na partícula "SE": com VTD/VTDI = pronome apassivador → o verbo concorda com o sujeito paciente ("Alugam-se casas"); com VTI/VI/VL = índice de indeterminação do sujeito → verbo SEMPRE no singular ("Precisa-se de técnicos"!).',
        pontosChave: [
          'Haver (= existir) e Fazer (= tempo): impessoais → singular obrigatório (inclusive o auxiliar!).',
          'VTD + SE = voz passiva sintética → verbo concorda com o paciente ("Vendem-se lotes").',
          'VTI + SE = sujeito indeterminado → verbo no singular ("Trata-se de normas novas").',
        ],
      },
      {
        titulo: '5. Concordância Nominal Crítica: "Anexo", "Bastante", "Meio", "É Proibido"',
        conteudo:
          'Substituições rápidas que garantem pontos em qualquer prova: (a) "Bastante": se equivaler a "muitos", é pronome indefinido e flexiona ("bastantes provas"); se equivaler a "muito" (advérbio), é invariável ("estavam bastante cansados"). (b) "Meio": se equivaler a "metade", varia ("meia hora"); se equivaler a "um pouco" (advérbio), NÃO varia ("ela ficou meio confusa"). (c) "Anexo/incluso/obrigado/mesmo/próprio": concordam com o substantivo ("seguem anexas as planilhas"); mas a expressão "em anexo" é invariável! (d) "É proibido / é bom / é necessário": sem determinante, invariável ("é proibido entrada"); com artigo/determinante, concorda ("é proibida a entrada").',
        pontosChave: [
          'Troque "bastante" por "muito/muitos": variou na troca → varia na frase!',
          '"Haja vista" é invariável (ou flexiona "hajam vista", forma mais rara); nunca "haja visto".',
          '"Alerta" (advérbio) é invariável ("os guardas ficaram alerta"); "menos" e "pseudo" são sempre invariáveis.',
        ],
      },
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
      {
        titulo: '4. Os Quatro Conectivos Campeões de Reescrita em Bancas (FGV / CEBRASPE)',
        conteudo:
          'Questões de reescrita cobram simultaneamente dois critérios INDEPENDENTES: (1) correção gramatical e (2) manutenção do sentido original! Um período pode estar gramaticalmente perfeito e ainda assim ERRADO na questão por alterar o valor semântico. Memorize as equivalências seguras: (a) Causa: porque = já que = visto que = uma vez que = dado que = porquanto = pois (antes do verbo). (b) Concessão (oposição sem anular o fato!): embora = conquanto = ainda que = posto que = mesmo que = apesar de = não obstante (cuidado: "embora" exige modo SUBJUNTIVO; "apesar de" aceita infinitivo/substantivo!). (c) Adversidade (oposição/ressalva): mas = porém = contudo = todavia = entretanto = no entanto. (d) Conclusão: logo = portanto = por conseguinte = destarte = pois (posposto ao verbo, entre vírgulas!).',
        pontosChave: [
          '"Pois" antes do verbo = explicação/causa | "Pois" após o verbo (entre vírgulas) = CONCLUSÃO!',
          '"Posto que" na norma culta clássica = CONCESSÃO (= embora), e NÃO causa!',
          '"Conquanto" = embora (concessivo) ≠ "Porquanto" = porque (causal/explicativo).',
        ],
      },
      {
        titulo: '5. Coesão Referencial: "Este/Esse", "Aquele", "Onde/Aonde" e Pronome Relativo',
        conteudo:
          'Na coesão textual: "este/esta/isto" retoma o elemento mais próximo (referente imediato) ou aponta para o que ainda vai ser dito (catafórico); "esse/essa/isso" retoma o que já foi mencionado (anafórico); "aquele/aquela" retoma o elemento mais distante em enumerações de dois ou mais termos. Quanto aos relativos espaciais: "onde" = lugar físico estático (substituível por "em que/no qual"); "aonde" = lugar físico com ideia de movimento/destino (verbo exige preposição "a", ex.: "a cidade aonde vou"). Usar "onde" para ideias abstratas ou situações ("a situação onde me encontro") é considerado erro gramatical em provas rigorosas!',
        pontosChave: [
          'Entre dois termos citados: "este" = o último citado | "aquele" = o primeiro citado.',
          '"Onde" = SOMENTE lugar físico (sem movimento); para fatos/situações abstratas, use "em que / no qual".',
          'Diferenciar inferência legítima (implícito sustentado pelo texto) de extrapolação (invenção externa).',
        ],
      },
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
      {
        titulo: '4. Os Sete Verbos com Dupla Regência Mais Cobrados',
        conteudo:
          'Memorize a tabela de mudança de sentido conforme a preposição: (1) Aspirar: VTD (= sorver/respirar o ar) | VTI com "a" (= desejar/almejar — NÃO admite "lhe", usa "a ele"!). (2) Assistir: VTD (= ajudar/prestar assistência) | VTI com "a" (= ver/presenciar — NÃO admite "lhe", usa "a ele"!) | VI com "em" (= morar). (3) Visar: VTD (= mirar ou dar visto em cheque) | VTI com "a" (= objetivar). (4) Implicar (= acarretar/gerar consequência): VTD! ("Isso implica gastos", nunca "implica em gastos"!). (5) Preferir: VTDI com "a" ("Prefiro ler a assistir" — proibido "do que" ou "mais que"!). (6) Obedecer/Desobedecer: VTI com "a" (exigem "a", mas aceitam voz passiva por exceção histórica!). (7) Esquecer/Lembrar: sem pronome = VTD ("esqueci o prazo"); com pronome = VTI com "de" ("esqueci-me do prazo").',
        pontosChave: [
          '"Implicar" (= acarretar) é VTD: "A medida implica redução" (SEM "em"!).',
          '"Preferir X a Y": nunca use "prefiro mais", "prefiro antes" ou "do que"!',
          'Verbos de "a" para pessoa que rejeitam "lhe": aspirar, assistir (ver), visar (almejar), aludir, referir-se.',
        ],
      },
      {
        titulo: '5. Pronomes Relativos com Preposição Exigida e "Cujo"',
        conteudo:
          'Quando o verbo ou nome da oração adjetiva exigir preposição, ela migra obrigatoriamente para ANTES do pronome relativo: "A lei de que discordo" (discordar DE); "O cargo a que aspiro" (aspirar A); "A pessoa em quem confio" (confiar EM). Com o pronome relativo "CUJO(A/S)" (posse entre dois substantivos!), memorize três regras férreas: (1) NUNCA admite artigo depois ("cujo o carro" = ERRO GRAVE!); (2) concorda em gênero e número com o termo POSSUÍDO (o que vem depois!); (3) admite preposição antes quando o termo posterior exigir ("O suspeito de cuja autoria duvidamos" — duvidar DE).',
        pontosChave: [
          'Cujo = posse entre substantivos + SEM artigo depois + concorda com o termo seguinte.',
          'Verbo "chegar/ir": na norma culta exige preposição "a" (cheguei AO local, nunca "NO local"!).',
          '"Simpatizar / antipatizar": não são pronominais ("simpatizei com ele", nunca "me simpatizei com ele"!).',
        ],
      },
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
        titulo: '4. As Proibições Absolutas e os Deslocamentos Obrigatórios de Vírgula',
        conteudo:
          'Memorize a regra de ouro: JAMAIS se separa por vírgula simples os termos ligados diretamente na ordem direta (Sujeito + Verbo + Objeto Direto/Indireto + Complemento Nominal). Portanto, mesmo um sujeito imenso de duas linhas não pode receber vírgula imediatamente antes do verbo ("Os policiais que trabalharam na operação especial realizada ontem concluíram o relatório"). Por outro lado, termos intercalados ou deslocados recebem vírgulas: (a) aposto explicativo (obrigatório entre vírgulas); (b) vocativo (sempre isolado!); (c) adjunto adverbial deslocado de longa extensão (≥3 palavras: vírgula obrigatória; curta extensão ≤2 palavras: vírgula facultativa!); (d) oração subordinada adverbial anteposta à principal ("Quando choveu, a pista ficou lisa").',
        pontosChave: [
          'Proibido: vírgula entre Sujeito e Verbo (salvo se houver termo intercalado entre DUAS vírgulas!).',
          'Oração adjetiva EXPLICATIVA = COM vírgulas (todos!) | RESTRITIVA = SEM vírgulas (apenas parte!).',
          'Conjunção adversativa/conclusiva deslocada ("O réu, porém, confessou"): obrigatoriamente entre vírgulas.',
        ],
      },
      {
        titulo: '5. Ponto e Vírgula, Dois-Pontos e Travessão na Reescrita',
        conteudo:
          'Na substituição de sinais de pontuação (questão favorita do CEBRASPE!), duas vírgulas isolando aposto explicativo ou oração intercalada podem ser trocadas por DOIS travessões ou DOIS parênteses, mantendo correção e sentido (mas nunca misturando um travessão e uma vírgula — erro de simetria!). O ponto e vírgula (;) é usado para separar itens de enumeração, orações coordenadas já dotadas de vírgulas internas ou orações com conjunção adversativa/conclusiva deslocada. Já a vírgula antes de "e" só ocorre em três casos principais: (1) sujeitos diferentes ("O juiz sentenciou, e o réu recorreu"); (2) polissíndeto (repetição enfática do "e"); (3) valor adversativo (= "mas": "Estudou muito, e não passou").',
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
      {
        titulo: '4. Novo Acordo Ortográfico: Hífen, Ditongos Abertos e Acentos Diferenciais',
        conteudo:
          'Pontos do Acordo Ortográfico que ainda derrubam candidatos: (a) Ditongos abertos "ÉI / ÓI": perderam o acento nas PAROXÍTONAS ("ideia", "jiboia", "assembleia", "heroico"), mas mantêm nas oxítonas e monossílabos tônicos ("herói", "papéis", "dói"). (b) "I" e "U" tônicos após ditongo decrescente em paroxítonas: perderam acento ("feiura", "baiuca"), mantendo nas oxítonas ("Piauí", "tuiuiú"). (c) Hiatos "oo / eem": sem acento ("voo", "enjoos", "leem", "creem", "veem"). (d) Acentos diferenciais MANTIDOS apenas em: pôr (verbo) x por (prep.); pôde (passado) x pode (presente); têm/vêm (plural) x tem/vem (singular); derivados de ter/vir (mantém/mantêm, intervém/intervêm). (e) Hífen: letras iguais se separam ("micro-ondas", "anti-inflamatório", "inter-regional"); vogais/consoantes diferentes se juntam ("autoestima", "infraestrutura"); "r/s" após vogal dobram ("antirracismo", "microssistema", "ultrassom")!',
        pontosChave: [
          'Regra prática do hífen: iguais = SEPARA (com hífen) | diferentes = JUNTA (sem hífen; dobra r/s!).',
          'Atenção à regra especial de "co-" e "re-": sempre aglutinam ("coordenar", "coautor", "reedição").',
          '"Para" (verbo) e "pelo/pera" perderam o acento diferencial; "fôrma" (molde) é facultativo.',
        ],
      },
      {
        titulo: '5. Colocação Pronominal (Próclise, Ênclise e Mesóclise)',
        conteudo:
          'Três regras sagradas da norma culta: (1) NUNCA se inicia período/oração com pronome oblíquo átono ("Me entregue" = ERRO; correto: "Entregue-me") nem após pausa/vírgula forte sem fator de próclise. (2) Próclise obrigatória (fator atrativo antes do verbo!): palavras negativas (não, nunca, nada), advérbios sem vírgula (já, sempre, hoje), pronomes relativos (que, qual, onde), indefinidos/interrogativos (tudo, quem, alguém) e conjunções subordinativas (quando, embora, se, porque). (3) NUNCA ocorre ênclise com verbo no futuro do presente ("comprarei-te" = ERRO), no futuro do pretérito ("diria-me" = ERRO) nem no particípio ("tinha entregado-me" = ERRO). Se não houver fator de próclise com verbo no futuro, usa-se MESÓCLISE ("Entregar-lhe-ei o laudo")!',
        pontosChave: [
          'Fator atrativo de próclise (negativa, relativo, subordinativa, advérbio sem vírgula) puxa o pronome.',
          'Advérbio seguido de vírgula ("Hoje, realiza-se a prova"): a vírgula anula a atração → ênclise!',
          'Após verbo terminado em R/S/Z + lo/la: corta-se R/S/Z ("fazê-lo", "pô-la"). Som nasal + no/na ("entregaram-no").',
        ],
      },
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
        titulo: '4. "Que" e "Se": Classificações Morfossintáticas Mais Cobradas',
        conteudo:
          'Duas palavras-coringa que decidem metade da prova de morfologia: (a) "QUE": pronome relativo (substituível por "o qual/a qual" — inicia oração adjetiva!); conjunção integrante (inicia oração substantiva — toda a oração pode ser substituída por "ISSO": "Espero que passe" = "Espero isso"!); conjunção consecutiva ("tão... que"); explicativa/causal; partícula expletiva/realce (pode ser retirada sem prejuízo: "O que é que você quer?"). (b) "SE": pronome apassivador (VTD/VTDI, concorda com sujeito paciente); índice de indeterminação (VTI/VI/VL, verbo no singular); conjunção subordinativa condicional ("caso") ou integrante ("se" = "isso": "Não sei se virá" = "Não sei isso"); parte integrante do verbo (arrepender-se, queixar-se) ou pronome reflexivo/recíproco.',
        pontosChave: [
          'Teste infalível da conjunção integrante ("que/se"): substitua a oração subordinada inteira por "ISSO"!',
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
          'Exceção: "chego", "pego", "trago" são inadequados no particípio padrão? "Pego" é aceito em gramáticas atuais; "chego" é proibido (use "chegado"!).',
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
          'Organize a análise sintática em 3 segundos: (1) Substantivas — substituíveis por "ISSO" (podem ser subjetiva, objetiva direta, objetiva indireta, completiva nominal, predicativa ou apositiva; ex.: "É necessário que estudem" → "É necessário ISSO" = subjetiva!). (2) Adjetivas — iniciadas por pronome relativo (que, o qual, cujo, onde), qualificam um substantivo antecedente (restritivas = sem vírgula; explicativas = com vírgula!). (3) Adverbiais — expressam circunstâncias (mnemônico "6C-F-P-T": Causa, Comparação, Concessão, Condição, Conformidade, Consequência, Finalidade, Proporção, Tempo). Atenção especial à diferença entre Complemento Nominal e Adjunto Adnominal com substantivo abstrato + "de": se o termo PRATICA a ação = Adjunto Adnominal ("a resposta DO réu"); se SOFRE a ação = Complemento Nominal ("a prisão DO réu"!).',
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
          'A vírgula também marca a elipse ou zeugma verbal (omissão de um verbo já expresso anteriormente): "O delegado assinou o auto; o escrivão, o termo de entrega" (vírgula substitui "assinou"!). Em paralelismo sintático, o ponto e vírgula separa os blocos maiores, evitando ambiguidade com as vírgulas internas. Atenção aos dois-pontos (:): podem introduzir citação, enumeração, aposto enumerativo, explicação ou consequência. No emprego de aspas, além de citações diretas e estrangeirismos não aportuguesados, servem para indicar ironia, neologismos ou distanciamento discursivo do autor (ponto muito cobrado em interpretação de texto da FGV e CEBRASPE!).',
        pontosChave: [
          'Vírgula vicária (zeugma): indica omissão intencional de verbo já dito ("Uns estudam direito; outros, exatas").',
          'Aspas de distanciamento/ironia: o autor NÃO endossa integralmente o termo entre aspas.',
          'Parênteses: aceitam explicações acessórias, siglas e referências legais; preservam a sintaxe se suprimidos.',
        ],
      },
      {
        titulo: '5. Erros Clássicos de Pontuação com Oração Causal e "Pois"',
        conteudo:
          'Analise a diferença de pontuação: (a) "Pois" ANTES do verbo = conjunção explicativa → antecedida por vírgula ("Não corra, pois a pista está molhada"). (b) "Pois" APÓS o verbo (ou intercalado) = conjunção conclusiva → obrigatoriamente ENTRE vírgulas ("A pista está molhada; dirija, pois, com cautela"). Em orações adjetivas, retirar uma única vírgula de uma dupla é sempre erro grave ("Os servidores, que compareceram trabalharam" = ERRO FATAL!). E nunca se coloca vírgula antes de "etc." (segundo o Acordo/tradição moderna de manuais como o da Presidência, hoje evita-se vírgula antes de "etc.", pois deriva de "et cetera" — "e outras coisas" —, embora alguns gramáticos tradicionais ainda tolerem).',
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
          'Parônimos frequentes em provas policiais: ratificar (confirmar) × retificar (corrigir); flagrante (evidente/no ato) × fragrante (perfumado); mandado (ordem judicial) × mandato (período de representação eletiva); deferir (conceder) × diferir (adiar ou distinguir-se); prescrição (perda de prazo/determinação) × proscrição (banimento); imergir (mergulhar) × emergir (vir à tona). Homônimos/expressões: cessão (ato de ceder) × sessão (reunião/tempo) × seção (divisão/setor); a fim de (finalidade — separado!) × afim (semelhante/parentesco — junto!); acerca de (a respeito de) × há cerca de (tempo passado aproximado) × a cerca de (distância/tempo futuro aproximado!).',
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
        titulo: '3. Gatilhos Mnemônicos das Cinco Tabelas-Verdade Essenciais',
        conteudo:
          'Memorize em 10 segundos sem montar tabela inteira: (1) Conjunção (p ∧ q — "e", "mas", "porém", "além de"): só é VERDADEIRA se AMBAS forem V (exigente!). (2) Disjunção inclusiva (p ∨ q — "ou"): só é FALSA se AMBAS forem F! (3) Disjunção exclusiva (p ⊻ q — "ou... ou", mas não ambos): VERDADEIRA apenas quando têm valores LÓGICOS DIFERENTES (V/F ou F/V). (4) Condicional (p → q — "se... então", "logo", "implica", "quando"): só é FALSA no famoso "Vera Fischer" (V → F = F!). (5) Bicondicional (p ↔ q — "se e somente se"): VERDADEIRA apenas quando têm valores IGUAIS (V/V ou F/F). Lembre que "p somente se q" equivale a p → q (não q → p!), e "p é condição necessária para q" equivale a q → p!',
        pontosChave: [
          'Nº de linhas da tabela-verdade = 2ⁿ (onde n = número de proposições simples distintas!).',
          'V → F = F (único caso falso da condicional!). Se antecedente p for F, p → q é AUTOMATICAMENTE V!',
          'Tautologia (sempre V) | Contradição (sempre F) | Contingência (mistura de V e F).',
        ],
      },
      {
        titulo: '4. Frases Que NÃO São Proposições Lógicas (Pegadinha nº 1!)',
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
        titulo: '4. As Duas Equivalências Obrigatórias da Condicional (p → q)',
        conteudo:
          'A condicional (p → q) possui duas equivalências lógicas cobradas em quase 100% das provas de RLM: (1) Contrapositiva: p → q ≡ ~q → ~p ("mantém a seta, inverte as duas e nega as duas!"). Exemplo: "Se chove, a pista molha" ≡ "Se a pista não molha, então não chove". (2) Transformação em "OU" (NE-Y-MA): p → q ≡ ~p ∨ q ("NEga a primeira, troca por OU, MAntém a segunda!"). Exemplo: "Se chove, a pista molha" ≡ "Não chove ou a pista molha". CUIDADO MORTAL: ~p → ~q (inversa) e q → p (recíproca) NÃO são equivalentes a p → q! E a NEGAÇÃO da condicional (p → q) é p ∧ ~q (mnemônico MANÉ: MAntém a primeira, troca por E, NEga a segunda!).',
        pontosChave: [
          'Negação de p → q = p ∧ ~q (MANÉ! Nunca contém "se... então" na negação!).',
          'Equivalência 1 (Contrapositiva): ~q → ~p. Equivalência 2 (NEYMA): ~p ∨ q.',
          'Leis de De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q | ~(p ∨ q) ≡ ~p ∧ ~q.',
        ],
      },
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
      {
        titulo: '4. Princípio da Inclusão-Exclusão (2 e 3 Conjuntos)',
        conteudo:
          'Para dois conjuntos: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Atenção à leitura dos enunciados: "Apenas A" = n(A) − n(A ∩ B). Quando a questão trouxer "Nenhum" (fora dos círculos!), some ao resultado da união para achar o total pesquisado: Total = n(A ∪ B) + n(nenhum). Para três conjuntos (A, B, C), comece SEMPRE preenchendo o diagrama de dentro para fora: (1º) interseção tripla (A ∩ B ∩ C); (2º) interseções duplas subtraindo a tripla!; (3º) elementos exclusivos de cada conjunto subtraindo todas as interseções; (4º) elementos externos ("nenhum"). Fórmula completa: n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).',
        pontosChave: [
          'Sempre preencha diagramas de Venn do CENTRO (interseção tripla) para fora!',
          'Número de subconjuntos de um conjunto com n elementos = 2ⁿ (subconjuntos próprios = 2ⁿ − 1).',
          'Diferença A − B: elementos que pertencem a A e NÃO pertencem a B.',
        ],
      },
      {
        titulo: '5. Negação dos Quantificadores ("Todo", "Algum", "Nenhum")',
        conteudo:
          'Tabela infalível (mnemônico PEA + NÃO): (a) Negação de "TODO A é B" = "ALGUM A NÃO é B" (ou "Pelo menos um A não é B" / "Existe A que não é B"). CUIDADO: a negação de "Todo A é B" NÃO é "Nenhum A é B"! (b) Negação de "NENHUM A é B" = "ALGUM A é B" (ou "Pelo menos um A é B" / "Existe A que é B"). (c) Negação de "ALGUM A é B" = "NENHUM A é B" (ou "Todo A não é B"). (d) Negação de "ALGUM A NÃO é B" = "TODO A é B". Lembre também: "Todo A é B" representa A contido em B (desenho do círculo A totalmente dentro do círculo B — se A estiver dentro de B, NÃO significa automaticamente que todo B é A!).',
        pontosChave: [
          'Nega "TODO" → "EXISTE/ALGUM... NÃO" (nunca "NENHUM"!).',
          'Nega "NENHUM" → "EXISTE/ALGUM..." (sem "não").',
          '"Algum A é B" ≠ "Algum A não é B" (dizer que "algum agente é advogado" NÃO garante que exista agente que não é advogado!).',
        ],
      },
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
      {
        titulo: '4. Fatores Multiplicativos de Porcentagem e Aumentos/Descontos Sucessivos',
        conteudo:
          'Nunca some percentuais sucessivos! Use fatores multiplicativos: aumentar x% = multiplicar por (1 + x/100); descontar x% = multiplicar por (1 − x/100). Exemplo clássico: aumentar 20% e depois descontar 20% → 1,20 × 0,80 = 0,96 → redução líquida de 4% (NÃO volta ao valor inicial!). Para descobrir o valor ORIGINAL antes de um aumento de 25%, divida por 1,25 (ou multiplique por 0,80 — NÃO tire 25% do valor final!). Na Regra de Três Composta, isole a coluna da incógnita e teste cada grandeza individualmente contra a incógnita: se diretamente proporcional (DP), mantém a fração; se inversamente proporcional (IP), inverte a fração (ex.: mais trabalhadores → menos dias = IP!).',
        pontosChave: [
          'Aumento de +p% seguido de desconto de −p% SEMPRE gera perda líquida de (p/10)%² (ex.: +10% e −10% = −1%!).',
          'Reverter aumento de +20%: dividir por 1,20 (equivale a desconto de 16,67%, não 20%!).',
          'Proporcionalidade: nº de máquinas/operários e tempo são sempre inversamente proporcionais.',
        ],
      },
      {
        titulo: '5. Análise Combinatória: Arranjo vs. Combinação vs. Permutação',
        conteudo:
          'A pergunta que resolve 95% das questões: "A ordem dos elementos altera o resultado?" (1) SIM (senhas, placas, pódio ouro/prata/bronze, filas, cargos diferentes presidente/vice): é ARRANJO A(n,p) = n! / (n−p)! (ou PFC — princípio fundamental da contagem!). (2) NÃO (comissões, duplas, escolhas de 3 frutos sem cargo específico, jogos de cartas na mão): é COMBINAÇÃO C(n,p) = n! / [p! · (n−p)!]. (3) Todos os n elementos trocam de posição (anagramas): PERMUTAÇÃO P(n) = n!; com letras repetidas (ex.: "ARARA"): P(5; 3,2) = 5! / (3!·2!) = 10 anagramas! Lembre ainda da combinação com "pelo menos um": Total − Nenhum!',
        pontosChave: [
          'A ordem importa (pódio, senha, cargo distinto) → ARRANJO / PFC.',
          'A ordem NÃO importa (comissão, dupla, subconjunto) → COMBINAÇÃO (divide por p!).',
          'Probabilidade com "ao menos um": use sempre o complementar 1 − P(nenhum)!',
        ],
      },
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
        titulo: '4. Validade de Argumentos (Método das Premissas Verdadeiras)',
        conteudo:
          'Um argumento é LÓGICO/VÁLIDO quando a conclusão decorre necessariamente das premissas (é impossível ter todas as premissas V e a conclusão F ao mesmo tempo!). Atenção: validade NÃO depende da veracidade no mundo real ("Todo gato voa; Frajola é gato; logo Frajola voa" é um argumento VÁLIDO!). Técnica de resolução ultrarrápida (CEBRASPE/FGV): (1º) Assuma que TODAS as premissas são verdadeiras; (2º) comece sempre por uma proposição simples ("P é verdade") ou por uma conjunção "e" (ambas são V!) ou uma disjunção/condicional que permita eliminação ("V → q" força q = V; "p → F" força p = F); (3º) teste a conclusão: se obrigatoriamente der V, o argumento é válido; se houver alguma combinação que mantenha premissas V e conclusão F, o argumento é INVÁLIDO (falácia!).',
        pontosChave: [
          'Modus Ponens (VÁLIDO): p → q e p ⊢ q. Modus Tollens (VÁLIDO): p → q e ~q ⊢ ~p.',
          'Falácia da afirmação do consequente (INVÁLIDO!): p → q e q ⊢ p.',
          'Falácia da negação do antecedente (INVÁLIDO!): p → q e ~p ⊢ ~q.',
        ],
      },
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
          'O Princípio da Casa dos Pombos cai com enorme frequência em provas policiais: se distribuirmos (n + 1) objetos em n recipientes, pelo menos um recipiente conterá 2 ou mais objetos. Nas questões de "número mínimo de retiradas para GARANTIR k itens iguais", adote sempre a estratégia do AZAR MÁXIMO: some primeiro o pior caso possível (pegar todos os demais itens que NÃO completam k iguais) e ao final some + 1! Exemplo: urna com 5 bolas pretas, 4 azuis e 3 brancas — mínimo para garantir 2 bolas da mesma cor = 1P + 1A + 1B + 1 = 4 retiradas; mínimo para garantir 2 bolas PRETAS = 4A + 3B + 2P = 9 retiradas!',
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
      {
        titulo: '4. Juros Simples vs. Juros Compostos e Taxas Equivalentes',
        conteudo:
          'Em Juros Simples: J = C · i · t e M = C · (1 + i · t) — crescimento LINEAR (progressão aritmética); taxas proporcional e equivalente coincidem (1% a.m. = 12% a.a. simples!). Em Juros Compostos: M = C · (1 + i)ᵗ e J = M − C — crescimento EXPONENCIAL (progressão geométrica); taxa proporcional ≠ taxa equivalente! Para achar taxa anual equivalente a 2% a.m. compostos: (1,02)¹² − 1 ≈ 26,82% a.a. (SEMPRE MAIOR que 24% a.a.!). Na convenção linear/exponencial e desconto comercial ("por fora": D = N·i·t) vs. racional ("por dentro": D = A·i·t), lembre que no desconto simples o desconto comercial é sempre maior que o racional!',
        pontosChave: [
          'Em juros compostos, a taxa equivalente anual de i_m mensal é (1 + i_m)¹² − 1 (sempre > 12 × i_m!).',
          'Para t = 1 período, juros simples e juros compostos produzem EXATAMENTE o mesmo montante!',
          'Desconto comercial ("por fora") incide sobre o valor nominal (N) > desconto racional ("por dentro", sobre valor atual A).',
        ],
      },
      {
        titulo: '5. Matrizes, Determinantes e Classificação de Sistemas Lineares (SPD/SPI/SI)',
        conteudo:
          'Propriedades de determinantes que economizam tempo de prova: (1) Linha ou coluna nula → det = 0; (2) Duas linhas/colunas iguais ou proporcionais → det = 0; (3) Trocar duas linhas/colunas → troca o SINAL do determinante; (4) Multiplicar UMA linha por k → det multiplica por k; multiplicar a MATRIZ inteira (ordem n) por k → det(k·A) = kⁿ · det(A)! (5) Teorema de Binet: det(A·B) = det(A) · det(B) e det(A⁻¹) = 1 / det(A). Em sistemas lineares: SPD (sistema possível e determinado = solução única, det ≠ 0); SPI (possível e indeterminado = infinitas soluções, retas coincidentes); SI (impossível = nenhuma solução, retas paralelas distintas).',
        pontosChave: [
          'det(k · A) = kⁿ · det(A) (onde n é a ordem da matriz quadrada!).',
          'Matriz inversível (não singular) ⇔ det(A) ≠ 0!',
          'Multiplicação de matrizes NÃO é comutativa (em geral A·B ≠ B·A); só existe se nº colunas de A = nº linhas de B.',
        ],
      },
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
      {
        titulo: '4. Os Quatro Pilares + Três Princípios e Taxonomia de Malwares (CERT.br)',
        conteudo:
          'Pilares da Segurança da Informação (mnemônico C-I-D-A): Confidencialidade (acesso só por autorizados — criptografia), Integridade (dados não alterados indevidamente — hash/assinatura digital), Disponibilidade (acesso sempre que necessário — redundância/backup/anti-DDoS) e Autenticidade (certeza da identidade). Complementos: Não-repúdio/Irretratabilidade (assinatura digital impede negar autoria) e Legalidade. Na taxonomia CERT.br: Vírus (precisa de hospedeiro e execução pelo usuário); Worm (autopropagável pela rede, NÃO precisa de hospedeiro!); Trojan/Cavalo de Troia (disfarçado de programa útil, não se replica sozinho); Ransomware (sequestra/criptografa dados exigindo resgate); Spyware (keylogger, screenlogger, adware); Rootkit (esconde processos/invasão no sistema); Backdoor (porta secreta de retorno); Bot/Botnet (zumbis usados em ataques DDoS!).',
        pontosChave: [
          'Worm = se propaga sozinho pela rede (explora vulnerabilidades). Vírus = precisa de arquivo hospedeiro.',
          'Ransomware = criptografa arquivos e cobra resgate (defesa principal: backup offline 3-2-1!).',
          'Rootkit = conjunto de ferramentas para ocultar presença maliciosa (não é sinônimo de vírus comum).',
        ],
      },
      {
        titulo: '5. Engenharia Social (Phishing, Vishing, Smishing, Pharming) e Assinatura Digital',
        conteudo:
          'Distinga ataques de captura de credenciais: Phishing (isca via e-mail/mensagem falsa); Spear Phishing (direcionado a alvo específico/VIP = Whaling!); Smishing (via SMS); Vishing (via voz/ligação telefônica); Pharming (envenenamento de DNS — mesmo digitando a URL correta, redireciona para site falso!). Na criptografia assimétrica (par de chaves pública e privada): para SIGILO (confidencialidade), cifra-se com a chave PÚBLICA do destinatário (só ele abre com sua privada!). Para ASSINATURA DIGITAL (autenticidade, integridade e não-repúdio — NÃO gera sigilo por si só!), calcula-se o hash e cifra-se com a chave PRIVADA do remetente (qualquer um valida com a pública do remetente!).',
        pontosChave: [
          'Sigilo = chave PÚBLICA do destinatário. Assinatura digital = chave PRIVADA do remetente (+ hash!).',
          'Assinatura digital garante Autenticidade, Integridade e Não-repúdio — NÃO garante Confidencialidade!',
          'Regra de backup 3-2-1: 3 cópias, 2 mídias diferentes, 1 fora do local (offline/air-gapped).',
        ],
      },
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
      {
        titulo: '4. Portas TCP/UDP e Protocolos de Aplicação Mais Cobrados',
        conteudo:
          'Memorize a tabela essencial de portas padrão: HTTP = 80 | HTTPS (HTTP + TLS) = 443 | FTP = 20 (dados) / 21 (controle) | SSH = 22 (remoto seguro) | Telnet = 23 (remoto SEM criptografia!) | SMTP (envio de e-mail!) = 25 (ou 587/465 seguro) | DNS (resolve nomes ↔ IP, UDP/TCP) = 53 | DHCP (distribui IP dinâmico) = 67/68 | POP3 (recebe e-mail, baixa e em regra apaga do servidor!) = 110 (995 SSL) | IMAP (recebe e-mail sincronizando pastas no servidor!) = 143 (993 SSL). Lembre: TCP é orientado à conexão e confiável (3-way handshake); UDP não é orientado à conexão e é mais rápido (streaming, DNS simples, VoIP).',
        pontosChave: [
          'E-mail: SMTP = envia ("Sua Mensagem Tá Partindo") | POP3 = baixa/retira | IMAP = sincroniza!',
          'Telnet (23) trafega em texto claro (inseguro) × SSH (22) trafega criptografado.',
          'HTTPS (443) = HTTP sobre TLS (garante confidencialidade e integridade no trânsito, mas NÃO impede site falso!).',
        ],
      },
      {
        titulo: '5. Computação em Nuvem (IaaS / PaaS / SaaS) e Navegação Privativa',
        conteudo:
          'Nos modelos de serviço de nuvem (NIST): IaaS (Infraestrutura: cliente gerencia SO, dados e apps — ex.: EC2, Azure VMs); PaaS (Plataforma: cliente só gerencia suas aplicações/dados — ex.: Heroku, Google App Engine); SaaS (Software pronto ao usuário final — ex.: Gmail, Microsoft 365, Google Drive). Modelos de implantação: Pública, Privada, Comunitária e Híbrida. Sobre o Modo Anônimo/Privativo (Incognito/InPrivate): NÃO salva histórico, cookies, cache ou preenchimento automático no dispositivo após fechar a janela — MAS NÃO torna o usuário anônimo na internet! O provedor de internet (ISP), a rede corporativa e os sites visitados continuam vendo seu endereço IP e tráfego!',
        pontosChave: [
          'Ordem crescente de responsabilidade do provedor: IaaS < PaaS < SaaS.',
          'Modo anônimo NÃO esconde IP do provedor de internet, da polícia nem dos sites acessados!',
          'Cookies (arquivos locais de sessão/preferências) ≠ Cache (armazenamento temporário de imagens/scripts para acelerar carregamento).',
        ],
      },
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
      {
        titulo: '4. Os Três Tipos de Backup (Completo, Incremental e Diferencial)',
        conteudo:
          'Tema clássico da PF, PC-TO e PCMA: (1) Backup Completo (Full): copia TODOS os arquivos selecionados e LIMPA o atributo "arquivo" (bit archive). Restauração = rápida (1 conjunto). (2) Backup Incremental: copia APENAS os arquivos criados/alterados desde o ÚLTIMO backup (seja completo OU incremental!) e LIMPA o bit archive. Backup mais rápido e menor espaço, porém restauração mais lenta (precisa do Full + TODOS os incrementais em sequência!). (3) Backup Diferencial: copia TODOS os arquivos criados/alterados desde o ÚLTIMO backup COMPLETO e NÃO limpa o bit archive! Restauração mais simples que incremental (basta o Full + o ÚLTIMO diferencial!).',
        pontosChave: [
          'Incremental: limpa o bit de arquivamento | restaura = Full + TODOS os incrementais.',
          'Diferencial: NÃO limpa o bit | restaura = Full + apenas o ÚLTIMO diferencial!',
          'Exclusão definitiva no Windows: Shift + Delete (pula a Lixeira, mas arquivos ainda podem ser recuperados por perícia se não sobrescritos!).',
        ],
      },
      {
        titulo: '5. Fórmulas e Referências em Planilhas (Excel / LibreOffice Calc)',
        conteudo:
          'Nas planilhas: Referência Relativa (A1) desloca linha e coluna ao arrastar; Absoluta ($A$1) trava linha e coluna; Mista ($A1 trava coluna; A$1 trava linha). CUIDADO com separadores: no Excel/Calc, ponto e vírgula (;) separa argumentos/células individuais ("=SOMA(A1;A3)" soma apenas A1 e A3); dois-pontos (:) define INTERVALO contínuo ("=SOMA(A1:A3)" soma A1, A2 e A3). No Calc, a precedência de operadores é: parênteses → exponenciação (^) → multiplicação/divisão → soma/subtração → concatenação (&). Atenção à função SE aninhada e à diferença entre CONT.NÚM (só números) e CONT.VALORES (qualquer célula não vazia, inclusive textos!).',
        pontosChave: [
          '":" = intervalo ("até") | ";" = argumentos separados ("e").',
          'CONT.NÚM conta apenas números; CONT.VALORES conta células não vazias (textos + números + datas).',
          'Atalho rápido: F4 alterna entre A1 → $A$1 → A$1 → $A1 no Excel.',
        ],
      },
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
      {
        titulo: '4. Permissões Linux (rwx / Octal) e Estrutura de Diretórios (FHS)',
        conteudo:
          'No Linux, cada arquivo/diretório possui 3 conjuntos de permissões (dono / grupo / outros): r (leitura = 4), w (escrita = 2), x (execução = 1). Assim, "chmod 750 arquivo" equivale a: dono = 4+2+1 (rwx), grupo = 4+0+1 (r-x), outros = 0 (---)! No FHS (Filesystem Hierarchy Standard): "/" (raiz); "/home" (pastas pessoais dos usuários comuns); "/root" (pasta pessoal do superusuário root!); "/etc" (arquivos de configuração do sistema — ex.: /etc/passwd e /etc/shadow!); "/var" (dados variáveis, logs em /var/log); "/bin" e "/sbin" (binários essenciais); "/tmp" (temporários); "/dev" (dispositivos).',
        pontosChave: [
          'Octal: r=4, w=2, x=1. Ex.: 644 = rw-r--r-- | 755 = rwxr-xr-x | 700 = rwx------.',
          'Pasta do root = /root (NÃO /home/root!). Configurações = /etc. Logs = /var/log.',
          'Comandos essenciais: ls, cd, pwd, cp, mv (move ou renomeia), rm -rf, mkdir, chmod, chown, grep, find, ps, kill.',
        ],
      },
      {
        titulo: '5. Windows: Sistemas de Arquivos (NTFS vs. FAT32), Atalhos e Segurança',
        conteudo:
          'Diferenças cruciais entre sistemas de arquivos: FAT32 (compatibilidade universal, limite de arquivo individual de até 4 GB, SEM permissões ACL nem criptografia nativa EFS); NTFS (padrão do Windows moderno — journaling, arquivos enormes >16 TB, permissões granulares, cotas, compactação e criptografia EFS — atenção: EFS é nativa do Windows Pro/Enterprise, não no Home!); ext4 (padrão mais comum no Linux). No Windows Explorer, arrastar um arquivo para outra pasta na MESMA unidade/partição MOVE o arquivo; arrastar para unidade/partição DIFERENTE COPIA o arquivo! Atalhos campeões: Win+L (bloquear tela), Win+D (mostrar área de trabalho), Win+E (Explorador), Ctrl+Shift+Esc (Gerenciador de Tarefas direto!).',
        pontosChave: [
          'FAT32: arquivo máximo = 4 GB (sem ACL). NTFS: journaling + ACL + EFS.',
          'Arrastar arquivo no Windows: mesma partição = MOVE | partição diferente = COPIA!',
          'Ctrl+Shift+Esc abre o Gerenciador de Tarefas diretamente (Ctrl+Alt+Del abre tela de opções!).',
        ],
      },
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
        titulo: '4. LGPD (Lei 13.709/2018): Agentes, Bases Legais e Dados Sensíveis',
        conteudo:
          'A LGPD protege dados pessoais (identificados ou identificáveis) e impõe rigor maior aos Dados Pessoais Sensíveis (art. 5º, II: origem racial/étnica, convicção religiosa, opinião política, filiação sindical, dado referente à saúde ou vida sexual, dado genético ou biométrico vinculado a pessoa natural). Os agentes de tratamento são: Controlador (toma as decisões sobre o tratamento!), Operador (realiza o tratamento em nome do controlador!) e Encarregado/DPO (canal de comunicação entre controlador, titulares e ANPD). A ANPD (Autoridade Nacional de Proteção de Dados — hoje autarquia de natureza especial pela Lei 14.460/2022) fiscaliza e aplica sanções (multa simples de até 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração!). ATENÇÃO: a LGPD NÃO se aplica ao tratamento feito exclusivamente para fins de segurança pública, defesa nacional, segurança do Estado ou investigação e repressão de infrações penais (art. 4º, III) — que aguardam lei específica!',
        pontosChave: [
          'Art. 4º, III da LGPD: exceção para segurança pública e investigação criminal (regida por legislação específica).',
          'Dados anonimizados (irreversíveis) NÃO são considerados dados pessoais pela LGPD (art. 12).',
          'Multa máxima administrativa da LGPD: 2% do faturamento, teto de R$ 50 milhões por infração.',
        ],
      },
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
