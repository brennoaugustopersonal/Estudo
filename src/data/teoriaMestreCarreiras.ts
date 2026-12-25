import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Complementos doutrinários e pegadinhas extras para os 32 tópicos de:
 * - história e geografia de Imperatriz e Maranhão (5)
 * - legislação municipal de Imperatriz — Lei 1.593/2015 e Posturas (4)
 * - estatuto das guardas municipais — Lei 13.022/2014 e STF (4)
 * - estatuto PCMA (Lei 8.508/2006), Lei 6.107/1994 e leis policiais (5)
 * - execução penal — LEP 7.210/84 e reformas 2019–2024 (7)
 * - direito militar — PMMA Lei 6.513/95, CPM e CPPM (7)
 *
 * Separação rigorosa: legislação estadual/municipal do Maranhão apenas
 * (nunca mesclar dispositivos do Tocantins como regra aplicável ao MA).
 */
export const TEORIA_MESTRE_CARREIRAS: Record<string, ComplementoMestreTopico> = {
  // === HISTÓRIA E GEOGRAFIA DE IMPERATRIZ E MARANHÃO (5) ===
  'fundacao-imperatriz': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A Lei Provincial nº 398, de 27 de agosto de 1856, criou a Vila Nova da Imperatriz, com território desmembrado de Chapada (atual Grajaú).',
        pegadinha: 'Afirmar que a lei de 1856 já elevou Imperatriz a cidade, o que só ocorreu em 1924.',
      },
      {
        certo: 'A data de 16 de julho de 1852 marca a fundação do povoado; a elevação à categoria de cidade ocorreu em 22 de abril de 1924.',
        pegadinha: 'Confundir o ano de fundação (1852) com o ano da emancipação como cidade (1924) ou atribuir a fundação diretamente ao governo republicano.',
      },
    ],
    dicasExtras: [
      'Em provas da FSADU/Consulplan/FGV para GMI e SETRAN, memorize a tríade 1852 (Frei Manoel Procópio) → 1856 (Vila / Lei 398) → 1924 (Cidade / Lei 1.179).',
    ],
  },

  'geografia-imperatriz-tocantins': {
    secoesExtras: [
      {
        titulo: '4. Limites Intermunicipais e Divisa Interestadual na Bacia do Tocantins',
        conteudo:
          'Situada no oeste maranhense (Região Imediata de Imperatriz), a cidade ocupa a margem direita do rio Tocantins, que atua como limite natural com o município de São Miguel do Tocantins (estado do Tocantins), ligado pela Ponte Dom Affonso Felippe Gregory. Dentro do território maranhense, Imperatriz limita-se com Cidelândia (norte), São Francisco do Brejão (nordeste), João Lisboa e Senador La Rocque (leste), Davinópolis (sudeste) e Governador Edison Lobão (sul). O relevo predomina em planícies aluviais próximas ao rio e chapadões/tabuleiros sedimentares afastados da calha fluvial, com altitude média em torno de 95 m. O clima é tropical úmido com estação seca bem definida (Aw de Köppen), apresentando temperaturas médias anuais elevadas (cerca de 26–27 °C) e regime chuvoso concentrado entre novembro e abril.',
        pontosChave: [
          'Margem DIREITA do rio Tocantins (sentido nascente–foz, ou seja, leste do rio).',
          'Ponte Dom Affonso Felippe Gregory interliga Imperatriz (MA) a São Miguel do Tocantins (TO).',
          'Afluentes urbanos relevantes: riacho Cacau, riacho Bacuri, riacho Santa Teresa e rio Bananal.',
        ],
      },
      {
        titulo: '5. Dinâmica Demográfica, Desmembramentos e Pressão Hídrica Urbana',
        conteudo:
          'Imperatriz é o segundo município mais populoso do Maranhão (atrás apenas da capital São Luís), superando 273 mil habitantes no Censo IBGE 2022. Essa posição demográfica ocorre mesmo após sucessivos desmembramentos na década de 1990 que originaram municípios vizinhos como Davinópolis, Governador Edison Lobão, Cidelândia, Vila Nova dos Martírios e São Pedro da Água Branca (além do histórico desmembramento de João Lisboa e Açailândia). A ocupação desordenada às margens do rio Tocantins e de riachos urbanos (Cacau e Bacuri) gera cheias recorrentes na estação chuvosa, desafios de drenagem urbana, contaminação de igarapés por esgotamento sanitário incompleto e necessidade de planos de contingência pela Defesa Civil e órgãos de trânsito.',
        pontosChave: [
          'Censo IBGE 2022: 2º maior município do MA em população (atrás de São Luís).',
          'Forte caráter de conurbação funcional com João Lisboa, Davinópolis e Governador Edison Lobão.',
          'Problemas ambientais recorrentes: cheias sazonais do Tocantins, assoreamento do riacho Cacau e estiagem severa com queimadas (agosto–outubro).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Imperatriz localiza-se na margem direita do rio Tocantins e faz divisa fluvial com o estado do Tocantins (São Miguel do Tocantins).',
        pegadinha: 'Dizer que Imperatriz fica na margem esquerda do rio Tocantins ou que faz divisa direta com o Pará pela ponte urbana.',
      },
      {
        certo: 'A vegetação original do município combina zonas de transição entre Cerrado e Floresta Amazônica (área de tensão ecológica), com presença de mata dos cocais (babaçu).',
        pegadinha: 'Classificar Imperatriz exclusivamente como área de Caatinga ou Mata Atlântica litorânea.',
      },
    ],
    dicasExtras: [
      'Atenção à regra hidrográfica: olhando para a foz (norte), a margem direita é o lado do Maranhão (leste) e a esquerda é o lado do Tocantins/Bico do Papagaio (oeste).',
    ],
  },

  'balaiada-maranhao': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A Balaiada ocorreu durante o Período Regencial (1838–1841), tendo sua pacificação conduzida por Luís Alves de Lima e Silva.',
        pegadinha: 'Situar a Balaiada na República Velha (junto a Canudos/Contestado) ou no Primeiro Reinado de D. Pedro I.',
      },
      {
        certo: 'A anistia concedida em 1840 não beneficiou os escravizados quilombolas liderados por Cosme Bento das Chagas.',
        pegadinha: 'Afirmar que o governo imperial decretou libertação geral dos escravizados participantes como condição de paz na Balaiada.',
      },
    ],
  },

  'mobilidade-urbana-biomas-maranhao': {
    secoesExtras: [
      {
        titulo: '5. Mobilidade Urbana, Lei 12.587/2012 e Gargalos Viários em Imperatriz',
        conteudo:
          'Sob a ótica da Política Nacional de Mobilidade Urbana (Lei 12.587/2012), o planejamento viário municipal deve priorizar modos não motorizados sobre os motorizados e o transporte público coletivo sobre o individual motorizado. Em Imperatriz, os principais desafios de trânsito envolvem o conflito entre o tráfego pesado rodoviário da BR-010 (travessia urbana que corta bairros adensados) e o fluxo local de automóveis e motocicletas, a baixa capilaridade cicloviária, o estacionamento irregular no centro comercial (Calçadão e Getúlio Vargas/Dorgival Pinheiro de Sousa) e a necessidade de integração entre sinalização, fiscalização da SETRAN e transporte coletivo.',
        pontosChave: [
          'Prioridade legal (Lei 12.587/2012): não motorizados > motorizados; transporte coletivo > individual.',
          'Gargalo crítico local: travessia urbana da BR-010 e alto índice de sinistros envolvendo motocicletas.',
          'Anel Viário: obra estratégica planejada para desviar cargas pesadas do eixo central urbano.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Política Nacional de Mobilidade Urbana (Lei 12.587/2012) determina prioridade dos modos não motorizados e do transporte público coletivo.',
        pegadinha: 'Dizer que o plano municipal de mobilidade deve priorizar o alargamento viário para automóveis particulares em detrimento de pedestres e ciclistas.',
      },
      {
        certo: 'O Maranhão abriga transição entre Amazônia, Cerrado e Caatinga (Mata dos Cocais), e não floresta exclusivamente temperada ou Pampas.',
        pegadinha: 'Trocar o bioma característico do sul maranhense (Cerrado) por Mata Atlântica ou Pantanal.',
      },
    ],
  },

  'geo-logistica-maranhao-tocantina': {
    secoesExtras: [
      {
        titulo: '5. Reorganização Regional IBGE 2017 e Divisão Sócio-Econômica Estadual',
        conteudo:
          'Desde 2017, o IBGE substituiu as antigas mesorregiões e microrregiões por Regiões Geográficas Intermediárias (RGI) e Imediatas. No Maranhão, destacam-se cinco RGIs: São Luís, Santa Inês–Bacabal, Caxias, Presidente Dutra e Imperatriz (esta última agregando o sudoeste maranhense, abrangendo regiões imediatas como Imperatriz, Açailândia, Balsas e Barra do Corda). Em concursos regionais, é essencial distinguir a Região Metropolitana do Sudoeste Maranhense (criada por lei estadual complementar com polo em Imperatriz) do conceito estadual da Grande Ilha (São Luís, São José de Ribamar, Paço do Lumiar e Raposa).',
        pontosChave: [
          'Divisão IBGE vigente (2017): Regiões Geográficas Intermediárias e Imediatas (não mais meso/microrregiões).',
          'Fronteira agrícola MATOPIBA: Maranhão (sul), Tocantins, Piauí e Bahia.',
          'Contraste regional: baixo IDHM em parte dos municípios rurais contrastando com maior dinamismo de PIB per capita em polos como Balsas, Açailândia, Imperatriz e São Luís.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Estrada de Ferro Carajás liga o sudeste paraense ao litoral de São Luís (Complexo Portuário Itaqui / Ponta da Madeira), passando pelo oeste maranhense (Açailândia).',
        pegadinha: 'Afirmar que a Estrada de Ferro Carajás tem destino final no Porto de Paranaguá ou de Santos.',
      },
      {
        certo: 'A divisão regional atual adotada oficialmente pelo IBGE (desde 2017) organiza o território em Regiões Geográficas Intermediárias e Imediatas.',
        pegadinha: 'Tratar as antigas mesorregiões e microrregiões de 1989 como a divisão oficial vigente pós-2017.',
      },
    ],
  },




  // === ESTATUTO DAS GUARDAS — LEI 13.022/2014 (4) ===
  'guardas-principios-competencias': {
    secoesExtras: [
      {
        titulo: '5. Limites Constitucionais: Guardas vs. Polícia Civil e Polícia Militar',
        conteudo:
          'As Guardas Municipais NÃO têm atribuição de polícia judiciária nem de investigação criminal (reservadas às Polícias Civis e à Polícia Federal — art. 144, §§1º e 4º). Também não se sujeitam a regulamentos disciplinares de natureza militar (art. 14, parágrafo único, da Lei 13.022/2014), sendo instituições de caráter CIVIL, uniformizadas e armadas conforme previsto em lei. A guarda municipal NÃO pode instaurar inquérito policial, colher termo de oitiva investigativa nem requerer prisão preventiva diretamente ao juiz. Sua atuação diante de ilícito penal em flagrante resume-se à contenção proporcional, preservação da cadeia de custódia/local e imediata condução à autoridade policial competente.',
        pontosChave: [
          'Caráter estritamente CIVIL — vedada submissão a regulamentos disciplinares militares.',
          'Vedada atividade de polícia judiciária (investigação criminal/inquérito).',
          'A denominação "Guarda Civil Municipal" ou "Guarda Municipal" não altera sua natureza civil (art. 22).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Os princípios mínimos do art. 3º da Lei 13.022/2014 são proteção dos direitos humanos, preservação da vida, patrulhamento preventivo, compromisso com a evolução social da comunidade e uso progressivo da força.',
        pegadinha: 'Incluir "hierarquia e disciplina militares" ou "investigação de crimes locais" entre os princípios mínimos do art. 3º.',
      },
      {
        certo: 'Os bens municipais protegidos pela Guarda Municipal abrangem os de uso comum, os de uso especial e os dominiais (art. 4º, parágrafo único).',
        pegadinha: 'Limitar a atuação da Guarda exclusivamente a prédios da Prefeitura (uso especial), excluindo praças e vias públicas.',
      },
    ],
  },

  'criacao-investidura-controle-13022': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A corregedoria (controle interno) é obrigatória nos municípios com guarda armada, independentemente de o efetivo ultrapassar 50 servidores.',
        pegadinha: 'Dizer que municípios com até 50 guardas armados estão dispensados de instituir corregedoria.',
      },
      {
        certo: 'A guarda municipal subordina-se ao Chefe do Poder Executivo municipal (Prefeito), e o limite de efetivo para cidades entre 50.001 e 500.000 habitantes é de 0,3% da população.',
        pegadinha: 'Vincular hierarquicamente a Guarda Municipal à Polícia Militar ou aplicar o percentual de 0,4% para Imperatriz.',
      },
    ],
  },

  'porte-arma-susp-jurisprudencia-gmi': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'O STF afastou o corte populacional do Estatuto do Desarmamento, permitindo porte de arma a guardas de municípios de qualquer porte, desde que preenchidos os requisitos legais e de controle.',
        pegadinha: 'Sustentar que em municípios entre 50 mil e 500 mil habitantes o guarda municipal é constitucionalmente proibido de portar arma fora de serviço.',
      },
      {
        certo: 'O reconhecimento das Guardas Municipais como integrantes do Sistema de Segurança Pública ocorreu via ADPF 995 (STF, 2023) e Lei do SUSP (13.675/2018).',
        pegadinha: 'Dizer que a ADPF 995 transformou as Guardas Municipais em órgãos de polícia judiciária com poder para instaurar inquérito.',
      },
    ],
  },

  'gmi-stf-re608588-poder-policia-2025': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'No Tema 656 (RE 608.588, 2025), o STF legitimou o policiamento ostensivo comunitário pelas Guardas Municipais e submeteu-as ao controle externo do Ministério Público.',
        pegadinha: 'Afirmar que o STF isentou as Guardas Municipais do controle externo do Ministério Público ou autorizou investigação criminal preliminar.',
      },
      {
        certo: 'A validação do policiamento ostensivo comunitário não dispensa o requisito da fundada suspeita objetiva para busca pessoal (art. 244 do CPP).',
        pegadinha: 'Dizer que o Tema 656 autorizou abordagens e revistas pessoais aleatórias sem qualquer fundada suspeita concreta.',
      },
    ],
    jurisprudenciaExtra: [
      'STF, RE 608.588 (Tema 656, 2025): constitucional o policiamento ostensivo comunitário pelas GMs, vedada polícia judiciária e sujeito ao controle externo do MP.',
    ],
  },

  // === ESTATUTO PCMA (LEI 8.508/2006) & LEIS POLICIAIS (5) ===
  'estatuto-pcma-8508': {
    secoesExtras: [
      {
        titulo: '4. Remoção, jornada e acumulação (arts. 14 e 23 a 27)',
        conteudo:
          'A remoção pode ser a pedido, por permuta ou de ofício, sempre fundamentada no interesse do serviço (art. 23). Na remoção de ofício com mudança de sede há ajuda de custo. O período de trânsito é de 24 horas sem mudança de sede e de 10 dias com mudança (art. 23, § 5º). O dirigente de entidade de classe não pode ser removido até um ano depois do mandato, salvo a pedido ou por permuta (art. 23, § 6º). O exercício é de no mínimo 40 horas semanais, e a acumulação só cabe nos casos da Constituição, com horários compatíveis (art. 14).',
        pontosChave: [
          'Remoção usada como castigo é desvio de finalidade, e o ato é nulo.',
          'Participar de sociedade comercial é falta punida com demissão, exceto como acionista, cotista ou comanditário (art. 58, XV).',
          'O nome "Oficial Investigador" vem da lei nacional (Lei nº 14.735/2023) e está no edital de 2026 da PC-MA. A Lei nº 4.653/2025, que unificou agente e escrivão, é do Tocantins.',
        ],
      },
      {
        titulo: '5. Carteira funcional, porte, prisão especial e recompensas (arts. 43 a 49)',
        conteudo:
          'A carteira funcional tem fé pública em todo o território nacional e dá direito ao porte de arma (art. 43). O aposentado recebe carteira própria e mantém o porte (art. 44). Ela é recolhida em caso de morte, cassação da aposentadoria, uso indevido da arma ou conduta incompatível (art. 45). O policial preso fica em prisão especial até o trânsito em julgado e, depois da condenação, cumpre a pena em estabelecimento próprio para ex-policiais, se houver (arts. 46 e 47). As recompensas são o louvor por bom comportamento, o elogio e as condecorações (art. 49).',
        pontosChave: [
          'O louvor é lançado de ofício a cada 5 anos de efetivo exercício sem punição.',
          'Cumprir os deveres comuns do cargo não é motivo para elogio (art. 49, § 2º, IV).',
          'A presidência do inquérito é do delegado. O investigador faz diligências, cumpre mandados e preserva a prova.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'No Estado do Maranhão, a Lei 8.508/2006 rege a Polícia Civil e tem aplicação subsidiária do Estatuto dos Servidores do MA (Lei 6.107/1994).',
        pegadinha: 'Aplicar ao Investigador da PCMA dispositivos da Lei 8.112/90 (federal) ou da Lei 3.461/2019 (Tocantins) como se fossem normas do Maranhão.',
      },
      {
        certo: 'A presidência do inquérito policial e o indiciamento são atos privativos do Delegado de Polícia (Lei 12.830/2013 e art. 144, §4º, CF/88).',
        pegadinha: 'Atribuir ao Investigador de Polícia competência para presidir inquérito policial e lavrar ato formal de indiciamento.',
      },
    ],
  },

  'lei-maria-da-penha-desarmamento': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Após a Lei 14.994/2024, o crime de descumprimento de medida protetiva (art. 24-A da LMP) tem pena de reclusão de 2 a 5 anos e multa, vedando fiança pelo delegado.',
        pegadinha: 'Dizer que o descumprimento de MPU continua punido com detenção de 3 meses a 2 anos e admite fiança na delegacia.',
      },
      {
        certo: 'Na Lei 8.072/90 (com redação da Lei 13.964/2019), apenas a posse ou porte ilegal de arma de fogo de uso PROIBIDO figura expressamente como crime hediondo.',
        pegadinha: 'Classificar a posse irregular de arma de uso permitido (art. 12) ou toda arma de uso restrito como hediondos na literalidade da Lei 8.072/90.',
      },
    ],
    jurisprudenciaExtra: [
      'STJ, Súmula 536: a suspensão condicional do processo e a transação penal não se aplicam na hipótese de delitos sujeitos ao rito da Lei Maria da Penha.',
      'STJ, Súmula 589: é inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas.',
    ],
  },

  'cadeia-custodia-provas': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A coleta de vestígios será realizada preferencialmente por perito oficial (art. 158-C do CPP).',
        pegadinha: 'Dizer que apenas o delegado de polícia pode realizar a coleta, sob pena de nulidade absoluta insanável.',
      },
      {
        certo: 'A ordem legal do início da cadeia de custódia (art. 158-B) é Reconhecimento → Isolamento → Fixação → Coleta → Acondicionamento.',
        pegadinha: 'Inverter a sequência colocando "Coleta" antes de "Isolamento" e "Fixação".',
      },
    ],
  },

  'estatuto-servidores-maranhao-6107': {
    secoesExtras: [
      {
        titulo: '4. Estrutura e Aplicação Subsidiária da Lei Estadual nº 6.107/1994 (MA)',
        conteudo:
          'A Lei Estadual nº 6.107/1994 é o Estatuto dos Servidores Públicos Civis do Estado do Maranhão, aplicável de forma geral aos servidores estaduais maranhenses e de modo subsidiário aos policiais civis (PCMA — Lei 8.508/2006) e policiais penais estaduais (no que não colidir com seus estatutos específicos). Assim como os regimes estatutários modernos, proíbe prestação de serviços gratuitos salvo previstos em lei, adota o concurso público como porta de entrada para cargos efetivos, fixa o estágio probatório de 3 anos (adequado à EC 19/1998) e regula direitos, vantagens, licenças e o regime disciplinar (advertência, repreensão, suspensão, demissão, cassação de aposentadoria ou disponibilidade e destituição do cargo em comissão).',
        pontosChave: [
          'Lei 6.107/1994 = MARANHÃO (nunca confundir com a Lei 1.818/2007 do Tocantins!).',
          'Prazo clássico de posse: 30 dias da publicação do ato (prorrogável conforme lei estadual).',
          'Responsabilidade tríplice e independente: civil, penal e administrativa.',
        ],
      },
      {
        titulo: '5. Independência das Instâncias e Hipóteses de Comunicação Obrigatória',
        conteudo:
          'As sanções civis, penais e administrativas são independentes entre si e podem cumular-se (art. correlato do estatuto estadual). Contudo, a responsabilidade administrativa do servidor será afastada no caso de absolvição criminal que negue a EXISTÊNCIA DO FATO ou a sua AUTORIA (mnemônico NE-F-A). Absolvição penal por falta de provas (art. 386, VII, CPP) ou por atipicidade penal NÃO impede punição administrativa pelo mesmo fato (ex.: resíduo administrativo de falta funcional). A responsabilidade civil perante terceiros segue a teoria do risco administrativo (art. 37, §6º, CF/88): Estado responde objetivamente e exerce ação de regresso contra o servidor somente em caso de dolo ou culpa.',
        pontosChave: [
          'Absolvição criminal só trava o PAD se negar o FATO ou a AUTORIA (nunca por falta de provas!).',
          'Ação de regresso contra o servidor: responsabilidade subjetiva (exige dolo ou culpa).',
          'Demissão por improbidade ou crime contra a Administração implica indisponibilidade dos bens e ressarcimento ao erário.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A absolvição penal por insuficiência de provas não impede a aplicação de sanção disciplinar administrativa pelo mesmo fato.',
        pegadinha: 'Afirmar que qualquer sentença penal absolutória vincula a esfera administrativa e anula automaticamente o PAD.',
      },
      {
        certo: 'A Lei 6.107/1994 é o Estatuto dos Servidores Civis do Maranhão, aplicando-se subsidiariamente à Polícia Civil do MA (Lei 8.508/2006).',
        pegadinha: 'Tratar a Lei 8.112/1990 (servidores federais) como o estatuto aplicável diretamente aos servidores civis estaduais do Maranhão.',
      },
    ],
  },

  'pcma-regime-disciplinar-pad-8508': {
    secoesExtras: [
      {
        titulo: '4. Processo sumário, julgamento e recursos (arts. 113 a 150)',
        conteudo:
          'Acumulação ilícita, inassiduidade habitual e abandono de cargo seguem processo sumário, com comissão de 2 servidores estáveis, defesa em 5 dias e conclusão em 30 dias, prorrogáveis por até 15 (arts. 113 a 122). Na acumulação, a opção feita até o último dia da defesa mostra boa-fé e vale como pedido de exoneração do outro cargo (art. 120). Demissão e cassação são decididas pelo Governador (art. 126, parágrafo único). A autoridade segue o relatório da comissão, salvo se ele contrariar as provas; nesse caso pode agravar, abrandar ou isentar, com motivação (art. 127). Recurso e reconsideração têm prazo de 30 dias e efeito suspensivo (arts. 135 e 137).',
        pontosChave: [
          'Revisão: cabe a qualquer tempo, com fato novo, e não pode agravar a pena (arts. 142 e 149). O ônus da prova é de quem pede (art. 150).',
          'Dizer apenas que a pena é injusta não autoriza a revisão (art. 144).',
          'Julgar fora do prazo não anula o processo (art. 130).',
        ],
      },
      {
        titulo: '5. Prescrição (arts. 69 e 70)',
        conteudo:
          'A ação disciplinar prescreve em 180 dias para advertência e repreensão, em 2 anos para suspensão e em 5 anos para demissão, cassação e destituição. Se a falta também é crime, vale o prazo da lei penal (art. 70). A lei estadual conta o prazo da data do fato ou do conhecimento pela administração. O STJ, na Súmula 635, trata da lei federal e conta do conhecimento pela autoridade competente. A abertura de sindicância ou de processo interrompe o prazo, e o sobrestamento o suspende (art. 70, § 3º).',
        pontosChave: [
          'Interromper é recomeçar a contagem; suspender é parar e continuar de onde estava.',
          'Também extinguem a punibilidade a morte do policial e a lei que deixa de considerar o fato como falta (art. 69).',
          'Na falta permanente ou continuada, o prazo corre do dia em que ela cessa (art. 70, § 2º).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'É lícita a prova emprestada no processo disciplinar, se autorizada pelo juízo competente e respeitados o contraditório e a ampla defesa (Súmula 591 do STJ).',
        pegadinha: 'Dizer que interceptação telefônica autorizada na esfera penal nunca pode ser usada em processo disciplinar.',
      },
      {
        certo: 'Só a suspensão de até 30 dias pode ser convertida em multa, e o servidor precisa ser primário (art. 63, parágrafo único).',
        pegadinha: 'Estender a multa à suspensão de 90 dias ou ao servidor reincidente.',
      },
    ],
  },

  // === EXECUÇÃO PENAL — LEP 7.210/1984 E REFORMAS (7) ===
  'lep-orgaos-classificacao-assistencias': {
    secoesExtras: [
      {
        titulo: '5. As Seis Assistências (Art. 11 LEP) e Presos Provisórios',
        conteudo:
          'O art. 11 da LEP assegura seis espécies de assistência ao preso e ao internado — mnemônico M-S-J-E-S-R: Material (alimentação, vestuário e instalações higiênicas), à Saúde (médica, farmacêutica e odontológica, preventiva e curativa), Jurídica (gratuita pela Defensoria Pública), Educacional (instrução escolar obrigatória até o ensino fundamental e formação profissional), Social e Religiosa (facultativa, vedada imposição). É egresso o liberado definitivo, por 1 ano a contar da saída, e o liberado condicional, durante o período de prova (art. 26). A ajuda de alojamento e alimentação dura 2 meses, prorrogáveis uma única vez se ele comprovar empenho em conseguir emprego (art. 25). Preso provisório tem direito a todas as assistências compatíveis e a ficar separado do preso condenado.',
        pontosChave: [
          '6 assistências (M-S-J-E-S-R): Material, Saúde, Jurídica, Educacional, Social e Religiosa.',
          'Ensino fundamental: obrigatório na prisão. Ensino médio: implantação progressiva.',
          'Egresso: liberado definitivo por 1 ano + liberado condicional durante o período de prova. O que se prorroga uma vez são os 2 meses de alojamento e alimentação.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A recusa do condenado à identificação obrigatória do perfil genético nas hipóteses do art. 9º-A da LEP constitui falta grave.',
        pegadinha: 'Dizer que a coleta de DNA prevista no art. 9º-A é sempre facultativa em nome da proibição absoluta à autoincriminação.',
      },
      {
        certo: 'É egresso o liberado definitivo, por 1 ano a contar da saída, e o liberado condicional, durante o período de prova (LEP, art. 26).',
        pegadinha: 'Dizer que o prazo de 1 ano é prorrogável. A prorrogação é a dos 2 meses de alojamento e alimentação (art. 25, parágrafo único).',
      },
    ],
  },

  'lep-faltas-sancoes-rdd': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A tentativa de fuga ou outra falta disciplinar pune-se com a sanção correspondente à falta consumada (art. 49, parágrafo único, LEP).',
        pegadinha: 'Aplicar a redução de 1/3 a 2/3 da tentativa do Código Penal às sanções disciplinares da LEP.',
      },
      {
        certo: 'O RDD (art. 52 da LEP) tem duração máxima de até 2 anos e exige decisão judicial fundamentada, ouvido previamente o MP e a defesa.',
        pegadinha: 'Dizer que o diretor do presídio pode decretar RDD unilateralmente por até 360 dias sem apreciação judicial.',
      },
    ],
  },

  'lep-progressao-remicao-saida': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A prática de falta grave pode acarretar revogação de até 1/3 (um terço) do tempo remido, reiniciando a contagem a partir da infração (art. 127 LEP).',
        pegadinha: 'Afirmar que a falta grave provoca a perda automática e integral (100%) de todos os dias remidos.',
      },
      {
        certo: 'A Lei 14.843/2024 vedou a saída temporária para visita à família, preservando-a apenas para frequência a cursos (supletivo profissionalizante, médio ou superior).',
        pegadinha: 'Dizer que a Lei 14.843/2024 extinguiu 100% das hipóteses de saída temporária, inclusive para estudo, ou que permitiu saída em regime fechado.',
      },
    ],
    jurisprudenciaExtra: [
      'STJ, Súmula 535: a prática de falta grave não interrompe o prazo para fim de comutação de pena ou indulto.',
      'STJ, Súmula 441: a falta grave não interrompe o prazo para obtenção de livramento condicional.',
    ],
  },

  'policia-penal-ma-federal-mandela': {
    secoesExtras: [
      {
        titulo: '5. Regras de Mandela (ONU, 2015) e Princípio da Dignidade no Cárcere',
        conteudo:
          'As Regras Mínimas das Nações Unidas para o Tratamento de Reclusos (Regras de Mandela, revisão de 2015) são diretrizes internacionais de soft law amplamente adotadas pelo STF e CNJ na leitura constitucional da execução penal. Entre seus comandos essenciais: proibição absoluta de tortura, castigos corporais, colocação em cela escura e sanções cruéis/degradantes; limitação do confinamento solitário prolongado (definido como superior a 15 dias consecutivos — proibido!); vedação a algemas ou correntes como forma de punição; separação entre presos provisórios e condenados, bem como entre homens e mulheres e adultos e jovens; garantia de acesso a advogado, água potável, luz natural e assistência médica equivalente à da comunidade externa.',
        pontosChave: [
          'Confinamento solitário prolongado (>15 dias consecutivos): expressamente proibido pelas Regras de Mandela.',
          'Proibição de uso de algemas como castigo disciplinar (STF SV 11 segue lógica convergente).',
          'Equivalência médica: saúde prisional deve seguir padrão equivalente ao oferecido fora do cárcere.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'As Polícias Penais vinculam-se ao órgão administrador do sistema penal do ente federado e atuam na segurança dos estabelecimentos penais.',
        pegadinha: 'Subordinar a Polícia Penal estadual à Polícia Civil ou atribuir-lhe investigação criminal de delitos externos.',
      },
      {
        certo: 'As Regras de Mandela classificam o confinamento solitário superior a 15 dias consecutivos como prolongado e vedam sua aplicação.',
        pegadinha: 'Dizer que as Regras de Mandela possuem status de emenda constitucional e autorizam isolamento solitário de até 60 dias como pena.',
      },
    ],
  },

  'lep-assistencias-trabalho-remicao': {
    secoesExtras: [
      {
        titulo: '4. Trabalho do Preso (Arts. 28–37 LEP): Natureza, Remuneração e CLT',
        conteudo:
          'O trabalho do condenado é dever social e condição de dignidade humana, com finalidade educativa e produtiva. NÃO está sujeito ao regime da Consolidação das Leis do Trabalho (CLT — art. 28, §2º): não há 13º salário, FGTS nem férias celetistas. Sua remuneração não pode ser inferior a 3/4 (três quartos) do salário mínimo, destinada à indenização dos danos do crime, assistência à família, pequenas despesas pessoais, ressarcimento ao Estado e depósito em caderneta de poupança (pecúlio) entregue ao término da pena. Para o preso provisório, o trabalho NÃO é obrigatório e só pode ser executado no interior do estabelecimento (art. 31, parágrafo único). Para o condenado, o trabalho é obrigatório na medida de suas aptidões e capacidade.',
        pontosChave: [
          'Remuneração mínima do preso trabalhador: 3/4 do salário mínimo (NÃO é 1 salário inteiro!).',
          'Preso provisório: trabalho facultativo e somente interno.',
          'Trabalho externo no regime fechado (art. 36): admitido em serviço ou obras públicas, com vigilância e limite máximo de 10% do total de empregados da obra.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A remuneração do trabalho do preso não pode ser inferior a 3/4 do salário mínimo e não se submete ao regime da CLT.',
        pegadinha: 'Afirmar que o preso trabalhador tem direito a piso de 1 salário mínimo integral, FGTS e 13º salário.',
      },
      {
        certo: 'O condenado em regime aberto pode obter remição pelo estudo, mas não pelo trabalho.',
        pegadinha: 'Dizer que o regime aberto veda qualquer forma de remição ou autoriza remição pelo trabalho externo comum.',
      },
    ],
  },

  'lep-faltas-graves-rdd-sancoes': {
    secoesExtras: [
      {
        titulo: '5. Consequências Jurídicas da Falta Grave na Jurisprudência (STJ/STF)',
        conteudo:
          'Memorize o quadro de efeitos da falta grave reconhecida judicialmente: (1) Regressão de regime prisional (inclusive regressão per saltum, ex.: do aberto direto ao fechado — admitida pelo STJ!); (2) Interrupção do prazo para progressão de regime (Súmula 534 STJ — reinicia a partir da falta sobre a pena remanescente); (3) Revogação de até 1/3 dos dias remidos (art. 127); (4) Revogação de saída temporária (art. 125). E o que a falta grave NÃO interrompe? NÃO interrompe o prazo para livramento condicional (Súmula 441 STJ) e NÃO interrompe o prazo para indulto ou comutação de pena (Súmula 535 STJ)!',
        pontosChave: [
          'Interrompe: progressão de regime (Súmula 534 STJ).',
          'NÃO interrompe: livramento condicional (Súmula 441) nem indulto/comutação (Súmula 535).',
          'Regressão per saltum: ADMITIDA na execução penal (diferente da progressão per saltum, que é VEDADA — Súmula 491 STJ!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A falta grave interrompe o prazo para progressão de regime (Súmula 534 STJ), mas não interrompe o prazo para livramento condicional (Súmula 441 STJ).',
        pegadinha: 'Dizer que a falta grave zera simultaneamente a contagem do livramento condicional, do indulto e da progressão.',
      },
      {
        certo: 'Na execução penal, admite-se regressão per saltum, mas é inadmissível a progressão per saltum (Súmula 491 STJ).',
        pegadinha: 'Permitir que o preso passe diretamente do regime fechado para o aberto quando houver bom comportamento.',
      },
    ],
  },

  'lep-orgaos-execucao-incidentes': {
    secoesExtras: [
      {
        titulo: '5. Incidentes da Execução: Conversões, Excesso/Desvio, Anistia e Indulto',
        conteudo:
          'Os incidentes da execução penal abrangem: (a) Conversões — restritiva de direitos em privativa de liberdade (descumprimento injustificado) ou privativa em medida de segurança (doença mental superveniente); (b) Excesso ou desvio de execução — quando algum ato ultrapassar os limites fixados na sentença ou em lei (legitimados: MP, Conselho Penitenciário, sentenciado ou qualquer dos demais órgãos da execução); (c) Anistia (concedida por lei federal do Congresso Nacional, apaga efeitos penais principais e secundários, mantendo civis), Graça (individual, decreto presidencial) e Indulto (coletivo, decreto presidencial — não apaga a reincidência nem efeitos secundários!).',
        pontosChave: [
          'Agravo em Execução (art. 197): prazo de 5 DIAS (Súmula 700 STF) — segue rito do RESE.',
          'Anistia = lei do Congresso (extingue reincidência). Indulto/Graça = decreto do Presidente (mantém reincidência!).',
          'Conversão de PRD em pena privativa de liberdade: exige oitiva prévia do condenado (salvo se foragido).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O prazo para interposição do agravo em execução é de 5 dias (Súmula 700 STF), não possuindo efeito suspensivo como regra.',
        pegadinha: 'Indicar prazo de 15 dias (do CPC) ou de 10 dias para o agravo em execução penal.',
      },
      {
        certo: 'Diferentemente da anistia (que apaga a reincidência), o indulto presidencial extingue a punibilidade mas preserva os efeitos secundários penais da condenação.',
        pegadinha: 'Afirmar que o indulto coletivo presidencial torna o beneficiário novamente réu primário.',
      },
    ],
  },

  // === DIREITO MILITAR — PMMA (LEI 6.513/95), CPM E CPPM (7) ===
  'estatuto-pmma-6513': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'Posto é o grau hierárquico dos oficiais (ato do Governador); graduação é o grau hierárquico das praças (ato do Comandante-Geral).',
        pegadinha: 'Inverter os conceitos chamando Soldado/Cabo de "posto" e Coronel/Capitão de "graduação".',
      },
      {
        certo: 'Ao militar estadual em serviço ativo são proibidas sindicalização, greve e filiação a partidos políticos (art. 42 c/c art. 142, §3º, IV e V, CF/88).',
        pegadinha: 'Dizer que o policial militar estadual tem direito a greve pacífica mantendo efetivo mínimo de 30%.',
      },
    ],
  },

  'cpm-crime-militar-art9': {
    secoesExtras: [
      {
        titulo: '5. Crime Propriamente Militar vs. Impropriamente Militar (Critério Clássico)',
        conteudo:
          'Crime PROPRIAMENTE militar (teoria clássica) é aquele previsto apenas no CPM e que só pode ser praticado por militar (ex.: deserção, recusa de obediência, dormir em serviço, violência contra superior). Crime IMPROPRIAMENTE militar é aquele previsto tanto no CPM quanto na legislação penal comum (ou só na comum após 2017) e que pode ser cometido por militar ou civil (ex.: furto, homicídio, peculato, concussão), tornando-se militar pela conexão prevista no art. 9º. Consequência prática constitucional: na prisão sem flagrante, a transgressão militar ou crime propriamente militar dispensa ordem judicial prévia (art. 5º, LXI, CF/88). O princípio da insignificância quase não entra no direito militar: os tribunais o afastam nos crimes contra a hierarquia e a disciplina e na posse de droga em quartel.',
        pontosChave: [
          'Exceção constitucional do art. 5º, LXI: transgressão militar e crime PROPRIAMENTE militar dispensam mandado judicial para prisão.',
          'Crime de deserção (art. 187 CPM): ausência injustificada por mais de 8 DIAS.',
          'Concurso de agentes militar + civil em crime estadual: separação obrigatória dos processos (militar na JM estadual; civil na Justiça Comum).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Justiça Militar estadual jamais tem competência para processar e julgar civis, ainda que em coautoria com policial militar.',
        pegadinha: 'Aplicar a regra da Justiça Militar da União (que julga civis) à Justiça Militar estadual do Maranhão.',
      },
      {
        certo: 'O crime de deserção (art. 187 CPM) consuma-se após mais de 8 dias de ausência sem licença.',
        pegadinha: 'Dizer que a deserção exige 30 dias consecutivos de ausência (confundindo com abandono de cargo civil!).',
      },
    ],
  },

  'cpm-crimes-especie': {
    secoesExtras: [
      {
        titulo: '5. Crimes Contra o Serviço Militar e Dever Militar + Peculato Militar',
        conteudo:
          'Diferencie três crimes muito próximos: (a) Abandono de posto (art. 195): abandonar sem ordem o posto/serviço que lhe cumpria — crime de perigo abstrato (basta sair do posto!); (b) Descumprimento de missão (art. 196): deixar de desempenhar a missão confiada (admite forma culposa!); (c) Dormir em serviço (art. 203): quando em serviço de sentinela, vigia, plantão, ronda, etc. (só na forma DOLOSA — não pune dormir por mal súbito!). No patrimônio/administração militar, memorize o Peculato-furto (art. 303, §2º) e o Peculato mediante erro de outrem (art. 304). Já na lesão corporal, a forma levíssima no CPM (art. 209, §6º) pode ser considerada infração disciplinar pelo juiz.',
        pontosChave: [
          'Deserção: >8 dias sem licença. Abandono de posto: instantâneo (não exige prazo de 8 dias!).',
          'Embriaguez em serviço (art. 202): exige que o militar se encontre em serviço ou apresente-se embriagado para assumi-lo.',
          'Dormir em serviço (art. 203): somente doloso (sem previsão culposa no CPM).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Se os agentes do motim estiverem armados, o crime passa a classificar-se como revolta (art. 149, parágrafo único, do CPM).',
        pegadinha: 'Chamar de motim qualificado ou conspiração o levante armado de militares em quartel.',
      },
      {
        certo: 'A deserção prescreve, mas com regra especial: mesmo vencido o prazo, a punibilidade do desertor só se extingue aos 45 anos de idade ou, se oficial, aos 60 (art. 132 do CPM).',
        pegadinha: 'Classificar a deserção como crime imprescritível no ordenamento constitucional brasileiro.',
      },
    ],
  },

  'cppm-ipm-prisao-militar': {
    secoesExtras: [
      {
        titulo: '5. Prisão em Flagrante, Menagem e Audiência de Custódia Militar',
        conteudo:
          'A prisão em flagrante militar segue as hipóteses do art. 244 do CPPM (próprio, impróprio e presumido), mas o auto (APFD) deve ser encaminhado à autoridade judiciária militar em regra imediata, garantindo audiência de custódia em até 24 horas (STF/CNJ). A menagem (art. 263–269 CPPM) é instituto típico da Justiça Militar: trata-se de medida cautelar restritiva alternativa ao cárcere comum, cumprida em lugar não sujeito a clausura (residência, cidade ou recinto militar/quartel, conforme o crime e a condição do réu), aplicável aos crimes cuja pena máxima privativa de liberdade não exceda 4 ANOS. Durante a menagem em residência/cidade, não se computa o tempo na detração penal (art. 268 — texto da lei: "a menagem concedida em residência ou cidade não será levada em conta no cumprimento da pena"!).',
        pontosChave: [
          'Menagem (art. 263 CPPM): crimes com pena máxima ≤ 4 anos.',
          'Detração na menagem (art. 268): menagem em residência ou cidade NÃO desconta da pena final!',
          'Proibição de arquivamento direto pelo encarregado do IPM ou Comandante-Geral (exige manifestação judicial).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Os prazos de conclusão do IPM (art. 20 do CPPM) são de 20 dias com indiciado preso e 40 dias com indiciado solto (prorrogáveis por mais 20 dias).',
        pegadinha: 'Aplicar os prazos do CPP comum (10 dias preso / 30 dias solto) ao Inquérito Policial Militar.',
      },
      {
        certo: 'A menagem concedida em residência ou cidade não é levada em conta para fins de detração penal no cumprimento da pena (art. 268 CPPM).',
        pegadinha: 'Afirmar que todo dia cumprido em menagem domiciliar abate automaticamente um dia da condenação final.',
      },
    ],
  },

  'mil-crimes-autoridade-disciplina-servico': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A insubmissão (art. 183 CPM) é crime próprio de convocado para incorporação (não se aplica aos policiais militares estaduais concursados).',
        pegadinha: 'Dizer que o soldado da PMMA que desobedece a ordem direta do sargento pratica o crime de insubmissão.',
      },
      {
        certo: 'O crime de rigor excessivo (art. 174 CPM) protege o subordinado contra abuso disciplinar praticado pelo superior.',
        pegadinha: 'Classificar a agressão verbal de subordinado contra capitão como crime de rigor excessivo.',
      },
    ],
  },

  'mil-ipm-prisao-menagem-cppm': {
    secoesExtras: [
      {
        titulo: '4. Detenção do Indiciado (Art. 18 CPPM) e Limites Constitucionais Pós-1988',
        conteudo:
          'O art. 18 do CPPM prevê a figura da detenção do indiciado durante o IPM por até 30 dias (prorrogável por mais 20 dias pelo comandante do distrito/região militar), mediante ordem da própria autoridade encarregada do inquérito. ATENÇÃO DE OURO EM PROVA: doutrina majoritária e STF/STM consideram que o art. 18 do CPPM NÃO foi recepcionado pela CF/88 no que tange a crimes impropriamente militares (art. 5º, LXI — exige flagrante ou ordem escrita e fundamentada de autoridade judiciária competente!), subsistindo controvérsia apenas quanto aos crimes propriamente militares e transgressões disciplinares militares expressamente ressalvados no art. 5º, LXI.',
        pontosChave: [
          'CF/88 art. 5º, LXI: prisão administrativa sem ordem judicial SÓ em flagrante, transgressão militar ou crime PROPRIAMENTE militar.',
          'Deserção: prisão do desertor independe de mandado judicial (crime propriamente militar).',
          'Comunicação da prisão ao juiz competente e à família/advogado: imediata (art. 5º, LXII).',
        ],
      },
      {
        titulo: '5. Requisito do Ofício de Prisão Cautelar Militar e Competência no IPM',
        conteudo:
          'O CPPM (art. 254–255) prevê prisão preventiva militar com requisitos análogos aos do CPP (prova do fato + indícios de autoria + garantia da ordem pública, conveniência da instrução, aplicação da lei penal militar OU exigência da manutenção das normas/princípios de hierarquia e disciplina militares — diferencial exclusivo da esfera militar!). Quanto à condução de flagrante e elaboração de APFD militar, se a prisão ocorre em lugar não sujeito à administração militar, o auto pode ser lavrado por autoridade civil ou pela autoridade militar do lugar mais próximo (art. 250). O Conselho de Justiça na 1ª instância militar estadual (PMMA) é composto pelo Juiz de Direito (juiz auditor/militar) e quatro oficiais sorteados — sendo o Conselho Permanente para praças e o Especial para oficiais.',
        pontosChave: [
          'Prisão preventiva militar tem fundamento extra: preservação da hierarquia e disciplina militares.',
          'Conselho Especial: julga OFICIAIS | Conselho Permanente: julga PRAÇAS.',
          'Juiz de Direito singular (art. 125, §5º, CF/88): julga sozinho crimes militares contra CIVIS (exceto dolosos contra a vida, que vão ao Júri!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Nos crimes militares cometidos contra civis (exceto dolosos contra a vida), a competência em 1ª instância na Justiça Militar estadual é do juiz de direito singular (art. 125, §5º, CF/88).',
        pegadinha: 'Dizer que o Conselho de Justiça julga os crimes militares praticados contra civis, excluindo a atuação monocrática do juiz.',
      },
      {
        certo: 'O art. 18 do CPPM encontra limite rigoroso no art. 5º, LXI da CF/88, não autorizando prisão por autoridade policial militar em crime impropriamente militar sem flagrante ou ordem judicial.',
        pegadinha: 'Permitir que o encarregado do IPM detenha por 30 dias qualquer investigado por crime impropriamente militar, sem flagrante e sem ordem do juiz.',
      },
    ],
  },

  'mil-estatuto-pmma-rdpm': {
    secoesExtras: [
      {
        titulo: '4. Regulamento disciplinar e prisão disciplinar depois da ADI 6.595',
        conteudo:
          'O estatuto deixa para o Regulamento Disciplinar a lista e a classificação das transgressões, as penas, o comportamento e os recursos (art. 59). Ele fixa um limite: detenção ou prisão disciplinar não pode passar de 30 dias (art. 59, § 1º). A praça sem estabilidade que entra no mau comportamento é licenciada a bem da disciplina (art. 139, § 4º); a estável é excluída depois do Conselho de Disciplina (art. 141). Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais. Verifique a lei estadual aplicável, a competência da autoridade e o devido processo legal.',
        pontosChave: [
          'ADI 6.595: ação procedente, lei federal inconstitucional.',
          'Direito ao contraditório e ampla defesa (art. 5º, LV): obrigatório mesmo nas sindicâncias/FATD disciplinares.',
          'NÃO impede prisão em flagrante ou preventiva por crime militar (diferença entre ilícito disciplinar e crime).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Lei nº 13.967/2019, que acabava com a prisão disciplinar de PMs e bombeiros, foi declarada inconstitucional pelo STF (ADI 6.595). No estatuto da PMMA, detenção ou prisão disciplinar não passa de 30 dias.',
        pegadinha: 'Dizer que a prisão disciplinar de policial militar está proibida em todo o país pela Lei nº 13.967/2019.',
      },
      {
        certo: 'Embora o art. 142, §2º vede habeas corpus em relação ao mérito de punições disciplinares militares, o STF admite HC/MS para controle de legalidade do ato.',
        pegadinha: 'Afirmar que qualquer ato disciplinar militar é absolutamente imune a controle jurisdicional.',
      },
    ],
  },
};
