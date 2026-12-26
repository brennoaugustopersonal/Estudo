import type { ModuloDisciplinaTeoria } from './teoriaCompleta';

/**
 * 3 Módulos Científicos & Exatos Militares completos (nível apostila CFO-PMMA / CBMMA / PMs):
 * 1. quimica-militar-bombeiros
 * 2. fisica-bombeiros-cfo
 * 3. matematica-militar-cfo
 */
export const TEORIA_MILITARES_CIENCIAS: ModuloDisciplinaTeoria[] = [
  // =========================================================================
  // 1. QUÍMICA MILITAR & BOMBEIROS
  // =========================================================================
  {
    id: 'quimica-militar-bombeiros',
    nome: 'Química, Combustão e Produtos Perigosos',
    sigla: 'QUIM-MIL',
    concursosAlvo: ['cfo-pmma', 'cbmma-soldado'],
    descricao:
      'Estequiometria, gases ideais, combustão completa/incompleta, termoquímica, pH, ácidos/bases, neutralização e classificação ONU de produtos perigosos (NFPA 704).',
    topicos: [
      {
        id: 'qui-combustao-gases-estequiometria',
        titulo: 'Estequiometria, Gases Ideais e Química da Combustão',
        subtitulo: 'Mol, Balanceamento, PV = nRT, Combustão Completa/Incompleta e Termoquímica (ΔH)',
        artigosOuFundamentos: [
          'Lei de Lavoisier (conservação das massas) e Lei de Proust (proporções definidas)',
          'Equação de Clapeyron: P·V = n·R·T (temperatura SEMPRE em Kelvin: T = t°C + 273)',
          'Volume molar nas CNTP (0 °C e 1 atm): 1 mol de qualquer gás ideal ocupa 22,4 L',
          'Entalpia de combustão: sempre exotérmica (ΔH < 0 — libera calor para o ambiente)',
        ],
        resumoDoutrinario:
          'A Química da Combustão é a ponte científica entre a prova de Química do PAES/UEMA (CFO-PMMA) e o combate a incêndio operacional (CBMMA). Toda combustão é uma reação química de oxirredução exotérmica entre um combustível (redutor) e um comburente (oxidante, em geral O₂). Quando o suprimento de oxigênio é abundante, forma-se CO₂ e H₂O (combustão completa); com oxigênio insuficiente, surge monóxido de carbono (CO — gás altamente tóxico e invisível) e fuligem (C).',
        secoesDoutrina: [
          {
            titulo: '1. Mol, Massa Molar e Passo a Passo Estequiométrico',
            conteudo:
              'Um mol equivale à constante de Avogadro (6,02 × 10²³ entidades). Em problemas de prova, siga sempre 4 passos: (1) escreva e balanceie a equação química; (2) destaque as substâncias citadas (dado e pergunta); (3) converta tudo para a mesma linha teórica (mol, gramas ou litros nas CNTP); (4) resolva por regra de três e confira pureza/rendimento quando informados.',
            pontosChave: [
              'Pureza multiplica o reagente ANTES da regra de três (impureza não reage).',
              'Rendimento multiplica o produto obtido (ou reduz o previsto).',
              'Reagente limitante é aquele que acaba primeiro; o excedente sobra ao final.',
            ],
          },
          {
            titulo: '2. Leis dos Gases e Risco de BLEVE',
            conteudo:
              'A equação geral P₁V₁/T₁ = P₂V₂/T₂ explica o comportamento de cilindros de GLP e O₂ sob aquecimento em incêndios. Em recipiente rígido (volume constante — transformação isovolumétrica), a pressão é diretamente proporcional à temperatura absoluta (Kelvin). Ao dobrar a temperatura em Kelvin, a pressão dobra — podendo provocar ruptura catastrófica (BLEVE: Boiling Liquid Expanding Vapor Explosion).',
            pontosChave: [
              'Isotérmica (Boyle): T constante → P·V = k (inversamente proporcionais).',
              'Isobárica (Charles/Gay-Lussac): P constante → V/T = k.',
              'Isocórica/isovolumétrica: V constante → P/T = k (cilindro rígido no fogo!).',
            ],
          },
          {
            titulo: '3. Combustão Completa vs. Incompleta e Pontos de Temperatura',
            conteudo:
              'Para hidrocarbonetos (ex.: CH₄, C₃H₈, C₈H₁₈), combustão completa gera CO₂ + H₂O (chama azulada, maior liberação de calor). Combustão incompleta gera CO + H₂O ou C(s) + H₂O (chama amarela/alaranjada, fumaça densa e risco letal de intoxicação por carboxihemoglobina). Separe três temperaturas: ponto de fulgor (vapores inflamam com fonte externa, mas a chama apaga sozinha), ponto de combustão (a chama se mantém) e ponto de ignição (inflamação espontânea sem fonte externa).',
            pontosChave: [
              'Fulgor < Combustão < Ignição (ordem sempre crescente!).',
              'Monóxido de carbono (CO) liga-se à hemoglobina com afinidade ~200× maior que o O₂.',
              'CH₄ + 2 O₂ → CO₂ + 2 H₂O.',
            ],
          },
          {
            titulo: '4. Termoquímica e Lei de Hess',
            conteudo:
              'Reações exotérmicas liberam calor (ΔH = H_produtos − H_reagentes < 0) e aquecem o meio. Reações endotérmicas absorvem calor (ΔH > 0) e resfriam o meio (ex.: evaporação da água durante o resfriamento de um incêndio!). Pela Lei de Hess, a variação de entalpia depende apenas dos estados inicial e final: ao inverter uma equação, inverte-se o sinal de ΔH; ao multiplicar os coeficientes, multiplica-se ΔH.',
            pontosChave: [
              'Combustão e neutralização ácido-base são SEMPRE exotérmicas (ΔH < 0).',
              'Vaporização da água absorve ~2.260 kJ/kg (calor latente!), base do combate por resfriamento.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Comparativo: Tipos de Combustão e Pontos Críticos',
          colunas: ['Critério', 'Combustão Completa', 'Combustão Incompleta (CO)', 'Combustão com Fuligem'],
          linhas: [
            ['Oferta de O₂', 'Abundante (excesso)', 'Insuficiente / moderada', 'Muito baixa'],
            ['Produtos', 'CO₂ + H₂O', 'CO + H₂O', 'C(s) + H₂O'],
            ['Cor típica da chama', 'Azul / limpa', 'Amarela / laranja', 'Muito fuliginosa / escura'],
            ['Risco operacional', 'Asfixia por deslocamento de O₂', 'Intoxicação letal por CO', 'Baixa visibilidade + fuligem'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'PVT — "Pobre Vítima Trabalha"',
            significado: 'P₁V₁ / T₁ = P₂V₂ / T₂ (T sempre em Kelvin = °C + 273)',
            aplicacao: 'Serve para cilindro aquecido e para as transformações gasosas.',
          },
          {
            sigla: 'F-C-I (Ordem Térmica)',
            significado: 'Fulgor (apaga) → Combustão (sustenta) → Ignição (espontânea)',
            aplicacao: 'Evita inversão entre ponto de fulgor e ponto de ignição.',
          },
        ],
        exemploAplicado: {
          titulo: 'Cálculo de Gás e Cilindro em Incêndio',
          cenario:
            'Um cilindro rígido contém gás ideal a 27 °C e pressão de 3,0 atm. Durante um incêndio no depósito, a temperatura do gás sobe para 327 °C. Qual a nova pressão interna do cilindro?',
          analisePassoAPasso: [
            '1. Como o cilindro é rígido, o volume é constante (isovolumétrica): P₁/T₁ = P₂/T₂.',
            '2. Converta °C para Kelvin (armadilha clássica!): T₁ = 27 + 273 = 300 K; T₂ = 327 + 273 = 600 K.',
            '3. Substitua: 3,0 / 300 = P₂ / 600 ⇒ P₂ = 6,0 atm (a pressão dobrou porque T em Kelvin dobrou!).',
          ],
          conclusaoBanca:
            'Alternativas distratoras mostram 36,3 atm (usando 327/27 em Celsius!). Converter para Kelvin evita esse erro.',
        },
        pegadinhasComparadas: [
          {
            certo: 'Na equação dos gases (PV = nRT), a temperatura deve ser obrigatoriamente convertida para Kelvin (K = °C + 273).',
            pegadinha: 'A banca pode aplicar 327/27 diretamente em Celsius para gerar distrator numericamente sedutor.',
          },
          {
            certo: 'No ponto de fulgor, os vapores inflamam com fonte externa, mas a chama NÃO se sustenta após retirada da fonte.',
            pegadinha: 'Trocar o conceito de ponto de fulgor pelo de ponto de ignição (espontânea) ou combustão (sustentada).',
          },
          {
            certo: 'Toda reação de combustão é exotérmica (ΔH < 0) e envolve oxidação do combustível e redução do comburente.',
            pegadinha: 'Afirmar que a combustão é endotérmica porque precisa de uma faísca inicial (energia de ativação).',
          },
          {
            certo: 'Nas CNTP (0 °C e 1 atm), 1 mol de gás ideal ocupa aproximadamente 22,4 L independentemente da massa molar.',
            pegadinha: 'Dizer que 1 mol de O₂ (32 g) ocupa o dobro do volume de 1 mol de CH₄ (16 g) nas CNTP.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o produto gasoso altamente tóxico característico da combustão incompleta de hidrocarbonetos?',
            opcoes: ['Dióxido de carbono (CO₂)', 'Monóxido de carbono (CO)', 'Nitrogênio gasoso (N₂)', 'Vapor de água (H₂O)'],
            corretaIndex: 1,
            explicacao: 'A falta de oxigênio impede a oxidação total do carbono, formando monóxido de carbono (CO), que forma carboxihemoglobina e bloqueia o transporte de O₂.',
          },
          {
            pergunta: 'Em uma reação com ΔH = −890 kJ/mol (combustão do metano), a reação é classificada como:',
            opcoes: ['Endotérmica (absorve calor)', 'Exotérmica (libera calor)', 'Isotérmica sem troca energética', 'Reversível espontânea a 0 K'],
            corretaIndex: 1,
            explicacao: 'ΔH negativo (< 0) indica liberação de energia térmica para o ambiente: reação exotérmica.',
          },
        ],
        armadilhaBanca: 'Esquecer de converter Celsius para Kelvin ou confundir energia de ativação com reação endotérmica.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'quimica-militar',
      },
      {
        id: 'qui-acidos-bases-solucoes-perigosos',
        titulo: 'Soluções, Ácidos, Bases, pH e Produtos Perigosos (ONU / NFPA 704)',
        subtitulo: 'Molaridade, Diluição (C₁V₁ = C₂V₂), Escala de pH, Neutralização e Diamante de Hommel',
        artigosOuFundamentos: [
          'Concentração comum: C = m₁ / V (g/L) · Molaridade: M = n₁ / V = m₁ / (MM·V) (mol/L)',
          'Diluição de soluções: C₁·V₁ = C₂·V₂ (ou M₁·V₁ = M₂·V₂)',
          'Escala de pH a 25 °C: pH + pOH = 14 (ácido < 7; neutro = 7; básico > 7)',
          'Diamante de Hommel (NFPA 704): Azul = Saúde · Vermelho = Inflamabilidade · Amarelo = Reatividade · Branco = Risco Específico',
        ],
        resumoDoutrinario:
          'Este tópico reúne cálculos clássicos de soluções (diluição e concentração) com química inorgânica aplicada ao atendimento de emergências químicas pelo Corpo de Bombeiros: identificação de riscos pelo Diamante de Hommel (escala 0 a 4), classes ONU de produtos perigosos (1 a 9) e controle de derramamento de ácidos/bases corrosivos sem provocar reação violenta.',
        secoesDoutrina: [
          {
            titulo: '1. Concentração, Molaridade e Diluição Rápida',
            conteudo:
              'Relação ouro de prova: C = M · MM (onde MM é a massa molar em g/mol). Na diluição, adiciona-se apenas solvente puro — a massa e o número de mols do soluto permanecem constantes! Logo: C₁·V₁ = C₂·V₂. Se o volume final dobra, a concentração cai exatamente pela metade.',
            pontosChave: [
              'Cuidado com V_adicionado vs V_final (V_final = V_inicial + V_água).',
              'Converter mL para L sempre que usar mol/L ou g/L com massa em gramas.',
            ],
          },
          {
            titulo: '2. Funções Inorgânicas e Escala de pH',
            conteudo:
              'Segundo Arrhenius, ácidos ionizam em água liberando H⁺ (HCl, H₂SO₄, HNO₃) e bases dissociam liberando OH⁻ (NaOH, KOH, Ca(OH)₂). A escala de pH é logarítmica: pH = −log[H⁺]. Cada redução de 1 unidade de pH multiplica a acidez ([H⁺]) por 10! Logo, uma solução de pH 2 é 100× mais ácida que uma de pH 4.',
            pontosChave: [
              'Ácido + Base → Sal + Água (reação de neutralização, altamente exotérmica!).',
              'ATENÇÃO DE SEGURANÇA: nunca adicione água em ácido concentrado (sempre o ácido devagar na água, para evitar projeção fervente!).',
              'Neutralização total: o número de mols de H⁺ é igual ao de OH⁻.',
              'Vazamento: não jogue base forte concentrada sobre ácido forte concentrado, porque a reação libera muito calor e projeta o produto. O certo é conter, diluir quando indicado e seguir a ficha de emergência.',
            ],
          },
          {
            titulo: '3. Diamante de Hommel (NFPA 704) e Símbolos Específicos',
            conteudo:
              'O losango NFPA 704 apresenta 4 quadrantes coloridos numerados de 0 (risco mínimo) a 4 (risco extremo): Azul (esquerda — risco à saúde), Vermelho (superior — inflamabilidade), Amarelo (direita — instabilidade/reatividade) e Branco (inferior — avisos especiais como "W" cortado = NÃO USE ÁGUA, "OX" = oxidante, "COR" = corrosivo).',
            pontosChave: [
              'W cortado no quadrante branco indica substância que reage violentamente com água (ex.: sódio metálico — Classe D!).',
              'Nº 4 no vermelho indica gás/líquido extremamente inflamável (ponto de fulgor baixíssimo).',
            ],
          },
          {
            titulo: 'Produtos Perigosos: Classes da ONU e NFPA 704',
            conteudo: 'No transporte, os produtos perigosos seguem as nove classes da ONU, indicadas no rótulo de risco e no painel de segurança laranja: em cima fica o número de risco e embaixo o número ONU do produto. As classes são: 1 explosivos, 2 gases, 3 líquidos inflamáveis, 4 sólidos inflamáveis, 5 oxidantes e peróxidos orgânicos, 6 tóxicos e infectantes, 7 radioativos, 8 corrosivos e 9 substâncias perigosas diversas. Em instalações fixas, usa-se o diamante de Hommel (NFPA 704): azul para saúde, vermelho para inflamabilidade, amarelo para reatividade e branco para riscos específicos.',
            pontosChave: [
              'Painel laranja: número de risco em cima, número ONU embaixo.',
              'Classe 3 = líquidos inflamáveis · Classe 8 = corrosivos.',
              'Hommel: azul saúde, vermelho inflamabilidade, amarelo reatividade, branco risco específico.',
              'Exemplos: gasolina e etanol na classe 3; GLP, cloro e amônia na classe 2; ácido sulfúrico e soda cáustica na classe 8. O número ONU tem 4 dígitos.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Diamante de Hommel (NFPA 704) — Cores e Graus de Risco',
          colunas: ['Quadrante', 'Cor', 'Tipo de Risco', 'Grau 4 (Máximo)'],
          linhas: [
            ['Esquerdo', 'Azul', 'Saúde / Toxicidade', 'Letal em exposição curta'],
            ['Superior', 'Vermelho', 'Inflamabilidade', 'Inflama-se rapidamente à temp. ambiente'],
            ['Direito', 'Amarelo', 'Reatividade / Instabilidade', 'Capaz de detonar com choque/calor'],
            ['Inferior', 'Branco', 'Risco Específico', 'Símbolos: W cortado (sem água), OX (oxidante), COR'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'A-V-A (Esq-Cima-Dir)',
            significado: 'Azul (Saúde) · Vermelho (Fogo) · Amarelo (Reatividade)',
            aplicacao: 'No sentido horário a partir da esquerda no Diamante de Hommel.',
          },
          {
            sigla: 'pH = LOG ×10',
            significado: 'Cada 1 ponto de pH = fator 10 na concentração de H⁺',
            aplicacao: 'Diferença de 3 pontos (pH 2 vs pH 5) = 10³ = 1.000 vezes!',
          },
        ],
        exemploAplicado: {
          titulo: 'Diluição e Identificação de Risco em Ocorrência Química',
          cenario:
            'Um caminhão-tanque com placa laranja e losango vermelho "3" (líquido inflamável) e Diamante de Hommel Azul=2, Vermelho=3, Amarelo=0, Branco=vazio sofreu acidente. Além disso, no laboratório prepara-se 200 mL de solução 1,0 mol/L de HCl diluindo-se para 1.000 mL. Qual a nova molaridade?',
          analisePassoAPasso: [
            '1. Classe 3 ONU = líquido inflamável (não é explosivo nem corrosivo); Amarelo=0 indica substância estável.',
            '2. Diluição: M₁·V₁ = M₂·V₂ ⇒ 1,0 × 200 = M₂ × 1.000 ⇒ M₂ = 0,2 mol/L.',
            '3. Note que o volume aumentou 5×, logo a molaridade dividiu por 5 (1,0 / 5 = 0,2 mol/L).',
          ],
          conclusaoBanca: 'Questão combinando cálculo rápido de diluição e identificação visual de risco químico.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A escala de pH é logarítmica: pH 3 é 100× mais ácido que pH 5.',
            pegadinha: 'Afirmar que pH 3 é apenas 2× mais ácido que pH 5 (erro linear).',
          },
          {
            certo: 'No Diamante de Hommel, o azul mede risco à saúde, o vermelho inflamabilidade e o amarelo reatividade/instabilidade.',
            pegadinha: 'Trocar o significado do quadrante amarelo (reatividade) com o vermelho (fogo) ou azul (saúde).',
          },
          {
            certo: 'O símbolo "W" cortado no quadrante branco proíbe expressamente o uso de água na extinção ou contenção.',
            pegadinha: 'Interpretar "W" como recomendação obrigatória de usar água em abundância.',
          },
          {
            certo: 'Na diluição, o volume total final é a soma do volume inicial com o volume de solvente adicionado.',
            pegadinha: 'Usar apenas "volume de água adicionada" como V₂ na equação C₁V₁ = C₂V₂.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'No Diamante de Hommel (NFPA 704), qual cor indica o grau de inflamabilidade de um produto?',
            opcoes: ['Azul (esquerda)', 'Vermelho (superior)', 'Amarelo (direita)', 'Branco (inferior)'],
            corretaIndex: 1,
            explicacao: 'O quadrante superior vermelho indica o risco de inflamabilidade (de 0 a 4).',
          },
          {
            pergunta: 'Uma solução aquosa com pH = 4 apresenta concentração de H⁺ quantas vezes maior que outra de pH = 6?',
            opcoes: ['2 vezes', '10 vezes', '100 vezes', '1.000 vezes'],
            corretaIndex: 2,
            explicacao: 'Diferença de 2 unidades na escala logarítmica de base 10 corresponde a 10² = 100 vezes mais H⁺.',
          },
        ],
        armadilhaBanca: 'Trocar cores da NFPA 704 ou esquecer a natureza logarítmica (base 10) da escala de pH.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'quimica-militar',
      },
      {
        id: 'qui-oxirreducao-organica-incendio',
        titulo: 'Oxirredução, Hidrocarbonetos & Química Orgânica dos Combustíveis',
        subtitulo: 'NOx, agente oxidante x redutor, alcanos/aromáticos, ponto de fulgor e polímeros em incêndios',
        artigosOuFundamentos: [
          'Oxidação = perda de elétrons (aumento do NOx) · Redução = ganho de elétrons (queda do NOx)',
          'Combustível = agente REDUTOR (sofre oxidação) · Comburente (O₂) = agente OXIDANTE (sofre redução)',
          'Hidrocarbonetos: GLP (propano C₃H₈ / butano C₄H₁₀), gasolina (octano C₈H₁₈), álcool (etanol C₂H₅OH)',
          'Ponto de fulgor < Ponto de combustão < Ponto de ignição (autoignição)',
        ],
        resumoDoutrinario:
          'Compreender oxirredução e funções orgânicas é essencial para provas do CBMMA e CFO-PMMA porque explica diretamente a química do fogo e dos incêndios modernos. Toda combustão é uma reação de oxirredução exotérmica: o combustível perde elétrons (oxida-se, sendo o agente redutor) e o oxigênio ganha elétrons (reduz-se, sendo o agente oxidante). Além disso, polímeros sintéticos (espuma de poliuretano, PVC) liberam gases altamente letais como ácido cianídrico (HCN) e cloreto de hidrogênio (HCl) quando queimam.',
        secoesDoutrina: [
          {
            titulo: '1. Oxirredução e Cálculo Rápido de NOx',
            conteudo:
              'Regras de ouro de NOx: substância simples = 0 (O₂, H₂, Fe, N₂); metais alcalinos (Grupo 1) = +1; alcalino-terrosos (Grupo 2) = +2; hidrogênio = +1 (exceto hidretos metálicos = −1); oxigênio = −2 (exceto peróxidos H₂O₂ = −1 e OF₂ = +2). A soma algébrica dos NOx em molécula neutra é sempre zero; em íons, iguala a carga do íon. Na combustão do metano (CH₄ + 2 O₂ → CO₂ + 2 H₂O), o carbono passa de NOx −4 para +4 (sofre oxidação) e o oxigênio passa de 0 para −2 (sofre redução).',
            pontosChave: [
              'Quem OXIDA é o agente REDUTOR (causa a redução do outro); quem REDUZ é o agente OXIDANTE.',
              'Peróxido de hidrogênio (H₂O₂) é clássico oxidante forte em cargas perigosas (NOx do O = −1).',
            ],
          },
          {
            titulo: '2. Hidrocarbonetos, Álcoois e Solubilidade no Combate',
            conteudo:
              'Hidrocarbonetos (alcanos, alcenos, aromáticos) são APOLARES e insolúveis em água — por isso gasolina e óleo diesel boiam sobre a água, espalhando as chamas em incêndios Classe B! Já combustíveis polares (como etanol, acetona e metanol) são miscíveis em água e destroem espumas comuns, exigindo espuma especial resistente ao álcool (AR-AFFF). Quanto maior a cadeia carbônica, maior o ponto de ebulição e maior a tendência à produção de fuligem escura (especialmente em aromáticos como o benzeno).',
            pontosChave: [
              'Hidrocarboneto + água = espalha o fogo (menor densidade e imiscibilidade).',
              'Solvente polar (etanol/acetona) = exige espuma tipo AR-AFFF (resistente ao álcool).',
            ],
          },
          {
            titulo: '3. Pontos Críticos de Temperatura e Inflamabilidade',
            conteudo:
              'No combate a incêndio e na perícia química, três temperaturas definem o risco de um líquido combustível: (1) Ponto de Fulgor (flash point): menor temperatura em que libera vapores que incendeiam com fonte externa, mas APAGAM ao retirar a chama; (2) Ponto de Combustão (fire point): mantém a queima contínua após retirar a fonte de ignição; (3) Ponto de Ignição (autoignição): os vapores inflamam-se espontaneamente ao contato com o ar, sem necessidade de faísca externa.',
            pontosChave: [
              'Líquido INFLAMÁVEL (NR-20 / NBR): ponto de fulgor ≤ 60 °C (ex.: gasolina ≈ −43 °C, etanol ≈ 13 °C).',
              'Líquido COMBUSTÍVEL: ponto de fulgor > 60 °C e ≤ 93 °C (ex.: óleo combustível pesado). O diesel comum pode ter fulgor abaixo de 60 °C e entrar como inflamável; os óleos vegetais passam muito de 93 °C.',
            ],
          },
          {
            titulo: '4. Polímeros e Gases Tóxicos na Fumaça Moderna',
            conteudo:
              'Diferente de móveis antigos de madeira maciça, residências modernas contêm grande carga de polímeros sintéticos (espumas de poliuretano, plásticos ABS, revestimentos de PVC). Na pirólise e combustão, esses materiais liberam misturas letais: CO (monóxido de carbono — bloqueia hemoglobina), HCN (cianeto de hidrogênio — bloqueia respiração celular, presente em espumas e náilon) e HCl (ácido clorídrico — corrosivo pulmonar severo gerado pelo PVC). Daí a obrigatoriedade do EPR (equipamento autônomo de respiração) mesmo na fase de rescaldo!',
            pontosChave: [
              'CO + HCN juntos em incêndio urbano formam os "gêmeos letais" da fumaça moderna.',
              'PVC (policloreto de vinila) libera HCl corrosivo e dioxinas altamente tóxicas.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Comparativo: Oxidação x Redução na Combustão',
          colunas: ['Processo', 'Elétrons', 'NOx', 'Papel na Reação'],
          linhas: [
            ['Oxidação', 'Perde elétrons', 'Aumenta', 'Agente REDUTOR (ex.: combustível — CH₄, C₃H₈)'],
            ['Redução', 'Ganha elétrons', 'Diminui', 'Agente OXIDANTE (ex.: comburente — O₂)'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'OX-PERDE / RED-GANHA',
            significado: 'Oxidado perde elétrons (NOx sobe) · Reduzido ganha elétrons (NOx desce)',
            aplicacao: 'Elimina imediatamente inversões clássicas entre agente oxidante e redutor.',
          },
          {
            sigla: 'FUL → COMB → AUTO',
            significado: 'Ponto de Fulgor < Ponto de Combustão < Ponto de Ignição (Autoignição)',
            aplicacao: 'Ordem crescente das três temperaturas.',
          },
        ],
        exemploAplicado: {
          titulo: 'Combustão de Solvente Polar (Etanol) em Depósito Industrial',
          cenario:
            'Um tanque de etanol hidratado (C₂H₅OH) entra em chamas. A equipe discute se deve aplicar jato pleno de água ou espuma resistente ao álcool.',
          analisePassoAPasso: [
            'Etanol possui grupo hidroxila (−OH) polar, sendo completamente miscível em água e capaz de degradar espumas mecânicas comuns.',
            'Classifica-se como líquido altamente inflamável (ponto de fulgor ≈ 13 °C, menor que 60 °C).',
            'O agente extintor adequado é a espuma especial AR-AFFF (resistente a solventes polares) ou PQS.',
          ],
          conclusaoBanca:
            'Diferenciar hidrocarbonetos apolares (gasolina) de solventes polares (etanol/acetona) é essencial em produtos perigosos.',
        },
        pegadinhasComparadas: [
          {
            certo: 'O combustível sofre oxidação e atua como agente REDUTOR; o oxigênio sofre redução e atua como agente OXIDANTE.',
            pegadinha: 'Dizer que o combustível é o agente oxidante porque sofre oxidação.',
          },
          {
            certo: 'No ponto de fulgor, a chama se apaga assim que a fonte externa de ignição é retirada.',
            pegadinha: 'Definir ponto de fulgor como a temperatura em que o líquido entra em autoignição espontânea.',
          },
          {
            certo: 'Espuma comum (AFFF) é degradada por álcoois e cetonas; solventes polares exigem espuma AR-AFFF.',
            pegadinha: 'Afirmar que qualquer espuma mecânica apaga igualmente incêndios de gasolina e de etanol.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Na combustão completa do propano (C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O), qual substância atua como agente oxidante?',
            opcoes: ['Propano (C₃H₈)', 'Oxigênio (O₂)', 'Gás carbônico (CO₂)', 'Água (H₂O)'],
            corretaIndex: 1,
            explicacao: 'O oxigênio (O₂) sofre redução (NOx de 0 para −2), atuando como agente oxidante (comburente).',
          },
          {
            pergunta: 'Qual é a menor temperatura na qual um líquido libera vapores inflamáveis que apagam ao retirar a fonte de ignição?',
            opcoes: ['Ponto de autoignição', 'Ponto de fusão', 'Ponto de fulgor', 'Ponto de sublimação'],
            corretaIndex: 2,
            explicacao: 'No ponto de fulgor (flash point) há ignição momentânea ("clarão"), mas sem combustão sustentada.',
          },
        ],
        armadilhaBanca: 'Trocar agente oxidante por espécie que sofre oxidação e confundir ponto de fulgor com ponto de ignição.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'quimica-militar',
      },
    ],
  },

  // =========================================================================
  // 2. FÍSICA APLICADA A BOMBEIROS & CFO
  // =========================================================================
  {
    id: 'fisica-bombeiros-cfo',
    nome: 'Física: Mecânica, Calor, Eletricidade, Ondas e Física Moderna',
    sigla: 'FIS-MIL',
    concursosAlvo: ['cfo-pmma', 'cbmma-soldado'],
    descricao:
      'Calorimetria, propagação do calor, hidrostática/Pascal/Arquimedes, vazão e Bernoulli, circuitos elétricos (NR-10) e mecânica clássica para CFO-PMMA e CBMMA.',
    topicos: [
      {
        id: 'fis-termodinamica-calorimetria',
        titulo: 'Termologia, Calorimetria, Propagação de Calor e Termodinâmica',
        subtitulo: 'Escalas Térmicas, Calor Sensível/Latente, Condução/Convecção/Irradiação e 1ª Lei',
        artigosOuFundamentos: [
          'Escalas: T_C / 5 = (T_F − 32) / 9 = (T_K − 273) / 5',
          'Calor sensível: Q = m · c · ΔT  |  Calor latente: Q = m · L',
          'Propagação de calor: Condução (sólidos/partícula a partícula), Convecção (fluidos/densidade), Irradiação (ondas eletromagnéticas — vácuo!)',
          '1ª Lei da Termodinâmica: ΔU = Q − W (variação da energia interna = calor − trabalho)',
        ],
        resumoDoutrinario:
          'Compreender como o calor se propaga em uma edificação é essencial para o bombeiro militar evitar o alastramento do fogo e proteger-se da irradiação térmica (flashover). Nas provas do PAES/UEMA e CBMs, os cálculos de calor sensível/latente, curva de aquecimento e trocas de calor (ΣQ = 0) merecem treino.',
        secoesDoutrina: [
          {
            titulo: '1. Escalas Termométricas e Variações de Temperatura',
            conteudo:
              'Para converter uma temperatura pontual, use C/5 = (F−32)/9 = (K−273)/5. Mas para converter VARIAÇÃO de temperatura (ΔT), lembre-se da regra relâmpago: ΔC = ΔK (1 grau Celsius variado equivale exatamente a 1 Kelvin!) e ΔF = 1,8 · ΔC.',
            pontosChave: [
              'Zero absoluto = 0 K = −273 °C (não existe temperatura Kelvin negativa).',
              'Variação de 20 °C equivale a ΔK = 20 K e ΔF = 36 °F (nunca some 273 em ΔT!).',
            ],
          },
          {
            titulo: '2. Calor Sensível (muda T) vs. Calor Latente (muda estado)',
            conteudo:
              'Quando um corpo muda de temperatura sem mudar de fase, usa-se Q = m·c·ΔT (água líquida: c = 1 cal/g·°C). Quando muda de fase (fusão ou vaporização) em temperatura constante, usa-se Q = m·L (vaporização da água: L_v = 540 cal/g — altíssimo, por isso a água absorve enorme energia ao virar vapor no incêndio!).',
            pontosChave: [
              'Nos patamares horizontais da curva de aquecimento, a temperatura NÃO sobe porque a energia quebra ligações intermoleculares.',
              'Trocas de calor em sistema isolado: Q_cedido + Q_recebido = 0.',
              'Água sob pressão normal: fusão a 0 °C, com cerca de 80 cal/g; vaporização a 100 °C, com cerca de 540 cal/g.',
              'O vapor a 100 °C queima mais que a água a 100 °C: ao condensar na pele, ele ainda libera o calor latente.',
            ],
          },
          {
            titulo: '3. Os Três Mecanismos de Propagação de Calor no Incêndio',
            conteudo:
              'Condução: calor atravessa paredes ou vigas metálicas sem deslocamento de matéria (melhores condutores: metais). Convecção: gases quentes menos densos sobem pelos dutos e escadas, aquecendo pavimentos superiores (exige ventilação tática!). Irradiação: ondas eletromagnéticas (infravermelho) que dispensam meio material — explicam como um incêndio num galpão ignita o prédio vizinho mesmo sem contato direto!',
            pontosChave: [
              'Única propagação possível no vácuo: irradiação térmica.',
              'Convecção NÃO ocorre no vácuo nem em sólidos.',
            ],
          },
          {
            titulo: '4. 1ª e 2ª Leis da Termodinâmica',
            conteudo:
              'Pela 1ª Lei (conservação da energia): ΔU = Q − W. Em transformação isotérmica de gás ideal, ΔU = 0 ⇒ Q = W. Em transformação adiabática (rápida/isolada), Q = 0 ⇒ ΔU = −W. Pela 2ª Lei, nenhuma máquina térmica operando em ciclo possui rendimento de 100%, sendo o máximo teórico dado pelo Ciclo de Carnot: η = 1 − T_fria/T_quente (em Kelvin!).',
            pontosChave: [
              'Expansão gasosa → trabalho positivo (W > 0); compressão → W < 0.',
              'Na fórmula de Carnot, use sempre temperaturas em Kelvin!',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Propagação de Calor no Combate a Incêndio',
          colunas: ['Mecanismo', 'Precisa de meio?', 'Exemplo em Incêndio', 'Prevenção Tática'],
          linhas: [
            ['Condução', 'Sim (principalmente sólidos)', 'Viga de aço aquecendo sala vizinha', 'Resfriamento de estruturas metálicas'],
            ['Convecção', 'Sim (fluidos: ar/fumaça)', 'Fumaça quente subindo pelo poço da escada', 'Portas corta-fogo e ventilação controlada'],
            ['Irradiação', 'NÃO (atravessa o vácuo)', 'Calor radiante ignitando fachada oposta', 'Cortina de água e EPI aluminizado'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'QUEMACETE & QUEMOLE',
            significado: 'Q = m·c·ΔT (sensível: muda T) · Q = m·L (latente: muda estado)',
            aplicacao: 'Identifica imediatamente qual equação usar em cada trecho do gráfico.',
          },
        ],
        exemploAplicado: {
          titulo: 'Vaporização da Água no Combate ao Fogo',
          cenario:
            'Qual a quantidade de calor (em kcal) absorvida por 2 kg de água já a 100 °C para se transformar totalmente em vapor a 100 °C? (Dado: L_v = 540 cal/g).',
          analisePassoAPasso: [
            '1. Temperatura constante (100 °C → 100 °C) com mudança de fase: usar calor latente Q = m · L.',
            '2. Converter massa para gramas: m = 2 kg = 2.000 g.',
            '3. Q = 2.000 × 540 = 1.080.000 cal = 1.080 kcal (quase 11× mais energia que aquecer água de 50 °C a 100 °C!).',
          ],
          conclusaoBanca: 'Mostra exatamente por que a água pulverizada (neblina) é tão eficiente no resfriamento tático.',
        },
        pegadinhasComparadas: [
          {
            certo: 'Para variações de temperatura, ΔT(K) = ΔT(°C) — nunca se soma 273 a uma diferença de temperatura.',
            pegadinha: 'Dizer que um aquecimento de 20 °C equivale a uma variação de 293 K.',
          },
          {
            certo: 'Durante uma mudança de estado físico de substância pura sob pressão constante, a temperatura permanece constante.',
            pegadinha: 'Afirmar que a água em ebulição a 1 atm continua subindo de 100 °C para 120 °C enquanto vira vapor.',
          },
          {
            certo: 'A irradiação térmica dispensa meio material e é o principal mecanismo pelo qual o calor do Sol chega à Terra.',
            pegadinha: 'Afirmar que a convecção propaga calor através do vácuo espacial.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual processo explica o acúmulo de gases superaquecidos no teto de um imóvel em chamas e a propagação vertical pelas escadas?',
            opcoes: ['Condução elétrica', 'Convecção térmica', 'Sublimação térmica', 'Refração luminosa'],
            corretaIndex: 1,
            explicacao: 'A fumaça quente torna-se menos densa e sobe em correntes ascendentes: fenômeno típico de convecção.',
          },
          {
            pergunta: 'Se a temperatura de um equipamento sobe de 30 °C para 80 °C, qual foi a variação de temperatura em Kelvin?',
            opcoes: ['50 K', '323 K', '223 K', '90 K'],
            corretaIndex: 0,
            explicacao: 'ΔK = ΔC = 80 − 30 = 50 K.',
          },
        ],
        armadilhaBanca: 'Somar 273 em ΔT ou confundir convecção com irradiação.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'fisica-militar',
      },
      {
        id: 'fis-hidrostatica-eletricidade',
        titulo: 'Hidrostática, Hidráulica de Combate a Incêndio & Eletricidade (NR-10)',
        subtitulo: 'Stevin, Pascal (Desencarcerador), Arquimedes, Vazão/Continuidade e Leis de Ohm',
        artigosOuFundamentos: [
          'Pressão: P = F / A (Pa = N/m²) · Teorema de Stevin: P = P_atm + d·g·h',
          'Princípio de Pascal (prensa/desencarcerador hidráulico): F₁/A₁ = F₂/A₂',
          'Empuxo (Arquimedes): E = d_fluido · V_submerso · g',
          'Vazão: Q = V/t = A·v · Continuidade: A₁·v₁ = A₂·v₂ · Eletricidade: U = R·i e P = U·i = R·i²',
        ],
        resumoDoutrinario:
          'Esta é a física prática mais diretamente aplicada à rotina de Bombeiros Militares e Oficiais: a pressão da coluna d’água nos hidrantes (Stevin), a multiplicação de força nos desencarceradores hidráulicos (Pascal), a flutuabilidade no salvamento aquático (Arquimedes), o jato mais veloz ao estreitar o esguicho (continuidade) e o perigo de curto-circuito/choque elétrico (Ohm e efeito Joule).',
        secoesDoutrina: [
          {
            titulo: '1. Stevin, Pascal e Empuxo no Salvamento',
            conteudo:
              'Pelo Teorema de Stevin, cada 10 metros de coluna d’água acrescentam aproximadamente 1 atm (~10⁵ Pa ou 10 mca) de pressão! Pelo Princípio de Pascal, um acréscimo de pressão em fluido incompressível transmite-se integralmente — por isso uma força pequena num êmbolo estreito gera força gigantesca no êmbolo largo do desencarcerador. No empuxo, a força para cima depende da densidade do LÍQUIDO e do VOLUME submerso (não do peso do objeto!).',
            pontosChave: [
              '1 atm ≈ 10⁵ Pa ≈ 10 metros de coluna d’água (mca) ≈ 760 mmHg.',
              'Na prensa hidráulica, a força aumenta, mas o TRABALHO se conserva (menor curso no êmbolo grande!).',
            ],
          },
          {
            titulo: '2. Vazão, Equação da Continuidade e Bernoulli',
            conteudo:
              'Em fluido ideal incompressível, a vazão volumétrica (Q = A·v) mantém-se constante: A₁·v₁ = A₂·v₂. Ao diminuir o diâmetro do esguicho (menor área A), a velocidade v do jato d’água AUMENTA — e pelo Princípio de Bernoulli, onde a velocidade aumenta a pressão estática diminui (efeito Venturi usado no proporcionador de espuma!).',
            pontosChave: [
              'Área circular A = π·r²: reduzir o raio à metade multiplica a velocidade por 4!',
              '1 m³/s = 1.000 L/s = 60.000 L/min.',
            ],
          },
          {
            titulo: '3. Leis de Ohm, Associação de Resistores e Potência',
            conteudo:
              'Pela 1ª Lei de Ohm: U = R·i. Resistores em SÉRIE mantêm a mesma corrente (R_eq = R₁ + R₂); em PARALELO mantêm a mesma tensão (1/R_eq = 1/R₁ + 1/R₂, e para dois iguais R_eq = R/2). Ligar aparelhos em excesso no mesmo benjamim (associação em paralelo!) diminui a resistência equivalente, dispara a corrente total (i = U/R_eq) e provoca superaquecimento por efeito Joule (P = R·i²) — causa conhecida de incêndio elétrico em residências!',
            pontosChave: [
              'Disjuntor/fusível deve ser ligado sempre em SÉRIE para interromper toda a corrente em sobrecarga.',
              'Consumo de energia elétrica: E = P(kW) × Δt(h) em kWh.',
            ],
          },
          {
            titulo: '4. Segurança Elétrica (NR-10) e Incêndios Classe C',
            conteudo:
              'A água da rede pública conduz corrente elétrica devido aos sais dissolvidos (risco letal de eletrocussão!). Por isso, em equipamentos elétricos energizados (Classe C), usa-se agente não condutor (CO₂ ou PQS) ou desenergiza-se o quadro primeiro. Lembre-se: a corrente elétrica — e não apenas a tensão isolada — é o fator determinante do dano fisiológico no choque elétrico.',
            pontosChave: [
              'Pele úmida derruba drasticamente a resistência do corpo humano, elevando a corrente letal.',
              'Desenergizado o circuito, o incêndio pode passar a ser combatido como Classe A/B.',
              'Em mergulho em água doce a 20 m, a pressão absoluta é 3 atm (1 atm atmosférico + 2 atm hidrostáticos).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Associação de Resistores em Instalações Elétricas',
          colunas: ['Grandeza', 'Em Série', 'Em Paralelo (residências)'],
          linhas: [
            ['Corrente (i)', 'Mesma em todos', 'Divide-se entre os ramos (soma total!)'],
            ['Tensão (U)', 'Divide-se entre os resistores', 'Mesma em todos (127 V ou 220 V)'],
            ['Resistência Equivalente', 'Maior que a maior resistência', 'Menor que a menor resistência'],
            ['Se um aparelho queima', 'Todos apagam (abre circuito)', 'Os demais continuam funcionando'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'P = U·i  |  U = R·i',
            significado: 'Potência (Watt) = Tensão × Corrente · Primeira Lei de Ohm',
            aplicacao: 'Resolve rapidamente corrente do disjuntor e potência dissipada por efeito Joule.',
          },
        ],
        exemploAplicado: {
          titulo: 'Vazão e Disjuntor em Caso Prático CBMMA',
          cenario:
            'Um chuveiro de 4.400 W é ligado em 220 V. Em paralelo no mesmo circuito está um aquecedor de 2.200 W. Qual a corrente total exigida do disjuntor?',
          analisePassoAPasso: [
            '1. Em paralelo, as potências somam: P_total = 4.400 + 2.200 = 6.600 W.',
            '2. Aplicando P = U·i ⇒ i = 6.600 / 220 = 30 A.',
            '3. Um disjuntor de 25 A desarmaria por sobrecarga, prevenindo incêndio Classe C por efeito Joule.',
          ],
          conclusaoBanca: 'Associe potência elétrica com segurança predial.',
        },
        pegadinhasComparadas: [
          {
            certo: 'Na prensa hidráulica (Pascal), multiplica-se a força, mas o trabalho (energia) permanece igual no caso ideal.',
            pegadinha: 'Dizer que o desencarcerador hidráulico "multiplica energia" ou viola a conservação de energia.',
          },
          {
            certo: 'Ao reduzir o diâmetro do bico de uma mangueira à metade, a área cai por 4 e a velocidade do jato quadruplica.',
            pegadinha: 'Afirmar que reduzir o diâmetro pela metade apenas dobra a velocidade (esquecer r²).',
          },
          {
            certo: 'Ligar mais aparelhos em paralelo em uma tomada reduz a resistência equivalente e AUMENTA a corrente total.',
            pegadinha: 'Afirmar que em paralelo a resistência equivalente aumenta e reduz o risco de superaquecimento.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual princípio físico explica o funcionamento de um desencarcerador hidráulico utilizado em resgate veicular?',
            opcoes: ['Princípio de Pascal', 'Efeito Doppler', 'Lei de Faraday', 'Efeito Fotoelétrico'],
            corretaIndex: 0,
            explicacao: 'O Princípio de Pascal garante que a variação de pressão aplicada a um líquido incompressível é transmitida integralmente a todos os pontos do fluido.',
          },
          {
            pergunta: 'Um chuveiro de 5.500 W ligado em rede de 220 V requer uma corrente nominal de:',
            opcoes: ['10 A', '15 A', '25 A', '40 A'],
            corretaIndex: 2,
            explicacao: 'i = P / U = 5.500 / 220 = 25 A.',
          },
        ],
        armadilhaBanca: 'Esquecer que A = πr² (quadrático!) na continuidade ou achar que paralelo aumenta R_eq.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'fisica-militar',
      },
      {
        id: 'fis-mecanica-dinamica-energia',
        titulo: 'Cinemática, Leis de Newton, Trabalho e Energia Mecânica',
        subtitulo: 'MRU/MRUV, Queda Livre, Atrito, Impulso e Conservação de Energia',
        artigosOuFundamentos: [
          'Velocidade: v_m = ΔS / Δt (1 m/s = 3,6 km/h) · MRUV: v = v₀ + a·t e v² = v₀² + 2·a·ΔS (Torricelli)',
          '2ª Lei de Newton: F_res = m·a · Atrito: f_at = μ·N',
          'Energia Cinética: E_c = m·v²/2 · Potencial Gravitacional: E_pg = m·g·h',
          'Teorema da Energia Cinética: W_total = ΔE_c · Conservação sem atrito: E_m(A) = E_m(B)',
        ],
        resumoDoutrinario:
          'Mecânica é a base da Física. Dominar a conversão rápida m/s ↔ km/h, leitura de áreas em gráficos v × t (igual a ΔS!), equação de Torricelli e conservação de energia ajuda a resolver as questões quantitativas.',
        secoesDoutrina: [
          {
            titulo: '1. Cinemática e Gráficos v × t',
            conteudo:
              'Lembre-se do atalho 3,6: km/h ÷ 3,6 = m/s; m/s × 3,6 = km/h (ex.: 72 km/h = 20 m/s; 108 km/h = 30 m/s). No gráfico velocidade × tempo, a INCLINAÇÃO da reta é a aceleração e a ÁREA sob a curva é o deslocamento (ΔS). Sem informação de tempo no enunciado? Use imediatamente Torricelli: v² = v₀² + 2·a·ΔS.',
            pontosChave: [
              'Na frenagem até parar (v = 0), dobrar a velocidade inicial quadruplica a distância de frenagem (v²)!',
              'No ponto mais alto de um lançamento vertical, v = 0, mas a aceleração da gravidade continua g ≈ 10 m/s² para baixo!',
            ],
          },
          {
            titulo: 'Leis de Newton e Atrito',
            conteudo: 'A 1ª Lei (inércia) afirma que um corpo mantém o repouso ou o movimento retilíneo uniforme quando a resultante das forças é nula — por isso o cinto de segurança é indispensável numa frenagem brusca. A 2ª Lei relaciona força resultante, massa e aceleração (F = m·a). A 3ª Lei (ação e reação) diz que as forças de interação têm mesma intensidade e direção e sentidos opostos, mas atuam em corpos diferentes, por isso nunca se anulam entre si. O atrito estático impede o deslizamento até um valor máximo (μe·N); em movimento atua o atrito cinético (μc·N), em geral menor.',
            pontosChave: [
              'Inércia explica o uso do cinto de segurança.',
              'F = m·a.',
              'Ação e reação atuam em corpos diferentes.',
              'Superfície horizontal sem força vertical extra: N = P = m·g.',
              'Peso e normal que atuam no mesmo corpo não formam par de ação e reação.',
            ],
          },
          {
            titulo: '3. Trabalho, Potência e Energia Mecânica',
            conteudo:
              'Trabalho W = F·d·cos θ (força perpendicular ao movimento como a Normal não realiza trabalho: cos 90° = 0!). A energia cinética cresce com o QUADRADO da velocidade (m·v²/2). Sem atrito ou resistência do ar, toda E_pg no alto vira E_c embaixo: m·g·h = m·v²/2 ⇒ v = √(2·g·h), independente da massa!',
            pontosChave: [
              'Potência média: P = W/Δt = F·v.',
              'Queda livre de 20 m (g = 10): v = √(2×10×20) = √400 = 20 m/s (72 km/h) — independente do peso do corpo.',
              'Dobrar a velocidade quadruplica a energia cinética e a distância de frenagem.',
              'Energia potencial elástica da mola: k·x²/2.',
            ],
          },
          {
            titulo: '4. Impulso e Quantidade de Movimento',
            conteudo:
              'Quantidade de movimento Q = m·v e Impulso I = F·Δt = ΔQ. É por isso que colchões infláveis de resgate, airbags e para-choques reduzem drasticamente a força média F de impacto: eles AUMENTAM o tempo de parada (Δt) para o mesmo ΔQ!',
            pontosChave: [
              'Em colisões isoladas, conserva-se sempre a quantidade de movimento total (Q_antes = Q_depois).',
              'Colisão elástica conserva também energia cinética; inelástica perde energia cinética, e na perfeitamente inelástica os corpos seguem juntos.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Atalhos de Prova — Mecânica Militar',
          colunas: ['Situação', 'Equação Imediata', 'Dica de Segurança'],
          linhas: [
            ['Sem o tempo (t)', 'v² = v₀² + 2·a·ΔS', 'Atenção ao sinal negativo na frenagem'],
            ['Área gráfico v × t', 'ΔS = área (trapézio/triângulo)', 'Mais rápido que usar 2 equações'],
            ['Queda livre sem atrito', 'v = √(2·g·h)', 'Massa não interfere!'],
            ['Colchão de resgate / airbag', 'F = ΔQ / Δt', 'Maior Δt = menor força de impacto'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'Vovô Ateu / Sorvetão',
            significado: 'v = v₀ + a·t · S = S₀ + v₀t + a·t²/2',
            aplicacao: 'Cobertura total de MRUV junto com Torricelli (v² = v₀² + 2·a·ΔS).',
          },
        ],
        exemploAplicado: {
          titulo: 'Distância de Frenagem em Dobro de Velocidade',
          cenario:
            'Uma viatura trafegando a 36 km/h freia bruscamente e percorre 10 m até parar. Nas mesmas condições de atrito, se estivesse a 72 km/h, qual seria a distância de frenagem?',
          analisePassoAPasso: [
            '1. Por Torricelli com v = 0: d = v₀² / (2·a).',
            '2. A velocidade dobrou (36 → 72 km/h, ou 10 → 20 m/s).',
            '3. Como d é proporcional a v₀², a distância multiplica por 2² = 4 ⇒ d = 4 × 10 = 40 m!',
          ],
          conclusaoBanca: 'Questão interdisciplinar entre Física e Direção Defensiva.',
        },
        pegadinhasComparadas: [
          {
            certo: 'Peso e Normal atuam sobre o mesmo corpo, portanto NÃO formam um par ação e reação da 3ª Lei de Newton.',
            pegadinha: 'Afirmar que a reação ao peso de um objeto sobre a mesa é a força normal.',
          },
          {
            certo: 'Dobrar a velocidade de um veículo quadruplica tanto sua energia cinética quanto sua distância mínima de frenagem.',
            pegadinha: 'Responder que dobrar a velocidade apenas dobra a distância de frenagem.',
          },
          {
            certo: 'No ponto mais alto do lançamento vertical, a velocidade é nula, mas a aceleração permanece igual a g.',
            pegadinha: 'Afirmar que no topo da trajetória a aceleração da gravidade se anula.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Um corpo é solto em queda livre (sem resistência do ar) de uma altura de 5 m (g = 10 m/s²). Qual sua velocidade ao tocar o solo?',
            opcoes: ['5 m/s', '10 m/s', '15 m/s', '20 m/s'],
            corretaIndex: 1,
            explicacao: 'v = √(2·g·h) = √(2×10×5) = √100 = 10 m/s.',
          },
          {
            pergunta: 'Por que o airbag salva vidas em uma colisão frontal?',
            opcoes: ['Aumenta o tempo de desaceleração, reduzindo a força média de impacto', 'Reduz a massa do ocupante durante a batida', 'Elimina totalmente a variação da quantidade de movimento', 'Inverte o sentido da gravidade no habitáculo'],
            corretaIndex: 0,
            explicacao: 'Como I = F·Δt = ΔQ, aumentar Δt reduz drasticamente a força média F aplicada ao motorista.',
          },
        ],
        armadilhaBanca: 'Classificar Peso e Normal como ação-reação ou esquecer o quadrado em v².',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'fisica-militar',
      },
    ],
  },

  // =========================================================================
  // 3. MATEMÁTICA MILITAR (CFO / PAES / PMs)
  // =========================================================================
  {
    id: 'matematica-militar-cfo',
    nome: 'Matemática: Funções, Geometria, Combinatória e Ensino',
    sigla: 'MAT-MIL',
    concursosAlvo: ['cfo-pmma', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
    descricao:
      'Funções do 1º/2º grau, exponencial, logaritmos, PA/PG, geometria plana/espacial, trigonometria, combinatória, probabilidade e matrizes para CFO e PMs.',
    topicos: [
      {
        id: 'mat-funcoes-pa-pg-log',
        titulo: 'Funções, Exponenciais, Logaritmos e Progressões (PA e PG)',
        subtitulo: 'Vértice da Parábola, Propriedades de Log, Termo Geral e Soma de PA/PG',
        artigosOuFundamentos: [
          'Vértice da quadrática ax²+bx+c: x_v = −b/(2a) e y_v = −Δ/(4a)',
          'Logaritmo: log_b(a) = x ⇔ b^x = a (a > 0, b > 0, b ≠ 1) · Produto vira soma, quociente vira subtração',
          'PA: a_n = a₁ + (n−1)·r  |  S_n = (a₁ + a_n)·n / 2',
          'PG: a_n = a₁ · q^(n−1)  |  S_∞ = a₁ / (1 − q) quando |q| < 1',
        ],
        resumoDoutrinario:
          'Três situações para reconhecer: lucro máximo ou altura máxima (y_v), crescimento populacional ou meia-vida (exponencial/log) e soma de parcelas regulares (PA/PG).',
        secoesDoutrina: [
          {
            titulo: '1. Função Afim e Quadrática (Problemas de Máximo e Mínimo)',
            conteudo:
              'Na função afim f(x) = ax + b, "a" é a taxa de variação e "b" o valor inicial. Na quadrática f(x) = ax² + bx + c: se a < 0, a parábola tem concavidade para baixo e possui ponto de MÁXIMO; se a > 0, tem ponto de MÍNIMO. Leia o comando com atenção: x_v responde "QUAL o valor/tempo/preço que maximiza?"; y_v responde "QUAL o valor máximo?".',
            pontosChave: [
              'Soma das raízes: x₁ + x₂ = −b/a · Produto das raízes: x₁·x₂ = c/a (Girard).',
              'Δ > 0 (2 raízes reais distintas), Δ = 0 (raiz dupla), Δ < 0 (sem raízes reais).',
              'Função afim: crescente se a > 0 e decrescente se a < 0. A reta corta o eixo y em b.',
            ],
          },
          {
            titulo: '2. Exponenciais e Logaritmos sem Sofrimento',
            conteudo:
              'Em equações exponenciais, iguale as bases para igualar os expoentes (ex.: 8^x = 16 ⇒ 2^{3x} = 2⁴ ⇒ x = 4/3). Nos logaritmos, lembre as 3 propriedades: log(A·B) = log A + log B; log(A/B) = log A − log B; log(A^k) = k·log A. Valores decorados que salvam tempo: log 2 ≈ 0,301 e log 3 ≈ 0,477.',
            pontosChave: [
              'Condição de existência: logaritmando > 0, base > 0 e base ≠ 1!',
              'Mudança de base: log_b(a) = log(a) / log(b).',
            ],
          },
          {
            titulo: '3. Progressão Aritmética (PA) e Geométrica (PG)',
            conteudo:
              'PA cresce por SOMA constante (razão r). Em 3 termos consecutivos de PA, o do meio é a média aritmética dos vizinhos. PG cresce por MULTIPLICAÇÃO constante (razão q). Em 3 termos positivos de PG, o do meio é a média geométrica (b² = a·c). Para somar uma PG infinita com |q| < 1 (ex.: 1 + 1/2 + 1/4 + ...), use S_∞ = a₁ / (1 − q) = 1 / 0,5 = 2.',
            pontosChave: [
              'Soma de Gauss (1 a n): n·(n+1)/2 — atalho indispensável!',
              'Juros simples = PA; Juros compostos = PG de razão (1 + i).',
            ],
          },
          {
            titulo: '4. Estratégia de Prova PAES/UEMA',
            conteudo:
              'Teste valores simples (como n = 1, 2, 3) para checar rapidamente fórmulas gerais de PA/PG. Sempre substitua a raiz encontrada na condição de existência dos logaritmos antes de marcar o gabarito.',
            pontosChave: [
              'Se o problema pedir a média aritmética dos termos de uma PA, basta fazer (a₁ + a_n)/2!',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'PA vs. PG — Fórmulas Essenciais',
          colunas: ['Item', 'PA (soma constante r)', 'PG (produto constante q)'],
          linhas: [
            ['Termo geral', 'a_n = a₁ + (n−1)·r', 'a_n = a₁ · q^(n−1)'],
            ['Soma finita', 'S_n = (a₁ + a_n)·n / 2', 'S_n = a₁·(q^n − 1) / (q − 1)'],
            ['Soma infinita', 'Não converge (r ≠ 0)', 'S_∞ = a₁ / (1 − q), se |q| < 1'],
            ['Exemplo financeiro', 'Juros simples', 'Juros compostos'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'x_v = −b/2a · y_v = −Δ/4a',
            significado: 'x_v = ONDE ocorre o máx/mín · y_v = QUAL é o máx/mín',
            aplicacao: 'Evita marcar a coordenada errada em questões de lucro ou projétil.',
          },
        ],
        exemploAplicado: {
          titulo: 'Lucro Máximo de Parábola + Soma de PA',
          cenario:
            'A trajetória de um sinalizador luminoso segue h(t) = −5t² + 20t (metros). Em que instante ele atinge a altura máxima e qual é essa altura?',
          analisePassoAPasso: [
            '1. a = −5, b = 20, c = 0. Como a < 0, há ponto de máximo.',
            '2. Instante do máximo: t_v = −b/(2a) = −20 / (2·(−5)) = 2 s.',
            '3. Altura máxima: h(2) = −5(4) + 20(2) = −20 + 40 = 20 m (mais rápido que calcular Δ!).',
          ],
          conclusaoBanca: 'Substituir x_v direto em f(x) poupa tempo e evita erro de sinal no Δ.',
        },
        pegadinhasComparadas: [
          {
            certo: 'Para saber o valor máximo da função quadrática, calcula-se y_v (substituindo x_v em f(x)).',
            pegadinha: 'Responder o valor de x_v quando a questão pergunta a altura ou lucro máximo.',
          },
          {
            certo: 'Toda solução de equação logarítmica deve satisfazer logaritmando > 0 e base > 0, ≠ 1.',
            pegadinha: 'Aceitar raiz negativa que zera ou torna negativo o interior do logaritmo.',
          },
          {
            certo: 'Juros compostos evoluem em Progressão Geométrica de razão (1 + i).',
            pegadinha: 'Tratar juros compostos como PA multiplicando a taxa pelo número de meses.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o valor da soma da PG infinita 12 + 6 + 3 + 1,5 + ...?',
            opcoes: ['18', '21', '24', '30'],
            corretaIndex: 2,
            explicacao: 'a₁ = 12 e q = 1/2. S_∞ = 12 / (1 − 1/2) = 12 / 0,5 = 24.',
          },
          {
            pergunta: 'Quantos múltiplos de 5 existem entre 10 e 100, inclusive?',
            opcoes: ['18', '19', '20', '21'],
            corretaIndex: 1,
            explicacao: 'PA com a₁ = 10, a_n = 100 e r = 5: 100 = 10 + (n−1)·5 ⇒ 90 = 5(n−1) ⇒ n = 19.',
          },
        ],
        armadilhaBanca: 'Confundir x_v com y_v ou esquecer a condição de existência do logaritmo.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'matematica-militar',
      },
      {
        id: 'mat-geometria-trigonometria',
        titulo: 'Geometria Plana, Espacial e Trigonometria',
        subtitulo: 'Áreas, Volumes (Prisma/Cilindro/Cone/Esfera), Pitágoras, Lei dos Senos e Cossenos',
        artigosOuFundamentos: [
          'Triângulo retângulo: a² = b² + c² · Ternos pitagóricos: (3,4,5), (5,12,13), (8,15,17)',
          'Áreas: triângulo (b·h/2), trapézio ((B+b)·h/2), círculo (πr²) · Semelhança: área k², volume k³!',
          'Volumes: Prisma/Cilindro = A_b · h · Pirâmide/Cone = (A_b · h)/3 · Esfera = (4/3)·π·r³',
          'Trigonometria: SOH-CAH-TOA · Fundamental: sen²x + cos²x = 1',
        ],
        resumoDoutrinario:
          'Em geometria plana e espacial, memorize a regra do fator 1/3 (tudo que tem ponta: pirâmide e cone!) e a lei de escala (se o lado dobra, área ×4 e volume ×8!).',
        secoesDoutrina: [
          {
            titulo: '1. Escala Linear, de Área e de Volume',
            conteudo:
              'Se duas figuras semelhantes têm razão linear k, a razão das ÁREAS é k² e a razão dos VOLUMES é k³. Exemplo: dobrando o raio de um reservatório cilíndrico (mantendo a altura), o volume quadruplica (r²); dobrando todas as dimensões de uma caixa, o volume multiplica por 2³ = 8.',
            pontosChave: [
              '1 m³ = 1.000 litros · 1 dm³ = 1 litro · 1 cm³ = 1 mL.',
            ],
          },
          {
            titulo: '2. Volumes Essenciais (Com Ponta vs. Sem Ponta)',
            conteudo:
              'Sólidos com bases paralelas iguais (prismas, paralelepípedos e cilindros): V = A_base × h. Sólidos com vértice/ponta (pirâmides e cones): V = (A_base × h) ÷ 3. Esfera: V = (4/3)·π·r³ e área superficial A = 4·π·r².',
            pontosChave: [
              'Cilindro + cone de mesma base e mesma altura: o cone tem exatamente 1/3 do volume do cilindro.',
              '1 m³ equivale a 1.000 litros.',
            ],
          },
          {
            titulo: '3. Ângulos Notáveis e Relações Trigonométricas',
            conteudo:
              'Memorize 30°, 45° e 60°: sen = 1/2, √2/2, √3/2; cos = √3/2, √2/2, 1/2; tg = √3/3, 1, √3. Para triângulos não retângulos: use Lei dos Senos quando tiver par ângulo-lado oposto; use Lei dos Cossenos (a² = b² + c² − 2bc·cos α) quando tiver 2 lados e o ângulo entre eles.',
            pontosChave: [
              'Diagonal do quadrado: L√2 · Altura do triângulo equilátero: L√3/2.',
            ],
          },
          {
            titulo: '4. Aplicações Táticas (Altura de Edifício e Reservatórios)',
            conteudo:
              'Em questões de bombeiros e oficiais, a trigonometria calcula o comprimento ideal da escada Magirus (hipotenusa!) e a altura atingida em fachadas. Sempre desenhe o triângulo retângulo antes de escolher seno, cosseno ou tangente.',
            pontosChave: [
              'Com cateto oposto e adjacente (sem hipotenusa), use tangente!',
              'Exemplo: uma escada de 10 m apoiada a 60° do chão alcança 10 · sen 60° ≈ 8,66 m de altura, com o pé a 10 · cos 60° = 5 m da parede.',
              'Exemplo: um reservatório cilíndrico com 2 m de raio e 3 m de altura tem V = π · 2² · 3 ≈ 37,7 m³, ou cerca de 37.700 litros.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Tabela de Volumes e Áreas — Sólidos Clássicos',
          colunas: ['Sólido', 'Volume', 'Observação'],
          linhas: [
            ['Cubo (aresta a)', 'a³', 'Diagonal = a√3'],
            ['Cilindro', 'π·r²·h', 'Área lateral = 2·π·r·h'],
            ['Cone', '(π·r²·h) / 3', '1/3 do cilindro de mesma base/altura'],
            ['Esfera', '(4/3)·π·r³', 'Área da superfície = 4·π·r²'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'SOH-CAH-TOA',
            significado: 'Sen = Op/Hip · Cos = Adj/Hip · Tg = Op/Adj',
            aplicacao: 'Escolha imediata da razão trigonométrica.',
          },
        ],
        exemploAplicado: {
          titulo: 'Reservatório Cilíndrico de Combate a Incêndio',
          cenario:
            'Um caminhão-tanque possui reservatório cilíndrico de raio 1 m e comprimento 4 m (use π ≈ 3,14). Qual sua capacidade aproximada em litros?',
          analisePassoAPasso: [
            '1. V = π·r²·h = 3,14 × 1² × 4 = 12,56 m³.',
            '2. Converta m³ para litros multiplicando por 1.000: 12,56 × 1.000 = 12.560 litros.',
          ],
          conclusaoBanca: 'Dominar 1 m³ = 1.000 L evita perder pontos fáceis por erro de unidade.',
        },
        pegadinhasComparadas: [
          {
            certo: 'Dobrar todas as dimensões lineares de um cubo multiplica seu volume por 2³ = 8.',
            pegadinha: 'Afirmar que, ao dobrar todas as arestas de um cubo, o volume apenas dobra.',
          },
          {
            certo: 'O volume de um cone ou pirâmide é (A_base × h) dividido por 3.',
            pegadinha: 'Esquecer de dividir por 3 em cones e pirâmides.',
          },
          {
            certo: '1 m³ corresponde exatamente a 1.000 litros (e não 100 litros).',
            pegadinha: 'Converter m³ para litros usando fator 100.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Uma escada de 10 m é apoiada em uma parede vertical, com sua base a 6 m da parede. Qual altura ela atinge?',
            opcoes: ['7 m', '8 m', '8,5 m', '9 m'],
            corretaIndex: 1,
            explicacao: 'Terno pitagórico (6, 8, 10) — dobro de (3, 4, 5): h = √(100 − 36) = √64 = 8 m.',
          },
          {
            pergunta: 'Qual o volume de um cone reto com área da base 30 cm² e altura 10 cm?',
            opcoes: ['300 cm³', '150 cm³', '100 cm³', '90 cm³'],
            corretaIndex: 2,
            explicacao: 'V = (A_b × h)/3 = (30 × 10)/3 = 100 cm³.',
          },
        ],
        armadilhaBanca: 'Esquecer de dividir por 3 em cones/pirâmides ou errar a conversão m³ ↔ L.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'matematica-militar',
      },
      {
        id: 'mat-combinatoria-probabilidade-matrizes',
        titulo: 'Análise Combinatória, Probabilidade e Matrizes/Sistemas',
        subtitulo: 'PFC, Arranjo vs. Combinação, Probabilidade Condicional e Determinantes',
        artigosOuFundamentos: [
          'Arranjo (ordem importa!): A(n,p) = n! / (n−p)! · Combinação (ordem NÃO importa): C(n,p) = n! / [p!(n−p)!]',
          'Permutação com repetição: P_n^(a,b) = n! / (a!·b!)',
          'Probabilidade da união: P(A∪B) = P(A) + P(B) − P(A∩B)',
          'Determinante 2×2: ad − bc · 3×3: Regra de Sarrus',
        ],
        resumoDoutrinario:
          'Este módulo resolve questões de formação de equipes/guarnições (ordem não importa → Combinação!) versus senhas/pódios/cargos distintos (ordem importa → Arranjo!), além de probabilidade do "pelo menos um" (usar evento complementar: 1 − P(nenhum)!) e sistemas lineares.',
        secoesDoutrina: [
          {
            titulo: '1. Teste Decisivo: Arranjo ou Combinação?',
            conteudo:
              'Escolha 2 elementos (João e Maria) e inverta a ordem (Maria e João). Se o agrupamento CONTINUAR sendo o mesmo (ex.: equipe de patrulha com 2 policiais sem cargo definido), é COMBINAÇÃO (divide por p!). Se gerar resultado DIFERENTE (ex.: comandante e motorista; pódio 1º e 2º lugar), é ARRANJO (não divide!).',
            pontosChave: [
              'Comissão, equipe, subconjunto, aperto de mão → COMBINAÇÃO.',
              'Senha, placa, pódio, cargos diferentes → ARRANJO/PFC.',
            ],
          },
          {
            titulo: '2. Probabilidade do Complementar ("Pelo Menos Um")',
            conteudo:
              'Sempre que ler "pelo menos um", calcule 100% menos a chance de NENHUM ocorrer! Exemplo: ao lançar uma moeda 3 vezes, P(pelo menos 1 cara) = 1 − P(3 coroas) = 1 − (1/2)³ = 1 − 1/8 = 7/8 = 87,5%.',
            pontosChave: [
              'Na probabilidade condicional P(A|B), o espaço amostral é reduzido para B!',
              'Eventos independentes: multiplicam-se as probabilidades. Mutuamente exclusivos: somam-se.',
            ],
          },
          {
            titulo: '3. Matrizes e Determinantes',
            conteudo:
              'Multiplicação de matrizes A_(m×n) · B_(n×p) só existe quando o nº de colunas de A iguala o nº de linhas de B (resultando em m×p), e em geral A·B ≠ B·A (não comutativa!). Um sistema linear quadrado é possível e determinado (SPD — solução única) quando det(A) ≠ 0.',
            pontosChave: [
              'Se uma linha ou coluna é nula ou proporcional a outra, o determinante é ZERO.',
              'Determinante 2×2: ad − bc. Se for zero, a matriz não tem inversa.',
            ],
          },
          {
            titulo: '4. Combinação com Restrição ("E" vs "OU")',
            conteudo:
              'Regra de ouro: "E" (eventos simultâneos/sucessivos) MULTIPLICA; "OU" (casos mutuamente exclusivos) SOMA. Quando houver restrição de vaga ("deve haver ao menos 1 oficial"), some os casos válidos ou subtraia os proibidos do total.',
            pontosChave: [
              'Total − Proibidos é geralmente muito mais rápido e menos sujeito a erro.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Guia de Decisão Rápida — Combinatória',
          colunas: ['Problema', 'Ordem importa?', 'Fórmula'],
          linhas: [
            ['Equipe de 3 soldados entre 10', 'NÃO', 'C(10,3) = 120'],
            ['1º, 2º e 3º lugar entre 10', 'SIM', 'A(10,3) = 720'],
            ['Anagramas de "BALA" (A repetido 2×)', 'SIM (repetição)', '4!/2! = 12'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'INVERTEU = IGUAL → COMBINAÇÃO',
            significado: 'Troque os nomes: se for o mesmo grupo, divida por p!',
            aplicacao: 'Resolve uma dúvida comum de combinatória.',
          },
        ],
        exemploAplicado: {
          titulo: 'Escala de Guarnição PM (Ordem Não Importa)',
          cenario:
            'Um comandante dispõe de 6 soldados e precisa formar uma dupla de patrulha. Quantas duplas distintas são possíveis?',
          analisePassoAPasso: [
            '1. Dupla (A, B) é igual a (B, A) → Combinação.',
            '2. C(6,2) = (6 × 5) / 2 = 15 duplas distintas.',
          ],
          conclusaoBanca: 'O distrator típico é 30, resultado do arranjo A(6,2).',
        },
        pegadinhasComparadas: [
          {
            certo: 'Para formar uma equipe sem cargos distintos, usa-se Combinação C(n,p) porque a ordem não altera o grupo.',
            pegadinha: 'Usar Arranjo/PFC e duplicar ou sextuplicar o resultado real.',
          },
          {
            certo: 'A probabilidade de "pelo menos um sucesso" calcula-se como 1 − P(nenhum sucesso).',
            pegadinha: 'Somar simplesmente as probabilidades individuais (podendo ultrapassar 100%!).',
          },
          {
            certo: 'Na multiplicação de matrizes, em regra A·B ≠ B·A (não comutativa).',
            pegadinha: 'Aplicar propriedades escalares como (A+B)² = A² + 2AB + B² em matrizes genéricas.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Quantos anagramas possui a palavra "PMMA"?',
            opcoes: ['6', '12', '24', '16'],
            corretaIndex: 1,
            explicacao: 'São 4 letras com a letra "M" repetida 2 vezes: P = 4!/2! = 24/2 = 12.',
          },
          {
            pergunta: 'Em uma urna com 3 bolas vermelhas e 2 azuis, retira-se uma bola ao acaso. Qual a probabilidade de ser azul?',
            opcoes: ['20%', '30%', '40%', '50%'],
            corretaIndex: 2,
            explicacao: 'P = favoráveis / possíveis = 2 / 5 = 0,40 = 40%.',
          },
        ],
        armadilhaBanca: 'Confundir Arranjo com Combinação ou somar probabilidades de eventos independentes.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'matematica-militar',
      },
    ],
  },
];
