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
    { fator: 0.25, rotulo: '25%', chave: '25', inciso: 'Art. 112, I', perfil: 'apenado PRIMÁRIO por crime contra o patrimônio cometido COM violência ou grave ameaça (não hediondo)', vedadoLC: false },
    { fator: 0.3, rotulo: '30%', chave: '30', inciso: 'Art. 112, II', perfil: 'apenado REINCIDENTE em crime contra o patrimônio cometido COM violência ou grave ameaça (não hediondo)', vedadoLC: false },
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
          corretaTexto: `${perf.rotulo} da pena (${textoTempo}) — ${perf.inciso}${perf.vedadoLC ? ', vedado o livramento condicional' : ''}.`,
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
          enunciado: `Apenado em regime fechado cumpriu ${dt} dias de trabalho interno e ${he} horas de estudo regular (em horários compatíveis, sem conclusão de ciclo escolar). Pelo Art. 126, § 3º da LEP, quantos dias de pena foram remidos ao todo?`,
          corretaTexto: `${total} dias (${remT} pelo trabalho + ${remE} pelo estudo).`,
          corretaJust: `Trabalho: ${dt}÷3=${remT}; Estudo: ${he}÷12=${remE}; Cumuláveis (§3º) -> ${total} dias.`,
          distratores: [
            { texto: `${remT} dias (pois trabalho e estudo não se acumulam).`, just: 'Art. 126, § 3º permite cumular trabalho e estudo.' },
            { texto: `${remT + Math.floor(he / 6)} dias (6 horas de estudo por dia remido).`, just: 'A proporção legal do estudo é 12 horas = 1 dia.' },
            { texto: `${Math.floor(dt / 2) + remE} dias (2 dias de trabalho por dia remido).`, just: 'A proporção legal do trabalho é 3 dias = 1 dia.' },
          ],
          explicacao: `Nos termos do Art. 126, §§ 1º e 3º da LEP, computam-se 1 dia remido a cada 3 dias de trabalho (${dt}÷3 = ${remT}d) e 1 dia remido a cada 12 horas de frequência escolar (${he}÷12 = ${remE}d), sendo expressamente permitida a cumulação quando compatíveis os horários, totalizando ${total} dias remidos.`,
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
          enunciado: `Após acumular ${total} dias remidos (${dt} dias de trabalho e ${he} horas de estudo), o apenado comete falta grave apurada em PAD regular. Nos termos do Art. 127 da LEP, o juiz poderá revogar, NO MÁXIMO:`,
          corretaTexto: `Até ${perdaMax} dias (limite de até 1/3 do tempo remido).`,
          corretaJust: `Art. 127 LEP limita a revogação a ATÉ 1/3 dos dias remidos (1/3 de ${total} = ${perdaMax} dias).`,
          distratores: [
            { texto: `Todos os ${total} dias remidos (perda de 100%).`, just: 'A Lei 12.433/2011 limitou a perda a ATÉ 1/3.' },
            { texto: `Até ${Math.floor(total / 2)} dias (limite de 50%).`, just: 'O limite legal é 1/3, não 1/2.' },
            { texto: 'Nenhum dia, em razão de direito adquirido absoluto.', just: 'Súmula Vinculante 9 STF: inexiste direito adquirido contra falta grave.' },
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
          enunciado: `Apenado cumpriu ${dt} dias de trabalho (${remT}d remidos) e ${he} horas de estudo (${remE}d remidos), CONCLUINDO o ensino médio certificado durante a pena. Com o acréscimo do Art. 126, § 5º da LEP, o total de dias remidos passa a ser:`,
          corretaTexto: `${comBonus} dias (${remT} trabalho + ${remE} estudo + ${bonus} de bônus de 1/3 apenas sobre o estudo).`,
          corretaJust: `O acréscimo de 1/3 incide APENAS sobre os dias remidos por ESTUDO (${remE} + ${bonus}) + ${remT} = ${comBonus} dias.`,
          distratores: [
            { texto: `${total} dias (sem acréscimo pela conclusão).`, just: 'O § 5º do Art. 126 concede acréscimo de 1/3 na conclusão certificada.' },
            { texto: `${total + Math.floor(total / 3)} dias (1/3 sobre trabalho + estudo).`, just: 'Pegadinha: o bônus de 1/3 incide SOMENTE sobre os dias de ESTUDO.' },
            { texto: `${remT + remE * 2} dias (dobrando os dias de estudo).`, just: 'O bônus é de 1/3, não 100%.' },
          ],
          explicacao: `Pelo Art. 126, § 5º da LEP, o tempo remido em função das horas de estudo será acrescido de 1/3 no caso de conclusão do ensino fundamental, médio ou superior durante a pena: +1/3 incide SOMENTE sobre os ${remE} dias de estudo (+${bonus}d), mantendo os ${remT}d do trabalho, totalizando ${comBonus} dias.`,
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

  // 3C. Direito Militar (PMMA / CPM / CPPM) — 15 regras × 4 formatos + Deserção 15 dias + Postos/Graduações + Prazos Inquérito/Estatutos (~190 questions)
  const regrasMil = [
    { id: 'desercao', titulo: 'Deserção (Art. 187 CPM)', regra: 'Ausentar-se o militar sem licença da unidade por MAIS DE 8 DIAS (prazo de graça contado da 0h do dia seguinte à falta)', erro: 'consuma-se após 24 horas de ausência injustificada', det: 'Até 8 dias = transgressão; a partir do 9º dia = crime propriamente militar de deserção.' },
    { id: 'motim-revolta', titulo: 'Motim vs. Revolta (Art. 149 CPM)', regra: 'Militares reunidos agindo contra ordem superior ou recusando obediência cometem MOTIM (desarmados) ou REVOLTA (se ARMADOS)', erro: 'revolta ocorre sem armas e motim com armas de fogo', det: 'Revolta = forma qualificada pelo emprego de armas (reclusão de 8 a 20 anos).' },
    { id: 'insubordinacao', titulo: 'Recusa de Obediência (Art. 163 CPM)', regra: 'Recusar obedecer a ordem do superior sobre assunto de serviço configura crime militar, salvo ordem manifestamente criminosa', erro: 'recusar ordem manifestamente criminosa configura crime de insubordinação', det: 'Ordem manifestamente criminosa jamais deve ser cumprida.' },
    { id: 'abandono-posto', titulo: 'Abandono de Posto (Art. 195 CPM)', regra: 'Abandonar sem ordem superior o posto ou serviço antes de terminá-lo é crime propriamente militar de perigo abstrato', erro: 'exige prova de prejuízo material concreto ao patrimônio do quartel', det: 'Consuma-se no instante do abandono injustificado, independentemente de dano.' },
    { id: 'dormir-servico', titulo: 'Dormir em Serviço (Art. 203 CPM)', regra: 'Dormir o militar quando em serviço de sentinela, vigia, plantão ou ronda configura crime previsto no Art. 203 do CPM (detenção 3 meses a 1 ano)', erro: 'é mera falta disciplinar administrativa não tipificada no CPM', det: 'Expressamente tipificado como crime propriamente militar.' },
    { id: 'violencia-sup', titulo: 'Violência contra Superior (Art. 157 CPM)', regra: 'Praticar violência contra superior é crime militar (qualificado se contra comandante ou oficial general)', erro: 'é absorvido por transgressão leve quando não resulta lesão grave', det: 'Tutela a hierarquia e autoridade militar.' },
    { id: 'desrespeito-sup', titulo: 'Desrespeito a Superior (Art. 160 CPM)', regra: 'Desrespeitar superior DIANTE DE OUTRO MILITAR configura crime militar (exige presença de terceiro militar)', erro: 'consuma-se mesmo quando praticado a sós sem outro militar presente', det: 'Elementar indispensável: "diante de outro militar".' },
    { id: 'rigor-excessivo', titulo: 'Rigor Excessivo (Art. 174 CPM)', regra: 'Exceder a faculdade de punir subordinado com rigor não permitido ou ofendendo-o por palavra/ato/escrito é crime militar', erro: 'é amparado pela discricionariedade absoluta do comandante', det: 'A disciplina militar submete-se à legalidade e dignidade humana.' },
    { id: 'embriaguez-serv', titulo: 'Embriaguez em Serviço (Art. 202 CPM)', regra: 'Embriagar-se em serviço ou apresentar-se embriagado para prestá-lo é crime propriamente militar (detenção 6m a 2a)', erro: 'só configura crime militar se envolver condução de viatura', det: 'Basta apresentar-se embriagado ou embriagar-se durante o serviço.' },
    { id: 'peculato-mil', titulo: 'Peculato Militar (Art. 303 CPM)', regra: 'Admite modalidade culposa, cuja reparação antes da sentença irrecorrível extingue a punibilidade (e posterior reduz metade)', erro: 'o CPM não prevê modalidade culposa de peculato', det: 'Art. 303, §§ 3º e 4º do CPM espelham o CP comum.' },
    { id: 'juri-pm', titulo: 'Tribunal do Júri — PM vs. Civil (Art. 125 §4º CF)', regra: 'Crime doloso contra a vida de civil praticado por Policial Militar estadual (mesmo em serviço) é julgado pelo Tribunal do Júri', erro: 'a Lei 13.491/17 transferiu o homicídio doloso de PM estadual contra civil para a Justiça Militar Estadual', det: 'Art. 9º §2º CPM aplica-se APENAS às Forças Armadas, nunca a PMs estaduais.' },
    { id: 'jme-civil', titulo: 'Justiça Militar Estadual x Civil (Art. 125 §4º CF)', regra: 'A Justiça Militar Estadual julga APENAS militares estaduais — NUNCA julga civis (diferente da Justiça Militar da União)', erro: 'a Justiça Militar Estadual julga civis que desacatem policiais militares em serviço', det: 'Civil nunca é julgado na Justiça Militar Estadual.' },
    { id: 'hierarquia-pmma', titulo: 'Postos e Graduações na PMMA (Lei nº 6.513/1995)', regra: 'Oficiais possuem POSTO (2º Tenente a Coronel, conferido pelo Governador) e Praças possuem GRADUAÇÃO (Soldado a Subtenente)', erro: 'Subtenente é o primeiro posto de Oficial e 2º Tenente a maior graduação de Praça', det: 'Subtenente = maior graduação de Praça; 2º Tenente = primeiro posto de Oficial.' },
    { id: 'penas-cpm', titulo: 'Penas Principais no CPM (Art. 55)', regra: 'Rol do Art. 55: morte (guerra), reclusão, detenção, prisão, impedimento, suspensão do posto/graduação e reforma — NÃO há multa principal', erro: 'o CPM prevê pena de multa como pena principal ordinária para delitos leves', det: 'Pegadinha clássica: o CPM não prevê pena de multa no Art. 55.' },
    { id: 'lei9099-jm', titulo: 'Inaplicabilidade da Lei 9.099/95 na Justiça Militar', regra: 'Art. 90-A da Lei nº 9.099/95 veda integralmente a aplicação dos Juizados Especiais Criminais (transação/sursis) no âmbito da Justiça Militar', erro: 'crimes militares com pena até 2 anos admitem transação penal da Lei 9.099/95', det: 'Constitucionalidade confirmada pelo STF.' },
  ];

  for (let i = 0; i < regrasMil.length; i++) {
    const cm = regrasMil[i];
    const topicoId = cm.id === 'hierarquia-pmma' ? 'estatuto-pmma-6513' : 'cpm-crimes-especie';
    const outros = regrasMil.filter((_, idx) => idx !== i);
    const b1 = bancas[i % bancas.length];
    const b2 = bancas[(i + 2) % bancas.length];

    out.push(
      criarCE({
        id: `eng-mil-ce-c-${cm.id}`,
        concursoAlvo: ['pmma-soldado'],
        concursoOrigem: 'PMMA / Direito Militar — CEBRASPE',
        cargoOrigem: 'Soldado / Oficial PMMA',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'direito-militar',
        topicoId,
        topicoNome: cm.titulo,
        enunciado: `À luz da legislação militar (${cm.titulo}), julgue: ${cm.regra}.`,
        gabarito: 'C',
        explicacao: `CERTO. ${cm.regra}. ${cm.det}`,
        justC: `CORRETA. ${cm.det}`,
        justE: 'INCORRETA. A proposição está rigorosamente correta.',
        conceitoChave: `${cm.titulo}: ${cm.det}`,
        armadilha: cm.erro,
        estrategia: `Fixe: ${cm.det}`,
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm',
        fonteNome: `CPM / CPPM / PMMA — ${cm.titulo}`,
      })
    );

    out.push(
      criarCE({
        id: `eng-mil-ce-e-${cm.id}`,
        concursoAlvo: ['pmma-soldado'],
        concursoOrigem: 'PMMA / Direito Militar — CEBRASPE',
        cargoOrigem: 'Soldado / Oficial PMMA',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'direito-militar',
        topicoId,
        topicoNome: cm.titulo,
        enunciado: `Sobre ${cm.titulo}, julgue o item: Segundo o regime jurídico militar brasileiro, ${cm.erro}.`,
        gabarito: 'E',
        explicacao: `ERRADO. Regra correta: ${cm.regra}. ${cm.det}`,
        justC: `INCORRETA. ${cm.det}`,
        justE: `CORRETA. ${cm.det}`,
        conceitoChave: `${cm.titulo}: ${cm.det}`,
        armadilha: cm.erro,
        estrategia: `Identifique a pegadinha: ${cm.det}`,
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm',
        fonteNome: `CPM / CPPM / PMMA — ${cm.titulo}`,
      })
    );

    out.push(
      criarMC({
        id: `eng-mil-mc-cor-${cm.id}`,
        concursoAlvo: ['pmma-soldado'],
        banca: b1,
        concursoOrigem: `PMMA (CPM/CPPM/Estatuto) — ${b1}`,
        cargoOrigem: 'Soldado / Oficial PMMA',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'direito-militar',
        topicoId,
        topicoNome: cm.titulo,
        enunciado: `No tocante a ${cm.titulo}, assinale a alternativa CORRETA segundo a legislação militar vigente:`,
        corretaTexto: `${cm.regra}.`,
        corretaJust: cm.det,
        distratores: [
          { texto: `${cm.erro.charAt(0).toUpperCase()}${cm.erro.slice(1)}.`, just: `Contradiz ${cm.titulo}.` },
          { texto: `${outros[0].erro.charAt(0).toUpperCase()}${outros[0].erro.slice(1)}.`, just: `Erro sobre ${outros[0].titulo}.` },
          { texto: `${outros[1].erro.charAt(0).toUpperCase()}${outros[1].erro.slice(1)}.`, just: `Erro sobre ${outros[1].titulo}.` },
        ],
        explicacao: `${cm.regra}. ${cm.det}`,
        conceitoChave: `${cm.titulo}: ${cm.det}`,
        armadilha: cm.erro,
        estrategia: 'Atenção às peculiaridades do CPM/CPPM/PMMA.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm',
        fonteNome: `Direito Militar — ${cm.titulo}`,
      })
    );

    out.push(
      criarMC({
        id: `eng-mil-mc-inc-${cm.id}`,
        concursoAlvo: ['pmma-soldado'],
        banca: b2,
        concursoOrigem: `PMMA Revisão de Pegadinhas — ${b2}`,
        cargoOrigem: 'Soldado / Oficial PMMA',
        ano: 2026,
        numeroOriginal: ++seq,
        disciplinaId: 'direito-militar',
        topicoId,
        topicoNome: cm.titulo,
        enunciado: `Relativamente à legislação militar (foco em ${cm.titulo}), assinale a alternativa INCORRETA:`,
        corretaTexto: `Em matéria de ${cm.titulo}, ${cm.erro}.`,
        corretaJust: `Assertiva incorreta buscada. ${cm.det}`,
        distratores: [
          { texto: `${cm.regra}.`, just: 'Correta segundo a legislação militar.' },
          { texto: `${outros[2].regra}.`, just: `Correta sobre ${outros[2].titulo}.` },
          { texto: `${outros[3].regra}.`, just: `Correta sobre ${outros[3].titulo}.` },
        ],
        explicacao: `A alternativa incorreta afirma que "${cm.erro}". Na realidade: ${cm.regra}.`,
        conceitoChave: cm.det,
        armadilha: cm.erro,
        estrategia: 'Questão negativa: identifique a única contradição ao CPM/CPPM/CF.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm',
        fonteNome: `Direito Militar — ${cm.titulo}`,
      })
    );
  }

  // Parametric Deserção Day Count (1 to 15 days -> MC + CE = 30 questions)
  for (let dia = 1; dia <= 15; dia++) {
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
        enunciado: `Policial militar ausentou-se sem licença da unidade completando exatamente ${dia} dia(s) contínuo(s) de ausência (contados da 0h do dia seguinte à falta, Art. 451 CPPM). Pelo Art. 187 do CPM, nessa exata data:`,
        corretaTexto: consumou
          ? 'O crime de DESERÇÃO já está consumado (ultrapassou o prazo de graça de 8 dias).'
          : 'Ainda NÃO se consumou a deserção (dentro do prazo de graça de até 8 dias — apenas transgressão disciplinar).',
        corretaJust: `Art. 187 CPM exige MAIS DE 8 DIAS. Dia ${dia}: ${consumou ? 'consumado (>=9º dia)' : 'ainda não consumado (<=8º dia)'}.`,
        distratores: [
          { texto: consumou ? 'Ainda não houve crime, pois o CPM exige mais de 15 dias.' : 'Deserção consumou-se após 24 horas de ausência.', just: 'O critério legal exato é MAIS DE 8 DIAS.' },
          { texto: 'Configura-se crime de insubmissão (Art. 183 CPM).', just: 'Insubmissão é praticada por civil convocado antes da incorporação.' },
          { texto: 'Configura-se crime de motim por omissão.', just: 'Motim exige reunião de militares em recusa coletiva.' },
        ],
        explicacao: `Art. 187 CPM: mais de 8 dias = deserção consumada (a partir do 9º dia). Dia ${dia} -> ${consumou ? 'CONSUMADA' : 'NÃO CONSUMADA'}.`,
        conceitoChave: 'Art. 187 CPM: > 8 dias (9º dia consuma).',
        armadilha: 'Achar que 8 dias exatos já consuma deserção.',
        estrategia: '<= 8 dias = ausência disciplinar; >= 9 dias = deserção.',
        dificuldade: dia === 8 || dia === 9 ? 'Difícil' : 'Fácil',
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
