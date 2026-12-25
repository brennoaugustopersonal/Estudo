import type { CuradoriaTopicoTeoria } from './teoriaCuradoriaTypes';

// Raciocínio lógico, contabilidade, estatística, TI, informática, química, física e matemática.
export const CURADORIA_EXATAS: Record<string, CuradoriaTopicoTeoria> = {
  // ---------------- RACIOCÍNIO LÓGICO ----------------
  'negacao-equivalencia-de-morgan': {
    tabelaComparativa: {
      titulo: 'Negações e Equivalências Lógicas',
      colunas: ['Proposição', 'Negação', 'Equivalência útil'],
      linhas: [
        ['p ∧ q', '¬p ∨ ¬q', '—'],
        ['p ∨ q', '¬p ∧ ¬q', '¬p → q'],
        ['p → q', 'p ∧ ¬q (mantém a primeira e nega a segunda)', '¬q → ¬p (contrapositiva) e ¬p ∨ q'],
        ['p ↔ q', 'p ⊻ q (ou exclusivo)', '(p → q) ∧ (q → p)'],
        ['Todo A é B', 'Algum A não é B', '—'],
        ['Nenhum A é B', 'Algum A é B', '—'],
      ],
    },
    dicasProva: [
      'Negação da condicional: mantém a primeira, nega a segunda e troca "se... então" por "e" (Regra do MANÉ).',
      'p → q equivale à contrapositiva ¬q → ¬p e à disjunção ¬p ∨ q; a recíproca q → p não é equivalente.',
      'De Morgan: negar a conjunção vira a disjunção das negações; negar a disjunção vira a conjunção das negações.',
    ],
  },
  'conjuntos-diagramas-quantificadores': {
    tabelaComparativa: {
      titulo: 'Quantificadores, Negação e Diagramas',
      colunas: ['Proposição', 'Negação', 'Diagrama'],
      linhas: [
        ['Todo A é B', 'Algum A não é B', 'A inteiramente dentro de B'],
        ['Algum A é B', 'Nenhum A é B', 'Interseção não vazia'],
        ['Nenhum A é B', 'Algum A é B', 'Conjuntos disjuntos'],
        ['Algum A não é B', 'Todo A é B', 'Parte de A fora de B'],
        ['União de dois conjuntos', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', 'Princípio da inclusão-exclusão'],
      ],
    },
  },
  'matematica-porcentagem-regra-tres-combinatoria': {
    tabelaComparativa: {
      titulo: 'Porcentagem, Proporção e Probabilidade',
      colunas: ['Situação', 'Como calcular', 'Exemplo'],
      linhas: [
        ['Aumento de i%', 'Multiplicar por (1 + i)', '+20% → × 1,20'],
        ['Desconto de i%', 'Multiplicar por (1 − i)', '−15% → × 0,85'],
        ['Aumentos sucessivos', 'Multiplicar os fatores', '+10% e +10% → × 1,21 (21%, não 20%)'],
        ['Aumento e desconto iguais', 'O resultado fica abaixo do inicial', '+20% e −20% → × 0,96 (perda de 4%)'],
        ['Grandezas inversamente proporcionais', 'O produto entre elas é constante', '6 agentes em 10 dias = 12 agentes em 5 dias'],
        ['Probabilidade clássica', 'Casos favoráveis ÷ casos possíveis', 'Dado: P(par) = 3/6 = 1/2'],
      ],
    },
  },
  'rlm-argumentacao-diagramas-silogismos': {
    tabelaComparativa: {
      titulo: 'Formas de Argumento: Válidas e Falaciosas',
      colunas: ['Forma', 'Estrutura', 'Validade'],
      linhas: [
        ['Modus ponens', 'p → q; p; logo q', 'Válido'],
        ['Modus tollens', 'p → q; ¬q; logo ¬p', 'Válido'],
        ['Afirmação do consequente', 'p → q; q; logo p', 'Inválido (falácia)'],
        ['Negação do antecedente', 'p → q; ¬p; logo ¬q', 'Inválido (falácia)'],
        ['Silogismo hipotético', 'p → q; q → r; logo p → r', 'Válido'],
        ['Silogismo disjuntivo', 'p ∨ q; ¬p; logo q', 'Válido'],
      ],
    },
  },
  'rlm-conjuntos-combinatoria': {
    tabelaComparativa: {
      titulo: 'Ferramentas de Contagem',
      colunas: ['Ferramenta', 'Quando usar', 'Fórmula'],
      linhas: [
        ['Princípio fundamental da contagem', 'Etapas sucessivas e independentes', 'Multiplicar as possibilidades de cada etapa'],
        ['Permutação simples', 'Ordenar todos os n elementos', 'P(n) = n!'],
        ['Permutação com repetição', 'Elementos repetidos (anagramas)', 'n! ÷ (a! · b! · …)'],
        ['Arranjo', 'A ordem importa, escolhendo p de n', 'A(n, p) = n! ÷ (n − p)!'],
        ['Combinação', 'A ordem não importa', 'C(n, p) = n! ÷ [p! · (n − p)!]'],
        ['Três conjuntos', 'Contar elementos sem duplicar interseções', 'n(A∪B∪C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C)'],
      ],
    },
  },
  'rlm-matrizes-sistemas-juros-compostos': {
    tabelaComparativa: {
      titulo: 'Matrizes, Sistemas e Juros',
      colunas: ['Tema', 'Regra', 'Atenção'],
      linhas: [
        ['Produto de matrizes', 'Existe se o número de colunas de A é igual ao de linhas de B; o resultado tem as linhas de A e as colunas de B', 'Não é comutativo: em geral AB ≠ BA'],
        ['Determinante 2×2', 'ad − bc', 'det(A · B) = det(A) · det(B)'],
        ['Sistema linear', 'SPD: solução única (det ≠ 0) · SPI: infinitas soluções · SI: nenhuma solução', 'A regra de Cramer exige det ≠ 0'],
        ['Juros simples', 'M = C · (1 + i · t)', 'Crescimento linear'],
        ['Juros compostos', 'M = C · (1 + i)^t', 'Crescimento exponencial; taxa e tempo na mesma unidade'],
      ],
    },
  },

  // ---------------- INFORMÁTICA ----------------
  'seguranca-informacao-malware': {
    dicasProva: [
      'Ransomware criptografa os dados e cobra resgate; spyware espiona; trojan se disfarça de programa legítimo; worm se propaga sozinho pela rede; vírus precisa de arquivo hospedeiro e de execução.',
      'Pilares (CID): confidencialidade, integridade e disponibilidade. A assinatura digital garante autenticidade, integridade e não repúdio, mas não garante confidencialidade.',
      'Phishing engana o usuário para roubar dados; pharming adultera o DNS e leva a um site falso mesmo quando o endereço é digitado corretamente.',
    ],
  },
  'redes-protocolos-nuvem-navegadores': {
    tabelaComparativa: {
      titulo: 'Protocolos de Internet e Portas Padrão',
      colunas: ['Protocolo', 'Função', 'Porta padrão'],
      linhas: [
        ['HTTP / HTTPS', 'Transferência de páginas; o HTTPS cifra a comunicação com TLS', '80 / 443'],
        ['DNS', 'Traduz nomes de domínio em endereços IP', '53'],
        ['SMTP', 'Envio de e-mail', '25 (587 com autenticação)'],
        ['POP3 / IMAP', 'Recebimento: o POP3 baixa as mensagens; o IMAP as mantém sincronizadas no servidor', '110 / 143 (995 / 993 com TLS)'],
        ['FTP', 'Transferência de arquivos', '20 (dados) e 21 (controle)'],
        ['SSH', 'Acesso remoto seguro', '22'],
      ],
    },
  },
  'sistemas-operacionais-office-backup': {
    tabelaComparativa: {
      titulo: 'Tipos de Backup',
      colunas: ['Tipo', 'O que copia', 'Marca o arquivo como copiado?'],
      linhas: [
        ['Completo (normal)', 'Todos os arquivos selecionados', 'Sim'],
        ['Incremental', 'Alterados desde o último backup, completo ou incremental', 'Sim — a restauração exige o completo e todos os incrementais'],
        ['Diferencial', 'Alterados desde o último backup completo', 'Não — a restauração exige o completo e o último diferencial'],
        ['Cópia', 'Todos os selecionados, sem afetar a rotina', 'Não'],
        ['Diário', 'Alterados no dia', 'Não'],
      ],
    },
  },
  'inf-windows-linux-comandos-permissoes': {
    tabelaComparativa: {
      titulo: 'Linux: Diretórios, Comandos e Permissões',
      colunas: ['Diretório ou comando', 'Função', 'Exemplo'],
      linhas: [
        ['/etc', 'Arquivos de configuração do sistema', '/etc/passwd'],
        ['/home', 'Diretórios pessoais dos usuários', '/home/maria'],
        ['/root', 'Diretório do superusuário', '—'],
        ['/var', 'Dados variáveis, como logs e filas', '/var/log'],
        ['chmod (octal)', 'r = 4, w = 2, x = 1 para dono, grupo e outros', 'chmod 754 → rwx r-x r--'],
        ['pwd · cd · ls -l · rm -r', 'Mostrar diretório atual · mudar de diretório · listar com detalhes · remover recursivamente', '—'],
      ],
    },
  },
  'inf-office-calc-navegadores-lgpd': {
    tabelaComparativa: {
      titulo: 'Planilhas e LGPD',
      colunas: ['Recurso', 'Regra', 'Exemplo'],
      linhas: [
        ['Referência relativa x absoluta', 'O cifrão fixa linha e/ou coluna ao copiar a fórmula', '=A1*$B$1'],
        ['PROCV', 'Procura um valor na 1ª coluna da matriz e retorna o da coluna indicada', '=PROCV(A2;D:F;3;0) — 0 = correspondência exata'],
        ['SE', 'Teste lógico com um retorno para verdadeiro e outro para falso', '=SE(B2>=7;"Aprovado";"Reprovado")'],
        ['SOMASE e CONT.SE', 'Somam ou contam as células que atendem a um critério', '=CONT.SE(C:C;">100")'],
        ['LGPD — bases legais (art. 7º)', 'O consentimento é só uma das dez bases; outras: obrigação legal, políticas públicas, proteção da vida e legítimo interesse', 'Dados sensíveis têm regime próprio (art. 11)'],
      ],
    },
  },

  // ---------------- CONTABILIDADE ----------------
  'contab-cpc00-equacao': {
    tabelaComparativa: {
      titulo: 'Situações Patrimoniais',
      colunas: ['Situação', 'Equação', 'Interpretação'],
      linhas: [
        ['Equação fundamental', 'A = P + PL', 'Origens (passivo e PL) = aplicações (ativo)'],
        ['Situação líquida positiva', 'A > P → PL > 0', 'O ativo cobre as obrigações com sobra'],
        ['Situação líquida nula', 'A = P → PL = 0', 'Patrimônio todo financiado por terceiros'],
        ['Passivo a descoberto', 'A < P → PL < 0', 'O ativo não basta para pagar as dívidas'],
        ['Inexistência de passivo', 'P = 0 → A = PL', 'Patrimônio todo financiado por capital próprio'],
      ],
    },
    dicasProva: [
      'Características qualitativas fundamentais (CPC 00 R2): relevância e representação fidedigna. De melhoria: comparabilidade, verificabilidade, tempestividade e compreensibilidade.',
      'Ativo é recurso econômico presente controlado pela entidade em razão de eventos passados; passivo é obrigação presente de transferir recurso econômico.',
      'Passivo a descoberto significa PL negativo: o ativo é menor que as obrigações com terceiros.',
    ],
  },
  'contab-bp-dre-lei6404': {
    tabelaComparativa: {
      titulo: 'Grupos do Balanço Patrimonial e Estrutura da DRE',
      colunas: ['Grupo', 'Conteúdo', 'Exemplos ou base'],
      linhas: [
        ['Ativo circulante', 'Realizável até o fim do exercício seguinte', 'Caixa, bancos, estoques, clientes'],
        ['Ativo não circulante', 'Realizável a longo prazo, investimentos, imobilizado e intangível', 'Imóveis, máquinas, marcas e patentes'],
        ['Passivo circulante', 'Exigível até o fim do exercício seguinte', 'Fornecedores, salários a pagar'],
        ['Passivo não circulante', 'Exigível após o exercício seguinte', 'Empréstimos de longo prazo'],
        ['Patrimônio líquido', 'Capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, ações em tesouraria e prejuízos acumulados', 'Art. 182 da Lei 6.404/76'],
        ['DRE', 'Receita bruta − deduções = receita líquida − CMV = lucro bruto − despesas operacionais = resultado antes do IR', 'Art. 187 da Lei 6.404/76'],
      ],
    },
  },
  'contab-estoques-depreciacao-provisoes': {
    tabelaComparativa: {
      titulo: 'Estoques, Depreciação e Provisões',
      colunas: ['Tema', 'Regra', 'Efeito ou observação'],
      linhas: [
        ['PEPS (FIFO)', 'Primeiro que entra, primeiro que sai', 'Com preços em alta: menor CMV, maior lucro e estoque final mais alto'],
        ['Média ponderada móvel', 'Custo médio recalculado a cada entrada', 'Resultado intermediário'],
        ['UEPS (LIFO)', 'Último que entra, primeiro que sai', 'Vedado pelo CPC 16 e pelo fisco'],
        ['CMV', 'EI + compras − EF', 'Fórmula base do custo das mercadorias vendidas'],
        ['Depreciação linear', '(Custo − valor residual) ÷ vida útil', 'Despesa igual em cada período'],
        ['Provisão x passivo contingente (CPC 25)', 'Saída provável e estimável: reconhece provisão · Possível: só divulga em nota · Remota: nada', 'Ativo contingente não é reconhecido'],
      ],
    },
  },
  'cont-escrituracao-partidas-dobradas': {
    tabelaComparativa: {
      titulo: 'Natureza das Contas e Fórmulas de Lançamento',
      colunas: ['Conta ou fórmula', 'Natureza', 'Aumenta com / diminui com'],
      linhas: [
        ['Ativo', 'Devedora', 'Débito / crédito'],
        ['Despesa', 'Devedora', 'Débito / crédito'],
        ['Passivo', 'Credora', 'Crédito / débito'],
        ['Patrimônio líquido', 'Credora', 'Crédito / débito'],
        ['Receita', 'Credora', 'Crédito / débito'],
        ['Fórmulas de lançamento', '1ª: um débito e um crédito · 2ª: um débito e vários créditos · 3ª: vários débitos e um crédito · 4ª: vários débitos e vários créditos', 'Em todas, a soma dos débitos é igual à dos créditos'],
      ],
    },
  },
  'cont-mercadorias-peps-mpm-tributos': {
    tabelaComparativa: {
      titulo: 'Operações com Mercadorias',
      colunas: ['Item', 'Tratamento', 'Efeito'],
      linhas: [
        ['Tributos recuperáveis (ICMS, PIS e COFINS não cumulativos)', 'Não integram o custo; vão para o ativo como tributo a recuperar', 'Reduzem o custo de aquisição'],
        ['Frete e seguro na compra', 'Integram o custo de aquisição', 'Aumentam o valor do estoque'],
        ['Devolução de compras', 'Reduz as compras e o estoque', 'Estorna também os tributos recuperáveis'],
        ['Abatimento sobre compras', 'Reduz o custo das compras', 'Não há devolução física'],
        ['Descontos incondicionais x condicionais', 'Incondicionais reduzem custo ou receita; condicionais são resultado financeiro', 'Incondicionais constam da nota fiscal'],
        ['Frete sobre vendas', 'Despesa de venda', 'Não entra no CMV'],
      ],
    },
  },
  'cont-imobilizado-intangivel-impairment': {
    tabelaComparativa: {
      titulo: 'Imobilizado, Intangível e Impairment',
      colunas: ['Conceito', 'Regra', 'Fonte'],
      linhas: [
        ['Valor depreciável', 'Custo − valor residual', 'CPC 27'],
        ['Depreciação, amortização e exaustão', 'Depreciação: bens tangíveis · Amortização: intangíveis de vida definida · Exaustão: recursos naturais', '—'],
        ['Terrenos', 'Não se depreciam', 'Vida útil indefinida'],
        ['Intangível de vida útil indefinida', 'Não é amortizado; teste de recuperabilidade ao menos anual', 'CPC 04'],
        ['Goodwill', 'Não é amortizado; testado anualmente', 'CPC 01 e CPC 15'],
        ['Perda por impairment', 'Quando o valor contábil supera o recuperável (o maior entre valor justo líquido de despesas de venda e valor em uso)', 'CPC 01'],
      ],
    },
  },
  'cont-dfc-dmpl-dva-analise': {
    tabelaComparativa: {
      titulo: 'Índices de Liquidez, Endividamento e DFC',
      colunas: ['Índice ou demonstração', 'Fórmula ou conteúdo', 'Leitura'],
      linhas: [
        ['Liquidez corrente', 'AC ÷ PC', 'Acima de 1: o ativo de curto prazo cobre as dívidas de curto prazo'],
        ['Liquidez seca', '(AC − estoques) ÷ PC', 'Exclui os estoques'],
        ['Liquidez imediata', 'Disponível ÷ PC', 'Só caixa e equivalentes'],
        ['Liquidez geral', '(AC + RLP) ÷ (PC + PNC)', 'Visão de longo prazo'],
        ['Endividamento', '(PC + PNC) ÷ PL ou ÷ ativo total', 'Dependência de capital de terceiros'],
        ['DFC (CPC 03)', 'Fluxos das atividades operacionais, de investimento e de financiamento', 'Juros pagos podem ser classificados como operacionais ou de financiamento'],
      ],
    },
  },

  // ---------------- ESTATÍSTICA ----------------
  'estat-posicao-dispersao': {
    tabelaComparativa: {
      titulo: 'Medidas de Posição e de Dispersão',
      colunas: ['Medida', 'Cálculo', 'Observação'],
      linhas: [
        ['Média', 'Soma dos valores ÷ quantidade', 'Sensível a valores extremos'],
        ['Mediana', 'Valor central do rol ordenado; com n par, média dos dois centrais', 'Resistente a outliers'],
        ['Moda', 'Valor mais frequente', 'Pode haver mais de uma ou nenhuma'],
        ['Variância populacional', 'Σ(x − μ)² ÷ N', '—'],
        ['Variância amostral', 'Σ(x − x̄)² ÷ (n − 1)', 'O divisor n − 1 corrige o viés da estimativa'],
        ['Desvio padrão e CV', 'DP = √variância · CV = DP ÷ média', 'O CV compara a dispersão de grandezas diferentes'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'MMM',
        significado: 'Média, Mediana, Moda',
        aplicacao: 'As três medidas de tendência central. Coincidem na distribuição simétrica; na assimetria positiva, moda < mediana < média.',
      },
    ],
    dicasProva: [
      'Somar uma constante a todos os dados soma o mesmo valor à média e não altera variância nem desvio padrão; multiplicar por k multiplica a média por k, o DP por |k| e a variância por k².',
      'A mediana exige o rol (dados ordenados): esquecer de ordenar é um erro a evitar.',
      'Assimetria positiva (à direita): moda < mediana < média; negativa (à esquerda): média < mediana < moda.',
    ],
  },
  'estat-probabilidade-bayes': {
    tabelaComparativa: {
      titulo: 'Regras de Probabilidade',
      colunas: ['Regra', 'Fórmula', 'Quando usar'],
      linhas: [
        ['União', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Enunciados com "ou"'],
        ['Mutuamente exclusivos', 'P(A ∩ B) = 0, logo P(A ∪ B) = P(A) + P(B)', 'Eventos que não ocorrem juntos'],
        ['Independentes', 'P(A ∩ B) = P(A) · P(B)', 'Um evento não altera o outro'],
        ['Condicional', 'P(A | B) = P(A ∩ B) ÷ P(B)', 'Enunciados com "dado que" ou "sabendo que"'],
        ['Complementar', 'P(Aᶜ) = 1 − P(A)', 'Enunciados com "pelo menos um"'],
        ['Teorema de Bayes', 'P(A | B) = P(B | A) · P(A) ÷ P(B)', 'Atualizar a probabilidade diante de uma evidência'],
      ],
    },
  },
  'estat-distribuicoes-testes': {
    tabelaComparativa: {
      titulo: 'Distribuições e Testes de Hipóteses',
      colunas: ['Item', 'Definição ou média', 'Variância ou regra'],
      linhas: [
        ['Binomial (n, p)', 'Média n · p', 'Variância n · p · (1 − p)'],
        ['Poisson (λ)', 'Média λ', 'Variância λ'],
        ['Normal (μ, σ)', 'Média μ', 'Cerca de 68% em μ ± 1σ, 95% em μ ± 2σ e 99,7% em μ ± 3σ'],
        ['Erro tipo I', 'Rejeitar H0 verdadeira', 'Probabilidade α (nível de significância)'],
        ['Erro tipo II', 'Não rejeitar H0 falsa', 'Probabilidade β; o poder do teste é 1 − β'],
        ['p-valor', 'Probabilidade de um resultado tão extremo quanto o observado, se H0 for verdadeira', 'Rejeita-se H0 quando p-valor < α'],
      ],
    },
  },
  'est-separatrizes-boxplot-assimetria': {
    tabelaComparativa: {
      titulo: 'Separatrizes, Box-Plot e Forma da Distribuição',
      colunas: ['Medida', 'Definição', 'Uso'],
      linhas: [
        ['Quartis', 'Q1 (25%), Q2 = mediana (50%) e Q3 (75%)', 'Dividem o rol em 4 partes'],
        ['Percentis', 'Dividem o rol em 100 partes', 'P50 é a mediana'],
        ['Amplitude interquartílica', 'IQR = Q3 − Q1', 'Dispersão dos 50% centrais'],
        ['Outliers no box-plot', 'Abaixo de Q1 − 1,5 · IQR ou acima de Q3 + 1,5 · IQR', 'Aparecem fora dos bigodes'],
        ['Coeficiente de variação', 'DP ÷ média', 'Critério usual: até 15% baixa dispersão, de 15% a 30% média, acima de 30% alta'],
        ['Curtose', 'Mesocúrtica (como a normal), leptocúrtica (pico alto) e platicúrtica (achatada)', 'Descreve o achatamento da curva'],
      ],
    },
  },
  'est-condicional-bayes': {
    tabelaComparativa: {
      titulo: 'Independência, Exclusividade e Bayes',
      colunas: ['Conceito', 'Definição', 'Armadilha'],
      linhas: [
        ['Eventos independentes', 'P(A ∩ B) = P(A) · P(B)', 'Independência não é o mesmo que exclusividade'],
        ['Mutuamente exclusivos', 'P(A ∩ B) = 0', 'Com probabilidades positivas, eventos exclusivos nunca são independentes'],
        ['Probabilidade condicional', 'P(A | B) = P(A ∩ B) ÷ P(B)', 'P(A | B) em geral é diferente de P(B | A)'],
        ['Probabilidade total', 'P(B) = Σ P(B | Aᵢ) · P(Aᵢ)', 'Os Aᵢ precisam formar uma partição'],
        ['Bayes (a posteriori)', 'P(Aᵢ | B) = P(B | Aᵢ) · P(Aᵢ) ÷ P(B)', 'Em condições raras, até testes precisos geram muitos falsos positivos'],
      ],
    },
  },
  'est-distribuicoes-continuas-normal-exp': {
    tabelaComparativa: {
      titulo: 'Distribuições Contínuas e Teorema Central do Limite',
      colunas: ['Distribuição', 'Característica', 'Uso ou fórmula'],
      linhas: [
        ['Normal', 'Simétrica; média = mediana = moda; regra 68-95-99,7', 'Padronização Z = (X − μ) ÷ σ'],
        ['Uniforme contínua (a, b)', 'Densidade constante no intervalo', 'Média (a + b) ÷ 2 · Variância (b − a)² ÷ 12'],
        ['Exponencial (λ)', 'Falta de memória', 'Média 1 ÷ λ; modela o tempo entre eventos'],
        ['t de Student', 'Caudas mais pesadas; aproxima-se da normal com mais graus de liberdade', 'σ desconhecido e amostras pequenas'],
        ['Qui-quadrado', 'Assimétrica à direita, só valores positivos', 'Testes de aderência e de independência'],
        ['Teorema Central do Limite', 'A média amostral tende à normal quando n é grande (n ≥ 30 como referência)', 'Vale para qualquer distribuição com variância finita'],
      ],
    },
  },
  'est-amostragem-ic-regressao': {
    tabelaComparativa: {
      titulo: 'Amostragem, Intervalo de Confiança e Regressão',
      colunas: ['Técnica ou conceito', 'Como funciona', 'Quando usar ou atenção'],
      linhas: [
        ['Aleatória simples', 'Todos os elementos têm a mesma chance', 'População homogênea'],
        ['Sistemática', 'Seleciona um elemento a cada k da lista', 'Lista ordenada sem periodicidade'],
        ['Estratificada', 'Divide a população em estratos homogêneos e sorteia em cada um', 'Grupos com características diferentes entre si'],
        ['Por conglomerados', 'Sorteia grupos inteiros, heterogêneos internamente', 'Reduz custo logístico'],
        ['Intervalo de confiança', 'x̄ ± z · σ ÷ √n', 'Aumentar n reduz a margem; aumentar a confiança amplia o intervalo'],
        ['Regressão linear (MQO)', 'ŷ = a + b · x; R² é a proporção da variação explicada', 'r vai de −1 a 1; correlação não implica causalidade'],
      ],
    },
  },

  // ---------------- TI (POLÍCIA FEDERAL) ----------------
  'ti-pf-bd-sql-acid': {
    tabelaComparativa: {
      titulo: 'Propriedades ACID das Transações',
      colunas: ['Propriedade', 'Significado', 'Exemplo'],
      linhas: [
        ['Atomicidade', 'Tudo ou nada', 'A transferência debita e credita, ou não faz nenhuma das duas operações'],
        ['Consistência', 'Leva o banco de um estado válido a outro', 'Restrições e chaves continuam respeitadas'],
        ['Isolamento', 'Transações concorrentes não interferem entre si', 'Níveis de isolamento controlam leituras sujas'],
        ['Durabilidade', 'Depois do COMMIT, o resultado persiste mesmo após falha', 'Garantida pelo log de transações'],
      ],
    },
    dicasProva: [
      'WHERE filtra linhas antes do agrupamento; HAVING filtra grupos depois do GROUP BY e pode usar funções de agregação.',
      'A chave estrangeira garante integridade referencial: o valor deve existir na chave primária referenciada, ou ser nulo se permitido.',
      'INNER JOIN retorna só as linhas com correspondência; LEFT JOIN retorna todas as linhas da tabela da esquerda, com NULL onde não houver par.',
    ],
  },
  'ti-pf-redes-osi-tcpip-cidr': {
    tabelaComparativa: {
      titulo: 'Camadas do Modelo OSI',
      colunas: ['Camada', 'Função', 'Exemplos'],
      linhas: [
        ['7 — Aplicação', 'Serviços de rede para o usuário', 'HTTP, DNS, SMTP'],
        ['6 — Apresentação', 'Formato, criptografia e compressão dos dados', 'Codificação de caracteres, JPEG'],
        ['5 — Sessão', 'Abertura, controle e encerramento do diálogo', 'Sincronização de sessões'],
        ['4 — Transporte', 'Comunicação fim a fim', 'TCP (orientado a conexão) e UDP (sem conexão)'],
        ['3 — Rede', 'Endereçamento lógico e roteamento', 'IP, ICMP; roteadores'],
        ['2 — Enlace', 'Endereçamento físico (MAC) e quadros', 'Ethernet; switches'],
        ['1 — Física', 'Transmissão de bits pelo meio', 'Cabos, fibra, sinais de rádio'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'FERTSAA',
        significado: 'Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação',
        aplicacao: 'As sete camadas do modelo OSI, de baixo para cima.',
      },
    ],
    dicasProva: [
      'Hosts utilizáveis numa sub-rede /n: 2^(32 − n) − 2 (descontam-se rede e broadcast). Ex.: /24 = 254 hosts; /26 = 62.',
      'TCP é orientado a conexão, confiável e ordenado (three-way handshake); UDP é sem conexão, mais leve e sem garantia de entrega.',
      'O modelo TCP/IP tem 4 camadas: acesso à rede, internet, transporte e aplicação.',
    ],
  },
  'ti-pf-python-dados': {
    tabelaComparativa: {
      titulo: 'Estruturas de Dados em Python',
      colunas: ['Estrutura', 'Característica', 'Exemplo'],
      linhas: [
        ['Lista', 'Mutável, ordenada, aceita duplicados', '[1, 2, 3] · lista.append(4)'],
        ['Tupla', 'Imutável e ordenada', '(1, 2, 3)'],
        ['Dicionário', 'Pares chave-valor; chaves únicas e imutáveis', '{"uf": "MA"}'],
        ['Conjunto (set)', 'Sem duplicados e sem ordem', '{1, 2, 3}'],
        ['Fatiamento', 'lista[início:fim:passo]; o fim não é incluído', '[10, 20, 30, 40][1:3] → [20, 30]'],
        ['Índice negativo', 'Conta a partir do fim', 'lista[-1] é o último elemento'],
      ],
    },
  },
  'ti-modelagem-mer-normalizacao': {
    tabelaComparativa: {
      titulo: 'Formas Normais e Cardinalidade',
      colunas: ['Forma ou conceito', 'Exigência', 'Elimina ou implica'],
      linhas: [
        ['1FN', 'Atributos atômicos, sem grupos repetidos', 'Atributos multivalorados'],
        ['2FN', '1FN e todo atributo não chave depende da chave inteira', 'Dependência parcial (chave composta)'],
        ['3FN', '2FN e nenhum atributo não chave depende de outro não chave', 'Dependência transitiva'],
        ['BCNF', 'Todo determinante é chave candidata', 'Anomalias que a 3FN ainda permite'],
        ['Cardinalidade', '1:1, 1:N e N:N', 'O relacionamento N:N vira tabela associativa no modelo relacional'],
      ],
    },
  },
  'ti-sql-avancado-acid': {
    tabelaComparativa: {
      titulo: 'Ordem Lógica de Execução de uma Consulta SQL',
      colunas: ['Ordem', 'Cláusula', 'Função'],
      linhas: [
        ['1', 'FROM e JOIN', 'Define e combina as tabelas'],
        ['2', 'WHERE', 'Filtra linhas'],
        ['3', 'GROUP BY', 'Agrupa as linhas'],
        ['4', 'HAVING', 'Filtra os grupos'],
        ['5', 'SELECT', 'Projeta colunas e expressões (os apelidos nascem aqui)'],
        ['6', 'ORDER BY', 'Ordena o resultado (pode usar os apelidos do SELECT)'],
        ['7', 'LIMIT ou FETCH', 'Limita a quantidade de linhas'],
      ],
    },
  },
  'ti-redes-osi-seguranca-owasp': {
    tabelaComparativa: {
      titulo: 'Criptografia e Ataques Web',
      colunas: ['Conceito', 'Definição', 'Exemplo ou prevenção'],
      linhas: [
        ['Criptografia simétrica', 'A mesma chave cifra e decifra', 'AES'],
        ['Criptografia assimétrica', 'Par de chaves: pública e privada', 'RSA'],
        ['Hash', 'Resumo de tamanho fixo e irreversível', 'SHA-256'],
        ['Assinatura digital', 'Hash cifrado com a chave privada do emissor', 'Garante autenticidade, integridade e não repúdio'],
        ['SQL injection', 'Comandos SQL injetados por entradas não tratadas', 'Consultas parametrizadas'],
        ['XSS', 'Scripts injetados e executados no navegador da vítima', 'Escapar a saída e usar política de segurança de conteúdo (CSP)'],
      ],
    },
  },
  'ti-bigdata-ml-python-engenharia': {
    tabelaComparativa: {
      titulo: 'Big Data, Aprendizado de Máquina e APIs',
      colunas: ['Conceito', 'Definição', 'Exemplo ou atenção'],
      linhas: [
        ['5 Vs do Big Data', 'Volume, velocidade, variedade, veracidade e valor', '—'],
        ['OLTP x OLAP', 'OLTP: transações do dia a dia, modelo normalizado · OLAP: análise de dados históricos, modelo dimensional', 'Data warehouse é OLAP'],
        ['Aprendizado supervisionado', 'Treina com dados rotulados', 'Classificação e regressão'],
        ['Aprendizado não supervisionado', 'Treina sem rótulos', 'Clusterização (k-means)'],
        ['Overfitting', 'O modelo decora o treino e generaliza mal', 'Validação cruzada e regularização'],
        ['API REST', 'Recursos acessados por métodos HTTP (GET, POST, PUT, DELETE), sem estado entre requisições', '—'],
      ],
    },
  },

  // ---------------- FÍSICA (PRF) ----------------
  'fis-estatica-hidrostatica-optica': {
    miniQuizFixacao: [
      {
        pergunta: 'Os retrovisores externos dos veículos usam espelho convexo porque ele:',
        opcoes: [
          'forma imagens reais e ampliadas dos veículos que vêm atrás',
          'amplia o campo visual, formando imagens virtuais, direitas e menores',
          'forma imagens invertidas e do mesmo tamanho do objeto',
          'concentra a luz em um feixe paralelo, como o farol',
        ],
        corretaIndex: 1,
        explicacao: 'O espelho convexo sempre forma imagem virtual, direita e menor, o que aumenta o campo de visão. O feixe paralelo do farol vem de espelho côncavo parabólico com a lâmpada no foco.',
      },
      {
        pergunta: 'Num macaco hidráulico, o êmbolo maior tem área 10 vezes maior que a do menor. Uma força de 100 N no êmbolo menor produz no maior uma força de:',
        opcoes: ['10 N', '100 N', '1.000 N', '10.000 N'],
        corretaIndex: 2,
        explicacao: 'Princípio de Pascal: F₁/A₁ = F₂/A₂. Se A₂ = 10·A₁, então F₂ = 10·F₁ = 1.000 N. O ganho de força é compensado pelo deslocamento 10 vezes menor do êmbolo maior.',
      },
    ],
  },

  // ---------------- QUÍMICA (BOMBEIROS) ----------------
  'qui-combustao-gases-estequiometria': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Combustão completa de hidrocarboneto gera CO₂ e H₂O; a incompleta, com pouco oxigênio, gera monóxido de carbono (tóxico) e fuligem.',
      'Nas CNTP, 1 mol de gás ideal ocupa 22,4 L; em PV = nRT, a temperatura deve estar em kelvin (K = °C + 273).',
      'Toda combustão é exotérmica (ΔH < 0): libera calor. Reação endotérmica absorve calor (ΔH > 0).',
    ],
  },
  'qui-acidos-bases-solucoes-perigosos': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Diluir não altera a quantidade de soluto: C₁·V₁ = C₂·V₂.',
      'A 25 °C, pH + pOH = 14: pH 7 é neutro, abaixo de 7 é ácido e acima é básico. Cada unidade de pH equivale a 10 vezes mais ou menos H⁺.',
      'No diamante de Hommel cada cor recebe grau de 0 (mínimo) a 4 (máximo); o W cortado no campo branco indica que o produto reage com água.',
    ],
    secoesExtras: [
      {
        titulo: 'Ácidos, Bases e Neutralização',
        conteudo:
          'Segundo Arrhenius, ácido é a substância que libera H⁺ (na forma de H₃O⁺) em água, e base é a que libera OH⁻. A neutralização entre ácido e base produz sal e água; para que seja total, o número de mols de H⁺ deve ser igual ao de OH⁻. O pH mede a acidez em escala logarítmica: uma solução de pH 3 tem 100 vezes mais H⁺ que uma de pH 5. Em vazamentos, não se joga base forte concentrada sobre ácido forte concentrado: a reação é muito exotérmica e pode projetar o produto. O procedimento correto é conter, diluir quando indicado e seguir a ficha de emergência do produto.',
        pontosChave: [
          'Ácido libera H⁺; base libera OH⁻ (Arrhenius).',
          'Neutralização total: n(H⁺) = n(OH⁻).',
          'Cada unidade de pH = fator 10 na concentração de H⁺.',
        ],
      },
      {
        titulo: 'Produtos Perigosos: Classes da ONU e NFPA 704',
        conteudo:
          'No transporte, os produtos perigosos seguem as nove classes da ONU, indicadas no rótulo de risco e no painel de segurança laranja: em cima fica o número de risco e embaixo o número ONU do produto. As classes são: 1 explosivos, 2 gases, 3 líquidos inflamáveis, 4 sólidos inflamáveis, 5 oxidantes e peróxidos orgânicos, 6 tóxicos e infectantes, 7 radioativos, 8 corrosivos e 9 substâncias perigosas diversas. Em instalações fixas, usa-se o diamante de Hommel (NFPA 704): azul para saúde, vermelho para inflamabilidade, amarelo para reatividade e branco para riscos específicos.',
        pontosChave: [
          'Painel laranja: número de risco em cima, número ONU embaixo.',
          'Classe 3 = líquidos inflamáveis · Classe 8 = corrosivos.',
          'Hommel: azul saúde, vermelho inflamabilidade, amarelo reatividade, branco risco específico.',
        ],
      },
    ],
  },
  'qui-oxirreducao-organica-incendio': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Oxidação é perda de elétrons (o NOX aumenta); redução é ganho de elétrons (o NOX diminui).',
      'O agente oxidante sofre redução e o agente redutor sofre oxidação — a banca pode inverter.',
      'Ponto de fulgor: o vapor inflama em contato com chama, mas a chama não se mantém · Ponto de combustão: a chama se mantém · Ponto de ignição: inflama sem chama, só pelo calor.',
    ],
  },

  // ---------------- FÍSICA (BOMBEIROS E CFO) ----------------
  'fis-termodinamica-calorimetria': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Conversão: T_C/5 = (T_F − 32)/9 = (T_K − 273)/5. Uma variação de 1 °C equivale a 1 K e a 1,8 °F.',
      'Irradiação é a única forma de propagação de calor que ocorre no vácuo; a convecção exige fluido.',
      '1ª Lei: ΔU = Q − W. Gás que recebe calor sem realizar trabalho aumenta sua energia interna.',
    ],
    secoesExtras: [
      {
        titulo: 'Mudanças de Estado e Calor Latente',
        conteudo:
          'Durante a mudança de estado de uma substância pura, a temperatura permanece constante enquanto o calor latente é trocado (Q = m·L). Para a água sob pressão normal, a fusão ocorre a 0 °C, com calor latente de cerca de 80 cal/g, e a vaporização a 100 °C, com cerca de 540 cal/g. Por isso o vapor a 100 °C queima mais que a água líquida na mesma temperatura: ao condensar sobre a pele, libera o calor latente além do calor sensível. No combate a incêndio, a grande quantidade de calor que a água absorve ao vaporizar explica sua eficiência no resfriamento.',
        pontosChave: [
          'Na mudança de estado, a temperatura não varia.',
          'Água: L de fusão ≈ 80 cal/g · L de vaporização ≈ 540 cal/g.',
          'Vapor queima mais porque libera calor latente ao condensar.',
        ],
      },
      {
        titulo: 'Transformações Gasosas e a 1ª Lei da Termodinâmica',
        conteudo:
          'Para um gás ideal, P·V/T é constante, com a temperatura em kelvin. Na transformação isotérmica a temperatura não varia, a energia interna também não (ΔU = 0) e todo o calor vira trabalho (Q = W). Na isobárica, a pressão é constante e o trabalho vale W = P·ΔV. Na isovolumétrica não há trabalho, e todo o calor altera a energia interna. Na adiabática não há troca de calor (Q = 0), logo ΔU = −W: a compressão rápida aquece o gás, e a expansão rápida o resfria, como na saída de um extintor de CO₂.',
        pontosChave: [
          'Isotérmica: ΔU = 0 e Q = W.',
          'Isovolumétrica: W = 0.',
          'Adiabática: Q = 0 e ΔU = −W.',
        ],
      },
    ],
  },
  'fis-hidrostatica-eletricidade': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Stevin: P = P₀ + d·g·h. Na água, a pressão aumenta cerca de 1 atm a cada 10 m de profundidade.',
      'Pascal: a pressão aplicada num fluido se transmite integralmente, logo F₁/A₁ = F₂/A₂ (prensa e desencarcerador hidráulicos).',
      'Lei de Ohm: U = R·i; potência P = U·i. Em série a corrente é a mesma em todos os resistores; em paralelo, a tensão é a mesma.',
    ],
  },
  'fis-mecanica-dinamica-energia': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Para converter km/h em m/s divide-se por 3,6; de m/s para km/h, multiplica-se por 3,6.',
      'A equação de Torricelli (v² = v₀² + 2·a·ΔS) resolve o MRUV quando o tempo não é dado.',
      'Na queda livre, desprezada a resistência do ar, todos os corpos caem com a mesma aceleração g, qualquer que seja a massa.',
    ],
    secoesExtras: [
      {
        titulo: 'Leis de Newton e Atrito',
        conteudo:
          'A 1ª Lei (inércia) afirma que um corpo mantém o repouso ou o movimento retilíneo uniforme quando a resultante das forças é nula — por isso o cinto de segurança é indispensável numa frenagem brusca. A 2ª Lei relaciona força resultante, massa e aceleração (F = m·a). A 3ª Lei (ação e reação) diz que as forças de interação têm mesma intensidade e direção e sentidos opostos, mas atuam em corpos diferentes, por isso nunca se anulam entre si. O atrito estático impede o deslizamento até um valor máximo (μe·N); em movimento atua o atrito cinético (μc·N), em geral menor.',
        pontosChave: [
          'Inércia explica o uso do cinto de segurança.',
          'F = m·a.',
          'Ação e reação atuam em corpos diferentes.',
        ],
      },
      {
        titulo: 'Energia, Impulso e Quantidade de Movimento',
        conteudo:
          'A energia mecânica é a soma da cinética (m·v²/2) com a potencial (m·g·h e, nas molas, k·x²/2); sem atrito, ela se conserva. Como a energia cinética cresce com o quadrado da velocidade, dobrar a velocidade quadruplica a energia a dissipar numa colisão e a distância de frenagem. O impulso (I = F·Δt) é igual à variação da quantidade de movimento (Q = m·v). Airbags e zonas de deformação aumentam o tempo de colisão e, com isso, reduzem a força média sobre os ocupantes.',
        pontosChave: [
          'Dobrar a velocidade quadruplica a energia cinética.',
          'Impulso = variação da quantidade de movimento.',
          'Mais tempo de impacto = menor força média.',
        ],
      },
    ],
  },

  // ---------------- MATEMÁTICA (CFO) ----------------
  'mat-funcoes-pa-pg-log': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Δ > 0: duas raízes reais distintas · Δ = 0: uma raiz dupla · Δ < 0: nenhuma raiz real.',
      'A soma da PG infinita só existe se |q| < 1: S∞ = a₁ ÷ (1 − q).',
      'log 2 ≈ 0,301 e log 3 ≈ 0,477 permitem estimar outros logaritmos (log 6 = log 2 + log 3).',
    ],
    secoesExtras: [
      {
        titulo: 'Função Afim e Função Quadrática',
        conteudo:
          'A função afim f(x) = a·x + b tem gráfico de reta: a é a taxa de variação (crescente se a > 0) e b é o ponto em que a reta corta o eixo y. A quadrática f(x) = a·x² + b·x + c tem gráfico de parábola, com concavidade para cima se a > 0 e para baixo se a < 0. O discriminante Δ = b² − 4ac indica quantas raízes reais existem. O vértice dá o valor máximo ou mínimo da função, ferramenta clássica em problemas de otimização de área e de lucro.',
        pontosChave: [
          'Afim: reta; a é a taxa de variação.',
          'Quadrática: a > 0 concavidade para cima.',
          'Vértice: ponto de máximo ou mínimo.',
        ],
      },
      {
        titulo: 'Exponenciais, Logaritmos e Progressões',
        conteudo:
          'Exponencial e logaritmo são funções inversas: log_b(a) = x equivale a b^x = a. As propriedades mais importantes são log(a·c) = log a + log c, log(a/c) = log a − log c e log(aⁿ) = n·log a; a mudança de base é log_b a = log a ÷ log b. Na PA, a diferença entre termos consecutivos é constante (razão r); na PG, o quociente é constante (razão q). Juros compostos, crescimento populacional e decaimento radioativo são modelados por PG ou por funções exponenciais.',
        pontosChave: [
          'Produto vira soma; quociente vira subtração; potência vira multiplicação.',
          'PA: razão somada · PG: razão multiplicada.',
          'Juros compostos seguem uma PG.',
        ],
      },
    ],
  },
  'mat-geometria-trigonometria': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Ternos pitagóricos (3, 4, 5), (5, 12, 13) e (8, 15, 17) e seus múltiplos economizam tempo.',
      'Se as dimensões dobram, a área fica 4 vezes maior e o volume, 8 vezes.',
      'Soma dos ângulos internos de um polígono de n lados: (n − 2) · 180°.',
    ],
    secoesExtras: [
      {
        titulo: 'Semelhança, Pitágoras e Razões Trigonométricas',
        conteudo:
          'Triângulos semelhantes têm ângulos iguais e lados proporcionais na razão k; as áreas ficam na razão k² e os volumes de sólidos semelhantes, na razão k³. No triângulo retângulo, o quadrado da hipotenusa é a soma dos quadrados dos catetos. As razões trigonométricas relacionam lados e ângulos: seno = oposto ÷ hipotenusa, cosseno = adjacente ÷ hipotenusa e tangente = oposto ÷ adjacente. Para os ângulos notáveis, sen 30° = 1/2, sen 45° = √2/2 e sen 60° = √3/2, com os cossenos na ordem inversa.',
        pontosChave: [
          'Semelhança: área k², volume k³.',
          'SOH-CAH-TOA.',
          'sen 30° = cos 60° = 1/2.',
        ],
      },
      {
        titulo: 'Leis dos Senos e dos Cossenos e Volumes',
        conteudo:
          'Em triângulos quaisquer, a lei dos senos (a/sen A = b/sen B = c/sen C = 2R) resolve casos com dois ângulos conhecidos, e a lei dos cossenos (a² = b² + c² − 2bc·cos A) resolve casos com dois lados e o ângulo entre eles. Nos sólidos, o volume de prismas e cilindros é a área da base vezes a altura; o de pirâmides e cones é um terço disso; o da esfera é (4/3)·π·r³, e sua superfície, 4·π·r². Lembre que 1 m³ equivale a 1.000 litros, conversão frequente em problemas de reservatórios e viaturas de combate a incêndio.',
        pontosChave: [
          'Lei dos cossenos: dois lados e o ângulo entre eles.',
          'Cone e pirâmide: um terço do prisma ou cilindro.',
          '1 m³ = 1.000 L.',
        ],
      },
    ],
  },
  'mat-combinatoria-probabilidade-matrizes': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Ordem importa → arranjo; ordem não importa → combinação. Lembre que C(n, p) = C(n, n − p).',
      'Anagramas com letras repetidas: n! dividido pelo fatorial de cada repetição (ARARA = 5! ÷ (3! · 2!) = 10).',
      'P(pelo menos um) = 1 − P(nenhum).',
    ],
    secoesExtras: [
      {
        titulo: 'Princípio Fundamental e Escolha da Técnica de Contagem',
        conteudo:
          'O princípio fundamental da contagem multiplica as possibilidades de etapas sucessivas e independentes. A pergunta decisiva é se a ordem importa: se trocar a posição dos elementos gera um resultado diferente (senhas, placas, pódio), usa-se arranjo; se não gera (comissões, grupos, apostas), usa-se combinação. Quando todos os elementos são ordenados, é permutação, dividida pelos fatoriais das repetições quando há letras repetidas. Restrições como "começar com vogal" ou "ficar juntos" devem ser tratadas primeiro.',
        pontosChave: [
          'Senha, placa, pódio: arranjo.',
          'Comissão, grupo, aposta: combinação.',
          'Trate as restrições antes de contar o resto.',
        ],
      },
      {
        titulo: 'Probabilidade e Matrizes',
        conteudo:
          'Probabilidade é a razão entre casos favoráveis e casos possíveis, quando estes são equiprováveis, e sempre fica entre 0 e 1. Para "pelo menos um", costuma ser mais rápido calcular pelo complementar: 1 − P(nenhum). Em eventos independentes, multiplicam-se as probabilidades; em eventos mutuamente exclusivos, somam-se. Nas matrizes, o produto só existe quando o número de colunas da primeira é igual ao de linhas da segunda, e o determinante de uma matriz 2×2 é ad − bc. Se o determinante é zero, a matriz não tem inversa.',
        pontosChave: [
          'Independentes: multiplica · Exclusivos: soma.',
          'Determinante zero: sem inversa.',
          'Produto de matrizes: colunas de A = linhas de B.',
        ],
      },
    ],
  },
};
