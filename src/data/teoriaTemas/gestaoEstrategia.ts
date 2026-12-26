import { aula } from './construtor';

const disciplina = 'administracao-geral';
const EDITAL = 'Edital 01/2026 do Governo do Maranhão (FCC): Assistente de Administração';

/** Administração, estratégia, projetos, finanças e materiais cobrados nos cargos administrativos. */
export const AULAS_GESTAO_ESTRATEGIA = [
  aula({
    id: 'adm-teorias-abordagens-metaforas',
    titulo: 'Teoria Geral da Administração: Abordagens, Desenvolvimento Organizacional e Metáforas',
    subtitulo: 'De Taylor à contingência; mudança planejada; as oito imagens da organização de Morgan',
    disciplina,
    base: [EDITAL, 'Taylor, Fayol, Weber, Mayo, Simon, Bertalanffy e Lawrence & Lorsch', 'Gareth Morgan: “Imagens da Organização”'],
    resumo:
      'Cada teoria olhou para uma variável: tarefa, estrutura, pessoas, ambiente ou tecnologia. A FCC pode descrever a ideia sem dizer o nome do autor. O caminho é achar a variável central e, depois, o autor.',
    secoes: [
      ['Tarefa e estrutura', 'Administração Científica (Taylor): estuda tempos e movimentos, escolhe o melhor método, treina o operário e paga por produção; a ênfase é na tarefa. Ford levou a ideia à linha de montagem. Teoria Clássica (Fayol): olha a empresa de cima para baixo, com funções administrativas e 14 princípios, como unidade de comando e divisão do trabalho; a ênfase é na estrutura. As duas veem a organização como sistema fechado e o trabalhador movido por dinheiro, o “homem econômico”.', ['Taylor: do chão de fábrica para cima. Fayol: da direção para baixo.']],
      ['Pessoas', 'A Teoria das Relações Humanas nasceu da experiência de Hawthorne, conduzida por Elton Mayo. Mostrou que grupos informais, atenção e reconhecimento pesam na produção: é o “homem social”. A Teoria Comportamental (Simon, Maslow, Herzberg, McGregor, Likert) aprofundou o tema com motivação, liderança e decisão. Simon trouxe a racionalidade limitada: decide-se com informação incompleta, e por isso escolhe-se o satisfatório, não o ótimo.', ['Racionalidade limitada é de Simon.']],
      ['Burocracia e estruturalismo', 'Weber descreveu a burocracia como forma racional de organização: normas escritas, hierarquia, impessoalidade, mérito e registros. Suas falhas, estudadas por Merton, são as disfunções: apego à regra, excesso de papel e resistência à mudança. O Estruturalismo une estrutura formal e informal, estuda conflitos e compara tipos de organização; o “homem organizacional” desempenha vários papéis ao mesmo tempo.', ['Burocracia, em Weber, é eficiência. Lentidão é a disfunção.']],
      ['Sistemas, contingência e DO', 'A Teoria dos Sistemas vê a organização aberta: recebe entradas, transforma, entrega saídas e usa retroalimentação. Traz homeostase, entropia, sinergia e equifinalidade, que é chegar ao mesmo resultado por caminhos diferentes. A Teoria da Contingência diz que não existe melhor modo: depende do ambiente e da tecnologia. Estrutura mecânica serve a ambiente estável; orgânica, a ambiente instável. Desenvolvimento Organizacional (DO) é mudança planejada, de longo prazo, com base nas ciências do comportamento, e segue diagnóstico, intervenção e avaliação.', ['Burns e Stalker: mecânica x orgânica.', 'Modelo de Lewin: descongelar, mudar e recongelar.']],
      ['Metáforas de Morgan', 'Morgan usa imagens para enxergar aspectos diferentes da mesma organização. Máquina: regras e eficiência. Organismo: adaptação ao ambiente. Cérebro: aprendizagem e informação. Cultura: valores e símbolos. Sistema político: interesses, conflito e poder. Prisão psíquica: pessoas presas às próprias ideias. Fluxo e transformação: mudança contínua. Instrumento de dominação: exploração e exclusão. Nenhuma metáfora explica tudo.', ['São oito imagens, e elas se completam.']],
    ],
    tabela: {
      titulo: 'Teoria, ênfase e autor',
      colunas: ['Teoria', 'Ênfase', 'Autor', 'Visão de pessoa'],
      linhas: [
        ['Científica', 'Tarefa', 'Taylor', 'Econômica'],
        ['Clássica', 'Estrutura', 'Fayol', 'Econômica'],
        ['Relações Humanas', 'Pessoas', 'Mayo', 'Social'],
        ['Burocracia', 'Estrutura e normas', 'Weber', 'Organizacional'],
        ['Comportamental', 'Pessoas e decisão', 'Simon', 'Administrativa'],
        ['Contingência', 'Ambiente e tecnologia', 'Lawrence e Lorsch', 'Complexa'],
      ],
    },
    mnemonicos: [
      ['TEPAT', 'Tarefa, Estrutura, Pessoas, Ambiente, Tecnologia', 'As cinco variáveis, na ordem em que as teorias as descobriram.'],
      ['MOCC-PPFI', 'Máquina, Organismo, Cérebro, Cultura; Política, Prisão, Fluxo, Instrumento', 'As oito metáforas de Morgan.'],
    ],
    dicas: ['“Não há um único melhor modo”: contingência.', '“Melhor maneira de executar a tarefa”: Taylor.'],
    pegadinhas: [
      ['Weber apontou a burocracia como racional.', 'Dizer que ele defendeu a papelada.'],
      ['Equifinalidade: vários caminhos, mesmo fim.', 'Confundir com sinergia, em que o todo supera a soma das partes.'],
      ['Hawthorne é relações humanas.', 'Colocar a experiência na conta de Taylor.'],
    ],
    armadilha: 'Taylor e Fayol são clássicos, mas trocam de lugar nas alternativas. Tempos e movimentos é Taylor; unidade de comando e funções do administrador é Fayol.',
    exemplo: {
      titulo: 'Qual metáfora?',
      cenario: 'Num órgão, as decisões dependem de alianças entre diretorias, troca de favores e disputa por orçamento.',
      passos: ['O foco não é regra nem adaptação, e sim interesse.', 'Interesse, conflito e poder são as palavras do sistema político.', 'Dominação exigiria exploração de um grupo por outro.'],
      conclusao: 'É a organização vista como sistema político.',
    },
    quiz: [
      ['A ideia de que se decide com informação incompleta e se escolhe o satisfatório é de:', ['Weber', 'Simon', 'Fayol', 'Taylor'], 1, 'É a racionalidade limitada.'],
      ['Ambiente estável combina com estrutura:', ['Orgânica', 'Mecânica', 'Em rede', 'Virtual'], 1, 'Conclusão de Burns e Stalker.'],
    ],
  }),
  aula({
    id: 'adm-estrategia-escolas-forcas-vrio',
    titulo: 'Estratégia: 5 Ps, Escolas de Mintzberg, 5 Forças, VRIO e Cadeia de Valor',
    subtitulo: 'Estrutura-conduta-desempenho, visão baseada em recursos e estratégias genéricas de Porter',
    disciplina,
    base: [EDITAL, 'Mintzberg: “Safári de Estratégia”', 'Porter: “Estratégia Competitiva” e “Vantagem Competitiva”', 'Barney: modelo VRIO'],
    resumo:
      'Há dois modos de explicar por que uma organização vai melhor: pela posição no setor (Porter, de fora para dentro) ou pelos recursos que ela tem (visão baseada em recursos, de dentro para fora). Saiba quem é de cada lado.',
    secoes: [
      ['Os 5 Ps', 'Para Mintzberg, estratégia tem cinco sentidos. Plano: curso de ação pretendido. Pretexto (ou truque): manobra para enganar o concorrente. Padrão: consistência no comportamento, mesmo sem plano. Posição: lugar escolhido no mercado. Perspectiva: jeito próprio de ver o mundo. A estratégia pretendida raramente se realiza inteira: parte é abandonada e parte surge no caminho, a estratégia emergente.', ['Padrão olha para trás; plano olha para a frente.']],
      ['Dez escolas', 'Prescritivas, que dizem como a estratégia deve ser feita: design (SWOT), planejamento (processo formal) e posicionamento (análise do setor). Descritivas, que mostram como ela acontece: empreendedora (visão do líder), cognitiva (mente do estrategista), aprendizado (emergente), poder (negociação), cultural (coletiva) e ambiental (reação ao ambiente). A décima, de configuração, integra as demais em fases de estabilidade e transformação.', ['Três prescritivas: design, planejamento e posicionamento.']],
      ['Estrutura-conduta-desempenho e 5 forças', 'O modelo ECD vem da economia: a estrutura do setor condiciona a conduta das empresas, que define o desempenho. Porter o transformou nas cinco forças: rivalidade entre concorrentes, ameaça de novos entrantes, ameaça de substitutos, poder de barganha dos fornecedores e poder de barganha dos compradores. Quanto mais fortes, menor a rentabilidade média do setor. Barreiras de entrada, como escala, capital e patente, reduzem a ameaça de entrantes.', ['Governo e complementadores não estão entre as cinco forças.']],
      ['Recursos e VRIO', 'A visão baseada em recursos diz que a vantagem vem de recursos e capacidades próprios, distribuídos de modo desigual e difíceis de transferir. O VRIO faz quatro perguntas: é valioso? é raro? é difícil de imitar? a organização está preparada para explorá-lo? Só valioso: paridade. Valioso e raro: vantagem temporária. Valioso, raro e difícil de imitar, com organização para usá-lo: vantagem sustentável.', ['Sem o “O”, o recurso fica parado: vantagem não realizada.']],
      ['Estratégias genéricas e cadeia de valor', 'Porter descreve três estratégias: liderança em custo, diferenciação e enfoque (num segmento, por custo ou por diferenciação). Tentar tudo ao mesmo tempo deixa a empresa no “meio-termo”. A cadeia de valor separa atividades primárias (logística interna, operações, logística externa, marketing e vendas, serviço) e de apoio (infraestrutura, gestão de pessoas, tecnologia e aquisição). O valor nasce das atividades e das ligações entre elas.', ['Aquisição (compras) é atividade de apoio.']],
    ],
    tabela: {
      titulo: 'VRIO passo a passo',
      colunas: ['Valioso', 'Raro', 'Difícil de imitar', 'Organizado', 'Resultado'],
      linhas: [
        ['Não', '—', '—', '—', 'Desvantagem'],
        ['Sim', 'Não', '—', '—', 'Paridade competitiva'],
        ['Sim', 'Sim', 'Não', '—', 'Vantagem temporária'],
        ['Sim', 'Sim', 'Sim', 'Sim', 'Vantagem sustentável'],
      ],
    },
    mnemonicos: [
      ['RENS-FC', 'Rivalidade, ENtrantes, Substitutos, Fornecedores e Compradores', 'As cinco forças de Porter.'],
      ['VRIO', 'Valor, Raridade, Imitabilidade, Organização', 'Faça as perguntas nessa ordem e pare na primeira resposta negativa.'],
      ['D-P-P', 'Design, Planejamento e Posicionamento', 'As três escolas prescritivas.'],
    ],
    dicas: ['“De fora para dentro”: Porter. “De dentro para fora”: recursos.', 'Logística interna recebe; logística externa entrega.'],
    pegadinhas: [
      ['Compras é atividade de apoio.', 'Colocá-la entre as primárias.'],
      ['Estratégia emergente surge sem plano.', 'Dizer que toda estratégia é deliberada.'],
      ['Produto substituto atende à mesma necessidade de outro modo.', 'Chamar o concorrente direto de substituto.'],
    ],
    armadilha: 'Raro não basta. Se o recurso raro é fácil de copiar, a vantagem acaba quando o concorrente copia.',
    exemplo: {
      titulo: 'Aplicando o VRIO',
      cenario: 'Um laboratório público tem equipe com conhecimento único sobre doenças da região, formado em 30 anos, e usa esse saber em seus serviços.',
      passos: ['Valioso: resolve um problema real.', 'Raro: poucos o têm.', 'Difícil de imitar: depende de história e de tempo.', 'Organizado: há processos que usam o conhecimento.'],
      conclusao: 'O recurso sustenta vantagem duradoura. Se a equipe não fosse aproveitada, faltaria o “O”.',
    },
    quiz: [
      ['Não é uma das cinco forças de Porter:', ['Rivalidade entre concorrentes', 'Produtos substitutos', 'Cultura organizacional', 'Poder dos fornecedores'], 2, 'Cultura é fator interno.'],
      ['Recurso valioso, mas comum entre os concorrentes, gera:', ['Vantagem sustentável', 'Paridade competitiva', 'Vantagem temporária', 'Desvantagem'], 1, 'Falta a raridade.'],
    ],
  }),
  aula({
    id: 'adm-estrategia-matrizes-bsc-indicadores',
    titulo: 'SWOT, Cenários, BCG, McKinsey, Ansoff, BSC, Indicadores e Stakeholders',
    subtitulo: 'Ferramentas de análise e controle da estratégia e inovação na gestão pública',
    disciplina,
    base: [EDITAL, 'Boston Consulting Group, McKinsey/GE e Ansoff', 'Kaplan e Norton: Balanced Scorecard'],
    resumo:
      'São ferramentas com perguntas diferentes: SWOT, onde estou; Ansoff, para onde crescer; BCG e McKinsey, em que investir; BSC, como medir. A banca pode descrever o quadrante e pedir o nome.',
    secoes: [
      ['SWOT e cenários', 'Forças e fraquezas são internas; oportunidades e ameaças, externas. Do cruzamento saem quatro posturas: forças com oportunidades, desenvolvimento; fraquezas com oportunidades, crescimento; forças com ameaças, manutenção; fraquezas com ameaças, sobrevivência. Cenários são histórias coerentes sobre futuros possíveis, úteis quando a incerteza é alta. Não são previsão: servem para testar a estratégia em mais de um futuro.', ['Projeção estende o passado; cenário imagina futuros alternativos.']],
      ['BCG e McKinsey', 'A matriz BCG cruza crescimento do mercado e participação relativa. Estrela: ambos altos; pede investimento. Vaca leiteira: mercado parado, participação alta; gera caixa. Ponto de interrogação (criança-problema): mercado cresce, participação baixa; investir ou sair. Abacaxi: ambos baixos. A matriz McKinsey/GE usa nove quadrantes e critérios compostos: atratividade do mercado e força do negócio.', ['Vaca leiteira financia a estrela e a interrogação.', 'BCG: 4 células. McKinsey: 9.']],
      ['Ansoff', 'Cruza produto e mercado, atuais ou novos. Penetração: produto atual em mercado atual, a de menor risco. Desenvolvimento de mercado: produto atual em mercado novo. Desenvolvimento de produto: produto novo em mercado atual. Diversificação: produto novo em mercado novo, a de maior risco. Mercado novo pode ser outra região, outro público ou outro canal.', ['Só a diversificação muda as duas variáveis.']],
      ['BSC e indicadores', 'O Balanced Scorecard traduz a estratégia em objetivos ligados por causa e efeito, em quatro perspectivas: financeira, clientes, processos internos e aprendizado e crescimento. No setor público, a sociedade ou o usuário costuma ficar no topo. Cada objetivo tem indicador, meta e iniciativa. Um bom indicador-chave (KPI) é relevante, simples, mensurável, confiável e comparável. Indicador mede; meta é o valor desejado com prazo.', ['Tempo médio de atendimento: indicador. Cair para 10 minutos até junho: meta.', 'Mapa estratégico mostra as relações de causa e efeito.']],
      ['Stakeholders e inovação pública', 'Stakeholder é quem afeta a organização ou é afetado por ela. A matriz poder x interesse orienta a relação: poder e interesse altos, gerenciar de perto; poder alto e interesse baixo, manter satisfeito; poder baixo e interesse alto, manter informado; ambos baixos, monitorar. Inovação no setor público é ideia nova implantada que gera valor, em serviço, processo ou gestão. Laboratórios de inovação testam protótipos com o usuário antes de ampliar.', ['Inovar não exige inventar: vale adaptar o que funcionou em outro órgão.']],
    ],
    tabela: {
      titulo: 'Matriz BCG',
      colunas: ['Quadrante', 'Crescimento', 'Participação', 'Decisão comum'],
      linhas: [
        ['Estrela', 'Alto', 'Alta', 'Investir'],
        ['Vaca leiteira', 'Baixo', 'Alta', 'Colher caixa'],
        ['Interrogação', 'Alto', 'Baixa', 'Selecionar'],
        ['Abacaxi', 'Baixo', 'Baixa', 'Reduzir ou sair'],
      ],
    },
    mnemonicos: [
      ['FiCliProA', 'Financeira, Clientes, Processos e Aprendizado', 'Perspectivas do BSC, do topo à base.'],
      ['P-M-P-D', 'Penetração, Mercado, Produto, Diversificação', 'Ansoff em ordem crescente de risco.'],
    ],
    dicas: ['Na BCG, a participação é relativa ao maior concorrente.', 'Indicador sem meta não mostra se o resultado é bom.'],
    pegadinhas: [
      ['Vaca leiteira gera caixa em mercado maduro.', 'Dizer que está em mercado de alto crescimento.'],
      ['Vender em outra cidade o mesmo serviço é desenvolvimento de mercado.', 'Chamar de diversificação.'],
      ['Ameaça é externa.', 'Classificar equipe desmotivada como ameaça.'],
    ],
    armadilha: 'Desenvolvimento de mercado e de produto se confundem. Pergunte o que é novo: se é o público, é mercado; se é a oferta, é produto.',
    exemplo: {
      titulo: 'Indicador ou meta?',
      cenario: 'Um setor escreveu no plano: “Melhorar o atendimento”.',
      passos: ['Isso é intenção; falta medir.', 'Indicador: percentual de pedidos respondidos em até cinco dias.', 'Meta: passar de 60% para 85% até dezembro.', 'Iniciativa: triagem diária dos pedidos.'],
      conclusao: 'Objetivo, indicador, meta e iniciativa formam uma linha do BSC.',
    },
    quiz: [
      ['Produto novo em mercado novo é:', ['Penetração', 'Diversificação', 'Desenvolvimento de mercado', 'Desenvolvimento de produto'], 1, 'As duas variáveis mudam.'],
      ['Grupo com muito poder e pouco interesse deve ser:', ['Ignorado', 'Mantido satisfeito', 'Apenas informado', 'Gerenciado de perto'], 1, 'Ele pode barrar o projeto se ficar insatisfeito.'],
    ],
  }),
  aula({
    id: 'adm-projetos-pmbok-ciclo',
    titulo: 'Gerenciamento de Projetos: Ciclo de Vida, Integração, Escopo, Prazo, Custo e Qualidade',
    subtitulo: 'Grupos de processos, termo de abertura, EAP, caminho crítico, linha de base e valor agregado',
    disciplina,
    base: [EDITAL, 'Guia PMBOK, do PMI: 6ª edição (5 grupos, 10 áreas, 49 processos)', 'PMBOK 7ª edição: 12 princípios e 8 domínios de desempenho'],
    resumo:
      'Projeto é temporário e entrega algo exclusivo. Os editais que citam integração, escopo, tempo, custo e qualidade seguem a lógica das áreas de conhecimento do PMBOK até a 6ª edição. Decore o documento que cada processo produz.',
    secoes: [
      ['Ciclo de vida', 'O ciclo de vida é a sequência de fases do projeto, do início ao encerramento. No início, o custo e a equipe são pequenos, e o risco e a influência das partes são altos. No meio, o custo atinge o pico. No fim, mudar custa caro. O ciclo pode ser preditivo (escopo definido cedo), iterativo, incremental ou adaptativo (ágil, com entregas curtas). Os grupos de processos são iniciação, planejamento, execução, monitoramento e controle e encerramento; não são fases e podem se repetir em cada uma.', ['Custo de mudar sobe com o tempo; risco e influência caem.']],
      ['Integração', 'Junta todas as partes. O termo de abertura (TAP) autoriza o projeto e nomeia o gerente, com a assinatura do patrocinador. O plano de gerenciamento reúne os planos das áreas. O controle integrado de mudanças analisa cada pedido e seu efeito em escopo, prazo, custo e qualidade antes de aprová-lo. O encerramento formaliza o aceite e registra lições aprendidas.', ['Sem termo de abertura, não há projeto autorizado.']],
      ['Escopo', 'Escopo do produto é o que ele faz; escopo do projeto é o trabalho para entregá-lo. A estrutura analítica do projeto (EAP) decompõe as entregas até o pacote de trabalho, o nível mais baixo. Ela é organizada por entregas, não por datas. Validar o escopo é obter o aceite do cliente; controlar o escopo é evitar o crescimento sem aprovação (scope creep).', ['Regra dos 100%: a EAP contém todo o trabalho e só ele.']],
      ['Prazo', 'Define-se a lista de atividades, a sequência, a duração e o cronograma. O caminho crítico é o mais longo da rede e fixa a duração mínima; suas atividades têm folga zero. Compressão põe mais recurso e aumenta o custo; paralelismo faz ao mesmo tempo o que seria em sequência e aumenta o risco. Na estimativa de três pontos (PERT): (otimista + 4 × provável + pessimista) ÷ 6. O gráfico de Gantt mostra barras no calendário.', ['PERT com 4, 7 e 16 dias: (4 + 28 + 16) ÷ 6 = 8 dias.']],
      ['Custo e qualidade', 'A linha de base de custos é o orçamento aprovado para comparação. No valor agregado: VP é o planejado, VA o realizado em valor e CR o gasto. IDC = VA ÷ CR e IDP = VA ÷ VP. Abaixo de 1 é ruim: gastou mais que o previsto ou está atrasado. Qualidade é atender aos requisitos; custa menos prevenir do que corrigir. Gerenciar a qualidade cuida do processo; controlar a qualidade verifica as entregas.', ['IDC 0,8: cada R$ 1 gasto rendeu R$ 0,80.']],
    ],
    tabela: {
      titulo: 'Documento e finalidade',
      colunas: ['Documento', 'Área', 'Para que serve'],
      linhas: [
        ['Termo de abertura', 'Integração', 'Autorizar o projeto e o gerente'],
        ['EAP', 'Escopo', 'Decompor as entregas'],
        ['Cronograma', 'Prazo', 'Datas, sequência e folgas'],
        ['Linha de base de custos', 'Custo', 'Comparar gasto e previsto'],
      ],
    },
    mnemonicos: [
      ['I-P-E-M-E', 'Iniciação, Planejamento, Execução, Monitoramento e controle, Encerramento', 'Os cinco grupos de processos.'],
      ['VA em cima', 'IDC = VA/CR; IDP = VA/VP', 'O valor agregado sempre fica no numerador.'],
    ],
    dicas: ['Índice menor que 1 é problema nos dois casos.', 'Confira qual edição do PMBOK o enunciado cita: o guia foi reorganizado depois da 6ª.'],
    pegadinhas: [
      ['EAP é orientada a entregas.', 'Dizer que ela mostra a sequência das atividades.'],
      ['Validar escopo é aceite do cliente.', 'Confundir com controlar a qualidade, que é verificação interna.'],
      ['Projeto termina.', 'Classificar a folha de pagamento mensal como projeto.'],
    ],
    armadilha: 'Grupo de processos não é fase. Um projeto com três fases pode passar pelos cinco grupos em cada uma.',
    exemplo: {
      titulo: 'Valor agregado',
      cenario: 'Deveria estar pronto R$ 100 mil em trabalho. Ficou pronto R$ 80 mil, e foram gastos R$ 90 mil.',
      passos: ['VP = 100, VA = 80, CR = 90.', 'IDP = 80 ÷ 100 = 0,80: atrasado.', 'IDC = 80 ÷ 90 ≈ 0,89: acima do custo.'],
      conclusao: 'O projeto está atrasado e caro. Pôr mais gente pode piorar o custo.',
    },
    quiz: [
      ['O documento que autoriza formalmente o projeto é:', ['EAP', 'Termo de abertura', 'Cronograma', 'Registro de riscos'], 1, 'Ele nomeia o gerente e é assinado pelo patrocinador.'],
      ['IDC igual a 1,2 indica:', ['Atraso', 'Custo acima do previsto', 'Custo abaixo do previsto', 'Escopo incompleto'], 2, 'Cada real gasto rendeu 1,20 em trabalho.'],
    ],
  }),
  aula({
    id: 'adm-esg-ods-governanca',
    titulo: 'Responsabilidade Social, ESG, Governança Corporativa e ODS',
    subtitulo: 'Pirâmide de Carroll, tripé da sustentabilidade, gestão ambiental e Agenda 2030',
    disciplina,
    base: [EDITAL, 'Agenda 2030 da ONU: 17 Objetivos de Desenvolvimento Sustentável e 169 metas', 'Código de governança do IBGC: integridade, transparência, equidade, responsabilização e sustentabilidade'],
    resumo:
      'Responsabilidade social é ir além da lei. ESG é a mesma preocupação traduzida em critérios que investidores e órgãos podem medir: ambiental, social e governança. ODS é a agenda dos países até 2030.',
    secoes: [
      ['Responsabilidade social', 'Na pirâmide de Carroll, a organização tem quatro responsabilidades: econômica (base), legal, ética e filantrópica (topo). Cumprir a lei é obrigação, e não responsabilidade social voluntária. Visão clássica (Friedman): a empresa deve gerar lucro dentro das regras. Visão dos stakeholders (Freeman): deve considerar todos os afetados. Filantropia é ação pontual; responsabilidade social faz parte da gestão.', ['Doar no Natal é filantropia. Rever a cadeia de fornecedores é gestão responsável.']],
      ['Tripé e gestão ambiental', 'O tripé da sustentabilidade (Elkington) equilibra resultado econômico, ambiental e social. A gestão ambiental pode ser reativa (cumpre exigência), preventiva (evita desperdício) ou estratégica (usa o tema para inovar). Produção mais limpa age na fonte; tratamento de fim de tubo age depois que o resíduo surge. A norma ISO 14001 trata do sistema de gestão ambiental e segue o PDCA. O princípio do poluidor-pagador faz a economia incluir o custo da poluição, chamado externalidade negativa.', ['Reduzir na fonte vem antes de reutilizar e reciclar.']],
      ['ESG', 'Ambiental: emissões, água, resíduos, biodiversidade. Social: saúde e segurança, diversidade, direitos humanos, comunidade, dados do cliente. Governança: ética, combate à corrupção, conselho, remuneração, transparência. O termo ganhou força em 2004, num relatório ligado ao Pacto Global da ONU e ao mercado financeiro. Greenwashing é divulgar imagem verde sem prática que a sustente.', ['Canal de denúncias é G. Acidente de trabalho é S.']],
      ['Governança corporativa', 'É o sistema pelo qual a organização é dirigida, monitorada e incentivada. Tenta reduzir o conflito de agência, em que o gestor age por interesse próprio, e não pelo do dono. Os princípios do IBGC são integridade, transparência, equidade, responsabilização (accountability) e sustentabilidade. No setor público, governança é avaliar, direcionar e monitorar; gestão é planejar, executar, controlar e agir.', ['Governança direciona; gestão executa.']],
      ['ODS', 'Em 2015, os países da ONU aprovaram a Agenda 2030, com 17 objetivos e 169 metas, integrados e indivisíveis. Os 5 Ps são pessoas, planeta, prosperidade, paz e parcerias. Exemplos: 1, erradicação da pobreza; 2, fome zero; 3, saúde; 4, educação; 5, igualdade de gênero; 6, água e saneamento; 8, trabalho decente; 13, ação contra a mudança do clima; 16, paz, justiça e instituições eficazes; 17, parcerias. O Brasil adotou por conta própria um 18º objetivo, sobre igualdade étnico-racial.', ['Os oito Objetivos do Milênio vieram antes, de 2000 a 2015.', 'O ODS 16 é o mais ligado à administração pública.']],
    ],
    tabela: {
      titulo: 'Em qual letra entra?',
      colunas: ['Situação', 'Letra'],
      linhas: [
        ['Meta de reduzir consumo de energia', 'E (ambiental)'],
        ['Programa de contratação de pessoas com deficiência', 'S (social)'],
        ['Regra para declarar conflito de interesses', 'G (governança)'],
        ['Auditoria interna independente', 'G (governança)'],
      ],
    },
    mnemonicos: [
      ['ELEF', 'Econômica, Legal, Ética, Filantrópica', 'Pirâmide de Carroll, da base ao topo.'],
      ['17-169-2030', '17 objetivos, 169 metas, até 2030', 'Os números da agenda.'],
      ['ITERS', 'Integridade, Transparência, Equidade, Responsabilização, Sustentabilidade', 'Princípios do IBGC.'],
    ],
    dicas: ['Questão de ESG pode pedir a classificação de um exemplo.', 'ODS são da ONU e valem para países ricos e pobres.'],
    pegadinhas: [
      ['A base da pirâmide é econômica.', 'Colocar a filantropia na base.'],
      ['São 17 ODS globais.', 'Dizer que a ONU aprovou 18.'],
      ['Governança não é só do setor privado.', 'Limitá-la a empresas com ações na bolsa.'],
    ],
    armadilha: 'Cumprir a legislação ambiental é responsabilidade legal. A questão quer que você a chame de iniciativa voluntária.',
    exemplo: {
      titulo: 'Papel certificado basta?',
      cenario: 'Um órgão compra papel certificado, anuncia-se “sustentável” e continua imprimindo todos os processos.',
      passos: ['A compra é positiva, mas pequena.', 'O maior impacto, o volume impresso, não mudou.', 'Divulgar como transformação é exagero.'],
      conclusao: 'Há risco de greenwashing. O processo eletrônico agiria na fonte.',
    },
    quiz: [
      ['Um canal de denúncias com proteção ao denunciante se encaixa em:', ['E', 'S', 'G', 'Nenhuma'], 2, 'Trata de integridade e controle.'],
      ['Quantos ODS a Assembleia da ONU aprovou em 2015?', ['8', '15', '17', '169'], 2, 'São 17 objetivos; 169 é o número de metas.'],
    ],
  }),
  aula({
    id: 'adm-financeira-caixa-demonstracoes',
    titulo: 'Administração Financeira: Fluxo de Caixa, Orçamento e Análise das Demonstrações',
    subtitulo: 'Capital de giro, ciclos, ponto de equilíbrio, índices de liquidez, endividamento e rentabilidade',
    disciplina,
    base: [EDITAL, 'Balanço Patrimonial, DRE e Demonstração dos Fluxos de Caixa (Lei nº 6.404/1976)', 'Índices de análise econômico-financeira'],
    resumo:
      'Lucro não é caixa. O lucro segue a competência; o caixa, o dinheiro que entra e sai. A partir daí, pratique as contas simples: capital de giro, ciclo financeiro, ponto de equilíbrio e índices.',
    secoes: [
      ['Fluxo de caixa', 'Registra entradas e saídas de dinheiro num período. O realizado olha para trás; o projetado antecipa sobras e faltas. Na demonstração oficial há três atividades: operacionais (vendas, salários, fornecedores), de investimento (compra e venda de imobilizado) e de financiamento (empréstimos, aportes, dividendos). O método direto mostra recebimentos e pagamentos; o indireto parte do lucro e ajusta o que não mexeu no caixa, como a depreciação.', ['Depreciação reduz o lucro, mas não sai do caixa.']],
      ['Capital de giro e ciclos', 'Capital circulante líquido = ativo circulante − passivo circulante. Ciclo operacional = prazo médio de estocagem + prazo médio de recebimento. Ciclo financeiro (ou de caixa) = ciclo operacional − prazo médio de pagamento. Quanto maior o ciclo financeiro, mais dinheiro próprio ou emprestado é preciso. Para reduzi-lo: girar o estoque mais rápido, receber antes ou pagar depois.', ['Estoque 40 + recebimento 30 − pagamento 25 = 45 dias de ciclo financeiro.']],
      ['Orçamento e ponto de equilíbrio', 'O orçamento empresarial traduz o plano em números: vendas, produção, despesas, investimentos e caixa. Pode ser estático, flexível, contínuo ou base zero, que justifica cada gasto do início. Ponto de equilíbrio contábil = custos fixos ÷ margem de contribuição unitária. Margem = preço − custo e despesa variáveis por unidade. Acima dele há lucro.', ['Fixos de R$ 12.000, preço 50 e variável 30: 12.000 ÷ 20 = 600 unidades.']],
      ['Índices', 'Liquidez corrente = ativo circulante ÷ passivo circulante. Seca: tira o estoque. Imediata: só disponibilidades. Geral: inclui o longo prazo. Endividamento geral = capital de terceiros ÷ ativo total. Composição = passivo circulante ÷ capital de terceiros. Margem líquida = lucro ÷ receita líquida. Retorno sobre o ativo (ROA) = lucro ÷ ativo. Retorno sobre o patrimônio (ROE) = lucro ÷ patrimônio líquido.', ['Liquidez corrente 1,5: R$ 1,50 a receber em até um ano para cada R$ 1,00 a pagar.']],
      ['Análise vertical, horizontal e risco', 'Vertical: peso de cada conta no total do ano, sobre a receita líquida na DRE ou o ativo no balanço. Horizontal: evolução da mesma conta entre anos. Risco e retorno andam juntos: diversificar reduz o risco específico, mas não o de mercado. Alavancagem financeira usa dívida para aumentar o retorno do dono e funciona quando o ativo rende mais que o custo da dívida.', ['Um índice só diz algo quando comparado com outro ano ou outra empresa.']],
    ],
    tabela: {
      titulo: 'Fórmulas dos índices',
      colunas: ['Índice', 'Fórmula', 'Leitura'],
      linhas: [
        ['Liquidez corrente', 'AC ÷ PC', 'Maior é mais folga no curto prazo'],
        ['Liquidez seca', '(AC − estoques) ÷ PC', 'Tira o que demora a virar dinheiro'],
        ['Endividamento geral', '(PC + PNC) ÷ ativo', 'Maior é mais dívida'],
        ['ROE', 'Lucro líquido ÷ PL', 'Retorno do dono'],
        ['Ponto de equilíbrio', 'Fixos ÷ margem unitária', 'Quantidade com lucro zero'],
      ],
    },
    mnemonicos: [
      ['OP = E + R; FIN = OP − P', 'Operacional: Estoque + Recebimento; Financeiro: menos Pagamento', 'Os dois ciclos em uma linha.'],
      ['OIF', 'Operacional, Investimento, Financiamento', 'As três atividades da DFC.'],
    ],
    dicas: ['Empresa lucrativa pode quebrar por falta de caixa.', 'Prazo com fornecedor maior reduz a necessidade de giro.'],
    pegadinhas: [
      ['Compra de máquina é atividade de investimento.', 'Classificar como operacional.'],
      ['Liquidez seca exclui estoques.', 'Excluir os clientes a receber.'],
      ['Análise horizontal compara anos.', 'Chamá-la de vertical.'],
    ],
    armadilha: 'Vender a prazo aumenta a receita e o lucro na hora, mas não o caixa.',
    exemplo: {
      titulo: 'Lucro alto, caixa baixo',
      cenario: 'Uma empresa vendeu R$ 200 mil a prazo de 60 dias, com custo de R$ 120 mil pago à vista.',
      passos: ['Resultado: 200 − 120 = lucro de R$ 80 mil, pela competência.', 'Caixa do mês: saída de R$ 120 mil, entrada zero.', 'O ciclo financeiro longo exige capital de giro.'],
      conclusao: 'Há lucro e falta dinheiro ao mesmo tempo.',
    },
    quiz: [
      ['Ativo circulante de 300, estoques de 120 e passivo circulante de 150. A liquidez seca é:', ['2,0', '1,2', '0,8', '2,8'], 1, '(300 − 120) ÷ 150 = 1,2.'],
      ['Ciclo operacional de 70 dias e prazo de pagamento de 30. O ciclo financeiro é de:', ['100 dias', '40 dias', '30 dias', '70 dias'], 1, '70 − 30 = 40.'],
    ],
  }),
  aula({
    id: 'adm-materiais-estoques-almoxarifado',
    titulo: 'Materiais: Classificação, Estoques, Curva ABC, Lote Econômico e Inventário',
    subtitulo: 'Ponto de pedido, estoque de segurança, PEPS, custo médio e rotinas do almoxarifado',
    disciplina,
    base: [EDITAL, 'Classificação ABC e lote econômico de compra', 'Lei nº 4.320/1964, arts. 94 a 96 e 106: registro, inventário e avaliação dos bens públicos'],
    resumo:
      'Estoque é equilíbrio entre não faltar e não empatar dinheiro. As contas são poucas: ponto de pedido, estoque de segurança, giro e lote econômico. O resto é rotina de almoxarifado: receber, conferir, guardar, distribuir e inventariar.',
    secoes: [
      ['Classificar materiais', 'A curva ABC separa por valor de consumo: A, poucos itens e muito valor; B, intermediários; C, muitos itens e pouco valor. A criticidade XYZ separa pela falta que o item faz: X pode faltar, Y afeta e tem substituto, Z é vital e para a operação. Também se classifica por perecimento, periculosidade e demanda. Catalogar é especificar, normalizar e codificar, para que cada item tenha um só nome e número.', ['Item barato pode ser Z: um lacre que para a linha.']],
      ['Quanto e quando pedir', 'Ponto de pedido = consumo médio × tempo de reposição + estoque de segurança. Estoque máximo = estoque mínimo + lote de compra. Giro = consumo do período ÷ estoque médio. Cobertura = estoque ÷ consumo médio. Lote econômico é a quantidade em que o custo de pedir se iguala ao de manter, com o menor custo total: √(2 × demanda × custo do pedido ÷ custo de manter por unidade).', ['Consumo de 20 por dia, 5 dias de reposição e segurança de 40: pedir com 140 unidades.']],
      ['Sistemas', 'Duas gavetas: quando a primeira acaba, faz-se o pedido e usa-se a segunda; serve a itens C. Revisão contínua (máximos e mínimos): pede-se ao chegar ao ponto. Revisão periódica: pede-se em datas fixas, em quantidade variável. Just in time puxa a produção pela demanda, com estoque mínimo. MRP calcula materiais a partir do plano de produção. Kanban usa cartões para autorizar reposição.', ['Just in time puxa; MRP empurra.']],
      ['Avaliação dos estoques', 'PEPS (primeiro a entrar, primeiro a sair): o estoque final fica com os preços recentes. Custo médio: preço ponderado, recalculado a cada compra; é o método da Lei nº 4.320/1964 para bens de almoxarifado. UEPS (último a entrar, primeiro a sair) não é aceito pelas normas contábeis nem pelo fisco no Brasil. Com preços subindo, PEPS dá custo menor e lucro maior.', ['Setor público: média ponderada das compras.']],
      ['Rotina e inventário', 'Recebimento provisório confere volume e documento; definitivo confere quantidade e qualidade e gera o aceite. Armazenar exige localização por endereço, segurança, empilhamento correto e atenção à validade. O inventário geral conta tudo numa data; o rotativo conta partes ao longo do ano. Acurácia = itens corretos ÷ itens contados. Material permanente dura mais de dois anos e recebe tombamento; o de consumo se gasta no uso.', ['Divergência no inventário pede apuração, e não só ajuste.']],
    ],
    tabela: {
      titulo: 'Curva ABC (faixas usuais)',
      colunas: ['Classe', 'Itens', 'Valor', 'Controle'],
      linhas: [
        ['A', 'Cerca de 20%', 'Cerca de 80%', 'Rigoroso, com pouco estoque'],
        ['B', 'Cerca de 30%', 'Cerca de 15%', 'Intermediário'],
        ['C', 'Cerca de 50%', 'Cerca de 5%', 'Simples, com folga maior'],
      ],
    },
    mnemonicos: [
      ['PP = C × TR + ES', 'Consumo x Tempo de Reposição + Estoque de Segurança', 'A conta mais importante de materiais.'],
      ['ABC é valor; XYZ é vital', 'Valor de consumo x criticidade', 'Não misture as duas classificações.'],
    ],
    dicas: ['Confira se o consumo e o prazo estão na mesma unidade (dia ou mês).', 'Giro alto significa estoque renovado mais vezes.'],
    pegadinhas: [
      ['Classe A tem poucos itens.', 'Dizer que concentra a maior quantidade de itens.'],
      ['Órgão público usa o preço médio ponderado no almoxarifado.', 'Marcar UEPS.'],
      ['Inventário rotativo não para o serviço.', 'Dizer que ele exige fechar o almoxarifado.'],
    ],
    armadilha: 'Estoque mínimo e ponto de pedido não são iguais. O ponto de pedido inclui o consumo durante a espera pela entrega.',
    exemplo: {
      titulo: 'Papel A4 no almoxarifado',
      cenario: 'Consumo de 300 resmas por mês, entrega em 20 dias, estoque de segurança de 100.',
      passos: ['Consumo diário: 300 ÷ 30 = 10.', 'Durante a espera: 10 × 20 = 200.', 'Ponto de pedido: 200 + 100 = 300 resmas.'],
      conclusao: 'Ao chegar a 300 resmas, faz-se o pedido. Se atrasar, há 100 de segurança.',
    },
    quiz: [
      ['Consumo de 50 unidades por semana, reposição em 4 semanas, segurança de 60. O ponto de pedido é:', ['200', '260', '110', '240'], 1, '50 × 4 + 60 = 260.'],
      ['Item de baixo valor cuja falta para o serviço é:', ['Classe A', 'Criticidade Z', 'Criticidade X', 'Classe B'], 1, 'A criticidade mede o impacto da falta.'],
    ],
  }),
  aula({
    id: 'adm-compras-logistica-transportes',
    titulo: 'Compras, Fornecedores, Previsão de Demanda, Logística e Transportes',
    subtitulo: 'Ciclo de compras, negociação, cadeia de suprimentos, modais, rotas e cronograma',
    disciplina,
    base: [EDITAL, 'Ciclo de compras e avaliação de fornecedores', 'Lei nº 14.133/2021: planejamento, pesquisa de preços e fiscalização nas compras públicas'],
    resumo:
      'Comprar bem é fechar o ciclo: necessidade, especificação, fornecedor, pedido, acompanhamento e recebimento. Logística é levar o item certo, na hora e no lugar certos, ao menor custo. Na questão de modal, compare custo, velocidade e tipo de carga.',
    secoes: [
      ['Ciclo de compras', 'Reconhecer a necessidade, especificar, pesquisar fornecedores, cotar, negociar, emitir o pedido, acompanhar a entrega (follow-up), receber e pagar. Centralizar compras dá escala, padrão e poder de negociação; descentralizar dá rapidez e atende à realidade local. No setor público o ciclo segue a Lei nº 14.133/2021: estudo técnico preliminar, termo de referência, pesquisa de preços, licitação ou contratação direta, contrato e fiscalização.', ['Especificação ruim gera compra ruim, mesmo com preço baixo.']],
      ['Fornecedores e negociação', 'Critérios de seleção: preço, qualidade, prazo, capacidade, situação fiscal e assistência. A avaliação continua depois da compra. Fornecedor único dá parceria e risco; vários dão competição e mais trabalho. Na negociação distributiva, um ganha o que o outro perde; na integrativa, busca-se ganho dos dois. BATNA (ou MAPAN) é a melhor alternativa se não houver acordo. No setor público, a isonomia impede preferência pessoal.', ['Quem conhece sua alternativa negocia com mais força.']],
      ['Previsão de demanda', 'Métodos qualitativos: opinião de especialistas, Delphi (rodadas anônimas) e pesquisa. Quantitativos: média móvel, média ponderada, suavização exponencial, tendência e regressão. A demanda pode ter tendência, sazonalidade, ciclo e variação aleatória. Média móvel simples de três meses soma os três últimos e divide por três. Previsão erra: por isso existe estoque de segurança.', ['Consumo de 90, 100 e 110: previsão de 100 pela média móvel.', 'Delphi é qualitativo.']],
      ['Logística', 'Une suprimento, armazenagem, transporte, estoques e informação. A cadeia de suprimentos inclui todas as empresas, do fornecedor do fornecedor ao cliente final. Logística reversa traz de volta embalagem, produto usado ou defeituoso para reuso, reciclagem ou descarte correto. Cross-docking passa a carga da entrada à saída quase sem estocar. O efeito chicote é a variação pequena na ponta que cresce ao longo da cadeia por falta de informação.', ['Compartilhar dados de consumo reduz o efeito chicote.']],
      ['Modais, rotas e cronograma', 'Rodoviário: porta a porta, flexível, caro em longas distâncias. Ferroviário: grande volume a longa distância, pouca flexibilidade. Aquaviário: maior capacidade e menor custo por tonelada, lento. Aéreo: rápido e caro, para carga leve ou urgente. Dutoviário: líquidos e gases, contínuo, com alto investimento. Intermodal ou multimodal combina modais. Roteirizar é definir a melhor ordem de entregas com capacidade, janela de horário e distância.', ['Dutoviário tem o menor custo variável, mas só serve a poucos produtos.']],
    ],
    tabela: {
      titulo: 'Escolha do modal',
      colunas: ['Modal', 'Velocidade', 'Custo por tonelada', 'Melhor uso'],
      linhas: [
        ['Rodoviário', 'Média', 'Alto', 'Curta distância e última etapa'],
        ['Ferroviário', 'Baixa', 'Baixo', 'Minério e grãos'],
        ['Aquaviário', 'Muito baixa', 'Muito baixo', 'Grande volume, exportação'],
        ['Aéreo', 'Muito alta', 'Muito alto', 'Urgência e alto valor'],
        ['Dutoviário', 'Contínua', 'Baixo', 'Petróleo, gás e água'],
      ],
    },
    mnemonicos: [
      ['FARDA', 'Ferroviário, Aquaviário, Rodoviário, Dutoviário e Aéreo', 'Os cinco modais.'],
      ['N-E-C-P-R', 'Necessidade, Especificação, Cotação, Pedido, Recebimento', 'Espinha do ciclo de compras.'],
    ],
    dicas: ['“Porta a porta” é a marca do rodoviário.', 'Se a questão fala em devolução de pilhas, é logística reversa.'],
    pegadinhas: [
      ['Cross-docking quase não estoca.', 'Descrevê-lo como centro de armazenagem.'],
      ['Compra centralizada ganha escala.', 'Dizer que ela é mais ágil para cada unidade.'],
      ['Delphi usa especialistas.', 'Classificá-lo como método estatístico.'],
    ],
    armadilha: 'Menor preço de compra não é menor custo total: frete, estoque, falha e atraso entram na conta.',
    exemplo: {
      titulo: 'Vacina ou minério?',
      cenario: 'Dois pedidos: doses de vacina com validade curta para um município isolado e 80 mil toneladas de minério para exportação.',
      passos: ['Vacina: leve, urgente e com cadeia de frio. Modal aéreo, com trecho final rodoviário.', 'Minério: pesado, valor baixo por tonelada, sem urgência. Ferrovia até o porto e navio.'],
      conclusao: 'A carga escolhe o modal. No Maranhão, o minério segue pela Estrada de Ferro Carajás até a Ponta da Madeira.',
    },
    quiz: [
      ['O retorno de embalagens ao fabricante para reciclagem é:', ['Cross-docking', 'Logística reversa', 'Efeito chicote', 'Follow-up'], 1, 'O fluxo vai do consumo de volta à origem.'],
      ['Vendas de 120, 150 e 180 nos últimos três meses. A média móvel prevê:', ['150', '180', '165', '140'], 0, '(120 + 150 + 180) ÷ 3 = 150.'],
    ],
  }),
];
