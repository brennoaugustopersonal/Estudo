import { UnidadeDidatica } from '../../types';

export const AULA_CRASE_COMPLETA: UnidadeDidatica = {
  id: 'aula-crase-23-subtopicos',
  disciplinaId: 'portugues',
  topicoId: 'crase',
  titulo: 'Dominio Pleno do Sinal Indicativo de Crase (23 Subtemas Normativos)',
  subtitulo: 'Do fundamento da fusão à reescrita oracional segundo os padrões CEBRASPE e FSADU',
  fundamentos: {
    oQueE:
      'Crase não é um acento, mas sim um fenômeno fonético-morfossintático: a fusão (contração) de duas vogais idênticas em uma só. Na língua escrita padrão, a fusão entre a preposição "a" e o artigo definido feminino "a(s)" (ou com o "a" inicial dos pronomes aquele/aquela/aquilo) é assinalada graficamente pelo ACENTO GRAVE (`).',
    paraQueServe:
      'Serve para marcar sintaticamente a presença simultânea da preposição exigida pelo termo regente e do artigo feminino (ou pronome) admitido pelo termo regido, prevenindo ambiguidades de sentido e estruturando as relações de subordinação na oração.',
    porQueExiste:
      'Historicamente, no português arcaico, pronunciavam-se dois sons distintos ("a a cidade" = "à cidade"). Com a evolução diacrônica da língua, ocorreu a crase fonética, e a gramática normativa adotou o acento grave para registrar na escrita essa dupla natureza morfológica.',
    comoFunciona:
      'Funciona pela verificação cumulativa de dois vetores: (1) Vetor Regencial: o verbo ou nome anterior exige a preposição "a"? (2) Vetor Substantivo: a palavra posterior admite o artigo feminino "a" ou inicia-se com a letra "a" demonstrativa? Somente se ambos os vetores forem positivos (1 + 1 = 2) ocorre a fusão.',
    elementosChave: [
      'Termo Regente: verbo transitivo indireto (ou regência nominal) que pede a preposição "a".',
      'Termo Regido: substantivo feminino determinado que aceita o artigo definido "a(s)".',
      'Acento Grave (`): o diacrítico gráfico representativo da fusão.',
      'Pronomes Demonstrativos com Crase: fusão da preposição regencial com aquele, aquela, aquilo.',
      'Locuções Femininas: convenção gramatical que fixa o acento em locuções adverbiais, prepositivas e conjuntivas femininas.',
    ],
    limitesEExcecoes: [
      'Palavra feminina em sentido genérico/indeterminado não admite artigo (logo, sem crase): "Fiz menção a pessoas honestas" (sem crase, pois pessoas está no plural e o "a" está no singular, provando que é apenas preposição pura).',
      'Se o "a" estiver no singular diante de palavra feminina no plural ("a mulheres"), a crase é proibida.',
      'Se o "as" estiver no plural diante de palavra feminina no plural ("às mulheres"), a crase é obrigatória se houver preposição.',
    ],
    relacaoComOutrosConceitos:
      'A crase está intrinsecamente ligada à Transitividade Verbal (VTD não aceita crase; VTI com preposição "a" aceita), à Regência Nominal (substantivos e adjetivos cognatos) e à Coesão Referencial nos pronomes relativos ("a que" vs "à que").',
    glossarioTermos: [
      { termo: 'Crase', definicao: 'Fusão de vogais idênticas (fenômeno fonético e morfossintático).' },
      { termo: 'Acento Grave', definicao: 'O sinal gráfico (`) que indica a ocorrência da crase.' },
      { termo: 'Termo Regente', definicao: 'Palavra que governa a oração e exige a preposição subordinativa.' },
      { termo: 'Termo Regido', definicao: 'Palavra completiva subordinada ao termo regente.' },
      { termo: 'Topônimo', definicao: 'Nome próprio de lugar geográfico (cidade, estado, país).' },
      { termo: 'Locução Adverbial Feminina', definicao: 'Conjunto de palavras com valor de advérbio encabeçado por preposição e núcleo feminino (à noite, às pressas).' },
    ],
  },
  desenvolvimento: {
    regrasEssenciais: [
      {
        titulo: '01. Diferença entre Crase e Acento Grave & Formação pela Fusão',
        descricao: 'O acento grave é o sinal tipográfico; a crase é a fusão linguística (a + a = à, a + aquele = àquele). Confundir o sinal com o fenômeno é erro clássico em provas teóricas.',
        exemplos: [
          { correto: 'Obedeceu à legislação vigente.', incorreto: 'Obedeceu a legislação vigente.', explicacao: 'Obedecer exige preposição "a" e legislação aceita artigo feminino "a".' },
          { correto: 'Entregou o inquérito ao delegado.', incorreto: 'Entregou o inquérito à delegado.', explicacao: 'Diante de palavra masculina usa-se "ao" (preposição + artigo o), demonstrando a lógica da fusão.' },
        ],
      },
      {
        titulo: '02. Regência Verbal e Nominal Exigindo Preposição "a"',
        descricao: 'Verbos que exigem preposição "a": obedecer, desobedecer, referir-se, aspirar (desejar), visar (almejar), aludir. Nomes que exigem "a": favorável a, nocivo a, alheio a, respeito a.',
        exemplos: [
          { correto: 'O policial aspirava à vaga de Oficial.', incorreto: 'O policial aspirava a vaga de Oficial.', explicacao: 'Aspirar no sentido de almejar/pretender é VTI e exige preposição "a".' },
          { correto: 'Sua conduta foi nociva à corporação.', incorreto: 'Sua conduta foi nociva a corporação.', explicacao: 'O adjetivo "nocivo" rege a preposição "a".' },
        ],
      },
      {
        titulo: '03. Casos Proibidos Categóricos (Nunca use Crase)',
        descricao: '1) Antes de verbos; 2) Antes de substantivos masculinos; 3) Antes de pronomes pessoais e de tratamento (exceto senhora, senhorita, dona); 4) Entre palavras repetidas; 5) Diante de pronomes indefinidos (alguém, todos, nenhuma, cada); 6) "A" singular antes de plural.',
        exemplos: [
          { correto: 'Começou a interrogar os suspeitos.', incorreto: 'Começou à interrogar os suspeitos.', explicacao: '"Interrogar" é verbo; verbo não aceita artigo feminino.' },
          { correto: 'Os agentes ficaram frente a frente.', incorreto: 'Os agentes ficaram frente à frente.', explicacao: 'Palavras repetidas não admitem crase.' },
          { correto: 'Dirigiu-se a Vossa Excelência com deferência.', incorreto: 'Dirigiu-se à Vossa Excelência.', explicacao: 'Pronomes de tratamento não recebem artigo feminino.' },
          { correto: 'Fez referência a todas as viaturas.', incorreto: 'Fez referência à todas as viaturas.', explicacao: '"Todas" é pronome indefinido e não aceita artigo.' },
        ],
      },
      {
        titulo: '04. Casos Facultativos (Acento Grave Opcional)',
        descricao: 'São três casos célebres: 1) Diante de pronome possessivo feminino singular com substantivo explícito (minha, sua, tua, nossa); 2) Diante de nome próprio feminino familiar/antropônimo (Maria, Paula); 3) Após a preposição "até". Mnemônico clássico: "Até a sua Maria".',
        exemplos: [
          { correto: 'Dirigiu-se a sua sala. / Dirigiu-se à sua sala.', incorreto: 'Ambas estão certas.', explicacao: 'O artigo antes de possessivo feminino singular é facultativo.' },
          { correto: 'Encaminhou a intimação a Paula. / ...à Paula.', incorreto: 'Ambas estão certas.', explicacao: 'Nome próprio de pessoa conhecida admite ou dispensa o artigo.' },
          { correto: 'O agente acompanhou o comboio até a fronteira. / ...até à fronteira.', incorreto: 'Ambas estão certas.', explicacao: 'Após "até", o uso da preposição "a" é opcional.' },
        ],
      },
      {
        titulo: '05. Locuções Femininas Cristalizadas & Horas Exatas',
        descricao: 'Locuções adverbiais (à noite, às pressas, à queima-roupa), prepositivas (à custa de, à espera de) e conjuntivas (à proporção que, à medida que) levam acento grave obrigatório. Antes de horas exatas (às 14h, às 8h30) o acento é obrigatório, salvo com preposições como para, desde, entre.',
        exemplos: [
          { correto: 'A viatura realizou o cerco à noite.', incorreto: 'A viatura realizou o cerco a noite.', explicacao: 'Locução adverbial de tempo feminina.' },
          { correto: 'O plantão se inicia às 7h.', incorreto: 'O plantão se inicia as 7h.', explicacao: 'Indicação de hora exata.' },
          { correto: 'A audiência está marcada para as 14h.', incorreto: 'A audiência está marcada para às 14h.', explicacao: 'Já existe a preposição "para"; usar crase duplicaria a preposição (para + a + as = erro).' },
        ],
      },
      {
        titulo: '06. Pronomes Demonstrativos e Relativos (Àquele, À que, À qual)',
        descricao: 'Se o termo regente exigir preposição "a", haverá fusão com aquele, aquela, aquilo (àquele, àquela, àquilo). Com pronome relativo "a qual / as quais", a crase ocorre sempre que o verbo antecedente ou consequente reger preposição "a".',
        exemplos: [
          { correto: 'O escrivão aludiu àquele documento apreendido.', incorreto: 'O escrivão aludiu aquele documento apreendido.', explicacao: 'Aludir exige preposição "a" (a + aquele = àquele).' },
          { correto: 'A ocorrência à qual me referi foi arquivada.', incorreto: 'A ocorrência a qual me referi...', explicacao: 'Referir-se exige a preposição "a", que se funde com o artigo de "a qual".' },
        ],
      },
      {
        titulo: '07. Topônimos (Nomes de Lugares Geográficos)',
        descricao: 'Rima clássica de concurso: "Se vou a e volto da, craseio o a; Se vou a e volto de, crase para quê?". Se o topônimo vier especificado/qualificado, a crase torna-se obrigatória.',
        exemplos: [
          { correto: 'O governador foi a São Luís.', incorreto: 'O governador foi à São Luís.', explicacao: 'Volto de São Luís (sem artigo, logo sem crase).' },
          { correto: 'O comboio retornou à bela São Luís do Maranhão.', incorreto: 'O comboio retornou a bela São Luís...', explicacao: 'São Luís foi especificada ("bela São Luís"), exigindo artigo definido.' },
          { correto: 'Os delegados viajaram à Bahia.', incorreto: 'Os delegados viajaram a Bahia.', explicacao: 'Volto da Bahia (com artigo, logo crase obrigatória).' },
        ],
      },
      {
        titulo: '08. Expressão Elíptica "À Moda De" / "À Maneira De"',
        descricao: 'Mesmo antes de nomes masculinos ou marcas, se estiver subentendida a expressão "à moda de", o acento grave é obrigatório.',
        exemplos: [
          { correto: 'O suspeito trajava um casaco à Luís XV.', incorreto: 'O suspeito trajava um casaco a Luís XV.', explicacao: 'Significa "à moda de Luís XV".' },
          { correto: 'Desferiu um chute à Pelé.', incorreto: 'Desferiu um chute a Pelé.', explicacao: 'Subentende-se "à maneira de Pelé".' },
        ],
      },
      {
        titulo: '09. Paralelismo Sintático e Alterações Semânticas',
        descricao: 'Se houver coordenação de termos regidos pela mesma preposição, deve-se manter a simetria: de... a... (sem artigo nos dois) OU da... à... (com artigo nos dois). Nunca misture "de... à..." nem "da... a...".',
        exemplos: [
          { correto: 'O expediente funciona de segunda a sexta-feira.', incorreto: 'O expediente funciona de segunda à sexta-feira.', explicacao: 'De (preposição pura) exige "a" (preposição pura), sem artigo.' },
          { correto: 'O expediente funciona da segunda à sexta-feira.', incorreto: 'O expediente funciona da segunda a sexta-feira.', explicacao: 'Da (de + a) exige "à" (a + a) para respeitar o paralelismo.' },
        ],
      },
      {
        titulo: '10. Reescrita de Frases e Armadilhas de Bancas (Cebraspe / FSADU)',
        descricao: 'Atenção aos verbos transitivos diretos que parecem indiretos na linguagem cotidiana: namorar, visar (rubricar/mirar), presenciar, pagar/perdoar coisas (são VTD). Trocar esses verbos sem alterar a regência causa erro de crase.',
        exemplos: [
          { correto: 'O perito visou o laudo pericial.', incorreto: 'O perito visou ao laudo pericial.', explicacao: 'Visar no sentido de assinar/rubricar é transitivo direto (sem preposição).' },
          { correto: 'O réu pagou a fiança estipulada.', incorreto: 'O réu pagou à fiança estipulada.', explicacao: 'Pagar coisa é VTD; pagar a pessoa é VTI (pagou ao credor).' },
        ],
      },
    ],
    tabelasComparativas: [
      {
        titulo: 'Matriz Comparativa de Casos de Crase em Concursos',
        colunas: ['Situação Gramatical', 'Status do Acento', 'Justificativa Regencial', 'Exemplo Prático'],
        linhas: [
          ['Antes de Verbo no Infinitivo', 'PROIBIDA', 'Formas verbais rejeitam artigo feminino', 'Disposto a cooperar com a polícia'],
          ['Antes de Palavra Masculina', 'PROIBIDA (salvo elipse)', 'Substantivos masculinos não admitem artigo "a"', 'Venda a prazo / Pagamento a dinheiro'],
          ['Antes de Pronome Indefinido', 'PROIBIDA', 'Pronomes indefinidos não comportam determinação', 'Prestou auxílio a qualquer cidadão'],
          ['Palavras Repetidas', 'PROIBIDA', 'Ligação exclusiva por preposição pura', 'Ficaram cara a cara na acareação'],
          ['Pronome Possessivo Fem. Singular', 'FACULTATIVA', 'Artigo antes de possessivo é optativo', 'Apresentou a queixa a / à sua mãe'],
          ['Nome Próprio Feminino Familiar', 'FACULTATIVA', 'Artigo antes de antropônimo é optativo', 'Comunicou o fato a / à Fernanda'],
          ['Após a Preposição "Até"', 'FACULTATIVA', 'A preposição "a" após até é opcional', 'Correu até a / à delegacia de plantão'],
          ['Locução Adverbial Feminina', 'OBRIGATÓRIA', 'Convenção normativa de clareza sintática', 'Agiram às escondidas / Operação à noite'],
          ['Antes de Horas Exatas', 'OBRIGATÓRIA', 'Numeral horário determinado exige artigo', 'A viatura chegará às 15 horas'],
          ['Fusão com Pronome Aquele(s)', 'OBRIGATÓRIA (se houver prep.)', 'Preposição "a" + "a" inicial do demonstrativo', 'Fez menção àquele mandado de prisão'],
        ],
      },
    ],
  },
  metodoPassoAPasso: {
    nomeMetodo: 'Algoritmo de 6 Etapas para Resolução Infalível de Crase',
    passos: [
      {
        ordem: 1,
        perguntaChave: 'Qual termo exerce o papel de regente e ele exige a preposição "a"?',
        acao: 'Isole o verbo ou o nome anterior. Pergunte: quem exige "a"? Se o verbo for transitivo direto (fazer, ver, comprar, visar documento), pare: CRASE PROIBIDA.',
        dicaPratica: 'Substitua o verbo por "precisar de" para sentir a dependência da preposição.',
      },
      {
        ordem: 2,
        perguntaChave: 'O termo posterior é palavra feminina que aceita o artigo "a"?',
        acao: 'Verifique se o termo seguinte é verbo, palavra masculina, pronome indefinido ou pronome pessoal. Se for, pare: CRASE PROIBIDA.',
        dicaPratica: 'Se for masculino, geraria "ao" caso aceitasse artigo.',
      },
      {
        ordem: 3,
        perguntaChave: 'Trata-se de um caso de exceção proibitiva específica?',
        acao: 'Cheque se são palavras repetidas ("gota a gota"), "a" singular diante de plural ("a autoridades") ou pronome de tratamento sem artigo.',
        dicaPratica: '"A" singular antes de plural: crase nem a pau!',
      },
      {
        ordem: 4,
        perguntaChave: 'Trata-se de um dos três casos facultativos ("Até a sua Maria")?',
        acao: 'Verifique se há: pronome possessivo feminino singular, nome de mulher conhecido ou a preposição "até". Se sim: CRASE FACULTATIVA (qualquer opção estará correta).',
        dicaPratica: 'Cuidado se o possessivo for plural com "a" singular: aí volta a ser proibida!',
      },
      {
        ordem: 5,
        perguntaChave: 'O teste prático de substituição pelo termo masculino equivalente funciona?',
        acao: 'Troque mentalmente o substantivo feminino por um masculino correspondente (ex: cidade por município; delegacia por quartel; lei por regulamento).',
        dicaPratica: 'Se virar "AO", a crase é certa: "foi à delegacia" -> "foi ao quartel". Se virar "O" ou "A", não há crase.',
      },
      {
        ordem: 6,
        perguntaChave: 'A oração envolve reescrita e o sentido original foi preservado?',
        acao: 'Confira se a inclusão da crase não transformou uma declaração genérica em algo restrito a um grupo específico.',
        dicaPratica: 'Em bancas como o Cebraspe, "dar voz a mulheres" (genérico) difere de "dar voz às mulheres" (específico daquele grupo).',
      },
    ],
    limitesDoMetodo:
      'O teste da troca pelo masculino ("ao") não se aplica diretamente a locuções adverbiais cristalizadas ("às pressas", "às claras") nem à expressão elíptica "à moda de". Nesses casos, a regra estrutural da locução prevalece sobre o teste morfológico.',
  },
  aplicacaoBanca: {
    perfilCobranca:
      'O CEBRASPE cobra crase inserida em itens de Certo/Errado ou Múltipla Escolha avaliando a reescrita de fragmentos textuais extensos, testando a sensibilidade sintática do candidato para distinguir regência com preposição de objeto direto sem preposição. A FSADU cobra crase de forma pontual, geralmente com preenchimento de lacunas e frases curtas onde uma das opções altera o termo anterior para um masculino.',
    armadilhasFrequentes: [
      {
        armadilha: 'Crase com "a" singular antes de palavra no plural',
        comoEvitar: 'Lembre-se: "A" no singular diante de palavra plural indica apenas preposição pura ("refiro-me a leis"). Para haver crase, teria que ser "às leis" (preposição + artigo plural).',
        exemploBanca: 'CEBRASPE - Policial Civil: "O agente prestou assistência à testemunhas envolvidas." (ERRADO: deveria ser a testemunhas ou às testemunhas).',
      },
      {
        armadilha: 'Confundir verbos de sentido duplo na regência',
        comoEvitar: 'Verbos como visar (mirar/rubricar = VTD vs almejar = VTI), aspirar (sorver = VTD vs desejar = VTI), atender (admite VTD ou VTI).',
        exemploBanca: 'FSADU - Agente de Trânsito: "O condutor visava à aprovação no exame" (correto, pois visar almejar pede "a") vs "O agente visou à carteira" (errado, visar assinar é VTD).',
      },
      {
        armadilha: 'Substantivo feminino oculto após pronome possessivo',
        comoEvitar: 'Se o substantivo estiver oculto (elipse), o artigo torna-se OBRIGATÓRIO, e não mais facultativo: "Fui à minha viatura e à sua [viatura]".',
        exemploBanca: 'CEBRASPE - Escrivão: "Compareci à minha sala e à sua" (o acento na segunda é obrigatório para marcar a elipse de sala).',
      },
    ],
    estrategiasEliminacao: [
      'Identifique se há verbo imediatamente após o sinal: se houver, descarte todas as opções que mantêm o acento grave.',
      'Procure substantivo masculino: descarte qualquer crase direta antes dele, a menos que haja a expressão oculta "à moda de".',
      'Em questões de lacunas da FSADU, resolva a lacuna que possui o caso mais inequívoco (ex: antes de verbo ou pronome pessoal) e elimine até 3 alternativas de imediato.',
    ],
  },
  questoesIds: [
    'cebraspe-pcma-port-01',
    'cebraspe-pcdf-port-02',
    'fsadu-gmi-port-01',
    'fsadu-transito-port-02',
    'inedita-crase-pcma-01',
    'inedita-crase-gmi-02',
  ],
  flashcards: [
    {
      id: 'fc-1',
      pergunta: 'O que é a crase e qual a diferença em relação ao acento grave?',
      resposta: 'Crase é a fusão de vogais idênticas (fenômeno fonético-morfossintático). O acento grave (`) é o sinal gráfico que registra essa fusão na escrita.',
      detalhe: 'Nunca diga que crase é um acento!',
      regraDecisao: 'Crase = fusão. Acento grave = indicador visual.',
    },
    {
      id: 'fc-2',
      pergunta: 'Ocorre crase antes de verbos? Por quê?',
      resposta: 'NUNCA. Verbos não são palavras femininas e não admitem artigo definido diante de si.',
      detalhe: 'Ex: "Começou a investigar", "Disposto a cooperar".',
      regraDecisao: 'Antes de infinitivo: crase estritamente proibida.',
    },
    {
      id: 'fc-3',
      pergunta: 'Quais são os 3 casos facultativos clássicos de crase?',
      resposta: '1) Diante de pronome possessivo feminino singular com substantivo explícito; 2) Diante de nome próprio feminino familiar; 3) Após a preposição "até".',
      detalhe: 'Mnemônico: "Até a sua Maria".',
      regraDecisao: 'Nesses 3 casos, o uso do acento grave é opcional e gramaticalmente perfeito em qualquer escolha.',
    },
    {
      id: 'fc-4',
      pergunta: 'Como testar a crase em nomes de lugares (topônimos)?',
      resposta: 'Use o recurso: "Quem vai a e volta da, crase no a. Quem vai a e volta de, crase para quê?". Se o topônimo for especificado, a crase é obrigatória.',
      detalhe: 'Ex: "Vou a São Luís, volto de São Luís (sem crase); Vou à Bahia, volto da Bahia (com crase)".',
      regraDecisao: 'Verifique a preposição usada com o verbo voltar (de vs da).',
    },
    {
      id: 'fc-5',
      pergunta: 'A expressão "àquele(s)" e "àquilo" existe na língua portuguesa?',
      resposta: 'SIM! Ocorre sempre que o termo regente exigir a preposição "a", que se funde com a vogal "a" inicial do pronome demonstrativo.',
      detalhe: 'Ex: "O policial foi favorável àquele parecer", "Não deu crédito àquilo".',
      regraDecisao: 'Regente pede preposição "a" + pronome inicia com "a" = Àquele / Àquela / Àquilo.',
    },
  ],
  recuperacaoAtivaPerguntas: [
    {
      pergunta: 'Por que a frase "O agente compareceu a reunião das 8h" apresenta erro gramatical gravíssimo?',
      respostaEsperada: 'Porque o verbo comparecer exige a preposição "a" e "reunião" é substantivo feminino determinado pelo contexto que exige o artigo "a". A fusão gera obrigatoriamente a forma craseada: "compareceu à reunião".',
      criterioDominio: 'Identificar a regência do verbo comparecer e a presença do artigo feminino determinado.',
    },
    {
      pergunta: 'Em "O delegado aludiu a testemunhas do caso", o acento grave pode ser inserido sem alterar outras palavras?',
      respostaEsperada: 'NÃO. Se mantiver "testemunhas" no plural e o "a" no singular, trata-se de preposição pura e a crase é proibida. Para inserir a crase, deve-se flexionar obrigatoriamente para "às testemunhas".',
      criterioDominio: 'Dominar a regra do "A singular diante de palavra no plural".',
    },
  ],
};
