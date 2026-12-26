import { ConcursoId, Questao } from '../types';
import {
  criarCE,
  criarMC,
  formatarNum,
  formatarReais,
  TODAS_CARREIRAS,
  TODAS_POLICIAS,
  TRANSITO_TODOS,
} from './questionEngineHelpers';

export function gerarQuestoesDireitoCasos(): Questao[] {
  const out: Questao[] = [];
  let seq = 10000;
  const bancas = ['CEBRASPE / CESPE', 'FSADU - Fundação Sousândrade', 'FGV', 'FCC', 'VUNESP', 'IBFC'];

  // =========================================================================
  // 8A. PRESCRIÇÃO PENAL (Art. 109 e Art. 115 do Código Penal) — ~252 questões
  // =========================================================================
  const crimesPresc = [
    { nome: 'lesão corporal leve (Art. 129)', penaMax: 1, faixa: '1 ano (de 1 a 2 anos)', prazoBase: 4 },
    { nome: 'desacato (Art. 331)', penaMax: 2, faixa: '2 anos (de 1 a 2 anos)', prazoBase: 4 },
    { nome: 'desobediência / exercício arbitrário (< 1 ano)', penaMax: 0.5, faixa: 'inferior a 1 ano', prazoBase: 3 },
    { nome: 'porte ilegal de arma de fogo de uso permitido (Art. 14 do Estatuto do Desarmamento)', penaMax: 4, faixa: '4 anos (superior a 2 e não excede 4)', prazoBase: 8 },
    { nome: 'receptação simples (Art. 180, caput, redação da Lei 15.397/2026)', penaMax: 6, faixa: '6 anos (superior a 4 e não excede 8)', prazoBase: 12 },
    { nome: 'estelionato simples (Art. 171, caput)', penaMax: 5, faixa: '5 anos (superior a 4 e não excede 8)', prazoBase: 12 },
    { nome: 'falsidade ideológica em documento público (Art. 299)', penaMax: 5, faixa: '5 anos (superior a 4 e não excede 8)', prazoBase: 12 },
    { nome: 'posse/porte de arma de uso restrito (Art. 16 Est. Desarm.)', penaMax: 6, faixa: '6 anos (superior a 4 e não excede 8)', prazoBase: 12 },
    { nome: 'furto qualificado (Art. 155, § 4º)', penaMax: 8, faixa: '8 anos (superior a 4 e não excede 8)', prazoBase: 12 },
    { nome: 'roubo simples / extorsão simples (Art. 157 / 158)', penaMax: 10, faixa: '10 anos (superior a 8 e não excede 12)', prazoBase: 16 },
    { nome: 'peculato doloso / concussão / corrupção passiva (Arts. 312/316/317)', penaMax: 12, faixa: '12 anos (superior a 8 e não excede 12)', prazoBase: 16 },
    { nome: 'tráfico ilícito de drogas (Art. 33 Lei 11.343/06)', penaMax: 15, faixa: '15 anos (superior a 12 anos)', prazoBase: 20 },
    { nome: 'homicídio simples (Art. 121, caput)', penaMax: 20, faixa: '20 anos (superior a 12 anos)', prazoBase: 20 },
    { nome: 'homicídio qualificado (Art. 121, § 2º)', penaMax: 30, faixa: '30 anos (superior a 12 anos)', prazoBase: 20 },
    { nome: 'furto simples (Art. 155, caput, redação da Lei 15.397/2026)', penaMax: 6, faixa: '6 anos (superior a 4 e não excede 8)', prazoBase: 12 },
  ];
  const perfisIdade = [
    { desc: 'réu com 28 anos na data do fato e 32 anos na sentença (sem redução do Art. 115)', metade: false },
    { desc: 'réu com 19 anos na data do fato (menor de 21 anos — Art. 115 do CP)', metade: true },
    { desc: 'réu com 72 anos completos na data da sentença condenatória (maior de 70 anos — Art. 115 do CP)', metade: true },
  ];
  const prazosTabela109 = [3, 4, 8, 12, 16, 20];
  const penaDoPrazo: Record<number, string> = { 3: 'inferior a 1 ano', 4: 'de 1 a 2 anos', 8: 'acima de 2 e até 4 anos', 12: 'acima de 4 e até 8 anos', 16: 'acima de 8 e até 12 anos', 20: 'acima de 12 anos' };

  for (let ci = 0; ci < crimesPresc.length; ci++) {
    const cr = crimesPresc[ci];
    for (let ii = 0; ii < perfisIdade.length; ii++) {
      const idd = perfisIdade[ii];
      const prazoFinal = idd.metade ? cr.prazoBase / 2 : cr.prazoBase;
      const banca = bancas[(ci + ii) % bancas.length];
      const outrosPrazos = prazosTabela109.filter((p) => p !== prazoFinal && p !== cr.prazoBase);
      const prazoTrocado = idd.metade ? cr.prazoBase : cr.prazoBase / 2;
      const prazosDeOutraFaixa = outrosPrazos.filter((p) => p !== prazoTrocado);

      out.push(
        criarMC({
          id: `eng-dir-presc-mc-${ci}-${ii}`,
          concursoAlvo: TODAS_POLICIAS,
          banca,
          concursoOrigem: `Direito Penal (Prescrição Arts. 109 e 115 CP) — ${banca}`,
          cargoOrigem: 'Carreiras Policiais (PCMA / PF / PMMA / Polícia Penal)',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penal-extincao-punibilidade-crimes-especie',
          topicoNome: 'Prescrição Penal em Abstrato (Arts. 109 e 115 do CP)',
          enunciado: `Considere a apuração do crime de ${cr.nome}, cuja pena privativa de liberdade máxima cominada em abstrato é de ${cr.faixa}, praticado por ${idd.desc}. Segundo os Arts. 109 e 115 do Código Penal, qual é o prazo da prescrição da pretensão punitiva em abstrato (PPP)?`,
          corretaTexto: `${formatarNum(prazoFinal, 1)} anos.`,
          corretaJust: `Tabela do Art. 109 CP para pena máxima de ${cr.faixa} = ${cr.prazoBase} anos${idd.metade ? `; com redução de 1/2 do Art. 115 CP = ${formatarNum(prazoFinal, 1)} anos` : ''}.`,
          distratores: [
            {
              texto: `${formatarNum(prazoTrocado, 1)} anos.`,
              just: idd.metade ? 'Faltou reduzir o prazo pela metade (art. 115 do CP).' : 'Reduziu pela metade sem motivo: o réu não tinha menos de 21 anos no fato nem mais de 70 na sentença.',
            },
            { texto: `${prazosDeOutraFaixa[0]} anos.`, just: `Esse é o prazo da pena máxima ${penaDoPrazo[prazosDeOutraFaixa[0]]}.` },
            { texto: `${prazosDeOutraFaixa[1]} anos.`, just: `Esse é o prazo da pena máxima ${penaDoPrazo[prazosDeOutraFaixa[1]]}.` },
          ],
          explicacao: `Crime: ${cr.nome}. Pena máxima: ${cr.faixa}.\nTabela do Art. 109 CP (pena máxima):\n- < 1 ano -> 3 anos\n- 1 a 2 anos -> 4 anos\n- > 2 até 4 anos -> 8 anos\n- > 4 até 8 anos -> 12 anos\n- > 8 até 12 anos -> 16 anos\n- > 12 anos -> 20 anos.\nArt. 115 CP: reduz-se de METADE se o agente era menor de 21 na data do fato ou maior de 70 na data da sentença.\nLogo: ${cr.prazoBase} anos${idd.metade ? ` ÷ 2 = ${formatarNum(prazoFinal, 1)} anos` : ''}.`,
          conceitoChave: 'Art. 109 CP: 3, 4, 8, 12, 16, 20 anos; Art. 115 CP: <21 no fato ou >70 na sentença = METADE.',
          armadilha: 'Esquecer a redução pela metade do Art. 115 ou usar a tabela antiga (2 anos para <1 ano — alterada pela Lei 12.234/10 para 3 anos!).',
          estrategia: 'Decore o ritmo da tabela: 3, 4, 8, 12, 16, 20 (salta de 4 em 4 a partir do 4!).',
          dificuldade: idd.metade ? 'Médio' : 'Fácil',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
          fonteNome: 'Código Penal — Arts. 109 e 115',
        })
      );

      // CE alternating
      const ehCerto = (ci + ii) % 2 === 0;
      const exibido = ehCerto ? prazoFinal : idd.metade ? cr.prazoBase : outrosPrazos[0];
      out.push(
        criarCE({
          id: `eng-dir-presc-ce-${ci}-${ii}`,
          concursoAlvo: TODAS_POLICIAS,
          concursoOrigem: 'Direito Penal (Prescrição) — CEBRASPE',
          cargoOrigem: 'Carreiras Policiais',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penal-extincao-punibilidade-crimes-especie',
          topicoNome: 'Prescrição Penal (Arts. 109 e 115 CP)',
          enunciado: `No crime de ${cr.nome} (pena máxima de ${cr.faixa}) imputado a ${idd.desc}, o prazo da prescrição da pretensão punitiva em abstrato é de ${formatarNum(exibido, 1)} anos.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Pela tabela escalonada do Art. 109 do CP, a pena máxima de ${cr.faixa} prescreve em ${cr.prazoBase} anos${idd.metade ? `; incidindo a redução obrigatória pela metade do Art. 115 do CP (< 21 na data do fato ou > 70 na sentença), o prazo cai para ${formatarNum(prazoFinal, 1)} anos` : ', sem incidência da redução etária do Art. 115 do CP'}.`,
          justC: ehCerto ? `CORRETA. O prazo é de ${formatarNum(prazoFinal, 1)} anos.` : `INCORRETA. O prazo legal exato é ${formatarNum(prazoFinal, 1)} anos.`,
          justE: ehCerto ? `INCORRETA. O prazo é mesmo de ${formatarNum(prazoFinal, 1)} anos.` : `CORRETA. O prazo correto é ${formatarNum(prazoFinal, 1)} anos.`,
          conceitoChave: 'Art. 109 CP (3-4-8-12-16-20) + Art. 115 CP (metade se <21 fato ou >70 sentença).',
          armadilha: 'Omitir a redução do Art. 115 ou errar a faixa do Art. 109.',
          estrategia: 'Ache o prazo na tabela 3-4-8-12-16-20 e verifique se aplica metade.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
          fonteNome: 'Código Penal — Arts. 109 e 115',
        })
      );
    }
  }

  // =========================================================================
  // 8B. EFETIVO MÁXIMO DE GUARDAS MUNICIPAIS (Art. 7º Lei 13.022/2014) — ~180 questões
  // =========================================================================
  const municipiosGm = [
    { nome: 'município pequeno A', pop: 15000 },
    { nome: 'município pequeno B', pop: 25000 },
    { nome: 'município pequeno C', pop: 35000 },
    { nome: 'município pequeno D', pop: 45000 },
    { nome: 'município pequeno E', pop: 50000 },
    { nome: 'município médio A', pop: 80000 },
    { nome: 'município médio B', pop: 100000 },
    { nome: 'município médio C', pop: 150000 },
    { nome: 'município médio D', pop: 200000 },
    { nome: 'município de porte semelhante a Imperatriz (MA)', pop: 270000 },
    { nome: 'município médio F', pop: 300000 },
    { nome: 'município médio G', pop: 400000 },
    { nome: 'município médio H', pop: 500000 },
    { nome: 'município grande A', pop: 600000 },
    { nome: 'município grande B', pop: 800000 },
    { nome: 'capital estadual de porte semelhante a São Luís (MA)', pop: 1000000 },
    { nome: 'metrópole A', pop: 1500000 },
    { nome: 'metrópole B', pop: 2000000 },
  ];
  // Um porte por faixa. Fora: 500 mil exatos (a lei fala em “menos de” e “mais de”) e 600 mil (0,2% ficaria abaixo do piso do art. 7º, III).
  const populacoesDeProva = new Set([35000, 50000, 80000, 270000, 400000, 800000, 1500000]);
  for (let i = 0; i < municipiosGm.length; i++) {
    const m = municipiosGm[i];
    if (!populacoesDeProva.has(m.pop)) continue;
    const taxa = m.pop <= 50000 ? 0.004 : m.pop <= 500000 ? 0.003 : 0.002;
    const taxaTxt = m.pop <= 50000 ? '0,4%' : m.pop <= 500000 ? '0,3%' : '0,2%';
    const teto = Math.round(m.pop * taxa);
    const banca = bancas[i % bancas.length];

    out.push(
      criarMC({
        id: `eng-gmi-efetivo-mc-${i}`,
        concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
        banca,
        concursoOrigem: `Estatuto Geral das Guardas Municipais (Art. 7º Lei 13.022/14) — ${banca}`,
        cargoOrigem: 'Guarda Municipal de Imperatriz',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'especifica-gmi',
        topicoId: 'lei-13022',
        topicoNome: 'Limites de Efetivo das Guardas Municipais (Art. 7º Lei nº 13.022/2014)',
        enunciado: `Considerando um ${m.nome} com população oficial de ${m.pop.toLocaleString('pt-BR')} habitantes, qual é o percentual limite e o efetivo MÁXIMO permitido para sua Guarda Municipal segundo o Art. 7º da Lei Federal nº 13.022/2014?`,
        corretaTexto: `${taxaTxt} da população: até ${teto.toLocaleString('pt-BR')} guardas.`,
        corretaJust: `Art. 7º Lei 13.022/14: <=50 mil (0,4%), >50 mil até 500 mil (0,3%), >500 mil (0,2%). ${taxaTxt} × ${m.pop.toLocaleString('pt-BR')} = ${teto.toLocaleString('pt-BR')}.`,
        distratores: [
          { texto: `${taxa === 0.004 ? '0,3%' : '0,4%'} da população: até ${Math.round(m.pop * (taxa === 0.004 ? 0.003 : 0.004)).toLocaleString('pt-BR')} guardas.`, just: `O percentual de ${taxa === 0.004 ? '0,3% vale para mais de 50 mil e menos de 500 mil' : '0,4% só vale até 50 mil'} habitantes.` },
          { texto: `${taxa === 0.002 ? '0,3%' : '0,2%'} da população: até ${Math.round(m.pop * (taxa === 0.002 ? 0.003 : 0.002)).toLocaleString('pt-BR')} guardas.`, just: `O percentual de ${taxa === 0.002 ? '0,3% vale para mais de 50 mil e menos de 500 mil' : '0,2% só vale acima de 500 mil'} habitantes.` },
          { texto: `1,0% da população: até ${Math.round(m.pop * 0.01).toLocaleString('pt-BR')} guardas.`, just: 'A Lei 13.022/14 não prevê percentual de 1,0% em nenhuma faixa.' },
        ],
        explicacao: `Art. 7º da Lei nº 13.022/2014:\n- Até 50.000 hab.: 0,4%\n- Mais de 50.000 até 500.000 hab. (caso de Imperatriz!): 0,3%\n- Mais de 500.000 hab.: 0,2%.\nCálculo: ${m.pop.toLocaleString('pt-BR')} × ${taxaTxt} = ${teto.toLocaleString('pt-BR')} guardas.`,
        conceitoChave: 'Art. 7º Lei 13.022/14: 0,4% (<=50k) | 0,3% (50k–500k) | 0,2% (>500k).',
        armadilha: 'Confundir 0,3% (0,003) com 3% (0,03) ou errar a faixa de Imperatriz (0,3%).',
        estrategia: 'Quanto MAIOR a cidade, MENOR o percentual: 0,4% -> 0,3% -> 0,2%.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm',
        fonteNome: 'Lei Federal nº 13.022/2014 — Art. 7º',
      })
    );

    const certo = i % 2 === 0;
    const tetoMostrado = certo ? teto : Math.round(m.pop * (taxa === 0.003 ? 0.004 : 0.003));
    out.push(
      criarCE({
        id: `eng-gmi-efetivo-ce-${i}`,
        concursoAlvo: ['gmi-imperatriz'],
        concursoOrigem: 'Lei nº 13.022/2014 (Art. 7º) — CEBRASPE',
        cargoOrigem: 'Guarda Municipal',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'especifica-gmi',
        topicoId: 'lei-13022',
        topicoNome: 'Limites de Efetivo da Guarda Municipal (Art. 7º)',
        enunciado: `Nos termos do Art. 7º da Lei nº 13.022/2014, um ${m.nome} com ${m.pop.toLocaleString('pt-BR')} habitantes pode manter guarda municipal com efetivo máximo legal de ${tetoMostrado.toLocaleString('pt-BR')} integrantes.`,
        gabarito: certo ? 'C' : 'E',
        explicacao: `${certo ? 'CERTO' : 'ERRADO'}. O Art. 7º da Lei nº 13.022/2014 limita o efetivo da Guarda Municipal a 0,4% (até 50 mil hab.), 0,3% (>50 mil até 500 mil) e 0,2% (>500 mil). Para ${m.pop.toLocaleString('pt-BR')} hab., aplica-se ${taxaTxt} = máximo de ${teto.toLocaleString('pt-BR')} guardas.`,
        justC: certo ? `CORRETA. ${taxaTxt} de ${m.pop.toLocaleString('pt-BR')} = ${teto.toLocaleString('pt-BR')}.` : `INCORRETA. O teto exato é ${teto.toLocaleString('pt-BR')} (${taxaTxt}).`,
        justE: certo ? `INCORRETA. A conta está certa: ${taxaTxt} de ${m.pop.toLocaleString('pt-BR')} = ${teto.toLocaleString('pt-BR')}.` : `CORRETA. O percentual correto é ${taxaTxt} (${teto.toLocaleString('pt-BR')} guardas).`,
        conceitoChave: 'Art. 7º Lei 13.022/14: 0,4% / 0,3% / 0,2%.',
        armadilha: 'Trocar o percentual da faixa populacional.',
        estrategia: '<=50k: 0,4%; 50k–500k: 0,3%; >500k: 0,2%.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm',
        fonteNome: 'Lei nº 13.022/2014 — Art. 7º',
      })
    );
  }

  // =========================================================================
  // 8C. RENOVAÇÃO DE CNH POR IDADE (Art. 147 § 2º CTB — Lei nº 14.071/2020) — ~180 questões
  // =========================================================================
  const idadesCnh = [21, 25, 30, 35, 40, 45, 48, 49, 50, 52, 55, 60, 65, 68, 69, 70, 72, 75, 80, 85];
  const catsCnh = ['categoria B', 'categoria A/B', 'categoria C (com EAR)', 'categoria D (transporte coletivo)', 'categoria E'];
  for (let ii = 0; ii < idadesCnh.length; ii++) {
    const idade = idadesCnh[ii];
    const validade = idade < 50 ? 10 : idade < 70 ? 5 : 3;
    const faixaDesc = idade < 50 ? 'idade inferior a 50 anos' : idade < 70 ? 'idade igual ou superior a 50 anos e inferior a 70 anos' : 'idade igual ou superior a 70 anos';

    for (let ci = 0; ci < 3; ci++) {
      const cat = catsCnh[(ii + ci) % catsCnh.length];
      const banca = bancas[(ii + ci) % bancas.length];
      if (ci === 0) {
        out.push(
          criarMC({
            id: `eng-ctb-renov-mc-${idade}-${ci}`,
            concursoAlvo: TRANSITO_TODOS,
            banca,
            concursoOrigem: `CTB Renovação de CNH (Art. 147 §2º) — ${banca}`,
            cargoOrigem: 'Agente de Trânsito',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'ctb-especifica',
            topicoId: 'habilitacao-veiculos',
            topicoNome: 'Validade do Exame de Aptidão Física e Mental (Art. 147, § 2º CTB)',
            enunciado: `Um condutor habilitado na ${cat} com exatamente ${idade} anos de idade realiza a renovação da CNH sem indícios de deficiência física/mental progressiva. De acordo com o Art. 147, § 2º do CTB (Lei nº 14.071/2020), o prazo de validade do exame de aptidão física e mental será de:`,
            corretaTexto: `${validade} anos.`,
            corretaJust: `Art. 147, § 2º CTB: < 50 anos = 10 anos; >= 50 e < 70 anos = 5 anos; >= 70 anos = 3 anos. Para ${idade} anos -> ${validade} anos.`,
            distratores: [
              { texto: `${validade === 10 ? 5 : 10} anos.`, just: `Para ${idade} anos (${faixaDesc}), a validade legal é de ${validade} anos.` },
              { texto: `${validade === 3 ? 5 : 3} anos.`, just: validade === 3 ? 'Cinco anos valem para quem tem de 50 a 69 anos.' : 'Três anos valem para quem tem 70 anos ou mais.' },
              { texto: '2 anos.', just: 'A lei só prevê 10, 5 ou 3 anos, conforme a idade. Prazo menor depende de indicação do perito.' },
            ],
            explicacao: `Art. 147, § 2º do CTB (Lei 14.071/2020):\n- Menos de 50 anos -> 10 anos\n- 50 a 69 anos -> 5 anos\n- 70 anos ou mais -> 3 anos.\nPara ${idade} anos -> ${validade} anos.`,
            conceitoChave: 'Renovação CNH (Art. 147 §2º): <50 = 10a | 50–69 = 5a | >=70 = 3a.',
            armadilha: 'Usar a regra antiga revogada (<65 = 5 anos; >=65 = 3 anos) ou errar os pontos de corte (50 e 70 anos)!',
            estrategia: 'Cortes exatos: 50 anos (cai de 10 para 5) e 70 anos (cai de 5 para 3).',
            dificuldade: idade === 49 || idade === 50 || idade === 69 || idade === 70 ? 'Médio' : 'Fácil',
            fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
            fonteNome: 'CTB — Art. 147, § 2º (Lei nº 14.071/2020)',
          })
        );
      } else {
        const ehCerto = (ii + ci) % 2 === 0;
        const valExibida = ehCerto ? validade : validade === 10 ? 5 : validade === 5 ? 3 : 5;
        out.push(
          criarCE({
            id: `eng-ctb-renov-ce-${idade}-${ci}`,
            concursoAlvo: TRANSITO_TODOS,
            concursoOrigem: 'CTB Renovação CNH — CEBRASPE',
            cargoOrigem: 'Agente de Trânsito / PRF',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'ctb-especifica',
            topicoId: 'habilitacao-veiculos',
            topicoNome: 'Validade da CNH por Idade (Art. 147 § 2º)',
            enunciado: `Pelo Art. 147, § 2º do CTB (sem restrição médica específica), condutor da ${cat} com ${idade} anos de idade terá validade de ${valExibida} anos no exame de aptidão física e mental.`,
            gabarito: ehCerto ? 'C' : 'E',
            explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Segundo o Art. 147, § 2º do CTB (Lei nº 14.071/2020), a validade do exame é de 10 anos (<50 anos), 5 anos (50 a 69 anos) e 3 anos (>=70 anos). Para ${idade} anos (${faixaDesc}), a validade legal é de ${validade} anos.`,
            justC: ehCerto ? `CORRETA. ${idade} anos -> ${validade} anos.` : `INCORRETA. Para ${idade} anos o prazo é ${validade} anos, não ${valExibida} anos.`,
            justE: ehCerto ? `INCORRETA. Com ${idade} anos de idade, a validade é mesmo de ${validade} anos.` : `CORRETA. O correto para ${idade} anos é ${validade} anos.`,
            conceitoChave: '<50 = 10 anos | 50–69 = 5 anos | >=70 = 3 anos.',
            armadilha: 'Confundir os limites de 50 e 70 anos.',
            estrategia: '10 (<50) -> 5 (50 a 69) -> 3 (>=70).',
            dificuldade: 'Fácil',
            fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
            fonteNome: 'CTB — Art. 147, § 2º',
          })
        );
      }
    }
  }

  // =========================================================================
  // 8D. COMPETÊNCIA CRIMINAL (Justiça Federal vs Estadual vs JME vs Júri) — 20 cenários × 3 = 60 questões
  // =========================================================================
  const casosComp = [
    { caso: 'furto qualificado contra agência da Caixa Econômica Federal (empresa pública federal)', juizo: 'Justiça Federal (Art. 109, IV, CF/88)', motivo: 'A CEF é empresa pública federal; crimes contra seus bens/serviços competem à Justiça Federal e investigação à PF.' },
    { caso: 'roubo contra agência do Banco do Brasil (sociedade de economia mista federal)', juizo: 'Justiça Estadual (Súmula 42 do STJ)', motivo: 'O Art. 109, IV exclui sociedades de economia mista (Banco do Brasil, Petrobras) -> Justiça Estadual!' },
    { caso: 'contravenção penal praticada dentro de repartição pública federal em detrimento da União', juizo: 'Justiça Estadual (Art. 109, IV, CF/88 — ressalva expressa)', motivo: 'A CF/88 exclui expressamente as contravenções penais da competência da Justiça Federal.' },
    { caso: 'crime de moeda falsa com notas de excelente qualidade capazes de iludir o homem médio', juizo: 'Justiça Federal (Art. 109, IV, CF/88)', motivo: 'Moeda falsa idônea atinge interesse direto da União/Banco Central -> Justiça Federal.' },
    { caso: 'utilização de papel-moeda grosseiramente falsificado para enganar comerciante local (estelionato)', juizo: 'Justiça Estadual (Súmula 73 do STJ)', motivo: 'Súmula 73 STJ: falsificação grosseira configura estelionato (não moeda falsa), sendo de competência da Justiça Estadual.' },
    { caso: 'roubo de malote de agência franqueada privada dos Correios (ECT)', juizo: 'Justiça Estadual (jurisprudência do STJ — franqueada privada)', motivo: 'Agência franqueada privada suporta o prejuízo patrimonial sozinha -> Justiça Estadual (diferente de agência própria da ECT, que é Federal).' },
    { caso: 'roubo contra agência própria da Empresa Brasileira de Correios e Telégrafos (ECT)', juizo: 'Justiça Federal (Art. 109, IV, CF/88)', motivo: 'ECT é empresa pública federal; prejuízo direto à agência própria atrai Justiça Federal.' },
    { caso: 'tráfico internacional (transnacional) de drogas apreendidas em aeroporto internacional', juizo: 'Justiça Federal (Art. 109, V, CF/88 + Art. 70 Lei 11.343/06)', motivo: 'Transnacionalidade do tráfico de entorpecentes (tratado internacional) atrai a competência federal e a atribuição da PF.' },
    { caso: 'tráfico interno de entorpecentes entre municípios do mesmo Estado sem conexão interestadual/internacional', juizo: 'Justiça Estadual (Art. 144, § 4º, CF/88)', motivo: 'Tráfico puramente interno compete à Justiça Estadual e apuração à Polícia Civil.' },
    { caso: 'crime doloso contra a vida de civil praticado por Policial Militar estadual em serviço', juizo: 'Tribunal do Júri da Justiça Estadual (Art. 125, § 4º, CF/88)', motivo: 'Homicídio doloso de PM estadual contra civil é SEMPRE do Tribunal do Júri comum.' },
    { caso: 'crime militar de deserção praticado por Soldado da Polícia Militar do Maranhão', juizo: 'Justiça Militar Estadual (Art. 125, § 4º, CF/88)', motivo: 'Crime propriamente militar cometido por militar estadual -> Justiça Militar Estadual.' },
    { caso: 'desacato praticado por civil contra Policial Militar estadual durante abordagem na via pública', juizo: 'Justiça Comum Estadual (Art. 125, § 4º, CF/88)', motivo: 'A Justiça Militar Estadual NUNCA julga civis!' },
    { caso: 'crime praticado a bordo de aeronave comercial em voo doméstico ou estacionada no aeroporto', juizo: 'Justiça Federal (Art. 109, IX, CF/88)', motivo: 'Crimes a bordo de aeronaves ou navios de grande porte competem à Justiça Federal.' },
    { caso: 'furto praticado no interior de pequena embarcação a motor (lancha) em rio municipal', juizo: 'Justiça Estadual (Jurisprudência STJ)', motivo: 'Art. 109, IX refere-se a "navio" (embarcação de grande porte apta a viagens internacionais/alto-mar), não a pequenas embarcações.' },
    { caso: 'crime de disputa sobre direitos indígenas (interesses coletivos da comunidade indígena)', juizo: 'Justiça Federal (Art. 109, XI, CF/88)', motivo: 'Disputa sobre direitos indígenas compete à Justiça Federal (mas crime comum isolado envolvendo indígena individualmente é da Justiça Estadual — Súmula 140 STJ).' },
    { caso: 'lesão corporal comum praticada contra pessoa indígena por motivo pessoal alheio a direitos indígenas', juizo: 'Justiça Estadual (Súmula 140 do STJ)', motivo: 'Súmula 140 STJ: compete à Justiça Comum Estadual processar e julgar crime em que o indígena figure como autor ou vítima, salvo disputa de direitos indígenas.' },
    { caso: 'estelionato previdenciário mediante fraude contra o INSS (autarquia federal)', juizo: 'Justiça Federal (Art. 109, IV, CF/88)', motivo: 'O INSS é autarquia federal; fraude previdenciária em seu detrimento é de competência da Justiça Federal.' },
    { caso: 'falsificação de passaporte emitido pela Polícia Federal', juizo: 'Justiça Federal (Art. 109, IV, CF/88)', motivo: 'Na FALSIFICAÇÃO, olha-se o órgão expedidor: o passaporte é emitido pela Polícia Federal, e o crime lesa serviço da União. No USO de documento falso, vale o órgão a que o documento foi apresentado (Súmula 546 do STJ).' },
    { caso: 'crime contra o Sistema Financeiro Nacional (Lei nº 7.492/1986 — colarinho branco)', juizo: 'Justiça Federal (Art. 109, VI, CF/88 + Art. 26 Lei 7.492/86)', motivo: 'Previsão legal expressa atribuindo à Justiça Federal os crimes contra o SFN.' },
    { caso: 'crime cometido por prefeito municipal envolvendo verba federal sujeita a prestação de contas perante órgão federal', juizo: 'Justiça Federal (TRF — Súmula 208 do STJ)', motivo: 'Súmula 208 STJ: verba federal sujeita a prestação de contas perante órgão federal atrai a Justiça Federal (se já incorporada ao patrimônio municipal, Súmula 209 -> Estadual).' },
  ];
  const ORGAOS = {
    federal: { nome: 'Justiça Federal', erro: 'A Justiça Federal só julga as hipóteses do art. 109 da CF, e este caso não está nelas.' },
    estadual: { nome: 'Justiça Estadual comum', erro: 'A Justiça Estadual fica com o que a Constituição não reserva a outro órgão, e este caso está reservado.' },
    singular: { nome: 'Juiz singular da Justiça Estadual', erro: 'Crime doloso contra a vida vai a júri, e não a juiz singular.' },
    militar: { nome: 'Justiça Militar estadual', erro: 'A Justiça Militar estadual só julga militares dos estados, por crimes militares, e não julga o crime doloso contra a vida de civil.' },
    juri: { nome: 'Tribunal do Júri', erro: 'O júri julga os crimes dolosos contra a vida, e este caso não é um deles.' },
  };
  const orgaoDe = (juizo: string) =>
    juizo.startsWith('Tribunal do Júri') ? ORGAOS.juri
    : juizo.startsWith('Justiça Militar') ? ORGAOS.militar
    : juizo.startsWith('Justiça Federal') ? ORGAOS.federal
    : ORGAOS.estadual;

  for (let i = 0; i < casosComp.length; i++) {
    const c = casosComp[i];
    const certo = orgaoDe(c.juizo);
    const dists = (certo === ORGAOS.juri
      ? [ORGAOS.federal, ORGAOS.singular, ORGAOS.militar]
      : [ORGAOS.federal, ORGAOS.estadual, ORGAOS.militar, ORGAOS.juri].filter((o) => o !== certo)
    ).slice(0, 3);
    const b = bancas[i % bancas.length];

    out.push(
      criarMC({
        id: `eng-comp-mc-${i}`,
        concursoAlvo: ['pf-agente', 'pcma-investigador', 'pmma-soldado'],
        banca: b,
        concursoOrigem: `Competência Criminal Constitucional (Art. 109/125 CF) — ${b}`,
        cargoOrigem: 'Agente PF / Investigador PCMA / Oficial PMMA',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'dir-processual-penal',
        topicoId: 'cpp-competencia-criminal',
        topicoNome: 'Competência Criminal (Justiça Federal, Estadual, Militar e Júri)',
        enunciado: `Em caso concreto submetido à análise policial, apura-se a prática de ${c.caso}. Segundo a Constituição Federal e a jurisprudência sumulada do STF/STJ, qual é o órgão jurisdicional competente?`,
        corretaTexto: `${certo.nome}.`,
        corretaJust: c.motivo,
        distratores: dists.map((d) => ({ texto: `${d.nome}.`, just: d.erro })),
        explicacao: `Competência: ${c.juizo}. Fundamentação: ${c.motivo}`,
        conceitoChave: `${c.caso} -> ${c.juizo}.`,
        armadilha: 'Confundir Empresa Pública (Federal) com Sociedade de Economia Mista (Estadual — Súmula 42 STJ) ou JME com JMU.',
        estrategia: 'Verifique: União/Autarquia/Empresa Pública = Federal; SEM/Contravenção/Falso grosseiro = Estadual; PM doloso contra vida civil = Júri.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
        fonteNome: 'CF/88 Arts. 109 e 125 & Súmulas STJ',
      })
    );

    const ehCerto = i % 2 === 0;
    out.push(
      criarCE({
        id: `eng-comp-ce-${i}`,
        concursoAlvo: ['pf-agente', 'pcma-investigador', 'pmma-soldado'],
        concursoOrigem: 'Competência Criminal CF/88 — CEBRASPE',
        cargoOrigem: 'Carreiras Policiais',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'dir-processual-penal',
        topicoId: 'cpp-competencia-criminal',
        topicoNome: 'Competência Criminal (Arts. 109 e 125 CF)',
        enunciado: `No caso de ${c.caso}, a competência jurisdicional segundo a CF/88 e os Tribunais Superiores é da ${ehCerto ? certo.nome : dists[0].nome}.`,
        gabarito: ehCerto ? 'C' : 'E',
        explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Competência correta: ${c.juizo}. ${c.motivo}`,
        justC: ehCerto ? `CORRETA. ${c.motivo}` : `INCORRETA. Competência: ${c.juizo}.`,
        justE: ehCerto ? `INCORRETA. O órgão indicado é mesmo o competente. ${c.motivo}` : `CORRETA. ${c.motivo}`,
        conceitoChave: `${c.juizo} — ${c.motivo}`,
        armadilha: 'Inverter Justiça Federal e Justiça Estadual nas súmulas do STJ.',
        estrategia: 'Aplique Súmulas 42, 73, 140, 208/209 STJ e Art. 109/125 CF.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
        fonteNome: 'CF/88 & Súmulas STJ',
      })
    );
  }

  // =========================================================================
  // 8E. TIPIFICAÇÃO PENAL PRÁTICA EM CASOS CONCRETOS (Crimes contra Administração, Patrimônio, Pessoa) — 24 cenários × 3 = 72
  // =========================================================================
  const TOPICO_DO_CASO = {
    adm: { disc: 'dir-penal', id: 'crimes-administracao-publica' },
    pat: { disc: 'dir-penal', id: 'crimes-patrimonio' },
    pes: { disc: 'dir-penal', id: 'crimes-contra-pessoa' },
    fe: { disc: 'dir-penal', id: 'crimes-fe-publica' },
    jus: { disc: 'dir-penal', id: 'crimes-fe-publica' },
    tor: { disc: 'legislacao-especial', id: 'lei-tortura-9455' },
  } as const;
  /** `perto`: posições dos crimes que se confundem com o do caso; o primeiro também serve ao item errado. */
  const casosPenais: { top: keyof typeof TOPICO_DO_CASO; perto: number[]; cen: string; crime: string; obs: string }[] = [
    { top: 'adm', perto: [1, 8, 2], cen: 'servidor público apropria-se de notebook da repartição do qual tinha a posse em razão do cargo', crime: 'Peculato-apropriação (Art. 312, caput, 1ª parte, CP)', obs: 'Posse prévia lícita em razão do cargo + inversão do ânimo = Peculato-apropriação.' },
    { top: 'adm', perto: [0, 3, 12], cen: 'servidor público, sem ter a posse do bem, subtrai impressora da repartição valendo-se da facilidade proporcionada pelo crachá funcional', crime: 'Peculato-furto / impróprio (Art. 312, § 1º, CP)', obs: 'Não tem a posse prévia, mas subtrai valendo-se da facilidade do cargo.' },
    { top: 'adm', perto: [3, 4, 10], cen: 'servidor público exige vantagem indevida de cidadão para liberar alvará municipal', crime: 'Concussão (Art. 316, caput, CP)', obs: 'Verbo núcleo EXIGIR = Concussão (crime formal; consuma-se com a exigência).' },
    { top: 'adm', perto: [2, 4, 5], cen: 'servidor público solicita propina ou aceita promessa de dinheiro para omitir ato de fiscalização', crime: 'Corrupção Passiva (Art. 317, caput, CP)', obs: 'Verbos SOLICITAR, RECEBER ou ACEITAR promessa = Corrupção Passiva.' },
    { top: 'adm', perto: [3, 2, 19], cen: 'motorista abordado em blitz oferece dinheiro ao agente de trânsito para não ser autuado', crime: 'Corrupção Ativa (Art. 333, CP)', obs: 'Particular que OFERECE ou PROMETE vantagem indevida a funcionário público.' },
    { top: 'adm', perto: [6, 7, 3], cen: 'servidor público retarda ato de ofício para satisfazer sentimento pessoal de inimizade contra o requerente', crime: 'Prevaricação (Art. 319, CP)', obs: 'Interesse ou sentimento PESSOAL = Prevaricação.' },
    { top: 'adm', perto: [5, 7, 3], cen: 'servidor público deixa de autuar estabelecimento cedendo a pedido insistente de vereador amigo', crime: 'Corrupção Passiva Privilegiada (Art. 317, § 2º, CP)', obs: 'Ceder a PEDIDO OU INFLUÊNCIA DE OUTREM (sem pedir propina) = Corrupção Passiva Privilegiada!' },
    { top: 'adm', perto: [5, 6, 3], cen: 'chefe de seção deixa, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo', crime: 'Condescendência Criminosa (Art. 320, CP)', obs: 'Indulgência (pena/clemência) ao deixar de responsabilizar subordinado = Art. 320 CP.' },
    { top: 'adm', perto: [0, 1, 5], cen: 'funcionário autorizado insere dados falsos nos sistemas informatizados da Administração para obter vantagem indevida', crime: 'Inserção de dados falsos em sistema de informações (Art. 313-A, CP)', obs: 'Funcionário autorizado que insere/altera/exclui dados falsos em sistema público = Peculato eletrônico (Art. 313-A).' },
    { top: 'pat', perto: [10, 11, 12], cen: 'agente subtrai celular da vítima mediante emprego de grave ameaça com arma de fogo', crime: 'Roubo majorado pelo emprego de arma de fogo (Art. 157, § 2º-A, I, CP)', obs: 'Subtração com violência ou grave ameaça + arma de fogo (aumento de 2/3).' },
    { top: 'pat', perto: [9, 11, 13], cen: 'agente constrange a vítima com arma de fogo a digitar a senha do aplicativo bancário e fazer transferência PIX', crime: 'Extorsão (Art. 158, CP)', obs: 'Quando a colaboração da vítima é indispensável (digitar senha/transferir) = Extorsão, e não roubo. O crime é formal (Súmula 96 do STJ).' },
    { top: 'pat', perto: [9, 12, 10], cen: 'agente subtrai mercadoria sem violência e, logo após, agride o segurança que tentava retê-lo para garantir a posse do bem', crime: 'Roubo Impróprio (Art. 157, § 1º, CP)', obs: 'Violência/grave ameaça empregada DEPOIS da subtração para assegurar a impunidade ou detenção da coisa.' },
    { top: 'pat', perto: [11, 9, 13], cen: 'agente subtrai bolsa de vítima distraída sem violência, mediante destreza, sendo seguido imediatamente por populares', crime: 'Furto qualificado pela destreza (Art. 155, § 4º, II, CP)', obs: 'Sem violência ou grave ameaça à pessoa -> Furto qualificado.' },
    { top: 'pat', perto: [12, 10, 14], cen: 'agente induz idoso em erro por telefone, convencendo-o a transferir voluntariamente valores para conta fraudulenta', crime: 'Estelionato contra idoso / fraude eletrônica (Art. 171, §§ 2º-A e 4º, CP)', obs: 'Obtenção de vantagem ilícita mediante ardil/fraude mantendo a vítima em erro (sem violência/ameaça).' },
    { top: 'pat', perto: [13, 12, 9], cen: 'sujeito adquire celular sabendo ser produto de roubo para revendê-lo em sua loja comercial', crime: 'Receptação Qualificada (Art. 180, § 1º, CP)', obs: 'No exercício de atividade comercial ou industrial (reclusão de 3 a 8 anos).' },
    { top: 'pes', perto: [16, 17, 23], cen: 'homem mata a ex-companheira por razões da condição do sexo feminino em contexto de violência doméstica', crime: 'Feminicídio (Art. 121-A, CP)', obs: 'Crime autônomo desde a Lei nº 14.994/2024: reclusão de 20 a 40 anos, hediondo e sem livramento condicional.' },
    { top: 'pes', perto: [17, 15, 23], cen: 'agente mata terceiro sob domínio de violenta emoção logo em seguida a injusta provocação da vítima', crime: 'Homicídio Privilegiado (Art. 121, § 1º, CP)', obs: 'Causa de diminuição de pena de 1/6 a 1/3 (não é hediondo se não houver qualificadora objetiva).' },
    { top: 'pes', perto: [16, 15, 23], cen: 'agente limpa arma de fogo sem conferir se está carregada, e o disparo acidental mata um colega', crime: 'Homicídio Culposo (Art. 121, § 3º, CP)', obs: 'Não houve intenção nem aceitação do resultado: a morte veio da falta de cuidado (imprudência). Pena de detenção de 1 a 3 anos.' },
    { top: 'adm', perto: [19, 4, 20], cen: 'particular opõe-se à execução de prisão legal mediante violência ou ameaça contra os policiais', crime: 'Resistência (Art. 329, CP)', obs: 'Oposição mediante VIOLÊNCIA ou AMEAÇA contra funcionário competente = Resistência (sem violência seria Desobediência).' },
    { top: 'adm', perto: [18, 20, 22], cen: 'particular xinga e ofende a dignidade de guarda municipal no exercício da função pública', crime: 'Desacato (Art. 331, CP)', obs: 'STF (ADPF 496) e STJ confirmaram que o crime de desacato foi recepcionado pela CF/88 e não viola o Pacto de San José.' },
    { top: 'fe', perto: [21, 22, 18], cen: 'suspeito preso em flagrante informa nome falso aos policiais na delegacia para tentar ocultar mandado de prisão anterior', crime: 'Falsa Identidade (Art. 307, CP)', obs: 'Súmula 522 STJ: é típica a conduta de atribuir-se falsa identidade perante autoridade policial, ainda que em situação de alegada autodefesa.' },
    { top: 'jus', perto: [22, 20, 19], cen: 'pessoa aciona delegacia comunicando roubo que sabe não ter ocorrido, para justificar em casa o dinheiro que gastou', crime: 'Comunicação Falsa de Crime ou Contravenção (Art. 340, CP)', obs: 'Comunicar crime inexistente sem imputar a pessoa determinada = Art. 340 (se imputasse a alguém específico sabendo inocente seria Denunciação Caluniosa, Art. 339!).' },
    { top: 'jus', perto: [21, 20, 19], cen: 'pessoa dá causa à instauração de inquérito policial contra vizinho, imputando-lhe crime de que o sabe inocente', crime: 'Denunciação Caluniosa (Art. 339, CP)', obs: 'Imputar crime/infração ético-disciplinar a pessoa DETERMINADA sabendo-a inocente dando causa a investigação = Art. 339 CP.' },
    { top: 'tor', perto: [2, 10, 18], cen: 'agente policial constrange preso mediante violência física para obter confissão de comparsas', crime: 'Tortura-prova (Art. 1º, I, "a", Lei nº 9.455/1997)', obs: 'Com aumento de 1/6 a 1/3 por ser agente público + perda automática do cargo (Art. 1º, §§ 4º e 5º).' },
  ];

  for (let i = 0; i < casosPenais.length; i++) {
    const cp = casosPenais[i];
    const topico = TOPICO_DO_CASO[cp.top];
    const b = bancas[i % bancas.length];

    out.push(
      criarMC({
        id: `eng-penal-tip-mc-${i}`,
        concursoAlvo: TODAS_POLICIAS,
        banca: b,
        concursoOrigem: `Direito Penal (Tipificação Prática) — ${b}`,
        cargoOrigem: 'Carreiras Policiais',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: topico.disc,
        topicoId: topico.id,
        topicoNome: 'Tipificação de Crimes em Casos Concretos (CP e Leis Especiais)',
        enunciado: `Em ocorrência policial registrada em plantão, apurou-se que ${cp.cen}. Qual é o crime?`,
        corretaTexto: cp.crime,
        corretaJust: cp.obs,
        distratores: [
          ...cp.perto.map((posicao) => {
            const o = casosPenais[posicao];
            return { texto: o.crime, just: `Não é o caso narrado. Esse crime ocorre quando ${o.cen}.` };
          }),
        ],
        explicacao: `Tipificação correta: ${cp.crime}. Fundamentação: ${cp.obs}`,
        conceitoChave: `${cp.crime} — ${cp.obs}`,
        armadilha: 'Confundir verbos nucleares próximos (ex.: exigir x solicitar; roubo x extorsão; Art. 339 x Art. 340).',
        estrategia: 'Identifique exatamente o verbo nuclear, a qualidade do sujeito ativo e a existência ou não de violência/fraude.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
        fonteNome: 'Código Penal Brasileiro & Súmulas STJ',
      })
    );

    const ehCerto = i % 2 === 0;
    out.push(
      criarCE({
        id: `eng-penal-tip-ce-${i}`,
        concursoAlvo: TODAS_POLICIAS,
        concursoOrigem: 'Direito Penal (Casos Práticos) — CEBRASPE',
        cargoOrigem: 'Carreiras Policiais',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: topico.disc,
        topicoId: topico.id,
        topicoNome: 'Tipificação Penal em Casos Concretos',
        enunciado: `A conduta em que ${cp.cen} configura o crime de ${ehCerto ? cp.crime : casosPenais[cp.perto[0]].crime}.`,
        gabarito: ehCerto ? 'C' : 'E',
        explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Tipificação exata: ${cp.crime}. ${cp.obs}`,
        justC: ehCerto ? `CORRETA. ${cp.obs}` : `INCORRETA. O delito configurado é ${cp.crime}.`,
        justE: ehCerto ? `INCORRETA. O fato narrado é mesmo ${cp.crime}.` : `CORRETA. Trata-se de ${cp.crime}.`,
        conceitoChave: `${cp.crime}: ${cp.obs}`,
        armadilha: 'Trocar crimes afins do mesmo capítulo.',
        estrategia: 'Cheque os elementos objetivos do tipo penal.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
        fonteNome: 'Código Penal Brasileiro',
      })
    );
  }

  // =========================================================================
  // 8F. DIREITO ADMINISTRATIVO — LICITAÇÕES LEI 14.133, ATOS, SERVIDORES & IMPERATRIZ (~120 questões)
  // =========================================================================
  const casosAdm: { disc: string; top: string; cen: string; perg: string; resp: string; porque: string; erradas: [string, string][]; cursos: ConcursoId[] }[] = [
    { disc: 'dir-administrativo', top: 'atos-administrativos', cen: 'A Administração põe fim a uma permissão de uso de bem público, dada de forma legal, porque o interesse público mudou', perg: 'Que instituto é esse e quais são os efeitos?', resp: 'Revogação, com efeitos ex nunc', porque: 'O ato era legal e saiu por mérito: só a própria Administração revoga, e os efeitos não retroagem.', erradas: [['Anulação, com efeitos ex tunc', 'Anulação exige ilegalidade, e a permissão era legal.'], ['Revogação, com efeitos ex tunc', 'A revogação não retroage: respeita os efeitos já produzidos.'], ['Cassação, com efeitos ex nunc', 'Cassação pune o beneficiário que descumpre as condições do ato.']], cursos: TODAS_CARREIRAS },
    { disc: 'dir-administrativo', top: 'atos-administrativos', cen: 'O Judiciário desfaz a demissão de um servidor estável aplicada sem processo administrativo disciplinar', perg: 'Que instituto é esse e quais são os efeitos?', resp: 'Anulação, com efeitos ex tunc', porque: 'Faltou o processo exigido pela Constituição. É controle de legalidade, e os efeitos retroagem.', erradas: [['Revogação, com efeitos ex nunc', 'Revogação é juízo de mérito, e o Judiciário não revoga ato de outro Poder.'], ['Anulação, com efeitos ex nunc', 'Em regra, a anulação retroage à data do ato.'], ['Convalidação, com efeitos ex tunc', 'Convalidar é aproveitar o ato com vício sanável, e aqui o ato foi desfeito.']], cursos: TODAS_CARREIRAS },
    { disc: 'dir-administrativo', top: 'atos-administrativos', cen: 'A autoridade competente confirma ato praticado por subordinado sem competência, em matéria que não era exclusiva', perg: 'Que instituto é esse e quais são os efeitos?', resp: 'Convalidação, com efeitos ex tunc', porque: 'O vício de competência não exclusiva é sanável, e a convalidação alcança a data do ato original.', erradas: [['Convalidação, com efeitos ex nunc', 'A convalidação retroage à data do ato original.'], ['Revogação, com efeitos ex nunc', 'O ato foi mantido, e não retirado.'], ['Caducidade, com efeitos ex nunc', 'Caducidade é a retirada do ato porque lei nova o tornou incompatível.']], cursos: TODAS_CARREIRAS },
    { disc: 'dir-administrativo', top: 'poderes-administrativos', cen: 'A autoridade competente aplica advertência a um servidor depois de apurar a infração funcional', perg: 'Que poder administrativo foi exercido na punição?', resp: 'Poder disciplinar', porque: 'É o poder de apurar e punir infrações de servidores e de quem tem vínculo especial com a Administração.', erradas: [['Poder de polícia', 'O poder de polícia recai sobre particulares em geral, sem vínculo especial.'], ['Poder regulamentar', 'Esse poder serve para editar decretos que detalham a lei.'], ['Poder hierárquico', 'A hierarquia permite dar ordens e fiscalizar. A punição em si é expressão do poder disciplinar.']], cursos: TODAS_CARREIRAS },
    { disc: 'dir-administrativo', top: 'poderes-administrativos', cen: 'O agente de trânsito autua e manda remover o veículo parado sobre a faixa de pedestres', perg: 'Que poder administrativo foi exercido?', resp: 'Poder de polícia', porque: 'A Administração limita a conduta de particulares em favor do interesse coletivo.', erradas: [['Poder hierárquico', 'Não há hierarquia entre a Administração e o motorista.'], ['Poder disciplinar', 'Ele alcança servidores e quem tem vínculo especial, o que não é o caso do motorista.'], ['Poder regulamentar', 'O agente aplicou a lei ao caso, sem editar norma.']], cursos: TODAS_CARREIRAS },
    { disc: 'dir-administrativo', top: 'poderes-administrativos', cen: 'O prefeito edita decreto para detalhar a execução de uma lei municipal, sem criar obrigação nova', perg: 'Que poder administrativo foi exercido?', resp: 'Poder regulamentar', porque: 'O chefe do Executivo edita decreto para a fiel execução da lei, sem ir além dela.', erradas: [['Poder de polícia', 'O decreto detalhou a lei, sem limitar por si a conduta de um particular.'], ['Poder disciplinar', 'Ninguém foi punido por infração funcional.'], ['Poder hierárquico', 'O decreto vale para todos os destinatários da lei, e não só para subordinados.']], cursos: TODAS_CARREIRAS },
    { disc: 'dir-administrativo', top: 'licitacoes-contratos-14133', cen: 'Um órgão policial vai comprar viaturas padronizadas, que são bens comuns, pelo menor preço', perg: 'Que modalidade a Lei nº 14.133/2021 manda usar?', resp: 'Pregão', porque: 'O pregão é obrigatório para bens e serviços comuns (art. 6º, XLI).', erradas: [['Tomada de preços', 'Essa modalidade existia na Lei nº 8.666/1993 e não foi mantida.'], ['Leilão', 'O leilão serve para vender bens, e não para comprar.'], ['Concurso', 'O concurso escolhe trabalho técnico, científico ou artístico.']], cursos: TODAS_CARREIRAS },
    { disc: 'dir-administrativo', top: 'licitacoes-contratos-14133', cen: 'Um órgão precisa de um programa de perícia digital vendido por um único fornecedor, com exclusividade comprovada', perg: 'Como a Lei nº 14.133/2021 trata a contratação?', resp: 'Inexigibilidade de licitação', porque: 'Com fornecedor exclusivo, a competição é inviável (art. 74, I).', erradas: [['Licitação dispensável', 'Na dispensa (art. 75), a competição é possível, mas a lei permite contratar sem licitar.'], ['Licitação dispensada', 'A licitação dispensada trata da alienação de bens (art. 76).'], ['Pregão eletrônico', 'Não há com quem disputar quando o fornecedor é exclusivo.']], cursos: ['pf-agente', 'pcma-investigador', 'policia-penal'] as ConcursoId[] },
    { disc: 'dir-administrativo', top: 'licitacoes-contratos-14133', cen: 'O município vai vender veículos sem uso para o serviço e outros legalmente apreendidos', perg: 'Que modalidade a Lei nº 14.133/2021 manda usar?', resp: 'Leilão', porque: 'O leilão vende imóveis e bens móveis inservíveis ou legalmente apreendidos a quem der o maior lance (art. 6º, XL).', erradas: [['Diálogo competitivo', 'Serve para contratar obras, serviços e compras de solução complexa.'], ['Pregão', 'Serve para comprar bens e serviços comuns, e não para vender.'], ['Concorrência', 'Serve para contratar bens e serviços especiais e obras, e não para vender móveis.']], cursos: TODAS_CARREIRAS },
    { disc: 'legislacao-imperatriz', top: 'estatuto-imperatriz-prazos', cen: 'Um candidato aprovado para a Guarda Municipal de Imperatriz toma posse no cargo efetivo', perg: 'Pelo estatuto dos servidores do município (Lei nº 1.593/2015), em que prazo deve entrar em exercício?', resp: 'Em até 5 dias úteis, contados da posse', porque: 'É o prazo do art. 14 do estatuto municipal.', erradas: [['Em até 15 dias, contados da posse', 'Quinze dias é o prazo da lei federal (Lei nº 8.112/1990).'], ['Em até 30 dias, contados da posse', 'Trinta dias é o prazo para tomar posse, e não para entrar em exercício.'], ['Em até 10 dias úteis, contados da posse', 'O estatuto municipal dá metade desse prazo.']], cursos: ['gmi-imperatriz', 'transito-imperatriz'] as ConcursoId[] },
    { disc: 'estatuto-pcma', top: 'estatuto-pcma-lc20', cen: 'Um servidor da Polícia Civil do Maranhão reincide em falta punida com advertência, sem que o fato leve à demissão', perg: 'Pela Lei nº 8.508/2006, qual é o limite da suspensão?', resp: '90 dias', porque: 'O art. 63 da lei estadual limita a suspensão a 90 dias.', erradas: [['30 dias', 'Trinta dias é o teto da suspensão que pode virar multa e da que sai de sindicância.'], ['60 dias', 'A lei estadual não usa esse limite para a suspensão.'], ['120 dias', 'Passa do teto fixado no art. 63 da lei estadual.']], cursos: ['pcma-investigador'] as ConcursoId[] },
    { disc: 'geohistoria-imperatriz', top: 'fundacao-imperatriz', cen: 'Uma aula trata da origem do município de Imperatriz (MA)', perg: 'Quem fundou a povoação e quando?', resp: 'Frei Manoel Procópio, em 1852', porque: 'A fundação é datada de 16 de julho de 1852, na margem direita do rio Tocantins.', erradas: [['Bernardo Sayão, em 1958', 'Bernardo Sayão comandou a abertura da Belém-Brasília, mais de cem anos depois.'], ['Frei Manoel Procópio, em 1958', 'O nome está certo, mas a data é a da época da Belém-Brasília.'], ['Bernardo Sayão, em 1852', 'A data está certa, mas Sayão viveu no século XX.']], cursos: ['gmi-imperatriz', 'transito-imperatriz'] as ConcursoId[] },
  ];

  for (let i = 0; i < casosAdm.length; i++) {
    const ca = casosAdm[i];
    const b = bancas[i % bancas.length];

    out.push(
      criarMC({
        id: `eng-adm-caso-mc-${i}`,
        concursoAlvo: ca.cursos,
        banca: b,
        concursoOrigem: `Direito Administrativo & Estatutos — ${b}`,
        cargoOrigem: 'Carreiras Policiais e Municipais',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: ca.disc,
        topicoId: ca.top,
        topicoNome: 'Aplicação Prática de Direito Administrativo e Legislação Local',
        enunciado: `${ca.cen}. ${ca.perg}`,
        corretaTexto: `${ca.resp}.`,
        corretaJust: ca.porque,
        distratores: ca.erradas.map(([texto, just]) => ({ texto: `${texto}.`, just })),
        explicacao: `${ca.resp}. ${ca.porque}`,
        conceitoChave: `${ca.resp}: ${ca.porque}`,
        armadilha: `Marcar “${ca.erradas[0][0]}”. ${ca.erradas[0][1]}`,
        estrategia: 'Ache a palavra do caso que define o instituto e só depois leia as alternativas.',
        dificuldade: 'Médio',
        fonteUrl: ca.top === 'licitacoes-contratos-14133' ? 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm' : 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
        fonteNome: 'Direito administrativo e legislação local',
      })
    );
  }

  return out;
}
