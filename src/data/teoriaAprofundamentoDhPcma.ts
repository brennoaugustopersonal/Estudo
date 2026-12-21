import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — DIREITOS HUMANOS (3) + ESTATUTO PCMA / LEIS MARANHÃO (4)
 */
export const TEORIA_APROFUNDAMENTO_DH_PCMA: Record<string, ConteudoAprofundadoTopico> = {
  'uso-forca-regras-mandela-vulneraveis': {
    leiSecaDiplomaId: 'direitos-humanos',
    leiSecaBusca: 'Regras de Mandela',
    secoesDoutrina: [
      {
        titulo: '1. Uso Diferenciado da Força (Lei nº 13.060/2014 & Portaria Interministerial 4.226/2010)',
        conteudo:
          'A Lei nº 13.060/2014 disciplina o uso dos instrumentos de menor potencial ofensivo pelos agentes de segurança pública em todo o território nacional (PF, PRF, PC, PM, GMs, Polícia Penal). Princípios norteadores obrigatórios: LEGALIDADE, NECESSIDADE, RAZOABILIDADE e PROPORCIONALIDADE. Os órgãos de segurança pública devem PRIORIZAR a utilização dos instrumentos de menor potencial ofensivo sempre que o uso da força não puder ser evitado, e é OBRIGATÓRIO o fornecimento de no mínimo DOIS equipamentos de menor potencial ofensivo a todo agente em serviço operacional (além do armamento letal, quando cabível)!',
        pontosChave: [
          'Vedação expressa ao uso de arma de fogo (Art. 2º, parágrafo único da Lei 13.060/14): NÃO é legítimo o uso de arma de fogo contra PESSOA EM FUGA que esteja DESARMADA ou que não represente risco imediato de morte ou lesão grave aos agentes ou a terceiros; e NÃO é legítimo contra VEÍCULO que desrespeite bloqueio policial em via pública, EXCETO quando representar risco de morte ou lesão grave aos agentes ou a terceiros!',
          'Súmula Vinculante 11 STF (Algemas): Uso EXCEPCIONAL — apenas em caso de resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, JUSTIFICADA A EXCEPCIONALIDADE POR ESCRITO (sob pena de responsabilidade disciplinar/civil/penal do agente e nulidade da prisão ou do ato, além de crime na Lei de Abuso de Autoridade Art. 13!).',
        ],
      },
      {
        titulo: '2. Regras de Mandela (ONU) e Regras de Bangkok (Mulheres Presas)',
        conteudo:
          'As Regras Mínimas das Nações Unidas para o Tratamento de Presos (Regras de Mandela — revisadas em 2015) estabelecem padrões humanitários universais: proibição absoluta de tortura/tratamento cruel; separação por categorias (provisórios separados de condenados; homens de mulheres; jovens de adultos); assistência médica gratuita equivalente à da comunidade; proibição de isolamento solitário prolongado (> 15 dias consecutivos é considerado tortura/tratamento cruel!) e proibição de punição com redução de alimentos/água ou cela escura! Já as Regras de Bangkok tratam especificamente das mulheres presas: vedação de algemas durante o trabalho de parto, durante o parto e imediatamente após o parto (Art. 292 parágrafo único CPP)!',
        pontosChave: [
          'Art. 292, parágrafo único do CPP (Lei 13.434/17): É PROIBIDO o uso de algemas em mulheres grávidas durante os atos médico-hospitalares preparatórios para o parto, durante a realização do parto e no período de puerpério imediato.',
          'Revista íntima vexatória (Regras de Bangkok + Lei 13.271/16 + STF Tema 998, ARE 959.620, julgado em 2/4/2025): a revista vexatória é proibida e a prova obtida com ela é ilícita. Só em caso excepcional, sem scanner disponível e com indícios concretos, admite-se a inspeção íntima; os Estados têm 24 meses para instalar scanners.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — Bloqueio da PRF & Uso de Algemas (SV 11 e Lei 13.060/14)',
      cenario:
        'Em blitz rodoviária, motorista desobedece sinal de parada e fura o bloqueio sem acelerar em direção aos policiais; além disso, agente algema testemunha colaborativa durante oitivas e uma presa durante o trabalho de parto.',
      analisePassoAPasso: [
        '1º — Lei 13.060/14: furar bloqueio sem risco imediato de atropelamento/morte NÃO autoriza disparo de arma de fogo contra o veículo!',
        '2º — SV 11 STF e Art. 292 § único CPP: algemar pessoa pacífica sem justificativa escrita viola a SV 11; algemar parturiente durante ou após o parto é expressamente proibido por lei!',
      ],
      conclusaoBanca: 'Disparo contra veículo em fuga sem risco letal e algemamento de parturiente são ilegalidades graves.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 11: Algemas são exceção (resistência, receio de fuga ou perigo) com justificativa escrita obrigatória.',
      'Lei nº 13.060/2014 Art. 2º § único: Proíbe disparo contra pessoa em fuga desarmada ou veículo furando bloqueio sem risco letal.',
    ],
    mnemonicos: [
      {
        sigla: 'SV 11 ALGEMAS = R-F-P + ESCRITO (Resistência · Fuga · Perigo)',
        significado: 'Únicas 3 hipóteses que autorizam o uso de algemas no Brasil',
        aplicacao: 'Jamais pode faltar a justificativa por escrito no auto de prisão ou boletim.',
      },
    ],
    dicasProva: [
      'A Portaria Interministerial 4.226/2010 veda os chamados "tiros de advertência" em razão da imprevisibilidade de seus efeitos.',
      'Nas Regras de Mandela, o isolamento solitário indefinido ou por mais de 15 dias consecutivos (solitária prolongada) é expressamente proibido.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Lei 13.060/14 veda disparos de arma de fogo contra veículo que fuja de bloqueio policial, salvo quando o ato representar risco imediato de morte ou lesão grave.',
        pegadinha: 'Afirmar que qualquer veículo que desobedecer ordem de parada em bloqueio policial pode ter os pneus alvejados preventivamente.',
      },
      {
        certo: 'As Regras de Mandela proíbem o isolamento solitário prolongado superior a 15 dias consecutivos.',
        pegadinha: 'Dizer que o regime disciplinar permite isolamento solitário de até 60 dias contínuos sem contato humano.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos da Lei nº 13.060/2014, o uso de arma de fogo contra pessoa em fuga que esteja desarmada:',
        opcoes: [
          'Não é legítimo, salvo se representar risco imediato de morte ou lesão grave aos agentes ou a terceiros.',
          'É sempre legítimo após duas ordens verbais de parada desatendidas.',
          'É obrigatório sempre que o fugitivo correr para área escura.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 2º, parágrafo único da Lei 13.060/14 veda expressamente o uso de arma de fogo contra pessoa em fuga desarmada sem risco imediato letal/grave.',
      },
      {
        pergunta: 'De acordo com o Art. 292, parágrafo único do CPP, o uso de algemas em mulheres durante o trabalho de parto e no puerpério imediato:',
        opcoes: [
          'É expressamente proibido por lei.',
          'É permitido por decisão discricionária do escoltante em crimes hediondos.',
          'É facultativo mediante justificativa oral.',
        ],
        corretaIndex: 0,
        explicacao: 'Vedação absoluta prevista no CPP (alinhada às Regras de Bangkok da ONU).',
      },
    ],
  },

  'dh-teoria-geracoes-cadh': {
    leiSecaDiplomaId: 'direitos-humanos',
    leiSecaBusca: 'Pacto de San José',
    secoesDoutrina: [
      {
        titulo: '1. Gerações (Dimensões) dos Direitos Humanos e Características Universais',
        conteudo:
          'Doutrina clássica (Karel Vasak / Paulo Bonavides): 1ª GERAÇÃO (Liberdade — direitos civis e políticos, prestações NEGATIVAS do Estado / abstenção, ex: vida, propriedade, voto, habeas corpus); 2ª GERAÇÃO (Igualdade — direitos sociais, econômicos e culturais, prestações POSITIVAS do Estado, ex: saúde, educação, trabalho, previdência); 3ª GERAÇÃO (Fraternidade / Solidariedade — direitos difusos e coletivos transindividuais, ex: meio ambiente equilibrado, paz, autodeterminação dos povos, consumidor); 4ª GERAÇÃO (Democracia, informação e pluralismo — Bonavides); 5ª GERAÇÃO (Paz como direito autônomo). Características centrais: Historicidade, Universalidade, Inalienabilidade, Imprescritibilidade, Irrenunciabilidade, Indivisibilidade e PROIBIÇÃO DO RETROCESSO SOCIAL ("Efeito Cliquet").',
        pontosChave: [
          'Prefira "Dimensões" em vez de "Gerações", pois uma dimensão não revoga nem substitui a anterior — elas se acumulam e interagem (Indivisibilidade e Interdependência)!',
          'Controle de Convencionalidade (STF / Corte IDH): Todo juiz ou autoridade deve compatibilizar a lei interna tanto com a Constituição quanto com os Tratados Internacionais de Direitos Humanos ratificados pelo Brasil!',
        ],
      },
      {
        titulo: '2. Convenção Americana de Direitos Humanos — Pacto de San José (Decreto 678/1992)',
        conteudo:
          'Sistema Interamericano (OEA): formado pela Comissão Interamericana de Direitos Humanos (CIDH, em Washington/EUA — recebe petições individuais e emite recomendações) e pela CORTE Interamericana de Direitos Humanos (Corte IDH, em San José/Costa Rica — órgão jurisdicional que profere sentenças vinculantes!). O Brasil reconheceu a jurisdição obrigatória da Corte IDH em 1998. Principais regras da CADH cobradas na PRF/PCMA: (a) Direito à vida desde o momento da concepção, em geral; (b) Proibição de restabelecimento da pena de morte nos países que a aboliram; (c) Direito de ser levado SEM DEMORA à presença de um juiz após a prisão (base da Audiência de Custódia — Art. 7º, 5!); (d) Duplo grau de jurisdição penal (Art. 8º, 2, "h"); (e) Prisão civil por dívida SOMENTE por inadimplemento de obrigação alimentar!',
        pontosChave: [
          'Quem pode acionar a CORTE Interamericana diretamente? APENAS Estados-Partes e a Comissão Interamericana — NUNCA indivíduos ou ONGs diretamente na Corte (o cidadão peticiona primeiro à COMISSÃO!).',
          'Regra do prévio esgotamento dos recursos internos (Art. 46): exige esgotar os recursos judiciais no país antes de recorrer à CIDH, SALVO demora injustificada, inexistência de devido processo legal ou impedimento de acesso à Justiça.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Interamericano — Petição de Vítima contra o Estado Brasileiro',
      cenario:
        'Família de vítima de violência policial esgota todos os recursos nos tribunais brasileiros sem solução efetiva por 8 anos e decide protocolar denúncia diretamente perante a Corte Interamericana de Direitos Humanos.',
      analisePassoAPasso: [
        '1º — Indivíduos e ONGs NÃO possuem legitimidade ("jus standi") para submeter casos diretamente à Corte IDH.',
        '2º — A petição deve ser protocolada primeiro perante a COMISSÃO Interamericana (CIDH), que, se não houver cumprimento das recomendações, pode submeter o caso à Corte.',
      ],
      conclusaoBanca: 'Cidadão peticiona à CIDH (Comissão), jamais diretamente à Corte Interamericana.',
    },
    jurisprudenciaVinculada: [
      'Decreto nº 678/92 Art. 7º, 5 (Audiência de Custódia) e STF ADPF 347: Obrigatoriedade de apresentação imediata do preso ao juiz.',
      'CADH Art. 61: Somente os Estados-Partes e a Comissão têm direito de submeter um caso à decisão da Corte.',
    ],
    mnemonicos: [
      {
        sigla: '1ª Liberdade · 2ª Igualdade · 3ª Fraternidade (Lema Francês das Dimensões)',
        significado: 'Civis/Políticos -> Sociais/Econômicos -> Difusos/Meio Ambiente',
        aplicacao: 'Resolva qualquer classificação de dimensões de DH sem dúvida.',
      },
      {
        sigla: 'CIDADÃO -> COMISSÃO (CIDH) -> CORTE (San José)',
        significado: 'Fluxo de peticionamento no Sistema Interamericano',
        aplicacao: 'Indivíduo nunca peticiona direto na Corte IDH!',
      },
    ],
    dicasProva: [
      'A Declaração Universal dos Direitos Humanos (DUDH/1948) é formalmente uma RESOLUÇÃO da Assembleia Geral da ONU (soft law), não um tratado sujeito a ratificação senatorial — mas tem força jurídica vinculante por expressar costume internacional imperativo ("jus cogens").',
      'Diferencie Pacto de San José (status SUPRALEGAL — 1992) dos 4 tratados/protocolos aprovados pelo rito do Art. 5º § 3º CF (status de EMENDA CONSTITUCIONAL: Convenção da ONU sobre PCD, Protocolo Facultativo PCD, Tratado de Marraquexe e Convenção Interamericana contra o Racismo!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Apenas os Estados-Partes e a Comissão Interamericana podem submeter um caso à Corte Interamericana de Direitos Humanos.',
        pegadinha: 'Afirmar que qualquer cidadão ou ONG brasileira pode ingressar diretamente com ação judicial na Corte IDH.',
      },
      {
        certo: 'Pelo Pacto de San José, a pena de morte uma vez abolida pelo país não pode ser restabelecida para nenhum delito.',
        pegadinha: 'Dizer que o Pacto de San José permite que o Brasil restabeleça a pena de morte por emenda constitucional para crimes hediondos comuns.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No Sistema Interamericano de Direitos Humanos (Pacto de San José), têm legitimidade para submeter um caso diretamente à Corte Interamericana:',
        opcoes: [
          'Exclusivamente os Estados-Partes que reconheceram sua jurisdição e a Comissão Interamericana.',
          'Qualquer vítima individual brasileira ou organização não governamental.',
          'O Ministério Público Federal em ação civil pública transnacional.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 61 da CADH: apenas Estados-Partes e a CIDH podem submeter casos à Corte IDH.',
      },
      {
        pergunta: 'O Pacto de San José da Costa Rica determina que toda pessoa presa tem o direito de ser conduzida sem demora à presença de um juiz (Art. 7º, 5), fundamento convencional direto:',
        opcoes: [
          'Da Audiência de Custódia.',
          'Do Recurso em Sentido Estrito.',
          'Da Interceptação Telefônica.',
        ],
        corretaIndex: 0,
        explicacao: 'A Audiência de Custódia em 24h materializa diretamente o controle judicial imediato exigido pelo Art. 7º, 5 da CADH.',
      },
    ],
  },

  'dh-regras-mandela-bangkok-uso-forca': {
    leiSecaDiplomaId: 'direitos-humanos',
    leiSecaBusca: 'Regras de Mandela',
    secoesDoutrina: [
      {
        titulo: '1. Princípios Básicos da ONU (1990) & Código de Conduta para Encarregados da Lei (1979)',
        conteudo:
          'Os Princípios Básicos sobre o Uso da Força e Armas de Fogo da ONU (Havana, 1990) e o Código de Conduta da ONU (Resolução 34/169 de 1979) fundamentam a polícia cidadã no Brasil (PCMA, PRF, GMI, Polícia Penal). Regras absolutas: (1) Os funcionários encarregados de fazer cumprir a lei recorrerão primeiro a meios NÃO VIOLENTOS antes de usar a força; (2) A força deve ser estritamente proporcional à gravidade da infração e ao objetivo legítimo; (3) O uso de força LETAL intencional só é permitido quando estritamente INEVITÁVEL PARA PROTEGER A VIDA; (4) O agente deve identificar-se como policial e dar aviso prévio claro antes do disparo, salvo se o atraso colocar em risco de morte/lesão grave o próprio policial ou terceiros!',
        pontosChave: [
          'Obediência a ordem superior ilegal (Art. 5º do Código de Conduta ONU): NENHUM policial pode invocar ordens superiores ou circunstâncias excepcionais (estado de guerra/emergência) para justificar TORTURA ou tratamentos cruéis!',
          'Assistência médica imediata após o uso da força: é dever do policial prestar ou assegurar socorro médico pronto às pessoas feridas — inclusive ao próprio agressor ferido em confronto!',
        ],
      },
      {
        titulo: '2. Regras de Mandela Detalhadas (Regimes Disciplinares, Saúde e Contato Familiar)',
        conteudo:
          'Pelas Regras de Mandela (Regras 1 a 122), a pena privativa de liberdade tem como finalidade proteger a sociedade e reduzir a reincidência pela reinserção social (não pode agravar o sofrimento inerente à privação da liberdade). Regras disciplinares chave: (1) PROIBIDA punição coletiva (não se pune toda uma ala por falta de um preso!); (2) PROIBIDO usar correntes, ferros ou instrumentos degradantes como punição; (3) PROIBIDO usar instrumentos de coerção (como algemas) de modo a causar dor ou punir; (4) Proibição total de redução de dieta alimentar ou privação de água como sanção disciplinar.',
        pontosChave: [
          'Regras de Bangkok (Regra 22 e 24): Proíbem punição de isolamento solitário ou segregação disciplinar para mulheres grávidas, mulheres com bebês e lactantes!',
          'Preso estrangeiro: direito imediato de entrar em contato com o representante diplomático ou consular de seu país (Convenção de Viena + Regras de Mandela).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos ONU — Ordem Superior para Tortura & Punição Coletiva em Cela',
      cenario:
        'Após tentativa de fuga de um detento, diretor de unidade penal suspende por 10 dias a alimentação sólida e o banho de sol de todos os 20 presos da ala e aplica isolamento solitário a uma interna grávida.',
      analisePassoAPasso: [
        '1º — As Regras de Mandela proíbem expressamente sanções coletivas e redução de alimento ou água como punição disciplinar.',
        '2º — As Regras de Bangkok proíbem sanção de isolamento/segregação disciplinar a gestantes, parturientes e mães em amamentação.',
      ],
      conclusaoBanca: 'Três violações severas aos tratados e regras mínimas da ONU (punição coletiva, redução alimentar e isolamento de gestante).',
    },
    jurisprudenciaVinculada: [
      'ONU Regras de Mandela (Regra 43): Proíbem absolutamente isolamento solitário indefinido, isolamento prolongado (> 15 dias), cela escura ou iluminada permanentemente, punição coletiva e redução de comida/água.',
      'ONU Regras de Bangkok (Regra 22): Vedada sanção de isolamento ou segregação disciplinar a gestantes e lactantes.',
    ],
    mnemonicos: [
      {
        sigla: 'MANDELA PROÍBE: Coletiva · >15d Solitária · Redução Comida/Água · Cela Escura',
        significado: 'Sanções disciplinares expressamente vedadas pela ONU',
        aplicacao: 'Base para questões de Polícia Penal e Direitos Humanos.',
      },
    ],
    dicasProva: [
      'A simples posse de instrumento de menor potencial ofensivo não dispensa o policial do dever de prestar socorro imediato e comunicar o incidente aos superiores e autoridades competentes.',
      'Nos termos do Código de Conduta da ONU, informações confidenciais obtidas por policiais em serviço devem ser mantidas em sigilo, salvo quando o dever ou a justiça exigirem estritamente o contrário.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O policial não pode invocar ordem de superior hierárquico ou estado de emergência para justificar tortura ou uso ilegal de força letal.',
        pegadinha: 'Afirmar que a obediência hierárquica exclui a responsabilidade do subordinado que cumpre ordem manifestamente ilegal de torturar suspeito.',
      },
      {
        certo: 'É vedada a aplicação de punição de isolamento disciplinar a mulheres grávidas ou com bebês em fase de amamentação (Regras de Bangkok).',
        pegadinha: 'Dizer que o regime disciplinar prisional aplica exatamente as mesmas sanções de isolamento sem distinção à mulher gestante.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo os Princípios Básicos da ONU sobre o Uso da Força, o uso letal intencional de arma de fogo somente é admitido quando:',
        opcoes: [
          'For estritamente inevitável para proteger a vida humana.',
          'O suspeito desobedecer à ordem de parada em via pública deserta.',
          'Houver necessidade de preservar bens patrimoniais sem risco de vida.',
        ],
        corretaIndex: 0,
        explicacao: 'Princípio nº 9 da ONU (1990): o uso letal intencional só é lícito quando estritamente inevitável para proteger a vida.',
      },
      {
        pergunta: 'Sobre as Regras de Bangkok no tratamento da mulher presa, assinale a vedação expressa:',
        opcoes: [
          'Aplicação de isolamento solitário ou segregação disciplinar a mulheres grávidas ou lactantes.',
          'Recebimento de visitas de seus filhos menores na unidade prisional.',
          'Acompanhamento pré-natal por equipe médica feminina.',
        ],
        corretaIndex: 0,
        explicacao: 'Regra 22 das Regras de Bangkok proíbe sanções de isolamento ou segregação disciplinar contra gestantes, mães com filhos e lactantes.',
      },
    ],
  },

  'estatuto-pcma-8508': {
    leiSecaDiplomaId: 'leis-penais-especiais',
    leiSecaBusca: '8.508',
    secoesDoutrina: [
      {
        titulo: '1. Organização e Cargos da Polícia Civil do Maranhão (Lei Estadual nº 8.508/2006)',
        conteudo:
          'A Lei Estadual nº 8.508/2006 (Estatuto da Polícia Civil do Maranhão, com alterações subsequentes) estrutura a PCMA como órgão da Administração Direta subordinado à Secretaria de Estado da Segurança Pública (SSP/MA), dirigida por Delegado-Geral de Polícia Civil escolhido dentre Delegados da classe mais elevada da carreira (classe especial). Reestruturação recente da carreira policial civil no Maranhão: o cargo de Oficial Investigador de Polícia (ou Escrivão/Investigador conforme edital) atua sob coordenação da autoridade policial em diligências investigativas, lavratura de autos, mandados e custódia provisória em delegacias.',
        pontosChave: [
          'Princípios institucionais da PCMA: Hierarquia, disciplina, indivisibilidade funcional, unidade de doutrina e respeito aos direitos e garantias individuais.',
          'Subsidiariedade legal: aplicam-se subsidiariamente aos policiais civis do Maranhão as normas do Estatuto Geral dos Servidores Públicos Civis do Estado do Maranhão (Lei Estadual nº 6.107/1994) naquilo que não conflitar com a Lei nº 8.508/2006!',
          'Requisitos para ingresso na PCMA: nacionalidade brasileira, 18 anos mínimos, aptidão física/mental, idoneidade moral e conduta ilibada apuradas em investigação social, além de curso de formação técnico-profissional na Academia de Polícia Civil (ACADEPOL/MA).',
        ],
      },
      {
        titulo: '2. Prerrogativas Funcionais, Deveres, Porte de Arma e Remoção na PCMA',
        conteudo:
          'Prerrogativas do policial civil maranhense (Lei 8.508/06): carteira funcional com fé pública e porte de arma de fogo em todo o território estadual (e nacional na forma da Lei 10.826/03), livre acesso a locais sujeitos à fiscalização policial e prisão especial recolhido em dependência separada dos demais presos enquanto na ativa! Deveres essenciais: manter sigilo de diligências investigativas, zelar pela preservação de provas/local do crime e cumprir com urbanidade as ordens superiores, salvo se manifestamente ilegais!',
        pontosChave: [
          'Transgressões disciplinares na PCMA classificam-se em natureza LEVE, MÉDIA e GRAVE, apuradas por Sindicância ou Processo Administrativo Disciplinar (PAD) perante a Corregedoria.',
          'É expressamente vedado ao policial civil exercer atividade comercial ou gerenciar sociedade privada (salvo como acionista/cotista sem gerência) ou acumular outro cargo público, salvo as exceções constitucionais com compatibilidade de horários (professor/saúde).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso PCMA (Lei 8.508/06) — Aplicação Subsidiária & Ordem Ilegal',
      cenario:
        'Durante plantão na 10ª Delegacia Regional de Imperatriz, delegado ordena verbalmente a um investigador que forje assinatura de testemunha em auto de reconhecimento; o policial recusa-se por ser ordem manifestamente ilegal e consulta o Estatuto sobre falta não prevista na Lei 8.508/06.',
      analisePassoAPasso: [
        '1º — O dever de obediência hierárquica NÃO abrange o cumprimento de ordens manifestamente ilegais (o policial tem o dever de recusar e representar à autoridade superior/Corregedoria).',
        '2º — Em matéria de licenças gerais ou disposições omissas na Lei 8.508/06, aplica-se subsidiariamente a Lei Estadual nº 6.107/1994.',
      ],
      conclusaoBanca: 'Ordem manifestamente ilegal não se cumpre; Lei 6.107/94 é norma subsidiária da Lei 8.508/06.',
    },
    jurisprudenciaVinculada: [
      'CF/88 Art. 144 § 4º e § 6º: Polícia Civil subordina-se ao Governador do Estado e é dirigida por Delegado de Polícia de carreira.',
      'STF ADI / Súmula 650 STJ: Princípio do devido processo legal e contraditório obrigatório antes de qualquer sanção demissória na PC.',
    ],
    mnemonicos: [
      {
        sigla: 'PCMA = Lei 8.508/06 (Especial) + Lei 6.107/94 (Subsidiária)',
        significado: 'Hierarquia legislativa estatutária do Maranhão',
        aplicacao: 'Lex specialis derogat legi generali: o estatuto da PCMA prevalece sobre o estatuto geral civil do Estado.',
      },
    ],
    dicasProva: [
      'Cuidado em provas do Maranhão: o Tribunal de Contas/Secretaria de Segurança do MA integra o Poder Executivo — a PCMA NÃO integra o Poder Judiciário!',
      'Durante o curso de formação na ACADEPOL/MA, o candidato aprovado nas etapas anteriores recebe bolsa de formação e é avaliado em aproveitamento acadêmico e conduta compatível.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A direção superior da Polícia Civil do Maranhão é privativa de Delegado de Polícia de carreira integrante da última classe.',
        pegadinha: 'Afirmar que qualquer integrante da segurança pública estadual, inclusive oficial da PMMA, pode ser nomeado Delegado-Geral da PCMA.',
      },
      {
        certo: 'A Lei Estadual nº 6.107/1994 aplica-se apenas subsidiariamente aos policiais civis maranhenses nos pontos omissos da Lei nº 8.508/2006.',
        pegadinha: 'Dizer que a Lei 8.508/2006 revogou integralmente a Lei 6.107/94 ou que os prazos gerais da 6.107 prevalecem sobre norma específica da PCMA.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No que for omisso o Estatuto da Polícia Civil do Maranhão (Lei Estadual nº 8.508/2006), aplica-se de forma subsidiária:',
        opcoes: [
          'O Estatuto dos Servidores Públicos Civis do Estado do Maranhão (Lei Estadual nº 6.107/1994).',
          'A Lei Federal nº 8.112/1990 diretamente como norma estatutária estadual.',
          'O Regulamento Disciplinar da Polícia Militar do Maranhão.',
        ],
        corretaIndex: 0,
        explicacao: 'A Lei 6.107/94 é o regime jurídico único civil estadual aplicável subsidiariamente à PCMA.',
      },
      {
        pergunta: 'Conforme a CF/88 e a Lei Estadual nº 8.508/2006, a chefia da Polícia Civil do Maranhão compete privativamente a:',
        opcoes: [
          'Delegado de Polícia de carreira.',
          'Desembargador indicado pelo Tribunal de Justiça do Maranhão.',
          'Oficial Superior do quadro de combatentes da Polícia Militar.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 144, § 4º da CF/88 e Lei 8.508/06 exigem Delegado de Polícia de carreira na direção da instituição.',
      },
    ],
  },

  'cadeia-custodia-provas': {
    leiSecaDiplomaId: 'cpp-investigacao',
    leiSecaBusca: '158-A',
    secoesDoutrina: [
      {
        titulo: '1. As 10 Etapas Cronológicas da Cadeia de Custódia (Art. 158-B CPP — Lei 13.964/19)',
        conteudo:
          'A Cadeia de Custódia (Arts. 158-A a 158-F do CPP) é o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes. O Art. 158-B lista exatamente 10 ETAPAS OBRIGATÓRIAS: (1) Reconhecimento; (2) Isolamento; (3) Fixação (descrição detalhada com fotos/croquis); (4) Coleta (preferencialmente pelo perito oficial!); (5) Acondicionamento (embalado de forma individualizada com lacre inviolável!); (6) Transporte; (7) Recebimento; (8) Processamento (exame pericial no instituto); (9) Armazenamento; (10) Descarte (somente mediante autorização judicial após decisão definitiva!).',
        pontosChave: [
          'Início da Cadeia de Custódia (Art. 158-A, § 1º): Começa com a PRESERVAÇÃO DO LOCAL de crime ou com procedimentos policiais/periciais nos quais seja detectada a existência de vestígio (NÃO começa no laboratório!).',
          'Primeiro Agente no Local (Art. 158-A, § 2º): o agente público (PM, GM, PRF, PC) que reconhecer um elemento como de potencial interesse para a produção da prova pericial fica responsável por sua PRESERVAÇÃO (e NÃO deve mexer, limpar ou recolher sem necessidade, salvo risco iminente de perecimento!).',
        ],
      },
      {
        titulo: '2. Central de Custódia, Lacre, Quebra da Cadeia de Custódia e Jurisprudência do STJ',
        conteudo:
          'Todos os recipientes com vestígios devem receber lacre com numeração individualizada; o rompimento do lacre somente pode ser feito pelo perito que vai proceder ao exame (e deve registrar o motivo se outra pessoa o abrir, como o juiz/audiência). Quebra da cadeia de custódia (violação do rito dos Arts. 158-A a 158-F): segundo a jurisprudência consolidada do STJ (AgRg no HC 653.515), a eventual quebra ou irregularidade na cadeia de custódia NÃO gera nulidade automática/absoluta imediata da prova em todos os casos, mas afeta a CREDIBILIDADE e o VALOR PROBATÓRIO do vestígio, cabendo ao juiz sopesá-la à luz dos demais elementos (podendo torná-la imprestável se houver dúvida fundada sobre adulteração/autenticidade)!',
        pontosChave: [
          'Art. 158-C § 2º: É PROIBIDA a entrada em locais isolados bem como a remoção de quaisquer vestígios de locais de crime ANTES da liberação por parte do perito responsável, sendo tipificada como FRAUDE PROCESSUAL (Art. 347 CP) a sua realização!',
          'Exame de Corpo de Delito tem prioridade quando envolver violência doméstica contra mulher, criança, adolescente, idoso ou PCD (Art. 158, parágrafo único CPP)!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — Acondicionamento Individual, Lacre e Quebra da Custódia',
      cenario:
        'Guarnição isola local de homicídio, recolhe por conta própria três estojos deflagrados no mesmo saco plástico comum sem lacre antes da chegada do perito para entregar mais rápido na delegacia.',
      analisePassoAPasso: [
        '1º — Art. 158-C e Art. 158-D CPP: a coleta compete preferencialmente ao perito oficial e o acondicionamento deve ser INDIVIDUALIZADO em recipientes lacrados.',
        '2º — Remover vestígios antes da liberação do perito viola a cadeia de custódia e pode configurar fraude processual (Art. 158-C § 2º CPP)!',
      ],
      conclusaoBanca: 'Primeiro agente preserva e isola; coleta é do perito oficial em recipientes individuais e lacrados.',
    },
    jurisprudenciaVinculada: [
      'CPP Arts. 158-A a 158-F (Pacote Anticrime): 10 etapas formais da cadeia de custódia e responsabilidade de preservação do primeiro agente.',
      'STJ Jurisprudência: Quebra da cadeia de custódia impõe análise rigorosa de confiabilidade (podendo levar à desconsideração da prova contaminada, principalmente em provas digitais sem hash ou vestígios sem lacre).',
    ],
    mnemonicos: [
      {
        sigla: 'R-I-F-C-A · T-R-P-A-D (10 Etapas)',
        significado: 'Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento · Transporte, Recebimento, Processamento, Armazenamento, Descarte',
        aplicacao: 'Permite identificar qual etapa falta ou foi invertida nas questões literais do Cebraspe!',
      },
    ],
    dicasProva: [
      'A coleta de material para prova digital (apreensão de celulares/HDs) também exige cadeia de custódia rigorosa: uso de bolsa Faraday, geração de código HASH (SHA-256) e espelhamento forense para garantir que o dado original não foi alterado!',
      'Pessoa que recebe o vestígio na Central de Custódia deve conferir obrigatoriamente o número do lacre e registrar a conferência em livro/sistema.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O descarte definitivo do vestígio custodiado (10ª etapa) depende de autorização judicial.',
        pegadinha: 'Afirmar que o diretor do instituto de criminalística pode descartar o material por ato administrativo logo após emitir o laudo pericial.',
      },
      {
        certo: 'A cadeia de custódia inicia-se já na preservação do local de crime pelo primeiro agente público ou policial que lá chega.',
        pegadinha: 'Dizer que a cadeia de custódia tem início apenas no momento em que o vestígio dá entrada na Central de Custódia ou no laboratório forense.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos do Art. 158-A e Art. 158-C do CPP, o primeiro agente público que chega ao local do crime e identifica um vestígio tem o dever primário de:',
        opcoes: [
          'Isolar e preservar o local e os vestígios até a chegada e liberação pelo perito oficial.',
          'Coletar todos os projéteis manualmente em envelope único para agilizar o flagrante.',
          'Fotografar, lavar eventuais manchas e descartar objetos sem utilidade aparente.',
        ],
        corretaIndex: 0,
        explicacao: 'Preservar cabe ao primeiro agente público; remover vestígios antes da liberação pericial viola a lei e pode configurar fraude processual.',
      },
      {
        pergunta: 'Qual etapa da cadeia de custódia corresponde à liberação definitiva do vestígio mediante autorização judicial (Art. 158-B, X)?',
        opcoes: ['Descarte.', 'Fixação.', 'Acondicionamento.'],
        corretaIndex: 0,
        explicacao: 'A 10ª e última etapa da cadeia de custódia é o Descarte, condicionado à autorização judicial.',
      },
    ],
  },

  'estatuto-servidores-maranhao-6107': {
    leiSecaDiplomaId: 'cf88-seguranca',
    leiSecaBusca: 'Art. 37',
    secoesDoutrina: [
      {
        titulo: '1. Lei Estadual nº 6.107/1994 (Estatuto do Maranhão) — Posse, Exercício e Estágio',
        conteudo:
          'A Lei Estadual nº 6.107/1994 é o Estatuto dos Servidores Públicos Civis do Estado do Maranhão (cobrada na PCMA e concursos estaduais maranhenses!). ATENÇÃO MÁXIMA À DIFERENÇA DE PRAZOS EM RELAÇÃO À UNIÃO E IMPERATRIZ: Na Lei 6.107/94 (Maranhão): (1) Prazo para POSSE = 30 DIAS a contar da publicação do ato de provimento no Diário Oficial (prorrogável por mais 30 dias a requerimento); (2) Prazo para ENTRAR EM EXERCÍCIO = 30 DIAS contados da data da posse! (Atenção: na União 8.112 e em Imperatriz 1.593 são 15 dias — no Estado do Maranhão 6.107/94 são 30 dias para posse e 30 dias para exercício!).',
        pontosChave: [
          'Efeito da perda de prazo na Lei 6.107/94: não tomou posse no prazo -> ato de provimento tornado SEM EFEITO; tomou posse e não entrou em exercício -> EXONERAÇÃO de ofício!',
          'Estabilidade constitucional após reforma da EC 19/98: 3 anos (36 meses) de efetivo exercício e avaliação especial de desempenho (ainda que o texto antigo estadual de 1994 mencionasse 2 anos — prevalece o Art. 41 da CF/88!).',
        ],
      },
      {
        titulo: '2. Vantagens, Licenças e Regime Disciplinar na Lei Estadual nº 6.107/1994',
        conteudo:
          'Formas de provimento na 6.107/94: Nomeação, Promoção, Readaptação, Reversão, Aproveitamento, Reintegração e Recondução (lembre-se que ascensão e transferência foram declaradas inconstitucionais pela SV 43 STF!). Licenças clássicas no Maranhão: tratamento de saúde, por motivo de doença em pessoa da família, gestante/adotante/paternidade, serviço militar, atividade política, interesse particular e licença-prêmio por assiduidade (ou capacitação conforme alterações!). Penalidades disciplinares: Advertência, Repreensão/Multa/Suspensão (até 90 dias), Demissão, Cassação de aposentadoria/disponibilidade e Destituição de cargo em comissão!',
        pontosChave: [
          'Acumulação ilícita constatada na Lei 6.107/94: opção pelo servidor de boa-fé antes do prazo final resulta em exoneração do outro cargo; provada má-fé = demissão de ambos os cargos e restituição!',
          'Inassiduidade habitual e abandono de cargo (> 30 dias consecutivos de faltas injustificadas ou > 60 dias interpolados em 12 meses): acarretam pena de DEMISSÃO.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Comparativo Fatal no Maranhão — Prazos da 6.107/94 vs Imperatriz 1.593/15',
      cenario:
        'Candidato aprovado simultaneamente para Investigador da PCMA (Estado/MA) e Guarda Municipal de Imperatriz (Município) toma posse nos dois em diferentes datas e conta 25 dias após a posse para iniciar o exercício.',
      analisePassoAPasso: [
        '1º — Na PCMA (Lei Estadual 6.107/94): o prazo de exercício é de 30 DIAS da posse — logo, no 25º dia ainda está dentro do prazo legal estadual!',
        '2º — Em Imperatriz (Lei Municipal 1.593/15): o prazo de exercício é de apenas 15 DIAS da posse — logo, no 25º dia já perdeu o prazo e será exonerado de ofício!',
      ],
      conclusaoBanca: 'Estado do Maranhão (6.107/94) = 30d posse / 30d exercício; Imperatriz (1.593/15) e União (8.112/90) = 30d posse / 15d exercício.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 43: Inconstitucionalidade de ascensão funcional e transferência entre carreiras distintas sem concurso.',
      'CF/88 Art. 41: Estabilidade exige 3 anos de efetivo exercício e avaliação especial, prevalecendo sobre textos estaduais anteriores à EC 19/98.',
    ],
    mnemonicos: [
      {
        sigla: 'MARANHÃO (6.107/94) = 30 POSSE + 30 EXERCÍCIO',
        significado: 'Regra de ouro estadual diferente da União e de Imperatriz',
        aplicacao: 'Nunca caia na pegadinha que troca 30 por 15 dias em questões sobre a Lei 6.107/94.',
      },
    ],
    dicasProva: [
      'Abandono de cargo = mais de 30 dias CONSECUTIVOS de ausência intencional; Inassiduidade habitual = 60 dias INTERPOLADOS de falta injustificada em 12 meses.',
      'Prescrição disciplinar segue o padrão estatutário: 5 anos (demissão/cassação), 2 anos (suspensão) e 180 dias (advertência), contados da ciência do fato pela autoridade competente.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na Lei Estadual nº 6.107/1994 do Maranhão, tanto o prazo inicial da posse quanto o prazo para entrar em exercício são de 30 dias.',
        pegadinha: 'Afirmar que na Lei 6.107/94 do Maranhão o prazo para entrar em exercício é de apenas 15 dias após a posse.',
      },
      {
        certo: 'Apesar da redação originária de 1994, a estabilidade do servidor estatutário do Maranhão exige 3 anos de efetivo exercício por força do Art. 41 da CF/88.',
        pegadinha: 'Dizer que o servidor estadual do Maranhão adquire estabilidade constitucional com apenas 2 anos de serviço.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos da Lei Estadual nº 6.107/1994 (Estatuto dos Servidores do Maranhão), qual o prazo para o servidor empossado entrar em exercício?',
        opcoes: ['30 dias contados da data da posse.', '15 dias contados da data da posse.', '10 dias improrrogáveis da nomeação.'],
        corretaIndex: 0,
        explicacao: 'Diferente da Lei 8.112/90 federal (15 dias), o Estatuto estadual do Maranhão fixa 30 dias para posse e 30 dias para exercício.',
      },
      {
        pergunta: 'Na Lei Estadual nº 6.107/1994, configura abandono de cargo sujeito à pena de demissão a ausência injustificada intencional por mais de:',
        opcoes: ['30 dias consecutivos.', '15 dias consecutivos.', '10 dias alternados no bimestre.'],
        corretaIndex: 0,
        explicacao: 'Abandono de cargo exige mais de 30 dias consecutivos de ausência injustificada.',
      },
    ],
  },

  'pcma-regime-disciplinar-pad-8508': {
    leiSecaDiplomaId: 'leis-penais-especiais',
    leiSecaBusca: '8.508',
    secoesDoutrina: [
      {
        titulo: '1. Transgressões Disciplinares da PCMA, Afastamento Preventivo e Sindicância',
        conteudo:
          'O regime disciplinar da Polícia Civil do Maranhão (Lei Estadual nº 8.508/2006) rege deveres, proibições e apuração pela Corregedoria-Geral de Segurança Pública/PCMA. Penas previstas: Repreensão/Advertência (transgressões leves), Suspensão até 90 dias (transgressões médias/graves, com perda de remuneração proporcional — não convertível quando incompatível com o decoro!), Demissão e Cassação de Aposentadoria/Disponibilidade. O afastamento preventivo do policial civil indiciado em PAD pode ser decretado pelo prazo inicial de até 60 DIAS (prorrogável por igual período), SEM prejuízo da remuneração, para que não influencie na apuração dos fatos!',
        pontosChave: [
          'Atenção à regra constitucional: Afastamento preventivo em PAD/Sindicância é SEM PREJUÍZO da remuneração (caráter estritamente cautelar, não punitivo!).',
          'Compete ao GOVERNADOR DO ESTADO aplicar as penalidades de demissão e cassação de aposentadoria/disponibilidade dos servidores estáveis da Polícia Civil (com delegação eventual ao Secretário/Corregedor apenas para penas menores conforme regimento!).',
        ],
      },
      {
        titulo: '2. Garantias do Policial Civil no PAD e Revisão Administrativa',
        conteudo:
          'Fases do PAD na PCMA: Instauração (portaria da Corregedoria descrevendo os fatos), Instrução (oitiva de testemunhas, perícias, acareações, interrogatório — último ato da instrução!), Defesa Escrita (prazo legal após indiciação) e Relatório Conclusivo + Julgamento. O acusado tem direito a vista dos autos, arrolamento de testemunhas, produção de contraprova e ampla defesa (lembre-se da SV 5 STF: falta de advogado no PAD não anula o processo se garantida oportunidade de defesa!).',
        pontosChave: [
          'Interrogatório no PAD (STF / STJ): embora textos estatutários antigos colocassem o interrogatório no início, a jurisprudência atual exige que o interrogatório seja realizado ao FINAL da instrução probatória (após testemunhas) para garantir a autodefesa plena!',
          'Revisão do PAD: cabe a qualquer tempo quando aduzidos fatos novos ou circunstâncias suscetíveis de justificar a inocência ou inadequação da penalidade — vedada a "reformatio in pejus" (jamais pode agravar a pena na revisão!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Corregedoria PCMA — Suspensão Preventiva, Interrogatório e Revisão',
      cenario:
        'Policial civil investigado por vazamento de operação é afastado preventivamente por 60 dias com suspensão de salário e interrogado antes da oitiva das testemunhas de acusação, mesmo requerendo inversão.',
      analisePassoAPasso: [
        '1º — Afastamento preventivo cautelar no PAD não pode suprimir a remuneração básica do policial (não é pena definitiva!).',
        '2º — Havendo requerimento defensivo expresso, o interrogatório deve ocorrer ao final da instrução após as testemunhas (Art. 400 CPP aplicado analogicamente ao PAD segundo o STF!).',
      ],
      conclusaoBanca: 'Afastamento preventivo mantém a remuneração e o interrogatório final garante o contraditório.',
    },
    jurisprudenciaVinculada: [
      'STF / STJ Jurisprudência PAD: Aplicação analógica do Art. 400 do CPP para realização do interrogatório ao final da instrução disciplinar quando requerido pela defesa.',
      'STJ Súmula 650: Autoridade administrativa não tem discricionariedade para abrandar demissão diante de falta grave tipificada.',
    ],
    mnemonicos: [
      {
        sigla: 'AFASTAMENTO PREVENTIVO = COM REMUNERAÇÃO · REVISÃO PAD = NÃO AGRAVA PENA',
        significado: 'Duas garantias universais do acusado no Processo Administrativo Disciplinar',
        aplicacao: 'Derruba pegadinhas clássicas sobre corte salarial imediato e reformatio in pejus na revisão.',
      },
    ],
    dicasProva: [
      'A revelia no PAD não importa em confissão automática! Caso o indiciado não apresente defesa após citação regular, a autoridade designa defensor dativo (servidor estável de nível igual ou superior) para elaborar a defesa escrita.',
      'O pedido de exoneração voluntária durante PAD em curso deve ser suspenso/impedido até a conclusão do processo disciplinar e cumprimento eventual da pena.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O afastamento preventivo durante o PAD preserva integralmente o subsídio/vencimento do policial civil investigado.',
        pegadinha: 'Afirmar que a suspensão preventiva cautelar por 60 dias suspende automaticamente a remuneração do policial.',
      },
      {
        certo: 'Da revisão do Processo Administrativo Disciplinar jamais poderá resultar agravamento da penalidade originalmente aplicada.',
        pegadinha: 'Dizer que a comissão revisora pode converter suspensão em demissão se encontrar prova mais grave durante o pedido de revisão.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No regime disciplinar da Polícia Civil do Maranhão, a medida cautelar de afastamento preventivo do servidor indiciado por até 60 dias implica:',
        opcoes: [
          'Afastamento do exercício funcional sem prejuízo de sua remuneração regular.',
          'Corte imediato de 50% do subsídio até o julgamento final.',
          'Rebaixamento automático de classe na carreira policial.',
        ],
        corretaIndex: 0,
        explicacao: 'Medida cautelar administrativa não antecipa punição: o servidor é afastado das funções sem prejuízo de seus vencimentos.',
      },
      {
        pergunta: 'Se o policial civil indiciado deixar transcorrer o prazo de defesa sem constituir advogado nem responder à citação:',
        opcoes: [
          'Será declarado revel e a autoridade nomeará defensor dativo para garantir a defesa escrita.',
          'Operam-se os efeitos materiais da confissão ficta, aplicando-se demissão sumária.',
          'O PAD é automaticamente arquivado por impossibilidade de instrução.',
        ],
        corretaIndex: 0,
        explicacao: 'No direito sancionador não há confissão presumida pela revelia; nomeia-se defensor dativo (servidor estável) para apresentar defesa.',
      },
    ],
  },
};
