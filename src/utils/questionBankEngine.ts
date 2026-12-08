import { Questao } from '../types';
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

function normalizarEnunciadoChave(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Consolida os 15 motores estruturados (normativos, jurisprudenciais, linguísticos,
 * operacionais e quantitativos), cobrindo as 10 grandes bancas, 20 disciplinas e 7 carreiras,
 * garantindo 100% de unicidade de ID e de enunciado normalizado em todo o banco offline.
 */
export function gerarBancoQuestoesMassivo(
  idsExistentes: Set<string> = new Set(),
  enunciadosExistentes: Set<string> = new Set()
): Questao[] {
  const brutas: Questao[] = [
    ...gerarQuestoesNormativasEPortugues(),
    ...gerarQuestoesTransitoContran(),
    ...gerarQuestoesLepMilitar(),
    ...gerarQuestoesContabilidadeEstatistica(),
    ...gerarQuestoesRlmMatematica(),
    ...gerarQuestoesTiInformatica(),
    ...gerarQuestoesDireitoCasos(),
    ...gerarQuestoesQuantitativoExtra(),
    ...gerarQuestoesConstAdmMassivo(),
    ...gerarQuestoesPenalProcessoLegEspMassivo(),
    ...gerarQuestoesPortuguesRedacaoMassivo(),
    ...gerarQuestoesTransitoSegurancaMassivo(),
    ...gerarQuestoesLepMilitarMassivo(),
    ...gerarQuestoesExatasTiContabMassivo(),
    ...gerarQuestoesCasuisticaIntegradaMassivo(),
  ];

  const resultado: Questao[] = [];
  const idsVistos = new Set<string>(idsExistentes);
  const enunciadosVistos = new Set<string>(enunciadosExistentes);

  for (const q of brutas) {
    if (idsVistos.has(q.id)) continue;
    const chaveEnunciado = normalizarEnunciadoChave(q.enunciado);
    if (enunciadosVistos.has(chaveEnunciado)) continue;

    idsVistos.add(q.id);
    enunciadosVistos.add(chaveEnunciado);
    resultado.push(q);
  }

  return resultado;
}
