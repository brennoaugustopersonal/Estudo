import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TRANSITO_TODOS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_CTB = 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm';

interface ViaVelocidade {
  via: string;
  veiculo: string;
  maxKmH: number;
  artigo: string;
}

const VIAS_ART61: ViaVelocidade[] = [
  { via: 'via urbana de trânsito rápido sem sinalização regulamentadora', veiculo: 'automóvel', maxKmH: 80, artigo: 'Art. 61, § 1º, I, "a", CTB' },
  { via: 'via urbana arterial sem sinalização regulamentadora', veiculo: 'motocicleta', maxKmH: 60, artigo: 'Art. 61, § 1º, I, "b", CTB' },
  { via: 'via urbana coletora sem sinalização regulamentadora', veiculo: 'camioneta', maxKmH: 40, artigo: 'Art. 61, § 1º, I, "c", CTB' },
  { via: 'via urbana local sem sinalização regulamentadora', veiculo: 'automóvel', maxKmH: 30, artigo: 'Art. 61, § 1º, I, "d", CTB' },
  { via: 'rodovia de pista dupla sem sinalização regulamentadora', veiculo: 'automóvel, camioneta, caminhonete ou motocicleta', maxKmH: 110, artigo: 'Art. 61, § 1º, II, "a", 1, CTB' },
  { via: 'rodovia de pista simples sem sinalização regulamentadora', veiculo: 'automóvel, camioneta, caminhonete ou motocicleta', maxKmH: 100, artigo: 'Art. 61, § 1º, II, "b", 1, CTB' },
  { via: 'rodovia (pista dupla ou simples) sem sinalização regulamentadora', veiculo: 'caminhão ou ônibus (demais veículos)', maxKmH: 90, artigo: 'Art. 61, § 1º, II, "a", 2, e "b", 2, CTB' },
  { via: 'estrada (via rural não pavimentada) sem sinalização regulamentadora', veiculo: 'qualquer veículo automotor', maxKmH: 60, artigo: 'Art. 61, § 1º, II, "c", CTB' },
];

/** Diz a que excesso de velocidade cada enquadramento corresponde. */
function motivoDaFaixa(enquadramento: string): string {
  if (enquadramento.includes('GRAVÍSSIMA')) return 'É a punição para excesso de mais de 50% (art. 218, III).';
  if (enquadramento.includes('GRAVE')) return 'É a punição para excesso de mais de 20% até 50% (art. 218, II).';
  if (enquadramento.includes('MÉDIA')) return 'É a punição para excesso de até 20% (art. 218, I).';
  return 'O art. 218 não prevê excesso de velocidade como infração leve.';
}

export function gerarQuestoesTransitoSegurancaMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. VELOCIDADES ART. 61 CTB & EXCESSO ART. 218 CTB (8 vias × 15 velocidades = 120 × 3 = 360 questões exatas!)
  const multiplicadores = [
    1.08, 1.12, 1.15, 1.18, 1.20, // Até 20% -> Média (4 pts)
    1.25, 1.30, 1.35, 1.42, 1.48, // > 20% até 50% -> Grave (5 pts)
    1.55, 1.62, 1.70, 1.80, 1.90, // > 50% -> Gravíssima 3x + Suspensão direta
  ];

  for (let vIdx = 0; vIdx < VIAS_ART61.length; vIdx++) {
    const v = VIAS_ART61[vIdx];
    for (let mIdx = 0; mIdx < multiplicadores.length; mIdx++) {
      const mult = multiplicadores[mIdx];
      // Velocidade considerada (já descontada a tolerância do INMETRO)
      const velConsiderada = Math.round(v.maxKmH * mult);
      const excessoPct = ((velConsiderada - v.maxKmH) / v.maxKmH) * 100;

      let enquadramento: string;
      let artigo218: string;
      let gravidade: 'Média' | 'Grave' | 'Gravíssima 3x + Suspensão';
      if (excessoPct <= 20.0001) {
        gravidade = 'Média';
        artigo218 = 'Art. 218, I, CTB';
        enquadramento = 'Infração MÉDIA (4 pontos), com multa sem multiplicador';
      } else if (excessoPct <= 50.0001) {
        gravidade = 'Grave';
        artigo218 = 'Art. 218, II, CTB';
        enquadramento = 'Infração GRAVE (5 pontos), com multa sem multiplicador';
      } else {
        gravidade = 'Gravíssima 3x + Suspensão';
        artigo218 = 'Art. 218, III, CTB';
        enquadramento = 'Infração GRAVÍSSIMA, com multa multiplicada por três e suspensão';
      }

      const opcoesTodas = [
        'Infração MÉDIA (4 pontos), com multa sem multiplicador',
        'Infração GRAVE (5 pontos), com multa sem multiplicador',
        'Infração GRAVÍSSIMA, com multa multiplicada por três e suspensão',
        'Infração LEVE (3 pontos), com multa sem multiplicador',
      ].filter((x) => x !== enquadramento);

      const bancaA = BANCAS_PADRAO[(vIdx + mIdx) % BANCAS_PADRAO.length];
      const bancaB = BANCAS_PADRAO[(vIdx * 2 + mIdx + 3) % BANCAS_PADRAO.length];
      const ano = 2023 + ((vIdx + mIdx) % 4);
      const excessoFmt = excessoPct.toFixed(1).replace('.', ',');

      lista.push(
        criarMC({
          id: `trm-vel-mc-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: bancaA,
          concursoOrigem: `Fiscalização de Velocidade (${bancaA})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'velocidades-art61-218',
          topicoNome: 'Limites de Velocidade (Art. 61) e Excesso (Art. 218 CTB)',
          enunciado: `Em ${v.via}, radar homologado registra ${v.veiculo} com velocidade considerada, já descontada a margem de erro, de ${velConsiderada} km/h. Considerando o limite legal do Art. 61 e as faixas do Art. 218 do CTB, qual é o enquadramento correto?`,
          corretaTexto: enquadramento,
          corretaJust: `Limite da via (${v.artigo}): ${v.maxKmH} km/h. Velocidade considerada: ${velConsiderada} km/h -> excesso de ${excessoFmt}% -> ${artigo218} (${gravidade}).`,
          distratores: opcoesTodas.map((d) => ({
            texto: d,
            just: `${motivoDaFaixa(d)} Aqui o excesso foi de ${excessoFmt}%.`,
          })),
          explicacao: `Pelo ${v.artigo}, a velocidade máxima na via é ${v.maxKmH} km/h. O registro considerado de ${velConsiderada} km/h excede o limite em ${excessoFmt}%, configurando ${artigo218}: ${enquadramento}.`,
          conceitoChave: `${v.artigo} (${v.maxKmH} km/h) + ${artigo218}`,
          armadilha: 'Errar o limite padrão do Art. 61 (ex.: confundir 110/100/90 em rodovias ou 80/60/40/30 urbanas) ou trocar as faixas de 20% e 50%.',
          estrategia: 'Passo 1: fixe a velocidade máxima do Art. 61. Passo 2: calcule (V_cons - V_max) / V_max. Passo 3: <=20% Média, >20..<=50% Grave, >50% Gravíssima 3x + Suspensão.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${v.artigo} e ${artigo218}`,
        })
      );

      // Par Certo + Errado para manter equilíbrio 50/50
      const erradoTexto = opcoesTodas[(vIdx + mIdx) % opcoesTodas.length];
      lista.push(
        criarCE({
          id: `trm-vel-ce-c-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: mIdx % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
          concursoOrigem: `Julgamento CTB (${bancaB})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'velocidades-art61-218',
          topicoNome: 'Limites de Velocidade (Art. 61) e Excesso (Art. 218 CTB)',
          enunciado: `Considere que um radar registrou ${v.veiculo} em ${v.via} com velocidade considerada de ${velConsiderada} km/h. Nessa hipótese, sabendo-se que o limite legal padrão da via é de ${v.maxKmH} km/h, a conduta configura ${enquadramento.toLowerCase()}.`,
          gabarito: 'C',
          explicacao: `Pelo ${v.artigo}, a velocidade máxima padrão em ${v.via} para ${v.veiculo} é de ${v.maxKmH} km/h. A velocidade considerada de ${velConsiderada} km/h representa excesso de ${excessoFmt}%, enquadrado no ${artigo218}: ${enquadramento.toLowerCase()}.`,
          justC: `CORRETA. Excesso de ${excessoFmt}% sobre ${v.maxKmH} km/h -> ${artigo218}.`,
          justE: `INCORRETA. O cálculo percentual (${excessoFmt}%) e o enquadramento legal estão exatos.`,
          conceitoChave: `Cálculo Art. 61 + Art. 218 CTB (${v.maxKmH} km/h)`,
          armadilha: 'Confundir faixa percentual do Art. 218 ou limite da via sem sinalização.',
          estrategia: 'Calcule 20% e 50% do limite padrão da via mentalmente antes de julgar o item.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${v.artigo} e ${artigo218}`,
        })
      );

      lista.push(
        criarCE({
          id: `trm-vel-ce-e-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: mIdx % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
          concursoOrigem: `Julgamento CTB (${bancaA})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'velocidades-art61-218',
          topicoNome: 'Limites de Velocidade (Art. 61) e Excesso (Art. 218 CTB)',
          enunciado: `Se um medidor de velocidade registrar ${v.veiculo} trafegando à velocidade considerada de ${velConsiderada} km/h em ${v.via}, o enquadramento cabível segundo os Arts. 61 e 218 do CTB será: ${erradoTexto.toLowerCase()}.`,
          gabarito: 'E',
          explicacao: `O limite da via é ${v.maxKmH} km/h (${v.artigo}), logo ${velConsiderada} km/h equivale a excesso de ${excessoFmt}%. ${enquadramento} (${artigo218}).`,
          justC: `INCORRETA. O enquadramento real é ${artigo218} (${gravidade}).`,
          justE: `CORRETA. ${motivoDaFaixa(erradoTexto)} Aqui o excesso foi de ${excessoFmt}%.`,
          conceitoChave: `Cálculo Art. 61 + Art. 218 CTB (${v.maxKmH} km/h)`,
          armadilha: 'Atribuir gravidade de outra faixa do Art. 218 (I, II ou III).',
          estrategia: 'Verifique primeiro o teto da via (80/60/40/30 urbanas; 110/100/90/60 rurais) e depois o percentual excedido.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${v.artigo} e ${artigo218}`,
        })
      );
    }
  }

  return lista;
}
