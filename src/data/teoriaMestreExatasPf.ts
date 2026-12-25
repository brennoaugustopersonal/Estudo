import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Complementos doutrinários e pegadinhas extras para os 24 tópicos de Exatas/PF:
 * - Contabilidade Geral (8)
 * - Estatística Aplicada (7)
 * - TI Avançada, Redes, Banco de Dados, Python e Forense (9)
 */
export const TEORIA_MESTRE_EXATAS_PF: Record<string, ComplementoMestreTopico> = {
  // === CONTABILIDADE PF (8) ===
  'contab-cpc00-equacao': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Pelo CPC 00 (R2), um recurso econômico controlado pela entidade (mesmo sem propriedade jurídica formal) pode ser reconhecido como Ativo.',
        pegadinha: 'Exigir título de propriedade jurídica definitiva em cartório para que qualquer bem componha o Ativo no balanço.',
      },
      {
        certo: 'A verificabilidade e a tempestividade são características qualitativas de melhoria, e não fundamentais (que são relevância e representação fidedigna).',
        pegadinha: 'Incluir "comparabilidade" ou "custo" entre as características qualitativas fundamentais do CPC 00.',
      },
    ],
  },

  'contab-fatos-partidas-dobradas': {
    secoesExtras: [
      {
        titulo: '5. Regime de Competência vs. Regime de Caixa e Natureza das Contas',
        conteudo:
          'Pela Lei 6.404/76 e CPC 00, a contabilidade brasileira adota o REGIME DE COMPETÊNCIA: receitas e despesas são reconhecidas no período em que ocorrem (fato gerador), independentemente do recebimento ou pagamento em dinheiro! Natureza das contas (regra sagrada para partidas dobradas): Contas DEVEDORAS = Ativo e Despesas (aumentam com Débito, diminuem com Crédito!). Contas CREDORAS = Passivo, PL e Receitas (aumentam com Crédito, diminuem com Débito!). Contas retificadoras têm natureza OPOSTA ao grupo a que pertencem (ex.: Depreciação Acumulada e PECLD são retificadoras do Ativo → natureza CREDORA! Ações em Tesouraria e Prejuízos Acumulados são retificadoras do PL → natureza DEVEDORA!).',
        pontosChave: [
          'Devedoras (+D / −C): Ativo e Despesas | Credoras (+C / −D): Passivo, PL e Receitas.',
          'Contas retificadoras do Ativo (Depreciação Acumulada, PECLD) têm saldo CREDOR.',
          'Despesa paga antecipadamente (ex.: seguro pago à vista para 12 meses) é ATIVO (despesa antecipada), não despesa imediata!',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A integralização de capital social em dinheiro pelos sócios é fato modificativo aumentativo, enquanto a transferência de reservas para o capital social é fato permutativo.',
        pegadinha: 'Classificar todo aumento de capital social como fato modificativo aumentativo.',
      },
      {
        certo: 'Contas retificadoras do Ativo (como Depreciação Acumulada e PECLD) possuem natureza credora, reduzindo o ativo líquido no balanço.',
        pegadinha: 'Afirmar que toda conta classificada dentro do grupo Ativo tem obrigatoriamente saldo devedor.',
      },
    ],
  },

  'contab-bp-dre-lei6404': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Descontos incondicionais concedidos na nota fiscal reduzem a Receita Bruta (para apurar a Receita Líquida), enquanto descontos financeiros condicionados ao pagamento antecipado são despesas financeiras.',
        pegadinha: 'Deduzir descontos financeiros obtidos ou concedidos diretamente da Receita Bruta na DRE.',
      },
      {
        certo: 'A conta Ajustes de Avaliação Patrimonial (AAP) integra o Patrimônio Líquido e não transita pelo resultado do exercício enquanto não realizada.',
        pegadinha: 'Incluir os Ajustes de Avaliação Patrimonial como conta de receita operacional ou dentro do Passivo Não Circulante.',
      },
    ],
  },

  'contab-estoques-depreciacao-provisoes': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A depreciação de um bem do imobilizado inicia-se quando o ativo está disponível para uso, e não apenas quando efetivamente começa a produzir.',
        pegadinha: 'Suspender ou adiar a depreciação apenas porque a máquina ficou temporariamente ociosa ou em manutenção.',
      },
      {
        certo: 'Pelo CPC 25, um passivo contingente possível não é reconhecido no Balanço Patrimonial, sendo apenas divulgado em notas explicativas.',
        pegadinha: 'Contabilizar provisão no passivo para ações judiciais cuja chance de perda é apenas possível ou remota.',
      },
    ],
  },

  'cont-escrituracao-partidas-dobradas': {
    secoesExtras: [
      {
        titulo: '5. Retificação de Lançamentos (Estorno, Transferência e Complementação)',
        conteudo:
          'Pelo ITG 2000 (norma de escrituração contábil), é proibido rasurar, apagar ou usar corretivo em livros contábeis! Os erros de escrituração corrigem-se exclusivamente por três métodos: (1) Estorno: lançamento inverso àquele feito erroneamente, anulando-o integralmente (usado quando houve duplicidade ou conta totalmente errada); (2) Transferência: regulariza a conta indevidamente debitada ou creditada sem anular o outro lado (ex.: debitou "Móveis" em vez de "Veículos"); (3) Complementação: aumenta ou reduz o valor registrado anteriormente quando houve erro apenas na quantia (lançamento de ajuste pela diferença!). Em todos os casos, o histórico deve mencionar o motivo, data e lançamento original.',
        pontosChave: [
          'Estorno = inverte integralmente. Transferência = corrige a conta. Complementação = corrige apenas o valor.',
          'Método das partidas dobradas (Luca Pacioli): não há débito sem crédito correspondente de igual valor.',
          'Lançamentos de encerramento: transferem receitas e despesas para a conta transitória ARE (Apuração do Resultado do Exercício).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Um balancete de verificação com total de débitos igual ao total de créditos não elimina a possibilidade de omissão completa de lançamento ou inversão de contas de mesma natureza.',
        pegadinha: 'Afirmar que a igualdade D = C no balancete comprova matematicamente ausência absoluta de erros contábeis.',
      },
      {
        certo: 'Na 2ª fórmula de lançamento há uma conta debitada e duas ou mais contas creditadas; na 3ª fórmula há duas ou mais debitadas e uma creditada.',
        pegadinha: 'Inverter os conceitos chamando "2D / 1C" de 2ª fórmula de lançamento.',
      },
    ],
  },

  'cont-mercadorias-peps-mpm-tributos': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Para uma empresa comercial que adquire mercadorias para revenda, o IPI pago na compra não é recuperável e integra o custo do estoque.',
        pegadinha: 'Excluir o IPI do custo de aquisição em empresas puramente comerciais (tratando-o como se fosse imposto recuperável).',
      },
      {
        certo: 'Quando um cliente devolve mercadorias, a reentrada no estoque deve ocorrer pelo custo de aquisição/CMV, e não pelo preço de venda faturado.',
        pegadinha: 'Registrar a devolução de vendas no estoque pelo valor da nota fiscal de venda (incluindo margem de lucro).',
      },
    ],
  },

  'cont-imobilizado-intangivel-impairment': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'O Valor Recuperável de um ativo no teste de impairment (CPC 01) é o maior valor entre o valor justo líquido de venda e o valor em uso.',
        pegadinha: 'Dizer que o valor recuperável é o menor valor entre os dois critérios (invertendo a lógica do CPC 01!).',
      },
      {
        certo: 'A perda por redução ao valor recuperável reconhecida sobre o goodwill jamais poderá ser revertida em períodos subsequentes.',
        pegadinha: 'Permitir a reversão da perda de impairment do goodwill caso a empresa volte a apresentar lucros altos.',
      },
    ],
  },

  'cont-dfc-dmpl-dva-analise': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Pagar uma dívida de curto prazo (PC) utilizando recursos de caixa quando a Liquidez Corrente é maior que 1 provoca o AUMENTO da Liquidez Corrente.',
        pegadinha: 'Dizer que reduzir numerador e denominador pelo mesmo valor mantém inalterada a razão de liquidez corrente.',
      },
      {
        certo: 'Os métodos direto e indireto da DFC diferem exclusivamente na apresentação do fluxo das atividades operacionais; investimento e financiamento são idênticos.',
        pegadinha: 'Afirmar que a DFC pelo método indireto altera o saldo final de caixa ou os fluxos de financiamento.',
      },
    ],
  },

  // === ESTATÍSTICA PF (7) ===
  'estat-posicao-dispersao': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Ao somar R$ 1.000 ao salário de todos os servidores de um órgão, a média aumenta em R$ 1.000, a variância permanece igual e o coeficiente de variação diminui.',
        pegadinha: 'Dizer que o desvio padrão aumenta em R$ 1.000 ou que o coeficiente de variação não se altera.',
      },
      {
        certo: 'Em uma distribuição assimétrica positiva (cauda à direita), a média aritmética é maior que a mediana, que por sua vez é maior que a moda.',
        pegadinha: 'Inverter a ordem afirmando que a moda supera a média em distribuições de renda com cauda direita longa.',
      },
    ],
  },

  'estat-probabilidade-bayes': {
    secoesExtras: [
      {
        titulo: '5. Probabilidade Total e Teorema de Bayes (Árvore de Decisão)',
        conteudo:
          'O Teorema de Bayes atualiza a probabilidade a priori diante de uma nova evidência (ex.: teste médico positivo!): P(Aᵢ | E) = [P(Aᵢ) · P(E | Aᵢ)] / Σ [P(Aⱼ) · P(E | Aⱼ)]. Dica para evitar erros algébricos: monte uma tabela fictícia de base 10.000 indivíduos (ex.: prevalência 1% = 100 doentes e 9.900 sadios)! Preencha verdadeiros positivos (VP), falsos negativos (FN), falsos positivos (FP) e verdadeiros negativos (VN) — o valor preditivo positivo P(Doente | Teste +) é simplesmente VP / (VP + FP)! Isso expõe o paradoxo da baixa prevalência: mesmo um teste com 99% de sensibilidade e 95% de especificidade tem maioria de falsos positivos se a doença for rara!',
        pontosChave: [
          'Sensibilidade = P(+ | Doente) | Especificidade = P(− | Sadio).',
          'Valor Preditivo Positivo = P(Doente | +) = VP / (VP + FP) — depende da prevalência!',
          'O método da tabela de 10.000 casos evita a maior parte dos erros de conta no Teorema de Bayes.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Dois eventos com probabilidades estritamente positivas que são mutuamente exclusivos (P(A ∩ B) = 0) são obrigatoriamente dependentes.',
        pegadinha: 'Equiparar "eventos mutuamente exclusivos" a "eventos estatisticamente independentes".',
      },
      {
        certo: 'Em exames de baixa prevalência, P(Doente | Positivo) costuma ser muito menor que P(Positivo | Doente) devido ao grande volume de falsos positivos.',
        pegadinha: 'Confundir a sensibilidade do teste P(+ | D) com a probabilidade real de estar doente dado o resultado positivo P(D | +).',
      },
    ],
  },

  'estat-distribuicoes-testes': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Um p-valor de 0,02 leva à rejeição de H₀ ao nível de significância α = 5%, mas NÃO leva à rejeição ao nível α = 1%.',
        pegadinha: 'Interpretar p-valor = 0,02 como "a probabilidade de H₀ ser verdadeira é de 2%".',
      },
      {
        certo: 'Na distribuição de Poisson de parâmetro λ, a esperança matemática e a variância são exatamente iguais (E(X) = Var(X) = λ).',
        pegadinha: 'Dizer que a variância de Poisson é menor que a média, confundindo com a Binomial.',
      },
    ],
  },

  'est-separatrizes-boxplot-assimetria': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A linha interna da caixa de um boxplot tradicional representa a mediana (Q2), e o comprimento da caixa corresponde à amplitude interquartílica (Q3 − Q1).',
        pegadinha: 'Dizer que a linha central da caixa do boxplot é sempre a média aritmética e que a caixa contém 68% dos dados.',
      },
      {
        certo: 'Uma distribuição mais afilada e de caudas mais pesadas que a Normal é classificada como leptocúrtica (curtose > 3 / excesso > 0).',
        pegadinha: 'Inverter os termos chamando a curva mais achatada de leptocúrtica.',
      },
    ],
  },

  'est-condicional-bayes': {
    secoesExtras: [
      {
        titulo: '4. Regra da Multiplicação e Independência Condicional em 3+ Eventos',
        conteudo:
          'A probabilidade condicional exige mudança de espaço amostral: P(A | B) = P(A ∩ B) / P(B), com P(B) > 0. Daí decorre a regra do produto: P(A ∩ B) = P(A) · P(B | A). Para três eventos A, B e C, independência MÚTUA exige quatro igualdades: três pares (AB, AC, BC) E a trinca P(A ∩ B ∩ C) = P(A)·P(B)·P(C)! Atenção: independência dois a dois (par a par) NÃO garante independência mútua — há contraexemplos conhecidos!',
        pontosChave: [
          'Independência par a par NÃO implica necessariamente independência mútua em 3+ eventos.',
          'Em sorteios SEM reposição, usa-se probabilidade condicional (o denominador diminui a cada retirada!).',
          'P(A | B) ≠ P(B | A) na maioria absoluta dos casos (inversão da condicional!).',
        ],
      },
      {
        titulo: '5. Partição do Espaço Amostral e Falsos Positivos',
        conteudo:
          'Para aplicar o Teorema da Probabilidade Total (denominador de Bayes), os eventos A₁, A₂, ..., Aₖ devem formar uma PARTIÇÃO do espaço amostral Ω: (i) mutuamente exclusivos dois a dois (Aᵢ ∩ Aⱼ = ∅) e (ii) união completa (A₁ ∪ ... ∪ Aₖ = Ω). Se as hipóteses não forem mutuamente exclusivas ou deixarem casos de fora, a fórmula de Bayes fica incorreta! Em questões de fraude fiscal, perícia de DNA ou triagem policial, sempre confira se o enunciado forneceu a probabilidade a priori (taxa-base) — sem ela, o cálculo direto de Bayes é impossível.',
        pontosChave: [
          'Partição = eventos disjuntos entre si + soma das probabilidades igual a 1 (100%).',
          'Complementar condicional: P(Aᶜ | B) = 1 − P(A | B) [Válida! Mas P(A | Bᶜ) ≠ 1 − P(A | B)!].',
          'Cuidado na leitura: "sabendo que..." / "dado que..." / "entre os..." sinaliza o evento condicionante B!',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Vale a propriedade P(Aᶜ | B) = 1 − P(A | B), pois ambos os eventos compartilham o mesmo espaço amostral reduzido B.',
        pegadinha: 'Aplicar erroneamente P(A | Bᶜ) = 1 − P(A | B).',
      },
      {
        certo: 'A independência dois a dois entre três eventos (A, B e C) não é suficiente para assegurar independência mútua.',
        pegadinha: 'Concluir independência total apenas testando P(A∩B)=P(A)P(B), P(A∩C)=P(A)P(C) e P(B∩C)=P(B)P(C).',
      },
    ],
  },

  'est-distribuicoes-continuas-normal-exp': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Para duas variáveis independentes X e Y, a variância da diferença (X − Y) é a SOMA das variâncias: Var(X − Y) = Var(X) + Var(Y).',
        pegadinha: 'Subtrair as variâncias escrevendo Var(X − Y) = Var(X) − Var(Y).',
      },
      {
        certo: 'Em uma distribuição contínua (Normal ou Exponencial), a probabilidade de assumir exatamente um único valor pontual é nula (P(X = 10) = 0).',
        pegadinha: 'Diferenciar P(X ≤ 10) de P(X < 10) ou atribuir probabilidade positiva a um ponto exato da curva normal.',
      },
    ],
  },

  'est-amostragem-ic-regressao': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Para reduzir pela metade a margem de erro de um intervalo de confiança para a média, mantendo o nível de confiança, é necessário quadruplicar o tamanho da amostra.',
        pegadinha: 'Afirmar que basta dobrar o tamanho da amostra para reduzir o erro pela metade.',
      },
      {
        certo: 'Um coeficiente de correlação linear de Pearson igual a zero (r = 0) indica ausência de correlação linear, mas não garante independência estatística entre X e Y.',
        pegadinha: 'Concluir automaticamente que duas variáveis são independentes apenas porque r = 0.',
      },
    ],
  },

  // === TI AVANÇADA PF (9) ===
  'ti-pf-bd-sql-acid': {
    secoesExtras: [
      {
        titulo: '4. Propriedades ACID, Níveis de Isolamento e Anomalias de Concorrência',
        conteudo:
          'Transações relacionais garantem ACID: Atomicidade (tudo ou nada — rollback total se falhar!), Consistência (preserva restrições de integridade/FK/CHECK), Isolamento (execução concorrente sem interferência indevida) e Durabilidade (após COMMIT, persiste mesmo com queda de energia — log WAL/redo!). O padrão ANSI SQL define 4 níveis de isolamento em ordem crescente de rigor (e menor paralelismo!): Read Uncommitted (permite dirty read!), Read Committed (elimina dirty read; padrão PostgreSQL/Oracle), Repeatable Read (elimina non-repeatable read; padrão MySQL InnoDB), Serializable (elimina também phantom read — mais lento!).',
        pontosChave: [
          'Anomalias: Dirty read (lê não commitado) | Non-repeatable read (re-lê linha alterada) | Phantom read (novas linhas na mesma consulta).',
          'Atomicidade = undo log / rollback. Durabilidade = redo log / WAL.',
          'Sublinguagens SQL: DDL (CREATE/ALTER/DROP/TRUNCATE) | DML (SELECT/INSERT/UPDATE/DELETE) | DCL (GRANT/REVOKE) | TCL (COMMIT/ROLLBACK).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Para filtrar registros com valor nulo em SQL deve-se usar "IS NULL"; comparações com "= NULL" avaliam como UNKNOWN e não retornam linhas.',
        pegadinha: 'Escrever "SELECT * FROM agentes WHERE email = NULL" esperando listar registros sem e-mail.',
      },
      {
        certo: 'A cláusula HAVING filtra grupos após o GROUP BY (permitindo funções de agregação), enquanto WHERE filtra linhas individuais antes do agrupamento.',
        pegadinha: 'Usar "WHERE COUNT(*) > 5" no lugar de "HAVING COUNT(*) > 5".',
      },
    ],
  },

  'ti-pf-redes-osi-tcpip-cidr': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Uma sub-rede IPv4 /27 possui 32 endereços totais (2⁵), dos quais 30 são utilizáveis para hosts (excluídos rede e broadcast).',
        pegadinha: 'Dizer que um bloco /27 comporta 32 hosts ou 62 hosts úteis.',
      },
      {
        certo: 'No IPv6 não existe endereço de broadcast; suas comunicações utilizam unicast, multicast e anycast.',
        pegadinha: 'Afirmar que o IPv6 reserva o último endereço de cada sub-rede para broadcast geral.',
      },
    ],
  },

  'ti-pf-python-dados': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Em Python, "b = a" atribuído a uma lista cria um alias para o mesmo objeto em memória; modificar b também modifica a.',
        pegadinha: 'Assumir que atribuir uma lista a outra variável realiza cópia profunda independente automaticamente.',
      },
      {
        certo: 'No Pandas, df.loc[0:2] inclui o rótulo 2, enquanto df.iloc[0:2] segue a regra de exclusão do fim e retorna apenas as posições 0 e 1.',
        pegadinha: 'Tratar .loc e .iloc como idênticos em relação à inclusão do limite superior.',
      },
    ],
  },

  'ti-pf-criptografia-pki': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Funções de hash criptográfico (como SHA-256) são unidirecionais e não permitem reverter matematicamente o resumo para recuperar a mensagem original.',
        pegadinha: 'Dizer que o hash é uma criptografia reversível mediante o uso de uma chave pública ou privada.',
      },
      {
        certo: 'O certificado digital público (padrão X.509) armazena a chave pública do titular assinada pela Autoridade Certificadora, nunca a chave privada.',
        pegadinha: 'Afirmar que o certificado digital enviado no handshake TLS inclui a chave privada do servidor.',
      },
    ],
  },

  'ti-modelagem-mer-normalizacao': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Uma relação que está na 1FN e possui chave primária simples (um único atributo) encontra-se automaticamente na 2FN.',
        pegadinha: 'Procurar dependência parcial em tabela cuja chave primária é formada por um único campo.',
      },
      {
        certo: 'Um relacionamento N:M no modelo relacional exige a criação de uma tabela associativa contendo as chaves das entidades envolvidas.',
        pegadinha: 'Modelar um relacionamento N:M apenas colocando uma FK simples em uma das duas tabelas originais.',
      },
    ],
  },

  'ti-sql-avancado-acid': {
    secoesExtras: [
      {
        titulo: '4. Window Functions (Funções de Janela), CTEs e Índices B-Tree',
        conteudo:
          'Window functions (OVER PARTITION BY ... ORDER BY ...) calculam agregações ou rankings mantendo todas as linhas individuais (ao contrário do GROUP BY, que colapsa linhas!). Diferencie os três rankings: ROW_NUMBER() (1, 2, 3, 4 — nunca empata!); RANK() (1, 2, 2, 4 — empata e PULA número!); DENSE_RANK() (1, 2, 2, 3 — empata e NÃO pula número!). CTEs (WITH cte AS (...)) melhoram legibilidade e permitem consultas recursivas (árvores/hierarquias!). Quanto aos índices: B-Tree é o padrão para igualdade e intervalos (=, <, >, BETWEEN, LIKE "abc%"); Hash só suporta igualdade (=), mas não intervalos! ATENÇÃO: excesso de índices acelera SELECT, mas deixa INSERT/UPDATE/DELETE mais lentos e consome mais disco.',
        pontosChave: [
          'RANK() empata e pula (1,2,2,4) | DENSE_RANK() empata sem pular (1,2,2,3) | ROW_NUMBER() sempre distinto.',
          'LIKE "%abc" (curinga no início) normalmente impede uso do índice B-Tree padrão!',
          'Índices aceleram leituras (SELECT), mas penalizam escritas (INSERT/UPDATE/DELETE).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A função DENSE_RANK() atribui posições iguais em empates sem pular o próximo número inteiro (ex.: 1, 2, 2, 3), ao contrário de RANK() (1, 2, 2, 4).',
        pegadinha: 'Dizer que RANK() e ROW_NUMBER() devolvem valores idênticos quando há linhas empatadas.',
      },
      {
        certo: 'A adição indiscriminada de índices melhora consultas de leitura, mas degrada a performance de operações de escrita (INSERT, UPDATE e DELETE).',
        pegadinha: 'Recomendar indexar todas as colunas da tabela para acelerar transações intensivas de inserção.',
      },
    ],
  },

  'ti-redes-osi-seguranca-owasp': {
    secoesExtras: [
      {
        titulo: '5. Firewall Stateful/WAF, IDS/IPS, DMZ e Cookies Seguros',
        conteudo:
          'Distinga dispositivos de defesa perimetral: Firewall Stateless (filtra pacote a pacote sem contexto de sessão); Stateful (mantém tabela de estado das conexões!); WAF (Web Application Firewall — atua na camada 7/HTTP bloqueando SQLi e XSS!); IDS (Sistema de Detecção de Intrusão — passivo, gera ALERTA!); IPS (Prevenção — inline/ativo, BLOQUEIA o ataque!). DMZ (zona desmilitarizada): sub-rede intermediária que isola servidores públicos (web/DNS/e-mail) da rede interna! Atributos de segurança de cookies: "Secure" (só via HTTPS!), "HttpOnly" (bloqueia acesso via JavaScript — mitiga XSS!) e "SameSite" (mitiga CSRF!).',
        pontosChave: [
          'IDS = apenas detecta e alerta (passivo). IPS = detecta e bloqueia inline (ativo).',
          'WAF protege camada de aplicação HTTP/HTTPS (OWASP); firewall de pacotes atua em L3/L4.',
          'Cookie HttpOnly impede leitura via document.cookie em JavaScript (mitiga roubo de sessão por XSS).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A defesa primária e mais eficaz contra SQL Injection é o uso de consultas parametrizadas (prepared statements), separando código SQL de dados do usuário.',
        pegadinha: 'Dizer que usar HTTPS (TLS) ou esconder a estrutura da página impede ataques de SQL Injection.',
      },
      {
        certo: 'A flag "HttpOnly" impede que scripts JavaScript acessem o cookie (mitigando XSS), enquanto "Secure" restringe o envio a conexões HTTPS.',
        pegadinha: 'Inverter os papéis das flags Secure e HttpOnly nos cabeçalhos HTTP Set-Cookie.',
      },
    ],
  },

  'ti-bigdata-ml-python-engenharia': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Em conjuntos altamente desbalanceados (como detecção de 0,5% de fraudes), a acurácia isolada é enganosa; deve-se avaliar precisão, recall e F1-Score.',
        pegadinha: 'Concluir que um modelo com 99,5% de acurácia em base desbalanceada é excelente sem checar falsos negativos.',
      },
      {
        certo: 'No Scrum, o Product Owner é o responsável exclusivo por ordenar e gerenciar o Product Backlog, enquanto o Scrum Master facilita o processo e remove impedimentos.',
        pegadinha: 'Atribuir ao Scrum Master a autoridade para priorizar requisitos comerciais ou cobrar prazos individuais como chefe de projeto tradicional.',
      },
    ],
  },

  'pf-auditoria-sistemas-governanca-forense': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Conforme a RFC 3227, a coleta forense em sistema ligado deve priorizar dados mais voláteis (registradores, cache, RAM, conexões ativas) antes do desligamento ou da extração do disco rígido.',
        pegadinha: 'Recomendar puxar imediatamente o cabo de tomada da máquina ligada como primeiro passo obrigatório em toda apreensão digital.',
      },
      {
        certo: 'Para evitar destruição remota (remote wipe) de smartphones apreendidos ligados, deve-se isolar o aparelho em bolsa/gaiola de Faraday ou ativar modo avião documentado.',
        pegadinha: 'Deixar o celular conectado à rede móvel até a chegada ao laboratório pericial semanas depois.',
      },
    ],
  },
};
