import { MEDALHAS_PADRAO } from './gamification';
import { filtrarAreasLocais } from './studentStorage';
import { vinculos } from './versoesQuestoes';
import { sanitizarMetas, METAS_PADRAO } from './goals';
import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';
import {
  sanitizarConcursoId, sanitizarMapaSeguro, sanitizarQuestoesRecortadasImportadas,
  sanitizarEstadoCronogramaImportado, sanitizarHistoricoDiscursivasImportado,
  sanitizarEstadoTAFImportado, sanitizarEditalVerticalizadoImportado,
  sanitizarTentativasImportadas, sanitizarItensRevisaoImportados,
  sanitizarHistoricoXPImportado, sanitizarMedalhasImportadas, sanitizarListaIdsImportada,
} from './urlSecurity';

function exigir(condicao: unknown): asserts condicao {
  if (!condicao) throw new Error('Backup incompleto ou incompatível.');
}

function mapa(valor: unknown): asserts valor is Record<string, unknown> {
  exigir(valor && typeof valor === 'object' && !Array.isArray(valor));
}

function lista<T>(dados: unknown, limpar: (valor: unknown) => T[]) {
  exigir(Array.isArray(dados));
  const resultado = limpar(dados);
  exigir(resultado.length === dados.length);
  return resultado;
}

function validarMapa<T>(dados: unknown, validar: (valor: unknown) => valor is T) {
  mapa(dados);
  const limpo = sanitizarMapaSeguro(dados, validar);
  exigir(Object.keys(limpo).length === Object.keys(dados).length);
  return limpo;
}

const texto = (v: unknown): v is string => typeof v === 'string';
const status = (v: unknown): v is 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO' =>
  texto(v) && ['LIDO', 'PRATICADO', 'REVISADO', 'DOMINADO'].includes(v);

export function prepararBackup(json: string, uid: string) {
  const b: unknown = JSON.parse(json);
  mapa(b);
  exigir(b.versaoBackup === 3 && (b.uid === uid || b.uid === undefined));
  const concursoAtivoId = sanitizarConcursoId(b.concursoAtivoId);
  exigir(concursoAtivoId && typeof b.xpTotal === 'number' && Number.isSafeInteger(b.xpTotal) && b.xpTotal >= 0);
  const lei = b.progressoLeiSeca;
  mapa(lei);
  exigir(typeof lei.acertosLacunasTotal === 'number' && Number.isSafeInteger(lei.acertosLacunasTotal) && lei.acertosLacunasTotal >= 0);
  const metas = b.metasEstudo;
  mapa(metas);
  exigir(Object.keys(METAS_PADRAO).every(k => Number.isFinite(metas[k])));
  mapa(b.estadoCronograma);
  mapa(b.estadoCronograma.config);
  exigir(Number.isFinite(b.estadoCronograma.config.horasPorDia) && Array.isArray(b.estadoCronograma.config.diasSemanaAtivos));
  validarMapa(b.estadoCronograma.blocosConcluidosPorData, (v): v is string[] => Array.isArray(v) && v.every(texto));
  mapa(b.estadoTAF);
  exigir(b.estadoTAF.sexo === 'MASCULINO' || b.estadoTAF.sexo === 'FEMININO');
  const estadoTAF = sanitizarEstadoTAFImportado(b.estadoTAF);
  exigir(Array.isArray(b.estadoTAF.registros) && estadoTAF.registros.length === b.estadoTAF.registros.length);
  mapa(b.editalVerticalizado);
  for (const valor of Object.values(b.editalVerticalizado)) {
    mapa(valor);
    exigir(['teoria', 'leiSeca', 'questoes', 'revisao1', 'revisao2'].every(k => typeof valor[k] === 'boolean'));
  }
  exigir(Array.isArray(b.medalhas) && b.medalhas.length > 0 && b.medalhas.every(m => texto(m?.id)));
  return {
    legado: b.uid === undefined,
    concursoAtivoId,
    xpTotal: b.xpTotal,
    tentativas: lista(b.tentativas, sanitizarTentativasImportadas),
    itensRevisao: vinculos.revisoes(lista(b.itensRevisao, sanitizarItensRevisaoImportados)),
    topicosEstudados: validarMapa(b.topicosEstudados, status),
    questoesFavoritas: vinculos.favoritas(lista(b.questoesFavoritas, sanitizarListaIdsImportada)),
    anotacoesQuestoes: validarMapa(b.anotacoesQuestoes, texto),
    questoesRecortadas: lista(b.questoesRecortadas, sanitizarQuestoesRecortadasImportadas),
    medalhas: sanitizarMedalhasImportadas(b.medalhas, MEDALHAS_PADRAO),
    licoesConcluidas: lista(b.licoesConcluidas, sanitizarListaIdsImportada),
    historicoXP: lista(b.historicoXP, sanitizarHistoricoXPImportado),
    metasEstudo: sanitizarMetas(metas),
    progressoLeiSeca: {
      artigosLidos: lista(lei.artigosLidos, sanitizarListaIdsImportada),
      artigosFavoritos: lista(lei.artigosFavoritos, sanitizarListaIdsImportada),
      notasArtigos: validarMapa(lei.notasArtigos, texto),
      acertosLacunasTotal: lei.acertosLacunasTotal,
    },
    historicoDiscursivas: lista(b.historicoDiscursivas, sanitizarHistoricoDiscursivasImportado),
    estadoCronograma: sanitizarEstadoCronogramaImportado(b.estadoCronograma, CONFIG_CRONOGRAMA_PADRAO),
    estadoTAF,
    editalVerticalizado: sanitizarEditalVerticalizadoImportado(b.editalVerticalizado),
    areasLocais: filtrarAreasLocais(b.areasLocais),
  };
}
