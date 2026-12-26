import type { ProvaDiscursivaCaso } from './discursivas';

/** Peças e questões no formato cobrado para delegado de polícia civil. */
export const CASOS_DISCURSIVOS_DELEGADO: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-delegado-01',
    concursoId: 'pc-delegado',
    titulo: 'Peça: representação por prisão preventiva e busca domiciliar',
    contextoCasoPratico:
      'O 3º Distrito Policial investiga três roubos a farmácias cometidos em vinte dias, todos com arma de fogo. No último, em 10 de março, um funcionário levou uma coronhada. Imagens de segurança mostram o mesmo homem nos três locais, com a mesma motocicleta, registrada em nome de Bruno Alves. Duas vítimas o reconheceram em procedimento que seguiu o art. 226 do CPP. Em 15 de março, Bruno procurou uma dessas vítimas no trabalho e disse que ela "sabia o que acontecia com quem falava demais". Ele responde a outra ação penal por roubo. Uma testemunha viu Bruno guardar a arma e celulares das vítimas na casa dele, na Rua das Acácias, 120, fundos.',
    perguntaComando:
      'Na condição de delegado responsável pelo inquérito, elabore em 40 a 60 linhas a peça adequada para obter a custódia do investigado e a apreensão da arma e dos celulares. Indique o fundamento legal, demonstre os requisitos com os fatos do caso e formule os pedidos. Não crie fatos novos.',
    padraoRespostaOficial:
      'A peça é a representação por prisão preventiva cumulada com busca e apreensão domiciliar, dirigida ao juízo criminal competente.\n\n1. Fundamento e legitimidade: art. 144, § 4º, da Constituição, Lei 12.830/2013 e arts. 282, § 2º, e 311 do CPP, que admitem a representação da autoridade policial na fase de investigação.\n\n2. Cabimento: o roubo majorado pelo emprego de arma de fogo (art. 157, § 2º-A, I, do CP) é crime doloso com pena máxima superior a quatro anos, o que atende ao art. 313, I, do CPP.\n\n3. Prova do crime e indícios de autoria: imagens dos três locais, motocicleta registrada em nome do investigado, reconhecimento feito conforme o art. 226 e relato da testemunha.\n\n4. Perigo gerado pela liberdade (art. 312): garantia da ordem pública, pela reiteração em vinte dias, pela violência empregada e pela ação penal em curso, critérios de periculosidade do art. 312, § 3º; conveniência da instrução criminal, pela ameaça à vítima em 15 de março. Os fatos são contemporâneos, como exige o art. 312, § 2º, e não se invoca gravidade abstrata, vedada pelo § 4º.\n\n5. Insuficiência de outras cautelares: comparecimento periódico, proibição de contato ou monitoração do art. 319 não impedem nova ameaça nem novos roubos. A justificativa individualizada atende ao art. 282, § 6º.\n\n6. Busca domiciliar: há fundadas razões para apreender arma, instrumentos do crime e coisas obtidas por meio criminoso (art. 240, § 1º, b, d, e e h). O endereço deve ser indicado com precisão, com o nome do morador e os fins da diligência (art. 243), e o cumprimento ocorre durante o dia (art. 5º, XI, da Constituição).\n\n7. Pedidos: decretação da preventiva e expedição do mandado de prisão; mandado de busca para a Rua das Acácias, 120, fundos; autorização para acesso aos dados dos celulares apreendidos; decisão sem ouvir antes o investigado, pelo perigo de ineficácia (art. 282, § 3º); manifestação do Ministério Público e sigilo. Encerrar com local, data e cargo, sem assinatura que identifique o candidato.',
    criteriosAvaliacao: [
      { criterio: 'Peça, endereçamento e legitimidade', pesoMaximo: 3, descricao: 'Representação ao juízo criminal com base no art. 311 do CPP e na Lei 12.830/2013.' },
      { criterio: 'Cabimento e indícios de autoria', pesoMaximo: 4, descricao: 'Roubo majorado, art. 313, I, imagens, motocicleta e reconhecimento conforme o art. 226.' },
      { criterio: 'Perigo da liberdade e outras cautelares', pesoMaximo: 6, descricao: 'Ordem pública e instrução criminal com fatos contemporâneos; insuficiência do art. 319.' },
      { criterio: 'Busca domiciliar', pesoMaximo: 4, descricao: 'Fundadas razões do art. 240, endereço preciso do art. 243 e cumprimento durante o dia.' },
      { criterio: 'Pedidos e linguagem', pesoMaximo: 3, descricao: 'Mandados, acesso aos dados dos celulares, sigilo e manifestação do Ministério Público.' },
    ],
    dicasRedacaoBanca: [
      'Ligue cada requisito a um fato do enunciado. Citar "garantia da ordem pública" sem o fato correspondente vale pouco.',
      'Não assine com nome próprio: qualquer sinal que identifique o candidato pode anular a prova.',
      'Peça o acesso aos dados do celular de forma expressa. A apreensão do aparelho não autoriza, por si, a leitura do conteúdo.',
    ],
  },
  {
    id: 'discursiva-delegado-02',
    concursoId: 'pc-delegado',
    titulo: 'Flagrante por descumprimento de medida protetiva',
    contextoCasoPratico:
      'Ana obteve medida protetiva que proíbe Paulo, seu ex-companheiro, de se aproximar dela a menos de 300 metros. Paulo foi intimado. Três semanas depois, às 22h, ele foi preso por policiais militares no portão da casa de Ana, gritando que voltaria para matá-la. Apresentado na delegacia, o advogado de Paulo pediu que o delegado arbitrasse fiança e disse que o fato não é crime, porque a medida foi concedida por juiz da vara cível.',
    perguntaComando:
      'Como delegado de plantão, responda em 20 a 30 linhas: (1) qual é a tipificação do descumprimento e se a origem cível da decisão afasta o crime; (2) se o delegado pode conceder fiança; e (3) quais providências devem ser tomadas na delegacia e qual medida cautelar pode ser representada ao juiz.',
    padraoRespostaOficial:
      '1. A conduta se amolda ao art. 24-A da Lei 11.340/2006, crime de descumprimento de decisão judicial que defere medida protetiva de urgência, com pena de reclusão de dois a cinco anos e multa após a Lei 14.994/2024. O § 1º afirma que o crime independe da competência civil ou criminal do juiz que deferiu a medida, o que afasta o argumento da defesa. A ameaça de morte (art. 147 do CP) é apurada em conjunto, pois o § 3º do art. 24-A não exclui outras sanções.\n\n2. O delegado não pode arbitrar fiança. O art. 24-A, § 2º, reserva essa decisão à autoridade judicial quando há prisão em flagrante. A regra especial prevalece sobre o art. 322 do CPP, que em geral permite fiança policial para crimes com pena máxima de até quatro anos, limite que o tipo atual também ultrapassa.\n\n3. Cabe lavrar o auto de prisão em flagrante, ouvir o condutor, as testemunhas, a vítima e o conduzido, entregar a nota de culpa em até 24 horas e comunicar a prisão ao juiz, ao Ministério Público, à família ou pessoa indicada e, sem advogado, à Defensoria Pública. O preso segue para a audiência de custódia. Ana deve receber atendimento e proteção, com atualização da avaliação de risco e informação sobre abrigo. O delegado pode representar pela prisão preventiva, admitida pelo art. 313, III, do CPP para garantir a execução das medidas protetivas e pelo art. 20 da Lei 11.340/2006, com base no descumprimento e na ameaça concreta. Pode ainda sugerir monitoração eletrônica.',
    criteriosAvaliacao: [
      { criterio: 'Crime do art. 24-A', pesoMaximo: 6, descricao: 'Reclusão de dois a cinco anos e irrelevância da competência civil ou criminal do juiz.' },
      { criterio: 'Fiança', pesoMaximo: 5, descricao: 'Somente a autoridade judicial pode conceder fiança no flagrante, conforme o § 2º.' },
      { criterio: 'Providências na delegacia', pesoMaximo: 5, descricao: 'Auto de prisão, nota de culpa em 24 horas, comunicações e proteção da vítima.' },
      { criterio: 'Medida cautelar', pesoMaximo: 4, descricao: 'Representação pela prisão preventiva com base no art. 313, III, do CPP.' },
    ],
    dicasRedacaoBanca: [
      'Responda na ordem do comando, um parágrafo para cada item.',
      'Indique a pena atual. Quem estudou por material antigo ainda escreve detenção de três meses a dois anos.',
    ],
  },
  {
    id: 'discursiva-delegado-03',
    concursoId: 'pc-delegado',
    titulo: 'Morte suspeita: enforcamento ou estrangulamento',
    contextoCasoPratico:
      'Marta foi encontrada morta no quarto, com um lençol amarrado ao pescoço e à grade da janela. O marido afirmou que ela se matou. O perito registrou sulco no pescoço horizontal, contínuo e de profundidade uniforme, abaixo da cartilagem tireóidea, além de escoriações nos antebraços. Antes da perícia, um vizinho cortou o lençol e deixou o corpo sobre a cama, e um policial guardou o lençol em um saco sem lacre.',
    perguntaComando:
      'Em 20 a 30 linhas, responda: (1) o que diferencia o sulco do enforcamento do sulco do estrangulamento e o que os achados indicam; (2) qual é a importância do exame de corpo de delito e do local neste caso; e (3) quais são os problemas na cadeia de custódia e como o delegado deve agir diante deles.',
    padraoRespostaOficial:
      '1. No enforcamento, a constrição decorre do peso do corpo. O sulco costuma ser oblíquo, ascendente em direção ao nó, descontínuo e mais profundo na parte oposta ao nó, em geral acima da cartilagem tireóidea. No estrangulamento, a força é externa ao peso da vítima, e o sulco tende a ser horizontal, contínuo, de profundidade uniforme e mais baixo. Os achados descritos são típicos de estrangulamento. Somados às escoriações nos antebraços, compatíveis com defesa, afastam a versão de suicídio como hipótese principal e apontam para homicídio com simulação. Se confirmada a violência doméstica contra a mulher, a investigação segue pelo feminicídio, art. 121-A do CP. O conjunto do laudo é que decide, porque há enforcamentos atípicos.\n\n2. O homicídio deixa vestígios, e o exame de corpo de delito é indispensável, sem que a confissão o supra (art. 158 do CPP). A necropsia informa causa, tempo e meio da morte. O exame do local permite conferir altura da grade, resistência do lençol, posição do corpo e sinais de luta. A autoridade policial deve dirigir-se ao local e providenciar para que não se alterem o estado e a conservação das coisas até a chegada dos peritos (art. 6º, I, do CPP).\n\n3. A cadeia de custódia começa com a preservação do local e abrange isolamento, fixação, coleta, acondicionamento e lacre (arts. 158-A a 158-F). O local foi alterado pelo vizinho e o lençol foi guardado sem lacre. O delegado deve registrar as alterações, identificar quem as fez, ouvir o vizinho e o policial, lacrar e encaminhar o lençol à perícia com a descrição do ocorrido e requisitar exame genético. A quebra não torna a prova automaticamente ilícita: a jurisprudência do STJ manda avaliar a confiabilidade do vestígio em conjunto com as demais provas.',
    criteriosAvaliacao: [
      { criterio: 'Diferença entre os sulcos', pesoMaximo: 7, descricao: 'Enforcamento oblíquo e descontínuo; estrangulamento horizontal, contínuo e uniforme.' },
      { criterio: 'Corpo de delito e local', pesoMaximo: 6, descricao: 'Art. 158 do CPP, necropsia e preservação do local até a chegada dos peritos.' },
      { criterio: 'Cadeia de custódia', pesoMaximo: 7, descricao: 'Lacre, registro das alterações e avaliação da confiabilidade do vestígio.' },
    ],
    dicasRedacaoBanca: [
      'Descreva o achado, diga o que ele indica e só então conclua. O raciocínio precisa aparecer no texto.',
      'Evite afirmar certeza sobre a causa da morte antes do laudo.',
    ],
  },
];
