import { ProvaDiscursivaCaso } from './discursivas';

/**
 * Expansão do Laboratório Discursivo: +22 estudos de caso e redações técnicas.
 * Totalizando 40 casos equilibrados entre as 8 carreiras, incluindo 4 casos
 * exclusivos da PC-TO (padrão oficial CEBRASPE: até 15 linhas / 20 pontos).
 */
export const CASOS_DISCURSIVOS_EXPANSAO: ProvaDiscursivaCaso[] = [
  // =========================================================
  // PC-TO — OFICIAL INVESTIGADOR (4 casos · 15 linhas / 20 pts)
  // =========================================================
  {
    id: 'discursiva-pcto-01',
    concursoId: 'pcto-investigador',
    titulo: 'PC-TO (15 linhas · 20 pts): Carreira Unificada (Lei TO 4.653/2025) e Cadeia de Custódia',
    contextoCasoPratico:
      'Padrão oficial do edital PC-TO (CEBRASPE · até 15 linhas · 20 pontos). Durante operação em Palmas/TO, um Oficial Investigador de Polícia apreende dispositivos móveis em local de furto mediante fraude eletrônica, mas outro servidor questiona se a coleta e o acondicionamento do vestígio incumbiriam apenas a antigo cargo separado de Escrivão ou Agente, além de indagar sobre a preservação do hash digital.',
    perguntaComando:
      'Redija texto dissertativo-técnico de ATÉ 15 LINHAS (20 pontos) abordando: (1) os efeitos da Lei Estadual TO nº 4.653/2025 na unificação dos cargos da PC-TO em alinhamento à Lei Federal nº 14.735/2023; (2) o início da cadeia de custódia (art. 158-A, § 1º, CPP); e (3) a importância da integridade do vestígio digital.',
    padraoRespostaOficial:
      'A Lei TO nº 4.653/2025, em harmonia com a Lei Orgânica Nacional das Polícias Civis (Lei nº 14.735/2023), unificou os cargos de Agente e Escrivão na carreira de Oficial Investigador de Polícia, consolidando atribuições investigativas e cartorárias sob direção do Delegado de Polícia. Nos termos do art. 158-A, § 1º, do CPP, a cadeia de custódia inicia-se já na preservação do local de crime ou detecção do vestígio. Assim, o Oficial Investigador deve isolar, fixar, coletar e lacrar o dispositivo eletrônico com registro cronológico e geração de hash criptográfico (como SHA-256), garantindo a integridade e auditabilidade da prova digital para o processo penal.',
    criteriosAvaliacao: [
      { criterio: 'Unificação Legal (Lei TO 4.653/2025 e Lei 14.735/2023)', pesoMaximo: 8, descricao: 'Explicar a unificação de Agente e Escrivão em Oficial Investigador de Polícia.' },
      { criterio: 'Cadeia de Custódia Digital (Art. 158-A CPP e Hash)', pesoMaximo: 8, descricao: 'Apontar marco inicial na preservação/detecção e função de integridade do hash.' },
      { criterio: 'Síntese em até 15 Linhas e Norma-Padrão CEBRASPE', pesoMaximo: 4, descricao: 'Coesão objetiva, parágrafos concisos e respeito estrito ao limite de 15 linhas.' },
    ],
    dicasRedacaoBanca: [
      'Prova PC-TO tem teto rígido de 15 linhas (20 pontos): evite introduções genéricas e responda os 3 tópicos já a partir da linha 1.',
      'Cite expressamente Lei TO nº 4.653/2025 (NUNCA confunda com a Lei MA nº 8.508/2006).',
    ],
  },
  {
    id: 'discursiva-pcto-02',
    concursoId: 'pcto-investigador',
    titulo: 'PC-TO (15 linhas · 20 pts): Inviolabilidade Domiciliar, Crime Permanente e Tema 280 STF',
    contextoCasoPratico:
      'Padrão oficial do edital PC-TO (CEBRASPE · até 15 linhas · 20 pontos). Equipe policial em Araguaína/TO recebe denúncia anônima indicando suposta guarda de drogas em imóvel residencial. A equipe decide ingressar imediatamente às 23h sem campana prévia nem mandado judicial, alegando que tráfico de drogas é crime permanente.',
    perguntaComando:
      'Em ATÉ 15 LINHAS (20 pontos), responda objetivamente: (1) a licitude da entrada forçada noturna com base apenas em denúncia anônima (art. 5º, XI, CF e Tema 280 STF); (2) a validade das provas obtidas (art. 157 CPP); e (3) a regra de horário da Lei de Abuso de Autoridade para mandado judicial.',
    padraoRespostaOficial:
      'A entrada forçada é ilícita. Embora o art. 5º, XI, da CF autorize ingresso domiciliar em flagrante delito a qualquer hora, o STF fixou no Tema 280 (RE 603.616) que, mesmo em crime permanente, a entrada sem mandado exige fundadas razões prévias justificadas a posteriori. A denúncia anônima isolada não supre esse requisito, tornando nulas as provas obtidas e as delas derivadas (art. 157 do CPP). Por fim, havendo mandado judicial, seu cumprimento restringe-se ao período diurno: a Lei nº 13.869/2019 (art. 22, § 1º, III) tipifica como crime cumprir busca domiciliar entre 21h e 5h.',
    criteriosAvaliacao: [
      { criterio: 'Art. 5º, XI CF e Tema 280 STF', pesoMaximo: 8, descricao: 'Rejeitar denúncia anônima isolada e exigir fundadas razões prévias.' },
      { criterio: 'Nulidade das Provas (Art. 157 CPP)', pesoMaximo: 6, descricao: 'Indicar inadmissibilidade da prova ilícita e das derivadas.' },
      { criterio: 'Horário de Busca Judicial (Lei 13.869/19 — 21h às 5h) e Síntese', pesoMaximo: 6, descricao: 'Citar critério objetivo 21h–5h com clareza em até 15 linhas.' },
    ],
    dicasRedacaoBanca: [
      'A maioria dos candidatos perde ponto por esquecer que mandado judicial noturno (21h–5h) é crime na Lei 13.869/19.',
    ],
  },
  {
    id: 'discursiva-pcto-03',
    concursoId: 'pcto-investigador',
    titulo: 'PC-TO (15 linhas · 20 pts): Estatuto PC-TO (Lei 3.461/19), PAD e Uso de Algemas (SV 11)',
    contextoCasoPratico:
      'Padrão oficial do edital PC-TO (CEBRASPE · até 15 linhas · 20 pontos). Após diligência em Gurupi/TO, apura-se que um policial civil aplicou algemas em preso cooperativo para exposição à imprensa. O corregedor cogita aplicar demissão sumária sem contraditório sob alegação de urgência administrativa.',
    perguntaComando:
      'Redija texto objetivo de ATÉ 15 LINHAS (20 pontos) abordando: (1) a ilegalidade do uso automático de algemas segundo a Súmula Vinculante 11 do STF; (2) a vedação à punição sumária na Lei TO nº 3.461/2019 e o entendimento da SV 5 STF sobre advogado no PAD; e (3) a diferença entre a Lei 3.461/19 e a revogada Lei 1.654/06.',
    padraoRespostaOficial:
      'A conduta policial violou a Súmula Vinculante nº 11 do STF, que restringe o uso de algemas a resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, com justificativa por escrito. A demissão sumária também é ilegal: sob a Lei Estadual TO nº 3.461/2019 — estatuto vigente da PC-TO, que revogou a antiga Lei nº 1.654/2006 — toda sanção disciplinar exige regular sindicância ou PAD com contraditório e ampla defesa. Ademais, consoante a SV nº 5 do STF, a ausência de advogado constituído no PAD não viola a Constituição, desde que oportunizada a defesa técnica.',
    criteriosAvaliacao: [
      { criterio: 'Requisitos da SV 11 STF (PRD + justificativa escrita)', pesoMaximo: 7, descricao: 'Apontar resistência, receio de fuga e perigo à integridade física.' },
      { criterio: 'Lei TO 3.461/19 (vigência e PAD) + SV 5 STF', pesoMaximo: 9, descricao: 'Indicar revogação da Lei 1.654/06 e garantia do contraditório.' },
      { criterio: 'Objetividade em 15 Linhas e Correção Gramatical', pesoMaximo: 4, descricao: 'Linguagem impessoal e coesa dentro do limite de linhas.' },
    ],
    dicasRedacaoBanca: [
      'Memorize o trio de leis do Tocantins: 3.461/19 (Estatuto PC-TO), 4.653/25 (unificação OIP), 1.818/07 (Estatuto Civil TO).',
    ],
  },
  {
    id: 'discursiva-pcto-04',
    concursoId: 'pcto-investigador',
    titulo: 'PC-TO (15 linhas · 20 pts): Segurança Viária, MATOPIBA e Logística Estratégica do Tocantins',
    contextoCasoPratico:
      'Padrão oficial do edital PC-TO (CEBRASPE · até 15 linhas · 20 pontos). A expansão agroindustrial do MATOPIBA e o intenso fluxo de cargas na rodovia BR-153 (Belém–Brasília) e na Ferrovia Norte-Sul ampliaram os desafios de repressão ao furto de cargas, crimes ambientais no Cerrado e delitos interestaduais no Tocantins.',
    perguntaComando:
      'Disserte em ATÉ 15 LINHAS (20 pontos) sobre: (1) a importância econômica do Tocantins no MATOPIBA e o papel logístico da BR-153 e da Ferrovia Norte-Sul; (2) os impactos na criminalidade patrimonial e ambiental regional; e (3) a integração da PC-TO com os demais órgãos do SUSP.',
    padraoRespostaOficial:
      'Inserido no polo agropecuário do MATOPIBA, o Tocantins consolida-se como corredor estratégico nacional graças ao eixo rodoviário da BR-153 (Belém–Brasília) e à Ferrovia Norte-Sul, que escoam grãos entre o Centro-Oeste, o Norte e os portos do Atlântico. Essa dinâmica impulsiona o desenvolvimento de polos como Palmas, Araguaína e Gurupi, mas amplia vulnerabilidades ligadas a roubo de cargas, receptação interestadual e crimes ambientais sobre o bioma Cerrado. Diante desse cenário, a atuação integrada da PC-TO no âmbito do SUSP (Lei nº 13.675/2018), com inteligência compartilhada junto a PF, PRF e PMTO, torna-se essencial para proteger a economia e a segurança cidadã.',
    criteriosAvaliacao: [
      { criterio: 'Conhecimentos Regionais TO (MATOPIBA, BR-153, FNS e Cerrado)', pesoMaximo: 8, descricao: 'Articular economia, logística multimodal e polos regionais do Tocantins.' },
      { criterio: 'Análise de Segurança Pública e Integração SUSP', pesoMaximo: 8, descricao: 'Relacionar expansão logística à atuação conjunta PC-TO/PF/PRF.' },
      { criterio: 'Domínio da Norma Culta em até 15 Linhas', pesoMaximo: 4, descricao: 'Concisa articulação argumentativa em um único ou dois parágrafos.' },
    ],
    dicasRedacaoBanca: [
      'Temas de atualidades/geografia regional do Tocantins combinados com segurança pública são aposta forte para a redação da PC-TO.',
    ],
  },

  // =========================================================
  // TRÂNSITO NACIONAL / PRF (+4 casos -> total 5)
  // =========================================================
  {
    id: 'discursiva-prf-01',
    concursoId: 'transito-nacional',
    para: ['prf-policial'],
    titulo: 'PRF / Trânsito Nacional: Homicídio Culposo na Direção (Art. 302 § 3º) e Impossibilidade de Fiança',
    contextoCasoPratico:
      'Na BR-010, condutor com capacidade psicomotora alterada por ingestão de álcool (0,42 mg/L no etilômetro) realizou ultrapassagem em curva com faixa dupla contínua e causou a morte de um motociclista. Conduzido à delegacia, a defesa requereu concessão de fiança pelo Delegado de Polícia e conversão da pena em restritiva de direitos.',
    perguntaComando:
      'Com base no CTB (Arts. 302, § 3º, 306 e 312-B), responda: (1) qual a tipificação penal correta e a pena abstrata após a Lei nº 13.546/2017; (2) é cabível a absorção do art. 306 ou concurso de crimes; e (3) pode o juiz substituir a pena privativa de liberdade por restritiva de direitos (art. 312-B)?',
    padraoRespostaOficial:
      'A conduta amolda-se ao homicídio culposo qualificado na direção de veículo automotor sob influência de álcool (art. 302, § 3º, do CTB, inserido pela Lei nº 13.546/2017), com pena de reclusão de 5 a 8 anos e suspensão/proibição de obter habilitação. Diante da pena máxima de 8 anos, é VEDADO ao Delegado arbitrar fiança (limite do art. 322 CPP é 4 anos). A jurisprudência pacífica do STJ aplica o princípio da consunção, absorvendo o crime de embriaguez (art. 306) pela qualificadora do § 3º do art. 302, evitando bis in idem. Por fim, o art. 312-B do CTB proíbe expressamente a substituição da pena privativa de liberdade por restritiva de direitos nos crimes dos arts. 302, § 3º, e 303, § 2º.',
    criteriosAvaliacao: [
      { criterio: 'Qualificadora do Art. 302, § 3º CTB (5 a 8 anos)', pesoMaximo: 8, descricao: 'Identificar reclusão de 5 a 8 anos e inviabilidade de fiança pelo Delegado.' },
      { criterio: 'Consunção do Art. 306 e Vedação do Art. 312-B', pesoMaximo: 8, descricao: 'Evitar bis in idem e afastar pena restritiva de direitos.' },
      { criterio: 'Clareza e Terminologia do CTB', pesoMaximo: 4, descricao: 'Redação técnico-jurídica clara e objetiva.' },
    ],
    dicasRedacaoBanca: [
      'A vedação de PRD do art. 312-B do CTB é novidade pós-Lei 14.071/20 muito explorada pelo CEBRASPE.',
    ],
  },
  {
    id: 'discursiva-prf-02',
    concursoId: 'transito-nacional',
    para: ['prf-policial'],
    titulo: 'PRF / Trânsito Nacional: Física Aplicada — Frenagem, Distância de Parada e Tacógrafo',
    contextoCasoPratico:
      'Em perícia preliminar de colisão traseira em rodovia federal, o PRF verificou pelo cronotacógrafo que o veículo pesado trafegava a 72 km/h (20 m/s). O condutor teve tempo de reação de 1 segundo e desaceleração constante de 5 m/s² durante a frenagem até parar completamente.',
    perguntaComando:
      'Calcule e explique tecnicamente: (1) a distância de reação percorrida antes do acionamento efetivo dos freios; (2) a distância de frenagem pela equação de Torricelli; e (3) a distância total de parada e a validade jurídica dos registros do cronotacógrafo.',
    padraoRespostaOficial:
      'Convertendo 72 km/h ÷ 3,6 = 20 m/s: (1) Distância de reação (MRU): d_r = v × t = 20 × 1 = 20 metros. (2) Distância de frenagem (MRUV com v_f = 0 e a = −5 m/s²): pela equação de Torricelli (0² = 20² − 2×5×d_f), obtém-se 10·d_f = 400, logo d_f = 40 metros. (3) Distância total de parada: D_total = d_r + d_f = 20 + 40 = 60 metros. O cronotacógrafo é equipamento obrigatório em veículos de carga com PBT > 4.536 kg e transporte de passageiros (>10 lugares), servindo como prova técnica oficial de velocidade, tempo de direção e descanso (Lei nº 13.103/2015).',
    criteriosAvaliacao: [
      { criterio: 'Conversão km/h para m/s e Distância de Reação (20 m)', pesoMaximo: 6, descricao: 'Demonstrar 72/3,6 = 20 m/s e d = 20 m.' },
      { criterio: 'Equação de Torricelli (40 m) e Soma Total (60 m)', pesoMaximo: 8, descricao: 'Cálculo exato de frenagem e parada total.' },
      { criterio: 'Regime Jurídico do Cronotacógrafo', pesoMaximo: 6, descricao: 'Relacionar obrigatoriedade e validade probatória.' },
    ],
    dicasRedacaoBanca: [
      'Mostre passo a passo a fórmula utilizada para assegurar pontuação parcial e total na banca CEBRASPE.',
    ],
  },
  {
    id: 'discursiva-prf-03',
    concursoId: 'transito-nacional',
    para: ['prf-policial'],
    titulo: 'PRF / Trânsito Nacional: Direitos Humanos em Rodovias e Combate ao Trabalho Análogo à Escravidão',
    contextoCasoPratico:
      'Durante fiscalização de ônibus interestadual na região Norte, equipe da PRF identificou 18 trabalhadores sem registro formal, com documentos retidos pelo aliciador, endividados pelo transporte e alojamento precário. O responsável alegou ausência de cercas ou violência física.',
    perguntaComando:
      'Fundamente à luz do art. 149 do Código Penal, da Convenção Americana de Direitos Humanos e da atuação institucional da PRF: (1) a configuração do crime mesmo sem restrição física absoluta; (2) a competência investigativa e jurisdicional (STF RE 459.510); e (3) as providências imediatas de proteção às vítimas.',
    padraoRespostaOficial:
      'O crime de redução à condição análoga à de escravo (art. 149 do CP) não exige cárcere privado ou violência física: configura-se também por condições degradantes de trabalho, jornada exaustiva ou servidão por dívida, violando frontalmente a dignidade humana e o art. 6º da Convenção Americana de Direitos Humanos. Conforme entendimento consolidado do STF (RE 459.510), a competência para processar e julgar o delito do art. 149 é da Justiça Federal, atraindo atuação da Polícia Federal. Na abordagem, a PRF deve interromper a conduta criminosa, recolher provas, preservar integridade das vítimas e acionar PF, Ministério Público do Trabalho e Auditores-Fiscais do Trabalho.',
    criteriosAvaliacao: [
      { criterio: 'Elementos do Art. 149 CP (condições degradantes / dívida)', pesoMaximo: 7, descricao: 'Afastar exigência de cerceamento físico ou violência.' },
      { criterio: 'Competência Federal (STF RE 459.510)', pesoMaximo: 6, descricao: 'Apontar competência da Justiça Federal e Polícia Federal.' },
      { criterio: 'Proteção de Direitos Humanos e Interinstitucionalidade', pesoMaximo: 7, descricao: 'Acionar PF, MPT e Auditoria Fiscal preservando as vítimas.' },
    ],
    dicasRedacaoBanca: [
      'A integração entre Direitos Humanos e fiscalização rodoviária é marca registrada da banca da PRF.',
    ],
  },
  {
    id: 'discursiva-prf-04',
    concursoId: 'transito-nacional',
    para: ['prf-policial', 'detran-sutran'],
    titulo: 'PRF / Trânsito Nacional: Competências da Lei 14.599/2023 e Limite da Fiscalização Municipal x Federal',
    contextoCasoPratico:
      'Um motorista autuado por excesso de carga e alcoolemia na via urbana municipal contestou a validade do Auto de Infração sustentando que apenas a PRF poderia fiscalizar tais infrações, e que a retenção por lâmpada queimada deveria gerar remoção imediata ao pátio.',
    perguntaComando:
      'Responda com base no CTB atualizado pela Lei nº 14.599/2023 e na Resolução CONTRAN 985/2022 (MBFT): (1) a competência concorrente entre órgãos rodoviários e municipais; (2) a diferença entre fiscalização em rodovias federais (art. 20) e vias urbanas (art. 24); e (3) a legalidade do saneamento no local (art. 270).',
    padraoRespostaOficial:
      'A Lei nº 14.599/2023 redefiniu competências no CTB, reforçando a atuação concorrente entre órgãos executivos estaduais e municipais para infrações de alcoolemia, habilitação e excesso de peso/dimensões em suas circunscrições (art. 24), enquanto à PRF compete o patrulhamento ostensivo e fiscalização nas rodovias e estradas federais (art. 20). Assim, a autuação municipal em via urbana é plenamente válida. Quanto à lâmpada queimada, aplica-se a retenção (art. 270), liberando-se o veículo após saneamento no local; não sendo possível sanar sem risco à segurança, libera-se sob recibo com prazo máximo de 30 dias para regularização.',
    criteriosAvaliacao: [
      { criterio: 'Art. 20 x Art. 24 CTB pós-Lei 14.599/2023', pesoMaximo: 8, descricao: 'Explicar repartição e competências concorrentes.' },
      { criterio: 'Art. 270 CTB (Retenção e prazo de 30 dias)', pesoMaximo: 8, descricao: 'Diferenciar retenção/saneamento de remoção imediata.' },
      { criterio: 'Coesão e Clareza Técnica', pesoMaximo: 4, descricao: 'Organização objetiva por quesitos.' },
    ],
    dicasRedacaoBanca: [
      'Atenção: não confundir competência territorial (rodovia federal = PRF; via urbana = Município) com competência concorrente material.',
    ],
  },

  // =========================================================
  // POLÍCIA FEDERAL (+3 casos -> total 5)
  // =========================================================
  {
    id: 'discursiva-pf-03',
    concursoId: 'pf-agente',
    titulo: 'Polícia Federal: Crimes Cibernéticos (Lei 14.155/21), LGPD e Interceptação Telemática',
    contextoCasoPratico:
      'Quadrilha especializada invadiu servidores de empresa pública federal utilizando credenciais obtidas por phishing, capturou dados pessoais sensíveis de beneficiários e exigiu resgate em criptomoedas (ransomware).',
    perguntaComando:
      'Disserte no padrão CEBRASPE abordando: (1) a tipificação agravada do art. 154-A do CP e furto mediante fraude eletrônica (art. 155, § 4º-B, Lei nº 14.155/2021); (2) a competência da Polícia Federal (art. 109, IV, CF e Súmula 42 STJ); e (3) as obrigações de segurança da LGPD (Lei nº 13.709/2018).',
    padraoRespostaOficial:
      'A invasão de dispositivo informático com obtenção de comunicações eletrônicas ou dados privados configura o art. 154-A, § 3º, do CP (reclusão de 2 a 5 anos após a Lei nº 14.155/2021), e eventual subtração patrimonial via ambiente digital amolda-se ao furto mediante fraude eletrônica (art. 155, § 4º-B, reclusão de 4 a 10 anos desde a Lei nº 15.397/2026). Por atingir bens e serviços de empresa pública federal (diferentemente de sociedade de economia mista, Súmula 42 STJ), compete à Justiça Federal e à Polícia Federal a persecução (art. 109, IV, CF). Sob a LGPD, incidentes com dados sensíveis impõem comunicação imediata à ANPD e aos titulares, além de responsabilização administrativa e civil.',
    criteriosAvaliacao: [
      { criterio: 'Lei 14.155/21 (Arts. 154-A e 155 §4º-B CP)', pesoMaximo: 7, descricao: 'Tipificar corretamente invasão e fraude eletrônica com penas atualizadas.' },
      { criterio: 'Competência Federal (Art. 109 IV CF e Súmula 42 STJ)', pesoMaximo: 7, descricao: 'Diferenciar empresa pública federal de sociedade de economia mista.' },
      { criterio: 'LGPD (Notificação ANPD e Dados Sensíveis)', pesoMaximo: 6, descricao: 'Citar obrigações legais de resposta a incidente.' },
    ],
    dicasRedacaoBanca: [
      'A Súmula 42 do STJ diferencia CEF/Correios (Federal) de BB/Petrobras (Estadual).',
    ],
  },
  {
    id: 'discursiva-pf-04',
    concursoId: 'pf-agente',
    titulo: 'Polícia Federal: Contabilidade Forense — Análise de Balanços, Liquidez e Omissão de Passivos',
    contextoCasoPratico:
      'Na análise contábil de organização investigada por fraude licitatória, constatou-se Ativo Circulante de R$ 900.000 (sendo R$ 300.000 em estoques superavaliados) e Passivo Circulante de R$ 600.000, além da omissão proposital de duplicatas a pagar no balanço patrimonial.',
    perguntaComando:
      'Explique tecnicamente: (1) o cálculo da Liquidez Corrente (LC) e da Liquidez Seca (LS) segundo os dados apresentados; (2) o impacto da exclusão dos estoques superavaliados; e (3) a violação aos princípios da fidedignidade e da oportunidade (NBC TG Estrutura Conceitual).',
    padraoRespostaOficial:
      'A Liquidez Corrente (LC = Ativo Circulante / Passivo Circulante) equivale a 900.000 / 600.000 = 1,50, indicando aparente folga financeira. Já a Liquidez Seca (LS = [Ativo Circulante − Estoques] / Passivo Circulante) cai para 600.000 / 600.000 = 1,00, evidenciando dependência crítica de estoques possivelmente superavaliados para honrar dívidas de curto prazo. A omissão deliberada de passivos viola a representação fidedigna (completa, neutra e livre de erro material), distorcendo artificialmente o Patrimônio Líquido e configurando indício de fraude contábil sujeito a investigação financeira.',
    criteriosAvaliacao: [
      { criterio: 'Cálculo de LC (1,50) e LS (1,00)', pesoMaximo: 8, descricao: 'Fórmulas e interpretações econômicas corretas.' },
      { criterio: 'Análise Crítica de Estoques e Passivos Omitidos', pesoMaximo: 7, descricao: 'Explicar superestimação do PL e indício de fraude.' },
      { criterio: 'NBC TG / Representação Fidedigna', pesoMaximo: 5, descricao: 'Citar características qualitativas fundamentais.' },
    ],
    dicasRedacaoBanca: [
      'A fórmula de Liquidez Seca também exclui Despesas Antecipadas quando informadas.',
    ],
  },
  {
    id: 'discursiva-pf-05',
    concursoId: 'pf-agente',
    titulo: 'Polícia Federal: Licitações (Lei 14.133/21) e Nova Lei de Improbidade (Lei 14.230/21)',
    contextoCasoPratico:
      'Gestor público federal dispensou indevidamente licitação por favorecimento pessoal a empresa recém-criada de parente, gerando sobrepreço milionário. Na defesa administrativa, sustentou tratar-se de "ato meramente culposo" não enquadrável na Lei de Improbidade Administrativa após a Lei nº 14.230/2021.',
    perguntaComando:
      'Aborde: (1) a exigência de dolo específico na Nova LIA e o Tema 1.199 do STF; (2) os crimes licitatórios (arts. 337-E e 337-L do CP, incluídos pela Lei 14.133/21); e (3) as modalidades de contratação direta (inexigibilidade x dispensa).',
    padraoRespostaOficial:
      'Após a Lei nº 14.230/2021 e o Tema 1.199 do STF, não subsiste improbidade administrativa culposa: exige-se dolo específico, caracterizado exatamente no favorecimento pessoal com prejuízo ao erário (arts. 9º e 10 da Lei nº 8.429/1992). Além disso, o prazo prescricional unificado passou a ser de 8 anos (irretroativo). Na esfera penal, a contratação direta ilegal e a fraude em licitação configuram os crimes dos arts. 337-E e 337-L do CP (incluídos pela Lei nº 14.133/2021), distintos da dispensa (rol taxativo do art. 75, competição viável) e da inexigibilidade (rol exemplificativo do art. 74, inviabilidade de competição).',
    criteriosAvaliacao: [
      { criterio: 'Dolo Específico e Tema 1.199 STF (Nova LIA)', pesoMaximo: 8, descricao: 'Afastar culpa e mencionar irretroatividade da prescrição de 8 anos.' },
      { criterio: 'Crimes Licitatórios no CP (Lei 14.133/21)', pesoMaximo: 6, descricao: 'Indicar arts. 337-E e 337-L e penas correspondentes.' },
      { criterio: 'Dispensa (Art. 75) x Inexigibilidade (Art. 74)', pesoMaximo: 6, descricao: 'Diferenciar competição viável de inviabilidade de competição.' },
    ],
    dicasRedacaoBanca: [
      'A banca ama cobrar a diferença entre rol taxativo (dispensa) e rol exemplificativo (inexigibilidade).',
    ],
  },

  // =========================================================
  // POLÍCIA PENAL (+3 casos -> total 5)
  // =========================================================
  {
    id: 'discursiva-pp-03',
    concursoId: 'policia-penal',
    para: ['POLICIA_PENAL'],
    titulo: 'Polícia Penal: Monitoramento Eletrônico, SV 56 STF e Falta de Vagas no Regime Semiaberto',
    contextoCasoPratico:
      'Condenado que cumpria pena em regime fechado obteve decisão de progressão ao semiaberto, mas a administração prisional não dispõe de vagas imediatas em colônia agrícola/industrial. Mantido em cela fechada por 45 dias extras, o apenado pleiteou liberdade monitorada.',
    perguntaComando:
      'Fundamente à luz da Súmula Vinculante 56 do STF (RE 641.320) e da LEP: (1) a ilegalidade de manutenção do preso em regime mais gravoso; (2) os parâmetros sucessivos fixados pelo STF; e (3) as hipóteses de revogação do monitoramento eletrônico.',
    padraoRespostaOficial:
      'A Súmula Vinculante nº 56 do STF determina que a falta de estabelecimento penal adequado não autoriza a manutenção do condenado em regime prisional mais gravoso. Segundo os parâmetros do RE 641.320/RS, deve-se adotar sucessivamente: saída antecipada de sentenciados no regime com falta de vagas, liberdade eletronicamente monitorada, ou prisão domiciliar/penas restritivas. A monitoração eletrônica (art. 146-B da LEP) pode ser revogada se o apenado violar os deveres de cuidado, remover ou danificar o equipamento ou cometer falta grave.',
    criteriosAvaliacao: [
      { criterio: 'Súmula Vinculante 56 STF', pesoMaximo: 8, descricao: 'Rejeitar manutenção em regime fechado por falha estrutural estatal.' },
      { criterio: 'Parâmetros do RE 641.320', pesoMaximo: 6, descricao: 'Listar saída antecipada, monitoração eletrônica e domiciliar.' },
      { criterio: 'Deveres e Revogação na LEP (Art. 146-B a D)', pesoMaximo: 6, descricao: 'Apontar consequências da violação da tornozeleira.' },
    ],
    dicasRedacaoBanca: [
      'A Súmula Vinculante 56 é obrigatória em praticamente toda prova de Polícia Penal.',
    ],
  },
  {
    id: 'discursiva-pp-04',
    concursoId: 'policia-penal',
    para: ['POLICIA_PENAL'],
    titulo: 'Polícia Penal: Regras de Mandela, Regras de Bangkok e Custódia de Gestantes',
    contextoCasoPratico:
      'Em unidade prisional feminina, policial penal ordena o algemamento de detenta durante o trabalho de parto no hospital público, sob justificativa de segurança padronizada. Órgãos de fiscalização notificam a direção da unidade.',
    perguntaComando:
      'Analise a ilicitude da ordem à luz do art. 292, parágrafo único, do CPP, da Súmula Vinculante 11 STF, das Regras de Mandela e das Regras de Bangkok (ONU).',
    padraoRespostaOficial:
      'A ordem é manifestamente ilegal e viola os tratados internacionais de Direitos Humanos. O art. 292, parágrafo único, do CPP (incluído pela Lei nº 13.434/2017) proíbe expressamente o uso de algemas em mulheres grávidas durante atos médico-hospitalares preparatórios para o parto, durante o parto e no puerpério imediato. Tal regra alinha-se às Regras de Mandela (Regra 48) e às Regras de Bangkok da ONU (Regra 24), bem como à Súmula Vinculante 11 do STF, sujeitando o agente às responsabilizações civil, administrativa e penal.',
    criteriosAvaliacao: [
      { criterio: 'Art. 292 § único CPP (Lei 13.434/17)', pesoMaximo: 8, descricao: 'Apontar vedação absoluta no pré-parto, parto e puerpério imediato.' },
      { criterio: 'Regras de Mandela e Bangkok (ONU)', pesoMaximo: 6, descricao: 'Relacionar vedações internacionais de dignidade da mulher presa.' },
      { criterio: 'SV 11 STF e Responsabilidades', pesoMaximo: 6, descricao: 'Citar tríplice responsabilização e proteção à dignidade humana.' },
    ],
    dicasRedacaoBanca: [
      'A proibição de algemas no parto e puerpério imediato é questão recorrente em direitos humanos prisionais.',
    ],
  },
  {
    id: 'discursiva-pp-05',
    concursoId: 'policia-penal',
    para: ['POLICIA_PENAL'],
    titulo: 'Polícia Penal: Órgãos da Execução Penal, Trabalho do Preso e Remição por Leitura/Estudo',
    contextoCasoPratico:
      'Apenado cumpre pena em regime fechado e acumula 36 horas de estudo regular distribuídas em 9 dias, concluindo o ensino médio durante o cumprimento da pena. Pretende remir pena também pela dispensa do vínculo celetista no trabalho interno.',
    perguntaComando:
      'Responda com base na LEP (arts. 28, 29, 61 e 126): (1) o cálculo exato dos dias remidos pelo estudo com o bônus de conclusão escolar; (2) a natureza jurídica e remuneração mínima do trabalho prisional; e (3) a exclusão da CLT.',
    padraoRespostaOficial:
      'Pelo art. 126, § 1º, I, da LEP, cada 12 horas de frequência escolar divididas em no mínimo 3 dias remem 1 dia de pena: 36 horas ÷ 12 = 3 dias remidos. Como concluiu o ensino médio durante a execução, incide o acréscimo de 1/3 (§ 5º), totalizando 4 dias remidos. Quanto ao trabalho prisional (arts. 28 e 29), possui natureza de dever social e condição de dignidade humana, não se sujeitando ao regime da Consolidação das Leis do Trabalho (CLT), devendo ser remunerado com piso mínimo não inferior a 3/4 (três quartos) do salário mínimo.',
    criteriosAvaliacao: [
      { criterio: 'Cálculo de Remição (3 + 1/3 = 4 dias)', pesoMaximo: 8, descricao: 'Mostrar 36/12 = 3 dias + acréscimo de 1/3 por conclusão.' },
      { criterio: 'Inaplicabilidade da CLT e Piso de 3/4 do SM', pesoMaximo: 8, descricao: 'Citar arts. 28 §2º e 29 da LEP.' },
      { criterio: 'Clareza Formal e Objetividade', pesoMaximo: 4, descricao: 'Articulação precisa dos fundamentos da LEP.' },
    ],
    dicasRedacaoBanca: [
      'Atenção à pegadinha: piso salarial do preso na LEP é 3/4 do salário mínimo (jamais 1 salário mínimo integral nem meio salário).',
    ],
  },

  // =========================================================
  // PMMA (+3 casos -> total 5)
  // =========================================================
  {
    id: 'discursiva-pmma-03',
    concursoId: 'pmma-soldado',
    titulo: 'PMMA: Prisão por Transgressão Militar, Habeas Corpus (Art. 142 § 2º CF) e Controle de Legalidade',
    contextoCasoPratico:
      'Soldado da PMMA foi punido com prisão disciplinar por superior hierárquico alegando insubordinação. A defesa impetrou Habeas Corpus sustentando simultaneamente mérito (injustiça da punição) e ilegalidade formal (ausência de competência da autoridade sancionadora e falta de contraditório).',
    perguntaComando:
      'Analise à luz do art. 142, § 2º, da Constituição Federal e da jurisprudência do STF: (1) o cabimento de Habeas Corpus para analisar mérito de punição disciplinar militar; e (2) a possibilidade de análise judicial de pressupostos de legalidade.',
    padraoRespostaOficial:
      'O art. 142, § 2º, da CF/88 proíbe o cabimento de Habeas Corpus em relação a punições disciplinares militares no que tange ao MÉRITO administrativo (conveniência, oportunidade e justiça da sanção). Contudo, a jurisprudência consolidada do STF e STJ admite a impetração de HC para o controle estrito dos PRESSUPOSTOS DE LEGALIDADE do ato: hierarquia, poder disciplinar, ato ligado à função e pena suscetível de ser aplicada, bem como observância do contraditório e da ampla defesa.',
    criteriosAvaliacao: [
      { criterio: 'Vedação do HC quanto ao Mérito (Art. 142 §2º CF)', pesoMaximo: 8, descricao: 'Rejeitar análise de mérito/justiça da punição disciplinar.' },
      { criterio: 'Cabimento para Controle de Legalidade', pesoMaximo: 8, descricao: 'Listar competência, devido processo legal e previsão da sanção.' },
      { criterio: 'Norma-Padrão e Clareza', pesoMaximo: 4, descricao: 'Fundamentação constitucional direta.' },
    ],
    dicasRedacaoBanca: [
      'A banca afirma "não cabe HC em hipótese alguma": ERRADO — cabe sempre para vício de legalidade!',
    ],
  },
  {
    id: 'discursiva-pmma-04',
    concursoId: 'pmma-soldado',
    titulo: 'PMMA: Direito de Greve (Tema 541 STF), Sindicalização e Elegibilidade do Militar (Art. 14 § 8º CF)',
    contextoCasoPratico:
      'Associação representativa de policiais militares do Maranhão cogita organizar paralisação parcial (mantendo 30% do efetivo) e filiar-se a sindicato. Ao mesmo tempo, um cabo com 8 anos de serviço pergunta se poderá se candidatar ao cargo de vereador.',
    perguntaComando:
      'Responda fundamentadamente: (1) a constitucionalidade da greve e sindicalização de militares (art. 142, § 3º, IV CF) e de policiais civis (Tema 541 STF); e (2) as regras de elegibilidade do militar com menos e mais de 10 anos de serviço (art. 14, § 8º CF).',
    padraoRespostaOficial:
      'A Constituição Federal (art. 142, § 3º, IV c/c art. 42) veda expressamente a sindicalização e a greve aos militares — vedação que o STF estendeu no Tema 541 (ARE 654.432) a todos os servidores civis da segurança pública (sem possibilidade de manter 30%). Quanto à elegibilidade (art. 14, § 8º, CF), o militar alistável com menos de 10 anos de serviço deverá se afastar da atividade (demissão/exclusão ao registrar candidatura); se contar mais de 10 anos, será agregado pela autoridade superior e, se eleito, passará automaticamente para a inatividade no ato da diplomação.',
    criteriosAvaliacao: [
      { criterio: 'Vedação de Greve e Sindicalização (Tema 541 STF)', pesoMaximo: 8, descricao: 'Afastar greve mesmo com 30% do efetivo.' },
      { criterio: 'Elegibilidade (<10 anos x >10 anos — Art. 14 §8º CF)', pesoMaximo: 8, descricao: 'Distinguir afastamento definitivo de agregação/inatividade.' },
      { criterio: 'Precisão Constitucional e Coesão', pesoMaximo: 4, descricao: 'Estrutura clara e impessoal.' },
    ],
    dicasRedacaoBanca: [
      'Atenção ao marco exato da inatividade do militar >10 anos: ocorre na DIPLOMAÇÃO (não na posse!).',
    ],
  },
  {
    id: 'discursiva-pmma-05',
    concursoId: 'pmma-soldado',
    titulo: 'PMMA: Peculato Militar, Abandono de Posto e Crimes contra o Serviço Militar (CPM)',
    contextoCasoPratico:
      'Durante escala de guarda em batalhão de São Luís, sentinela ausenta-se do posto sem ordem superior para encontrar familiar em bairro próximo por 40 minutos. Posteriormente, apropria-se de munição do paiol sob sua responsabilidade.',
    perguntaComando:
      'Diferencie com base no CPM: (1) crime de abandono de posto (art. 195 CPM) de crime de deserção (art. 187 CPM); e (2) qualifique a apropriação de munição e compare a natureza militar (própria x imprópria).',
    padraoRespostaOficial:
      'O abandono de posto (art. 195 CPM) é crime propriamente militar que se consuma instantaneamente no momento em que o militar deixa sem ordem superior o posto ou lugar de serviço que lhe fora designado — independentemente de tempo mínimo. Já a deserção (art. 187 CPM) exige ausência injustificada da unidade por mais de 8 dias (consumando-se no 9º dia). A apropriação de munição sob guarda caracteriza peculato-apropriação militar (art. 303 CPM), crime impropriamente militar por também encontrar previsão equivalente na legislação penal comum.',
    criteriosAvaliacao: [
      { criterio: 'Abandono de Posto (instantâneo) x Deserção (>8 dias)', pesoMaximo: 8, descricao: 'Diferenciar prazos e consumação no CPM.' },
      { criterio: 'Peculato Militar (Art. 303 CPM) e Classificação', pesoMaximo: 8, descricao: 'Classificar crimes propriamente x impropriamente militares.' },
      { criterio: 'Coesão e Linguagem Jurídica Militar', pesoMaximo: 4, descricao: 'Redação clara e técnica.' },
    ],
    dicasRedacaoBanca: [
      'A maioria dos candidatos erra achando que abandono de posto exige 24h de ausência: consuma-se de imediato!',
    ],
  },

  // =========================================================
  // GMI IMPERATRIZ (+2 casos -> total 5)
  // =========================================================
  {
    id: 'discursiva-gmi-03',
    concursoId: 'gmi-imperatriz',
    titulo: 'GMI Imperatriz: Limites de Efetivo (Art. 7º Lei 13.022/14), Corregedoria e Ouvidoria',
    contextoCasoPratico:
      'Município maranhense com cerca de 273 mil habitantes (perfil demográfico de Imperatriz) pretende dobrar o efetivo da Guarda Municipal acima de 1% da população e extinguir a Corregedoria própria, transferindo o controle interno para secretaria genérica.',
    perguntaComando:
      'Com fundamento na Lei Federal nº 13.022/2014 (arts. 7º, 13 e 14), analise: (1) o teto legal de efetivo aplicável a municípios entre 50 mil e 500 mil habitantes; e (2) a obrigatoriedade dos órgãos de controle interno e externo da guarda armada.',
    padraoRespostaOficial:
      'O art. 7º da Lei nº 13.022/2014 fixa tetos máximos de efetivo: 0,4% (até 50 mil hab.), 0,3% (mais de 50 mil e menos de 500 mil hab.) e 0,2% (acima de 500 mil hab.). Logo, para município de ~273 mil habitantes, o limite legal é 0,3% da população (aprox. 819 guardas), sendo ilegal fixá-lo em 1%. Além disso, o art. 13 exige controle interno via Corregedoria própria (nos municípios com efetivo superior a 50 servidores e em todas que utilizem arma de fogo) e controle externo por Ouvidoria independente e permanente, garantindo transparência e legalidade.',
    criteriosAvaliacao: [
      { criterio: 'Limites de Efetivo (0,4% / 0,3% / 0,2% — Art. 7º)', pesoMaximo: 8, descricao: 'Aplicar corretamente 0,3% para município de ~273 mil hab.' },
      { criterio: 'Corregedoria (>50 ou armada) e Ouvidoria (Art. 13)', pesoMaximo: 8, descricao: 'Apontar obrigatoriedade absoluta em guardas armadas.' },
      { criterio: 'Estrutura Formal FSADU', pesoMaximo: 4, descricao: 'Objetividade, coesão e precisão normativa.' },
    ],
    dicasRedacaoBanca: [
      'Macete do efetivo da Lei 13.022/14: quanto MAIOR a cidade, MENOR o percentual (0,4% -> 0,3% -> 0,2%).',
    ],
  },
  {
    id: 'discursiva-gmi-04',
    concursoId: 'gmi-imperatriz',
    titulo: 'GMI Imperatriz: Princípios Mínimos (Art. 3º Lei 13.022/14) e Lei 13.060/14 (Menor Potencial Ofensivo)',
    contextoCasoPratico:
      'Durante dispersão de tumulto em praça pública de Imperatriz, um guarda municipal utilizou arma de fogo letal contra cidadão desarmado em fuga, alegando legítima defesa preventiva. O comandante instaura apuração disciplinar.',
    perguntaComando:
      'Avalie a legalidade da conduta à luz dos princípios mínimos do art. 3º da Lei nº 13.022/2014 e da Lei nº 13.060/2014 (instrumentos de menor potencial ofensivo).',
    padraoRespostaOficial:
      'A conduta foi ilícita e desproporcional. O art. 3º da Lei nº 13.022/2014 estabelece como princípios mínimos das guardas municipais a preservação da vida, a redução do sofrimento e o uso progressivo da força. Em complemento, a Lei nº 13.060/2014 determina prioridade aos instrumentos de menor potencial ofensivo e veda expressamente (art. 2º, parágrafo único) o uso de arma de fogo contra pessoa em fuga desarmada ou que não represente risco imediato de morte ou lesão grave aos agentes ou terceiros.',
    criteriosAvaliacao: [
      { criterio: 'Princípios do Art. 3º da Lei 13.022/14', pesoMaximo: 8, descricao: 'Citar preservação da vida, patrulhamento preventivo e uso progressivo.' },
      { criterio: 'Vedações da Lei nº 13.060/14', pesoMaximo: 8, descricao: 'Condenar disparo contra fugitivo desarmado sem risco iminente.' },
      { criterio: 'Correção Gramatical e Clareza', pesoMaximo: 4, descricao: 'Argumentação técnico-administrativa coesa.' },
    ],
    dicasRedacaoBanca: [
      'Cite as duas exceções de proibição absoluta da Lei 13.060/14: fuga desarmada sem risco imediato e veículo furando bloqueio sem risco letal.',
    ],
  },

  // =========================================================
  // TRÂNSITO IMPERATRIZ (+2 casos -> total 5)
  // =========================================================
  {
    id: 'discursiva-transito-itz-04',
    concursoId: 'transito-imperatriz',
    titulo: 'SETRAN Imperatriz: Pontuação CNH (20/30/40 pts e EAR), Curso Preventivo e Dupla Notificação',
    contextoCasoPratico:
      'Taxista profissional com anotação EAR na CNH atingiu 32 pontos em 10 meses (incluindo duas infrações gravíssimas). Ao mesmo tempo, recebe diretamente o boleto da multa sem ter recebido anteriormente a Notificação da Autuação.',
    perguntaComando:
      'Responda segundo o CTB (art. 261 pós-Lei 14.071/2020) e a Súmula 312 do STJ: (1) o condutor EAR deve ter a CNH suspensa com 32 pontos; (2) ele pode realizar curso preventivo de reciclagem; e (3) qual a consequência jurídica da ausência de Notificação da Autuação?',
    padraoRespostaOficial:
      'Não cabe suspensão da CNH. Pela regra escalonada do art. 261, I e § 5º, do CTB (Lei nº 14.071/2020), enquanto motoristas comuns seguem a escala 20/30/40 pontos conforme gravíssimas, o condutor que exerce atividade remunerada (EAR) tem teto fixo de 40 pontos em 12 meses, independentemente da natureza das infrações. Além disso, o motorista EAR que atingir entre 30 e 39 pontos tem direito facultativo ao curso preventivo de reciclagem (zerando a pontuação). Quanto à ausência de Notificação da Autuação expedida em até 30 dias, há nulidade por violação ao art. 281 do CTB e à Súmula 312 do STJ (dupla notificação).',
    criteriosAvaliacao: [
      { criterio: 'Regra EAR (40 pts fixos) e Curso Preventivo (30–39 pts)', pesoMaximo: 8, descricao: 'Diferenciar motorista comum (20/30/40) de EAR.' },
      { criterio: 'Súmula 312 STJ e Art. 281 CTB (30 dias)', pesoMaximo: 8, descricao: 'Apontar exigência de expedição da Notificação da Autuação e penalidade.' },
      { criterio: 'Clareza e Precisão Normativa', pesoMaximo: 4, descricao: 'Linguagem técnica clara para agente de trânsito.' },
    ],
    dicasRedacaoBanca: [
      'A Súmula 312 do STJ + SV 21 do STF (proibição de depósito prévio para recorrer) são a dupla clássica de processo administrativo de trânsito.',
    ],
  },
  {
    id: 'discursiva-transito-itz-05',
    concursoId: 'transito-imperatriz',
    titulo: 'SETRAN Imperatriz: Sinalização Viária (Res. 973/22), Hierarquia e Conflito Semáforo x Agente',
    contextoCasoPratico:
      'Em cruzamento congestionado na Av. Getúlio Vargas em Imperatriz, o semáforo exibe luz vermelha, mas um Agente de Trânsito da SETRAN faz sinal gestual claro determinando que os veículos avancem imediatamente para desafogar o corredor hospitalar.',
    perguntaComando:
      'À luz do art. 89 do CTB e da Resolução CONTRAN nº 973/2022: (1) informe a ordem de prevalência da sinalização viária; (2) defina se o condutor que avança o sinal vermelho obedecendo ao agente comete infração; e (3) diferencie placas de regulamentação, advertência e indicação.',
    padraoRespostaOficial:
      'O art. 89 do CTB estabelece a seguinte hierarquia de prevalência: 1º) ordens do agente de trânsito sobre as normas de circulação e outros sinais; 2º) indicações do semáforo sobre os demais sinais; 3º) indicações dos sinais sobre as demais normas de trânsito. Logo, o condutor que avança o sinal vermelho obedecendo ao gesto do agente cumpre ordem legal e NÃO comete infração. Na Resolução CONTRAN nº 973/2022, placas de regulamentação têm fundo branco/borda vermelha e impõem dever/proibição (desrespeito é infração); advertência têm fundo amarelo (alerta preventivo de perigo); e indicação orientam direção, serviço e localização.',
    criteriosAvaliacao: [
      { criterio: 'Ordem de Prevalência (Art. 89 CTB)', pesoMaximo: 8, descricao: 'Agente > Semáforo > Outros Sinais > Normas.' },
      { criterio: 'Tipologia das Placas (Res. CONTRAN 973/22)', pesoMaximo: 8, descricao: 'Diferenciar regulamentação, advertência e indicação.' },
      { criterio: 'Adequação Vernácula e Objetividade', pesoMaximo: 4, descricao: 'Resposta clara e direta.' },
    ],
    dicasRedacaoBanca: [
      'Apenas placas de REGULAMENTAÇÃO geram infração direta em caso de desobediência!',
    ],
  },

  // =========================================================
  // PCMA (+1 caso -> total 6)
  // =========================================================
  {
    id: 'discursiva-pcma-06',
    concursoId: 'pcma-investigador',
    titulo: 'PCMA: Estatuto PCMA (Lei 8.508/06), Regime Disciplinar e Lei Estadual 6.107/94',
    contextoCasoPratico:
      'Oficial Investigador de Polícia Civil do Maranhão cumpre diligência de forma diligente, mas envolve-se em sindicância disciplinar após extravio acidental de documento não sigiloso. A defesa alega nulidade por ausência de advogado constituído na oitiva administrativa e confusão entre normas estaduais do Maranhão e de outros estados.',
    perguntaComando:
      'Responda com base na Lei Estadual MA nº 8.508/2006, na Lei Estadual MA nº 6.107/1994 e na Súmula Vinculante nº 5 do STF: (1) quais os diplomas estaduais que regem a PCMA; (2) se a ausência de advogado no PAD anula o procedimento; e (3) a aplicação subsidiária da Lei 6.107/94.',
    padraoRespostaOficial:
      'O regime jurídico da Polícia Civil do Maranhão é disciplinado especificamente pela Lei Estadual MA nº 8.508/2006 (Estatuto da PCMA), combinada à Lei Orgânica Nacional nº 14.735/2023, aplicando-se subsidiariamente o Estatuto dos Servidores Civis do Estado do Maranhão (Lei Estadual MA nº 6.107/1994) — normas distintas das leis estaduais de outros entes federativos. Quanto à nulidade arguida, a Súmula Vinculante nº 5 do STF pacificou que a falta de defesa técnica por advogado no processo administrativo disciplinar (PAD) não ofende a Constituição Federal, desde que garantidos o contraditório e a ampla defesa pessoal.',
    criteriosAvaliacao: [
      { criterio: 'Distinção Normativa MA (Lei 8.508/06 e Lei 6.107/94)', pesoMaximo: 8, descricao: 'Identificar estatuto específico da PCMA e aplicação subsidiária da 6.107/94.' },
      { criterio: 'Súmula Vinculante 5 STF', pesoMaximo: 8, descricao: 'Explicar não obrigatoriedade de advogado no PAD sem ofensa à CF.' },
      { criterio: 'Estrutura Formal e Rigor Técnico', pesoMaximo: 4, descricao: 'Texto impessoal e coeso.' },
    ],
    dicasRedacaoBanca: [
      'Atenção máxima: jamais misture leis do Maranhão (8.508/06 e 6.107/94) com leis de outros estados como Tocantins (3.461/19 e 1.818/07).',
    ],
  },
];
