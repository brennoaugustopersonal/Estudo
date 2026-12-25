import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — CTB / LEGISLAÇÃO DE TRÂNSITO (8 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_CTB: Record<string, ConteudoAprofundadoTopico> = {
  'snt-competencias-municipais-art24': {
    secoesDoutrina: [
      {
        titulo: '1. Competência dos Órgãos Executivos de Trânsito dos Municípios (Art. 24 CTB)',
        conteudo:
          'O Art. 24 do CTB reúne as competências do Município no trânsito. Compete aos órgãos executivos de trânsito dos Municípios, no âmbito de sua circunscrição: (1) Planejar, projetar, regulamentar e operar o trânsito de veículos, pedestres e animais e promover a circulação, a segurança e as áreas de proteção de ciclistas; (2) Implantar, manter e operar o sistema de sinalização, dispositivos e equipamentos de controle viário; (3) Executar a FISCALIZAÇÃO DE TRÂNSITO em vias terrestres, edificações de uso público e EDIFICAÇÕES PRIVADAS DE USO COLETIVO (ex: estacionamentos de shoppings e supermercados — apenas quanto a vagas reservadas, Art. 24, VI e § 3º!); (4) Autuar e aplicar advertência por escrito, multa e medidas administrativas pelas infrações do CTB, exceto as reservadas ao Estado no Art. 22, § 2º!',
        pontosChave: [
          'CUIDADO COM A DIVISÃO MUNICÍPIO vs DETRAN: só o MUNICÍPIO autua obra ou evento sem permissão (art. 95), estacionamento e parada (arts. 181 a 183), velocidade (arts. 218 e 219), excesso de peso (art. 231, V e X) e os arts. 245, 246 e 279-A. Só o ESTADO autua os arts. 165-D, 233, 240 a 243 e 330, § 5º. O resto é concorrente, como dirigir sem CNH (art. 162), sem licenciamento (art. 230, V) ou sob efeito de álcool (art. 165).',
          'O QUE MUDOU (Lei 14.599/2023): antes, o Art. 24 falava em infrações de circulação, estacionamento, parada, peso, dimensões e lotação. Hoje o inciso VI abrange "as infrações previstas neste Código", com a exceção do Art. 22, § 2º. Os incisos VII e VIII foram revogados. O Município não depende de convênio com o DETRAN para autuar as infrações concorrentes.',
          'Expedir CNH e registrar ou licenciar veículo automotor continua com o DETRAN.',
          'O Município registra e licencia os veículos de tração animal e os de tração ou propulsão humana (art. 24, XVII). Os ciclomotores saíram dessa lista com a Lei nº 13.154/2015.',
        ],
      },
      {
        titulo: '2. Integração ao SNT, Convênios de Fiscalização e Educação para o Trânsito',
        conteudo:
          'Para exercer as competências do Art. 24, o Município deve integrar-se ao Sistema Nacional de Trânsito (Art. 333 c/c Res. CONTRAN): criar órgão executivo de trânsito, JARI própria e cumprir requisitos técnicos perante o CETRAN e SENATRAN. Compete ainda ao órgão municipal implantar as medidas da Política Nacional de Trânsito, arrecadar valores de estada/remoção e multas de sua competência, registrar e licenciar, na forma da legislação, veículos de tração e propulsão humana e de tração animal, e manter escolas públicas de trânsito.',
        pontosChave: [
          'Vagas especiais em shopping/supermercado (edificação privada de uso coletivo): o agente municipal TEM competência legal para entrar e autuar quem estacionar sem credencial em vaga de idoso ou pessoa com deficiência!',
          'Bicicletas: promover a circulação, a segurança e as áreas de proteção de ciclistas é competência municipal (Art. 24, II).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso prático: estacionamento de shopping e divisão com o DETRAN',
      cenario:
        'Agente municipal de trânsito entra no estacionamento privado aberto ao público de um shopping center e autua motorista que estacionou sem credencial na vaga reservada a idoso; em seguida, o motorista alega nulidade por ser área privada.',
      analisePassoAPasso: [
        '1º — Art. 24, VI do CTB: compete expressamente ao órgão municipal fiscalizar e autuar infrações de uso das vagas reservadas (idoso/PCD) mesmo em EDIFICAÇÕES PRIVADAS DE USO COLETIVO!',
        '2º — A autuação é inteiramente legal e válida (infração gravíssima — Art. 181, XX CTB).',
      ],
      conclusaoBanca: 'Agente municipal pode autuar uso irregular de vaga reservada em estacionamento privado de uso coletivo.',
    },
    jurisprudenciaVinculada: [
      'CTB Art. 24, VI e Art. 2º Parágrafo Único: Equiparam-se a vias terrestres as praias abertas à circulação pública, vias internas de condomínios fechados e vias/estacionamentos de estabelecimentos privados de uso coletivo (nestes últimos, quanto às vagas reservadas!).',
      'STF Tema 472 (RE 658.570): Guardas municipais também podem exercer fiscalização de trânsito municipal.',
    ],
    mnemonicos: [
      {
        sigla: 'ART. 24 MUNICÍPIO = Circulação · Estacionamento · Parada · Vagas em Shopping · Peso/Lotação',
        significado: 'Núcleo histórico de atuação originária do Agente Municipal de Trânsito',
        aplicacao: 'Lembre-se que registro e expedição de CNH/CRLV são do DETRAN (Art. 22), nunca do Município.',
      },
    ],
    dicasProva: [
      'Em vias internas de CONDOMÍNIOS constituídos por unidades autônomas, aplicam-se integralmente o CTB e a sinalização regulamentada pelo órgão municipal (Art. 2º § único)!',
      'O agente municipal NÃO expede CNH nem CRLV — a expedição desses documentos compete ao DETRAN Estadual (órgão executivo de trânsito dos Estados e DF — Art. 22 CTB) sob coordenação da SENATRAN.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O órgão executivo de trânsito municipal tem competência expressa para autuar infrações em vagas reservadas para idosos e PCDs em estacionamentos privados de uso coletivo (shoppings/mercados).',
        pegadinha: 'Afirmar que o agente de trânsito municipal jamais pode atuar dentro de estacionamento de shopping center por ser propriedade privada.',
      },
      {
        certo: 'Compete aos Estados e ao DF (DETRAN) vistoriar, registrar e emplacar veículos e emitir CNH.',
        pegadinha: 'Atribuir ao órgão municipal a competência de emitir Carteira Nacional de Habilitação (CNH) ou registrar transferência de propriedade.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos do Art. 24, VI do CTB, a atuação do órgão executivo de trânsito municipal dentro de estacionamento de shopping center privado (uso coletivo) destina-se à fiscalização:',
        opcoes: [
          'Exclusivamente das vagas reservadas às pessoas com deficiência ou idosos.',
          'De qualquer infração administrativa de licenciamento vencido ou falta de retrovisor.',
          'É totalmente proibida pela Constituição por violar a propriedade privada.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 24, VI c/c Art. 2º parágrafo único: nos estabelecimentos privados de uso coletivo, a fiscalização municipal incide sobre o uso das vagas reservadas.',
      },
      {
        pergunta: 'Qual entidade do SNT possui competência privativa para emitir a CNH e registrar/emplacar veículos automotores (Art. 22 CTB)?',
        opcoes: [
          'Os órgãos executivos de trânsito dos Estados e do Distrito Federal (DETRANs).',
          'Os órgãos executivos de trânsito dos Municípios.',
          'A Polícia Rodoviária Federal.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 22 CTB: registro, licenciamento de veículos e emissão da CNH competem ao DETRAN estadual/distrital.',
      },
    ],
  },

  'normas-circulacao-conduta-ctb': {
    secoesDoutrina: [
      {
        titulo: '1. Regras Gerais de Circulação, Cruzamentos (Preferência) & Faixas (Arts. 26 a 40 CTB)',
        conteudo:
          'Art. 29 CTB: A circulação far-se-á pelo LADO DIREITO da via, admitidas as exceções devidamente sinalizadas. Regras de PREFERÊNCIA em cruzamentos NÃO SINALIZADOS (Art. 29, III — ORDEM RIGOROSA!): (1º) Veículo que circular por RODOVIA tem preferência sobre os demais; (2º) ROTATÓRIA: tem preferência o veículo que JÁ ESTIVER CIRCULANDO POR ELA; (3º) Nos DEMAIS CASOS: tem preferência o veículo que VIER PELA DIREITA DO CONDUTOR!',
        pontosChave: [
          'CUIDADO COM O CARRO DE TRILHO (BONDE/VLT — Art. 29, XII): Os veículos que se deslocam sobre trilhos terão preferência de passagem sobre os demais, respeitadas as normas de circulação!',
          'Veículos de Emergência (Art. 29, VII): ambulâncias, bombeiros, polícia e fiscalização têm LIVRE CIRCULAÇÃO, ESTACIONAMENTO E PARADA em serviço de urgência, de policiamento ostensivo ou de preservação da ordem pública. Fora dessas situações, o giroflex ligado não dá prioridade nenhuma!',
          'Distância lateral ao ultrapassar CICLISTA (Art. 201 CTB): MÍNIMO DE 1,50 METRO (infração média!) e reduzir a velocidade de forma compatível com a segurança ao passar por ciclista (Art. 220 XIII — infração gravíssima!).',
          'Veículo de emergência: a livre circulação e a parada exigem alarme sonoro e iluminação intermitente (art. 29, VII, "e"); o livre estacionamento exige só a iluminação (alínea "f").',
        ],
      },
      {
        titulo: '2. Conversões, Retornos, Iluminação (Lei 14.071/20) e Ordem de Responsabilidade Viária',
        conteudo:
          'Conversão à DIREITA (Art. 38): aproxima-se o máximo possível do bordo direito. Conversão à ESQUERDA (Art. 37 e 38): em via de MÃO ÚNICA, aproxima-se do bordo ESQUERDO; em via de MÃO DUPLA, aproxima-se da linha divisória da pista; em RODOVIA (via com acostamento sem sinal específico), o condutor deve aguardar no ACOSTAMENTO À DIREITA antes de cruzar a pista! Regra do Farol Baixo de Dia (Art. 40 — atualizado pela Lei 14.071/20): obrigatório manter acesos os faróis baixos durante o dia em TÚNEIS, sob chuva/neblina/cerração, E em RODOVIAS DE PISTA SIMPLES situadas fora dos perímetros urbanos — SALVO se o veículo possuir DRL (Luz de Rodagem Diurna)!',
        pontosChave: [
          'Ordem decrescente de responsabilidade pela segurança (Art. 29 § 2º): Veículos de MAIOR porte sempre serão responsáveis pela segurança dos de MENOR porte; os MOTORIZADOS pelos NÃO MOTORIZADOS; e TODOS juntos pela incolumidade dos PEDESTRES!',
          'Motocicletas, motonetas e ciclomotores: farol baixo aceso de dia e à noite, em qualquer via (Art. 40, § 1º). O descumprimento é infração do art. 250, I, "d"; o antigo art. 244, IV, foi revogado pela Lei 14.071/2020.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos CTB — Cruzamento sem Sinalização, Farol na Rodovia & Aproximação à Esquerda',
      cenario:
        'Em cruzamento urbano sem placa nem semáforo, carro A entra numa rotatória onde carro B já circulava dentro dela; na sequência, carro C sem luz de rodagem diurna (DRL) trafega às 14h sob sol forte numa rodovia de pista DUPLA fora da área urbana com faróis apagados.',
      analisePassoAPasso: [
        '1º — Na rotatória não sinalizada (Art. 29, III, "b"), a preferência absoluta é de B, que já circulava por ela.',
        '2º — Pela Lei 14.071/20 (Art. 40, § 2º, CTB), a obrigatoriedade do farol baixo de dia sob sol aplica-se às rodovias de PISTA SIMPLES fora de perímetro urbano (em pista dupla sem neblina/chuva/túnel, não há infração!).',
      ],
      conclusaoBanca: 'Rotatória dá preferência a quem nela já circula; farol baixo de dia em sol claro só é exigido em rodovia de pista simples (para veículos sem DRL).',
    },
    jurisprudenciaVinculada: [
      'CTB Art. 29, III: Ordem de preferência em interseção não sinalizada — Rodovia > Rotatória > Direita do condutor.',
      'CTB Art. 40, I, "b", e § 2º (Lei 14.071/2020): farol baixo durante o dia em túneis, sob chuva ou neblina e em rodovias de PISTA SIMPLES fora de área urbana (para carros sem DRL).',
    ],
    mnemonicos: [
      {
        sigla: 'CRUZAMENTO SEM SINAL = RO-RO-DI (Rodovia · Rotatória · Direita)',
        significado: 'Ordem exata de preferência do Art. 29, III do CTB',
        aplicacao: 'Quem vem pela direita só tem preferência nos demais casos (fora de rodovia e rotatória!).',
      },
      {
        sigla: 'ULTRAPASSAR CICLISTA = 1,50m (Média) · NÃO REDUZIR = Gravíssima',
        significado: 'Arts. 201 vs 220, XIII do CTB',
        aplicacao: 'Cuidado para não confundir as duas infrações distintas envolvendo ciclistas!',
      },
    ],
    dicasProva: [
      'A iluminação de placa traseira e lanternas de posição são obrigatórias à noite e sob chuva/neblina; já o PISCA-ALERTA só pode ser usado em imobilizações/emergências ou quando a regulamentação da via exigir (NUNCA trafegar com pisca-alerta ligado sob chuva na rodovia!).',
      'Transporte de criança (< 10 anos que não atingiu 1,45m de altura): obrigatoriamente no banco traseiro com dispositivo de retenção adequado (bebê-conforto / cadeirinha / assento de elevação — Art. 64 CTB pós-Lei 14.071/20!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Após a Lei nº 14.071/2020, o uso do farol baixo durante o dia em tempo claro é exigido apenas em rodovias de pista simples fora de perímetros urbanos (se o carro não tiver DRL) e em túneis.',
        pegadinha: 'Afirmar que qualquer motorista sem DRL leva multa por trafegar de dia com farol apagado em rodovia de pista dupla sob sol claro.',
      },
      {
        certo: 'Para virar à esquerda em uma rodovia sem sinalização local de retorno, o condutor deve parar no acostamento à direita e aguardar o momento seguro de cruzar a pista.',
        pegadinha: 'Dizer que em rodovia sem semáforo o condutor deve parar próximo à linha divisória central aguardando brecha para virar à esquerda.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em um cruzamento não sinalizado entre duas vias urbanas comuns (sem ser rodovia ou rotatória), terá preferência de passagem o veículo que:',
        opcoes: ['Vier pela direita do condutor.', 'Vier pela esquerda do condutor.', 'Tiver maior porte ou maior velocidade.'],
        corretaIndex: 0,
        explicacao: 'Art. 29, III, "c" CTB: nos demais casos, preferência de quem vier pela direita do condutor.',
      },
      {
        pergunta: 'De acordo com o Art. 64 do CTB (alterado pela Lei nº 14.071/20), crianças com idade inferior a 10 anos devem ser transportadas nos bancos traseiros com dispositivo de retenção salvo se:',
        opcoes: [
          'Já tiverem atingido 1,45m de altura.',
          'Pesarem mais de 25 kg independentemente da altura.',
          'Estiverem acompanhadas pelos avós no banco dianteiro.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 64 CTB: menores de 10 anos QUE NÃO TENHAM ATINGIDO 1,45m de altura vão no banco traseiro em dispositivo adequado.',
      },
    ],
  },

  'sinalizacao-transito-ordem-prevalencia': {
    secoesDoutrina: [
      {
        titulo: '1. Ordem de Prevalência da Sinalização de Trânsito (Art. 89 CTB)',
        conteudo:
          'Pelo Art. 89 do CTB, a sinalização terá a seguinte ORDEM DE PREVALÊNCIA HIERÁRQUICA (do comando mais forte para o mais fraco): (1º — TOPO ABSOLUTO) As ORDENS DO AGENTE DE TRÂNSITO sobre as normas de circulação e outros sinais (ex: se o semáforo está vermelho, mas o agente manda seguir = SIGA!); (2º) As indicações do SEMÁFORO sobre os demais sinais; (3º) As indicações dos SINAIS (placas verticais e horizontais) sobre as demais normas de trânsito; (4º) As NORMAS GERAIS DE TRÂNSITO!',
        pontosChave: [
          'Gestos do Agente (Anexo II CTB / Res. 973): Um silvo BREVE = SIGA!; Dois silvos BREVES = PARE!; Um silvo LONGO = DIMINUA A MARCHA! (Atenção: não existem três silvos no Anexo II do CTB!)',
          'Sinais sonoros e gestos do agente: Braço levantado verticalmente com palma para frente = ORDEM DE PARADA OBRIGATÓRIA para todos os veículos!',
          'Não se aplica sanção por falta de observância à sinalização quando ela for insuficiente ou incorreta (CTB, art. 90).',
        ],
      },
      {
        titulo: '2. Classificação da Sinalização (Art. 87 CTB) e Cores das Placas/Marcas',
        conteudo:
          'São 6 espécies de sinais de trânsito (Art. 87 CTB): Verticais, Horizontais, Dispositivos de Sinalização Auxiliar, Luminosos, Sonoros e Gestos (do agente de trânsito e do condutor!). Sinalização Vertical divide-se em: (1) REGULAMENTAÇÃO (formato circular em regra; EXCEÇÕES de formato: R-1 PARE = octogonal de 8 lados; R-2 DÊ A PREFERÊNCIA = triangular invertido com vértice para baixo! Cores: vermelha, preta e branca — desrespeito = INFRAÇÃO DE TRÂNSITO!); (2) ADVERTÊNCIA (formato quadrado inclinado / losango em regra; fundo AMARELO, símbolo preto — alerta perigos na via; EXCEÇÕES: Cruz de Santo André e Sentido Único/Duplo têm formatos próprios!); (3) INDICAÇÃO (formatos variados, cores azul/verde/branca/marrom para atrativos turísticos/educação!).',
        pontosChave: [
          'Cores da Sinalização Horizontal (marcas no asfalto): AMARELA = fluxos de sentidos OPOSTOS, proibição de estacionar/parar e espaço proibido; BRANCA = fluxos de MESMO sentido, faixas de pedestres e delimitação de estacionamento permitido; AZUL = símbolo das vagas de pessoas com deficiência; VERMELHA = ciclovias/ciclofaixas e símbolos hospitalares!',
          'Proibição de sinalização não prevista (Art. 80 § 2º e Art. 88): Nenhuma via pavimentada poderá ser entregue após sua construção/reabertura sem estar devidamente sinalizada; sinalização insuficiente/incorreta IMPEDE aplicação de sanções por sua inobservância (Art. 90 CTB)!',
          'Apito: um silvo breve manda seguir; dois silvos breves mandam parar; um silvo longo manda diminuir a marcha.',
          'Placas de indicação: azul para serviços e identificação, verde para orientação e destino, branca para mensagens educativas.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos de Prova — Prevalência Art. 89, Silvos de Apito e R-1/R-2',
      cenario:
        'Em cruzamento movimentado, o semáforo exibe luz VERMELHA, a placa vertical indica velocidade de 60 km/h, mas o agente de trânsito emite DOIS silvos breves de apito com braço estendido e palma voltada à pista.',
      analisePassoAPasso: [
        '1º — Pela ordem do Art. 89, as ordens do agente prevalecem sobre o semáforo, placas e normas gerais.',
        '2º — Dois silvos BREVES do agente significam PARE! (Um breve = Siga; Um longo = Diminua a marcha).',
      ],
      conclusaoBanca: 'Ordem do agente está no topo da hierarquia do Art. 89; 2 silvos breves = PARE.',
    },
    jurisprudenciaVinculada: [
      'CTB Art. 89: Ordem de prevalência — Agente > Semáforo > Demais Sinais > Normas Gerais.',
      'CTB Art. 90: Não serão aplicadas as sanções previstas neste Código por inobservância à sinalização quando esta for insuficiente ou incorreta.',
    ],
    mnemonicos: [
      {
        sigla: 'AGENTE > SEMÁFORO > PLACAS > NORMAS (Art. 89)',
        significado: 'Pirâmide de prevalência da sinalização viária',
        aplicacao: 'Use o macete "A-S-P-N" para lembrar a precedência.',
      },
      {
        sigla: 'SILVOS: 1 BREVE = Siga · 2 BREVES = Pare · 1 LONGO = Diminua',
        significado: 'Sinais sonoros do Anexo II / Resolução CONTRAN 973',
        aplicacao: 'Quanto mais breves (2 breves = pare), maior a urgência de imobilização!',
      },
    ],
    dicasProva: [
      'Linha longitudinal CONTÍNUA AMARELA = fluxos opostos com PROIBIÇÃO de ultrapassar nos dois sentidos; SECCIONADA = permite ultrapassar; DUPLA (uma contínua + uma seccionada) = permite ultrapassar APENAS para quem está do lado da linha SECCIONADA!',
      'Placas de ATRAÇÃO TURÍSTICA têm fundo MARROM; placas EDUCATIVAS têm fundo BRANCO com letras pretas!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A placa R-1 (Parada Obrigatória - PARE) tem formato octogonal e a R-2 (Dê a Preferência) tem formato triangular, sendo exceções à forma circular das placas de regulamentação.',
        pegadinha: 'Afirmar que todas as placas de regulamentação possuem formato obrigatoriamente circular sem exceções.',
      },
      {
        certo: 'Na ausência ou deficiência comprovada de sinalização regulamentadora em determinada via, não se aplicam as penalidades por sua inobservância (Art. 90 CTB).',
        pegadinha: 'Dizer que o motorista deve presumir os limites de estacionamento proibido mesmo onde a pintura do meio-fio e placas estejam apagadas ou ausentes.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo o Art. 89 do CTB, havendo contradição entre a indicação luminosa verde do semáforo e a ordem de parada dada pelo Agente de Trânsito, o condutor deve:',
        opcoes: [
          'Obedecer à ordem do Agente de Trânsito, que prevalece sobre o semáforo.',
          'Obedecer ao semáforo verde, pois o dispositivo luminoso automatizado prevalece.',
          'Seguir pela norma geral de preferência à direita ignorando ambos.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 89, I CTB: as ordens do agente de trânsito prevalecem sobre as normas de circulação e outros sinais (inclusive semáforos).',
      },
      {
        pergunta: 'No código de sinais sonoros emitido pelo agente de trânsito com apito, UM SILVO LONGO significa:',
        opcoes: ['Diminuir a marcha.', 'Parar imediatamente.', 'Seguir em frente.'],
        corretaIndex: 0,
        explicacao: '1 breve = Siga; 2 breves = Pare; 1 longo = Diminua a marcha.',
      },
    ],
  },

  'habilitacao-pontuacao-processo-administrativo': {
    secoesDoutrina: [
      {
        titulo: '1. Categorias de Habilitação (Arts. 143 a 148) & Renovação da CNH (Lei 14.071/20)',
        conteudo:
          'Categorias da CNH: A (2 ou 3 rodas, com ou sem carro lateral); B (4+ rodas até 3.500 kg PBT e até 8 lugares excluído o motorista — também inclui MOTOR-HOME até 6.000 kg e <= 8 passageiros!); C (transporte de CARGA > 3.500 kg PBT — exige mínimo 1 ano na B!); D (transporte de PASSAGEIROS > 8 lugares excluído o motorista — exige >= 21 anos + 2 anos na B OU 1 ano na C!); E (combinação de veículos em que a unidade acoplada/reboque tenha >= 6.000 kg PBT ou > 8 lugares ou trailer/articulado — exige >= 21 anos + 1 ano na C, conforme o art. 145, II, "b"! Atenção: NÃO exige passar pela D para ir para a E!).',
        pontosChave: [
          'VALIDADE DA CNH (Art. 147 § 2º — Lei 14.071/20): (a) ATÉ 10 ANOS para condutores com idade INFERIOR A 50 ANOS; (b) ATÉ 5 ANOS para idade IGUAL OU SUPERIOR A 50 e INFERIOR A 70 ANOS; (c) ATÉ 3 ANOS para idade IGUAL OU SUPERIOR A 70 ANOS! (Atenção: não tem mais validade automática de 5 anos para todo mundo — mudou para 10 / 5 / 3!).',
          'Permissão Para Dirigir (PPD — 1 ano): NÃO se confere CNH definitiva se o permissionário cometer nos 12 meses 1 infração GRAVE, 1 GRAVÍSSIMA ou FOR REINCIDENTE em infrações MÉDIAS (pode cometer quantas LEVES quiser e até UMA média sem perder a PPD!).',
          'Exame toxicológico (art. 148-A): C, D e E fazem na obtenção, na renovação e a cada 2 anos e 6 meses, até os 70 anos. Desde a Lei nº 15.153/2025, a primeira habilitação de A e B também exige (§ 10). Dirigir sem o exame é gravíssima, com multa (5x); na reincidência em 12 meses, multa (10x) e suspensão (art. 165-B). Resultado positivo no exame periódico suspende o direito de dirigir por 3 meses (art. 148-A, § 5º).',
          'Para mudar para C, D ou E, o condutor não pode ter cometido mais de uma infração gravíssima nos últimos 12 meses (art. 145, III). A idade mínima é de 21 anos para D e E.',
        ],
      },
      {
        titulo: 'Novo Teto Escalonado de Pontos (Art. 261, I, Lei 14.071/2020) e EAR',
        conteudo: 'A antiga regra fixa de 20 pontos foi substituída pelo sistema escalonado 20 / 30 / 40 pontos nos últimos 12 meses: (a) 20 pontos, se houver 2 ou mais infrações gravíssimas; (b) 30 pontos, se houver 1 infração gravíssima; (c) 40 pontos, se NÃO houver nenhuma infração gravíssima. REGRA ESPECIAL PARA MOTORISTA PROFISSIONAL (com observação EAR — Exerce Atividade Remunerada, independentemente da categoria A, B, C, D ou E!): o limite é sempre de 40 pontos, mesmo que contenha infrações gravíssimas, e ele pode fazer curso preventivo de reciclagem ao atingir 30 pontos (no período de 12 meses)! Infrações autossuspensivas (ex.: dirigir embriagado, velocidade >50% acima do limite, disputar racha) suspendem o direito de dirigir independentemente da soma de pontos.',
        pontosChave: [
          'Regra 20 / 30 / 40 pontos (em 12 meses): depende da quantidade de infrações GRAVÍSSIMAS (2+ / 1 / 0).',
          'Condutor com EAR: teto fixo de 40 pontos (independente de gravíssimas!) + reciclagem preventiva com 30 pontos.',
          'Validade da CNH (Lei 14.071/2020): 10 anos (<50 anos) | 5 anos (50 a 69 anos) | 3 anos (≥70 anos).',
          'Pontuação das infrações (Art. 259): Gravíssima = 7 pts; Grave = 5 pts; Média = 4 pts; Leve = 3 pts! ATENÇÃO: Infrações autossuspensivas (como Art. 165 álcool, Art. 218 III velocidade >50% ou Art. 244 I moto sem capacete) suspendem DIRETAMENTE o direito de dirigir e NÃO computam pontos no prontuário para a soma dos 20/30/40 (Art. 259 § 4º — não há bis in idem)!',
          'Notificação da Autuação (NA — Art. 281, § 1º, II, CTB): deve ser expedida no prazo máximo de 30 DIAS da data do cometimento da infração (sob pena de ARQUIVAMENTO do auto de infração!); Defesa Prévia >= 30 dias da notificação; Notificação da Penalidade (NP): deve ser expedida em até 180 DIAS (ou 360 dias se apresentou defesa prévia) sob pena de DECADÊNCIA do direito de aplicar a penalidade (Art. 282 § 6º CTB)!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos CTB Pós-Lei 14.071/20 — Pontuação 20/30/40, PPD e Decadência de 180/360 Dias',
      cenario:
        'Motorista sem EAR acumula no período de 12 meses: 1 infração gravíssima (7 pts), 4 graves (20 pts) e 1 média (4 pts) = 31 pontos no total; em paralelo, outro motorista com PPD comete 2 infrações leves e 1 infração média em 12 meses.',
      analisePassoAPasso: [
        '1º — Com 1 infração gravíssima na conta (sem EAR), o teto suspensivo do Art. 261 é de 30 PONTOS! Como somou 31 pontos, sofrerá instauração de processo de suspensão do direito de dirigir (6 a 12 meses; 8 a 24 se reincidente!).',
        '2º — Com PPD, cometer 2 leves e APENAS 1 média NÃO impede a obtenção da CNH definitiva (só perde a PPD com 1 gravíssima, 1 grave ou REINCIDÊNCIA em média!).',
      ],
      conclusaoBanca: 'Teto 30 pontos com 1 gravíssima; PPD tolera até 1 infração média + leves.',
    },
    jurisprudenciaVinculada: [
      'CTB Art. 261 (Lei 14.071/20): Limites de 20, 30 e 40 pontos (40 pontos fixos para condutor com EAR).',
      'CTB Art. 282 § 6º: Prazos decadenciais de 180 dias (sem defesa prévia) ou 360 dias (com defesa prévia) para expedição da notificação de penalidade.',
      'CTB Art. 267: Advertência por escrito deve ser imposta OBRIGATORIAMENTE nas infrações leves ou médias se o infrator não tiver cometido nenhuma outra infração nos últimos 12 meses (deixou de ser faculdade da autoridade!).',
    ],
    mnemonicos: [
      {
        sigla: 'CNH VALIDADE: < 50 anos = 10a · 50 a 69 = 5a · >= 70 = 3a',
        significado: 'Art. 147 § 2º do CTB após Lei 14.071/20',
        aplicacao: 'Idade exata de 50 entra na faixa dos 5 anos; 70 anos entra na faixa dos 3 anos!',
      },
      {
        sigla: 'PONTUAÇÃO: 20 (2+ Gvss) · 30 (1 Gvss) · 40 (0 Gvss ou EAR)',
        significado: 'Escala de suspensão por pontos do Art. 261 CTB',
        aplicacao: 'Infração gravíssima autossuspensiva NÃO soma esses pontos na conta dos 20/30/40.',
      },
    ],
    dicasProva: [
      'Indicação de Real Infrator (FICI — Art. 257 § 7º): prazo de 30 DIAS contados da notificação da autuação (antes eram 15 dias — mudou para 30 dias na Lei 14.071/20!).',
      'Advertência por escrito (Art. 267): DEVERÁ (obrigatória!) ser aplicada pela autoridade para infração LEVE ou MÉDIA quando o condutor não tiver cometido NENHUMA infração nos últimos 12 meses!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Condutor com EAR (Exerce Atividade Remunerada) na CNH só tem a CNH suspensa por pontos ao atingir 40 pontos em 12 meses, mesmo tendo cometido 2 ou mais infrações gravíssimas.',
        pegadinha: 'Aplicar o limite de 20 pontos a taxista ou motorista de aplicativo com EAR cadastrado na CNH.',
      },
      {
        certo: 'Para obter a categoria E, exige-se no mínimo 1 ano na categoria C, além da idade mínima de 21 anos (art. 145, I e II, "b", do CTB).',
        pegadinha: 'Afirmar que é obrigatório possuir a categoria D para poder tirar a categoria E.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para o condutor que NÃO exerce atividade remunerada e acumula exatamente 1 infração gravíssima nos últimos 12 meses, a suspensão por pontos será instaurada ao atingir:',
        opcoes: ['30 pontos.', '20 pontos.', '40 pontos.'],
        corretaIndex: 0,
        explicacao: 'Art. 261, I, "b" CTB: 30 pontos caso conste 1 infração gravíssima na pontuação.',
      },
      {
        pergunta: 'Se um condutor com Permissão Para Dirigir (PPD) cometer 1 infração média e 2 infrações leves durante os 12 meses da permissão:',
        opcoes: [
          'Terá direito à CNH definitiva normalmente.',
          'Perderá a PPD e deverá reiniciar todo o processo de habilitação.',
          'Ficará impedido de renovar por 2 anos.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 148 § 3º CTB: a CNH definitiva só é negada se cometer grave, gravíssima ou for REINCIDENTE em média.',
      },
    ],
  },

  'ctb-snt-competencias-detalhadas': {
    secoesDoutrina: [
      {
        titulo: '1. Estrutura Completa do Sistema Nacional de Trânsito — SNT (Arts. 5º a 25 CTB)',
        conteudo:
          'Órgãos componentes do SNT (Art. 7º): (1) NORMATIVOS / CONSULTIVOS: CONTRAN (Conselho Nacional de Trânsito — órgão MÁXIMO normativo e consultivo da União, coordenador do Sistema!); CETRAN (Conselhos Estaduais) e CONTRANDIFE (DF); (2) EXECUTIVO MÁXIMO DA UNIÃO: SENATRAN (antigo DENATRAN — cuida do RENACH, RENAVAM, RENAEST, RENAINF e coordena execução nacional!); (3) EXECUTIVOS RODOVIÁRIOS: DNIT (União), DERs (Estados/DF) e órgãos rodoviários municipais; (4) EXECUTIVOS DE TRÂNSITO: DETRANs (Estados/DF) e órgãos municipais de trânsito; (5) FISCALIZAÇÃO OSTENSIVA: PRF (rodovias e estradas FEDERAIS!) e PMs (mediante convênio com órgãos executivos como agente da autoridade!); (6) RECURSAIS DE 1ª INSTÂNCIA: JARIs (Juntas Administrativas de Recursos de Infrações)!',
        pontosChave: [
          'ATENÇÃO À NOMENCLATURA ATUALIZADA: O antigo DENATRAN agora se chama SENATRAN (Secretaria Nacional de Trânsito)! O dirigente da SENATRAN atua como Secretário-Executivo do CONTRAN (art. 10, § 5º).',
          'JARI NÃO julga recurso de 2ª instância! A JARI funciona junto a cada órgão executivo para julgar em 1ª INSTÂNCIA os recursos contra penalidades impostas pelo respectivo órgão; da decisão da JARI cabe recurso em 2ª INSTÂNCIA para o CETRAN/CONTRANDIFE ou, se a multa for de órgão da União, para um colegiado especial (art. 289, I)!',
        ],
      },
      {
        titulo: '2. Competência da PRF (Art. 20 CTB) vs DNIT (Art. 21) vs PM (Art. 23) e Multas de Trânsito',
        conteudo:
          'Polícia Rodoviária Federal (Art. 20 CTB): realizar o patrulhamento OSTENSIVO, executando operações relacionadas com a segurança pública (Art. 144 § 2º CF) com o objetivo de preservar a ordem, incolumidade das pessoas, patrimônio da União e de terceiros; aplicar e arrecadar as multas impostas por infrações de trânsito nas RODOVIAS E ESTRADAS FEDERAIS (incluindo excesso de peso/dimensões em conjunto/concorrência com DNIT!); realizar perícias, levantamentos de locais de sinistros e testes de alcoolemia/substâncias psicoativas! Já o DNIT (órgão executivo rodoviário da União — Art. 21) foca na sinalização, engenharia viária, balanças e controle técnico/obras das rodovias federais!',
        pontosChave: [
          'Fundo Nacional de Segurança e Educação de Trânsito — FUNSET (Art. 320 § 1º CTB): 5% do valor de TODAS as multas de trânsito arrecadadas no país são depositados na conta do FUNSET (o restante é aplicado EXCLUSIVAMENTE em sinalização, engenharia de tráfego e de campo, policiamento, fiscalização, renovação de frota, educação de trânsito e habilitação de baixa renda!).',
          'Polícia Militar (Art. 23 CTB): executa a fiscalização de trânsito quando e conforme CONVÊNIO firmado, como agente do órgão ou entidade executivos de trânsito ou executivos rodoviários, concomitantemente com os demais agentes credenciados (atenção: PM não aplica penalidade nem tem JARI própria!).',
          'A PRF atua também em rodovias federais concedidas à iniciativa privada.',
          'O DNIT administra a via, concede a autorização especial de trânsito (AET) e também autua, por exemplo com balança e radar fixo.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos SNT — Recurso da JARI, 5% do FUNSET & Convênio da PM',
      cenario:
        'Multado pela PRF por excesso de velocidade na BR-010 em Imperatriz, condutor tem seu recurso indeferido pela JARI da PRF e recorre ao CETRAN do Maranhão.',
      analisePassoAPasso: [
        '1º — Recurso contra penalidade aplicada por órgão FEDERAL (PRF ou DNIT) julgado pela JARI NÃO vai para o CETRAN Estadual! Em infrações de órgãos da UNIÃO (PRF/DNIT), a 2ª instância administrativa é um colegiado especial, formado por membros das próprias JARIs (Art. 289, I, CTB). Desde a Lei 14.071/2020, o CONTRAN não julga mais esses recursos!',
        '2º — CETRAN julga apenas recursos em 2ª instância de infrações aplicadas por órgãos ESTADUAIS (DETRAN/DER) ou MUNICIPAIS!',
      ],
      conclusaoBanca: 'Órgão federal (PRF/DNIT) → JARI → colegiado especial (Art. 289, I); Órgão estadual/municipal → JARI → CETRAN (Art. 289, II).',
    },
    jurisprudenciaVinculada: [
      'CTB Art. 288 e Art. 289: JARI é 1ª instância recursal; CETRAN é 2ª instância para órgãos estaduais e municipais; colegiado especial para órgãos da União.',
      'CTB Art. 320: Destinação vinculada das multas de trânsito + 5% obrigatórios ao FUNSET.',
    ],
    mnemonicos: [
      {
        sigla: 'CONTRAN = Normativo Máximo · SENATRAN = Executivo Máximo · JARI = 1ª Instância Recursal',
        significado: 'Papéis dos três principais órgãos citados em provas do SNT',
        aplicacao: 'CONTRAN cria Resoluções; SENATRAN gere os registros nacionais (RENACH/RENAVAM); JARI julga recursos.',
      },
    ],
    dicasProva: [
      'O CONTRAN pode criar Câmaras Temáticas (órgãos técnicos vinculados ao CONTRAN para estudar e sugerir regulamentações específicas de engenharia, educação, esforço legal e saúde!).',
      'As arrecadações das multas NUNCA podem ser desviadas para pagar folha salarial comum não vinculada — a lei vincula a sinalização, engenharia, policiamento, fiscalização, renovação de frota, educação de trânsito e habilitação de baixa renda (e 5% ao FUNSET).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Polícia Militar exerce fiscalização ostensiva de trânsito na condição de agente do órgão executivo mediante convênio (Art. 23, III CTB).',
        pegadinha: 'Afirmar que a Polícia Militar aplica diretamente penalidades pecuniárias de multa de trânsito sem convênio nem processo administrativo no órgão executivo.',
      },
      {
        certo: 'Da decisão da JARI de órgão municipal ou estadual cabe recurso ao respectivo CETRAN (Art. 289, II CTB).',
        pegadinha: 'Dizer que qualquer recurso julgado por qualquer JARI do Brasil sobe diretamente para o CONTRAN em Brasília.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No âmbito do Sistema Nacional de Trânsito (SNT), compete à Junta Administrativa de Recursos de Infrações (JARI):',
        opcoes: [
          'Julgar os recursos interpostos pelos infratores contra penalidades impostas pelo respectivo órgão de trânsito.',
          'Expedir resoluções normativas nacionais sobre equipamentos obrigatórios dos veículos.',
          'Realizar o patrulhamento ostensivo das rodovias estaduais e municipais.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 16 e 17 do CTB: a JARI funciona junto a cada órgão executivo/rodoviário para julgar em 1ª instância os recursos contra penalidades.',
      },
      {
        pergunta: 'Do valor total arrecadado com a cobrança das multas de trânsito em todo o país, qual percentual será depositado mensalmente na conta do FUNSET (Art. 320 § 1º CTB)?',
        opcoes: ['5%.', '10%.', '20%.'],
        corretaIndex: 0,
        explicacao: 'Art. 320, § 1º CTB: percentual de cinco por cento destinado ao Fundo Nacional de Segurança e Educação de Trânsito (FUNSET).',
      },
    ],
  },

  'ctb-normas-circulacao-preferencia': {
    secoesDoutrina: [
      {
        titulo: '1. Velocidades Máximas Sem Sinalização (Art. 61 CTB) & Classificação das Vias',
        conteudo:
          'Quando NÃO existir sinalização regulamentadora de velocidade máxima, aplicam-se os limites legais do Art. 61 (estude esta lista): (1) VIAS URBANAS: Trânsito Rápido = 80 km/h (sem interseção em nível, sem travessia de pedestres, acessos especiais); Arterial = 60 km/h (interseções em nível, geralmente controlada por semáforo, liga regiões da cidade); Coletora = 40 km/h (coleta e distribui trânsito das arteriais e locais); Local = 30 km/h (acesso apenas a áreas restritas/vizinhança!). (2) VIAS RURAIS: ESTRADA (não pavimentada/terra) = 60 km/h para TODOS os veículos! RODOVIA (pavimentada): PISTA DUPLA = 110 km/h (automóveis, camionetas, caminhonetes e motocicletas!) e 90 km/h (demais veículos — ônibus, micro-ônibus, caminhões!); PISTA SIMPLES = 100 km/h (automóveis, camionetas, caminhonetes e motocicletas!) e 90 km/h (demais veículos!).',
        pontosChave: [
          'Velocidade MÍNIMA (Art. 62 CTB): NÃO poderá ser inferior à METADE da velocidade máxima estabelecida, respeitadas as condições operacionais (ex: via de 80 km/h → mínima de 40 km/h; infração MÉDIA trafegar abaixo da metade retardando o trânsito na faixa não da direita — Art. 219)!',
          'ATENÇÃO À CAMINHONETE vs CAMIONETA: Ambas entram na velocidade leve (110 dupla / 100 simples)! Ônibus, micro-ônibus, caminhão e motorhome pesado ficam limitados a 90 km/h em rodovias!',
        ],
      },
      {
        titulo: '2. Ultrapassagem Proibida, Estacionamento vs Parada & Pedestres (Arts. 29–71 CTB)',
        conteudo:
          'Ultrapassagem (Art. 29 IX e X): faz-se pela ESQUERDA, salvo quando o veículo a ser ultrapassado estiver sinalizando o propósito de entrar à ESQUERDA! Ultrapassagem pela contramão em curva/aclives sem visibilidade, faixas de pedestres, pontes, viadutos e túneis é PROIBIDA (Art. 203 CTB — Infração Gravíssima x5 = R$ 1.467,35; e na reincidência em 12 meses = x10)!',
        pontosChave: [
          'Parada (tempo estritamente necessário para embarque/desembarque de passageiros) vs Estacionamento (imobilização por tempo SUPERIOR ao embarque/desembarque — carga e descarga SEMPRE É ESTACIONAMENTO, Art. 47 § único!).',
          'Preferência do Pedestre (Art. 70): Pedestre que JÁ iniciou a travessia na faixa NÃO sinalizada ou mesmo se o semáforo mudar durante a travessia tem PRIORIDADE absoluta de concluir o percurso com segurança!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos práticos: velocidades do Art. 61 & Embarque vs Carga/Descarga',
      cenario:
        'Caminhonete cabine dupla trafega a 105 km/h em rodovia federal não sinalizada de pista simples; na cidade, furgão imobiliza-se por 2 minutos sob placa de "Proibido Estacionar" apenas para descarregar duas caixas comerciais.',
      analisePassoAPasso: [
        '1º — Em rodovia de pista SIMPLES sem placa, o limite para automóveis, camionetas, caminhonetes e motos é de 100 km/h (110 km/h é apenas pista DUPLA!) — logo 105 km/h viola o limite.',
        '2º — Art. 47 § único CTB: operação de carga e descarga é considerada ESTACIONAMENTO (e não parada!), logo é autuada pela placa de "Proibido Estacionar"!',
      ],
      conclusaoBanca: 'Pista simples = 100 km/h; carga e descarga = estacionamento.',
    },
    jurisprudenciaVinculada: [
      'CTB Art. 61: Tabela oficial das velocidades máximas nas vias urbanas (80/60/40/30) e rurais (110/100/90/60).',
      'CTB Art. 47, parágrafo único: Operação de carga e descarga será considerada estacionamento.',
    ],
    mnemonicos: [
      {
        sigla: 'URBANAS: T-A-C-L (80 - 60 - 40 - 30) · ESTRADA = 60 · RODOVIA = 110/100 (Leves) e 90 (Pesados)',
        significado: 'Tabela completa do Art. 61 do CTB',
        aplicacao: 'Trânsito Rápido (80), Arterial (60), Coletora (40), Local (30).',
      },
    ],
    dicasProva: [
      'Tolerância metrológica na fiscalização eletrônica de velocidade (Resolução CONTRAN 798/2020): até 100 km/h desconta-se 7 km/h na medição; acima de 100 km/h desconta-se 7% do valor medido!',
      'A distância mínima para estacionar antes de uma esquina (alinhamento da via transversal) é de 5 METROS (Art. 181, I CTB)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A operação de carga e descarga configura estacionamento para fins de fiscalização viária.',
        pegadinha: 'Afirmar que descarregar mercadoria rapidamente em 1 minuto sob placa "Proibido Estacionar" (R-6b) configura mera parada permitida.',
      },
      {
        certo: 'Nas estradas (vias rurais não pavimentadas) sem sinalização, a velocidade máxima única é de 60 km/h para todos os veículos.',
        pegadinha: 'Aplicar o limite de 90 ou 100 km/h a carros de passeio em estrada de terra não sinalizada.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em uma rodovia rural pavimentada de pista DUPLA sem sinalização regulamentadora, a velocidade máxima permitida para automóveis e para ônibus/caminhões é, respectivamente:',
        opcoes: ['110 km/h e 90 km/h.', '100 km/h e 80 km/h.', '110 km/h para ambos os veículos.'],
        corretaIndex: 0,
        explicacao: 'Art. 61, § 1º, II, "a": pista dupla = 110 km/h (automóveis, camionetas, caminhonetes e motos) e 90 km/h (demais veículos).',
      },
      {
        pergunta: 'Qual é a velocidade mínima permitida numa via arterial urbana não sinalizada (máxima de 60 km/h), conforme o Art. 62 do CTB?',
        opcoes: ['30 km/h.', '20 km/h.', '40 km/h.'],
        corretaIndex: 0,
        explicacao: 'Art. 62 CTB: a velocidade mínima não poderá ser inferior à metade da velocidade máxima estabelecida (60 / 2 = 30 km/h).',
      },
    ],
  },

  'ctb-processo-administrativo-918': {
    secoesDoutrina: [
      {
        titulo: '1. Auto de Infração, Notificações & Prazos da Resolução CONTRAN nº 918/2022',
        conteudo:
          'A Resolução CONTRAN nº 918/2022 consolidou as normas de processo administrativo de trânsito (substituindo antigas resoluções como 619 e 404). Fluxo completo do AIT até a cobrança: (1) Lavratura do Auto de Infração de Trânsito — AIT (Art. 280 CTB): pode ser por declaração do agente, equipamento eletrônico ou videomonitoramento regulamentado; (2) Notificação da Autuação — NA (Art. 281): prazo máximo de EXPEDIÇÃO de 30 DIAS da infração (atenção: basta ser EXPEDIDA/postada em 30 dias — NÃO precisa chegar às mãos do dono em 30 dias — Súmula 312 STJ exige dupla notificação: NA + NP!); (3) Defesa Prévia e Indicação do Condutor Infrator: prazo MÍNIMO de 30 DIAS a contar da NA; (4) Notificação de Penalidade — NP (Art. 282): prazo DECADENCIAL de 180 DIAS da infração (se não houve defesa prévia) ou 360 DIAS da infração (se houve apresentação de defesa prévia tempestiva)!',
        pontosChave: [
          'Efeito Suspensivo nos Recursos (Art. 285, caput, CTB — ATUALIZADO!): Hoje, o recurso contra imposição de multa (à JARI e em 2ª instância) TEM EFEITO SUSPENSIVO AUTOMÁTICO! Antes dependia de não julgar em 30 dias — mudou com a Lei 14.229/21!',
          'Desconto no Pagamento da Multa (Art. 284): 20% de desconto até a data do vencimento normal; OU 40% de desconto pelo Sistema de Notificação Eletrônica — SNE (Art. 284 § 1º), caso o infrator opte por NÃO apresentar defesa prévia nem recurso (reconhecendo a infração)!',
          'Responsabilidade solidária / pessoal (Art. 257): PROPRIETÁRIO responde pelas infrações referentes às condições do veículo/documentação/equipamentos; CONDUTOR responde pelas infrações decorrentes de atos praticados na direção do veículo!',
          'Se a notificação da autuação não for expedida em 30 dias, o auto é arquivado e seu registro, julgado insubsistente (art. 281, § 1º, II).',
        ],
      },
      {
        titulo: '2. Dupla Notificação (Súmula 312 STJ), Abordagem & Multa NIC (Pessoa Jurídica)',
        conteudo:
          'Pela Súmula 312 do STJ, no processo administrativo para imposição de multa de trânsito, são necessárias as notificações da autuação (NA) e da aplicação da pena (NP) — se o condutor assinou o AIT na abordagem (flagrante presencial com entrega da via ao próprio condutor-proprietário), isso já vale como Notificação da Autuação (se contiver o prazo para defesa)! Na infração de veículo pertencente a PESSOA JURÍDICA: se não houver indicação do condutor infrator no prazo de 30 dias, lavra-se NOVA multa chamada NIC — Não Indicação de Condutor (Art. 257 § 8º), cujo valor é multiplicado por 2 (antes multiplicava pelo número de infrações iguais em 12 meses — atualizado para DOBRO do valor original com a Lei 14.229/21!).',
        pontosChave: [
          'Efeito de desatendimento ao prazo de 30 dias de expedição da NA = arquivamento de pleno direito do AIT (Art. 281, § 1º, II)!',
          'Pagamento da multa não impede a interposição de recurso administrativo; se o recurso for provido, o valor pago é restituído atualizado!',
          'O recurso apresentado no prazo tem efeito suspensivo desde a Lei nº 14.229/2021 (CTB, art. 285).',
          'Não se exige o pagamento da multa para recorrer (Súmula Vinculante 21).',
          'Responde o proprietário pela regularidade do veículo e o condutor pelos atos praticados na direção.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos CONTRAN 918/22 — SNE 40%, Efeito Suspensivo & Multa NIC',
      cenario:
        'Empresa proprietária de caminhão deixa passar 30 dias da notificação da autuação por excesso de velocidade sem indicar o motorista infrator; posteriormente, recorre à JARI contra uma segunda multa alegando que não deveria constar no licenciamento antes do julgamento.',
      analisePassoAPasso: [
        '1º — Pela não indicação de condutor em veículo de Pessoa Jurídica (Art. 257, § 8º CTB pós-Lei 14.229/21), aplica-se a multa NIC correspondente ao DOBRO do valor da multa originária.',
        '2º — Pela regra vigente do Art. 285 do CTB, o recurso à JARI possui efeito suspensivo automático — a penalidade não bloqueia licenciamento enquanto pendente de julgamento!',
      ],
      conclusaoBanca: 'NIC = 2x a multa originária para PJ; recurso à JARI e 2ª instância têm efeito suspensivo automático.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 312: Obrigatoriedade da dupla notificação (Autuação + Penalidade) no processo administrativo de trânsito.',
      'CTB Art. 285 (Lei 14.229/21): O recurso tempestivo tem efeito suspensivo e deve ser julgado em até 24 meses (§ 6º).',
      'Resolução CONTRAN nº 918/2022: Consolida ritos do AIT, advertência por escrito, SNE (40%), defesa e recursos.',
    ],
    mnemonicos: [
      {
        sigla: 'PRAZOS CTB: 30d Expedir NA · 30d Defesa/FICI · 180d/360d Expedir NP',
        significado: 'Linha do tempo administrativa atualizada pós-Leis 14.071 e 14.229',
        aplicacao: 'Defesa prévia e FICI subiram de 15 para no mínimo 30 dias!',
      },
    ],
    dicasProva: [
      'A notificação devolvida por desatualização do endereço do proprietário no RENAVAM será considerada VÁLIDA para todos os efeitos (Art. 282, § 1º CTB)!',
      'As multas prescrevem em 5 ANOS na esfera administrativa (Decreto 20.910/32 e Resolução CONTRAN 918/22 — salvo interrupções válidas de processo sancionatório).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Atualmente, o recurso administrativo interposto à JARI contra multa de trânsito possui efeito suspensivo por força do Art. 285, caput, do CTB, desde que apresentado no prazo.',
        pegadinha: 'Afirmar que o recurso à JARI não possui efeito suspensivo em hipótese alguma e que só adquire esse efeito após 30 dias sem julgamento.',
      },
      {
        certo: 'Para obtenção do desconto de 40% via SNE, o proprietário deve optar por não apresentar defesa prévia nem recurso administrativo.',
        pegadinha: 'Dizer que o motorista pode ganhar 40% de desconto no SNE e depois recorrer à JARI pedindo cancelamento da multa.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo o CTB e a Resolução CONTRAN nº 918/22, o prazo decadencial para expedição da Notificação da Penalidade (NP) quando o infrator APRESENTA Defesa Prévia tempestiva é de:',
        opcoes: ['360 dias contados da data da infração.', '180 dias contados da data da infração.', '30 dias contados da protocolização da defesa.'],
        corretaIndex: 0,
        explicacao: 'Art. 282, § 6º, CTB: 180 dias (sem defesa prévia) e 360 dias (com apresentação de defesa prévia em tempo hábil).',
      },
      {
        pergunta: 'A notificação devolvida pelos Correios em razão de desatualização do endereço do proprietário cadastrado no órgão de trânsito (Art. 282 § 1º CTB):',
        opcoes: [
          'Será considerada válida para todos os efeitos legais.',
          'Torna nulo o Auto de Infração de Trânsito de pleno direito.',
          'Suspende indefinidamente a contagem de prazo decadencial por 5 anos.',
        ],
        corretaIndex: 0,
        explicacao: 'Manter endereço atualizado no DETRAN é dever legal do proprietário; correspondência devolvida por endereço desatualizado é válida.',
      },
    ],
  },

  'ctb-crimes-transito-302-312b': {
    secoesDoutrina: [
      {
        titulo: '1. Crimes de Trânsito em Espécie (Arts. 302 a 312-B CTB) — Atualização Lei 14.071/20',
        conteudo:
          'Os crimes do CTB respondem subsidiariamente ao CP e CPP (Art. 291), com foco absoluto nas últimas reformas legislativas: (1) HOMICÍDIO CULPOSO NA DIREÇÃO (Art. 302 — detenção de 2 a 4 anos + suspensão/proibição): se cometido sob influência de ÁLCOOL ou outra substância psicoativa = QUALIFICADORA com RECLUSÃO DE 5 A 8 ANOS (Art. 302, § 3º — NÃO cabe substituição por pena restritiva de direitos nos termos do Art. 312-B!); (2) LESÃO CORPORAL CULPOSA NA DIREÇÃO (Art. 303): detenção 6 meses a 2 anos; se houver lesão GRAVE ou GRAVÍSSIMA sob influência de álcool/droga (§ 2º) = RECLUSÃO DE 2 A 5 ANOS (também VEDADA substituição por restritiva de direitos pelo Art. 312-B!!).',
        pontosChave: [
          'Art. 312-B do CTB (Lei 14.071/2020): Aos crimes previstos no § 3º do art. 302 (homicídio culposo embriagado) e no § 2º do art. 303 (lesão grave/gravíssima embriagado) NÃO SE APLICA o disposto no inciso I do caput do art. 44 do Código Penal — ou seja, É PROIBIDA A SUBSTITUIÇÃO DA PENA PRIVATIVA DE LIBERDADE POR RESTRITIVA DE DIREITOS!',
          'Proibição da Fiança pelo Delegado (Art. 322 CPP c/c Art. 302 § 3º): Como a pena máxima do homicídio culposo embriagado é de 8 anos (> 4 anos) e da lesão gravíssima embriagada é de 5 anos (> 4 anos), NÃO CABE FIANÇA NA DELEGACIA!',
          'Não se impõe prisão em flagrante nem fiança (Art. 301 CTB): Ao condutor de veículo, nos casos de acidentes de trânsito de que resulte vítima, se prestar PRONTO E INTEGRAL SOCORRO àquela! (Atenção: não evita o processo crime depois — apenas impede prisão em flagrante imediata e fiança!).',
          'A embriaguez é absorvida pela forma qualificada do art. 302, § 3º: não se soma ao crime do art. 306.',
          'Fuga do local do acidente (art. 305): o STF declarou o crime constitucional (Tema 907).',
        ],
      },
      {
        titulo: '2. Omissão de Socorro (Art. 304), Fuga do Local (Art. 305), Racha (Art. 308) e Art. 309/310',
        conteudo:
          'Art. 304 (Omissão de Socorro): deixar de prestar socorro à vítima de sinistro ou não solicitar auxílio da autoridade pública (só responde quem NÃO teve culpa no acidente, pois se teve culpa no homicídio/lesão com omissão = aplica-se apenas a MAJORANTE de +1/3 a +1/2 do Art. 302 § 1º III / Art. 303 § 1º para evitar bis in idem!). Art. 305 (Fuga do local do acidente para fugir à responsabilidade penal ou civil — STF ADC 35 / Tema 907 DECLAROU CONSTITUCIONAL!). Art. 308 ("Racha" / Competição não autorizada): se resultar lesão grave = reclusão 3 a 6 anos; se resultar MORTE = reclusão de 5 a 10 anos! Art. 310 (Entregar direção a pessoa NÃO habilitada, com CNH cassada/suspensa ou embriagada): crime de PERIGO ABSTRATO (Súmula 575 STJ — independe de acidente ou manobra anormal!).',
        pontosChave: [
          'Súmula 575 STJ: Constitui crime a conduta de permitir, confiar ou entregar a direção de veículo automotor a pessoa que não seja habilitada, ou que se encontre em qualquer das situações previstas no art. 310 do CTB, independentemente da ocorrência de lesão ou de perigo de dano concreto na condução!',
          'Art. 309 (Dirigir sem CNH): É crime de PERIGO CONCRETO ("gerando perigo de dano" — não basta dirigir sem CNH em rua vazia devagar; exige direção anormal que coloque terceiros em risco concreto! Se for sem perigo concreto = mera infração administrativa Art. 162 I!).',
          'Perigo no tipo: o art. 306 é de perigo abstrato; o racha (art. 308) exige "situação de risco à incolumidade pública ou privada".',
          'Art. 301: quem presta pronto e integral socorro à vítima não é preso em flagrante nem paga fiança.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PRF / PCMA — Art. 309 (Perigo Concreto) vs Art. 310 (Perigo Abstrato) & Art. 312-B',
      cenario:
        'Pai entrega seu carro ao filho de 16 anos para dar volta no quarteirão; o adolescente dirige perfeitamente a 30 km/h em rua sem movimento, sem ziguezague e sem causar risco a ninguém, sendo parado pela fiscalização.',
      analisePassoAPasso: [
        '1º — O filho de 16 anos conduziu sem CNH, mas SEM gerar perigo concreto de dano ("dirigiu perfeitamente"): afasta o Art. 309 CTB (que exige perigo concreto!) — não há ato infracional análogo a esse crime. Resta a infração administrativa do art. 162, I, do CTB.',
        '2º — JÁ O PAI que entregou a direção ao não habilitado comete o crime do Art. 310 do CTB (Súmula 575 STJ — crime de PERIGO ABSTRATO!), consumado pelo simples ato da entrega!',
      ],
      conclusaoBanca: 'Art. 309 (dirigir sem CNH) = perigo concreto; Art. 310 (entregar direção) = perigo abstrato (Súmula 575 STJ).',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 575: Crime do Art. 310 (entregar direção a inabilitado/embriagado) é de perigo abstrato.',
      'STF RE 971.959 (Tema 907): Constitucionalidade do Art. 305 (fuga do local do acidente não viola a não autoincriminação).',
      'CTB Art. 312-B (Lei 14.071/20): Veda substituição por restritiva de direitos ao homicídio culposo (302 § 3º) e lesão grave/gravíssima culposa (303 § 2º) cometidos sob efeito de álcool/drogas.',
    ],
    mnemonicos: [
      {
        sigla: 'DIRIGIR SEM CNH (309) = PERIGO CONCRETO · ENTREGAR A INABILITADO (310) = PERIGO ABSTRATO',
        significado: 'Distinção clássica Súmula 575 STJ vs Art. 309 CTB',
        aplicacao: 'No 309 precisa de manobra arriscada ("gerando perigo de dano"); no 310 basta entregar a chave!',
      },
      {
        sigla: 'SOCORRO INTEGRAL (Art. 301) = NÃO PRENDE EM FLAGRANTE NEM EXIGE FIANÇA',
        significado: 'Prêmio processual imediato ao condutor que presta socorro à vítima',
        aplicacao: 'Atenção: não isenta da responsabilização penal ulterior pelo homicídio/lesão culposa, apenas evita o flagrante imediato!',
      },
    ],
    dicasProva: [
      'A simples morte em acidente por condutor embriagado é, em regra, homicídio culposo qualificado do Art. 302 § 3º (5 a 8 anos) — só vai ao Tribunal do Júri se houver circunstâncias excepcionais concretas que revelem DOLO EVENTUAL ("racha" em alta velocidade assumindo o risco de matar)!',
      'O perdão judicial previsto no Art. 121 § 5º do CP aplica-se ao homicídio culposo e à lesão culposa do CTB quando as consequências da infração atingirem o próprio agente de forma tão grave que a sanção penal se torne desnecessária (ex: pai que causa acidente e perde o filho).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O Art. 312-B do CTB veda a substituição de pena privativa de liberdade por restritiva de direitos para o homicídio culposo (302 § 3º) e a lesão grave/gravíssima (303 § 2º) cometidos sob influência de álcool.',
        pegadinha: 'Afirmar que qualquer crime culposo de trânsito admite substituição automática por prestação de serviços à comunidade pelo Art. 44 do CP.',
      },
      {
        certo: 'A prestação de pronto e integral socorro à vítima afasta a prisão em flagrante e a fiança, mas não extingue a punibilidade pelo crime culposo praticado.',
        pegadinha: 'Dizer que prestar socorro imediato à vítima extingue a punibilidade ou impede o indiciamento pelo homicídio culposo do Art. 302.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Com base na Súmula 575 do STJ e no Art. 310 do CTB, permitir ou entregar a direção de automóvel a pessoa embriagada ou não habilitada configura:',
        opcoes: [
          'Crime consumado de perigo abstrato, independentemente de acidente ou manobra perigosa.',
          'Crime de perigo concreto, exigindo a comprovação de acidente ou risco real a pedestre.',
          'Mera infração administrativa sem previsão na esfera penal.',
        ],
        corretaIndex: 0,
        explicacao: 'Súmula 575 STJ: o Art. 310 do CTB configura crime de perigo abstrato.',
      },
      {
        pergunta: 'Condutor embriagado atropela e causa lesão corporal de natureza GRAVE em pedestre (Art. 303, § 2º CTB), sendo condenado a 2 anos e 6 meses de reclusão. Sobre a substituição por pena restritiva de direitos (Art. 312-B CTB):',
        opcoes: [
          'É expressamente vedada por lei nos casos de lesão grave/gravíssima ou homicídio culposo sob influência de álcool.',
          'É obrigatória por se tratar de crime culposo com pena inferior a 4 anos.',
          'Depende exclusivamente da concordância do Ministério Público em ANPP.',
        ],
        corretaIndex: 0,
        explicacao: 'O Art. 312-B (inserido pela Lei 14.071/20) proibiu a substituição por pena restritiva de direitos no Art. 302 § 3º e no Art. 303 § 2º.',
      },
    ],
  },
};
