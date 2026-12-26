import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_POLICIAS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_CP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';

export function gerarQuestoesPenalProcessoLegEspMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. REGIME INICIAL DE CUMPRIMENTO DE PENA — ART. 33 CP & SÚMULA 269 STJ (~432 questões exatas)
  const penas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20];
  const perfisRegime: Array<{
    tipoPena: 'reclusão' | 'detenção';
    reincidente: boolean;
    circFavoraveis: boolean;
  }> = [
    { tipoPena: 'reclusão', reincidente: false, circFavoraveis: true },
    { tipoPena: 'reclusão', reincidente: true, circFavoraveis: true },
    { tipoPena: 'reclusão', reincidente: true, circFavoraveis: false },
    { tipoPena: 'detenção', reincidente: false, circFavoraveis: true },
    { tipoPena: 'detenção', reincidente: true, circFavoraveis: true },
  ];

  const nomesReus = ['Carlos', 'Bruno', 'Marcos', 'Diego', 'Fábio', 'Renato', 'Sérgio', 'André', 'Leandro', 'Wagner'];

  for (let pIdx = 0; pIdx < penas.length; pIdx++) {
    const anos = penas[pIdx];
    for (let k = 0; k < perfisRegime.length; k++) {
      const pf = perfisRegime[k];
      // Determinar regime juridicamente unívoco (Art. 33 CP + Súmula 269 STJ)
      let regimeCorreto: 'Fechado' | 'Semiaberto' | 'Aberto';
      let regraTexto: string;

      if (pf.tipoPena === 'detenção') {
        // Detenção nunca começa em regime fechado (Art. 33, caput, CP)
        if (!pf.reincidente && anos <= 4) {
          regimeCorreto = 'Aberto';
          regraTexto = 'Pena de detenção <= 4 anos para réu primário com circunstâncias favoráveis fixa regime inicial ABERTO (Art. 33, § 2º, "c", CP).';
        } else {
          regimeCorreto = 'Semiaberto';
          regraTexto = 'A pena de detenção admite início apenas em regime semiaberto ou aberto, jamais fechado (Art. 33, caput, CP); sendo > 4 anos ou reincidente com circunstâncias favoráveis, fixa-se SEMIABERTO.';
        }
      } else {
        // Reclusão
        if (anos > 8) {
          regimeCorreto = 'Fechado';
          regraTexto = 'Condenação à reclusão superior a 8 anos impõe regime inicial FECHADO (Art. 33, § 2º, "a", CP).';
        } else if (!pf.reincidente) {
          if (anos > 4) {
            regimeCorreto = 'Semiaberto';
            regraTexto = 'Réu primário condenado à reclusão > 4 e <= 8 anos com circunstâncias favoráveis inicia no regime SEMIABERTO (Art. 33, § 2º, "b", CP).';
          } else {
            regimeCorreto = 'Aberto';
            regraTexto = 'Réu primário condenado à reclusão <= 4 anos com circunstâncias favoráveis inicia no regime ABERTO (Art. 33, § 2º, "c", CP).';
          }
        } else {
          // Reincidente em reclusão <= 8 anos
          if (anos <= 4 && pf.circFavoraveis) {
            regimeCorreto = 'Semiaberto';
            regraTexto = 'Súmula 269 do STJ: é admissível a adoção do regime prisional SEMIABERTO aos reincidentes condenados a pena igual ou inferior a 4 anos se favoráveis as circunstâncias judiciais.';
          } else {
            regimeCorreto = 'Fechado';
            regraTexto = 'Réu reincidente condenado à reclusão superior a 4 anos (ou <= 4 anos com circunstâncias judiciais desfavoráveis) inicia no regime FECHADO (art. 33, § 2º, do CP).';
          }
        }
      }

      // Gerar 3 variações por combinação (2 MC + 1 CE ou 1 MC + 2 CE equilibrando C/E) = 16 * 5 * 3 = 240 questões
      const nome = nomesReus[(pIdx + k) % nomesReus.length];
      const descReu = `${pf.reincidente ? 'reincidente' : 'primário'}, com circunstâncias judiciais do Art. 59 ${pf.circFavoraveis ? 'integralmente favoráveis' : 'desfavoráveis'}`;
      const bancaA = BANCAS_PADRAO[(pIdx + k) % BANCAS_PADRAO.length];
      const bancaB = BANCAS_PADRAO[(pIdx * 2 + k + 3) % BANCAS_PADRAO.length];
      const anoProva = 2023 + ((pIdx + k) % 4);

      const outrosRegimes = (['Fechado', 'Semiaberto', 'Aberto'] as const).filter((r) => r !== regimeCorreto);

      const motivoRegime = (r: 'Fechado' | 'Semiaberto' | 'Aberto') => {
        if (r === 'Fechado') {
          if (pf.tipoPena === 'detenção') return 'A detenção não começa em regime fechado (art. 33, caput).';
          return pf.reincidente
            ? 'Com pena de até 4 anos e circunstâncias favoráveis, a Súmula 269 admite regime mais brando.'
            : 'O fechado só é obrigatório para pena superior a 8 anos ou para reincidente com pena superior a 4.';
        }
        if (r === 'Aberto') {
          if (anos > 4) return 'O aberto só cabe para pena de até 4 anos.';
          return 'O aberto exige réu não reincidente (art. 33, § 2º, "c").';
        }
        if (regimeCorreto === 'Aberto') return 'Réu não reincidente, com pena de até 4 anos e circunstâncias favoráveis, pode começar em regime mais brando.';
        if (anos > 8) return 'O semiaberto só cabe para pena de até 8 anos.';
        return anos > 4
          ? 'O semiaberto, nessa faixa de pena, exige réu não reincidente (art. 33, § 2º, "b").'
          : 'A Súmula 269 exige circunstâncias judiciais favoráveis, que faltam aqui.';
      };

      // A Súmula 269 só trata de reincidente com reclusão de até 4 anos; nas demais combinações, basta o art. 33.
      const daSumula = pf.reincidente && pf.tipoPena === 'reclusão' && anos <= 4;
      const base = daSumula ? 'o art. 33 do Código Penal e a Súmula 269 do STJ' : 'o art. 33 do Código Penal';
      const aLuz = daSumula ? 'do art. 33 do Código Penal e da Súmula 269 do STJ' : 'do art. 33 do Código Penal';
      const norma = daSumula ? 'art. 33 do CP e Súmula 269 do STJ' : 'art. 33 do CP';

      const aplicacaoRegime = `Aplicação ao caso concreto: pena de ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena}, réu ${descReu}; com esses três dados, ${base} ${daSumula ? 'levam' : 'leva'} ao regime inicial ${regimeCorreto.toLowerCase()}.`;

      lista.push(
        criarMC({
          id: `ppl-reg-mc-${seq++}`,
          concursoAlvo: TODAS_POLICIAS,
          banca: bancaA,
          concursoOrigem: `Dosimetria Penal (${bancaA})`,
          cargoOrigem: 'Carreiras Policiais e Polícia Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penas-regime-inicial',
          topicoNome: 'Aplicação da Pena e Regime Inicial (Art. 33 CP)',
          enunciado: `${nome}, réu ${descReu}, foi condenado definitivamente à pena de ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena} pela prática de crime comum. Conforme ${base}, qual é o regime inicial de cumprimento de pena cabível?`,
          corretaTexto: `Regime inicial ${regimeCorreto}`,
          corretaJust: regraTexto,
          distratores: [
            { texto: `Regime inicial ${outrosRegimes[0]}`, just: motivoRegime(outrosRegimes[0]) },
            { texto: `Regime inicial ${outrosRegimes[1]}`, just: motivoRegime(outrosRegimes[1]) },
            { texto: 'Regime Disciplinar Diferenciado (RDD) de início obrigatório', just: 'RDD é sanção/medida cautelar da LEP (Art. 52), não regime inicial comum do Art. 33 CP.' },
          ],
          explicacao: `${regraTexto} ${aplicacaoRegime}`,
          conceitoChave: `Regime inicial: ${norma}`,
          armadilha: 'Esquecer que detenção nunca começa em fechado ou ignorar a Súmula 269 STJ para reincidente com pena <= 4 anos e circunstâncias favoráveis.',
          estrategia: 'Cheque 3 variáveis em ordem: (1) reclusão ou detenção? (2) pena <=4, >4..<=8 ou >8? (3) primário ou reincidente + Art. 59?',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: daSumula ? 'Código Penal, art. 33, e Súmula 269 do STJ' : 'Código Penal, art. 33',
        })
      );

      // Par Certo + Errado para garantir exatamente 50% C e 50% E
      const regimeFalso = outrosRegimes[(pIdx + k) % outrosRegimes.length];
      lista.push(
        criarCE({
          id: `ppl-reg-ce-c-${seq++}`,
          concursoAlvo: TODAS_POLICIAS,
          banca: pIdx % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
          concursoOrigem: `Julgamento Penal (${bancaB})`,
          cargoOrigem: 'Carreiras Policiais e Polícia Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penas-regime-inicial',
          topicoNome: 'Aplicação da Pena e Regime Inicial (Art. 33 CP)',
          enunciado: `Em sentença condenatória de crime comum, ${nome} (${descReu}) recebeu pena de ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena}. À luz ${aLuz}, é juridicamente cabível a fixação do regime inicial ${regimeCorreto.toLowerCase()}.`,
          gabarito: 'C',
          explicacao: `${regraTexto} ${aplicacaoRegime}`,
          justC: `CORRETA. ${regraTexto}`,
          justE: `INCORRETA. O item está certo: o regime indicado segue ${daSumula ? 'o art. 33 do CP e a Súmula 269 do STJ' : 'o art. 33 do CP'}.`,
          conceitoChave: `Regime inicial: ${norma}`,
          armadilha: 'Confundir os limites de 4 e 8 anos ou aplicar regime fechado à pena de detenção.',
          estrategia: 'Detenção nunca inicia no fechado; reclusão >8 fechado; primário >4..<=8 semiaberto; primário <=4 aberto; reincidente <=4 + favoráveis = semiaberto (Súmula 269 do STJ).',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: 'Código Penal — Art. 33',
        })
      );

      lista.push(
        criarCE({
          id: `ppl-reg-ce-e-${seq++}`,
          concursoAlvo: TODAS_POLICIAS,
          banca: pIdx % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
          concursoOrigem: `Julgamento Penal (${bancaA})`,
          cargoOrigem: 'Carreiras Policiais e Polícia Penal',
          ano: anoProva,
          numeroOriginal: seq,
          disciplinaId: 'dir-penal',
          topicoId: 'penas-regime-inicial',
          topicoNome: 'Aplicação da Pena e Regime Inicial (Art. 33 CP)',
          enunciado: `No cálculo do regime prisional inicial para ${nome}, réu ${descReu} condenado por crime comum a ${anos} ${anos === 1 ? 'ano' : 'anos'} de ${pf.tipoPena}, ${base} ${daSumula ? 'impõem' : 'impõe'} o regime inicial ${regimeFalso.toLowerCase()}.`,
          gabarito: 'E',
          explicacao: `Errado: o regime cabível é o ${regimeCorreto.toLowerCase()}. ${regraTexto} ${aplicacaoRegime}`,
          justC: `INCORRETA. O regime correto é o ${regimeCorreto.toLowerCase()}, e não o ${regimeFalso.toLowerCase()}.`,
          justE: `CORRETA. ${regraTexto}`,
          conceitoChave: `Regime inicial: ${norma}`,
          armadilha: 'Trocar o regime inicial legalmente previsto para a faixa de pena e espécie (reclusão/detenção).',
          estrategia: 'Confira sempre se a pena é reclusão ou detenção antes de checar o patamar de anos.',
          dificuldade: 'Médio',
          fonteUrl: URL_CP,
          fonteNome: 'Código Penal — Art. 33',
        })
      );
    }
  }

  return lista;
}
