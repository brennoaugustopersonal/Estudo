import { ConcursoId, Questao } from '../types';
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
const CONCURSOS_VALIDOS = new Set<ConcursoId>([
  'pcma-investigador',
  'gmi-imperatriz',
  'transito-imperatriz',
  'transito-nacional',
  'pmma-soldado',
  'policia-penal',
  'pf-agente',
]);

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
        ? q.gabaritoOficial.trim().toUpperCase().slice(0, 1)
        : '';
    const gabaritoOficial = letrasValidas.includes(gabRaw) ? gabRaw : letrasValidas[0];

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
      tipo: q.tipo === 'REAL' || q.tipo === 'ADAPTADA' || q.tipo === 'INEDITA' ? q.tipo : 'REAL',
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
    Number.isFinite(horasNum) ? Math.min(8, Math.max(1, Math.round(horasNum))) : padrao.horasPorDia;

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
    const valorNum = Number(r.valor);
    if (
      typeof r.id !== 'string' ||
      !r.id.trim() ||
      !concursoValido ||
      typeof r.exercicioId !== 'string' ||
      !r.exercicioId.trim() ||
      !Number.isFinite(valorNum) ||
      valorNum < 0 ||
      valorNum > 100000
    ) {
      continue;
    }

    registros.push({
      id: r.id.trim().slice(0, 120),
      concursoId: concursoValido,
      exercicioId: r.exercicioId.trim().slice(0, 80),
      valor: Math.round(valorNum * 100) / 100,
      dataIso:
        typeof r.dataIso === 'string' && DATA_ISO_REGEX.test(r.dataIso.trim())
          ? r.dataIso.trim()
          : new Date().toISOString().split('T')[0],
      observacao: typeof r.observacao === 'string' ? r.observacao.trim().slice(0, 240) : undefined,
    });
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


