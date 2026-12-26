import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — CONTABILIDADE GERAL PF (7 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_CONTAB: Record<string, ConteudoAprofundadoTopico> = {
  'contab-fatos-partidas-dobradas': {
    secoesDoutrina: [
      {
        titulo: '1. Equação Fundamental, Contas Patrimoniais vs Resultado & Partidas Dobradas',
        conteudo:
          'Equação Patrimonial Básica: ATIVO = PASSIVO EXIGÍVEL + PATRIMÔNIO LÍQUIDO (PL = Ativo - Passivo Exigível; situação líquida pode ser Positiva/Superavitária quando A > PE, Nula quando A = PE ou Negativa / Passivo a Descoberto quando A < PE — atenção: o Passivo Exigível NUNCA pode ser negativo, quem fica negativo é o PL!). Método das Partidas Dobradas (Frei Luca Pacioli): não há devedor sem credor correspondente — a soma dos DÉBITOS é SEMPRE igual à soma dos CRÉDITOS!',
        pontosChave: [
          'NATUREZA DAS CONTAS (REGRA): ATIVO e DESPESAS possuem natureza DEVEDORA (Aumentam a DÉBITO e Diminuem a CRÉDITO!); PASSIVO EXIGÍVEL, PATRIMÔNIO LÍQUIDO e RECEITAS possuem natureza CREDORA (Aumentam a CRÉDITO e Diminuem a DÉBITO!).',
          'CONTAS RETIFICADORAS (Redutoras): funcionam ao CONTRÁRIO do grupo em que estão! Ex: Depreciação Acumulada, Perdas Estimadas em Créditos de Liquidação Duvidosa (PECLD, antiga “provisão para devedores duvidosos”) e Ajustes a Valor Presente do Ativo têm natureza CREDORA (reduzem o Ativo)! Capital a Integralizar e Ações em Tesouraria têm natureza DEVEDORA (reduzem o PL)!',
          'Regime de Competência (Regra Geral CPC 00 / Lei 6.404/76): Receitas e Despesas são contabilizadas no período em que OCORREM (fato gerador), INDEPENDENTEMENTE do recebimento ou pagamento em dinheiro (caixa)!',
        ],
      },
      {
        titulo: '2. Classificação dos Fatos Contábeis: Permutativos, Modificativos e Mistos',
        conteudo:
          'Os Fatos Contábeis alteram o patrimônio e dividem-se em 3 espécies: (1) FATOS PERMUTATIVOS (Qualitativos): alteram apenas a composição qualitativa entre Ativo e Passivo, SEM alterar o valor do Patrimônio Líquido (ex: compra de mercadoria à vista ou a prazo, pagamento de fornecedor com caixa, transferência entre contas bancárias, capitalização de lucros dentro do PL!); (2) FATOS MODIFICATIVOS (Quantitativos): alteram o montante do Patrimônio Líquido para mais (Modificativo Aumentativo — ex: receita ganha, integralização de capital em dinheiro) ou para menos (Modificativo Diminutivo — ex: despesa incorrida, pagamento de salários do mês); (3) FATOS MISTOS (Compostos): combinam permuta patrimonial + alteração simultânea do PL (ex: pagamento de duplicata COM desconto obtido → Misto Aumentativo! Recebimento de cliente COM desconto concedido ou pagamento de dívida COM juros → Misto Diminutivo!).',
        pontosChave: [
          'Pegadinha de Compra à Vista vs Despesa: Compra de mercadoria para revenda à vista ou máquina à vista NÃO é despesa — é Fato PERMUTATIVO (sai Caixa/Ativo, entra Estoque ou Imobilizado/Ativo)! Já o pagamento de aluguel do mês ou conta de luz é Fato Modificativo Diminutivo (Despesa!).',
          'A integralização (ou aumento) de capital social pelos sócios com entrega de dinheiro ou imóveis é Fato Modificativo Aumentativo (pois o PL aumenta!). Já a mera SUBSCRIÇÃO de capital cria Capital Social (+) e Capital a Integralizar (-) no mesmo PL → debate doutrinário clássico: na prática contábil com integralização imediata é Modificativo Aumentativo; subscrição sem integralização ainda mantém PL líquido inalterado!',
          'Aumento de capital com reservas é fato permutativo: o total do PL não muda.',
          'Venda de mercadoria com lucro ou com prejuízo é fato misto.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Contabilidade PF — Quitação de Dívida com Juros & Contas Retificadoras',
      cenario:
        'Empresa quita duplicata no valor nominal de R$ 10.000,00 com atraso, pagando R$ 10.800,00 em transferência bancária (R$ 800,00 de juros passivos); além disso, registra Depreciação Acumulada de R$ 2.000,00.',
      analisePassoAPasso: [
        '1º — Na quitação com juros: diminui Passivo (-10.000 Fornecedores), diminui Ativo (-10.800 Bancos) e reconhece Despesa de Juros (-800 no PL) → altera composição e REDUZ o PL → Fato MISTO DIMINUTIVO!',
        '2º — A conta Depreciação Acumulada é retificadora do Ativo Imobilizado, portanto tem saldo de natureza CREDORA (embora exibida dentro do Ativo com sinal negativo).',
      ],
      conclusaoBanca: 'Pagar dívida com juros = Fato Misto Diminutivo; pagar dívida com desconto = Fato Misto Aumentativo.',
    },
    jurisprudenciaVinculada: [
      'CPC 00 (Estrutura Conceitual): Princípio do Regime de Competência e definição de Ativo (recurso econômico presente controlado pela entidade como resultado de eventos passados).',
    ],
    mnemonicos: [
      {
        sigla: 'A-D = DEVEDORA (Ativo + Despesa) · P-PL-R = CREDORA (Passivo + PL + Receita)',
        significado: 'Regra de ouro absoluta dos lançamentos contábeis',
        aplicacao: 'Retificadora sempre inverte a natureza do grupo pai (ex: Ações em Tesouraria reduz PL, logo é Devedora!).',
      },
      {
        sigla: 'COMPROU BEM/ESTOQUE = PERMUTATIVO · PAGOU DÍVIDA c/ JUROS = MISTO DIMINUTIVO',
        significado: 'Classificação instantânea de fatos contábeis na prova',
        aplicacao: 'Se houver qualquer conta de Receita ou Despesa envolvida junto com permuta de A/P, o fato é MISTO!',
      },
    ],
    dicasProva: [
      'Atenção à expressão "Despesa paga antecipadamente" (ex: prêmio de seguro pago hoje por 12 meses de cobertura): NÃO é Despesa imediata no Resultado — é ATIVO (Direito/Despesa Antecipada)! Só vira despesa no resultado mês a mês conforme o tempo passar (Competência)!',
      'Passivo a Descoberto = sinônimo exato de Patrimônio Líquido NEGATIVO (Ativo < Passivo Exigível).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A conta "Seguros a Vencer" (prêmio de seguro pago antecipadamente para cobertura futura) classifica-se no Ativo Circulante (ou Realizável a Longo Prazo).',
        pegadinha: 'Classificar "Seguros a Vencer" como Despesa imediata ou conta do Passivo apenas por conter a palavra "seguro" ou "a vencer".',
      },
      {
        certo: 'A compra de mercadorias a prazo constitui fato contábil permutativo, aumentando igualmente Ativo (Estoques) e Passivo Exigível (Fornecedores) sem alterar o PL.',
        pegadinha: 'Afirmar que comprar estoque a prazo reduz o Patrimônio Líquido pela criação da dívida com o fornecedor.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Uma empresa recebe de um cliente o valor de uma duplicata de R$ 5.000,00 com atraso, acrescido de R$ 400,00 de juros ativos, totalizando R$ 5.400,00 no banco. Esse evento caracteriza um fato contábil:',
        opcoes: [
          'Misto Aumentativo.',
          'Permutativo.',
          'Misto Diminutivo.',
        ],
        corretaIndex: 0,
        explicacao: 'Há permuta entre contas do Ativo (+Bancos e -Clientes) somada a uma Receita de Juros (+400 no PL), aumentando o PL = Fato Misto Aumentativo.',
      },
      {
        pergunta: 'Das contas patrimoniais abaixo, assinale a única que possui natureza DEVEDORA (aumenta a débito) mesmo sendo exibida dentro do grupo do Patrimônio Líquido:',
        opcoes: ['Ações em Tesouraria (e Capital a Integralizar).', 'Reserva Legal.', 'Ajuste de Avaliação Patrimonial positivo.'],
        corretaIndex: 0,
        explicacao: 'Ações em Tesouraria e Capital a Integralizar são contas RETIFICADORAS do PL; como o PL é credor, suas retificadoras são DEVEDORAS.',
      },
    ],
  },

  'contab-bp-dre-lei6404': {
    secoesDoutrina: [
      {
        titulo: '1. Estrutura do Balanço Patrimonial (Lei nº 6.404/1976 pós-Lei 11.941/09)',
        conteudo:
          'Estrutura oficial atual do Balanço Patrimonial (Art. 178 Lei 6.404/76): ATIVO dividido exclusivamente em DOIS grandes grupos: (1) ATIVO CIRCULANTE (disponibilidades, direitos realizáveis até o término do exercício seguinte — 12 meses ou ciclo operacional se maior — e despesas do exercício seguinte); (2) ATIVO NÃO CIRCULANTE, subdividido em 4 subgrupos obrigatórios: Ativo Realizável a Longo Prazo (RLP), Investimentos (participações societárias permanentes e propriedades para investimento!), Imobilizado (corpóreos de uso!) e Intangível (incorpóreos de uso: marcas, patentes, software, ágio por expectativa de rentabilidade futura/goodwill em consolidação!). PASSIVO dividido em: (1) Passivo Circulante; (2) Passivo Não Circulante; (3) Patrimônio Líquido (Capital Social, Reservas de Capital, Ajustes de Avaliação Patrimonial, Reservas de Lucros, Ações em Tesouraria [-], Prejuízos Acumulados [-])!',
        pontosChave: [
          'ATENÇÃO À REVOGAÇÃO HISTÓRICA (Lei 11.941/09): NÃO existem mais os grupos "Ativo Permanente", "Ativo Diferido" e "Resultados de Exercícios Futuros"! Tudo foi absorvido pelo Ativo Não Circulante (Intangível/Imobilizado) e Passivo Não Circulante (Receitas Diferidas)!',
          'Ordem das contas no Ativo: ordem DECRESCENTE de grau de LIQUIDEZ (do Caixa/Bancos até o Intangível)! Ordem no Passivo: ordem DECRESCENTE de EXIGIBILIDADE (vencimentos mais curtos primeiro até o PL menos exigível)!',
          'Empréstimos e adiantamentos concedidos a diretores, sócios, acionistas ou empresas coligadas/controladas que NÃO constituam negócios usuais da companhia (Art. 179, II Lei 6.404): classificam-se SEMPRE no ATIVO NÃO CIRCULANTE REALIZÁVEL A LONGO PRAZO, ainda que tenham vencimento inferior a 90 dias!',
          'Ajustes de Avaliação Patrimonial podem ter saldo devedor ou credor dentro do Patrimônio Líquido.',
        ],
      },
      {
        titulo: '2. Demonstração do Resultado do Exercício — DRE (Art. 187 Lei 6.404/76)',
        conteudo:
          'Estrutura sequencial da DRE (DEDUTIVA, começando da Receita Bruta — atenção: na publicação societária pode iniciar na Receita Líquida conforme CPC 26, mas o Art. 187 e provas fiscais/PF cobram a escada completa!): Receita Bruta de Vendas → (-) Deduções da Receita Bruta (Vendas Canceladas/Devoluções, Descontos Incondicionais CONCEDIDOS, Tributos sobre Vendas como ICMS/PIS/COFINS/ISS!) = RECEITA LÍQUIDA → (-) CMV / CPV / CSP = LUCRO BRUTO → (+/-) Despesas e Receitas Operacionais (Vendas, Administrativas, Resultado de Equivalência Patrimonial, Outras) = Resultado Antes das Financeiras (LAJIR / EBIT) → (+/-) Receitas/Despesas Financeiras (Descontos CONDICIONAIS entram aqui!) = LAIR → (-) Provisão p/ IR e CSLL → (-) Participações estatutárias (D-E-A-P-B: Debêntures, Empregados, Administradores, Partes Beneficiárias e Contribuições a Fundos de Empregados!) = LUCRO LÍQUIDO DO EXERCÍCIO!',
        pontosChave: [
          'CUIDADO COM DESCONTOS NA DRE: Desconto INCONDICIONAL (comercial, dado direto na nota fiscal sem condição de prazo) é DEDUÇÃO DA RECEITA BRUTA (para o vendedor) ou redutor do custo de compra (para o comprador)! Já o Desconto CONDICIONAL (financeiro, obtido/concedido por pagamento antecipado de boleto) vai para RECEITA FINANCEIRA ou DESPESA FINANCEIRA!',
          'Reserva de Lucros: Reserva Legal = 5% do Lucro Líquido do exercício, até atingir 20% do Capital Social (ou facultativa se Reserva Legal + Reservas de Capital atingir 30% do Capital Social — Art. 193 Lei 6.404)!',
          'As participações são calculadas nessa ordem, sobre o lucro que resta depois dos prejuízos acumulados e da provisão para o imposto de renda (Lei 6.404/76, arts. 189 e 190).',
          'Ganho ou perda na venda de imobilizado entra em outras receitas e despesas, antes do LAIR.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Lei 6.404/76 PF — Empréstimo a Sócio, Desconto Incondicional & Participações DRE',
      cenario:
        'Companhia concede empréstimo com vencimento em 60 dias a seu Diretor Presidente (fora da atividade usual), concede desconto incondicional na nota fiscal de R$ 2.000 e apura Lucro Líquido positivo tendo saldo anterior de Prejuízos Acumulados.',
      analisePassoAPasso: [
        '1º — Empréstimo não usual a diretor/sócio classifica-se obrigatoriamente no Ativo Não Circulante — Realizável a Longo Prazo (Art. 179, II), mesmo vencendo em 60 dias!',
        '2º — Desconto INCONDICIONAL na nota reduz a Receita Bruta (entra antes da Receita Líquida!); no final da DRE, eventual saldo de Prejuízos Acumulados e Provisão p/ IR/CSLL são abatidos ANTES do cálculo das Participações (Debêntures → Empregados → Administradores → Partes Beneficiárias → Fundos)!',
      ],
      conclusaoBanca: 'Empréstimo a sócio/diretor = sempre ANC-RLP; desconto incondicional deduz Receita Bruta.',
    },
    jurisprudenciaVinculada: [
      'Lei nº 6.404/1976 Arts. 178, 179, 187 e 193 (atualizada pelas Leis 11.638/07 e 11.941/09): Estrutura oficial do BP, DRE e Reservas.',
    ],
    mnemonicos: [
      {
        sigla: 'ANC = R-I-I-I (Realizável LP · Investimentos · Imobilizado · Intangível)',
        significado: 'Os 4 subgrupos oficiais do Ativo Não Circulante (Art. 178 Lei 6.404)',
        aplicacao: 'Lembre que Diferido e Permanente NÃO existem mais desde 2009!',
      },
      {
        sigla: 'D-E-A-P-B (Ordem das Participações no Lucro da DRE — Art. 190)',
        significado: 'Debêntures → Empregados → Administradores → Partes Beneficiárias → Contrib. Assistência/Previdência',
        aplicacao: 'Cada participação incide em cascata sobre o saldo restante após a anterior e após absorver eventual prejuízo acumulado!',
      },
    ],
    dicasProva: [
      'Saldo da conta "Lucros Acumulados" em companhias abertas (S.A.): PELA LEI 11.638/07, o balanço das S.A. NÃO pode terminar o exercício com saldo positivo em Lucros Acumulados (todo o lucro deve ser distribuído como dividendos ou destinado a Reservas de Lucros — apenas "Prejuízos Acumulados" permanece no balanço final da S.A.!).',
      'Fretes sobre VENDAS = Despesa Comercial/Operacional (na DRE); Fretes sobre COMPRAS de estoque = integram o CUSTO do Estoque no Ativo!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Os empréstimos realizados pela companhia a diretores ou acionistas fora das operações usuais classificam-se no Ativo Não Circulante — Realizável a Longo Prazo, independentemente do vencimento.',
        pegadinha: 'Classificar empréstimo de curto prazo (90 dias) concedido ao sócio administrador no Ativo Circulante.',
      },
      {
        certo: 'Descontos incondicionais concedidos na nota fiscal figuram como deduções da Receita Bruta na DRE; descontos financeiros (condicionais) são despesas financeiras.',
        pegadinha: 'Trocar os dois e colocar desconto incondicional no grupo de despesas financeiras depois do Lucro Bruto.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Conforme a estrutura atual da Lei das S.A. (Lei nº 6.404/76, Art. 178), o Ativo Não Circulante compõe-se exatamente de:',
        opcoes: [
          'Ativo Realizável a Longo Prazo, Investimentos, Imobilizado e Intangível.',
          'Ativo Realizável a Longo Prazo, Investimentos, Imobilizado e Diferido.',
          'Disponível, Créditos, Estoques e Permanente.',
        ],
        corretaIndex: 0,
        explicacao: 'O Ativo Diferido foi extinto pela Lei 11.941/09; os 4 subgrupos atuais são RLP, Investimentos, Imobilizado e Intangível.',
      },
      {
        pergunta: 'A Reserva Legal prevista no Art. 193 da Lei nº 6.404/76 é constituída à razão de 5% do lucro líquido do exercício, antes de qualquer outra destinação, não podendo exceder obrigatoriamente:',
        opcoes: ['20% do Capital Social.', '50% do Patrimônio Líquido.', '10% do Lucro Bruto.'],
        corretaIndex: 0,
        explicacao: 'Art. 193 Lei 6.404: limite obrigatório de 20% do Capital Social (e torna-se facultativa se somada às reservas de capital atingir 30% do capital social).',
      },
    ],
  },

  'contab-estoques-depreciacao-provisoes': {
    secoesDoutrina: [
      {
        titulo: '1. Avaliação de Estoques (CPC 16): PEPS, Média Ponderada, Proibição do UEPS & VRL',
        conteudo:
          'Pelo CPC 16 (Estoques): Os estoques devem ser mensurados pelo CUSTO OU VALOR REALIZÁVEL LÍQUIDO (VRL), DOS DOIS O MENOR! (Se o custo foi 100 e só se consegue vender líquido por 80 → baixa por perda de R$ 20!). Critérios de atribuição de custo: (1) PEPS (FIFO — Primeiro que Entra, Primeiro que Sai): numa economia INFLACIONÁRIA (preços subindo), o PEPS dá baixa pelas compras antigas mais baratas → gera MENOR CMV, MAIOR Estoque Final e MAIOR Lucro! (2) MÉDIA PONDERADA MÓVEL (MPM): recalcula o custo unitário médio a cada nova entrada; (3) UEPS (LIFO — Último que Entra, Primeiro que Sai): PROIBIDO pela legislação fiscal brasileira e pelas normas internacionais (IFRS / CPC 16)!',
        pontosChave: [
          'Fórmula Mestra do CMV: `CMV = Estoque Inicial (EI) + Compras Líquidas (CL) - Estoque Final (EF)`! (Compras Líquidas = Compras Brutas + Fretes/Seguros s/ Compra - Tributos Recuperáveis - Devoluções/Abatimentos/Descontos Incondicionais obtidos!).',
          'Tributos RECUPERÁVEIS (ex: ICMS/IPI quando a empresa é contribuinte com crédito) NÃO integram o custo do estoque (vão para "Tributos a Recuperar" no Ativo); tributos NÃO recuperáveis (como IPI em revenda comercial comum) INTEGRAM o custo do estoque!',
          'Frete sobre compras soma ao custo do estoque. Frete sobre vendas é despesa comercial.',
        ],
      },
      {
        titulo: '2. Depreciação, Amortização, Exaustão e Provisões vs Passivos Contingentes (CPC 25)',
        conteudo:
          'Depreciação (Imobilizado corpóreo — Art. 183 Lei 6.404): `Valor Depreciável = Custo de Aquisição - Valor Residual`! A depreciação começa quando o bem está DISPONÍVEL para uso (local/condições operacionais), e NÃO cessa se ficar ocioso temporariamente! Terrenos em regra NÃO se depreciam (exceto casos específicos de pedreiras/aterros = EXAUSTÃO de recursos minerais/florestais!). Ativos Intangíveis com vida útil definida sofrem AMORTIZAÇÃO (se vida útil indefinida, como marca/goodwill, NÃO amortiza — testa-se anualmente por IMPAIRMENT / Valor Recuperável!).',
        pontosChave: [
          'CPC 25 — Provisão vs Passivo Contingente: PROVISÃO é passivo de prazo ou valor incerto, MAS com saída de recursos PROVÁVEL (> 50%) e estimativa confiável → É RECONHECIDA NO BALANÇO E DRE! PASSIVO CONTINGENTE é obrigação POSSÍVEL (ou provável sem estimativa confiável) → NÃO É CONTABILIZADO NO BALANÇO, apenas divulgado em NOTAS EXPLICATIVAS! Obrigação REMOTA → nem contabiliza nem divulga!',
          'Ativo Contingente: NUNCA é contabilizado no Balanço (só vira ativo quando o ganho é praticamente certo!); divulga-se em nota se provável!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF Contabilidade — Depreciação Linear, PEPS na Inflação & CPC 25',
      cenario:
        'Máquina comprada por R$ 120.000,00 com valor residual estimado de R$ 20.000,00 e vida útil de 10 anos começa a operar em 1º de julho do exercício; além disso, ação trabalhista contra a empresa tem chance PROVÁVEL de perda estimada em R$ 50.000 e ação cível tem chance POSSÍVEL de R$ 30.000.',
      analisePassoAPasso: [
        '1º — Base depreciável = `120.000 - 20.000 = 100.000`. Taxa anual (10 anos) = 10.000/ano. Como ficou disponível em 1º de julho (6 meses no ano), a despesa de depreciação do 1º ano = `10.000 * 6/12 = R$ 5.000,00`!',
        '2º — Ação trabalhista PROVÁVEL (`50.000`) → contabiliza como PROVISÃO no Passivo e Despesa no Resultado; ação cível POSSÍVEL (`30.000`) → Passivo Contingente (NÃO contabiliza no Passivo, apenas Nota Explicativa)!',
      ],
      conclusaoBanca: 'Sempre desconte o Valor Residual antes de dividir pela vida útil; Passivo Contingente possível fica só em nota explicativa.',
    },
    jurisprudenciaVinculada: [
      'CPC 16 (Estoques), CPC 27 (Imobilizado), CPC 04 (Intangível) e CPC 25 (Provisões e Contingências): Normas brasileiras convergidas ao padrão IFRS.',
    ],
    mnemonicos: [
      {
        sigla: 'CPC 25: PROVÁVEL (>50%) = Contabiliza (Provisão) · POSSÍVEL = Nota Explicativa · REMOTA = Nada',
        significado: 'Tratamento contábil das obrigações judiciais e contingências',
        aplicacao: 'Ativo Contingente só se contabiliza quando for praticamente certo!',
      },
      {
        sigla: 'INFLAÇÃO + PEPS = Menor CMV · Maior Estoque Final · Maior Lucro',
        significado: 'Efeito econômico da avaliação de estoques com preços crescentes',
        aplicacao: 'MPM sempre produz resultados intermediários entre PEPS e UEPS!',
      },
    ],
    dicasProva: [
      'Despesas de depreciação de máquinas da FÁBRICA vão para o Custo dos Produtos Fabricados (Estoque → depois CPV), NÃO vão direto para despesa administrativa! Já a depreciação de computadores do escritório vai direto para Despesa Administrativa na DRE.',
      'Impairment (CPC 01 — Redução ao Valor Recuperável): Valor Recuperável = MAIOR entre o Valor Justo líquido de despesa de venda e o Valor em Uso!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na avaliação de passivos segundo o CPC 25, um passivo contingente possível não deve ser reconhecido no Balanço Patrimonial, mas sim divulgado em notas explicativas.',
        pegadinha: 'Contabilizar uma ação judicial com probabilidade meramente POSSÍVEL de perda como Provisão no Passivo Circulante.',
      },
      {
        certo: 'A base de cálculo da depreciação (valor depreciável) é o custo do ativo imobilizado MENOS o seu valor residual estimado.',
        pegadinha: 'Calcular a depreciação diretamente sobre o valor total da nota fiscal ignorando o valor residual informado na questão.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Empresa industrial adquire equipamento por R$ 85.000 com frete/instalação de R$ 5.000, vida útil de 5 anos e valor residual de R$ 10.000. Qual o encargo ANUAL de depreciação pelo método linear?',
        opcoes: ['R$ 16.000.', 'R$ 18.000.', 'R$ 15.000.'],
        corretaIndex: 0,
        explicacao: 'Custo = 85.000 + 5.000 = 90.000; Valor depreciável = 90.000 - 10.000 = 80.000; 80.000 / 5 anos = R$ 16.000/ano.',
      },
      {
        pergunta: 'Em relação ao CPC 25, uma empresa envolvida em ação tributária classificada pelos advogados como de perda POSSÍVEL deve:',
        opcoes: [
          'Divulgá-la apenas em Notas Explicativas, sem contabilizar provisão no balanço.',
          'Constituir Provisão no Passivo Não Circulante imediatamente.',
          'Omitir totalmente a informação das demonstrações contábeis e notas.',
        ],
        corretaIndex: 0,
        explicacao: 'Perda provável = contabiliza provisão; perda possível = passivo contingente (somente nota explicativa); remota = nada.',
      },
    ],
  },

  'cont-escrituracao-partidas-dobradas': {
    secoesDoutrina: [
      {
        titulo: '1. Livros Contábeis (Diário vs Razão), Balancete de Verificação & Fórmulas de Lançamento',
        conteudo:
          'Escrituração contábil: (1) LIVRO DIÁRIO: obrigatório (exigido pelo Código Civil e legislação comercial/fiscal), cronológico e com formalidades intrínsecas/extrínsecas (SPED ECD digital atualmente!); (2) LIVRO RAZÃO: facultativo pelo Código Civil antigo mas obrigatório pela legislação fiscal/RIR (permite controlar individualmente o saldo de cada conta via "razonetes em T"!); (3) BALANCETE DE VERIFICAÇÃO: demonstrativo não obrigatório de conferência onde a soma dos saldos devedores deve igualar a soma dos saldos credores — ATENÇÃO: se o balancete fechar (Débito = Crédito), isso NÃO garante ausência de erros (ex: se o contador inverteu contas, duplicou lançamento ou esqueceu o lançamento inteiro, o balancete continua batendo!).',
        pontosChave: [
          'As 4 Fórmulas de Lançamento no Diário: 1ª Fórmula (1D para 1C — "11"); 2ª Fórmula (1D para vários C — "12"); 3ª Fórmula (vários D para 1C — "21"); 4ª Fórmula (vários D para vários C — "22")!',
          'Mecanismos de Correção de Erros de Escrituração: ESTORNO (lançamento inverso completo cancelando o errado), TRANSFERÊNCIA (corrige apenas a conta trocada) e COMPLEMENTAÇÃO (ajusta a diferença de valor, para mais ou para menos). É PROIBIDA rasura, emenda ou entrelinha!',
          'O balancete também fecha quando o valor errado foi lançado igual nos dois lados.',
        ],
      },
      {
        titulo: '2. Apuração do Resultado do Exercício (ARE) e Encerramento das Contas Temporárias',
        conteudo:
          'Contas PATRIMONIAIS (Ativo, Passivo e PL) são PERMANENTES: seu saldo final de dezembro passa para 1º de janeiro do ano seguinte! Contas de RESULTADO (Receitas e Despesas) são TEMPORÁRIAS: ao final de cada exercício, todas as contas de Receita (debitadas contra ARE) e de Despesa (creditadas contra ARE) são ZERADAS na conta transitória "Apuração do Resultado do Exercício (ARE)" — se o saldo da ARE for credor = Lucro Líquido (transferido a crédito para Lucros/Reservas no PL); se devedor = Prejuízo do Exercício (transferido a débito para Prejuízos Acumulados no PL)!',
        pontosChave: [
          'Se uma questão da PF pedir o saldo do PL após o encerramento, some: `Capital Inicial + Reservas + Lucros do Período (Receitas - Despesas)` — se você esquecer de apurar a ARE, o Balancete antes do encerramento mostra Receitas e Despesas separadas, mas ATIVO continuará batendo com `PASSIVO + PL + (RECEITAS - DESPESAS)`!',
          'Regime de Caixa (soma o que entrou/saiu do caixa) vs Regime de Competência (fatos geradores): o lucro contábil pela Competência frequentemente difere da geração de caixa!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF — Fórmulas de Lançamento (1D:2C) & Balancete que Bate com Erro',
      cenario:
        'Empresa compra computador de R$ 5.000 pagando R$ 2.000 via Pix e financiando R$ 3.000 em boleto para 60 dias; além disso, o contador registrou erroneamente uma compra de estoque a prazo debitando Despesa de Energia e creditando Fornecedores.',
      analisePassoAPasso: [
        '1º — Lançamento: D - Equipamentos (5.000) / C - Bancos (2.000) + C - Contas a Pagar (3.000) = 1 conta debitada e 2 creditadas → 2ª FÓRMULA (12)!',
        '2º — No erro do contador (`D - Energia / C - Fornecedores`), o Balancete de Verificação fechará perfeitamente (`D = C`), provando que balancete empatado não garante exatidão de classificação das contas!',
      ],
      conclusaoBanca: '1D para 2+C = 2ª Fórmula; balancete equilibrado não detecta inversão ou troca de contas.',
    },
    jurisprudenciaVinculada: [
      'Código Civil Arts. 1.179 a 1.195 & ITG 2000 (Escrituração Contábil): Obrigatoriedade do Livro Diário e métodos aceitos de retificação de lançamento.',
    ],
    mnemonicos: [
      {
        sigla: 'FÓRMULAS: 1ª (1D:1C) · 2ª (1D:+C) · 3ª (+D:1C) · 4ª (+D:+C)',
        significado: 'Numeração fácil: 11, 12, 21, 22 (D sempre vem primeiro!)',
        aplicacao: 'Ex: 12 = 1 Débito para 2+ Créditos; 21 = 2+ Débitos para 1 Crédito!',
      },
    ],
    dicasProva: [
      'Na prova da PF, antes do encerramento do exercício, a igualdade matemática do Balancete é: `Ativo + Despesas = Passivo + PL + Receitas`! Com ela você acha a conta que falta no balancete.',
      'Pela ITG 2000, a COMPLEMENTAÇÃO corrige o valor registrado, para mais ou para menos. A transferência corrige a conta trocada, e o estorno anula o lançamento inteiro.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O fechamento perfeito do Balancete de Verificação (total de débitos igual ao total de créditos) não garante ausência de erros de classificação entre contas.',
        pegadinha: 'Afirmar que o empate entre saldos devedores e credores no Balancete comprova a exatidão integral da escrituração contábil.',
      },
      {
        certo: 'As contas de receitas e despesas são temporárias e têm seus saldos zerados no encerramento do exercício na apuração do resultado.',
        pegadinha: 'Dizer que o saldo acumulado de Receita de Vendas de 2025 é transportado diretamente para a abertura de janeiro de 2026.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Um lançamento contábil composto por UM débito e TRÊS créditos (ex: venda de ativo ou aquisição parcelada com entrada) pertence a qual fórmula de lançamento?',
        opcoes: ['2ª fórmula (1D para vários C).', '3ª fórmula (vários D para 1C).', '4ª fórmula (vários D para vários C).'],
        corretaIndex: 0,
        explicacao: 'Ordem 11 → 12 → 21 → 22 (Débito sempre primeiro): 1 Débito e vários Créditos = 2ª fórmula.',
      },
      {
        pergunta: 'Em um Balancete de Verificação levantado ANTES do encerramento das contas de resultado, se Ativo = 500, Passivo = 300, PL = 150 e Receitas = 200, qual o valor total das Despesas?',
        opcoes: ['150.', '50.', '250.'],
        corretaIndex: 0,
        explicacao: 'Ativo + Despesas = Passivo + PL + Receitas → 500 + D = 300 + 150 + 200 → 500 + D = 650 → D = 150.',
      },
    ],
  },

  'cont-mercadorias-peps-mpm-tributos': {
    secoesDoutrina: [
      {
        titulo: '1. Operações com Mercadorias, Devoluções, Abatimentos e Tributos Recuperáveis (ICMS/PIS/COFINS)',
        conteudo:
          'Contabilização de compras e vendas com ICMS (tributo não cumulativo recuperável por dentro!): (1) NA COMPRA: se mercadoria custou R$ 10.000 na nota com ICMS de 18% (`R$ 1.800`) e frete pago pelo comprador de R$ 500 (sem ICMS para simplificar): `Custo do Estoque = 10.000 - 1.800 + 500 = R$ 8.700`! Os `R$ 1.800` vão a débito de "ICMS a Recuperar" (Ativo Circulante)! Se houver IPI na nota de compra para EMPRESA COMERCIAL REVENDEDORA (não contribuinte de IPI): o IPI NÃO É RECUPERÁVEL → soma-se integralmente ao custo do estoque! (2) NA VENDA: venda por R$ 15.000 com ICMS de 18% (`2.700`): Receita Bruta = 15.000; D - ICMS s/ Vendas (redutora na DRE = 2.700) / C - ICMS a Recolher (Passivo = 2.700)! Na apuração mensal: `ICMS a Recolher líquido = 2.700 (débito fiscal) - 1.800 (crédito a recuperar) = R$ 900`!',
        pontosChave: [
          'Cuidado com IPI na Venda vs ICMS na Venda (Faturamento Bruto vs Receita Bruta!): Na indústria contribuinte de IPI, o IPI é destacado "por fora" e compõe o Faturamento Bruto (não entra na Receita Bruta nem se abate dela segundo a contabilização clássica societária — é repassado direto a IPI a Recolher!). Já o ICMS é "por dentro" → entra na Receita Bruta e sai nas Deduções!',
          'Abatimento s/ Compra (desconto concedido posteriormente por defeito/avaria sem devolver a mercadoria física) reduz diretamente o saldo de Estoques (ou soma como redutora das compras); Devolução de Venda anula receita e faz o custo retornar ao estoque!',
          'Na indústria que compra insumo, ICMS e IPI são, em regra, recuperáveis e ficam fora do custo.',
          'Só a devolução de compra exige estorno do imposto recuperável. O abatimento, não.',
        ],
      },
      {
        titulo: '2. Inventário Periódico vs Permanente & Cálculo Passo a Passo de PEPS e MPM',
        conteudo:
          'Inventário PERIÓDICO: apura-se o CMV apenas ao fim do período mediante contagem física (`CMV = EI + CL - EF`). Inventário PERMANENTE: controla entrada, saída e saldo em tempo real a cada movimentação em ficha de estoque! Regra fatal de devolução na ficha de estoque (MPM / PEPS): Devolução de COMPRA sai pelo custo exato daquela compra devolvida; Devolução de VENDA retorna ao estoque pelo custo exato pelo qual havia sido baixada na venda!',
        pontosChave: [
          'Quando o frete s/ compra tiver ICMS destacado recuperável para a transportadora/empresa no regime não cumulativo, também se recupera o ICMS do frete; sem indicação na questão, some frete direto ao custo!',
          'Comissão paga aos vendedores na venda de mercadorias NÃO compõe o CMV — é Despesa de Vendas (Comercial) na DRE!',
          'Com preços em alta: lucro pelo PEPS > MPM > UEPS. Com preços em queda, a ordem se inverte.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso PF Completo — Compra com ICMS + IPI + Frete e Venda na MPM',
      cenario:
        'Comércio varejista (não contribuinte de IPI, contribuinte de ICMS 12%) adquire 100 unidades a R$ 100,00 cada (total produtos R$ 10.000), com IPI destacado de R$ 1.000 (nota total R$ 11.000) e frete de R$ 200 sem tributos.',
      analisePassoAPasso: [
        '1º — ICMS recuperável (12% sobre R$ 10.000, pois IPI não entra na base do ICMS em revenda comercial!) = `R$ 1.200` (vai para ICMS a Recuperar no Ativo).',
        '2º — Como comércio não recupera IPI, os `R$ 1.000` de IPI + os `R$ 200` de frete SOMAM ao custo: `10.000 - 1.200 + 1.000 + 200 = R$ 10.000` (`R$ 100,00` por unidade no estoque)!',
      ],
      conclusaoBanca: 'Tributo recuperável abate do estoque; tributo NÃO recuperável e frete s/ compra somam ao estoque!',
    },
    jurisprudenciaVinculada: [
      'CPC 16 (Estoques) itens 10–14: Custos de aquisição abrangem preço de compra, impostos de importação e tributos NÃO recuperáveis, fretes, seguros e manuseio diretamente atribuíveis.',
    ],
    mnemonicos: [
      {
        sigla: 'RECUPERÁVEL = Tira do Custo (Ativo) · NÃO RECUPERÁVEL = Soma no Custo do Estoque',
        significado: 'Tratamento universal de ICMS, IPI, PIS e COFINS nas compras',
        aplicacao: 'Frete na COMPRA = Estoque; Frete na VENDA = Despesa Operacional na DRE!',
      },
    ],
    dicasProva: [
      'Lembre sempre: na DRE, Desconto INCONDICIONAL concedido pelo vendedor deduz a Receita Bruta; já na compra, Desconto INCONDICIONAL obtido deduz o custo de aquisição do estoque do comprador!',
      'Se a questão não mencionar nada sobre tributos recuperáveis e só der Estoque Inicial, Compras, Fretes e Estoque Final: aplique `CMV = EI + Compras + Frete s/ Compras - Devoluções - EF`!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Comissões sobre vendas e fretes para entrega aos clientes classificam-se como Despesas de Vendas na DRE, e não integram o CMV.',
        pegadinha: 'Somar o frete de entrega ao cliente ou a comissão do vendedor dentro do Custo das Mercadorias Vendidas (CMV).',
      },
      {
        certo: 'Para uma empresa comercial varejista (não contribuinte de IPI), o IPI pago na compra de mercadorias não é recuperável e integra o custo do estoque.',
        pegadinha: 'Lançar o IPI em conta "IPI a Recuperar" para uma loja comercial varejista que não é contribuinte desse imposto.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No mês de outubro, uma loja apresentou Estoque Inicial de R$ 20.000, comprou R$ 50.000 em mercadorias (já líquido de tributos recuperáveis), pagou R$ 3.000 de frete para trazer as compras até a loja, pagou R$ 2.000 de frete para entregar vendas aos clientes e fechou com Estoque Final de R$ 15.000. Qual foi o CMV?',
        opcoes: ['R$ 58.000.', 'R$ 60.000.', 'R$ 55.000.'],
        corretaIndex: 0,
        explicacao: 'CMV = 20.000 (EI) + 50.000 (Compras) + 3.000 (Frete s/ compra) - 15.000 (EF) = 58.000. Os 2.000 de frete s/ venda são despesa comercial!',
      },
      {
        pergunta: 'Em regime de economia com preços persistentemente crescentes (inflação), qual método de avaliação de estoques resulta no MAIOR Lucro Bruto e MAIOR valor de Estoque Final?',
        opcoes: ['PEPS (Primeiro que Entra, Primeiro que Sai).', 'UEPS (Último que Entra, Primeiro que Sai).', 'Média Ponderada Móvel (MPM).'],
        corretaIndex: 0,
        explicacao: 'PEPS dá baixa pelos itens antigos mais baratos (menor CMV → maior Lucro) e deixa no estoque final as compras recentes mais caras!',
      },
    ],
  },

  'cont-imobilizado-intangivel-impairment': {
    secoesDoutrina: [
      {
        titulo: '1. Ativo Imobilizado (CPC 27), Intangível (CPC 04) & Teste de Recuperabilidade (CPC 01 — Impairment)',
        conteudo:
          'IMOBILIZADO (CPC 27): bens corpóreos mantidos para uso na produção/fornecimento de bens ou serviços, aluguel a terceiros ou fins administrativos, esperados para utilização por MAIS DE UM PERÍODO (incluindo custos iniciais de entrega, instalação, montagem e desmontagem futura estimada — e descontando descontos comerciais!). INTANGÍVEL (CPC 04): ativo NÃO monetário IDENTIFICÁVEL SEM substância física (identificável = separável OU resultante de direitos contratuais/legais)! ATENÇÃO AO PESQUISA vs DESENVOLVIMENTO: (a) Fase de PESQUISA → NUNCA pode ser ativada como Intangível — reconhece-se SEMPRE como DESPESA DO PERÍODO!; (b) Fase de DESENVOLVIMENTO → PODE ser ativada no Intangível SOMENTE se comprovar os 6 critérios rigorosos de viabilidade técnica, intenção, capacidade de uso/venda e geração de benefícios futuros!',
        pontosChave: [
          'TESTE DE IMPAIRMENT (CPC 01): Compara-se o Valor Contábil Líquido (`Custo - Depreciação Acumulada - Perda Acumulada`) com o VALOR RECUPERÁVEL! `Valor Recuperável = MAIOR entre: (1) Valor Justo líquido de despesas de venda e (2) Valor em Uso (fluxo de caixa descontado)`! Se `Valor Contábil > Valor Recuperável`, registra-se PERDA POR DESVALORIZAÇÃO (Impairment) imediatamente no Resultado!',
          'Goodwill (Ágio por expectativa de rentabilidade futura gerado INTERNAMENTE pela própria empresa) NUNCA é reconhecido no Ativo Intangível! Só se reconhece goodwill ADQUIRIDO em combinação de negócios (compra de outra empresa)!',
          'O goodwill comprado não é amortizado: passa por teste anual de recuperabilidade.',
          'A perda por impairment do goodwill nunca é revertida.',
        ],
      },
      {
        titulo: '2. Arrendamento Mercantil (CPC 06 / IFRS 16) e Propriedades para Investimento (CPC 28)',
        conteudo:
          'Pelo CPC 06 (IFRS 16) — arrendatário (quem aluga/arrenda): acabou a antiga divisão operacional vs financeiro no balanço do arrendatário! Hoje, em regra, o arrendatário reconhece no Balanço um ATIVO DE DIREITO DE USO e um PASSIVO DE ARRENDAMENTO (exceto contratos de curto prazo <= 12 meses ou baixo valor!). Já Propriedade para Investimento (CPC 28 — imóvel mantido para auferir ALUGUEL ou VALORIZAÇÃO DE CAPITAL, e não para uso operacional próprio) classifica-se no subgrupo INVESTIMENTOS do Ativo Não Circulante (e NÃO no Imobilizado!).',
        pontosChave: [
          'Reversão de Impairment (CPC 01): Perda por impairment de máquina/imobilizado PODE ser revertida no futuro se o valor recuperável subir novamente (limitada ao valor contábil depreciado que teria sem a perda!). MAS PERDA POR IMPAIRMENT DE GOODWILL JAMAIS PODE SER REVERTIDA!',
          'Depreciação por soma dos dígitos ou horas trabalhadas vs linear: a escolha do método deve refletir o padrão esperado de consumo dos benefícios econômicos futuros.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos CPC 01 & CPC 04 (PF) — Impairment + Fase de Pesquisa + Imóvel Alugado',
      cenario:
        'Máquina tem Valor Contábil de R$ 100.000, Valor Justo líquido de venda de R$ 82.000 e Valor em Uso de R$ 90.000; na mesma empresa, gasta-se R$ 40.000 em fase de pesquisa inicial de novo software e aluga-se um galpão ocioso para terceiros visando renda de aluguel.',
      analisePassoAPasso: [
        '1º — Valor Recuperável = MAIOR entre 82.000 (justo líquido) e 90.000 (valor em uso) = `R$ 90.000`. Como Contábil (100.000) > Recuperável (90.000), registra-se perda por impairment de `R$ 10.000`!',
        '2º — Gastos com PESQUISA (`40.000`) vão integralmente como DESPESA no resultado; galpão mantido para auferir aluguel vai em ANC - INVESTIMENTOS (CPC 28, não Imobilizado)!',
      ],
      conclusaoBanca: 'Valor recuperável = maior entre justo líquido e em uso; pesquisa = sempre despesa.',
    },
    jurisprudenciaVinculada: [
      'CPC 01 (Redução ao Valor Recuperável), CPC 04 (Intangível), CPC 27 (Imobilizado) e CPC 28 (Propriedade para Investimento).',
    ],
    mnemonicos: [
      {
        sigla: 'VALOR RECUPERÁVEL = MAIOR entre (Justo Líquido, Valor em Uso)',
        significado: 'Regra de ouro do Teste de Impairment (CPC 01)',
        aplicacao: 'Só há perda por impairment se Contábil > Valor Recuperável!',
      },
      {
        sigla: 'PESQUISA = Sempre Despesa · GOODWILL INTERNO = Nunca Ativa · IMPAIRMENT GOODWILL = Nunca Reverte',
        significado: 'Três proibições absolutas do CPC 04 e CPC 01',
        aplicacao: 'Três proibições sem exceção: se o item afirmar o contrário, está errado.',
      },
    ],
    dicasProva: [
      'Manutenção periódica rotineira (troca de óleo, revisão anual) é DESPESA do período; já uma reforma estrutural que AUMENTA a vida útil ou a capacidade produtiva é CAPITALIZADA no custo do Imobilizado!',
      'Ativo mantido para venda (CPC 31): sai do Imobilizado e vai para subgrupo específico no ATIVO CIRCULANTE, cessando sua depreciação a partir dessa reclassificação!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Os dispêndios incorridos na fase de pesquisa de projeto interno devem ser contabilizados como despesa quando incorridos (CPC 04).',
        pegadinha: 'Ativar gastos da fase de pesquisa inicial de patente no Ativo Intangível para amortização futura.',
      },
      {
        certo: 'O ágio por expectativa de rentabilidade futura (goodwill) gerado internamente não pode ser reconhecido como ativo pela entidade.',
        pegadinha: 'Registrar o valor estimado da marca construída organicamente pela empresa como Intangível no Balanço Patrimonial.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Um equipamento contabilizado por R$ 200.000 líquidos apresenta Valor Justo líquido de despesas de venda de R$ 160.000 e Valor em Uso de R$ 175.000. Segundo o CPC 01, a empresa deve reconhecer perda por impairment de:',
        opcoes: ['R$ 25.000.', 'R$ 40.000.', 'R$ 0 (nenhuma perda).'],
        corretaIndex: 0,
        explicacao: 'Valor Recuperável = maior entre 160k e 175k = 175k. Perda = 200k - 175k = R$ 25.000.',
      },
      {
        pergunta: 'Conforme o CPC 28 e a Lei nº 6.404/76, um terreno adquirido por companhia industrial exclusivamente para valorização de capital a longo prazo ou aluguel a terceiros classifica-se no:',
        opcoes: ['Ativo Não Circulante — Investimentos.', 'Ativo Não Circulante — Imobilizado.', 'Ativo Circulante — Estoques.'],
        corretaIndex: 0,
        explicacao: 'Propriedade para investimento (renda de aluguel ou valorização) vai para o subgrupo Investimentos do ANC.',
      },
    ],
  },

  'cont-dfc-dmpl-dva-analise': {
    secoesDoutrina: [
      {
        titulo: '1. DFC (CPC 03 — Operacional, Investimento e Financiamento) & DVA (CPC 09)',
        conteudo:
          'Demonstração dos Fluxos de Caixa — DFC (obrigatória para S.A. aberta e S.A. fechada com PL igual ou superior a R$ 2 milhões no BP! — Art. 176 § 6º Lei 6.404): divide o caixa em 3 fluxos (O-I-F): (1) FLUXO OPERACIONAL (FCO — atividades principais geradoras de receita, recebimento de clientes, pagamento a fornecedores/salários/IR; no Método Indireto parte do Lucro Líquido somando depreciação/provisões sem caixa e ajustando variação do Capital de Giro!); (2) FLUXO DE INVESTIMENTO (FCI — compra/venda de Imobilizado, Intangível, Investimentos permanentes e concessão/recebimento de empréstimos a terceiros!); (3) FLUXO DE FINANCIAMENTO (FCF — aumento/redução de capital pelos sócios em dinheiro, pagamento de dividendos segundo CPC 03 preferencial, captação/amortização do principal de empréstimos bancários e ações em tesouraria!).',
        pontosChave: [
          'CUIDADO NO MÉTODO INDIRETO DA DFC: Na variação do capital de giro dentro do FCO: `Aumento de Ativo Operacional (ex: Contas a Receber / Estoques) = SUBTRAI do Lucro` (prendeu caixa!); `Aumento de Passivo Operacional (ex: Fornecedores / Salários a Pagar) = SOMA ao Lucro` (financiou/poupou caixa!)!',
          'Transações que NÃO envolvem caixa (ex: compra de máquina 100% a prazo para pagar no ano seguinte, aumento de capital com integralização de terreno, conversão de dívida em ações) NÃO ENTRAM NA DFC — são apenas divulgadas em NOTAS EXPLICATIVAS!',
          'DVA (Demonstração do Valor Adicionado — obrigatória apenas para companhias ABERTAS!): mostra a riqueza gerada (Valor Adicionado = Receitas - Insumos de Terceiros - Depreciação + VA Recebido em Transferência) e sua distribuição em 4 grupos: Pessoal, Impostos/Taxas/Contribuições, Remuneração de Capitais de Terceiros (Juros/Aluguéis!) e Remuneração de Capitais Próprios (Dividendos/JCP/Lucros Retidos)!',
          'Os métodos direto e indireto só diferem nas atividades operacionais. Investimento e financiamento ficam iguais nos dois.',
          'Venda de imobilizado com lucro: o ganho sai do fluxo operacional, e o valor total recebido entra no de investimento.',
        ],
      },
      {
        titulo: '2. DMPL/DLPA e Índices de Análise Econômico-Financeira (Liquidez, Endividamento & ROE)',
        conteudo:
          'A DMPL (Mutações do PL) engloba a DLPA (Lucros ou Prejuízos Acumulados) e evidencia todas as alterações internas (como reserva legal, dividendos) e externas (aumento de capital, lucro líquido, ajuste de exercícios anteriores por erro/mudança contábil) no Patrimônio Líquido! Índices clássicos de Análise de Balanços: (1) Liquidez Imediata = `Disponível / PC`; (2) Liquidez Seca = `(AC - Estoques - Despesas Antecipadas) / PC`; (3) Liquidez Corrente = `AC / PC` (Capital Circulante Líquido CCL = `AC - PC`!); (4) Liquidez Geral = `(AC + RLP) / (PC + PNC)`; (5) ROE (Retorno s/ PL) = `Lucro Líquido / PL`; Giro do Ativo = `Vendas Líquidas / Ativo Total`!',
        pontosChave: [
          'Atenção: O pagamento de uma dívida de curto prazo à vista quando a Liquidez Corrente já era MAIOR que 1 (`AC > PC`) faz a Liquidez Corrente AUMENTAR ainda mais (ex: `200/100 = 2,0` → paga 50 → `150/50 = 3,0`!) sem alterar o Capital Circulante Líquido (`CCL = 200-100 = 100 = 150-50`)!',
          'Na DVA, o aluguel pago a terceiros entra como distribuição de "Remuneração de Capitais de Terceiros" (junto com juros passivos), e NÃO como insumo adquirido de terceiros!',
          'Índice de liquidez maior que 1 indica folga para pagar as obrigações daquele prazo.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos DFC & Liquidez PF — Compra de Máquina a Prazo na DFC & Pagamento de PC',
      cenario:
        'Empresa compra caminhão de R$ 200.000 totalmente financiado para pagar em 24 meses (zero entrada), tem aumento de R$ 30.000 em Estoques e aumento de R$ 20.000 em Fornecedores no período, além de pagar R$ 40.000 de salários atrasados de PC partindo de `AC = 140k` e `PC = 100k`.',
      analisePassoAPasso: [
        '1º — A compra do caminhão sem desembolso imediato NÃO transita pela DFC no momento da aquisição (apenas quando houver pagamentos futuros de financiamento!); na variação do FCO indireto, `+30k Estoque (-30k)` e `+20k Fornecedores (+20k)` gera ajuste líquido de `-10k`!',
        '2º — Liquidez Corrente inicial `140 / 100 = 1,40`; pagando `40k` à vista passa para `100 / 60 = 1,67` (AUMENTA o índice, mantendo `CCL = 40k` intacto!).',
      ],
      conclusaoBanca: 'Operações sem caixa ficam fora da DFC; aumento de estoque subtrai no FCO; pagar PC com AC quando LC > 1 aumenta a LC.',
    },
    jurisprudenciaVinculada: [
      'CPC 03 (DFC) e CPC 09 (DVA) & Art. 176 Lei 6.404/76: Classificação oficial dos fluxos de caixa e obrigatoriedade de DFC/DVA.',
    ],
    mnemonicos: [
      {
        sigla: 'DFC INDIRETO: +Ativo Operacional = (-) Caixa · +Passivo Operacional = (+) Caixa',
        significado: 'Sinal de variação no Capital de Giro dentro do FCO',
        aplicacao: 'Depreciação/Amortização SOMA de volta ao Lucro Líquido no método indireto porque reduziu o lucro sem gastar dinheiro!',
      },
      {
        sigla: 'LIQUIDEZ SECA = (AC - Estoques - Desp. Antec.) / PC',
        significado: 'Remove os itens menos líquidos do Ativo Circulante',
        aplicacao: 'Liquidez Geral inclui RLP no numerador e PNC no denominador!',
      },
    ],
    dicasProva: [
      'Na DFC pelo CPC 03, no Brasil a CVM/CPC classifica tradicionalmente Dividendos PAGOS no Fluxo de FINANCIAMENTO (embora o CPC 03 permita Operacional para entidades não financeiras com recomendação de consistência — na classificação usual, Dividendos PAGOS = Financiamento; Dividendos RECEBIDOS de investidas = Investimento ou Operacional conforme regra da questão, e aquisição de imobilizado à vista = Investimento!).',
      'Ajuste de Exercícios Anteriores (erro contábil de ano passado ou mudança de política contábil): NÃO entra na DRE deste ano — vai direto para o Patrimônio Líquido (DMPL/Lucros Acumulados)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Aumento na conta de Clientes (Duplicatas a Receber) durante o exercício gera ajuste NEGATIVO na conciliação do Fluxo de Caixa Operacional pelo método indireto.',
        pegadinha: 'Somar o aumento de Contas a Receber ao Lucro Líquido no método indireto da DFC.',
      },
      {
        certo: 'A Demonstração do Valor Adicionado (DVA) é obrigatória pela Lei nº 6.404/76 apenas para as companhias abertas.',
        pegadinha: 'Afirmar que toda sociedade limitada de grande porte ou S.A. fechada é obrigada por lei a publicar a DVA.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No método indireto da Demonstração dos Fluxos de Caixa (DFC), a partir do Lucro Líquido do exercício, o analista deve:',
        opcoes: [
          'Somar as despesas de depreciação e subtrair o aumento ocorrido no saldo de Estoques.',
          'Subtrair as despesas de depreciação e somar o aumento ocorrido em Contas a Receber.',
          'Somar a compra de imóveis à vista dentro do fluxo operacional.',
        ],
        corretaIndex: 0,
        explicacao: 'Depreciação não consome caixa (soma de volta); aumento de Estoque consome capital de giro (subtrai no FCO).',
      },
      {
        pergunta: 'Se uma companhia possui Ativo Circulante de R$ 300.000 e Passivo Circulante de R$ 200.000 e utiliza R$ 50.000 do caixa para quitar dívida de curto prazo do Passivo Circulante, a Liquidez Corrente:',
        opcoes: [
          'Aumentará (passando de 1,50 para 1,67), mantendo o Capital Circulante Líquido inalterado.',
          'Diminuirá para 1,25 porque o caixa foi reduzido.',
          'Permanecerá exatamente igual a 1,50.',
        ],
        corretaIndex: 0,
        explicacao: '(300-50)/(200-50) = 250/150 = 1,67 > 1,50, enquanto CCL permanece 100.000 em ambos os momentos.',
      },
    ],
  },
};
