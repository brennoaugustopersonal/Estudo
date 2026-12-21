import type { ProvaDiscursivaCaso } from './discursivas';
import { CONCURSOS_DATA } from './concursos';

/**
 * Gera estudos de caso / temas de redação curados para ESA, EsPCEx, PRF e
 * todas as novas carreiras estaduais (PM, CBM, CFO-PM, CFO-CBM e Polícia Penal).
 * Para concursos sem etapa discursiva (EEAR e CFN), inclui aviso explícito de treino opcional.
 */
export function completarDiscursivasNacionais(
  existentes: ProvaDiscursivaCaso[]
): ProvaDiscursivaCaso[] {
  const idsExistentes = new Set(existentes.map((d) => d.concursoId));
  const novas: ProvaDiscursivaCaso[] = [];

  const especificas: ProvaDiscursivaCaso[] = [
    {
      id: 'discursiva-esa-01',
      concursoId: 'esa-sargento',
      titulo: 'Redação ESA: O papel das Forças Armadas na defesa da soberania e na ajuda humanitária',
      contextoCasoPratico:
        'As Forças Armadas brasileiras têm atuado tanto na vigilância das fronteiras terrestres e marítimas quanto em operações subsidiárias de apoio à população em desastres climáticos e emergências sanitárias.',
      perguntaComando:
        'Redija um texto dissertativo-argumentativo (25 a 30 linhas), na norma-padrão da língua portuguesa, defendendo tese clara sobre a importância estratégica da atuação integrada das Forças Armadas na soberania nacional e no apoio humanitário à sociedade brasileira.',
      padraoRespostaOficial:
        'Estrutura recomendada: (1) Introdução contextualizando o art. 142 da CF/88 (defesa da Pátria, garantia dos poderes constitucionais e ações subsidiárias) + tese clara; (2) Desenvolvimento I abordando soberania, fronteiras, Amazônia Azul e dissuasão estratégica; (3) Desenvolvimento II destacando logística militar em operações humanitárias e defesa civil; (4) Conclusão retomando a tese com síntese e perspectiva de modernização e investimento em ciência e tecnologia de defesa.',
      criteriosAvaliacao: [
        { criterio: 'Adequação ao Tema e Estrutura Dissertativa', pesoMaximo: 3, descricao: 'Presença de introdução, desenvolvimento e conclusão com tese definida.' },
        { criterio: 'Argumentação e Repertório Cívico-Militar', pesoMaximo: 3, descricao: 'Articulação do art. 142 CF, soberania e ações subsidiárias.' },
        { criterio: 'Coesão e Coerência Textual', pesoMaximo: 2, descricao: 'Uso adequado de conectivos e progressão temática.' },
        { criterio: 'Correção Gramatical e Norma-Padrão', pesoMaximo: 2, descricao: 'Acentuação, crase, concordância, regência e pontuação.' },
      ],
      dicasRedacaoBanca: [
        'Não copie trechos dos textos motivadores.',
        'Mantenha tom formal, impessoal (3ª pessoa) e foco argumentativo objetivo.',
      ],
    },
    {
      id: 'discursiva-espcex-01',
      concursoId: 'espcex-cadete',
      titulo: 'Redação EsPCEx: Liderança ética, tecnologia e formação do oficial no século XXI',
      contextoCasoPratico:
        'No cenário geopolítico contemporâneo, conflitos híbridos, segurança cibernética e inteligência artificial transformaram a doutrina militar, exigindo oficiais tecnicamente preparados e firmes em valores éticos.',
      perguntaComando:
        'Elabore texto dissertativo-argumentativo com título (25 a 30 linhas) discutindo os desafios da liderança militar ética diante das transformações tecnológicas e da guerra informacional contemporânea.',
      padraoRespostaOficial:
        'A redação de excelência da EsPCEx apresenta título coerente, contextualização histórica ou geopolítica (transição dos conflitos clássicos para ciberespaço), tese clara de equilíbrio entre inovação tecnológica e valores eternos de hierarquia/disciplina/ética, dois argumentos bem desenvolvidos com repertório e conclusão sintética sem gírias nem soluções simplistas.',
      criteriosAvaliacao: [
        { criterio: 'Tema, Título e Estrutura', pesoMaximo: 3, descricao: 'Respeito rigoroso ao tipo dissertativo-argumentativo e título pertinente.' },
        { criterio: 'Consistência Argumentativa', pesoMaximo: 3, descricao: 'Relação lógica entre tecnologia, cibersegurança e ética de comando.' },
        { criterio: 'Coesão Interparágrafos e Coerência', pesoMaximo: 2, descricao: 'Articulação fluida entre parágrafos.' },
        { criterio: 'Domínio da Norma Culta', pesoMaximo: 2, descricao: 'Precisão vocabular e rigor sintático.' },
      ],
      dicasRedacaoBanca: [
        'Atenção ao limite mínimo e máximo de linhas — fuga ou texto curto zera a prova.',
        'Coloque título centralizado e evite ponto final no título.',
      ],
    },
    {
      id: 'discursiva-prf-policial-01',
      concursoId: 'prf-policial',
      titulo: 'Estudo de Caso PRF: Fiscalização em Rodovia Federal, Alcoolemia e Direitos Fundamentais',
      contextoCasoPratico:
        'Em operação da Polícia Rodoviária Federal na BR-101, uma equipe aborda caminhão em zigue-zague durante a madrugada. O condutor recusa o teste do etilômetro, apresenta sinais claros de alteração psicomotora e alega que não pode ser autuado sem o resultado numérico do aparelho.',
      perguntaComando:
        'Na qualidade de Policial Rodoviário Federal, redija texto dissertativo (até 30 linhas) abordando: (1) validade da autuação do art. 165-A do CTB (Tema 1.079 STF); (2) meios supletivos para comprovação do crime do art. 306 do CTB; e (3) medidas administrativas imediatas para preservação da segurança viária.',
      padraoRespostaOficial:
        'O candidato deve enfrentar os 3 tópicos na ordem do comando Cebraspe: (1) explicar que o art. 165-A é infração gravíssima autônoma (multa ×10 e suspensão 12m), julgada constitucional pelo STF no Tema 1.079 (sem violação ao nemo tenetur); (2) demonstrar que a ausência de etilômetro não impede o enquadramento penal no art. 306 quando houver sinais de alteração psicomotora documentados em termo de constatação, vídeo ou testemunhas (Res. CONTRAN); (3) detalhar recolhimento da habilitação, retenção do veículo até condutor habilitado sóbrio e encaminhamento à autoridade policial judiciária.',
      criteriosAvaliacao: [
        { criterio: 'Art. 165-A e Tema 1.079 STF', pesoMaximo: 6, descricao: 'Distinguir recusa autônoma e constitucionalidade.' },
        { criterio: 'Crime do Art. 306 e Meios Supletivos', pesoMaximo: 7, descricao: 'Citar sinais, vídeo, testemunhas e termo de constatação.' },
        { criterio: 'Medidas Administrativas e Fluxo Operacional', pesoMaximo: 5, descricao: 'Retenção/remoção, recolhimento de CNH e condução à delegacia.' },
        { criterio: 'Domínio da Modalidade Escrita', pesoMaximo: 2, descricao: 'Coesão e precisão gramatical.' },
      ],
      dicasRedacaoBanca: [
        'Padrão Cebraspe: responda a cada quesito em um parágrafo separado e objetivo.',
        'Lembre-se dos descontos por erro gramatical proporcional ao número de linhas.',
      ],
    },
    {
      id: 'discursiva-eear-opcional',
      concursoId: 'eear-sargento',
      titulo: 'Treino Opcional (Sem redação no edital EEAR): Ética e Disciplina na Aviação Militar',
      contextoCasoPratico:
        'Aviso: o edital regular da EEAR (CFS) NÃO exige prova de redação. Este tema é oferecido como treino complementar de argumentação e clareza técnica para quem também presta ESA ou EsPCEx.',
      perguntaComando:
        'Escreva um texto dissertativo curto (20 a 30 linhas) sobre a importância da padronização técnica e da disciplina operacional na segurança de voo e nas missões da Força Aérea Brasileira.',
      padraoRespostaOficial:
        'Padrão de resposta esperado:\n\n1. Introdução: apresente a tese de que a segurança de voo depende de padronização técnica e de disciplina operacional, pois a aviação militar trabalha com margem mínima de erro.\n\n2. Desenvolvimento 1 — padronização: explique que checklists, manuais técnicos e procedimentos operacionais padronizados reduzem a variação humana e permitem que qualquer especialista execute a tarefa da mesma forma, inclusive sob pressão. Cite a inspeção pré-voo e a manutenção registrada como exemplos.\n\n3. Desenvolvimento 2 — disciplina e hierarquia: relacione a hierarquia e a disciplina, bases das Forças Armadas (art. 142 da CF), ao cumprimento rigoroso das normas, à comunicação clara entre as equipes e à formação continuada dos sargentos especialistas. Mostre que o reporte voluntário de falhas faz parte da cultura de prevenção.\n\n4. Conclusão: retome a tese e proponha a manutenção do treinamento contínuo e da cultura de segurança como condição para cumprir as missões da Força Aérea sem acidentes.',
      criteriosAvaliacao: [
        { criterio: 'Estrutura e Clareza', pesoMaximo: 4, descricao: 'Parágrafos objetivos e coesos.' },
        { criterio: 'Domínio Temático', pesoMaximo: 4, descricao: 'Conexão entre disciplina e segurança de voo.' },
        { criterio: 'Norma-Padrão', pesoMaximo: 2, descricao: 'Ausência de desvios gramaticais graves.' },
      ],
      dicasRedacaoBanca: [
        'Use este treino apenas se estiver conciliando EEAR com outros concursos militares com redação.',
      ],
    },
    {
      id: 'discursiva-cfn-opcional',
      concursoId: 'cfn-fuzileiro',
      titulo: 'Treino Opcional (Sem redação no edital CFN): Espírito de Corpo e Pronto Emprego Naval',
      contextoCasoPratico:
        'Aviso: o edital regular do CFN (Soldado Fuzileiro Naval) NÃO exige prova de redação. Este tema é opcional para reforço de escrita e preparação complementar.',
      perguntaComando:
        'Redija texto curto (15 a 25 linhas) destacando o valor do treinamento físico, da disciplina e do espírito de corpo na atuação do Corpo de Fuzileiros Navais.',
      padraoRespostaOficial:
        'Padrão de resposta esperado:\n\n1. Introdução: apresente a tese de que o pronto emprego do Corpo de Fuzileiros Navais depende da combinação entre preparo físico, disciplina e espírito de corpo.\n\n2. Desenvolvimento 1 — preparo físico: explique que as operações anfíbias exigem resistência, natação e capacidade de atuar em terreno hostil logo após o desembarque, o que torna o treinamento físico contínuo uma condição de sobrevivência e de êxito da missão.\n\n3. Desenvolvimento 2 — disciplina e espírito de corpo: relacione a hierarquia e a disciplina, previstas no Estatuto dos Militares (Lei 6.880/80), à coesão da tropa, à confiança entre os combatentes e à execução precisa das ordens em situações de risco.\n\n4. Conclusão: retome a tese e destaque que o valor do fuzileiro está em manter-se pronto para ser empregado a qualquer momento, em qualquer lugar.',
      criteriosAvaliacao: [
        { criterio: 'Clareza e Objetividade', pesoMaximo: 5, descricao: 'Texto organizado e direto.' },
        { criterio: 'Norma-Padrão', pesoMaximo: 5, descricao: 'Ortografia e concordância adequadas.' },
      ],
      dicasRedacaoBanca: [
        'No CFN, priorize as 25 questões de Português e as 25 de Matemática da prova objetiva.',
      ],
    },
  ];

  for (const esp of especificas) {
    if (!idsExistentes.has(esp.concursoId)) {
      novas.push(esp);
      idsExistentes.add(esp.concursoId);
    }
  }

  for (const c of CONCURSOS_DATA) {
    if (idsExistentes.has(c.id)) continue;

    if (c.categoria === 'CBM' || c.subcategoria?.includes('Bombeiro')) {
      novas.push({
        id: `discursiva-${c.id}`,
        concursoId: c.id,
        titulo: `Caso Técnico ${c.sigla}: Prevenção de Incêndio, APH (XABCDE) e Defesa Civil`,
        contextoCasoPratico: `Em ocorrência urbana atendida pelo ${c.sigla} (${c.uf || 'BR'}), uma edificação comercial sofre princípio de incêndio em quadro elétrico com vítima apresentando sangramento arterial severo em membro superior.`,
        perguntaComando: `Na condição de integrante do ${c.sigla}, redija relatório técnico-operacional indicando: (1) classe de incêndio e agente extintor adequado (vedando agentes perigosos); (2) prioridade inicial de APH pelo protocolo XABCDE; e (3) papel preventivo da Defesa Civil (Lei nº 12.608/2012).`,
        padraoRespostaOficial: `Incêndio em equipamento energizado = Classe C (combate com CO₂ ou Pó Químico Seco; jamais água/espuma pelo risco de choque). No APH (XABCDE), prioriza-se o "X" — contenção imediata da hemorragia exsanguinante (pressão direta/torniquete) antes da via aérea. Na Defesa Civil (Lei 12.608/12), articulam-se prevenção, mitigação, preparação, resposta e recuperação, observando o princípio da precaução.`,
        criteriosAvaliacao: [
          { criterio: 'Classificação de Incêndio e Extintores', pesoMaximo: 4, descricao: 'Identificar Classe C e proibir água/espuma.' },
          { criterio: 'Protocolo XABCDE (APH)', pesoMaximo: 4, descricao: 'Priorizar controle de hemorragia grave (X).' },
          { criterio: 'Defesa Civil e Norma Culta', pesoMaximo: 2, descricao: 'Citar PNPDEC e redação técnica clara.' },
        ],
        dicasRedacaoBanca: [
          `Confira os critérios específicos de redação da banca ${c.banca}.`,
          'Estruture o texto em tópicos claros correspondentes aos 3 quesitos.',
        ],
      });
    } else if (c.categoria === 'POLICIA_PENAL') {
      novas.push({
        id: `discursiva-${c.id}`,
        concursoId: c.id,
        titulo: `Caso Prático ${c.sigla}: Disciplina Prisional, RDD e Regras de Mandela`,
        contextoCasoPratico: `Em unidade administrada pela ${c.sigla} (${c.uf || 'BR'}), servidor flagra detento provisório articulando ordens para facção criminosa externa por meio de aparelho celular clandestino.`,
        perguntaComando: `Fundamentando na LEP (Lei nº 7.210/84 atualizada pelo Pacote Anticrime), na EC nº 104/2019 e nos Direitos Humanos, discorra sobre: (1) caracterização da falta grave e do crime do art. 349-A do CP; (2) requisitos e duração máxima do RDD; e (3) preservação da dignidade da pessoa presa (Regras de Mandela).`,
        padraoRespostaOficial: `A posse/utilização de aparelho telefônico configura falta grave (art. 50, VII, LEP) e, para quem ingressa/facilita a entrada, o crime do art. 349-A do CP. O RDD (art. 52 LEP pós-Lei 13.964/19) exige decisão judicial, aplica-se inclusive a preso provisório, tem duração de até 2 anos (prorrogável conforme art. 52), cela individual e 2h/dia de banho de sol. Todo procedimento deve observar contraditório, ampla defesa e integridade física (art. 5º, XLIX, CF e Regras de Mandela).`,
        criteriosAvaliacao: [
          { criterio: 'Falta Grave e Art. 349-A CP', pesoMaximo: 3, descricao: 'Enquadramento disciplinar e penal correto.' },
          { criterio: 'Regime do RDD pós-Pacote Anticrime', pesoMaximo: 4, descricao: 'Prazo de até 2 anos, decisão judicial e preso provisório.' },
          { criterio: 'Garantias e Redação Formal', pesoMaximo: 3, descricao: 'Regras de Mandela, EC 104/19 e clareza.' },
        ],
        dicasRedacaoBanca: [
          'Destaque o prazo ATUAL do RDD (até 2 anos), nunca o antigo prazo de 360 dias.',
        ],
      });
    } else {
      novas.push({
        id: `discursiva-${c.id}`,
        concursoId: c.id,
        titulo: `Redação / Caso Prático ${c.sigla}: Policiamento Ostensivo, Lei 14.751/23 e Garantias Constitucionais`,
        contextoCasoPratico: `Durante patrulhamento ostensivo da ${c.sigla} (${c.uf || 'BR'}), uma guarnição recebe denúncia anônima sobre possível crime em residência, sem diligências prévias nem mandado judicial.`,
        perguntaComando: `Considerando a CF/88 (art. 5º, XI e art. 144), a jurisprudência do STF (Tema 280) e a Lei Orgânica Nacional nº 14.751/2023, redija análise fundamentada explicando: (1) limites do ingresso domiciliar sem mandado; (2) distinção entre crime militar e transgressão disciplinar (ADI 6.595); e (3) papel da força estadual na preservação da ordem pública.`,
        padraoRespostaOficial: `Segundo o Tema 280 do STF (RE 603.616), denúncia anônima isolada não autoriza entrada forçada em domicílio; exigem-se fundadas razões prévias documentadas. Transgressão gera responsabilidade disciplinar, enquanto o crime militar exige previsão penal. Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais. A sanção administrativa depende do regime aplicável e do devido processo. Nos termos do art. 144, §5º, CF e Lei 14.751/2023, a PM executa policiamento ostensivo e preservação da ordem, com respeito estrito às garantias fundamentais.`,
        criteriosAvaliacao: [
          { criterio: 'Inviolabilidade Domiciliar e Tema 280 STF', pesoMaximo: 4, descricao: 'Exigir fundadas razões prévias além de denúncia anônima.' },
          { criterio: 'Direito Militar (Lei 14.751/23 e ADI 6.595)', pesoMaximo: 3, descricao: 'Diferenciar transgressão disciplinar e crime militar.' },
          { criterio: 'Coesão e Norma-Padrão', pesoMaximo: 3, descricao: 'Clareza técnica conforme estilo da banca.' },
        ],
        dicasRedacaoBanca: [
          `Adapte o estilo de argumentação para a banca de referência (${c.banca}).`,
          'Cite expressamente o art. 5º, XI da CF, Tema 280 STF e Lei 14.751/2023.',
        ],
      });
    }
    idsExistentes.add(c.id);
  }

  return [...existentes, ...novas];
}
