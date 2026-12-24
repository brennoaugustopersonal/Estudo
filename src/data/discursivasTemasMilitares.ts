import type { ProvaDiscursivaCaso } from './discursivas';

type Criterio = ProvaDiscursivaCaso['criteriosAvaliacao'][number];

const LINGUA: Criterio = { criterio: 'Norma-padrão', pesoMaximo: 2, descricao: 'Concordância, regência, crase, pontuação e ortografia.' };
const ESTRUTURA: Criterio = { criterio: 'Estrutura e coesão', pesoMaximo: 2, descricao: 'Introdução com tese, dois parágrafos de desenvolvimento ligados por conectivos e conclusão.' };

/** Temas de redação e questões abertas que servem a qualquer estado. `para` diz a que grupos de carreira. */
export const TEMAS_MILITARES: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-tema-cameras-corporais',
    concursoId: 'pmma-soldado', para: ['PM'],
    titulo: 'Redação: câmeras corporais no trabalho policial',
    contextoCasoPratico:
      'Algumas polícias militares já usam câmeras presas à farda. Em 2024, o Ministério da Justiça e Segurança Pública publicou a Portaria nº 648, com diretrizes para esse uso. Quem defende a medida cita a proteção do cidadão e do policial. Quem a critica teme a exposição de vítimas e a hesitação do agente em situações de risco.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 20 a 30 linhas, sobre o tema: “Câmeras corporais: transparência, prova e proteção no trabalho policial”. Defenda uma posição e trate de: (1) um benefício para a sociedade; (2) um benefício ou um risco para o policial; e (3) um cuidado necessário com a imagem de vítimas e terceiros.',
    padraoRespostaOficial:
      'Tese possível: as câmeras fortalecem a atividade policial, desde que haja regras claras de gravação, guarda e acesso às imagens.\n\n1. Para a sociedade, o registro ajuda a esclarecer ocorrências, serve de prova e desestimula abusos. Isso aumenta a confiança na instituição e atende à publicidade e à legalidade, princípios do art. 37 da Constituição.\n\n2. Para o policial, a imagem protege contra acusações falsas e serve de material de treinamento. Também é aceito apontar o risco: sem regra clara, o agente pode hesitar ou se sentir vigiado. A resposta a esse risco é o treinamento e o protocolo de acionamento.\n\n3. As imagens trazem dados pessoais. É preciso limitar o acesso, definir prazo de guarda e preservar vítimas, crianças e pessoas em situação de intimidade, em respeito ao art. 5º, X, da Constituição e à finalidade pública do registro.\n\nConclusão: retoma a tese e propõe medida concreta, como protocolo único, capacitação e auditoria das gravações. Posição contrária também vale, se for argumentada e respeitar os direitos fundamentais.',
    criteriosAvaliacao: [
      { criterio: 'Tese e atendimento aos três pontos', pesoMaximo: 3, descricao: 'Posição clara, benefício social, efeito sobre o policial e cuidado com a imagem de terceiros.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Transparência, prova, treinamento, protocolo de acionamento, privacidade e guarda das imagens.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Os três pontos do comando valem nota. Dê um parágrafo ou um período próprio a cada um.', 'Não cite percentuais que você não possa sustentar.', 'Termine com uma medida concreta, e não com “é preciso conscientizar”.'],
  },
  {
    id: 'discursiva-tema-violencia-mulher',
    concursoId: 'pmma-soldado', para: ['PM'],
    titulo: 'Redação: violência contra a mulher e o papel da Polícia Militar',
    contextoCasoPratico:
      'A Lei Maria da Penha (Lei nº 11.340/2006) prevê seis formas de violência: física, psicológica, sexual, patrimonial, moral e vicária. A última foi incluída em 2026. Desde a Lei nº 14.994/2024, o feminicídio é crime autônomo, e a pena por descumprir medida protetiva ficou maior. Em muitos municípios, a Polícia Militar é o primeiro órgão a chegar à vítima.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 20 a 30 linhas, sobre o tema: “A Polícia Militar na proteção da mulher em situação de violência”. Aborde: (1) por que a violência se repete dentro de casa; (2) como deve ser o primeiro atendimento; e (3) uma medida de prevenção que dependa da ação conjunta de órgãos públicos.',
    padraoRespostaOficial:
      'Tese possível: a proteção da mulher depende de um primeiro atendimento qualificado e de uma rede que continue o trabalho depois da ocorrência.\n\n1. A violência se repete por dependência econômica e emocional, medo, isolamento e cultura de desigualdade. O ciclo costuma alternar tensão, agressão e reconciliação, o que dificulta a denúncia.\n\n2. No primeiro atendimento, o policial deve garantir a segurança da vítima, separá-la do agressor, ouvi-la sem julgamento, preservar provas, encaminhá-la a atendimento médico quando preciso e informá-la de seus direitos, inclusive das medidas protetivas. Em caso de flagrante, conduz o agressor à autoridade policial. Descumprir medida protetiva é crime, previsto no art. 24-A da lei.\n\n3. A prevenção exige rede: patrulhas de acompanhamento de medidas protetivas, delegacia especializada, assistência social, saúde, escola e Judiciário, com troca de informações.\n\nConclusão: retoma a tese e destaca que a resposta rápida salva, mas o acompanhamento evita a repetição.',
    criteriosAvaliacao: [
      { criterio: 'Tese e atendimento aos três pontos', pesoMaximo: 3, descricao: 'Causas da repetição, primeiro atendimento e prevenção em rede.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Ciclo da violência, separação das partes, preservação de provas, medida protetiva e acompanhamento.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Trate a vítima com respeito também no texto: evite perguntas que a culpem.', 'Cite a lei só para apoiar o argumento, sem transcrever artigos.'],
  },
  {
    id: 'discursiva-tema-saude-mental',
    concursoId: 'cbmma-soldado', para: ['PM', 'CBM'],
    titulo: 'Redação: saúde mental de quem trabalha na segurança pública',
    contextoCasoPratico:
      'Policiais e bombeiros convivem com morte, risco e jornadas noturnas. A Lei nº 14.531/2023 incluiu na política nacional de segurança pública ações de promoção da saúde mental e de prevenção do suicídio desses profissionais. Ainda assim, muitos evitam pedir ajuda.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 20 a 30 linhas, sobre o tema: “Cuidar de quem protege: saúde mental na segurança pública”. Aborde: (1) uma causa do adoecimento; (2) por que o profissional evita procurar ajuda; e (3) uma medida que a instituição pode adotar.',
    padraoRespostaOficial:
      'Tese possível: cuidar da saúde mental da tropa é condição para um bom serviço, e não privilégio.\n\n1. Causas: exposição repetida a eventos traumáticos, escala irregular, privação de sono, risco de vida, distância da família e cobrança por resultado.\n\n2. Barreiras: medo de ser visto como fraco, receio de perder o porte de arma ou a função, prejuízo na carreira e falta de sigilo no atendimento. A cultura de que o militar aguenta tudo reforça o silêncio.\n\n3. Medidas: atendimento psicológico com sigilo e fora da cadeia de comando, apoio logo após ocorrências graves, escala que respeite o descanso, formação de chefias para reconhecer sinais de alerta e acompanhamento da família.\n\nConclusão: retoma a tese e liga o cuidado com o profissional à segurança da população, porque o agente saudável decide melhor.',
    criteriosAvaliacao: [
      { criterio: 'Tese e atendimento aos três pontos', pesoMaximo: 3, descricao: 'Causa, barreira ao pedido de ajuda e medida institucional.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Trauma, escala e sono, estigma, sigilo, apoio depois de ocorrência e papel da chefia.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Trate do tema com sobriedade, sem descrever métodos nem casos reais.', 'Dirija a proposta à instituição: é o que o comando pede.'],
  },
  {
    id: 'discursiva-tema-queimadas',
    concursoId: 'cbmma-soldado', para: ['CBM'],
    titulo: 'Redação: queimadas, prevenção e trabalho dos bombeiros',
    contextoCasoPratico:
      'Na estação seca, o fogo atinge Cerrado, Amazônia, Pantanal e áreas próximas às cidades. Em 2024, a Lei nº 14.944 criou a Política Nacional de Manejo Integrado do Fogo, que trata de prevenção, uso controlado do fogo e resposta aos incêndios.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 20 a 30 linhas, sobre o tema: “Incêndios florestais: prevenir custa menos do que combater”. Aborde: (1) uma causa humana do problema; (2) um efeito para a saúde ou para a economia; e (3) uma ação preventiva em que o Corpo de Bombeiros atue com a comunidade.',
    padraoRespostaOficial:
      'Tese possível: o combate é necessário, mas só a prevenção reduz de fato os incêndios florestais.\n\n1. Causas humanas: limpeza de pasto e de lavoura com fogo sem controle, queima de lixo, balões, bitucas e ação criminosa. A baixa umidade e o vento espalham o que começou por descuido.\n\n2. Efeitos: a fumaça agrava doenças respiratórias, sobretudo em crianças e idosos, lota unidades de saúde, fecha estradas e aeroportos, mata animais e destrói lavouras, cercas e redes de energia.\n\n3. Ações preventivas: aceiros, queima prescrita feita por equipe habilitada, formação de brigadas comunitárias, visitas a produtores antes da seca, educação nas escolas e canal rápido de aviso de focos.\n\nConclusão: retoma a tese e mostra que a brigada treinada e o produtor orientado chegam antes de o fogo crescer.',
    criteriosAvaliacao: [
      { criterio: 'Tese e atendimento aos três pontos', pesoMaximo: 3, descricao: 'Causa humana, efeito e ação preventiva com a comunidade.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Queima sem controle, doenças respiratórias, prejuízo econômico, aceiro, brigada e educação.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Diferencie queima controlada de incêndio florestal: a primeira é planejada e autorizada.', 'Prefira um exemplo da sua região a uma frase genérica sobre o planeta.'],
  },
  {
    id: 'discursiva-tema-desastres',
    concursoId: 'cbmma-soldado', para: ['CBM'],
    titulo: 'Redação: desastres climáticos e defesa civil',
    contextoCasoPratico:
      'Enchentes, deslizamentos e secas têm atingido cidades de todo o país. A Lei nº 12.608/2012 organiza a Proteção e Defesa Civil em ações de prevenção, mitigação, preparação, resposta e recuperação, e distribui tarefas entre União, Estados e Municípios.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 20 a 30 linhas, sobre o tema: “Desastres anunciados: por que o Brasil ainda reage mais do que previne?”. Aborde: (1) a ocupação de áreas de risco; (2) o papel do Município; e (3) uma medida de preparação da população.',
    padraoRespostaOficial:
      'Tese possível: boa parte dos desastres tem causa conhecida, e o país perde vidas porque investe pouco antes da chuva.\n\n1. Áreas de risco: falta de moradia acessível empurra famílias para encostas e margens de rio. Impermeabilização do solo e lixo em bueiros pioram o alagamento. O fenômeno é natural, mas o desastre depende da ocupação.\n\n2. Papel do Município: identificar e mapear áreas de risco, fiscalizar para impedir novas ocupações, vistoriar edificações e retirar moradores quando houver ameaça, além de manter abrigos. O Estado e a União apoiam e coordenam.\n\n3. Preparação: alerta por celular e sirene, rota de fuga conhecida, simulado com moradores e escolas, núcleo comunitário de defesa civil e lista de pessoas com dificuldade de locomoção.\n\nConclusão: retoma a tese e propõe orçamento permanente para prevenção, com obras de drenagem e moradia segura.',
    criteriosAvaliacao: [
      { criterio: 'Tese e atendimento aos três pontos', pesoMaximo: 3, descricao: 'Ocupação de risco, tarefas do Município e preparação da população.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Moradia, drenagem, mapeamento, fiscalização, alerta, simulado e abrigo.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Responda à pergunta do título na própria tese.', 'Evite culpar só o morador: mostre por que ele está ali.'],
  },
  {
    id: 'discursiva-tema-ordem-ilegal',
    concursoId: 'cfo-pmma', para: ['CFO'],
    titulo: 'Questão aberta para oficial: ordem manifestamente criminosa',
    contextoCasoPratico:
      'Durante uma operação, um tenente manda um soldado agredir um preso já algemado para que ele diga onde está uma arma. O soldado se recusa. O tenente o ameaça com punição por desobediência, e outro soldado cumpre a ordem.',
    perguntaComando:
      'Em 20 a 30 linhas, responda: (1) o soldado que se recusou cometeu crime militar ou transgressão? (2) O soldado que cumpriu a ordem pode alegar obediência hierárquica? (3) Que providências cabem ao oficial que tomar conhecimento do fato?',
    padraoRespostaOficial:
      '1. Não. A hierarquia obriga ao cumprimento de ordem legal, ligada ao serviço. Agredir pessoa presa para obter informação é tortura, crime da Lei nº 9.455/1997, vedado pelo art. 5º, III, da Constituição. Recusar ordem assim é dever, e não insubordinação. A recusa de obediência do art. 163 do Código Penal Militar supõe ordem sobre assunto de serviço ou dever imposto em lei.\n\n2. Não. O art. 38, § 2º, do Código Penal Militar pune também o inferior quando a ordem tem por objeto a prática de ato manifestamente criminoso ou há excesso nos atos ou na forma da execução. A ilegalidade era evidente. O tenente responde como autor da ordem, e o soldado, pela execução. O superior que se omite diante da tortura, tendo o dever de evitá-la ou apurá-la, também responde.\n\n3. O oficial deve fazer cessar a agressão, garantir socorro e exame de corpo de delito ao preso, afastar os envolvidos do contato com ele, preservar provas, comunicar o fato ao comando e à autoridade competente, com informação ao Ministério Público, e proteger de represália quem se recusou a participar.',
    criteriosAvaliacao: [
      { criterio: 'Recusa legítima', pesoMaximo: 3, descricao: 'Limite da obediência: só a ordem legal obriga; tortura é vedada pela Constituição.' },
      { criterio: 'Obediência hierárquica', pesoMaximo: 4, descricao: 'Art. 38, § 2º, do CPM: ordem manifestamente criminosa pune também o inferior.' },
      { criterio: 'Providências do oficial', pesoMaximo: 3, descricao: 'Cessar, socorrer, preservar provas, comunicar e proteger quem se recusou.' },
    ],
    dicasRedacaoBanca: ['Responda “sim” ou “não” antes de fundamentar.', 'A palavra-chave é “manifestamente”: mostre por que a ilegalidade era evidente.'],
  },
  {
    id: 'discursiva-tema-processo-disciplinar',
    concursoId: 'cfo-pmma', para: ['CFO'],
    titulo: 'Questão aberta para oficial: apuração disciplinar com defesa',
    contextoCasoPratico:
      'Um comandante de companhia recebe a notícia de que um cabo faltou ao serviço e respondeu de forma ríspida a um sargento. No mesmo dia, sem ouvir o cabo, aplica-lhe punição e publica o ato. O cabo alega que estava em atendimento médico e que não foi ouvido.',
    perguntaComando:
      'Em 20 a 30 linhas, responda: (1) a punição é válida? (2) Quais princípios orientam a apuração disciplinar militar? (3) Como o oficial deveria ter agido desde a notícia do fato?',
    padraoRespostaOficial:
      '1. Não. O art. 5º, LV, da Constituição garante contraditório e ampla defesa também em processo administrativo, inclusive no militar. Punição sem ouvir o acusado é nula. A autoridade pode e deve anular o próprio ato ilegal, como admite a Súmula 473 do STF.\n\n2. Hierarquia e disciplina, legalidade, impessoalidade, motivação, proporcionalidade, contraditório, ampla defesa e razoável duração do processo. A sanção deve estar prevista na lei ou no regulamento da corporação e guardar proporção com a falta, os antecedentes e as circunstâncias.\n\n3. Registrar o fato, dar ciência da acusação por escrito, abrir prazo para defesa, ouvir testemunhas, verificar o atendimento médico, analisar causas de justificação, decidir com motivação e informar o prazo de recurso. Se houver indício de crime, deve comunicar para instauração de inquérito. O habeas corpus não discute o mérito da punição disciplinar militar, mas a legalidade pode ser examinada pelo Judiciário.',
    criteriosAvaliacao: [
      { criterio: 'Validade da punição', pesoMaximo: 4, descricao: 'Nulidade por falta de contraditório e ampla defesa, art. 5º, LV.' },
      { criterio: 'Princípios', pesoMaximo: 3, descricao: 'Hierarquia, disciplina, legalidade, motivação e proporcionalidade.' },
      { criterio: 'Rito correto', pesoMaximo: 3, descricao: 'Ciência, prazo de defesa, provas, decisão motivada e recurso.' },
    ],
    dicasRedacaoBanca: ['Cite o regulamento do seu estado só se tiver certeza do dispositivo.', 'Descreva o rito em ordem: a banca pontua cada passo.'],
  },
  {
    id: 'discursiva-tema-lideranca',
    concursoId: 'cfo-pmma', para: ['CFO'],
    titulo: 'Redação para oficial: liderança pelo exemplo',
    contextoCasoPratico:
      'O oficial comanda pessoas em situações de risco, com pouco tempo para decidir. A autoridade vem do posto; a liderança, da confiança que a tropa deposita em quem comanda.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 20 a 30 linhas, sobre o tema: “Autoridade se recebe, liderança se constrói”. Aborde: (1) a diferença entre autoridade e liderança; (2) o peso do exemplo na disciplina da tropa; e (3) uma prática de comando que reduza erros no serviço.',
    padraoRespostaOficial:
      'Tese possível: o posto garante obediência, mas só o exemplo e a justiça garantem o compromisso da tropa.\n\n1. Autoridade é o poder legal de mandar, dado pela hierarquia. Liderança é a capacidade de influenciar, conquistada com competência, coerência e respeito. As duas se completam: sem autoridade não há comando; sem liderança, a ordem é cumprida pela metade.\n\n2. Quem exige pontualidade e chega atrasado perde a força da ordem. O oficial que segue a regra, assume o próprio erro e trata todos com a mesma medida fortalece a disciplina, que passa a depender menos do medo da punição.\n\n3. Práticas: orientação antes da missão, com tarefa e risco claros; conversa depois da ocorrência para aprender com falhas; treinamento constante; e canal para que o subordinado aponte um perigo sem temor.\n\nConclusão: retoma a tese e mostra o ganho para a população: tropa bem comandada erra menos e respeita mais.',
    criteriosAvaliacao: [
      { criterio: 'Tese e atendimento aos três pontos', pesoMaximo: 3, descricao: 'Diferença entre os conceitos, exemplo e prática de comando.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Coerência, justiça, orientação antes da missão, avaliação posterior e treinamento.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Evite citação de general famoso se não lembrar a autoria.', 'Dê um exemplo do dia a dia da tropa em cada parágrafo.'],
  },
  {
    id: 'discursiva-tema-amazonia',
    concursoId: 'esa-sargento', para: ['FORCAS_ARMADAS'],
    titulo: 'Redação: Amazônia, soberania e presença do Estado',
    contextoCasoPratico:
      'A Amazônia ocupa mais da metade do território brasileiro e tem milhares de quilômetros de fronteira. Garimpo ilegal, tráfico e desmatamento convivem com povos indígenas, ribeirinhos e cidades de difícil acesso.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 25 a 30 linhas, sobre o tema: “Defender a Amazônia é mais do que vigiar a fronteira”. Aborde: (1) o papel das Forças Armadas na região; (2) a ligação entre soberania e proteção ambiental; e (3) a importância dos serviços públicos para quem vive ali.',
    padraoRespostaOficial:
      'Tese possível: a soberania na Amazônia depende da presença militar, mas também de fiscalização ambiental e de serviços públicos.\n\n1. As Forças Armadas têm a missão constitucional de defender a Pátria (art. 142). Na região, mantêm pelotões de fronteira, patrulham rios e espaço aéreo, apoiam órgãos de fiscalização e levam atendimento de saúde a comunidades isoladas.\n\n2. O país que não controla a exploração de seus recursos perde autoridade sobre o território. Garimpo e desmatamento ilegais financiam o crime, poluem rios e enfraquecem o Brasil em negociações internacionais.\n\n3. Escola, saúde, energia, internet e regularização de terras fixam a população e reduzem a dependência de atividades ilegais. Sem isso, a vigilância trata o sintoma, e não a causa.\n\nConclusão: retoma a tese e defende ação integrada entre Forças Armadas, órgãos ambientais, polícias e governos locais, com respeito aos povos da região.',
    criteriosAvaliacao: [
      { criterio: 'Tema e tese', pesoMaximo: 3, descricao: 'Posição clara e tratamento dos três pontos do comando.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Art. 142, vigilância, crimes ambientais, serviços públicos e ação integrada.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Use a frase-tema como pista: “mais do que” pede dois lados.', 'Evite teorias de conspiração internacional sem prova.'],
  },
  {
    id: 'discursiva-tema-mulheres-forcas-armadas',
    concursoId: 'espcex-cadete', para: ['FORCAS_ARMADAS'],
    titulo: 'Redação: mulheres nas Forças Armadas',
    contextoCasoPratico:
      'As mulheres servem nas Forças Armadas brasileiras desde o século XX e, nas últimas décadas, passaram a ingressar em escolas de formação de combatentes. O Decreto nº 12.154/2024 criou o serviço militar inicial feminino, de caráter voluntário.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 25 a 30 linhas, sobre o tema: “A presença feminina e a modernização das Forças Armadas”. Aborde: (1) um avanço já alcançado; (2) um desafio que permanece; e (3) uma medida para que o mérito seja o critério de carreira.',
    padraoRespostaOficial:
      'Tese possível: a presença feminina amplia a capacidade das Forças Armadas, desde que o acesso venha acompanhado de condições reais de permanência e promoção.\n\n1. Avanços: ingresso em escolas de formação de oficiais e sargentos combatentes, atuação como médicas, engenheiras, pilotos e militares de tropa, e alistamento voluntário criado em 2024.\n\n2. Desafios: instalações e equipamentos pensados só para homens, preconceito, assédio, baixa presença nos postos mais altos e conciliação entre maternidade e movimentação na carreira.\n\n3. Medidas: critérios objetivos de avaliação e promoção, canais seguros de denúncia, adequação de alojamentos e fardamento, e formação de chefias para liderar equipes mistas.\n\nConclusão: retoma a tese e liga o tema ao art. 5º, I, da Constituição, que iguala homens e mulheres em direitos e obrigações, e à eficiência da tropa.',
    criteriosAvaliacao: [
      { criterio: 'Tema e tese', pesoMaximo: 3, descricao: 'Posição clara e tratamento dos três pontos do comando.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Formação de combatentes, serviço voluntário, desafios de permanência e critérios de mérito.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Evite elogio vazio: mostre o ganho concreto para a instituição.', 'Mantenha a impessoalidade, sem relato pessoal.'],
  },
  {
    id: 'discursiva-tema-desinformacao',
    concursoId: 'espcex-cadete', para: ['FORCAS_ARMADAS'],
    titulo: 'Redação: desinformação e defesa nacional',
    contextoCasoPratico:
      'Conflitos atuais usam mensagens falsas, imagens criadas por computador e ataques a sistemas para confundir a população e enfraquecer governos. A defesa do país passa a depender também do cidadão que lê e compartilha.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo, em 25 a 30 linhas, sobre o tema: “A informação como campo de batalha”. Aborde: (1) como a desinformação ameaça um país; (2) o papel das Forças Armadas na defesa cibernética; e (3) a responsabilidade do cidadão, sem ferir a liberdade de expressão.',
    padraoRespostaOficial:
      'Tese possível: a desinformação enfraquece um país por dentro, e a resposta exige defesa técnica, educação e respeito às liberdades.\n\n1. Ameaça: boatos geram pânico, desacreditam instituições, atrapalham respostas a emergências e dividem a sociedade. Unidos a ataques a redes de energia, bancos e hospitais, ampliam o dano.\n\n2. Forças Armadas: protegem os próprios sistemas, treinam especialistas, cooperam com outros órgãos e monitoram ameaças às estruturas estratégicas. A missão é defender a Pátria, e não controlar a opinião dos cidadãos.\n\n3. Cidadão: verificar a fonte, a data e o contexto antes de compartilhar, e denunciar fraudes. A liberdade de expressão (art. 5º, IV e IX) continua garantida, com responsabilidade por danos e vedação ao anonimato.\n\nConclusão: retoma a tese e defende educação digital nas escolas como medida de longo prazo.',
    criteriosAvaliacao: [
      { criterio: 'Tema e tese', pesoMaximo: 3, descricao: 'Posição clara e tratamento dos três pontos do comando.' },
      { criterio: 'Argumentos', pesoMaximo: 3, descricao: 'Efeitos da desinformação, defesa cibernética, verificação e liberdade com responsabilidade.' },
      ESTRUTURA, LINGUA,
    ],
    dicasRedacaoBanca: ['Não cite governo, partido ou pessoa: o tema é de Estado.', 'Equilibre segurança e liberdade: tratar de um só lado perde ponto.'],
  },
];
