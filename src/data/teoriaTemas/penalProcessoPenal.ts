import type { TopicoTeoriaItem } from '../teoriaCompleta';
import { aula } from './construtor';

export const AULAS_DIREITO_PENAL: TopicoTeoriaItem[] = [
  aula({
    id: 'penal-dignidade-sexual-lei-15280',
    titulo: 'Crimes contra a Dignidade Sexual (penas da Lei 15.280/2025)',
    subtitulo: 'Estupro, estupro de vulnerável, importunação, assédio, registro e divulgação de cena, ação penal e aumentos',
    disciplina: 'dir-penal',
    base: [
      'Art. 213 do CP: constranger alguém, mediante violência ou grave ameaça, a ter conjunção carnal ou a praticar ou permitir outro ato libidinoso (6 a 10 anos)',
      'Art. 217-A do CP: ter conjunção carnal ou outro ato libidinoso com menor de 14 anos (10 a 18 anos, pena da Lei 15.280/2025)',
      'Art. 215-A do CP: importunação sexual (1 a 5 anos, se o ato não constitui crime mais grave)',
      'Art. 225 do CP: ação penal pública incondicionada em todos os crimes dos Capítulos I e II',
    ],
    resumo:
      'O estupro é crime único de forma ampla: conjunção carnal e outros atos libidinosos cabem no mesmo tipo. Com menor de 14 anos, a violência é presumida de modo absoluto: consentimento, experiência anterior e namoro não afastam o crime. Todos os crimes sexuais dos Capítulos I e II são de ação pública incondicionada desde a Lei 13.718/2018. Em dezembro de 2025, a Lei 15.280 subiu as penas dos crimes contra vulneráveis.',
    secoes: [
      [
        'Estupro (art. 213) e formas qualificadas',
        'Exige violência ou grave ameaça. Homem e mulher podem ser autores e vítimas. Pena de 6 a 10 anos; se resulta lesão grave ou a vítima tem de 14 a 17 anos, 8 a 12; se resulta morte, 12 a 30. O crime se consuma com o ato libidinoso, sem necessidade de penetração. Conjunção carnal e outro ato no mesmo contexto formam, em regra, crime único, com reflexo na pena-base. É hediondo em todas as formas.',
        ['Vítima com exatos 14 anos: art. 213, se houve violência ou grave ameaça; não é vulnerável pela idade.', 'Beijo lascivo forçado pode ser ato libidinoso de estupro.'],
      ],
      [
        'Estupro de vulnerável (art. 217-A)',
        'Vulnerável é o menor de 14 anos, quem não tem discernimento por enfermidade ou deficiência mental e quem, por qualquer causa, não pode oferecer resistência (desacordado, embriagado ao extremo). A pena é de 10 a 18 anos; com lesão grave, 12 a 24; com morte, 20 a 40. O § 5º e a Súmula 593 do STJ tornam irrelevantes o consentimento, a experiência sexual e o relacionamento amoroso. A Lei 15.353/2026 reforçou no texto o caráter absoluto da presunção.',
        ['Não se desclassifica para importunação sexual quando a vítima é menor de 14 anos (Tema 1.121 do STJ).', 'O erro sobre a idade, se real e inevitável, pode afastar o dolo: é erro de tipo.'],
      ],
      [
        'Outros crimes sexuais que mais caem',
        'Violação sexual mediante fraude (art. 215): 2 a 6 anos, quando a fraude impede ou dificulta a manifestação de vontade. Importunação sexual (art. 215-A): ato libidinoso contra alguém, sem anuência, para satisfazer lascívia, sem violência ou grave ameaça. Assédio sexual (art. 216-A): exige superioridade hierárquica ou ascendência ligada a emprego, cargo ou função, 1 a 2 anos. Registro não autorizado da intimidade sexual (art. 216-B): 6 meses a 1 ano. Divulgação de cena de estupro ou de sexo sem consentimento (art. 218-C): 4 a 10 anos na redação atual.',
        ['Importunação é subsidiária: se houver violência, é estupro.', 'Assédio exige relação de trabalho com ascendência; colega do mesmo nível não comete.'],
      ],
      [
        'Crimes contra vulnerável: tabela nova de penas',
        'Além do art. 217-A, a Lei 15.280/2025 elevou: corrupção de menores do art. 218 (induzir menor de 14 anos a satisfazer a lascívia de outrem) para 6 a 14 anos; satisfação de lascívia na presença de criança ou adolescente, art. 218-A, para 5 a 12; favorecimento da exploração sexual de vulnerável, art. 218-B, para 7 a 16. Fatos anteriores continuam regidos pela pena antiga, porque lei mais grave não retroage.',
        ['Provas de edital anterior a dezembro de 2025 usam 8 a 15 anos no art. 217-A.', 'No art. 218-B, a vítima é menor de 18 anos ou pessoa sem discernimento.'],
      ],
      [
        'Ação penal, aumentos e segredo',
        'A ação é pública incondicionada, qualquer que seja a idade da vítima. O art. 226 aumenta a pena se há concurso de duas ou mais pessoas (um quarto), se o agente é ascendente, padrasto, cônjuge, empregador ou tem autoridade sobre a vítima (metade), e no estupro coletivo e no corretivo (um a dois terços). O art. 234-A aumenta a pena se resulta gravidez ou se há transmissão de infecção sexualmente transmissível. Os processos correm em segredo de justiça.',
        ['Estupro coletivo: dois ou mais agentes. Corretivo: para controlar o comportamento social ou sexual da vítima.'],
      ],
    ],
    tabela: {
      titulo: 'Penas atuais (Lei 15.280/2025) e anteriores',
      colunas: ['Crime', 'Pena atual', 'Antes de dezembro de 2025'],
      linhas: [
        ['Estupro (213, caput)', '6 a 10 anos', 'Igual'],
        ['Estupro de vulnerável (217-A)', '10 a 18 anos', '8 a 15 anos'],
        ['217-A com lesão grave', '12 a 24 anos', '10 a 20 anos'],
        ['217-A com morte', '20 a 40 anos', '12 a 30 anos'],
        ['Corrupção de menores (218)', '6 a 14 anos', '2 a 5 anos'],
        ['Exploração sexual (218-B)', '7 a 16 anos', '4 a 10 anos'],
        ['Divulgação de cena (218-C)', '4 a 10 anos', '1 a 5 anos'],
      ],
    },
    mnemonicos: [
      ['VFI', 'Violência é estupro; Fraude é violação sexual; sem os dois, Importunação', 'Escolha do tipo pelo meio usado.'],
      ['14 não é menor de 14', 'O aniversário de 14 anos tira a vulnerabilidade etária', 'Evita errar a idade no art. 217-A.'],
    ],
    dicas: [
      'Primeiro a idade, depois o meio: menor de 14 fecha a questão no art. 217-A.',
      'Se o edital foi publicado antes de dezembro de 2025, confira qual redação ele cobra.',
    ],
    pegadinhas: [
      ['A ação penal é pública incondicionada.', 'Dizer que depende de representação quando a vítima é maior e capaz (regra anterior a 2018).'],
      ['O consentimento da menor de 14 anos não afasta o crime.', 'Usar o namoro com ciência dos pais como excludente.'],
      ['Importunação sexual não exige relação de trabalho.', 'Confundir importunação com assédio sexual.'],
      ['Quem não pode oferecer resistência também é vulnerável.', 'Limitar o art. 217-A à idade.'],
    ],
    armadilha: 'A banca narra ato libidinoso em ônibus, sem violência, contra vítima de 13 anos. Pela descrição parece importunação, mas a idade leva ao estupro de vulnerável.',
    exemplo: {
      titulo: 'Festa e vítima desacordada',
      cenario: 'Em uma festa, um adulto pratica ato libidinoso com uma pessoa de 22 anos desacordada por excesso de álcool. Não houve ameaça nem força.',
      passos: [
        'Idade não gera vulnerabilidade: a vítima tem 22 anos.',
        'Estava desacordada: não podia oferecer resistência (art. 217-A, § 1º).',
        'A falta de violência não importa, porque o tipo não a exige.',
      ],
      conclusao: 'Estupro de vulnerável, crime hediondo, com ação penal pública incondicionada.',
    },
    jurisprudencia: [
      'Súmula 593 do STJ: consentimento, experiência anterior e relacionamento amoroso são irrelevantes no estupro de vulnerável.',
      'STJ, Tema 1.121: ato libidinoso com menor de 14 anos, com dolo de satisfazer a lascívia, é estupro de vulnerável, sem desclassificação para importunação.',
    ],
    quiz: [
      ['Conduta de tocar o corpo de passageira adulta, de surpresa e sem anuência, para satisfazer lascívia, sem violência ou ameaça, é:', ['Estupro', 'Assédio sexual', 'Importunação sexual', 'Ato obsceno'], 2, 'Art. 215-A: sem violência, sem anuência e com fim libidinoso.'],
      ['Desde a Lei 15.280/2025, a pena do caput do art. 217-A é de:', ['6 a 10 anos', '8 a 15 anos', '10 a 18 anos', '12 a 30 anos'], 2, 'A lei de dezembro de 2025 elevou a pena de 8 a 15 para 10 a 18 anos.'],
    ],
  }),
  aula({
    id: 'penal-honra-liberdade-individual',
    titulo: 'Crimes contra a Honra e a Liberdade Individual',
    subtitulo: 'Calúnia, difamação, injúria, ameaça, perseguição, violência psicológica, cárcere privado e invasão de dispositivo',
    disciplina: 'dir-penal',
    base: [
      'Arts. 138, 139 e 140 do CP: calúnia (imputar crime falso), difamação (imputar fato ofensivo) e injúria (ofender com qualidade negativa)',
      'Art. 147 do CP: ameaça de mal injusto e grave; art. 147-A: perseguição (stalking); art. 147-B: violência psicológica contra a mulher',
      'Art. 148 do CP: sequestro e cárcere privado; art. 149: redução a condição análoga à de escravo',
      'Art. 154-A do CP: invasão de dispositivo informático (1 a 4 anos)',
    ],
    resumo:
      'Honra objetiva é a reputação (calúnia e difamação); honra subjetiva é o que a pessoa pensa de si (injúria). Só a calúnia exige imputar fato definido como crime e falso. Nos crimes contra a liberdade, a atenção da banca está na ação penal: perseguição e invasão de dispositivo dependem de representação; a ameaça contra a mulher por razões da condição do sexo feminino não depende mais.',
    secoes: [
      [
        'Calúnia, difamação e injúria',
        'Calúnia: imputar falsamente fato definido como crime; também comete quem, sabendo falsa a imputação, a divulga; é punível contra os mortos. Admite exceção da verdade, salvo no crime de ação privada sem condenação definitiva, no fato contra o Presidente da República ou chefe de governo estrangeiro e quando o ofendido foi absolvido em definitivo. Difamação: fato ofensivo à reputação, verdadeiro ou falso; só admite exceção da verdade se o ofendido é funcionário público e a ofensa se refere à função. Injúria: xingamento, sem fato; não admite exceção da verdade.',
        ['Imputar contravenção é difamação, não calúnia.', 'Calúnia e difamação consumam-se quando terceiro toma conhecimento; injúria, quando chega à vítima.'],
      ],
      [
        'Injúria qualificada, racial e aumentos',
        'Injúria real (art. 140, § 2º) usa violência ou via de fato aviltante. A do § 3º refere-se à religião ou à condição de pessoa idosa ou com deficiência, com pena de 1 a 3 anos. A injúria por raça, cor, etnia ou procedência nacional saiu do Código Penal e está na Lei 7.716/1989 (art. 2º-A), com pena de 2 a 5 anos: é racismo, inafiançável e imprescritível. As penas crescem se o crime é contra funcionário público em razão da função ou na presença de várias pessoas (um terço), dobram se por paga ou contra mulher por razões da condição do sexo feminino e triplicam se divulgados em redes sociais.',
        ['Redes sociais: pena em triplo (art. 141, § 2º).', 'Retratação cabal antes da sentença isenta de pena na calúnia e na difamação, não na injúria.'],
      ],
      [
        'Ameaça, perseguição e violência psicológica',
        'Ameaça: detenção de 1 a 6 meses ou multa, mediante representação. Se praticada contra mulher por razões da condição do sexo feminino, a pena é aplicada em dobro e a ação é incondicionada (Lei 14.994/2024). Perseguição: conduta reiterada, por qualquer meio, que ameace a integridade, restrinja a locomoção ou invada a liberdade ou a privacidade, 6 meses a 2 anos e multa, com aumento de metade contra criança, adolescente, idoso, mulher por razões do sexo, em concurso ou com arma. Violência psicológica contra a mulher (art. 147-B): 6 meses a 2 anos e multa, se não for crime mais grave; a pena aumenta de metade se usada inteligência artificial para alterar imagem ou som da vítima.',
        ['Perseguição exige reiteração: um único episódio não basta.', 'Perseguição depende de representação.'],
      ],
      [
        'Sequestro, trabalho escravo e tráfico de pessoas',
        'Sequestro ou cárcere privado: 1 a 3 anos; de 2 a 5 se a vítima é ascendente, descendente, cônjuge, companheiro ou maior de 60 anos, se dura mais de 15 dias, se é menor de 18 anos ou se há fim libidinoso; de 2 a 8 se há grave sofrimento. É crime permanente e cabe flagrante enquanto durar. Condição análoga à de escravo: basta uma das formas do art. 149, trabalho forçado, jornada exaustiva, condições degradantes ou restrição por dívida; a competência é da Justiça Federal. Tráfico de pessoas (art. 149-A): 4 a 8 anos, com cinco finalidades: remoção de órgãos, trabalho escravo, servidão, adoção ilegal e exploração sexual.',
        ['Não se exige restrição da liberdade de ir e vir para o art. 149.', 'No tráfico de pessoas há diminuição se o agente é primário e não integra organização criminosa.'],
      ],
      [
        'Invasão de dispositivo e bullying',
        'Invasão de dispositivo (art. 154-A): invadir dispositivo de uso alheio para obter, adulterar ou destruir dados sem autorização ou instalar vulnerabilidade, 1 a 4 anos e multa. A Lei 14.155/2021 retirou a exigência de violação de mecanismo de segurança. Se resulta obtenção de comunicações privadas, segredos ou controle remoto, 2 a 5 anos. Depende de representação, salvo contra a Administração Pública ou concessionárias. Intimidação sistemática (art. 146-A): bullying tem só pena de multa; cyberbullying, reclusão de 2 a 4 anos e multa.',
        ['Senha não é mais elemento do tipo.', 'Bullying: multa. Cyberbullying: reclusão.'],
      ],
    ],
    tabela: {
      titulo: 'Os três crimes contra a honra',
      colunas: ['Critério', 'Calúnia', 'Difamação', 'Injúria'],
      linhas: [
        ['Imputa fato?', 'Sim, crime e falso', 'Sim, ofensivo', 'Não, qualidade negativa'],
        ['Honra atingida', 'Objetiva', 'Objetiva', 'Subjetiva'],
        ['Exceção da verdade', 'Regra', 'Só funcionário público em função', 'Nunca'],
        ['Retratação', 'Sim', 'Sim', 'Não'],
        ['Contra mortos', 'Sim', 'Não', 'Não'],
      ],
    },
    mnemonicos: [
      ['CA-CRI, DI-FATO, IN-XINGA', 'Calúnia imputa crime; difamação imputa fato; injúria xinga', 'Escolha rápida entre os três.'],
      ['RE-pete', 'Perseguição exige REiteração e REpresentação', 'Duas exigências do art. 147-A.'],
    ],
    dicas: [
      'Leia se há um fato narrado. "Ele roubou o banco ontem" é fato; "ladrão" é qualidade.',
      'Na ameaça, confira a vítima: mulher por razões do sexo feminino dispensa representação.',
    ],
    pegadinhas: [
      ['Difamação existe mesmo que o fato seja verdadeiro.', 'Exigir falsidade para a difamação.'],
      ['Injúria racial está na Lei 7.716/1989 e é imprescritível.', 'Continuar a localizá-la no art. 140, § 3º, do CP.'],
      ['Invasão de dispositivo não exige mais quebra de senha ou de proteção.', 'Dizer que o aparelho sem senha afasta o crime.'],
      ['Imputar falsamente uma contravenção é difamação.', 'Chamar de calúnia.'],
    ],
    armadilha: 'Denunciação caluniosa (art. 339) e calúnia são diferentes: na primeira, o agente faz instaurar inquérito, processo ou procedimento contra quem sabe inocente, e a ação é pública incondicionada.',
    exemplo: {
      titulo: 'Postagem em rede social',
      cenario: 'Em rede social, alguém escreve que o vizinho, delegado, "recebeu propina ontem para soltar um preso". O autor sabe que é mentira.',
      passos: [
        'Há fato determinado e definido como crime (corrupção passiva).',
        'A imputação é falsa e o autor sabe: calúnia.',
        'Funcionário público em razão da função: aumento de um terço.',
        'Rede social: pena em triplo.',
      ],
      conclusao: 'Calúnia com causas de aumento. Contra funcionário público em razão da função, a legitimidade é concorrente: queixa ou representação ao Ministério Público (Súmula 714 do STF).',
    },
    jurisprudencia: [
      'Súmula 714 do STF: legitimidade concorrente do ofendido, por queixa, e do MP, por representação, no crime contra a honra de servidor em razão da função.',
      'STF, HC 154.248: a injúria racial é espécie de racismo e, por isso, imprescritível.',
    ],
    quiz: [
      ['Afirmar, em público, que o colega "explora jogo do bicho", sabendo ser falso, configura:', ['Calúnia', 'Difamação', 'Injúria', 'Fato atípico'], 1, 'Jogo do bicho é contravenção, e calúnia exige crime.'],
      ['Para o crime de perseguição (art. 147-A), é indispensável:', ['Violência física', 'Reiteração da conduta', 'Relação íntima', 'Uso da internet'], 1, 'O tipo fala em perseguir alguém reiteradamente e por qualquer meio.'],
    ],
  }),
  aula({
    id: 'penal-fe-publica-administracao-justica',
    titulo: 'Crimes contra a Fé Pública e contra a Administração da Justiça',
    subtitulo: 'Moeda falsa, falsidade material e ideológica, uso, falsa identidade, adulteração de veículo, denunciação caluniosa e favorecimento',
    disciplina: 'dir-penal',
    base: [
      'Arts. 289 a 311-A do CP: crimes contra a fé pública',
      'Falsidade material (297 e 298) mexe na forma; falsidade ideológica (299) mente no conteúdo',
      'Art. 311 do CP: adulteração de sinal identificador de veículo (3 a 6 anos, redação da Lei 14.562/2023)',
      'Arts. 338 a 359 do CP: crimes contra a administração da justiça',
    ],
    resumo:
      'Na falsidade material, o documento em si é falso ou foi alterado; na ideológica, o papel é verdadeiro, mas o que está escrito é mentira. Quem falsifica e depois usa responde, em regra, só pela falsificação. Quando a falsidade é meio para o estelionato e se esgota nele, é absorvida. Contra a justiça, a dupla mais importante é denunciação caluniosa e comunicação falsa de crime.',
    secoes: [
      [
        'Moeda falsa (art. 289)',
        'Falsificar, fabricar ou alterar moeda de curso legal no país ou no exterior: 3 a 12 anos e multa. Mesma pena para quem importa, vende, guarda ou introduz em circulação. Quem recebeu de boa-fé e, ao descobrir, repõe em circulação: 6 meses a 2 anos (forma privilegiada). A competência é da Justiça Federal, e não se aplica o princípio da insignificância, porque o bem jurídico é a fé pública. Falsificação grosseira pode configurar estelionato, de competência estadual.',
        ['Súmula 73 do STJ: papel-moeda grosseiramente falsificado é, em tese, estelionato, da Justiça Estadual.'],
      ],
      [
        'Falsidade material e ideológica',
        'Documento público falsificado (art. 297): 2 a 6 anos. Particular (art. 298): 1 a 5 anos; cartão de crédito ou débito é equiparado a documento particular. São equiparados a público o cheque, a nota promissória e outros títulos ao portador ou transmissíveis por endosso, as ações de sociedade, os livros mercantis e o testamento particular. Falsidade ideológica (art. 299): omitir ou inserir declaração falsa com o fim de prejudicar direito, criar obrigação ou alterar a verdade sobre fato relevante; 1 a 5 anos se o documento é público, 1 a 3 se particular. Uso de documento falso (art. 304): mesma pena da falsificação.',
        ['Trocar a foto de identidade verdadeira: falsidade material de documento público.', 'Exige-se perícia na falsidade material; na ideológica, em regra não.'],
      ],
      [
        'Falsa identidade e adulteração de veículo',
        'Falsa identidade (art. 307): atribuir a si ou a outro identidade falsa para obter vantagem ou causar dano, 3 meses a 1 ano, se não for crime mais grave. Vale mesmo para quem mente à polícia em autodefesa. Se apresentar documento falso, é uso de documento falso. Adulteração de sinal identificador (art. 311): adulterar, remarcar ou suprimir número de chassi, monobloco, motor, placa ou qualquer sinal de veículo, inclusive elétrico, híbrido, reboque e semirreboque; também responde quem conduz ou possui veículo que devesse saber adulterado. Pena de 3 a 6 anos; de 4 a 8 em atividade comercial ou industrial.',
        ['Dar nome falso ao policial é crime, mesmo para esconder antecedentes (Súmula 522 do STJ).', 'Trocar a placa também configura o art. 311.'],
      ],
      [
        'Crimes contra a administração da justiça',
        'Denunciação caluniosa (art. 339): dar causa à instauração de inquérito, procedimento investigatório criminal, processo judicial, processo administrativo disciplinar, inquérito civil ou ação de improbidade contra alguém, imputando crime, infração ético-disciplinar ou ato ímprobo de que o sabe inocente, 2 a 8 anos. Comunicação falsa de crime (art. 340): provocar a ação da autoridade por crime que sabe não ter ocorrido, sem apontar pessoa certa, 1 a 6 meses. Autoacusação falsa (art. 341). Falso testemunho (art. 342): 2 a 4 anos; deixa de ser punível se o agente se retrata antes da sentença no processo em que mentiu.',
        ['Pessoa determinada: denunciação. Crime inventado, sem autor: comunicação falsa.', 'Vítima não comete falso testemunho.'],
      ],
      [
        'Favorecimento, fuga e exercício arbitrário',
        'Favorecimento pessoal (art. 348): ajudar autor de crime a escapar da autoridade; ascendente, descendente, cônjuge ou irmão fica isento de pena. Favorecimento real (art. 349): ajudar a tornar seguro o proveito do crime, sem essa isenção. Entrada de celular em presídio (art. 349-A): 3 meses a 1 ano. Exercício arbitrário das próprias razões (art. 345): fazer justiça pelas próprias mãos; sem violência, a ação é privada. Fraude processual (art. 347): alterar o estado de lugar, coisa ou pessoa para enganar juiz ou perito; em processo penal, pena em dobro.',
        ['Preso que foge sem violência não comete crime, mas pratica falta grave.', 'Evasão com violência contra a pessoa: art. 352.'],
      ],
    ],
    tabela: {
      titulo: 'Material, ideológica, uso e falsa identidade',
      colunas: ['Situação', 'Crime', 'Pena'],
      linhas: [
        ['Fabricar RG', 'Falsificação de documento público (297)', '2 a 6 anos'],
        ['Declarar dado mentiroso em escritura', 'Falsidade ideológica (299)', '1 a 5 anos'],
        ['Apresentar CNH falsa', 'Uso de documento falso (304)', 'A mesma da falsificação'],
        ['Dizer nome de outro, sem documento', 'Falsa identidade (307)', '3 meses a 1 ano'],
        ['Usar RG verdadeiro de terceiro', 'Uso de documento alheio (308)', '4 meses a 2 anos'],
      ],
    },
    mnemonicos: [
      ['FORMA x IDEIA', 'Material altera a forma; ideológica altera a ideia', 'Primeira pergunta de toda questão de falsidade.'],
      ['DEnunciação aponta DEdo', 'Aponta pessoa certa; comunicação falsa só inventa o crime', 'Arts. 339 e 340.'],
    ],
    dicas: [
      'Pergunte: o documento foi emitido por quem tinha competência? Se foi e a mentira está no conteúdo, é ideológica.',
      'CNH falsa entregue em abordagem é uso, mesmo que o policial tenha pedido o documento.',
    ],
    pegadinhas: [
      ['Falsa identidade perante a polícia é crime, mesmo em autodefesa.', 'Alegar direito ao silêncio ou ampla defesa.'],
      ['Cheque é equiparado a documento público.', 'Classificar cheque como documento particular.'],
      ['Moeda falsa não admite insignificância.', 'Absolver por ser uma única nota de baixo valor.'],
      ['A isenção do parente vale no favorecimento pessoal.', 'Estendê-la ao favorecimento real.'],
    ],
    armadilha: 'A banca usa a Súmula 17 do STJ ao contrário. O estelionato absorve o falso quando este se exaure nele, sem mais potencialidade lesiva; se o documento continua servindo para outros golpes, há concurso.',
    exemplo: {
      titulo: 'Abordagem com placa trocada',
      cenario: 'Em abordagem, o condutor diz o nome do irmão para esconder um mandado de prisão. O carro tem placa de outro veículo, colocada pelo próprio condutor.',
      passos: [
        'Nome falso, sem apresentar documento: falsa identidade (art. 307).',
        'Placa de outro carro: adulteração de sinal identificador (art. 311).',
        'A intenção de se esquivar do mandado não exclui o crime (Súmula 522 do STJ).',
      ],
      conclusao: 'Dois crimes em concurso material: arts. 307 e 311 do CP.',
    },
    jurisprudencia: [
      'Súmula 522 do STJ: atribuir-se falsa identidade perante autoridade policial é típico, ainda que em alegada autodefesa.',
      'Súmula 17 do STJ: quando o falso se exaure no estelionato, sem mais potencialidade lesiva, é por este absorvido.',
      'Súmula 546 do STJ: a competência para o uso de documento falso depende do órgão a que ele foi apresentado, e não do órgão expedidor.',
    ],
    quiz: [
      ['Inserir em escritura pública, lavrada por tabelião competente, declaração falsa sobre fato relevante é:', ['Falsificação de documento público', 'Falsidade ideológica', 'Uso de documento falso', 'Fraude processual'], 1, 'O documento é formalmente verdadeiro; a mentira está no conteúdo.'],
      ['Registrar ocorrência de roubo que nunca existiu, sem acusar ninguém, é:', ['Denunciação caluniosa', 'Calúnia', 'Comunicação falsa de crime', 'Autoacusação falsa'], 2, 'Não há pessoa determinada: art. 340.'],
    ],
  }),
  aula({
    id: 'penal-aplicacao-pena-dosimetria',
    titulo: 'Penas: Espécies, Dosimetria, Regimes, Substituição e Sursis',
    subtitulo: 'Sistema trifásico, reincidência, agravantes, regime inicial, restritivas de direitos e livramento condicional',
    disciplina: 'dir-penal',
    base: [
      'Art. 68 do CP: sistema trifásico (pena-base, agravantes e atenuantes, causas de aumento e de diminuição)',
      'Art. 33 do CP: regimes fechado, semiaberto e aberto',
      'Art. 44 do CP: penas restritivas de direitos; art. 77: suspensão condicional da pena; art. 83: livramento condicional',
      'Art. 75 do CP: limite de 40 anos de cumprimento (Lei 13.964/2019)',
    ],
    resumo:
      'A pena se calcula em três passos: circunstâncias judiciais do art. 59, depois agravantes e atenuantes, por fim causas de aumento e diminuição. Nas duas primeiras fases, a pena não passa do mínimo nem do máximo do tipo; na terceira, pode passar. Depois vêm regime inicial, substituição por restritivas de direitos e, se não couber, sursis.',
    secoes: [
      [
        'As três fases',
        'Primeira: pena-base com as oito circunstâncias do art. 59 (culpabilidade, antecedentes, conduta social, personalidade, motivos, circunstâncias, consequências e comportamento da vítima). Segunda: agravantes (arts. 61 e 62) e atenuantes (arts. 65 e 66). Terceira: causas de aumento e de diminuição, em frações, previstas na parte geral e na especial. Qualificadora não é fase: ela muda a pena de partida. Inquéritos e ações em curso não agravam a pena-base (Súmula 444 do STJ).',
        ['A atenuante não leva a pena abaixo do mínimo (Súmula 231 do STJ).', 'O comportamento da vítima só pode ser neutro ou favorável ao réu.'],
      ],
      [
        'Reincidência, confissão e concurso entre circunstâncias',
        'É reincidente quem comete novo crime depois do trânsito em julgado de condenação anterior, no Brasil ou no exterior. Passados cinco anos do cumprimento ou da extinção da pena, sem revogação, a condenação deixa de gerar reincidência, mas pode contar como mau antecedente (Tema 150 do STF). Crimes militares próprios e políticos não geram reincidência. Preponderam os motivos do crime, a personalidade do agente e a reincidência; a menoridade relativa (menos de 21 na data do fato) tem grande peso. Confissão espontânea e reincidência se compensam, salvo multirreincidência.',
        ['Menos de 21 na data do fato ou mais de 70 na data da sentença: atenuante, salvo se o crime envolver violência sexual contra a mulher (Lei 15.160/2025).', 'Condenação anterior por contravenção não gera reincidência em crime.'],
      ],
      [
        'Regime inicial e detração',
        'Pena acima de 8 anos: fechado. Acima de 4 até 8, não reincidente: semiaberto. Até 4, não reincidente: aberto. Detenção não começa em regime fechado, mas pode regredir. O reincidente com pena de até 4 anos pode começar no semiaberto se as circunstâncias forem favoráveis (Súmula 269 do STJ). A gravidade abstrata do crime não justifica regime mais duro (Súmulas 718 do STF e 440 do STJ). O tempo de prisão provisória é descontado (detração) e considerado para fixar o regime.',
        ['O STF afastou o regime inicial fechado obrigatório nos hediondos (HC 111.840): o juiz fundamenta no caso concreto.', 'Tempo máximo de cumprimento: 40 anos para fatos a partir de 23/01/2020.'],
      ],
      [
        'Penas restritivas de direitos e multa',
        'Substituem a privativa de liberdade quando: a pena não passa de 4 anos e o crime foi sem violência ou grave ameaça, ou o crime é culposo, qualquer que seja a pena; o réu não é reincidente em crime doloso; e as circunstâncias indicam suficiência. Pena de até 1 ano: multa ou uma restritiva; acima de 1 ano: uma restritiva e multa ou duas restritivas. Não cabem em violência doméstica contra a mulher (Súmula 588 do STJ). A multa tem de 10 a 360 dias-multa, cada um entre 1/30 e 5 salários mínimos, e pode ser triplicada.',
        ['Multa não paga não vira prisão.', 'São restritivas: prestação pecuniária, perda de bens, limitação de fim de semana, prestação de serviços e interdição de direitos.'],
      ],
      [
        'Sursis e livramento condicional',
        'Sursis simples: pena de até 2 anos, réu não reincidente em crime doloso, circunstâncias favoráveis e impossibilidade de substituição do art. 44; a pena fica suspensa por 2 a 4 anos. Sursis etário ou humanitário: pena de até 4 anos, maior de 70 anos ou razões de saúde, suspensão por 4 a 6 anos. Livramento condicional: pena igual ou superior a 2 anos, cumprimento de mais de um terço (não reincidente em doloso, com bons antecedentes), mais da metade (reincidente em doloso) ou mais de dois terços (hediondo e equiparados, se não for reincidente específico), além de bom comportamento e de não ter falta grave nos últimos 12 meses.',
        ['Condenação anterior só a multa não impede o sursis.', 'Hediondo com resultado morte: vedado o livramento condicional.'],
      ],
    ],
    tabela: {
      titulo: 'Agravante, qualificadora e causa de aumento',
      colunas: ['Item', 'Onde atua', 'Pode passar do máximo?'],
      linhas: [
        ['Circunstância judicial', '1ª fase', 'Não'],
        ['Agravante ou atenuante', '2ª fase', 'Não'],
        ['Causa de aumento ou diminuição', '3ª fase, em fração', 'Sim'],
        ['Qualificadora', 'Muda a pena de partida', 'Tem limites próprios'],
      ],
    },
    mnemonicos: [
      ['BAC', 'Base, Agravantes e atenuantes, Causas de aumento e diminuição', 'Ordem das três fases.'],
      ['8-4, FE-SE-A', 'Mais de 8, fechado; mais de 4 até 8, semiaberto; até 4, aberto', 'Regime inicial do não reincidente.'],
    ],
    dicas: [
      'Faça as contas em ordem; a banca coloca a atenuante depois da causa de diminuição para confundir.',
      'Crime culposo admite restritiva de direitos com qualquer quantidade de pena.',
    ],
    pegadinhas: [
      ['Atenuante não reduz a pena abaixo do mínimo.', 'Reduzir por confissão quando a pena-base já está no mínimo.'],
      ['Ação penal em curso não é mau antecedente.', 'Aumentar a pena-base por inquéritos.'],
      ['Detenção não começa em regime fechado.', 'Fixar regime fechado para pena de detenção alta.'],
    ],
    armadilha: 'Depois de cinco anos do cumprimento da pena não há mais reincidência, mas o mau antecedente pode permanecer. A alternativa que diz "não pode ser considerado para nenhum fim" está errada.',
    exemplo: {
      titulo: 'Furto simples, réu primário que confessou',
      cenario: 'Pena do furto simples: 1 a 6 anos (Lei 15.397/2026). Circunstâncias favoráveis, confissão espontânea e tentativa com diminuição de metade.',
      passos: [
        '1ª fase: pena-base no mínimo, 1 ano.',
        '2ª fase: a confissão é atenuante, mas não reduz abaixo do mínimo. Fica 1 ano.',
        '3ª fase: tentativa reduz pela metade. Pena final de 6 meses.',
        'Regime aberto e, por não haver violência, substituição por uma restritiva de direitos ou multa.',
      ],
      conclusao: 'Pena de 6 meses, regime aberto, substituída por uma restritiva de direitos ou multa.',
    },
    jurisprudencia: [
      'Súmula 231 do STJ: a atenuante não pode reduzir a pena abaixo do mínimo legal.',
      'Súmula 444 do STJ: é vedado usar inquéritos e ações penais em curso para agravar a pena-base.',
      'STF, Tema 150: o prazo de cinco anos da reincidência não se aplica aos maus antecedentes.',
    ],
    quiz: [
      ['Em que fase entra a causa de diminuição da tentativa?', ['Primeira', 'Segunda', 'Terceira', 'Fora da dosimetria'], 2, 'Causas de aumento e de diminuição são da terceira fase.'],
      ['Réu primário, pena de 6 anos de reclusão, circunstâncias favoráveis. Regime inicial:', ['Aberto', 'Semiaberto', 'Fechado', 'Integralmente fechado'], 1, 'Mais de 4 e até 8 anos, não reincidente.'],
    ],
  }),
  aula({
    id: 'penal-crimes-familia',
    titulo: 'Crimes contra a Família (arts. 235 a 249 do CP)',
    subtitulo: 'Casamento, estado de filiação, assistência familiar e guarda de incapazes',
    disciplina: 'dir-penal',
    base: ['CP, arts. 235 a 239 (casamento)', 'CP, arts. 241 a 243 (filiação)', 'CP, arts. 244 a 247 (assistência familiar)', 'CP, arts. 248 e 249 (poder familiar, tutela e curatela)'],
    resumo:
      'O Título VII do Código Penal protege quatro coisas: o casamento, o registro da filiação, o dever de sustento e a guarda do incapaz. A prova quase sempre descreve uma conduta e pede o nome do crime. Aprenda o verbo de cada um e as duas situações em que o juiz pode deixar de aplicar a pena.',
    secoes: [
      ['Bigamia e casamento com impedimento', 'Bigamia é casar já sendo casado: reclusão de 2 a 6 anos (art. 235). O solteiro que casa com pessoa casada, sabendo disso, também responde, com pena menor: reclusão ou detenção de 1 a 3 anos. Se o primeiro casamento for anulado, o crime deixa de existir. Já quem esconde outro impedimento ou induz o noivo a erro essencial responde pelo art. 236, que depende de queixa do contraente enganado, e só depois do trânsito em julgado da sentença que anulou o casamento.', ['Adultério deixou de ser crime em 2005.', 'União estável não gera bigamia: o tipo fala em contrair casamento.']],
      ['Simulações', 'Fingir ser autoridade para celebrar casamento é o art. 238. Simular o próprio casamento, enganando a outra pessoa, é o art. 239. Os dois têm detenção de 1 a 3 anos e são subsidiários: se o fato fizer parte de crime mais grave, vale o mais grave.', ['Art. 238: falso celebrante.', 'Art. 239: falso noivo.']],
      ['Registro de nascimento e parto suposto', 'Registrar nascimento que não existiu é o art. 241. O art. 242 reúne quatro condutas: dar parto alheio como próprio; registrar como seu o filho de outra pessoa; ocultar recém-nascido; e substituir recém-nascido, suprimindo ou alterando direito do estado civil. A pena é de 2 a 6 anos de reclusão. A chamada adoção à brasileira cai no art. 242. Se o motivo for de reconhecida nobreza, a pena baixa para detenção de 1 a 2 anos, e o juiz pode deixar de aplicá-la.', ['Criança que não existe: art. 241.', 'Criança que existe, filiação falsa: art. 242.']],
      ['Sonegação de filiação', 'Deixar filho próprio ou alheio em instituição de assistência, ocultando a filiação ou atribuindo outra, é o art. 243. Exige finalidade: prejudicar direito ligado ao estado civil. A pena é de reclusão de 1 a 5 anos e multa.', ['Sem a finalidade de prejudicar direito, não é o art. 243.']],
      ['Abandono material', 'O art. 244 pune quem deixa, sem justa causa, de sustentar cônjuge, filho menor de 18 anos ou inapto para o trabalho, ascendente inválido ou maior de 60 anos. Também pune quem falta ao pagamento de pensão fixada em juízo ou deixa de socorrer ascendente ou descendente gravemente enfermo. A pena é de detenção de 1 a 4 anos e multa. O parágrafo único alcança o devedor solvente que larga o emprego de propósito para não pagar.', ['“Sem justa causa” é parte do crime: quem não pode pagar não o comete.', 'Prisão civil por alimentos é outra coisa: não é pena.']],
      ['Abandono intelectual e entrega de filho', 'Deixar, sem justa causa, de dar instrução primária ao filho em idade escolar é abandono intelectual: detenção de 15 dias a 1 mês, ou multa (art. 246). Entregar filho menor de 18 anos a pessoa com quem ele fique em perigo moral ou material é o art. 245. A pena sobe para reclusão de 1 a 4 anos se há fim de lucro ou envio do menor ao exterior. Permitir que o menor sob sua guarda mendigue ou frequente casa de jogo é o art. 247.', ['Art. 246: escola.', 'Art. 245: com quem ficou.', 'Art. 247: onde anda e o que faz.']],
      ['Guarda de incapazes', 'Induzir menor ou interdito a fugir de onde está por determinação legal ou judicial é o art. 248. Tirar o incapaz do poder de quem tem a guarda é subtração de incapazes, no art. 249. O pai destituído ou temporariamente privado do poder familiar ou da guarda também responde. Se ele devolver o menor sem maus-tratos ou privações, o juiz pode deixar de aplicar a pena.', ['Subtração de incapazes é crime subsidiário.', 'Sequestro e extorsão são mais graves e prevalecem.']],
    ],
    tabela: { titulo: 'Conduta e crime', colunas: ['O que a pessoa fez', 'Crime', 'Artigo'], linhas: [['Casou sem desfazer o casamento anterior', 'Bigamia', '235'], ['Registrou bebê que nunca nasceu', 'Registro de nascimento inexistente', '241'], ['Registrou como seu o filho da vizinha', 'Parto suposto e alteração de estado civil', '242'], ['Pediu demissão para não pagar pensão', 'Abandono material', '244, parágrafo único'], ['Não matriculou o filho, sem motivo', 'Abandono intelectual', '246'], ['Levou o filho sem ter a guarda e não devolveu', 'Subtração de incapazes', '249']] },
    mnemonicos: [['NOBRE E DEVOLVEU', 'Motivo NOBRE (art. 242) e menor DEVOLVIDO sem maus-tratos (art. 249, § 2º)', 'As duas situações em que o juiz pode deixar de aplicar a pena.'], ['MATERIAL paga, INTELECTUAL estuda', 'Abandono material é falta de sustento; intelectual é falta de escola', 'Não troque os dois.']],
    dicas: ['Leia o verbo antes do nome do crime. Registrar, ocultar, entregar, deixar de prover e subtrair apontam o crime.', 'Quando aparecer pensão, procure a expressão “sem justa causa” ou “sendo solvente”.'],
    pegadinhas: [['Quem registra filho alheio como seu por motivo nobre pode ficar sem pena.', 'Quem registra filho alheio como seu por motivo nobre não comete crime.'], ['O pai privado da guarda pode responder por subtração de incapazes.', 'O pai nunca responde por subtração do próprio filho.'], ['O solteiro que casa com pessoa casada, sabendo, também é punido.', 'Só a pessoa casada responde por bigamia.']],
    armadilha: 'Perdão judicial não apaga a tipicidade. No motivo nobre e na devolução do menor, o fato continua sendo crime; o juiz é que pode deixar de aplicar a pena.',
    exemplo: { titulo: 'Adoção à brasileira', cenario: 'Um casal recebe da mãe biológica um recém-nascido em situação de miséria e o registra em cartório como filho próprio, para cuidar dele.', passos: ['A criança existe: afaste o art. 241.', 'Registraram como seu o filho de outra pessoa: é o art. 242.', 'O motivo é de reconhecida nobreza: aplica-se o parágrafo único.'], conclusao: 'Há crime do art. 242, com pena menor, e o juiz pode deixar de aplicá-la.' },
    quiz: [
      ['Registrar como seu o filho de outra pessoa é crime do artigo:', ['235', '241', '242', '244'], 2, 'O art. 242 reúne parto suposto, registro de filho alheio, ocultação e substituição de recém-nascido.'],
      ['Deixar, sem justa causa, de dar instrução primária ao filho em idade escolar é:', ['abandono material', 'abandono intelectual', 'abandono de incapaz', 'maus-tratos'], 1, 'Art. 246 do Código Penal.'],
      ['Na subtração de incapazes, a devolução do menor sem maus-tratos:', ['extingue o crime', 'permite ao juiz deixar de aplicar a pena', 'reduz a pena à metade', 'não tem efeito'], 1, 'Art. 249, § 2º, do Código Penal.'],
    ],
  }),
];

export const AULAS_PROCESSO_PENAL: TopicoTeoriaItem[] = [
  aula({
    id: 'cpp-procedimentos-citacoes-juri',
    titulo: 'Citações, Procedimentos e Tribunal do Júri',
    subtitulo: 'Citação pessoal, por hora certa e por edital, ritos ordinário e sumário, absolvição sumária e as duas fases do júri',
    disciplina: 'dir-processual-penal',
    base: [
      'Arts. 351 a 369 do CPP: citação por mandado, precatória, hora certa e edital',
      'Art. 366 do CPP: réu citado por edital que não comparece nem constitui advogado, com suspensão do processo e da prescrição',
      'Art. 394 do CPP: ordinário (pena máxima de 4 anos ou mais), sumário (menos de 4) e sumaríssimo (menor potencial ofensivo)',
      'Arts. 406 a 497 do CPP: procedimento do júri; art. 5º, XXXVIII, da CF: plenitude de defesa, sigilo, soberania e competência para os crimes dolosos contra a vida',
    ],
    resumo:
      'A citação chama o réu e completa a relação processual. Quem escolhe o rito é a pena máxima do crime, e não o tipo de pena. No júri há duas fases: a primeira filtra a acusação e termina em pronúncia, impronúncia, desclassificação ou absolvição sumária; a segunda é o plenário, com sete jurados.',
    secoes: [
      [
        'Formas de citação',
        'Pessoal, por mandado, é a regra. O militar é citado por intermédio do chefe do serviço; o preso, pessoalmente. No funcionário público, o dia do comparecimento é comunicado ao chefe da repartição. Por precatória, se está em outra comarca; por rogatória, se está no estrangeiro em lugar sabido, com suspensão da prescrição até o cumprimento. Por hora certa, quando o réu se oculta. Por edital, com prazo de 15 dias, quando não é encontrado.',
        ['Hora certa e réu que não comparece: nomeia-se defensor e o processo segue.', 'Edital e réu que não comparece nem constitui advogado: processo e prescrição ficam suspensos.'],
      ],
      [
        'Art. 366 e revelia',
        'A suspensão da prescrição não é eterna: dura o tempo da prescrição pela pena máxima do crime (Súmula 415 do STJ), e depois o prazo volta a correr. O juiz pode produzir provas urgentes, com motivação concreta (Súmula 455 do STJ), e decretar a preventiva, se presentes os requisitos. Citado pessoalmente, o réu que falta sem motivo ou muda de endereço sem avisar torna-se revel: o processo continua, sem presunção de culpa. No crime de lavagem de dinheiro, o art. 366 não se aplica.',
        ['Revelia no processo penal não gera confissão.', 'O réu revel mantém o direito a defensor.'],
      ],
      [
        'Rito comum ordinário e sumário',
        'Oferecida a denúncia, o juiz a rejeita se for inepta, faltar pressuposto ou condição ou justa causa. Recebida, o réu é citado para responder em 10 dias. Depois, o juiz pode absolver sumariamente (art. 397) se houver excludente de ilicitude manifesta, excludente de culpabilidade, salvo inimputabilidade, fato evidentemente atípico ou extinção da punibilidade. Na audiência única: ofendido, testemunhas de acusação e defesa, peritos, acareações, reconhecimento e, por último, o interrogatório. São 8 testemunhas por parte no ordinário e 5 no sumário. Audiência em 60 dias no ordinário e em 30 no sumário.',
        ['O interrogatório é o último ato, inclusive no processo penal militar e nas leis especiais (STF, HC 127.900).', 'A resposta à acusação é obrigatória.'],
      ],
      [
        'Júri: primeira fase',
        'Pronúncia: há prova da materialidade e indícios suficientes de autoria; é decisão interlocutória e cabe recurso em sentido estrito. Impronúncia: faltam essas provas; não faz coisa julgada material e cabe apelação. Absolvição sumária: provada a inexistência do fato, que o réu não é autor, que o fato não é crime ou causa de isenção de pena ou exclusão do crime; cabe apelação. Desclassificação: não é crime doloso contra a vida; remete ao juiz competente, e cabe recurso em sentido estrito.',
        ['Vogal com vogal: Impronúncia e Absolvição, Apelação. Consoante com consoante: Pronúncia e Desclassificação, RESE.', 'A pronúncia não pode se basear só em elementos do inquérito.'],
      ],
      [
        'Júri: plenário',
        'São sorteados 25 jurados; a sessão se instala com pelo menos 15; 7 formam o conselho de sentença. Cada parte recusa até 3 sem motivo. Debates: 1h30 para cada parte, 1h de réplica e 1h de tréplica. Os jurados decidem por íntima convicção, em votação sigilosa. O feminicídio e o homicídio são de sua competência, com os conexos. Latrocínio não vai a júri (Súmula 603 do STF). O STF fixou, no Tema 1.068, que a soberania dos veredictos autoriza a execução imediata da condenação pelo júri, qualquer que seja o total da pena.',
        ['A tese da legítima defesa da honra é inconstitucional (STF, ADPF 779).', 'Uso de algemas não pode ser explorado em plenário como argumento de autoridade.'],
      ],
    ],
    tabela: {
      titulo: 'Decisões da primeira fase do júri',
      colunas: ['Decisão', 'Quando', 'Recurso'],
      linhas: [
        ['Pronúncia', 'Materialidade e indícios de autoria', 'Recurso em sentido estrito'],
        ['Impronúncia', 'Não convencido da materialidade ou dos indícios', 'Apelação'],
        ['Absolvição sumária', 'Prova cabal em favor do réu', 'Apelação'],
        ['Desclassificação', 'Não é crime doloso contra a vida', 'Recurso em sentido estrito'],
      ],
    },
    mnemonicos: [
      ['Vogal-vogal, consoante-consoante', 'Impronúncia e Absolvição: Apelação. Pronúncia e Desclassificação: Recurso em sentido estrito', 'Recursos do júri.'],
      ['25-15-7-3', 'Sorteados, mínimo para instalar, conselho e recusas sem motivo', 'Números do plenário.'],
    ],
    dicas: [
      'Se o réu se esconde, é hora certa; se ninguém sabe onde está, é edital.',
      'Rito depende da pena máxima, contando aumentos e diminuições.',
    ],
    pegadinhas: [
      ['No art. 366, suspendem-se o processo e a prescrição.', 'Dizer que, no art. 366, só o processo se suspende.'],
      ['Citado por hora certa, o réu ausente tem defensor nomeado e o processo segue.', 'Aplicar a suspensão do art. 366 à hora certa.'],
      ['Impronúncia desafia apelação.', 'Indicar recurso em sentido estrito contra impronúncia.'],
      ['Latrocínio é julgado por juiz singular.', 'Levar o latrocínio ao júri por haver morte.'],
    ],
    armadilha: 'A banca diz que o réu inimputável pode ser absolvido sumariamente pelo art. 397. Não pode no rito comum, porque precisa de instrução para aplicar medida de segurança; no júri, só se a inimputabilidade for a única tese da defesa.',
    exemplo: {
      titulo: 'Réu citado por edital por roubo',
      cenario: 'O réu não é encontrado, é citado por edital, não comparece nem constitui advogado. O Ministério Público pede a oitiva antecipada das testemunhas "porque o tempo passa".',
      passos: [
        'Aplica-se o art. 366: suspendem-se processo e prescrição.',
        'A suspensão da prescrição dura o tempo máximo em abstrato do crime (Súmula 415 do STJ).',
        'O mero decurso do tempo, sozinho, não justifica prova antecipada (Súmula 455 do STJ).',
        'A preventiva exige requisitos próprios; não decorre só da ausência.',
      ],
      conclusao: 'Processo e prescrição suspensos. A prova antecipada depende de motivação concreta.',
    },
    jurisprudencia: [
      'STF, Tema 1.068 (RE 1.235.340): a soberania dos veredictos autoriza a execução imediata da pena imposta pelo júri.',
      'STF, ADPF 779: é inconstitucional a tese da legítima defesa da honra.',
      'Súmula 415 do STJ: o período de suspensão da prescrição é regulado pelo máximo da pena cominada.',
    ],
    quiz: [
      ['O réu se oculta para não ser citado. A citação deve ser feita por:', ['Edital', 'Hora certa', 'Carta rogatória', 'Publicação no diário'], 1, 'Art. 362 do CPP.'],
      ['Contra a decisão de pronúncia cabe:', ['Apelação', 'Agravo', 'Recurso em sentido estrito', 'Carta testemunhável'], 2, 'Art. 581, IV, do CPP.'],
    ],
  }),
  aula({
    id: 'cpp-investigacao-12830-identificacao-12037',
    titulo: 'Investigação Conduzida por Delegado (Lei 12.830) e Identificação Criminal (Lei 12.037)',
    subtitulo: 'Atribuições do delegado, indiciamento, avocação, investigação pelo MP, civilmente identificado e perfil genético',
    disciplina: 'dir-processual-penal',
    base: [
      'Lei 12.830/2013, art. 2º: funções de polícia judiciária e apuração de infrações penais são de natureza jurídica, essenciais e exclusivas de Estado',
      'Art. 2º, § 6º: o indiciamento, privativo do delegado, dá-se por ato fundamentado, com autoria, materialidade e circunstâncias',
      'Lei 12.037/2009, art. 3º: hipóteses em que o civilmente identificado pode ser identificado criminalmente',
      'Lei 15.295/2025: ampliou a identificação criminal e a coleta de perfil genético',
    ],
    resumo:
      'A Lei 12.830 protege a condução da investigação: o delegado preside o inquérito, só pode perdê-lo por despacho fundamentado e é quem indicia. A Lei 12.037 parte da regra constitucional: quem mostra documento civil não passa por identificação criminal, salvo nas exceções legais. Em dezembro de 2025, essas exceções cresceram, com a coleta de material genético em crimes graves.',
    secoes: [
      [
        'O que diz a Lei 12.830/2013',
        'Ao delegado, na qualidade de autoridade policial, cabe a condução da investigação criminal por inquérito ou outro procedimento previsto em lei, para apurar circunstâncias, materialidade e autoria. Durante a investigação, ele requisita perícia, informações, documentos e dados que interessem à apuração. O cargo é privativo de bacharel em Direito e recebe o mesmo tratamento protocolar dos magistrados, defensores, promotores e advogados.',
        ['A requisição de dados não dispensa ordem judicial quando a Constituição a exige (conteúdo de comunicação, sigilo bancário).'],
      ],
      [
        'Avocação, redistribuição e remoção',
        'O inquérito só pode ser avocado ou redistribuído por superior hierárquico, mediante despacho fundamentado, por motivo de interesse público ou nas hipóteses de inobservância dos procedimentos previstos em regulamento da corporação que prejudique a eficácia da investigação. A remoção do delegado dá-se somente por ato fundamentado. A lei não garante inamovibilidade nem impede a requisição de diligências pelo Ministério Público.',
        ['Duas causas de avocação: interesse público ou falha de procedimento.', 'Remoção fundamentada não é o mesmo que inamovibilidade.'],
      ],
      [
        'Indiciamento',
        'É ato privativo do delegado, por análise técnico-jurídica do fato, com indicação de autoria, materialidade e circunstâncias. Juiz e promotor não podem requisitar o indiciamento. Não cabe, em regra, no termo circunstanciado. Parlamentar e autoridades com foro dependem de autorização do tribunal competente. O indiciado não vira réu: isso só ocorre com o recebimento da denúncia. Indiciar depois de recebida a denúncia é considerado constrangimento ilegal.',
        ['MP e juiz não requisitam indiciamento.', 'O indiciamento não vincula o Ministério Público.'],
      ],
      [
        'Quando cabe a identificação criminal',
        'Mesmo com documento, cabe quando: o documento tem rasura ou indício de falsificação; é insuficiente para identificar; o indiciado porta documentos com dados conflitantes; a identificação é essencial às investigações, por despacho judicial, de ofício ou mediante representação da polícia, do MP ou da defesa; consta de registros policiais o uso de outros nomes; o estado de conservação, a distância temporal ou o local da expedição impede a identificação. A Lei 15.295/2025 acrescentou o recebimento da denúncia por crime praticado com grave violência contra a pessoa, crime contra a liberdade sexual ou contra vulnerável, crimes dos arts. 240 a 241-C do ECA ou participação em organização criminosa que use armas.',
        ['Inclui processo datiloscópico e fotográfico, juntados ao inquérito.', 'Reconhecimento por foto de arquivo não é identificação criminal.'],
      ],
      [
        'Perfil genético',
        'O material biológico pode ser coletado na hipótese essencial à investigação, com ordem judicial, e nas hipóteses novas. O perfil não pode revelar traços somáticos ou comportamentais, exceto gênero, e fica em banco sigiloso, gerido por perícia oficial. Se o réu é absolvido, o perfil é excluído; condenado, pode pedir a exclusão 20 anos após o cumprimento da pena. Na execução penal, desde a Lei 15.295/2025, todo condenado a reclusão em regime inicial fechado fornece o perfil no ingresso no presídio (art. 9º-A da LEP), e a recusa é falta grave.',
        ['A constitucionalidade da coleta obrigatória está em discussão no STF (Tema 905): confira o andamento antes da prova.', 'A amostra só serve para identificar: a lei proíbe a fenotipagem.'],
      ],
    ],
    tabela: {
      titulo: 'Quem pode o quê na investigação',
      colunas: ['Ato', 'Delegado', 'Ministério Público', 'Juiz'],
      linhas: [
        ['Presidir inquérito policial', 'Sim', 'Não', 'Não'],
        ['Investigar por meio próprio', 'Sim', 'Sim, com limites (STF, Tema 184)', 'Não'],
        ['Indiciar', 'Sim, privativo', 'Não', 'Não'],
        ['Requisitar diligências à polícia', 'Representa quando precisa de ordem', 'Sim', 'Só nos limites do sistema acusatório'],
        ['Arquivar inquérito', 'Nunca', 'Decide, submete ao juiz e comunica a vítima, o investigado e a polícia', 'Recebe a manifestação e provoca a revisão do MP se houver patente ilegalidade ou teratologia'],
      ],
    },
    mnemonicos: [
      ['A-RE com despacho', 'Avocação e REdistribuição só com despacho fundamentado', 'Lei 12.830, art. 2º, § 4º.'],
      ['JEE', 'Natureza Jurídica, Essencial e Exclusiva de Estado', 'Funções de polícia judiciária.'],
    ],
    dicas: [
      'Alternativa que dá inamovibilidade ao delegado está errada: a lei exige só fundamentação.',
      'Documento de identidade novo, íntegro e sem dúvida: não há identificação criminal, por mais grave que seja o crime em investigação, salvo as hipóteses legais.',
    ],
    pegadinhas: [
      ['O indiciamento é privativo do delegado.', 'Admitir que o promotor requisite o indiciamento.'],
      ['O MP pode investigar por autoridade própria.', 'Dizer que a Lei 12.830 deu exclusividade de investigação à polícia.'],
      ['Carteira profissional e documento militar servem como identificação civil.', 'Aceitar apenas o RG.'],
    ],
    armadilha: '"Exclusivas de Estado" qualifica a natureza da função, e não um monopólio do delegado sobre toda investigação. O STF admite investigação pelo Ministério Público, com controle judicial e respeito a direitos.',
    exemplo: {
      titulo: 'Troca do delegado do caso',
      cenario: 'Um inquérito contra um empresário influente é retirado do delegado por mensagem do chefe, sem explicação. No mesmo caso, o promotor "requisita" o indiciamento.',
      passos: [
        'Avocação exige despacho fundamentado e uma das duas causas legais.',
        'Mensagem sem motivo não cumpre a lei: ato inválido.',
        'O promotor pode requisitar diligências ou denunciar, mas não impor o indiciamento.',
      ],
      conclusao: 'A retirada é ilegal e a requisição de indiciamento não vincula o delegado.',
    },
    jurisprudencia: [
      'STF, Tema 184 (RE 593.727): o Ministério Público pode promover investigações penais por autoridade própria, respeitados os direitos e garantias.',
    ],
    quiz: [
      ['O inquérito pode ser avocado pelo superior hierárquico:', ['Livremente', 'Por despacho fundamentado, por interesse público ou inobservância de procedimento', 'Só por ordem do juiz', 'Nunca'], 1, 'Lei 12.830, art. 2º, § 4º.'],
      ['Pessoa apresenta RG com rasura no nome. A identificação criminal:', ['É vedada pela Constituição', 'É permitida pela Lei 12.037', 'Depende de sentença', 'Exige flagrante'], 1, 'Rasura ou indício de falsificação: art. 3º, I.'],
    ],
  }),
];
