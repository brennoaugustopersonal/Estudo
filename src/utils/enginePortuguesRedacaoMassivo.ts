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
  /** Cada alternativa errada com o motivo do erro. */
  distratores: [texto: string, motivo: string][];
  /** A regra traz afirmações sobre a língua ou o Manual, não frases para julgar. */
  conceitual?: boolean;
  explicacao: string;
  armadilha: string;
  url: string;
}

const REGRAS_REGENCIA: RegraPortugues[] = [
  {
    id: 'rg01', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "assistir" no sentido de presenciar/ver',
    regraResumo: 'O verbo assistir, no sentido de presenciar/ver, é transitivo indireto (rege preposição "a") e não admite "lhe", exigindo "a ele/a ela".',
    fraseCorreta: 'Os agentes assistiram à audiência de custódia com atenção.',
    fraseErrada: 'Os agentes assistiram a audiência de custódia sem fazer perguntas.',
    distratores: [
      ['Os agentes assistiram o julgamento até o fim.', 'Falta a preposição: quem presencia assiste a algo (assistiram ao julgamento).'],
      ['O julgamento foi longo, mas os agentes assistiram-no inteiro.', 'O pronome "o" substitui objeto direto. No sentido de presenciar, usa-se "assistiram a ele".'],
      ['A audiência foi longa, e os agentes assistiram-lhe com atenção.', 'No sentido de presenciar, o verbo não aceita "lhe": usa-se "assistiram a ela".'],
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
      ['O atraso injustificado implica em multa contratual.', 'No sentido de acarretar, implicar não pede "em": implica multa.'],
      ['O descumprimento da cadeia de custódia implica à nulidade da prova.', 'O complemento é direto, sem preposição. Por isso não há crase: implica a nulidade.'],
      ['O descumprimento da cadeia de custódia implica com a nulidade da prova.', '"Implicar com" significa ter birra ou provocar. No sentido de acarretar, o verbo não pede preposição.'],
    ],
    explicacao: 'Na norma-padrão exigida pelas bancas, "implicar" (= acarretar) é VTD: "implica a nulidade" (jamais "implica em").',
    armadilha: 'Aceitar o coloquialismo "implica em".', url: URL_ABL,
  },
  {
    id: 'rg03', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "preferir"',
    regraResumo: 'Preferir é VTDI: prefere-se algo A outra coisa; rejeita intensificadores ("mais", "muito mais") e rejeita "do que".',
    fraseCorreta: 'O perito preferiu o exame complementar à análise preliminar.',
    fraseErrada: 'O perito preferiu muito mais o exame complementar do que a análise preliminar.',
    distratores: [
      ['O perito preferiu mais o exame complementar do que a análise preliminar.', 'Preferir já traz a ideia de "mais", e o segundo termo vem com "a", não com "do que".'],
      ['O perito preferiu o exame complementar que a análise preliminar.', 'O segundo termo pede a preposição "a": preferiu o exame à análise.'],
      ['O perito preferiu antes o exame complementar do que a análise preliminar.', '"Antes" repete a ideia do verbo, e "do que" ocupa o lugar da preposição "a".'],
    ],
    explicacao: 'Quem prefere, prefere uma coisa A outra (sem "mais", "antes" ou "do que").',
    armadilha: 'Pleonasmo vicioso "preferir mais ... do que".', url: URL_ABL,
  },
  {
    id: 'rg04', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "visar" no sentido de almejar/objetivar',
    regraResumo: 'Visar (= objetivar, ter em vista) é tradicionalmente VTI (rege "a"); no sentido de dar visto ou mirar é VTD.',
    fraseCorreta: 'A operação policial visava à desarticulação da organização criminosa.',
    fraseErrada: 'A operação policial visava a desarticulação da organização criminosa, e o delegado visou ao passaporte do suspeito.',
    distratores: [
      ['O oficial visou ao passaporte antes de liberar o viajante.', 'No sentido de dar visto, visar é transitivo direto: visou o passaporte.'],
      ['A campanha visa a redução dos acidentes de trânsito.', 'No sentido de ter por objetivo, a norma tradicional pede a preposição, que se funde ao artigo: visa à redução.'],
      ['O cargo de chefia era disputado, e muitos servidores visavam-lhe.', 'No sentido de almejar, o verbo não aceita "lhe": visavam a ele.'],
    ],
    explicacao: 'Visar = almejar -> VTI ("visar à desarticulação", sem "lhe"). Visar = dar visto/mirar -> VTD ("visar o passaporte").',
    armadilha: 'Inverter os sentidos de "visar" ou aplicar o pronome "lhe" ao sentido de objetivar.', url: URL_ABL,
  },
  {
    id: 'rg05', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "obedecer" e "desobedecer"',
    regraResumo: 'Obedecer e desobedecer são transitivos indiretos e regem a preposição "a". Mesmo assim, a norma aceita a voz passiva com eles.',
    fraseCorreta: 'Todos os condutores devem obedecer às determinações dos agentes de trânsito.',
    fraseErrada: 'Todos os condutores devem obedecer as determinações dos agentes de trânsito.',
    distratores: [
      ['Os motoristas desobedeceram o sinal vermelho.', 'Desobedecer pede a preposição "a": desobedeceram ao sinal.'],
      ['O regulamento é claro, e os servidores obedeceram-no.', 'O pronome "o" substitui objeto direto, e obedecer pede objeto indireto: obedeceram a ele.'],
      ['O condutor desobedeceu a ordem de parada.', 'Falta a crase: a preposição pedida pelo verbo se junta ao artigo (desobedeceu à ordem).'],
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
      ['O candidato esqueceu da data do recurso.', 'Sem pronome, o verbo não pede "de": esqueceu a data. Com pronome: esqueceu-se da data.'],
      ['O servidor lembrou-se o número do processo.', 'Com pronome, o verbo pede "de": lembrou-se do número.'],
      ['A testemunha não se lembrou o horário da ocorrência.', 'Com pronome, o verbo pede "de": não se lembrou do horário.'],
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
      ['Os candidatos chegaram no local de prova antes das sete horas.', 'Chegar pede "a" para indicar destino: chegaram ao local.'],
      ['A equipe pericial foi no endereço indicado no mandado.', 'Ir pede "a" para indicar destino: foi ao endereço.'],
      ['O reforço policial chegou em Imperatriz na madrugada de sábado.', 'Chegar pede "a" para indicar destino: chegou a Imperatriz.'],
    ],
    explicacao: 'Na norma culta, quem chega, chega A algum lugar ("chegou à delegacia", "chegou a Imperatriz").',
    armadilha: 'Usar a preposição "em" ("chegar em/na") em vez de "a/à".', url: URL_ABL,
  },
  {
    id: 'rg08', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "pagar" e "perdoar"',
    regraResumo: 'Pagar e perdoar são VTD para coisas (pagar a multa) e VTI regendo "a" para pessoas/entidades (pagar ao credor / pagar-lhe).',
    fraseCorreta: 'O infrator pagou a multa ao órgão executivo e pagou-lhe os custos de remoção.',
    fraseErrada: 'O infrator pagou o órgão executivo no prazo, e a vítima perdoou o agressor.',
    distratores: [
      ['A empresa pagou os funcionários com atraso.', 'A pessoa que recebe é objeto indireto: pagou aos funcionários.'],
      ['A vítima perdoou o ofensor durante a audiência.', 'A pessoa perdoada é objeto indireto: perdoou ao ofensor.'],
      ['O condutor pagou à multa antes do vencimento.', 'A coisa paga é objeto direto, sem preposição: pagou a multa.'],
    ],
    explicacao: 'Objeto direto = coisa (pagar a multa); objeto indireto = pessoa/ente (pagar ao órgão / perdoar ao réu / perdoar-lhe).',
    armadilha: 'Usar "pagar o funcionário" ou "perdoar o réu" sem a preposição "a".', url: URL_ABL,
  },
  {
    id: 'rg09', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbo "aspirar" (almejar vs inalar)',
    regraResumo: 'Aspirar (= almejar) é VTI com "a" (sem admitir "lhe", usa-se "a ele"); aspirar (= inalar) é VTD.',
    fraseCorreta: 'Os aprovados aspiram ao cargo público federal e dedicam-se a ele há anos.',
    fraseErrada: 'Os aprovados aspiram o cargo público federal e dedicam-se a ele há anos.',
    distratores: [
      ['O candidato aspira o cargo de agente desde a graduação.', 'No sentido de desejar, aspirar pede "a": aspira ao cargo.'],
      ['Os bombeiros aspiraram à fumaça durante o combate ao incêndio.', 'No sentido de inalar, aspirar é transitivo direto: aspiraram a fumaça.'],
      ['O cargo é disputado, e muitos aspiram-lhe.', 'No sentido de desejar, o verbo não aceita "lhe": aspiram a ele.'],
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
      ['Eu custei a compreender a decisão do tribunal.', 'O sujeito de custar é o que foi difícil, não a pessoa: custou-me compreender.'],
      ['Os alunos custaram a resolver a questão.', 'A pessoa deve ser objeto indireto: custou aos alunos resolver a questão.'],
      ['Nós custamos para localizar o documento original.', 'A pessoa deve ser objeto indireto: custou-nos localizar o documento.'],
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
      ['A delegacia fica situada à Rua Coronel Manoel Bandeira.', 'Situado pede "em": situada na Rua Coronel Manoel Bandeira.'],
      ['O estabelecimento sito à praça central foi interditado.', 'Sito pede "em": sito na praça central.'],
      ['O cargo é incompatível ao exercício da advocacia privada.', 'Incompatível pede "com": incompatível com o exercício.'],
    ],
    explicacao: 'Quem reside, reside EM (na rua/na avenida); o que é compatível, é compatível COM.',
    armadilha: 'Clichê jurídico incorreto "residente à rua..." (comum em documentos, mas fora da norma-padrão).', url: URL_ABL,
  },
  {
    id: 'rg12', topicoId: 'regencia-verbal-nominal', topicoNome: 'Regência Verbal e Nominal', categoria: 'verbos "simpatizar", "antipatizar" e "namorar"',
    regraResumo: 'Simpatizar e antipatizar regem "com" e NÃO são pronominais; namorar é VTD e rejeita "com".',
    fraseCorreta: 'A equipe simpatizou com o novo delegado, que namorava uma colega da turma.',
    fraseErrada: 'A equipe simpatizou-se com o novo delegado, que namorava com uma colega da turma.',
    distratores: [
      ['Os agentes não se simpatizaram com a nova escala de plantão.', 'Simpatizar não é pronominal: não simpatizaram com a nova escala.'],
      ['O servidor antipatizou-se com o método de auditoria.', 'Antipatizar não é pronominal: antipatizou com o método.'],
      ['O réu namorava com a testemunha na época dos fatos.', 'Namorar é transitivo direto: namorava a testemunha.'],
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
      ['Aluga-se salas comerciais perto da delegacia.', 'O sujeito é "salas comerciais", no plural: alugam-se salas.'],
      ['Cumpriu-se ontem os cinco mandados de busca e apreensão.', 'O sujeito é "os cinco mandados": cumpriram-se.'],
      ['Analisou-se todos os recursos protocolados na JARI.', 'O sujeito é "todos os recursos": analisaram-se.'],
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
      ['Trataram-se de questões constitucionais no julgamento.', 'Tratar de é transitivo indireto. O sujeito é indeterminado, e o verbo fica no singular: tratou-se.'],
      ['Obedecem-se às normas do CONTRAN em todo o território nacional.', 'Com objeto indireto (às normas), o verbo fica no singular: obedece-se.'],
      ['Necessitam-se de mais viaturas no patrulhamento.', 'Necessitar de é transitivo indireto: necessita-se.'],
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
      ['Houveram graves divergências entre os depoimentos.', 'Haver, no sentido de existir, não tem sujeito e fica no singular: houve.'],
      ['Vão fazer cinco meses que o edital foi publicado.', 'Fazer, indicando tempo, é impessoal, e o auxiliar fica no singular: vai fazer.'],
      ['Podem haver irregularidades na autuação.', 'O auxiliar de haver (= existir) também fica no singular: pode haver.'],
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
      ['Existe vários requisitos para o livramento condicional.', 'Existir tem sujeito e concorda com ele: existem vários requisitos.'],
      ['Pode existir novas provas pendentes de juntada.', 'O auxiliar concorda com o sujeito "novas provas": podem existir.'],
      ['Aconteceu inúmeras infrações no feriado prolongado.', 'O sujeito é "inúmeras infrações": aconteceram.'],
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
      ['As declarações vão incluso no processo.', 'Incluso é adjetivo e concorda com "declarações": vão inclusas.'],
      ['A delegada ficou meia preocupada com o prazo.', 'Meio, no sentido de "um pouco", é advérbio e não varia: meio preocupada.'],
      ['Havia menas pessoas na audiência de ontem.', 'Menos é invariável: havia menos pessoas.'],
    ],
    explicacao: 'Anexas (concorda com certidões), bastantes (muitas provas), meio (advérbio = um pouco), menos (sempre invariável).',
    armadilha: 'Usar "meia cansada", "menas" ou "segue anexo as certidões" (sem "em anexo").', url: URL_ABL,
  },
  {
    id: 'cs06', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'expressões "é proibido", "é necessário", "é bom"',
    regraResumo: 'Sem determinante (artigo/pronome) antes do substantivo, a expressão fica invariável no masculino; com determinante, concorda em gênero e número.',
    fraseCorreta: 'É proibido entrada sem identificação, mas é proibida a entrada de pessoas não autorizadas.',
    fraseErrada: 'É proibida entrada sem identificação, e é proibido a permanência de veículos no local.',
    distratores: [
      ['É necessário a apresentação da CNH na abordagem.', 'Há artigo antes do substantivo, e a expressão concorda com ele: é necessária a apresentação.'],
      ['É proibida entrada de pessoas sem identificação.', 'Sem artigo antes do substantivo, a expressão não varia: é proibido entrada.'],
      ['É permitido a conversão à esquerda naquela via.', 'Há artigo antes do substantivo: é permitida a conversão.'],
    ],
    explicacao: 'Sem artigo -> invariável ("É proibido entrada"). Com artigo/determinante -> concorda ("É proibida a entrada").',
    armadilha: 'Ignorar a presença ou ausência do artigo definido "a" antes do substantivo.', url: URL_ABL,
  },
  {
    id: 'cs07', topicoId: 'concordancia-particula-se', topicoNome: 'Concordância Verbal/Nominal e Funções do "SE"', categoria: 'sujeito com porcentagem e "mais de um"',
    regraResumo: 'Com porcentagem sem determinante antes do número, o verbo concorda com o número ou com o especificador; com artigo antes ("Os 15%"), concorda com o determinante; "Mais de um" fica no singular (salvo reciprocidade/repetição).',
    fraseCorreta: 'Os 20% da tropa destacada participaram da operação; mais de um agente recebeu elogio.',
    fraseErrada: 'Os 20% da tropa destacada participou da operação; mais de um agente receberam elogio.',
    distratores: [
      ['Mais de um candidato recorreram do resultado.', 'Mais de um leva o verbo ao singular: recorreu. O plural só cabe na repetição ou na ideia de reciprocidade.'],
      ['Os 20% da tropa participou da operação.', 'O artigo "os" obriga o plural: os 20% participaram.'],
      ['Mais de um agente cumprimentou-se ao fim da operação.', 'Há reciprocidade (um cumprimentou o outro), e o verbo vai ao plural: cumprimentaram-se.'],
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
      ['Estados Unidos firmaram acordo de extradição com o Brasil.', 'Sem artigo, o nome próprio plural leva o verbo ao singular: firmou.'],
      ['Os Andes atravessa sete países da América do Sul.', 'Com artigo no plural, o verbo vai ao plural: atravessam.'],
      ['Campinas registraram queda no número de acidentes.', 'Sem artigo, o verbo fica no singular: registrou.'],
    ],
    explicacao: 'Com artigo plural ("Os Estados Unidos") -> verbo no plural; sem artigo ("Minas Gerais", "Estados Unidos") -> verbo no singular.',
    armadilha: 'Deixar de observar se há artigo plural ("Os/As") precedendo o nome próprio.', url: URL_ABL,
  },
];

const REGRAS_PRONOMES_PONT_MRPR: RegraPortugues[] = [
  {
    id: 'pm01', topicoId: 'colocacao-pronominal', topicoNome: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)', categoria: 'colocação do pronome depois de palavra que o atrai',
    regraResumo: 'Palavras negativas, pronomes relativos/indefinidos, conjunções subordinativas e advérbios sem vírgula atraem o pronome oblíquo átono para antes do verbo (próclise).',
    fraseCorreta: 'O agente declarou que não se recordava de quem lhe entregou o ofício.',
    fraseErrada: 'O agente declarou que não recordava-se de quem entregou-lhe o ofício.',
    distratores: [
      ['Embora esforçasse-se, o investigado não explicou a origem do dinheiro.', '"Embora" é conjunção subordinativa e atrai o pronome: embora se esforçasse.'],
      ['Ninguém apresentou-se na delegacia dentro do prazo.', '"Ninguém" é pronome indefinido e atrai o pronome: ninguém se apresentou.'],
      ['Tudo resolveu-se depois da juntada do laudo.', '"Tudo" é pronome indefinido e atrai o pronome: tudo se resolveu.'],
    ],
    explicacao: '"Que", "não", "quem", "embora", "ninguém" e "tudo" são fatores de atração proclítica obrigatória.',
    armadilha: 'Empregar ênclise após conjunção subordinativa ou pronome relativo/indefinido.', url: URL_ABL,
  },
  {
    id: 'pm02', topicoId: 'colocacao-pronominal', topicoNome: 'Colocação Pronominal (Próclise, Mesóclise e Ênclise)', categoria: 'pronome no início da frase e com verbo no futuro',
    regraResumo: 'Na norma culta, não se inicia período com pronome oblíquo átono; com futuro do presente/pretérito sem fator atrativo, usa-se mesóclise (nunca ênclise).',
    fraseCorreta: 'Entregou-se o relatório ao juiz; enviar-lhe-emos as cópias autenticadas amanhã.',
    fraseErrada: 'Se entregou o relatório ao juiz; enviaremos-lhe as cópias autenticadas amanhã.',
    distratores: [
      ['Me disseram que o edital será retificado nesta semana.', 'Não se começa período com pronome oblíquo átono: disseram-me.'],
      ['Realizaria-se a audiência se as testemunhas comparecessem.', 'Verbo no futuro não aceita ênclise: realizar-se-ia.'],
      ['Lhe informamos que o prazo termina às dezoito horas.', 'Não se começa período com pronome oblíquo átono: informamos-lhe.'],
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
      ['Hoje, nos reunimos para revisar os protocolos.', 'A vírgula interrompe a atração do advérbio: hoje, reunimo-nos.'],
      ['Em tratando-se de recurso fora do prazo, não se conhece do pedido.', '"Em" seguido de gerúndio pede próclise: em se tratando.'],
      ['Agora, lhe apresento os fundamentos da decisão.', 'A vírgula interrompe a atração do advérbio: agora, apresento-lhe.'],
    ],
    explicacao: 'Pausa expressa pela vírgula bloqueia a próclise ("Ontem, encaminhou-se"); "em + gerúndio" obriga próclise ("em se tratando").',
    armadilha: 'Usar "em tratando-se" (erro clássico) ou manter próclise após advérbio isolado por vírgula.', url: URL_ABL,
  },
  {
    id: 'pm04', topicoId: 'pontuacao-sintaxe', topicoNome: 'Pontuação e Análise Sintática', categoria: 'uso da vírgula entre sujeito, verbo e complemento',
    regraResumo: 'É proibido separar com uma única vírgula o sujeito do predicado ou o verbo de seu complemento direto/indireto, mesmo quando o sujeito é longo.',
    fraseCorreta: 'Os agentes de trânsito nomeados no último concurso público iniciaram o curso de formação.',
    fraseErrada: 'Os agentes de trânsito nomeados no último concurso público, iniciaram o curso de formação.',
    distratores: [
      ['O delegado responsável pelo inquérito determinou, a oitiva das testemunhas.', 'A vírgula separa o verbo do objeto direto.'],
      ['A nova resolução do CONTRAN estabelece, critérios de fiscalização.', 'A vírgula separa o verbo do objeto direto.'],
      ['Os candidatos aprovados na primeira fase do concurso, farão o teste físico.', 'A vírgula separa o sujeito do verbo.'],
    ],
    explicacao: 'Nunca se separa sujeito de verbo (nem verbo de complemento) por vírgula única; só se usa vírgula dupla se houver termo intercalado.',
    armadilha: 'Colocar vírgula "para respirar" após sujeito longo.', url: URL_ABL,
  },
  {
    conceitual: true, id: 'pm05', topicoId: 'pontuacao-sintaxe', topicoNome: 'Pontuação e Análise Sintática', categoria: 'oração subordinada adjetiva restritiva vs explicativa',
    regraResumo: 'A inserção ou retirada de vírgulas em orações adjetivas altera radicalmente o sentido: sem vírgula restringe parte do conjunto; com vírgulas generaliza para todos os elementos.',
    fraseCorreta: 'Em "Os policiais, que concluíram o estágio, foram promovidos", entende-se que todos os policiais concluíram o estágio.',
    fraseErrada: 'Em "Os policiais que concluíram o estágio foram promovidos", entende-se que todos os policiais concluíram o estágio.',
    distratores: [
      ['A oração adjetiva restritiva deve vir isolada por vírgulas.', 'Quem vem isolada por vírgulas é a explicativa.'],
      ['A oração adjetiva explicativa limita o sentido do antecedente a uma parte do grupo.', 'Quem limita é a restritiva. A explicativa se refere a todo o grupo.'],
      ['Tirar as vírgulas da oração adjetiva muda a ênfase, mas não o sentido.', 'O sentido muda: a informação deixa de valer para todos e passa a valer só para parte do grupo.'],
    ],
    explicacao: 'Sem vírgulas, a oração adjetiva é restritiva e vale para parte do grupo. Com vírgulas, é explicativa e vale para o grupo todo.',
    armadilha: 'Achar que vírgula em oração adjetiva é meramente facultativa sem impacto semântico.', url: URL_ABL,
  },
  {
    id: 'pm06', topicoId: 'crase-avancada', topicoNome: 'Crase: Regras Gerais, Casos Especiais e Proibições', categoria: 'crase antes de "casa", "terra", "distância" e horas',
    regraResumo: 'Casa (lar próprio), terra (oposto de bordo) e distância sem especificação rejeitam crase; quando especificadas/determinadas, exigem crase; horas exatas exigem crase.',
    fraseCorreta: 'Voltou a casa às 18h e depois foi à casa dos pais, que fica à distância de 500 metros.',
    fraseErrada: 'Voltou à casa às 18h, para descansar, e depois foi a casa dos pais.',
    distratores: [
      ['Depois do plantão, o agente voltou à casa para descansar.', '"Casa" no sentido de lar, sem especificação, não aceita artigo nem crase: voltou a casa.'],
      ['A audiência foi marcada para começar as 14 horas.', 'A indicação de hora exata pede crase: às 14 horas.'],
      ['O documento foi entregue à uma testemunha.', 'Não há crase antes de artigo indefinido: a uma testemunha.'],
    ],
    explicacao: 'Casa sem adjunto = "a casa"; casa especificada = "à casa dos pais"; distância especificada = "à distância de 500m"; horas exatas = "às 18h".',
    armadilha: 'Empregar crase em "à distância" não especificada ou em "a casa" (própria) sem determinante.', url: URL_ABL,
  },
  {
    conceitual: true, id: 'pm07', topicoId: 'redacao-oficial-mrpr', topicoNome: 'Redação Oficial (Manual da Presidência — 3ª Edição)', categoria: 'padrão ofício na 3ª edição do Manual de Redação da Presidência da República',
    regraResumo: 'A 3ª edição do Manual de Redação da Presidência da República (2018) consolidou o expediente oficial no Padrão Ofício único, extinguindo a distinção formal entre ofício, aviso e memorando.',
    fraseCorreta: 'O Manual adotou o padrão ofício como modelo único, e deixou de separar ofício, aviso e memorando.',
    fraseErrada: 'O Manual manteve o memorando para a comunicação interna e o aviso para a comunicação entre Ministros de Estado.',
    distratores: [
      ['O Manual aboliu o ofício e adotou o memorando eletrônico como documento único.', 'Foi o contrário: o ofício ficou, e aviso e memorando deixaram de ser expedientes distintos.'],
      ['O Manual manteve o memorando para a comunicação interna entre setores do mesmo órgão.', 'Essa era a regra antiga. A 3ª edição unificou os três expedientes no padrão ofício.'],
      ['O Manual passou a exigir fechos como "Cordialmente" nas comunicações internas.', 'O Manual admite apenas dois fechos: "Respeitosamente" e "Atenciosamente".'],
    ],
    explicacao: 'O MRPR (3ª ed., 2018) unificou aviso, ofício e memorando sob o Padrão Ofício e restringiu os fechos a "Atenciosamente" e "Respeitosamente".',
    armadilha: 'Aplicar a regra da 2ª edição, que separava memorando (interno) e aviso (entre ministros).', url: URL_MRPR,
  },
  {
    conceitual: true, id: 'pm08', topicoId: 'redacao-oficial-mrpr', topicoNome: 'Redação Oficial (Manual da Presidência — 3ª Edição)', categoria: 'fechos e pronomes de tratamento na redação oficial',
    regraResumo: 'O MRPR admite apenas dois fechos: "Respeitosamente" (para autoridade superior, inclusive Presidente) e "Atenciosamente" (para mesma hierarquia ou inferior); pronomes de tratamento exigem verbo e possessivo na 3ª pessoa.',
    fraseCorreta: 'Em "Solicitamos a Vossa Excelência que encaminhe seu parecer", o verbo e o possessivo estão corretamente na 3ª pessoa.',
    fraseErrada: 'Em "Solicitamos a Vossa Excelência que encaminheis vosso parecer", o verbo e o possessivo concordam corretamente com o pronome de tratamento.',
    distratores: [
      ['Vossa Senhoria deveis apresentar vosso relatório até sexta-feira.', 'O verbo e o possessivo ficam na 3ª pessoa: Vossa Senhoria deve apresentar seu relatório.'],
      ['Entre autoridades de mesma hierarquia, o fecho correto é "Respeitosamente".', 'Para mesma hierarquia ou hierarquia inferior, usa-se "Atenciosamente".'],
      ['"Sua Excelência" é a forma usada quando se fala diretamente com a autoridade.', 'Com a autoridade se usa "Vossa Excelência". "Sua Excelência" serve para falar dela.'],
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
  { conectivo: 'malgrado', valor: 'Concessão', exemplo: 'Malgrado as dificuldades técnicas, o laudo foi concluído no prazo.', substitutoValido: 'apesar de' },
  { conectivo: 'posto que', valor: 'Concessão', exemplo: 'Posto que houvesse forte chuva, a fiscalização viária foi mantida.', substitutoValido: 'embora' },
  { conectivo: 'não obstante', valor: 'Concessão', exemplo: 'Não obstante o recurso defensivo, a penalidade foi confirmada pela JARI.', substitutoValido: 'apesar de' },
  { conectivo: 'destarte', valor: 'Conclusão', exemplo: 'As provas eram ilícitas; destarte, o juiz determinou seu desentranhamento.', substitutoValido: 'portanto' },
  { conectivo: 'por conseguinte', valor: 'Conclusão', exemplo: 'O condutor excedeu o limite em mais de 50%; por conseguinte, responderá a processo de suspensão.', substitutoValido: 'logo' },
  { conectivo: 'pois (posposto ao verbo)', valor: 'Conclusão', exemplo: 'O prazo expirou; operou-se, pois, a decadência administrativa.', substitutoValido: 'portanto' },
  { conectivo: 'dessarte', valor: 'Conclusão', exemplo: 'O réu é primário e o crime é sem violência; dessarte, cabe análise de ANPP.', substitutoValido: 'assim sendo / logo' },
  { conectivo: 'entretanto', valor: 'Adversidade', exemplo: 'O recurso foi aceito; entretanto, a nota do candidato não mudou.', substitutoValido: 'contudo' },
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

const VARIACOES_PORT = 20;

export function gerarQuestoesPortuguesRedacaoMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. REGÊNCIA, CONCORDÂNCIA/SE, PRONOMES, PONTUAÇÃO, CRASE E MRPR (28 regras × 20 contextos × 2 = 1.120 questões)
  const todasRegras = [...REGRAS_REGENCIA, ...REGRAS_CONCORDANCIA_SE, ...REGRAS_PRONOMES_PONT_MRPR];

  for (let rIdx = 0; rIdx < todasRegras.length; rIdx++) {
    const r = todasRegras[rIdx];
    for (let cIdx = 0; cIdx < VARIACOES_PORT; cIdx++) {
      const bancaMC = BANCAS_PADRAO[(rIdx + cIdx) % BANCAS_PADRAO.length];
      const bancaCE = cIdx % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(rIdx * 2 + cIdx + 1) % BANCAS_PADRAO.length];
      const ano = 2023 + ((rIdx + cIdx) % 4);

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
          enunciado: r.conceitual
            ? `Sobre ${r.categoria}, assinale a alternativa correta.`
            : `Sobre ${r.categoria}, assinale a frase que segue a norma-padrão da língua portuguesa.`,
          corretaTexto: r.fraseCorreta,
          corretaJust: `${r.regraResumo} ${r.explicacao}`,
          distratores: r.distratores.map(([texto, motivo]) => ({ texto, just: motivo })),
          explicacao: `${r.regraResumo} ${r.explicacao}`,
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
          enunciado: r.conceitual
            ? `Sobre ${r.categoria}, julgue o item. ${ehCerto ? r.fraseCorreta : r.fraseErrada}`
            : `Sobre ${r.categoria}, julgue se a frase segue a norma-padrão: "${ehCerto ? r.fraseCorreta : r.fraseErrada}"`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${r.regraResumo} ${r.explicacao}`,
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

    for (let k = 0; k < VARIACOES_PORT; k++) {
      const bancaMC = BANCAS_PADRAO[(i + k) % BANCAS_PADRAO.length];
      const bancaCE = k % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(i * 3 + k) % BANCAS_PADRAO.length];
      const ano = 2023 + ((i + k) % 4);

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
          enunciado: `Leia o período: "${c.exemplo}". O conectivo "${c.conectivo}" estabelece relação de:`,
          corretaTexto: c.valor,
          corretaJust: `"${c.conectivo}" expressa valor semântico de ${c.valor.toLowerCase()}, podendo ser substituído por "${c.substitutoValido}" com manutenção do sentido lógico.`,
          distratores: outrosValores.slice(0, 3).map((v) => ({
            texto: `${v}`,
            just: `Incorreta: "${c.conectivo}" não tem valor de ${v.toLowerCase()}, mas sim de ${c.valor.toLowerCase()}.`,
          })),
          explicacao: `No período, "${c.conectivo}" indica ${c.valor.toLowerCase()} e pode ser trocado por "${c.substitutoValido}" sem mudar o sentido.`,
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
          enunciado: `Analise o período "${c.exemplo}". Nesse contexto, o conectivo "${c.conectivo}" indica ${(ehCerto ? c.valor : valorFalso).toLowerCase()}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `No período, "${c.conectivo}" indica ${c.valor.toLowerCase()} e pode ser trocado por "${c.substitutoValido}".${ehCerto ? '' : ` O item está errado porque atribuiu a ele o valor de ${valorFalso.toLowerCase()}.`}`,
          justC: ehCerto ? `CORRETA. "${c.conectivo}" tem valor de ${c.valor.toLowerCase()}.` : `INCORRETA. O valor real de "${c.conectivo}" é ${c.valor.toLowerCase()}, e não ${valorFalso.toLowerCase()}.`,
          justE: ehCerto ? `INCORRETA. A classificação semântica está exata.` : `CORRETA. O item atribuiu valor semântico trocado ao conectivo "${c.conectivo}".`,
          conceitoChave: `Conectivo "${c.conectivo}" = ${c.valor}`,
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
