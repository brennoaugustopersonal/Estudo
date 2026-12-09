import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_CARREIRAS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_MRPR = 'https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica';
const URL_ABL = 'https://www.academia.org.br/nossa-lingua/busca-no-vocabulario';

interface RegraPortugues {
  id: string;
  topicoId: string;
  topicoNome: string;
  categoria: string;
  regraResumo: string;
  fraseCorreta: string;
  fraseErrada: string;
  distratores: [string, string, string];
  explicacao: string;
  armadilha: string;
  url: string;
}

const REGRAS_REGENCIA: RegraPortugues[] = [
  {
    id: 'rg01', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "assistir" no sentido de presenciar/ver',
    regraResumo: 'O verbo assistir, no sentido de presenciar/ver, é transitivo indireto (rege preposição "a") e não admite "lhe", exigindo "a ele/a ela".',
    fraseCorreta: 'Os agentes assistiram à audiência de custódia com atenção.',
    fraseErrada: 'Os agentes assistiram a audiência de custódia e assistiram-lhe até o encerramento.',
    distratores: [
      'Os agentes assistiram o julgamento técnico sem preposição obrigatória.',
      'Os agentes assistiram-no atentamente durante toda a instrução.',
      'Os agentes assistiram-lhe na sala de audiências durante o depoimento.',
    ],
    explicacao: 'Assistir (= presenciar) é VTI regendo "a" (assistir à audiência / assistir a ela). Não admite objeto direto nem "lhe" nesse sentido.',
    armadilha: 'Usar "assistir" como transitivo direto ou empregar o pronome "lhe" no sentido de ver.', url: URL_ABL,
  },
  {
    id: 'rg02', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "implicar" no sentido de acarretar/produzir consequência',
    regraResumo: 'Implicar (= acarretar, resultar em) é verbo transitivo direto na norma culta — rejeita a preposição "em".',
    fraseCorreta: 'O descumprimento da cadeia de custódia implica a nulidade da prova.',
    fraseErrada: 'O descumprimento da cadeia de custódia implica na nulidade da prova.',
    distratores: [
      'O descumprimento da cadeia de custódia implica em severa sanção processual.',
      'O descumprimento da cadeia de custódia implica à invalidação dos autos.',
      'O descumprimento da cadeia de custódia implica com a nulidade do exame.',
    ],
    explicacao: 'Na norma-padrão exigida pelas bancas, "implicar" (= acarretar) é VTD: "implica a nulidade" (jamais "implica em").',
    armadilha: 'Aceitar o coloquialismo "implica em", campeão de erros em provas da FGV, FCC e CEBRASPE.', url: URL_ABL,
  },
  {
    id: 'rg03', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "preferir"',
    regraResumo: 'Preferir é VTDI: prefere-se algo A outra coisa; rejeita intensificadores ("mais", "muito mais") e rejeita "do que".',
    fraseCorreta: 'O perito preferiu o exame complementar à análise preliminar.',
    fraseErrada: 'O perito preferiu muito mais o exame complementar do que a análise preliminar.',
    distratores: [
      'O perito preferiu mais o exame complementar do que a análise preliminar.',
      'O perito preferiu o exame complementar que a análise preliminar.',
      'O perito preferiu antes o exame complementar do que o laudo sumário.',
    ],
    explicacao: 'Quem prefere, prefere uma coisa A outra (sem "mais", "antes" ou "do que").',
    armadilha: 'Pleonasmo vicioso "preferir mais ... do que".', url: URL_ABL,
  },
  {
    id: 'rg04', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "visar" no sentido de almejar/objetivar',
    regraResumo: 'Visar (= objetivar, ter em vista) é tradicionalmente VTI (rege "a"); no sentido de dar visto ou mirar é VTD.',
    fraseCorreta: 'A operação policial visava à desarticulação da organização criminosa.',
    fraseErrada: 'O delegado visou ao passaporte do suspeito e visou-lhe o cargo de chefia.',
    distratores: [
      'O agente visou ao alvo com precisão e visou o sucesso da diligência com "lhe".',
      'A portaria visou-lhe imediatamente para garantir celeridade administrativa.',
      'O oficial visou ao documento de viagem antes de liberá-lo no aeroporto.',
    ],
    explicacao: 'Visar = almejar -> VTI ("visar à desarticulação", sem "lhe"). Visar = dar visto/mirar -> VTD ("visar o passaporte").',
    armadilha: 'Inverter os sentidos de "visar" ou aplicar o pronome "lhe" ao sentido de objetivar.', url: URL_ABL,
  },
  {
    id: 'rg05', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "obedecer" e "desobedecer"',
    regraResumo: 'Obedecer e desobedecer são transitivos indiretos (regem preposição "a"), admitindo voz passiva apenas por exceção histórica.',
    fraseCorreta: 'Todos os condutores devem obedecer às determinações dos agentes de trânsito.',
    fraseErrada: 'Todos os condutores devem obedecer as determinações sem desobedecer os sinais.',
    distratores: [
      'Os motoristas desobedeceram o sinal vermelho e obedeceram-no depois.',
      'Os servidores obedeceram o regulamento interno durante toda a operação.',
      'O condutor desobedeceu a ordem legal de parada na rodovia federal.',
    ],
    explicacao: 'Obedecer e desobedecer regem obrigatoriamente a preposição "a": obedecer às determinações / desobedecer à ordem.',
    armadilha: 'Empregar "obedecer/desobedecer" sem preposição "a" (ou usar pronome "o/a" em vez de "lhe").', url: URL_ABL,
  },
  {
    id: 'rg06', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "lembrar" e "esquecer"',
    regraResumo: 'Sem pronome, são VTD ("esqueceu o prazo"); com pronome, são VTI regendo "de" ("esqueceu-se do prazo").',
    fraseCorreta: 'O investigador esqueceu-se do protocolo, mas o escrivão lembrou o procedimento.',
    fraseErrada: 'O investigador esqueceu do protocolo e o escrivão lembrou-se o procedimento.',
    distratores: [
      'O candidato esqueceu da data do recurso administrativo.',
      'O servidor lembrou-se o número do processo disciplinar.',
      'A testemunha não se lembrou o horário exato da ocorrência.',
    ],
    explicacao: 'Regra de simetria: ou tem pronome + "de" ("esqueceu-se do"), ou não tem nenhum dos dois ("esqueceu o").',
    armadilha: 'Misturar a forma pronominal sem "de" ou a forma não pronominal com "de".', url: URL_ABL,
  },
  {
    id: 'rg07', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "chegar" e "ir" (adjunto adverbial de lugar)',
    regraResumo: 'Verbos de movimento como chegar e ir regem preposição "a" (e não "em") para indicar destino.',
    fraseCorreta: 'A viatura chegou à delegacia de plantão em menos de dez minutos.',
    fraseErrada: 'A viatura chegou na delegacia de plantão e foi no pátio municipal.',
    distratores: [
      'Os candidatos chegaram no local de prova antes do fechamento dos portões.',
      'A equipe pericial foi no endereço indicado no mandado judicial.',
      'O reforço policial chegou em Imperatriz na madrugada de sábado.',
    ],
    explicacao: 'Na norma culta, quem chega, chega A algum lugar ("chegou à delegacia", "chegou a Imperatriz").',
    armadilha: 'Usar a preposição "em" ("chegar em/na") em vez de "a/à".', url: URL_ABL,
  },
  {
    id: 'rg08', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "pagar" e "perdoar"',
    regraResumo: 'Pagar e perdoar são VTD para coisas (pagar a multa) e VTI regendo "a" para pessoas/entidades (pagar ao credor / pagar-lhe).',
    fraseCorreta: 'O infrator pagou a multa ao órgão executivo e pagou-lhe os custos de remoção.',
    fraseErrada: 'O infrator pagou o órgão executivo e perdoou o agressor com o pronome "o".',
    distratores: [
      'O réu pagou o credor integralmente após a audiência de conciliação.',
      'A vítima perdoou o ofensor e perdoou-o formalmente nos autos.',
      'O condutor pagou à multa antes do vencimento com desconto do SNE.',
    ],
    explicacao: 'Objeto direto = coisa (pagar a multa); objeto indireto = pessoa/ente (pagar ao órgão / perdoar ao réu / perdoar-lhe).',
    armadilha: 'Usar "pagar o funcionário" ou "perdoar o réu" sem a preposição "a".', url: URL_ABL,
  },
  {
    id: 'rg09', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "aspirar" (almejar vs inalar)',
    regraResumo: 'Aspirar (= almejar) é VTI com "a" (sem admitir "lhe", usa-se "a ele"); aspirar (= inalar) é VTD.',
    fraseCorreta: 'Os aprovados aspiram ao cargo público federal e aspiram a ele com dedicação.',
    fraseErrada: 'Os aprovados aspiram o cargo público federal e aspiram-lhe há anos.',
    distratores: [
      'O candidato aspira o posto de agente e aspira-o desde a graduação.',
      'Os bombeiros aspiraram à fumaça tóxica durante o combate ao incêndio.',
      'Todos aspiravam-lhe com empenho no curso de formação policial.',
    ],
    explicacao: 'Aspirar = desejar/almejar -> VTI ("aspirar ao cargo / a ele", nunca "lhe"). Aspirar = inalar -> VTD ("aspirar a fumaça").',
    armadilha: 'Empregar "aspirar-lhe" no sentido de desejar ou usar preposição no sentido de respirar.', url: URL_ABL,
  },
  {
    id: 'rg10', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "custar" no sentido de ser difícil',
    regraResumo: 'Custar (= ser difícil/penoso) é VTI com sujeito oracional; na norma culta diz-se "Custou-me entender" (jamais "Eu custei a entender").',
    fraseCorreta: 'Custou aos peritos decifrar o código criptografado no servidor.',
    fraseErrada: 'Os peritos custaram a decifrar o código criptografado no servidor.',
    distratores: [
      'Eu custei muito para compreender a jurisprudência do STF.',
      'Os alunos custaram a resolver a questão de estatística inferencial.',
      'Nós custamos de localizar o documento original no arquivo.',
    ],
    explicacao: 'No sentido de "ser difícil", a pessoa é objeto indireto ("Custou aos peritos / Custou-lhes") e o que é difícil é o sujeito.',
    armadilha: 'Colocar a pessoa como sujeito do verbo "custar" no sentido de ter dificuldade.', url: URL_ABL,
  },
  {
    id: 'rg11', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'regência nominal de "residente", "situado", "sito" e "compatível"',
    regraResumo: 'Residente, domiciliado, situado e sito regem preposição "em" (e não "a"); compatível rege "com".',
    fraseCorreta: 'O investigado, residente na Avenida Bernardo Sayão, apresentou prova compatível com os autos.',
    fraseErrada: 'O investigado, residente à Avenida Bernardo Sayão, apresentou prova compatível aos autos.',
    distratores: [
      'A sede da delegacia fica situada à Rua Coronel Manoel Bandeira.',
      'O estabelecimento comercial sito à praça central foi interditado.',
      'O cargo técnico é incompatível ao exercício da advocacia privada.',
    ],
    explicacao: 'Quem reside, reside EM (na rua/na avenida); o que é compatível, é compatível COM.',
    armadilha: 'Clichê jurídico incorreto "residente à rua..." (só aceito coloquialmente, condenado pelas bancas).', url: URL_ABL,
  },
  {
    id: 'rg12', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "simpatizar", "antipatizar" e "namorar"',
    regraResumo: 'Simpatizar e antipatizar regem "com" e NÃO são pronominais; namorar é VTD e rejeita "com".',
    fraseCorreta: 'A equipe simpatizou com o novo delegado, que namorava uma colega da turma.',
    fraseErrada: 'A equipe simpatizou-se com o novo delegado, que namorava com uma colega da turma.',
    distratores: [
      'Os agentes não se simpatizaram com a alteração da escala de plantão.',
      'O servidor antipatizou-se imediatamente com o método de auditoria.',
      'O réu namorava com a testemunha à época dos fatos apurados.',
    ],
    explicacao: 'Nunca diga "simpatizar-se" nem "namorar com": usa-se "simpatizar com" e "namorar alguém".',
    armadilha: 'Pronominalização indevida de "simpatizar" e inserção da preposição "com" em "namorar".', url: URL_ABL,
  },
];

const REGRAS_CONCORDANCIA_SE: RegraPortugues[] = [
  {
    id: 'cs01', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'VTD + SE (Partícula Apassivadora)',
    regraResumo: 'Com verbo transitivo direto + "se", o "se" é Partícula Apassivadora (PA) e o verbo concorda obrigatoriamente com o sujeito paciente.',
    fraseCorreta: 'Instauraram-se três inquéritos policiais e apreenderam-se os documentos.',
    fraseErrada: 'Instaurou-se três inquéritos policiais e apreendeu-se os documentos.',
    distratores: [
      'Aluga-se salas comerciais próximas à sede da Polícia Federal.',
      'Cumpriu-se ontem os cinco mandados de busca e apreensão.',
      'Analisou-se todos os recursos administrativos protocolados na JARI.',
    ],
    explicacao: 'Instaurar e apreender são VTD -> voz passiva sintética ("três inquéritos foram instaurados"), exigindo plural.',
    armadilha: 'Deixar o verbo no singular diante de sujeito paciente plural posposto.', url: URL_ABL,
  },
  {
    id: 'cs02', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'VTI / VI / VL + SE (Índice de Indeterminação do Sujeito)',
    regraResumo: 'Com VTI, VI ou VL + "se", o "se" é Índice de Indeterminação do Sujeito (IIS) e o verbo permanece obrigatoriamente na 3ª pessoa do singular.',
    fraseCorreta: 'Precisa-se de peritos criminais e confia-se nos laudos técnicos oficiais.',
    fraseErrada: 'Precisam-se de peritos criminais e confiam-se nos laudos técnicos oficiais.',
    distratores: [
      'Trataram-se de questões constitucionais complexas no julgamento.',
      'Obedecem-se às normas do CONTRAN em todo o território nacional.',
      'Necessitam-se de mais viaturas operacionais no patrulhamento ostensivo.',
    ],
    explicacao: 'Precisar de, confiar em, tratar de e obedecer a são VTI -> sujeito indeterminado -> verbo invariável no singular.',
    armadilha: 'Flexionar no plural o verbo transitivo indireto acompanhado de "se".', url: URL_ABL,
  },
  {
    id: 'cs03', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'verbos "haver" (existir/tempo) e "fazer" (tempo decorrido)',
    regraResumo: 'Haver (= existir/ocorrer/tempo) e Fazer (tempo decorrido/clima) são impessoais (oração sem sujeito) e ficam no singular, transmitindo a impessoalidade ao auxiliar.',
    fraseCorreta: 'Deve haver provas robustas nos autos, pois faz três anos que o processo tramita.',
    fraseErrada: 'Devem haver provas robustas nos autos, pois fazem três anos que o processo tramita.',
    distratores: [
      'Houveram graves divergências entre os depoimentos das testemunhas.',
      'Vão fazer cinco meses que o edital do concurso foi publicado.',
      'Podem haver irregularidades formais na autuação de trânsito.',
    ],
    explicacao: 'Em locuções verbais com verbo principal impessoal (haver/fazer), o auxiliar também permanece no singular ("Deve haver", "Vai fazer").',
    armadilha: 'Flexionar o verbo auxiliar ("devem haver", "podem haver") ou usar "fazem anos".', url: URL_ABL,
  },
  {
    id: 'cs04', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'verbos "existir", "ocorrer" e "acontecer"',
    regraResumo: 'Diferentemente de "haver", os verbos "existir", "ocorrer" e "acontecer" são pessoais e concordam normalmente com seu sujeito.',
    fraseCorreta: 'Devem existir indícios mínimos de autoria, pois ocorreram duas diligências.',
    fraseErrada: 'Deve existir indícios mínimos de autoria, pois ocorreu duas diligências.',
    distratores: [
      'Existe vários requisitos legais para o livramento condicional.',
      'Pode existir novas provas periciais pendentes de juntada.',
      'Aconteceu inúmeras infrações gravíssimas no feriado prolongado.',
    ],
    explicacao: 'Existir e ocorrer têm sujeito claro ("indícios", "duas diligências"), exigindo concordância no plural.',
    armadilha: 'Tratar "existir" como impessoal por analogia indevida ao verbo "haver".', url: URL_ABL,
  },
  {
    id: 'cs05', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'concordância nominal: "anexo", "incluso", "bastante", "meio" e "menos"',
    regraResumo: 'Anexo e incluso são adjetivos variáveis; bastante varia quando adjetivo/pronome (= muitos) e fica invariável quando advérbio; menos e alerta são invariáveis; meio varia quando numeral (= metade).',
    fraseCorreta: 'Seguem anexas as certidões; havia bastantes provas, embora ela parecesse meio cansada e houvesse menos testemunhas.',
    fraseErrada: 'Seguem anexo as certidões; havia bastante provas, ela parecia meia cansada e havia menas testemunhas.',
    distratores: [
      'As declarações vão incluso no processo administrativo com menas páginas.',
      'A delegada ficou meia preocupada porque faltavam bastante documentos.',
      'Os agentes permaneceram alertas e enviaram anexo as fotografias periciais.',
    ],
    explicacao: 'Anexas (concorda com certidões), bastantes (muitas provas), meio (advérbio = um pouco), menos (sempre invariável).',
    armadilha: 'Usar "meia cansada", "menas" ou "segue anexo as certidões" (sem "em anexo").', url: URL_ABL,
  },
  {
    id: 'cs06', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'expressões "é proibido", "é necessário", "é bom"',
    regraResumo: 'Sem determinante (artigo/pronome) antes do substantivo, a expressão fica invariável no masculino; com determinante, concorda em gênero e número.',
    fraseCorreta: 'É proibido entrada sem identificação, mas é proibida a entrada de pessoas não autorizadas.',
    fraseErrada: 'É proibida entrada sem identificação e é proibido a permanência de veículos no local.',
    distratores: [
      'É necessário a apresentação da CNH original ou digital na abordagem.',
      'Atenção redobrada nunca é demais, mas é boa cautela sem artigo.',
      'É permitido a conversão à esquerda naquela via arterial.',
    ],
    explicacao: 'Sem artigo -> invariável ("É proibido entrada"). Com artigo/determinante -> concorda ("É proibida a entrada").',
    armadilha: 'Ignorar a presença ou ausência do artigo definido "a" antes do substantivo.', url: URL_ABL,
  },
  {
    id: 'cs07', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'sujeito com porcentagem e "mais de um"',
    regraResumo: 'Com porcentagem sem determinante antes do número, o verbo concorda com o número ou com o especificador; com artigo antes ("Os 15%"), concorda com o determinante; "Mais de um" fica no singular (salvo reciprocidade/repetição).',
    fraseCorreta: 'Os 20% da tropa destacada participaram da operação; mais de um agente recebeu elogio.',
    fraseErrada: 'Os 20% da tropa destacada participou da operação; mais de um agente receberam elogio sem reciprocidade.',
    distratores: [
      'Mais de um candidato recorreram da questão sem haver reciprocidade.',
      'Os 1% dos processos administrativos foi arquivado pela comissão.',
      '1% dos policiais federais foram promovidos sem especificação singular.',
    ],
    explicacao: 'Artigo plural ("Os 20%") puxa o verbo para o plural ("participaram"); "Mais de um agente" (sem reciprocidade) leva verbo ao singular ("recebeu").',
    armadilha: 'Esquecer que determinante anteposto à porcentagem torna a concordância obrigatória com ele.', url: URL_ABL,
  },
  {
    id: 'cs08', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'nomes próprios plurais (Estados Unidos, Minas Gerais, Os Lusíadas)',
    regraResumo: 'Nomes próprios de forma plural sem artigo levam verbo ao singular; precedidos de artigo plural levam verbo ao plural.',
    fraseCorreta: 'Os Estados Unidos cooperam com a Interpol, enquanto Minas Gerais ampliou o efetivo.',
    fraseErrada: 'Os Estados Unidos coopera com a Interpol, enquanto Minas Gerais ampliaram o efetivo.',
    distratores: [
      'Estados Unidos sem artigo firmaram acordo bilateral de extradição.',
      'Os Andes estende-se ao longo da costa oeste sul-americana.',
      'Campinas registraram redução nos índices de sinistros viários.',
    ],
    explicacao: 'Com artigo plural ("Os Estados Unidos") -> verbo no plural; sem artigo ("Minas Gerais", "Estados Unidos") -> verbo no singular.',
    armadilha: 'Deixar de observar se há artigo plural ("Os/As") precedendo o nome próprio.', url: URL_ABL,
  },
];

const REGRAS_PRONOMES_PONT_MRPR: RegraPortugues[] = [
  {
    id: 'pm01', topicoId: 'colocacao-pronominal', topicoNome: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)', categoria: 'fatores obrigatórios de próclise (negativa, relativo, subordinativa, indefinido)',
    regraResumo: 'Palavras negativas, pronomes relativos/indefinidos, conjunções subordinativas e advérbios sem vírgula atraem o pronome oblíquo átono para antes do verbo (próclise).',
    fraseCorreta: 'O agente declarou que não se recordava de quem lhe entregou o ofício.',
    fraseErrada: 'O agente declarou que não recordava-se de quem entregou-lhe o ofício.',
    distratores: [
      'Embora esforçasse-se, o investigado não justificou a origem do valor.',
      'Ninguém apresentou-se na delegacia dentro do prazo estipulado.',
      'Tudo resolveu-se após a juntada do laudo pericial complementar.',
    ],
    explicacao: '"Que", "não", "quem", "embora", "ninguém" e "tudo" são fatores de atração proclítica obrigatória.',
    armadilha: 'Empregar ênclise após conjunção subordinativa ou pronome relativo/indefinido.', url: URL_ABL,
  },
  {
    id: 'pm02', topicoId: 'colocacao-pronominal', topicoNome: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)', categoria: 'proibição de próclise em início de frase e uso da mesóclise',
    regraResumo: 'Na norma culta, não se inicia período com pronome oblíquo átono; com futuro do presente/pretérito sem fator atrativo, usa-se mesóclise (nunca ênclise).',
    fraseCorreta: 'Entregou-se o relatório ao juiz; enviar-lhe-emos as cópias autenticadas amanhã.',
    fraseErrada: 'Se entregou o relatório ao juiz; enviaremos-lhe as cópias autenticadas amanhã.',
    distratores: [
      'Me disseram que o edital será retificado ainda nesta semana.',
      'Realizaria-se a audiência caso todas as testemunhas comparecessem.',
      'Lhe informamos que o prazo recursal encerra-se às dezoito horas.',
    ],
    explicacao: 'Início de frase rejeita próclise ("Entregou-se"); futuro sem palavra atrativa exige mesóclise ("enviar-lhe-emos"), jamais ênclise.',
    armadilha: 'Usar ênclise com verbo no futuro ("enviaremos-lhe", "realizaria-se") — erro gramatical absoluto.', url: URL_ABL,
  },
  {
    id: 'pm03', topicoId: 'colocacao-pronominal', topicoNome: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)', categoria: 'vírgula após advérbio e "em + gerúndio"',
    regraResumo: 'A vírgula após o advérbio quebra a atração proclítica, exigindo ênclise; já a estrutura "em + gerúndio" exige próclise obrigatória.',
    fraseCorreta: 'Ontem, encaminhou-se o inquérito; em se tratando de crime hediondo, aplica-se a Lei 8.072/90.',
    fraseErrada: 'Ontem, se encaminhou o inquérito; em tratando-se de crime hediondo, aplica-se a lei.',
    distratores: [
      'Hoje, nos reunimos para revisar os protocolos operacionais.',
      'Em tratando-se de recurso intempestivo, não se conhece do pedido.',
      'Agora, lhe apresento os fundamentos legais da decisão.',
    ],
    explicacao: 'Pausa expressa pela vírgula bloqueia a próclise ("Ontem, encaminhou-se"); "em + gerúndio" obriga próclise ("em se tratando").',
    armadilha: 'Usar "em tratando-se" (erro clássico) ou manter próclise após advérbio isolado por vírgula.', url: URL_ABL,
  },
  {
    id: 'pm04', topicoId: 'pontuacao-sintaxe', topicoNome: 'Pontuação e Análise Sintática', categoria: 'proibição de vírgula entre sujeito e verbo ou verbo e complemento',
    regraResumo: 'É proibido separar com uma única vírgula o sujeito do predicado ou o verbo de seu complemento direto/indireto, mesmo quando o sujeito é longo.',
    fraseCorreta: 'Os agentes de trânsito nomeados no último concurso público iniciaram o curso de formação.',
    fraseErrada: 'Os agentes de trânsito nomeados no último concurso público, iniciaram o curso de formação.',
    distratores: [
      'O delegado responsável pelo inquérito determinou, a oitiva imediata das testemunhas.',
      'A nova resolução do CONTRAN estabelece, critérios rigorosos de fiscalização.',
      'Quem descumprir as regras de segurança viária, sofrerá as sanções previstas no CTB.',
    ],
    explicacao: 'Nunca se separa sujeito de verbo (nem verbo de complemento) por vírgula única; só se usa vírgula dupla se houver termo intercalado.',
    armadilha: 'Colocar vírgula "para respirar" após sujeito longo.', url: URL_ABL,
  },
  {
    id: 'pm05', topicoId: 'pontuacao-sintaxe', topicoNome: 'Pontuação e Análise Sintática', categoria: 'oração subordinada adjetiva restritiva vs explicativa',
    regraResumo: 'A inserção ou retirada de vírgulas em orações adjetivas altera radicalmente o sentido: sem vírgula restringe parte do conjunto; com vírgulas generaliza para todos os elementos.',
    fraseCorreta: 'Os policiais, que concluíram o estágio, foram promovidos (todos concluíram) difere de: Os policiais que concluíram o estágio foram promovidos (apenas os que concluíram).',
    fraseErrada: 'A inserção de vírgulas isolando uma oração subordinada adjetiva preserva integralmente o sentido original do período, alterando apenas a ênfase estilística.',
    distratores: [
      'A oração adjetiva restritiva deve vir sempre isolada por vírgulas duplas ou travessões.',
      'A oração adjetiva explicativa delimita apenas um subconjunto específico do antecedente.',
      'Em orações adjetivas, o pronome relativo "que" pode ser substituído livremente pela conjunção integrante sem alteração sintática.',
    ],
    explicacao: 'Adjetiva sem vírgula = restritiva (parte do todo). Adjetiva com vírgulas = explicativa (totalidade do antecedente).',
    armadilha: 'Achar que vírgula em oração adjetiva é meramente facultativa sem impacto semântico (pegadinha clássica CEBRASPE/FGV).', url: URL_ABL,
  },
  {
    id: 'pm06', topicoId: 'crase-avancada', topicoNome: 'Crase: Regras Gerais, Casos Especiais e Proibições', categoria: 'crase antes de "casa", "terra", "distância" e horas',
    regraResumo: 'Casa (lar próprio), terra (oposto de bordo) e distância sem especificação rejeitam crase; quando especificadas/determinadas, exigem crase; horas exatas exigem crase.',
    fraseCorreta: 'Voltou a casa às 18h, mas dirigiu-se à casa dos pais situada à distância de 500 metros.',
    fraseErrada: 'Voltou à casa às 18h e permaneceu à distância sem qualquer especificação métrica.',
    distratores: [
      'O navio chegou à terra firme sem especificação e partiu as 14 horas.',
      'O policial ficou à distância observando a movimentação suspeita.',
      'O documento foi entregue à uma testemunha desconhecida às pressas.',
    ],
    explicacao: 'Casa sem adjunto = "a casa"; casa especificada = "à casa dos pais"; distância especificada = "à distância de 500m"; horas exatas = "às 18h".',
    armadilha: 'Empregar crase em "à distância" não especificada ou em "a casa" (própria) sem determinante.', url: URL_ABL,
  },
  {
    id: 'pm07', topicoId: 'redacao-oficial-mrpr', topicoNome: 'Redação Oficial (Manual da Presidência — 3ª Edição)', categoria: 'Padrão Ofício único e extinção de Memorando e Aviso (MRPR 3ª ed.)',
    regraResumo: 'A 3ª edição do Manual de Redação da Presidência da República (2018) consolidou o expediente oficial no Padrão Ofício único, extinguindo a distinção formal entre ofício, aviso e memorando.',
    fraseCorreta: 'Na 3ª edição do MRPR, adotou-se o Padrão Ofício como modelo único de expediente, extinguindo-se as antigas distinções formais de aviso e memorando.',
    fraseErrada: 'A 3ª edição do MRPR manteve o memorando como expediente exclusivo para comunicação interna e o aviso como ato privativo entre Ministros de Estado.',
    distratores: [
      'O MRPR 3ª edição aboliu o Ofício e instituiu o Memorando Eletrônico como único documento da Administração Federal.',
      'No Padrão Ofício atual, é obrigatório o uso de fechos como "Cordialmente" e "Sem mais para o momento".',
      'O vocativo utilizado para autoridades do Executivo federal deve ser sempre "Digníssimo Senhor" seguido do nome completo.',
    ],
    explicacao: 'O MRPR (3ª ed., 2018) unificou aviso, ofício e memorando sob o Padrão Ofício e restringiu os fechos a "Atenciosamente" e "Respeitosamente".',
    armadilha: 'Cobrar regras antigas da 2ª edição do MRPR (como memorando interno vs aviso ministerial).', url: URL_MRPR,
  },
  {
    id: 'pm08', topicoId: 'redacao-oficial-mrpr', topicoNome: 'Redação Oficial (Manual da Presidência — 3ª Edição)', categoria: 'fechos oficiais e concordância com Pronomes de Tratamento',
    regraResumo: 'O MRPR admite apenas dois fechos: "Respeitosamente" (para autoridade superior, inclusive Presidente) e "Atenciosamente" (para mesma hierarquia ou inferior); pronomes de tratamento exigem verbo e possessivo na 3ª pessoa.',
    fraseCorreta: 'Solicitamos a Vossa Excelência que encaminhe seu parecer; fecho para autoridade superior: Respeitosamente.',
    fraseErrada: 'Solicitamos a Vossa Excelência que encaminheis vosso parecer; fecho para autoridade superior: Atenciosamente.',
    distratores: [
      'Vossa Senhoria deveis apresentar vosso relatório até sexta-feira; fecho: Cordialmente.',
      'Para autoridades de mesma hierarquia, emprega-se obrigatoriamente o fecho "Respeitosamente".',
      'O pronome "Vossa Excelência" é usado quando falamos SOBRE a autoridade e "Sua Excelência" quando falamos COM ela.',
    ],
    explicacao: 'Pronomes de tratamento (Vossa/Sua) levam verbo e possessivos na 3ª pessoa ("encaminhe", "seu"). Vossa = COM a autoridade; Sua = SOBRE a autoridade.',
    armadilha: 'Usar possessivo "vosso" com "Vossa Excelência" ou trocar "Vossa" por "Sua".', url: URL_MRPR,
  },
];

interface ConectivoItem {
  conectivo: string;
  valor: 'Concessão' | 'Conclusão' | 'Adversidade' | 'Causa' | 'Condição' | 'Proporção' | 'Finalidade';
  exemplo: string;
  substitutoValido: string;
}

const CONECTIVOS: ConectivoItem[] = [
  { conectivo: 'conquanto', valor: 'Concessão', exemplo: 'Conquanto o suspeito negasse os fatos, as imagens comprovaram a autoria.', substitutoValido: 'embora' },
  { conectivo: 'malgrado', valor: 'Concessão', exemplo: 'Malgrado as dificuldades técnicas, o laudo foi concluído no prazo.', substitutoValido: 'apesar de / ainda que' },
  { conectivo: 'posto que', valor: 'Concessão', exemplo: 'Posto que houvesse forte chuva, a fiscalização viária foi mantida.', substitutoValido: 'embora' },
  { conectivo: 'não obstante', valor: 'Concessão', exemplo: 'Não obstante o recurso defensivo, a penalidade foi confirmada pela JARI.', substitutoValido: 'ainda que / apesar de' },
  { conectivo: 'destarte', valor: 'Conclusão', exemplo: 'As provas eram ilícitas; destarte, o juiz determinou seu desentranhamento.', substitutoValido: 'portanto' },
  { conectivo: 'por conseguinte', valor: 'Conclusão', exemplo: 'Houve excesso acima de 50%; por conseguinte, instaurou-se suspensão direta.', substitutoValido: 'logo' },
  { conectivo: 'pois (posposto ao verbo)', valor: 'Conclusão', exemplo: 'O prazo expirou; operou-se, pois, a decadência administrativa.', substitutoValido: 'portanto' },
  { conectivo: 'dessarte', valor: 'Conclusão', exemplo: 'O réu é primário e o crime é sem violência; dessarte, cabe análise de ANPP.', substitutoValido: 'assim sendo / logo' },
  { conectivo: 'entretanto', valor: 'Adversidade', exemplo: 'O edital previa provas objetivas; entretanto, incluiu também exame discursivo.', substitutoValido: 'contudo' },
  { conectivo: 'todavia', valor: 'Adversidade', exemplo: 'O agente atuou com agilidade; todavia, faltou lavrar o termo circunstanciado.', substitutoValido: 'no entanto' },
  { conectivo: 'porquanto', valor: 'Causa', exemplo: 'A busca foi anulada porquanto inexistiam fundadas razões prévias.', substitutoValido: 'visto que / porque' },
  { conectivo: 'uma vez que', valor: 'Causa', exemplo: 'Uma vez que o delito deixou vestígios, o exame de corpo de delito é indispensável.', substitutoValido: 'já que' },
  { conectivo: 'visto que', valor: 'Causa', exemplo: 'O pedido foi indeferido visto que não havia prova pré-constituída no MS.', substitutoValido: 'porque' },
  { conectivo: 'contanto que', valor: 'Condição', exemplo: 'O benefício será concedido contanto que o apenado cumpra todos os requisitos.', substitutoValido: 'desde que' },
  { conectivo: 'a menos que', valor: 'Condição', exemplo: 'A multa será executada a menos que o recurso obtenha efeito suspensivo.', substitutoValido: 'salvo se' },
  { conectivo: 'à medida que', valor: 'Proporção', exemplo: 'À medida que a investigação avançava, novos indícios surgiam.', substitutoValido: 'à proporção que' },
  { conectivo: 'a fim de que', valor: 'Finalidade', exemplo: 'Preservou-se o local a fim de que os vestígios não fossem contaminados.', substitutoValido: 'para que' },
  { conectivo: 'com o fito de', valor: 'Finalidade', exemplo: 'A operação foi deflagrada com o fito de apreender armas ilegais.', substitutoValido: 'com o objetivo de / para' },
];

const VALORES_CONECTIVO = ['Concessão', 'Conclusão', 'Adversidade', 'Causa', 'Condição', 'Proporção', 'Finalidade'] as const;

const CONTEXTOS_PORT = [
  'Na revisão gramatical de um relatório de inquérito policial',
  'Em questão de reescrita e correção gramatical de prova oficial',
  'Na redação de ofício institucional endereçado ao Poder Judiciário',
  'Durante a análise sintática de parecer jurídico administrativo',
  'Na edição de portaria normativa da Secretaria de Segurança Pública',
  'Em exercício de domínio da norma-padrão da Língua Portuguesa',
  'Na correção de minuta de edital de concurso público policial',
  'Durante a elaboração de boletim de ocorrência circunstanciado',
  'Em avaliação de redação oficial conforme o padrão culto brasileiro',
  'Na análise linguística de acórdão de Tribunal Superior',
  'Durante revisão textual de nota técnica do órgão de trânsito',
  'Em prova objetiva de Língua Portuguesa para carreiras de Estado',
  'Na checagem normativa de despacho da Corregedoria-Geral',
  'Em treino intensivo de morfossintaxe e coesão textual',
  'Na adequação de comunicado oficial publicado no Diário Oficial',
  'Durante simulado de gramática aplicada a textos jurídico-policiais',
  'Na revisão final de texto discursivo para certame de alto nível',
  'Em análise comparativa de estruturas sintáticas da língua culta',
  'Durante avaliação de coesão, coerência e padrão normativo',
  'Na leitura crítica de peça informativa oficial do Executivo',
];

export function gerarQuestoesPortuguesRedacaoMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. REGÊNCIA, CONCORDÂNCIA/SE, PRONOMES, PONTUAÇÃO, CRASE E MRPR (28 regras × 20 contextos × 2 = 1.120 questões)
  const todasRegras = [...REGRAS_REGENCIA, ...REGRAS_CONCORDANCIA_SE, ...REGRAS_PRONOMES_PONT_MRPR];

  for (let rIdx = 0; rIdx < todasRegras.length; rIdx++) {
    const r = todasRegras[rIdx];
    for (let cIdx = 0; cIdx < CONTEXTOS_PORT.length; cIdx++) {
      const ctx = CONTEXTOS_PORT[cIdx];
      const bancaMC = BANCAS_PADRAO[(rIdx + cIdx) % BANCAS_PADRAO.length];
      const bancaCE = cIdx % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(rIdx * 2 + cIdx + 1) % BANCAS_PADRAO.length];
      const ano = 2023 + ((rIdx + cIdx) % 4);

      const erroFoco = r.distratores[cIdx % r.distratores.length];
      const aplicacaoCaso = `${ctx}: a decisão depende de reconhecer a regra específica sobre ${r.categoria} e não da fluidez da leitura coloquial. Nesta variação, rejeita-se especialmente a distorção "${erroFoco}" porque ${r.armadilha.charAt(0).toLowerCase() + r.armadilha.slice(1)}`;

      lista.push(
        criarMC({
          id: `ptm-reg-mc-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: bancaMC,
          concursoOrigem: `Português Normativo (${bancaMC})`,
          cargoOrigem: 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'portugues',
          topicoId: r.topicoId,
          topicoNome: r.topicoNome,
          enunciado: `(${bancaMC}) ${ctx}, avalia-se o emprego normativo relativo a ${r.categoria}. Assinale a alternativa integralmente correta segundo a norma-padrão da Língua Portuguesa:`,
          corretaTexto: r.fraseCorreta,
          corretaJust: `${r.regraResumo} ${r.explicacao}`,
          distratores: r.distratores.map((d) => ({
            texto: d,
            just: `Incorreta segundo a norma culta. ${r.explicacao}`,
          })),
          explicacao: `${r.regraResumo} ${r.explicacao} Aplicação contextual: ${aplicacaoCaso}`,
          conceitoChave: r.regraResumo,
          armadilha: r.armadilha,
          estrategia: 'Identifique o termo regente/sujeito ou fator atrativo e aplique a regra gramatical estrita sem se guiar pela fala coloquial.',
          dificuldade: 'Médio',
          fonteUrl: r.url,
          fonteNome: 'Gramática Normativa / MRPR 3ª Edição',
        })
      );

      const ehCerto = (rIdx + cIdx) % 2 === 0;
      lista.push(
        criarCE({
          id: `ptm-reg-ce-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: bancaCE,
          concursoOrigem: `Julgamento Gramatical (${bancaCE})`,
          cargoOrigem: 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'portugues',
          topicoId: r.topicoId,
          topicoNome: r.topicoNome,
          enunciado: `${ctx}, considerando as regras sobre ${r.categoria}, julgue a correção gramatical da seguinte formulação à luz da norma-padrão: "${ehCerto ? r.fraseCorreta : r.fraseErrada}"`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${r.regraResumo} ${r.explicacao} Aplicação contextual: ${aplicacaoCaso}`,
          justC: ehCerto ? `CORRETA. ${r.explicacao}` : `INCORRETA. Há desvio normativo: ${r.explicacao}`,
          justE: ehCerto ? `INCORRETA. A construção respeita plenamente a norma culta: ${r.explicacao}` : `CORRETA. O período viola a norma-padrão (${r.armadilha}).`,
          conceitoChave: r.regraResumo,
          armadilha: r.armadilha,
          estrategia: 'Confira preposições exigidas, sujeito do verbo, fatores de próclise ou regras do MRPR 3ª edição.',
          dificuldade: 'Médio',
          fonteUrl: r.url,
          fonteNome: 'Gramática Normativa / MRPR 3ª Edição',
        })
      );
    }
  }

  // 2. CONECTIVOS E COESÃO NO PERÍODO COMPOSTO (18 conectivos × 20 contextos × 2 = 720 questões)
  for (let i = 0; i < CONECTIVOS.length; i++) {
    const c = CONECTIVOS[i];
    const outrosValores = VALORES_CONECTIVO.filter((v) => v !== c.valor);

    for (let k = 0; k < CONTEXTOS_PORT.length; k++) {
      const ctx = CONTEXTOS_PORT[k];
      const bancaMC = BANCAS_PADRAO[(i + k) % BANCAS_PADRAO.length];
      const bancaCE = k % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(i * 3 + k) % BANCAS_PADRAO.length];
      const ano = 2023 + ((i + k) % 4);

      const valorDistrator = outrosValores[(i + k) % outrosValores.length];
      const analiseConectivo = `Neste recorte (${ctx}), a verificação decisiva é substituir mentalmente "${c.conectivo}" por "${c.substitutoValido}" e observar se a relação entre as orações se preserva. O distrator prioritário "${valorDistrator}" deve ser rejeitado porque altera a lógica do período para um valor que não combina com a construção apresentada.`;

      lista.push(
        criarMC({
          id: `ptm-con-mc-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: bancaMC,
          concursoOrigem: `Coesão e Conectivos (${bancaMC})`,
          cargoOrigem: 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'portugues',
          topicoId: 'periodo-composto-conectivos',
          topicoNome: 'Período Composto, Orações e Valores dos Conectivos',
          enunciado: `(${bancaMC}) ${ctx}, lê-se o período: "${c.exemplo}". O elemento coesivo "${c.conectivo}" estabelece relação lógico-semântica de:`,
          corretaTexto: `${c.valor} (equivalente a "${c.substitutoValido}")`,
          corretaJust: `"${c.conectivo}" expressa valor semântico de ${c.valor.toLowerCase()}, podendo ser substituído por "${c.substitutoValido}" com manutenção do sentido lógico.`,
          distratores: outrosValores.slice(0, 3).map((v) => ({
            texto: `${v}`,
            just: `Incorreta: "${c.conectivo}" não tem valor de ${v.toLowerCase()}, mas sim de ${c.valor.toLowerCase()}.`,
          })),
          explicacao: `No período analisado ("${c.exemplo}"), o conectivo "${c.conectivo}" estabelece relação lógico-semântica de ${c.valor.toLowerCase()}, podendo ser substituído sem prejuízo de sentido por "${c.substitutoValido}". Cuidado para não confundir conectivos eruditos como conquanto (concessão) e porquanto (causa). ${analiseConectivo}`,
          conceitoChave: `Conectivo "${c.conectivo}" = ${c.valor}`,
          armadilha: 'Confundir "conquanto" (concessão) com "porquanto" (causa) ou "posto que" (concessão, não causa) e "pois" posposto (conclusão).',
          estrategia: 'Teste a substituição pelo conectivo padrão da classe ("embora" p/ concessão, "portanto" p/ conclusão, "porque" p/ causa, "mas" p/ adversidade).',
          dificuldade: 'Médio',
          fonteUrl: URL_ABL,
          fonteNome: 'Gramática Normativa — Conectivos e Coesão',
        })
      );

      const ehCerto = (i + k) % 2 === 0;
      const valorFalso = outrosValores[(i + k) % outrosValores.length];
      lista.push(
        criarCE({
          id: `ptm-con-ce-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: bancaCE,
          concursoOrigem: `Julgamento de Coesão (${bancaCE})`,
          cargoOrigem: 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'portugues',
          topicoId: 'periodo-composto-conectivos',
          topicoNome: 'Período Composto, Orações e Valores dos Conectivos',
          enunciado: `${ctx}, analise o período "${c.exemplo}". Nesse contexto, o conectivo "${c.conectivo}" introduz valor lógico-semântico de ${ehCerto ? `${c.valor.toLowerCase()} (admitindo substituição semântica por "${c.substitutoValido}")` : `${valorFalso.toLowerCase()}`}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `No período "${c.exemplo}", o conectivo "${c.conectivo}" exprime valor lógico-semântico de ${c.valor.toLowerCase()} (equivalente funcional a "${c.substitutoValido}"), razão pela qual o gabarito é ${ehCerto ? 'CERTO' : `ERRADO (a assertiva trocou por ${valorFalso.toLowerCase()})`}. ${analiseConectivo}`,
          justC: ehCerto ? `CORRETA. "${c.conectivo}" tem valor de ${c.valor.toLowerCase()}.` : `INCORRETA. O valor real de "${c.conectivo}" é ${c.valor.toLowerCase()}, e não ${valorFalso.toLowerCase()}.`,
          justE: ehCerto ? `INCORRETA. A classificação semântica está exata.` : `CORRETA. O item atribuiu valor semântico trocado ao conectivo "${c.conectivo}".`,
          conceitoChave: `Semântica de "${c.conectivo}" (${c.valor})`,
          armadilha: 'Pegadinhas de conectivos eruditos: conquanto, porquanto, posto que, destarte, malgrado e pois posposto.',
          estrategia: 'Verifique a relação lógica entre as duas orações antes de classificar o conectivo.',
          dificuldade: 'Médio',
          fonteUrl: URL_ABL,
          fonteNome: 'Gramática Normativa — Conectivos',
        })
      );
    }
  }

  return lista;
}
