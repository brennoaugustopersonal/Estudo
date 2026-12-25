import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

export const TEORIA_APROFUNDAMENTO_COMPLEMENTAR: Record<string, ConteudoAprofundadoTopico> = {
  'prisoes-flagrante-cautelares': {
    secoesDoutrina: [
      {
        titulo: '1. Modalidades de Flagrante Delito (Art. 302 CPP) e Flagrante Esperado vs. Preparado',
        conteudo:
          'O Art. 302 do CPP tipifica as hipóteses legais de prisão em flagrante: (I) Flagrante Próprio (Real ou Perfeito): o agente está cometendo a infração penal ou acaba de cometê-la sem ter se desligado da cena; (II) Flagrante Impróprio (Irreal ou Quase-Flagrante): o agente é perseguido, logo após o fato, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração; (III) Flagrante Presumido (Ficto ou Assimilado): o agente é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele autor da infração — NÃO exige perseguição contínua! Distinção importante: no Flagrante Preparado (ou Provocado — Súmula 145 STF), o agente policial induz/instiga a prática criminosa armando situação que torna impossível a consumação (crime impossível → prisão ILEGAL). Já no Flagrante Esperado, a polícia recebe informação prévia e apenas monitora sem induzir o autor (prisão VÁLIDA). Na Ação Controlada (Art. 8º Lei 12.850/13 e Art. 53 II Lei 11.343/06), adia-se a prisão para momento mais eficaz da investigação (Flagrante Prorrogado/Retardado).',
        pontosChave: [
          'Flagrante Obrigatório (policiais — Art. 301 CPP): as autoridades policiais e seus agentes DEVEM prender quem quer que seja encontrado em flagrante.',
          'Flagrante Facultativo (qualquer do povo — Art. 301 CPP): qualquer cidadão PODE prender quem se encontre em flagrante delito.',
          'Prazo fatal (Art. 306 § 1º CPP): em até 24 horas após a realização da prisão, remeter o APFD ao juiz competente e, caso o autuado não informe advogado, cópia integral à Defensoria Pública.',
        ],
      },
      {
        titulo: '2. Audiência de Custódia (Art. 310 CPP) e Prisão Preventiva Pós-Pacote Anticrime',
        conteudo:
          'O Art. 310 do CPP exige que, após receber o Auto de Prisão em Flagrante, no prazo máximo de até 24 horas após a realização da prisão, o juiz promova audiência de custódia, desde a Lei nº 15.358/2026 por videoconferência em tempo real (a presencial ficou para casos excepcionais de força maior), com presença do acusado, advogado/defensor e Ministério Público. Nela, o magistrado fundamentadamente decide por: (I) relaxar a prisão ilegal; (II) converter a prisão em flagrante em preventiva, quando presentes os requisitos do Art. 312 e se revelarem inadequadas/insuficientes as cautelares diversas da prisão; ou (III) conceder liberdade provisória, com ou sem fiança. Pós-Lei 13.964/19, o juiz NÃO pode decretar prisão preventiva de ofício em nenhuma fase (nem no IP nem na ação penal) — exige requerimento do MP, querelante, assistente ou representação da autoridade policial.',
        pontosChave: [
          'Lei nº 15.272/2025: recomendam a conversão em preventiva, entre outras circunstâncias, a prática reiterada de crimes, a violência ou grave ameaça, já ter sido solto em custódia anterior, crime cometido na pendência de inquérito ou ação, fuga e risco à prova (art. 310, § 5º).',
          'Periculosidade (art. 312, § 3º): modo de execução, participação em organização criminosa, natureza e quantidade de drogas ou armas e receio de reiteração. Gravidade ABSTRATA do crime não sustenta a preventiva (§ 4º).',
          'Revisão obrigatória da preventiva (Art. 316, parágrafo único CPP): o órgão emissor deve revisar a necessidade da manutenção a cada 90 dias (o STF decidiu que o excesso do prazo de 90 dias não gera soltura automática, exigindo reavaliação imediata).',
          'Prisão Temporária (Lei 7.960/89): cabível APENAS durante o inquérito policial e para crimes do rol taxativo! Prazo: 5 dias + 5 dias (regra) ou 30 dias + 30 dias (crimes hediondos e equiparados). Jamais pode ser decretada de ofício pelo juiz.',
          'A audiência de custódia ocorre em até 24 horas e serve para verificar a legalidade da prisão e a integridade física do preso.',
          'Passar das 24 horas não gera soltura automática, segundo o STF: a prisão precisa ser reavaliada.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático CPP — Perseguição Ininterrupta x Flagrante Preparado',
      cenario:
        'Após assalto a farmácia às 14h, populares acionam uma viatura que inicia perseguição contínua ao suspeito por 4 horas entre rodovias vizinhas, capturando-o às 18h em município próximo com a mochila do roubo. Na delegacia, o advogado alega nulidade por não haver mandado e ter passado tempo do crime.',
      analisePassoAPasso: [
        '1º Passo — Classificação do Art. 302: houve perseguição ininterrupta iniciada logo após o fato, configurando flagrante impróprio (Art. 302, III CPP).',
        '2º Passo — Limite temporal: a lei não fixa "24 horas" para a duração da perseguição no flagrante impróprio; enquanto a perseguição não for interrompida, subsiste o estado de flagrância.',
        '3º Passo — Providências pós-captura: lavratura do APFD, entrega da nota de culpa em 24h (Art. 306 § 2º), comunicação imediata ao juiz/MP/família e remessa dos autos em 24h para audiência de custódia.',
      ],
      conclusaoBanca:
        'A prisão em flagrante impróprio é plenamente válida, dispensando mandado judicial e não sendo limitada ao prazo de 24h durante perseguição contínua.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 145: Não há crime quando a preparação do flagrante pela polícia torna impossível a sua consumação.',
      'STF, HC 188.888, e Súmula 676 do STJ: vedada a conversão ex officio da prisão em flagrante em prisão preventiva sem requerimento do MP ou representação do Delegado.',
      'CPP, arts. 290 e 302, III: não há prazo fixo (nem 24 horas) para a perseguição no flagrante impróprio; o que se exige é que ela seja ininterrupta.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é o prazo da prisão temporária para crimes comuns e para crimes hediondos, respectivamente?',
        opcoes: [
          '5 dias prorrogável por igual período; 30 dias prorrogável por igual período.',
          '10 dias improrrogáveis; 30 dias improrrogáveis.',
          '15 dias prorrogável por igual período; 60 dias.',
        ],
        corretaIndex: 0,
        explicacao:
          'Lei 7.960/89 (5 + 5 dias) e Lei 8.072/90 Art. 2º § 4º (30 + 30 dias para crimes hediondos e equiparados), sempre apenas na fase investigativa.',
      },
      {
        pergunta:
          'Sobre a conversão do flagrante em prisão preventiva na audiência de custódia (CPP Art. 310), é correto afirmar:',
        opcoes: [
          'O juiz pode converter de ofício sempre que o crime for grave.',
          'Depende de requerimento do MP ou representação da autoridade policial.',
          'Dispensa fundamentação se houver reincidência.',
        ],
        corretaIndex: 1,
        explicacao:
          'Após o Pacote Anticrime e o entendimento do STF, o sistema acusatório impede a decretação ou conversão ex officio de prisão preventiva.',
      },
    ],
  },

  'provas-busca-domiciliar-interceptacao': {
    secoesDoutrina: [
      {
        titulo: '1. Provas Ilícitas por Derivação (Art. 157 CPP) e Cadeia de Custódia (Arts. 158-A a 158-F)',
        conteudo:
          'Pelo Art. 157 do CPP, são inadmissíveis as provas ilícitas (obtidas com violação a normas constitucionais ou legais), devendo ser desentranhadas do processo. Também são inadmissíveis as provas derivadas das ilícitas (Teoria dos Frutos da Árvore Envenenada), SALVO quando não evidenciado o nexo de causalidade entre umas e outras, ou quando as derivadas puderem ser obtidas por uma fonte independente (descoberta inevitável / fonte independente). Complementando a proteção probatória, os Arts. 158-A a 158-F instituem a Cadeia de Custódia com 10 etapas: Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento, Transporte, Recebimento, Processamento, Armazenamento e Descarte.',
        pontosChave: [
          'Desentranhamento: preclusa a decisão que declarou ilícita a prova, esta será inutilizada por decisão judicial, facultado às partes acompanhar o incidente.',
          'Quebra da cadeia de custódia: segundo o STJ, a irregularidade na custódia não gera nulidade automática absoluta, exigindo análise do prejuízo e da confiabilidade do vestígio.',
        ],
      },
      {
        titulo: '2. Reconhecimento Pessoal (Art. 226 CPP) e Interceptação Telefônica (Lei 9.296/96)',
        conteudo:
          'O STJ mudou radicalmente sua jurisprudência no HC 598.886: a observância do procedimento do Art. 226 CPP (descrição prévia da pessoa, colocação ao lado de outras semelhantes, lavratura de auto pormenorizado) NÃO é mera recomendação, mas garantia mínima cuja inobservância torna nulo o reconhecimento (inclusive por fotografia — "show-up" de álbum de suspeitos isolado não sustenta condenação!). Já a Lei 9.296/96 exige cumulativamente: (1) indícios razoáveis de autoria/participação em infração penal; (2) prova não poder ser feita por outros meios disponíveis; (3) crime punido com RECLUSÃO (não cabe para detenção!); e prazo de 15 dias renovável por igual tempo.',
        pontosChave: [
          'Encontro fortuito de provas (Serendipidade): válido quando há conexão ou mesmo sem conexão (serendipidade de 2º grau serve como notitia criminis).',
          'Gravação ambiental feita por um dos interlocutores (sem ciência do outro): é lícita em legítima defesa ou defesa de direito próprio, salvo reserva de sigilo profissional.',
          'Interceptação: um terceiro capta sem que nenhum interlocutor saiba, e exige ordem judicial. Escuta: um dos interlocutores sabe.',
          'Gravação feita por um dos interlocutores é lícita (STF, RE 583.937), salvo causa legal de sigilo.',
          'O prazo de 15 dias da interceptação pode ser renovado sucessivamente enquanto for indispensável (STF, Tema 661).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático STJ/CPP — Reconhecimento Fotográfico Informal',
      cenario:
        'A vítima de roubo vai à delegacia e o agente exibe no tablet apenas a foto de um suspeito com passagens anteriores, perguntando "foi esse?". A vítima aponta sim, e não há nenhuma outra testemunha ou vestígio material. O MP pede condenação com base apenas nesse reconhecimento.',
      analisePassoAPasso: [
        '1º Passo — Art. 226 CPP: faltou descrição prévia detalhada sem interferência e faltou alinhamento de semelhantes (show-up viciado por viés de confirmação).',
        '2º Passo — Tese vinculante do STJ (HC 598.886 / Tema 1258): reconhecimento irregular é nulo e não pode ser validado sequer com ratificação posterior em juízo.',
      ],
      conclusaoBanca:
        'O reconhecimento fotográfico fora do rito do Art. 226 do CPP é inválido e não serve como fundamento único para prisão preventiva ou condenação.',
    },
    jurisprudenciaVinculada: [
      'STJ HC 598.886: O procedimento do Art. 226 do CPP é garantia mínima obrigatória; sua inobservância torna nulo o reconhecimento de pessoa.',
      'STF Súmula Vinculante 14: É direito do defensor ter acesso amplo aos elementos de prova já documentados no procedimento investigatório.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Segundo a Lei 9.296/96, é requisito para decretação judicial de interceptação telefônica:',
        opcoes: [
          'Crime apenado com detenção ou prisão simples.',
          'Crime apenado com reclusão e impossibilidade de obtenção da prova por outro meio disponível.',
          'Requisição direta da autoridade policial dispensando reserva judicial.',
        ],
        corretaIndex: 1,
        explicacao:
          'O Art. 2º da Lei 9.296/96 veda interceptação se o fato constituir infração penal punida, no máximo, com pena de detenção.',
      },
      {
        pergunta:
          'Qual etapa da Cadeia de Custódia inicia formalmente a preservação do vestígio no local de crime (Art. 158-A, § 1º CPP)?',
        opcoes: [
          'A entrada do material na central de custódia do IML.',
          'A preservação do local de crime ou procedimentos policiais/periciais que detectem vestígio.',
          'O protocolo do laudo pericial em juízo.',
        ],
        corretaIndex: 1,
        explicacao:
          'Começa no próprio local do fato, cabendo ao primeiro agente público isolar e preservar até a coleta preferencial pelo perito oficial.',
      },
    ],
  },

  'lei-drogas-porte-trafico': {
    secoesDoutrina: [
      {
        titulo: '1. Art. 28 (Porte para Consumo Pessoal) e a Decisão Histórica do STF no Tema 506 (RE 635.659)',
        conteudo:
          'O Art. 28 da Lei nº 11.343/2006 não prevê pena privativa de liberdade, impondo apenas advertência, prestação de serviços à comunidade e medida educativa (não se lavra prisão em flagrante para usuário!). Em 2024, o STF julgou o Tema 506 (RE 635.659) e fixou tese: NÃO comete infração penal (ilícito estritamente administrativo!) quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo, para consumo pessoal, a substância CANNABIS SATIVA (maconha), estabelecendo como parâmetro objetivo relativo a quantia de até 40 gramas ou 6 plantas fêmeas — até que o Congresso Nacional legisle sobre o tema. Atenção: a presunção é RELATIVA (mesmo abaixo de 40g, havendo balança de precisão, contabilidade do tráfico e fracionamento típico, configura tráfico do Art. 33!). Para outras drogas (cocaína, crack, ecstasy), permanece vigente a tipicidade do Art. 28 como crime de menor potencial ofensivo sem prisão.',
        pontosChave: [
          'Prescrição do Art. 28 (Art. 30): 2 anos (única regra específica na Lei de Drogas!).',
          'Reincidência: condenação anterior pelo Art. 28 NÃO gera reincidência para agravar penas posteriores (jurisprudência pacificada STF/STJ).',
        ],
      },
      {
        titulo: '2. Tráfico de Drogas (Art. 33), Tráfico Privilegiado (§ 4º) e Equiparação a Hediondo',
        conteudo:
          'O Art. 33 traz um tipo misto alternativo com 18 núcleos ("importar, exportar, remeter, preparar, produzir, fabricar, adquirir, vender, expor à venda, oferecer, ter em depósito, transportar, trazer consigo, guardar..."). Praticar vários verbos no mesmo contexto fático constitui crime único! O Art. 33, § 4º prevê o Tráfico Privilegiado: redução de pena de 1/6 a 2/3 se o agente for (1) primário, (2) de bons antecedentes, (3) não se dedicar a atividades criminosas e (4) não integrar organização criminosa. ATENÇÃO MÁXIMA: pela Súmula Vinculante 59 e Lei 13.964/19 (Art. 112 § 5º LEP), o tráfico privilegiado NÃO tem natureza hedionda nem equiparada!',
        pontosChave: [
          'Associação para o Tráfico (Art. 35): exige duas ou mais pessoas + vínculo estável e permanente (diferente de simples coautoria eventual) — pena de 3 a 10 anos; NÃO é crime hediondo (STJ)!',
          'Súmulas 587 e 607 do STJ: a majorante do tráfico entre Estados da Federação ou com o exterior (Art. 40, I e V) exige apenas a demonstração da finalidade/destinação, dispensando a efetiva transposição da divisa/fronteira.',
          'O tráfico privilegiado não é hediondo (STF, HC 118.533; LEP, art. 112, § 5º).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático STF/STJ — Cannabis Abaixo de 40g x Tráfico Privilegiado',
      cenario:
        'Abordado na rodoviária interestadual, indivíduo primário transportava 25 gramas de maconha acondicionadas em 20 porções individuais, acompanhadas de R$ 800 em notas trocadas e caderno de anotações de vendas.',
      analisePassoAPasso: [
        '1º Passo — Aplicar Tema 506 STF: embora inferior a 40g de cannabis, o parâmetro é relativo — a presença de fracionamento típico, dinheiro trocado e contabilidade afasta a destinação pessoal e caracteriza tráfico (Art. 33).',
        '2º Passo — Tráfico Privilegiado (Art. 33 § 4º): sendo primário e sem vínculo com organização criminosa, tem direito à minorante de 1/6 a 2/3, afastando o caráter hediondo (Art. 112 § 5º LEP).',
        '3º Passo — Majorante Interestadual (Art. 40, V): prisão na rodoviária com destino comprovado a outro Estado autoriza aumento mesmo sem ter cruzado a divisa estadual (Súmula 587 STJ).',
      ],
      conclusaoBanca:
        'Responde por tráfico privilegiado com causa de aumento interestadual, sem natureza hedionda.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 506 (RE 635.659): Porte de até 40g ou 6 plantas fêmeas de cannabis para uso pessoal caracteriza ilícito administrativo (presunção relativa).',
      'STF Súmula Vinculante 59: É impositiva a fixação do regime aberto e substituição da pena no tráfico privilegiado quando preenchidos requisitos.',
      'STJ Súmula 587: Para a incidência da majorante do Art. 40, V, é desnecessária a efetiva transposição de fronteiras entre estados.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é a natureza jurídica do tráfico privilegiado (Art. 33, § 4º da Lei 11.343/06)?',
        opcoes: [
          'Crime equiparado a hediondo com progressão em 40%.',
          'Crime comum (NÃO equiparado a hediondo), conforme Art. 112, § 5º da LEP e STF.',
          'Contravenção penal de menor potencial ofensivo.',
        ],
        corretaIndex: 1,
        explicacao:
          'O Pacote Anticrime positivou no Art. 112, § 5º da LEP que não se considera hediondo o crime previsto no Art. 33, § 4º da Lei 11.343/06.',
      },
      {
        pergunta:
          'A associação para o tráfico de drogas (Art. 35 da Lei 11.343/06) exige quantos agentes e estabilidade?',
        opcoes: [
          'No mínimo 2 pessoas em caráter estável e permanente.',
          'No mínimo 3 pessoas em concurso eventual.',
          'No mínimo 4 pessoas armadas.',
        ],
        corretaIndex: 0,
        explicacao:
          'Art. 35 exige 2 ou mais pessoas associadas para o fim de praticar reiteradamente (estabilidade e permanência) os crimes dos arts. 33 ou 34.',
      },
    ],
  },

  'abuso-autoridade-13869': {
    secoesDoutrina: [
      {
        titulo: '1. Dolo Específico (Art. 1º, §§ 1º e 2º) e Vedação ao Crime de Hermenêutica',
        conteudo:
          'A Lei nº 13.869/2019 exige, sem exceções, que o agente público atue com finalidade específica (dolo específico) de: (a) prejudicar outrem; (b) beneficiar a si mesmo ou a terceiro; ou (c) por mero capricho ou satisfação pessoal. Não existe abuso de autoridade culposo! Mais importante ainda: o Art. 1º, § 2º proíbe expressamente a criminalização da divergência na interpretação de lei ou na avaliação de fatos e provas ("crime de hermenêutica"). Ou seja, o delegado ou policial que interpreta de boa-fé uma situação jurídica duvidosa sem intuito malicioso jamais responde por abuso.',
        pontosChave: [
          'Ação Penal: SEMPRE Pública Incondicionada! Caso o MP não ofereça denúncia no prazo legal, admite-se ação penal privada subsidiária da pública em 6 meses (Art. 3º § 1º).',
          'Efeitos da Condenação (Art. 4º): inabilitação para cargo/função por 1 a 5 anos e perda do cargo (não são automáticos; exigem motivação e reincidência em abuso!).',
        ],
      },
      {
        titulo: '2. Principais Tipos Penais (Arts. 9º, 13, 15, 21, 22 e 24)',
        conteudo:
          'Concentre a leitura nos crimes diretamente ligados à rotina policial: (1) Art. 13: constranger o preso mediante violência, grave ameaça ou redução da capacidade de resistência a exibir-se à curiosidade pública ou produzir prova contra si; (2) Art. 15: constranger a depor sob ameaça de prisão quem tem dever de sigilo (advogado, médico, padre); (3) Art. 16: deixar de identificar-se ou identificar-se falsamente ao preso; (4) Art. 21: manter presos de ambos os sexos na mesma cela (também criança/adolescente com maior); (5) Art. 22: invadir/adentrar imóvel à revelia do morador fora das hipóteses legais, e na mesma pena incorre quem cumpre mandado de busca e apreensão domiciliar depois das 21 horas ou antes das 5 horas (§ 1º, III)!',
        pontosChave: [
          'Art. 18: submeter o preso a interrogatório policial durante o período de repouso noturno, SALVO se capturado em flagrante delito ou se ele, devidamente assistido, consentir em prestar declarações.',
          'Art. 20: impedir, sem justa causa, a entrevista pessoal e reservada do preso com seu advogado.',
          'Art. 15, parágrafo único: prosseguir no interrogatório de quem decidiu ficar em silêncio, ou de quem pediu advogado e ainda não tem um presente.',
          'Art. 32: negar ao interessado ou ao advogado acesso aos autos da investigação, salvo as peças de diligências em curso ou futuras cujo sigilo seja imprescindível. Ver também a Súmula Vinculante 14.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático CEBRASPE/FGV — Interrogatório Noturno e Divergência Interpretativa',
      cenario:
        'Preso em flagrante por tráfico às 23h30, o conduzido é interrogado na delegacia à 0h15 após ser cientificado de seus direitos e acompanhado de advogado. Em outro episódio, o delegado arbitrou fiança em caso em que o juiz entendeu posteriormente não ser cabível, mas sem intuito de beneficiar o preso.',
      analisePassoAPasso: [
        '1º Fato — Interrogatório à 0h15: a ressalva expressa do Art. 18 permite interrogatório noturno quando o autuado foi capturado em flagrante delito.',
        '2º Fato — Arbitramento controverso de fiança: o Art. 1º, § 2º afasta o crime quando há mera divergência interpretativa da lei sem dolo específico de beneficiar ou prejudicar.',
      ],
      conclusaoBanca:
        'Nenhuma das duas condutas configura crime de abuso de autoridade da Lei 13.869/2019.',
    },
    jurisprudenciaVinculada: [
      'Lei 13.869/2019, art. 1º, §§ 1º e 2º: só há crime com finalidade específica (prejudicar outrem, beneficiar a si ou a terceiro, mero capricho ou satisfação pessoal), e a divergência na interpretação da lei ou na avaliação de fatos e provas não configura abuso.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Sobre o horário proibido pela Lei 13.869/2019 (Art. 22, § 1º, III) para cumprimento de mandado de busca e apreensão domiciliar:',
        opcoes: [
          'Entre 18 horas e 6 horas.',
          'Entre 21 horas e 5 horas.',
          'Entre 22 horas e 7 horas.',
        ],
        corretaIndex: 1,
        explicacao:
          'A Lei de Abuso de Autoridade trouxe critério horário objetivo criminalizando o cumprimento de mandado entre 21h e 5h.',
      },
      {
        pergunta:
          'A perda do cargo público como efeito da condenação por abuso de autoridade (Art. 4º):',
        opcoes: [
          'É automática já na primeira condenação definitiva.',
          'Não é automática, devendo ser declarada motivadamente e condicionada à reincidência em crime de abuso de autoridade.',
          'Aplica-se apenas a militares e juízes.',
        ],
        corretaIndex: 1,
        explicacao:
          'Art. 4º, parágrafo único: os efeitos dos incisos II e III são condicionados à ocorrência de reincidência em crime de abuso de autoridade e não são automáticos.',
      },
    ],
  },

  'improbidade-administrativa-14230': {
    secoesDoutrina: [
      {
        titulo: '1. Fim da Improbidade Culposa e Exigência de Dolo Específico (Lei 14.230/2021)',
        conteudo:
          'A reforma da Lei 8.429/92 pela Lei 14.230/2021 transformou profundamente o Direito Administrativo sancionador. Atualmente, somente configura ato de improbidade administrativa a conduta DOLOSA tipificada nos Arts. 9º (Enriquecimento Ilícito), 10 (Prejuízo ao Erário) e 11 (Violação aos Princípios). O mero exercício da função pública ou o desempenho de competências sem comprovação de ato doloso com fim ilícito NÃO enseja improbidade (Art. 1º, § 3º). Além disso, o STF no Tema 1.199 (ARE 843.989) decidiu que a revogação da modalidade culposa aplica-se imediatamente aos processos em curso sem condenação transitada em julgado (retroatividade benéfica mitigada, não atingindo coisa julgada).',
        pontosChave: [
          'Art. 11 (Princípios): deixou de ser rol exemplificativo e passou a ser rol TAXATIVO!',
          'Nepotismo na Lei 14.230/21: incluído expressamente no Art. 11, XI (cônjuge, companheiro ou parente até 3º grau — salvo cargos políticos sem fraude, conforme SV 13 STF).',
          'O acordo de não persecução cível pode ser feito antes ou durante o processo.',
          'Erro grosseiro ou negligência, sem dolo, pode gerar outra responsabilidade, mas não improbidade.',
        ],
      },
      {
        titulo: '2. Legitimidade, Prescrição Intercorrente e Sanções',
        conteudo:
          'O STF julgou a ADI 7042/7043 e restabeleceu a legitimidade concorrente e disjuntiva da Pessoa Jurídica Interessada (além do Ministério Público) para propor ação de improbidade e celebrar Acordo de Não Persecução Civil (ANPC). O prazo prescricional único passou a ser de 8 anos contados da ocorrência do fato (ou do dia em que cessar a permanência), com suspensão de até 180 dias por instauração de inquérito civil e interrupção nos marcos do § 4º (ajuizamento, sentença condenatória e acórdãos). A lei mandava recomeçar a contagem pela metade (4 anos), mas o STF derrubou essa redução nas ADIs 7.156 e 7.236 (1º/7/2026): o prazo volta a correr por 8 anos, com teto de 20 anos no total.',
        pontosChave: [
          'Enriquecimento Ilícito (Art. 9º): perda dos valores, suspensão direitos políticos até 14 anos, multa equivalente ao acréscimo patrimonial e proibição de contratar até 14 anos.',
          'Lesão ao Erário (Art. 10): suspensão direitos políticos até 12 anos, multa equivalente ao dano e proibição de contratar até 12 anos.',
          'Violação a Princípios (Art. 11): NÃO há suspensão de direitos políticos! Apenas multa de até 24x a remuneração e proibição de contratar até 4 anos.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático — Sanções do Art. 11 e Prescrição na Nova LIA',
      cenario:
        'Gestor público pratica dolosamente ato do Art. 11, XI (nepotismo) sem dano ao erário nem enriquecimento ilícito. O processo busca aplicar suspensão dos direitos políticos por 5 anos e alega imprescritibilidade do ressarcimento.',
      analisePassoAPasso: [
        '1º Passo — Sanções do Art. 11: a Lei 14.230/21 excluiu a sanção de suspensão de direitos políticos para atos do Art. 11.',
        '2º Passo — Prescrição: sem dano ao erário, aplica-se o prazo geral de 8 anos do Art. 23 (STF Tema 897 só considera imprescritível o ressarcimento ao erário decorrente de ato DOLOSO de improbidade).',
      ],
      conclusaoBanca:
        'Incabível suspensão de direitos políticos no Art. 11; aplica-se multa civil até 24x a remuneração e proibição de contratar por até 4 anos.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 1199: A nova exigência de dolo aplica-se a ações pendentes sem trânsito em julgado.',
      'STF ADI 7042: Tanto o Ministério Público quanto o ente público lesado têm legitimidade ativa para propor ação de improbidade.',
      'STF Tema 897: São imprescritíveis apenas as ações de ressarcimento ao erário fundadas na prática de ato doloso de improbidade.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é o prazo máximo de suspensão dos direitos políticos em condenação exclusiva pelo Art. 11 (violação aos princípios) na Lei 14.230/21?',
        opcoes: [
          'Até 8 anos.',
          'Não há mais previsão de suspensão de direitos políticos para o Art. 11.',
          'Até 12 anos.',
        ],
        corretaIndex: 1,
        explicacao:
          'O Art. 12, III da LIA (redação da Lei 14.230/21) prevê exclusivamente multa de até 24x a remuneração e proibição de contratar/receber incentivos por até 4 anos — não há suspensão de direitos políticos nem perda da função pública no Art. 11.',
      },
      {
        pergunta:
          'Sobre o prazo prescricional da ação de improbidade administrativa após a Lei 14.230/21:',
        opcoes: [
          '5 anos contados do término do mandato.',
          '8 anos contados da ocorrência do fato ou da cessação da infração permanente.',
          '10 anos contados da posse no cargo.',
        ],
        corretaIndex: 1,
        explicacao:
          'Art. 23: prazo único de 8 anos contados da ocorrência do fato ou da cessação da permanência. A redução pela metade depois da interrupção foi declarada inconstitucional pelo STF em 2026.',
      },
    ],
  },

  'negacao-equivalencia-de-morgan': {
    secoesDoutrina: [
      {
        titulo: '1. Leis de De Morgan e Negações das Proposições Compostas',
        conteudo:
          'As bancas podem transformar frases longas em estruturas lógicas para cobrar negação e equivalência. Domine a tabela fixa: (1) Negação de Conjunção ~(P ∧ Q) ≡ ~P ∨ ~Q ("nega tudo e troca E por OU"); (2) Negação de Disjunção Inclusiva ~(P ∨ Q) ≡ ~P ∧ ~Q ("nega tudo e troca OU por E"); (3) Negação da Condicional ~(P → Q) ≡ P ∧ ~Q (Regra do MANÉ: MAntém a primeira E NEga a segunda — jamais use "se... então" na negação da condicional!); (4) Negação de Bicondicional ~(P ↔ Q) ≡ P ⊻ Q (ou "não P se e somente se Q").',
        pontosChave: [
          'Negação do "Todo A é B": NÃO é "Nenhum A é B"! A negação correta usa o quantificador existencial: "Algum A não é B" (ou "Pelo menos um A não é B" / "Existe A que não é B").',
          'Negação do "Algum A é B": "Nenhum A é B" (ou "Todo A não é B").',
          'Exemplo: a negação de "O agente prendeu o suspeito e apreendeu a arma" é "O agente não prendeu o suspeito ou não apreendeu a arma".',
        ],
      },
      {
        titulo: '2. As Duas Equivalências Fundamentais da Condicional (P → Q)',
        conteudo:
          'A proposição condicional "Se P, então Q" possui duas equivalências clássicas: (1) Contrapositiva: ~Q → ~P ("Se não Q, então não P" — inverte as proposições e nega ambas!); (2) Regra do NEYMAR (~P ∨ Q): "NEga a primeira, troca por OU e MAntém a segunda"! Memorize também equivalências disfarçadas em português: "P somente se Q" = P → Q; "Q é condição necessária para P" = P → Q; "P é condição suficiente para Q" = P → Q.',
        pontosChave: [
          'Cuidado: P → Q NÃO equivale a ~P → ~Q (inversão simples) nem a Q → P (recíproca)!',
          'Disjunção Exclusiva (P ⊻ Q = "Ou P, ou Q"): é verdadeira apenas quando os valores lógicos são DIFERENTES.',
          'Contrapositiva: "Se chove, a pista molha" equivale a "Se a pista não molha, então não chove".',
          'Troca por "ou": "Se chove, a pista molha" equivale a "Não chove ou a pista molha".',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Resolução guiada: negação e Equivalência Combinadas',
      cenario:
        'Considere a frase: "Se o agente patrulhou a avenida, então a ocorrência diminuiu e a multa foi anulada." Pede-se: (A) a negação lógica e (B) a equivalência contrapositiva.',
      analisePassoAPasso: [
        '1º — Estrutura: P → (Q ∧ R).',
        '2º — Negação (MANÉ + De Morgan): mantém P, troca → por ∧ e nega (Q ∧ R) → P ∧ (~Q ∨ ~R): "O agente patrulhou a avenida e a ocorrência não diminuiu ou a multa não foi anulada."',
        '3º — Contrapositiva: inverte e nega o consequente completo ~(Q ∧ R) → ~P: "Se a ocorrência não diminuiu ou a multa não foi anulada, então o agente não patrulhou a avenida."',
      ],
      conclusaoBanca:
        'Aplicar MANÉ no conectivo principal e De Morgan na proposição composta interna evita o erro clássico de trocar o "e" sem negar ou manter o "se... então" na negação.',
    },
    jurisprudenciaVinculada: [
      'Para treinar: negação de quantificadores ("Todo servidor...") e transformação de "A ou B" em condicional.',
      'Padrão CEBRASPE: Usa paráfrases com "condição necessária", "condição suficiente" e "desde que".',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é a negação lógica da proposição "Se chove, então a pista fica molhada"?',
        opcoes: [
          'Se não chove, então a pista não fica molhada.',
          'Chove e a pista não fica molhada.',
          'Não chove ou a pista não fica molhada.',
        ],
        corretaIndex: 1,
        explicacao:
          'Regra do MANÉ: ~(P → Q) ≡ P ∧ ~Q ("Mantém a primeira E nega a segunda").',
      },
      {
        pergunta:
          'Qual é uma proposição logicamente equivalente a "Não estudo ou passo na prova"?',
        opcoes: [
          'Se estudo, então passo na prova.',
          'Estudo e não passo na prova.',
          'Se não passo na prova, então estudo.',
        ],
        corretaIndex: 0,
        explicacao:
          'Pela regra ~P ∨ Q ≡ P → Q: "Não estudo ou passo" equivale perfeitamente a "Se estudo, então passo".',
      },
    ],
  },

  'seguranca-informacao-malware': {
    secoesDoutrina: [
      {
        titulo: '1. Pilares da Segurança (CIDAA) e Pragas Virtuais (Malware)',
        conteudo:
          'Os atributos essenciais da segurança da informação são: Confidencialidade (sigilo apenas para autorizados — criptografia), Integridade (dados não alterados sem permissão — função hash / assinatura digital), Disponibilidade (acesso contínuo — redundância/backup/anti-DDoS), Autenticidade (identidade confirmada) e Irretratabilidade / Não Repúdio (impossibilidade de negar autoria — assinatura digital com chave privada). Nos malwares: Vírus (exige hospedeiro e execução do usuário), Worm (autorreplicável pela rede, consome banda sem precisar de hospedeiro), Trojan/Cavalo de Troia (aparenta função legítima e traz código oculto), Ransomware (criptografa arquivos e exige resgate), Spyware (monitora atividades: Keylogger captura teclas, Screenlogger captura tela), Rootkit (oculta sua presença e concede privilégio de administrador/root) e Botnet (rede de computadores zumbis usados em ataques DDoS).',
        pontosChave: [
          'Phishing: enganar o usuário via e-mail/site falso para roubar credenciais.',
          'Pharming: envenena o DNS/hosts redirecionando o usuário mesmo que digite a URL oficial correta!',
          'Backdoor: porta escondida que o invasor deixa para voltar ao sistema.',
          'Defesa principal contra ransomware: backup fora da rede, na regra 3-2-1. Cavalo de Troia não se replica sozinho.',
        ],
      },
      {
        titulo: '2. Criptografia Simétrica x Assimétrica, Hash e Controles de Proteção',
        conteudo:
          'Na Criptografia Simétrica (chave secreta única: AES, DES, 3DES), a mesma chave cifra e decifra — é muito rápida, mas sofre com a troca segura da chave. Na Criptografia Assimétrica (par de chaves: RSA, ECC), usa-se Chave Pública e Chave Privada: para garantir CONFIDENCIALIDADE, cifra-se com a Chave Pública do DESTINATÁRIO (só ele decifra com sua privada); para gerar ASSINATURA DIGITAL (Autenticidade + Integridade + Não Repúdio), assina-se o resumo Hash com a Chave Privada do REMETENTE (todos verificam com a pública dele!). Complementarmente: Firewall filtra pacotes e portas; IDS detecta intrusão passivamente; IPS detecta e bloqueia ativamente.',
        pontosChave: [
          'Função Hash (SHA-256, MD5): via única (irreversível), tamanho fixo; garante INTEGRIDADE — não garante sigilo sozinha!',
          'Backup Diferencial x Incremental: Incremental copia apenas o alterado desde o ÚLTIMO backup de qualquer tipo (rápido para gravar, lento para restaurar); Diferencial copia tudo alterado desde o ÚLTIMO backup NORMAL/COMPLETO.',
          'Phishing usa mensagem falsa; smishing, SMS; vishing, ligação de voz. Spear phishing mira uma pessoa escolhida, e whaling mira um alto dirigente.',
          'Backup 3-2-1: três cópias, em duas mídias diferentes, uma delas fora do local.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático PF/PCMA — Assinatura Digital com Certificado ICP-Brasil',
      cenario:
        'Um delegado precisa enviar um relatório sigiloso ao juiz garantindo simultaneamente sigilo (ninguém mais ler) e autenticidade/integridade (provar que foi emitido pelo delegado e não foi alterado).',
      analisePassoAPasso: [
        '1º — Garantir Integridade + Autenticidade + Não Repúdio: calcula o Hash do documento e cifra o hash com a CHAVE PRIVADA do delegado (Assinatura Digital).',
        '2º — Garantir Confidencialidade: cifra o pacote resultante (ou a chave simétrica de sessão) com a CHAVE PÚBLICA do juiz destinatário.',
      ],
      conclusaoBanca:
        'Assinatura usa chave privada do remetente; confidencialidade assimétrica usa chave pública do destinatário.',
    },
    jurisprudenciaVinculada: [
      'CERT.br (Cartilha de Segurança para Internet): Boa referência para os conceitos de malware e golpes cobrados em prova.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Para enviar um arquivo confidencial usando criptografia assimétrica (RSA), qual chave o remetente deve utilizar para cifrar a mensagem?',
        opcoes: [
          'A chave pública do destinatário.',
          'A chave privada do remetente.',
          'A chave pública do próprio remetente.',
        ],
        corretaIndex: 0,
        explicacao:
          'Confidencialidade assimétrica usa a chave PÚBLICA do destinatário, garantindo que apenas a chave PRIVADA dele possa decifrar.',
      },
      {
        pergunta:
          'Qual praga virtual se propaga automaticamente pelas redes explorando vulnerabilidades, sem necessitar de arquivo hospedeiro?',
        opcoes: [
          'Vírus.',
          'Worm.',
          'Adware.',
        ],
        corretaIndex: 1,
        explicacao:
          'O Worm (verme) é autônomo e se autorreplica pela rede explorando falhas sem depender de um arquivo hospedeiro.',
      },
    ],
  },

  'estatuto-pmma-6513': {
    secoesDoutrina: [
      {
        titulo: '1. Estatuto dos Policiais Militares do Maranhão (Lei Estadual nº 6.513/1995)',
        conteudo:
          'A Polícia Militar do Maranhão, força auxiliar e reserva do Exército, organiza-se com base na hierarquia e na disciplina (Art. 42 e Art. 144, § 5º CF/88). Na Lei nº 6.513/95, hierarquia é a ordenação da autoridade em níveis diferentes dentro da estrutura policial-militar (por postos dos oficiais e graduações das praças), e disciplina é a rigorosa observância e acatamento integral às leis, regulamentos, normas e disposições. A precedência é regulada pelo posto ou graduação e, no mesmo grau, pela antiguidade, salvo precedência funcional prevista em lei (art. 20). A antiguidade segue esta ordem: data de promoção, graus anteriores, data de ingresso e data de nascimento (art. 21).',
        pontosChave: [
          'Posto: grau hierárquico do Oficial, conferido por ato do Governador do Estado (patente).',
          'Graduação: grau hierárquico da Praça (Soldado, Cabo, 3º/2º/1º Sargento, Subtenente), conferido pelo Comandante-Geral.',
          'Agregado é o militar da ativa que deixa de ocupar vaga na escala do seu quadro (art. 106). Exemplos: mais de 1 ano de licença para a própria saúde, mais de 6 meses de licença por doença na família ou para interesse particular, cargo civil temporário. Excedente é situação transitória, como a de quem reverte ao quadro já completo ou é promovido por bravura sem vaga (art. 110).',
          'Círculos: oficiais superiores (coronel, tenente-coronel e major), intermediários (capitão), subalternos (1º e 2º tenente), praças especiais (aspirante e aluno-oficial) e praças, de soldado a subtenente.',
          'O Estatuto também se aplica ao Corpo de Bombeiros Militar (art. 167).',
          'Militar estadual não pode fazer greve nem se sindicalizar e, na ativa, não pode se filiar a partido (CF, art. 142, § 3º, IV e V, com o art. 42, § 1º).',
        ],
      },
      {
        titulo: '2. Direitos, Férias, Licenças e Conselho de Justificação x Disciplina',
        conteudo:
          'As férias são de 30 dias consecutivos por ano, depois dos primeiros 12 meses de serviço. Só podem ser interrompidas ou adiadas em caso de guerra, estado de sítio, estado de defesa, grave perturbação da ordem e extrema necessidade do serviço (art. 80). A praça adquire estabilidade com 5 anos de efetivo exercício pelo estatuto (art. 62, III, a); a lei nacional fala em 3 anos (Lei nº 14.751/2023). Os Conselhos processantes distinguem-se pelo grau hierárquico: (a) Conselho de Justificação destina-se a julgar a incapacidade de OFICIAIS para permanecerem na ativa/reserva (julgamento final pelo Tribunal de Justiça do Estado!); (b) Conselho de Disciplina destina-se às PRAÇAS com estabilidade assegurada e ao Aspirante-a-Oficial. Quem julga em última instância é o Conselho Superior de Polícia (art. 61, § 2º), e o ato de exclusão é do Governador (art. 142).',
        pontosChave: [
          'Proibição constitucional absoluta (Art. 142, § 3º IV e V CF): ao militar da ativa são PROIBIDAS a sindicalização, a greve e, enquanto em serviço ativo, a filiação a partido político.',
          'A prova da PMMA de 2026 cobrou os 3 anos de estabilidade citando a lei nacional. O prazo de 10 anos é de estatutos de outros Estados.',
          'Reserva remunerada: o Governador pode convocar o militar, com aceitação voluntária e por até 6 meses (art. 122). A reforma é definitiva (art. 125), salvo para quem depois é julgado apto por junta superior (art. 131).',
          'No Maranhão não há Tribunal de Justiça Militar: o TJMA decide sobre a perda do posto, da patente ou da graduação (CF, art. 125, § 4º).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático PMMA — Posto x Graduação e Conselhos Disciplinares',
      cenario:
        'Um Cabo da PMMA com 12 anos de serviço (estável) e um Capitão da PMMA cometem transgressão disciplinar grave passível de demissão/exclusão.',
      analisePassoAPasso: [
        '1º — O Cabo (Praça estável) responde a Conselho de Disciplina.',
        '2º — O Capitão (Oficial) responde a Conselho de Justificação, cuja decisão sobre perda do posto e patente cabe ao Tribunal de Justiça estadual (Art. 125 § 4º CF).',
      ],
      conclusaoBanca:
        'Conselho de Justificação é para oficiais; Conselho de Disciplina, para praças com estabilidade e Aspirante-a-Oficial. Os dois também alcançam quem está na reserva remunerada ou reformado.',
    },
    jurisprudenciaVinculada: [
      'CF/88 Art. 142, § 3º e Art. 42: Perda do posto e da patente dos oficiais depende de tribunal militar permanente ou Tribunal de Justiça estadual.',
      'STF Súmula 673: O art. 125, § 4º, da Constituição não impede a perda da graduação de militar mediante procedimento administrativo (para praças!).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Na Lei nº 6.513/95 (Estatuto da PMMA), qual é o instrumento processual adequado para julgar a permanência de um Oficial acusado de falta grave?',
        opcoes: [
          'Conselho de Disciplina.',
          'Conselho de Justificação.',
          'Sindicância Sumária do Comandante do Batalhão.',
        ],
        corretaIndex: 1,
        explicacao:
          'Oficiais respondem ao Conselho de Justificação (com julgamento do posto/patente pelo Tribunal competente); Praças com estabilidade respondem ao Conselho de Disciplina.',
      },
      {
        pergunta:
          'Sobre o direito de greve e sindicalização do policial militar da ativa (Art. 142, § 3º, IV CF):',
        opcoes: [
          'São proibidas a sindicalização e a greve.',
          'É proibida a greve, mas permitida a sindicalização.',
          'São permitidas mediante prévia comunicação de 72 horas.',
        ],
        corretaIndex: 0,
        explicacao:
          'Ao militar são proibidas tanto a sindicalização quanto a greve, além da filiação partidária enquanto na ativa.',
      },
    ],
  },

  'cpm-crime-militar-art9': {
    secoesDoutrina: [
      {
        titulo: '1. O Novo Art. 9º do Código Penal Militar Pós-Lei 13.491/2017 e Lei 14.688/2023',
        conteudo:
          'A reforma da Lei 13.491/2017 ampliou o conceito de crime militar por extensão (Art. 9º, II CPM): hoje também são crimes militares aqueles previstos na legislação penal comum e nas LEIS ESPECIAIS (ex.: Lei de Drogas, Abuso de Autoridade, Estatuto do Desarmamento, Tortura) quando praticados por militar da ativa nas condições do inciso II! Atenção às duas grandes mudanças: (1) Crime militar próprio (só previsto no CPM e praticado por militar, ex.: deserção, motim) vs. Crime militar impróprio (previsto no CPM e na lei comum/especial); (2) Competência da Justiça Militar Estadual: NÃO julga civis (Art. 125 § 4º CF) e NÃO julga crimes dolosos contra a vida praticados por PM contra civil (competência do Tribunal do Júri — Art. 9º § 1º CPM)!',
        pontosChave: [
          'Justiça Militar da União (Forças Armadas): pode julgar civis em hipóteses do Art. 9º III; já o crime doloso contra a vida de civil praticado por militar das Forças Armadas em GLO/operações militares vai à Justiça Militar da União (Art. 9º § 2º CPM)!',
          'Militar de folga usando arma da corporação contra civil fora de serviço: se NÃO houver nexo funcional nem atuação em razão da função, a competência é da Justiça COMUM!',
          'Súmula 53 do STJ: civil acusado de crime contra instituição militar estadual responde na Justiça comum.',
          'A Súmula 172 do STJ mandava à Justiça comum o abuso de autoridade praticado por militar em serviço. Ela perdeu a base com a Lei nº 13.491/2017: hoje o fato pode ser crime militar (art. 9º, II, do CPM).',
        ],
      },
      {
        titulo: '2. Penas Principais, Deserção (Art. 187 CPM) e Inquérito Policial Militar (IPM)',
        conteudo:
          'Diferentemente do CP comum, o CPM prevê como penas principais morte (só em tempo de guerra), reclusão, detenção, prisão e impedimento (art. 55). A suspensão do exercício e a reforma saíram da lista com a Lei nº 14.688/2023. Nos crimes propriamente militares, merece destaque a Deserção (Art. 187 CPM): ausentar-se o militar, sem licença, da unidade em que serve ou do lugar em que deve permanecer por mais de 8 dias (consuma-se quando se completam os 8 dias e a ausência continua; a situação dura até a captura ou a apresentação voluntária). Já o Inquérito Policial Militar (IPM — Arts. 9º a 28 CPPM) tem prazo ordinário de 20 dias se o indiciado estiver preso e 40 dias se solto. Só o prazo de 40 dias admite prorrogação, por mais 20, dada pela autoridade militar superior (art. 20, § 1º, do CPPM).',
        pontosChave: [
          'Menagem (Art. 263 CPPM): benefício cautelar militar semelhante à prisão domiciliar ou permanência em quartel sem rigor prisional, não sujeito a detração na pena se cumprida em residência ou cidade livre!',
          'Súmula 172 STJ ("abuso de autoridade por militar é da Justiça Comum") foi superada pela Lei 13.491/17 quando praticado em serviço militar.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático CPM — PM em Serviço x Homicídio Doloso contra Civil',
      cenario:
        'Policial Militar estadual em serviço de policiamento ostensivo efetua disparos dolosos injustificados que matam um civil. Outro PM, também em serviço, furta o celular de uma testemunha na viatura.',
      analisePassoAPasso: [
        '1º Caso — Homicídio doloso de civil por PM: embora praticado em serviço, a CF/88 Art. 125 § 4º e CPM Art. 9º § 1º atribuem o julgamento ao TRIBUNAL DO JÚRI (Justiça Comum). O inquérito policial militar é enviado à Justiça comum (CPPM, art. 82, § 2º).',
        '2º Caso — Furto em serviço / lugar sujeito à administração militar: é crime militar impróprio julgado pela Justiça Militar Estadual.',
      ],
      conclusaoBanca:
        'Homicídio doloso contra civil por PM vai a Júri Popular; furto praticado em serviço militar permanece na Auditoria Militar estadual.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 172 (superação legislativa pela Lei 13.491/17): Abuso de autoridade praticado por militar em serviço passa à competência da Justiça Militar.',
      'STJ Súmula 90: Compete à Justiça Estadual Militar processar e julgar o policial militar pela prática do crime militar, e à Comum pela prática do crime comum simultâneo àquele.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Um policial militar estadual em serviço comete homicídio doloso contra um civil. Qual é o órgão competente para julgá-lo?',
        opcoes: [
          'Justiça Militar Estadual (Conselho Permanente de Justiça).',
          'Tribunal do Júri (Justiça Comum).',
          'Justiça Militar da União.',
        ],
        corretaIndex: 1,
        explicacao:
          'Art. 125, § 4º da CF/88 e Art. 9º, § 1º do CPM reservam ao Tribunal do Júri o julgamento de crimes dolosos contra a vida praticados por militares dos Estados contra civis.',
      },
      {
        pergunta:
          'A Justiça Militar Estadual pode processar e julgar um cidadão civil que desacata um policial militar na rua?',
        opcoes: [
          'Sim, por conexão militar.',
          'Não, pois a Justiça Militar Estadual nunca julga civis (Art. 125, § 4º CF/88).',
          'Sim, se houver lesão corporal.',
        ],
        corretaIndex: 1,
        explicacao:
          'Ao contrário da Justiça Militar da União, a Justiça Militar Estadual julga exclusivamente militares dos Estados (PM e CBM), jamais civis.',
      },
    ],
  },

  'lep-progressao-remicao-saida': {
    secoesDoutrina: [
      {
        titulo: '1. Progressão de Regime (Art. 112 da LEP na redação de 2026 — de 1/6 a 85%)',
        conteudo:
          'O art. 112 da Lei nº 7.210/84 mudou duas vezes em 2026. A Lei nº 15.358 (publicada em 25/3/2026) aumentou os percentuais dos crimes hediondos e a Lei nº 15.402 (8/5/2026) refez a regra geral. Hoje: 1/6 da pena (regra geral, como o primário em crime sem violência); 20% (reincidente em crime sem violência); 25% (primário, com violência ou grave ameaça); 30% (reincidente, com violência ou grave ameaça); 70% (primário em crime hediondo ou equiparado); 75% (hediondo com morte, comando de organização criminosa ultraviolenta ou feminicídio, todos sem livramento condicional, e também milícia privada); 80% (reincidente em hediondo); 85% (reincidente em hediondo com morte, sem livramento condicional). Além do tempo, exigem-se boa conduta carcerária e exame criminológico (§ 1º). Direito intertemporal: os percentuais mais altos só valem para fatos a partir de 25/3/2026; para os anteriores aplicam-se 40%, 50%, 55%, 60% e 70%.',
        pontosChave: [
          'Art. 112, § 5º, da LEP: o tráfico privilegiado não é hediondo nem equiparado. O condenado progride com 1/6 da pena, ou 20% se reincidente.',
          'Súmula 534 STJ: A prática de falta grave interrompe a contagem do prazo para progressão de regime, reiniciando a contagem sobre o restante da pena (mas NÃO interrompe o prazo para livramento condicional — Súmula 441 STJ, nem para comutação/indulto — Súmula 535 STJ!).',
          'Súmula Vinculante 56 do STF: falta de vaga não autoriza manter o preso em regime mais gravoso.',
        ],
      },
      {
        titulo: '2. Remição da Pena (Art. 126 LEP) e Saída Temporária Pós-Lei 14.843/2024',
        conteudo:
          'O condenado que cumpre pena em regime fechado ou semiaberto poderá remir parte do tempo por trabalho ou estudo: (a) Trabalho: 1 dia de pena a cada 3 dias trabalhados; (b) Estudo (inclusive no regime aberto e no livramento condicional!): 1 dia de pena a cada 12 horas de frequência escolar divididas em no mínimo 3 dias. Havendo conclusão do ensino fundamental, médio ou superior durante o cumprimento da pena, o tempo remido por estudo é acrescido de 1/3! Em caso de falta grave, o juiz pode revogar até 1/3 do tempo remido (Art. 127 LEP). ATUALIZAÇÃO LEGISLATIVA CRÍTICA (Lei 14.843/2024): restringiu severamente a Saída Temporária (regime semiaberto), mantendo-a estritamente para frequência a curso profissionalizante/médio/superior (Art. 122, II LEP) e proibindo a saída para visita à família e participação em atividades de convívio social, além de vedar a saída temporária e o trabalho externo sem vigilância direta a quem cumpre pena por crime hediondo ou com violência ou grave ameaça contra pessoa (art. 122, § 2º).',
        pontosChave: [
          'Permissão de Saída (Art. 120 — diretor do presídio, COM escolta, fechado ou semiaberto): falecimento/doença grave de cônjuge, ascendente, descendente ou irmão, e tratamento médico.',
          'Saída Temporária (Art. 122 — JUIZ da execução, SEM escolta, somente semiaberto): exige 1/6 se primário ou 1/4 se reincidente.',
          'Trabalho e estudo podem ser somados na remição, se os horários forem compatíveis.',
          'Jornada normal de trabalho do preso: de 6 a 8 horas por dia (art. 33). O trabalho fora do presídio também dá direito à remição (Súmula 562 do STJ).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático Polícia Penal — Remição Mista + Falta Grave + Saída Temporária',
      cenario:
        'Preso primário no regime semiaberto trabalha 30 dias (6h/dia) e estuda 24 horas distribuídas em 6 dias, acumulando 18 dias remidos anteriores. Comete falta grave na unidade e pleiteia saída temporária para visitar a família no Natal.',
      analisePassoAPasso: [
        '1º Passo — Cálculo da Remição: 30 dias trabalho / 3 = 10 dias; 24h estudo / 12 = 2 dias → +12 dias remidos (total 30 dias — acumulação permitida!).',
        '2º Passo — Efeito da Falta Grave (Art. 127): juiz pode revogar até 1/3 dos dias remidos (máximo 10 dias neste exemplo, nunca a totalidade!).',
        '3º Passo — Saída Temporária (Lei 14.843/2024): a hipótese de visita à família foi revogada da saída temporária (Art. 122 I e III), não sendo mais deferida.',
      ],
      conclusaoBanca:
        'O preso acumula trabalho e estudo, pode perder no máximo 1/3 do tempo remido pela falta grave, e não faz jus à saída temporária para visita familiar após a Lei 14.843/2024.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 534: A prática de falta grave interrompe a contagem do prazo para progressão de regime.',
      'STJ Súmula 441: A falta grave não interrompe o prazo para obtenção de livramento condicional.',
      'STJ Súmula 562: É possível a remição de parte do tempo de execução da pena quando o condenado, em regime fechado ou semiaberto, desempenha atividade laborativa, ainda que extramuros.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Pela Lei de Execução Penal (Art. 126), qual é a proporção de estudo e de trabalho para remição da pena, respectivamente?',
        opcoes: [
          '1 dia de pena a cada 12h de estudo (mínimo 3 dias); 1 dia de pena a cada 3 dias de trabalho.',
          '1 dia de pena a cada 24h de estudo; 1 dia de pena a cada 5 dias de trabalho.',
          '1 dia de pena a cada 8h de estudo; 1 dia de pena a cada 2 dias de trabalho.',
        ],
        corretaIndex: 0,
        explicacao:
          'Art. 126, § 1º: I - 1 dia de pena a cada 12 horas de frequência escolar divididas no mínimo em 3 dias; II - 1 dia de pena a cada 3 dias de trabalho.',
      },
      {
        pergunta:
          'Quem autoriza a Permissão de Saída (Art. 120 LEP, com escolta) em caso de falecimento de genitor do preso?',
        opcoes: [
          'Exclusivamente o Juiz da Execução Penal.',
          'O Diretor do estabelecimento onde se encontra o preso.',
          'O Ministério Público.',
        ],
        corretaIndex: 1,
        explicacao:
          'Permissão de Saída (Art. 120, com escolta, em fechado/semiaberto ou provisório) é concedida pelo DIRETOR do estabelecimento; Saída Temporária (Art. 122) pelo Juiz.',
      },
    ],
  },

  'contran-918-processo-adm': {
    secoesDoutrina: [
      {
        titulo: '1. Resolução CONTRAN nº 918/2022 e Notificações de Autuação e Penalidade',
        conteudo:
          'A Resolução CONTRAN nº 918/2022 consolidou os procedimentos para expedição de notificações e aplicação de penalidades de trânsito em harmonia com os Arts. 280 a 290 do CTB (pós-Lei 14.071/20 e Lei 14.229/21). Prazos decadenciais: (1) Prazo para EXPEDIÇÃO da Notificação de Autuação (NA): no máximo 30 dias contados da data do cometimento da infração (sob pena de arquivamento e insubsistência do Auto de Infração — Art. 281, § 1º, II CTB); (2) Prazo mínimo concedido ao proprietário para Defesa Prévia e Indicação do Real Condutor Infrator (FICI): NÃO inferior a 30 dias (antes da Lei 14.071 eram 15 dias!); (3) Prazo máximo para EXPEDIÇÃO da Notificação de Penalidade (NP): 180 dias contados da data da infração (quando não há defesa ou for intempestiva) ou 360 dias contados da data da infração (quando há defesa prévia), sob pena de DECADÊNCIA. Se a autuação não foi em flagrante, o prazo conta do dia em que o órgão conheceu a infração. Na suspensão e na cassação, conta do fim do processo que deu causa à penalidade.',
        pontosChave: [
          'Advertência por Escrito (Art. 267 CTB): passou a ser OBRIGATÓRIA ("deverá ser imposta") em infração de natureza leve ou média, passível de punição com multa, caso o infrator não tenha cometido nenhuma outra infração nos últimos 12 meses!',
          'Indicação do Condutor: caso o proprietário seja Pessoa Jurídica e não indique o condutor no prazo legal, incide nova multa (NIC, art. 257, § 8º, do CTB), no valor de 2 vezes a multa originária. A regra antiga, que multiplicava pelas infrações iguais em 12 meses, saiu com a Lei 14.229/2021.',
          'O auto precisa ter tipificação, local, data e hora, placa e espécie do veículo, órgão autuador e agente ou equipamento.',
          'A assinatura do infrator não é requisito de validade: a recusa não anula o auto.',
        ],
      },
      {
        titulo: '2. Instâncias Recursais Administrativas (JARI e CETRAN / CONTRANDIFE / Colegiado)',
        conteudo:
          'Após receber a Notificação de Penalidade, o infrator pode interpor Recurso em 1ª instância à JARI no prazo mínimo de 30 dias (sem necessidade de pagamento prévio da multa!). A JARI tem 24 meses para julgar, contados do recebimento do recurso. Se não julgar nesse prazo, a pretensão punitiva prescreve (arts. 285, § 6º, e 289-A). Mantida a penalidade, cabe recurso em 2ª instância, em 30 dias da publicação ou da notificação da decisão: ao CETRAN; no DF, ao CONTRANDIFE; e, se a penalidade é de órgão da União, a um colegiado especial.',
        pontosChave: [
          'Efeito suspensivo (art. 285 do CTB): o recurso no prazo suspende a penalidade. Enquanto a instância administrativa não termina, não pode haver restrição ao licenciamento ou à transferência (art. 284, § 3º). Recurso fora do prazo é arquivado.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático Agente de Trânsito — Decadência 180 x 360 dias e Art. 267',
      cenario:
        'Condutor sem qualquer multa nos últimos 3 anos comete infração média de estacionamento proibido em 01/03/2025. Recebe Notificação de Autuação em 20/03/2025 e apresenta Defesa Prévia em 10/04/2025 pedindo arquivamento ou advertência por escrito.',
      analisePassoAPasso: [
        '1º Passo — Prazo da NA (30 dias): expedida em 19 dias → tempestiva e válida.',
        '2º Passo — Art. 267 CTB: sendo infração média e sem infrações nos últimos 12 meses, a imposição da penalidade de advertência por escrito é DEVER da autoridade.',
        '3º Passo — Prazo da NP: havendo apresentação de defesa prévia tempestiva, o órgão dispõe de até 360 dias da data da infração para expedir eventual notificação de penalidade.',
      ],
      conclusaoBanca:
        'A autoridade deve aplicar obrigatoriamente advertência por escrito e observar o prazo decadencial de 360 dias da data do fato por ter havido defesa prévia.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 312: No processo administrativo para imposição de multa de trânsito, são necessárias as notificações da autuação e da aplicação da pena decorrente da infração.',
      'CTB, art. 282, § 7º: passar dos 180 dias (sem defesa) ou 360 dias (com defesa prévia) para expedir a NP gera decadência. CTB, art. 289-A: não julgar os recursos em 24 meses gera prescrição.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é o prazo decadencial para o órgão de trânsito expedir a Notificação de Penalidade quando o infrator apresenta Defesa Prévia tempestiva (Art. 282 § 6º CTB)?',
        opcoes: [
          '180 dias da data da infração.',
          '360 dias da data da infração.',
          '5 anos da data do fato.',
        ],
        corretaIndex: 1,
        explicacao:
          'Sem defesa prévia tempestiva o prazo é de 180 dias; com defesa prévia tempestiva o prazo máximo de expedição da NP é de 360 dias contados do cometimento da infração.',
      },
      {
        pergunta:
          'Sobre a penalidade de advertência por escrito (Art. 267 do CTB atual):',
        opcoes: [
          'É faculdade discricionária exclusiva do agente de trânsito no momento da autuação.',
          'Deverá ser imposta obrigatoriamente para infração leve ou média quando o infrator não tiver cometido nenhuma outra infração nos últimos 12 meses.',
          'Aplica-se inclusive a infrações gravíssimas com fator multiplicador.',
        ],
        corretaIndex: 1,
        explicacao:
          'A Lei 14.071/20 substituiu "poderá" por "deverá", tornando vinculada e obrigatória a advertência por escrito nas infrações leves ou médias sem reincidência em 12 meses.',
      },
    ],
  },

  'tratados-dudh-pacto-san-jose': {
    secoesDoutrina: [
      {
        titulo: '1. Hierarquia dos Tratados Internacionais de Direitos Humanos e DUDH/1948',
        conteudo:
          'Após a Emenda Constitucional nº 45/2004, o Brasil adota a tese da DUPLA HIERARQUIA dos tratados de direitos humanos (RE 466.343 STF): (1) Tratados de DH aprovados em cada Casa do Congresso, em 2 turnos, por 3/5 dos votos (Art. 5º, § 3º CF) possuem status equivalente ao de EMENDA CONSTITUCIONAL (hoje 4 documentos possuem esse status: Convenção de Nova York/Pessoa com Deficiência + Protocolo Facultativo; Tratado de Marraqueche; e Convenção Interamericana contra o Racismo); (2) Tratados de DH aprovados pelo rito comum ordinário (como o Pacto de San José da Costa Rica e o Pacto Internacional sobre Direitos Civis e Políticos) possuem status SUPRALEGAL — estão abaixo da Constituição, mas acima de todas as leis ordinárias e complementares!',
        pontosChave: [
          'Declaração Universal dos Direitos Humanos (DUDH/1948): adotada como Resolução nº 217-A da Assembleia Geral da ONU em 10/12/1948 — formalmente uma recomendação, e não um tratado. Boa parte da doutrina reconhece força vinculante a ela, por expressar costume internacional.',
          'Tratados que não são de direitos humanos têm status de lei ordinária.',
          'Efeito do status supralegal do Pacto de San José: é ilícita a prisão civil do depositário infiel (Súmula Vinculante 25).',
        ],
      },
      {
        titulo: '2. Pacto de San José da Costa Rica (CADH) e Controle de Convencionalidade',
        conteudo:
          'Ratificado pelo Brasil em 1992 (Decreto 678/92), o Pacto de San José da Costa Rica estrutura o Sistema Interamericano com dois órgãos: a Comissão Interamericana de Direitos Humanos (Washington) e a Corte Interamericana de Direitos Humanos (San José — cuja jurisdição contenciosa foi reconhecida pelo Brasil em 1998). Atenção às regras mais importantes: (a) Art. 4º: proíbe o restabelecimento da pena de morte nos países que a aboliram; (b) Art. 7º, 5: audiência de custódia ("toda pessoa detida deve ser conduzida, sem demora, à presença de um juiz"); (c) Art. 7º, 7: proíbe a prisão por dívida, com a ÚNICA exceção do inadimplemento de obrigação alimentar (fundamento da Súmula Vinculante 25!).',
        pontosChave: [
          'Jurisprudência da Corte IDH: sentenças da Corte Interamericana vinculam o Estado brasileiro (ex.: Caso Gomes Lund, Caso Favela Nova Brasília).',
          'Regras de Mandela (ONU): padrão mínimo para tratamento de pessoas presas — proibição absoluta de tortura e de isolamento prolongado (mais de 15 dias consecutivos).',
          'Comissão Interamericana, em Washington: recebe petição de qualquer pessoa ou ONG e faz recomendações.',
          'Corte Interamericana, em San José: julga, e só a Comissão ou um Estado-parte pode acioná-la. As sentenças são definitivas e obrigatórias.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático PCMA/GMI — Depositário Infiel x Convenção Interamericana contra o Racismo',
      cenario:
        'Juiz decreta prisão civil de devedor fiduciário (depositário infiel) sob alegação de previsão em decreto-lei antigo. Em paralelo, prova pergunta qual é o status normativo da Convenção Interamericana contra o Racismo.',
      analisePassoAPasso: [
        '1º Passo — Depositário Infiel: o Pacto de San José (status supralegal) paralisou a eficácia infraconstitucional de qualquer prisão civil diversa de pensão alimentícia (SV 25 STF).',
        '2º Passo — Convenção contra o Racismo (Decreto 10.932/2022): aprovada pelo quórum do Art. 5º § 3º CF → status de Emenda Constitucional.',
      ],
      conclusaoBanca:
        'A prisão do depositário infiel é ilícita (SV 25) e a Convenção contra o Racismo equivale a Emenda Constitucional.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 25: É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito.',
      'STF RE 466.343: Tratados de direitos humanos não incorporados na forma do Art. 5º, § 3º da CF têm estatura supralegal.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é a hierarquia normativa do Pacto de San José da Costa Rica no ordenamento jurídico brasileiro segundo o STF?',
        opcoes: [
          'Equivalente a Emenda Constitucional.',
          'Status Supralegal (abaixo da Constituição e acima das leis).',
          'Status de Lei Ordinária Federal.',
        ],
        corretaIndex: 1,
        explicacao:
          'Como foi ratificado em 1992 (antes da EC 45/2004 e sem o rito de 3/5 em 2 turnos), possui status supralegal (RE 466.343).',
      },
      {
        pergunta:
          'A única exceção admitida pelo Pacto de San José da Costa Rica à proibição de prisão civil por dívida refere-se a:',
        opcoes: [
          'Depositário judicial infiel.',
          'Inadimplemento de obrigação alimentar.',
          'Dívidas tributárias executadas pela Fazenda Pública.',
        ],
        corretaIndex: 1,
        explicacao:
          'Art. 7º, item 7 do Pacto e SV 25 STF: somente o devedor de alimentos pode sofrer prisão civil.',
      },
    ],
  },

  'lei-maria-da-penha-desarmamento': {
    secoesDoutrina: [
      {
        titulo: '1. Lei Maria da Penha (Lei nº 11.340/2006) e as Súmulas do STJ',
        conteudo:
          'A Lei nº 11.340/2006 protege a mulher (inclusive mulher transgênero — STJ) contra violência doméstica, familiar ou em relação íntima de afeto (independentemente de coabitação — Súmula 600 STJ). O Art. 7º elenca 6 formas de violência: Física, Psicológica, Sexual, Patrimonial, Moral e Vicária (esta incluída pela Lei nº 15.384/2026: atingir filho, parente ou pessoa próxima para ferir a mulher). Decore o bloco protetivo das Súmulas do STJ: (a) Súmula 536: NÃO se aplicam suspensão condicional do processo nem transação penal (Lei 9.099/95); (b) Súmula 542: a ação penal na lesão corporal leve resultante de violência doméstica é PÚBLICA INCONDICIONADA; (c) Súmula 588: vedada substituição de pena privativa de liberdade por restritiva de direitos em crime com violência ou grave ameaça; (d) Súmula 589: é inaplicável o princípio da insignificância; (e) Art. 12-C: havendo risco atual ou iminente à vida ou à integridade física, sexual, psicológica, moral ou patrimonial da mulher (redação de 2026), o agressor será imediatamente afastado do lar pelo Juiz; pelo Delegado (quando município não for sede de comarca); ou pelo Policial (quando não for sede de comarca e não houver delegado disponível!), comunicando-se o juiz em até 24 horas; (f) Art. 12-D, de 2026: havendo risco à vida ou à integridade física ou psicológica, o agressor é submetido de imediato a monitoração eletrônica, por ordem do juiz ou, se o município não for sede de comarca, do delegado, com comunicação ao juiz em 24 horas. O policial não pode determinar essa medida.',
        pontosChave: [
          'Descumprimento de Medida Protetiva de Urgência (Art. 24-A): crime próprio com pena de reclusão de 2 a 5 anos (atualizado pela Lei 14.994/2024!), admitindo prisão em flagrante e vedada fiança pela autoridade policial — só o juiz pode conceder fiança!',
          'Retratação da representação (nos crimes condicionados, como a perseguição; a ameaça contra a mulher por razões do sexo feminino é incondicionada desde a Lei 14.994/2024): só perante o JUIZ, em audiência especialmente designada antes do recebimento da denúncia!',
          'As medidas protetivas não dependem de boletim de ocorrência, inquérito ou ação e duram enquanto houver risco (art. 19, §§ 5º e 6º).',
          'A Lei nº 15.383/2026 aumenta a pena do descumprimento de um terço até a metade se houver violação da área de exclusão ou da tornozeleira (art. 24-A, § 4º).',
        ],
      },
      {
        titulo: '2. Estatuto do Desarmamento (Lei nº 10.826/2003): Posse vs. Porte vs. Uso Restrito',
        conteudo:
          'Domine a tripartição espacial dos crimes com arma de fogo de uso permitido: (1) Posse Irregular de arma de fogo de uso permitido (Art. 12 — detenção 1 a 3 anos): manter sob sua guarda arma/munição de uso permitido NO INTERIOR da residência (ou dependência desta) ou no local de trabalho (desde que seja o titular ou responsável legal do estabelecimento); (2) Porte Ilegal de arma de fogo de uso permitido (Art. 14 — reclusão 2 a 4 anos): portar, deter, adquirir, fornecer, transportar, manter sob guarda FORA das dependências residenciais ou de trabalho; (3) Posse ou Porte de arma de uso RESTRITO ou PROIBIDO (Art. 16 — reclusão 3 a 6 anos), equiparando-se quem suprime ou altera marca ou numeração (Art. 16, § 1º, I) e quem porta arma com numeração raspada (§ 1º, IV). Com arma de uso PROIBIDO, a pena sobe para 4 a 12 anos (§ 2º). Só essa forma do art. 16 é hedionda desde o Pacote Anticrime.',
        pontosChave: [
          'STF ADI 3112: declarou inconstitucional a vedação absoluta à fiança no Art. 14 e Art. 15 e a vedação à liberdade provisória do Art. 21.',
          'Jurisprudência do STF e do STJ: arma desmuniciada NÃO afasta a tipicidade dos crimes de porte/posse (crimes de perigo abstrato); porém, arma absolutamente inapta comprovada por laudo pericial torna o fato atípico!',
          'Posse com registro vencido, em casa: mera irregularidade administrativa, segundo o STJ. Porte fora de casa com registro vencido é crime.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático PCMA/GMI — Art. 12-C LMP + Art. 24-A + Porte x Posse',
      cenario:
        'Em município sem sede de comarca e sem delegado no plantão noturno, uma PM atende ocorrência de ameaça doméstica contra mulher, com risco iminente, apreendendo uma pistola calibre .380 com numeração raspada que o agressor trazia no carro estacionado na rua.',
      analisePassoAPasso: [
        '1º Passo — Art. 12-C LMP: o Município não é sede de comarca e não há delegado disponível, então o próprio policial determina o afastamento imediato do agressor do lar e comunica o juiz em 24h.',
        '2º Passo — Arma no carro com numeração raspada: fora da residência configura porte (mas a raspagem de numeração atrai a figura equiparada mais grave do Art. 16, § 1º, IV da Lei 10.826/03).',
      ],
      conclusaoBanca:
        'Afastamento do lar válido pelo policial com comunicação em 24h ao juiz, somado à autuação pelo Art. 16, § 1º, IV da Lei 10.826/03.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 542: A ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é pública incondicionada.',
      'STJ Súmula 600: Para a configuração da violência doméstica prevista no Art. 5º da Lei 11.340/06 não se exige a coabitação entre autor e vítima.',
      'STF ADI 3112: Inconstitucional a proibição abstrata de fiança nos Arts. 14 e 15 do Estatuto do Desarmamento.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Sobre o crime de descumprimento de medida protetiva de urgência (Art. 24-A da Lei 11.340/06):',
        opcoes: [
          'Apenas a autoridade policial ou judicial podem arbitrar fiança na delegacia.',
          'Na hipótese de prisão em flagrante, apenas a autoridade judicial poderá conceder fiança.',
          'É infração de menor potencial ofensivo submetida à Lei 9.099/95.',
        ],
        corretaIndex: 1,
        explicacao:
          'Art. 24-A, § 2º: Na hipótese de prisão em flagrante, apenas a autoridade judicial poderá conceder fiança.',
      },
      {
        pergunta:
          'Manter irregularmente dentro da própria residência uma pistola de uso permitido (sem numeração raspada) configura qual crime do Estatuto do Desarmamento?',
        opcoes: [
          'Porte ilegal (Art. 14).',
          'Posse irregular de arma de fogo de uso permitido (Art. 12).',
          'Posse ou porte de uso restrito (Art. 16).',
        ],
        corretaIndex: 1,
        explicacao:
          'Dentro da residência ou local de trabalho (sendo o responsável legal) com arma de uso permitido caracteriza o Art. 12 (detenção de 1 a 3 anos).',
      },
    ],
  },
  'direito-digital-lgpd-marco-civil-iag': {
    secoesDoutrina: [
      {
        titulo: '1. Núcleo normativo de Direito digital e prova eletrônica',
        conteudo: 'A guarda de registros no Marco Civil distingue provedor de conexão e provedor de aplicação. A conexão é o acesso à rede; a aplicação é o serviço utilizado por meio dela. Operadoras guardam registros de conexão por 1 ano; provedores de aplicações guardam registros de acesso por 6 meses, em ambiente controlado e sob sigilo.',
        pontosChave: ['Identifique o instituto jurídico antes de aplicar a regra', 'Diferencie regra geral, exceção e consequência processual'],
      },
      {
        titulo: '2. Aplicação em questões Cebraspe',
        conteudo: 'Na LGPD, a ANPD exerce fiscalização e os agentes regulados devem colaborar. Recusar atendimento, não enviar dados ou enviar informações fora do prazo pode caracterizar obstrução. Em investigação criminal, inteligência artificial generativa exige controle de racionalidade porque pode produzir alucinação e reforçar viés de confirmação.',
        pontosChave: ['Leia a hipótese concreta antes de memorizar o resultado', 'Desconfie de generalizações absolutas ou automáticas'],
      },
    ],
    exemploAplicado: {
      titulo: 'Aplicação prática — Direito digital e prova eletrônica',
      cenario: 'Uma questão apresenta caso concreto do edital PCMA Delegado e mistura a regra correta com uma solução aparentemente simples, mas juridicamente indevida.',
      analisePassoAPasso: [
        'Primeiro, delimite o instituto cobrado e a fonte normativa ou jurisprudencial aplicável.',
        'Depois, confronte cada elemento do caso com os requisitos da regra, sem presumir efeito automático.',
      ],
      conclusaoBanca: 'A resposta correta é a que aplica a regra ao fato concreto, e não a que repete fórmula ampla ou automática.',
    },
    jurisprudenciaVinculada: ['Questões oficiais PCMA Delegado 2026 Cebraspe usadas como recorte de aplicação prática.'],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é a melhor estratégia inicial para resolver questão de Direito digital e prova eletrônica?',
        opcoes: ['Identificar o instituto e seus requisitos antes de escolher a alternativa', 'Escolher sempre a alternativa mais ampla', 'Presumir que todo vício produz automaticamente o mesmo efeito'],
        corretaIndex: 0,
        explicacao: 'A banca explora a aplicação precisa da regra ao caso concreto, não apenas a memorização de conceitos.',
      },
      {
        pergunta: 'Qual erro evitar nesse tema?',
        opcoes: ['Confundir regra geral com exceção ou tratá-las como equivalentes', 'Ler o enunciado completo', 'Comparar os requisitos antes de responder'],
        corretaIndex: 0,
        explicacao: 'A pegadinha típica altera um requisito ou transforma exceção em regra automática.',
      },
    ],
  },
  'responsabilidade-civil-nascituro-negocios': {
    secoesDoutrina: [
      {
        titulo: '1. Núcleo normativo de Responsabilidade civil e negócios jurídicos',
        conteudo: 'A Súmula 479 do STJ atribui às instituições financeiras responsabilidade por fortuito interno. Operação incompatível com o perfil do cliente, realizada de madrugada e sem bloqueio ou alerta, pode evidenciar falha no mecanismo antifraude.',
        pontosChave: ['Identifique o instituto jurídico antes de aplicar a regra', 'Diferencie regra geral, exceção e consequência processual'],
      },
      {
        titulo: '2. Aplicação em questões Cebraspe',
        conteudo: 'O art. 2º do Código Civil estabelece que a personalidade começa do nascimento com vida, mas protege os direitos do nascituro desde a concepção. Isso não significa personalidade plena antes do nascimento. Nos negócios jurídicos, o dolo do representante convencional gera responsabilidade solidária; o do representante legal limita-se ao proveito do representado.',
        pontosChave: ['Leia a hipótese concreta antes de memorizar o resultado', 'Desconfie de generalizações absolutas ou automáticas'],
      },
    ],
    exemploAplicado: {
      titulo: 'Aplicação prática — Responsabilidade civil e negócios jurídicos',
      cenario: 'Uma questão apresenta caso concreto do edital PCMA Delegado e mistura a regra correta com uma solução aparentemente simples, mas juridicamente indevida.',
      analisePassoAPasso: [
        'Primeiro, delimite o instituto cobrado e a fonte normativa ou jurisprudencial aplicável.',
        'Depois, confronte cada elemento do caso com os requisitos da regra, sem presumir efeito automático.',
      ],
      conclusaoBanca: 'A resposta correta é a que aplica a regra ao fato concreto, e não a que repete fórmula ampla ou automática.',
    },
    jurisprudenciaVinculada: ['Questões oficiais PCMA Delegado 2026 Cebraspe usadas como recorte de aplicação prática.'],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é a melhor estratégia inicial para resolver questão de Responsabilidade civil e negócios jurídicos?',
        opcoes: ['Identificar o instituto e seus requisitos antes de escolher a alternativa', 'Escolher sempre a alternativa mais ampla', 'Presumir que todo vício produz automaticamente o mesmo efeito'],
        corretaIndex: 0,
        explicacao: 'A banca explora a aplicação precisa da regra ao caso concreto, não apenas a memorização de conceitos.',
      },
      {
        pergunta: 'Qual erro evitar nesse tema?',
        opcoes: ['Confundir regra geral com exceção ou tratá-las como equivalentes', 'Ler o enunciado completo', 'Comparar os requisitos antes de responder'],
        corretaIndex: 0,
        explicacao: 'A pegadinha típica altera um requisito ou transforma exceção em regra automática.',
      },
    ],
  },
  'processo-civil-competencia-tutela-hc': {
    secoesDoutrina: [
      {
        titulo: '1. Núcleo normativo de Processo civil e jurisdição',
        conteudo: 'Competência territorial é relativa, sujeita a preclusão e não pode ser reconhecida de ofício. Conflito negativo entre juízos estaduais de primeiro grau do mesmo estado é julgado pelo tribunal de justiça respectivo.',
        pontosChave: ['Identifique o instituto jurídico antes de aplicar a regra', 'Diferencie regra geral, exceção e consequência processual'],
      },
      {
        titulo: '2. Aplicação em questões Cebraspe',
        conteudo: 'A tutela de urgência pode ser requerida em ação de conhecimento e até antes da citação, mas não pode ser concedida de ofício. Imóvel situado no Brasil atrai competência exclusiva da jurisdição brasileira. Habeas corpus pode ser usado contra prisão civil ilegal, como prisão por alimentos após comprovada impossibilidade de pagamento.',
        pontosChave: ['Leia a hipótese concreta antes de memorizar o resultado', 'Desconfie de generalizações absolutas ou automáticas'],
      },
    ],
    exemploAplicado: {
      titulo: 'Aplicação prática — Processo civil e jurisdição',
      cenario: 'Uma questão apresenta caso concreto do edital PCMA Delegado e mistura a regra correta com uma solução aparentemente simples, mas juridicamente indevida.',
      analisePassoAPasso: [
        'Primeiro, delimite o instituto cobrado e a fonte normativa ou jurisprudencial aplicável.',
        'Depois, confronte cada elemento do caso com os requisitos da regra, sem presumir efeito automático.',
      ],
      conclusaoBanca: 'A resposta correta é a que aplica a regra ao fato concreto, e não a que repete fórmula ampla ou automática.',
    },
    jurisprudenciaVinculada: ['Questões oficiais PCMA Delegado 2026 Cebraspe usadas como recorte de aplicação prática.'],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é a melhor estratégia inicial para resolver questão de Processo civil e jurisdição?',
        opcoes: ['Identificar o instituto e seus requisitos antes de escolher a alternativa', 'Escolher sempre a alternativa mais ampla', 'Presumir que todo vício produz automaticamente o mesmo efeito'],
        corretaIndex: 0,
        explicacao: 'A banca explora a aplicação precisa da regra ao caso concreto, não apenas a memorização de conceitos.',
      },
      {
        pergunta: 'Qual erro evitar nesse tema?',
        opcoes: ['Confundir regra geral com exceção ou tratá-las como equivalentes', 'Ler o enunciado completo', 'Comparar os requisitos antes de responder'],
        corretaIndex: 0,
        explicacao: 'A pegadinha típica altera um requisito ou transforma exceção em regra automática.',
      },
    ],
  },
  'direito-agrario-reforma-contratos-terras': {
    secoesDoutrina: [
      {
        titulo: '1. Núcleo normativo de Direito agrário e terras protegidas',
        conteudo: 'No Estatuto da Terra, a habilitação de beneficiário do PNRA observa limite de renda familiar proveniente de atividade não agrária: três salários mínimos mensais ou um salário mínimo per capita. Arrendamento rural não deve ser confundido com parceria.',
        pontosChave: ['Identifique o instituto jurídico antes de aplicar a regra', 'Diferencie regra geral, exceção e consequência processual'],
      },
      {
        titulo: '2. Aplicação em questões Cebraspe',
        conteudo: 'Arrendamento é cessão de uso e gozo mediante retribuição; parceria envolve partilha de resultados e riscos. Contratos agrários podem ser verbais ou escritos e devem preservar recursos naturais. Terras indígenas e quilombolas possuem proteção própria, incluindo marcos demarcatórios, autodeclaração e políticas preferenciais.',
        pontosChave: ['Leia a hipótese concreta antes de memorizar o resultado', 'Desconfie de generalizações absolutas ou automáticas'],
      },
    ],
    exemploAplicado: {
      titulo: 'Aplicação prática — Direito agrário e terras protegidas',
      cenario: 'Uma questão apresenta caso concreto do edital PCMA Delegado e mistura a regra correta com uma solução aparentemente simples, mas juridicamente indevida.',
      analisePassoAPasso: [
        'Primeiro, delimite o instituto cobrado e a fonte normativa ou jurisprudencial aplicável.',
        'Depois, confronte cada elemento do caso com os requisitos da regra, sem presumir efeito automático.',
      ],
      conclusaoBanca: 'A resposta correta é a que aplica a regra ao fato concreto, e não a que repete fórmula ampla ou automática.',
    },
    jurisprudenciaVinculada: ['Questões oficiais PCMA Delegado 2026 Cebraspe usadas como recorte de aplicação prática.'],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é a melhor estratégia inicial para resolver questão de Direito agrário e terras protegidas?',
        opcoes: ['Identificar o instituto e seus requisitos antes de escolher a alternativa', 'Escolher sempre a alternativa mais ampla', 'Presumir que todo vício produz automaticamente o mesmo efeito'],
        corretaIndex: 0,
        explicacao: 'A banca explora a aplicação precisa da regra ao caso concreto, não apenas a memorização de conceitos.',
      },
      {
        pergunta: 'Qual erro evitar nesse tema?',
        opcoes: ['Confundir regra geral com exceção ou tratá-las como equivalentes', 'Ler o enunciado completo', 'Comparar os requisitos antes de responder'],
        corretaIndex: 0,
        explicacao: 'A pegadinha típica altera um requisito ou transforma exceção em regra automática.',
      },
    ],
  },
  'responsabilidade-ambiental-unidades-conservacao-sancoes': {
    secoesDoutrina: [
      {
        titulo: '1. Núcleo normativo de Responsabilidade ambiental e sanções',
        conteudo: 'No processo administrativo ambiental, nulidade de intimação por edital depende de efetivo prejuízo à defesa, segundo tese repetitiva do STJ. A pretensão de executar multa ambiental prescreve em cinco anos do término do processo administrativo.',
        pontosChave: ['Identifique o instituto jurídico antes de aplicar a regra', 'Diferencie regra geral, exceção e consequência processual'],
      },
      {
        titulo: '2. Aplicação em questões Cebraspe',
        conteudo: 'A reparação de dano ambiental possui proteção reforçada, mas não deve ser confundida com a multa administrativa. Nas unidades de conservação, ingressar sem licença portando instrumentos próprios para caça ou exploração configura crime específico. A substituição de pena depende dos requisitos legais e da vedação aplicável ao crime concreto.',
        pontosChave: ['Leia a hipótese concreta antes de memorizar o resultado', 'Desconfie de generalizações absolutas ou automáticas'],
      },
    ],
    exemploAplicado: {
      titulo: 'Aplicação prática — Responsabilidade ambiental e sanções',
      cenario: 'Uma questão apresenta caso concreto do edital PCMA Delegado e mistura a regra correta com uma solução aparentemente simples, mas juridicamente indevida.',
      analisePassoAPasso: [
        'Primeiro, delimite o instituto cobrado e a fonte normativa ou jurisprudencial aplicável.',
        'Depois, confronte cada elemento do caso com os requisitos da regra, sem presumir efeito automático.',
      ],
      conclusaoBanca: 'A resposta correta é a que aplica a regra ao fato concreto, e não a que repete fórmula ampla ou automática.',
    },
    jurisprudenciaVinculada: ['Questões oficiais PCMA Delegado 2026 Cebraspe usadas como recorte de aplicação prática.'],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é a melhor estratégia inicial para resolver questão de Responsabilidade ambiental e sanções?',
        opcoes: ['Identificar o instituto e seus requisitos antes de escolher a alternativa', 'Escolher sempre a alternativa mais ampla', 'Presumir que todo vício produz automaticamente o mesmo efeito'],
        corretaIndex: 0,
        explicacao: 'A banca explora a aplicação precisa da regra ao caso concreto, não apenas a memorização de conceitos.',
      },
      {
        pergunta: 'Qual erro evitar nesse tema?',
        opcoes: ['Confundir regra geral com exceção ou tratá-las como equivalentes', 'Ler o enunciado completo', 'Comparar os requisitos antes de responder'],
        corretaIndex: 0,
        explicacao: 'A pegadinha típica altera um requisito ou transforma exceção em regra automática.',
      },
    ],
  },
};
