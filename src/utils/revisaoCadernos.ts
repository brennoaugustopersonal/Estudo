import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import type { Questao } from '../types';

const porId = new Map<string, Questao>();
for (const caderno of CADERNOS_COMPLETOS_DATA) {
  const textos = new Map(caderno.textosBase.map(t => [t.id, t.paragrafos.join('\n\n')]));
  for (const questao of caderno.questoes) {
    const textoBase = questao.textoBaseId ? textos.get(questao.textoBaseId) : undefined;
    porId.set(questao.id, textoBase ? { ...questao, textoBase } : questao);
  }
}

export function buscarQuestaoCaderno(id: string) {
  return porId.get(id);
}

export function revisoesDisponiveis<T extends { questaoId: string }>(itens: T[], banco: Map<string, Questao>) {
  return itens.filter(item => banco.has(item.questaoId) || porId.has(item.questaoId));
}
