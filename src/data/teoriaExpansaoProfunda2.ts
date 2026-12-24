import type { TopicoTeoriaItem } from './teoriaCompleta';

/**
 * Expansão Doutrinária Profunda — Parte 2 (20 novos tópicos enciclopédicos):
 * Legislação Especial (4), Direitos Humanos (2), CTB (4), CONTRAN/MBFT (3),
 * Execução Penal (3), Direito Militar (3), Imperatriz & Geo-História (1).
 */
export const TEORIA_EXPANSAO_PROFUNDA_2: Record<string, TopicoTeoriaItem[]> = {
  'legislacao-penal-extravagante': [
    {
      id: 'leg-drogas-11343-tema506',
      titulo: 'Lei de Drogas (Lei 11.343/06) & Repercussão Geral STF (Tema 506 — Porte de Maconha)',
      subtitulo: 'Art. 28 (Usuário), Art. 33 (Tráfico e Privilegiado §4º), Associação (Art. 35) e Causas de Aumento (Art. 40)',
      artigosOuFundamentos: [
        'STF Tema 506 (RE 635.659 — 2024): Porte de cannabis para uso pessoal até 40 gramas ou 6 plantas fêmeas configura ilícito ADMINISTRATIVO (não penal), sem prejuízo da apreensão da droga e medidas educativas; comercialização continua crime',
        'Art. 33, §4º (Tráfico Privilegiado): Primário + bons antecedentes + não se dedica a atividades criminosas + não integra ORCRIM → redução de 1/6 a 2/3 (NÃO é crime hediondo — Art. 112 §5º LEP e STF)',
        'Art. 35 (Associação para o Tráfico): Exige 2 ou mais pessoas com ESTABILIDADE e PERMANÊNCIA (NÃO é hediondo segundo STJ!)',
        'Art. 51 (Prazo do IP na Lei de Drogas): 30 dias preso / 90 dias solto (ambos duplicáveis pelo juiz mediante pedido justificado → até 60d preso / 180d solto)',
      ],
      resumoDoutrinario:
        'A Lei 11.343/06 exige atenção cirúrgica a três pontos: (1) O STF no Tema 506 (2024) estabeleceu presunção relativa de uso pessoal para maconha até 40g ou 6 plantas fêmeas, retirando o caráter penal apenas dessa conduta (não legalizou a venda e não descaracteriza tráfico se houver balança/caderno/circunstâncias de mercancia); (2) O tráfico privilegiado (Art. 33 §4º) e a associação para o tráfico (Art. 35) NÃO possuem natureza hedionda; (3) O prazo do Inquérito Policial na Lei de Drogas é o triplo da regra geral do CPP (30d preso / 90d solto, duplicáveis).',
      armadilhaBanca:
        'Afirmar que a associação para o tráfico (Art. 35) ou o tráfico privilegiado (Art. 33 §4º) são equiparados a hediondos, ou dizer que o Tema 506 do STF impediu a polícia de apreender maconha abaixo de 40g.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'leg-hediondos-8072-atualizada',
      titulo: 'Crimes Hediondos (Lei nº 8.072/1990 — atualizada até 2026)',
      subtitulo: 'Sistema Legal Taxativo, Novas Inclusões (Feminicídio Art. 121-A, ECA 14.811/24) e Vedações',
      artigosOuFundamentos: [
        'Sistema Legal (Taxativo): Só é hediondo o crime expressamente listado no Art. 1º da Lei 8.072/90 (juiz não pode criar hediondez por gravidade concreta)',
        'Vedações (Art. 2º): Insuscetíveis de Anistia, Graça, Indulto e Fiança (NÃO impede liberdade provisória sem fiança!)',
        'Atualizações recentes: Roubo circunstanciado pela restrição de liberdade da vítima, emprego de arma de fogo ou com lesão grave/morte (latrocínio); Furto qualificado por explosivo; Porte/posse de arma de USO PROIBIDO (uso restrito saiu com Pacote Anticrime, salvo exceções); Crimes contra crianças/adolescentes (Lei 14.811/24); Feminicídio autônomo (Lei 14.994/24); Vicaricídio (art. 121-B do CP, Lei 15.384/26); Domínio social estruturado e seu favorecimento (Lei 15.358/26)',
        'Regime Inicial: STF declarou inconstitucional o regime inicialmente fechado obrigatório (HC 111.840) — aplica-se o Art. 33 do CP',
      ],
      resumoDoutrinario:
        'A Lei 8.072/90 sofreu sucessivas ampliações pelo Pacote Anticrime (13.964/19), pela Lei 14.811/24 (crimes graves contra crianças/adolescentes como pornografia infantil, tráfico de crianças e indução ao suicídio via rede) e pela Lei 14.994/24 (Feminicídio autônomo no Art. 121-A CP). Lembre-se da pegadinha clássica: o Art. 1º, parágrafo único, inclui posse/porte ilegal de arma de fogo de USO PROIBIDO (e NÃO mais de uso restrito de forma genérica), além de comércio ilegal e tráfico internacional de armas.',
      armadilhaBanca:
        'Afirmar que homicídio simples é sempre hediondo (só quando praticado em atividade típica de grupo de extermínio!), que hediondo proíbe liberdade provisória ou que impõe regime inicial fechado obrigatório.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'leg-orcrim-12850-lavagem-9613',
      titulo: 'Organizações Criminosas (Lei 12.850/13) & Lavagem de Capitais (Lei 9.613/98)',
      subtitulo: 'Requisitos da ORCRIM (4+ pessoas, pena >4 anos), Colaboração Premiada, Ação Controlada e Fases da Lavagem',
      artigosOuFundamentos: [
        'Conceito de ORCRIM (Art. 1º §1º Lei 12.850/13): Associação de 4 ou mais pessoas estruturalmente ordenada com divisão de tarefas, objetivo de vantagem mediante infrações com pena MÁXIMA SUPERIOR a 4 anos (ou transnacionais)',
        'Ação Controlada (Flagrante Prorrogado/Diferido): Na Lei 12.850/13 exige PRÉVIA COMUNICAÇÃO ao juiz (não autorização prévia!); na Lei de Drogas exige AUTORIZAÇÃO JUDICIAL prévia + oitiva do MP',
        'Colaboração Premiada: Juiz NÃO participa das negociações; homologação analisa regularidade, legalidade e voluntariedade; sentença condenatória NÃO pode se basear apenas na palavra do delator (regra de corroboração)',
        'Lavagem de Dinheiro (Lei 9.613/98 — 3ª Geração): Qualquer infração penal antecedente (inclusive contravenção penal como jogo do bicho!); 3 fases = Colocação (Placement), Ocultação/Dissimulação (Layering) e Integração (Integration)',
      ],
      resumoDoutrinario:
        'Na PF e PCMA, a comparação entre Ação Controlada na Lei 12.850/13 (prévia comunicação ao juiz) e na Lei de Drogas 11.343/06 (prévia autorização judicial) é muito cobrada. Já na Lavagem de Capitais (Lei 9.613/98 com redação da Lei 12.683/12), aboliu-se o rol taxativo de crimes antecedentes (3ª geração): qualquer crime OU contravenção penal pode gerar ativos laváveis, e o processo de lavagem independe do julgamento ou condenação prévia pela infração antecedente (autonomia processual), exigindo-se apenas indícios suficientes da materialidade do delito prévio.',
      armadilhaBanca:
        'Afirmar que a ORCRIM exige 3 pessoas (são 4 ou mais! 3 pessoas é Associação Criminosa do Art. 288 CP) ou que contravenção penal não pode ser infração antecedente da lavagem de dinheiro.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'leg-interceptacao-9296-tortura-9455',
      titulo: 'Interceptação Telefônica (Lei 9.296/96), Captação Ambiental & Lei de Tortura (Lei 9.455/97)',
      subtitulo: 'Requisitos Cumulativos, Prazo de 15+15 Dias, Crime Próprio vs Comum na Tortura e Efeitos da Condenação',
      artigosOuFundamentos: [
        'Lei 9.296/96 (Art. 2º): VEDADA interceptação quando não houver indícios razoáveis de autoria, quando a prova puder ser feita por outros meios (subsidiariedade) ou quando o fato for punido no máximo com DETENÇÃO (só cabe para RECLUSÃO!)',
        'Prazo da Interceptação (Art. 5º): Não poderá exceder 15 dias, renovável por igual tempo uma vez comprovada a indispensabilidade (STF/STJ admitem múltiplas renovações motivadas)',
        'Captação Ambiental (Art. 8º-A — Pacote Anticrime): Pena máxima > 4 anos, autorização judicial, prazo 15d renovável; captação por UM DOS INTERLOCUTORES em matéria de defesa é lícita',
        'Lei de Tortura (9.455/97): Crime COMUM em regra (qualquer pessoa pode praticar; agente público é causa de aumento de 1/6 a 1/3!), equiparado a hediondo, efeitos automáticos da condenação = perda do cargo e interdição pelo DOBRO da pena',
      ],
      resumoDoutrinario:
        'Duas grandes diferenças derrubam candidatos: (1) A Tortura no Brasil (Lei 9.455/97) NÃO exige a condição de agente público (diferente da Convenção da ONU), sendo crime comum — salvo na modalidade tortura-castigo (exige guarda, poder ou autoridade) e tortura por omissão (dever de evitar/apurar); ademais, a perda do cargo público na tortura é EFEITO AUTOMÁTICO da condenação (dispensa motivação específica na sentença, ao contrário do Art. 92 do CP e da Lei de Abuso de Autoridade!). (2) Na Lei 9.296/96, só cabe interceptação telefônica para crimes punidos com RECLUSÃO (embora crimes conexos de detenção possam ser descobertos por encontro fortuito — serendipidade).',
      armadilhaBanca:
        'Afirmar que tortura é crime próprio de servidor público ou que a perda do cargo público na tortura exige motivação específica como na Lei de Abuso de Autoridade (na Tortura é automática!).',
      questoesRelacionadasIds: [],
    },
  ],

  'direitos-humanos-completo': [
    {
      id: 'dh-teoria-geracoes-cadh',
      titulo: 'Teoria Geral dos Direitos Humanos, Dimensões/Gerações & Pacto de San José da Costa Rica (CADH)',
      subtitulo: 'Características, Status Supralegal (STF), Controle de Convencionalidade e Audiência de Custódia',
      artigosOuFundamentos: [
        'Características: Universalidade, Indivisibilidade, Interdependência, Inalienabilidade, Imprescritibilidade, Irrenunciabilidade e Historicidade (proibição do retrocesso)',
        'Dimensões: 1ª (Liberdade — civis e políticos), 2ª (Igualdade — sociais, econômicos e culturais), 3ª (Fraternidade — difusos, meio ambiente, paz)',
        'Hierarquia no Brasil (STF RE 466.343): Tratados de DH aprovados por rito de EC (Art. 5º §3º — 2 turnos, 3/5) = Equivalentes à Emenda Constitucional; demais tratados de DH (como o Pacto de San José) = Status SUPRALEGAL (acima das leis, abaixo da CF)',
        'Pacto de San José (CADH — Dec. 678/92): Proíbe prisão civil por dívida salvo pensão alimentícia (inviabilizou prisão do depositário infiel — SV 25 STF) e fundamenta a Audiência de Custódia em 24h',
      ],
      resumoDoutrinario:
        'O Sistema Interamericano de Direitos Humanos possui dois órgãos principais: a Comissão Interamericana de Direitos Humanos (órgão quasi-judicial que recebe petições de indivíduos e faz recomendações) e a Corte Interamericana de Direitos Humanos (órgão jurisdicional sediado em San José, cujas sentenças são vinculantes e definitivas — apenas Estados-partes e a Comissão podem submeter casos à Corte, NUNCA indivíduos diretamente!). O Controle de Convencionalidade verifica a compatibilidade das leis internas com os tratados de direitos humanos ratificados pelo Brasil.',
      armadilhaBanca:
        'Afirmar que qualquer cidadão pode ajuizar ação diretamente na Corte Interamericana de Direitos Humanos (ERRADO: o indivíduo peticiona à COMISSÃO!) ou que o Pacto de San José tem status de Emenda Constitucional (é SUPRALEGAL!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'dh-regras-mandela-bangkok-uso-forca',
      titulo: 'Regras de Mandela (ONU), Regras de Bangkok & Uso Progressivo da Força (Lei nº 13.060/2014)',
      subtitulo: 'Proteção a Pessoas Privadas de Liberdade, Mulheres Encarceradas e Princípios do Uso Diferenciado da Força',
      artigosOuFundamentos: [
        'Regras de Mandela (ONU 2015): Proibição absoluta de tortura; vedação de isolamento prolongado (>15 dias consecutivos) ou indefinido; separação entre presos provisórios e condenados, homens e mulheres, jovens e adultos',
        'Regras de Bangkok (ONU 2010): Diretrizes específicas para mulheres presas — vedação de algemas durante trabalho de parto e pós-parto imediato (incorporada ao Art. 292 parágrafo único do CPP!)',
        'Lei nº 13.060/2014 (Uso de Instrumentos de Menor Potencial Ofensivo — IMPO): Princípios da Legalidade, Necessidade, Razoabilidade e Proporcionalidade; não é legítimo atirar em pessoa em fuga desarmada ou que não represente risco imediato, nem em veículo que desrespeite bloqueio, salvo se o ato trouxer risco de morte ou lesão',
        'Princípios Básicos da ONU (1990): Arma de fogo é medida EXTREMA, apenas em legítima defesa ou defesa de outrem contra ameaça iminente de morte ou ferimento grave',
      ],
      resumoDoutrinario:
        'Essencial para Polícia Penal, PCMA, PMMA, PF e GMI: a Lei 13.060/2014 proíbe expressamente o uso de arma de fogo contra pessoa em fuga que esteja desarmada ou não represente risco imediato de morte ou lesão aos agentes ou a terceiros, bem como contra veículo que simplesmente fure bloqueio policial (salvo se houver risco real à vida/integridade). Nas Regras de Mandela (revisão 2015 das Regras Mínimas da ONU), o isolamento solitário prolongado (mais de 15 dias seguidos) equipara-se a tratamento cruel/desumano e é vedado para gestantes, lactantes e pessoas com deficiência mental.',
      armadilhaBanca:
        'Dizer que a Lei 13.060/2014 autoriza atirar no veículo que fura a blitz sem oferecer risco de morte ou lesão. O art. 2º, parágrafo único, II, diz que não é legítimo.',
      questoesRelacionadasIds: [],
    },
  ],

  'ctb-legislacao-transito': [
    {
      id: 'ctb-snt-competencias-detalhadas',
      titulo: 'Sistema Nacional de Trânsito (SNT) & Competências dos Órgãos (Arts. 5º a 25 CTB)',
      subtitulo: 'Órgãos Normativos (CONTRAN/CETRAN/CONTRANDIFE) x Executivos (SENATRAN/DETRAN/Município) x Rodoviários (PRF/PM)',
      artigosOuFundamentos: [
        'CONTRAN: Coordenador do SNT e órgão máximo NORMATIVO e consultivo da União (define resoluções, modelos de CNH/CRLV, câmaras temáticas)',
        'Órgãos Executivos de Trânsito dos Municípios (Art. 24 — após Lei 14.599/23): Fiscalizar e autuar as infrações do CTB, exceto as reservadas ao Estado (art. 22, § 2º). Estacionamento, parada e velocidade são só do Município (art. 24, § 4º)',
        'DETRAN (Art. 22 — Órgão Executivo Estadual): Registrar, emplacar, licenciar veículos, expedir CNH/ACC/PPD, aplicar penalidades de suspensão/cassação do direito de dirigir',
        'PRF (Art. 20 — Rodovias e Estradas Federais) x PM (Art. 23, III — policiamento ostensivo de trânsito mediante CONVÊNIO como agente do órgão competente)',
      ],
      resumoDoutrinario:
        'A Lei 14.599/2023 promoveu a maior reforma de competências do CTB nos últimos anos, ampliando o rol de infrações concorrentes entre Estados (DETRAN/PM) e Municípios — hoje o Município pode fiscalizar, além de circulação/estacionamento/parada, também infrações ligadas a documentos, habilitação, equipamentos obrigatórios e alcoolemia, conforme partilha atualizada dos Arts. 22 e 24 do CTB. Lembre-se sempre: JARI (Junta Administrativa de Recursos de Infrações) é órgão colegiado de 1ª instância recursal, e CETRAN/CONTRANDIFE é 2ª instância.',
      armadilhaBanca:
        'Afirmar que a Polícia Militar detém competência originária e independente para aplicar penalidades de multa sem convênio, ou que a JARI é órgão normativo (JARI é órgão julgador de recursos!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'ctb-normas-circulacao-preferencia',
      titulo: 'Normas Gerais de Circulação e Conduta (Arts. 26 a 67 do CTB)',
      subtitulo: 'Regras de Preferência em Cruzamentos/Rotatórias, Ultrapassagem, Conversões, Luzes e Velocidades (Art. 61)',
      artigosOuFundamentos: [
        'Art. 29, III (Preferência em cruzamento NÃO sinalizado): 1º quem circula por RODOVIA; 2º quem circula por ROTATÓRIA; 3º nos demais casos, quem vier pela DIREITA do condutor',
        'Art. 29, VII (Veículos de Emergência — Polícia, Bombeiros, Ambulância): Prioridade de trânsito e livre circulação/estacionamento/parada quando em serviço de urgência, de policiamento ostensivo ou de preservação da ordem pública, com dispositivo sonoro + iluminação intermitente acionados (para estacionar, basta a luz). A preferência no cruzamento exige velocidade reduzida e os devidos cuidados',
        'Art. 40 (Farol baixo durante o dia — Lei 14.071/20): Obrigatório em rodovias de PISTA SIMPLES fora de perímetro urbano para veículos sem DRL (Luz de Rodagem Diurna), em túneis e sob chuva/neblina/cerração',
        'Art. 61 (Velocidades máximas sem sinalização): Urbanas = Trânsito Rápido 80, Arterial 60, Coletora 40, Local 30 km/h | Rurais = Pista Dupla (110 leves / 90 demais), Pista Simples (100 leves / 90 demais), Estrada não pavimentada (60 km/h todos)',
      ],
      resumoDoutrinario:
        'As velocidades do Art. 61 (80-60-40-30 urbanas; 110/100/90/60 rurais) e a velocidade mínima (metade da máxima — Art. 62) geram centenas de questões em DETRANs e Agente de Trânsito. Atenção à atualização da Lei 14.071/20 no Art. 40: em rodovias de PISTA DUPLA, não é mais obrigatório ligar o farol baixo durante o dia (só em pista simples fora do perímetro urbano se o veículo não tiver DRL!). Em conversões à esquerda em rodovias sem local apropriado, o condutor deve aguardar no ACOSTAMENTO à direita (Art. 37).',
      armadilhaBanca:
        'Afirmar que farol baixo diurno ainda é obrigatório em rodovias de pista dupla ou que veículos de emergência podem cruzar sinal vermelho em alta velocidade sem cautela.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'ctb-processo-administrativo-918',
      titulo: 'Processo Administrativo de Trânsito: AIT, Notificações, Defesa, JARI & SNE (Res. CONTRAN 918/22)',
      subtitulo: 'Prazos Decadenciais (30/180/360 Dias), FICI (30 Dias), Desconto SNE (40%) e Efeito Suspensivo',
      artigosOuFundamentos: [
        'Art. 281, § 1º, II CTB: Auto de Infração será ARQUIVADO se a Notificação da Autuação (NA) não for expedida no prazo máximo de 30 dias',
        'Art. 282, § 6º (Lei 14.229/21): Prazo para expedir Notificação da Penalidade (NP) = 180 dias (se não houve defesa prévia) ou 360 dias (se houve defesa prévia tempestiva), sob pena de decadência!',
        'Art. 257, §7º (FICI — Indicação de Real Infrator): Prazo de 30 dias (ampliado pela Lei 14.071/20; antes eram 15 dias!) contados da notificação da autuação',
        'Art. 284, §1º (SNE — Sistema de Notificação Eletrônica): Desconto de 40% se o infrator reconhecer o cometimento da infração e renunciar à defesa/recurso até o vencimento (sem SNE, desconto padrão é 20%)',
      ],
      resumoDoutrinario:
        'O Processo Administrativo de Trânsito (Arts. 280 a 290 CTB + Res. CONTRAN 918/22) divide-se em duas fases: (1) Autuação → expedição da NA em até 30 dias → Defesa Prévia e indicação de condutor (FICI) em prazo mínimo de 30 dias; (2) Penalidade → expedição da NP em 180d (sem defesa) ou 360d (com defesa) → Recurso em 1ª instância à JARI (prazo não inferior a 30 dias) → Recurso em 2ª instância ao CETRAN/CONTRANDIFE/Colegiado Especial em 30 dias. O recurso à JARI não exige depósito prévio do valor da multa (Súmula Vinculante 21 STF).',
      armadilhaBanca:
        'Cobrar o prazo antigo de 15 dias para indicação do real infrator (hoje são 30 dias!) ou confundir o prazo de 30 dias de EXPEDIÇÃO da NA com o prazo de RECEBIMENTO pelo proprietário (Súmula 312 STJ exige dupla notificação, mas o prazo de 30 dias do Art. 281 é de expedição!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'ctb-crimes-transito-302-312b',
      titulo: 'Crimes de Trânsito em Espécie (Arts. 291 a 312-B do CTB)',
      subtitulo: 'Homicídio/Lesão Culposa Qualificada por Embriaguez (Art. 302 §3º), Art. 306, Art. 305 (STF) e Art. 312-B',
      artigosOuFundamentos: [
        'Art. 302, §3º CTB (Homicídio Culposo sob Álcool/Droga): Reclusão de 5 a 8 anos + proibição/suspensão de dirigir — VEDADA substituição por restritiva de direitos (Art. 312-B CTB!)',
        'Art. 306 CTB (Embriaguez ao Volante — Crime de Perigo Abstrato): Concentração ≥ 6 dg/L de sangue OU ≥ 0,3 mg/L de ar alveolar (0,34 mg/L na medição bruta descontado erro máximo de 0,04 mg/L) OU sinais de alteração psicomotora',
        'Art. 305 CTB (Fuga do local do sinistro): STF (Tema 907) declarou CONSTITUCIONAL o tipo penal — não viola o direito de não autoincriminação',
        'Art. 291, §1º CTB: Aplica-se composição civil, transação penal e representação à lesão corporal culposa (Art. 303), EXCETO se embriaguez, racha ou velocidade >50 km/h acima da máxima',
      ],
      resumoDoutrinario:
        'Os crimes de trânsito (Arts. 302 a 312-A) possuem regras especiais importantíssimas: o Art. 306 (embriaguez ao volante) é crime de perigo abstrato e de prova vinculada flexível (bafômetro, exame de sangue, vídeo, testemunhas ou termo de constatação de sinais). O Art. 312-B (incluído pela Lei 14.071/20) proibiu a substituição da pena privativa de liberdade por restritiva de direitos nos crimes de homicídio culposo (Art. 302 §3º) e lesão corporal culposa grave/gravíssima (Art. 303 §2º) praticados sob efeito de álcool ou substância psicoativa.',
      armadilhaBanca:
        'Afirmar que o Art. 305 (fuga do local) é inconstitucional ou que o Art. 306 exige prova exclusivamente pelo teste do etilômetro.',
      questoesRelacionadasIds: [],
    },
  ],

  'contran-mbft': [
    {
      id: 'contran-sinalizacao-viaria-973',
      titulo: 'Sinalização Viária Completa (Res. CONTRAN nº 973/2022 — Volumes I a IX)',
      subtitulo: 'Ordem de Prevalência (Art. 89 CTB), Placas R/A/I, Marcas Longitudinais Amarelas x Brancas e Gestos',
      artigosOuFundamentos: [
        'Art. 89 CTB (Hierarquia da Sinalização): 1º Ordens do Agente de Trânsito > 2º Indicações do Semáforo > 3º Demais sinais (placas/marcas) > 4º Normas gerais do CTB',
        'Sinalização Vertical: Regulamentação (vermelha/circular, salvo R-1 Parada Obrigatória octogonal e R-2 Dê a Preferência triangular — desrespeito é infração!), Advertência (amarela/losango — caráter de alerta), Indicação (verde/azul/marrom/branca)',
        'Sinalização Horizontal: Cor AMARELA divide fluxos OPOSTOS (e proíbe estacionamento/parada); Cor BRANCA divide fluxos de MESMO SENTIDO (e faixas de pedestres/retenção)',
        'Silvos do Agente: 1 silvo breve = SIGA; 2 silvos breves = PARE; 1 silvo longo = DIMINUA A MARCHA',
      ],
      resumoDoutrinario:
        'A Resolução CONTRAN nº 973/2022 consolidou todo o Manual Brasileiro de Sinalização de Trânsito (MBST). Memorize as exceções geométricas das placas de Regulamentação: R-1 (PARE) é octogonal e R-2 (Dê a Preferência) é triangular com vértice para baixo; todas as demais são circulares (ou retangulares com informações complementares). Nas linhas divisórias de fluxo, linha CONTÍNUA proíbe ultrapassagem/transposição; linha SECCIONADA (tracejada) permite; linha DUPLA mista permite a transposição apenas para o lado em que está seccionada.',
      armadilhaBanca:
        'Inverter os silvos (dizer que 1 silvo longo é PARE — errado, é DIMINUA A MARCHA; PARE são 2 silvos breves!) ou afirmar que linha branca divide fluxos de sentidos opostos.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'contran-equipamentos-peso-dimensoes',
      titulo: 'Equipamentos Obrigatórios, Transporte de Crianças (Res. 819) & Dimensões/Pesos (Res. 882)',
      subtitulo: 'Dispositivos de Retenção Infantil (10 anos / 1,45m), Cinto, Capacete, Limites PBT e AET',
      artigosOuFundamentos: [
        'Art. 64 CTB + Res. 819/21: Crianças com idade INFERIOR a 10 anos que NÃO tenham atingido 1,45m de altura devem ser transportadas no banco traseiro com dispositivo de retenção adequado (bebê conforto até 1a; cadeirinha 1–4a; assento de elevação 4–7,5a; cinto traseiro 7,5–10a)',
        'Art. 244, V CTB (Lei 14.071/20): Idade mínima para transporte de criança em motocicleta passou de 7 para 10 ANOS completos',
        'Res. CONTRAN 882/21 (Dimensões máximas sem AET): Largura máxima = 2,60m; Altura máxima = 4,40m; Comprimento veículo simples = 14,00m; PBT máximo sem AET varia conforme eixos (até 57t/74t com AET)',
        'Extintor de Incêndio (Res. 919/22): Facultativo para carros de passeio/utilitários; OBRIGATÓRIO para caminhões, caminhão-trator, micro-ônibus, ônibus e veículos de transporte de inflamáveis',
      ],
      resumoDoutrinario:
        'Dois pontos atualizados pela Lei 14.071/20 caem incessantemente em DETRANs e Agente de Trânsito: (1) o critério duplo para o banco dianteiro de crianças (idade de 10 anos OU estatura de 1,45m — se atingir 1,45m antes dos 10 anos já pode usar apenas o cinto); (2) a idade mínima na garupa de motocicleta subiu para 10 anos completos (infração gravíssima + suspensão direta do direito de dirigir + retenção do veículo). Nas dimensões veiculares (Res. 882/21), memorize 2,60m de largura e 4,40m de altura.',
      armadilhaBanca:
        'Cobrar a idade antiga de 7 anos para criança em motocicleta ou dizer que extintor de incêndio continua obrigatório em automóveis de passeio particulares.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'contran-primeiros-socorros-mecanica',
      titulo: 'Primeiros Socorros no Trânsito (Protocolo XABCDE) & Noções de Mecânica Básica',
      subtitulo: 'Sinalização de Sinistro, Hemorragia Exsanguinante, Vítima de Moto e Sistemas do Veículo',
      artigosOuFundamentos: [
        'Protocolo XABCDE do Trauma (PHTLS): X = Controle de Hemorragia Exsanguinante; A = Vias Aéreas + Controle Cervical; B = Respiração (Breathing); C = Circulação; D = Déficit Neurológico; E = Exposição/Ambiente',
        'Proibições absolutas ao leigo/agente: NUNCA retirar capacete de motociclista (salvo parada respiratória com técnica), NUNCA dar líquidos/alimentos, NUNCA movimentar a vítima (salvo risco iminente de incêndio/explosão), NUNCA fazer torniquete improvisado sem risco vital extremo',
        'Sinalização de Emergência (Regra dos passos largos): Velocidade da via em km/h = distância em passos (pista seca, dia); DOBRAR a distância à noite, sob chuva ou neblina; se houver curva, reiniciar a contagem após a curva',
        'Mecânica Básica: Sistema de Arrefecimento (radiador/bomba d’água/válvula termostática), Lubrificação (reduz atrito e auxilia resfriamento), Freio ABS (evita travamento das rodas mantendo dirigibilidade)',
      ],
      resumoDoutrinario:
        'O socorro no sinistro de trânsito segue 3 regras de ouro: (1) Sinalizar o local e garantir a própria segurança (evitar novo atropelamento); (2) Acionar o resgate especializado (SAMU 192 / Bombeiros 193 / PRF 191 / PM 190) informando local exato, número e estado das vítimas; (3) Proteger a vítima mantendo vias aéreas desobstruídas, controlando sangramentos intensos por compressão direta com pano limpo e prevenindo hipotermia sem remover capacete ou objetos encravados.',
      armadilhaBanca:
        'Afirmar que se deve retirar imediatamente o capacete do motociclista para melhorar a ventilação ou oferecer água com açúcar à vítima consciente em estado de choque.',
      questoesRelacionadasIds: [],
    },
  ],

  'execucao-penal': [
    {
      id: 'lep-assistencias-trabalho-remicao',
      titulo: 'Assistências ao Preso (Arts. 10–27), Trabalho & Remição Completa (Arts. 126–130 LEP)',
      subtitulo: '6 Assistências Obrigatórias, Trabalho Interno/Externo, Remição 3:1 / 12h:1 / +1/3 e Leitura (CNJ 391)',
      artigosOuFundamentos: [
        'Art. 11 LEP (6 Assistências — M-S-J-E-S-R): Material, à Saúde, Jurídica, Educacional, Social e Religiosa (extensíveis ao egresso no que couber; egresso = liberado definitivo por 1 ano ou em livramento condicional)',
        'Trabalho do Condenado (Art. 28–37 LEP): Obrigatório para o condenado definitivo (dever social; recusa = falta grave Art. 50 VI) e FACULTATIVO para o preso provisório e preso político; NÃO sujeito à CLT; remuneração mínima = 3/4 do salário mínimo',
        'Remição (Art. 126 LEP): 1 dia de pena a cada 3 dias de trabalho OU a cada 12 horas de estudo (divididas em no mínimo 3 dias); acréscimo de 1/3 no tempo remido por estudo em caso de conclusão de ensino fundamental, médio ou superior; cumulação permitida',
        'Art. 127 LEP + SV 9 STF: Falta grave autoriza revogação de ATÉ 1/3 do tempo remido, recomeçando a contagem a partir da data da infração (não existe direito adquirido aos dias remidos)',
      ],
      resumoDoutrinario:
        'A remição de pena é o assunto mais calculado em provas de Polícia Penal. Além do trabalho (3:1) e do estudo (12h em ≥3 dias = 1 dia, com bônus de +1/3 na conclusão de ciclo escolar — ou aprovação no ENEM/ENCCEJA), a Resolução CNJ nº 391/2021 regulamentou a remição pela leitura (4 dias de pena por obra lida e resenhada, até 12 obras/ano = máximo 48 dias/ano). Em caso de acidente de trabalho que impossibilite prosseguir trabalhando/estudando, o preso continua beneficiando-se da remição (Art. 126, §4º).',
      armadilhaBanca:
        'Afirmar que o trabalho do preso é regido pela CLT ou remunerado com no mínimo 1 salário mínimo integral (é no mínimo 3/4 do SM!), ou que o preso provisório é obrigado a trabalhar.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'lep-faltas-graves-rdd-sancoes',
      titulo: 'Disciplina Prisional, Faltas Graves (Art. 50), Sanções & RDD (Art. 52 LEP)',
      subtitulo: 'Competência do Diretor vs Juiz, Limites de Isolamento (30 Dias), RDD de 2 Anos e Súmulas do STJ',
      artigosOuFundamentos: [
        'Art. 50 LEP (Faltas Graves — rol taxativo em lei federal): Incitar/participar de movimento de subversão, fugir, possuir instrumento capaz de ofender integridade, provocar acidente de trabalho, descumprir condições do regime aberto, inobservar deveres do Art. 39 II/V, possuir celular/rádio (inc. VII), recusar a identificação do perfil genético (inc. VIII) e aproximar-se da casa ou do trabalho da vítima de violência doméstica, havendo medida protetiva (inc. IX, incluído pela Lei nº 15.410/2026)',
        'Sanções Disciplinares (Art. 53–58): Advertência, repreensão, suspensão/restrição de direitos (até 30d), isolamento na própria cela (até 30d) — aplicadas pelo DIRETOR do presídio; RDD = EXCLUSIVO do JUIZ da execução!',
        'RDD Pós-Pacote Anticrime (Art. 52): Duração até 2 ANOS (sem prejuízo de repetição por nova falta/liderança de ORCRIM), cela individual, visitas quinzenais (2 pessoas, 2h, por parlatório/vidro, sem contato físico), banho de sol de 2h em grupos de até 4 presos, fiscalização de correspondência',
        'Súmulas STJ: Súm. 533 (PAD obrigatório com defesa técnica para reconhecer falta grave), Súm. 534 (falta grave interrompe prazo de progressão, mas NÃO interrompe livramento condicional — Súm. 441 — nem comutação/indulto — Súm. 535)',
      ],
      resumoDoutrinario:
        'Faltas leves e médias são definidas em legislação local (estadual), mas FALTAS GRAVES só podem ser previstas em LEI FEDERAL (LEP). O diretor do estabelecimento pode determinar isolamento preventivo por até 10 dias (descontados da sanção final), mas a inclusão no RDD (Regime Disciplinar Diferenciado) exige sempre decisão fundamentada do JUIZ da execução após oitiva do MP e da defesa. Decore o trio de Súmulas do STJ: falta grave interrompe progressão (Súm. 534), mas NÃO interrompe livramento condicional (Súm. 441) nem indulto/comutação (Súm. 535).',
      armadilhaBanca:
        'Afirmar que o Diretor do presídio pode decretar RDD (só o Juiz!) ou que o RDD ainda tem prazo máximo de 360 dias (o Pacote Anticrime elevou para 2 ANOS!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'lep-orgaos-execucao-incidentes',
      titulo: 'Órgãos da Execução Penal (Art. 61 LEP), Saída Temporária (Lei 14.843/24) & Incidentes',
      subtitulo: '8 Órgãos da LEP, Novo Regime da Saída Temporária, Exame Criminológico e Agravo em Execução (5 Dias)',
      artigosOuFundamentos: [
        'Art. 61 LEP (Órgãos da Execução): Conselho Nacional de Política Criminal e Penitenciária (CNPCP), Juízo da Execução, Ministério Público, Conselho Penitenciário, Departamentos Penitenciários, Patronato, Conselho da Comunidade e Defensoria Pública',
        'Lei nº 14.843/2024 (Saída Temporária — Art. 122 LEP): Revogou as saídas para visita à família/atividades sociais; restringiu a saída temporária no semiaberto EXCLUSIVAMENTE para frequência a curso supletivo profissionalizante, ensino médio ou superior',
        'Lei nº 14.843/2024 (Exame Criminológico — Art. 112 §1º): Passou a exigir exame criminológico para progressão de regime (STJ/STF aplicam irretroatividade para fatos anteriores à lei por ser novatio legis in pejus)',
        'Art. 197 LEP + Súmula 700 STF: Das decisões do Juízo da Execução cabe AGRAVO EM EXECUÇÃO no prazo de 5 DIAS (sem efeito suspensivo em regra)',
      ],
      resumoDoutrinario:
        'Não confunda Permissão de Saída (Art. 120 — concedida pelo DIRETOR do presídio, COM escolta, para regime fechado, semiaberto e preso provisório, em caso de falecimento/doença grave de parente ou tratamento médico) com Saída Temporária (Art. 122 — concedida pelo JUIZ, SEM vigilância direta, restrita ao semiaberto e agora limitada pela Lei 14.843/24 exclusivamente à frequência em cursos educacionais/profissionalizantes, vedada em crimes hediondos ou com violência/grave ameaça).',
      armadilhaBanca:
        'Confundir Permissão de Saída (Diretor, com escolta, inclusive fechado/provisório) com Saída Temporária (Juiz, sem escolta, só semiaberto para estudo pós-Lei 14.843/24).',
      questoesRelacionadasIds: [],
    },
  ],

  'direito-militar': [
    {
      id: 'mil-crimes-autoridade-disciplina-servico',
      titulo: 'Crimes Militares em Espécie: Autoridade, Disciplina e Serviço Militar (CPM)',
      subtitulo: 'Motim x Revolta (Armados), Insubordinação, Deserção (8 Dias), Abandono de Posto e Embriaguez em Serviço',
      artigosOuFundamentos: [
        'Motim (Art. 149 CPM — reunião de militares desarmados agindo contra ordem/superior) x Revolta (Art. 149 parágrafo único — os agentes estavam ARMADOS!)',
        'Insubmissão (Art. 183 — civil convocado que deixa de apresentar-se à incorporação; crime que só o convocado pratica, antes de ser incorporado) x Deserção (Art. 187 — militar que se ausenta sem licença por MAIS DE 8 DIAS)',
        'Abandono de Posto (Art. 195 CPM): Crime propriamente militar, formal/de perigo abstrato — consuma-se no instante em que o militar deixa o posto sem ordem superior',
        'Dormir em Serviço (Art. 203 CPM) e Embriaguez em Serviço (Art. 202 CPM): Crimes propriamente militares contra o serviço',
      ],
      resumoDoutrinario:
        'No Código Penal Militar, a diferença entre Motim e Revolta é objetiva: havendo uso ou porte de armas pelos amotinados, qualifica-se como REVOLTA. Na Deserção (Art. 187), os 8 dias de graça contam-se a partir da zero hora do dia seguinte à verificação da ausência (art. 451, § 1º, do CPPM), consumando-se no 9º dia; é crime permanente e propriamente militar (só militar da ativa comete). Já o desacato a superior (Art. 298) e o desrespeito a superior (Art. 160) exigem a presença de outro militar (no Art. 160) ou ofensa à dignidade/decoro funcional.',
      armadilhaBanca:
        'Dizer que a deserção consuma-se no 8º dia de ausência (ERRADO: o Art. 187 exige MAIS de 8 dias → consuma-se no 9º dia!) ou confundir deserção (quem já é militar) com insubmissão (o convocado que não se apresenta, art. 183).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'mil-ipm-prisao-menagem-cppm',
      titulo: 'Inquérito Policial Militar (IPM), Prisão em Flagrante & Menagem no CPPM',
      subtitulo: 'Prazos do IPM (20d Preso / 40d+20d Solto), Encarregado Oficial, Prisão Disciplinar vs Processual',
      artigosOuFundamentos: [
        'Art. 20 CPPM (Prazos do IPM): 20 DIAS se o indiciado estiver PRESO (improrrogáveis!) | 40 DIAS se estiver SOLTO, prorrogáveis por mais 20 dias pela autoridade militar superior',
        'Art. 7º/15 CPPM: O Encarregado do IPM deve ser OFICIAL de posto SUPERIOR (ou mais antigo no mesmo posto) ao do indiciado; se surgir indiciado mais antigo durante o IPM, o encarregado delega/remete para substituição',
        'Art. 243–253 CPPM (Prisão em Flagrante): Qualquer pessoa PODE e militares DEVEM prender quem esteja em flagrante de crime militar; a prisão é comunicada ao juiz, com audiência de custódia',
        'Menagem (Art. 263 CPPM): Medida cautelar restritiva (cumprida em casa, quartel ou cidade) para crimes cuja pena máxima não exceda 4 anos; tempo cumprido em quartel/prisão é computado na pena (detração), mas em residência não se computa (Art. 268)',
      ],
      resumoDoutrinario:
        'Os prazos do IPM no CPPM são cobrados de forma direta: 20 dias (preso — improrrogável) e 40 dias + 20 de prorrogação (solto). O IPM tem natureza inquisitorial e dispensável (Art. 28 CPPM) quando o MP Militar já dispõe de elementos suficientes. Diferente do CPP comum, o CPPM prevê a figura do Escrivão do IPM (designado pelo encarregado: 2º ou 1º Tenente se indiciado for oficial; sargento/subtenente nos demais casos).',
      armadilhaBanca:
        'Trocar o prazo do IPM (20d preso / 40+20d solto) pelo prazo do IP comum do CPP (10d preso / 30d solto) ou afirmar que o prazo de 20 dias com indiciado preso pode ser prorrogado por mais 20 dias.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'mil-estatuto-pmma-rdpm',
      titulo: 'Estatuto da PMMA (Lei nº 6.513/1995), Hierarquia, Promoções & RDPM',
      subtitulo: 'Círculos Hierárquicos (Oficiais x Praças), Agregação, Reserva/Reforma e Sanções Disciplinares',
      artigosOuFundamentos: [
        'Lei Estadual nº 6.513/1995 (Estatuto PMMA): Polícia Militar é força auxiliar e reserva do Exército, baseada na HIERARQUIA e DISCIPLINA, subordinada ao Governador do Estado',
        'Posto é o grau hierárquico do OFICIAL, conferido por decreto do Governador e confirmado em Carta Patente; graduação é o grau da PRAÇA, conferido por ato do Comandante-Geral (art. 19)',
        'Agregação: Situação transitória na qual o PM da ativa deixa de ocupar vaga na escala hierárquica (ex.: licença médica >1 ano, exercício de cargo civil temporário não eletivo, aguardando transferência para reserva)',
        'Reforma é a dispensa definitiva do serviço ativo; na reserva remunerada, o militar ainda pode ser convocado (arts. 2º, 122 e 125)',
      ],
      resumoDoutrinario:
        'No Estatuto dos Policiais Militares do Maranhão (Lei 6.513/95), domine a distinção exata entre Posto (Oficial — Coronel, Tenente-Coronel, Major, Capitão, 1º Tenente, 2º Tenente) e Graduação (Praça — Subtenente, 1º, 2º e 3º Sargento, Cabo, Soldado). Aspirante-a-Oficial e Cadete (Aluno-Oficial) são Praças Especiais! A precedência entre militares de mesmo grau define-se pela antiguidade, salvo precedência funcional prevista em lei (art. 20, II). Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
      armadilhaBanca:
        'Afirmar que "Sargento possui posto" (ERRADO: Praça possui GRADUAÇÃO; Oficial possui POSTO!) ou que Aspirante-a-Oficial já é Oficial (é Praça Especial!).',
      questoesRelacionadasIds: [],
    },
  ],

  'historia-geo-imperatriz-ma': [
    {
      id: 'geo-logistica-maranhao-tocantina',
      titulo: 'Geopolítica, Infraestrutura Logística, Biomas & Regiões do Maranhão',
      subtitulo: 'EFC (Carajás), Ferrovia Norte-Sul, Porto do Itaqui, Transição Amazônica-Cerrado-Cocais e Região Tocantina',
      artigosOuFundamentos: [
        '3 Biomas do Maranhão: Amazônia (Oeste/Noroeste — inclui parte da Região Tocantina), Cerrado (Sul/Leste — MATOPIBA) e Caatinga/Zona dos Cocais (transição de babaçuais e carnaubais)',
        'Bacias Hidrográficas do MA: Rio Tocantins (Oeste — banha Imperatriz), Rio Parnaíba (divisa Leste com PI), Rio Itapecuru (abastece São Luís), Rio Mearim, Rio Pindaré e Rio Gurupi (divisa Oeste com PA)',
        'Corredor Logístico: Ferrovia Norte-Sul (pátio multimodal em Porto Franco/Açailândia) + Estrada de Ferro Carajás (EFC) conectando o sul/oeste maranhense ao Porto do Itaqui (São Luís)',
        'Região Metropolitana do Sudoeste Maranhense (RMSM): Criada pela LC Estadual nº 89/2005, tendo Imperatriz como município-polo regional',
      ],
      resumoDoutrinario:
        'A posição geográfica estratégica do Maranhão — ponte entre a Amazônia Legal e o Nordeste — torna a logística e os biomas temas centrais nas provas da PMMA, Polícia Penal MA, PCMA, GMI e SETRAN Imperatriz. Imperatriz lidera a Região Metropolitana do Sudoeste Maranhense (RMSM), servida pela BR-010 (Belém-Brasília), BR-226 e proximidade estratégica da Ferrovia Norte-Sul e da EFC (em Açailândia), consolidando-se como principal entreposto comercial, universitário e de saúde do sul do estado, sul do Pará e norte do Tocantins.',
      armadilhaBanca:
        'Trocar o Rio Itapecuru ou Mearim pelo Rio Tocantins como divisor natural entre Maranhão e Tocantins, ou excluir o Maranhão da Amazônia Legal (a porção oeste do MA integra a Amazônia Legal!).',
      questoesRelacionadasIds: [],
    },
  ],
};
