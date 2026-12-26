import type { Concurso, ConcursoId, NivelDificuldade, Questao } from '../types';
import { CONCURSOS_DATA } from '../data/concursos';
import { DISCIPLINAS_CANONICAS_MAP } from '../data/disciplinasCanonicas';
import { avisarMudancaLegislativa } from './atualizacaoLegislativa';
import { disciplinasDeTreino } from './editalLinks';
import { aulaDoTopico } from './indiceTeoria';
import { semSublinhado, soSeSublinhado } from './sublinhado';
import { ligadaPeloEdital, carreirasQueCobram, soOndeVale } from './vinculoEdital';

export interface ProvaReal {
  id: string;
  orgao: string;
  cargo: string;
  ano: number;
  uf: string;
  categoria: 'PC' | 'PM' | 'CBM' | 'CFO' | 'PF_PRF' | 'POLICIA_PENAL' | 'TRANSITO' | 'PERICIA' | 'OUTRAS';
  banca: string;
  formato: Questao['formato'];
  letras: number;
  /** Quantas questões da prova estão disponíveis no app. */
  questoes: number;
  /** Maior número de questão disponível no caderno original. */
  ultimaNumerada: number;
  pacote: string;
  fonteUrl: string;
  /** O gabarito definitivo ainda não saiu: respostas podem mudar após os recursos. */
  gabaritoPreliminar?: boolean;
  disciplinas: Record<string, number>;
}

/** Formato compacto gravado em `src/data/provasReais/*.json`. */
export interface PacoteProvas {
  textos: string[];
  questoes: {
    id: string;
    p: string;
    /** 1 quando a questão cobra lei própria de um estado: só vale para as carreiras de lá. */
    le?: 1;
    n: number;
    d: string;
    t?: string;
    a: string;
    e: string;
    b?: number;
    i?: string;
    ia?: string;
    o?: string[];
    g: string;
    x?: string;
    er?: string;
    ar?: string;
    es?: string;
    j?: Record<string, string>;
  }[];
  provas: Record<string, [numero: number, questaoId: string][]>;
  apelidos: Record<string, string>;
}

export interface BancoProvasReais {
  questoes: Questao[];
  provas: Map<string, [numero: number, questaoId: string][]>;
  apelidos: Map<string, string>;
}

const semAcento = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const ehCursoDeFormacao = (prova: Pick<ProvaReal, 'cargo'>) => prova.cargo.startsWith('Curso de Formação');

/** Carreiras do app que correspondem ao cargo da prova. */
export function concursosDaProva(prova: Pick<ProvaReal, 'orgao' | 'cargo' | 'uf' | 'categoria'>): ConcursoId[] {
  const { orgao, uf, categoria } = prova;
  const cargo = semAcento(prova.cargo);
  let ids: string[] = [];
  if (orgao.startsWith('PC-')) {
    ids = /delegado/.test(cargo) ? ['pc-delegado'] : /agente|escrivao|investiga|inspetor/.test(cargo) ? ['pc-agente'] : [];
    if (orgao === 'PC-MA' && /investigador|escrivao/.test(cargo)) ids.push('pcma-investigador');
  }
  else if (orgao === 'Polícia Federal' && !/delegado/.test(cargo)) ids = ['pf-agente'];
  else if (orgao === 'Polícia Rodoviária Federal') ids = ['prf-policial', 'transito-nacional'];
  else if (categoria === 'POLICIA_PENAL') {
    // Prova federal serve à trilha federal; a estadual, ao cargo do estado. No Maranhão, os dois cargos saíram do mesmo edital.
    ids = uf === 'BR' ? ['policia-penal'] : [`pp-${uf.toLowerCase()}`, ...(uf === 'MA' ? ['ma-monitor-ressocializacao'] : [])];
  }
  else if (categoria === 'TRANSITO') ids = ['detran-sutran', 'transito-nacional', 'transito-imperatriz'];
  else if (categoria === 'CFO') {
    ids = [`cfo-${/bombeiro|^cbm/i.test(orgao) ? 'cbm' : 'pm'}${uf.toLowerCase()}`];
  } else if (categoria === 'PM' || categoria === 'CBM') {
    const estado = uf.toLowerCase();
    ids = orgao.includes('/') ? [`pm${estado}-soldado`, `cbm${estado}-soldado`] : [`${categoria.toLowerCase()}${estado}-soldado`];
    if (estado === 'ma' && ids[0] === 'cbmma-soldado') ids = ['cbmma-soldado'];
  }
  return ids.filter((id): id is ConcursoId => CONCURSOS_DATA.some((c) => c.id === id));
}

// Conteúdos que só fazem sentido no estado em que a lei ou o território são cobrados.
const DO_ESTADO: Record<string, (treino: Set<string>, concurso: Concurso) => boolean> = {
  'legislacao-estadual': (_, concurso) => concurso.id.startsWith('pc'),
};
// Disciplinas que os editais do app citam dentro de outras matérias.
const POR_EDITAL: Record<string, RegExp> = {
  criminologia: /criminolog/,
  'lingua-estrangeira': /ingles|estrangeira/,
  'dir-ambiental': /crimes? ambienta|9\.605|direito ambiental/,
  'administracao-geral': /arquivolog|administracao (geral|publica)|etica (no servico|e cidadania|profissional|publica)/,
};
const DISCIPLINA_NO_BANCO: Record<string, string> = {
  'geohistoria-geral': 'geohistoria-militar',
  'geohistoria-estados': 'geohistoria-militar',
};

interface PerfilConcurso {
  concurso: Concurso;
  treino: Set<string>;
  edital: string;
}

let ufPorCarreira: Map<string, string> | undefined;
const ufDaCarreira = () => (ufPorCarreira ??= new Map(CONCURSOS_DATA.map((c) => [c.id, c.uf ?? 'BR'])));

let perfis: PerfilConcurso[] | undefined;
function perfisDosConcursos(): PerfilConcurso[] {
  perfis ??= CONCURSOS_DATA.filter((c) => !ligadaPeloEdital(c.id)).map((concurso) => ({
    concurso,
    treino: new Set(concurso.disciplinas.flatMap((d) => [...disciplinasDeTreino(concurso.id, d)])),
    edital: semAcento(
      concurso.disciplinas
        .flatMap((d) => [d.nome, ...d.topicos.flatMap((t) => [t.nome, ...t.subitens])])
        .join(' | ')
    ),
  }));
  return perfis;
}

function concursosQueCobram(disciplina: string, ufs: Set<string>): ConcursoId[] {
  const regraEstadual = DO_ESTADO[disciplina];
  const regraEdital = POR_EDITAL[disciplina];
  const noBanco = DISCIPLINA_NO_BANCO[disciplina] ?? disciplina;
  return perfisDosConcursos()
    .filter(({ concurso, treino, edital }) => {
      if (regraEstadual) return ufs.has(concurso.uf ?? 'BR') && regraEstadual(treino, concurso);
      return treino.has(noBanco) || Boolean(regraEdital?.test(edital));
    })
    .map(({ concurso }) => concurso.id);
}

const CERTO_ERRADO = [
  { letra: 'C', texto: 'Certo' },
  { letra: 'E', texto: 'Errado' },
];

const nivelDaProva = (prova: ProvaReal): NivelDificuldade =>
  /delegado|oficial|perito|legista|odonto|farmac|analista|cadete/i.test(prova.cargo) || prova.categoria === 'CFO'
    ? 'Difícil'
    : 'Médio';

/** Converte os pacotes compactos no formato usado por todas as telas de estudo. */
export function montarBancoProvasReais(indice: ProvaReal[], pacotes: PacoteProvas[]): BancoProvasReais {
  const porId = new Map(indice.map((p) => [p.id, p]));
  const provas: BancoProvasReais['provas'] = new Map();
  const apelidos = new Map<string, string>();
  const provasDaQuestao = new Map<string, string[]>();
  for (const pacote of pacotes) {
    for (const [provaId, itens] of Object.entries(pacote.provas)) {
      provas.set(provaId, itens);
      for (const [, id] of itens) {
        const lista = provasDaQuestao.get(id);
        if (lista) lista.push(provaId);
        else provasDaQuestao.set(id, [provaId]);
      }
    }
    for (const [antigo, atual] of Object.entries(pacote.apelidos)) apelidos.set(antigo, atual);
  }

  // Milhares de questões compartilham os mesmos alvos: um único array por combinação.
  const alvos = new Map<string, { todos: ConcursoId[]; doCargo: ConcursoId[] }>();
  const alvosDe = (disciplina: string, topicoId: string, ids: string[], leiDoEstado: boolean) => {
    const chave = `${leiDoEstado}|${disciplina}|${topicoId}|${ids.join(',')}`;
    let alvo = alvos.get(chave);
    if (!alvo) {
      const origem = ids.flatMap((id) => porId.get(id) ?? []);
      // O curso de formação vem depois da aprovação: vale como treino da banca, não como prova do cargo.
      const doCargo = [...new Set(origem.filter((p) => !ehCursoDeFormacao(p)).flatMap(concursosDaProva))];
      const ufs = new Set<string>(origem.map((p) => p.uf));
      // O estatuto da Polícia Civil não é matéria da PM nem dos bombeiros do mesmo estado.
      const soDeCivil = origem.every((p) => p.categoria === 'PC');
      const cobram = soOndeVale(topicoId, [...concursosQueCobram(disciplina, ufs), ...carreirasQueCobram(disciplina, topicoId, ufs)]).filter(
        (id) => !leiDoEstado || (ufs.has(ufDaCarreira().get(id) ?? 'BR') && !(soDeCivil && /^(pm|cbm|cfo-)/.test(id)))
      );
      alvo = { todos: [...new Set([...doCargo, ...cobram])], doCargo };
      alvos.set(chave, alvo);
    }
    return alvo;
  };

  const questoes = pacotes.flatMap((pacote) =>
    pacote.questoes.map((q): Questao => {
      const ids = provasDaQuestao.get(q.id) ?? [q.p];
      const prova = porId.get(q.p);
      if (!prova) throw new Error(`Prova ${q.p} fora do índice`);
      const disciplinaId = DISCIPLINA_NO_BANCO[q.d] ?? q.d;
      const disciplinaNome = DISCIPLINAS_CANONICAS_MAP[disciplinaId] ?? disciplinaId;
      const aula = q.t ? aulaDoTopico(q.t) : undefined;
      const topicoId = aula?.topicoId ?? `${disciplinaId}-outros`;
      const alvo = alvosDe(q.d, topicoId, ids, Boolean(q.le));
      const textoBase = q.b === undefined ? undefined : pacote.textos[q.b];
      const questao: Questao = {
        id: q.id,
        tipo: 'REAL',
        // Sem aula ligada, a questão do curso de formação cobra norma interna que não está no edital.
        concursoAlvo: !aula && ehCursoDeFormacao(prova) ? [] : alvo.todos,
        provaDoCargo: alvo.doCargo,
        formato: q.o ? 'MULTIPLA_ESCOLHA' : 'CERTO_ERRADO',
        enunciado: semSublinhado(q.e),
        enunciadoMarcado: soSeSublinhado(q.e),
        textoBase: textoBase && semSublinhado(textoBase),
        textoBaseMarcado: soSeSublinhado(textoBase),
        imagemBaseUrl: q.i,
        imagemBaseAlt: q.ia,
        alternativas: q.o?.map((texto, i) => ({
          letra: String.fromCharCode(65 + i),
          texto: semSublinhado(texto),
          textoMarcado: soSeSublinhado(texto),
        })) ?? CERTO_ERRADO,
        gabaritoOficial: q.g,
        banca: prova.banca,
        concursoOrigem: prova.orgao,
        cargoOrigem: prova.cargo,
        ano: prova.ano,
        numeroOriginal: q.n,
        disciplinaId,
        disciplinaNome,
        topicoId,
        topicoNome: aula?.titulo ?? `${disciplinaNome}: outros temas`,
        assunto: q.a,
        provas: ids,
        explicacao: q.x ?? '',
        justificativaAlternativas: q.j,
        conceitoChave: '',
        padraoCobranca: '',
        padraoErroExplorado: q.er ?? '',
        armadilhaIdentificada: q.ar ?? '',
        estrategiaResolucao: q.es ?? '',
        nivelDificuldade: nivelDaProva(prova),
        statusLegislacao: 'VIGENTE',
        fonteOficialUrl: prova.fonteUrl,
        fonteNome: `${prova.orgao} · ${prova.cargo} · ${prova.ano} · questão ${q.n}${prova.gabaritoPreliminar ? ' · gabarito preliminar' : ''}`,
      };
      questao.notaAdaptacao = avisarMudancaLegislativa(questao);
      return questao;
    })
  );

  return { questoes, provas, apelidos };
}

/** Questões de uma prova na ordem do caderno, com o número e o cargo daquela aplicação. */
export function questoesDaProva(
  prova: ProvaReal,
  itens: [numero: number, questaoId: string][] | undefined,
  questaoPorId: Map<string, Questao>
): Questao[] {
  return (itens ?? []).flatMap(([numero, id]) => {
    const q = questaoPorId.get(id);
    return q
      ? [{ ...q, numeroOriginal: numero, concursoOrigem: prova.orgao, cargoOrigem: prova.cargo, ano: prova.ano }]
      : [];
  });
}

/** Tempo proporcional ao tamanho do caderno disponível. O tempo oficial inclui a discursiva. */
export function minutosSugeridos(prova: Pick<ProvaReal, 'formato' | 'questoes'>): number {
  const porQuestao = prova.formato === 'CERTO_ERRADO' ? 1.5 : 2.5;
  return Math.max(10, Math.round((prova.questoes * porQuestao) / 5) * 5);
}

/** Nas provas de certo ou errado do Cebraspe, cada erro anula um acerto. */
export function penalidadeDaProva(prova: Pick<ProvaReal, 'formato' | 'banca'>): number {
  return prova.formato === 'CERTO_ERRADO' && /cebraspe/i.test(prova.banca) ? 1 : 0;
}

export function tituloDaProva(prova: Pick<ProvaReal, 'orgao' | 'cargo' | 'ano'>): string {
  return `${prova.orgao} ${prova.ano} · ${prova.cargo}`;
}
