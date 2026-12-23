import { CATALOGO_LEIS } from '../data/leis/catalogo';
import INDICE from '../data/leis/indice.json';
import { LEIS_POR_AULA, leisDaAula, type RefLei } from '../data/leis/leisPorAula';
import type { IndiceLei, LeiIntegral } from '../data/leis/tipos';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import type { Concurso, UFBrasil } from '../types';
import type { ArtigoLeiSeca } from '../types/autonomy';
import { topicosTeoriaDoEdital } from './editalLinks';
import { aulaDoTopico, topicosDaAula } from './indiceTeoria';
import { artigosCitados } from './leiSecaTexto';

/** Seleções que comentam uma única lei do catálogo. */
const LEI_DO_DIPLOMA: Record<string, string> = {
  'cf88-seguranca': 'cf',
  'codigo-penal': 'cp',
  'codigo-processo-penal': 'cpp',
  'ctb-lei-9503': 'ctb',
  'lep-lei-7210': 'lep',
  'estatuto-guardas-13022': 'guardas-municipais',
  'abuso-autoridade-13869': 'abuso-autoridade',
  'estatuto-militares-6880': 'estatuto-militares',
};

/** Artigos comentados que estão em seleções com mais de uma norma. */
const LEI_DO_ARTIGO: Record<string, string> = {
  'drogas-art33-51': 'drogas',
  'drogas-art28-tema506': 'drogas',
  'lavagem-art1-cripto': 'lavagem',
  'lmp-art24a-14994': 'maria-da-penha',
  'armas-art12-14-16': 'desarmamento',
  'orcrim-art2-3': 'organizacao-criminosa',
  'cpm-art9-crime-militar': 'cpm',
  'cpm-art149-187': 'cpm',
  'cppm-art20-24-ipm': 'cppm',
  'lei14751-art2-natureza': 'policias-militares',
  'lei14751-art3-principios': 'policias-militares',
  'lei12896-art1-3-subordinacao': 'legislacao-estadual-ma',
  'l14751-art2-3-natureza': 'policias-militares',
  'l14751-art5-6-competencias': 'policias-militares',
  'l14751-art12-14-quadros': 'policias-militares',
  'lei13022-art2-3-guarda': 'guardas-municipais',
  'lei13022-art13-controle': 'guardas-municipais',
  'to-lei-14735-org-pc': 'policias-civis',
  'lia-art1-dolo': 'improbidade',
  'lia-art23-prescricao': 'improbidade',
  'lia-art11-taxativo': 'improbidade',
  'lic-art28-modalidades': 'licitacoes',
  'lic-art74-75-direta': 'licitacoes',
  'sus-cf-art196': 'cf',
  'sus-cf-art199': 'cf',
  'sus-8080-art7': 'sus',
  'enf-7498-art15': 'enfermagem',
  // Cada estatuto só vale no próprio estado: fica com a lei dele, e não numa seleção nacional.
  'l13967-art18-dl667': 'policias-militares',
  'ma-6513-hierarquia-agregacao': 'legislacao-estadual-ma',
  'to-2578-estatuto-pmto': 'estatuto-militares-to',
  'pi-3808-estatuto-pmpi': 'estatuto-militares-pi',
  'ce-13407-cdm-pmce': 'codigo-disciplinar-ce',
  'dc-art3-5': 'defesa-civil',
};

/** Seleção sem texto integral que nasce de um artigo de outra seleção. */
const NOME_DA_SELECAO: Record<string, Pick<LeiDoAcervo, 'sigla' | 'nome' | 'norma' | 'resumo'>> = {
  'codigo-disciplinar-ce': {
    sigla: 'CDM-CE', nome: 'Código Disciplinar dos Militares do Ceará', norma: 'Lei CE nº 13.407/2003',
    resumo: 'Pontos de prova do código disciplinar. O texto integral está no site da Assembleia Legislativa do Ceará. O Estatuto dos Militares (Lei nº 13.729/2006) está completo aqui na Lei Seca.',
  },
};

/** Leis de um estado ou município: só aparecem nas carreiras de lá, mesmo quando a aula é comum. */
export const ESTADO_DA_LEI: Record<string, UFBrasil> = {
  'guarda-imperatriz': 'MA', 'legislacao-municipal-itz': 'MA', 'legislacao-estadual-ma': 'MA',
  'estatuto-pc-to': 'TO', 'legislacao-estadual-to': 'TO', 'estatuto-militares-to': 'TO',
  'estatuto-militares-pi': 'PI', 'estatuto-pm-ba': 'BA', 'estatuto-militares-df': 'DF', 'estatuto-militares-ms': 'MS',
  'estatuto-militares-mg': 'MG', 'estatuto-militares-rr': 'RR', 'disciplina-pm-sp': 'SP', 'estatuto-militares-ce': 'CE',
  'codigo-disciplinar-ce': 'CE', 'estatuto-militares-al': 'AL', 'estatuto-militares-go': 'GO', 'estatuto-militares-es': 'ES', 'estatuto-militares-pr': 'PR',
  'lei-organica-imperatriz': 'MA', 'estatuto-servidor-imperatriz': 'MA', 'posturas-imperatriz': 'MA',
};

/** Os guias regionais só listam nomes de leis, sem texto para estudar: não entram na Lei Seca. */
export const DIPLOMAS_COMENTADOS = DIPLOMAS_LEI_SECA.filter((d) => !d.id.startsWith('estatutos-regionais-'));

export interface LeiDoAcervo {
  id: string;
  sigla: string;
  nome: string;
  norma: string;
  /** Presente quando a lei tem o texto integral. */
  integral?: IndiceLei & { fonte: string };
  /** Artigos comentados: grifos, pegadinhas e lacunas. */
  comentados: ArtigoLeiSeca[];
  resumo?: string;
  atualizacao?: string;
  /** Limite do texto publicado: consolidação antiga, transcrição de imagem etc. */
  aviso?: string;
}

const indice = INDICE as Record<string, IndiceLei>;

const leiDoComentado = (diplomaId: string, artigoId: string) =>
  LEI_DO_ARTIGO[artigoId] ?? LEI_DO_DIPLOMA[diplomaId] ?? diplomaId;

/** Leis com texto integral primeiro; depois normas estaduais, municipais e resoluções. */
export const ACERVO_LEIS: LeiDoAcervo[] = (() => {
  const leis = new Map<string, LeiDoAcervo>(
    CATALOGO_LEIS.map(({ fonte, ...lei }) => [
      lei.id,
      { ...lei, integral: { ...indice[lei.id], fonte }, comentados: [] },
    ])
  );
  for (const d of DIPLOMAS_COMENTADOS) {
    for (const artigo of d.artigos) {
      const id = leiDoComentado(d.id, artigo.id);
      const nova: LeiDoAcervo = {
        id, sigla: d.sigla, nome: d.titulo, norma: d.numeroNorma, comentados: [],
        resumo: d.resumoEstrategico, atualizacao: d.ultimaAtualizacao,
      };
      const lei = leis.get(id) ?? { ...nova, ...NOME_DA_SELECAO[id] };
      lei.comentados.push(artigo);
      leis.set(id, lei);
    }
  }
  return [...leis.values()];
})();

const porId = new Map(ACERVO_LEIS.map((lei) => [lei.id, lei]));
export const leiDoAcervo = (id: string | undefined) => (id ? porId.get(id) : undefined);

/** Onde ler um artigo comentado: no texto integral, quando existe, ou na seleção da norma. */
export function refDoComentado(diplomaId: string, artigo: ArtigoLeiSeca): RefLei {
  const id = leiDoComentado(diplomaId, artigo.id);
  const [numero] = porId.get(id)?.integral ? artigosCitados(artigo.numero) : [];
  return numero ? { id, artigo: numero } : { id };
}

export const rotuloRefLei = ({ id, artigo }: RefLei) => {
  const lei = porId.get(id);
  if (!lei) return '';
  return artigo ? `${lei.sigla}, art. ${/^\d$/.test(artigo) ? `${artigo}º` : artigo}` : lei.sigla;
};

/** Leis que as aulas do edital usam, da mais citada nas aulas para a menos citada, e as demais. */
export function separarLeisDoEdital(concurso: Concurso): { doEdital: LeiDoAcervo[]; outras: LeiDoAcervo[] } {
  const citacoes = new Map<string, number>();
  for (const aulas of topicosTeoriaDoEdital(concurso).values()) {
    for (const aula of aulas) {
      for (const id of new Set(leisDaAula(aula).map((r) => r.id))) citacoes.set(id, (citacoes.get(id) ?? 0) + 1);
    }
  }
  const doEdital = ACERVO_LEIS
    .filter((lei) => citacoes.has(lei.id) && (!ESTADO_DA_LEI[lei.id] || ESTADO_DA_LEI[lei.id] === concurso.uf))
    .sort((a, b) => (citacoes.get(b.id) ?? 0) - (citacoes.get(a.id) ?? 0));
  const incluidas = new Set(doEdital);
  return { doEdital, outras: ACERVO_LEIS.filter((lei) => !incluidas.has(lei)) };
}

/** Aulas que explicam a lei e os tópicos de questão que a praticam. */
export function estudoDaLei(leiId: string) {
  const aulas = Object.keys(LEIS_POR_AULA)
    .filter((aula) => leisDaAula(aula).some((r) => r.id === leiId))
    .sort((a, b) => Number(leisDaAula(b)[0].id === leiId) - Number(leisDaAula(a)[0].id === leiId));
  const principais = aulas.filter((aula) => leisDaAula(aula)[0].id === leiId);
  return {
    aulas: aulas.flatMap((aula) => aulaDoTopico(aula) ?? []),
    topicosIds: [...new Set((principais.length ? principais : aulas).flatMap(topicosDaAula))],
  };
}

const textos = new Map<string, Promise<LeiIntegral>>();

/** Baixa o texto de uma lei. O service worker guarda a cópia para uso sem internet. */
export function carregarLei(id: string): Promise<LeiIntegral> {
  const arquivos = import.meta.glob<{ default: LeiIntegral }>(['../data/leis/*.json', '!../data/leis/indice.json']);
  const baixado = textos.get(id);
  if (baixado) return baixado;
  const novo = arquivos[`../data/leis/${id}.json`]().then((m) => m.default);
  textos.set(id, novo);
  // Falha de rede não pode ficar guardada: a próxima tentativa baixa de novo.
  novo.catch(() => textos.delete(id));
  return novo;
}
