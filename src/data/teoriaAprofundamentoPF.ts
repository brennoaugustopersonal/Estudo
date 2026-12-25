import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

export const TEORIA_APROFUNDAMENTO_PF: Record<string, ConteudoAprofundadoTopico> = {
  'contab-cpc00-equacao': {
    secoesDoutrina: [
      {
        titulo: '1. CPC 00 (R2): Características Qualitativas Fundamentais e de Melhoria',
        conteudo:
          'A Estrutura Conceitual para Relatório Financeiro (CPC 00 R2) orienta todo o Bloco III da Polícia Federal. A informação contábil útil deve possuir duas características qualitativas FUNDAMENTAIS: (1) Relevância (capacidade de fazer diferença nas decisões dos usuários, possuindo valor preditivo, valor confirmatório ou ambos — e sujeita ao aspecto específico da Materialidade); e (2) Representação Fidedigna (deve retratar os fenômenos econômicos de forma Completa, Neutra — sem viés, apoiada na Prudência como cautela na incerteza — e Livre de Erro). Além delas, existem 4 características qualitativas de MELHORIA (mnemônico CO-VE-TE-CO): Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade.',
        pontosChave: [
          'Prudência no CPC 00 (R2): não é mais característica autônoma, mas apoia a NEUTRALIDADE na representação fidedigna (exige cautela sem criar reservas ocultas ou subavaliar ativos deliberadamente).',
          'Primazia da Essência sobre a Forma: se a substância econômica divergir da forma jurídica (ex.: leasing financeiro), prevalece a essência econômica na representação fidedigna!',
          'Custo não é característica qualitativa: é uma restrição geral ao relatório financeiro.',
        ],
      },
      {
        titulo: '2. Equação Fundamental do Patrimônio e Situações Líquidas Patrimoniais',
        conteudo:
          'O patrimônio é composto pelo conjunto de Bens, Direitos (Ativo — recursos econômicos presentes controlados pela entidade como resultado de eventos passados, com potencial de produzir benefícios econômicos) e Obrigações exigíveis com terceiros (Passivo Exigível — obrigação presente de transferir recurso econômico como resultado de evento passado). A diferença residual é o Patrimônio Líquido (PL = Ativo − Passivo). Existem três grandes situações líquidas possíveis: (a) Favorável/Positiva (Ativo > Passivo, logo PL > 0); (b) Nula/Equilibrada (Ativo = Passivo, logo PL = 0); (c) Desfavorável / Passivo a Descoberto (Ativo < Passivo, logo PL < 0). Atenção: o Patrimônio Líquido NUNCA aparece no lado do Ativo — no Balanço Patrimonial, mesmo negativo (Passivo a Descoberto), o PL continua classificado no lado direito com sinal negativo/redutor!',
        pontosChave: [
          'Ativo Total sempre iguala o Passivo Total (Passivo Exigível + Patrimônio Líquido) por força das partidas dobradas.',
          'Fato: propriedade jurídica NÃO é requisito indispensável para reconhecer Ativo — o critério é CONTROLE + benefício econômico futuro (ex.: arrendamento mercantil financeiro).',
        ],
      },
      {
        titulo: '3. Regime de Competência vs Regime de Caixa e Fatos Contábeis',
        conteudo:
          'Pelo Regime de Competência (obrigatório na contabilidade societária — Lei 6.404/76), receitas e despesas são reconhecidas nos períodos em que ocorrem os fatos geradores econômicos, independentemente do recebimento ou pagamento em dinheiro! Ex.: venda a prazo em dezembro com recebimento em janeiro → receita reconhecida em DEZEMBRO; seguro pago à vista em janeiro cobrindo 12 meses → vai para Ativo ("Despesas Antecipadas") e é apropriado como despesa mensalmente à razão de 1/12 por mês! Já nos fatos contábeis: (1) Fato Permutativo (ou Qualitativo) apenas troca elementos do Ativo ou Passivo sem alterar o PL (ex.: compra de veículo à vista ou a prazo); (2) Fato Modificativo altera quantitativamente o PL (Aumentativo com receita; Diminutivo com despesa); (3) Fato Misto combina permuta com variação do PL (ex.: recebimento de duplicata com juros ou venda de mercadoria com lucro).',
        pontosChave: [
          'Aumento de Capital Social integralizado em dinheiro pelos sócios é Fato Modificativo Aumentativo: aumenta o PL sem gerar receita. Já o pagamento de dividendos declarados anteriormente (já no Passivo) é Fato Permutativo!',
          'Contas Retificadoras: Depreciação Acumulada, PECLD e Ajuste a Valor Presente reduzem o Ativo (têm saldo CREDOR!). Capital a Integralizar e Ações em Tesouraria reduzem o PL (têm saldo DEVEDOR!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático PF/CEBRASPE — Apropriação Mensal e Fato Misto',
      cenario:
        'Em 01/10/2025, uma empresa contrata seguro anual da frota pagando R$ 12.000 à vista. Além disso, liquida uma duplicata no valor nominal de R$ 5.000 com pagamento de R$ 5.400 devido a R$ 400 de juros por atraso.',
      analisePassoAPasso: [
        '1º — Seguro em 01/10: D: Seguros a Vencer (Ativo Circulante) R$ 12.000 / C: Caixa R$ 12.000 (fato permutativo inicial). Até 31/12 decorrem 3 meses (out, nov, dez) → reconhece R$ 3.000 de despesa na DRE 2025 e mantém R$ 9.000 no Ativo!',
        '2º — Pagamento da duplicata de R$ 5.000 por R$ 5.400: reduz Passivo em R$ 5.000, reduz Caixa (Ativo) em R$ 5.400 e reconhece Despesa de Juros de R$ 400 (reduz PL) = FATO MISTO DIMINUTIVO (3ª fórmula se 2D/1C).',
      ],
      conclusaoBanca:
        'Apenas R$ 3.000 do seguro impactam o resultado de 2025 pelo regime de competência, e o pagamento da duplicata com juros caracteriza fato misto diminutivo.',
    },
    jurisprudenciaVinculada: [
      'CPC 00 (R2): Características fundamentais são estritamente Relevância e Representação Fidedigna (Compreensibilidade e Comparabilidade são características de melhoria!).',
      'Lei 6.404/76 Art. 177: A escrituração deve seguir os princípios de contabilidade geralmente aceitos e o regime de competência.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Pelo CPC 00 (R2), quais são as duas características qualitativas FUNDAMENTAIS da informação contábil útil?',
        opcoes: [
          'Comparabilidade e Tempestividade.',
          'Relevância e Representação Fidedigna.',
          'Prudência e Materialidade.',
        ],
        corretaIndex: 1,
        explicacao:
          'As 2 fundamentais são Relevância e Representação Fidedigna. Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade são as 4 de melhoria.',
      },
      {
        pergunta:
          'Uma empresa recebe R$ 10.500 em caixa referentes à quitação antecipada de uma duplicata de R$ 11.000 (concedendo desconto financeiro de R$ 500 ao cliente). Esse evento configura:',
        opcoes: [
          'Fato permutativo puro.',
          'Fato misto diminutivo (reduz Ativo em R$ 500 líquidos e reduz o PL por despesa financeira).',
          'Fato modificativo aumentativo.',
        ],
        corretaIndex: 1,
        explicacao:
          'Entra R$ 10.500 no Caixa (D), sai R$ 11.000 de Clientes (C) e reconhece R$ 500 de Desconto Concedido (D - Despesa reduzindo o PL) → Fato Misto Diminutivo.',
      },
    ],
  },

  'ti-pf-bd-sql-acid': {
    secoesDoutrina: [
      {
        titulo: '1. Modelagem Relacional, Chaves e Normalização (1FN, 2FN, 3FN e BCNF)',
        conteudo:
          'Nos bancos de dados relacionais (Bloco II PF), os dados são estruturados em relações (tabelas/tuplas/atributos). A Chave Primária (PK) identifica unicamente cada tupla e não admite valores nulos nem duplicados (integridade de entidade); a Chave Estrangeira (FK) referencia a PK de outra tabela garantindo a integridade referencial. A Normalização elimina redundâncias e anomalias de inserção, atualização e exclusão em camadas progressivas: (1) Primeira Forma Normal (1FN): todos os atributos devem ser ATÔMICOS (proibidos campos multivalorados ou tabelas aninhadas); (2) Segunda Forma Normal (2FN): deve estar na 1FN e não possuir DEPENDÊNCIA FUNCIONAL PARCIAL (nenhum atributo não-chave pode depender apenas de parte de uma PK composta — logo, toda tabela na 1FN com PK simples de 1 coluna já está automaticamente na 2FN!); (3) Terceira Forma Normal (3FN): deve estar na 2FN e não possuir DEPENDÊNCIA TRANSITIVA (nenhum atributo não-chave pode depender de outro atributo não-chave).',
        pontosChave: [
          'Se a tabela tem chave primária SIMPLES (ex.: id_agente) e está na 1FN, já está obrigatoriamente na 2FN!',
          'Forma Normal de Boyce-Codd (BCNF): todo determinante deve ser uma chave candidata (mais restritiva que a 3FN).',
        ],
      },
      {
        titulo: '2. SQL Avançado (JOINs, GROUP BY, HAVING, Subconsultas) & ACID',
        conteudo:
          'A linguagem SQL divide-se em DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), DQL (SELECT) e DCL (GRANT, REVOKE). Na filtragem: WHERE filtra linhas INDIVIDUAIS ANTES da agregação (não aceita funções como SUM/COUNT!), enquanto HAVING filtra GRUPOS DEPOIS do GROUP BY! Atenção aos JOINs: INNER JOIN retorna apenas correspondências nas duas tabelas; LEFT JOIN preserva todas as linhas da tabela à esquerda (preenchendo colunas sem par à direita com NULL). Quanto às transações, memorize as 4 propriedades ACID: Atomicidade (tudo ou nada — commit completo ou rollback integral), Consistência (leva o banco de um estado íntegro a outro íntegro respeitando constraints), Isolamento (transações concorrentes não interferem umas nas outras) e Durabilidade (após o COMMIT, os dados persistem mesmo após queda de energia).',
        pontosChave: [
          'ORDER OF EXECUTION (ordem lógica SQL): FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
          'COUNT(*) conta todas as linhas incluindo NULL; COUNT(coluna) ignora valores NULL!',
          'DELETE apaga linhas, aceita WHERE e pode ser desfeito. TRUNCATE esvazia a tabela inteira. DROP apaga também a estrutura.',
          'NULL = NULL resulta em UNKNOWN: use IS NULL ou IS NOT NULL.',
        ],
      },
      {
        titulo: '3. Business Intelligence (Data Warehouse / OLAP / ETL) vs Bancos NoSQL',
        conteudo:
          'Enquanto sistemas transacionais (OLTP — bancos relacionais normalizados para alta taxa de escrita/leitura pontual) operam com dados atuais, o Data Warehouse (OLAP) é orientado por assunto, INTEGRADO, NÃO VOLÁTIL (apenas inserção e consulta histórica, sem UPDATE/DELETE frequentes) e VARIÁVEL NO TEMPO (histórico). No DW utiliza-se modelagem dimensional (Esquema Estrela/Star Schema com tabela Fato no centro e tabelas Dimensão desnormalizadas ao redor para acelerar consultas analíticas). Já os bancos NoSQL abrem mão de esquema rígido (schema-less) e seguem o teorema CAP / modelo BASE para escalabilidade horizontal, dividindo-se em 4 famílias: Chave-Valor (Redis), Documentos (MongoDB/JSON), Colunar (Cassandra) e Grafos (Neo4j — ideal para redes criminais e vínculos financeiros na investigação da PF!).',
        pontosChave: [
          'Operações OLAP clássicas: Slice (fatia), Dice (cubo menor), Drill-down (aumentar detalhe/granularidade), Roll-up (agregar/subir nível) e Pivot (girar eixos).',
          'DW costuma ser DESNORMALIZADO (3FN não é desejável no Star Schema) para reduzir JOINs em análises de milhões de registros!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso PF — Query SQL Analítica e Normalização',
      cenario:
        'Um investigador da PF executa a consulta: SELECT uf, COUNT(*) FROM ocorrencias WHERE valor > 1000 GROUP BY uf HAVING COUNT(*) >= 5 ORDER BY COUNT(*) DESC;',
      analisePassoAPasso: [
        '1º — WHERE valor > 1000 filtra apenas as ocorrências individuais acima de mil reais (executado antes do agrupamento).',
        '2º — GROUP BY uf agrupa as linhas filtradas por Estado.',
        '3º — HAVING COUNT(*) >= 5 elimina os Estados que tiveram menos de 5 ocorrências qualificadas (filtro de grupo impossível no WHERE).',
      ],
      conclusaoBanca:
        'Consulta sintática e semanticamente válida: WHERE filtra tuplas antes do agrupamento e HAVING filtra grupos agregados.',
    },
    jurisprudenciaVinculada: [
      'A banca pode confundir Atomicidade com Isolamento ou afirmar que Data Warehouse deve seguir estritamente a 3FN (Falso: DW adota esquema estrela/floco desnormalizado!).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Em uma relação já na 1FN cuja chave primária é composta por (id_operacao, id_agente), verifica-se que o atributo "nome_agente" depende funcionalmente apenas de "id_agente". Essa tabela viola qual forma normal?',
        opcoes: ['Apenas a 3FN (dependência transitiva).', 'A 2FN (dependência funcional parcial).', 'Nenhuma forma normal.'],
        corretaIndex: 1,
        explicacao:
          'Quando um atributo não-chave depende apenas de PARTE da chave primária composta, há dependência parcial — violação direta da Segunda Forma Normal (2FN).',
      },
      {
        pergunta:
          'Qual cláusula SQL é obrigatória para filtrar resultados após a aplicação de funções de agregação (como SUM ou AVG) em consultas com GROUP BY?',
        opcoes: ['WHERE', 'HAVING', 'DISTINCT'],
        corretaIndex: 1,
        explicacao:
          'WHERE não aceita funções agregadas sobre grupos; o filtro pós-agrupamento é feito com HAVING.',
      },
    ],
  },

  'ti-pf-redes-osi-tcpip-cidr': {
    secoesDoutrina: [
      {
        titulo: '1. Camadas OSI (7) vs TCP/IP (4), Protocolos, Portas e Encapsulamento',
        conteudo:
          'O modelo OSI possui 7 camadas (Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação), enquanto a arquitetura TCP/IP concentra em 4 camadas (Acesso à Rede, Internet, Transporte e Aplicação). No encapsulamento descendente: Camada de Aplicação gera Dados; Transporte (TCP/UDP) cria SEGMENTOS (TCP) ou DATAGRAMAS (UDP); Rede/Internet (IP) cria PACOTES; Enlace cria QUADROS (Frames — com endereço físico MAC) e Física transmite BITS. Portas bem conhecidas: HTTP (80), HTTPS (443 — usa TLS/SSL), SSH (22 — acesso remoto criptografado), Telnet (23 — texto claro!), FTP (20/21), SMTP (25/587 — envio de e-mail), POP3 (110 — baixa e apaga por padrão), IMAP (143 — sincroniza pastas no servidor), DNS (53 — traduz domínio em IP, usa UDP em consultas e TCP em transferência de zona), DHCP (67/68 — atribui IP automático via UDP).',
        pontosChave: [
          'TCP (orientado à conexão, handshake em 3 vias SYN / SYN-ACK / ACK, entrega confiável, controle de fluxo/congestionamento) vs UDP (não orientado, sem garantia, menor latência: DNS, DHCP, VoIP, streaming).',
          'Switch trabalha na Camada 2 (Enlace — usa endereço MAC, separa domínios de colisão); Roteador trabalha na Camada 3 (Rede — usa endereço IP, separa domínios de broadcast!).',
          'No TCP/IP, a camada de Acesso à Rede reúne as camadas 1 e 2 do OSI, e a de Aplicação reúne as camadas 5, 6 e 7.',
          'VLAN também separa domínios de broadcast. Hub e repetidor atuam na camada física.',
          'IPv4 tem 32 bits. IPv6 tem 128 bits e não usa broadcast: usa multicast.',
        ],
      },
      {
        titulo: '2. Endereçamento IPv4, Máscaras CIDR (/24, /26, /28) e IPv6',
        conteudo:
          'Um endereço IPv4 possui 32 bits divididos em 4 octetos (ex.: 192.168.10.0/26). A notação CIDR "/N" indica quantos bits à esquerda representam a REDE; logo, restam (32 − N) bits para HOSTS! Fórmula para a quantidade de endereços IP utilizáveis (hosts válidos) numa sub-rede IPv4: 2^(32 − N) − 2 (subtraindo o 1º endereço, que identifica a REDE, e o último endereço, que é o BROADCAST!). Ex.: em uma rede /26, restam 32 − 26 = 6 bits → 2^6 = 64 endereços totais → 64 − 2 = 62 hosts utilizáveis! A máscara correspondente é obtida ligando 26 bits "1": 255.255.255.192! Já o IPv6 utiliza 128 bits (8 grupos hexadecimais separados por dois-pontos), eliminando a necessidade nativa de NAT e substituindo Broadcast por Multicast/Anycast.',
        pontosChave: [
          'Endereços IP Privados (RFC 1918 — não roteáveis na Internet pública, exigem NAT): 10.0.0.0/8 | 172.16.0.0/12 (172.16 a 172.31) | 192.168.0.0/16.',
          'Loopback: 127.0.0.0/8 (IPv4) e ::1 (IPv6).',
          'Hosts úteis = 2ʰ − 2: /24 tem 254, /25 tem 126, /26 tem 62, /27 tem 30, /28 tem 14 e /30 tem 2.',
          'Endereço 169.254.x.x (APIPA) indica falha do DHCP.',
        ],
      },
      {
        titulo: '3. Segurança em Redes, VPN, Firewall e Criptografia Assimétrica',
        conteudo:
          'Firewalls filtram pacotes por IPs/portas (Stateless) ou mantêm tabela de estado das conexões (Stateful) ou ainda inspecionam camada de aplicação (WAF/Proxy). IDS apenas detecta e gera alertas de intrusão; IPS detecta E bloqueia ativamente em linha. A VPN (Rede Privada Virtual) cria um túnel criptografado seguro sobre a internet pública usando protocolos como IPsec (camada de rede) ou OpenVPN/TLS. Na criptografia, chave SIMÉTRICA (ex.: AES) usa a mesma chave para cifrar e decifrar (rápida para grandes volumes); chave ASSIMÉTRICA (ex.: RSA, ECC) usa um par matematicamente vinculado (pública e privada): para CONFIDENCIALIDADE cifra-se com a chave PÚBLICA do destinatário (só ele decifra com sua privada); para ASSINATURA DIGITAL (autenticidade + integridade + irretratabilidade/não repúdio) assina-se o HASH (SHA-256) do documento com a chave PRIVADA do remetente!',
        pontosChave: [
          'Função Hash (SHA-256, SHA-3): algoritmo unidirecional de tamanho fixo; garante INTEGRIDADE — jamais serve para confidencialidade reversível!',
          'Regra de ouro da Assinatura Digital: ASSINA com a PRIVADA do emissor; CONFERE com a PÚBLICA do emissor!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Cálculo PF/CEBRASPE — Sub-rede IPv4 /27',
      cenario:
        'Uma delegacia da PF recebeu o bloco 192.168.50.0/27 para segmentar suas estações de trabalho de perícia forense.',
      analisePassoAPasso: [
        '1º — Bits de host = 32 − 27 = 5 bits.',
        '2º — Total de endereços no bloco = 2^5 = 32 endereços (de .0 a .31).',
        '3º — Hosts válidos = 32 − 2 = 30 estações (.1 a .30), pois .0 é endereço da rede e .31 é o broadcast.',
        '4º — Último octeto da máscara = 128 + 64 + 32 = 224 → máscara 255.255.255.224.',
      ],
      conclusaoBanca:
        'A rede 192.168.50.0/27 comporta exatamente 30 hosts válidos e utiliza máscara 255.255.255.224.',
    },
    jurisprudenciaVinculada: [
      'A banca pode dizer que na assinatura digital a mensagem inteira é cifrada com a chave privada (ERRADO — calcula-se o resumo HASH da mensagem e cifra-se o hash com a chave privada!).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Quantos endereços IP válidos podem ser atribuídos a computadores em uma sub-rede IPv4 com prefixo /28?',
        opcoes: ['16 endereços.', '14 endereços.', '30 endereços.'],
        corretaIndex: 1,
        explicacao:
          'Com /28 sobram 4 bits (32 - 28). 2^4 = 16 endereços totais; subtraindo rede e broadcast (16 - 2), restam 14 hosts válidos.',
      },
      {
        pergunta:
          'Para garantir CONFIDENCIALIDADE ao enviar um documento criptografado para um destinatário específico usando criptografia assimétrica (RSA), o remetente deve cifrar os dados com:',
        opcoes: [
          'A chave pública do destinatário.',
          'A chave privada do remetente.',
          'O resumo hash SHA-256 do destinatário.',
        ],
        corretaIndex: 0,
        explicacao:
          'Confidencialidade exige cifrar com a chave PÚBLICA do destinatário (para que somente ele decifre com sua privada). A chave privada do remetente é usada para Assinatura Digital.',
      },
    ],
  },

  'estat-posicao-dispersao': {
    secoesDoutrina: [
      {
        titulo: '1. Medidas de Tendência Central (Média, Mediana, Moda) e Propriedades Lineares',
        conteudo:
          'Em Estatística Descritiva (Bloco I PF), a MÉDIA ARITMÉTICA é a soma dos valores dividida pelo total de elementos — é muito sensível a valores extremos (outliers). A MEDIANA é o valor central do conjunto ordenado (rol): se n for ímpar, é o elemento exato da posição (n+1)/2; se n for par, é a média dos dois centrais — a mediana é ROBUSTA contra outliers! A MODA é o valor de maior frequência. Propriedades essenciais para questões sem conta longa (transformação linear Y = aX + b): a Média e a Mediana sofrem ambos os efeitos de multiplicação (a) e soma (b): Média(Y) = a·Média(X) + b. Já as medidas de dispersão absolutas (Amplitude, Desvio-Padrão, Amplitude Interquartílica) IGNORAM a constante somada (+b) e multiplicam apenas por |a|: DP(aX + b) = |a|·DP(X)!',
        pontosChave: [
          'A soma dos desvios simples em relação à média aritmética é SEMPRE ZERO: Σ(xi − μ) = 0.',
          'A Variância (σ²) de Y = aX + b multiplica pelo QUADRADO da constante: Var(aX + b) = a² · Var(X)!',
        ],
      },
      {
        titulo: '2. Dispersão (Variância, Desvio-Padrão, CV) e Separatrizes (Quartis e Box-Plot)',
        conteudo:
          'Variância mede o quadrado médio dos desvios em torno da média; o Desvio-Padrão (DP) é a raiz quadrada da variância (mantém a unidade original dos dados). ATENÇÃO: para comparar a variabilidade de conjuntos com médias muito diferentes ou unidades distintas (ex.: peso vs altura, ou dois salários médios distintos), NÃO se usa o desvio-padrão — usa-se o COEFICIENTE DE VARIAÇÃO (CV = DP / Média), medida adimensional de dispersão relativa (quanto menor o CV, mais homogêneo é o conjunto!). No Box-Plot, a caixa central vai do 1º Quartil (Q1 = 25%) ao 3º Quartil (Q3 = 75%), com linha interna indicando a Mediana (Q2 = 50%); sua largura é a Amplitude Interquartílica (IQR = Q3 − Q1). Pontos além de Q1 − 1,5·IQR ou Q3 + 1,5·IQR são identificados como OUTLIERS (valores discrepantes).',
        pontosChave: [
          'Fórmula prática da variância populacional: Var(X) = E(X²) − [E(X)]² ("média dos quadrados menos quadrado da média").',
          'Variância amostral divide por (n − 1) (correção de Bessel para estimador não viciado).',
          'Somar R$ 500 a todos os salários aumenta a média e a mediana em R$ 500 e não muda a variância nem o desvio-padrão. Com a média maior, o CV cai.',
        ],
      },
      {
        titulo: '3. Assimetria (Pearson) e Curtose — Relação entre Média, Mediana e Moda',
        conteudo:
          'A posição relativa entre Média, Mediana e Moda revela a forma da distribuição: (1) Distribuição Simétrica: Média = Mediana = Moda; (2) Assimétrica Positiva (ou à direita — cauda longa para valores altos, ex.: distribuição de renda): Moda < Mediana < Média (a média é puxada para a direita pelos valores altos!); (3) Assimétrica Negativa (ou à esquerda — cauda longa para valores baixos): Média < Mediana < Moda! Lembre do macete alfabético: na assimetria POSITIVA, a ordem crescente é exatamente a ordem alfabética inversa ou lembre que a MÉDIA acompanha sempre a CAUDA da distribuição!',
        pontosChave: [
          'A média é SEMPRE puxada na direção da cauda mais longa (outliers puxam a média, mas quase não deslocam a mediana).',
          'Curtose (grau de achatamento): Mesocúrtica (normal), Leptocúrtica (mais afilada/pontuda) e Platicúrtica (mais achatada).',
          'Mediana e intervalo interquartílico (Q3 − Q1) são medidas robustas: quase não mudam com valores extremos.',
          'Para valores positivos: média harmônica ≤ média geométrica ≤ média aritmética.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Questão CEBRASPE PF — Transformação Linear e Coeficiente de Variação',
      cenario:
        'Uma amostra de salários em uma delegacia apresenta Média = R$ 8.000 e Desvio-Padrão = R$ 1.600. Concede-se reajuste composto por 10% de aumento sobre o valor atual mais um auxílio fixo de R$ 500 para cada servidor.',
      analisePassoAPasso: [
        '1º — Modelar Y = 1,10·X + 500.',
        '2º — Nova Média: 1,10 × 8.000 + 500 = 8.800 + 500 = R$ 9.300.',
        '3º — Novo Desvio-Padrão: constante fixa (+500) não altera dispersão! DP(Y) = 1,10 × 1.600 = R$ 1.760.',
        '4º — Variância cresce pelo quadrado: 1,10² = 1,21 (aumentou 21%).',
      ],
      conclusaoBanca:
        'A média sobe para R$ 9.300, o desvio-padrão aumenta exatamente 10% (para R$ 1.760) e o bônus fixo de R$ 500 tem impacto zero sobre a variância e o desvio-padrão.',
    },
    jurisprudenciaVinculada: [
      'A banca pode afirmar que adicionar uma constante k a todos os dados aumenta o desvio-padrão em k (ERRADO: constante aditiva NÃO altera o desvio-padrão!).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Se somarmos exatamente 10 pontos à nota de todos os candidatos de uma turma que tinha média 50 e desvio-padrão 8, os novos valores serão:',
        opcoes: [
          'Média 60 e desvio-padrão 18.',
          'Média 60 e desvio-padrão 8.',
          'Média 50 e desvio-padrão 8.',
        ],
        corretaIndex: 1,
        explicacao:
          'Adicionar uma constante b altera a média em +b (50 + 10 = 60), mas preserva inalteradas todas as medidas de dispersão (DP permanece 8).',
      },
      {
        pergunta:
          'Em uma distribuição fortemente assimétrica à direita (positiva), qual é a ordem esperada entre Média, Mediana e Moda?',
        opcoes: [
          'Média < Mediana < Moda',
          'Moda < Mediana < Média',
          'Mediana < Moda < Média',
        ],
        corretaIndex: 1,
        explicacao:
          'Na assimetria positiva (cauda longa à direita), os valores altos puxam a Média para cima/direita: Moda < Mediana < Média.',
      },
    ],
  },
};
