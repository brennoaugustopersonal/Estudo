import { Questao } from '../types';
import { criarCE, criarMC, formatarNum, formatarReais } from './questionEngineHelpers';

export function gerarQuestoesContabilidadeEstatistica(): Questao[] {
  const out: Questao[] = [];
  let seq = 4000;
  const bancas = ['CEBRASPE / CESPE', 'FGV', 'FCC', 'VUNESP', 'IBFC', 'FSADU - Fundação Sousândrade'];

  // =========================================================================
  // 4. CONTABILIDADE GERAL PF (Bloco III — ~900 questões matematicamente exatas)
  // =========================================================================

  // 4A. Equação Patrimonial (A = P + PL & Situação Líquida) — 120 × 2 = 240
  const ativosBase = [120000, 150000, 180000, 210000, 240000, 275000, 320000, 360000, 400000, 450000, 520000, 600000];
  const passivosPerc = [0.3, 0.45, 0.6, 0.75, 0.9, 1.0, 1.15, 1.25, 1.35, 1.5];
  const nomeSit = (v: number) => (v > 0 ? 'situação líquida positiva' : v === 0 ? 'situação líquida nula' : 'passivo a descoberto');
  for (let ai = 0; ai < ativosBase.length; ai++) {
    const ativo = ativosBase[ai];
    for (let pi = 0; pi < passivosPerc.length; pi++) {
      const passivo = Math.round(ativo * passivosPerc[pi]);
      const pl = ativo - passivo;
      const situacao =
        pl > 0
          ? 'Situação Líquida Positiva (Ativa / Superavitária)'
          : pl === 0
          ? 'Situação Líquida Nula (Compensada / Equilibrada)'
          : 'Situação Líquida Negativa (Passivo a Descoberto)';
      const banca = bancas[(ai + pi) % bancas.length];

      out.push(
        criarMC({
          id: `eng-contab-eq-mc-${ai}-${pi}`,
          concursoAlvo: ['pf-agente', 'pcma-investigador'],
          banca,
          concursoOrigem: `Contabilidade PF (Equação Patrimonial) — ${banca}`,
          cargoOrigem: 'Agente / Escrivão de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'contabilidade-pf',
          topicoId: 'contab-patrimonio-equacao',
          topicoNome: 'Equação Fundamental do Patrimônio e Situações Líquidas',
          enunciado: `Em perícia contábil policial, apurou-se que determinada empresa possui Ativo Total de R$ ${formatarReais(ativo)} e Passivo Exigível de R$ ${formatarReais(passivo)}. Pela Equação Fundamental do Patrimônio (A = P + PL), o valor do Patrimônio Líquido (PL) e a respectiva Situação Líquida são:`,
          corretaTexto: `R$ ${formatarReais(pl)}, com ${nomeSit(pl)}.`,
          corretaJust: `PL = Ativo − Passivo = R$ ${formatarReais(ativo)} − R$ ${formatarReais(passivo)} = R$ ${formatarReais(pl)} (${situacao}).`,
          distratores: [
            { texto: `R$ ${formatarReais(ativo + passivo)}, com situação líquida positiva.`, just: 'Somou ativo e passivo. O certo é subtrair: PL = A − P.' },
            {
              texto: `R$ ${formatarReais(Math.abs(pl))}, com ${pl > 0 ? 'passivo a descoberto' : 'situação líquida positiva'}.`,
              just: `O saldo de A − P é R$ ${formatarReais(pl)}: ${nomeSit(pl)}.`,
            },
            pl === 0
              ? { texto: `R$ ${formatarReais(passivo)}, com situação líquida positiva.`, just: 'Tomou o valor do passivo como se fosse o PL.' }
              : { texto: `R$ ${formatarReais(-pl)}, com ${pl > 0 ? 'passivo a descoberto' : 'situação líquida nula'}.`, just: 'Calculou P − A. O certo é A − P.' },
          ],
          explicacao: `Equação Fundamental: A = P + PL -> PL = A − P = ${formatarReais(ativo)} − ${formatarReais(passivo)} = R$ ${formatarReais(pl)}.\nSe PL > 0: Positiva; PL = 0: Nula; PL < 0: Passivo a Descoberto.`,
          conceitoChave: 'A = P + PL; quando P > A, ocorre Passivo a Descoberto (PL negativo).',
          armadilha: 'Somar Ativo com Passivo ou chamar PL negativo de "Ativo a Descoberto".',
          estrategia: 'Calcule sempre PL = Ativo − Passivo e verifique o sinal.',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
          fonteNome: 'Lei nº 6.404/1976 & CPC 00 (R2)',
        })
      );

      const certo = (ai + pi) % 2 === 0;
      const sitExibida = certo
        ? situacao
        : pl < 0
        ? 'Situação Líquida Positiva (Superavitária)'
        : 'Passivo a Descoberto (Situação Líquida Negativa)';
      out.push(
        criarCE({
          id: `eng-contab-eq-ce-${ai}-${pi}`,
          concursoAlvo: ['pf-agente', 'pcma-investigador'],
          concursoOrigem: 'Contabilidade PF — Padrão CEBRASPE',
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'contabilidade-pf',
          topicoId: 'contab-patrimonio-equacao',
          topicoNome: 'Equação Patrimonial e Passivo a Descoberto',
          enunciado: `Se uma entidade investigada apresenta Ativo Total de R$ ${formatarReais(ativo)} e Passivo Exigível de R$ ${formatarReais(passivo)}, seu Patrimônio Líquido é de R$ ${formatarReais(pl)}, caracterizando ${sitExibida}.`,
          gabarito: certo ? 'C' : 'E',
          explicacao: `${certo ? 'CERTO' : 'ERRADO'}. PL = ${formatarReais(ativo)} − ${formatarReais(passivo)} = R$ ${formatarReais(pl)} -> ${situacao}.`,
          justC: certo ? `CORRETA. ${situacao}.` : `INCORRETA. Trata-se de ${situacao}.`,
          justE: certo ? `INCORRETA. PL de R$ ${formatarReais(pl)} é mesmo ${nomeSit(pl)}.` : `CORRETA. A classificação correta é ${situacao}.`,
          conceitoChave: 'PL = A − P (Positiva, Nula ou Passivo a Descoberto).',
          armadilha: 'Inverter o nome da situação líquida.',
          estrategia: 'A > P (positiva) | A = P (nula) | A < P (passivo a descoberto).',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
          fonteNome: 'Lei nº 6.404/1976',
        })
      );
    }
  }

  // 4B. CMV & DRE (Custo das Mercadorias Vendidas e Lucro Bruto) — 11 × 10 × 2 = 220
  const eis = [20000, 30000, 40000, 50000, 60000, 75000, 80000, 90000, 100000, 120000, 150000];
  const comprasList = [80000, 100000, 120000, 140000, 160000, 180000, 200000, 220000, 250000, 300000];
  for (let i = 0; i < eis.length; i++) {
    const ei = eis[i];
    for (let j = 0; j < comprasList.length; j++) {
      const compras = comprasList[j];
      const ef = Math.round(ei * 0.7 + compras * 0.15);
      const cmv = ei + compras - ef;
      const receitaLiq = Math.round(cmv * 1.45);
      const lucroBruto = receitaLiq - cmv;
      const banca = bancas[(i + j) % bancas.length];

      out.push(
        criarMC({
          id: `eng-contab-cmv-mc-${i}-${j}`,
          concursoAlvo: ['pf-agente', 'pcma-investigador'],
          banca,
          concursoOrigem: `Contabilidade PF (CMV e DRE) — ${banca}`,
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'contabilidade-pf',
          topicoId: 'contab-estoques-cmv',
          topicoNome: 'Apuração de Estoques (CMV) e Lucro Bruto (DRE)',
          enunciado: `Uma empresa comercial registrou no exercício: Estoque Inicial (EI) = R$ ${formatarReais(ei)}; Compras Líquidas = R$ ${formatarReais(compras)}; Estoque Final (EF) = R$ ${formatarReais(ef)}; e Receita Líquida de Vendas = R$ ${formatarReais(receitaLiq)}. O Custo das Mercadorias Vendidas (CMV) e o Lucro Bruto (RCM) apurados na DRE foram, respectivamente:`,
          corretaTexto: `CMV = R$ ${formatarReais(cmv)} e Lucro Bruto = R$ ${formatarReais(lucroBruto)}.`,
          corretaJust: `CMV = EI + Compras − EF = ${formatarReais(ei)} + ${formatarReais(compras)} − ${formatarReais(ef)} = R$ ${formatarReais(cmv)}; Lucro Bruto = Receita Líquida − CMV = R$ ${formatarReais(lucroBruto)}.`,
          distratores: [
            { texto: `CMV = R$ ${formatarReais(ei + compras + ef)} e Lucro Bruto = R$ ${formatarReais(receitaLiq - (ei + compras + ef))}.`, just: 'Somou o Estoque Final em vez de subtraí-lo na fórmula do CMV.' },
            { texto: `CMV = R$ ${formatarReais(compras - ef)} e Lucro Bruto = R$ ${formatarReais(receitaLiq - (compras - ef))}.`, just: 'Esqueceu de somar o Estoque Inicial na fórmula do CMV.' },
            { texto: `CMV = R$ ${formatarReais(ei + compras)} e Lucro Bruto = R$ ${formatarReais(receitaLiq - (ei + compras))}.`, just: 'Desconsiderou o Estoque Final remanescente.' },
          ],
          explicacao: `Fórmula clássica do CMV: CMV = EI + Compras Líquidas − EF = ${formatarReais(ei)} + ${formatarReais(compras)} − ${formatarReais(ef)} = R$ ${formatarReais(cmv)}.\nLucro Bruto = Receita Líquida − CMV = ${formatarReais(receitaLiq)} − ${formatarReais(cmv)} = R$ ${formatarReais(lucroBruto)}.`,
          conceitoChave: 'CMV = EI + Compras Líquidas − EF; Lucro Bruto = Receita Líquida − CMV.',
          armadilha: 'Somar o Estoque Final ou esquecer o Estoque Inicial.',
          estrategia: 'Aplique "EI + C − EF = CMV" e subtraia da Receita Líquida.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
          fonteNome: 'CPC 16 (Estoques) & Lei nº 6.404/1976',
        })
      );

      const ehCerto = (i + j) % 2 === 0;
      const cmvMostrado = ehCerto ? cmv : ei + compras + ef;
      out.push(
        criarCE({
          id: `eng-contab-cmv-ce-${i}-${j}`,
          concursoAlvo: ['pf-agente'],
          concursoOrigem: 'Contabilidade PF (DRE/CMV) — CEBRASPE',
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'contabilidade-pf',
          topicoId: 'contab-estoques-cmv',
          topicoNome: 'Apuração de CMV na DRE',
          enunciado: `Com Estoque Inicial de R$ ${formatarReais(ei)}, Compras Líquidas de R$ ${formatarReais(compras)} e Estoque Final de R$ ${formatarReais(ef)}, o Custo das Mercadorias Vendidas (CMV) da entidade foi de R$ ${formatarReais(cmvMostrado)}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. CMV = Estoque Inicial (${formatarReais(ei)}) + Compras Líquidas (${formatarReais(compras)}) − Estoque Final (${formatarReais(ef)}) = R$ ${formatarReais(cmv)}. O estoque final é sempre subtraído, porque ainda não foi vendido.`,
          justC: ehCerto ? `CORRETA. CMV = R$ ${formatarReais(cmv)}.` : `INCORRETA. O CMV correto é R$ ${formatarReais(cmv)} (o item somou EF em vez de subtrair).`,
          justE: ehCerto ? `INCORRETA. A conta do item está certa: CMV = R$ ${formatarReais(cmv)}.` : `CORRETA. CMV correto = R$ ${formatarReais(cmv)}.`,
          conceitoChave: 'CMV = EI + C − EF.',
          armadilha: 'Somar o Estoque Final.',
          estrategia: 'Estoque Final sempre SUBTRAI na fórmula do CMV.',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
          fonteNome: 'CPC 16 — Estoques',
        })
      );
    }
  }

  // 4C. Depreciação Linear (CPC 27) — 10 custos × 4 vidas × 5 anos decorridos × 2 formatos = 400 questions
  const custosBem = [50000, 80000, 100000, 120000, 150000, 200000, 250000, 300000, 400000, 500000];
  const vidasUteis = [4, 5, 8, 10];
  for (let ci = 0; ci < custosBem.length; ci++) {
    const custo = custosBem[ci];
    const residual = Math.round(custo * 0.2);
    const valorDepreciavel = custo - residual;
    for (let vi = 0; vi < vidasUteis.length; vi++) {
      const vida = vidasUteis[vi];
      const depAnual = valorDepreciavel / vida;
      for (let anosDec = 1; anosDec <= Math.min(vida, 4); anosDec++) {
        const depAcum = depAnual * anosDec;
        const vcl = custo - depAcum;
        const semResidualAnual = custo / vida;
        const tempo = anosDec === 1 ? '1 ano' : `${anosDec} anos`;
        const banca = bancas[(ci + vi + anosDec) % bancas.length];

        out.push(
          criarMC({
            id: `eng-contab-dep-mc-${ci}-${vi}-${anosDec}`,
            concursoAlvo: ['pf-agente', 'pcma-investigador'],
            banca,
            concursoOrigem: `Contabilidade PF (CPC 27 Depreciação) — ${banca}`,
            cargoOrigem: 'Agente de Polícia Federal',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'contabilidade-pf',
            topicoId: 'contab-estoques-depreciacao-provisoes',
            topicoNome: 'Depreciação Linear e Valor Contábil Líquido (CPC 27)',
            enunciado: `Uma viatura operacional foi adquirida por R$ ${formatarReais(custo)}, com valor residual estimado de R$ ${formatarReais(residual)} e vida útil econômica de ${vida} anos (método linear). Ao final do ${anosDec}º ano de uso, a Depreciação Acumulada e o Valor Contábil Líquido (VCL) no Balanço Patrimonial serão, respectivamente:`,
            corretaTexto: `Depreciação Acumulada = R$ ${formatarReais(depAcum)} e VCL = R$ ${formatarReais(vcl)}.`,
            corretaJust: `Valor depreciável = ${formatarReais(custo)} − ${formatarReais(residual)} = R$ ${formatarReais(valorDepreciavel)}; anual = R$ ${formatarReais(depAnual)}; em ${tempo} = R$ ${formatarReais(depAcum)}; VCL = Custo − Dep. Acum. = R$ ${formatarReais(vcl)}.`,
            distratores: [
              { texto: `Depreciação Acumulada = R$ ${formatarReais(semResidualAnual * anosDec)} e VCL = R$ ${formatarReais(custo - semResidualAnual * anosDec)}.`, just: 'Faltou subtrair o valor residual antes de dividir pela vida útil.' },
              { texto: `Depreciação Acumulada = R$ ${formatarReais(depAcum)} e VCL = R$ ${formatarReais(valorDepreciavel - depAcum)}.`, just: 'Descontou o residual duas vezes: o VCL sai do custo original, e não do valor depreciável.' },
              anosDec === 1
                ? { texto: `Depreciação Acumulada = R$ ${formatarReais(depAnual * 2)} e VCL = R$ ${formatarReais(custo - depAnual * 2)}.`, just: 'Acumulou 2 anos de depreciação quando decorreu apenas 1 ano.' }
                : { texto: `Depreciação Acumulada = R$ ${formatarReais(depAnual)} e VCL = R$ ${formatarReais(custo - depAnual)}.`, just: 'Considerou apenas 1 ano de depreciação em vez de acumular os anos decorridos.' },
            ],
            explicacao: `CPC 27:\n1) Valor Depreciável = Custo − Valor Residual = ${formatarReais(custo)} − ${formatarReais(residual)} = R$ ${formatarReais(valorDepreciavel)}.\n2) Depreciação Anual = ${formatarReais(valorDepreciavel)} ÷ ${vida} = R$ ${formatarReais(depAnual)}.\n3) Depreciação Acumulada (${tempo}) = R$ ${formatarReais(depAcum)}.\n4) Valor Contábil Líquido = Custo (${formatarReais(custo)}) − Dep. Acumulada (${formatarReais(depAcum)}) = R$ ${formatarReais(vcl)}.`,
            conceitoChave: 'Depreciação = (Custo − Residual) / Vida Útil; VCL = Custo Original − Depreciação Acumulada.',
            armadilha: 'Esquecer de abater o valor residual ou subtrair a depreciação do valor depreciável em vez do custo original.',
            estrategia: 'Passo 1: Custo − Residual. Passo 2: ÷ Vida × Anos. Passo 3: VCL = Custo Original − Dep. Acumulada.',
            dificuldade: 'Médio',
            fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
            fonteNome: 'CPC 27 (Ativo Imobilizado) & Lei nº 6.404/1976',
          })
        );

        const ehCerto = (ci + vi + anosDec) % 2 === 0;
        const vclExibido = ehCerto ? vcl : valorDepreciavel - depAcum;
        out.push(
          criarCE({
            id: `eng-contab-dep-ce-${ci}-${vi}-${anosDec}`,
            concursoAlvo: ['pf-agente'],
            concursoOrigem: 'Contabilidade PF (CPC 27) — CEBRASPE',
            cargoOrigem: 'Agente de Polícia Federal',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'contabilidade-pf',
            topicoId: 'contab-estoques-depreciacao-provisoes',
            topicoNome: 'Depreciação Linear (CPC 27)',
            enunciado: `Equipamento adquirido por R$ ${formatarReais(custo)}, com valor residual de R$ ${formatarReais(residual)} e vida útil de ${vida} anos pelo método linear, apresentará Valor Contábil Líquido de R$ ${formatarReais(vclExibido)} ao final do ${anosDec}º ano de uso.`,
            gabarito: ehCerto ? 'C' : 'E',
            explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Depreciação anual = R$ ${formatarReais(depAnual)}; acumulada em ${tempo} = R$ ${formatarReais(depAcum)}; VCL = Custo − Dep. Acum. = R$ ${formatarReais(vcl)}.`,
            justC: ehCerto ? `CORRETA. VCL = R$ ${formatarReais(vcl)}.` : `INCORRETA. O VCL correto é R$ ${formatarReais(vcl)} (o item descontou o residual duas vezes).`,
            justE: ehCerto ? `INCORRETA. O VCL é mesmo R$ ${formatarReais(vcl)}.` : `CORRETA. VCL = Custo Original − Dep. Acumulada = R$ ${formatarReais(vcl)}.`,
            conceitoChave: 'VCL = Custo Original − Depreciação Acumulada (jamais desconte o residual duas vezes!).',
            armadilha: 'Subtrair depreciação acumulada de (Custo − Residual) em vez de Custo.',
            estrategia: 'Ao fim da vida útil total, o VCL deve ser exatamente igual ao Valor Residual!',
            dificuldade: 'Médio',
            fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
            fonteNome: 'CPC 27 — Ativo Imobilizado',
          })
        );
      }
    }
  }

  // =========================================================================
  // 5. ESTATÍSTICA & PROBABILIDADE PF (~800 questões matematicamente exatas)
  // =========================================================================

  // 5A. Estatística Descritiva (Média, Mediana, Variância Populacional, DP e CV) — 120 × 2 = 240
  const basesEst = [
    [2, 4, 6, 8, 10],
    [4, 6, 8, 10, 12],
    [5, 7, 9, 11, 13],
    [6, 8, 10, 12, 14],
    [10, 12, 14, 16, 18],
    [10, 15, 20, 25, 30],
    [12, 16, 20, 24, 28],
    [20, 25, 30, 35, 40],
    [1, 3, 5, 7, 9, 11],
    [2, 6, 10, 14, 18, 22],
    [10, 20, 30, 40, 50, 60],
    [5, 10, 15, 20, 25, 30],
  ];
  const shifts = [0, 2, 4, 5, 8, 10, 12, 15, 20, 25];
  for (let bi = 0; bi < basesEst.length; bi++) {
    for (let si = 0; si < shifts.length; si++) {
      const dados = basesEst[bi].map((v) => v + shifts[si]);
      const n = dados.length;
      const soma = dados.reduce((a, b) => a + b, 0);
      const media = soma / n;
      const mediana = n % 2 === 1 ? dados[Math.floor(n / 2)] : (dados[n / 2 - 1] + dados[n / 2]) / 2;
      const amplitude = dados[n - 1] - dados[0];
      const varPop = dados.reduce((acc, x) => acc + (x - media) ** 2, 0) / n;
      const dpPop = Math.sqrt(varPop);
      const banca = bancas[(bi + si) % bancas.length];

      out.push(
        criarMC({
          id: `eng-estat-desc-mc-${bi}-${si}`,
          concursoAlvo: ['pf-agente'],
          banca,
          concursoOrigem: `Estatística Descritiva PF — ${banca}`,
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'estatistica-pf',
          topicoId: 'estat-descritiva-dispersao',
          topicoNome: 'Média, Mediana, Amplitude e Variância Populacional',
          enunciado: `Em levantamento estatístico de ocorrências federais, registrou-se o conjunto populacional de dados ordenados {${dados.join(', ')}}. Assinale a opção que apresenta corretamente a Média aritmética (μ), a Amplitude total e a Variância populacional (σ²):`,
          corretaTexto: `Média = ${formatarNum(media, 2)}; Amplitude = ${formatarNum(amplitude, 0)}; Variância populacional = ${formatarNum(varPop, 2)}.`,
          corretaJust: `Soma = ${soma} ÷ ${n} = ${formatarNum(media, 2)}; Amplitude = ${dados[n - 1]} − ${dados[0]} = ${amplitude}; σ² = Σ(x − μ)² / ${n} = ${formatarNum(varPop, 2)} (σ = ${formatarNum(dpPop, 2)}).`,
          distratores: [
            { texto: `Média = ${formatarNum(media, 2)}; Amplitude = ${formatarNum(amplitude, 0)}; Variância populacional = ${formatarNum(dpPop, 2)}.`, just: `Confundiu Variância (σ² = ${formatarNum(varPop, 2)}) com Desvio Padrão (σ = ${formatarNum(dpPop, 2)}).` },
            { texto: `Média = ${formatarNum(media + 2, 2)}; Amplitude = ${formatarNum(amplitude, 0)}; Variância populacional = ${formatarNum(varPop, 2)}.`, just: `Média incorreta; a soma ${soma} dividida por ${n} é ${formatarNum(media, 2)}.` },
            { texto: `Média = ${formatarNum(media, 2)}; Amplitude = ${formatarNum(dados[n - 1], 0)}; Variância populacional = ${formatarNum(varPop * 2, 2)}.`, just: `Amplitude é Máximo − Mínimo (${dados[n - 1]} − ${dados[0]} = ${amplitude}), não apenas o máximo.` },
          ],
          explicacao: `Conjunto {${dados.join(', ')}} (n=${n}):\n- Média μ = ${soma}/${n} = ${formatarNum(media, 2)} (Mediana = ${formatarNum(mediana, 2)})\n- Amplitude = ${dados[n - 1]} − ${dados[0]} = ${amplitude}\n- Variância populacional σ² = Σ(x−μ)² / ${n} = ${formatarNum(varPop, 2)} (Desvio Padrão σ = ${formatarNum(dpPop, 2)}).`,
          conceitoChave: 'μ = Σx/n; Amplitude = Max − Min; σ² = Σ(x−μ)²/n; σ = √σ².',
          armadilha: 'Confundir variância (σ²) com desvio padrão (σ) ou dividir por n−1 quando a questão pede populacional.',
          estrategia: 'Em PA simétrica, a Média é sempre igual à Mediana (ponto central)!',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'Estatística PF — Bloco I CEBRASPE',
        })
      );

      // Transformação linear Y = aX + b (CEBRASPE favorite!)
      const a = (si % 4) + 2; // 2..5
      const b = (bi % 5) * 3 + 5; // 5..17
      const novaMedia = a * media + b;
      // Parte do valor já arredondado do enunciado, para a conta do aluno fechar.
      const varX = Number(varPop.toFixed(2));
      const novaVar = a * a * varX;
      const ehCerto = (bi + si) % 2 === 0;
      const varExibida = ehCerto ? novaVar : a * varX + b;

      out.push(
        criarCE({
          id: `eng-estat-transf-ce-${bi}-${si}`,
          concursoAlvo: ['pf-agente'],
          concursoOrigem: 'Estatística PF (Propriedades Lineares) — CEBRASPE',
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'estatistica-pf',
          topicoId: 'estat-descritiva-dispersao',
          topicoNome: 'Transformação Linear de Variáveis (Y = aX + b)',
          enunciado: `Uma variável aleatória X possui média E(X) = ${formatarNum(media, 2)} e variância Var(X) = ${formatarNum(varPop, 2)}. Definindo-se a nova variável Y = ${a}X + ${b}, conclui-se que E(Y) = ${formatarNum(novaMedia, 2)} e Var(Y) = ${formatarNum(varExibida, 2)}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. E(${a}X + ${b}) = ${a}·${formatarNum(media, 2)} + ${b} = ${formatarNum(novaMedia, 2)}. Já a variância ignora a constante somada (+${b}) e multiplica pelo QUADRADO de ${a}: Var(Y) = ${a}² · Var(X) = ${a * a} · ${formatarNum(varPop, 2)} = ${formatarNum(novaVar, 2)}.`,
          justC: ehCerto ? `CORRETA. E(Y) = ${formatarNum(novaMedia, 2)} e Var(Y) = ${a}²·Var(X) = ${formatarNum(novaVar, 2)}.` : `INCORRETA. Var(Y) = ${a}²·Var(X) = ${formatarNum(novaVar, 2)} (constante aditiva não entra na variância e o fator multiplicativo vai ao quadrado!).`,
          justE: ehCerto ? `INCORRETA. As contas do item estão certas: a média e a variância de Y são mesmo ${formatarNum(novaMedia, 2)} e ${formatarNum(novaVar, 2)}.` : `CORRETA. O valor correto de Var(Y) é ${formatarNum(novaVar, 2)}.`,
          conceitoChave: 'E(aX+b) = aE(X)+b | Var(aX+b) = a²Var(X) | DP(aX+b) = |a|DP(X).',
          armadilha: 'Somar b na variância ou multiplicar a variância por a em vez de a².',
          estrategia: 'Na variância: soma/subtração morre (0); multiplicação entra AO QUADRADO!',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'Estatística PF — Propriedades de Esperança e Variância',
        })
      );
    }
  }

  // 5B. Binomial (E=np, Var=npq) & Poisson (E=Var=λ) — 120 + 60 = 180 questions
  const nsBin = [10, 20, 25, 40, 50, 80, 100, 200, 400, 500];
  const psBin = [0.1, 0.2, 0.25, 0.4, 0.5, 0.8];
  for (let ni = 0; ni < nsBin.length; ni++) {
    const n = nsBin[ni];
    for (let pi = 0; pi < psBin.length; pi++) {
      const p = psBin[pi];
      const q = Number((1 - p).toFixed(2));
      const esp = Number((n * p).toFixed(2));
      // Quatro casas: a variância precisa sair exata (ex.: 1,875), porque o item Certo/Errado a afirma sem "aproximadamente".
      const vari = Number((n * p * q).toFixed(4));
      const dp = Number(Math.sqrt(vari).toFixed(2));
      const banca = bancas[(ni + pi) % bancas.length];

      out.push(
        criarMC({
          id: `eng-estat-bin-mc-${ni}-${pi}`,
          concursoAlvo: ['pf-agente'],
          banca,
          concursoOrigem: `Distribuição Binomial PF — ${banca}`,
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'estatistica-pf',
          topicoId: 'estat-probabilidade-distribuicoes',
          topicoNome: 'Distribuição Binomial — Esperança, Variância e Desvio Padrão',
          enunciado: `Em auditoria de ${n} processos independentes (n = ${n}), cada processo possui probabilidade constante p = ${formatarNum(p, 2)} de conter inconsistência fiscal (X ~ Binomial(n=${n}, p=${formatarNum(p, 2)})). A Esperança E(X) e a Variância Var(X) dessa variável aleatória são, respectivamente:`,
          corretaTexto: `E(X) = ${formatarNum(esp, 2)} e Var(X) = ${formatarNum(vari, 4)}.`,
          corretaJust: `Binomial: E(X) = n·p = ${n}·${formatarNum(p, 2)} = ${formatarNum(esp, 2)}; Var(X) = n·p·(1−p) = ${n}·${formatarNum(p, 2)}·${formatarNum(q, 2)} = ${formatarNum(vari, 4)}.`,
          distratores: [
            { texto: `E(X) = ${formatarNum(esp, 2)} e Var(X) = ${formatarNum(esp, 2)}.`, just: 'E(X) = Var(X) é propriedade da distribuição de POISSON, não da Binomial (onde Var = npq < np).' },
            p === 0.5
              ? { texto: `E(X) = ${formatarNum(Number((n * 0.4).toFixed(2)), 2)} e Var(X) = ${formatarNum(vari, 4)}.`, just: 'Calculou a Esperança com probabilidade diferente de p = 0,5.' }
              : { texto: `E(X) = ${formatarNum(Number((n * q).toFixed(2)), 2)} e Var(X) = ${formatarNum(vari, 4)}.`, just: 'Calculou n·(1−p) em vez de n·p para a Esperança.' },
            { texto: `E(X) = ${formatarNum(esp, 2)} e Var(X) = ${formatarNum(Number((vari * 1.5).toFixed(4)), 4)}.`, just: `A variância é n·p·(1−p) = ${formatarNum(vari, 4)}. Aqui ela foi multiplicada por 1,5.` },
          ],
          explicacao: `Na distribuição Binomial X ~ Bin(n=${n}, p=${formatarNum(p, 2)}), a Esperança vale E(X) = n·p = ${formatarNum(esp, 2)} e a Variância vale Var(X) = n·p·(1−p) = ${n}·${formatarNum(p, 2)}·${formatarNum(q, 2)} = ${formatarNum(vari, 4)}. Cuidado para não confundir com a Poisson (onde Média = Variância = λ).`,
          conceitoChave: 'Binomial: E(X)=np; Var(X)=np(1−p). Poisson: E(X)=Var(X)=λ.',
          armadilha: 'Igualar variância à média (confundindo Binomial com Poisson).',
          estrategia: 'Multiplique E(X) por (1 − p) para obter Var(X) em um segundo.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'Estatística PF — Distribuição Binomial',
        })
      );

      const certo = (ni + pi) % 2 === 0;
      const varMostrada = certo ? vari : esp;
      out.push(
        criarCE({
          id: `eng-estat-bin-ce-${ni}-${pi}`,
          concursoAlvo: ['pf-agente'],
          concursoOrigem: 'Estatística PF (Binomial) — CEBRASPE',
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'estatistica-pf',
          topicoId: 'estat-probabilidade-distribuicoes',
          topicoNome: 'Distribuição Binomial',
          enunciado: `Se X segue distribuição Binomial com parâmetros n = ${n} e p = ${formatarNum(p, 2)}, então sua esperança é E(X) = ${formatarNum(esp, 2)} e sua variância é Var(X) = ${formatarNum(varMostrada, 4)}.`,
          gabarito: certo ? 'C' : 'E',
          explicacao: `${certo ? 'CERTO' : 'ERRADO'}. Na distribuição Binomial(n=${n}, p=${formatarNum(p, 2)}), temos E(X) = n·p = ${formatarNum(esp, 2)} e Var(X) = n·p·(1−p) = ${formatarNum(vari, 4)}. Como (1−p) < 1, a variância binomial é sempre menor que a esperança. Na Poisson, as duas são iguais.`,
          justC: certo ? `CORRETA. E(X)=${formatarNum(esp, 2)} e Var(X)=${formatarNum(vari, 4)}.` : `INCORRETA. Na Binomial, Var(X) = npq = ${formatarNum(vari, 4)}, sempre menor que E(X) = ${formatarNum(esp, 2)}.`,
          justE: certo ? `INCORRETA. Os dois valores estão certos: ${formatarNum(esp, 2)} e ${formatarNum(vari, 4)}.` : `CORRETA. A assertiva igualou Var(X) a E(X), erro típico de confusão com Poisson.`,
          conceitoChave: 'Binomial: Var(X) = np(1−p) < E(X).',
          armadilha: 'Confundir propriedades de Binomial com Poisson.',
          estrategia: 'Se p > 0 e p < 1, na Binomial Var(X) é SEMPRE menor que E(X).',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'Estatística PF — Distribuição Binomial',
        })
      );
    }
  }

  // 5C. Poisson (E = Var = λ) & Teste de Hipóteses (p-valor vs α) — 120 questions
  const lambdas = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 25];
  const alfas = [0.01, 0.05, 0.1];
  const pvals = [0.004, 0.009, 0.012, 0.03, 0.048, 0.052, 0.08, 0.12, 0.18, 0.25];

  for (let li = 0; li < lambdas.length; li++) {
    const lam = lambdas[li];
    const dp = Math.sqrt(lam);
    const cv = dp / lam;
    const banca = bancas[li % bancas.length];
    out.push(
      criarMC({
        id: `eng-estat-pois-mc-${li}`,
        concursoAlvo: ['pf-agente'],
        banca,
        concursoOrigem: `Distribuição de Poisson PF — ${banca}`,
        cargoOrigem: 'Agente de Polícia Federal',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'estatistica-pf',
        topicoId: 'estat-probabilidade-distribuicoes',
        topicoNome: 'Distribuição de Poisson (E = Var = λ)',
        enunciado: `O número de alertas de transações atípicas por hora em um núcleo de inteligência segue distribuição de Poisson com taxa média λ = ${lam}. A Variância Var(X), o Desvio Padrão σ e o Coeficiente de Variação (CV = σ/μ) são, respectivamente:`,
        corretaTexto: `Var(X) = ${lam}; σ = ${formatarNum(dp, 2)}; CV = ${formatarNum(cv, 3)}.`,
        corretaJust: `Na Poisson, E(X) = Var(X) = λ = ${lam}; logo σ = √${lam} ≈ ${formatarNum(dp, 2)} e CV = σ/λ = 1/√${lam} ≈ ${formatarNum(cv, 3)}.`,
        distratores: lam === 1
          ? [
              { texto: 'Var(X) = 2; σ = 1,41; CV = 1,41.', just: 'Na Poisson, Var(X) = λ = 1 (e não 2λ).' },
              { texto: 'Var(X) = 4; σ = 2; CV = 2.', just: 'A variância da Poisson é igual à própria média λ = 1.' },
              { texto: 'Var(X) = 0,5; σ = 0,71; CV = 0,5.', just: 'Na Poisson a variância é sempre igual à média λ.' },
            ]
          : [
              { texto: `Var(X) = ${lam * lam}; σ = ${lam}; CV = 1.`, just: 'Na Poisson, Var(X) = λ (e não λ²).' },
              { texto: `Var(X) = ${formatarNum(dp, 2)}; σ = ${lam}; CV = ${formatarNum(lam, 2)}.`, just: 'Inverteu variância com desvio padrão.' },
              { texto: `Var(X) = ${formatarNum(lam / 2, 2)}; σ = ${formatarNum(Math.sqrt(lam / 2), 2)}; CV = 0,5.`, just: 'Na Poisson a variância é sempre igual à média λ.' },
            ],
        explicacao: `Distribuição de Poisson(λ=${lam}): Média = Variância = ${lam}; Desvio Padrão = √${lam} ≈ ${formatarNum(dp, 2)}; CV = √${lam}/${lam} ≈ ${formatarNum(cv, 3)}.`,
        conceitoChave: 'Poisson: E(X) = Var(X) = λ; σ = √λ.',
        armadilha: 'Elevar λ ao quadrado para achar a variância.',
        estrategia: 'Poisson tem média igual à variância: E(X) = Var(X) = λ.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'Estatística PF — Distribuição de Poisson',
      })
    );
  }

  for (let ai = 0; ai < alfas.length; ai++) {
    const alfa = alfas[ai];
    for (let pi = 0; pi < pvals.length; pi++) {
      const pv = pvals[pi];
      const rejeita = pv <= alfa;
      const banca = bancas[(ai + pi) % bancas.length];
      out.push(
        criarMC({
          id: `eng-estat-pval-mc-${ai}-${pi}`,
          concursoAlvo: ['pf-agente'],
          banca,
          concursoOrigem: `Inferência Estatística PF (p-valor) — ${banca}`,
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'estatistica-pf',
          topicoId: 'estat-inferencia-regressao',
          topicoNome: 'Teste de Hipóteses — Decisão pelo p-valor',
          enunciado: `Em um teste de hipóteses bilateral ao nível de significância α = ${formatarNum(alfa * 100, 0)}% (${formatarNum(alfa, 2)}), o software estatístico retornou p-valor = ${formatarNum(pv, 3)}. Qual é a decisão correta sobre a hipótese nula H0?`,
          corretaTexto: `${rejeita ? 'Rejeitar H0' : 'Não rejeitar H0'}, pois o p-valor é ${rejeita ? 'menor' : 'maior'} que α.`,
          corretaJust: `O p-valor ${formatarNum(pv, 3)} é ${rejeita ? 'menor' : 'maior'} que α = ${formatarNum(alfa, 2)}. Rejeita-se H0 quando o p-valor não passa de α.`,
          distratores: [
            { texto: `${rejeita ? 'Não rejeitar H0' : 'Rejeitar H0'}, pois o p-valor é ${rejeita ? 'menor' : 'maior'} que α.`, just: 'A comparação está certa, mas a decisão foi invertida.' },
            { texto: `Rejeitar H0, pois o p-valor é ${rejeita ? 'maior' : 'menor'} que α.`, just: `O p-valor ${formatarNum(pv, 3)} é ${rejeita ? 'menor' : 'maior'} que ${formatarNum(alfa, 2)}.` },
            { texto: `Não rejeitar H0, pois o p-valor é ${rejeita ? 'maior' : 'menor'} que α.`, just: `O p-valor ${formatarNum(pv, 3)} é ${rejeita ? 'menor' : 'maior'} que ${formatarNum(alfa, 2)}.` },
          ],
          explicacao: `Regra do p-valor: compara-se p-valor (${formatarNum(pv, 3)}) com α (${formatarNum(alfa, 2)}). Como ${formatarNum(pv, 3)} ${rejeita ? '<=' : '>'} ${formatarNum(alfa, 2)}, ${rejeita ? 'REJEITA-SE H0' : 'NÃO SE REJEITA H0'}.`,
          conceitoChave: 'p-valor <= α -> Rejeita H0 | p-valor > α -> Não rejeita H0.',
          armadilha: 'Inverter o sinal de desigualdade entre p-valor e α.',
          estrategia: 'Mnemônico: "p-valor PEQUENO (<= α), H0 vai embora (rejeita)!"',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'Estatística PF — Testes de Hipóteses',
        })
      );

      const certo = (ai + pi) % 2 === 0;
      out.push(
        criarCE({
          id: `eng-estat-pval-ce-${ai}-${pi}`,
          concursoAlvo: ['pf-agente'],
          concursoOrigem: 'Estatística PF (p-valor) — CEBRASPE',
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'estatistica-pf',
          topicoId: 'estat-inferencia-regressao',
          topicoNome: 'Teste de Hipóteses (p-valor vs α)',
          enunciado: `Em um teste estatístico com nível de significância α = ${formatarNum(alfa, 2)}, a obtenção de p-valor = ${formatarNum(pv, 3)} conduz à conclusão de que ${
            certo
              ? rejeita
                ? 'se deve REJEITAR a hipótese nula H0.'
                : 'NÃO se deve rejeitar a hipótese nula H0.'
              : rejeita
              ? 'NÃO se deve rejeitar a hipótese nula H0.'
              : 'se deve REJEITAR a hipótese nula H0.'
          }`,
          gabarito: certo ? 'C' : 'E',
          explicacao: `${certo ? 'CERTO' : 'ERRADO'}. Regra decisória em Testes de Hipóteses: rejeita-se H0 sempre que p-valor <= α (nível de significância). Como p-valor (${formatarNum(pv, 3)}) ${rejeita ? '<=' : '>'} α (${formatarNum(alfa, 2)}), a decisão correta é ${rejeita ? 'REJEITAR a hipótese nula H0' : 'NÃO rejeitar H0 (evidência insuficiente contra H0)'}.`,
          justC: certo ? `CORRETA. ${formatarNum(pv, 3)} ${rejeita ? 'não passa de' : 'é maior que'} ${formatarNum(alfa, 2)}: ${rejeita ? 'rejeita-se' : 'não se rejeita'} H0.` : `INCORRETA. Como ${formatarNum(pv, 3)} ${rejeita ? '<=' : '>'} ${formatarNum(alfa, 2)}, a decisão é ${rejeita ? 'rejeitar H0' : 'não rejeitar H0'}.`,
          justE: certo ? `INCORRETA. A decisão do item está certa: ${formatarNum(pv, 3)} ${rejeita ? 'não passa de' : 'é maior que'} ${formatarNum(alfa, 2)}.` : `CORRETA. O item inverteu a regra: com p-valor ${formatarNum(pv, 3)} e α ${formatarNum(alfa, 2)}, ${rejeita ? 'rejeita-se' : 'não se rejeita'} H0.`,
          conceitoChave: 'Rejeita H0 <=> p-valor <= α.',
          armadilha: 'Inverter p <= α.',
          estrategia: 'p pequeno (<= α) -> rejeita H0.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'Estatística PF — Inferência',
        })
      );
    }
  }

  return out;
}
