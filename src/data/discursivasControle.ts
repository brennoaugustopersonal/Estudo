import type { ProvaDiscursivaCaso } from './discursivas';

type Criterio = ProvaDiscursivaCaso['criteriosAvaliacao'][number];

const TECNICA: Criterio = { criterio: 'Clareza e linguagem técnica', pesoMaximo: 2, descricao: 'Resposta na ordem do comando, em até 30 linhas, com termos corretos e norma-padrão.' };
const LIMITE = 'Responda em até 30 linhas, sem tópicos soltos:';

/** Estudos de caso autorais no formato da STC: duas questões de até 30 linhas, com nota de 0 a 10 cada. */
export const DISCURSIVAS_CONTROLE: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-stc-caso-limpeza',
    concursoId: 'ma-stc-auditor-geral', para: ['STC'],
    titulo: 'Estudo de caso: 40 postos pagos, 31 pessoas trabalhando',
    contextoCasoPratico:
      'Um órgão estadual contratou 40 postos de limpeza, a R$ 4.500,00 por posto ao mês. A equipe de auditoria fez três visitas sem aviso, em semanas diferentes do mesmo mês, e contou sempre 31 pessoas. As folhas de ponto dos 40 postos têm horários idênticos. O fiscal designado acompanha outros 13 contratos e declarou que atesta as notas “pela confiança na empresa”. As faturas foram pagas integralmente.',
    perguntaComando:
      `${LIMITE} (1) redija o achado com critério, condição, causa e efeito, e calcule o valor do mês examinado; (2) indique as evidências que faltam antes de estender a conclusão ao contrato inteiro; e (3) proponha recomendações e encaminhamentos.`,
    padraoRespostaOficial:
      '1. Critério: o contrato prevê 40 postos, e a despesa só pode ser paga depois de regular liquidação, que confere a prestação efetiva do serviço (Lei nº 4.320/1964, arts. 62 e 63). Condição: 31 pessoas trabalhando nas três visitas, com pagamento de 40 postos. Causa: ateste sem verificação, por um fiscal com 14 contratos e sem rotina de conferência. Efeito: pagamento por nove postos vagos, com prejuízo estimado de R$ 40.500,00 no mês (9 × 4.500).\n\n2. O cálculo vale para o mês visitado. Para alcançar outros meses, a equipe precisa de prova própria: relação de empregados e guias de recolhimento por trabalhador, registros de acesso ao prédio, entrevistas com os setores atendidos, folhas de pagamento da empresa e confirmação com os empregados listados. Os horários idênticos são indício de ponto fabricado, e não prova completa de fraude.\n\n3. Recomendações: descontar os postos não prestados e apurar os meses anteriores; designar fiscais em número compatível com a carga de contratos; adotar conferência diária, com registro, e pagamento conforme o serviço medido. Encaminhamentos: ouvir o gestor e a empresa antes da versão final, abrir processo de responsabilização do contratado e apuração da conduta do fiscal e, confirmado o dano sem ressarcimento, propor tomada de contas especial. O monitoramento deve verificar se o desconto foi feito e se o novo controle funciona.',
    criteriosAvaliacao: [
      { criterio: 'Achado completo e cálculo', pesoMaximo: 3.5, descricao: 'Critério, condição, causa e efeito separados. R$ 40.500,00 no mês examinado.' },
      { criterio: 'Limite da evidência', pesoMaximo: 2, descricao: 'Não projeta o valor para outros meses sem prova. Lista fontes que confirmem a presença.' },
      { criterio: 'Recomendações e encaminhamentos', pesoMaximo: 2.5, descricao: 'Ataca a causa, garante a manifestação dos envolvidos e trata do ressarcimento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Recomendar “cumprir a lei” não corrige a causa.', 'Não escreva que houve fraude provada: o caso dá indícios.', 'Mostre a conta. O corretor procura o número e o caminho.'],
  },
  {
    id: 'discursiva-stc-caso-qualificacao',
    concursoId: 'ma-stc-auditor-geral', para: ['STC'],
    titulo: 'Estudo de caso: o programa que bateu a meta errada',
    contextoCasoPratico:
      'Um programa estadual de qualificação profissional tinha a meta de 10.000 matrículas e registrou 9.800. Concluíram o curso 4.900 pessoas. Seis meses depois, 980 concluintes tinham emprego formal. O gasto foi de R$ 9,8 milhões. Um programa semelhante, em outro estado, custou R$ 1.500,00 por concluinte. O relatório de gestão afirma que o programa “foi eficaz e gerou 980 empregos”.',
    perguntaComando:
      `${LIMITE} (1) avalie o programa quanto à eficácia, à eficiência e à efetividade, com os números do caso; (2) explique por que a frase do relatório de gestão não se sustenta; e (3) proponha duas questões de auditoria operacional e a forma de respondê-las.`,
    padraoRespostaOficial:
      '1. Eficácia compara o resultado com a meta: 98% das matrículas previstas. A meta, porém, mede entrada, e não aprendizagem, já que metade dos matriculados não concluiu. Eficiência relaciona recursos e produtos: R$ 9,8 milhões por 4.900 concluintes dão R$ 2.000,00 cada, um terço acima da referência de R$ 1.500,00. A comparação só vale se carga horária, público e região forem parecidos. Efetividade trata do efeito na vida das pessoas: 20% dos concluintes estavam empregados.\n\n2. Os 980 empregos vieram depois do curso, mas isso não prova que vieram por causa dele. Parte dessas pessoas conseguiria trabalho de qualquer modo. Falta o contrafactual, isto é, um grupo parecido que não fez o curso. Também pode haver viés de seleção, se só os mais motivados terminaram.\n\n3. Primeira questão: por que metade dos alunos abandona o curso? Responde-se com a análise dos registros de frequência por turma, entrevistas com desistentes e visita aos locais. Segunda questão: os cursos ofertados correspondem às vagas existentes em cada região? Responde-se com o cruzamento da oferta com dados do emprego formal e entrevistas com empregadores. A recomendação provável é trocar a meta de matrículas por metas de conclusão e inserção, com acompanhamento de grupo de comparação.',
    criteriosAvaliacao: [
      { criterio: 'Três conceitos com os números', pesoMaximo: 3, descricao: '98% da meta, R$ 2.000,00 por concluinte e 20% de inserção, cada um no conceito certo.' },
      { criterio: 'Causa e coincidência', pesoMaximo: 2.5, descricao: 'Contrafactual, grupo de comparação e viés de seleção.' },
      { criterio: 'Questões de auditoria', pesoMaximo: 2.5, descricao: 'Perguntas respondíveis, com fonte e técnica compatíveis.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Eficiência é custo por produto. Efetividade é efeito na sociedade.', 'Diga o que tornaria válida a comparação com o outro estado.', 'Questão de auditoria se responde com evidência, e não com opinião.'],
  },
  {
    id: 'discursiva-stc-caso-consultoria',
    concursoId: 'ma-stc-auditor-geral', para: ['STC'],
    titulo: 'Estudo de caso: “já que vocês entendem, façam por nós”',
    contextoCasoPratico:
      'O secretário de uma pasta pede ao órgão central de controle interno três coisas: que um auditor redija o edital de uma compra de R$ 30 milhões; que a equipe aprove cada pagamento antes da liquidação; e que oriente os servidores sobre gestão de riscos em contratações. No mesmo dia, chega denúncia anônima de que um diretor da pasta recebe vantagem de fornecedor. O auditor mais experiente trabalhou nessa pasta até quatro meses atrás.',
    perguntaComando:
      `${LIMITE} (1) diga quais pedidos podem ser atendidos e em que condições; (2) explique como a denúncia deve ser tratada; e (3) analise a participação do auditor que veio da pasta.`,
    padraoRespostaOficial:
      '1. Redigir o edital e aprovar pagamentos são atos de gestão. Se a auditoria os assumir, passará a examinar o próprio trabalho e perderá a independência. A Lei nº 14.133/2021 separa essas funções: agentes de contratação e gestores estão na primeira linha, e o órgão central de controle interno, na terceira (art. 169). A orientação sobre riscos pode ser atendida como consultoria, com objetivo, escopo, prazo e produtos combinados por escrito. A equipe aconselha e facilita, e a decisão continua com o gestor.\n\n2. A denúncia não é tema de consultoria. Ela pede apuração, em trabalho separado. Relato anônimo não basta para acusar alguém, mas permite verificação preliminar. A equipe deve delimitar os fatos, preservar documentos e registros, manter sigilo e não avisar o investigado. Havendo elementos, comunica a unidade correcional, que conduz o processo disciplinar com defesa, e, se houver indício de crime, as autoridades competentes. Quando o denunciante se identifica, sua identidade deve ser protegida.\n\n3. O auditor tem vínculo recente com a pasta e pode ter participado de decisões agora examinadas. O risco à objetividade é real, ou ao menos aparente. Ele deve declarar o impedimento e ficar fora da avaliação e da apuração de atos do período em que trabalhou lá. As normas de auditoria interna costumam pedir pelo menos 12 meses de afastamento em relação às atividades pelas quais o auditor foi responsável.',
    criteriosAvaliacao: [
      { criterio: 'Pedidos e limites da consultoria', pesoMaximo: 3, descricao: 'Recusa atos de gestão, aceita a orientação e descreve as salvaguardas.' },
      { criterio: 'Tratamento da denúncia', pesoMaximo: 3, descricao: 'Verificação preliminar, sigilo, preservação de provas e distinção entre apuração e correição.' },
      { criterio: 'Objetividade do auditor', pesoMaximo: 2, descricao: 'Impedimento declarado e afastamento dos trabalhos ligados à função anterior.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Não recuse tudo: um dos três pedidos cabe na consultoria.', 'Apuração levanta fatos. Quem aplica sanção é o processo próprio, com defesa.', 'Independência é do órgão; objetividade é da pessoa.'],
  },
  {
    id: 'discursiva-stc-geral-fim-mandato',
    concursoId: 'ma-stc-auditor-geral',
    titulo: 'Estudo de caso: serviço feito antes do empenho no último ano de mandato',
    contextoCasoPratico:
      'Em outubro do último ano de mandato, o dirigente de um órgão abrangido pelo art. 20 da LRF autorizou, por mensagem, um serviço de R$ 800 mil, executado em novembro. O empenho só foi emitido em 20 de dezembro. Em 31 de dezembro, a despesa estava liquidada e não paga. A disponibilidade de caixa sem vinculação era de R$ 1,1 milhão, e havia outras obrigações já assumidas, de R$ 700 mil, a pagar com o mesmo recurso.',
    perguntaComando:
      `${LIMITE} (1) analise a emissão do empenho depois do serviço; (2) classifique a despesa em 31 de dezembro; e (3) verifique, com cálculo, se houve ofensa ao art. 42 da LRF e indique as providências do controle.`,
    padraoRespostaOficial:
      '1. O art. 60 da Lei nº 4.320/1964 proíbe realizar despesa sem prévio empenho. O empenho reserva a dotação e deve vir antes do serviço. Emiti-lo em dezembro para cobrir fato de novembro não corrige a falha: a despesa já existia sem autorização orçamentária formal. A ordem por mensagem também mostra falta de instrumento e de controle.\n\n2. Despesa empenhada e não paga até 31 de dezembro é inscrita em restos a pagar (art. 36). Como o serviço já havia sido conferido e liquidado, trata-se de restos a pagar processados.\n\n3. O art. 42 da LRF veda, nos dois últimos quadrimestres do mandato, assumir obrigação que não possa ser paga integralmente nele, ou que deixe parcelas para o ano seguinte sem caixa suficiente. Outubro está nesse período. Para medir o caixa, consideram-se os encargos e as despesas já compromissadas até o fim do exercício. A conta é 1.100.000 − 700.000 = R$ 400 mil disponíveis para uma obrigação de R$ 800 mil. Faltam R$ 400 mil, e há ofensa ao artigo.\n\nProvidências: registrar o achado, ouvir o responsável, apurar a conduta e alertar o dirigente. O fornecedor que prestou o serviço de boa-fé deve receber o que for devido, sem prejuízo da responsabilização de quem deu causa. Recomenda-se bloquear no sistema a liquidação de serviço com data anterior ao empenho e acompanhar mensalmente o caixa por fonte no último ano do mandato.',
    criteriosAvaliacao: [
      { criterio: 'Prévio empenho', pesoMaximo: 2, descricao: 'Art. 60 da Lei nº 4.320/1964 e efeito do empenho tardio.' },
      { criterio: 'Restos a pagar', pesoMaximo: 2, descricao: 'Art. 36 e classificação como processados.' },
      { criterio: 'Art. 42 da LRF e providências', pesoMaximo: 4, descricao: 'Período, cálculo da insuficiência de R$ 400 mil, responsabilização e controle.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['O caixa a comparar é o que sobra depois dos compromissos já assumidos.', 'Diferencie: processado foi liquidado; não processado, ainda não.', 'Não conclua que o fornecedor fica sem receber.'],
  },
  {
    id: 'discursiva-stc-geral-transparencia',
    concursoId: 'ma-stc-auditor-geral',
    titulo: 'Estudo de caso: a esposa do diretor, o pedido negado e a servidora transferida',
    contextoCasoPratico:
      'Uma servidora relatou à ouvidoria, identificando-se, que a empresa da esposa do diretor de compras venceu três pregões do órgão. Uma semana depois, foi transferida sem motivo para outra cidade. Um jornalista pediu cópia dos três contratos. O órgão levou 45 dias para responder e negou tudo, com o argumento de que os documentos têm CPF e endereço de pessoas.',
    perguntaComando:
      `${LIMITE} (1) analise a participação da empresa nos pregões; (2) examine o tratamento dado à servidora; e (3) avalie a resposta ao pedido de informação e proponha medidas de integridade.`,
    padraoRespostaOficial:
      '1. O art. 14, IV, da Lei nº 14.133/2021 impede de disputar a licitação quem tem vínculo com dirigente do órgão ou com agente que atua na licitação ou na fiscalização, ou é seu cônjuge, companheiro ou parente até o terceiro grau. A empresa da esposa do diretor de compras não poderia participar. O caso exige apuração dos três pregões, dos valores pagos e da conduta do diretor, que deveria ter declarado o conflito.\n\n2. A Lei nº 13.608/2018 garante ao informante proteção contra retaliação e a preservação da identidade. Alteração injustificada de função está entre as condutas proibidas (art. 4º-C). A transferência sem motivo, logo após o relato, tem aparência de represália. Cabe pedir a motivação do ato, propor sua revisão e apurar a falta de quem o praticou, considerada grave.\n\n3. A Lei nº 12.527/2011 manda responder de imediato ou em até 20 dias, prorrogáveis por mais 10, com justificativa expressa (art. 11). Os 45 dias passaram do limite. A negativa total também está errada: contrato é informação pública, e a existência de dados pessoais autoriza ocultar CPF e endereço, e não esconder o documento. Quem nega deve informar as razões e a possibilidade de recurso.\n\nMedidas: declaração periódica de vínculos, cruzamento de sócios de fornecedores com servidores e cônjuges antes da homologação, canal de denúncia com acesso restrito à identidade, controle de prazos dos pedidos e publicação dos contratos em transparência ativa.',
    criteriosAvaliacao: [
      { criterio: 'Impedimento da empresa', pesoMaximo: 2.5, descricao: 'Art. 14, IV, da Lei nº 14.133/2021 e apuração.' },
      { criterio: 'Proteção da informante', pesoMaximo: 2.5, descricao: 'Lei nº 13.608/2018, retaliação e medidas.' },
      { criterio: 'Acesso à informação e integridade', pesoMaximo: 3, descricao: 'Prazo, ocultação parcial, recurso e controles preventivos.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['LGPD não é motivo para negar contrato inteiro.', 'O impedimento existe mesmo que o preço tenha sido bom.', 'Proponha controles que o órgão consiga executar.'],
  },
  {
    id: 'discursiva-stc-ti-contas-ativas',
    concursoId: 'ma-stc-auditor-ti',
    titulo: 'Estudo de caso: a conta que todos usam e a folha que mudou de banco',
    contextoCasoPratico:
      'Na auditoria do sistema de folha de pagamento, a equipe descobriu que 30 dos 200 servidores desligados no ano mantinham acesso ativo. Doze contas bancárias de aposentados foram trocadas em uma madrugada, pelo usuário “admin”, cuja senha é conhecida por cinco pessoas. Os registros de atividade ficam por 30 dias no próprio servidor do sistema. Há cópia de segurança diária, mas ninguém nunca testou a restauração.',
    perguntaComando:
      `${LIMITE} (1) aponte as falhas e classifique-as em controles gerais ou de aplicação; (2) descreva os passos imediatos para preservar a prova; e (3) recomende controles que tratem as causas.`,
    padraoRespostaOficial:
      '1. Controles gerais, que valem para todo o ambiente: contas de desligados ativas, conta administrativa compartilhada, registros guardados no mesmo servidor e por prazo curto, e cópia sem teste de restauração. Controle de aplicação, próprio da folha: a troca de conta bancária é aceita sem confirmação de outra pessoa e sem aviso ao titular. A conta compartilhada retira a autoria: o registro mostra “admin”, e não quem agiu.\n\n2. O primeiro passo é impedir a perda dos registros, que somem em 30 dias: suspender a exclusão automática e copiar os dados para ambiente separado, com cálculo de hash e registro de quem coletou, quando e como. Em seguida, bloquear a conta “admin” e as 30 contas, sem apagar nada, guardar registros de rede e de acesso ao prédio daquela madrugada e avisar a área de pagamento para reter os créditos das 12 contas até a confirmação com os aposentados. A análise deve usar cópia, e não o original. Como há dados pessoais envolvidos, avalia-se a comunicação do incidente à autoridade nacional e aos titulares (LGPD, art. 48).\n\n3. Recomendações: integrar o desligamento no RH ao bloqueio automático de acesso; usar contas administrativas individuais, com segundo fator e revisão periódica de permissões; exigir duas pessoas na alteração bancária e notificar o titular no contato antigo; enviar os registros para servidor central protegido contra alteração, por prazo definido em norma; e testar a restauração em datas fixas, com medida do tempo gasto.',
    criteriosAvaliacao: [
      { criterio: 'Falhas e classificação', pesoMaximo: 2.5, descricao: 'Controles gerais e de aplicação separados, com o efeito da conta compartilhada.' },
      { criterio: 'Preservação da prova', pesoMaximo: 3, descricao: 'Registros copiados com hash, cadeia de custódia, bloqueio sem exclusão e proteção dos pagamentos.' },
      { criterio: 'Recomendações sobre as causas', pesoMaximo: 2.5, descricao: 'Automação do bloqueio, contas individuais, dupla aprovação, registros centrais e teste de restauração.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Comece pelo que se perde primeiro: os registros de 30 dias.', 'Bloquear conta é diferente de apagar conta.', 'Não acuse uma das cinco pessoas: o registro não individualiza.'],
  },
  {
    id: 'discursiva-stc-ti-nivel-servico',
    concursoId: 'ma-stc-auditor-ti',
    titulo: 'Estudo de caso: 99,5% no contrato, 8 horas fora do ar',
    contextoCasoPratico:
      'Um órgão paga R$ 500.000,00 por mês pela hospedagem em nuvem de um sistema de atendimento. O contrato exige disponibilidade mensal de 99,5% e prevê desconto de 2% da fatura para cada décimo de ponto percentual abaixo da meta, até 10%. Em um mês de 30 dias, o sistema ficou 8 horas fora do ar. O relatório da própria empresa informou 99,9%, porque excluiu “manutenções necessárias”, e a fatura foi paga integralmente. No mesmo mês, dados de saúde de 40 mil pessoas ficaram expostos, e o órgão só soube pela imprensa.',
    perguntaComando:
      `${LIMITE} (1) calcule a disponibilidade e o valor que deveria ter sido descontado; (2) analise a forma de medição e a fiscalização do contrato; e (3) indique as obrigações do órgão diante da exposição dos dados.`,
    padraoRespostaOficial:
      '1. O mês tem 720 horas. A disponibilidade foi (720 − 8) ÷ 720 = 98,89%. Faltaram 0,61 ponto para a meta, isto é, seis décimos completos. O desconto seria de 6 × 2% = 12%, limitado a 10% pelo contrato. Deveriam ter sido retidos R$ 50.000,00.\n\n2. Quem presta o serviço não pode ser a única fonte da medida. A exclusão de “manutenções necessárias” só valeria se estivesse prevista, com aviso, horário e limite. O fiscal deveria comparar o relatório com monitoramento próprio e com os chamados dos usuários antes do ateste, já que a liquidação confere a prestação efetiva do serviço. Recomenda-se ferramenta de medição independente, fórmula do indicador escrita no contrato, com o que entra e o que sai da conta, relatório mensal com dados brutos e recuperação do valor pago a mais, ouvida a empresa.\n\n3. O órgão é o controlador dos dados, e a empresa, a operadora. Dado de saúde é sensível, e o risco aos titulares é relevante. O art. 48 da LGPD manda comunicar o incidente à autoridade nacional e aos titulares, no prazo fixado por ela, com a natureza dos dados, os afetados, as medidas de proteção, os riscos e o que será feito para reduzir os efeitos. Também é preciso conter o vazamento, guardar os registros, acionar o encarregado e apurar por que a empresa não avisou. O contrato deve prever aviso imediato de incidentes, com penalidade.',
    criteriosAvaliacao: [
      { criterio: 'Cálculo', pesoMaximo: 2.5, descricao: '98,89%, limite de 10% aplicado e R$ 50.000,00.' },
      { criterio: 'Medição e fiscalização', pesoMaximo: 3, descricao: 'Fonte independente, regra do indicador, ateste e recuperação do valor.' },
      { criterio: 'Incidente com dados pessoais', pesoMaximo: 2.5, descricao: 'Papéis, art. 48 da LGPD, contenção e cláusula contratual.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Aplique o teto do desconto e diga que aplicou.', 'O prazo da comunicação é definido pela autoridade nacional. Se não lembrar o número, não invente.', 'Separe a falha de disponibilidade da falha de segurança.'],
  },
  {
    id: 'discursiva-stc-eng-jogo-planilha',
    concursoId: 'ma-stc-auditor-engenharia',
    titulo: 'Estudo de caso: o aditivo que apagou o desconto da escola',
    contextoCasoPratico:
      'Na construção de uma escola, dois serviços foram alterados por aditivo. Concreto estrutural: referência de R$ 500,00 por m³, preço contratado de R$ 650,00, quantidade alterada de 400 para 800 m³. Revestimento: referência de R$ 100,00 por m², preço contratado de R$ 60,00, quantidade alterada de 3.000 para 1.000 m². Considere que o contrato inicial tinha apenas esses dois serviços. O aditivo foi justificado em uma linha: “adequação de projeto”.',
    perguntaComando:
      `${LIMITE} (1) calcule o desconto global antes e depois do aditivo e o valor que deveria ser corrigido; (2) verifique o limite legal das alterações; e (3) proponha encaminhamentos.`,
    padraoRespostaOficial:
      '1. Antes: referência de 400 × 500 + 3.000 × 100 = R$ 500 mil; contrato de 400 × 650 + 3.000 × 60 = R$ 440 mil; desconto de 12%. Depois: referência de 800 × 500 + 1.000 × 100 = R$ 500 mil; contrato de 800 × 650 + 1.000 × 60 = R$ 580 mil, ou 16% acima da referência. O art. 128 da Lei nº 14.133/2021 não admite que a diferença entre contrato e referência diminua em favor do contratado por aditamento que mexe na planilha. Mantidos os 12%, o contrato deveria ser de 500 × 0,88 = R$ 440 mil. O excesso é de R$ 140 mil. É o jogo de planilha: cresce o item caro e encolhe o barato.\n\n2. O art. 125 limita os acréscimos e as supressões a 25% do valor inicial atualizado, e os dois se calculam em separado. Acréscimo: 400 × 650 = R$ 260 mil, ou 59% de R$ 440 mil. Supressão: 2.000 × 60 = R$ 120 mil, ou 27%. Os dois passam do limite. A obra é construção nova, e o limite de 50% vale para reforma.\n\n3. A justificativa de uma linha não explica por que o concreto dobrou. A equipe deve pedir projetos, memória de cálculo e sondagens, conferir as quantidades em campo e verificar se houve falha no projeto básico. Encaminhamentos: suspender o pagamento do excesso, restabelecer o desconto por termo próprio, recuperar o que já foi pago, ouvir a empresa e os responsáveis e apurar quem projetou, fiscalizou e aprovou o aditivo.',
    criteriosAvaliacao: [
      { criterio: 'Descontos e excesso', pesoMaximo: 3.5, descricao: '12% antes, 16% acima depois e R$ 140 mil a corrigir, com o art. 128.' },
      { criterio: 'Limites do art. 125', pesoMaximo: 2.5, descricao: 'Acréscimo e supressão calculados em separado, sem usar o limite de reforma.' },
      { criterio: 'Encaminhamentos', pesoMaximo: 2, descricao: 'Prova técnica, retenção, recuperação e responsabilização.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Calcule sempre os dois totais de referência, o antigo e o novo.', 'Não compense acréscimo com supressão para caber nos 25%.', 'O preço unitário acima da referência já existia no contrato: diga que isso deveria ter sido barrado na licitação.'],
  },
  {
    id: 'discursiva-stc-eng-pavimento',
    concursoId: 'ma-stc-auditor-engenharia',
    titulo: 'Estudo de caso: 10 quilômetros no papel, 8,5 na estrada',
    contextoCasoPratico:
      'O contrato previa pavimentar 10 km de rodovia, com 7 m de largura e 5 cm de revestimento asfáltico, a R$ 1.000,00 por m³ aplicado. Tudo foi medido e pago. Na inspeção, o levantamento por GNSS indicou 8,5 km executados, e os corpos de prova mostraram espessura média de 4 cm. O recebimento definitivo foi assinado há oito meses, sem ensaio. A empresa alega que, depois do recebimento, nada mais pode ser cobrado.',
    perguntaComando:
      `${LIMITE} (1) calcule o volume pago, o executado e o prejuízo; (2) descreva como a equipe deve dar segurança técnica à constatação; e (3) responda à alegação da empresa e indique os responsáveis a ouvir.`,
    padraoRespostaOficial:
      '1. Volume pago: 10.000 × 7 × 0,05 = 3.500 m³. Volume executado: 8.500 × 7 × 0,04 = 2.380 m³. A diferença é de 1.120 m³, ou R$ 1.120.000,00. Há superfaturamento por quantidade não executada e por espessura menor que a contratada.\n\n2. A equipe precisa mostrar que o número é confiável: plano de amostragem dos corpos de prova ao longo dos trechos e das faixas, com locais escolhidos por critério definido; ensaio em laboratório habilitado; coordenadas de início e fim levantadas com equipamento de precisão adequada; largura medida em várias seções; imagens de satélite de antes e depois; registro fotográfico com data e posição; e comparação com o projeto, os boletins de medição e o diário de obra. Convém convidar a empresa e o fiscal a acompanhar a coleta.\n\n3. A alegação não procede. O recebimento não exclui a responsabilidade civil pela solidez e pela segurança da obra (art. 140, § 2º, da Lei nº 14.133/2021), e o contratado responde de forma objetiva pelo prazo mínimo de cinco anos, mesmo após o recebimento definitivo (§ 6º). Além disso, cobrar o que foi pago e não foi feito é ressarcimento de dano, e não discussão de garantia. Devem ser ouvidos a empresa, o responsável técnico, o fiscal que assinou as medições, quem fez o recebimento sem ensaio e quem autorizou os pagamentos, cada um pela própria conduta. Se não houver devolução, cabe propor a tomada de contas especial.',
    criteriosAvaliacao: [
      { criterio: 'Cálculo do prejuízo', pesoMaximo: 3, descricao: '3.500 m³ pagos, 2.380 m³ executados e R$ 1.120.000,00.' },
      { criterio: 'Segurança técnica da prova', pesoMaximo: 2.5, descricao: 'Amostragem, ensaio, GNSS, imagens e confronto com os documentos.' },
      { criterio: 'Recebimento e responsabilização', pesoMaximo: 2.5, descricao: 'Art. 140, §§ 2º e 6º, e individualização das condutas.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Converta centímetro para metro antes de multiplicar.', 'Extensão e espessura menores se combinam. Não some as duas perdas separadas.', 'Diga por que cada pessoa deve ser ouvida.'],
  },
];
