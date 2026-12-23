import type { ProvaDiscursivaCaso } from './discursivas';

/** Um caso para cada família de carreira. Serve a qualquer estado. */
const CASOS_POR_FAMILIA: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-geral-cbm',
    concursoId: 'cbmma-soldado', para: ['CBM'],
    titulo: 'Bombeiro: incêndio em quadro elétrico e vítima com hemorragia',
    contextoCasoPratico:
      'Uma loja tem princípio de incêndio no quadro elétrico, ainda energizado. Uma pessoa que tentou apagar o fogo cortou o braço e perde muito sangue. Funcionários querem jogar água no quadro.',
    perguntaComando:
      'Na condição de bombeiro militar, redija relatório em 20 a 30 linhas que indique: (1) a classe do incêndio e o agente extintor adequado; (2) a prioridade no atendimento da vítima pelo protocolo XABCDE; e (3) a ação da Defesa Civil depois da ocorrência, conforme a Lei 12.608/2012.',
    padraoRespostaOficial:
      '1. Fogo em equipamento energizado é classe C. O agente deve ser não condutor, como dióxido de carbono ou pó químico. Água e espuma ficam proibidas enquanto houver energia, pelo risco de choque. Desligada a energia, o fogo passa a ser tratado conforme o material que queima, em geral classe A.\n\n2. No XABCDE, a letra X vem primeiro: controle da hemorragia exsanguinante por pressão direta e, se não bastar, torniquete. Só depois se avaliam via aérea, ventilação, circulação, estado neurológico e exposição. Antes de tudo, a guarnição garante a segurança da cena.\n\n3. A Política Nacional de Proteção e Defesa Civil abrange prevenção, mitigação, preparação, resposta e recuperação. Após a ocorrência, cabem a vistoria da edificação, a interdição se houver risco e a orientação sobre a instalação elétrica.',
    criteriosAvaliacao: [
      { criterio: 'Classe do incêndio e extintor', pesoMaximo: 4, descricao: 'Classe C, dióxido de carbono ou pó químico, sem água nem espuma.' },
      { criterio: 'Atendimento XABCDE', pesoMaximo: 4, descricao: 'Controle da hemorragia por pressão direta ou torniquete antes da via aérea.' },
      { criterio: 'Defesa Civil', pesoMaximo: 2, descricao: 'Prevenção, mitigação, preparação, resposta e recuperação.' },
    ],
    dicasRedacaoBanca: ['Use um parágrafo para cada item do comando.', 'Explique o motivo da proibição da água. Só citar a classe não basta.'],
  },
  {
    id: 'discursiva-geral-cbm-02',
    concursoId: 'cbmma-soldado', para: ['CBM'],
    titulo: 'Bombeiro: incêndio em casa noturna e triagem de vítimas',
    contextoCasoPratico:
      'Uma casa noturna com 300 pessoas pega fogo. O forro libera fumaça escura, a temperatura sobe depressa e há uma porta fechada de onde sai fumaça em pulsos. A única saída está parcialmente bloqueada. Do lado de fora, a guarnição encontra 25 vítimas e só uma ambulância.',
    perguntaComando:
      'Em 20 a 30 linhas, responda: (1) a diferença entre flashover e backdraft e qual deles a porta fechada indica; (2) como classificar as vítimas pelo método START; e (3) qual é o papel do Corpo de Bombeiros na prevenção desse tipo de tragédia, conforme a Lei 13.425/2017.',
    padraoRespostaOficial:
      '1. Flashover é a generalização do incêndio: o calor acumulado inflama quase ao mesmo tempo os materiais do ambiente, que tem oxigênio. Backdraft é a explosão da fumaça em ambiente fechado e pobre em oxigênio, quando a entrada de ar encontra gases aquecidos. Fumaça saindo em pulsos por frestas de porta fechada indica risco de backdraft. A porta não deve ser aberta sem ventilação controlada, de preferência no ponto alto, e linha de mangueira pronta.\n\n2. No START, quem anda recebe a cor verde. Quem não respira mesmo após a abertura da via aérea recebe a cor preta; se voltar a respirar, vermelha. Respiração acima de 30 por minuto, perfusão ruim, com enchimento capilar acima de 2 segundos ou sem pulso radial, ou incapacidade de cumprir ordens simples levam à cor vermelha. Os demais ficam na amarela. As vítimas vermelhas são transportadas primeiro.\n\n3. A Lei 13.425/2017, editada após o incêndio da boate Kiss, traz diretrizes gerais de prevenção e combate a incêndio em locais de reunião de público. Cabe ao Corpo de Bombeiros Militar planejar, analisar, avaliar, vistoriar, aprovar e fiscalizar as medidas de prevenção, sem prejuízo das atribuições do município no licenciamento.',
    criteriosAvaliacao: [
      { criterio: 'Flashover e backdraft', pesoMaximo: 4, descricao: 'Generalização com oxigênio de um lado; explosão da fumaça com entrada de ar de outro.' },
      { criterio: 'Triagem START', pesoMaximo: 4, descricao: 'Verde, amarela, vermelha e preta conforme marcha, respiração, perfusão e consciência.' },
      { criterio: 'Prevenção na Lei 13.425/2017', pesoMaximo: 2, descricao: 'Análise, vistoria, aprovação e fiscalização das medidas de prevenção.' },
    ],
    dicasRedacaoBanca: ['Diga qual sinal do enunciado levou você ao backdraft.', 'Na triagem, siga a ordem: anda, respira, perfusão, ordens simples.'],
  },
  {
    id: 'discursiva-geral-cbm-03',
    concursoId: 'cbmma-soldado', para: ['CBM'],
    titulo: 'Bombeiro: afogamento em represa',
    contextoCasoPratico:
      'Em uma represa sem guarda-vidas, um jovem se afoga a 15 metros da margem. Um amigo quer pular para buscá-lo. A guarnição retira a vítima da água cinco minutos depois. Ela não responde e não respira.',
    perguntaComando:
      'Em 20 a 30 linhas, responda: (1) como deve ser a abordagem da vítima na água, da opção mais segura para a mais arriscada; (2) como iniciar a reanimação e por que o afogado recebe ventilação desde o começo; e (3) que medidas preventivas recomendar para o local.',
    padraoRespostaOficial:
      '1. A segurança do socorrista vem primeiro. O amigo deve ser impedido de entrar. A ordem é orientar a vítima pela voz, alcançá-la com vara ou galho, lançar corda ou flutuador, usar embarcação e só por último entrar na água, com equipamento e técnica. A vítima em pânico pode afogar quem se aproxima.\n\n2. No afogamento, a parada decorre da falta de oxigênio. Por isso, o profissional treinado abre a via aérea e faz as ventilações iniciais antes das compressões, seguindo com ciclos de 30 compressões para 2 ventilações. As compressões têm de 5 a 6 centímetros no adulto e ritmo de 100 a 120 por minuto. O desfibrilador é usado assim que disponível, com o tórax seco. Não se tenta retirar água dos pulmões com compressão do abdome, porque isso atrasa o socorro e favorece vômito e aspiração. A vítima deve ser aquecida e levada ao hospital mesmo se recuperar a respiração.\n\n3. Cabem sinalização de profundidade e de proibição, boias e cordas em pontos visíveis, guarda-vidas em dias de maior movimento, supervisão de crianças e campanhas com a Defesa Civil e o município.',
    criteriosAvaliacao: [
      { criterio: 'Abordagem segura na água', pesoMaximo: 3, descricao: 'Voz, alcance, lançamento, embarcação e entrada na água por último.' },
      { criterio: 'Reanimação do afogado', pesoMaximo: 5, descricao: 'Ventilações iniciais pela falta de oxigênio, ciclos de 30 por 2 e desfibrilador.' },
      { criterio: 'Prevenção no local', pesoMaximo: 2, descricao: 'Sinalização, boias, guarda-vidas e campanhas educativas.' },
    ],
    dicasRedacaoBanca: ['Explique a causa da parada: é ela que justifica começar pela ventilação.', 'Não sugira manobras para tirar água do pulmão.'],
  },
  {
    id: 'discursiva-geral-pp',
    concursoId: 'policia-penal', para: ['POLICIA_PENAL'],
    titulo: 'Polícia Penal: celular na cela, falta grave e RDD',
    contextoCasoPratico:
      'Em revista, um policial penal encontra um celular com um preso provisório. Mensagens mostram que ele dava ordens a uma facção fora do presídio. A direção quer transferi-lo de imediato, por decisão própria, para o regime disciplinar diferenciado.',
    perguntaComando:
      'Em 20 a 30 linhas, responda: (1) qual é a consequência disciplinar da posse do celular e quem comete o crime do art. 349-A do Código Penal; (2) se a direção pode impor sozinha o regime disciplinar diferenciado, a quem ele se aplica e por quanto tempo; e (3) quais garantias do preso devem ser respeitadas.',
    padraoRespostaOficial:
      '1. A posse, o uso ou o fornecimento de aparelho telefônico é falta grave (art. 50, VII, da LEP). O crime do art. 349-A do CP alcança quem ingressa, promove, intermedeia, auxilia ou facilita a entrada do aparelho sem autorização legal. A apuração da falta exige procedimento com defesa.\n\n2. A direção não pode impor o regime sozinha. A inclusão depende de decisão fundamentada do juiz, após requerimento da autoridade administrativa e manifestação do Ministério Público e da defesa (art. 54 da LEP). O regime alcança presos provisórios e condenados, nacionais ou estrangeiros, e a suspeita fundada de envolvimento com organização criminosa autoriza a medida (art. 52, § 1º). A duração máxima é de até dois anos, sem prejuízo de repetição por nova falta grave. O isolamento preventivo decretado pela autoridade administrativa limita-se a dez dias (art. 60).\n\n3. Devem ser respeitados o contraditório e a ampla defesa, a integridade física e moral do preso (art. 5º, XLIX, da Constituição), a proibição de sanção coletiva e as Regras de Mandela, que vedam tratamento cruel e isolamento prolongado sem controle.',
    criteriosAvaliacao: [
      { criterio: 'Falta grave e art. 349-A', pesoMaximo: 3, descricao: 'Art. 50, VII, da LEP para o preso; crime para quem facilita a entrada do aparelho.' },
      { criterio: 'Regime disciplinar diferenciado', pesoMaximo: 4, descricao: 'Decisão judicial, preso provisório ou condenado e duração de até dois anos.' },
      { criterio: 'Garantias do preso', pesoMaximo: 3, descricao: 'Defesa, integridade física e moral e Regras de Mandela.' },
    ],
    dicasRedacaoBanca: ['O prazo atual é de até dois anos. O limite de 360 dias é da redação antiga.', 'Separe o que a direção pode fazer do que depende do juiz.'],
  },
  {
    id: 'discursiva-geral-pm',
    concursoId: 'pmma-soldado', para: ['PM'],
    titulo: 'Polícia Militar: denúncia anônima e entrada em domicílio',
    contextoCasoPratico:
      'Durante o patrulhamento, uma guarnição recebe denúncia anônima de que há drogas em uma casa. Sem outra diligência e sem mandado, os policiais entram no imóvel. Um dos militares havia se recusado a participar e agora responde a procedimento disciplinar.',
    perguntaComando:
      'Em 20 a 30 linhas, responda: (1) se a entrada no domicílio foi lícita, à luz do art. 5º, XI, da Constituição e do Tema 280 do STF; (2) qual é a diferença entre transgressão disciplinar e crime militar; e (3) qual é a função constitucional da Polícia Militar.',
    padraoRespostaOficial:
      '1. A entrada foi ilícita. O Tema 280 do STF (RE 603.616) admite a entrada forçada sem mandado, mesmo à noite, apenas quando há fundadas razões, justificadas depois, de que ocorre flagrante dentro da casa. Denúncia anônima isolada, sem verificação prévia, não basta. O ato pode gerar nulidade da prova e responsabilidade disciplinar, civil e penal do agente.\n\n2. A transgressão é a violação do dever funcional prevista no regulamento disciplinar, apurada pela administração com contraditório e ampla defesa. O crime militar é o fato definido em lei penal, nas hipóteses do art. 9º do CPM, julgado pela Justiça Militar, ressalvada a competência do júri nos crimes dolosos contra a vida de civil. O militar não deve cumprir ordem manifestamente criminosa. A ADI 6.595 declarou inconstitucional a Lei 13.967/2019, que vedava a prisão disciplinar.\n\n3. Cabem à Polícia Militar a polícia ostensiva e a preservação da ordem pública (art. 144, § 5º, da Constituição). A Lei 14.751/2023 traz normas gerais de organização. A apuração de infrações penais comuns é da polícia civil.',
    criteriosAvaliacao: [
      { criterio: 'Domicílio e Tema 280', pesoMaximo: 4, descricao: 'Fundadas razões anteriores à entrada; denúncia anônima isolada não basta.' },
      { criterio: 'Transgressão e crime militar', pesoMaximo: 3, descricao: 'Regulamento disciplinar de um lado, art. 9º do CPM de outro.' },
      { criterio: 'Função constitucional', pesoMaximo: 3, descricao: 'Polícia ostensiva e preservação da ordem pública, art. 144, § 5º.' },
    ],
    dicasRedacaoBanca: ['Comece pela resposta e depois fundamente.', 'Cite o tema do STF e explique o que ele exige.'],
  },
];

/** Acrescenta os casos das Forças Armadas, da PRF e os que servem a uma família de carreiras. */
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
        'O candidato deve enfrentar os 3 tópicos na ordem do comando Cebraspe: (1) explicar que o art. 165-A é infração gravíssima autônoma (multa ×10 e suspensão de 12 meses), julgada constitucional pelo STF no Tema 1.079, e que, havendo pelo menos dois sinais de alteração, como no caso, a autuação passa a ser pelo art. 165, com as mesmas penalidades (Resolução CONTRAN nº 1.031/2026, art. 8º, §§ 1º e 2º); (2) demonstrar que a ausência de etilômetro não impede o enquadramento penal no art. 306 quando houver sinais de alteração psicomotora documentados em termo de constatação, vídeo ou testemunhas (Resolução nº 1.031/2026, arts. 3º, § 4º, 7º e 9º); (3) detalhar a retenção do veículo até condutor habilitado, também fiscalizado, ou o depósito, e o encaminhamento à polícia judiciária. O CTB prevê o recolhimento da habilitação, mas o art. 12 da resolução diz que o agente não o promove.',
      criteriosAvaliacao: [
        { criterio: 'Art. 165-A e Tema 1.079 STF', pesoMaximo: 6, descricao: 'Explicar a recusa autônoma, a constitucionalidade e a passagem ao art. 165 quando há dois sinais.' },
        { criterio: 'Crime do Art. 306 e Meios Supletivos', pesoMaximo: 7, descricao: 'Citar sinais, vídeo, testemunhas e termo de constatação.' },
        { criterio: 'Medidas Administrativas e Fluxo Operacional', pesoMaximo: 5, descricao: 'Retenção ou depósito do veículo e condução à delegacia.' },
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

  return [...existentes, ...novas, ...CASOS_POR_FAMILIA];
}
