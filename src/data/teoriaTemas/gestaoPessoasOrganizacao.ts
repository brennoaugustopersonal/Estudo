import { aula } from './construtor';

const disciplina = 'administracao-geral';
const EDITAL = 'Editais 01 e 02/2026 do Governo do Maranhão (FCC): administração e gestão de pessoas';

/** Pessoas, cultura, comportamento e comunicação nas organizações. */
export const AULAS_GESTAO_PESSOAS = [
  aula({
    id: 'rh-recrutamento-treinamento-desempenho',
    titulo: 'Recrutamento, Seleção, Cargos, Salários, Treinamento e Avaliação de Desempenho',
    subtitulo: 'Do anúncio da vaga ao feedback: técnicas, vantagens e erros de avaliação',
    disciplina,
    base: [EDITAL, 'Constituição Federal, art. 37, II (concurso público) e art. 41 (estabilidade)', 'Chiavenato: agregar, aplicar, recompensar, desenvolver, manter e monitorar pessoas'],
    resumo:
      'Recrutar atrai candidatos; selecionar compara e escolhe. Treinar prepara para o cargo de hoje; desenvolver prepara para o futuro. Avaliar serve para melhorar o trabalho, e não só para punir ou premiar.',
    secoes: [
      ['Recrutamento', 'Interno: aproveita quem já está na casa, por promoção ou transferência. É mais rápido e barato, motiva e tem risco menor; por outro lado, limita ideias novas e pode gerar conflito. Externo: busca no mercado. Traz experiência e renovação, mas custa mais, demora e pode frustrar os atuais. Misto combina os dois. No serviço público, o cargo efetivo exige concurso; por isso, subir para outra carreira por seleção interna é inconstitucional.', ['Súmula Vinculante 43: é inconstitucional prover cargo de carreira diferente sem novo concurso.']],
      ['Seleção', 'Compara o perfil exigido com o do candidato. Técnicas: análise de currículo, entrevista (livre, dirigida ou estruturada), prova de conhecimento, prova prática, teste psicológico, dinâmica de grupo e simulação. Entrevista estruturada, com as mesmas perguntas para todos, reduz o viés. Entrevista por competências pede exemplos reais de comportamento passado. Validade é medir o que se quer; precisão é obter resultado parecido ao repetir a medida.', ['Seleção é decisão da área que receberá a pessoa; o RH dá apoio técnico.']],
      ['Cargos e salários', 'Descrever o cargo é listar o que se faz, como e por quê. Analisar o cargo é levantar o que ele exige: requisitos mentais, físicos, responsabilidades e condições de trabalho. Avaliar cargos é comparar seu valor relativo para montar a estrutura salarial, por escalonamento, categorias, pontos ou comparação de fatores. Remuneração total = salário + incentivos + benefícios. Benefício pode ser legal (férias, 13º) ou espontâneo (plano de saúde).', ['Descrição: tarefas. Análise: requisitos.', 'Equilíbrio interno compara cargos da casa; externo, o mercado.']],
      ['Treinamento e desenvolvimento', 'O ciclo tem quatro etapas: diagnóstico de necessidades, desenho, execução e avaliação. Diagnosticar exige olhar a organização, a tarefa e a pessoa. Kirkpatrick avalia em quatro níveis: reação (gostou?), aprendizado (aprendeu?), comportamento (usa no trabalho?) e resultado (melhorou o serviço?). Métodos: no posto de trabalho, sala, rodízio, orientação de mentor e educação a distância. A gestão do conhecimento registra e compartilha o que as pessoas sabem.', ['Conhecimento tácito está na experiência; explícito, no documento.']],
      ['Avaliação de desempenho', 'Métodos: escala gráfica (fatores com notas), escolha forçada (frases que descrevem o avaliado), incidentes críticos (fatos muito bons ou muito ruins), comparação aos pares, administração por objetivos e avaliação 360 graus. Erros comuns: efeito halo (uma qualidade contamina tudo), horn (um defeito contamina tudo), tendência central, leniência, severidade e recenticidade. O feedback descreve fatos, é específico e indica o próximo passo.', ['Escala gráfica é simples, mas sofre com o efeito halo.', '360 graus: chefe, colegas, equipe e a própria pessoa.']],
    ],
    tabela: {
      titulo: 'Recrutamento interno x externo',
      colunas: ['Ponto', 'Interno', 'Externo'],
      linhas: [['Custo e tempo', 'Menores', 'Maiores'], ['Motivação dos atuais', 'Aumenta', 'Pode cair'], ['Ideias novas', 'Poucas', 'Muitas'], ['Risco de erro', 'Menor: pessoa conhecida', 'Maior']],
    },
    mnemonicos: [['DDEA', 'Diagnóstico, Desenho, Execução, Avaliação', 'Ciclo do treinamento.'], ['RACR', 'Reação, Aprendizado, Comportamento, Resultado', 'Níveis de Kirkpatrick.']],
    dicas: ['Efeito halo é positivo; horn é o lado negativo.', 'Quem avalia só o último mês comete recenticidade.'],
    pegadinhas: [['Recrutar é atrair.', 'Dizer que recrutamento é a escolha do candidato.'], ['Escolha forçada usa frases.', 'Confundir com escala gráfica, que usa notas por fator.'], ['Desenvolvimento olha o futuro.', 'Tratar como sinônimo de treinamento.']],
    armadilha: 'Descrição e análise de cargos vêm juntas, mas não são iguais: a primeira diz o que se faz; a segunda, o que se exige de quem faz.',
    exemplo: { titulo: 'Qual erro o chefe cometeu?', cenario: 'Uma servidora muito pontual recebeu nota máxima em todos os itens, inclusive em conhecimento técnico, que o chefe não verificou.', passos: ['Uma qualidade visível: a pontualidade.', 'Ela influenciou fatores sem relação.', 'Não é leniência, porque os colegas receberam notas variadas.'], conclusao: 'É efeito halo. Definir evidência para cada fator reduz o erro.' },
    quiz: [
      ['Medir se o servidor usa no trabalho o que aprendeu no curso é avaliar, em Kirkpatrick, o nível de:', ['Reação', 'Aprendizado', 'Comportamento', 'Resultado'], 2, 'É a transferência para a prática.'],
      ['Vantagem típica do recrutamento externo:', ['Rapidez', 'Baixo custo', 'Renovação de ideias', 'Menor risco'], 2, 'As demais são do interno.'],
    ],
  }),
  aula({
    id: 'rh-competencias-qvt-assedio-seguranca',
    titulo: 'Gestão por Competências, Qualidade de Vida, Saúde, Segurança e Prevenção do Assédio',
    subtitulo: 'CHA, modelos de QVT, rotatividade, absenteísmo, férias e frequência, assédio moral e sexual',
    disciplina,
    base: [EDITAL, 'Código Penal, art. 216-A (assédio sexual) e art. 147-A (perseguição)', 'Lei nº 14.540/2023: prevenção e enfrentamento ao assédio sexual na administração pública'],
    resumo:
      'Competência é saber, saber fazer e querer fazer, aplicados ao trabalho. Qualidade de vida não é ginástica na sexta-feira: envolve condições, autonomia, reconhecimento e respeito. Assédio é o oposto disso e exige acolhimento e apuração.',
    secoes: [
      ['Competências', 'CHA reúne conhecimento (saber), habilidade (saber fazer) e atitude (querer fazer). Competência só se mostra na prática, quando gera resultado. Pode ser individual, gerencial, técnica ou organizacional; a organizacional essencial (Prahalad e Hamel) diferencia a instituição. O processo: mapear as competências necessárias, inventariar as que existem, medir a lacuna, capacitar ou captar, acompanhar. A lacuna é a diferença entre o necessário e o disponível.', ['Lacuna grande e importância alta: prioridade de capacitação.']],
      ['Qualidade de vida no trabalho', 'Walton lista oito fatores: compensação justa, condições seguras, uso e desenvolvimento das capacidades, oportunidade de crescimento, integração social, direitos (constitucionalismo), trabalho e espaço total de vida e relevância social. Hackman e Oldham explicam a motivação pelo desenho do cargo: variedade, identidade e significado da tarefa, autonomia e feedback. Ampliação do cargo acrescenta tarefas do mesmo nível; enriquecimento acrescenta responsabilidade e decisão.', ['Ampliação é horizontal; enriquecimento é vertical.']],
      ['Rotinas de pessoal', 'Rotatividade (turnover) é a entrada e a saída de pessoas em relação ao quadro médio. Absenteísmo é a ausência no horário de trabalho, por falta, atraso ou licença. A frequência registrada sustenta pagamento, férias e licenças. No serviço público, férias, licenças e jornada seguem o estatuto do ente. Índice alto pede causa antes de punição: doença, chefia, carga ou transporte.', ['Turnover = [(admissões + desligamentos) ÷ 2] ÷ quadro médio × 100.']],
      ['Saúde e segurança', 'Riscos ocupacionais: físicos (ruído, calor), químicos (poeira, solvente), biológicos (vírus, bactéria), ergonômicos (postura, repetição, pressão) e de acidentes (máquina, eletricidade). A hierarquia de controle começa por eliminar o risco, passa por substituir, isolar e organizar o trabalho, e termina no equipamento de proteção individual. Acidente de trabalho inclui o de trajeto e a doença ocupacional.', ['EPI é a última barreira, e não a primeira.', 'Estresse e sobrecarga também são riscos.']],
      ['Assédio moral e sexual', 'Assédio moral é a conduta abusiva, em regra repetida, que humilha, isola ou constrange. Pode ser do chefe, de colegas ou da equipe contra o chefe. Cobrar meta com respeito não é assédio. Assédio sexual, no Código Penal, é constranger alguém com intuito de obter vantagem ou favorecimento sexual, valendo-se de superioridade hierárquica ou ascendência. Um só ato pode bastar. A Lei nº 14.540/2023 criou programa de prevenção em toda a administração pública, com capacitação, canais e proteção a quem denuncia.', ['Registre data, local, falas e testemunhas; procure a ouvidoria ou a comissão.', 'O assédio sexual não depende de contato físico.']],
    ],
    tabela: {
      titulo: 'Assédio ou gestão?',
      colunas: ['Situação', 'Enquadramento'],
      linhas: [['Cobrar prazo com educação e critério igual para todos', 'Gestão'], ['Expor o erro do servidor em grupo, toda semana, com apelidos', 'Assédio moral'], ['Condicionar promoção a encontro íntimo', 'Assédio sexual'], ['Retirar todas as tarefas de alguém para isolá-lo', 'Assédio moral']],
    },
    mnemonicos: [['CHA', 'Conhecimento, Habilidade, Atitude', 'Os três elementos da competência.'], ['FQBEA', 'Físico, Químico, Biológico, Ergonômico, Acidentes', 'Os cinco grupos de risco.']],
    dicas: ['Enriquecer é dar mais decisão, e não mais tarefa.', 'Na prova, diploma sozinho não é competência.'],
    pegadinhas: [['Assédio moral pode vir de colegas.', 'Dizer que só chefe assedia.'], ['Ruído é risco físico.', 'Classificar ruído como ergonômico.'], ['Autonomia é parte do cargo motivador.', 'Reduzir qualidade de vida a benefícios.']],
    armadilha: 'O crime de assédio sexual do art. 216-A exige superioridade hierárquica ou ascendência. Entre colegas do mesmo nível, a conduta pode ser importunação sexual e infração disciplinar.',
    exemplo: { titulo: 'Lacuna de competência', cenario: 'O setor de contratos precisa de cinco pessoas que dominem pesquisa de preços. Só duas dominam.', passos: ['Necessário: 5. Disponível: 2. Lacuna: 3.', 'Verificar se há quem possa aprender: capacitação.', 'Se não houver, captar por remoção ou concurso.', 'Medir de novo depois de seis meses.'], conclusao: 'A capacitação nasce da lacuna, e não do catálogo de cursos disponível.' },
    quiz: [
      ['Dar ao servidor mais poder de decisão sobre o próprio trabalho é:', ['Rodízio', 'Ampliação de cargo', 'Enriquecimento de cargo', 'Padronização'], 2, 'O cargo cresce na vertical.'],
      ['Primeira opção na hierarquia de controle de riscos:', ['EPI', 'Eliminar o risco', 'Sinalizar', 'Pagar adicional'], 1, 'O EPI é a última barreira.'],
    ],
  }),
  aula({
    id: 'adm-cultura-clima-mudanca-aprendizagem',
    titulo: 'Cultura, Clima, Mudança e Aprendizagem Organizacional',
    subtitulo: 'Níveis de Schein, Lewin, Kotter, resistência, cinco disciplinas de Senge e espiral do conhecimento',
    disciplina,
    base: [EDITAL, 'Edgar Schein, Kurt Lewin, John Kotter, Peter Senge, Nonaka e Takeuchi'],
    resumo:
      'Cultura é o jeito aprendido de fazer as coisas; clima é como as pessoas se sentem agora. Mudar um sistema é rápido, mudar a cultura demora. Aprender, para a organização, é mudar a forma de agir depois do erro.',
    secoes: [
      ['Cultura', 'Schein descreve três níveis. Artefatos: o que se vê, como layout, roupa, linguagem e rituais. Valores compartilhados: o que se declara como certo. Pressupostos básicos: crenças profundas e inconscientes, o núcleo da cultura. Há cultura dominante e subculturas de áreas ou profissões. Cultura forte orienta sem precisar de regra, mas também resiste à mudança.', ['Quanto mais fundo o nível, mais difícil mudar.']],
      ['Clima', 'É a percepção coletiva sobre o ambiente de trabalho num período. Reflete chefia, comunicação, reconhecimento, condições e justiça. Mede-se por pesquisa com sigilo, devolução dos resultados e plano de ação. Pesquisa sem retorno piora o clima. O clima é efeito visível; a cultura ajuda a explicá-lo. Pode haver cultura forte e clima ruim ao mesmo tempo.', ['Clima é fotografia; cultura é a história da família.']],
      ['Mudança', 'Lewin: descongelar (criar a necessidade), mudar (novos hábitos) e recongelar (firmar). Kotter propõe oito passos: urgência, coalizão, visão, comunicação, remoção de barreiras, vitórias de curto prazo, consolidação e fixação na cultura. Resistência nasce de medo, perda de poder, falta de informação ou más experiências. Participação e comunicação reduzem a resistência; imposição é rápida e gera custo depois.', ['Resistência também informa: pode apontar falha no plano.']],
      ['Aprendizagem', 'Senge descreve cinco disciplinas: domínio pessoal, modelos mentais, visão compartilhada, aprendizagem em equipe e pensamento sistêmico, a quinta, que integra as outras. Argyris distingue o ciclo simples, que corrige o erro sem rever a regra, do ciclo duplo, que questiona a própria regra. Benchmarking é aprender comparando-se com quem faz melhor. Para que a equipe aprenda, o erro precisa poder ser contado: onde quem relata é punido, o problema se repete em silêncio e ninguém corrige a causa.', ['Ciclo duplo: “estamos fazendo a coisa certa?”']],
      ['Conhecimento', 'Nonaka e Takeuchi mostram quatro conversões. Socialização: tácito para tácito, como aprender ao lado de alguém. Externalização: tácito para explícito, como escrever o manual do que se faz. Combinação: explícito para explícito, como juntar relatórios. Internalização: explícito para tácito, quando a leitura vira prática. A saída de um servidor experiente sem registro é perda de memória da instituição.', ['Manual escrito pela equipe: externalização.']],
    ],
    tabela: {
      titulo: 'Espiral do conhecimento (SECI)',
      colunas: ['Conversão', 'De → para', 'Exemplo'],
      linhas: [['Socialização', 'Tácito → tácito', 'Acompanhar um colega no atendimento'], ['Externalização', 'Tácito → explícito', 'Escrever o passo a passo'], ['Combinação', 'Explícito → explícito', 'Reunir manuais num portal'], ['Internalização', 'Explícito → tácito', 'Praticar até dominar']],
    },
    mnemonicos: [['SECI', 'Socialização, Externalização, Combinação, Internalização', 'A ordem da espiral.'], ['AVP', 'Artefatos, Valores, Pressupostos', 'Do visível ao profundo, em Schein.']],
    dicas: ['Se dá para ver ou ouvir, é artefato.', 'O pensamento sistêmico é a quinta disciplina de Senge.'],
    pegadinhas: [['Pressupostos são o nível mais profundo.', 'Colocar os valores no nível mais profundo.'], ['Recongelar é estabilizar o novo.', 'Achar que é voltar ao que era.'], ['Clima se mede por pesquisa.', 'Dizer que clima e cultura são sinônimos.']],
    armadilha: 'Trocar o nome do setor, o logotipo e os móveis muda artefatos. A cultura continua igual se os pressupostos não mudarem.',
    exemplo: { titulo: 'O sistema novo que ninguém usa', cenario: 'O órgão implantou processo eletrônico, mas os servidores imprimem tudo “por segurança”.', passos: ['O artefato mudou: há sistema novo.', 'O pressuposto ficou: “só vale o que está no papel”.', 'Faltou descongelar: explicar o porquê, treinar e mostrar uma vitória rápida.'], conclusao: 'O problema é de cultura e de gestão da mudança, e não de tecnologia.' },
    quiz: [
      ['Registrar num manual o que um servidor experiente sabe fazer é:', ['Socialização', 'Externalização', 'Combinação', 'Internalização'], 1, 'O conhecimento tácito vira explícito.'],
      ['Em Schein, a disposição dos móveis e as roupas são:', ['Pressupostos', 'Valores', 'Artefatos', 'Normas legais'], 2, 'É o nível visível.'],
    ],
  }),
  aula({
    id: 'adm-comportamento-equipes-conflitos-decisao',
    titulo: 'Comportamento Organizacional: Percepção, Equipes, Conflito, Poder e Decisão',
    subtitulo: 'Grupos e equipes, Tuckman, estilos de Thomas-Kilmann, fontes de poder e vieses',
    disciplina,
    base: [EDITAL, 'Robbins: “Comportamento Organizacional”', 'French e Raven: cinco fontes de poder; Thomas e Kilmann: cinco estilos de conflito'],
    resumo:
      'O tema tem três níveis: indivíduo (percepção, personalidade, motivação), grupo (equipe, conflito, liderança) e organização (estrutura e cultura). A banca pode narrar um caso e pedir o nome do comportamento.',
    secoes: [
      ['Indivíduo', 'Percepção é como a pessoa organiza e interpreta o que recebe. Erros frequentes: percepção seletiva, estereótipo, projeção, efeito halo e efeito de contraste. Na atribuição, tende-se a culpar a pessoa pelo erro do outro e a situação pelo próprio erro. Inteligência emocional (Goleman): autoconsciência, autocontrole, automotivação, empatia e habilidade social. Dissonância cognitiva é o desconforto de agir contra o que se pensa.', ['“Cheguei tarde pelo trânsito; ele, por preguiça”: erro de atribuição.']],
      ['Grupos e equipes', 'Grupo reúne pessoas que compartilham informação; equipe tem objetivo comum, papéis complementares e responsabilidade coletiva. Tuckman: formação, conflito (tormenta), normatização, desempenho e dissolução. Tipos: funcional, multifuncional, autogerenciada e virtual. A folga social é o esforço menor quando a pessoa se esconde no grupo. Coesão alta ajuda, mas pode levar ao pensamento de grupo, em que ninguém discorda.', ['Equipe tem sinergia positiva: o resultado supera a soma individual.']],
      ['Conflito', 'A visão antiga evitava todo conflito; a interacionista aceita o conflito funcional, que melhora a decisão. Pode ser de tarefa, de processo ou de relacionamento, este quase sempre nocivo. Estilos de Thomas e Kilmann, por assertividade e cooperação: competir (alta, baixa), colaborar (alta, alta), conceder (médias), evitar (baixa, baixa) e acomodar (baixa, alta). Mediação usa um terceiro que facilita; arbitragem, um terceiro que decide.', ['Colaborar resolve a causa; conceder divide a perda.']],
      ['Poder e liderança', 'French e Raven: coercitivo (punir), recompensa (premiar), legítimo (cargo), especialista (saber) e referência (admiração). Os três primeiros vêm da posição; os dois últimos, da pessoa. Liderança é influência e pode existir sem cargo. Na grade gerencial de Blake e Mouton, o estilo 9.9 une alta preocupação com pessoas e com produção. Em Fiedler, a eficácia depende da situação.', ['Poder pessoal não some quando o cargo acaba.']],
      ['Decisão', 'Etapas: perceber o problema, diagnosticar, criar alternativas, avaliar, decidir, implantar e acompanhar. Decisão programada resolve o repetitivo por regra; não programada enfrenta o novo. Certeza, risco (probabilidades conhecidas) e incerteza (desconhecidas) mudam o método. Vieses: ancoragem na primeira informação, confirmação do que já se acredita, disponibilidade do que é recente e escalada do compromisso com o erro.', ['Insistir num projeto ruim “porque já gastamos muito” é escalada do compromisso.']],
    ],
    tabela: {
      titulo: 'Estilos de conflito',
      colunas: ['Estilo', 'Assertividade', 'Cooperação', 'Quando serve'],
      linhas: [['Competir', 'Alta', 'Baixa', 'Emergência'], ['Colaborar', 'Alta', 'Alta', 'Tema importante para os dois'], ['Conceder', 'Média', 'Média', 'Prazo curto e forças iguais'], ['Evitar', 'Baixa', 'Baixa', 'Assunto sem importância'], ['Acomodar', 'Baixa', 'Alta', 'O outro tem razão ou se importa mais']],
    },
    mnemonicos: [['F-T-N-D-D', 'Formação, Tormenta, Normas, Desempenho, Dissolução', 'Fases da equipe em Tuckman.'], ['CR-LER', 'Coerção, Recompensa, Legítimo, Especialista, Referência', 'Fontes de poder.']],
    dicas: ['Mediador não decide.', 'Risco tem probabilidade conhecida; incerteza, não.'],
    pegadinhas: [['Conflito funcional existe.', 'Afirmar que todo conflito prejudica.'], ['Poder de especialista é pessoal.', 'Colocá-lo como poder do cargo.'], ['Conceder é ceder em parte.', 'Confundir com acomodar, que é ceder tudo.']],
    armadilha: 'Coesão não garante boa decisão. Um grupo muito unido pode calar a dúvida que evitaria o erro: é o pensamento de grupo.',
    exemplo: { titulo: 'Dois setores e uma sala', cenario: 'Dois setores disputam a única sala de reunião e já trocaram ofícios ásperos.', passos: ['Conflito de recurso, que virou de relacionamento.', 'Conversar sobre a necessidade de cada um: um precisa de manhã; o outro, de tarde.', 'Criar agenda compartilhada com regra clara.'], conclusao: 'Ao trocar posições por necessidades, os dois ganham: estilo colaborativo.' },
    quiz: [
      ['A influência de quem domina um assunto técnico, mesmo sem cargo, é poder:', ['Legítimo', 'De especialista', 'Coercitivo', 'De recompensa'], 1, 'Vem do conhecimento.'],
      ['Alta assertividade e alta cooperação:', ['Competir', 'Evitar', 'Colaborar', 'Acomodar'], 2, 'Busca atender aos dois lados.'],
    ],
  }),
  aula({
    id: 'adm-comunicacao-empresarial-atas-relatorios',
    titulo: 'Comunicação Empresarial: Canais, Reuniões, Atas, Relatórios e Apresentações',
    subtitulo: 'Processo de comunicação, barreiras, linguagem simples, imagem institucional e crise',
    disciplina,
    base: [EDITAL, 'Manual de Redação da Presidência da República (3ª edição)', 'Processo de comunicação: emissor, codificação, mensagem, canal, decodificação, receptor, feedback e ruído'],
    resumo:
      'Comunicar é fazer o outro entender, e não apenas enviar. Escolha o canal pelo tamanho do problema, registre decisões em ata e escreva relatório que responda à pergunta logo no começo.',
    secoes: [
      ['Processo e barreiras', 'O emissor codifica a mensagem, que vai por um canal e é decodificada pelo receptor; o retorno mostra se houve entendimento. Ruído atrapalha em qualquer etapa. Barreiras: pessoais (emoção, preconceito), físicas (distância, barulho) e semânticas (palavra técnica, sigla). Outras falhas: filtragem, quando o emissor esconde o que desagrada, e sobrecarga de informação. Escuta ativa é ouvir, resumir e confirmar.', ['Palavra que o público não conhece: barreira semântica.']],
      ['Fluxos e canais', 'Descendente: da chefia para a equipe, com ordem e orientação. Ascendente: da equipe para a chefia, com relato e sugestão. Horizontal: entre pares. Diagonal: entre níveis e áreas diferentes. Rede formal segue a hierarquia; a informal é a “rádio corredor”, rápida e sem controle. Canal rico (conversa presencial) serve a assunto delicado; canal pobre (aviso escrito) serve a informação simples e que precisa de registro.', ['Demissão ou conflito não se resolve por mensagem.']],
      ['Reuniões e atas', 'Reunião precisa de objetivo, pauta, tempo, participantes certos e encaminhamentos. A ata registra data, hora, local, presentes, assuntos, decisões, responsáveis e prazos. É escrita em ordem, sem opinião de quem redige. A forma tradicional não deixa espaços em branco e corrige erro com “digo”, durante a escrita, ou “em tempo”, no fim. Ata resumida registra o essencial; sistemas eletrônicos usam modelo com campos.', ['Decisão sem responsável e prazo não sai do papel.']],
      ['Relatórios e apresentações', 'Relatório: título, objetivo, resultado principal, método, análise, conclusão e recomendações. Comece pelo resultado. Use número com unidade, período e fonte. Tabela mostra valores exatos; linha mostra evolução; barras comparam categorias; setores mostram partes de um todo, com poucas fatias. Em apresentação, uma ideia por slide, letra grande e fala que explica em vez de ler a tela.', ['Eixo que não começa no zero pode exagerar a diferença entre barras.']],
      ['Imagem e linguagem simples', 'Público interno são os servidores; externo, cidadãos, imprensa e fornecedores. Comunicação institucional constrói imagem; publicidade oficial deve ser educativa, informativa ou de orientação social, sem promoção pessoal (CF, art. 37, § 1º). Linguagem simples usa frase curta, ordem direta, palavra comum e destaque para o que a pessoa precisa fazer. Na crise: porta-voz único, fatos confirmados, rapidez e atualização.', ['Nome ou foto de autoridade em propaganda de obra é promoção pessoal.']],
    ],
    tabela: {
      titulo: 'Qual gráfico usar',
      colunas: ['Pergunta', 'Gráfico'],
      linhas: [['Como evoluiu no tempo?', 'Linha'], ['Quem tem mais?', 'Barras'], ['Quanto cada parte representa?', 'Setores, com poucas categorias'], ['Há relação entre duas medidas?', 'Dispersão'], ['Qual o valor exato?', 'Tabela']],
    },
    mnemonicos: [['PFS', 'Pessoais, Físicas, Semânticas', 'Tipos de barreira.'], ['QQR', 'Quem faz, Quando entrega, Resultado esperado', 'O que toda ata deve deixar claro.']],
    dicas: ['Sigla: escreva por extenso na primeira vez.', 'Comunicação horizontal é entre pessoas do mesmo nível.'],
    pegadinhas: [['Filtragem é do emissor.', 'Atribuir a filtragem ao receptor, que faz percepção seletiva.'], ['A rede informal existe em toda organização.', 'Dizer que ela deve ser proibida.'], ['Ata não traz opinião do redator.', 'Aceitar comentários pessoais na ata.']],
    armadilha: 'Enviar e-mail não é comunicar. Sem retorno, só há prova de envio, e não de entendimento.',
    exemplo: { titulo: 'Do texto difícil ao simples', cenario: 'Aviso: “Os interessados deverão proceder à juntada da documentação comprobatória no lapso temporal de dez dias”.', passos: ['Quem faz: você.', 'O quê: enviar os documentos.', 'Quando: em até 10 dias.', 'Como: pelo site ou no protocolo.'], conclusao: '“Envie os documentos em até 10 dias, pelo site ou no protocolo.” A frase caiu para menos da metade e diz mais.' },
    quiz: [
      ['Um servidor esconde do diretor uma informação ruim. A barreira é:', ['Filtragem', 'Semântica', 'Física', 'Sobrecarga'], 0, 'O emissor manipula a mensagem para agradar.'],
      ['Para mostrar a evolução mensal dos atendimentos, o melhor gráfico é o de:', ['Setores', 'Linha', 'Dispersão', 'Radar'], 1, 'A linha mostra tendência no tempo.'],
    ],
  }),
];
