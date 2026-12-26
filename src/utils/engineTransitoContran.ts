import { Questao } from '../types';
import { ARTIGOS_CTB_MATRIZ } from '../data/matrizesConhecimento';
import { criarCE, criarMC, formatarNum, formatarReais, TRANSITO_TODOS } from './questionEngineHelpers';

export function gerarQuestoesTransitoContran(): Questao[] {
  const out: Questao[] = [];
  let seq = 1000;
  const bancasTr = ['FSADU - Fundação Sousândrade', 'IBFC', 'VUNESP', 'FCC', 'FGV', 'CEBRASPE / CESPE'];

  // 2A. 36 CTB Articles × 4 question types = 144 questions
  const naturezasTodas: ('Leve' | 'Média' | 'Grave' | 'Gravíssima')[] = ['Leve', 'Média', 'Grave', 'Gravíssima'];

  for (let i = 0; i < ARTIGOS_CTB_MATRIZ.length; i++) {
    const a = ARTIGOS_CTB_MATRIZ[i];
    const b1 = bancasTr[i % bancasTr.length];
    const b2 = bancasTr[(i + 2) % bancasTr.length];
    const outrasNat = naturezasTodas.filter((n) => n !== a.natureza);
    // CTB, art. 259, § 4º: não soma pontos a infração com suspensão própria nem a do art. 232.
    const semPontos = a.penalidade.startsWith('Multa') && a.fatorMulta !== 5 && /suspensão/.test(a.penalidade) || a.artigo === 'Art. 232';
    const notaPontos = semPontos
      ? 'Essa infração não soma pontos no prontuário (art. 259, § 4º).'
      : `Soma ${a.pontos} pontos no prontuário (art. 259).`;
    const pontosChave = semPontos ? 'não soma pontos' : `${a.pontos} pts`;

    out.push(
      criarMC({
        id: `eng-ctb-nat-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        banca: b1,
        concursoOrigem: `CTB Infrações (${a.artigo}) — Padrão ${b1}`,
        cargoOrigem: 'Agente de Trânsito (SETRAN / DETRAN)',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ctb-especifica',
        topicoId: 'infracoes-crime-transito',
        topicoNome: 'Infrações em Espécie, Pontuação e Penalidades (CTB)',
        enunciado: `Pelo Código de Trânsito Brasileiro (${a.artigo}), ${a.conduta} é infração de natureza:`,
        corretaTexto: `${a.natureza.toLowerCase()}.`,
        corretaJust: `${a.artigo} do CTB. ${a.detalhe}`,
        distratores: outrasNat.map((nat) => ({
          texto: `${nat.toLowerCase()}.`,
          just: `O ${a.artigo} classifica a conduta como infração ${a.natureza.toLowerCase()}. ${a.detalhe}`,
        })),
        explicacao: `${a.artigo} do CTB: infração ${a.natureza.toLowerCase()}. Penalidade: ${a.penalidade}. Medida administrativa: ${a.medidaAdm}. ${notaPontos} ${a.detalhe}`,
        conceitoChave: `${a.artigo} CTB = ${a.natureza} (${pontosChave}) · ${a.penalidade}.`,
        armadilha: `Trocar a gravidade da infração do ${a.artigo} por outra categoria.`,
        estrategia: `Fixe a tabela do ${a.artigo}: ${a.natureza} / ${a.penalidade}.`,
        dificuldade: a.fatorMulta > 1 ? 'Médio' : 'Fácil',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
        fonteNome: `CTB — Lei nº 9.503/1997 (${a.artigo})`,
      })
    );

    const opcoesMedida = [
      'Retenção do veículo até apresentação de condutor habilitado',
      'Remoção do veículo',
      'Recolhimento do documento de habilitação e retenção do veículo',
      'Retenção do veículo até que a irregularidade seja sanada',
      'Não há medida administrativa prevista',
      'Recolhimento do documento de habilitação e remoção do veículo',
    ].filter((m) => m.toLowerCase() !== a.medidaAdm.toLowerCase());

    out.push(
      criarMC({
        id: `eng-ctb-med-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        banca: b2,
        concursoOrigem: `Fiscalização de Trânsito (${a.artigo}) — Padrão ${b2}`,
        cargoOrigem: 'Agente de Trânsito (SETRAN / DETRAN)',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ctb-especifica',
        topicoId: 'penalidades-medidas',
        topicoNome: 'Penalidades vs Medidas Administrativas (CTB)',
        enunciado: `Em uma fiscalização, o agente constata a infração de ${a.conduta} (CTB, ${a.artigo}). Que medida administrativa o Código prevê para o caso?`,
        corretaTexto: a.medidaAdm,
        corretaJust: `É o que prevê o ${a.artigo} do CTB. ${a.detalhe}`,
        distratores: [
          { texto: opcoesMedida[0], just: `O ${a.artigo} prevê outra resposta: ${a.medidaAdm.charAt(0).toLowerCase()}${a.medidaAdm.slice(1)}.` },
          { texto: opcoesMedida[1], just: `Essa medida é de outros artigos do CTB, não do ${a.artigo}.` },
          { texto: 'Cassação da habilitação pelo agente, no local da abordagem', just: 'Cassação é penalidade: só a autoridade de trânsito aplica, depois de processo administrativo.' },
        ],
        explicacao: `No ${a.artigo} do CTB: ${a.medidaAdm}. Não confunda com a penalidade, que cabe à autoridade de trânsito depois do processo administrativo.`,
        conceitoChave: `${a.artigo} CTB -> Medida Administrativa: ${a.medidaAdm}.`,
        armadilha: 'Confundir penalidade (autoridade) com medida administrativa (agente no local).',
        estrategia: 'Sana no local = Retenção; precisa guinchar/retirar da via = Remoção.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
        fonteNome: `CTB — Lei nº 9.503/1997 (${a.artigo})`,
      })
    );

    out.push(
      criarCE({
        id: `eng-ctb-ce-c-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        concursoOrigem: `CTB (${a.artigo}) — Padrão CEBRASPE`,
        cargoOrigem: 'Agente de Trânsito / PRF / DETRAN',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ctb-especifica',
        topicoId: 'infracoes-crime-transito',
        topicoNome: 'Infrações em Espécie (CTB)',
        enunciado: `Julgue o item a seguir. Pelo Código de Trânsito Brasileiro, ${a.conduta} é infração ${a.natureza.toLowerCase()}, punida com ${a.penalidade.charAt(0).toLowerCase()}${a.penalidade.slice(1)}.`,
        gabarito: 'C',
        explicacao: `CERTO. É o que diz o ${a.artigo} do CTB. ${notaPontos} ${a.detalhe}`,
        justC: `CORRETA. ${a.artigo} do CTB. ${a.detalhe}`,
        justE: `INCORRETA. A natureza e a penalidade do item são as do ${a.artigo}.`,
        conceitoChave: `${a.artigo}: ${a.natureza} (${pontosChave}) · ${a.penalidade}.`,
        armadilha: 'Desconfiar de fatores multiplicadores reais do CTB.',
        estrategia: `Confira natureza (${a.natureza}) + penalidade (${a.penalidade}).`,
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
        fonteNome: `CTB — ${a.artigo}`,
      })
    );

    const natErrada = outrasNat[i % outrasNat.length];
    out.push(
      criarCE({
        id: `eng-ctb-ce-e-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        concursoOrigem: `CTB (${a.artigo}) — Padrão CEBRASPE`,
        cargoOrigem: 'Agente de Trânsito / PRF / DETRAN',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ctb-especifica',
        topicoId: 'infracoes-crime-transito',
        topicoNome: 'Infrações em Espécie (CTB)',
        enunciado: `Julgue o item a seguir. Pelo Código de Trânsito Brasileiro, ${a.conduta} é infração ${natErrada.toLowerCase()}.`,
        gabarito: 'E',
        explicacao: `ERRADO. O ${a.artigo} do CTB trata a conduta como infração ${a.natureza.toLowerCase()}. ${notaPontos} ${a.detalhe}`,
        justC: `INCORRETA. A natureza é ${a.natureza.toLowerCase()} (${a.artigo}).`,
        justE: `CORRETA. O item trocou a gravidade: a infração é ${a.natureza.toLowerCase()}.`,
        conceitoChave: `${a.artigo}: ${a.natureza} (${pontosChave}); agente = AIT + medida administrativa.`,
        armadilha: `Trocar a gravidade da infração do ${a.artigo}.`,
        estrategia: 'Agente = AIT + Medida Administrativa; Autoridade = Penalidade.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
        fonteNome: `CTB — ${a.artigo}`,
      })
    );
  }

  // 2B. Speed Excess Parametric Calculator (Art. 218 CTB) — 9 × 12 × 2 = 216 questions
  const limitesVia = [30, 40, 50, 60, 70, 80, 90, 100, 110];
  const viaDoLimite = (limite: number) =>
    limite <= 30 ? 'via local' : limite <= 40 ? 'via coletora' : limite <= 60 ? 'via arterial' : limite <= 80 ? 'via de trânsito rápido' : limite <= 100 ? 'rodovia de pista simples' : 'rodovia de pista dupla';
  const multsVel = [1.08, 1.12, 1.16, 1.2, 1.25, 1.32, 1.4, 1.48, 1.54, 1.62, 1.72, 1.85];

  for (let li = 0; li < limitesVia.length; li++) {
    const limite = limitesVia[li];
    for (let mi = 0; mi < multsVel.length; mi++) {
      const vel = Math.round(limite * multsVel[mi]);
      const excessoPct = ((vel - limite) / limite) * 100;
      const faixa =
        excessoPct <= 20
          ? { inc: 'Art. 218, I', nat: 'Média', texto: 'infração média', pen: 'multa' }
          : excessoPct <= 50
          ? { inc: 'Art. 218, II', nat: 'Grave', texto: 'infração grave', pen: 'multa' }
          : { inc: 'Art. 218, III', nat: 'Gravíssima', texto: 'infração gravíssima', pen: 'multa multiplicada por três e suspensão do direito de dirigir' };
      const pct = formatarNum(excessoPct, 1);
      const viaNome = viaDoLimite(limite);
      const banca = bancasTr[(li + mi) % bancasTr.length];

      out.push(
        criarMC({
          id: `eng-ctb-vel-mc-${limite}-${vel}-${mi}`,
          concursoAlvo: TRANSITO_TODOS,
          banca,
          concursoOrigem: `Cálculo de Velocidade Art. 218 CTB — ${banca}`,
          cargoOrigem: 'Agente de Trânsito',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'normas-circulacao-conduta-ctb',
          topicoNome: 'Excesso de Velocidade (Art. 218 CTB)',
          enunciado: `Em ${viaNome} com velocidade máxima regulamentada de ${limite} km/h, radar aferido registrou velocidade considerada de ${vel} km/h. Conforme o Art. 218 do CTB, o excesso percentual e a natureza da infração são:`,
          corretaTexto: `${pct}%, ${faixa.texto}.`,
          corretaJust: `(${vel} − ${limite}) ÷ ${limite} = ${pct}%, faixa do ${faixa.inc}.`,
          distratores: [
            ...['infração média', 'infração grave', 'infração gravíssima']
              .filter((t) => t !== faixa.texto)
              .map((t) => ({ texto: `${pct}%, ${t}.`, just: 'Até 20% a infração é média; acima de 20% e até 50%, grave; acima de 50%, gravíssima.' })),
            {
              texto: `${formatarNum(((vel - limite) / vel) * 100, 1)}%, ${faixa.texto}.`,
              just: 'O excesso se calcula sobre o limite da via, e não sobre a velocidade registrada.',
            },
          ],
          explicacao: `O excesso se mede sobre o limite: (${vel} − ${limite}) ÷ ${limite} × 100 = ${pct}%. É a faixa do ${faixa.inc} do CTB: ${faixa.texto}, com ${faixa.pen}.`,
conceitoChave: 'Art. 218 CTB: <=20% Média | >20–50% Grave | >50% Gravíssima 3x + suspensão.',
          armadilha: 'Dividir o excesso pela velocidade medida em vez do limite regulamentado.',
          estrategia: `Compare ${vel} com +20% (${formatarNum(limite * 1.2, 1)}) e +50% (${formatarNum(limite * 1.5, 1)}).`,
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
          fonteNome: 'CTB — Art. 218',
        })
      );

      const ehCerto = (li + mi) % 2 === 0;
      const faixaErrada = faixa.nat === 'Gravíssima' ? 'grave, sem suspensão do direito de dirigir' : 'gravíssima, com suspensão do direito de dirigir';
      out.push(
        criarCE({
          id: `eng-ctb-vel-ce-${limite}-${vel}-${mi}`,
          concursoAlvo: TRANSITO_TODOS,
          concursoOrigem: 'CTB Art. 218 — Padrão CEBRASPE',
          cargoOrigem: 'Agente de Trânsito / PRF',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'normas-circulacao-conduta-ctb',
          topicoNome: 'Excesso de Velocidade (Art. 218 CTB)',
          enunciado: ehCerto
            ? `Condutor trafega em ${viaNome} (limite ${limite} km/h) com velocidade considerada de ${vel} km/h. O excesso de ${formatarNum(excessoPct, 1)}% configura ${faixa.texto}, punida com ${faixa.pen}.`
            : `Condutor trafega em ${viaNome} (limite ${limite} km/h) com velocidade considerada de ${vel} km/h. Nesse cenário, a conduta enquadra-se como infração ${faixaErrada}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Cálculo oficial do Art. 218 do CTB: (${vel} − ${limite}) ÷ ${limite} × 100 = ${formatarNum(excessoPct, 1)}% de excesso -> enquadramento no ${faixa.inc} (${faixa.texto}, ${faixa.pen}). Compare sempre com 20% e 50% do limite da via.`,
          justC: ehCerto ? `CORRETA. ${formatarNum(excessoPct, 1)}% corresponde ao ${faixa.inc}.` : `INCORRETA. O enquadramento correto é ${faixa.inc} (${faixa.nat}).`,
          justE: ehCerto ? `INCORRETA. O cálculo e a capitulação no ${faixa.inc} estão exatos.` : `CORRETA. Para ${formatarNum(excessoPct, 1)}%, aplica-se o ${faixa.inc}.`,
          conceitoChave: 'Art. 218 CTB: <=20% Média, >20–50% Grave, >50% Gravíssima 3x.',
          armadilha: 'Erro de referência no denominador percentual.',
          estrategia: `Compare ${vel} km/h com ${limite * 1.2} (+20%) e ${limite * 1.5} (+50%).`,
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
          fonteNome: 'CTB — Art. 218',
        })
      );
    }
  }

  // 2C. CNH 40/30/20 Points System (Art. 261 CTB — Lei 14.071/20) — ~140 questions
  const casosCnh: { pts: number; grav: number; ear: boolean }[] = [];
  for (const pts of [18, 20, 22, 26, 29, 30, 33, 38, 40, 44]) {
    for (const grav of [0, 1, 2, 3]) {
      for (const ear of [false, true]) {
        if (grav * 7 <= pts) casosCnh.push({ pts, grav, ear });
      }
    }
  }
  for (let i = 0; i < casosCnh.length; i++) {
    const c = casosCnh[i];
    const limite = c.ear ? 40 : c.grav === 0 ? 40 : c.grav === 1 ? 30 : 20;
    const suspende = c.pts >= limite;
    const banca = bancasTr[i % bancasTr.length];
    const perfil = c.ear ? 'exerce atividade remunerada ao veículo (EAR)' : 'não exerce atividade remunerada ao veículo';
    const gravs = c.grav === 0 ? 'nenhuma infração gravíssima' : c.grav === 1 ? 'uma infração gravíssima' : `${c.grav} infrações gravíssimas`;
    const efeito = (teto: number) => (c.pts >= teto ? 'cabe a suspensão' : 'ainda não cabe a suspensão');

    out.push(
      criarMC({
        id: `eng-ctb-cnh-mc-${c.pts}-${c.grav}-${c.ear ? 'ear' : 'comum'}`,
        concursoAlvo: TRANSITO_TODOS,
        banca,
        concursoOrigem: `Suspensão por Pontos Art. 261 CTB — ${banca}`,
        cargoOrigem: 'Agente de Trânsito (SETRAN / DETRAN)',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ctb-especifica',
        topicoId: 'penalidades-medidas',
        topicoNome: 'Sistema Escalonado de Pontuação da CNH (Art. 261 CTB)',
        enunciado: `Em 12 meses, um condutor que ${perfil} somou ${c.pts} pontos na CNH, com ${gravs}. Pelo art. 261 do CTB, qual é o limite aplicável e o efeito?`,
        corretaTexto: `Limite de ${limite} pontos: ${efeito(limite)}.`,
        corretaJust: `Para esse perfil o limite é de ${limite} pontos, e ele somou ${c.pts}.`,
        distratores: [
          { texto: `Limite de ${limite} pontos: ${suspende ? 'ainda não cabe a suspensão' : 'cabe a suspensão'}.`, just: `O limite está certo, mas ${c.pts} pontos ${suspende ? 'já o atingem' : 'não o atingem'}.` },
          ...[20, 30, 40]
            .filter((t) => t !== limite)
            .map((t) => ({ texto: `Limite de ${t} pontos: ${efeito(t)}.`, just: `Para esse perfil o limite é de ${limite} pontos.` })),
        ],
        explicacao: `Art. 261 do CTB: 40 pontos sem infração gravíssima, 30 com uma e 20 com duas ou mais. Quem exerce atividade remunerada ao veículo tem sempre o limite de 40 (§ 5º). Aqui o limite é ${limite}, e a soma, ${c.pts}: ${efeito(limite)}.`,
        conceitoChave: 'Art. 261 CTB: 40 (EAR ou 0 grav.) / 30 (1 grav.) / 20 (2+ grav.) em 12 meses.',
        armadilha: 'Esquecer que EAR fixa o teto em 40 pontos mesmo com 2+ gravíssimas.',
        estrategia: 'EAR -> 40; sem EAR -> 0 grav=40, 1 grav=30, 2+ grav=20.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
        fonteNome: 'CTB — Art. 261 (Lei nº 14.071/2020)',
      })
    );

    if (i % 2 === 0) {
      const certo = (i / 2) % 2 === 0;
      out.push(
        criarCE({
          id: `eng-ctb-cnh-ce-${c.pts}-${c.grav}-${c.ear ? 'ear' : 'comum'}`,
          concursoAlvo: TRANSITO_TODOS,
          concursoOrigem: 'CTB Pontuação CNH — Padrão CEBRASPE',
          cargoOrigem: 'Agente de Trânsito / PRF',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'penalidades-medidas',
          topicoNome: 'Pontuação da CNH (Art. 261 CTB)',
          enunciado: `Nos últimos 12 meses, motorista que ${perfil} somou ${c.pts} pontos, com ${gravs}. Nessas condições, ${
            certo
              ? suspende
                ? `ele atingiu o teto legal de ${limite} pontos e sujeita-se à suspensão do direito de dirigir.`
                : `ele ainda não atingiu o teto legal de ${limite} pontos para suspensão por pontuação.`
              : suspende
              ? 'ele ainda não atingiu o limite legal para suspensão do direito de dirigir.'
              : 'ele já ultrapassou o teto legal e sofrerá suspensão obrigatória do direito de dirigir por pontos.'
          }`,
          gabarito: certo ? 'C' : 'E',
          explicacao: `${certo ? 'CERTO' : 'ERRADO'}. Conforme o Art. 261 do CTB (Lei nº 14.071/2020), o teto escalonado em 12 meses é de 40 pontos (EAR ou zero gravíssimas), 30 pontos (1 gravíssima sem EAR) ou 20 pontos (2+ gravíssimas sem EAR). Para este condutor, o teto é ${limite} pontos frente aos ${c.pts} acumulados.`,
          justC: certo ? `CORRETA. ${c.pts} pts frente ao limite de ${limite} pts.` : `INCORRETA. Limite é ${limite} pts e pontuação é ${c.pts}.`,
          justE: certo ? 'INCORRETA. O limite e o efeito indicados no item estão certos.' : `CORRETA. A assertiva inverte o desfecho frente ao teto de ${limite} pts.`,
          conceitoChave: '40/30/20 pontos (EAR = sempre 40).',
          armadilha: 'Desconsiderar EAR ou contar errado as gravíssimas.',
          estrategia: 'EAR=40; sem EAR: 0->40, 1->30, 2+->20.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
          fonteNome: 'CTB — Art. 261',
        })
      );
    }
  }

  // 2D. Etilômetro Res. CONTRAN nº 1.031/2026: só as leituras que mudam o enquadramento ou o desconto (o índice preserva os IDs antigos)
  const leiturasDeProva = new Set([0.03, 0.04, 0.05, 0.2, 0.33, 0.34, 0.4, 0.62]);
  const leituras = [0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.11, 0.15, 0.2, 0.24, 0.28, 0.31, 0.32, 0.33, 0.34, 0.35, 0.37, 0.4, 0.45, 0.52, 0.62, 0.78, 0.95];
  const cidades = ['Imperatriz (MA)', 'São Luís (MA)', 'Brasília (DF)', 'São Paulo (SP)', 'Belo Horizonte (MG)', 'Curitiba (PR)'];
  for (let i = 0; i < leituras.length; i++) {
    const med = leituras[i];
    if (!leiturasDeProva.has(med)) continue;
    const desconto = med <= 0.4 ? 0.04 : Number((med * 0.08).toFixed(2));
    const cons = Math.max(0, Number((med - desconto).toFixed(2)));
    const ehCrime = cons >= 0.3;
    const ehInf = cons >= 0.01;
    const classe = ehCrime
      ? 'infração gravíssima do art. 165 do CTB e crime do art. 306'
      : ehInf
      ? 'infração gravíssima do art. 165 do CTB, sem crime do art. 306 só por essa medição'
      : 'nem infração nem crime por essa medição, pois o valor considerado é zero';
    const opcoesEtil = [
      { texto: 'Infração gravíssima do art. 165 do CTB e crime do art. 306.', vale: ehCrime, porque: 'O crime por essa medição só começa em 0,34 mg/L medido (0,30 considerado).' },
      { texto: 'Infração gravíssima do art. 165 do CTB, sem crime do art. 306 só por essa medição.', vale: ehInf && !ehCrime, porque: ehCrime ? 'A partir de 0,34 mg/L medido há também o crime do art. 306.' : 'A infração só começa em 0,05 mg/L medido, porque se desconta a margem de erro.' },
      { texto: 'Nem infração nem crime por essa medição, pois o valor considerado é zero.', vale: !ehInf, porque: 'O valor considerado só é zero até 0,04 mg/L medido.' },
      { texto: 'Infração grave, com multa e retenção do veículo, sem suspensão.', vale: false, porque: 'A infração do art. 165 é gravíssima, com multa multiplicada por dez e suspensão por 12 meses.' },
    ];
    const cidade = cidades[i % cidades.length];
    const banca = bancasTr[i % bancasTr.length];

    out.push(
      criarMC({
        id: `eng-contran-alc-mc-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        banca,
        concursoOrigem: `Alcoolemia Res. CONTRAN nº 1.031/2026 — ${banca}`,
        cargoOrigem: 'Agente de Trânsito',
        ano: 2026,
        numeroOriginal: ++seq,
        disciplinaId: 'contran-mbft',
        topicoId: 'contran-1031-alcoolemia',
        topicoNome: 'Alcoolemia — Arts. 165, 306 CTB e Res. CONTRAN nº 1.031/2026',
        enunciado: `Em operação Lei Seca em ${cidade}, o etilômetro registrou ${formatarNum(med, 2)} mg/L de ar alveolar. Pelo CTB e pela Resolução CONTRAN nº 1.031/2026, o resultado indica:`,
        corretaTexto: opcoesEtil.find((o) => o.vale)!.texto,
        corretaJust: `Medido: ${formatarNum(med, 2)} mg/L. Considerado: ${formatarNum(cons, 2)} mg/L. Há infração a partir de 0,05 medido e crime a partir de 0,34 medido (0,30 considerado).`,
        distratores: opcoesEtil
          .filter((o) => !o.vale)
          .map((o) => ({ texto: o.texto, just: o.porque })),
        explicacao: `Até 0,04 mg/L medido, nada; de 0,05 a 0,33, infração do art. 165 (multa 10x e suspensão por 12 meses); a partir de 0,34 (0,30 considerado), infração e crime do art. 306. No caso: leitura ${formatarNum(med, 2)} mg/L, desconto ${formatarNum(desconto, 2)} mg/L e valor considerado ${formatarNum(cons, 2)} mg/L indicam ${classe}.`,
        conceitoChave: 'Etilômetro: <=0,04 nada | 0,05–0,33 multa 10x | >=0,34 crime + multa 10x.',
        armadilha: 'Confundir valor medido (0,34) com valor considerado (0,30).',
        estrategia: 'Visor: 0,05 = multa; 0,34 = crime.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/resolucao10312026.pdf/@@display-file/file',
        fonteNome: 'Resolução CONTRAN nº 1.031/2026',
      })
    );

    out.push(
      criarCE({
        id: `eng-contran-alc-ce-c-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        concursoOrigem: 'Alcoolemia Res. 1.031/2026 — CEBRASPE',
        cargoOrigem: 'Agente de Trânsito / PRF',
        ano: 2026,
        numeroOriginal: ++seq,
        disciplinaId: 'contran-mbft',
        topicoId: 'contran-1031-alcoolemia',
        topicoNome: 'Alcoolemia (Res. CONTRAN nº 1.031/2026)',
        enunciado: `Em fiscalização em ${cidade}, o etilômetro exibiu ${formatarNum(med, 2)} mg/L (valor considerado ${formatarNum(cons, 2)} mg/L). Esse resultado indica ${classe}.`,
        gabarito: 'C',
        explicacao: `CERTO. Pela Resolução CONTRAN nº 1.031/2026 c/c Arts. 165 e 306 do CTB, a leitura de ${formatarNum(med, 2)} mg/L após o desconto metrológico regulamentar de ${formatarNum(desconto, 2)} mg/L resulta em ${formatarNum(cons, 2)} mg/L considerados: ${classe}.`,
        justC: `CORRETA. Valor considerado de ${formatarNum(cons, 2)} mg/L: ${classe}.`,
        justE: `INCORRETA. Com ${formatarNum(cons, 2)} mg/L considerados, o enquadramento do item está certo.`,
        conceitoChave: '0,05 = infração; 0,34 = crime.',
        armadilha: 'Esquecer o desconto metrológico de 0,04 mg/L.',
        estrategia: '<=0,04 nada; 0,05–0,33 multa; >=0,34 crime.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/resolucao10312026.pdf/@@display-file/file',
        fonteNome: 'Resolução CONTRAN nº 1.031/2026',
      })
    );

    out.push(
      criarCE({
        id: `eng-contran-alc-ce-e-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        concursoOrigem: 'Alcoolemia Res. 1.031/2026 — CEBRASPE',
        cargoOrigem: 'Agente de Trânsito / PRF',
        ano: 2026,
        numeroOriginal: ++seq,
        disciplinaId: 'contran-mbft',
        topicoId: 'contran-1031-alcoolemia',
        topicoNome: 'Alcoolemia (Res. CONTRAN nº 1.031/2026)',
        enunciado: `Em abordagem em ${cidade}, o etilômetro apontou ${formatarNum(med, 2)} mg/L de ar alveolar. Nesse caso, ${
          ehCrime
            ? 'como o resultado ficou abaixo de 1,00 mg/L, há apenas infração administrativa, afastando o crime do art. 306 do CTB.'
            : 'o condutor já atingiu o patamar etilométrico objetivo do crime de embriaguez ao volante (art. 306 do CTB).'
        }`,
        gabarito: 'E',
        explicacao: `ERRADO. Nos termos do Art. 306, § 1º do CTB e da Res. CONTRAN nº 1.031/2026, o patamar objetivo de crime no etilômetro inicia-se em 0,34 mg/L no visor (equivalente a >= 0,30 mg/L descontada a margem metrológica de 0,04 mg/L); entre 0,05 e 0,33 mg/L há apenas infração gravíssima (Art. 165 — multa 10x + suspensão 12m). No item, a leitura foi ${formatarNum(med, 2)} mg/L e o valor considerado ${formatarNum(cons, 2)} mg/L, portanto o enquadramento correto é: ${classe}.`,
        justC: 'INCORRETA. Viola o critério objetivo do art. 306 do CTB.',
        justE: 'CORRETA. O limite objetivo criminal no bafômetro é >= 0,34 mg/L no visor.',
        conceitoChave: 'Crime Art. 306: >= 0,34 mg/L medido (>= 0,30 considerado) ou >= 6 dg/L sangue.',
        armadilha: 'Confundir 6 dg/L no sangue com 0,30 mg/L no ar alveolar.',
        estrategia: 'Visor >= 0,34 = crime; abaixo de 0,34 = não atinge critério etilométrico de crime.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/resolucao10312026.pdf/@@display-file/file',
        fonteNome: 'Resolução CONTRAN nº 1.031/2026',
      })
    );
  }

  // 2E. SNE 40% / 20% + Sinalização de Sinistro + Res. 996/2023 + Res. 918/22 (~140 questions)
  const valoresMulta = [
    { nat: 'Leve', valor: 88.38, mult: 1 },
    { nat: 'Média', valor: 130.16, mult: 1 },
    { nat: 'Grave', valor: 195.23, mult: 1 },
    { nat: 'Gravíssima (1x)', valor: 293.47, mult: 1 },
    { nat: 'Gravíssima (2x)', valor: 293.47, mult: 2 },
    { nat: 'Gravíssima (3x)', valor: 293.47, mult: 3 },
    { nat: 'Gravíssima (5x)', valor: 293.47, mult: 5 },
    { nat: 'Gravíssima (10x)', valor: 293.47, mult: 10 },
    { nat: 'Gravíssima (20x)', valor: 293.47, mult: 20 },
  ];
  for (let i = 0; i < valoresMulta.length; i++) {
    const v = valoresMulta[i];
    const total = Number((v.valor * v.mult).toFixed(2));
    const com20 = Number((total * 0.8).toFixed(2));
    const com40 = Number((total * 0.6).toFixed(2));
    const banca = bancasTr[i % bancasTr.length];

    out.push(
      criarMC({
        id: `eng-contran-sne-40-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        banca,
        concursoOrigem: `Res. CONTRAN nº 918/2022 & SNE — ${banca}`,
        cargoOrigem: 'Agente de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'contran-mbft',
        topicoId: 'contran-918-processo',
        topicoNome: 'Processo Administrativo e SNE (Res. CONTRAN nº 918/2022)',
        enunciado: `Infração ${v.nat} possui valor nominal de R$ ${formatarReais(total)} (Art. 258 CTB). Aderindo ao SNE, reconhecendo a infração e abrindo mão de defesa prévia e recurso com pagamento até o vencimento (Art. 284, § 1º CTB), o valor a pagar será:`,
        corretaTexto: `R$ ${formatarReais(com40)} (desconto de 40%).`,
        corretaJust: `60% de R$ ${formatarReais(total)} = R$ ${formatarReais(com40)}.`,
        distratores: [
          { texto: `R$ ${formatarReais(com20)} (desconto de 20%).`, just: '20% é o desconto comum sem SNE / mantendo direito de defesa.' },
          { texto: `R$ ${formatarReais(Number((total * 0.5).toFixed(2)))} (desconto de 50%).`, just: 'O CTB prevê 20% ou 40%, nunca 50%.' },
          { texto: `R$ ${formatarReais(total)} (sem desconto).`, just: 'O desconto do Art. 284 aplica-se a todas as naturezas.' },
        ],
        explicacao: `Art. 284 CTB: 20% até vencimento (R$ ${formatarReais(com20)}); 40% via SNE sem defesa/recurso (R$ ${formatarReais(com40)}).`,
        conceitoChave: 'Art. 284 CTB: 20% comum | 40% SNE sem defesa/recurso.',
        armadilha: 'Confundir 20% com 40%.',
        estrategia: 'SNE + renúncia a recurso = multiplica por 0,60.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
        fonteNome: 'CTB Art. 284 & Res. CONTRAN nº 918/2022',
      })
    );

    out.push(
      criarMC({
        id: `eng-contran-sne-20-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        banca: bancasTr[(i + 1) % bancasTr.length],
        concursoOrigem: `Multas CTB Art. 258/284 — ${bancasTr[(i + 1) % bancasTr.length]}`,
        cargoOrigem: 'Agente de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'contran-mbft',
        topicoId: 'contran-918-processo',
        topicoNome: 'Valores de Multas e Descontos (Arts. 258 e 284 CTB)',
        enunciado: `Condutor autuado em infração ${v.nat} (valor integral de R$ ${formatarReais(total)}) NÃO aderiu ao SNE, mas pagou até o vencimento da Notificação de Penalidade (Art. 284, caput CTB). Quanto pagou?`,
        corretaTexto: `R$ ${formatarReais(com20)} (desconto de 20%).`,
        corretaJust: `0,80 × R$ ${formatarReais(total)} = R$ ${formatarReais(com20)}.`,
        distratores: [
          { texto: `R$ ${formatarReais(com40)} (desconto de 40%).`, just: '40% exige SNE + renúncia a defesa e recurso.' },
          { texto: `R$ ${formatarReais(total)} (valor integral).`, just: 'Há desconto legal de 20% até o vencimento.' },
          { texto: `R$ ${formatarReais(Number((total * 0.9).toFixed(2)))} (desconto de 10%).`, just: 'O desconto legal é de 20%, não 10%.' },
        ],
        explicacao: `Pelo Art. 284, caput do CTB, pagando até o vencimento sem aderir ao SNE (ou mantendo o direito de defesa), o desconto legal é de 20%, cobrando-se 80% do valor integral (R$ ${formatarReais(total)}) = R$ ${formatarReais(com20)}. O desconto de 40% exige adesão ao SNE com renúncia expressa à defesa prévia e recursos.`,
        conceitoChave: 'Art. 284 caput: 20% desconto até o vencimento.',
        armadilha: 'Aplicar 40% sem SNE.',
        estrategia: 'Sem SNE = multiplica por 0,80.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
        fonteNome: 'CTB — Arts. 258 e 284',
      })
    );
  }

  // Sinalização de Sinistro em passos longos (8 speeds × 4 conditions × 2 formats = 64)
  const velsSinal = [40, 50, 60, 70, 80, 90, 100, 110];
  const condsSinal = [
    { desc: 'com pista seca, durante o dia', fator: 1 },
    { desc: 'com pista molhada, sob chuva intensa', fator: 2 },
    { desc: 'à noite, com baixa visibilidade', fator: 2 },
    { desc: 'sob neblina densa', fator: 2 },
  ];
  for (let vi = 0; vi < velsSinal.length; vi++) {
    const vel = velsSinal[vi];
    for (let ci = 0; ci < condsSinal.length; ci++) {
      const cond = condsSinal[ci];
      const passos = vel * cond.fator;
      const banca = bancasTr[(vi + ci) % bancasTr.length];
      out.push(
        criarMC({
          id: `eng-contran-sinistro-mc-${vel}-${ci}`,
          concursoAlvo: TRANSITO_TODOS,
          banca,
          concursoOrigem: `Primeiros Socorros & Sinalização Viária — ${banca}`,
          cargoOrigem: 'Agente de Trânsito',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'contran-mbft',
          topicoId: 'direcao-defensiva-socorros',
          topicoNome: 'Sinalização de Local de Sinistro (Passos Longos)',
          enunciado: `Em via com limite de ${vel} km/h, ocorre sinistro ${cond.desc}. Pelo Manual de Primeiros Socorros (SENATRAN), a distância recomendada em passos longos para iniciar a sinalização é:`,
          corretaTexto: `${passos} passos longos.`,
          corretaJust: `No sinistro ${cond.desc}, aplica-se fator ${cond.fator}x sobre a velocidade máxima: ${vel} × ${cond.fator} = ${passos} passos.`,
          distratores: [
            { texto: `${cond.fator === 1 ? vel * 2 : vel} passos longos.`, just: cond.fator === 1 ? 'Só se dobra a distância à noite, com chuva ou neblina.' : 'Faltou dobrar a distância por causa da condição adversa.' },
            { texto: `${Math.round(vel / 2)} passos longos.`, just: 'Usou metade do limite da via. A conta parte de um passo para cada km/h.' },
            { texto: '15 passos longos, em qualquer via.', just: 'Não há distância única: ela depende da velocidade máxima da via e das condições do local.' },
          ],
          explicacao: `Dia seco = 1x velocidade máxima; Noite/Chuva/Neblina = 2x velocidade máxima -> ${passos} passos longos.`,
          conceitoChave: 'Sinistro: Dia seco = V passos; Noite/Chuva/Neblina = 2V passos.',
          armadilha: 'Não dobrar a distância à noite, chuva ou neblina.',
          estrategia: 'Multiplique o limite por 1 (seco/dia) ou 2 (noite/chuva/neblina).',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.gov.br/transportes/pt-br/assuntos/transito',
          fonteNome: 'Manual de Primeiros Socorros — SENATRAN',
        })
      );

      const certo = (vi + ci) % 2 === 0;
      const mostrado = certo ? passos : cond.fator === 1 ? vel * 2 : vel;
      out.push(
        criarCE({
          id: `eng-contran-sinistro-ce-${vel}-${ci}`,
          concursoAlvo: TRANSITO_TODOS,
          concursoOrigem: 'Primeiros Socorros no Trânsito — CEBRASPE',
          cargoOrigem: 'Agente de Trânsito',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'contran-mbft',
          topicoId: 'direcao-defensiva-socorros',
          topicoNome: 'Sinalização de Local de Sinistro',
          enunciado: `Em sinistro ocorrido em via com limite de ${vel} km/h, ${cond.desc}, recomenda-se iniciar a sinalização a ${mostrado} passos longos antes do local do acidente.`,
          gabarito: certo ? 'C' : 'E',
          explicacao: `${certo ? 'CERTO' : 'ERRADO'}. Pelo Manual de Primeiros Socorros e Sinalização (SENATRAN), em via de ${vel} km/h, ${cond.desc}, aplica-se fator ${cond.fator}× sobre a velocidade máxima regulamentada, resultando na distância segura de ${passos} passos longos (1× em pista seca diurna; 2× à noite, chuva ou neblina).`,
          justC: certo ? `CORRETA. ${vel} × ${cond.fator} = ${passos} passos.` : `INCORRETA. O correto é ${passos} passos.`,
          justE: certo ? `INCORRETA. A conta está certa: ${vel} × ${cond.fator} = ${passos}.` : `CORRETA. A distância correta é ${passos} passos longos.`,
          conceitoChave: 'Sinalização: 1x (dia seco) ou 2x (adversa).',
          armadilha: 'Não aplicar o fator 2x em condição adversa.',
          estrategia: 'Seco/dia = V; adversa = 2V.',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.gov.br/transportes/pt-br/assuntos/transito',
          fonteNome: 'Manual SENATRAN',
        })
      );
    }
  }

  // Res. CONTRAN nº 996/2023 (10 modais × 3 formatos = 30)
  const modais996 = [
    { desc: 'um veículo elétrico de duas rodas de 350W com pedal assistido (sem acelerador) até 32 km/h', classe: 'Bicicleta Elétrica', req: 'sem placa nem habilitação' },
    { desc: 'um veículo elétrico de duas rodas de 800W com pedal assistido (sem acelerador) até 28 km/h', classe: 'Bicicleta Elétrica', req: 'sem placa nem habilitação' },
    { desc: 'um patinete elétrico autopropelido de 600W, largura 55cm e limite 25 km/h', classe: 'Equipamento Autopropelido', req: 'sem placa nem habilitação' },
    { desc: 'um monociclo elétrico autopropelido de 900W, largura 40cm e limite 30 km/h', classe: 'Equipamento Autopropelido', req: 'sem placa nem habilitação' },
    { desc: 'um veículo elétrico de duas rodas de 1.500W com acelerador manual e limite 45 km/h', classe: 'Ciclomotor', req: 'com placa e ACC ou CNH A' },
    { desc: 'um veículo de duas rodas a combustão 49cc com limite 50 km/h', classe: 'Ciclomotor', req: 'com placa e ACC ou CNH A' },
    { desc: 'uma scooter elétrica de 3.000W com acelerador e limite 48 km/h', classe: 'Ciclomotor', req: 'com placa e ACC ou CNH A' },
    { desc: 'uma bicicleta com acelerador manual de 750W atingindo 40 km/h sem pedalar', classe: 'Ciclomotor', req: 'com placa e ACC ou CNH A' },
    { desc: 'uma moto elétrica de 5.000W atingindo 75 km/h', classe: 'Motocicleta / Motoneta', req: 'com placa e CNH A' },
    { desc: 'um veículo de duas rodas a combustão de 110cc atingindo 90 km/h', classe: 'Motocicleta / Motoneta', req: 'com placa e CNH A' },
  ];
  const limite996: Record<string, string> = {
    'Bicicleta Elétrica': 'A bicicleta elétrica só tem motor de auxílio ao pedal, sem acelerador, com até 1.000 W e 32 km/h.',
    'Equipamento Autopropelido': 'O autopropelido tem até 1.000 W e 32 km/h e não é veículo de pedal assistido.',
    Ciclomotor: 'O ciclomotor passa dos limites do autopropelido e vai até 4.000 W, ou 50 cm³, e 50 km/h.',
    'Motocicleta / Motoneta': 'Motocicleta e motoneta são os veículos que passam dos limites do ciclomotor.',
  };
  const todasCl996 = ['Bicicleta Elétrica', 'Equipamento Autopropelido', 'Ciclomotor', 'Motocicleta / Motoneta'];
  for (let i = 0; i < modais996.length; i++) {
    const m = modais996[i];
    const outras = todasCl996.filter((c) => c !== m.classe);
    const banca = bancasTr[i % bancasTr.length];

    out.push(
      criarMC({
        id: `eng-contran-996-mc-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        banca,
        concursoOrigem: `Res. CONTRAN nº 996/2023 — ${banca}`,
        cargoOrigem: 'Agente de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'contran-mbft',
        topicoId: 'contran-996-modais',
        topicoNome: 'Ciclomotores, Bicicletas Elétricas e Autopropelidos (Res. 996/2023)',
        enunciado: `Segundo a Resolução CONTRAN nº 996/2023, ${m.desc} é:`,
        corretaTexto: `${m.classe}, ${m.req}.`,
        corretaJust: 'A potência, a velocidade e o acelerador descritos cabem nessa categoria da Res. 996/2023.',
        distratores: outras.map((o) => ({
          texto: `${o}, ${modais996.find((x) => x.classe === o)!.req}.`,
          just: limite996[o],
        })),
        explicacao: `Res. 996/2023: Bike elétrica (<=1000W, pedal assistido, <=32km/h) e Autopropelido dispensam placa/CNH; Ciclomotor (<=4kW/50cc e <=50km/h) exige placa + ACC/A; acima = Motocicleta (CNH A).`,
        conceitoChave: `Res. 996/23: ${m.classe} (${m.req}).`,
        armadilha: 'Usar o limite antigo de 350W/25km/h ou achar que o acelerador, sozinho, torna o veículo ciclomotor.',
        estrategia: 'Cheque acelerador, potência (1kW / 4kW) e velocidade (32 / 50 km/h).',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes',
        fonteNome: 'Resolução CONTRAN nº 996/2023',
      })
    );

    const ehCerto = i % 2 === 0;
    out.push(
      criarCE({
        id: `eng-contran-996-ce-${i}`,
        concursoAlvo: TRANSITO_TODOS,
        concursoOrigem: 'Res. CONTRAN nº 996/2023 — CEBRASPE',
        cargoOrigem: 'Agente de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'contran-mbft',
        topicoId: 'contran-996-modais',
        topicoNome: 'Resolução CONTRAN nº 996/2023',
        enunciado: ehCerto
          ? `Pela Res. CONTRAN nº 996/2023, ${m.desc} é ${m.classe.toLowerCase()} e circula ${m.req}.`
          : `Pela Res. CONTRAN nº 996/2023, ${m.desc} é ${outras[0].toLowerCase()}.`,
        gabarito: ehCerto ? 'C' : 'E',
        explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Segundo a Resolução CONTRAN nº 996/2023, o modal descrito enquadra-se tecnicamente como ${m.classe} (${m.req}). Memorize os divisores: até 1.000W / 32 km/h com pedal assistido = bicicleta elétrica; mesmos limites com acelerador, 70 cm de largura e 130 cm entre eixos = autopropelido; acima disso, até 4 kW / 50 km/h = ciclomotor (ACC/A + placa).`,
        justC: ehCerto ? `CORRETA. O veículo descrito é ${m.classe.toLowerCase()}, ${m.req}.` : `INCORRETA. Trata-se de ${m.classe}.`,
        justE: ehCerto ? `INCORRETA. O veículo descrito é mesmo ${m.classe.toLowerCase()}.` : `CORRETA. O veículo descrito é ${m.classe}.`,
        conceitoChave: `Res. 996/23: ${m.classe}.`,
        armadilha: 'Confundir limites técnicos da Res. 996/2023.',
        estrategia: '1000W/32km/h: com pedal assistido, bike elétrica; com acelerador, autopropelido. Até 4kW/50km/h = ciclomotor. Acima = moto.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes',
        fonteNome: 'Resolução CONTRAN nº 996/2023',
      })
    );
  }

  return out;
}
