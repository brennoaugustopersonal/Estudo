import type { CuradoriaTopicoTeoria } from './teoriaCuradoriaTypes';

// Direitos Humanos, Execução Penal, Direito Militar, Estatutos, Guardas Municipais,
// legislação de Imperatriz e Segurança Pública/Criminologia.
export const CURADORIA_DIREITO_B: Record<string, CuradoriaTopicoTeoria> = {
  // ---------------- DIREITOS HUMANOS ----------------
  'tratados-dudh-pacto-san-jose': {
    mnemonicos: [
      {
        sigla: 'ESL',
        significado: 'Emenda constitucional, Supralegal, Lei ordinária',
        aplicacao: 'Hierarquia dos tratados no Brasil: de direitos humanos pelo rito do art. 5º, § 3º = emenda; de direitos humanos sem esse rito = supralegal (STF, RE 466.343); demais tratados = lei ordinária.',
      },
    ],
    dicasProva: [
      'Tratados de direitos humanos aprovados em dois turnos, por 3/5 dos votos, em cada Casa do Congresso equivalem a emendas constitucionais (art. 5º, § 3º); os demais têm status supralegal.',
      'Súmula Vinculante 25: é ilícita a prisão civil do depositário infiel, qualquer que seja a modalidade do depósito — reflexo do art. 7.7 do Pacto de San José.',
      'A DUDH (1948) é resolução da Assembleia Geral da ONU, sem natureza de tratado; o Pacto de San José (1969) foi promulgado no Brasil pelo Decreto 678/1992.',
    ],
  },
  'uso-forca-regras-mandela-vulneraveis': {
    tabelaComparativa: {
      titulo: 'Uso da Força pelos Agentes de Segurança Pública',
      colunas: ['Princípio ou regra', 'Conteúdo', 'Fonte'],
      linhas: [
        ['Legalidade', 'A força só pode ser usada para atingir objetivo legal, por meios legais', 'Lei 13.060/2014, art. 2º, I, e Decreto 12.341/2024, art. 2º, I'],
        ['Necessidade', 'Só quando meios menos gravosos não bastarem para o objetivo legal', 'Lei 13.060/2014, art. 2º, II, e Decreto 12.341/2024, art. 2º, III'],
        ['Proporcionalidade', 'Nível de força compatível com a gravidade da ameaça e com os objetivos legítimos da ação', 'Lei 13.060/2014, art. 2º, III, e Decreto 12.341/2024, art. 2º, IV'],
        ['Precaução', 'Planejar a ação para evitar ou reduzir o uso da força e os danos a qualquer pessoa', 'Decreto 12.341/2024, art. 2º, II'],
        ['Vedações à arma de fogo', 'Não é legítimo disparar contra pessoa em fuga desarmada ou sem risco imediato de morte ou lesão, nem contra veículo que fura bloqueio, salvo se o ato representar risco de morte ou lesão', 'Lei 13.060/2014, art. 2º, parágrafo único'],
        ['Algemas', 'Só em caso de resistência, fundado receio de fuga ou perigo à integridade, com justificativa escrita', 'Súmula Vinculante 11'],
      ],
    },
  },
  'dh-teoria-geracoes-cadh': {
    tabelaComparativa: {
      titulo: 'Dimensões (Gerações) dos Direitos Fundamentais',
      colunas: ['Dimensão', 'Valor central', 'Exemplos'],
      linhas: [
        ['1ª dimensão', 'Liberdade — abstenção do Estado', 'Direitos civis e políticos: vida, liberdade, propriedade, voto'],
        ['2ª dimensão', 'Igualdade — prestações estatais', 'Direitos sociais, econômicos e culturais: saúde, educação, trabalho, previdência'],
        ['3ª dimensão', 'Fraternidade ou solidariedade — titularidade difusa', 'Meio ambiente equilibrado, paz, desenvolvimento, proteção do consumidor'],
        ['4ª dimensão', 'Democracia, informação e pluralismo (Paulo Bonavides); para Bobbio, efeitos da pesquisa genética', 'Direito à democracia e à informação; bioética'],
        ['5ª dimensão', 'Paz (Paulo Bonavides)', 'Direito à paz como direito autônomo'],
      ],
    },
  },
  'dh-regras-mandela-bangkok-uso-forca': {
    tabelaComparativa: {
      titulo: 'Regras da ONU sobre Privação de Liberdade e Uso da Força',
      colunas: ['Instrumento', 'Destinatários', 'Pontos-chave'],
      linhas: [
        ['Regras de Mandela (revisadas em 2015)', 'Pessoas privadas de liberdade', 'Proibição de tortura e de isolamento prolongado (mais de 15 dias consecutivos); separação por categorias; assistência à saúde'],
        ['Regras de Bangkok (2010)', 'Mulheres presas e infratoras', 'Atenção a gestantes, lactantes e mães; preferência por alternativas à prisão; vedação de algemas durante o parto'],
        ['Regras de Tóquio (1990)', 'Medidas não privativas de liberdade', 'Incentivo às alternativas penais'],
        ['Lei 13.060/2014', 'Agentes de segurança pública', 'Prioridade dos instrumentos de menor potencial ofensivo e vedações ao uso de arma de fogo'],
        ['Algemas no parto (Brasil)', 'Mulheres presas', 'Vedadas durante o trabalho de parto e o puerpério imediato (art. 292, parágrafo único, do CPP)'],
      ],
    },
  },

  // ---------------- EXECUÇÃO PENAL ----------------
  'lep-orgaos-classificacao-assistencias': {
    tabelaComparativa: {
      titulo: 'Órgãos da Execução Penal (Art. 61 da LEP)',
      colunas: ['Órgão', 'Função principal', 'Observação'],
      linhas: [
        ['Conselho Nacional de Política Criminal e Penitenciária', 'Propor diretrizes de política criminal e penitenciária', 'Vinculado ao Ministério da Justiça'],
        ['Juízo da Execução', 'Decidir progressão, livramento, remição, unificação de penas e incidentes (art. 66)', 'Competência jurisdicional'],
        ['Ministério Público', 'Fiscalizar a execução e oficiar nos incidentes', '—'],
        ['Conselho Penitenciário', 'Opinar sobre indulto e comutação; inspecionar estabelecimentos', 'Órgão consultivo e fiscalizador'],
        ['Departamentos Penitenciários', 'Supervisionar e coordenar os estabelecimentos', 'Na União, a Secretaria Nacional de Políticas Penais'],
        ['Patronato', 'Assistir albergados e egressos', '—'],
        ['Conselho da Comunidade', 'Visitar estabelecimentos e representar a comunidade', '—'],
        ['Defensoria Pública', 'Velar pela regular execução da pena', 'Incluída pela Lei 12.313/2010'],
      ],
    },
  },
  'lep-faltas-sancoes-rdd': {
    mnemonicos: [
      {
        sigla: 'ARSIR',
        significado: 'Advertência verbal, Repreensão, Suspensão ou restrição de direitos, Isolamento na própria cela, RDD',
        aplicacao: 'As sanções disciplinares do art. 53 da LEP, da mais branda à mais grave. As quatro primeiras são aplicadas pelo diretor; o RDD depende do juiz.',
      },
    ],
    dicasProva: [
      'Advertência, repreensão, suspensão de direitos e isolamento são aplicados pelo diretor do estabelecimento; a inclusão no RDD depende de decisão do juiz, a requerimento do diretor ou de outra autoridade administrativa (art. 54).',
      'RDD (art. 52, com a Lei 13.964/2019): até 2 anos, sem prejuízo de repetição por nova falta grave; cela individual; visitas quinzenais de 2 pessoas por 2 horas; 2 horas diárias de banho de sol.',
      'O diretor pode isolar preventivamente o faltoso por até 10 dias (art. 60); esse tempo é descontado da sanção aplicada.',
    ],
  },
  'lep-progressao-remicao-saida': {
    mnemonicos: [
      {
        sigla: 'TEL',
        significado: 'Trabalho: 3 dias por 1, Estudo: 12 horas por 1 dia, Leitura: 4 dias por obra',
        aplicacao: 'Bases de cálculo da remição: trabalho e estudo pelo art. 126 da LEP; leitura pela Resolução CNJ 391/2021 (até 12 obras por ano).',
      },
    ],
    dicasProva: [
      'Art. 112 na redação de 2026: 1/6 regra geral · 20% reincidente sem violência · 25% primário com violência · 30% reincidente com violência · 70% hediondo primário · 75% hediondo com morte, feminicídio, comando de organização ultraviolenta ou milícia (primário) · 80% reincidente em hediondo · 85% reincidente em hediondo com morte.',
      'Fato anterior a 25/3/2026? Use a tabela antiga dos hediondos (40, 50, 55, 60 e 70%): lei penal mais grave não retroage.',
      'Desde a Lei 14.843/2024, a saída temporária só é permitida para estudo (curso supletivo profissionalizante, ensino médio ou superior); a saída para visitar a família foi extinta, e o exame criminológico passou a ser exigido para a progressão.',
      'Remição por estudo: 1 dia a cada 12 horas de frequência escolar, divididas em no mínimo 3 dias; acréscimo de 1/3 ao concluir o ensino fundamental, médio ou superior.',
    ],
  },
  'policia-penal-ma-federal-mandela': {
    tabelaComparativa: {
      titulo: 'Polícia Penal, Presídios Federais e Normas da ONU',
      colunas: ['Tema', 'Regra', 'Fonte'],
      linhas: [
        ['Polícia Penal', 'Custódia, ordem, disciplina e segurança dos estabelecimentos penais; vinculada ao órgão administrador do sistema penal da União, dos Estados e do DF', 'Art. 144, § 5º-A, da CF (EC 104/2019 e EC 142/2026)'],
        ['Preenchimento dos cargos', 'Concurso público e transformação dos cargos de agentes penitenciários e equivalentes', 'Art. 4º da EC 104/2019'],
        ['Presídios federais', 'Recebem presos de alta periculosidade no interesse da segurança pública ou do próprio preso', 'Lei 11.671/2008: permanência de até 3 anos, renovável (Lei 13.964/2019)'],
        ['Regras de Mandela', 'Padrões mínimos da ONU para o tratamento de presos', 'Proibição de isolamento prolongado (mais de 15 dias consecutivos)'],
        ['Regras de Bangkok', 'Tratamento de mulheres presas', 'Atenção a gestantes, lactantes e mães'],
      ],
    },
  },
  'lep-assistencias-trabalho-remicao': {
    tabelaComparativa: {
      titulo: 'Assistências ao Preso (Art. 11 da LEP) e Trabalho',
      colunas: ['Assistência', 'Conteúdo', 'Observação'],
      linhas: [
        ['Material', 'Alimentação, vestuário e instalações higiênicas', 'Art. 12'],
        ['Saúde', 'Atendimento médico, farmacêutico e odontológico', 'Art. 14'],
        ['Jurídica', 'Para presos e internados sem recursos para advogado', 'Prestada pela Defensoria Pública (art. 16)'],
        ['Educacional', 'Instrução escolar e formação profissional', 'Ensino fundamental obrigatório (art. 18)'],
        ['Social', 'Amparar o preso e prepará-lo para o retorno à liberdade', 'Art. 22'],
        ['Religiosa', 'Liberdade de culto, sem obrigatoriedade de participação', 'Art. 24'],
        ['Trabalho (arts. 28 e 29)', 'Dever e direito do condenado; remuneração de no mínimo 3/4 do salário mínimo', 'Não se sujeita à CLT; o preso provisório não é obrigado a trabalhar'],
      ],
    },
  },
  'lep-faltas-graves-rdd-sancoes': {
    tabelaComparativa: {
      titulo: 'Faltas Graves (Art. 50 da LEP) e Seus Efeitos',
      colunas: ['Falta grave', 'Conteúdo', 'Consequência'],
      linhas: [
        ['Fuga', 'Evadir-se do estabelecimento', 'Regressão de regime (art. 118) e reinício da contagem para progressão (Súmula 534 STJ)'],
        ['Aparelho de comunicação (inciso VII)', 'Ter, usar ou fornecer celular, rádio ou similar', 'Falta grave, ainda que o aparelho não funcione'],
        ['Subversão da ordem (inciso I)', 'Incitar ou participar de movimento para subverter a ordem ou a disciplina', 'Pode fundamentar o pedido de RDD'],
        ['Recusa ao perfil genético (inciso VIII)', 'Recusar a identificação do perfil genético', 'Incluída pela Lei 13.964/2019'],
        ['Efeitos gerais', 'Perda de até 1/3 dos dias remidos (art. 127)', 'Não interrompe o prazo do livramento condicional (Súmula 441 STJ) nem o de indulto e comutação (Súmula 535 STJ)'],
      ],
    },
  },
  'lep-orgaos-execucao-incidentes': {
    tabelaComparativa: {
      titulo: 'Incidentes e Recursos na Execução Penal',
      colunas: ['Instituto', 'Regra', 'Prazo ou requisito'],
      linhas: [
        ['Agravo em execução (art. 197)', 'Recurso contra decisões do juiz da execução, sem efeito suspensivo', '5 dias (Súmula 700 STF)'],
        ['Saída temporária (Lei 14.843/2024)', 'Só para estudo, no regime semiaberto', 'O juiz pode determinar monitoração eletrônica'],
        ['Exame criminológico (art. 112, § 1º)', 'Exigido para a progressão de regime desde a Lei 14.843/2024', 'Somado ao bom comportamento carcerário'],
        ['Livramento condicional (art. 83 do CP)', 'Mais de 1/3 (primário com bons antecedentes), mais de 1/2 (reincidente em crime doloso) ou mais de 2/3 (hediondo, salvo reincidente específico)', 'Vedado em quatro casos do art. 112 da LEP: hediondo com resultado morte (VI, a, e VIII), comando de organização criminosa ultraviolenta (VI, b) e feminicídio (VI, d)'],
      ],
    },
  },

  // ---------------- DIREITO MILITAR ----------------
  'estatuto-pmma-6513': {
    mnemonicos: [
      {
        sigla: 'HD',
        significado: 'Hierarquia, Disciplina',
        aplicacao: 'Bases institucionais das polícias militares e dos corpos de bombeiros (art. 42 da CF). Toda transgressão disciplinar fere um desses dois pilares.',
      },
    ],
    dicasProva: [
      'Posto é o grau hierárquico do oficial, conferido por ato do Governador; graduação é o grau da praça, conferido pelo Comandante-Geral.',
      'Agregação: o militar deixa de ocupar vaga na escala hierárquica do seu quadro, mas continua no serviço ativo; reversão é o retorno ao quadro quando cessa o motivo da agregação.',
      'Militar estadual não pode sindicalizar-se nem fazer greve e, enquanto na ativa, não pode filiar-se a partido político (art. 142, § 3º, IV e V, c/c art. 42, § 1º, da CF).',
    ],
  },
  'cpm-crime-militar-art9': {
    tabelaComparativa: {
      titulo: 'Competência nos Crimes Militares',
      colunas: ['Situação', 'Competência', 'Fundamento'],
      linhas: [
        ['Crime militar praticado por militar estadual', 'Justiça Militar Estadual', 'Art. 125, § 4º, da CF'],
        ['Crime doloso contra a vida de civil praticado por militar estadual', 'Tribunal do Júri', 'Art. 125, § 4º, da CF e art. 9º, § 1º, do CPM'],
        ['Crime doloso contra a vida de civil praticado por militar das Forças Armadas nas hipóteses do art. 9º, § 2º (ex.: missões de GLO)', 'Justiça Militar da União', 'Lei 13.491/2017'],
        ['Civil que pratica crime contra instituição militar estadual', 'Justiça comum — a Justiça Militar Estadual nunca julga civil', 'Súmula 53 STJ'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'PIL',
        significado: 'Próprios, Impróprios, Legislação penal comum',
        aplicacao: 'Origens do crime militar desde a Lei 13.491/2017: próprios (só no CPM), impróprios (no CPM e na lei comum) e crimes da legislação penal comum praticados nas hipóteses do art. 9º, II, do CPM.',
      },
    ],
    dicasProva: [
      'Crime militar próprio só existe no CPM e só pode ser praticado por militar (ex.: deserção); o impróprio tem figura equivalente na legislação comum.',
      'A Justiça Militar Estadual nunca julga civil (Súmula 53 STJ); a Justiça Militar da União pode julgar civis.',
      'Desde a Lei 13.491/2017, crimes previstos na legislação penal comum também são militares quando praticados nas hipóteses do art. 9º, II, do CPM (por exemplo, em serviço).',
    ],
  },
  'cpm-crimes-especie': {
    tabelaComparativa: {
      titulo: 'Crimes contra a Autoridade e a Disciplina Militar',
      colunas: ['Crime', 'Conduta', 'Diferencial'],
      linhas: [
        ['Motim (art. 149 do CPM)', 'Militares reunidos agem contra a ordem recebida, recusam obediência ou ocupam quartel ou instalação', 'Sem armas'],
        ['Revolta (art. 149, parágrafo único)', 'Motim praticado por agentes armados', 'Pena mais grave'],
        ['Recusa de obediência (art. 163)', 'Recusar obedecer a ordem do superior sobre assunto ou matéria de serviço', 'Crime propriamente militar'],
        ['Violência contra superior (art. 157)', 'Praticar violência contra superior hierárquico', 'Pena agravada se resultar lesão ou morte'],
        ['Deserção (art. 187)', 'Ausentar-se sem licença por mais de 8 dias', 'Consuma-se no 9º dia de ausência'],
      ],
    },
  },
  'mil-crimes-autoridade-disciplina-servico': {
    tabelaComparativa: {
      titulo: 'Crimes contra o Serviço e o Dever Militar (CPM)',
      colunas: ['Crime', 'Conduta', 'Pena'],
      linhas: [
        ['Deserção (art. 187)', 'Ausentar-se sem licença da unidade por mais de 8 dias', 'Detenção de 6 meses a 2 anos'],
        ['Abandono de posto (art. 195)', 'Abandonar, sem ordem superior, o posto ou o serviço antes de terminá-lo', 'Detenção de 3 meses a 1 ano'],
        ['Embriaguez em serviço (art. 202)', 'Embriagar-se em serviço ou apresentar-se embriagado para prestá-lo', 'Detenção de 6 meses a 2 anos'],
        ['Dormir em serviço (art. 203)', 'Dormir quando em serviço como sentinela, vigia, plantão ou equivalente', 'Detenção de 3 meses a 1 ano'],
        ['Motim x revolta (art. 149)', 'Motim: militares reunidos contra a ordem · Revolta: os agentes estão armados', 'A revolta tem pena maior'],
      ],
    },
  },
  'mil-ipm-prisao-menagem-cppm': {
    tabelaComparativa: {
      titulo: 'Inquérito Policial Militar e Medidas Cautelares (CPPM)',
      colunas: ['Tema', 'Regra', 'Prazo'],
      linhas: [
        ['Encarregado do IPM (arts. 7º e 15)', 'Oficial, sempre que possível de posto não inferior a capitão; se o indiciado for oficial, o encarregado deve ser de posto superior ou mais antigo', '—'],
        ['Conclusão do IPM (art. 20)', 'Indiciado preso ou solto', 'Preso: 20 dias · Solto: 40 dias, prorrogáveis por mais 20'],
        ['Detenção do indiciado (art. 18)', 'Pode ficar detido durante as investigações, com comunicação à autoridade judiciária', 'Até 30 dias, prorrogáveis por mais 20'],
        ['Menagem (arts. 263 a 269)', 'Liberdade restrita a lugar determinado, concedida pelo juiz considerando a natureza do crime e os antecedentes', 'Crimes com pena máxima de até 4 anos'],
        ['Prisão em flagrante', 'Auto lavrado pela autoridade militar, com comunicação imediata ao juiz', 'Aplica-se também a audiência de custódia'],
      ],
    },
  },
  'mil-estatuto-pmma-rdpm': {
    tabelaComparativa: {
      titulo: 'Círculos Hierárquicos nas Corporações Militares Estaduais',
      colunas: ['Círculo', 'Postos ou graduações', 'Conferido por'],
      linhas: [
        ['Oficiais superiores', 'Coronel, tenente-coronel e major', 'Ato do Governador (posto)'],
        ['Oficiais intermediários', 'Capitão', 'Ato do Governador'],
        ['Oficiais subalternos', 'Primeiro e segundo-tenente', 'Ato do Governador'],
        ['Praças especiais', 'Aspirante a oficial e aluno-oficial (cadete)', 'Situação de formação'],
        ['Subtenentes e sargentos', 'Subtenente e 1º, 2º e 3º sargentos', 'Comandante-Geral (graduação)'],
        ['Cabos e soldados', 'Cabo e soldado', 'Comandante-Geral'],
        ['Inatividade', 'Reserva remunerada (pode ser convocado) x reforma (dispensa definitiva)', 'Ato do Governador'],
      ],
    },
  },

  // ---------------- ESTATUTO PCMA E LEIS POLICIAIS ----------------
  'estatuto-pcma-8508': {
    tabelaComparativa: {
      titulo: 'Polícia Civil x Polícia Militar no Maranhão',
      colunas: ['Aspecto', 'Polícia Civil (Lei 8.508/2006)', 'Polícia Militar (Lei 6.513/1995)'],
      linhas: [
        ['Natureza', 'Polícia judiciária e investigativa', 'Polícia ostensiva e de preservação da ordem pública'],
        ['Direção', 'Delegado de Polícia de carreira', 'Comandante-Geral, oficial da ativa'],
        ['Base constitucional', 'Art. 144, § 4º', 'Art. 144, § 5º, e art. 42'],
        ['Regime jurídico', 'Servidor civil estatutário, com hierarquia e disciplina funcionais', 'Militar estadual, com hierarquia e disciplina como bases institucionais'],
        ['Greve', 'Vedada (STF, Tema 541)', 'Vedada (art. 142, § 3º, IV, da CF)'],
      ],
    },
  },
  'lei-maria-da-penha-desarmamento': {
    tabelaComparativa: {
      titulo: 'Posse x Porte no Estatuto do Desarmamento',
      colunas: ['Crime', 'Conduta', 'Pena'],
      linhas: [
        ['Posse irregular de uso permitido (art. 12)', 'Manter arma de uso permitido em casa ou no local de trabalho, sendo o titular ou responsável, em desacordo com a lei', 'Detenção de 1 a 3 anos e multa'],
        ['Omissão de cautela (art. 13)', 'Deixar de impedir que menor de 18 anos ou pessoa com deficiência mental se apodere da arma', 'Detenção de 1 a 2 anos e multa'],
        ['Porte ilegal de uso permitido (art. 14)', 'Portar, transportar ou ter consigo, fora de casa, arma de uso permitido sem autorização', 'Reclusão de 2 a 4 anos e multa'],
        ['Uso restrito ou numeração raspada (art. 16)', 'Posse ou porte de arma de uso restrito; arma com numeração suprimida ou adulterada (§ 1º, IV)', 'Reclusão de 3 a 6 anos · Uso proibido: 4 a 12 anos (§ 2º)'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'FPS-PMV',
        significado: 'Física, Psicológica, Sexual, Patrimonial, Moral e Vicária',
        aplicacao: 'As seis formas de violência doméstica e familiar contra a mulher do art. 7º da Lei 11.340/2006 — rol exemplificativo.',
      },
    ],
    dicasProva: [
      'Súmula 542 STJ: a lesão corporal contra a mulher em violência doméstica é crime de ação penal pública incondicionada.',
      'Na violência doméstica contra a mulher não se aplicam a Lei 9.099/95 (art. 41), a insignificância (Súmula 589 STJ) nem a substituição por pena restritiva de direitos em crime com violência ou grave ameaça (Súmula 588 STJ).',
      'Art. 12-C: havendo risco à vida ou à integridade, o agressor é afastado do lar pelo juiz; pelo delegado, se o município não for sede de comarca; ou pelo policial, se não houver delegado disponível — com comunicação ao juiz em 24 horas.',
    ],
  },
  'cadeia-custodia-provas': {
    tabelaComparativa: {
      titulo: 'Etapas da Cadeia de Custódia (Art. 158-B do CPP)',
      colunas: ['Etapa', 'O que é', 'Responsável ou cuidado'],
      linhas: [
        ['Reconhecimento', 'Distinguir um elemento como de potencial interesse para a prova pericial', 'Qualquer agente público'],
        ['Isolamento', 'Evitar alteração do estado das coisas, isolando o local e os vestígios', 'Primeiro agente que chega ao local'],
        ['Fixação', 'Descrição detalhada do vestígio, com fotografias, filmagens ou croqui', 'Deve constar do laudo'],
        ['Coleta', 'Recolhimento do vestígio', 'Preferencialmente por perito oficial (art. 158-C)'],
        ['Acondicionamento', 'Embalagem individualizada', 'Recipiente lacrado com numeração individualizada (art. 158-D)'],
        ['Transporte, recebimento, processamento, armazenamento e descarte', 'Etapas finais até a destinação do vestígio', 'Central de custódia registra toda entrada e saída (art. 158-E)'],
      ],
    },
  },
  'estatuto-servidores-maranhao-6107': {
    tabelaComparativa: {
      titulo: 'Prazos Comparados: Maranhão, União e Imperatriz',
      colunas: ['Prazo', 'Lei 6.107/94 (Maranhão)', 'Lei 8.112/90 (União)', 'Lei 1.593/2015 (Imperatriz)'],
      linhas: [
        ['Posse', '30 dias da publicação do ato, prorrogáveis por mais 30', '30 dias da publicação do ato', '30 dias da apresentação do servidor'],
        ['Exercício', '30 dias da posse', '15 dias da posse', '5 dias úteis da posse'],
        ['Estabilidade', '3 anos de efetivo exercício (art. 41 da CF)', '3 anos — o art. 20 fala em 24 meses, mas prevalece o prazo constitucional', '3 anos de efetivo exercício'],
        ['Aplicação à Polícia Civil do MA', 'Subsidiária ao Estatuto da Polícia Civil (Lei 8.508/2006)', 'Não se aplica', 'Não se aplica'],
      ],
    },
  },
  'pcma-regime-disciplinar-pad-8508': {
    tabelaComparativa: {
      titulo: 'Regime Disciplinar na Polícia Civil do Maranhão',
      colunas: ['Tema', 'Regra', 'Fonte'],
      linhas: [
        ['Penalidades', 'Advertência, repreensão, suspensão (até 90 dias), demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão', 'Lei 8.508/2006, art. 59'],
        ['Defesa técnica', 'A falta de advogado no PAD não ofende a Constituição', 'Súmula Vinculante 5'],
        ['Independência das instâncias', 'Responsabilidades civil, penal e administrativa são independentes', 'A absolvição penal só vincula a esfera administrativa quando nega o fato ou a autoria'],
        ['Falta que também é crime', 'A prescrição disciplinar segue o prazo da lei penal', 'Lei 8.508/2006, art. 70, IV'],
        ['Controle judicial', 'O Judiciário controla a legalidade e a proporcionalidade da sanção, não o mérito administrativo', 'Jurisprudência do STJ'],
      ],
    },
  },

  // ---------------- LEI ORGÂNICA NACIONAL E ESTATUTOS MILITARES ESTADUAIS ----------------
  'lei-organica-14751-2023': {
    jurisprudenciaVinculada: [
      'STF, ADI 6.595: declarou inconstitucional a Lei 13.967/2019, que extinguia a prisão disciplinar nas PMs e nos CBMs.',
      'Art. 42 c/c art. 142, § 3º, IV e V, da CF: vedação de sindicalização, greve e filiação partidária ao militar estadual da ativa.',
      'Art. 22, XXI, da CF: compete à União editar normas gerais sobre organização, efetivos, garantias e inatividades das PMs e dos CBMs.',
    ],
    dicasProva: [
      'A Lei 14.751/2023 é a Lei Orgânica Nacional das PMs e CBMs: norma geral da União (art. 22, XXI, da CF) que os Estados devem observar ao legislar sobre suas corporações.',
      'Militares estaduais não podem sindicalizar-se nem fazer greve e, na ativa, não podem filiar-se a partido político.',
      'A Lei 13.967/2019, que extinguia a prisão disciplinar, foi declarada inconstitucional pelo STF na ADI 6.595.',
    ],
  },
  'codigo-disciplinar-ceara-13407': {
    jurisprudenciaVinculada: [
      'STF, ADI 6.595: a lei federal que extinguia a prisão disciplinar foi invalidada; a disciplina das sanções segue a legislação estadual.',
      'Súmula Vinculante 5: a falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição.',
    ],
    dicasProva: [
      'Transgressões no Ceará são leves, médias ou graves (art. 13 da Lei 13.407/2003); só as praças têm classificação de comportamento, e a praça começa no comportamento BOM.',
      'O Ceará tem controle disciplinar externo por órgão civil: a Controladoria-Geral de Disciplina (CGD).',
      'Conselho de Justificação é para oficiais; Conselho de Disciplina, para praças com 10 anos ou mais de serviço; processo administrativo-disciplinar, para as praças com menos tempo.',
    ],
    secoesExtras: [
      {
        titulo: 'Processos Disciplinares: Conselho de Justificação, Conselho de Disciplina e PAD',
        conteudo:
          'O código cearense prevê procedimentos distintos conforme o destinatário. O Conselho de Justificação avalia se o oficial tem condições de permanecer na corporação, diante de conduta incompatível com o oficialato. O Conselho de Disciplina examina a mesma questão em relação às praças com 10 anos ou mais de serviço militar no Estado. O processo administrativo-disciplinar é o das praças com menos de 10 anos de serviço (art. 71). Em todos eles valem o contraditório e a ampla defesa: o acusado é citado, conhece a acusação, produz provas e apresenta defesa escrita antes da decisão da autoridade competente.',
        pontosChave: [
          'Conselho de Justificação: oficiais.',
          'Conselho de Disciplina: praças com 10 anos ou mais de serviço.', 'Processo administrativo-disciplinar: praças com menos de 10 anos.',
          'Contraditório e ampla defesa em todos os procedimentos.',
        ],
      },
      {
        titulo: 'Recursos Disciplinares e Controle da Sanção',
        conteudo:
          'Contra a punição, o militar dispõe de dois recursos internos: o pedido de reconsideração de ato, dirigido à própria autoridade que puniu, e o recurso hierárquico, à autoridade imediatamente superior. A representação (art. 30) não é recurso: é a comunicação contra ato irregular de superior e, em matéria disciplinar, só cabe depois de resolvidos os recursos. A sanção deve observar a proporcionalidade entre a gravidade da transgressão, os antecedentes do militar e as circunstâncias do fato. O Judiciário pode anular a punição por ilegalidade, desvio de finalidade ou desproporcionalidade manifesta, mas não substitui o juízo de conveniência da Administração quando a sanção é válida.',
        pontosChave: [
          'Reconsideração de ato: mesma autoridade.',
          'Recurso hierárquico: autoridade imediatamente superior.',
          'Controle judicial da legalidade e da proporcionalidade.',
        ],
      },
    ],
  },

  // ---------------- GUARDAS MUNICIPAIS (LEI 13.022/2014) ----------------
  'guardas-principios-competencias': {
    tabelaComparativa: {
      titulo: 'Princípios Mínimos de Atuação (Art. 3º da Lei 13.022/2014)',
      colunas: ['Princípio', 'Significado prático', 'Exemplo de atuação'],
      linhas: [
        ['Proteção dos direitos humanos, da cidadania e das liberdades públicas', 'A atuação parte do respeito à pessoa', 'Abordagem com identificação e linguagem respeitosa'],
        ['Preservação da vida, redução do sofrimento e diminuição das perdas', 'Prioridade absoluta à vida', 'Socorro imediato a vítima antes de qualquer outra providência'],
        ['Patrulhamento preventivo', 'Presença para evitar o crime, não só reagir a ele', 'Rondas em escolas, praças e unidades de saúde municipais'],
        ['Compromisso com a evolução social da comunidade', 'Policiamento comunitário e mediação de conflitos', 'Projetos em parceria com conselhos de bairro'],
        ['Uso progressivo da força', 'Escalonar a força conforme a resistência encontrada', 'Verbalização antes de instrumentos de menor potencial ofensivo'],
      ],
    },
    dicasProva: [
      'São cinco os princípios mínimos do art. 3º: direitos humanos, preservação da vida, patrulhamento preventivo, evolução social da comunidade e uso progressivo da força.',
      'A guarda municipal é instituição de caráter civil, uniformizada e armada conforme a lei (art. 2º), subordinada ao chefe do Executivo municipal.',
      'Corregedoria própria é obrigatória em guardas com mais de 50 servidores e em todas que usam arma de fogo; a ouvidoria é órgão externo e independente (art. 13).',
    ],
  },
  'criacao-investidura-controle-13022': {
    tabelaComparativa: {
      titulo: 'Criação, Efetivo, Investidura e Controle das Guardas',
      colunas: ['Tema', 'Regra', 'Observação'],
      linhas: [
        ['Criação (art. 6º)', 'Por lei municipal, com subordinação ao Prefeito', 'Não pode ser criada por decreto'],
        ['Efetivo máximo (art. 7º)', 'Até 0,4% da população (até 50 mil habitantes) · 0,3% (de 50 mil a 500 mil) · 0,2% (acima de 500 mil)', 'Imperatriz está na faixa de 0,3%'],
        ['Investidura (art. 10)', 'Nacionalidade brasileira, direitos políticos, quitação militar e eleitoral, nível médio completo, 18 anos, aptidão física, mental e psicológica e idoneidade moral', 'Concurso público obrigatório'],
        ['Controle interno (art. 13)', 'Corregedoria própria e autônoma', 'Obrigatória acima de 50 servidores e em todas as guardas armadas'],
        ['Controle externo (art. 13)', 'Ouvidoria independente em relação à direção da guarda', 'Obrigatória qualquer que seja o número de servidores'],
      ],
    },
  },
  'porte-arma-susp-jurisprudencia-gmi': {
    tabelaComparativa: {
      titulo: 'Decisões do STF sobre as Guardas Municipais',
      colunas: ['Decisão', 'O que decidiu', 'Efeito prático'],
      linhas: [
        ['ADC 38, ADI 5.538 e ADI 5.948 (2021)', 'Inconstitucionais as restrições populacionais do Estatuto do Desarmamento ao porte de arma dos guardas', 'Guardas de qualquer município podem ter porte, cumpridos capacitação e controle'],
        ['ADPF 995 (2023)', 'As guardas municipais integram o sistema de segurança pública', 'Reconhecimento como órgão de segurança pública, inclusive no SUSP'],
        ['RE 608.588 — Tema 656 (2025)', 'É constitucional lei municipal que atribui às guardas policiamento ostensivo e comunitário', 'Vedadas as funções de polícia judiciária e de investigação'],
        ['RE 658.570 — Tema 472 (2015)', 'Guardas podem fiscalizar o trânsito e aplicar multas', 'Competência compartilhada com os órgãos de trânsito'],
      ],
    },
  },
  'gmi-stf-re608588-poder-policia-2025': {
    tabelaComparativa: {
      titulo: 'O que a Guarda Municipal Pode e Não Pode (STF, Tema 656)',
      colunas: ['Atividade', 'Guarda Municipal', 'Fundamento'],
      linhas: [
        ['Policiamento ostensivo e comunitário', 'Pode, voltado à proteção de bens, serviços e instalações e à segurança urbana', 'RE 608.588 (2025)'],
        ['Prisão em flagrante', 'Pode e deve agir diante do flagrante', 'Art. 301 do CPP e Tema 656'],
        ['Investigação e polícia judiciária', 'Não pode', 'Atribuição das Polícias Civil e Federal (art. 144, §§ 1º e 4º)'],
        ['Fiscalização de trânsito', 'Pode, inclusive autuar', 'STF, Tema 472'],
        ['Controle externo', 'Submete-se ao Ministério Público', 'Tema 656'],
      ],
    },
  },

  // ---------------- SEGURANÇA PÚBLICA E CRIMINOLOGIA ----------------
  'susp-lei-13675-2018': {
    miniQuizFixacao: [
      {
        pergunta: 'Segundo a Lei 13.675/2018, são integrantes operacionais do SUSP, entre outros:',
        opcoes: [
          'apenas os órgãos do art. 144 da CF, excluídas as guardas municipais',
          'somente os órgãos da União e o Ministério Público',
          'as polícias federal, rodoviária federal, civis e militares, os corpos de bombeiros, as guardas municipais e os agentes de trânsito',
          'exclusivamente as polícias civis e militares dos Estados',
        ],
        corretaIndex: 2,
        explicacao: 'O art. 9º, § 2º, lista amplo rol de integrantes operacionais, incluindo guardas municipais, agentes de trânsito, institutos de perícia e órgãos do sistema penitenciário.',
      },
      {
        pergunta: 'Na Lei 13.675/2018, são integrantes estratégicos do SUSP:',
        opcoes: [
          'a União, os Estados, o DF e os Municípios, por seus Poderes Executivos, e os Conselhos de Segurança Pública e Defesa Social',
          'os delegados de polícia e os comandantes-gerais',
          'o Poder Judiciário e a Defensoria Pública',
          'as empresas de segurança privada',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 9º, § 1º: integrantes estratégicos são os entes federativos, pelos respectivos Executivos, e os Conselhos de Segurança Pública e Defesa Social.',
      },
    ],
  },
  'criminologia-escolas-cifra-negra': {
    miniQuizFixacao: [
      {
        pergunta: 'A teoria do etiquetamento (labeling approach) sustenta que:',
        opcoes: [
          'o crime decorre de fatores biológicos herdados',
          'o delinquente age por livre-arbítrio, calculando custos e benefícios',
          'o crime é aprendido nas interações com grupos próximos',
          'a criminalidade resulta de processos de definição e reação social que rotulam certas pessoas como desviantes',
        ],
        corretaIndex: 3,
        explicacao: 'O labeling desloca o foco do autor para as instâncias de controle que selecionam e rotulam. As demais opções descrevem o positivismo (biológico), a escola clássica (livre-arbítrio) e a associação diferencial (aprendizado).',
      },
      {
        pergunta: 'A cifra negra (ou oculta) da criminalidade corresponde:',
        opcoes: [
          'aos crimes praticados por pessoas de alto poder econômico',
          'aos crimes que ocorrem, mas não chegam ao conhecimento ou ao registro das instâncias formais de controle',
          'à taxa de reincidência dos egressos do sistema prisional',
          'aos crimes registrados que terminam em condenação',
        ],
        corretaIndex: 1,
        explicacao: 'Cifra negra é a criminalidade não registrada. Os crimes de colarinho branco que escapam do sistema compõem a chamada cifra dourada.',
      },
    ],
  },
  'uso-diferenciado-forca-portaria-4226': {
    miniQuizFixacao: [
      {
        pergunta: 'Pela Lei 13.060/2014, NÃO é legítimo o uso de arma de fogo:',
        opcoes: [
          'em legítima defesa contra agressão armada atual',
          'para defender terceiro de risco iminente de morte',
          'contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou lesão aos agentes ou a terceiros',
          'contra agressor que dispara contra a guarnição',
        ],
        corretaIndex: 2,
        explicacao: 'Art. 2º, parágrafo único, I, da Lei 13.060/2014. As demais situações configuram risco atual ou iminente que pode justificar o uso da arma.',
      },
      {
        pergunta: 'Além dos princípios da Lei nº 13.060/2014, o Decreto nº 12.341/2024 prevê para o uso da força:',
        opcoes: [
          'precaução, responsabilização e não discriminação',
          'impessoalidade, moralidade e publicidade',
          'hierarquia, disciplina e lealdade',
          'oportunidade, discricionariedade e autoexecutoriedade',
        ],
        corretaIndex: 0,
        explicacao: 'O art. 2º do decreto soma esses três a legalidade, necessidade, proporcionalidade e razoabilidade. Impessoalidade, moralidade e publicidade são princípios da Administração (art. 37 da CF); as demais misturam bases militares e atributos do ato administrativo.',
      },
    ],
  },
};
