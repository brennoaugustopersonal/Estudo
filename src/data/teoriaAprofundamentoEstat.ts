import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — ESTATÍSTICA POLÍCIA FEDERAL (6 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_ESTAT: Record<string, ConteudoAprofundadoTopico> = {
  'estat-probabilidade-bayes': {
    secoesDoutrina: [
      {
        titulo: '1. Axiomas de Kolmogorov, União, Eventos Independentes vs Mutuamente Exclusivos',
        conteudo:
          'Espaço amostral `Omega`, probabilidade `0 <= P(A) <= 1`. Regra da Adição: `P(A u B) = P(A) + P(B) - P(A n B)`. Se A e B são MUTUAMENTE EXCLUSIVOS (Disjuntos — nunca ocorrem juntos): `P(A n B) = 0`, logo `P(A u B) = P(A) + P(B)`! Se A e B são INDEPENDENTES (a ocorrência de um NÃO altera a chance do outro): `P(A n B) = P(A) * P(B)` (e `P(A|B) = P(A)`)! ATENÇÃO: dois eventos com probabilidade positiva (`P(A)>0` e `P(B)>0`) que são MUTUAMENTE EXCLUSIVOS NUNCA SÃO INDEPENDENTES (são fortemente dependentes, pois se A ocorre, B tem certeza de NÃO ocorrer → `P(B|A) = 0 != P(B)`)!',
        pontosChave: [
          'Complementar: `P(A^c) = 1 - P(A)` — sempre mais rápido calcular "pelo menos um sucesso" fazendo `1 - P(nenhum sucesso)`!',
          'Leis de De Morgan probabilísticas: `P((A u B)^c) = P(A^c n B^c)` e `P((A n B)^c) = P(A^c u B^c)`.',
        ],
      },
      {
        titulo: '2. Probabilidade Condicional & Teorema de Bayes (Inversão de Causa)',
        conteudo:
          'Probabilidade Condicional: `P(A|B) = P(A n B) / P(B)` (o espaço amostral reduz-se ao evento B conhecido!). Teorema da Multiplicação: `P(A n B) = P(B) * P(A|B) = P(A) * P(B|A)`. Teorema de Bayes (permite calcular a probabilidade da CAUSA dado o EFEITO observado): `P(H_i | E) = [P(H_i) * P(E | H_i)] / P(E)`, onde no denominador aplica-se a Probabilidade Total: `P(E) = sum_j P(H_j) * P(E | H_j)`! Muito usado em testes diagnósticos policiais (ex: chance real de culpado/positivo dado teste positivo de DNA ou bafômetro considerando falsos positivos)!',
        pontosChave: [
          'Dica para resolver Bayes rápido em prova sem decorar fórmula gigante: monte uma árvore de 1.000 ou 10.000 casos concretos (frequência natural)! Ex: 1% culpados (10 de 1000); 99% inocentes (990 de 1000) → muito mais rápido e sem erro aritmético!',
          'Se `P(A|B) = P(A)`, então A e B são independentes!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Questão Estilo PF — Teste Policial / Bayes com Falso Positivo & Independência',
      cenario:
        'Teste rápido de narcótico tem sensibilidade de 90% (acerta se for droga) e falso positivo de 5% (acusa em amostra limpa). Sabe-se que 10% dos malotes contêm droga. Se um malote der resultado POSITIVO no teste, qual a chance real de conter droga?',
      analisePassoAPasso: [
        '1º — `P(D)=0,10` (`P(D^c)=0,90`). `P(+|D)=0,90`; `P(+|D^c)=0,05`.',
        '2º — Probabilidade Total de dar positivo: `P(+) = (0,10 * 0,90) + (0,90 * 0,05) = 0,09 + 0,045 = 0,135`.',
        '3º — Bayes: `P(D|+) = 0,09 / 0,135 = 90 / 135 = 2/3 ≈ 66,7%`!',
      ],
      conclusaoBanca: 'Com base de prevalência baixa (10%), mesmo teste de 90% resulta em ~66,7% de valor preditivo positivo.',
    },
    jurisprudenciaVinculada: [
      'Edital PF (Agente/Escrivão/Perito): Probabilidade condicional, independência, probabilidade total e Teorema de Bayes.',
    ],
    mnemonicos: [
      {
        sigla: 'DISJUNTOS (Mut. Excl.) → P(A n B) = 0 · INDEPENDENTES → P(A n B) = P(A)·P(B)',
        significado: 'Nunca misture os dois conceitos (eventos positivos disjuntos são DEPENDENTES!)',
        aplicacao: 'Pegadinha em questões conceituais de Probabilidade.',
      },
    ],
    dicasProva: [
      'Quando a questão perguntar "qual a probabilidade de ocorrer PELO MENOS UM...", calcule imediatamente `1 - P(NENHUM ocorrer)`!',
      'Em extrações SEM reposição, os eventos são DEPENDENTES; COM reposição, tornam-se INDEPENDENTES!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Dois eventos de probabilidade não nula que sejam mutuamente exclusivos são necessariamente dependentes.',
        pegadinha: 'Afirmar que eventos mutuamente exclusivos são automaticamente independentes por "não terem interseção".',
      },
      {
        certo: 'Para inverter uma condicional `P(A|B)` a partir de `P(B|A)`, aplica-se o Teorema de Bayes ponderado pelas probabilidades a priori.',
        pegadinha: 'Igualar `P(A|B)` a `P(B|A)` ou calcular `1 - P(B|A)` diretamente (falácia da transposição da condicional!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Se `P(A) = 0,40`, `P(B) = 0,50` e os eventos A e B são INDEPENDENTES, quanto vale `P(A u B)`?',
        opcoes: ['0,70.', '0,90.', '0,20.'],
        corretaIndex: 0,
        explicacao: 'Como são independentes, P(A n B) = 0,4 * 0,5 = 0,20. Logo P(A u B) = 0,40 + 0,50 - 0,20 = 0,70.',
      },
      {
        pergunta: 'Dois eventos A e B possuem `P(A) = 0,3` e `P(B) = 0,5` e sabe-se que são MUTUAMENTE EXCLUSIVOS. Pode-se afirmar que:',
        opcoes: [
          'São eventos dependentes, com `P(A n B) = 0` e `P(A u B) = 0,8`.',
          'São eventos independentes com `P(A n B) = 0,15`.',
          'P(A|B) = 0,30.',
        ],
        corretaIndex: 0,
        explicacao: 'Mutuamente exclusivos têm interseção nula (P(A n B)=0 != 0,15), logo são fortemente dependentes (ocorrência de B torna P(A|B)=0).',
      },
    ],
  },

  'estat-distribuicoes-testes': {
    secoesDoutrina: [
      {
        titulo: '1. Distribuições Discretas: Bernoulli, Binomial e Poisson (Média = Variância!)',
        conteudo:
          'Três distribuições discretas essenciais na PF: (1) BERNOULLI(p): 1 único ensaio (sucesso/fracasso), `E(X) = p` e `Var(X) = p(1 - p)`; (2) BINOMIAL(n, p): `n` ensaios INDEPENDENTES de Bernoulli com mesma probabilidade `p`: `P(X = k) = C(n, k) * p^k * (1-p)^(n-k)`, `E(X) = n*p` e `Var(X) = n*p*(1-p)` (ATENÇÃO: na Binomial, a média `np` é SEMPRE MAIOR que a variância `np(1-p)` para `0 < p < 1`!); (3) POISSON(lambda): conta número de ocorrências raras num intervalo contínuo de tempo/espaço/área (`P(X=k) = e^(-lambda) * lambda^k / k!`) → PROPRIEDADE MARCANTE: na Poisson, a MÉDIA É IGUAL À VARIÂNCIA: `E(X) = Var(X) = lambda`!',
        pontosChave: [
          'Comparativo: `Var(X) < E(X)` → Binomial! `Var(X) = E(X)` → Poisson! `Var(X) > E(X)` → Binomial Negativa (e Geométrica, quando se contam só os fracassos)!',
          'Propriedade reprodutiva: soma de Binomiais independentes de MESMO `p` é Binomial `(n1+n2, p)`; soma de Poissons independentes é Poisson `(lambda1 + lambda2)`!',
          'Geométrica: número de tentativas até o primeiro sucesso.',
          'Hipergeométrica: retirada sem reposição de população finita. A binomial supõe ensaios independentes, como na retirada com reposição.',
        ],
      },
      {
        titulo: '2. Testes de Hipóteses: Erros Tipo I (alfa) e Tipo II (beta), p-valor e Poder do Teste',
        conteudo:
          'Estrutura do Teste de Hipótese: Hipótese Nula (`H0`: status quo, igualdade `=`, inocência!) vs Hipótese Alternativa (`H1`: o que se quer provar, `!=`, `>` ou `<`). TABELA DE DECISÃO: (1) ERRO TIPO I (Falso Positivo — `alfa` = nível de significância!): Rejeitar `H0` quando `H0` é VERDADEIRA (ex: condenar um réu inocente!); (2) ERRO TIPO II (Falso Negativo — `beta`): NÃO rejeitar `H0` quando `H0` é FALSA (ex: absolver um culpado!); (3) PODER (Potência) DO TESTE = `1 - beta` (probabilidade de rejeitar corretamente uma `H0` falsa!). REGRA DO P-VALOR (p-value): Se `p-valor <= alfa`, REJEITA-SE `H0` ("estatisticamente significativo!"); se `p-valor > alfa`, NÃO se rejeita `H0`!',
        pontosChave: [
          'Relação entre `alfa` e `beta` (para `n` fixo): diminuir `alfa` (ser mais rigoroso contra Erro Tipo I) AUMENTA `beta` (e reduz o Poder `1 - beta`)! Só é possível reduzir `alfa` e `beta` SIMULTANEAMENTE aumentando o tamanho da amostra `n`!',
          'Analogia policial memorável: `H0` = Réu Inocente. Rejeitar `H0` = Condenar. Condenar inocente = Erro Tipo I (`alfa`)!',
          'Não rejeitar H0 não prova que H0 é verdadeira.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF Estatística — Identificação de Poisson vs Binomial & P-valor',
      cenario:
        'Contagem de ligações de emergência por hora segue distribuição com média `E(X) = 4` e variância `Var(X) = 4`; em paralelo, um pesquisador testa `H0: mu = 50` ao nível `alfa = 5%` obtendo `p-valor = 0,018`.',
      analisePassoAPasso: [
        '1º — `E(X) = Var(X) = 4` é a assinatura clássica da distribuição de POISSON(`lambda = 4`)!',
        '2º — Como `p-valor (0,018) < alfa (0,05)`, a decisão estatística correta é REJEITAR `H0` ao nível de 5% de significância!',
      ],
      conclusaoBanca: 'Média = Variância = Poisson; p-valor < alfa = Rejeita H0.',
    },
    jurisprudenciaVinculada: [
      'Edital PF (Bloco I — Estatística): Distribuições discretas (Bernoulli, Binomial, Poisson) e Inferência/Testes de Hipóteses.',
    ],
    mnemonicos: [
      {
        sigla: 'POISSON: E(X) = Var(X) = lambda · BINOMIAL: E(X) = np > Var(X) = npq',
        significado: 'Identidade de momentos para identificar a distribuição em segundos',
        aplicacao: 'No Cebraspe, sempre confira se E(X) = Var(X) antes de fazer contas longas!',
      },
      {
        sigla: 'p-VALOR PEQUENO (< alfa) → H0 CAI FORA (Rejeita H0!)',
        significado: 'Regra universal de decisão em testes estatísticos',
        aplicacao: '"If p is low, the null must go!"',
      },
    ],
    dicasProva: [
      'Em `Var(aX + b) = a² * Var(X)`: somar uma constante `b` aos dados NÃO altera a variância nem o desvio padrão (`DP(aX+b) = |a|*DP(X)`), enquanto na média `E(aX + b) = a*E(X) + b`!',
      'Nível de significância `alfa = 0,05` significa aceitar risco máximo de 5% de cometer Erro Tipo I (rejeitar `H0` sendo ela verdadeira).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Com a mesma amostra `n`, diminuir `alfa` reduz o Erro Tipo I, mas aumenta o Erro Tipo II (`beta`) e diminui o poder do teste.',
        pegadinha: 'Afirmar que diminuir `alfa` de 5% para 1% reduz simultaneamente os erros Tipo I e Tipo II sem aumentar a amostra `n`.',
      },
      {
        certo: 'Não rejeitar `H0` quando `p-valor > alfa` não prova matematicamente que `H0` é verdadeira, apenas indica ausência de evidência suficiente contra ela na amostra.',
        pegadinha: 'Dizer que um `p-valor = 0,20` (com `alfa = 0,05`) comprova com 100% de certeza que a hipótese nula `H0` é verdadeira.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em um experimento estatístico com `H0: mu = 100` e nível de significância `alfa = 5%`, o pesquisador obtém `p-valor = 0,032`. Qual a conclusão correta?',
        opcoes: [
          'Rejeita-se `H0`, pois o p-valor (0,032) é inferior ao nível de significância (0,05).',
          'Não se rejeita `H0`, pois 0,032 é menor que 0,05.',
          'Ocorreu necessariamente Erro Tipo II com probabilidade de 96,8%.',
        ],
        corretaIndex: 0,
        explicacao: 'Sempre que p-valor <= alfa, há evidência estatística suficiente para rejeitar H0.',
      },
      {
        pergunta: 'Se uma variável aleatória discreta X segue distribuição Binomial com parâmetros `n = 10` e `p = 0,2`, sua esperança matemática e sua variância valem, respectivamente:',
        opcoes: ['E(X) = 2,0 e Var(X) = 1,6.', 'E(X) = 2,0 e Var(X) = 2,0.', 'E(X) = 8,0 e Var(X) = 1,6.'],
        corretaIndex: 0,
        explicacao: 'Binomial: E(X) = n*p = 10*0,2 = 2,0; Var(X) = n*p*(1-p) = 10*0,2*0,8 = 1,6.',
      },
    ],
  },

  'est-separatrizes-boxplot-assimetria': {
    secoesDoutrina: [
      {
        titulo: '1. Posição (Média, Mediana, Moda), Separatrizes (Q1, Q2, Q3) & Sensibilidade a Outliers',
        conteudo:
          'Medidas de Tendência Central: (1) MÉDIA ARITMÉTICA (`x̄ = sum x_i / n`): usa TODOS os dados, logo é MUITO SENSÍVEL A OUTLIERS (valores extremos puxam a média na sua direção!); (2) MEDIANA (`Md = Q2 = P50 = D5`): valor central dos dados ORDENADOS (se `n` ímpar, termo `(n+1)/2`; se `n` par, média dos dois termos centrais) — ROBUSTA / RESISTENTE a outliers!; (3) MODA (`Mo`): valor de maior frequência (pode ser amodal, unimodal, bimodal...). Relação empírica de Pearson (assimetria moderada): `Média - Moda ≈ 3 * (Média - Mediana)`!',
        pontosChave: [
          'Separatrizes idênticas: `Q2 (2º Quartil) = D5 (5º Decil) = P50 (50º Percentil) = Mediana`! `Q1 = P25`; `Q3 = P75`!',
          'Amplitude Interquartílica (`IQR = Q3 - Q1`): concentra os 50% CENTRAIS da distribuição e também é ROBUSTA a outliers (ao contrário da Amplitude Total `Max - Min` e do Desvio Padrão, que são sensíveis a extremos)!',
          'Coeficiente de Variação (`CV = DP / Média`): medida ADIMENSIONAL (sem unidade!) usada para comparar a dispersão relativa entre conjuntos com unidades ou escalas diferentes (ex: peso em kg vs altura em cm)!',
        ],
      },
      {
        titulo: '2. Boxplot (Diagrama de Caixa), Detecção de Outliers (1,5·IQR) & Assimetria / Curtose',
        conteudo:
          'Anatomia completa do Boxplot (Tukey): A "caixa" vai de `Q1` (base/25%) até `Q3` (topo/75%), com uma linha interna indicando a MEDIANA (`Q2`)! A altura da caixa é o `IQR = Q3 - Q1`. Limites das cercas para detecção de OUTLIERS (pontos discrepantes): Cerca Inferior = `Q1 - 1,5 * IQR` e Cerca Superior = `Q3 + 1,5 * IQR`! As hastes ("bigodes") estendem-se até o último valor real DENTRO das cercas (NÃO até as cercas em si se não houver ponto exatamente nelas!); pontos além de `1,5 * IQR` aparecem isolados como outliers!',
        pontosChave: [
          'ASSIMETRIA (Skewness — PODE DECORAR A POSIÇÃO DA CAUDA!): (a) Simétrica: `Média = Mediana = Moda` (`Q2 - Q1 = Q3 - Q2`); (b) Assimetria POSITIVA (à DIREITA — cauda longa para a direita): `Moda < Mediana < Média` (valores altos puxam a Média para cima!); (c) Assimetria NEGATIVA (à ESQUERDA — cauda longa para a esquerda): `Média < Mediana < Moda`!',
          'CURTOSE (Achatamento — coeficiente de Fisher / Pearson): Mesocúrtica (curva normal padrão, excesso de curtose = 0 / `K = 3`), Leptocúrtica (pico alto/afilado e caudas pesadas, excesso > 0 / `K > 3`), Platicúrtica (achatada, excesso < 0 / `K < 3`)!',
          'Curtose pelo coeficiente percentílico: K = (Q3 − Q1) / [2·(P90 − P10)]. A referência da normal é 0,263: K menor indica curva mais alongada, e K maior, mais achatada.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso PF — Detecção de Outlier no Boxplot & Assimetria de Salários',
      cenario:
        'Amostra ordenada de dados periciais possui `Q1 = 20`, `Q2 = 24` e `Q3 = 36`, além de um registro suspeito igual a `65`. Verifique se `65` é outlier e qual a assimetria da distribuição.',
      analisePassoAPasso: [
        '1º — `IQR = Q3 - Q1 = 36 - 20 = 16`. Cerca Superior = `Q3 + 1,5 * IQR = 36 + 1,5*16 = 36 + 24 = 60`!',
        '2º — Como `65 > 60`, o valor `65` É UM OUTLIER SUPERIOR! Além disso, `Q3 - Q2 (12) > Q2 - Q1 (4)`, mostrando ASSIMETRIA POSITIVA (à direita)!',
      ],
      conclusaoBanca: '65 ultrapassa a cerca superior (60), sendo outlier; cauda direita mais longa = assimetria positiva.',
    },
    jurisprudenciaVinculada: [
      'Bussab & Morettin (Estatística Básica): livro de referência em Estatística Descritiva e Boxplot.',
    ],
    mnemonicos: [
      {
        sigla: 'ASSIMETRIA POSITIVA (Cauda à Direita): Mo < Md < Média',
        significado: 'A Média é sempre puxada na direção da cauda longa (onde estão os extremos)',
        aplicacao: 'No Brasil, distribuição de renda tem poucos salários altíssimos à direita → Média > Mediana → Assimetria Positiva!',
      },
      {
        sigla: 'OUTLIER BOXPLOT: < Q1 - 1,5·IQR  ou  > Q3 + 1,5·IQR',
        significado: 'Fórmula das cercas de Tukey para detecção de valores atípicos',
        aplicacao: 'IQR = Q3 - Q1 representa os 50% centrais dos dados.',
      },
    ],
    dicasProva: [
      'A soma dos desvios simples em relação à média aritmética é SEMPRE ZERO: `sum (x_i - x̄) = 0`! E a soma dos desvios QUADRÁTICOS é MÍNIMA em relação à média aritmética (já a soma dos desvios em MÓDULO `sum |x_i - c|` é mínima em relação à MEDIANA!).',
      'Um Boxplot permite ler diretamente `Q1`, `Q2` (Mediana), `Q3`, `IQR`, outliers e assimetria, MAS NÃO mostra diretamente a Média aritmética (salvo se plotada extra) nem o número total `n` de observações!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Em uma distribuição assimétrica positiva (à direita), a média aritmética é maior que a mediana, que por sua vez supera a moda.',
        pegadinha: 'Afirmar que na assimetria positiva a média fica menor que a mediana e a moda.',
      },
      {
        certo: 'Os bigodes (hastes) do boxplot nunca ultrapassam as cercas `Q1 - 1,5·IQR` e `Q3 + 1,5·IQR`, encerrando-se no dado observado mais extremo dentro desses limites.',
        pegadinha: 'Dizer que o bigode superior sempre termina exatamente no valor máximo da amostra mesmo que esse máximo seja um outlier.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para uma variável com `Q1 = 10` e `Q3 = 18`, segundo o critério padrão de Tukey no Boxplot, qualquer observação acima de qual valor será classificada como outlier superior?',
        opcoes: ['30.', '26.', '22.'],
        corretaIndex: 0,
        explicacao: 'IQR = 18 - 10 = 8. Limite Superior = Q3 + 1,5 * IQR = 18 + 1,5*8 = 18 + 12 = 30.',
      },
      {
        pergunta: 'Qual medida de dispersão é adimensional e permite comparar corretamente a variabilidade relativa entre a altura (em metros) e o peso (em kg) de candidatos?',
        opcoes: ['Coeficiente de Variação (CV).', 'Variância Amostral.', 'Amplitude Total.'],
        corretaIndex: 0,
        explicacao: 'O Coeficiente de Variação (DP / Média) elimina a unidade de medida, permitindo comparar grandezas em escalas diferentes.',
      },
    ],
  },

  'est-condicional-bayes': {
    secoesDoutrina: [
      {
        titulo: '1. Variáveis Aleatórias Discretas e Contínuas: FMP, FDP, FDA & Esperança',
        conteudo:
          'Variável Aleatória (VA) mapeia resultados do espaço amostral para números reais: (1) DISCRETA: possui Função Massa de Probabilidade `p(x_i) >= 0` com `sum p(x_i) = 1`; Esperança `E(X) = sum x_i * p(x_i)`; Variância `Var(X) = E(X²) - [E(X)]²` (fórmula atalho indispensável!); (2) CONTÍNUA: possui Função Densidade de Probabilidade `f(x) >= 0` cuja INTEGRAL total é 1 (`int_{-inf}^{+inf} f(x) dx = 1`) — PROPRIEDADE CRÍTICA DA VA CONTÍNUA: A probabilidade em qualquer PONTO EXATO é ZERO (`P(X = c) = 0`)! Logo, `P(a <= X <= b) = P(a < X < b) = int_a^b f(x) dx = F(b) - F(a)`!',
        pontosChave: [
          'Função de Distribuição Acumulada — FDA (`F(x) = P(X <= x)`): é SEMPRE não decrescente, varia de `0` (em `-inf`) até `1` (em `+inf`), e `f(x) = dF(x)/dx` para contínuas!',
          'Desigualdade de Tchebychev (vale para QUALQUER distribuição com média `mu` e DP `sigma` finitos!): `P(|X - mu| >= k * sigma) <= 1 / k²`! (Ex: para `k=2`, pelo menos `1 - 1/4 = 75%` dos dados estão dentro de `mu +/- 2*sigma`, qualquer que seja a curva!).',
        ],
      },
      {
        titulo: '2. Variância da Soma de Variáveis Aleatórias, Covariância & Correlação',
        conteudo:
          'Propriedade fundamental para provas da PF (combinando variáveis!): Esperança é sempre linear (`E(aX + bY) = aE(X) + bE(Y)`, mesmo se X e Y forem dependentes!). Já na VARIÂNCIA da soma/subtração: `Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab*Cov(X, Y)` e `Var(aX - bY) = a²Var(X) + b²Var(Y) - 2ab*Cov(X, Y)`! Se X e Y forem INDEPENDENTES (`Cov(X,Y) = 0`), TANTO na soma quanto na DIFERENÇA as variâncias SE SOMAM (`Var(X - Y) = Var(X) + Var(Y)`) — jamais subtraia variâncias!!',
        pontosChave: [
          'PEGADINHA DE OURO: Se X e Y são independentes, `Var(X - Y) = Var(X) + Var(Y)` (NÃO é `Var(X) - Var(Y)` porque `(-1)² = +1`!)!',
          'Covariância `Cov(X,Y) = E(XY) - E(X)E(Y)`. Independência implica `Cov(X,Y) = 0` (e `rho = 0`), MAS a recíproca NÃO é verdadeira (`Cov = 0` indica apenas ausência de relação LINEAR, não garantindo independência se houver relação quadrática, ex: `Y = X²` com `X` simétrico)!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF Estatística — `Var(X - Y)` Independentes, `P(X = c) = 0` & Tchebychev',
      cenario:
        'Variáveis independentes X e Y têm `Var(X) = 9` e `Var(Y) = 16`, definindo-se `W = X - Y`; paralelamente, Z é variável aleatória contínua uniforme em `[0, 10]`.',
      analisePassoAPasso: [
        '1º — `Var(W) = Var(X - Y) = (+1)²*Var(X) + (-1)²*Var(Y) = 9 + 16 = 25` → logo Desvio Padrão de `W` é `sqrt(25) = 5`!',
        '2º — Como Z é contínua, `P(Z = 5) = 0` e `P(2 <= Z <= 6) = P(2 < Z < 6) = (6 - 2) / 10 = 0,40`!',
      ],
      conclusaoBanca: 'Variância de (X - Y) soma as variâncias; ponto exato em contínua tem probabilidade zero.',
    },
    jurisprudenciaVinculada: [
      'Meyer (Probabilidade: Aplicações à Estatística) & Magalhães/Lima: Base matemática do programa da Polícia Federal.',
    ],
    mnemonicos: [
      {
        sigla: 'INDEPENDENTES: Var(X - Y) = Var(X) + Var(Y) · NUNCA SUBTRAIA VARIÂNCIA!',
        significado: 'Erro clássico de sinal na variância de diferença de variáveis aleatórias',
        aplicacao: 'Todo erro de sinal aqui custa um item certo na prova da PF.',
      },
    ],
    dicasProva: [
      'Correlação de Pearson `rho = Cov(X,Y) / (DP(X)*DP(Y))` varia de `-1` a `+1`, inclusive os extremos, e NÃO se altera se multiplicarmos X ou Y por constantes positivas!',
      'Em variável aleatória discreta com `E(X²) = 29` e `E(X) = 5`: `Var(X) = 29 - 5² = 4` → `DP(X) = 2`!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Para duas variáveis aleatórias independentes X e Y, `Var(X - Y)` é igual a `Var(X) + Var(Y)`.',
        pegadinha: 'Calcular `Var(X - Y) = Var(X) - Var(Y)` aplicando incorretamente a linearidade da esperança à variância.',
      },
      {
        certo: 'Correlação linear de Pearson igual a zero (`Cov(X,Y) = 0`) não implica necessariamente independência entre as variáveis aleatórias.',
        pegadinha: 'Afirmar que `Cov(X,Y) = 0` garante sempre que X e Y são variáveis independentes.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Se X e Y são variáveis aleatórias independentes com variâncias `Var(X) = 12` e `Var(Y) = 13`, qual é o desvio padrão da variável `Z = X - Y`?',
        opcoes: ['5.', '1.', '25.'],
        corretaIndex: 0,
        explicacao: 'Var(X - Y) = Var(X) + Var(Y) = 12 + 13 = 25 → Desvio padrão = sqrt(25) = 5.',
      },
      {
        pergunta: 'Sendo T uma variável aleatória contínua com função densidade bem definida em todo R, qual é o valor exato de `P(T = 3,5)`?',
        opcoes: ['0.', '0,5.', 'Depende do valor de f(3,5).'],
        corretaIndex: 0,
        explicacao: 'Para qualquer variável aleatória contínua, a probabilidade pontual `P(T = c)` é sempre exatamente zero.',
      },
    ],
  },

  'est-distribuicoes-continuas-normal-exp': {
    secoesDoutrina: [
      {
        titulo: '1. Distribuição Normal (`N(mu, sigma²)`), Padronização Z & Regra Empírica 68-95-99,7%',
        conteudo:
          'A Distribuição Normal (Gaussiana) é contínua, simétrica em torno da média (`Média = Mediana = Moda = mu`) e tem formato de sino mesocúrtico! Para consultar probabilidades, PADRONIZA-SE para a Normal Padrão `Z ~ N(0, 1)` via escore-Z: `Z = (X - mu) / sigma`! Valores de referência essenciais: (1) `P(-1 <= Z <= +1) ≈ 68,26%` (~68%); (2) `P(-1,96 <= Z <= +1,96) = 95%` (ou ~95,4% entre `+/- 2 DP`); (3) `P(-3 <= Z <= +3) ≈ 99,7%`! E para 90% bilateral: `Z = +/- 1,645`; para 99% bilateral: `Z = +/- 2,576`!',
        pontosChave: [
          'Cuidado com `N(mu, sigma²)` vs `N(mu, sigma)`: na notação padrão da PF (CEBRASPE), `X ~ N(10, 25)` significa média `10` e VARIÂNCIA `25` → logo o DESVIO PADRÃO é `sigma = sqrt(25) = 5` (fique atento se o enunciado informar "variância" ou "desvio padrão"!)!',
          'Somas lineares de Normais independentes também são Normais: se `X ~ N(mu1, s1²)` e `Y ~ N(mu2, s2²)` independentes → `X + Y ~ N(mu1 + mu2, s1² + s2²)`!',
          'Em variável contínua, P(X = c) = 0.',
          'Se X e Y são independentes, as variâncias se somam também na diferença: Var(X − Y) = Var(X) + Var(Y).',
        ],
      },
      {
        titulo: '2. Distribuições Uniforme Contínua, Exponencial (Falta de Memória!) & t-Student / Qui-Quadrado / F',
        conteudo:
          '(1) UNIFORME CONTÍNUA `U(a, b)`: densidade constante `f(x) = 1/(b - a)`, Média `E(X) = (a + b)/2` e Variância `Var(X) = (b - a)² / 12`! (2) EXPONENCIAL `Exp(lambda)`: modela tempo de espera entre ocorrências de Poisson (`f(x) = lambda * e^(-lambda*x)`, `x >= 0`); Média `E(X) = 1 / lambda` e Variância `Var(X) = 1 / lambda²` (ou seja, `E(X) = DP(X) = 1/lambda`!) → PROPRIEDADE EXCLUSIVA CONTÍNUA DE FALTA DE MEMÓRIA: `P(X > s + t | X > s) = P(X > t)`! (3) t-STUDENT: simétrica em torno de 0 com caudas mais pesadas que a Normal Padrão (usada quando `sigma` populacional é DESCONHECIDO em amostras pequenas; converge para `N(0,1)` quando graus de liberdade `n - 1 → inf`!); (4) QUI-QUADRADO (`X²`) e F-SNEDECOR: assimétricas positivas (>= 0), usadas em variância, aderência/independência e ANOVA!',
        pontosChave: [
          'Relação Poisson <→ Exponencial: se chamadas chegam segundo Poisson à taxa média de 4 por hora (`lambda = 4/h`), o tempo entre duas chamadas segue Exponencial com média `1/4 = 0,25 hora (15 min)`!',
          'Falta de Memória Contínua = Exponencial; Falta de Memória Discreta = Geométrica!',
          'Na exponencial, P(X > x) = e^(−λx).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF — Escore-Z na Normal, Uniforme U(a,b) & Exponencial sem Memória',
      cenario:
        'Altura dos candidatos segue `X ~ N(175, 25)` (variância = 25 cm²). Qual o escore-Z de um candidato com 185 cm? Além disso, o tempo de atendimento segue Exponencial com média 10 min — sabendo que já se passaram 8 min, qual a chance de demorar mais de 18 min no total?',
      analisePassoAPasso: [
        '1º — `sigma = sqrt(25) = 5 cm`. Logo `Z = (185 - 175) / 5 = +2,0` (está 2 desvios padrões acima da média → apenas ~2,3% estão acima dele)!',
        '2º — Pela falta de memória da Exponencial, `P(X > 8 + 10 | X > 8) = P(X > 10)` (igual à chance inicial de passar da média `e^-1 ≈ 36,8%`)!',
      ],
      conclusaoBanca: 'Sempre tire a raiz da variância antes de calcular Z; Exponencial tem perda de memória.',
    },
    jurisprudenciaVinculada: [
      'Edital PF (Estatística): Distribuições contínuas Uniforme, Normal, Exponencial e distribuições amostrais t, Qui-Quadrado e F.',
    ],
    mnemonicos: [
      {
        sigla: 'EXPONENCIAL: E(X) = DP(X) = 1/lambda (Var = 1/lambda²) · FALTA DE MEMÓRIA',
        significado: 'Assinatura matemática da distribuição Exponencial',
        aplicacao: 'Diferencia Exponencial (contínua) de Poisson (discreta, onde E(X) = Var(X) = lambda)!',
      },
      {
        sigla: 'NORMAL: 68% (+/-1 DP) · 95% (+/-1,96 DP) · 99,7% (+/-3 DP)',
        significado: 'Áreas notáveis da curva normal padrão Z',
        aplicacao: 'P(|Z| <= 1,96) = 0,95 → base direta do Intervalo de Confiança de 95%!',
      },
    ],
    dicasProva: [
      'Fórmula da Variância Uniforme Contínua `U(a, b)`: `(b - a)² / 12`.',
      'A soma de `k` Normais Padrão independentes elevadas ao quadrado `Z1² + Z2² + ... + Zk²` segue distribuição Qui-Quadrado com `k` graus de liberdade!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na notação padrão `N(100, 16)`, o segundo parâmetro (16) indica a variância, logo o desvio padrão para o cálculo do escore-Z é 4.',
        pegadinha: 'Dividir `(X - 100)` por 16 diretamente sem verificar que 16 é a variância.',
      },
      {
        certo: 'A distribuição t de Student tem variância maior que 1 (caudas mais pesadas que a Normal Padrão para amostras pequenas), aproximando-se da Normal Padrão quando os graus de liberdade crescem.',
        pegadinha: 'Afirmar que a distribuição t de Student possui variância constante igual a 1 para qualquer grau de liberdade.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para uma variável aleatória X distribuída uniformemente no intervalo contínuo `[2, 8]`, qual o valor da sua média `E(X)` e da sua variância `Var(X)`?',
        opcoes: ['E(X) = 5 e Var(X) = 3.', 'E(X) = 5 e Var(X) = 6.', 'E(X) = 4 e Var(X) = 12.'],
        corretaIndex: 0,
        explicacao: 'E(X) = (2+8)/2 = 5; Var(X) = (8 - 2)² / 12 = 36 / 12 = 3.',
      },
      {
        pergunta: 'Quando a média populacional é estimada a partir de uma amostra pequena (`n = 15`) com desvio padrão populacional DESCONHECIDO (supondo população normal), utiliza-se para o Intervalo de Confiança a distribuição:',
        opcoes: ['t de Student com 14 graus de liberdade.', 'Exponencial com parâmetro 1/15.', 'Poisson com média 15.'],
        corretaIndex: 0,
        explicacao: 'Variância populacional desconhecida em população normal impõe o uso da t-Student com `n - 1` graus de liberdade.',
      },
    ],
  },

  'est-amostragem-ic-regressao': {
    secoesDoutrina: [
      {
        titulo: '1. Amostragem Probabilística vs Não Probabilística, TCL & Intervalos de Confiança (IC)',
        conteudo:
          'Técnicas de Amostragem Probabilística (todas garantem chance conhecida > 0 de seleção!): (1) ALEATÓRIA SIMPLES (AAS — sorteio equiprovável puro, com/sem reposição); (2) SISTEMÁTICA (seleciona 1º aleatório e depois a cada `k` elementos — atenção: ruim se houver periodicidade nos dados!); (3) ESTRATIFICADA (divide população em estratos HOMOGÊNEOS internamente — ex: por região/faixa etária — e sorteia dentro de TODOS os estratos → REDUZ a variância amostral!); (4) POR CONGLOMERADOS (divide em grupos HETEROGÊNEOS naturalmente existentes — ex: quarteirões/escolas — e sorteia ALGUNS grupos para analisar todos dentro deles → reduz custo, mas AUMENTA erro amostral!).',
        pontosChave: [
          'TEOREMA CENTRAL DO LIMITE (TCL): Para `n` suficientemente grande (`n >= 30`), a distribuição da média amostral `X̄` aproxima-se de uma NORMAL com média `mu` e ERRO PADRÃO `sigma / sqrt(n)` — mesmo que a população original NÃO seja Normal!!',
          'INTERVALO DE CONFIANÇA para média (`sigma` conhecido): `IC = X̄ +/- Z_(alfa/2) * (sigma / sqrt(n))`! PARA REDUZIR A MARGEM DE ERRO PELA METADE (`1/2`), É NECESSÁRIO MULTIPLICAR O TAMANHO DA AMOSTRA `n` POR 4 (pois `n` fica dentro da raiz quadrada!)!!',
          'Interpretação correta de IC de 95%: NÃO significa "95% de chance do parâmetro populacional variar dentro do intervalo" (`mu` é fixo!) — significa que, em repetidas amostras aleatórias de mesmo tamanho, 95% dos intervalos construídos conterão o verdadeiro valor de `mu`!',
          'Mais confiança (de 95% para 99%) alarga o intervalo. Amostra maior o estreita.',
        ],
      },
      {
        titulo: '2. Regressão Linear Simples (`Y = beta0 + beta1·X + erro`), MQO & Coeficiente R²',
        conteudo:
          'Pelo método dos Mínimos Quadrados Ordinários (MQO / OLS): estima-se a reta `Ŷ = b0 + b1·X` minimizando a SOMA DOS QUADRADOS DOS RESÍDUOS (`sum (y_i - ŷ_i)²`)! Propriedades: (1) A reta ajustada SEMPRE passa pelo ponto médio `(x̄, ȳ)`, logo `b0 = ȳ - b1·x̄`; (2) `b1 = Cov(X, Y) / Var(X) = r * (s_y / s_x)`; (3) A soma dos resíduos do MQO com intercepto é SEMPRE ZERO (`sum e_i = 0`); (4) Decomposição da Variância (ANOVA): `SQT (Total) = SQR (Regressão/Explicada) + SQE (Erro/Residual)`; (5) COEFICIENTE DE DETERMINAÇÃO (`R² = SQR / SQT = 1 - SQE/SQT`): varia de `0` a `1` (indica o % da variação de Y explicado linearmente pelo modelo!) e, na regressão linear SIMPLES, `R² = r²` (quadrado da correlação de Pearson)!',
        pontosChave: [
          'Atenção à direção de relação: se `r = -0,80`, então `R² = (-0,80)² = 0,64` (64% de explicação!) e a inclinação `b1` será NEGATIVA!',
          'Pressupostos clássicos de Gauss-Markov para os resíduos `e_i`: Média zero, Homocedasticidade (variância constante `sigma²`), Não autocorrelação (`Cov(e_i, e_j) = 0`) e Normalidade para testes F/t!',
          'r = 0 indica falta de relação linear, mas pode haver relação não linear. Correlação não é causalidade.',
          'Mudar a escala (de metros para centímetros) altera a inclinação, mas não altera r nem R².',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF Inferência & Regressão — Redução do Erro (4x `n`) & Cálculo de `R²` / `b0`',
      cenario:
        'Estudo sobre desvios financeiros utiliza amostra de `n = 100` contratos e obtém margem de erro de R$ 2.000 no IC de 95%; em regressão linear simples com `x̄ = 10`, `ȳ = 50`, `b1 = 3` e `r = 0,80`, pergunta-se o novo `n` para margem de R$ 1.000, o valor de `b0` e o `R²`.',
      analisePassoAPasso: [
        '1º — Reduzir margem de erro à METADE (2.000 → 1.000) exige `2² = 4` vezes mais amostra → `n = 4 * 100 = 400` contratos!',
        '2º — `b0 = ȳ - b1·x̄ = 50 - 3*10 = 20` (equação `Ŷ = 20 + 3X`); e `R² = r² = 0,80² = 0,64` (64% da variação explicada)!',
      ],
      conclusaoBanca: 'Erro / 2 = Amostra x 4; R² = r² na regressão simples; reta passa por (x̄, ȳ).',
    },
    jurisprudenciaVinculada: [
      'Edital PF (Bloco I — Estatística): Amostragem probabilística, TCL, Intervalos de Confiança, Regressão Linear Simples e ANOVA.',
    ],
    mnemonicos: [
      {
        sigla: 'ESTRATIFICADA = Homogêneos por dentro (Usa TODOS os estratos) · CONGLOMERADO = Heterogêneos (Sorteia ALGUNS)',
        significado: 'Diferença estrutural entre as duas técnicas de amostragem mais importantes',
        aplicacao: 'Estratificada reduz a variância amostral; Conglomerado reduz custo de deslocamento em campo!',
      },
      {
        sigla: 'ERRO / 2 = AMOSTRA x 4 · R² = SQR / SQT = r² (na simples)',
        significado: 'Relações aritméticas diretas de IC e Regressão',
        aplicacao: 'Se quiser dividir o erro por 3, multiplique a amostra por 9!',
      },
    ],
    dicasProva: [
      'Na regressão MÚLTIPLA (mais de uma variável explicativa X), adicionar qualquer nova variável SEMPRE faz o `R²` comum subir ou ficar igual — por isso usa-se o `R² AJUSTADO` para comparar modelos com quantidades diferentes de regressores!',
      'Aumentar o nível de confiança de 95% para 99% (mantendo `n` fixo) ALARGA (aumenta a amplitude) o Intervalo de Confiança (ganha confiança, perde precisão!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Para reduzir pela metade a amplitude (margem de erro) de um intervalo de confiança mantendo o mesmo nível de confiança, é necessário quadruplicar o tamanho da amostra.',
        pegadinha: 'Afirmar que basta dobrar o tamanho da amostra (`2n`) para reduzir a margem de erro pela metade.',
      },
      {
        certo: 'Na amostragem por conglomerados, os grupos costumam ser heterogêneos internamente e homogêneos entre si, sorteando-se apenas parte desses grupos.',
        pegadinha: 'Inverter com amostragem estratificada e afirmar que na conglomerada todos os grupos devem ser obrigatoriamente homogêneos internamente.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Um levantamento amostral com `n = 250` apresentou margem de erro de 4 pontos percentuais a 95% de confiança. Mantendo a variância e a confiança, qual tamanho amostral aproximado reduzirá a margem de erro para 2 pontos percentuais?',
        opcoes: ['1.000 elementos.', '500 elementos.', '125 elementos.'],
        corretaIndex: 0,
        explicacao: 'Metade da margem de erro exige quadruplicar a amostra: 250 * 4 = 1.000.',
      },
      {
        pergunta: 'Em uma regressão linear simples estimada por MQO com `SQT = 500` e Soma dos Quadrados dos Resíduos `SQE = 150`, qual o valor do Coeficiente de Determinação `R²`?',
        opcoes: ['0,70 (ou 70%).', '0,30 (ou 30%).', '0,85 (ou 85%).'],
        corretaIndex: 0,
        explicacao: 'SQR = SQT - SQE = 500 - 150 = 350 → R² = 350 / 500 = 0,70 (70%).',
      },
    ],
  },
};
