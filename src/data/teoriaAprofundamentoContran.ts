import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — CONTRAN / MBFT / DIREÇÃO DEFENSIVA (6 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_CONTRAN: Record<string, ConteudoAprofundadoTopico> = {
  'contran-985-mbft-973-sinalizacao': {
    secoesDoutrina: [
      {
        titulo: '1. Manual Brasileiro de Fiscalização de Trânsito — MBFT (Resolução CONTRAN nº 985/2022)',
        conteudo:
          'A Resolução CONTRAN nº 985/2022 aprovou o atual Manual Brasileiro de Fiscalização de Trânsito (MBFT), num texto único. Ela substituiu a Resolução nº 925/2022, que já tinha revogado as antigas 371/2010 (Volume I) e 561/2015 (Volume II). Diretrizes centrais do MBFT para o agente de trânsito (PRF, órgão municipal, PM): (1) A regra geral é a ABORDAGEM sempre que possível, mas infrações que não exijam abordagem para constatação visual inequívoca podem ser autuadas SEM ABORDAGEM (registrando-se no campo de observações o motivo operacional ou situação observada!); (2) Na dupla/múltipla infração: o agente lavrará UM auto de infração PARA CADA infração verificada — SALVO quando uma infração for pressuposto/meio obrigatório de outra ou configurar bis in idem específico vedado nas fichas do MBFT (ex: dirigir sem CNH + não portar CNH = lavra-se apenas dirigir sem CNH — Art. 162 I!); (3) Campo de OBSERVAÇÕES do AIT: é OBRIGATÓRIO sempre que a ficha do MBFT exigir (ex: descrever qual equipamento obrigatório faltava, qual manobra perigosa ocorreu, sinais de embriaguez no termo de constatação!).',
        pontosChave: [
          'ATENÇÃO À ATUALIZAÇÃO DE RESOLUÇÃO: Provas antigas falavam na Res. 371/2010 (Volume I) e na 561/2015 (Volume II). As duas foram revogadas em 2022; o manual atual é o da Resolução CONTRAN nº 985/2022.',
          'Regra de autuação múltipla no MBFT: Se o condutor NÃO usa cinto E fala ao celular segurando o aparelho → DUAS autuações distintas (Art. 167 + Art. 252 § único)! Já se estiver sem placa dianteira E sem placa traseira → APENAS UM AIT (Art. 230, IV), especificando no campo observações!',
          'Cada ficha traz enquadramento, amparo legal, gravidade, medida administrativa, infrator, competência e os campos "Quando autuar" e "Quando não autuar".',
          'Se há infração específica, não se usa o enquadramento genérico.',
        ],
      },
      {
        titulo: '2. Manual Brasileiro de Sinalização de Trânsito — Resoluções CONTRAN nº 973/2022 e 965/2022',
        conteudo:
          'A Resolução CONTRAN nº 973/2022 instituiu o novo Regulamento da Sinalização Viária (com os volumes I a IX do MBST: regulamentação, advertência, indicação, horizontal, semafórica, dispositivos auxiliares, temporária, cicloviária e cruzamento rodoferroviário). Já a Resolução CONTRAN nº 965/2022 cuida da sinalização e da credencial das vagas reservadas a PESSOAS IDOSAS e a PESSOAS COM DEFICIÊNCIA. A credencial é emitida pelo órgão de trânsito do município de domicílio, vale em todo o país e dura cinco anos (na deficiência temporária, o prazo que o médico indicar, até um ano). Os percentuais vêm das leis: 5% para idosos (Estatuto da Pessoa Idosa, art. 41, nos termos da lei local) e 2%, com no mínimo uma vaga, para pessoas com deficiência (Lei 13.146/2015, art. 47, § 1º).',
        pontosChave: [
          'Vagas reservadas: 5% para pessoas idosas, com 60 anos ou mais (Lei 10.741/2003, art. 41), e 2% para pessoas com deficiência, com no mínimo uma vaga (Lei 13.146/2015, art. 47, § 1º). A Res. CONTRAN 965/2022 trata da sinalização e da credencial, não dos percentuais.',
          'Uso da credencial: DEVE ser colocada sobre o painel do veículo com a frente voltada para cima em local visível durante o estacionamento (estacionar sem a credencial visível no painel caracteriza infração gravíssima do Art. 181 XX, mesmo que o condutor seja idoso/PCD!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Práticos de Blitz — Fichas do MBFT (Res. 985) & Vagas Especiais (Res. 965)',
      cenario:
        'Durante fiscalização, agente flagra carro sem as duas placas de identificação (dianteira e traseira) estacionado em vaga de idoso sem a credencial visível no painel, sendo o motorista de fato um senhor de 72 anos.',
      analisePassoAPasso: [
        '1º — Pela ficha do MBFT (Res. 985/22), ausência de uma ou ambas as placas gera um ÚNICO AIT pelo Art. 230, IV (descrevendo no campo Observações "ausência de placas dianteira e traseira").',
        '2º — Pela Res. 965/22 + Art. 181 XX, mesmo tendo direito material à vaga, estacionar sem exibir a credencial oficial no painel configura a infração gravíssima!',
      ],
      conclusaoBanca: 'Ausência de 2 placas = 1 AIT; vaga de idoso exige exibição visível da credencial no painel.',
    },
    jurisprudenciaVinculada: [
      'Resolução CONTRAN nº 985/2022: Unificou o MBFT como norma nacional obrigatória aos agentes de fiscalização.',
      'Resolução CONTRAN nº 965/2022: Padroniza a sinalização das vagas de pessoas idosas e com deficiência e torna obrigatória a credencial visível no painel (arts. 11 e 14).',
    ],
    mnemonicos: [
      {
        sigla: '985 = MBFT (Fiscalização) · 973 = Sinalização · 965 = Vagas Especiais e credencial',
        significado: 'Numeração das resoluções consolidadoras de 2022',
        aplicacao: 'Resolva de imediato questões sobre qual resolução regula cada matéria após a consolidação do CONTRAN.',
      },
    ],
    dicasProva: [
      'Condutor e passageiro sem cinto ao mesmo tempo: lavra-se um único auto pelo art. 167 do CTB, e o agente anota nas observações quem estava sem o cinto.',
      'Faltar preenchimento do campo obrigatório previsto na ficha do MBFT ou erro formal essencial (como placa trocada/tipificação incoerente) impõe o cancelamento/inconsistência do AIT pela autoridade (art. 281, § 1º, I, do CTB)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Resolução CONTRAN nº 985/2022 permite a autuação sem abordagem quando a infração for constatada visualmente pelo agente sem necessidade de parada do veículo, registrando-se nas observações.',
        pegadinha: 'Afirmar que todo Auto de Infração lavrado por agente humano na via é nulo se não houver abordagem e assinatura do condutor.',
      },
      {
        certo: 'O percentual mínimo de vagas reservadas em estacionamentos regulamentados é de 5% para idosos e 2% para pessoas com deficiência.',
        pegadinha: 'Inverter os percentuais afirmando 2% para idosos e 5% para PCDs.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Pelo Estatuto da Pessoa Idosa e pela Lei Brasileira de Inclusão, a reserva de vagas de estacionamento é de:',
        opcoes: [
          '5% para idosos e 2% para pessoas com deficiência.',
          '10% para idosos e 5% para pessoas com deficiência.',
          '2% para idosos e 2% para pessoas com deficiência.',
        ],
        corretaIndex: 0,
        explicacao: 'Lei 10.741/2003, art. 41: 5% para pessoas idosas, nos termos da lei local. Lei 13.146/2015, art. 47, § 1º: 2% para pessoas com deficiência, com no mínimo uma vaga. A Resolução CONTRAN nº 965/2022 cuida da sinalização e da credencial.',
      },
      {
        pergunta: 'Em abordagem de fiscalização pelo MBFT (Res. CONTRAN 985/22), se o condutor trafegar com o veículo sem a placa dianteira E sem a placa traseira:',
        opcoes: [
          'Lavra-se apenas um Auto de Infração (Art. 230, IV), registrando-se no campo de observações a ausência de ambas as placas.',
          'Lavram-se obrigatoriamente dois Autos de Infração distintos, um por placa ausente.',
          'Aplica-se apenas advertência verbal caso apresente o CRLV-e digital.',
        ],
        corretaIndex: 0,
        explicacao: 'Regra expressa do MBFT: não há dupla autuação pelo mesmo tipo infracional de falta de placas no mesmo veículo.',
      },
    ],
  },

  'contran-996-1031-mobilidade-alcoolemia': {
    secoesDoutrina: [
      {
        titulo: '1. Resolução CONTRAN nº 996/2023 (Ciclomotores, Bicicletas Elétricas e Autopropelidos)',
        conteudo:
          'Resolução CONTRAN nº 996/2023: Definiu as regras exatas entre BICICLETA, BICICLETA ELÉTRICA, AUTOPROPELIDO (patinete/monociclo elétrico) e CICLOMOTOR! (1) CICLOMOTOR: veículo de 2 ou 3 rodas com motor à combustão até 50cm³ OU elétrico até 4 kW cuja velocidade máxima de fabricação NÃO exceda 50 km/h → EXIGE REGISTRO/EMPLACAMENTO no DETRAN, habilitação ACC ou CNH A, e uso de capacete! (Prazo final para proprietários de ciclomotores antigos regularizarem emplacamento encerrou em 31/12/2025 — a partir de 2026, todos os ciclomotores precisam estar emplacados!); (2) BICICLETA ELÉTRICA: assistência elétrica de até 1.000 W, SEM acelerador manual (o motor só ajuda quando o ciclista PEDALA — pedal assistido!), limitada a 32 km/h → NÃO exige placa nem CNH/ACC! (3) EQUIPAMENTO DE MOBILIDADE INDIVIDUAL AUTOPROPELIDO (patinetes, monociclos e também “bicicletas” com acelerador): até 1.000 W, velocidade até 32 km/h, largura <= 70 cm e distância entre eixos <= 130 cm → NÃO exige placa nem CNH/ACC!',
        pontosChave: [
          'Acelerador de punho tira o veículo da categoria de bicicleta elétrica, mas não o torna ciclomotor por si só. Se ele respeitar 1.000 W, 32 km/h, 70 cm de largura e 130 cm entre eixos, é autopropelido e dispensa placa e habilitação. O art. 2º, § 5º, fala dos autopropelidos “que se assemelham a bicicletas com acelerador”.',
          'Acima de qualquer limite do autopropelido, é ciclomotor (até 4 kW e 50 km/h: placa, capacete e ACC ou CNH A). Acima dos limites do ciclomotor, é motocicleta ou motoneta (art. 2º, §§ 6º e 7º).',
          'Velocidade de autopropelidos em áreas de circulação de pedestres (calçadas, quando autorizadas pelo órgão local): MÁXIMA de 6 km/h!',
        ],
      },
      {
        titulo: '2. Alcoolemia (Resolução CONTRAN nº 1.031/2026 e Margem do Etilômetro)',
        conteudo:
          'No CTB vigora a "Tolerância Zero" administrativa (qualquer concentração de álcool comprova a infração do Art. 165!), MAS o etilômetro possui ERRO MÁXIMO ADMISSÍVEL (margem metrológica do Inmetro, na tabela do Anexo I da Resolução nº 1.031/2026, que revogou a nº 432/2013): (1) Medição de 0,00 a 0,04 mg/L no ar alveolar → descontando a margem de 0,04 mg/L, resultado considerado ZERO (NÃO autua por teste de etilômetro se der 0,04 mg/L — atenção se não houver outros sinais!); (2) Medição entre 0,05 mg/L e 0,33 mg/L (valor considerado >= 0,01 após desconto!) → INFRAÇÃO ADMINISTRATIVA GRAVÍSSIMA x10 + suspensão 12 meses (Art. 165); (3) Medição IGUAL OU SUPERIOR A 0,34 mg/L no etilômetro (ou >= 6 dg/L no exame de sangue!) → CONFIGURA CRIME DO ART. 306 DO CTB + Infração Administrativa!',
        pontosChave: [
          'Cuidado com o valor exato: 0,34 mg/L na leitura do bafômetro já configura CRIME (pois descontando 0,04 mg/L resta 0,30 mg/L — o patamar legal do Art. 306 § 1º I do CTB)! E entre 0,05 mg/L e 0,33 mg/L na leitura = apenas infração administrativa!',
          'Sinais de alteração (art. 7º e Anexo II): com pelo menos DOIS sinais em conjunto (odor de álcool, olhos vermelhos, fala alterada, desequilíbrio), a autuação é pelo Art. 165, mesmo se houve recusa, e cabe o crime do Art. 306. Recusa sem dois sinais: Art. 165-A (art. 8º, §§ 1º e 2º).',
          'Novidades de 2026: pré-teste passivo só para triagem (art. 4º); aparelho para detectar outras drogas, certificado (art. 6º); o agente não recolhe a habilitação (art. 12); se o veículo voltar às mãos do condutor já autuado, vai ao depósito (art. 11, § 4º).',
          'O odor de álcool sozinho não basta: são pelo menos dois sinais em conjunto (art. 7º, § 1º).',
          'Exame de sangue, exame clínico e laboratório são suplementares, a critério da autoridade policial (art. 9º, § 3º). Não se colhe sangue à força.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Atuais 2025/2026 — Bike Elétrica com Acelerador (996) & Bafômetro 0,33 vs 0,34 mg/L',
      cenario:
        'Jovem conduz veículo elétrico de 2 rodas de 800 W com acelerador manual (sem pedalar) a 40 km/h sem placa nem CNH; outro motorista assopra o etilômetro registrando 0,32 mg/L de álcool no visor.',
      analisePassoAPasso: [
        '1º — O acelerador afasta a bicicleta elétrica. A velocidade de 40 km/h passa do limite do autopropelido, que é 32 km/h. O veículo é ciclomotor e exige ACC ou CNH A, capacete e registro.',
        '2º — Leitura de 0,32 mg/L no visor do bafômetro (abaixo de 0,34 mg/L) configura exclusivamente INFRAÇÃO ADMINISTRATIVA (Art. 165 CTB), NÃO configurando o crime do Art. 306 por medição isolada (salvo se houver exame de sangue >= 6 dg/L ou conjunto de sinais no termo de constatação!).',
      ],
      conclusaoBanca: 'Com acelerador e acima de 32 km/h, é ciclomotor. No etilômetro, de 0,05 a 0,33 mg/L há infração; a partir de 0,34 mg/L, também crime.',
    },
    jurisprudenciaVinculada: [
      'Resolução CONTRAN nº 996/2023: Requisitos técnicos objetivos para diferenciar bicicleta elétrica, autopropelido e ciclomotor.',
      'Resolução CONTRAN nº 1.031/2026 e Tema 1.079 do STF: margens do etilômetro (0,04 / 0,05 / 0,34 mg/L) e constitucionalidade do Art. 165-A (recusa).',
    ],
    mnemonicos: [
      {
        sigla: 'ETILÔMETRO (Visor): <= 0,04 (Nada) · 0,05 a 0,33 (Multa 165) · >= 0,34 (CRIME 306)',
        significado: 'Faixas da Resolução CONTRAN nº 1.031/2026, iguais às da antiga nº 432/2013',
        aplicacao: 'No exame de SANGUE: >= 6 dg/L = Crime (qualquer concentração > 0 no sangue = Infração!).',
      },
      {
        sigla: 'BIKE ELÉTRICA (Res. 996) = Até 1000W + Até 32 km/h + SÓ PEDAL ASSISTIDO (Sem acelerador!)',
        significado: 'Com acelerador: autopropelido, se ficar em 1.000 W, 32 km/h, 70 cm e 130 cm; acima disso, ciclomotor',
        aplicacao: 'Procure primeiro o acelerador e depois a potência, a velocidade e as medidas.',
      },
    ],
    dicasProva: [
      'A recusa sem dois sinais de alteração gera o Art. 165-A. Com dois ou mais sinais descritos no auto ou no termo, a autuação é pelo Art. 165 e cabe o flagrante pelo crime do Art. 306.',
      'A apreensão/remoção do veículo na blitz por alcoolemia só NÃO ocorrerá se se apresentar condutor habilitado e submetido ao teste com resultado negativo para levar o veículo com segurança (Art. 270 § 4º CTB)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Veículo com acelerador, 900 W, 30 km/h, 60 cm de largura e 120 cm entre eixos é autopropelido e dispensa placa e habilitação (Res. 996/2023, arts. 2º e 12).',
        pegadinha: 'Dizer que todo veículo elétrico com acelerador é ciclomotor, ou que todo veículo de até 1.000 W dispensa placa, sem conferir velocidade e medidas.',
      },
      {
        certo: 'A aferição de 0,04 mg/L no etilômetro, dentro da margem de erro metrológico, não autoriza autuação administrativa isolada pelo Art. 165.',
        pegadinha: 'Dizer que o registro de 0,01 mg/L ou 0,03 mg/L no visor do etilômetro já basta para multar em R$ 2.934,70.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos da Resolução CONTRAN nº 996/2023, para ser considerada Bicicleta Elétrica (dispensando registro, emplacamento e ACC/CNH), o equipamento deve possuir potência máxima de até 1.000 W, velocidade máxima de assistência de até 32 km/h e:',
        opcoes: [
          'Sistema que garanta funcionamento do motor exclusivamente quando o condutor pedalar (sem acelerador).',
          'Acelerador manual independente no guidão com freio a disco dianteiro.',
          'Peso máximo de 120 kg e placa de identificação traseira.',
        ],
        corretaIndex: 0,
        explicacao: 'Resolução CONTRAN nº 996/2023: bicicleta elétrica exige pedal assistido e ausência de acelerador ou variação de potência independente.',
      },
      {
        pergunta: 'Na fiscalização de alcoolemia com etilômetro (Resolução CONTRAN nº 1.031/2026), qual medição no visor do aparelho caracteriza objetivamente o CRIME do Art. 306 do CTB?',
        opcoes: [
          'Igual ou superior a 0,34 mg/L de ar alveolar.',
          'Igual ou superior a 0,05 mg/L de ar alveolar.',
          'Qualquer recusa ao teste do bafômetro, independentemente de sinais clínicos.',
        ],
        corretaIndex: 0,
        explicacao: '0,34 mg/L no visor (considerado 0,30 mg/L após desconto da margem de 0,04) caracteriza o delito do Art. 306 CTB.',
      },
    ],
  },

  'direcao-defensiva-primeiros-socorros': {
    secoesDoutrina: [
      {
        titulo: '1. Os 5 Elementos da Direção Defensiva, Tipos de Colisão & Condições Adversas',
        conteudo:
          'Direção Defensiva (Manual CONTRAN / Denatran) é dirigir de modo a evitar sinistros apesar das ações incorretas dos outros e das condições adversas. Os 5 ELEMENTOS BÁSICOS (C-A-P-D-H): Conhecimento, Atenção, Previsão (mediata/imediata), Decisão e Habilidade! Tempo de Reação + Frenagem: Tempo médio de reação de um condutor alerta = 0,75 a 1,5 segundos (Distância de Reação + Distância de Frenagem = Distância de PARADA!).',
        pontosChave: [
          'AQUAPLANAGEM / HIDROPLANAGEM (acontece quando camada de água impede contato do pneu com o asfalto): NUNCA pisar bruscamente no freio nem girar o volante com força! Deve-se TIRAR O PÉ DO ACELERADOR suavemente, segurar firme o volante reto e aguardar os pneus retomarem aderência!',
          'Regra dos 2 Segundos (Distância de Seguimento em condições normais): marque um ponto fixo à frente; quando o veículo da frente passar por ele, conte "mil e um, mil e dois" (sob chuva, neblina ou pista escorregadia, dobre para 4 a 6 segundos!).',
          'Tipos de colisão: Colisão frontal (mais letal!), colisão com o veículo da frente (falta de distância de seguimento), colisão com o veículo de trás (frear bruscamente, sem sinalizar nem olhar o retrovisor), colisão nos cruzamentos.',
          'Condições adversas: luz, tempo, via, trânsito, veículo e condutor.',
          'Com ABS, pise fundo e mantenha a pressão, sem bombear o pedal.',
        ],
      },
      {
        titulo: '2. Primeiros Socorros no Trânsito: Sinalização do Local, O Que NÃO Fazer & Ordem de Atendimento',
        conteudo:
          'Regra absoluta dos Primeiros Socorros em sinistros de trânsito: (1) PRIMEIRO garantir a própria segurança e SINALIZAR O LOCAL (triângulo a no mínimo 30 metros ou 1 passo largo por km/h da via — ex: via de 80 km/h = 80 passos; à noite, sob chuva ou neblina, DOBRA para 160 passos; se houver curva ou lombada no caminho, vá até o fim dela e recomece a contar — desligar a chave de ignição e acionar freio de estacionamento do veículo sinistrado!); (2) CHAMAR SOCORRO ESPECIALIZADO (SAMU 192 / Bombeiros 193 / PM 190 / PRF 191); (3) PROTEGER AS VÍTIMAS mantendo a respiração e imobilização cervical!',
        pontosChave: [
          'O QUE É EXPRESSAMENTE PROIBIDO NOS PRIMEIROS SOCORROS: (a) NUNCA retirar o capacete de motociclista acidentado (risco de lesão raquimedular cervical fatal!); (b) NUNCA dar água, alimento ou remédio a vítima de trauma ou inconsciente; (c) NUNCA aplicar torniquete de rotina sem treinamento ou mover a vítima sem risco iminente de incêndio/explosão/afogamento; (d) NUNCA tentar recolocar osso fraturado no lugar nem puxar objeto encravado no corpo!',
          'Controle de hemorragia externa: COMPRESSÃO DIRETA sobre o ferimento com pano limpo ou gaze estéril e elevação do membro se não houver suspeita de fratura.',
          'Depois de sinalizar e chamar o socorro, veja se a vítima responde e respira, sem mover o corpo.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Clássicos de Direção Defensiva e Primeiros Socorros',
      cenario:
        'Durante tempestade em rodovia de 100 km/h, carro entra em lâmina d’água perdendo contato dos pneus (aquaplanagem) e colide na traseira de motocicleta; um popular corre para tirar o capacete do motociclista desacordado e dar-lhe água.',
      analisePassoAPasso: [
        '1º — Na aquaplanagem, o erro clássico fatal é frear bruscamente; a manobra defensiva correta é desacelerar suavemente mantendo o volante firme em linha reta.',
        '2º — Em primeiros socorros, NUNCA se retira capacete de motociclista nem se oferece água a ferido (risco de lesão medular definitiva e broncoaspiração!); primeiro sinaliza-se a via (dobrada na chuva!), aciona-se 192/193/191 e estabiliza-se a cena.',
      ],
      conclusaoBanca: 'Desacelerar sem frear na aquaplanagem; proibido tirar capacete e dar líquidos.',
    },
    jurisprudenciaVinculada: [
      'Manual de Direção Defensiva e Primeiros Socorros (DENATRAN / SENATRAN / CONTRAN): Padronização nacional de provas teóricas e de agentes.',
      'CTB Art. 176: Deixar o condutor envolvido em sinistro com vítima de prestar/providenciar socorro e sinalizar o local é infração gravíssima x5 + suspensão.',
    ],
    mnemonicos: [
      {
        sigla: 'C-A-P-D-H (5 Elementos Direção Defensiva)',
        significado: 'Conhecimento · Atenção · Previsão · Decisão · Habilidade',
        aplicacao: 'Afasta itens que colocam "velocidade" ou "sorte" como elemento da direção defensiva.',
      },
      {
        sigla: 'SINALIZAÇÃO DE SINISTRO = 1 Passo/km·h (DOBRA na chuva, na neblina e à noite)',
        significado: 'Distância prática para posicionar triângulo/ramos antes do acidente',
        aplicacao: 'Via de 60 km/h = 60 passos em tempo bom; 120 passos à noite ou sob chuva. Se houver curva ou lombada no caminho, vá até o fim dela e recomece a contar do zero.',
      },
    ],
    dicasProva: [
      'Automóvel com transmissão automática em descida longa de serra: NÃO desça em ponto morto ("banguela" além de perigoso superaquece os freios — além de configurar infração média no Art. 231, IX!). Utilize marchas reduzidas (freio-motor)!',
      'Queimaduras em acidente: resfriar apenas com água limpa fria/soro fisiológico — JAMAIS passar manteiga, pasta de dente, pó de café ou estourar bolhas!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Ao enfrentar aquaplanagem, o motorista deve tirar o pé do acelerador suavemente sem pisar bruscamente no freio nem virar o volante.',
        pegadinha: 'Recomendar o acionamento imediato e forte do pedal de freio acompanhado de manobra rápida para o acostamento durante aquaplanagem.',
      },
      {
        certo: 'Nos primeiros socorros a motociclista caído inconsciente, deve-se manter o capacete intacto e aguardar o atendimento especializado (SAMU/Bombeiros).',
        pegadinha: 'Orientar o socorrista leigo a retirar imediatamente o capacete para verificar se há sangramento no crânio.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Ao trafegar sob forte chuva em rodovia e perceber que o veículo começou a aquaplanar (perda de aderência dos pneus sobre lâmina d’água), o procedimento defensivo correto é:',
        opcoes: [
          'Retirar suavemente o pé do acelerador, segurar o volante firme em linha reta e não frear bruscamente.',
          'Pisar fundo no pedal de freio imediatamente e esterçar para o acostamento.',
          'Acelerar bruscamente e engatar a marcha ré para forçar o escoamento da água.',
        ],
        corretaIndex: 0,
        explicacao: 'Frear ou virar bruscamente durante aquaplanagem faz o veículo rodar ao recuperar atrito; basta desacelerar sem frear mantendo direção alinhada.',
      },
      {
        pergunta: 'Em caso de acidente de trânsito com motociclista caído ao solo inconsciente, qual conduta é PROIBIDA ao socorrista leigo?',
        opcoes: [
          'Retirar o capacete da vítima ou oferecer líquidos antes da chegada da equipe especializada.',
          'Sinalizar a via a uma distância segura considerando velocidade e condições climáticas.',
          'Desligar a ignição dos veículos envolvidos para evitar princípio de incêndio.',
        ],
        corretaIndex: 0,
        explicacao: 'Retirar o capacete pode agravar fraturas cervicais gerando tetraplegia ou óbito.',
      },
    ],
  },

  'contran-sinalizacao-viaria-973': {
    secoesDoutrina: [
      {
        titulo: '1. Sinalização Vertical (Regulamentação, Advertência e Indicação) na Res. CONTRAN 973/22',
        conteudo:
          'A Resolução CONTRAN nº 973/2022 padroniza todos os sinais viários brasileiros. Regras centrais: (1) REGULAMENTAÇÃO (Série "R"): informa obrigações, limitações, proibições ou restrições — sua violação constitui INFRAÇÃO DO CTB! Exemplos críticos de diferença de placas: R-6a ("Proibido Estacionar" — 1 faixa diagonal vermelha = PODE PARAR para embarque/desembarque, só não pode estacionar!); R-6c ("Proibido Parar e Estacionar" — 2 faixas em X vermelho = NÃO pode nem parar nem estacionar!); R-14 ("Peso Bruto Total Máximo Permitido"); R-15 ("Altura Máxima Permitida"); R-16 ("Largura Máxima Permitida"); R-17 ("Peso Máximo Permitido por Eixo"); R-18 ("Comprimento Máximo Permitido")! (2) ADVERTÊNCIA (Série "A"): adverte sobre condições potencialmente perigosas na via, indicando sua natureza (fundo amarelo) — atenção a placas de ponte móvel, projeção de cascalho, pistas divididas e curva acentuada vs curva simples!',
        pontosChave: [
          'ATENÇÃO À DIFERENÇA ENTRE R-6a (1 traço) E R-6c (X): R-6a proíbe apenas ESTACIONAR (permite parada rápida de embarque/desembarque de passageiros); R-6c proíbe PARAR E ESTACIONAR!',
          'Placas de Obras / Sinalização Temporária (Volume VII do Manual, Anexo VII da Res. 973/22): possuem fundo LARANJA! (Não confunda com Advertência permanente, que é AMARELA!).',
          'Letra E sem faixa (R-6b): estacionamento regulamentado, muitas vezes com horário no complemento.',
        ],
      },
      {
        titulo: '2. Sinalização Horizontal (Cores, Dimensões) e Dispositivos Auxiliares / Semafóricos',
        conteudo:
          'Na Sinalização Horizontal (pintura no pavimento): (1) AMARELA: regula fluxos de sentidos opostos, delimita espaços proibidos para estacionamento/parada e marca obstáculos; (2) BRANCA: regula fluxos de mesmo sentido, delimita trechos de pista/acostamento, faixas de travessia de pedestres e inscrições no pavimento ("PARE", setas direcionais); (3) VERMELHA: demarca ciclovias/ciclofaixas e símbolos de cruz/pronto-socorro; (4) AZUL: símbolo das vagas reservadas a pessoas com deficiência; (5) PRETA: usada para dar contraste entre o pavimento claro (concreto) e a pintura branca/amarela! Dispositivos auxiliares: tachas ("olho de gato"), tachões, balizadores, cones, cavaletes, barreiras, defensas metálicas!',
        pontosChave: [
          'Tachas refletivas bidirecionais no eixo: refletivo AMARELO = pista dupla mão / sentidos opostos; refletivo BRANCO = mesmo sentido; refletivo VERMELHO = em pista simples de mão dupla, junto à linha de bordo do sentido oposto!',
          'Semáforo com luz AMARELA INTERMITENTE (piscando): indica CUIDADO / ATENÇÃO (não é falha obrigatória que manda parar — o condutor reduz a velocidade e respeita a preferência das normas gerais!). Luz VERMELHA INTERMITENTE = Parada Obrigatória (comum em cruzamento rodoferroviário)!',
          'Marcas longitudinais separam fluxos; transversais incluem a linha de retenção e a faixa de pedestres; a área zebrada de canalização não pode ser usada para circular.',
          'Linha dupla contínua e seccionada: só ultrapassa quem está do lado tracejado.',
          'Tachas e tachões não podem ser usados como redutores de velocidade no lugar da ondulação transversal.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Sinalização 973/22 — R-6a vs R-6c, Fundo Laranja & Amarelo Intermitente',
      cenario:
        'Durante a madrugada em avenida tranquila, semáforo opera no modo AMARELO INTERMITENTE; logo adiante há trecho em obras com placas de fundo laranja e linha contínua dupla amarela com faixa seccionada no sentido contrário.',
      analisePassoAPasso: [
        '1º — Semáforo amarelo intermitente exige redução de velocidade e atenção redobrada (NÃO exige parada absoluta caso não haja veículo na preferencial!).',
        '2º — Fundo laranja = sinalização temporária de obras; linha contínua amarela do seu lado proíbe a ultrapassagem no seu sentido (só pode ultrapassar quem trafega do lado da linha seccionada!).',
      ],
      conclusaoBanca: 'Amarelo intermitente = atenção/reduzir; obras = fundo laranja; R-6a = proibido estacionar (1 corte).',
    },
    jurisprudenciaVinculada: [
      'Resolução CONTRAN nº 973/2022: Regulamento completo da sinalização vertical, horizontal, semafórica, temporária e dispositivos auxiliares.',
      'CTB Art. 181, XVIII e XIX vs Art. 182: Estacionamento proibido vs Parada proibida.',
    ],
    mnemonicos: [
      {
        sigla: 'R-6a (1 Corte = Só Estacionar) · R-6c (X = Parar E Estacionar)',
        significado: 'Símbolos das duas placas de estacionamento/parada mais importantes',
        aplicacao: 'Com apenas 1 risco vermelho ainda pode parar rapidamente para deixar passageiro!',
      },
      {
        sigla: 'CORES DE PLACAS: Regulamentação (Vermelho) · Advertência (Amarelo) · Obras (Laranja) · Turístico (Marrom)',
        significado: 'Padrão cromático da Resolução 973/22',
        aplicacao: 'Sinalização horizontal PRETA existe para dar contraste em piso de concreto claro!',
      },
    ],
    dicasProva: [
      'A linha de retenção (transversal branca) indica ao condutor o local limite em que deve parar o veículo antes da faixa de pedestres ou do cruzamento.',
      'Setas de "Conflito" ou "Zebrado" na cor AMARELA delimitam área de canalização de fluxos opostos onde é PROIBIDO estacionar, parar ou transitar (Art. 193 CTB: transitar em marcas de canalização = Infração Gravíssima x3!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Placas de sinalização temporária utilizada em obras viárias e desvios adotam a cor laranja como fundo característico.',
        pegadinha: 'Afirmar que sinalização de obras na via utiliza exclusivamente placas de fundo verde ou azul.',
      },
      {
        certo: 'A sinalização horizontal na cor preta existe no CTB/Resolução 973 exclusivamente para gerar contraste visual entre o pavimento e as marcas viárias.',
        pegadinha: 'Dizer que existem apenas 4 cores na sinalização horizontal (excluindo a cor preta).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Se em uma pista de mão dupla a linha divisória central é dupla — sendo CONTÍNUA amarela do seu lado e SECCIONADA amarela do lado contrário —, você pode ultrapassar?',
        opcoes: [
          'Não, a ultrapassagem é proibida para quem trafega do lado da linha contínua.',
          'Sim, porque a existência de uma linha seccionada libera ambos os sentidos.',
          'Sim, desde que seja feita pelo acostamento à direita.',
        ],
        corretaIndex: 0,
        explicacao: 'Resolução 973/22: a linha contínua proíbe ultrapassar para o fluxo ao seu lado; apenas o sentido adjacente à linha seccionada pode fazê-lo.',
      },
      {
        pergunta: 'Qual placa de sinalização viária proíbe o condutor inclusive de realizar uma breve parada para embarque ou desembarque de passageiro?',
        opcoes: [
          'R-6c (Proibido Parar e Estacionar — com dois traços em "X").',
          'R-6a (Proibido Estacionar — com apenas um traço diagonal).',
          'R-6b (Estacionamento Regulamentado).',
        ],
        corretaIndex: 0,
        explicacao: 'R-6a proíbe apenas estacionar (permite parar rápido); R-6c (X) proíbe tanto parar quanto estacionar.',
      },
    ],
  },

  'contran-equipamentos-peso-dimensoes': {
    secoesDoutrina: [
      {
        titulo: '1. Pesos e Dimensões de Veículos (Resolução CONTRAN nº 882/2021)',
        conteudo:
          'A Resolução CONTRAN nº 882/2021 unificou as normas de limites de dimensões, pesos e Combinações de Veículos de Carga (CVC — substituta das antigas Res. 210 e 211!). DIMENSÕES MÁXIMAS GERAIS sem Autorização Especial de Trânsito (AET): (1) LARGURA máxima = 2,60 metros; (2) ALTURA máxima = 4,40 metros; (3) COMPRIMENTO máximo: Veículos NÃO articulados (simples, ex: caminhão toco/truck) = 14,00 metros (ônibus urbano/rodoviário de características específicas até 15,00m); Veículos ARTICULADOS com 2 unidades (caminhão-trator + semirreboque) = 18,60 metros; Veículos com REBOQUE ("Romeu e Julieta") = 19,80 metros!',
        pontosChave: [
          'Combinação com mais de duas unidades e mais de 57 t ou mais de 19,80 m só circula com AET, a autorização especial de trânsito (Res. 882/2021, art. 18). Com AET, o peso pode chegar a 74 t e o comprimento a 30 m (art. 19).',
          'O peso máximo sem AET muda com a combinação (art. 6º): 29 t no veículo não articulado; 45 t no caminhão-trator com semirreboque de menos de 16 m; até 57 t com mais de duas unidades. Por eixo: 6 t com dois pneus, 10 t com quatro pneus e 17 t no conjunto de dois eixos em tandem.',
          'TOLERÂNCIA DE BALANÇA RODOVIÁRIA (Lei 14.229/21 + Res. 882/21 — ATUALIZADA!): 5% sobre os limites regulamentares de PESO BRUTO TOTAL (PBT/PBTC) e 12,5% sobre o limite de PESO POR EIXO (antes era 10% — subiu para 12,5% no peso por eixo, desde que respeitado o PBT + 5%!)!',
          'Veículo ou combinação com PBT ou PBTC de até 50 t é fiscalizado só pelo peso total. Tandem triplo: 25,5 t.',
          'Excesso de peso: a medida administrativa é o transbordo da carga (CTB, art. 269, VIII).',
        ],
      },
      {
        titulo: 'Equipamentos Obrigatórios (Res. CONTRAN 993/2023) e Responsabilidade',
        conteudo: 'A Resolução CONTRAN nº 993/2023 (que revogou a 912/2022) lista os equipamentos obrigatórios dos veículos automotores (cinto de segurança, encosto de cabeça, espelhos retrovisores, limpador/lavador de para-brisa, buzina, macaco, chave de roda, triângulo, pneu sobressalente/estepe — exceto veículos com run-flat ou kit de reparo aprovado!, tacógrafo obrigatório para transporte de escolares, passageiros >10 lugares e carga com PBT >4.536 kg). ATENÇÃO: o extintor de incêndio (ABC) tornou-se FACULTATIVO para automóveis, utilitários, camionetas e caminhonetes desde 2015, permanecendo OBRIGATÓRIO para caminhões, caminhões-tratores, ônibus, micro-ônibus e transporte coletivo de passageiros (Res. CONTRAN nº 919/2022, art. 2º)!',
        pontosChave: [
          'Extintor ABC: FACULTATIVO em automóveis de passeio; OBRIGATÓRIO em caminhões, ônibus, micro-ônibus e transporte coletivo.',
          'Tacógrafo: obrigatório em veículos escolares, passageiros (>10 lugares) e carga (PBT >4.536 kg).',
          'Excesso de peso (CTB, art. 257, §§ 4º a 6º): responde o embarcador se for o único remetente e declarar peso menor que o aferido; o transportador, se a carga de vários embarcadores passar do PBT; os dois, se o peso declarado já superar o limite legal.',
          'Carga em caminhonete, camioneta, utilitário ou automóvel (Res. 955/2022): não pode passar dos limites de peso e dimensões do CONTRAN. Se a carga encobrir a sinalização ou a placa traseira, o veículo precisa de régua de sinalização e de segunda placa.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos PRF — Dimensões 882/21, Tolerância 12,5% por Eixo & Extintor de Incêndio',
      cenario:
        'Em posto de pesagem da PRF na BR-010, caminhão simples não articulado mede 2,55 m de largura, 4,35 m de altura e 13,80 m de comprimento, apresentando excesso de 11% no eixo traseiro (dentro dos 5% de tolerância do PBT total); além disso, um carro de passeio particular é abordado sem extintor de incêndio.',
      analisePassoAPasso: [
        '1º — As dimensões (<= 2,60m larg., <= 4,40m alt., <= 14,00m comp.) estão todas DENTRO dos limites da Res. 882/21.',
        '2º — Caminhão com peso regulamentar de até 50 t é fiscalizado, em regra, só pelo peso bruto total (Res. 882/2021, art. 50, § 1º). Dentro da tolerância de 5% no total, os 11% no eixo não geram autuação.',
        '3º — Carro particular de passeio não é obrigado a portar extintor de incêndio (obrigatório para caminhão, caminhão-trator, micro-ônibus, ônibus e transporte coletivo de passageiros)!',
      ],
      conclusaoBanca: 'Dimensões regulares, 11% <= 12,5% de tolerância no eixo sem multa, e carro de passeio dispensa extintor.',
    },
    jurisprudenciaVinculada: [
      'Resolução CONTRAN nº 882/2021 (c/ Lei 14.229/21): Dimensões máximas (2,60 x 4,40 x 14,00/18,60/19,80m) e tolerância na pesagem (5% PBT / 12,5% por eixo).',
      'Resolução CONTRAN nº 993/2023 e Art. 105 CTB: Rol atualizado de equipamentos obrigatórios e dispensa do extintor para automóveis de passeio.',
    ],
    mnemonicos: [
      {
        sigla: 'DIMENSÕES (882): 2,60m Largura · 4,40m Altura · 14m (Simples) / 18,60m (Artic.) / 19,80m (Reboque)',
        significado: 'Dimensões máximas livres de Autorização Especial (AET)',
        aplicacao: 'Acima de 19,80 m ou de 57 t: exige AET.',
      },
      {
        sigla: 'BALANÇA PRF: 5% no PBT Total · 12,5% por Eixo',
        significado: 'Tolerâncias metrológicas atuais do Art. 99 CTB / Res. 882',
        aplicacao: 'Cuidado com questões antigas que citam 7,5% ou 10% por eixo — hoje é 12,5%!',
      },
    ],
    dicasProva: [
      'Veículos equipados com pneus tipo "Run Flat" ou sistema que permita rodar vazio/selante de fábrica dispensam o pneu sobressalente (estepe), macaco e chave de roda conforme exceções regulamentares.',
      'Sistema de freios ABS e Airbag frontal duplo são obrigatórios para TODOS os veículos novos fabricados no Brasil (e Controle Eletrônico de Estabilidade — ESC — obrigatório para todos os veículos leves novos desde 2024!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A tolerância legal na fiscalização por balança rodoviária é de 5% no PBT/PBTC e de 12,5% no peso por eixo.',
        pegadinha: 'Dizer que a tolerância por eixo continua sendo de 7,5% ou 10% (atualizada para 12,5% pela Lei nº 14.229/21!).',
      },
      {
        certo: 'O extintor de incêndio é facultativo para automóveis comuns de passeio, sendo obrigatório para ônibus, micro-ônibus, caminhões, caminhões-tratores e veículos de transporte coletivo de passageiros.',
        pegadinha: 'Autuar condutor de carro de passeio particular pelo Art. 230 IX por ausência de extintor de incêndio.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Nos termos da Resolução CONTRAN nº 882/2021, sem necessidade de Autorização Especial de Trânsito (AET), a largura máxima e a altura máxima permitidas aos veículos no Brasil são:',
        opcoes: ['2,60 metros de largura e 4,40 metros de altura.', '2,40 metros de largura e 4,00 metros de altura.', '3,00 metros de largura e 4,80 metros de altura.'],
        corretaIndex: 0,
        explicacao: 'Res. CONTRAN 882/2021: 2,60m de largura máxima e 4,40m de altura máxima para veículos em geral.',
      },
      {
        pergunta: 'Atualmente, os percentuais de tolerância máxima admitidos na aferição de peso pela fiscalização rodoviária (Lei 14.229/21 e Res. 882/21) são de:',
        opcoes: ['5% sobre o PBT/PBTC e 12,5% sobre o peso por eixo.', '10% sobre o PBT/PBTC e 5% sobre o peso por eixo.', '5% sobre o PBT/PBTC e 7,5% sobre o peso por eixo.'],
        corretaIndex: 0,
        explicacao: '5% sobre o Peso Bruto Total e 12,5% sobre os limites por eixo.',
      },
    ],
  },

  'contran-primeiros-socorros-mecanica': {
    secoesDoutrina: [
      {
        titulo: '1. Primeiros Socorros Avançados no Trânsito: Hemorragias, Fraturas, Parada Cardiorrespiratória e Choques',
        conteudo:
          'Protocolo de atendimento inicial em sinistros (X-A-B-C-D-E adaptado ao socorro básico pré-hospitalar): (X) Controle de hemorragia grave exsanguinante (compressão direta firme sobre o ferimento); (A) Vias aéreas e controle da coluna cervical (NÃO hiperextender pescoço de vítima de trauma! Usar elevação da mandíbula se treinado e não remover o capacete); (B) Boa ventilação (observar expansão torácica); (C) Circulação e perfusão (checar pulso carotídeo em inconsciente e sinais de estado de choque: pele fria/pálida/úmida, taquicardia, confusão — manter vítima aquecida e imóvel sem dar líquidos!); (D) Estado neurológico; (E) Prevenção de hipotermia (cobrir vítima sem movimentar a coluna!).',
        pontosChave: [
          'FRATURA EXPOSTA (osso perfurou a pele): NUNCA tentar empurrar o osso de volta para dentro nem lavar agressivamente! Cobrir com gaze/pano limpo umedecido em soro fisiológico e imobilizar na posição encontrada!',
          'CRISE CONVULSIVA: NUNCA colocar objeto, dedo ou pano entre os dentes da vítima nem tentar segurar seus braços/pernas à força! Afastar objetos perigosos ao redor, proteger a cabeça com algo macio e, após a crise, colocar a vítima em posição lateral de segurança!',
          'OBJETO ENCRAVADO (barra de ferro, faca, vidro): NUNCA retirar o objeto do corpo da vítima — o próprio objeto pode estar tamponando um vaso arterial! Estabilizá-lo no local com curativo volumoso até chegar o hospital!',
          'Queimadura: só água corrente limpa em temperatura ambiente. Nada de gelo, pomada caseira ou furar bolhas.',
        ],
      },
      {
        titulo: '2. Mecânica Básica Preventiva, Sistemas do Veículo e Meio Ambiente (CTB / DENATRAN)',
        conteudo:
          'Conhecimentos mecânicos úteis para Agente de Trânsito e Motorista/Guarda: (1) SISTEMA DE ARREFECIMENTO (radiador, bomba d’água, válvula termostática, aditivo/etilenoglicol): mantém o motor na temperatura ideal (~90°C) — NUNCA abrir a tampa do reservatório/radiador com o motor quente sob risco de queimadura grave por jato de vapor sob pressão!; (2) SISTEMA DE LUBRIFICAÇÃO (óleo do cárter, bomba de óleo, filtro): reduz o atrito e auxilia no resfriamento interno — verificar nível com carro nivelado e motor frio/desligado; (3) SISTEMA DE FREIOS (hidráulico a disco/tambor, cilindro mestre, fluido DOT 3/4/5.1 higroscópico — absorve água com o tempo baixando o ponto de ebulição e causando "fading", perda de frenagem na serra!); (4) SISTEMA ELÉTRICO (bateria armazena energia química; ALTERNADOR recarrega a bateria e alimenta o veículo com o motor ligado — atenção: se acender luz da bateria no painel rodando = falha no alternador/correia!).',
        pontosChave: [
          'Sulco mínimo legal dos pneus (TWI — Art. 230, XVIII c/c Res. CONTRAN): 1,6 mm de profundidade mínima! Abaixo de 1,6 mm ("pneu careca") = Infração GRAVE + medida administrativa de RETENÇÃO do veículo para regularização!',
          'Catalisador e Sonda Lambda (controle de emissões): convertem gases tóxicos (CO, HC, NOx) em gases inofensivos (CO2, H2O, N2) — defeito aumenta poluição atmosférica e consumo de combustível!',
          'Motor de 4 tempos (Ciclo Otto — gasolina/etanol/flex): 1) Admissão → 2) Compressão → 3) Combustão/Explosão (ignição por faísca da vela!) → 4) Escape! (No motor Diesel não há vela de ignição — a queima ocorre por alta compressão e temperatura!).',
          'Complete o fluido de freio só depois de procurar vazamento. Calibre os pneus frios.',
          'Luz vermelha no painel pede parada em segurança; amarela pede manutenção; verde e azul mostram sistema ligado.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Mecânica & Primeiros Socorros — Pneu TWI, Alternador, Crise Convulsiva e Fratura Exposta',
      cenario:
        'Durante fiscalização, viatura aborda carro com sulco dos pneus medindo 1,2 mm e condutor relata que a luz vermelha da bateria acendeu no painel com o carro andando; momentos depois, uma testemunha passa mal com crise convulsiva.',
      analisePassoAPasso: [
        '1º — Pneu com 1,2 mm (< 1,6 mm TWI mínimo legal) caracteriza mau estado de conservação (Art. 230, XVIII CTB — Infração Grave + retenção).',
        '2º — Luz da bateria acesa com o motor funcionando indica falha no sistema de carga (ALTERNADOR ou correia quebrada) — o veículo continuará rodando até descarregar a bateria.',
        '3º — Na crise convulsiva, protege-se a cabeça sem introduzir objetos na boca e sem conter os movimentos.',
      ],
      conclusaoBanca: 'TWI mínimo = 1,6 mm; carga com motor ligado = alternador; nunca coloque objeto na boca em convulsão.',
    },
    jurisprudenciaVinculada: [
      'Resolução CONTRAN nº 913/2022 (antiga 558/80): Proíbe circulação de pneus com profundidade de sulcos inferior a 1,6 mm (indicador TWI).',
      'CTB Art. 230, XVIII: Conduzir veículo em mau estado de conservação comprometendo a segurança = Infração Grave + Retenção.',
    ],
    mnemonicos: [
      {
        sigla: 'SULCO MÍNIMO PNEU (TWI) = 1,6 mm · CICLO 4 TEMPOS = A-C-E-E (Admissão, Compressão, Explosão, Escape)',
        significado: 'Sulco mínimo do pneu e ordem dos quatro tempos do motor',
        aplicacao: 'Motor Diesel NÃO tem vela de ignição (combustão por compressão); Otto (gasolina/etanol) tem vela!',
      },
    ],
    dicasProva: [
      'Para apagar pequeno princípio de fogo no motor em carro com extintor, NUNCA abra o capô totalmente de uma vez (o excesso repentino de oxigênio expande a chama!): destrave o capô e aplique o jato do extintor pela fresta!',
      'Pressão correta dos pneus (calibragem): deve ser aferida sempre com os PNEUS FRIOS — pneu murcho demais gasta as duas bordas externas; pneu cheio demais gasta apenas o centro da banda de rodagem!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Em caso de fratura exposta ou objeto encravado no corpo da vítima, não se deve empurrar o osso nem arrancar o objeto, apenas imobilizar e cobrir com material limpo.',
        pegadinha: 'Recomendar que o socorrista alinhe imediatamente o osso exposto puxando o membro para evitar sangramento.',
      },
      {
        certo: 'Nos automóveis com motor em funcionamento, a peça responsável por gerar energia elétrica para recarregar a bateria e alimentar o sistema é o alternador.',
        pegadinha: 'Atribuir ao motor de arranque (motor de partida) a função contínua de recarregar a bateria durante o percurso na rodovia.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'A profundidade mínima legal dos sulcos da banda de rodagem dos pneus (indicador TWI) para circulação segura no Brasil é de:',
        opcoes: ['1,6 mm.', '0,8 mm.', '3,0 mm.'],
        corretaIndex: 0,
        explicacao: 'Resolução CONTRAN nº 913/2022 e normas ABNT fixam 1,6 mm como limite mínimo de segurança dos pneus.',
      },
      {
        pergunta: 'No atendimento inicial de primeiros socorros a uma vítima com objeto perfurante encravado no tórax (barra metálica), deve-se:',
        opcoes: [
          'Manter e estabilizar o objeto no local sem removê-lo até a chegada da equipe médica.',
          'Arrancar o objeto rapidamente para permitir a compressão direta da ferida.',
          'Sentar a vítima imediatamente e oferecer água fresca.',
        ],
        corretaIndex: 0,
        explicacao: 'Nunca se retira objeto encravado no local do acidente pelo risco imediato de hemorragia interna fatal por perda de tamponamento.',
      },
    ],
  },
};
