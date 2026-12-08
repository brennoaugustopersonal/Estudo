import type { TopicoTeoriaItem } from './teoriaCompleta';

export const TEORIA_EXPANSAO_PARTE_2: Record<string, TopicoTeoriaItem[]> = {
  'ctb-legislacao-transito': [
    {
      id: 'snt-competencias-municipais-art24',
      titulo: 'Sistema Nacional de Trânsito (SNT) e Competências Municipais (Art. 24 CTB)',
      subtitulo: 'Órgãos Normativos vs Executivos, Competências da SETRAN e Alterações da Lei 14.599/2023',
      artigosOuFundamentos: [
        'Órgãos Normativos e Consultivos: CONTRAN (federal, coordenador máximo), CETRAN (estadual) e CONTRANDIFE (DF)',
        'Órgãos Executivos de Trânsito: SENATRAN (federal), DETRAN (estadual/DF) e órgãos municipais integrados ao SNT (ex.: SETRAN-Imperatriz)',
        'Art. 24 CTB (Competência Municipal): planejar, projetar, regulamentar e operar o trânsito de veículos, pedestres e animais; implantar sinalização; fiscalizar infrações de circulação, estacionamento e parada, além de excesso de peso/dimensões/lotação',
        'Lei 14.599/2023: ampliou e redefiniu competências fiscalizatórias compartilhadas entre Estados e Municípios (inclusive fiscalização de licenciamento, equipamentos obrigatórios e habilitação quando conveniados/previstos no Art. 24)',
      ],
      resumoDoutrinario:
        'Para Agente de Trânsito da SETRAN-Imperatriz, o Art. 24 do CTB é obrigatório. O município integrado ao SNT tem competência originária sobre circulação, estacionamento e parada nas vias urbanas municipais, além de arrecadar os valores das multas aplicadas (Art. 320: receita vinculada exclusivamente a sinalização, engenharia de tráfego/campo, policiamento, fiscalização, renovação de frota circulante e educação de trânsito, com 5% destinados ao FUNSET).',
      tabelaComparativa: {
        titulo: 'Divisão Funcional dos Órgãos do SNT',
        colunas: ['Tipo de Órgão', 'Esfera Federal', 'Esfera Estadual', 'Esfera Municipal (Imperatriz)'],
        linhas: [
          ['Normativo/Consultivo', 'CONTRAN', 'CETRAN / CONTRANDIFE', 'Não existe órgão normativo próprio'],
          ['Executivo de Trânsito', 'SENATRAN', 'DETRAN', 'SETRAN-ITZ (Órgão Municipal)'],
          ['Executivo Rodoviário', 'DNIT', 'DER / SINFRA', 'Órgão Rodoviário Municipal (se houver)'],
          ['Julgador de Recursos (1ª inst.)', 'JARI Federal', 'JARI Estadual', 'JARI Municipal (2ª inst.: CETRAN)'],
        ],
      },
      armadilhaBanca:
        'Afirmar que a Polícia Militar ou a PRF são órgãos normativos do SNT (ERRADO — são órgãos fiscalizadores/operacionais; normativos são apenas CONTRAN, CETRAN e CONTRANDIFE) ou que o DETRAN julga recursos em 1ª instância (quem julga é a JARI).',
      questoesRelacionadasIds: ['exp-transito-ctb-01'],
    },
    {
      id: 'normas-circulacao-conduta-ctb',
      titulo: 'Normas Gerais de Circulação e Conduta (Arts. 26 a 67 CTB)',
      subtitulo: 'Preferência em Cruzamentos Não Sinalizados, Rotatória, Ultrapassagem, Velocidades e Emergência',
      artigosOuFundamentos: [
        'Art. 29, III (Cruzamento NÃO sinalizado): 1º) quem circula por RODOVIA; 2º) na ROTATÓRIA, quem já está circulando por ela; 3º) nos demais casos, o veículo que vier pela DIREITA do condutor',
        'Art. 29, VII: Veículos de salvamento, polícia, fiscalização e ambulância gozam de livre circulação, estacionamento e parada SOMENTE em serviço de urgência e devidamente identificados por dispositivos de alarme sonoro E iluminação intermitente',
        'Art. 61 (Velocidades na ausência de sinalização): Urbanas = Trânsito Rápido 80 km/h, Arterial 60 km/h, Coletora 40 km/h, Local 30 km/h | Rurais = Rodovia pista dupla (110 automóveis / 90 demais), pista simples (100 automóveis / 90 demais), Estrada 60 km/h',
        'Art. 62: A velocidade MÍNIMA não poderá ser inferior à METADE da velocidade máxima estabelecida, respeitadas as condições operacionais',
        'Art. 40 (Lei 14.071/20): Farol baixo aceso durante o dia em rodovias de PISTA SIMPLES situadas fora dos perímetros urbanos para veículos sem DRL (luz de rodagem diurna)',
      ],
      resumoDoutrinario:
        'A FSADU e o CEBRASPE exploram detalhadamente as regras de preferência e os limites de velocidade na ausência de placas. Lembre-se da regra da ultrapassagem (Art. 29, IX): faz-se pela ESQUERDA, salvo quando o veículo a ser ultrapassado estiver sinalizando o propósito de entrar à esquerda. Em relação aos ciclistas, o condutor deve guardar distância lateral mínima de 1,50m ao passar ou ultrapassar bicicleta (Art. 201 CTB — infração média).',
      tabelaComparativa: {
        titulo: 'Classificação das Vias e Velocidades Máximas sem Placa (Art. 61 CTB)',
        colunas: ['Tipo de Via', 'Característica Principal', 'Máxima', 'Mínima (Art. 62)'],
        linhas: [
          ['Trânsito Rápido (Urbana)', 'Acessos especiais, SEM semáforo nem faixa de pedestre em nível', '80 km/h', '40 km/h'],
          ['Arterial (Urbana)', 'Interseções em nível, geralmente controlada por semáforo, liga regiões', '60 km/h', '30 km/h'],
          ['Coletora (Urbana)', 'Coleta e distribui o trânsito que entra/sai das rápidas ou arteriais', '40 km/h', '20 km/h'],
          ['Local (Urbana)', 'Interseções em nível NÃO semaforizadas, acesso local/áreas restritas', '30 km/h', '15 km/h'],
          ['Estrada (Rural)', 'Via rural NÃO pavimentada', '60 km/h', '30 km/h'],
        ],
      },
      armadilhaBanca:
        'Trocar "via arterial (60 km/h)" com "via coletora (40 km/h)" ou dizer que a velocidade mínima é 1/3 da máxima (é METADE!). Outra pegadinha: exigir farol baixo diurno em rodovia de pista DUPLA para carros sem DRL (a Lei 14.071/20 restringiu a obrigatoriedade diurna a rodovias de PISTA SIMPLES fora do perímetro urbano).',
      questoesRelacionadasIds: ['exp-transito-ctb-02', 'exp-transito-ctb-03'],
    },
    {
      id: 'sinalizacao-transito-ordem-prevalencia',
      titulo: 'Sinalização de Trânsito e Ordem de Prevalência (Arts. 80 a 90 CTB)',
      subtitulo: 'Hierarquia das Ordens do Agente, Placas de Regulamentação/Advertência/Indicação e Sinais Sonoros',
      artigosOuFundamentos: [
        'Art. 89 (Ordem de Prevalência): 1º) Ordens do AGENTE de trânsito sobre as normas e outros sinais; 2º) Indicações do SEMÁFORO sobre os demais sinais; 3º) Indicações dos SINAIS sobre as demais normas de trânsito',
        'Sinais Sonoros (Apito do Agente — Anexo II CTB): 1 silvo breve = SIGA; 2 silvos breves = PARE; 1 silvo longo = DIMINUA A MARCHA',
        'Placas de Regulamentação (obrigação/proibição): em regra circulares, fundo branco, borda vermelha — exceções de formato: R-1 (Parada Obrigatória = OCTOGONAL) e R-2 (Dê a Preferência = TRIÂNGULO INVERTIDO)',
        'Placas de Advertência (alerta de perigo): em regra quadradas (losango), fundo amarelo, símbolos pretos; desrespeito não gera multa direta por si só, mas exige atenção redobrada',
        'Art. 90: NÃO serão aplicadas as sanções previstas no CTB por inobservância à sinalização quando esta for INSUFICIENTE ou INCORRETA',
      ],
      resumoDoutrinario:
        'O candidato a Agente de Trânsito precisa dominar de cor os sinais de apito (1 breve = siga; 2 breves = pare; 1 longo = diminua a marcha), a ordem de prevalência do Art. 89 e as cores das marcas longitudinais no pavimento: linha AMARELA separa fluxos de sentidos OPOSTOS; linha BRANCA separa fluxos de MESMO sentido; linha contínua proíbe ultrapassagem/transposição; seccionada permite.',
      armadilhaBanca:
        'Inverter os silvos (dizer que 1 silvo breve é PARE — ERRADO, 1 breve = SIGA, 2 breves = PARE!) ou afirmar que a placa R-1 (PARE) é circular.',
      questoesRelacionadasIds: ['exp-transito-ctb-04'],
    },
    {
      id: 'habilitacao-pontuacao-processo-administrativo',
      titulo: 'Habilitação (CNH/PPD), Pontuação 20/30/40 e Processo Administrativo (CTB)',
      subtitulo: 'Categorias A–E, Regra Escalonada da Lei 14.071/20, Prazos de Notificação (30 dias) e Recursos (JARI/CETRAN)',
      artigosOuFundamentos: [
        'Art. 261 (Suspensão por Pontos em 12 meses — Lei 14.071/20): 20 pontos (com 2 ou mais gravíssimas); 30 pontos (com 1 gravíssima); 40 pontos (SEM gravíssima, OU para condutor com EAR — Exerce Atividade Remunerada — independentemente da natureza das infrações)',
        'Validade do Exame de Aptidão Física e Mental (Art. 147 — Lei 14.071/20): 10 anos (< 50 anos); 5 anos (50 a 69 anos); 3 anos (>= 70 anos)',
        'Permissão para Dirigir (PPD — 1 ano): NÃO pode cometer nenhuma infração GRAVÍSSIMA ou GRAVE, nem ser REINCIDENTE em infração MÉDIA (infrações leves não impedem a CNH definitiva)',
        'Art. 281, parágrafo único, II: O auto de infração será ARQUIVADO se a Notificação de Autuação (NA) não for expedida no prazo máximo de 30 DIAS (contados da infração)',
        'Art. 282, § 6º-A (Lei 14.229/21): Prazo de 180 dias (sem defesa prévia) ou 360 dias (com defesa prévia) para expedir a Notificação de Penalidade, sob pena de decadência do direito de aplicar a penalidade',
      ],
      resumoDoutrinario:
        'As mudanças trazidas pelas Leis 14.071/2020 e 14.229/2021 revolucionaram as provas de trânsito. Memorize especialmente o teto de 40 pontos fixo para quem possui EAR na CNH (motoristas profissionais) e o prazo de 30 dias para EXPEDIÇÃO (não necessariamente recebimento!) da notificação de autuação. Também atenção às categorias: C (carga > 3.500 kg PBT), D (passageiros > 8 lugares excluído motorista — exige 21 anos), E (combinação com unidade acoplada >= 6.000 kg ou > 8 lugares).',
      armadilhaBanca:
        'Dizer que o condutor com PPD perde o direito à CNH definitiva se cometer uma única infração média (ERRADO — só se for REINCIDENTE em média, ou cometer 1 grave ou 1 gravíssima) ou cobrar os antigos prazos de 5/3 anos de validade da CNH.',
      questoesRelacionadasIds: ['exp-transito-ctb-05', 'exp-transito-ctb-06'],
    },
  ],

  'estatuto-guardas-13022': [
    {
      id: 'criacao-investidura-controle-13022',
      titulo: 'Criação, Investidura, Capacitação, Corregedoria e Ouvidoria (Lei 13.022/14)',
      subtitulo: 'Requisitos do Art. 10, Limites de Efetivo (Art. 7º), Estrutura Civil e Controle Interno/Externo',
      artigosOuFundamentos: [
        'Art. 6º: O Município pode criar, por LEI, sua guarda municipal (subordinada ao chefe do Poder Executivo municipal — Prefeito)',
        'Art. 7º (Limites de Efetivo): 0,4% da população em municípios até 50 mil hab.; 0,3% entre 50 mil e 500 mil hab. (ex.: Imperatriz); 0,2% acima de 500 mil hab.',
        'Art. 10 (Requisitos Básicos de Investidura): nacionalidade brasileira, gozo dos direitos políticos, quitação militar/eleitoral, nível MÉDIO completo de escolaridade, idade mínima de 18 anos, aptidão física/mental/psicológica e idoneidade moral',
        'Art. 13 (Controle): Interno por CORREGEDORIA própria (obrigatória em guardas com efetivo superior a 50 servidores E em todas que utilizem arma de fogo); Externo por OUVIDORIA (independente da direção da guarda)',
        'Art. 15: Os cargos em comissão da guarda municipal deverão ser providos por membros EFETIVOS do quadro de carreira do órgão (garante direção técnica de carreira)',
      ],
      resumoDoutrinario:
        'A Lei 13.022/2014 veda expressamente que a guarda municipal fique sujeita a regulamentos disciplinares de natureza militar (Art. 14, parágrafo único) e proíbe o uso de denominações idênticas às das forças militares quanto a postos e graduações (Art. 19). Nos primeiros 4 anos de funcionamento, a guarda pode ser dirigida por profissional estranho aos quadros com experiência em segurança pública, mas após esse período os cargos em comissão devem ser privativos de guardas de carreira.',
      armadilhaBanca:
        'Afirmar que a escolaridade mínima exigida pela Lei 13.022/14 é ensino fundamental (é NÍVEL MÉDIO completo!) ou que o limite populacional para municípios de 50 mil a 500 mil habitantes é 0,4% (é 0,3%!).',
      questoesRelacionadasIds: ['exp-gmi-13022-01'],
    },
    {
      id: 'porte-arma-susp-jurisprudencia-gmi',
      titulo: 'Porte de Arma da Guarda Municipal, SUSP (ADPF 995) e Limites de Atuação',
      subtitulo: 'Decisões Históricas do STF (ADC 38, ADIs 5.538/5.948, ADPF 995 e RE 608.588 / Tema 656)',
      artigosOuFundamentos: [
        'STF (ADC 38, ADI 5.538 e ADI 5.948): Declarou INCONSTITUCIONAIS as restrições populacionais do Estatuto do Desarmamento — TODOS os guardas municipais têm direito ao porte de arma de fogo (em serviço e fora dele), independentemente do tamanho do município, cumpridos os requisitos de capacitação e controle',
        'STF (ADPF 995 — 2023): Reconheceu as Guardas Municipais como órgãos integrantes do Sistema Único de Segurança Pública (SUSP — Lei 13.675/18)',
        'STF (Tema 656 / RE 608.588 — 2025): Validou que as Guardas Municipais podem realizar policiamento ostensivo comunitário voltado à proteção de bens, serviços e instalações e colaborar na segurança urbana, vedada atividade de polícia judiciária/investigativa (reservada à Polícia Civil/PF)',
        'Art. 16 da Lei 13.022/14: O porte de arma é autorizado conforme legislação federal e pode ser suspenso em razão de restrição médica, decisão judicial ou justificativa da adoção da medida pelo respectivo dirigente',
      ],
      resumoDoutrinario:
        'A atuação operacional da Guarda Municipal evoluiu drasticamente na jurisprudência do STF. Hoje, em prova, três marcos são indispensáveis: (1) porte de arma sem trava populacional (ADC 38 / ADIs 5538 e 5948); (2) poder de polícia de trânsito e multas (Tema 472 / RE 658.570); e (3) pertencimento formal ao SUSP (ADPF 995) com policiamento comunitário preventivo, mas SEM usurpar função investigativa da Polícia Civil e sempre sujeita a fundada suspeita objetiva nas buscas pessoais (Art. 244 CPP).',
      armadilhaBanca:
        'Cobrar a regra antiga derrubada pelo STF de que cidades com menos de 50 mil habitantes não podem ter guarda armada, ou afirmar que a Guarda Municipal pode instaurar inquérito policial.',
      questoesRelacionadasIds: ['exp-gmi-13022-02'],
    },
  ],

  'legislacao-municipal-imperatriz': [
    {
      id: 'provimento-vacancia-estabilidade-1593',
      titulo: 'Formas de Provimento, Vacância e Estágio Probatório (Lei Municipal nº 1.593/2015)',
      subtitulo: 'Nomeação, Readaptação, Reversão, Reintegração, Recondução, Aproveitamento e Vacância',
      artigosOuFundamentos: [
        'Provimento Originário: apenas a NOMEAÇÃO (em caráter efetivo via concurso público ou em comissão de livre nomeação/exoneração)',
        'Provimentos Derivados Clássicos: Readaptação (limitação física/mental), Reversão (retorno do aposentado), Reintegração (retorno do estável cuja demissão foi invalidada), Recondução (retorno do estável ao cargo anterior por inabilitação em estágio ou reintegração do anterior ocupante) e Aproveitamento (retorno do servidor em disponibilidade)',
        'Formas de Vacância: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento',
        'Exoneração NÃO é punição (pode ocorrer a pedido ou de ofício quando não satisfeito o estágio probatório ou não entrar em exercício no prazo); DEMISSÃO é penalidade disciplinar grave',
      ],
      resumoDoutrinario:
        'O Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015) segue a matriz constitucional dos regimes estatutários brasileiros. A FSADU adora trocar os conceitos dos provimentos derivados começados por "RE": Reintegração (demissão anulada), Reversão (velhinho aposentado volta), Readaptação (adapta função por limitação de saúde) e Recondução (volta ao cargo anterior). Note que a Readaptação gera simultaneamente vacância do cargo antigo e provimento do novo!',
      mnemonicos: [
        {
          sigla: 'Os 4 REs do Provimento',
          significado: 'REintegração (demissão anulada) | REversão (aposentado volta) | REadaptação (saúde) | REcondução (volta ao cargo anterior)',
          aplicacao: 'Resolve 90% das questões de estatuto de servidores da FSADU sem confusão.',
        },
      ],
      armadilhaBanca:
        'Classificar a EXONERAÇÃO como penalidade disciplinar (ERRADO — exoneração não tem caráter punitivo) ou confundir Reversão (aposentado) com Reintegração (demitido).',
      questoesRelacionadasIds: ['exp-itz-est-01'],
    },
    {
      id: 'regime-disciplinar-pad-imperatriz',
      titulo: 'Deveres, Proibições, Penalidades e Processo Administrativo Disciplinar (PAD)',
      subtitulo: 'Advertência, Suspensão, Demissão, Acumulação Ilegal e Prazos Prescricionais Disciplinares',
      artigosOuFundamentos: [
        'Penalidades Disciplinares Principais: Advertência (por escrito, infrações leves), Suspensão (até 90 dias, reincidência de falta punida com advertência ou violação de proibições menos graves), Demissão, Cassação de Aposentadoria/Disponibilidade e Destituição de Cargo em Comissão',
        'Sindicância (apuração sumária: arquivamento, advertência ou suspensão até 30 dias; se pena maior, instaura-se PAD) vs PAD (obrigatório para suspensão > 30 dias, demissão ou cassação)',
        'Garantias no PAD: contraditório, ampla defesa, comissão imparcial e vedação de aplicação de penalidade sem prévia oportunidade de defesa (Súmula Vinculante 5: advogado é facultativo)',
        'Independência das Instâncias (Civil, Penal e Administrativa): a absolvição penal SÓ vincula a esfera administrativa quando reconhecer NEGATIVA DE AUTORIA ou INEXISTÊNCIA DO FATO (falta de provas no penal NÃO impede demissão no PAD!)',
      ],
      resumoDoutrinario:
        'Para Guardas Municipais e Agentes de Trânsito de Imperatriz, o regime disciplinar é cobrado tanto na literalidade das penalidades quanto na regra de comunicação entre as esferas penal e administrativa. Lembre que a demissão a bem do serviço público por improbidade, corrupção ou abandono de cargo independe de condenação criminal prévia, e a absolvição criminal por "insuficiência de provas" (Art. 386, VII CPP) NÃO anula o PAD.',
      armadilhaBanca:
        'Afirmar que a absolvição do servidor na Justiça Criminal por falta de provas obriga a Prefeitura a reintegrá-lo no cargo (ERRADO — apenas inexistência do fato ou negativa de autoria vinculam a Administração).',
      questoesRelacionadasIds: ['exp-itz-est-02'],
    },
  ],

  'historia-geo-imperatriz-ma': [
    {
      id: 'mobilidade-urbana-biomas-maranhao',
      titulo: 'Mobilidade Urbana de Imperatriz e Geografia Física/Regional do Maranhão',
      subtitulo: 'Eixos Viários Estratégicos (BR-010, Av. Bernardo Sayão, Dorgival Pinheiro) e Transição Amazônica/Cerrado',
      artigosOuFundamentos: [
        'Eixos Viários de Imperatriz: Rodovia Belém-Brasília (BR-010, eixo estruturante norte-sul), Av. Bernardo Sayão, Av. Dorgival Pinheiro de Sousa (centro comercial), Av. Getúlio Vargas e Ponte Dom Afonso Felipe Gregory (ligação Imperatriz–São Miguel do Tocantins/TO)',
        'Região Metropolitana do Sudoeste Maranhense (RMSM): polarizada por Imperatriz, abrangendo municípios vizinhos como João Lisboa, Senador La Rocque, Davinópolis, Governador Edison Lobão, Ribamar Fiquene, Montes Altos e Buritirana',
        'Transição de Biomas no Maranhão: o estado situa-se na zona de transição entre Amazônia (Oeste/Noroeste, incluindo a região tocantina), Cerrado (Centro/Sul) e Caatinga/Mata dos Cocais (Leste — destaque para babaçu e carnaúba)',
        'Economia Regional: Imperatriz consolidou-se historicamente após os ciclos do arroz e da madeira como o 2º maior polo econômico do Maranhão, impulsionada por serviços, comércio atacadista, indústria de celulose (Suzano) e logística rodoviária/ferroviária (Ferrovia Norte-Sul nas proximidades)',
      ],
      resumoDoutrinario:
        'A FSADU adora contextualizar questões de História e Geografia de Imperatriz conectando aspectos urbanos e econômicos reais ao trabalho da Guarda Municipal e do Agente de Trânsito (SETRAN). Domine a localização da Ponte Dom Afonso Felipe Gregory sobre o Rio Tocantins (inaugurada em 2009 ligando Imperatriz ao Bico do Papagaio no Tocantins) e a posição do Maranhão como área de transição ecológica ("Meio-Norte" da Região Nordeste).',
      armadilhaBanca:
        'Afirmar que Imperatriz pertence à Região Norte do Brasil (pertence ao NORDESTE — Maranhão, sub-região do Meio-Norte) ou que o Rio Tocantins deságua no Rio São Francisco (deságua na foz amazônica / Baía de Marajó).',
      questoesRelacionadasIds: ['exp-itz-geo-01', 'exp-itz-geo-02'],
    },
  ],

  'raciocinio-logico-matematico': [
    {
      id: 'conjuntos-diagramas-quantificadores',
      titulo: 'Conjuntos, Diagramas Lógicos e Negação de Quantificadores',
      subtitulo: 'Diagramas de Venn (A ∪ B), Todo/Algum/Nenhum e a Regra PEA + Não para Negação',
      artigosOuFundamentos: [
        'Princípio da Inclusão-Exclusão (2 conjuntos): n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        'Negação de "TODO A é B" (universal afirmativa): "ALGUM A NÃO é B" / "Pelo menos um A não é B" / "Existe A que não é B" (NUNCA negar "Todo" com "Nenhum"!)',
        'Negação de "NENHUM A é B" (universal negativa): "ALGUM A é B" / "Pelo menos um A é B"',
        'Negação de "ALGUM A é B" (existencial afirmativa): "NENHUM A é B" (ou "Todo A não é B")',
        'Equivalência de Diagramas: "Todo A é B" significa que o círculo A está CONTIDO dentro do círculo B (mas NÃO significa que "Todo B é A"!)',
      ],
      resumoDoutrinario:
        'Questões de diagramas lógicos e negação de quantificadores aparecem em praticamente todas as provas de RLM da CEBRASPE e da FSADU. Use o mnemônico PEA (Pelo menos um, Existe, Algum): para negar um quantificador UNIVERSAL (Todo/Nenhum), troque por um EXISTENCIAL (PEA) e inverta o verbo (se era afirmativo, nega; se era "Nenhum", afirma).',
      mnemonicos: [
        {
          sigla: 'PEA + Inverte',
          significado: 'Pelo menos um / Existe / Algum',
          aplicacao: 'Negar "Todo guarda é concursado" = "Algum guarda NÃO é concursado" (PEA + não).',
        },
      ],
      armadilhaBanca:
        'Achar que a negação de "Todos os agentes foram aprovados" é "Nenhum agente foi aprovado". ERRADO! Basta UM único agente não ser aprovado para derrubar o "Todos".',
      questoesRelacionadasIds: ['exp-rlm-01'],
    },
    {
      id: 'matematica-porcentagem-regra-tres-combinatoria',
      titulo: 'Porcentagem, Regra de Três, Razão/Proporção e Probabilidade',
      subtitulo: 'Aumentos e Descontos Sucessivos, Grandezas Inversamente Proporcionais e Permutação/Combinação',
      artigosOuFundamentos: [
        'Aumentos e Descontos Sucessivos: NUNCA some porcentagens diretamente! Use fatores multiplicativos: +20% seguido de −20% resulta em 1,20 × 0,80 = 0,96 (queda líquida de 4%, não 0%!)',
        'Regra de Três Composta: compare cada grandeza com a incógnita — se Diretamente Proporcional (mais -> mais), mantém a fração; se Inversamente Proporcional (mais agentes -> menos horas), INVERTE a fração',
        'Arranjo (a ORDEM importa — ex.: pódio, senha, cargo de chefe e vice) vs Combinação (a ORDEM NÃO importa — ex.: formar equipe de patrulha de 3 guardas entre 8): C(n,p) = n! / [p!(n−p)!]',
        'Probabilidade Clássica: P(E) = Casos Favoráveis / Casos Possíveis; eventos independentes multiplicam-se (E = ×); eventos mutuamente exclusivos somam-se (OU = +)',
      ],
      resumoDoutrinario:
        'Na FSADU (GMI e SETRAN), matemática aplicada envolve problemas rápidos de porcentagem em multas/efetivo, regra de três inversamente proporcional (equipes vs tempo de operação) e contagem de escalas de plantão (combinação). Sempre verifique primeiro se a ordem altera o resultado antes de escolher entre Arranjo e Combinação.',
      armadilhaBanca:
        'Somar dois aumentos de 10% como 20% (na verdade 1,10 × 1,10 = 1,21 -> 21%) ou esquecer de inverter a fração quando o número de agentes aumenta e o tempo da tarefa diminui.',
      questoesRelacionadasIds: ['exp-rlm-02', 'exp-rlm-03'],
    },
  ],

  'informatica-seguranca-cibernetica': [
    {
      id: 'redes-protocolos-nuvem-navegadores',
      titulo: 'Redes de Computadores, Protocolos (TCP/IP, HTTPS, DNS, VPN) e Nuvem',
      subtitulo: 'Portas e Funções dos Protocolos de Internet, Criptografia TLS, IaaS/PaaS/SaaS e Navegação Privada',
      artigosOuFundamentos: [
        'HTTP (porta 80, texto claro) vs HTTPS (porta 443, HTTP + TLS/SSL com criptografia ponta-a-ponta e autenticação por certificado digital)',
        'Protocolos de E-mail: SMTP (envio/saída — "Sua Mensagem Tá Partindo"), POP3 (baixa e em regra apaga do servidor) e IMAP (sincroniza mensagens no servidor entre vários dispositivos)',
        'DNS (Domain Name System): traduz nomes amigáveis (ex.: imperatriz.ma.gov.br) em endereços IP; DHCP atribui endereços IP automaticamente na rede',
        'VPN (Virtual Private Network): cria túnel criptografado sobre rede pública (Internet) garantindo confidencialidade e acesso seguro a intranets corporativas/policiais',
        'Computação em Nuvem: IaaS (infraestrutura/servidores), PaaS (plataforma de desenvolvimento) e SaaS (software pronto como Gmail, Google Docs, Microsoft 365)',
      ],
      resumoDoutrinario:
        'Protocolos de rede e navegação segura estão presentes tanto na PCMA (CEBRASPE) quanto em Imperatriz (FSADU). Um clássico de prova sobre navegação anônima/privada: ela NÃO deixa você invisível para o provedor de internet, para a rede do trabalho ou para os sites visitados — ela apenas evita salvar histórico, cookies e cache localmente no computador após fechar a janela.',
      armadilhaBanca:
        'Afirmar que o modo anônimo do navegador oculta seu endereço IP ou impede que o administrador da rede veja os sites acessados (ERRADO — para criptografar o tráfego na rede usa-se VPN/HTTPS).',
      questoesRelacionadasIds: ['exp-info-01'],
    },
    {
      id: 'sistemas-operacionais-office-backup',
      titulo: 'Windows, Linux, Planilhas (Excel/Calc) e Estratégias de Backup',
      subtitulo: 'Atalhos Essenciais, Referência Absoluta ($), Funções SE/PROCV/CONT.SE e Tipos de Backup',
      artigosOuFundamentos: [
        'Planilhas (Excel/LibreOffice Calc): referência relativa (A1 muda ao copiar) vs referência absoluta ($A$1 trava linha e coluna); operador ":" indica intervalo contínuo (A1:A5) e ";" indica células isoladas (A1;A5)',
        'Funções campeãs de prova: SOMA, MÉDIA, MÁXIMO/MÍNIMO, SE(teste; verdadeiro; falso), CONT.SE(intervalo; critério) e PROCV/PROCX',
        'Atalhos Windows/Navegador: Ctrl+Shift+Esc (Gerenciador de Tarefas direto), Win+L (bloquear sessão), Ctrl+Shift+T (reabrir aba fechada), Alt+Tab (alternar janelas)',
        'Tipos de Backup: Completo (copia tudo e limpa atributo de arquivamento), Incremental (copia só o alterado desde o ÚLTIMO backup qualquer — mais rápido para gravar, restauração mais lenta) e Diferencial (copia tudo desde o último COMPLETO)',
      ],
      resumoDoutrinario:
        'Na FSADU, questões práticas de fórmulas de Excel/Calc (principalmente a diferença entre `: ` intervalo e `;` união, além da função `SE` e `MÉDIA`) e atalhos do Word/Writer caem com altíssima frequência. Lembre-se que no LibreOffice Writer (muito usado em órgãos públicos), "Salvar" é Ctrl+S e "Negrito" é Ctrl+B (ou Ctrl+N no Word em português).',
      armadilhaBanca:
        'Confundir `=SOMA(A1:A3)` (soma A1, A2 e A3) com `=SOMA(A1;A3)` (soma APENAS A1 e A3) ou inverter Incremental com Diferencial.',
      questoesRelacionadasIds: ['exp-info-02'],
    },
  ],

  'direitos-humanos-completo': [
    {
      id: 'uso-forca-regras-mandela-vulneraveis',
      titulo: 'Uso Progressivo da Força (ONU), Regras de Mandela e Grupos Vulneráveis',
      subtitulo: 'Princípios da Legalidade/Necessidade/Proporcionalidade, Súmula Vinculante 11 e Estatutos Protetivos',
      artigosOuFundamentos: [
        'Princípios Básicos da ONU sobre o Uso da Força e Armas de Fogo (1990) & Lei 13.060/2014: regidos pela Legalidade, Necessidade, Proporcionalidade, Moderação e Conveniência',
        'Lei 13.060/2014 (Art. 2º, parágrafo único): É vedado o uso de arma de fogo contra pessoa em FUGA que esteja desarmada ou que não represente risco imediato de morte ou de lesão grave aos agentes ou a terceiros',
        'Súmula Vinculante 11 (Algemas): só é lícito em casos de resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, justificado POR ESCRITO, sob pena de responsabilidade disciplinar/civil/penal e nulidade do ato',
        'Regras de Mandela (ONU): regras mínimas para tratamento de presos — proíbe tortura, solitária prolongada (> 15 dias) e obriga separação entre presos provisórios e condenados',
      ],
      resumoDoutrinario:
        'Direitos Humanos nas carreiras de segurança pública (PCMA e GMI) não é abstrato: foca diretamente na conduta policial legal. O agente deve priorizar instrumentos de menor potencial ofensivo (IMPO — Lei 13.060/14) sempre que não colocar em risco a integridade física ou psíquica dos agentes, reservando a força letal exclusivamente para defesa contra risco iminente de morte ou lesão grave.',
      armadilhaBanca:
        'Afirmar que o policial pode efetuar disparo de advertência ou atirar contra suspeito desarmado em fuga para impedir que escape de flagrante (vedado expressamente pela Lei 13.060/2014 e pelos Princípios da ONU).',
      questoesRelacionadasIds: ['exp-dh-01'],
    },
  ],

  'estatuto-pcma-leis-policiais': [
    {
      id: 'estatuto-servidores-maranhao-6107',
      titulo: 'Estatuto Geral dos Servidores do Maranhão (Lei Estadual nº 6.107/1994) — Comparativo PCMA',
      subtitulo: 'Aplicação Subsidiária à PCMA, Prazos de Posse/Exercício (30 + 30 dias) e Regime Disciplinar Estadual',
      artigosOuFundamentos: [
        'Aplicação subsidiária: O Estatuto da Polícia Civil do Maranhão (Lei Estadual nº 8.508/2006) rege as normas específicas da carreira policial, aplicando-se subsidiariamente a Lei Estadual nº 6.107/1994 (Estatuto dos Servidores Públicos Civis do MA)',
        'Prazos na Lei Estadual 6.107/94: Posse em 30 dias da publicação do ato de provimento (prorrogável por mais 30); Exercício em 30 DIAS contados da data da posse (atenção: diferente dos 15 dias da esfera federal/municipal!)',
        'Estágio Probatório (Art. 41 CF): 3 anos (36 meses) de efetivo exercício avaliados quanto à assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade',
        'Acúmulo com Magistério: servidor policial civil (cargo técnico/científico ou dedicação exclusiva conforme estatuto específico) sujeita-se às regras de acumulação do Art. 37, XVI da CF e às restrições de incompatibilidade horária e funcional da Lei 8.508/06',
      ],
      resumoDoutrinario:
        'Candidatos que prestam tanto PCMA quanto concursos municipais de Imperatriz frequentemente perdem pontos trocando o prazo de entrada em exercício: no Estado do Maranhão (Lei 6.107/94), o exercício ocorre em 30 dias após a posse; na União (Lei 8.112/90) e no Município de Imperatriz (Lei 1.593/2015), o prazo de exercício é de 15 dias.',
      armadilhaBanca:
        'Aplicar automaticamente o prazo de 15 dias da Lei 8.112/90 em questão que pergunta expressamente pelo Estatuto Estadual do Maranhão (Lei 6.107/94 — 30 dias).',
      questoesRelacionadasIds: ['exp-pcma-est-01'],
    },
  ],
};
