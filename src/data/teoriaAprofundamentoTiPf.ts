import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — TI AVANÇADA POLÍCIA FEDERAL (6 TÓPICOS RESTANTES)
 */
export const TEORIA_APROFUNDAMENTO_TI_PF: Record<string, ConteudoAprofundadoTopico> = {
  'ti-pf-python-dados': {
    secoesDoutrina: [
      {
        titulo: '1. Estruturas de Dados, Tipagem Dinâmica, Slicing & Comprehensions em Python 3',
        conteudo:
          'A prova da Polícia Federal (CEBRASPE) exige domínio prático de Python 3 aplicado à ciência de dados e automação pericial. Estruturas nativas críticas: (1) LISTAS ("list" — mutáveis, ordenadas, indexadas: `[1, 2, 3]`); (2) TUPLAS ("tuple" — IMUTÁVEIS, ordenadas: `(1, 2, 3)` — atenção: uma tupla de 1 único elemento precisa de vírgula `(1,)` pois `(1)` é `int`!); (3) CONJUNTOS ("set" — mutáveis, NÃO ordenados, elementos ÚNICOS sem duplicatas: `{1, 2}` — suportam união `|`, interseção `&` e diferença `-`!); (4) DICIONÁRIOS ("dict" — chave:valor hashable, mutáveis, mantêm ordem de inserção desde Python 3.7: `{"a": 1}`).',
        pontosChave: [
          'Slicing `lista[inicio:fim:passo]`: O índice `fim` é EXCLUSIVO (aberto)! Índice negativo conta do final (`-1` é o último elemento); `[::-1]` inverte a lista/string!',
          'Cuidado com cópia rasa vs referência: `b = a` NÃO copia a lista — ambas apontam para o mesmo objeto na memória (alterar `b.append(9)` altera `a`!). Para copiar use `a.copy()` ou `a[:]` (e `copy.deepcopy()` para listas aninhadas)!',
          'List Comprehension: `[x**2 for x in range(5) if x % 2 == 0]` gera `[0, 4, 16]` de forma concisa (`range(5)` vai de 0 até 4!).',
          'Mutáveis: list, dict e set. Imutáveis: int, float, str, tuple e frozenset.',
          'Exemplo: se s = "POLICIA", então s[0:3] é "POL" e s[::-1] é "AICILOP".',
        ],
      },
      {
        titulo: '2. Ecossistema de Dados em Python: NumPy, Pandas (DataFrame) e R (Comparativo PF)',
        conteudo:
          'Pandas e NumPy servem para analisar grandes bases de dados: (1) `DataFrame` (tabela 2D com rótulos de linha/índice e colunas) e `Series` (coluna 1D); (2) Seleção: `df.loc[linha_rotulo, col_nome]` (BASEADO EM RÓTULOS — o fatiamento no `.loc["a":"c"]` INCLUI ambos os extremos!) vs `df.iloc[linha_pos, col_pos]` (BASEADO EM POSIÇÃO INTEIRA 0-based — exclui o último extremo igual ao Python padrão!); (3) Tratamento de nulos (`NaN`): `df.isna()`, `df.dropna()`, `df.fillna(valor)`; (4) Agregação: `df.groupby("uf")["valor"].sum()` e junção relacional `pd.merge(df1, df2, on="cpf", how="inner")`.',
        pontosChave: [
          'Em R: indexação começa em `1` (1-based!), atribuição idiomática usa `<-`, e `c(1, 2, 3)` cria vetores atômicos homogêneos (coerção automática se misturar string com número!).',
          'NumPy `ndarray`: arrays homogêneos vetorizados em C — `arr * 2` aplica operação elemento a elemento (broadcasting), diferente de lista Python onde `[1, 2] * 2` duplica para `[1, 2, 1, 2]`!',
          'concat() empilha linhas ou colunas; merge() junta tabelas por uma chave.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Questão Estilo PF (CEBRASPE) — Slicing, Referência de Lista & Pandas loc/iloc',
      cenario:
        'Em script pericial: `a = [10, 20, 30, 40]; b = a; b[1:3] = [99]`. Qual o resultado impresso em `print(a)` e qual a diferença entre `df.loc[0:2]` e `df.iloc[0:2]` num DataFrame com índice inteiro padrão `0,1,2,3`?',
      analisePassoAPasso: [
        '1º — `b` referencia a mesma lista `a`; o slice `1:3` (índices 1 e 2, ou seja `20, 30`) é substituído por `[99]`, logo `a` passa a ser `[10, 99, 40]`!',
        '2º — No Pandas, `df.loc[0:2]` retorna 3 linhas (rótulos 0, 1 e 2 inclusivo!), enquanto `df.iloc[0:2]` retorna apenas 2 linhas (posições 0 e 1)!',
      ],
      conclusaoBanca: 'Aliasing de lista mutável + distinção inclusiva do `.loc` vs exclusiva do `.iloc`.',
    },
    jurisprudenciaVinculada: [
      'Edital PF (Agente/Escrivão/Perito TI): Linguagens Python e R aplicadas à análise exploratória, limpeza de dados e estatística computacional.',
    ],
    mnemonicos: [
      {
        sigla: '.LOC = Label (Inclusivo nos 2 lados) · .ILOC = Integer Position (Exclui o fim)',
        significado: 'Regra clássica de indexação no Pandas DataFrame',
        aplicacao: 'No Python puro e no `.iloc`, o fim do slice fica de fora; no `.loc` por rótulo, o fim é incluído!',
      },
    ],
    dicasProva: [
      'Em Python: `is` compara IDENTIDADE de objeto na memória (`id(a) == id(b)`), enquanto `==` compara IGUALDADE DE VALOR! Além disso, booleanos `True == 1` e `False == 0` são subtipos de `int`!',
      'Chaves de dicionário e elementos de `set` precisam ser HASHABLE (imutáveis como `int`, `str`, `tuple` de imutáveis) — você NUNCA pode usar uma `list` como chave de um `dict`!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Em Python, `lista * 2` repete os elementos da lista; já num `numpy.ndarray`, `arr * 2` multiplica cada elemento numericamente por 2.',
        pegadinha: 'Afirmar que multiplicar uma lista nativa do Python por 2 multiplica matematicamente cada item numérico dela.',
      },
      {
        certo: 'Atribuir `b = a` entre duas listas em Python cria um alias para o mesmo objeto em memória, não uma cópia independente.',
        pegadinha: 'Dizer que alterações subsequentes via `b.append()` nunca afetam `a`.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No código Python `dados = [10, 20, 30, 40, 50]; sub = dados[1:4:2]`, qual será o valor exato da variável `sub`?',
        opcoes: ['[20, 40].', '[10, 30, 50].', '[20, 30, 40].'],
        corretaIndex: 0,
        explicacao: 'Índice inicial 1 (20), até antes do índice 4 (exclui 50), com passo 2 → pega índice 1 (20) e índice 3 (40).',
      },
      {
        pergunta: 'Na biblioteca Pandas, para selecionar linhas pela POSIÇÃO NUMÉRICA inteira (0-based, excluindo o limite superior do slice), utiliza-se o indexador:',
        opcoes: ['df.iloc[...]', 'df.loc[...]', 'df.at[...]'],
        corretaIndex: 0,
        explicacao: 'iloc = integer location (baseado em posição inteira 0-based com fim exclusivo).',
      },
    ],
  },

  'ti-pf-criptografia-pki': {
    secoesDoutrina: [
      {
        titulo: '1. Criptografia Simétrica (AES), Assimétrica (RSA/ECC), Hash (SHA-256) e Cadeia ICP-Brasil',
        conteudo:
          'Arquitetura criptográfica: (1) SIMÉTRICA (Chave Única/Secreta — AES-128/256, ChaCha20, DES/3DES legado): altíssimo desempenho para grandes volumes de dados (ex: cifrar disco BitLocker ou fluxo TLS), MAS possui o problema da distribuição segura da chave; (2) ASSIMÉTRICA (Par de Chaves Pública + Privada — RSA, ECC/ECDSA, Diffie-Hellman): resolve a troca de chaves e permite Assinatura Digital, porém é computacionalmente muito mais lenta — por isso, na prática (TLS/HTTPS, PGP), usa-se CRIPTOGRAFIA HÍBRIDA (troca-se a chave de sessão simétrica usando assimétrica, e o tráfego pesado segue em simétrica!); (3) FUNÇÕES HASH CRIPTOGRÁFICAS (MD5/SHA-1 quebrados para colisão → use SHA-256 / SHA-3!): função UNIDIRECIONAL (mão única, NÃO permite reverter para o texto original!), saída de tamanho FIXO (256 bits no SHA-256), determinística e resistente a colisões ("efeito avalanche": mudar 1 bit na entrada muda radicalmente ~50% dos bits do hash — base da preservação de evidências digitais forenses!).',
        pontosChave: [
          'ICP-Brasil (MP 2.200-2/2001): Estrutura hierárquica em árvore — AC Raiz (ITI) → Autoridades Certificadoras (ACs credenciadas) → Autoridades de Registro (ARs, validam presencial/videoconferência a identidade do titular!). Certificados A1 (arquivo/software, validade 1 ano) vs A3 (mídia física token/smartcard/nuvem HSM, validade até 5 anos!).',
          'PKI / Certificado Digital X.509: Vincula uma Chave PÚBLICA à identidade do titular, assinado digitalmente pela AC emissora! Lembre-se: o Certificado Digital NÃO contém a chave privada do usuário — contém sua Chave PÚBLICA e é assinado com a chave PRIVADA da AC!',
          'Revogação de certificado: consulta-se a lista de certificados revogados (LCR) ou o protocolo OCSP.',
          'ECC usa chaves bem menores que o RSA para segurança equivalente. Hash não tem chave: não se "descriptografa".',
        ],
      },
      {
        titulo: '2. Protocolos Seguros (TLS 1.3, IPsec), Perfect Forward Secrecy (PFS) e Revogação (CRL/OCSP)',
        conteudo:
          'No TLS 1.3 (sucessor moderno do TLS 1.2): eliminou cifras inseguras (RC4, SHA-1, RSA estático para troca de chave!), exige Ephemeral Diffie-Hellman (ECDHE) garantindo PERFECT FORWARD SECRECY (Sigilo Perfeito Futuro: mesmo que a chave privada do servidor seja comprometida no futuro, sessões passadas gravadas NÃO podem ser decifradas!). Verificação de certificado revogado: LCR / CRL (Lista de Certificados Revogados — arquivo periódico baixado) vs OCSP (Online Certificate Status Protocol — consulta em tempo real, com variante OCSP Stapling!).',
        pontosChave: [
          'Diferença entre Criptografia (garante confidencialidade — processo reversível com chave) e Hash (garante integridade — processo IRREVERSÍVEL sem chave!).',
          'HMAC = Hash com chave secreta compartilhada (garante tanto INTEGRIDADE quanto AUTENTICIDADE!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Forense PF — Verificação de Imagem Forense com SHA-256 & X.509',
      cenario:
        'Perito da PF gera o hash SHA-256 de um HD apreendido no momento da apreensão, espelha bit a bit para análise e, no tribunal, a defesa afirma que o hash permite reconstruir o texto original do disco e que o certificado X.509 guarda a chave privada do perito.',
      analisePassoAPasso: [
        '1º — Funções hash (SHA-256) são unidirecionais (mão única): é computacionalmente impossível reconstruir os dados originais a partir do resumo hash!',
        '2º — O certificado digital X.509 público contém a chave PÚBLICA do titular (assinada pela chave privada da Autoridade Certificadora) — a chave privada permanece isolada no token A3 do perito.',
      ],
      conclusaoBanca: 'Hash não é descriptografável; certificado X.509 carrega chave pública e nunca a privada.',
    },
    jurisprudenciaVinculada: [
      'MP nº 2.200-2/2001 (ICP-Brasil): Presunção de veracidade de documentos assinados eletronicamente com certificado ICP-Brasil.',
      'CPP Art. 158-A e ABNT NBR ISO/IEC 27037: Identificação e preservação de evidências digitais mediante registro de hash criptográfico.',
    ],
    mnemonicos: [
      {
        sigla: 'HASH = Mão Única + Tamanho Fixo + Integridade (Não dá p/ reverter!)',
        significado: 'Propriedades matemáticas do SHA-256/SHA-512',
        aplicacao: 'MD5 e SHA-1 sofreram ataques de colisão e não devem ser usados isoladamente hoje para segurança crítica.',
      },
      {
        sigla: 'ITI = AC Raiz · AR = Identifica o Titular · X.509 = Chave Pública Assinada pela AC',
        significado: 'Papéis dentro da PKI ICP-Brasil',
        aplicacao: 'Revogação é consultada via CRL (lista) ou OCSP (online).',
      },
    ],
    dicasProva: [
      'Atestar "não-repúdio" (irretratabilidade) exige criptografia ASSIMÉTRICA (assinatura com chave privada exclusiva do titular) — criptografia simétrica com chave compartilhada pelos dois lados NÃO prova qual dos dois gerou a mensagem!',
      'IPsec atua na camada de Rede (Camada 3 OSI) — com modos Transporte (cifra apenas payload) e Túnel (cifra pacote IP inteiro, típico de VPNs site-to-site!); já o TLS atua acima do TCP!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A criptografia simétrica isolada garante confidencialidade e (com MAC) integridade, mas não garante o não-repúdio porque ambos os comunicantes possuem a mesma chave secreta.',
        pegadinha: 'Afirmar que o algoritmo AES-256 garante por si só o princípio do não-repúdio (irretratabilidade).',
      },
      {
        certo: 'O resumo criptográfico gerado pelo SHA-256 tem tamanho fixo de 256 bits independentemente de o arquivo ter 1 KB ou 1 TB.',
        pegadinha: 'Dizer que o tamanho da saída do algoritmo SHA-256 cresce proporcionalmente ao tamanho do arquivo periciado.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No contexto de certificação digital ICP-Brasil (padrão X.509), o certificado digital emitido para um usuário armazena:',
        opcoes: [
          'A chave pública e os dados identificadores do titular, assinados digitalmente com a chave privada da Autoridade Certificadora.',
          'A chave privada secreta do titular protegida em texto claro dentro do arquivo.',
          'Exclusivamente o código hash SHA-256 da senha de login do servidor.',
        ],
        corretaIndex: 0,
        explicacao: 'O certificado digital é um documento público que vincula uma chave PÚBLICA a um titular com a assinatura privada da AC.',
      },
      {
        pergunta: 'Qual propriedade do protocolo TLS 1.3 assegura que o vazamento futuro da chave privada de longo prazo do servidor NÃO permitirá decifrar comunicações gravadas anteriormente?',
        opcoes: ['Perfect Forward Secrecy (Sigilo Perfeito Futuro) via chaves efêmeras (ECDHE).', 'OCSP Stapling.', 'Certificado A1 autoassinado.'],
        corretaIndex: 0,
        explicacao: 'Perfect Forward Secrecy gera chaves de sessão efêmeras descartadas após cada conexão.',
      },
    ],
  },

  'ti-modelagem-mer-normalizacao': {
    secoesDoutrina: [
      {
        titulo: '1. Modelagem Conceitual (MER / Peter Chen), Cardinalidade e Entidades Fracas',
        conteudo:
          'No Modelo Entidade-Relacionamento (MER): ENTIDADE (retângulo — objeto distinguível do mundo real); ENTIDADE FRACA (retângulo duplo — NÃO possui chave primária própria suficiente para identificá-la, dependendo existencialmente de uma entidade forte/proprietária, ligada por relacionamento identificador de losango duplo, ex: Dependente ligado a Servidor!); ATRIBUTO (simples vs composto; monovalorado vs multivalorado = elipse dupla; armazenado vs derivado = elipse tracejada, ex: idade calculada da data_nascimento!); RELACIONAMENTO (losango — cardinalidade 1:1, 1:N, N:N e participação total [obrigatória, linha dupla] vs parcial [opcional, linha simples]!).',
        pontosChave: [
          'Transformação MER → Lógico Relacional: Relacionamento N:N (Muitos para Muitos) SEMPRE gera uma NOVA TABELA associativa (cuja chave primária composta é formada pelas chaves estrangeiras das duas entidades!); Relacionamento 1:N leva a FK para o lado "N" (muitos!); Atributo MULTIVALORADO também gera uma NOVA TABELA!',
          'Generalização / Especialização (Herança): Total vs Parcial (toda superclasse deve pertencer a pelo menos uma subclasse?) e Disjunta/Exclusiva ("d") vs Sobreposta ("o" / Overlapping).',
          'A chave da entidade fraca junta a chave da entidade forte com o discriminador. Nenhuma parte da chave primária pode ser NULL.',
        ],
      },
      {
        titulo: '2. Normalização Relacional (1FN, 2FN, 3FN e BCNF)',
        conteudo:
          'Objetivo da Normalização: eliminar redundâncias e anomalias de inserção, atualização e exclusão! (1) 1ª FORMA NORMAL (1FN): TODOS os atributos devem ser ATÔMICOS (indivisíveis — SEM atributos multivalorados, repetitivos ou compostos aninhados na mesma célula!); (2) 2ª FORMA NORMAL (2FN): estar na 1FN + eliminar DEPENDÊNCIA PARCIAL — TODO atributo não-chave deve depender da chave primária INTEIRA, e não de apenas parte de uma chave composta! (Atalho: se a tabela tem chave primária SIMPLES de 1 única coluna e está na 1FN, ela JÁ ESTÁ AUTOMATICAMENTE na 2FN!); (3) 3ª FORMA NORMAL (3FN): estar na 2FN + eliminar DEPENDÊNCIA TRANSITIVA — nenhum atributo não-chave pode depender funcionalmente de OUTRO atributo não-chave (ex: tabela tem `id_aluno → cep → cidade/estado` = viola a 3FN porque `cidade` depende de `cep`, não diretamente da PK!); (4) BCNF (Boyce-Codd): todo determinante deve ser uma superchave (candidata).',
        pontosChave: [
          'Resumo das Formas Normais: 1FN = Atômico (sem repetição/lista na coluna); 2FN = Sem dependência parcial (em chave composta); 3FN = Sem dependência transitiva (não-chave → não-chave)!',
          'Desnormalização controlada em Data Warehouse / BI (Modelo Dimensional Estrela/Star Schema): tabelas Dimensão costumam ser intencionalmente DESNORMALIZADAS (ficam na 2FN, violando propositalmente a 3FN) para acelerar consultas analíticas com menos JOINs!',
          'Regra de Kent: o atributo depende da chave (1FN), da chave inteira (2FN) e só da chave (3FN).',
          'A chave estrangeira garante a integridade referencial. Ela pode ser nula, salvo se a coluna for NOT NULL.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos TI PF — Diagnóstico de 1FN/2FN/3FN & Mapeamento N:N',
      cenario:
        'Tabela `ITEM_PEDIDO(id_pedido, id_produto, qtd, nome_produto)` possui chave primária composta `(id_pedido, id_produto)`; paralelamente, tabela `SERVIDOR(cpf, nome, cod_lotacao, nome_lotacao)` tem `cpf` como chave simples.',
      analisePassoAPasso: [
        '1º — Na `ITEM_PEDIDO`, `nome_produto` depende apenas de `id_produto` (PARTE da chave composta!) → viola a 2FN (dependência parcial)!',
        '2º — Na `SERVIDOR`, a chave é simples (logo já está na 2FN), MAS `nome_lotacao` depende de `cod_lotacao` (outro atributo não-chave!) → viola a 3FN (dependência transitiva)!',
      ],
      conclusaoBanca: 'ITEM_PEDIDO viola 2FN (dependência parcial); SERVIDOR viola 3FN (dependência transitiva).',
    },
    jurisprudenciaVinculada: [
      'Teoria Relacional de Codd / Elmasri & Navathe / Silberschatz: bibliografia clássica de banco de dados.',
    ],
    mnemonicos: [
      {
        sigla: '1FN = Atômico · 2FN = Chave Toda (Sem Parcial) · 3FN = Só da Chave (Sem Transitiva)',
        significado: 'Regra mnemônica "A Chave, Toda a Chave e Nada Mais que a Chave"',
        aplicacao: 'Tabela com PK simples de 1 coluna na 1FN nunca viola a 2FN!',
      },
    ],
    dicasProva: [
      'Em Data Warehouse: Star Schema (Esquema Estrela) mantém dimensões desnormalizadas (menos JOINs, consultas mais rápidas); Snowflake Schema (Floco de Neve) normaliza as dimensões para economizar espaço.',
      'Chave Candidata → você escolhe uma como Chave Primária (PK); as demais chaves candidatas preteridas são chamadas Chaves Alternativas (Alternate Keys)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Se uma tabela em 1FN possui chave primária simples (formada por um único atributo), ela já atende automaticamente à 2FN.',
        pegadinha: 'Afirmar que uma tabela com chave primária simples de uma única coluna pode violar a 2ª Forma Normal por dependência parcial.',
      },
      {
        certo: 'Um relacionamento N:N no modelo conceitual exige a criação de uma tabela associativa própria ao convertê-lo para o modelo relacional.',
        pegadinha: 'Dizer que basta incluir uma chave estrangeira em uma das duas tabelas originais para mapear um relacionamento N:N.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em uma tabela `FUNCIONARIO(id_func, nome, id_depto, nome_depto)` onde `id_func` é a chave primária, a presença da coluna `nome_depto` violando diretamente a normalização caracteriza infração à:',
        opcoes: [
          '3ª Forma Normal (3FN), por existir dependência transitiva entre atributos não-chave (`id_depto → nome_depto`).',
          '2ª Forma Normal (2FN), pois a chave primária simples gera dependência parcial.',
          '1ª Forma Normal (1FN), por conter atributo multivalorado.',
        ],
        corretaIndex: 0,
        explicacao: 'Chave simples na 1FN já cumpre a 2FN; `nome_depto` depende transitivamente de `id_depto` (não-chave), violando a 3FN.',
      },
      {
        pergunta: 'No Modelo Entidade-Relacionamento estendido, uma entidade que não possui atributos-chave suficientes para identificação própria e depende existencialmente de outra entidade proprietária denomina-se:',
        opcoes: ['Entidade Fraca.', 'Entidade Associativa.', 'Superclasse Abstrata.'],
        corretaIndex: 0,
        explicacao: 'Entidade Fraca depende da chave parcial + chave da entidade forte proprietária via relacionamento identificador.',
      },
    ],
  },

  'ti-sql-avancado-acid': {
    secoesDoutrina: [
      {
        titulo: '1. SQL (DDL, DML, DCL, TCL), JOINs, GROUP BY/HAVING & Window Functions',
        conteudo:
          'Subconjuntos SQL (Padrão ANSI/PostgreSQL): (1) DDL (Estrutura — CREATE, ALTER, DROP, TRUNCATE — atenção: TRUNCATE apaga todas as linhas rapidamente sem log por linha, diferente de DELETE!); (2) DML (Dados — SELECT, INSERT, UPDATE, DELETE); (3) DCL (Permissões — GRANT, REVOKE); (4) TCL (Transações — COMMIT, ROLLBACK, SAVEPOINT). Ordem LÓGICA de execução do SELECT: FROM/JOIN → WHERE (filtra linhas ANTES de agrupar!) → GROUP BY → HAVING (filtra GRUPOS já agregados!) → SELECT → DISTINCT → ORDER BY → LIMIT! Atenção: funções agregadas (`COUNT`, `SUM`, `AVG`) NUNCA podem ir no `WHERE` (devem ir no `HAVING`!).',
        pontosChave: [
          'COUNT(*) conta TODAS as linhas (incluindo linhas com NULL!); COUNT(coluna) IGNORA valores NULL daquela coluna! Além disso, qualquer comparação `coluna = NULL` retorna UNKNOWN (falso) — sempre use `IS NULL` ou `IS NOT NULL`!',
          'LEFT JOIN retorna todas as linhas da tabela da esquerda mesmo sem correspondência na direita (preenchendo colunas da direita com NULL); INNER JOIN retorna apenas a interseção!',
          'Window Functions (`OVER (PARTITION BY ... ORDER BY ...)`): calculam médias/rankings (`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`) SEM colapsar as linhas como faz o `GROUP BY`!',
        ],
      },
      {
        titulo: '2. Transações ACID, Níveis de Isolamento e NoSQL (CAP / BASE)',
        conteudo:
          'Propriedades ACID das transações relacionais: (A) Atomicidade ("tudo ou nada" — controlada pelo gerenciador de recuperação com WAL / Undo-Redo); (C) Consistência (preserva restrições/integridade do banco de um estado válido a outro); (I) Isolamento (execução concorrente sem interferência indevida — controlado por Locks 2PL / MVCC!); (D) Durabilidade (dados após COMMIT sobrevivem a quedas — garantida por logs gravados em disco não volátil!). Anomalias de concorrência x Níveis ANSI de Isolamento (do mais permissivo ao mais rígido): Read Uncommitted (permite Leitura Suja / Dirty Read) → Read Committed (evita Dirty Read; padrão do PostgreSQL!) → Repeatable Read (evita Non-Repeatable Read) → Serializable (evita inclusive Phantom Read / Leitura Fantasma!).',
        pontosChave: [
          'Teorema CAP (Brewer) para sistemas distribuídos / NoSQL: Em presença de Particionamento de rede (P), um sistema distribuído escolhe priorizar Consistência forte (CP — ex: MongoDB em configuração estrita, HBase) ou Disponibilidade/Availability (AP — ex: Cassandra, DynamoDB com consistência eventual BASE)!',
          'Famílias NoSQL: Chave-Valor (Redis), Documentos (MongoDB JSON/BSON), Colunar Amplo (Cassandra/HBase) e Grafos (Neo4j — ótimo para investigação policial de redes criminosas e vínculos entre CPFs!).',
          'UNION elimina linhas repetidas; UNION ALL mantém todas e é mais rápido.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Questão SQL & ACID — WHERE vs HAVING, COUNT(col) com NULL & Isolamento',
      cenario:
        'Consulta executa `SELECT depto, COUNT(bonus) FROM func WHERE salario > 3000 GROUP BY depto HAVING COUNT(*) >= 5` em tabela onde 2 funcionários têm `bonus IS NULL`.',
      analisePassoAPasso: [
        '1º — `WHERE salario > 3000` filtra as linhas individuais antes do agrupamento; `GROUP BY depto` forma os grupos.',
        '2º — `HAVING COUNT(*) >= 5` filtra apenas os departamentos com 5 ou mais funcionários no grupo; `COUNT(bonus)` conta apenas os que NÃO têm `bonus` nulo (diferente de `COUNT(*)`, que conta inclusive nulos)!',
      ],
      conclusaoBanca: 'WHERE filtra antes, HAVING depois; COUNT(*) inclui NULL, COUNT(col) exclui NULL.',
    },
    jurisprudenciaVinculada: [
      'Padrão SQL ANSI:92 / PostgreSQL & Silberschatz Database System Concepts: bibliografia clássica de SQL.',
    ],
    mnemonicos: [
      {
        sigla: 'WHERE = Antes do Group By (Linhas) · HAVING = Depois do Group By (Grupos/Agregados)',
        significado: 'Ordem lógica de filtragem em consultas SQL',
        aplicacao: 'Jamais coloque SUM(x) > 100 no WHERE — o SGBD lança erro de sintaxe!',
      },
      {
        sigla: 'ISOLAMENTO ANSI: Read Uncomm. → Read Comm. (No Dirty) → Repeatable (No Non-Rep) → Serializable (No Phantom)',
        significado: 'Escada de anomalias evitadas em cada nível de isolamento',
        aplicacao: 'Dirty Read = ler dado não commitado que sofre rollback depois!',
      },
    ],
    dicasProva: [
      'UNION elimina linhas duplicadas (mais lento por exigir ordenação/distinct); UNION ALL mantém todas as linhas inclusive duplicadas (mais rápido!).',
      'Diferença entre DELETE e TRUNCATE: `DELETE FROM tabela` é DML (aceita WHERE, dispara triggers e é facilmente revertido em transação); `TRUNCATE TABLE` é DDL (apaga tudo sem WHERE e reinicia sequências/alocações de páginas)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A expressão `WHERE coluna = NULL` não seleciona linhas com valor nulo em SQL; deve-se usar `WHERE coluna IS NULL`.',
        pegadinha: 'Afirmar que `SELECT * FROM t WHERE cpf = NULL` retorna todos os registros sem CPF cadastrado.',
      },
      {
        certo: 'A propriedade ACID responsável por garantir que transações confirmadas por COMMIT não se percam mesmo diante de falha elétrica imediata é a Durabilidade.',
        pegadinha: 'Atribuir a sobrevivência pós-COMMIT contra quedas de energia à Atomicidade (Atomicidade cuida do tudo-ou-nada!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em SQL padrão, se a coluna `telefone` contém valor NULL em 3 das 10 linhas de uma tabela, os resultados respectivos de `COUNT(*)` e `COUNT(telefone)` serão:',
        opcoes: ['10 e 7.', '10 e 10.', '7 e 7.'],
        corretaIndex: 0,
        explicacao: 'COUNT(*) conta todas as linhas da tabela; COUNT(coluna) ignora valores NULL naquela coluna.',
      },
      {
        pergunta: 'Na execução concorrente de transações em SGBDs relacionais, qual anomalia ocorre quando uma transação T1 lê um valor modificado por T2 antes de T2 efetuar COMMIT, e em seguida T2 sofre ROLLBACK?',
        opcoes: ['Leitura Suja (Dirty Read).', 'Leitura Fantasma (Phantom Read).', 'Leitura Não Repetível (Non-Repeatable Read).'],
        corretaIndex: 0,
        explicacao: 'Ler dados ainda não confirmados (uncommitted) que posteriormente sofrem rollback caracteriza Dirty Read.',
      },
    ],
  },

  'ti-redes-osi-seguranca-owasp': {
    secoesDoutrina: [
      {
        titulo: '1. Modelo OSI (7 Camadas) vs TCP/IP, Roteamento, VLAN, NAT & IPv6',
        conteudo:
          'As 7 camadas do Modelo OSI e seus equipamentos/PDUs: (1) Física → Bits (Hub, Cabo, Repetidor); (2) Enlace → Quadros/Frames + Endereço MAC (Switch Layer 2, Bridge, VLAN 802.1Q, ARP!); (3) Rede → Pacotes/Datagramas + Endereço IP + Roteamento (Roteador, IPv4/IPv6, ICMP, IPSec!); (4) Transporte → Segmentos/Datagramas + Portas (TCP confiável c/ 3-Way Handshake SYN/SYN-ACK/ACK e controle de congestionamento vs UDP rápido sem conexão!); (5) Sessão; (6) Apresentação (criptografia, compressão, codificação); (7) Aplicação → Dados (HTTP, DNS, SMTP, SSH!).',
        pontosChave: [
          'IPv4 (32 bits, 4 octetos decimais, ex: 192.168.1.10) vs IPv6 (128 bits, 8 grupos hexadecimais separados por ":", SEM NAT obrigatório e SEM Broadcast — substituído por Multicast/Anycast! Loopback IPv4 = 127.0.0.1 → IPv6 = `::1`!).',
          'ARP (Address Resolution Protocol): descobre o endereço MAC (Camada 2) a partir de um endereço IP conhecido (Camada 3)! Ataque clássico: ARP Spoofing / Poisoning para fazer Man-in-the-Middle na rede local!',
          'Sub-redes CIDR `/24` → máscara 255.255.255.0 → 256 IPs totais (254 utilizáveis para hosts, tirando Rede `.0` e Broadcast `.255`!). `/26` → 64 IPs (62 hosts)!',
        ],
      },
      {
        titulo: '2. OWASP Top 10 (Segurança de Aplicações Web), WAF, IDS/IPS & Pentest',
        conteudo:
          'Vulnerabilidades web para dominar, com a classificação da OWASP: (1) Broken Access Control (#1 atual! — falha ao validar se o usuário tem permissão para acessar recurso de outro, ex: IDOR mudando `?id=10` para `?id=11`); (2) Cryptographic Failures (dados sensíveis sem TLS/criptografia ou senhas em MD5 sem salt); (3) INJECTION (SQL Injection — atacante injeta comandos SQL em formulários sem consultas parametrizadas/Prepared Statements! E Command Injection); (4) Cross-Site Scripting — XSS, que desde 2021 está dentro de Injection (injeção de `<script>` JS malicioso executada no navegador da vítima: Stored/Armazenado, Reflected/Refletido ou DOM-based); (5) CSRF, que deixou de ter categoria própria no Top 10 em 2017 (Cross-Site Request Forgery — força o navegador autenticado da vítima a enviar requisição indesejada para outro site sem saber; prevenido com Tokens Anti-CSRF e atributo `SameSite` em cookies!).',
        pontosChave: [
          'Defesa contra SQL Injection: USO OBRIGATÓRIO DE CONSULTAS PARAMETRIZADAS (Prepared Statements / Bind Variables) + princípio do menor privilégio no usuário do banco (validação apenas no front-end JS NÃO protege contra SQLi!).',
          'IDS (Intrusion Detection System — apenas monitora e alerta passivamente, fora do caminho ou em espelho) vs IPS (Intrusion Prevention System — opera INLINE/em série na rede e BLOQUEIA ativamente o tráfego malicioso em tempo real!) vs SIEM (correlaciona logs de múltiplos dispositivos para análise forense/SOC!).',
          'Defesa contra XSS: tratar a saída (escaping), usar CSP e marcar o cookie de sessão como HttpOnly.',
          'SSRF: o atacante faz o próprio servidor enviar requisições para a rede interna ou para os metadados da nuvem.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos TI PF — SQL Injection vs XSS, IDS vs IPS & Cálculo CIDR /26',
      cenario:
        'Auditor analisa formulário vulnerável a `' + "' OR '1'='1" + '` no login e percebe que o tráfego da rede interna atravessa em linha um equipamento que derruba automaticamente pacotes de exploit conhecidos; além disso, sub-rede utiliza prefixo `10.0.0.0/26`.',
      analisePassoAPasso: [
        '1º — Injeção `' + "' OR '1'='1" + '` é SQL Injection (OWASP Injection) — corrige-se no back-end com Prepared Statements (consultas parametrizadas)!',
        '2º — Equipamento que opera em linha (inline) bloqueando ataques proativamente é IPS (Prevention), e não mero IDS (Detection).',
        '3º — Prefixos `/26`: sobram 32 - 26 = 6 bits para host → `2^6 = 64` endereços totais, menos rede e broadcast = `62 hosts válidos`!',
      ],
      conclusaoBanca: 'SQLi → Prepared Statements; bloqueio inline → IPS; /26 → 62 hosts.',
    },
    jurisprudenciaVinculada: [
      'OWASP Top 10 & ABNT NBR ISO/IEC 27001/27002: Controles de segurança em aplicações web e perímetro de redes.',
    ],
    mnemonicos: [
      {
        sigla: 'SQLi = Prepared Statements · XSS = Escapar Output / CSP · CSRF = Token + SameSite',
        significado: 'A defesa certa para cada uma de 3 vulnerabilidades web',
        aplicacao: 'Lembre que validação no JavaScript do navegador pode ser burlada com cURL/Burp Suite — defesa real é sempre no servidor!',
      },
      {
        sigla: 'HOSTS CIDR = 2^(32 - prefixo) - 2',
        significado: 'Fórmula rápida para sub-redes IPv4',
        aplicacao: 'Ex: /27 → 32-27=5 → 2^5 - 2 = 30 hosts válidos!',
      },
    ],
    dicasProva: [
      'IPv6 NÃO possui endereço de Broadcast! Comunicação para todos os nós de um grupo usa Multicast (prefixo `ff00::/8`).',
      'Ataque DDoS (Distributed Denial of Service) visa atingir diretamente o princípio da DISPONIBILIDADE usando redes zumbis (botnets).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O protocolo IPv6 utiliza endereços de 128 bits e eliminou o conceito de broadcast tradicional, substituindo-o por endereçamento multicast e anycast.',
        pegadinha: 'Afirmar que o IPv6 mantém endereços de broadcast idênticos ao IPv4 para descoberta ARP na rede local.',
      },
      {
        certo: 'A validação apenas em JavaScript no navegador do usuário não protege contra SQL Injection; exige-se o uso de consultas parametrizadas (Prepared Statements) no servidor.',
        pegadinha: 'Dizer que validar campos obrigatórios via atributo HTML `maxlength` ou JavaScript no front-end é suficiente para eliminar SQL Injection.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para calcular quantos endereços IP válidos podem ser atribuídos a computadores (hosts) em uma sub-rede IPv4 com notação CIDR `/26`, obtém-se:',
        opcoes: ['62 hosts válidos.', '64 hosts válidos.', '30 hosts válidos.'],
        corretaIndex: 0,
        explicacao: '32 - 26 = 6 bits de host → 2^6 = 64 IPs totais; descontando endereço de rede e broadcast = 62 hosts utilizáveis.',
      },
      {
        pergunta: 'Qual é a medida técnica primária mais eficaz no back-end para neutralizar vulnerabilidades de SQL Injection em aplicações web?',
        opcoes: [
          'Utilizar consultas parametrizadas (Prepared Statements / Bind Variables).',
          'Ativar HTTPS com certificado TLS 1.3 na porta 443.',
          'Adicionar restrição de caracteres apenas via JavaScript no navegador.',
        ],
        corretaIndex: 0,
        explicacao: 'Consultas parametrizadas separam a estrutura do comando SQL dos dados informados pelo usuário, impedindo a execução de código injetado.',
      },
    ],
  },

  'ti-bigdata-ml-python-engenharia': {
    secoesDoutrina: [
      {
        titulo: '1. Big Data (5 Vs), Data Warehouse vs Data Lake, ETL/ELT & Arquitetura Medalhão',
        conteudo:
          'Os 5 Vs do Big Data: Volume (escala terabytes/petabytes), Velocidade (streaming em tempo real — Kafka/Spark), Variedade (dados estruturados, semiestruturados JSON/XML e não estruturados vídeo/áudio/texto!), Veracidade (confiabilidade/qualidade) e Valor (retorno estratégico/investigativo)! Diferença essencial: (1) DATA WAREHOUSE (DW — Bill Inmon/Ralph Kimball): armazena dados ESTRUTURADOS já limpos e transformados (Schema-on-Write → ETL: Extract, Transform, Load), otimizado para BI/relatórios históricos! (2) DATA LAKE: armazena dados em formato BRUTO/nativo (estruturados, semiestruturados e não estruturados) em grande escala (Schema-on-Read → ELT: Extract, Load, Transform), ideal para Data Science e ML! (3) Lakehouse / Arquitetura Medalhão: Bronze (bruto) → Prata (limpo/conformado) → Ouro (agregado pronto para consumo!).',
        pontosChave: [
          'Características do Data Warehouse (Inmon): Orientado a Assunto (Subject-Oriented), Integrado, Não Volátil (somente carga e consulta, não sofre updates transacionais!) e Variável no Tempo (histórico)!',
          'OLTP (Sistemas Transacionais do dia a dia: normalizados 3FN, muitas escritas rápidas) vs OLAP (Sistemas Analíticos / DW: desnormalizados Estrela, leituras pesadas com agregações históricas — operações Drill-Down, Roll-Up, Slice, Dice e Pivot!).',
          'Scrum: o Product Owner cuida do backlog, e não o Scrum Master. A Daily dura no máximo 15 minutos, e a Sprint, até um mês.',
        ],
      },
      {
        titulo: '2. Machine Learning (Supervisionado vs Não Supervisionado), Overfitting & Engenharia de Software',
        conteudo:
          'Aprendizado de Máquina na PF: (1) SUPERVISIONADO (dados ROTULADOS com gabarito conhecido): Classificação (saída discreta/categórica — ex: fraude vs legítimo, árvore de decisão, Random Forest, Regressão Logística, SVM!) e Regressão (saída numérica contínua — ex: prever valor financeiro desviado!); (2) NÃO SUPERVISIONADO (dados SEM rótulos!): Clusterização/Agrupamento (K-Means, DBSCAN) e Regras de Associação (Apriori) / Redução de Dimensionalidade (PCA)! (3) OVERFITTING (Sobreajuste): modelo "decora" o ruído do conjunto de treino — erro baixíssimo no treino e erro ALTO no teste (baixa generalização!); corrige-se com mais dados, regularização (L1 Lasso / L2 Ridge), validação cruzada (k-fold) ou poda! UNDERFITTING (Subajuste): modelo simples demais que erra tanto no treino quanto no teste!',
        pontosChave: [
          'Métricas de Classificação desbalanceada (ex: fraude bancária = 1% dos casos — NUNCA confie só na Acurácia!): Precisão = VP / (VP + FP) ("dos que previ como fraude, quantos eram mesmo?"); Recall / Revocação = VP / (VP + FN) ("de todas as fraudes reais, quantas consegui capturar?"); F1-Score = média harmônica entre Precisão e Recall!',
          'Engenharia de Software (Scrum & Ágil): Product Owner (prioriza Product Backlog e maximiza valor); Scrum Master (remove impedimentos e garante o processo Scrum); Developers (auto-organizáveis). Artefatos: Product Backlog, Sprint Backlog e Incremento. DevOps/CI-CD: Integração Contínua + Entrega/Implantação Contínua com testes automatizados!',
          'Por reforço: um agente aprende com recompensas do ambiente. É o terceiro tipo, ao lado do supervisionado e do não supervisionado.',
          'K-Means é não supervisionado. KNN, SVM, Random Forest e árvore de decisão são supervisionados.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos TI PF — Precisão vs Recall em Fraude & Overfitting vs Data Lake',
      cenario:
        'Modelo de ML treinado para detectar transações de lavagem de dinheiro (1% de casos positivos) acerta 99,5% dos casos no treino, mas erra 40% na base de validação nova; além disso, a equipe precisa armazenar vídeos brutos de câmeras, áudios interceptados e planilhas CSV sem esquema prévio rígido.',
      analisePassoAPasso: [
        '1º — Erro mínimo no treino com alta taxa de erro em dados novos caracteriza OVERFITTING (alta variância — resolve-se com regularização, cross-validation ou redução de complexidade).',
        '2º — Armazenar dados heterogêneos brutos (vídeo, áudio, texto e CSV) sob modelo Schema-on-Read (ELT) é o caso típico de DATA LAKE (e não de Data Warehouse tradicional OLAP)!',
      ],
      conclusaoBanca: 'Alta acurácia no treino + queda em validação = Overfitting; repositório bruto multimídia = Data Lake.',
    },
    jurisprudenciaVinculada: [
      'Scrum Guide (2020) & Kimball/Inmon Data Warehouse Toolkit: obras de referência dos conceitos.',
    ],
    mnemonicos: [
      {
        sigla: 'DW = Estruturado · Schema-on-Write (ETL) · OLAP · Não Volátil | LAKE = Bruto · Schema-on-Read (ELT)',
        significado: 'Comparativo clássico Data Warehouse vs Data Lake',
        aplicacao: 'No DW os dados seguem as 4 características de Inmon: Orientado a assunto, Integrado, Não volátil, Variante no tempo.',
      },
      {
        sigla: 'PRECISÃO = Acerto nos Positivos Previstos (VP/(VP+FP)) · RECALL = Captura dos Positivos Reais (VP/(VP+FN))',
        significado: 'Matriz de Confusão em Ciência de Dados',
        aplicacao: 'Em triagem de fraude onde deixar escapar criminoso (Falso Negativo) é crítico, maximiza-se o RECALL!',
      },
    ],
    dicasProva: [
      'Em Scrum, NÃO existe o papel de "Gerente de Projetos" clássico — o Scrum Team é composto apenas por Product Owner, Scrum Master e Developers, com Sprints de duração fixa de até 1 mês!',
      'K-Means exige definir previamente o número `k` de clusters e usa distância euclidiana (sensível a outliers e escala — normalize os atributos antes!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A operação OLAP que aumenta o nível de detalhe descendo na hierarquia temporal (ex: de Ano para Mês e Dia) denomina-se Drill-Down; a inversa é Roll-Up.',
        pegadinha: 'Inverter os conceitos dizendo que Roll-Up detalha dados para o nível diário e Drill-Down consolida para o nível anual.',
      },
      {
        certo: 'Em conjuntos de dados fortemente desbalanceados (ex: 99% legítimo e 1% fraude), a acurácia global alta pode mascarar um modelo inútil que classifica tudo como legítimo.',
        pegadinha: 'Afirmar que acurácia de 99% em base de fraude desbalanceada garante que o modelo detectou praticamente todas as fraudes.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No contexto de Data Warehousing (OLAP), quando um analista visualiza o total de autuações por Estado e executa uma operação para detalhar por Município e por Bairro, ele realiza um:',
        opcoes: ['Drill-Down.', 'Roll-Up.', 'Pivot (Rotação).'],
        corretaIndex: 0,
        explicacao: 'Drill-Down desce na hierarquia de granularidade (mais detalhe); Roll-Up sobe consolidando (menos detalhe).',
      },
      {
        pergunta: 'Um algoritmo que recebe um grande conjunto de transações financeiras SEM rótulos prévios e as agrupa automaticamente por similaridade matemática realiza:',
        opcoes: [
          'Aprendizado não supervisionado (clusterização).',
          'Aprendizado supervisionado por regressão linear.',
          'Classificação binária supervisionada.',
        ],
        corretaIndex: 0,
        explicacao: 'Ausência de variável-alvo rotulada e agrupamento por similaridade definem clusterização (aprendizado não supervisionado).',
      },
    ],
  },
};
