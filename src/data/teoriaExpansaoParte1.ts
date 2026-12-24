import type { TopicoTeoriaItem } from './teoriaCompleta';

export const TEORIA_EXPANSAO_PARTE_1: Record<string, TopicoTeoriaItem[]> = {
  'lingua-portuguesa-completa': [
    {
      id: 'interpretacao-reescrita-coesao',
      titulo: 'Interpretação de Texto, Coesão, Coerência e Reescrita',
      subtitulo: 'Inferência, Pressupostos, Referenciação Anafórica e Substituição de Conectivos (CEBRASPE/FGV)',
      artigosOuFundamentos: [
        'Compreensão (o que está explícito no texto) vs Interpretação (inferência legítima sustentada por pistas textuais)',
        'Coesão Referencial: uso de pronomes demonstrativos (este = próximo/catáfora; esse = já citado/anáfora), relativos e elipses',
        'Coesão Sequencial: conectivos de causa (visto que, porquanto), concessão (embora, conquanto, malgrado), consequência (tanto que) e adversidade (todavia, contudo, entretanto)',
        'Reescrita CEBRASPE/FGV: mantém correção gramatical E sentido original? Basta violar UM dos dois critérios para o item ficar errado',
      ],
      resumoDoutrinario:
        'Em provas de Português da CEBRASPE e da FGV, mais da metade dos itens envolve compreensão textual e reescrita de períodos. A troca de uma conjunção adversativa ("mas", "porém") por uma concessiva ("embora", "ainda que") altera o modo verbal (indicativo para subjuntivo) e desloca o foco argumentativo, mas pode preservar o sentido lógico geral quando feita na oração adequada. Já a troca de "mas" por "portanto" destrói o sentido (oposição vs conclusão).',
      tabelaComparativa: {
        titulo: 'Principais Conectivos e Substituições Seguras em Prova',
        colunas: ['Valor Semântico', 'Conectivos Equivalentes', 'Cuidado de Prova'],
        linhas: [
          ['Adversidade', 'mas, porém, todavia, contudo, entretanto, no entanto', 'Não confundir com concessão sem ajustar o verbo'],
          ['Concessão', 'embora, conquanto, ainda que, posto que, malgrado', 'Exige verbo no subjuntivo; "posto que" é concessivo, não causal'],
          ['Causa', 'porque, visto que, uma vez que, porquanto, já que', 'Causa antecede logicamente a consequência'],
          ['Conclusão', 'logo, portanto, por conseguinte, destarte, assim', '"Pois" posposto ao verbo tem valor conclusivo'],
          ['Finalidade', 'a fim de que, para que, com o intuito de', 'Não confundir "a fim de" (finalidade) com "afim" (semelhante)'],
        ],
      },
      armadilhaBanca:
        'Extrapolação (ir além do que o texto autoriza) e redução (restringir o que o texto afirmou de modo amplo). Na CEBRASPE, "posto que" costuma ser testado como se fosse causal — na norma culta tradicional, é concessivo ("embora").',
      questoesRelacionadasIds: ['exp-pcma-port-01', 'exp-pcma-port-02'],
    },
    {
      id: 'regencia-pronomes-relativos',
      titulo: 'Regência Verbal/Nominal e Emprego dos Pronomes Relativos',
      subtitulo: 'Verbos Clássicos de Prova (Assistir, Visar, Implicar, Preferir, Obedecer) e Preposição Antes de QUE/ONDE/CUJO',
      artigosOuFundamentos: [
        'Assistir: VTI (ver/presenciar -> exige "a": assistir ao filme) | VTD ou VTI (prestar assistência: assistir o/ao paciente)',
        'Visar: VTI (objetivar/ter em vista -> exige "a": visa ao cargo) | VTD (mirar ou dar visto: visou o passaporte)',
        'Implicar (acarretar): VTD — NÃO leva preposição "em" (correto: "A medida implica redução de custos")',
        'Preferir: VTD + VTI com "a" (NUNCA usar "do que" nem intensificadores como "muito mais")',
        'Pronomes relativos: ONDE só retoma lugar físico; CUJO indica posse (sempre entre dois substantivos, sem artigo depois)',
      ],
      resumoDoutrinario:
        'A regência comanda diretamente a crase e o uso correto da preposição antes dos pronomes relativos ("o cargo A QUE aspiro", "a lei DE QUE trata o edital"). O pronome "cujo" concorda em gênero e número com o termo POSPOSTO (o possuído) e jamais admite artigo após si ("cujo o" é erro grave). Já "onde" exige antecedente espacial; para situações abstratas ou tempo, deve-se empregar "em que" ou "no qual".',
      tabelaComparativa: {
        titulo: 'Verbos campeões de regência',
        colunas: ['Verbo', 'Sentido', 'Regência Correta'],
        linhas: [
          ['Aspirar', 'Desejar / Almejar', 'VTI com "a" (aspira ao cargo) — não admite "lhe"'],
          ['Obedecer / Desobedecer', 'Acatar norma ou ordem', 'VTI com "a" (obedeceu às leis) — admite voz passiva excepcional'],
          ['Chegar / Ir', 'Deslocamento', 'Exigem preposição "a" (chegou à delegacia), nunca "em"'],
          ['Esquecer / Lembrar', 'Sem pronome vs pronominal', 'Esqueceu o código (VTD) | Esqueceu-se DO código (VTI)'],
        ],
      },
      armadilhaBanca:
        'Usar "onde" retomando "situação", "momento" ou "lei", ou empregar "implica em" (coloquialismo rejeitado pela norma culta).',
      questoesRelacionadasIds: ['exp-gmi-port-01'],
    },
    {
      id: 'pontuacao-virgula-sintaxe',
      titulo: 'Pontuação Sintática: Vírgula, Ponto e Vírgula e Dois-Pontos',
      subtitulo: 'Proibição Absoluta entre Sujeito-Verbo-Objeto e Orações Adjetivas Explicativas vs Restritivas',
      artigosOuFundamentos: [
        'Regra de ouro: NUNCA separar por vírgula única Sujeito do Verbo, Verbo do Complemento (OD/OI) ou Nome do Adjunto Adnominal',
        'Adjunto adverbial deslocado: obrigatório com vírgula se longo (3+ palavras); facultativo se curto (ex.: "Hoje, estudaremos")',
        'Oração subordinada adjetiva EXPLICATIVA (com vírgulas = todos os elementos do grupo) vs RESTRITIVA (sem vírgulas = apenas parte do grupo)',
        'Aposto explicativo e vocativo são obrigatoriamente isolados por vírgulas; aposto especificativo não leva vírgula',
      ],
      resumoDoutrinario:
        'A pontuação na língua portuguesa obedece à sintaxe, e não à respiração. Um dos testes favoritos do CEBRASPE consiste em inserir ou retirar vírgulas em torno de uma oração adjetiva iniciada por "que": a frase permanece gramaticalmente correta, mas o SENTIDO muda radicalmente (de parcela restrita para totalidade explicativa).',
      armadilhaBanca:
        'Achar que um sujeito muito longo exige vírgula antes do verbo. Ainda que o sujeito tenha duas linhas inteiras, é proibido colocar uma vírgula única separando-o do verbo.',
      questoesRelacionadasIds: ['exp-pcma-port-02'],
    },
    {
      id: 'ortografia-acentuacao-colocacao-pronominal',
      titulo: 'Acentuação (Novo Acordo), Ortografia e Colocação Pronominal',
      subtitulo: 'Hiatos, Ditongos Abertos, Crases Pronominais e Fatores de Próclise Obrigatória',
      artigosOuFundamentos: [
        'Novo Acordo Ortográfico: caíram os acentos de ditongos abertos ÉI/ÓI em paroxítonas (ideia, heroico, assembleia), mas permanecem nas oxítonas (herói, papéis) e monossílabos (dói)',
        'Hiatos com I e U tônicos: acentuam-se sozinhos ou com S (saída, baú), EXCETO antes de NH (rainha) ou após ditongo em paroxítona (feiura, baiuca)',
        'Próclise obrigatória (pronome ANTES do verbo): palavras negativas (não, nunca), advérbios sem vírgula, pronomes relativos/indefinidos/interrogativos e conjunções subordinativas',
        'Proibição absoluta: não se inicia frase com pronome oblíquo átono ("Me dê" está errado; correto: "Dê-me") nem se usa ênclise em verbo no futuro do presente/pretérito',
      ],
      resumoDoutrinario:
        'Acentuação gráfica (especialmente a distinção entre paroxítonas terminadas em ditongo crescente, proparoxítonas e acentos diferenciais como "pôde/pode" e "têm/tem") e colocação pronominal são cobradas de forma direta. Lembre-se de que nos verbos "ter" e "vir" (e derivados como "manter", "deter", "intervir"), o acento circunflexo marca o plural na 3ª pessoa ("ele detém" vs "eles detêm").',
      armadilhaBanca:
        'Colocar vírgula após um advérbio anula a atração proclítica: "Hoje se realiza" (sem vírgula -> próclise), mas "Hoje, realiza-se" (com vírgula -> ênclise obrigatória).',
      questoesRelacionadasIds: ['exp-gmi-port-02'],
    },
  ],

  'direito-constitucional-seguranca': [
    {
      id: 'nacionalidade-direitos-politicos',
      titulo: 'Nacionalidade (Art. 12) e Direitos Políticos (Arts. 14 a 16 CF/88)',
      subtitulo: 'Brasileiros Natos x Naturalizados, Cargos Privativos (MP3.COM), Extradição e Inelegibilidades',
      artigosOuFundamentos: [
        'Art. 12, I: Natos por jus soli (nascidos no Brasil, salvo pais estrangeiros a serviço do seu país) ou jus sanguinis (filho de brasileiro no exterior a serviço do Brasil, ou registrado em repartição, ou residente no Brasil com opção após maioridade)',
        'Art. 12, § 3º: Cargos privativos de brasileiro NATO — Presidente/Vice, Presidente da Câmara, Presidente do Senado, Ministro do STF, Carreira Diplomática, Oficial das Forças Armadas e Ministro de Estado da Defesa (MP3.COM)',
        'Art. 5º, LI: Brasileiro NATO nunca é extraditado; NATURALIZADO pode ser extraditado por crime comum ANTES da naturalização ou tráfico ilícito de drogas a qualquer tempo',
        'Art. 14, § 3º: Idades mínimas — 35 (Presidente/Vice/Senador), 30 (Governador/Vice), 21 (Deputado, Prefeito, Vice, Juiz de Paz), 18 (Vereador)',
      ],
      resumoDoutrinario:
        'A Constituição veda que lei ordinária crie distinções entre brasileiros natos e naturalizados fora dos casos previstos no próprio texto constitucional. Nos direitos políticos, lembre que o alistamento e o voto são obrigatórios para maiores de 18 anos e facultativos para analfabetos, maiores de 70 anos e maiores de 16 e menores de 18 anos. A EC 131/2023 acabou com a perda automática da nacionalidade brasileira por aquisição voluntária de outra nacionalidade (agora exige pedido expresso de renúncia, salvo apátrida).',
      mnemonicos: [
        {
          sigla: 'MP3.COM',
          significado: 'Ministro STF, Presidente/Vice, Pres. Câmara, Pres. Senado, Carreira diplomática, Oficial FFAA, Ministro da Defesa',
          aplicacao: 'Lista taxativa dos cargos privativos de brasileiro nato no Art. 12, § 3º da CF/88.',
        },
      ],
      armadilhaBanca:
        'Dizer que Ministro do STJ ou Governador de Estado é cargo privativo de brasileiro nato (ERRADO — apenas Ministro do STF e os demais do MP3.COM). Também cobrar a regra revogada da perda automática por dupla cidadania (alterada pela EC 131/2023).',
      questoesRelacionadasIds: ['exp-pcma-const-01'],
    },
    {
      id: 'administracao-publica-cf-37-41',
      titulo: 'Administração Pública na CF/88 (Arts. 37 a 41)',
      subtitulo: 'Concurso Público, Acumulação Remunerada, Teto, Estabilidade e Direito de Greve Policial',
      artigosOuFundamentos: [
        'Art. 37, III: Prazo de validade do concurso público é de ATÉ 2 anos, prorrogável UMA vez por igual período',
        'Art. 37, XVI: Regra é vedar acumulação remunerada, salvo havendo compatibilidade de horários: 2 cargos de professor; 1 de professor + 1 de qualquer natureza (EC 138/2025; antes, só técnico ou científico); ou 2 privativos de profissionais de saúde',
        'STF (ARE 654.432 / Tema 541): É INCONSTITUCIONAL o exercício do direito de greve por policiais civis e todos os servidores que atuem diretamente na área de segurança pública',
        'Art. 41: Estabilidade após 3 anos de efetivo exercício + avaliação especial de desempenho; perda do cargo por sentença judicial transitada em julgado, PAD com ampla defesa ou avaliação periódica',
      ],
      resumoDoutrinario:
        'O capítulo constitucional da Administração Pública conecta diretamente Constitucional e Administrativo. Para carreiras policiais, dois pontos despencam: (1) a proibição constitucional de greve dos policiais civis fixada pelo STF por analogia aos militares; e (2) o prazo de validade dos concursos (até 2 anos + 1 prorrogação por igual período — se o edital fixou 1 ano, prorroga por mais 1 ano, e não por 2).',
      armadilhaBanca:
        'Afirmar que concurso de validade de 1 ano pode ser prorrogado por 2 anos. ERRADO: "por igual período" significa que 1 ano só prorroga por mais 1 ano.',
      questoesRelacionadasIds: ['exp-pcma-const-02', 'exp-gmi-const-01'],
    },
    {
      id: 'controle-constitucionalidade-funcoes-essenciais',
      titulo: 'Poder Judiciário, Ministério Público e Controle de Constitucionalidade',
      subtitulo: 'Cláusula de Reserva de Plenário (SV 10), Controle Difuso vs Concentrado e Garantias do MP',
      artigosOuFundamentos: [
        'Art. 97 CF e Súmula Vinculante 10: Somente pelo voto da maioria absoluta de seus membros ou órgão especial podem os tribunais declarar inconstitucionalidade de lei',
        'Controle Difuso (caso concreto, qualquer juiz/tribunal, efeito em regra inter partes) vs Concentrado (ADI, ADC, ADPF, ADO no STF, efeito erga omnes e vinculante)',
        'Art. 127 e 129 CF: Ministério Público é instituição permanente; princípios institucionais — Unidade, Indivisibilidade e Independência Funcional; titular privativo da ação penal pública',
        'Art. 103-A CF: Súmula Vinculante aprovada por 2/3 dos Ministros do STF (8 de 11) vincula demais órgãos do Judiciário e a Administração Pública direta/indireta (NÃO vincula o Poder Legislativo nem o próprio STF)',
      ],
      resumoDoutrinario:
        'Na segurança pública, o controle de constitucionalidade e as atribuições do Ministério Público aparecem ligados ao controle externo da atividade policial (Art. 129, VII CF) e à vinculação das Súmulas Vinculantes (como SV 11 sobre algemas e SV 14 sobre acesso aos autos do inquérito). A Súmula Vinculante obriga a Polícia Civil e a Guarda Municipal (Administração Pública), cabendo Reclamação ao STF em caso de descumprimento.',
      armadilhaBanca:
        'Dizer que a Súmula Vinculante vincula o Poder Legislativo na função de legislar (ERRADO — o Congresso pode editar nova lei em sentido contrário para evitar a "fossilização" constitucional).',
      questoesRelacionadasIds: ['exp-pcma-const-03'],
    },
  ],

  'direito-administrativo-completo': [
    {
      id: 'organizacao-administrativa-indireta',
      titulo: 'Organização Administrativa: Direta, Indireta, Desconcentração e Descentralização',
      subtitulo: 'Autarquias, Fundações Públicas, Empresas Públicas e Sociedades de Economia Mista',
      artigosOuFundamentos: [
        'Desconcentração = distribuição INTERNA de competências na mesma pessoa jurídica (cria ÓRGÃOS, com hierarquia) — mnemônico: DesCOncentração = Cria Órgãos',
        'Descentralização = transferência para OUTRA pessoa jurídica (Administração Indireta ou delegatários; NÃO há hierarquia, apenas controle finalístico/tutela) — mnemônico: DesCEntralização = Cria Entidades',
        'Art. 37, XIX CF: Somente por lei específica poderá ser CRIADA autarquia e AUTORIZADA a instituição de empresa pública, sociedade de economia mista e fundação',
        'Empresa Pública (capital 100% público, qualquer forma societária, Justiça Federal se federal) vs Sociedade de Economia Mista (capital misto com maioria votante estatal, obrigatoriamente S.A., Justiça Estadual)',
      ],
      resumoDoutrinario:
        'As quatro entidades da Administração Indireta possuem personalidade jurídica própria, patrimônio e autonomia administrativa. Autarquias são pessoas jurídicas de direito público criadas diretamente por lei (ex.: INSS, DETRANs estaduais autárquicos), gozando de imunidade tributária recíproca e bens impenhoráveis. Já a Polícia Civil e a Guarda Municipal (quando estruturada como secretaria/órgão) integram em regra a Administração Direta (órgãos sem personalidade jurídica própria).',
      tabelaComparativa: {
        titulo: 'Quadro Comparativo da Administração Indireta',
        colunas: ['Entidade', 'Personalidade', 'Instituição (Art. 37, XIX)', 'Foro (Entidade Federal)'],
        linhas: [
          ['Autarquia', 'Direito Público', 'Criada por lei específica', 'Justiça Federal'],
          ['Fundação Pública', 'Dir. Público ou Privado', 'Lei específica (cria/autoriza)', 'Justiça Federal (se federal)'],
          ['Empresa Pública', 'Direito Privado', 'Autorizada por lei + registro', 'Justiça Federal (Art. 109, I)'],
          ['Soc. Economia Mista', 'Direito Privado (S.A.)', 'Autorizada por lei + registro', 'Justiça Estadual (Súm. 556 STF)'],
        ],
      },
      armadilhaBanca:
        'Afirmar que existe hierarquia/subordinação entre o Ministério/Prefeitura e suas autarquias. ERRADO: existe apenas vinculação (controle finalístico ou supervisão ministerial).',
      questoesRelacionadasIds: ['exp-pcma-adm-01'],
    },
    {
      id: 'responsabilidade-civil-estado',
      titulo: 'Responsabilidade Civil do Estado (Art. 37, § 6º CF/88)',
      subtitulo: 'Teoria do Risco Administrativo, Conduta Omissiva, Regresso e Excludentes de Nexo Causal',
      artigosOuFundamentos: [
        'Art. 37, § 6º CF: Pessoas jurídicas de direito público e de direito privado prestadoras de serviços públicos respondem OBJETIVAMENTE pelos danos causados por seus agentes nessa qualidade',
        'Ação regressiva contra o agente público: responsabilidade SUBJETIVA — exige comprovação de DOLO ou CULPA do servidor',
        'Tese da Dupla Garantia (STF RE 1.027.633 / Tema 940): A vítima deve acionar o ESTADO, e NÃO diretamente o agente público (salvo ação regressiva posterior do Estado)',
        'Excludentes de responsabilidade (rompem o nexo): culpa exclusiva da vítima, fato exclusivo de terceiro e caso fortuito/força maior (culpa concorrente apenas ATENUA a indenização)',
        'Morte de detento em presídio ou delegacia (STF Tema 592): responsabilidade OBJETIVA do Estado por dever específico de custódia',
      ],
      resumoDoutrinario:
        'O Brasil adota a Teoria do Risco Administrativo (e não do Risco Integral, que só se aplica excepcionalmente a dano nuclear, atentado terrorista em aeronave e dano ambiental). Em omissões genéricas, predomina a teoria da culpa do serviço (faute du service — responsabilidade subjetiva); porém, quando o Estado tem dever específico de guarda (como preso sob custódia policial), a responsabilidade é objetiva.',
      armadilhaBanca:
        'Dizer que a vítima pode processar diretamente o investigador de polícia ou agente de trânsito na ação indenizatória civil (ERRADO — o STF firmou no Tema 940 que a legitimidade passiva é exclusiva do Estado).',
      questoesRelacionadasIds: ['exp-pcma-adm-02'],
    },
    {
      id: 'agentes-publicos-processo-administrativo',
      titulo: 'Agentes Públicos, Processo Administrativo (Lei 9.784/99) e Licitações (Lei 14.133/21)',
      subtitulo: 'Princípios do Processo Administrativo, Impedimento/Suspeição e Modalidades Licitatórias',
      artigosOuFundamentos: [
        'Lei 9.784/99 (Art. 54): Prazo decadencial de 5 anos para a Administração anular atos favoráveis ao administrado de boa-fé (salvo comprovada má-fé)',
        'Lei 9.784/99 (Art. 13): É VEDADA a delegação de (CE-NO-RA): Competência exclusiva, edição de atos NOrmativos e decisão de Recursos Administrativos',
        'Súmula Vinculante 5: A falta de defesa técnica por advogado no processo administrativo disciplinar (PAD) NÃO ofende a Constituição',
        'Nova Lei de Licitações (Lei 14.133/21): 5 modalidades — Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (extintas Tomada de Preços e Convite)',
      ],
      resumoDoutrinario:
        'A Lei 9.784/99 aplica-se subsidiariamente a processos administrativos estaduais e municipais sem norma própria. Na seara disciplinar, a Súmula Vinculante 5 (dispensa de advogado obrigatório no PAD) e a Súmula 591 do STJ (admissibilidade de prova emprestada do processo penal para o PAD, desde que respeitado o contraditório) são recorrentes em provas policiais.',
      mnemonicos: [
        {
          sigla: 'CE-NO-RA (Indelegáveis)',
          significado: 'Competência Exclusiva, atos NOrmativos, decisão de Recursos Administrativos',
          aplicacao: 'Art. 13 da Lei 9.784/99 — matérias que NUNCA podem ser delegadas.',
        },
      ],
      armadilhaBanca:
        'Incluir "Tomada de Preços" ou "Convite" como modalidades vigentes da Lei 14.133/2021, ou afirmar que o PAD é nulo sem advogado constituído (contraria a SV 5).',
      questoesRelacionadasIds: ['exp-pcma-adm-03'],
    },
  ],

  'direito-penal-completo': [
    {
      id: 'crimes-contra-vida-feminicidio-2024',
      titulo: 'Crimes contra a Vida: Homicídio e Feminicídio Autônomo (Lei 14.994/2024)',
      subtitulo: 'Art. 121 (Privilegiado x Qualificado) e o Novo Art. 121-A do Código Penal (Pena 20 a 40 Anos)',
      artigosOuFundamentos: [
        'Lei nº 14.994/2024 (Pacote Antifeminicídio): Feminicídio DEIXOU de ser qualificadora do art. 121 e tornou-se CRIME AUTÔNOMO no Art. 121-A do CP',
        'Pena do Feminicídio (Art. 121-A): reclusão de 20 a 40 anos (maior pena-base de tipo simples no Código Penal); progressão de regime exige 75% da pena para o réu primário (Lei 15.358/2026; eram 55%), vedados o livramento condicional e a visita íntima',
        'Homicídio Privilegiado-Qualificado (híbrido): possível quando o privilégio (subjetivo) convive com qualificadora OBJETIVA (meio/modo de execução), e NÃO é crime hediondo',
        'Homicídio Culposo (Art. 121, § 3º): admite perdão judicial (§ 5º) quando as consequências da infração atingirem o próprio agente de forma tão grave que a sanção se torne desnecessária',
      ],
      resumoDoutrinario:
        'A mudança legislativa mais quente para provas policiais recentes é a Lei nº 14.994/2024. O feminicídio passou a constar do Art. 121-A do CP ("Matar mulher por razões da condição do sexo feminino" — envolvendo violência doméstica/familiar ou menosprezo/discriminação à condição de mulher), com pena de 20 a 40 anos e causas de aumento de 1/3 até 1/2 (gestação ou 3 meses pós-parto, vítima menor de 14 ou maior de 60, presença física ou virtual de descendente/ascendente, descumprimento de medida protetiva, ou emprego de veneno/fogo/emboscada/traição).',
      tabelaComparativa: {
        titulo: 'Feminicídio: Antes vs Depois da Lei nº 14.994/2024',
        colunas: ['Aspecto', 'Regra Anterior (Revogada)', 'Regra Vigente (Lei 14.994/2024)'],
        linhas: [
          ['Tipificação', 'Qualificadora (Art. 121, § 2º, VI)', 'Crime autônomo (Art. 121-A CP)'],
          ['Pena', 'Reclusão de 12 a 30 anos', 'Reclusão de 20 a 40 anos'],
          ['Progressão (primário)', '50% da pena (hediondo com morte)', '55% da pena; 75% desde a Lei 15.358/2026 (vedado livramento condicional)'],
          ['Descumprimento de MPU', 'Detenção de 3 meses a 2 anos', 'Reclusão de 2 a 5 anos e multa'],
        ],
      },
      armadilhaBanca:
        'Cobrar o feminicídio ainda como qualificadora do Art. 121 com pena de 12 a 30 anos ou afirmar que o condenado por feminicídio tem direito a livramento condicional.',
      questoesRelacionadasIds: ['exp-pcma-penal-01'],
    },
    {
      id: 'crimes-contra-patrimonio',
      titulo: 'Crimes contra o Patrimônio: Furto, Roubo, Extorsão e Estelionato',
      subtitulo: 'Teoria da Amotio (Súmula 582 STJ), Roubo Impróprio, Extorsão (Súmula 96) e Fraude Eletrônica',
      artigosOuFundamentos: [
        'Súmula 582 STJ: Consuma-se o crime de roubo (e furto) com a inversão da posse do bem, ainda que por breve tempo e seguida de perseguição imediata (dispensa posse mansa e pacífica)',
        'Roubo Próprio (Art. 157, caput: violência/ameaça ANTES ou DURANTE a subtração) vs Roubo Impróprio (§ 1º: violência/grave ameaça APÓS a subtração para assegurar a posse ou impunidade — não admite redução à impossibilidade de resistência)',
        'Súmula 567 STJ: Sistema de vigilância eletrônica ou segurança de loja NÃO torna o furto crime impossível',
        'Estelionato (Art. 171): ação penal PÚBLICA INCONDICIONADA desde a Lei 15.397/2026, que revogou o § 5º do Pacote Anticrime (para fatos anteriores ainda vale a representação como regra)',
        'Penas de 2026 (Lei 15.397): furto simples 1 a 6 anos; furto de celular, de veículo levado a outro Estado, de arma ou por fraude eletrônica 4 a 10; roubo 6 a 10; latrocínio 24 a 30; receptação 2 a 6',
      ],
      resumoDoutrinario:
        'Os crimes patrimoniais dominam casos práticos de Oficial Investigador. Atenção às qualificadoras recentes: furto mediante fraude cometida por meio de dispositivo eletrônico/informático (Art. 155, § 4º-B — reclusão de 4 a 10 anos desde a Lei 15.397/2026) vs estelionato por fraude eletrônica (Art. 171, § 2º-A — reclusão de 4 a 8 anos). No roubo, o emprego de arma de fogo de uso permitido aumenta a pena em 2/3, e de uso restrito/proibido aplica a pena em DOBRO (§ 2º-B).',
      armadilhaBanca:
        'Afirmar que o furto em supermercado com câmeras é crime impossível (Súmula 567 STJ nega) ou que o roubo só se consuma se o ladrão fugir da perseguição policial (Súmula 582 STJ nega).',
      questoesRelacionadasIds: ['exp-pcma-penal-02', 'fgv-pcma-penal-01'],
    },
    {
      id: 'excludentes-ilicitude-concurso-pessoas',
      titulo: 'Excludentes de Ilicitude, Culpabilidade e Concurso de Pessoas',
      subtitulo: 'Legítima Defesa (Inclusive Policial — Pacote Anticrime), Estrito Cumprimento e Teoria Monista',
      artigosOuFundamentos: [
        'Art. 23 CP (Excludentes de Ilicitude): Estado de Necessidade, Legítima Defesa, Estrito Cumprimento de Dever Legal e Exercício Regular de Direito',
        'Art. 25, parágrafo único (Pacote Anticrime): Também age em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes',
        'Art. 29 CP (Concurso de Pessoas): Adota a Teoria Monista/Unitária (todos respondem pelo mesmo crime na medida de sua culpabilidade), com exceções pluralistas (ex.: corrupção ativa x passiva)',
        'Art. 30 CP: Circunstâncias de caráter pessoal NÃO se comunicam, salvo quando elementares do crime (ex.: particular que ajuda servidor no peculato responde por peculato)',
      ],
      resumoDoutrinario:
        'Para policiais e guardas municipais, a diferença entre Legítima Defesa (repelir agressão injusta atual ou iminente com meios necessários e moderados) e Estrito Cumprimento de Dever Legal (executar mandado de prisão ou busca nos limites da lei) é fundamental. Em qualquer excludente, o agente responde pelo EXCESSO doloso ou culposo (Art. 23, parágrafo único).',
      armadilhaBanca:
        'Dizer que o particular jamais pode responder pelo crime de peculato (Art. 312). ERRADO: a condição de funcionário público é ELEMENTAR do tipo e se comunica ao coautor/partícipe que dela tiver ciência (Art. 30 CP).',
      questoesRelacionadasIds: ['exp-pcma-penal-03', 'exp-gmi-penal-01'],
    },
  ],

  'direito-processual-penal-completo': [
    {
      id: 'provas-busca-domiciliar-interceptacao',
      titulo: 'Provas no Processo Penal, Busca Domiciliar e Interceptação Telefônica',
      subtitulo: 'Provas Ilícitas (Art. 157 CPP), STF Tema 280 (Fundadas Razões) e Lei 9.296/96',
      artigosOuFundamentos: [
        'Art. 157 CPP: São inadmissíveis provas ilícitas e as derivadas delas (teoria dos frutos da árvore envenenada), SALVO fonte independente ou descoberta inevitável',
        'STF Tema 280 (RE 603.616): Entrada forçada em domicílio sem mandado judicial (mesmo em crime permanente como tráfico) só é lícita se amparada em FUNDADAS RAZÕES devidamente justificadas a posteriori — mera denúncia anônima ou "nervosismo" na rua NÃO bastam (STJ)',
        'Busca Pessoal (Art. 244 CPP): dispensa mandado em caso de prisão ou quando houver FUNDADA SUSPEITA objetiva de posse de arma proibida ou objetos ligados a crime (STJ veda "tirocínio" puramente subjetivo)',
        'Interceptação Telefônica (Lei 9.296/96): somente por ORDEM JUDICIAL, em crimes punidos com RECLUSÃO (não detenção), se não houver outro meio de prova; prazo de 15 dias renovável por igual período',
      ],
      resumoDoutrinario:
        'A legalidade da prova obtida na abordagem policial e no ingresso domiciliar é o tema mais cobrado em jurisprudência processual penal. Se o policial invade residência sem mandado baseando-se apenas em denúncia anônima não confirmada por diligências prévias, toda a droga/arma apreendida será declarada ilícita e o processo anulado. O art. 157, § 5º, do CPP impedia de sentenciar o juiz que conhecesse a prova inadmissível, mas o STF declarou essa regra inconstitucional (ADI 6.298): ele pode julgar, desde que não use a prova ilícita.',
      armadilhaBanca:
        'Afirmar que a autoridade policial (Delegado) pode autorizar interceptação telefônica em caso de urgência ou que a interceptação cabe para crimes punidos com detenção. ERRADO: exige reserva de jurisdição e crime punido com RECLUSÃO.',
      questoesRelacionadasIds: ['exp-pcma-cpp-01', 'exp-gmi-cpp-01'],
    },
    {
      id: 'acao-penal-competencia-anpp',
      titulo: 'Ação Penal, ANPP (Art. 28-A CPP) e Audiência de Custódia',
      subtitulo: 'Espécies de Ação Penal, Requisitos do Acordo de Não Persecução Penal e Prazo de 24h',
      artigosOuFundamentos: [
        'Ação Penal Pública Incondicionada (regra, titularidade do MP) vs Condicionada à Representação (prazo decadencial de 6 meses do conhecimento da autoria) vs Privada (Queixa-Crime, 6 meses). Na violência doméstica contra a mulher, o prazo é de 12 MESES (art. 38, § 2º, CPP — Lei 15.438/2026)',
        'ANPP (Art. 28-A CPP — Pacote Anticrime): crime SEM violência ou grave ameaça, pena mínima INFERIOR a 4 anos, confissão formal e circunstanciada, não cabimento de arquivamento; VEDADO em violência doméstica contra a mulher',
        'Audiência de Custódia (Art. 310 CPP): preso em flagrante deve ser apresentado ao juiz em ATÉ 24 HORAS, por videoconferência como regra (Lei 15.358/2026); juiz pode relaxar prisão ilegal, converter em preventiva ou conceder liberdade provisória',
        'Súmula Vinculante 14: É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova JÁ DOCUMENTADOS em inquérito policial (não abrange diligências em andamento)',
      ],
      resumoDoutrinario:
        'O Pacote Anticrime (Lei 13.964/2019) consolidou o sistema acusatório (Art. 3º-A CPP), proibindo o juiz de decretar prisão preventiva de ofício (exige requerimento do MP, querelante, assistente ou representação da autoridade policial) e inseriu o Acordo de Não Persecução Penal (ANPP) como importante instrumento de justiça negociada — sempre vedado para reincidentes ou crimes praticados no âmbito de violência doméstica/familiar contra a mulher.',
      armadilhaBanca:
        'Dizer que o juiz pode decretar prisão preventiva DE OFÍCIO durante o inquérito ou converter o flagrante em preventiva sem requerimento (STF e STJ proíbem a conversão de ofício após a Lei 13.964/2019).',
      questoesRelacionadasIds: ['exp-pcma-cpp-02'],
    },
  ],

  'legislacao-penal-extravagante': [
    {
      id: 'crimes-hediondos-8072',
      titulo: 'Lei dos Crimes Hediondos (Lei nº 8.072/1990) — Rol Atualizado',
      subtitulo: 'Critério Legal Taxativo, Equiparados (TTT), Inafiançabilidade e Prisão Temporária (30+30)',
      artigosOuFundamentos: [
        'Sistema Legal/Taxativo: somente são hediondos os crimes listados expressamente na Lei 8.072/90 (e os 3 equiparados constitucionais: Tortura, Tráfico de Drogas e Terrorismo — "3Ts")',
        'Constituição Federal (Art. 5º, XLIII): inafiançáveis e insuscetíveis de graça ou anistia (atenção: SÃO PRESCRITÍVEIS — imprescritíveis são apenas Racismo e Ação de Grupos Armados!)',
        'Novidades recentes no rol hediondo: Roubo circunstanciado pela restrição de liberdade, emprego de arma de fogo ou lesão grave/morte; Furto qualificado por explosivo; Posse/porte de arma de uso PROIBIDO; Feminicídio (Art. 121-A CP)',
        'Prisão Temporária em crimes hediondos/equiparados: prazo de 30 DIAS, prorrogável por mais 30 dias (nos crimes comuns da Lei 7.960/89 é 5 + 5 dias)',
      ],
      resumoDoutrinario:
        'A Lei de Crimes Hediondos cai constantemente em misturas de alternativas sobre prescrição, regime inicial e novas inclusões. Lembre-se de que o STF declarou inconstitucional o regime integralmente fechado e a obrigatoriedade automática do regime inicial fechado (a fixação segue as regras do art. 33 do CP). Ademais, o tráfico privilegiado (Art. 33, § 4º da Lei 11.343/06) NÃO tem natureza hedionda (Art. 112, § 5º LEP e STF).',
      mnemonicos: [
        {
          sigla: '3Ts (Equiparados) vs RAGA (Imprescritíveis)',
          significado: '3Ts = Tortura, Tráfico, Terrorismo | RAGA = Racismo e Ação de Grupos Armados',
          aplicacao: 'Jamais confunda: Hediondos e 3Ts NÃO são imprescritíveis; apenas RAGA é imprescritível!',
        },
      ],
      armadilhaBanca:
        'Incluir "tráfico privilegiado" ou "homicídio privilegiado-qualificado" como crimes hediondos, ou afirmar que crime hediondo é imprescritível.',
      questoesRelacionadasIds: ['exp-pcma-leg-01'],
    },
    {
      id: 'tortura-racismo-injuria-racial',
      titulo: 'Lei de Tortura (9.455/97) e Crimes de Racismo / Injúria Racial (Lei 7.716/89 + Lei 14.532/23)',
      subtitulo: 'Crime Comum na Tortura, Efeito Automático da Condenação e Equiparação da Injúria Racial',
      artigosOuFundamentos: [
        'Lei 9.455/97 (Tortura): Crime COMUM (pode ser praticado por qualquer pessoa, não exige ser servidor público; se for agente público, aumenta a pena de 1/6 a 1/3)',
        'Tortura-Omissão (Art. 1º, § 2º): quem se omite perante a tortura quando tinha dever de evitá-la ou apurá-la responde por detenção de 1 a 4 anos (a doutrina majoritária NÃO a trata como equiparada a hediondo)',
        'Efeito AUTOMÁTICO da condenação por tortura (Art. 1º, § 5º): perda do cargo, função ou emprego público e interdição para seu exercício pelo DOBRO do prazo da pena aplicada (dispensa motivação específica na sentença, ao contrário do Abuso de Autoridade)',
        'Lei 14.532/2023: transferiu a Injúria Racial para a Lei 7.716/89 (Art. 2º-A, pena 2 a 5 anos) — crime IMPRESCRITÍVEL, inafiançável e de ação penal pública INCONDICIONADA',
      ],
      resumoDoutrinario:
        'Um comparativo clássico do CEBRASPE coloca lado a lado a perda do cargo na Lei de Tortura (automática) e na Lei de Abuso de Autoridade (NÃO automática, exige reincidência específica e motivação expressa). Já a Lei 14.532/2023 consolidou a jurisprudência do STF equiparando a injúria racial ao racismo, tornando-a inafiançável, imprescritível e de ação pública incondicionada.',
      armadilhaBanca:
        'Afirmar que a tortura é crime próprio (só policial pode praticar) ou que a injúria racial ainda depende de representação da vítima.',
      questoesRelacionadasIds: ['exp-pcma-leg-02'],
    },
    {
      id: 'organizacoes-criminosas-12850',
      titulo: 'Organizações Criminosas (Lei nº 12.850/2013)',
      subtitulo: 'Conceito Legal (4+ Pessoas, Pena > 4 Anos), Colaboração Premiada, Ação Controlada e Infiltração',
      artigosOuFundamentos: [
        'Art. 1º, § 1º (Conceito ORCRIM): associação de 4 ou MAIS pessoas, estruturalmente ordenada e com divisão de tarefas, para obter vantagem mediante infrações penais com pena máxima SUPERIOR a 4 anos (ou transnacionais)',
        'Ação Controlada (Art. 8º): retardamento da intervenção policial/flagrante para o momento mais eficaz; exige PRÉVIA COMUNICAÇÃO ao juiz (NÃO exige autorização judicial prévia, diferente da Lei de Drogas que exige autorização)',
        'Infiltração de Agentes (Art. 10): exige prévia AUTORIZAÇÃO JUDICIAL, prazo de até 6 meses (renovável); só cabe se a prova não puder ser produzida por outros meios',
        'Colaboração Premiada (Art. 4º, § 16): nenhuma medida cautelar real/pessoal, recebimento de denúncia ou sentença condenatória pode se fundar APENAS nas declarações do colaborador (regra da corroboração)',
      ],
      resumoDoutrinario:
        'Compare sempre Associação Criminosa do Código Penal (Art. 288: 3 ou mais pessoas, qualquer crime) com Associação para o Tráfico (Art. 35 Lei 11.343: 2 ou mais pessoas) e Organização Criminosa (Art. 1º Lei 12.850: 4 ou mais pessoas, estrutura ordenada, pena máxima > 4 anos ou transnacional). Também destaque que o Delegado de Polícia tem legitimidade para firmar acordo de colaboração premiada (STF ADI 5508), ouvido o MP.',
      armadilhaBanca:
        'Confundir o número mínimo de integrantes (2 tráfico, 3 associação criminosa CP, 4 ORCRIM) ou afirmar que a ação controlada da Lei 12.850 exige autorização judicial prévia (exige apenas comunicação prévia ao juiz).',
      questoesRelacionadasIds: ['exp-pcma-leg-03'],
    },
  ],
};
