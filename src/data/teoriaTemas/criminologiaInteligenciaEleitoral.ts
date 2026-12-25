import type { ModuloDisciplinaTeoria, TopicoTeoriaItem } from '../teoriaCompleta';
import { aula } from './construtor';

export const AULAS_CRIMINOLOGIA_INTELIGENCIA: TopicoTeoriaItem[] = [
  aula({
    id: 'crim-prevencao-vitimologia-reacao',
    titulo: 'Criminologia: Teorias Sociológicas, Vitimologia, Prevenção e Reação ao Crime',
    subtitulo: 'Consenso e conflito, etiquetamento, janelas quebradas, prevenção primária a terciária e justiça restaurativa',
    disciplina: 'criminologia',
    base: [
      'Objetos da criminologia: delito, delinquente, vítima e controle social; método empírico e interdisciplinar',
      'Teorias do consenso: Escola de Chicago, associação diferencial, anomia e subcultura; do conflito: etiquetamento e crítica',
      'Prevenção primária, secundária e terciária; reação dissuasória, ressocializadora e restauradora',
    ],
    resumo:
      'A criminologia observa a realidade; o Direito Penal valora e pune. As questões dão uma frase e pedem o nome da teoria, então associe autor, palavra-chave e exemplo. Em prevenção, pergunte a quem a medida se dirige: a todos, ao lugar de risco ou a quem já foi condenado.',
    secoes: [
      [
        'Conceito e escolas',
        'Ciência empírica, indutiva e interdisciplinar que estuda o crime como fato social. Clássica (Beccaria, Carrara): livre-arbítrio, crime como ente jurídico, método dedutivo. Positiva (Lombroso, Ferri, Garofalo): determinismo, método experimental, criminoso nato, fatores sociais e periculosidade. Terza Scuola: meio-termo. Correcionalista: criminoso como ser inferior que precisa de proteção e correção.',
        ['Lombroso: antropologia. Ferri: sociologia. Garofalo: psicologia e o termo criminologia.'],
      ],
      [
        'Teorias do consenso',
        'Escola de Chicago: desorganização social da cidade e zonas concêntricas; dela vêm as janelas quebradas e o espaço defensável. Associação diferencial (Sutherland): crime se aprende no convívio, inclusive o de colarinho branco. Anomia (Durkheim e Merton): distância entre metas e meios; adaptações: conformidade, inovação, ritualismo, evasão e rebelião. Subcultura delinquente (Cohen): grupo com valores próprios, conduta não utilitária, maliciosa e negativista. Neutralização (Sykes e Matza): justificativas para calar a culpa.',
        ['Inovação é aceitar a meta e usar meio ilícito.', 'Janelas quebradas: desordem pequena sem resposta atrai crime maior.'],
      ],
      [
        'Teorias do conflito',
        'Etiquetamento ou labelling approach (Becker, Goffman): o desvio não está no ato, e sim na reação social; a primeira punição gera estigma e leva à desviação secundária e à carreira criminosa. Criminologia crítica (Baratta): de base marxista, vê o sistema penal como seletivo e desigual. Correntes: neorrealismo de esquerda, direito penal mínimo e abolicionismo. Também a criminologia feminista e a que estuda raça.',
        ['Etiquetamento troca a pergunta "por que cometeu?" por "por que foi rotulado?".', 'Garantismo (Ferrajoli) não é abolicionismo: limita o poder de punir, não o elimina.'],
      ],
      [
        'Vitimologia e cifras',
        'Vitimização primária: efeitos diretos do crime. Secundária: sofrimento causado pelas instâncias formais, como perguntas humilhantes; é crime de violência institucional (art. 15-A da Lei 13.869). Terciária: abandono pela comunidade e pelo Estado. Mendelsohn classificou a vítima pelo grau de culpa. Cifra negra: crimes que não chegam ao conhecimento oficial. Dourada: os de colarinho branco. Cinza: registrados e resolvidos sem processo. Amarela: violência policial não denunciada. Verde: ambientais. Rosa: homofobia.',
        ['Depoimento especial e escuta especializada (Lei 13.431) evitam a revitimização.'],
      ],
      [
        'Prevenção e reação',
        'Primária: raiz do conflito, para toda a população, a médio e longo prazo, com educação, emprego e saúde. Secundária: onde e quando o crime ocorre, a curto prazo, com policiamento, iluminação e programas para grupos de risco. Terciária: para o preso, contra a reincidência. Reação dissuasória: punir e intimidar. Ressocializadora: reintegrar. Restauradora ou integradora: reparar o dano com participação de vítima, autor e comunidade, como a mediação. Pena: prevenção geral mira a sociedade; especial, o condenado; positiva reafirma ou reeduca; negativa intimida ou neutraliza.',
        ['Mediação não é punição.', 'Policiamento em área de risco é prevenção secundária.'],
      ],
    ],
    tabela: {
      titulo: 'Tipos de prevenção',
      colunas: ['Prevenção', 'Dirigida a', 'Prazo', 'Exemplo'],
      linhas: [
        ['Primária', 'Toda a sociedade', 'Médio e longo', 'Escola, emprego, moradia'],
        ['Secundária', 'Locais e grupos de risco', 'Curto e médio', 'Policiamento, iluminação'],
        ['Terciária', 'Condenado', 'Depois do crime', 'Trabalho e estudo na prisão'],
      ],
    },
    mnemonicos: [
      ['CASA é consenso', 'Chicago, Associação diferencial, Subcultura e Anomia', 'As quatro teorias do consenso.'],
      ['Raiz, Risco, Réu', 'Primária, secundária e terciária', 'A quem se dirige cada prevenção.'],
    ],
    dicas: [
      'Rótulo, estigma e carreira criminosa: etiquetamento.',
      'Metas sociais sem meios para todos: anomia de Merton.',
    ],
    pegadinhas: [
      ['A prevenção primária é a mais eficaz a longo prazo.', 'Atribuí-la à polícia.'],
      ['Labelling é teoria do conflito.', 'Colocá-lo no consenso.'],
      ['Cifra negra é o crime não conhecido.', 'Confundir com crime sem solução.'],
    ],
    armadilha: 'Subcultura rejeita os valores dominantes dentro de um grupo; na contracultura, a ruptura é global e contestadora. Bancas usam os dois termos na mesma alternativa.',
    exemplo: {
      titulo: 'Praça abandonada',
      cenario: 'A prefeitura troca lâmpadas, apaga pichações e coloca guardas numa praça com furtos.',
      passos: [
        'Medida sobre o lugar do crime: prevenção secundária.',
        'Combate a sinais de abandono: janelas quebradas.',
        'Origem teórica: Escola de Chicago.',
      ],
      conclusao: 'Se a prefeitura abrisse escolas e vagas de trabalho para todo o bairro, seria prevenção primária.',
    },
    quiz: [
      ['Assistência ao preso para evitar reincidência é prevenção:', ['Primária', 'Secundária', 'Terciária', 'Situacional'], 2, 'Dirige-se ao condenado.'],
      ['A teoria da associação diferencial é de:', ['Merton', 'Sutherland', 'Becker', 'Cohen'], 1, 'O crime se aprende.'],
    ],
  }),
  aula({
    id: 'int-atividade-inteligencia-pni-sisbin',
    titulo: 'Atividade de Inteligência: PNI, Sisbin, Contrainteligência e Análise de Risco',
    subtitulo: 'Produção de conhecimento, ameaças, vulnerabilidades, sigilo e controle externo',
    disciplina: 'atividade-inteligencia',
    base: [
      'Lei 9.883/1999: cria o Sisbin e a ABIN; CF, art. 49, X-A e XXIX (EC 142/2026): o Congresso fiscaliza a atividade e fixa a Política Nacional de Inteligência',
      'Decreto 8.793/2016: Política Nacional de Inteligência (PNI), com pressupostos e 11 ameaças principais',
      'Decreto 11.693/2023: organização do Sisbin',
    ],
    resumo:
      'Inteligência produz conhecimento para quem decide; não é investigação criminal e não produz, em regra, prova. Tem dois ramos: Inteligência e Contrainteligência. A prova do CEBRASPE de 2026 cobrou ameaça, vulnerabilidade, risco, ciclo flexível e controle.',
    secoes: [
      [
        'Conceito e ramos',
        'Exercício permanente de ações especializadas para produzir e difundir conhecimento e assessorar autoridades no planejamento e na execução de políticas de Estado. Inteligência: conhecimento sobre fatos de dentro e de fora do país, que influenciem o processo decisório. Contrainteligência: prevenir, detectar, obstruir e neutralizar a inteligência adversa e proteger dados, pessoas, áreas e meios. A atuação pode ser reativa, por demanda, ou proativa, ao antecipar ameaças e oportunidades.',
        ['A atividade não termina na produção de relatórios: inclui neutralizar ameaças.'],
      ],
      [
        'Pressupostos da PNI',
        'Obediência à Constituição e às leis; atividade exclusiva de Estado; assessoramento oportuno; atividade especializada; conduta ética; abrangência; e caráter permanente. A PNI fixa parâmetros e limites para o Sisbin e tem como objetivo contribuir para a segurança e os interesses do Estado e da sociedade. O sigilo existe, mas não afasta o controle do Congresso, exercido pela Comissão Mista de Controle das Atividades de Inteligência (CCAI). A EC 142/2026 levou o tema para a Constituição: fiscalizar a inteligência e fixar a PNI são competências exclusivas do Congresso (art. 49), e editar normas gerais sobre a atividade é competência privativa da União (art. 22, XXXI).',
        ['A atividade respeita sempre direitos e garantias fundamentais.'],
      ],
      [
        'Ameaças da PNI',
        'São onze: espionagem; sabotagem; interferência externa; ações contrárias à soberania nacional; ataques cibernéticos; terrorismo; atividades ilegais com bens de uso dual e tecnologias sensíveis; armas de destruição em massa; criminalidade organizada; corrupção; e ações contrárias ao Estado Democrático de Direito. O ambiente internacional é sempre considerado.',
        ['Corrupção está na lista de ameaças, o que surpreende muitos candidatos.'],
      ],
      [
        'Ciclo e produção do conhecimento',
        'Planejamento, reunião de dados, processamento ou análise, produção e difusão. O ciclo é flexível: as fases podem se sobrepor e ser revistas. A doutrina distingue informe, informação, apreciação e estimativa, conforme o grau de certeza e a projeção para o futuro. Fontes: abertas (OSINT), humanas (HUMINT), de sinais (SIGINT), de imagem (IMINT) e cibernéticas. A avaliação cruza a idoneidade da fonte e a veracidade do conteúdo.',
        ['Informação traduz certeza; informe, certeza, opinião ou dúvida sobre fato; estimativa projeta o futuro.'],
      ],
      [
        'Risco, segurança e sigilo',
        'Ameaça é o que pode causar dano, por ação humana ou da natureza. Vulnerabilidade é a fragilidade do próprio alvo. Risco combina probabilidade, vulnerabilidade e impacto. A segurança orgânica protege pessoal, documentação, instalações, comunicações e tecnologia. Atributos da informação: confidencialidade, integridade, disponibilidade e autenticidade. A classificação segue a necessidade e pode ser revista; ninguém deve receber informação só pelo cargo: vale a necessidade de conhecer.',
        ['A classificação não é definitiva: pode ser reavaliada.'],
      ],
    ],
    tabela: {
      titulo: 'Inteligência policial x investigação',
      colunas: ['Ponto', 'Inteligência', 'Investigação'],
      linhas: [
        ['Finalidade', 'Assessorar a decisão', 'Apurar autoria e materialidade'],
        ['Produto', 'Conhecimento', 'Prova'],
        ['Destinatário', 'Quem decide', 'Ministério Público e juiz'],
        ['Tempo', 'Permanente', 'Fato determinado'],
      ],
    },
    mnemonicos: [
      ['AMEAÇA vem, VULNERABILIDADE tem', 'A ameaça vem de fora do alvo; a vulnerabilidade está no alvo', 'Risco é o encontro das duas, com impacto.'],
      ['CIDA', 'Confidencialidade, Integridade, Disponibilidade e Autenticidade', 'Atributos da informação.'],
    ],
    dicas: [
      'Item que nega o controle externo por causa do sigilo está errado.',
      'Item que chama o ciclo de "linear e inflexível" está errado.',
    ],
    pegadinhas: [
      ['A inteligência atua dentro e fora do território.', 'Limitá-la ao território brasileiro.'],
      ['Vulnerabilidade é do alvo.', 'Definir como capacidade do agente adverso.'],
      ['A atividade é permanente.', 'Tratá-la como resposta a crises.'],
    ],
    armadilha: 'Contrainteligência não é "contra a inteligência policial": é proteção contra a inteligência do adversário.',
    exemplo: {
      titulo: 'Pendrive na recepção',
      cenario: 'Um setor de inteligência deixa computadores ligados sem senha na recepção. Há notícia de grupo tentando obter nomes de informantes.',
      passos: [
        'Grupo interessado nos nomes: ameaça.',
        'Computador sem senha: vulnerabilidade.',
        'Exposição de informantes: impacto grave.',
        'Medida: segurança orgânica e controle de acesso.',
      ],
      conclusao: 'O risco é alto, e corrigir a vulnerabilidade é o que está ao alcance imediato do órgão.',
    },
    quiz: [
      ['Detectar e neutralizar a inteligência adversa é função da:', ['Investigação criminal', 'Contrainteligência', 'Corregedoria', 'Ouvidoria'], 1, 'Segundo ramo da atividade.'],
      ['O controle externo da atividade de inteligência é exercido pelo:', ['STF', 'Congresso Nacional', 'TCU, com exclusividade', 'CNJ'], 1, 'Art. 6º da Lei 9.883/1999 e art. 49, X-A, da Constituição (EC 142/2026).'],
    ],
  }),
];

export const MODULO_ELEITORAL: ModuloDisciplinaTeoria = {
  id: 'direito-eleitoral',
  nome: 'Direito Eleitoral',
  sigla: 'ELEIT',
  concursosAlvo: ['pf-agente'],
  descricao: 'Alistamento, justiça eleitoral, convenções, registro, propaganda, crimes e atuação policial nas eleições.',
  topicos: [
    aula({
      id: 'eleit-alistamento-justica-registro',
      titulo: 'Alistamento, Justiça Eleitoral, Partidos e Registro de Candidatura',
      subtitulo: 'Órgãos, domicílio, convenções, prazos, inelegibilidade e ações eleitorais',
      disciplina: 'dir-eleitoral',
      base: [
        'Arts. 14 a 17 e 118 a 121 da CF: direitos políticos, partidos e Justiça Eleitoral',
        'Código Eleitoral (Lei 4.737/1965), Lei 9.504/1997 (eleições) e Lei 9.096/1995 (partidos)',
        'LC 64/1990: inelegibilidades, com as mudanças da LC 135/2010 e da LC 219/2025',
      ],
      resumo:
        'A Justiça Eleitoral tem quatro órgãos: TSE, TRE, juízes e juntas. Decore o calendário: filiação e domicílio 6 meses antes, convenções de 20 de julho a 5 de agosto, registro até 15 de agosto e propaganda a partir do dia 16. Em 2025, a LC 219 mudou a contagem de várias inelegibilidades.',
      secoes: [
        [
          'Justiça Eleitoral',
          'TSE: no mínimo sete membros (três do STF, dois do STJ e dois advogados nomeados pelo Presidente). TRE: sete (dois desembargadores, dois juízes de direito, um juiz federal e dois advogados). Mandato de dois anos, por no máximo dois biênios consecutivos. As juntas apuram e expedem diploma em eleição municipal. Além de julgar, a Justiça Eleitoral administra eleições, responde a consultas em tese e expede instruções. Decisão do TSE é irrecorrível, salvo a que contraria a Constituição ou nega habeas corpus ou mandado de segurança.',
          ['Juiz eleitoral é juiz de direito.', 'Prefeito é julgado por crime eleitoral no TRE.'],
        ],
        [
          'Alistamento e domicílio',
          'Obrigatório para maiores de 18; facultativo para analfabetos, maiores de 70 e jovens de 16 e 17 anos. Não se alistam estrangeiros e conscritos no serviço militar obrigatório. O alistamento fecha 150 dias antes da eleição. Domicílio eleitoral é mais amplo que o civil: basta vínculo familiar, profissional, social ou afetivo. Transferência exige, em regra, um ano do alistamento anterior e três meses de residência. Condenado definitivo tem os direitos políticos suspensos enquanto durarem os efeitos da condenação.',
          ['Desde a EC 142/2026, a prisão provisória também suspende os direitos políticos durante o recolhimento (art. 15, III-A). Antes, o preso provisório votava.'],
        ],
        [
          'Partidos e convenções',
          'O partido adquire personalidade no registro civil e depois registra o estatuto no TSE. Tem caráter nacional e autonomia interna. Coligação só em eleição majoritária; federação partidária une partidos por no mínimo quatro anos e vale também para a proporcional. Convenções: de 20 de julho a 5 de agosto do ano da eleição. Registro: até as 19 horas de 15 de agosto. Cada partido lança, na proporcional, até 100% das vagas mais um, com mínimo de 30% e máximo de 70% de cada gênero.',
          ['Coligação proporcional está proibida desde a EC 97/2017.', 'Candidatura avulsa não é permitida.'],
        ],
        [
          'Elegibilidade e inelegibilidade',
          'Condições: nacionalidade brasileira, direitos políticos, alistamento, domicílio na circunscrição e filiação por 6 meses e idade mínima (35 presidente e senador; 30 governador; 21 deputado, prefeito e juiz de paz; 18 vereador). Inelegibilidade reflexa: cônjuge e parentes até o segundo grau do chefe do Executivo, no território dele, salvo se já tiver mandato e buscar reeleição. A Ficha Limpa torna inelegível por 8 anos quem foi condenado por órgão colegiado em certos crimes. A LC 219/2025 antecipou o início da contagem em casos como perda de mandato e improbidade e fixou teto de 12 anos na soma por improbidade.',
          ['Vice que substitui o titular nos 6 meses anteriores pode concorrer ao cargo de titular.', 'Edital anterior a 30/9/2025 usa a contagem antiga.'],
        ],
        [
          'Ações eleitorais',
          'Impugnação ao registro: 5 dias da publicação do edital. Investigação judicial eleitoral (AIJE): abuso de poder, até a diplomação. Captação ilícita de sufrágio (art. 41-A da Lei 9.504): dar, oferecer ou prometer vantagem para obter voto, do registro até a eleição; exige dolo, mas não pedido expresso de voto; a pena é multa e cassação. Recurso contra expedição de diploma: 3 dias da diplomação. Impugnação de mandato eletivo (AIME): 15 dias da diplomação, em segredo de justiça.',
          ['A AIME está na própria Constituição (art. 14, §§ 10 e 11).'],
        ],
      ],
      tabela: {
        titulo: 'Calendário essencial',
        colunas: ['Ato', 'Prazo'],
        linhas: [
          ['Filiação e domicílio', '6 meses antes'],
          ['Fechamento do cadastro', '150 dias antes'],
          ['Convenções', '20 de julho a 5 de agosto'],
          ['Pedido de registro', 'Até 15 de agosto'],
          ['Propaganda', 'A partir de 16 de agosto'],
        ],
      },
      mnemonicos: [
        ['35-30-21-18', 'Telefone da idade mínima', 'Presidente e senador, governador, deputado e prefeito, vereador.'],
        ['3-2-2', 'STF, STJ e advogados no TSE', 'Soma os sete membros.'],
      ],
      dicas: [
        'Coligação: só majoritária. Federação: majoritária e proporcional.',
        'A idade mínima é verificada na posse, exceto para vereador, na data do pedido de registro.',
      ],
      pegadinhas: [
        ['Analfabeto pode votar, mas não ser votado.', 'Dizer que pode se candidatar.'],
        ['A compra de voto dispensa pedido explícito.', 'Exigir a frase "vote em mim".'],
        ['Federação dura pelo menos quatro anos.', 'Confundir com coligação, que acaba na eleição.'],
      ],
      armadilha: 'Inelegibilidade e falta de condição de elegibilidade são coisas diferentes: idade insuficiente é falta de condição, e não inelegibilidade.',
      exemplo: {
        titulo: 'Filho do governador',
        cenario: 'O filho de um governador em primeiro mandato quer se candidatar pela primeira vez a deputado estadual no mesmo estado.',
        passos: [
          'Parente em primeiro grau do chefe do Executivo.',
          'Mesmo território de jurisdição: o Estado.',
          'Não tem mandato, logo não busca reeleição.',
        ],
        conclusao: 'É inelegível, salvo se o governador renunciar até 6 meses antes e puder se reeleger, conforme a jurisprudência.',
      },
      quiz: [
        ['Coligação partidária é permitida:', ['Só na proporcional', 'Só na majoritária', 'Em ambas', 'Em nenhuma'], 1, 'EC 97/2017.'],
        ['As convenções ocorrem de:', ['1º a 15 de julho', '20 de julho a 5 de agosto', '5 a 15 de agosto', '16 a 30 de agosto'], 1, 'Art. 8º da Lei 9.504/1997.'],
      ],
    }),
    aula({
      id: 'eleit-propaganda-crimes-atuacao-policial',
      titulo: 'Propaganda, Crimes Eleitorais e Atuação Policial na Eleição',
      subtitulo: 'O que é permitido, boca de urna, compra de voto, prisão do eleitor, processo e competência',
      disciplina: 'dir-eleitoral',
      base: [
        'Arts. 36 a 57-J da Lei 9.504/1997: propaganda eleitoral',
        'Arts. 236 e 289 a 354-A do Código Eleitoral: garantias e crimes',
        'Resolução TSE 23.640/2021: apuração de crimes eleitorais; art. 109, IV, e 121 da CF: competência',
      ],
      resumo:
        'Todos os crimes eleitorais são de ação pública incondicionada, até os crimes contra a honra. Perto da eleição, há limites para prender eleitor e candidato. A Polícia Federal investiga; onde ela não estiver, a Polícia Civil atua de forma supletiva.',
      secoes: [
        [
          'Propaganda',
          'Permitida a partir de 16 de agosto. Proibidos outdoor, showmício, brindes, propaganda em bens públicos e de uso comum (poste, templo, cinema, loja) e telemarketing. Permitidos adesivo de até 0,5 m² em veículo e janela, bandeira móvel e caminhada. Na internet, é proibida a propaganda paga, exceto impulsionamento identificado, contratado por candidato, partido ou seu representante, e nunca para falar mal de adversário. O TSE exige aviso em conteúdo feito com inteligência artificial e proíbe deepfake.',
          ['Alto-falante: das 8 às 22 horas, longe de hospitais, escolas e fóruns.', 'Comício: das 8 às 24 horas.'],
        ],
        [
          'Dia da eleição',
          'São crimes no dia: alto-falante, comício, carreata, boca de urna, propaganda e publicar ou impulsionar conteúdo novo (art. 39, § 5º, da Lei 9.504), com detenção de 6 meses a 1 ano, com alternativa de prestação de serviços, e multa. É permitida a manifestação individual e silenciosa, com bandeira, broche e adesivo. Aglomeração de pessoas com roupa padronizada é proibida até o fim da votação. A lei proíbe celular na cabina.',
          ['O fiscal só pode usar crachá com nome e sigla do partido.'],
        ],
        [
          'Crimes principais',
          'Corrupção eleitoral (art. 299): dar, oferecer, prometer, solicitar ou receber vantagem por voto ou abstenção; até 4 anos; pune quem compra e quem vende, ainda que a oferta não seja aceita. Votar ou tentar votar mais de uma vez (309): a tentativa tem a pena do crime consumado. Violar ou tentar violar o sigilo da urna (317). Falsidade ideológica eleitoral (350): inclui o caixa dois. Denunciação caluniosa eleitoral (326-A). Violência política contra a mulher (326-B): 1 a 4 anos. Transporte ilegal de eleitores (Lei 6.091/1974).',
          ['Calúnia, difamação e injúria eleitorais exigem propaganda ou fim de propaganda.', 'Quando a lei não diz o mínimo, ele é de 15 dias na detenção e 1 ano na reclusão.'],
        ],
        [
          'Prisão no período eleitoral',
          'Eleitor: de 5 dias antes até 48 horas depois do encerramento, só pode ser preso em flagrante, por sentença condenatória por crime inafiançável ou por desrespeito a salvo-conduto. Mesário e fiscal de partido: durante o exercício da função, só em flagrante. Candidato: a partir de 15 dias antes da eleição, só em flagrante. Feita a prisão, a pessoa é levada imediatamente ao juiz competente.',
          ['A proteção não impede a prisão em flagrante por qualquer crime.'],
        ],
        [
          'Investigação e processo',
          'Ação pública incondicionada, promovida pelo Ministério Público Eleitoral. A Polícia Federal exerce a polícia judiciária eleitoral; a Polícia Civil atua de forma supletiva onde não houver unidade da PF. O inquérito pode ser instaurado de ofício, segundo a orientação que o STF firmou em 2014. O prazo é de 10 dias com o investigado preso e 30 solto. Crime comum conexo ao eleitoral é julgado pela Justiça Eleitoral (STF, Inquérito 4.435).',
          ['A força armada fica a 100 metros da seção e só entra por ordem do presidente da mesa ou do juiz.'],
        ],
      ],
      tabela: {
        titulo: 'Quando se pode prender',
        colunas: ['Pessoa', 'Período protegido', 'Exceção'],
        linhas: [
          ['Eleitor', '5 dias antes a 48 horas depois', 'Flagrante, sentença por crime inafiançável, salvo-conduto'],
          ['Candidato', '15 dias antes', 'Flagrante'],
          ['Mesário e fiscal', 'Durante a função', 'Flagrante'],
        ],
      },
      mnemonicos: [
        ['5 antes, 48 depois', 'O eleitor não pode ser preso de 5 dias antes até 48 horas depois da eleição', 'Exceções: flagrante, sentença por crime inafiançável e desrespeito a salvo-conduto.'],
        ['15 para o candidato', 'A proteção do candidato começa 15 dias antes da eleição', 'Prazo maior que o do eleitor. A exceção é o flagrante.'],
      ],
      dicas: [
        'Honra na eleição: ação incondicionada, ao contrário do Código Penal.',
        'Votar duas vezes: tentar já é o mesmo que conseguir.',
      ],
      pegadinhas: [
        ['O eleitor em flagrante pode ser preso.', 'Dizer que não há prisão na véspera da eleição.'],
        ['A corrupção eleitoral pune também quem vende o voto.', 'Restringi-la ao candidato.'],
        ['Todo crime eleitoral é de ação incondicionada.', 'Exigir queixa na injúria eleitoral.'],
      ],
      armadilha: 'Captação ilícita de sufrágio (Lei 9.504) é ilícito cível, com multa e cassação; corrupção eleitoral (Código Eleitoral) é crime. O mesmo fato pode gerar os dois.',
      exemplo: {
        titulo: 'Sábado, véspera da eleição',
        cenario: 'A polícia tem mandado de prisão preventiva contra um eleitor por estelionato. No mesmo dia, flagra outro distribuindo dinheiro com santinhos.',
        passos: [
          'Mandado de preventiva: não está nas exceções; aguarda-se o fim do período.',
          'Dinheiro por voto: corrupção eleitoral em flagrante.',
          'O preso é apresentado imediatamente ao juiz.',
        ],
        conclusao: 'O primeiro não pode ser preso agora; o segundo, sim.',
      },
      quiz: [
        ['O eleitor não pode ser preso, salvo exceções, desde:', ['48 horas antes', '5 dias antes', '10 dias antes', '15 dias antes'], 1, 'Art. 236 do Código Eleitoral.'],
        ['Tentar votar mais de uma vez:', ['É atípico', 'Tem pena reduzida', 'Tem a mesma pena do crime consumado', 'É infração administrativa'], 2, 'Art. 309: crime de atentado.'],
      ],
    }),
  ],
};
