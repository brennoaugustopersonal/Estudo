import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'dir-tributario';

export const MODULO_TRIBUTARIO_FINANCEIRO: ModuloDisciplinaTeoria = {
  id: 'tributario-financeiro',
  nome: 'Direito Tributário, Financeiro e Orçamento Público',
  sigla: 'TRIB-FIN',
  concursosAlvo: ['pf-agente'],
  descricao:
    'Tributos e limites ao poder de tributar, crédito tributário já com a LC 236/2026, orçamento público e Lei de Responsabilidade Fiscal.',
  topicos: [
    aula({
      id: 'trib-especies-limitacoes',
      titulo: 'Tributos: Conceito, Espécies, Competência e Limitações Constitucionais',
      subtitulo: 'Imposto, taxa, contribuições, legalidade, anterioridade, imunidades e reforma tributária',
      disciplina,
      base: [
        'Art. 3º do CTN: prestação pecuniária compulsória, em moeda, que não seja sanção de ato ilícito, instituída em lei e cobrada por atividade vinculada',
        'Arts. 145 a 149-A da CF: espécies tributárias e quem pode criar cada uma',
        'Art. 150 da CF: legalidade, isonomia, irretroatividade, anterioridade, vedação ao confisco e imunidades',
        'EC 132/2023: IBS, CBS e Imposto Seletivo, com transição até 2033',
      ],
      resumo:
        'Tributo não é punição: multa não é tributo, mas a renda de atividade ilícita pode ser tributada. Imposto não depende de contraprestação; taxa depende de poder de polícia ou de serviço específico e divisível. As exceções à anterioridade são o que mais cai, seguidas da diferença entre imunidade (Constituição) e isenção (lei).',
      secoes: [
        [
          'Espécies tributárias',
          'Impostos: fato gerador independe de atividade estatal. Taxas: exercício regular do poder de polícia ou uso, efetivo ou potencial, de serviço público específico e divisível; não podem ter base de cálculo própria de imposto. Contribuição de melhoria: valorização de imóvel por obra pública, limitada ao custo total da obra e à valorização individual. Empréstimo compulsório: só a União, por lei complementar, para calamidade, guerra externa ou investimento urgente de relevante interesse nacional; a receita fica vinculada. Contribuições especiais: sociais, de intervenção no domínio econômico, de categorias profissionais e para iluminação pública.',
          ['Iluminação pública não pode ser custeada por taxa (Súmula Vinculante 41).', 'A coleta de lixo domiciliar pode ser cobrada por taxa (Súmula Vinculante 19).', 'Tarifa ou preço público não é tributo: decorre de contrato.'],
        ],
        [
          'Quem cobra o quê',
          'União: importação, exportação, renda, IPI, IOF, ITR, grandes fortunas, Imposto Seletivo, impostos extraordinários de guerra e residuais. Estados e Distrito Federal: ITCMD, ICMS e IPVA. Municípios e Distrito Federal: IPTU, ITBI e ISS. A reforma cria o IBS, partilhado entre Estados, Distrito Federal e Municípios, e a CBS, da União. ICMS e ISS diminuem aos poucos entre 2029 e 2032 e acabam em 2033. A competência tributária é indelegável; a capacidade de arrecadar e fiscalizar pode ser passada a outra pessoa de direito público.',
          ['ITBI é entre vivos e oneroso (Município); ITCMD é causa mortis ou doação (Estado).', 'O não exercício da competência não a transfere a outro ente.'],
        ],
        [
          'Legalidade e anterioridade',
          'Só lei cria ou aumenta tributo, reduz, extingue, define fato gerador, base de cálculo e penalidade. Não dependem de lei a mudança do prazo de recolhimento (Súmula Vinculante 50) e a atualização monetária da base pelo índice oficial. O Executivo pode alterar, nos limites da lei, alíquotas de II, IE, IPI e IOF. Anterioridade do exercício: não cobrar no mesmo ano da publicação. Anterioridade nonagesimal: esperar 90 dias. As duas se somam.',
          ['Fora das duas esperas: II, IE, IOF, empréstimo compulsório de calamidade ou guerra e imposto extraordinário de guerra.', 'Só respeitam os 90 dias: IPI e contribuições para a seguridade social.', 'Só respeitam o ano: imposto de renda e a base de cálculo do IPVA e do IPTU.'],
        ],
        [
          'Imunidades e isenção',
          'Imunidade está na Constituição e impede a criação do tributo. As do art. 150, VI, valem para impostos: imunidade recíproca entre os entes; entidades religiosas e templos, com suas organizações assistenciais e beneficentes; partidos, sindicatos de trabalhadores e instituições de educação e assistência sem fins lucrativos; livros, jornais, periódicos e o papel; e fonogramas e videofonogramas musicais brasileiros. Isenção vem da lei e exclui o crédito de um tributo que poderia ser cobrado.',
          ['O livro eletrônico e o leitor dedicado são imunes (Súmula Vinculante 57).', 'Imóvel alugado de entidade imune continua imune se a renda for para a atividade essencial (Súmula Vinculante 52).', 'A imunidade de templo não alcança taxas.'],
        ],
        [
          'Princípios que a banca mistura',
          'Isonomia: tratar igualmente quem está em situação equivalente. Capacidade contributiva: impostos pessoais e graduados sempre que possível. Não confisco: vale também para multa. Irretroatividade: a lei não alcança fato anterior; a exceção benéfica existe só para penalidade não definitivamente julgada e para lei interpretativa. Uniformidade geográfica: a União não cria tributo desigual entre Estados, salvo incentivo regional. Desde a EC 132, o sistema observa simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente.',
          ['Lei que reduz multa retroage; lei que reduz tributo, não.'],
        ],
      ],
      tabela: {
        titulo: 'Anterioridade: quem espera o quê',
        colunas: ['Tributo', 'Espera o ano seguinte', 'Espera 90 dias'],
        linhas: [
          ['Regra geral', 'Sim', 'Sim'],
          ['II, IE e IOF', 'Não', 'Não'],
          ['IPI', 'Não', 'Sim'],
          ['Imposto de renda', 'Sim', 'Não'],
          ['Base de cálculo de IPVA e IPTU', 'Sim', 'Não'],
          ['Contribuições da seguridade social', 'Não', 'Sim'],
        ],
      },
      mnemonicos: [
        ['PIU', 'Predial (IPTU), Inter vivos (ITBI) e serviços da Urbe (ISS)', 'Impostos municipais.'],
        ['I2 O2: II e IE, IOF', 'Importação, exportação e operações financeiras não esperam nada', 'Impostos que regulam a economia precisam de resposta imediata.'],
      ],
      dicas: [
        'Multa por infração: não é tributo. Imposto de renda sobre lucro do crime: pode ser cobrado (pecunia non olet).',
        'Segurança pública não é divisível: taxa de segurança é inconstitucional.',
      ],
      pegadinhas: [
        ['A taxa pode ser cobrada pelo uso potencial do serviço.', 'Exigir uso efetivo em todo caso.'],
        ['Imunidade está na Constituição.', 'Chamar de isenção a imunidade dos templos, ou o contrário.'],
        ['Mudar o vencimento não exige lei nem espera.', 'Aplicar anterioridade à data de pagamento.'],
      ],
      armadilha: 'O IPI não espera o ano seguinte, mas espera 90 dias; o imposto de renda faz o contrário. É a troca preferida das bancas.',
      exemplo: {
        titulo: 'Aumento publicado em 20 de novembro',
        cenario: 'Lei publicada em 20 de novembro aumenta IOF, IPI e a alíquota do IPVA. Quando cada um pode ser cobrado?',
        passos: [
          'IOF: sem espera, logo na vigência da lei.',
          'IPI: 90 dias depois, em fevereiro.',
          'Alíquota do IPVA: espera o ano e os 90 dias. A exceção só vale para a base de cálculo.',
        ],
        conclusao: 'IOF já; IPI e IPVA depois de completados 90 dias, em fevereiro do ano seguinte.',
      },
      quiz: [
        ['Espera somente os 90 dias, e não o exercício seguinte:', ['Imposto de renda', 'IPI', 'IOF', 'IPTU'], 1, 'Art. 150, § 1º, da CF.'],
        ['Serviço de iluminação pública é custeado por:', ['Taxa', 'Tarifa', 'Contribuição', 'Imposto vinculado'], 2, 'Art. 149-A da CF e Súmula Vinculante 41.'],
      ],
    }),
    aula({
      id: 'trib-obrigacao-credito-ctn',
      titulo: 'Obrigação, Lançamento e Crédito Tributário (com a LC 236/2026)',
      subtitulo: 'Fato gerador, responsabilidade, lançamento, suspensão, extinção, exclusão, prescrição e decadência',
      disciplina,
      base: [
        'Arts. 113 a 138 do CTN: obrigação principal e acessória, sujeitos, responsabilidade e denúncia espontânea',
        'Arts. 139 a 150: crédito e lançamento',
        'Arts. 151, 156 e 175: suspensão, extinção e exclusão do crédito',
        'LC 236, de 4/9/2026: limites de multa, novas causas de suspensão e extinção e normas gerais do processo administrativo fiscal',
      ],
      resumo:
        'O fato gerador faz nascer a obrigação; o lançamento constitui o crédito. Decadência corre antes do lançamento; prescrição, depois da constituição definitiva; ambas em 5 anos. Decore três listas: o que suspende, o que extingue e o que exclui. A LC 236/2026 aumentou as duas primeiras e limitou as multas.',
      secoes: [
        [
          'Obrigação tributária',
          'Principal: pagar tributo ou penalidade pecuniária. Acessória: fazer ou não fazer no interesse da arrecadação ou da fiscalização, como emitir nota; se descumprida, converte-se em principal quanto à multa. Sujeito passivo: contribuinte tem relação pessoal e direta com o fato gerador; responsável é indicado pela lei. Contratos entre particulares não valem contra o Fisco para mudar o sujeito passivo. A capacidade tributária independe da capacidade civil. A solidariedade tributária não tem benefício de ordem.',
          ['A acessória não depende da principal: imune e isento também emitem documentos.', 'Cláusula que joga o IPTU para o inquilino não vale perante o Município.'],
        ],
        [
          'Responsabilidade e denúncia espontânea',
          'Quem compra o imóvel responde pelos tributos dele, salvo prova de quitação no título; na hasta pública, a dívida fica no preço. Os sucessores respondem até o limite da herança. Diretor ou gerente responde pessoalmente quando age com excesso de poderes ou infração de lei; o simples inadimplemento não basta (Súmula 430 do STJ), e a dissolução irregular se presume quando a empresa some do endereço (Súmula 435). A denúncia espontânea, com pagamento, exclui a multa, inclusive a de mora, se feita antes de qualquer fiscalização.',
          ['A LC 236/2026 escreveu no art. 138 que a multa de mora também é afastada.', 'Quem declara e não paga não tem denúncia espontânea (Súmula 360 do STJ).'],
        ],
        [
          'Lançamento',
          'Atividade privativa da autoridade administrativa, vinculada e obrigatória. Rege-se pela lei da data do fato gerador. De ofício: o Fisco faz tudo, como no IPTU e no IPVA. Por declaração: o contribuinte informa e o Fisco calcula. Por homologação: o contribuinte apura e paga antes, e o Fisco confere, como no ICMS e no imposto de renda; passados 5 anos do fato gerador sem manifestação, há homologação tácita, salvo dolo, fraude ou simulação.',
          ['A declaração do contribuinte já constitui o crédito (Súmula 436 do STJ).', 'Multa limitada, pela LC 236/2026, a 75% do tributo, 100% com fraude dolosa e 150% em reincidência, exceto multas isoladas.'],
        ],
        [
          'Suspensão, extinção e exclusão',
          'Suspendem a cobrança: moratória, depósito integral, recursos administrativos, liminar em mandado de segurança, tutela em outra ação, parcelamento e, desde a LC 236/2026, arbitragem tributária instituída, transação aceita, acordo de mediação e aceitação de seguro garantia ou fiança bancária em execução fiscal. Extinguem: pagamento, compensação, transação, remissão, prescrição, decadência, conversão do depósito em renda, homologação, consignação, decisão administrativa ou judicial definitiva, dação de imóvel e, agora, sentença arbitral favorável e cumprimento de acordo de mediação. Excluem: isenção (tributo) e anistia (multa).',
          ['Só o depósito integral e em dinheiro suspende (Súmula 112 do STJ).', 'Remissão perdoa a dívida e extingue; anistia perdoa a infração e exclui.'],
        ],
        [
          'Prescrição, decadência e garantias',
          'Decadência: 5 anos para lançar, contados do primeiro dia do exercício seguinte àquele em que podia ser lançado; no lançamento por homologação com pagamento, do fato gerador. Prescrição: 5 anos para cobrar, contados da constituição definitiva. Interrompem a prescrição o despacho que ordena a citação, o protesto da certidão de dívida ativa, atos de reconhecimento do débito e as novas hipóteses de 2026, como mediação e arbitragem. A dívida ativa regularmente inscrita tem presunção relativa de certeza e liquidez.',
          ['Só lei complementar trata de prescrição e decadência tributárias (Súmula Vinculante 8).', 'Certidão positiva com efeito de negativa: crédito não vencido, garantido por penhora ou suspenso.'],
        ],
      ],
      tabela: {
        titulo: 'Remissão, anistia e isenção',
        colunas: ['Figura', 'Atinge', 'Efeito', 'Quando'],
        linhas: [
          ['Isenção', 'Tributo', 'Exclui o crédito', 'Antes do lançamento'],
          ['Anistia', 'Multa', 'Exclui o crédito', 'Infração anterior à lei'],
          ['Remissão', 'Tributo e multa já lançados', 'Extingue o crédito', 'Depois do lançamento'],
          ['Imunidade', 'Competência', 'Impede a tributação', 'Está na Constituição'],
        ],
      },
      mnemonicos: [
        ['MO DE RE CO CO PA', 'MOratória, DEpósito, REcursos, COncessão de liminar, COncessão de tutela, PArcelamento', 'Lista clássica da suspensão; some as quatro hipóteses da LC 236/2026.'],
        ['ANIS e ISEN excluem', 'Anistia e isenção', 'São as duas únicas causas de exclusão. O resto suspende ou extingue.'],
      ],
      dicas: [
        'Antes do lançamento, decadência; depois da constituição definitiva, prescrição.',
        'Edital anterior a setembro de 2026 não cobra as hipóteses incluídas pela LC 236.',
      ],
      pegadinhas: [
        ['O parcelamento suspende a exigibilidade.', 'Dizer que extingue o crédito.'],
        ['O lançamento usa a lei vigente na data do fato gerador, mesmo que já revogada.', 'Aplicar a lei da data do lançamento.'],
        ['A obrigação acessória existe mesmo sem tributo a pagar.', 'Dispensar o isento dos deveres de documentação.'],
      ],
      armadilha: 'Transação aceita suspende a exigibilidade; transação cumprida extingue o crédito. Com a LC 236/2026 a palavra aparece nas duas listas.',
      exemplo: {
        titulo: 'Fato gerador em 2021',
        cenario: 'Tributo com lançamento de ofício, fato gerador em maio de 2021. O auto é lavrado em fevereiro de 2027.',
        passos: [
          'Podia ser lançado em 2021.',
          'O prazo começa em 1º de janeiro de 2022.',
          'Cinco anos terminam no fim de 2026.',
          'Em fevereiro de 2027 o direito já caducou.',
        ],
        conclusao: 'Houve decadência: o crédito está extinto e não pode mais ser constituído.',
      },
      quiz: [
        ['Excluem o crédito tributário:', ['Moratória e parcelamento', 'Isenção e anistia', 'Remissão e transação', 'Pagamento e compensação'], 1, 'Art. 175 do CTN.'],
        ['O lançamento é atividade:', ['Discricionária', 'Vinculada e obrigatória', 'Delegável ao contribuinte', 'Judicial'], 1, 'Art. 142 do CTN.'],
      ],
    }),
    aula({
      id: 'fin-orcamento-publico-lrf',
      titulo: 'Orçamento Público e Lei de Responsabilidade Fiscal',
      subtitulo: 'PPA, LDO, LOA, princípios, receitas, despesas, créditos adicionais e limites da LRF',
      disciplina,
      base: [
        'Arts. 165 a 169 da CF: leis orçamentárias, emendas, vedações e despesa com pessoal',
        'Lei 4.320/1964: classificação, estágios e créditos adicionais',
        'LC 101/2000 (LRF): metas, renúncia de receita, pessoal, endividamento e transparência',
      ],
      resumo:
        'PPA planeja quatro anos; LDO escolhe metas e orienta; LOA estima receita e fixa despesa. As três são de iniciativa do Executivo. A despesa passa por empenho, liquidação e pagamento, nessa ordem. Na LRF, decore os limites de pessoal e o que acontece quando são ultrapassados.',
      secoes: [
        [
          'PPA, LDO e LOA',
          'O plano plurianual traz diretrizes, objetivos e metas para as despesas de capital e as decorrentes delas e para os programas de duração continuada; vale do segundo ano de um mandato ao primeiro do seguinte. A LDO fixa metas e prioridades, orienta a LOA, trata de mudanças na legislação tributária e da política das agências de fomento. A LOA contém o orçamento fiscal, o de investimento das estatais e o da seguridade social. Na União, os prazos de envio são 31 de agosto para PPA e LOA e 15 de abril para LDO.',
          ['A sessão legislativa não é interrompida sem a aprovação do projeto de LDO.', 'Investimento que ultrapasse um exercício precisa estar no PPA ou em lei que autorize a inclusão.'],
        ],
        [
          'Princípios orçamentários',
          'Unidade: um só orçamento por ente. Universalidade: todas as receitas e despesas. Anualidade: vale para o exercício, que coincide com o ano civil. Exclusividade: nada estranho à previsão da receita e à fixação da despesa, exceto autorização para crédito suplementar e operação de crédito. Orçamento bruto: valores sem deduções. Não afetação: receita de impostos não se vincula, salvo exceções como saúde, ensino e administração tributária. Especificação, publicidade e equilíbrio completam a lista.',
          ['Princípio da não afetação fala em impostos, e não em todos os tributos.', 'Crédito especial não está na exceção da exclusividade.'],
        ],
        [
          'Receita e despesa',
          'Receitas correntes: tributária, de contribuições, patrimonial, agropecuária, industrial, de serviços e transferências correntes. De capital: operações de crédito, alienação de bens, amortização de empréstimos concedidos e transferências de capital. Estágios da receita: previsão, lançamento, arrecadação e recolhimento. Estágios da despesa: empenho, que cria a obrigação de pagamento; liquidação, que confere o direito do credor; e pagamento. É proibida despesa sem prévio empenho. Restos a pagar são despesas empenhadas e não pagas até 31 de dezembro.',
          ['Pertencem ao exercício as receitas arrecadadas e as despesas empenhadas.', 'Restos processados já foram liquidados; não processados, ainda não.'],
        ],
        [
          'Créditos adicionais e emendas',
          'Suplementar reforça dotação que já existe; especial cria dotação para despesa sem previsão específica; extraordinário atende despesa imprevisível e urgente, como guerra, comoção interna ou calamidade. Os dois primeiros dependem de lei e de fonte de recursos; o extraordinário abre-se por medida provisória, na União. Especial e extraordinário autorizados nos últimos quatro meses podem ser reabertos no ano seguinte pelo saldo.',
          ['O suplementar pode vir autorizado na própria LOA.', 'A abertura do extraordinário não exige indicação da fonte.'],
        ],
        [
          'Lei de Responsabilidade Fiscal',
          'Limite de pessoal sobre a receita corrente líquida: União 50%, Estados e Municípios 60%. Na União: Legislativo com Tribunal de Contas 2,5%, Judiciário 6%, Executivo 40,9% e Ministério Público 0,6%. Nos Estados: 3%, 6%, 49% e 2%. Nos Municípios: Legislativo 6% e Executivo 54%. Em 95% do limite, vêm as proibições: aumento, criação de cargo, contratação e hora extra, com exceções. Ultrapassado o limite, o excesso é eliminado em dois quadrimestres, pelo menos um terço no primeiro. Nos últimos dois quadrimestres do mandato, é proibido contrair despesa que não possa ser paga nele sem deixar caixa.',
          ['É nulo o aumento de despesa com pessoal nos 180 dias finais do mandato.', 'Verificado risco às metas ao fim do bimestre, limita-se empenho nos 30 dias seguintes.', 'Renúncia de receita exige estimativa de impacto no exercício e nos dois seguintes.'],
        ],
      ],
      tabela: {
        titulo: 'Créditos adicionais',
        colunas: ['Tipo', 'Finalidade', 'Autorização', 'Fonte de recursos'],
        linhas: [
          ['Suplementar', 'Reforçar dotação', 'Lei, que pode ser a própria LOA', 'Exigida'],
          ['Especial', 'Despesa sem dotação', 'Lei específica', 'Exigida'],
          ['Extraordinário', 'Urgente e imprevisível', 'Medida provisória ou decreto', 'Dispensada'],
        ],
      },
      mnemonicos: [
        ['ELP', 'Empenho, Liquidação e Pagamento', 'Ordem dos estágios da despesa.'],
        ['PLAR', 'Previsão, Lançamento, Arrecadação e Recolhimento', 'Estágios da receita.'],
        ['DOM x MP', 'PPA: Diretrizes, Objetivos e Metas; LDO: Metas e Prioridades', 'Diferencia o conteúdo das duas leis.'],
      ],
      dicas: [
        'LDO é a que fala em metas e prioridades e em alterações na legislação tributária.',
        'A soma dos limites da União dá 50%: 2,5 + 6 + 40,9 + 0,6.',
      ],
      pegadinhas: [
        ['Empenho vem antes da liquidação.', 'Dizer que a liquidação cria a obrigação de pagamento.'],
        ['Crédito especial precisa de lei específica.', 'Permitir a autorização dele na LOA.'],
        ['A vedação de vincular alcança impostos.', 'Estendê-la às taxas.'],
      ],
      armadilha: 'Limite prudencial (95%) gera proibições; o de alerta (90%) gera só aviso do Tribunal de Contas; o máximo (100%) obriga a cortar.',
      exemplo: {
        titulo: 'Município no limite',
        cenario: 'O Executivo municipal gasta 52% da receita corrente líquida com pessoal e quer criar cargos.',
        passos: [
          'Limite do Executivo municipal: 54%.',
          '95% de 54% são 51,3%.',
          '52% passa do limite prudencial, mas não do máximo.',
        ],
        conclusao: 'A criação de cargos está vedada, embora o Município ainda não precise eliminar excesso.',
      },
      quiz: [
        ['Compete à LDO:', ['Fixar a despesa do ano', 'Estabelecer metas e prioridades', 'Planejar quatro anos', 'Abrir créditos extraordinários'], 1, 'Art. 165, § 2º, da CF.'],
        ['O segundo estágio da despesa é:', ['Empenho', 'Liquidação', 'Pagamento', 'Previsão'], 1, 'Empenho, liquidação e pagamento.'],
      ],
    }),
  ],
};
