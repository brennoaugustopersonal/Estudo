import type { TopicoTeoriaItem } from './teoriaCompleta';

/**
 * Expansão Doutrinária Profunda — Parte 3 (20 novos tópicos enciclopédicos):
 * Contabilidade PF (4), Estatística PF (4), TI Avançada PF (4), Informática (2),
 * RLM (3), Estatuto PCMA (1), Estatuto GMI (1) e Legislação Imperatriz (1).
 */
export const TEORIA_EXPANSAO_PROFUNDA_3: Record<string, TopicoTeoriaItem[]> = {
  'contabilidade-pf': [
    {
      id: 'cont-escrituracao-partidas-dobradas',
      titulo: 'Escrituração Contábil, Método das Partidas Dobradas & Fatos Contábeis',
      subtitulo: 'Natureza Devedora/Credora, 4 Fórmulas de Lançamento, Livros Diário/Razão e Fatos Permutativos/Modificativos/Mistos',
      artigosOuFundamentos: [
        'Método das Partidas Dobradas (Luca Pacioli): Não há débito sem crédito correspondente; a soma dos débitos é SEMPRE igual à soma dos créditos',
        'Natureza das Contas: Ativo e Despesas têm natureza DEVEDORA (aumentam a Débito, diminuem a Crédito) | Passivo, Patrimônio Líquido e Receitas têm natureza CREDORA (aumentam a Crédito, diminuem a Débito)',
        'Contas Retificadoras: Têm natureza INVERSA ao grupo (ex.: Depreciação Acumulada e PECLD são retificadoras do Ativo → natureza CREDORA; Ações em Tesouraria e Capital a Integralizar são retificadoras do PL → natureza DEVEDORA)',
        'Fatos Contábeis: Permutativo (não altera PL), Modificativo (altera PL — aumentativo ou diminutivo) e Misto/Composto (permuta + alteração no PL, ex.: pagamento de duplicata com juros ou desconto)',
      ],
      resumoDoutrinario:
        'O Bloco III da Polícia Federal (24 itens de Contabilidade Geral) exige domínio automático da natureza das contas e das 4 fórmulas de lançamento: 1ª fórmula (1D / 1C), 2ª fórmula (1D / vários C), 3ª fórmula (vários D / 1C) e 4ª fórmula (vários D / vários C). Os livros obrigatórios principais são o Diário (ordem cronológica, com formalidades extrínsecas e intrínsecas) e o Razão (sistematiza por conta individual — obrigatório pela legislação fiscal do Lucro Real). Lembre-se: compra de mercadorias a prazo ou pagamento de dívida sem juros são fatos PERMUTATIVOS; apropriação de despesas de salários é fato MODIFICATIVO DIMINUTIVO; recebimento de duplicata com juros é fato MISTO AUMENTATIVO.',
      armadilhaBanca:
        'Achar que "Débito" significa saída de dinheiro e "Crédito" significa entrada (isso é extrato bancário, visto pela ótica do banco!). Na contabilidade da empresa, receber dinheiro no Caixa é um DÉBITO em Caixa!',
      questoesRelacionadasIds: [],
    },
    {
      id: 'cont-mercadorias-peps-mpm-tributos',
      titulo: 'Operações com Mercadorias: PEPS, MPM, CMV & Tributos Recuperáveis (ICMS/PIS/COFINS)',
      subtitulo: 'Avaliação de Estoques (CPC 16), Vedação do UEPS Fiscal, Devoluções, Abatimentos e Fretes',
      artigosOuFundamentos: [
        'Fórmula Fundamental do CMV: CMV = Estoque Inicial (EI) + Compras Líquidas (CL) − Estoque Final (EF)',
        'CPC 16 (Estoques): Mensurados pelo MENOR valor entre o CUSTO e o VALOR REALIZÁVEL LÍQUIDO (regra de prudência); UEPS (LIFO) é VEDADO pelo CPC 16 e pela legislação tributária brasileira!',
        'Em economia inflacionária (preços crescentes): PEPS gera MENOR CMV, MAIOR Estoque Final e MAIOR Lucro Bruto; MPM (Média Ponderada Móvel) gera valores intermediários',
        'Tributos Recuperáveis (ICMS, PIS/COFINS não cumulativos) NÃO integram o custo do estoque (vão para Ativo "Tributos a Recuperar"); Tributos NÃO recuperáveis (ex.: IPI para revendedor) INTEGRAM o custo do estoque; Frete na COMPRA soma ao estoque; Frete na VENDA é despesa comercial na DRE',
      ],
      resumoDoutrinario:
        'A cobrança do CEBRASPE em operações com mercadorias é cirúrgica: o frete e seguro pagos pelo comprador na aquisição de mercadorias INTEGRAM o custo dos estoques, enquanto o frete sobre vendas é despesa operacional de vendas (nunca entra no CMV!). Os descontos incondicionais (comerciais) obtidos na nota fiscal reduzem o custo de aquisição, enquanto descontos financeiros (condicionais, obtidos no pagamento antecipado) são receitas financeiras.',
      armadilhaBanca:
        'Incluir o ICMS recuperável no custo unitário das mercadorias ou afirmar que o método UEPS é permitido pelo CPC 16.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'cont-imobilizado-intangivel-impairment',
      titulo: 'Ativo Imobilizado (CPC 27), Intangível (CPC 04) & Teste de Recuperabilidade (CPC 01)',
      subtitulo: 'Valor Depreciável, Amortização, Exaustão, Goodwill e Perda por Impairment',
      artigosOuFundamentos: [
        'CPC 27 (Imobilizado): Valor Depreciável = Custo de Aquisição − Valor Residual; inicia-se quando o bem está DISPONÍVEL para uso (mesmo antes de entrar em operação efetiva!) e NÃO cessa quando o bem fica ocioso',
        'Bens NÃO depreciáveis: Terrenos (salvo benfeitorias), obras de arte/antiguidades, bens que aumentam de valor com o tempo e bens já totalmente depreciados',
        'CPC 04 (Intangível): Ativo identificável, não monetário e SEM substância física; vida útil definida sofre AMORTIZAÇÃO; vida útil indefinida (ex.: Goodwill / ágio por rentabilidade futura) NÃO amortiza — sofre Teste de Impairment ANUAL obrigatório!',
        'CPC 01 (Impairment): Valor Recuperável = MAIOR entre o Valor Justo Líquido de Despesa de Venda e o Valor em Uso; há perda se Valor Contábil > Valor Recuperável (perda em Goodwill NUNCA pode ser revertida!)',
      ],
      resumoDoutrinario:
        'No CPC 01 (Redução ao Valor Recuperável de Ativos), decore a regra em 2 passos: (1) ache o Valor Recuperável = MAIOR entre (Valor Justo líquido de vendas, Valor em Uso); (2) compare com o Valor Contábil — se Valor Contábil > Valor Recuperável, reconhece-se perda no resultado (D: Perda por Impairment / C: Perda Estimada — retificadora do Ativo). A reversão posterior da perda é permitida para ativos em geral, mas É PROIBIDA para o Goodwill (Ágio por Expectativa de Rentabilidade Futura).',
      armadilhaBanca:
        'Afirmar que a depreciação só começa quando a máquina começa a produzir (errado: começa quando está DISPONÍVEL para uso!) ou que o Goodwill é amortizado linearmente em 10 anos.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'cont-dfc-dmpl-dva-analise',
      titulo: 'DFC (CPC 03), DMPL, DVA & Análise de Balanços (Índices de Liquidez e Endividamento)',
      subtitulo: 'Fluxos Operacional, de Investimento e de Financiamento + Fórmulas de Liquidez Corrente, Seca, Geral e Imediata',
      artigosOuFundamentos: [
        'DFC (CPC 03 — 3 Atividades): Operacional (clientes, fornecedores, salários, estoques), Investimento (compra/venda de imobilizado, intangível, participações) e Financiamento (empréstimos obtidos, integralização de capital, pagamento de dividendos/principal)',
        'Obrigatoriedade da DFC (Lei 6.404/76): Obrigatória para companhias abertas e companhias fechadas com PL > R$ 2.000.000,00 na data do balanço; DVA obrigatória apenas para companhias ABERTAS',
        'Índices de Liquidez: Imediata = Disponível / PC | Corrente = AC / PC | Seca = (AC − Estoques − Desp. Antecipadas) / PC | Geral = (AC + ARLP) / (PC + PNC)',
        'Capital Circulante Líquido (CCL): CCL = Ativo Circulante (AC) − Passivo Circulante (PC)',
      ],
      resumoDoutrinario:
        'A DFC pelo Método Indireto parte do Lucro Líquido e ajusta itens que não afetaram o caixa (soma de volta Depreciação/Amortização, subtrai ganhos na venda de imobilizado e ajusta variações de capital de giro: aumento de Ativo Operacional = saída de caixa; aumento de Passivo Operacional = entrada de caixa). Atenção: o Método Direto e o Método Indireto diferem APENAS no fluxo das atividades OPERACIONAIS — os fluxos de Investimento e Financiamento são rigorosamente idênticos nos dois métodos!',
      armadilhaBanca:
        'Dizer que a compra à vista de um caminhão (imobilizado) pertence às atividades operacionais na DFC (é atividade de INVESTIMENTO!) ou que a DVA é obrigatória para todas as S.A. fechadas.',
      questoesRelacionadasIds: [],
    },
  ],

  'estatistica-pf': [
    {
      id: 'est-separatrizes-boxplot-assimetria',
      titulo: 'Separatrizes (Quartis/Percentis), Box-Plot, Coeficiente de Variação & Assimetria',
      subtitulo: 'Amplitude Interquartílica (IQR), Outliers, Comparação de Dispersão Relativa (CV) e Curtose',
      artigosOuFundamentos: [
        'Quartis: Q1 (25%), Q2 = Mediana (50%), Q3 (75%) | Amplitude Interquartílica (IQR / AIQ) = Q3 − Q1',
        'Outliers no Box-Plot (Tukey): Valores abaixo de Q1 − 1,5·IQR ou acima de Q3 + 1,5·IQR',
        'Coeficiente de Variação (CV = σ / μ × 100%): Medida ADIMENSIONAL de dispersão relativa — ideal para comparar variabilidade de variáveis com unidades ou médias diferentes',
        'Assimetria: Simétrica (Média = Mediana = Moda) | Assimétrica Positiva / à Direita (Moda < Mediana < Média) | Assimétrica Negativa / à Esquerda (Média < Mediana < Moda)',
      ],
      resumoDoutrinario:
        'Na Estatística da Polícia Federal, o Box-Plot (Diagrama de Caixa) é ferramenta frequente: a caixa vai de Q1 a Q3 (contendo exatamente os 50% centrais dos dados) com um traço interno marcando a MEDIANA (Q2 — nunca a média!). A Mediana e o IQR são medidas ROBUSTAS (pouco sensíveis a outliers), ao passo que Média, Variância e Desvio-Padrão são altamente sensíveis a valores extremos. Na curtose (achatamento): Leptocúrtica (mais afunilada/alta), Mesocúrtica (Normal) e Platicúrtica (mais achatada).',
      armadilhaBanca:
        'Afirmar que a linha central da caixa do Box-Plot representa sempre a média aritmética (é a MEDIANA!) ou que em uma distribuição assimétrica positiva a média é menor que a mediana (na positiva, a cauda longa à direita puxa a MÉDIA para cima: Mo < Md < Média).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'est-condicional-bayes',
      titulo: 'Probabilidade Condicional, Independência de Eventos & Teorema de Bayes',
      subtitulo: 'Fórmula P(A|B), Eventos Independentes vs Mutuamente Exclusivos e Probabilidade a Posteriori',
      artigosOuFundamentos: [
        'Probabilidade Condicional: P(A|B) = P(A ∩ B) / P(B), com P(B) > 0',
        'Independência Estatística: A e B são independentes ⇔ P(A ∩ B) = P(A)·P(B) ⇔ P(A|B) = P(A)',
        'Regra de Ouro: Dois eventos com probabilidades positivas que são MUTUAMENTE EXCLUSIVOS (P(A ∩ B) = 0) NUNCA são independentes (são fortemente dependentes, pois a ocorrência de um impede o outro!)',
        'Teorema de Bayes: P(A_i | B) = [P(B | A_i)·P(A_i)] / Σ [P(B | A_j)·P(A_j)]',
      ],
      resumoDoutrinario:
        'O CEBRASPE ama testar a distinção conceitual entre eventos "mutuamente exclusivos" (disjuntos: A ∩ B = ∅, logo P(A ∩ B) = 0) e eventos "independentes" (P(A ∩ B) = P(A)·P(B) > 0). Já o Teorema de Bayes resolve problemas de perícia e testes diagnósticos (ex.: probabilidade de um suspeito ser culpado dado que o teste forense deu positivo, considerando a prevalência prévia e a taxa de falsos positivos). Monte sempre uma árvore de probabilidades com as ramificações e divida o ramo favorável pela soma de todos os ramos que levam ao evento observado.',
      armadilhaBanca:
        'Afirmar que eventos mutuamente exclusivos são necessariamente independentes — FALSO! Se P(A)>0 e P(B)>0 e P(A∩B)=0, então P(A)·P(B) ≠ 0 = P(A∩B), provando que são DEPENDENTES.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'est-distribuicoes-continuas-normal-exp',
      titulo: 'Variáveis Contínuas: Normal, Uniforme, Exponencial, t-Student & Qui-Quadrado',
      subtitulo: 'Regra Empírica (68-95-99,7%), Falta de Memória da Exponencial e Teorema Central do Limite (TCL)',
      artigosOuFundamentos: [
        'Variável Contínua: A probabilidade em qualquer ponto EXATO é sempre ZERO → P(X = a) = 0, logo P(X ≤ a) = P(X < a)',
        'Regra Empírica da Normal N(μ, σ²): ~68,3% em μ ± 1σ | ~95,4% em μ ± 2σ (95% em ±1,96σ) | ~99,7% em μ ± 3σ',
        'Distribuição Exponencial Exp(λ): Modela tempo entre ocorrências de um processo de Poisson; E(X) = 1/λ, Var(X) = 1/λ²; possui propriedade da FALTA DE MEMÓRIA',
        'Teorema Central do Limite (TCL): Para amostras grandes (n ≥ 30), a distribuição da média amostral X̄ converge para uma Normal N(μ, σ²/n), independentemente da forma da população original',
      ],
      resumoDoutrinario:
        'Memorize as características-chave que o CEBRASPE cobra na PF sem precisar de tabela: (1) na Normal, a soma/combinação linear de variáveis normais independentes também é Normal (com variância igual à SOMA das variâncias ponderadas pelo quadrado dos coeficientes: Var(aX − bY) = a²Var(X) + b²Var(Y)!); (2) a distribuição t de Student é simétrica como a Normal Padrão, porém com caudas mais pesadas (usada quando σ populacional é DESCONHECIDO), convergindo para Z quando os graus de liberdade crescem; (3) na Uniforme Contínua U(a, b): Média = (a+b)/2 e Variância = (b−a)²/12.',
      armadilhaBanca:
        'Subtrair variâncias ao calcular Var(X − Y) de variáveis independentes — ERRADO! A variância da diferença SOMA as variâncias: Var(X − Y) = Var(X) + Var(Y)!',
      questoesRelacionadasIds: [],
    },
    {
      id: 'est-amostragem-ic-regressao',
      titulo: 'Amostragem, Intervalos de Confiança (IC) & Regressão Linear Simples (MQO)',
      subtitulo: 'Amostragem Estratificada x Conglomerados, Margem de Erro e Interpretação de R² e Correlação (r)',
      artigosOuFundamentos: [
        'Amostragem Probabilística: Aleatória Simples, Sistemática (pulo k = N/n), Estratificada (grupos internamente homogêneos; sorteia de TODOS os estratos) e por Conglomerados (grupos internamente heterogêneos; sorteia ALGUNS conglomerados)',
        'Intervalo de Confiança para Média (σ conhecido): IC = X̄ ± Z_(α/2) · (σ / √n) — aumentar n reduz a margem de erro na razão de √n; aumentar o nível de confiança aumenta a largura do intervalo!',
        'Regressão Linear Simples (Ŷ = β₀ + β₁X): β₁ = Cov(X,Y)/Var(X) = r·(Sy/Sx); a reta ajustada SEMPRE passa pelo ponto das médias (X̄, Ȳ)!',
        'Coeficiente de Determinação (R² = r²): Varia de 0 a 1 (0% a 100%) e indica a proporção da variância de Y explicada linearmente por X; correlação r varia de −1 a +1 e NÃO implica causalidade',
      ],
      resumoDoutrinario:
        'Para reduzir pela METADE a margem de erro de um Intervalo de Confiança mantendo o mesmo nível de confiança, é necessário QUADRUPLICAR o tamanho da amostra n (pois o denominador contém √n!). Na Regressão Linear Simples pelo método dos Mínimos Quadrados Ordinários (MQO), a soma dos resíduos Σ(Y_i − Ŷ_i) é sempre exatamente ZERO, e o coeficiente de correlação de Pearson r tem o mesmo sinal da inclinação β₁ (além de ser invariante a mudanças de escala positivas!).',
      armadilhaBanca:
        'Afirmar que dobrar o tamanho da amostra reduz a margem de erro pela metade (reduz por √2; para reduzir pela metade precisa 4× mais amostras!) ou que r = −0,92 indica correlação fraca (é correlação linear negativa FORTÍSSIMA!).',
      questoesRelacionadasIds: [],
    },
  ],

  'ti-avancada-pf': [
    {
      id: 'ti-modelagem-mer-normalizacao',
      titulo: 'Modelagem de Dados (MER/DER), Chaves & Formas Normais (1FN, 2FN, 3FN, BCNF)',
      subtitulo: 'Entidades, Cardinalidade, Integridade Referencial e Eliminação de Dependências Parcial e Transitiva',
      artigosOuFundamentos: [
        'Chave Primária (PK): Identifica unicamente cada tupla — NÃO admite valores nulos (Integridade de Entidade) nem duplicados',
        'Chave Estrangeira (FK): Referencia uma PK (ou UNIQUE) de outra tabela — garante Integridade Referencial (admite NULL salvo NOT NULL)',
        '1FN (Primeira Forma Normal): Todos os atributos devem ser ATÔMICOS (indivisíveis — sem atributos multivalorados ou grupos repetitivos)',
        '2FN (em 1FN + sem dependência funcional PARCIAL de parte da chave composta) | 3FN (em 2FN + sem dependência funcional TRANSITIVA entre atributos não-chave)',
      ],
      resumoDoutrinario:
        'No Bloco II da Polícia Federal (36 itens de TI), a trilogia das Formas Normais cai quase toda prova: (1) 1FN elimina atributos multivalorados/compostos; (2) 2FN só precisa ser verificada quando a chave primária é COMPOSTA (toda tabela em 1FN com PK simples já está automaticamente em 2FN!); (3) 3FN elimina dependências transitivas (quando um atributo não-chave A determina outro atributo não-chave B, ex.: CEP → Cidade). A Forma Normal de Boyce-Codd (BCNF) reforça a 3FN exigindo que todo determinante funcional seja uma superchave.',
      armadilhaBanca:
        'Dizer que toda chave estrangeira é obrigatoriamente NOT NULL ou que uma tabela com chave primária simples pode violar a 2ª Forma Normal (impossível se estiver em 1FN!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'ti-sql-avancado-acid',
      titulo: 'SQL Avançado (JOINs, GROUP BY, HAVING, Subqueries) & Transações ACID',
      subtitulo: 'Ordem Lógica de Execução SQL, WHERE vs HAVING, LEFT/INNER JOIN e Propriedades ACID',
      artigosOuFundamentos: [
        'Ordem Lógica de Execução no SQL: FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT',
        'WHERE (filtra linhas ANTES do agrupamento — não aceita COUNT/SUM/AVG!) x HAVING (filtra GRUPOS DEPOIS do GROUP BY — aceita funções de agregação!)',
        'INNER JOIN (somente correspondências em ambas as tabelas) x LEFT JOIN (todas as linhas da esquerda + NULL onde não houver correspondência à direita)',
        'Propriedades ACID das Transações: Atomicidade (tudo ou nada: COMMIT/ROLLBACK), Consistência, Isolamento (concorrência) e Durabilidade (persiste após falha)',
      ],
      resumoDoutrinario:
        'Dois pontos decisivos do CEBRASPE em SQL: (1) Diferença entre COUNT(*) (conta todas as linhas, inclusive com NULL) e COUNT(coluna) (ignora valores NULL naquela coluna!); (2) Diferença entre DELETE (DML — remove linhas com WHERE, gera log, pode sofrer ROLLBACK), TRUNCATE (DDL — apaga todas as linhas rapidamente sem WHERE, mantém estrutura) e DROP (DDL — elimina a tabela inteira e sua estrutura do catálogo).',
      armadilhaBanca:
        'Usar função de agregação (como SUM(valor) > 1000) dentro da cláusula WHERE em vez de HAVING, ou afirmar que COUNT(coluna) contabiliza registros nulos.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'ti-redes-osi-seguranca-owasp',
      titulo: 'Arquitetura TCP/IP & Modelo OSI, Segurança da Informação (ISO 27001/27002), Criptografia & OWASP',
      subtitulo: '7 Camadas OSI x 4 TCP/IP, Criptografia Simétrica/Assimétrica, Assinatura Digital e Ataques Web (SQLi/XSS)',
      artigosOuFundamentos: [
        'Camadas OSI (7): Física, Enlace (MAC/Switch), Rede (IP/Roteador/ICMP), Transporte (TCP/UDP), Sessão, Apresentação e Aplicação (HTTP/HTTPS/DNS/SMTP/SSH)',
        'Pilares Segurança (CID-AI): Confidencialidade, Integridade, Disponibilidade, Autenticidade e Irretratabilidade (Não Repúdio)',
        'Assinatura Digital (Integridade + Autenticidade + Não Repúdio — NÃO garante confidencialidade sozinha!): Emissor assina o HASH com sua CHAVE PRIVADA; receptor valida com a CHAVE PÚBLICA do emissor',
        'Criptografia para Confidencialidade (Assimétrica): Emissor cifra com a CHAVE PÚBLICA do destinatário; só o destinatário decifra com sua CHAVE PRIVADA',
      ],
      resumoDoutrinario:
        'A troca das chaves na Assinatura Digital vs Criptografia Assimétrica é a pegadinha nº 1 da PF em Segurança da Informação: para SIGILO (confidencialidade), cifre com a chave PÚBLICA do destinatário; para ASSINATURA DIGITAL (autenticidade/integridade/irretratabilidade), assine o resumo criptográfico (hash SHA-256) com a chave PRIVADA do remetente! Em ataques Web (OWASP Top 10): SQL Injection injeta comandos SQL em entradas não parametrizadas; XSS (Cross-Site Scripting) injeta JavaScript malicioso no navegador da vítima; CSRF forja requisições autenticadas aproveitando cookies ativos.',
      armadilhaBanca:
        'Afirmar que a assinatura digital garante confidencialidade da mensagem ou que o emissor assina usando sua chave pública.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'ti-bigdata-ml-python-engenharia',
      titulo: 'Big Data, Data Warehouse, Machine Learning, Python/R & Engenharia Ágil (Scrum/DevOps)',
      subtitulo: '5 Vs do Big Data, OLTP vs OLAP, Aprendizado Supervisionado x Não Supervisionado, Overfitting e APIs REST',
      artigosOuFundamentos: [
        'Big Data (5 Vs): Volume, Velocidade, Variedade (estruturados/semiestruturados/não estruturados), Veracidade e Valor',
        'OLTP (Bancos transacionais normalizados, leituras/escritas rápidas) x OLAP / Data Warehouse (Análise histórica, não volátil, integrado, orientado a assunto — esquemas Estrela/Floco de Neve, processo ETL)',
        'Machine Learning: Supervisionado (dados rotulados — Classificação e Regressão) x Não Supervisionado (sem rótulos — Clusterização K-means e Associação) | Overfitting = decorou treino e vai mal em dados novos',
        'Python 3 / APIs REST: Lista [mutável], Tupla (imutável), Dicionário {chave:valor}, Set {únicos}; REST stateless sobre HTTP (GET leitura, POST criação, PUT atualização total, PATCH parcial, DELETE remoção)',
      ],
      resumoDoutrinario:
        'Na prova da Polícia Federal, diferencie Data Warehouse (dados estruturados, tratados via ETL antes da carga — schema-on-write) de Data Lake (repositório bruto de dados estruturados, semiestruturados e não estruturados em formato nativo — schema-on-read). Em Machine Learning, Overfitting (sobreajuste) ocorre quando o modelo tem altíssima acurácia no treino e baixa generalização no teste (combate-se com regularização, mais dados ou validação cruzada); Underfitting ocorre quando o modelo é simples demais até para o treino.',
      armadilhaBanca:
        'Dizer que Data Warehouse sofre exclusões frequentes de registros (é NÃO VOLÁTIL!), que K-means é algoritmo supervisionado (é não supervisionado!) ou que tuplas em Python são mutáveis.',
      questoesRelacionadasIds: [],
    },
  ],

  'informatica-seguranca-cibernetica': [
    {
      id: 'inf-windows-linux-comandos-permissoes',
      titulo: 'Sistemas Operacionais Windows 10/11 & Linux: Diretórios, Permissões e Comandos',
      subtitulo: 'Atalhos Essenciais Windows, Hierarquia Linux (/etc, /var, /home, /root) e chmod (r=4, w=2, x=1)',
      artigosOuFundamentos: [
        'Linux Diretórios: / (raiz), /root (home do superusuário), /home (usuários comuns), /etc (arquivos de configuração), /var (logs e dados variáveis), /bin e /usr/bin (executáveis)',
        'Permissões Linux (chmod): r (read = 4), w (write = 2), x (execute = 1) organizados em 3 tríades: Dono (u), Grupo (g) e Outros (o) — ex.: chmod 755 = rwxr-xr-x',
        'Comandos Clássicos Linux: ls (listar), cd (mudar diretório), mkdir (criar pasta), rm -rf (remover recursivo), grep (buscar texto), ps/top (processos), sudo (executar como root)',
        'Windows 10/11: Shift+Del (exclui permanentemente sem Lixeira), Win+L (bloqueia tela), Ctrl+Shift+Esc (Gerenciador de Tarefas direto), Win+E (Explorador de Arquivos)',
      ],
      resumoDoutrinario:
        'Em Informática básica e intermediária (FSADU, IBFC, VUNESP, CEBRASPE, FGV), o sistema de permissões octais do Linux e os diretórios padrão são presença garantida: lembre que o Linux é CASE-SENSITIVE (Arquivo.txt ≠ arquivo.txt), usa barra normal "/" e a pasta pessoal do administrador é "/root" (e NÃO "/home/root"). No Windows, o sistema de arquivos padrão é NTFS (suporta criptografia EFS, permissões granulares e arquivos >4GB, ao contrário do FAT32).',
      armadilhaBanca:
        'Afirmar que Ctrl+Shift+Esc abre o menu Iniciar ou que no Linux arquivos "Relatorio.pdf" e "relatorio.pdf" não podem coexistir na mesma pasta (no Linux podem, pois é case-sensitive!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'inf-office-calc-navegadores-lgpd',
      titulo: 'Excel / LibreOffice Calc Avançado, Navegadores, E-mail (POP3/IMAP/SMTP) & LGPD (Lei 13.709/18)',
      subtitulo: 'Referências Absolutas ($A$1), PROCV/SE/SOMASE, Navegação Privativa e Bases Legais da LGPD',
      artigosOuFundamentos: [
        'Planilhas: Dois-pontos ":" indica INTERVALO (A1:A5 = 5 células); Ponto e vírgula ";" indica UNIÃO/SEPARAÇÃO (A1;A5 = apenas 2 células); "$" trava linha/coluna ($A$1 absoluta, $A1/A$1 mista)',
        'E-mail: SMTP (envio — portas 25/465/587), POP3 (recebimento com download/remoção padrão — 110/995), IMAP (recebimento sincronizado no servidor — 143/993)',
        'Navegação Anônima/Privativa: NÃO salva histórico local, cookies e formulários após fechar a janela, mas NÃO oculta seu IP do provedor de internet, do administrador da rede nem dos sites visitados!',
        'LGPD (Lei 13.709/18): NÃO se aplica a dados tratados exclusivamente para fins de SEGURANÇA PÚBLICA, defesa nacional, segurança do Estado ou investigação e repressão de infrações penais (Art. 4º, III — regidos por legislação específica!)',
      ],
      resumoDoutrinario:
        'O Art. 4º, III da LGPD é o item favorito das carreiras policiais: a LGPD excetua de sua incidência direta o tratamento de dados realizado para fins exclusivos de segurança pública e investigação criminal, embora exija observância dos princípios gerais de proteção de dados e futura lei específica. Nas planilhas, lembre que no LibreOffice Calc as funções equivalentes ao Excel aceitam nomes em português (SOMA, MÉDIA, SE, CONT.SE, PROCV) e que o preenchimento de arraste ajusta referências relativas, mas preserva intactas as referências travadas com cifrão "$".',
      armadilhaBanca:
        'Afirmar que o modo anônimo do navegador torna o usuário invisível na internet ou impede rastreamento pelo provedor/empresa, ou dizer que POP3 envia e-mails (quem envia é SMTP!).',
      questoesRelacionadasIds: [],
    },
  ],

  'raciocinio-logico-matematico': [
    {
      id: 'rlm-argumentacao-diagramas-silogismos',
      titulo: 'Lógica de Argumentação, Diagramas Lógicos (Euler-Venn) & Negação de Quantificadores',
      subtitulo: 'Validade vs Verdade de Argumentos, Modus Ponens/Tollens e Regras do TODO / ALGUM / NENHUM',
      artigosOuFundamentos: [
        'Argumento Válido: É IMPOSSÍVEL que todas as premissas sejam VERDADEIRAS e a conclusão seja FALSA (validade depende da FORMA lógica, não do conteúdo real das frases!)',
        'Modus Ponens: (P → Q) e P ⊢ Q (VÁLIDO) | Modus Tollens: (P → Q) e ~Q ⊢ ~P (VÁLIDO) | Falácia da Afirmação do Consequente: (P → Q) e Q ⊬ P (INVÁLIDO!)',
        'Negação de Quantificadores: ~(Todo A é B) = Algum A NÃO é B (PEA + não) | ~(Nenhum A é B) = Algum A é B | ~(Algum A é B) = Nenhum A é B',
        'Diagramas Lógicos: "Todo A é B" → conjunto A dentro de B (NÃO implica "Todo B é A"!); "Algum A é B" → interseção não vazia (pode até ser todos!)',
      ],
      resumoDoutrinario:
        'Para testar rapidamente qualquer questão de Argumentação Lógica (CEBRASPE, FGV, FCC, FSADU): assuma TODAS as premissas como VERDADEIRAS (comece sempre pela proposição simples ou conjunção "E", que forçam valores únicos) e propague os valores lógicos até a conclusão. Se a conclusão resultar obrigatoriamente VERDADEIRA em todos os casos, o argumento é VÁLIDO. Atenção máxima: a negação de "Todos os agentes foram promovidos" NUNCA é "Nenhum agente foi promovido" — basta existir PELO MENOS UM (algum) agente que NÃO foi promovido!',
      armadilhaBanca:
        'Negar "Todo A é B" com "Nenhum A é B" (erro fatal!) ou deduzir "Todo B é A" a partir de "Todo A é B".',
      questoesRelacionadasIds: [],
    },
    {
      id: 'rlm-conjuntos-combinatoria',
      titulo: 'Teoria dos Conjuntos (Inclusão-Exclusão) & Análise Combinatória Completa',
      subtitulo: 'Diagramas de 2 e 3 Conjuntos, PFC, Permutação com Repetição, Arranjo (Ordem Importa) x Combinação',
      artigosOuFundamentos: [
        'Princípio da Inclusão-Exclusão (2 conjuntos): n(A ∪ B) = n(A) + n(B) − n(A ∩ B) | (3 conjuntos): n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C)',
        'Número de Subconjuntos (Conjunto das Partes): 2^n (onde n é a quantidade de elementos do conjunto)',
        'Ordem IMPORTA → Arranjo A(n,p) = n! / (n−p)! ou Permutação P_n = n! (ex.: pódio 1º/2º/3º, senhas, cargos distintos: delegado + escrivão + agente)',
        'Ordem NÃO IMPORTA → Combinação C(n,p) = n! / [p!(n−p)!] (ex.: comissão de 3 policiais sem cargos definidos, apertos de mão, equipes idênticas)',
      ],
      resumoDoutrinario:
        'Em problemas com 3 conjuntos (ex.: candidatos que estudam Penal, Constitucional e Trânsito), SEMPRE preencha o diagrama de DENTRO PARA FORA: comece pela interseção tripla (A ∩ B ∩ C), depois as interseções duplas subtraindo a tripla, e só por último os valores exclusivos de cada círculo. Na Análise Combinatória, faça a "Prova do Teste da Troca": pegue um grupo escolhido {Ana, Bruno} e troque a ordem para {Bruno, Ana}. Mudou o resultado? É ARRANJO/PERMUTAÇÃO. Continuou o mesmo grupo? É COMBINAÇÃO!',
      armadilhaBanca:
        'Esquecer de subtrair a interseção tripla ao preencher as interseções duplas nos diagramas de 3 conjuntos, ou usar Arranjo para formar comissões sem cargos diferenciados.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'rlm-matrizes-sistemas-juros-compostos',
      titulo: 'Matrizes, Determinantes, Sistemas Lineares & Matemática Financeira (Juros Compostos)',
      subtitulo: 'Multiplicação de Matrizes, Regra de Sarrus, Classificação SPD/SPI/SI e Montante M = C·(1+i)^t',
      artigosOuFundamentos: [
        'Produto de Matrizes A_(m×n) · B_(n×p) = C_(m×p): Só existe se colunas da 1ª = linhas da 2ª; NÃO é comutativo em geral (A·B ≠ B·A)',
        'Sistemas Lineares (Teorema de Cramer): Det(A) ≠ 0 ⇒ SPD (Sistema Possível e Determinado — solução única); Det(A) = 0 ⇒ SPI (infinitas soluções) ou SI (impossível)',
        'Juros Simples: J = C·i·t e M = C·(1 + i·t) — crescimento LINEAR (PA) | Juros Compostos: M = C·(1 + i)^t — crescimento EXPONENCIAL (PG)',
        'Aumentos e Descontos Sucessivos: Fator total = (1 ± i₁)·(1 ± i₂)... — ex.: aumento de 20% seguido de desconto de 20% = 1,2 × 0,8 = 0,96 (queda líquida de 4%, e não volta ao valor original!)',
      ],
      resumoDoutrinario:
        'Em Matemática Financeira, a pegadinha dos aumentos e descontos sucessivos cai em absolutamente todas as bancas (FSADU, VUNESP, FCC, FGV, IBFC): nunca some ou subtraia porcentagens sucessivas diretamente — multiplique os fatores! Para taxas equivalentes em juros compostos: (1 + i_anual) = (1 + i_mensal)^12; já nos juros simples, taxas proporcionais são obtidas multiplicando/dividindo diretamente (ex.: 2% a.m. = 24% a.a. no regime simples, mas >24% a.a. no composto).',
      armadilhaBanca:
        'Afirmar que subir um valor em 25% e depois reduzir em 25% retorna ao preço inicial (1,25 × 0,75 = 0,9375 → perda real de 6,25%!) ou multiplicar matrizes comutativamente.',
      questoesRelacionadasIds: [],
    },
  ],

  'estatuto-pcma-leis-policiais': [
    {
      id: 'pcma-regime-disciplinar-pad-8508',
      titulo: 'Regime Disciplinar, Transgressões, Penalidades & PAD na PCMA (Lei Estadual nº 8.508/2006)',
      subtitulo: 'Deveres Funcionais, Sanções (Advertência a Demissão/Cassação), Sindicância e Prescrição Administrativa',
      artigosOuFundamentos: [
        'Lei Estadual nº 8.508/2006 (Estatuto da Polícia Civil do MA): Estrutura a carreira policial civil sob os princípios da hierarquia, disciplina, legalidade, eficiência e moralidade',
        'Penalidades Disciplinares: Advertência, Repreensão, Suspensão (até 90 dias, conversível em multa quando conveniente ao serviço), Demissão, Cassação de Aposentadoria/Disponibilidade e Destituição de Cargo em Comissão',
        'Garantias no PAD: Contraditório e ampla defesa obrigatórios (Súmula Vinculante 5 STF: falta de defesa técnica por advogado no PAD não ofende a CF)',
        'Independência das Instâncias: Responsabilidades civil, penal e administrativa são independentes e cumuláveis; absolvição penal só repercute na esfera administrativa quando negar a EXISTÊNCIA DO FATO ou a AUTORIA (Art. 126 Lei 8.112 / simetria estatutária)',
      ],
      resumoDoutrinario:
        'No Estatuto da PCMA (Lei nº 8.508/2006) e no Estatuto dos Servidores do Maranhão (Lei nº 6.107/1994, aplicável subsidiariamente), a independência das esferas administrativa, civil e penal é regra absoluta: a absolvição criminal por FALTA DE PROVAS (Art. 386, VII CPP) NÃO impede a demissão do policial civil no PAD pela existência de resíduo administrativo (Súmula 18 STF). Somente a sentença penal absolutória que reconheça taxativamente a inexistência material do fato ou a negativa de autoria vincula e afasta a punição administrativa.',
      armadilhaBanca:
        'Afirmar que a absolvição penal por insuficiência de provas obriga a reintegração imediata do policial civil demitido em PAD, ou que a ausência de advogado no PAD gera nulidade absoluta (Súmula Vinculante 5 STF diz o contrário!).',
      questoesRelacionadasIds: [],
    },
  ],

  'estatuto-guardas-13022': [
    {
      id: 'gmi-stf-re608588-poder-policia-2025',
      titulo: 'Policiamento Ostensivo Municipal, ADPF 995 & Repercussão Geral RE 608.588 (STF 2025)',
      subtitulo: 'Integração ao SUSP (Lei 13.675/18), Limites da Atuação Preventiva/Comunitária e Controle Externo do MP',
      artigosOuFundamentos: [
        'ADPF 995 (STF — 2023): Reconheceu expressamente que as Guardas Municipais integram o Sistema de Segurança Pública (Art. 144, §8º CF e Lei 13.675/2018 — SUSP)',
        'RE 608.588 / Tema 656 (STF — 2025): É CONSTITUCIONAL lei municipal que atribui às Guardas Municipais ações de policiamento ostensivo e comunitário e prisões em flagrante diante de condutas lesivas a pessoas, bens e serviços — RESPEITADOS os limites constitucionais (NÃO exercem função de polícia judiciária/investigativa!)',
        'Controle Externo: A atividade de segurança urbana das Guardas Municipais sujeita-se ao controle externo do Ministério Público',
        'Porte de Arma (STF ADI 5538/5948): Porte de arma funcional e particular autorizado a TODAS as Guardas Municipais do país, independentemente do porte populacional do município (superada a antiga trava de 50 mil habitantes do Estatuto do Desarmamento!)',
      ],
      resumoDoutrinario:
        'A jurisprudência constitucional sobre Guardas Municipais consolidou-se definitivamente entre 2023 e 2025 e é tema obrigatório para GMI Imperatriz e todas as GCMs do Brasil: (1) ADPF 995 confirmou as GMs como órgãos integrantes da segurança pública; (2) ADI 5538/5948 derrubou a distinção populacional para porte de arma das GMs; (3) RE 608.588 (Tema 656 STF, 2025) validou o policiamento ostensivo preventivo/comunitário e prisões em flagrante pelas GMs em cooperação com demais forças, vedando porém invasão de competência de polícia judiciária (investigação criminal típica da PC/PF).',
      armadilhaBanca:
        'Cobrar a regra inconstitucional antiga que restringia o porte de arma de Guardas Municipais a cidades com mais de 50.000 habitantes, ou afirmar que a GM pode instaurar inquérito policial.',
      questoesRelacionadasIds: [],
    },
  ],

  'legislacao-municipal-imperatriz': [
    {
      id: 'itz-codigo-posturas-poder-policia-municipal',
      titulo: 'Lei Orgânica de Imperatriz (Aprofundamento), Poder de Polícia Municipal & Código de Posturas',
      subtitulo: 'Competências Municipais (Art. 30 CF), Alvarás, Processo Legislativo Local, Licenças e Remoção de Obstáculos Viários',
      artigosOuFundamentos: [
        'Art. 30 CF + Lei Orgânica de Imperatriz: Compete ao Município legislar sobre assuntos de interesse local, suplementar legislação federal/estadual, organizar transporte coletivo essencial e ordenar o solo urbano',
        'Poder de Polícia Municipal (Atributos: Discricionariedade, Autoexecutoriedade e Coercibilidade): Fiscalização de posturas, uso de vias/logradouros, comércio ambulante, poluição sonora e segurança patrimonial municipal',
        'Regime Jurídico Imperatriz (Lei 1.593/2015): Licenças (tratamento de saúde, gestante/adotante, paternidade, serviço militar, atividade política, capacitação, interesses particulares), férias, adicional noturno e 13º salário',
        'Processo Legislativo Municipal: Iniciativa privativa do Prefeito para leis que criem cargos/funções, aumentem remuneração ou disponham sobre organização da Administração Municipal',
      ],
      resumoDoutrinario:
        'A FSADU cobra em conjunto a Lei Orgânica do Município de Imperatriz e o Regime Jurídico Único (Lei Ordinária Municipal nº 1.593/2015). Fique atento à iniciativa reservada do Chefe do Poder Executivo: a Câmara Municipal de Imperatriz NÃO pode aprovar projeto de lei de iniciativa parlamentar criando cargos na Guarda Municipal ou na SETRAN nem elevando vencimentos (vício de iniciativa insanável, nem mesmo pela sanção do Prefeito!). Nas licenças da Lei 1.593/15, destaque a diferença entre licença para trato de interesses particulares (SEM remuneração, a critério da Administração, apenas para servidor estável) e licença para capacitação.',
      armadilhaBanca:
        'Afirmar que a sanção do Prefeito convalida vício formal de iniciativa parlamentar em lei que cria cargos públicos (STF pacificou que a sanção NÃO sana vício de iniciativa!) ou que servidor em estágio probatório tem direito à licença para interesses particulares.',
      questoesRelacionadasIds: [],
    },
  ],
};
