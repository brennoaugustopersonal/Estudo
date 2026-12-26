import type { Questao } from '../types';
import { gerarQuestoesDosNucleos } from '../data/nucleosTreino';
import { gerarQuestoesNormativasEPortugues } from './engineNormativoPortugues';
import { gerarQuestoesTransitoContran } from './engineTransitoContran';
import { gerarQuestoesLepMilitar } from './engineLepMilitar';
import { gerarQuestoesContabilidadeEstatistica } from './engineContabilidadeEstatistica';
import { gerarQuestoesRlmMatematica } from './engineRlmMatematica';
import { gerarQuestoesTiInformatica } from './engineTiInformatica';
import { gerarQuestoesDireitoCasos } from './engineDireitoCasos';
import { gerarQuestoesQuantitativoExtra } from './engineQuantitativoExtra';
import { gerarQuestoesConstAdmMassivo } from './engineDireitoConstAdmMassivo';
import { gerarQuestoesPenalProcessoLegEspMassivo } from './enginePenalProcessoLegEspMassivo';
import { gerarQuestoesPortuguesRedacaoMassivo } from './enginePortuguesRedacaoMassivo';
import { gerarQuestoesTransitoSegurancaMassivo } from './engineTransitoSegurancaMassivo';
import { gerarQuestoesLepMilitarMassivo } from './engineLepMilitarMassivo';
import { gerarQuestoesExatasTiContabMassivo } from './engineExatasTiContabMassivo';
import { gerarQuestoesCasuisticaIntegradaMassivo } from './engineCasuisticaIntegradaMassivo';

/** Questões que só trocam os números: o bastante para treinar o método. */
export const MAXIMO_POR_MOLDE = 4;
/** Questões que um mesmo gerador pode oferecer sobre um tópico. */
export const MAXIMO_POR_GERADOR_NO_TOPICO = 20;

const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

/** Mesmo comando com a mesma resposta é a mesma questão, ainda que as opções erradas mudem. */
export function chaveDaQuestao(q: Questao): string {
  const resposta =
    q.formato === 'MULTIPLA_ESCOLHA' ? q.alternativas?.find((a) => a.letra === q.gabaritoOficial)?.texto : q.gabaritoOficial;
  return normalizar(`${q.textoBase ?? ''} ${q.enunciado} | ${resposta ?? ''}`);
}

/** Igual para questões que mudam apenas nomes entre aspas ou números. */
export function moldeDaQuestao(q: Questao): string {
  const texto = normalizar(q.enunciado).replace(/\d+(?:[.,]\d+)*/g, '#');
  return `${q.topicoId}|${q.formato}|${q.formato === 'CERTO_ERRADO' ? q.gabaritoOficial : ''}|${texto}`;
}

export interface BancoTreino {
  questoes: Questao[];
  /** IDs de questões repetidas, retiradas do banco, e a questão equivalente que ficou. */
  repetidas: Map<string, string>;
}

/** Junta os geradores de treino e mantém uma só questão de cada conteúdo. */
export function gerarBancoTreino(curadas: Questao[] = []): BancoTreino {
  const geradas = [
    gerarQuestoesDosNucleos(),
    gerarQuestoesNormativasEPortugues(),
    gerarQuestoesTransitoContran(),
    gerarQuestoesLepMilitar(),
    gerarQuestoesContabilidadeEstatistica(),
    gerarQuestoesRlmMatematica(),
    gerarQuestoesTiInformatica(),
    gerarQuestoesDireitoCasos(),
    gerarQuestoesQuantitativoExtra(),
    gerarQuestoesConstAdmMassivo(),
    gerarQuestoesPenalProcessoLegEspMassivo(),
    gerarQuestoesPortuguesRedacaoMassivo(),
    gerarQuestoesTransitoSegurancaMassivo(),
    gerarQuestoesLepMilitarMassivo(),
    gerarQuestoesExatasTiContabMassivo(),
    gerarQuestoesCasuisticaIntegradaMassivo(),
  ].flat();

  const ids = new Map(curadas.map((q) => [q.id, q]));
  const porChave = new Map(curadas.map((q) => [chaveDaQuestao(q), q.id]));
  const repetidas = new Map<string, string>();
  for (const q of geradas) {
    if (ids.has(q.id)) continue;
    ids.set(q.id, q);
    const chave = chaveDaQuestao(q);
    const igual = porChave.get(chave);
    if (igual) repetidas.set(q.id, igual);
    else porChave.set(chave, q.id);
  }

  const semExcessoDeMolde = limitar(
    geradas.filter((q) => ids.get(q.id) === q && !repetidas.has(q.id)),
    moldeDaQuestao,
    MAXIMO_POR_MOLDE,
    repetidas
  );
  const questoes = limitar(
    semExcessoDeMolde,
    (q) => `${q.id.replace(/\d+/g, '')}|${q.topicoId}`,
    MAXIMO_POR_GERADOR_NO_TOPICO,
    repetidas
  );
  for (const [id, destino] of repetidas) {
    let atual = destino;
    while (repetidas.has(atual)) atual = repetidas.get(atual)!;
    repetidas.set(id, atual);
  }
  return { questoes, repetidas };
}

function sorteioFixo(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Mantém até `maximo` questões por grupo e anota as demais como repetidas. */
function limitar(
  questoes: Questao[],
  grupoDe: (q: Questao) => string,
  maximo: number,
  repetidas: Map<string, string>
): Questao[] {
  const grupos = new Map<string, Questao[]>();
  for (const q of questoes) {
    const chave = grupoDe(q);
    const grupo = grupos.get(chave);
    if (grupo) grupo.push(q);
    else grupos.set(chave, [q]);
  }
  for (const grupo of grupos.values()) {
    if (grupo.length <= maximo) continue;
    // Sorteio fixo por ID: escolher em intervalos regulares repetiria a mesma variação do gerador.
    const sorteadas = [...grupo].sort((a, b) => sorteioFixo(a.id) - sorteioFixo(b.id));
    sorteadas.slice(maximo).forEach((q, i) => repetidas.set(q.id, sorteadas[i % maximo].id));
  }
  return questoes.filter((q) => !repetidas.has(q.id));
}
