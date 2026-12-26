import type { TopicoTeoriaItem } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'legislacao-especial';

export const AULAS_LEGISLACAO_ESPECIAL: TopicoTeoriaItem[] = [
  aula({
    id: 'leg-jecrim-9099',
    titulo: 'Juizados Especiais Criminais (Lei 9.099/1995)',
    subtitulo: 'Menor potencial ofensivo, termo circunstanciado, composição civil, transação penal e suspensão condicional do processo',
    disciplina,
    base: [
      'Art. 61: contravenções e crimes com pena máxima não superior a 2 anos, cumulada ou não com multa',
      'Art. 69: termo circunstanciado e a regra de não se impor flagrante nem exigir fiança a quem assume o compromisso de comparecer',
      'Art. 76: transação penal; art. 89: suspensão condicional do processo para pena mínima de até 1 ano',
      'Art. 63: competência do lugar em que foi praticada a infração',
    ],
    resumo:
      'Três institutos evitam o processo ou a pena, e cada um tem os seus requisitos. A composição civil repara o dano e, na ação privada ou condicionada, extingue o direito de queixa ou representação. A transação penal é pena restritiva ou multa antes da denúncia. O sursis processual suspende o processo depois da denúncia e olha para a pena mínima, não a máxima.',
    secoes: [
      [
        'Quem vai para o Juizado',
        'Todas as contravenções e os crimes com pena máxima de até 2 anos. Concurso de crimes e causas de aumento contam para saber se o limite foi passado. Se há conexão com crime mais grave, o processo vai para o juízo comum ou o júri, mas a composição e a transação continuam possíveis. Não se aplica aos crimes militares (art. 90-A), à violência doméstica e familiar contra a mulher (art. 41 da Lei Maria da Penha), aos crimes contra criança e adolescente (art. 226, § 1º, do ECA) nem, na redação atual do Estatuto da Pessoa Idosa, aos crimes dele e aos praticados com violência contra a pessoa idosa.',
        ['Critérios: oralidade, simplicidade, informalidade, economia processual e celeridade.', 'Não há citação por edital: sem achar o réu, os autos vão ao juízo comum.'],
      ],
      [
        'Termo circunstanciado e flagrante',
        'A autoridade lavra o termo circunstanciado e o encaminha ao Juizado com autor e vítima. A quem for imediatamente ao Juizado ou assumir o compromisso de comparecer não se impõe prisão em flagrante nem se exige fiança. Se recusar o compromisso, lavra-se o flagrante. O STF admite que a lei autorize outros órgãos de segurança, como a PM, a lavrar o termo, porque ele não é ato de investigação.',
        ['O termo substitui o inquérito.', 'No uso de droga (art. 28), nunca há prisão em flagrante, nem com a recusa.'],
      ],
      [
        'Composição dos danos civis',
        'Acordo entre autor e vítima sobre a reparação, homologado por sentença irrecorrível, que vale como título executivo no juízo cível. Na ação privada ou pública condicionada, a homologação acarreta renúncia ao direito de queixa ou representação. Na ação pública incondicionada, a composição não impede o processo. Sem acordo, a vítima pode representar oralmente na hora; se não o fizer, ainda tem o prazo legal de 6 meses.',
        ['Não pago o acordo, executa-se no cível; a ação penal não renasce.'],
      ],
      [
        'Transação penal',
        'O Ministério Público propõe pena restritiva de direitos ou multa, antes da denúncia. Não cabe se o autor já foi condenado, em definitivo, a pena privativa de liberdade por crime, se usou o benefício nos últimos 5 anos ou se as circunstâncias não recomendam. Precisa de aceitação do autor e do defensor. Não gera reincidência nem efeitos civis; só fica registrada para impedir novo benefício em 5 anos. Descumprida, volta-se à situação anterior e o Ministério Público pode denunciar (Súmula Vinculante 35).',
        ['Aceitar não é confessar.', 'Contra a sentença que aplica a transação cabe apelação.'],
      ],
      [
        'Suspensão condicional do processo e recursos',
        'Vale para qualquer crime com pena mínima igual ou inferior a 1 ano, da competência do Juizado ou não. O Ministério Público propõe ao oferecer a denúncia; o processo fica suspenso de 2 a 4 anos, com reparação do dano, proibição de frequentar lugares, de sair da comarca sem autorização e comparecimento mensal. A prescrição não corre. Revogação obrigatória: novo processo por crime ou falta de reparação sem motivo. Facultativa: processo por contravenção ou descumprimento de outra condição. No Juizado, a apelação tem prazo de 10 dias, com razões, e os embargos de declaração, 5 dias, interrompendo o prazo.',
        ['Transação olha a pena MÁXIMA (2 anos); suspensão olha a MÍNIMA (1 ano).', 'Concurso material, formal ou continuado conta para o limite de 1 ano (Súmula 243 do STJ).'],
      ],
    ],
    tabela: {
      titulo: 'Transação, suspensão do processo e acordo de não persecução',
      colunas: ['Critério', 'Transação penal', 'Suspensão do processo', 'ANPP (art. 28-A do CPP)'],
      linhas: [
        ['Pena de referência', 'Máxima até 2 anos', 'Mínima até 1 ano', 'Mínima inferior a 4 anos'],
        ['Momento', 'Antes da denúncia', 'Junto com a denúncia', 'Antes da denúncia, em regra'],
        ['Confissão', 'Não exige', 'Não exige', 'Exige, formal e circunstanciada'],
        ['Violência ou grave ameaça', 'Pode caber', 'Pode caber', 'Não cabe'],
      ],
    },
    mnemonicos: [
      ['TRANSA MÁX 2, SUSPENDE MÍN 1', 'Transação: pena máxima até 2 anos. Suspensão: pena mínima até 1 ano', 'Um erro a evitar.'],
      ['COSEI', 'Celeridade, Oralidade, Simplicidade, Economia processual e Informalidade', 'Critérios do art. 62.'],
    ],
    dicas: [
      'Em violência doméstica contra a mulher, esqueça a Lei 9.099 inteira, até para contravenção.',
      'Lesão leve e lesão culposa dependem de representação por causa do art. 88 da Lei 9.099.',
    ],
    pegadinhas: [
      ['A suspensão condicional do processo vale fora do Juizado.', 'Limitá-la aos crimes de menor potencial ofensivo.'],
      ['A transação penal não gera reincidência.', 'Dizer que serve como mau antecedente.'],
      ['Descumprida a transação, o MP pode oferecer denúncia.', 'Converter a pena restritiva em prisão.'],
      ['A competência é do lugar em que a infração foi praticada.', 'Aplicar a regra do domicílio da vítima.'],
    ],
    armadilha: 'A banca pode descrever furto simples (1 a 6 anos desde a Lei 15.397/2026; antes, 1 a 4) e perguntar sobre transação. Não cabe, porque a máxima passa de 2 anos, mas cabe a suspensão condicional do processo, porque a mínima é de 1 ano.',
    exemplo: {
      titulo: 'Desacato em abordagem',
      cenario: 'Uma pessoa desacata agente em fiscalização (detenção de 6 meses a 2 anos). Levada à delegacia, aceita comparecer ao Juizado. Ela usou a transação penal há 3 anos.',
      passos: [
        'Pena máxima de 2 anos: menor potencial ofensivo.',
        'Com o compromisso, lavra-se termo circunstanciado, sem flagrante nem fiança.',
        'Não cabe nova transação: o benefício foi usado há menos de 5 anos.',
        'Pena mínima de 6 meses: pode caber a suspensão condicional do processo.',
      ],
      conclusao: 'Termo circunstanciado, sem transação, com possível proposta de suspensão do processo.',
    },
    jurisprudencia: [
      'Súmula Vinculante 35: a homologação da transação não faz coisa julgada material; descumprida, retoma-se a situação anterior.',
      'Súmula 536 do STJ: suspensão condicional do processo e transação penal não se aplicam a delitos sujeitos à Lei Maria da Penha.',
      'Súmula 243 do STJ: a suspensão não cabe quando a soma ou a incidência da majorante passa de 1 ano de pena mínima.',
    ],
    quiz: [
      ['Cabe suspensão condicional do processo quando:', ['A pena máxima é de até 2 anos', 'A pena mínima é de até 1 ano', 'A pena máxima é de até 4 anos', 'O crime é culposo, sempre'], 1, 'Art. 89 da Lei 9.099.'],
      ['Autor de infração de menor potencial ofensivo que assume o compromisso de ir ao Juizado:', ['É preso em flagrante', 'Paga fiança', 'Não é preso em flagrante nem paga fiança', 'Responde a inquérito'], 2, 'Art. 69, parágrafo único.'],
    ],
  }),
  aula({
    id: 'leg-eca-ato-infracional-crimes',
    titulo: 'ECA para Provas Policiais: Ato Infracional, Medidas e Crimes',
    subtitulo: 'Apreensão em flagrante, medidas socioeducativas, internação, crimes do ECA e penas da Lei 15.487/2026',
    disciplina,
    base: [
      'Art. 2º da Lei 8.069/1990: criança até 12 anos incompletos; adolescente entre 12 e 18 anos',
      'Arts. 103 a 105: ato infracional; criança recebe só medida de proteção do art. 101',
      'Arts. 106 a 109 e 171 a 175: direitos do adolescente apreendido e atuação policial',
      'Arts. 240 a 241-E: conteúdo de violência sexual contra criança ou adolescente, na redação da Lei 15.487/2026',
    ],
    resumo:
      'Criança e adolescente não cometem crime: praticam ato infracional. A idade conta na data do fato. Só o adolescente recebe medida socioeducativa. Na polícia, o adolescente é apreendido, não preso, e só em flagrante ou por ordem judicial. A internação é a última opção e nunca passa de três anos. A Lei 15.487/2026 trocou "pornografia" por "conteúdo de violência sexual", subiu as penas e tornou hediondos os principais crimes dos arts. 240 a 241-D e 244-A.',
    secoes: [
      [
        'Apreensão e providências da polícia',
        'O adolescente apreendido por ordem judicial vai ao juiz; em flagrante, à autoridade policial. A apreensão é comunicada de imediato ao juiz e à família ou à pessoa indicada. Se o ato teve violência ou grave ameaça, lavra-se auto de apreensão; nos demais, o auto pode ser substituído por boletim de ocorrência circunstanciado. Com a presença dos pais ou responsável, ele é liberado sob compromisso de se apresentar ao Ministério Público, salvo se a gravidade do ato e a repercussão social exigirem a internação para sua segurança ou para manter a ordem pública. Não liberado, vai ao Ministério Público; se não for possível de imediato, à entidade de atendimento, que o apresenta em 24 horas.',
        ['Não pode ser conduzido em compartimento fechado de viatura, em condição que atente contra a dignidade.', 'Com adulto no mesmo ato, prevalece a repartição especializada do adolescente.'],
      ],
      [
        'Medidas socioeducativas',
        'São: advertência, obrigação de reparar o dano, prestação de serviços à comunidade (até 6 meses, no máximo 8 horas por semana), liberdade assistida (mínimo de 6 meses), semiliberdade e internação. O juiz pode aplicar também medidas de proteção. A advertência exige prova da materialidade e indícios de autoria; as demais, prova de autoria e materialidade. A confissão, sozinha, não dispensa outras provas (Súmula 342 do STJ).',
        ['Criança: só medidas do art. 101, aplicadas pelo Conselho Tutelar ou pelo juiz, conforme o caso.', 'Trabalho forçado é proibido.'],
      ],
      [
        'Internação',
        'Princípios: brevidade, excepcionalidade e respeito à condição de pessoa em desenvolvimento. Cabe em ato com grave ameaça ou violência, reiteração em infrações graves ou descumprimento reiterado e injustificável de medida anterior, neste caso por até 3 meses. Não tem prazo fixado na sentença; é reavaliada no máximo a cada 6 meses; dura até 3 anos; a liberação é compulsória aos 21. Antes da sentença, no máximo 45 dias. Atividades externas são possíveis, salvo proibição judicial expressa.',
        ['Tráfico, sozinho, não obriga à internação (Súmula 492 do STJ).', 'Maioridade civil não extingue a medida: vale até os 21 (Súmula 605 do STJ).'],
      ],
      [
        'Remissão e prescrição',
        'Antes do processo, o Ministério Público pode conceder remissão como forma de exclusão; depois, o juiz, como suspensão ou extinção. Não significa reconhecimento de culpa nem vale como antecedente, e pode vir com medida, exceto semiliberdade e internação. A prescrição penal se aplica às medidas socioeducativas (Súmula 338 do STJ).',
        ['Remissão é perdão que evita ou encerra o processo; remição é desconto de pena na LEP.'],
      ],
      [
        'Crimes do ECA mais importantes',
        'Produzir conteúdo de violência sexual (art. 240): 4 a 10 anos. Vender (241): 4 a 10. Compartilhar ou publicar (241-A): 4 a 10. Adquirir, possuir, armazenar, solicitar ou visualizar com fim lascivo (241-B): 3 a 6. Simular com montagem ou inteligência artificial (241-C): 3 a 5. Aliciar menor de 14 anos (241-D): 3 a 5, com aumento por perfil falso, deepfake ou uso de jogos on-line. Fornecer bebida alcoólica a menor (243): 2 a 4 anos. Corromper menor de 18 anos, com ele praticando infração penal (244-B): 1 a 4 anos, crime formal (Súmula 500 do STJ). Privar de liberdade fora do flagrante ou da ordem judicial (230): 6 meses a 2 anos. Todos são de ação pública incondicionada, e a Lei 9.099 não se aplica a crime contra criança ou adolescente.',
        ['São hediondos os arts. 240, 241, 241-A, 241-B, 241-D e 244-A, nas formas que a Lei 8.072 indica.', 'A infiltração de agentes na internet depende de ordem judicial e é medida subsidiária.', 'Vítima fictícia gerada por inteligência artificial também entra no conceito do art. 241-E.'],
      ],
    ],
    tabela: {
      titulo: 'Prazos do ECA',
      colunas: ['Situação', 'Prazo'],
      linhas: [
        ['Internação provisória, antes da sentença', 'Até 45 dias'],
        ['Apresentação ao MP pela entidade de atendimento', '24 horas'],
        ['Reavaliação da internação', 'No máximo a cada 6 meses'],
        ['Internação por sentença', 'Até 3 anos; liberação aos 21'],
        ['Internação por descumprimento de medida', 'Até 3 meses'],
        ['Prestação de serviços', 'Até 6 meses, 8 horas semanais'],
        ['Liberdade assistida', 'Mínimo de 6 meses'],
      ],
    },
    mnemonicos: [
      ['4-10, 3-6, 3-5', 'Produzir, vender e divulgar: 4 a 10. Possuir: 3 a 6. Simular e aliciar: 3 a 5', 'Penas dos arts. 240 a 241-D na redação da Lei 15.487/2026.'],
      ['BEP', 'Brevidade, Excepcionalidade e Pessoa em desenvolvimento', 'Princípios da internação.'],
    ],
    dicas: [
      'Vocabulário certo: ato infracional, apreensão, medida, internação. "Crime", "prisão" e "pena" para adolescente são erro.',
      'Edital anterior a agosto de 2026 cobra as penas antigas dos arts. 240 a 241-D, que eram menores.',
    ],
    pegadinhas: [
      ['Criança não recebe medida socioeducativa.', 'Aplicar advertência a uma criança de 11 anos.'],
      ['A corrupção de menores do art. 244-B é crime formal.', 'Exigir prova de que o adolescente foi efetivamente corrompido.'],
      ['A internação não tem prazo fixo na sentença.', 'Afirmar que o juiz fixa "dois anos de internação".'],
      ['No ato infracional, conta a idade na data do fato.', 'Aplicar o Código Penal porque a pessoa fez 18 anos durante a apuração.'],
    ],
    armadilha: 'A banca pode afirmar que o tráfico leva "obrigatoriamente" à internação por ser equiparado a hediondo. O rol do art. 122 é taxativo, e tráfico não tem violência; só cabe por reiteração ou descumprimento.',
    exemplo: {
      titulo: 'Roubo por adulto e adolescente',
      cenario: 'Um adulto e um adolescente de 17 anos são detidos logo após um roubo com ameaça. A cidade tem delegacia especializada do adolescente.',
      passos: [
        'O adolescente é apreendido em flagrante e levado à especializada, que recebe os dois; depois encaminha o adulto.',
        'Houve grave ameaça: lavra-se auto de apreensão, e não só boletim.',
        'Comunicação imediata ao juiz e à família.',
        'O adulto responde por roubo e também por corrupção de menores (art. 244-B).',
      ],
      conclusao: 'Flagrante para o adulto e auto de apreensão para o adolescente, com possível internação provisória de até 45 dias.',
    },
    jurisprudencia: [
      'Súmula 500 do STJ: a corrupção de menores independe da prova da efetiva corrupção, por ser delito formal.',
      'Súmula 492 do STJ: o ato análogo ao tráfico, por si só, não conduz obrigatoriamente à internação.',
      'Súmula 605 do STJ: a maioridade penal não interfere na apuração nem na medida em curso enquanto não atingidos 21 anos.',
    ],
    quiz: [
      ['O prazo máximo de internação do adolescente antes da sentença é de:', ['30 dias', '45 dias', '90 dias', '6 meses'], 1, 'Art. 108 do ECA.'],
      ['Pessoa de 11 anos pratica fato descrito como furto. Aplica-se:', ['Advertência', 'Liberdade assistida', 'Medida de proteção do art. 101', 'Internação'], 2, 'À criança cabem apenas medidas de proteção (art. 105).'],
    ],
  }),
  aula({
    id: 'leg-idoso-pcd-crimes',
    titulo: 'Estatuto da Pessoa Idosa e Estatuto da Pessoa com Deficiência: Parte Penal',
    subtitulo: 'Crimes, ação penal, fim da Lei 9.099, capacidade civil, curatela e decisão apoiada',
    disciplina,
    base: [
      'Lei 10.741/2003, art. 1º: pessoa idosa é a que tem 60 anos ou mais',
      'Lei 10.741/2003, arts. 94 e 95: não se aplica a Lei 9.099 e a ação é pública incondicionada, sem as imunidades dos arts. 181 e 182 do CP',
      'Lei 13.146/2015, arts. 84 e 85: capacidade legal em igualdade e curatela restrita a atos patrimoniais e negociais',
      'Lei 13.146/2015, arts. 88 a 91: crimes contra a pessoa com deficiência',
    ],
    resumo:
      'Os dois estatutos têm crimes próprios, todos de ação pública incondicionada no caso da pessoa idosa. Uma mudança importante: hoje a Lei 9.099 não se aplica aos crimes do Estatuto da Pessoa Idosa nem aos praticados com violência contra ela, qualquer que seja a pena. Na pessoa com deficiência, o ponto cobrado é a capacidade civil plena, com curatela como medida extraordinária.',
    secoes: [
      [
        'Quem é protegido e prioridade',
        'Pessoa idosa: 60 anos ou mais. Entre as idosas, têm prioridade especial as maiores de 80 anos. Gratuidade no transporte coletivo urbano e semiurbano: 65 anos, pela Constituição e pelo Estatuto. Pessoa com deficiência: impedimento de longo prazo, físico, mental, intelectual ou sensorial, que em interação com barreiras pode obstruir a participação plena na sociedade. A avaliação, quando necessária, é biopsicossocial.',
        ['Violência contra pessoa idosa é de notificação compulsória pelos serviços de saúde.', 'O conceito de deficiência é social, não só médico.'],
      ],
      [
        'Crimes contra a pessoa idosa',
        'Discriminar, impedindo acesso a operações bancárias, transporte ou exercício da cidadania (art. 96): 6 meses a 1 ano. Deixar de prestar assistência (97): 6 meses a 1 ano. Abandonar em hospital ou entidade ou não prover necessidades básicas quando obrigado (98): 6 meses a 3 anos. Expor a perigo por condições degradantes ou privação de cuidados (99): 2 a 5 anos na redação atual; 3 a 7 com lesão grave; 8 a 14 com morte. Apropriar-se de bens ou proventos (102): 1 a 4 anos. Reter cartão para garantir dívida (104): 6 meses a 2 anos. Coagir a doar, contratar, testar ou outorgar procuração (107): 2 a 5 anos.',
        ['Reter o cartão "com autorização" para garantir pagamento também é crime.', 'Negar crédito por superendividamento não configura discriminação (art. 96, § 3º).'],
      ],
      [
        'Ação penal, Lei 9.099 e imunidades',
        'Os crimes do Estatuto são de ação pública incondicionada. O art. 94, na redação atual, afasta a Lei 9.099 desses crimes e de todos os praticados com violência contra a pessoa idosa, independentemente da pena. Portanto, não cabem transação, composição nem suspensão condicional do processo. Também não valem as escusas dos arts. 181 e 182 do CP: o filho que se apropria da aposentadoria do pai idoso responde.',
        ['Questões antigas citam a ADI 3.096, que tratava da redação anterior do art. 94.'],
      ],
      [
        'Crimes contra a pessoa com deficiência',
        'Praticar, induzir ou incitar discriminação (art. 88): 1 a 3 anos; se por meio de comunicação social ou publicação, 2 a 5. Apropriar-se de bens ou rendimentos (89): 1 a 4 anos, com aumento de um terço para tutor, curador ou quem agiu em razão de ofício. Abandonar em hospital ou entidade ou não prover as necessidades básicas (90): 2 a 5 anos; 3 a 7 com lesão grave; 8 a 14 com morte. Reter ou usar cartão ou documento para obter vantagem (91): 6 meses a 2 anos.',
        ['Recusar matrícula ou emprego por causa da deficiência é crime da Lei 7.853/1989, art. 8º.'],
      ],
      [
        'Capacidade civil, curatela e decisão apoiada',
        'A deficiência não afeta a plena capacidade civil: a pessoa pode casar, ter filhos, conservar a fertilidade, exercer guarda, tutela e adoção. A curatela é extraordinária, proporcional e pelo menor tempo possível, e só alcança atos patrimoniais e negociais. Não atinge o corpo, a sexualidade, o matrimônio, a privacidade, a educação, a saúde, o trabalho e o voto. Na tomada de decisão apoiada, a pessoa escolhe pelo menos duas pessoas idôneas para apoiá-la.',
        ['Absolutamente incapaz, no Código Civil, é só o menor de 16 anos.'],
      ],
    ],
    tabela: {
      titulo: 'Condutas parecidas nos dois estatutos',
      colunas: ['Conduta', 'Pessoa idosa', 'Pessoa com deficiência'],
      linhas: [
        ['Discriminar', '6 meses a 1 ano (art. 96)', '1 a 3 anos (art. 88)'],
        ['Abandonar em hospital ou entidade', '6 meses a 3 anos (art. 98)', '2 a 5 anos (art. 90)'],
        ['Apropriar-se de proventos', '1 a 4 anos (art. 102)', '1 a 4 anos (art. 89)'],
        ['Reter cartão', '6 meses a 2 anos (art. 104)', '6 meses a 2 anos (art. 91)'],
      ],
    },
    mnemonicos: [
      ['60-65-80', 'Idoso aos 60, transporte gratuito aos 65, prioridade especial acima de 80', 'As três idades do Estatuto.'],
      ['Curatela é BOLSO, não CORPO', 'Só atos patrimoniais e negociais', 'Limites da curatela.'],
    ],
    dicas: [
      'Vítima com 60 anos completos já é pessoa idosa: "igual ou superior".',
      'Se a vítima idosa sofreu violência, afaste os benefícios da Lei 9.099.',
    ],
    pegadinhas: [
      ['As escusas absolutórias não valem nos crimes do Estatuto da Pessoa Idosa.', 'Isentar de pena o filho que desvia a pensão da mãe idosa.'],
      ['A curatela não impede o voto nem o casamento.', 'Afirmar que a curatela retira os direitos políticos.'],
      ['Reter cartão do idoso para garantir dívida é crime.', 'Tratar como mera prática comercial abusiva.'],
    ],
    armadilha: 'A pena do art. 99 mudou de detenção de 2 meses a 1 ano para reclusão de 2 a 5 anos. Prova de edital recente usa a nova; prova antiga, a anterior.',
    exemplo: {
      titulo: 'Cartão retido no mercadinho',
      cenario: 'O dono de um mercadinho fica com o cartão do benefício de uma cliente de 72 anos "até ela quitar a conta". O filho dela, com outro cartão, saca a pensão e gasta consigo.',
      passos: [
        'Comerciante: retenção de cartão para assegurar dívida, art. 104.',
        'Filho: apropriação de pensão com aplicação diversa, art. 102.',
        'Filho não tem isenção: o art. 95 afasta o art. 181 do CP.',
        'Sem Lei 9.099: não cabe transação para nenhum dos dois.',
      ],
      conclusao: 'Dois crimes do Estatuto, de ação pública incondicionada, sem benefícios da Lei 9.099.',
    },
    quiz: [
      ['A ação penal nos crimes do Estatuto da Pessoa Idosa é:', ['Privada', 'Pública condicionada à representação', 'Pública incondicionada', 'Privada subsidiária'], 2, 'Art. 95 da Lei 10.741/2003.'],
      ['A curatela da pessoa com deficiência alcança:', ['Todos os atos da vida civil', 'O direito ao voto', 'Atos patrimoniais e negociais', 'O casamento'], 2, 'Art. 85 da Lei 13.146/2015.'],
    ],
  }),
  aula({
    id: 'leg-desarmamento-10826-completo',
    titulo: 'Estatuto do Desarmamento (Lei 10.826/2003) Completo',
    subtitulo: 'Registro x porte, posse x porte ilegal, uso restrito, numeração raspada, disparo, comércio e tráfico internacional',
    disciplina,
    base: [
      'Art. 5º: o certificado de registro autoriza manter a arma em casa ou no trabalho, se for o titular ou responsável legal',
      'Art. 10: o porte é de competência da Polícia Federal, após autorização do Sinarm',
      'Arts. 12 a 18: posse, omissão de cautela, porte, disparo, uso restrito, comércio e tráfico internacional',
      'Art. 21-A: aumento de dois terços quando ligado ao tráfico de drogas',
    ],
    resumo:
      'Registro é para ter; porte é para andar com a arma. Posse irregular ocorre em casa ou no trabalho de que a pessoa é dona ou responsável; fora disso, é porte. São crimes de perigo abstrato: não precisa haver vítima nem risco concreto. Atenção à arma desmuniciada, à munição isolada, à numeração raspada e ao que é hediondo.',
    secoes: [
      [
        'Registro, porte e órgãos',
        'O Sinarm, na Polícia Federal, cadastra as armas em geral; o Sigma, no Exército, as das Forças Armadas e dos militares. Desde 1º/7/2025, o registro de colecionadores, atiradores e caçadores (CAC) passou do Exército para a Polícia Federal, no Sinarm-CAC. Para comprar arma de uso permitido: 25 anos ou mais, salvo exceções legais, efetiva necessidade, idoneidade, ocupação lícita, residência certa, capacidade técnica e aptidão psicológica. O porte funcional é dado aos órgãos de segurança do art. 144 e a outros listados no art. 6º. O STF (ADI 5.948 e ADC 38) afastou o critério populacional para guardas municipais: todas podem ter porte, atendidos os requisitos.',
        ['O registro não autoriza andar com a arma.', 'Porte perde a eficácia se a pessoa é flagrada embriagada ou drogada com a arma.'],
      ],
      [
        'Posse e porte de uso permitido',
        'Posse irregular (art. 12): manter arma, acessório ou munição de uso permitido em casa ou no local de trabalho de que seja titular ou responsável, detenção de 1 a 3 anos e multa. Porte ilegal (art. 14): portar, deter, transportar, ceder, emprestar, guardar e outras condutas, reclusão de 2 a 4 anos e multa. Caminhão e táxi não são local de trabalho para esse fim: é porte. Registro vencido de arma de uso permitido é só infração administrativa na posse, segundo o STJ, mas no porte há crime.',
        ['Empregado que guarda arma na loja do patrão responde por porte.', 'O STF declarou inconstitucional a inafiançabilidade dos arts. 14 e 15 (ADI 3.112).'],
      ],
      [
        'Uso restrito, proibido e numeração raspada',
        'Posse ou porte de arma de uso restrito (art. 16): 3 a 6 anos e multa. Se for de uso proibido, 4 a 12 anos. Equiparam-se ao caput: suprimir ou alterar a marca ou numeração, portar arma com numeração raspada, modificar a arma, usar artefato explosivo ou incendiário sem autorização, entregar arma a criança ou adolescente e recarregar munição sem autorização. Arma de uso permitido com numeração raspada entra no art. 16, § 1º, IV.',
        ['É hediondo só o porte ou a posse de arma de uso PROIBIDO, além do comércio ilegal e do tráfico internacional.', 'Uso restrito e numeração raspada de arma permitida não são hediondos.'],
      ],
      [
        'Omissão de cautela, disparo, comércio e tráfico',
        'Omissão de cautela (art. 13): deixar que menor de 18 anos ou pessoa com deficiência mental se apodere de arma, detenção de 1 a 2 anos; é culposo. O dono de empresa de segurança que não comunica perda ou roubo em 24 horas incide na mesma pena. Disparo em lugar habitado (art. 15): 2 a 4 anos, desde que não vise a outro crime. Comércio ilegal (art. 17): 6 a 12 anos. Tráfico internacional (art. 18): 8 a 16 anos. Nos dois últimos, vender a agente policial disfarçado também é crime, se houver prova razoável de conduta anterior.',
        ['Disparo é absorvido se for meio para homicídio.', 'Comércio e tráfico com arma restrita ou proibida: aumento de metade (art. 19).'],
      ],
      [
        'Perigo abstrato, munição e concurso com tráfico',
        'Arma desmuniciada, desmontada ou munição sem arma configuram crime, porque o perigo é presumido. Laudo não é indispensável, mas arma comprovadamente ineficaz para disparo torna o fato atípico. Os tribunais admitem a insignificância para pouca munição sem arma, conforme o caso. Várias armas no mesmo contexto: crime único, se do mesmo tipo penal. A Lei 15.358/2026 criou o art. 21-A: aumento de dois terços nos arts. 12, 14 e 16 se ligado ao tráfico de drogas ou para assegurar a venda.',
        ['Simulacro não é arma: não há crime do Estatuto, mas serve para ameaçar no roubo.', 'Se a arma serve só para o tráfico, a banca pode perguntar se há aumento do art. 40, IV, da Lei de Drogas ou crime autônomo (Tema 1.259 do STJ).'],
      ],
    ],
    tabela: {
      titulo: 'Crimes do Estatuto do Desarmamento',
      colunas: ['Crime', 'Pena', 'Hediondo?'],
      linhas: [
        ['Posse irregular de uso permitido (12)', '1 a 3 anos, detenção', 'Não'],
        ['Omissão de cautela (13)', '1 a 2 anos, detenção', 'Não'],
        ['Porte de uso permitido (14)', '2 a 4 anos', 'Não'],
        ['Disparo (15)', '2 a 4 anos', 'Não'],
        ['Uso restrito (16, caput e § 1º)', '3 a 6 anos', 'Não'],
        ['Uso proibido (16, § 2º)', '4 a 12 anos', 'Sim'],
        ['Comércio ilegal (17)', '6 a 12 anos', 'Sim'],
        ['Tráfico internacional (18)', '8 a 16 anos', 'Sim'],
      ],
    },
    mnemonicos: [
      ['POSSE é em CASA, PORTE é na RUA', 'Casa ou trabalho de que é dono; o resto é porte', 'Arts. 12 e 14.'],
      ['PRO-CO-TRA', 'PROibida, COmércio e TRÁfico internacional', 'Os três hediondos do Estatuto.'],
    ],
    dicas: [
      'Raspou a numeração, foi para o art. 16, mesmo que a arma seja de uso permitido.',
      'Veja de quem é a loja: dono guarda (posse); funcionário guarda (porte).',
    ],
    pegadinhas: [
      ['Arma desmuniciada configura crime.', 'Alegar atipicidade por falta de perigo concreto.'],
      ['Porte de arma de uso permitido é afiançável.', 'Repetir o texto do art. 14 sobre inafiançabilidade, já derrubado pelo STF.'],
      ['A arma de uso restrito não é hedionda.', 'Usar a redação de 2017; desde 2020 só a de uso proibido é.'],
      ['Caminhão não é local de trabalho para a posse.', 'Classificar como posse a arma na boleia.'],
    ],
    armadilha: 'A letra da lei ainda diz que os arts. 14 e 15 são inafiançáveis e que os arts. 16, 17 e 18 não admitem liberdade provisória, mas o STF declarou isso inconstitucional na ADI 3.112. Se o comando pede a jurisprudência, vale a decisão.',
    exemplo: {
      titulo: 'Blitz e pistola com numeração raspada',
      cenario: 'Em blitz, encontra-se com o motorista de aplicativo uma pistola de uso permitido, sem munição e com a numeração raspada. Ele diz que o carro é seu local de trabalho.',
      passos: [
        'Veículo não é local de trabalho para o art. 12: não é posse.',
        'Sem munição: irrelevante, pois o perigo é abstrato.',
        'Numeração raspada: equipara ao art. 16, § 1º, IV, ainda que de uso permitido.',
      ],
      conclusao: 'Art. 16, § 1º, IV: 3 a 6 anos e multa. Não é hediondo, porque a arma não é de uso proibido.',
    },
    jurisprudencia: [
      'STF, ADI 3.112: inconstitucionais a inafiançabilidade dos arts. 14 e 15 e a vedação de liberdade provisória do art. 21.',
      'STF, ADI 5.948 e ADC 38: porte para guardas municipais sem o critério do número de habitantes.',
      'STJ, Tema 1.259: a majorante do art. 40, IV, da Lei de Drogas se aplica quando há nexo finalístico entre a arma e o tráfico; sem esse nexo, há concurso de crimes.',
    ],
    quiz: [
      ['Funcionário guarda, sem autorização, revólver de uso permitido na loja do patrão. O crime é:', ['Posse irregular', 'Porte ilegal', 'Omissão de cautela', 'Fato atípico'], 1, 'Só o titular ou responsável legal do estabelecimento responde por posse.'],
      ['É hediondo o crime de:', ['Porte de arma de uso restrito', 'Posse de arma permitida com numeração raspada', 'Porte de arma de uso proibido', 'Disparo em via pública'], 2, 'Lei 8.072, art. 1º, parágrafo único, com redação da Lei 13.964/2019.'],
    ],
  }),
  aula({
    id: 'leg-tributarios-consumidor-economica',
    titulo: 'Crimes contra a Ordem Tributária, Econômica e as Relações de Consumo',
    subtitulo: 'Lei 8.137/1990, Súmula Vinculante 24, pagamento do débito, apropriação de ICMS e infrações penais do CDC',
    disciplina,
    base: [
      'Art. 1º da Lei 8.137/1990: suprimir ou reduzir tributo mediante fraude (2 a 5 anos), crime material',
      'Art. 2º: condutas da mesma natureza, como declaração falsa e não recolher tributo descontado ou cobrado (6 meses a 2 anos), crime formal',
      'Art. 3º: crimes funcionais contra a ordem tributária',
      'Arts. 4º e 7º: ordem econômica e relações de consumo (2 a 5 anos)',
    ],
    resumo:
      'O art. 1º exige resultado: o tributo tem de ser suprimido ou reduzido, e só há crime depois do lançamento definitivo (Súmula Vinculante 24). O art. 2º se consuma com a conduta. O pagamento integral do débito extingue a punibilidade nos crimes tributários, mas não nos de consumo. Nos funcionais, compare com a concussão e a corrupção do Código Penal.',
    secoes: [
      [
        'Art. 1º: crime material',
        'Condutas dos incisos I a IV: omitir informação ou prestar declaração falsa, fraudar a fiscalização, falsificar ou alterar nota fiscal, usar documento que saiba ou deva saber falso. Só se tipifica depois do lançamento definitivo do tributo; antes disso, nem se inicia a prescrição. O inciso V (negar nota fiscal) é formal e não depende do lançamento. O inadimplemento puro, sem fraude, não é crime.',
        ['Dever tributo não é crime; fraudar para não pagar é.', 'Sem lançamento definitivo, falta tipicidade nos incisos I a IV.'],
      ],
      [
        'Art. 2º: crime formal',
        'Fazer declaração falsa ou omitir rendas para se eximir do pagamento; deixar de recolher, no prazo, tributo descontado ou cobrado; exigir percentagem sobre incentivo fiscal; aplicar incentivo em desacordo; usar programa que permita contabilidade diversa da fornecida ao Fisco. Pena de 6 meses a 2 anos: menor potencial ofensivo. O STF decidiu que o comerciante que, de forma contumaz e com dolo de apropriação, deixa de recolher o ICMS cobrado do consumidor comete o crime do inciso II.',
        ['Não exige que o tributo tenha sido efetivamente suprimido.'],
      ],
      [
        'Crimes funcionais (art. 3º)',
        'Extraviar livro ou processo fiscal, causando pagamento indevido ou inexato: 3 a 8 anos. Exigir, solicitar, receber ou aceitar promessa de vantagem para deixar de lançar ou cobrar tributo: 3 a 8 anos. Patrocinar interesse privado perante a administração fazendária: 1 a 4 anos. Pelo princípio da especialidade, o fiscal que pede propina para não autuar responde pela Lei 8.137, e não pela corrupção passiva do Código Penal.',
        ['A advocacia administrativa fazendária tem pena maior que a do art. 321 do CP.'],
      ],
      [
        'Pagamento, parcelamento e insignificância',
        'O parcelamento feito antes do recebimento da denúncia suspende a pretensão punitiva e a prescrição. O pagamento integral extingue a punibilidade a qualquer tempo, segundo a jurisprudência. Nos tributos federais e no descaminho, aplica-se a insignificância até R$ 20.000,00; no contrabando, em regra, não. Para tributo estadual, vale o parâmetro da lei local. Colaboração com confissão que revela a trama reduz a pena de um a dois terços (art. 16, parágrafo único).',
        ['Contrabando não admite insignificância, salvo pequena quantidade de cigarro, até 1.000 maços (Tema 1.143 do STJ).'],
      ],
      [
        'Ordem econômica e consumo',
        'Cartel (art. 4º): ajuste entre ofertantes para fixar preços, dividir mercado ou controlar rede, 2 a 5 anos e multa. Relações de consumo (art. 7º): vender mercadoria imprópria, com peso ou composição em desacordo, misturar gêneros, fraudar preços, sonegar insumos, induzir o consumidor a erro, 2 a 5 anos ou multa; os incisos II, III e IX admitem forma culposa. No CDC (arts. 61 a 80), as penas são menores, como omitir dizeres sobre nocividade, fazer publicidade enganosa ou abusiva e cobrar dívida com ameaça ou constrangimento.',
        ['Art. 7º, IX, mercadoria imprópria: o STJ exige perícia quando não se trata só de prazo de validade vencido.', 'A ação penal é pública incondicionada em todos.'],
      ],
    ],
    tabela: {
      titulo: 'Art. 1º x art. 2º da Lei 8.137',
      colunas: ['Critério', 'Art. 1º', 'Art. 2º'],
      linhas: [
        ['Resultado', 'Exige suprimir ou reduzir tributo', 'Não exige'],
        ['Lançamento definitivo', 'Necessário (incisos I a IV)', 'Dispensável'],
        ['Pena', '2 a 5 anos, reclusão', '6 meses a 2 anos, detenção'],
        ['Juizado Especial', 'Não', 'Sim'],
      ],
    },
    mnemonicos: [
      ['1 é REAL, 2 é FORMAL', 'Art. 1º é material; art. 2º é formal', 'Classificação e efeito da Súmula Vinculante 24.'],
    ],
    dicas: [
      'Se a questão diz "crédito ainda em discussão no processo administrativo", o art. 1º não está tipificado.',
      'Fiscal e propina: procure a Lei 8.137 antes do Código Penal.',
    ],
    pegadinhas: [
      ['O pagamento integral do tributo extingue a punibilidade.', 'Aplicar o mesmo efeito aos crimes contra o consumidor.'],
      ['Mero inadimplemento de tributo próprio não é crime.', 'Transformar toda dívida fiscal em sonegação.'],
      ['A Súmula Vinculante 24 alcança os incisos I a IV do art. 1º.', 'Estendê-la ao art. 2º e ao inciso V.'],
    ],
    armadilha: 'A banca pode narrar a apreensão de notas falsas e pedir a consumação do art. 1º "no momento da emissão da nota". Só há consumação com a constituição definitiva do crédito, quando se prova a supressão ou redução.',
    exemplo: {
      titulo: 'Notas frias e recurso administrativo',
      cenario: 'Uma empresa usou notas frias para reduzir ICMS. A Fazenda autuou, mas o recurso administrativo ainda não foi julgado. O Ministério Público denuncia pelo art. 1º.',
      passos: [
        'Notas falsas para reduzir tributo: conduta do art. 1º, III e IV.',
        'Falta lançamento definitivo: não há crime material ainda (Súmula Vinculante 24).',
        'A prescrição também não começou.',
      ],
      conclusao: 'A denúncia é prematura. Encerrado o processo administrativo e mantido o crédito, pode haver ação penal; se a empresa pagar tudo, extingue-se a punibilidade.',
    },
    jurisprudencia: [
      'Súmula Vinculante 24: não se tipifica crime material contra a ordem tributária, art. 1º, I a IV, antes do lançamento definitivo.',
      'STF, RHC 163.334: o contribuinte que, de forma contumaz e com dolo de apropriação, deixa de recolher ICMS cobrado do adquirente incide no art. 2º, II.',
      'STF e STJ: insignificância até R$ 20.000,00 nos tributos federais e no descaminho (Tema 157 do STJ).',
    ],
    quiz: [
      ['O crime do art. 1º, I a IV, da Lei 8.137 só se tipifica com:', ['A emissão da nota falsa', 'O lançamento definitivo do tributo', 'A denúncia', 'A inscrição do nome no cadastro de devedores'], 1, 'Súmula Vinculante 24.'],
      ['Fiscal de tributos que pede dinheiro para não autuar comete:', ['Corrupção passiva do CP', 'Concussão', 'Crime funcional do art. 3º da Lei 8.137', 'Prevaricação'], 2, 'A lei especial prevalece.'],
    ],
  }),
  aula({
    id: 'leg-crimes-ciberneticos-provas-digitais',
    titulo: 'Crimes Cibernéticos, Marco Civil e Prova Digital',
    subtitulo: 'Invasão de dispositivo, fraude eletrônica, competência, guarda de registros, sigilo e Convenção de Budapeste',
    disciplina,
    base: [
      'Art. 154-A do CP: invasão de dispositivo informático',
      'Arts. 155, § 4º-B (4 a 10 anos), e 171, § 2º-A (4 a 8 anos), do CP: furto e estelionato por meio eletrônico, na redação da Lei 15.397/2026',
      'Lei 12.965/2014, arts. 13 e 15: guarda de registros de conexão por 1 ano e de acesso a aplicações por 6 meses',
      'Decreto 11.491/2023: promulgou a Convenção de Budapeste sobre o Crime Cibernético',
    ],
    resumo:
      'Furto por fraude eletrônica e estelionato eletrônico são parecidos, mas não iguais: no furto, o criminoso retira o valor sem a vítima saber; no estelionato, a própria vítima, enganada, entrega o dinheiro ou os dados. Na prova digital, saiba o que o delegado pede direto (dados cadastrais), o que exige ordem judicial (registros e conteúdo) e por quanto tempo o provedor guarda.',
    secoes: [
      [
        'Crimes próprios e impróprios',
        'Próprios ou puros: o alvo é o próprio sistema, como invasão de dispositivo e interrupção de serviço telemático de utilidade pública (art. 266 do CP). Impróprios: crime comum praticado por meio digital, como ameaça, calúnia, estelionato e racismo. A invasão exige dispositivo alheio e o fim de obter, adulterar ou destruir dados ou instalar vulnerabilidade; não exige mais violação de mecanismo de segurança. Também responde quem produz ou vende programa para isso.',
        ['Invadir o próprio aparelho para testar segurança não é crime.', 'Pena de 1 a 4 anos; se obtém comunicação privada ou controle remoto, 2 a 5.'],
      ],
      [
        'Furto eletrônico x estelionato eletrônico',
        'Furto mediante fraude por dispositivo eletrônico (art. 155, § 4º-B): programa malicioso ou captura de senha e transferência feita pelo criminoso, 4 a 10 anos e multa (eram 4 a 8 até abril de 2026). Fraude eletrônica (art. 171, § 2º-A): a vítima ou terceiro, induzido a erro por rede social, ligação ou e-mail, fornece as informações, 4 a 8 anos e multa. Nos dois, a pena aumenta se usado servidor fora do país (um a dois terços) ou se a vítima é idosa ou vulnerável (um terço ao dobro). Os dois são de ação pública incondicionada: a Lei 15.397/2026 revogou a regra de 2019 que exigia representação no estelionato.',
        ['Vítima entrega: estelionato. Criminoso subtrai: furto.', 'Ceder conta bancária para o golpe também é estelionato: a cessão de conta laranja (art. 171, § 2º, VII).'],
      ],
      [
        'Competência',
        'Estelionato por depósito, transferência, cheque sem fundos ou pagamento frustrado: domicílio da vítima; se várias, prevenção (art. 70, § 4º, do CPP). Material de abuso infantil acessível ao mundo inteiro na internet: Justiça Federal (Tema 393 do STF); em conversa privada, Justiça Estadual. Crime pela internet, por si só, não atrai a Justiça Federal: é preciso interesse da União ou tratado e internacionalidade.',
        ['Internet não é sinônimo de competência federal.'],
      ],
      [
        'Marco Civil da Internet',
        'Provedor de conexão guarda registros por 1 ano, em ambiente controlado; provedor de aplicações, por 6 meses. A autoridade policial ou o Ministério Público pode pedir, por cautela, a guarda por prazo superior, e tem 60 dias para ingressar com o pedido judicial de acesso. Registros e conteúdo exigem ordem judicial; dados cadastrais (qualificação pessoal, filiação e endereço) podem ser requisitados por autoridade com competência legal. O provedor de conexão não pode guardar os registros de acesso a aplicações.',
        ['Conexão: 1 ano. Aplicação: 6 meses.', 'Em 2025, o STF reviu a responsabilidade das plataformas do art. 19 (Temas 533 e 987).'],
      ],
      [
        'Prova digital',
        'O celular apreendido só pode ser vasculhado com ordem judicial ou consentimento livre; a apreensão do aparelho em flagrante é permitida. Espelhamento de aplicativo de mensagens por QR Code foi rejeitado pelo STJ quando permite alterar mensagens sem deixar rastro. Captura de tela simples é prova frágil: a cadeia de custódia pede coleta com cálculo de hash, que comprova a integridade do arquivo. A Convenção de Budapeste facilita a preservação e a troca rápida de dados entre países.',
        ['Hash igual: o arquivo não mudou.', 'Desbloquear por biometria contra a vontade do dono é ponto em debate; confira o informativo recente.'],
      ],
    ],
    tabela: {
      titulo: 'O que se pode obter e como',
      colunas: ['Dado', 'Quem autoriza', 'Base'],
      linhas: [
        ['Dados cadastrais', 'Requisição direta da autoridade competente', 'Art. 10, § 3º, do Marco Civil; art. 17-B da Lei 9.613'],
        ['Registros de conexão e acesso', 'Juiz', 'Arts. 13, § 5º, 15, § 3º, e 22 do Marco Civil'],
        ['Conteúdo armazenado', 'Juiz', 'Art. 7º, III, do Marco Civil'],
        ['Conversa em tempo real', 'Juiz, por interceptação', 'Lei 9.296/1996'],
      ],
    },
    mnemonicos: [
      ['COnexão, 1 anO; APlicação, 6 meses', 'Prazos de guarda dos provedores', 'Arts. 13 e 15 do Marco Civil.'],
      ['DEU ou TIRARAM?', 'Deu enganado: estelionato. Tiraram: furto', 'Diferença entre os dois crimes eletrônicos.'],
    ],
    dicas: [
      'Golpe do falso parente no aplicativo de mensagens: fraude eletrônica, estelionato, com competência no domicílio da vítima.',
      'Programa que captura senha e transfere sozinho: furto mediante fraude eletrônica.',
    ],
    pegadinhas: [
      ['Não se exige senha violada para a invasão de dispositivo.', 'Usar a redação de 2012.'],
      ['Crime na internet é, em regra, da Justiça Estadual.', 'Mandar todo crime digital para a Justiça Federal.'],
      ['Acesso ao conteúdo do celular apreendido depende de ordem judicial ou consentimento.', 'Dizer que a prisão em flagrante autoriza ler as mensagens.'],
    ],
    armadilha: 'A questão usa "fraude" nos dois enunciados. O que decide é o papel da vítima: se ela participa, enganada, entregando a vantagem, é estelionato; se a fraude só distrai para a subtração, é furto.',
    exemplo: {
      titulo: 'Falso funcionário do banco',
      cenario: 'Alguém liga para uma vítima de 74 anos, em Palmas, diz ser do banco e a convence a informar a senha. Com ela, transfere R$ 8 mil para conta em São Paulo.',
      passos: [
        'A vítima forneceu os dados, enganada por contato telefônico: art. 171, § 2º-A.',
        'Vítima idosa: aumento de um terço ao dobro (§ 4º).',
        'Ação pública incondicionada: a polícia age mesmo sem representação da vítima.',
        'Transferência de valores: competência do domicílio da vítima.',
      ],
      conclusao: 'Fraude eletrônica com aumento, ação incondicionada, competência de Palmas.',
    },
    jurisprudencia: [
      'STF, Tema 393: compete à Justiça Federal julgar os crimes de disponibilizar ou adquirir material pornográfico com criança ou adolescente por meio da internet, havendo internacionalidade.',
      'STF, Temas 533 e 987 (2025): interpretação do art. 19 do Marco Civil sobre a responsabilidade dos provedores.',
    ],
    quiz: [
      ['O provedor de conexão deve guardar os registros por:', ['6 meses', '1 ano', '2 anos', '5 anos'], 1, 'Art. 13 do Marco Civil da Internet.'],
      ['Programa malicioso captura a senha e o próprio criminoso transfere o dinheiro sem a vítima perceber. O crime é:', ['Estelionato', 'Furto mediante fraude eletrônica', 'Apropriação indébita', 'Extorsão'], 1, 'Há subtração: art. 155, § 4º-B.'],
    ],
  }),
];
