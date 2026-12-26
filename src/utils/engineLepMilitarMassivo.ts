import type { ConcursoId, Questao } from '../types';
import { BANCAS_PADRAO, criarCE, criarMC } from './questionEngineHelpers';

const URL_LEP = 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm';
const URL_CP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';

const PENAS_EM_ANOS = [3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 30];

/** Frações do art. 83 do CP; 1/4 não existe na lei e serve de distrator. */
const FRACOES = [
  { valor: 1 / 3, nome: 'um terço', maisDe: 'mais de um terço', regra: 'É a fração de quem não é reincidente em crime doloso e tem bons antecedentes (art. 83, I).' },
  { valor: 1 / 2, nome: 'a metade', maisDe: 'mais da metade', regra: 'É a fração do reincidente em crime doloso (art. 83, II).' },
  { valor: 2 / 3, nome: 'dois terços', maisDe: 'mais de dois terços', regra: 'É a fração do crime hediondo ou equiparado, para quem não é reincidente específico (art. 83, V).' },
  { valor: 1 / 4, nome: 'um quarto', maisDe: 'mais de um quarto', regra: 'O art. 83 do Código Penal não prevê essa fração.' },
];

const PERFIS_COM_FRACAO = [
  { desc: 'não reincidente em crime doloso, com bons antecedentes, por crime comum', fracao: 0, artigo: 'Art. 83, I, do CP' },
  { desc: 'reincidente em crime doloso, por crime comum', fracao: 1, artigo: 'Art. 83, II, do CP' },
  { desc: 'não reincidente específico, por crime hediondo sem resultado morte', fracao: 2, artigo: 'Art. 83, V, do CP' },
];

const PERFIS_COM_VEDACAO = [
  { desc: 'Condenado primário por crime hediondo com resultado morte', artigo: 'Art. 112, VI, "a", da LEP' },
  { desc: 'Condenado primário por feminicídio', artigo: 'Art. 112, VI, "d", da LEP' },
  { desc: 'Condenado reincidente em crime hediondo com resultado morte', artigo: 'Art. 112, VIII, da LEP' },
  { desc: 'Condenado por comandar organização criminosa ultraviolenta voltada a crimes hediondos', artigo: 'Art. 112, VI, "b", da LEP' },
];

const PARES_REMICAO: [diasTrabalho: number, horasEstudo: number][] = [
  [18, 36], [24, 36], [27, 72], [30, 36], [36, 72], [42, 36],
  [45, 108], [48, 72], [54, 108], [60, 72], [63, 144], [72, 108],
  [75, 144], [81, 108], [90, 144], [96, 180], [105, 144], [108, 180],
  [120, 144], [126, 216], [135, 180], [150, 216], [162, 252], [180, 288],
];

const bancaDe = (n: number) => BANCAS_PADRAO[n % BANCAS_PADRAO.length];

const comuns = (numero: number, concursoAlvo: ConcursoId[], topicoId: string, topicoNome: string, fonteUrl: string, fonteNome: string) => ({
  concursoAlvo,
  concursoOrigem: 'Cálculos de execução penal',
  cargoOrigem: 'Treino autoral',
  ano: 2026,
  numeroOriginal: numero,
  disciplinaId: 'execucao-penal',
  topicoId,
  topicoNome,
  conceitoChave: '',
  armadilha: '',
  estrategia: '',
  justC: '',
  justE: '',
  dificuldade: 'Médio' as const,
  fonteUrl,
  fonteNome,
});

function livramentoCondicional(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;
  const base = (artigo: string) => ({
    ...comuns(seq, ['policia-penal', 'pcma-investigador', 'pf-agente'], 'livramento-condicional-art83', 'Livramento Condicional (Art. 83 CP e Pacote Anticrime)', artigo.includes('LEP') ? URL_LEP : URL_CP, artigo),
    armadilha: 'Usar no livramento os percentuais da progressão de regime, que estão no art. 112 da LEP.',
    estrategia: 'Primeiro veja se há vedação. Depois escolha a fração: 1/3, metade ou 2/3.',
  });

  PENAS_EM_ANOS.forEach((anos, i) => {
    const total = anos * 12;
    PERFIS_COM_FRACAO.forEach((perfil, j) => {
      const certa = FRACOES[perfil.fracao];
      const erradas = FRACOES.filter((f) => f !== certa);
      const meses = (f: { valor: number }) => Math.round(total * f.valor);
      const explicacao = `${perfil.artigo}: exige-se ${certa.maisDe} da pena. A pena de ${anos} anos tem ${total} meses, e ${certa.nome} corresponde a ${meses(certa)} meses.`;
      const inicio = `Condenado ${perfil.desc}, cumpre pena de ${anos} anos de reclusão.`;
      lista.push(
        criarMC({
          ...base(perfil.artigo),
          id: `lm-lc-mc-${seq++}`,
          banca: bancaDe(i + j),
          enunciado: `${inicio} Para o livramento condicional, a lei exige que ele tenha cumprido mais de:`,
          corretaTexto: `${meses(certa)} meses.`,
          corretaJust: explicacao,
          distratores: erradas.map((f) => ({ texto: `${meses(f)} meses.`, just: `É o resultado de aplicar ${f.nome} da pena. ${f.regra}` })),
          explicacao,
        }),
        criarCE({
          ...base(perfil.artigo),
          id: `lm-lc-ce-c-${seq++}`,
          enunciado: `${inicio} Entre outros requisitos, o livramento condicional exige que ele tenha cumprido mais de ${meses(certa)} meses.`,
          gabarito: 'C',
          explicacao,
        }),
        criarCE({
          ...base(perfil.artigo),
          id: `lm-lc-ce-e-${seq++}`,
          enunciado: `${inicio} Entre outros requisitos, o livramento condicional exige que ele tenha cumprido mais de ${meses(erradas[i % 2])} meses.`,
          gabarito: 'E',
          explicacao: `${explicacao} O item usou ${erradas[i % 2].nome}.`,
        })
      );
    });

    const vedado = PERFIS_COM_VEDACAO[i % PERFIS_COM_VEDACAO.length];
    const explicacao = `${vedado.artigo}: nesse caso, a lei proíbe o livramento condicional. Continua possível a progressão de regime, com percentual maior de pena cumprida.`;
    lista.push(
      criarMC({
        ...base(vedado.artigo),
        id: `lm-lc-mc-${seq++}`,
        banca: bancaDe(i + 3),
        enunciado: `${vedado.desc} pede livramento condicional. O pedido:`,
        corretaTexto: 'deve ser negado, porque a lei veda o benefício.',
        corretaJust: explicacao,
        distratores: [
          { texto: 'pode ser aceito, se cumpridos mais de 2/3 da pena.', just: 'Mais de 2/3 é a regra do crime hediondo sem resultado morte, para quem não é reincidente específico.' },
          { texto: 'pode ser aceito, se cumprida mais da metade da pena.', just: 'Mais da metade é a regra do reincidente em crime doloso comum.' },
          { texto: 'pode ser aceito, se houver bom comportamento carcerário.', just: 'O bom comportamento é requisito geral e não afasta a vedação legal.' },
        ],
        explicacao,
      }),
      criarCE({
        ...base(vedado.artigo),
        id: `lm-lc-ce-c-${seq++}`,
        enunciado: `${vedado.desc} não pode receber livramento condicional, seja qual for o tempo de pena já cumprido.`,
        gabarito: 'C',
        explicacao,
      }),
      criarCE({
        ...base(vedado.artigo),
        id: `lm-lc-ce-e-${seq++}`,
        enunciado: `${vedado.desc} pode receber livramento condicional depois de cumprir mais de 2/3 da pena.`,
        gabarito: 'E',
        explicacao,
      })
    );
  });
  return lista;
}

function remicao(primeiroNumero: number): Questao[] {
  const lista: Questao[] = [];
  let seq = primeiroNumero;
  const base = () => ({
    ...comuns(seq, ['policia-penal', 'pcma-investigador'], 'remicao-trabalho-estudo-126', 'Remição por Trabalho, Estudo e Perda por Falta Grave (Arts. 126–127 LEP)', URL_LEP, 'LEP, arts. 126 e 127'),
    armadilha: 'Aplicar o acréscimo de 1/3 também aos dias remidos pelo trabalho.',
    estrategia: 'Calcule trabalho e estudo em separado. O acréscimo entra só no estudo.',
  });

  PARES_REMICAO.forEach(([dias, horas], i) => {
    const trabalho = dias / 3;
    const estudo = horas / 12;
    for (const concluiu of [false, true]) {
      const acrescimo = concluiu ? estudo / 3 : 0;
      const total = trabalho + estudo + acrescimo;
      const ciclo = concluiu ? ', e concluiu o ensino médio, com certificado, durante a pena' : ', sem concluir nenhuma etapa de ensino';
      const conta =
        `Trabalho: ${dias} ÷ 3 = ${trabalho} dias. Estudo: ${horas} ÷ 12 = ${estudo} dias.` +
        (concluiu ? ` Acréscimo de 1/3 sobre o estudo (art. 126, § 5º): ${acrescimo === 1 ? '1 dia' : `${acrescimo} dias`}.` : '') +
        ` Total: ${total} dias.`;
      const caso = `Em regime fechado, o preso trabalhou ${dias} dias e estudou ${horas} horas, com a distribuição exigida em lei${ciclo}.`;
      // Quem conta um dia a cada 6 horas dobra o estudo e, com ele, o acréscimo de 1/3.
      const erroEstudo = trabalho + 2 * (estudo + acrescimo);
      const distratores = [
        { valor: erroEstudo, just: 'Conta um dia a cada 6 horas de estudo. A lei exige 12 horas.' },
        concluiu
          ? { valor: trabalho + estudo, just: 'Esquece o acréscimo de 1/3 pela conclusão da etapa de ensino.' }
          : { valor: total + estudo / 3, just: 'Soma o acréscimo de 1/3 sem que o preso tenha concluído uma etapa de ensino.' },
        { valor: trabalho, just: 'Conta só o trabalho. Trabalho e estudo podem ser somados (art. 126, § 3º).' },
      ];
      const comPerda = i % 2 === 1;
      lista.push(
        criarMC({
          ...base(),
          id: `lm-rem-mc-${seq++}`,
          banca: bancaDe(i + (concluiu ? 3 : 0)),
          enunciado: `${caso} Quantos dias de pena serão remidos?`,
          corretaTexto: `${total} dias.`,
          corretaJust: conta,
          distratores: distratores.map((d) => ({ texto: `${d.valor} dias.`, just: d.just })),
          explicacao: conta,
        }),
        criarCE({
          ...base(),
          id: `lm-rem-ce-c-${seq++}`,
          enunciado: comPerda
            ? `${caso} Ele tem ${total} dias remidos e, se cometer falta grave, pode perder até um terço deles.`
            : `${caso} Ele tem direito a ${total} dias de remição.`,
          gabarito: 'C',
          explicacao: comPerda ? `${conta} Pelo art. 127 da LEP, a falta grave permite revogar até 1/3 do tempo remido.` : conta,
        }),
        criarCE({
          ...base(),
          id: `lm-rem-ce-e-${seq++}`,
          enunciado: comPerda
            ? `${caso} Ele tem ${total} dias remidos e, se cometer falta grave, perderá todos eles.`
            : `${caso} Ele tem direito a ${erroEstudo} dias de remição.`,
          gabarito: 'E',
          explicacao: comPerda
            ? `O total está certo: ${conta} O erro está na perda: pelo art. 127 da LEP, o juiz pode revogar até 1/3 do tempo remido.`
            : `${conta} O item contou um dia a cada 6 horas de estudo, e a lei exige 12.`,
        })
      );
    }
  });
  return lista;
}

export function gerarQuestoesLepMilitarMassivo(): Questao[] {
  const livramento = livramentoCondicional();
  return [...livramento, ...remicao(livramento.length + 1)];
}
