/**
 * Motor pedagógico de análise de Crase segundo o método oficial de 6 etapas:
 * 1. Termo regente exige preposição 'a'?
 * 2. Termo regido admite artigo feminino 'a(s)' ou é pronome demonstrativo (aquele/aquela/aquilo)?
 * 3. A construção admite a fusão?
 * 4. Existe alguma proibição expressa?
 * 5. Trata-se de caso facultativo?
 * 6. O teste de substituição pelo masculino ('ao') confirma a ocorrência?
 */

export interface ContextoAnaliseCrase {
  termoRegente: string;
  exigePreposicaoA: boolean;
  termoRegido: string;
  categoriaTermoRegido:
    | 'substantivo_feminino'
    | 'substantivo_masculino'
    | 'verbo'
    | 'pronome_pessoal'
    | 'pronome_indefinido'
    | 'pronome_demonstrativo_aquele'
    | 'pronome_possessivo_feminino_singular'
    | 'nome_proprio_feminino_familiar'
    | 'locucao_adverbial_feminina'
    | 'expressao_horas'
    | 'palavras_repetidas'
    | 'apos_preposicao_ate'
    | 'a_moda_de';
  substituicaoMasculino?: {
    termoMasculino: string;
    resultadoSubstituicao: 'ao' | 'o' | 'a' | 'para o';
  };
}

export interface ResultadoAnaliseCrase {
  classificacao: 'OBRIGATORIA' | 'PROIBIDA' | 'FACULTATIVA';
  justificativaGramatical: string;
  regraAplicada: string;
  pegadinhaBancaComum: string;
  testeSubstituicaoValido: boolean;
  explicacaoTeste: string;
}

export function analisarOcorrenciaCrase(ctx: ContextoAnaliseCrase): ResultadoAnaliseCrase {
  // 1. Locução adverbial feminina ou à moda de (sempre obrigatória)
  if (ctx.categoriaTermoRegido === 'locucao_adverbial_feminina') {
    return {
      classificacao: 'OBRIGATORIA',
      justificativaGramatical: 'Trata-se de locução adverbial, prepositiva ou conjuntiva formada por palavra feminina (ex: à noite, às pressas, à medida que).',
      regraAplicada: 'Locuções femininas têm acento grave obrigatório por convenção gramatical para evitar ambiguidade sintática.',
      pegadinhaBancaComum: 'Bancas como CEBRASPE e FSADU tentam confundir locuções adverbiais de instrumento com as de tempo/modo, sugerindo erradamente a omissão.',
      testeSubstituicaoValido: false,
      explicacaoTeste: 'Em locuções adverbiais cristalizadas, o teste de substituição não se aplica da mesma forma que nas regências nominais e verbais.',
    };
  }

  if (ctx.categoriaTermoRegido === 'expressao_horas') {
    return {
      classificacao: 'OBRIGATORIA',
      justificativaGramatical: 'Indicação de horas exatas e determinadas (ex: às 8h, às 14h30).',
      regraAplicada: 'Crase obrigatória antes de numerais que indicam horas determinadas.',
      pegadinhaBancaComum: 'Atenção quando houver preposições anteriores como "para", "desde", "entre" ou "até". Ex: "A reunião estava marcada desde as 8h" (sem crase, pois já há a preposição "desde").',
      testeSubstituicaoValido: true,
      explicacaoTeste: 'Compare: "Chegou às 14h" vs "Chegou ao meio-dia" (virou "ao", logo há crase).',
    };
  }

  if (ctx.categoriaTermoRegido === 'a_moda_de') {
    return {
      classificacao: 'OBRIGATORIA',
      justificativaGramatical: 'Expressão elíptica "à moda de" ou "à maneira de", mesmo antes de palavra masculina (ex: bife à milanesa, gol à Pelé).',
      regraAplicada: 'A preposição funde-se com o artigo feminino que acompanha a palavra subentendida "moda".',
      pegadinhaBancaComum: 'Afirmar que a frase "Escreveu à Machado de Assis" está errada por ter nome masculino, ignorando a elipse de "à maneira de".',
      testeSubstituicaoValido: false,
      explicacaoTeste: 'A palavra feminina "moda" está implícita na regência.',
    };
  }

  // 2. Casos proibidos
  if (!ctx.exigePreposicaoA && ctx.categoriaTermoRegido !== 'pronome_demonstrativo_aquele') {
    return {
      classificacao: 'PROIBIDA',
      justificativaGramatical: 'O termo regente não exige a preposição "a" (verbo transitivo direto ou sujeito da oração).',
      regraAplicada: 'Sem a preposição "a", há apenas o artigo feminino, sendo vedado o uso do acento grave.',
      pegadinhaBancaComum: 'Verbos que parecem exigir preposição na fala coloquial mas são transitivos diretos (ex: namorar a vizinha, visar o documento).',
      testeSubstituicaoValido: true,
      explicacaoTeste: 'Substituindo pelo masculino, obtém-se "o" (ex: "Vi a mulher" -> "Vi o homem", e não "ao homem").',
    };
  }

  if (ctx.categoriaTermoRegido === 'substantivo_masculino') {
    return {
      classificacao: 'PROIBIDA',
      justificativaGramatical: 'Palavras masculinas não aceitam artigo feminino "a", admitindo no máximo o artigo "o" (resultando em "ao").',
      regraAplicada: 'Crase proibida antes de palavras masculinas (salvo elipse de "à moda de").',
      pegadinhaBancaComum: 'Expressões como "pagamento a prazo", "andar a cavalo", "venda a crédito".',
      testeSubstituicaoValido: true,
      explicacaoTeste: 'Em "foi a pé", "pé" é masculino e não há artigo feminino.',
    };
  }

  if (ctx.categoriaTermoRegido === 'verbo') {
    return {
      classificacao: 'PROIBIDA',
      justificativaGramatical: 'Verbos não admitem artigo definido, pois são formas verbais e não substantivos.',
      regraAplicada: 'Crase terminantemente proibida antes de qualquer forma verbal (ex: começou a falar, disposto a lutar).',
      pegadinhaBancaComum: 'Enunciados extensos que colocam o verbo distante do termo regente para iludir a atenção do candidato.',
      testeSubstituicaoValido: false,
      explicacaoTeste: 'Verbos não flexionam em gênero com artigo (não existe "o falar" com função de artigo antes do infinitivo na regência).',
    };
  }

  if (ctx.categoriaTermoRegido === 'palavras_repetidas') {
    return {
      classificacao: 'PROIBIDA',
      justificativaGramatical: 'Expressões com palavras idênticas repetidas (ex: cara a cara, gota a gota, dia a dia).',
      regraAplicada: 'Entre palavras repetidas, a ligação é feita apenas por preposição pura, sem artigo.',
      pegadinhaBancaComum: 'Bancas colocam termos repetidos femininos (ex: "frente a frente", "gota a gota") para induzir o candidato a achar que há artigo.',
      testeSubstituicaoValido: false,
      explicacaoTeste: 'A estrutura é puramente preposicionada.',
    };
  }

  if (ctx.categoriaTermoRegido === 'pronome_pessoal' || ctx.categoriaTermoRegido === 'pronome_indefinido') {
    return {
      classificacao: 'PROIBIDA',
      justificativaGramatical: 'Pronomes de tratamento (exceto senhora, senhorita e dona) e pronomes indefinidos/pessoais rejeitam artigo feminino.',
      regraAplicada: 'Crase proibida antes da maioria dos pronomes (ex: entregou a ela, fez referência a todas).',
      pegadinhaBancaComum: 'Antes de "Vossa Excelência", "Você" ou pronomes indefinidos femininos como "nenhuma", "qualquer", "certa".',
      testeSubstituicaoValido: true,
      explicacaoTeste: 'Substituindo por termo masculino: "Dirigiu-se a ele" (preposição pura "a", sem fusão).',
    };
  }

  // 3. Casos facultativos
  if (ctx.categoriaTermoRegido === 'pronome_possessivo_feminino_singular') {
    return {
      classificacao: 'FACULTATIVA',
      justificativaGramatical: 'Antes de pronome possessivo feminino singular acompanhado de substantivo explícito (ex: refiro-me a / à sua mãe).',
      regraAplicada: 'O artigo antes de pronome possessivo no singular é facultativo; existindo a preposição, o acento grave pode ou não ser usado.',
      pegadinhaBancaComum: 'Se o substantivo estiver oculto (pronome substantivo), o artigo passa a ser obrigatório: "Refiro-me à minha mãe e à sua [mãe]" (crase obrigatória na segunda). Se estiver no plural ("a suas amigas"), a crase é proibida porque falta o "s" do artigo ("as").',
      testeSubstituicaoValido: true,
      explicacaoTeste: 'Pode-se dizer "refiro-me a seu irmão" ou "refiro-me ao seu irmão".',
    };
  }

  if (ctx.categoriaTermoRegido === 'nome_proprio_feminino_familiar') {
    return {
      classificacao: 'FACULTATIVA',
      justificativaGramatical: 'Antes de nomes próprios femininos que denotam intimidade ou familiaridade (ex: entreguei a / à Maria).',
      regraAplicada: 'O uso do artigo antes de antropônimos familiares é facultativo na norma-padrão brasileira.',
      pegadinhaBancaComum: 'Se o nome próprio feminino for de figura histórica ou vier acompanhado de especificador (ex: "Fiz referência à Maria de Nazaré" ou "à poetisa Cecília Meireles"), a crase torna-se obrigatória.',
      testeSubstituicaoValido: true,
      explicacaoTeste: 'No masculino: "Entreguei a João" ou "Entreguei ao João".',
    };
  }

  if (ctx.categoriaTermoRegido === 'apos_preposicao_ate') {
    return {
      classificacao: 'FACULTATIVA',
      justificativaGramatical: 'Após a preposição "até" antecedendo palavra feminina (ex: foi até a / à delegacia).',
      regraAplicada: 'A locução prepositiva "até a" pode ser considerada forma composta admitindo artigo com fusão.',
      pegadinhaBancaComum: 'CEBRASPE frequentemente cobra a reescrita mantendo a correção gramatical: "ir até a repartição" -> "ir até à repartição". Ambas são válidas.',
      testeSubstituicaoValido: true,
      explicacaoTeste: 'No masculino: "Foi até o tribunal" ou "Foi até ao tribunal".',
    };
  }

  // 4. Pronomes demonstrativos aquele(s), aquela(s), aquilo
  if (ctx.categoriaTermoRegido === 'pronome_demonstrativo_aquele') {
    if (ctx.exigePreposicaoA) {
      return {
        classificacao: 'OBRIGATORIA',
        justificativaGramatical: 'O termo regente exige preposição "a", que se funde com a letra "a" inicial de aquele(s), aquela(s) ou aquilo (àquele, àquela, àquilo).',
        regraAplicada: 'Fusão da preposição regencial com o pronome demonstrativo que inicia por "a".',
        pegadinhaBancaComum: 'Candidatos costumam achar que "àquilo" não existe porque "aquilo" é invariável/neutro. Quando há preposição, "àquilo" é obrigatório!',
        testeSubstituicaoValido: true,
        explicacaoTeste: 'Substitua por "a este" ou "a isto": "Obedeceu àquele regulamento" -> "Obedeceu a este regulamento" (virou "a este", logo tem crase).',
      };
    } else {
      return {
        classificacao: 'PROIBIDA',
        justificativaGramatical: 'O termo regente não exige preposição "a" (verbo transitivo direto), mantendo o pronome sem acento grave (aquele, aquela, aquilo).',
        regraAplicada: 'Sem preposição regencial, não há fusão.',
        pegadinhaBancaComum: 'Ex: "Comprei aquele imóvel" (comprei é VTD, crase proibida).',
        testeSubstituicaoValido: true,
        explicacaoTeste: 'Substituindo por "este": "Comprei este imóvel" (sem preposição "a").',
      };
    }
  }

  // 5. Caso padrão substantivo feminino
  if (ctx.exigePreposicaoA && ctx.categoriaTermoRegido === 'substantivo_feminino') {
    const virouAo = ctx.substituicaoMasculino?.resultadoSubstituicao === 'ao';
    return {
      classificacao: 'OBRIGATORIA',
      justificativaGramatical: 'O termo regente exige a preposição "a" e o substantivo feminino subsequente admite o artigo "a", ocorrendo a contração fonética e gráfica (a + a = à).',
      regraAplicada: 'Regência com preposição "a" + Artigo definido feminino singular ou plural.',
      pegadinhaBancaComum: 'Substantivo feminino usado em sentido genérico ou indeterminado, onde não há artigo (ex: "Não dou ouvidos a reclamações" - sem crase; mas "Não dou ouvidos às reclamações daquele grupo" - com crase).',
      testeSubstituicaoValido: true,
      explicacaoTeste: virouAo
        ? `Ao substituir "${ctx.termoRegido}" por "${ctx.substituicaoMasculino?.termoMasculino}", resultou em "ao", provando a fusão obrigatória.`
        : 'Substitua o substantivo feminino por um masculino análogo: se virar "ao", a crase é obrigatória.',
    };
  }

  return {
    classificacao: 'PROIBIDA',
    justificativaGramatical: 'Não foram preenchidos cumulativamente os requisitos de exigência de preposição e admissão de artigo feminino.',
    regraAplicada: 'Princípio geral da ausência de fusão preposição + artigo.',
    pegadinhaBancaComum: 'Omitir a análise da regência do verbo ou nome.',
    testeSubstituicaoValido: true,
    explicacaoTeste: 'Verifique se há preposição e artigo simultâneos.',
  };
}
