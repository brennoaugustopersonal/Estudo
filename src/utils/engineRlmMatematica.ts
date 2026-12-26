import { Questao } from '../types';
import { criarCE, criarMC, formatarNum, formatarReais, TODAS_CARREIRAS } from './questionEngineHelpers';

export function gerarQuestoesRlmMatematica(): Questao[] {
  const out: Questao[] = [];
  let seq = 6000;
  const bancas = ['CEBRASPE / CESPE', 'FSADU - Fundação Sousândrade', 'FGV', 'FCC', 'VUNESP', 'IBFC'];

  // 6A. Lógica Proposicional Instanciada (24 pares de proposições reais × 5 operações lógicas = 120 × 2 = 240 questões)
  const paresLogicos: { p: string; np: string; q: string; nq: string }[] = [
    { p: 'o investigado confessa o delito', np: 'o investigado não confessa o delito', q: 'o delegado encerra a oitiva', nq: 'o delegado não encerra a oitiva' },
    { p: 'o condutor excede o limite de velocidade', np: 'o condutor não excede o limite de velocidade', q: 'o agente lavra o auto de infração', nq: 'o agente não lavra o auto de infração' },
    { p: 'a equipe preserva o local do crime', np: 'a equipe não preserva o local do crime', q: 'a cadeia de custódia permanece íntegra', nq: 'a cadeia de custódia não permanece íntegra' },
    { p: 'o guarda municipal realiza a ronda preventiva', np: 'o guarda municipal não realiza a ronda preventiva', q: 'o patrimônio público permanece protegido', nq: 'o patrimônio público não permanece protegido' },
    { p: 'o apenado cumpre a fração objetiva da LEP', np: 'o apenado não cumpre a fração objetiva da LEP', q: 'o juiz analisa a progressão de regime', nq: 'o juiz não analisa a progressão de regime' },
    { p: 'o policial militar está em serviço ostensivo', np: 'o policial militar não está em serviço ostensivo', q: 'a viatura patrulha o setor comercial', nq: 'a viatura não patrulha o setor comercial' },
    { p: 'o perito calcula o hash SHA-256 do disco', np: 'o perito não calcula o hash SHA-256 do disco', q: 'a integridade digital fica comprovada', nq: 'a integridade digital não fica comprovada' },
    { p: 'o motorista recusa o teste do etilômetro', np: 'o motorista não recusa o teste do etilômetro', q: 'aplica-se a sanção do art. 165-A do CTB', nq: 'não se aplica a sanção do art. 165-A do CTB' },
    { p: 'há flagrante delito no imóvel', np: 'não há flagrante delito no imóvel', q: 'o ingresso policial noturno é constitucional', nq: 'o ingresso policial noturno não é constitucional' },
    { p: 'a norma penal posterior é mais benéfica', np: 'a norma penal posterior não é mais benéfica', q: 'a lei retroage em favor do réu', nq: 'a lei não retroage em favor do réu' },
    { p: 'o servidor efetivo completa três anos de exercício', np: 'o servidor efetivo não completa três anos de exercício', q: 'a comissão realiza a avaliação especial', nq: 'a comissão não realiza a avaliação especial' },
    { p: 'o réu repara o dano antes do recebimento da denúncia', np: 'o réu não repara o dano antes do recebimento da denúncia', q: 'incide o arrependimento posterior', nq: 'não incide o arrependimento posterior' },
    { p: 'o sistema de monitoramento grava a placa', np: 'o sistema de monitoramento não grava a placa', q: 'a central emite o alerta imediato', nq: 'a central não emite o alerta imediato' },
    { p: 'a empresa registra aumento de passivo exigível', np: 'a empresa não registra aumento de passivo exigível', q: 'o balanço patrimonial sofre alteração', nq: 'o balanço patrimonial não sofre alteração' },
    { p: 'o p-valor supera o nível de significância', np: 'o p-valor não supera o nível de significância', q: 'a hipótese nula não é rejeitada', nq: 'a hipótese nula é rejeitada' },
    { p: 'o pacote chega à porta TCP 443', np: 'o pacote não chega à porta TCP 443', q: 'o servidor estabelece sessão HTTPS', nq: 'o servidor não estabelece sessão HTTPS' },
    { p: 'o militar ausenta-se por mais de oito dias', np: 'o militar não se ausenta por mais de oito dias', q: 'consuma-se o crime de deserção', nq: 'não se consuma o crime de deserção' },
    { p: 'o detento conclui o ensino médio no presídio', np: 'o detento não conclui o ensino médio no presídio', q: 'os dias remidos por estudo aumentam um terço', nq: 'os dias remidos por estudo não aumentam um terço' },
    { p: 'o condutor possui EAR na habilitação', np: 'o condutor não possui EAR na habilitação', q: 'o limite de suspensão é de quarenta pontos', nq: 'o limite de suspensão não é de quarenta pontos' },
    { p: 'a ordem judicial foi expedida por juiz competente', np: 'a ordem judicial não foi expedida por juiz competente', q: 'a busca diurna possui respaldo legal', nq: 'a busca diurna não possui respaldo legal' },
    { p: 'o agente atua em estrito cumprimento do dever legal', np: 'o agente não atua em estrito cumprimento do dever legal', q: 'exclui-se a ilicitude da conduta', nq: 'não se exclui a ilicitude da conduta' },
    { p: 'o ciclomotor circula sem placa na via', np: 'o ciclomotor não circula sem placa na via', q: 'o veículo fica sujeito a remoção', nq: 'o veículo não fica sujeito a remoção' },
    { p: 'o documento oficial destina-se a autoridade superior', np: 'o documento oficial não se destina a autoridade superior', q: 'emprega-se o fecho respeitosamente', nq: 'não se emprega o fecho respeitosamente' },
    { p: 'o inquérito policial conclui o prazo de dez dias', np: 'o inquérito policial não conclui o prazo de dez dias', q: 'os autos são remetidos ao juízo', nq: 'os autos não são remetidos ao juízo' },
  ];

  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  for (let i = 0; i < paresLogicos.length; i++) {
    const x = paresLogicos[i];
    const b1 = bancas[i % bancas.length];
    const b2 = bancas[(i + 1) % bancas.length];
    const b3 = bancas[(i + 2) % bancas.length];
    const b4 = bancas[(i + 3) % bancas.length];

    // 1) Negação da Condicional ~(P -> Q) <=> P ^ ~Q (MANÉ)
    out.push(
      criarMC({
        id: `eng-rlm-negcond-mc-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b1,
        concursoOrigem: `RLM Lógica Proposicional — ${b1}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'negacao-equivalencia-de-morgan',
        topicoNome: 'Negação da Condicional (Regra do MANÉ)',
        enunciado: `Considere a proposição condicional: "Se ${x.p}, então ${x.q}." Assinale a alternativa que apresenta a NEGAÇÃO LÓGICA correta dessa proposição:`,
        corretaTexto: `${cap(x.p)} e ${x.nq}.`,
        corretaJust: 'Regra do MANÉ: ~(P -> Q) <=> P ^ ~Q (Mantém a primeira E Nega a segunda).',
        distratores: [
          { texto: `Se ${x.np}, então ${x.nq}.`, just: 'Negação de condicional nunca gera outra condicional.' },
          { texto: `${cap(x.np)} ou ${x.q}.`, just: 'Isto é uma EQUIVALÊNCIA lógica (~P v Q), não a negação!' },
          { texto: `Se ${x.nq}, então ${x.np}.`, just: 'Isto é a EQUIVALÊNCIA contrapositiva (~Q -> ~P), não a negação!' },
          { texto: `${cap(x.np)} e ${x.nq}.`, just: 'Errou ao negar a primeira proposição; no MANÉ mantém-se P.' },
        ],
        explicacao: `~(P -> Q) <=> P ^ ~Q (MANÉ: Mantém P E Nega Q): "${cap(x.p)} e ${x.nq}."`,
        conceitoChave: '~(P -> Q) <=> P ^ ~Q (MANÉ).',
        armadilha: 'Trocar a negação da condicional pela contrapositiva ou por "Se ~P então ~Q".',
        estrategia: 'Tire o "Se...então", coloque "E" no meio e negue apenas a segunda parte.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'RLM — Lógica Proposicional',
      })
    );

    // 2) Equivalência Contrapositiva (P -> Q <=> ~Q -> ~P)
    out.push(
      criarMC({
        id: `eng-rlm-contra-mc-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b2,
        concursoOrigem: `RLM Equivalências Lógicas — ${b2}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'negacao-equivalencia-de-morgan',
        topicoNome: 'Equivalência Contrapositiva (P -> Q <=> ~Q -> ~P)',
        enunciado: `Assinale a proposição logicamente EQUIVALENTE à condicional: "Se ${x.p}, então ${x.q}."`,
        corretaTexto: `Se ${x.nq}, então ${x.np}.`,
        corretaJust: 'Equivalência Contrapositiva: inverte a ordem e nega ambas (~Q -> ~P).',
        distratores: [
          { texto: `Se ${x.q}, então ${x.p}.`, just: 'Recíproca (Q -> P) NÃO é logicamente equivalente a P -> Q.' },
          { texto: `Se ${x.np}, então ${x.nq}.`, just: 'Inversa (~P -> ~Q) NÃO é logicamente equivalente a P -> Q.' },
          { texto: `${cap(x.p)} e ${x.nq}.`, just: 'Esta é a NEGAÇÃO da condicional, e não uma equivalência.' },
          { texto: `${cap(x.p)} ou ${x.nq}.`, just: 'A equivalência disjuntiva correta é ~P v Q (NEYMAR), não P v ~Q.' },
        ],
        explicacao: `P -> Q tem duas equivalências clássicas: Contrapositiva (~Q -> ~P) e Disjuntiva (~P v Q). Logo: "Se ${x.nq}, então ${x.np}."`,
        conceitoChave: 'P -> Q <=> ~Q -> ~P (volta negando tudo).',
        armadilha: 'Marcar a recíproca (Q -> P) ou a inversa (~P -> ~Q).',
        estrategia: 'Contrapositiva: inverte a posição das frases e nega as duas.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'RLM — Equivalências Lógicas',
      })
    );

    // 3) Equivalência Disjuntiva (NEYMAR: P -> Q <=> ~P v Q)
    out.push(
      criarMC({
        id: `eng-rlm-neymar-mc-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b3,
        concursoOrigem: `RLM Equivalência Disjuntiva — ${b3}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'negacao-equivalencia-de-morgan',
        topicoNome: 'Equivalência Disjuntiva da Condicional (~P v Q)',
        enunciado: `Sem utilizar o conectivo condicional ("se... então"), assinale a proposição logicamente EQUIVALENTE a: "Se ${x.p}, então ${x.q}."`,
        corretaTexto: `${cap(x.np)} ou ${x.q}.`,
        corretaJust: 'Regra do NEYMAR: Nega a primeira, troca por OU e Mantém a segunda (~P v Q).',
        distratores: [
          { texto: `${cap(x.p)} ou ${x.nq}.`, just: 'Negou a segunda em vez da primeira.' },
          { texto: `${cap(x.p)} e ${x.nq}.`, just: 'Isto é a NEGAÇÃO da condicional, não equivalência.' },
          { texto: `${cap(x.np)} e ${x.q}.`, just: 'Trocou "ou" por "e", alterando a tabela-verdade.' },
        ],
        explicacao: `P -> Q <=> ~P v Q (Nega a 1ª, OU, Mantém a 2ª): "${cap(x.np)} ou ${x.q}."`,
        conceitoChave: 'P -> Q <=> ~P v Q (NEYMAR).',
        armadilha: 'Confundir equivalência (~P v Q) com negação (P ^ ~Q).',
        estrategia: 'NEYMAR: NEga a primeira, OU, MAntém a segunda.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'RLM — Equivalências Lógicas',
      })
    );

    // 4) Lei de De Morgan ~(P ^ Q) <=> ~P v ~Q
    out.push(
      criarMC({
        id: `eng-rlm-demorgan-e-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b4,
        concursoOrigem: `RLM Leis de De Morgan — ${b4}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'negacao-equivalencia-de-morgan',
        topicoNome: 'Leis de De Morgan — Negação da Conjunção',
        enunciado: `Assinale a NEGAÇÃO LÓGICA da proposição composta conjuntiva: "${cap(x.p)} e ${x.q}."`,
        corretaTexto: `${cap(x.np)} ou ${x.nq}.`,
        corretaJust: '1ª Lei de De Morgan: ~(P ^ Q) <=> ~P v ~Q (nega ambas e troca E por OU).',
        distratores: [
          { texto: `${cap(x.np)} e ${x.nq}.`, just: 'Esqueceu de trocar o conectivo "e" por "ou"!' },
          { texto: `${cap(x.p)} ou ${x.nq}.`, just: 'Esqueceu de negar a primeira proposição.' },
          { texto: `Se ${x.np}, então ${x.nq}.`, just: 'Negação de conjunção gera disjunção (~P v ~Q), não condicional ~P -> ~Q.' },
        ],
        explicacao: `Lei de De Morgan: ~(P ^ Q) <=> ~P v ~Q -> "${cap(x.np)} ou ${x.nq}."`,
        conceitoChave: '~(P ^ Q) <=> ~P v ~Q; ~(P v Q) <=> ~P ^ ~Q.',
        armadilha: 'Negar as duas proposições mantendo o conectivo "e".',
        estrategia: 'De Morgan: nega tudo e vira o conectivo de cabeça para baixo (E <-> OU).',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'RLM — Leis de De Morgan',
      })
    );

    // 5) Lei de De Morgan ~(P v Q) <=> ~P ^ ~Q (CE Certo/Errado alternating)
    const ehCerto = i % 2 === 0;
    out.push(
      criarCE({
        id: `eng-rlm-demorgan-ou-ce-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        concursoOrigem: 'RLM Leis de De Morgan — CEBRASPE',
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'negacao-equivalencia-de-morgan',
        topicoNome: 'Leis de De Morgan — Negação da Disjunção',
        enunciado: `A negação lógica da proposição "${cap(x.p)} ou ${x.q}" é corretamente expressa por "${
          ehCerto ? `${cap(x.np)} e ${x.nq}` : `${cap(x.np)} ou ${x.nq}`
        }".`,
        gabarito: ehCerto ? 'C' : 'E',
        explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Pela Lei de De Morgan, ~(P v Q) <=> ~P ^ ~Q ("${cap(x.np)} e ${x.nq}").`,
        justC: ehCerto ? 'CORRETA. Negou ambas e trocou OU por E.' : 'INCORRETA. Esqueceu de trocar OU por E.',
        justE: ehCerto ? 'INCORRETA. Lei de De Morgan aplicada corretamente.' : 'CORRETA. Na negação de P v Q o conectivo OU deve virar E.',
        conceitoChave: '~(P v Q) <=> ~P ^ ~Q.',
        armadilha: 'Manter o "ou" ao negar disjunção.',
        estrategia: 'Negação do OU sempre vira E com ambas negadas.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'RLM — Leis de De Morgan',
      })
    );
  }

  // 6B. Quantificadores (Todo / Algum / Nenhum) — 15 temas × 2 = 30
  const quantificadores = [
    { grupo: 'policial civil', pred: 'concluiu o curso de formação', npred: 'não concluiu o curso de formação' },
    { grupo: 'guarda municipal', pred: 'atua no patrulhamento preventivo', npred: 'não atua no patrulhamento preventivo' },
    { grupo: 'agente de trânsito', pred: 'domina o Manual Brasileiro de Fiscalização', npred: 'não domina o Manual Brasileiro de Fiscalização' },
    { grupo: 'policial penal', pred: 'passou por treinamento de contenção', npred: 'não passou por treinamento de contenção' },
    { grupo: 'policial militar', pred: 'conhece o Código Penal Militar', npred: 'não conhece o Código Penal Militar' },
    { grupo: 'agente federal', pred: 'analisa registros bancários', npred: 'não analisa registros bancários' },
    { grupo: 'delegado', pred: 'preside inquéritos policiais', npred: 'não preside inquéritos policiais' },
    { grupo: 'perito criminal', pred: 'registra o lacre da cadeia de custódia', npred: 'não registra o lacre da cadeia de custódia' },
    { grupo: 'condutor habilitado', pred: 'respeita a faixa de pedestres', npred: 'não respeita a faixa de pedestres' },
    { grupo: 'servidor estável', pred: 'ingressou por concurso público', npred: 'não ingressou por concurso público' },
    { grupo: 'auditor', pred: 'revisa o balanço patrimonial', npred: 'não revisa o balanço patrimonial' },
    { grupo: 'motorista com EAR', pred: 'observa o exame toxicológico', npred: 'não observa o exame toxicológico' },
    { grupo: 'investigador', pred: 'cumpre mandados judiciais diurnos', npred: 'não cumpre mandados judiciais diurnos' },
    { grupo: 'oficial', pred: 'detém posto conferido pelo Governador', npred: 'não detém posto conferido pelo Governador' },
    { grupo: 'candidato aprovado', pred: 'estudou a legislação vigente', npred: 'não estudou a legislação vigente' },
  ];
  for (let i = 0; i < quantificadores.length; i++) {
    const q = quantificadores[i];
    const b = bancas[i % bancas.length];
    out.push(
      criarMC({
        id: `eng-rlm-quant-todo-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b,
        concursoOrigem: `RLM Quantificadores Lógicos — ${b}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'negacao-equivalencia-de-morgan',
        topicoNome: 'Negação de Quantificadores (Todo / Algum / Nenhum)',
        enunciado: `A negação lógica correta da proposição categórica "Todo ${q.grupo} ${q.pred}" é:`,
        corretaTexto: `Existe pelo menos um ${q.grupo} que ${q.npred}.`,
        corretaJust: 'Regra PEA + Não: negação de TODO é Algum/Existe/Pelo menos um ... NÃO.',
        distratores: [
          { texto: `Nenhum ${q.grupo} ${q.pred}.`, just: 'Pegadinha! A negação de TODO jamais é NENHUM.' },
          { texto: `Todo ${q.grupo} ${q.npred}.`, just: 'Equivale a "Nenhum", que é contrária e não contraditória (negação).' },
          { texto: `Algum ${q.grupo} ${q.pred}.`, just: 'Faltou negar o predicado (PEA + NÃO).' },
        ],
        explicacao: `Na lógica de quantificadores, a negação do universal afirmativo "Todo A é B" exige apenas um contraexemplo existencial: "Existe / Pelo menos um / Algum A NÃO é B" (mnemônico PEA + NÃO). Jamais substitua "Todo" por "Nenhum", pois "Nenhum" e "Todo" podem ser ambos falsos simultaneamente. Aplicação: para "Todo ${q.grupo} ${q.pred}", basta um ${q.grupo} que ${q.npred}.`,
        conceitoChave: '~(Todo A é B) = Algum A não é B (PEA + NÃO).',
        armadilha: 'Negar "Todo" com "Nenhum".',
        estrategia: 'Basta 1 contraexemplo (Pelo menos um... NÃO) para derrubar o TODO.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'RLM — Lógica de Predicados',
      })
    );

    out.push(
      criarMC({
        id: `eng-rlm-quant-nenhum-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: bancas[(i + 2) % bancas.length],
        concursoOrigem: `RLM Quantificadores Lógicos — ${bancas[(i + 2) % bancas.length]}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'negacao-equivalencia-de-morgan',
        topicoNome: 'Negação de Quantificadores (Nenhum)',
        enunciado: `Assinale a alternativa que expressa a NEGAÇÃO LÓGICA de: "Nenhum ${q.grupo} ${q.pred}."`,
        corretaTexto: `Pelo menos um ${q.grupo} ${q.pred}.`,
        corretaJust: 'Negação de NENHUM é Algum / Existe / Pelo menos um (sem o NÃO!).',
        distratores: [
          { texto: `Todo ${q.grupo} ${q.pred}.`, just: 'A negação de NENHUM não exige que TODOS façam, basta UM (Algum).' },
          { texto: `Algum ${q.grupo} ${q.npred}.`, just: 'Isso está implícito em Nenhum, não o nega.' },
          { texto: `Nenhum ${q.grupo} ${q.npred}.`, just: 'Equivale a "Todo", que não é a negação lógica de "Nenhum".' },
        ],
        explicacao: `Na lógica de predicados, para negar o quantificador universal negativo "Nenhum A é B", basta demonstrar a existência de ao menos um caso positivo: "Algum / Existe / Pelo menos um A é B" (mnemônico PEA sem NÃO). "Todo A é B" não é a negação lógica de "Nenhum A é B". Aplicação: para "Nenhum ${q.grupo} ${q.pred}", basta existir um ${q.grupo} que ${q.pred}.`,
        conceitoChave: '~(Nenhum A é B) = Algum A é B.',
        armadilha: 'Negar "Nenhum" com "Todo".',
        estrategia: 'Para derrubar "Nenhum", basta existir UM que faça!',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'RLM — Lógica de Predicados',
      })
    );
  }

  // 6C. Porcentagens & Aumentos/Descontos Sucessivos — 15 × 12 × 2 = 360 questions
  const valoresBase = [200, 250, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 8000];
  const taxasPares: [number, number][] = [
    [10, 10], [10, 20], [20, 10], [20, 20], [20, 25], [25, 20],
    [10, 30], [15, 20], [25, 10], [30, 10], [30, 20], [50, 20],
  ];
  for (let vi = 0; vi < valoresBase.length; vi++) {
    const val = valoresBase[vi];
    for (let ti = 0; ti < taxasPares.length; ti++) {
      const [p1, p2] = taxasPares[ti];
      const aumentaDepoisDesconta = (vi + ti) % 2 === 0;
      const finalVal = aumentaDepoisDesconta
        ? Number((val * (1 + p1 / 100) * (1 - p2 / 100)).toFixed(2))
        : Number((val * (1 + p1 / 100) * (1 + p2 / 100)).toFixed(2));
      const varPct = Number((((finalVal - val) / val) * 100).toFixed(2));
      const somaIngenua = aumentaDepoisDesconta ? val * (1 + (p1 - p2) / 100) : val * (1 + (p1 + p2) / 100);
      const opcaoPct = (v: number) => {
        const pct = Number(((v / val - 1) * 100).toFixed(2));
        return `R$ ${formatarReais(Number(v.toFixed(2)))}, com variação de ${pct > 0 ? '+' : ''}${formatarNum(pct, 2)}%.`;
      };
      const banca = bancas[(vi + ti) % bancas.length];

      out.push(
        criarMC({
          id: `eng-rlm-pct-mc-${vi}-${ti}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca,
          concursoOrigem: `Matemática / Porcentagens Sucessivas — ${banca}`,
          cargoOrigem: 'Carreiras Policiais e de Trânsito',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'raciocinio-logico',
          topicoId: 'porcentagem-juros-combinatoria',
          topicoNome: 'Porcentagens e Variações Percentuais Sucessivas',
          enunciado: aumentaDepoisDesconta
            ? `Um equipamento de fiscalização que custava R$ ${formatarReais(val)} sofreu um aumento de ${p1}% e, no mês seguinte, recebeu um desconto de ${p2}% sobre o novo preço. Qual é o preço final e a variação percentual acumulada?`
            : `O orçamento mensal de uma unidade operacional de R$ ${formatarReais(val)} recebeu dois reajustes sucessivos de +${p1}% e +${p2}% (sobre o valor já reajustado). Qual é o valor final e o aumento percentual acumulado?`,
          corretaTexto: opcaoPct(finalVal),
          corretaJust: aumentaDepoisDesconta
            ? `Fator = (1 + ${formatarNum(p1 / 100, 2)}) × (1 − ${formatarNum(p2 / 100, 2)}) = ${formatarNum((1 + p1 / 100) * (1 - p2 / 100), 4)} -> R$ ${formatarReais(finalVal)} (${formatarNum(varPct, 2)}%).`
            : `Fator = (1 + ${formatarNum(p1 / 100, 2)}) × (1 + ${formatarNum(p2 / 100, 2)}) = ${formatarNum((1 + p1 / 100) * (1 + p2 / 100), 4)} -> R$ ${formatarReais(finalVal)} (+${formatarNum(varPct, 2)}%).`,
          distratores: [
            { texto: opcaoPct(somaIngenua), just: 'Somou ou subtraiu os percentuais. Taxas sucessivas se multiplicam: cada uma incide sobre o valor já alterado.' },
            { texto: opcaoPct(val * (1 + p1 / 100)), just: `Aplicou só a primeira taxa, de ${p1}%.` },
            p1 === p2 && !aumentaDepoisDesconta
              ? { texto: opcaoPct(val * (1 + p1 / 100) ** 3), just: 'Aplicou a taxa três vezes, e foram só dois reajustes.' }
              : { texto: opcaoPct(val * (1 + (aumentaDepoisDesconta ? -p2 : p2) / 100)), just: `Aplicou só a segunda taxa, de ${p2}%.` },
          ],
          explicacao: `Variações sucessivas sempre se multiplicam: ${formatarReais(val)} × ${formatarNum(1 + p1 / 100, 2)} × ${formatarNum(aumentaDepoisDesconta ? 1 - p2 / 100 : 1 + p2 / 100, 2)} = R$ ${formatarReais(finalVal)} (variação acumulada: ${formatarNum(varPct, 2)}%).`,
          conceitoChave: 'Variações sucessivas: multiplique os fatores (1 ± i1)·(1 ± i2), nunca some as taxas!',
          armadilha: 'Somar ou subtrair diretamente as porcentagens (ex.: +20% e −20% NÃO volta a 0%, cai 4%!).',
          estrategia: 'Use fator multiplicativo: +10% = ×1,10; −20% = ×0,80.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br',
          fonteNome: 'RLM & Matemática Financeira Básica',
        })
      );

      if ((vi + ti) % 2 === 0) {
        const ehCerto = vi % 2 === 0;
        const mostrado = ehCerto ? finalVal : somaIngenua;
        out.push(
          criarCE({
            id: `eng-rlm-pct-ce-${vi}-${ti}`,
            concursoAlvo: TODAS_CARREIRAS,
            concursoOrigem: 'Matemática Porcentagens — CEBRASPE',
            cargoOrigem: 'Carreiras Policiais e de Trânsito',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'porcentagem-juros-combinatoria',
            topicoNome: 'Porcentagens Sucessivas',
            enunciado: `Aplicando-se sobre R$ ${formatarReais(val)} um aumento de ${p1}% seguido de um desconto de ${p2}% sobre o montante reajustado, obtém-se exatamente R$ ${formatarReais(mostrado)}.`,
            gabarito: ehCerto ? 'C' : 'E',
            explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Variações percentuais sucessivas nunca se somam nem se subtraem diretamente — multiplicam-se os fatores decimais: R$ ${formatarReais(val)} × ${formatarNum(1 + p1 / 100, 2)} × ${formatarNum(1 - p2 / 100, 2)} = R$ ${formatarReais(finalVal)}. Somar ou subtrair as taxas é um erro a evitar.`,
            justC: ehCerto ? `CORRETA. R$ ${formatarReais(finalVal)}.` : `INCORRETA. O valor exato é R$ ${formatarReais(finalVal)}, pois percentuais sucessivos multiplicam-se.`,
            justE: ehCerto ? 'INCORRETA. Cálculo exato.' : `CORRETA. A assertiva somou/subtraiu as taxas diretamente, sem multiplicar os fatores.`,
            conceitoChave: 'Fator acumulado = (1 + i1)(1 − i2).',
            armadilha: 'Somar/subtrair taxas percentuais diretamente.',
            estrategia: 'Multiplique os fatores decimais.',
            dificuldade: 'Médio',
            fonteUrl: 'https://www.cebraspe.org.br',
            fonteNome: 'RLM & Matemática',
          })
        );
      }
    }
  }

  // 6D. Juros Simples (J = C·i·t & Montante) + Análise Combinatória (C(n,k), A(n,k), P(n)) — ~350 questions
  const capitais = [1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 8000, 10000];
  const taxasMes = [1.5, 2, 2.5, 3, 4, 5];
  const mesesList = [4, 6, 8, 10, 12];
  for (let ci = 0; ci < capitais.length; ci++) {
    const capVal = capitais[ci];
    for (let ti = 0; ti < taxasMes.length; ti++) {
      const iMes = taxasMes[ti];
      for (let mi = 0; mi < mesesList.length; mi++) {
        if ((ci + ti + mi) % 2 !== 0) continue; // 150 questions
        const t = mesesList[mi];
        const juros = Number((capVal * (iMes / 100) * t).toFixed(2));
        const montante = Number((capVal + juros).toFixed(2));
        const banca = bancas[(ci + ti + mi) % bancas.length];

        out.push(
          criarMC({
            id: `eng-rlm-juros-mc-${ci}-${ti}-${mi}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca,
            concursoOrigem: `Matemática Financeira (Juros Simples) — ${banca}`,
            cargoOrigem: 'Carreiras Policiais e de Trânsito',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'porcentagem-juros-combinatoria',
            topicoNome: 'Juros Simples e Montante (J = C·i·t)',
            enunciado: `Um capital de R$ ${formatarReais(capVal)} é aplicado sob regime de juros simples à taxa de ${formatarNum(iMes, 1)}% ao mês durante ${t} meses. Os juros acumulados (J) e o montante final (M) ao término do período são:`,
            corretaTexto: `J = R$ ${formatarReais(juros)} e Montante = R$ ${formatarReais(montante)}.`,
            corretaJust: `J = C·i·t = ${formatarReais(capVal)} × ${formatarNum(iMes / 100, 3)} × ${t} = R$ ${formatarReais(juros)}; M = C + J = R$ ${formatarReais(montante)}.`,
            distratores: [
              { texto: `J = R$ ${formatarReais(juros / 2)} e Montante = R$ ${formatarReais(capVal + juros / 2)}.`, just: 'Usou só metade do prazo.' },
              { texto: `J = R$ ${formatarReais(Number((capVal * (iMes / 100)).toFixed(2)))} e Montante = R$ ${formatarReais(Number((capVal * (1 + iMes / 100)).toFixed(2)))}.`, just: 'Esqueceu de multiplicar pelo número de meses (t).' },
              { texto: `J = R$ ${formatarReais(juros * 2)} e Montante = R$ ${formatarReais(capVal + juros * 2)}.`, just: 'Contou o prazo em dobro.' },
            ],
            explicacao: `J = C · i · t = ${formatarReais(capVal)} × ${formatarNum(iMes / 100, 3)} × ${t} = R$ ${formatarReais(juros)}. Montante M = ${formatarReais(capVal)} + ${formatarReais(juros)} = R$ ${formatarReais(montante)}.`,
            conceitoChave: 'Juros Simples: J = C·i·t e M = C + J (mesma unidade temporal para i e t).',
            armadilha: 'Misturar taxa mensal com tempo em anos sem converter.',
            estrategia: 'Multiplique C × (i/100) × t para obter J e some a C.',
            dificuldade: 'Fácil',
            fonteUrl: 'https://www.cebraspe.org.br',
            fonteNome: 'RLM & Matemática — Juros Simples',
          })
        );
      }
    }
  }

  // 6E. Análise Combinatória (Combinação C(n,k) vs Arranjo A(n,k)) & Tabelas-Verdade (2^n) — ~180 questions
  const fat = (n: number): number => (n <= 1 ? 1 : n * fat(n - 1));
  const comb = (n: number, k: number): number => Math.round(fat(n) / (fat(k) * fat(n - k)));
  const arr = (n: number, k: number): number => Math.round(fat(n) / fat(n - k));

  const cenariosComb = [
    { item: 'investigadores', vaga: 'uma equipe de diligência (sem hierarquia distinta)' },
    { item: 'agentes de trânsito', vaga: 'uma guarnição de blitz (funções idênticas)' },
    { item: 'guardas municipais', vaga: 'uma patrulha comunitária (sem cargos distintos)' },
    { item: 'policiais penais', vaga: 'uma comissão de revista (sem cargos distintos)' },
    { item: 'policiais militares', vaga: 'uma equipe de escolta (sem distinção de função)' },
    { item: 'peritos federais', vaga: 'uma banca técnica paritária (sem distinção de cargo)' },
  ];
  for (let n = 5; n <= 10; n++) {
    for (let k = 2; k <= 4; k++) {
      for (let s = 0; s < cenariosComb.length; s++) {
        if ((n + k + s) % 2 !== 0) continue; // 54 × 2 = 108 questions
        const cen = cenariosComb[s];
        const cVal = comb(n, k);
        const aVal = arr(n, k);
        const banca = bancas[(n + k + s) % bancas.length];

        // Combination (order does NOT matter)
        out.push(
          criarMC({
            id: `eng-rlm-comb-${n}-${k}-${s}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca,
            concursoOrigem: `Análise Combinatória — ${banca}`,
            cargoOrigem: 'Carreiras Policiais e de Trânsito',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'porcentagem-juros-combinatoria',
            topicoNome: 'Análise Combinatória (Combinação vs. Arranjo)',
            enunciado: `De um grupo de ${n} ${cen.item} disponíveis, deseja-se formar ${cen.vaga} composta por exatamente ${k} integrantes. De quantas maneiras distintas essa equipe pode ser formada?`,
            corretaTexto: `${cVal.toLocaleString('pt-BR')} maneiras.`,
            corretaJust: `Como não há distinção de cargos, a ordem não importa: C(${n},${k}) = ${n}! / (${k}!·${n - k}!) = ${cVal}.`,
            distratores: [
              { texto: `${aVal.toLocaleString('pt-BR')} maneiras.`, just: `Arranjo (${aVal}) só se usa quando a ORDEM importa (ex.: presidente, vice, secretário)!` },
              { texto: `${(n * k === cVal ? n + k : n * k).toLocaleString('pt-BR')} maneiras.`, just: `${n * k === cVal ? 'Somou' : 'Multiplicou'} ${n} e ${k} em vez de calcular a combinação.` },
              { texto: `${(cVal + k).toLocaleString('pt-BR')} maneiras.`, just: `Somou ${k} ao resultado da combinação.` },
            ],
            explicacao: `A ordem de escolha não altera a equipe -> Combinação simples: C(${n},${k}) = ${cVal} (enquanto o Arranjo A(${n},${k}) seria ${aVal}).`,
            conceitoChave: 'Ordem NÃO importa = Combinação C(n,k); Ordem IMPORTA = Arranjo A(n,k).',
            armadilha: 'Usar Arranjo (multiplicar direto sem dividir por k!) quando a equipe não tem cargos diferentes.',
            estrategia: 'Equipe sem cargos distintos? Divida o produto por k! (Combinação).',
            dificuldade: 'Médio',
            fonteUrl: 'https://www.cebraspe.org.br',
            fonteNome: 'RLM — Análise Combinatória',
          })
        );

        // Arrangement (order DOES matter)
        out.push(
          criarMC({
            id: `eng-rlm-arr-${n}-${k}-${s}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca: bancas[(n + k + s + 1) % bancas.length],
            concursoOrigem: `Análise Combinatória (Arranjo) — ${bancas[(n + k + s + 1) % bancas.length]}`,
            cargoOrigem: 'Carreiras Policiais e de Trânsito',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'porcentagem-juros-combinatoria',
            topicoNome: 'Análise Combinatória — Arranjo Simples',
            enunciado: `Entre ${n} ${cen.item}, serão escolhidos ${k} servidores para ocupar ${k} funções hierárquicas DISTINTAS (1º coordenador, 2º relator${k >= 3 ? ', 3º fiscal' : ''}${k >= 4 ? ', 4º secretário' : ''}), sem acúmulo. Quantas formações distintas são possíveis?`,
            corretaTexto: `${aVal.toLocaleString('pt-BR')} formações.`,
            corretaJust: `Funções hierárquicas distintas fazem a ordem importar: A(${n},${k}) = ${n}! / ${n - k}! = ${aVal}.`,
            distratores: [
              { texto: `${cVal.toLocaleString('pt-BR')} formações.`, just: 'Como os cargos são distintos, a ordem IMPORTA — deve-se usar Arranjo, não Combinação.' },
              { texto: `${Math.pow(n, k).toLocaleString('pt-BR')} formações.`, just: 'O enunciado veda acúmulo de cargos (sem repetição).' },
              { texto: `${(n * k === cVal ? n + k : n * k).toLocaleString('pt-BR')} formações.`, just: `${n * k === cVal ? 'Somou' : 'Multiplicou'} ${n} e ${k}. O certo é multiplicar as opções de cada função.` },
            ],
            explicacao: `Quando os cargos ocupados são hierárquica ou funcionalmente distintos, a ordem de escolha altera o resultado (ex.: 1º coordenador ≠ 2º relator). Logo, aplica-se o Arranjo Simples: A(${n},${k}) = ${n}! / (${n}−${k})! = ${aVal} formações possíveis (diferente da Combinação C(${n},${k}) = ${cVal}).`,
            conceitoChave: 'Cargos distintos = Arranjo A(n,k) = n!/(n−k)!.',
            armadilha: 'Dividir por k! quando os cargos são diferentes.',
            estrategia: 'Basta multiplicar as vagas disponíveis sem dividir por k!.',
            dificuldade: 'Médio',
            fonteUrl: 'https://www.cebraspe.org.br',
            fonteNome: 'RLM — Análise Combinatória',
          })
        );
      }
    }
  }

  return out;
}
