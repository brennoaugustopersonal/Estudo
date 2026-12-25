import type { ModuloDisciplinaTeoria } from './teoriaCompleta';

/**
 * 5 módulos completos para fechar lacunas reais de editais oficiais (PRF, PF, Polícia Penal,
 * PMMA, PCMA, PC-TO, GMI e SETRAN-ITZ): Física Aplicada ao Trânsito, Ética & Geopolítica,
 * Língua Estrangeira Instrumental, Redação Oficial & Discursiva e SUSP/Criminologia.
 */
export const TEORIA_NOVOS_MODULOS_COMPLETOS: ModuloDisciplinaTeoria[] = [
  // =========================================================================
  // 1. FÍSICA APLICADA AO TRÂNSITO (PRF / TRÂNSITO NACIONAL)
  // =========================================================================
  {
    id: 'fisica-prf',
    nome: 'Física Aplicada ao Trânsito (PRF)',
    sigla: 'FIS-PRF',
    concursosAlvo: ['transito-nacional', 'transito-imperatriz'],
    descricao:
      'Cinemática, dinâmica, atrito, força centrípeta, energia, impulso, colisões e óptica aplicada à perícia e fiscalização rodoviária federal.',
    topicos: [
      {
        id: 'fis-cinematica-frenagem',
        titulo: 'Cinemática Viária: MRU, MRUV, Tempo de Reação e Distância de Frenagem',
        subtitulo: 'Conversão km/h ↔ m/s, Equação de Torricelli, Distância de Parada e Ultrapassagens',
        artigosOuFundamentos: [
          'Conversão fundamental: v(m/s) = v(km/h) ÷ 3,6 (ex.: 108 km/h = 30 m/s; 72 km/h = 20 m/s; 36 km/h = 10 m/s)',
          'MRU (reação do condutor): ΔS_reacao = v₀ × t_reacao (típico 0,5 s a 1,0 s)',
          'MRUV (frenagem com desaceleração constante): Torricelli v² = v₀² + 2·a·ΔS ⇒ ΔS_frenagem = v₀² ÷ (2·|a|)',
          'Distância total de parada: ΔS_total = ΔS_reacao + ΔS_frenagem = v₀·t_r + v₀²/(2·μ·g)',
        ],
        resumoDoutrinario:
          'Na prova da PRF (CEBRASPE), Cinemática é cobrada quase sempre aplicada a acidentes, frenagem de emergência, distância de segurança e ultrapassagem de caminhões. O erro clássico de candidato é misturar km/h com m/s² ou esquecer que a distância de frenagem cresce com o QUADRADO da velocidade (dobrar a velocidade quadruplica a distância de frenagem, embora apenas dobre a distância de reação).',
        secoesDoutrina: [
          {
            titulo: '1. Conversão de Unidades e Movimento Retilíneo Uniforme (MRU)',
            conteudo:
              'A grande maioria das questões rodoviárias apresenta velocidades em km/h e aceleração gravitacional (g = 10 m/s²) ou tempo de reação em segundos. Antes de aplicar qualquer fórmula, converta km/h para m/s dividindo por 3,6. Memorize a tabuada do 3,6 para ganhar minutos preciosos: 18 km/h = 5 m/s; 36 km/h = 10 m/s; 54 km/h = 15 m/s; 72 km/h = 20 m/s; 90 km/h = 25 m/s; 108 km/h = 30 m/s; 126 km/h = 35 m/s. No MRU (velocidade constante, aceleração nula), aplica-se S = S₀ + v·t. Em problemas de ultrapassagem ou encontro de veículos, o segredo é a velocidade relativa: sentidos opostos SOMAM (v_rel = v₁ + v₂) e mesmo sentido SUBTRAEM (v_rel = |v₁ − v₂|). Lembre-se de somar o comprimento dos dois veículos (L_carro + L_caminhao) à distância relativa percorrida na ultrapassagem completa.',
            pontosChave: [
              'Na fase de reação (entre perceber o obstáculo e pisar no freio), o veículo mantém velocidade constante (MRU).',
              'Ultrapassagem em mesmo sentido: ΔS_rel = L₁ + L₂ + folga_segurança, com v_rel = v_maior − v_menor.',
            ],
          },
          {
            titulo: '2. Movimento Retilíneo Uniformemente Variado (MRUV) e Torricelli',
            conteudo:
              'Quando o condutor aciona os freios, atua uma aceleração escalar negativa (desaceleração) constante no modelo idealizado. As três equações fundamentais são: (1) v = v₀ + a·t (função da velocidade); (2) S = S₀ + v₀·t + (a·t²)/2 (função horária do espaço); e (3) v² = v₀² + 2·a·ΔS (Equação de Torricelli, usada quando o enunciado não fornece o tempo). Em frenagem até a parada total (v = 0) em pista plana, temos 0 = v₀² − 2·|a|·ΔS_f, logo ΔS_f = v₀² / (2·|a|). Como a força de atrito máxima é F_at = μ·N = μ·m·g, a desaceleração máxima independe da massa do veículo: |a| = μ·g. Portanto, dobrar a velocidade quadruplica a distância de frenagem (2² = 4) e triplicar a velocidade a multiplica por nove (3² = 9)!',
            pontosChave: [
              'Em pista seca típica (μ ≈ 0,8; g = 10 m/s²), |a| ≈ 8 m/s². Em pista molhada (μ ≈ 0,4), a frenagem DOBRA.',
              'Gráfico v × t: a área sob a curva equivale numericamente à distância percorrida (trapézio = reação + triângulo = frenagem).',
            ],
          },
          {
            titulo: '3. Distância de Parada, Tempo de Reação e Efeito do Álcool/Sono',
            conteudo:
              'A distância total de parada (ΔS_parada) soma duas parcelas de naturezas físicas distintas: ΔS_reação = v₀·t_r (linear com v₀) e ΔS_frenagem = v₀²/(2·μ·g) (quadrática com v₀). Se um motorista embriagado ou distraído ao celular tem seu tempo de reação aumentado de 0,6 s para 1,5 s a 108 km/h (30 m/s), apenas na fase de reação o carro percorre 27 m a mais antes mesmo de tocar o freio — quase dois ônibus urbanos! Por isso, o CEBRASPE costuma explorar a diferença entre afirmar que "a distância de parada é diretamente proporcional à velocidade" (ERRADO: apenas a parcela de reação é linear; a frenagem é quadrática).',
            pontosChave: [
              'Frenagem com travamento de rodas (atrito cinético μ_c) é MENOS eficiente que frenagem ABS (atrito estático μ_e > μ_c).',
              'Lombadas e radares de velocidade média operam com base na razão ΔS / Δt.',
            ],
          },
          {
            titulo: '4. Armadilhas de Perícia, Declives e Aclives (Nuances CEBRASPE)',
            conteudo:
              'Em questões de nível difícil, a PRF acrescenta inclinação da pista (ângulo θ). Em um ACLIVE (subida), a componente do peso P·senθ ajuda a frear o veículo, somando-se ao atrito: |a| = g·(μ·cosθ + senθ), reduzindo a distância de frenagem. Em um DECLIVE (descida), P·senθ empurra o carro para baixo, subtraindo do atrito: |a| = g·(μ·cosθ − senθ), aumentando drasticamente a distância de frenagem (razão física da existência de áreas de escape em serras). Também atenção à palavra "velocidade escalar média" em trajetos com trechos de ida e volta de mesma distância D: NÃO se calcula pela média aritmética (v₁ + v₂)/2, e sim pela média harmônica: v_m = (2·v₁·v₂) / (v₁ + v₂)!',
            pontosChave: [
              'Média aritmética de velocidades só vale se os TEMPOS forem iguais, nunca se as DISTÂNCIAS forem iguais.',
              'Queda livre e lançamento vertical seguem MRUV com |a| = g ≈ 10 m/s².',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Reação vs. Frenagem vs. Parada Total (v₀ = 72 km/h = 20 m/s · μ = 0,5 · g = 10 m/s²)',
          colunas: ['Fase', 'Tipo de Movimento', 'Relação com v₀', 'Fórmula', 'Exemplo (t_r = 0,8 s)'],
          linhas: [
            ['Reação', 'MRU (v constante)', 'Linear (∝ v₀)', 'ΔS_r = v₀ · t_r', '20 × 0,8 = 16 m'],
            ['Frenagem', 'MRUV (a = −μg)', 'Quadrática (∝ v₀²)', 'ΔS_f = v₀² / (2·μ·g)', '400 / 10 = 40 m'],
            ['Parada Total', 'MRU + MRUV', 'Mista (linear + quadrática)', 'ΔS_r + ΔS_f', '16 + 40 = 56 m'],
          ],
        },
        exemploAplicado: {
          titulo: 'Perícia PRF — Colisão Frontal Após Frenagem em Rodovia',
          cenario:
            'Um automóvel trafega a 108 km/h (30 m/s) em pista seca horizontal (μ = 0,75; g = 10 m/s²). O condutor avista um obstáculo a 80 m e leva 0,8 s para acionar os freios ABS. Avalie se haverá colisão.',
          analisePassoAPasso: [
            '1. Conversão: 108 km/h ÷ 3,6 = 30 m/s.',
            '2. Distância de reação (MRU): ΔS_r = 30 × 0,8 = 24 m.',
            '3. Desaceleração máxima: |a| = μ·g = 0,75 × 10 = 7,5 m/s².',
            '4. Distância de frenagem (Torricelli): ΔS_f = 30² / (2 × 7,5) = 900 / 15 = 60 m.',
            '5. Distância total de parada: 24 + 60 = 84 m > 80 m disponíveis.',
          ],
          conclusaoBanca:
            'CERTO afirmar que haverá colisão, pois o veículo necessita de 84 m para parar e o obstáculo está a apenas 80 m.',
        },
        jurisprudenciaVinculada: [
          'Resolução CONTRAN nº 798/2020 (Requisitos técnicos de fiscalização eletrônica de velocidade)',
          'CTB, arts. 28 e 29: domínio do veículo e distância de segurança',
        ],
        mnemonicos: [
          {
            sigla: 'R-LINEAR / F-QUADRÁTICA',
            significado: 'Reação cresce linearmente com v₀; Frenagem cresce com o quadrado (v₀²)',
            aplicacao: 'Derruba instantaneamente itens que dizem que dobrar a velocidade dobra a distância de frenagem.',
          },
          {
            sigla: 'SOVETÃO / VOVÔ ATÔ / TORRI',
            significado: 'S = S₀ + v₀t + at²/2 | v = v₀ + at | v² = v₀² + 2aΔS',
            aplicacao: 'Escolha Torricelli sempre que o enunciado não citar o tempo.',
          },
        ],
        dicasProva: [
          'Sempre converta km/h para m/s antes de multiplicar por segundos ou dividir por m/s².',
          'Desaceleração máxima em pista plana horizontal independe da massa: |a| = μ·g.',
          'Em trechos de mesma distância com velocidades v₁ e v₂, use média harmônica.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Ao dobrar a velocidade de um veículo, sua distância de frenagem é multiplicada por 4 (v₀²).',
            pegadinha: 'Ao dobrar a velocidade de um veículo, sua distância de frenagem também dobra.',
          },
          {
            certo: 'Na pista horizontal, a distância de frenagem depende de v₀, μ e g, mas NÃO depende da massa (modelo ideal).',
            pegadinha: 'Um carro duas vezes mais pesado percorre sempre o dobro da distância para frear no mesmo atrito.',
          },
          {
            certo: 'A distância de reação ocorre em MRU, antes de o sistema de freios atuar.',
            pegadinha: 'A distância de reação já possui desaceleração constante devido à retirada do pé do acelerador.',
          },
          {
            certo: 'O sistema ABS aproveita o atrito estático (μ_e > μ_c), reduzindo a distância de parada e mantendo a dirigibilidade.',
            pegadinha: 'Travar completamente as rodas produz maior força de atrito e para o carro mais rápido que o ABS.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Um carro a 72 km/h em pista horizontal com μ = 0,5 e g = 10 m/s² para após quantos metros de frenagem pura?',
            opcoes: ['20 m', '40 m', '56 m', '80 m'],
            corretaIndex: 1,
            explicacao: '72 km/h = 20 m/s; |a| = 0,5 × 10 = 5 m/s²; ΔS_f = 20²/(2×5) = 400/10 = 40 m.',
          },
          {
            pergunta: 'Se a velocidade de um veículo triplicar na mesma pista seca, a distância de frenagem:',
            opcoes: ['Triplica', 'Multiplica-se por 6', 'Multiplica-se por 9', 'Permanece igual'],
            corretaIndex: 2,
            explicacao: 'Como ΔS_f ∝ v₀², triplicar a velocidade implica 3² = 9 vezes a distância de frenagem.',
          },
        ],
        armadilhaBanca: 'Trocar relação quadrática (v₀²) por linear ao calcular distância de frenagem e esquecer de dividir km/h por 3,6.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'contran-mbft',
      },
      {
        id: 'fis-dinamica-centripeta-atrito',
        titulo: 'Dinâmica Rodoviária: Leis de Newton, Atrito e Força Centrípeta em Curvas',
        subtitulo: 'Inércia, Atrito Estático vs. Cinético, Curvas Planas e Sobrelevadas (Superelevação)',
        artigosOuFundamentos: [
          '1ª Lei de Newton (Inércia): fundamenta o uso obrigatório do cinto de segurança e encosto de cabeça',
          '2ª Lei de Newton: F_res = m × a (força resultante proporcional à aceleração)',
          '3ª Lei de Newton (Ação e Reação): atuam SEMPRE em corpos diferentes (nunca se anulam)',
          'Curva plana horizontal: F_cp = F_at ⇒ m·v²/R = μ_e·m·g ⇒ v_max = √(μ_e · g · R)',
        ],
        resumoDoutrinario:
          'A Dinâmica explica por que veículos derrapam em curvas, por que caminhões tombam e como o cinto e o encosto de cabeça salvam vidas. A força centrípeta NÃO é uma força nova da natureza: em curvas planas, quem faz o papel de centrípeta é o atrito lateral estático entre o pneu e o asfalto.',
        secoesDoutrina: [
          {
            titulo: '1. As Três Leis de Newton Aplicadas à Segurança Viária',
            conteudo:
              'A 1ª Lei (Inércia) explica dois fenômenos clássicos em colisões: na colisão frontal, o corpo do ocupante tende a continuar em movimento retilíneo uniforme (por isso o cinto segura o tórax e evita projeção contra o para-brisa); na colisão traseira, o veículo é empurrado para frente enquanto a cabeça tende a ficar parada (efeito chicote — prevenido pelo encosto de cabeça). A 2ª Lei (Princípio Fundamental) estabelece F_res = m·a. A 3ª Lei (Ação e Reação) determina que as forças têm mesma intensidade, mesma direção e sentidos opostos, porém atuam SEMPRE em corpos distintos — logo, jamais se anulam! Em um choque frontal entre um caminhão e um carro de passeio, a força que o caminhão exerce no carro tem EXATAMENTE a mesma magnitude da força que o carro exerce no caminhão; o estrago é maior no carro porque sua massa é menor (maior aceleração: a = F/m).',
            pontosChave: [
              'Na colisão caminhão × carro: mesma força de impacto (3ª Lei), aceleração e deformação muito maiores no carro (2ª Lei).',
              'Peso e Normal em superfície plana NÃO formam par ação-reação (ambas atuam no mesmo corpo).',
            ],
          },
          {
            titulo: '2. Força de Atrito Estático, Cinético e Aquaplanagem',
            conteudo:
              'A força de atrito estático varia de 0 até um valor máximo F_at,máx = μ_e · N, opondo-se à tendência de escorregamento. Enquanto o pneu rola sem derrapar, o ponto de contato com o solo está instantaneamente em repouso em relação ao asfalto — atuando atrito ESTÁTICO. Quando o pneu trava e desliza (ou derrapa lateralmente), passa a atuar o atrito CINÉTICO (F_at,c = μ_c · N), com μ_c < μ_e. Na aquaplanagem (hidroplanagem), uma lâmina de água impede o contato borracha-asfalto, derrubando μ para perto de zero: frear bruscamente ou virar o volante agrava a perda de controle.',
            pontosChave: [
              'Em piso horizontal, N = P = m·g. Se houver inclinação θ, N = m·g·cosθ.',
              'A área de contato do pneu não entra na fórmula ideal F_at = μ·N (embora pneus carecas percam escoamento de água).',
            ],
          },
          {
            titulo: '3. Velocidade Máxima em Curvas Planas e Superelevação (Curvas Inclinadas)',
            conteudo:
              'Em uma curva plana horizontal de raio R, a resultante centrípeta é fornecida pelo atrito lateral estático: F_cp ≤ F_at,máx ⇒ m·v²/R ≤ μ_e·m·g ⇒ v_máx = √(μ_e · g · R). Observe: (a) a velocidade máxima independe da massa do veículo; (b) dobrar o raio da curva aumenta v_máx por √2; (c) reduzir μ pela metade (chuva) reduz v_máx para cerca de 70,7%. Já em curvas com superelevação (inclinadas em ângulo θ como autódromos e trechos modernos de rodovias federais), a componente horizontal da Normal (N·senθ) auxilia ou dispensa o atrito: sem atrito, v_ideal = √(R · g · tgθ).',
            pontosChave: [
              'A chamada "força centrífuga" é uma força fictícia (inercial) percebida apenas no referencial não inercial (dentro do carro).',
              'Quanto mais fechada a curva (menor raio R), menor a velocidade segura.',
            ],
          },
          {
            titulo: '4. Tombamento vs. Derrapagem em Veículos de Carga',
            conteudo:
              'Caminhões altos e com centro de gravidade elevado podem tombar em curvas mesmo antes de derrapar lateralmente. Se o atrito for alto (pista seca com carga mal estivada), o torque da força de atrito em relação ao centro de massa pode superar o torque restaurador do peso, gerando capotamento/tombamento. Na pista escorregadia (atrito baixo), tende a ocorrer primeiro a derrapagem lateral. Nas provas CEBRASPE, esse raciocínio qualitativo aparece em itens de julgamento Certo/Errado.',
            pontosChave: [
              'Reduzir a altura do centro de gravidade aumenta a estabilidade contra tombamento.',
              'Aceleração centrípeta (a_cp = v²/R) altera a DIREÇÃO da velocidade, nunca o seu módulo.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Atrito Estático vs. Atrito Cinético na Direção e Frenagem',
          colunas: ['Propriedade', 'Atrito Estático (Pneu Rolando / ABS)', 'Atrito Cinético (Pneu Travado / Derrapando)'],
          linhas: [
            ['Estado no contato pneu-asfalto', 'Sem deslizamento relativo', 'Com deslizamento relativo'],
            ['Coeficiente típico', 'Maior (μ_e > μ_c)', 'Menor (μ_c < μ_e)'],
            ['Valor da força', 'Variável: 0 ≤ F_at ≤ μ_e·N', 'Constante: F_at = μ_c·N'],
            ['Dirigibilidade na frenagem', 'Preservada (ABS permite desviar)', 'Perdida (veículo segue em linha reta)'],
          ],
        },
        exemploAplicado: {
          titulo: 'Curva Plana Molhada — Cálculo de Velocidade Limite',
          cenario:
            'Uma curva circular plana tem raio R = 80 m. Com chuva, o coeficiente de atrito estático cai para μ_e = 0,5 (g = 10 m/s²). Qual é a velocidade máxima segura para o veículo não derrapar?',
          analisePassoAPasso: [
            '1. Igualar F_cp = F_at,máx: m·v²/R = μ_e·m·g.',
            '2. Cancelar a massa m: v² = μ_e · g · R.',
            '3. Substituir: v² = 0,5 × 10 × 80 = 400.',
            '4. Extrair raiz: v = 20 m/s. Converter: 20 × 3,6 = 72 km/h.',
          ],
          conclusaoBanca:
            'Acima de 72 km/h ocorre perda de aderência lateral independentemente de ser um carro popular ou uma carreta.',
        },
        jurisprudenciaVinculada: [
          'Resolução CONTRAN nº 798/2020 e Manual de Projeto Geométrico de Rodovias Rurais (DNER, 1999 — superelevação de curvas)',
        ],
        mnemonicos: [
          {
            sigla: 'MU-GE-RRA (√μgR)',
            significado: 'v_máx em curva plana = raiz de μ · g · R',
            aplicacao: 'Use para responder rapidamente qualquer cálculo ou proporção de curva circular plana.',
          },
        ],
        dicasProva: [
          'Par ação-reação nunca se cancela porque atua em corpos diferentes.',
          'Em curva plana, a força centrípeta é o próprio atrito estático apontando para o centro da curva.',
          'Em pista molhada, μ cai pela metade ⇒ v_máx cai para ~71% (não para a metade!).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Na colisão entre um caminhão e uma moto, as forças de interação têm exatamente o mesmo módulo (3ª Lei de Newton).',
            pegadinha: 'No choque entre um caminhão e uma moto, o caminhão aplica uma força muito maior sobre a moto.',
          },
          {
            certo: 'Força centrípeta é uma resultante que aponta para o centro da trajetória, exercida pelo atrito (curva plana).',
            pegadinha: 'A força centrífuga é uma força real que empurra o carro para fora da curva em referenciais inerciais.',
          },
          {
            certo: 'Peso e Normal no plano horizontal NÃO são par ação-reação (ambas atuam no carro).',
            pegadinha: 'A força Normal exercida pelo asfalto é a reação à força Peso do veículo.',
          },
          {
            certo: 'A velocidade máxima em curva plana com atrito independe da massa do veículo.',
            pegadinha: 'Um veículo mais pesado pode fazer uma curva plana sempre em velocidade superior sem derrapar.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual força impede um carro de sair pela tangente em uma curva plana horizontal?',
            opcoes: ['Força centrífuga', 'Atrito estático lateral', 'Força peso', 'Força de tração do motor'],
            corretaIndex: 1,
            explicacao: 'O atrito estático lateral entre os pneus e o asfalto atua como resultante centrípeta apontando para o centro.',
          },
          {
            pergunta: 'Em colisão frontal de um caminhão (20 t) com um carro (1 t), o módulo da força no carro comparado ao no caminhão é:',
            opcoes: ['20 vezes maior', 'Igual', '20 vezes menor', 'Depende da velocidade'],
            corretaIndex: 1,
            explicacao: 'Pela 3ª Lei de Newton, ação e reação têm sempre o mesmo módulo.',
          },
        ],
        armadilhaBanca: 'Confundir forças diferentes com par ação-reação (Peso/Normal) ou afirmar que força no caminhão difere da força no carro.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'contran-mbft',
      },
      {
        id: 'fis-energia-impulso-colisoes',
        titulo: 'Trabalho, Energia Cinética, Impulso e Colisões (Elástica vs. Inelástica)',
        subtitulo: 'Teorema da Energia Cinética, Conservação da Quantidade de Movimento e Zona de Deformação',
        artigosOuFundamentos: [
          'Energia Cinética: E_c = (m · v²) ÷ 2 (dobra v ⇒ quadruplica E_c)',
          'Teorema da Energia Cinética (TEC): τ_resultante = ΔE_c = E_c,final − E_c,inicial',
          'Impulso e Quantidade de Movimento: I = F_m · Δt = ΔQ = m·v_f − m·v_i',
          'Colisão perfeitamente inelástica: conserva Q, dissipa E_c máxima, corpos saem juntos',
        ],
        resumoDoutrinario:
          'Este módulo explica a engenharia dos equipamentos de proteção passiva (cinto com pré-tensionador, airbag, zonas de deformação programada e defensas metálicas). A física do impulso mostra por que aumentar o tempo de parada (Δt) reduz drasticamente a força média de impacto (F_m = ΔQ/Δt).',
        secoesDoutrina: [
          {
            titulo: '1. Trabalho e Teorema da Energia Cinética (TEC)',
            conteudo:
              'A energia cinética de um veículo é E_c = (m·v²)/2 (em Joules, usando kg e m/s). Como depende do quadrado da velocidade, um impacto a 100 km/h libera QUATRO vezes mais energia a ser dissipada na deformação da lataria e dos ocupantes do que a 50 km/h. Pelo Teorema da Energia Cinética, o trabalho realizado pela força de atrito durante a frenagem até parar equivale à perda de energia cinética: −F_at · ΔS = 0 − (m·v₀²)/2 ⇒ μ·m·g·ΔS = m·v₀²/2, confirmando novamente que ΔS = v₀²/(2·μ·g). Em frenagens prolongadas em descidas de serra, essa energia cinética (e potencial gravitacional m·g·h) é convertida em energia térmica nos discos de freio, podendo provocar superaquecimento ("fading").',
            pontosChave: [
              'Força perpendicular ao deslocamento (ex.: Normal e Peso em plano horizontal) realiza trabalho NULO.',
              'Potência média: P = τ / Δt = F · v_m (em Watts).',
            ],
          },
          {
            titulo: '2. Impulso, Quantidade de Movimento e o Papel do Airbag',
            conteudo:
              'A quantidade de movimento (momento linear) é uma grandeza vetorial: Q = m·v. O Teorema do Impulso determina que I = F_m · Δt = ΔQ. Em uma colisão até a parada total, a variação ΔQ = 0 − m·v₀ já está fixada pela massa e velocidade. Portanto, a ÚNICA forma de diminuir a força média letal (F_m) exercida sobre o crânio e o tórax do ocupante é AUMENTAR o tempo de duração do choque (Δt)! É exatamente essa a função do airbag, da carroceria deformável (crumple zone), dos barramentos de absorção em praças de pedágio e do cinto de segurança retrátil. Uma carroceria rígida e indeformável (antiga crença popular de "carro forte") reduz Δt e MATA mais ocupantes!',
            pontosChave: [
              'Impulso = área sob o gráfico F × t.',
              'Aumentar Δt em 5 vezes reduz a força média do impacto em 5 vezes (para o mesmo ΔQ).',
            ],
          },
          {
            titulo: '3. Classificação das Colisões e Conservação do Momento Linear',
            conteudo:
              'Em colisões de curta duração (sistema mecanicamente isolado, onde forças externas como o atrito são desprezíveis durante o impacto), a QUANTIDADE DE MOVIMENTO TOTAL SEMPRE se conserva (Q_antes = Q_depois), seja a colisão elástica, parcialmente elástica ou inelástica! O que diferencia os três tipos é a energia cinética e o coeficiente de restituição e = v_afastamento / v_aproximação: (a) Elástica (e = 1): conserva Q e conserva E_c; (b) Parcialmente elástica (0 < e < 1): conserva Q, mas dissipa parte de E_c em som, calor e deformação; (c) Perfeitamente inelástica (e = 0): conserva Q, dissipa a MÁXIMA fração possível de E_c e os corpos seguem juntos após o choque (v_final = [m₁v₁ + m₂v₂] / [m₁ + m₂]).',
            pontosChave: [
              'Atenção vetorial! Em colisão frontal (sentidos opostos), atribua sinal (+) para um sentido e (−) para o outro.',
              'Em colisões de trânsito reais (veículos amassados que engatam), trata-se de colisão inelástica ou parcialmente elástica.',
            ],
          },
          {
            titulo: '4. Perícia de Colisão Frontal — Velocidade Após o Engate',
            conteudo:
              'Um clássico do CEBRASPE: um carro de 1.000 kg a +20 m/s colide frontalmente com um utilitário de 2.000 kg a −10 m/s, permanecendo grudados. Qual a velocidade do conjunto logo após a colisão? Aplicando Q_antes = Q_depois: 1000·(+20) + 2000·(−10) = 20000 − 20000 = 0! O conjunto para exatamente no ponto de impacto, e 100% da energia cinética inicial é dissipada em deformação, calor e som.',
            pontosChave: [
              'NUNCA some módulos de velocidade sem sinais em colisões frontais.',
              'A energia cinética dissipada é ΔE_dissipada = E_c,antes − E_c,depois.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Comparativo de Colisões Mecânicas',
          colunas: ['Tipo de Colisão', 'Coef. Restituição (e)', 'Conserva Q?', 'Conserva E_c?', 'Comportamento Pós-Choque'],
          linhas: [
            ['Elástica', 'e = 1', 'Sim', 'Sim', 'Separam-se sem deformação permanente'],
            ['Parcialmente Elástica', '0 < e < 1', 'Sim', 'Não (parcial)', 'Separam-se com perda parcial de energia'],
            ['Perfeitamente Inelástica', 'e = 0', 'Sim', 'Não (perda máx.)', 'Seguem unidos com mesma velocidade v_f'],
          ],
        },
        exemploAplicado: {
          titulo: 'Airbag e Redução da Força Média de Impacto',
          cenario:
            'Um passageiro de 70 kg viaja a 72 km/h (20 m/s). Sem airbag, a parada ocorre em 0,02 s contra o painel. Com airbag, o tempo de desaceleração sobe para 0,10 s.',
          analisePassoAPasso: [
            '1. Quantidade de movimento inicial: Q = 70 × 20 = 1.400 kg·m/s.',
            '2. Sem airbag: F_m = 1.400 / 0,02 = 70.000 N (≈ 7 toneladas-força).',
            '3. Com airbag: F_m = 1.400 / 0,10 = 14.000 N (5× menor).',
          ],
          conclusaoBanca:
            'O airbag NÃO diminui o impulso nem a variação de quantidade de movimento; ele aumenta Δt para reduzir a força média F_m.',
        },
        jurisprudenciaVinculada: [
          'Resolução CONTRAN sobre requisitos obrigatórios de Airbag duplo e ABS em veículos novos',
        ],
        mnemonicos: [
          {
            sigla: 'Q-SEMPRE / EC-SO-ELÁSTICA',
            significado: 'Quantidade de movimento conserva em toda colisão isolada; Energia cinética só na elástica',
            aplicacao: 'Leia primeiro o tipo de colisão e só depois decida se a energia se conserva.',
          },
        ],
        dicasProva: [
          'Airbag e zona de deformação aumentam Δt e reduzem F_m — não alteram o módulo do impulso.',
          'Em colisão frontal, respeite o sinal vetorial oposto das velocidades.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'O airbag reduz a força média do impacto ao aumentar o tempo de contato (Δt), mantendo o mesmo impulso total.',
            pegadinha: 'O airbag atua reduzindo a variação da quantidade de movimento (ΔQ) sofrida pelo passageiro.',
          },
          {
            certo: 'Na colisão inelástica de um sistema isolado, a quantidade de movimento total é conservada.',
            pegadinha: 'Apenas nas colisões perfeitamente elásticas há conservação da quantidade de movimento total.',
          },
          {
            certo: 'Carros com zonas de deformação programada são mais seguros porque prolongam o tempo de colisão.',
            pegadinha: 'Quanto mais rígida e indeformável for a estrutura dianteira do automóvel, menor será a força transmitida aos ocupantes.',
          },
          {
            certo: 'Durante uma frenagem em pista plana, a força Normal realiza trabalho nulo.',
            pegadinha: 'Na frenagem horizontal, tanto o Peso quanto a Normal realizam trabalho resistente para parar o carro.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual grandeza é mantida pelo airbag ao comparar paradas de mesma massa e velocidade inicial?',
            opcoes: ['Força média', 'Aceleração média', 'Variação da quantidade de movimento (ΔQ)', 'Tempo de colisão'],
            corretaIndex: 2,
            explicacao: 'ΔQ = −m·v₀ depende apenas da massa e velocidade; o airbag aumenta Δt para reduzir F_m.',
          },
          {
            pergunta: 'Em colisão perfeitamente inelástica em sistema isolado:',
            opcoes: ['Q e E_c se conservam', 'Apenas Q se conserva', 'Apenas E_c se conserva', 'Nenhuma se conserva'],
            corretaIndex: 1,
            explicacao: 'Em sistema isolado, Q sempre se conserva; na inelástica há dissipação máxima de E_c.',
          },
        ],
        armadilhaBanca: 'Dizer que o airbag reduz o impulso ou que em colisões inelásticas não há conservação de quantidade de movimento.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'contran-mbft',
      },
      {
        id: 'fis-estatica-hidrostatica-optica',
        titulo: 'Estática, Hidrostática e Óptica Geométrica nos Espelhos Veiculares',
        subtitulo: 'Equilíbrio de Cargas, Pressão de Pneus, Espelho Retrovisor Convexo e Faróis Parabólicos',
        artigosOuFundamentos: [
          'Pressão: P = F ÷ A (pneus murchos aumentam área e aquecem; pneus supercheios perdem aderência central)',
          'Pressão hidrostática: P = P_atm + d·g·h (princípio de Pascal em freios hidráulicos)',
          'Espelho retrovisor externo: CONVEXO (imagem virtual, direita, menor — amplia campo visual)',
          'Farol automotivo: espelho côncavo / parabólico com lâmpada no foco (raios refletidos paralelos)',
        ],
        resumoDoutrinario:
          'Embora menos frequentes que Cinemática e Dinâmica, questões interdisciplinares de Estática (equilíbrio de cargas), Pascal (freios hidráulicos), Espelhos (retrovisor convexo) e Refração (ofuscamento e visibilidade sob chuva) aparecem periodicamente na PRF.',
        secoesDoutrina: [
          {
            titulo: '1. Princípio de Pascal e Sistemas de Freio Hidráulico',
            conteudo:
              'Segundo o Princípio de Pascal, um acréscimo de pressão exercido em um ponto de um líquido em equilíbrio transmite-se integralmente a todos os pontos desse líquido: ΔP = F₁/A₁ = F₂/A₂. Nos freios hidráulicos automotivos, uma pequena força F₁ aplicada pelo pedal em um êmbolo estreito (A₁) produz uma grande força F₂ nos êmbolos largos das pinças de freio (A₂). Por conservação de energia, o deslocamento do pedal é maior que o avanço da pastilha (F₁·d₁ = F₂·d₂). Se houver bolhas de ar na linha (fluido compressível), perde-se eficiência de frenagem ("pedal esponjoso").',
            pontosChave: [
              'Fluidos de freio são incompressíveis e possuem alto ponto de ebulição (DOT 3/4/5.1).',
              'Fator multiplicador de força = A₂ / A₁.',
            ],
          },
          {
            titulo: '2. Espelhos Esféricos em Retrovisores e Faróis',
            conteudo:
              'O retrovisor externo lateral direito (e frequentemente o esquerdo) utiliza espelho CONVEXO porque ele sempre forma imagem VIRTUAL, DIREITA e MENOR, ampliando significativamente o campo visual e reduzindo pontos cegos — com o efeito colateral de fazer os objetos parecerem mais distantes do que realmente estão (por isso muitos espelhos trazem o aviso em inglês). Já o retrovisor interno plano forma imagem virtual, direita e de mesmo tamanho (com reversão esquerda-direita / enantiomorfa). Nos faróis, a superfície refletora é côncava/parabólica: colocando o filamento no FOCO, os raios luminosos saem paralelos formando um feixe concentrado de longo alcance.',
            pontosChave: [
              'Espelho convexo: sempre produz imagem V-D-M (Virtual, Direita e Menor).',
              'Espelho plano: imagem simétrica ao objeto, distância imagem = distância objeto.',
            ],
          },
          {
            titulo: '3. Estática, Torque e Distribuição de Cargas em Rodovias',
            conteudo:
              'Para um caminhão ou ponte estar em equilíbrio estático, exige-se equilíbrio de translação (∑F = 0) e de rotação (∑τ = 0, onde torque τ = F · d · senθ). A fiscalização de peso por eixo (balança rodoviária PRF) evita que a concentração excessiva de carga no eixo traseiro eleve o momento fletor no asfalto e retire pressão de contato dos pneus dianteiros (direção), comprometendo a dirigibilidade.',
            pontosChave: [
              'Maior braço de alavanca (d) ⇒ maior torque para a mesma força (chave de roda longa).',
              'Centro de gravidade mais baixo melhora a estabilidade do veículo.',
            ],
          },
          {
            titulo: '4. Ondulatória: Efeito Doppler em Radares Móveis',
            conteudo:
              'Radares do tipo pistola/Doppler utilizados por policiais rodoviários emitem ondas eletromagnéticas de frequência conhecida f₀ que refletem no veículo em movimento e retornam com frequência alterada f. Se o veículo se aproxima do radar, a frequência percebida aumenta (f > f₀); se se afasta, diminui (f < f₀). A diferença Δf permite calcular com precisão a velocidade radial do veículo. Lembre-se: ondas eletromagnéticas propagam-se no vácuo à velocidade c = 3 × 10⁸ m/s, mas sofrem atenuação ou espalhamento em neblina intensa: o farol alto reflete nas gotículas e ofusca o próprio condutor.',
            pontosChave: [
              'Efeito Doppler: aproximação → maior frequência; afastamento → menor frequência.',
              'Em neblina densa, farol alto prejudica a visão devido ao espalhamento/reflexão difusa para os olhos do condutor.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Espelhos Usados no Automóvel e Características da Imagem',
          colunas: ['Componente', 'Tipo de Espelho', 'Imagem Formada', 'Finalidade Prática'],
          linhas: [
            ['Retrovisor Interno', 'Plano', 'Virtual, direita, igual', 'Percepção real de distância traseira'],
            ['Retrovisor Externo', 'Convexo', 'Virtual, direita, menor', 'Ampliar campo visual (reduz ponto cego)'],
            ['Farol Principal', 'Côncavo / Parabólico', 'Feixe paralelo (objeto no foco)', 'Iluminação de longo alcance'],
          ],
        },
        exemploAplicado: {
          titulo: 'Freio Hidráulico — Multiplicação de Força por Pascal',
          cenario:
            'No freio hidráulico, o êmbolo do pedal tem área A₁ = 2 cm² e o da pinça tem área A₂ = 20 cm². O motorista aplica 100 N no pedal.',
          analisePassoAPasso: [
            '1. Razão de áreas: A₂ / A₁ = 20 / 2 = 10.',
            '2. Por Pascal: F₂ = F₁ × (A₂ / A₁) = 100 × 10 = 1.000 N.',
            '3. A energia NÃO foi criada: a pinça avança 10× menos distância que o êmbolo do pedal.',
          ],
          conclusaoBanca:
            'A pressão se mantém igual em todo o fluido; a força multiplica-se por 10 às custas de um deslocamento 10× menor.',
        },
        jurisprudenciaVinculada: [
          'Resolução CONTRAN nº 970/2022 (Sistemas de iluminação) e Resolução nº 882/2021 (Limites de peso por eixo)',
        ],
        mnemonicos: [
          {
            sigla: 'CONVEXO = V-D-M',
            significado: 'Espelho convexo gera sempre imagem Virtual, Direita e Menor',
            aplicacao: 'Impede confusão entre côncavo e convexo no retrovisor externo.',
          },
        ],
        dicasProva: [
          'Pascal transmite PRESSÃO igualmente, não força igualmente.',
          'Doppler: aproximação aumenta frequência (não necessariamente a velocidade da onda no meio).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Os retrovisores externos convexos ampliam o campo visual e fazem os objetos parecerem mais distantes.',
            pegadinha: 'Os retrovisores externos utilizam espelhos côncavos para ampliar a imagem dos veículos que se aproximam.',
          },
          {
            certo: 'No princípio de Pascal, a variação de pressão é transmitida integralmente, multiplicando a força na razão das áreas.',
            pegadinha: 'O sistema de freio hidráulico viola a conservação de energia ao multiplicar a força em 10 vezes.',
          },
          {
            certo: 'No efeito Doppler, o radar mede variação de frequência, sem alteração da velocidade de propagação da onda no ar.',
            pegadinha: 'Quando um carro se aproxima do radar, a velocidade das ondas eletromagnéticas refletidas aumenta.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Um mergulhador está a 20 m de profundidade em água doce (densidade 1.000 kg/m³; g = 10 m/s²). Qual é a pressão exercida só pela coluna de água?',
            opcoes: ['20.000 Pa', '200.000 Pa', '2.000.000 Pa', '2.000 Pa'],
            corretaIndex: 1,
            explicacao: 'Pela lei de Stevin, p = ρ·g·h = 1.000 × 10 × 20 = 200.000 Pa, cerca de 2 atm. A pressão total soma ainda a atmosférica.',
          },
        ],
        armadilhaBanca: 'Trocar espelho convexo por côncavo no retrovisor ou confundir pressão com força no princípio de Pascal.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'contran-mbft',
      },
    ],
  },

  // =========================================================================
  // 2. ÉTICA NO SERVIÇO PÚBLICO & GEOPOLÍTICA (PRF / PF / CARREIRAS FEDERAIS)
  // =========================================================================
  {
    id: 'etica-geopolitica-prf',
    nome: 'Ética Pública, Cidadania & Geopolítica (PRF/PF)',
    sigla: 'ETI-GEO',
    concursosAlvo: ['transito-nacional', 'pf-agente', 'gmi-imperatriz'],
    descricao:
      'Decreto nº 1.171/1994, Lei nº 8.027/1990, Sistema de Gestão da Ética (Decreto nº 6.029/07) e Geopolítica Brasileira aplicada às fronteiras e rodovias federais.',
    topicos: [
      {
        id: 'etica-decreto-1171-94',
        titulo: 'Decreto nº 1.171/1994 — Código de Ética Profissional do Servidor Federal',
        subtitulo: 'Deveres, Vedações, Comissão de Ética e a Única Penalidade (Censura)',
        artigosOuFundamentos: [
          'Seção I: moralidade administrativa não se limita ao binômio legal/ilegal, exigindo equilíbrio entre legalidade e finalidade (bem comum)',
          'Comissão de Ética: criada em TODOS os órgãos/entidades da Adm. Direta e Indireta federal (3 titulares + 3 suplentes)',
          'Única penalidade aplicável pela Comissão de Ética: CENSURA (fundamentada e assinada por todos os integrantes)',
          'Distinção decisiva: servidor público para fins éticos abrange até quem presta serviço gratuito ou eventual',
        ],
        resumoDoutrinario:
          'O Decreto nº 1.171/1994 é cobrado de forma literal pelo CEBRASPE em PRF, PF e concursos federais. Os pontos campeões de erro são: (1) a única pena aplicável pela Comissão de Ética é a CENSURA; (2) a remuneração do servidor é custeada pelos tributos pagos por todos; (3) deixar o cidadão esperando em fila configura grave dano moral.',
        secoesDoutrina: [
          {
            titulo: '1. Alcance Conceitual e Primado do Bem Comum (Seção I)',
            conteudo:
              'Para o Código de Ética Federal, a dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores que devem nortear o servidor tanto no exercício do cargo quanto fora dele (a vida privada reflete na imagem da função pública). O equilíbrio entre legalidade e finalidade na conduta do servidor consolida a moralidade do ato administrativo — portanto, não basta escolher entre o legal e o ilegal, mas principalmente entre o HONESTO e o DESONESTO. A publicidade de qualquer ato administrativo é requisito de eficácia e moralidade, salvo nos casos de segurança nacional, investigações policiais ou interesse superior do Estado previamente declarados sigilosos.',
            pontosChave: [
              'Conceito amplo de servidor (inc. XXIV): inclui todo aquele que, por lei, contrato ou qualquer ato jurídico, preste serviço permanente, temporário ou excepcional, com ou SEM retribuição financeira.',
              'Toda ausência injustificada é fator de desmoralização do serviço público.',
            ],
          },
          {
            titulo: '2. Principais Deveres vs. Principais Vedações (Seções II e III)',
            conteudo:
              'Entre os deveres fundamentais destacam-se: desempenhar a tempo as atribuições; ser probo, reto, leal e justo; tratar cuidadosamente os usuários, aperfeiçoando o processo de comunicação; ter consciência de que seu trabalho é regido por princípios éticos que se materializam na adequada prestação dos serviços; comunicar imediatamente a superiores qualquer ato contrário ao interesse público; e ser assíduo e frequente. Entre as VEDAÇÕES mais importantes em prova: usar o cargo para obter favorecimento para si ou outrem; prejudicar deliberadamente a reputação de outros servidores; ser conivente com erro ou infração; usar artifícios para procrastinar o exercício regular de direito; deixar de utilizar os avanços técnicos/científicos ao seu alcance; apresentar-se embriagado no serviço OU habitualmente fora dele; e exercer atividade profissional aética.',
            pontosChave: [
              'Atenção: apresentar-se embriagado HABITUALMENTE fora do serviço também é vedação ética (item clássico CEBRASPE)!',
              'Deixar o cidadão esperando em filas ou causar atraso injustificado é considerado grave dano moral.',
            ],
          },
          {
            titulo: '3. Comissão de Ética, Penalidade de Censura e Decreto nº 6.029/2007',
            conteudo:
              'O item XXII é o mais importante de todo o decreto: a pena aplicável ao servidor público pela Comissão de Ética é EXCLUSIVAMENTE a CENSURA e sua fundamentação constará do respectivo parecer, assinado por todos os seus integrantes, com ciência do faltoso. A Comissão de Ética NÃO aplica advertência, suspensão, demissão ou cassação de aposentadoria (competências do PAD/Lei 8.112/90). Segundo o Decreto nº 6.029/2007 (Sistema de Gestão da Ética), cada comissão é integrada por 3 membros titulares e 3 suplentes, com mandatos não coincidentes de 3 anos.',
            pontosChave: [
              'Procedimento ético é reservado até conclusão final, depois torna-se público.',
              'O parecer da Comissão é encaminhado para ciência dos órgãos de gestão de pessoas (pode pesar em promoções/comissões), mas NÃO substitui processo disciplinar.',
            ],
          },
          {
            titulo: '4. Divergência e Distinção com Lei nº 8.112/90 (PAD)',
            conteudo:
              'É fundamental não confundir o processo ético (Decreto 1.171/94) com o processo disciplinar (Lei 8.112/90). No PAD, há advertência, suspensão, demissão, cassação de aposentadoria, destituição de cargo em comissão e destituição de função comissionada; na Comissão de Ética existe APENAS a censura. Além disso, a Comissão de Ética atua de ofício ou mediante provocação (inclusive denúncia identificada), e suas decisões independem das instâncias civil, penal e administrativa disciplinar.',
            pontosChave: [
              'Censura ética ≠ Advertência disciplinar da Lei 8.112/90.',
              'Servidor celetista ou terceirizado da Adm. Indireta também responde ao Decreto 1.171/94.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Comissão de Ética (Decreto 1.171/94) vs. PAD (Lei nº 8.112/90)',
          colunas: ['Critério', 'Comissão de Ética (Dec. 1.171/94)', 'PAD Disciplinar (Lei 8.112/90)'],
          linhas: [
            ['Penalidades', 'Apenas CENSURA', 'Advertência, suspensão, demissão, cassação, destituição'],
            ['Abrangência', 'Estatutários, empregados, temporários e gratuitos', 'Servidores estatutários federais'],
            ['Composição', '3 titulares + 3 suplentes (mandato 3 anos)', '3 servidores estáveis (no PAD ordinário)'],
            ['Independência', 'Esfera ética autônoma', 'Esfera administrativa disciplinar'],
          ],
        },
        exemploAplicado: {
          titulo: 'Servidor Federal Embriagado Fora do Serviço',
          cenario:
            'Um servidor público federal, fora do horário de expediente, envolve-se habitualmente em episódios de embriaguez pública em vias próximas ao órgão. A Comissão de Ética instaura procedimento e decide aplicar suspensão de 15 dias.',
          analisePassoAPasso: [
            '1. A conduta viola o Decreto 1.171/94 (Seção III, XV, "n": embriaguez no serviço ou habitualmente fora dele).',
            '2. Porém, a penalidade de SUSPENSÃO de 15 dias é ilegal nessa esfera.',
            '3. A Comissão de Ética só pode aplicar CENSURA, encaminhando eventual infração disciplinar à autoridade competente para PAD.',
          ],
          conclusaoBanca:
            'Há violação ética, mas é nula a suspensão aplicada pela Comissão de Ética — pena exclusiva é a censura.',
        },
        jurisprudenciaVinculada: [
          'Decreto nº 1.171/1994 (Código de Ética Federal) e Decreto nº 6.029/2007 (Sistema de Gestão da Ética)',
          'Lei nº 8.027/1990 (Normas de conduta dos servidores públicos civis da União)',
        ],
        mnemonicos: [
          {
            sigla: 'SÓ CENSURA',
            significado: 'Comissão de Ética só aplica Censura (parecer assinado por todos os membros)',
            aplicacao: 'Derruba imediatamente qualquer alternativa citando advertência, suspensão ou demissão ética.',
          },
        ],
        dicasProva: [
          'Não confunda "omissão da verdade" (proibida sempre, mesmo contrária ao próprio interessado!).',
          'Ética abrange quem presta serviço até sem remuneração (voluntário/estagiário).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A única penalidade aplicável pela Comissão de Ética é a censura, fundamentada em parecer assinado por todos os integrantes.',
            pegadinha: 'A Comissão de Ética pode aplicar censura, advertência ou suspensão de até 30 dias em casos graves.',
          },
          {
            certo: 'É vedado ao servidor omitir ou falsear a verdade, ainda que contrária aos interesses da própria pessoa interessada ou da Administração.',
            pegadinha: 'O servidor pode omitir a verdade quando ela prejudicar o próprio cidadão interessado no processo.',
          },
          {
            certo: 'A embriaguez no serviço ou a embriaguez habitual fora dele constitui vedação ética federal.',
            pegadinha: 'A conduta ética limita-se estritamente ao ambiente da repartição, sendo irrelevante a vida privada do servidor.',
          },
          {
            certo: 'A publicidade dos atos administrativos é requisito de eficácia e moralidade, salvo exceções legais de sigilo.',
            pegadinha: 'Por segurança jurídica, a publicidade dos atos administrativos é sempre facultativa.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Segundo o Decreto nº 1.171/1994, o servidor que deixa pessoas esperando solução em longas filas pratica:',
            opcoes: ['apenas uma falha de organização do setor, sem reflexo ético', 'atitude contra a ética, ato de desumanidade e grave dano moral aos usuários', 'crime de prevaricação', 'ato de improbidade administrativa'],
            corretaIndex: 1,
            explicacao: 'Regra deontológica X do Decreto 1.171/94: deixar pessoas à espera, em longas filas ou outro atraso, não é só atitude contra a ética ou desumanidade, mas principalmente grave dano moral aos usuários.',
          },
        ],
        armadilhaBanca: 'Atribuir penalidades da Lei 8.112/90 (advertência/suspensão/demissão) à Comissão de Ética do Decreto 1.171/94.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direito-administrativo',
      },
      {
        id: 'etica-lei-8027-conduta-policial',
        titulo: 'Lei nº 8.027/1990 & Integridade Pública no Serviço Policial Federal/PRF',
        subtitulo: 'Faltas Administrativas, Deveres de Sigilo, Conflito de Interesses (Lei 12.813/13) e LAI',
        artigosOuFundamentos: [
          'Lei nº 8.027/90: faltas puníveis com advertência (art. 3º), suspensão de até 90 dias (art. 4º) e demissão (art. 5º)',
          'Lei nº 12.813/2013: conflito de interesses (inclusive quarentena de 6 meses para altos cargos)',
          'Lei nº 12.527/2011 (LAI): publicidade como regra, sigilo como exceção (ultrassecreta 25a, secreta 15a, reservada 5a)',
          'Código de Conduta dos Funcionários Responsáveis pela Aplicação da Lei (ONU, 1979)',
        ],
        resumoDoutrinario:
          'A integridade policial integra Decreto 1.171/94, Lei 8.027/90, Conflito de Interesses (12.813/13) e Lei de Acesso à Informação (12.527/11). Em provas federais, memorizar os prazos exatos de sigilo da LAI (25/15/5 anos) e o conceito objetivo de conflito de interesses (independe de lesão efetiva ao patrimônio) evita os erros mais comuns.',
        secoesDoutrina: [
          {
            titulo: '1. Lei nº 8.027/1990 — Condutas Puníveis e Dever de Urbanidade',
            conteudo:
              'A Lei nº 8.027/1990 enumera deveres e faltas administrativas dos servidores civis da União. Advertência por escrito (art. 3º): ausentar-se do serviço sem autorização, recusar fé a documentos públicos e delegar atribuição sua a pessoa estranha à repartição. Suspensão de até 90 dias (art. 4º): retirar documento ou objeto sem autorização, opor resistência ao andamento de documento ou processo, atuar como procurador junto a repartições, atribuir a outro servidor funções estranhas ao cargo e manter cônjuge ou parente até o segundo grau sob a sua chefia imediata. Demissão (art. 5º): valer-se do cargo para obter proveito pessoal, participar da gerência de empresa, usar pessoal ou recursos da repartição em serviço particular, abandono do cargo por mais de 30 dias, inassiduidade habitual e aceitar propina ou presente. O parágrafo único inclui improbidade, insubordinação grave, ofensa física em serviço, conduta desidiosa e revelação de segredo.',
            pontosChave: [
              'Desídia não é caso de advertência: o art. 5º, parágrafo único, a pune com demissão.',
              'Aceitar propina ou presente, “de qualquer tipo ou valor”, leva à demissão. A propina também pode ser crime de corrupção passiva.',
            ],
          },
          {
            titulo: '2. Lei de Conflito de Interesses (Lei nº 12.813/2013)',
            conteudo:
              'Conflito de interesses é a situação gerada pelo confronto entre interesses públicos e privados que possa comprometer o interesse coletivo ou influenciar de maneira imprópria o desempenho da função pública. Atenção à regra de ouro: o conflito de interesses se configura INDEPENDENTEMENTE da existência de lesão ao patrimônio público ou do recebimento efetivo de vantagem! Para agentes de alto escalão (ministros, DAS-5/6 e equivalentes), há vedação de quarentena de 6 meses após deixar o cargo para atuar em empresas com interesse direto na área fiscalizada.',
            pontosChave: [
              'Configura-se mesmo sem prejuízo financeiro efetivo ao Estado.',
              'Quarentena pós-cargo: 6 meses (regra geral da Lei 12.813/13).',
            ],
          },
          {
            titulo: '3. Lei de Acesso à Informação (Lei nº 12.527/2011)',
            conteudo:
              'A LAI regulamenta o art. 5º, XXXIII da CF/88. Diretriz central: a publicidade é o preceito geral e o sigilo é a exceção. Quando o acesso for imediato, deve ser concedido; não sendo possível, prazo máximo de resposta de 20 dias, prorrogáveis por mais 10 dias mediante justificativa expressa. Prazos máximos de classificação de sigilo (art. 24): ULTRASSECRETA = 25 anos (prorrogável 1 vez por igual período); SECRETA = 15 anos; RESERVADA = 5 anos. Informações pessoais relativas à intimidade, vida privada, honra e imagem têm acesso restrito por até 100 anos da data de produção.',
            pontosChave: [
              'Prazos de sigilo: U-S-R = 25 / 15 / 5 anos. Informações pessoais = até 100 anos.',
              'Pedido de acesso à informação NÃO precisa ser motivado/justificado (vedada exigência de motivos).',
            ],
          },
          {
            titulo: '4. Conduta Policial, Sigilo de Investigações e Uso de Redes Sociais',
            conteudo:
              'Policiais federais e rodoviários federais devem respeitar a honra e imagem de abordados e custodiados (vedação de exposição sensacionalista prevista também na Lei de Abuso de Autoridade — Lei 13.869/19, art. 13 e art. 28). O vazamento de informações sigilosas de operações policiais viola simultaneamente a Lei 8.027/90, a Lei 8.112/90, o sigilo funcional (art. 325 CP) e a Lei de Abuso quando expõe indevidamente investigados.',
            pontosChave: [
              'Acesso à informação sobre violação de direitos humanos praticada por agentes públicos NÃO pode ser negado por sigilo (art. 21 LAI).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Prazos de Classificação de Sigilo na LAI (Lei nº 12.527/2011)',
          colunas: ['Grau de Sigilo', 'Prazo Máximo', 'Prorrogação', 'Observação de Prova'],
          linhas: [
            ['Ultrassecreta', '25 anos', 'Sim (1 única vez)', 'Presidente, Vice, Ministros, Cmdtes. Forças Armadas'],
            ['Secreta', '15 anos', 'Não', 'Titulares de autarquias/fundações/empresas estatais'],
            ['Reservada', '5 anos', 'Não', 'Autoridades com direção/chefia (DAS-5/6 ou eq.)'],
            ['Informação Pessoal', 'Até 100 anos', 'Não', 'Intimidade, vida privada, honra e imagem'],
          ],
        },
        exemploAplicado: {
          titulo: 'Pedido de Informação na Polícia Rodoviária Federal',
          cenario:
            'Um jornalista solicita via e-SIC dados estatísticos de acidentes por rodovia federal sem justificar a finalidade da reportagem. O servidor nega o pedido exigindo comprovação de interesse pessoal.',
          analisePassoAPasso: [
            '1. Pela LAI (art. 10 §3º), são vedadas quaisquer exigências relativas aos motivos determinantes da solicitação.',
            '2. Dados estatísticos de acidentes não são sigilosos nem dados pessoais sensíveis.',
            '3. A resposta deve ser imediata ou em até 20 dias (+10 prorrogáveis).',
          ],
          conclusaoBanca:
            'A recusa é ilegal; o cidadão não precisa motivar pedido de acesso à informação pública.',
        },
        jurisprudenciaVinculada: [
          'Lei nº 12.527/2011 (LAI), Lei nº 12.813/2013 (Conflito de Interesses) e Lei nº 8.027/1990',
        ],
        mnemonicos: [
          {
            sigla: 'U-S-R = 25-15-5',
            significado: 'Ultrassecreta (25 anos), Secreta (15 anos), Reservada (5 anos)',
            aplicacao: 'Prazos literais mais importantes da LAI em carreiras federais.',
          },
        ],
        dicasProva: [
          'Conflito de interesses existe mesmo sem dano ao erário.',
          'Pedido de LAI: prazo 20 + 10 dias; vedado exigir justificativa.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A configuração de conflito de interesses independe da existência de lesão ao patrimônio público.',
            pegadinha: 'Só há conflito de interesses quando comprovado prejuízo financeiro efetivo à Administração.',
          },
          {
            certo: 'Na LAI, o prazo máximo de resposta é de 20 dias, prorrogável por mais 10 dias com justificativa.',
            pegadinha: 'O órgão público dispõe de 30 dias prorrogáveis por igual período para responder pedidos da LAI.',
          },
          {
            certo: 'É vedado exigir os motivos determinantes do pedido de acesso a informações de interesse público.',
            pegadinha: 'O requerente deve demonstrar interesse jurídico direto e justificar o uso da informação pública.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o prazo máximo de restrição para informações classificadas como SECRETAS na LAI?',
            opcoes: ['5 anos', '10 anos', '15 anos', '25 anos'],
            corretaIndex: 2,
            explicacao: 'Ultrassecreta: 25 anos; Secreta: 15 anos; Reservada: 5 anos (art. 24 da Lei 12.527/2011).',
          },
        ],
        armadilhaBanca: 'Trocar os prazos 25/15/5 da LAI ou exigir dano ao erário para configurar conflito de interesses.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direito-administrativo',
      },
      {
        id: 'geopolitica-brasileira-fronteiras-prf',
        titulo: 'Geopolítica Brasileira: Fronteiras, Matriz Energética e Integração Sul-Americana',
        subtitulo: 'Faixa de Fronteira (150 km), Arco Norte/Sul, Corredores Bioceânicos e Segurança Integrada',
        artigosOuFundamentos: [
          'Art. 20, §2º CF/88: Faixa de Fronteira de até 150 km de largura ao longo das fronteiras terrestres (16.886 km)',
          'O Brasil tem 10 vizinhos: nove países sul-americanos e a Guiana Francesa, que é território da França (não faz fronteira com Chile e Equador)',
          'Matriz energética brasileira: alta participação de renováveis (~48–50%), sobretudo hidrelétrica, eólica, solar e biomassa',
          'Mercosul, Integração de Infraestrutura (IIRSA / Rotas de Integração) e Arco de Segurança de Fronteiras',
        ],
        resumoDoutrinario:
          'Geopolítica Brasileira na PRF articula território, economia, energia e segurança pública nas fronteiras (tráfico de drogas, armas, contrabando, descaminho e crimes ambientais na Amazônia Legal). Memorize os dois únicos países da América do Sul que NÃO fazem fronteira com o Brasil (Chile e Equador) e os 150 km da Faixa de Fronteira.',
        secoesDoutrina: [
          {
            titulo: '1. Fronteiras Terrestres, Faixa de 150 km e Ilícitos Transnacionais',
            conteudo:
              'O Brasil possui cerca de 16.886 km de fronteira terrestre com 10 vizinhos (Uruguai, Argentina, Paraguai, Bolívia, Peru, Colômbia, Venezuela, Guiana, Suriname e o departamento ultramarino da Guiana Francesa). Apenas Chile e Equador não possuem fronteira com o país. A Constituição (art. 20, §2º) fixa a faixa de até 150 km de largura ao longo das fronteiras terrestres como fundamental para a defesa do território nacional (abrange cerca de 27% do território e 588 municípios). Na atuação policial (PF, PRF, Forças Armadas), destacam-se a Tríplice Fronteira (Brasil–Paraguai–Argentina, em Foz do Iguaçu), a fronteira seca com Bolívia e Paraguai (rotas de cocaína, armas e contrabando) e o Arco Norte (crimes ambientais, garimpo ilegal e tráfico transnacional).',
            pontosChave: [
              'Únicos vizinhos ausentes na América do Sul: Chile e Equador.',
              'Faixa de Fronteira = 150 km (art. 20, §2º CF/88).',
            ],
          },
          {
            titulo: '2. Matriz Energética, Elétrica e Transição Verde',
            conteudo:
              'Atenção à distinção clássica de prova: MATRIZ ENERGÉTICA engloba TODA a energia usada (transportes, indústria, residências — petróleo ainda tem peso relevante, embora renováveis superem ~48%, quase 3× a média mundial). Já a MATRIZ ELÉTRICA refere-se apenas à geração de eletricidade, na qual o Brasil é potência verde (~85–90% renovável: hidrelétricas, crescente participação eólica no Nordeste e solar fotovoltaica distribuída, além de biomassa/etanol). O pré-sal posiciona o país entre os maiores produtores mundiais de petróleo em águas ultraprofundas.',
            pontosChave: [
              'Matriz elétrica (≈88% renovável) ≠ Matriz energética (≈49% renovável).',
              'Etanol e biodiesel diferenciam o transporte rodoviário brasileiro.',
            ],
          },
          {
            titulo: '3. Logística Rodoviária, Agroexportação e Corredores de Integração',
            conteudo:
              'Mais de 60% do transporte de cargas no Brasil ocorre pelo modal RODOVIÁRIO (herança do desenvolvimentismo de JK e baixa densidade ferroviária). Os principais eixos de escoamento incluem a BR-101/BR-116 (corredores litorâneo e interiorano), a BR-153 (Belém–Brasília, vital para TO/MA/GO), a BR-163 (Cuiabá–Santarém, escoamento do Centro-Oeste ao Arco Norte) e a BR-230 (Transamazônica). Os Corredores Bioceânicos buscam ligar o Centro-Oeste brasileiro aos portos do Pacífico (Chile/Peru), reduzindo custos e tempo de exportação para a Ásia.',
            pontosChave: [
              'MATOPIBA (MA, TO, PI, BA) é a principal fronteira agrícola moderna, integrada pela Ferrovia Norte-Sul, BR-153, BR-010 e Porto do Itaqui.',
            ],
          },
          {
            titulo: '4. Amazônia Azul, BRICS e Posição Geopolítica Global',
            conteudo:
              'A "Amazônia Azul" designa a zona econômica exclusiva e a plataforma continental brasileira no Atlântico Sul (~5,7 milhões de km²), estratégica para pesca, cabos submarinos, petróleo do pré-sal e comércio exterior (mais de 95% do comércio internacional brasileiro cruza o mar). No plano externo, o Brasil combina regionalismo sul-americano (Mercosul), pragmatismo multilateral (ONU, G20) e protagonismo no grupo BRICS+, defendendo reforma dos organismos financeiros internacionais e soberania ambiental com desenvolvimento sustentável.',
            pontosChave: [
              'Amazônia Azul ≈ 5,7 milhões de km² de jurisdição marítima.',
              'Fronteira marítima ≈ 7.367 km de litoral (sem contar reentrâncias).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Matriz Energética vs. Matriz Elétrica Brasileira (Pegadinha Frequente)',
          colunas: ['Indicador', 'O que inclui', 'Participação Renovável Aprox.', 'Principal Fonte'],
          linhas: [
            ['Matriz Energética', 'Toda energia (combustíveis + eletricidade)', '~48% a 50%', 'Petróleo e derivados (ainda líder isolado)'],
            ['Matriz Elétrica', 'Apenas geração de eletricidade', '~85% a 90%', 'Hidrelétrica (+ eólica e solar em expansão)'],
          ],
        },
        exemploAplicado: {
          titulo: 'Integração PF/PRF na Faixa de Fronteira',
          cenario:
            'Durante operação integrada a 120 km da divisa com o Paraguai, um item de prova afirma que o local já não pertence à faixa de fronteira constitucional e que o Brasil faz fronteira terrestre com o Chile.',
          analisePassoAPasso: [
            '1. A faixa de fronteira abrange até 150 km da linha divisória (120 km está DENTRO da faixa).',
            '2. O Brasil NÃO faz fronteira com Chile nem com Equador.',
          ],
          conclusaoBanca:
            'Item duplamente ERRADO: o ponto está dentro da faixa de 150 km e não há fronteira com o Chile.',
        },
        jurisprudenciaVinculada: [
          'Art. 20, §2º CF/88 (Faixa de Fronteira) e Lei nº 6.634/1979 (Atuação na Faixa de Fronteira)',
        ],
        mnemonicos: [
          {
            sigla: 'CH-E NÃO',
            significado: 'Chile e Equador são os únicos países da América do Sul sem fronteira com o Brasil',
            aplicacao: 'Acerto imediato em qualquer questão de fronteiras sul-americanas.',
          },
        ],
        dicasProva: [
          'Matriz elétrica ≠ matriz energética.',
          'Faixa de fronteira terrestre = 150 km (art. 20, §2º CF).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A faixa de fronteira constitucional abrange até 150 km de largura ao longo das fronteiras terrestres.',
            pegadinha: 'A Constituição Federal estabelece faixa de fronteira de 200 milhas náuticas ao longo da divisa terrestre.',
          },
          {
            certo: 'O Brasil não faz fronteira terrestre com o Chile nem com o Equador.',
            pegadinha: 'O Brasil é o único país sul-americano que faz fronteira terrestre com todas as demais nações do continente.',
          },
          {
            certo: 'A matriz elétrica brasileira é majoritariamente renovável (~85–90%), enquanto a matriz energética é equilibrada (~49% renovável).',
            pegadinha: 'A matriz energética brasileira é mais de 90% composta por energia hidrelétrica e eólica.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Quais países da América do Sul NÃO fazem fronteira com o Brasil?',
            opcoes: ['Peru e Bolívia', 'Paraguai e Suriname', 'Chile e Equador', 'Colômbia e Guiana'],
            corretaIndex: 2,
            explicacao: 'Chile e Equador são os únicos países sul-americanos sem fronteira com o Brasil.',
          },
        ],
        armadilhaBanca: 'Confundir matriz energética com elétrica ou incluir Chile/Equador como vizinhos diretos do Brasil.',
        questoesRelacionadasIds: ['pfprf-geo-dh-05', 'pfprf-geo-dh-01'],
        questoesDisciplinaId: 'geopolitica',
      },
    ],
  },

  // =========================================================================
  // 3. LÍNGUA ESTRANGEIRA INSTRUMENTAL (PRF / PF)
  // =========================================================================
  {
    id: 'lingua-estrangeira-prf',
    nome: 'Língua Estrangeira Instrumental (Inglês/Espanhol — PRF)',
    sigla: 'LE-PRF',
    concursosAlvo: ['transito-nacional', 'pf-agente'],
    descricao:
      'Leitura instrumental para provas do CEBRASPE: skimming, scanning, cognatos e falsos cognatos (inglês e espanhol), conectivos e referência pronominal.',
    topicos: [
      {
        id: 'le-ingles-instrumental-prf',
        titulo: 'Inglês Instrumental: Cognatos, Falsos Cognatos e Conectivos CEBRASPE',
        subtitulo: 'Skimming, Scanning, False Friends, Modal Verbs e Referência Pronominal',
        artigosOuFundamentos: [
          'Skimming (ideia central) × Scanning (busca pontual de datas, números, siglas e nomes próprios)',
          'Falsos cognatos campeões: pretend (fingir), push (empurrar), actually (na verdade), resume (retomar), parents (pais)',
          'Conectivos adversativos/concessivos: however, nevertheless, although, even though, despite, in spite of',
          'Modal verbs: must (obrigação/dedução forte), should (conselho/dever moral), may/might (possibilidade/permissão)',
        ],
        resumoDoutrinario:
          'A prova de Inglês da PRF (e eventuais textos técnicos na PF) avalia compreensão leitora de artigos jornalísticos e relatórios sobre segurança viária, direitos humanos e tecnologia — NÃO cobra regras obscuras de gramática isolada. Dominar falsos cognatos, conectivos e verbos modais elimina quase todas as armadilhas de julgamento Certo/Errado.',
        secoesDoutrina: [
          {
            titulo: '1. Técnicas de Leitura: Skimming, Scanning e Inferência Contextual',
            conteudo:
              'Em vez de traduzir palavra por palavra, leia primeiro o título, o subtítulo e a primeira frase de cada parágrafo (skimming) para captar a tese central do texto. Em seguida, localize termos-chave do item (anos, percentuais, nomes próprios, siglas) com os olhos (scanning). O CEBRASPE adora substituir uma afirmação moderada do texto ("may reduce accidents") por uma absoluta no item ("will definitely eliminate accidents") — fique atento aos verbos modais!',
            pontosChave: [
              'Title + topic sentence + conclusão revelam 80% do sentido global do artigo.',
              'Palavras-chave em negrito/itálico costumam ser alvo de referência pronominal ("it", "they", "which", "whose").',
            ],
          },
          {
            titulo: '2. Falsos Cognatos (False Friends) Mais importantes',
            conteudo:
              'Falsos cognatos são palavras parecidas com o português, mas com significado diferente: ACTUALLY = na verdade (não "atualmente", que é currently); PRETEND = fingir (não "pretender", que é intend); PUSH = empurrar (não "puxar", que é pull); PARENTS = pai e mãe (não "parentes", que são relatives); RESUME = retomar/reiniciar (não "resumir", que é summarize); ATTEND = comparecer/frequentar (não "atender", que é answer/assist); DATA = dados (plural de datum, não "data" de calendário, que é date); POLICY = política pública/diretriz (não "polícia", que é police); REALIZE = perceber (não "realizar", que é accomplish); SUPPORT = apoiar (não "suportar/tolerar", que é endure/stand).',
            pontosChave: [
              'Road safety = segurança viária | Law enforcement = aplicação da lei / policiamento.',
              'Notice = notar/aviso (não "notícia", que é news).',
            ],
          },
          {
            titulo: '3. Conectivos Lógicos e Mudanças de Sentido Argumentativo',
            conteudo:
              'Conectivos de contraste viram a direção da frase e são a armadilha predileta do CEBRASPE: HOWEVER, NEVERTHELESS, NONETHELESS, YET (contudo/entretanto); ALTHOUGH, THOUGH, EVEN THOUGH (embora + oração com verbo); DESPITE, IN SPITE OF (apesar de + substantivo/verbo-ing). Conectivos conclusivos: THEREFORE, THUS, HENCE, CONSEQUENTLY (portanto). Aditivos: MOREOVER, FURTHERMORE, IN ADDITION (além disso). Causais: BECAUSE, SINCE, AS, DUE TO, OWING TO (devido a). Condicionais: UNLESS (= if not = a menos que) — atenção máxima ao sentido negativo de UNLESS!',
            pontosChave: [
              'UNLESS = "a menos que / salvo se" (equivalente a IF... NOT).',
              'WHEREAS / WHILE indicam contraste ("ao passo que").',
            ],
          },
          {
            titulo: '4. Referência Pronominal e Voz Passiva Técnica',
            conteudo:
              'Em textos oficiais, o CEBRASPE pergunta diretamente a que termo se refere "which", "that", "it", "them", "their" ou "those". Teste sempre a substituição semântica e a concordância de número (it/its = singular; they/their/them = plural; who/whom = pessoas; which = coisas/ideias anteriores). Na voz passiva (be + particípio), lembre que o sujeito sofre a ação: "The law was amended" = a lei foi alterada.',
            pontosChave: [
              'Prefixos negativos: un-, in-, im-, dis-, non-, il-, ir- invertem completamente o sentido da frase.',
              'Sufixo -less significa "sem" (reckless = imprudente; driverless = sem motorista).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Falsos Cognatos Essenciais do Inglês em Provas Policiais',
          colunas: ['Palavra em Inglês', 'Significado REAL', 'Armadilha (NÃO significa)', 'Termo Correto para a Armadilha'],
          linhas: [
            ['Actually', 'Na verdade / de fato', 'Atualmente', 'Currently / Nowadays'],
            ['Pretend', 'Fingir', 'Pretender', 'Intend'],
            ['Policy', 'Política pública / diretriz', 'Polícia', 'Police'],
            ['Attend', 'Comparecer / assistir', 'Atender cliente', 'Assist / Answer'],
            ['Resume', 'Retomar / continuar', 'Resumir', 'Summarize'],
          ],
        },
        exemploAplicado: {
          titulo: 'Interpretação de Modal Verb em Texto de Trânsito',
          cenario:
            'Trecho original: "Stricter speed enforcement may significantly decrease fatal crashes, although infrastructure improvements remain essential." Item CEBRASPE: "According to the text, stricter enforcement guarantees zero fatalities regardless of road quality."',
          analisePassoAPasso: [
            '1. "may" indica POSSIBILIDADE, jamais garantia ("guarantees").',
            '2. "although infrastructure improvements remain essential" nega que a fiscalização dispense qualidade da via ("regardless of road quality").',
          ],
          conclusaoBanca:
            'ERRADO — o item distorce o modal verb de possibilidade e contradiz a oração concessiva com "although".',
        },
        jurisprudenciaVinculada: [
          'Padrão CEBRASPE PRF — Língua Estrangeira Moderna (compreensão textual)',
        ],
        mnemonicos: [
          {
            sigla: 'UNLESS = IF NOT',
            significado: 'Unless equivale a "a menos que / se não"',
            aplicacao: 'Inverte a condição lógica em itens de leitura em inglês.',
          },
        ],
        dicasProva: [
          'Desconfie de "always", "never", "only", "must" quando o texto usa "may", "might", "often" ou "some".',
          'Memorize os falsos cognatos: actually, pretend, policy, resume, parents.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Na leitura em inglês, "actually" significa "na verdade" ou "de fato".',
            pegadinha: 'Em textos técnicos, "actually" pode ser traduzido corretamente como "atualmente".',
          },
          {
            certo: 'O verbo modal "may" expressa possibilidade ou permissão, nunca certeza absoluta.',
            pegadinha: 'A expressão "may reduce fatalities" equivale a afirmar que a medida certamente eliminará mortes.',
          },
          {
            certo: '"Unless" tem valor condicional negativo ("a menos que / se não").',
            pegadinha: '"Unless" funciona como sinônimo de "therefore" (portanto / logo).',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é a tradução correta de "Public policy aimed at road safety"?',
            opcoes: ['Polícia pública armada na estrada', 'Política pública voltada à segurança viária', 'Patrulhamento privado rodoviário', 'Policialmente seguro'],
            corretaIndex: 1,
            explicacao: '"Policy" = política/diretriz pública (não polícia, que é "police").',
          },
        ],
        armadilhaBanca: 'Trocar falsos cognatos (actually/policy/pretend) e converter possibilidade (may/might) em certeza absoluta.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'portugues',
      },
      {
        id: 'le-espanhol-instrumental-prf',
        titulo: 'Espanhol Instrumental: Heterossemânticos (Falsos Amigos) e Conectivos',
        subtitulo: 'Heterogenéricos, Heterotônicos, Pronomes e Verbos de Alta Incidência no CEBRASPE',
        artigosOuFundamentos: [
          'Falsos amigos clássicos: embarazada (grávida), exquisito (delicioso), oficina (escritório), borrar (apagar), largo (comprido)',
          'Conectivos de oposição: sin embargo, no obstante, aunque, a pesar de, pero',
          'Marcadores de causa/conclusão: por lo tanto, así pues, debido a, puesto que, ya que',
          'Artigo neutro "LO": nunca acompanha substantivo (substantiva adjetivos/advérbios: lo bueno, lo importante)',
        ],
        resumoDoutrinario:
          'A proximidade entre o português e o espanhol cria uma falsa sensação de segurança que o CEBRASPE explora sem piedade com os HETEROSSEMÂNTICOS (falsos amigos) e expressões idiomáticas ("en cuanto", "todavía", "mientras tanto").',
        secoesDoutrina: [
          {
            titulo: '1. Heterossemânticos (Falsos Amigos) Campeões de Prova',
            conteudo:
              'Memorize os principais heterossemânticos: OFICINA = escritório (oficina mecânica é taller); LARGO = comprido (largo é ancho); EXQUISITO = refinado/delicioso; EMBARAZADA = grávida; BORRAR = apagar/deletar; ESCUCHAR = ouvir com atenção; RATO = momento/instante (rato roedor é ratón); TAZA = xícara (taça é copa); SALSA = molho (dança também); CUBIERTOS = talheres; CUELLO = pescoço; ESPALDA = costas; APELLIDO = sobrenome; FECHA = data; PRESUNTO = suposto/alegado (presunto alimentício é jamón); POLVO = poeira (molusco é pulpo); SÓTANO = porão; TALLER = oficina.',
            pontosChave: [
              'Na área policial: "presunto autor" = suposto autor! "Fecha" = data!',
              '"Apellido" = sobrenome; "apodo" = apelido.',
            ],
          },
          {
            titulo: '2. Conectivos e Advérbios Traiçoeiros',
            conteudo:
              'TODAVÍA = ainda (sinônimo de aún; NÃO é "todavia/entretanto"!); SIN EMBARGO / NO OBSTANTE = contudo/entretanto; AUNQUE = embora/ainda que; MIENTRAS = enquanto ("mientras tanto" = enquanto isso); EN CUANTO = assim que/logo que; PUESTO QUE / YA QUE = visto que/já que; POR LO TANTO = portanto; ADEMÁS = além disso; INCLUSO = inclusive; APENAS = mal/quase não.',
            pontosChave: [
              'A maior pegadinha do espanhol de concurso: traduzir "todavía" como "mas/contudo" quando significa "ainda"!',
              'Contraste real em espanhol é "sin embargo", "pero" ou "no obstante".',
            ],
          },
          {
            titulo: '3. O Artigo Neutro "LO" e Pronomes Demonstrativos/Pessoais',
            conteudo:
              'O artigo neutro LO jamais acompanha substantivos: ele acompanha adjetivos, advérbios ou particípios para criar expressões abstratas ("lo importante es prevenir" = o importante é prevenir; "lo mejor" = o melhor). Já "EL" acompanha substantivos masculinos ("el delito", "el puente"). Os heterogenéricos têm gênero oposto ao português: el puente (a ponte), el color (a cor), el viaje (a viagem), la sangre (o sangue), la leche (o leite), la costumbre (o costume), la nariz (o nariz).',
            pontosChave: [
              'Nomes masculinos terminados em -aje: el viaje, el mensaje, el paisaje → são MASCULINOS em espanhol.',
            ],
          },
          {
            titulo: '4. Interpretação Integrada de Textos Latino-Americanos',
            conteudo:
              'Segurança viária, integração do Mercosul, migração e cooperação nas fronteiras são temas próximos do cargo e bons para treinar leitura. Combine leitura global do título e dos conectivos com checagem rigorosa de pronomes ("cuyo", "su", "les") e falsos cognatos para evitar inversões de sentido.',
            pontosChave: [
              '"Desempeño" = desempenho | "Carretera" = rodovia | "Peaje" = pedágio | "Cinturón de seguridad" = cinto.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Heterossemânticos Essenciais do Espanhol em Concursos',
          colunas: ['Espanhol', 'Significado em Português', 'NÃO confundir com'],
          linhas: [
            ['Todavía', 'Ainda', 'Todavia / contudo (sin embargo)'],
            ['Presunto delito', 'Suposto delito', 'Presunto (jamón)'],
            ['Oficina', 'Escritório', 'Oficina mecânica (taller)'],
            ['Fecha', 'Data', 'Fechar (cerrar)'],
            ['Rato', 'Momento / instante', 'Rato (ratón)'],
          ],
        },
        exemploAplicado: {
          titulo: 'Tradução Contextual de "Todavía" e "Carretera"',
          cenario:
            'Texto: "Todavía existen fallas de señalización en la carretera fronteriza." Item: "O termo Todavía poderia ser substituído por Sin embargo sem alterar o sentido."',
          analisePassoAPasso: [
            '1. "Todavía" significa "AINDA" (advérbio de tempo).',
            '2. "Sin embargo" significa "NO ENTANTO / CONTUDO" (conjunção adversativa).',
          ],
          conclusaoBanca:
            'ERRADO — a substituição altera completamente a classe gramatical e o sentido da frase.',
        },
        jurisprudenciaVinculada: [
          'Padrão CEBRASPE PRF — Língua Espanhola (textos OPS/OMS e Mercosul)',
        ],
        mnemonicos: [
          {
            sigla: 'TODAVÍA = AINDA',
            significado: 'Todavía é advérbio de tempo (= aún = ainda), nunca oposição',
            aplicacao: 'Neutraliza a pegadinha nº 1 do espanhol CEBRASPE.',
          },
        ],
        dicasProva: [
          'Carretera = rodovia; camioneta = caminhonete; freno = freio; adelantamiento = ultrapassagem.',
          'Verifique sempre "LO" (neutro) × "EL" (masculino).',
        ],
        pegadinhasComparadas: [
          {
            certo: '"Todavía" em espanhol equivale a "aún" (ainda em português).',
            pegadinha: '"Todavía" é sinônimo perfeito de "sin embargo" e indica oposição.',
          },
          {
            certo: 'A expressão jurídica "presunto infractor" traduz-se por "suposto infrator".',
            pegadinha: 'Em espanhol, "oficina" significa oficina mecânica de reparação de veículos.',
          },
          {
            certo: 'O artigo neutro "lo" nunca antecede substantivo masculino em espanhol.',
            pegadinha: 'Escreve-se corretamente "lo delito" e "lo agente" em textos formais espanhóis.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o sentido de "La fecha del informe de la oficina"?',
            opcoes: ['O fechamento do relatório da mecânica', 'A data do relatório do escritório', 'A fachada do informe da fábrica', 'A falha da oficina'],
            corretaIndex: 1,
            explicacao: 'Fecha = data; informe = relatório; oficina = escritório.',
          },
        ],
        armadilhaBanca: 'Fazer tradução intuitiva por semelhança gráfica em heterossemânticos (todavía, oficina, fecha, largo, presunto).',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'portugues',
      },
      {
        id: 'le-textos-tecnicos-internacionais',
        titulo: 'Leitura Crítica de Relatórios Técnicos, Gráficos e Documentos Policiais',
        subtitulo: 'Paráfrase, Inferência vs. Extrapolação e Vocabulário Técnico (Trânsito, Cyber e Direitos Humanos)',
        artigosOuFundamentos: [
          'Diferença decisiva: INFERÊNCIA (decorre logicamente do texto) × EXTRAPOLAÇÃO (acrescenta dado ausente)',
          'Vocabulário viário: fatality rate, speeding, DUI/DWI, crosswalk, seatbelt, hit-and-run',
          'Vocabulário cibernético/PF: phishing, ransomware, breach, encryption, evidence, compliance',
          'Marcadores de citação/hedging: reportedly, allegedly, according to, estimates suggest',
        ],
        resumoDoutrinario:
          'Tanto na PRF quanto na PF, textos estrangeiros frequentemente citam estatísticas da ONU, OMS, Interpol ou relatórios de cibersegurança. O segredo está em diferenciar fato confirmado de estimativa ("allegedly", "estimates suggest") e identificar extrapolações indevidas.',
        secoesDoutrina: [
          {
            titulo: '1. Inferência Válida vs. Extrapolação Indevida',
            conteudo:
              'Uma inferência válida é uma conclusão logicamente contida no texto, mesmo que escrita com outras palavras (paráfrase fiel). Uma extrapolação ocorre quando o item acrescenta causa não mencionada, generaliza de um país para o mundo inteiro, ou transforma uma correlação ("associated with") em causalidade direta ("solely caused by").',
            pontosChave: [
              'Correlação ≠ Causalidade! "linked to" / "associated with" não significa "solely caused by".',
              'Hedging (cautela jornalística): "allegedly" (alegadamente), "reportedly" (segundo relatos).',
            ],
          },
          {
            titulo: '2. Glossário Operacional de Trânsito e Segurança Pública',
            conteudo:
              'Em Inglês: DUI/DWI (driving under the influence/while intoxicated = direção sob efeito de álcool/drogas); hit-and-run (atropelamento/colisão com fuga sem prestar socorro); speeding (excesso de velocidade); blind spot (ponto cego); rollover (capotamento); enforcement (fiscalização/aplicação da lei); smuggling (contrabando); trafficking (tráfico). Em Espanhol: alcoholemia, adelantamiento (ultrapassagem), siniestralidad vial (sinistralidade viária), narcotráfico, frontera seca.',
            pontosChave: [
              '"Hit-and-run" relaciona-se diretamente ao crime do art. 305 do CTB (fuga do local do sinistro).',
              '"DUI" relaciona-se ao art. 165/306 do CTB.',
            ],
          },
          {
            titulo: '3. Leitura de Dados Numéricos e Variações Percentuais',
            conteudo:
              'Atenção máxima à diferença entre "decreased by 20%" (caiu EM 20%, restam 80%) e "decreased to 20%" (caiu PARA 20%, queda de 80%). Igualmente, "points" / "percentage points" (pontos percentuais) difere de variação percentual relativa! Esse tipo de pegadinha derruba candidatos fluentes que leem depressa demais.',
            pontosChave: [
              '"by" = magnitude da variação | "to" = novo valor final atingido.',
              '"almost / nearly / roughly / over" indicam aproximação, nunca número exato.',
            ],
          },
          {
            titulo: '4. Reescrita e Equivalência Semântica no CEBRASPE',
            conteudo:
              'Nos itens de substituição lexical ("could be replaced by... without changing the meaning"), teste três níveis: sentido literal no contexto, registro formal e compatibilidade gramatical (preposição exigida após o verbo ou substantivo). Se mudar a preposição ou perder a nuance de cautela, a substituição é incorreta.',
            pontosChave: [
              '"Due to" exige substantivo; "because" exige oração completa (sujeito + verbo).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Diferenças Críticas de Preposição e Precisão em Dados',
          colunas: ['Expressão', 'Significado Exato', 'Pegadinha Comum'],
          linhas: [
            ['Dropped BY 30%', 'Caiu 30% (ex.: de 100 para 70)', 'Ler como "caiu para 30%"'],
            ['Dropped TO 30%', 'Caiu até o patamar de 30%', 'Ler como redução de apenas 30%'],
            ['Because of / Due to', 'Seguido de substantivo', 'Seguir com oração conjugada'],
            ['Although vs. Despite', 'Although + oração / Despite + substantivo', 'Trocar sem adaptar a estrutura'],
          ],
        },
        exemploAplicado: {
          titulo: 'Análise de "Decreased to" em Relatório da OMS',
          cenario:
            'Texto: "Traffic deaths dropped to 20% of the 2010 level after mandatory seatbelt laws." Item: "Deaths fell by 20% compared to 2010."',
          analisePassoAPasso: [
            '1. "dropped TO 20%" = caíram PARA 20% do valor inicial (redução real de 80%!).',
            '2. "fell BY 20%" = caíram EM 20% (permanecendo 80%).',
          ],
          conclusaoBanca:
            'ERRADO — preposição "to" indica patamar final, não percentual de redução.',
        },
        jurisprudenciaVinculada: [
          'Relatórios Globais de Segurança Viária (WHO / OMS) e INTERPOL — textos-base recorrentes',
        ],
        mnemonicos: [
          {
            sigla: 'BY = QUANTO / TO = ATÉ',
            significado: 'BY indica a diferença/variação; TO indica o destino final',
            aplicacao: 'Salva em gráficos e estatísticas em inglês.',
          },
        ],
        dicasProva: [
          'Não confunda "associated with" com "caused solely by".',
          'Atenção a "by" × "to" em percentuais.',
        ],
        pegadinhasComparadas: [
          {
            certo: '"Dropped to 40%" indica que o índice atingiu o valor final de 40%.',
            pegadinha: '"Dropped to 40%" e "dropped by 40%" têm exatamente o mesmo significado estatístico.',
          },
          {
            certo: '"Allegedly" sinaliza informação ainda não comprovada definitivamente.',
            pegadinha: 'O advérbio "allegedly" confirma judicialmente a autoria de um crime.',
          },
          {
            certo: '"Due to" e "despite" introduzem expressões nominais (substantivo/gerúndio).',
            pegadinha: '"Despite" pode ser substituído diretamente por "although" sem alterar a estrutura da frase.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Se acidentes passaram de 200 e "decreased by 25%", quantos restaram?',
            opcoes: ['50', '150', '175', '25'],
            corretaIndex: 1,
            explicacao: 'Queda de 25% de 200 = −50; restaram 150.',
          },
        ],
        armadilhaBanca: 'Trocar "by" por "to" em estatísticas e ignorar marcadores de incerteza como "allegedly" e "may".',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'portugues',
      },
    ],
  },

  // =========================================================================
  // 4. REDAÇÃO OFICIAL & DISCURSIVA POLICIAL (TODAS AS 8 CARREIRAS)
  // =========================================================================
  {
    id: 'redacao-oficial-discursiva',
    nome: 'Redação Oficial & Técnica de Discursiva Policial',
    sigla: 'RED-OF',
    concursosAlvo: [
      'pcma-investigador',
      'pcto-investigador',
      'pf-agente',
      'transito-nacional',
      'pmma-soldado',
      'policia-penal',
      'gmi-imperatriz',
      'transito-imperatriz',
    ],
    descricao:
      'Manual de Redação da Presidência da República (3ª ed., 2018), Decreto nº 9.758/2019, Padrão Ofício e arquitetura de dissertação e estudo de caso policial.',
    topicos: [
      {
        id: 'red-manual-presidencia-2018',
        titulo: 'Manual de Redação da Presidência (3ª Ed., 2018) & Decreto nº 9.758/2019',
        subtitulo: 'Atributos da Redação Oficial, Padrão Ofício Único, Fechos e Pronomes de Tratamento',
        artigosOuFundamentos: [
          'Atributos (3ª ed. 2018): clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade/padronização e norma padrão',
          'Extinção da distinção Ofício × Aviso × Memorando → PADRÃO OFÍCIO único',
          'Apenas 2 fechos oficiais: "Respeitosamente," (autoridade superior) e "Atenciosamente," (mesma hierarquia ou inferior)',
          'Decreto nº 9.758/2019: "Senhor" como tratamento geral no Executivo Federal (ressalvados agentes/cargos previstos em lei)',
        ],
        resumoDoutrinario:
          'A 3ª edição do Manual de Redação da Presidência da República (2018) promoveu mudanças históricas cobradas com insistência nas provas: aboliu a separação entre ofício, aviso e memorando (unificando tudo no Padrão Ofício), eliminou o uso de "Ilustríssimo Senhor" e "Digníssimo", manteve apenas dois fechos e consolidou o uso da vírgula após o fecho.',
        secoesDoutrina: [
          {
            titulo: '1. Os Atributos da Redação Oficial (Sem Confundir com Redação Literária)',
            conteudo:
              'A redação oficial tem como finalidade comunicar com impessoalidade e eficiência atos do Poder Público. Seus atributos na 3ª edição (2018) são: clareza e precisão (compreensão imediata, sem ambiguidades), objetividade (ir direto ao ponto, sem rodeios), concisão (máximo de informação com mínimo de palavras), coesão e coerência, impessoalidade (foco no interesse público, ausência de impressões pessoais ou adjetivação emocional), formalidade e padronização e uso da norma padrão da língua portuguesa. Lembre-se: impessoalidade NÃO significa eliminar verbos na 1ª pessoa do singular em absoluto (um ofício pode dizer "Comunico", "Informo"), mas sim vedar juízos pessoais, emoções e personalização do Estado.',
            pontosChave: [
              'Na 3ª edição, entrou "precisão" e "coesão e coerência" no rol expresso de atributos.',
              'Redação oficial ≠ linguagem prolixa ou juridiquês arcaico ("venho por meio desta mui respeitosamente...").',
            ],
          },
          {
            titulo: '2. O Padrão Ofício Único (Fim de Aviso e Memorando)',
            conteudo:
              'Até a 2ª edição (2002), havia três expedientes distintos: Aviso (entre Ministros), Ofício (para fora do órgão) e Memorando (interno). A 3ª edição (2018) ABOLIU essa distinção: agora existe apenas o PADRÃO OFÍCIO. A estrutura obrigatória inclui: cabeçalho (apenas na primeira página), identificação do expediente (ex.: "Ofício nº 45/2026/DG"), local e data (ex.: "Palmas, 15 de maio de 2026." — SEM ponto final após a cidade e COM ponto final após o ano; mês minúsculo!), endereçamento, assunto (em negrito, conciso), vocativo (seguido de vírgula!), texto (introdução, desenvolvimento e conclusão com parágrafos numerados — exceção: primeiro parágrafo NÃO se numera se for único ou de introdução curta, e fecho não se numera), fecho, identificação do signatário (nome em caixa alta e negrito, sem linha de assinatura acima!).',
            pontosChave: [
              'Data: nome do mês em minúsculo, sem zero à esquerda em dias 1–9 (ex.: 2 de março de 2026.).',
              'Não se usa mais linha acima do nome do signatário.',
            ],
          },
          {
            titulo: '3. Pronomes de Tratamento, Concordância e Decreto nº 9.758/2019',
            conteudo:
              'Com pronomes de tratamento ("Vossa Excelência", "Vossa Senhoria"), o verbo e o pronome possessivo vão SEMPRE para a 3ª pessoa ("Vossa Excelência enviou seu parecer", NUNCA "vosso parecer" ou "enviastes")! Já a concordância de gênero do adjetivo refere-se ao SEXO DA PESSOA: "Vossa Excelência está atento" (se homem) ou "atenta" (se mulher). Diferença clássica: "Vossa Excelência" = falando COM a autoridade; "Sua Excelência" = falando SOBRE a autoridade. O vocativo é "Excelentíssimo Senhor" apenas para chefes de Poder (Presidente da República, Presidente do Congresso, Presidente do STF); para demais autoridades usa-se "Senhor + cargo" (ex.: "Senhor Delegado,", "Senhora Juíza,").',
            pontosChave: [
              'Decreto 9.758/2019: veda "Vossa Excelência", "Ilustríssimo", "Digníssimo" e "Doutor" como regra no Executivo Federal — padrão é "Senhor(a)", salvo quando outra norma legal ou protocolo diplomático/Judiciário exigir.',
              'Jamais usar "MD", "Ilmo.", "DD."!',
            ],
          },
          {
            titulo: '4. Os Dois Únicos Fechos Oficiais (Pontuação e Hierarquia)',
            conteudo:
              'Para o serviço público brasileiro, restam APENAS dois fechos (seguidos de vírgula): (1) "Respeitosamente," — dirigido a autoridades superiores (incluindo o Presidente da República); e (2) "Atenciosamente," — dirigido a autoridades de mesma hierarquia, hierarquia inferior ou particulares. Atenção: "Cordialmente", "Saudações", "Sem mais para o momento" e "Subscrevo-me" estão ABOLIDOS no Padrão Ofício!',
            pontosChave: [
              'Superior → Respeitosamente, | Igual/Inferior → Atenciosamente,',
              'Comunicações para autoridade superior NÃO se usa "Atenciosamente,".',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Mudanças da 3ª Edição do Manual de Redação da Presidência (2018)',
          colunas: ['Elemento', 'Regra Antiga (2002)', 'Regra Atual (3ª ed. 2018)'],
          linhas: [
            ['Expedientes', 'Aviso, Ofício e Memorando separados', 'Padrão Ofício ÚNICO'],
            ['Fechos', 'Variados', 'Apenas "Respeitosamente," e "Atenciosamente,"'],
            ['Linha acima da assinatura', 'Utilizada', 'Abolida (não colocar traço/linha)'],
            ['"Ilustríssimo / Digníssimo"', 'Comum em cartas', 'Expressamente abolidos'],
            ['Número do parágrafo final (fecho)', 'Às vezes numerado', 'Fecho e identificação nunca são numerados'],
          ],
        },
        exemploAplicado: {
          titulo: 'Correção de Ofício Policial para Autoridade Superior',
          cenario:
            'Um investigador redige ofício ao Secretário de Segurança Pública contendo: "Digníssimo Senhor Secretário, Vossa Excelência recebestes vosso relatório. Cordialmente,".',
          analisePassoAPasso: [
            '1. "Digníssimo" é abolido pelo Manual (usar "Senhor Secretário,").',
            '2. "recebestes" e "vosso" estão na 2ª pessoa — erro grave! O correto é "recebeu seu relatório" (3ª pessoa).',
            '3. "Cordialmente," não existe no Padrão Ofício; para autoridade superior usa-se "Respeitosamente,".',
          ],
          conclusaoBanca:
            'Três erros formais simultâneos — o texto deve ser totalmente reescrito no Padrão Ofício.',
        },
        jurisprudenciaVinculada: [
          'Manual de Redação da Presidência da República (3ª ed., 2018) e Decreto nº 9.758/2019',
        ],
        mnemonicos: [
          {
            sigla: 'R-SUP / A-IGUAL-INF',
            significado: 'Respeitosamente para Superior; Atenciosamente para Igual ou Inferior',
            aplicacao: 'Acerto imediato em fechos de redação oficial.',
          },
          {
            sigla: 'VE-3ª (COM / SUA = SOBRE)',
            significado: 'Pronome de tratamento exige verbo/possessivo na 3ª pessoa; Vossa = com, Sua = sobre',
            aplicacao: 'Impede o erro "Vossa Excelência estáis/vosso".',
          },
        ],
        dicasProva: [
          'Ofício, aviso e memorando foram unificados no Padrão Ofício (2018).',
          'Mês por extenso em minúsculo, seguido de ponto final após o ano.',
          'Vocativo é seguido de vírgula; adjetivo concorda com o gênero real da pessoa.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A 3ª edição do Manual de Redação (2018) unificou aviso, ofício e memorando no Padrão Ofício.',
            pegadinha: 'Atualmente, o memorando continua sendo o expediente obrigatório para comunicação interna e o aviso para ministros.',
          },
          {
            certo: 'Com "Vossa Excelência", o verbo e o possessivo ficam na 3ª pessoa ("Vossa Excelência analisou seu processo").',
            pegadinha: 'O correto é escrever "Vossa Excelência analisastes vosso processo".',
          },
          {
            certo: 'O adjetivo que acompanha "Vossa Excelência" concorda com o sexo da autoridade (atento/atenta).',
            pegadinha: 'Como "Excelência" é substantivo feminino, o adjetivo deve ficar sempre no feminino mesmo para homens.',
          },
          {
            certo: 'Apenas "Respeitosamente," e "Atenciosamente," são fechos oficiais admitidos no Padrão Ofício.',
            pegadinha: 'O fecho "Cordialmente," pode ser usado em ofícios dirigidos a autoridades de mesma hierarquia.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Pelo Manual de Redação da Presidência, o pronome de tratamento leva o verbo para:',
            opcoes: ['a 2ª pessoa do plural, como em "Vossa Senhoria conheceis"', 'a 3ª pessoa, como em "Vossa Senhoria designará"', 'a 2ª pessoa do singular, por se dirigir ao destinatário', 'a 1ª pessoa do plural, por modéstia'],
            corretaIndex: 1,
            explicacao: 'O pronome de tratamento se refere à pessoa com quem se fala, mas a concordância é sempre na 3ª pessoa: "Vossa Senhoria designará seu substituto".',
          },
        ],
        armadilhaBanca: 'Manter "memorando/aviso" separados, concordar pronome de tratamento na 2ª pessoa ou concordar adjetivo no feminino por causa da palavra "Excelência".',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'portugues',
      },
      {
        id: 'red-dissertacao-policial-cebraspe',
        titulo: 'Dissertação Policial: Estrutura, Tópicos do Espelho e Nota Máxima',
        subtitulo: 'Fórmula de Cálculo CEBRASPE (NC − 2×NE/TL), Parágrafos de Desenvolvimento e Repertório',
        artigosOuFundamentos: [
          'Fórmula clássica CEBRASPE (discursiva de 30 linhas): NPD = NC − 2 × (NE ÷ TL) — cada erro pesa conforme o nº de linhas!',
          'Regra de ouro: responda TODOS os tópicos da coletânea na ordem exata, em parágrafos dedicados e claros',
          'Evite períodos excessivamente longos (máximo 3 linhas por período) e rasuras (risco simples horizontal)',
          'Não copie trechos literais dos textos motivadores (zero valor de autoria e possível desconto)',
        ],
        resumoDoutrinario:
          'A prova discursiva costuma decidir a classificação final em PF, PRF, PCMA, PC-TO e Polícia Penal. No CEBRASPE, a nota de CONTEÚDO vale muito mais que a perfeição gramatical isolada — um texto com excelente estrutura e 100% dos tópicos atendidos supera facilmente um texto lindo que tangenciou um subitem!',
        secoesDoutrina: [
          {
            titulo: '1. Como Funciona a Correção do CEBRASPE e de bancas como a FGV',
            conteudo:
              'Na fórmula do CEBRASPE, NPD = NC − 2 × (NE ÷ TL), onde NC é a Nota de Conteúdo (soma de apresentação + estrutura + desenvolvimento de cada tópico), NE é o número de erros gramaticais/microestruturais e TL é o total de linhas efetivamente escritas. Repare na matemática: se você escreve 30 linhas (TL = 30) e comete 6 erros, perde apenas 2×6/30 = 0,40 ponto! Mas se escreve apenas 15 linhas e comete os mesmos 6 erros, perde 0,80 ponto — o dobro! Além disso, deixar de responder um subitem de conteúdo que vale 4 ou 5 pontos custa 10× mais do que 6 erros de vírgula.',
            pontosChave: [
              'Escrever perto do limite máximo (28–30 linhas em 30; 14–15 em 15) DILUI o desconto de cada erro gramatical.',
              'Jamais ultrapasse a linha limite (texto excedente é ignorado) nem assine/identifique a folha (eliminação!).',
            ],
          },
          {
            titulo: '2. Arquitetura em Espelho (1 Tópico = 1 Parágrafo Estruturado)',
            conteudo:
              'No padrão policial objetivo, a introdução deve ter 3 a 4 linhas contextualizando o tema com tese clara e roteiro dos aspectos que serão abordados. Em seguida, dedique EXATAMENTE um parágrafo ao primeiro tópico do comando, um ao segundo e um ao terceiro (6 a 7 linhas cada), iniciando com conectivo coesivo ("Em primeiro lugar...", "No que tange a...", "Ademais..."). Encerre com conclusão sintética (3 a 4 linhas) retomando a tese ou propondo síntese institucional realista.',
            pontosChave: [
              'Retome palavras-chave do comando logo na primeira frase de cada parágrafo (facilita o trabalho do examinador!).',
              'Use "Tópico Frasal + Fundamentação Legal/Teórica + Exemplo ou Consequência" em cada parágrafo.',
            ],
          },
          {
            titulo: '3. Repertório Jurídico e Institucional de Alto Valor',
            conteudo:
              'Para temas de segurança pública, cite com precisão: art. 144 da CF/88, Lei nº 13.675/2018 (SUSP), Pacote Anticrime (Lei nº 13.964/2019), Lei Maria da Penha (11.340/06), Pacote Antifeminicídio (14.994/24), Lei de Drogas (11.343/06), Regras de Mandela (ONU) e Lei de Abuso de Autoridade (13.869/19). Citar dispositivo errado ou inventado causa perda de credibilidade e ponto de conteúdo — se não lembrar o número exato do artigo, cite apenas o diploma legal ("à luz da Constituição Federal de 1988" ou "conforme a Lei de Execução Penal").',
            pontosChave: [
              'Nunca invente número de lei, súmula ou estatística!',
              'Evite senso comum emocional ("bandido bom é bandido morto", "a polícia nunca erra"); mantenha postura técnica e constitucional.',
            ],
          },
          {
            titulo: '4. Microestrutura: Erros Que Mais Descontam na Folha',
            conteudo:
              'Os cinco campeões de desconto na discursiva policial são: (1) separação do sujeito do verbo por vírgula; (2) uso indevido de crase (antes de verbo, masculino ou plural após "a" no singular); (3) translineação errada (hífen fora da linha ou divisão silábica equivocada); (4) ausência de acento gráfico e vírgula após adjunto adverbial deslocado longo; (5) uso de gerundismo/coloquialismos ("a gente", "através de" no sentido de "por meio de", "onde" sem ideia de lugar físico).',
            pontosChave: [
              'Em lugar de "onde" para ideias abstratas, use "em que" ou "no qual".',
              'Em caso de erro na folha definitiva, faça um único traço horizontal sobre a palavra e escreva ao lado (sem parênteses e sem rabiscos).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Impacto de Escrever 15 vs. 30 Linhas no CEBRASPE (NE = 6 erros)',
          colunas: ['Total de Linhas (TL)', 'Fórmula 2 × (NE ÷ TL)', 'Desconto Sofrido', 'Recomendação'],
          linhas: [
            ['15 linhas', '2 × (6 ÷ 15)', '−0,80 ponto', 'Arriscado (alto peso por erro)'],
            ['20 linhas', '2 × (6 ÷ 20)', '−0,60 ponto', 'Abaixo do ideal'],
            ['30 linhas', '2 × (6 ÷ 30)', '−0,40 ponto', 'Ideal (dilui erros ao máximo)'],
          ],
        },
        exemploAplicado: {
          titulo: 'Correção de Erro de Discursiva em PC-TO / PCMA (15 linhas)',
          cenario:
            'Um candidato escreve 15 linhas respondendo apenas 2 dos 3 tópicos pedidos, mas não comete nenhum erro de português.',
          analisePassoAPasso: [
            '1. Microestrutura (NE = 0): desconto gramatical zero.',
            '2. Macroestrutura / Conteúdo: deixou de abordar 1/3 do espelho (perde ~30% a 40% da nota!).',
          ],
          conclusaoBanca:
            'Atender integralmente TODOS os tópicos do comando é mais decisivo do que zerar erros de vírgula.',
        },
        jurisprudenciaVinculada: [
          'Critérios oficiais de correção discursiva — CEBRASPE (PF, PRF, PCMA, PC-TO)',
        ],
        mnemonicos: [
          {
            sigla: 'T-F-C (Tópico · Fundamento · Consequência)',
            significado: 'Estrutura de cada parágrafo de desenvolvimento na discursiva policial',
            aplicacao: 'Garante nota cheia em coesão, coerência e atendimento ao espelho.',
          },
        ],
        dicasProva: [
          'Em provas CEBRASPE, cada tópico do enunciado merece um parágrafo identificável.',
          'Troque "onde" abstrato por "em que" e "através de" instrumental por "por meio de".',
          'Reserve pelo menos 30 minutos para passar a limpo e revisar acentuação/vírgulas.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Escrever próximo ao limite máximo de linhas reduz matematicamente o desconto por erro na fórmula CEBRASPE.',
            pegadinha: 'Escrever poucas linhas é melhor na discursiva CEBRASPE porque diminui a penalidade proporcional.',
          },
          {
            certo: 'O pronome "onde" deve ser usado exclusivamente para retomar lugar físico.',
            pegadinha: 'Na norma padrão formal, "onde" substitui livremente "em que" em expressões como "a situação onde ocorreu o erro".',
          },
          {
            certo: 'Em caso de rasura na folha definitiva, basta passar um traço horizontal simples sobre o vocábulo.',
            pegadinha: 'Quando errar uma palavra, deve-se colocá-la entre parênteses acompanhada da expressão "digo" e apagar com corretivo.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Na fórmula NPD = NC − 2×(NE/TL), com NC = 18, NE = 5 e TL = 25, qual é a nota final?',
            opcoes: ['17,60', '17,20', '16,50', '18,00'],
            corretaIndex: 0,
            explicacao: '2 × (5 ÷ 25) = 2 × 0,2 = 0,40; 18 − 0,40 = 17,60.',
          },
        ],
        armadilhaBanca: 'Deixar um subitem do espelho sem resposta ou identificar a folha definitiva.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'portugues',
      },
      {
        id: 'red-estudo-caso-policial-espelho',
        titulo: 'Estudo de Caso Policial: Como Resolver Questões Práticas Discursivas',
        subtitulo: 'Tipificação Penal, Garantias Processuais, Abuso de Autoridade e Método FIRAC Adaptado',
        artigosOuFundamentos: [
          'Sequência lógica: (1) Fato/Tipificação → (2) Fundamentação Legal & Súmulas → (3) Consequência Jurídica/Processual',
          'Evitar respostas genéricas ("depende do juiz"); posicione-se tecnicamente com base na lei e no STF/STJ',
          'Sempre enfrentar: licitude da prova, cabimento de flagrante/cautelar, eventual crime de abuso e prazo legal',
          'Mencionar súmulas vinculantes pertinentes (SV 11 algemas, SV 14 autos, Tema 280 domicílio)',
        ],
        resumoDoutrinario:
          'Cada vez mais concursos policiais (PCMA, PC-TO, Polícia Penal, PF) substituem a dissertação genérica por um ESTUDO DE CASO prático com perguntas diretas ("a", "b", "c"). Usar o roteiro FIRAC adaptado assegura respostas técnicas, objetivas e alinhadas ao espelho oficial.',
        secoesDoutrina: [
          {
            titulo: '1. Técnica de Leitura Ativa do Caso Concreto',
            conteudo:
              'Sublinhe quatro elementos no enunciado do caso: (1) horário e local (dia × noite? casa × rua? interior × capital? — essencial para art. 5º XI, posse vs. porte, art. 12-C Maria da Penha); (2) quem praticou o ato (policial civil, militar, guarda municipal, delegado, juiz?); (3) existência de consentimento, violência, grave ameaça ou arma; e (4) quais são as perguntas exatas do comando final.',
            pontosChave: [
              'Um detalhe de horário ("22h30") costuma esconder a pegadinha da Lei 13.869/19 (cumprimento de mandado entre 21h e 5h).',
            ],
          },
          {
            titulo: '2. Checklist de Tópicos Obrigatórios na Resposta Jurídica',
            conteudo:
              'Estruture cada resposta em três frases diretas: (1) Resposta afirmativa ou negativa inequívoca ("Não, a busca domiciliar noturna foi ilícita."); (2) Dispositivo legal e entendimento jurisprudencial ("Nos termos do art. 5º, XI da CF/88 e do Tema 280 do STF, denúncia anônima isolada não constitui fundadas razões..."); e (3) Efeito jurídico completo ("Consequentemente, a droga apreendida e as mensagens de WhatsApp configuram provas ilícitas por derivação — frutos da árvore envenenada, art. 157, §1º CPP — devendo ser desentranhadas, além de sujeitar o agente à Lei 13.869/19 se houver dolo específico.").',
            pontosChave: [
              'No abuso de autoridade (Lei 13.869/19), lembre-se SEMPRE de mencionar o DOLO ESPECÍFICO (prejudicar outrem, beneficiar a si/terceiro ou mero capricho)!',
              'Sem dolo específico, não há crime de abuso (atipicidade material da divergência hermenêutica).',
            ],
          },
          {
            titulo: '3. Pontos Que Mais Caem em Estudos de Caso Policiais (2024–2026)',
            conteudo:
              'Os temas favoritos das bancas em casos práticos são: (1) Ingresso domiciliar sem mandado (Tema 280 STF) + busca em celular; (2) Uso de algemas sem justificativa escrita (SV 11 STF — nulidade da prisão ou ato); (3) Cadeia de custódia (arts. 158-A a 158-F CPP); (4) Reconhecimento fotográfico irregular (art. 226 CPP — STJ exige observância formal); (5) Afastamento do agressor na Maria da Penha (art. 12-C); (6) Feminicídio autônomo (Lei nº 14.994/24); e (7) Saída temporária / exame criminológico (Lei nº 14.843/24).',
            pontosChave: [
              'No art. 226 CPP, o STJ firmou que o reconhecimento fotográfico isolado não basta para condenação.',
            ],
          },
          {
            titulo: '4. Armadilha Fatal: Ficar em Cima do Muro ou Inventar Artigo',
            conteudo:
              'Bancas penalizam severamente o candidato que escreve "pode ser lícito ou ilícito dependendo do caso" quando o enunciado já trouxe todos os dados para concluir pela ilicitude. Responda de forma assertiva, técnica e constitucional, mencionando eventual exceção apenas em frase acessória se realmente pertinente.',
            pontosChave: [
              'Use linguagem jurídica precisa: "prova ilícita" (viola direito material/constitucional) × "prova ilegítima" (viola norma processual).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Roteiro de Resposta em Estudo de Caso Policial',
          colunas: ['Etapa', 'Pergunta-Guia', 'Exemplo Curto'],
          linhas: [
            ['1. Conclusão Direta', 'É lícito ou ilícito? Qual o crime?', 'A prova é ilícita e configura abuso de autoridade se presente dolo específico.'],
            ['2. Base Legal / STF-STJ', 'Qual artigo, lei ou súmula?', 'Art. 5º, XI CF/88 + Tema 280 STF + art. 22, §1º, III da Lei 13.869/19.'],
            ['3. Consequência', 'O que acontece com o processo/prova?', 'Desentranhamento (art. 157 CPP) e nulidade das provas derivadas.'],
          ],
        },
        exemploAplicado: {
          titulo: 'Caso de Algemas em Audiência e Coletiva (SV 11 + Lei 13.869/19)',
          cenario:
            'Preso cooperativo, já contido em audiência, é mantido algemado sem justificativa escrita e filmado de rosto para exposição em rede social da delegacia.',
          analisePassoAPasso: [
            '1. Algemas: viola SV 11 STF (falta resistência, receio de fuga ou perigo à integridade) → gera responsabilidade disciplinar/civil/penal e possível nulidade do ato.',
            '2. Exposição midiática: viola art. 13/28 da Lei 13.869/19 e art. 5º, X CF/88 (se presente dolo específico).',
          ],
          conclusaoBanca:
            'Resposta completa pontua em SV 11, consequência da nulidade e requisito do dolo específico na Lei de Abuso.',
        },
        jurisprudenciaVinculada: [
          'Súmula Vinculante 11 (Algemas), Súmula Vinculante 14 (Acesso a autos), Tema 280 STF e Art. 226 CPP (STJ)',
        ],
        mnemonicos: [
          {
            sigla: 'R-B-E (Resposta · Base · Efeito)',
            significado: 'Responda diretamente, fundamente na lei/STF/STJ e indique o efeito processual',
            aplicacao: 'Template infalível para qualquer subitem de estudo de caso.',
          },
        ],
        dicasProva: [
          'Sublinhe horário, local e agente público antes de começar a redigir.',
          'Em abuso de autoridade, nunca esqueça de citar o dolo específico (art. 1º, §1º).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A prova ilícita (violação de norma material/constitucional) gera desentranhamento, alcançando também as derivadas (salvo fonte independente).',
            pegadinha: 'Toda prova obtida mediante ingresso domiciliar sem mandado é automaticamente convalidada se encontrado entorpecente.',
          },
          {
            certo: 'Para configurar crime de abuso de autoridade (Lei 13.869/19), exige-se dolo específico.',
            pegadinha: 'Qualquer erro policial culposo ou divergência de interpretação jurídica configura crime de abuso de autoridade.',
          },
          {
            certo: 'A falta de justificativa escrita para o uso de algemas viola a SV 11. Já a exposição indevida da imagem do preso é tratada na Lei 13.869/2019 (arts. 13 e 28).',
            pegadinha: 'A Súmula Vinculante 11 autoriza o uso obrigatório de algemas em toda audiência criminal como medida padrão.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'No estudo de caso sobre crime de abuso de autoridade, qual elemento subjetivo é indispensável mencionar?',
            opcoes: ['Culpa grave', 'Dolo eventual genérico', 'Dolo específico (art. 1º, §1º)', 'Inexigibilidade de conduta'],
            corretaIndex: 2,
            explicacao: 'Sem dolo específico de prejudicar, beneficiar ou agir por capricho/satisfação pessoal, não há crime da Lei 13.869/19.',
          },
        ],
        armadilhaBanca: 'Esquecer as consequências processuais (art. 157 CPP) ou omitir o dolo específico na Lei de Abuso de Autoridade.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'processo-penal',
      },
    ],
  },

  // =========================================================================
  // 5. SEGURANÇA PÚBLICA, SUSP & CRIMINOLOGIA (TODAS AS CARREIRAS POLICIAIS)
  // =========================================================================
  {
    id: 'seguranca-criminologia-susp',
    nome: 'SUSP (Lei nº 13.675/18), Criminologia & Segurança Pública',
    sigla: 'SUSP-CRIM',
    concursosAlvo: [
      'pcma-investigador',
      'pcto-investigador',
      'policia-penal',
      'pmma-soldado',
      'gmi-imperatriz',
      'transito-nacional',
      'pf-agente',
    ],
    descricao:
      'Sistema Único de Segurança Pública (Lei nº 13.675/2018), Escolas Criminológicas, Teorias Sociológicas do Crime, Cifra Negra e Uso Diferenciado da Força.',
    topicos: [
      {
        id: 'susp-lei-13675-2018',
        titulo: 'SUSP — Sistema Único de Segurança Pública (Lei nº 13.675/2018)',
        subtitulo: 'Integrantes Operacionais e Estratégicos, Agentes de Trânsito, Guardas Municipais e Plano Nacional',
        artigosOuFundamentos: [
          'Art. 9º: cria o SUSP, coordenado pelo Ministério da Justiça e Segurança Pública (MJSP)',
          'Integrantes OPERACIONAIS (§2º): PF, PRF, PC, PM, CBM, guardas municipais, órgãos do sistema penitenciário, institutos oficiais de perícia, Senasp, secretarias estaduais de segurança, defesa civil, agentes de trânsito, guarda portuária e polícia legislativa',
          'Integrantes ESTRATÉGICOS (§1º): União, Estados, DF e Municípios (por meio de seus órgãos de segurança) + Conselhos de Segurança Pública',
          'Plano Nacional de Segurança Pública e Defesa Social: duração de 10 anos (art. 22, § 2º)',
        ],
        resumoDoutrinario:
          'A Lei nº 13.675/2018 é cada vez mais importante em Guardas Municipais, Polícias Penais, PM, PC e PRF porque consagrou a integração operacional de TODO o sistema — incluindo expressamente guardas municipais e agentes de trânsito como integrantes operacionais do SUSP!',
        secoesDoutrina: [
          {
            titulo: '1. Estrutura do SUSP: Estratégicos vs. Operacionais (Art. 9º)',
            conteudo:
              'Inspirado no SUS (saúde), o SUSP busca integração, compartilhamento de dados (SINESP), inteligência policial e planejamento decenal. O art. 9º divide os integrantes em dois grupos: (a) ESTRATÉGICOS (§1º): a União, os Estados, o DF e os Municípios (por intermédio dos respectivos poderes executivos), bem como os Conselhos de Segurança Pública e Defesa Social; e (b) OPERACIONAIS (§2º): Polícia Federal, PRF, Polícias Civis, Polícias Militares, Corpos de Bombeiros Militares, Guardas Municipais, órgãos do sistema penitenciário (onde hoje estão as polícias penais), institutos oficiais de criminalística/medicina legal/identificação, Senasp, secretarias estaduais de segurança pública, Sedec, Senad, agentes de trânsito, guarda portuária e, desde 2023, a polícia legislativa. A Polícia Ferroviária Federal constava do inciso III do projeto, mas o inciso foi VETADO. A EC nº 142/2026 levou o SUSP para dentro da Constituição (art. 144-A), com diretrizes de força-tarefa, interoperabilidade e compartilhamento de informações. Atenção: o § 2º inclui as guardas municipais e os agentes de trânsito.',
            pontosChave: [
              'Forças Armadas NÃO são integrantes operacionais permanentes do SUSP (atuam apenas em hipóteses constitucionais excepcionais, como GLO).',
              'Guardas municipais e agentes de trânsito SÃO integrantes operacionais do SUSP.',
            ],
          },
          {
            titulo: '2. Princípios, Diretrizes e Competência de Coordenação',
            conteudo:
              'A coordenação do SUSP compete ao Ministério da Justiça e Segurança Pública (MJSP). Entre os princípios destacam-se: proteção dos direitos humanos, respeito aos direitos fundamentais, promoção da cidadania, eficiência na prevenção e repressão, participação e controle social, simplicidade/informalidade/economia procedimental e atuação integrada com atenção especial à vulnerabilidade (mulheres, crianças, idosos, população em situação de rua).',
            pontosChave: [
              'As operações combinadas respeitam as competências constitucionais originárias de cada órgão (não há subordinação hierárquica da PM à PC ou da GM à PRF!).',
            ],
          },
          {
            titulo: '3. Política Nacional, Planos e Vigência Decenal',
            conteudo:
              'A Lei nº 13.675/2018 institui a Política Nacional de Segurança Pública e Defesa Social (PNSPDS) e o Plano Nacional de Segurança Pública e Defesa Social (com vigência de 10 anos, sujeito a revisões e metas). Estados, DF e Municípios devem elaborar planos locais alinhados ao plano nacional como condição para recebimento de recursos do Fundo Nacional de Segurança Pública (FNSP)!',
            pontosChave: [
              'Vigência do Plano Nacional de Segurança Pública: 10 ANOS.',
              'Compartilhamento de dados estatísticos via SINESP é obrigatório para repasses federais.',
            ],
          },
          {
            titulo: '4. Diálogo com a Jurisprudência (ADPF 995 e RE 608.588 STF)',
            conteudo:
              'A previsão legal das Guardas Municipais como integrantes operacionais do SUSP foi usada pelo STF na ADPF 995 (2023) e reafirmada no Tema 656 (RE 608.588, 2025) para reconhecer que as Guardas Municipais integram o Sistema de Segurança Pública e podem exercer ações de policiamento ostensivo e comunitário voltadas à proteção de bens, serviços e instalações municipais e da população local (vedada atividade de polícia judiciária/investigativa).',
            pontosChave: [
              'GM = segurança pública (ADPF 995 / RE 608.588) e integrante operacional do SUSP.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Integrantes Estratégicos vs. Operacionais do SUSP (Art. 9º da Lei 13.675/18)',
          colunas: ['Categoria', 'Quem compõe', 'Atenção de Prova'],
          linhas: [
            ['Estratégicos (§1º)', 'União, Estados, DF, Municípios e Conselhos', 'Planejamento, diretrizes e controle social'],
            ['Operacionais (§2º)', 'PF, PRF, PC, PM, CBM, GM, sistema penitenciário, perícia, agentes de trânsito, guarda portuária', 'Guarda municipal e agentes de trânsito INCLUÍDOS'],
            ['NÃO integram', 'Forças Armadas (Exército, Marinha, Aeronáutica)', 'Atuam apenas excepcionalmente (ex.: GLO)'],
          ],
        },
        exemploAplicado: {
          titulo: 'Operação Integrada na Divisa MA–TO',
          cenario:
            'Durante operação conjunta do SUSP entre PRF, PCMA, PC-TO e Guarda Municipal de Imperatriz, afirma-se que a GM não pode atuar por não constar na Lei 13.675/18 e que a PCMA ficaria subordinada à PRF.',
          analisePassoAPasso: [
            '1. A Guarda Municipal É integrante operacional do SUSP (art. 9º, §2º, VII).',
            '2. A atuação é coordenada/integrada, preservando autonomia e competências constitucionais de cada força (sem subordinação hierárquica).',
          ],
          conclusaoBanca:
            'Item duplamente ERRADO — a GM integra o SUSP e não existe subordinação entre corporações estaduais e federais.',
        },
        jurisprudenciaVinculada: [
          'Lei nº 13.675/2018 (SUSP), ADPF 995 STF (2023) e Tema 656 / RE 608.588 STF (2025)',
        ],
        mnemonicos: [
          {
            sigla: 'GM + TRÂNSITO NO §2º',
            significado: 'Guardas municipais e agentes de trânsito são integrantes OPERACIONAIS do SUSP',
            aplicacao: 'Neutraliza a pegadinha que exclui GMs ou agentes de trânsito da Lei 13.675/18.',
          },
        ],
        dicasProva: [
          'Plano Nacional de Segurança Pública: duração de 10 anos.',
          'Forças Armadas não são integrantes operacionais do SUSP.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Guardas municipais e agentes de trânsito são integrantes operacionais do SUSP (art. 9º, § 2º).',
            pegadinha: 'Apenas as polícias listadas nos incisos do art. 144 integram operacionalmente o SUSP.',
          },
          {
            certo: 'As Forças Armadas não integram o rol ordinário de órgãos operacionais do SUSP.',
            pegadinha: 'O Exército, a Marinha e a Aeronáutica subordinam-se operacionalmente ao SUSP em tempo de paz.',
          },
          {
            certo: 'A coordenação do SUSP compete ao Ministério da Justiça e Segurança Pública, sem subordinação hierárquica entre os órgãos.',
            pegadinha: 'O SUSP subordina administrativamente todas as Polícias Civis e Militares à Polícia Federal.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o prazo de vigência do Plano Nacional de Segurança Pública previsto na Lei nº 13.675/2018?',
            opcoes: ['4 anos', '5 anos', '10 anos', '20 anos'],
            corretaIndex: 2,
            explicacao: 'O Plano Nacional dura 10 anos, contados da publicação (art. 22, § 2º).',
          },
        ],
        armadilhaBanca: 'Excluir guardas municipais e agentes de trânsito do SUSP ou incluir as Forças Armadas como integrantes ordinários.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'estatuto-guardas-13022',
      },
      {
        id: 'criminologia-escolas-cifra-negra',
        titulo: 'Criminologia Básica: Objeto, Escolas, Teorias Sociológicas e Cifras da Criminalidade',
        subtitulo: 'Clássica vs. Positiva, Anomia, Associação Diferencial, Labeling Approach e Vitimologia',
        artigosOuFundamentos: [
          'Criminologia é ciência EMPÍRICA (observação da realidade) e INTERDISCIPLINAR (Direito Penal é ciência normativa/dogmática)',
          '4 objetos da Criminologia moderna: delito, delinquente, vítima e controle social (formal e informal)',
          'Escola Clássica (livre-arbítrio, Beccaria/Carrara) × Escola Positiva (determinismo, Lombroso/Ferri/Garófalo)',
          'Cifra negra (crimes não notificados/não resolvidos), cifra dourada (colarinho branco) e cifra cinza (resolvidos no juizado/mediação)',
        ],
        resumoDoutrinario:
          'Tema clássico em Polícia Civil (PCMA/PC-TO) e Polícia Penal: a Criminologia estuda o crime como fenômeno empírico real (não apenas como norma penal). Cuidado para não trocar a Escola Clássica pela Positiva nem confundir as teorias de consenso (Ecologia, Anomia, Associação Diferencial, Subcultura) com as de conflito (Labeling Approach e Criminologia Crítica).',
        secoesDoutrina: [
          {
            titulo: '1. Conceito, Método e os 4 Objetos da Criminologia',
            conteudo:
              'Enquanto o Direito Penal é uma ciência cultural e NORMATIVA (dever-ser, método lógico-abstrato/dedutivo), a Criminologia é uma ciência EMPÍRICA (ser, método indutivo e experimental) e interdisciplinar (dialoga com sociologia, psicologia, medicina legal e estatística). Seus quatro objetos clássicos e modernos são: (1) o DELITO (como problema social e comunitário); (2) o DELINQUENTE (evoluindo de "ser anormal" na positiva para "pessoa normal submetida a pressões sociais" na moderna); (3) a VÍTIMA (recuperada no pós-2ª Guerra — Vitimologia); e (4) o CONTROLE SOCIAL (informal: família, escola, igreja, opinião pública; formal: polícia, MP, Judiciário, sistema prisional).',
            pontosChave: [
              'Prevenção PRIMÁRIA (educação, saúde, emprego — ataca a raiz), SECUNDÁRIA (policiamento focalizado, iluminação — atua em grupos de risco) e TERCIÁRIA (reintegração do condenado — evita reincidência).',
            ],
          },
          {
            titulo: '2. Escola Clássica vs. Escola Positiva',
            conteudo:
              'A Escola Clássica (século XVIII — Beccaria, Bentham, Carrara) baseava-se no LIVRE-ARBÍTRIO racional: o criminoso escolhe delinquir, o crime é um ente jurídico e a pena tem caráter retributivo e preventivo proporcional (método dedutivo). A Escola Positiva (século XIX — Cesare Lombroso, Enrico Ferri e Raffaele Garófalo) rompeu com o livre-arbítrio adotando o DETERMINISMO (biológico em Lombroso — "criminoso nato"; sociológico/plurifatorial em Ferri; psicológico/moral em Garófalo): o crime é um fenômeno natural e social, estudado por método empírico-indutivo, e a sanção volta-se à periculosidade/defesa social.',
            pontosChave: [
              'Lombroso: "O Homem Delinquente" (antropologia criminal) | Ferri: sociologia criminal | Garófalo: cunhou o termo "Criminologia".',
            ],
          },
          {
            titulo: '3. Teorias Sociológicas: Consenso vs. Conflito',
            conteudo:
              'Teorias de CONSENSO (acreditam que a sociedade compartilha valores comuns e o crime é desvio): (a) Escola de Chicago / Ecologia Criminal (desorganização social urbana e teoria das janelas quebradas); (b) Anomia (Durkheim e Robert Merton — tensão entre metas culturais de sucesso e meios legítimos escassos); (c) Associação Diferencial (Edwin Sutherland — crime é APRENDIDO na convivência, inclusive crimes de "colarinho branco"); (d) Subcultura Delinquente (Albert Cohen — gangues juvenis). Teorias de CONFLITO (enfatizam desigualdade e poder): (a) Labeling Approach / Etiquetamento (Becker e Goffman — o próprio sistema penal rotula seletivamente o infrator, gerando estigmatização e desvio secundário); (b) Criminologia Crítica/Radical (controle penal serve à manutenção das estruturas de poder econômico).',
            pontosChave: [
              'Criminologia de consenso ≠ conflito (Labeling Approach = conflito!).',
              'Edwin Sutherland cunhou a expressão "crime de colarinho branco" (white-collar crime).',
            ],
          },
          {
            titulo: '4. Vitimologia e Cifras da Criminalidade',
            conteudo:
              'A Vitimologia distingue vitimização PRIMÁRIA (dano direto sofrido pelo crime), SECUNDÁRIA (sobrevitimização — sofrimento adicional causado pelas instituições do sistema de justiça, ex.: delegacia/tribunal que culpabiliza a vítima) e TERCIÁRIA (estigma e rejeição social/familiar ou abandono pelo Estado). Quanto às estatísticas: CIFRA NEGRA (crimes que não chegam ao conhecimento da polícia ou não são esclarecidos — ex.: furtos leves, violência doméstica subnotificada); CIFRA DOURADA (crimes de colarinho branco, financeiros e corrupção); CIFRA AMARELA (crimes cometidos por agentes públicos/policiais não reportados por medo de retaliação); CIFRA ROSA (crimes homofóbicos/LGBTfóbicos subnotificados); e CIFRA VERDE (crimes ambientais).',
            pontosChave: [
              'Cifra negra = diferença entre criminalidade REAL e criminalidade OFICIAL registrada.',
              'Prevenir vitimização secundária = atendimento humanizado na delegacia.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Escola Clássica vs. Escola Positiva vs. Criminologia Moderna',
          colunas: ['Critério', 'Escola Clássica', 'Escola Positiva', 'Labeling Approach'],
          linhas: [
            ['Pressuposto', 'Livre-arbítrio', 'Determinismo (bio/psico/social)', 'Reação social seletiva'],
            ['Foco', 'Crime (ente jurídico)', 'Criminoso (periculosidade)', 'Etiquetamento pelo sistema'],
            ['Método', 'Dedutivo / abstrato', 'Indutivo / empírico', 'Sociológico crítico (conflito)'],
            ['Referências', 'Beccaria, Carrara', 'Lombroso, Ferri, Garófalo', 'Becker, Goffman'],
          ],
        },
        exemploAplicado: {
          titulo: 'Identificação de Teoria em Questão de Polícia Civil',
          cenario:
            'Um item afirma que a "teoria da associação diferencial, de Edwin Sutherland, defende que a criminalidade decorre de anomalias cranianas inatas do criminoso nato".',
          analisePassoAPasso: [
            '1. "Anomalias cranianas / criminoso nato" pertence à antropologia criminal de Cesare Lombroso (Escola Positiva).',
            '2. Sutherland (Associação Diferencial) afirma que o comportamento criminoso é APRENDIDO em interação social e criou o conceito de crime de colarinho branco.',
          ],
          conclusaoBanca:
            'ERRADO — inverte Lombroso com Sutherland.',
        },
        jurisprudenciaVinculada: [
          'Doutrina clássica e contemporânea de Criminologia (Sutherland, Merton, Becker, Beccaria, Lombroso, Ferri)',
        ],
        mnemonicos: [
          {
            sigla: '4-D (Delito, Delinquente, Vítima, Controle)',
            significado: 'Os quatro objetos da Criminologia contemporânea',
            aplicacao: 'Lembra que vítima e controle social integram o objeto criminológico.',
          },
          {
            sigla: 'C-N-D-A (Negra / Dourada / Amarela)',
            significado: 'Negra = comum subnotificada; Dourada = colarinho branco; Amarela = violência institucional',
            aplicacao: 'Resolve qualquer questão sobre cifras ocultas.',
          },
        ],
        dicasProva: [
          'Direito Penal = ciência normativa (dever-ser); Criminologia = ciência empírica (ser).',
          'Prevenção terciária foca no EGRESSO/PRESO para evitar reincidência.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A Criminologia é ciência empírica e interdisciplinar; o Direito Penal é ciência normativa.',
            pegadinha: 'Tanto a Criminologia quanto o Direito Penal são ciências estritamente normativas e dedutivas.',
          },
          {
            certo: 'A vitimização secundária ocorre quando a vítima é novamente lesionada pelo atendimento inadequado do próprio Estado/sistema de justiça.',
            pegadinha: 'A vitimização secundária designa a falta de amparo da comunidade e da família após o delito.',
          },
          {
            certo: 'O Labeling Approach (etiquetamento) é uma teoria sociológica de CONFLITO.',
            pegadinha: 'A teoria do etiquetamento (Labeling Approach) integra as teorias de consenso da Escola de Chicago.',
          },
          {
            certo: 'A cifra dourada corresponde à criminalidade econômico-financeira de colarinho branco não alcançada pelas estatísticas.',
            pegadinha: 'Cifra dourada é a soma de crimes violentos praticados por agentes públicos em serviço.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual autor formulou a teoria da associação diferencial e o conceito de crime de colarinho branco?',
            opcoes: ['Cesare Lombroso', 'Edwin Sutherland', 'Cesare Beccaria', 'Howard Becker'],
            corretaIndex: 1,
            explicacao: 'Edwin Sutherland propôs a Associação Diferencial (crime aprendido) e o termo white-collar crime.',
          },
        ],
        armadilhaBanca: 'Trocar prevenção primária/secundária/terciária ou atribuir o conceito de criminoso nato à Escola Clássica ou a Sutherland.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direitos-humanos',
      },
      {
        id: 'uso-diferenciado-forca-portaria-4226',
        titulo: 'Uso Diferenciado da Força: Lei nº 13.060/14, Decreto 12.341/24 e Portaria MJSP 855/25',
        subtitulo: 'Princípios de Legalidade/Necessidade/Proporcionalidade e Vedação ao Uso de Arma de Fogo',
        artigosOuFundamentos: [
          'Lei nº 13.060/2014, art. 2º: legalidade, necessidade, razoabilidade e proporcionalidade',
          'Decreto nº 12.341/2024, art. 2º, e Portaria MJSP nº 855/2025, art. 4º: os mesmos quatro, mais precaução, responsabilização e não discriminação',
          'Lei nº 13.060/2014: priorização de instrumentos de menor potencial ofensivo (IMPO)',
          'Vedação expressa (art. 2º p. único da Lei 13.060/14): proibido disparar arma de fogo contra pessoa em fuga desarmada (sem risco imediato) e contra veículo que desrespeite bloqueio (salvo risco de morte ou lesão)',
          'Cuidado médico imediato + comunicação à família após uso de força que cause lesão ou morte',
        ],
        resumoDoutrinario:
          'O uso seletivo/diferenciado da força é tema transversal nas carreiras policiais (PMMA, GMI, PCMA, PC-TO, Polícia Penal, PF e PRF). As bancas cobram a literalidade da Lei nº 13.060/2014 — sobretudo as duas proibições expressas de uso de arma de fogo — e o dever de socorro imediato após o emprego da força.',
        secoesDoutrina: [
          {
            titulo: '1. Os Princípios do Uso Diferenciado da Força',
            conteudo:
              'O Decreto nº 12.341/2024 (art. 2º) e a Portaria MJSP nº 855/2025 (art. 4º) listam sete princípios: (1) Legalidade (objetivo legal e limites da lei); (2) Precaução (planejar a ação para evitar ou reduzir o uso da força); (3) Necessidade (só subir o nível quando o menor não bastar); (4) Proporcionalidade (nível compatível com a gravidade da ameaça); (5) Razoabilidade (bom senso, prudência e equilíbrio); (6) Responsabilização (responder pelo uso inadequado, com devido processo); e (7) Não discriminação. A Lei nº 13.060/2014 (art. 2º) traz quatro: legalidade, necessidade, razoabilidade e proporcionalidade. Moderação e conveniência vinham da Portaria Interministerial nº 4.226/2010, revogada pela Portaria nº 855/2025 (art. 31).',
            pontosChave: [
              'O uso diferenciado NÃO exige "passar por todos os degraus" se a agressão for letal imediata (resposta proporcional à ameaça atual).',
            ],
          },
          {
            titulo: '2. Lei nº 13.060/2014 — IMPO e Vedações Expressas de Arma de Fogo',
            conteudo:
              'A Lei nº 13.060/2014 disciplina o uso dos instrumentos de menor potencial ofensivo (IMPO) pelos agentes de segurança pública. O art. 5º obriga o poder público a fornecer esses instrumentos a todo agente. O número mínimo vem do Decreto nº 12.341/2024, art. 6º, III: pelo menos DOIS instrumentos e equipamento de proteção individual para cada profissional em serviço. A Portaria MJSP nº 855/2025, art. 13, detalha: um de debilitação (ex.: espargidor de pimenta) e um de incapacitação (ex.: arma de condução elétrica). O parágrafo único do art. 2º proíbe EXPRESSAMENTE o uso de arma de fogo: (I) contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou de lesão aos agentes ou a terceiros; e (II) contra veículo que desrespeite bloqueio policial em via pública, exceto quando o ato represente risco de morte ou lesão aos agentes ou a terceiros.',
            pontosChave: [
              'Fura-bloqueio isolado SEM risco imediato = PROIBIDO atirar no veículo!',
              'Mínimo por profissional em serviço: 2 instrumentos, pelo Decreto nº 12.341/2024 (a lei não traz número).',
            ],
          },
          {
            titulo: '3. Deveres Pós-Confronto (Socorro, Preservação e Comunicação)',
            conteudo:
              'Sempre que o emprego da força ocasionar ferimentos em pessoas, é obrigatório: (1) facilitar a prestação de socorro ou assistência médica imediata; (2) preservar o local (cadeia de custódia, arts. 158-A ss. CPP); (3) chamar a polícia judiciária e os peritos; (4) comunicar a família ou a pessoa indicada pelo ferido; e (5) elaborar relatório circunstanciado e informar a corregedoria. Morte ou lesão corporal é comunicada de imediato ao Ministério Público (Portaria MJSP nº 855/2025, art. 20).',
            pontosChave: [
              'A Portaria MJSP nº 855/2025 revogou a nº 4.226/2010 e proíbe disparar a esmo ou a título de advertência (art. 10, III).',
              'Ela vale para os órgãos federais. Estados e municípios a seguem nas iniciativas de uso da força pagas com verba federal (art. 3º).',
            ],
          },
          {
            titulo: '4. Direitos Humanos no Sistema Prisional e Policiamento Comunitário',
            conteudo:
              'No ambiente prisional (Polícia Penal) e no patrulhamento municipal/ostensivo (GMI/PMMA), a comunicação verbal (verbalização) e a presença policial são os primeiros níveis de contenção. As chamadas técnicas de controle de contato e técnicas defensivas antecedem qualquer meio menos letal ou letal. O disparo de arma de fogo constitui ULTIMA RATIO (extremo recurso para defesa da vida própria ou de outrem contra ameaça iminente).',
            pontosChave: [
              'Níveis do modelo progressivo: Presença → Verbalização → Controle de contato → Técnicas defensivas → IMPO → Força letal.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Vedações e Permissões de Arma de Fogo (Art. 2º, Parágrafo Único — Lei nº 13.060/2014)',
          colunas: ['Situação Prática', 'Uso de Arma de Fogo', 'Fundamento'],
          linhas: [
            ['Pessoa desarmada em fuga (sem risco imediato)', 'PROIBIDO', 'Art. 2º, p. único, I'],
            ['Veículo que fura bloqueio (sem risco de morte/lesão)', 'PROIBIDO', 'Art. 2º, p. único, II'],
            ['Veículo avançando deliberadamente contra policiais', 'EXCEPCIONALMENTE PERMITIDO', 'Risco imediato de morte/lesão grave'],
            ['Agente ameaçado com arma de fogo/letal iminente', 'PERMITIDO (ultima ratio)', 'Legítima defesa / proporcionalidade'],
          ],
        },
        exemploAplicado: {
          titulo: 'Blitz: Veículo Que Desrespeita Ordem de Parada',
          cenario:
            'Condutor acelera e fura bloqueio policial em estrada vazia, sem tentar atropelar nenhum agente ou pedestre. Um policial efetua disparos contra os pneus para imobilizar o carro.',
          analisePassoAPasso: [
            '1. O art. 2º, parágrafo único, II da Lei 13.060/14 veda disparo contra veículo que desrespeite bloqueio.',
            '2. A exceção exige risco de morte ou lesão aos agentes ou a terceiros — ausente na hipótese.',
            '3. A conduta correta seria acompanhamento tático seguro e cerco coordenado (ou uso de dispositivos próprios de parada).',
          ],
          conclusaoBanca:
            'Conduta IRREGULAR — contraria expressamente a Lei nº 13.060/2014.',
        },
        jurisprudenciaVinculada: [
          'Lei nº 13.060/2014, Decreto nº 12.341/2024, Portaria MJSP nº 855/2025 e Princípios Básicos da ONU sobre Uso da Força (1990)',
        ],
        mnemonicos: [
          {
            sigla: 'LE-NE-PRO-RA + PRE-RES-NÃO',
            significado: 'LEgalidade, NEcessidade, PROporcionalidade e RAzoabilidade (lei) + PREcaução, RESponsabilização e NÃO discriminação (decreto)',
            aplicacao: 'Quatro princípios na Lei nº 13.060/2014 e sete no Decreto nº 12.341/2024.',
          },
        ],
        dicasProva: [
          'Tiro de advertência é proibido pela Portaria MJSP nº 855/2025 (art. 10, III).',
          'Fuga desarmada sem risco imediato = proibido atirar.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'É proibido disparar arma de fogo contra veículo que desrespeite bloqueio policial, salvo risco de morte ou lesão.',
            pegadinha: 'A simples evasão de bloqueio policial autoriza o disparo preventivo nos pneus do veículo em fuga.',
          },
          {
            certo: 'Os órgãos de segurança pública devem priorizar o uso de instrumentos de menor potencial ofensivo (mínimo de dois por agente).',
            pegadinha: 'O uso de IMPO aplica-se exclusivamente à Polícia Militar, sendo facultativo para Guardas Municipais e Polícias Civis.',
          },
          {
            certo: 'O policial não precisa passar por todos os níveis anteriores quando já enfrenta agressão letal imediata.',
            pegadinha: 'O modelo progressivo obriga o policial a verbalizar e tentar algemar antes de reagir a disparo de fuzil.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Pela Lei nº 13.060/2014, se o uso da força ferir alguém, o agente deve garantir:',
            opcoes: ['atendimento só depois da perícia no local', 'assistência e socorro médico imediatos ao ferido e aviso à família', 'socorro apenas se o ferido não resistiu à abordagem', 'transporte à delegacia antes do hospital'],
            corretaIndex: 1,
            explicacao: 'Art. 6º da Lei 13.060/2014: assistência e socorro médico imediatos aos feridos e comunicação do ocorrido à família ou à pessoa por eles indicada.',
          },
        ],
        armadilhaBanca: 'Autorizar tiro em fura-bloqueio sem risco imediato ou exigir escalonamento rígido diante de ameaça letal iminente.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direitos-humanos',
      },
    ],
  },
];
