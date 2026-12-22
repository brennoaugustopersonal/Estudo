import type { Concurso } from '../types';
import type { CampoChecklistEdital, MapaEditalVerticalizado } from '../types/autonomy';
import { idArtigo } from './artigosLidos';
import { gerarChaveSubitemEdital, resolverLinksTopicoEdital, SUBITEM_PADRAO } from './editalLinks';
import { topicosDaAula } from './indiceTeoria';

export type NivelTopico = 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO';

/** Marca de aula concluída em `topicosEstudados`, separada do nível obtido nas questões. */
export const idAulaLida = (aulaId: string) => `aula:${aulaId}`;

export const aulaFoiLida = (aulaId: string, topicosEstudados: Record<string, unknown>) =>
  topicosDaAula(aulaId).some((id) => Object.hasOwn(topicosEstudados, idAulaLida(id)));

export const MINIMO_PARA_PRATICADO = 5;

/** Nível de um tema pelas respostas, da mais antiga à mais nova: um acerto isolado não é domínio. */
export function nivelPorDesempenho(respostas: boolean[]): 'PRATICADO' | 'DOMINADO' | undefined {
  if (respostas.length < MINIMO_PARA_PRATICADO) return undefined;
  const ultimas = respostas.slice(-10);
  return ultimas.filter(Boolean).length / ultimas.length >= 0.8 ? 'DOMINADO' : 'PRATICADO';
}

const ORDEM: (NivelTopico | undefined)[] = [undefined, 'LIDO', 'PRATICADO', 'REVISADO', 'DOMINADO'];

export interface ProgressoDoEdital {
  /** Checklist do aluno somado ao que ele já estudou no app. */
  mapa: MapaEditalVerticalizado;
  /** Campos marcados pelo estudo, por tópico: não dependem de clique. */
  automaticos: Record<string, CampoChecklistEdital[]>;
  niveis: Record<string, NivelTopico>;
}

/** Aula concluída, questões resolvidas e artigos lidos marcam sozinhos o edital da carreira. */
export function progressoDoEdital(
  concurso: Concurso,
  manual: MapaEditalVerticalizado,
  topicosEstudados: Record<string, NivelTopico>,
  artigosLidos: string[]
): ProgressoDoEdital {
  const lidos = new Set(artigosLidos);
  const mapa = { ...manual };
  const automaticos: ProgressoDoEdital['automaticos'] = {};
  const niveis: ProgressoDoEdital['niveis'] = {};

  for (const disciplina of concurso.disciplinas) {
    for (const topico of disciplina.topicos) {
      const { teoriaTopicoId: aula, leis } = resolverLinksTopicoEdital(concurso.id, disciplina.id, topico);
      const treino = (aula ? topicosDaAula(aula) : [])
        .map((id) => topicosEstudados[id])
        .filter((nivel) => nivel && nivel !== 'LIDO');
      const artigos = leis.flatMap(({ id, artigo }) => (artigo ? [idArtigo(id, artigo)] : []));

      const campos: CampoChecklistEdital[] = [];
      if (aula && aulaFoiLida(aula, topicosEstudados)) campos.push('teoria');
      if (treino.length) campos.push('questoes');
      if (artigos.length && artigos.every((id) => lidos.has(id))) campos.push('leiSeca');
      if (campos.length) automaticos[topico.id] = campos;

      const itens = topico.subitens.map((_, i) => {
        const chave = gerarChaveSubitemEdital(concurso.id, topico.id, i);
        if (campos.length) {
          mapa[chave] = { ...SUBITEM_PADRAO, ...manual[chave], ...Object.fromEntries(campos.map((c) => [c, true])) };
        }
        return mapa[chave] ?? SUBITEM_PADRAO;
      });
      const todos = (campo: CampoChecklistEdital) => itens.length > 0 && itens.every((item) => item[campo]);
      const nivel: NivelTopico | undefined =
        treino.length && treino.every((n) => n === 'DOMINADO') ? 'DOMINADO'
        : todos('revisao1') && todos('revisao2') ? 'REVISADO'
        : todos('questoes') ? 'PRATICADO'
        : todos('teoria') ? 'LIDO'
        : undefined;
      const marcado = topicosEstudados[topico.id];
      const maior = ORDEM.indexOf(marcado) > ORDEM.indexOf(nivel) ? marcado : nivel;
      if (maior) niveis[topico.id] = maior;
    }
  }
  return { mapa, automaticos, niveis };
}
