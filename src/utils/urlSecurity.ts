import {
  ConcursoId,
  GrauConfiancaUsuario,
  ItemRevisaoEspacada,
  Questao,
  TentativaRegistro,
  TipoErroClassificacao,
} from '../types';
import type { Medalha, RegistroHistoricoXP } from '../types/gamification';
import { CONCURSOS_DATA } from '../data/concursos';
import { exerciciosDoHistorico, marcaTAFCompativel, resolverExercicioTAF } from './tafEngine';
import type {
  ConfiguracaoCronograma,
  EstadoCronograma,
  EstadoTAF,
  MapaEditalVerticalizado,
  ProgressoSubitemEdital,
  RegistroDiscursivaSalva,
  RegistroTesteTAF,
} from '../types/autonomy';

const PROTOCOLOS_SEGUROS = new Set(['http:', 'https:']);
const CHAVES_PROIBIDAS = new Set(['__proto__', 'constructor', 'prototype']);
const CONCURSOS_VALIDOS = new Set<ConcursoId>(CONCURSOS_DATA.map((c) => c.id));

/**
 * Valida e sanitiza URLs externas, permitindo estritamente protocolos http: e https:.
 * Bloqueia esquemas perigosos como javascript:, data:, vbscript:, file:, etc.
 */
export function sanitizarUrlExterna(url: unknown): string | null {
  if (typeof url !== 'string') return null;
  const limpa = url.trim();
  if (!limpa || limpa.length > 2048) return null;

  try {
    const parsed = new URL(limpa);
    if (!PROTOCOLOS_SEGUROS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Copia apenas entradas seguras de um mapa simples (Record<string, V>),
 * descartando chaves que possam causar poluição de protótipo.
 */
export function sanitizarMapaSeguro<V>(
  valor: unknown,
  validarValor: (v: unknown) => v is V
): Record<string, V> {
  const resultado: Record<string, V> = {};
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) {
    return resultado;
  }

  for (const [chave, val] of Object.entries(valor as Record<string, unknown>)) {
    if (CHAVES_PROIBIDAS.has(chave)) continue;
    if (validarValor(val)) {
      resultado[chave] = val;
    }
  }
  return resultado;
}

/**
 * Valida e sanitiza o ID do concurso ativo ao restaurar backups JSON.
 */
export function sanitizarConcursoId(valor: unknown): ConcursoId | null {
  if (typeof valor === 'string' && CONCURSOS_VALIDOS.has(valor as ConcursoId)) {
    return valor as ConcursoId;
  }
  return null;
}

/**
 * Valida e sanitiza questões recortadas importadas de arquivos JSON de backup,
 * garantindo integridade estrutural e neutralizando URLs inseguras.
 */
export function sanitizarQuestoesRecortadasImportadas(lista: unknown): Questao[] {
  if (!Array.isArray(lista)) return [];

  const sanitizadas: Questao[] = [];

  for (const item of lista.slice(0, 500)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const q = item as Record<string, unknown>;

    if (
      typeof q.id !== 'string' ||
      !q.id.trim() ||
      typeof q.enunciado !== 'string' ||
      !q.enunciado.trim() ||
      !Array.isArray(q.alternativas) ||
      q.alternativas.length < 2
    ) {
      continue;
    }

    const alternativas = q.alternativas
      .filter(
        (alt): alt is { letra: string; texto: string } =>
          !!alt &&
          typeof alt === 'object' &&
          typeof (alt as Record<string, unknown>).letra === 'string' &&
          typeof (alt as Record<string, unknown>).texto === 'string'
      )
      .map((alt) => ({
        letra: alt.letra.trim().toUpperCase().slice(0, 1),
        texto: alt.texto.trim().slice(0, 4000),
      }))
      .filter((alt) => alt.letra.length === 1 && alt.texto.length > 0);

    if (alternativas.length < 2) continue;

    const letrasValidas = alternativas.map((a) => a.letra);
    const gabRaw =
      typeof q.gabaritoOficial === 'string'
        ? q.gabaritoOficial.trim().toUpperCase()
        : '';
    if (!letrasValidas.includes(gabRaw) || new Set(letrasValidas).size !== letrasValidas.length) continue;
    const gabaritoOficial = gabRaw;

    const concursoAlvoRaw = Array.isArray(q.concursoAlvo)
      ? q.concursoAlvo.filter(
          (id): id is ConcursoId =>
            typeof id === 'string' && CONCURSOS_VALIDOS.has(id as ConcursoId)
        )
      : [];
    const concursoAlvo: ConcursoId[] =
      concursoAlvoRaw.length > 0
        ? concursoAlvoRaw
        : ['pcma-investigador', 'gmi-imperatriz', 'transito-imperatriz'];

    const urlSegura = sanitizarUrlExterna(q.fonteOficialUrl) || '';

    const justificativaAlternativas =
      q.justificativaAlternativas && typeof q.justificativaAlternativas === 'object'
        ? sanitizarMapaSeguro(
            q.justificativaAlternativas,
            (v): v is string => typeof v === 'string'
          )
        : undefined;

    sanitizadas.push({
      id: q.id.trim().slice(0, 120),
      tipo: q.tipo === 'INEDITA' ? 'INEDITA' : 'ADAPTADA',
      concursoAlvo,
      formato: q.formato === 'CERTO_ERRADO' ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA',
      enunciado: q.enunciado.trim().slice(0, 8000),
      textoBase: typeof q.textoBase === 'string' ? q.textoBase.slice(0, 8000) : undefined,
      alternativas,
      gabaritoOficial,
      banca: typeof q.banca === 'string' ? q.banca.slice(0, 120) : 'Banca Não Informada',
      concursoOrigem:
        typeof q.concursoOrigem === 'string' ? q.concursoOrigem.slice(0, 160) : 'Prova Importada',
      cargoOrigem:
        typeof q.cargoOrigem === 'string' ? q.cargoOrigem.slice(0, 160) : 'Cargo Geral',
      ano:
        typeof q.ano === 'number' && Number.isFinite(q.ano) && q.ano >= 1990 && q.ano <= 2035
          ? Math.trunc(q.ano)
          : new Date().getFullYear(),
      numeroOriginal:
        typeof q.numeroOriginal === 'number' && Number.isFinite(q.numeroOriginal)
          ? Math.max(1, Math.trunc(q.numeroOriginal))
          : sanitizadas.length + 1,
      disciplinaId:
        typeof q.disciplinaId === 'string' && q.disciplinaId.trim()
          ? q.disciplinaId.trim().slice(0, 80)
          : 'geral',
      disciplinaNome:
        typeof q.disciplinaNome === 'string' && q.disciplinaNome.trim()
          ? q.disciplinaNome.trim().slice(0, 120)
          : 'Geral',
      topicoId:
        typeof q.topicoId === 'string' && q.topicoId.trim()
          ? q.topicoId.trim().slice(0, 80)
          : 'geral',
      topicoNome:
        typeof q.topicoNome === 'string' && q.topicoNome.trim()
          ? q.topicoNome.trim().slice(0, 160)
          : 'Geral',
      explicacao:
        typeof q.explicacao === 'string'
          ? q.explicacao.slice(0, 6000)
          : 'Questão importada via backup.',
      justificativaAlternativas,
      conceitoChave:
        typeof q.conceitoChave === 'string' ? q.conceitoChave.slice(0, 500) : 'Conceito-chave',
      padraoCobranca:
        typeof q.padraoCobranca === 'string' ? q.padraoCobranca.slice(0, 500) : '',
      padraoErroExplorado:
        typeof q.padraoErroExplorado === 'string' ? q.padraoErroExplorado.slice(0, 500) : '',
      armadilhaIdentificada:
        typeof q.armadilhaIdentificada === 'string' ? q.armadilhaIdentificada.slice(0, 500) : '',
      estrategiaResolucao:
        typeof q.estrategiaResolucao === 'string' ? q.estrategiaResolucao.slice(0, 500) : '',
      nivelDificuldade:
        q.nivelDificuldade === 'Fácil' ||
        q.nivelDificuldade === 'Médio' ||
        q.nivelDificuldade === 'Difícil'
          ? q.nivelDificuldade
          : 'Médio',
      statusLegislacao:
        q.statusLegislacao === 'ADAPTADA_LEGISLACAO_VIGENTE'
          ? 'ADAPTADA_LEGISLACAO_VIGENTE'
          : 'VIGENTE',
      fonteOficialUrl: urlSegura,
      fonteNome:
        typeof q.fonteNome === 'string' ? q.fonteNome.slice(0, 200) : 'Caderno Importado',
    });
  }

  return sanitizadas;
}

const DATA_ISO_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Sanitiza o estado do cronograma adaptativo importado via backup JSON,
 * protegendo contra poluição de protótipo e valores numéricos fora de faixa.
 */
export function sanitizarEstadoCronogramaImportado(
  raw: unknown,
  padrao: ConfiguracaoCronograma
): EstadoCronograma {
  const obj = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const cfgRaw =
    obj.config && typeof obj.config === 'object' && !Array.isArray(obj.config)
      ? (obj.config as Record<string, unknown>)
      : {};

  const horasNum = Number(cfgRaw.horasPorDia);
  const horasPorDia =
    Number.isFinite(horasNum) ? Math.min(8, Math.max(1, Math.round(horasNum * 2) / 2)) : padrao.horasPorDia;

  const diasRaw = Array.isArray(cfgRaw.diasSemanaAtivos)
    ? Array.from(
        new Set(
          cfgRaw.diasSemanaAtivos
            .map((d) => Number(d))
            .filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
        )
      ).sort((a, b) => a - b)
    : [];
  const diasSemanaAtivos = diasRaw.length > 0 ? diasRaw : padrao.diasSemanaAtivos;

  const dataProvaAlvo =
    typeof cfgRaw.dataProvaAlvo === 'string' && DATA_ISO_REGEX.test(cfgRaw.dataProvaAlvo.trim())
      ? cfgRaw.dataProvaAlvo.trim()
      : '';

  const blocosConcluidosPorData = sanitizarMapaSeguro(
    obj.blocosConcluidosPorData,
    (v): v is string[] => Array.isArray(v) && v.every((item) => typeof item === 'string')
  );

  const hojeRaw = obj.estudadosHoje as { data?: unknown; ids?: unknown } | undefined;
  const estudadosHoje =
    typeof hojeRaw?.data === 'string' && DATA_ISO_REGEX.test(hojeRaw.data)
      ? { data: hojeRaw.data, ids: sanitizarListaIdsImportada(hojeRaw.ids) }
      : undefined;

  return {
    config: {
      horasPorDia,
      diasSemanaAtivos,
      dataProvaAlvo,
      incluirTAF: typeof cfgRaw.incluirTAF === 'boolean' ? cfgRaw.incluirTAF : padrao.incluirTAF,
      incluirDiscursiva:
        typeof cfgRaw.incluirDiscursiva === 'boolean'
          ? cfgRaw.incluirDiscursiva
          : padrao.incluirDiscursiva,
    },
    blocosConcluidosPorData,
    ...(estudadosHoje ? { estudadosHoje } : {}),
  };
}

/**
 * Sanitiza registros salvos de redações e discursivas importados de backup JSON.
 */
export function sanitizarHistoricoDiscursivasImportado(lista: unknown): RegistroDiscursivaSalva[] {
  if (!Array.isArray(lista)) return [];
  const validos: RegistroDiscursivaSalva[] = [];

  for (const item of lista.slice(0, 200)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    const concursoValido = sanitizarConcursoId(r.concursoId);
    if (
      typeof r.id !== 'string' ||
      !r.id.trim() ||
      typeof r.casoId !== 'string' ||
      typeof r.texto !== 'string' ||
      !concursoValido ||
      !r.avaliacaoOffline ||
      typeof r.avaliacaoOffline !== 'object' ||
      Array.isArray(r.avaliacaoOffline)
    ) {
      continue;
    }

    const pesoMaximo = Number.isFinite(Number(r.pesoMaximo))
      ? Math.min(100, Math.max(1, Number(r.pesoMaximo)))
      : 20;
    const notaOffline = Number.isFinite(Number(r.notaOffline))
      ? Math.min(pesoMaximo, Math.max(0, Number(r.notaOffline)))
      : 0;
    const notaFinal = Number.isFinite(Number(r.notaFinal))
      ? Math.min(pesoMaximo, Math.max(0, Number(r.notaFinal)))
      : notaOffline;

    validos.push({
      id: r.id.trim().slice(0, 120),
      casoId: r.casoId.trim().slice(0, 120),
      casoTitulo:
        typeof r.casoTitulo === 'string' && r.casoTitulo.trim()
          ? r.casoTitulo.trim().slice(0, 220)
          : 'Estudo de Caso Discursivo',
      concursoId: concursoValido,
      dataIso: typeof r.dataIso === 'string' ? r.dataIso.slice(0, 40) : new Date().toISOString(),
      texto: r.texto.slice(0, 12000),
      notaOffline,
      notaFinal,
      pesoMaximo,
      contagemLinhas: Math.max(0, Math.trunc(Number(r.contagemLinhas) || 0)),
      avaliacaoOffline: r.avaliacaoOffline as RegistroDiscursivaSalva['avaliacaoOffline'],
      avaliacaoIA:
        r.avaliacaoIA && typeof r.avaliacaoIA === 'object' && !Array.isArray(r.avaliacaoIA)
          ? (r.avaliacaoIA as RegistroDiscursivaSalva['avaliacaoIA'])
          : undefined,
    });
  }

  return validos;
}

/**
 * Sanitiza registros do Módulo TAF importados via backup JSON.
 */
export function sanitizarEstadoTAFImportado(raw: unknown): EstadoTAF {
  const obj = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const sexo = obj.sexo === 'FEMININO' ? 'FEMININO' : 'MASCULINO';
  const registrosRaw = Array.isArray(obj.registros) ? obj.registros : [];
  const registros: RegistroTesteTAF[] = [];

  for (const item of registrosRaw.slice(0, 400)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    const concursoValido = sanitizarConcursoId(r.concursoId);
    const valorNum = r.valor;
    if (
      typeof r.id !== 'string' ||
      !r.id.trim() ||
      !concursoValido ||
      typeof r.exercicioId !== 'string' ||
      !r.exercicioId.trim() ||
      typeof valorNum !== 'number' ||
      !Number.isFinite(valorNum) ||
      valorNum < 0 ||
      valorNum > 100000 ||
      typeof r.dataIso !== 'string' ||
      !DATA_ISO_REGEX.test(r.dataIso.trim())
    ) {
      continue;
    }

    const dataIso = r.dataIso.trim();
    const data = new Date(dataIso);
    if (!Number.isFinite(data.getTime()) || data.toISOString().slice(0, 10) !== dataIso) continue;

    const registro: RegistroTesteTAF = {
      id: r.id.trim().slice(0, 120),
      concursoId: concursoValido,
      exercicioId: r.exercicioId.trim().slice(0, 80),
      valor: valorNum,
      dataIso,
      observacao: typeof r.observacao === 'string' ? r.observacao.trim().slice(0, 240) : undefined,
    };

    // O legado fica no histórico com o valor original, sem inferir o sexo pelo seletor atual.
    if ('sexo' in r || 'modalidade' in r || 'unidade' in r) {
      if (r.sexo !== 'MASCULINO' && r.sexo !== 'FEMININO') continue;
      const sexoDaMarca = r.sexo;
      const ex = exerciciosDoHistorico(concursoValido, registro.exercicioId)
        .map((e) => resolverExercicioTAF(e, sexoDaMarca))
        .find((e) => marcaTAFCompativel({ ...r, valor: valorNum }, e));
      if (!ex) continue;
      registro.sexo = ex.sexo;
      registro.modalidade = ex.modalidade;
      registro.unidade = ex.unidade;
    }
    registros.push(registro);
  }

  return { sexo, registros };
}

/**
 * Sanitiza o mapa de checklist do Edital Verticalizado importado via backup JSON,
 * protegendo contra poluição de protótipo e valores não booleanos.
 */
export function sanitizarEditalVerticalizadoImportado(raw: unknown): MapaEditalVerticalizado {
  const resultado: MapaEditalVerticalizado = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return resultado;
  }

  for (const [chave, valor] of Object.entries(raw as Record<string, unknown>)) {
    if (CHAVES_PROIBIDAS.has(chave) || chave.length > 180) continue;
    if (!valor || typeof valor !== 'object' || Array.isArray(valor)) continue;

    const item = valor as Record<string, unknown>;
    const nota = typeof item.nota === 'string' ? item.nota.slice(0, 1000) : undefined;
    const registro: ProgressoSubitemEdital = {
      teoria: Boolean(item.teoria),
      leiSeca: Boolean(item.leiSeca),
      questoes: Boolean(item.questoes),
      revisao1: Boolean(item.revisao1),
      revisao2: Boolean(item.revisao2),
      ...(nota && nota.trim() ? { nota } : {}),
    };

    if (
      registro.teoria ||
      registro.leiSeca ||
      registro.questoes ||
      registro.revisao1 ||
      registro.revisao2 ||
      registro.nota
    ) {
      resultado[chave] = registro;
    }
  }

  return resultado;
}

const TIPOS_ERRO_VALIDOS = new Set<TipoErroClassificacao>([
  'FALTA_CONHECIMENTO',
  'ESQUECIMENTO',
  'INTERPRETACAO',
  'DESATENCAO',
  'CONFUSAO_CONCEITUAL',
  'ERRO_CALCULO',
  'APLICACAO_INADEQUADA',
  'FALTA_TEMPO',
  'CHUTE',
]);

const CONFIANCAS_VALIDAS = new Set<GrauConfiancaUsuario>(['BAIXA', 'MEDIA', 'ALTA']);

const ORIGENS_XP_VALIDAS = new Set<RegistroHistoricoXP['origem']>([
  'QUESTAO',
  'LICAO',
  'SIMULADO',
  'REVISAO',
  'SM2',
  'MEDALHA',
  'DISCURSIVA',
]);

function ehDataIsoValida(valor: unknown): valor is string {
  if (typeof valor !== 'string' || !valor.trim()) return false;
  const ts = Date.parse(valor);
  return Number.isFinite(ts);
}

/**
 * Sanitiza uma lista de IDs simples (strings únicas, sem protótipo perigoso).
 */
export function sanitizarListaIdsImportada(lista: unknown, maxItens = 10000): string[] {
  if (!Array.isArray(lista)) return [];
  const vistos = new Set<string>();
  const out: string[] = [];
  for (const item of lista) {
    if (typeof item !== 'string') continue;
    const limpo = item.trim().slice(0, 160);
    if (!limpo || CHAVES_PROIBIDAS.has(limpo) || vistos.has(limpo)) continue;
    vistos.add(limpo);
    out.push(limpo);
    if (out.length >= maxItens) break;
  }
  return out;
}

/**
 * Sanitiza tentativas de questões importadas de backups JSON ou sincronização.
 */
export function sanitizarTentativasImportadas(lista: unknown): TentativaRegistro[] {
  if (!Array.isArray(lista)) return [];
  const validas: TentativaRegistro[] = [];

  for (const item of lista.slice(0, 25000)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    if (
      typeof r.id !== 'string' ||
      !r.id.trim() ||
      typeof r.questaoId !== 'string' ||
      !r.questaoId.trim() ||
      typeof r.respostaUsuario !== 'string' ||
      typeof r.acertou !== 'boolean'
    ) {
      continue;
    }

    const tempoNum = Number(r.tempoSegundos);
    if (!Number.isFinite(tempoNum) || tempoNum < 0 || tempoNum > 86400) continue;

    const confianca =
      typeof r.confianca === 'string' && CONFIANCAS_VALIDAS.has(r.confianca as GrauConfiancaUsuario)
        ? (r.confianca as GrauConfiancaUsuario)
        : 'MEDIA';

    const tipoErro =
      typeof r.tipoErro === 'string' && TIPOS_ERRO_VALIDOS.has(r.tipoErro as TipoErroClassificacao)
        ? (r.tipoErro as TipoErroClassificacao)
        : undefined;

    const dataTentativa = ehDataIsoValida(r.dataTentativa)
      ? r.dataTentativa.trim()
      : new Date().toISOString();

    validas.push({
      id: r.id.trim().slice(0, 120),
      questaoId: r.questaoId.trim().slice(0, 120),
      respostaUsuario: r.respostaUsuario.trim().toUpperCase().slice(0, 12),
      acertou: r.acertou,
      tempoSegundos: Math.round(tempoNum),
      confianca,
      ...(tipoErro ? { tipoErro } : {}),
      dataTentativa,
      ...(ehDataIsoValida(r.atualizadoEm) ? { atualizadoEm: r.atualizadoEm.trim() } : {}),
    });
  }

  return validas;
}

/**
 * Sanitiza itens de revisão espaçada (SM-2) impedindo fatores ou datas inválidos.
 */
export function sanitizarItensRevisaoImportados(lista: unknown): ItemRevisaoEspacada[] {
  if (!Array.isArray(lista)) return [];
  const validos: ItemRevisaoEspacada[] = [];

  for (const item of lista.slice(0, 20000)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    if (
      typeof r.questaoId !== 'string' ||
      !r.questaoId.trim() ||
      typeof r.topicoId !== 'string' ||
      typeof r.disciplinaId !== 'string'
    ) {
      continue;
    }

    const intervalo = Number(r.intervaloDias);
    const fator = Number(r.fatorFacilidade);
    const repeticoes = Number(r.repeticoes);

    if (
      !Number.isFinite(intervalo) ||
      intervalo < 0 ||
      intervalo > 3650 ||
      !Number.isFinite(fator) ||
      fator < 1.3 ||
      fator > 5 ||
      !Number.isFinite(repeticoes) ||
      repeticoes < 0 ||
      repeticoes > 1000 ||
      !ehDataIsoValida(r.proximaRevisaoData) ||
      !ehDataIsoValida(r.ultimaRevisaoData)
    ) {
      continue;
    }

    const historicoAcertos = Array.isArray(r.historicoAcertos)
      ? r.historicoAcertos.filter((x): x is boolean => typeof x === 'boolean').slice(-200)
      : [];

    const intervaloAnterior = Number(r.intervaloAnteriorDias);
    const fatorAnterior = Number(r.fatorFacilidadeAnterior);
    const repeticoesAnteriores = Number(r.repeticoesAnteriores);

    validos.push({
      questaoId: r.questaoId.trim().slice(0, 120),
      topicoId: r.topicoId.trim().slice(0, 120),
      disciplinaId: r.disciplinaId.trim().slice(0, 120),
      intervaloDias: Math.round(intervalo),
      fatorFacilidade: Math.round(fator * 100) / 100,
      repeticoes: Math.trunc(repeticoes),
      proximaRevisaoData: r.proximaRevisaoData.trim(),
      ultimaRevisaoData: r.ultimaRevisaoData.trim(),
      historicoAcertos,
      ...(Number.isFinite(intervaloAnterior) && intervaloAnterior >= 0 && intervaloAnterior <= 3650
        ? { intervaloAnteriorDias: Math.round(intervaloAnterior) }
        : {}),
      ...(Number.isFinite(fatorAnterior) && fatorAnterior >= 1.3 && fatorAnterior <= 5
        ? { fatorFacilidadeAnterior: Math.round(fatorAnterior * 100) / 100 }
        : {}),
      ...(Number.isFinite(repeticoesAnteriores) &&
      repeticoesAnteriores >= 0 &&
      repeticoesAnteriores <= 1000
        ? { repeticoesAnteriores: Math.trunc(repeticoesAnteriores) }
        : {}),
      ...(ehDataIsoValida(r.atualizadoEm) ? { atualizadoEm: r.atualizadoEm.trim() } : {}),
    });
  }

  return validos;
}

/**
 * Sanitiza registros de histórico de XP preservando apenas origens válidas e valores finitos.
 */
export function sanitizarHistoricoXPImportado(lista: unknown): RegistroHistoricoXP[] {
  if (!Array.isArray(lista)) return [];
  const validos: RegistroHistoricoXP[] = [];

  for (const item of lista) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    const pontos = Number(r.pontosXP);
    if (
      typeof r.id !== 'string' ||
      !r.id.trim() ||
      typeof r.descricao !== 'string' ||
      !r.descricao.trim() ||
      typeof r.origem !== 'string' ||
      !ORIGENS_XP_VALIDAS.has(r.origem as RegistroHistoricoXP['origem']) ||
      !Number.isFinite(pontos) ||
      pontos < 0 ||
      pontos > 10000 ||
      !ehDataIsoValida(r.data)
    ) {
      continue;
    }

    validos.push({
      id: r.id.trim().slice(0, 120),
      descricao: r.descricao.trim().slice(0, 220),
      pontosXP: Math.round(pontos),
      data: r.data.trim(),
      origem: r.origem as RegistroHistoricoXP['origem'],
    });
  }

  return validos;
}

/**
 * Sanitiza medalhas importadas aceitando somente IDs existentes no catálogo padrão
 * e limitando o progresso à meta máxima da medalha.
 */
export function sanitizarMedalhasImportadas(lista: unknown, padrao: Medalha[]): Medalha[] {
  const mapaImportado = new Map<string, Record<string, unknown>>();
  if (Array.isArray(lista)) {
    for (const item of lista) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
      const r = item as Record<string, unknown>;
      if (typeof r.id === 'string' && r.id.trim()) {
        mapaImportado.set(r.id.trim(), r);
      }
    }
  }

  return padrao.map((base) => {
    const imp = mapaImportado.get(base.id);
    if (!imp) return { ...base };

    const progNum = Number(imp.progressoAtual);
    const progressoAtual = Number.isFinite(progNum)
      ? Math.min(base.metaProgresso, Math.max(0, Math.round(progNum)))
      : base.progressoAtual;
    const desbloqueada = Boolean(imp.desbloqueada) || progressoAtual >= base.metaProgresso;
    const dataDesbloqueio =
      desbloqueada && ehDataIsoValida(imp.dataDesbloqueio)
        ? imp.dataDesbloqueio.trim()
        : undefined;

    return {
      ...base,
      desbloqueada,
      progressoAtual,
      ...(dataDesbloqueio ? { dataDesbloqueio } : {}),
    };
  });
}
