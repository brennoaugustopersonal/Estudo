import { ArtigoLeiSeca, DiplomaLegal } from '../types/autonomy';

/**
 * Novos diplomas legais adicionados ao Vade Mecum de Lei Seca:
 * 1) Leis da Polícia Civil do Tocantins (Leis 3.461/2019, 4.653/2025 e 14.735/2023), em texto literal
 * 2) Licitações e Improbidade Administrativa (Lei 14.133/2021 e Lei 8.429/92 pós-Lei 14.230/2021)
 */
export const DIPLOMAS_LEI_SECA_NOVOS: DiplomaLegal[] = [
  {
    id: 'legislacao-estadual-to',
    sigla: 'Leis TO / PC-TO',
    titulo: 'Leis da Polícia Civil do Tocantins',
    numeroNorma: 'Leis TO nº 3.461/2019 e 4.653/2025, Lei nº 14.735/2023 e ADCT, art. 13',
    esfera: 'ESTADUAL_TO',
    ultimaAtualizacao: 'Texto conferido na Assembleia Legislativa do Tocantins e na Câmara dos Deputados',
    resumoEstrategico:
      'Os artigos que mais rendem questão nas três leis do edital da PC-TO e o artigo que criou o Estado. O estatuto completo, com os 263 artigos, está na lista de leis como “Estatuto da PC-TO”.',
    concursosAlvo: ['pcto-investigador'],
    artigos: [
      {
        id: 'to-lei-4653-unificacao',
        numero: 'Lei TO nº 4.653/2025, art. 2º',
        epigrafe: 'Extinção dos cargos de agente e escrivão',
        texto:
          'Ficam extintos os cargos de agente de polícia e escrivão de polícia, previstos na Lei Estadual nº 3.461 de 25 de abril de 2019. § 1º Os atuais ocupantes dos cargos extintos, nos termos do caput, serão aproveitados no cargo de oficial investigador de polícia, mantidas as respectivas classes e referências. § 2º Os policiais civis aposentados e seus respectivos pensionistas, vinculados aos cargos extintos referidos no caput, terão preservados os seus direitos previdenciários, assegurada a paridade com o cargo de oficial investigador de polícia. § 3º Para os fins do disposto no § 2º, os policiais civis aposentados terão a nomenclatura de seus cargos renomeados para oficial investigador de polícia.',
        grifos: [
          {
            trecho: 'serão aproveitados no cargo de oficial investigador de polícia',
            tipo: 'PEGADINHA',
            nota: 'O servidor não é exonerado nem faz novo concurso: é aproveitado, com a mesma classe e referência.',
          },
          {
            trecho: 'agente de polícia e escrivão de polícia',
            tipo: 'EXCECAO',
            nota: 'Só esses dois cargos foram extintos aqui. Papiloscopista, agente de necrotomia e perito oficial continuam no art. 2º do estatuto.',
          },
        ],
        lacunas: ['extintos', 'oficial investigador de polícia', 'classes e referências', 'paridade'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Oficial investigador de polícia (Lei 4.653/2025)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei TO nº 4.653/2025',
      },
      {
        id: 'to-lei-4653-formacao',
        numero: 'Lei TO nº 4.653/2025, art. 7º',
        epigrafe: 'Curso de formação para quem foi aproveitado',
        texto:
          'O exercício integral das atribuições do cargo de oficial investigador de polícia pelos servidores aproveitados nos termos do § 1º do art. 2º fica condicionado à realização de curso de formação, a ser realizado pelo Estado. Parágrafo único. O curso de formação de que trata o caput será ofertado após 3 (três) anos, contados da data de publicação desta Lei, observada a disponibilidade orçamentária e financeira.',
        grifos: [
          {
            trecho: 'após 3 (três) anos',
            tipo: 'PRAZO',
            nota: 'A lei diz “após” três anos da publicação, e não “em até” três anos.',
          },
          {
            trecho: 'exercício integral das atribuições',
            tipo: 'PEGADINHA',
            nota: 'O aproveitamento no cargo é imediato. O que depende do curso é exercer todas as atribuições.',
          },
        ],
        lacunas: ['curso de formação', '3 (três) anos', 'disponibilidade orçamentária e financeira'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Oficial investigador de polícia (Lei 4.653/2025)',
        incidencia: 'ALTA',
        atualizacao: 'Lei TO nº 4.653/2025',
      },
      {
        id: 'to-lei-3461-etapas-taf',
        numero: 'Lei TO nº 3.461/2019, art. 6º',
        epigrafe: 'Etapas do concurso e nomeação',
        texto:
          'O concurso público para provimento dos cargos da Polícia Civil compreende a realização de provas ou provas e títulos, testes de aptidão física, exames médicos, psicotécnicos ou psicológicos, curso de formação na Escola Superior de Polícia, e outras etapas previstas no edital de convocação do certame. § 1º A nomeação dos aprovados obedece: I - ordem de classificação em curso de formação na Escola Superior de Polícia; II - à escolha da respectiva vaga, pelo candidato, obedecido o critério de classificação, em ordem rigorosa, com desempate sucessivo: a) pelo tempo de serviço público no Estado do Tocantins; b) pelo tempo de serviço público; c) pela maior idade. § 2º A nomeação dos aprovados é feita considerando a classificação e depende de aprovação em curso de formação na Escola Superior de Polícia, dentro do prazo de validade do concurso.',
        grifos: [
          {
            trecho: 'pelo tempo de serviço público no Estado do Tocantins',
            tipo: 'PEGADINHA',
            nota: 'Na escolha da vaga, o primeiro desempate é o tempo de serviço no Tocantins. A idade é o último.',
          },
          {
            trecho: 'dentro do prazo de validade do concurso',
            tipo: 'PRAZO',
            nota: 'A nomeação depende de aprovação no curso de formação e precisa ocorrer enquanto o concurso é válido.',
          },
        ],
        lacunas: ['testes de aptidão física', 'Escola Superior de Polícia', 'tempo de serviço público no Estado do Tocantins', 'maior idade'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Estatuto PC-TO (Lei 3.461/2019): ingresso',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'to-lei-3461-pad',
        numero: 'Lei TO nº 3.461/2019, art. 105',
        epigrafe: 'As seis sanções disciplinares',
        texto: 'São sanções disciplinares: a) advertência; b) suspensão; c) demissão; d) cassação de aposentadoria ou disponibilidade; e) destituição de cargo de provimento em comissão; f) destituição de função de confiança.',
        grifos: [
          {
            trecho: 'a) advertência; b) suspensão; c) demissão; d) cassação de aposentadoria ou disponibilidade; e) destituição de cargo de provimento em comissão; f) destituição de função de confiança',
            tipo: 'PEGADINHA',
            nota: 'Não existe repreensão no estatuto. A multa também não está na lista: ela só substitui a suspensão, por conveniência do serviço (art. 107, § 1º).',
          },
        ],
        lacunas: ['advertência', 'suspensão', 'demissão', 'destituição de função de confiança'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Regime Disciplinar na PC-TO',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'to-lei-3461-suspensao',
        numero: 'Lei TO nº 3.461/2019, art. 107, caput e § 1º',
        epigrafe: 'Suspensão e conversão em multa',
        texto: 'A suspensão, que não poderá exceder o período de 90 (noventa) dias, será aplicada em caso de reincidência em faltas punidas com advertência ou violação das faltas disciplinares previstas no art. 98 desta Lei. § 1º Quando houver conveniência para o serviço, a penalidade de suspensão poderá ser convertida em multa, na base de 25% (vinte e cinco por cento) por dia de subsídio, ficando o servidor obrigado a permanecer em serviço.',
        grifos: [
          {
            trecho: '90 (noventa) dias',
            tipo: 'PRAZO',
            nota: 'É o teto da suspensão. O art. 98 divide as faltas em faixas, de 1 a 5 dias até 61 a 90 dias.',
          },
          {
            trecho: '25% (vinte e cinco por cento) por dia de subsídio',
            tipo: 'PEGADINHA',
            nota: 'Em outros estatutos o percentual é de 50%. Aqui são 25%, com o servidor em serviço.',
          },
        ],
        lacunas: ['90 (noventa) dias', 'reincidência', '25% (vinte e cinco por cento)', 'permanecer em serviço'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Regime Disciplinar na PC-TO',
        incidencia: 'ALTA',
      },
      {
        id: 'to-lei-3461-competencia',
        numero: 'Lei TO nº 3.461/2019, art. 113',
        epigrafe: 'Quem aplica cada sanção',
        texto: 'Para a aplicação das penalidades previstas nesta Lei, são competentes: I - o Chefe do Poder Executivo, para aplicação das penas disciplinares de demissão, destituição de cargo de provimento em comissão e cassação de aposentadoria e disponibilidade. II - o Secretário de Estado da Segurança Pública, para aplicação das penas disciplinares de destituição da função de confiança e de suspensão de 41 até 90 dias. III - o Corregedor-Geral de Polícia, para aplicação das penas disciplinares de advertência e suspensão até 40 dias. Parágrafo único. No Processo Administrativo Disciplinar em que a Comissão concluir pela pena de demissão do delegado de polícia, os autos serão encaminhados ao Secretário de Estado da Segurança Pública, para fins de remessa à Procuradoria do Estado, que provocará o Poder Judiciário objetivando a declaração judicial de perda do cargo.',
        grifos: [
          {
            trecho: 'suspensão de 41 até 90 dias',
            tipo: 'PRAZO',
            nota: 'Até 40 dias, decide o corregedor-geral. De 41 a 90, o secretário. Demissão, só o governador.',
          },
          {
            trecho: 'declaração judicial de perda do cargo',
            tipo: 'EXCECAO',
            nota: 'Para delegado, a conclusão pela demissão segue para a Procuradoria do Estado, que vai ao Judiciário.',
          },
        ],
        lacunas: ['Chefe do Poder Executivo', '41 até 90 dias', 'Corregedor-Geral de Polícia', 'até 40 dias'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Regime Disciplinar na PC-TO',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'to-lei-3461-prescricao',
        numero: 'Lei TO nº 3.461/2019, art. 118, caput e §§ 1º e 2º',
        epigrafe: 'Prescrição da ação disciplinar',
        texto: 'A ação disciplinar prescreverá: I - em 5 anos, quanto às infrações puníveis com demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão; II - em 2 anos, quanto à suspensão; III - em 180 dias, quanto à advertência. § 1º O prazo de prescrição começa correr da data em que o fato se tornou conhecido pela autoridade competente para instaurar o procedimento disciplinar. § 2º A abertura de sindicância ou a instauração de Processo Administrativo Disciplinar interrompe a prescrição até a decisão final, proferida por autoridade competente.',
        grifos: [
          {
            trecho: 'data em que o fato se tornou conhecido',
            tipo: 'PEGADINHA',
            nota: 'O prazo não corre da data do fato, e sim de quando a autoridade competente soube dele.',
          },
          {
            trecho: 'interrompe a prescrição até a decisão final',
            tipo: 'PRAZO',
            nota: 'Abrir sindicância ou PAD interrompe. O sobrestamento, previsto no § 5º, suspende.',
          },
        ],
        lacunas: ['5 anos', '2 anos', '180 dias', 'interrompe'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Regime Disciplinar na PC-TO',
        incidencia: 'ALTA',
      },
      {
        id: 'to-adct-art13-criacao',
        numero: 'CF/88, ADCT, art. 13, caput e §§ 1º e 2º',
        epigrafe: 'Criação do Estado do Tocantins',
        texto:
          'É criado o Estado do Tocantins, pelo desmembramento da área descrita neste artigo, dando-se sua instalação no quadragésimo sexto dia após a eleição prevista no § 3º, mas não antes de 1º de janeiro de 1989. § 1º O Estado do Tocantins integra a Região Norte e limita-se com o Estado de Goiás pelas divisas norte dos Municípios de São Miguel do Araguaia, Porangatu, Formoso, Minaçu, Cavalcante, Monte Alegre de Goiás e Campos Belos, conservando a leste, norte e oeste as divisas atuais de Goiás com os Estados da Bahia, Piauí, Maranhão, Pará e Mato Grosso. § 2º O Poder Executivo designará uma das cidades do Estado para sua capital provisória até a aprovação da sede definitiva do governo pela Assembléia Constituinte.',
        grifos: [
          {
            trecho: 'não antes de 1º de janeiro de 1989',
            tipo: 'PRAZO',
            nota: 'A criação é de 5 de outubro de 1988, com a Constituição. A instalação veio em 1º de janeiro de 1989.',
          },
          {
            trecho: 'uma das cidades do Estado para sua capital provisória',
            tipo: 'PEGADINHA',
            nota: 'O ADCT não cita a cidade. A escolhida foi Miracema do Norte, hoje Miracema do Tocantins.',
          },
          {
            trecho: 'integra a Região Norte',
            tipo: 'EXCECAO',
            nota: 'Goiás é do Centro-Oeste. O novo Estado passou para a Região Norte.',
          },
        ],
        lacunas: ['desmembramento', '1º de janeiro de 1989', 'Região Norte', 'capital provisória'],
        disciplinaId: 'geohistoria-tocantins',
        topicoRelacionado: 'História e Criação do Tocantins',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'to-lei-14735-org-pc',
        numero: 'Lei nº 14.735/2023, art. 19, caput',
        epigrafe: 'Cargos da polícia civil',
        texto: 'O quadro de servidores da polícia civil, cujas atribuições são de nível superior, é integrado pelos seguintes cargos: I - delegado de polícia; II - oficial investigador de polícia; e III - perito oficial criminal, se o órgão central de perícia oficial de natureza criminal estiver integrado na estrutura da polícia civil.',
        grifos: [
          {
            trecho: 'de nível superior',
            tipo: 'EXCECAO',
            nota: 'Vale para os três cargos. A lei nacional não exige Direito do oficial investigador.',
          },
          {
            trecho: 'se o órgão central de perícia oficial de natureza criminal estiver integrado na estrutura da polícia civil',
            tipo: 'PEGADINHA',
            nota: 'O perito só faz parte do quadro da polícia civil onde a perícia estiver dentro dela.',
          },
        ],
        lacunas: ['nível superior', 'delegado de polícia', 'oficial investigador de polícia', 'perito oficial criminal'],
        disciplinaId: 'estatuto-pcto',
        topicoRelacionado: 'Lei Orgânica Nacional das Polícias Civis',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei Federal nº 14.735/2023',
      },
    ],
  },
  {
    id: 'licitacoes-improbidade',
    sigla: 'Licitações & LIA',
    titulo: 'Nova Lei de Licitações (14.133/21) & Improbidade (14.230/21)',
    numeroNorma: 'Lei nº 14.133/2021 & Lei nº 8.429/1992 (red. Lei nº 14.230/2021)',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Atualizado com Tema 1.199 STF e Jurisprudência STJ',
    resumoEstrategico:
      'Dois diplomas de incidência altíssima em Direito Administrativo para PCMA, PC-TO, PF, PRF, Polícia Penal e GMI. Memorize: na LIA pós-2021 exige-se DOLO específico em TODAS as espécies e prescrição geral de 8 anos; na 14.133/21 foram extintas Tomada de Preços e Convite e criado o Diálogo Competitivo.',
    concursosAlvo: ['pcma-investigador', 'pcto-investigador', 'pf-agente', 'policia-penal', 'gmi-imperatriz', 'transito-nacional'],
    artigos: [
      {
        id: 'lia-art1-dolo',
        numero: 'Lei 8.429/92, Art. 1º, §§ 1º e 2º',
        epigrafe: 'Exigência Universal de Dolo Específico na Improbidade',
        texto:
          'Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 desta Lei. Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado, não bastando a voluntariedade do agente. O mero exercício da função ou desempenho de competências públicas, sem comprovação de ato doloso com fim ilícito, afasta a responsabilidade por improbidade administrativa.',
        grifos: [
          {
            trecho: 'condutas dolosas tipificadas nos arts. 9º, 10 e 11',
            tipo: 'PEGADINHA',
            nota: 'A Lei 14.230/2021 EXTINGUIU a improbidade culposa inclusive no art. 10 (dano ao erário)!',
          },
          {
            trecho: 'não bastando a voluntariedade do agente',
            tipo: 'SUMULA',
            nota: 'Exige-se dolo ESPECÍFICO (fim ilícito). Tema 1.199 STF: a revogação da culpa retroage aos processos em curso sem trânsito em julgado.',
          },
        ],
        lacunas: ['condutas dolosas', 'vontade livre e consciente', 'não bastando a voluntariedade'],
        disciplinaId: 'dir-administrativo',
        topicoRelacionado: 'Improbidade Administrativa (Lei 14.230/21)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.230/2021',
      },
      {
        id: 'lia-art23-prescricao',
        numero: 'Lei 8.429/92, Art. 23',
        epigrafe: 'Prescrição Geral (8 anos) e Intercorrente',
        texto:
          'A ação para a aplicação das sanções previstas nesta Lei prescreve em 8 (oito) anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência. § 5º Interrompida a prescrição, o prazo recomeça a correr do dia da interrupção, pela metade do prazo previsto no caput deste artigo.',
        grifos: [
          {
            trecho: '8 (oito) anos, contados a partir da ocorrência do fato',
            tipo: 'PRAZO',
            nota: 'A regra antiga era 5 anos após o fim do mandato! Agora são 8 anos contados do FATO.',
          },
          {
            trecho: 'pela metade do prazo previsto no caput deste artigo',
            tipo: 'PEGADINHA',
            nota: 'O STF declarou inconstitucional essa redução (ADIs 7.156 e 7.236, julgamento concluído em 1º/7/2026): depois de cada interrupção correm 8 anos, com limite total de 20 anos. Prova anterior a isso cobra 4 anos.',
          },
        ],
        lacunas: ['8 (oito) anos', 'ocorrência do fato', 'interrupção'],
        disciplinaId: 'dir-administrativo',
        topicoRelacionado: 'Prescrição na Improbidade',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'lia-art11-taxativo',
        numero: 'Lei 8.429/92, Art. 11',
        epigrafe: 'Rol Taxativo dos Atos contra os Princípios da Administração',
        texto:
          'Constitui ato de improbidade administrativa que atenta contra os princípios da administração pública a ação ou omissão dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade, caracterizada exclusivamente por uma das condutas previstas nos incisos deste artigo.',
        grifos: [
          {
            trecho: 'caracterizada exclusivamente por uma das condutas',
            tipo: 'PEGADINHA',
            nota: 'Enquanto os arts. 9º e 10 têm rol exemplificativo ("notadamente"), o art. 11 passou a ter rol TAXATIVO após a Lei 14.230/21!',
          },
        ],
        lacunas: ['dolosa', 'exclusivamente', 'honestidade, de imparcialidade'],
        disciplinaId: 'dir-administrativo',
        topicoRelacionado: 'Rol Taxativo do Art. 11 da LIA',
        incidencia: 'ALTA',
      },
      {
        id: 'lic-art28-modalidades',
        numero: 'Lei 14.133/2021, Art. 28',
        epigrafe: 'As 5 Modalidades da Nova Lei de Licitações',
        texto:
          'São modalidades de licitação: I - pregão; II - concorrência; III - concurso; IV - leilão; V - diálogo competitivo. É vedada a criação de outras modalidades de licitação ou, ainda, a combinação daquelas referidas neste artigo.',
        grifos: [
          {
            trecho: 'pregão; II - concorrência; III - concurso; IV - leilão; V - diálogo competitivo',
            tipo: 'PEGADINHA',
            nota: 'Tomada de Preços e Convite foram EXTINTOS! Registro de preços e credenciamento são procedimentos auxiliares, não modalidades.',
          },
        ],
        lacunas: ['pregão', 'concorrência', 'concurso', 'leilão', 'diálogo competitivo'],
        disciplinaId: 'dir-administrativo',
        topicoRelacionado: 'Modalidades de Licitação (Lei 14.133/21)',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'lic-art74-75-direta',
        numero: 'Lei 14.133/2021, Arts. 74 e 75',
        epigrafe: 'Inexigibilidade (Exemplificativo) vs. Dispensa (Taxativo)',
        texto:
          'É inexigível a licitação quando inviável a competição (rol exemplificativo: fornecedor exclusivo, artista consagrado, serviços técnicos especializados de notória especialização, credenciamento e aquisição/locação de imóvel singular). É dispensável a licitação nos casos taxativos do art. 75 (valor, emergência ou calamidade, licitação deserta ou fracassada).',
        grifos: [
          {
            trecho: 'inviável a competição (rol exemplificativo',
            tipo: 'EXCECAO',
            nota: 'Regra clássica: Inexigibilidade = inviabilidade de competição (exemplificativo); Dispensa = competição viável (taxativo).',
          },
        ],
        lacunas: ['inviável a competição', 'notória especialização', 'taxativos'],
        disciplinaId: 'dir-administrativo',
        topicoRelacionado: 'Contratação Direta (Lei 14.133/21)',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
];

/**
 * Artigos adicionais distribuídos por todos os 12 diplomas já existentes,
 * elevando o Vade Mecum de 35 para 80+ artigos com foco nas leis de 2023–2025.
 */
export const ARTIGOS_EXPANSAO_POR_DIPLOMA: Record<string, ArtigoLeiSeca[]> = {
  'cf88-seguranca': [
    {
      id: 'cf-art5-xlii-xliv',
      numero: 'Art. 5º, XLII, XLIII e XLIV',
      epigrafe: 'Mandados de Criminalização: Inafiançáveis e Imprescritíveis',
      texto:
        'A prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão. A lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes, o terrorismo e os hediondos. Constitui crime inafiançável e imprescritível a ação de grupos armados contra a ordem constitucional e o Estado Democrático.',
      grifos: [
        { trecho: 'racismo constitui crime inafiançável e imprescritível', tipo: 'SUMULA', nota: 'Lei 14.532/2023 e STF equipararam a injúria racial ao racismo (imprescritível e inafiançável).' },
        { trecho: 'tortura, o tráfico ilícito de entorpecentes, o terrorismo e os hediondos', tipo: 'PEGADINHA', nota: '3T + H são inafiançáveis e insuscetíveis de graça/anistia, MAS SÃO PRESCRITÍVEIS!' },
      ],
      lacunas: ['inafiançável e imprescritível', 'graça ou anistia', 'grupos armados'],
      disciplinaId: 'direito-constitucional',
      topicoRelacionado: 'Crimes Inafiançáveis e Imprescritíveis',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'cf-art37-limpe-estab',
      numero: 'Art. 37, I–V e § 6º',
      epigrafe: 'Princípios LIMPE, Concurso Público e Responsabilidade Objetiva',
      texto:
        'A administração pública direta e indireta obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência. O prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período. As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes causarem a terceiros, assegurado o direito de regresso nos casos de dolo ou culpa.',
      grifos: [
        { trecho: 'até dois anos, prorrogável uma vez, por igual período', tipo: 'PRAZO', nota: 'Não é fixo de 2 anos: é ATÉ 2 anos, prorrogável UMA vez por igual período (ex.: 1+1 = 2).' },
        { trecho: 'dolo ou culpa', tipo: 'EXCECAO', nota: 'Responsabilidade do Estado é objetiva (risco administrativo); a do agente em regresso exige dolo ou culpa (subjetiva).' },
      ],
      lacunas: ['legalidade, impessoalidade, moralidade, publicidade e eficiência', 'até dois anos', 'dolo ou culpa'],
      disciplinaId: 'direito-constitucional',
      topicoRelacionado: 'Administração Pública Constitucional',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'cf-art109-federal',
      numero: 'Art. 109, IV e V',
      epigrafe: 'Competência Criminal da Justiça Federal (PF)',
      texto:
        'Aos juízes federais compete processar e julgar os crimes políticos e as infrações penais praticadas em detrimento de bens, serviços ou interesse da União ou de suas entidades autárquicas ou empresas públicas, excluídas as contravenções e ressalvada a competência da Justiça Militar e da Justiça Eleitoral, bem como os crimes previstos em tratado ou convenção internacional quando iniciada a execução no País.',
      grifos: [
        { trecho: 'excluídas as contravenções', tipo: 'EXCECAO', nota: 'Contravenções penais contra a União vão para a Justiça ESTADUAL (Súmula 38 STJ)!' },
        { trecho: 'empresas públicas', tipo: 'PEGADINHA', nota: 'Cobre CEF e Correios, MAS NÃO sociedades de economia mista (Banco do Brasil e Petrobras — Súmula 42 STJ).' },
      ],
      lacunas: ['autárquicas ou empresas públicas', 'excluídas as contravenções', 'tratado ou convenção internacional'],
      disciplinaId: 'direito-constitucional',
      topicoRelacionado: 'Competência da Justiça Federal e PF',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'cf-art5-par3-tratados',
      numero: 'Art. 5º, § 3º (EC 45/2004)',
      epigrafe: 'Hierarquia Constitucional dos Tratados de Direitos Humanos',
      texto:
        'Os tratados e convenções internacionais sobre direitos humanos que forem aprovados, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, serão equivalentes às emendas constitucionais.',
      grifos: [
        { trecho: 'dois turnos, por três quintos dos votos', tipo: 'PRAZO', nota: 'Se não aprovado por esse rito qualificado (como o Pacto de San José), tem status SUPRALEGAL (RE 466.343 e SV 25 STF).' },
      ],
      lacunas: ['direitos humanos', 'dois turnos', 'três quintos', 'emendas constitucionais'],
      disciplinaId: 'direito-constitucional',
      topicoRelacionado: 'Hierarquia dos Tratados de Direitos Humanos',
      incidencia: 'ALTISSIMA',
    },
  ],
  'codigo-penal': [
    {
      id: 'cp-art121a-feminicidio',
      numero: 'Art. 121-A (Lei nº 14.994/2024)',
      epigrafe: 'Feminicídio como Crime Autônomo (Pacote Antifeminicídio)',
      texto:
        'Matar mulher por razões da condição do sexo feminino: Pena - reclusão, de 20 (vinte) a 40 (quarenta) anos. Considera-se que há razões de condição do sexo feminino quando o crime envolve violência doméstica e familiar ou menosprezo ou discriminação à condição de mulher.',
      grifos: [
        { trecho: 'reclusão, de 20 (vinte) a 40 (quarenta) anos', tipo: 'PEGADINHA', nota: 'A Lei 14.994/2024 REVOGOU a qualificadora do art. 121 (12–30 anos) e criou tipo autônomo no art. 121-A com pena de 20 a 40 anos!' },
        { trecho: 'violência doméstica e familiar', tipo: 'EXCECAO', nota: 'É crime hediondo; o primário só progride com 75% da pena (Lei 15.358/2026; eram 55%), sem livramento condicional nem visita íntima.' },
      ],
      lacunas: ['condição do sexo feminino', '20 (vinte) a 40 (quarenta) anos', 'menosprezo ou discriminação'],
      disciplinaId: 'dir-penal',
      topicoRelacionado: 'Feminicídio Autônomo (Lei 14.994/2024)',
      incidencia: 'ALTISSIMA',
      atualizacao: 'Lei nº 14.994/2024',
    },
    {
      id: 'cp-art4-6-luta',
      numero: 'Arts. 4º e 6º do CP',
      epigrafe: 'Tempo e Lugar do Crime (Teorias da Atividade e da Ubiquidade)',
      texto:
        'Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado. Considera-se praticado o crime no lugar em que ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.',
      grifos: [
        { trecho: 'momento da ação ou omissão', tipo: 'PEGADINHA', nota: 'Mnemônico LUTA: Lugar = Ubiquidade (art. 6º); Tempo = Atividade (art. 4º). Bancas podem inverter!' },
      ],
      lacunas: ['momento da ação ou omissão', 'no todo ou em parte', 'deveria produzir-se o resultado'],
      disciplinaId: 'dir-penal',
      topicoRelacionado: 'Aplicação da Lei Penal',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'cp-art15-16-ponte',
      numero: 'Arts. 15 e 16 do CP',
      epigrafe: 'Desistência Voluntária, Arrependimento Eficaz e Posterior',
      texto:
        'O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, só responde pelos atos já praticados. Nos crimes cometidos sem violência ou grave ameaça à pessoa, reparado o dano ou restituída a coisa, até o recebimento da denúncia ou da queixa, por ato voluntário do agente, a pena será reduzida de um a dois terços.',
      grifos: [
        { trecho: 'até o recebimento da denúncia ou da queixa', tipo: 'PRAZO', nota: 'Arrependimento posterior exige reparação até o RECEBIMENTO (não oferecimento!) e não exige espontaneidade, apenas voluntariedade.' },
        { trecho: 'reduzida de um a dois terços', tipo: 'EXCECAO', nota: 'Causa de diminuição de pena — NÃO extingue a punibilidade.' },
      ],
      lacunas: ['atos já praticados', 'sem violência ou grave ameaça', 'recebimento da denúncia', 'um a dois terços'],
      disciplinaId: 'dir-penal',
      topicoRelacionado: 'Iter Criminis e Arrependimento',
      incidencia: 'ALTA',
    },
    {
      id: 'cp-art312-319-funcionais',
      numero: 'Arts. 312, 316, 317 e 319',
      epigrafe: 'Peculato, Concussão, Corrupção Passiva e Prevaricação',
      texto:
        'Apropriar-se de dinheiro, valor ou qualquer outro bem público de que tem posse em razão do cargo: Peculato (art. 312). Exigir vantagem indevida: Concussão (art. 316). Solicitar ou receber vantagem indevida, ou aceitar promessa: Corrupção passiva (art. 317). Retardar ou deixar de praticar ato de ofício para satisfazer interesse ou sentimento pessoal: Prevaricação (art. 319).',
      grifos: [
        { trecho: 'Exigir vantagem indevida', tipo: 'PEGADINHA', nota: 'EXIGIR = Concussão (crime formal). SOLICITAR/RECEBER = Corrupção Passiva. Ceder a pedido de terceiro = Corrupção Passiva Privilegiada.' },
        { trecho: 'interesse ou sentimento pessoal', tipo: 'EXCECAO', nota: 'Súmula 599 STJ: insignificância é inaplicável aos crimes contra a Administração Pública.' },
      ],
      lacunas: ['Exigir', 'Solicitar ou receber', 'interesse ou sentimento pessoal'],
      disciplinaId: 'dir-penal',
      topicoRelacionado: 'Crimes contra a Administração Pública',
      incidencia: 'ALTISSIMA',
    },
  ],
  'codigo-processo-penal': [
    {
      id: 'cpp-art158a-b-custodia',
      numero: 'Arts. 158-A e 158-B do CPP',
      epigrafe: 'Cadeia de Custódia dos Vestígios (10 Etapas)',
      texto:
        'Considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes. Seu início se dá com a preservação do local de crime ou com procedimentos policiais ou periciais nos quais seja detectada a existência de vestígio, compreendendo: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte.',
      grifos: [
        { trecho: 'início se dá com a preservação do local de crime', tipo: 'PEGADINHA', nota: 'A cadeia de custódia NÃO começa no IML! Começa na preservação do local pelo primeiro agente público.' },
      ],
      lacunas: ['história cronológica', 'preservação do local', 'reconhecimento, isolamento, fixação, coleta'],
      disciplinaId: 'dir-processual-penal',
      topicoRelacionado: 'Cadeia de Custódia (Pacote Anticrime)',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'cpp-art244-busca-pessoal',
      numero: 'Art. 244 do CPP',
      epigrafe: 'Busca Pessoal e Fundada Suspeita Objetiva (STJ)',
      texto:
        'A busca pessoal independerá de mandado, no caso de prisão ou quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou quando a medida for determinada no curso de busca domiciliar.',
      grifos: [
        { trecho: 'fundada suspeita', tipo: 'SUMULA', nota: 'STJ (RHC 158.580): exige elementos concretos e objetivos; "nervosismo", denúncia anônima isolada ou "atitude suspeita" genérica não bastam.' },
      ],
      lacunas: ['independerá de mandado', 'fundada suspeita', 'busca domiciliar'],
      disciplinaId: 'dir-processual-penal',
      topicoRelacionado: 'Busca Pessoal e Veicular',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'cpp-art28a-anpp',
      numero: 'Art. 28-A do CPP',
      epigrafe: 'Acordo de Não Persecução Penal (ANPP)',
      texto:
        'Não sendo caso de arquivamento e tendo o investigado confessado formal e circunstancialmente a prática de infração penal sem violência ou grave ameaça e com pena mínima inferior a 4 (quatro) anos, o Ministério Público poderá propor acordo de não persecução penal, desde que necessário e suficiente para reprovação e prevenção do crime.',
      grifos: [
        { trecho: 'pena mínima inferior a 4 (quatro) anos', tipo: 'PEGADINHA', nota: 'É pena MÍNIMA < 4 anos (não pena máxima!). Vedado na violência doméstica/familiar contra a mulher e em reincidência.' },
      ],
      lacunas: ['confessado formal', 'sem violência ou grave ameaça', 'pena mínima inferior a 4 (quatro) anos'],
      disciplinaId: 'dir-processual-penal',
      topicoRelacionado: 'ANPP e Justiça Penal Negociada',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'cpp-art311-preventiva',
      numero: 'Arts. 311 e 312 do CPP',
      epigrafe: 'Prisão Preventiva — Vedação de Ofício',
      texto:
        'Em qualquer fase da investigação policial ou do processo penal, caberá a prisão preventiva decretada pelo juiz, a requerimento do Ministério Público, do querelante ou do assistente, ou por representação da autoridade policial, quando houver prova da existência do crime e indício suficiente de autoria e de perigo gerado pelo estado de liberdade do imputado.',
      grifos: [
        { trecho: 'a requerimento do Ministério Público', tipo: 'EXCECAO', nota: 'Após o Pacote Anticrime (Lei 13.964/19), o juiz NÃO pode decretar preventiva de ofício nem mesmo no curso da ação penal!' },
      ],
      lacunas: ['requerimento do Ministério Público', 'representação da autoridade policial', 'perigo gerado pelo estado de liberdade'],
      disciplinaId: 'dir-processual-penal',
      topicoRelacionado: 'Prisões Cautelares no CPP',
      incidencia: 'ALTISSIMA',
    },
  ],
  'drogas-lavagem': [
    {
      id: 'lmp-art24a-14994',
      numero: 'Lei Maria da Penha, Art. 24-A (Lei 14.994/2024)',
      epigrafe: 'Descumprimento de Medida Protetiva — Pena Majorada e Sem Fiança Policial',
      texto:
        'Descumprir decisão judicial que defere medidas protetivas de urgência previstas nesta Lei: Pena - reclusão, de 2 (dois) a 5 (cinco) anos, e multa. Na hipótese de prisão em flagrante, apenas a autoridade judicial poderá conceder fiança.',
      grifos: [
        { trecho: 'reclusão, de 2 (dois) a 5 (cinco) anos', tipo: 'PEGADINHA', nota: 'Lei 14.994/2024 elevou a pena de detenção (3m–2a) para RECLUSÃO (2–5 anos), afastando a fiança pelo Delegado (art. 322 CPP)!' },
        { trecho: 'apenas a autoridade judicial poderá conceder fiança', tipo: 'EXCECAO', nota: 'Mesmo se a pena fosse menor, o § 2º reserva a fiança exclusivamente ao juiz.' },
      ],
      lacunas: ['reclusão', '2 (dois) a 5 (cinco) anos', 'apenas a autoridade judicial'],
      disciplinaId: 'legislacao-especial',
      topicoRelacionado: 'Lei Maria da Penha atualizada (2024)',
      incidencia: 'ALTISSIMA',
      atualizacao: 'Lei nº 14.994/2024',
    },
    {
      id: 'drogas-art28-tema506',
      numero: 'Lei 11.343/06, Art. 28 + Tema 506 STF',
      epigrafe: 'Porte para Consumo Pessoal e Parâmetro de 40g para Cannabis',
      texto:
        'O porte de drogas para consumo pessoal não admite pena privativa de liberdade nem prisão em flagrante (art. 48, § 2º). No Tema 506 (2024), o STF definiu que não comete infração penal quem adquire, guarda ou transporta cannabis sativa para consumo pessoal, presumindo-se usuário o portador de até 40 gramas ou 6 plantas fêmeas, subsistindo ilícito administrativo.',
      grifos: [
        { trecho: 'até 40 gramas ou 6 plantas fêmeas', tipo: 'SUMULA', nota: 'Presunção relativa (não absoluta!): indícios de tráfico (balança, fracionamento) permitem autuação no art. 33 mesmo abaixo de 40g.' },
      ],
      lacunas: ['40 gramas', '6 plantas fêmeas', 'ilícito administrativo'],
      disciplinaId: 'legislacao-especial',
      topicoRelacionado: 'Lei de Drogas e Tema 506 STF',
      incidencia: 'ALTISSIMA',
      atualizacao: 'STF Tema 506 (2024)',
    },
    {
      id: 'armas-art12-14-16',
      numero: 'Lei 10.826/03, Arts. 12, 14 e 16',
      epigrafe: 'Posse Irregular vs. Porte Ilegal vs. Uso Restrito/Raspado',
      texto:
        'Posse irregular de arma de uso permitido no interior da residência ou local de trabalho do titular (art. 12 — detenção 1 a 3 anos). Porte ilegal de arma de uso permitido fora desses locais (art. 14 — reclusão 2 a 4 anos). Posse ou porte de arma de uso restrito, proibido ou com numeração suprimida (art. 16 — reclusão 3 a 6 anos).',
      grifos: [
        { trecho: 'numeração suprimida', tipo: 'PEGADINHA', nota: 'Arma de uso permitido com numeração raspada/suprimida é enquadrada no Art. 16 (uso restrito equiparado), não no Art. 12 ou 14!' },
      ],
      lacunas: ['interior da residência', 'detenção 1 a 3 anos', 'reclusão 2 a 4 anos', 'numeração suprimida'],
      disciplinaId: 'legislacao-especial',
      topicoRelacionado: 'Estatuto do Desarmamento',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'orcrim-art2-3',
      numero: 'Lei 12.850/13, Arts. 1º e 8º',
      epigrafe: 'Organização Criminosa (4+) e Ação Controlada',
      texto:
        'Considera-se organização criminosa a associação de 4 (quatro) ou mais pessoas estruturalmente ordenada para obter vantagem de qualquer natureza mediante infrações penais cujas penas máximas sejam superiores a 4 (quatro) anos ou de caráter transnacional. A ação controlada independe de autorização judicial prévia, exigindo apenas prévia comunicação ao juiz competente.',
      grifos: [
        { trecho: '4 (quatro) ou mais pessoas', tipo: 'PEGADINHA', nota: 'Compare: Associação para o Tráfico = 2+; Associação Criminosa (CP art. 288) = 3+; ORCRIM (Lei 12.850) = 4+!' },
        { trecho: 'apenas prévia comunicação ao juiz', tipo: 'EXCECAO', nota: 'Na Lei 12.850/13 basta comunicar ao juiz; na Lei de Drogas (art. 53) exige-se AUTORIZAÇÃO JUDICIAL!' },
      ],
      lacunas: ['4 (quatro) ou mais pessoas', 'superiores a 4 (quatro) anos', 'prévia comunicação ao juiz'],
      disciplinaId: 'legislacao-especial',
      topicoRelacionado: 'ORCRIM e Ação Controlada',
      incidencia: 'ALTISSIMA',
    },
  ],
  'abuso-autoridade-13869': [
    {
      id: 'abuso-art4-efeitos',
      numero: 'Lei 13.869/19, Art. 4º, p. único',
      epigrafe: 'Efeitos Não Automáticos da Condenação por Abuso',
      texto:
        'A inabilitação para o exercício de cargo, mandato ou função pública (de 1 a 5 anos) e a perda do cargo, do mandato ou da função pública são efeitos condicionados à ocorrência de reincidência em crime de abuso de autoridade e não são automáticos, devendo ser declarados motivadamente na sentença.',
      grifos: [
        { trecho: 'reincidência em crime de abuso de autoridade', tipo: 'PEGADINHA', nota: 'Diferença mortal: Tortura (Lei 9.455/97) gera perda AUTOMÁTICA na 1ª condenação; Abuso de Autoridade exige REINCIDÊNCIA ESPECÍFICA e motivação!' },
      ],
      lacunas: ['1 a 5 anos', 'reincidência em crime de abuso', 'não são automáticos'],
      disciplinaId: 'legislacao-especial',
      topicoRelacionado: 'Efeitos da Condenação no Abuso',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'abuso-art22-noite',
      numero: 'Lei 13.869/19, Art. 22, § 1º, III',
      epigrafe: 'Cumprimento de Mandado de Busca entre 21h e 5h',
      texto:
        'Incorre na pena de detenção de 1 a 4 anos e multa quem cumpre mandado de busca e apreensão domiciliar após as 21h (vinte e uma horas) ou antes das 5h (cinco horas), ressalvadas as hipóteses de consentimento do morador, flagrante delito, desastre ou socorro.',
      grifos: [
        { trecho: 'após as 21h (vinte e uma horas) ou antes das 5h', tipo: 'PRAZO', nota: 'O parâmetro objetivo penal de "noite" para abuso de autoridade passou a ser 21h às 5h!' },
      ],
      lacunas: ['21h', '5h', 'detenção de 1 a 4 anos'],
      disciplinaId: 'legislacao-especial',
      topicoRelacionado: 'Busca Noturna e Abuso de Autoridade',
      incidencia: 'ALTISSIMA',
    },
  ],
  'ctb-lei-9503': [
    {
      id: 'ctb-art24-14599',
      numero: 'CTB, Art. 24, VI (Lei nº 14.599/2023)',
      epigrafe: 'Fiscalização de Trânsito pelo Município',
      texto:
        'Compete aos órgãos e entidades executivos de trânsito dos Municípios, no âmbito de sua circunscrição: executar a fiscalização de trânsito em vias terrestres, edificações de uso público e edificações privadas de uso coletivo, autuar e aplicar as penalidades de advertência por escrito e multa e as medidas administrativas cabíveis pelas infrações previstas neste Código, excetuadas aquelas de competência privativa dos órgãos ou entidades executivos de trânsito dos Estados e do Distrito Federal previstas no § 2º do art. 22 deste Código.',
      grifos: [
        { trecho: 'excetuadas aquelas de competência privativa dos órgãos ou entidades executivos de trânsito dos Estados e do Distrito Federal', tipo: 'EXCECAO', nota: 'Privativas do Estado: arts. 165-D, 233, 240, 241, 242, 243 e 330, § 5º. Privativas do Município (art. 24, § 4º): arts. 95, 181 a 183, 218, 219, 231, V e X, 245, 246 e 279-A. As demais são concorrentes.' },
      ],
      lacunas: ['Municípios', 'advertência por escrito e multa', '§ 2º do art. 22'],
      disciplinaId: 'legislacao-transito',
      topicoRelacionado: 'SNT e Competências Municipais',
      incidencia: 'ALTISSIMA',
      atualizacao: 'Lei nº 14.599/2023',
    },
    {
      id: 'ctb-art89-prevalencia',
      numero: 'CTB, Art. 89',
      epigrafe: 'Ordem de Prevalência da Sinalização de Trânsito',
      texto:
        'A sinalização terá a seguinte ordem de prevalência: I - as ordens do agente de trânsito sobre as normas de circulação e outros sinais; II - as indicações do semáforo sobre os demais sinais; III - as indicações dos sinais sobre as demais normas de trânsito.',
      grifos: [
        { trecho: 'ordens do agente de trânsito', tipo: 'PEGADINHA', nota: 'Ordem absoluta: Agente > Semáforo > Placas/Outros Sinais > Normas Gerais!' },
      ],
      lacunas: ['agente de trânsito', 'semáforo', 'demais normas'],
      disciplinaId: 'legislacao-transito',
      topicoRelacionado: 'Sinalização e Ordem de Prevalência',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'ctb-art261-pontos',
      numero: 'CTB, Art. 261 (Lei nº 14.071/2020)',
      epigrafe: 'Suspensão do Direito de Dirigir por Pontos (20/30/40)',
      texto:
        'Em 12 meses: 20 pontos se constarem 2 ou mais infrações gravíssimas; 30 pontos se constar 1 infração gravíssima; 40 pontos se não constar nenhuma infração gravíssima. Para condutor que exerce atividade remunerada (EAR), o limite é sempre de 40 pontos, independentemente da natureza das infrações.',
      grifos: [
        { trecho: 'EAR), o limite é sempre de 40 pontos', tipo: 'PRAZO', nota: 'Regra 20/30/40 em 12 meses.' },
      ],
      lacunas: ['20 pontos', '30 pontos', '40 pontos', 'atividade remunerada'],
      disciplinaId: 'legislacao-transito',
      topicoRelacionado: 'Habilitação e Pontuação',
      incidencia: 'ALTISSIMA',
    },
  ],
  'resolucoes-contran': [
    {
      id: 'contran-1031-alcoolemia',
      numero: 'Resolução CONTRAN nº 1.031/2026',
      epigrafe: 'Fiscalização de Álcool e Drogas: Pré-teste, Sinais, Recusa e Crime',
      texto:
        'Art. 4º, § 2º O resultado obtido no pré-teste ou teste passivo possui caráter exclusivamente indicativo e não poderá ser utilizado para caracterizar a infração de trânsito, fundamentar a autuação ou imputar ao condutor a prática de infração decorrente da influência de álcool. Art. 7º, § 1º Para a constatação da alteração da capacidade psicomotora deverá ser considerada a existência de pelo menos dois sinais que, em conjunto, comprovem a situação do condutor. Art. 8º, § 1º Serão aplicadas as penalidades e medidas administrativas previstas no art. 165-A do CTB ao condutor que recusar a se submeter a qualquer um dos procedimentos previstos nos incisos do caput deste artigo, desde que não estejam presentes pelo menos dois sinais de alteração da capacidade psicomotora. § 2º Estando presentes pelo menos dois sinais de alteração da capacidade psicomotora, serão aplicadas as penalidades e medidas administrativas previstas no art. 165, sem prejuízo da incidência do crime previsto no art. 306, ambos do CTB. Art. 12. O agente da autoridade de trânsito não promoverá o recolhimento do documento de habilitação em decorrência das infrações previstas nesta Resolução.',
      grifos: [
        { trecho: 'pelo menos dois sinais', tipo: 'PEGADINHA', nota: 'Um sinal isolado, como o odor de álcool, não basta.' },
        { trecho: 'desde que não estejam presentes pelo menos dois sinais', tipo: 'EXCECAO', nota: 'Recusa sem dois sinais: art. 165-A. Recusa com dois sinais: art. 165, sem prejuízo do crime.' },
        { trecho: 'não promoverá o recolhimento do documento de habilitação', tipo: 'PEGADINHA', nota: 'O texto do CTB ainda prevê o recolhimento. Leia se o enunciado pede a lei ou a resolução.' },
      ],
      lacunas: ['exclusivamente indicativo', 'dois sinais', '165-A', 'não promoverá'],
      disciplinaId: 'legislacao-transito',
      topicoRelacionado: 'Alcoolemia (Res. 1.031/2026)',
      incidencia: 'ALTISSIMA',
      atualizacao: 'Resolução CONTRAN nº 1.031/2026',
    },
    {
      id: 'contran-996-autopropelidos',
      numero: 'Resolução CONTRAN nº 996/2023',
      epigrafe: 'Bicicletas Elétricas, Autopropelidos e Ciclomotores',
      texto:
        'Distingue bicicleta elétrica (potência até 1.000 W, velocidade até 32 km/h, com pedal assistido), equipamento de mobilidade individual autopropelido (até 1.000 W, 32 km/h, 70 cm de largura e 130 cm entre eixos, com ou sem acelerador) e ciclomotor (até 50 cm³ ou 4 kW e 50 km/h — exige registro, licenciamento e ACC/CNH A).',
      grifos: [
        { trecho: '32 km/h', tipo: 'PRAZO', nota: 'Autopropelido/bicicleta elétrica até 32 km/h dispensa CNH/registro; ciclomotor exige ACC ou categoria A + emplacamento!' },
      ],
      lacunas: ['1.000 W', '32 km/h', 'ciclomotor', 'ACC/CNH A'],
      disciplinaId: 'legislacao-transito',
      topicoRelacionado: 'Micromobilidade (Res. 996/2023)',
      incidencia: 'ALTA',
    },
    {
      id: 'contran-918-prazos',
      numero: 'Resolução CONTRAN nº 918/2022',
      epigrafe: 'Expedição da Notificação da Autuação (30 dias) e Defesa Prévia',
      texto:
        'A Notificação da Autuação (NA) deve ser expedida no prazo máximo de 30 dias da data do cometimento da infração, sob pena de arquivamento do auto (art. 281, § 1º, II do CTB). Da NA cabe defesa prévia em prazo não inferior a 30 dias, e da Notificação de Penalidade (NP) cabe recurso em 1ª instância à JARI.',
      grifos: [
        { trecho: '30 dias da data do cometimento', tipo: 'PRAZO', nota: 'O prazo é de EXPEDIÇÃO (não de recebimento pelos Correios — Súmula 312 STJ exige dupla notificação!).' },
      ],
      lacunas: ['30 dias', 'arquivamento do auto', 'defesa prévia', 'JARI'],
      disciplinaId: 'legislacao-transito',
      topicoRelacionado: 'Processo Administrativo de Trânsito',
      incidencia: 'ALTISSIMA',
    },
  ],
  'estatuto-guardas-13022': [
    {
      id: 'gm-art13-14-controle',
      numero: 'Lei 13.022/14, Arts. 13 e 14',
      epigrafe: 'Corregedoria (Interno) e Ouvidoria (Externo)',
      texto:
        'O funcionamento das guardas municipais será acompanhado por órgãos próprios, permanentes, autônomos e com atribuições de fiscalização, investigação e auditoria: controle interno por Corregedoria (naquelas com efetivo superior a 50 servidores e em todas as que utilizam arma de fogo) e controle externo por Ouvidoria independente.',
      grifos: [
        { trecho: 'efetivo superior a 50 servidores e em todas as que utilizam arma', tipo: 'PEGADINHA', nota: 'Mesmo com apenas 20 guardas, se usar arma de fogo, é OBRIGATÓRIA a Corregedoria própria!' },
      ],
      lacunas: ['Corregedoria', 'superior a 50 servidores', 'arma de fogo', 'Ouvidoria'],
      disciplinaId: 'legislacao-guarda',
      topicoRelacionado: 'Controle Interno e Externo das Guardas',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'gm-stf-re608588',
      numero: 'STF Tema 656 (RE 608.588 / 2025)',
      epigrafe: 'Policiamento Ostensivo Comunitário pelas Guardas Municipais',
      texto:
        'É constitucional, no âmbito dos municípios, o exercício de ações de segurança urbana pelas guardas municipais, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos de segurança pública do art. 144 da CF e excluída qualquer atividade de polícia judiciária, estando sujeitas ao controle externo do Ministério Público.',
      grifos: [
        { trecho: 'excluída qualquer atividade de polícia judiciária', tipo: 'SUMULA', nota: 'Tema 656 consolidou: GM pode fazer policiamento comunitário e flagrante, mas NÃO pode presidir inquérito nem investigar crimes!' },
      ],
      lacunas: ['policiamento ostensivo e comunitário', 'polícia judiciária', 'Ministério Público'],
      disciplinaId: 'legislacao-guarda',
      topicoRelacionado: 'Jurisprudência STF sobre Guardas Municipais',
      incidencia: 'ALTISSIMA',
      atualizacao: 'STF Tema 656 (2025)',
    },
  ],
  'lep-lei-7210': [
    {
      id: 'lep-art122-14843',
      numero: 'LEP, Arts. 112 e 122 (redação de 2026)',
      epigrafe: 'Saída Temporária Restrita e Exame Criminológico Obrigatório',
      texto:
        'A Lei nº 14.843/2024 restringiu a saída temporária para visita à família, mantendo-a apenas para frequência a curso supletivo profissionalizante ou de ensino médio/superior. Ademais, restabeleceu a obrigatoriedade do exame criminológico para progressão de regime, observando-se as frações do art. 112 na redação das Leis nº 15.358/2026 e nº 15.402/2026: de 1/6 (regra geral) a 85% (reincidente em hediondo com morte), com 75% para o primário condenado por feminicídio.',
      grifos: [
        { trecho: 'exame criminológico para progressão de regime', tipo: 'PEGADINHA', nota: 'A Lei 14.843/2024 acabou com a regra antiga que dispensava o exame criminológico!' },
      ],
      lacunas: ['14.843/2024', 'exame criminológico', '75%'],
      disciplinaId: 'execucao-penal',
      topicoRelacionado: 'LEP Atualizada (2026)',
      incidencia: 'ALTISSIMA',
      atualizacao: 'Leis nº 14.843/2024, 15.358/2026 e 15.402/2026',
    },
    {
      id: 'lep-art52-rdd',
      numero: 'LEP, Art. 52 (Pacote Anticrime)',
      epigrafe: 'Regime Disciplinar Diferenciado (RDD) — Até 2 Anos',
      texto:
        'O RDD possui duração máxima de até 2 (dois) anos, sem prejuízo de repetição da sanção por nova falta grave de mesma espécie. Prevê recolhimento em cela individual, visitas quinzenais de 2 pessoas em instalações que impeçam contato físico, banho de sol diário de 2 horas em grupos de até 4 presos, fiscalização da correspondência e entrevistas monitoradas, exceto as do defensor.',
      grifos: [
        { trecho: 'duração máxima de até 2 (dois) anos', tipo: 'PRAZO', nota: 'Antes do Pacote Anticrime eram 360 dias. Nova falta grave permite repetir a sanção. A prorrogação de 1 em 1 ano vale quando persistem o alto risco ou o vínculo com o grupo criminoso (§ 4º).' },
      ],
      lacunas: ['2 (dois) anos', 'cela individual', 'quinzenais', '2 horas'],
      disciplinaId: 'execucao-penal',
      topicoRelacionado: 'RDD na Lei de Execução Penal',
      incidencia: 'ALTISSIMA',
    },
  ],
  'cpm-cppm': [
    {
      id: 'cpm-art149-187',
      numero: 'CPM, Arts. 149 e 187',
      epigrafe: 'Motim, Revolta e Deserção',
      texto:
        'Reunirem-se militares agindo contra a ordem recebida de superior, ou negando-se a cumpri-la: Motim (art. 149, I, com outras três condutas nos incisos II a IV). Se os agentes estavam armados: Revolta (art. 149, parágrafo único). Ausentar-se o militar, sem licença, da unidade em que serve, por mais de 8 (oito) dias: Deserção (art. 187).',
      grifos: [
        { trecho: 'agentes estavam armados: Revolta', tipo: 'PEGADINHA', nota: 'Motim = desarmados; Revolta = ARMADOS, no mesmo artigo 149. O art. 150 é outro crime: organização de grupo para a prática de violência. Deserção = MAIS de 8 dias (consuma-se no 9º dia).' },
      ],
      lacunas: ['Motim', 'armados', 'Revolta', 'mais de 8 (oito) dias'],
      disciplinaId: 'direito-penal-militar',
      topicoRelacionado: 'Crimes Militares em Espécie',
      incidencia: 'ALTISSIMA',
    },
  ],
  'legislacao-estadual-ma': [
    {
      id: 'ma-lei-6107-posse-exerc',
      numero: 'Lei MA nº 6.107/1994 (Estatuto Civil MA)',
      epigrafe: 'Posse (30 dias) e Exercício (30 dias) no Estado do Maranhão',
      texto:
        'Aplica-se subsidiariamente à Polícia Civil do Maranhão (Lei nº 8.508/2006). No Estado do Maranhão, a posse ocorrerá em até 30 dias da publicação do ato de provimento, e o prazo para entrada em exercício é de 30 dias contados da posse — distinto dos 5 dias úteis da Lei Municipal nº 1.593/2015 de Imperatriz.',
      grifos: [
        { trecho: '30 dias contados da posse', tipo: 'PRAZO', nota: 'Compare: Estado do MA (Lei 6.107/94) = 30d posse / 30d exercício; Imperatriz (Lei 1.593/15) = 30d posse / 5 dias úteis para o exercício!' },
      ],
      lacunas: ['8.508/2006', '30 dias', '5 dias úteis'],
      disciplinaId: 'legislacao-estadual',
      topicoRelacionado: 'Estatuto Civil MA vs. Imperatriz',
      incidencia: 'ALTISSIMA',
    },
  ],
  'legislacao-municipal-itz': [
    {
      id: 'itz-lei-1593-prazos-pad',
      numero: 'Lei Municipal nº 1.593/2015, arts. 12 e 14',
      epigrafe: 'Posse e exercício em Imperatriz',
      texto:
        'Art. 12, § 1º A posse ocorrerá no prazo de até 30 (trinta) dias contados a partir da apresentação do respectivo servidor, ressalvados os casos de força maior. § 2º A posse poderá dar-se mediante procuração específica. Art. 14. Depois da posse, o servidor terá o prazo de até 05 (cinco) dias úteis para entrar em exercício, contados da data da posse.',
      grifos: [
        { trecho: '05 (cinco) dias úteis', tipo: 'PRAZO', nota: 'Na União (Lei 8.112/1990) são 15 dias. Em Imperatriz são 5 dias úteis.' },
        { trecho: 'procuração específica', tipo: 'EXCECAO', nota: 'A posse não exige presença pessoal.' },
      ],
      lacunas: ['30 (trinta) dias', 'procuração específica', '05 (cinco) dias úteis'],
      disciplinaId: 'legislacao-municipal',
      topicoRelacionado: 'Ingresso no serviço municipal',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'itz-lei-1593-estagio',
      numero: 'Lei Municipal nº 1.593/2015, art. 20',
      epigrafe: 'Estágio probatório de 36 meses',
      texto:
        'Ao entrar em exercício, o servidor nomeado para cargo de provimento efetivo ficará sujeito a estágio probatório por período de 36 (trinta e seis) meses, observados os seguintes fatores: I – assiduidade; II – disciplina; III – capacidade de iniciativa; IV – produtividade; V – responsabilidade. § 2º Os servidores em estágio probatório não farão jus a licença para tratamento de interesses particulares.',
      grifos: [
        { trecho: '36 (trinta e seis) meses', tipo: 'PRAZO', nota: 'É o mesmo tempo da estabilidade constitucional: 3 anos.' },
        { trecho: 'não farão jus a licença para tratamento de interesses particulares', tipo: 'PEGADINHA', nota: 'A banca pode dizer que o servidor em estágio obtém essa licença sem remuneração.' },
      ],
      lacunas: ['36 (trinta e seis) meses', 'capacidade de iniciativa', 'responsabilidade'],
      disciplinaId: 'legislacao-municipal',
      topicoRelacionado: 'Estágio probatório municipal',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'itz-lei-1593-penalidades',
      numero: 'Lei Municipal nº 1.593/2015, arts. 107 e 110',
      epigrafe: 'Só três penalidades; suspensão de até 3 dias',
      texto:
        'Art. 107. São penalidades disciplinares: I – advertência; II – suspensão; III – demissão. Art. 110. Suspensão é o ato jurídico fundamentado, expedido pelo superior hierárquico, que afasta o servidor da atividade laboral por período não superior a 03 (três) dias consecutivos, e será aplicada em face de servidor que faltar ao serviço reiteradas vezes, sem justificativa plausível.',
      grifos: [
        { trecho: '03 (três) dias consecutivos', tipo: 'PEGADINHA', nota: 'Noventa dias é o limite da Lei 8.112/1990, não o de Imperatriz.' },
        { trecho: 'advertência; II – suspensão; III – demissão', tipo: 'PEGADINHA', nota: 'Cassação de aposentadoria não está na lista municipal.' },
      ],
      lacunas: ['advertência', 'demissão', '03 (três) dias consecutivos'],
      disciplinaId: 'legislacao-municipal',
      topicoRelacionado: 'Penalidades disciplinares municipais',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'itz-lei-1593-prescricao',
      numero: 'Lei Municipal nº 1.593/2015, arts. 117, 126 e 147',
      epigrafe: 'Prescrição, PAD e sindicância',
      texto:
        'Art. 117. A ação disciplinar prescreverá: I – em 05 (cinco) anos, quanto às infrações puníveis com demissão; II – em 02 (dois) anos, quanto à suspensão; III – em 180 (cento e oitenta) dias, quanto à advertência. Art. 126. O prazo para a conclusão do processo disciplinar será de 60 (sessenta) dias, podendo ser prorrogado uma única vez. Art. 147. A sindicância terá duração de 30 (trinta) dias, podendo ser prorrogada uma única vez.',
      grifos: [
        { trecho: 'prorrogado uma única vez', tipo: 'PRAZO', nota: 'A mesma regra vale para o PAD e para a sindicância.' },
        { trecho: '180 (cento e oitenta) dias', tipo: 'PRAZO', nota: 'Prescrição da advertência.' },
      ],
      lacunas: ['05 (cinco) anos', '60 (sessenta) dias', '30 (trinta) dias'],
      disciplinaId: 'legislacao-municipal',
      topicoRelacionado: 'Prescrição e processo disciplinar municipal',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'itz-lom-emenda',
      numero: 'Lei Orgânica de Imperatriz, arts. 23 e 28',
      epigrafe: 'Emenda à Lei Orgânica, sanção e veto',
      texto:
        'Art. 23, § 1º A proposta de emenda à Lei Orgânica será discutida e votada em dois turnos, com interstício mínimo de 10 (dez) dias, considerando-se aprovada se obtiver, em cada um, 2/3 (dois terços) dos votos dos membros da Câmara. § 2º A emenda à Lei Orgânica Municipal será promulgada pela Mesa da Câmara. Art. 28, § 1º Decorrido o prazo de 15 (quinze) dias úteis, o silêncio do Prefeito Municipal importará em sanção.',
      grifos: [
        { trecho: 'promulgada pela Mesa da Câmara', tipo: 'PEGADINHA', nota: 'O Prefeito não sanciona nem veta emenda à Lei Orgânica.' },
        { trecho: 'silêncio do Prefeito Municipal importará em sanção', tipo: 'EXCECAO', nota: 'Não existe veto tácito.' },
      ],
      lacunas: ['dois turnos', '2/3 (dois terços)', '15 (quinze) dias úteis'],
      disciplinaId: 'legislacao-municipal',
      topicoRelacionado: 'Lei Orgânica do Município',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'itz-posturas-processo',
      numero: 'Lei Municipal nº 850/1997 (Código de Posturas), arts. 110 e 115',
      epigrafe: 'Notificação preliminar e defesa',
      texto:
        'Art. 110. Verificando-se infração a lei ou regulamento municipal, e sempre que se constate não implicar em prejuízo iminente para a comunidade, será expedida, contra o infrator, notificação preliminar. § 1º O prazo para a regularização da situação não deve exceder o máximo de 30 (trinta) dias. Art. 115. O infrator terá o prazo de 7 (sete) dias para apresentar defesa, devendo fazê-la em requerimento dirigido ao Prefeito. Parágrafo único. Não caberá defesa contra notificação preliminar.',
      grifos: [
        { trecho: 'Não caberá defesa contra notificação preliminar', tipo: 'PEGADINHA', nota: 'A defesa é contra o auto de infração.' },
        { trecho: '7 (sete) dias', tipo: 'PRAZO', nota: 'Depois, a multa é paga em 5 dias.' },
      ],
      lacunas: ['notificação preliminar', '30 (trinta) dias', '7 (sete) dias'],
      disciplinaId: 'legislacao-municipal',
      topicoRelacionado: 'Código de Posturas',
      incidencia: 'ALTA',
    },
  ],
};
