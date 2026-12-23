import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Complementos doutrinários e pegadinhas extras para os 18 tópicos de Trânsito:
 * - CTB / Lei 9.503/1997 e reformas 14.071/20, 14.229/21 e 14.599/23 (10)
 * - Resoluções CONTRAN (918, 973, 985/MBFT, 996, 1.031) e Segurança Viária (8)
 */
export const TEORIA_MESTRE_TRANSITO: Record<string, ComplementoMestreTopico> = {
  // === CTB — LEI 9.503/1997 (10) ===
  'ctb-penalidades-medidas-adm': {
    secoesExtras: [
      {
        titulo: '4. Taxonomia Legal: Penalidades (Art. 256) vs. Medidas Administrativas (Art. 269)',
        conteudo:
          'A distinção entre penalidades e medidas administrativas é a pegadinha número 1 das provas de trânsito. Penalidades (art. 256 — exigem prévio processo administrativo com contraditório e ampla defesa; mnemônico "M-A-S-C-F"): (I) advertência por escrito; (II) multa; (III) suspensão do direito de dirigir; (V) cassação da CNH; (VI) cassação da PPD; (VII) frequência obrigatória em curso de reciclagem. (Atenção: o inciso IV, apreensão do veículo, foi REVOGADO pela Lei 13.281/2016!). Já as medidas administrativas (art. 269 — mnemônico "R-R-R-R-T-R-R-R-T-R-R", quase todas começam com R ou T!) são atos de polícia imediatos e cautelares aplicados pelo agente na via: retenção do veículo, remoção do veículo, recolhimento da CNH/PPD/CRV/CRLV, transbordo do excesso de carga, realização de teste de dosagem de alcoolemia e recolhimento de animais.',
        pontosChave: [
          'Penalidade = processo administrativo prévio (exceto advertência? Não: advertência também segue o art. 267!).',
          'Apreensão do veículo (art. 256, IV): REVOGADA desde 2016 (não existe mais como penalidade!).',
          'Advertência por escrito (art. 267, Lei 14.071/2020): DEVER (vinculado!) para infração leve ou média se infrator NÃO tiver cometido nenhuma outra infração nos últimos 12 meses.',
        ],
      },
      {
        titulo: '5. Retenção vs. Remoção, Desconto SNE e Natureza Jurídica',
        conteudo:
          'Retenção do veículo (art. 270) destina-se a sanar irregularidade NO LOCAL (ex.: cinto quebrado, farol queimado). Se não for sanada no local e o veículo oferecer condições de segurança, poderá ser liberado mediante recolhimento do documento/registro de prazo (até 30 dias — art. 270, §2º pós-Lei 14.071/2020) ou, se não houver segurança, removido ao pátio. A remoção (art. 271) leva o veículo diretamente ao depósito/pátio (ex.: estacionar em vaga de idoso/PcD sem credencial ou bloqueando guia rebaixada) e, se não reclamado em 60 dias, pode ir a leilão (art. 328). Já o desconto da multa paga até o vencimento (art. 284): 20% na regra geral ou 40% se o infrator optar pelo Sistema de Notificação Eletrônica (SNE) e abrir mão de defesa prévia/recurso.',
        pontosChave: [
          'Lei 14.071/2020: advertência por escrito deixou de ser faculdade ("poderá") e virou obrigação ("deverá").',
          'Pagamento com 40% de desconto (SNE): exige renúncia à apresentação de defesa prévia e recursos.',
          'Prazo para restituição de veículo removido sem licenciamento → leilão após 60 dias (art. 328 CTB).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A advertência por escrito (art. 267 do CTB, com redação da Lei 14.071/2020) é ato vinculado ("deverá") para infrações leves ou médias quando não houver outra infração nos últimos 12 meses.',
        pegadinha: 'Dizer que a advertência por escrito aplica-se a infrações graves ou que é mera faculdade discricionária da autoridade.',
      },
      {
        certo: 'A apreensão do veículo foi revogada do rol de penalidades do art. 256 do CTB pela Lei 13.281/2016, permanecendo a remoção como medida administrativa (art. 269, II).',
        pegadinha: 'Classificar a "apreensão do veículo" como penalidade vigente no CTB ou confundir retenção com remoção.',
      },
    ],
  },

  'ctb-alcool-recusa-crimes': {
    secoesExtras: [
      {
        titulo: '4. Tolerância Zero (Art. 165) vs. Recusa ao Bafômetro (Art. 165-A) vs. Crime (Art. 306)',
        conteudo:
          'Domine a tabela de três degraus da Lei Seca: (1) Infração administrativa art. 165 (dirigir sob influência de álcool/substância psicoativa): qualquer concentração de álcool ≥ 0,05 mg/L no etilômetro (descontada a margem de erro metrológico de 0,04 mg/L do Inmetro!) ou pelo menos dois sinais de alteração psicomotora → gravíssima × 10 (R$ 2.934,70), suspensão de 12 meses e retenção do veículo até condutor habilitado. O CTB ainda prevê o recolhimento da CNH, mas o art. 12 da Resolução CONTRAN nº 1.031/2026 diz que o agente não o promove. Se reincidente em 12 meses → multa × 20 (R$ 5.869,40) e cassação! (2) Recusa ao teste (art. 165-A): MESMAS penalidades e medidas do art. 165! No Tema 1.079 da Repercussão Geral (STF), foi declarada CONSTITUCIONAL a multa do art. 165-A (não viola o direito ao silêncio/nemo tenetur). (3) Crime de embriaguez ao volante (art. 306): exige concentração ≥ 0,34 mg/L no etilômetro (0,3 mg/L após desconto) ou ≥ 6 dg/L de sangue ou sinais comprovados de capacidade psicomotora alterada — detenção de 6 meses a 3 anos, multa e suspensão/proibição.',
        pontosChave: [
          'Etilômetro: 0,00–0,04 mg/L (margem de erro = nada); 0,05–0,33 mg/L (só infração adm.); ≥0,34 mg/L (infração adm. + CRIME art. 306!).',
          'STF Tema 1.079: art. 165-A (multa pela recusa) é CONSTITUCIONAL!',
          'Crime do art. 306: perigo ABSTRATO (não exige manobra em zigue-zague nem acidente para se consumar).',
        ],
      },
      {
        titulo: '5. Reincidência Específica e Exame Toxicológico (Lei 14.599/2023)',
        conteudo:
          'A recusa ao etilômetro (art. 165-A) NÃO gera, por si só, prova do crime do art. 306 — em caso de recusa, o crime do art. 306 depende de pelo menos dois sinais de alteração psicomotora, descritos no auto ou em termo próprio (Resolução CONTRAN nº 1.031/2026, art. 7º), com apoio de vídeo e testemunhas. Com esses dois sinais, a própria autuação muda: passa do art. 165-A para o art. 165 (art. 8º, § 2º). Quanto ao exame toxicológico periódico (categorias C, D e E, a cada 2 anos e 6 meses para menores de 70 anos), a Lei 14.599/2023 incluiu o art. 165-D: multa gravíssima × 5 para quem deixar de fazer o exame em até 30 dias após o vencimento — independente de estar dirigindo veículo pesado no momento da abordagem.',
        pontosChave: [
          'Recusa ao bafômetro: gera infração adm. (art. 165-A), mas NÃO gera crime automaticamente sem prova de sinais.',
          'Art. 165-C (dirigir com resultado positivo no toxicológico): gravíssima × 5; na reincidência em 12 meses, × 10 e suspensão. A suspensão de 3 meses vem do art. 148-A, § 5º, para o exame periódico positivo.',
          'Art. 165-D (deixar de realizar exame toxicológico periódico em >30 dias do vencimento): gravíssima × 5 (mesmo dirigindo carro de passeio ou sem abordagem!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A penalidade administrativa do art. 165-A (recusa ao etilômetro) é constitucional segundo o Tema 1.079 do STF e equivale exatamente à do art. 165.',
        pegadinha: 'Dizer que o art. 165-A é inconstitucional por ofender o direito de não produzir prova contra si mesmo.',
      },
      {
        certo: 'O resultado medido de 0,30 mg/L no visor do etilômetro configura infração administrativa (art. 165), mas NÃO atinge o limite penal (≥0,34 mg/L na medição) do art. 306.',
        pegadinha: 'Confundir o valor de referência penal no sangue/ar (0,3 mg/L considerado) com o valor mínimo lido no visor do etilômetro (0,34 mg/L).',
      },
    ],
    jurisprudenciaExtra: [
      'STF, RE 1.224.374 (Tema 1.079): constitucional a imposição de penalidades administrativas pela recusa ao bafômetro (art. 165-A).',
      'CTB, art. 306, §§ 1º e 2º: a embriaguez ao volante é crime de perigo abstrato e pode ser provada por teste, exame clínico, perícia, vídeo ou prova testemunhal, garantida a contraprova.',
    ],
  },

  'snt-competencias-municipais-art24': {
    secoesExtras: [
      {
        titulo: '4. Reforma da Lei 14.599/2023: Fim da Competência Exclusiva e Fiscalização Integrada',
        conteudo:
          'A Lei nº 14.599/2023 revolucionou a divisão de fiscalização entre Estado (DETRAN/PM) e Município nos arts. 22 e 24 do CTB. Antes, o Município fiscalizava quase exclusivamente circulação, estacionamento e parada, enquanto o Estado ficava com veículo/condutor (licenciamento, CNH, equipamentos). Agora, tanto o Estado (art. 22) quanto o Município (art. 24) detêm competências CONCORRENTES para autuar infrações de circulação, estacionamento, parada, documentação/licenciamento, equipamentos obrigatórios, excesso de peso/dimensões e habilitação — dentro de suas respectivas circunscrições! A exceção remanescente da esfera municipal refere-se a competências estritas de registro/licenciamento/habilitação (atos privativos do DETRAN/SENATRAN) e à fiscalização de veículos registrados em outros entes nas situações específicas previstas em lei.',
        pontosChave: [
          'Lei 14.599/2023: ampliou a competência concorrente entre Estados e Municípios na fiscalização de trânsito.',
          'Município (art. 24) NÃO pode expedir CNH nem registrar/licenciar veículo (salvo ciclomotores/tração humana/animal — inciso XVII!).',
          'Ciclomotores, veículos de tração animal e propulsão humana: competência de registro e licenciamento do MUNICÍPIO (art. 24, XVII).',
        ],
      },
      {
        titulo: '5. Órgãos Normativos vs. Executivos vs. Rodoviários no SNT',
        conteudo:
          'Memorize a arquitetura tripartite do Sistema Nacional de Trânsito (SNT — art. 7º): (1) Normativos e Consultivos: CONTRAN (máximo nacional, coordenador do SNT), CETRAN (estadual/DF) e CONTRANDIFE (DF). ATENÇÃO: NÃO existe órgão normativo municipal! (2) Executivos de Trânsito: SENATRAN (antigo DENATRAN — órgão máximo executivo da União!), DETRAN (estados/DF) e órgãos executivos municipais (ex.: SETRAN em Imperatriz). (3) Executivos Rodoviários: DNIT (rodovias federais), DER (estaduais) e equivalentes municipais. (4) Fiscalização/Policiamento: PRF (rodovias e estradas federais — art. 20), Polícias Militares (mediante convênio — art. 23) e Guardas Municipais (art. 5º, VI da Lei 13.022/14 e art. 24/SNT). (5) Recursos: JARI (1ª instância administrativa — julga recursos contra penalidades!).',
        pontosChave: [
          'JARI julga recursos administrativos (1ª instância), mas NÃO é órgão normativo nem aplica multa.',
          'Município precisa integrar-se ao SNT (cumprindo requisitos do art. 333) para exercer plenitude do art. 24.',
          'SENATRAN (Lei 14.229/2021) substituiu a antiga sigla DENATRAN.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A partir da Lei 14.599/2023, municípios integrados ao SNT podem fiscalizar infrações relacionadas a habilitação e licenciamento em suas vias urbanas.',
        pegadinha: 'Dizer que o agente municipal é absolutamente proibido de autuar condutor sem CNH ou com licenciamento vencido.',
      },
      {
        certo: 'Compete ao Município registrar e licenciar veículos de tração e propulsão humana e de tração animal (art. 24, XVII — atenção a alterações recentes para ciclomotores).',
        pegadinha: 'Atribuir ao DETRAN ou à PRF competência exclusiva para licenciar carroças e bicicletas urbanas.',
      },
    ],
  },

  'normas-circulacao-conduta-ctb': {
    secoesExtras: [
      {
        titulo: '4. Ordem de Preferência (Art. 29, III), Ultrapassagem e Velocidades Regulamentares',
        conteudo:
          'Em cruzamento NÃO sinalizado, a preferência de passagem obedece rigorosamente à sequência (art. 29, III): (1) apenas um fluxo proveniente de RODOVIA → preferência de quem trafega pela rodovia; (2) rotatória → preferência de quem JÁ está circulando por ela; (3) demais casos → preferência de quem vier pela DIREITA do condutor. Nas vias SEM sinalização regulamentadora de velocidade (art. 61), memorize a tabela clássica: Vias Urbanas — Trânsito rápido = 80 km/h | Arterial = 60 km/h | Coletora = 40 km/h | Local = 30 km/h. Vias Rurais — Rodovias de pista dupla: 110 km/h (automóveis, camionetas, caminhonetes e motocicletas) e 90 km/h (demais veículos!); Rodovias de pista simples: 100 km/h (leves/motos) e 90 km/h (demais); Estradas (não pavimentadas): 60 km/h (todos os veículos!).',
        pontosChave: [
          'Velocidade MÍNIMA (art. 62): metade da velocidade máxima estabelecida para a via (respeitadas condições operacionais).',
          'Rodovia de pista simples (Lei 13.281/16): 100 km/h para automóveis, camionetas, caminhonetes e motos; 90 km/h para ônibus/caminhões.',
          'Farol baixo diurno (Lei 14.071/2020): obrigatório em túneis, sob chuva/neblina, para motos/ônibus em faixa exclusiva, e em rodovias de PISTA SIMPLES fora do perímetro urbano (para veículos sem DRL!).',
        ],
      },
      {
        titulo: '5. Veículos de Emergência (Art. 29, VII), Pedestres e Ciclistas',
        conteudo:
          'Os veículos destinados a socorro de incêndio/salvamento, polícia, fiscalização de trânsito e ambulâncias gozam de livre circulação, estacionamento e parada quando em efetiva prestação de serviço de urgência, identificados por dispositivos regulamentares de alarme sonoro e iluminação intermitente — atenção: a Lei 14.071/2020 suprimiu a obrigação cumulativa de "alarme sonoro e iluminação", ou melhor, esclareceu que a prioridade de passagem exige dispositivo sonoro E visual acionados, porém a livre parada/estacionamento exige ao menos iluminação intermitente! Ao ultrapassar ciclista (art. 201), o condutor deve guardar distância lateral mínima de 1,50 m e reduzir a velocidade de forma compatível com a segurança (deixar de reduzir = infração gravíssima pós-Lei 14.071/2020!).',
        pontosChave: [
          'Veículo de emergência: prioridade de passagem na via exige dispositivo sonoro + iluminação intermitente acionados.',
          'Distância mínima lateral ao passar por bicicleta: 1,50 metro (art. 201 — infração média se desrespeitar distância).',
          'Motocicletas em corredor: passagem permitida com cuidado (nunca proibir em abstrato se não houver norma proibitiva específica); proibida circulação no acostamento e calçadas.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A velocidade máxima nas estradas (vias rurais não pavimentadas) sem sinalização é de 60 km/h para todos os tipos de veículos.',
        pegadinha: 'Aplicar o limite de 90 km/h ou 100 km/h para automóveis em estradas de terra não sinalizadas.',
      },
      {
        certo: 'Pela Lei 14.071/2020, o uso de farol baixo diurno em rodovias passou a ser exigido apenas em rodovias de pista simples fora do perímetro urbano (para veículos sem luz de rodagem diurna — DRL).',
        pegadinha: 'Afirmar que veículos sem DRL ainda estão obrigados a manter farol baixo aceso durante o dia em rodovias de pista dupla urbanas.',
      },
    ],
  },

  'sinalizacao-transito-ordem-prevalencia': {
    secoesExtras: [
      {
        titulo: '4. Hierarquia Absoluta da Sinalização (Art. 89 CTB)',
        conteudo:
          'Em caso de conflito ou divergência entre sinais na via pública, prevalece a ordem decrescente fixada no art. 89 do CTB: (1º) Ordens do agente de trânsito (gestos e apito — prevalecem sobre todas as normas de circulação e outros sinais!); (2º) Indicações do semáforo (prevalecem sobre os demais sinais); (3º) Demais sinais de trânsito (placas verticais, marcas viárias horizontais, dispositivos auxiliares, sinalização luminosa/sonora). Cuidado com a pegadinha clássica: e se o agente de trânsito mandar avançar o sinal vermelho? O condutor deve obedecer ao agente e NÃO pode ser autuado pelo radar de avanço semafórico (o órgão deve cancelar a autuação!).',
        pontosChave: [
          '1º Agente de trânsito > 2º Semáforo > 3º Demais sinais (placas e pintura) > 4º Normas gerais.',
          'Placas temporárias/de obras (fundo laranja): prevalecem sobre sinalização permanente enquanto durarem as obras.',
          'Via não sinalizada ou sinalização deficiente (art. 90): proíbe aplicação de sanção correspondente àquela sinalização!',
        ],
      },
      {
        titulo: '5. Sinais de Apito do Agente e Cores das Placas Verticais (Res. CONTRAN 973/2022)',
        conteudo:
          'O Anexo II do CTB (detalhado pela Res. CONTRAN 973/2022) fixa os três sinais sonoros de apito — memorize com zero dúvida: (1) Um silvo breve = SIGA (liberação do fluxo); (2) Dois silvos breves = PARE (retenção do fluxo); (3) Um silvo longo = DIMINUA A MARCHA! (Atenção: não existem três silvos breves na regra geral!). Quanto às placas verticais: Regulamentação (formato circular, fundo branco e borda vermelha — exceções: PARE octogonal vermelha e DÊ A PREFERÊNCIA triangular invertida!); Advertência (losango amarelo — alerta de risco/situação perigosa à frente); Indicação (azul = serviços/identificação; verde = orientação/destino; marrom = atrativo turístico; branca = educativa).',
        pontosChave: [
          'Apito: 1 breve = SIGA | 2 breves = PARE | 1 longo = DIMINUA A MARCHA.',
          'Exceções de formato nas placas de Regulamentação: R-1 (PARE, octogonal) e R-2 (Dê a preferência, triângulo invertido).',
          'Linha horizontal contínua AMARELA: divide fluxos opostos e proíbe ultrapassagem; tracejada = permite.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Um silvo breve significa "siga", dois silvos breves significam "pare" e um silvo longo significa "diminua a marcha".',
        pegadinha: 'Inverter um silvo breve com "pare" ou dizer que um silvo longo ordena parada imediata de emergência.',
      },
      {
        certo: 'Não serão aplicadas sanções previstas no CTB por inobservância à sinalização quando esta for insuficiente ou incorreta (art. 90).',
        pegadinha: 'Validar autuação de estacionamento proibido quando a placa estiver encoberta por árvore ou ausente.',
      },
    ],
  },

  'habilitacao-pontuacao-processo-administrativo': {
    secoesExtras: [
      {
        titulo: '4. Novo Teto Escalonado de Pontos (Art. 261, I, Lei 14.071/2020) e EAR',
        conteudo:
          'A antiga regra fixa de 20 pontos foi substituída pelo sistema escalonado 20 / 30 / 40 pontos nos últimos 12 meses: (a) 20 pontos, se houver 2 ou mais infrações gravíssimas; (b) 30 pontos, se houver 1 infração gravíssima; (c) 40 pontos, se NÃO houver nenhuma infração gravíssima. REGRA ESPECIAL PARA MOTORISTA PROFISSIONAL (com observação EAR — Exerce Atividade Remunerada, independentemente da categoria A, B, C, D ou E!): o limite é sempre de 40 pontos, mesmo que contenha infrações gravíssimas, e ele pode fazer curso preventivo de reciclagem ao atingir 30 pontos (no período de 12 meses)! Infrações autossuspensivas (ex.: dirigir embriagado, velocidade >50% acima do limite, disputar racha) suspendem o direito de dirigir independentemente da soma de pontos.',
        pontosChave: [
          'Regra 20 / 30 / 40 pontos (em 12 meses): depende da quantidade de infrações GRAVÍSSIMAS (2+ / 1 / 0).',
          'Condutor com EAR: teto fixo de 40 pontos (independente de gravíssimas!) + reciclagem preventiva com 30 pontos.',
          'Validade da CNH (Lei 14.071/2020): 10 anos (<50 anos) | 5 anos (50 a 69 anos) | 3 anos (≥70 anos).',
        ],
      },
      {
        titulo: '5. Categorias de CNH, ACC, Idade Mínima e Mudança de Categoria',
        conteudo:
          'Memorize requisitos chave: (a) Cat. A (2 ou 3 rodas); (b) Cat. B (até 3.500 kg PBT e até 8 lugares, excluído o motorista — também cobre motor-casa até 6.000 kg e 8 lugares!); (c) Cat. C (carga >3.500 kg — exige 1 ano em B); (d) Cat. D (passageiros >8 lugares, excluído o motorista — exige 21 anos + 2 anos em B ou 1 ano em C); (e) Cat. E (unidade acoplada ≥6.000 kg ou >8 lugares — exige 21 anos + 1 ano em C ou em D). Atenção à Lei 14.071/2020: para mudar para C, D ou E, o condutor não pode ter cometido MAIS DE UMA infração gravíssima nos últimos 12 meses (antes não podia ter nenhuma grave ou gravíssima!).',
        pontosChave: [
          'Cat. B = ≤3.500 kg PBT e ≤8 passageiros (+ motorista).',
          'Cat. D e E = idade mínima de 21 anos (A, B e C exigem 18 anos).',
          'Requisito para C/D/E (pós-2020): não ter cometido mais de 1 gravíssima em 12 meses.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Condutor com EAR (Exerce Atividade Remunerada) tem limite de 40 pontos em 12 meses, independentemente da quantidade de infrações gravíssimas.',
        pegadinha: 'Aplicar o teto de 20 pontos ao motorista de aplicativo com EAR que somou duas infrações gravíssimas.',
      },
      {
        certo: 'A validade máxima do exame de aptidão física e mental é de 10 anos para condutores com menos de 50 anos, 5 anos entre 50 e 69 anos, e 3 anos para 70 anos ou mais.',
        pegadinha: 'Aplicar a antiga faixa etária de 65 anos para redução da validade da CNH.',
      },
    ],
  },

  'ctb-snt-competencias-detalhadas': {
    secoesExtras: [
      {
        titulo: '4. Competência Privativa da PRF (Art. 20 CTB) vs. DNIT (Art. 21)',
        conteudo:
          'Distinga com precisão absoluta os dois órgãos federais em rodovias federais: à PRF (art. 20, polícia ostensiva e fiscalização de trânsito) compete realizar policiamento ostensivo preventivo, aplicar e arrecadar multas por infrações de trânsito, assegurar livre circulação, efetuar levantamento de sinistros de trânsito (com ou sem vítima), escoltar veículos especiais/autoridades, fiscalizar excesso de peso/dimensões e credenciar serviços de escolta. Ao DNIT (art. 21, órgão executivo rodoviário da União) compete administrar a infraestrutura, elaborar estudos, sinalizar, implantar redutores/radares, conceder autorização especial de trânsito (AET) para cargas indivisíveis e promover obras. Importante: o órgão rodoviário TAMBÉM pode autuar infrações (ex.: balança e radar fixo do DNIT).',
        pontosChave: [
          'PRF = policiamento ostensivo + fiscalização nas rodovias e estradas federais (art. 144, §2º CF/88).',
          'PRF integra o SNT e atua inclusive em rodovias federais concedidas à iniciativa privada.',
          'Receita das multas (art. 320): exclusivamente em sinalização, engenharia, policiamento, fiscalização, renovação de frota e educação de trânsito (+5% para o FUNSET).',
        ],
      },
      {
        titulo: '5. Composição do CONTRAN (Lei 14.071/2020 e 14.599/2023) e Câmaras Temáticas',
        conteudo:
          'A composição do CONTRAN foi remodelada em 2020 e novamente em 2023: passou a ser integrado por Ministros de Estado (Transportes — que o preside —, Justiça e Segurança Pública, Saúde, Educação, Meio Ambiente, Ciência e Tecnologia, Desenvolvimento/Indústria, Defesa, entre outros indicados em lei), sendo o órgão máximo normativo, consultivo e coordenador do SNT. As Câmaras Temáticas (órgãos técnicos especializados vinculados ao CONTRAN) subsidiam decisões técnicas, mas NÃO possuem poder normativo próprio para editar resoluções. O CETRAN (nos Estados) e o CONTRANDIFE (no DF) julgam recursos em 2ª instância das penalidades impostas pelos órgãos estaduais e municipais.',
        pontosChave: [
          'Câmaras Temáticas: apenas estudam e propõem normas técnicas — NÃO legislam nem multam.',
          '2ª instância de recurso contra multa de órgão federal (PRF/DNIT): colegiado especial (quando gravíssima/suspensão) ou coordenador da JARI/CETRAN conforme rito do art. 289.',
          'Fundo Nacional de Segurança e Educação de Trânsito (FUNSET): recebe 5% do valor arrecadado com multas de trânsito.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: '5% do valor arrecadado com as multas de trânsito são depositados mensalmente na conta do FUNSET (art. 320, parágrafo único).',
        pegadinha: 'Dizer que 100% da arrecadação de multas é destinada livremente ao tesouro geral para pagamento de folha salarial.',
      },
      {
        certo: 'As Câmaras Temáticas vinculadas ao CONTRAN têm natureza técnica consultiva, cabendo exclusivamente ao CONTRAN aprovar resoluções normativas.',
        pegadinha: 'Afirmar que uma Câmara Temática pode editar resolução com força vinculante ou julgar recursos de multas.',
      },
    ],
  },

  'ctb-normas-circulacao-preferencia': {
    secoesExtras: [
      {
        titulo: '4. Regras de Conversão, Retorno, Estacionamento e Parada (Arts. 38–48)',
        conteudo:
          'Distinga Parada (tempo estritamente necessário para embarque/desembarque de passageiros — art. 47) de Estacionamento (imobilização superior a esse tempo). Em vias com duas mãos e acostamento, para cruzar a pista à esquerda ou retornar, o condutor deve aguardar no acostamento à direita até que haja oportunidade segura (art. 37). O estacionamento a menos de 5 metros do bordo do alinhamento da via transversal (esquina) é infração média; estacionar em fila dupla ou em vaga de idoso/PcD sem credencial (art. 181, XX — gravíssima + remoção!). Na operação de carga e descarga, o CTB equipara a ESTACIONAMENTO (art. 47, parágrafo único)!',
        pontosChave: [
          'Operação de carga e descarga = equiparada por lei a ESTACIONAMENTO (nunca parada!).',
          'Distância mínima da esquina para estacionar/parar: 5 metros do bordo do alinhamento da via transversal.',
          'Ultrapassagem pela direita: permitida SOMENTE quando o veículo da frente estiver na faixa apropriada sinalizando intenção de entrar à esquerda.',
        ],
      },
      {
        titulo: '5. Transporte de Crianças (Art. 64 pós-Lei 14.071/2020)',
        conteudo:
          'Memorize a regra atualizada de retenção infantil (art. 64): crianças com idade inferior a 10 anos que NÃO tenham atingido 1,45 m de altura devem ser transportadas no banco traseiro e em dispositivo de retenção adequado (bebê conforto, cadeirinha ou assento de elevação conforme idade/peso). A partir de 10 anos OU 1,45 m de altura, podem ocupar o banco dianteiro com cinto de segurança! No transporte em motocicletas/ciclomotores (art. 244, V, pós-Lei 14.071/2020): proibição elevada de 7 para 10 ANOS (menor de 10 anos não pode ser levado na garupa — infração gravíssima + suspensão do direito de dirigir!).',
        pontosChave: [
          'Automóvel: <10 anos E <1,45 m → banco traseiro com dispositivo adequado.',
          'Motocicleta: idade mínima para passageiro = 10 anos (antes eram 7 anos!).',
          'Infração por transportar criança sem cadeirinha: gravíssima (art. 168), com retenção do veículo até regularização.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A operação de carga e descarga é legalmente classificada como estacionamento pelo parágrafo único do art. 47 do CTB.',
        pegadinha: 'Considerar carga e descarga rápida (por 3 minutos) como mera parada permitida em área de "Proibido Estacionar".',
      },
      {
        certo: 'Após a Lei 14.071/2020, é proibido transportar criança menor de 10 anos em motocicleta, sob pena de infração gravíssima e suspensão.',
        pegadinha: 'Usar a antiga idade mínima de 7 anos para transporte de passageiros em motocicletas.',
      },
    ],
  },

  'ctb-processo-administrativo-918': {
    secoesExtras: [
      {
        titulo: '4. Linha do Tempo Fatal das Notificações (NA e NP — Art. 281–282)',
        conteudo:
          'Memorize os dois prazos de decadência administrativa que derrubam metade dos candidatos: (1) Notificação da Autuação (NA): o órgão deve EXPEDIR (data de expedição — Súmula 312 STJ) em até 30 dias contados da data da infração; se não expedir em 30 dias, o auto de infração (AIT) é arquivado e seu registro julgado insubsistente! (2) Defesa prévia / Indicação do condutor infrator: prazo mínimo de 30 dias contados da notificação (Lei 14.071/2020 ampliou o prazo mínimo de indicação de 15 para 30 dias!). (3) Notificação da Penalidade (NP): após a Lei 14.229/2021, o prazo para expedir a NP é de 180 dias (se não houver defesa prévia tempestiva) ou 360 dias (se houver defesa prévia apresentada tempestivamente), contados da data do cometimento da infração!',
        pontosChave: [
          'NA: prazo de expedição = 30 DIAS (decadência do AIT se perdido!).',
          'Defesa prévia e indicação de real infrator: mínimo de 30 DIAS (pós-Lei 14.071/2020).',
          'NP (Lei 14.229/2021): 180 dias (sem defesa prévia) ou 360 dias (com defesa prévia) desde a infração.',
        ],
      },
      {
        titulo: '5. Súmula 312 STJ, Dupla Notificação e Efeito Suspensivo de Recursos',
        conteudo:
          'A Súmula 312 do STJ consagrou a indispensabilidade da DUPLA notificação no processo administrativo de trânsito (1ª = NA para defesa prévia; 2ª = NP para pagamento/recurso à JARI). A interposição tempestiva de recurso em 1ª instância (JARI) ou 2ª instância (CETRAN/CONTRAN) tem EFEITO SUSPENSIVO obrigatório desde a Lei 14.229/2021 (art. 285 e 288: antes era facultativo salvo se não julgado em 30 dias!). Atenção à regra de legitimidade do proprietário vs. condutor: em infrações relativas à regularidade do veículo (equipamento, licenciamento, pneus carecas), responde sempre o proprietário; em atos praticados na direção (avanço de sinal, velocidade), responde o condutor.',
        pontosChave: [
          'Recurso à JARI e 2ª instância (art. 285 pós-Lei 14.229/21): possuem efeito suspensivo automático.',
          'Recolhimento de multa NÃO é exigido para recorrer (Súmula Vinculante 21 STF / art. 288, §2º).',
          'Prazo para prescrição executória ou intercorrente administrativa: 5 anos / 3 anos paralisado (Lei 9.873/99 / Res. 918).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A decadência de 30 dias (art. 281, §1º, II) refere-se à data de EXPEDIÇÃO da Notificação da Autuação, e não à data de recebimento nos Correios.',
        pegadinha: 'Anular AIT apenas porque a carta chegou às mãos do proprietário no 35º dia após a infração, mesmo tendo sido expedida no 15º.',
      },
      {
        certo: 'Após a Lei 14.229/2021, os recursos administrativos tempestivos no CTB possuem efeito suspensivo obrigatório até o julgamento.',
        pegadinha: 'Exigir pagamento prévio da multa (depósito recursal) como condição de admissibilidade do recurso à JARI.',
      },
    ],
  },

  'ctb-crimes-transito-302-312b': {
    secoesExtras: [
      {
        titulo: '4. Homicídio/Lesão Culposos Qualificados (Art. 302–303) e Vedação à Substituição (Art. 312-B)',
        conteudo:
          'Os crimes de trânsito (arts. 302–312-B) diferenciam-se em crimes de dano (arts. 302, 303 e 305/312) e crimes de perigo (arts. 306–311). No homicídio culposo na direção (art. 302, §3º — inserido pela Lei 13.546/2017): se o agente estiver sob influência de álcool ou outra substância psicoativa, a pena salta para RECLUSÃO de 5 a 8 anos + suspensão/proibição! E o art. 312-B (Lei 14.071/2020) PROÍBE expressamente a substituição da pena privativa de liberdade por restritiva de direitos nos casos do art. 302, §3º e do art. 303, §2º (lesão corporal grave/gravíssima sob efeito de álcool — reclusão de 2 a 5 anos!). Atenção: a embriaguez nesse caso é absorvida pela qualificadora (evita bis in idem com o art. 306!).',
        pontosChave: [
          'Art. 302, §3º (homicídio culposo embriagado): reclusão 5–8 anos → VEDADA conversão em PRD (art. 312-B).',
          'Art. 303, §2º (lesão grave/gravíssima embriagado): reclusão 2–5 anos → VEDADA conversão em PRD.',
          'Art. 305 (fuga do local do acidente): STF (Tema 907) declarou CONSTITUCIONAL — não viola o nemo tenetur!',
        ],
      },
      {
        titulo: '5. Crimes em Espécie: Racha (Art. 308), Falta de CNH (Art. 309) e Entrega (Art. 310)',
        conteudo:
          'Memorize a distinção clássica de perigo CONCRETO vs. ABSTRATO no CTB (campeã absoluta da PRF!): (a) Art. 309 (dirigir sem CNH ou com CNH cassada/suspensa) = crime de PERIGO CONCRETO (Súmula 720 STF: exige gerar perigo de dano; se só dirigiu corretamente sem CNH, é mera infração administrativa art. 162, I!); (b) Art. 310 (entregar/permitir direção a pessoa não habilitada ou embriagada) = crime de PERIGO ABSTRATO (Súmula 575 STJ: consuma-se com a simples entrega!); (c) Art. 306 (embriaguez) e Art. 308 (racha/exibição não autorizada) = perigo abstrato / concreto potencial (art. 308 tem pena de 6m–3a; se lesão grave = 3–6a; se morte = 5–10a!). Art. 301: NÃO se impõe prisão em flagrante nem exige fiança ao condutor que prestar pronto e integral socorro à vítima (salvo embriaguez?).',
        pontosChave: [
          'Súmula 575 STJ: Art. 310 (entregar direção) = perigo ABSTRATO (dispensa acidente/perigo real).',
          'Art. 309 (dirigir sem CNH) = perigo CONCRETO (exige condução anormal gerando perigo de dano).',
          'Art. 301: pronto e integral socorro impede prisão em flagrante (salvo incidência da Lei Seca/embriaguez segundo entendimento majoritário? Na literalidade do art. 301 não há exceção textual para álcool!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Conforme a Súmula 575 do STJ, é crime de perigo abstrato permitir, confiar ou entregar a direção de veículo a pessoa não habilitada (art. 310 do CTB).',
        pegadinha: 'Exigir demonstração de manobra perigosa ou ocorrência de acidente para consumação do crime do art. 310.',
      },
      {
        certo: 'O STF (Tema 907) reconheceu a constitucionalidade do crime de fuga do local do acidente (art. 305 do CTB) para escapar da responsabilidade penal ou civil.',
        pegadinha: 'Afirmar que o STF invalidou o art. 305 com fundamento no direito à não autoincriminação.',
      },
    ],
  },

  // === RESOLUÇÕES CONTRAN, MBFT E SEGURANÇA VIÁRIA (8) ===
  'contran-918-processo-adm': {
    secoesExtras: [
      {
        titulo: '4. Requisitos de Validade do AIT (Res. 918/2022) e Indicação de Real Infrator',
        conteudo:
          'A Resolução CONTRAN nº 918/2022 consolida os procedimentos de aplicação de multas, autuação, arrecadação e defesa. Para que o Auto de Infração de Trânsito (AIT) seja válido, deve conter tipificação correta, local/data/hora, identificação da placa/espécie do veículo, identificação do órgão autuador e agente/equipamento verificador (aferido pelo Inmetro quando exigido — ex.: radar/etilômetro). ATENÇÃO: no AIT em que não houve abordagem, o agente deve indicar a justificativa/enquadramento quando exigido pelo MBFT, mas nem toda infração exige abordagem presencial obrigatória! Na indicação do condutor infrator (FICI), quando o proprietário for PESSOA JURÍDICA e não identificar o condutor em 30 dias, aplica-se a multa NIC (por não indicação de condutor, valor multiplicado pelo número de infrações iguais nos últimos 12 meses — art. 257, §8º).',
        pontosChave: [
          'Multa NIC (art. 257, §8º): aplica-se exclusivamente à PESSOA JURÍDICA que deixa de indicar o condutor infrator.',
          'Assinatura do infrator no AIT: NÃO é requisito de validade (a recusa não anula o auto — art. 280, §3º!).',
          'Prazo para restituição/estorno ou recurso: 30 dias (no mínimo) para defesa prévia.',
        ],
      },
      {
        titulo: '5. Aferição de Radares (Res. 798/2020) e Proibição de Armadilha',
        conteudo:
          'A Resolução 918/2022 articula-se com a Res. 798/2020 (fiscalização de velocidade): equipamentos fixos, estáticos e portáteis devem ser aprovados pelo Inmetro e verificados periodicamente a cada 12 meses. Medidores portáteis/estáticos NÃO podem ser operados de forma escondida (atrás de árvores, viadutos ou muros sem visibilidade do agente/viatura). Além disso, é obrigatório estudo técnico prévio para instalação de radares fixos e renovação anual/quinquenal, sob pena de nulidade das autuações. No julgamento de consistência do AIT, inconsistência formal insanável (ex.: erro de placa vs. marca/modelo divergente) obriga o arquivamento sumário pela autoridade de trânsito.',
        pontosChave: [
          'Verificação periódica metrológica do radar/etilômetro: a cada 12 meses (Inmetro/RBMLQ).',
          'Erro formal substancial (marca/modelo incompatível com placa) → cancelamento do AIT.',
          'O agente não pode aplicar multa em "enquadramento genérico" se existir tipo infracional específico no MBFT.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A recusa do condutor em assinar o auto de infração não invalida a autuação; a assinatura vale apenas como notificação imediata se o AIT tiver todas as informações obrigatórias.',
        pegadinha: 'Anular AIT automaticamente porque o condutor se negou a assinar o bloco eletrônico ou impresso.',
      },
      {
        certo: 'A multa NIC (art. 257, §8º) incide exclusivamente sobre veículos registrados em nome de pessoa jurídica.',
        pegadinha: 'Aplicar multa NIC em dobro ao proprietário pessoa física que esqueceu de apresentar o FICI no prazo.',
      },
    ],
  },

  'contran-985-mbft-973-sinalizacao': {
    secoesExtras: [
      {
        titulo: '4. Estrutura do MBFT (Res. CONTRAN 985/2022): Fichas, Quando Autuar / Não Autuar',
        conteudo:
          'O Manual Brasileiro de Fiscalização de Trânsito (MBFT — aprovado pela Res. CONTRAN nº 985/2022) unificou o antigo Volume I (urbano/municipal) e o Volume II (rodoviário/estadual) em um manual único obrigatório para TODOS os órgãos do SNT! Cada ficha infracional contém campos padronizados: Código do Enquadramento (5 dígitos = código CTB + desdobramento), Amparo Legal, Tipificação Resumida, Gravidade, Penalidade, Medida Administrativa, Pode Configurar Crime, Infrator (Condutor/Proprietário/Embarcador/Transportador), Competência, Pontuação, Constatação da Infração (Possível sem abordagem / Mediante abordagem), "Quando Autuar", "Quando NÃO Autuar", "Definições e Procedimentos" e "Exemplos do Campo de Observações".',
        pontosChave: [
          'Res. 985/2022: unificou definitivamente a fiscalização municipal, estadual e federal.',
          'Regra da especificidade: havendo infração específica, é VEDADO usar enquadramento genérico.',
          'Múltiplas infrações simultâneas: lavra-se 1 AIT por infração distinta (ex.: sem cinto + usando celular = 2 AITs!).',
        ],
      },
      {
        titulo: '5. Regras de Concorrência, Abordagem Obrigatória e Res. 973/2022',
        conteudo:
          'No MBFT, há infrações classificadas como "Possível sem abordagem" (ex.: avançar sinal vermelho, falar ao celular, dirigir sem cinto quando visível) e outras "Mediante abordagem" (ex.: embriaguez — salvo sinais verificáveis; falta de CNH ou exame toxicológico? ATENÇÃO: ausência de CNH exige abordagem!). Já a Resolução CONTRAN nº 973/2022 unificou todo o Regulamento de Sinalização Viária (antigos volumes I a VII: regulamentação, advertência, indicação, horizontal, dispositivos auxiliares, semafórica e temporária/obras). Entre os detalhes cobrados: a faixa de retenção e linha de bordo branca; a linha de divisão de fluxos de mesmo sentido é branca; e a linha de divisão de fluxos OPOSTOS é amarela!',
        pontosChave: [
          'Cor das linhas horizontais: BRANCA = mesmo sentido / estacionamento / pedestre | AMARELA = sentidos opostos / proibição estacionar/parar.',
          'Dupla contínua/seccionada amarela: proibida ultrapassagem para o lado da linha contínua!',
          'Regra de prevalência: se um dispositivo de obra (laranja) conflitar com sinalização permanente, prevalece a sinalização de obra.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Resolução CONTRAN 985/2022 unificou o MBFT em volume único aplicável a órgãos municipais, estaduais e federais.',
        pegadinha: 'Dizer que os órgãos municipais utilizam ainda o antigo MBFT Volume I e a PRF usa manual separado não vinculado ao CONTRAN.',
      },
      {
        certo: 'Na sinalização horizontal (Res. 973/2022), a cor amarela indica separação de fluxos opostos e proibição de estacionamento/parada junto ao meio-fio.',
        pegadinha: 'Trocar o código cromático afirmando que linha dupla contínua branca proíbe ultrapassagem em sentidos opostos.',
      },
    ],
  },

  'contran-996-1031-mobilidade-alcoolemia': {
    secoesExtras: [
      {
        titulo: '4. Resolução CONTRAN nº 996/2023: Bicicletas, Autopropelidos e Ciclomotores',
        conteudo:
          'A Resolução CONTRAN nº 996/2023 encerrou anos de confusão normativa separando três categorias elétricas/leves: (1) Bicicleta (propulsão humana ou elétrica com motor auxiliar de até 1.000 W, SEM acelerador — pedal assistido — e velocidade máxima de até 32 km/h): NÃO exige placa, registro nem CNH/ACC! (2) Equipamento de mobilidade individual autopropelido (ex.: patinete elétrico, skate elétrico, monociclo): potência até 1.000 W, velocidade até 32 km/h, largura ≤ 70 cm e entre-eixos ≤ 130 cm: NÃO exige placa nem CNH/ACC (pode usar ciclovias/ciclofaixas e, em áreas de pedestre, até 6 km/h). (3) Ciclomotor (2 ou 3 rodas, motor a combustão ≤ 50 cc OU elétrico ≤ 4 kW, velocidade máxima ≤ 50 km/h): EXIGE registro, licenciamento, placa, capacete e CNH categoria A ou ACC!',
        pontosChave: [
          'Bicicleta elétrica (≤1.000 W, pedal assistido, ≤32 km/h) = dispensa placa e CNH.',
          'Acelerador manual, sozinho, não cria ciclomotor: dentro de 1.000 W, 32 km/h, 70 cm de largura e 130 cm entre eixos, o veículo é autopropelido (art. 2º, II e § 5º). Acima desses limites, até 4 kW e 50 km/h, é ciclomotor (registro, placa e ACC ou CNH A).',
          'Prazo de regularização de ciclomotores antigos sem código de marca/modelo: até 31 de dezembro de 2025 (Res. 996/2023)!',
        ],
      },
      {
        titulo: '5. Alcoolemia e Fiscalização (Resolução nº 1.031/2026)',
        conteudo:
          'A Resolução CONTRAN nº 1.031, de 17 de agosto de 2026, revogou a nº 432/2013. Para o agente, a prova do álcool vem do etilômetro ou dos sinais de alteração; a de outras drogas, de aparelho próprio ou dos sinais. O pré-teste passivo é facultativo, serve só para triagem e não sustenta autuação (art. 4º). O reteste só é necessário se um motivo técnico ou operacional prejudicar o resultado (art. 5º, § 2º). Bastam dois sinais em conjunto, e um sinal isolado, como o odor, não basta (art. 7º, § 1º). Recusa sem dois sinais: art. 165-A. Recusa com dois sinais: art. 165, sem prejuízo do crime do art. 306 (art. 8º). Exame de sangue, exame clínico e laboratório são suplementares, a critério da autoridade policial (art. 9º, § 3º).',
        pontosChave: [
          'Odor etílico ISOLADO não comprova alteração da capacidade psicomotora: são pelo menos dois sinais em conjunto.',
          'Erro máximo admissível do etilômetro: 0,04 mg/L (por isso 0,05 mg/L na leitura → 0,01 mg/L considerado → infração!).',
          'Em nenhuma hipótese pode-se coletar sangue à força do condutor suspeito de embriaguez.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Bicicleta elétrica com pedal assistido (sem acelerador), potência até 1.000 W e velocidade até 32 km/h dispensa registro, licenciamento e CNH/ACC (Res. 996/2023).',
        pegadinha: 'Dizer que qualquer veículo com motor elétrico, mesmo um patinete de 350 W, exige placa e habilitação categoria A.',
      },
      {
        certo: 'Um único sinal isolado (como apenas hálito etílico) é insuficiente para lavratura de auto de embriaguez por sinais notórios sem o conjunto previsto no anexo normativo.',
        pegadinha: 'Permitir lavrar flagrante de crime do art. 306 exclusivamente com base no depoimento "tinha cheiro de cerveja".',
      },
    ],
  },

  'direcao-defensiva-primeiros-socorros': {
    secoesExtras: [
      {
        titulo: '4. Os Cinco Elementos da Direção Defensiva e Condições Adversas',
        conteudo:
          'A direção defensiva (base das provas de trânsito) apoia-se em cinco elementos (mnemônico C-A-P-D-H): Conhecimento (leis, sinalização e veículo), Atenção (difusa e fixa), Previsão (antecipar erros de terceiros — mediata ou imediata), Decisão (escolha rápida e segura) e Habilidade (destreza motora). As condições adversas dividem-se em 6 (ou 8) grupos: Luz (ofuscamento/penumbra), Tempo (chuva, neblina, aquaplanagem), Via (buracos, curvas sem acostamento, sinalização precária), Trânsito (congestionamento, horários de pico), Veículo (pneus carecas, freios gastos, suspensão) e Condutor (sono, fadiga, estresse, álcool, remédios). Na aquaplanagem (hidroplanagem), o condutor NÃO deve frear bruscamente nem girar o volante — deve tirar o pé do acelerador e segurar o volante reto até retomar aderência!',
        pontosChave: [
          'Aquaplanagem: NÃO pisar no freio nem esterçar bruscamente; desacelerar suavemente mantendo direção reta.',
          'Regra dos 2 segundos (distância de seguimento): referência mínima em pista seca (aumentar em chuva/noite).',
          'Frenagem com ABS: pisar fundo e firme mantendo a pressão (não "bombear" o pedal!).',
        ],
      },
      {
        titulo: '5. Protocolo Inicial de Primeiros Socorros em Sinistros de Trânsito',
        conteudo:
          'A sequência ouro no atendimento leigo/policial inicial: (1º) Garantir segurança da cena e sinalizar a via (distância em metros ≈ velocidade máxima da via em pista seca! Ex.: 80 km/h → 80 passos largos; em chuva/noite/curva → DOBRAR a distância!). (2º) Acionar socorro especializado (192 SAMU, 193 Bombeiros, 191 PRF, 190 PM). (3º) Avaliar responsividade e respiração da vítima — SEM mover o corpo (risco de lesão medular!) salvo perigo iminente (incêndio, explosão, afogamento). (4º) NUNCA retirar capacete de motociclista (risco de secção medular cervical), NUNCA dar água/alimentos/medicamentos, NUNCA aplicar torniquete de improviso (preferir compressão direta limpa em hemorragias, salvo treinamento tático específico de extremidade grave).',
        pontosChave: [
          'Sinalização da via: velocidade da via em passos largos (dobrar se chuva, neblina, noite ou após curva!).',
          'Proibido: remover capacete, dar líquidos, movimentar vítima sem risco imediato de morte.',
          'Hemorragia externa: compressão direta com pano limpo e elevação moderada quando aplicável.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Em rodovia de 100 km/h à noite ou sob chuva, a distância recomendada de sinalização de um sinistro deve ser dobrada (cerca de 200 passos largos).',
        pegadinha: 'Recomendar colocar o triângulo sempre a exatamente 10 ou 30 metros do veículo acidentado em qualquer rodovia.',
      },
      {
        certo: 'Em caso de aquaplanagem, deve-se aliviar o acelerador sem frear bruscamente e manter o volante firme na trajetória reta.',
        pegadinha: 'Indicar acionar o freio de mão ou girar o volante em zigue-zague durante a hidroplanagem.',
      },
    ],
  },

  'contran-sinalizacao-viaria-973': {
    secoesExtras: [
      {
        titulo: '4. Marcas Viárias Longitudinais, Transversais e Dispositivos Auxiliares',
        conteudo:
          'Pela Res. CONTRAN nº 973/2022, classifique rapidamente as marcas horizontais: Longitudinais (dividem fluxos ou delimitam bordo — seccionada permite ultrapassar/mudar faixa; contínua proíbe; dupla contínua/seccionada permite apenas ao lado tracejado!). Transversais (linha de retenção, faixa de travessia de pedestres — zebrada ou paralelas —, faixa de redução de velocidade). Canalização (zebrado de proteção que proíbe circulação sobre ela). Dispositivos auxiliares: delimitadores (tachas e tachões — atenção: tachões refletivos NÃO podem ser usados como redutores de velocidade transversais!), marcadores de perigo/alinhamento, barreiras, cones e cilindros canalizadores.',
        pontosChave: [
          'Tachas/tachões: NÃO substituem lombadas/ondulações transversais (Res. 600/973).',
          'Cor azul na sinalização horizontal: delimita vagas reservadas para PcD e áreas especiais.',
          'Semáforo amarelo intermitente: indica atenção/advertência — deve-se reduzir velocidade e redobrar cuidado.',
        ],
      },
      {
        titulo: '5. Sinais de Regulamentação "Proibido Parar e Estacionar" (R-6c) vs. "Proibido Estacionar" (R-6a)',
        conteudo:
          'Pegadinha visual clássica: (a) R-6a ("Proibido Estacionar"): círculo com UMA faixa diagonal vermelha sobre a letra "E" — permite parar momentaneamente para embarque/desembarque! (b) R-6b ("Estacionamento Regulamentado"): sem barra vermelha, fundo branco/azul indicando área permitida (muitas vezes com informação adicional de horário/vaga). (c) R-6c ("Proibido Parar e Estacionar"): círculo com DUAS faixas cruzadas em "X" vermelho sobre a letra "E" — proíbe inclusive imobilização rápida para embarque/desembarque! Além disso, placas de advertência com fundo LARANJA indicam sinalização temporária de obras.',
        pontosChave: [
          '1 risco diagonal (R-6a): proibido ESTACIONAR (parada para embarque/desembarque é permitida!).',
          '2 riscos em X (R-6c): proibido PARAR E ESTACIONAR (nem para embarque rápido!).',
          'Placas educativas: formato retangular, fundo branco, borda/letras pretas.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A placa R-6a (uma barra diagonal) proíbe o estacionamento, mas admite a parada rápida para embarque e desembarque de passageiros.',
        pegadinha: 'Confundir a placa R-6a com a R-6c (duas barras em X), proibindo embarque sob R-6a.',
      },
      {
        certo: 'A colocação de tachões de forma transversal à pista como redutores de velocidade (quebra-molas) é vedada pelas normas do CONTRAN.',
        pegadinha: 'Equiparar tachões transversais às ondulações transversais (lombadas) legalmente regulamentadas.',
      },
    ],
  },

  'contran-equipamentos-peso-dimensoes': {
    secoesExtras: [
      {
        titulo: '4. Limites Máximos de Peso e Dimensões (Res. CONTRAN 882/2021)',
        conteudo:
          'A Resolução CONTRAN nº 882/2021 (revogou a antiga 210/2006) fixa os limites gerais para trânsito sem Autorização Especial de Trânsito (AET): Largura máxima = 2,60 m; Altura máxima = 4,40 m; Comprimento total: veículo não articulado = 14,00 m | veículo articulado com 2 unidades (ônibus) = 18,60 m | combinação com caminhão-trator e semirreboque = 18,60 m | combinação com 2+ unidades (rodotrem/bitrem) = 19,80 m (sem AET; até 30 m com AET!). Quanto ao Peso Bruto Total (PBT) / PBTC: eixo simples isolado de 2 pneumáticos = 6 t | eixo simples de 4 pneumáticos = 10 t | eixo tandem duplo = 17 t | tandem triplo = 25,5 t. A tolerância legal na pesagem (art. 99 CTB / Lei 14.229/2021) é de 5% no PBT e 12,5% no peso por eixo!',
        pontosChave: [
          'Dimensões máximas sem AET: Largura 2,60 m | Altura 4,40 m | Comprimento 14 m / 18,60 m / 19,80 m.',
          'Tolerâncias de pesagem (pós-Lei 14.229/2021): 5% no PBT/PBTC e 12,5% por eixo!',
          'Transbordo de carga (art. 269, V): medida administrativa aplicável quando houver excesso de peso.',
        ],
      },
      {
        titulo: '5. Equipamentos Obrigatórios (Res. CONTRAN 912/2022) e Responsabilidade',
        conteudo:
          'A Resolução CONTRAN nº 912/2022 lista os equipamentos obrigatórios dos veículos automotores (cinto de segurança, encosto de cabeça, espelhos retrovisores, limpador/lavador de para-brisa, buzina, macaco, chave de roda, triângulo, pneu sobressalente/estepe — exceto veículos com run-flat ou kit de reparo aprovado!, tacógrafo obrigatório para transporte de escolares, passageiros >10 lugares e carga com PBT >4.536 kg). ATENÇÃO: o extintor de incêndio (ABC) tornou-se FACULTATIVO para automóveis, utilitários, camionetas e caminhonetes desde 2015, permanecendo OBRIGATÓRIO para caminhões, ônibus, micro-ônibus, escolares e transporte de produtos inflamáveis!',
        pontosChave: [
          'Extintor ABC: FACULTATIVO em automóveis de passeio; OBRIGATÓRIO em ônibus, escolares, caminhões e inflamáveis.',
          'Tacógrafo: obrigatório em veículos escolares, passageiros (>10 lugares) e carga (PBT >4.536 kg).',
          'Excesso de peso: responsabilidade do embarcador (nota fiscal única acima do limite) ou transportador (várias notas / carga excedida).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A tolerância legal de pesagem de carga é de 5% sobre o PBT/PBTC e de 12,5% sobre o peso bruto transmitido por eixo.',
        pegadinha: 'Usar a antiga tolerância de 10% por eixo ou aplicar 12,5% sobre o PBT total do veículo.',
      },
      {
        certo: 'Para automóveis de passeio e caminhonetes, o porte de extintor de incêndio é facultativo desde a Res. CONTRAN 556/2015 (mantida na 912/2022).',
        pegadinha: 'Dizer que dirigir automóvel de passeio sem extintor gera infração grave e retenção.',
      },
    ],
  },

  'contran-primeiros-socorros-mecanica': {
    secoesExtras: [
      {
        titulo: '4. Noções de Mecânica Preventiva e Subsistemas Críticos de Segurança',
        conteudo:
          'Conhecimentos básicos cobrados em provas de trânsito: (a) Sistema de Freios: checar nível do fluido DOT (nunca completar sem procurar vazamento!), desgaste de pastilhas/lonas e funcionamento do ABS (evita travamento das rodas, preservando capacidade de manobra). (b) Pneus: indicador de desgaste TWI = 1,6 mm (sulco mínimo legal! Abaixo de 1,6 mm = pneu "careca", infração grave + retenção!). Calibragem sempre com pneus frios (antes de rodar). (c) Sistema de Arrefecimento: NUNCA abrir a tampa do radiador com motor quente (risco grave de queimadura por vapor pressurizado!). (d) Alternador/Bateria: luz vermelha da bateria acesa em movimento indica falha no sistema de carga (alternador/correia).',
        pontosChave: [
          'Profundidade mínima legal dos sulcos do pneu (TWI): 1,6 mm.',
          'Luzes do painel: VERMELHA = perigo imediato (pare com segurança!); AMARELA = alerta/manutenção; VERDE/AZUL = sistema ativo (seta/farol alto).',
          'Nível de óleo e calibragem de pneus: verificar sempre com motor/pneus FRIOS.',
        ],
      },
      {
        titulo: '5. Traumas, Queimaduras e Imobilização na Rodovia',
        conteudo:
          'Na abordagem de vítimas conscientes ou inconscientes: verificar primeiro permeabilidade de vias aéreas e sinais vitais sem hiperextensão cervical (suspeita de trauma raquimedular em qualquer acidente de alto impacto!). Em queimaduras, resfriar imediatamente com água corrente limpa em temperatura ambiente (nunca gelo, pasta de dente, manteiga ou café!) e cobrir sem estourar bolhas. Em objetos cravados no corpo (estilhaços, barras), NUNCA retirar o objeto — estabilizá-lo no lugar para evitar hemorragia maciça. Em fraturas expostas, cobrir com pano limpo úmido sem tentar "colocar o osso no lugar".',
        pontosChave: [
          'Queimaduras: apenas água corrente limpa em temperatura ambiente (nunca gelo/pomadas caseiras).',
          'Objeto empalado/encravado: JAMAIS remover — apenas imobilizar até chegada do socorro médico.',
          'Fratura exposta: não reposicionar o membro nem puxar o osso.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A profundidade mínima regulamentar dos sulcos da banda de rodagem de pneus (limite TWI) é de 1,6 mm.',
        pegadinha: 'Indicar 3,0 mm ou 0,5 mm como o limite legal mínimo do sulco de pneus.',
      },
      {
        certo: 'Em caso de vítima com objeto cravado ou fratura exposta, não se deve retirar o objeto nem tentar alinhar o osso.',
        pegadinha: 'Recomendar retirar imediatamente vidros/ferros cravados para facilitar o curativo compressivo.',
      },
    ],
  },

  'prf-fisica-veicular-cinematica': {
    secoesExtras: [
      {
        titulo: '4. Distância de Reação, Distância de Frenagem e Distância Total de Parada',
        conteudo:
          'Na engenharia de trânsito e física aplicada à PRF, a Distância Total de Parada (d_total) soma duas grandezas fisicamente distintas: (1) Distância de Reação (d_r = v₀ · t_r) — movimento uniforme (MU) percorrido enquanto o condutor percebe o perigo e leva o pé ao pedal (típico t_r ≈ 0,75 s a 1,5 s); cresce LINEARMENTE com a velocidade! (2) Distância de Frenagem (d_f = v₀² / [2·μ·g]) — movimento uniformemente variado (MUV/Torricelli) após acionar o freio; cresce com o QUADRADO da velocidade! Consequência brutal em prova: dobrar a velocidade de 60 km/h para 120 km/h DOBRA a distância de reação, mas QUADRUPLICA a distância de frenagem (e a energia cinética E_c = m·v²/2 também quadruplica!).',
        pontosChave: [
          'Conversão rápida: km/h ÷ 3,6 = m/s (ex.: 72 km/h = 20 m/s | 108 km/h = 30 m/s | 36 km/h = 10 m/s).',
          'Dobrar velocidade → d_reação × 2 | d_frenagem × 4 | Energia cinética (impacto) × 4!',
          'Massa do veículo não altera a distância de frenagem ideal no plano (m cancela em μ·m·g = m·a!), desde que μ e freios estejam adequados.',
        ],
      },
      {
        titulo: '5. Colisões, Tempo de Impacto e Teorema do Impulso (Airbag/Cinto)',
        conteudo:
          'Pelo Teorema do Impulso (I = F_m · Δt = ΔQ = m · Δv), quando dois veículos sofrem uma mesma variação de quantidade de movimento (ΔQ), aumentar o tempo de desaceleração (Δt) reduz drasticamente a força média de impacto (F_m = ΔQ / Δt) sobre os ocupantes. É exatamente esse o princípio físico do airbag, do cinto de segurança retrátil, das zonas de deformação programada do chassi e das barreiras atenuadoras de impacto! Lembre ainda: em qualquer colisão isolada (elástica, parcialmente elástica ou inelástica), a QUANTIDADE DE MOVIMENTO TOTAL do sistema se conserva (Q_antes = Q_depois), mas a ENERGIA CINÉTICA só se conserva nas colisões perfeitamente elásticas.',
        pontosChave: [
          'Airbag e zonas de deformação aumentam Δt → reduzem a força média F_m para um mesmo ΔQ.',
          'Colisão inelástica (veículos grudam após bater): conserva Q, mas dissipa máxima energia cinética possível.',
          'Curva plana com atrito: v_máx = √(μ · g · R) — independe da massa do veículo!',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Dobrar a velocidade inicial de um veículo quadruplica tanto sua energia cinética quanto a distância de frenagem (mantido o mesmo coeficiente de atrito).',
        pegadinha: 'Afirmar que dobrar a velocidade apenas dobra a distância de frenagem e o impacto.',
      },
      {
        certo: 'A função física do airbag e das áreas de deformação programada é aumentar o tempo de desaceleração (Δt) para diminuir a força média (F_m) transmitida aos ocupantes.',
        pegadinha: 'Dizer que o airbag reduz a variação total da quantidade de movimento (ΔQ) do motorista durante a colisão.',
      },
    ],
  },
};
