import type { TopicoTeoriaItem } from './teoriaCompleta';

/**
 * 5 TÓPICOS COMPLETOS DE APROFUNDAMENTO PARA POLÍCIA FEDERAL (PF) & POLÍCIA RODOVIÁRIA FEDERAL (PRF):
 * - Competências Constitucionais da PF e Justiça Federal (Art. 144 §1º e Art. 109 CF/88)
 * - Ética no Serviço Público (Decreto 1.171/94, Decreto 6.029/07 e Código de Ética PRF)
 * - Direitos Humanos & Geopolítica Aplicada à PRF (Fronteiras, Trabalho Escravo, Segurança Viária)
 * - Física Aplicada à PRF (Cinemática Veicular, Leis de Newton, Colisões e Perícia)
 * - Auditoria Forense, Cadeia de Custódia Cibernética, COBIT/ITIL e Governança PF
 */
export const TEORIA_EXPANSAO_PF_PRF: Record<string, TopicoTeoriaItem[]> = {
  'direito-constitucional-seguranca': [
    {
      id: 'pf-competencias-federais-109',
      titulo: 'Polícia Federal (Art. 144 §1º) e Justiça Federal (Art. 109 CF/88)',
      subtitulo: 'Atribuições Exclusivas da PF, Crimes Políticos, Fronteiras e Deslocamento para a Justiça Federal',
      artigosOuFundamentos: [
        'Art. 144, § 1º, I a IV CF/88: PF apura infrações penais contra ordem política/social ou em detrimento de bens/serviços/interesses da União, inclusive o meio ambiente (e autarquias/EP federais — SEM sociedades de economia mista), e as de repercussão interestadual ou internacional que exijam repressão uniforme, como as de organizações criminosas e milícias privadas (EC 142/2026)',
        'Art. 144, § 1º, III e IV: Polícia marítima, aeroportuária e de fronteiras; polícia judiciária da União com EXCLUSIVIDADE',
        'Art. 109, IV e V-A CF/88: Justiça Federal julga crimes políticos e infrações contra bens/serviços/interesses da União (excluídas as contravenções penais!) e graves violações a Direitos Humanos (IDC)',
        'Art. 109, IX CF/88 e STF: Crimes cometidos a bordo de navios (grande porte em alto-mar/águas territoriais) ou aeronaves → Justiça Federal; Súmula 147 STJ (crime contra funcionário público federal no exercício da função → JF)',
      ],
      resumoDoutrinario:
        'A Polícia Federal (órgão permanente, organizado e mantido pela União e estruturado em carreira) exerce quatro eixos constitucionais no Art. 144, § 1º: (I) apurar infrações contra a ordem política e social ou em detrimento de bens, serviços e interesses da União, inclusive o meio ambiente, ou de suas entidades autárquicas e empresas públicas, e as de repercussão interestadual ou internacional que exijam repressão uniforme, como as de organizações criminosas e milícias privadas (redação da EC 142/2026); (II) prevenir e reprimir o tráfico ilícito de entorpecentes, o contrabando e o descaminho (sem prejuízo da ação fazendária); (III) exercer funções de polícia marítima, aeroportuária e de fronteiras; e (IV) exercer, com exclusividade, as funções de polícia judiciária da União. Atenção cirúrgica à exclusão das Sociedades de Economia Mista (ex.: Banco do Brasil e Petrobras): fraudes contra SEM são investigadas pela Polícia Civil e julgadas pela Justiça Estadual (Súmula 42 STJ), salvo se houver prejuízo direto a serviço ou interesse específico da União! Da mesma forma, contravenções penais, mesmo contra bens da União, são julgadas pela Justiça Estadual (Súmula 38 STJ).',
      tabelaComparativa: {
        titulo: 'Repartição de Competência: Justiça Federal (PF) vs Justiça Estadual (PC)',
        colunas: ['Situação / Ente Lesado', 'Competência Jurisdicional', 'Base Constitucional / Súmula'],
        linhas: [
          ['Caixa Econômica Federal / INSS / Correios (Empresa Pública / Autarquia)', 'Justiça Federal (PF investiga)', 'Art. 109, IV CF/88'],
          ['Banco do Brasil / Petrobras (Sociedade de Economia Mista)', 'Justiça Estadual (PC investiga)', 'Súmula 42 STJ'],
          ['Contravenção Penal contra bem da União', 'Justiça Estadual (sempre!)', 'Art. 109, IV CF + Súmula 38 STJ'],
          ['Tráfico Internacional de Drogas (Art. 40, I Lei 11.343/06)', 'Justiça Federal (PF investiga)', 'Art. 109, V, CF · Súmula 522 STF · Súmula 607 STJ'],
          ['Tráfico Interestadual (sem transnacionalidade)', 'Justiça Estadual (salvo interesse União)', 'Art. 70 CPP (regra geral)'],
        ],
      },
      mnemonicos: [
        {
          sigla: 'A-E-U (PF / JF) vs S-E-M (JE)',
          significado: 'Autarquias, Empresas Públicas e União vão para Justiça Federal; Sociedades de Economia Mista vão para Justiça Estadual.',
          aplicacao: 'Caixa Econômica (EP) = Federal; Banco do Brasil (SEM) = Estadual.',
        },
        {
          sigla: 'CONTRA-VENÇÃO = CONTRA-FEDERAL',
          significado: 'Contravenção penal NUNCA é julgada pela Justiça Federal (Art. 109, IV ressalva expressamente).',
          aplicacao: 'Mesmo praticada contra patrimônio ou serviço da União, vai para a Justiça Estadual (Súmula 38 STJ).',
        },
      ],
      dicasProva: [
        'No CEBRASPE, identifique imediatamente a natureza jurídica da vítima: Correios/CEF/IBAMA/INSS (Federal) vs Banco do Brasil/Petrobras (Estadual).',
        'Para o Incidente de Deslocamento de Competência (IDC — grave violação a DH), a legitimidade ativa exclusiva é do Procurador-Geral da República (PGR) perante o STJ.',
        'Lembre que "polícia judiciária da União com exclusividade" não impede o Ministério Público de investigar por PIC nem CPI de apurar fatos determinados.',
      ],
      pegadinhasComparadas: [
        {
          certo: 'Fraude eletrônica contra correntista da Caixa Econômica Federal (empresa pública) atrai competência da Justiça Federal e investigação da PF.',
          pegadinha: 'Afirmar que fraude contra o Banco do Brasil (sociedade de economia mista) atrai automaticamente a competência da Justiça Federal (ERRADO — Súmula 42 STJ).',
        },
        {
          certo: 'Somente o Procurador-Geral da República (PGR) pode suscitar Incidente de Deslocamento de Competência (IDC) perante o STJ.',
          pegadinha: 'Dizer que o Diretor-Geral da Polícia Federal ou o Ministro da Justiça podem requerer o IDC diretamente ao STF (ERRADO).',
        },
      ],
      secoesDoutrina: [
        {
          titulo: '1. Competência Investigativa da PF (Art. 144, § 1º CF/88) vs Polícia Civil',
          conteudo:
            'A Polícia Federal possui quatro missões constitucionais permanentes no Art. 144, § 1º: (I) apurar infrações penais contra a ordem política e social ou em detrimento de bens, serviços e interesses da União ou de suas entidades autárquicas e empresas públicas (excluindo contravenções penais e sociedades de economia mista sem prejuízo direto à União), além das infrações de repercussão interestadual ou internacional que exijam repressão uniforme — a EC 142/2026 citou o meio ambiente, as organizações criminosas e as milícias privadas; (II) prevenir e reprimir o tráfico ilícito de entorpecentes e drogas afins, o contrabando e o descaminho, sem prejuízo da ação fazendária; (III) exercer funções de polícia marítima, aeroportuária e de fronteiras; e (IV) exercer, com exclusividade, as funções de polícia judiciária da União. A expressão "com exclusividade" afasta outras polícias (PC, PM, PRF) de instaurar inquérito policial federal, mas não impede investigações paralelas pelo Ministério Público (PIC) nem por CPIs.',
          pontosChave: [
            'Caixa Econômica Federal, Correios, IBAMA, INSS e Banco Central = Autarquias/Empresas Públicas Federais → Justiça Federal / PF.',
            'Banco do Brasil e Petrobras = Sociedades de Economia Mista → Súmula 42 STJ → Justiça Estadual / PC (salvo lesão específica a interesse direto da União).',
          ],
        },
        {
          titulo: '2. Justiça Federal (Art. 109 CF/88), Súmulas do STJ e IDC (Incidente de Deslocamento)',
          conteudo:
            'Pelo Art. 109, IV, compete aos juízes federais processar e julgar crimes políticos e infrações praticadas em detrimento de bens, serviços ou interesses da União/autarquias/EP, RESSALVADAS as contravenções penais (Súmula 38 STJ). No Incidente de Deslocamento de Competência (IDC — Art. 109, V-A e § 5º), em caso de grave violação a direitos humanos para assegurar o cumprimento de obrigações decorrentes de tratados internacionais, SOMENTE o Procurador-Geral da República (PGR) pode suscitar o deslocamento perante o Superior Tribunal de Justiça (STJ), em qualquer fase do inquérito ou processo.',
          pontosChave: [
            'Tráfico internacional de drogas (Art. 40, I Lei 11.343/06): Justiça Federal (Súmula 522 STF; a Súmula 607 STJ dispensa a efetiva transposição da fronteira).',
            'Crime cometido a bordo de navio de grande porte ou de aeronave: Justiça Federal, salvo a competência da Justiça Militar (art. 109, IX).',
            'Crime contra servidor público federal, relacionado com o exercício da função: Justiça Federal (Súmula 147 do STJ).',
            'O IDC entrou na Constituição pela EC 45/2004. Quem decide é o STJ, não o STF.',
            'Súmula 73 do STJ: papel-moeda grosseiramente falsificado é estelionato, da Justiça Estadual. A falsificação capaz de iludir é moeda falsa, da Justiça Federal.',
            'Súmula 122 do STJ: na conexão entre crime federal e estadual, os dois vão para a Justiça Federal.',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Caso Prático PF/CEBRASPE — Fraude Bancária e Contravenção contra a União',
        cenario:
          'Um agente pratica (A) estelionato contra correntista da Caixa Econômica Federal via phishing e (B) contravenção penal de vias de fato contra segurança terceirizado na entrada do Ministério da Fazenda.',
        analisePassoAPasso: [
          '1º — Conduta A (Caixa Econômica Federal): a CEF é Empresa Pública Federal; o crime afeta diretamente seus bens/serviços → Justiça Federal / Polícia Federal.',
          '2º — Conduta B (Contravenção Penal): o Art. 109, IV exclui expressamente as contravenções penais da Justiça Federal → Súmula 38 STJ → Justiça Estadual.',
        ],
        conclusaoBanca:
          'O estelionato contra a CEF é apurado pela PF e julgado na Justiça Federal; a contravenção penal permanece na Justiça Estadual.',
      },
      jurisprudenciaVinculada: [
        'STJ Súmula 42: Compete à Justiça Comum Estadual processar e julgar as causas cíveis em que é parte sociedade de economia mista e os crimes praticados em seu detrimento.',
        'STJ Súmula 38: Compete à Justiça Estadual Comum, na vigência da CF/88, o processo por contravenção penal, ainda que praticada em detrimento de bens, serviços ou interesse da União.',
        'STJ Súmula 147: Compete à Justiça Federal processar e julgar os crimes praticados contra funcionário público federal, quando relacionados com o exercício da função.',
      ],
      miniQuizFixacao: [
        {
          pergunta:
            'Quem tem legitimidade exclusiva para suscitar o Incidente de Deslocamento de Competência (IDC) perante o STJ em grave violação aos direitos humanos (Art. 109, § 5º CF/88)?',
          opcoes: [
            'O Diretor-Geral da Polícia Federal.',
            'O Procurador-Geral da República (PGR).',
            'Qualquer Governador de Estado.',
          ],
          corretaIndex: 1,
          explicacao:
            'O Art. 109, § 5º atribui legitimidade exclusiva ao Procurador-Geral da República perante o Superior Tribunal de Justiça (STJ).',
        },
        {
          pergunta:
            'Um furto qualificado praticado em agência dos Correios (ECT — Empresa Pública Federal) será julgado por qual Justiça?',
          opcoes: [
            'Justiça Estadual, pois Correios exploram atividade econômica.',
            'Justiça Federal, nos termos do Art. 109, IV CF/88.',
            'Justiça Eleitoral, por afetar serviços públicos.',
          ],
          corretaIndex: 1,
          explicacao:
            'Os Correios são Empresa Pública Federal prestadora de serviço público postal exclusivo: crimes em seu detrimento vão para a Justiça Federal e PF.',
        },
      ],
      armadilhaBanca:
        'CEBRASPE pode afirmar que a PF investiga contravenções penais contra a Caixa ou que Banco do Brasil desloca competência para a Justiça Federal. Ambos os cenários violam o Art. 109, IV da CF e as Súmulas 38 e 42 do STJ.',
      questoesRelacionadasIds: [
        'pfprf-const-109-01',
        'pfprf-const-109-02',
        'pfprf-const-109-03',
        'pfprf-const-109-04',
        'pfprf-const-109-05',
      ],
      questoesDisciplinaId: 'constitucional',
    },
  ],
  'direito-administrativo-completo': [
    {
      id: 'prf-etica-servico-publico',
      titulo: 'Ética no Serviço Público (Dec. 1.171/94, Dec. 6.029/07 e Código de Ética PRF)',
      subtitulo: 'Comissões de Ética, Elemento Ético do Ato Administrativo, Vedações e Sistema de Gestão da Ética',
      artigosOuFundamentos: [
        'Decreto nº 1.171/1994 (Item III): a moralidade não se limita à distinção entre o bem e o mal. O fim é sempre o bem comum, e o equilíbrio entre legalidade e finalidade é que consolida a moralidade do ato',
        'Decreto nº 1.171/1994 (Item XXII): A Comissão de Ética só pode aplicar a penalidade de CENSURA (fundamentada e assinada por todos os integrantes com ciência do faltoso)',
        'Decreto nº 1.171/1994 (Itens IX e XII): Cortesia, boa vontade, cuidado e tempo dedicados ao usuário caracterizam esforço pela disciplina; ausência injustificada desmoraliza o serviço público',
        'Decreto nº 6.029/2007: Sistema de Gestão da Ética do Poder Executivo Federal (CEP — Comissão de Ética Pública vinculada ao Presidente da República + Comissões de Ética setoriais)',
      ],
      resumoDoutrinario:
        'Matéria obrigatória do Bloco I da Polícia Rodoviária Federal (PRF) e de órgãos federais! Pelo Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto nº 1.171/1994), a moralidade da Administração Pública não se limita à distinção entre o bem e o mal, devendo ser acrescida da ideia de que o fim é sempre o bem comum. O equilíbrio entre a legalidade e a finalidade, na conduta do servidor público, consolida a moralidade do ato administrativo. O trabalho desenvolvido pelo servidor perante a comunidade deve ser entendido como acréscimo ao seu próprio bem-estar. Na vertente disciplinar ética, a única penalidade aplicável pela Comissão de Ética é a CENSURA — nunca advertência, suspensão ou demissão (que pertencem à autoridade administrativa em PAD da Lei 8.112/90).',
      tabelaComparativa: {
        titulo: 'Comissão de Ética (Dec. 1.171/94 & Dec. 6.029/07) vs PAD (Lei 8.112/90)',
        colunas: ['Critério', 'Comissão de Ética (Dec. 1.171/94)', 'PAD / Sindicância (Lei 8.112/90)'],
        linhas: [
          ['Única Penalidade Cabível', 'Exclusivamente CENSURA', 'Advertência, Suspensão, Demissão, Cassação'],
          ['Alcance de Pessoas', 'Todo prestador (efetivo, temporário, estagiário, sem vínculo)', 'Servidores estatutários regidos pela 8.112'],
          ['Sigilo da Apuração (Dec. 6.029)', 'Processo sob RESERVA / SIGILO até decisão', 'Acesso ao investigado; publicidade final'],
          ['Mandato dos Membros (Dec. 6.029)', '3 titulares + 3 suplentes (mandato 3 anos não coincidente)', 'Comissão de 3 estáveis designada ad hoc'],
        ],
      },
      mnemonicos: [
        {
          sigla: 'ÉTICA = SÓ CENSURA',
          significado: 'Comissão de Ética aplica ÚNICA e exclusivamente CENSURA; jamais suspensão ou demissão.',
          aplicacao: 'Se o item da PRF disser que a Comissão de Ética suspendeu ou demitiu o PRF, marque ERRADO na hora!',
        },
      ],
      dicasProva: [
        'No Dec. 1.171/94, a expressão "tratar mal uma pessoa que paga seus tributos" significa causar-lhe dano MORAL (e não material/patrimonial).',
        'A função pública integra-se à vida particular de cada servidor: fatos da vida privada podem acrescer ou diminuir seu bom conceito funcional.',
        'Retirar qualquer documento, livro ou bem da repartição sem estar legalmente autorizado é VEDAÇÃO expressa ao servidor público.',
      ],
      pegadinhasComparadas: [
        {
          certo: 'A única penalidade que a Comissão de Ética do Decreto nº 1.171/1994 pode aplicar é a censura, mediante parecer fundamentado assinado por todos os membros.',
          pegadinha: 'Afirmar que a Comissão de Ética pode aplicar advertência escrita ou suspensão de até 15 dias em infrações médias (ERRADO — somente censura).',
        },
        {
          certo: 'Deixar o cidadão esperando na fila quando o servidor pode atendê-lo caracteriza grave dano moral contra os usuários dos serviços públicos.',
          pegadinha: 'Afirmar que a demora injustificada configura mera irregularidade administrativa sem repercussão ética se houver cumprimento da jornada (ERRADO).',
        },
      ],
      secoesDoutrina: [
        {
          titulo: '1. O Núcleo Moral do Decreto nº 1.171/1994 e Deveres Fundamentais',
          conteudo:
            'Para o Decreto nº 1.171/1994, a dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores que devem nortear o servidor público, seja no exercício do cargo ou função, ou fora dele — pois a função pública se integra na vida particular de cada servidor. Os fatos e atos verificados na conduta do dia-a-dia em sua vida privada poderão acrescer ou diminuir o seu bom conceito na vida funcional. Além disso, deixar qualquer pessoa à espera de solução que compete ao setor em que exerça suas funções, permitindo a formação de longas filas, caracteriza atitude contra a ética e grave dano moral aos usuários.',
          pontosChave: [
            'A moralidade administrativa resulta do equilíbrio entre legalidade e finalidade, sempre mirando o bem comum.',
            'É dever ético ter respeito à hierarquia, mas sem nenhum temor de representar contra qualquer comprometimento indevido da estrutura em que se funda o Poder Estatal.',
            'Na fiscalização rodoviária, o tratamento respeitoso a idosos, gestantes, crianças e pessoas com deficiência é dever ético.',
          ],
        },
        {
          titulo: '2. Comissões de Ética (Decreto nº 6.029/2007) e Penalidade Única de Censura',
          conteudo:
            'O Sistema de Gestão da Ética do Poder Executivo Federal (Decreto nº 6.029/2007) é integrado pela Comissão de Ética Pública (CEP — 7 brasileiros escolhidos pelo Presidente da República, mandato 3 anos, não remunerados) e pelas Comissões de Ética setoriais (3 titulares + 3 suplentes, mandatos não coincidentes de 3 anos). Qualquer cidadão ou entidade pode provocar a Comissão de Ética diante de conduta em desacordo com as normas éticas. A única penalidade aplicada pela Comissão de Ética é a CENSURA, formalizada por parecer fundamentado assinado por todos os seus integrantes e com ciência do faltoso.',
          pontosChave: [
            'O procedimento ético tramita sob a chancela de RESERVADO até a decisão final, quando se torna acessível às partes.',
            'Para fins de apuração ética, entende-se por servidor público todo aquele que preste serviços de natureza permanente, temporária ou excepcional, ainda que sem retribuição financeira (inclui estagiários e terceirizados!).',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Caso Prático PRF/CEBRASPE — Alcance do Decreto 1.171/94 e Sanção Ética',
        cenario:
          'Um agente da PRF envolve-se em altercação pública fora do expediente usando a credencial funcional para exigir prioridade em evento privado. A Comissão de Ética instaura apuração reservada e recomenda suspensão de 10 dias.',
        analisePassoAPasso: [
          '1º — Conduta na vida privada: pelo Decreto 1.171/94, a função pública integra-se à vida particular e atos privados que comprometam o decoro violam a ética funcional.',
          '2º — Sanção aplicada: a Comissão de Ética NÃO possui competência para aplicar suspensão (que depende de autoridade disciplinar em PAD pela Lei 8.112/90) — ela aplica exclusivamente CENSURA e encaminha cópia ao órgão de PAD se houver ilícito estatutário.',
        ],
        conclusaoBanca:
          'A Comissão de Ética tem atribuição para censurar o ato privado lesivo ao conceito do órgão, mas é incompetente para aplicar suspensão ou demissão.',
      },
      jurisprudenciaVinculada: [
        'Decreto nº 1.171/1994, Item XXII: A pena aplicável ao servidor público pela Comissão de Ética é a de censura e sua fundamentação constará do respectivo parecer.',
        'Decreto nº 6.029/2007, Art. 13: Será mantido com a chancela de "reservado" o procedimento de apuração até que seja concluído.',
      ],
      miniQuizFixacao: [
        {
          pergunta:
            'Qual penalidade pode ser aplicada diretamente por uma Comissão de Ética regida pelo Decreto nº 1.171/1994?',
          opcoes: [
            'Advertência escrita e suspensão até 30 dias.',
            'Exclusivamente censura, mediante parecer fundamentado assinado por todos os membros.',
            'Multa administrativa e demissão a bem do serviço público.',
          ],
          corretaIndex: 1,
          explicacao:
            'Item XXII do Decreto 1.171/94: a única penalidade cabível pela Comissão de Ética é a CENSURA.',
        },
        {
          pergunta:
            'Segundo o Decreto nº 1.171/1994, qual é a definição correta de agente sujeito ao Código de Ética?',
          opcoes: [
            'Exclusivamente servidores públicos estatutários ocupantes de cargo efetivo.',
            'Todo aquele que preste serviços de natureza permanente, temporária ou excepcional ao Estado, ainda que sem remuneração.',
            'Apenas servidores comissionados e autoridades de direção.',
          ],
          corretaIndex: 1,
          explicacao:
            'Item XXIV: qualquer prestador de serviço público — inclusive temporário ou sem retribuição financeira — submete-se ao Código de Ética.',
        },
      ],
      armadilhaBanca:
        'Item falso possível: afirmar que a Comissão de Ética pode aplicar advertência/demissão OU que a ética se restringe à distinção entre legal e ilegal no horário de expediente.',
      questoesRelacionadasIds: [
        'pfprf-etica-01',
        'pfprf-etica-02',
        'pfprf-etica-03',
        'pfprf-etica-04',
        'pfprf-etica-05',
      ],
      questoesDisciplinaId: 'dir-administrativo',
    },
  ],
  'direitos-humanos-completo': [
    {
      id: 'prf-geopolitica-direitos-rodovias',
      titulo: 'Direitos Humanos & Geopolítica Aplicada à PRF (Fronteiras, Trabalho Escravo e Rodovias)',
      subtitulo: 'Arco Norte/Sul, Corredores Rodoviários (BR-010, BR-163, BR-116, BR-101), Art. 149 CP e Lei 13.344/16',
      artigosOuFundamentos: [
        'Art. 144, § 2º CF/88: PRF faz o policiamento ostensivo das rodovias, ferrovias e hidrovias federais, na redação da EC 142/2026 (NÃO é polícia judiciária)',
        'Geopolítica das Fronteiras PRF: 16.886 km de fronteiras terrestres (10 vizinhos: nove países e a Guiana Francesa), rotas do Arco Central/Norte e Tríplice Fronteira (PR)',
        'Trabalho Análogo ao de Escravo (Art. 149 CP): 4 núcleos alternativos (trabalhos forçados, jornada exaustiva, condições degradantes, restrição por dívida); competência da Justiça Federal (STF, RE 398.041 e RE 459.510)',
        'Tráfico de Pessoas (Lei nº 13.344/2016 e Art. 149-A CP): repressão em terminais e rodovias federais para fins de remoção de órgãos, trabalho escravo, servidão, adoção ilegal ou exploração sexual',
      ],
      resumoDoutrinario:
        'Nos concursos da Polícia Rodoviária Federal (PRF), Geopolítica Brasileira e Direitos Humanos convergem diretamente para a realidade das rodovias federais. Na malha rodoviária, memorize os eixos longitudinais (iniciam com 1: BR-101 litorânea, BR-116 interiorana Jaguarão-Fortaleza, BR-163 Cuiabá-Santarém — corredor de grãos) e transversais (iniciam com 2: BR-230 Transamazônica, BR-222 Fortaleza-Marabá passando por Açailândia/Maranhão, BR-277 Foz do Iguaçu-Paranaguá). A posição estratégica das BRs nas regiões de fronteira (Arco Norte, Central e Sul) torna a PRF peça central no enfrentamento a crimes transfronteiriços (contrabando, descaminho, tráfico de drogas e armas), além do combate a violações de direitos humanos nas estradas: exploração sexual de crianças/adolescentes (Projeto Mapear PRF), tráfico de pessoas (Art. 149-A CP) e resgate de trabalhadores submetidos à condição análoga à de escravo (Art. 149 CP — julgado na Justiça Federal conforme STF).',
      tabelaComparativa: {
        titulo: 'Classificação Geopolítica das Rodovias Federais Brasileiras (DNIT / PRF)',
        colunas: ['Prefixo (1º Dígito)', 'Categoria', 'Orientação & Exemplos Clássicos'],
        linhas: [
          ['0 (BR-010, BR-040, BR-060)', 'Radiais', 'Partem de Brasília (Anel Rodoviário) rumo aos extremos — ex.: BR-010 (Belém-Brasília via Imperatriz/MA)'],
          ['1 (BR-101, BR-116, BR-163)', 'Longitudinais', 'Sentido Norte-Sul — ex.: BR-116 (maior extensão pavimentada) e BR-163 (escoamento Centro-Oeste → Pará)'],
          ['2 (BR-222, BR-230, BR-277)', 'Transversais', 'Sentido Leste-Oeste — ex.: BR-230 (Transamazônica) e BR-277 (Paraná/Tríplice Fronteira)'],
          ['3 (BR-319, BR-364, BR-381)', 'Diagonais', 'Pares = NO-SE; Ímpares = NE-SO — ex.: BR-364 (SP-AC), par, e BR-319 (Manaus-Porto Velho), ímpar'],
          ['4 (BR-407, BR-470)', 'Ligação', 'Unem pontos importantes / ramais ou conectam fronteiras/portos a eixos principais'],
        ],
      },
      mnemonicos: [
        {
          sigla: '0-Ra · 1-Lo · 2-Tra · 3-Di · 4-Li',
          significado: '0=Radial (Brasília), 1=Longitudinal (N-S), 2=Transversal (L-O), 3=Diagonal, 4=Ligação.',
          aplicacao: 'Permite identificar a orientação de qualquer rodovia federal apenas pelo primeiro dígito da sigla BR!',
        },
      ],
      dicasProva: [
        'Art. 149 CP (Trabalho Escravo) NÃO exige necessariamente cerceamento da liberdade por correntes ou cárcere privado: jornada exaustiva OU condição degradante já consumam o delito (STF)!',
        'No tráfico de pessoas (Art. 149-A CP), o consentimento da vítima MAIOR não exclui o crime quando obtido mediante fraude, abuso de vulnerabilidade ou grave ameaça.',
        'PRF atua em rodovias e estradas FEDERAIS mediante patrulhamento ostensivo; não confunda com investigação de polícia judiciária (PF/PC).',
      ],
      pegadinhasComparadas: [
        {
          certo: 'Condições degradantes de alojamento e jornada exaustiva configuram trabalho análogo ao de escravo (Art. 149 CP), ainda que não exista restrição física à locomoção.',
          pegadinha: 'Afirmar que o crime de redução à condição análoga à de escravo exige obrigatoriamente cárcere armado impedindo o trabalhador de sair (ERRADO — STF).',
        },
        {
          certo: 'A BR-010 (Belém-Brasília) e a BR-222 atravessam a região oeste/tocantina do Maranhão, sendo a BR-010 rodovia radial e a BR-222 transversal.',
          pegadinha: 'Classificar a BR-010 como rodovia longitudinal apenas por cortar o país no sentido sul-norte (ERRADO — prefixo 0 = Radial partindo de Brasília!).',
        },
      ],
      secoesDoutrina: [
        {
          titulo: '1. Malha Rodoviária Federal (DNIT), Fronteiras Terrestres e Papel da PRF',
          conteudo:
            'Com 16.886 km de fronteiras terrestres com 10 vizinhos (nove países e a Guiana Francesa) (Arco Norte, Arco Central e Arco Sul), as rodovias federais brasileiras são artérias críticas tanto da logística econômica quanto da repressão ao crime organizado transnacional (contrabando, descaminho, tráfico de drogas e armas). Na classificação oficial do DNIT, o primeiro dígito da sigla BR define sua geometria: 0 = Radiais (partem de Brasília, ex.: BR-010 Belém-Brasília via Imperatriz/MA); 1 = Longitudinais (Norte-Sul, ex.: BR-101 litorânea, BR-116 e BR-163); 2 = Transversais (Leste-Oeste, ex.: BR-222 e BR-230 Transamazônica); 3 = Diagonais (pares NO-SE, ímpares NE-SO); e 4 = Ligação.',
          pontosChave: [
            'BR-010 (Radial) e BR-222 (Transversal) constituem os principais corredores federais monitorados na Região Tocantina/MA.',
            'A PRF exerce o policiamento ostensivo das rodovias, ferrovias e hidrovias federais (art. 144, § 2º, da CF), não exercendo função de polícia judiciária.',
          ],
        },
        {
          titulo: '2. Repressão a Violações de Direitos Humanos nas Estradas (Art. 149 e Art. 149-A CP)',
          conteudo:
            'Na atuação ostensiva rodoviária, a PRF atua na linha de frente contra o trabalho análogo ao de escravo (Art. 149 CP) e o tráfico de pessoas (Art. 149-A CP, inserido pela Lei 13.344/2016). No Art. 149 CP, o Supremo Tribunal Federal consolidou que NÃO é indispensável o cerceamento armado da locomoção (cárcere): basta a submissão a condições degradantes ou jornada exaustiva, sendo a competência penal da Justiça Federal. No Art. 149-A CP (tráfico de pessoas), agenciar, aliciar, recrutar, transportar, transferir, comprar, alojar ou acolher pessoa mediante grave ameaça, violência, coação, fraude ou abuso, com finalidade de remoção de órgãos, trabalho escravo, servidão, adoção ilegal ou exploração sexual é crime grave cuja ação independe de concordância viciada da vítima.',
          pontosChave: [
            'Projeto Mapear (PRF): mapeia pontos vulneráveis à exploração sexual de crianças e adolescentes às margens das rodovias federais.',
            'STF, RE 459.510: crime de redução a condição análoga à de escravo (Art. 149 CP) é julgado pela Justiça Federal (Art. 109, VI CF).',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Caso Prático PRF — Abordagem na BR-163 e Trabalho Escravo sem Cárcere',
        cenario:
          'Em fiscalização na BR-163, equipe da PRF intercepta ônibus fretado transportando 35 trabalhadores sem carteira assinada e sob dívida fraudulenta de passagens para alojamento sem água potável ou sanitários, embora sem vigilantes armados no local.',
        analisePassoAPasso: [
          '1º — Classificação viária: BR-163 (inicia com 1) é rodovia federal LONGITUDINAL (eixo Norte-Sul estratégico no escoamento de grãos).',
          '2º — Enquadramento penal: condições degradantes e servidão por dívida consumam o Art. 149 CP (trabalho análogo ao de escravo), dispensando restrição física armada à liberdade (STF).',
          '3º — Encaminhamento: a PRF aciona o Ministério do Trabalho/MPT e apresenta a ocorrência à Polícia Federal (competência da Justiça Federal).',
        ],
        conclusaoBanca:
          'Caracteriza-se trabalho análogo ao de escravo (Art. 149 CP) de competência da Justiça Federal, ainda sem vigilância armada.',
      },
      jurisprudenciaVinculada: [
        'STF Inq 3.412 / RE 459.510: A sujeição de trabalhadores a condições degradantes ou jornada exaustiva configura o Art. 149 do CP independentemente de restrição à liberdade de locomoção.',
        'STF: Compete à Justiça Federal julgar o crime do Art. 149 do Código Penal (organização do trabalho — Art. 109, VI CF/88).',
      ],
      miniQuizFixacao: [
        {
          pergunta:
            'Pela nomenclatura oficial das rodovias federais do DNIT cobrada na PRF, a BR-010 (Belém-Brasília) e a BR-230 (Transamazônica) são classificadas, respectivamente, como:',
          opcoes: [
            'Longitudinal e Diagonal.',
            'Radial e Transversal.',
            'Transversal e Ligação.',
          ],
          corretaIndex: 1,
          explicacao:
            'Prefixo 0 = Radial (parte de Brasília); Prefixo 2 = Transversal (sentido Leste-Oeste).',
        },
        {
          pergunta:
            'Para a caracterização do crime de redução a condição análoga à de escravo (Art. 149 CP), segundo o STF:',
          opcoes: [
            'É indispensável que o trabalhador esteja trancado ou sob vigilância armada.',
            'Basta a submissão a condições degradantes ou jornada exaustiva, dispensando restrição física de locomoção.',
            'A competência para julgamento pertence exclusivamente à Justiça do Trabalho.',
          ],
          corretaIndex: 1,
          explicacao:
            'O STF firmou que condições degradantes ou jornada exaustiva bastam ao tipo penal (Art. 149 CP), sendo a ação penal da Justiça Federal.',
        },
      ],
      armadilhaBanca:
        'Confundir o prefixo 0 (Radial) com 1 (Longitudinal) ou dizer que a ausência de cadeado/cárcere afasta o Art. 149 do Código Penal.',
      questoesRelacionadasIds: [
        'pfprf-geo-dh-01',
        'pfprf-geo-dh-02',
        'pfprf-geo-dh-03',
        'pfprf-geo-dh-04',
        'pfprf-geo-dh-05',
      ],
      questoesDisciplinaId: 'direitos-humanos',
    },
  ],
  'contran-mbft': [
    {
      id: 'prf-fisica-veicular-cinematica',
      titulo: 'Física Aplicada à PRF: Cinemática Veicular, Leis de Newton, Colisões e Frenagem',
      subtitulo: 'Conversão km/h ↔ m/s, Equação de Torricelli, Energia Cinética, Quantidade de Movimento e Coeficiente de Atrito',
      artigosOuFundamentos: [
        'Conversão de Velocidade: dividir por 3,6 transforma km/h em m/s (72 km/h = 20 m/s; 108 km/h = 30 m/s); multiplicar por 3,6 converte m/s em km/h',
        'MRUV e Equação de Torricelli (sem o tempo!): v² = v₀² + 2·a·Δs (para frenagem até parar: v = 0 → Δs = v₀² / (2·μ·g))',
        'Leis de Newton: 1ª Inércia (cinto de segurança / encosto de cabeça); 2ª F_R = m·a; 3ª Ação e Reação (forças em corpos distintos durante colisão, mesma intensidade, mesma direção e sentidos opostos!)',
        'Quantidade de Movimento (Q = m·v — conserva-se sempre em sistemas isolados, mesmo em colisões inelásticas!) vs Energia Cinética (E_c = m·v²/2 — só se conserva em colisão perfeitamente elástica)',
      ],
      resumoDoutrinario:
        'Na Física aplicada à perícia de acidentes de trânsito, guarde duas propriedades de colisões e frenagens: (1) Durante uma frenagem com travamento completo de pneus (força de atrito F_at = μ·N = μ·m·g), a desaceleração máxima vale a = -μ·g e NÃO DEPENDE DA MASSA DO VEÍCULO! Logo, pela Equação de Torricelli (d = v₀² / (2·μ·g)), a distância de frenagem cresce com o QUADRADO da velocidade inicial: se um motorista dobra a velocidade (ex.: de 50 km/h para 100 km/h), a distância necessária para frear até parar QUADRUPLICA (4×)! (2) Em toda colisão entre dois veículos (ex.: caminhão pesado vs automóvel leve), as forças trocadas no instante do impacto têm EXATAMENTE A MESMA INTENSIDADE pela 3ª Lei de Newton (Ação e Reação), mas o carro leve sofre aceleração muito maior por possuir massa menor (a = F/m)! E em qualquer colisão em sistema mecanicamente isolado, a Quantidade de Movimento total (Q_antes = Q_depois) sempre se conserva, enquanto a Energia Cinética diminui nas colisões reais (parcialmente elásticas ou inelásticas) devido à deformação das latarias e calor.',
      tabelaComparativa: {
        titulo: 'Fórmulas Essenciais de Perícia Rodoviária PRF',
        colunas: ['Grandeza / Fenômeno', 'Fórmula Fundamental', 'Interpretação em Prova CEBRASPE'],
        linhas: [
          ['Distância de Reação (MRU)', 'Δs_reacao = v₀ · t_reacao', 'Durante o tempo de reação (~0,7s a 1s), velocidade ainda é constante!'],
          ['Distância de Frenagem (MRUV)', 'Δs_fren = v₀² / (2 · μ · g)', 'Independe da massa! Dobrar v₀ quadruplica Δs_fren (4×).'],
          ['Velocidade Inicial pela Marca de Frenagem', 'v₀ = √(2 · μ · g · Δs)', 'Usada pela perícia da PRF para estimar excesso de velocidade pelo rastro no asfalto.'],
          ['Energia Cinética / Trabalho do Atrito', 'E_c = ½ · m · v²  |  τ = ΔE_c', 'Triplicar velocidade multiplica energia destrutiva do impacto por 9!'],
          ['Impulso e Variação de Q (Airbag / Cinto)', 'I = F_média · Δt = ΔQ', 'Airbag e zonas de deformação aumentam Δt para REDUZIR a força média F sobre os ocupantes!'],
        ],
      },
      mnemonicos: [
        {
          sigla: 'd ∝ v² (Dobrou V → Quadruplica d)',
          significado: 'Distância de frenagem varia com o QUADRADO da velocidade e INDEPENDE da massa na fórmula simplificada com atrito seco. A energia cinética também cresce com v², mas depende da massa.',
          aplicacao: 'Velocidade 2× → distância 4×; Velocidade 3× → distância 9×.',
        },
        {
          sigla: 'I = F·Δt (Mais tempo, Menos força)',
          significado: 'Airbag e para-choque deformável aumentam o tempo de colisão (Δt) mantendo o mesmo ΔQ, logo diminuem drasticamente a força de impacto no corpo.',
          aplicacao: 'Questão do CEBRASPE afirmando que o airbag diminui o impulso (ERRADO — o impulso ΔQ é o mesmo, o que diminui é a FORÇA MÉDIA!).',
        },
      ],
      dicasProva: [
        'Sempre converta km/h para m/s dividindo por 3,6 ANTES de jogar nas equações com g = 10 m/s² e distância em metros (108 km/h = 30 m/s; 72 km/h = 20 m/s; 36 km/h = 10 m/s).',
        'A força de atrito estático (pneus girando sem derrapar — sistema ABS) possui coeficiente μ_estático MAIOR que o atrito cinético (pneus travados derrapando), por isso o ABS reduz a distância de frenagem e preserva a dirigibilidade.',
        'Lembre do efeito de tempo de reação + frenagem: Distância Total de Parada = Δs_reacao (v₀·t) + Δs_frenagem (v₀²/2a).',
      ],
      pegadinhasComparadas: [
        {
          certo: 'Na colisão frontal entre uma carreta de 40 toneladas e um carro de 1 tonelada, as forças de impacto trocadas entre eles têm exatamente a mesma magnitude (3ª Lei de Newton).',
          pegadinha: 'Afirmar que a carreta aplica sobre o carro uma força de impacto 40 vezes maior do que a recebida por ela (ERRADO — mesma força; o carro sofre 40× mais desaceleração!).',
        },
        {
          certo: 'O cinto de segurança e o airbag aumentam o intervalo de tempo (Δt) da desaceleração, reduzindo a força média aplicada ao ocupante sem alterar o impulso total ΔQ necessário para pará-lo.',
          pegadinha: 'Dizer que o airbag reduz a variação da quantidade de movimento (impulso) sofrida pelo motorista até o repouso (ERRADO — ΔQ = 0 - m·v₀ permanece idêntico!).',
        },
      ],
      secoesDoutrina: [
        {
          titulo: '1. Cinemática de Frenagem, Conversões e Independência da Massa em Pista Seca',
          conteudo:
            'Na perícia rodoviária da PRF, o tempo total até a imobilização divide-se em duas etapas físicas: (1) Distância de Reação (Δs_r = v₀ · t_r), percorrida em Movimento Retilíneo Uniforme enquanto o condutor percebe o perigo e aciona o pedal; e (2) Distância de Frenagem (Δs_f = v₀² / (2·μ·g)), regida pelo Movimento Retilíneo Uniformemente Variado (Torricelli: v² = v₀² + 2·a·Δs com a = −μ·g). Porque a força de atrito F_at = μ·m·g produz desaceleração a = F_at/m = −μ·g, a massa m se cancela! Logo, em superfícies planas idênticas e travamento igual, a distância de frenagem NÃO depende da massa — porém depende do QUADRADO da velocidade inicial (2× velocidade = 4× distância de frenagem!). Sempre divida km/h por 3,6 antes de aplicar g = 10 m/s².',
          pontosChave: [
            'Conversões obrigatórias: 36 km/h = 10 m/s; 54 km/h = 15 m/s; 72 km/h = 20 m/s; 90 km/h = 25 m/s; 108 km/h = 30 m/s.',
            'Atrito estático (freio ABS sem travar a roda) > atrito cinético (pneu derrapando), reduzindo a distância de parada e mantendo a dirigibilidade.',
            'A distância de reação cresce na mesma proporção da velocidade. De 60 para 120 km/h, ela dobra, enquanto a distância de frenagem e a energia cinética ficam 4 vezes maiores.',
          ],
        },
        {
          titulo: '2. Leis de Newton, Impulso (Airbag/Cinto) e Conservação da Quantidade de Movimento',
          conteudo:
            'A 1ª Lei (Inércia) explica por que ocupantes são projetados para frente em colisões frontais (uso obrigatório do cinto) ou para trás em colisões traseiras (papel protetor do encosto de cabeça contra o efeito chicote). Pela 3ª Lei (Ação e Reação), no choque entre uma carreta e um carro de passeio, as forças trocadas têm EXATAMENTE o mesmo módulo e direção, com sentidos opostos — mas o automóvel sofre desaceleração drasticamente superior pela 2ª Lei (a = F/m). Em todo impacto, a Quantidade de Movimento total (Q = m·v) se conserva em sistema isolado, e o Impulso necessário para frear o motorista (I = ΔQ = F_média · Δt) permanece igual com ou sem airbag: o que o airbag e a deformação programada fazem é AUMENTAR Δt para REDUZIR a força média F sobre os órgãos.',
          pontosChave: [
            'Em colisão perfeitamente inelástica (veículos engavetados juntos após o choque), conserva-se Q = m·v, mas parte expressiva da Energia Cinética dissipa-se em deformação/calor.',
            'Cálculo inverso de perícia: rastro de frenagem de 45 m em pista com μ = 0,8 e g = 10 m/s² → v₀ = √(2·0,8·10·45) = √720 ≈ 26,8 m/s (~96,6 km/h).',
            'A energia cinética só se conserva na colisão perfeitamente elástica.',
            'Curva plana com atrito: v máxima = √(μ·g·R), sem depender da massa.',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Cálculo Pericial PRF/CEBRASPE — Marca de Frenagem e Tempo de Reação',
        cenario:
          'Um veículo trafegando a 108 km/h em pista horizontal com coeficiente de atrito μ = 0,75 (g = 10 m/s²) percorre 0,8 s durante o tempo de reação do condutor antes de iniciar a frenagem até a imobilização total.',
        analisePassoAPasso: [
          '1º — Converter velocidade: 108 km/h ÷ 3,6 = 30 m/s.',
          '2º — Distância de reação (MRU): Δs_r = 30 × 0,8 = 24 metros.',
          '3º — Desaceleração e Distância de frenagem (Torricelli): a = −μ·g = −7,5 m/s² → Δs_f = 30² / (2 × 7,5) = 900 / 15 = 60 metros.',
          '4º — Distância total de parada = 24 + 60 = 84 metros.',
        ],
        conclusaoBanca:
          'O veículo percorre 24 m durante a reação e 60 m na frenagem, totalizando 84 metros até parar.',
      },
      jurisprudenciaVinculada: [
        'A prova pode testar a igualdade de forças na 3ª Lei de Newton em colisões desiguais e a invariância do impulso ΔQ quando há airbag.',
      ],
      miniQuizFixacao: [
        {
          pergunta:
            'Um veículo viaja a 72 km/h (20 m/s) e precisa de 25 m de frenagem até parar. Se passar pelo mesmo trecho a 144 km/h (40 m/s), mantidas as mesmas condições da via, a distância de frenagem passará a ser:',
          opcoes: ['50 metros.', '100 metros.', '75 metros.'],
          corretaIndex: 1,
          explicacao:
            'Como Δs_f = v₀²/(2·μ·g), dobrar a velocidade (2×) multiplica a distância de frenagem por 2² = 4× → 25 m × 4 = 100 m.',
        },
        {
          pergunta:
            'Em uma colisão entre um caminhão de 20 toneladas e um automóvel de 1 tonelada, é correto afirmar pela Física Clássica:',
          opcoes: [
            'A força aplicada pelo caminhão sobre o carro é 20 vezes maior que a força aplicada pelo carro sobre o caminhão.',
            'As forças de interação entre ambos têm exatamente a mesma intensidade, mas o carro sofre maior aceleração.',
            'A quantidade de movimento total do sistema não se conserva em colisões inelásticas.',
          ],
          corretaIndex: 1,
          explicacao:
            'Pela 3ª Lei de Newton, o par ação-reação tem mesma intensidade; a menor massa do automóvel resulta em aceleração 20× superior.',
        },
      ],
      armadilhaBanca:
        'Misturar unidades (km/h com m/s²), afirmar que veículo mais pesado sempre freia em distância menor ou maior pela fórmula pura de atrito seco, ou dizer que o airbag reduz o impulso total.',
      questoesRelacionadasIds: [
        'pfprf-fisica-01',
        'pfprf-fisica-02',
        'pfprf-fisica-03',
        'pfprf-fisica-04',
        'pfprf-fisica-05',
      ],
      questoesDisciplinaId: 'fisica-militar',
    },
  ],
  'ti-avancada-pf': [
    {
      id: 'pf-auditoria-sistemas-governanca-forense',
      titulo: 'Perícia Digital, Cadeia de Custódia Cibernética, Governança (COBIT/ITIL) & Metodologias PF',
      subtitulo: 'Extração Forense (Bits/Bit-stream), Hash de Integridade, ISO 27037, COBIT 2019 e ITIL 4 no Bloco II da PF',
      artigosOuFundamentos: [
        'ABNT NBR ISO/IEC 27037: Identificação, coleta, aquisição e preservação de evidências digitais (ordem de volatilidade: registradores/cache → memória RAM → disco/SSD → backup offline)',
        'RFC 3227 & Boas Práticas Forenses: Jamais analisar mídia original diretamente — gerar imagem bit-a-bit (dd/FTK) com bloqueador de escrita (write-blocker) e calcular hash SHA-256 antes e depois',
        'COBIT 2019: Governança (EDM — Avaliar, Dirigir e Monitorar) distinta de Gestão (APO, BAI, DSS, MEA); 40 objetivos de governança e gestão orientados a partes interessadas',
        'ITIL 4: Sistema de Valor de Serviço (SVS), Cadeia de Valor de Serviço (CVS), 4 dimensões do gerenciamento de serviço e Gestão de Incidentes vs Gestão de Problemas (causa raiz)',
      ],
      resumoDoutrinario:
        'No Bloco II de Agente e Escrivão da PF, a perícia em evidências digitais e governança de TI complementa Redes e Banco de Dados. Na informática forense, o princípio cardeal é não alterar a evidência original: todo exame deve operar sobre cópia forense bit-a-bit (bit-stream clone), garantindo integridade matemática mediante comparação de funções resumo criptográficas (hashes SHA-256/SHA-512 — MD5 e SHA-1 são considerados inseguros contra colisões intencionais). Além disso, na coleta em cenas de crime cibernético, deve-se respeitar a ordem de volatilidade: dados na memória RAM (senhas em aberto, chaves de criptografia de disco BitLocker/VeraCrypt, conexões TCP ativas e processos ocultos) desaparecem ao desligar o computador, exigindo aquisição de RAM ANTES do desligamento! Em Governança Corporativa de TI, o COBIT separa claramente Governança (Conselho — Avaliar, Dirigir e Monitorar no domínio EDM) de Gestão (Diretoria Executiva — Planejar, Construir, Executar e Monitorar nos domínios APO, BAI, DSS e MEA). Já na ITIL 4, Incidente é interrupção não planejada que exige restauração rápida (workaround), enquanto Problema investiga a causa raiz recorrente.',
      tabelaComparativa: {
        titulo: 'Forense Digital & Frameworks de Governança (PF Bloco II)',
        colunas: ['Conceito / Framework', 'Escopo Principal', 'Pegadinha Típica CEBRASPE'],
        linhas: [
          ['Ordem de Volatilidade (RFC 3227)', 'Registradores/Cache → RAM → Swap/Conexões → Disco → Logs remotos', 'Desligar imediatamente PC ligado com disco criptografado (perde chave da RAM!)'],
          ['Imagem Forense vs Cópia Lógica', 'Bit-stream clona inclusive espaço não alocado e slack space (arquivos apagados)', 'Cópia comum (Ctrl+C) NÃO recupera arquivos deletados nem preserva metadados intactos'],
          ['COBIT (Governança vs Gestão)', 'Governança = EDM (5 processos); Gestão = APO, BAI, DSS, MEA', 'Trocar EDM por processo de gestão operacional ou dizer que COBIT substitui normas técnicas'],
          ['ITIL 4 (Incidente vs Problema)', 'Incidente = restabelecer serviço rápido; Problema = eliminar causa raiz', 'Dizer que gestão de incidentes busca erradicar definitivamente erros conhecidos'],
        ],
      },
      mnemonicos: [
        {
          sigla: 'EDM = E-levar Governança | A-B-D-M = Gestão',
          significado: 'No COBIT: EDM (Avaliar, Dirigir, Monitorar) é GOVERNANÇA; APO, BAI, DSS e MEA são GESTÃO.',
          aplicacao: 'Diferencie imediatamente se a questão atribui função da Gestão à Governança ou vice-versa.',
        },
        {
          sigla: 'R-A-D-O (Volatilidade)',
          significado: 'Registradores → RAM → Disco → Offline/Backup (do mais volátil ao mais persistente).',
          aplicacao: 'Sempre coletar o mais volátil primeiro!',
        },
      ],
      dicasProva: [
        'Hash criptográfico (SHA-256) garante INTEGRIDADE (e, associado a assinatura com chave privada, autenticidade/não repúdio), mas NÃO fornece confidencialidade (pois não é cifragem reversível).',
        'No Scrum: Product Owner prioriza o Product Backlog (valor de negócio); Scrum Master remove impedimentos e garante a teoria Scrum; Developers entregam o Incremento.',
        'Na ITIL, "Erro Conhecido" (Known Error) é um problema cuja causa raiz já foi identificada e possui solução de contorno (workaround) documentada no KEDB.',
      ],
      pegadinhasComparadas: [
        {
          certo: 'Para preservar evidências voláteis como chaves de criptografia residentes e sessões ativas, a aquisição da memória RAM deve preceder a retirada da fonte de energia elétrica.',
          pegadinha: 'Afirmar que o primeiro procedimento padrão perante computador suspeito ligado em cena de crime é puxar o cabo da tomada para congelar os arquivos do HD (ERRADO — destrói a RAM!).',
        },
        {
          certo: 'No COBIT, os processos de governança pertencem exclusivamente ao domínio EDM (Evaluate, Direct and Monitor).',
          pegadinha: 'Incluir os domínios DSS (Deliver, Service and Support) ou BAI entre os objetivos de governança do conselho no COBIT (ERRADO — são domínios de gestão!).',
        },
      ],
      secoesDoutrina: [
        {
          titulo: '1. Aquisição Forense de Evidências Digitais (ISO 27037 & RFC 3227)',
          conteudo:
            'Na informática forense cobrada para Agente e Escrivão da PF, toda ação técnica deve preservar a integridade e a auditabilidade da prova digital. A coleta segue estritamente a ORDEM DE VOLATILIDADE (RFC 3227): primeiro capturam-se registradores e memória cache; em seguida memória RAM (onde residem senhas de volumes criptografados, conexões de rede ativas, processos maliciosos em execução e dados não gravados em disco); depois área de troca (swap) e tabelas de roteamento; só então discos rígidos/SSDs e backups offline. Desligar imediatamente da tomada um computador ligado em cena de crime destrói provas voláteis vitais da RAM! Em discos apreendidos, conecta-se bloqueador físico de escrita (write-blocker), extrai-se imagem bit-a-bit (bit-stream, preservando slack space e setores deletados) e calcula-se o hash SHA-256 original e da cópia para comprovar identidade matemática.',
          pontosChave: [
            'Cópia lógica comum (Ctrl+C) altera timestamps (MAC times) e ignora arquivos apagados e espaço não alocado — nunca substitui a imagem forense!',
            'Função Hash criptográfica (SHA-256) garante INTEGRIDADE (alteração de 1 bit muda todo o resumo via efeito avalanche), mas NÃO promove sigilo/confidencialidade.',
            'A análise nunca é feita na mídia original, e sim na cópia verificada por hash.',
            'No fim da ordem de volatilidade ficam os registros remotos e, por último, as mídias de backup.',
          ],
        },
        {
          titulo: '2. Governança Corporativa de TI (COBIT 2019), Gestão de Serviços (ITIL 4) e Ágil',
          conteudo:
            'No COBIT 2019, há separação nítida entre GOVERNANÇA e GESTÃO: a Governança avalia necessidades das partes interessadas, define direção por priorização e monitora desempenho — concentra-se exclusivamente nos 5 objetivos do domínio EDM (Evaluate, Direct and Monitor). Já a Gestão planeja, constrói, executa e monitora atividades alinhadas à direção definida — distribuída em 4 domínios (APO, BAI, DSS e MEA). Na ITIL 4, o foco é cocriação de valor por meio do Sistema de Valor de Serviço (SVS) e suas 4 dimensões. Separe na ponta da língua: Gestão de INCIDENTES busca restaurar a operação normal o mais rápido possível (minimizar impacto ao negócio, mesmo com solução de contorno/workaround); Gestão de PROBLEMAS investiga e erradica a CAUSA RAIZ recorrente dos incidentes, mantendo o Banco de Dados de Erros Conhecidos (KEDB).',
          pontosChave: [
            'Scrum (Framework Ágil): Product Owner maximiza valor e gerencia o Product Backlog; Scrum Master remove impedimentos e assegura o método; Developers criam o Incremento pronto em Sprints (1 a 4 semanas).',
            'COBIT 2019: 6 Princípios do Sistema de Governança (Prover Valor às Partes, Abordagem Holística, Dinâmico, Distinto da Gestão, Adaptado às Necessidades, Fim-a-Fim) + 3 Princípios do Framework.',
            'Segregação de funções: quem desenvolve não promove para produção nem audita o próprio código.',
            'Risco inerente existe antes dos controles; risco residual é o que sobra depois deles.',
            'Bolsa de Faraday: bloqueia o sinal do celular apreendido e impede que ele seja apagado a distância.',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Caso Prático PF — Apreensão em Cena de Crime Cibernético & COBIT/ITIL',
        cenario:
          'Durante busca em residência de investigado por lavagem de criptoativos, o computador encontra-se ligado com sessão do sistema de custódia aberta. O agente fotografa a tela, coleta dump da memória RAM antes do desligamento e depois gera imagem bit-a-bit do SSD com hash SHA-256.',
        analisePassoAPasso: [
          '1º — Coleta da RAM com computador ligado: respeitou integralmente a ordem de volatilidade (RFC 3227 / ISO 27037), preservando chaves de sessão e memória volátil.',
          '2º — Imagem bit-a-bit com hash SHA-256: preserva setores livres, metadados originais e assegura integridade da cadeia de custódia digital (Art. 158-A CPP).',
        ],
        conclusaoBanca:
          'Procedimento forense integralmente válido e alinhado à ISO 27037 e à cadeia de custódia do CPP.',
      },
      jurisprudenciaVinculada: [
        'STJ AgRg no RHC 143.169 e HC 160.662: A quebra da cadeia de custódia digital sem registro de hash/auditoria compromete a confiabilidade e pode gerar inadmissibilidade das provas eletrônicas.',
        'ISO/IEC 27037 & CPP Arts. 158-A a 158-F: Aplicam-se integralmente às evidências digitais apreendidas em investigação criminal.',
      ],
      miniQuizFixacao: [
        {
          pergunta:
            'Ao encontrar um computador suspeito ligado durante busca e apreensão com indícios de criptografia ativa, a melhor conduta conforme a RFC 3227 e ISO 27037 é:',
          opcoes: [
            'Desligar imediatamente o cabo de energia para preservar o SSD.',
            'Realizar aquisição prévia dos dados voláteis da memória RAM antes de proceder ao desligamento e à clonagem do disco.',
            'Copiar a pasta Documentos para um pendrive usando o explorador de arquivos.',
          ],
          corretaIndex: 1,
          explicacao:
            'A memória RAM contém informações voláteis essenciais (como chaves de descriptografia e processos ativos) que se perdem com o desligamento abrupto.',
        },
        {
          pergunta:
            'No COBIT 2019, qual domínio reúne exclusivamente os objetivos de GOVERNANÇA corporativa de TI?',
          opcoes: [
            'DSS (Deliver, Service and Support).',
            'EDM (Evaluate, Direct and Monitor).',
            'BAI (Build, Acquire and Implement).',
          ],
          corretaIndex: 1,
          explicacao:
            'EDM (Avaliar, Dirigir e Monitorar) é o domínio exclusivo de Governança; APO, BAI, DSS e MEA compõem a Gestão.',
        },
      ],
      armadilhaBanca:
        'Banca CEBRASPE pode afirmar que desligar da tomada preserva integralmente todas as provas digitais ou que funções Hash oferecem sigilo/confidencialidade reversível.',
      questoesRelacionadasIds: [
        'pfprf-forense-01',
        'pfprf-forense-02',
        'pfprf-forense-03',
        'pfprf-forense-04',
        'pfprf-forense-05',
      ],
      questoesDisciplinaId: 'ti-avancada-pf',
    },
  ],
};
