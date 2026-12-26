import { ConcursoId, Questao } from '../types';
import { criarCE, criarMC, formatarNum } from './questionEngineHelpers';

export function gerarQuestoesLepMilitar(): Questao[] {
  const out: Questao[] = [];
  let seq = 2500;
  const bancas = ['CEBRASPE / CESPE', 'FGV', 'IBFC', 'FCC', 'FSADU - Fundação Sousândrade', 'VUNESP'];

  // 3A. Art. 112 LEP na redação das Leis 15.358/2026 e 15.402/2026 (8 perfis × 10 penas × 2 formatos = 160)
  const perfisLep: { fator: number; rotulo: string; chave: string; inciso: string; perfil: string; vedadoLC: boolean }[] = [
    { fator: 1 / 6, rotulo: '1/6', chave: '1-6', inciso: 'Art. 112, caput', perfil: 'apenado PRIMÁRIO por crime cometido SEM violência ou grave ameaça', vedadoLC: false },
    { fator: 0.2, rotulo: '20%', chave: '20', inciso: 'Art. 112, III', perfil: 'apenado REINCIDENTE em crime cometido SEM violência ou grave ameaça', vedadoLC: false },
    { fator: 0.25, rotulo: '25%', chave: '25', inciso: 'Art. 112, I', perfil: 'apenado PRIMÁRIO por crime cometido COM violência ou grave ameaça (não hediondo e fora do Título XII da Parte Especial do CP)', vedadoLC: false },
    { fator: 0.3, rotulo: '30%', chave: '30', inciso: 'Art. 112, II', perfil: 'apenado REINCIDENTE em crime cometido COM violência ou grave ameaça (não hediondo e fora do Título XII da Parte Especial do CP)', vedadoLC: false },
    { fator: 0.7, rotulo: '70%', chave: '70', inciso: 'Art. 112, V', perfil: 'apenado PRIMÁRIO por crime hediondo ou equiparado sem resultado morte', vedadoLC: false },
    { fator: 0.75, rotulo: '75%', chave: '75', inciso: 'Art. 112, VI, "d"', perfil: 'apenado PRIMÁRIO condenado pelo crime de FEMINICÍDIO (Art. 121-A CP)', vedadoLC: true },
    { fator: 0.8, rotulo: '80%', chave: '80', inciso: 'Art. 112, VII', perfil: 'apenado REINCIDENTE em crime hediondo ou equiparado sem resultado morte', vedadoLC: false },
    { fator: 0.85, rotulo: '85%', chave: '85', inciso: 'Art. 112, VIII', perfil: 'apenado REINCIDENTE em crime hediondo ou equiparado COM resultado morte', vedadoLC: true },
  ];
  const penasAnos = [4, 5, 6, 8, 10, 12, 15, 20, 25, 30];

  const fmtTempo = (totalMeses: number): string => {
    // Mês de 30 dias, como nos cálculos de pena das provas.
    const totalDias = Math.round(totalMeses * 30);
    const anos = Math.floor(totalDias / 360);
    const meses = Math.floor((totalDias % 360) / 30);
    const dias = totalDias % 30;
    const partes = [
      anos ? `${anos} ${anos === 1 ? 'ano' : 'anos'}` : '',
      meses ? `${meses} ${meses === 1 ? 'mês' : 'meses'}` : '',
      dias ? `${dias} ${dias === 1 ? 'dia' : 'dias'}` : '',
    ].filter(Boolean);
    return partes.length > 1 ? `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}` : partes[0] || '0 dia';
  };

  for (let pi = 0; pi < perfisLep.length; pi++) {
    const perf = perfisLep[pi];
    for (let ai = 0; ai < penasAnos.length; ai++) {
      const pena = penasAnos[ai];
      const mesesDe = (x: { fator: number }) => Number((pena * 12 * x.fator).toFixed(1));
      const mesesExigidos = mesesDe(perf);
      const textoTempo = fmtTempo(mesesExigidos);
      const outros = perfisLep.filter((x) => x.chave !== perf.chave);
      const d1 = outros[(pi + ai) % outros.length];
      const d2 = outros[(pi + ai + 2) % outros.length];
      const d3 = outros[(pi + ai + 4) % outros.length];
      const banca = bancas[(pi + ai) % bancas.length];

      out.push(
        criarMC({
          id: `eng-lep26-prog-mc-${perf.chave}-${pena}`,
          concursoAlvo: ['policia-penal', 'pcma-investigador', 'pf-agente'],
          banca,
          concursoOrigem: `LEP Art. 112 (Progressão) — ${banca}`,
          cargoOrigem: 'Policial Penal (SEAP / SENAPPEN)',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'lep-progressao-remicao',
          topicoNome: 'Progressão de Regime — Art. 112 da LEP (redação de 2026)',
          enunciado: `Um ${perf.perfil} foi condenado à pena definitiva de ${pena} anos de reclusão por fato praticado em junho de 2026. Considerando apenas o requisito objetivo do Art. 112 da LEP (sem remição ou falta grave), qual a fração mínima e o tempo de cumprimento exigidos para a primeira progressão de regime?`,
          corretaTexto: `${perf.rotulo} da pena (${textoTempo}) — ${perf.inciso}.`,
          corretaJust: `${perf.rotulo} de ${pena} anos (${pena * 12} meses) = ${mesesExigidos} meses (${textoTempo}) — ${perf.inciso}.`,
          distratores: [d1, d2, d3].map((d) => ({
            texto: `${d.rotulo} da pena (${fmtTempo(mesesDe(d))}) — ${d.inciso}.`,
            just: `${d.rotulo} aplica-se a: ${d.perfil}.`,
          })),
          explicacao: `Escada do Art. 112 da LEP (Leis 15.358/26 e 15.402/26): 1/6, 20%, 25%, 30%, 70%, 75%, 80% e 85%. Cálculo: ${perf.rotulo} de ${pena} anos = ${textoTempo}. Para crimes hediondos anteriores a 25/3/2026 valem os percentuais antigos (40, 50, 55, 60 e 70%), porque a lei mais grave não retroage.`,
          conceitoChave: `Art. 112 LEP (${perf.inciso}): ${perf.rotulo}.`,
          armadilha: 'Usar os percentuais do Pacote Anticrime (16, 40, 50, 55 e 60%) em fato posterior às leis de 2026.',
          estrategia: `Converta ${pena} anos em ${pena * 12} meses e aplique ${perf.rotulo}.`,
          dificuldade: perf.vedadoLC ? 'Difícil' : 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm',
          fonteNome: 'LEP — Art. 112 (com as Leis nº 15.358/26 e nº 15.402/26)',
        })
      );

      const ehCerto = (pi + ai) % 2 === 0;
      out.push(
        criarCE({
          id: `eng-lep26-prog-ce-${perf.chave}-${pena}`,
          concursoAlvo: ['policia-penal', 'pcma-investigador', 'pf-agente'],
          concursoOrigem: 'LEP Art. 112 — Padrão CEBRASPE',
          cargoOrigem: 'Policial Penal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'lep-progressao-remicao',
          topicoNome: 'Progressão de Regime (Art. 112 LEP)',
          enunciado: ehCerto
            ? `Na execução penal de ${perf.perfil}, por fato de junho de 2026, com pena de ${pena} anos, o lapso objetivo para progressão de regime é de ${perf.rotulo} da pena (${textoTempo}), conforme o ${perf.inciso} da LEP.`
            : `Na execução penal de ${perf.perfil}, por fato de junho de 2026, com pena de ${pena} anos, o lapso objetivo para progressão de regime é de ${d1.rotulo} da pena (${fmtTempo(mesesDe(d1))}).`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Pela tabela do Art. 112 da LEP na redação das Leis nº 15.358/2026 e nº 15.402/2026, para ${perf.perfil}, o ${perf.inciso} fixa ${perf.rotulo} da pena (${textoTempo} sobre ${pena} anos). Não use os percentuais do Pacote Anticrime em fato posterior às leis de 2026.`,
          justC: ehCerto ? `CORRETA. ${perf.rotulo} de ${pena} anos = ${textoTempo}.` : `INCORRETA. O correto é ${perf.rotulo} (${textoTempo}).`,
          justE: ehCerto ? 'INCORRETA. Percentual e cálculo estão exatos.' : `CORRETA. A assertiva trocou ${perf.rotulo} por ${d1.rotulo}.`,
          conceitoChave: `${perf.inciso} = ${perf.rotulo} da pena.`,
          armadilha: 'Trocar primário por reincidente ou hediondo com/sem morte.',
          estrategia: 'Fixe a escada atual do Art. 112: 1/6 · 20 · 25 · 30 · 70 · 75 · 80 · 85%.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm',
          fonteNome: 'LEP — Art. 112',
        })
      );
    }
  }

  // 3B. Remição LEP (Art. 126/127: 3:1 trabalho, 12h:1 estudo, +1/3 conclusão, perda máx 1/3) — ~180 questions
  const diasTrab = [30, 45, 60, 90, 120, 150, 180, 210, 240, 270, 300, 360];
  const horasEst = [36, 72, 108, 144, 180, 216, 252, 288, 360, 432];
  for (let ti = 0; ti < diasTrab.length; ti++) {
    const dt = diasTrab[ti];
    for (let ei = 0; ei < horasEst.length; ei++) {
      if ((ti + ei) % 2 !== 0) continue; // 60 combos × 3 = 180 questions
      const he = horasEst[ei];
      const remT = Math.floor(dt / 3);
      const remE = Math.floor(he / 12);
      const total = remT + remE;
      const perdaMax = Math.floor(total / 3);
      const bonus = Math.floor(remE / 3);
      const comBonus = remT + remE + bonus;
      const banca = bancas[(ti + ei) % bancas.length];

      out.push(
        criarMC({
          id: `eng-lep-rem-soma-${dt}-${he}`,
          concursoAlvo: ['policia-penal', 'pcma-investigador'],
          banca,
          concursoOrigem: `LEP Remição Art. 126 — ${banca}`,
          cargoOrigem: 'Policial Penal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'lep-progressao-remicao',
          topicoNome: 'Remição por Trabalho e Estudo (Art. 126 LEP)',
          enunciado: `Apenado em regime fechado cumpriu ${dt} dias de trabalho interno e ${he} horas de estudo regular (em horários compatíveis, sem conclusão de ciclo escolar). Pelo art. 126 da LEP, quantos dias de pena foram remidos ao todo?`,
          corretaTexto: `${total} dias.`,
          corretaJust: `Trabalho: ${dt}÷3=${remT}; Estudo: ${he}÷12=${remE}; Cumuláveis (§3º) -> ${total} dias.`,
          distratores: [
            { valor: remT, just: 'Contou só o trabalho. O art. 126, § 3º, permite somar trabalho e estudo com horários compatíveis.' },
            { valor: remT + Math.floor(he / 6), just: 'Usou 6 horas de estudo por dia remido. A lei exige 12 horas.' },
            { valor: Math.floor(dt / 2) + remE, just: 'Usou 2 dias de trabalho por dia remido. A lei exige 3 dias.' },
            { valor: remE, just: 'Contou só o estudo. O art. 126, § 3º, permite somar trabalho e estudo com horários compatíveis.' },
            { valor: dt + remE, just: 'Contou cada dia de trabalho como um dia remido. A lei exige 3 dias de trabalho.' },
          ]
            .filter((d, pos, todos) => d.valor !== total && todos.findIndex((x) => x.valor === d.valor) === pos)
            .slice(0, 3)
            .map((d) => ({ texto: `${d.valor} dias.`, just: d.just })),
          explicacao: `Nos termos do Art. 126, §§ 1º e 3º da LEP, computam-se 1 dia remido a cada 3 dias de trabalho (${dt} ÷ 3 = ${remT}) e 1 dia remido a cada 12 horas de frequência escolar (${he} ÷ 12 = ${remE}), sendo expressamente permitida a cumulação quando compatíveis os horários, totalizando ${total} dias remidos.`,
          conceitoChave: 'LEP Art. 126: Trabalho 3:1 | Estudo 12h:1 | Cumuláveis.',
          armadilha: 'Proibir cumulação ou trocar 12h por 6h.',
          estrategia: 'Divida trabalho por 3, estudo por 12 e some.',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm',
          fonteNome: 'LEP — Art. 126',
        })
      );

      out.push(
        criarMC({
          id: `eng-lep-rem-perda-${dt}-${he}`,
          concursoAlvo: ['policia-penal'],
          banca: bancas[(ti + ei + 2) % bancas.length],
          concursoOrigem: `LEP Art. 127 (Falta Grave) — ${bancas[(ti + ei + 2) % bancas.length]}`,
          cargoOrigem: 'Policial Penal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'lep-faltas-disciplinares-rdd',
          topicoNome: 'Perda de Dias Remidos por Falta Grave (Art. 127 LEP)',
          enunciado: `Após acumular ${total} dias remidos (${dt} dias de trabalho e ${he} horas de estudo), o apenado comete falta grave apurada em PAD regular. Nos termos do Art. 127 da LEP, o juiz poderá revogar, no máximo:`,
          corretaTexto: `Até ${perdaMax} dias.`,
          corretaJust: `Art. 127 LEP limita a revogação a ATÉ 1/3 dos dias remidos (1/3 de ${total} = ${perdaMax} dias).`,
          distratores: [
            { texto: `Todos os ${total} dias remidos.`, just: 'A Lei 12.433/2011 limitou a perda a ATÉ 1/3.' },
            { texto: `Até ${Math.floor(total / 2)} dias.`, just: 'O limite legal é 1/3, não 1/2.' },
            { texto: 'Nenhum dia, porque há direito adquirido à remição.', just: 'Súmula Vinculante 9 STF: inexiste direito adquirido contra falta grave.' },
          ],
          explicacao: `Conforme o Art. 127 da Lei de Execução Penal (redação da Lei nº 12.433/2011) e a Súmula Vinculante 9 do STF, o cometimento de falta grave apurada em PAD autoriza o juiz a revogar ATÉ 1/3 do tempo remido (1/3 de ${total} = ${perdaMax} dias), recomeçando a contagem a partir da data da infração disciplinar.`,
          conceitoChave: 'Art. 127 LEP: falta grave revoga ATÉ 1/3 do tempo remido.',
          armadilha: 'Marcar perda integral de 100%.',
          estrategia: 'Divida o total de dias remidos por 3.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm',
          fonteNome: 'LEP — Art. 127',
        })
      );

      out.push(
        criarMC({
          id: `eng-lep-rem-bonus-${dt}-${he}`,
          concursoAlvo: ['policia-penal'],
          banca: bancas[(ti + ei + 3) % bancas.length],
          concursoOrigem: `LEP Art. 126 §5º (Conclusão Escolar) — ${bancas[(ti + ei + 3) % bancas.length]}`,
          cargoOrigem: 'Policial Penal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'execucao-penal',
          topicoId: 'lep-progressao-remicao',
          topicoNome: 'Acréscimo de 1/3 por Conclusão de Ensino (Art. 126, § 5º)',
          enunciado: `Apenado cumpriu ${dt} dias de trabalho (${remT} dias remidos) e ${he} horas de estudo (${remE} dias remidos) e concluiu o ensino médio, com certificado, durante a pena. Com o acréscimo do Art. 126, § 5º da LEP, o total de dias remidos passa a ser:`,
          corretaTexto: `${comBonus} dias.`,
          corretaJust: `O acréscimo de 1/3 incide APENAS sobre os dias remidos por ESTUDO (${remE} + ${bonus}) + ${remT} = ${comBonus} dias.`,
          distratores: [
            { valor: total, just: 'Não somou o acréscimo de 1/3 pela conclusão do ensino médio.' },
            { valor: total + Math.floor(total / 3), just: 'Aplicou o 1/3 também aos dias de trabalho. O acréscimo vale só para os dias de estudo.' },
            { valor: remT + remE * 2, just: 'Dobrou os dias de estudo. O acréscimo é de 1/3, não de 100%.' },
            { valor: total + Math.floor(remT / 3), just: 'Aplicou o 1/3 aos dias de trabalho, e não aos de estudo.' },
          ]
            .filter((d, pos, todos) => d.valor !== comBonus && todos.findIndex((x) => x.valor === d.valor) === pos)
            .slice(0, 3)
            .map((d) => ({ texto: `${d.valor} dias.`, just: d.just })),
          explicacao: `Pelo Art. 126, § 5º da LEP, o tempo remido em função das horas de estudo será acrescido de 1/3 no caso de conclusão do ensino fundamental, médio ou superior durante a pena: +1/3 incide SOMENTE sobre os ${remE} dias de estudo (+${bonus}), mantendo os ${remT} dias do trabalho, totalizando ${comBonus} dias.`,
          conceitoChave: 'Art. 126 §5º: +1/3 SOMENTE sobre os dias remidos pelo estudo.',
          armadilha: 'Aplicar o 1/3 sobre o trabalho também.',
          estrategia: 'Calcule 1/3 apenas dos dias de estudo e some ao trabalho.',
          dificuldade: 'Difícil',
          fonteUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm',
          fonteNome: 'LEP — Art. 126, § 5º',
        })
      );
    }
  }

  // 3C. Direito Militar (PMMA / CPM): um item certo, um errado e uma múltipla escolha por regra
  const regrasMil: { id: string; titulo: string; tema: string; regra: string; erro: string; det: string; outras: [string, string, string]; motivos: [string, string, string, string] }[] = [
    { id: 'desercao', titulo: 'Deserção (Art. 187 CPM)', tema: 'Sobre o crime de deserção',
      regra: 'a deserção se consuma quando a ausência sem licença passa de oito dias',
      erro: 'a deserção se consuma após 24 horas de ausência sem licença',
      det: 'O art. 187 do CPM exige ausência por mais de oito dias. Até o oitavo dia há transgressão disciplinar. O dia da falta não conta: a contagem começa à zero hora do dia seguinte (CPPM, art. 451, § 1º).',
      outras: ['a deserção só se consuma após quinze dias de ausência', 'a deserção pode ser praticada por civil convocado que não se apresenta', 'a deserção exige que o militar abandone o serviço levando a arma'],
      motivos: ['Vinte e quatro horas não bastam: a lei exige mais de oito dias.', 'Quinze dias é prazo maior que o da lei, que é de mais de oito dias.', 'Só o militar comete deserção. O convocado que não se apresenta pratica insubmissão (CPM, art. 183).', 'Levar a arma não faz parte do crime.'] },
    { id: 'motim-revolta', titulo: 'Motim e revolta (Art. 149 CPM)', tema: 'Sobre os crimes de motim e de revolta',
      regra: 'a reunião de militares em desobediência a ordem superior é motim e passa a ser revolta quando os agentes estão armados',
      erro: 'a revolta é praticada por militares desarmados, e o motim, por militares armados',
      det: 'O parágrafo único do art. 149 do CPM trata da revolta: agentes armados, reclusão de 8 a 20 anos, com aumento de um terço para os cabeças.',
      outras: ['o motim pode ser praticado por um único militar que recusa a ordem', 'a revolta tem a mesma pena do motim, sem distinção quanto às armas', 'o motim exige violência com resultado morte ou lesão grave'],
      motivos: ['Os conceitos estão trocados: as armas é que caracterizam a revolta.', 'O crime exige reunião de militares; a recusa de um só é recusa de obediência (art. 163).', 'A revolta tem pena maior, por causa das armas.', 'A lei não exige violência com esse resultado.'] },
    { id: 'insubordinacao', titulo: 'Recusa de obediência (Art. 163 CPM)', tema: 'Sobre o crime de recusa de obediência',
      regra: 'recusar obedecer a ordem do superior sobre matéria de serviço é crime militar',
      erro: 'recusar o cumprimento de ordem manifestamente criminosa é crime de recusa de obediência',
      det: 'O art. 163 do CPM pune com detenção de um a dois anos. Ordem manifestamente criminosa não deve ser cumprida: quem a cumpre também responde (CPM, art. 38, § 2º).',
      outras: ['a recusa só é crime quando causa prejuízo material à unidade', 'a recusa de ordem de serviço é sempre mera transgressão disciplinar', 'a recusa só é crime quando praticada por dois ou mais militares'],
      motivos: ['Ordem manifestamente criminosa não obriga o subordinado.', 'O artigo não exige prejuízo à unidade.', 'A conduta está prevista como crime no art. 163.', 'Um único militar pode cometer o crime; em grupo, pode haver motim.'] },
    { id: 'abandono-posto', titulo: 'Abandono de posto (Art. 195 CPM)', tema: 'Sobre o crime de abandono de posto',
      regra: 'o abandono do posto sem ordem superior é crime, ainda que não resulte dano à unidade',
      erro: 'o abandono de posto depende de prova de prejuízo material à unidade',
      det: 'O art. 195 do CPM descreve crime de perigo abstrato, consumado no momento em que o militar deixa o posto ou o serviço antes de terminá-lo.',
      outras: ['o abandono de posto só se consuma após oito dias de ausência', 'o abandono de posto deixa de ser crime se houver outro militar no local', 'o abandono de posto exige que o militar esteja armado'],
      motivos: ['O crime é de perigo: não depende de prejuízo.', 'Oito dias é prazo da deserção.', 'A presença de outro militar não autoriza deixar o posto.', 'A lei não exige que o militar esteja armado.'] },
    { id: 'dormir-servico', titulo: 'Dormir em serviço (Art. 203 CPM)', tema: 'Sobre o militar que dorme em serviço',
      regra: 'dormir em serviço de sentinela ou de vigia é crime previsto no Código Penal Militar',
      erro: 'dormir em serviço de sentinela é apenas falta disciplinar, sem previsão no Código Penal Militar',
      det: 'O art. 203 do CPM pune com detenção de três meses a um ano quem dorme em serviço de sentinela, vigia, ronda ou serviço de natureza semelhante.',
      outras: ['dormir em serviço só é crime em tempo de guerra', 'dormir em serviço só é crime se houver invasão do quartel', 'dormir em serviço é crime apenas quando praticado por oficial'],
      motivos: ['Há previsão expressa no art. 203 do CPM.', 'O crime existe também em tempo de paz.', 'A lei não exige invasão nem outro resultado.', 'A lei alcança também as praças, em serviço de sentinela, vigia ou ronda.'] },
    { id: 'violencia-sup', titulo: 'Violência contra superior (Art. 157 CPM)', tema: 'Sobre o crime de violência contra superior',
      regra: 'a violência contra o comandante da unidade a que pertence o agente é forma qualificada',
      erro: 'a violência contra superior é absorvida pela transgressão disciplinar quando não há lesão grave',
      det: 'Pelo art. 157 do CPM, a pena básica é detenção de três meses a dois anos. Se o superior é comandante da unidade do agente ou oficial-general, a pena passa a reclusão de três a nove anos.',
      outras: ['a violência contra superior só é crime quando praticada com arma', 'a violência contra superior exige que o agente seja oficial', 'a violência contra superior deixa de ser crime fora do quartel'],
      motivos: ['A falta de lesão grave não afasta o crime do art. 157.', 'A arma aumenta a pena, mas não é exigida para haver crime.', 'Qualquer militar subordinado pode cometer o crime.', 'O lugar do fato não retira o crime.'] },
    { id: 'desrespeito-sup', titulo: 'Desrespeito a superior (Art. 160 CPM)', tema: 'Sobre o crime de desrespeito a superior',
      regra: 'o crime exige que o desrespeito ocorra diante de outro militar',
      erro: 'o crime se consuma ainda que nenhum outro militar esteja presente',
      det: 'O art. 160 do CPM traz a elementar “diante de outro militar”. Sem ela, o fato pode ser transgressão disciplinar ou outro crime.',
      outras: ['o crime exige que o desrespeito ocorra diante de civis', 'o crime só existe quando o desrespeito vem acompanhado de violência', 'o crime tem a pena reduzida quando a vítima é o comandante da unidade'],
      motivos: ['A presença de outro militar faz parte do tipo penal.', 'A lei fala em outro militar, e não em civis.', 'Se há violência, o crime é outro (art. 157).', 'É o contrário: a pena é aumentada nesse caso.'] },
    { id: 'rigor-excessivo', titulo: 'Rigor excessivo (Art. 174 CPM)', tema: 'Sobre a punição disciplinar de subordinado',
      regra: 'punir o subordinado com rigor não permitido é crime militar do superior',
      erro: 'a discricionariedade do comandante autoriza punir com rigor além do permitido em regulamento',
      det: 'O art. 174 do CPM pune o rigor excessivo e a ofensa por palavra, ato ou escrito. Desde a Lei nº 14.688/2023, a pena é detenção de um a dois anos.',
      outras: ['o rigor excessivo é apenas transgressão disciplinar do superior', 'o rigor excessivo só é crime se resultar lesão corporal grave', 'o rigor excessivo não alcança a ofensa feita por escrito'],
      motivos: ['O regulamento limita a punição que o comandante pode aplicar.', 'A conduta está prevista como crime no art. 174.', 'A lei não exige lesão grave.', 'O artigo cita a ofensa por palavra, ato ou escrito.'] },
    { id: 'embriaguez-serv', titulo: 'Embriaguez em serviço (Art. 202 CPM)', tema: 'Sobre o crime de embriaguez em serviço',
      regra: 'comete o crime o militar que se apresenta embriagado para prestar o serviço',
      erro: 'o crime só existe quando o militar embriagado conduz viatura',
      det: 'O art. 202 do CPM alcança quem se embriaga em serviço e quem se apresenta embriagado para prestá-lo. A pena é detenção de seis meses a dois anos.',
      outras: ['o crime exige que a embriaguez cause acidente ou dano', 'o crime só ocorre se o militar já tiver iniciado o serviço', 'o crime alcança apenas o militar que estiver armado'],
      motivos: ['Conduzir viatura embriagado é outro crime (art. 279).', 'A lei não exige acidente nem dano.', 'A lei alcança também quem se apresenta embriagado para o serviço.', 'A lei não exige que o militar esteja armado.'] },
    { id: 'peculato-mil', titulo: 'Peculato (Art. 303 CPM)', tema: 'Sobre o crime de peculato no Código Penal Militar',
      regra: 'no peculato culposo, a reparação do dano antes da sentença irrecorrível extingue a punibilidade',
      erro: 'o Código Penal Militar não prevê modalidade culposa de peculato',
      det: 'Os §§ 3º e 4º do art. 303 do CPM seguem a lógica do Código Penal: reparação anterior à sentença irrecorrível extingue a punibilidade; posterior, reduz a pena de metade.',
      outras: ['no peculato culposo, a reparação do dano nunca beneficia o agente', 'no peculato doloso, a reparação do dano antes da sentença extingue a punibilidade', 'no peculato culposo, a pena é igual à do peculato doloso'],
      motivos: ['A modalidade culposa está no § 3º do art. 303.', 'A reparação extingue a punibilidade ou reduz a pena, conforme o momento.', 'Esse benefício é só do peculato culposo.', 'A pena do culposo é bem menor que a do doloso.'] },
    { id: 'juri-pm', titulo: 'Homicídio doloso de civil por policial militar (CF, Art. 125, § 4º)', tema: 'Sobre o homicídio doloso de civil praticado por policial militar estadual em serviço',
      regra: 'o julgamento cabe ao Tribunal do Júri',
      erro: 'o julgamento passou para a Justiça Militar estadual com a Lei nº 13.491/2017',
      det: 'O art. 125, § 4º, da Constituição ressalva a competência do júri quando a vítima é civil. O § 2º do art. 9º do CPM trata só dos militares das Forças Armadas.',
      outras: ['o julgamento cabe à Justiça Militar da União', 'o julgamento cabe ao Conselho de Justiça do Estado', 'o julgamento cabe ao juiz de direito do juízo militar, sem o júri'],
      motivos: ['A lei não alterou a competência do júri, que está na Constituição.', 'A Justiça Militar da União não julga policial militar estadual.', 'O Conselho julga outros crimes militares, e não esse homicídio.', 'O juiz do juízo militar julga sozinho outros crimes militares contra civis, mas não os da competência do júri.'] },
    { id: 'jme-civil', titulo: 'Competência da Justiça Militar estadual (CF, Art. 125, § 4º)', tema: 'Sobre a competência da Justiça Militar estadual',
      regra: 'ela julga militares dos Estados, e nunca civis',
      erro: 'ela julga o civil que desacata policial militar em serviço',
      det: 'O art. 125, § 4º, da Constituição limita a Justiça Militar estadual aos militares dos Estados. A Justiça Militar da União é que pode julgar civil, nas hipóteses do CPM.',
      outras: ['ela julga militares das Forças Armadas lotados no Estado', 'ela julga civis que participam de crime em quartel da polícia militar', 'ela julga qualquer crime cometido com arma da corporação'],
      motivos: ['O civil responde na Justiça comum.', 'Militares das Forças Armadas respondem na Justiça Militar da União.', 'Mesmo dentro do quartel, o civil responde na Justiça comum.', 'A arma da corporação, sozinha, não define a competência.'] },
    { id: 'hierarquia-pmma', titulo: 'Postos e graduações na PMMA (Lei nº 6.513/1995)', tema: 'Sobre a hierarquia na Polícia Militar do Maranhão',
      regra: 'os oficiais têm posto, e as praças têm graduação',
      erro: 'Subtenente é o primeiro posto do oficialato, e 2º Tenente, a maior graduação das praças',
      det: 'Subtenente é a maior graduação das praças. O 2º Tenente é o primeiro posto do oficialato.',
      outras: ['os oficiais têm graduação, e as praças têm posto', 'posto e graduação são sinônimos na lei estadual', 'Aspirante a Oficial é o posto mais alto da corporação'],
      motivos: ['Os dois estão trocados: Subtenente é praça, e 2º Tenente é oficial.', 'Os termos estão trocados.', 'Posto é do oficial, e graduação é da praça.', 'Aspirante é praça especial; o posto mais alto é o de Coronel.'] },
    { id: 'penas-cpm', titulo: 'Penas principais (Art. 55 CPM)', tema: 'Sobre as penas principais do Código Penal Militar',
      regra: 'o impedimento é pena principal, ao lado da reclusão, da detenção e da prisão',
      erro: 'a multa é pena principal para os crimes militares leves',
      det: 'O art. 55 do CPM prevê morte, reclusão, detenção, prisão e impedimento. A Lei nº 14.688/2023 revogou a suspensão do exercício do posto e a reforma. O CPM não prevê multa.',
      outras: ['a reforma continua no rol de penas principais', 'a prestação de serviços à comunidade é pena principal', 'a suspensão do exercício do posto continua no rol de penas principais'],
      motivos: ['O CPM não prevê pena de multa.', 'A Lei nº 14.688/2023 retirou a reforma do rol.', 'Ela não está na lista do art. 55.', 'A Lei nº 14.688/2023 retirou essa pena do rol.'] },
    { id: 'lei9099-jm', titulo: 'Lei nº 9.099/1995 e Justiça Militar', tema: 'Sobre os institutos da Lei nº 9.099/1995 nos processos da Justiça Militar',
      regra: 'eles não se aplicam aos processos da Justiça Militar',
      erro: 'a transação penal cabe nos crimes militares com pena de até dois anos',
      det: 'O art. 90-A da Lei nº 9.099/1995 afasta a aplicação da lei no âmbito da Justiça Militar.',
      outras: ['só a suspensão condicional do processo se aplica aos crimes militares', 'eles se aplicam apenas quando a vítima é civil', 'eles se aplicam desde que o comandante concorde'],
      motivos: ['A transação penal é instituto da Lei nº 9.099, que não vale na Justiça Militar.', 'A suspensão condicional do processo também está na lei afastada.', 'A vedação não depende de quem é a vítima.', 'A concordância do comandante não altera a lei.'] },
  ];
  const frase = (t: string) => `${t.charAt(0).toUpperCase()}${t.slice(1)}.`;

  for (let i = 0; i < regrasMil.length; i++) {
    const cm = regrasMil[i];
    const banca = bancas[i % bancas.length];
    const comum = {
      concursoAlvo: ['pmma-soldado'] as ConcursoId[],
      cargoOrigem: 'Soldado / Oficial PMMA',
      ano: 2025,
      disciplinaId: 'direito-militar',
      topicoId: cm.id === 'hierarquia-pmma' ? 'estatuto-pmma-6513' : 'cpm-crimes-especie',
      topicoNome: cm.titulo,
      conceitoChave: cm.det,
      armadilha: `Marcar que ${cm.erro}.`,
      dificuldade: 'Médio' as const,
      fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm',
      fonteNome: cm.titulo,
    };

    out.push(
      criarCE({
        ...comum,
        id: `eng-mil-ce-c-${cm.id}`,
        concursoOrigem: 'PMMA / Direito Militar — CEBRASPE',
        numeroOriginal: ++seq,
        enunciado: `Julgue o item a seguir. ${cm.tema}, é correto afirmar que ${cm.regra}.`,
        gabarito: 'C',
        explicacao: `CERTO. ${cm.det}`,
        justC: `CORRETA. ${cm.det}`,
        justE: `INCORRETA. O item está de acordo com a norma: ${cm.regra}.`,
        estrategia: `Compare o item com a regra: ${cm.regra}.`,
      }),
      criarCE({
        ...comum,
        id: `eng-mil-ce-e-${cm.id}`,
        concursoOrigem: 'PMMA / Direito Militar — CEBRASPE',
        numeroOriginal: ++seq,
        enunciado: `Julgue o item a seguir. ${cm.tema}, é correto afirmar que ${cm.erro}.`,
        gabarito: 'E',
        explicacao: `ERRADO. O certo: ${cm.regra}. ${cm.det}`,
        justC: `INCORRETA. ${cm.det}`,
        justE: `CORRETA. O certo: ${cm.regra}.`,
        estrategia: `Compare o item com a regra: ${cm.regra}.`,
      }),
      criarMC({
        ...comum,
        id: `eng-mil-mc-cor-${cm.id}`,
        banca,
        concursoOrigem: `PMMA (CPM/CPPM/Estatuto) — ${banca}`,
        numeroOriginal: ++seq,
        enunciado: `${cm.tema}, assinale a alternativa correta.`,
        corretaTexto: frase(cm.regra),
        corretaJust: cm.det,
        distratores: [cm.erro, ...cm.outras].map((texto, d) => ({ texto: frase(texto), just: cm.motivos[d] })),
        explicacao: `${frase(cm.regra)} ${cm.det}`,
        estrategia: `Elimine o que contraria a regra: ${cm.regra}.`,
      })
    );
  }

  // Contagem da deserção nos dias que a banca usa para confundir
  for (const dia of [2, 8, 9, 15]) {
    const consumou = dia > 8;
    const banca = bancas[dia % bancas.length];
    out.push(
      criarMC({
        id: `eng-mil-desercao-dia-${dia}`,
        concursoAlvo: ['pmma-soldado'],
        banca,
        concursoOrigem: `CPM Deserção (Art. 187) — ${banca}`,
        cargoOrigem: 'Soldado / Oficial PMMA',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'direito-militar',
        topicoId: 'cpm-crimes-especie',
        topicoNome: 'Deserção e Prazo de Graça (Art. 187 CPM)',
        enunciado: `Policial militar ausentou-se sem licença da unidade e completa hoje ${dia} dias seguidos de ausência, contados da zero hora do dia seguinte à falta (CPPM, art. 451, § 1º). Pelo art. 187 do CPM, hoje:`,
        corretaTexto: consumou
          ? 'O crime de deserção já está consumado.'
          : 'A deserção ainda não se consumou.',
        corretaJust: `Art. 187 CPM exige MAIS DE 8 DIAS. Dia ${dia}: ${consumou ? 'consumado (>=9º dia)' : 'ainda não consumado (<=8º dia)'}.`,
        distratores: [
          { texto: consumou ? 'Ainda não houve crime, pois se exigem mais de 15 dias.' : 'A deserção se consumou após 24 horas de ausência.', just: 'O critério legal exato é MAIS DE 8 DIAS.' },
          { texto: 'Configura-se crime de insubmissão (Art. 183 CPM).', just: 'A insubmissão é do convocado que não se apresenta à incorporação.' },
          { texto: 'Configura-se crime de motim por omissão.', just: 'Motim exige reunião de militares em recusa coletiva.' },
        ],
        explicacao: `O art. 187 do CPM exige ausência por mais de oito dias, ou seja, a partir do nono. Com ${dia} dias, a deserção ${consumou ? 'está' : 'ainda não está'} consumada${consumou ? '' : ', e o fato é transgressão disciplinar'}.`,
        conceitoChave: 'Art. 187 CPM: > 8 dias (9º dia consuma).',
        armadilha: 'Achar que 8 dias exatos já consuma deserção.',
        estrategia: '<= 8 dias = ausência disciplinar; >= 9 dias = deserção.',
        dificuldade: dia === 8 || dia === 9 ? 'Médio' : 'Fácil',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm',
        fonteNome: 'CPM Art. 187 & CPPM Art. 451',
      })
    );
  }

  // Prazos de Inquérito & Estatutos (Comparativo entre CPP, PF, Drogas, IPM, Economia Popular + 8.112, 6.107-MA, 1.593-ITZ)
  const prazosInq = [
    { nome: 'Inquérito Policial Comum (CPP, Art. 10)', preso: '10 dias (+15 dias pelo juiz de garantias)', solto: '30 dias (prorrogáveis)', cursos: ['pcma-investigador', 'pf-agente', 'policia-penal'] as ConcursoId[], disc: 'dir-processual-penal', top: 'inquerito-policial' },
    { nome: 'Inquérito na Polícia Federal (Lei nº 5.010/1966, Art. 66)', preso: '15 dias (prorrogável por +15 dias)', solto: '30 dias (prorrogáveis)', cursos: ['pf-agente', 'pcma-investigador'] as ConcursoId[], disc: 'dir-processual-penal', top: 'inquerito-policial' },
    { nome: 'Inquérito na Lei de Drogas (Lei nº 11.343/2006, Art. 51)', preso: '30 dias (duplicável para 60 dias)', solto: '90 dias (duplicável para 180 dias)', cursos: ['pcma-investigador', 'pf-agente', 'pmma-soldado', 'policia-penal'] as ConcursoId[], disc: 'legislacao-especial', top: 'lei-drogas-11343' },
    { nome: 'Inquérito Policial Militar — IPM (CPPM, Art. 20)', preso: '20 dias (da execução da prisão)', solto: '40 dias (prorrogável por +20 dias)', cursos: ['pmma-soldado'] as ConcursoId[], disc: 'direito-militar', top: 'cppm-ipm-prisao-militar' },
    { nome: 'Inquérito de Crimes contra a Economia Popular (Lei nº 1.521/51)', preso: '10 dias', solto: '10 dias', cursos: ['pf-agente', 'pcma-investigador'] as ConcursoId[], disc: 'dir-processual-penal', top: 'inquerito-policial' },
  ];
  for (let i = 0; i < prazosInq.length; i++) {
    const p = prazosInq[i];
    const outros = prazosInq.filter((_, idx) => idx !== i);
    const banca = bancas[i % bancas.length];
    out.push(
      criarMC({
        id: `eng-prazo-inq-mc-${i}`,
        concursoAlvo: p.cursos,
        banca,
        concursoOrigem: `Prazos de Inquérito — ${banca}`,
        cargoOrigem: 'Carreiras Policiais',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: p.disc,
        topicoId: p.top,
        topicoNome: `Prazos — ${p.nome}`,
        enunciado: `Quanto ao prazo legal de conclusão do ${p.nome} (investigado PRESO e SOLTO, respectivamente), assinale a opção CORRETA:`,
        corretaTexto: `Preso: ${p.preso} | Solto: ${p.solto}.`,
        corretaJust: `Prazos exatos previstos para ${p.nome}.`,
        distratores: [outros[0], outros[1], outros[2]].map((o) => ({
          texto: `Preso: ${o.preso} | Solto: ${o.solto}.`,
          just: `Esses prazos referem-se ao ${o.nome}.`,
        })),
        explicacao: `Quadro de prazos (Preso/Solto): CPP=10/30 | PF=15(+15)/30 | IPM=20/40(+20) | Drogas=30/90 (duplicáveis) | Economia Popular=10/10.`,
        conceitoChave: `${p.nome}: ${p.preso} / ${p.solto}.`,
        armadilha: 'Misturar os prazos de CPP, PF, IPM e Lei de Drogas.',
        estrategia: 'Preso: CPP 10 · PF 15 · IPM 20 · Drogas 30.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',
        fonteNome: p.nome,
      })
    );
  }

  return out;
}
