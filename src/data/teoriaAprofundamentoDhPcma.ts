import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — DIREITOS HUMANOS (3) + ESTATUTO PCMA / LEIS MARANHÃO (4)
 */
export const TEORIA_APROFUNDAMENTO_DH_PCMA: Record<string, ConteudoAprofundadoTopico> = {
  'uso-forca-regras-mandela-vulneraveis': {
    secoesDoutrina: [
      {
        titulo: '1. Uso Diferenciado da Força (Lei nº 13.060/2014 e Decreto nº 12.341/2024)',
        conteudo:
          'A Lei nº 13.060/2014 disciplina o uso dos instrumentos de menor potencial ofensivo pelos agentes de segurança pública em todo o território nacional (PF, PRF, PC, PM, GMs, Polícia Penal). Princípios norteadores obrigatórios: LEGALIDADE, NECESSIDADE, RAZOABILIDADE e PROPORCIONALIDADE. Os órgãos de segurança pública devem PRIORIZAR a utilização dos instrumentos de menor potencial ofensivo sempre que isso não puser em risco a integridade física ou psíquica dos policiais (art. 2º). O poder público deve fornecê-los a todo agente (art. 5º). O número mínimo de dois instrumentos por profissional em serviço está no Decreto nº 12.341/2024 (art. 6º, III), não na lei.',
        pontosChave: [
          'Vedação expressa ao uso de arma de fogo (Art. 2º, parágrafo único da Lei 13.060/14): NÃO é legítimo o uso de arma de fogo contra PESSOA EM FUGA que esteja DESARMADA ou que não represente risco imediato de morte ou de lesão aos agentes ou a terceiros; e NÃO é legítimo contra VEÍCULO que desrespeite bloqueio policial em via pública, EXCETO quando o ato representar risco de morte ou lesão aos agentes ou a terceiros. A lei não exige que a lesão seja grave.',
          'Súmula Vinculante 11 STF (Algemas): Uso EXCEPCIONAL — apenas em caso de resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, JUSTIFICADA A EXCEPCIONALIDADE POR ESCRITO (sob pena de responsabilidade disciplinar, civil e penal do agente e de nulidade da prisão ou do ato, sem prejuízo da responsabilidade civil do Estado).',
        ],
      },
      {
        titulo: '2. Regras de Mandela (ONU) e Regras de Bangkok (Mulheres Presas)',
        conteudo:
          'As Regras Mínimas das Nações Unidas para o Tratamento de Presos (Regras de Mandela — revisadas em 2015) estabelecem padrões humanitários universais: proibição absoluta de tortura/tratamento cruel; separação por categorias (provisórios separados de condenados; homens de mulheres; jovens de adultos); assistência médica gratuita equivalente à da comunidade; proibição de isolamento solitário prolongado (> 15 dias consecutivos é considerado tortura/tratamento cruel!) e proibição de punição com redução de alimentos/água ou cela escura! Já as Regras de Bangkok tratam especificamente das mulheres presas: vedação de algemas durante o trabalho de parto, durante o parto e imediatamente após o parto (Art. 292 parágrafo único CPP)!',
        pontosChave: [
          'Art. 292, parágrafo único do CPP (Lei 13.434/17): É PROIBIDO o uso de algemas em mulheres grávidas durante os atos médico-hospitalares preparatórios para o parto, durante a realização do parto e no período de puerpério imediato.',
          'Revista íntima vexatória (Regras de Bangkok + Lei 13.271/16 + STF Tema 998, ARE 959.620, julgado em 2/4/2025): a revista vexatória é proibida e a prova obtida com ela é ilícita. Só em caso excepcional, sem scanner disponível e com indícios concretos, admite-se a inspeção íntima; os Estados têm 24 meses para instalar scanners.',
          'As Regras de Mandela não têm força de tratado, mas orientam juízes e administradores.',
          'Também são proibidos o isolamento por tempo indefinido e o uso de algemas como punição.',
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
      'A Portaria MJSP nº 855/2025 (art. 10, III) proíbe disparar a esmo ou a título de advertência. Ela revogou a Portaria Interministerial nº 4.226/2010.',
      'Nas Regras de Mandela, o isolamento solitário indefinido ou por mais de 15 dias consecutivos (solitária prolongada) é expressamente proibido.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Lei 13.060/14 veda disparos de arma de fogo contra veículo que fuja de bloqueio policial, salvo quando o ato representar risco de morte ou lesão aos agentes ou a terceiros.',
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
          'Não é legítimo, salvo se ela representar risco imediato de morte ou de lesão aos agentes ou a terceiros.',
          'É sempre legítimo após duas ordens verbais de parada desatendidas.',
          'É obrigatório sempre que o fugitivo correr para área escura.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 2º, parágrafo único da Lei 13.060/14 diz que não é legítimo usar arma de fogo contra pessoa em fuga desarmada ou que não represente risco imediato de morte ou de lesão.',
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
          'Sistema Interamericano (OEA): formado pela Comissão Interamericana de Direitos Humanos (CIDH, em Washington/EUA — recebe petições individuais e emite recomendações) e pela CORTE Interamericana de Direitos Humanos (Corte IDH, em San José/Costa Rica — órgão jurisdicional que profere sentenças vinculantes!). O Brasil reconheceu a jurisdição obrigatória da Corte IDH em 1998. Principais regras da CADH: (a) Direito à vida desde o momento da concepção, em geral; (b) Proibição de restabelecimento da pena de morte nos países que a aboliram; (c) Direito de ser levado SEM DEMORA à presença de um juiz após a prisão (base da Audiência de Custódia — Art. 7º, 5!); (d) Duplo grau de jurisdição penal (Art. 8º, 2, "h"); (e) Prisão civil por dívida SOMENTE por inadimplemento de obrigação alimentar!',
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
        significado: 'Civis/Políticos → Sociais/Econômicos → Difusos/Meio Ambiente',
        aplicacao: 'Resolva qualquer classificação de dimensões de DH sem dúvida.',
      },
      {
        sigla: 'CIDADÃO → COMISSÃO (CIDH) → CORTE (San José)',
        significado: 'Fluxo de peticionamento no Sistema Interamericano',
        aplicacao: 'Indivíduo nunca peticiona direto na Corte IDH!',
      },
    ],
    dicasProva: [
      'A Declaração Universal dos Direitos Humanos (DUDH/1948) é formalmente uma RESOLUÇÃO da Assembleia Geral da ONU (soft law), não um tratado sujeito a aprovação pelo Congresso. Parte da doutrina reconhece força vinculante a ela, por expressar costume internacional.',
      'Diferencie Pacto de San José (status SUPRALEGAL — 1992) dos 4 tratados/protocolos aprovados pelo rito do Art. 5º § 3º CF (status de EMENDA CONSTITUCIONAL: Convenção da ONU sobre PCD, Protocolo Facultativo PCD, Tratado de Marraqueche e Convenção Interamericana contra o Racismo!).',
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
          'Regras de Bangkok: a Regra 22 proíbe isolamento ou segregação disciplinar para grávidas, mulheres com bebês e lactantes. A Regra 24 proíbe instrumentos de contenção no trabalho de parto, no parto e logo depois dele.',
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
    secoesDoutrina: [
      {
        titulo: '1. Organização da Polícia Civil do Maranhão (arts. 1º a 12)',
        conteudo:
          'A Lei nº 8.508/2006 define a Polícia Civil como unidade da Secretaria de Estado de Segurança Pública, essencial à justiça e indispensável à segurança pública, estruturada em carreira típica de Estado (art. 1º). O regime jurídico do policial é o da Lei nº 6.107/1994, junto com as normas próprias da atividade policial (art. 2º). A direção cabe ao Delegado-Geral, subordinado diretamente ao Secretário de Segurança Pública (art. 6º). O Governador o escolhe livremente entre delegados da ativa com 10 anos de efetivo exercício na atividade policial (art. 7º, redação da Lei nº 10.824/2018). O Conselho de Polícia Civil é órgão consultivo, deliberativo e fiscalizador, presidido pelo Delegado-Geral (art. 11).',
        pontosChave: [
          'São seis os princípios institucionais (art. 3º): respeito ao Estado Democrático de Direito, defesa da cidadania e dos direitos humanos, hierarquia, disciplina, legalidade e probidade.',
          'A lei nacional (Lei nº 14.735/2023, art. 8º) pede que o Delegado-Geral seja da classe mais elevada. A lei do Maranhão fala em 10 anos de atividade policial. Veja qual lei o enunciado cita.',
          'O Conselho decide por maioria, com decisões motivadas e publicadas no Diário Oficial (art. 11, § 2º).',
        ],
      },
      {
        titulo: '2. Ingresso, estágio probatório e promoção (arts. 17 a 34)',
        conteudo:
          'O ingresso é na classe inicial, por concurso de provas ou de provas e títulos, com investigação de conduta e curso de formação, ambos eliminatórios (art. 19). A idade mínima é de 18 anos (art. 20, IV). O estágio probatório dura 3 anos e é julgado pelo Conselho de Polícia Civil (art. 21). Quem falha em adaptação ao trabalho ou em equilíbrio emocional é exonerado. Quem falha em respeito à dignidade humana ou no cumprimento dos deveres é demitido (art. 22). A carreira tem 4 classes: 3ª, 2ª, 1ª e Especial (art. 17). A promoção alterna antiguidade e merecimento e exige 5 anos em cada classe e curso de aperfeiçoamento (arts. 29, 31 e 32).',
        pontosChave: [
          'Estágio probatório: itens I e II do art. 21, § 3º, levam à exoneração; itens III e IV, à demissão. A PC-MA 2018 cobrou o caso do escrivão sem equilíbrio emocional.',
          'Não se promove quem está em estágio probatório, em disponibilidade ou em licença para tratar de interesses particulares (art. 28, § 1º).',
          'No empate entre antiguidade e merecimento, prevalece a antiguidade (art. 34, parágrafo único).',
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
      'CF, art. 144, §§ 4º e 6º: a Polícia Civil é dirigida por delegado de carreira e subordina-se ao Governador.',
      'STF, Tema 541 (ARE 654.432): é proibida a greve de policiais civis e de todos os servidores que atuam diretamente na segurança pública.',
    ],
    mnemonicos: [
      {
        sigla: 'PCMA = Lei 8.508/06 (Especial) + Lei 6.107/94 (Subsidiária)',
        significado: 'Hierarquia legislativa estatutária do Maranhão',
        aplicacao: 'Lex specialis derogat legi generali: o estatuto da PCMA prevalece sobre o estatuto geral civil do Estado.',
      },
    ],
    dicasProva: [
      'A Polícia Civil do Maranhão integra o Poder Executivo. Ser "essencial à justiça" (art. 1º da lei) não a coloca no Poder Judiciário.',
      'Remoção com mudança de sede só depois de 2 anos na sede, salvo decisão fundamentada do Conselho. O removido tem 5 dias para pedir a revisão ao Conselho (arts. 26 e 27). A prova de 2026 cobrou os dois prazos.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O Delegado-Geral é escolhido pelo Governador entre delegados da ativa com 10 anos de atividade policial (Lei nº 8.508/2006, art. 7º).',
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
    secoesDoutrina: [
      {
        titulo: '1. As 10 Etapas Cronológicas da Cadeia de Custódia (Art. 158-B CPP — Lei 13.964/19)',
        conteudo:
          'A Cadeia de Custódia (Arts. 158-A a 158-F do CPP) é o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes. O Art. 158-B lista exatamente 10 ETAPAS OBRIGATÓRIAS: (1) Reconhecimento; (2) Isolamento; (3) Fixação (descrição detalhada com fotos/croquis); (4) Coleta (preferencialmente pelo perito oficial!); (5) Acondicionamento (embalado de forma individualizada com lacre inviolável!); (6) Transporte; (7) Recebimento; (8) Processamento (exame pericial no instituto); (9) Armazenamento; (10) Descarte (liberação do vestígio, com autorização judicial quando pertinente).',
        pontosChave: [
          'Início da Cadeia de Custódia (Art. 158-A, § 1º): Começa com a PRESERVAÇÃO DO LOCAL de crime ou com procedimentos policiais/periciais nos quais seja detectada a existência de vestígio (NÃO começa no laboratório!).',
          'Primeiro Agente no Local (Art. 158-A, § 2º): o agente público (PM, GM, PRF, PC) que reconhecer um elemento como de potencial interesse para a produção da prova pericial fica responsável por sua PRESERVAÇÃO (e NÃO deve mexer, limpar ou recolher sem necessidade, salvo risco iminente de perecimento!).',
          'Mnemônico das etapas: R-I-F-C-A-T-R-P-A-D.',
        ],
      },
      {
        titulo: '2. Central de Custódia, Lacre, Quebra da Cadeia de Custódia e Jurisprudência do STJ',
        conteudo:
          'Todos os recipientes com vestígios devem receber lacre com numeração individualizada; o rompimento do lacre somente pode ser feito pelo perito que vai proceder ao exame (e deve registrar o motivo se outra pessoa o abrir, como o juiz/audiência). Quebra da cadeia de custódia (violação do rito dos Arts. 158-A a 158-F): segundo a jurisprudência consolidada do STJ (HC 653.515, Sexta Turma), a eventual quebra ou irregularidade na cadeia de custódia NÃO gera nulidade automática/absoluta imediata da prova em todos os casos, mas afeta a CREDIBILIDADE e o VALOR PROBATÓRIO do vestígio, cabendo ao juiz sopesá-la à luz dos demais elementos (podendo torná-la imprestável se houver dúvida fundada sobre adulteração/autenticidade)!',
        pontosChave: [
          'Art. 158-C § 2º: É PROIBIDA a entrada em locais isolados bem como a remoção de quaisquer vestígios de locais de crime ANTES da liberação por parte do perito responsável, sendo tipificada como FRAUDE PROCESSUAL (Art. 347 CP) a sua realização!',
          'Exame de Corpo de Delito tem prioridade quando envolver violência doméstica contra mulher, criança, adolescente, idoso ou PCD (Art. 158, parágrafo único CPP)!',
          'Todo instituto de criminalística deve ter uma central de custódia para guardar e controlar os vestígios (art. 158-E).',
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
        certo: 'O descarte é a liberação do vestígio, com autorização judicial quando pertinente (art. 158-B, X).',
        pegadinha: 'Dizer que todo descarte exige autorização judicial, ou que a cadeia de custódia acaba com a emissão do laudo.',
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
        pergunta: 'Qual etapa da cadeia de custódia corresponde à liberação do vestígio, com autorização judicial quando pertinente (Art. 158-B, X)?',
        opcoes: ['Descarte.', 'Fixação.', 'Acondicionamento.'],
        corretaIndex: 0,
        explicacao: 'A 10ª e última etapa é o descarte. A autorização judicial é exigida quando pertinente, e não em todo caso.',
      },
    ],
  },

  'estatuto-servidores-maranhao-6107': {
    secoesDoutrina: [
      {
        titulo: '1. Lei Estadual nº 6.107/1994 (Estatuto do Maranhão) — Posse, Exercício e Estágio',
        conteudo:
          'A Lei Estadual nº 6.107/1994 é o Estatuto dos Servidores Públicos Civis do Estado do Maranhão (cobrada na PCMA e concursos estaduais maranhenses!). ATENÇÃO MÁXIMA À DIFERENÇA DE PRAZOS EM RELAÇÃO À UNIÃO E IMPERATRIZ: Na Lei 6.107/94 (Maranhão): (1) Prazo para POSSE = 30 DIAS a contar da publicação do ato de provimento no Diário Oficial (prorrogável por mais 30 dias a requerimento); (2) Prazo para ENTRAR EM EXERCÍCIO = 30 DIAS contados da data da posse! (Atenção: na União, Lei 8.112, são 15 dias, e em Imperatriz, Lei 1.593/2015, são 5 dias úteis — no Estado do Maranhão 6.107/94 são 30 dias para posse e 30 dias para exercício!).',
        pontosChave: [
          'Efeito da perda de prazo na Lei 6.107/94: não tomou posse no prazo → ato de provimento tornado SEM EFEITO; tomou posse e não entrou em exercício → EXONERAÇÃO de ofício!',
          'Estabilidade constitucional após reforma da EC 19/98: 3 anos (36 meses) de efetivo exercício e avaliação especial de desempenho (ainda que o texto antigo estadual de 1994 mencionasse 2 anos — prevalece o Art. 41 da CF/88!).',
        ],
      },
      {
        titulo: '2. Vantagens, Licenças e Regime Disciplinar na Lei Estadual nº 6.107/1994',
        conteudo:
          'Formas de provimento na 6.107/94: Nomeação, Promoção, Readaptação, Reversão, Aproveitamento, Reintegração e Recondução (o acesso e a transferência foram revogados pela Lei 7.356/98, e a SV 43 do STF veda investir em cargo de outra carreira sem concurso). Licenças do art. 118: tratamento de saúde; acidente em serviço e doença profissional; doença em pessoa da família; gestante ou adotante; paternidade; acompanhar cônjuge ou companheiro; serviço militar; prêmio à assiduidade; interesses particulares; e mandato classista. Penalidades do art. 221, da mais leve à mais grave: advertência, repreensão, suspensão (até 90 dias), demissão, cassação de aposentadoria ou disponibilidade e destituição do cargo em comissão. Multa não é pena autônoma: é a suspensão convertida, à base de 50% por dia, por conveniência do serviço (art. 225, § 2º).',
        pontosChave: [
          'Acumulação ilícita (art. 214): de boa-fé, o servidor opta por um dos cargos e não devolve o que recebeu; provada a má-fé, há demissão do cargo e restituição obrigatória do que foi recebido indevidamente.',
          'Inassiduidade habitual e abandono de cargo (art. 228): o abandono é a ausência intencional por mais de 30 dias consecutivos; a inassiduidade são 60 dias de falta, interpolados, em 12 meses. Os dois levam à DEMISSÃO.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Comparativo no Maranhão: prazos da 6.107/94 vs Imperatriz 1.593/15',
      cenario:
        'Candidato aprovado simultaneamente para Investigador da PCMA (Estado/MA) e Guarda Municipal de Imperatriz (Município) toma posse nos dois em diferentes datas e conta 25 dias após a posse para iniciar o exercício.',
      analisePassoAPasso: [
        '1º — Na PCMA (Lei Estadual 6.107/94): o prazo de exercício é de 30 DIAS da posse — logo, no 25º dia ainda está dentro do prazo legal estadual!',
        '2º — Em Imperatriz (Lei Municipal 1.593/15): o prazo de exercício é de apenas 5 DIAS ÚTEIS da posse (art. 14). No 25º dia, já perdeu o prazo e fica sujeito à exoneração!',
      ],
      conclusaoBanca: 'Estado do Maranhão (6.107/94) = 30d posse / 30d exercício; União (8.112/90) = 30d posse / 15d exercício; Imperatriz (1.593/15) = 30d posse / 5 dias úteis para o exercício.',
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
      'Prescrição disciplinar segue o padrão estatutário: 5 anos (demissão, cassação e destituição), 2 anos (suspensão) e 180 dias (advertência e repreensão), contados da prática do ato ou do seu conhecimento pela administração (art. 233).',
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
    secoesDoutrina: [
      {
        titulo: '1. Infrações e penas (arts. 55 a 65)',
        conteudo:
          'A lei separa as infrações em leves, médias e graves (art. 56) e lista à parte as faltas punidas com demissão (art. 58). As penas são seis: advertência, repreensão, suspensão, demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão (art. 59). A suspensão segue a gravidade: de 1 a 10 dias na leve, de 11 a 30 na média e de 31 a 90 na grave (art. 57). Por conveniência do serviço, a suspensão de até 30 dias pode virar multa de 50% da remuneração por dia, se o servidor for primário, que continua trabalhando (art. 63, parágrafo único).',
        pontosChave: [
          'Repreensão: descumprimento de dever, violação de proibição ou reincidência em falta leve (art. 62).',
          'Demissão: abandono é faltar mais de 30 dias seguidos; inassiduidade habitual é faltar 60 dias intercalados em 12 meses (art. 58, II e III).',
          'O registro da pena é cancelado de ofício em 3 anos (advertência e repreensão) ou 5 anos (suspensão), sem efeito retroativo (art. 65).',
        ],
      },
      {
        titulo: '2. Sindicância, processo e afastamento (arts. 72 a 112)',
        conteudo:
          'Podem mandar apurar o Secretário de Segurança Pública, o Delegado-Geral, o Corregedor-Geral do Sistema de Segurança e o Corregedor Adjunto de Polícia Civil (art. 72). A sindicância dura 30 dias, prorrogáveis por mais 30, e pode resultar em arquivamento, advertência, suspensão de até 30 dias ou processo disciplinar (art. 75). O processo é obrigatório para suspensão acima de 30 dias, demissão, cassação ou destituição (art. 76). A comissão tem 3 servidores estáveis, de classe igual ou superior à do acusado (art. 78). O prazo é de 60 dias, prorrogável uma vez por igual período (art. 81).',
        pontosChave: [
          'Defesa escrita: 10 dias, ou 20 dias comuns para dois ou mais indiciados (art. 102). Na sindicância, 7 ou 14 dias.',
          'O interrogatório vem depois das testemunhas (art. 99). A defesa pode arrolar até 5 testemunhas por acusado (art. 93).',
          'Afastamento preventivo: até 60 dias, prorrogáveis por mais 60. Conta como efetivo exercício e não se desconta da pena (art. 77).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Corregedoria PCMA — Suspensão Preventiva, Interrogatório e Revisão',
      cenario:
        'Policial civil investigado por vazamento de operação é afastado preventivamente por 60 dias com suspensão de salário e interrogado antes da oitiva das testemunhas de acusação, mesmo requerendo inversão.',
      analisePassoAPasso: [
        '1º — O afastamento preventivo conta como efetivo exercício (art. 77, § 3º). Por isso, não autoriza cortar a remuneração: é cautela, não é pena.',
        '2º — O interrogatório vem depois das testemunhas (art. 99 da Lei nº 8.508/2006). Interrogar antes inverte a ordem da lei.',
      ],
      conclusaoBanca: 'Afastamento preventivo mantém a remuneração e o interrogatório final garante o contraditório.',
    },
    jurisprudenciaVinculada: [
      'STF, Súmula Vinculante 5: a falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição.',
      'STJ, Súmula 591: é permitida a prova emprestada no processo disciplinar, se autorizada pelo juízo competente e respeitados o contraditório e a ampla defesa.',
      'STJ, Súmula 650 (servidor federal): nas hipóteses do art. 132 da Lei nº 8.112/1990, a autoridade não pode aplicar pena diversa da demissão.',
    ],
    mnemonicos: [
      {
        sigla: 'AFASTAMENTO PREVENTIVO = COM REMUNERAÇÃO · REVISÃO PAD = NÃO AGRAVA PENA',
        significado: 'Duas garantias universais do acusado no Processo Administrativo Disciplinar',
        aplicacao: 'Evita pegadinhas sobre corte salarial imediato e reformatio in pejus na revisão.',
      },
    ],
    dicasProva: [
      'Revelia não é confissão. A autoridade designa defensor dativo, bacharel em Direito, de cargo superior ou da mesma classe do indiciado (art. 107).',
      'Quem responde a sindicância ou processo disciplinar não pode ser exonerado a pedido antes do fim (art. 52).',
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
        explicacao: 'No direito sancionador não há confissão presumida pela revelia; nomeia-se defensor dativo (bacharel em Direito, art. 107) para apresentar defesa.',
      },
    ],
  },
};
