export interface EtapaEsquemaVisual {
  badge: string;
  titulo: string;
  detalhe: string;
  destaque?: boolean;
}

export interface EsquemaVisualModulo {
  id: string;
  titulo: string;
  subtitulo: string;
  tipo: 'fluxograma' | 'hierarquia' | 'pilares' | 'matriz-rapida';
  etapas: EtapaEsquemaVisual[];
  regraDeOuro: string;
}

export interface MnemonicoAvancadoItem {
  sigla: string;
  titulo: string;
  expansao: string;
  gatilhoProva: string;
  alertaBanca: string;
}

export interface CentralEsquemasModulo {
  moduloId: string;
  categoria: string;
  esquemas: EsquemaVisualModulo[];
  mnemonicosAvancados: MnemonicoAvancadoItem[];
}

export const ESQUEMAS_MNEMONICOS_POR_MODULO: Record<string, CentralEsquemasModulo> = {
  'direito-constitucional-seguranca': {
    moduloId: 'direito-constitucional-seguranca',
    categoria: 'Segurança Pública — Constitucional',
    esquemas: [
      {
        id: 'esq-domicilio',
        titulo: 'Fluxograma de Ingresso Domiciliar (Art. 5º, XI + Tema 280 STF)',
        subtitulo: 'Decisão rápida de legalidade em abordagem residencial',
        tipo: 'fluxograma',
        etapas: [
          { badge: '1º', titulo: 'Consentimento?', detalhe: 'Morador autorizou livremente (preferível gravar/testemunhas) → PODE dia ou noite.' },
          { badge: '2º', titulo: 'Exceções 24h', detalhe: 'Flagrante delito (com fundadas razões prévias), desastre ou socorro → PODE dia ou noite.', destaque: true },
          { badge: '3º', titulo: 'Mandado Judicial', detalhe: 'Somente com ordem escrita do juiz → EXCLUSIVAMENTE durante o DIA (Abuso: 21h–5h!).' },
          { badge: '4º', titulo: 'Sem exceções', detalhe: 'Ingresso ilegal = prova ilícita (Art. 157 CPP) + crime de abuso de autoridade.' },
        ],
        regraDeOuro: 'Denúncia anônima isolada NÃO autoriza invasão de domicílio sem diligências prévias (Tema 280 STF).',
      },
      {
        id: 'esq-art144',
        titulo: 'Arquitetura do Art. 144 da CF/88 (EC 142/2026 + STF)',
        subtitulo: 'Divisão de missões constitucionais entre os órgãos',
        tipo: 'pilares',
        etapas: [
          { badge: 'PF', titulo: 'Judiciária da União', detalhe: 'Exclusiva da União; fronteiras, drogas transnacionais, tráfico de pessoas e crimes federais.' },
          { badge: 'PRF', titulo: 'Ostensiva Federal', detalhe: 'Rodovias, ferrovias e hidrovias federais (EC 142/2026). A Polícia Ferroviária Federal foi revogada do texto.' },
          { badge: 'PC', titulo: 'Judiciária Estadual', detalhe: 'Dirigida por delegados de carreira; apura crimes comuns (exceto militares e federais).' },
          { badge: 'PM / CBM', titulo: 'Ostensiva & Defesa Civil', detalhe: 'Forças auxiliares e reserva do Exército; PM preserva ordem, CBM salva vidas e bens.' },
          { badge: 'PP', titulo: 'Polícia Penal (EC 104)', detalhe: 'Custódia, ordem, disciplina e segurança dos estabelecimentos penais; vinculada ao órgão administrador do sistema penal.', destaque: true },
          { badge: 'PMun', titulo: 'Polícia Municipal (§8º-A)', detalhe: 'Novidade da EC 142/2026: facultativa, natureza civil, policiamento ostensivo e comunitário com acreditação estadual.', destaque: true },
          { badge: 'GM', titulo: 'Guarda Municipal (§8º)', detalhe: 'Integra o SUSP (ADPF 995) e atua em policiamento comunitário (RE 608.588 STF).' },
        ],
        regraDeOuro: 'PC e PF = judiciária/investigação; PM = ostensiva; PRF = vias federais; PP = presídios; GM = bens, serviços e instalações + SUSP; polícia municipal = inciso VII, criação facultativa.',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'RAÇÃO',
        titulo: 'Inafiançáveis & Imprescritíveis',
        expansao: 'RAcismo (+ injúria racial, Lei 14.532/23) e AÇÃO de grupos armados contra a ordem constitucional.',
        gatilhoProva: 'Art. 5º, XLII e XLIV da CF/88.',
        alertaBanca: '3TH (Tortura, Tráfico, Terrorismo, Hediondos) NÃO são imprescritíveis — são inafiançáveis e insuscetíveis de graça ou anistia!',
      },
      {
        sigla: 'SO-CI-DI-VA-PLU',
        titulo: 'Fundamentos da República (Art. 1º)',
        expansao: 'SOberania, CIdadania, DIgnidade da pessoa humana, VAlores sociais do trabalho/livre iniciativa, PLUralismo político.',
        gatilhoProva: 'Não confundir Fundamentos (Art. 1º) com Objetivos (Art. 3º — verbos no infinitivo: CON-GA-ER-PRO).',
        alertaBanca: 'Se começar com verbo (erradicar, construir, garantir, promover) = é OBJETIVO, não fundamento!',
      },
      {
        sigla: 'MP3.COM',
        titulo: 'Cargos Privativos de Brasileiro Nato (Art. 12 §3º)',
        expansao: 'Ministro STF, Presidente/Vice da República, Presidente Câmara, Presidente Senado, Carreira diplomática, Oficial das Forças Armadas, Ministro de Estado da Defesa.',
        gatilhoProva: 'Cargos de alto risco à soberania nacional.',
        alertaBanca: 'Governador, Senador, Deputado, Juiz Federal e Delegado PF podem ser naturalizados!',
      },
    ],
  },

  'direito-penal-completo': {
    moduloId: 'direito-penal-completo',
    categoria: 'Segurança Pública — Penal',
    esquemas: [
      {
        id: 'esq-tripartite',
        titulo: 'Estrutura Tripartite do Crime (Teoria Finalista)',
        subtitulo: 'Se cair qualquer um dos três pilares, não há crime',
        tipo: 'hierarquia',
        etapas: [
          { badge: '1', titulo: 'Fato Típico', detalhe: 'Conduta + Resultado + Nexo Causal + Tipicidade (excluído por erro de tipo, coação física irresistível, insignificância).' },
          { badge: '2', titulo: 'Ilicitude (Antijuridicidade)', detalhe: 'Contradição com o ordenamento (excluída por Estado de Necessidade, Legítima Defesa, Estrito Cumprimento, Exercício Regular).' },
          { badge: '3', titulo: 'Culpabilidade', detalhe: 'Imputabilidade + Potencial consciência da ilicitude + Exigibilidade de conduta diversa.', destaque: true },
        ],
        regraDeOuro: 'Sem fato típico = fato atípico. Sem ilicitude = fato lícito. Sem culpabilidade = agente isento de pena: pela teoria tripartida, também não há crime.',
      },
      {
        id: 'esq-iter-criminis',
        titulo: 'Linha do Iter Criminis & Pontes do Direito Penal',
        subtitulo: 'Quando há tentativa, desistência voluntária ou arrependimento posterior',
        tipo: 'fluxograma',
        etapas: [
          { badge: 'C-P', titulo: 'Cogitação → Preparação', detalhe: 'Impuníveis em regra (exceto crimes autônomos como porte ilegal ou associação).' },
          { badge: 'E', titulo: 'Execução', detalhe: 'Ponte de Ouro (Art. 15): desistência voluntária/arrependimento eficaz = responde só pelos atos praticados.', destaque: true },
          { badge: 'C', titulo: 'Consumação', detalhe: 'Todos os elementos do tipo preenchidos (tentativa = não consuma por circunstância alheia!).' },
          { badge: 'PÓS', titulo: 'Arrependimento Posterior', detalhe: 'Ponte de Prata (Art. 16): sem violência/ameaça + reparação até recebimento da denúncia = reduz 1/3 a 2/3.' },
        ],
        regraDeOuro: 'Desistência = pode prosseguir mas não quer; Tentativa = quer prosseguir mas não consegue!',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'LUTA',
        titulo: 'Lugar e Tempo do Crime',
        expansao: 'Lugar = Ubiquidade (ação/omissão OU resultado, Art. 6º) | Tempo = Atividade (momento da ação/omissão, Art. 4º).',
        gatilhoProva: 'Aplicação da lei penal no tempo e no espaço.',
        alertaBanca: 'Inversão comum: dizer que o tempo adota a teoria do resultado.',
      },
      {
        sigla: 'E-L-E-E',
        titulo: 'Excludentes de Ilicitude (Art. 23 CP)',
        expansao: 'Estado de necessidade, Legítima defesa, Estrito cumprimento de dever legal, Exercício regular de direito.',
        gatilhoProva: 'Qualquer excesso doloso ou culposo é punível!',
        alertaBanca: 'Não há legítima defesa recíproca real — mas cabe legítima defesa contra excesso de legítima defesa.',
      },
      {
        sigla: 'E-S-S / C-P-R',
        titulo: 'Verbos dos Crimes Funcionais',
        expansao: 'Concussão (Art. 316) = EXIGIR | Corrupção Passiva (Art. 317) = SOLICITAR, RECEBER, ACEITAR promessa | Prevaricação (Art. 319) = sentimento/interesse PESSOAL.',
        gatilhoProva: 'Diferença entre crimes formais contra a Administração.',
        alertaBanca: 'Ceder a pedido/influência de outrem é corrupção passiva PRIVILEGIADA, nunca prevaricação!',
      },
    ],
  },

  'direito-processual-penal-completo': {
    moduloId: 'direito-processual-penal-completo',
    categoria: 'Segurança Pública — CPP',
    esquemas: [
      {
        id: 'esq-cadeia-custodia',
        titulo: '10 Etapas da Cadeia de Custódia (Art. 158-B CPP)',
        subtitulo: 'Divididas entre Fase Externa (local) e Fase Interna (central/laboratório)',
        tipo: 'fluxograma',
        etapas: [
          { badge: '1–4', titulo: 'Externa: Coleta Inicial', detalhe: 'Reconhecimento → Isolamento → Fixação → Coleta.' },
          { badge: '5–6', titulo: 'Externa: Acondicionamento', detalhe: 'Acondicionamento (lacre numerado) → Transporte.' },
          { badge: '7–9', titulo: 'Interna: Perícia', detalhe: 'Recebimento → Processamento → Armazenamento.', destaque: true },
          { badge: '10', titulo: 'Encerramento', detalhe: 'Descarte (respeitada a lei e, quando pertinente, com autorização judicial).' },
        ],
        regraDeOuro: 'Começa na preservação do local do crime ou em procedimentos policiais onde se detecte vestígio.',
      },
      {
        id: 'esq-flagrantes',
        titulo: 'Espécies de Flagrante & Legalidade (Art. 302 CPP)',
        subtitulo: 'Quem prende, prazos e validação na custódia',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'Próprio', titulo: 'Incisos I e II', detalhe: 'Está cometendo ou acaba de cometer a infração.' },
          { badge: 'Impróprio', titulo: 'Inciso III (Quase)', detalhe: 'Perseguido logo após em situação que faça presumir ser o autor.' },
          { badge: 'Ficto', titulo: 'Inciso IV (Presumido)', detalhe: 'Encontrado logo depois com armas, objetos ou papéis que presumam autoria.' },
          { badge: 'Ilegal', titulo: 'Preparado / Forjado', detalhe: 'Preparado = Súmula 145 STF (crime impossível) | Esperado / Diferido = LÍCITOS!', destaque: true },
        ],
        regraDeOuro: 'Audiência de custódia (por vídeo, como regra, desde a Lei 15.358/2026) e Nota de Culpa = até 24h! Juiz NÃO decreta preventiva de ofício (Pacote Anticrime).',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'SEIDO',
        titulo: 'Características do Inquérito Policial',
        expansao: 'Sigiloso (SV 14 STF), Escrito, Inquisitivo, Dispensável, Oficial / Oficioso (e Indisponível — Art. 17 CPP!).',
        gatilhoProva: 'Clássico das provas de PCMA, PC-TO, PF e PM.',
        alertaBanca: 'Delegado NUNCA pode mandar arquivar inquérito policial (Art. 17 CPP)!',
      },
      {
        sigla: 'RE-I-FI-CO-A-T-RE-PR-AR-DE',
        titulo: 'As 10 Etapas da Cadeia de Custódia',
        expansao: 'Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento, Transporte, Recebimento, Processamento, Armazenamento, Descarte.',
        gatilhoProva: 'Pacote Anticrime (Lei 13.964/19).',
        alertaBanca: 'Não confunda Fixação (descrever/fotografar o vestígio no local) com Acondicionamento (embalar individualmente).',
      },
    ],
  },

  'direito-administrativo-completo': {
    moduloId: 'direito-administrativo-completo',
    categoria: 'Segurança Pública — Administrativo',
    esquemas: [
      {
        id: 'esq-extincao-atos',
        titulo: 'Quadro de Extinção dos Atos Administrativos (Súmula 473 STF)',
        subtitulo: 'Quando anular, revogar, convalidar ou cassar',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'ANULA', titulo: 'Ilegalidade (ex tunc)', detalhe: 'Efeito retroativo. Pode ser feita pela própria Administração (autotutela) ou pelo Judiciário. Decadência: 5 anos (salvo má-fé).', destaque: true },
          { badge: 'REVOGA', titulo: 'Mérito (ex nunc)', detalhe: 'Conveniência/oportunidade sobre ato legal. SOMENTE pela própria Administração (jamais Judiciário!).' },
          { badge: 'CONVALIDA', titulo: 'Vício sanável', detalhe: 'Defeito de Competência (não exclusiva) ou Forma (não essencial) → efeitos ex tunc (FOCO).' },
          { badge: 'CASSA', titulo: 'Descumprimento', detalhe: 'Beneficiário descumpriu condições exigidas para manter o ato (ex.: perda de CNH/alvará).' },
        ],
        regraDeOuro: 'Motivo, Objeto e Finalidade são vícios INSANÁVEIS (não convalidam).',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'CO-FI-FO-MO-OB',
        titulo: 'Elementos do Ato Administrativo',
        expansao: 'COmpetência, FInalidade, FOrma (sempre vinculados) + MOtivo, OBjeto (podem ser discricionários = mérito).',
        gatilhoProva: 'Diferença entre ato vinculado e ato discricionário.',
        alertaBanca: 'Convalidação ("FO-CO") só alcança FOrma e COmpetência!',
      },
      {
        sigla: 'PATI',
        titulo: 'Atributos dos Atos Administrativos',
        expansao: 'Presunção de legitimidade/veracidade, Autoexecutoriedade, Tipicidade, Imperatividade.',
        gatilhoProva: 'Identificar quais atributos estão presentes em TODOS os atos.',
        alertaBanca: 'Autoexecutoriedade NÃO autoriza cobrança forçada de multa sem Judiciário!',
      },
      {
        sigla: 'O-C-F-S (Tema 532 STF)',
        titulo: 'Ciclo de Polícia e Delegação',
        expansao: 'Ordem (INDELEGÁVEL), Consentimento, Fiscalização e Sanção (delegáveis a estatal EP/SEM não concorrencial).',
        gatilhoProva: 'Multa de trânsito aplicada por empresa pública ou SEM municipal/estadual.',
        alertaBanca: 'Empresa privada com fins lucrativos JAMAIS recebe poder de polícia sancionatório!',
      },
    ],
  },

  'legislacao-penal-extravagante': {
    moduloId: 'legislacao-penal-extravagante',
    categoria: 'Segurança Pública — Leis Especiais',
    esquemas: [
      {
        id: 'esq-prazos-ip',
        titulo: 'Comparativo de Prazos do Inquérito Policial (Preso / Solto)',
        subtitulo: 'Diferença decisiva entre CPP, PF, Drogas e Crimes Populares',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'CPP', titulo: 'Regra Geral (Art. 10)', detalhe: '10 dias preso (prorrogável +15 pelo juiz de garantias) | 30 dias solto.' },
          { badge: 'PF', titulo: 'Justiça Federal (Lei 5.010)', detalhe: '15 dias preso (+15) | 30 dias solto.' },
          { badge: 'DROGAS', titulo: 'Lei nº 11.343/06 (Art. 51)', detalhe: '30 dias preso (duplicável → 60) | 90 dias solto (duplicável → 180).', destaque: true },
          { badge: 'POPULAR', titulo: 'Economia Popular (1.521/51)', detalhe: '10 dias preso | 10 dias solto.' },
        ],
        regraDeOuro: 'Associação: para o tráfico (Art. 35) = 2+ pessoas | criminosa (CP 288) = 3+ | ORCRIM (12.850) = 4+ pessoas!',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: '2 - 3 - 4 (Associações)',
        titulo: 'Número Mínimo de Agentes',
        expansao: '2+ = Associação para o tráfico (11.343) | 3+ = Associação criminosa (CP 288) | 4+ = Organização Criminosa (12.850).',
        gatilhoProva: 'Pegadinha recorrente em PC, PF e PM.',
        alertaBanca: 'Tráfico privilegiado (Art. 33 §4º) NÃO é crime hediondo (STF HC 118.533 e LEP Art. 112 §5º)!',
      },
      {
        sigla: 'P-B-C (Abuso 13.869/19)',
        titulo: 'Dolo Específico Obrigatório',
        expansao: 'Prejudicar outrem, Beneficiar a si/terceiro, ou agir por mero Capricho/satisfação pessoal.',
        gatilhoProva: 'Sem dolo específico NÃO existe crime de abuso de autoridade.',
        alertaBanca: 'A perda do cargo na Lei 13.869 NÃO é automática (exige reincidência específica + motivação)!',
      },
    ],
  },

  'ctb-legislacao-transito': {
    moduloId: 'ctb-legislacao-transito',
    categoria: 'Trânsito — CTB',
    esquemas: [
      {
        id: 'esq-penalidade-medida',
        titulo: 'Penalidades (Art. 256) vs Medidas Administrativas (Art. 269)',
        subtitulo: 'Diferença imediata pelo macete do "R" e do "T"',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'MEDIDAS', titulo: 'Começam com R ou T (Art. 269)', detalhe: 'Retenção, Remoção, Recolhimento (CNH/CRLV), Transbordo, Teste de alcoolemia.', destaque: true },
          { badge: 'PENAS', titulo: 'Impostas pela autoridade (Art. 256)', detalhe: 'Advertência por escrito, Multa, Suspensão, Cassação da CNH/PPD, Frequência em curso.' },
          { badge: 'PONTOS', titulo: 'Natureza & Pontuação', detalhe: 'Leve = 3 | Média = 4 | Grave = 5 | Gravíssima = 7 pontos.' },
          { badge: 'LIMITE', titulo: 'Suspensão (Lei 14.071/20)', detalhe: '20 pts (2+ gravíssimas) | 30 pts (1 gravíssima) | 40 pts (0 gravíssima ou EAR!).' },
        ],
        regraDeOuro: 'Medida administrativa: autoridade de trânsito ou seus agentes, na via (art. 269). Penalidade: só a autoridade, após processo (art. 256)!',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'R ou T (Art. 269)',
        titulo: 'Medidas Administrativas',
        expansao: 'Retenção, Remoção, Recolhimento (CNH, PPD, CRLV e animais), Transbordo do excesso de carga, Realização de teste de alcoolemia e de exames.',
        gatilhoProva: 'Qualquer alternativa que comece com "R" ou "T" = Medida Administrativa.',
        alertaBanca: 'A "apreensão do veículo" foi REVOGADA pela Lei 13.281/2016 — cuidado com pegadinhas antigas!',
      },
      {
        sigla: '20 / 30 / 40 (EAR)',
        titulo: 'Limite de Pontos em 12 Meses',
        expansao: '20 pts = 2+ gravíssimas | 30 pts = 1 gravíssima | 40 pts = 0 gravíssima (ou qualquer condutor EAR).',
        gatilhoProva: 'Atualização definitiva da Lei nº 14.071/2020.',
        alertaBanca: 'Condutor com EAR (Exerce Atividade Remunerada) tem teto de 40 pontos independentemente da gravidade!',
      },
    ],
  },

  'sutran-detran-engenharia-fiscalizacao': {
    moduloId: 'sutran-detran-engenharia-fiscalizacao',
    categoria: 'Trânsito — DETRAN & SUTRAN',
    esquemas: [
      {
        id: 'esq-art89-sinalizacao',
        titulo: 'Hierarquia de Sinalização & Velocidades (Arts. 61 e 89 CTB)',
        subtitulo: 'Qual comando obedecer primeiro na via pública',
        tipo: 'hierarquia',
        etapas: [
          { badge: '1º', titulo: 'Ordens do Agente', detalhe: 'Apito e gestos sobrepõem-se inclusive ao semáforo vermelho!', destaque: true },
          { badge: '2º', titulo: 'Semáforo', detalhe: 'Indicações luminosas vencem placas verticais e faixas horizontais.' },
          { badge: '3º', titulo: 'Demais Sinais', detalhe: 'Placas (R-1 octogonal, R-2 triangular, advertência amarela) e pintura horizontal.' },
          { badge: '4º', titulo: 'Normas Gerais', detalhe: 'Urbanas T-A-C-L: 80 / 60 / 40 / 30 km/h | Rurais: 110/90 dupla, 100/90 simples, 60 estrada.' },
        ],
        regraDeOuro: 'Notificação da autuação (NA) deve ser expedida em até 30 dias da infração, sob pena de arquivamento do AIT.',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'T-A-C-L (80-60-40-30)',
        titulo: 'Velocidades Urbanas Sem Placa',
        expansao: 'Trânsito rápido (80) → Arterial (60) → Coletora (40) → Local (30).',
        gatilhoProva: 'Art. 61 do CTB: a via sem placa segue estes limites.',
        alertaBanca: 'Velocidade mínima é SEMPRE metade da máxima (Art. 62)!',
      },
      {
        sigla: 'DETRAN = DOC | SUTRAN = VIA',
        titulo: 'Art. 22 vs Art. 24 (CTB)',
        expansao: 'DETRAN cuida de CNH, registro, licenciamento e vistoria; SUTRAN/Município cuida de circulação, estacionamento, parada e sinalização urbana.',
        gatilhoProva: 'Competências do SNT após Lei 14.599/2023.',
        alertaBanca: 'Lembre da competência concorrente de fiscalização de embriaguez e infrações de segurança viária (Lei 14.599/23).',
      },
    ],
  },

  'direito-militar-estadual-14751': {
    moduloId: 'direito-militar-estadual-14751',
    categoria: 'Carreiras Militares — 14.751/23',
    esquemas: [
      {
        id: 'esq-militares-quadro',
        titulo: 'Mapa Estatutário Militar (MA × TO × PI × CE)',
        subtitulo: 'Nunca misture o número da lei estadual na prova!',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'MA', titulo: 'PMMA / CBMMA / CFO', detalhe: 'Estatuto MA: Lei nº 6.513/1995 (diferente da PCMA Lei 8.508/06!).' },
          { badge: 'TO', titulo: 'PMTO', detalhe: 'Estatuto TO: Lei nº 2.578/2012 + LC 128/21 (diferente da PC-TO Lei 3.461/19!).' },
          { badge: 'PI', titulo: 'PMPI', detalhe: 'Estatuto PI: Lei nº 3.808/1981.' },
          { badge: 'CE', titulo: 'PMCE', detalhe: 'Estatuto CE: Lei nº 13.729/06 + Código Disciplinar Lei 13.407/03.', destaque: true },
        ],
        regraDeOuro: 'Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'ADI PROCEDENTE',
        titulo: 'Lei nº 13.967/2019',
        expansao: 'A impugnação foi acolhida: a Lei nº 13.967/2019 foi declarada inconstitucional pelo STF.',
        gatilhoProva: 'Se a questão disser que o STF confirmou a proibição federal, inverta o raciocínio.',
        alertaBanca: 'Não conclua que a decisão autoriza punição sem lei ou sem defesa.',
      },
      {
        sigla: '14.751 = ORGÂNICA MILITAR',
        titulo: 'Lei Orgânica Nacional das PMs e CBMs',
        expansao: '14.751/23 (Militares: PM/CBM) ≠ 14.735/23 (Polícias Civis)!',
        gatilhoProva: 'Diferenciação clássica entre provas militares e civis.',
        alertaBanca: 'Troca comum: o final 751 (militar) por 735 (civil) no enunciado.',
      },
    ],
  },

  'aph-combate-incendio-cbmma': {
    moduloId: 'aph-combate-incendio-cbmma',
    categoria: 'Bombeiros Militar — CBMMA',
    esquemas: [
      {
        id: 'esq-tetraedro-fogo',
        titulo: 'Tetraedro do Fogo & Extintores (Classes A / B / C / D / K)',
        subtitulo: 'Qual agente extintor aplicar sem agravar o sinistro',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'A', titulo: 'Sólidos (deixam brasa)', detalhe: 'Papel, madeira, tecido → Água (resfriamento) ou Pó ABC.' },
          { badge: 'B', titulo: 'Líquidos/Gases inflamáveis', detalhe: 'Gasolina, óleo, GLP → Pó BC/ABC ou CO₂; espuma só em líquidos.', destaque: true },
          { badge: 'C', titulo: 'Equipamentos energizados', detalhe: 'Quadros elétricos → CO₂ ou Pó BC/ABC (NUNCA água!).' },
          { badge: 'D / K', titulo: 'Metais / Cozinha', detalhe: 'D = metais pirofóricos (pó especial) | K = óleos e gorduras de cozinha (acetato de potássio).' },
        ],
        regraDeOuro: '4 elementos do Tetraedro: Combustível + Comburente (O₂) + Calor + Reação em Cadeia.',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'X-A-B-C-D-E',
        titulo: 'Avaliação Primária no Trauma (PHTLS)',
        expansao: 'X = hemorragia exsanguinante | A = vias aéreas + cervical | B = respiração | C = circulação | D = neurológico (Glasgow) | E = exposição/hipotermia.',
        gatilhoProva: 'Protocolo de APH em CBMMA, PM e Enfermagem.',
        alertaBanca: 'O "X" vem ANTES da via aérea quando há sangramento maciço externo!',
      },
      {
        sigla: 'A-B-C-D-K',
        titulo: 'Classes de incêndio',
        expansao: 'A = Água/sólido | B = Barril/líquido | C = Choque/elétrico | D = Diferentes metais | K = Kitchen/cozinha.',
        gatilhoProva: 'Associação imediata para não confundir B com C.',
        alertaBanca: 'Ao desligar a energia, o incêndio deixa de ser classe C e passa a ser tratado pelo material que queima, A ou B.',
      },
    ],
  },

  'estatuto-guardas-13022': {
    moduloId: 'estatuto-guardas-13022',
    categoria: 'Segurança Pública — Guardas',
    esquemas: [
      {
        id: 'esq-13022',
        titulo: 'Estatuto Geral das Guardas (Lei 13.022/14 + STF)',
        subtitulo: 'Princípios mínimos, controle e teses vinculantes',
        tipo: 'pilares',
        etapas: [
          { badge: 'Art. 3º', titulo: '5 Princípios Mínimos', detalhe: 'Direitos humanos, preservação da vida, patrulhamento preventivo, compromisso com evolução social, uso progressivo da força.' },
          { badge: 'Art. 13', titulo: 'Controle Interno & Externo', detalhe: 'Corregedoria (interno, >50 servidores ou armada) + Ouvidoria independente (externo, mandato!).' },
          { badge: 'STF', titulo: 'ADPF 995 & RE 608.588', detalhe: 'GM integra o SUSP e faz policiamento ostensivo comunitário (sem função de polícia judiciária!).', destaque: true },
        ],
        regraDeOuro: 'Porte de arma vale para todas as GMs independentemente do número de habitantes (ADC 38 / ADI 5538 STF).',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'P-D-E-V-U',
        titulo: 'Os 5 Princípios do Art. 3º (Lei 13.022/14)',
        expansao: 'Patrulhamento preventivo, Direitos humanos, Evolução social, preservação da Vida, Uso progressivo da força.',
        gatilhoProva: 'Tema do edital da Guarda Municipal de Imperatriz.',
        alertaBanca: 'GM NÃO pode usar patente/denominação militar idêntica às das Forças Armadas/PM (Art. 19)!',
      },
    ],
  },

  'execucao-penal': {
    moduloId: 'execucao-penal',
    categoria: 'Segurança Pública — Polícia Penal',
    esquemas: [
      {
        id: 'esq-lep-progressao',
        titulo: 'Progressão de Regime na LEP (Art. 112, redação de 2026)',
        subtitulo: 'Percentuais das Leis nº 15.358/2026 e nº 15.402/2026',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: '1/6 · 20%', titulo: 'Sem violência / grave ameaça', detalhe: '1/6 da pena (regra geral) | 20% reincidente.' },
          { badge: '25–30%', titulo: 'Com violência / grave ameaça', detalhe: '25% primário | 30% reincidente.' },
          { badge: '70–75%', titulo: 'Hediondo (primário)', detalhe: '70% primário | 75% com morte, feminicídio, comando de organização ultraviolenta (os três sem livramento) ou milícia privada.' },
          { badge: '80–85%', titulo: 'Hediondo (reincidente)', detalhe: '80% reincidente em hediondo | 85% reincidente com morte (sem livramento).', destaque: true },
        ],
        regraDeOuro: 'Remição: 1 dia de pena a cada 12h de estudo (divididas em ≥ 3 dias) ou 3 dias de trabalho!',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: '1/6-20 / 25-30 / 70-75-80-85',
        titulo: 'Escala de Progressão LEP',
        expansao: 'Comuns (1/6, 20, 25, 30) | Hediondos (70, 75, 80, 85).',
        gatilhoProva: 'Fatos a partir de 25/3/2026. Para fatos anteriores valem 40, 50, 55, 60 e 70% (a lei mais grave não retroage).',
        alertaBanca: 'Tráfico privilegiado é crime comum (1/6 para o primário), NUNCA hediondo!',
      },
    ],
  },

  'enfermagem-sus-legislacao': {
    moduloId: 'enfermagem-sus-legislacao',
    categoria: 'Saúde — SUS & Ética COFEN',
    esquemas: [
      {
        id: 'esq-sus-controle',
        titulo: 'Arquitetura do SUS & Controle Social (Leis 8.080 e 8.142)',
        subtitulo: 'Doutrinários, paridade e instâncias colegiadas',
        tipo: 'pilares',
        etapas: [
          { badge: 'U-I-E', titulo: 'Doutrinários', detalhe: 'Universalidade (todos), Integralidade (prevenção→cura) e Equidade (mais a quem mais precisa).' },
          { badge: '4 ANOS', titulo: 'Conferência de Saúde', detalhe: 'Avalia a situação sanitária e propõe diretrizes de políticas públicas.' },
          { badge: 'PERM.', titulo: 'Conselho de Saúde', detalhe: 'Permanente, DELIBERATIVO e paritário: 50% usuários (lei) | 25% trabalhadores | 25% gestores/prestadores (Resolução CNS nº 453/2012).', destaque: true },
          { badge: 'COFEN', titulo: 'Penalidades (564/17)', detalhe: 'COREN: advertência, multa, censura, suspensão (90d) | COFEN exclusivo: CASSAÇÃO (30 anos).' },
        ],
        regraDeOuro: 'Saúde é direito de todos sem contribuição prévia; iniciativa privada entra de forma complementar (preferência filantrópicas).',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'FC-PR-CP',
        titulo: '6 Requisitos para Repasse Fundo a Fundo (Art. 4º Lei 8.142)',
        expansao: 'Fundo de saúde, Conselho de saúde, Plano de saúde, Relatório de gestão, Contrapartida, PCCS.',
        gatilhoProva: 'Comum em provas municipais.',
        alertaBanca: 'Conselho de Saúde é DELIBERATIVO (nunca apenas consultivo)!',
      },
      {
        sigla: 'AM-C-SC',
        titulo: '5 Penalidades do Código de Ética (COFEN 564/17)',
        expansao: 'Advertência verbal, Multa (1–10 anuidades), Censura, Suspensão (até 90 dias), Cassação (até 30 anos).',
        gatilhoProva: 'Hierarquia sancionatória na Enfermagem.',
        alertaBanca: 'Somente o COFEN (Federal) tem competência para aplicar CASSAÇÃO!',
      },
    ],
  },

  'enfermagem-pratica-calculos-pni': {
    moduloId: 'enfermagem-pratica-calculos-pni',
    categoria: 'Saúde — Biossegurança & PNI',
    esquemas: [
      {
        id: 'esq-precaucoes-vacinas',
        titulo: 'Precauções Respiratórias & Rede de Frio PNI',
        subtitulo: 'Diferença vital para nunca errar questão de sala de vacina e isolamento',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'CONTATO', titulo: 'Luvas + Avental', detalhe: 'MRSA, KPC, escabiose, C. difficile (lavar com água e sabão!).' },
          { badge: 'GOTÍCULAS', titulo: 'Máscara Cirúrgica', detalhe: 'Meningite meningocócica, coqueluche, influenza, rubéola, caxumba.' },
          { badge: 'AEROSSÓIS', titulo: 'N95/PFF2 + Pressão Neg.', detalhe: 'Tuberculose bacilífera, Sarampo e Varicela (paciente usa cirúrgica no transporte).', destaque: true },
          { badge: 'PNI', titulo: 'Sala Local: +2°C a +8°C', detalhe: 'Ideal +5°C. BCG = ID braço direito; Tríplice/FA = SC; Penta/HepB/dTpa = IM.' },
        ],
        regraDeOuro: 'Braden BAIXA = ALTO risco de LPP (≤ 12 alto risco). Não massagear proeminências hiperemiadas!',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'T-S-V = N95',
        titulo: 'Precaução por Aerossóis',
        expansao: 'Tuberculose pulmonar, Sarampo e Varicela exigem máscara N95/PFF2.',
        gatilhoProva: 'Precauções por via de transmissão.',
        alertaBanca: 'Meningite bacteriana é GOTÍCULAS (cirúrgica), não aerossóis!',
      },
      {
        sigla: 'B-D-I (BCG)',
        titulo: 'Via e Local da BCG',
        expansao: 'BCG = Braço Direito, Intradérmica (15°, bisel para cima, ao nascer).',
        gatilhoProva: 'Imunizações pediátricas na UBS.',
        alertaBanca: 'Tríplice viral é vacina viva atenuada — contraindicada em gestantes!',
      },
    ],
  },

  'enfermagem-medicacao-urgencia': {
    moduloId: 'enfermagem-medicacao-urgencia',
    categoria: 'Saúde — Cálculos & Urgência',
    esquemas: [
      {
        id: 'esq-calculo-rcp',
        titulo: 'Painel de Cálculo de Gotejamento, RCP & Manchester',
        subtitulo: 'Resumo exato para resolver questões de conta e emergência em segundos',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'GTS/MIN', titulo: 'Macrogotas (horas)', detalhe: 'G = Volume (mL) ÷ (Tempo em h × 3). Em minutos: (V × 20) ÷ min.', destaque: true },
          { badge: 'MCGTS', titulo: 'Microgotas (horas)', detalhe: 'M = Volume (mL) ÷ Tempo em h (equivale a macrogotas × 3 = mL/h).' },
          { badge: 'RCP', titulo: 'Adulto vs Pediátrico', detalhe: '100–120/min | 5–6 cm | Adulto 30:2 | Pediátrico 15:2 (2 soc.). Chocáveis: FV/TVsp.' },
          { badge: 'RISCO', titulo: 'Manchester (minutos)', detalhe: 'Vermelho 0 | Laranja 10 | Amarelo 60 | Verde 120 | Azul 240.' },
        ],
        regraDeOuro: 'Dengue: PROIBIDO AAS e AINEs (ibuprofeno). AME: 0–6 meses sem água ou chá. Teste do pezinho: 3º–5º dia!',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'V / 3T',
        titulo: 'Macrogotas em Horas',
        expansao: 'Volume (mL) dividido por 3 vezes o Tempo em horas.',
        gatilhoProva: 'Confira se o enunciado pede gotas ou microgotas antes de marcar!',
        alertaBanca: 'Trocar 1 L por 100 mL ou esquecer de converter g em mg anula toda a conta.',
      },
      {
        sigla: '0-10-60-120-240',
        titulo: 'Protocolo de Manchester',
        expansao: 'Vermelho (0), Laranja (10), Amarelo (60), Verde (120), Azul (240 minutos).',
        gatilhoProva: 'Classificação de risco em UPA e pronto-socorro.',
        alertaBanca: 'Priorização é pela gravidade clínica (equidade), nunca por ordem de chegada.',
      },
    ],
  },

  'lingua-portuguesa-completa': {
    moduloId: 'lingua-portuguesa-completa',
    categoria: 'Núcleo Comum — Português',
    esquemas: [
      {
        id: 'esq-crase-fluxo',
        titulo: 'Teste Rápido de 3 Segundos da Crase',
        subtitulo: 'Regras de acento grave que mais aparecem em prova',
        tipo: 'fluxograma',
        etapas: [
          { badge: '1º', titulo: 'Troque por Masculino', detalhe: 'Se virar "AO" → tem crase! Se virar "O" ou "A" simples → sem crase.', destaque: true },
          { badge: '2º', titulo: 'Proibições Categóricas', detalhe: 'Antes de masculino, verbo, pronome de tratamento (exceto Sra/Srta/Dona), palavras repetidas e "a" no singular + plural!' },
          { badge: '3º', titulo: 'Facultativas', detalhe: 'ATÉ A SUA MARIA (depois de "até", antes de possessivo feminino singular e nome próprio feminino).' },
        ],
        regraDeOuro: 'Cidades/lugares: "Vou A, volto DA → crase há! Vou A, volto DE → crase pra quê?"',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'ATÉ A SUA MARIA',
        titulo: 'Crase Facultativa',
        expansao: 'Após preposição "ATÉ", antes de pronome possessivo feminino singular ("SUA"), antes de nome próprio feminino ("MARIA").',
        gatilhoProva: 'Aparece em reescritas que inserem ou retiram o acento grave.',
        alertaBanca: 'Se o possessivo estiver no plural ("suas") antes de substantivo plural, a crase torna-se obrigatória ou zero conforme artigo!',
      },
    ],
  },

  'raciocinio-logico-matematico': {
    moduloId: 'raciocinio-logico-matematico',
    categoria: 'Núcleo Comum — RLM',
    esquemas: [
      {
        id: 'esq-rlm-condicional',
        titulo: 'Mapa da Condicional (P → Q): Negação vs Equivalência',
        subtitulo: 'Não misture MANÉ com NEYMAR na hora da prova!',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'NEGAR', titulo: 'MANÉ (P ∧ ~Q)', detalhe: 'Mantém a primeira E Nega a segunda. Atenção: nunca sobra "se... então" na negação!', destaque: true },
          { badge: 'EQUIV. 1', titulo: 'Contrapositiva (~Q → ~P)', detalhe: 'Inverte as duas e nega as duas, mantendo o "se... então".' },
          { badge: 'EQUIV. 2', titulo: 'NEYMAR (~P ∨ Q)', detalhe: 'Nega a primeira OU Mantém a segunda.' },
          { badge: 'DE MORGAN', titulo: 'Negar E / OU', detalhe: '~(P ∧ Q) ≡ ~P ∨ ~Q | ~(P ∨ Q) ≡ ~P ∧ ~Q.' },
        ],
        regraDeOuro: 'A condicional (P → Q) SÓ é FALSA quando a 1ª é VERDADEIRA e a 2ª é FALSA ("Vera Fischer é Falsa").',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'MANÉ vs NEYMAR',
        titulo: 'Negação vs Equivalência da Condicional',
        expansao: 'Negação = MANÉ (Mantém E Nega) | Equivalência = NEYMAR (NEga Y/ou Mantém).',
        gatilhoProva: 'Compare com a tabela-verdade se a banca trocar o conectivo.',
        alertaBanca: 'Trocar "e" por "ou" transforma uma negação em equivalência!',
      },
    ],
  },

  'informatica-seguranca-cibernetica': {
    moduloId: 'informatica-seguranca-cibernetica',
    categoria: 'Núcleo Comum — Informática',
    esquemas: [
      {
        id: 'esq-backup-cid',
        titulo: 'Pilares CID & Tipos de Backup',
        subtitulo: 'Segurança da informação cobrada em todas as carreiras',
        tipo: 'matriz-rapida',
        etapas: [
          { badge: 'C-I-D', titulo: 'Atributos de Segurança', detalhe: 'Confidencialidade (sigilo/cripto), Integridade (hash/sem alteração), Disponibilidade (backup/redundância).' },
          { badge: 'FULL', titulo: 'Completo', detalhe: 'Copia TUDO e desmarca (limpa) o atributo de arquivamento.' },
          { badge: 'INCR.', titulo: 'Incremental', detalhe: 'Copia o alterado desde o último completo OU incremental e LIMPA o atributo (mais rápido; restaura vários).', destaque: true },
          { badge: 'DIF.', titulo: 'Diferencial', detalhe: 'Copia tudo desde o último COMPLETO e NÃO limpa o atributo (restaura só 2: completo + último dif.).' },
        ],
        regraDeOuro: 'Ransomware sequestra/criptografa dados (ataque à disponibilidade); Phishing engana o usuário via link falso.',
      },
    ],
    mnemonicosAvancados: [
      {
        sigla: 'A-C-I-D-N',
        titulo: 'Princípios de Segurança da Informação',
        expansao: 'Autenticidade, Confidencialidade, Integridade, Disponibilidade, Não repúdio (irretratabilidade).',
        gatilhoProva: 'Assinatura digital garante Autenticidade, Integridade e Não repúdio (NÃO confidencialidade sozinha!).',
        alertaBanca: 'Para garantir Confidencialidade usa-se CRIPTOGRAFIA com a chave pública do destinatário.',
      },
    ],
  },
};

export function obterEsquemasModulo(moduloId: string): CentralEsquemasModulo | undefined {
  return ESQUEMAS_MNEMONICOS_POR_MODULO[moduloId];
}

export function listarResumoEsquemas(): { totalEsquemas: number; totalMnemonicos: number; totalModulosCobertos: number } {
  const valores = Object.values(ESQUEMAS_MNEMONICOS_POR_MODULO);
  return {
    totalModulosCobertos: valores.length,
    totalEsquemas: valores.reduce((acc, m) => acc + m.esquemas.length, 0),
    totalMnemonicos: valores.reduce((acc, m) => acc + m.mnemonicosAvancados.length, 0),
  };
}
