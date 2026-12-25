import { aula } from './construtor';

/** Aulas de legislação federal pedidas nos editais de PM, Bombeiros e CFO que o acervo ainda não tinha. */
export const AULA_LAI_LGPD = aula({
  id: 'adm-lai-lgpd',
  titulo: 'Acesso à Informação (12.527/2011) e Proteção de Dados (13.709/2018)',
  subtitulo: 'Publicidade como regra, prazos do pedido, graus de sigilo, dados pessoais e limites na segurança pública',
  disciplina: 'dir-administrativo',
  base: [
    'CF, art. 5º, XXXIII e LXXIX, e art. 37, § 3º, II',
    'Lei nº 12.527/2011, arts. 3º, 8º, 10 a 16, 23, 24, 31 e 32',
    'Lei nº 13.709/2018, arts. 4º a 7º, 11, 18, 41 e 52',
  ],
  resumo:
    'A Lei de Acesso à Informação (LAI) manda o órgão mostrar o que faz; a Lei Geral de Proteção de Dados (LGPD) manda cuidar dos dados das pessoas. As duas convivem: publicidade é a regra, sigilo é a exceção, e dado pessoal só se usa com base legal e finalidade definida.',
  secoes: [
    [
      'Transparência ativa e passiva',
      'Transparência ativa é a divulgação feita sem ninguém pedir: estrutura, repasses, despesas, licitações, contratos e perguntas frequentes (art. 8º). A publicação na internet é obrigatória, e municípios de até 10 mil habitantes ficam dispensados dela, mas continuam obrigados à execução orçamentária em tempo real. Transparência passiva é a resposta ao pedido do cidadão. Qualquer interessado pode pedir; basta se identificar e dizer o que quer. O órgão não pode exigir o motivo do pedido.',
      ['Exigir justificativa do pedido é vedado (art. 10, § 3º).'],
    ],
    [
      'Prazos, custo e recurso',
      'Se a informação estiver disponível, o acesso é imediato. Se não, o órgão tem até 20 dias, prorrogáveis por mais 10 com justificativa expressa. A busca é gratuita: só se cobra o custo da reprodução, e quem não pode pagar fica isento. Negado o pedido, cabe recurso em 10 dias à autoridade superior, que decide em 5. No Executivo federal, o passo seguinte é a Controladoria-Geral da União.',
      ['20 dias + 10 para responder; 10 dias para recorrer; 5 dias para decidir o recurso.'],
    ],
    [
      'Sigilo e informação pessoal',
      'O sigilo depende de classificação e tem prazo máximo contado da produção: ultrassecreta 25 anos, secreta 15 e reservada 5. Só a ultrassecreta pode ser prorrogada, uma única vez. Informação pessoal ligada à intimidade, vida privada, honra e imagem fica restrita por até 100 anos, sem depender de classificação. Dois limites importam muito na atividade policial: não se nega informação necessária à defesa de direitos fundamentais, e informação sobre violação de direitos humanos cometida por agente público não pode ter acesso restrito (art. 21).',
      ['A restrição de dado pessoal não é classificação de sigilo.'],
    ],
    [
      'LGPD: conceitos que caem',
      'Dado pessoal identifica ou permite identificar uma pessoa natural. Dado sensível é o que trata de origem racial ou étnica, religião, opinião política, filiação sindical, saúde, vida sexual, genética ou biometria. Controlador decide sobre o tratamento; operador trata em nome dele; encarregado é o canal com o titular e com a autoridade nacional. Os princípios principais são finalidade, adequação, necessidade, livre acesso, segurança, prevenção e não discriminação. Consentimento é só uma das bases legais: o poder público costuma tratar dados para executar políticas públicas ou cumprir obrigação legal.',
      ['Placa, CPF e foto são dados pessoais; impressão digital é dado sensível.'],
    ],
    [
      'LGPD e segurança pública',
      'A LGPD não se aplica ao tratamento feito exclusivamente para segurança pública, defesa nacional, segurança do Estado ou investigação e repressão de infrações penais (art. 4º, III). A própria lei exige que esse uso tenha legislação específica, com medidas proporcionais, devido processo e respeito aos princípios gerais. A exceção protege a atividade-fim. Dados de pessoal, saúde da tropa, compras e atendimento comum continuam sob a LGPD. Repassar foto de vítima ou de preso em grupo de mensagens não está coberto pela exceção.',
    ],
  ],
  tabela: {
    titulo: 'Prazos e graus',
    colunas: ['Situação', 'Prazo', 'Observação'],
    linhas: [
      ['Resposta ao pedido', '20 dias + 10', 'Prorrogação justificada'],
      ['Recurso do cidadão', '10 dias', 'Contados da ciência'],
      ['Reservada', '5 anos', 'Sem prorrogação'],
      ['Secreta', '15 anos', 'Sem prorrogação'],
      ['Ultrassecreta', '25 anos', 'Uma prorrogação'],
      ['Informação pessoal íntima', 'até 100 anos', 'Independe de classificação'],
    ],
  },
  mnemonicos: [
    ['5 · 15 · 25', 'Reservada, Secreta e Ultrassecreta', 'O prazo cresce de 10 em 10 anos conforme o grau do sigilo.'],
    ['CON-OP-EN', 'CONtrolador decide, OPerador executa, ENcarregado atende', 'Papéis da LGPD.'],
  ],
  dicas: [
    'Se a questão diz que o cidadão precisa explicar por que quer a informação, está errada.',
    'Na LGPD, desconfie de frases que tratam o consentimento como única base legal.',
  ],
  pegadinhas: [
    ['A resposta sai em até 20 dias, prorrogáveis por 10.', 'Trocar por 30 dias, prorrogáveis por 30.'],
    ['Só a ultrassecreta admite prorrogação.', 'Dizer que todos os graus admitem.'],
    ['A LGPD não alcança o tratamento feito só para segurança pública.', 'Concluir que nenhum dado de órgão policial segue a LGPD.'],
  ],
  armadilha: 'A banca troca os prazos dos graus de sigilo ou afirma que o órgão pode exigir o motivo do pedido.',
  exemplo: {
    titulo: 'Pedido de imagens de uma abordagem',
    cenario: 'Um cidadão pede cópia do registro de uma ocorrência em que afirma ter sido agredido por agentes. O órgão nega, alegando sigilo.',
    passos: [
      'O pedido não precisa de justificativa, basta identificação e descrição.',
      'Se houver relato de violação de direitos humanos por agente público, o acesso não pode ser restringido (art. 21).',
      'Dados pessoais de terceiros podem ser ocultados na cópia.',
    ],
    conclusao: 'A negativa genérica é ilícita; cabe recurso em 10 dias à autoridade superior.',
  },
  quiz: [
    ['Qual informação tem prazo máximo de restrição de 15 anos?', ['Reservada', 'Secreta', 'Ultrassecreta', 'Pessoal íntima'], 1, 'Secreta: 15 anos (art. 24, § 1º, II, da LAI).'],
    ['Quem decide sobre o tratamento de dados pessoais?', ['Titular', 'Operador', 'Controlador', 'Encarregado'], 2, 'O controlador toma as decisões; o operador trata os dados em nome dele.'],
  ],
});

export const AULA_CONTRAVENCOES = aula({
  id: 'leg-contravencoes-3688',
  titulo: 'Lei das Contravenções Penais (Decreto-Lei nº 3.688/1941)',
  subtitulo: 'Regras próprias, o que foi revogado e as contravenções do dia a dia do policiamento',
  disciplina: 'legislacao-especial',
  base: [
    'Decreto-Lei nº 3.688/1941, arts. 2º a 7º, 17, 19, 21, 28, 34, 40 a 42, 47, 50, 58 e 62',
    'Lei nº 9.099/1995, art. 61',
    'Lei nº 14.994/2024 (vias de fato contra a mulher)',
  ],
  resumo:
    'Contravenção é infração penal de menor gravidade, punida com prisão simples ou multa. O que mais cai são as diferenças para o crime: não se pune a tentativa, não se pune o fato ocorrido fora do Brasil e a prisão simples é cumprida sem rigor penitenciário. O segundo ponto é saber o que ainda vale, porque vários artigos foram revogados.',
  secoes: [
    [
      'Regras gerais',
      'Aplicam-se as regras do Código Penal quando a lei não disser outra coisa. Só se pune a contravenção praticada no Brasil (art. 2º), enquanto o crime admite casos de extraterritorialidade. A tentativa não é punível (art. 4º). As penas são prisão simples e multa. A prisão simples é cumprida em regime semiaberto ou aberto, sem rigor penitenciário, separada dos condenados a reclusão ou detenção, e não passa de 5 anos. A ação penal é sempre pública incondicionada (art. 17).',
      ['Tentativa de contravenção existe no mundo real, mas não é punida.'],
    ],
    [
      'Reincidência',
      'O art. 7º só trata de quem comete a nova infração como contravenção. Crime anterior, no Brasil ou no exterior, seguido de contravenção gera reincidência. Contravenção anterior cometida no Brasil, seguida de contravenção, também. Contravenção no exterior não conta. E contravenção seguida de crime não gera reincidência, porque o art. 63 do Código Penal exige crime anterior.',
      ['Contravenção antes e crime depois: não há reincidência.'],
    ],
    [
      'Contra a pessoa e a incolumidade',
      'Vias de fato (art. 21) é a agressão sem intenção de ferir e sem lesão: empurrão, puxão de cabelo. A pena aumenta de um terço até a metade se a vítima tiver mais de 60 anos e é aplicada em triplo se o ato for contra a mulher por razões da condição do sexo feminino. Porte de arma (art. 19) só vale hoje para arma branca, já que a arma de fogo está no Estatuto do Desarmamento; o STF decidiu que o artigo continua aplicável, observada a potencialidade da arma e o contexto. Disparo de arma de fogo e direção sem habilitação migraram para leis próprias.',
      ['Disparo em lugar habitado é crime do art. 15 da Lei nº 10.826/2003.'],
    ],
    [
      'Paz pública e fé pública',
      'Provocar tumulto em ato público (art. 40), dar alarme falso (art. 41) e perturbar o trabalho ou o sossego alheios (art. 42) são ocorrências diárias. O sossego é violado por gritaria, profissão ruidosa irregular, abuso de som ou barulho de animal. A lei fala em sossego “alheios”, no plural, e por isso se costuma exigir incômodo a mais de uma pessoa. Fingir-se funcionário público (art. 45) e usar uniforme público sem ter a função (art. 46) também são contravenções, se não houver crime mais grave, como a usurpação de função.',
    ],
    [
      'Costumes, trabalho e o que caiu',
      'Exercer profissão sem as condições legais (art. 47), explorar jogo de azar (art. 50) e o jogo do bicho (art. 58) seguem puníveis. Quem aposta em jogo de azar responde só com multa. Foram revogados: mendicância (art. 60), importunação ofensiva ao pudor (art. 61, hoje crime de importunação sexual), perturbação da tranquilidade (art. 65, substituída pelo crime de perseguição), associação secreta (art. 39) e o art. 27. Servir bebida a menor saiu do art. 63 e virou crime do ECA. O STF também considerou não recebido o art. 25, que punia pela condição de “vadio ou mendigo”.',
      ['Importunação sexual e perseguição são crimes, não contravenções.'],
    ],
  ],
  tabela: {
    titulo: 'Crime x contravenção',
    colunas: ['Ponto', 'Crime', 'Contravenção'],
    linhas: [
      ['Pena de prisão', 'Reclusão ou detenção', 'Prisão simples'],
      ['Tentativa', 'Punível, em regra', 'Não punível'],
      ['Fato no exterior', 'Admite casos de punição', 'Nunca'],
      ['Ação penal', 'Pública ou privada', 'Pública incondicionada'],
      ['Limite de cumprimento', '40 anos', '5 anos'],
    ],
  },
  mnemonicos: [
    ['SEM TEN-EX', 'Contravenção: SEM TENtativa punível e SEM EXtraterritorialidade', 'As duas diferenças mais importantes.'],
    ['CRI→CON sim, CON→CRI não', 'CRIme antes de CONtravenção gera reincidência; CONtravenção antes de CRIme não gera', 'Leia na ordem dos fatos.'],
  ],
  dicas: [
    'Antes de marcar, veja se a conduta não virou crime em lei nova.',
    'Vias de fato em violência doméstica continua sendo de ação incondicionada e não admite os benefícios da Lei nº 9.099/1995.',
  ],
  pegadinhas: [
    ['A tentativa de contravenção não é punível.', 'Dizer que é punida com redução de um a dois terços.'],
    ['Prisão simples não passa de 5 anos.', 'Aplicar o limite de 40 anos.'],
    ['Quem aposta em jogo de azar recebe multa.', 'Afirmar que o apostador fica sujeito à prisão simples do explorador.'],
  ],
  armadilha: 'A banca apresenta artigo revogado, como mendicância ou importunação ofensiva ao pudor, como se ainda valesse.',
  exemplo: {
    titulo: 'Som alto de madrugada',
    cenario: 'A guarnição atende vários vizinhos que reclamam de som abusivo às 2h. O responsável se nega a baixar o volume.',
    passos: [
      'A conduta se encaixa no art. 42, III: abuso de instrumento sonoro.',
      'A ação é pública incondicionada: não depende de representação.',
      'É infração de menor potencial ofensivo: lavra-se termo circunstanciado e não se impõe prisão em flagrante a quem assume o compromisso de comparecer ao Juizado.',
    ],
    conclusao: 'Se ele desobedecer à ordem legal, pode responder também por desobediência.',
  },
  jurisprudencia: [
    'STF, RE 583.523 (Tema 113): o art. 25 da Lei das Contravenções Penais não foi recebido pela Constituição.',
    'STJ, Súmula 588: contravenção ou crime com violência contra a mulher no ambiente doméstico impede a troca da prisão por pena restritiva de direitos.',
    'STJ, Súmula 589: é inaplicável o princípio da insignificância nas contravenções contra a mulher nas relações domésticas.',
  ],
  quiz: [
    ['Qual regra vale para as contravenções?', ['Tentativa punível', 'Ação penal privada', 'Tentativa não punível', 'Pena de detenção'], 2, 'O art. 4º diz que não é punível a tentativa de contravenção.'],
    ['Qual conduta ainda é contravenção?', ['Mendicância', 'Vias de fato', 'Importunação sexual', 'Perseguição'], 1, 'Vias de fato está no art. 21. Mendicância foi revogada; as outras duas são crimes.'],
  ],
});

export const AULA_HENRY_BOREL = aula({
  id: 'leg-henry-borel-14344',
  titulo: 'Lei Henry Borel (14.344/2022)',
  subtitulo: 'Violência doméstica contra criança e adolescente: afastamento do agressor, medidas protetivas e crimes',
  disciplina: 'legislacao-especial',
  base: ['Lei nº 14.344/2022, arts. 2º, 3º, 14 a 16, 20, 21, 25 e 26', 'ECA, arts. 13 e 245', 'Lei nº 8.072/1990, art. 1º, I'],
  resumo:
    'A lei leva para crianças e adolescentes, de qualquer sexo, a lógica de proteção da Lei Maria da Penha. O policial precisa dominar três pontos: quem pode afastar o agressor do lar, em que prazo o juiz decide e quais são os crimes de descumprir medida e de não comunicar a violência.',
  secoes: [
    [
      'Quando se aplica',
      'É violência doméstica e familiar a ação ou omissão que cause morte, lesão, sofrimento físico, sexual ou psicológico ou dano patrimonial à criança ou ao adolescente, no domicílio, na família ou em relação em que o agressor conviva ou tenha convivido com a vítima. Não é preciso morar junto nem ter parentesco. A vítima pode ser menino ou menina. A lei trata essa violência como violação de direitos humanos.',
      ['Babá, padrasto ou pessoa agregada também podem ser agressores.'],
    ],
    [
      'Afastamento imediato do agressor',
      'Havendo risco atual ou iminente à vida ou à integridade da vítima ou de familiares, o agressor é afastado do lar imediatamente pelo juiz; pelo delegado, quando o município não for sede de comarca; ou pelo policial, quando o município não for sede de comarca e não houver delegado disponível no momento da denúncia. Quando a ordem vem do delegado ou do policial, o juiz é comunicado em até 24 horas e decide, em igual prazo, se mantém ou revoga a medida, avisando o Ministério Público. O Conselho Tutelar pode pedir o afastamento, mas não o decreta.',
      ['Policial só afasta com duas condições: sem comarca e sem delegado disponível.'],
    ],
    [
      'Medidas protetivas',
      'Recebido o pedido, o juiz decide em 24 horas. Podem pedir a medida o Ministério Público, a autoridade policial, o Conselho Tutelar e a pessoa que atue em favor da vítima. A concessão não depende de ouvir as partes. As medidas contra o agressor incluem suspensão da posse ou restrição do porte de arma, afastamento do lar, distância mínima, proibição de contato, restrição de visitas, alimentos provisórios e participação em programas de reeducação. Para a vítima, o juiz pode garantir matrícula em escola mais próxima, programa de proteção e acolhimento.',
    ],
    [
      'Crimes e outras mudanças',
      'Descumprir decisão que concedeu medida protetiva é crime, com detenção de 3 meses a 2 anos, e só o juiz arbitra fiança no flagrante. Deixar de comunicar à autoridade a violência, o tratamento cruel ou o abandono é crime com detenção de 6 meses a 3 anos, em dobro se o omisso for ascendente, parente até o terceiro grau, responsável, padrasto ou madrasta. A lei também tornou qualificado e hediondo o homicídio contra menor de 14 anos e afastou a Lei nº 9.099/1995 nos crimes contra criança e adolescente, seja qual for a pena.',
      ['Omissão de comunicar pune qualquer pessoa, não só profissionais de saúde e educação.'],
    ],
  ],
  tabela: {
    titulo: 'Quem faz o quê',
    colunas: ['Autoridade', 'Pode afastar o agressor?', 'Condição'],
    linhas: [
      ['Juiz', 'Sim', 'Sempre'],
      ['Delegado', 'Sim', 'Município sem comarca'],
      ['Policial', 'Sim', 'Sem comarca e sem delegado disponível'],
      ['Conselho Tutelar', 'Não', 'Pode representar pelo afastamento'],
    ],
  },
  mnemonicos: [
    ['JU-DE-PO', 'JUiz, DElegado, POlicial', 'A ordem de quem afasta o agressor; cada degrau exige a falta do anterior.'],
    ['24 + 24', 'Comunicar ao juiz em 24 h e decisão em 24 h', 'Vale para o afastamento feito por delegado ou policial.'],
  ],
  dicas: [
    'Compare com a Lei Maria da Penha: aqui a vítima pode ser de qualquer sexo.',
    'A pena do art. 25 desta lei é menor que a do art. 24-A da Lei Maria da Penha.',
  ],
  pegadinhas: [
    ['O Conselho Tutelar representa pelo afastamento.', 'Dizer que ele próprio decreta a medida.'],
    ['Não se exige coabitação.', 'Condicionar a lei à moradia em comum.'],
    ['Só o juiz concede fiança no flagrante por descumprimento.', 'Atribuir a fiança ao delegado.'],
  ],
  armadilha: 'A questão omite uma das condições do policial e afirma que ele pode afastar o agressor sempre que não houver delegado.',
  exemplo: {
    titulo: 'Município sem comarca',
    cenario: 'À noite, uma guarnição encontra um menino de 6 anos com sinais de agressão do padrasto. O município não é sede de comarca e o delegado não está disponível.',
    passos: [
      'Há risco atual à integridade da criança.',
      'As duas condições legais estão presentes, e o policial pode afastar o agressor.',
      'O juiz é comunicado em até 24 horas para manter ou revogar a medida.',
    ],
    conclusao: 'Em caso de flagrante, o agressor é conduzido à delegacia; o afastamento não substitui a prisão.',
  },
  quiz: [
    ['Em quanto tempo o juiz deve decidir sobre a medida protetiva?', ['24 horas', '48 horas', '72 horas', '5 dias'], 0, 'É o prazo do art. 15.'],
    ['Em município que é sede de comarca, quem determina o afastamento do agressor?', ['Policial', 'Conselho Tutelar', 'Juiz', 'Prefeito'], 2, 'Delegado e policial só atuam quando o município não é sede de comarca.'],
  ],
});

export const AULA_IGUALDADE_RACIAL_GENERO = aula({
  id: 'leg-igualdade-racial-genero',
  titulo: 'Igualdade Racial e de Gênero: Estatuto, Convenções e Crimes de Racismo',
  subtitulo: 'Lei nº 12.288/2010, Lei nº 7.716/1989, convenções internacionais e atuação policial sem discriminação',
  disciplina: 'legislacao-especial',
  base: [
    'CF, arts. 3º, IV, 4º, VIII, e 5º, I e XLII',
    'Lei nº 12.288/2010 (Estatuto da Igualdade Racial), arts. 1º a 5º',
    'Lei nº 7.716/1989, com as mudanças da Lei nº 14.532/2023',
    'Decretos nº 65.810/1969, 4.377/2002 e 10.932/2022 (convenções internacionais)',
  ],
  resumo:
    'Os editais, sobretudo na Bahia, cobram os conceitos do Estatuto da Igualdade Racial, as convenções contra o racismo e contra a discriminação da mulher e a mudança de 2023, que passou a injúria racial para a Lei do Racismo. Saiba distinguir discriminação, desigualdade e ação afirmativa.',
  secoes: [
    [
      'Constituição',
      'Promover o bem de todos, sem preconceito de origem, raça, sexo, cor ou idade, é objetivo da República (art. 3º). O repúdio ao racismo é princípio das relações internacionais (art. 4º). O racismo é crime inafiançável e imprescritível, punido com reclusão (art. 5º, XLII). Homens e mulheres são iguais em direitos e obrigações (art. 5º, I), o que não impede ações para corrigir desigualdades reais.',
      ['Racismo: inafiançável, imprescritível e punido com reclusão.'],
    ],
    [
      'Estatuto da Igualdade Racial',
      'Discriminação racial é toda distinção, exclusão, restrição ou preferência por raça, cor, descendência ou origem que anule ou restrinja direitos. Desigualdade racial é a situação injustificada de acesso diferente a bens e oportunidades. Desigualdade de gênero e raça é a assimetria que aumenta a distância entre mulheres negras e os demais grupos. População negra reúne quem se autodeclara preto ou pardo, conforme o IBGE. Ações afirmativas são programas do Estado ou da iniciativa privada para corrigir desigualdades. O Estatuto criou o Sistema Nacional de Promoção da Igualdade Racial (Sinapir).',
      ['O critério é a autodeclaração.', 'Ação afirmativa também pode ser da iniciativa privada.'],
    ],
    [
      'Crimes da Lei nº 7.716/1989',
      'Desde a Lei nº 14.532/2023, injuriar alguém por raça, cor, etnia ou procedência nacional é crime do art. 2º-A: reclusão de 2 a 5 anos e multa, com aumento de metade se cometido por duas ou mais pessoas. A injúria ligada a religião, idade ou deficiência ficou no Código Penal (art. 140, § 3º), com reclusão de 1 a 3 anos. Praticar, induzir ou incitar a discriminação (art. 20) atinge o grupo; a injúria racial atinge pessoa determinada. O STF reconheceu que a homofobia e a transfobia se enquadram nessa lei até que o Congresso legisle.',
      ['Injúria racial hoje é espécie de racismo: ação pública incondicionada e imprescritível.'],
    ],
    [
      'Convenções internacionais',
      'A Convenção sobre a Eliminação de Todas as Formas de Discriminação Racial foi promulgada em 1969. A Convenção sobre a Eliminação de Todas as Formas de Discriminação contra a Mulher (CEDAW) está no Decreto nº 4.377/2002. A Convenção de Belém do Pará trata da violência contra a mulher (Decreto nº 1.973/1996). A Convenção Interamericana contra o Racismo, promulgada em 2022, foi aprovada pelo rito do art. 5º, § 3º, e por isso tem força de emenda constitucional.',
      ['Convenção Interamericana contra o Racismo: equivale a emenda constitucional.'],
    ],
    [
      'Na atividade policial',
      'A busca pessoal exige fundada suspeita apoiada em fatos concretos; cor da pele, roupa ou bairro não bastam. O STF firmou em 2024 que a abordagem motivada por raça, sexo, orientação sexual, cor ou aparência física é ilícita. Vítima de crime racial deve ser ouvida com registro do contexto e das palavras usadas, porque a prova da motivação é o centro da investigação.',
    ],
  ],
  tabela: {
    titulo: 'Injúria racial x racismo do art. 20',
    colunas: ['Ponto', 'Injúria racial (art. 2º-A)', 'Praticar ou incitar discriminação (art. 20)'],
    linhas: [
      ['Vítima', 'Pessoa determinada', 'Grupo ou coletividade'],
      ['Pena básica', 'Reclusão, 2 a 5 anos, e multa', 'Reclusão, 1 a 3 anos, e multa'],
      ['Ação penal', 'Pública incondicionada', 'Pública incondicionada'],
      ['Fiança e prescrição', 'Inafiançável e imprescritível', 'Inafiançável e imprescritível'],
    ],
  },
  mnemonicos: [
    ['RA-CO-ET-PRO', 'RAça, COr, ETnia e PROcedência nacional', 'Motivos da injúria do art. 2º-A. Religião, idade e deficiência ficaram no Código Penal.'],
    ['CEDAW = mulher', 'Convenção contra a discriminação da mulher, Decreto 4.377/2002', 'Não confunda com a convenção racial de 1969.'],
  ],
  dicas: [
    'Se a ofensa usa religião ou deficiência, o crime é do Código Penal.',
    'Conceitos do art. 1º do Estatuto costumam ser cobrados com as definições trocadas entre si.',
  ],
  pegadinhas: [
    ['População negra = autodeclarados pretos e pardos.', 'Limitar aos pretos ou exigir laudo.'],
    ['Injúria racial é de ação pública incondicionada.', 'Exigir representação da vítima.'],
    ['Ação afirmativa pode ser pública ou privada.', 'Restringir ao Estado.'],
  ],
  armadilha: 'A banca descreve “desigualdade racial” e a chama de “discriminação racial”: a primeira é uma situação, a segunda é uma conduta.',
  exemplo: {
    titulo: 'Ofensa no estádio',
    cenario: 'Um torcedor chama um jogador por nome ofensivo ligado à cor da pele, ouvido por testemunhas.',
    passos: [
      'A ofensa atinge pessoa determinada pela cor: art. 2º-A.',
      'Se a manifestação atingisse o grupo, seria o art. 20, com pena de 2 a 5 anos e proibição de frequentar locais esportivos por 3 anos.',
      'O crime é inafiançável: o delegado não arbitra fiança no flagrante.',
    ],
    conclusao: 'A autoridade registra a ocorrência e lavra o flagrante sem depender de representação.',
  },
  jurisprudencia: [
    'STF, HC 154.248 (2021): a injúria racial é espécie do gênero racismo e é imprescritível.',
    'STF, ADO 26 (2019): homofobia e transfobia se enquadram na Lei nº 7.716/1989 até lei específica.',
    'STF, HC 208.240 (2024): a busca pessoal não pode se basear em raça, sexo, orientação sexual, cor da pele ou aparência física.',
  ],
  quiz: [
    ['Como a Constituição trata o racismo?', ['Afiançável e prescritível', 'Inafiançável e imprescritível', 'Inafiançável e prescritível', 'Contravenção penal'], 1, 'É o art. 5º, XLII.'],
    ['A injúria por motivo de religião está prevista em qual norma?', ['Lei nº 7.716, art. 2º-A', 'Código Penal, art. 140, § 3º', 'Lei nº 12.288', 'Código de Processo Penal'], 1, 'Só raça, cor, etnia e procedência nacional foram para o art. 2º-A.'],
  ],
});

export const AULA_RELACOES_INTERPESSOAIS = aula({
  id: 'admg-relacoes-interpessoais',
  titulo: 'Relações Interpessoais, Comunicação e Trabalho em Equipe',
  subtitulo: 'Comunicação, conflito, liderança, motivação e atendimento ao público em instituições militares',
  disciplina: 'administracao-geral',
  base: ['Teorias da motivação: Maslow e Herzberg', 'Liderança: autocrática, democrática, liberal e situacional', 'Comunicação: emissor, mensagem, canal, receptor, ruído e feedback'],
  resumo:
    'O tema cobra vocabulário de administração aplicado ao convívio no trabalho. As questões descrevem uma cena e pedem o nome do conceito: ruído, feedback, empatia, assertividade, tipo de liderança ou forma de resolver conflito.',
  secoes: [
    [
      'Comunicação',
      'O emissor codifica a mensagem, envia por um canal e o receptor a decodifica. Ruído é tudo o que atrapalha: barulho, termo técnico, preconceito, pressa. Feedback é o retorno que confirma o entendimento. A comunicação pode ser verbal (fala e escrita) ou não verbal (gesto, postura, tom). Na instituição, a formal segue canais oficiais e a informal corre fora deles. A descendente vai do chefe ao subordinado; a ascendente, no sentido contrário; a horizontal, entre pessoas do mesmo nível.',
      ['Sem feedback, não há certeza de que a ordem foi entendida.'],
    ],
    [
      'Comportamento',
      'Agressivo é quem impõe a própria vontade; passivo, quem se cala; assertivo, quem diz o que pensa com respeito. Empatia é compreender a situação do outro a partir do ponto de vista dele. Inteligência emocional reúne autoconhecimento, autocontrole, automotivação, empatia e habilidade social. Percepção seletiva, estereótipo e efeito halo são distorções comuns: no efeito halo, uma característica contamina a avaliação inteira.',
      ['Assertividade não é agressividade.'],
    ],
    [
      'Equipe e conflito',
      'Grupo é um conjunto de pessoas com algo em comum; equipe tem objetivo comum, papéis que se completam e responsabilidade conjunta. O conflito não é sempre ruim: o de tarefa pode melhorar a decisão, o de relacionamento costuma prejudicar. Formas de lidar com ele: evitar, acomodar, competir, ceder em parte (compromisso) e colaborar. Colaborar busca atender por inteiro aos dois lados e exige mais tempo.',
      ['Compromisso é meio-termo; colaboração busca o ganho dos dois.'],
    ],
    [
      'Liderança e motivação',
      'Líder autocrático decide sozinho; democrático ouve o grupo; liberal dá liberdade ampla e pouco controle. A liderança situacional ajusta o estilo à maturidade da equipe e à urgência: em um incêndio, a ordem direta é adequada; em um planejamento, ouvir melhora o resultado. Maslow ordena as necessidades em fisiológicas, segurança, sociais, estima e autorrealização. Herzberg separa fatores higiênicos (salário, condições), que evitam insatisfação, de motivacionais (reconhecimento, crescimento), que geram satisfação.',
      ['Para Herzberg, salário evita insatisfação, mas não motiva por si só.'],
    ],
    [
      'Atendimento ao público',
      'O bom atendimento reúne cortesia, clareza, presteza e igualdade de tratamento. Escutar até o fim, confirmar o que foi entendido e informar o próximo passo reduz a tensão. Com pessoa exaltada, o servidor mantém o tom, não discute e procura local reservado. Pessoas com deficiência, idosos, gestantes e pessoas com crianças de colo têm atendimento prioritário por lei.',
    ],
  ],
  tabela: {
    titulo: 'Estilos de liderança',
    colunas: ['Estilo', 'Quem decide', 'Quando ajuda'],
    linhas: [
      ['Autocrático', 'O líder', 'Emergência e risco imediato'],
      ['Democrático', 'Líder com o grupo', 'Planejamento e melhoria de rotina'],
      ['Liberal', 'O próprio grupo', 'Equipe madura e especializada'],
      ['Situacional', 'Varia', 'Quando a tarefa e a equipe mudam'],
    ],
  },
  mnemonicos: [
    ['FI-SE-SO-ES-AU', 'FIsiológicas, SEgurança, SOciais, EStima, AUtorrealização', 'A pirâmide de Maslow, da base ao topo.'],
    ['E-A-C-C-C', 'Evitar, Acomodar, Competir, Compromisso, Colaborar', 'As cinco formas de lidar com o conflito.'],
  ],
  dicas: ['Leia a cena e procure a palavra-chave: “retorno” é feedback, “barreira” é ruído.', 'Resposta que grita ou ignora o cidadão quase nunca é a correta.'],
  pegadinhas: [
    ['Conflito pode ser produtivo.', 'Tratar todo conflito como prejudicial.'],
    ['Assertivo fala com firmeza e respeito.', 'Descrever o agressivo como assertivo.'],
    ['Fator higiênico evita insatisfação.', 'Dizer que ele motiva.'],
  ],
  armadilha: 'Trocar compromisso (cada um cede) por colaboração (os dois ganham).',
  exemplo: {
    titulo: 'Escala de serviço',
    cenario: 'Dois soldados disputam a mesma folga. O comandante ouve os dois e descobre que um precisa da manhã e o outro, da tarde.',
    passos: ['O conflito é de interesse, não pessoal.', 'Ouvir revelou que as necessidades não colidem.', 'A escala é dividida e os dois são atendidos por inteiro.'],
    conclusao: 'Houve colaboração. Se cada um tivesse cedido metade da folga, seria compromisso.',
  },
  quiz: [
    ['Qual atitude é assertiva?', ['Aceitar tudo para evitar conflito', 'Impor a opinião com ameaça', 'Discordar com firmeza e respeito', 'Ignorar o colega'], 2, 'A assertividade fica entre a passividade e a agressividade.'],
    ['Qual conceito confirma que a mensagem foi entendida?', ['Ruído', 'Canal', 'Feedback', 'Código'], 2, 'Feedback é o retorno do receptor ao emissor.'],
  ],
});

export const AULA_PROCESSO_CIVIL = aula({
  id: 'civ-processo-civil-tutelas',
  titulo: 'Processo Civil: Normas, Prazos, Tutelas Provisórias e Ação Civil Pública',
  subtitulo: 'O recorte de Processo Civil pedido em CFO: princípios, atos, tutela de urgência e de evidência e ações constitucionais',
  disciplina: 'dir-civil',
  base: ['CPC (Lei nº 13.105/2015), arts. 1º a 12, 17, 183, 219, 294 a 311 e 335', 'Lei nº 7.347/1985 (ação civil pública)', 'Lei nº 12.016/2009 (mandado de segurança)'],
  resumo:
    'O oficial lida com ordens judiciais, prazos do Estado e ações contra a corporação. Nas provas, o miolo é a tutela provisória: urgência exige probabilidade do direito e perigo; evidência dispensa o perigo. Prazos em dias úteis e prazo em dobro da Fazenda completam o básico.',
  secoes: [
    [
      'Normas fundamentais',
      'O processo começa por iniciativa da parte e segue por impulso oficial. O CPC valoriza solução consensual, duração razoável, boa-fé, cooperação e contraditório efetivo: o juiz não decide contra uma parte sem ouvi-la, salvo tutela de urgência, certos casos de evidência e ação monitória. Também não pode decidir com fundamento sobre o qual as partes não puderam se manifestar, mesmo em matéria que conhece de ofício.',
      ['Vedação à decisão surpresa: art. 10.'],
    ],
    [
      'Condições, partes e prazos',
      'Para postular é preciso interesse e legitimidade (art. 17). O prazo em dias conta só dias úteis, exclui o dia do começo e inclui o do vencimento. União, estados, municípios, autarquias e fundações públicas têm prazo em dobro para todas as manifestações, salvo quando a lei fixa prazo próprio para o ente público. A contestação é apresentada em 15 dias. A Defensoria e o Ministério Público também têm prazo em dobro.',
      ['No processo penal a contagem é em dias corridos; no civil, em dias úteis.'],
    ],
    [
      'Tutela de urgência',
      'Exige elementos que evidenciem a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo (art. 300). Pode ser antecipada, que adianta o resultado, ou cautelar, que protege o processo. A antecipada não é concedida quando houver perigo de irreversibilidade. Pode ser requerida antes do pedido principal ou no curso do processo, com ou sem ouvir a outra parte. A antecipada antecedente se estabiliza se não houver recurso.',
      ['Probabilidade do direito + perigo: os dois requisitos são cumulativos.'],
    ],
    [
      'Tutela da evidência',
      'Dispensa a prova do perigo (art. 311). Cabe em quatro casos: abuso do direito de defesa ou manobra para atrasar; alegações provadas por documento e tese firmada em casos repetitivos ou súmula vinculante; pedido reipersecutório com prova do contrato de depósito; e petição com prova documental suficiente a que o réu não oponha dúvida razoável. Nos casos de tese firmada e de depósito, o juiz pode decidir sem ouvir o réu.',
    ],
    [
      'Ações que alcançam a corporação',
      'Mandado de segurança protege direito líquido e certo contra ato de autoridade, em até 120 dias da ciência, com prova pronta. Ação civil pública defende interesses difusos, coletivos e individuais homogêneos, como meio ambiente e consumidor; podem propô-la o Ministério Público, a Defensoria, os entes federados, autarquias, fundações, estatais e associações com pelo menos 1 ano. Ação popular é do cidadão, contra ato lesivo ao patrimônio público, à moralidade, ao meio ambiente ou ao patrimônio histórico.',
      ['Mandado de segurança não admite produção de prova depois.'],
    ],
  ],
  tabela: {
    titulo: 'Tutela de urgência x evidência',
    colunas: ['Ponto', 'Urgência (art. 300)', 'Evidência (art. 311)'],
    linhas: [
      ['Probabilidade do direito', 'Exigida', 'Muito forte ou documental'],
      ['Perigo de dano', 'Exigido', 'Dispensado'],
      ['Pedido antes da ação principal', 'Sim', 'Não'],
      ['Sem ouvir o réu', 'Sim', 'Só nos incisos II e III'],
    ],
  },
  mnemonicos: [
    ['PP na urgência', 'Probabilidade + Perigo', 'Faltou um, não há tutela de urgência.'],
    ['ADTC', 'Abuso de defesa, Depósito, Tese firmada, Contraprova ausente', 'Os quatro casos da evidência.'],
  ],
  dicas: ['Se o enunciado diz “independentemente de perigo de dano”, pense em evidência.', 'Prazo do Estado em dobro não vale quando a lei já fixa prazo específico para o ente.'],
  pegadinhas: [
    ['Prazo do CPC conta em dias úteis.', 'Contar corridos, como no processo penal.'],
    ['Evidência dispensa perigo.', 'Exigir os requisitos da urgência.'],
    ['O MS tem prazo de 120 dias.', 'Trocar por 90 ou 180 dias.'],
  ],
  armadilha: 'A questão exige perigo de dano para a tutela da evidência.',
  exemplo: {
    titulo: 'Candidato eliminado',
    cenario: 'Um candidato é eliminado do teste físico por erro evidente de cronometragem registrado em vídeo, e a etapa seguinte é em três dias.',
    passos: ['Há prova pré-constituída: cabe mandado de segurança.', 'A liminar pede fundamento relevante e risco de ineficácia.', 'O prazo é de 120 dias da ciência do ato.'],
    conclusao: 'A liminar pode garantir a participação na próxima fase, sem julgar o mérito.',
  },
  quiz: [
    ['Como se contam os prazos processuais em dias no CPC?', ['Em dias corridos', 'Só em dias úteis', 'Em horas', 'Em dobro para todos'], 1, 'É o art. 219. No processo penal, a contagem é corrida.'],
    ['O que diferencia a tutela da evidência?', ['Exige caução', 'Dispensa perigo de dano', 'Só cabe em recurso', 'Exige acordo'], 1, 'O art. 311 dispensa a demonstração de perigo de dano ou de risco ao resultado útil.'],
  ],
});

export const AULA_DL667_R200 = aula({
  id: 'mil-dl667-r200',
  titulo: 'Decreto-Lei nº 667/1969 e R-200 (Decreto nº 88.777/1983)',
  subtitulo: 'O que sobrou do DL 667 depois da Lei nº 14.751/2023, conceitos do R-200 e proteção social dos militares',
  disciplina: 'direito-militar-estadual',
  base: [
    'Decreto-Lei nº 667/1969, arts. 3º, 18 a 20 e 24 a 24-J',
    'Decreto nº 88.777/1983 (R-200), arts. 1º e 2º',
    'Lei nº 13.954/2019 e Lei nº 14.751/2023',
  ],
  resumo:
    'O DL 667 organizou as polícias militares por mais de 50 anos. A Lei Orgânica Nacional de 2023 revogou a maior parte dele, mas manteve pontos que os editais continuam pedindo: competência das PMs, disciplina e as normas gerais de inatividade e pensão. O R-200 é cobrado pelos conceitos.',
  secoes: [
    [
      'O que mudou em 2023',
      'A Lei nº 14.751/2023 revogou os artigos sobre definição, estrutura, efetivo, instrução, armamento e a competência da Inspetoria-Geral das Polícias Militares. Continuam no texto do DL 667 o art. 3º, com a competência das PMs, os arts. 18 a 20, sobre justiça e disciplina, e os arts. 24 a 24-J, com a proteção social. Quando o edital citar o decreto-lei, confira a data: provas anteriores a dezembro de 2023 cobravam o texto inteiro.',
      ['A Lei Orgânica Nacional não revogou o decreto-lei por completo.'],
    ],
    [
      'Competência das PMs (art. 3º)',
      'Cabe às polícias militares executar com exclusividade, ressalvadas as missões das Forças Armadas, o policiamento ostensivo fardado; atuar de maneira preventiva, como força de dissuasão, onde se presuma possível a perturbação da ordem; e atuar de maneira repressiva em caso de perturbação, antes do eventual emprego das Forças Armadas. A banca costuma trocar “preventiva” por “repressiva” nessas alíneas.',
      ['Dissuasão = prevenção. Repressão vem antes das Forças Armadas.'],
    ],
    [
      'Conceitos do R-200',
      'Policiamento ostensivo é a ação exclusiva das PMs em que o homem ou a fração é identificado de relance pela farda, pelo equipamento ou pela viatura. Manutenção da ordem pública é o exercício dinâmico do poder de polícia, no campo da segurança pública, por atuações predominantemente ostensivas. Ordem pública é o conjunto de regras formais que regulam as relações sociais e garantem convivência harmoniosa e pacífica. Posto é o grau do oficial; graduação, o da praça. Uniforme e farda têm o mesmo significado.',
      ['Perturbação da ordem é conduzida pelo governo estadual; grave perturbação supera a capacidade do estado.'],
    ],
    [
      'Tipos de policiamento ostensivo',
      'O R-200 lista: ostensivo geral, urbano e rural; de trânsito; florestal e de mananciais; rodoviário e ferroviário nas estradas estaduais; portuário; fluvial e lacustre; de radiopatrulha terrestre e aérea; de segurança externa dos estabelecimentos penais do estado; e outros fixados em lei estadual. A segurança externa de presídios vem sendo assumida pelas polícias penais desde a EC 104/2019.',
    ],
    [
      'Inatividade e pensão (arts. 24-A a 24-C)',
      'Incluídos em 2019, valem para todos os estados. A remuneração na inatividade a pedido é integral com 35 anos de serviço, sendo ao menos 30 de atividade militar; abaixo disso, proporcional. É irredutível e revista na mesma data da ativa, regra chamada de integralidade e paridade. A pensão militar é igual à remuneração do militar. Ativos, inativos e pensionistas contribuem sobre a totalidade da remuneração, e o ente cobre a insuficiência. Quem já estava em atividade em 2019 segue regra de transição.',
      ['35 anos de serviço, 30 de atividade militar.'],
    ],
  ],
  tabela: {
    titulo: 'Conceitos que a banca troca',
    colunas: ['Conceito', 'Definição curta', 'Troca comum'],
    linhas: [
      ['Posto', 'Grau do oficial', 'Graduação'],
      ['Graduação', 'Grau da praça', 'Posto'],
      ['Adestramento', 'Exercitar o já instruído', 'Instrução inicial'],
      ['Agregação', 'Deixa de ocupar vaga e fica sem número', 'Reversão'],
      ['Controle operacional', 'Acompanhar a execução', 'Comando operacional'],
    ],
  },
  mnemonicos: [
    ['PO-OF, GRA-PRA', 'POsto é de OFicial; GRAduação é de PRAça', 'Vale em todos os estatutos militares.'],
    ['35/30', '35 anos de serviço, 30 de natureza militar', 'Inatividade integral a pedido.'],
  ],
  dicas: ['Leia se o edital é anterior à Lei nº 14.751/2023.', 'No R-200, decore policiamento ostensivo, manutenção da ordem e ordem pública com as palavras do texto.'],
  pegadinhas: [
    ['O art. 18 do DL 667 vedava prisão disciplinar, mas a lei que o alterou foi derrubada pelo STF.', 'Afirmar que a prisão disciplinar está proibida em todo o país.'],
    ['A PM atua preventivamente como força de dissuasão.', 'Atribuir a dissuasão às Forças Armadas.'],
    ['A pensão militar é igual à remuneração.', 'Reduzir a 60% ou 70%.'],
  ],
  armadilha: 'O texto do art. 18 ainda aparece com a redação da Lei nº 13.967/2019, que o STF declarou inconstitucional por invadir iniciativa dos governadores.',
  exemplo: {
    titulo: 'Identificação do policiamento',
    cenario: 'Uma equipe com farda e viatura caracterizada percorre uma feira para evitar furtos.',
    passos: ['O público identifica a equipe de relance.', 'Não há crime em curso: a atuação é preventiva.', 'É policiamento ostensivo geral, exclusivo da PM.'],
    conclusao: 'Se a equipe estivesse à paisana, não seria policiamento ostensivo.',
  },
  jurisprudencia: ['STF, ADI 6.595: declarou inconstitucional a Lei nº 13.967/2019, que extinguia a prisão disciplinar.'],
  quiz: [
    ['Como o R-200 chama o grau hierárquico da praça?', ['Posto', 'Patente', 'Graduação', 'Cargo'], 2, 'Posto é do oficial; graduação, da praça.'],
    ['Qual ponto do DL 667 continua em vigor após a Lei nº 14.751/2023?', ['Fixação de efetivo pela União', 'Normas de inatividade dos arts. 24-A e seguintes', 'Inspetoria-Geral das PMs', 'Estrutura das unidades'], 1, 'As normas gerais de inatividade e pensão, incluídas em 2019, foram mantidas.'],
  ],
});

export const AULA_ESTATUTO_MILITARES = aula({
  id: 'mil-estatuto-militares-6880',
  titulo: 'Estatuto dos Militares (Lei nº 6.880/1980)',
  subtitulo: 'Hierarquia, valores, ética, transgressões, conselhos, agregação, inatividade e exclusão nas Forças Armadas',
  disciplina: 'direito-militar',
  base: [
    'Lei nº 6.880/1980, arts. 3º, 14 a 17, 27 a 35, 42 a 49, 63, 64, 80 a 98, 104 a 106, 115 e 125',
    'Lei nº 13.954/2019 (mudanças de inatividade)',
    'CF, art. 142',
  ],
  resumo:
    'É a lei de base das Forças Armadas e o modelo de quase todos os estatutos estaduais. Quem domina hierarquia, precedência, agregação e reserva aqui aprende o estatuto do próprio estado comparando as diferenças de prazo e de idade.',
  secoes: [
    [
      'Quem é militar',
      'São militares os membros das Forças Armadas, em razão de sua destinação constitucional. Na ativa estão os de carreira, os temporários, os da reserva convocados e os alunos de órgãos de formação. Na inatividade, os da reserva remunerada e os reformados. Reserva remunerada mantém o militar sujeito a prestação de serviço por convocação ou mobilização; reformado está dispensado definitivamente.',
      ['O reformado não volta ao serviço; o da reserva pode ser convocado.'],
    ],
    [
      'Hierarquia, disciplina e precedência',
      'Hierarquia é a ordenação da autoridade em níveis diferentes, por postos e graduações; dentro do mesmo grau, pela antiguidade. Disciplina é a rigorosa observância e o acatamento integral das leis, regulamentos e normas. As duas devem ser mantidas também entre ativa, reserva e reformados. Posto é o grau do oficial, confirmado em Carta Patente; graduação é o da praça. Guardas-marinha, aspirantes e alunos são praças especiais. A antiguidade conta da data da promoção; se houver empate e os critérios anteriores não resolverem, o mais velho é o mais antigo.',
      ['Autoridade e responsabilidade crescem com o grau hierárquico.'],
    ],
    [
      'Valor, ética e dever',
      'São manifestações do valor militar: patriotismo, civismo e culto das tradições, fé na missão, espírito de corpo, amor à profissão das armas e aprimoramento técnico-profissional (art. 27). A ética reúne condutas, como amar a verdade, respeitar a dignidade da pessoa e abster-se de usar o posto para obter facilidades (art. 28). Os deveres são seis: dedicação e fidelidade à Pátria, culto aos símbolos nacionais, probidade e lealdade, disciplina e respeito à hierarquia, cumprimento das obrigações e das ordens e tratar o subordinado com dignidade e urbanidade (art. 31).',
      ['Aprimoramento técnico é valor; probidade é dever; amar a verdade é ética.'],
    ],
    [
      'Violação e conselhos',
      'Violar obrigação ou dever é crime, contravenção ou transgressão disciplinar. No concurso de crime militar e transgressão da mesma natureza, aplica-se só a pena do crime. A violação da ética é mais grave quanto maior o grau de quem a comete. Impedimento, detenção e prisão disciplinar não passam de 30 dias. O oficial presumivelmente incapaz vai a Conselho de Justificação, julgado pelo Superior Tribunal Militar em tempo de paz; aspirante, guarda-marinha e praça com estabilidade vão a Conselho de Disciplina, julgado em última instância pelo comandante da Força.',
      ['Justificação é para oficial; Disciplina é para praça estável e praça especial.'],
    ],
    [
      'Situações especiais',
      'Agregação: o militar da ativa deixa de ocupar vaga na escala hierárquica e permanece sem número. Reversão: volta ao quadro quando cessa o motivo. Excedente: situação transitória de quem reverte ou é promovido por bravura sem haver vaga. Ausente é quem falta por mais de 24 horas consecutivas sem comunicar; a deserção segue o Código Penal Militar, que exige mais de 8 dias. Afastamentos: núpcias e luto, 8 dias; instalação, até 10; trânsito, até 30.',
      ['Ausente: mais de 24 horas. Desertor: mais de 8 dias.'],
    ],
    [
      'Inatividade e desligamento',
      'Desde a Lei nº 13.954/2019, a reserva a pedido exige 35 anos de serviço, com no mínimo 30 de atividade militar (25 para oficiais de certos quadros). De ofício, ocorre pela idade-limite do posto, entre outros casos. A reforma é sempre de ofício: por idade na reserva, incapacidade definitiva ou condenação. Demissão se aplica só a oficiais; exclusão a bem da disciplina, só a praças estáveis e praças especiais. O oficial só perde o posto e a patente por decisão de tribunal militar.',
      ['Demissão é palavra de oficial.'],
    ],
  ],
  tabela: {
    titulo: 'Oficial x praça',
    colunas: ['Tema', 'Oficial', 'Praça'],
    linhas: [
      ['Grau hierárquico', 'Posto', 'Graduação'],
      ['Conselho', 'Justificação', 'Disciplina'],
      ['Saída punitiva', 'Demissão, após perda do posto', 'Exclusão a bem da disciplina'],
      ['Documento', 'Carta Patente', 'Ato da autoridade competente'],
    ],
  },
  mnemonicos: [
    ['PA-CI-FÉ-ES-AM-A', 'PAtriotismo, CIvismo, FÉ na missão, ESpírito de corpo, AMor à profissão, Aprimoramento', 'Os seis valores do art. 27.'],
    ['JU-OF, DI-PRA', 'JUstificação de OFicial, DIsciplina de PRAça', 'Nunca troque os conselhos.'],
    ['8-8-10-30', 'Núpcias, luto, instalação e trânsito', 'Dias de afastamento do art. 64.'],
  ],
  dicas: [
    'Separe as três listas (valor, ética e dever): a banca mistura itens entre elas.',
    'Estude o estatuto do seu estado anotando só o que muda em relação a este.',
  ],
  pegadinhas: [
    ['Agregado permanece na escala sem número.', 'Dizer que ele é excluído do quadro.'],
    ['Hierarquia vale entre ativa e inatividade.', 'Restringir ao pessoal da ativa.'],
    ['A reforma é de ofício.', 'Afirmar que pode ser pedida.'],
  ],
  armadilha: 'A questão descreve o Conselho de Disciplina para um capitão. Oficial responde a Conselho de Justificação.',
  exemplo: {
    titulo: 'Sargento que falta ao quartel',
    cenario: 'Um sargento de carreira falta ao serviço na segunda-feira e não avisa. Na quarta-feira continua ausente.',
    passos: ['Passadas 24 horas consecutivas, ele é considerado ausente.', 'Só será desertor se a ausência passar de 8 dias.', 'Mesmo que volte antes, pode responder por transgressão disciplinar.'],
    conclusao: 'Na quarta-feira ele é ausente, ainda não desertor.',
  },
  quiz: [
    ['Qual item é manifestação do valor militar?', ['Culto aos símbolos nacionais', 'Aprimoramento técnico-profissional', 'Amar a verdade', 'Probidade'], 1, 'Está no art. 27, VI. Os outros são deveres (art. 31) ou preceito de ética (art. 28).'],
    ['Quem julga o processo do Conselho de Justificação em tempo de paz?', ['Comandante da OM', 'Superior Tribunal Militar', 'Ministro da Defesa', 'STF'], 1, 'Art. 48, § 2º: o STM, em instância única.'],
  ],
});

export const AULA_SEGURANCA_INCENDIO = aula({
  id: 'cbm-seguranca-incendio-panico',
  titulo: 'Segurança contra Incêndio e Pânico: Lei nº 13.425/2017 e Medidas de Proteção',
  subtitulo: 'Vistoria, competências do bombeiro e do município, interdição, saídas de emergência e sistemas preventivos',
  disciplina: 'aph-incendio',
  base: ['Lei nº 13.425/2017 (Lei Kiss), arts. 2º a 5º', 'CF, art. 144, V e § 5º', 'Regulamentos estaduais de segurança contra incêndio e pânico'],
  resumo:
    'O tema junta a lei federal criada depois da tragédia da boate Kiss com as medidas que o bombeiro confere na vistoria. Saiba quem aprova o quê: o Corpo de Bombeiros analisa e fiscaliza a prevenção; o município emite o alvará, preso ao laudo dos bombeiros.',
  secoes: [
    [
      'Quem faz o quê',
      'Cabe ao Corpo de Bombeiros Militar planejar, analisar, avaliar, vistoriar, aprovar e fiscalizar as medidas de prevenção em estabelecimentos, edificações e áreas de reunião de público, com poder de aplicar advertência, multa, interdição e embargo conforme a lei estadual. O município edita normas especiais no planejamento urbano e emite o alvará. A validade do alvará fica condicionada à do laudo dos bombeiros. Município sem unidade de bombeiros pode manter serviço próprio por convênio com a corporação.',
      ['Interditar é competência expressa do Corpo de Bombeiros.'],
    ],
    [
      'Locais abrangidos',
      'As normas especiais valem para locais de comércio, serviços e reunião de público com ocupação simultânea potencial de 100 pessoas ou mais. Abaixo de 100, valem mesmo assim se o local for ocupado principalmente por idosos, crianças ou pessoas com dificuldade de locomoção, ou se guardar grande quantidade de material muito inflamável. Alcançam também prédios públicos e instalações temporárias.',
      ['O número é 100, contado pela capacidade, não pelo público do dia.'],
    ],
    [
      'Alto risco',
      'Constatada condição de alto risco pelo município ou pelos bombeiros, o local é interditado imediatamente por quem constatou. A defesa e o contraditório vêm depois, em processo administrativo. É exemplo clássico de contraditório diferido: a urgência autoriza agir antes, sem suprimir a defesa.',
    ],
    [
      'Medidas passivas e ativas',
      'Proteção passiva faz parte da construção e age sem acionamento: afastamento entre prédios, compartimentação, paredes e portas corta-fogo, controle de materiais de acabamento, saídas de emergência. Proteção ativa precisa ser acionada, por pessoa ou por sistema: extintores, hidrantes e mangotinhos, chuveiros automáticos, detecção e alarme, iluminação de emergência. O chuveiro automático (sprinkler) só abre onde o calor rompe o bulbo, e não todos ao mesmo tempo.',
      ['Compartimentar é impedir que o fogo passe de um ambiente para outro.'],
    ],
    [
      'Saídas e pânico',
      'Saída de emergência deve ficar desobstruída, sinalizada e iluminada, com portas que abrem no sentido da fuga em locais de grande público. Barra antipânico permite abrir empurrando. O pânico mata por compressão e por escolha da mesma saída por onde se entrou; por isso contam a largura, a quantidade e a distribuição das saídas. Elevador comum não é rota de fuga. Escada enclausurada protege a fuga da fumaça, que é a principal causa de morte em incêndio.',
      ['A fumaça mata antes da chama.'],
    ],
  ],
  tabela: {
    titulo: 'Proteção passiva x ativa',
    colunas: ['Medida', 'Tipo', 'Função'],
    linhas: [
      ['Porta corta-fogo', 'Passiva', 'Compartimentar'],
      ['Escada enclausurada', 'Passiva', 'Proteger a fuga'],
      ['Extintor', 'Ativa', 'Princípio de incêndio'],
      ['Hidrante', 'Ativa', 'Combate com linha de mangueira'],
      ['Sprinkler', 'Ativa', 'Controle automático no foco'],
      ['Detector de fumaça', 'Ativa', 'Aviso antecipado'],
    ],
  },
  mnemonicos: [
    ['AMIE', 'Advertência, Multa, Interdição, Embargo', 'Sanções que o bombeiro pode aplicar na fiscalização.'],
    ['PAREDE é passiva', 'Se está construído e não liga, é proteção passiva', 'Porta corta-fogo é passiva, extintor é ativo.'],
  ],
  dicas: ['Procure na questão quem emite cada documento: laudo é dos bombeiros, alvará é do município.', 'Regras numéricas de extintor e hidrante mudam por estado: siga a norma citada no edital.'],
  pegadinhas: [
    ['O alvará depende da validade do laudo dos bombeiros.', 'Tratar os dois como independentes.'],
    ['Local com menos de 100 pessoas pode ser alcançado.', 'Excluir creche ou asilo por causa da lotação.'],
    ['Sprinkler abre só onde há calor.', 'Dizer que todos abrem juntos.'],
  ],
  armadilha: 'Afirmar que a interdição por alto risco depende de processo administrativo prévio. A defesa é posterior.',
  exemplo: {
    titulo: 'Casa de shows',
    cenario: 'Na vistoria, os bombeiros encontram a única saída trancada e espuma inflamável no teto, com show marcado para a noite.',
    passos: ['Há condição de alto risco.', 'O próprio Corpo de Bombeiros interdita na hora.', 'O dono apresenta defesa depois, em processo administrativo.'],
    conclusao: 'A interdição imediata é legal e não viola a ampla defesa.',
  },
  quiz: [
    ['Qual destas é medida de proteção passiva?', ['Extintor', 'Hidrante', 'Chuveiro automático', 'Parede corta-fogo'], 3, 'A proteção passiva faz parte da construção. As demais precisam ser acionadas.'],
    ['Quem interdita o local ao constatar alto risco?', ['Só o juiz', 'Só o prefeito', 'O ente que constatou, município ou bombeiros', 'O Ministério Público'], 2, 'Art. 5º, § 4º, da Lei nº 13.425/2017.'],
  ],
});
