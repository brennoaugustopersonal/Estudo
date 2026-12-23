import type { ProvaDiscursivaCaso } from './discursivas';

type Criterio = ProvaDiscursivaCaso['criteriosAvaliacao'][number];

const TECNICA: Criterio = { criterio: 'Clareza e linguagem técnica', pesoMaximo: 2, descricao: 'Resposta direta, na ordem do comando, com termos corretos e norma-padrão.' };

/** Casos autorais de meio ambiente, defesa agropecuária, socioeducativo e segurança do trabalho. */
export const DISCURSIVAS_AMBIENTAL_SOCIAL: ProvaDiscursivaCaso[] = [
  // ── Meio ambiente (SEMA) ──────────────────────────────────────────────────
  {
    id: 'discursiva-sema-caso-condicionantes',
    concursoId: 'ma-sema-ambiental', para: ['SEMA'],
    titulo: 'Caso prático: a licença existe, o tanque de efluentes não',
    contextoCasoPratico:
      'Uma indústria de alimentos tem Licença de Operação válida. Uma das condicionantes exige tratar o efluente antes do lançamento no rio. Na vistoria, a equipe descobre que o sistema de tratamento nunca foi construído. O estudo entregue no pedido de licença afirmava que ele já estava pronto e trazia fotos de outra unidade. O empreendedor diz que ninguém pode mexer na licença antes do vencimento.',
    perguntaComando:
      'Com base na Lei nº 15.190/2025 e na Lei nº 6.938/1981, responda: (1) a licença pode ser suspensa ou cancelada antes do vencimento? (2) Quem responde pela informação falsa? (3) O empreendedor precisa agir com culpa para ser obrigado a reparar o dano?',
    padraoRespostaOficial:
      '1. Pode. O art. 16 da Lei nº 15.190/2025 autoriza a autoridade licenciadora a suspender ou cancelar a licença, por decisão motivada, quando há omissão relevante ou falsa descrição de informação determinante para a emissão. O prazo de validade não protege licença obtida com dado falso. As condicionantes ainda necessárias continuam exigíveis depois da suspensão.\n\n2. O art. 57 da mesma lei responsabiliza os profissionais que assinam os estudos e o empreendedor pelas informações apresentadas. Os dois se sujeitam a sanções administrativas, civis e penais.\n\n3. Não. O art. 14, § 1º, da Lei nº 6.938/1981 obriga o poluidor a indenizar ou reparar o dano independentemente de culpa. Basta ligar o dano à atividade. A equipe deve registrar o lançamento em relatório com fotos, coordenadas e análise da água, para provar o fato e o nexo.',
    criteriosAvaliacao: [
      { criterio: 'Suspensão ou cancelamento motivado', pesoMaximo: 3, descricao: 'Art. 16 da Lei nº 15.190/2025: falsa descrição de informação determinante e condicionantes mantidas.' },
      { criterio: 'Responsáveis pela informação', pesoMaximo: 2.5, descricao: 'Art. 57: profissionais que assinam o estudo e empreendedor.' },
      { criterio: 'Responsabilidade civil objetiva', pesoMaximo: 2.5, descricao: 'Art. 14, § 1º, da Lei nº 6.938/1981: reparação sem exame de culpa, com nexo causal.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Separe as três esferas: administrativa, civil e penal.', 'Não confunda responsabilidade civil, que dispensa culpa, com a penal, que não dispensa.'],
  },
  {
    id: 'discursiva-sema-caso-nascente',
    concursoId: 'ma-sema-florestal', para: ['SEMA'],
    titulo: 'Caso prático: pasto novo em volta da nascente',
    contextoCasoPratico:
      'Em 2023, o dono de uma fazenda retirou, sem autorização, a vegetação nativa em um raio de 30 metros ao redor de uma nascente perene e plantou capim. Em 2025, vendeu o imóvel. O comprador pediu à SEMA autorização para desmatar outra área, fora da APP. Questionado sobre a nascente, respondeu que não desmatou nada e que 30 metros já bastariam.',
    perguntaComando:
      'Com base no Código Florestal (Lei nº 12.651/2012), responda: (1) qual é a faixa protegida no entorno da nascente? (2) O comprador tem obrigação de recompor? (3) A nova autorização pode ser concedida agora? (4) Que medidas técnicas você proporia para a área?',
    padraoRespostaOficial:
      '1. A Área de Preservação Permanente no entorno de nascente perene tem raio mínimo de 50 metros, em qualquer situação topográfica (art. 4º, IV). Os 30 metros valem para a margem de curso d’água com menos de 10 metros de largura.\n\n2. Tem. A obrigação de recompor a vegetação da APP tem natureza real e passa ao sucessor quando o imóvel é vendido (art. 7º, §§ 1º e 2º). Não importa quem desmatou.\n\n3. Não. Para supressão não autorizada em APP depois de 22 de julho de 2008, a lei proíbe novas autorizações de supressão enquanto a recomposição não for cumprida (art. 7º, § 3º).\n\n4. Isolar a área com cerca, dar acesso alternativo de água ao gado, controlar o capim, conter a erosão e plantar espécies nativas da região ou conduzir a regeneração natural. O plano precisa de metas, prazos, fotos periódicas e indicadores, como cobertura do solo e sobrevivência das mudas. A situação deve ser declarada no Cadastro Ambiental Rural.',
    criteriosAvaliacao: [
      { criterio: 'Faixa da APP', pesoMaximo: 2, descricao: 'Raio mínimo de 50 metros no entorno de nascente perene.' },
      { criterio: 'Obrigação de natureza real', pesoMaximo: 2, descricao: 'Transmissão ao sucessor, mesmo que não tenha desmatado.' },
      { criterio: 'Vedação de nova autorização', pesoMaximo: 2, descricao: 'Art. 7º, § 3º: marco de 22 de julho de 2008.' },
      { criterio: 'Medidas de recuperação', pesoMaximo: 2, descricao: 'Isolamento, controle de invasoras, plantio ou regeneração, metas e monitoramento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Cite o número certo de metros e diga de onde vem a confusão.', 'Proposta técnica sem meta e sem monitoramento vale menos.'],
  },
  {
    id: 'discursiva-sema-caso-mortandade-peixes',
    concursoId: 'ma-sema-ambiental', para: ['SEMA'],
    titulo: 'Caso prático: peixes mortos depois da chuva',
    contextoCasoPratico:
      'Moradores avisam que há peixes mortos em um rio de água doce ainda sem enquadramento. A equipe coleta amostras em dois pontos. Antes do lançamento de um frigorífico: DBO de 3 mg/L e oxigênio dissolvido de 6,5 mg/L. Depois do lançamento: DBO de 14 mg/L e oxigênio dissolvido de 2,8 mg/L. O gerente diz que o rio é de classe 4 porque já está poluído.',
    perguntaComando:
      'Com base na Resolução CONAMA nº 357/2005, responda: (1) que classe deve ser usada como referência? (2) O que os resultados mostram? (3) Que cuidados de coleta garantem o valor da prova? (4) Que providências a equipe deve tomar?',
    padraoRespostaOficial:
      '1. Classe 2. Enquanto não houver enquadramento aprovado, as águas doces são consideradas de classe 2 (art. 42), salvo se as condições atuais forem melhores. Enquadramento é meta de qualidade, e não retrato da poluição.\n\n2. Na classe 2, a DBO não pode passar de 5 mg/L, e o oxigênio dissolvido não pode ser menor que 5 mg/L. Antes do lançamento, o rio atende aos dois limites. Depois dele, descumpre ambos. A carga orgânica alimenta microrganismos que consomem oxigênio, o que explica a morte dos peixes. A diferença entre os dois pontos aponta o lançamento como fonte.\n\n3. Coletar antes e depois do lançamento e no próprio efluente, com frascos adequados, preservação e refrigeração; medir oxigênio, temperatura e pH em campo; identificar cada frasco; registrar coordenadas, data e hora; preencher a cadeia de custódia; e enviar ao laboratório dentro do prazo do ensaio.\n\n4. Vistoriar o tratamento do frigorífico, conferir licença e condicionantes, exigir a interrupção do lançamento irregular, lavrar o auto cabível, avisar usuários de água abaixo do ponto e repetir a coleta para acompanhar a recuperação.',
    criteriosAvaliacao: [
      { criterio: 'Classe de referência', pesoMaximo: 2, descricao: 'Classe 2 na falta de enquadramento; enquadramento como meta.' },
      { criterio: 'Interpretação dos resultados', pesoMaximo: 2.5, descricao: 'Limites de 5 mg/L para DBO e para oxigênio, e comparação entre os pontos.' },
      { criterio: 'Validade da coleta', pesoMaximo: 1.5, descricao: 'Preservação, medições em campo, identificação e cadeia de custódia.' },
      { criterio: 'Providências', pesoMaximo: 2, descricao: 'Vistoria, interrupção do lançamento, autuação, aviso e monitoramento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Compare números com o limite. Dizer só que a água está “ruim” não pontua.', 'Explique o mecanismo: matéria orgânica, consumo de oxigênio, morte dos peixes.'],
  },
  {
    id: 'discursiva-sema-caso-audiencia',
    concursoId: 'ma-sema-geografo', para: ['SEMA'],
    titulo: 'Caso prático: audiência marcada, estudo escondido',
    contextoCasoPratico:
      'Um terminal portuário, sujeito a EIA, pediu Licença Prévia. O EIA e o Rima foram colocados no site 20 dias antes da única audiência pública. No encontro, pescadores disseram que o estudo não citava a comunidade nem comparava outros locais para a obra. O empreendedor ofereceu construir uma escola e pediu que isso substituísse a proteção do manguezal.',
    perguntaComando:
      'Com base na Lei nº 15.190/2025, responda: (1) o prazo de divulgação foi respeitado? (2) Que falhas do estudo aparecem no relato? (3) A escola pode substituir a proteção do manguezal? (4) O que o analista deve recomendar?',
    padraoRespostaOficial:
      '1. Não. O EIA e o Rima devem ficar disponíveis por pelo menos 45 dias antes da audiência (art. 40, § 1º). Com 20 dias, a comunidade não teve tempo de conhecer o projeto, e a audiência precisa ser refeita com o prazo correto.\n\n2. Faltam a análise de alternativas de localização, que inclui a hipótese de não realizar a obra, e o diagnóstico do meio socioeconômico, já que a comunidade de pescadores ficou de fora. Sem isso, a avaliação dos impactos está incompleta.\n\n3. Não. O art. 14 impõe uma ordem: primeiro prevenir, depois mitigar e só compensar o que não puder ser evitado nem reduzido. Além disso, a condicionante precisa ter relação com o impacto do empreendimento. A escola pode ser uma ação social, mas não protege o manguezal.\n\n4. Recomendar a complementação do estudo, com alternativas e levantamento das comunidades; nova divulgação por 45 dias; nova audiência em local e linguagem acessíveis; e nenhuma decisão sobre a Licença Prévia antes disso. O parecer deve ser motivado e responder às manifestações recebidas.',
    criteriosAvaliacao: [
      { criterio: 'Prazo e participação', pesoMaximo: 2, descricao: 'Mínimo de 45 dias antes da audiência e consequência do descumprimento.' },
      { criterio: 'Falhas do estudo', pesoMaximo: 2, descricao: 'Alternativas de localização e meio socioeconômico.' },
      { criterio: 'Hierarquia das medidas', pesoMaximo: 2, descricao: 'Prevenir, mitigar e compensar, com nexo entre condicionante e impacto.' },
      { criterio: 'Recomendação técnica', pesoMaximo: 2, descricao: 'Complementação, nova divulgação, nova audiência e decisão motivada.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Diga o prazo legal e quanto faltou.', 'Não trate a audiência como formalidade: explique para que ela serve.'],
  },
  // ── Defesa agropecuária (AGED) ────────────────────────────────────────────
  {
    id: 'discursiva-aged-caso-barreira',
    concursoId: 'ma-aged-veterinario', para: ['AGED'],
    titulo: 'Caso prático: 40 na guia, 47 no caminhão',
    contextoCasoPratico:
      'Em uma barreira volante, a equipe para um caminhão com bovinos. A Guia de Trânsito Animal está dentro da validade e registra 40 animais para engorda. A contagem mostra 47. Três deles salivam muito e mancam. O motorista apresenta a nota fiscal de 47 cabeças e pede liberação porque “bicho mancou na viagem”.',
    perguntaComando:
      'Responda: (1) a nota fiscal resolve a diferença de quantidade? (2) Que suspeita os sinais levantam e o que a equipe deve fazer com a carga? (3) Por que o país mantém essa vigilância se não vacina mais contra a febre aftosa? (4) Como investigar a origem?',
    padraoRespostaOficial:
      '1. Não. A guia é o documento sanitário que acompanha os animais, e a nota fiscal é documento tributário. Uma não substitui a outra. Sete animais viajam sem comprovação de origem e de condição sanitária.\n\n2. Salivação e manqueira em bovinos levantam suspeita de doença vesicular, como a febre aftosa. Suspeita exige notificação imediata ao serviço oficial. A carga não segue viagem: a equipe isola os animais e o veículo, impede contato com outros rebanhos, aciona o veterinário oficial para exame clínico e coleta e controla a saída de pessoas e equipamentos com limpeza e desinfecção.\n\n3. Sem vacina, o rebanho não tem imunidade, e um foco se espalha depressa. A proteção depende de achar o caso cedo. Por isso a vigilância, o cadastro e o controle de trânsito ficaram mais importantes depois de maio de 2024.\n\n4. Conferir marcas ou brincos, consultar o saldo da propriedade de origem, ouvir o motorista, visitar a fazenda, listar os contatos dos últimos dias e rastrear os lotes que saíram dela. A irregularidade documental é autuada em separado.',
    criteriosAvaliacao: [
      { criterio: 'Função da guia', pesoMaximo: 2, descricao: 'Guia sanitária e nota fiscal têm finalidades diferentes.' },
      { criterio: 'Suspeita e contenção', pesoMaximo: 2.5, descricao: 'Doença vesicular, notificação imediata, isolamento, exame e desinfecção.' },
      { criterio: 'Zona livre sem vacinação', pesoMaximo: 1.5, descricao: 'Rebanho sem imunidade e detecção precoce.' },
      { criterio: 'Investigação da origem', pesoMaximo: 2, descricao: 'Identificação, saldo da propriedade, contatos e rastreamento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Suspeita já obriga a notificar: não espere o laudo.', 'Trate a infração documental e a emergência sanitária em partes separadas.'],
  },
  {
    id: 'discursiva-aged-caso-agrotoxico-garrafa',
    concursoId: 'ma-aged-agronomo', para: ['AGED'],
    titulo: 'Caso prático: veneno em garrafa de refrigerante',
    contextoCasoPratico:
      'Na fiscalização de uma revenda, a equipe encontra herbicida transferido para garrafas de refrigerante, sem rótulo, vendido “por litro” a pequenos produtores. O balconista não pede receita agronômica. Nos fundos, há embalagens vazias amontoadas ao lado da ração, e o dono diz que não aceita devolução porque “cada um cuida do seu lixo”.',
    perguntaComando:
      'Com base na Lei nº 14.785/2023, responda: (1) que irregularidades há na venda? (2) Quem pode fracionar o produto? (3) Como deve funcionar a devolução das embalagens? (4) Que medidas a equipe deve adotar, inclusive educativas?',
    padraoRespostaOficial:
      '1. A venda ao usuário exige receita agronômica emitida por profissional habilitado, salvo exceções do regulamento (art. 39). O produto também circula sem o rótulo e a bula obrigatórios (art. 43), em recipiente de alimento, o que pode causar intoxicação. O armazenamento junto da ração contamina o alimento dos animais.\n\n2. Só a empresa produtora ou estabelecimento autorizado, sob responsabilidade dela e em local previamente aprovado pelos órgãos competentes (art. 41, § 1º). A revenda não pode fazer isso no balcão.\n\n3. O usuário devolve embalagens vazias, tampas e sobras ao estabelecimento onde comprou, em até 1 ano, conforme a bula (art. 41, § 2º). A revenda não pode recusar: ela integra a cadeia de recolhimento até a destinação final adequada.\n\n4. Apreender e interditar o produto irregular, documentar com fotos e termo, lavrar o auto, exigir a retirada segura das embalagens e a separação do depósito, avisar a vigilância em saúde e comunicar a autoridade policial, já que a lei prevê crimes para produtos e embalagens em desacordo. Depois, orientar os compradores a não reutilizar as garrafas e explicar a tríplice lavagem e a devolução.',
    criteriosAvaliacao: [
      { criterio: 'Irregularidades na venda', pesoMaximo: 2.5, descricao: 'Receita agronômica, rótulo e bula, recipiente de alimento e depósito.' },
      { criterio: 'Fracionamento', pesoMaximo: 1.5, descricao: 'Produtora ou estabelecimento autorizado sob responsabilidade dela.' },
      { criterio: 'Devolução de embalagens', pesoMaximo: 2, descricao: 'Local da compra, prazo de até 1 ano e papel da revenda.' },
      { criterio: 'Medidas de fiscalização e educação', pesoMaximo: 2, descricao: 'Apreensão, auto, comunicação e orientação ao produtor.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Use a Lei nº 14.785/2023: a antiga Lei nº 7.802/1989 foi revogada.', 'Mostre o risco à saúde, e não só a falta do documento.'],
  },
  {
    id: 'discursiva-aged-caso-brucelose-queijo',
    concursoId: 'ma-aged-veterinario', para: ['AGED'],
    titulo: 'Caso prático: vaca positiva e queijo na feira',
    contextoCasoPratico:
      'Uma pequena propriedade vende queijo de leite cru na feira, sem registro em serviço de inspeção. Duas vacas abortaram no fim da gestação. O exame confirma brucelose em uma delas, que continua em ordenha. O produtor pergunta se basta vacinar todo o rebanho, inclusive o touro, e continuar a produção.',
    perguntaComando:
      'Responda: (1) o que deve ser feito com a vaca positiva e com o leite dela? (2) A proposta de vacinação do produtor está correta? (3) Que risco há para a família e para o consumidor? (4) Como o fiscal pode conduzir a situação sem apenas punir?',
    padraoRespostaOficial:
      '1. A vaca deve ser marcada no lado direito da cara, isolada, retirada da produção de leite e destinada ao abate sanitário em até 30 dias, em estabelecimento com inspeção oficial. O leite dela não pode ser consumido nem virar queijo. O restante do rebanho precisa ser testado.\n\n2. Não. A vacinação obrigatória é de bezerras de 3 a 8 meses. Macho não é vacinado. A vacina também não cura animal infectado e só pode ser aplicada sob responsabilidade de veterinário cadastrado, porque pode infectar pessoas.\n\n3. A brucelose é zoonose. Passa a pessoas pelo leite cru, pelo queijo feito com ele e pelo contato com restos de aborto e parto. A família deve procurar o serviço de saúde, usar luvas e dar destino seguro à placenta e ao feto. O fiscal avisa a vigilância em saúde.\n\n4. Recolher o produto irregular e explicar o motivo, dar prazo para o saneamento do rebanho, orientar sobre pasteurização e sobre os caminhos de regularização em serviço de inspeção municipal, estadual ou consórcio, e aproximar a família da assistência técnica. Orientar não elimina o auto de infração, mas torna possível voltar a produzir com segurança.',
    criteriosAvaliacao: [
      { criterio: 'Destino do animal e do leite', pesoMaximo: 2.5, descricao: 'Marca à direita, isolamento, saída da ordenha e abate em até 30 dias.' },
      { criterio: 'Regra da vacinação', pesoMaximo: 2, descricao: 'Bezerras de 3 a 8 meses, nunca machos, com veterinário cadastrado.' },
      { criterio: 'Zoonose', pesoMaximo: 1.5, descricao: 'Vias de transmissão, proteção da família e aviso à saúde.' },
      { criterio: 'Educação e regularização', pesoMaximo: 2, descricao: 'Saneamento, pasteurização, serviço de inspeção e assistência técnica.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Marca à esquerda indica vacinada; à direita, positiva.', 'Evite resposta só punitiva: educação sanitária também é função do cargo.'],
  },
  // ── Socioeducativo (FASE) ─────────────────────────────────────────────────
  {
    id: 'discursiva-fase-caso-isolamento',
    concursoId: 'ma-fase-direito', para: ['FASE'],
    titulo: 'Caso prático: sete dias de isolamento por xingar o agente',
    contextoCasoPratico:
      'Em uma unidade de internação, um adolescente xingou um agente. O plantonista, com a ajuda de outro interno escolhido como “representante”, decidiu na hora por sete dias de isolamento e suspendeu a visita da mãe. Não houve registro, e o jovem não foi ouvido. O defensor soube do fato no quinto dia, pela mãe.',
    perguntaComando:
      'Com base no ECA e na Lei nº 12.594/2012 (SINASE), responda: (1) o isolamento podia ser aplicado nesse caso? (2) Que falhas houve no procedimento disciplinar? (3) A direção podia suspender a visita? (4) Que providências a equipe deve tomar?',
    padraoRespostaOficial:
      '1. Não. O isolamento como sanção é vedado. A exceção é quando ele for imprescindível para a segurança de outros internos ou do próprio adolescente, com comunicação ao defensor, ao Ministério Público e à autoridade judiciária em até 24 horas (art. 48, § 2º, do SINASE). Xingamento não traz esse risco, e ninguém foi comunicado.\n\n2. Não houve processo disciplinar formal, ampla defesa, contraditório nem audiência do socioeducando. A apuração cabe a comissão de no mínimo três integrantes, um deles da equipe técnica (art. 71). Socioeducando não pode apurar falta nem aplicar sanção (art. 73).\n\n3. Não. A visita é direito do adolescente, ao menos uma vez por semana, e só a autoridade judiciária pode suspendê-la, por motivo sério e fundado (art. 124, VII e § 2º, do ECA).\n\n4. Encerrar o isolamento, garantir atendimento de saúde e contato com a família e o defensor, registrar o fato, comunicar as autoridades, abrir apuração regular da falta e da conduta do plantonista e orientar a equipe. Defensor, Ministério Público, adolescente ou responsável podem pedir revisão judicial da sanção (art. 48).',
    criteriosAvaliacao: [
      { criterio: 'Vedação do isolamento', pesoMaximo: 2, descricao: 'Regra, exceção por segurança e comunicação em até 24 horas.' },
      { criterio: 'Falhas do procedimento', pesoMaximo: 2.5, descricao: 'Processo formal, defesa, oitiva, comissão de três e proibição de interno apurar.' },
      { criterio: 'Direito à visita', pesoMaximo: 1.5, descricao: 'Suspensão só pela autoridade judiciária.' },
      { criterio: 'Providências', pesoMaximo: 2, descricao: 'Cessar a violação, registrar, comunicar, apurar e capacitar.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Uma falha por frase, com o dispositivo ao lado, facilita a correção.', 'Não defenda a impunidade: a falta deve ser apurada, mas do modo certo.'],
  },
  {
    id: 'discursiva-fase-caso-pia',
    concursoId: 'ma-fase-psicologia', para: ['FASE'],
    titulo: 'Caso prático: o plano que nunca foi escrito',
    contextoCasoPratico:
      'Um adolescente está internado há cinco meses e ainda não tem Plano Individual de Atendimento. A reavaliação da medida se aproxima. O relatório em elaboração diz apenas: “Ato grave. Recomenda-se manter a internação.” Nele, não há palavra do jovem nem da família, embora ele tenha voltado a estudar e participe de oficina de marcenaria.',
    perguntaComando:
      'Com base na Lei nº 12.594/2012, responda: (1) qual era o prazo do plano? (2) O que ele deve conter? (3) O fundamento do relatório é suficiente para manter a medida? (4) Como a equipe deve refazer o trabalho antes da reavaliação?',
    padraoRespostaOficial:
      '1. Até 45 dias do ingresso no programa, nos casos de internação e semiliberdade (art. 55, parágrafo único). No meio aberto, o prazo é de 15 dias (art. 56).\n\n2. No mínimo: resultados da avaliação interdisciplinar, objetivos declarados pelo adolescente, atividades de integração social ou capacitação, integração e apoio à família, formas de participação dela e medidas de atenção à saúde (art. 54). Na internação, entram também o programa mais adequado, as atividades internas e externas e as metas para as externas (art. 55).\n\n3. Não. A gravidade do ato, os antecedentes e o tempo da medida não justificam, sozinhos, negar a substituição por outra menos grave (art. 42, § 2º). A reavaliação ocorre no máximo a cada 6 meses e é instruída com relatório sobre a evolução do plano.\n\n4. Ouvir o adolescente e a família, reunir psicologia, serviço social, educação, saúde e segurança, elaborar o plano com metas simples e verificáveis e relatar fatos: matrícula, frequência, produção na oficina, vínculos e dificuldades. O relatório deve dizer que o plano atrasou e por quê. A conclusão precisa sair dessa análise, com proposta de rede de apoio fora da unidade.',
    criteriosAvaliacao: [
      { criterio: 'Prazo', pesoMaximo: 1.5, descricao: '45 dias na internação e na semiliberdade; 15 dias no meio aberto.' },
      { criterio: 'Conteúdo do plano', pesoMaximo: 2.5, descricao: 'Elementos dos arts. 54 e 55, com voz do adolescente e da família.' },
      { criterio: 'Fundamento da reavaliação', pesoMaximo: 2, descricao: 'Art. 42, § 2º: gravidade isolada não basta.' },
      { criterio: 'Refazer o trabalho', pesoMaximo: 2, descricao: 'Equipe interdisciplinar, metas verificáveis e relato de evolução.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Use os fatos do enunciado: escola e marcenaria mostram evolução.', 'O plano é feito com o adolescente, e não sobre ele.'],
  },
  {
    id: 'discursiva-fase-caso-lesao',
    concursoId: 'ma-fase-enfermagem', para: ['FASE'],
    titulo: 'Caso prático: “caí no banheiro”',
    contextoCasoPratico:
      'No atendimento de saúde, um adolescente internado mostra hematomas em linhas paralelas nas costas. Diz que caiu no banheiro, olha para a porta e pede que ninguém seja chamado. O agente que o acompanha quer permanecer na sala e sugere registrar “queda da própria altura”. À noite, o jovem conta a uma psicóloga que não consegue dormir e pensa em “sumir”.',
    perguntaComando:
      'Responda: (1) como conduzir o atendimento e o registro? (2) A equipe deve comunicar a suspeita? A quem? (3) O sigilo profissional impede a comunicação? (4) Que cuidados exige a fala sobre “sumir”?',
    padraoRespostaOficial:
      '1. Atender em ambiente reservado, sem o agente ao alcance da conversa, com escuta calma e sem perguntas que induzam a resposta. Examinar, tratar e descrever as lesões com precisão: local, forma, cor, tamanho e relato entre aspas. O registro não deve afirmar a causa que não foi comprovada, nem repetir versão sugerida por terceiros. Encaminhar ao exame pericial pela via competente.\n\n2. Deve. O ECA manda comunicar ao Conselho Tutelar a suspeita ou a confirmação de castigo físico, tratamento cruel e maus-tratos, sem prejuízo de outras providências (art. 13). Aqui cabe avisar também o Ministério Público, o juízo da execução e o defensor, porque o possível autor é agente público. A lei proíbe castigo físico por executores de medida socioeducativa (art. 18-A).\n\n3. Não. O sigilo protege o adolescente, e não quem o agride. Comunica-se o necessário, a quem precisa saber, e o jovem é informado do que será feito. A omissão pode gerar sanção.\n\n4. Perguntar de modo direto e acolhedor sobre ideias de morte, plano e meios. Não deixar o jovem só, retirar objetos perigosos, acionar avaliação em saúde mental na rede, avisar a família e afastar o risco de novo contato com o suspeito. O isolamento piora o quadro. As medidas entram no Plano Individual de Atendimento.',
    criteriosAvaliacao: [
      { criterio: 'Atendimento e registro', pesoMaximo: 2.5, descricao: 'Privacidade, escuta sem indução, descrição objetiva e perícia.' },
      { criterio: 'Comunicação obrigatória', pesoMaximo: 2, descricao: 'Art. 13 do ECA: basta a suspeita; órgãos competentes.' },
      { criterio: 'Limite do sigilo', pesoMaximo: 1.5, descricao: 'Informação necessária, com transparência para o adolescente.' },
      { criterio: 'Risco de suicídio', pesoMaximo: 2, descricao: 'Pergunta direta, vigilância, proteção, rede de saúde mental e nenhum isolamento.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Escreva “lesões compatíveis com o relato” só se houver base para isso. Descreva antes de concluir.', 'Perguntar sobre suicídio não coloca a ideia na cabeça de ninguém: é cuidado.'],
  },
  {
    id: 'discursiva-fase-caso-escola',
    concursoId: 'ma-fase-pedagogia', para: ['FASE'],
    titulo: 'Caso prático: “volte no ano que vem”',
    contextoCasoPratico:
      'Em agosto, a unidade pede a matrícula de cinco adolescentes na rede pública. A escola responde que o ano letivo já começou e que eles devem voltar em fevereiro. Um deles tem 16 anos e não terminou os anos iniciais. Outro tem deficiência intelectual. Enquanto isso, a unidade ocupa as manhãs com filmes, sem planejamento nem registro.',
    perguntaComando:
      'Responda, com base no ECA e na Lei nº 12.594/2012: (1) a recusa de matrícula é válida? (2) As sessões de filme cumprem a obrigação da unidade? (3) Como planejar o ensino para os dois adolescentes citados? (4) Que articulação a equipe deve fazer?',
    padraoRespostaOficial:
      '1. Não. O SINASE prevê a inserção de adolescentes em medida socioeducativa na rede pública em qualquer fase do período letivo, conforme a faixa etária e o nível de instrução (art. 82). A educação é direito que a medida não retira.\n\n2. Não. Durante a internação, inclusive a provisória, as atividades pedagógicas são obrigatórias (art. 123, parágrafo único, do ECA), e o jovem tem direito a escolarização e profissionalização (art. 124, XI). Filme pode ser recurso de aula, desde que tenha objetivo, mediação e registro.\n\n3. Começar por avaliação diagnóstica. Para o jovem de 16 anos em defasagem, a educação de jovens e adultos exige idade mínima de 15 anos para o ensino fundamental e permite tempos mais flexíveis, com alfabetização ligada a temas da vida dele. Para o jovem com deficiência, adaptar materiais, dividir tarefas, ampliar o tempo e garantir atendimento educacional especializado, sem separá-lo da turma e sem exigir laudo como condição.\n\n4. Acionar a secretaria de educação para efetivar as matrículas, o conselho dos direitos e, se a recusa persistir, o Ministério Público. Combinar com a escola o envio de histórico, a certificação e a continuidade depois do desligamento. Incluir as metas no Plano Individual de Atendimento e preservar o sigilo sobre a medida no histórico escolar.',
    criteriosAvaliacao: [
      { criterio: 'Matrícula a qualquer tempo', pesoMaximo: 2, descricao: 'Art. 82 do SINASE e educação como direito preservado.' },
      { criterio: 'Obrigação pedagógica', pesoMaximo: 2, descricao: 'Arts. 123 e 124 do ECA; intencionalidade do uso de filmes.' },
      { criterio: 'Planejamento para os dois casos', pesoMaximo: 2, descricao: 'Diagnóstico, jovens e adultos, apoio à deficiência e avaliação.' },
      { criterio: 'Articulação da rede', pesoMaximo: 2, descricao: 'Secretaria, conselho, Ministério Público, escola e continuidade.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Mostre como faria, com passos. A banca desconta resposta só com princípios.', 'O histórico escolar não deve revelar a medida.'],
  },
  {
    id: 'discursiva-fase-caso-oficina',
    concursoId: 'ma-fase-administracao', para: ['FASE'],
    titulo: 'Caso prático: oficina cheia no papel, vazia na prática',
    contextoCasoPratico:
      'A unidade tem uma oficina de horta e outra de panificação. O relatório anual informa “120 adolescentes atendidos”. Na conferência, aparecem 38 nomes, alguns repetidos todo mês. Não há lista de presença, nota de entrega de insumos nem avaliação dos jovens. A direção pede dobrar a verba porque “a meta foi superada”.',
    perguntaComando:
      'Responda: (1) o que há de errado no indicador usado? (2) Que indicadores ajudariam a decidir sobre a verba? (3) Que controles de materiais e de presença você implantaria? (4) Como ligar as oficinas ao objetivo da medida socioeducativa?',
    padraoRespostaOficial:
      '1. O número soma atendimentos e os apresenta como pessoas. Quem foi 12 vezes contou como 12 adolescentes. Além disso, mede volume, e não resultado. Sem lista de presença, nem o volume pode ser comprovado.\n\n2. Pessoas diferentes atendidas; frequência média; conclusão da oficina; custo por concluinte; certificados emitidos; continuidade dos estudos ou inserção em aprendizagem após a medida; satisfação dos jovens. Cada indicador precisa de fórmula, fonte, responsável e periodicidade.\n\n3. Lista de presença por encontro, assinada e conferida com o cadastro; requisição de insumos ligada à turma; entrada e saída em ficha de estoque; inventário periódico; e separação de funções, para que quem compra não seja quem recebe e registra. A verba só deve ser discutida depois da correção dos dados.\n\n4. A oficina deve constar do Plano Individual de Atendimento, com objetivo escolhido junto com o adolescente (arts. 54 e 55 do SINASE). Precisa de conteúdo de formação, normas de segurança, certificação e relação com a escolarização. Trabalho produtivo sem aprendizagem não cumpre essa finalidade, e o trabalho forçado é proibido (art. 112, § 2º, do ECA).',
    criteriosAvaliacao: [
      { criterio: 'Falha do indicador', pesoMaximo: 2, descricao: 'Atendimentos contados como pessoas, sem prova e sem resultado.' },
      { criterio: 'Indicadores úteis', pesoMaximo: 2, descricao: 'Cobertura, frequência, conclusão, custo e efeito, com fonte e responsável.' },
      { criterio: 'Controles', pesoMaximo: 2, descricao: 'Presença, requisição, estoque, inventário e separação de funções.' },
      { criterio: 'Finalidade socioeducativa', pesoMaximo: 2, descricao: 'Plano individual, aprendizagem, certificação e proibição de trabalho forçado.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Aponte o erro com um exemplo numérico simples.', 'Feche ligando gestão e direito do adolescente: o caso pede os dois.'],
  },
  // ── Segurança do trabalho (técnicos da SEAD) ──────────────────────────────
  {
    id: 'discursiva-sst-caso-telhado',
    concursoId: 'ma-sead-seguranca-trabalho', para: ['SST'],
    titulo: 'Caso prático: “é rapidinho, sobe sem cinto”',
    contextoCasoPratico:
      'Um empregado de uma empresa contratada foi trocar telhas a 5 metros de altura. Não havia análise de risco, treinamento nem ponto de ancoragem. O encarregado disse que era serviço de dez minutos. Uma telha quebrou, e o empregado caiu e fraturou a perna na sexta-feira. Na quarta-feira seguinte, a empresa ainda não havia comunicado o acidente.',
    perguntaComando:
      'Responda: (1) a NR-35 se aplica ao caso? (2) Que medidas deveriam vir antes da subida? (3) O empregado podia se recusar a subir? (4) O prazo da Comunicação de Acidente de Trabalho foi cumprido? Quem mais pode emiti-la?',
    padraoRespostaOficial:
      '1. Sim. A norma se aplica a toda atividade com diferença de nível acima de 2 metros, onde haja risco de queda. A curta duração não afasta a regra.\n\n2. Avaliação prévia do local, análise de risco e, quando aplicável, permissão de trabalho. Primeiro se tenta evitar o trabalho em altura; depois, eliminar o risco de queda com proteção coletiva, como guarda-corpo e passarela sobre telhas frágeis; por fim, reduzir a queda com sistema individual, cinturão, talabarte e ancoragem. O trabalhador precisa estar capacitado, com treinamento inicial de no mínimo 8 horas, ter aptidão no exame ocupacional e estar autorizado. Deve haver plano de resgate.\n\n3. Podia. A NR-1 permite interromper a atividade diante de risco grave e iminente, com aviso imediato ao superior. O empregador não pode exigir o retorno enquanto não adotar as medidas de correção.\n\n4. Não. A comunicação deve ser feita até o primeiro dia útil seguinte ao acidente e, em caso de morte, de imediato (art. 22 da Lei nº 8.213/1991). Na falta da empresa, podem emitir o próprio acidentado, os dependentes, o sindicato, o médico que o atendeu ou qualquer autoridade pública. Isso não livra a empresa da multa.',
    criteriosAvaliacao: [
      { criterio: 'Aplicação da NR-35', pesoMaximo: 1.5, descricao: 'Acima de 2 metros, com risco de queda, sem exceção por duração.' },
      { criterio: 'Medidas prévias', pesoMaximo: 3, descricao: 'Análise de risco, proteção coletiva antes da individual, capacitação, ancoragem e resgate.' },
      { criterio: 'Direito de interromper', pesoMaximo: 1.5, descricao: 'Risco grave e iminente e aviso ao superior.' },
      { criterio: 'Comunicação do acidente', pesoMaximo: 2, descricao: 'Primeiro dia útil seguinte, morte de imediato e outros legitimados.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Coloque a proteção coletiva antes do cinto: a ordem vale ponto.', 'Conte o prazo em dias úteis usando os dias do enunciado.'],
  },
  {
    id: 'discursiva-sst-caso-ruido',
    concursoId: 'ma-sead-seguranca-trabalho', para: ['SST'],
    titulo: 'Caso prático: protetor auricular para todos, solução para ninguém',
    contextoCasoPratico:
      'Em uma oficina gráfica, a medição de ruído aponta 92 dB(A) durante 8 horas de jornada. A chefia comprou protetores auriculares e considerou o problema resolvido. Dois empregados relatam zumbido, um usa o protetor pendurado no pescoço, e ninguém recebeu orientação. O serviço de saúde não comparou os exames auditivos do ano anterior.',
    perguntaComando:
      'Responda: (1) o nível medido respeita o limite para 8 horas? (2) Por que entregar o protetor não basta? (3) Que medidas você proporia, em ordem de prioridade? (4) O que o serviço de saúde deve fazer com os relatos e os exames?',
    padraoRespostaOficial:
      '1. Não. Para 8 horas de exposição diária, o limite da NR-15 para ruído contínuo ou intermitente é de 85 dB(A). A 92 dB(A), o tempo permitido é de 3 horas.\n\n2. O equipamento individual é a última barreira. Só funciona se for adequado ao ruído, ajustado, usado todo o tempo e substituído quando necessário. A NR-1 manda priorizar a proteção coletiva e exige informar os trabalhadores sobre as medidas e seus limites.\n\n3. Eliminar ou reduzir na fonte: manutenção, troca de peças ou máquina menos ruidosa. Depois, proteção coletiva: enclausurar o equipamento, instalar barreiras e absorção acústica. Em seguida, medidas administrativas: rodízio, pausas e redução do tempo de exposição. Por último, o protetor, com treinamento e supervisão. O risco e as ações entram no inventário e no plano de ação do Programa de Gerenciamento de Riscos, com prazo e responsável.\n\n4. Ouvir os trabalhadores, repetir a audiometria, comparar com o exame de referência e avaliar a relação com o trabalho. Confirmada a perda induzida por ruído, afastar da exposição quando indicado, emitir a comunicação de acidente e devolver a informação à equipe de segurança, para corrigir a fonte.',
    criteriosAvaliacao: [
      { criterio: 'Limite de tolerância', pesoMaximo: 2, descricao: '85 dB(A) para 8 horas; 92 dB(A) por até 3 horas.' },
      { criterio: 'Limite do equipamento individual', pesoMaximo: 1.5, descricao: 'Última barreira, com ajuste, uso e orientação.' },
      { criterio: 'Ordem das medidas', pesoMaximo: 2.5, descricao: 'Fonte, proteção coletiva, administrativa e individual, com plano de ação.' },
      { criterio: 'Vigilância da saúde', pesoMaximo: 2, descricao: 'Audiometria comparada, nexo, comunicação e retorno à prevenção.' },
      TECNICA,
    ],
    dicasRedacaoBanca: ['Escreva as medidas já na ordem de prioridade.', 'Zumbido é sinal de alerta: não espere a perda aparecer no exame.'],
  },
];
