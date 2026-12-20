import type { ProvaDiscursivaCaso } from './discursivas';

/**
 * 6 Novos Casos Práticos e Redações Militares com espelho oficial e grade de critérios
 * para CFO-PMMA, CBMMA, PMTO, PMPI, PMCE e reforço atualizado para PMMA (Lei 14.751/23 e 13.967/19).
 */
export const CASOS_DISCURSIVOS_MILITARES: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-cfo-pmma-01',
    concursoId: 'cfo-pmma',
    titulo: 'Redação / Parecer de Oficial: Lei Orgânica Nacional (14.751/23), Direitos Humanos e Uso Diferenciado da Força',
    contextoCasoPratico:
      'Como futuro Oficial Comandante de Pelotão da PMMA, você se depara com um debate institucional sobre a modernização do policiamento ostensivo no Brasil após a promulgação da Lei Federal nº 14.751/2023 e da Lei nº 13.967/2019 (extinção da prisão disciplinar administrativa). Em ocorrências críticas de alta tensão em áreas urbanas vulneráveis, parte da tropa questiona como equilibrar autoridade hierárquica, legalidade estrita e proteção dos direitos humanos.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo (25 a 30 linhas, padrão UEMA/PAES) respondendo:\n1. De que modo a hierarquia e a disciplina militares se compatibilizam com a defesa dos direitos humanos e o Estado Democrático de Direito (Lei 14.751/23 e Lei 13.967/19)?\n2. Como os princípios da legalidade, necessidade e proporcionalidade devem nortear o uso diferenciado da força no comando de tropa?\n3. Apresente duas medidas práticas de liderança e gestão operacional que reforcem a legitimidade social da Polícia Militar.',
    padraoRespostaOficial:
      'Espelho de Resposta CFO-PMMA:\n\n1. Compatibilidade Institucional: A Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023) reafirma que as corporações são instituições permanentes, força auxiliar e reserva do Exército, subordinadas aos Governadores, tendo como pilares simultâneos hierarquia, disciplina, legalidade e defesa dos direitos humanos. Já a Lei nº 13.967/2019 (confirmada pelo STF na ADI 6.595) modernizou o regime disciplinar ao vedar prisão/detenção administrativa, fortalecendo o devido processo legal e a dignidade humana sem enfraquecer a disciplina.\n\n2. Uso Diferenciado da Força: O comando responsável exige escalonamento proporcional (presença policial → verbalização → controle de contato → técnicas de submissão → instrumentos de menor potencial ofensivo → força letal como ultima ratio). Legalidade, necessidade e proporcionalidade impedem abusos e resguardam tanto o cidadão quanto o próprio policial.\n\n3. Medidas de Liderança e Legitimidade: (a) Capacitação contínua em mediação de conflitos, APH tático e abordagem legal; (b) Policiamento comunitário baseado em evidências e emprego de câmeras corporais como instrumento de transparência e proteção jurídica da tropa.',
    criteriosAvaliacao: [
      { criterio: 'Marco Legal Militar (Leis nº 14.751/2023 e 13.967/2019)', pesoMaximo: 7, descricao: 'Distinguir natureza constitucional das PMs, subordinação aos Governadores e extinção da prisão disciplinar administrativa.' },
      { criterio: 'Uso Diferenciado da Força e Direitos Humanos', pesoMaximo: 6, descricao: 'Demonstrar aplicação dos princípios da legalidade, necessidade e proporcionalidade em escala progressiva.' },
      { criterio: 'Capacidade de Gestão e Proposta Prática de Oficial', pesoMaximo: 4, descricao: 'Propor medidas exequíveis de liderança, treinamento e transparência.' },
      { criterio: 'Coesão, Coerência e Norma Culta (UEMA/PAES)', pesoMaximo: 3, descricao: 'Progressão argumentativa, clareza e correção gramatical.' },
    ],
    dicasRedacaoBanca: [
      'Nunca confunda Lei nº 14.751/2023 (PM/BM) com Lei nº 14.735/2023 (PC).',
      'Evite extremos emocionais: adote tom equilibrado, técnico e de comando constitucional.',
      'Estruture introdução com tese clara, dois parágrafos de desenvolvimento e conclusão propositiva.',
    ],
  },
  {
    id: 'discursiva-cbmma-01',
    concursoId: 'cbmma-soldado',
    titulo: 'Estudo de Caso Operacional: Combate a Incêndio Confinado, Risco de Backdraft e Protocolo XABCDE',
    contextoCasoPratico:
      'A guarnição de salvamento e combate a incêndio do CBMMA chega a um galpão comercial fechado com fumaça densa e amarelada pulsando pelas frestas da porta metálica quente. No lado externo, um trabalhador escapou do local apresentando hemorragia arterial intensa em jato no antebraço direito e queimaduras térmicas que atingem toda a cabeça/pescoço e o tronco anterior completo.',
    perguntaComando:
      'Elabore resposta técnica estruturada (20 a 30 linhas) abordando:\n1. Qual fenômeno extremo de incêndio é sinalizado pela fumaça pulsando em ambiente confinado e qual o erro tático fatal a ser evitado?\n2. Qual a sequência prioritária de atendimento à vítima externa segundo o protocolo XABCDE (PHTLS)?\n3. Qual é o percentual estimado de Superfície Corporal Queimada (SCQ) do trabalhador adulto pela Regra dos Nove de Wallace?',
    padraoRespostaOficial:
      'Espelho de Resposta CBMMA:\n\n1. Risco de Backdraft: A fumaça densa/amarelada pulsando pelas frestas em ambiente fechado rico em gases superaquecidos e pobre em oxigênio sinaliza risco iminente de BACKDRAFT (explosão por retorno de fumaça). O erro tático fatal é abrir a porta frontal diretamente sem ventilação vertical/controle prévio e resfriamento dos gases da camada superior.\n\n2. Protocolo XABCDE: Garantida a segurança da cena, inicia-se imediatamente pelo X — controle da hemorragia arterial exsanguinante (compressão direta e/ou torniquete comercial). Somente após conter o sangramento crítico seguem-se A (vias aéreas e controle cervical), B (ventilação/respiração), C (circulação/choque), D (disfunção neurológica — Glasgow) e E (exposição com prevenção de hipotermia).\n\n3. Cálculo da SCQ (Regra dos Nove em adulto): Cabeça e pescoço = 9%; tronco anterior completo = 18%. Total estimado = 27% da superfície corporal queimada (queimadura extensa exigindo reposição e encaminhamento hospitalar especializado).',
    criteriosAvaliacao: [
      { criterio: 'Identificação de Backdraft e Conduta Tática Segura', pesoMaximo: 7, descricao: 'Diferenciar backdraft de flashover e vedar abertura brusca da porta sem resfriamento/ventilação.' },
      { criterio: 'Sequência XABCDE (Prioridade ao X / Torniquete)', pesoMaximo: 7, descricao: 'Justificar o controle da hemorragia exsanguinante antes da abordagem de vias aéreas.' },
      { criterio: 'Cálculo Correto da Regra dos Nove (27%) e Rigor Técnico', pesoMaximo: 6, descricao: 'Apresentar a soma exata (9% + 18% = 27%) com clareza textual.' },
    ],
    dicasRedacaoBanca: [
      'Destaque sempre a diferença entre Backdraft (falta de O₂ + abertura súbita) e Flashover (inflamação generalizada por calor).',
      'Mostre o cálculo passo a passo da SCQ para assegurar nota integral.',
    ],
  },
  {
    id: 'discursiva-pmto-01',
    concursoId: 'pmto-soldado',
    titulo: 'Redação / Estudo de Caso PMTO: Segurança Pública, Lei 2.578/2012 e Limites da Prisão em Flagrante',
    contextoCasoPratico:
      'Durante patrulhamento ostensivo em Palmas/TO, uma guarnição da PMTO recebe informações de transeuntes apontando um suspeito que acabou de subtrair o celular de uma vítima mediante grave ameaça com arma branca e correu em direção a uma residência. Os policiais ingressam no local após fundadas razões visíveis (a vítima indicou o imóvel e ouviu-se grito de socorro), efetuam a prisão em flagrante e conduzem o autor.',
    perguntaComando:
      'No padrão FGV (20 a 30 linhas), analise o caso respondendo:\n1. A entrada dos policiais militares no imóvel sem mandado judicial foi constitucional à luz do art. 5º, XI da CF/88 e do Tema 280 do STF?\n2. Quais garantias constitucionais do preso devem ser observadas na abordagem e condução (art. 5º, LXI a LXIV da CF/88 e Súmula Vinculante 11 do STF)?\n3. Qual é o diploma estadual que rege os direitos e deveres dos policiais militares do Tocantins e por que não se aplica o Estatuto da Polícia Civil?',
    padraoRespostaOficial:
      'Espelho de Resposta PMTO:\n\n1. Licitude do Ingresso Domiciliar: Nos termos do art. 5º, XI da CF/88, admite-se a entrada sem consentimento e sem mandado a qualquer hora em caso de flagrante delito, desastre ou para prestar socorro. No caso concreto, havia fundadas razões prévias e objetivas (perseguição imediata pós-roubo, indicação da vítima e pedido de socorro), satisfazendo o Tema 280 do STF (RE 603.616).\n\n2. Garantias do Preso e Uso de Algemas: Deve-se assegurar integridade física e moral, informação do direito ao silêncio (nemo tenetur se detegere), comunicação imediata da prisão ao juiz e à família, e identificação dos responsáveis pela prisão. O uso de algemas deve respeitar a Súmula Vinculante 11 do STF (excepcionalidade: resistência, fundado receio de fuga ou perigo à integridade física, justificado por escrito).\n\n3. Regime Jurídico Específico: A PMTO rege-se pela Lei Estadual TO nº 2.578/2012 (Estatuto Militar) e pela LC TO nº 128/2021 (Organização Básica), além da Lei Federal nº 14.751/2023. Não se aplica a Lei TO nº 3.461/2019 (exclusiva da Polícia Civil do TO) nem a Lei nº 1.818/2007 (servidores civis).',
    criteriosAvaliacao: [
      { criterio: 'Art. 5º, XI CF e Tema 280 STF (Fundadas Razões)', pesoMaximo: 7, descricao: 'Explicar a exceção de flagrante e socorro com fundadas razões objetivas.' },
      { criterio: 'Garantias do Preso e Súmula Vinculante 11 STF', pesoMaximo: 6, descricao: 'Listar direito ao silêncio, comunicação imediata e requisitos para algemas.' },
      { criterio: 'Segurança Jurídica Estadual (Lei TO 2.578/12 e LC 128/21)', pesoMaximo: 4, descricao: 'Separar rigorosamente o estatuto militar do estatuto da Polícia Civil TO (3.461/19).' },
      { criterio: 'Linguagem Formal e Estrutura Argumentativa FGV', pesoMaximo: 3, descricao: 'Coesão e objetividade sem redundâncias.' },
    ],
    dicasRedacaoBanca: [
      'A FGV valoriza aplicação direta de normas ao caso concreto, evitando transcrições genéricas.',
      'Cite expressamente: SV 11 STF, Tema 280 STF, Lei TO 2.578/2012 e LC TO 128/2021.',
    ],
  },
  {
    id: 'discursiva-pmpi-01',
    concursoId: 'pmpi-soldado',
    titulo: 'Redação Dissertativa PMPI (NUCEPE): Desafios do Policiamento Ostensivo, Violência Urbana e Prevenção Social',
    contextoCasoPratico:
      'Nas cidades médias e na região metropolitana de Teresina/PI, o crescimento urbano acelerado impõe desafios complexos às forças policiais: criminalidade patrimonial, tráfico de entorpecentes, violência contra a mulher e necessidade de maior integração entre policiamento comunitário, inteligência policial e políticas públicas sociais.',
    perguntaComando:
      'Redija texto dissertativo-argumentativo (20 a 30 linhas, padrão NUCEPE/UESPI) sobre o tema: "O papel da Polícia Militar na construção de uma segurança pública cidadã no Brasil contemporâneo", contemplando a distinção constitucional entre polícia ostensiva e polícia judiciária e a importância da integração prevista no SUSP (Lei nº 13.675/2018).',
    padraoRespostaOficial:
      'Espelho de Resposta PMPI:\n\nA segurança pública, nos termos do art. 144 da CF/88, é dever do Estado e responsabilidade de todos. No modelo brasileiro, cabe às Polícias Militares o policiamento ostensivo e a preservação da ordem pública (prevenção visível e pronta resposta), enquanto às Polícias Civis compete a polícia judiciária e a apuração de infrações penais comuns (investigação). A criação do Sistema Único de Segurança Pública (SUSP — Lei nº 13.675/2018) consolidou a diretriz de integração operacional, compartilhamento de dados de inteligência e padronização estatística entre União, Estados e Municípios.\n\nNo âmbito do Piauí, o estatuto militar (Lei Estadual nº 3.808/1981) dialoga com os princípios constitucionais contemporâneos e com a vedação de prisão disciplinar administrativa (Lei Federal nº 13.967/2019). Para além da repressão qualificada, a segurança cidadã requer policiamento comunitário de proximidade, prevenção primária em parceria com escolas e conselhos locais, qualificação permanente da tropa em direitos humanos e resposta firme e acolhedora a crimes de violência doméstica.',
    criteriosAvaliacao: [
      { criterio: 'Compreensão do Tema e Art. 144 CF (PM x PC)', pesoMaximo: 6, descricao: 'Distinguir com precisão polícia ostensiva e polícia judiciária.' },
      { criterio: 'Articulação com o SUSP (Lei 13.675/2018) e Direitos Humanos', pesoMaximo: 6, descricao: 'Abordar integração de inteligência, prevenção social e proximidade comunitária.' },
      { criterio: 'Repertório Regional/Militar (Lei PI 3.808/81 ou 14.751/23)', pesoMaximo: 4, descricao: 'Contextualizar papel constitucional dos militares estaduais.' },
      { criterio: 'Coesão, Gramática e Estrutura Dissertativa', pesoMaximo: 4, descricao: 'Introdução, desenvolvimento e conclusão bem articulados.' },
    ],
    dicasRedacaoBanca: [
      'A banca NUCEPE exige progressão clara entre parágrafos e boa articulação de conectivos.',
      'Evite soluções simplistas baseadas apenas em punição; destaque integração e prevenção.',
    ],
  },
  {
    id: 'discursiva-pmce-01',
    concursoId: 'pmce-soldado',
    titulo: 'Estudo de Caso PMCE (IDECAN): Código Disciplinar (Lei 13.407/03), Lei 13.967/19 e Garantias Processuais',
    contextoCasoPratico:
      'Um Soldado da PMCE com 4 anos de serviço no comportamento "Ótimo" deixa de cumprir uma ordem legal de rotina durante a troca de turno, gerando atraso na saída da viatura. Seu superior imediato cogita aplicar de plano, sem instauração de procedimento contraditório, uma "prisão disciplinar administrativa de 4 dias" no alojamento do batalhão, alegando tratar-se de transgressão "gravíssima".',
    perguntaComando:
      'Com base na Lei Estadual CE nº 13.407/2003 (CDM-CE), na Lei Estadual CE nº 13.729/2006 e na Lei Federal nº 13.967/2019, responda de forma fundamentada:\n1. Existe a categoria de transgressão "gravíssima" no Código Disciplinar da PMCE? Quais são as classes legais?\n2. É juridicamente válida a aplicação de prisão disciplinar administrativa? Qual o fundamento federal e a posição do STF?\n3. Quais garantias processuais e qual o prazo prescricional da ação disciplinar no CDM-CE?',
    padraoRespostaOficial:
      'Espelho de Resposta PMCE:\n\n1. Classificação das Transgressões: NÃO existe a categoria "gravíssima" no CDM-CE (Lei Estadual CE nº 13.407/2003). As transgressões disciplinares classificam-se exclusivamente em leves, médias e graves (art. 14).\n\n2. Vedação de Prisão Disciplinar: É ILEGAL aplicar prisão ou detenção administrativa como sanção disciplinar. A Lei Federal nº 13.967/2019 alterou o art. 18 do Decreto-Lei nº 667/1969 vedando medidas privativas e restritivas de liberdade por transgressão disciplinar, norma declarada constitucional pelo STF na ADI 6.595. Permanecem cabíveis apenas sanções não privativas de liberdade (como advertência, repreensão, permanência/custódia substituídas conforme legislação vigente, suspensão disciplinar/demissão nos limites legais).\n\n3. Garantias e Prescrição: São indispensáveis o devido processo legal, o contraditório e a ampla defesa (art. 5º, LV da CF/88 e Lei 13.407/03), vedando-se punição "de plano" sem oitiva/defesa. Nos termos do art. 71 do CDM-CE, a ação disciplinar prescreve em 5 anos contados da data do fato.',
    criteriosAvaliacao: [
      { criterio: 'Classificação Exata do CDM-CE (Leves, Médias e Graves)', pesoMaximo: 6, descricao: 'Rejeitar a categoria inexistente "gravíssima".' },
      { criterio: 'Aplicação da Lei Federal nº 13.967/2019 e ADI 6.595 STF', pesoMaximo: 7, descricao: 'Invalidar prisão disciplinar administrativa e distinguir de prisão criminal.' },
      { criterio: 'Devido Processo Legal e Prescrição (5 anos)', pesoMaximo: 5, descricao: 'Exigir contraditório/ampla defesa e indicar prescrição quinquenal.' },
      { criterio: 'Clareza, Objetividade e Norma Padrão', pesoMaximo: 2, descricao: 'Redação técnico-administrativa impecável.' },
    ],
    dicasRedacaoBanca: [
      'A banca IDECAN adora misturar categorias do CTB ("gravíssima") com o CDM-CE.',
      'Memorize: Lei CE 13.407/03 (3 graus + prescrição em 5 anos) + Lei Federal 13.967/19 (zero prisão disciplinar).',
    ],
  },
  {
    id: 'discursiva-pmma-02',
    concursoId: 'pmma-soldado',
    titulo: 'Estudo de Caso PMMA: Crime Militar Impróprio (Art. 9º CPM) x Crime Comum e Inquérito Policial Militar',
    contextoCasoPratico:
      'Durante serviço de policiamento ostensivo em Imperatriz/MA, um Soldado da PMMA aborda um civil em via pública e, ao reagir a uma ofensa verbal, desfere coronhada causando lesão corporal grave no cidadão. A autoridade policial militar e a delegacia da Polícia Civil divergem sobre quem deve instaurar o procedimento apuratório e qual Justiça julgará o fato.',
    perguntaComando:
      'Com base no art. 9º do Código Penal Militar (com as alterações da Lei nº 13.491/2017), no art. 125, § 4º da CF/88 e na Lei Estadual MA nº 6.513/1995, responda:\n1. O crime praticado por policial militar em serviço contra civil configura crime militar? De qual espécie (próprio ou impróprio)?\n2. Qual órgão conduz o Inquérito Policial Militar (IPM) e qual Justiça é competente para julgar a lesão corporal grave?\n3. Qual seria a diferença de competência caso o fato fosse homicídio doloso contra civil?',
    padraoRespostaOficial:
      'Espelho de Resposta PMMA:\n\n1. Configuração e Espécie: SIM. Pelo art. 9º, II, "c" do CPM (e ampliação da Lei nº 13.491/2017), trata-se de crime MILITAR IMPRÓPRIO (previsto também na legislação penal comum, mas praticado por militar em serviço ou atuando em razão da função).\n\n2. Apuração e Competência: Cabe à Polícia Judiciária Militar instaurar o Inquérito Policial Militar (IPM — prazo de 40 dias se solto, prorrogável por +20, ou 20 dias se preso), nos termos do CPPM. A Justiça Militar Estadual do Maranhão é competente para julgar o crime militar de lesão corporal grave (art. 125, § 4º CF/88).\n\n3. Exceção do Homicídio Doloso contra Civil: Conforme o art. 125, § 4º da CF/88 e art. 9º, § 1º do CPM, crimes DOLOSOS contra a vida praticados por militares estaduais contra civil são julgados pelo TRIBUNAL DO JÚRI (Justiça Comum Estadual), e NÃO pela Justiça Militar Estadual.',
    criteriosAvaliacao: [
      { criterio: 'Art. 9º do CPM e Lei 13.491/2017 (Crime Militar Impróprio)', pesoMaximo: 7, descricao: 'Classificar corretamente como crime militar impróprio.' },
      { criterio: 'IPM e Prazos do CPPM', pesoMaximo: 6, descricao: 'Indicar instauração de IPM e prazos (20 dias preso / 40+20 solto).' },
      { criterio: 'Competência do Tribunal do Júri (Art. 125, § 4º CF)', pesoMaximo: 7, descricao: 'Diferenciar lesão corporal (Justiça Militar Estadual) de homicídio doloso contra civil (Júri).' },
    ],
    dicasRedacaoBanca: [
      'Atenção à distinção: militar ESTADUAL (PM/BM) x militar FEDERAL (Forças Armadas) em homicídio doloso contra civil (art. 9º §1º x §2º CPM).',
      'Não confunda estatuto militar MA (Lei 6.513/95) com estatuto da PCMA (Lei 8.508/06).',
    ],
  },
];
