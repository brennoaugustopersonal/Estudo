import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'dir-ambiental';

export const MODULO_AMBIENTAL: ModuloDisciplinaTeoria = {
  id: 'direito-ambiental',
  nome: 'Direito Ambiental',
  sigla: 'AMB',
  concursosAlvo: ['prf-policial', 'pf-agente', 'pcto-investigador'],
  descricao:
    'Constituição, licenciamento pela Lei 15.190/2025, Código Florestal, unidades de conservação e crimes ambientais com as penas de dezembro de 2026.',
  topicos: [
    aula({
      id: 'amb-constituicao-pnma-licenciamento',
      titulo: 'Meio Ambiente na Constituição, PNMA e Licenciamento Ambiental',
      subtitulo: 'Art. 225 da CF, princípios, Sisnama, responsabilidade objetiva e a nova Lei Geral do Licenciamento',
      disciplina,
      base: [
        'Art. 225 da CF: direito de todos, bem de uso comum do povo, dever do poder público e da coletividade',
        'Arts. 23, VI e VII, e 24, VI e VIII, da CF: proteção é competência comum; legislar é concorrente',
        'Lei 6.938/1981 (PNMA): Sisnama, instrumentos e responsabilidade objetiva (art. 14, § 1º)',
        'Lei 15.190/2025: Lei Geral do Licenciamento Ambiental; LC 140/2011: divisão de tarefas entre os entes',
      ],
      resumo:
        'O dano ambiental gera três responsabilidades independentes: civil (objetiva, com risco integral), administrativa e penal (que exigem dolo ou culpa). A reparação civil do dano é imprescritível. No licenciamento, conheça as sete licenças da Lei 15.190/2025 e o que dispensa licença.',
      secoes: [
        [
          'Art. 225 da Constituição',
          'O Poder Público deve, entre outros pontos, preservar processos ecológicos, criar espaços protegidos, exigir estudo prévio de impacto para obra que possa causar significativa degradação, promover educação ambiental e proteger fauna e flora, proibida a crueldade. O espaço protegido pode ser criado por decreto, mas só lei o altera ou suprime. São patrimônio nacional a Floresta Amazônica brasileira, a Mata Atlântica, a Serra do Mar, o Pantanal e a Zona Costeira. Quem explora mineração deve recuperar a área.',
          ['Cerrado e Caatinga não estão na lista de patrimônio nacional.', 'Usina nuclear só com localização definida em lei federal.', 'Vaquejada registrada como patrimônio imaterial não é considerada cruel (EC 96/2017), se a lei garantir o bem-estar animal.'],
        ],
        [
          'Princípios',
          'Prevenção: risco conhecido, com certeza científica. Precaução: risco incerto; na dúvida, evita-se, e cabe ao empreendedor provar que não há perigo. Poluidor-pagador: quem polui internaliza o custo; não é licença para poluir. Usuário-pagador: quem usa recurso paga, ainda que não polua. Desenvolvimento sustentável, solidariedade entre gerações, participação, informação e vedação ao retrocesso completam o conjunto.',
          ['Certeza: prevenção. Dúvida: precaução.'],
        ],
        [
          'PNMA e Sisnama',
          'Órgão superior: Conselho de Governo. Consultivo e deliberativo: Conama. Central: Ministério do Meio Ambiente. Executores: Ibama e ICMBio. Seccionais: órgãos estaduais. Locais: órgãos municipais. São instrumentos da política: padrões de qualidade, zoneamento, avaliação de impacto, licenciamento, espaços protegidos, cadastros técnicos, penalidades e servidão ambiental. O poluidor é obrigado, independentemente de culpa, a indenizar ou reparar os danos; o Ministério Público pode propor a ação.',
          ['O Conama delibera; o Conselho de Governo assessora a Presidência.', 'A obrigação ambiental acompanha o imóvel e pode ser cobrada do dono atual ou dos anteriores (Súmula 623 do STJ).'],
        ],
        [
          'Licenciamento na Lei 15.190/2025',
          'Tipos de licença: Prévia (aprova localização e viabilidade), de Instalação (autoriza construir), de Operação (autoriza funcionar), Ambiental Única (etapa só), por Adesão e Compromisso (declaração do empreendedor para pequeno ou médio porte e baixo ou médio potencial poluidor), de Operação Corretiva (regulariza quem opera sem licença) e Ambiental Especial (empreendimento estratégico). O EIA é exigido quando há potencial de significativa degradação. Estão dispensados, entre outros, preparo militar, intervenções emergenciais ou urgentes (com relatório em 30 dias), distribuição de energia até 138 kV e manutenção de infraestrutura já instalada.',
          ['Lei publicada em agosto de 2025, com vetos derrubados pelo Congresso em dezembro.', 'A licença por adesão não vale, em regra, para mineração.'],
        ],
        [
          'Competência e responsabilidade',
          'Pela LC 140/2011, licencia um único ente. A União licencia o que está em dois ou mais Estados, na fronteira, no mar territorial, em terra indígena, em unidade de conservação federal (exceto APA), o militar e o nuclear; o Município, o impacto local; o Estado, o resto. Quem licencia tem preferência para autuar, mas todos podem fiscalizar, e prevalece o auto do órgão licenciador. A responsabilidade civil é objetiva, solidária e informada pelo risco integral: caso fortuito não a exclui.',
          ['A responsabilidade administrativa é subjetiva, segundo o STJ.', 'Não existe direito adquirido a poluir (Súmula 613 do STJ afasta o fato consumado).'],
        ],
      ],
      tabela: {
        titulo: 'As três responsabilidades pelo mesmo dano',
        colunas: ['Esfera', 'Exige dolo ou culpa', 'Alcança pessoa jurídica', 'Prescrição'],
        linhas: [
          ['Civil', 'Não', 'Sim', 'Reparação do dano: imprescritível'],
          ['Administrativa', 'Sim (STJ)', 'Sim', '5 anos para apurar'],
          ['Penal', 'Sim', 'Sim, com requisitos', 'Prazos do CP'],
        ],
      },
      mnemonicos: [
        ['A-MA-SE-PAN-CO', 'Amazônica, MAta Atlântica, SErra do Mar, PANtanal e zona COsteira', 'Patrimônio nacional do art. 225, § 4º. Cerrado e Caatinga ficam fora.'],
        ['LP, LI, LO', 'Lugar, Instalação e Operação', 'A licença prévia aprova o lugar; ainda não se constrói nada.'],
      ],
      dicas: [
        'Se a questão afirma que falta certeza científica, a resposta é precaução.',
        'Edital anterior a 2026 pode cobrar só as três licenças da Resolução Conama 237/1997.',
      ],
      pegadinhas: [
        ['Só lei altera ou suprime unidade protegida.', 'Permitir que decreto reduza o que decreto criou.'],
        ['A responsabilidade civil ambiental é objetiva.', 'Exigir prova de culpa do poluidor.'],
        ['Legislar sobre meio ambiente é competência concorrente.', 'Dizer que é privativa da União.'],
      ],
      armadilha: 'Competência comum (art. 23) é para agir; concorrente (art. 24) é para legislar. A banca troca as duas.',
      exemplo: {
        titulo: 'Terreno comprado já degradado',
        cenario: 'Alguém compra uma chácara e descobre que o antigo dono desmatou a margem do rio. O Ministério Público cobra a recuperação de quem comprou.',
        passos: [
          'A obrigação de reparar acompanha o imóvel.',
          'Não importa se o comprador teve culpa.',
          'O credor pode escolher cobrar do atual ou do antigo dono.',
        ],
        conclusao: 'O comprador deve recuperar a área e pode buscar regresso contra o antigo dono.',
      },
      quiz: [
        ['Não é patrimônio nacional segundo o art. 225, § 4º:', ['Serra do Mar', 'Pantanal', 'Cerrado', 'Zona Costeira'], 2, 'O Cerrado não está na lista.'],
        ['A licença que atesta a viabilidade e aprova a localização é a:', ['de Instalação', 'Prévia', 'de Operação', 'Corretiva'], 1, 'Primeira fase do licenciamento.'],
      ],
    }),
    aula({
      id: 'amb-florestal-snuc',
      titulo: 'Código Florestal e Unidades de Conservação (SNUC)',
      subtitulo: 'APP, Reserva Legal, CAR, grupos de unidades, criação, alteração e zona de amortecimento',
      disciplina,
      base: [
        'Lei 12.651/2012: Área de Preservação Permanente (arts. 4º a 9º), Reserva Legal (arts. 12 a 24) e CAR (art. 29)',
        'Lei 9.985/2000: Sistema Nacional de Unidades de Conservação',
        'Art. 225, § 1º, III, da CF: alteração e supressão só por lei',
      ],
      resumo:
        'APP protege água, encosta e solo e existe na cidade e no campo. Reserva Legal existe só em imóvel rural e varia por região. O SNUC tem 12 categorias em dois grupos: 5 de Proteção Integral (uso indireto) e 7 de Uso Sustentável. A questão costuma dar o nome da unidade e pedir o grupo.',
      secoes: [
        [
          'Área de Preservação Permanente',
          'Faixa marginal de rio natural, perene ou intermitente: 30 m para rio com menos de 10 m; 50 m de 10 a 50; 100 m de 50 a 200; 200 m de 200 a 600; 500 m acima de 600. Nascentes e olhos d’água perenes: raio mínimo de 50 m. Também são APP encostas acima de 45°, restingas fixadoras de dunas, manguezais inteiros, bordas de chapadas (100 m), topos de morro, áreas acima de 1.800 m e veredas (50 m). Supressão só por utilidade pública, interesse social ou baixo impacto ambiental.',
          ['Curso d’água efêmero não gera APP.', 'Mede-se a partir da borda da calha do leito regular.', 'Acesso de pessoas e animais para obter água é permitido.'],
        ],
        [
          'Reserva Legal',
          'Percentual do imóvel rural com vegetação nativa. Na Amazônia Legal: 80% em floresta, 35% em cerrado e 20% em campos gerais. No resto do país: 20%. Admite manejo sustentável autorizado, mas não corte raso. A APP pode entrar no cálculo se não implicar novo desmatamento, estiver conservada ou em recuperação e o imóvel estiver no CAR. Imóvel que passa a ser urbano só perde a reserva com o registro do parcelamento do solo.',
          ['Reserva Legal não existe em imóvel urbano; APP existe.', 'A inscrição no CAR é obrigatória para todo imóvel rural e não prova propriedade.'],
        ],
        [
          'Proteção Integral',
          'Estação Ecológica, Reserva Biológica, Parque Nacional, Monumento Natural e Refúgio de Vida Silvestre. Só uso indireto dos recursos. As três primeiras são de domínio público, com desapropriação. Na estação e na reserva biológica a visitação é proibida, salvo com fim educacional. O parque admite turismo e recreação. Monumento e refúgio podem ter áreas particulares, se compatíveis.',
          ['Estação Ecológica e Reserva Biológica dispensam consulta pública para criação.'],
        ],
        [
          'Uso Sustentável',
          'Área de Proteção Ambiental, Área de Relevante Interesse Ecológico, Floresta Nacional, Reserva Extrativista, Reserva de Fauna, Reserva de Desenvolvimento Sustentável e Reserva Particular do Patrimônio Natural. Compatibilizam conservação e uso de parte dos recursos. A RPPN é criada pelo dono, com perpetuidade averbada no registro, e só permite pesquisa e visitação. Na reserva extrativista, a posse é das populações tradicionais, com concessão de uso.',
          ['RPPN está no Uso Sustentável, embora na prática só admita pesquisa e visitação.', 'APA pode ter terras públicas e privadas.'],
        ],
        [
          'Criação, mudança e proteção',
          'A unidade nasce de ato do Poder Público, precedido de estudos técnicos e consulta pública. Pode-se ampliar ou passar de Uso Sustentável para Proteção Integral por ato do mesmo nível do que criou. Reduzir limites ou extinguir, só com lei específica. Toda unidade deve ter zona de amortecimento, menos APA e RPPN. O plano de manejo deve ser feito em até 5 anos. Empreendimento de significativo impacto paga compensação ambiental.',
          ['Ampliar: decreto basta. Reduzir: só lei, mesmo que a unidade tenha sido criada por decreto.'],
        ],
      ],
      tabela: {
        titulo: 'APP x Reserva Legal',
        colunas: ['Ponto', 'APP', 'Reserva Legal'],
        linhas: [
          ['Onde existe', 'Zona rural e urbana', 'Só imóvel rural'],
          ['Como se mede', 'Metros, por tipo de área', 'Percentual do imóvel'],
          ['Uso econômico', 'Excepcional', 'Manejo sustentável autorizado'],
          ['Função principal', 'Água, solo e estabilidade', 'Uso sustentável e biodiversidade'],
        ],
      },
      mnemonicos: [
        ['EsReParMoRe', 'EStação, REserva biológica, PARque, MOnumento, REfúgio', 'As cinco de Proteção Integral. O que não estiver aqui é Uso Sustentável.'],
        ['30 · 50 · 100 · 200 · 500', 'Faixas de APP, em ordem de largura do rio', 'Acompanham os cortes 10, 50, 200 e 600 metros.'],
      ],
      dicas: [
        'Existem duas "reservas" enganosas: Biológica é integral; Extrativista, de Fauna, de Desenvolvimento e Particular são de uso sustentável.',
        'Floresta na Amazônia Legal: 80%. Cerrado na Amazônia Legal, como em parte do Tocantins e do Maranhão: 35%.',
      ],
      pegadinhas: [
        ['Reduzir unidade exige lei específica.', 'Aceitar decreto porque ela nasceu por decreto.'],
        ['A APP também existe em área urbana.', 'Restringi-la ao meio rural.'],
        ['APA e RPPN não têm zona de amortecimento obrigatória.', 'Dizer que todas as unidades têm.'],
      ],
      armadilha: 'Largura do rio e largura da faixa são números diferentes. Rio de 40 metros tem faixa de 50, e não de 40.',
      exemplo: {
        titulo: 'Fazenda de 100 hectares no Bico do Papagaio',
        cenario: 'Imóvel rural de 100 hectares, em área de cerrado, na Amazônia Legal, cortado por rio de 60 metros de largura.',
        passos: [
          'Reserva Legal de cerrado na Amazônia Legal: 35%, ou 35 hectares.',
          'Rio entre 50 e 200 metros: faixa de 100 metros em cada margem.',
          'A APP pode entrar nos 35%, se cumpridos os requisitos do art. 15.',
        ],
        conclusao: 'Mínimo de 35 hectares de Reserva Legal e 100 metros de mata em cada margem.',
      },
      quiz: [
        ['Pertence ao grupo de Proteção Integral:', ['Floresta Nacional', 'Reserva Extrativista', 'Monumento Natural', 'APA'], 2, 'Art. 8º da Lei 9.985/2000.'],
        ['Reserva Legal em floresta na Amazônia Legal:', ['20%', '35%', '50%', '80%'], 3, 'Art. 12, I, "a", do Código Florestal.'],
      ],
    }),
    aula({
      id: 'amb-crimes-9605-lei-15587',
      titulo: 'Crimes e Infrações Ambientais (Lei 9.605/1998, com a Lei 15.587/2026)',
      subtitulo: 'Pessoa jurídica, maus-tratos, tráfico de fauna, flora, poluição, processo penal e sanções administrativas',
      disciplina,
      base: [
        'Art. 3º da Lei 9.605 e art. 225, § 3º, da CF: responsabilidade penal da pessoa jurídica',
        'Arts. 29 a 37: fauna, com penas aumentadas pela Lei 15.587, de 15/12/2026',
        'Arts. 38 a 53: flora; arts. 54 a 61: poluição; arts. 62 a 65: ordenamento urbano; arts. 66 a 69-A: administração ambiental',
        'Arts. 26 a 28: ação penal, transação e suspensão do processo; arts. 70 a 76: infração administrativa',
      ],
      resumo:
        'Dezembro de 2026 mudou a parte da fauna: matar ou caçar animal silvestre sem licença passou a reclusão de 2 a 5 anos, e o tráfico de fauna virou crime próprio. Todos os crimes da lei são de ação pública incondicionada. A pessoa jurídica responde mesmo sem processo contra a pessoa física. Provas de edital anterior usam as penas antigas.',
      secoes: [
        [
          'Pessoa jurídica e penas',
          'A empresa responde se a infração foi cometida por decisão de seu representante, contratual ou órgão colegiado, no interesse ou benefício dela. A responsabilidade não exclui a das pessoas físicas, e o STF dispensou a dupla imputação obrigatória. Penas da pessoa jurídica: multa, restritivas de direitos (suspensão de atividades, interdição, proibição de contratar com o poder público por até 10 anos) e prestação de serviços à comunidade. A empresa criada para o crime pode ser liquidada. O gerente que sabe e não impede também responde.',
          ['Baixa instrução do agente e arrependimento com reparação são atenuantes.', 'O sursis cabe em condenação de até 3 anos, e não 2 como no Código Penal.'],
        ],
        [
          'Fauna: o que mudou em 2026',
          'Art. 29: matar, perseguir, caçar, apanhar ou usar animal silvestre sem permissão: reclusão de 2 a 5 anos e multa (era detenção de 6 meses a 1 ano). Art. 29-A: tráfico de fauna, crime novo, reclusão de 2 a 5 anos. A forma qualificada, de 3 a 8 anos, alcança espécie rara ou ameaçada, transporte em mala, caixa ou recipiente que maltrate o animal, tráfico entre Estados ou para o exterior, fim de lucro e morte do animal. Art. 30: exportar peles e couros de anfíbios e répteis em bruto: 2 a 5 anos. O antigo art. 31 foi revogado. Não é crime abater animal em estado de necessidade para saciar a fome, para proteger lavoura ou rebanho com autorização, ou por ser nocivo, assim declarado pelo órgão competente.',
          ['O perdão judicial para guarda doméstica de espécie não ameaçada (antigo art. 29, § 2º) foi revogado.', 'A pena maior só vale para fato posterior a 15/12/2026.'],
        ],
        [
          'Maus-tratos a animais',
          'Art. 32: abuso, maus-tratos, ferir ou mutilar animais. A regra geral é detenção de 3 meses a 1 ano e multa. Para cão e gato, reclusão de 2 a 5 anos, multa e proibição da guarda. A Lei 15.587/2026 estendeu a pena de 2 a 5 anos aos silvestres e aos equídeos. Tatuagem e piercing com fim estético em cão ou gato são equiparados (Lei 15.150/2025). A morte do animal aumenta a pena de 1/6 a 1/3.',
          ['Vivissecção dolorosa é crime quando há método alternativo.', 'Com pena mínima de 2 anos, não cabe suspensão condicional do processo.'],
        ],
        [
          'Flora, poluição e administração ambiental',
          'Destruir floresta de preservação permanente: detenção de 1 a 3 anos, ou multa, ou ambas. Incêndio em floresta ou outra vegetação (art. 41): reclusão de 2 a 4 anos. Balões que possam provocar incêndio: fabricar, vender, transportar ou soltar já é crime. Poluição (art. 54): 1 a 4 anos, com forma culposa e forma qualificada de 1 a 5 anos. Funcionar sem licença (art. 60): 6 meses a 2 anos, pena elevada pela Lei 15.190/2025, em dobro se exigia EIA. Pichar: 3 meses a 1 ano; grafite autorizado não é crime.',
          ['Desmatar terra pública sem autorização: reclusão de 2 a 4 anos.', 'Conceder licença em desacordo com a norma: hoje só na forma dolosa.'],
        ],
        [
          'Processo e infração administrativa',
          'Ação penal pública incondicionada em todos os crimes. A transação só pode ser proposta com prévia composição do dano, salvo impossibilidade. Produtos e instrumentos são apreendidos; animais vão prioritariamente para o habitat ou para entidades adequadas. Infração administrativa: 20 dias para defesa, 30 para julgamento, 20 para recurso e 5 para pagar a multa. A multa vai de R$ 50 a R$ 50 milhões. Pagar a multa estadual ou municipal substitui a federal pelo mesmo fato.',
          ['Em regra, a competência é da Justiça Estadual; federal quando há interesse direto da União, como em unidade federal ou espécie de tratado internacional com caráter transnacional.'],
        ],
      ],
      tabela: {
        titulo: 'Penas da fauna, antes e depois',
        colunas: ['Conduta', 'Antes', 'Desde a Lei 15.587/2026'],
        linhas: [
          ['Caçar ou matar silvestre (29)', 'Detenção, 6 meses a 1 ano', 'Reclusão, 2 a 5 anos'],
          ['Tráfico de fauna (29-A)', 'Sem crime próprio', 'Reclusão, 2 a 5; qualificado, 3 a 8'],
          ['Exportar peles em bruto (30)', 'Reclusão, 1 a 3 anos', 'Reclusão, 2 a 5 anos'],
          ['Maus-tratos a cão e gato (32)', 'Reclusão, 2 a 5 anos', 'Igual; agora também silvestres e equídeos'],
        ],
      },
      mnemonicos: [
        ['3 de sursis, 2 no Código', 'Lei ambiental é mais generosa na suspensão condicional da pena', 'Condenação de até 3 anos.'],
        ['20 · 30 · 20 · 5', 'Defesa, julgamento, recurso e pagamento', 'Prazos do processo administrativo ambiental.'],
      ],
      dicas: [
        'Confira a data do edital: a pena da caça de silvestre mudou em 15/12/2026.',
        'Pessoa jurídica pode ser condenada sozinha.',
      ],
      pegadinhas: [
        ['Todos os crimes ambientais são de ação pública incondicionada.', 'Exigir representação do órgão ambiental.'],
        ['A dupla imputação não é obrigatória.', 'Dizer que a empresa só responde com seu dirigente.'],
        ['Grafite autorizado não é crime.', 'Equiparar grafite e pichação em todos os casos.'],
      ],
      armadilha: 'Fato de novembro de 2026 segue a pena antiga da caça, mesmo que o julgamento seja em 2027: lei penal mais grave não retroage.',
      exemplo: {
        titulo: 'Papagaios no porta-malas',
        cenario: 'Em janeiro de 2027, a PRF encontra 40 filhotes de papagaio em caixas, transportados para venda em outro Estado, sem licença.',
        passos: [
          'Fato posterior a 15/12/2026: aplica-se a Lei 15.587.',
          'Transporte de silvestres sem licença: tráfico de fauna, art. 29-A.',
          'Caixas que maltratam, venda para lucro e passagem entre Estados: forma qualificada, 3 a 8 anos (§ 2º).',
          'Pena máxima acima de 2 anos: prisão em flagrante, sem termo circunstanciado.',
          'As aves são apreendidas e destinadas a centro de triagem.',
        ],
        conclusao: 'Flagrante por tráfico de fauna qualificado, com encaminhamento à Polícia Judiciária e entrega dos animais ao órgão ambiental.',
      },
      quiz: [
        ['Pena atual para quem caça animal silvestre sem licença:', ['Detenção de 6 meses a 1 ano', 'Reclusão de 1 a 3 anos', 'Reclusão de 2 a 5 anos', 'Só multa'], 2, 'Art. 29 com a Lei 15.587/2026.'],
        ['A ação penal nos crimes da Lei 9.605 é:', ['Privada', 'Pública condicionada', 'Pública incondicionada', 'Condicionada a laudo do Ibama'], 2, 'Art. 26.'],
      ],
    }),
  ],
};
