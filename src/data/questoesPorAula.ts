import type { ConcursoId, Questao } from '../types';
import { TODAS_POLICIAS } from '../utils/questionEngineHelpers';
import { carreirasPorAula } from '../utils/vinculoEdital';
import { CONCURSOS_DATA } from './concursos';
import { PLANALTO, questoesDaBateria, type BateriaDeAula } from './baterias';

interface Bateria extends BateriaDeAula {
  titulo: string;
  carreiras: ConcursoId[];
}

const IMPERATRIZ: ConcursoId[] = ['gmi-imperatriz', 'transito-imperatriz', 'detran-sutran', 'tec-enfermagem-imperatriz'];
const TOCANTINS: ConcursoId[] = ['pcto-investigador', 'pmto-soldado'];
const PCTO: ConcursoId[] = ['pcto-investigador'];
const FISICA: ConcursoId[] = ['cfo-pmma', 'cbmma-soldado', 'eear-sargento', 'espcex-cadete', 'prf-policial'];
const BOMBEIROS: ConcursoId[] = ['cbmma-soldado', 'cfo-pmma'];
const ENFERMAGEM: ConcursoId[] = ['tec-enfermagem-imperatriz'];
const FSADU = 'FSADU - Fundação Sousândrade';

/** Baterias autorais para as aulas que tinham poucas questões, uma por ponto cobrado em cada aula. */
const BATERIAS: Bateria[] = [
  {
    aula: 'regime-disciplinar-pad-imperatriz',
    titulo: 'Regime Disciplinar e PAD em Imperatriz',
    disciplina: 'legislacao-imperatriz',
    carreiras: IMPERATRIZ,
    banca: FSADU,
    fonte: ['Lei Municipal nº 1.593/2015 e Súmulas do STF e do STJ', 'https://imperatriz.ma.gov.br/portal/imperatriz/leis-municipais.html'],
    itens: [
      ['Segundo o art. 146 da Lei nº 1.593/2015, da sindicância pode resultar arquivamento, advertência, suspensão de até trinta dias ou instauração de processo disciplinar.', 'C', 'São os três resultados do art. 146. O limite de 3 dias está em outro artigo, o 110, que define a pena de suspensão.'],
      ['Durante o afastamento preventivo, o servidor de Imperatriz deixa de receber o vencimento básico, que lhe será devolvido se for absolvido.', 'E', 'O afastamento é medida cautelar, e não punição: ocorre sem prejuízo do vencimento básico (art. 116).'],
      ['A falta de advogado no processo administrativo disciplinar, por si só, não ofende a Constituição Federal.', 'C', 'É o teor da Súmula Vinculante 5 do STF. O que não pode faltar é a oportunidade de defesa.'],
      ['Em Imperatriz, faltar ao serviço, sem causa justificada, por sessenta dias interpolados em doze meses configura inassiduidade habitual.', 'C', 'É o conceito do art. 113. O abandono de cargo está no art. 112 e exige ausência intencional.'],
    ],
    multiplas: [
      {
        comando: 'Uma comissão concluiu o PAD depois do prazo legal, sem que o acusado apontasse dificuldade alguma para se defender. Segundo a jurisprudência do STJ, o excesso de prazo:',
        certa: 'só causa nulidade se houver prejuízo demonstrado à defesa.',
        erradas: [
          ['causa a nulidade automática do processo.', 'A Súmula 592 do STJ exige demonstração de prejuízo.'],
          ['obriga ao arquivamento definitivo da apuração.', 'Não há previsão de arquivamento pelo simples excesso de prazo.'],
          ['converte a demissão em suspensão.', 'O prazo do processo não altera a penalidade cabível.'],
        ['transfere o julgamento ao Poder Judiciário.', 'O excesso de prazo não muda a competência.'],
        ],
        comentario: 'Súmula 592 do STJ: o excesso de prazo para a conclusão do PAD só causa nulidade se houver demonstração de prejuízo à defesa.',
      },
    ],
  },
  {
    aula: 'itz-codigo-posturas-poder-policia-municipal',
    titulo: 'Lei Orgânica, Posturas e Poder de Polícia Municipal',
    disciplina: 'legislacao-imperatriz',
    carreiras: IMPERATRIZ,
    banca: FSADU,
    fonte: ['CF/88, arts. 29 e 30, e Súmula Vinculante 38', `${PLANALTO}constituicao/constituicao.htm`],
    itens: [
      ['O município é competente para fixar o horário de funcionamento de estabelecimento comercial.', 'C', 'É o texto da Súmula Vinculante 38, com base no interesse local (art. 30, I, da CF).'],
      ['A autoexecutoriedade do poder de polícia permite à Prefeitura cobrar a multa de posturas à força, sem recorrer ao Judiciário.', 'E', 'A cobrança de multa não é autoexecutória: se o infrator não pagar, o débito vai para a dívida ativa e para a execução fiscal.'],
      ['Preenchidos os requisitos legais, a licença para funcionamento de estabelecimento é ato vinculado, e a Administração não pode negá-la por conveniência.', 'C', 'Licença é ato vinculado; autorização é que costuma ser ato discricionário.'],
    ],
    multiplas: [
      {
        comando: 'De acordo com a Constituição Federal, a lei orgânica do município é:',
        certa: 'votada em dois turnos, com intervalo mínimo de dez dias, aprovada por dois terços da Câmara Municipal e promulgada por ela.',
        erradas: [
          ['votada em turno único, aprovada por maioria absoluta e sancionada pelo Prefeito.', 'Não há sanção: a própria Câmara promulga.'],
          ['votada em dois turnos, aprovada por três quintos da Câmara e promulgada pelo Governador.', 'Três quintos é o quórum de emenda à Constituição Federal.'],
          ['aprovada por lei complementar da Assembleia Legislativa do Estado.', 'A lei orgânica é obra da Câmara Municipal.'],
        ['votada em dois turnos e submetida a referendo popular obrigatório.', 'A Constituição não exige referendo.'],
        ],
        comentario: 'Art. 29 da CF: dois turnos, interstício mínimo de dez dias, dois terços dos membros da Câmara Municipal, que a promulga.',
      },
      {
        comando: 'No ciclo de polícia, o STF admite delegar a sociedade de economia mista que presta serviço público próprio do Estado, em regime não concorrencial, as fases de:',
        certa: 'consentimento, fiscalização e sanção.',
        erradas: [
          ['ordem, consentimento, fiscalização e sanção.', 'A ordem de polícia, que depende de lei, não é delegável.'],
          ['ordem e sanção, apenas.', 'A ordem de polícia não é delegável.'],
          ['consentimento e ordem, apenas.', 'A ordem de polícia não é delegável, e a sanção é.'],
        ['ordem, apenas.', 'Justamente a ordem não pode ser delegada.'],
        ],
        comentario: 'Tema 532 do STF (RE 633.782): são delegáveis o consentimento, a fiscalização e a sanção; a ordem de polícia não.',
      },
    ],
  },
  {
    aula: 'to-sociedade-cultura-povos-indigenas',
    titulo: 'Sociedade e Cultura do Tocantins',
    disciplina: 'geohistoria-tocantins',
    carreiras: TOCANTINS,
    fonte: ['CF/88, art. 231, e IBGE', 'https://cidades.ibge.gov.br/brasil/to/panorama'],
    itens: [
      ['A comunidade quilombola Mumbuca, no Jalapão, é conhecida pelo artesanato em capim-dourado.', 'C', 'Mumbuca fica em Mateiros, no Jalapão, e é referência do artesanato em capim-dourado.'],
      ['O padre Josimo Tavares, coordenador da Pastoral da Terra na região do Bico do Papagaio, foi morto em 1986, em meio a conflitos pela posse da terra.', 'C', 'Ele atuava na defesa de posseiros no extremo norte do atual Tocantins e foi assassinado em Imperatriz (MA).'],
      ['A Guerrilha do Araguaia foi um levante de garimpeiros ocorrido no sudeste do Tocantins na década de 1990.', 'E', 'Foi um movimento armado contra o regime militar, na primeira metade da década de 1970, na região do rio Araguaia, próxima a Xambioá.'],
      ['Compete à Justiça Federal, em qualquer hipótese, julgar crime em que o indígena figure como autor ou vítima.', 'E', 'Pela Súmula 140 do STJ, a competência é da Justiça comum estadual. Só passa à Federal se houver disputa sobre direitos indígenas (art. 109, XI, da CF).'],
    ],
    multiplas: [
      {
        comando: 'As bonecas de cerâmica ritxoko, reconhecidas como patrimônio cultural do Brasil, são expressão do povo:',
        certa: 'Karajá.',
        erradas: [
          ['Xerente.', 'Os Xerente vivem na região de Tocantínia.'],
          ['Apinajé.', 'Os Apinajé vivem no norte do estado, na região de Tocantinópolis.'],
          ['Krahô.', 'Os Krahô vivem na Kraolândia, na região de Itacajá e Goiatins.'],
        ['Javaé.', 'É povo próximo, mas o registro se refere aos Karajá.'],
        ],
        comentario: 'As ritxoko são feitas pelas mulheres Karajá, povo que vive na região da Ilha do Bananal.',
      },
    ],
  },
  {
    aula: 'pcto-estatuto-3461-carreira-unificada',
    titulo: 'Estatuto da PC-TO e Carreira Unificada',
    disciplina: 'estatuto-pcto',
    carreiras: PCTO,
    fonte: ['Lei Estadual TO nº 3.461/2019 e Lei Federal nº 14.735/2023', `${PLANALTO}_ato2023-2026/2023/lei/L14735.htm`],
    itens: [
      ['Na Polícia Civil do Tocantins, os cargos de agente e de escrivão foram unificados no cargo de oficial investigador de polícia.', 'C', 'A unificação veio com a Lei Estadual nº 4.653/2025, na linha da Lei Orgânica Nacional das Polícias Civis.'],
      ['O estatuto vigente da Polícia Civil do Tocantins é a Lei Estadual nº 1.654/2006.', 'E', 'A Lei nº 1.654/2006 foi revogada pela Lei nº 3.461/2019, que é o estatuto em vigor.'],
      ['O oficial investigador pode presidir o inquérito policial quando o delegado estiver de férias.', 'E', 'A presidência do inquérito é do delegado de polícia. O oficial investigador executa diligências e documenta os atos sob essa direção.'],
      ['Edital de concurso policial pode eliminar o candidato na investigação social pelo simples fato de ele responder a inquérito policial.', 'E', 'O STF (Tema 22) considera ilegítima a cláusula que restringe a participação de quem apenas responde a inquérito ou ação penal, salvo previsão legal adequada e constitucional.'],
    ],
  },
  {
    aula: 'pcto-regime-disciplinar-pad-3461',
    titulo: 'Regime Disciplinar da PC-TO',
    disciplina: 'estatuto-pcto',
    carreiras: PCTO,
    fonte: ['Lei Estadual TO nº 3.461/2019 e Súmulas do STJ', 'https://www.al.to.leg.br/'],
    itens: [
      ['A absolvição criminal por falta de provas impede a punição administrativa pelo mesmo fato.', 'E', 'Só vinculam a esfera administrativa a negativa de autoria e a inexistência do fato. A falta de provas não impede a punição disciplinar.'],
      ['É permitida a prova emprestada no PAD, se autorizada pelo juízo competente e respeitados o contraditório e a ampla defesa.', 'C', 'É o teor da Súmula 591 do STJ. Sem autorização do juízo ou sem contraditório, a prova emprestada não vale no PAD.'],
      ['Caracterizada a hipótese legal de demissão, a autoridade pode optar por suspensão, conforme a conveniência do serviço.', 'E', 'Súmula 650 do STJ: a autoridade não dispõe de discricionariedade para aplicar pena diversa de demissão quando caracterizada hipótese que a exige.'],
      ['O policial civil deve cumprir a ordem do superior hierárquico, ainda que manifestamente ilegal, e comunicar o fato depois.', 'E', 'Ordem manifestamente ilegal não deve ser cumprida: a obediência não exclui a responsabilidade de quem a executa.'],
    ],
  },
  {
    aula: 'to-lei-1818-provimento-vacancia',
    titulo: 'Provimento e Vacância na Lei nº 1.818/2007',
    disciplina: 'estatuto-pcto',
    carreiras: PCTO,
    fonte: ['Lei Estadual TO nº 1.818/2007 e CF/88, art. 41', `${PLANALTO}constituicao/constituicao.htm`],
    itens: [
      ['Se o nomeado não tomar posse no prazo legal, será exonerado de ofício.', 'E', 'Sem posse não há investidura: a nomeação fica sem efeito. A exoneração de ofício cabe a quem tomou posse e não entrou em exercício.'],
      ['Promoção e readaptação são, ao mesmo tempo, formas de provimento e de vacância.', 'C', 'Nos dois casos, o servidor deixa um cargo vago e ocupa outro.'],
      ['Remoção é o deslocamento do servidor; redistribuição é o deslocamento do cargo.', 'C', 'Essa é a diferença que as bancas costumam inverter.'],
    ],
    multiplas: [
      {
        comando: 'Servidor estável teve a demissão anulada por decisão judicial. O retorno dele ao cargo, com ressarcimento das vantagens, chama-se:',
        certa: 'reintegração.',
        erradas: [
          ['recondução.', 'Recondução é a volta ao cargo anterior por inabilitação em estágio probatório ou por reintegração do antigo ocupante.'],
          ['reversão.', 'Reversão é o retorno do aposentado.'],
          ['aproveitamento.', 'Aproveitamento é o retorno de quem estava em disponibilidade.'],
          ['readaptação.', 'Readaptação decorre de limitação física ou mental.'],
        ],
        comentario: 'Anulada a demissão, há reintegração (art. 41, § 2º, da CF). Quem ocupava a vaga é reconduzido, aproveitado ou posto em disponibilidade.',
      },
    ],
  },
  {
    aula: 'to-constituicao-seguranca-publica',
    titulo: 'Segurança Pública no Tocantins e Lei Orgânica das Polícias Civis',
    disciplina: 'estatuto-pcto',
    carreiras: PCTO,
    fonte: ['CF/88, arts. 129 e 144', `${PLANALTO}constituicao/constituicao.htm`],
    itens: [
      ['O controle externo da atividade policial pelo Ministério Público torna a Polícia Civil subordinada hierarquicamente ao procurador-geral de Justiça.', 'E', 'Controle externo não é hierarquia. A Polícia Civil continua subordinada ao governador do estado.'],
      ['As polícias civis são dirigidas por delegados de polícia de carreira.', 'C', 'É o que diz o art. 144, § 4º, da CF. O cargo de direção não pode ser entregue a pessoa estranha à carreira de delegado.'],
      ['Incumbe às polícias civis apurar as infrações penais, inclusive as militares, ressalvada a competência da União.', 'E', 'As infrações militares ficam fora: o art. 144, § 4º, diz “exceto as militares”.'],
      ['O Ministério Público pode promover, por autoridade própria, investigações de natureza penal, respeitados os direitos dos investigados.', 'C', 'É a tese do Tema 184 do STF (RE 593.727).'],
      ['Entre os órgãos de segurança pública previstos no art. 144 da Constituição Federal estão as polícias penais federal, estaduais e distrital.', 'C', 'Elas foram incluídas pela EC 104/2019 e estão no inciso VI do artigo.'],
    ],
  },
  {
    aula: 'to-leis-especiais-policia-judiciaria',
    titulo: 'Leis Especiais na Atuação da Polícia Judiciária',
    disciplina: 'legislacao-especial',
    carreiras: PCTO,
    fonte: ['Leis nº 13.869/2019, nº 11.343/2006 e nº 11.340/2006', `${PLANALTO}_ato2019-2022/2019/lei/L13869.htm`],
    itens: [
      ['A divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.', 'C', 'É o art. 1º, § 2º, da Lei nº 13.869/2019, que afasta o chamado crime de hermenêutica.'],
      ['Cumprir mandado de busca domiciliar às 22 horas, sem consentimento do morador, configura crime de abuso de autoridade, presente a finalidade específica exigida em lei.', 'C', 'O art. 22, § 1º, III, da Lei nº 13.869/2019 veda o cumprimento após as 21 horas ou antes das 5 horas.'],
      ['Preso em flagrante por descumprir medida protetiva de urgência, o agressor pode ser solto pelo delegado mediante fiança.', 'E', 'Na hipótese do art. 24-A da Lei Maria da Penha, só a autoridade judicial pode conceder fiança (§ 2º).'],
      ['O tráfico privilegiado é considerado equiparado a crime hediondo.', 'E', 'O art. 112, § 5º, da LEP afasta expressamente o caráter hediondo ou equiparado do tráfico do art. 33, § 4º, da Lei de Drogas.'],
    ],
  },
  {
    aula: 'fis-dinamica-centripeta-atrito',
    titulo: 'Dinâmica, Atrito e Força Centrípeta',
    disciplina: 'fisica-militar',
    carreiras: FISICA,
    fonte: ['Leis de Newton — formulário da aula', 'https://www.gov.br/prf/pt-br'],
    itens: [
      ['Em uma curva plana, é o atrito entre os pneus e a pista que faz o papel de força centrípeta.', 'C', 'Sem inclinação da pista, a única força horizontal voltada para o centro da curva é o atrito estático.'],
      ['Se a velocidade do veículo dobra, a força centrípeta necessária para fazer a mesma curva também dobra.', 'E', 'F = mv²/R: com o dobro da velocidade, a força é quatro vezes maior.'],
      ['A massa do veículo não interfere na velocidade máxima com que ele faz uma curva plana sem derrapar.', 'C', 'Igualando μmg = mv²/R, a massa se cancela: v = √(μgR).'],
    ],
    multiplas: [
      {
        comando: 'Um carro de 1.200 kg acelera a 2 m/s² em pista horizontal. Se as forças de resistência somam 600 N, a força motriz vale:',
        certa: '3.000 N.',
        erradas: [
          ['1.800 N.', 'Aqui a resistência foi subtraída, e não somada.'],
          ['2.400 N.', 'Esse valor é o da força resultante, sem considerar a resistência.'],
          ['12.000 N.', 'Esse valor é o do peso do carro com g = 10 m/s².'],
        ['600 N.', 'É só o valor da resistência.'],
        ],
        comentario: 'Força resultante: 1.200 × 2 = 2.400 N. Como F − 600 = 2.400, a força motriz é 3.000 N.',
      },
      {
        comando: 'Em uma curva plana de raio 50 m, o coeficiente de atrito entre os pneus e a pista é 0,8. Com g = 10 m/s², a maior velocidade sem derrapagem é:',
        certa: '20 m/s (72 km/h).',
        erradas: [
          ['40 m/s (144 km/h).', 'Faltou aplicar a raiz corretamente: √400 = 20.'],
          ['25 m/s (90 km/h).', 'Esse valor não satisfaz v² = μgR.'],
          ['16 m/s (57,6 km/h).', 'Esse valor não satisfaz v² = μgR.'],
        ['400 m/s.', 'É o quadrado da velocidade, sem extrair a raiz.'],
        ],
        comentario: 'v = √(μgR) = √(0,8 × 10 × 50) = √400 = 20 m/s, ou 72 km/h.',
      },
    ],
  },
  {
    aula: 'fis-energia-impulso-colisoes',
    titulo: 'Energia, Impulso e Colisões',
    disciplina: 'fisica-militar',
    carreiras: FISICA,
    fonte: ['Trabalho, energia e quantidade de movimento — formulário da aula', 'https://www.gov.br/prf/pt-br'],
    itens: [
      ['O airbag reduz a força sobre o ocupante porque aumenta o tempo da colisão.', 'C', 'O impulso necessário para parar o corpo é o mesmo; com mais tempo, a força média é menor (I = F·Δt).'],
      ['Em uma colisão perfeitamente inelástica, a energia cinética do sistema se conserva.', 'E', 'Conserva-se a quantidade de movimento. Parte da energia cinética vira deformação, calor e som.'],
    ],
    multiplas: [
      {
        comando: 'Um veículo a 40 km/h leva 10 m para parar com os freios travados. Na mesma pista e nas mesmas condições, a 80 km/h ele parará em:',
        certa: '40 m.',
        erradas: [
          ['20 m.', 'A distância não cresce na mesma proporção da velocidade.'],
          ['30 m.', 'O fator é o quadrado da razão entre as velocidades.'],
          ['80 m.', 'O fator é quatro, e não oito.'],
        ['160 m.', 'Seria multiplicar por 16, e não por 4.'],
        ],
        comentario: 'A energia cinética depende do quadrado da velocidade. Dobrou a velocidade, a distância de frenagem quadruplica: 4 × 10 = 40 m.',
      },
      {
        comando: 'Um caminhão de 8.000 kg a 10 m/s atinge por trás um carro parado de 2.000 kg, e os dois seguem juntos. A velocidade logo após o choque é:',
        certa: '8 m/s.',
        erradas: [
          ['10 m/s.', 'A massa total aumentou, então a velocidade tem de cair.'],
          ['5 m/s.', 'Isso só ocorreria se as massas fossem iguais.'],
          ['12,5 m/s.', 'A velocidade do conjunto não pode superar a do caminhão.'],
        ['2 m/s.', 'Usa a massa do carro no lugar da do caminhão.'],
        ],
        comentario: 'Conservação da quantidade de movimento: 8.000 × 10 = (8.000 + 2.000) × v, logo v = 8 m/s.',
      },
    ],
  },
  {
    aula: 'fis-estatica-hidrostatica-optica',
    titulo: 'Estática, Hidrostática e Óptica',
    disciplina: 'fisica-militar',
    carreiras: FISICA,
    fonte: ['Equilíbrio, fluidos e óptica geométrica — formulário da aula', 'https://www.gov.br/prf/pt-br'],
    itens: [
      ['O retrovisor convexo amplia o campo de visão e forma imagem menor que o objeto, o que dá a impressão de que o veículo está mais longe.', 'C', 'O espelho convexo sempre forma imagem virtual, direita e menor.'],
      ['O empuxo sobre um corpo totalmente submerso é igual ao peso do próprio corpo.', 'E', 'O empuxo é igual ao peso do líquido deslocado. Só coincide com o peso do corpo quando ele fica em equilíbrio.'],
    ],
    multiplas: [
      {
        comando: 'Em um elevador hidráulico, o êmbolo menor tem 20 cm² e o maior, 400 cm². Para sustentar um carro de 12.000 N, a força no êmbolo menor deve ser de:',
        certa: '600 N.',
        erradas: [
          ['240 N.', 'A razão entre as áreas é 20, e não 50.'],
          ['1.200 N.', 'A razão entre as áreas é 20, e não 10.'],
          ['12.000 N.', 'Força igual exigiria áreas iguais.'],
        ['60 N.', 'Erra por um fator de dez.'],
        ],
        comentario: 'Princípio de Pascal: F/20 = 12.000/400, logo F = 600 N.',
      },
    ],
  },
  {
    aula: 'le-espanhol-instrumental-prf',
    titulo: 'Espanhol Instrumental: Falsos Amigos e Conectivos',
    disciplina: 'lingua-estrangeira',
    carreiras: ['prf-policial', 'transito-nacional'],
    fonte: ['Diccionario de la lengua española (RAE)', 'https://dle.rae.es/'],
    itens: [
      ['Na frase “El presunto autor fue detenido en la carretera”, a palavra “presunto” significa “suposto”.', 'C', 'Presunto, em espanhol, é o que se presume. O alimento chama-se jamón.'],
      ['Em “Todavía no ha llegado el informe”, a palavra “todavía” indica oposição e equivale a “entretanto”.', 'E', '“Todavía” é advérbio de tempo: ainda. A frase diz que o relatório ainda não chegou.'],
      ['Em “Escriba su apellido y la fecha de nacimiento”, pede-se o apelido e o local de nascimento.', 'E', 'Apellido é sobrenome (apelido é apodo) e fecha é data.'],
      ['Na expressão “lo importante es prevenir”, “lo” é artigo neutro e acompanha adjetivo.', 'C', 'O neutro “lo” forma expressões abstratas com adjetivos, advérbios e particípios. Com substantivo masculino usa-se “el”.'],
      ['Em “La mujer embarazada no quiso bajar del coche”, afirma-se que a mulher estava envergonhada.', 'E', 'Embarazada significa grávida. Envergonhada é avergonzada.'],
    ],
    multiplas: [
      {
        comando: '“Llovía mucho; sin embargo, el conductor no redujo la velocidad.” O conectivo destacado, “sin embargo”, pode ser substituído, sem alterar o sentido, por:',
        certa: 'no obstante.',
        erradas: [
          ['por lo tanto.', 'Indica conclusão.'],
          ['mientras.', 'Indica simultaneidade.'],
          ['ya que.', 'Indica causa.'],
        ['además.', 'Acrescenta informação, sem ideia de oposição.'],
        ],
        comentario: '“Sin embargo” e “no obstante” marcam contraste: chovia muito, mas o condutor não reduziu a velocidade.',
      },
    ],
  },
  {
    aula: 'susp-lei-13675-2018',
    titulo: 'Sistema Único de Segurança Pública',
    disciplina: 'legislacao-especial',
    carreiras: TODAS_POLICIAS,
    fonte: ['Lei nº 13.675/2018 (SUSP)', `${PLANALTO}_ato2015-2018/2018/lei/L13675.htm`],
    itens: [
      ['A União, os estados, o Distrito Federal e os municípios são integrantes estratégicos do SUSP, por meio de seus Poderes Executivos.', 'C', 'É o art. 9º, § 1º, I. Os conselhos de segurança pública também são integrantes estratégicos.'],
      ['As guardas municipais são integrantes operacionais do SUSP.', 'C', 'Elas constam do art. 9º, § 2º, VII, da lei.'],
      ['Os conselhos de segurança pública e defesa social têm competência deliberativa e podem anular decisões das polícias.', 'E', 'O art. 20, § 2º, dá a eles competência consultiva, sugestiva e de acompanhamento social.'],
      ['Entre os meios de integração do SUSP está a aceitação mútua de registro de ocorrência policial.', 'C', 'Está no art. 10, III, da lei, ao lado das operações integradas e do compartilhamento de informações.'],
    ],
  },
  {
    aula: 'uso-diferenciado-forca-portaria-4226',
    titulo: 'Uso Diferenciado da Força',
    disciplina: 'direitos-humanos',
    carreiras: TODAS_POLICIAS,
    fonte: ['Lei nº 13.060/2014 e Portaria Interministerial nº 4.226/2010', `${PLANALTO}_ato2011-2014/2014/lei/l13060.htm`],
    itens: [
      ['É legítimo o uso de arma de fogo contra veículo que desrespeite bloqueio policial, ainda que não haja risco de morte ou de lesão.', 'E', 'O art. 2º, parágrafo único, II, da Lei nº 13.060/2014 só admite o disparo se houver risco de morte ou lesão aos agentes ou a terceiros.'],
      ['Os chamados disparos de advertência não são considerados prática aceitável pela Portaria Interministerial nº 4.226/2010.', 'C', 'A portaria os rejeita porque seus efeitos são imprevisíveis e não atendem aos princípios do uso da força.'],
      ['Se do uso da força resultarem ferimentos, deve ser assegurada a imediata prestação de socorro e a comunicação à família ou à pessoa indicada pelo ferido.', 'C', 'É dever expresso do art. 6º da Lei nº 13.060/2014.'],
      ['Contra pessoa em fuga e desarmada, o uso de arma de fogo é permitido se ela tiver cometido crime grave.', 'E', 'Não importa o crime: não é legítimo atirar em quem foge desarmado ou não representa risco imediato (art. 2º, parágrafo único, I).'],
    ],
  },
  {
    aula: 'codigo-disciplinar-ceara-13407',
    titulo: 'Código Disciplinar dos Militares do Ceará',
    disciplina: 'direito-militar-estadual',
    carreiras: ['pmce-soldado'],
    fonte: ['Lei Estadual CE nº 13.407/2003', 'https://belt.al.ce.gov.br/'],
    itens: [
      ['O Conselho de Disciplina destina-se a apurar a permanência de praças, e o Conselho de Justificação, a de oficiais.', 'C', 'A divisão é por destinatário: praça vai ao Conselho de Disciplina; oficial, ao de Justificação.'],
      ['O Judiciário não pode examinar punição disciplinar militar, nem para verificar se ela é legal.', 'E', 'O controle judicial alcança a legalidade do ato: competência, forma, devido processo e proporcionalidade. O que o juiz não faz é substituir o mérito da decisão.'],
      ['A reconsideração de ato é dirigida à autoridade superior àquela que aplicou a punição.', 'E', 'A reconsideração vai à própria autoridade que praticou o ato. À superior dirige-se o recurso.'],
      ['O prazo de prescrição da transgressão punida com advertência é menor que o da punida com expulsão.', 'C', 'Pelo art. 74, § 1º, são 2 anos para advertência ou repreensão e 5 anos para expulsão.'],
    ],
  },
  {
    aula: 'historia-geo-piaui',
    titulo: 'História e Geografia do Piauí',
    disciplina: 'geohistoria-militar',
    carreiras: ['pmpi-soldado', 'cfo-pmpi', 'cfo-cbmpi'],
    banca: 'NUCEPE / UESPI',
    fonte: ['IBGE — Piauí', 'https://cidades.ibge.gov.br/brasil/pi/panorama'],
    itens: [
      ['O povoamento do Piauí partiu do litoral para o interior, impulsionado pelos engenhos de açúcar.', 'E', 'Foi o contrário: a ocupação veio do interior, com as fazendas de gado.'],
      ['Na Batalha do Jenipapo, em 13 de março de 1823, sertanejos enfrentaram, em Campo Maior, tropas fiéis a Portugal.', 'C', 'As tropas eram comandadas pelo major João José da Cunha Fidié. A data é lembrada na bandeira do estado.'],
    ],
    multiplas: [
      {
        comando: 'Em 1852, a capital do Piauí foi transferida para Teresina. Até então, a sede do governo ficava em:',
        certa: 'Oeiras.',
        erradas: [
          ['Parnaíba.', 'Parnaíba foi centro comercial, mas não capital da província.'],
          ['Campo Maior.', 'Campo Maior foi o local da Batalha do Jenipapo.'],
          ['São Raimundo Nonato.', 'A cidade dá acesso ao Parque Nacional da Serra da Capivara.'],
        ['Floriano.', 'Fica no sul do estado e não foi capital.'],
        ],
        comentario: 'Oeiras foi a primeira capital. A mudança foi conduzida pelo presidente da província José Antônio Saraiva.',
      },
      {
        comando: 'O parque nacional piauiense que reúne grande concentração de pinturas rupestres e é Patrimônio Mundial da Unesco é o da:',
        certa: 'Serra da Capivara.',
        erradas: [
          ['Serra das Confusões.', 'Também fica no Piauí, mas não é o sítio reconhecido em 1991.'],
          ['Chapada das Mesas.', 'Fica no Maranhão.'],
          ['Sete Cidades.', 'Fica no Piauí e tem formações rochosas, mas não é Patrimônio Mundial.'],
        ['Lençóis Maranhenses.', 'Fica no Maranhão.'],
        ],
        comentario: 'A Serra da Capivara, na região de São Raimundo Nonato, foi inscrita na lista da Unesco em 1991.',
      },
    ],
  },
  {
    aula: 'historia-geo-ceara',
    titulo: 'História e Geografia do Ceará',
    disciplina: 'geohistoria-militar',
    carreiras: ['pmce-soldado', 'cfo-pmce', 'cfo-cbmce'],
    banca: 'IDECAN',
    fonte: ['IBGE — Ceará', 'https://cidades.ibge.gov.br/brasil/ce/panorama'],
    itens: [
      ['O Ceará aboliu a escravidão em 1884, quatro anos antes da Lei Áurea.', 'C', 'A data é 25 de março de 1884. O estado ficou conhecido como Terra da Luz.'],
      ['Francisco José do Nascimento, o Dragão do Mar, liderou jangadeiros que se recusaram a transportar escravizados no porto de Fortaleza.', 'C', 'A greve dos jangadeiros, em 1881, foi um marco do movimento abolicionista cearense.'],
    ],
    multiplas: [
      {
        comando: 'A Sedição de Juazeiro, em 1914, foi um movimento armado que:',
        certa: 'derrubou o governo de Franco Rabelo, com apoio de seguidores do padre Cícero.',
        erradas: [
          ['defendia a volta da monarquia no Ceará.', 'O conflito foi entre oligarquias, e não contra a República.'],
          ['lutava pela abolição da escravidão no Cariri.', 'A escravidão já havia acabado em 1888.'],
          ['buscava separar o Cariri para criar um novo estado.', 'O objetivo era derrubar o governo estadual.'],
        ['exigia a construção da ferrovia de Baturité.', 'A ferrovia é anterior ao conflito.'],
        ],
        comentario: 'Liderado por Floro Bartolomeu, o movimento reagiu à política das salvações do presidente Hermes da Fonseca.',
      },
      {
        comando: 'O açude Castanhão, um dos maiores do país, foi construído no rio:',
        certa: 'Jaguaribe.',
        erradas: [
          ['Parnaíba.', 'O Parnaíba separa o Piauí do Maranhão.'],
          ['Acaraú.', 'O Acaraú corre no norte do estado, na região de Sobral.'],
          ['São Francisco.', 'O São Francisco não passa pelo Ceará.'],
        ['Parnaibinha.', 'Não é o rio desse açude.'],
        ],
        comentario: 'O Castanhão regula o rio Jaguaribe, o principal do estado, e ajuda a abastecer a região de Fortaleza.',
      },
    ],
  },
  {
    aula: 'cbm-teoria-fogo-classes-extintores',
    titulo: 'Teoria do Fogo e Extintores',
    disciplina: 'aph-incendio',
    carreiras: BOMBEIROS,
    fonte: ['ABNT NBR 12693 e doutrina de combate a incêndio', 'https://www.abnt.org.br/'],
    itens: [
      ['Fechar o registro do gás que alimenta a chama é exemplo de extinção por isolamento.', 'C', 'Isolar é retirar o combustível. Abafar é reduzir o oxigênio, e resfriar é retirar o calor.'],
      ['Água é o agente indicado para incêndio em óleo de fritura, porque resfria rapidamente a superfície.', 'E', 'A água afunda, vira vapor e lança óleo em chamas. O indicado é o agente da classe K.'],
      ['O backdraft ocorre quando o ar entra de repente em ambiente fechado, com pouco oxigênio e muito gás combustível aquecido.', 'C', 'Já o flashover é a inflamação quase simultânea dos materiais em ambiente ventilado e superaquecido.'],
    ],
    multiplas: [
      {
        comando: 'Em um princípio de incêndio em quadro elétrico energizado, o extintor adequado é o de:',
        certa: 'gás carbônico.',
        erradas: [
          ['água pressurizada.', 'A água conduz eletricidade e expõe o operador a choque.'],
          ['espuma mecânica.', 'A espuma contém água e também conduz eletricidade.'],
          ['agente classe K.', 'É solução aquosa para óleo e gordura de cozinha.'],
        ['água com aditivo espumante.', 'A água conduz corrente e expõe quem combate o fogo.'],
        ],
        comentario: 'É incêndio de classe C. O CO₂ não conduz eletricidade e não deixa resíduo no equipamento.',
      },
    ],
  },
  {
    aula: 'cbm-aph-xabcde-rcp-queimaduras',
    titulo: 'Atendimento Pré-Hospitalar',
    disciplina: 'aph-incendio',
    carreiras: BOMBEIROS,
    fonte: ['Diretrizes de RCP (AHA) e PHTLS', 'https://cpr.heart.org/'],
    itens: [
      ['No atendimento ao trauma, a hemorragia externa grave deve ser controlada antes da abertura da via aérea.', 'C', 'É o X do XABCDE: a hemorragia que ameaça a vida vem primeiro.'],
      ['Para aliviar a dor da queimadura, recomenda-se aplicar gelo diretamente sobre a pele.', 'E', 'O gelo pode agravar a lesão. O correto é água corrente em temperatura ambiente.'],
      ['Na RCP em adulto, faz-se a relação de trinta compressões para duas ventilações, com um ou dois socorristas.', 'C', 'A mudança para 15 por 2 ocorre em crianças e lactentes, com dois socorristas.'],
    ],
    multiplas: [
      {
        comando: 'Um adulto teve queimados toda a frente do tronco e todo o braço direito. Pela regra dos nove, a superfície atingida é de:',
        certa: '27%.',
        erradas: [
          ['18%.', 'Esse valor conta apenas a frente do tronco.'],
          ['36%.', 'Esse valor corresponde à frente e às costas do tronco.'],
          ['45%.', 'Esse valor conta o tronco inteiro e um braço.'],
        ['13,5%.', 'Conta só metade da frente do tronco e do braço.'],
        ],
        comentario: 'Frente do tronco: 18%. Cada braço: 9%. Total: 27%.',
      },
    ],
  },
  {
    aula: 'cbm-salvamento-defesa-civil-12608',
    titulo: 'Salvamento e Defesa Civil',
    disciplina: 'aph-incendio',
    carreiras: BOMBEIROS,
    fonte: ['Lei nº 12.608/2012 e Lei nº 13.425/2017', `${PLANALTO}_ato2011-2014/2012/lei/l12608.htm`],
    itens: [
      ['A incerteza quanto ao risco de desastre não impede a adoção de medidas preventivas e mitigadoras.', 'C', 'É o art. 2º, § 2º, da Lei nº 12.608/2012.'],
      ['Compete exclusivamente à União identificar e mapear as áreas de risco de desastre nos municípios.', 'E', 'O art. 8º da Lei nº 12.608/2012 atribui ao município identificar e mapear as áreas de risco e fiscalizá-las.'],
      ['A Política Nacional de Proteção e Defesa Civil abrange as ações de prevenção, mitigação, preparação, resposta e recuperação.', 'C', 'As cinco ações estão no art. 3º da lei. A banca costuma tirar a mitigação ou a preparação da lista.'],
      ['Na abordagem de vítima de afogamento, entrar na água deve ser a primeira opção do socorrista.', 'E', 'Primeiro tenta-se alcançar ou lançar um flutuador. Entrar na água é o último recurso, com material de apoio.'],
      ['A Lei nº 13.425/2017, sobre prevenção de incêndio em locais de reunião de público, foi motivada pela tragédia da Boate Kiss, em Santa Maria.', 'C', 'O incêndio ocorreu em 27 de janeiro de 2013.'],
    ],
  },
  {
    aula: 'enf-sus-8080-8142-cf',
    titulo: 'SUS na Constituição e nas Leis nº 8.080 e nº 8.142',
    disciplina: 'enfermagem-sus',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['CF/88, arts. 196 a 200, e Leis nº 8.080/1990 e nº 8.142/1990', `${PLANALTO}leis/l8080.htm`],
    itens: [
      ['As instituições privadas podem participar do SUS de forma complementar, com preferência para as entidades filantrópicas e as sem fins lucrativos.', 'C', 'É o art. 199, § 1º, da CF. A participação se dá por contrato de direito público ou convênio.'],
      ['É permitida a destinação de recursos públicos para subvencionar instituições privadas de saúde com fins lucrativos.', 'E', 'O art. 199, § 2º, da CF veda expressamente.'],
    ],
    multiplas: [
      {
        comando: 'Segundo a Lei nº 8.142/1990, a Conferência de Saúde reúne-se:',
        certa: 'a cada quatro anos, para avaliar a situação de saúde e propor diretrizes.',
        erradas: [
          ['todos os meses, em caráter permanente e deliberativo.', 'Permanente e deliberativo é o Conselho de Saúde.'],
          ['a cada dois anos, para aprovar as contas do gestor.', 'Não é essa a periodicidade nem a finalidade.'],
          ['a cada cinco anos, apenas com representantes do governo.', 'Ela reúne vários segmentos sociais.'],
        ['a cada três anos, para eleger o Secretário de Saúde.', 'A Conferência não elege o gestor.'],
        ],
        comentario: 'Art. 1º, § 1º, da Lei nº 8.142/1990. O Conselho é permanente; a Conferência é a cada quatro anos.',
      },
      {
        comando: 'Um conselho municipal de saúde tem 24 membros. Respeitada a paridade, quantos representam os usuários?',
        certa: '12.',
        erradas: [
          ['6.', 'Seis corresponderia a um quarto das vagas.'],
          ['8.', 'Oito corresponderia a um terço das vagas.'],
          ['18.', 'Dezoito corresponderia a três quartos das vagas.'],
        ['16.', 'Seriam dois terços, acima da metade exigida.'],
        ],
        comentario: 'A representação dos usuários é paritária em relação ao conjunto dos demais segmentos, ou seja, metade: 12.',
      },
    ],
  },
  {
    aula: 'enf-pnab-esf-vigilancia',
    titulo: 'Atenção Primária e Vigilância em Saúde',
    disciplina: 'enfermagem-sus',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['Política Nacional de Atenção Básica (Portaria nº 2.436/2017)', 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prt2436_22_09_2017.html'],
    itens: [
      ['A longitudinalidade é o acompanhamento do usuário pela mesma equipe ao longo do tempo, com vínculo.', 'C', 'É um dos quatro atributos essenciais da atenção primária, ao lado do primeiro contato, da integralidade e da coordenação do cuidado.'],
      ['A notificação compulsória só deve ser feita depois da confirmação laboratorial do caso.', 'E', 'A suspeita já obriga a notificar. Nos casos de notificação imediata, o prazo é de até 24 horas.'],
      ['O SINASC é alimentado pela Declaração de Nascido Vivo, e o SIM, pela Declaração de Óbito.', 'C', 'Os dois sistemas têm documentos-base próprios; a banca costuma inverter.'],
    ],
    multiplas: [
      {
        comando: 'Compõem a equipe mínima de Saúde da Família:',
        certa: 'médico, enfermeiro, auxiliar ou técnico de enfermagem e agente comunitário de saúde.',
        erradas: [
          ['médico, cirurgião-dentista, psicólogo e agente comunitário de saúde.', 'A saúde bucal e a psicologia podem se somar, mas não integram o mínimo.'],
          ['enfermeiro, nutricionista, fisioterapeuta e técnico de enfermagem.', 'Falta o médico e o agente comunitário.'],
          ['médico, enfermeiro, assistente social e farmacêutico.', 'Faltam o técnico ou auxiliar e o agente comunitário.'],
        ['enfermeiro, técnico de enfermagem, dentista e recepcionista.', 'Faltam o médico e o agente comunitário.'],
        ],
        comentario: 'É a composição mínima da PNAB. Agentes de combate às endemias e equipe de saúde bucal podem ser acrescentados.',
      },
    ],
  },
  {
    aula: 'enf-etica-cofen-7498',
    titulo: 'Exercício Profissional e Ética na Enfermagem',
    disciplina: 'enfermagem-sus',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['Lei nº 7.498/1986 e Resolução COFEN nº 564/2017', `${PLANALTO}leis/l7498.htm`],
    itens: [
      ['A consulta de enfermagem e a prescrição da assistência de enfermagem são privativas do enfermeiro.', 'C', 'Estão no art. 11, I, da Lei nº 7.498/1986.'],
      ['O técnico de enfermagem pode atuar sem supervisão em instituição de saúde, desde que tenha registro no COREN.', 'E', 'O art. 15 da lei exige orientação e supervisão de enfermeiro.'],
      ['O dever de sigilo do profissional de enfermagem termina com a morte do paciente.', 'E', 'O sigilo permanece mesmo após a morte da pessoa assistida.'],
    ],
    multiplas: [
      {
        comando: 'Um técnico aplicou medicação sem conferir a pulseira do paciente, por descuido, e trocou o destinatário. A conduta é exemplo de:',
        certa: 'negligência.',
        erradas: [
          ['imperícia.', 'Imperícia é falta de conhecimento ou de habilidade técnica.'],
          ['imprudência.', 'Imprudência é agir com precipitação, assumindo risco desnecessário.'],
          ['dolo.', 'Não houve intenção de causar dano.'],
        ['iatrogenia inevitável.', 'A conferência evitaria o erro.'],
        ],
        comentario: 'Deixar de fazer o que o cuidado exige, como conferir a identificação, é negligência.',
      },
    ],
  },
  {
    aula: 'enf-sinais-vitais-curativos',
    titulo: 'Sinais Vitais e Curativos',
    disciplina: 'enfermagem-clinica',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['Fundamentos de enfermagem — parâmetros da aula', 'https://bvsms.saude.gov.br/'],
    itens: [
      ['Manguito estreito em relação ao braço do paciente tende a dar pressão arterial falsamente alta.', 'C', 'Manguito estreito superestima; manguito largo demais subestima.'],
      ['Ortopneia é a dificuldade de respirar que melhora quando o paciente se deita.', 'E', 'É o contrário: a falta de ar surge ao deitar e melhora ao sentar.'],
      ['Eritema que não embranquece à pressão do dedo, com pele íntegra, corresponde à lesão por pressão no estágio 1.', 'C', 'A pele ainda está inteira. A partir do estágio 2 já há perda de espessura.'],
      ['Em curativo de ferida, a limpeza vai da área mais contaminada para a menos contaminada.', 'E', 'Vai da menos para a mais contaminada, para não levar microrganismos à área limpa.'],
    ],
    multiplas: [
      {
        comando: 'Adulto em repouso apresenta frequência cardíaca de 112 bpm e frequência respiratória de 26 irpm. Os termos corretos são, respectivamente:',
        certa: 'taquicardia e taquipneia.',
        erradas: [
          ['taquicardia e bradipneia.', 'Bradipneia é frequência respiratória abaixo do normal.'],
          ['bradicardia e taquipneia.', 'Bradicardia é frequência cardíaca abaixo de 60 bpm.'],
          ['normocardia e dispneia.', 'A frequência normal vai de 60 a 100 bpm, e dispneia é a dificuldade de respirar.'],
        ['bradicardia e bradipneia.', 'Os dois valores estão acima do normal, e não abaixo.'],
        ],
        comentario: 'Referência do adulto: 60 a 100 bpm e 12 a 20 irpm. Os dois valores estão acima.',
      },
      {
        comando: 'Para ferida muito exsudativa e com sangramento, a cobertura mais indicada entre as opções é:',
        certa: 'alginato de cálcio.',
        erradas: [
          ['hidrocoloide.', 'Serve para feridas com pouca exsudação e sem infecção.'],
          ['hidrogel.', 'Hidrata tecido seco; aumentaria a umidade.'],
          ['filme transparente.', 'Não absorve exsudato.'],
        ['gaze seca aderente.', 'Adere à ferida e aumenta o sangramento na troca.'],
        ],
        comentario: 'O alginato de cálcio absorve grande volume de exsudato e ajuda na hemostasia.',
      },
    ],
  },
  {
    aula: 'enf-biosseguranca-nr32-cme',
    titulo: 'Biossegurança e Central de Material',
    disciplina: 'enfermagem-clinica',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['NR-32 e RDC ANVISA nº 222/2018', 'https://www.gov.br/trabalho-e-emprego/pt-br'],
    itens: [
      ['A NR-32 proíbe o reencape e a desconexão manual de agulhas.', 'C', 'O descarte é imediato, em recipiente rígido próprio para perfurocortantes.'],
      ['Pinça cirúrgica é artigo semicrítico, para o qual basta a desinfecção de alto nível.', 'E', 'Ela penetra tecido estéril: é artigo crítico e exige esterilização.'],
      ['Se as mãos estiverem visivelmente sujas, a higienização deve ser feita com água e sabonete, e não só com álcool.', 'C', 'O álcool perde eficácia na presença de sujidade e não elimina esporos.'],
    ],
    multiplas: [
      {
        comando: 'Para entrar no quarto de paciente com tuberculose pulmonar em atividade, o profissional deve usar:',
        certa: 'máscara PFF2 (N95).',
        erradas: [
          ['máscara cirúrgica.', 'Durante o transporte, quem usa a cirúrgica é o paciente.'],
          ['apenas luvas e avental.', 'São os itens da precaução de contato.'],
          ['máscara de tecido.', 'Não filtra aerossóis.'],
        ['protetor facial isolado.', 'Não filtra o ar inspirado.'],
        ],
        comentario: 'Tuberculose, sarampo e varicela exigem precaução para aerossóis: PFF2 para o profissional e quarto com porta fechada.',
      },
    ],
  },
  {
    aula: 'enf-pni-calendario-rede-frio',
    titulo: 'Imunização e Rede de Frio',
    disciplina: 'enfermagem-clinica',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['Programa Nacional de Imunizações (Ministério da Saúde)', 'https://www.gov.br/saude/pt-br/vacinacao'],
    itens: [
      ['Se a criança atrasou a segunda dose da vacina, o esquema deve ser reiniciado desde a primeira.', 'E', 'Não se reinicia o esquema: basta completar as doses que faltam.'],
      ['Desde julho de 2025, o reforço contra a meningite aos doze meses é feito com a vacina meningocócica ACWY.', 'C', 'As doses de 3 e 5 meses continuam com a meningocócica C; só o reforço mudou.'],
      ['Vacina com adjuvante de alumínio que foi congelada pode ser aplicada depois de descongelar em temperatura ambiente.', 'E', 'O congelamento inutiliza essas vacinas, como a hepatite B e a DTP. A dose deve ser separada e o fato, notificado.'],
    ],
    multiplas: [
      {
        comando: 'Na sala de vacinação da unidade básica, as vacinas são conservadas entre:',
        certa: '+2 °C e +8 °C.',
        erradas: [
          ['0 °C e +4 °C.', 'A zero grau há risco de congelamento.'],
          ['−15 °C e −25 °C.', 'Temperatura negativa é de instâncias centrais, para algumas vacinas.'],
          ['+8 °C e +15 °C.', 'Acima de 8 °C a vacina perde potência.'],
        ['+15 °C e +25 °C.', 'É temperatura ambiente, que inutiliza as vacinas.'],
        ],
        comentario: 'A faixa da sala de vacinação é de +2 °C a +8 °C, com registro de temperatura no início e no fim da jornada.',
      },
      {
        comando: 'A vacina BCG é administrada por via:',
        certa: 'intradérmica.',
        erradas: [
          ['intramuscular.', 'É a via da hepatite B e da pentavalente, por exemplo.'],
          ['subcutânea.', 'É a via da tríplice viral e da febre amarela.'],
          ['oral.', 'É a via da vacina contra o rotavírus.'],
        ['endovenosa.', 'Nenhuma vacina do calendário usa essa via.'],
        ],
        comentario: 'A BCG é aplicada ao nascer, em dose única, por via intradérmica, na região do deltoide direito.',
      },
    ],
  },
  {
    aula: 'enf-calculo-medicacao-gotejamento',
    titulo: 'Cálculo de Medicação e Gotejamento',
    disciplina: 'enfermagem-clinica',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['Cálculo de medicação — fórmulas da aula', 'https://www.cofen.gov.br/'],
    itens: [
      ['Um mililitro equivale a vinte gotas ou a sessenta microgotas.', 'C', 'É a equivalência usada em todas as fórmulas de gotejamento.'],
    ],
    multiplas: [
      {
        comando: 'Foram prescritos 1.000 mL de soro fisiológico para correr em 8 horas. O gotejamento, em gotas por minuto, é de aproximadamente:',
        certa: '42.',
        erradas: [
          ['21.', 'Seria o resultado para 500 mL no mesmo tempo.'],
          ['63.', 'Esse valor não resulta da fórmula V ÷ (T × 3).'],
          ['125.', 'Esse é o resultado em microgotas por minuto.'],
        ['84.', 'É o dobro do valor correto.'],
        ],
        comentario: 'V ÷ (T × 3) = 1.000 ÷ 24 = 41,67, ou cerca de 42 gotas por minuto.',
      },
      {
        comando: 'Foram prescritos 100 mL de solução para correr em 40 minutos, em equipo de microgotas. O gotejamento deve ser de:',
        certa: '150 microgotas por minuto.',
        erradas: [
          ['50 microgotas por minuto.', 'Esse é o valor em gotas por minuto.'],
          ['75 microgotas por minuto.', 'Metade do valor correto.'],
          ['240 microgotas por minuto.', 'O tempo é de 40 minutos, e não de 25.'],
        ['100 microgotas por minuto.', 'Não considera o tempo de 40 minutos.'],
        ],
        comentario: '(100 × 60) ÷ 40 = 150 microgotas por minuto.',
      },
      {
        comando: 'A prescrição é de 750 mg de um antibiótico. O frasco tem 1 g em 10 mL depois de reconstituído. Devem ser aspirados:',
        certa: '7,5 mL.',
        erradas: [
          ['0,75 mL.', 'Houve erro de casa decimal.'],
          ['5 mL.', 'Cinco mililitros têm 500 mg.'],
          ['13,3 mL.', 'A regra de três foi invertida.'],
        ['75 mL.', 'Erra por um fator de dez.'],
        ],
        comentario: '1 g = 1.000 mg. Se 1.000 mg estão em 10 mL, 750 mg estão em 7,5 mL.',
      },
      {
        comando: 'Quantos gramas de glicose há em 500 mL de soro glicosado a 5%?',
        certa: '25 g.',
        erradas: [
          ['5 g.', 'Cinco gramas é o que existe em cada 100 mL.'],
          ['50 g.', 'Seria o conteúdo de 1 litro.'],
          ['2,5 g.', 'Houve erro de casa decimal.'],
        ['250 g.', 'Erra por um fator de dez.'],
        ],
        comentario: '5% significa 5 g em 100 mL. Em 500 mL, 5 × 5 = 25 g.',
      },
    ],
  },
  {
    aula: 'enf-urgencia-emergencia-choque',
    titulo: 'Urgência, RCP e Choque',
    disciplina: 'enfermagem-clinica',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['Diretrizes de RCP (AHA) e Protocolo de Manchester', 'https://cpr.heart.org/'],
    itens: [
      ['Durante a crise convulsiva, deve-se introduzir um objeto entre os dentes para evitar que a pessoa morda a língua.', 'E', 'Nada deve ser colocado na boca. Protege-se a cabeça, afastam-se objetos e lateraliza-se a pessoa quando a crise ceder.'],
      ['No choque neurogênico, é comum encontrar hipotensão com bradicardia e pele quente.', 'C', 'É a exceção: na maior parte dos choques há taquicardia e pele fria.'],
      ['Assistolia é ritmo chocável, por isso o desfibrilador deve ser acionado de imediato.', 'E', 'São chocáveis a fibrilação ventricular e a taquicardia ventricular sem pulso. Na assistolia, mantém-se a RCP.'],
    ],
    multiplas: [
      {
        comando: 'Paciente com reação alérgica grave, queda da pressão e edema de glote. O medicamento de primeira escolha é:',
        certa: 'adrenalina intramuscular.',
        erradas: [
          ['hidrocortisona endovenosa.', 'O corticoide é complementar e demora a agir.'],
          ['prometazina oral.', 'O anti-histamínico não reverte o choque.'],
          ['atropina endovenosa.', 'Atropina trata bradicardia, e não anafilaxia.'],
        ['dipirona intramuscular.', 'Não reverte choque nem edema.'],
        ],
        comentario: 'No choque anafilático, a adrenalina intramuscular, na face lateral da coxa, vem primeiro.',
      },
      {
        comando: 'No Protocolo de Manchester, o tempo máximo para atendimento do paciente classificado na cor amarela é de:',
        certa: '60 minutos.',
        erradas: [
          ['10 minutos.', 'É o tempo da cor laranja.'],
          ['120 minutos.', 'É o tempo da cor verde.'],
          ['240 minutos.', 'É o tempo da cor azul.'],
        ['zero minuto.', 'É a cor vermelha, de atendimento imediato.'],
        ],
        comentario: 'Vermelho, imediato; laranja, 10; amarelo, 60; verde, 120; azul, 240 minutos.',
      },
    ],
  },
  {
    aula: 'enf-saude-mulher-crianca-idoso',
    titulo: 'Saúde da Mulher, da Criança e do Idoso',
    disciplina: 'enfermagem-clinica',
    carreiras: ENFERMAGEM,
    banca: FSADU,
    fonte: ['Ministério da Saúde — rastreamento e linhas de cuidado', 'https://agenciagov.ebc.com.br/noticias/202509/ministerio-da-saude-garante-acesso-a-mamografia-a-partir-dos-40-anos'],
    itens: [
      ['Nos primeiros seis meses, o bebê em aleitamento materno exclusivo deve receber água nos dias quentes.', 'E', 'O leite materno já supre a necessidade de água. Só vitaminas e medicamentos prescritos são admitidos.'],
      ['Na suspeita de dengue, o ácido acetilsalicílico e os anti-inflamatórios são contraindicados.', 'C', 'Eles aumentam o risco de sangramento. Para febre e dor usam-se paracetamol ou dipirona.'],
      ['Desde setembro de 2025, o rastreamento por mamografia no SUS, a cada dois anos, vai dos 50 aos 74 anos.', 'C', 'O limite anterior era 69 anos. Mulheres de 40 a 49 anos passaram a ter acesso ao exame mesmo sem sintomas.'],
      ['Dor abdominal intensa e contínua e vômitos persistentes são sinais de alarme na dengue.', 'C', 'Costumam aparecer quando a febre cede e exigem avaliação imediata.'],
    ],
    multiplas: [
      {
        comando: 'O período recomendado para a coleta do teste do pezinho é:',
        certa: 'entre o 3º e o 5º dia de vida.',
        erradas: [
          ['nas primeiras 12 horas de vida.', 'Coleta precoce demais pode dar resultado falso.'],
          ['entre o 15º e o 20º dia de vida.', 'O atraso prejudica o início do tratamento.'],
          ['aos 2 meses, com as primeiras vacinas.', 'É tarde para doenças que exigem tratamento nos primeiros dias.'],
        ['aos 30 dias de vida.', 'Atrasa o diagnóstico de doenças tratáveis.'],
        ],
        comentario: 'A coleta entre o 3º e o 5º dia dá tempo de o metabolismo mostrar a alteração e de iniciar o tratamento.',
      },
    ],
  },
  {
    aula: 'atual-penal-2025-2026',
    titulo: 'Mudanças no Código Penal em 2025 e 2026',
    disciplina: 'dir-penal',
    carreiras: TODAS_POLICIAS,
    fonte: ['Código Penal atualizado (Câmara dos Deputados)', 'https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-2848-7-dezembro-1940-412868-normaatualizada-pe.html'],
    itens: [
      ['Pela lei hoje vigente, o furto simples é punido com reclusão de 1 a 4 anos e multa.', 'E', 'Em 2026 o máximo subiu: reclusão de 1 a 6 anos e multa. Para fatos anteriores, vale a pena antiga, que é mais favorável.'],
      ['Praticado hoje, o estelionato é crime de ação penal pública incondicionada, qualquer que seja a vítima.', 'C', 'O § 5º do art. 171, que exigia representação como regra, foi revogado em 2026.'],
      ['Matar o filho de uma mulher para causar sofrimento a ela configura vicaricídio, punido com reclusão de 20 a 40 anos.', 'C', 'É o art. 121-B do Código Penal, criado pela Lei nº 15.384/2026.'],
      ['A pena mínima do latrocínio é de 24 anos de reclusão para os fatos posteriores à mudança de 2026.', 'C', 'O mínimo passou de 20 para 24 anos; o máximo segue em 30.'],
      ['A lei que aumentou a pena do furto em 2026 aplica-se também aos furtos cometidos em 2025 e ainda não julgados.', 'E', 'Lei penal mais grave não retroage (art. 5º, XL, da CF). Vale a data do fato.'],
      ['Na violência doméstica, o prazo para a mulher oferecer representação passou a ser de doze meses.', 'C', 'A Lei nº 15.438/2026 ampliou o prazo de seis para doze meses, contados do conhecimento da autoria.'],
    ],
  },
  {
    aula: 'atual-processo-execucao-especiais-2025-2026',
    titulo: 'Mudanças em Processo, Execução e Leis Especiais',
    disciplina: 'dir-processual-penal',
    carreiras: TODAS_POLICIAS,
    fonte: ['CPP, LEP e Lei Maria da Penha atualizados (Câmara dos Deputados)', 'https://www2.camara.leg.br/legin/fed/lei/1980-1987/lei-7210-11-julho-1984-356938-normaatualizada-pl.html'],
    itens: [
      ['Condenado primário por crime hediondo praticado hoje progride de regime depois de cumprir 40% da pena.', 'E', 'Para fatos posteriores a 24 de março de 2026, a fração é de 70%. Os 40% valem para fatos anteriores.'],
      ['Para o condenado por crime sem violência nem grave ameaça, primário, a progressão por fato atual exige ao menos 1/6 da pena.', 'C', 'É a regra geral do art. 112 da LEP na redação de 2026, somada ao mérito do condenado.'],
      ['O juiz pode decretar a prisão preventiva de ofício na fase de inquérito, se o crime for hediondo.', 'E', 'A preventiva depende de requerimento do Ministério Público, do querelante ou do assistente, ou de representação da autoridade policial (art. 311 do CPP).'],
      ['A gravidade abstrata do crime é fundamento suficiente para a prisão preventiva.', 'E', 'O art. 312 do CPP exige fundamentação em dados concretos do caso.'],
      ['Na Lei Maria da Penha, violar a área de exclusão fixada na tornozeleira eletrônica aumenta a pena do crime de descumprimento de medida protetiva.', 'C', 'O aumento é de um terço até a metade (art. 24-A).'],
    ],
  },
  {
    aula: 'atual-constituicao-ec142-administrativo-2026',
    titulo: 'Emendas Constitucionais de 2025 e 2026',
    disciplina: 'constitucional',
    carreiras: TODAS_POLICIAS,
    fonte: ['CF/88 atualizada (Câmara dos Deputados)', 'https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html'],
    itens: [
      ['A polícia ferroviária federal continua no rol do art. 144 da Constituição Federal.', 'E', 'A EC 142/2026 revogou o inciso III. O policiamento ostensivo das ferrovias federais ficou com a PRF.'],
      ['Com a EC 142/2026, a guarda municipal transformou-se automaticamente em polícia municipal.', 'E', 'A criação de polícia municipal é possível, mas depende de requisitos e de acreditação (art. 144, §§ 8º e 8º-A).'],
      ['O preso provisório tem os direitos políticos suspensos enquanto durar o recolhimento.', 'C', 'É o art. 15, III-A, incluído pela EC 142/2026. Antes, só a condenação definitiva produzia esse efeito.'],
      ['A Constituição permite acumular um cargo de professor com outro cargo de qualquer natureza, se os horários forem compatíveis e o teto for respeitado.', 'C', 'A EC 138/2025 retirou a exigência de que o outro cargo fosse técnico ou científico.'],
      ['A polícia rodoviária federal passou a exercer funções de polícia judiciária da União nas rodovias federais.', 'E', 'A polícia judiciária da União é exclusiva da Polícia Federal (art. 144, § 1º, IV). A PRF faz policiamento ostensivo.'],
      ['O Sistema Único de Segurança Pública tem previsão expressa na Constituição Federal.', 'C', 'Está no art. 144-A, incluído pela EC 142/2026. Até então, a previsão era só da Lei nº 13.675/2018.'],
    ],
  },
  {
    aula: 'eleit-propaganda-crimes-atuacao-policial',
    titulo: 'Crimes Eleitorais e Atuação Policial',
    disciplina: 'dir-eleitoral',
    carreiras: ['pcma-investigador', 'pf-agente', 'pcto-investigador'],
    fonte: ['Código Eleitoral e Lei nº 9.504/1997', `${PLANALTO}leis/l4737compilado.htm`],
    itens: [
      ['Só comete corrupção eleitoral quem oferece vantagem em troca do voto; o eleitor que a solicita não responde por crime.', 'E', 'O art. 299 do Código Eleitoral pune quem dá, oferece ou promete e quem solicita ou recebe.'],
      ['No dia da eleição, é permitida a manifestação individual e silenciosa da preferência do eleitor, com broche ou adesivo.', 'C', 'É o art. 39-A da Lei nº 9.504/1997. A boca de urna é que é crime.'],
      ['Desde cinco dias antes da eleição, nenhum eleitor pode ser preso, nem mesmo em flagrante delito.', 'E', 'O art. 236 do Código Eleitoral ressalva o flagrante, a sentença condenatória por crime inafiançável e o desrespeito a salvo-conduto.'],
      ['Os crimes eleitorais são, em regra, de ação penal pública incondicionada.', 'C', 'É o art. 355 do Código Eleitoral. O Ministério Público Eleitoral age sem depender de representação.'],
    ],
  },
];

const civis = carreirasPorAula(CONCURSOS_DATA);

export const QUESTOES_POR_AULA: Questao[] = BATERIAS.flatMap((b) => questoesDaBateria(b, b.titulo, [...new Set([...b.carreiras, ...civis(b.aula)])]));
