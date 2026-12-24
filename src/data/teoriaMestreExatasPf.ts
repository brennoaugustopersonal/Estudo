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
      {
        titulo: '4. Estrutura Conceitual (CPC 00 R2): Características Fundamentais vs. de Melhoria',
        conteudo:
          'O CPC 00 (R2 — revisão de 2019!) reorganizou as características qualitativas úteis da informação contábil em dois grupos: (1) Características FUNDAMENTAIS (mnemônico Re-Re): Relevância (inclui valor preditivo, valor confirmatório e materialidade — aspecto específico da relevância!) e Representação Fidedigna (exige ser Completa, Neutra — sustentada pela prudência! — e Livre de Erro). (2) Características de MELHORIA (mnemônico Co-Ve-Te-Co): Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade. Atenção máxima à atualização de 2019: a PRUDÊNCIA voltou expressamente ao CPC 00 R2 como apoio à neutralidade (não como viés conservador de subavaliar ativos!). E "custo" não é característica qualitativa — é RESTRIÇÃO abrangente!',
        pontosChave: [
          'Fundamentais: Relevância + Representação Fidedigna (Completa, Neutra, Livre de Erro).',
          'Melhoria: Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade.',
          'Essência sobre a forma: integra a representação fidedigna (prevalece a essência econômica sobre a forma jurídica).',
        ],
      },
      {
        titulo: '5. Definições Atualizadas de Ativo, Passivo e Patrimônio Líquido',
        conteudo:
          'No CPC 00 R2: Ativo = recurso econômico PRESENTE controlado pela entidade como resultado de eventos passados (NÃO exige propriedade jurídica! Ex.: arrendamento financeiro entra no ativo!). Passivo = obrigação PRESENTE da entidade de transferir recurso econômico como resultado de eventos passados. Patrimônio Líquido = interesse residual nos ativos da entidade após deduzir todos os seus passivos (A − P = PL). Equação fundamental: A = P + PL. Situação líquida nula ocorre quando A = P (PL = 0); passivo a descoberto ocorre quando P > A (PL negativo!). Note que um bem de propriedade jurídica de terceiro, mas controlado economicamente com riscos e benefícios pela empresa, é ATIVO!',
        pontosChave: [
          'Ativo exige CONTROLE (não necessariamente propriedade jurídica!).',
          'Passivo a descoberto = P > A → PL < 0 (situação líquida negativa).',
          'Custo NÃO é característica qualitativa, mas restrição geral ao relatório financeiro.',
        ],
      },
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
        titulo: '4. Fatos Permutativos, Modificativos e Mistos (Classificação CEBRASPE/PF)',
        conteudo:
          'Classifique todo evento pelo impacto no Patrimônio Líquido (PL): (a) Fato Permutativo (qualitativo): troca elementos sem alterar o valor do PL (ex.: compra de mercadoria à vista ou a prazo; pagamento de duplicata pelo valor exato; aumento de capital com reservas — atenção: só muda composição do PL, valor total continua igual!). (b) Fato Modificativo (quantitativo): altera o PL para mais (aumentativo — receita/subvenção/integralização de capital!) ou para menos (diminutivo — despesa/prejuízo!). (c) Fato Misto (composto): combina permutação e alteração do PL no mesmo lançamento (ex.: venda de mercadoria com lucro ou prejuízo; pagamento de dívida com juros ou desconto!).',
        pontosChave: [
          'Aumento de capital usando reservas = PERMUTATIVO (PL total não muda!).',
          'Integralização de capital em dinheiro = MODIFICATIVO AUMENTATIVO (PL aumenta!).',
          'Pagamento de duplicata COM desconto obtido = MISTO AUMENTATIVO (ativo e passivo caem, PL sobe!).',
        ],
      },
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
      {
        titulo: '4. Estrutura do Balanço Patrimonial (Lei 6.404/76 pós-Lei 11.638/2007)',
        conteudo:
          'No Balanço Patrimonial, o Ativo é disposto em ordem DECRESCENTE de grau de liquidez: (1) Ativo Circulante (AC — disponibilidades, créditos, estoques, despesas do exercício seguinte); (2) Ativo Não Circulante (ANC — mnemônico "R-I-I-I"): Realizável a Longo Prazo (RLP), Investimentos, Imobilizado e Intangível. (Atenção: o antigo grupo "Ativo Diferido" foi EXTINTO pela Lei 11.941/2009!). O Passivo é disposto em ordem decrescente de exigibilidade: (1) Passivo Circulante (PC); (2) Passivo Não Circulante (PNC — atenção: "Resultados de Exercícios Futuros" foi extinto!); (3) Patrimônio Líquido (PL — Capital Social, Reservas de Capital, Ajustes de Avaliação Patrimonial, Reservas de Lucros, Ações em Tesouraria [−] e Prejuízos Acumulados [−]).',
        pontosChave: [
          'ANC = RLP + Investimentos + Imobilizado + Intangível (NÃO existe mais Ativo Diferido!).',
          'AAP (Ajustes de Avaliação Patrimonial): pode ter saldo DEVEDOR ou CREDOR no PL!',
          'Ciclo operacional > 12 meses: define a classificação entre circulante e não circulante (art. 179, parágrafo único!).',
        ],
      },
      {
        titulo: '5. Demonstração do Resultado do Exercício (DRE — Art. 187 Lei 6.404/76)',
        conteudo:
          'Memorize a cascata da DRE: Receita Bruta → (−) Deduções (impostos sobre vendas ICMS/PIS/COFINS, devoluções, abatimentos e descontos incondicionais — ATENÇÃO: descontos financeiros/condicionais vão em Despesas Financeiras, NÃO em deduções!) = Receita Líquida → (−) CMV/CPV/CSP = Lucro Bruto → (−) Despesas Operacionais (Vendas, Gerais e Administrativas, Resultado Financeiro Líquido, Equivalência Patrimonial) → (+/−) Outras Receitas/Despesas (ex.: ganho/perda na venda de imobilizado) = LAIR (Lucro Antes do IR/CSLL) → (−) Provisão IR e CSLL → (−) Participações estatutárias (mnemônico DE-E-A-P-P: Debêntures, Empregados, Administradores, Partes Beneficiárias, Previdência/Contribuição de empregados — calculadas nessa EXATA ordem sobre o lucro que resta após os prejuízos acumulados e a provisão para o imposto de renda, arts. 189 e 190 da Lei 6.404/76!) = Lucro Líquido do Exercício!',
        pontosChave: [
          'Desconto INCONDICIONAL (comercial) = dedução da Receita Bruta. Desconto CONDICIONAL (financeiro) = Despesa Financeira!',
          'Ordem das participações na DRE (DE-E-A-P-P): Debêntures → Empregados → Administradores → Partes Beneficiárias → Previdência.',
          'Receita Líquida − CMV = Lucro Bruto (base da Margem Bruta!).',
        ],
      },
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
      {
        titulo: '4. CPC 16 (Estoques): Custo vs. Valor Realizável Líquido e Métodos PEPS/MPM',
        conteudo:
          'Os estoques são mensurados pelo MENOR valor entre o Custo e o Valor Realizável Líquido (preço estimado de venda menos custos de conclusão e despesas de venda). Tributos RECUPERÁVEIS (ICMS, PIS/COFINS não cumulativos) NÃO integram o custo do estoque; tributos NÃO recuperáveis (ex.: ICMS sobre compra para uso/consumo ou imposto de importação não creditável) e frete/seguro sobre compras INTEGRAM o custo! No Brasil (legislação fiscal e CPC 16), são aceitos PEPS (Primeiro que Entra, Primeiro que Sai) e Custo Médio Ponderado (MPM), mas o UEPS (Último que Entra, Primeiro que Sai) é PROIBIDO pelo CPC 16 e pelo Fisco! Em cenário de INFLAÇÃO (preços subindo): PEPS gera maior estoque final, menor CMV e MAIOR lucro!',
        pontosChave: [
          'Inflação (preços ↑): PEPS → Estoque Final ↑ | CMV ↓ | Lucro ↑. UEPS → vedado pelo CPC 16!',
          'Frete sobre COMPRAS = soma ao custo do estoque. Frete sobre VENDAS = Despesa Comercial (DRE)!',
          'Tributos recuperáveis (ex.: ICMS creditável) = excluídos do custo do estoque.',
        ],
      },
      {
        titulo: '5. Depreciação (CPC 27) e Provisões vs. Passivos Contingentes (CPC 25)',
        conteudo:
          'Depreciação (imobilizado tangível): base depreciável = Custo − Valor Residual. Início: quando o bem estiver disponível para uso (e NÃO quando efetivamente entrar em operação!). Terrenos não depreciam (exceto casos raros de aterro/pedreira). Na provisão (CPC 25): obrigação presente + saída provável de recursos (>50%) + estimativa confiável → RECONHECE no Passivo e divulga em nota! Passivo Contingente: obrigação possível (ou presente com saída NÃO provável ou sem estimativa confiável) → NÃO reconhece no balanço; apenas divulga em nota (se remota, nem divulga!). Ativo Contingente: NUNCA se reconhece no balanço (só divulga em nota se entrada for provável!).',
        pontosChave: [
          'CPC 25: Provável = reconhece + divulga | Possível = só divulga em nota | Remota = nada!',
          'Ativo contingente: JAMAIS reconhecido no balanço (só reconhecido se praticamente certo → deixa de ser contingente!).',
          'Depreciação cessa na baixa ou quando classificado como mantido para venda (não para quando fica ocioso!).',
        ],
      },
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
        titulo: '4. Fórmulas de Lançamento (1ª a 4ª), Livro Diário vs. Razão e Balancete',
        conteudo:
          'Classifique as 4 fórmulas de lançamento no Livro Diário: 1ª fórmula (1D / 1C — "11"); 2ª fórmula (1D / vários C — "12"); 3ª fórmula (vários D / 1C — "21"); 4ª fórmula (vários D / vários C — "22"). O Livro Diário é obrigatório pelo Código Civil (art. 1.180) e registra os fatos em ordem CRONOLÓGICA. O Livro Razão é obrigatório pela legislação fiscal (e facultativo no Código Civil) e organiza os lançamentos por CONTA (permite ver o saldo de cada conta!). O Balancete de Verificação confronta a soma dos saldos devedores com a soma dos credores (D = C): atenção, um balancete fechado com D = C NÃO garante ausência de erros (erros de inversão de contas, omissão total ou valor errado em ambos os lados passam despercebidos!).',
        pontosChave: [
          '1ª fórmula = 1D/1C | 2ª = 1D/vários C | 3ª = vários D/1C | 4ª = vários D/vários C.',
          'Livro Diário = ordem cronológica (obrigatório comercialmente). Livro Razão = por conta!',
          'Balancete igualado (D = C) NÃO prova inexistência de erro de classificação de conta ou omissão.',
        ],
      },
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
      {
        titulo: '4. Equação do CMV e Tributos Por Dentro (ICMS) vs. Por Fora (IPI)',
        conteudo:
          'Fórmula mestra: CMV = EI + C − EF (Estoque Inicial + Compras Líquidas − Estoque Final). Atenção cirúrgica aos tributos: (a) ICMS é imposto "por dentro" (já está embutido no valor dos produtos na nota fiscal!). Se a empresa comercial revende a mercadoria (contribuinte de ICMS), o ICMS é recuperável → tira-se do custo do estoque! (b) IPI é imposto "por fora" (soma-se ao valor dos produtos no total da nota!). Se a empresa for COMERCIAL (não contribuinte de IPI para revenda!), o IPI NÃO é recuperável → INTEGRA o custo do estoque! Se for INDUSTRIAL, o IPI é recuperável → NÃO integra o custo!',
        pontosChave: [
          'Comércio compra para revenda: ICMS = recuperável (sai do custo) | IPI = NÃO recuperável (ENTRA no custo)!',
          'Indústria compra insumo: tanto ICMS quanto IPI costumam ser recuperáveis.',
          'Abatimento e devolução de compra reduzem as Compras Líquidas; só a devolução exige estorno do imposto recuperável.',
        ],
      },
      {
        titulo: '5. Inventário Periódico vs. Permanente e Comparação Econômica',
        conteudo:
          'No inventário PERMANENTE, cada compra e cada venda atualiza imediatamente a ficha de estoque e reconhece o CMV no momento da venda (usando PEPS ou MPM). No inventário PERIÓDICO, só se apura o estoque físico ao final do período (contagem), aplicando CMV = EI + C − EF. Em economias com inflação (custo unitário crescente): MPM produz valores intermediários entre PEPS e UEPS (CMV_PEPS < CMV_MPM < CMV_UEPS; Lucro_PEPS > Lucro_MPM > Lucro_UEPS). Em economias com deflação, toda a desigualdade se inverte! Atenção: devolução de vendas entra no estoque pelo CUSTO ORIGINAL da venda (não pelo preço de venda!).',
        pontosChave: [
          'Devolução de venda: reentra no estoque pelo custo unitário do CMV (estornando receita e CMV separadamente!).',
          'Em período de inflação: PEPS gera maior lucro tributável e maior estoque final.',
          'Em período de deflação: PEPS gera menor lucro e menor estoque final.',
        ],
      },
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
      {
        titulo: '4. CPC 04 (Intangível): Pesquisa vs. Desenvolvimento e Goodwill',
        conteudo:
          'No Ativo Intangível (CPC 04), um item exige três requisitos (mnemônico I-C-B): Identificável, Controlável e Benefícios econômicos futuros. Na geração interna de intangível, diferencie as duas fases: Fase de PESQUISA = sempre reconhecida como DESPESA no resultado (nunca capitaliza!). Fase de DESENVOLVIMENTO = pode ser ativada (capitalizada no Intangível) se cumprir cumulativamente os 6 requisitos técnicos/financeiros de viabilidade! O ágio por expectativa de rentabilidade futura (Goodwill) gerado INTERNAMENTE JAMAIS pode ser reconhecido como ativo! Apenas o Goodwill adquirido em combinação de negócios entra no balanço — e NÃO é amortizado (submete-se ao teste anual obrigatório de impairment!).',
        pontosChave: [
          'Fase de PESQUISA = sempre DESPESA! Fase de DESENVOLVIMENTO = ativável se viabilidade comprovada.',
          'Goodwill gerado internamente = NUNCA reconhecido! Goodwill adquirido = NÃO amortiza (teste de impairment anual!).',
          'Intangível com vida útil indefinida = não amortiza, mas testa impairment TODO ANO.',
        ],
      },
      {
        titulo: '5. Teste de Recuperabilidade / Impairment (CPC 01)',
        conteudo:
          'Nenhum ativo pode permanecer contabilizado acima de seu Valor Recuperável! O Valor Recuperável (VR) é o MAIOR valor entre: (1) Valor justo líquido de despesas de venda (VJL) e (2) Valor em uso (VU — fluxo de caixa descontado gerado pelo ativo). Regra de ouro: se Valor Contábil (VC) > VR → reconhece perda por desvalorização (impairment = VC − VR) no resultado (despesa!). Atenção à reversão: perdas por impairment de imobilizado e intangível comum podem ser revertidas em exercícios futuros (limitado ao valor contábil depreciado que teria sem a perda!). EXCEÇÃO ABSOLUTA: perda por impairment de GOODWILL JAMAIS pode ser revertida!',
        pontosChave: [
          'Valor Recuperável = MÁXIMO entre (Valor Justo Líquido de Venda, Valor em Uso).',
          'Há perda por impairment somente quando Valor Contábil > Valor Recuperável!',
          'Impairment de GOODWILL: PROIBIDA qualquer reversão posterior!',
        ],
      },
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
      {
        titulo: '4. Demonstração dos Fluxos de Caixa (DFC — CPC 03): Os 3 Fluxos',
        conteudo:
          'A DFC é obrigatória para companhias abertas e para as fechadas com PL igual ou superior a R$ 2 milhões (Lei 6.404/76, art. 176, § 6º). Divide-se em três atividades: (1) Operacionais (FCO): principais geradoras de receita (vendas, pagamento de fornecedores/salários/tributos). (2) Investimento (FCI): compra e venda de ativos de longo prazo (imobilizado, intangível, investimentos, empréstimos concedidos a terceiros). (3) Financiamento (FCF): alterações no tamanho/composição do capital próprio e empréstimos tomados (integralização de capital em dinheiro, empréstimos bancários obtidos, pagamento do principal de dívidas, recompra de ações em tesouraria). Atenção: o método DIRETO e o método INDIRETO diferem APENAS nas atividades Operacionais (FCI e FCF são idênticos nos dois!) e, no método indireto, depreciação e variação de PECLD são SOMADAS ao lucro líquido (não desembolsáveis!).',
        pontosChave: [
          'Depreciação, amortização e impairment: somados no FCO indireto (não saíram do caixa!).',
          'Venda de imobilizado com lucro: o ganho sai do FCO e o valor TOTAL recebido entra no FCI!',
          'DVA (Demonstração do Valor Adicionado): obrigatória apenas para companhias ABERTAS (distribuída em pessoal, impostos, juros/aluguéis e lucros).',
        ],
      },
      {
        titulo: '5. Índices de Liquidez, Endividamento e Prazos Médios',
        conteudo:
          'Memorize as quatro fórmulas clássicas de liquidez (valores > 1 indicam folga de curto/longo prazo): Liquidez Corrente = AC / PC; Liquidez Seca = (AC − Estoques − Despesas Antecipadas) / PC; Liquidez Imediata = Disponibilidades / PC; Liquidez Geral = (AC + RLP) / (PC + PNC). Na análise de rentabilidade: ROE (Retorno sobre o PL) = Lucro Líquido / PL; ROA (Retorno sobre o Ativo) = Lucro Líquido / Ativo Total; Margem Líquida = Lucro Líquido / Receita Líquida. Atenção à pegadinha da compra de estoque à vista: NÃO altera a liquidez corrente (troca caixa por estoque dentro do AC!), mas REDUZ a liquidez seca e a liquidez imediata!',
        pontosChave: [
          'Compra de mercadoria À VISTA: LC = igual | LS = CAI | LI = CAI.',
          'Pagamento de dívida de curto prazo com caixa quando LC > 1: AUMENTA a Liquidez Corrente!',
          'DVA ≠ DRE: DVA mede riqueza gerada e distribuída (valor adicionado bruto − depreciação = líquido).',
        ],
      },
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
      {
        titulo: '4. Propriedades Lineares de Média, Variância, Desvio Padrão e CV',
        conteudo:
          'Propriedade de ouro em questões rápidas da PF/PC-TO (Y = a·X + b): (1) Média acompanha TUDO: E(Y) = a·E(X) + b! (2) Variância IGNORA soma/subtração de constante e multiplica pelo QUADRADO de a: Var(Y) = a² · Var(X)! (3) Desvio Padrão ignora constante e multiplica pelo MÓDULO de a: DP(Y) = |a| · DP(X)! Exemplo: dar um abono fixo de +R$ 500 a todos os salários soma R$ 500 à média e mediana, mas NÃO altera a variância nem o desvio padrão! Já o Coeficiente de Variação (CV = DP / Média, adimensional) permite comparar a dispersão relativa de duas variáveis em unidades distintas (ex.: altura em cm vs. peso em kg) — e com abono fixo, como o DP não muda e a média sobe, o CV DIMINUI!',
        pontosChave: [
          'Somar constante b a todos os dados: Média + b | Mediana + b | Moda + b | Variância/DP = INALTERADOS!',
          'Multiplicar por a: Média × a | Variância × a² | Desvio Padrão × |a|!',
          'Variância amostral (s²) divide por (n − 1) [correção de Bessel — estimador não viesado!]; populacional (σ²) divide por N.',
        ],
      },
      {
        titulo: '5. Relação Empírica Entre Média, Mediana e Moda (Assimetria)',
        conteudo:
          'Para distribuições unimodais: (a) Simétrica (ex.: Normal): Média = Mediana = Moda! (b) Assimétrica à DIREITA (positiva — cauda longa para valores altos, ex.: renda salarial!): Moda < Mediana < Média! (c) Assimétrica à ESQUERDA (negativa — cauda longa para valores baixos): Média < Mediana < Moda! Lembre que a Média é altamente sensível a outliers (valores extremos), enquanto a Mediana e o Intervalo Interquartílico (IQR = Q3 − Q1) são medidas ROBUSTAS (pouco afetadas por outliers!).',
        pontosChave: [
          'Assimetria POSITIVA (direita): cauda direita longa → Média > Mediana > Moda.',
          'Assimetria NEGATIVA (esquerda): cauda esquerda longa → Média < Mediana < Moda.',
          'Média harmônica ≤ Média geométrica ≤ Média aritmética (para valores positivos).',
        ],
      },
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
        titulo: '4. Eventos Independentes vs. Mutuamente Exclusivos (Erro Mortal!)',
        conteudo:
          'NUNCA confunda esses dois conceitos! (a) Eventos Mutuamente Exclusivos (disjuntos): NÃO podem ocorrer ao mesmo tempo → P(A ∩ B) = 0 e P(A ∪ B) = P(A) + P(B). (b) Eventos Independentes: a ocorrência de um NÃO altera a probabilidade do outro → P(A | B) = P(A) e P(A ∩ B) = P(A) · P(B)! Consequência brutal: se dois eventos têm probabilidade > 0 e são mutuamente exclusivos, eles NÃO são independentes (são fortemente DEPENDENTES — saber que A ocorreu reduz a chance de B a zero!).',
        pontosChave: [
          'Mutuamente exclusivos: P(A ∩ B) = 0. Independentes: P(A ∩ B) = P(A) · P(B).',
          'Dois eventos com P(A) > 0 e P(B) > 0 NÃO podem ser ao mesmo tempo disjuntos e independentes!',
          'Regra da soma geral: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
        ],
      },
      {
        titulo: '5. Probabilidade Total e Teorema de Bayes (Árvore de Decisão)',
        conteudo:
          'O Teorema de Bayes atualiza a probabilidade a priori diante de uma nova evidência (ex.: teste médico positivo!): P(Aᵢ | E) = [P(Aᵢ) · P(E | Aᵢ)] / Σ [P(Aⱼ) · P(E | Aⱼ)]. Dica infalível em prova para evitar erros algébricos: monte uma tabela fictícia de base 10.000 indivíduos (ex.: prevalência 1% = 100 doentes e 9.900 sadios)! Preencha verdadeiros positivos (VP), falsos negativos (FN), falsos positivos (FP) e verdadeiros negativos (VN) — o valor preditivo positivo P(Doente | Teste +) é simplesmente VP / (VP + FP)! Isso expõe o paradoxo da baixa prevalência: mesmo um teste com 99% de sensibilidade e 95% de especificidade tem maioria de falsos positivos se a doença for rara!',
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
      {
        titulo: '4. Testes de Hipóteses: Erro Tipo I (α), Erro Tipo II (β), Poder e p-valor',
        conteudo:
          'Monte sempre a matriz 2×2: (a) Rejeitar H₀ quando H₀ é verdadeira = ERRO TIPO I (probabilidade = α, nível de significância! Analogia: condenar um inocente!). (b) Não rejeitar H₀ quando H₀ é falsa = ERRO TIPO II (probabilidade = β! Analogia: absolver um culpado!). (c) Poder do teste = 1 − β (probabilidade de rejeitar corretamente H₀ quando ela é falsa!). (d) Regra de decisão pelo p-valor: se p-valor ≤ α → REJEITA-SE H₀ (resultado estatisticamente significativo!); se p-valor > α → NÃO se rejeita H₀ (atenção: NUNCA se diz "provou que H₀ é verdadeira"!). Mantido n fixo, reduzir α (ficar mais exigente) AUMENTA β (reduz o poder)! Para reduzir α e β juntos, é preciso aumentar o tamanho amostral n.',
        pontosChave: [
          'α = P(Erro Tipo I) = P(rejeitar H₀ | H₀ verdadeira). β = P(Erro Tipo II) = P(não rejeitar H₀ | H₀ falsa).',
          'Regra prática: "p-valor baixo (≤ α), H₀ vai pro saco (rejeita H₀)!"',
          'Reduzir α sem aumentar n → AUMENTA β e DIMINUI o poder do teste (1 − β).',
        ],
      },
      {
        titulo: '5. Distribuições Discretas (Binomial, Poisson, Hipergeométrica)',
        conteudo:
          'Saiba escolher a distribuição em 5 segundos: (1) Bernoulli: 1 ensaio (0 ou 1), E(X) = p, Var(X) = p(1−p). (2) Binomial (n, p): n ensaios independentes COM reposição, E(X) = n·p, Var(X) = n·p·(1−p) (note: Var < Média!). (3) Poisson (λ): contagem de eventos raros por unidade contínua de tempo/área/volume; característica única: MÉDIA = VARIÂNCIA = λ! (4) Geométrica: número de tentativas até o 1º sucesso. (5) Hipergeométrica: amostragem SEM reposição de população finita (ensaios dependentes!).',
        pontosChave: [
          'Poisson: E(X) = Var(X) = λ! P(X = k) = (e⁻^λ · λᵏ) / k!.',
          'Binomial: E(X) = np | Var(X) = npq (sempre Var < Média, pois q < 1).',
          'Hipergeométrica = SEM reposição (ao contrário da Binomial, que exige independência/reposição!).',
        ],
      },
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
      {
        titulo: '4. Boxplot (Diagrama de Caixa) e Critério de Tukey para Outliers',
        conteudo:
          'O Boxplot resume cinco números (mínimo não discrepante, Q1, Mediana/Q2, Q3, máximo não discrepante). A altura da caixa corresponde à Amplitude Interquartílica (AIQ / IQR = Q3 − Q1), concentrando os 50% centrais dos dados! Pelo critério clássico de Tukey para detecção de outliers (valores atípicos): Limite Inferior = Q1 − 1,5 × IQR; Limite Superior = Q3 + 1,5 × IQR. Qualquer observação abaixo do limite inferior ou acima do limite superior é marcada como outlier (asterisco/círculo fora dos "bigodes"!). Atenção: os bigodes vão até o dado REAL mais extremo que ainda esteja dentro dos limites (não necessariamente até o próprio limite teórico!).',
        pontosChave: [
          'Caixa central do Boxplot: vai de Q1 (25%) até Q3 (75%) = 50% centrais dos dados.',
          'Outliers (Tukey): fora do intervalo [Q1 − 1,5·IQR ; Q3 + 1,5·IQR].',
          'A linha dentro da caixa representa a MEDIANA (Q2), e NÃO a média aritmética!',
        ],
      },
      {
        titulo: '5. Coeficiente de Assimetria de Pearson e Curtose (Achatamento)',
        conteudo:
          'Medidas de forma: Assimetria de Pearson (AS = [Média − Moda] / DP, ou 3·[Média − Mediana] / DP): se AS = 0 → simétrica; se AS > 0 → assimétrica positiva (à direita); se AS < 0 → assimétrica negativa (à esquerda). Curtose (grau de achatamento em relação à curva Normal!): (a) Mesocúrtica: curva padrão Normal (coeficiente de excesso = 0; curtose absoluta = 3; coeficiente percentílico de curtose K = 0,263); (b) Leptocúrtica: mais AFILADA/pontiaguda e caudas pesadas (excesso > 0; K < 0,263!); (c) Platicúrtica: mais ACHATADA (excesso < 0; K > 0,263!).',
        pontosChave: [
          'Curtose absoluta da Normal = 3 (excesso = 0 — Mesocúrtica).',
          'Leptocúrtica = mais pontuda (excesso > 0, caudas pesadas). Platicúrtica = mais achatada (excesso < 0).',
          'Coeficiente percentílico de curtose K = (Q3−Q1) / [2·(P90−P10)] — referência 0,263 (atenção ao sinal invertido!).',
        ],
      },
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
          'A probabilidade condicional exige mudança de espaço amostral: P(A | B) = P(A ∩ B) / P(B), com P(B) > 0. Daí decorre a regra do produto: P(A ∩ B) = P(A) · P(B | A). Para três eventos A, B e C, independência MÚTUA exige quatro igualdades: três pares (AB, AC, BC) E a trinca P(A ∩ B ∩ C) = P(A)·P(B)·P(C)! Atenção: independência dois a dois (par a par) NÃO garante independência mútua — há contraexemplos clássicos cobrados na PF!',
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
      {
        titulo: '4. Distribuição Normal (Regra Empírica 68-95-99,7) e Padronização Z',
        conteudo:
          'Para qualquer variável contínua X, a probabilidade em um ponto exato é sempre ZERO (P(X = c) = 0); portanto P(X ≤ c) = P(X < c)! Na Normal N(μ, σ²), a padronização Z = (X − μ) / σ transforma para N(0, 1). Memorize os intervalos simétricos em torno da média μ: μ ± 1σ ≈ 68,26% (~68%) | μ ± 2σ (ou 1,96σ) ≈ 95,44% (~95%) | μ ± 3σ ≈ 99,73%! Quantis obrigatórios para a PF: Z₀,₉₅ = 1,645 (unilateral 5% ou bilateral 10%) | Z₀,₉₇₅ = 1,96 (bilateral 5% — IC 95%!) | Z₀,₉₉₅ = 2,576 (bilateral 1%!).',
        pontosChave: [
          'Em variáveis contínuas: P(X = k) = 0 → sinais "<" e "≤" produzem exatamente a mesma probabilidade!',
          'Normal padrão Z: 1,645 (90% bilat. / 95% unilat.) | 1,96 (95% bilat.) | 2,58 (99% bilat.).',
          'Soma de duas Normais independentes: X+Y ~ N(μₓ+μᵧ, σₓ²+σᵧ²) [variâncias SEMPRE se somam, mesmo em X−Y!].',
        ],
      },
      {
        titulo: '5. Distribuição Exponencial (Falta de Memória) e Uniforme Contínua',
        conteudo:
          'A Distribuição Exponencial Exp(λ) modela o tempo de espera entre ocorrências de um processo de Poisson de taxa λ: E(X) = 1/λ e Var(X) = 1/λ² (logo DP = Média = 1/λ!). Sua propriedade exclusiva entre as contínuas é a FALTA DE MEMÓRIA: P(X > s + t | X > s) = P(X > t) (saber que o equipamento já durou 100h não muda a chance de durar mais 20h!). Já a Uniforme Contínua U(a, b) tem densidade constante f(x) = 1/(b−a), esperança E(X) = (a+b)/2 e variância Var(X) = (b−a)² / 12!',
        pontosChave: [
          'Exponencial: média = 1/λ, variância = 1/λ², DP = Média e SEM memória (única contínua!).',
          'Uniforme U(a, b): Média = (a+b)/2 | Variância = (b−a)² / 12.',
          'Se X ~ Exp(λ), a função de sobrevivência é P(X > x) = e^(−λx).',
        ],
      },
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
      {
        titulo: '4. Teorema Central do Limite (TCL), Erro Padrão e Intervalo de Confiança',
        conteudo:
          'Pelo Teorema Central do Limite (TCL), para amostras suficientemente grandes (n ≥ 30 na regra prática), a distribuição da média amostral X̄ aproxima-se de uma Normal N(μ, σ²/n), independentemente do formato da população! Logo, o Erro Padrão da média é EP = σ / √n: para cortar a margem de erro do IC PELA METADE, é preciso QUADRUPLICAR o tamanho da amostra (4×n!). Na correta interpretação de um IC de 95% [a, b]: NÃO significa que "a probabilidade de μ estar em [a, b] é 95%" (μ é fixo!); significa que, repetindo o processo de amostragem muitas vezes, 95% dos intervalos construídos conterão o verdadeiro parâmetro μ! Amostras maiores ou menor confiança → IC mais estreito!',
        pontosChave: [
          'Margem de erro = z · (σ / √n) → reduzir erro pela metade exige multiplicar n por 4!',
          'Aumentar confiança (95% → 99%) ALARGA o intervalo de confiança (perde precisão!).',
          'Amostragem probabilística (aleatória simples, estratificada, sistemática, conglomerados) × não probabilística (conveniência, cotas).',
        ],
      },
      {
        titulo: '5. Regressão Linear Simples (MQO), Correlação (r) e R²',
        conteudo:
          'No Método dos Mínimos Quadrados Ordinários (Ŷ = β̂₀ + β̂₁·X): (1) a reta estimada SEMPRE passa pelo ponto médio (X̄, Ȳ); (2) a soma dos resíduos é sempre ZERO (Σ eᵢ = 0); (3) o coeficiente de inclinação é β̂₁ = Cov(X,Y) / Var(X) = r · (s_Y / s_X); (4) o coeficiente de determinação na regressão simples é R² = r² (0 ≤ R² ≤ 1 — indica a fração da variância de Y explicada por X!). O coeficiente de correlação linear de Pearson r (−1 ≤ r ≤ +1) mede exclusivamente associação LINEAR: r = 0 NÃO garante independência (pode haver relação quadrática perfeita em parábola!). E correlação NÃO implica causalidade!',
        pontosChave: [
          'r = 0 significa ausência de relação LINEAR (mas pode existir forte relação não linear!).',
          'R² na regressão simples = r² (se r = −0,8, então R² = 0,64 = 64% explicado!).',
          'Mudar escala (ex.: metros para cm) altera β̂₁, mas NÃO altera o valor de r nem de R²!',
        ],
      },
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
      {
        titulo: '5. JOINs, Ordem Lógica de Execução SQL e WHERE vs. HAVING',
        conteudo:
          'A ordem LÓGICA de execução no SGBD difere da ordem escrita: (1) FROM/JOIN → (2) WHERE (filtra LINHAS antes de agrupar — não aceita funções agregadas!) → (3) GROUP BY → (4) HAVING (filtra GRUPOS já agregados — aceita COUNT/SUM/AVG!) → (5) SELECT (aliases!) → (6) DISTINCT → (7) ORDER BY → (8) LIMIT/OFFSET. Diferencie DELETE (DML — aceita WHERE, dispara triggers, gera log linha a linha, permite rollback) de TRUNCATE (DDL — apaga todas as linhas sem WHERE, em regra reseta auto-increment, mais rápido!) e DROP (apaga dados + estrutura da tabela!).',
        pontosChave: [
          'WHERE filtra linhas ANTES do agrupamento | HAVING filtra grupos DEPOIS do GROUP BY.',
          'COUNT(*) conta todas as linhas (inclusive NULLs) | COUNT(coluna) ignora valores NULL!',
          'Em SQL, NULL = NULL resulta em UNKNOWN (falso no WHERE!) — use sempre IS NULL ou IS NOT NULL.',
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
      {
        titulo: '4. Modelo OSI (7 Camadas) vs. TCP/IP (4 Camadas) e PDUs',
        conteudo:
          'Memorize as 7 camadas OSI de baixo para cima (mnemônico "F-E-R-T-S-A-P" ou de cima "APSTREF"): (1) Física — bits (hub, repetidor, cabo); (2) Enlace — quadros/frames (switch L2, endereço MAC de 48 bits, ARP!); (3) Rede — pacotes (roteador, IPv4/IPv6, ICMP, IPSec!); (4) Transporte — segmentos (TCP) ou datagramas (UDP), portas; (5) Sessão; (6) Apresentação (criptografia, compressão, codificação); (7) Aplicação — dados (HTTP, DNS, SMTP, FTP, SSH). No modelo TCP/IP clássico (4 camadas): Acesso à Rede (1+2), Internet (3), Transporte (4), Aplicação (5+6+7). Domínio de colisão é segmentado por switch (cada porta é um domínio!); domínio de broadcast é segmentado por roteador (ou VLAN)!',
        pontosChave: [
          'PDUs: Física = Bits | Enlace = Quadro (Frame) | Rede = Pacote | Transporte = Segmento (TCP) / Datagrama (UDP).',
          'Switch L2 separa domínio de colisão, mas NÃO separa broadcast. Roteador separa broadcast!',
          'IPv4 = 32 bits (4 octetos). IPv6 = 128 bits (8 blocos hexadecimais de 16 bits; sem broadcast — usa multicast!).',
        ],
      },
      {
        titulo: '5. Cálculo Rápido de Sub-redes CIDR e Endereços Privados (RFC 1918)',
        conteudo:
          'Fórmula de ouro para sub-redes IPv4 (/prefixo): bits de host h = 32 − prefixo. Total de IPs = 2ʰ. Hosts UTÉIS = 2ʰ − 2 (exclui endereço de rede — todos os bits de host em 0 — e endereço de broadcast — todos em 1!). Exemplo: /26 → h = 6 → 2⁶ = 64 IPs (62 hosts úteis; salto de 64 em 64: .0, .64, .128, .192!). Exemplo: /24 → 256 IPs (254 úteis). Faixas privadas não roteáveis na internet (RFC 1918): 10.0.0.0/8 | 172.16.0.0/12 (até 172.31.255.255!) | 192.168.0.0/16. Loopback = 127.0.0.0/8 (IPv6: ::1). APIPA (falha DHCP) = 169.254.0.0/16.',
        pontosChave: [
          '/24 = 254 úteis | /25 = 126 | /26 = 62 | /27 = 30 | /28 = 14 | /30 = 2 úteis (links ponto a ponto!).',
          'Faixa privada classe B: 172.16.0.0 até 172.31.255.255 (NÃO até 172.255.255.255!).',
          'IPv6 aboliu o broadcast e o NAT clássico como requisito, adotando Anycast, Unicast e Multicast.',
        ],
      },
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
      {
        titulo: '4. Estruturas de Dados, Mutabilidade e Slicing em Python',
        conteudo:
          'Distinga com exatidão os 4 tipos nativos Python: Listas [] (ordenadas, MUTÁVEIS, aceitam duplicatas); Tuplas () (ordenadas, IMUTÁVEIS — cuidado: tupla de 1 elemento exige vírgula: "(5,)"!); Conjuntos/Sets {} (NÃO ordenados, mutáveis, SEM duplicatas — operações de união "|", interseção "&", diferença "−"!); Dicionários {k: v} (pares chave-valor, chaves devem ser imutáveis/hashable!). No slicing lista[início:fim:passo], o índice "fim" é EXCLUSIVO! Exemplo: s = "POLICIA" → s[0:3] = "POL"; s[::-1] = "AICILOP" (inverte!). Atenção: "b = a" em listas copia apenas a REFERÊNCIA (alterar b altera a!); para cópia independente use "b = a.copy()" ou "a[:]"!',
        pontosChave: [
          'Mutáveis: list, dict, set. Imutáveis: int, float, str, tuple, frozenset.',
          'Slicing [start:stop:step]: stop é EXCLUSIVO! Índices negativos começam em −1 (último item).',
          'List comprehension: [x**2 for x in range(5) if x % 2 == 0] → [0, 4, 16].',
        ],
      },
      {
        titulo: '5. Manipulação de Dados com Pandas e Conceitos NumPy',
        conteudo:
          'No Pandas (DataFrames): diferencie ".loc" (seleção por RÓTULO/nome; intervalo inclusivo no final!) de ".iloc" (seleção por POSIÇÃO inteira; intervalo exclusivo no final, como no slicing Python!). Tratamento de valores ausentes (NaN): "df.isna()" / "df.dropna()" / "df.fillna(valor)". Agregação: "df.groupby(\'uf\')[\'valor\'].mean()". Lembre que operações em NumPy (ndarray homogêneo) são vetorizadas em C — muito mais rápidas que loops for puros em Python! Atenção à igualdade: "is" compara identidade de objeto na memória; "==" compara igualdade de valor!',
        pontosChave: [
          '.loc[0:2] = rótulo (INCLUI o 2!) | .iloc[0:2] = posição (EXCLUI o 2!).',
          '"is" compara identidade (id na memória); "==" compara valor!',
          'Pandas: merge() faz junção estilo SQL (inner, left, right, outer); concat() empilha linhas ou colunas.',
        ],
      },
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
      {
        titulo: '4. Algoritmos Simétricos vs. Assimétricos vs. Hash e ICP-Brasil',
        conteudo:
          'Classifique sem hesitar: (1) Simétricos (chave única secreta, ultra-rápidos — usados para cifrar grandes volumes de dados!): AES (128/192/256 bits — padrão atual!), ChaCha20, 3DES (legado/depreciado), DES (quebrado — 56 bits!). (2) Assimétricos (par pública/privada, lentos — usados para troca de chaves e assinatura digital!): RSA, ECC (Curvas Elípticas — chaves bem menores com segurança equivalente!), Diffie-Hellman (troca de chaves!), DSA/ECDSA. (3) Funções Hash (unidirecionais, saída fixa, efeito avalanche, resistentes à colisão — NÃO têm chave para "descriptografar"!): SHA-256, SHA-512, SHA-3 (seguros!); MD5 e SHA-1 (quebrados/colisões encontradas — não usar em segurança!). Na ICP-Brasil (MP 2.200-2/2001): AC Raiz = ITI; certificado X.509 emitido por AC, validado por AR; revogação via LCR (CRL) ou OCSP!',
        pontosChave: [
          'AES (simétrico) = dados. RSA/ECC (assimétrico) = troca de chaves + assinatura. SHA-256 (hash) = integridade!',
          'MD5 e SHA-1: vulneráveis a colisão (MD5 só serve para checksum legado não criptográfico!).',
          'Criptografia híbrida (TLS): usa assimétrica no handshake para trocar chave simétrica de sessão.',
        ],
      },
      {
        titulo: '5. Certificados Digitais (A1 vs. A3) e Cadeia de Confiança X.509',
        conteudo:
          'Diferenças práticas cobradas na PF: Certificado tipo A1 (gerado e armazenado em software/arquivo .pfx no computador — validade típica de 1 ano, pode ser copiado/backup). Certificado tipo A3 (gerado e armazenado em hardware criptográfico — token USB ou smartcard com chip — validade de até 3 anos/5 anos, chave privada NÃO exportável!). O certificado digital X.509 v3 contém a chave PÚBLICA do titular (NUNCA a privada!), dados de identificação, período de validade, emissor (AC) e assinatura da AC. O protocolo OCSP checa revogação em tempo real (mais leve que baixar a LCR inteira!).',
        pontosChave: [
          'Certificado digital X.509 contém a chave PÚBLICA do titular — jamais a chave privada!',
          'A1 = software (validade 1 ano) | A3 = hardware/token/smartcard (chave privada não exportável).',
          'Efeito avalanche no hash: mudar 1 único bit na entrada altera cerca de 50% dos bits do digest.',
        ],
      },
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
      {
        titulo: '4. As Três Formas Normais (1FN, 2FN, 3FN) e Dependência Funcional',
        conteudo:
          'Regra mnemônica imbatível (Kent): todo atributo não-chave deve depender da chave ("1FN"), da chave INTEIRA ("2FN") e SOMENTE da chave ("3FN")! Detalhando: (1) 1FN: proíbe atributos multivalorados e compostos (todos os valores devem ser atômicos/escalares!). (2) 2FN: já está na 1FN + elimina dependência funcional PARCIAL (quando atributo não-chave depende apenas de PARTE de uma chave primária composta! Logo, tabela com PK simples já está automaticamente na 2FN!). (3) 3FN: já está na 2FN + elimina dependência funcional TRANSITIVA (quando atributo não-chave depende de outro atributo não-chave: A → B → C!). BCNF (Forma Normal de Boyce-Codd): todo determinante deve ser uma superchave (chave candidata).',
        pontosChave: [
          '1FN = atomicidade. 2FN = sem dependência parcial (PK simples já satisfaz!). 3FN = sem dependência transitiva.',
          'Desnormalização controlada: usada em Data Warehouses (OLAP) para acelerar leituras agregadas.',
          'Chave estrangeira (FK) garante integridade referencial (pode ser NULL, salvo se NOT NULL!).',
        ],
      },
      {
        titulo: '5. Mapeamento ER → Relacional e Cardinalidade (1:1, 1:N, N:M)',
        conteudo:
          'Na transformação do Modelo Entidade-Relacionamento (MER) para tabelas relacionais: (a) Relacionamento 1:N (ex.: Departamento 1 : N Funcionário): a chave primária do lado "1" migra como chave estrangeira (FK) para o lado "N"! (b) Relacionamento N:M (ex.: Aluno N : M Disciplina): gera OBRIGATORIAMENTE uma nova tabela associativa contendo as chaves primárias das duas entidades como FKs (e formando PK composta!). (c) Atributo multivalorado: vira uma nova tabela separada! (d) Entidade fraca: não tem existência própria sem a entidade forte; sua PK é formada pela PK da entidade forte + discriminador parcial.',
        pontosChave: [
          '1:N → FK fica sempre no lado "N" (muitos).',
          'N:M → cria obrigatoriamente uma tabela associativa intermediária!',
          'Integridade de entidade: nenhum componente da Chave Primária (PK) pode assumir valor NULL!',
        ],
      },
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
      {
        titulo: '5. Subqueries, UNION vs. UNION ALL e Transações Distribuídas (NoSQL/CAP)',
        conteudo:
          'UNION remove linhas duplicadas (mais custoso — ordena/compara!) enquanto UNION ALL preserva todas as linhas inclusive duplicatas (muito mais rápido!). Em sistemas distribuídos / NoSQL, o Teorema CAP (Brewer) afirma que sob uma Partição de rede (P), um sistema só pode garantir Consistência forte (C) OU Disponibilidade total (A), nunca ambas ao mesmo tempo (CP vs. AP!). Classificação dos bancos NoSQL: Chave-Valor (Redis), Documentos (MongoDB), Família de Colunas (Cassandra), Grafos (Neo4j — ideal para análise de redes criminosas/vínculos na PF!).',
        pontosChave: [
          'UNION = deduplica (mais lento). UNION ALL = mantém duplicatas (mais rápido).',
          'Teorema CAP: diante de falha de partição (P), escolhe-se Consistência (CP) ou Disponibilidade (AP).',
          'NoSQL orientado a Grafos (ex.: Neo4j) é excelente para rastrear vínculos e lavagem de dinheiro.',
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
        titulo: '4. OWASP Top 10: SQL Injection, XSS, CSRF, SSRF e Controles',
        conteudo:
          'Principais vulnerabilidades web cobradas em PF/PC-TO: (1) SQL Injection (injeção de comandos SQL via entrada não sanitizada — defesa principal: Prepared Statements / consultas parametrizadas, e NÃO apenas filtro blacklist!). (2) XSS (Cross-Site Scripting — injeta script JS no navegador da vítima; divide-se em Refletido, Armazenado e DOM-based; defesa: encoding/escaping de saída + CSP!). (3) CSRF (Cross-Site Request Forgery — força navegador autenticado a enviar requisição indesejada usando cookies automáticos; defesa: token anti-CSRF + cookie SameSite!). (4) Broken Access Control (IDOR — mudar ?id=10 para ?id=11 e ler dado alheio!). (5) SSRF (força o servidor a fazer requisições internas para metadados de nuvem/intranet!).',
        pontosChave: [
          'SQL Injection → defesa ouro: Prepared Statements / Queries Parametrizadas!',
          'XSS = ataca o navegador da vítima com JS malicioso (roubo de sessão/cookie sem HttpOnly!).',
          'CSRF = explora envio automático de cookies pelo navegador; defesa: SameSite + CSRF token.',
        ],
      },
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
      {
        titulo: '4. Machine Learning: Supervisionado vs. Não Supervisionado e Métricas',
        conteudo:
          'Classificação clássica: Supervisionado (dados rotulados! → Classificação [saída categórica: fraude/não fraude] e Regressão [saída numérica contínua: valor do imóvel]). Não Supervisionado (SEM rótulos! → Clustering/Agrupamento [ex.: K-Means], Redução de dimensionalidade [PCA], Regras de associação [Apriori]). Por Reforço (agente + ambiente + recompensas). Armadilha de treino: Overfitting (alta variância — decora ruído do treino, ótimo no treino e ruim no teste; combate: regularização L1/L2, dropout, mais dados, cross-validation!) vs. Underfitting (alto viés — modelo simples demais, ruim em ambos!). Em dados desbalanceados (ex.: 1% fraude!), NUNCA confie apenas na Acurácia! Use Precisão = VP/(VP+FP), Recall/Sensibilidade = VP/(VP+FN) e F1-Score (média harmônica de Precisão e Recall!).',
        pontosChave: [
          'Dados desbalanceados: Acurácia engana! Prefira Recall, Precisão, F1-Score e AUC-ROC.',
          'Overfitting = ótimo no treino, péssimo no teste (alta variância).',
          'K-Means = não supervisionado (clustering). KNN / Random Forest / SVM / Árvore de Decisão = supervisionados.',
        ],
      },
      {
        titulo: '5. Big Data (5 Vs), Data Warehouse vs. Data Lake e Ágil (Scrum)',
        conteudo:
          'Os 5 Vs do Big Data: Volume, Velocidade, Variedade, Veracidade e Valor. Diferencie Data Warehouse (dados estruturados, schema-on-write, ETL, voltado a BI/OLAP — esquema estrela/floco de neve com tabela Fato e tabelas Dimensão!) de Data Lake (dados brutos — estruturados, semi e não estruturados, schema-on-read, ELT, ideal para IA/ciência de dados!). No Scrum (framework ágil): 3 papéis (Product Owner [maximiza valor/backlog], Scrum Master [remove impedimentos/facilitador] e Developers); 5 eventos (Sprint [≤1 mês], Sprint Planning, Daily Scrum [15 min!], Sprint Review e Sprint Retrospective); 3 artefatos (Product Backlog, Sprint Backlog e Incremento).',
        pontosChave: [
          'DW = schema-on-write (ETL, estruturado). Data Lake = schema-on-read (ELT, dados brutos variados).',
          'Scrum: PO gerencia o Backlog (não o Scrum Master!). Daily = máximo 15 minutos!',
          'OLTP (transacional, normalizado, escrita rápida) × OLAP (analítico, desnormalizado, leitura agregada).',
        ],
      },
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
      {
        titulo: '4. Computação Forense: Ordem de Volatilidade (RFC 3227) e Cadeia de Custódia Digital',
        conteudo:
          'Na perícia criminal cibernética (art. 158-A a 158-F CPP c/c RFC 3227), a coleta de evidências digitais deve seguir rigorosamente a ORDEM DE VOLATILIDADE (do mais volátil — que some primeiro ao desligar! — ao menos volátil): (1) Registradores e cache da CPU; (2) Memória RAM, tabela ARP, conexões de rede abertas e processos em execução; (3) Sistemas de arquivos temporários e memória de troca (swap); (4) Discos rígidos (HD/SSD); (5) Logs remotos e monitoramento; (6) Mídias de backup/fitas/CDs (menos volátil!). A imagem forense bit a bit (cópia fiel inclusive de áreas não alocadas/slack space!) deve ser gerada usando bloqueador de escrita (write blocker) e autenticada por função HASH criptográfica (SHA-256 — registrar hash antes e depois para provar inalterabilidade!).',
        pontosChave: [
          'Coleta do MAIS volátil ao MENOS volátil: CPU/Cache → RAM/Rede → Disco → Backup/Fitas!',
          'Write blocker (bloqueador de escrita): impede alteração acidental na mídia original durante perícia.',
          'Análise forense NUNCA deve ser feita diretamente na evidência original — sempre na cópia/imagem verificada por hash!',
        ],
      },
      {
        titulo: '5. Governança de TI (COBIT 2019 e ITIL 4) + Engenharia de Requisitos/Riscos',
        conteudo:
          'Diferença essencial de governança: COBIT 2019 separa claramente Governança (EDM — Avaliar, Dirigir e Monitorar: alta direção/conselho!) de Gestão (APO, BAI, DSS, MEA — Alinhar, Construir, Entregar e Monitorar: gerência operacional!). ITIL 4 foca no gerenciamento de serviços de TI (Sistema de Valor de Serviço — SVS; Cadeia de Valor de Serviço; 4 dimensões), diferenciando Incidente (interrupção não planejada — foco em restaurar rápido!) de Problema (causa raiz de um ou mais incidentes!). Em auditoria de sistemas, lembre a segregação de funções (quem desenvolve NÃO promove para produção nem audita o próprio código!) e a diferença entre risco inerente (antes dos controles) e risco residual (após os controles!).',
        pontosChave: [
          'COBIT: Governança = EDM (Avaliar, Dirigir, Monitorar) | Gestão = APO, BAI, DSS, MEA.',
          'ITIL: Incidente = restaura serviço rápido | Problema = investiga causa raiz | Mudança = controla alterações.',
          'Gaiola de Faraday: bolsa/sala blindada usada na apreensão de smartphones para impedir wipe remoto via rede/Wi-Fi/celular!',
        ],
      },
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
