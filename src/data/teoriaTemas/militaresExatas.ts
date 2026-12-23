import { aula } from './construtor';

/** Matemática, Física e Química dos editais de Bombeiros, CFO, ESA, EEAR e EsPCEx que faltavam no acervo. */
export const AULA_MAT_BASICA = aula({
  id: 'mat-basica-numeros-equacoes',
  titulo: 'Matemática Básica: Números, Frações, MMC, MDC, Potências e Equações',
  subtitulo: 'A base que aparece em quase todo edital militar, com método curto para cada tipo de conta',
  disciplina: 'matematica-militar',
  base: ['Conjuntos numéricos e operações', 'Divisibilidade, MMC e MDC', 'Potenciação, radiciação e equações do 1º e do 2º grau', 'Sistema métrico decimal'],
  resumo:
    'A prova básica não pede truque: pede rapidez e sinal correto. Identifique o tipo de problema antes de calcular: “ao mesmo tempo de novo” é MMC, “maior pedaço igual” é MDC, “quantos de cada” é sistema de equações.',
  secoes: [
    [
      'Números, frações e decimais',
      'Naturais e inteiros não têm parte decimal; racionais podem ser escritos como fração, incluindo as dízimas periódicas; irracionais, como √2 e π, não podem. Para somar frações, iguale os denominadores pelo MMC. Para multiplicar, multiplique em linha. Para dividir, multiplique pela segunda fração invertida. Fração de um valor é multiplicação: três quintos de 200 é 200 × 3 ÷ 5 = 120. Na dízima simples, o período vai sobre tantos noves quantos forem seus algarismos: 0,333… = 3/9 = 1/3.',
      ['Dízima periódica é número racional.'],
    ],
    [
      'Divisibilidade, MMC e MDC',
      'Por 2: termina em par. Por 3: a soma dos algarismos é múltipla de 3. Por 4: os dois últimos algarismos formam múltiplo de 4. Por 5: termina em 0 ou 5. Por 9: soma múltipla de 9. No MMC, tome todos os fatores primos com o maior expoente; no MDC, só os comuns com o menor. O produto dos dois números é igual ao produto do MMC pelo MDC. Viaturas que saem juntas a cada 12 e 18 minutos voltam a coincidir em 36 minutos.',
      ['MMC: reencontro. MDC: divisão em partes iguais do maior tamanho.'],
    ],
    [
      'Potências e raízes',
      'Potências de mesma base: na multiplicação, some os expoentes; na divisão, subtraia; na potência de potência, multiplique. Expoente zero dá 1, com base diferente de zero. Expoente negativo inverte a base: 2⁻³ = 1/8. Expoente fracionário é raiz: 8^(2/3) é a raiz cúbica de 8 ao quadrado, igual a 4. Cuidado com o sinal: −3² = −9, mas (−3)² = 9. A raiz quadrada de uma soma não é a soma das raízes: √(9 + 16) = 5, e não 7.',
      ['O parêntese decide o sinal da potência.'],
    ],
    [
      'Equações e sistemas',
      'No 1º grau, isole a incógnita fazendo a mesma operação nos dois lados. No 2º grau, ax² + bx + c = 0, calcule Δ = b² − 4ac: positivo dá duas raízes reais; zero, uma raiz dupla; negativo, nenhuma raiz real. A soma das raízes é −b/a e o produto é c/a, o que resolve muita questão sem Bhaskara. Em sistemas, some ou substitua. Em problema de texto, escreva o que cada letra representa antes de montar.',
      ['Soma = −b/a. Produto = c/a.'],
    ],
    [
      'Unidades de medida',
      'Cada degrau de comprimento vale 10; de área, 100; de volume, 1.000. Um metro cúbico tem 1.000 litros e um decímetro cúbico tem 1 litro. Um hectare tem 10.000 m². Uma hora tem 3.600 segundos: 1,5 h é 1 h 30 min, e não 1 h 50 min. Para passar de km/h a m/s, divida por 3,6; no caminho inverso, multiplique.',
      ['1 m³ = 1.000 L; 1 ha = 10.000 m².'],
    ],
  ],
  tabela: {
    titulo: 'Que conta o enunciado pede',
    colunas: ['Texto do problema', 'Ferramenta', 'Exemplo'],
    linhas: [
      ['Quando coincidem de novo', 'MMC', '12 e 18 → 36'],
      ['Maior grupo ou pedaço igual', 'MDC', '48 e 36 → 12'],
      ['Total de cabeças e de pés', 'Sistema do 1º grau', 'x + y e 2x + 4y'],
      ['Área com lados em função de x', 'Equação do 2º grau', 'x(x + 3) = 40 → x = 5'],
    ],
  },
  mnemonicos: [
    ['MMC = maior expoente, MDC = menor', 'MMC pega TUDO; MDC pega só o COMUM', 'Use depois de fatorar os números.'],
    ['K H D M D C M', 'Quilômetro, hectômetro, decâmetro, metro, decímetro, centímetro, milímetro', 'Escada de conversão: um degrau por casa.'],
  ],
  dicas: ['Teste as alternativas na equação quando os números forem pequenos.', 'Confira a unidade da resposta antes de marcar.'],
  pegadinhas: [
    ['−2⁴ = −16.', 'Marcar 16 por esquecer que o sinal está fora da potência.'],
    ['1 m² = 10.000 cm².', 'Usar 100, que é a relação de comprimento.'],
    ['Δ = 0 dá uma raiz real dupla.', 'Dizer que não há raiz real.'],
  ],
  armadilha: 'O problema dá a velocidade em km/h e o tempo em minutos. Quem não converte acha uma alternativa que existe entre as opções.',
  exemplo: {
    titulo: 'Kits de primeiros socorros',
    cenario: 'O quartel tem 120 ataduras e 84 pares de luvas e quer montar o maior número de kits iguais, sem sobra.',
    passos: ['“Maior número de kits iguais” pede MDC.', '120 = 2³·3·5 e 84 = 2²·3·7.', 'MDC = 2²·3 = 12.', 'Cada kit leva 10 ataduras e 7 pares de luvas.'],
    conclusao: 'São 12 kits.',
  },
  quiz: [
    ['Dois alarmes tocam juntos agora, um a cada 20 min e outro a cada 30 min. Quando tocam juntos de novo?', ['50 min', '60 min', '90 min', '600 min'], 1, 'MMC de 20 e 30 é 60.'],
    ['Quais são as raízes de x² − 5x + 6 = 0?', ['1 e 6', '2 e 3', '−2 e −3', '5 e 6'], 1, 'Soma 5 e produto 6: 2 e 3.'],
  ],
});

export const AULA_MAT_POLINOMIOS = aula({
  id: 'mat-polinomios-complexos-analitica',
  titulo: 'Polinômios, Números Complexos e Geometria Analítica',
  subtitulo: 'Teorema do resto, Girard, forma algébrica, reta, circunferência e cônicas para CFO, EsPCEx e EEAR',
  disciplina: 'matematica-militar',
  base: ['Polinômios e equações algébricas', 'Números complexos na forma algébrica e trigonométrica', 'Ponto, reta, circunferência e cônicas'],
  resumo:
    'São três assuntos de ensino médio com alto retorno em prova de oficial, porque se apoiam em poucas fórmulas. Saiba o teorema do resto, as relações de Girard, o ciclo das potências de i e a leitura de centro e raio de uma circunferência.',
  secoes: [
    [
      'Polinômios',
      'O valor P(a) é o que se obtém trocando x por a. O resto da divisão de P(x) por (x − a) é P(a). Se o resto é zero, P é divisível por (x − a) e a é raiz. Um polinômio de grau n tem n raízes complexas, contadas com repetição. Se os coeficientes são reais e a + bi é raiz, a − bi também é. Por isso, todo polinômio real de grau ímpar tem ao menos uma raiz real. O dispositivo de Briot-Ruffini divide por (x − a) usando só os coeficientes; se faltar um termo, escreva zero.',
      ['Resto da divisão por (x − a) = P(a).', 'Soma dos coeficientes = P(1).'],
    ],
    [
      'Relações de Girard',
      'Em ax³ + bx² + cx + d = 0, a soma das raízes é −b/a, a soma dos produtos dois a dois é c/a e o produto é −d/a. Os sinais alternam. Para achar uma raiz racional, teste os divisores de d sobre os divisores de a. Em x³ − 6x² + 11x − 6 = 0, x = 1 funciona; a divisão deixa x² − 5x + 6, com raízes 2 e 3.',
      ['No grau 3, o produto das raízes é −d/a.'],
    ],
    [
      'Números complexos',
      'z = a + bi, com i² = −1. As potências de i repetem de quatro em quatro: 1, i, −1, −i. Divida o expoente por 4 e use o resto. O conjugado é a − bi. O módulo é √(a² + b²). Para dividir, multiplique numerador e denominador pelo conjugado do denominador. Na forma trigonométrica, z = ρ(cos θ + i sen θ): na multiplicação, multiplicam-se módulos e somam-se argumentos; na potência n, eleva-se o módulo e multiplica-se o argumento por n.',
      ['i¹⁰³: 103 dividido por 4 deixa resto 3, logo −i.'],
    ],
    [
      'Ponto e reta',
      'A distância entre dois pontos vem de Pitágoras: √[(x₂ − x₁)² + (y₂ − y₁)²]. O ponto médio é a média das coordenadas. O coeficiente angular é m = Δy/Δx, igual à tangente do ângulo com o eixo x. A reta é y − y₀ = m(x − x₀). Paralelas têm o mesmo m; perpendiculares têm produto −1. A distância do ponto (x₀, y₀) à reta ax + by + c = 0 é |ax₀ + by₀ + c| dividido por √(a² + b²). Três pontos são colineares quando o determinante formado por eles é zero.',
      ['Perpendiculares: m₁ · m₂ = −1.'],
    ],
    [
      'Circunferência e cônicas',
      'Circunferência de centro (a, b) e raio r: (x − a)² + (y − b)² = r². Na forma geral x² + y² − 2ax − 2by + k = 0, metade do coeficiente de x com o sinal trocado dá a, e r² = a² + b² − k. Elipse tem soma de termos: x²/a² + y²/b² = 1, com c² = a² − b² e excentricidade menor que 1. Hipérbole tem diferença e c² = a² + b², com excentricidade maior que 1. Parábola tem só uma variável ao quadrado.',
      ['Soma: elipse. Diferença: hipérbole. Um só quadrado: parábola.'],
    ],
  ],
  tabela: {
    titulo: 'Reconhecendo a curva',
    colunas: ['Equação', 'Curva', 'Dado imediato'],
    linhas: [
      ['x² + y² = 25', 'Circunferência', 'Centro (0, 0) e raio 5'],
      ['x²/25 + y²/9 = 1', 'Elipse', 'a = 5, b = 3, c = 4'],
      ['x²/9 − y²/16 = 1', 'Hipérbole', 'a = 3, b = 4, c = 5'],
      ['y² = 8x', 'Parábola', 'Foco (2, 0)'],
    ],
  },
  mnemonicos: [
    ['1, i, −1, −i', 'Ciclo das potências de i para resto 0, 1, 2 e 3', 'Divida o expoente por 4 e leia o resto.'],
    ['Girard: menos, mais, menos', 'Sinais de −b/a, c/a e −d/a', 'Comece sempre pelo sinal negativo.'],
  ],
  dicas: ['Se a questão pede só soma ou produto das raízes, não resolva a equação.', 'Complete quadrados para achar centro e raio.'],
  pegadinhas: [
    ['O módulo de 3 − 4i é 5.', 'Responder −1, somando as partes.'],
    ['Em x² + y² − 6x + 4y − 3 = 0 o centro é (3, −2).', 'Trocar os sinais e marcar (−3, 2).'],
    ['Complexas vêm aos pares se os coeficientes são reais.', 'Aplicar a regra a polinômio com coeficiente não real.'],
  ],
  armadilha: 'Usar r no lugar de r²: em (x − 1)² + y² = 16, o raio é 4.',
  exemplo: {
    titulo: 'Resto sem dividir',
    cenario: 'Pede-se k para que P(x) = x³ − 2x² + kx + 4 seja divisível por x − 2.',
    passos: ['Divisível significa P(2) = 0.', '8 − 8 + 2k + 4 = 0.', '2k = −4.'],
    conclusao: 'k = −2.',
  },
  quiz: [
    ['Qual é o resto de x³ − 2x + 5 por x − 2?', ['5', '7', '9', '13'], 2, 'P(2) = 8 − 4 + 5 = 9.'],
    ['Qual é o raio de x² + y² − 4x − 5 = 0?', ['2', '3', '5', '9'], 1, 'Centro (2, 0) e r² = 4 + 5 = 9, logo r = 3.'],
  ],
});

export const AULA_FIS_OPTICA = aula({
  id: 'fis-optica-ondas',
  titulo: 'Óptica, Ondas, Som e Movimento Harmônico',
  subtitulo: 'Espelhos, refração, lentes, equação das ondas, qualidades do som, Doppler e pêndulo',
  disciplina: 'fisica-militar',
  base: ['Óptica geométrica', 'Ondulatória: v = λf', 'Acústica e movimento harmônico simples'],
  resumo:
    'As questões se dividem em duas: descrever imagem (real ou virtual, maior ou menor) e calcular com v = λ·f. Lembre que a frequência não muda quando a onda passa de um meio para outro.',
  secoes: [
    [
      'Reflexão e espelhos',
      'O ângulo de incidência é igual ao de reflexão, medidos em relação à normal. O espelho plano forma imagem virtual, direita, do mesmo tamanho e simétrica. O espelho convexo sempre forma imagem virtual, direita e menor, com campo de visão maior; por isso é usado em retrovisores e corredores. O côncavo depende da posição: objeto além do foco dá imagem real e invertida; entre o foco e o espelho, virtual, direita e maior, como no espelho de maquiagem. A distância focal é metade do raio.',
      ['Convexo: imagem sempre virtual, direita e menor.'],
    ],
    [
      'Refração e lentes',
      'O índice de refração é n = c/v. Pela lei de Snell, n₁·sen i = n₂·sen r. Ao entrar em meio mais refringente, a luz perde velocidade e se aproxima da normal. A reflexão total ocorre só do meio mais refringente para o menos, acima do ângulo limite; é o princípio da fibra óptica. Lente convergente, no ar, é a de bordas finas; divergente, a de bordas grossas. Miopia se corrige com lente divergente; hipermetropia, com convergente. Equação: 1/f = 1/p + 1/p′.',
      ['Miopia: divergente. Hipermetropia: convergente.'],
    ],
    [
      'Ondas',
      'Onda transporta energia sem transportar matéria. Mecânica precisa de meio, como o som; eletromagnética se propaga no vácuo, como luz e rádio. Transversal vibra perpendicularmente à propagação; longitudinal, na mesma direção. A equação é v = λ·f, e o período é T = 1/f. A frequência depende da fonte e a velocidade depende do meio. Se a onda muda de meio, muda o comprimento de onda e a frequência fica igual.',
      ['Mudou de meio: muda v e λ, não muda f.'],
    ],
    [
      'Som e efeito Doppler',
      'O som no ar tem cerca de 340 m/s e é mais rápido nos sólidos do que nos gases. Altura é ligada à frequência: som agudo tem frequência alta. Intensidade é ligada à amplitude: som forte ou fraco. Timbre distingue fontes com a mesma nota. No efeito Doppler, a aproximação entre fonte e observador aumenta a frequência ouvida, e o afastamento diminui: a sirene parece mais aguda ao chegar e mais grave ao partir. Eco exige diferença de pelo menos 0,1 s, o que no ar corresponde a obstáculo a cerca de 17 m.',
      ['Som alto, em Física, é som agudo.'],
    ],
    [
      'Movimento harmônico simples',
      'No pêndulo simples de pequena amplitude, T = 2π√(L/g): o período cresce com o comprimento e não depende da massa. No sistema massa-mola, T = 2π√(m/k). No ponto central, a velocidade é máxima e a aceleração é zero; nos extremos, a velocidade é zero e a aceleração é máxima. Quadruplicar o comprimento do pêndulo dobra o período.',
      ['Pêndulo: a massa não altera o período.'],
    ],
  ],
  tabela: {
    titulo: 'Imagens nos espelhos e lentes',
    colunas: ['Instrumento', 'Posição do objeto', 'Imagem'],
    linhas: [
      ['Espelho plano', 'Qualquer', 'Virtual, direita, igual'],
      ['Espelho convexo', 'Qualquer', 'Virtual, direita, menor'],
      ['Espelho côncavo', 'Entre foco e vértice', 'Virtual, direita, maior'],
      ['Lente convergente', 'Além do foco', 'Real e invertida'],
      ['Lente divergente', 'Qualquer', 'Virtual, direita, menor'],
    ],
  },
  mnemonicos: [
    ['VDM', 'Virtual, Direita e Menor', 'Vale para espelho convexo e lente divergente.'],
    ['ALTURA-FREQUÊNCIA, VOLUME-AMPLITUDE', 'Agudo tem frequência alta; forte tem amplitude grande', 'Evita trocar altura por intensidade.'],
  ],
  dicas: ['Som alto no enunciado de Física quer dizer agudo.', 'Em v = λf, passe tudo para metros e hertz.'],
  pegadinhas: [
    ['A frequência não muda na refração.', 'Dizer que muda junto com a velocidade.'],
    ['O som não se propaga no vácuo.', 'Tratar o som como onda eletromagnética.'],
    ['Dobrar a massa do pêndulo não altera o período.', 'Dobrar também o período.'],
  ],
  armadilha: 'Chamar som intenso de som alto: em Física, alto é agudo.',
  exemplo: {
    titulo: 'Sirene da viatura',
    cenario: 'A sirene emite 680 Hz e o som viaja a 340 m/s. Pede-se o comprimento de onda.',
    passos: ['v = λ·f.', 'λ = 340 ÷ 680.'],
    conclusao: 'λ = 0,5 m. Para quem está na frente da viatura em movimento, a frequência ouvida é maior que 680 Hz.',
  },
  quiz: [
    ['Qual espelho amplia o campo de visão e reduz a imagem?', ['Plano', 'Côncavo', 'Convexo', 'Parabólico côncavo'], 2, 'O convexo forma imagem virtual, direita e menor.'],
    ['Uma onda de 2 m vibra a 5 Hz. Qual a velocidade?', ['2,5 m/s', '7 m/s', '10 m/s', '0,4 m/s'], 2, 'v = 2 × 5 = 10 m/s.'],
  ],
});

export const AULA_FIS_ELETROMAGNETISMO = aula({
  id: 'fis-eletromagnetismo',
  titulo: 'Eletrostática, Magnetismo e Indução',
  subtitulo: 'Carga, eletrização, campo, potencial, força magnética, Faraday, Lenz e transformadores',
  disciplina: 'fisica-militar',
  base: ['Lei de Coulomb', 'Campo e potencial elétrico', 'Campo magnético, força de Lorentz e lei de Faraday-Lenz'],
  resumo:
    'Comece pela proporção: a força elétrica cai com o quadrado da distância; o potencial cai só com a distância. No magnetismo, a força age apenas sobre carga em movimento, e corrente induzida só aparece quando o fluxo varia.',
  secoes: [
    [
      'Carga e eletrização',
      'Carga é múltipla da elementar, 1,6 × 10⁻¹⁹ C. Corpo positivo perdeu elétrons; negativo ganhou. No atrito, os corpos ficam com cargas opostas. No contato entre condutores, ficam com cargas de mesmo sinal, e, se forem esferas idênticas, dividem a carga total igualmente. Na indução com aterramento, o corpo fica com carga oposta à do indutor. Quem se move é o elétron, nunca o próton.',
      ['Atrito e indução: sinais opostos. Contato: mesmo sinal.'],
    ],
    [
      'Força, campo e potencial',
      'Coulomb: F = k·|Q₁·Q₂|/d². Dobrar a distância divide a força por 4. O campo é E = F/q e, para carga puntiforme, E = k·|Q|/d²; sai da carga positiva e entra na negativa. O potencial é V = k·Q/d, grandeza escalar com sinal. O trabalho para levar uma carga entre dois pontos é q·(V_A − V_B). No interior de condutor em equilíbrio, o campo é zero e o potencial é constante. Isso explica a proteção do carro atingido por raio, a gaiola de Faraday. O capacitor guarda carga: C = Q/U, e a energia armazenada é C·U²/2. Em paralelo, as capacitâncias se somam, ao contrário do que ocorre com resistores.',
      ['Dentro do condutor em equilíbrio: campo zero, potencial constante.'],
    ],
    [
      'Magnetismo',
      'Polos iguais se repelem, e não existe polo isolado: ímã quebrado vira dois ímãs. Corrente elétrica cria campo magnético, como mostrou Oersted. Em fio longo, o campo é proporcional à corrente e inverso à distância; o sentido sai da regra da mão direita, com o polegar na corrente. Fios paralelos com correntes no mesmo sentido se atraem; em sentidos opostos, se repelem. A força sobre carga em movimento é F = q·v·B·sen θ: é zero se a carga estiver parada ou se mover paralela ao campo. Ela é perpendicular à velocidade, por isso muda a direção e não o módulo. Perpendicular ao campo, a carga descreve círculo de raio mv/(qB).',
      ['Força magnética não realiza trabalho.'],
    ],
    [
      'Indução eletromagnética',
      'Faraday: a variação do fluxo magnético cria força eletromotriz. O fluxo é Φ = B·A·cos θ. Lenz: a corrente induzida se opõe à variação que a causou. É o princípio do gerador, que transforma energia mecânica em elétrica; o motor faz o inverso. O transformador só funciona com corrente alternada, e a relação é U₁/U₂ = N₁/N₂. Transmite-se energia em alta tensão porque a corrente cai e as perdas por calor diminuem.',
      ['Transformador não funciona com corrente contínua constante.'],
    ],
  ],
  tabela: {
    titulo: 'Como cada grandeza varia',
    colunas: ['Grandeza', 'Depende da distância', 'Se a distância dobra'],
    linhas: [
      ['Força elétrica', '1/d²', 'Cai a 1/4'],
      ['Campo de carga puntiforme', '1/d²', 'Cai a 1/4'],
      ['Potencial', '1/d', 'Cai à metade'],
      ['Campo magnético de fio longo', '1/d', 'Cai à metade'],
    ],
  },
  mnemonicos: [
    ['FE ao quadrado, V não', 'Força e campo Elétrico caem com d²; potencial (V) cai com d', 'Resolva questões de proporção em segundos.'],
    ['Lenz é do contra', 'A corrente induzida se opõe à variação do fluxo', 'Se o ímã se aproxima, a espira o repele.'],
  ],
  dicas: ['Em proporções, não use a constante k: compare antes e depois.', 'Carga parada em campo magnético: força zero.'],
  pegadinhas: [
    ['Ímã partido tem dois polos em cada pedaço.', 'Dizer que se separa o norte do sul.'],
    ['Só a variação do fluxo induz corrente.', 'Afirmar que ímã parado dentro da espira gera corrente.'],
    ['Quem se move na eletrização é o elétron.', 'Dizer que o corpo positivo ganhou prótons.'],
  ],
  armadilha: 'Dobrar as duas cargas e a distância: a força fica igual, porque 4 ÷ 4 = 1.',
  exemplo: {
    titulo: 'Esferas idênticas',
    cenario: 'Duas esferas condutoras idênticas têm +6 µC e −2 µC. São encostadas e separadas.',
    passos: ['Carga total: +4 µC.', 'Como são idênticas, cada uma fica com metade.'],
    conclusao: 'Cada esfera fica com +2 µC, e agora elas se repelem.',
  },
  quiz: [
    ['Se a distância entre duas cargas triplica, a força fica:', ['3 vezes menor', '6 vezes menor', '9 vezes menor', 'igual'], 2, 'A força varia com o inverso do quadrado: 3² = 9.'],
    ['Um transformador tem 100 espiras no primário e 20 no secundário. Com 220 V na entrada, a saída é:', ['11 V', '44 V', '110 V', '1.100 V'], 1, '220 × 20 ÷ 100 = 44 V.'],
  ],
});

export const AULA_QUI_ATOMISTICA = aula({
  id: 'qui-atomistica-tabela-ligacoes',
  titulo: 'Átomo, Tabela Periódica, Ligações Químicas e Radioatividade',
  subtitulo: 'Modelos atômicos, isótopos, distribuição eletrônica, propriedades periódicas, ligações, forças e meia-vida',
  disciplina: 'quimica-militar',
  base: ['Modelos de Dalton, Thomson, Rutherford e Bohr', 'Tabela periódica', 'Ligações químicas e forças intermoleculares', 'Emissões alfa, beta e gama'],
  resumo:
    'Tudo parte do número atômico: ele define o elemento, a distribuição dos elétrons, a posição na tabela e o tipo de ligação. A radioatividade entra na prova pelo cálculo da meia-vida e pelo poder de penetração das emissões.',
  secoes: [
    [
      'Modelos e partículas',
      'Dalton: esfera maciça e indivisível. Thomson: carga positiva com elétrons incrustados, o pudim de passas. Rutherford: núcleo pequeno, denso e positivo, com elétrons ao redor. Bohr: elétrons em níveis de energia; ao voltar para um nível interno, emitem luz. O número atômico Z é o de prótons. O de massa é A = Z + n. Em átomo neutro, elétrons = Z. Cátion perdeu elétrons; ânion ganhou. O sódio Na⁺, com Z = 11, tem 10 elétrons.',
      ['Íon muda o número de elétrons, nunca o de prótons.'],
    ],
    [
      'Isótopos e semelhantes',
      'Isótopos têm o mesmo Z e massas diferentes, como carbono-12 e carbono-14. Isóbaros têm o mesmo A. Isótonos têm o mesmo número de nêutrons. Isoeletrônicos têm o mesmo número de elétrons. A distribuição segue o diagrama de Pauling: 1s², 2s² 2p⁶, 3s² 3p⁶, 4s² 3d¹⁰ e assim por diante. A camada mais externa define as propriedades químicas.',
      ['IsótoPos: Prótons. IsóbAros: A. IsótoNos: Nêutrons.'],
    ],
    [
      'Tabela periódica',
      'Período é a linha e indica o número de camadas; grupo é a coluna e reúne propriedades parecidas. Grupo 1: metais alcalinos; 2: alcalinoterrosos; 17: halogênios; 18: gases nobres. O raio atômico cresce para baixo e para a esquerda. Energia de ionização, eletronegatividade e afinidade eletrônica crescem, em geral, para cima e para a direita. O flúor é o mais eletronegativo.',
      ['Raio e eletronegatividade variam em sentidos opostos.'],
    ],
    [
      'Ligações e forças',
      'Iônica: transferência de elétrons entre metal e ametal; forma sólidos de alto ponto de fusão que conduzem corrente fundidos ou dissolvidos. Covalente: compartilhamento entre ametais; pode ser polar ou apolar. Metálica: elétrons livres, o que explica condução e maleabilidade. Entre moléculas atuam forças mais fracas: dispersão de London, dipolo-dipolo e ligação de hidrogênio, a mais intensa, quando H se liga a F, O ou N. Por isso a água ferve a temperatura alta para seu tamanho. Semelhante dissolve semelhante: gasolina, apolar, não se mistura com água, e boia.',
      ['Sólido iônico não conduz corrente no estado sólido.'],
    ],
    [
      'Radioatividade',
      'Alfa tem 2 prótons e 2 nêutrons, muita massa e pouca penetração: uma folha de papel a barra. Beta é um elétron saído do núcleo, com penetração média. Gama é onda eletromagnética, sem massa, barrada por chumbo ou concreto espesso. Na emissão alfa, Z cai 2 e A cai 4; na beta, Z sobe 1 e A não muda. Meia-vida é o tempo para a massa cair à metade: após n meias-vidas, resta m₀/2ⁿ. Fissão divide núcleo pesado; fusão une núcleos leves. O acidente de Goiânia, em 1987, envolveu césio-137. Na emergência, reduza o tempo de exposição, aumente a distância e use blindagem.',
      ['Contaminação é ter o material no corpo; irradiação é receber a energia.'],
    ],
  ],
  tabela: {
    titulo: 'Emissões radioativas',
    colunas: ['Emissão', 'Carga', 'Barreira', 'Efeito no núcleo'],
    linhas: [
      ['Alfa', '+2', 'Papel', 'Z − 2; A − 4'],
      ['Beta', '−1', 'Chapa fina de alumínio', 'Z + 1; A igual'],
      ['Gama', '0', 'Chumbo ou concreto espesso', 'Não altera Z nem A'],
    ],
  },
  mnemonicos: [
    ['FON', 'Flúor, Oxigênio e Nitrogênio', 'Hidrogênio ligado a um deles faz ligação de hidrogênio.'],
    ['TDB', 'Tempo menor, Distância maior, Blindagem adequada', 'Proteção radiológica básica na ocorrência.'],
  ],
  dicas: ['Desenhe setas na tabela: raio desce para a esquerda; o resto sobe para a direita.', 'Conte as meias-vidas dividindo o tempo total pelo tempo de uma.'],
  pegadinhas: [
    ['Isótopos têm o mesmo número de prótons.', 'Trocar por mesmo número de massa.'],
    ['Na emissão beta, a massa não muda.', 'Diminuir A em 1.'],
    ['Irradiar não torna o corpo radioativo, em regra.', 'Tratar irradiado como contaminado.'],
  ],
  armadilha: 'Após 3 meias-vidas resta 1/8 da massa, e não 1/3 nem 1/6.',
  exemplo: {
    titulo: 'Decaimento',
    cenario: 'Uma fonte de 80 g tem meia-vida de 30 anos. Quanto resta em 90 anos?',
    passos: ['90 ÷ 30 = 3 meias-vidas.', '80 → 40 → 20 → 10.'],
    conclusao: 'Restam 10 g.',
  },
  quiz: [
    ['Qual modelo propôs o núcleo pequeno e denso?', ['Dalton', 'Thomson', 'Rutherford', 'Bohr'], 2, 'Rutherford, a partir do espalhamento de partículas alfa em lâmina de ouro.'],
    ['Qual emissão é a mais penetrante?', ['Alfa', 'Beta', 'Gama', 'Todas iguais'], 2, 'A gama é onda eletromagnética e exige blindagem densa.'],
  ],
});

export const AULA_QUI_TERMOQUIMICA = aula({
  id: 'qui-termoquimica-cinetica-equilibrio',
  titulo: 'Termoquímica, Cinética, Equilíbrio e Eletroquímica',
  subtitulo: 'Calor de reação, lei de Hess, velocidade, Le Chatelier, pilhas e eletrólise',
  disciplina: 'quimica-militar',
  base: ['Entalpia e lei de Hess', 'Velocidade das reações e catalisadores', 'Constante de equilíbrio e princípio de Le Chatelier', 'Pilhas e eletrólise'],
  resumo:
    'O assunto explica o fogo: reação exotérmica, que precisa de energia de ativação para começar e acelera com temperatura e superfície de contato. Nas provas, o ponto sensível é não confundir o que muda a velocidade com o que muda o equilíbrio.',
  secoes: [
    [
      'Termoquímica',
      'Reação exotérmica libera calor e tem ΔH negativo; endotérmica absorve e tem ΔH positivo. Toda combustão é exotérmica. ΔH = entalpia dos produtos menos a dos reagentes. Fusão e vaporização são endotérmicas; solidificação e condensação, exotérmicas. Pela lei de Hess, o ΔH depende só dos estados inicial e final: somam-se etapas, invertendo o sinal da que for invertida. Pela energia de ligação, quebrar absorve e formar libera.',
      ['Evaporar a água retira calor do incêndio: processo endotérmico.'],
    ],
    [
      'Cinética',
      'A reação ocorre quando há colisão com orientação adequada e energia igual ou maior que a de ativação. Aumentam a velocidade: temperatura, concentração, pressão (em gases) e superfície de contato. Por isso serragem em suspensão pode explodir e a tora queima devagar. O catalisador cria caminho com menor energia de ativação e não é consumido; ele não altera o ΔH. Na lei da velocidade, v = k[A]ᵐ[B]ⁿ, os expoentes são obtidos por experiência; em reação elementar, coincidem com os coeficientes.',
      ['Catalisador diminui a energia de ativação e não muda o ΔH.'],
    ],
    [
      'Equilíbrio químico',
      'No equilíbrio, as velocidades direta e inversa são iguais e as concentrações ficam constantes, não necessariamente iguais. Kc é a razão entre produtos e reagentes, elevados aos coeficientes; sólidos puros não entram. Só a temperatura muda o valor de K. Le Chatelier: o sistema se desloca para reduzir a perturbação. Mais reagente desloca para os produtos. Mais pressão desloca para o lado com menos moléculas de gás. Mais temperatura favorece o sentido endotérmico. A água também segue essa regra: a 25 °C, [H⁺]·[OH⁻] = 10⁻¹⁴, e por isso pH + pOH = 14.',
      ['Catalisador acelera a chegada ao equilíbrio, mas não o desloca.'],
    ],
    [
      'Pilhas e eletrólise',
      'Na pilha, a reação espontânea gera energia elétrica. No ânodo ocorre oxidação; no cátodo, redução. Os elétrons vão do ânodo para o cátodo pelo fio. Na pilha, o ânodo é o polo negativo; na eletrólise, é o positivo. A diferença de potencial é E de redução do cátodo menos E do ânodo; positiva, a reação é espontânea. A eletrólise usa energia elétrica para forçar reação não espontânea, como na produção de alumínio. A carga que passa é Q = i·t, e um mol de elétrons equivale a cerca de 96.500 C. Metal de sacrifício, como o zinco, oxida no lugar do ferro.',
      ['Oxidação é sempre no ânodo; redução, no cátodo.'],
    ],
  ],
  tabela: {
    titulo: 'O que muda o quê',
    colunas: ['Fator', 'Velocidade', 'Posição do equilíbrio', 'Valor de K'],
    linhas: [
      ['Temperatura', 'Muda', 'Muda', 'Muda'],
      ['Concentração', 'Muda', 'Muda', 'Não muda'],
      ['Pressão em gases', 'Muda', 'Muda se o nº de mols difere', 'Não muda'],
      ['Catalisador', 'Muda', 'Não muda', 'Não muda'],
    ],
  },
  mnemonicos: [
    ['CRAO', 'Cátodo Reduz, Ânodo Oxida', 'Serve para pilha e para eletrólise.'],
    ['PANIC', 'Pilha: Ânodo Negativo; ele Inverte na Célula eletrolítica', 'O polo muda, a reação não.'],
  ],
  dicas: ['Só a temperatura altera K: elimine alternativas que citem pressão ou catalisador.', 'Em Hess, escreva a equação-alvo antes de mexer nas etapas.'],
  pegadinhas: [
    ['No equilíbrio, as velocidades se igualam.', 'Dizer que a reação para ou que as concentrações ficam iguais.'],
    ['Combustão tem ΔH negativo.', 'Marcar positivo porque precisa de ignição.'],
    ['O catalisador não é consumido.', 'Colocá-lo como reagente.'],
  ],
  armadilha: 'Afirmar que o catalisador aumenta o rendimento: ele só encurta o tempo até o equilíbrio.',
  exemplo: {
    titulo: 'Síntese da amônia',
    cenario: 'N₂ + 3 H₂ ⇌ 2 NH₃ é exotérmica. Como favorecer a amônia?',
    passos: ['São 4 mols de gás à esquerda e 2 à direita: aumentar a pressão favorece a amônia.', 'Por ser exotérmica, temperatura menor favorece o produto.', 'Retirar NH₃ também desloca para a direita.'],
    conclusao: 'Na indústria usa-se temperatura intermediária, com catalisador, para não perder velocidade.',
  },
  quiz: [
    ['O que altera o valor de Kc?', ['Catalisador', 'Pressão', 'Concentração', 'Temperatura'], 3, 'K depende só da temperatura.'],
    ['Em que eletrodo ocorre a oxidação?', ['Cátodo', 'Ânodo', 'Ponte salina', 'Nos dois'], 1, 'No ânodo, tanto na pilha quanto na eletrólise.'],
  ],
});
