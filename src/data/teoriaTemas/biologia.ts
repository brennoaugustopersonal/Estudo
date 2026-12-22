import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'biologia';

export const MODULO_BIOLOGIA: ModuloDisciplinaTeoria = {
  id: 'biologia-bombeiros-pericia',
  nome: 'Biologia: Célula, Genética, Fisiologia e Ecologia',
  sigla: 'BIO',
  concursosAlvo: ['cbmma-soldado'],
  descricao:
    'Célula, bioquímica, genética, evolução, corpo humano, seres vivos, ecologia e saúde pública, para Bombeiros, CFO, perícia e professores.',
  topicos: [
    aula({
      id: 'bio-celula-metabolismo-divisao',
      titulo: 'Citologia: Célula, Metabolismo e Divisão Celular',
      subtitulo: 'Procariontes e eucariontes, membrana, organelas, respiração, fotossíntese, mitose e meiose',
      disciplina,
      base: [
        'Teoria celular: todo ser vivo é formado por células, e toda célula vem de outra',
        'DNA, RNA e proteína: replicação, transcrição e tradução',
        'Mitose gera 2 células iguais; meiose gera 4 células com metade dos cromossomos',
      ],
      resumo:
        'Aprenda cada organela pela função e pela frase que a denuncia: digestão é lisossomo, energia é mitocôndria, exportação é complexo golgiense. Depois domine a diferença entre transporte com e sem gasto de energia e entre mitose e meiose.',
      secoes: [
        [
          'Tipos de célula',
          'Procarionte: sem núcleo organizado; o DNA circular fica no nucleoide; tem ribossomos e, em geral, parede de peptidoglicano. São bactérias, cianobactérias e arqueas. Eucarionte: núcleo com envoltório e organelas membranosas. A célula vegetal tem parede de celulose, cloroplasto e grande vacúolo; a animal tem centríolos e lisossomos típicos. Vírus não têm célula: são parasitas intracelulares obrigatórios, com DNA ou RNA e cápsula de proteína.',
          ['Ribossomo existe nos dois tipos de célula.', 'Só procariontes têm nucleoide.'],
        ],
        [
          'Membrana e transporte',
          'Modelo do mosaico fluido: bicamada de fosfolipídios com proteínas. Passivo, sem gasto de ATP: difusão simples (gases), difusão facilitada (glicose, por proteína) e osmose (água, do meio menos para o mais concentrado). Ativo, com gasto: bomba de sódio e potássio, que joga 3 sódios para fora e 2 potássios para dentro. Em massa: fagocitose, pinocitose e exocitose. Hemácia em meio hipotônico incha e estoura; em meio hipertônico, murcha.',
          ['A célula vegetal não estoura em água pura porque tem parede.'],
        ],
        [
          'Organelas',
          'Núcleo: guarda o DNA. Ribossomo: fabrica proteína. Retículo granuloso: proteínas de exportação; não granuloso: lipídios e desintoxicação. Complexo golgiense: modifica, empacota e secreta. Lisossomo: digestão intracelular. Peroxissomo: quebra água oxigenada. Mitocôndria: respiração. Cloroplasto: fotossíntese. Centríolos: divisão, cílios e flagelos. Mitocôndria e cloroplasto têm DNA próprio, sinal de origem em bactérias (endossimbiose).',
          ['O DNA mitocondrial vem da mãe e ajuda a perícia em ossos e fios de cabelo sem raiz.'],
        ],
        [
          'Energia',
          'Respiração aeróbia: glicólise no citosol, ciclo de Krebs na matriz mitocondrial e cadeia respiratória nas cristas, onde o oxigênio é o aceptor final e se forma água. Fermentação não usa oxigênio e rende só 2 ATP: lática, no músculo e em bactérias do iogurte; alcoólica, em leveduras. Fotossíntese: a fase clara, nos tilacoides, quebra a água, libera oxigênio e produz ATP; a fase escura, no estroma, fixa gás carbônico em glicose.',
          ['O oxigênio liberado na fotossíntese vem da água, não do gás carbônico.', 'Monóxido de carbono liga-se à hemoglobina e impede o transporte de oxigênio.'],
        ],
        [
          'Divisão celular',
          'Mitose: prófase, metáfase (cromossomos no meio), anáfase (cromátides se separam) e telófase; serve para crescimento e reparo. Meiose: na primeira divisão separam-se os homólogos (reducional); na segunda, as cromátides (equacional). O crossing-over, na prófase I, mistura genes. Erro de separação gera aneuploidia, como a trissomia do 21. Espermatogênese produz 4 espermatozoides; ovulogênese, 1 óvulo e corpúsculos polares.',
          ['A mulher já nasce com os ovócitos; o homem produz espermatozoides desde a puberdade.'],
        ],
      ],
      tabela: {
        titulo: 'Mitose x meiose',
        colunas: ['Ponto', 'Mitose', 'Meiose'],
        linhas: [
          ['Divisões', 'Uma', 'Duas'],
          ['Células formadas', '2', '4'],
          ['Cromossomos', 'Mesmo número', 'Metade'],
          ['Função', 'Crescimento e reparo', 'Gametas'],
          ['Crossing-over', 'Não', 'Sim'],
        ],
      },
      mnemonicos: [
        ['PROMETA ANA TELEFONAR', 'PROfase, METAfase, ANAfase e TELOfase', 'Ordem das fases da divisão.'],
        ['3 saem, 2 entram', 'Sódio e potássio', 'Bomba com gasto de ATP.'],
      ],
      dicas: [
        'Célula que secreta muito tem complexo golgiense desenvolvido; célula que gasta energia tem muitas mitocôndrias.',
        'Se há gasto de ATP e o transporte vai contra o gradiente, é ativo.',
      ],
      pegadinhas: [
        ['Osmose é passagem de água.', 'Dizer que é passagem de soluto.'],
        ['Eucariontes não têm nucleoide.', 'Afirmar que os dois tipos têm.'],
        ['Planta também respira.', 'Atribuir a ela só a fotossíntese.'],
      ],
      armadilha: 'Meio hipotônico tem menos soluto e mais água. A água entra na célula, e não sai.',
      exemplo: {
        titulo: 'Hemácia na água destilada',
        cenario: 'Gota de sangue é colocada em água destilada e o líquido fica vermelho transparente.',
        passos: [
          'Água destilada: sem soluto, meio hipotônico.',
          'Por osmose, a água entra na hemácia.',
          'Sem parede celular, ela se rompe e libera hemoglobina.',
        ],
        conclusao: 'Houve hemólise. Em soro fisiológico (0,9%), isotônico, a célula se manteria.',
      },
      quiz: [
        ['Organela responsável pela digestão intracelular:', ['Ribossomo', 'Lisossomo', 'Mitocôndria', 'Centríolo'], 1, 'Contém enzimas digestivas.'],
        ['Na fotossíntese, o oxigênio liberado vem:', ['Do gás carbônico', 'Da água', 'Da glicose', 'Da clorofila'], 1, 'Fotólise da água na fase clara.'],
      ],
    }),
    aula({
      id: 'bio-genetica-evolucao',
      titulo: 'Genética e Evolução',
      subtitulo: 'Leis de Mendel, heredogramas, sangue, DNA forense, seleção natural e genética de populações',
      disciplina,
      base: [
        'Primeira lei de Mendel: os alelos se separam nos gametas; segunda lei: pares independentes se distribuem ao acaso',
        'Sistema ABO: alelos múltiplos e codominância; fator Rh: dominância do Rh positivo',
        'Hardy-Weinberg: p + q = 1 e p² + 2pq + q² = 1',
      ],
      resumo:
        'Todo problema se resolve em três passos: descobrir quem é dominante, escrever os genótipos e multiplicar probabilidades. Em heredograma, pais iguais com filho diferente mostram que a característica do filho é recessiva. Evolução é mudança na frequência dos genes, e não esforço do indivíduo.',
      secoes: [
        [
          'Conceitos e primeira lei',
          'Gene é trecho de DNA; alelos são versões dele. Genótipo é a constituição genética; fenótipo, o que se manifesta, com influência do ambiente. Homozigoto tem alelos iguais; heterozigoto, diferentes. Aa com Aa dá 3 dominantes para 1 recessivo (1 AA : 2 Aa : 1 aa). Aa com aa dá metade de cada. Codominância mostra os dois alelos; dominância incompleta dá intermediário.',
          ['Regra do "e": multiplica. Regra do "ou": soma.'],
        ],
        [
          'Segunda lei e ligação',
          'AaBb com AaBb: 9:3:3:1. AaBb com Aabb: calcule cada par em separado e multiplique. Genes no mesmo cromossomo estão ligados e não seguem a segunda lei; o crossing-over gera recombinantes, e a taxa de recombinação indica distância. Número de tipos de gametas: 2 elevado ao número de pares em heterozigose.',
          ['AaBbCc produz 8 tipos de gametas.'],
        ],
        [
          'Heredogramas e herança ligada ao sexo',
          'Quadrado é homem; círculo, mulher; preenchido, afetado. Pais iguais com filho diferente: o traço do filho é recessivo. Se pais afetados têm filha normal, o traço é dominante e autossômico. Recessiva ligada ao X, como daltonismo e hemofilia: mais comum em homens; a mulher afetada tem pai afetado; a mãe afetada passa a todos os filhos homens. Herança do Y: só de pai para filho. Mitocondrial: a mãe passa a todos os filhos.',
          ['Pai não transmite o X ao filho homem.'],
        ],
        [
          'Sangue e DNA',
          'Tipo A tem antígeno A e anticorpo anti-B; B, o contrário; AB tem os dois antígenos e nenhum anticorpo; O não tem antígeno e tem os dois anticorpos. O negativo é doador universal de hemácias; AB positivo, receptor universal. Eritroblastose fetal: mãe Rh negativo, filho Rh positivo, risco a partir da segunda gestação. A replicação é semiconservativa; a transcrição produz RNA no núcleo; a tradução fabrica proteína no ribossomo. O perfil genético compara regiões repetitivas (STR), ampliadas por PCR.',
          ['Gêmeos idênticos têm o mesmo perfil genético de rotina.'],
        ],
        [
          'Evolução',
          'Lamarck: uso e desuso e herança do que se adquiriu. Darwin: há variação, mais descendentes que recursos, e os mais adaptados deixam mais filhos. A teoria sintética acrescenta mutação, recombinação, migração e deriva genética. Homologia: mesma origem, com funções iguais ou não (braço humano e asa de ave). Analogia: mesma função, origem diferente (asa de inseto e de ave). Especiação costuma começar com isolamento geográfico e terminar com isolamento reprodutivo.',
          ['Bactéria não "cria resistência": o antibiótico seleciona as que já resistiam.'],
        ],
      ],
      tabela: {
        titulo: 'Doação de hemácias no sistema ABO',
        colunas: ['Tipo', 'Doa para', 'Recebe de'],
        linhas: [
          ['O', 'A, B, AB e O', 'O'],
          ['A', 'A e AB', 'A e O'],
          ['B', 'B e AB', 'B e O'],
          ['AB', 'AB', 'Todos'],
        ],
      },
      mnemonicos: [
        ['HOMOlogia = HOMEm e morcego, mesma origem', 'Analogia é só função', 'Asa de inseto e de ave são análogas.'],
        ['Iguais com filho diferente: filho recessivo', 'Primeira leitura de qualquer heredograma', 'Os pais são heterozigotos.'],
      ],
      dicas: [
        'Resolva um par de genes de cada vez e multiplique no fim.',
        'Se a doença aparece só em homens de várias gerações, teste primeiro ligação ao X.',
      ],
      pegadinhas: [
        ['Dominante não quer dizer mais frequente.', 'Deduzir que o alelo recessivo é sempre raro.'],
        ['A mutação é aleatória.', 'Dizer que surge porque o ser vivo precisa.'],
        ['Irmão da primeira gestação costuma nascer sem eritroblastose.', 'Afirmar que a doença atinge sempre o primeiro filho.'],
      ],
      armadilha: 'Depois que o casal Aa teve um filho afetado, a chance do próximo continua 1/4: os nascimentos são independentes.',
      exemplo: {
        titulo: 'Probabilidade em dois pares',
        cenario: 'AaBb cruza com Aabb. Qual a chance de um filho aabb?',
        passos: [
          'Aa x Aa: aa = 1/4.',
          'Bb x bb: bb = 1/2.',
          'Regra do "e": 1/4 x 1/2 = 1/8.',
        ],
        conclusao: 'A probabilidade é de 1/8, ou 12,5%.',
      },
      quiz: [
        ['Pais sem a doença têm filha afetada. A herança é:', ['Dominante autossômica', 'Recessiva autossômica', 'Ligada ao Y', 'Mitocondrial'], 1, 'Pais iguais com filha diferente; ligada ao X exigiria pai afetado.'],
        ['Asa de borboleta e asa de ave são órgãos:', ['Homólogos', 'Análogos', 'Vestigiais', 'Idênticos'], 1, 'Mesma função, origens diferentes.'],
      ],
    }),
    aula({
      id: 'bio-corpo-humano-seres-vivos-ecologia',
      titulo: 'Corpo Humano, Seres Vivos, Ecologia e Saúde',
      subtitulo: 'Circulação, respiração, digestão, classificação, animais peçonhentos, doenças e relações ecológicas',
      disciplina,
      base: [
        'Classificação de Lineu: reino, filo, classe, ordem, família, gênero e espécie; três domínios: Archaea, Bacteria e Eukarya',
        'Circulação humana: fechada, dupla e completa',
        'Doenças: por vírus, bactérias, protozoários, vermes e fungos, com formas próprias de prevenção',
      ],
      resumo:
        'Nas provas de Bombeiros, a biologia aparece ligada ao serviço: engasgo, hemorragia, picada de cobra, água-viva, dengue depois da enchente e incêndio florestal. Domine o caminho do sangue e do ar, as enzimas digestivas e quem transmite cada doença.',
      secoes: [
        [
          'Circulação e sangue',
          'Grande circulação: ventrículo esquerdo, aorta, corpo, veias cavas, átrio direito. Pequena: ventrículo direito, artéria pulmonar, pulmões, veias pulmonares, átrio esquerdo. Artéria leva sangue para fora do coração, sob pressão; veia traz de volta e tem válvulas; capilar faz as trocas. A artéria pulmonar leva sangue pobre em oxigênio. Coagulação: plaquetas, protrombina, trombina, fibrinogênio, fibrina, com cálcio e vitamina K. O baço filtra o sangue e destrói hemácias velhas.',
          ['Artéria se define pelo sentido, e não pelo tipo de sangue.'],
        ],
        [
          'Respiração, digestão e excreção',
          'Ar: fossas nasais, faringe, laringe, traqueia, brônquios, bronquíolos e alvéolos, onde ocorre a hematose, por difusão. A epiglote fecha a laringe na deglutição. Digestão: a amilase salivar age no amido, a pepsina do estômago nas proteínas em meio ácido, e o suco pancreático e o intestinal no duodeno. A bile, produzida no fígado e guardada na vesícula, emulsiona gordura e não tem enzima. A absorção ocorre no intestino delgado; a de água, também no grosso. O rim filtra o sangue nos néfrons.',
          ['Lactase quebra a lactose no intestino delgado.', 'Glicogênio fica guardado no fígado e nos músculos.'],
        ],
        [
          'Seres vivos',
          'Nome científico: gênero com inicial maiúscula e espécie com minúscula, em destaque. Plantas: briófitas (sem vasos), pteridófitas (vasos, sem semente), gimnospermas (semente nua) e angiospermas (flor e fruto). Animais: poríferos, cnidários, platelmintos, nematelmintos, anelídeos, moluscos, artrópodes, equinodermos e cordados. Peixes ósseos, anfíbios e répteis dependem do calor externo; aves e mamíferos regulam a temperatura.',
          ['Fungo não é planta: tem quitina e se alimenta por absorção.'],
        ],
        [
          'Animais peçonhentos',
          'Peçonhento injeta a toxina; venenoso só a carrega. Jararaca: dor, inchaço e sangramento; é a mais comum. Cascavel: pouca dor local, visão turva, urina escura e insuficiência renal. Coral-verdadeira: paralisia e parada respiratória. Surucucu: parecida com a jararaca, na mata. Conduta: afastar da cobra, acalmar, lavar com água e sabão, manter o membro elevado e levar ao hospital para o soro. Não fazer torniquete, corte ou sucção. Água-viva: lavar com água do mar e vinagre, nunca com água doce.',
          ['A fosseta loreal indica serpente peçonhenta, com exceção da coral.', 'Soro trata; vacina previne.'],
        ],
        [
          'Doenças e ecologia',
          'Aedes aegypti transmite dengue, zika, chikungunya e febre amarela urbana. Leptospirose: bactéria da urina do rato, em enchente. Tétano: bactéria do solo em ferimento. Malária: protozoário, mosquito-prego. Doença de Chagas: protozoário, barbeiro. Ecologia: produtor, consumidor e decompositor; a energia diminui a cada nível e não volta, a matéria circula. Relações: mutualismo e comensalismo; predação, parasitismo e competição. Sucessão: pioneiras, intermediárias e clímax. Bioacumulação concentra mercúrio no topo da cadeia.',
          ['Líquen é mutualismo entre fungo e alga ou cianobactéria.'],
        ],
      ],
      tabela: {
        titulo: 'Acidentes com serpentes',
        colunas: ['Serpente', 'Sinal que marca', 'Soro'],
        linhas: [
          ['Jararaca', 'Inchaço e sangramento', 'Antibotrópico'],
          ['Cascavel', 'Visão turva e urina escura', 'Anticrotálico'],
          ['Coral-verdadeira', 'Paralisia', 'Antielapídico'],
          ['Surucucu', 'Inchaço, diarreia e queda de pressão', 'Antibotrópico-laquético'],
        ],
      },
      mnemonicos: [
        ['ReFiCOFaGE', 'REino, FIlo, Classe, Ordem, FAmília, Gênero e Espécie', 'Do grupo maior ao menor.'],
        ['Artéria Afasta, Veia Volta', 'Sentido do sangue em relação ao coração', 'Resolve a pegadinha da artéria pulmonar.'],
      ],
      dicas: [
        'Vetor, agente e forma de prevenção: as três colunas de qualquer questão de doença.',
        'Engasgo em adulto consciente: tapas nas costas e compressões abdominais.',
      ],
      pegadinhas: [
        ['A artéria pulmonar transporta sangue venoso.', 'Dizer que toda artéria leva sangue rico em oxigênio.'],
        ['A bile não tem enzima.', 'Afirmar que digere gordura quimicamente.'],
        ['Antibiótico não mata vírus.', 'Indicá-lo contra gripe ou dengue.'],
      ],
      armadilha: 'Em picada de cobra, torniquete e corte pioram a lesão. A alternativa que parece mais "ativa" costuma ser a errada.',
      exemplo: {
        titulo: 'Pós-enchente',
        cenario: 'Dez dias depois de uma enchente, um voluntário tem febre alta, dor forte na panturrilha e pele amarelada.',
        passos: [
          'Contato com água de enchente: risco de urina de rato.',
          'Dor na panturrilha e icterícia são sinais típicos.',
          'Agente: bactéria Leptospira.',
        ],
        conclusao: 'Suspeita de leptospirose: encaminhar ao serviço de saúde. Prevenção: botas, luvas e controle de roedores.',
      },
      quiz: [
        ['A hematose ocorre:', ['Nos brônquios', 'Nos alvéolos', 'Na traqueia', 'No coração'], 1, 'Troca de gases por difusão.'],
        ['Órgão que destrói hemácias velhas:', ['Pâncreas', 'Baço', 'Rim', 'Vesícula'], 1, 'Também participa da defesa.'],
      ],
    }),
  ],
};
