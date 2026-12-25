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
        titulo: '5. Órgãos Normativos vs. Executivos vs. Rodoviários no SNT',
        conteudo:
          'Memorize os grupos de órgãos do Sistema Nacional de Trânsito (SNT — art. 7º): (1) Normativos e Consultivos: CONTRAN (máximo nacional, coordenador do SNT), CETRAN (estadual) e CONTRANDIFE (DF). ATENÇÃO: NÃO existe órgão normativo municipal! (2) Executivos de Trânsito: SENATRAN (antigo DENATRAN — órgão máximo executivo da União!), DETRAN (estados/DF) e órgãos executivos municipais (ex.: SETRAN em Imperatriz). (3) Executivos Rodoviários: DNIT (rodovias federais), DER (estaduais) e equivalentes municipais. (4) Fiscalização/Policiamento: PRF (rodovias e estradas federais — art. 20), Polícias Militares (mediante convênio — art. 23) e Guardas Municipais (art. 5º, VI da Lei 13.022/14 e art. 24/SNT). (5) Recursos: JARI (1ª instância administrativa — julga recursos contra penalidades!).',
        pontosChave: [
          'JARI julga recursos administrativos (1ª instância), mas NÃO é órgão normativo nem aplica multa.',
          'Município precisa integrar-se ao SNT (cumprindo requisitos do art. 333) para exercer plenitude do art. 24.',
          'SENATRAN é o nome atual do antigo DENATRAN.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A partir da Lei 14.599/2023, municípios integrados ao SNT podem fiscalizar infrações relacionadas a habilitação e licenciamento em suas vias urbanas.',
        pegadinha: 'Dizer que o agente municipal é absolutamente proibido de autuar condutor sem CNH ou com licenciamento vencido.',
      },
      {
        certo: 'Compete ao Município registrar e licenciar veículos de tração e propulsão humana e de tração animal (art. 24, XVII). Os ciclomotores saíram dessa lista com a Lei 13.154/2015.',
        pegadinha: 'Atribuir ao DETRAN ou à PRF competência exclusiva para licenciar carroças e bicicletas urbanas.',
      },
    ],
  },

  'normas-circulacao-conduta-ctb': {
    secoesExtras: [
      {
        titulo: '4. Velocidades Máximas e Mínima sem Sinalização (Arts. 61 e 62)',
        conteudo:
          'Nas vias SEM sinalização regulamentadora de velocidade (art. 61), memorize a tabela clássica: Vias Urbanas — Trânsito rápido = 80 km/h | Arterial = 60 km/h | Coletora = 40 km/h | Local = 30 km/h. Vias Rurais — Rodovias de pista dupla: 110 km/h (automóveis, camionetas, caminhonetes e motocicletas) e 90 km/h (demais veículos!); Rodovias de pista simples: 100 km/h (leves/motos) e 90 km/h (demais); Estradas (não pavimentadas): 60 km/h (todos os veículos!).',
        pontosChave: [
          'Velocidade MÍNIMA (art. 62): metade da velocidade máxima estabelecida para a via (respeitadas condições operacionais).',
          'Rodovia de pista simples (Lei 13.281/16): 100 km/h para automóveis, camionetas, caminhonetes e motos; 90 km/h para ônibus/caminhões.',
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
        titulo: '5. Composição do CONTRAN (Lei 14.071/2020 e 14.599/2023) e Câmaras Temáticas',
        conteudo:
          'A composição do CONTRAN foi remodelada em 2020 e novamente em 2023: passou a ser integrado pelos Ministros de Estado responsáveis por ciência e tecnologia, educação, defesa, meio ambiente, saúde, justiça, relações exteriores, indústria e comércio, agropecuária, transportes terrestres, segurança pública e mobilidade urbana. Preside o Ministro a quem a SENATRAN está subordinada (art. 10, § 3º-A), sendo o órgão máximo normativo, consultivo e coordenador do SNT. As Câmaras Temáticas (órgãos técnicos especializados vinculados ao CONTRAN) subsidiam decisões técnicas, mas NÃO possuem poder normativo próprio para editar resoluções. O CETRAN (nos Estados) e o CONTRANDIFE (no DF) julgam recursos em 2ª instância das penalidades impostas pelos órgãos estaduais e municipais.',
        pontosChave: [
          'Câmaras Temáticas: apenas estudam e propõem normas técnicas — NÃO legislam nem multam.',
          '2ª instância de recurso contra multa de órgão federal (PRF/DNIT): colegiado especial formado pelo Coordenador-Geral da JARI, pelo Presidente da Junta que julgou o recurso e por mais um Presidente de Junta (art. 289, I).',
          'Fundo Nacional de Segurança e Educação de Trânsito (FUNSET): recebe 5% do valor arrecadado com multas de trânsito.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: '5% do valor arrecadado com as multas de trânsito são depositados mensalmente na conta do FUNSET (art. 320, § 1º).',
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
          'Distinga Parada (tempo estritamente necessário para embarque/desembarque de passageiros — art. 47) de Estacionamento (imobilização superior a esse tempo). Em vias com duas mãos e acostamento, para cruzar a pista à esquerda ou retornar, o condutor deve aguardar no acostamento à direita até que haja oportunidade segura (art. 37). O estacionamento a menos de 5 metros do bordo do alinhamento da via transversal (esquina) é infração média; estacionar em fila dupla é grave (art. 181, XI), e em vaga de idoso/PcD sem credencial é gravíssima (art. 181, XX), as duas com remoção. Na operação de carga e descarga, o CTB equipara a ESTACIONAMENTO (art. 47, parágrafo único)!',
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
        titulo: '5. Aferição de Radares (Res. 798/2020) e Proibição de Armadilha',
        conteudo:
          'A Resolução 918/2022 articula-se com a Res. 798/2020 (fiscalização de velocidade): equipamentos fixos, estáticos e portáteis devem ser aprovados pelo Inmetro e verificados periodicamente a cada 12 meses. Medidores portáteis/estáticos NÃO podem ser operados de forma escondida (atrás de árvores, viadutos ou muros sem visibilidade do agente/viatura). A instalação de radar fixo exige estudo técnico prévio. No julgamento de consistência do AIT, inconsistência formal insanável (ex.: erro de placa vs. marca/modelo divergente) obriga o arquivamento sumário pela autoridade de trânsito.',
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
        titulo: '5. Regras de Concorrência, Abordagem Obrigatória e Res. 973/2022',
        conteudo:
          'No MBFT, há infrações classificadas como "Possível sem abordagem" (ex.: avançar sinal vermelho, falar ao celular, dirigir sem cinto quando visível) e outras "Mediante abordagem" (ex.: embriaguez — salvo sinais verificáveis; falta de habilitação). Já a Resolução CONTRAN nº 973/2022 unificou todo o Regulamento de Sinalização Viária em nove volumes. Entre os detalhes cobrados: a linha de retenção e a linha de bordo são brancas; a linha de divisão de fluxos de mesmo sentido é branca; e a linha de divisão de fluxos OPOSTOS é amarela!',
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
    ],
    pegadinhasExtras: [
      {
        certo: 'A tolerância legal de pesagem de carga é de 5% sobre o PBT/PBTC e de 12,5% sobre o peso bruto transmitido por eixo.',
        pegadinha: 'Usar a antiga tolerância de 10% por eixo ou aplicar 12,5% sobre o PBT total do veículo.',
      },
      {
        certo: 'Para automóveis de passeio e caminhonetes, o porte de extintor de incêndio é facultativo desde a Res. CONTRAN 556/2015 (hoje, Res. 919/2022).',
        pegadinha: 'Dizer que dirigir automóvel de passeio sem extintor gera infração grave e retenção.',
      },
    ],
  },

  'contran-primeiros-socorros-mecanica': {
    secoesExtras: [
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
