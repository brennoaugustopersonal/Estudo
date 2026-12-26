import type { ConcursoId, Questao } from '../types';
import { TODAS_CARREIRAS, TODAS_POLICIAS, TRANSITO_TODOS } from '../utils/questionEngineHelpers';
import { questoesDaBateria, type ItemCE, type Multipla } from './baterias';

interface NucleoTreino {
  topicoId: string;
  topicoNome: string;
  /** Completa a frase "Sobre ...". */
  tema: string;
  disciplinaId: string;
  concursos: ConcursoId[];
  fonte: [nome: string, url: string];
  /** Um fato por linha: afirmação certa | a mesma afirmação com erro | explicação. */
  fatos: string;
}

export interface Fato {
  certa: string;
  errada: string;
  comentario: string;
}

const NUCLEOS: NucleoTreino[] = [
  {
    topicoId: 'aplicacao-lei-penal', topicoNome: 'Aplicação da Lei Penal no Tempo e Espaço',
    tema: 'a aplicação da lei penal', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 1º a 7º do Código Penal', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    fatos: `
Considera-se praticado o crime no momento da ação ou da omissão, ainda que outro seja o momento do resultado. | Considera-se praticado o crime no momento em que se produz o resultado, ainda que outro seja o momento da ação. | Para o tempo do crime, o art. 4º do CP adota a teoria da atividade: vale o momento da conduta.
Quanto ao lugar do crime, o Código Penal adota a teoria da ubiquidade, que abrange o local da conduta e o do resultado. | Quanto ao lugar do crime, o Código Penal adota a teoria da atividade, que considera apenas o local da conduta. | Art. 6º do CP: vale tanto o lugar da ação ou omissão quanto o lugar onde o resultado se produziu ou deveria produzir-se.
A lei posterior que favorece o agente aplica-se aos fatos anteriores, mesmo que já decididos por sentença transitada em julgado. | A lei posterior que favorece o agente aplica-se aos fatos anteriores, desde que a sentença ainda não tenha transitado em julgado. | Art. 2º, parágrafo único, do CP: a lei mais benéfica retroage e alcança até a condenação definitiva.
A lei temporária aplica-se ao fato praticado durante a sua vigência, mesmo depois de encerrado o período de sua duração. | A lei temporária deixa de aplicar-se ao fato praticado durante a sua vigência assim que se encerra o período de sua duração. | Art. 3º do CP: as leis excepcionais e temporárias são ultrativas.
A lei penal mais grave aplica-se ao crime continuado ou permanente se entrar em vigor antes de cessada a continuidade ou a permanência. | A lei penal mais grave não se aplica ao crime continuado ou permanente iniciado antes dela, ainda que a permanência continue. | Súmula 711 do STF: como a conduta prossegue sob a lei nova, é ela que rege o fato.
O crime contra a vida do Presidente da República praticado no estrangeiro fica sujeito à lei brasileira, ainda que o agente seja absolvido no exterior. | O crime contra a vida do Presidente da República praticado no estrangeiro só fica sujeito à lei brasileira se o agente entrar no território nacional. | Art. 7º, I, "a", e § 1º, do CP: é caso de extraterritorialidade incondicionada.`,
  },
  {
    topicoId: 'erro-tipo-proibicao', topicoNome: 'Teoria do Crime: Erro de Tipo e Erro de Proibição',
    tema: 'erro de tipo e erro de proibição', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 20 e 21 do Código Penal', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    fatos: `
O erro sobre elemento constitutivo do tipo legal exclui o dolo, mas permite a punição por crime culposo, se previsto em lei. | O erro sobre elemento constitutivo do tipo legal exclui a culpabilidade, mas mantém íntegro o dolo do agente. | Art. 20 do CP: quem erra sobre o fato não age com dolo. Se o erro era evitável, responde por culpa, quando houver forma culposa.
O erro inevitável sobre a ilicitude do fato isenta de pena. | O erro inevitável sobre a ilicitude do fato exclui o dolo e torna a conduta atípica. | Art. 21 do CP: o erro de proibição atinge a culpabilidade, e não o tipo.
O erro evitável sobre a ilicitude do fato pode diminuir a pena de um sexto a um terço. | O erro evitável sobre a ilicitude do fato isenta de pena, assim como o inevitável. | Art. 21, segunda parte, do CP: se era possível conhecer a ilicitude, há apenas redução da pena.
No erro sobre a pessoa, consideram-se as condições da vítima que o agente pretendia atingir. | No erro sobre a pessoa, consideram-se as condições da vítima que o agente de fato atingiu. | Art. 20, § 3º, do CP: vale a chamada vítima virtual, a pretendida.
O desconhecimento da lei é inescusável. | O desconhecimento da lei isenta o agente de pena. | Art. 21 do CP. O desconhecimento da lei não se confunde com o erro sobre a ilicitude do fato; ele serve apenas como atenuante (art. 65, II).
Responde pelo crime o terceiro que determina o erro. | Responde pelo crime apenas quem atuou em erro, e não o terceiro que o determinou. | Art. 20, § 2º, do CP: o terceiro provocador do erro é quem responde.`,
  },
  {
    topicoId: 'iter-criminis', topicoNome: 'Iter Criminis: Tentativa, Desistência e Arrependimento',
    tema: 'tentativa, desistência e arrependimento', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 14 a 17 do Código Penal', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    fatos: `
Quem desiste voluntariamente de prosseguir na execução só responde pelos atos já praticados. | Quem desiste voluntariamente de prosseguir na execução responde pelo crime na forma tentada, com pena reduzida. | Art. 15 do CP: na desistência voluntária não há tentativa, porque foi o próprio agente quem impediu a consumação.
A tentativa é punida, em regra, com a pena do crime consumado, diminuída de um a dois terços. | A tentativa é punida, em regra, com a pena do crime consumado, diminuída de um sexto a um terço. | Art. 14, parágrafo único, do CP: redução de 1/3 a 2/3, conforme a proximidade da consumação.
No arrependimento posterior, a reparação do dano deve ocorrer até o recebimento da denúncia ou da queixa. | No arrependimento posterior, a reparação do dano pode ocorrer até a publicação da sentença condenatória. | Art. 16 do CP. Depois do recebimento e antes do julgamento, a reparação é apenas atenuante (art. 65, III, "b").
O arrependimento posterior só cabe nos crimes cometidos sem violência ou grave ameaça à pessoa. | O arrependimento posterior cabe também no roubo, desde que a vítima seja integralmente ressarcida. | Art. 16 do CP: violência ou grave ameaça à pessoa afasta o benefício.
Não se pune a tentativa quando, por ineficácia absoluta do meio, é impossível consumar-se o crime. | Não se pune a tentativa quando, por ineficácia relativa do meio, é mais difícil consumar-se o crime. | Art. 17 do CP: o crime impossível exige ineficácia absoluta do meio ou impropriedade absoluta do objeto.
A desistência precisa ser voluntária, ainda que a ideia de parar tenha partido de outra pessoa. | A desistência precisa ser espontânea, e perde o efeito se a ideia de parar partiu de outra pessoa. | A lei exige voluntariedade, e não espontaneidade: basta que o agente pudesse prosseguir e tenha escolhido parar.`,
  },
  {
    topicoId: 'crimes-contra-pessoa', topicoNome: 'Crimes contra a Pessoa e Feminicídio (Lei 14.994/2024)',
    tema: 'os crimes contra a pessoa', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 121 a 129 do Código Penal; Lei nº 14.994/2024', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    fatos: `
O feminicídio é crime autônomo, previsto no art. 121-A do Código Penal, com pena de reclusão de 20 a 40 anos. | O feminicídio é qualificadora do homicídio, prevista no art. 121, § 2º, do Código Penal, com pena de 12 a 30 anos. | A Lei nº 14.994/2024 retirou o feminicídio do rol das qualificadoras e criou o art. 121-A.
Induzir ou instigar alguém ao suicídio é crime mesmo que a vítima não sofra lesão alguma. | Induzir ou instigar alguém ao suicídio só é crime se a vítima morrer ou sofrer lesão corporal grave. | Desde a Lei nº 13.968/2019, o caput do art. 122 é crime formal. O resultado lesão grave ou morte agrava a pena.
O homicídio praticado por motivo de relevante valor moral tem a pena reduzida de um sexto a um terço. | O homicídio praticado por motivo de relevante valor moral tem a pena reduzida de um a dois terços. | Art. 121, § 1º, do CP: é o homicídio privilegiado, com redução de 1/6 a 1/3.
O homicídio pode ser ao mesmo tempo privilegiado e qualificado, se a qualificadora for de natureza objetiva. | O homicídio pode ser ao mesmo tempo privilegiado e qualificado, se a qualificadora for de natureza subjetiva. | O privilégio é subjetivo e só convive com qualificadora objetiva, como o meio cruel. O homicídio privilegiado-qualificado não é hediondo.
Não se pune o aborto praticado por médico se a gravidez resulta de estupro e há consentimento da gestante. | Não se pune o aborto praticado por médico se a gravidez resulta de estupro, desde que haja autorização judicial. | Art. 128, II, do CP: exige-se o consentimento da gestante ou de seu representante legal, e não autorização do juiz.
No homicídio culposo, o juiz pode deixar de aplicar a pena se as consequências do fato atingirem gravemente o próprio agente. | No homicídio culposo, o juiz deve reduzir a pena à metade se as consequências do fato atingirem gravemente o próprio agente. | Art. 121, § 5º, do CP: é hipótese de perdão judicial, que extingue a punibilidade.`,
  },
  {
    topicoId: 'crimes-patrimonio', topicoNome: 'Crimes contra o Patrimônio',
    tema: 'os crimes contra o patrimônio', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 155 a 180 do Código Penal', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    fatos: `
O roubo consuma-se com a inversão da posse do bem, mesmo por breve tempo e com perseguição imediata ao agente. | O roubo consuma-se quando o agente obtém a posse mansa e pacífica do bem, fora da vigilância da vítima. | Súmula 582 do STJ: a posse mansa e pacífica ou desvigiada é dispensável.
Há latrocínio consumado quando o homicídio se consuma, ainda que o agente não consiga subtrair os bens da vítima. | Há latrocínio tentado quando o homicídio se consuma, mas o agente não consegue subtrair os bens da vítima. | Súmula 610 do STF: o que define a consumação do latrocínio é a morte.
A vigilância por monitoramento eletrônico não torna, por si só, impossível o furto em estabelecimento comercial. | A vigilância por monitoramento eletrônico torna impossível o furto, por ineficácia absoluta do meio. | Súmula 567 do STJ: o sistema dificulta, mas não impede a consumação.
O crime de extorsão consuma-se independentemente da obtenção da vantagem indevida. | O crime de extorsão consuma-se somente com a obtenção da vantagem indevida. | Súmula 96 do STJ: a extorsão é crime formal.
No roubo, o emprego de arma de fogo aumenta a pena em dois terços. | No roubo, o emprego de arma de fogo aumenta a pena de um terço até a metade. | Art. 157, § 2º-A, I, do CP. O aumento de 1/3 até metade é o do § 2º, que inclui a arma branca (inciso VII).
Na apropriação indébita, o agente já tem a posse ou a detenção lícita da coisa e passa a agir como dono. | Na apropriação indébita, o agente obtém a posse da coisa por fraude, já com a intenção de não devolver. | Se a fraude é usada para conseguir a entrega da coisa, o crime é de estelionato (art. 171 do CP).`,
  },
  {
    topicoId: 'crimes-adm-publica', topicoNome: 'Crimes contra a Administração Pública',
    tema: 'os crimes contra a administração pública', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 312 a 333 do Código Penal', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    fatos: `
Exigir vantagem indevida em razão da função é concussão. | Exigir vantagem indevida em razão da função é corrupção passiva. | O verbo decide: exigir é concussão (art. 316); solicitar, receber ou aceitar promessa é corrupção passiva (art. 317).
A concussão consuma-se com a exigência, ainda que a vantagem não seja recebida. | A concussão consuma-se com o recebimento da vantagem exigida pelo funcionário. | É crime formal: o recebimento é mero exaurimento.
Pratica prevaricação quem deixa de praticar ato de ofício para satisfazer interesse ou sentimento pessoal. | Pratica prevaricação quem deixa de praticar ato de ofício por influência de outrem, sem interesse próprio. | Art. 319 do CP. Ceder a pedido ou influência de outrem é corrupção passiva privilegiada (art. 317, § 2º).
No peculato culposo, a reparação do dano antes da sentença irrecorrível extingue a punibilidade. | No peculato doloso, a reparação do dano antes da sentença irrecorrível extingue a punibilidade. | Art. 312, § 3º, do CP: a regra só vale para o peculato culposo. Se a reparação é posterior à sentença, reduz a pena à metade.
Patrocinar interesse privado perante a administração, valendo-se da qualidade de funcionário, é advocacia administrativa. | Patrocinar interesse privado perante a administração, valendo-se da qualidade de funcionário, é tráfico de influência. | Art. 321 do CP. O tráfico de influência (art. 332) é crime de particular que diz influir em ato de funcionário.
O particular que concorre para o peculato, sabendo da condição de funcionário do autor, responde pelo mesmo crime. | O particular que concorre para o peculato, sabendo da condição de funcionário do autor, responde por furto. | Art. 30 do CP: a condição de funcionário é elementar do tipo e se comunica ao coautor ou partícipe que a conhece.`,
  },
  {
    topicoId: 'concurso-crimes', topicoNome: 'Concurso de Crimes e Prescrição Penal',
    tema: 'o concurso de crimes', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 69 a 72 e 119 do Código Penal', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    fatos: `
No concurso material, as penas de cada crime são somadas. | No concurso material, aplica-se a pena mais grave, aumentada de um sexto até metade. | Art. 69 do CP: mais de uma ação ou omissão, com cúmulo das penas.
No concurso formal próprio, aplica-se a pena mais grave, aumentada de um sexto até metade. | No concurso formal próprio, aplica-se a pena mais grave, aumentada de um sexto a dois terços. | Art. 70 do CP: 1/6 até a metade. O aumento de 1/6 a 2/3 é o do crime continuado comum (art. 71).
Havendo desígnios autônomos em uma só ação dolosa, as penas dos crimes são somadas. | Havendo desígnios autônomos em uma só ação dolosa, aplica-se uma só pena, com aumento. | Art. 70, parte final, do CP: é o concurso formal impróprio.
A pena do concurso formal não pode exceder a que seria cabível pela regra do concurso material. | A pena do concurso formal pode exceder a que seria cabível pela regra do concurso material. | Art. 70, parágrafo único, do CP: é o concurso material benéfico.
No concurso de crimes, a prescrição incide sobre a pena de cada um, isoladamente. | No concurso de crimes, a prescrição incide sobre o total das penas somadas. | Art. 119 do CP. Pelo mesmo motivo, o acréscimo da continuidade não conta para a prescrição (Súmula 497 do STF).
No concurso de crimes, as penas de multa são aplicadas distinta e integralmente. | No concurso de crimes, aplica-se apenas a pena de multa mais alta. | Art. 72 do CP.`,
  },
  {
    topicoId: 'inquerito-policial', topicoNome: 'Inquérito Policial e Arquivamento (Art. 28 CPP)',
    tema: 'o inquérito policial', disciplinaId: 'dir-processual-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 4º a 23 do Código de Processo Penal; Súmula Vinculante 14', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
    fatos: `
A autoridade policial não pode mandar arquivar os autos de inquérito. | A autoridade policial pode mandar arquivar os autos de inquérito em caso de atipicidade manifesta. | Art. 17 do CPP: é a característica da indisponibilidade.
Pela regra do Código de Processo Penal, o inquérito termina em 10 dias se o indiciado estiver preso e em 30 dias se estiver solto. | Pela regra do Código de Processo Penal, o inquérito termina em 15 dias se o indiciado estiver preso e em 60 dias se estiver solto. | Art. 10 do CPP. Leis especiais têm outros prazos, como a de drogas (30 e 90 dias).
O defensor tem acesso amplo aos elementos de prova já documentados no inquérito que digam respeito ao direito de defesa. | O defensor tem acesso amplo às diligências ainda em andamento no inquérito, como a escuta telefônica em curso. | Súmula Vinculante 14: o acesso alcança o que já está documentado, para não frustrar a diligência em curso.
O Ministério Público pode oferecer denúncia sem inquérito policial, se já tiver elementos suficientes. | O Ministério Público depende do inquérito policial para oferecer denúncia nos crimes de ação pública. | O inquérito é dispensável (arts. 12, 27 e 39, § 5º, do CPP).
Nos crimes de ação pública condicionada, o inquérito não pode começar sem a representação. | Nos crimes de ação pública condicionada, o inquérito pode começar de ofício, e a representação só é exigida para a denúncia. | Art. 5º, § 4º, do CPP: a representação da vítima é condição também para investigar.
Vícios do inquérito, por si só, não anulam a ação penal. | Vícios do inquérito, por si só, anulam a ação penal proposta com base nele. | O inquérito é peça informativa. Prova ilícita colhida nele, porém, é desentranhada (art. 157 do CPP).`,
  },
  {
    topicoId: 'prisoes-cautelares', topicoNome: 'Prisões: Flagrante, Preventiva e Temporária',
    tema: 'prisões e medidas cautelares', disciplinaId: 'dir-processual-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 282 a 316 do CPP; Lei nº 7.960/1989', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
    fatos: `
O juiz não pode decretar a prisão preventiva de ofício, nem converter de ofício o flagrante em preventiva. | O juiz pode converter de ofício o flagrante em preventiva na audiência de custódia, por ser ato urgente. | Art. 311 do CPP, com a Lei nº 13.964/2019: é preciso requerimento ou representação policial.
A prisão temporária só cabe durante a investigação. | A prisão temporária cabe na investigação e no curso da ação penal. | Art. 1º, I, da Lei nº 7.960/1989: é imprescindibilidade para as investigações do inquérito.
Nos crimes não hediondos, a prisão temporária dura 5 dias, prorrogáveis por igual período. | Nos crimes não hediondos, a prisão temporária dura 30 dias, prorrogáveis por igual período. | Art. 2º da Lei nº 7.960/1989. Os 30 dias mais 30 valem para hediondos e equiparados (Lei nº 8.072/1990, art. 2º, § 4º).
Não há crime quando a preparação do flagrante pela polícia torna impossível a consumação. | Há crime tentado quando a preparação do flagrante pela polícia torna impossível a consumação. | Súmula 145 do STF. Difere do flagrante esperado, em que a polícia só aguarda a ação, e que é válido.
A necessidade da prisão preventiva deve ser revisada a cada 90 dias pelo órgão que a decretou. | A necessidade da prisão preventiva deve ser revisada a cada 30 dias pelo juiz das garantias. | Art. 316, parágrafo único, do CPP. O STF decidiu que a falta da revisão não gera soltura automática.
A autoridade policial só pode conceder fiança quando a pena máxima não for superior a 4 anos. | A autoridade policial só pode conceder fiança quando a pena máxima não for superior a 2 anos. | Art. 322 do CPP. Acima disso, a fiança é pedida ao juiz, que decide em 48 horas.`,
  },
  {
    topicoId: 'cadeia-custodia-provas', topicoNome: 'Teoria da Prova e Cadeia de Custódia (Arts. 158-A a 158-F)',
    tema: 'provas e cadeia de custódia', disciplinaId: 'dir-processual-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 155 a 158-F e 226 do CPP', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
    fatos: `
A cadeia de custódia começa com a preservação do local do crime ou com procedimentos em que se detecte o vestígio. | A cadeia de custódia começa com a chegada do vestígio ao órgão oficial de perícia. | Art. 158-A, § 1º, do CPP: o rastreio nasce antes, no local ou no procedimento policial.
A coleta dos vestígios deve ser feita preferencialmente por perito oficial. | A coleta dos vestígios deve ser feita preferencialmente pelo primeiro agente que chegar ao local. | Art. 158-C do CPP. Quem reconhece um vestígio responde pela sua preservação.
Quando a infração deixa vestígios, a confissão do acusado não supre o exame de corpo de delito. | Quando a infração deixa vestígios, a confissão do acusado supre o exame de corpo de delito. | Art. 158 do CPP. Se os vestígios desapareceram, a prova testemunhal pode suprir a falta (art. 167).
O juiz não pode condenar com base apenas nos elementos do inquérito, salvo provas cautelares, não repetíveis e antecipadas. | O juiz pode condenar com base apenas nos elementos do inquérito, desde que fundamente a decisão. | Art. 155 do CPP: a prova deve ser produzida em contraditório judicial, com aquelas três ressalvas.
São inadmissíveis as provas derivadas das ilícitas, salvo se não houver nexo causal ou se vierem de fonte independente. | São admissíveis as provas derivadas das ilícitas, desde que o juiz da causa as considere relevantes. | Art. 157, § 1º, do CPP: é a teoria dos frutos da árvore envenenada e suas exceções.
Para o STJ, o reconhecimento de pessoas fora do procedimento do art. 226 do CPP é inválido. | Para o STJ, o procedimento do art. 226 do CPP para o reconhecimento de pessoas é mera recomendação. | Desde o HC 598.886, o STJ exige o rito legal, inclusive no reconhecimento por fotografia.`,
  },
  {
    topicoId: 'anpp-acao-penal', topicoNome: 'Ação Penal e ANPP (Art. 28-A CPP)',
    tema: 'ação penal e acordo de não persecução penal', disciplinaId: 'dir-processual-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 24 a 39 e 28-A do CPP', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
    fatos: `
O acordo de não persecução penal exige infração com pena mínima inferior a 4 anos. | O acordo de não persecução penal exige infração com pena máxima inferior a 4 anos. | Art. 28-A do CPP: olha-se a pena mínima, já com as causas de aumento e diminuição.
O acordo de não persecução penal depende de confissão formal e circunstanciada. | O acordo de não persecução penal dispensa a confissão, bastando a reparação do dano. | Art. 28-A, caput, do CPP. Também se exige pena mínima inferior a 4 anos e crime sem violência ou grave ameaça.
Não cabe acordo de não persecução penal nos crimes praticados em violência doméstica ou familiar. | Cabe acordo de não persecução penal nos crimes de violência doméstica, se a vítima concordar. | Art. 28-A, § 2º, IV, do CPP. A vedação vale também para crime contra a mulher por razões da condição do sexo feminino.
Cumprido integralmente o acordo de não persecução penal, o juiz declara extinta a punibilidade. | Cumprido integralmente o acordo de não persecução penal, o fato passa a contar como reincidência. | Art. 28-A, §§ 12 e 13, do CPP. O acordo só aparece em registro para impedir novo benefício em 5 anos.
A representação é irretratável depois de oferecida a denúncia. | A representação é irretratável depois de instaurado o inquérito. | Art. 25 do CPP. Na Lei Maria da Penha, a renúncia vale até o recebimento da denúncia, em audiência (art. 16).
Em regra, o prazo para a queixa ou a representação é de 6 meses, contados do dia em que se sabe quem é o autor. | Em regra, o prazo para a queixa ou a representação é de 6 meses, contados do dia em que o crime se consumou. | Art. 38 do CPP: é prazo decadencial, e o início é o conhecimento da autoria. Na violência doméstica e familiar contra a mulher são 12 meses (§ 2º).`,
  },
  {
    topicoId: 'busca-apreensao-competencia', topicoNome: 'Busca Pessoal/Veicular (Art. 244 CPP) e Competência',
    tema: 'busca, apreensão e competência', disciplinaId: 'dir-processual-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 69 a 91 e 240 a 250 do CPP', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
    fatos: `
A busca pessoal sem mandado exige fundada suspeita apoiada em elementos objetivos. | A busca pessoal sem mandado pode apoiar-se na experiência do policial, sem outro elemento. | Art. 244 do CPP. Para o STJ (RHC 158.580), intuição e atitude genérica não bastam.
O acesso às conversas do celular apreendido em flagrante exige autorização judicial ou consentimento válido do dono. | O acesso às conversas do celular apreendido em flagrante é livre, por ser objeto ligado ao crime. | A apreensão do aparelho é lícita, mas o conteúdo é protegido pela intimidade e pelo sigilo de dados.
A busca domiciliar com mandado deve ser feita de dia, salvo se o morador consentir que se faça à noite. | A busca domiciliar com mandado pode ser feita à noite, se o juiz autorizar expressamente. | Art. 5º, XI, da CF e art. 245 do CPP: a ordem judicial só vale para o dia.
Na conexão entre crime federal e crime estadual, os dois são julgados pela Justiça Federal. | Na conexão entre crime federal e crime estadual, cada um é julgado por sua Justiça. | Súmula 122 do STJ: a Justiça Federal atrai o crime conexo da estadual.
A competência é determinada, em regra, pelo lugar em que a infração se consumou. | A competência é determinada, em regra, pelo lugar do domicílio do réu. | Art. 70 do CPP. O domicílio do réu é critério subsidiário, quando não se conhece o lugar da infração (art. 72).
A busca em mulher será feita por outra mulher, se isso não retardar nem prejudicar a diligência. | A busca em mulher só pode ser feita por outra mulher, ainda que isso impeça a diligência. | Art. 249 do CPP: a preferência é a regra, mas cede diante do prejuízo à diligência.`,
  },
  {
    topicoId: 'recursos-tribunal-juri', topicoNome: 'Prazos Processuais, Recursos e Tribunal do Júri',
    tema: 'recursos e Tribunal do Júri', disciplinaId: 'dir-processual-penal', concursos: TODAS_POLICIAS,
    fonte: ['Arts. 406 a 497 e 574 a 667 do CPP', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
    fatos: `
Os prazos penais contam-se da intimação, e não da juntada do mandado aos autos. | Os prazos penais contam-se da juntada do mandado aos autos, e não da intimação. | Súmula 710 do STF. No processo civil é que se conta da juntada.
A apelação e o recurso em sentido estrito devem ser interpostos em 5 dias. | A apelação e o recurso em sentido estrito devem ser interpostos em 15 dias úteis. | Arts. 586 e 593 do CPP. Os prazos do CPP são contínuos e não se contam em dias úteis (art. 798).
Os embargos de declaração devem ser opostos em 2 dias. | Os embargos de declaração devem ser opostos em 5 dias úteis. | Arts. 382 e 619 do CPP. No juizado especial criminal o prazo é de 5 dias (Lei nº 9.099/1995, art. 83).
O latrocínio é julgado pelo juiz singular. | O latrocínio é julgado pelo Tribunal do Júri. | Súmula 603 do STF: o latrocínio é crime contra o patrimônio.
Da decisão que pronuncia o réu cabe recurso em sentido estrito. | Da decisão que pronuncia o réu cabe apelação. | Art. 581, IV, do CPP. Da impronúncia e da absolvição sumária é que cabe apelação (art. 416).
Em recurso exclusivo da defesa, a situação do réu não pode ser agravada. | Em recurso exclusivo da defesa, o tribunal pode agravar a pena se achar a sentença branda. | Art. 617 do CPP: vedação da reformatio in pejus.`,
  },
  {
    topicoId: 'lei-drogas-11343', topicoNome: 'Lei de Drogas (11.343/06) e Tema 506 STF',
    tema: 'a Lei de Drogas', disciplinaId: 'legislacao-especial', concursos: TODAS_POLICIAS,
    fonte: ['Lei nº 11.343/2006; STF, Tema 506', 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm'],
    fatos: `
O tráfico privilegiado não é equiparado a crime hediondo. | O tráfico privilegiado é equiparado a crime hediondo. | Art. 112, § 5º, da LEP, na linha do que o STF já havia decidido.
Para o STF, portar maconha para uso pessoal não é infração penal, mas continua sendo ato ilícito. | Para o STF, portar maconha para uso pessoal é conduta lícita, sem nenhuma consequência. | Tema 506: há apreensão da droga, advertência e medida educativa, sem efeito penal.
A quantidade de até 40 gramas de maconha gera presunção de uso que admite prova em contrário. | A quantidade de até 40 gramas de maconha afasta em definitivo a acusação de tráfico. | Tema 506: balança, anotações de venda e embalagens podem caracterizar tráfico mesmo com quantidade menor.
A associação para o tráfico exige duas ou mais pessoas. | A associação para o tráfico exige quatro ou mais pessoas. | Art. 35 da Lei nº 11.343/2006. A organização criminosa é que exige quatro ou mais.
No tráfico privilegiado, a pena pode ser reduzida de um sexto a dois terços. | No tráfico privilegiado, a pena pode ser reduzida de um sexto a um terço. | Art. 33, § 4º: para réu primário, de bons antecedentes, sem dedicação a atividades criminosas e que não integre organização.
O inquérito por tráfico termina em 30 dias se o indiciado estiver preso e em 90 dias se estiver solto. | O inquérito por tráfico termina em 10 dias se o indiciado estiver preso e em 30 dias se estiver solto. | Art. 51 da Lei nº 11.343/2006. O juiz pode duplicar os prazos, ouvido o Ministério Público.`,
  },
  {
    topicoId: 'lei-maria-penha-11340', topicoNome: 'Lei Maria da Penha (11.340/2006)',
    tema: 'a Lei Maria da Penha', disciplinaId: 'legislacao-especial', concursos: TODAS_POLICIAS,
    fonte: ['Lei nº 11.340/2006; Súmulas 536, 542, 588, 589 e 600 do STJ', 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm'],
    fatos: `
A lesão corporal leve em violência doméstica contra a mulher é de ação pública incondicionada. | A lesão corporal leve em violência doméstica contra a mulher depende de representação. | Súmula 542 do STJ. A ameaça contra a mulher por razões do sexo feminino também passou a dispensar representação (CP, art. 147, § 2º).
A medida protetiva de urgência independe de inquérito, de ação penal e de boletim de ocorrência. | A medida protetiva de urgência depende da instauração prévia de inquérito policial. | Art. 19, § 5º, da Lei nº 11.340/2006, incluído pela Lei nº 14.550/2023.
Descumprir medida protetiva de urgência é crime. | Descumprir medida protetiva de urgência é infração administrativa. | Art. 24-A da Lei nº 11.340/2006. Só o juiz pode conceder fiança nesse caso (§ 2º).
Em município que não é sede de comarca, o delegado pode afastar o agressor do lar. | Em município que não é sede de comarca, o afastamento do agressor aguarda sempre o juiz. | Art. 12-C: havendo risco atual ou iminente, o delegado afasta e, sem delegado no momento, o policial também. O juiz é comunicado em 24 horas.
A suspensão condicional do processo e a transação penal não se aplicam aos crimes da Lei Maria da Penha. | A suspensão condicional do processo e a transação penal aplicam-se aos crimes leves da Lei Maria da Penha. | Art. 41 da Lei nº 11.340/2006 e Súmula 536 do STJ.
A violência doméstica pode existir sem que autor e vítima morem juntos. | A violência doméstica pressupõe que autor e vítima morem sob o mesmo teto. | Súmula 600 do STJ e art. 5º, III, da Lei nº 11.340/2006.`,
  },
  {
    topicoId: 'lei-abuso-autoridade-13869', topicoNome: 'Lei de Abuso de Autoridade (13.869/2019)',
    tema: 'a Lei de Abuso de Autoridade', disciplinaId: 'legislacao-especial', concursos: TODAS_POLICIAS,
    fonte: ['Lei nº 13.869/2019', 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm'],
    fatos: `
O abuso de autoridade exige a finalidade de prejudicar alguém, de beneficiar-se ou de agir por capricho ou satisfação pessoal. | O abuso de autoridade pode ser culposo, quando o agente age com negligência grave no exercício da função. | Art. 1º, § 1º: só há crime com finalidade específica.
A divergência na interpretação da lei ou na avaliação de fatos e provas não configura abuso de autoridade. | A divergência na interpretação da lei configura abuso de autoridade se a decisão for reformada. | Art. 1º, § 2º: a lei afasta o chamado crime de hermenêutica.
A perda do cargo depende de reincidência em crime de abuso de autoridade e de motivação na sentença. | A perda do cargo é efeito automático já na primeira condenação por abuso de autoridade. | Art. 4º, parágrafo único: o efeito não é automático e depende também de o réu ser reincidente.
Os crimes de abuso de autoridade são de ação penal pública incondicionada. | Os crimes de abuso de autoridade são de ação penal pública condicionada à representação. | Art. 3º. Cabe ação privada se a pública não for intentada no prazo.
É crime cumprir mandado de busca domiciliar depois das 21 horas ou antes das 5 horas. | É crime cumprir mandado de busca domiciliar depois das 18 horas ou antes das 6 horas. | Art. 22, § 1º, III: a lei fixou a faixa permitida entre 5 h e 21 h.
Pode ser autor do abuso de autoridade quem exerce função pública de forma transitória e sem remuneração. | Só pode ser autor do abuso de autoridade quem ocupa cargo público efetivo e remunerado. | Art. 2º, parágrafo único: o conceito de agente público é amplo.`,
  },
  {
    topicoId: 'lei-orcrim-12850', topicoNome: 'Organizações Criminosas (12.850/13) e Lavagem (9.613/98)',
    tema: 'organização criminosa e lavagem de dinheiro', disciplinaId: 'legislacao-especial', concursos: TODAS_POLICIAS,
    fonte: ['Leis nº 12.850/2013 e nº 9.613/1998', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12850.htm'],
    fatos: `
A organização criminosa exige a associação de quatro ou mais pessoas, com divisão de tarefas. | A organização criminosa exige a associação de três ou mais pessoas, com divisão de tarefas. | Art. 1º, § 1º, da Lei nº 12.850/2013. Três ou mais pessoas é o número da associação criminosa (CP, art. 288).
A organização criminosa visa a infrações com pena máxima superior a 4 anos ou de caráter transnacional. | A organização criminosa visa a infrações com pena mínima superior a 4 anos ou de caráter transnacional. | Art. 1º, § 1º, da Lei nº 12.850/2013. A lei exige ainda quatro ou mais pessoas.
Ninguém pode ser condenado com fundamento apenas nas declarações do colaborador. | O réu pode ser condenado com fundamento apenas nas declarações do colaborador, se forem detalhadas. | Art. 4º, § 16, da Lei nº 12.850/2013. Elas também não bastam para cautelar nem para receber a denúncia.
A infiltração de agentes de polícia depende de autorização judicial. | A infiltração de agentes de polícia depende apenas de ordem do delegado que preside o inquérito. | Art. 10 da Lei nº 12.850/2013.
A lavagem de dinheiro pode ter como antecedente qualquer infração penal. | A lavagem de dinheiro só pode ter como antecedente os crimes do rol taxativo da lei. | A Lei nº 12.683/2012 acabou com o rol. Hoje até contravenção serve de antecedente.
O processo por lavagem não depende do julgamento da infração antecedente. | O processo por lavagem depende da condenação definitiva pela infração antecedente. | Art. 2º, II e § 1º, da Lei nº 9.613/1998: bastam indícios suficientes da infração antecedente.`,
  },
  {
    topicoId: 'estatuto-desarmamento-10826', topicoNome: 'Estatuto do Desarmamento (10.826/03) e Interceptação (9.296/96)',
    tema: 'o Estatuto do Desarmamento e a interceptação telefônica', disciplinaId: 'legislacao-especial', concursos: TODAS_POLICIAS,
    fonte: ['Lei nº 10.826/2003; Lei nº 9.296/1996', 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm'],
    fatos: `
Guardar arma irregular dentro da própria casa é posse, e não porte. | Guardar arma irregular dentro da própria casa é porte, e não posse. | Art. 12: posse é na residência ou no local de trabalho de que o agente seja titular ou responsável. Fora daí é porte (arts. 14 e 16).
Para o STF e o STJ, o porte de arma desmuniciada também é crime. | Para o STF e o STJ, o porte de arma desmuniciada é fato atípico. | É crime de perigo abstrato: não se exige risco concreto.
Quem transporta arma no carro comete porte, ainda que o carro seja seu instrumento de trabalho. | Quem transporta arma no carro comete posse, se o carro for seu instrumento de trabalho. | O veículo não é extensão da casa nem local de trabalho para o art. 12, segundo o STJ.
A interceptação telefônica não é admitida quando o fato é punido, no máximo, com detenção. | A interceptação telefônica é admitida quando o fato é punido com detenção, a pedido do Ministério Público. | Art. 2º, III, da Lei nº 9.296/1996: exige-se crime punido com reclusão.
A interceptação telefônica pode ser renovada sucessivamente, com decisão fundamentada. | A interceptação telefônica pode ser renovada uma única vez, por mais 15 dias. | Art. 5º da Lei nº 9.296/1996 e Tema 661 do STF: não há limite de renovações.
Adquirir munição sem autorização é crime, mesmo sem arma. | Adquirir munição sem autorização só é crime se houver arma compatível. | Arts. 12 e 14 punem arma, acessório ou munição. O STJ só afasta o crime em casos excepcionais, de quantidade ínfima.`,
  },
  {
    topicoId: 'tortura-hediondos', topicoNome: 'Crimes Hediondos (8.072/90) e Lei de Tortura (9.455/97)',
    tema: 'tortura e crimes hediondos', disciplinaId: 'legislacao-especial', concursos: TODAS_POLICIAS,
    fonte: ['Leis nº 9.455/1997 e nº 8.072/1990', 'https://www.planalto.gov.br/ccivil_03/leis/l8072.htm'],
    fatos: `
A tortura praticada para obter confissão pode ter como autor um particular. | A tortura praticada para obter confissão só pode ter como autor um agente público. | Art. 1º, I, da Lei nº 9.455/1997: é crime comum. Ser agente público aumenta a pena de 1/6 a 1/3.
A condenação por tortura acarreta a perda do cargo e a interdição para seu exercício pelo dobro do prazo da pena. | A condenação por tortura só acarreta a perda do cargo se a sentença declarar esse efeito com motivação. | Art. 1º, § 5º: para o STJ, o efeito é automático.
Quem se omite diante da tortura, tendo o dever de evitá-la, tem pena de detenção de 1 a 4 anos. | Quem se omite diante da tortura, tendo o dever de evitá-la, tem a mesma pena de quem a pratica. | Art. 1º, § 2º: a omissão tem pena própria, menor que a do caput.
A lei de tortura aplica-se ao crime cometido no exterior contra vítima brasileira. | A lei de tortura aplica-se somente ao crime cometido em território nacional. | Art. 2º da Lei nº 9.455/1997. Também vale se o agente estiver em local sob jurisdição brasileira.
A lei não pode impor regime inicial fechado a todos os condenados por crime hediondo, segundo o STF. | A lei pode impor regime inicial fechado a todos os condenados por crime hediondo, segundo o STF. | HC 111.840 e Tema 972: a obrigatoriedade fere a individualização da pena.
A tortura é insuscetível de graça ou anistia. | A tortura é insuscetível de graça, mas pode ser anistiada. | Art. 5º, XLIII, da CF, que também a declara inafiançável.`,
  },
  {
    topicoId: 'tratados-status-hierarquia', topicoNome: 'Hierarquia dos Tratados de Direitos Humanos e Controle de Convencionalidade',
    tema: 'a posição dos tratados de direitos humanos no Brasil', disciplinaId: 'direitos-humanos', concursos: TODAS_CARREIRAS,
    fonte: ['Art. 5º, §§ 2º e 3º, da CF; STF, RE 466.343', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
Os tratados de direitos humanos aprovados em dois turnos, em cada Casa, por três quintos dos votos equivalem a emendas. | Os tratados de direitos humanos aprovados em turno único, em cada Casa, por maioria absoluta equivalem a emendas. | Art. 5º, § 3º, da CF: é o mesmo rito das emendas constitucionais.
O Pacto de San José da Costa Rica tem status supralegal. | O Pacto de San José da Costa Rica tem status de emenda constitucional. | O Pacto foi incorporado em 1992, sem o rito do § 3º. Está abaixo da Constituição e acima das leis (RE 466.343).
É ilícita a prisão civil do depositário infiel, qualquer que seja a modalidade do depósito. | É lícita a prisão civil do depositário infiel, quando se tratar de depósito judicial. | Súmula Vinculante 25. Resta possível só a prisão civil do devedor de alimentos.
A Convenção sobre os Direitos das Pessoas com Deficiência tem status de emenda constitucional. | A Convenção sobre os Direitos das Pessoas com Deficiência tem status de lei ordinária. | Foi o primeiro tratado aprovado pelo rito do art. 5º, § 3º (Decreto nº 6.949/2009).
Os tratados que não tratam de direitos humanos têm, em regra, status de lei ordinária. | Os tratados que não tratam de direitos humanos têm, em regra, status supralegal. | A supralegalidade é própria dos tratados de direitos humanos. O CTN traz regra especial para os tributários (art. 98).
O juiz brasileiro pode controlar a compatibilidade das leis com os tratados de direitos humanos. | O controle da compatibilidade das leis com os tratados cabe apenas à Corte Interamericana. | É o controle de convencionalidade, que os juízes nacionais também exercem.`,
  },
  {
    topicoId: 'sistema-interamericano-uso-forca', topicoNome: 'Sistema Interamericano, Regras de Mandela e Uso Diferenciado da Força (Lei 13.060/14)',
    tema: 'o sistema interamericano e o uso da força', disciplinaId: 'direitos-humanos', concursos: TODAS_CARREIRAS,
    fonte: ['Lei nº 13.060/2014; Convenção Americana, arts. 44 e 61; Regras de Mandela', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13060.htm'],
    fatos: `
Não é legítimo o disparo de arma de fogo contra pessoa em fuga que esteja desarmada e não ofereça risco imediato. | É legítimo o disparo de arma de fogo contra pessoa em fuga, ainda que desarmada, se houver flagrante. | Art. 2º, parágrafo único, I, da Lei nº 13.060/2014.
Não é legítimo o disparo contra veículo que fura bloqueio policial, exceto se houver risco de morte ou lesão. | É legítimo o disparo contra veículo que fura bloqueio policial, por ser desobediência a ordem legal. | Art. 2º, parágrafo único, II, da Lei nº 13.060/2014.
Qualquer pessoa pode apresentar petição à Comissão Interamericana de Direitos Humanos. | Qualquer pessoa pode propor ação diretamente na Corte Interamericana de Direitos Humanos. | Art. 44 da Convenção. À Corte só chegam casos levados pelos Estados e pela Comissão (art. 61).
As Regras de Mandela proíbem o confinamento solitário por mais de 15 dias consecutivos. | As Regras de Mandela proíbem o confinamento solitário por mais de 30 dias consecutivos. | Regras 43 e 44: acima de 15 dias consecutivos, o confinamento é prolongado e vedado.
A Declaração Universal dos Direitos Humanos foi aprovada como resolução da Assembleia Geral da ONU. | A Declaração Universal dos Direitos Humanos foi aprovada como tratado aberto à ratificação dos Estados. | Resolução 217 A (III), de 1948. Os pactos de 1966 é que têm forma de tratado.
O uso de algemas é lícito em caso de resistência, de fundado receio de fuga ou de perigo à integridade física. | O uso de algemas é lícito em toda prisão em flagrante, como medida padrão de segurança. | Súmula Vinculante 11: a excepcionalidade deve ser justificada por escrito.`,
  },
  {
    topicoId: 'geracoes-caracteristicas-dh', topicoNome: 'Teoria Geral, Gerações/Dimensões e Incidente de Deslocamento de Competência',
    tema: 'as características dos direitos humanos', disciplinaId: 'direitos-humanos', concursos: TODAS_CARREIRAS,
    fonte: ['Teoria geral dos direitos humanos; art. 109, § 5º, da CF', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
Os direitos civis e políticos são apontados como direitos de primeira dimensão. | Os direitos civis e políticos são apontados como direitos de segunda dimensão. | A segunda dimensão reúne os direitos sociais, econômicos e culturais, ligados à igualdade.
O meio ambiente equilibrado é exemplo de direito de terceira dimensão. | O meio ambiente equilibrado é exemplo de direito de primeira dimensão. | A terceira dimensão é a da fraternidade: direitos difusos e coletivos.
Somente o Procurador-Geral da República pode suscitar o incidente de deslocamento de competência. | Qualquer membro do Ministério Público pode suscitar o incidente de deslocamento de competência. | Art. 109, § 5º, da CF: em caso de grave violação de direitos humanos.
O incidente de deslocamento de competência é julgado pelo Superior Tribunal de Justiça. | O incidente de deslocamento de competência é julgado pelo Supremo Tribunal Federal. | Art. 109, § 5º, da CF: se acolhido, o caso vai para a Justiça Federal.
Uma dimensão de direitos soma-se às anteriores. | Uma dimensão de direitos substitui as anteriores. | As dimensões se acumulam. Por isso a doutrina prefere "dimensão" a "geração".
Pela vedação do retrocesso, o Estado não pode suprimir direito social já concretizado sem medida que o compense. | Pela vedação do retrocesso, o Estado não pode alterar em nenhum ponto as leis que tratam de direitos sociais. | O princípio protege o núcleo já alcançado, sem congelar a legislação.`,
  },
  {
    topicoId: 'progressao-regime-112', topicoNome: 'Progressão de Regime (Art. 112 LEP, redação de 2026)',
    tema: 'a progressão de regime', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador', 'pf-agente'],
    fonte: ['Art. 112 da LEP, com as Leis nº 14.843/2024, nº 15.358/2026 e nº 15.402/2026', 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm'],
    fatos: `
O condenado primário por crime hediondo sem resultado morte progride após cumprir 70% da pena. | O condenado primário por crime hediondo sem resultado morte progride após cumprir 40% da pena. | Art. 112, V, da LEP, com a Lei nº 15.358/2026. Os 40% eram a fração anterior.
O condenado primário por crime cometido com violência ou grave ameaça à pessoa progride após cumprir 25% da pena. | O condenado primário por crime cometido com violência ou grave ameaça à pessoa progride após cumprir 16% da pena. | Art. 112, I, da LEP, com a Lei nº 15.402/2026.
A progressão de regime depende de boa conduta e do resultado do exame criminológico. | A progressão de regime depende de boa conduta, sendo proibido exigir exame criminológico. | Art. 112, § 1º, da LEP: a Lei nº 14.843/2024 tornou o exame obrigatório.
Não se admite a progressão por salto, do regime fechado direto para o aberto. | Admite-se a progressão por salto, do regime fechado direto para o aberto, a quem cumpriu metade da pena. | Súmula 491 do STJ.
A falta grave interrompe o prazo da progressão, que recomeça com base na pena remanescente. | A falta grave suspende o prazo da progressão, que depois continua de onde havia parado. | Art. 112, § 6º, da LEP e Súmula 534 do STJ.
O condenado primário por feminicídio progride após cumprir 75% da pena e não tem direito a livramento condicional. | O condenado primário por feminicídio progride após cumprir 55% da pena e pode obter livramento condicional. | Art. 112, VI, "d", da LEP, com a Lei nº 15.358/2026.`,
  },
  {
    topicoId: 'faltas-graves-art50', topicoNome: 'Faltas Disciplinares Graves (Art. 50 LEP) e Súmulas STJ',
    tema: 'as faltas disciplinares do preso', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador'],
    fonte: ['Arts. 49 a 60 da LEP; Súmulas 441, 526, 534 e 535 do STJ', 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm'],
    fatos: `
A tentativa de falta disciplinar é punida com a sanção da falta consumada. | A tentativa de falta disciplinar é punida com metade da sanção da falta consumada. | Art. 49, parágrafo único, da LEP. Não há a redução que o Código Penal prevê para os crimes.
A falta grave por crime doloso não depende do trânsito em julgado da condenação pelo novo fato. | A falta grave por crime doloso depende do trânsito em julgado da condenação pelo novo fato. | Súmula 526 do STJ: basta que o novo fato seja apurado no procedimento disciplinar.
A falta grave não interrompe o prazo do livramento condicional. | A falta grave interrompe o prazo do livramento condicional. | Súmula 441 do STJ. O que a lei exige é não ter cometido falta grave nos últimos 12 meses (CP, art. 83, III, "b").
O isolamento preventivo decretado pela autoridade administrativa dura até 10 dias. | O isolamento preventivo decretado pela autoridade administrativa dura até 30 dias. | Art. 60 da LEP. Os 30 dias são o limite do isolamento como sanção (art. 58).
A legislação local define as faltas leves e médias, enquanto as graves são fixadas pela própria LEP. | A legislação local define as faltas leves, médias e graves, conforme a realidade de cada presídio. | Art. 49 da LEP: o rol das graves é federal (arts. 50 a 52).
A falta grave não interrompe o prazo para indulto ou comutação de pena. | A falta grave interrompe o prazo para indulto e para comutação de pena. | Súmula 535 do STJ. Vale o que dispuser o decreto que concede o benefício.`,
  },
  {
    topicoId: 'rdd-art52-lep', topicoNome: 'Regime Disciplinar Diferenciado — RDD (Art. 52 LEP)',
    tema: 'o regime disciplinar diferenciado', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador', 'pf-agente'],
    fonte: ['Arts. 52, 54 e 60 da LEP', 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm'],
    fatos: `
O regime disciplinar diferenciado dura até 2 anos e pode ser repetido por nova falta grave de mesma espécie. | O regime disciplinar diferenciado dura até 360 dias e não pode ultrapassar um sexto da pena. | Art. 52, I, da LEP, com a Lei nº 13.964/2019. A redação antiga é que falava em 360 dias.
A inclusão do preso no regime disciplinar diferenciado depende de decisão judicial. | A inclusão do preso no regime disciplinar diferenciado cabe ao diretor do presídio, que só comunica o juiz. | Arts. 54 e 60 da LEP. O diretor pode aplicar sozinho as demais sanções.
A suspeita fundada de participação em organização criminosa autoriza o regime diferenciado sem falta grave. | A suspeita fundada de participação em organização criminosa só autoriza o regime diferenciado se houver falta grave. | Art. 52, § 1º, II, da LEP: a regra vale para o preso provisório e para o condenado.
A entrevista do preso em regime diferenciado com seu defensor não é monitorada, salvo ordem judicial. | A entrevista do preso em regime diferenciado com seu defensor é sempre monitorada, sem exceção. | Art. 52, V, da LEP: a ressalva protege o direito de defesa.
O preso provisório pode ser submetido ao regime disciplinar diferenciado. | O preso provisório não pode ser submetido ao regime disciplinar diferenciado. | Art. 52, caput, da LEP: alcança o provisório e o condenado, nacional ou estrangeiro.
Havendo indícios de liderança em organização criminosa, o regime diferenciado é cumprido em presídio federal. | Havendo indícios de liderança em organização criminosa, o regime diferenciado é cumprido na cadeia pública local. | Art. 52, § 3º, da LEP: nesse caso, o cumprimento em presídio federal é obrigatório.`,
  },
  {
    topicoId: 'saida-temporaria-14843', topicoNome: 'Saída Temporária e Permissão de Saída (Lei 14.843/2024)',
    tema: 'as autorizações de saída', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pcma-investigador'],
    fonte: ['Arts. 120 a 125 da LEP, com a Lei nº 14.843/2024', 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm'],
    fatos: `
A saída temporária passou a servir apenas à frequência a curso. | A saída temporária continua a servir também à visita à família. | Art. 122 da LEP: a Lei nº 14.843/2024 revogou as hipóteses de visita à família e de atividades de convívio social.
A permissão de saída é concedida pelo diretor do estabelecimento e cumprida com escolta. | A permissão de saída é concedida pelo juiz da execução e cumprida sem vigilância direta. | Art. 120 da LEP. A saída temporária é que depende do juiz e dispensa vigilância direta.
A permissão de saída alcança o preso em regime fechado e o preso provisório. | A permissão de saída alcança somente o preso em regime semiaberto. | Art. 120 da LEP: basta doença grave ou morte de familiar, ou necessidade de tratamento médico.
Não tem direito à saída temporária quem cumpre pena por crime com violência ou grave ameaça contra pessoa. | Tem direito à saída temporária quem cumpre pena por crime com violência, se já cumpriu metade da pena. | Art. 122, § 2º, da LEP. A vedação alcança também os crimes hediondos.
O condenado primário precisa cumprir ao menos um sexto da pena para obter a saída temporária. | O condenado primário precisa cumprir ao menos um quarto da pena para obter a saída temporária. | Art. 123, II, da LEP: um sexto para o primário e um quarto para o reincidente.
A saída temporária é revogada automaticamente se o condenado for punido por falta grave. | A saída temporária é mantida mesmo que o condenado seja punido por falta grave. | Art. 125 da LEP. Também revoga o benefício a prática de fato definido como crime doloso.`,
  },
  {
    topicoId: 'sistema-penitenciario-federal', topicoNome: 'Sistema Penitenciário Federal (Lei 11.671/2008)',
    tema: 'os presídios federais', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pf-agente'],
    fonte: ['Lei nº 11.671/2008, com as Leis nº 13.964/2019 e nº 15.407/2026', 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11671.htm'],
    fatos: `
A permanência no presídio federal é de até 3 anos, renovável por iguais períodos. | A permanência no presídio federal é de até 360 dias, renovável uma única vez. | Art. 10, § 1º, da Lei nº 11.671/2008. O prazo de 360 dias é o da redação anterior ao Pacote Anticrime.
A admissão do preso no presídio federal depende de decisão do juízo federal competente. | A admissão do preso no presídio federal depende de decisão do diretor do Sistema Penitenciário Federal. | Art. 4º da Lei nº 11.671/2008: a decisão é prévia e fundamentada.
O próprio preso pode requerer sua transferência para o presídio federal. | Somente o Ministério Público pode requerer a transferência do preso para o presídio federal. | Art. 5º da Lei nº 11.671/2008: são legitimados a autoridade administrativa, o Ministério Público e o preso.
As visitas no presídio federal ocorrem por meio virtual ou no parlatório, sem contato físico. | As visitas no presídio federal ocorrem no pátio, com contato físico permitido aos familiares. | Art. 3º, § 1º, II, da Lei nº 11.671/2008: vidro, interfone, filmagem e gravação.
O juiz federal pode autorizar a transferência imediata do preso em caso de extrema necessidade. | O juiz federal só pode autorizar a transferência do preso depois de ouvir todas as partes, sem exceção. | Art. 5º, § 6º, da Lei nº 11.671/2008: a instrução é feita depois, e a medida é mantida ou revogada.
Preso provisório pode ser recolhido em presídio federal de segurança máxima. | Só preso condenado em definitivo pode ser recolhido em presídio federal de segurança máxima. | Art. 3º da Lei nº 11.671/2008: alcança o condenado e o provisório.`,
  },
  {
    topicoId: 'policia-penal-ma-ec104', topicoNome: 'Polícia Penal Constitucional (EC 104/19) e Lei Estadual MA 11.342/2020',
    tema: 'a Polícia Penal na Constituição', disciplinaId: 'execucao-penal', concursos: ['policia-penal', 'pp-ma', 'ma-monitor-ressocializacao'],
    fonte: ['Art. 144, VI, §§ 5º-A e 6º, da CF, com as ECs nº 104/2019 e nº 142/2026', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
As polícias penais são órgãos de segurança pública previstos no art. 144 da Constituição. | As polícias penais são órgãos auxiliares da Justiça, fora do art. 144 da Constituição. | A Emenda Constitucional nº 104/2019 incluiu o inciso VI no art. 144.
As polícias penais estaduais subordinam-se ao Governador do Estado. | As polícias penais estaduais subordinam-se ao Tribunal de Justiça. | Art. 144, § 6º, da CF. A polícia penal federal é vinculada à União.
Cabem às polícias penais a custódia, a ordem, a disciplina e a segurança dos estabelecimentos penais. | Cabem às polícias penais a apuração de crimes comuns e a função de polícia judiciária estadual. | Art. 144, § 5º-A, da CF. A função de polícia judiciária é da Polícia Civil (§ 4º).
As polícias penais têm natureza civil e são estruturadas em carreiras. | As polícias penais têm natureza militar e são força auxiliar do Exército. | Art. 144, § 5º-A, da CF, com a EC nº 142/2026. Força auxiliar do Exército são as polícias militares e os bombeiros.
Os cargos da Polícia Penal são preenchidos exclusivamente por concurso público e pela transformação das carreiras anteriores. | Os cargos da Polícia Penal podem ser preenchidos por contratação temporária renovável, sem concurso público. | Art. 4º da EC nº 104/2019: a transformação alcança os agentes penitenciários e os cargos públicos equivalentes.
A Constituição prevê polícia penal federal, estaduais e distrital. | A Constituição prevê apenas polícia penal federal, cabendo aos estados criar agentes próprios. | Art. 144, VI, da CF.`,
  },
  {
    topicoId: 'estabelecimentos-penais-trabalho', topicoNome: 'Estabelecimentos Penais, Trabalho do Preso e Súmula Vinculante 56',
    tema: 'estabelecimentos penais e trabalho do preso', disciplinaId: 'execucao-penal', concursos: ['policia-penal'],
    fonte: ['Arts. 28 a 37 e 82 a 104 da LEP; Súmula Vinculante 56', 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm'],
    fatos: `
A cadeia pública destina-se ao recolhimento de presos provisórios. | A cadeia pública destina-se ao condenado em regime fechado. | Art. 102 da LEP. O condenado à reclusão em regime fechado vai para a penitenciária (art. 87).
A casa do albergado recebe quem cumpre regime aberto ou limitação de fim de semana. | A casa do albergado recebe quem cumpre regime semiaberto ou aguarda julgamento. | Art. 93 da LEP. O semiaberto é cumprido em colônia agrícola, industrial ou similar (art. 91).
O trabalho do preso não está sujeito ao regime da CLT. | O trabalho do preso está sujeito ao regime da CLT. | Art. 28, § 2º, da LEP: por isso não há vínculo de emprego.
A remuneração do preso não pode ser inferior a três quartos do salário mínimo. | A remuneração do preso não pode ser inferior a um salário mínimo. | Art. 29 da LEP: o STF considerou válido esse piso (ADPF 336).
O trabalho não é obrigatório para o preso provisório. | O trabalho é obrigatório para o preso provisório. | Art. 31, parágrafo único, da LEP. Se quiser trabalhar, só poderá fazê-lo dentro do estabelecimento.
A falta de vaga no regime adequado não autoriza manter o condenado em regime mais gravoso. | A falta de vaga no regime adequado autoriza manter o condenado em regime mais gravoso até surgir vaga. | Súmula Vinculante 56: devem ser observados os parâmetros do RE 641.320.`,
  },
  {
    topicoId: 'assistencias-orgaos-monitoracao', topicoNome: 'Assistências ao Preso/Egresso, Órgãos da LEP e Monitoração Eletrônica',
    tema: 'assistência, órgãos da execução e monitoração eletrônica', disciplinaId: 'execucao-penal', concursos: ['policia-penal'],
    fonte: ['Arts. 10 a 27, 61 a 81-B e 146-B a 146-D da LEP', 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm'],
    fatos: `
Considera-se egresso o liberado definitivo, por um ano a contar da saída. | Considera-se egresso o liberado definitivo, por seis meses a contar da saída. | Art. 26, I, da LEP. O liberado condicional é egresso durante o período de prova (inciso II).
A Defensoria Pública é órgão da execução penal. | A Ordem dos Advogados do Brasil é órgão da execução penal. | Art. 61 da LEP: a Defensoria foi incluída em 2010. A OAB indica um advogado para o Conselho da Comunidade (art. 80).
O juiz pode impor a monitoração eletrônica ao conceder o livramento condicional. | O juiz não pode impor a monitoração eletrônica ao conceder o livramento condicional. | Art. 146-B, VIII, da LEP, incluído pela Lei nº 14.843/2024.
Violar os deveres da monitoração eletrônica pode levar à regressão de regime. | Violar os deveres da monitoração eletrônica pode levar apenas a multa. | Art. 146-C, parágrafo único, I, da LEP: a decisão é do juiz, ouvidos o Ministério Público e a defesa.
A assistência ao preso abrange as áreas material, de saúde, jurídica, educacional, social e religiosa. | A assistência ao preso abrange as áreas material, de saúde e jurídica, sem incluir a religiosa. | Art. 11 da LEP: são seis modalidades. Nenhum preso é obrigado a participar de atividade religiosa (art. 24, § 2º).
Haverá um Conselho da Comunidade em cada comarca. | Haverá um Conselho da Comunidade em cada presídio. | Art. 80 da LEP. Entre outras tarefas, ele visita os estabelecimentos penais da comarca ao menos uma vez por mês (art. 81, I).`,
  },
  {
    topicoId: 'competencia-jm-13491', topicoNome: 'Competência da Justiça Militar e Lei 13.491/2017',
    tema: 'a competência da Justiça Militar', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    fonte: ['Art. 9º do CPM; art. 125, §§ 4º e 5º, da CF; Súmulas 53, 78 e 90 do STJ', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm'],
    fatos: `
Desde a Lei nº 13.491/2017, crime previsto só na legislação penal comum também pode ser crime militar. | Mesmo após a Lei nº 13.491/2017, só é crime militar o que está previsto no Código Penal Militar. | Art. 9º, II, do CPM: bastam as condições das alíneas, como o militar em serviço. São os crimes militares por extensão.
O homicídio doloso de civil por policial militar em serviço é julgado pelo Tribunal do Júri. | O homicídio doloso de civil por policial militar em serviço é julgado pela Justiça Militar estadual. | Art. 9º, § 1º, do CPM e art. 125, § 4º, da CF.
A Justiça Militar estadual não julga civis. | A Justiça Militar estadual julga civis que cometem crime em quartel da Polícia Militar. | Art. 125, § 4º, da CF e Súmula 53 do STJ: a competência estadual é só para os militares dos estados.
A Justiça Militar estadual julga as ações judiciais contra atos disciplinares militares. | A Justiça Militar estadual julga apenas matéria criminal, sem competência para atos disciplinares. | Art. 125, § 4º, da CF: essa competência civil foi dada pela EC nº 45/2004.
O crime militar cometido contra civil é julgado singularmente pelo juiz de direito do juízo militar. | O crime militar cometido contra civil é julgado pelo Conselho Permanente de Justiça. | Art. 125, § 5º, da CF, ressalvado o doloso contra a vida, que é do júri.
O homicídio doloso de civil por militar das Forças Armadas em operação de garantia da lei e da ordem é da Justiça Militar da União. | O homicídio doloso de civil por militar das Forças Armadas em operação de garantia da lei e da ordem é do Tribunal do Júri. | Art. 9º, § 2º, III, do CPM. A exceção não alcança os militares estaduais.`,
  },
  {
    topicoId: 'desercao-insubmissao-cpm', topicoNome: 'Crimes Militares Próprios: Deserção, Insubmissão, Motim e Revolta',
    tema: 'motim, deserção e insubmissão', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    fonte: ['Arts. 149 a 153, 183, 187 a 190 do CPM; art. 451 do CPPM', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm'],
    fatos: `
A deserção consuma-se com a ausência do militar por mais de oito dias. | A deserção consuma-se com a ausência do militar por mais de vinte e quatro horas. | Art. 187 do CPM. Os dias contam-se a partir da zero hora do dia seguinte ao da falta (CPPM, art. 451, § 1º).
A insubmissão é praticada pelo convocado que não se apresenta à incorporação. | A insubmissão é praticada pelo militar que recusa cumprir ordem de superior. | Art. 183 do CPM. Recusar ordem do superior é o crime de recusa de obediência (art. 163).
A insubmissão é punida com impedimento, de três meses a um ano. | A insubmissão é punida com reclusão, de dois a quatro anos. | Art. 183 do CPM: é o único crime com a pena de impedimento, que sujeita o condenado a permanecer no quartel (art. 63).
O motim passa a ser revolta quando os agentes estão armados. | O motim passa a ser revolta quando há mais de dez agentes. | Art. 149, parágrafo único, do CPM: a pena sobe de 4 a 8 para 8 a 20 anos de reclusão.
Quem denuncia a tempo a conspiração de que participou fica isento de pena. | Quem denuncia a tempo a conspiração de que participou tem a pena reduzida de um terço. | Art. 152, parágrafo único, do CPM: a denúncia deve vir antes da execução e quando ainda possível evitar as consequências.
Na deserção, a apresentação voluntária em até oito dias após a consumação reduz a pena à metade. | Na deserção, a apresentação voluntária em até oito dias após a consumação extingue a punibilidade. | Art. 189, I, do CPM. Entre mais de oito e sessenta dias, a redução é de um terço.`,
  },
  {
    topicoId: 'ipm-cppm-prazos', topicoNome: 'Inquérito Policial Militar — IPM (CPPM Arts. 9º a 28)',
    tema: 'o inquérito policial militar', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    fonte: ['Arts. 7º a 28 do CPPM', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1002.htm'],
    fatos: `
O inquérito policial militar com indiciado solto deve terminar em 40 dias, prorrogáveis por mais 20. | O inquérito policial militar com indiciado solto deve terminar em 30 dias, prorrogáveis por mais 30. | Art. 20, caput e § 1º, do CPPM. Com o indiciado preso, o prazo é de 20 dias.
O inquérito policial militar com indiciado preso deve terminar em 20 dias. | O inquérito policial militar com indiciado preso deve terminar em 10 dias. | Art. 20 do CPPM. A prorrogação de 20 dias só é prevista para o indiciado solto.
A autoridade militar não pode mandar arquivar os autos do inquérito. | A autoridade militar pode mandar arquivar os autos do inquérito se concluir que não houve crime. | Art. 24 do CPPM: a regra vale mesmo que o inquérito conclua pela inexistência de crime.
O encarregado deve ter posto superior ao do indiciado ou, não sendo possível, o mesmo posto com mais antiguidade. | O encarregado pode ter posto inferior ao do indiciado, desde que seja oficial da ativa designado por escrito. | Art. 7º, §§ 2º e 3º, do CPPM: preserva a hierarquia na investigação.
O indiciado pode ficar detido por até 30 dias durante a investigação de crime propriamente militar. | O indiciado pode ficar detido por até 90 dias durante a investigação de crime propriamente militar. | Art. 18 do CPPM: a detenção é comunicada ao juiz e pode ser prorrogada por mais 20 dias. A Constituição só dispensa ordem judicial nos crimes propriamente militares (art. 5º, LXI).
O inquérito pode ser dispensado quando o fato e a autoria já estão esclarecidos por documentos. | O inquérito é indispensável para a denúncia, ainda que o fato e a autoria estejam esclarecidos. | Art. 28, "a", do CPPM.`,
  },
  {
    topicoId: 'menagem-prisoes-cppm', topicoNome: 'Prisões Militares, Menagem e Lei 13.967/2019',
    tema: 'menagem e prisão de militar', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    fonte: ['Arts. 263 a 269 do CPPM; Lei nº 13.967/2019; art. 142, § 2º, da CF', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1002.htm'],
    fatos: `
A menagem pode ser concedida se a pena máxima do crime não exceder a quatro anos. | A menagem pode ser concedida se a pena máxima do crime não exceder a oito anos. | Art. 263 do CPPM. O juiz considera também a natureza do crime e os antecedentes.
Não se concede menagem ao reincidente. | Concede-se menagem ao reincidente, desde que em quartel. | Art. 269 do CPPM. A menagem é forma mais branda de prisão provisória.
A menagem cumprida em residência ou cidade não é descontada da pena. | A menagem cumprida em residência ou cidade é descontada da pena. | Art. 268 do CPPM. Nesses lugares, a restrição à liberdade é menor que a da prisão.
O insubmisso tem o quartel por menagem sem depender de decisão judicial. | O insubmisso só tem o quartel por menagem se houver decisão judicial. | Art. 266 do CPPM: a autoridade militar pode cassá-la por conveniência da disciplina.
Não cabe habeas corpus para discutir o mérito de punição disciplinar militar. | Não cabe habeas corpus para discutir a legalidade de punição disciplinar militar. | Art. 142, § 2º, da CF. O STF admite o exame da legalidade, como competência e formalidades, e veda apenas o do mérito.
A menagem cessa com a sentença condenatória, mesmo sem trânsito em julgado. | A menagem cessa somente com o trânsito em julgado da sentença condenatória. | Art. 267 do CPPM.`,
  },
  {
    topicoId: 'penas-cpm-aplicacao', topicoNome: 'Aplicação da Lei Penal Militar e Penas no CPM',
    tema: 'a aplicação da lei penal militar', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    fonte: ['Arts. 5º a 7º, 39, 50, 55, 59 e 98 do CPM, com a Lei nº 14.688/2023', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm'],
    fatos: `
São penas principais do Código Penal Militar a morte, a reclusão, a detenção, a prisão e o impedimento. | São penas principais do Código Penal Militar a morte, a reclusão, a detenção, a suspensão do posto e a reforma. | Art. 55 do CPM. A Lei nº 14.688/2023 revogou a suspensão do exercício do posto e a reforma.
A pena de reclusão ou detenção até dois anos aplicada a militar converte-se em prisão. | A pena de reclusão ou detenção até dois anos aplicada a militar converte-se em multa. | Art. 59 do CPM, quando não couber a suspensão condicional da pena.
O Código Penal Militar admite o estado de necessidade como excludente de culpabilidade. | O Código Penal Militar admite o estado de necessidade apenas como excludente de ilicitude. | O art. 39 do CPM trata do exculpante, e o art. 43, do justificante: é a teoria diferenciadora.
O menor de 18 anos é inimputável também perante a lei penal militar. | O maior de 16 anos é imputável perante a lei penal militar, se tiver discernimento. | Art. 50 do CPM, com a Lei nº 14.688/2023, que ajustou o texto ao art. 228 da Constituição.
A lei penal militar aplica-se também ao crime cometido fora do território nacional. | A lei penal militar aplica-se apenas ao crime cometido no território nacional. | Art. 7º do CPM: territorialidade e extraterritorialidade são ambas regra.
O Código Penal Militar não prevê a pena de multa. | O Código Penal Militar prevê a pena de multa como pena principal. | O rol do art. 55 do CPM não inclui a multa.`,
  },
  {
    topicoId: 'conselhos-justica-disciplina', topicoNome: 'Conselho de Justiça, Conselho de Justificação e Conselho de Disciplina',
    tema: 'os conselhos de justiça, justificação e disciplina', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    fonte: ['Art. 125, §§ 3º a 5º, da CF; Lei nº 5.836/1972; Decreto nº 71.500/1972', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
O Conselho Especial de Justiça julga oficiais, e o Conselho Permanente julga praças. | O Conselho Especial de Justiça julga praças, e o Conselho Permanente julga oficiais. | O Conselho Especial é formado para cada processo, e o Permanente funciona por trimestre.
Na Justiça Militar estadual, o Conselho de Justiça é presidido por juiz de direito. | Na Justiça Militar estadual, o Conselho de Justiça é presidido pelo oficial de maior posto. | Art. 125, § 5º, da CF, com a EC nº 45/2004.
O Conselho de Justificação avalia a permanência do oficial. | O Conselho de Justificação avalia a permanência da praça. | Lei nº 5.836/1972. Para a praça com estabilidade, o processo é o Conselho de Disciplina (Decreto nº 71.500/1972).
A perda do posto e da patente do oficial depende de decisão do tribunal competente. | A perda do posto e da patente do oficial depende de portaria do Comandante-Geral. | Arts. 42, § 1º, 125, § 4º, e 142, § 3º, VI, da CF.
O Tribunal de Justiça Militar só pode ser criado em estado com efetivo superior a vinte mil militares. | O Tribunal de Justiça Militar só pode ser criado em estado com efetivo superior a cinco mil militares. | Art. 125, § 3º, da CF. Nos demais, o segundo grau é o próprio Tribunal de Justiça.
O escabinato reúne, no mesmo órgão julgador, juiz togado e juízes militares. | O escabinato reúne, no mesmo órgão julgador, apenas juízes militares. | É a forma dos Conselhos de Justiça: o conhecimento jurídico soma-se à experiência da caserna.`,
  },
  {
    topicoId: 'garantias-vedacoes-militares-cf', topicoNome: 'Regime Constitucional dos Militares Estaduais (Art. 42 e Art. 142 CF/88)',
    tema: 'o regime constitucional dos militares', disciplinaId: 'constitucional', concursos: ['pmma-soldado'],
    fonte: ['Arts. 14, § 8º, 42, 125, § 4º, e 142, § 3º, da CF', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
O militar estadual pode acumular o cargo com um de professor, com prevalência da atividade militar. | O militar estadual não pode acumular o cargo com nenhum outro, ainda que haja compatibilidade de horários. | Art. 42, § 3º, da CF, incluído pela EC nº 101/2019, que estendeu a eles o art. 37, XVI.
Ao militar são proibidas a sindicalização e a greve. | Ao militar são proibidas a greve e as associações de qualquer natureza. | Art. 142, § 3º, IV, da CF. A proibição não alcança associações sem natureza sindical.
O militar em serviço ativo não pode estar filiado a partido político. | O militar em serviço ativo pode filiar-se a partido político, se não exercer cargo de direção. | Art. 142, § 3º, V, da CF. Por isso o militar da ativa se candidata sem filiação prévia, bastando o registro pela convenção do partido.
O militar com menos de dez anos de serviço deve afastar-se da atividade para se candidatar. | O militar com menos de dez anos de serviço é agregado e volta à ativa se perder a eleição. | Art. 14, § 8º, I, da CF. Quem tem mais de dez anos é agregado e, se eleito, passa à inatividade na diplomação.
As patentes dos oficiais das polícias militares são conferidas pelo Governador. | As patentes dos oficiais das polícias militares são conferidas pelo Presidente da República. | Art. 42, § 1º, da CF. O Presidente confere as patentes das Forças Armadas (art. 142, § 3º, I).
As polícias militares são forças auxiliares e reserva do Exército. | As polícias militares são forças auxiliares e reserva da Polícia Federal. | Art. 144, § 6º, da CF. Elas se subordinam ao Governador.`,
  },
  {
    topicoId: 'snt-competencias-14599', topicoNome: 'SNT e Competências Municipais/Estaduais (Lei 14.599/2023)',
    tema: 'o Sistema Nacional de Trânsito', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS,
    fonte: ['Arts. 7º a 24 do CTB, com a Lei nº 14.599/2023', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
    fatos: `
O município pode autuar por falta de licenciamento do veículo. | O município não pode autuar por falta de licenciamento do veículo, infração privativa do estado. | Desde a Lei nº 14.599/2023, a competência é concorrente, salvo as infrações reservadas a cada ente. A do art. 230, V, não está em nenhuma das duas listas.
A infração de estacionamento irregular é de competência privativa do município. | A infração de estacionamento irregular é de competência privativa do estado. | Art. 24, § 4º, do CTB: a lista inclui os arts. 181 (estacionar), 182 (parar), 183 (parar sobre a faixa) e 218 (velocidade).
O CONTRAN é o órgão máximo normativo e consultivo do Sistema Nacional de Trânsito. | O CONTRAN é o órgão máximo executivo de trânsito da União. | Art. 7º, I, do CTB. O órgão máximo executivo da União é a SENATRAN.
À JARI cabe julgar os recursos contra as penalidades aplicadas pelo órgão junto ao qual funciona. | À JARI cabe julgar os recursos contra as decisões dos conselhos estaduais de trânsito. | Arts. 16 e 17 do CTB. É o CETRAN que julga recurso contra decisão de JARI de órgão estadual ou municipal (art. 14, V).
A Polícia Militar só fiscaliza o trânsito se houver convênio. | A Polícia Militar fiscaliza o trânsito urbano por competência própria, sem convênio. | Art. 23, III, do CTB: ela age como agente do órgão executivo, quando e conforme o convênio firmado.
A Polícia Rodoviária Federal aplica multa e arrecada seu valor nas rodovias federais. | A Polícia Rodoviária Federal autua nas rodovias federais, mas não aplica a multa. | Art. 20, III, do CTB.`,
  },
  {
    topicoId: 'cnh-categorias-validade', topicoNome: 'Habilitação: Categorias, Renovação e Toxicológico',
    tema: 'a habilitação para dirigir', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS,
    fonte: ['Arts. 143 a 159 do CTB, com as Leis nº 14.071/2020 e nº 15.153/2025', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
    fatos: `
O exame de aptidão física e mental vale por 10 anos para o condutor com menos de 50 anos. | O exame de aptidão física e mental vale por 10 anos para o condutor com menos de 65 anos. | Art. 147, § 2º, do CTB: 10 anos até os 50, 5 anos dos 50 aos 70 e 3 anos a partir dos 70.
Quem tem categoria B pode se habilitar na D depois de dois anos. | Quem tem categoria B pode se habilitar na D depois de um ano. | Art. 145, II, "a", do CTB: dois anos na B ou um ano na C. É preciso ainda ter mais de 21 anos.
O exame toxicológico também é exigido na primeira habilitação das categorias A e B. | O exame toxicológico é exigido apenas de quem dirige nas categorias C, D e E. | Art. 148-A, § 10, do CTB, incluído pela Lei nº 15.153/2025.
O condutor com Permissão para Dirigir não recebe a CNH se cometer uma infração grave. | O condutor com Permissão para Dirigir não recebe a CNH se cometer uma única infração leve. | Art. 148, § 3º, do CTB: impedem a CNH a infração grave ou gravíssima e a reincidência em média.
A categoria B permite conduzir veículo de até oito lugares, sem contar o do motorista. | A categoria B permite conduzir veículo de até doze lugares, contando o do motorista. | Art. 143, II, do CTB, com o peso bruto total de até 3.500 kg como regra.
O condutor da categoria C, D ou E com menos de 70 anos repete o exame toxicológico a cada 2 anos e 6 meses. | O condutor da categoria C, D ou E com menos de 70 anos repete o exame toxicológico a cada 5 anos. | Art. 148-A, § 2º, do CTB, independentemente da validade da CNH.`,
  },
  {
    topicoId: 'penalidades-pontuacao-suspensao', topicoNome: 'Penalidades, Pontuação (20/30/40) e Advertência por Escrito',
    tema: 'as penalidades de trânsito', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS,
    fonte: ['Arts. 256 a 268 do CTB', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
    fatos: `
O condutor com duas infrações gravíssimas em 12 meses tem a CNH suspensa ao atingir 20 pontos. | O condutor com duas infrações gravíssimas em 12 meses tem a CNH suspensa ao atingir 30 pontos. | Art. 261, I, do CTB: 20 pontos com duas ou mais gravíssimas, 30 com uma e 40 sem nenhuma.
Quem exerce atividade remunerada ao veículo só é suspenso por pontos ao atingir 40. | Quem exerce atividade remunerada ao veículo é suspenso por pontos ao atingir 30. | Art. 261, § 5º, do CTB: vale o limite de 40, seja qual for a natureza das infrações.
A advertência por escrito deve ser aplicada à infração leve ou média de quem não cometeu outra nos últimos 12 meses. | A advertência por escrito pode ser aplicada à infração grave de quem não cometeu outra nos últimos 12 meses. | Art. 267 do CTB: é obrigatória desde a Lei nº 14.071/2020 e não alcança infração grave nem gravíssima.
Quem teve a CNH cassada pode pedir a reabilitação depois de dois anos. | Quem teve a CNH cassada pode pedir a reabilitação depois de cinco anos. | Art. 263, § 2º, do CTB, com novos exames.
Quem dirige com o direito de dirigir suspenso tem a CNH cassada. | Quem dirige com o direito de dirigir suspenso tem o prazo da suspensão dobrado. | Art. 263, I, do CTB. É também infração gravíssima, com multa multiplicada por três (art. 162, II).
A remoção do veículo é medida administrativa, e não penalidade. | A remoção do veículo é penalidade, e não medida administrativa. | Arts. 256 e 269 do CTB. A apreensão do veículo deixou de ser penalidade em 2016.`,
  },
  {
    topicoId: 'crimes-transito-302-312', topicoNome: 'Crimes de Trânsito (Arts. 302 a 312-B do CTB)',
    tema: 'os crimes de trânsito', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS,
    fonte: ['Arts. 291 a 312-B do CTB; STF, Tema 907; Súmula 575 do STJ', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
    fatos: `
A embriaguez ao volante pode ser provada por sinais de alteração, vídeo ou testemunha. | A embriaguez ao volante só pode ser provada pelo etilômetro ou por exame de sangue. | Art. 306, §§ 1º, II, e 2º, do CTB, sempre com direito à contraprova.
O condutor que socorre a vítima de sinistro não é preso em flagrante. | O condutor que socorre a vítima de sinistro pode ser preso em flagrante, mas paga fiança reduzida. | Art. 301 do CTB: o socorro precisa ser pronto e integral.
Dirigir sem habilitação só é crime se gerar perigo de dano. | Dirigir sem habilitação é crime mesmo que não gere perigo de dano. | Art. 309 do CTB. Sem perigo de dano, há só infração administrativa (art. 162, I).
Entregar a direção a pessoa não habilitada é crime, ainda que não haja perigo concreto. | Entregar a direção a pessoa não habilitada só é crime se houver acidente ou perigo concreto. | Art. 310 do CTB e Súmula 575 do STJ.
O STF considerou constitucional o crime de fugir do local do sinistro. | O STF considerou inconstitucional o crime de fugir do local do sinistro. | Tema 907: o art. 305 do CTB não viola o direito de não produzir prova contra si.
O homicídio culposo praticado por condutor embriagado é punido com reclusão de cinco a oito anos. | O homicídio culposo praticado por condutor embriagado é punido com detenção de dois a quatro anos. | Art. 302, § 3º, do CTB. A pena de detenção de dois a quatro anos é a do caput.`,
  },
  {
    topicoId: 'normas-circulacao-preferencia', topicoNome: 'Normas Gerais de Circulação, Ultrapassagem e Preferência',
    tema: 'as normas de circulação', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS,
    fonte: ['Arts. 29 a 62 e 201 do CTB', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
    fatos: `
Em cruzamento sem sinalização, fora de rodovia e rotatória, tem preferência quem vem pela direita. | Em cruzamento sem sinalização, fora de rodovia e rotatória, tem preferência quem vem pela esquerda. | Art. 29, III, "c", do CTB. Na rodovia, a preferência é de quem circula por ela; na rotatória, de quem já está nela.
Na rotatória sem sinalização, tem preferência quem já circula por ela. | Na rotatória sem sinalização, tem preferência quem pretende entrar nela. | Art. 29, III, "b", do CTB. A regra da direita vale para os demais cruzamentos.
Ao ultrapassar bicicleta, o condutor deve manter distância lateral de um metro e meio. | Ao ultrapassar bicicleta, o condutor deve manter distância lateral de um metro. | Art. 201 do CTB: descumprir é infração média.
A velocidade mínima não pode ser inferior à metade da máxima da via. | A velocidade mínima não pode ser inferior a um terço da máxima da via. | Art. 62 do CTB, respeitadas as condições do trânsito e da via.
A viatura só tem livre parada se estiver identificada por alarme sonoro e luz intermitente. | A viatura tem livre parada mesmo sem alarme sonoro e sem luz intermitente ligados. | Art. 29, VII, "e", do CTB. Para o livre estacionamento, basta a luz intermitente (alínea "f").
A ultrapassagem pela direita é permitida quando o veículo da frente sinaliza que vai entrar à esquerda. | A ultrapassagem pela direita é permitida quando o veículo da frente trafega em baixa velocidade. | Art. 29, IX, do CTB: é a única exceção à ultrapassagem pela esquerda.`,
  },
  {
    topicoId: 'processo-adm-prazos-281-289', topicoNome: 'Processo Administrativo de Trânsito (Arts. 280 a 290-A CTB)',
    tema: 'os prazos do processo de multa', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS,
    fonte: ['Arts. 280 a 290 do CTB', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
    fatos: `
A notificação da autuação deve ser expedida em até 30 dias, ou o auto é arquivado. | A notificação da autuação deve ser expedida em até 60 dias, ou o auto é arquivado. | Art. 281, § 1º, II, do CTB. A contagem é da expedição, e não do recebimento.
Apresentada defesa prévia, a notificação da penalidade deve ser expedida em até 360 dias. | Apresentada defesa prévia, a notificação da penalidade deve ser expedida em até 180 dias. | Art. 282, § 6º, do CTB: 180 dias sem defesa prévia e 360 dias com ela. Perdido o prazo, há decadência.
O proprietário tem 30 dias, contados da notificação da autuação, para indicar o condutor. | O proprietário tem 15 dias, contados da data da infração, para indicar o condutor. | Art. 257, § 7º, do CTB, com a Lei nº 14.071/2020.
O desconto de 40% depende de o infrator não apresentar defesa nem recurso. | O desconto de 40% é dado mesmo a quem apresenta defesa e recurso. | Art. 284, § 1º, do CTB: ele reconhece a infração e adere ao sistema de notificação eletrônica.
Pagar a multa não impede o infrator de recorrer. | Pagar a multa impede o infrator de recorrer. | Art. 284, § 2º, do CTB. Se o recurso for aceito, o valor é devolvido corrigido (art. 286, § 2º).
O recurso apresentado fora do prazo não tem efeito suspensivo. | O recurso apresentado fora do prazo também tem efeito suspensivo. | Art. 285, § 1º, do CTB. O recurso intempestivo é arquivado (§ 5º).`,
  },
  {
    topicoId: 'mbft-res-985', topicoNome: 'Manual Brasileiro de Fiscalização de Trânsito — MBFT (Res. 985/2022)',
    tema: 'a autuação das infrações de trânsito', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS,
    fonte: ['Resolução CONTRAN nº 985/2022 (MBFT); Resolução nº 909/2022; art. 280 do CTB', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes'],
    fatos: `
Infrações concomitantes geram um auto para cada conduta. | Infrações concomitantes geram um único auto para todas as condutas. | São infrações independentes flagradas juntas, como avançar o sinal e dirigir sem cinto.
Infrações concorrentes geram um só auto. | Infrações concorrentes geram um auto para cada enquadramento. | Uma é pressuposto ou consequência da outra, e lavra-se o auto da conduta específica.
O videomonitoramento só pode ser usado em via sinalizada para esse fim. | O videomonitoramento pode ser usado em qualquer via, sem aviso ao condutor. | Resolução nº 909/2022: o agente autua em tempo real e registra no auto a forma da constatação.
O auto pode ser lavrado sem abordagem quando ela não for possível. | O auto só pode ser lavrado se o veículo tiver sido abordado. | Art. 280, § 3º, do CTB: o agente relata o fato no próprio auto. Algumas infrações do manual só se constatam com abordagem.
O agente que lavra o auto pode ser servidor civil, estatutário ou celetista. | O agente que lavra o auto só pode ser servidor civil estatutário. | Art. 280, § 4º, do CTB, que inclui também o policial militar designado pela autoridade de trânsito.
A assinatura do infrator no auto vale como notificação do cometimento da infração. | A assinatura do infrator no auto vale como confissão e impede a defesa. | Art. 280, VI, do CTB. Mesmo assinando, ele pode apresentar defesa prévia.`,
  },
  {
    topicoId: 'res-918-processo-adm', topicoNome: 'Processo Administrativo de Infrações (Res. CONTRAN 918/2022)',
    tema: 'a defesa e os recursos contra multa de trânsito', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS,
    fonte: ['Resolução CONTRAN nº 918/2022; CTB; Súmula 312 do STJ', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes'],
    fatos: `
O prazo para a defesa prévia não pode ser inferior a 30 dias. | O prazo para a defesa prévia não pode ser superior a 15 dias. | Art. 281-A do CTB: conta-se da expedição da notificação da autuação.
O processo da multa exige duas notificações: a da autuação e a da penalidade. | O processo da multa exige uma única notificação, que reúne a autuação e a penalidade. | Súmula 312 do STJ: a primeira abre a defesa prévia, e a segunda, o recurso.
O recurso à JARI não depende de pagamento prévio da multa. | O recurso à JARI depende de pagamento prévio da multa. | Art. 286 do CTB. A Súmula Vinculante 21 também proíbe exigir depósito para recorrer.
Da decisão da JARI cabe novo recurso no prazo de 30 dias. | Da decisão da JARI não cabe novo recurso administrativo. | Art. 288 do CTB. Multa de órgão estadual ou municipal vai ao CETRAN (art. 289, II).
Os recursos devem ser julgados em até 24 meses, contados de seu recebimento pelo órgão julgador. | Os recursos devem ser julgados em até 12 meses, contados da data da infração. | Arts. 285, § 6º, e 289 do CTB, com a Lei nº 14.229/2021.
A notificação devolvida por endereço desatualizado do proprietário é válida. | A notificação devolvida por endereço desatualizado do proprietário deve ser refeita. | Art. 282, § 1º, do CTB: manter o endereço atualizado é dever do proprietário.`,
  },
  {
    topicoId: 'res-973-sinalizacao', topicoNome: 'Regulamento de Sinalização Viária (Res. CONTRAN 973/2022)',
    tema: 'a sinalização de trânsito', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS,
    fonte: ['Resolução CONTRAN nº 973/2022; art. 89 do CTB', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes'],
    fatos: `
A linha amarela separa fluxos de sentidos opostos. | A linha branca separa fluxos de sentidos opostos. | A linha branca separa faixas de mesmo sentido. A amarela contínua ainda proíbe ultrapassar.
A placa de parada obrigatória é octogonal. | A placa de parada obrigatória é triangular. | R-1 é octogonal e R-2 (Dê a Preferência) é um triângulo com o vértice para baixo. As demais de regulamentação são circulares.
A ordem do agente prevalece sobre o semáforo. | O semáforo prevalece sobre a ordem do agente. | Art. 89 do CTB: agente, semáforo, demais sinais e, por último, normas de circulação.
Dois silvos breves do agente indicam que o condutor deve parar. | Dois silvos breves do agente indicam que o condutor deve seguir. | Um silvo breve é para seguir, dois breves para parar e um longo para diminuir a marcha.
As placas de advertência são amarelas e avisam sobre condição de perigo à frente. | As placas de advertência são vermelhas e impõem proibição ao condutor. | Proibições e obrigações vêm das placas de regulamentação. A forma padrão da advertência é o quadrado com uma diagonal na vertical.
As placas de indicação orientam e informam, sem impor obrigação. | As placas de indicação impõem obrigação, e desrespeitá-las é infração. | Elas mostram destinos, distâncias, serviços e atrativos turísticos.`,
  },
  {
    topicoId: 'res-996-ciclomotores-equip', topicoNome: 'Ciclomotores, Bicicletas Elétricas, Autopropelidos (Res. 996/23) e Fiscalização Metrológica',
    tema: 'ciclomotores, veículos elétricos leves e equipamentos de fiscalização', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS,
    fonte: ['Resoluções CONTRAN nº 996/2023, nº 798/2020 e nº 1.031/2026', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes'],
    fatos: `
A bicicleta elétrica só tem o motor acionado quando o ciclista pedala. | A bicicleta elétrica pode ter acelerador, desde que não passe de 50 km/h. | Resolução nº 996/2023: motor de até 1.000 W, sem acelerador e com assistência até 32 km/h.
O condutor de ciclomotor precisa de ACC ou de CNH da categoria A. | O condutor de ciclomotor precisa de CNH da categoria B. | O ciclomotor também exige registro, licenciamento e placa.
O patinete elétrico de até 32 km/h dispensa registro e habilitação. | O patinete elétrico de até 32 km/h exige registro e habilitação. | É equipamento de mobilidade individual autopropelido, dentro dos limites da Resolução nº 996/2023.
O ciclomotor não passa de 50 km/h de velocidade máxima de fabricação. | O ciclomotor não passa de 80 km/h de velocidade máxima de fabricação. | Também é limitado a 50 cm³ ou, se elétrico, a 4 kW.
Na fiscalização de alcoolemia, 0,05 mg/L no visor do etilômetro já caracteriza infração. | Na fiscalização de alcoolemia, só 0,34 mg/L no visor do etilômetro caracteriza infração. | Resolução nº 1.031/2026: a partir de 0,34 mg/L no visor há também crime do art. 306 do CTB.
O medidor de velocidade não pode operar escondido do condutor. | O medidor de velocidade pode operar escondido, se a via tiver placa de velocidade. | A Resolução nº 798/2020 proíbe ocultar o equipamento e exige a sinalização da via.`,
  },
  {
    topicoId: 'res-transporte-escolares-criancas', topicoNome: 'Transporte de Crianças (Res. 819/21), Cargas e Inovações CONTRAN',
    tema: 'o transporte de crianças e as dimensões dos veículos', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS,
    fonte: ['Arts. 64, 168 e 244 do CTB; Resoluções CONTRAN nº 819/2021 e nº 882/2021', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes'],
    fatos: `
A criança com menos de 10 anos e menos de 1,45 m deve viajar no banco traseiro. | A criança com menos de 12 anos e menos de 1,60 m deve viajar no banco traseiro. | Art. 64 do CTB, com dispositivo de retenção adequado à idade, ao peso e à altura.
É proibido levar criança com menos de 10 anos em motocicleta. | É proibido levar criança com menos de 7 anos em motocicleta. | Art. 244, V, do CTB: a idade subiu de 7 para 10 anos com a Lei nº 14.071/2020.
Transportar criança sem o dispositivo de retenção é infração gravíssima. | Transportar criança sem o dispositivo de retenção é infração média. | Art. 168 do CTB, com retenção do veículo até a irregularidade ser sanada.
O bebê-conforto é o dispositivo indicado para crianças de até 1 ano. | O bebê-conforto é o dispositivo indicado para crianças de até 4 anos. | Resolução nº 819/2021: depois dele vêm a cadeirinha e o assento de elevação.
A criança com 1,45 m de altura pode usar só o cinto, mesmo sem ter 10 anos. | A criança com 1,45 m de altura só pode usar apenas o cinto depois de completar 10 anos. | Art. 64 do CTB: a exigência alcança quem tem menos de 10 anos e ainda não atingiu essa altura.
O veículo sem autorização especial pode ter até 2,60 m de largura. | O veículo sem autorização especial pode ter até 3,20 m de largura. | Resolução nº 882/2021: a altura máxima é de 4,40 m.`,
  },
  {
    topicoId: 'estatuto-servidores-imperatriz', topicoNome: 'Estatuto dos Servidores de Imperatriz (Lei Ordinária 1.593/2015)',
    tema: 'o estatuto dos servidores de Imperatriz', disciplinaId: 'legislacao-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz'],
    fonte: ['Lei Municipal nº 1.593/2015 de Imperatriz', 'https://novo.imperatriz.ma.gov.br/media/site/download/legislacao/Lei_Ordin%C3%A1ria_Municipal_n_1593_-_Estatuto_do_Servidor_P%C3%BAblico_Municipal.pdf'],
    fatos: `
O servidor tem até 5 dias úteis, contados da posse, para entrar em exercício. | O servidor tem até 30 dias, contados da posse, para entrar em exercício. | Art. 14. O prazo de até 30 dias é o da posse (art. 12, § 1º).
O estágio probatório dura 36 meses. | O estágio probatório dura 24 meses. | Art. 20: avalia assiduidade, disciplina, iniciativa, produtividade e responsabilidade.
A demissão do servidor é ato privativo do Prefeito. | A demissão do servidor é ato privativo do Secretário da pasta. | Art. 115, parágrafo único. A advertência e a suspensão é que podem ser aplicadas pelo superior hierárquico da repartição.
O servidor demitido não pode assumir novo cargo municipal por 5 anos. | O servidor demitido não pode assumir novo cargo municipal por 10 anos. | Art. 114.
A posse pode ser feita por procuração específica. | A posse exige a presença do servidor e não admite procuração. | Art. 12, § 2º. Já o exercício do cargo é pessoal e deve começar em até 5 dias úteis.
A ação disciplinar prescreve em 180 dias, no caso de advertência. | A ação disciplinar prescreve em 2 anos, no caso de advertência. | Art. 117: 180 dias para advertência, 2 anos para suspensão e 5 anos para demissão.`,
  },
  {
    topicoId: 'lei-organica-imperatriz-setran', topicoNome: 'Lei Orgânica de Imperatriz e Estrutura da SETRAN',
    tema: 'a Lei Orgânica de Imperatriz', disciplinaId: 'legislacao-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz'],
    fonte: ['Lei Orgânica do Município de Imperatriz', 'https://novo.imperatriz.ma.gov.br/media/site/download/legislacao/lei_organica_municipal.pdf'],
    fatos: `
A Câmara Municipal de Imperatriz tem 19 vereadores, segundo a Lei Orgânica. | A Câmara Municipal de Imperatriz tem 21 vereadores, segundo a Lei Orgânica. | Art. 11 da Lei Orgânica, com a redação da Emenda nº 19/2004.
O Prefeito precisa de autorização da Câmara para ausentar-se do Município por mais de 15 dias. | O Prefeito precisa de autorização da Câmara para ausentar-se do Município por mais de 30 dias. | Art. 48. Para sair do País, a autorização é exigida por qualquer tempo.
A emenda à Lei Orgânica exige dois turnos e dois terços dos votos. | A emenda à Lei Orgânica exige turno único e maioria absoluta dos votos. | Art. 23, § 1º, com intervalo mínimo de 10 dias entre os turnos.
O Prefeito tem 15 dias úteis para sancionar o projeto de lei. | O Prefeito tem 30 dias úteis para sancionar o projeto de lei. | Art. 28. Antes disso, a Câmara envia o projeto aprovado em até 10 dias úteis.
A Câmara rejeita o veto por maioria absoluta. | A Câmara rejeita o veto por dois terços dos votos. | Art. 28, § 4º: a apreciação ocorre em até 30 dias do recebimento.
A Mesa Diretora da Câmara tem mandato de 2 anos. | A Mesa Diretora da Câmara tem mandato de 4 anos. | Art. 15: são quatro membros, permitida a reeleição.`,
  },
  {
    topicoId: 'estatuto-geral-guardas-13022', topicoNome: 'Estatuto Geral das Guardas Municipais (Lei 13.022/2014) e STF RE 608.588',
    tema: 'o Estatuto Geral das Guardas Municipais', disciplinaId: 'especifica-gmi', concursos: ['gmi-imperatriz'],
    fonte: ['Lei nº 13.022/2014; STF, ADPF 995 e Tema 656', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm'],
    fatos: `
O STF admite que a guarda municipal faça policiamento ostensivo e comunitário. | O STF limita a guarda municipal à vigilância de prédios públicos do município. | Tema 656, julgado em 2025: respeitam-se as atribuições das outras polícias e não há função de polícia judiciária.
A guarda municipal com mais de 50 servidores deve ter corregedoria. | A guarda municipal só deve ter corregedoria se passar de 200 servidores. | Art. 13, I. A corregedoria é obrigatória também em toda guarda que usa arma de fogo.
A guarda municipal deve ter ouvidoria, seja qual for seu efetivo. | A guarda municipal deve ter ouvidoria somente se usar arma de fogo. | Art. 13, II: é o controle externo, independente da direção da guarda.
A guarda municipal não pode sujeitar-se a regulamento disciplinar militar. | A guarda municipal pode adotar o regulamento disciplinar da Polícia Militar. | Art. 14, parágrafo único: ela tem código de conduta próprio.
A guarda municipal não pode usar denominação idêntica à das forças militares. | A guarda municipal deve usar as mesmas graduações da Polícia Militar. | Art. 19: vale para postos, graduações, títulos, uniformes, distintivos e condecorações.
Para ingressar na guarda municipal, exige-se nível médio completo e idade mínima de 18 anos. | Para ingressar na guarda municipal, exige-se nível superior completo e idade mínima de 21 anos. | Art. 10, IV e V. A lei municipal pode criar outros requisitos.`,
  },
  {
    topicoId: 'porte-arma-gmi-estatuto', topicoNome: 'Porte de Arma das Guardas Municipais (ADC 38 STF) e Criação da GMI (Imperatriz)',
    tema: 'o porte de arma e a Guarda Municipal de Imperatriz', disciplinaId: 'especifica-gmi', concursos: ['gmi-imperatriz'],
    fonte: ['Lei nº 13.022/2014; Lei Municipal da Guarda de Imperatriz; STF, ADC 38', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm'],
    fatos: `
O guarda de qualquer município pode ter porte de arma, segundo o STF. | O guarda só pode ter porte de arma em município com mais de 50 mil habitantes, segundo o STF. | ADC 38 e ADIs 5.538 e 5.948: a restrição pelo número de habitantes é inconstitucional.
O direito ao porte pode ser suspenso por restrição médica. | O direito ao porte só pode ser suspenso por decisão judicial. | Art. 16, parágrafo único, da Lei nº 13.022/2014: também por decisão judicial ou por medida justificada do dirigente.
O uso de arma na Guarda de Imperatriz depende de aprovação em curso específico. | O uso de arma na Guarda de Imperatriz depende apenas da posse no cargo. | Art. 36 e parágrafo único da lei municipal que criou a Guarda.
O Comando Geral da Guarda de Imperatriz é subordinado ao Gabinete do Prefeito. | O Comando Geral da Guarda de Imperatriz é subordinado à Câmara Municipal. | Art. 8º da lei municipal que criou a Guarda.
A Corregedoria da Guarda de Imperatriz é vinculada à Procuradoria Geral. | A Corregedoria da Guarda de Imperatriz é vinculada ao Comando Geral. | Art. 11 da lei municipal: a Procuradoria Geral é também a segunda instância dos processos disciplinares (art. 12).
A jornada do guarda municipal de Imperatriz é de 44 horas semanais. | A jornada do guarda municipal de Imperatriz é de 30 horas semanais. | Art. 30 da lei municipal que criou a Guarda.`,
  },
  {
    topicoId: 'estatuto-pcma-8508', topicoNome: 'Estatuto da Polícia Civil do Maranhão (Lei Estadual 8.508/2006)',
    tema: 'a organização da Polícia Civil do Maranhão', disciplinaId: 'estatuto-pcma', concursos: ['pcma-investigador'],
    fonte: ['Lei Estadual nº 8.508/2006; Lei nº 14.735/2023; art. 144, § 4º, da CF', 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm'],
    fatos: `
A Polícia Civil é dirigida por delegado de carreira. | A Polícia Civil é dirigida por membro do Ministério Público. | Art. 144, § 4º, da CF. Na lei estadual, o Delegado-Geral é delegado da ativa com 10 anos de atividade policial (Lei nº 8.508/2006, art. 7º). A lei nacional fala em classe mais elevada (Lei nº 14.735/2023, art. 8º).
A Polícia Civil não apura crime militar. | A Polícia Civil apura também o crime militar praticado no estado. | Art. 144, § 4º, da CF. Os crimes militares são apurados pela polícia judiciária militar.
A Polícia Civil do Maranhão subordina-se ao Governador do Estado. | A Polícia Civil do Maranhão subordina-se ao Tribunal de Justiça. | Art. 144, § 6º, da CF: as polícias civis subordinam-se aos Governadores, assim como as polícias militares, os bombeiros militares e as polícias penais estaduais.
O Delegado-Geral é nomeado pelo Governador. | O Delegado-Geral é nomeado pelo Ministro da Justiça. | Art. 8º da Lei nº 14.735/2023.
A hierarquia e a disciplina são princípios da Polícia Civil. | A hierarquia e a disciplina são princípios só das corporações militares. | Art. 3º, III e IV, da Lei Estadual nº 8.508/2006.
A lei orgânica da Polícia Civil estadual é de iniciativa do Governador. | A lei orgânica da Polícia Civil estadual é de iniciativa do Delegado-Geral. | Art. 3º da Lei nº 14.735/2023, observadas as normas gerais da lei federal.`,
  },
  {
    topicoId: 'regime-disciplinar-pcma-6107', topicoNome: 'Regime Disciplinar Policial Civil e Estatuto Geral MA (Lei 6.107/1994)',
    tema: 'o regime disciplinar do policial civil', disciplinaId: 'estatuto-pcma', concursos: ['pcma-investigador'],
    fonte: ['Leis Estaduais nº 8.508/2006 e nº 6.107/1994; Súmula Vinculante 5; Súmula 18 do STF', 'https://www.policiacivil.ma.gov.br/'],
    fatos: `
A falta de advogado no processo disciplinar não o torna nulo. | A falta de advogado no processo disciplinar o torna nulo. | Súmula Vinculante 5: a defesa pode ser feita pelo próprio servidor.
A absolvição penal por falta de provas não impede a punição disciplinar. | A absolvição penal por falta de provas impede a punição disciplinar. | Só vinculam a esfera administrativa a negativa do fato e a negativa de autoria.
A suspensão do policial civil vai até 90 dias. | A suspensão do policial civil vai até 180 dias. | Art. 63 da Lei Estadual nº 8.508/2006. Só a suspensão de até 30 dias pode virar multa, e o servidor precisa ser primário.
O Estatuto dos Servidores do Maranhão aplica-se à Polícia Civil de forma subsidiária. | O Estatuto dos Servidores do Maranhão não se aplica à Polícia Civil em nenhum caso. | A Lei nº 6.107/1994 completa a Lei nº 8.508/2006 naquilo que esta não regula.
O servidor pode ser punido pela falta residual, não abrangida pela absolvição criminal. | O servidor absolvido no crime não pode ser punido por falta residual. | Súmula 18 do STF: falta residual é a que sobra depois de afastado o crime.
O servidor aposentado pode ter a aposentadoria cassada por falta cometida na ativa. | O servidor aposentado não pode mais ser punido por falta cometida na ativa. | Art. 64 da Lei Estadual nº 8.508/2006: a cassação atinge quem, na atividade, praticou falta punível com demissão.`,
  },
  {
    topicoId: 'estatuto-pmma-6513', topicoNome: 'Estatuto da Polícia Militar do Maranhão (Lei Estadual 6.513/1995)',
    tema: 'o estatuto dos policiais militares do Maranhão', disciplinaId: 'direito-militar', concursos: ['pmma-soldado'],
    fonte: ['Lei Estadual nº 6.513/1995', 'https://www.pm.ma.gov.br/'],
    fatos: `
O posto é o grau hierárquico do oficial. | O posto é o grau hierárquico da praça. | O grau hierárquico da praça é a graduação.
O policial militar agregado deixa de ocupar vaga na escala hierárquica do seu quadro. | O policial militar agregado é excluído da corporação e perde a remuneração. | A agregação é situação temporária: ele permanece no quadro, sem número.
A reversão é o retorno do policial militar agregado ao seu quadro. | A reversão é o retorno do policial militar demitido ao seu quadro. | Ocorre quando cessa o motivo da agregação.
É ausente o policial militar que falta ao serviço por mais de 24 horas sem licença. | É ausente o policial militar que falta ao serviço por mais de 8 dias sem licença. | Passados mais de 8 dias, consuma-se a deserção (art. 187 do CPM).
As praças recebem a graduação por ato do Comandante-Geral. | As praças recebem a graduação por ato do Presidente da República. | Os postos dos oficiais é que são conferidos por ato do Governador.
O Aspirante-a-Oficial é praça especial. | O Aspirante-a-Oficial é oficial subalterno. | Também é praça especial o Aluno-Oficial. O primeiro posto do oficialato é o de 2º Tenente.`,
  },
  {
    topicoId: 'historia-imperatriz-ma', topicoNome: 'História de Imperatriz e do Maranhão (Frei Manoel Procópio, Ciclo Econômico e BR-010)',
    tema: 'a história de Imperatriz', disciplinaId: 'geohistoria-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz', 'pcma-investigador', 'pmma-soldado'],
    fonte: ['IBGE Cidades e história oficial de Imperatriz', 'https://www.ibge.gov.br/cidades-e-estados/ma/imperatriz.html'],
    fatos: `
Imperatriz foi fundada em 16 de julho de 1852. | Imperatriz foi fundada em 8 de setembro de 1612. | 8 de setembro de 1612 é a data da fundação de São Luís.
A fundação de Imperatriz é atribuída a Frei Manoel Procópio. | A fundação de Imperatriz é atribuída a Daniel de La Touche. | O frade é o nome ligado a Imperatriz. Daniel de La Touche comandou a expedição francesa que fundou São Luís.
O primeiro nome do povoado foi Santa Teresa do Tocantins. | O primeiro nome do povoado foi São Félix de Balsas. | O nome Imperatriz veio depois, em homenagem à imperatriz Teresa Cristina.
Imperatriz tornou-se cidade em 1924. | Imperatriz tornou-se cidade em 1852. | Lei nº 1.179, de 22 de abril de 1924. Em 1852 surgiu o povoado.
A abertura da Belém-Brasília acelerou o crescimento de Imperatriz a partir do fim da década de 1950. | A abertura da Transamazônica acelerou o crescimento de Imperatriz a partir do fim da década de 1950. | A Belém-Brasília é a BR-010, que atravessa a cidade.
Imperatriz nasceu às margens do rio Tocantins. | Imperatriz nasceu às margens do rio Parnaíba. | O Parnaíba separa o Maranhão do Piauí.`,
  },
  {
    topicoId: 'geografia-maranhao-imperatriz', topicoNome: 'Geografia do Maranhão e Região Tocantina (Biomas, Limites e Economia)',
    tema: 'a geografia do Maranhão', disciplinaId: 'geohistoria-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz', 'pcma-investigador', 'pmma-soldado'],
    fonte: ['IBGE e IMESC — geografia do Maranhão', 'https://cidades.ibge.gov.br/brasil/ma/imperatriz/panorama'],
    fatos: `
Imperatriz fica na divisa do Maranhão com o Tocantins. | Imperatriz fica na divisa do Maranhão com o Piauí. | O rio Tocantins separa os dois estados nesse trecho.
A ponte Dom Affonso Felippe Gregory liga Imperatriz a São Miguel do Tocantins. | A ponte Dom Affonso Felippe Gregory liga Imperatriz a Teresina. | Foi inaugurada em 2009 sobre o rio Tocantins.
O Maranhão tem áreas dos biomas Amazônia, Cerrado e Caatinga. | O Maranhão tem áreas apenas do bioma Caatinga. | A Amazônia ocupa o oeste, o Cerrado predomina no estado e a Caatinga aparece em pequena parte do leste.
O Maranhão pertence à Região Nordeste. | O Maranhão pertence à Região Norte. | Sua porção oeste integra a Amazônia Legal, mas a região política é o Nordeste.
A Mata dos Cocais tem o babaçu como palmeira típica. | A Mata dos Cocais tem a araucária como árvore típica. | É área de transição entre a Amazônia, o Cerrado e a Caatinga.
Imperatriz é a segunda cidade mais populosa do Maranhão. | Imperatriz é a cidade mais populosa do Maranhão. | A mais populosa é São Luís, a capital.`,
  },
  {
    topicoId: 'atos-administrativos', topicoNome: 'Atos Administrativos: Atributos e Extinção',
    tema: 'os atos administrativos', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Lei nº 9.784/1999, arts. 53 a 55; Súmula 473 do STF', 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm'],
    fatos: `
A anulação do ato ilegal tem, em regra, efeitos retroativos. | A anulação do ato ilegal tem, em regra, efeitos só para o futuro. | A ilegalidade é de origem, por isso o efeito é ex tunc. Na revogação, o efeito é ex nunc.
O Judiciário não pode revogar ato válido da Administração por conveniência. | O Judiciário pode revogar ato válido da Administração por conveniência. | A revogação é exame de mérito e cabe só a quem praticou o ato. O Judiciário anula atos ilegais.
Não se revoga ato vinculado. | Não se anula ato vinculado. | No ato vinculado não há mérito a rever. A anulação, porém, alcança tanto o vinculado quanto o discricionário.
A presunção de legitimidade do ato admite prova em contrário. | A presunção de legitimidade do ato não admite prova em contrário. | A presunção é relativa e transfere ao particular o ônus de demonstrar o vício.
A autoexecutoriedade não está presente em todos os atos administrativos. | A autoexecutoriedade está presente em todos os atos administrativos. | Existe quando a lei prevê ou em situação urgente. A cobrança de multa, por exemplo, depende do Judiciário.
O ato com vício sanável pode ser convalidado se não lesar o interesse público nem terceiros. | O ato com vício sanável pode ser convalidado mesmo que lese interesse de terceiros. | Art. 55 da Lei nº 9.784/1999. São sanáveis, em regra, os vícios de competência não exclusiva e de forma não essencial.
O motivo é o fato ou o fundamento jurídico que leva à prática do ato. | O motivo é o resultado de interesse público que se busca com o ato. | O resultado de interesse público que se busca é outro elemento do ato: a finalidade.
Pela teoria dos motivos determinantes, o motivo falso invalida o ato. | Pela teoria dos motivos determinantes, o motivo falso não afeta o ato discricionário. | A Administração se vincula ao motivo que declarou, mesmo quando não era obrigada a motivar.
O desvio de finalidade é vício insanável. | O desvio de finalidade é vício que admite convalidação. | Também são insanáveis os vícios de motivo e de objeto ilícito.
A imperatividade permite impor obrigação ao particular sem sua concordância. | A imperatividade permite executar o ato à força, sem ordem judicial. | Executar diretamente é a autoexecutoriedade.
A cassação extingue o ato porque o beneficiário descumpriu as condições. | A cassação extingue o ato porque a Administração mudou de ideia. | Quando a Administração extingue ato válido por conveniência, há revogação.
A competência administrativa é irrenunciável, mas pode ser delegada nos limites da lei. | A competência administrativa é irrenunciável e não pode ser delegada em nenhuma hipótese. | Arts. 11 a 13 da Lei nº 9.784/1999. Não se delegam atos normativos, decisão de recurso e matéria de competência exclusiva.`,
  },
  {
    topicoId: 'licitacoes-14133', topicoNome: 'Nova Lei de Licitações (Lei 14.133/2021)',
    tema: 'licitações e contratos', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Lei nº 14.133/2021', 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm'],
    fatos: `
São modalidades de licitação o pregão, a concorrência, o concurso, o leilão e o diálogo competitivo. | São modalidades de licitação o pregão, a concorrência, o convite, o leilão e a tomada de preços. | Art. 28. O convite e a tomada de preços eram da Lei nº 8.666/1993, já revogada.
O pregão é obrigatório para adquirir bens e serviços comuns. | O pregão é facultativo para adquirir bens e serviços comuns. | Art. 6º, XLI. O critério de julgamento é o menor preço ou o maior desconto.
Quando a competição é inviável, a licitação é inexigível. | Quando a competição é inviável, a licitação é dispensável. | Art. 74. Na dispensa (art. 75), a competição seria possível, mas a lei permite contratar sem licitar.
O rol dos casos de inexigibilidade é exemplificativo. | O rol dos casos de dispensa é exemplificativo. | O art. 74 usa a expressão "em especial". O rol da dispensa, no art. 75, é taxativo.
Em regra, a habilitação vem depois do julgamento das propostas. | Em regra, a habilitação vem antes da apresentação das propostas. | Art. 17. A inversão é possível por ato motivado e com previsão no edital (§ 1º).
O leilão serve para vender bens inservíveis ou apreendidos, pelo maior lance. | O leilão serve para contratar serviços comuns, pelo menor lance. | Art. 6º, XL. Também alcança a venda de imóveis.
O diálogo competitivo envolve conversas com licitantes previamente selecionados. | O diálogo competitivo envolve conversas com a empresa vencedora do pregão. | Art. 6º, XLII. Serve quando a Administração precisa desenvolver alternativas para atender à sua necessidade.
O concurso serve para escolher trabalho técnico, científico ou artístico. | O concurso serve para contratar servidores técnicos ou científicos. | Art. 6º, XXXIX. A contratação de servidor é feita por concurso público, que é outro instituto.
O estudo técnico preliminar faz parte da fase preparatória. | O estudo técnico preliminar faz parte da fase de julgamento. | Art. 18, I e § 1º: ele demonstra a necessidade e a melhor solução.
Os contratos de serviços contínuos podem durar até 10 anos. | Os contratos de serviços contínuos podem durar até 20 anos. | Arts. 106 e 107: até 5 anos, com prorrogações sucessivas até o limite de 10.
O acréscimo unilateral pode chegar a 50% na reforma de edifício. | O acréscimo unilateral pode chegar a 50% em qualquer compra. | Art. 125: a regra é 25% para acréscimos e supressões. O limite de 50% vale só para acréscimo em reforma de edifício ou equipamento.
O impedimento de licitar e contratar vale para o ente que aplicou a sanção. | O impedimento de licitar e contratar vale para todos os entes da Federação. | Art. 156, § 4º. Alcança todos os entes a declaração de inidoneidade (§ 5º).`,
  },
  {
    topicoId: 'improbidade-14230', topicoNome: 'Improbidade Administrativa (Lei 8.429/92 atualizada Lei 14.230/21)',
    tema: 'a improbidade administrativa', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Lei nº 8.429/1992, com a Lei nº 14.230/2021; ADIs 7.042 e 7.043', 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm'],
    fatos: `
O ato de improbidade exige dolo. | O ato de improbidade admite culpa quando causa dano ao erário. | Art. 1º, §§ 1º e 2º: a Lei nº 14.230/2021 acabou com a modalidade culposa.
A ação de improbidade prescreve em 8 anos, contados da ocorrência do fato. | A ação de improbidade prescreve em 5 anos, contados do término do mandato. | Art. 23. Na infração permanente, conta-se do dia em que cessou.
A pessoa jurídica interessada pode propor a ação de improbidade. | Somente o Ministério Público pode propor a ação de improbidade. | ADIs 7.042 e 7.043: o STF restabeleceu a legitimidade da pessoa jurídica lesada.
As sanções por improbidade só são executadas depois do trânsito em julgado. | As sanções por improbidade são executadas logo após a sentença. | Art. 12, § 9º.
O enriquecimento ilícito pode suspender os direitos políticos por até 14 anos. | O enriquecimento ilícito pode suspender os direitos políticos por até 8 anos. | Art. 12, I. No dano ao erário, o limite é de 12 anos (inciso II).
O ato que só viola princípios não acarreta perda da função pública. | O ato que só viola princípios acarreta perda da função pública. | Art. 12, III: restam a multa civil e a proibição de contratar com o poder público.
O rol de atos que violam princípios é taxativo. | O rol de atos que violam princípios é exemplificativo. | O art. 11 passou a dizer "caracterizada por uma das seguintes condutas".
A indisponibilidade de bens depende de demonstração do perigo no caso concreto. | A indisponibilidade de bens dispensa demonstração de perigo, que é presumido. | Art. 16, §§ 3º e 4º: a lei diz que a urgência não pode ser presumida.
Nem todo dolo basta: exige-se a vontade de alcançar o resultado ilícito. | Basta a voluntariedade da conduta, sem intenção de alcançar resultado ilícito. | Art. 1º, § 2º: a lei define o dolo como vontade livre e consciente de alcançar o resultado ilícito.
O particular que concorre com dolo para o ato responde por improbidade. | O particular não responde por improbidade, ainda que concorra com dolo. | Art. 3º. Sozinho, sem agente público, o particular não pode ser réu na ação.
O ressarcimento do dano não impede a aplicação das demais sanções. | O ressarcimento do dano extingue a ação de improbidade. | Art. 12, caput: as sanções são aplicadas independentemente do ressarcimento.
Para o STF, só o ressarcimento por ato doloso de improbidade é imprescritível. | Para o STF, todas as sanções por ato doloso de improbidade são imprescritíveis. | Tema 897. As demais sanções seguem o prazo do art. 23.`,
  },
  {
    topicoId: 'organizacao-administrativa', topicoNome: 'Organização Administrativa: Direta e Indireta',
    tema: 'a organização administrativa', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Art. 37, XIX e XX, da CF; Lei nº 13.303/2016', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
A autarquia é criada diretamente por lei específica. | A autarquia tem a criação autorizada por lei e nasce com o registro. | Art. 37, XIX, da CF. A lei apenas autoriza a empresa pública, a sociedade de economia mista e a fundação de direito privado.
A autarquia tem personalidade de direito público. | A autarquia tem personalidade de direito privado. | Por isso tem bens impenhoráveis, pagamento por precatório e prazos processuais em dobro.
A desconcentração distribui competências dentro da mesma pessoa jurídica. | A desconcentração transfere competências para outra pessoa jurídica. | Transferir para outra pessoa é descentralizar.
O órgão público não tem personalidade jurídica própria. | O órgão público tem personalidade jurídica própria. | Quem responde em juízo é a pessoa jurídica a que ele pertence.
A sociedade de economia mista tem sempre a forma de sociedade anônima. | A sociedade de economia mista pode ter qualquer forma societária. | Art. 5º da Lei nº 13.303/2016. A empresa pública é que pode adotar qualquer forma admitida.
A entidade da administração indireta sofre controle finalístico, e não hierárquico. | A entidade da administração indireta sofre controle hierárquico do ministério. | É a tutela ou supervisão: há vinculação, e não subordinação.
O capital da empresa pública é inteiramente público. | O capital da empresa pública é dividido com particulares. | Particulares podem ter ações da sociedade de economia mista, com a maioria votante nas mãos do poder público.
A agência reguladora é autarquia de regime especial. | A agência reguladora é órgão da administração direta. | Seus dirigentes têm mandato fixo, e suas decisões têm autonomia técnica.
A criação de subsidiária depende de autorização legislativa. | A criação de subsidiária depende só de decisão da diretoria. | Art. 37, XX, da CF. O STF aceita a autorização genérica na lei que criou a entidade principal.
A concessão de serviço público é descentralização por colaboração. | A concessão de serviço público é forma de desconcentração. | Transfere-se só a execução do serviço, e a titularidade continua com o Estado.
As empresas estatais que exploram atividade econômica não têm privilégio fiscal exclusivo. | As empresas estatais que exploram atividade econômica têm imunidade de impostos. | Art. 173, § 2º, da CF: não podem ter privilégio que não se estenda ao setor privado.
O empregado de empresa pública é contratado por concurso, no regime da CLT. | O empregado de empresa pública é contratado sem concurso, no regime da CLT. | Art. 37, II, da CF: a regra do concurso alcança toda a administração indireta.`,
  },
  {
    topicoId: 'responsabilidade-civil-estado', topicoNome: 'Responsabilidade Civil do Estado (Art. 37, § 6º)',
    tema: 'a responsabilidade civil do Estado', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Art. 37, § 6º, da CF', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
O Estado responde pelo dano causado por seu agente sem que se prove culpa. | O Estado responde pelo dano causado por seu agente somente se provada a culpa. | É a responsabilidade objetiva, pela teoria do risco administrativo.
O agente responde perante o Estado, em regresso, somente se agiu com dolo ou culpa. | O agente responde perante o Estado, em regresso, mesmo sem dolo ou culpa. | A responsabilidade do agente é subjetiva.
A culpa exclusiva da vítima afasta a responsabilidade do Estado. | A culpa concorrente da vítima afasta a responsabilidade do Estado. | A culpa concorrente apenas reduz a indenização.
A concessionária de serviço público responde objetivamente até perante quem não é usuário. | A concessionária de serviço público responde objetivamente só perante o usuário. | STF, RE 591.874.
A vítima deve processar o Estado, e não diretamente o agente. | A vítima pode escolher processar diretamente o agente. | STF, Tema 940: é a teoria da dupla garantia. O agente responde depois, em regresso.
O Estado responde pela morte do preso quando descumpre o dever de proteção. | O Estado não responde pela morte do preso causada por outro detento. | STF, Tema 592: há dever específico de proteger quem está sob custódia.`,
  },
  {
    topicoId: 'processo-administrativo-9784', topicoNome: 'Processo Administrativo Federal (Lei 9.784/1999)',
    tema: 'o processo administrativo federal', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Lei nº 9.784/1999', 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm'],
    fatos: `
O direito de anular ato favorável ao administrado decai em 5 anos, salvo má-fé. | O direito de anular ato favorável ao administrado decai em 5 anos, mesmo com má-fé. | Art. 54: o prazo conta-se da data em que o ato foi praticado.
O prazo para recorrer é de 10 dias, se a lei não fixar outro. | O prazo para recorrer é de 15 dias, se a lei não fixar outro. | Art. 59: conta-se da ciência ou da divulgação oficial da decisão.
O recurso administrativo não depende de caução, salvo exigência legal. | O recurso administrativo depende de caução de 10% do valor discutido. | Art. 56, § 2º. A Súmula Vinculante 21 veda exigir depósito para recorrer.
O recurso administrativo não tem, em regra, efeito suspensivo. | O recurso administrativo tem, em regra, efeito suspensivo. | Art. 61. A autoridade pode dar o efeito se houver receio de prejuízo de difícil reparação.
O recurso tramita por no máximo três instâncias administrativas. | O recurso tramita por no máximo duas instâncias administrativas. | Art. 57, salvo disposição legal diversa.
O recurso pode levar à piora da situação do recorrente, que deve ser avisado antes. | O recurso não pode, em nenhuma hipótese, piorar a situação do recorrente. | Art. 64, parágrafo único. É na revisão que a sanção não pode ser agravada (art. 65, parágrafo único).`,
  },
  {
    topicoId: 'poderes-administrativos', topicoNome: 'Poderes Administrativos e Poder de Polícia',
    tema: 'os poderes administrativos', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Arts. 77 e 78 do CTN; STF, Tema 532', 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm'],
    fatos: `
O poder de polícia limita direitos individuais em favor do interesse público. | O poder de polícia permite punir o servidor que descumpre seus deveres. | Art. 78 do CTN. Punir o servidor é próprio do poder disciplinar.
O poder hierárquico permite delegar e avocar atribuições. | O poder disciplinar permite delegar e avocar atribuições. | O hierárquico organiza e escalona a atuação. O disciplinar apura infrações e aplica penalidades.
O poder disciplinar alcança o particular que tem contrato com a Administração. | O poder disciplinar alcança qualquer cidadão, tenha ou não vínculo com o Estado. | Exige-se vínculo específico, como o do servidor ou o do contratado.
O decreto regulamentar não pode inovar na ordem jurídica. | O decreto regulamentar pode criar obrigação não prevista em lei. | Art. 84, IV, da CF: serve à fiel execução da lei.
Há excesso de poder quando o agente ultrapassa sua competência. | Há desvio de poder quando o agente ultrapassa sua competência. | O desvio de poder é vício de finalidade: o agente é competente, mas busca fim diverso.
O STF admite delegar poder de polícia a estatal que presta serviço público próprio do Estado. | O STF admite delegar poder de polícia a qualquer empresa privada contratada. | Tema 532: capital majoritariamente público e atuação exclusiva em regime não concorrencial. A delegação depende de lei.`,
  },
  {
    topicoId: 'agentes-publicos-8112', topicoNome: 'Agentes Públicos e Regime Estatutário (Lei 8.112/90)',
    tema: 'os servidores públicos federais', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Lei nº 8.112/1990; art. 41 da CF', 'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm'],
    fatos: `
A reintegração devolve o cargo ao servidor estável demitido ilegalmente. | A reintegração devolve o cargo ao servidor aposentado por invalidez. | Art. 28, com ressarcimento de todas as vantagens. O retorno do aposentado é a reversão (art. 25).
A recondução ocorre quando o estável é reprovado no estágio de outro cargo. | A readaptação ocorre quando o estável é reprovado no estágio de outro cargo. | Art. 29, I. A readaptação ajusta o cargo à limitação de saúde do servidor (art. 24).
A estabilidade é adquirida após 3 anos de efetivo exercício. | A estabilidade é adquirida após 2 anos de efetivo exercício. | Art. 41 da CF, com a EC nº 19/1998, mediante avaliação especial de desempenho. O texto da lei ainda menciona 2 anos.
A posse ocorre em até 30 dias, contados da publicação do ato de provimento. | A posse ocorre em até 15 dias, contados da publicação do ato de provimento. | Art. 13, § 1º. Os 15 dias são o prazo para entrar em exercício (art. 15, § 1º).
O nomeado que não toma posse no prazo tem a nomeação tornada sem efeito. | O nomeado que não toma posse no prazo é exonerado do cargo. | Art. 13, § 6º. É exonerado quem tomou posse e não entrou em exercício (art. 15, § 2º).
A remoção pode ocorrer a pedido, a critério da Administração. | A remoção só pode ocorrer de ofício, no interesse da Administração. | Art. 36: de ofício, a pedido a critério da Administração e a pedido independentemente do interesse dela.
A ação disciplinar prescreve em 5 anos nas faltas puníveis com demissão. | A ação disciplinar prescreve em 2 anos nas faltas puníveis com demissão. | Art. 142: 2 anos para suspensão e 180 dias para advertência.
A prescrição disciplinar conta-se da data em que o fato se tornou conhecido. | A prescrição disciplinar conta-se da data em que o fato foi praticado. | Art. 142, § 1º. A abertura de sindicância ou de processo disciplinar interrompe esse prazo (§ 3º).
A sindicância pode aplicar suspensão de até 30 dias. | A sindicância pode aplicar demissão, se houver ampla defesa. | Arts. 145 e 146. Penalidade maior exige processo administrativo disciplinar.
A suspensão não pode passar de 90 dias. | A suspensão não pode passar de 180 dias. | Art. 130. Pode ser convertida em multa de 50% por dia de remuneração, com o servidor em serviço (§ 2º).
O afastamento preventivo dura até 60 dias, prorrogáveis por igual prazo. | O afastamento preventivo dura até 30 dias, sem prorrogação. | Art. 147. É medida cautelar, e não punição, por isso o servidor continua a receber.
Inassiduidade habitual é a falta injustificada por 60 dias, interpolados, em 12 meses. | Inassiduidade habitual é a falta injustificada por mais de 30 dias consecutivos. | Art. 139. Faltar mais de 30 dias consecutivos, com intenção, é abandono de cargo (art. 138).`,
  },
  {
    topicoId: 'controle-administracao', topicoNome: 'Controle da Administração Pública e Tribunais de Contas',
    tema: 'o controle da administração pública', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    fonte: ['Arts. 70 a 75 da CF; Súmulas Vinculantes 3 e 21; Súmula 473 do STF', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
    fatos: `
O Tribunal de Contas emite parecer sobre as contas do Presidente da República. | O Tribunal de Contas julga as contas do Presidente da República. | Art. 71, I, da CF. Quem julga é o Congresso Nacional (art. 49, IX).
O Tribunal de Contas julga as contas dos demais administradores de recursos públicos. | O Tribunal de Contas apenas opina sobre as contas dos demais administradores. | Art. 71, II, da CF. Só as contas do chefe do Executivo são julgadas pelo Legislativo.
A sustação de contrato cabe, em primeiro lugar, ao Congresso Nacional. | A sustação de contrato cabe, em primeiro lugar, ao Tribunal de Contas. | Art. 71, § 1º, da CF. A sustação de ato, sim, é feita pelo Tribunal (inciso X).
A decisão do Tribunal de Contas que aplica multa é título executivo. | A decisão do Tribunal de Contas que aplica multa depende de homologação judicial. | Art. 71, § 3º, da CF.
O Judiciário controla a legalidade do ato discricionário, mas não seu mérito. | O Judiciário controla a legalidade e o mérito do ato discricionário. | Substituir o juízo de conveniência do administrador violaria a separação dos Poderes.
A apreciação da concessão inicial de aposentadoria pelo TCU dispensa contraditório. | A apreciação da concessão inicial de aposentadoria pelo TCU exige contraditório. | Súmula Vinculante 3. O STF fixou, porém, prazo de 5 anos para o Tribunal julgar (Tema 445).`,
  },
  {
    topicoId: 'sql-banco-dados-pf', topicoNome: 'SQL Avançado, WHERE vs HAVING e JOINs',
    tema: 'a linguagem SQL', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'],
    fonte: ['Linguagem SQL (padrão ISO/IEC 9075)', 'https://www.postgresql.org/docs/current/sql.html'],
    fatos: `
A cláusula WHERE filtra as linhas antes do agrupamento. | A cláusula HAVING filtra as linhas antes do agrupamento. | O WHERE age sobre as linhas, antes do GROUP BY. O HAVING filtra os grupos já formados.
COUNT(coluna) não conta os valores nulos dessa coluna. | COUNT(*) não conta as linhas que têm algum valor nulo. | COUNT(*) conta todas as linhas, com ou sem nulos.
O LEFT JOIN traz todas as linhas da tabela da esquerda. | O INNER JOIN traz todas as linhas da tabela da esquerda. | No LEFT JOIN, onde não há correspondência, as colunas da direita vêm nulas. O INNER JOIN só traz linhas com correspondência.
Para testar valor nulo, usa-se IS NULL. | Para testar valor nulo, usa-se = NULL. | Qualquer comparação com NULL resulta em desconhecido, e a linha não é selecionada.
O comando TRUNCATE remove todas as linhas e mantém a estrutura da tabela. | O comando DROP TABLE remove todas as linhas e mantém a estrutura da tabela. | O comando DROP TABLE elimina a própria tabela, com a estrutura e os dados.
UNION elimina as linhas repetidas do resultado. | UNION ALL elimina as linhas repetidas do resultado. | UNION ALL conserva as repetições e, por isso, costuma ser mais rápido.`,
  },
  {
    topicoId: 'modelagem-normalizacao-acid', topicoNome: 'Normalização (1FN, 2FN, 3FN), Propriedades ACID e Data Warehouse',
    tema: 'normalização, transações e data warehouse', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'],
    fonte: ['Modelo relacional e transações', 'https://www.postgresql.org/docs/current/mvcc.html'],
    fatos: `
A primeira forma normal exige atributos atômicos. | A primeira forma normal elimina dependências transitivas. | Na primeira forma normal, cada campo guarda um só valor, sem listas nem grupos repetidos. A dependência transitiva é assunto da terceira.
A segunda forma normal trata da dependência parcial em relação à chave composta. | A segunda forma normal trata da dependência entre atributos que não são chave. | A segunda forma normal elimina o atributo que depende só de parte da chave composta. A dependência transitiva é assunto da terceira.
A atomicidade garante que a transação ocorra por inteiro ou não ocorra. | A durabilidade garante que a transação ocorra por inteiro ou não ocorra. | Atomicidade é o tudo ou nada da transação. Preservar o que foi confirmado, mesmo após falhas, é a durabilidade.
O isolamento evita que transações simultâneas interfiram umas nas outras. | A consistência evita que transações simultâneas interfiram umas nas outras. | A consistência leva o banco de um estado válido a outro, respeitando as regras de integridade.
A chave estrangeira aponta para a chave de outra tabela. | A chave estrangeira identifica cada linha da própria tabela. | A chave estrangeira cria a ligação entre tabelas. Quem identifica cada linha da própria tabela é a chave primária.
O data warehouse é voltado à análise de dados históricos. | O data warehouse é voltado ao registro das operações do dia a dia. | O registro das operações diárias é próprio dos sistemas transacionais (OLTP).`,
  },
  {
    topicoId: 'redes-osi-tcpip-pf', topicoNome: 'Redes TCP/IP, Camadas OSI, Sub-redes CIDR e DNS/HTTP',
    tema: 'redes de computadores', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'],
    fonte: ['Modelos OSI e TCP/IP', 'https://www.rfc-editor.org/rfc/rfc1122'],
    fatos: `
O TCP confirma o recebimento e reenvia o que se perdeu. | O UDP confirma o recebimento e reenvia o que se perdeu. | O TCP é orientado à conexão e confirma a entrega. O UDP não garante entrega nem ordem, mas é mais leve.
O endereço IP pertence à camada de rede. | O endereço MAC pertence à camada de rede. | O endereço IP identifica o equipamento entre redes. O endereço MAC é da camada de enlace.
Uma sub-rede /26 comporta 62 computadores endereçáveis. | Uma sub-rede /26 comporta 126 computadores endereçáveis. | Restam 6 bits: 2⁶ − 2 = 62. Os 126 endereços são de uma /25.
O DNS traduz nomes de domínio em endereços IP. | O DHCP traduz nomes de domínio em endereços IP. | O DHCP distribui automaticamente endereços IP aos computadores da rede.
O roteador encaminha pacotes entre redes diferentes. | O switch de camada 2 encaminha pacotes entre redes diferentes. | O switch de camada 2 entrega quadros dentro da mesma rede, pelo endereço MAC.
O endereço 192.168.0.10 é de uso privado. | O endereço 8.8.8.8 é de uso privado. | São privadas as faixas 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16.`,
  },
  {
    topicoId: 'python-estruturas-dados-pf', topicoNome: 'Python, Estruturas de Dados, Big Data e Machine Learning',
    tema: 'Python, estruturas de dados e aprendizado de máquina', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'],
    fonte: ['Python, estruturas de dados e aprendizado de máquina', 'https://docs.python.org/pt-br/3/tutorial/datastructures.html'],
    fatos: `
Em Python, a tupla não pode ser alterada depois de criada. | Em Python, a lista não pode ser alterada depois de criada. | Listas, dicionários e conjuntos são mutáveis. Tuplas e strings são imutáveis.
Em Python, o primeiro elemento de uma lista tem índice 0. | Em Python, o primeiro elemento de uma lista tem índice 1. | A contagem começa em 0, e o índice −1 acessa o último elemento.
Na pilha, o último elemento a entrar é o primeiro a sair. | Na fila, o último elemento a entrar é o primeiro a sair. | A pilha é LIFO. A fila é FIFO: sai primeiro quem entrou primeiro.
A classificação é tarefa de aprendizado supervisionado. | O agrupamento é tarefa de aprendizado supervisionado. | O aprendizado supervisionado usa dados com rótulo. O agrupamento, como no K-means, trabalha sem rótulos.
Há sobreajuste quando o modelo vai bem no treino e mal em dados novos. | Há sobreajuste quando o modelo vai mal tanto no treino quanto em dados novos. | Ir mal nos dois casos indica subajuste: o modelo é simples demais para os dados.
A busca binária exige que os dados estejam ordenados. | A busca sequencial exige que os dados estejam ordenados. | A busca binária descarta metade dos dados a cada passo, o que só funciona com ordem.`,
  },
  {
    topicoId: 'seguranca-criptografia-assinatura', topicoNome: 'Segurança da Informação, Criptografia Assimétrica e Assinatura Digital',
    tema: 'segurança da informação e criptografia', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS,
    fonte: ['Lei nº 14.063/2020; ICP-Brasil; fundamentos de criptografia', 'https://www.gov.br/iti/pt-br'],
    fatos: `
Para enviar mensagem sigilosa, cifra-se com a chave pública do destinatário. | Para enviar mensagem sigilosa, cifra-se com a chave pública do remetente. | Só a chave privada do destinatário consegue abrir a mensagem.
A assinatura digital é feita com a chave privada de quem assina. | A assinatura digital é feita com a chave pública de quem assina. | A chave pública serve para conferir a assinatura.
Na criptografia simétrica, a mesma chave cifra e decifra. | Na criptografia assimétrica, a mesma chave cifra e decifra. | A assimétrica usa um par de chaves: uma pública e uma privada.
A partir do resumo criptográfico, não se recupera o texto original. | A partir do resumo criptográfico, recupera-se o texto original com a chave. | A função hash é de mão única e serve para conferir a integridade.
A disponibilidade garante o acesso à informação quando ela é necessária. | A integridade garante o acesso à informação quando ela é necessária. | Disponibilidade é ter o acesso quando se precisa dele. Impedir alteração indevida é a integridade.
O certificado digital é emitido por uma autoridade certificadora. | O certificado digital é emitido pelo próprio titular da chave. | Na ICP-Brasil, a autoridade certificadora liga a chave pública ao titular.`,
  },
  {
    topicoId: 'malwares-ataques-redes', topicoNome: 'Malwares, Engenharia Social, Backup e Portas Padrão',
    tema: 'códigos maliciosos, ataques e backup', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS,
    fonte: ['Cartilha de Segurança para Internet (CERT.br)', 'https://cartilha.cert.br/'],
    fatos: `
O worm se espalha pela rede sem precisar de arquivo hospedeiro. | O vírus se espalha pela rede sem precisar de arquivo hospedeiro. | O worm se copia sozinho pela rede. O vírus depende da execução do programa ou arquivo infectado.
O ransomware bloqueia os dados e exige pagamento. | O spyware bloqueia os dados e exige pagamento. | Quem sequestra dados e cobra resgate é o ransomware. O spyware observa as atividades do usuário e envia as informações a terceiros.
O cavalo de troia parece programa útil e esconde função maliciosa. | O worm parece programa útil e esconde função maliciosa. | O cavalo de troia precisa ser executado pelo usuário.
O phishing usa mensagem falsa para obter dados da vítima. | O ataque de negação de serviço usa mensagem falsa para obter dados da vítima. | A negação de serviço sobrecarrega o alvo até tirá-lo do ar.
O backup incremental copia o que mudou desde o último backup de qualquer tipo. | O backup diferencial copia o que mudou desde o último backup de qualquer tipo. | O incremental parte do último backup, de qualquer tipo. O diferencial parte sempre do último completo.
O firewall controla o tráfego que entra e sai da rede. | O antivírus controla o tráfego que entra e sai da rede. | O antivírus procura e remove códigos maliciosos no equipamento.`,
  },
  {
    topicoId: 'planilhas-excel-calc', topicoNome: 'Planilhas Eletrônicas (Excel / LibreOffice Calc) e Referências',
    tema: 'planilhas eletrônicas', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS,
    fonte: ['Microsoft Excel e LibreOffice Calc', 'https://support.microsoft.com/pt-br/excel'],
    fatos: `
A referência $A$1 não muda quando a fórmula é copiada. | A referência A$1 não muda quando a fórmula é copiada para o lado. | O cifrão antes da letra trava a coluna, e antes do número trava a linha. Em A$1, só a linha fica travada.
A fórmula =SOMA(A1:A3) soma três células. | A fórmula =SOMA(A1;A3) soma três células. | Os dois-pontos indicam intervalo. O ponto e vírgula separa argumentos, e a soma fica só com A1 e A3.
A função CONT.SE conta as células que atendem a um critério. | A função SOMASE conta as células que atendem a um critério. | CONT.SE devolve a quantidade de células que atendem ao critério. SOMASE devolve a soma dos valores delas.
A fórmula =2+3*4 resulta em 14. | A fórmula =2+3*4 resulta em 20. | A multiplicação é feita antes da soma. Para obter 20, seria preciso escrever =(2+3)*4.
O PROCV procura o valor na primeira coluna do intervalo. | O PROCV procura o valor na última coluna do intervalo. | O resultado vem da coluna indicada, à direita da coluna pesquisada.
O erro #DIV/0! indica divisão por zero. | O erro #REF! indica divisão por zero. | #REF! indica referência inválida, como a de uma célula excluída.`,
  },
  {
    topicoId: 'portas-protocolos-internet', topicoNome: 'Protocolos de E-mail, Navegação Web, Nuvem (IaaS/PaaS/SaaS) e SO',
    tema: 'protocolos da internet, nuvem e memória', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS,
    fonte: ['Protocolos da internet (IETF) e computação em nuvem (NIST SP 800-145)', 'https://csrc.nist.gov/pubs/sp/800/145/final'],
    fatos: `
O SMTP é usado para enviar e-mails. | O POP3 é usado para enviar e-mails. | O SMTP cuida do envio. POP3 e IMAP servem para receber e ler as mensagens.
O IMAP mantém as mensagens no servidor e as sincroniza entre aparelhos. | O SMTP mantém as mensagens no servidor e as sincroniza entre aparelhos. | O IMAP trabalha com a caixa no servidor, igual em todos os aparelhos. O POP3, na configuração padrão, baixa as mensagens para um só.
O HTTPS protege a comunicação com criptografia. | O HTTP protege a comunicação com criptografia. | O HTTPS usa TLS e, por padrão, a porta 443. O HTTP usa a porta 80.
O e-mail acessado pelo navegador é exemplo de software como serviço. | O e-mail acessado pelo navegador é exemplo de infraestrutura como serviço. | Na infraestrutura como serviço, contratam-se servidores, rede e armazenamento.
A memória RAM perde seu conteúdo quando o computador é desligado. | A memória ROM perde seu conteúdo quando o computador é desligado. | A RAM é volátil. A ROM conserva os dados sem energia.
A nuvem privada atende a uma única organização. | A nuvem pública atende a uma única organização. | A nuvem híbrida combina os dois modelos.`,
  },
];

export const lerFatos = (texto: string): Fato[] =>
  texto.trim().split('\n').map((linha) => {
    const [certa, errada, comentario] = linha.split(' | ');
    return { certa, errada, comentario };
  });

/** Afirmação certa seguida da explicação: serve para comentar a versão errada. */
const corrigir = (f: Fato) => `${f.certa} ${f.comentario}`;

/** Cada grupo de seis fatos vira seis itens de Certo ou Errado e duas questões de múltipla escolha. */
export function gerarQuestoesDosNucleos(): Questao[] {
  return NUCLEOS.flatMap((n) => {
    const julgue = (frase: string) => `Sobre ${n.tema}, julgue o item. ${frase}`;
    const itens: ItemCE[] = [];
    const multiplas: Multipla[] = [];
    const fatos = lerFatos(n.fatos);
    for (let i = 0; i < fatos.length; i += 6) {
      const grupo = fatos.slice(i, i + 6);
      grupo.forEach((f, j) => itens.push(j % 2 === 0 ? [julgue(f.certa), 'C', f.comentario] : [julgue(f.errada), 'E', corrigir(f)]));
      const pares = grupo.filter((_, j) => j % 2 === 0);
      const impares = grupo.filter((_, j) => j % 2 === 1);
      for (const [certo, errados] of [[impares[0], pares], [pares[2], impares]] as const) {
        multiplas.push({
          comando: `Sobre ${n.tema}, assinale a alternativa correta.`,
          certa: certo.certa,
          comentario: certo.comentario,
          erradas: errados.map((f) => [f.errada, corrigir(f)]),
        });
      }
    }
    return questoesDaBateria(
      { aula: n.topicoId, disciplina: n.disciplinaId, fonte: n.fonte, itens, multiplas },
      n.topicoNome,
      n.concursos,
      'fato'
    );
  });
}
