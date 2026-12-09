import { ConcursoId, ItemRevisaoEspacada, Questao, TentativaRegistro } from '../types';
import type { Medalha, RegistroHistoricoXP } from '../types/gamification';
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



const TIPOS_ERRO_VALIDOS = new Set([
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

function dataValida(valor: unknown): valor is string {
  return typeof valor === 'string' && valor.length <= 40 && Number.isFinite(Date.parse(valor));
}

/** Sanitiza tentativas importadas preservando apenas registros estruturalmente válidos. */
export function sanitizarTentativasImportadas(lista: unknown): TentativaRegistro[] {
  if (!Array.isArray(lista)) return [];
  const validas: TentativaRegistro[] = [];

  for (const item of lista.slice(0, 20000)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    const tempo = Number(r.tempoSegundos);
    if (
      typeof r.id !== 'string' ||
      !r.id.trim() ||
      typeof r.questaoId !== 'string' ||
      !r.questaoId.trim() ||
      typeof r.respostaUsuario !== 'string' ||
      typeof r.acertou !== 'boolean' ||
      !Number.isFinite(tempo) ||
      tempo < 0 ||
      tempo > 86400 ||
      !dataValida(r.dataTentativa)
    ) {
      continue;
    }

    validas.push({
      id: r.id.trim().slice(0, 120),
      questaoId: r.questaoId.trim().slice(0, 140),
      respostaUsuario: r.respostaUsuario.trim().toUpperCase().slice(0, 2),
      acertou: r.acertou,
      tempoSegundos: Math.round(tempo),
      confianca:
        r.confianca === 'BAIXA' || r.confianca === 'MEDIA' || r.confianca === 'ALTA'
          ? r.confianca
          : 'MEDIA',
      ...(typeof r.tipoErro === 'string' && TIPOS_ERRO_VALIDOS.has(r.tipoErro)
        ? { tipoErro: r.tipoErro as TentativaRegistro['tipoErro'] }
        : {}),
      dataTentativa: r.dataTentativa,
    });
  }

  return validas;
}

/** Sanitiza itens SM-2 importados e impede fatores/intervalos corrompidos. */
export function sanitizarItensRevisaoImportados(lista: unknown): ItemRevisaoEspacada[] {
  if (!Array.isArray(lista)) return [];
  const validos: ItemRevisaoEspacada[] = [];

  for (const item of lista.slice(0, 10000)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    const intervalo = Number(r.intervaloDias);
    const fator = Number(r.fatorFacilidade);
    const repeticoes = Number(r.repeticoes);
    if (
      typeof r.questaoId !== 'string' ||
      !r.questaoId.trim() ||
      typeof r.topicoId !== 'string' ||
      typeof r.disciplinaId !== 'string' ||
      !Number.isFinite(intervalo) ||
      intervalo < 1 ||
      intervalo > 3650 ||
      !Number.isFinite(fator) ||
      fator < 1.3 ||
      fator > 3 ||
      !Number.isInteger(repeticoes) ||
      repeticoes < 0 ||
      repeticoes > 1000 ||
      !dataValida(r.proximaRevisaoData) ||
      !dataValida(r.ultimaRevisaoData)
    ) {
      continue;
    }

    const sanitizado: ItemRevisaoEspacada = {
      questaoId: r.questaoId.trim().slice(0, 140),
      topicoId: r.topicoId.trim().slice(0, 120),
      disciplinaId: r.disciplinaId.trim().slice(0, 120),
      intervaloDias: Math.round(intervalo),
      fatorFacilidade: Math.round(fator * 100) / 100,
      repeticoes,
      proximaRevisaoData: r.proximaRevisaoData,
      ultimaRevisaoData: r.ultimaRevisaoData,
      historicoAcertos: Array.isArray(r.historicoAcertos)
        ? r.historicoAcertos.filter((v): v is boolean => typeof v === 'boolean').slice(-100)
        : [],
    };

    const intervaloAnterior = Number(r.intervaloAnteriorDias);
    const fatorAnterior = Number(r.fatorFacilidadeAnterior);
    const repeticoesAnteriores = Number(r.repeticoesAnteriores);
    if (Number.isFinite(intervaloAnterior) && intervaloAnterior >= 1 && intervaloAnterior <= 3650) {
      sanitizado.intervaloAnteriorDias = Math.round(intervaloAnterior);
    }
    if (Number.isFinite(fatorAnterior) && fatorAnterior >= 1.3 && fatorAnterior <= 3) {
      sanitizado.fatorFacilidadeAnterior = Math.round(fatorAnterior * 100) / 100;
    }
    if (Number.isInteger(repeticoesAnteriores) && repeticoesAnteriores >= 0 && repeticoesAnteriores <= 1000) {
      sanitizado.repeticoesAnteriores = repeticoesAnteriores;
    }
    validos.push(sanitizado);
  }

  return validos;
}

/** Sanitiza histórico de XP importado, mantendo apenas origens e valores conhecidos. */
export function sanitizarHistoricoXPImportado(lista: unknown): RegistroHistoricoXP[] {
  if (!Array.isArray(lista)) return [];
  const origens = new Set(['QUESTAO', 'LICAO', 'SIMULADO', 'REVISAO', 'MEDALHA', 'DISCURSIVA']);
  const validos: RegistroHistoricoXP[] = [];

  for (const item of lista.slice(0, 5000)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    const xp = Number(r.pontosXP);
    if (
      typeof r.id !== 'string' ||
      !r.id.trim() ||
      typeof r.descricao !== 'string' ||
      !Number.isFinite(xp) ||
      xp < -10000 ||
      xp > 10000 ||
      !dataValida(r.data) ||
      typeof r.origem !== 'string' ||
      !origens.has(r.origem)
    ) {
      continue;
    }

    validos.push({
      id: r.id.trim().slice(0, 120),
      descricao: r.descricao.slice(0, 300),
      pontosXP: Math.round(xp),
      data: r.data,
      origem: r.origem as RegistroHistoricoXP['origem'],
    });
  }

  return validos;
}

/** Mescla medalhas importadas com o catálogo padrão, sem aceitar medalhas ou campos arbitrários. */
export function sanitizarMedalhasImportadas(lista: unknown, medalhasPadrao: Medalha[]): Medalha[] {
  if (!Array.isArray(lista)) return medalhasPadrao;
  const importadas = new Map<string, Record<string, unknown>>();

  for (const item of lista.slice(0, 300)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    if (typeof r.id === 'string' && r.id.trim()) importadas.set(r.id.trim(), r);
  }

  return medalhasPadrao.map((padrao) => {
    const r = importadas.get(padrao.id);
    if (!r) return padrao;
    const desbloqueada = typeof r.desbloqueada === 'boolean' ? r.desbloqueada : padrao.desbloqueada;
    const progresso = Number(r.progressoAtual);
    return {
      ...padrao,
      desbloqueada,
      progressoAtual: Number.isFinite(progresso)
        ? Math.min(padrao.metaProgresso, Math.max(0, Math.round(progresso)))
        : padrao.progressoAtual,
      ...(desbloqueada && dataValida(r.dataDesbloqueio)
        ? { dataDesbloqueio: r.dataDesbloqueio }
        : {}),
    };
  });
}

/** Sanitiza listas simples de IDs importadas. */
export function sanitizarListaIdsImportada(lista: unknown, limite = 5000): string[] {
  if (!Array.isArray(lista)) return [];
  return Array.from(
    new Set(
      lista
        .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        .map((v) => v.trim().slice(0, 180))
    )
  ).slice(0, limite);
}
