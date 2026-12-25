import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_CARREIRAS,
  TRANSITO_TODOS,
  criarCE,
  criarMC,
  formatarNum,
  formatarReais,
} from './questionEngineHelpers';

export function gerarQuestoesQuantitativoExtra(): Questao[] {
  const qs: Questao[] = [];

  // =========================================================================
  // 1. RLM — TABELAS-VERDADE COMPOSTAS (240 questões: 120 MC + 120 C/E)
  // =========================================================================
  const cenariosLogicos = [
    { p: 'o investigado confessou o crime', q: 'o delegado representou pela prisão preventiva' },
    { p: 'a viatura patrulhou o setor norte', q: 'a central registrou a ocorrência no boletim' },
    { p: 'o condutor ultrapassou o sinal vermelho', q: 'o agente lavrou o auto de infração' },
    { p: 'o perito isolou o local do sinistro', q: 'a cadeia de custódia foi preservada' },
    { p: 'o policial penal realizou a revista na cela', q: 'o diretor instaurou sindicância disciplinar' },
    { p: 'o auditor conferiu o balancete contábil', q: 'a equipe detectou inconsistência fiscal' },
  ];

  const conectivos = [
    {
      chave: 'conj',
      nome: 'conjunção (P ∧ Q)',
      montar: (p: string, q: string) => `"${p} E ${q}"`,
      avaliar: (vp: boolean, vq: boolean) => vp && vq,
      regra: 'a conjunção (P ∧ Q) só é verdadeira quando ambas as proposições componentes são verdadeiras',
      armadilha: 'Dar a conjunção como verdadeira porque uma das partes é verdadeira: uma única parte falsa já derruba o “E”.',
      estrategia: 'No “E”, procure uma parte falsa. Achou, a frase inteira é falsa.',
    },
    {
      chave: 'disj',
      nome: 'disjunção inclusiva (P ∨ Q)',
      montar: (p: string, q: string) => `"${p} OU ${q}"`,
      avaliar: (vp: boolean, vq: boolean) => vp || vq,
      regra: 'a disjunção inclusiva (P ∨ Q) só é falsa quando ambas as proposições componentes são falsas',
      armadilha: 'Tratar o “OU” simples como exclusivo: com as duas partes verdadeiras, ele continua verdadeiro.',
      estrategia: 'No “OU”, procure uma parte verdadeira. Achou, a frase inteira é verdadeira.',
    },
    {
      chave: 'cond',
      nome: 'condicional (P → Q)',
      montar: (p: string, q: string) => `"Se ${p}, então ${q}"`,
      avaliar: (vp: boolean, vq: boolean) => !vp || vq,
      regra: 'a condicional (P → Q) só é falsa quando o antecedente P é verdadeiro e o consequente Q é falso (V → F)',
      armadilha: 'Achar que a condicional com antecedente falso é falsa: F → V e F → F são verdadeiras.',
      estrategia: 'No “Se… então”, procure só o caso V → F. Qualquer outra combinação é verdadeira.',
    },
    {
      chave: 'bicond',
      nome: 'bicondicional (P ↔ Q)',
      montar: (p: string, q: string) => `"${p} SE E SOMENTE SE ${q}"`,
      avaliar: (vp: boolean, vq: boolean) => vp === vq,
      regra: 'a bicondicional (P ↔ Q) é verdadeira quando P e Q possuem o mesmo valor lógico (VV ou FF)',
      armadilha: 'Esquecer que duas proposições falsas também tornam a bicondicional verdadeira.',
      estrategia: 'No “se e somente se”, compare os dois valores: iguais, verdadeira; diferentes, falsa.',
    },
    {
      chave: 'disjex',
      nome: 'disjunção exclusiva (P ⊻ Q)',
      montar: (p: string, q: string) => `"OU ${p}, OU ${q} (mas não ambos)"`,
      avaliar: (vp: boolean, vq: boolean) => vp !== vq,
      regra: 'a disjunção exclusiva (P ⊻ Q) é verdadeira apenas quando P e Q possuem valores lógicos distintos (VF ou FV)',
      armadilha: 'Dar a disjunção exclusiva como verdadeira quando as duas partes são verdadeiras: “não ambos” proíbe isso.',
      estrategia: 'No “ou… ou”, compare os dois valores: diferentes, verdadeira; iguais, falsa.',
    },
  ];

  const combinacoesVF: [boolean, boolean, string, string][] = [
    [true, true, 'VERDADEIRA', 'VERDADEIRA'],
    [true, false, 'VERDADEIRA', 'FALSA'],
    [false, true, 'FALSA', 'VERDADEIRA'],
    [false, false, 'FALSA', 'FALSA'],
  ];

  let tvIdx = 0;
  for (let ci = 0; ci < cenariosLogicos.length; ci++) {
    const cen = cenariosLogicos[ci];
    for (let ki = 0; ki < conectivos.length; ki++) {
      const con = conectivos[ki];
      for (let vi = 0; vi < combinacoesVF.length; vi++) {
        tvIdx++;
        const [vp, vq, txtP, txtQ] = combinacoesVF[vi];
        const res = con.avaliar(vp, vq);
        const resTxt = res ? 'VERDADEIRA' : 'FALSA';
        const opostoTxt = res ? 'FALSA' : 'VERDADEIRA';
        const frase = con.montar(cen.p, cen.q);
        const banca = BANCAS_PADRAO[tvIdx % BANCAS_PADRAO.length];

        qs.push(
          criarMC({
            id: `gen-rlm-tv-mc-${tvIdx}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca,
            concursoOrigem: `Treinamento Lógico · Tabela-Verdade (${banca})`,
            cargoOrigem: 'Carreiras Policiais e de Trânsito',
            ano: 2024 + (tvIdx % 3),
            numeroOriginal: tvIdx,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'rlm-proposicoes-conectivos',
            topicoNome: 'Tabela-Verdade e Valoração de Conectivos Lógicos',
            enunciado: `Considere as proposições simples P: "${cen.p}" e Q: "${cen.q}". Sabendo-se que P é ${txtP} e Q é ${txtQ}, a proposição composta ${frase} assume qual valor lógico e por qual fundamento?`,
            corretaTexto: `${resTxt}, pois ${con.regra}.`,
            corretaJust: `Com P = ${txtP} e Q = ${txtQ}, a operação de ${con.nome} resulta em ${resTxt}.`,
            distratores: [
              {
                texto: `${opostoTxt}, pois ${con.regra}.`,
                just: `A regra foi citada corretamente, mas o valor lógico resultante para P=${txtP} e Q=${txtQ} é ${resTxt}, e não ${opostoTxt}.`,
              },
              {
                texto: `${opostoTxt}, pois qualquer proposição composta depende exclusivamente do valor lógico do antecedente P.`,
                just: 'O valor lógico depende da tabela-verdade do conectivo aplicado a P e Q em conjunto.',
              },
              {
                texto: 'Indeterminada, pois a lógica proposicional bivalente não atribui valor lógico a sentenças jurídicas.',
                just: 'Na lógica clássica bivalente (Princípio do Terceiro Excluído), toda proposição fechada é estritamente V ou F.',
              },
            ],
            explicacao: `Aplicando a tabela-verdade da ${con.nome} para P = ${txtP} e Q = ${txtQ}, obtém-se valor lógico ${resTxt}, uma vez que ${con.regra}.`,
            conceitoChave: `${con.regra.charAt(0).toUpperCase()}${con.regra.slice(1)}.`,
            armadilha: con.armadilha,
            estrategia: con.estrategia,
            dificuldade: 'Fácil',
            fonteUrl: 'https://www.cebraspe.org.br/concursos/',
            fonteNome: 'Treino Estruturado de Lógica Proposicional',
          })
        );

        const afirmaVerdadeira = tvIdx % 2 === 0;
        const gabCE: 'C' | 'E' = afirmaVerdadeira === res ? 'C' : 'E';
        qs.push(
          criarCE({
            id: `gen-rlm-tv-ce-${tvIdx}`,
            concursoAlvo: TODAS_CARREIRAS,
            concursoOrigem: 'Treinamento CEBRASPE · Lógica Proposicional',
            cargoOrigem: 'PF / PCMA / Carreiras Policiais',
            ano: 2024 + (tvIdx % 3),
            numeroOriginal: tvIdx,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'rlm-proposicoes-conectivos',
            topicoNome: 'Tabela-Verdade — Julgamento Objetivo',
            enunciado: `Julgue o item lógico: admitindo-se que a proposição P ("${cen.p}") seja ${txtP} e a proposição Q ("${cen.q}") seja ${txtQ}, conclui-se que a proposição composta ${frase} tem valor lógico ${afirmaVerdadeira ? 'VERDADEIRO' : 'FALSO'}.`,
            gabarito: gabCE,
            explicacao: `Para P = ${txtP} e Q = ${txtQ}, a ${con.nome} resulta em ${resTxt} (${con.regra}). Logo, o item está ${gabCE === 'C' ? 'CORRETO' : 'ERRADO'}.`,
            justC: gabCE === 'C' ? `CERTO. O resultado exato da ${con.nome} é ${resTxt}.` : `ERRADO. O resultado exato é ${resTxt}, contradizendo a assertiva.`,
            justE: gabCE === 'E' ? `ERRADO (Gabarito). A tabela-verdade resulta em ${resTxt}.` : 'INCORRETO marcar Errado; a valoração apresentada é exata.',
            conceitoChave: `${con.regra.charAt(0).toUpperCase()}${con.regra.slice(1)}.`,
            armadilha: con.armadilha,
            estrategia: con.estrategia,
            dificuldade: 'Fácil',
            fonteUrl: 'https://www.cebraspe.org.br/concursos/',
            fonteNome: 'Treino Estruturado CEBRASPE — Lógica',
          })
        );
      }
    }
  }

  // =========================================================================
  // 2. RLM — PROGRESSÃO ARITMÉTICA (120) & REGRA DE TRÊS (120) = 240 questões
  // =========================================================================
  const paA1 = [4, 6, 8, 10, 12, 15];
  const paR = [3, 4, 5, 6];
  const paN = [8, 10, 12, 15, 20];
  let paIdx = 0;

  for (const a1 of paA1) {
    for (const r of paR) {
      for (const n of paN) {
        paIdx++;
        const an = a1 + (n - 1) * r;
        const sn = ((a1 + an) * n) / 2;
        const pedirSoma = paIdx % 2 === 0;
        const banca = BANCAS_PADRAO[paIdx % BANCAS_PADRAO.length];

        if (!pedirSoma) {
          const erroN = a1 + n * r;
          const erro2 = a1 + (n - 2) * r;
          const erro3Raw = a1 * n + r;
          const erro3 = [an, erroN, erro2].includes(erro3Raw) ? an + 2 * r : erro3Raw;
          qs.push(
            criarMC({
              id: `gen-rlm-pa-${paIdx}`,
              concursoAlvo: TODAS_CARREIRAS,
              banca,
              concursoOrigem: `Treinamento Quantitativo · PA (${banca})`,
              cargoOrigem: 'Carreiras Policiais e de Trânsito',
              ano: 2024 + (paIdx % 3),
              numeroOriginal: paIdx,
              disciplinaId: 'raciocinio-logico',
              topicoId: 'rlm-matematica-basica',
              topicoNome: 'Progressão Aritmética (Termo Geral)',
              enunciado: `Em um plano de fiscalização viária progressiva, uma equipe realizou ${a1} abordagens no 1º dia e aumentou a meta diária em ${r} abordagens a cada dia subsequente, formando uma Progressão Aritmética. Quantas abordagens serão realizadas exatamente no ${n}º dia?`,
              corretaTexto: `${an} abordagens`,
              corretaJust: `a_${n} = a_1 + (n - 1)·r = ${a1} + (${n} - 1)·${r} = ${a1} + ${(n - 1) * r} = ${an}.`,
              distratores: [
                { texto: `${erroN} abordagens`, just: `Esqueceu de subtrair 1 em (n - 1), calculando ${a1} + ${n}·${r}.` },
                { texto: `${erro2} abordagens`, just: `Multiplicou a razão por (n - 2) em vez de (n - 1).` },
                { texto: `${erro3} abordagens`, just: 'Aplicou multiplicação indevida do primeiro termo pelo número de dias.' },
              ],
              explicacao: `Pela fórmula do termo geral da PA: a_n = a_1 + (n − 1)·r = ${a1} + ${n - 1}·${r} = ${an} abordagens.`,
              conceitoChave: 'Termo Geral da PA: a_n = a_1 + (n - 1)·r.',
              armadilha: 'Usar n·r em vez de (n − 1)·r.',
              estrategia: 'Do 1º ao nº termo existem exatamente (n − 1) saltos de razão r.',
              dificuldade: 'Fácil',
              fonteUrl: 'https://www.cebraspe.org.br/concursos/',
              fonteNome: 'Treino Quantitativo — Progressões',
            })
          );
        } else {
          const erroSemDiv2 = (a1 + an) * n;
          const erroComN = a1 * n + (r * n * (n + 1)) / 2;
          const erroMedia = Math.round((a1 + an) / 2) * (n - 1);
          qs.push(
            criarMC({
              id: `gen-rlm-pa-${paIdx}`,
              concursoAlvo: TODAS_CARREIRAS,
              banca,
              concursoOrigem: `Treinamento Quantitativo · Soma de PA (${banca})`,
              cargoOrigem: 'Carreiras Policiais e de Trânsito',
              ano: 2024 + (paIdx % 3),
              numeroOriginal: paIdx,
              disciplinaId: 'raciocinio-logico',
              topicoId: 'rlm-matematica-basica',
              topicoNome: 'Progressão Aritmética (Soma dos Termos)',
              enunciado: `Durante um curso de formação policial, um candidato resolveu ${a1} questões no 1º dia de preparação e acrescentou ${r} questões a cada novo dia, mantendo essa progressão aritmética por ${n} dias consecutivos. Qual o total acumulado de questões resolvidas ao final dos ${n} dias?`,
              corretaTexto: `${sn} questões`,
              corretaJust: `a_${n} = ${a1} + ${n - 1}·${r} = ${an}; logo S_${n} = (${a1} + ${an})·${n} / 2 = ${sn}.`,
              distratores: [
                { texto: `${erroSemDiv2} questões`, just: 'Esqueceu de dividir o produto (a_1 + a_n)·n por 2.' },
                { texto: `${erroComN} questões`, just: 'Somou n aumentos completos, como se o 1º dia já tivesse o acréscimo da razão.' },
                { texto: `${erroMedia} questões`, just: 'Multiplicou a média dos extremos por (n - 1) em vez de n.' },
              ],
              explicacao: `Primeiro calcula-se o último dia: a_${n} = ${a1} + ${n - 1}·${r} = ${an}. Depois aplica-se S_${n} = (${a1} + ${an})·${n}/2 = ${sn} questões.`,
              conceitoChave: 'Soma da PA: S_n = (a_1 + a_n)·n / 2.',
              armadilha: 'Esquecer a divisão por 2 na fórmula de Gauss.',
              estrategia: 'Ache primeiro o último termo a_n, some com a_1, multiplique por n e divida por 2.',
              dificuldade: 'Médio',
              fonteUrl: 'https://www.cebraspe.org.br/concursos/',
              fonteNome: 'Treino Quantitativo — Progressões',
            })
          );
        }
      }
    }
  }

  // Regra de Três Inversa (Viaturas/Equipes × Dias/Horas) — 120 questões
  const eqBase = [4, 5, 6, 8, 9, 10];
  const tempoBase = [12, 15, 18, 20, 24];
  const fatores = [
    { multNum: 3, multDen: 2, desc: 'reforço de efetivo' },
    { multNum: 2, multDen: 1, desc: 'duplicação do efetivo' },
    { multNum: 1, multDen: 2, desc: 'redução pela metade do efetivo' },
    { multNum: 3, multDen: 1, desc: 'triplicação do efetivo' },
  ];
  let r3Idx = 0;
  for (const eq of eqBase) {
    for (const h of tempoBase) {
      for (const f of fatores) {
        const eqNova = (eq * f.multNum) / f.multDen;
        const hNovo = (h * f.multDen) / f.multNum;
        if (!Number.isInteger(eqNova) || !Number.isInteger(hNovo) || eqNova === eq) continue;
        r3Idx++;
        if (r3Idx > 120) break;
        const banca = BANCAS_PADRAO[r3Idx % BANCAS_PADRAO.length];
        const erroDireta = Math.round((h * eqNova) / eq);
        const erroSoma = Math.max(1, hNovo + 3);
        const erroSub = Math.max(1, hNovo - 2 === erroDireta ? hNovo + 5 : hNovo - 2);

        qs.push(
          criarMC({
            id: `gen-rlm-r3-${r3Idx}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca,
            concursoOrigem: `Treinamento Quantitativo · Proporcionalidade (${banca})`,
            cargoOrigem: 'Carreiras Policiais e de Trânsito',
            ano: 2024 + (r3Idx % 3),
            numeroOriginal: r3Idx,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'rlm-matematica-basica',
            topicoNome: 'Regra de Três Inversamente Proporcional',
            enunciado: `Para concluir a auditoria completa de um lote de autos de infração com o mesmo ritmo operacional, ${eq} agentes levam exatamente ${h} horas. Caso a chefia designe ${eqNova} agentes com a mesma produtividade (${f.desc}), em quantas horas o mesmo lote será auditado?`,
            corretaTexto: `${hNovo} horas`,
            corretaJust: `Grandezas inversamente proporcionais: ${eq} × ${h} = ${eqNova} × T ⇒ T = ${eq * h} / ${eqNova} = ${hNovo} horas.`,
            distratores: [
              { texto: `${erroDireta} horas`, just: 'Aplicou regra de três direta, invertendo a lógica de produtividade.' },
              { texto: `${erroSoma} horas`, just: 'Desvio aritmético na divisão do produto constante agentes × horas.' },
              { texto: `${erroSub} horas`, just: 'Não conserva o produto constante de homens-hora do lote.' },
            ],
            explicacao: `Quanto maior o número de agentes, menor será o tempo necessário para o mesmo lote (grandezas inversamente proporcionais). Mantendo o produto constante de homens-hora: ${eq} × ${h} = ${eqNova} × T ⇒ T = ${eq * h} / ${eqNova} = ${hNovo} horas.`,
            conceitoChave: 'Regra de Três Inversa: A1·B1 = A2·B2.',
            armadilha: 'Multiplicar cruzado como se agentes e prazo fossem diretamente proporcionais.',
            estrategia: 'Pergunte: "Mais agentes levam mais ou menos tempo?". Se menos, multiplique em linha reta.',
            dificuldade: 'Fácil',
            fonteUrl: 'https://www.cebraspe.org.br/concursos/',
            fonteNome: 'Treino Quantitativo — Proporcionalidade',
          })
        );
      }
      if (r3Idx >= 120) break;
    }
    if (r3Idx >= 120) break;
  }

  // Complemento Regra de Três Direta para garantir exatamente 120 neste bloco
  let r3Dir = 0;
  const taxas = [15, 18, 20, 24, 25, 30];
  const temposA = [4, 5, 6, 8];
  const temposB = [10, 12, 14, 15];
  for (const tx of taxas) {
    for (const ta of temposA) {
      for (const tb of temposB) {
        if (r3Idx >= 120) break;
        r3Idx++;
        r3Dir++;
        const prodA = tx * ta;
        const prodB = tx * tb;
        const banca = BANCAS_PADRAO[r3Idx % BANCAS_PADRAO.length];
        qs.push(
          criarMC({
            id: `gen-rlm-r3-${r3Idx}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca,
            concursoOrigem: `Treinamento Quantitativo · Regra de Três (${banca})`,
            cargoOrigem: 'Carreiras Policiais e de Trânsito',
            ano: 2024 + (r3Dir % 3),
            numeroOriginal: r3Idx,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'rlm-matematica-basica',
            topicoNome: 'Regra de Três Diretamente Proporcional',
            enunciado: `Um posto de fiscalização eletrônica processa ${prodA} consultas de placas em ${ta} minutos, em regime constante. Mantido o mesmo ritmo, quantas consultas serão processadas em ${tb} minutos?`,
            corretaTexto: `${prodB} consultas`,
            corretaJust: `Taxa = ${prodA}/${ta} = ${tx} consultas/min. Em ${tb} min: ${tx} × ${tb} = ${prodB} consultas.`,
            distratores: [
              { texto: `${prodB + tx} consultas`, just: 'Somou 1 minuto excedente ao total proporcional.' },
              { texto: `${Math.round((prodA * ta) / tb)} consultas`, just: 'Aplicou regra de três inversa em grandeza diretamente proporcional.' },
              { texto: `${prodB - tx} consultas`, just: 'Subestimou em 1 minuto o cálculo direto.' },
            ],
            explicacao: `Mais tempo gera proporcionalmente mais consultas no mesmo ritmo constante (grandezas diretamente proporcionais). Calculando a taxa unitária: ${prodA} / ${ta} = ${tx} consultas/min ⇒ em ${tb} min serão ${tx} × ${tb} = ${prodB} consultas.`,
            conceitoChave: 'Regra de Três Direta: razão constante y/x = k.',
            armadilha: 'Inverter a razão ao montar a proporção.',
            estrategia: 'Ache primeiro o valor unitário (para 1 minuto) e multiplique pelo tempo desejado.',
            dificuldade: 'Fácil',
            fonteUrl: 'https://www.cebraspe.org.br/concursos/',
            fonteNome: 'Treino Quantitativo — Proporcionalidade',
          })
        );
      }
    }
  }

  // =========================================================================
  // 3. ESTATÍSTICA PF — PROBABILIDADE UNIÃO (120) & ESCORE Z NORMAL (120) = 240
  // =========================================================================
  const pAs = [0.3, 0.35, 0.4, 0.45, 0.5, 0.55];
  const pBs = [0.25, 0.3, 0.35, 0.4];
  const pABs = [0.05, 0.08, 0.1, 0.12, 0.15, 0.18, 0.2];
  let probIdx = 0;

  for (const pA of pAs) {
    for (const pB of pBs) {
      for (const pAB of pABs) {
        if (pAB >= Math.min(pA, pB)) continue;
        const pUniao = Number((pA + pB - pAB).toFixed(2));
        if (pUniao >= 0.99) continue;
        probIdx++;
        if (probIdx > 120) break;

        const pSomaErr = Number(Math.min(0.99, pA + pB).toFixed(2));
        const pMaisErrRaw = Number(Math.min(0.99, pA + pB + pAB).toFixed(2));
        const pMaisErr = pMaisErrRaw === pSomaErr || pMaisErrRaw === pUniao
          ? Number(Math.max(0.05, pUniao - pAB).toFixed(2))
          : pMaisErrRaw;
        const pComp = Number((1 - pUniao).toFixed(2));
        const pCompColide = pComp === pUniao || pComp === pSomaErr || pComp === pMaisErr;
        const pProd = Number((pA * pB).toFixed(2));
        const pAlt3 = pCompColide
          ? (pProd !== pUniao && pProd !== pSomaErr && pProd !== pMaisErr ? pProd : Number(Math.max(0.05, pUniao - 0.15).toFixed(2)))
          : pComp;

        if (probIdx % 2 === 1) {
          qs.push(
            criarMC({
              id: `gen-est-prob-${probIdx}`,
              concursoAlvo: ['pf-agente', 'pcma-investigador'],
              banca: BANCAS_PADRAO[probIdx % BANCAS_PADRAO.length],
              concursoOrigem: 'Treinamento PF · Probabilidade da União',
              cargoOrigem: 'Agente / Escrivão / Papiloscopista PF',
              ano: 2024 + (probIdx % 3),
              numeroOriginal: probIdx,
              disciplinaId: 'estatistica-pf',
              topicoId: 'est-probabilidade',
              topicoNome: 'Probabilidade da União e Interseção de Eventos',
              enunciado: `Em uma triagem de inteligência policial, a probabilidade de um relatório conter alerta financeiro (evento A) é ${formatarNum(pA, 2)}, a de conter alerta aduaneiro (evento B) é ${formatarNum(pB, 2)} e a de conter ambos simultaneamente (A ∩ B) é ${formatarNum(pAB, 2)}. Qual é a probabilidade de o relatório apresentar pelo menos um dos dois alertas, ou seja, P(A ∪ B)?`,
              corretaTexto: `${formatarNum(pUniao, 2)} (ou ${Math.round(pUniao * 100)}%)`,
              corretaJust: `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${formatarNum(pA, 2)} + ${formatarNum(pB, 2)} − ${formatarNum(pAB, 2)} = ${formatarNum(pUniao, 2)}.`,
              distratores: [
                {
                  texto: `${formatarNum(pSomaErr, 2)} (ou ${Math.round(pSomaErr * 100)}%)`,
                  just: 'Esqueceu de subtrair a interseção P(A ∩ B), contando eventos simultâneos em duplicidade.',
                },
                {
                  texto: `${formatarNum(pMaisErr, 2)} (ou ${Math.round(pMaisErr * 100)}%)`,
                  just: pMaisErrRaw === pSomaErr || pMaisErrRaw === pUniao
                    ? 'Subtraiu a interseção duas vezes em vez de apenas uma.'
                    : 'Somou a interseção em vez de subtraí-la.',
                },
                {
                  texto: `${formatarNum(pAlt3, 2)} (ou ${Math.round(pAlt3 * 100)}%)`,
                  just: pCompColide
                    ? 'Aplicou fórmula incompatível com o axioma da adição P(A) + P(B) − P(A ∩ B).'
                    : 'Calculou o evento complementar (nenhum alerta) em vez da união.',
                },
              ],
              explicacao: `Pelo teorema da soma de probabilidades (inclusão-exclusão), é indispensável descontar a interseção contada em dobro: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${formatarNum(pA, 2)} + ${formatarNum(pB, 2)} − ${formatarNum(pAB, 2)} = ${formatarNum(pUniao, 2)}.`,
              conceitoChave: 'Regra da Adição: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
              armadilha: 'Somar P(A) + P(B) como se os eventos fossem mutuamente exclusivos.',
              estrategia: 'Sempre desconte a interseção quando P(A ∩ B) > 0.',
              dificuldade: 'Médio',
              fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
              fonteNome: 'Treino Estatística PF — Probabilidade',
            })
          );
        } else {
          const ehCorreta = probIdx % 4 === 0;
          const valorAfirmado = ehCorreta ? pComp : pUniao;
          qs.push(
            criarCE({
              id: `gen-est-prob-${probIdx}`,
              concursoAlvo: ['pf-agente', 'pcma-investigador'],
              concursoOrigem: 'Treinamento CEBRASPE · PF Estatística',
              cargoOrigem: 'Agente / Escrivão PF',
              ano: 2024 + (probIdx % 3),
              numeroOriginal: probIdx,
              disciplinaId: 'estatistica-pf',
              topicoId: 'est-probabilidade',
              topicoNome: 'Probabilidade Complementar e União',
              enunciado: `Em uma auditoria estatística com P(A) = ${formatarNum(pA, 2)}, P(B) = ${formatarNum(pB, 2)} e P(A ∩ B) = ${formatarNum(pAB, 2)}, julgue o item: a probabilidade de NÃO ocorrer nenhum dos dois eventos A ou B é exatamente igual a ${formatarNum(valorAfirmado, 2)}.`,
              gabarito: ehCorreta ? 'C' : 'E',
              explicacao: `P(A ∪ B) = ${formatarNum(pUniao, 2)}. Portanto, a probabilidade de não ocorrer nenhum dos dois eventos é 1 − P(A ∪ B) = ${formatarNum(pComp, 2)}.`,
              justC: ehCorreta
                ? `CERTO. 1 − (${formatarNum(pA, 2)} + ${formatarNum(pB, 2)} − ${formatarNum(pAB, 2)}) = ${formatarNum(pComp, 2)}.`
                : `ERRADO. O valor ${formatarNum(valorAfirmado, 2)} corresponde a P(A ∪ B), e não ao seu complementar (${formatarNum(pComp, 2)}).`,
              justE: !ehCorreta
                ? `ERRADO (Gabarito). O complementar vale ${formatarNum(pComp, 2)}.`
                : 'INCORRETO marcar Errado; o complementar foi obtido corretamente.',
              conceitoChave: 'Complementar da União: P((A ∪ B)^c) = 1 − P(A ∪ B).',
              armadilha: 'Confundir a probabilidade da união com a probabilidade de nenhum evento ocorrer.',
              estrategia: 'Calcule P(A ∪ B) primeiro e subtraia de 1 ao ler "nenhum dos dois".',
              dificuldade: 'Médio',
              fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
              fonteNome: 'Treino Estatística PF — CEBRASPE',
            })
          );
        }
      }
      if (probIdx >= 120) break;
    }
    if (probIdx >= 120) break;
  }

  // Z-Score Normal Padrão — 120 questões (60 MC + 60 CE)
  const mus = [50, 60, 70, 80, 100, 120];
  const sigmas = [4, 5, 8, 10];
  const zs = [-2.5, -1.5, 1.5, 2.0, 2.5];
  let zIdx = 0;

  for (const mu of mus) {
    for (const sigma of sigmas) {
      for (const z of zs) {
        zIdx++;
        const x = mu + z * sigma;
        const zOposto = -z;
        const zSemDesvio = Number(((x - mu) / (sigma * sigma)).toFixed(2));
        const zSoma = Number(((x + mu) / sigma).toFixed(2));

        if (zIdx % 2 === 1) {
          qs.push(
            criarMC({
              id: `gen-est-zscore-${zIdx}`,
              concursoAlvo: ['pf-agente', 'pcma-investigador'],
              banca: BANCAS_PADRAO[zIdx % BANCAS_PADRAO.length],
              concursoOrigem: 'Treinamento PF · Distribuição Normal Padrão',
              cargoOrigem: 'Agente / Escrivão PF',
              ano: 2024 + (zIdx % 3),
              numeroOriginal: zIdx,
              disciplinaId: 'estatistica-pf',
              topicoId: 'est-distribuicoes-inferencia',
              topicoNome: 'Padronização na Distribuição Normal (Escore Z)',
              enunciado: `Suponha que o tempo de resposta de um sistema pericial siga distribuição normal com média μ = ${mu} e desvio-padrão σ = ${sigma}. Qual é o valor do escore padronizado Z correspondente a uma observação X = ${formatarNum(x, 1)}?`,
              corretaTexto: `Z = ${formatarNum(z, 2)}`,
              corretaJust: `Z = (X − μ) / σ = (${formatarNum(x, 1)} − ${mu}) / ${sigma} = ${formatarNum(z, 2)}.`,
              distratores: [
                { texto: `Z = ${formatarNum(zOposto, 2)}`, just: 'Inverteu o numerador para (μ − X), trocando o sinal de Z.' },
                { texto: `Z = ${formatarNum(zSemDesvio, 2)}`, just: 'Dividiu pela variância σ² em vez do desvio-padrão σ.' },
                { texto: `Z = ${formatarNum(zSoma, 2)}`, just: 'Somou X + μ em vez de subtrair X − μ.' },
              ],
              explicacao: `Na padronização para a distribuição Normal Padrão Z ~ N(0, 1), divide-se o desvio em relação à média pelo desvio-padrão σ (nunca pela variância σ²): Z = (X − μ) / σ = (${formatarNum(x, 1)} − ${mu}) / ${sigma} = ${formatarNum(z, 2)}.`,
              conceitoChave: 'Escore Z = (X − μ) / σ (divide pelo desvio-padrão, nunca pela variância).',
              armadilha: 'Dividir pela variância σ² ou trocar o sinal de (X − μ).',
              estrategia: 'Se X > μ, Z é positivo; se X < μ, Z é negativo. Depois divida |X − μ| por σ.',
              dificuldade: 'Médio',
              fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
              fonteNome: 'Treino Estatística PF — Normal Padrão',
            })
          );
        } else {
          const ehCorreta = zIdx % 4 === 0;
          const xAfirmado = ehCorreta ? x : mu - z * sigma;
          qs.push(
            criarCE({
              id: `gen-est-zscore-${zIdx}`,
              concursoAlvo: ['pf-agente', 'pcma-investigador'],
              concursoOrigem: 'Treinamento CEBRASPE · PF Normal Padrão',
              cargoOrigem: 'Agente / Escrivão PF',
              ano: 2024 + (zIdx % 3),
              numeroOriginal: zIdx,
              disciplinaId: 'estatistica-pf',
              topicoId: 'est-distribuicoes-inferencia',
              topicoNome: 'Distribuição Normal — Conversão Z para X',
              enunciado: `Considere uma variável aleatória X ~ N(μ = ${mu}, σ² = ${sigma * sigma}). Julgue o item: uma observação situada exatamente no escore padronizado Z = ${formatarNum(z, 2)} corresponde ao valor bruto X = ${formatarNum(xAfirmado, 1)}.`,
              gabarito: ehCorreta ? 'C' : 'E',
              explicacao: `Na notação X ~ N(μ, σ²), o segundo parâmetro (${sigma * sigma}) é a variância, logo o desvio-padrão vale σ = √${sigma * sigma} = ${sigma}. Convertendo o escore padronizado para a escala original: X = μ + Z·σ = ${mu} + (${formatarNum(z, 2)})·${sigma} = ${formatarNum(x, 1)}.`,
              justC: ehCorreta
                ? `CERTO. Extraindo σ = √${sigma * sigma} = ${sigma}, obtém-se X = ${formatarNum(x, 1)}.`
                : `ERRADO. O valor exato é X = ${formatarNum(x, 1)}, e não ${formatarNum(xAfirmado, 1)}.`,
              justE: !ehCorreta
                ? `ERRADO (Gabarito). O sinal de Z foi invertido no enunciado; o correto é ${formatarNum(x, 1)}.`
                : 'INCORRETO marcar Errado; X = μ + Z·σ confere exatamente.',
              conceitoChave: 'Na notação N(μ, σ²), o segundo parâmetro costuma ser a variância: extraia √σ² para obter σ.',
              armadilha: 'Usar σ² diretamente em X = μ + Z·σ sem tirar a raiz quadrada.',
              estrategia: 'Identifique imediatamente σ = √σ² e calcule X = μ + Z·σ.',
              dificuldade: 'Difícil',
              fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
              fonteNome: 'Treino Estatística PF — CEBRASPE',
            })
          );
        }
      }
    }
  }

  // =========================================================================
  // 4. TI AVANÇADA & INFORMÁTICA — BINÁRIO (60), HEX (60), REDES/MB (120) = 240
  // =========================================================================
  for (let i = 0; i < 60; i++) {
    const dec = 19 + i * 4; // 19 até 255
    const bin = dec.toString(2).padStart(8, '0');
    const err1 = (dec ^ 1).toString(2).padStart(8, '0');
    const err2 = (dec ^ 4).toString(2).padStart(8, '0');
    const err3 = (dec ^ 16).toString(2).padStart(8, '0');
    const banca = BANCAS_PADRAO[i % BANCAS_PADRAO.length];

    qs.push(
      criarMC({
        id: `gen-ti-bin-${i + 1}`,
        concursoAlvo: ['pf-agente', 'pcma-investigador'],
        banca,
        concursoOrigem: `Treinamento TI · Sistemas de Numeração (${banca})`,
        cargoOrigem: 'Agente PF / Investigador PCMA',
        ano: 2024 + (i % 3),
        numeroOriginal: i + 1,
        disciplinaId: 'ti-avancada-pf',
        topicoId: 'ti-redes-seguranca-pf',
        topicoNome: 'Conversão Decimal para Binário (8 bits / Octeto IPv4)',
        enunciado: `Na análise de um octeto de endereço IPv4 em formato decimal igual a ${dec}, qual é a representação exata desse valor em binário de 8 bits?`,
        corretaTexto: bin,
        corretaJust: `Decompondo ${dec} em potências de 2 (128, 64, 32, 16, 8, 4, 2, 1), obtém-se exatamente ${bin}.`,
        distratores: [
          { texto: err1, just: `Equivale ao decimal ${dec ^ 1}, e não ${dec}.` },
          { texto: err2, just: `Equivale ao decimal ${dec ^ 4}, alterando o bit de peso 4.` },
          { texto: err3, just: `Equivale ao decimal ${dec ^ 16}, alterando o bit de peso 16.` },
        ],
        explicacao: `Cada bit de um octeto representa as potências 128, 64, 32, 16, 8, 4, 2 e 1. Somando os bits 1 de ${bin}, chega-se a ${dec}.`,
        conceitoChave: 'Pesos do octeto IPv4: 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1.',
        armadilha: 'Errar o bit menos significativo (ímpar sempre termina em 1; par sempre termina em 0).',
        estrategia: 'Cheque primeiro a paridade (último bit) e subtraia sucessivamente as potências de 2.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'Treino TI Avançada PF — Redes/Binário',
      })
    );
  }

  for (let i = 0; i < 60; i++) {
    const dec = 26 + i * 3; // 26 até 203
    const hex = dec.toString(16).toUpperCase().padStart(2, '0');
    const alto = Math.floor(dec / 16);
    const baixo = dec % 16;
    const vistos = new Set([dec]);
    const distratores = [
      { valor: alto * 10 + baixo, just: 'Multiplicou o dígito da esquerda por 10, como na base decimal, em vez de 16.' },
      { valor: alto + baixo, just: 'Somou os dois dígitos sem aplicar o peso 16 ao da esquerda.' },
      { valor: baixo * 16 + alto, just: 'Inverteu os dígitos: aplicou o peso 16 ao da direita.' },
      { valor: dec + 16, just: 'Contou uma unidade a mais no dígito da esquerda, que vale 16.' },
      { valor: dec - 16, just: 'Contou uma unidade a menos no dígito da esquerda, que vale 16.' },
    ]
      .filter((d) => !vistos.has(d.valor) && vistos.add(d.valor))
      .slice(0, 3)
      .map((d) => ({ texto: `${d.valor}`, just: d.just }));
    const banca = BANCAS_PADRAO[(i + 2) % BANCAS_PADRAO.length];

    qs.push(
      criarMC({
        id: `gen-ti-hex-${i + 1}`,
        concursoAlvo: ['pf-agente', 'pcma-investigador'],
        banca,
        concursoOrigem: `Treinamento TI · Base Hexadecimal (${banca})`,
        cargoOrigem: 'Agente PF / Perícia / PCMA',
        ano: 2024 + (i % 3),
        numeroOriginal: i + 1,
        disciplinaId: 'ti-avancada-pf',
        topicoId: 'ti-redes-seguranca-pf',
        topicoNome: 'Conversão Hexadecimal para Decimal (Forense / MAC / IPv6)',
        enunciado: `Durante uma perícia digital em cabeçalho de pacote de rede, o perito encontrou o byte hexadecimal 0x${hex}. Qual é o valor equivalente desse byte na base decimal?`,
        corretaTexto: `${dec}`,
        corretaJust: `Na base 16, 0x${hex} = ${Math.floor(dec / 16)} × 16 + ${dec % 16} = ${dec}.`,
        distratores,
        explicacao: `Em hexadecimal (base 16), A=10, B=11, C=12, D=13, E=14 e F=15. Assim, 0x${hex} = (${Math.floor(dec / 16)} × 16) + ${dec % 16} = ${dec}.`,
        conceitoChave: 'Byte Hex XY = X·16 + Y (com A=10, B=11, C=12, D=13, E=14, F=15).',
        armadilha: 'Multiplicar o primeiro dígito por 10 em vez de 16.',
        estrategia: 'Multiplique o dígito da esquerda por 16 e some o dígito da direita.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'Treino TI Avançada PF — Hexadecimal',
      })
    );
  }

  // Informática — Taxa de Transmissão Mbps -> MB/s (60) e Armazenamento Binário IEC (60)
  const mbpsList = [8, 16, 24, 40, 48, 80, 100, 120, 160, 200];
  const segList = [10, 20, 30, 40, 50, 60];
  let netIdx = 0;
  for (const mbps of mbpsList) {
    for (const seg of segList) {
      netIdx++;
      const mbPorSeg = mbps / 8;
      const totalMB = mbPorSeg * seg;
      const banca = BANCAS_PADRAO[netIdx % BANCAS_PADRAO.length];
      qs.push(
        criarMC({
          id: `gen-inf-net-${netIdx}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca,
          concursoOrigem: `Treinamento Informática · Redes e Banda (${banca})`,
          cargoOrigem: 'Carreiras Policiais e de Trânsito',
          ano: 2024 + (netIdx % 3),
          numeroOriginal: netIdx,
          disciplinaId: 'informatica',
          topicoId: 'inf-redes-internet-nuvem',
          topicoNome: 'Taxa de Transferência (bits vs Bytes)',
          enunciado: `Uma delegacia opera com link de internet de taxa efetiva constante de ${mbps} Mbps (megabits por segundo). Desprezando sobrecarga de protocolo, qual o volume máximo de dados em megabytes (MB) transferido em ${seg} segundos?`,
          corretaTexto: `${formatarNum(totalMB, 1)} MB`,
          corretaJust: `Como 1 Byte = 8 bits, ${mbps} Mbps = ${formatarNum(mbPorSeg, 1)} MB/s. Em ${seg} s: ${formatarNum(mbPorSeg, 1)} × ${seg} = ${formatarNum(totalMB, 1)} MB.`,
          distratores: [
            { texto: `${formatarNum(mbps * seg, 1)} MB`, just: 'Esqueceu de dividir por 8 para converter megabits (Mb) em megabytes (MB).' },
            { texto: `${formatarNum(totalMB / 2, 1)} MB`, just: 'Dividiu por 16 em vez de 8.' },
            { texto: `${formatarNum(totalMB * 2, 1)} MB`, just: 'Dividiu por 4 em vez de 8.' },
          ],
          explicacao: `B (maiúsculo) indica Byte e b (minúsculo) indica bit (1 Byte = 8 bits). Logo, (${mbps} / 8) × ${seg} = ${formatarNum(totalMB, 1)} MB.`,
          conceitoChave: '1 Byte (B) = 8 bits (b) ⇒ MB/s = Mbps ÷ 8.',
          armadilha: 'Multiplicar diretamente Mbps por segundos achando que o resultado já está em Megabytes.',
          estrategia: 'Viu "b" minúsculo (Mbps) pedindo "B" maiúsculo (MB)? Divida por 8 imediatamente.',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/',
          fonteNome: 'Treino Informática — Redes e Medidas',
        })
      );
    }
  }

  const qtdsGB = [2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64];
  const tamArqMB = [128, 256, 512, 1024];
  let memIdx = 0;
  for (const gb of qtdsGB) {
    for (const arq of tamArqMB) {
      memIdx++;
      const totalMB = gb * 1024;
      const qtdArq = totalMB / arq;
      const banca = BANCAS_PADRAO[memIdx % BANCAS_PADRAO.length];
      const fmtArq = (v: number) => (v === 1 ? '1 arquivo' : `${v} arquivos`);
      const dDec = Math.floor((gb * 1000) / arq);
      const dMetadeRaw = Math.max(1, qtdArq / 2);
      const dMetade = dMetadeRaw === dDec || dMetadeRaw === qtdArq || !Number.isInteger(dMetadeRaw) ? qtdArq + 1 : dMetadeRaw;
      qs.push(
        criarMC({
          id: `gen-inf-mem-${memIdx}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca,
          concursoOrigem: `Treinamento Informática · Armazenamento (${banca})`,
          cargoOrigem: 'Carreiras Policiais e de Trânsito',
          ano: 2024 + (memIdx % 3),
          numeroOriginal: memIdx,
          disciplinaId: 'informatica',
          topicoId: 'inf-sistemas-arquivos',
          topicoNome: 'Unidades de Armazenamento Binário (1.024)',
          enunciado: `Considerando o padrão binário adotado por sistemas operacionais (1 GiB = 1.024 MiB), quantos arquivos de vídeo de câmeras corporais com tamanho exato de ${arq} MiB cabem integralmente em uma mídia com ${gb} GiB livres?`,
          corretaTexto: fmtArq(qtdArq),
          corretaJust: `${gb} GiB = ${gb} × 1.024 = ${totalMB} MiB. Dividindo por ${arq} MiB, obtém-se ${fmtArq(qtdArq)}.`,
          distratores: [
            { texto: fmtArq(dDec), just: 'Usou fator decimal 1.000 em vez do fator binário 1.024 especificado no enunciado.' },
            { texto: fmtArq(qtdArq * 2), just: 'Dobrou o resultado, como se a mídia tivesse o dobro do espaço.' },
            {
              texto: fmtArq(dMetade),
              just: dMetade === qtdArq + 1
                ? 'Contou um arquivo a mais, que já não cabe no espaço disponível.'
                : 'Dividiu o resultado por dois sem motivo.',
            },
          ],
          explicacao: `No padrão binário (IEC / sistemas operacionais), 1 GiB = 1.024 MiB. Assim, (${gb} × 1.024) ÷ ${arq} = ${qtdArq} arquivos.`,
          conceitoChave: 'Escala Binária: 1 KiB = 1.024 B | 1 MiB = 1.024 KiB | 1 GiB = 1.024 MiB.',
          armadilha: 'Multiplicar por 1.000 quando a banca especifica padrão binário (GiB/MiB).',
          estrategia: 'Como 1.024 é múltiplo de 128, 256 e 512, simplifique 1.024 ÷ tamanho primeiro e multiplique pelos GiB.',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/',
          fonteNome: 'Treino Informática — Armazenamento',
        })
      );
    }
  }

  // =========================================================================
  // 5. CONTABILIDADE DRE (120) & TRÂNSITO PARADA (144) + REINCIDÊNCIA (60) = 324
  // =========================================================================
  const receitas = [100000, 150000, 200000, 250000, 300000];
  const cmvPcts = [0.4, 0.5, 0.6];
  const despOpList = [15000, 20000, 25000, 30000];
  const irList = [0.15, 0.2];
  let dreIdx = 0;

  for (const rec of receitas) {
    for (const cmvPct of cmvPcts) {
      for (const desp of despOpList) {
        for (const ir of irList) {
          dreIdx++;
          const cmv = rec * cmvPct;
          const lucroBruto = rec - cmv;
          const lair = lucroBruto - desp;
          const imposto = lair * ir;
          const lucroLiquido = lair - imposto;
          const banca = BANCAS_PADRAO[dreIdx % BANCAS_PADRAO.length];

          qs.push(
            criarMC({
              id: `gen-cont-dre-${dreIdx}`,
              concursoAlvo: ['pf-agente', 'pcma-investigador'],
              banca,
              concursoOrigem: `Treinamento Contabilidade PF · DRE (${banca})`,
              cargoOrigem: 'Agente / Escrivão / Delegado PF',
              ano: 2024 + (dreIdx % 3),
              numeroOriginal: dreIdx,
              disciplinaId: 'contabilidade-pf',
              topicoId: 'cont-dre-resultado',
              topicoNome: 'Apuração da DRE (Lucro Bruto, LAIR e Lucro Líquido)',
              enunciado: `Em uma perícia contábil da Polícia Federal, apurou-se que determinada sociedade apresentou Receita Líquida de R$ ${formatarReais(rec)}, Custo das Mercadorias Vendidas (CMV) de R$ ${formatarReais(cmv)}, Despesas Operacionais totais de R$ ${formatarReais(desp)} e alíquota de IRPJ/CSLL de ${Math.round(ir * 100)}% sobre o LAIR (sem adições/exclusões). Qual foi o Lucro Líquido do exercício?`,
              corretaTexto: `R$ ${formatarReais(lucroLiquido)}`,
              corretaJust: `Lucro Bruto = R$ ${formatarReais(lucroBruto)}; LAIR = R$ ${formatarReais(lair)}; Imposto (${Math.round(ir * 100)}%) = R$ ${formatarReais(imposto)}; Lucro Líquido = R$ ${formatarReais(lucroLiquido)}.`,
              distratores: [
                { texto: `R$ ${formatarReais(lair)}`, just: 'Corresponde ao LAIR (antes da dedução do imposto de renda).' },
                { texto: `R$ ${formatarReais(lucroBruto)}`, just: 'Corresponde ao Lucro Bruto, sem abater despesas operacionais nem tributos.' },
                { texto: `R$ ${formatarReais(lair - rec * ir)}`, just: 'Aplicou a alíquota do imposto sobre a Receita Líquida em vez do LAIR.' },
              ],
              explicacao: `Estrutura da DRE (Art. 187 Lei 6.404/76): Receita Líquida (${formatarReais(rec)}) − CMV (${formatarReais(cmv)}) = Lucro Bruto (${formatarReais(lucroBruto)}) − Despesas Op. (${formatarReais(desp)}) = LAIR (${formatarReais(lair)}) − Tributos (${formatarReais(imposto)}) = Lucro Líquido de R$ ${formatarReais(lucroLiquido)}.`,
              conceitoChave: 'DRE: Receita Líquida − CMV = Lucro Bruto − Desp. Op. = LAIR − IR/CSLL = Lucro Líquido.',
              armadilha: 'Calcular o imposto de renda sobre a receita ou sobre o lucro bruto em vez do LAIR.',
              estrategia: 'Monte a escada vertical da DRE linha a linha até chegar ao LAIR e só então desconte o IR.',
              dificuldade: 'Médio',
              fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
              fonteNome: 'Lei nº 6.404/1976 (Art. 187) — DRE',
            })
          );
        }
      }
    }
  }

  // Trânsito — Direção Defensiva: Distância de Reação e Parada Total (144 questões)
  const velsKmh = [36, 54, 72, 90, 108, 126]; // exatos 10, 15, 20, 25, 30, 35 m/s
  const tReacoes = [0.6, 0.8, 1.0, 1.2, 1.5, 2.0];
  const dFrenagens = [12, 18, 25, 34];
  let ddIdx = 0;

  for (const vKmh of velsKmh) {
    const vMs = vKmh / 3.6;
    for (const t of tReacoes) {
      for (const dFren of dFrenagens) {
        ddIdx++;
        const dReac = Number((vMs * t).toFixed(1));
        const dParada = Number((dReac + dFren).toFixed(1));
        const banca = BANCAS_PADRAO[ddIdx % BANCAS_PADRAO.length];

        qs.push(
          criarMC({
            id: `gen-dd-parada-${ddIdx}`,
            concursoAlvo: [...TRANSITO_TODOS, 'pmma-soldado', 'gmi-imperatriz'],
            banca,
            concursoOrigem: `Treinamento Trânsito · Direção Defensiva (${banca})`,
            cargoOrigem: 'Agente de Trânsito / Policial Rodoviário / GMI',
            ano: 2024 + (ddIdx % 3),
            numeroOriginal: ddIdx,
            disciplinaId: 'contran-mbft',
            topicoId: 'contran-direcao-defensiva',
            topicoNome: 'Distância de Reação, Frenagem e Parada Total',
            enunciado: `Em análise técnica de direção defensiva, um veículo trafega a ${vKmh} km/h (${vMs} m/s). Sabendo que o tempo de reação do condutor até acionar o freio foi de ${formatarNum(t, 1)} s e que a distância de frenagem do veículo nessa via é de ${dFren} metros, qual será a DISTÂNCIA DE PARADA TOTAL?`,
            corretaTexto: `${formatarNum(dParada, 1)} metros`,
            corretaJust: `Distância de Reação = ${vMs} × ${formatarNum(t, 1)} = ${formatarNum(dReac, 1)} m. Distância de Parada = ${formatarNum(dReac, 1)} + ${dFren} = ${formatarNum(dParada, 1)} m.`,
            distratores: [
              { texto: `${formatarNum(dReac, 1)} metros`, just: 'Corresponde apenas à distância de reação, desconsiderando a frenagem.' },
              dReac === dFren
                ? { texto: `${formatarNum(dParada + dReac, 1)} metros`, just: 'Somou a distância de reação em duplicidade à distância de parada.' }
                : { texto: `${formatarNum(dFren, 1)} metros`, just: 'Considerou apenas a distância de frenagem após o acionamento do pedal.' },
              { texto: `${formatarNum(vKmh * t + dFren, 1)} metros`, just: 'Misturou km/h com segundos sem converter a velocidade para m/s (÷ 3,6).' },
            ],
            explicacao: `Na Direção Defensiva (Manual SENATRAN), Distância de Parada = Distância de Reação + Distância de Frenagem. Como ${vKmh} km/h = ${vMs} m/s, D_reação = ${vMs}×${formatarNum(t, 1)} = ${formatarNum(dReac, 1)} m ⇒ D_parada = ${formatarNum(dParada, 1)} m.`,
            conceitoChave: 'D_parada = D_reação + D_frenagem (sempre converter km/h ÷ 3,6 = m/s).',
            armadilha: 'Responder apenas a distância de reação ou esquecer de converter km/h para m/s.',
            estrategia: 'Converta km/h ÷ 3,6, multiplique pelo tempo de reação e some a distância de frenagem.',
            dificuldade: 'Médio',
            fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
            fonteNome: 'Manual de Direção Defensiva SENATRAN / CTB',
          })
        );
      }
    }
  }

  // Trânsito CTB — Reincidência em 12 meses (6 infrações × 10 variações = 60 questões)
  const reincCtb = [
    { art: 'Art. 165', conduta: 'dirigir sob a influência de álcool ou substância psicoativa', fatorBase: 10, med: 'retenção do veículo e recolhimento do documento de habilitação' },
    { art: 'Art. 165-A', conduta: 'recusar-se a ser submetido a teste do etilômetro, exame clínico ou perícia', fatorBase: 10, med: 'retenção do veículo e recolhimento do documento de habilitação' },
    { art: 'Art. 173', conduta: 'disputar corrida (racha) em via pública', fatorBase: 10, med: 'recolhimento do documento de habilitação e remoção do veículo' },
    { art: 'Art. 174', conduta: 'promover na via competição, eventos organizados ou exibição sem permissão', fatorBase: 10, med: 'recolhimento do documento de habilitação e remoção do veículo' },
    { art: 'Art. 175', conduta: 'utilizar-se de veículo para demonstrar ou exibir manobra perigosa (arrancada brusca / derrapagem)', fatorBase: 10, med: 'recolhimento do documento de habilitação e remoção do veículo' },
    { art: 'Art. 203, V', conduta: 'ultrapassar pela contramão onde houver linha dupla contínua amarela', fatorBase: 5, med: 'autuação gravíssima com fator multiplicador (sem remoção obrigatória)' },
  ];
  const mesesCenarios = [
    { meses: 2, reinc: true },
    { meses: 4, reinc: true },
    { meses: 6, reinc: true },
    { meses: 9, reinc: true },
    { meses: 11, reinc: true },
    { meses: 13, reinc: false },
    { meses: 15, reinc: false },
    { meses: 18, reinc: false },
    { meses: 20, reinc: false },
    { meses: 24, reinc: false },
  ];
  let rcIdx = 0;

  for (const inf of reincCtb) {
    const baseVal = 293.47 * inf.fatorBase;
    const dobroVal = baseVal * 2;
    for (const cen of mesesCenarios) {
      rcIdx++;
      const valorCorreto = cen.reinc ? dobroVal : baseVal;
      const valorErrado = cen.reinc ? baseVal : dobroVal;
      const banca = BANCAS_PADRAO[rcIdx % BANCAS_PADRAO.length];

      qs.push(
        criarMC({
          id: `gen-ctb-reinc-${rcIdx}`,
          concursoAlvo: [...TRANSITO_TODOS, 'pmma-soldado', 'gmi-imperatriz'],
          banca,
          concursoOrigem: `Treinamento CTB · Reincidência (${banca})`,
          cargoOrigem: 'Agente de Trânsito (Imperatriz / Nacional)',
          ano: 2025 + (rcIdx % 2),
          numeroOriginal: rcIdx,
          disciplinaId: 'ctb-especifica',
          topicoId: 'ctb-infracoes-penalidades',
          topicoNome: `Reincidência em 12 Meses — ${inf.art} do CTB`,
          enunciado: `Um condutor foi autuado por ${inf.conduta} (${inf.art} do CTB — multa gravíssima multiplicada por ${inf.fatorBase}, valor-base R$ ${formatarReais(baseVal)}). Após exatamente ${cen.meses} meses, voltou a praticar a mesma infração. Quanto ao valor da multa pecuniária na segunda autuação, assinale a alternativa correta:`,
          corretaTexto: cen.reinc
            ? `Aplica-se em dobro a multa: R$ ${formatarReais(dobroVal)} (reincidência dentro de 12 meses).`
            : `Aplica-se o valor simples: R$ ${formatarReais(baseVal)} (pois já transcorreram mais de 12 meses).`,
          corretaJust: cen.reinc
            ? `Como o intervalo foi de ${cen.meses} meses (≤ 12 meses), incide a dobra legal da multa (${inf.fatorBase * 2}× R$ 293,47 = R$ ${formatarReais(dobroVal)}).`
            : `A dobra prevista no ${inf.art} do CTB exige reincidência no prazo de até 12 meses; decorridos ${cen.meses} meses, aplica-se o valor simples.`,
          distratores: [
            {
              texto: cen.reinc
                ? `Mantém-se o valor simples de R$ ${formatarReais(valorErrado)}, pois o CTB não dobra multas gravíssimas.`
                : `Aplica-se em dobro a multa (R$ ${formatarReais(valorErrado)}), pois a reincidência no CTB conta em 24 meses.`,
              just: cen.reinc
                ? `O ${inf.art} do CTB manda aplicar em dobro a multa na reincidência em até 12 meses, mesmo sendo gravíssima.`
                : 'O prazo de reincidência que dobra a multa nesses artigos do CTB é de 12 meses, e não de 24.',
            },
            {
              texto: `Aplica-se o triplo da multa (R$ ${formatarReais(baseVal * 3)}), cumulativamente com advertência escrita.`,
              just: 'Não existe triplicação automática nem advertência por escrito para infração gravíssima (Art. 267 CTB limita advertência a leve/média).',
            },
            {
              texto: 'Converte-se obrigatoriamente em advertência por escrito por força do Art. 267 do CTB.',
              just: 'O Art. 267 do CTB aplica-se exclusivamente a infrações de natureza LEVE ou MÉDIA sem reincidência em 12 meses.',
            },
          ],
          explicacao: `No ${inf.art} do CTB, a multa-base é gravíssima ×${inf.fatorBase} (R$ ${formatarReais(baseVal)}) e aplica-se em dobro (R$ ${formatarReais(dobroVal)}) em caso de reincidência no período de até 12 meses. Medida administrativa correlata: ${inf.med}.`,
          conceitoChave: `${inf.art} CTB: multa ×${inf.fatorBase} (dobra em reincidência ≤ 12 meses).`,
          armadilha: 'Confundir o prazo de 12 meses do CTB com 24 meses ou esquecer o fator multiplicador.',
          estrategia: 'Verifique sempre se o intervalo entre as duas infrações é ≤ 12 meses.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
          fonteNome: `CTB — ${inf.art} (Reincidência em 12 meses)`,
        })
      );
    }
  }

  return qs;
}
