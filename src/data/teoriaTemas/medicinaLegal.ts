import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'medicina-legal';

export const MODULO_MEDICINA_LEGAL: ModuloDisciplinaTeoria = {
  id: 'medicina-legal-pericia',
  nome: 'Medicina Legal e Perícia Criminal',
  sigla: 'MED-LEG',
  concursosAlvo: ['pf-agente', 'pcto-investigador'],
  descricao:
    'Tanatologia, traumatologia, asfixias, sexologia, antropologia, toxicologia e perícias: o que as provas de Polícia Civil e perícia mais cobram.',
  topicos: [
    aula({
      id: 'ml-tanatologia-tempo-morte',
      titulo: 'Tanatologia Forense: sinais de morte e tempo de morte',
      subtitulo: 'Fenômenos abióticos e transformativos, livores, rigidez, putrefação, comoriência e morte encefálica',
      disciplina,
      base: [
        'Art. 162 do CPP: a autópsia será feita pelo menos 6 horas depois do óbito, salvo se os peritos, pela evidência dos sinais de morte, julgarem que possa ser feita antes',
        'Lei 9.434/1997, art. 3º: a retirada de órgãos post mortem depende de diagnóstico de morte encefálica por dois médicos que não participem da remoção e do transplante',
        'Resolução CFM 2.173/2017: critérios do diagnóstico de morte encefálica',
        'Art. 8º do Código Civil: comoriência (mortes simultâneas presumidas)',
      ],
      resumo:
        'A cronotanatognose estima há quanto tempo a pessoa morreu pela leitura conjunta dos fenômenos cadavéricos. Os abióticos imediatos (parada das funções) fazem suspeitar da morte; os abióticos consecutivos (esfriamento, livores, rigidez, desidratação) e os transformativos (autólise, putrefação, maceração, mumificação, saponificação) a confirmam. Nenhum sinal isolado dá a hora exata: a prova cobra a sequência e os intervalos aproximados.',
      secoes: [
        [
          'Fenômenos abióticos: imediatos e consecutivos',
          'Imediatos: perda da consciência, da sensibilidade e do tônus muscular, parada da respiração e da circulação. São sinais de probabilidade. Consecutivos: esfriamento do corpo (algor mortis), manchas de hipóstase ou livores (livor mortis), rigidez (rigor mortis) e desidratação (perda de peso, pergaminhamento da pele, mancha negra da esclerótica ou sinal de Sommer-Larcher). O esfriamento costuma ser estimado em cerca de 0,5 °C por hora nas primeiras três horas e perto de 1 °C por hora depois, com grande variação por clima, roupa, idade e massa corporal.',
          [
            'Livor, rigor e algor são consecutivos, não transformativos.',
            'A temperatura varia muito com o ambiente: por isso o tempo de morte é sempre uma estimativa.',
          ],
        ],
        [
          'Livores e rigidez cadavérica',
          'Os livores surgem por volta de 2 a 3 horas após a morte, quando o sangue se deposita nas partes mais baixas (declivosas) do corpo, e se fixam entre 8 e 12 horas. Depois de fixos, não mudam de lugar: livor no dorso de um corpo achado de bruços indica que ele foi movido. A rigidez começa na face, mandíbula e nuca em 1 a 2 horas, desce para os membros superiores e o tronco, chega aos membros inferiores e se completa em torno de 8 horas; desaparece na mesma ordem, com o início da putrefação, entre 24 e 48 horas (lei de Nysten).',
          [
            'Sequência da rigidez (Nysten): cabeça e pescoço, membros superiores e tórax, membros inferiores.',
            'Livores não aparecem nas áreas de pressão (nádegas, escápulas), que ficam claras.',
          ],
        ],
        [
          'Fenômenos transformativos destrutivos e conservadores',
          'Destrutivos: autólise (destruição das células pelas próprias enzimas, sem bactérias), putrefação (ação de bactérias) e maceração (feto retido ou corpo imerso). A putrefação tem quatro fases: coloração, com a mancha verde abdominal na fossa ilíaca direita entre 18 e 24 horas; gasosa ou enfisematosa, com circulação póstuma de Brouardel; coliquativa, com liquefação dos tecidos; e esqueletização. Conservadores: mumificação (ambiente quente, seco e ventilado), saponificação ou adipocera (ambiente úmido, argiloso e pouco ventilado), calcificação, corificação e congelação.',
          [
            'No afogado, a mancha verde pode começar no tórax e na cabeça.',
            'Adipocera = umidade e pouco ar. Múmia = calor seco e vento.',
          ],
        ],
        [
          'Comoriência, premoriência e causa jurídica da morte',
          'Comoriência é a presunção de mortes simultâneas quando não se consegue saber quem morreu primeiro; premoriência é provar que alguém morreu antes. A distinção decide a herança. A causa médica da morte é a doença ou lesão (por exemplo, choque hemorrágico); a causa jurídica é homicídio, suicídio, acidente ou morte natural. O perito descreve a causa médica e o instrumento; a definição jurídica do crime cabe à autoridade policial, ao Ministério Público e ao juiz.',
          ['Morte suspeita, violenta ou de causa externa: necropsia no IML e declaração de óbito pelo perito legista.'],
        ],
        [
          'Morte encefálica e entomologia',
          'A morte encefálica exige coma não perceptivo, ausência de reflexos do tronco encefálico e apneia, com dois exames clínicos por médicos diferentes, teste de apneia e exame complementar. Autorizada por lei, permite a retirada de órgãos. Na entomologia forense, a sucessão de insetos ajuda a estimar o intervalo post mortem em corpos já putrefeitos: as moscas (dípteros) chegam primeiro e o ciclo das larvas serve de relógio.',
          ['Entomologia é útil principalmente quando os sinais comuns já desapareceram.'],
        ],
      ],
      tabela: {
        titulo: 'Relógio cadavérico (médias de prova, em temperatura ambiente)',
        colunas: ['Fenômeno', 'Quando aparece', 'O que guardar'],
        linhas: [
          ['Rigidez de face e nuca', '1 a 2 horas', 'Começa pela cabeça e desce'],
          ['Livores de hipóstase', '2 a 3 horas; fixos entre 8 e 12 horas', 'Indicam a posição e a mudança do corpo'],
          ['Rigidez generalizada', 'Cerca de 8 horas', 'Some com a putrefação, na mesma ordem'],
          ['Mancha verde abdominal', '18 a 24 horas', 'Fossa ilíaca direita; 1ª fase da putrefação'],
          ['Fase gasosa', 'A partir de 48 horas, em média', 'Circulação póstuma de Brouardel'],
          ['Esqueletização', 'Meses a anos', 'Última fase'],
        ],
      },
      mnemonicos: [
        ['CoGaCoE', 'Coloração, Gasosa, Coliquativa e Esqueletização', 'Ordem das fases da putrefação.'],
        ['Múmia no deserto, sabão no brejo', 'Mumificação = seco e ventilado; saponificação = úmido e sem ar', 'Separa os dois fenômenos conservadores mais importantes.'],
      ],
      dicas: [
        'Livor em local incompatível com a posição do corpo é o jeito clássico de a banca descrever um cadáver movido.',
        'Rigidez só em face, nuca e braços indica poucas horas; rigidez completa afasta "duas horas de morte".',
      ],
      pegadinhas: [
        ['A autólise ocorre sem bactérias; é a própria enzima da célula que a destrói.', 'Definir autólise como ação das bactérias intestinais (isso é putrefação).'],
        ['Mumificação e saponificação são transformativos conservadores.', 'Dizer que são destrutivos ou abióticos.'],
        ['A necropsia espera 6 horas, mas pode ser feita antes se os sinais de morte forem evidentes.', 'Afirmar que o prazo de 6 horas é absoluto.'],
        ['Hipóstase depende da gravidade e aparece nas partes de baixo do corpo.', 'Colocar o livor nas partes que ficam para cima.'],
      ],
      armadilha: 'Livor não é fenômeno transformativo, e saponificação não ocorre em ambiente seco. Classifique primeiro (abiótico ou transformativo) e só depois confira o intervalo.',
      exemplo: {
        titulo: 'Corpo achado de bruços com livores no dorso',
        cenario: 'Um corpo é encontrado de bruços, com rigidez em todo o corpo, livores fixos nas costas e sem mancha verde abdominal. A defesa diz que a pessoa morreu ali mesmo, uma hora antes.',
        passos: [
          'Rigidez generalizada aponta cerca de 8 horas ou mais, o que afasta "uma hora".',
          'Livores fixos indicam mais de 8 a 12 horas de permanência na posição em que se formaram.',
          'Livores no dorso com corpo de bruços: ele ficou deitado de costas e foi virado ou transportado depois da fixação.',
          'Sem mancha verde: provavelmente ainda não se completaram 18 a 24 horas.',
        ],
        conclusao: 'A morte ocorreu, em estimativa, entre 8 e 24 horas antes, e o corpo foi movido. A versão da defesa não combina com os sinais.',
      },
      quiz: [
        ['Qual é a sequência correta das fases da putrefação?', ['Gasosa, coloração, esqueletização, coliquativa', 'Coloração, gasosa, coliquativa, esqueletização', 'Coloração, coliquativa, gasosa, esqueletização', 'Coliquativa, gasosa, coloração, esqueletização'], 1, 'A mancha verde (coloração) abre o processo; depois vêm gases, liquefação e esqueleto.'],
        ['Um corpo enterrado em solo argiloso, úmido e pouco ventilado tende a sofrer:', ['Mumificação', 'Corificação', 'Saponificação', 'Calcificação'], 2, 'Umidade e pouco ar favorecem a adipocera (saponificação).'],
        ['Os livores cadavéricos se tornam fixos, em média:', ['Em até 1 hora', 'Entre 8 e 12 horas', 'Após 48 horas', 'Somente depois da mancha verde'], 1, 'Antes disso, mudar a posição do corpo ainda desloca o livor.'],
      ],
    }),
    aula({
      id: 'ml-traumatologia-instrumentos-paf',
      titulo: 'Traumatologia Forense: instrumentos, lesões e projéteis',
      subtitulo: 'Lesões cortantes, perfurantes, contundentes e mistas; entrada, saída e distância do tiro; laudo de lesão corporal',
      disciplina,
      base: [
        'Art. 129 do CP: lesão leve, grave (§ 1º), gravíssima (§ 2º) e seguida de morte (§ 3º)',
        'Art. 168 do CPP: exame complementar; no § 1º, I, do art. 129, deve ser feito logo que decorra o prazo de 30 dias da data do crime',
        'Art. 160 do CPP: o laudo é elaborado em até 10 dias, prorrogável em casos excepcionais a requerimento dos peritos',
        'Classificação dos agentes mecânicos: cortante, perfurante, contundente, perfurocortante, cortocontundente e perfurocontundente',
      ],
      resumo:
        'Para acertar traumatologia, ligue três colunas: instrumento, mecanismo e nome da lesão. Instrumento cortante desliza e faz ferida incisa; perfurante faz ferida punctória; contundente faz lesão contusa; os mistos somam os dois nomes. No tiro, verifique se a lesão é de entrada ou de saída e a que distância foi feito o disparo. No laudo do art. 129, é o tipo de consequência que define a gravidade.',
      secoes: [
        [
          'Instrumentos simples e suas lesões',
          'Cortante (navalha, lâmina, bisturi): age por deslizamento sobre um gume e gera ferida incisa, com bordas regulares, comprimento maior que a profundidade, muita hemorragia e cauda de escoriação no fim do movimento. Perfurante (agulha, prego, furador de gelo): pressiona um ponto, afasta as fibras e gera ferida punctória, com abertura menor que o calibre do instrumento. Contundente (martelo, soco, para-choque): age por pressão, tração ou explosão e gera rubefação, escoriação, equimose, hematoma, bossa, luxação, fratura e ferida contusa, esta com bordas irregulares e pontes de tecido.',
          [
            'Bossa é a coleção de sangue ou linfa sobre plano ósseo; hematoma forma cavidade; equimose infiltra o tecido.',
            'Esgorjamento é incisão na frente do pescoço; degolamento, na nuca; decapitação separa a cabeça.',
          ],
        ],
        [
          'Instrumentos mistos',
          'Perfurocortante (faca de ponta, punhal, peixeira): perfura e corta, gerando ferida perfuroincisa; com um gume, a lesão tem um ângulo agudo e outro arredondado; com dois gumes, forma de botoeira com dois ângulos agudos. Cortocontundente (machado, foice, facão, dentes): age pelo gume e pelo peso, gerando ferida cortocontusa. Perfurocontundente (projétil de arma de fogo, ponta de guarda-chuva): gera ferida perfurocontusa.',
          ['Lesões de defesa: mãos, antebraços e pés da vítima.', 'Lesões de hesitação: cortes superficiais e paralelos, sugestivos de suicídio.'],
        ],
        [
          'Equimose e o espectro de Legrand du Saulle',
          'A cor da equimose muda com a degradação da hemoglobina e ajuda a datar a lesão: vermelha no 1º dia, violácea do 2º ao 3º, azul do 4º ao 6º, esverdeada do 7º ao 10º, amarelada por volta do 12º, desaparecendo entre o 15º e o 20º dia. O espectro vale para equimoses, não para escoriações, e não se aplica à equimose da conjuntiva, que permanece vermelha até sumir.',
          ['Lesões de cores diferentes no mesmo corpo sugerem agressões em datas distintas, sinal de alerta para maus-tratos.'],
        ],
        [
          'Tiro: entrada, saída e distância',
          'O orifício de entrada costuma ser menor, com bordas invertidas e orlas de contusão (ou escoriação) e de enxugo. A saída tende a ser maior, com bordas evertidas, sem orlas e com mais sangramento. As zonas de tatuagem (grãos de pólvora), esfumaçamento (fuligem) e queimadura (chama) só existem no tiro a curta distância ou à queima-roupa. No tiro encostado sobre osso há a câmara de mina de Hoffmann (ferida estrelada), o sinal de Werkgaertner (desenho da boca do cano e da massa de mira na pele) e o sinal de Benassi (fuligem no osso do crânio). O sinal do funil de Bonnet mostra o sentido do tiro no crânio: o cone se alarga na direção do projétil.',
          [
            'Orla de enxugo e de contusão: existem em qualquer distância. Zonas: só a curta distância.',
            'A tatuagem não sai com lavagem; o esfumaçamento sai.',
          ],
        ],
        [
          'Laudo da lesão corporal (art. 129)',
          'Grave (§ 1º): incapacidade para as ocupações habituais por mais de 30 dias, perigo de vida, debilidade permanente de membro, sentido ou função, aceleração de parto. Gravíssima (§ 2º, nome dado pela doutrina): incapacidade permanente para o trabalho, enfermidade incurável, perda ou inutilização de membro, sentido ou função, deformidade permanente, aborto. O exame complementar confirma os 30 dias; se a vítima não comparecer ou a lesão sumir, a prova testemunhal pode suprir.',
          ['"Ocupações habituais" não é só trabalho: vale para criança e aposentado.', 'Debilidade é redução; perda é ablação; inutilização é membro presente, mas sem função.'],
        ],
      ],
      tabela: {
        titulo: 'Instrumento, lesão e exemplo',
        colunas: ['Ação', 'Lesão', 'Exemplos', 'Marca típica'],
        linhas: [
          ['Cortante', 'Incisa', 'Navalha, gilete, bisturi', 'Bordas regulares, cauda de escoriação'],
          ['Perfurante', 'Punctória', 'Agulha, furador de gelo', 'Abertura menor que o instrumento'],
          ['Contundente', 'Contusa', 'Soco, martelo, veículo', 'Bordas irregulares, pontes de tecido'],
          ['Perfurocortante', 'Perfuroincisa', 'Faca, punhal', 'Botoeira; profundidade maior que a largura'],
          ['Cortocontundente', 'Cortocontusa', 'Machado, facão, dentada', 'Gume mais peso'],
          ['Perfurocontundente', 'Perfurocontusa', 'Projétil de arma de fogo', 'Orlas de enxugo e contusão'],
        ],
      },
      mnemonicos: [
        ['PIDA', 'Perigo de vida, Incapacidade por mais de 30 dias, Debilidade permanente e Aceleração de parto', 'Lesão grave, art. 129, § 1º.'],
        ['PEIDA', 'Perda ou inutilização, Enfermidade incurável, Incapacidade permanente para o trabalho, Deformidade permanente e Aborto', 'Lesão gravíssima, art. 129, § 2º.'],
        ['Benassi no osso, Werkgaertner na pele', 'Sinais do tiro encostado', 'Evita trocar os dois epônimos.'],
      ],
      dicas: [
        'Se o enunciado fala em zona de tatuagem, a resposta não pode ser "tiro a distância".',
        'Mordida humana é lesão cortocontusa; furador de gelo é punctória, não perfuroincisa.',
      ],
      pegadinhas: [
        ['Projétil de arma de fogo produz lesão perfurocontusa.', 'Classificar como perfurocortante ou apenas perfurante.'],
        ['O espectro de Legrand du Saulle data equimoses.', 'Usá-lo para datar escoriações.'],
        ['Aceleração de parto é lesão grave; aborto é gravíssima.', 'Inverter as duas consequências.'],
        ['A orla de enxugo aparece em qualquer distância de tiro.', 'Tratar a orla de enxugo como prova de tiro à queima-roupa.'],
      ],
      armadilha: 'A descrição vem em linguagem comum ("a fuligem saiu com água e sabão") e a alternativa traz o termo técnico. Traduza primeiro: o que sai é esfumaçamento; o que fica cravado é tatuagem.',
      exemplo: {
        titulo: 'Tiro "à distância" com grãos de pólvora na pele',
        cenario: 'O autor diz que atirou do outro lado da rua. O laudo descreve orifício circular de bordas invertidas, orla de enxugo, orla de contusão e zona de tatuagem ao redor.',
        passos: [
          'Bordas invertidas e orlas de enxugo e contusão: é orifício de entrada.',
          'Zona de tatuagem depende de grãos de pólvora que só alcançam a pele a curta distância.',
          'Sem câmara de mina nem desenho do cano: não foi tiro encostado.',
        ],
        conclusao: 'Tiro a curta distância. O laudo contradiz a versão de disparo do outro lado da rua.',
      },
      quiz: [
        ['A câmara de mina de Hoffmann é achado típico de:', ['Tiro a distância', 'Tiro encostado sobre plano ósseo', 'Orifício de saída', 'Ferida por arma branca'], 1, 'Os gases entram sob a pele, batem no osso e a rompem em forma de estrela.'],
        ['A vítima ficou 40 dias sem poder exercer as ocupações habituais, sem outra sequela. A lesão é:', ['Leve', 'Grave', 'Gravíssima', 'Culposa'], 1, 'Mais de 30 dias de incapacidade: art. 129, § 1º, I.'],
        ['Um facão usado com força, agindo pelo gume e pelo peso, produz lesão:', ['Incisa', 'Punctória', 'Cortocontusa', 'Perfurocontusa'], 2, 'Gume mais peso: ação cortocontundente.'],
      ],
    }),
    aula({
      id: 'ml-asfixias-energias',
      titulo: 'Asfixiologia e Energias Físicas: enforcamento, afogamento, eletricidade e calor',
      subtitulo: 'Sulcos, sinais gerais de asfixia, afogado azul e branco, CO, eletroplessão, fulguração e queimaduras',
      disciplina,
      base: [
        'Asfixia é classificada como dano por energia físico-química, e não mecânica pura',
        'Art. 121, § 2º, III, do CP: homicídio qualificado pelo emprego de asfixia',
        'Constrição do pescoço: enforcamento (peso do corpo), estrangulamento (força alheia no laço) e esganadura (mãos ou membros)',
        'Modificação do meio: afogamento (líquido), soterramento (sólido pulverulento) e confinamento ou gases',
      ],
      resumo:
        'Nas asfixias, a prova quer a diferença entre as três constrições do pescoço e os sinais do afogamento. No enforcamento, o sulco é oblíquo e interrompido no nó; no estrangulamento, horizontal e contínuo; na esganadura não há sulco, há marcas de unhas e dedos. Nas energias físicas, decore os epônimos: Jellinek (eletricidade industrial), Lichtenberg (raio), Tardieu e Paltauf (asfixias).',
      secoes: [
        [
          'Sinais gerais de asfixia',
          'Externos: cianose da face, espuma na boca e no nariz (cogumelo de espuma), equimoses da pele e das conjuntivas, livores escuros e precoces. Internos: sangue escuro e fluido, congestão das vísceras e equimoses puntiformes nas pleuras e no pericárdio (manchas de Tardieu). Esses sinais apontam asfixia, mas não dizem sozinhos qual foi o tipo.',
          ['Manchas de Tardieu: pequenas, puntiformes, subpleurais e subepicárdicas.', 'No monóxido de carbono não há cianose: a pele fica rósea ou carminada.'],
        ],
        [
          'Enforcamento, estrangulamento e esganadura',
          'Enforcamento: o laço aperta por força do peso do próprio corpo. O sulco é oblíquo ascendente, desigual, interrompido na altura do nó e acima da laringe. É típico quando o nó fica na nuca; completo quando o corpo não toca o solo. É mais comum no suicídio. Estrangulamento: o laço é acionado por força diferente do peso do corpo. O sulco é horizontal, contínuo, de profundidade uniforme, na altura da laringe ou abaixo dela. Sugere homicídio. Esganadura: constrição direta pelas mãos, com escoriações em meia-lua (estigmas ungueais) e equimoses digitais. É sempre homicídio, porque a pessoa desmaia antes de se matar assim.',
          ['Enforcamento incompleto (pés no chão) também mata e continua sendo enforcamento.', 'Fratura do osso hioide é mais frequente na esganadura.'],
        ],
        [
          'Afogamento, soterramento e sufocação',
          'Afogado azul (úmido ou verdadeiro) aspirou líquido: há cogumelo de espuma, líquido nos pulmões e manchas de Paltauf, maiores e mais claras que as de Tardieu. Afogado branco (seco, de Parrot) morre por inibição, sem aspirar líquido. Na água doce há hemodiluição; na salgada, hemoconcentração. Mão de lavadeira, destacamento da epiderme e lesões por peixes só provam permanência na água, não afogamento. No soterramento o meio é sólido ou semissólido; na sufocação direta há obstrução da boca, do nariz ou das vias aéreas; na indireta, compressão do tórax.',
          ['Diatomáceas na medula óssea reforçam que a pessoa entrou viva na água.', 'Corpo na água não é sinônimo de afogamento.'],
        ],
        [
          'Eletricidade: natural e industrial',
          'Eletricidade natural (raio): fulminação quando mata, fulguração quando só lesiona; deixa as figuras de Lichtenberg, desenho arboriforme e passageiro. Eletricidade industrial: a eletroplessão é a morte ou lesão pela corrente; a marca elétrica de Jellinek é a porta de entrada, endurecida, indolor, de bordas altas e centro deprimido. A baixa tensão mata por fibrilação ventricular; a alta, por parada respiratória e queimadura.',
          ['Lichtenberg = raio. Jellinek = tomada e fio.', 'A ausência de marca elétrica não exclui a eletroplessão.'],
        ],
        [
          'Calor, frio e pressão',
          'Calor difuso: insolação (exposição ao sol) e intermação (ambiente quente e mal ventilado). Calor direto: queimaduras de 1º grau (eritema), 2º (flictenas), 3º (escara) e 4º (carbonização), na classificação de Hoffmann. Sinal de Montalti (fuligem nas vias aéreas) mostra que a pessoa respirou no incêndio, ou seja, estava viva. A posição de boxeador (ou de esgrimista) vem da retração dos músculos pelo calor e não indica defesa. Frio direto produz geladuras. Na pressão, a doença dos caixões ocorre na descompressão rápida.',
          ['Fuligem na traqueia ou carboxiemoglobina no sangue: vítima viva no início do fogo.'],
        ],
      ],
      tabela: {
        titulo: 'As três constrições do pescoço',
        colunas: ['Critério', 'Enforcamento', 'Estrangulamento', 'Esganadura'],
        linhas: [
          ['Força', 'Peso do próprio corpo', 'Força alheia no laço', 'Mãos, braço ou perna do agressor'],
          ['Sulco', 'Oblíquo, descontínuo, profundidade desigual', 'Horizontal, contínuo, uniforme', 'Não há sulco'],
          ['Outras marcas', 'Interrupção no nó', 'Pode haver lesões de defesa', 'Estigmas ungueais e equimoses'],
          ['Causa jurídica mais comum', 'Suicídio', 'Homicídio', 'Homicídio, sempre'],
        ],
      },
      mnemonicos: [
        ['Paltauf no pulmão do afogado', 'Manchas grandes e claras, por ruptura dos alvéolos', 'Diferencia de Tardieu, que é puntiforme e serve a várias asfixias.'],
        ['Li-RAIO, Jelli-FIO', 'Lichtenberg = raio; Jellinek = eletricidade industrial', 'Epônimos da energia elétrica.'],
      ],
      dicas: [
        'Procure no enunciado a direção do sulco: a resposta pode estar aí.',
        'Pele rosada ou cor de cereja em ambiente fechado: pense em monóxido de carbono.',
      ],
      pegadinhas: [
        ['O sulco do enforcamento é oblíquo e se interrompe no nó.', 'Atribuir sulco horizontal e contínuo ao enforcamento.'],
        ['Mão de lavadeira prova apenas que o corpo ficou na água.', 'Usar o enrugamento da pele como prova de afogamento.'],
        ['A posição de boxeador é efeito do calor.', 'Interpretá-la como reação de defesa da vítima.'],
        ['Fulminação mata; fulguração lesiona sem matar.', 'Inverter os dois termos do raio.'],
      ],
      armadilha: 'A banca pode descrever corpo com os pés tocando o chão e afirmar que não pode ser enforcamento. Pode: é o enforcamento incompleto, e basta parte do peso do corpo para ocluir vasos e vias aéreas.',
      exemplo: {
        titulo: 'Suicídio ou homicídio simulado?',
        cenario: 'Corpo suspenso por corda no galho de uma árvore. O exame do pescoço mostra um sulco horizontal, contínuo e de profundidade uniforme, abaixo da laringe, e escoriações nos antebraços.',
        passos: [
          'O sulco esperado no enforcamento seria oblíquo e interrompido no nó.',
          'Sulco horizontal, contínuo e uniforme indica estrangulamento.',
          'Escoriações nos antebraços são compatíveis com defesa.',
        ],
        conclusao: 'Os sinais apontam estrangulamento seguido de suspensão do corpo para simular suicídio.',
      },
      quiz: [
        ['Sulco horizontal, contínuo e de profundidade uniforme no pescoço sugere:', ['Enforcamento típico', 'Estrangulamento', 'Esganadura', 'Sufocação indireta'], 1, 'É a marca do laço acionado por força externa.'],
        ['As figuras de Lichtenberg estão associadas a:', ['Queimadura química', 'Eletricidade industrial', 'Raio', 'Radiação ionizante'], 2, 'São desenhos arboriformes deixados pela eletricidade natural.'],
        ['Que achado indica que a vítima estava viva no começo do incêndio?', ['Posição de boxeador', 'Fuligem nas vias aéreas', 'Carbonização', 'Fraturas pelo calor'], 1, 'Sinal de Montalti: só há fuligem na traqueia se houve respiração.'],
      ],
    }),
    aula({
      id: 'ml-sexologia-obstetricia-infanticidio',
      titulo: 'Sexologia Forense: conjunção carnal, parto, aborto e infanticídio',
      subtitulo: 'Himenologia, vestígios de crime sexual, docimasias e prova de vida extrauterina',
      disciplina,
      base: [
        'Art. 213 do CP: estupro abrange conjunção carnal e outro ato libidinoso',
        'Art. 123 do CP: infanticídio, durante o parto ou logo após, sob a influência do estado puerperal',
        'Arts. 124 a 128 do CP: aborto e hipóteses em que não se pune',
        'Lei 12.845/2013: atendimento obrigatório e integral de pessoas em situação de violência sexual no SUS',
      ],
      resumo:
        'Conjunção carnal, em medicina legal, é a introdução do pênis na vagina; os demais atos são libidinosos. A ruptura do hímen é um indício, mas a falta dela não exclui a relação, porque existe hímen complacente. No infanticídio, a perícia responde a três perguntas: houve vida extrauterina, a morte ocorreu durante ou logo após o parto e a mãe estava sob influência do estado puerperal.',
      secoes: [
        [
          'Hímen e conjunção carnal',
          'O hímen é classificado pela forma do óstio: anular, semilunar, labiado, cribriforme (vários orifícios), septado e imperfurado, entre outros. A ruptura costuma ser completa, chega à borda de inserção na parede vaginal e cicatriza em poucos dias; o entalhe é congênito, regular e não atinge a borda. Hímen complacente permite a conjunção sem romper. Sinais de certeza de conjunção recente: espermatozoide na vagina, gravidez ou proteína própria do sêmen (PSA ou P30). A fosfatase ácida elevada é indício, não certeza.',
          ['Ruptura recente: bordas sangrantes ou com edema. Antiga: bordas cicatrizadas; não dá para datar.', 'Hímen íntegro não prova ausência de conjunção carnal.'],
        ],
        [
          'Exame em crime sexual',
          'O exame deve ser feito o quanto antes, porque o vestígio some: a pesquisa de espermatozoides costuma ser viável até cerca de 72 horas, podendo variar. Coletam-se material vaginal, anal, oral, da pele e das roupas, com cadeia de custódia, além da busca por lesões de defesa. O consentimento da vítima é necessário e a ausência de lesões não afasta o crime: a violência pode ter sido grave ameaça, e no estupro de vulnerável ela nem é exigida.',
          ['Falta de vestígio não absolve: a palavra da vítima, coerente com outras provas, tem especial relevância.', 'O atendimento hospitalar não depende de boletim de ocorrência.'],
        ],
        [
          'Parto e puerpério',
          'O puerpério vai da saída da placenta até a volta do organismo ao estado anterior, em geral de 6 a 8 semanas. Os lóquios são as perdas vaginais desse período: sanguinolentos nos primeiros dias, serossanguinolentos e depois claros. Colo uterino com óstio em fenda transversal sugere parto vaginal anterior; óstio circular, mulher que nunca pariu por via vaginal. Estado puerperal, no Código Penal, é a perturbação psíquica ligada ao parto, que precisa ser verificada no caso concreto.',
          ['Puerpério é um período; estado puerperal é a alteração que influencia a conduta.'],
        ],
        [
          'Infanticídio e docimasias',
          'As docimasias provam que houve respiração. A mais importante é a hidrostática de Galeno: fragmentos do pulmão são postos na água; se flutuam, o pulmão respirou. O resultado pode ser falseado por putrefação (gases) ou por manobras de ressuscitação. A docimasia histológica observa os alvéolos abertos; a gastrointestinal de Breslau procura ar no tubo digestivo; a auricular procura ar no ouvido médio. Sem vida, o fato pode ser crime impossível ou natimorto, não infanticídio.',
          ['Docimasia de Galeno positiva: pulmão flutua, houve respiração.', 'Infanticídio exige dolo; morte por descuido é homicídio culposo.'],
        ],
        [
          'Aborto na medicina legal e no direito',
          'Para a medicina legal e para o Código Penal, aborto é a interrupção da gravidez com morte do produto da concepção em qualquer fase, sem exigência de semanas; a obstetrícia usa o limite de cerca de 22 semanas ou 500 g. Não se pune o aborto feito por médico quando não há outro meio de salvar a gestante ou quando a gravidez resulta de estupro, com consentimento da gestante ou do representante. O STF, na ADPF 54, afastou a tipicidade no caso de feto anencéfalo.',
          ['Aborto natural e acidental não são crime.', 'No aborto em caso de estupro, a lei não exige autorização judicial.'],
        ],
      ],
      tabela: {
        titulo: 'Infanticídio, homicídio e aborto',
        colunas: ['Crime', 'Momento', 'Elemento que decide'],
        linhas: [
          ['Aborto (arts. 124 a 126)', 'Antes do início do parto', 'Morte do produto da concepção'],
          ['Infanticídio (art. 123)', 'Durante o parto ou logo após', 'Mãe sob influência do estado puerperal, com dolo'],
          ['Homicídio (art. 121)', 'Do início do parto em diante', 'Mesma vítima, sem a influência do estado puerperal'],
        ],
      },
      mnemonicos: [
        ['Galeno: BOIOU, RESPIROU', 'Pulmão que flutua contém ar', 'Docimasia hidrostática, prova de vida extrauterina.'],
        ['Entalhe NASCE, ruptura ACONTECE', 'O entalhe é congênito e não chega à borda; a ruptura é traumática e chega', 'Diferenciação himenal.'],
      ],
      dicas: [
        'Desconfie de "sempre" e "nunca" em himenologia: hímen íntegro não exclui, e ruptura não data.',
        'No infanticídio, quem ajuda a mãe sabendo da condição dela responde pelo mesmo crime (art. 30 do CP).',
      ],
      pegadinhas: [
        ['Hímen complacente pode permanecer íntegro após a conjunção.', 'Afirmar que hímen íntegro prova virgindade.'],
        ['A lei penal não fixa semanas para o aborto.', 'Trazer o limite de 22 semanas da obstetrícia para o crime.'],
        ['Putrefação pode fazer o pulmão flutuar sem ter havido respiração.', 'Tratar a docimasia de Galeno como prova absoluta.'],
      ],
      armadilha: 'A banca pode afirmar que o laudo negativo para espermatozoides descarta o estupro. O tempo, o uso de preservativo, a vasectomia ou a prática de outro ato libidinoso explicam o resultado, e o crime se prova por outros meios.',
      exemplo: {
        titulo: 'Recém-nascido encontrado morto',
        cenario: 'Um recém-nascido é achado morto horas após o parto. O corpo está conservado, sem putrefação. Na necropsia, os fragmentos do pulmão flutuam e há ar no estômago.',
        passos: [
          'Pulmão que flutua, sem putrefação que explique gases: houve respiração (Galeno positiva).',
          'Ar no estômago reforça a vida extrauterina (Breslau).',
          'Provada a vida, o fato não é aborto nem natimorto.',
          'Falta apurar a causa da morte, o autor e se havia influência do estado puerperal.',
        ],
        conclusao: 'Há vida extrauterina provada. Se a mãe matou com dolo, durante ou logo após o parto, sob influência do estado puerperal, é infanticídio; sem essa influência, homicídio.',
      },
      quiz: [
        ['A docimasia hidrostática de Galeno serve para verificar:', ['A causa do aborto', 'Se houve respiração', 'O tempo de gravidez', 'A paternidade'], 1, 'Pulmão que respirou contém ar e flutua.'],
        ['Hímen que permite a conjunção carnal sem se romper é chamado de:', ['Cribriforme', 'Imperfurado', 'Complacente', 'Septado'], 2, 'Por isso a integridade não exclui a relação.'],
      ],
    }),
    aula({
      id: 'ml-antropologia-identificacao',
      titulo: 'Antropologia Forense e Identificação: digitais, DNA, ossos e dentes',
      subtitulo: 'Identidade x reconhecimento, sistema de Vucetich, sexo, idade e estatura, identificação criminal',
      disciplina,
      base: [
        'Art. 5º, LVIII, da CF: o civilmente identificado não será submetido a identificação criminal, salvo nas hipóteses previstas em lei',
        'Lei 12.037/2009: identificação criminal, com processo datiloscópico e fotográfico; coleta de perfil genético ampliada pela Lei 15.295/2025',
        'Requisitos do método: unicidade, imutabilidade, perenidade, praticabilidade e classificabilidade',
        'Métodos primários de identificação de vítimas (Interpol): digitais, arcada dentária e DNA',
      ],
      resumo:
        'Identidade é o conjunto de características que torna alguém único; identificação é o processo técnico que a demonstra; reconhecimento é o ato leigo de afirmar que conhece. Na papiloscopia brasileira usa-se o sistema de Vucetich, com quatro tipos fundamentais. Em ossadas, a perícia estima espécie, sexo, idade, estatura e ancestralidade, e a pelve é o melhor osso para o sexo.',
      secoes: [
        [
          'Identidade, identificação e reconhecimento',
          'Identificar exige comparação técnica entre dois registros feitos por método científico, em três fases: fichamento (primeiro registro), verificação (segundo registro) e julgamento (comparação). Reconhecer é apontar por impressão pessoal, sem técnica: o parente que olha o corpo faz reconhecimento. Um método bom precisa ser único (não se repete), imutável (não muda com o tempo), perene (dura toda a vida e resiste após a morte), praticável e classificável.',
          ['Digital preenche todos os requisitos; fotografia e tatuagem não.', 'Gêmeos idênticos têm o mesmo DNA nuclear, mas digitais diferentes.'],
        ],
        [
          'Sistema datiloscópico de Vucetich',
          'Quatro tipos fundamentais: verticilo (dois deltas), presilha externa (delta à esquerda do observador), presilha interna (delta à direita do observador) e arco (sem delta). No polegar usam-se letras: V, E, I, A. Nos demais dedos, números: V = 4, E = 3, I = 2, A = 1. Na fórmula, a mão direita (série) vem no numerador e a esquerda (seção) no denominador; o polegar direito é a fundamental. Cicatriz se anota com X e amputação com 0. Para afirmar a identidade são comparados os pontos característicos (minúcias); a prática brasileira costuma exigir 12 coincidentes e nenhuma divergência.',
          ['VEIA: V-4, E-3, I-2, A-1.', 'As cristas se formam por volta do 6º mês de vida intrauterina e só somem com a putrefação avançada.'],
        ],
        [
          'Sexo, idade e estatura pelos ossos',
          'Sexo: a pelve feminina é mais larga e baixa, com ângulo subpúbico aberto (cerca de 90° ou mais) e incisura isquiática ampla; a masculina é alta e estreita, com ângulo fechado. O crânio masculino tem glabela, arcos superciliares e processos mastoides mais salientes. Idade: nos jovens, dentes, pontos de ossificação e fusão das epífises; nos adultos, sínfise púbica, suturas do crânio e extremidade esternal da quarta costela. Estatura: comprimento dos ossos longos (fêmur e tíbia são os melhores) aplicado a tabelas e fórmulas.',
          ['Ordem de confiança para o sexo: pelve, depois crânio.', 'Suturas cranianas sozinhas são pouco precisas para a idade.'],
        ],
        [
          'DNA e odontologia legal',
          'O DNA nuclear identifica a pessoa por marcadores STR e pode ser extraído de sangue, sêmen, saliva, pelo com raiz, dente e osso. O DNA mitocondrial, herdado só da mãe, serve para material degradado e linhagem materna, mas não individualiza. O cromossomo Y segue a linha paterna. A odontologia legal compara prontuários com restaurações, ausências e radiografias; os dentes resistem ao fogo e à putrefação, por isso são decisivos em desastres e carbonizados.',
          ['Pelo sem raiz: em regra só dá DNA mitocondrial.', 'O perfil genético do banco criminal não pode revelar traços somáticos ou de comportamento, exceto o gênero.'],
        ],
        [
          'Identificação criminal: regra e exceções',
          'Quem apresenta documento civil não é identificado criminalmente, salvo se o documento tiver rasura, indício de falsificação, for insuficiente, conflitante, muito antigo, houver registro de outros nomes ou a identificação for essencial à investigação por despacho judicial. Desde a Lei 15.295/2025, também com o recebimento da denúncia por crime com grave violência contra a pessoa, crime sexual, crimes dos arts. 240 a 241-C do ECA ou organização criminosa armada, e no flagrante desses crimes, com coleta de material para perfil genético.',
          ['A exclusão do perfil genético ocorre na absolvição ou, no caso de condenação, a pedido, 20 anos após o cumprimento da pena.', 'Documentos militares equivalem aos civis para esse fim.'],
        ],
      ],
      tabela: {
        titulo: 'Tipos fundamentais de Vucetich',
        colunas: ['Tipo', 'Deltas', 'Polegar', 'Outros dedos'],
        linhas: [
          ['Verticilo', 'Dois', 'V', '4'],
          ['Presilha externa', 'Um, à esquerda do observador', 'E', '3'],
          ['Presilha interna', 'Um, à direita do observador', 'I', '2'],
          ['Arco', 'Nenhum', 'A', '1'],
        ],
      },
      mnemonicos: [
        ['VEIA 4-3-2-1', 'Verticilo, Externa, Interna e Arco', 'Letras e números do sistema de Vucetich.'],
        ['UIPPC', 'Unicidade, Imutabilidade, Perenidade, Praticabilidade e Classificabilidade', 'Requisitos de um bom método de identificação.'],
      ],
      dicas: [
        'O delta é lido do ponto de vista do observador da impressão, e não do dedo.',
        'Se o corpo está carbonizado, pense primeiro em dentes e depois em DNA de osso.',
      ],
      pegadinhas: [
        ['Reconhecimento é leigo; identificação é técnica.', 'Tratar os dois como sinônimos.'],
        ['Gêmeos univitelinos têm digitais diferentes.', 'Afirmar que têm as mesmas digitais por terem o mesmo DNA.'],
        ['A presilha externa tem o delta à esquerda do observador.', 'Trocar os lados do delta.'],
      ],
      armadilha: 'A questão pergunta o "melhor osso" e muda o objetivo: para o sexo é a pelve; para a estatura, o fêmur; para a idade do adulto, a sínfise púbica e a quarta costela.',
      exemplo: {
        titulo: 'Ossada em terreno baldio',
        cenario: 'É achada uma ossada com pelve larga, ângulo subpúbico aberto, epífises totalmente fundidas e várias restaurações dentárias. Há uma família procurando uma mulher desaparecida.',
        passos: [
          'Pelve larga e ângulo aberto: estimativa de sexo feminino.',
          'Epífises fundidas: adulta.',
          'Restaurações permitem comparar com o prontuário do dentista.',
          'Se não houver prontuário, compara-se o DNA do osso ou do dente com o de parentes.',
        ],
        conclusao: 'As características ósseas orientam a busca; a identificação só é afirmada com digital, arcada dentária ou DNA.',
      },
      quiz: [
        ['Na fórmula datiloscópica, um polegar com dois deltas é representado por:', ['A', 'I', 'E', 'V'], 3, 'Dois deltas caracterizam o verticilo, letra V no polegar.'],
        ['Qual estrutura óssea é a mais segura para estimar o sexo?', ['Fêmur', 'Pelve', 'Clavícula', 'Quarta costela'], 1, 'As diferenças ligadas ao parto fazem da pelve o melhor indicador.'],
        ['O DNA mitocondrial é útil porque:', ['Individualiza melhor que o nuclear', 'Vem apenas do pai', 'Resiste em material degradado e segue a linhagem materna', 'Só existe no sangue'], 2, 'Há muitas cópias por célula e ele é herdado da mãe.'],
      ],
    }),
    aula({
      id: 'ml-toxicologia-pericias-documentos',
      titulo: 'Perícias, Documentos Médico-Legais e Toxicologia',
      subtitulo: 'Corpo de delito, peritos, laudo e auto, vestígio x indício, local de crime, embriaguez e drogas',
      disciplina,
      base: [
        'Art. 158 do CPP: quando a infração deixar vestígios, é indispensável o exame de corpo de delito, direto ou indireto, não o suprindo a confissão',
        'Art. 159 do CPP: um perito oficial com diploma superior; na falta, duas pessoas idôneas com diploma superior',
        'Arts. 158-A a 158-F do CPP: cadeia de custódia em 10 etapas',
        'Art. 182 do CPP: o juiz não fica preso ao laudo e pode aceitá-lo ou rejeitá-lo, no todo ou em parte',
      ],
      resumo:
        'Corpo de delito é o conjunto de vestígios materiais do crime, e não o corpo da vítima. O exame é obrigatório quando há vestígio; se ele sumiu, a prova testemunhal pode suprir a falta (exame indireto), mas a confissão nunca. Nos documentos, relatório é o gênero: ditado ao escrivão é auto; escrito pelo perito é laudo. Na toxicologia, saiba o que cada exame prova.',
      secoes: [
        [
          'Corpo de delito, vestígio, evidência e indício',
          'Vestígio é todo objeto ou material bruto, visível ou latente, constatado ou recolhido, que se relaciona à infração (art. 158-A, § 3º). Depois de analisado e ligado ao fato, a criminalística o chama de evidência. Indício é conceito jurídico: circunstância conhecida e provada que autoriza, por indução, concluir a existência de outra (art. 239 do CPP). Exame direto recai sobre o próprio vestígio; indireto usa prontuário, foto, filmagem ou testemunha. Tem prioridade o exame em crime de violência doméstica contra a mulher ou contra criança, adolescente, idoso ou pessoa com deficiência.',
          ['A confissão não supre o exame de corpo de delito.', 'O exame pode ser feito em qualquer dia e hora (art. 161 do CPP).'],
        ],
        [
          'Peritos e prazos',
          'Em regra basta um perito oficial. Sem perito oficial, atuam duas pessoas idôneas com curso superior, de preferência na área, que prestam compromisso. Ministério Público, assistente, ofendido, querelante e acusado podem formular quesitos e indicar assistente técnico, que atua depois da admissão pelo juiz e da conclusão do exame oficial. O laudo sai em até 10 dias, prorrogável. Havendo divergência entre peritos, cada um expõe suas razões e o juiz nomeia um terceiro; se este divergir de ambos, pode mandar fazer novo exame.',
          ['Súmula 361 do STF (dois peritos) é anterior à reforma de 2008 e não se aplica ao perito oficial.'],
        ],
        [
          'Documentos médico-legais',
          'Notificação: comunicação obrigatória (doença, violência, crime de ação pública de que o médico soube no trabalho). Atestado: declaração simples de um fato médico. Relatório: descrição minuciosa da perícia, com preâmbulo, quesitos, histórico, descrição, discussão, conclusão e respostas; é auto quando ditado ao escrivão e laudo quando redigido pelo perito. Parecer: opinião técnica sobre documento ou dúvida, sem descrição (visum et repertum). Depoimento oral: esclarecimento em audiência. Prontuário é documento clínico, não pericial.',
          ['A descrição é a parte mais importante do laudo.', 'Parecer não tem a parte "descrição".'],
        ],
        [
          'Local de crime e cadeia de custódia',
          'O local pode ser imediato (onde está o corpo ou a maior concentração de vestígios), mediato (arredores) ou relacionado (outro lugar ligado ao fato). É idôneo quando preservado e inidôneo quando alterado. As etapas da custódia são: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte. Quem chega primeiro isola; a coleta é preferencialmente do perito oficial. Entrar em local isolado ou retirar vestígio antes da liberação é fraude processual (art. 158-C, § 2º).',
          ['Sai-se do local pelo mesmo caminho usado na entrada.', 'A equipe deve ficar fora do perímetro isolado até a chegada da perícia.'],
        ],
        [
          'Toxicologia e embriaguez',
          'Veneno é a substância que, em certa quantidade, lesa ou mata. Drogas psicotrópicas se dividem em psicolépticas (deprimem: álcool, barbitúricos, benzodiazepínicos, opioides), psicoanalépticas (estimulam: cocaína, anfetaminas) e psicodislépticas (perturbam: LSD, maconha, mescalina). A embriaguez passa por três fases: excitação, confusão e sono, comparadas ao macaco, ao leão e ao porco. O exame de sangue mede o teor alcoólico; o exame clínico avalia sinais de alteração. O laudo de constatação basta para o flagrante de drogas; o laudo definitivo prova a materialidade na sentença.',
          ['Maconha é classificada como perturbadora, embora possa ter efeito depressor.', 'O álcool é depressor, mesmo que a primeira fase pareça estimulante.'],
        ],
      ],
      tabela: {
        titulo: 'Documentos médico-legais',
        colunas: ['Documento', 'Para que serve', 'Detalhe a guardar'],
        linhas: [
          ['Atestado', 'Afirmar um fato médico', 'Simples, sem compromisso legal; falso é crime (art. 302 do CP)'],
          ['Laudo', 'Descrever a perícia', 'Redigido pelo próprio perito'],
          ['Auto', 'Descrever a perícia', 'Ditado ao escrivão na hora'],
          ['Parecer', 'Responder a uma dúvida técnica', 'Não tem descrição'],
          ['Notificação', 'Comunicar fato à autoridade', 'Compulsória nos casos legais'],
        ],
      },
      mnemonicos: [
        ['LAudo LAvra o perito; AUto AUxilia o escrivão', 'Quem escreve define o nome', 'Diferença entre laudo e auto.'],
        ['LAP', 'Lépticas deprimem, Analépticas aceleram, Dislépticas perturbam', 'Classificação das drogas psicotrópicas.'],
      ],
      dicas: [
        'Quando a alternativa diz que a confissão supre o exame, está errada.',
        'Verifique se a questão fala em perito oficial (um basta) ou não oficial (dois).',
      ],
      pegadinhas: [
        ['A cadeia de custódia começa com a preservação do local.', 'Dizer que começa com a coleta do vestígio.'],
        ['O juiz não está vinculado ao laudo.', 'Afirmar que a conclusão do perito obriga o juiz.'],
        ['A falta do exame direto pode ser suprida por testemunhas quando os vestígios desapareceram.', 'Estender essa suplência à confissão.'],
        ['Prontuário é documento clínico.', 'Chamar de prontuário o laudo do perito legista.'],
      ],
      armadilha: 'Em cadeia de custódia, a banca pode dizer que a coleta é "obrigatoriamente" feita por perito oficial. A lei diz "preferencialmente".',
      exemplo: {
        titulo: 'Vítima que só procurou a delegacia um mês depois',
        cenario: 'A vítima de agressão procura a delegacia 40 dias depois, sem marcas visíveis. Há prontuário do hospital, fotos e duas testemunhas. O autor confessou.',
        passos: [
          'Houve vestígio, então o exame de corpo de delito é indispensável.',
          'As marcas desapareceram: cabe exame indireto, com prontuário, fotos e testemunhas (art. 167 do CPP).',
          'A confissão ajuda no conjunto, mas não substitui o exame.',
        ],
        conclusao: 'Elabora-se laudo indireto. A materialidade fica provada pelos documentos e testemunhos, e não pela confissão isolada.',
      },
      jurisprudencia: ['STJ: a falta de laudo definitivo de drogas pode, em caráter excepcional, ser suprida por laudo de constatação feito por perito oficial, com grau de certeza equivalente (EREsp 1.544.057/RJ).'],
      quiz: [
        ['O documento em que o perito dita suas observações ao escrivão durante o exame chama-se:', ['Laudo', 'Auto', 'Parecer', 'Atestado'], 1, 'Laudo é escrito pelo próprio perito; auto é ditado.'],
        ['Se a infração deixou vestígios, a confissão do acusado:', ['Supre o exame de corpo de delito', 'Supre o exame se feita em juízo', 'Não supre o exame', 'Dispensa perito oficial'], 2, 'Art. 158 do CPP.'],
        ['A cocaína é classificada como droga:', ['Psicoléptica', 'Psicoanaléptica', 'Psicodisléptica', 'Placebo'], 1, 'É estimulante do sistema nervoso central.'],
      ],
    }),
  ],
};
