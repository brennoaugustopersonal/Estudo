import type { TopicoTeoriaItem } from './teoriaCompleta';

/**
 * Expansão Doutrinária Profunda — Parte 1 (20 novos tópicos enciclopédicos):
 * Língua Portuguesa (4), Direito Constitucional (4), Direito Administrativo (4),
 * Direito Penal (4) e Direito Processual Penal (4).
 */
export const TEORIA_EXPANSAO_PROFUNDA_1: Record<string, TopicoTeoriaItem[]> = {
  'lingua-portuguesa-completa': [
    {
      id: 'port-morfologia-vozes-verbais',
      titulo: 'Morfologia Aplicada, Classes de Palavras & Vozes Verbais',
      subtitulo: 'Transposição Ativa ↔ Passiva Analítica/Sintética, Verbos Derivados (TER/VIR/PÔR/VER) e Valor do "SE" / "QUE"',
      artigosOuFundamentos: [
        'Voz Passiva Analítica: Sujeito Paciente + Verbo Auxiliar (ser/estar/ficar) + Particípio + Agente da Passiva',
        'Voz Passiva Sintética (Pronominal): VTD/VTDI + pronome apassivador "SE" + Sujeito Paciente (o verbo concorda com o sujeito!)',
        'Índice de Indeterminação do Sujeito (IIS): VTI, VI ou VL + "SE" → verbo obrigatoriamente na 3ª pessoa do SINGULAR',
        'Verbos derivados seguem a conjugação do primitivo: intervir (vir → interveio), manter (ter → manteve), rever (ver → revir), repor (pôr → repuser)',
      ],
      resumoDoutrinario:
        'A transposição entre voz ativa e passiva exige que o verbo seja Transitivo Direto (VTD) ou Transitivo Direto e Indireto (VTDI), mantendo-se rigorosamente o mesmo tempo e modo verbal (ex.: "O perito analisou os vestígios" → "Os vestígios foram analisados pelo perito" / "Analisaram-se os vestígios"). Quando o verbo é Transitivo Indireto ("Precisa-se de agentes"), o "se" é Índice de Indeterminação do Sujeito (IIS) e o verbo jamais vai ao plural. Atenção especial à função sintática do "que" (pronome relativo introduz oração adjetiva; conjunção integrante introduz oração substantiva substituível por "ISSO").',
      tabelaComparativa: {
        titulo: 'Classificação Essencial da Partícula "SE" em Prova',
        colunas: ['Função', 'Tipo de Verbo', 'Concordância', 'Exemplo Correto'],
        linhas: [
          ['Pronome Apassivador (PA)', 'VTD ou VTDI', 'Concorda com o sujeito paciente', 'Lavraram-se os autos de infração.'],
          ['Índice de Indeterminação (IIS)', 'VTI, VI ou VL', 'Sempre 3ª pessoa do singular', 'Necessita-se de novos peritos.'],
          ['Conjunção Subordinativa', 'Inicia oração condicional/integrante', 'Conforme sujeito da oração', 'Se houver flagrante, lavra-se o APF.'],
          ['Parte Integrante do Verbo (PIV)', 'Verbos pronominais (queixar-se, arrepender-se)', 'Concorda com o sujeito', 'O réu arrependeu-se do ato.'],
        ],
      },
      mnemonicos: [
        {
          sigla: 'VTD+SE = PA (Plural Aceito) | VTI+SE = IIS (Invariável no Singular)',
          significado: 'Regra de ouro de concordância com a partícula SE',
          aplicacao: 'Antes de concordar, veja se o verbo pede preposição.',
        },
      ],
      armadilhaBanca:
        'Usar "interviu" (errado: o certo é INTERVEIO), "se ele ver" (errado: se ele VIR), "se ele propor" (errado: se ele PROPUSER) ou pluralizar verbo com IIS ("Tratam-se de crimes" → ERRADO; correto: "Trata-se de crimes").',
      questoesRelacionadasIds: [],
    },
    {
      id: 'port-sintaxe-periodo-composto',
      titulo: 'Sintaxe do Período Composto: Coordenação, Subordinação & Conectivos',
      subtitulo: 'Relações Lógico-Semânticas, Reescrita CEBRASPE/FGV e Equivalência de Conjunções',
      artigosOuFundamentos: [
        'Coordenadas: Aditivas, Adversativas (mas, porém, contudo, todavia, entretanto, no entanto), Alternativas, Conclusivas (logo, portanto, pois posposto) e Explicativas (pois anteposto, porque, que)',
        'Subordinadas Adverbiais: Causais, Consecutivas (tão... que), Concessivas (embora, conquanto, malgrado, posto que, ainda que), Condicionais, Conformativas, Comparativas, Finais, Proporcionais e Temporais',
        'Subordinadas Adjetivas: Restritivas (SEM vírgula — delimitam o grupo) x Explicativas (COM vírgula — generalizam para todo o conjunto)',
      ],
      resumoDoutrinario:
        'Em CEBRASPE, FGV e FCC, são comuns as questões sobre troca de conectivos e sobre vírgulas em orações adjetivas. Lembre-se: "conquanto" e "posto que" são CONCESSIVAS (equivalem a "embora"), jamais conclusivas ou causais; "porquanto" é CAUSAL/EXPLICATIVA (equivale a "porque"). Retirar ou inserir vírgulas em uma oração adjetiva ("Os policiais, que concluíram o curso, foram promovidos" vs "Os policiais que concluíram o curso foram promovidos") mantém a correção gramatical, mas ALTERA O SENTIDO (de totalidade para restrição).',
      tabelaComparativa: {
        titulo: 'Conectivos que Geram Pegadinha',
        colunas: ['Conectivo', 'Valor Semântico', 'Equivalente Seguro', 'Pegadinha'],
        linhas: [
          ['Conquanto / Malgrado / Posto que', 'Concessão', 'Embora / Ainda que', 'Banca troca por "portanto" (conclusão) ou "porque" (causa)'],
          ['Porquanto', 'Causa / Explicação', 'Porque / Visto que', 'Confundir com "conquanto" (concessivo)'],
          ['Destarte / Dessarte / Logo', 'Conclusão', 'Portanto / Por conseguinte', 'Confundir com adversativa'],
          ['Pois (após o verbo, entre vírgulas)', 'Conclusão', 'Portanto', 'Pois antes do verbo é explicativo; após o verbo é conclusivo'],
          ['À medida que / À proporção que', 'Proporção', 'Quanto mais... mais', '"Na medida em que" tem valor CAUSAL (e não proporcional!)'],
        ],
      },
      armadilhaBanca:
        'Trocar "à medida que" (proporcional) por "na medida em que" (causal) ou afirmar que retirar vírgulas de oração adjetiva explicativa preserva o sentido original do texto.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'port-pontuacao-avancada',
      titulo: 'Pontuação Avançada: Vírgula, Ponto e Vírgula, Dois-Pontos e Travessão',
      subtitulo: 'Proibição Absoluta entre Sujeito-Verbo-Complemento, Adjuntos Deslocados e Aposto',
      artigosOuFundamentos: [
        'PROIBIÇÃO ABSOLUTA: Jamais separar por vírgula única o Sujeito do Verbo, o Verbo do Complemento (OD/OI) ou o Nome do Adjunto Adnominal/Complemento Nominal',
        'Adjunto Adverbial Deslocado: Vírgula obrigatória se longo (3+ palavras) e facultativa se curto (1–2 palavras, ex.: "Ontem(,) o agente lavrou o auto")',
        'Aposto Explicativo e Termos Intercalados: Sempre isolados por vírgulas duplas, travessões duplos ou parênteses',
        'Vírgula antes do "e": Permitida com sujeitos distintos, com valor adversativo (= mas) ou em polissíndeto',
      ],
      resumoDoutrinario:
        'A pontuação na norma-padrão obedece à sintaxe, nunca à "pausa para respirar". A ordem direta (Sujeito + Verbo + Complementos + Adjunto Adverbial) dispensa vírgulas. A inversão de adjunto adverbial ou oração adverbial anteposta à principal torna a vírgula obrigatória. Dois travessões ou parênteses podem substituir duas vírgulas que isolam aposto ou oração intercalada sem prejuízo gramatical, mas um travessão simples no meio da frase nunca pode ficar sem o fechamento (salvo no fim do período).',
      armadilhaBanca:
        'Inserir vírgula após sujeito longo ("O agente de trânsito encarregado da fiscalização na rodovia federal, autuou o motorista") — ERRO GRAVE! Não importa o tamanho do sujeito, jamais há vírgula única antes do verbo.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'port-semantica-tipologia-redacao-oficial',
      titulo: 'Interpretação Textual, Tipologia, Coesão & Manual de Redação da Presidência (3ª ed.)',
      subtitulo: 'Coesão Referencial/Sequencial, Inferência vs Extrapolação e Padrão Ofício Oficial',
      artigosOuFundamentos: [
        'Atributos da Redação Oficial (MRPR 3ª ed.): Clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, uso da norma-padrão',
        'Padrão Ofício Único: A 3ª edição do MRPR unificou Ofício, Aviso e Memorando sob o formato único de OFÍCIO',
        'Fechos Oficiais: "Respeitosamente" (para autoridades superiores, inclusive Presidente) e "Atenciosamente" (para autoridades de mesma hierarquia ou inferior)',
        'Pronomes de Tratamento: Concordam na 3ª pessoa ("Vossa Excelência informou sua decisão", jamais "vossa decisão"); "Vossa" = com quem se fala; "Sua" = de quem se fala',
      ],
      resumoDoutrinario:
        'Na interpretação de textos (especialidade da FGV e CEBRASPE), diferencie compreensão (o que está explícito no texto) de inferência legítima (conclusão logicamente sustentada pelas premissas do texto) e de extrapolação (afirmação que vai além do texto — quase sempre ERRADA). Na Redação Oficial (3ª edição do MRPR), eliminou-se o vocativo "Digníssimo" e "Ilustríssimo", unificou-se Aviso/Ofício/Memorando no Padrão Ofício e manteve-se "Excelentíssimo Senhor" apenas para Chefes dos Três Poderes (Presidente da República, Presidente do Congresso Nacional e Presidente do STF).',
      armadilhaBanca:
        'Empregar "Digníssimo Senhor Delegado" (proibido pelo MRPR), usar "Vossa Excelência" com pronome possessivo "vossa" ("vossa assinatura" → errado; certo: "sua assinatura") ou afirmar que Memorando ainda existe separado no MRPR 3ª ed.',
      questoesRelacionadasIds: [],
    },
  ],

  'direito-constitucional-seguranca': [
    {
      id: 'const-teoria-aplicabilidade-normas',
      titulo: 'Teoria da Constituição, Classificação & Aplicabilidade das Normas (José Afonso da Silva)',
      subtitulo: 'Eficácia Plena, Contida e Limitada, Poder Constituinte Originário/Derivado e Recepção',
      artigosOuFundamentos: [
        'Classificação da CF/88: Promulgada (democrática), Escrita, Dogmática, Rígida, Analítica, Formal e Dirigente',
        'Normas de Eficácia Plena: Aplicabilidade direta, imediata e integral (ex.: remédios constitucionais, vedações tributárias)',
        'Normas de Eficácia Contida (Redutível): Aplicabilidade direta e imediata, mas lei posterior pode restringir (ex.: Art. 5º, XIII — livre exercício profissional)',
        'Normas de Eficácia Limitada: Aplicabilidade indireta/mediata; dependem de lei integrativa (ex.: Art. 37, VII — direito de greve do servidor público)',
      ],
      resumoDoutrinario:
        'O Poder Constituinte Originário é inicial, ilimitado juridicamente (autônomo), incondicionado e permanente. O Derivado Reformador (Emendas Constitucionais — Art. 60) exige aprovação em 2 turnos em cada Casa do Congresso por 3/5 dos votos e não pode abolir cláusulas pétreas (Forma Federativa, Voto Direto/Secreto/Universal/Periódico, Separação dos Poderes e Direitos e Garantias Individuais). Normas pré-constitucionais materialmente compatíveis com a CF/88 são RECEPCIONADAS (ex.: CP/1940 e CTN/1966); incompatíveis são REVOGADAS (não recepcionadas — não se fala em inconstitucionalidade superveniente no Brasil).',
      mnemonicos: [
        {
          sigla: 'FO-VO-SE-DI (Cláusulas Pétreas — Art. 60, §4º)',
          significado: 'Forma federativa | Voto direto, secreto, universal e periódico | Separação dos Poderes | Direitos e garantias individuais',
          aplicacao: 'Atenção: Forma de Governo (República) e Sistema de Governo (Presidencialismo) NÃO estão expressos no rol do §4º!',
        },
      ],
      armadilhaBanca:
        'Afirmar que normas de eficácia limitada não produzem nenhum efeito jurídico — ERRADO! Produzem eficácia mínima (efeito negativo/paralisante: impedem leis contrárias e revogam normas anteriores incompatíveis).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'const-nacionalidade-direitos-politicos',
      titulo: 'Nacionalidade (Art. 12 — EC 131/2023) & Direitos Políticos (Arts. 14–16)',
      subtitulo: 'Brasileiros Natos x Naturalizados, Cargos Privativos (MP3.COM), Perda da Nacionalidade e Inelegibilidades',
      artigosOuFundamentos: [
        'Art. 12, §3º CF (Cargos privativos de brasileiro NATO): Presidente e Vice-Presidente da República, Presidente da Câmara, Presidente do Senado, Ministro do STF, Carreira Diplomática, Oficial das Forças Armadas e Ministro de Estado da Defesa',
        'EC nº 131/2023 (Art. 12, §4º CF): A aquisição de outra nacionalidade NÃO gera mais perda automática da nacionalidade brasileira; exige pedido expresso de renúncia (salvo apatridia)',
        'Art. 14, §3º, VI CF (Idades mínimas): 35 anos (Pres/Vice/Senador), 30 (Gov/Vice-Gov), 21 (Dep. Fed/Est/Dist, Prefeito, Vice-Prefeito, Juiz de Paz), 18 (Vereador)',
        'Art. 15 CF: É VEDADA a cassação de direitos políticos; admite-se perda ou suspensão (condenação criminal transitada em julgado, improbidade, cancelamento de naturalização, incapacidade civil absoluta, recusa de obrigação a todos imposta)',
      ],
      resumoDoutrinario:
        'A EC nº 131/2023 revolucionou o Art. 12, §4º da CF/88: o brasileiro que adquire voluntariamente outra nacionalidade não perde mais a brasileira, só a perdendo por cancelamento judicial da naturalização (por fraude ou atentado contra a ordem constitucional/Estado Democrático) ou por pedido expresso perante autoridade brasileira (desde que não fique apátrida). Na extradição (Art. 5º, LI): brasileiro NATO nunca é extraditado; naturalizado só por crime comum praticado ANTES da naturalização ou tráfico ilícito de entorpecentes a qualquer tempo.',
      mnemonicos: [
        {
          sigla: 'MP3.COM (Cargos Privativos de Nato)',
          significado: 'Ministro STF | Presidente da República/Câmara/Senado | Carreira Diplomática | Oficial das Forças Armadas | Ministro da Defesa',
          aplicacao: 'Delegado da PF, Senador comum, Ministro do STJ e Governador NÃO exigem brasileiro nato!',
        },
      ],
      armadilhaBanca:
        'Cobrar a regra revogada antes da EC 131/2023 afirmando que adquirir cidadania estrangeira por opção implica perda automática da nacionalidade brasileira, ou incluir "Ministro do STJ" nos cargos privativos de nato.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'const-organizacao-estado-competencias',
      titulo: 'Organização do Estado & Repartição de Competências (Arts. 18 a 33 CF)',
      subtitulo: 'Competência Exclusiva (Art. 21), Privativa (Art. 22), Comum (Art. 23) e Concorrente (Art. 24)',
      artigosOuFundamentos: [
        'Art. 18 CF: União, Estados, DF e Municípios são TODOS autônomos (Soberania pertence apenas à República Federativa do Brasil)',
        'Art. 22 CF (Privativa da União — delegável por Lei Complementar para questões específicas): Direito Civil, Comercial, Penal, Processual, Eleitoral, Agrário, Marítimo, Aeronáutico, Espacial, Trabalho, Trânsito e Transporte (CAPACETE DE PM)',
        'Art. 24 CF (Concorrente — União, Estados e DF; Municípios suplementam pelo Art. 30, II): Direito Tributário, Financeiro, Penitenciário, Econômico e Urbanístico (PUFETO)',
        'Art. 24, §§1º–4º CF: União edita normas gerais; inexistindo lei federal, Estados exercem competência legislativa plena; superveniência de lei federal SUSPENDE (não revoga!) a eficácia da lei estadual no que lhe for contrária',
      ],
      resumoDoutrinario:
        'Regra de ouro em concursos de Trânsito e Polícia: legislar sobre TRÂNSITO E TRANSPORTE e sobre DIREITO PENAL/PROCESSUAL é competência PRIVATIVA da União (Art. 22, I e XI) — lei estadual ou municipal que cria infração de trânsito ou altera regra do CTB é inconstitucional! Já legislar sobre DIREITO PENITENCIÁRIO é competência CONCORRENTE (Art. 24, I). Atenção: o Art. 24 NÃO inclui os Municípios no caput, embora eles possam suplementar legislação federal e estadual no interesse local (Art. 30, II).',
      armadilhaBanca:
        'Afirmar que superveniência de lei federal sobre normas gerais REVOGA a lei estadual anterior (ERRADO: ela apenas SUSPENDE a eficácia na parte contrária) ou dizer que legislar sobre trânsito é competência concorrente.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'const-poderes-funcoes-essenciais-defesa',
      titulo: 'Poderes da República, Funções Essenciais à Justiça & Defesa do Estado (Arts. 44–143)',
      subtitulo: 'CPI, Medidas Provisórias, Ministério Público, Estado de Defesa x Estado de Sítio',
      artigosOuFundamentos: [
        'Art. 58, §3º CF (CPI): Possui poderes de investigação próprios de autoridades judiciais (quebra de sigilo bancário/fiscal/dados telefônicos), mas NÃO tem reserva de jurisdição (não pode decretar prisão salvo flagrante, busca domiciliar nem interceptação telefônica)',
        'Art. 62 CF (Medida Provisória): Prazo 60 dias + prorrogação única de 60 dias; VEDADA em matéria penal, processual penal, processual civil, nacionalidade e direitos políticos',
        'Art. 127–129 CF (Ministério Público): Princípios institucionais = Unidade, Indivisibilidade e Independência Funcional; titular privativo da ação penal pública e controle externo da atividade policial',
        'Estado de Defesa (Art. 136 — decreta primeiro, submete ao Congresso em 24h; até 30d + 30d) x Estado de Sítio (Art. 137 — exige AUTORIZAÇÃO PRÉVIA do Congresso por maioria absoluta)',
      ],
      resumoDoutrinario:
        'A distinção entre os limites de uma CPI e a cláusula de reserva de jurisdição é ponto central: CPI pode quebrar sigilo bancário, fiscal e registros telefônicos (extratos de ligações), mas NUNCA interceptação telefônica (escuta em tempo real), busca e apreensão domiciliar ou prisão preventiva. Quanto às medidas excepcionais, no Estado de Defesa o Presidente decreta e submete ao Congresso em 24h; no Estado de Sítio, solicita autorização prévia do Congresso Nacional.',
      armadilhaBanca:
        'Afirmar que CPI pode autorizar interceptação telefônica ou que Medida Provisória pode tipificar crimes ou criar regras de prisão processual penal (expressamente vedado pelo Art. 62, §1º, I, "b" CF).',
      questoesRelacionadasIds: [],
    },
  ],

  'direito-administrativo-completo': [
    {
      id: 'adm-organizacao-administrativa',
      titulo: 'Organização Administrativa: Desconcentração, Descentralização e Administração Indireta',
      subtitulo: 'Autarquias, Fundações Públicas, Empresas Públicas, Sociedades de Economia Mista e Consórcios',
      artigosOuFundamentos: [
        'Desconcentração (mesma pessoa jurídica → cria ÓRGÃOS com hierarquia/subordinação) x Descentralização (outra pessoa jurídica → cria ENTIDADES com controle finalístico/tutela, SEM hierarquia)',
        'Art. 37, XIX CF: Somente por lei específica poderá ser CRIADA autarquia e AUTORIZADA a instituição de empresa pública, sociedade de economia mista e fundação',
        'Empresas Públicas (capital 100% público, qualquer forma societária, Justiça Federal se federal) x Sociedades de Economia Mista (maioria pública com capital misto, exclusivamente S.A., Justiça Estadual via de regra — Súmula 42 STJ)',
        'Teoria do Órgão (Otto Gierke): A vontade do agente público imputa-se diretamente à Pessoa Jurídica estatal',
      ],
      resumoDoutrinario:
        'A Administração Direta compreende os entes federados (União, Estados, DF e Municípios) e seus órgãos despersonalizados (Ministérios, Secretarias, Polícia Federal, PCMA, PMMA). A Administração Indireta é composta por pessoas jurídicas próprias: Autarquias (ex.: DETRANs estaduais, INSS — direito público, criadas diretamente por lei, bens públicos, imunidade tributária recíproca), Fundações Públicas, Empresas Públicas (ex.: Caixa, Correios — direito privado) e Sociedades de Economia Mista (ex.: Banco do Brasil, Petrobras — direito privado, sempre S.A.). Entre Administração Direta e Indireta NÃO existe subordinação hierárquica, apenas vinculação (controle finalístico / supervisão ministerial).',
      mnemonicos: [
        {
          sigla: 'DesCOncentração = Cria Órgãos | DesCEntralização = Cria Entidades',
          significado: 'CO de Órgão (interna, com hierarquia) | CE de Entidade (externa, com vinculação)',
          aplicacao: 'Separa instantaneamente as duas técnicas de distribuição de competências.',
        },
      ],
      armadilhaBanca:
        'Afirmar que existe hierarquia entre o Ministério da Justiça e uma autarquia, ou que Sociedade de Economia Mista federal é julgada pela Justiça Federal (Súmula 42 STJ: causas de SEM federal vão para a Justiça ESTADUAL!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'adm-agentes-publicos-8112',
      titulo: 'Agentes Públicos, Regime Constitucional (Arts. 37–41) & Lei nº 8.112/1990',
      subtitulo: 'Provimento, Vacância, Estabilidade (3 anos), Acumulação de Cargos e PAD',
      artigosOuFundamentos: [
        'Art. 37, XVI CF (Acumulação remunerada permitida se compatibilidade de horários): 2 de professor; 1 de professor + 1 de qualquer natureza (EC 138/2025); 2 privativos de profissionais de saúde com profissões regulamentadas (EC 101/19 estendeu aos militares estaduais)',
        'Formas de Provimento (Lei 8.112/90): Nomeação (único originário), Promoção, Readaptação, Reversão, Aproveitamento, Reintegração e Recondução (PAN 4R)',
        'Estabilidade (Art. 41 CF): 3 anos de efetivo exercício + avaliação especial de desempenho; perda por sentença transitada em julgado, PAD com ampla defesa, avaliação periódica insuficiente ou excesso de despesa com pessoal (Art. 169 §4º)',
        'Prazos Lei 8.112/90: Posse = 30 dias da publicação; Exercício = 15 dias da posse; Sindicância = 30+30d; PAD = 60+60d',
      ],
      resumoDoutrinario:
        'Domine a diferença entre os 4 "R" do provimento derivado: Reintegração = retorno do servidor ESTÁVEL cuja demissão foi invalidada (com ressarcimento); Recondução = retorno do estável ao cargo anterior por inabilitação em estágio probatório de outro cargo ou reintegração do anterior ocupante; Reversão = retorno do APOSENTADO (por invalidez cessada ou no interesse da Adm); Readaptação = investidura em cargo compatível com limitação física/mental superveniente. Prescrição disciplinar na 8.112: 5 anos (demissão/cassação/destituição), 2 anos (suspensão) e 180 dias (advertência).',
      armadilhaBanca:
        'Afirmar que servidor em estágio probatório pode ser reintegrado (reintegração exige estabilidade) ou que a posse ocorre em 15 dias e o exercício em 30 dias (é o inverso: 30 dias posse, 15 dias exercício!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'adm-bens-publicos-intervencao',
      titulo: 'Bens Públicos & Intervenção do Estado na Propriedade Privada',
      subtitulo: 'Uso Comum, Uso Especial, Dominicais, Afetação/Desafetação, Desapropriação e Requisição',
      artigosOuFundamentos: [
        'Classificação (Art. 99 CC): Uso Comum do Povo (ruas, praças, mares), Uso Especial (delegacias, viaturas, quartéis) e Dominicais (terras devolutas, imóveis desafetados)',
        'Características: Inalienabilidade relativa (só dominicais/desafetados podem ser alienados cumprindo requisitos legais), Imprescritibilidade (NENHUM bem público sofre usucapião — Art. 183 §3º CF), Impenhorabilidade (regime de precatórios) e Não Onerabilidade',
        'Requisição Administrativa (Art. 5º, XXV CF): Iminente perigo público, autoexecutória, indenização ULTERIOR apenas SE houver dano (ex.: policial requisita veículo particular em perseguição)',
        'Desapropriação (Art. 5º, XXIV CF): Necessidade/utilidade pública ou interesse social, mediante prévia e justa indenização em dinheiro (regra geral)',
      ],
      resumoDoutrinario:
        'Todo bem público — inclusive o bem dominical — é IMPRESCRITÍVEL (não pode ser adquirido por usucapião) e IMPENHORÁVEL. Apenas bens de uso comum e uso especial estão afetados a uma finalidade pública; para aliená-los, exige-se prévia desafetação. Na intervenção na propriedade, memorize a Requisição Administrativa (perigo público iminente, uso transitório, indenização posterior só se houver dano) em contraste com a Desapropriação (supressiva da propriedade, indenização prévia e em dinheiro) e a Servidão Administrativa (ônus real de uso permanente, indenização se houver prejuízo).',
      armadilhaBanca:
        'Dizer que bens públicos dominicais podem ser objeto de usucapião por não estarem afetados — FALSO (Súmula 340 STF e Art. 183 §3º CF)!',
      questoesRelacionadasIds: [],
    },
    {
      id: 'adm-processo-9784-controle-improbidade',
      titulo: 'Processo Administrativo (Lei 9.784/99), Controle da Administração & Improbidade (Lei 14.230/21)',
      subtitulo: 'Decadência de 5 Anos (Art. 54), Delegação/Avocação, Súmula 473 STF e Dolo Específico na LIA',
      artigosOuFundamentos: [
        'Art. 13 Lei 9.784/99 (NÃO podem ser delegados — CE-NO-RA): Competência Exclusiva, Edição de atos de caráter Normativo e Decisão de Recursos Administrativos',
        'Art. 54 Lei 9.784/99: Prazo decadencial de 5 anos para a Administração anular atos favoráveis ao destinatário, salvo comprovada MÁ-FÉ',
        'Controle Judicial: Alcança apenas a LEGALIDADE (inclusive proporcionalidade/razoabilidade), jamais o mérito administrativo (conveniência e oportunidade)',
        'Lei 14.230/2021 (Nova LIA): Exige DOLO ESPECÍFICO em todas as modalidades (Arts. 9º, 10 e 11 — extinta a improbidade culposa!); prescrição de 8 anos a contar do fato (ou da cessação em infrações permanentes)',
      ],
      resumoDoutrinario:
        'Na Lei 9.784/99, a delegação pode ocorrer para órgão/agente subordinado ou NÃO subordinado (horizontal), enquanto a avocação é excepcional, temporária e exige relação de hierarquia (só de subordinado). O recurso administrativo tramita no máximo por 3 instâncias administrativas, tem prazo de 10 dias e, em regra, NÃO tem efeito suspensivo (salvo justo receio de prejuízo de difícil reparação). Na Lei de Improbidade reformada pela Lei 14.230/21, o rol do Art. 11 (violação a princípios) passou a ser TAXATIVO e o STF (Tema 1.199) definiu que a extinção da modalidade culposa retroage aos processos em curso sem trânsito em julgado.',
      armadilhaBanca:
        'Afirmar que ainda existe improbidade administrativa na modalidade culposa no Art. 10 (revogada pela Lei 14.230/21) ou que o prazo de prescrição da LIA continua sendo de 5 anos após o término do mandato (hoje é 8 anos a partir do fato!).',
      questoesRelacionadasIds: [],
    },
  ],

  'direito-penal-completo': [
    {
      id: 'penal-aplicacao-lei-tempo-espaco',
      titulo: 'Aplicação da Lei Penal no Tempo e no Espaço (Arts. 1º a 12 do CP)',
      subtitulo: 'Teorias LUTA (Lugar=Ubiquidade, Tempo=Atividade), Lei Excepcional/Temporária e Extraterritorialidade',
      artigosOuFundamentos: [
        'Art. 2º CP: Abolitio criminis e novatio legis in mellius retroagem SEMPRE (mesmo após trânsito em julgado — competência do Juízo da Execução, Súmula 611 STF)',
        'Art. 3º CP: Lei excepcional ou temporária é ULTRATIVA — aplica-se aos fatos praticados durante sua vigência mesmo após cessadas as circunstâncias ou decorrido o prazo',
        'Art. 4º (Tempo do crime = ATIVIDADE: momento da ação/omissão) e Art. 6º (Lugar do crime = UBIQUIDADE: onde ocorreu a ação/omissão OU onde produziu/deveria produzir o resultado)',
        'Art. 7º, I CP (Extraterritorialidade INCONDICIONADA): Vida/liberdade do Presidente da República; patrimônio/fé pública da União/Estados/Municípios/DF; Administração Pública por quem está a seu serviço; Genocídio (agente brasileiro ou domiciliado)',
      ],
      resumoDoutrinario:
        'Memorize o mnemônico LUTA: Lugar = Ubiquidade (Art. 6º); Tempo = Atividade (Art. 4º). Na sucessão de leis penais em crimes permanentes ou continuados, aplica-se a lei mais grave se entrou em vigor antes da cessação da continuidade ou permanência (Súmula 711 STF). Quanto à combinação de leis penais (lex tertia), o STJ (Súmula 501) proíbe mesclar partes benéficas de duas leis distintas. Em território por extensão (Art. 5º, §§1º e 2º), embarcações e aeronaves brasileiras públicas ou a serviço do governo são território brasileiro onde quer que estejam.',
      armadilhaBanca:
        'Inverter Atividade com Ubiquidade, ou afirmar que a lei temporária perde eficácia para fatos cometidos durante sua vigência após o fim do prazo (Art. 3º consagra expressamente sua ultratividade).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'penal-teoria-crime-erro',
      titulo: 'Teoria do Crime, Iter Criminis, Erro de Tipo & Erro de Proibição',
      subtitulo: 'Conceito Analítico Tripartido, Desistência Voluntária x Arrependimento Eficaz/Posterior e Erro Jurídico-Penal',
      artigosOuFundamentos: [
        'Conceito Tripartido (majoritário): Fato Típico + Ilícito (Antijurídico) + Culpável',
        'Art. 15 CP (Ponte de Ouro): Desistência Voluntária (interrompe execução) e Arrependimento Eficaz (impede consumação após esgotar atos) → agente responde apenas pelos atos já praticados',
        'Art. 16 CP (Ponte de Prata — Arrependimento Posterior): Crime SEM violência ou grave ameaça à pessoa + reparação integral do dano até o RECEBIMENTO da denúncia/queixa → redução de pena de 1/3 a 2/3',
        'Art. 20 CP (Erro de Tipo essencial): SEMPRE exclui o DOLO (permite punição por culpa se evitável e houver previsão culposa) | Art. 21 CP (Erro de Proibição): exclui a potencial consciência da ilicitude (culpabilidade) se inevitável; reduz pena de 1/6 a 1/3 se evitável',
      ],
      resumoDoutrinario:
        'Diferencie os marcos temporais: na Desistência Voluntária e no Arrependimento Eficaz (Art. 15), o crime NÃO se consuma por ato voluntário (não precisa ser espontâneo!) do agente. No Arrependimento Posterior (Art. 16), o crime JÁ SE CONSUMOU (sem violência/grave ameaça à pessoa) e a reparação ocorre até o RECEBIMENTO (não oferecimento!) da denúncia. Nas descriminantes putativas (Art. 20, §1º), se o erro recai sobre os pressupostos fáticos (ex.: acha que o desafeto vai sacar arma, mas era celular), aplica-se a teoria limitada da culpabilidade (isenta de pena se inevitável; culpa imprópria se evitável).',
      armadilhaBanca:
        'Dizer que o arrependimento posterior exige espontaneidade, que cabe em roubo (tem violência/grave ameaça!) ou que pode ser feito até a sentença (o limite legal do Art. 16 é o RECEBIMENTO da denúncia).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'penal-concurso-pessoas-crimes',
      titulo: 'Concurso de Pessoas (Arts. 29–31) & Concurso de Crimes (Arts. 69–71 CP)',
      subtitulo: 'Teoria Monista, Comunicabilidade de Elementares (Art. 30), Concurso Material, Formal e Crime Continuado',
      artigosOuFundamentos: [
        'Art. 29 CP (Teoria Monista/Unitária temperada): Quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, na medida de sua culpabilidade',
        'Art. 30 CP: Circunstâncias e condições de caráter pessoal NÃO se comunicam, SALVO quando ELEMENTARES do crime (ex.: particular que pratica peculato em conluio com servidor público responde por peculato se souber da condição!)',
        'Concurso Material (Art. 69): 2+ condutas → 2+ crimes = SOMA das penas (cúmulo material)',
        'Concurso Formal (Art. 70): 1 conduta → 2+ crimes = Próprio (exasperação 1/6 a 1/2) x Impróprio (desígnios autônomos → SOMA das penas) | Crime Continuado (Art. 71): 2+ condutas + mesmas condições de tempo/lugar/maneira = exasperação 1/6 a 2/3',
      ],
      resumoDoutrinario:
        'O Art. 30 do CP é clássico absoluto em provas policiais: a condição de "funcionário público" é elementar do crime de peculato (Art. 312); portanto, comunica-se ao coautor ou partícipe particular, desde que este tenha ciência dessa qualidade funcional (para evitar responsabilidade objetiva). No Concurso Formal, lembre-se da regra do "cúmulo material benéfico" (Art. 70, parágrafo único): a pena exasperada nunca pode exceder a que seria cabível pela soma simples das penas.',
      armadilhaBanca:
        'Afirmar que particular nunca responde por crime funcional próprio (como peculato ou corrupção passiva) em concurso com servidor — FALSO pelo Art. 30 do CP!',
      questoesRelacionadasIds: [],
    },
    {
      id: 'penal-extincao-punibilidade-crimes-especie',
      titulo: 'Extinção da Punibilidade, Prescrição (Arts. 107–119) & Crimes contra Dignidade Sexual / Fé Pública',
      subtitulo: 'Tabela de Prescrição do Art. 109, Redução por Idade (Art. 115), Estupro de Vulnerável e Falsidade Documental',
      artigosOuFundamentos: [
        'Art. 109 CP (Prescrição pela pena máxima): >12a = 20 anos | >8 até 12a = 16 anos | >4 até 8a = 12 anos | >2 até 4a = 8 anos | 1 até 2a = 4 anos | <1a = 3 anos',
        'Art. 115 CP: Prazos prescricionais reduzem-se pela METADE se o agente era menor de 21 anos na data do FATO ou maior de 70 anos na data da SENTENÇA (a redução não vale para violência sexual contra a mulher — Lei 15.160/2025)',
        'Súmula 593 STJ (Estupro de Vulnerável — Art. 217-A): Consentimento da vítima menor de 14 anos, experiência sexual anterior ou relacionamento amoroso são IRRELEVANTES. A pena passou a 10 a 18 anos (Lei 15.280/2025) e a lei declara ABSOLUTA a presunção de vulnerabilidade (§ 4º-A, Lei 15.353/2026)',
        'Falsidade Material (Art. 297/298 — altera a forma/suporte físico do documento) x Falsidade Ideológica (Art. 299 — documento formalmente verdadeiro, mas conteúdo/declaração falsa)',
      ],
      resumoDoutrinario:
        'A tabela do Art. 109 e o Art. 115 (redução pela metade: <21 na data do fato ou >70 na data da sentença) são alvos constantes de questões de cálculo em PCMA, PF e Polícia Penal. Nos crimes contra a fé pública, distinga Falsidade Material (falsificar/alterar documento físico, ex.: trocar foto do RG) de Falsidade Ideológica (inserir declaração falsa em documento formalmente autêntico, ex.: boletim de ocorrência com fato inventado por agente). Quanto à moeda falsa (Art. 289), a competência é da Justiça Federal; se a falsificação for grosseira, desclassifica-se para estelionato (Súmula 73 STJ — Justiça Estadual).',
      armadilhaBanca:
        'Trocar o marco etário do Art. 115 (dizer >70 anos na data do FATO — o certo é na data da SENTENÇA!) ou aplicar Súmula 73 STJ a nota bem falsificada.',
      questoesRelacionadasIds: [],
    },
  ],

  'direito-processual-penal-completo': [
    {
      id: 'cpp-acao-penal-anpp',
      titulo: 'Ação Penal (Pública e Privada) & Acordo de Não Persecução Penal (ANPP — Art. 28-A)',
      subtitulo: 'Princípios, Prazos de Decadência (6 e 12 meses), Requisitos do ANPP e Arquivamento do IP (Art. 28)',
      artigosOuFundamentos: [
        'Ação Penal Pública: Princípios da Obrigatoriedade (mitigada por transação/ANPP), Indisponibilidade, Oficialidade e Intranscendência',
        'Ação Penal Privada: Princípios da Oportunidade/Conveniência, Disponibilidade (perdão/perempção) e Indivisibilidade (renúncia a um estende-se a todos — Art. 49 CPP)',
        'Decadência (Art. 38 CPP): Prazo fatal e improrrogável de 6 meses contados do conhecimento da AUTORIA do crime (não da data do fato!). Na violência doméstica e familiar contra a mulher são 12 meses (§ 2º, Lei 15.438/2026)',
        'ANPP (Art. 28-A CPP): Infração SEM violência ou grave ameaça + pena MÍNIMA inferior a 4 anos + confissão formal e circunstanciada + não cabimento de transação penal + vedado em violência doméstica contra mulher',
      ],
      resumoDoutrinario:
        'No Pacote Anticrime (Lei 13.964/19), o ANPP (Art. 28-A) é o acordo que evita a ação penal nos casos previstos em lei. Fique atento ao critério objetivo: pena MÍNIMA inferior a 4 anos (incluídas causas de aumento e diminuição), crime sem violência ou grave ameaça, e confissão formal. É VEDADO em crimes praticados no âmbito de violência doméstica ou familiar contra a mulher ou contra o gênero feminino, bem como para agente reincidente ou que tenha se beneficiado de ANPP/transação/suspensão nos 5 anos anteriores. No arquivamento do IP (Art. 28 com interpretação conforme do STF nas ADIs 6298/6305), o MP submete a manifestação ao juiz competente e comunica vítima, investigado e autoridade policial, podendo enviar os autos à instância de revisão ministerial.',
      armadilhaBanca:
        'Dizer que o ANPP usa pena MÁXIMA de 4 anos (ERRADO: é pena MÍNIMA inferior a 4 anos!) ou que o prazo decadencial de 6 meses conta da data do fato (conta do conhecimento da autoria!).',
      questoesRelacionadasIds: [],
    },
    {
      id: 'cpp-competencia-criminal',
      titulo: 'Competência Criminal (Arts. 69 a 91 CPP & Art. 109 CF)',
      subtitulo: 'Lugar da Consumação (Resultado), Conexão/Continência, Súmulas do STJ e Justiça Federal x Estadual',
      artigosOuFundamentos: [
        'Art. 70 CPP (Competência Territorial): Em regra, pelo lugar da CONSUMAÇÃO (Teoria do Resultado — atenção: diferente do Art. 6º do CP!); na tentativa, lugar do último ato de execução',
        'Art. 70, §4º CPP (Estelionato via depósito/transferência/PIX — Lei 14.155/21): Competência do local do DOMICÍLIO DA VÍTIMA',
        'Art. 109, IV CF: Justiça Federal julga infrações em detrimento de bens, serviços ou interesses da União, suas autarquias ou empresas públicas (EXCLUÍDAS contravenções penais e sociedades de economia mista — Súmula 38 e 42 STJ)',
        'Súmula 122 STJ: Compete à Justiça Federal o processo e julgamento unificado dos crimes conexos de competência federal e estadual (prevalece a Federal; salvo Júri x Eleitoral)',
      ],
      resumoDoutrinario:
        'A Lei 14.155/2021 inseriu o §4º no Art. 70 do CPP, assunto quentíssimo em PCMA e PF: no estelionato praticado mediante depósito, cheque sem fundos ou transferência bancária/PIX, a competência territorial é do DOMICÍLIO DA VÍTIMA (se pluralidade de vítimas, fixa-se pela prevenção). Lembre-se também destas súmulas: Súmula 147 STJ (crime praticado por/contra funcionário público federal em razão das funções = Justiça Federal), tráfico internacional pelos Correios com destinatário conhecido = Justiça Federal do local de DESTINO (a Súmula 528 do STJ, que mandava para o local da apreensão, foi cancelada em 2022) e Súmula 38 STJ (contravenção penal nunca vai à Justiça Federal, salvo foro por prerrogativa).',
      armadilhaBanca:
        'Confundir a Teoria da Ubiquidade (Art. 6º CP — lei brasileira no espaço) com a Teoria do Resultado (Art. 70 CPP — competência territorial interna), ou mandar contravenção penal contra autarquia federal para a Justiça Federal.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'cpp-provas-reconhecimento-226',
      titulo: 'Teoria Geral das Provas, Provas Ilícitas & Reconhecimento de Pessoas (Art. 226 CPP / STJ)',
      subtitulo: 'Frutos da Árvore Envenenada, Fonte Independente, Exame de Corpo de Delito e Nulidade do Reconhecimento Fotográfico',
      artigosOuFundamentos: [
        'Art. 157 CPP: Provas ilícitas (e as derivadas por ilicitude por derivação) são inadmissíveis, SALVO ausência de nexo causal (fonte independente) ou descoberta inevitável',
        'Art. 158 CPP: Quando a infração deixar vestígios, é INDISPENSÁVEL o exame de corpo de delito (direto ou indireto), não podendo supri-lo a confissão do acusado',
        'Art. 155 CPP: O juiz NÃO pode fundamentar condenação exclusivamente nos elementos informativos colhidos na investigação, ressalvadas provas cautelares, não repetíveis e antecipadas',
        'Art. 226 CPP (Jurisprudência vinculante do STJ — HC 598.886): O procedimento formal de reconhecimento de pessoas (descrição prévia + alinhamento com semelhantes) é OBRIGATÓRIO sob pena de nulidade; reconhecimento fotográfico isolado não sustenta condenação',
      ],
      resumoDoutrinario:
        'O STJ mudou radicalmente a cobrança sobre o Art. 226 do CPP: antes tido como "mera recomendação", hoje o descumprimento das formalidades (descrição prévia pela vítima e colocação do suspeito ao lado de pessoas com semelhança física) gera NULIDADE da prova e não pode servir de base para condenação ou pronúncia, mesmo que confirmado em juízo sem outras provas independentes. Quanto à busca domiciliar (Art. 240/245 CPP + Tema 280 STF), o mandado judicial só se cumpre durante o DIA (Lei de Abuso de Autoridade Art. 22 §1º III fixa entre 5h e 21h); à noite só em flagrante delito, desastre, socorro ou consentimento válido e documentado do morador.',
      armadilhaBanca:
        'Afirmar que a confissão do investigado dispensa o exame de corpo de delito nos crimes que deixam vestígios (falso — Art. 158 CPP) ou que o Art. 226 CPP continua sendo mera recomendação sem nulidade.',
      questoesRelacionadasIds: [],
    },
    {
      id: 'cpp-recursos-habeas-corpus-nulidades',
      titulo: 'Nulidades Processuais, Recursos Criminais & Habeas Corpus (Arts. 563–667 CPP)',
      subtitulo: 'Pas de Nullité Sans Grief, Apelação x RESE (Prazos de 5 Dias) e Cabimento do HC',
      artigosOuFundamentos: [
        'Art. 563 CPP (Princípio do Prejuízo): Nenhum ato será declarado nulo se da nulidade não resultar prejuízo para a acusação ou para a defesa',
        'Art. 565 CPP: Nenhuma das partes poderá arguir nulidade a que haja dado causa ou para que tenha concorrido',
        'Prazos Recursais Clássicos: Apelação = 5 dias (razões em 8 dias); Recurso em Sentido Estrito (RESE — Art. 581) = 5 dias (razões em 2 dias); Embargos de Declaração = 2 dias',
        'Habeas Corpus (Art. 5º LXVIII CF / Art. 647 CPP): Ação autônoma de impugnação, gratuita, dispensa advogado, cabível para proteger liberdade de locomoção contra ilegalidade ou abuso de poder (NÃO cabe contra pena exclusivamente de multa — Súmula 693 STF)',
      ],
      resumoDoutrinario:
        'Distinguir o cabimento de Apelação (sentenças definitivas de condenação/absolvição e impronúncia) e de RESE (decisões interlocutórias listadas taxativamente no Art. 581, como rejeição da denúncia, pronúncia, indeferimento ou revogação da prisão preventiva e concessão de liberdade provisória) é essencial em provas de Polícia Civil e Federal. No Habeas Corpus, memorize as Súmulas do STF: não cabe HC quando já extinta a pena privativa de liberdade (Súmula 695), nem contra decisão condenatória a pena de multa (Súmula 693), nem contra punição disciplinar militar quanto ao mérito (Art. 142, §2º CF — mas cabe para analisar legalidade/competência!).',
      armadilhaBanca:
        'Afirmar que não cabe Habeas Corpus em hipótese alguma contra punição disciplinar militar — ERRADO! O STF admite HC para verificar pressupostos de legalidade (hierarquia, competência, tipicidade disciplinar), vedando apenas o mérito.',
      questoesRelacionadasIds: [],
    },
  ],
};
