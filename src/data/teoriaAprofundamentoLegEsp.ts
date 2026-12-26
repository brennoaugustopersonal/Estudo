import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — LEGISLAÇÃO PENAL EXTRAVAGANTE (7 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_LEG_ESP: Record<string, ConteudoAprofundadoTopico> = {
  'crimes-hediondos-8072': {
    secoesDoutrina: [
      {
        titulo: '1. Sistema Legal de Hediondez (Lei nº 8.072/1990) e Rol Taxativo',
        conteudo:
          'O Brasil adota o SISTEMA LEGAL (rol taxativo previsto em lei formal): somente é hediondo o crime previsto no Art. 1º da Lei nº 8.072/1990 (consumado OU tentado!). Os EQUIPARADOS a hediondos (3Ts: Tráfico ilícito de drogas, Tortura e Terrorismo) decorrem diretamente do Art. 5º, XLIII da CF/88. Consequências constitucionais e legais: (1) Insuscetíveis de Anistia, Graça e Indulto (3Ts + Hediondos); (2) Inafiançáveis na esfera policial e judicial (ATENÇÃO: cabe LIBERDADE PROVISÓRIA SEM FIANÇA — STF!); (3) Prisão Temporária com prazo dilatado de 30 dias prorrogável por mais 30 dias.',
        pontosChave: [
          'Regime inicial de cumprimento de pena: O STF (HC 111.840) declarou INCONSTITUCIONAL a obrigatoriedade do regime inicial fechado (o juiz fixa o regime conforme o Art. 33 do CP!). Antes disso, a Súmula Vinculante 26 já tratava da inconstitucionalidade do regime integralmente fechado, que impedia a progressão.',
          'Inclusões recentes no rol (2019–2026): Feminicídio autônomo (Art. 121-A CP), homicídio funcional qualificado contra agente de segurança pública/familiares, roubo circunstanciado pela restrição de liberdade ou arma de fogo (permitido/restrito/proibido), extorsão qualificada pela restrição/lesão/morte, tráfico de criança ou adolescente, furto qualificado por emprego de explosivo, porte/posse ilegal de arma de uso PROIBIDO e crimes do ECA (Lei 14.811/24)! Em 2025 e 2026 entraram a lesão gravíssima ou seguida de morte em instituição de ensino (Lei 15.159/2025), o vicaricídio (art. 121-B do CP, Lei 15.384/2026) e o domínio social estruturado (Lei 15.358/2026).',
          'Lei nº 14.811/2024, contra criança e adolescente: sequestro de menor de 18 anos, tráfico de pessoas e indução ao suicídio pela internet.',
        ],
      },
      {
        titulo: '2. Progressão de Regime (Lei 15.358/2026) e Exceções de Hediondez',
        conteudo:
          'O art. 112 da LEP foi endurecido pela Lei nº 15.358/2026. Para crime hediondo ou equiparado: SEM resultado morte = 70% (primário) e 80% (reincidente em hediondo); COM resultado morte = 75% (primário) e 85% (reincidente em hediondo), sempre vedado o livramento condicional. O feminicídio cometido por primário também exige 75%, sem livramento. Como a lei é mais grave, ela só alcança fatos a partir de 25/3/2026: para os anteriores continuam valendo 40%, 50%, 55% (feminicídio), 60% e 70%, do Pacote Anticrime e da Lei 14.994/2024.',
        pontosChave: [
          'Tráfico Privilegiado (Art. 33, § 4º da Lei 11.343/06) NÃO É HEDIONDO (Art. 112, § 5º da LEP + STF)!',
          'Roubo majorado APENAS pelo concurso de agentes (sem arma de fogo e sem restrição de liberdade) NÃO É HEDIONDO!',
          'Associação para o tráfico (Art. 35 da Lei 11.343/06) NÃO É EQUIPARADA A HEDIONDO (jurisprudência pacífica STJ)!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — Rol Taxativo de Hediondez & Liberdade Provisória',
      cenario:
        'Preso em flagrante por tráfico privilegiado (Art. 33 § 4º) tem sua liberdade provisória negada pelo delegado e depois recebe negativa de progressão com o percentual de crime hediondo.',
      analisePassoAPasso: [
        '1º — O delegado só arbitra fiança se a pena máxima não passar de 4 anos (art. 322 do CPP). A do tráfico passa, então a decisão é do juiz, que PODE conceder liberdade provisória se ausentes os requisitos da preventiva.',
        '2º — Tráfico privilegiado (§ 4º) não é crime hediondo: progride como crime comum sem violência (1/6 da pena, se primário)!',
      ],
      conclusaoBanca: 'Tráfico privilegiado progride com 1/6 da pena (regra geral) e associação para o tráfico não é hedionda.',
    },
    jurisprudenciaVinculada: [
      'STF HC 111.840: É inconstitucional a imposição automática do regime inicial fechado nos crimes hediondos e equiparados.',
      'STJ Súmula 512 (superada!) e Art. 112 § 5º LEP: O tráfico privilegiado (§ 4º Art. 33) NÃO constitui crime hediondo ou equiparado.',
    ],
    mnemonicos: [
      {
        sigla: 'HEDIONDO: 70% / 80% (sem morte) · 75% / 85% (com morte — sem LC) · 75% (feminicídio)',
        significado: 'Primário / reincidente no Art. 112 da LEP (Lei 15.358/2026)',
        aplicacao: 'Some 5 pontos quando há morte. No feminicídio e nos hediondos com resultado morte é VEDADO o livramento condicional.',
      },
    ],
    dicasProva: [
      'Lesão corporal dolosa GRAVÍSSIMA ou SEGUIDA DE MORTE praticada contra autoridade/agente de segurança pública ou seus familiares até 3º grau em razão da função TAMBÉM é crime hediondo (Art. 1º, I-A Lei 8.072/90).',
      'Comércio ilegal (Art. 17) e tráfico internacional (Art. 18) de armas de fogo são hediondos; já a posse/porte de uso RESTRITO (sem ser PROIBIDO) deixou de ser hedionda com o Pacote Anticrime — atenção máxima à diferença entre uso RESTRITO e uso PROIBIDO no Art. 1º, parágrafo único, II!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A associação para o tráfico (Art. 35 da Lei 11.343/06) e o tráfico privilegiado (Art. 33 § 4º) NÃO são hediondos nem equiparados.',
        pegadinha: 'Incluir a associação para o tráfico ou o tráfico privilegiado no rol de crimes equiparados a hediondos.',
      },
      {
        certo: 'A posse ou porte ilegal de arma de fogo de uso PROIBIDO é crime hediondo (desde a Lei 13.964/19), mas não o de uso meramente permitido.',
        pegadinha: 'Afirmar que qualquer porte ilegal de arma de fogo de uso permitido é crime hediondo.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Assinale a alternativa que apresenta um crime que, segundo a jurisprudência e a lei vigente, É considerado hediondo:',
        opcoes: [
          'Roubo circunstanciado pelo emprego de arma de fogo ou com restrição de liberdade da vítima.',
          'Associação para o tráfico de drogas (Art. 35 da Lei 11.343/06).',
          'Tráfico privilegiado (Art. 33, § 4º da Lei 11.343/06).',
        ],
        corretaIndex: 0,
        explicacao: 'O Pacote Anticrime ampliou o art. 1º, II: roubo com restrição da liberdade da vítima (a), com arma de fogo (b) ou com lesão grave ou morte (c).',
      },
      {
        pergunta: 'Nos crimes hediondos e equiparados, a prisão temporária prevista na Lei nº 8.072/90 tem prazo máximo de:',
        opcoes: ['30 dias, prorrogável por igual período em caso de extrema e comprovada necessidade.', '5 dias, prorrogável por mais 5 dias.', '15 dias improrrogáveis.'],
        corretaIndex: 0,
        explicacao: 'Art. 2º, § 4º da Lei 8.072/90: prazo de 30 dias (+30), contra 5 dias (+5) da regra geral da Lei 7.960/89.',
      },
    ],
  },

  'tortura-racismo-injuria-racial': {
    secoesDoutrina: [
      {
        titulo: '1. Lei de Tortura (Lei nº 9.455/1997) — Crime Comum, Omissão Penal e Extraterritorialidade',
        conteudo:
          'ATENÇÃO MÁXIMA: Ao contrário do que muitos pensam, a Tortura no Brasil NÃO é crime próprio de funcionário público — é CRIME COMUM (qualquer particular pode praticá-la, ex: pai que tortura filho ou criminoso que tortura vítima para obter senha — STJ)! As modalidades clássicas do Art. 1º, I exigem finalidade específica (obter confissão/informação, provocar ação/omissão criminosa ou razão de discriminação racial/religiosa) + intenso sofrimento físico ou mental. Já a Tortura-Castigo (Art. 1º, II) exige relação de guarda, poder ou autoridade (ex: agente penitenciário, pai, professor) + emprego de violência ou grave ameaça. A Lei nº 15.410/2026 criou o inciso III: submeter mulher, reiteradamente, a intenso sofrimento físico ou mental em contexto de violência doméstica e familiar.',
        pontosChave: [
          'Tortura Omissão / Imprópria (Art. 1º, § 2º): aquele que se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de DETENÇÃO de 1 a 4 ANOS! (Atenção: pena bem menor que a tortura ativa de reclusão 2 a 8 anos!).',
          'Aumento de pena (+1/6 a +1/3): cometida por agente público, contra criança, gestante, portador de deficiência, adolescente ou maior de 60 anos, ou mediante sequestro.',
          'Efeitos automáticos da condenação (Art. 1º, § 5º): PERDA DO CARGO/FUNÇÃO/EMPREGO PÚBLICO e interdição para seu exercício pelo DOBRO do prazo da pena aplicada (efeito automático — independe de motivação expressa na sentença, ao contrário do Abuso de Autoridade!).',
          'Extraterritorialidade (Art. 2º): aplica-se a lei brasileira ainda que o crime não tenha sido cometido no território nacional, sendo a vítima brasileira OU encontrando-se o agente em local sob jurisdição brasileira.',
          'Pela pena menor, a doutrina majoritária não equipara a tortura por omissão a crime hediondo.',
        ],
      },
      {
        titulo: '2. Lei de Racismo (Lei nº 7.716/1989) & Nova Injúria Racial (Lei nº 14.532/2023)',
        conteudo:
          'MUDANÇA DE 2023 (Lei nº 14.532/2023 + STF MI 4733 / ADO 26): A Injúria Racial foi deslocada para o Art. 2º-A da Lei nº 7.716/1989 ("Injuriar alguém, ofendendo-lhe a dignidade ou o decoro, em razão de raça, cor, etnia ou procedência nacional" — pena de RECLUSÃO DE 2 A 5 ANOS E MULTA)! Com isso: (1) Tanto o Racismo quanto a Injúria Racial são crimes INAFIANÇÁVEIS e IMPRESCRITÍVEIS (Art. 5º, XLII CF e STF); (2) A ação penal da Injúria Racial passou a ser PÚBLICA INCONDICIONADA (não depende mais de representação da vítima!); (3) A injúria em razão de religião ou condição de pessoa idosa/deficiente permaneceu no Art. 140 § 3º do CP (ação pública condicionada à representação!).',
        pontosChave: [
          'Causa de aumento no Art. 2º-A, parágrafo único: pena aumenta de METADE (+1/2) se a injúria racial for cometida mediante concurso de 2 ou mais pessoas!',
          'Recreativa (Art. 20-A): o racismo recreativo (contexto de descontração, humor, diversão) é causa de AUMENTO de pena de 1/3 até a metade!',
          'Homotransfobia (STF ADO 26 / MI 4733): condutas homofóbicas e transfóbicas equiparam-se ao crime de racismo da Lei 7.716/89 enquanto o Congresso não legislar.',
          'Antes da lei nova, o STF já considerava a injúria racial imprescritível (HC 154.248).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais 2025/2026 — Tortura Omissão, Injúria Racial 14.532 e Racismo Recreativo',
      cenario:
        'Durante revista em delegacia, agente presencia colega aplicando choque elétrico em preso para arrancar confissão de assalto e não faz nada para impedir; paralelamente, torcedor xinga jogador negro no estádio em razão da cor.',
      analisePassoAPasso: [
        '1º — O colega torturador comete tortura-prova (reclusão 2-8 anos + aumento de 1/6 a 1/3 por ser agente público + perda automática do cargo). O agente que se omitiu com dever de evitar responde por tortura-omissão (detenção de 1 a 4 anos!).',
        '2º — Pela Lei nº 14.532/2023, ofensa em razão de raça/cor é Injúria Racial no Art. 2º-A da Lei 7.716/89: inafiançável, imprescritível e de ação penal pública INCONDICIONADA (já o RACISMO do art. 20 cometido em atividade esportiva ou cultural tem pena de 2 a 5 anos e proibição de frequentar esses locais por 3 anos — Art. 20, § 2º-A!).',
      ],
      conclusaoBanca: 'Tortura omissiva tem pena de detenção (1–4a); injúria racial agora é pública incondicionada no Art. 2º-A da Lei 7.716/89.',
    },
    jurisprudenciaVinculada: [
      'STF HC 154.248 + Lei 14.532/2023: Injúria racial equipara-se a racismo (imprescritível, inafiançável e ação penal pública incondicionada).',
      'STF ADO 26: Homofobia e transfobia enquadram-se nos tipos penais da Lei do Racismo (Lei 7.716/89).',
    ],
    mnemonicos: [
      {
        sigla: 'TORTURA PERDE O CARGO AUTOMÁTICO (x2 interdição) · ABUSO SÓ NA REINCIDÊNCIA',
        significado: 'Art. 1º § 5º Lei 9.455/97 vs Art. 4º Lei 13.869/19',
        aplicacao: 'Diferencia efeito condenatório da Tortura (automático na 1ª condenação!) do Abuso de Autoridade (exige reincidência e fundamentação).',
      },
      {
        sigla: 'LEI 14.532/23: Injúria Raça/Cor/Etnia/Origem = Lei 7.716 · Religião/Idoso/PCD = CP 140 § 3º',
        significado: 'O que mudou de código em 2023 na injúria preconceituosa',
        aplicacao: 'Religião e pessoa idosa/PCD continuaram no Código Penal com ação condicionada à representação!',
      },
    ],
    dicasProva: [
      'Na Tortura, NÃO existe prisão em flagrante afiançável, NÃO existe anistia, graça ou indulto — mas a tortura é PRESCRITÍVEL (cuidado: racismo/grupos armados são imprescritíveis; 3Ts + Hediondos são inafiançáveis e insuscetíveis de graça/anistia, MAS prescrevem!).',
      'Na Lei de Tortura, a discriminação tipificada no Art. 1º, I, "c" é APENAS racial ou religiosa (não inclui orientação sexual literal ali, embora o STF aplique a Lei 7.716/89 para homotransfobia).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Qualquer pessoa comum pode cometer o crime de tortura, pois a qualidade de agente público é causa de aumento de pena e não elementar do crime.',
        pegadinha: 'Afirmar que a Lei de Tortura se aplica exclusivamente a policiais e funcionários públicos no exercício do cargo.',
      },
      {
        certo: 'A condenação por tortura omissiva (Art. 1º § 2º) comina detenção de 1 a 4 anos e não afasta a perda automática do cargo na forma da lei.',
        pegadinha: 'Dizer que o omisso na tortura responde exatamente com a mesma pena (reclusão de 2 a 8 anos) do autor executor.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Após a Lei nº 14.532/2023, a ofensa à dignidade de pessoa específica em razão de sua raça ou cor (injúria racial) passou a ser:',
        opcoes: [
          'Crime previsto na Lei nº 7.716/89, inafiançável, imprescritível e de ação penal pública incondicionada.',
          'Crime do Art. 140 § 3º do CP de ação penal pública condicionada à representação.',
          'Crime afiançável na delegacia mediante fiança arbitrada pelo delegado.',
        ],
        corretaIndex: 0,
        explicacao: 'A Lei 14.532/23 criou o Art. 2º-A da Lei 7.716/89 (reclusão 2-5 anos), tornando a injúria racial pública incondicionada, imprescritível e inafiançável.',
      },
      {
        pergunta: 'Agente penitenciário presencia colegas espancando preso para fazê-lo confessar plano de fuga e, mesmo tendo dever legal de evitar e apurar, permanece inerte. Ele comete:',
        opcoes: [
          'Crime de tortura na modalidade omissiva (Art. 1º, § 2º), punido com detenção de 1 a 4 anos.',
          'Mera infração disciplinar administrativa sem repercussão penal.',
          'O mesmo tipo de tortura ativa (reclusão de 2 a 8 anos) sem distinção punitiva.',
        ],
        corretaIndex: 0,
        explicacao: 'A Lei 9.455/97 criou pena própria mais branda (detenção de 1 a 4 anos) para quem se omite quando tinha dever de evitar ou apurar.',
      },
    ],
  },

  'organizacoes-criminosas-12850': {
    secoesDoutrina: [
      {
        titulo: '1. Conceito Legal de Organização Criminosa (Lei nº 12.850/2013) vs Associação Criminosa',
        conteudo:
          'ORGANIZAÇÃO CRIMINOSA (Art. 1º, § 1º da Lei 12.850/13): associação de 4 OU MAIS PESSOAS, estruturalmente ordenada e caracterizada pela divisão de tarefas (ainda que informalmente), com objetivo de obter vantagem de qualquer natureza mediante prática de infrações penais cujas PENAS MÁXIMAS SEJAM SUPERIORES A 4 ANOS (> 4 anos!) OU que sejam de caráter transnacional! Pena: reclusão de 3 a 8 anos + multa. Já a ASSOCIAÇÃO CRIMINOSA (Art. 288 CP): 3 ou mais pessoas para o fim específico de cometer crimes (sem exigência de estrutura empresarial nem pena > 4 anos!).',
        pontosChave: [
          'Aumento de pena até a METADE (+1/2): se houver emprego de arma de fogo na atuação da ORCRIM! Agravada para quem exerce o comando individual ou coletivo da organização!',
          'Vedação de progressão para quem mantém o vínculo (Art. 2º, § 9º — Pacote Anticrime): o condenado por integrar organização criminosa ou por crime praticado por meio de ORCRIM NÃO poderá progredir de regime ou obter livramento condicional caso haja elementos probatórios que indiquem a manutenção do vínculo associativo! E líderes de ORCRIM armada iniciam cumprimento em estabelecimento penal de segurança máxima!',
          'Funcionário público envolvido: juiz pode determinar afastamento cautelar do cargo sem prejuízo da remuneração; condenação gera perda automática do cargo e interdição de 8 ANOS subsequentes ao cumprimento da pena!',
          'Associação para o tráfico (Lei nº 11.343/2006, art. 35): bastam 2 pessoas.',
        ],
      },
      {
        titulo: '2. Meios Especiais de Obtenção de Prova: Colaboração Premiada, Ação Controlada e Infiltração',
        conteudo:
          'Meios de prova do Art. 3º: Colaboração Premiada, Captação Ambiental (Art. 8º-A da Lei 9.296/96), Ação Controlada, Acesso a Registros Telefônicos/Telemáticos, Quebra de Sigilo e Infiltração de Agentes (inclusive virtual). ATENÇÃO ÀS AUTORIZAÇÕES JUDICIAIS: (1) AÇÃO CONTROLADA (flagrante retardado/prorrogado, Art. 8º): na Lei 12.850/13 NÃO exige autorização judicial prévia — exige apenas PRÉVIA COMUNICAÇÃO ao juiz competente! (Diferente da Lei de Drogas 11.343/06 Art. 53 II, que EXIGE autorização judicial e oitiva do MP!). (2) INFILTRAÇÃO DE AGENTES (Art. 10): EXIGE prévia autorização judicial fundamentada; prazo de até 6 meses (renovável), com relatório circunstanciado.',
        pontosChave: [
          'Delegado de Polícia e Colaboração Premiada (STF ADI 5508): O Delegado de Polícia PODE celebrar acordo de colaboração premiada nos autos do inquérito policial (mediante manifestação do MP antes da homologação judicial)!',
          'Juiz NÃO participa das negociações da colaboração premiada (Art. 4º, § 6º) e NÃO pode proferir sentença condenatória baseada EXCLUSIVAMENTE nas declarações do colaborador (regra de corroboração — Art. 4º, § 16)!',
          'Infiltração virtual de agentes: até 6 meses, com renovações, sem passar de 720 dias no total (art. 10-A, § 4º).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF/PCMA — Ação Controlada (12.850 vs Drogas) & Requisitos da ORCRIM',
      cenario:
        'Cinco integrantes estruturados com divisão de tarefas praticam estelionatos simples cuja pena máxima é de 5 anos; a Polícia Civil decide retardar a prisão em flagrante para identificar o chefe financiador.',
      analisePassoAPasso: [
        '1º — >= 4 pessoas + estrutura ordenada/divisão de tarefas + pena máxima > 4 anos (estelionato = 5 anos) → configura Organização Criminosa da Lei 12.850/13!',
        '2º — Para a Ação Controlada exclusivamente sob a Lei 12.850/13, basta prévia COMUNICAÇÃO ao juiz competente (que se necessário estabelecerá os limites), sem depender de prévia autorização judicial (cuidado: se for tráfico da Lei 11.343/06, o Art. 53 exige autorização judicial!).',
      ],
      conclusaoBanca: 'ORCRIM exige 4+ pessoas e pena máxima > 4 anos; ação controlada na 12.850/13 exige apenas comunicação prévia ao juiz.',
    },
    jurisprudenciaVinculada: [
      'STF ADI 5508: É constitucional a legitimidade do Delegado de Polícia para formalizar acordos de colaboração premiada na fase do IP.',
      'Lei 12.850/13 Art. 4º § 16: Vedada prolação de sentença condenatória ou decretação de cautelar pessoal exclusivamente com base na palavra do colaborador.',
    ],
    mnemonicos: [
      {
        sigla: 'ORCRIM = 4+ pessoas + Estrutura + Máxima > 4 anos (ou Transnacional)',
        significado: 'Requisitos cumulativos do Art. 1º § 1º da Lei 12.850/13',
        aplicacao: 'Associação Criminosa (288 CP) = 3+; Associação p/ Tráfico (35 Drogas) = 2+; ORCRIM = 4+.',
      },
      {
        sigla: 'AÇÃO CONTROLADA: 12.850 (Comunicação Prévia) · 11.343 Drogas (Autorização Judicial)',
        significado: 'Diferença entre associação e organização criminosa',
        aplicacao: 'Veja sempre qual lei o enunciado cita para responder se precisa de comunicação ou autorização judicial.',
      },
    ],
    dicasProva: [
      'Agente infiltrado que comete crime no curso da infiltração: NÃO é punível se NÃO for exigível conduta diversa (inexigibilidade de conduta diversa exclui culpabilidade — Art. 13, parágrafo único!). Mas se houver excesso, responde por ele.',
      'Na Colaboração Premiada, se a colaboração ocorrer APÓS a sentença, a pena poderá ser reduzida até a METADE ou admitida progressão de regime mesmo ausentes requisitos objetivos!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na Lei 12.850/13 (ORCRIM), a ação controlada exige prévia comunicação ao juiz competente; na Lei de Drogas (11.343/06), exige autorização judicial.',
        pegadinha: 'Exigir prévia autorização judicial obrigatória para a ação controlada na Lei de Organizações Criminosas.',
      },
      {
        certo: 'Para configurar ORCRIM exige-se pena máxima SUPERIOR a 4 anos (ou caráter transnacional); pena máxima IGUAL a 4 anos NÃO configura ORCRIM interna.',
        pegadinha: 'Afirmar que crimes com pena máxima igual ou superior a 4 anos configuram organização criminosa (a lei exige estritamente SUPERIOR a 4 anos!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para que haja Organização Criminosa nos termos da Lei nº 12.850/2013, além da estrutura ordenada e divisão de tarefas, exige-se:',
        opcoes: [
          '4 ou mais pessoas voltadas a infrações com pena máxima superior a 4 anos ou transnacionais.',
          '3 ou mais pessoas voltadas a qualquer crime doloso com pena mínima de 2 anos.',
          '2 ou mais pessoas independentemente da quantidade de pena cominada.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 1º § 1º: 4 ou mais pessoas + estrutura ordenada + divisão de tarefas + pena máxima > 4 anos ou caráter transnacional.',
      },
      {
        pergunta: 'De acordo com o STF (ADI 5508) e a Lei nº 12.850/13, o Delegado de Polícia:',
        opcoes: [
          'Possui legitimidade para celebrar acordo de colaboração premiada nos autos do inquérito policial, ouvido o Ministério Público.',
          'É impedido constitucionalmente de propor colaboração premiada em qualquer fase.',
          'Pode homologar sozinho a colaboração premiada sem intervenção do Poder Judiciário.',
        ],
        corretaIndex: 0,
        explicacao: 'O Delegado pode celebrar o acordo no IP com oitiva do MP, cabendo ao juiz apenas homologar (sem participar das tratativas).',
      },
    ],
  },

  'leg-drogas-11343-tema506': {
    secoesDoutrina: [
      {
        titulo: '1. Tema 506 STF (2024): Descriminalização Parcial da Maconha para Uso Pessoal até 40g',
        conteudo:
          'ATUALIZAÇÃO HISTÓRICA OBRIGATÓRIA (STF RE 635.659 — Tema 506, julgado em 2024): O STF decidiu que NÃO comete infração PENAL (passa a ser ilícito estritamente ADMINISTRATIVO, sem repercussão criminal nem antecedentes!) quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo, para consumo pessoal, a substância CANNABIS SATIVA (MACONHA) até a quantidade referencial de 40 GRAMAS ou 6 PLANTAS FÊMEAS! Atenção às ressalvas do STF: (a) Aplica-se EXCLUSIVAMENTE à maconha (outras drogas como cocaína/crack continuam no Art. 28!); (b) É presunção RELATIVA — mesmo abaixo de 40g, se houver balança de precisão, caderno de contabilidade, fracionamento ou provas de mercancia, a polícia pode autuar por TRÁFICO (Art. 33)!',
        pontosChave: [
          'Mesmo para usuário de maconha (< 40g): a droga CONTINUA sendo ilícita (proibida!), é apreendida e o cidadão recebe sanção administrativa (advertência sobre efeitos e comparecimento a programa educativo — sem prisão nem prestação de serviços comunitários!).',
          'Outras drogas ilícitas para consumo próprio: continuam no Art. 28 (crime despenalizado / sem pena de prisão, lavra-se TCO sem flagrante — Art. 48 § 2º).',
        ],
      },
      {
        titulo: '2. Tráfico (Art. 33), Associação (Art. 35), Financiamento (Art. 36) e Majorantes',
        conteudo:
          'Tráfico (Art. 33): crime multinuclear com 18 verbos (importar, exportar, remeter, preparar, produzir, fabricar, adquirir, vender, expor à venda, oferecer, ter em depósito, transportar, trazer consigo, guardar...). Tráfico Privilegiado (Art. 33, § 4º): reduz a pena de 1/6 a 2/3 se o réu for primário, de bons antecedentes, não se dedicar a atividades criminosas nem integrar organização criminosa (Súmula 501/STJ veda combinar penas; a função de "mula", sozinha, não prova que o réu integra organização criminosa, e inquéritos ou ações penais em curso não afastam a redução — STJ, Tema 1.139).',
        pontosChave: [
          'Súmula 607 STJ: A majorante do tráfico transnacional de drogas (Art. 40, I) configura-se com a prova da destinação internacional das drogas, ainda que não consumada a transposição de fronteiras.',
          'Súmula 587 STJ: Para a incidência da majorante do tráfico interestadual (Art. 40, V), é DESNECESSÁRIA a efetiva transposição de fronteiras entre estados, bastando a inequívoca intenção de levar a droga para outro Estado.',
          'Prazos do Inquérito na Lei de Drogas (Art. 51): Indiciado PRESO = 30 dias (+30); Indiciado SOLTO = 90 dias (+90)!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Operacional 2025/2026 — Abordagem com 25g de Maconha + Balança',
      cenario:
        'Em abordagem rodoviária pela PRF, passageiro porta 25g de maconha divididos em 15 porções individuais embaladas para venda, acompanhadas de balança de precisão e R$ 1.200 em notas trocadas.',
      analisePassoAPasso: [
        '1º — O parâmetro de 40g do Tema 506 STF gera presunção RELATIVA de porte para consumo pessoal.',
        '2º — Havendo elementos objetivos de mercancia (embalagens fracionadas, balança de precisão, dinheiro trocado), afasta-se a presunção e legitima-se o flagrante pelo Art. 33 (tráfico ilícito de drogas)!',
      ],
      conclusaoBanca: 'Abaixo de 40g com indícios objetivos de tráfico configura Art. 33; sem indícios de tráfico, é ilícito administrativo para maconha.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 506 (RE 635.659): Porte de até 40g ou 6 plantas fêmeas de maconha para consumo pessoal configura ilícito administrativo extrapenal (presunção relativa).',
      'STJ Súmulas 587 e 607: Nas majorantes de tráfico interestadual e transnacional dispensa-se a efetiva transposição da divisa/fronteira.',
      'STJ Súmula 522: A conduta de atribuir-se falsa identidade perante autoridade policial é típica (Art. 307 CP), ainda que em situação de alegada autodefesa.',
    ],
    mnemonicos: [
      {
        sigla: 'PRAZOS IP DROGAS (Art. 51): 30 (+30) PRESO · 90 (+90) SOLTO',
        significado: 'O triplo do prazo normal do CPP (10 preso / 30 solto)',
        aplicacao: 'Diferente do IP comum, o prazo do preso na Lei de Drogas É PRORROGÁVEL por mais 30 dias.',
      },
      {
        sigla: 'TEMA 506 STF: Só MACONHA · Até 40g ou 6 plantas fêmeas · Ilícito Administrativo',
        significado: 'Parâmetro objetivo do STF para porte de maconha para uso próprio',
        aplicacao: 'Não legalizou o porte — continua ilícito administrativo sujeito à apreensão da droga!',
      },
    ],
    dicasProva: [
      'Associação para o tráfico (Art. 35): exige APENAS 2 OU MAIS PESSOAS reunidas de forma estável e permanente (se for encontro eventual = mero concurso de agentes no Art. 33 + Art. 29 CP!).',
      'Consumidor que oferece droga eventualmente a amigo para consumirem juntos sem intuito de lucro (Art. 33 § 3º): pena bem menor de detenção de 6 meses a 1 ano (infração de menor potencial ofensivo — TCO!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'No Tema 506 do STF, o porte de até 40g de maconha para uso pessoal deixou de ser crime, mas permanece como ilícito administrativo com apreensão obrigatória da substância.',
        pegadinha: 'Afirmar que o STF legalizou a maconha no Brasil ou estendeu o limite de 40g para cocaína e drogas sintéticas.',
      },
      {
        certo: 'A majorante do tráfico interestadual (Art. 40, V) incide mesmo que o traficante seja preso antes de cruzar a divisa estadual, se provada a destinação.',
        pegadinha: 'Exigir que a viatura capture o veículo somente após atravessar a divisa para aplicar a majorante interestadual.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Conforme o Tema 506 do STF, o cidadão flagrado portando 15 gramas de maconha exclusivamente para consumo próprio, sem qualquer indício de mercancia:',
        opcoes: [
          'Pratica ilícito administrativo (natureza extrapenal), sujeito à apreensão da droga e sanções educativas.',
          'Responde por tráfico privilegiado com pena reduzida.',
          'Exerce conduta totalmente lícita, devendo a polícia devolver a substância.',
        ],
        corretaIndex: 0,
        explicacao: 'O STF afastou a natureza penal (sem antecedentes ou TCO criminal) até 40g/6 plantas de maconha, mantendo a ilicitude administrativa.',
      },
      {
        pergunta: 'Para que incida a causa de aumento do tráfico entre Estados da Federação (Art. 40, V Lei 11.343/06), a Súmula 587 do STJ exige:',
        opcoes: [
          'Comprovação de que a droga se destinava a outro Estado, sendo prescindível a efetiva transposição da divisa.',
          'Captura obrigatória em flagrante exatamente após cruzar a fronteira estadual.',
          'Que participem pelo menos 4 integrantes na rede de transporte.',
        ],
        corretaIndex: 0,
        explicacao: 'Súmula 587 STJ: basta a prova inequívoca da destinação interestadual da droga, dispensando a passagem efetiva pela divisa.',
      },
    ],
  },

  'leg-hediondos-8072-atualizada': {
    secoesDoutrina: [
      {
        titulo: '1. Novas Hipóteses Hediondas (2020–2026): ECA, Armas Proibidas e Pacote Antifeminicídio',
        conteudo:
          'A Lei nº 8.072/1990 passou por sucessivas expansões. Além do rol tradicional, hoje são HEDIONDOS (Art. 1º e Parágrafo Único): (1) Feminicídio autônomo (Art. 121-A CP — Lei 14.994/24); (2) Induzimento/instigação/auxílio a suicídio ou automutilação realizados por meio da rede de computadores/rede social/transmissão em tempo real (Lei 14.811/24); (3) Sequestro e cárcere privado contra menor de 18 anos (Art. 148 § 1º IV CP — Lei 14.811/24); (4) Tráfico de pessoas contra criança ou adolescente (Art. 149-A § 1º II CP — Lei 14.811/24); (5) Crimes do ECA ligados a cena de sexo explícito ou pornográfica com criança ou adolescente, nas formas que o parágrafo único, VII, indica (arts. 240, 241, 241-A, 241-B, 241-D e 244-A, redação da Lei 15.487/2026)!',
        pontosChave: [
          'Atenção máxima à Lei nº 14.811/2024 (Medidas de Proteção contra Violência Infantil): inseriu no rol hediondo o induzimento digital a suicídio ou automutilação, sequestro de menor de 18 anos, tráfico de criança/adolescente e crimes graves de exploração sexual infantil do ECA!',
          'No Art. 1º, parágrafo único da Lei 8.072/90 também figuram: Genocídio, Posse/Porte de arma de fogo de uso PROIBIDO, Comércio Ilegal de Armas (Art. 17) e Tráfico Internacional de Armas (Art. 18) e Crime de Organização Criminosa quando direcionado à prática de crime hediondo ou equiparado!',
        ],
      },
      {
        titulo: '2. Efeitos Processuais e Executórios: Inafiançabilidade, Vedações e Segurança Máxima',
        conteudo:
          'Nos crimes hediondos e equiparados, a Constituição veda fiança, graça e anistia, e a Lei 8.072/90 acrescenta a vedação de INDULTO. O prazo para interposição de recursos em liberdade NÃO é proibido — Art. 2º, § 3º autoriza o juiz a decidir fundamentadamente se o réu poderá apelar em liberdade em caso de sentença condenatória. Livramento condicional: regra geral exige cumprimento de > 2/3 da pena desde que NÃO seja reincidente específico em crimes dessa natureza (VEDADO absolutamente se houver resultado MORTE ou se for FEMINICÍDIO!).',
        pontosChave: [
          'Reincidência ESPECÍFICA em crime hediondo/equiparado proíbe o livramento condicional (Art. 83, V CP), mesmo sem resultado morte!',
          'A organização criminosa voltada à prática de crime hediondo ou equiparado torna o próprio crime do Art. 2º da Lei 12.850/13 HEDIONDO!',
          'Prisão temporária: 30 dias, prorrogáveis por mais 30 em caso de extrema e comprovada necessidade (art. 2º, § 4º).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Atualização 2025/2026 — Sequestro de Menor e Induzimento Digital a Automutilação',
      cenario:
        'Administrador de grupo fechado em rede social induz adolescentes em transmissão ao vivo a praticar automutilação grave, levando um menor a óbito.',
      analisePassoAPasso: [
        '1º — Pela Lei nº 14.811/2024, o induzimento/auxílio ao suicídio ou automutilação realizado por rede social ou transmissão em tempo real ingressou expressamente no rol de crimes HEDIONDOS!',
        '2º — Caso resulte morte de menor de 14 anos ou incapaz de discernimento, o Art. 122 § 7º CP determina que o agente responde pelo crime de HOMICÍDIO (que contra menor de 14 anos também é qualificado e hediondo — Lei Henry Borel!).',
      ],
      conclusaoBanca: 'A Lei 14.811/2024 ampliou fortemente o rol hediondo para crimes contra crianças e adolescentes.',
    },
    jurisprudenciaVinculada: [
      'Lei nº 14.811/2024: Incluiu crimes digitais de induzimento à automutilação/suicídio, sequestro de menores e exploração sexual infantil no rol da Lei 8.072/90.',
      'Lei nº 14.994/2024: Manteve o feminicídio autônomo (Art. 121-A) como crime hediondo e proibiu livramento condicional.',
    ],
    mnemonicos: [
      {
        sigla: 'ORCRIM HEDIONDA = ORCRIM voltada para Crime Hediondo/Equiparado',
        significado: 'Art. 1º, parágrafo único, V da Lei 8.072/90',
        aplicacao: 'ORCRIM comum para estelionato não é hedionda; ORCRIM voltada para tráfico ou latrocínio é hedionda!',
      },
    ],
    dicasProva: [
      'Jamais esqueça: a tentativa de qualquer crime listado no Art. 1º também é hedionda ("consumados ou tentados")!',
      'Homicídio contra menor de 14 anos (Lei Henry Borel — Lei 14.344/22) também é crime hediondo (Art. 121, § 2º, IX CP).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A organização criminosa é crime hediondo quando direcionada à prática de crime hediondo ou equiparado.',
        pegadinha: 'Afirmar que toda e qualquer organização criminosa da Lei 12.850/13 é automaticamente hedionda.',
      },
      {
        certo: 'A posse ou porte de arma de fogo de uso PROIBIDO constitui crime hediondo.',
        pegadinha: 'Dizer que o porte ilegal de arma de uso meramente RESTRITO continua no rol dos crimes hediondos após o Pacote Anticrime.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Com as alterações introduzidas pela Lei nº 14.811/2024 na Lei dos Crimes Hediondos (Lei 8.072/90), passou a ser crime hediondo:',
        opcoes: [
          'O sequestro e cárcere privado cometido contra menor de 18 anos e o tráfico de pessoas cometido contra criança ou adolescente.',
          'Qualquer furto simples praticado mediante concurso de dois ou mais adolescentes.',
          'O delito de ameaça cometido no ambiente escolar.',
        ],
        corretaIndex: 0,
        explicacao: 'A Lei 14.811/2024 incluiu na Lei 8.072/1990 o sequestro de menor de 18 anos (art. 1º, XI), o tráfico de pessoas contra criança ou adolescente (XII) e crimes graves do ECA (parágrafo único, VII).',
      },
      {
        pergunta: 'Sobre o livramento condicional nos crimes hediondos com resultado morte (Art. 112 da LEP):',
        opcoes: [
          'É expressamente vedado tanto para o réu primário quanto para o reincidente.',
          'É permitido após cumprimento de 2/3 da pena se o réu for primário.',
          'É permitido após 50% da pena mediante bom comportamento carcerário.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 112, VI "a" e VIII da LEP: hediondo com resultado morte (assim como o feminicídio e o comando de organização criminosa ultraviolenta) veda integralmente o livramento condicional.',
      },
    ],
  },

  'leg-orcrim-12850-lavagem-9613': {
    secoesDoutrina: [
      {
        titulo: '1. Lavagem de Capitais (Lei nº 9.613/1998): Gerações, Fases e Crime Autônomo',
        conteudo:
          'A Lei nº 12.683/2012 colocou o Brasil na 3ª GERAÇÃO da lavagem de dinheiro: QUALQUER infração penal (crime OU contravenção penal — ex: jogo do bicho!) pode servir de infração antecedente! Trata-se de CRIME AUTÔNOMO (Art. 2º, II): o processo e julgamento da lavagem INDEPENDEM do processo e julgamento da infração penal antecedente — ainda que o autor da infração antecedente seja desconhecido ou isento de pena (basta prova indiciária da existência do ilícito antecedente)! As 3 Fases Clássicas da Lavagem: (1) Colocação ("Placement" — afastar o dinheiro sujo da origem ilícita, ex: depósitos fracionados/"smurfing"); (2) Ocultação/Dissimulação ("Layering" — camadas financeiras complexas para dificultar o rastreamento); (3) Integração ("Integration" — retorno formal do capital à economia com aparência lícita).',
        pontosChave: [
          'Auto-lavagem ("Self-laundering"): é admitida no Brasil! Quem cometeu a corrupção/tráfico TAMBÉM responde por lavagem se praticar atos autônomos de ocultação/dissimulação posteriores à consumação (mero uso aberto do dinheiro roubado para comprar carro no próprio nome NÃO é lavagem, mas exaurimento!).',
          'Ação Controlada na Lavagem de Dinheiro (Art. 4º-B): A ordem de prisão ou medidas assecuratórias poderá ser suspensa pelo JUIZ, ouvido o MP, quando a execução imediata puder comprometer as investigações!',
          'Dolo eventual é admitido na doutrina/STF ("Teoria da Cegueira Deliberada" — willful blindness — o agente cria barreiras conscientes para não saber a origem ilícita dos valores que movimenta)!',
        ],
      },
      {
        titulo: '2. COAF, Competência Federal na Lavagem e Captação Ambiental (Art. 8º-A Lei 9.296/96)',
        conteudo:
          'Competência da Justiça Federal na Lavagem (Art. 2º, III): SOMENTE quando praticada contra o Sistema Financeiro/Ordem Econômico-Financeira, em detrimento de bens/serviços/interesses da União ou quando a infração antecedente for de competência da Justiça Federal. Fora disso, julga a Justiça Estadual! Aliás, na recuperação de ativos, bens apreendidos podem ser alienados antecipadamente (Art. 4º, § 1º) para não perderem valor econômico (e viaturas/aeronaves apreendidas no tráfico podem ser usadas pelas forças policiais por autorização judicial!).',
        pontosChave: [
          'STF Tema 990 (RE 1.055.941): É constitucional o compartilhamento dos relatórios de inteligência financeira da UIF/COAF (e da Receita Federal) com órgãos de persecução penal (MP e Polícia), SEM prévia autorização judicial! A requisição direta do relatório pela polícia ou pelo MP é outra discussão (Tema 1.404), e uma liminar do relator, de 27/3/2026, só a admite em procedimento formal já aberto.',
          'Causa de aumento de 1/3 a 2/3 na lavagem (Art. 1º, § 4º): se cometida de forma REITERADA, por intermédio de organização criminosa OU por meio da utilização de ATIVO VIRTUAL (criptomoedas — Lei 14.478/22!).',
          'A lavagem também admite ação controlada e colaboração, com redução de 1/3 a 2/3, perdão judicial ou regime mais brando.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PF — Criptomoedas na Lavagem (Lei 14.478/22) & Relatório do COAF (Tema 990 STF)',
      cenario:
        'COAF identifica movimentação atípica de R$ 8 milhões via corretoras de criptoativos ligada a ex-servidor e encaminha Relatório de Inteligência Financeira (RIF) diretamente à Polícia Federal sem autorização judicial prévia.',
      analisePassoAPasso: [
        '1º — STF Tema 990: o envio espontâneo de RIF do COAF à Polícia e ao MP dispensa autorização judicial prévia (não inclui quebra de extrato bancário detalhado, que exige reserva de jurisdição!).',
        '2º — Pela Lei nº 14.478/2022, a utilização de ativo virtual (criptoativos) para ocultar/dissimular valores constitui causa de AUMENTO de pena de 1/3 a 2/3 na lavagem!',
      ],
      conclusaoBanca: 'RIF enviado espontaneamente pelo COAF, sem ordem judicial, é válido (Tema 990 STF); uso de criptomoedas majora a lavagem em 1/3 a 2/3.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 990 (RE 1.055.941): Constitucionalidade do compartilhamento de RIF do COAF com Polícia e MP sem prévia autorização judicial.',
      'STF Tema 1.404: discute a requisição direta do RIF pela polícia ou pelo MP. Em liminar de 27/3/2026, o relator só a admite em procedimento formal já aberto.',
      'Lei nº 9.613/98 Art. 1º § 4º (alterado pela Lei 14.478/22): Aumento de pena de 1/3 a 2/3 pelo uso de ativo virtual ou prática reiterada/ORCRIM.',
    ],
    mnemonicos: [
      {
        sigla: 'C-O-I (Fases da Lavagem): Colocação · Ocultação · Integração',
        significado: 'Placement → Layering → Integration',
        aplicacao: 'Não é obrigatório que todas as 3 fases se completem para consumar o crime (basta a prática de qualquer verbo do Art. 1º).',
      },
      {
        sigla: '3ª GERAÇÃO = QUALQUER Infração (Crime ou Contravenção) + Cripto Majora (+1/3 a 2/3)',
        significado: 'Evolução legal da Lei 9.613/98',
        aplicacao: 'Jogo do bicho (contravenção penal) pode ser infração antecedente de lavagem de capitais!',
      },
    ],
    dicasProva: [
      'A punibilidade na lavagem de capitais NÃO desaparece só porque a infração penal antecedente prescreveu ou seu autor é desconhecido — basta prova indiciária de sua materialidade (Art. 2º, § 1º)! A lavagem só cai se ficar reconhecido que o fato antecedente não existiu ou é ATÍPICO.',
      'A simples compra de imóvel no nome de terceiro ("laranja") após tráfico configura lavagem; gastar dinheiro roubado em viagens no próprio cartão não configura lavagem autônoma.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A lavagem de capitais admite qualquer crime ou contravenção penal como infração antecedente (3ª geração).',
        pegadinha: 'Afirmar que apenas crimes graves listados em rol taxativo (ou apenas crimes punidos com reclusão) servem de antecedente para lavagem de dinheiro.',
      },
      {
        certo: 'É lícito ao COAF encaminhar Relatórios de Inteligência Financeira à Polícia Federal sem autorização judicial prévia.',
        pegadinha: 'Dizer que o relatório genérico do COAF equivale à quebra integral de sigilo bancário e depende obrigatoriamente de mandado judicial prévio.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No Brasil, para a caracterização do crime de lavagem de capitais (Lei nº 9.613/98):',
        opcoes: [
          'Qualquer infração penal (crime ou contravenção) pode figurar como infração antecedente.',
          'É obrigatória a condenação transitada em julgado pelo crime antecedente antes da denúncia por lavagem.',
          'Exige-se que a infração antecedente seja exclusivamente crime hediondo ou de competência federal.',
        ],
        corretaIndex: 0,
        explicacao: 'Desde a Lei 12.683/12 adotou-se a 3ª geração (sem rol taxativo), exigindo apenas indícios suficientes da infração antecedente (crime ou contravenção).',
      },
      {
        pergunta: 'De acordo com a redação atual da Lei 9.613/98 (alterada pela Lei 14.478/22), o emprego de ativos virtuais (criptomoedas) na lavagem de dinheiro:',
        opcoes: [
          'Aumenta a pena de 1/3 a 2/3.',
          'Isenta de pena por ausência de regulação bancária do ativo.',
          'Configura circunstância atenuante obrigatória.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 1º, § 4º da Lei 9.613/98 incluiu o uso de ativo virtual como causa de aumento de pena de 1/3 a 2/3.',
      },
    ],
  },

  'leg-interceptacao-9296-tortura-9455': {
    secoesDoutrina: [
      {
        titulo: '1. Lei de Interceptação Telefônica & Captação Ambiental (Lei nº 9.296/1996)',
        conteudo:
          'Art. 5º, XII CF/88 c/c Lei nº 9.296/96: A interceptação das comunicações telefônicas, informáticas e telemáticas exige CUMULATIVAMENTE (Art. 2º): (1) Indícios razoáveis de autoria/participação; (2) Prova que NÃO possa ser feita por outros meios disponíveis (SUBSIDIARIEDADE / ultima ratio!); (3) Infração punida com pena de RECLUSÃO (não cabe se o crime só tiver detenção — salvo se houver conexão eventual ou descoberta fortuita de crime conexo punido com detenção — STF!). Prazo: NÃO pode exceder 15 DIAS, renovável por igual período quantas vezes forem necessárias (STF: desde que motivada a indispensabilidade!).',
        pontosChave: [
          'Distinções fundamentais do STF: INTERCEPTAÇÃO (terceiro capta sem conhecimento dos dois interlocutores = exige ordem judicial); ESCUTA (terceiro capta com conhecimento de UM dos interlocutores); GRAVAÇÃO CLANDESTINA/AMBIENTAL (um dos próprios interlocutores grava a própria conversa = NÃO viola o Art. 5º XII, sendo LÍCITA para defesa ou prova penal, salvo violação de sigilo funcional/domiciliar — STF Tema 237!).',
          'Captação Ambiental por Autoridade Policial/MP (Art. 8º-A — Pacote Anticrime): instalação de microfones/câmeras ocultas em ambiente fechado pela polícia EXIGE prévia autorização judicial, crime com pena MÁXIMA > 4 ANOS, prazo de 15 dias (+15d) e, quando necessário, a instalação pode ocorrer por operação policial disfarçada ou à NOITE, exceto na casa (§ 2º)!',
        ],
      },
      {
        titulo: '2. Crime do Art. 10 (Interceptação Ilegal) e Encontro Fortuito de Provas (Serendipidade)',
        conteudo:
          'Constitui crime realizar interceptação de comunicações SEM autorização judicial ou com objetivos não autorizados em lei (Art. 10) e fazer captação ambiental sem autorização judicial, quando exigida (Art. 10-A). Os dois têm reclusão de 2 a 4 anos e multa. Já a chamada SERENDIPIDADE (Encontro Fortuito de Provas): quando durante uma interceptação telefônica judicialmente autorizada descobre-se outro crime NÃO listado originalmente no mandado ou envolvendo novo suspeito, essa prova é PLENAMENTE VÁLIDA (STF/STJ), inclusive se o novo crime descoberto for punido com detenção, desde que CONEXO com o investigado (ou sirva como notitia criminis para abertura de nova apuração se não conexo)!',
        pontosChave: [
          'Quebra de DADOS / Registros de chamadas passadas (ERBs / contas de chamadas já ocorridas) NÃO se confunde com interceptação de fluxo de comunicação em tempo real (Art. 5º, XII), mas também se submete à reserva de jurisdição (STJ/STF).',
          'Pedido verbal: excepcionalmente admitido em caso de urgência, mas a decisão judicial será sempre escrita e fundamentada no prazo máximo de 24 horas.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — Serendipidade, Gravação Clandestina e Prazo de 15 Dias',
      cenario:
        'Durante interceptação telefônica de 15 dias (renovada 4 vezes por decisões motivadas) para investigar tráfico, a PF grava conversa revelando homicídio encomendado pelo investigado.',
      analisePassoAPasso: [
        '1º — Prorrogações sucessivas de 15 dias são constitucionais sempre que indispensáveis e fundamentadas (não há limite máximo numérico de renovações na jurisprudência do STF!).',
        '2º — Descoberta fortuita (serendipidade) de novo delito/agente é prova válida, seja para julgamento conjunto (se conexo) seja como peça informativa para nova investigação.',
      ],
      conclusaoBanca: 'Renovações sucessivas fundamentadas e serendipidade de provas são plenamente válidas no STF/STJ.',
    },
    jurisprudenciaVinculada: [
      'STF RE 625.263 (Tema 661): É lícita a renovação sucessiva do prazo de 15 dias de interceptação telefônica, desde que devidamente motivada a indispensabilidade da medida.',
      'STF Tema 237: É válida a gravação ambiental realizada por um dos interlocutores sem o conhecimento do outro, mesmo sem autorização judicial.',
    ],
    mnemonicos: [
      {
        sigla: '9.296: RECLUSÃO · SUBSIDIARIEDADE · 15 DIAS (Renovável)',
        significado: 'Três filtros obrigatórios do Art. 2º e Art. 5º da Lei de Interceptação',
        aplicacao: 'Captação ambiental pela polícia (Art. 8º-A) exige pena máxima > 4 anos!',
      },
    ],
    dicasProva: [
      'A transcrição INTEGRAL de todas as conversas interceptadas NÃO é obrigatória (STF/STJ): basta a transcrição dos trechos relevantes à denúncia, desde que disponibilizada a mídia integral à defesa!',
      'A quebra de sigilo bancário pelo MP diretamente por requisição administrativa é INCONSTITUCIONAL (exige ordem judicial) — diferente do envio do RIF pelo COAF.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A gravação clandestina efetuada por um dos próprios interlocutores da conversa telefônica ou presencial é prova lícita segundo o STF (Tema 237).',
        pegadinha: 'Equiparar a gravação feita por um dos interlocutores à interceptação telefônica ilícita e declará-la nula por falta de ordem judicial.',
      },
      {
        certo: 'A Lei 9.296/96 autoriza prorrogações sucessivas do prazo de 15 dias enquanto perdurar a indispensabilidade fundamentada.',
        pegadinha: 'Afirmar que a interceptação telefônica só pode ser prorrogada uma única vez (máximo total de 30 dias).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo a Lei nº 9.296/96 e o STF (Tema 661), uma interceptação telefônica deferida em inquérito de organização criminosa:',
        opcoes: [
          'Tem prazo inicial máximo de 15 dias, podendo ser prorrogada sucessivamente por iguais períodos mediante decisão fundamentada.',
          'Só pode ser decretada para crimes punidos com detenção ou reclusão acima de 8 anos.',
          'Exige transcrição integral obrigatória até de ligações alheias à investigação sob pena de nulidade absoluta.',
        ],
        corretaIndex: 0,
        explicacao: 'Prazo de 15 dias renovável por iguais períodos indefinidamente enquanto indispensável (Tema 661 STF) e apenas para crimes com pena de reclusão.',
      },
      {
        pergunta: 'Para que o juiz autorize a captação ambiental de sinais eletromagnéticos/acústicos pela polícia (Art. 8º-A Lei 9.296/96), exige-se infração com:',
        opcoes: [
          'Pena máxima superior a 4 anos ou infrações penais conexas.',
          'Pena mínima igual ou inferior a 2 anos.',
          'Qualquer contravenção penal praticada em via pública.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 8º-A, II: a captação ambiental exige infração penal cuja pena máxima seja superior a 4 anos (ou infrações conexas).',
      },
    ],
  },
};
