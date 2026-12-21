import type { CadernoCompletoOficial } from '../types/autonomy';
import type { Questao } from '../types';
import { CONCURSOS_DATA } from './concursos';
import { QUESTOES_NACIONAIS } from './questoesNacionais';

function clonarQuestaoParaCaderno(
  base: Questao,
  cadernoId: string,
  textoBaseId: string,
  blocoId: string,
  indice: number,
  concursoId: CadernoCompletoOficial['concursoId'],
  formato: 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO'
): CadernoCompletoOficial['questoes'][number] {
  const opcoes =
    formato === 'CERTO_ERRADO' && base.formato !== 'CERTO_ERRADO'
      ? [
          { letra: 'C', texto: 'CERTO' },
          { letra: 'E', texto: 'ERRADO' },
        ]
      : base.alternativas;
  const gabarito =
    formato === 'CERTO_ERRADO' && base.formato !== 'CERTO_ERRADO' ? 'C' : base.gabaritoOficial;

  return {
    ...base,
    id: `${cadernoId}-q${indice + 1}${base.id.match(/-v\d+$/)?.[0] ?? ''}`,
    concursoAlvo: [concursoId],
    formato,
    alternativas: opcoes,
    gabaritoOficial: gabarito,
    numeroOriginal: indice + 1,
    textoBaseId,
    blocoId,
    enunciado:
      formato === 'CERTO_ERRADO' && base.formato !== 'CERTO_ERRADO'
        ? `Julgue o item à luz do tema "${base.topicoNome}": ${base.conceitoChave}`
        : base.enunciado,
    explicacao:
      formato === 'CERTO_ERRADO' && base.formato !== 'CERTO_ERRADO'
        ? `Item CERTO. ${base.explicacao}`
        : base.explicacao,
  };
}

/**
 * Seleciona questões nacionais mais aderentes à categoria de cada carreira e
 * constrói cadernos completos cronometrados (≥ 6 questões com IDs únicos por caderno)
 * para todas as carreiras que ainda não possuíam caderno oficial dedicado.
 */
function selecionarBasesParaCarreira(
  categoria: string | undefined,
  concursoId: string
): Questao[] {
  const porId = new Map(QUESTOES_NACIONAIS.map((q) => [q.id, q]));
  const pick = (ids: string[]) =>
    ids.map((id) => porId.get(id)).filter((q): q is Questao => Boolean(q));

  if (concursoId === 'esa-sargento' || concursoId === 'espcex-cadete') {
    return pick([
      'nac-ffaa-est-01',
      'nac-ffaa-rde-02',
      'nac-ffaa-mat-01',
      'nac-ffaa-fis-01',
      'nac-ffaa-qui-01',
      'nac-ffaa-ing-01',
      'nac-ffaa-geohist-01',
    ]);
  }
  if (concursoId === 'eear-sargento' || concursoId === 'cfn-fuzileiro') {
    return pick([
      'nac-ffaa-est-01',
      'nac-ffaa-mat-01',
      'nac-ffaa-fis-01',
      'nac-ffaa-ing-01',
      'nac-ffaa-rde-02',
      'nac-ffaa-geohist-01',
    ]);
  }
  if (concursoId === 'prf-policial') {
    return pick([
      'nac-prf-ctb-01',
      'nac-prf-geo-02',
      'nac-ffaa-fis-01',
      'nac-ffaa-ing-01',
      'nac-reg-co-01',
      'nac-pm-cpm-02',
    ]);
  }
  if (categoria === 'CBM') {
    return pick([
      'nac-cbm-aph-01',
      'nac-cbm-fogo-02',
      'nac-ffaa-fis-01',
      'nac-ffaa-qui-01',
      'nac-pm-14751-01-v2',
      'nac-pm-cpm-02',
    ]);
  }
  if (categoria === 'POLICIA_PENAL') {
    return pick([
      'nac-pp-lep-01',
      'nac-pp-ec104-02',
      'nac-reg-sul-01',
      'nac-reg-nordeste-01',
      'nac-reg-norte-01',
      'nac-prf-geo-02',
    ]);
  }
  // PM & CFO
  return pick([
    'nac-pm-14751-01-v2',
    'nac-pm-cpm-02',
    'nac-reg-norte-01',
    'nac-reg-nordeste-01',
    'nac-reg-co-01',
    'nac-reg-sudeste-01',
    'nac-reg-sul-01',
  ]);
}

export function completarCadernosNacionais(
  existentes: CadernoCompletoOficial[]
): CadernoCompletoOficial[] {
  const idsExistentes = new Set(existentes.map((c) => c.concursoId));
  const novos: CadernoCompletoOficial[] = [];

  for (const c of CONCURSOS_DATA) {
    if (idsExistentes.has(c.id)) continue;

    const formato: 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO' =
      c.formatoProva === 'Certo / Errado com Penalidade' ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA';
    const cadernoId = `caderno-completo-${c.id}`;
    const textoBaseId = `txt-${c.id}-base`;
    const blocoId = `bloco-${c.id}-1`;
    const bases = selecionarBasesParaCarreira(c.categoria, c.id);

    const questoes = bases.map((q, idx) =>
      clonarQuestaoParaCaderno(q, cadernoId, textoBaseId, blocoId, idx, c.id, formato)
    );

    const ehMilitar = c.categoria === 'FORCAS_ARMADAS' || c.categoria === 'PM' || c.categoria === 'CBM' || c.categoria === 'CFO';

    novos.push({
      id: cadernoId,
      concursoId: c.id,
      titulo: `Caderno Tático ${c.sigla} — ${c.cargo}`,
      subtitulo: `Simulado cronometrado de referência (${c.banca}) com foco nos pilares do edital ${c.uf || 'Nacional'}.`,
      banca: c.banca,
      anoReferencia: c.anoReferencia,
      formato,
      duracaoMinutos: formato === 'CERTO_ERRADO' ? 35 : 45,
      fatorPenalidade: c.regrasPontuacao.fatorPenalizacao,
      notaCortePercentual: 60,
      textosBase: [
        {
          id: textoBaseId,
          titulo: `Orientações e Cenário Integrado — ${c.sigla}`,
          referencia: `Referência ${c.banca} · ${c.uf || 'BR'} · Edital-base`,
          categoria: ehMilitar ? 'CASO_MILITAR' : 'CASO_POLICIAL',
          paragrafos: [
            `Este caderno reúne questões comentadas e inéditas calibradas para a preparação de ${c.nome} (${c.cargo}). Utilize o cronômetro para simular o ritmo real de prova da banca ${c.banca}.`,
            formato === 'CERTO_ERRADO'
              ? 'Atenção à penalidade: neste caderno no formato Certo/Errado, cada resposta incorreta desconta 1 acerto. Em caso de dúvida extrema, deixar em branco pode proteger sua nota líquida.'
              : 'Formato de múltipla escolha sem desconto por erro: analise cada alternativa, elimine os distratores extremos e revise as justificativas ao finalizar.',
          ],
        },
      ],
      blocos: [
        {
          id: blocoId,
          nome: `Bloco Único — Núcleo Estratégico ${c.sigla}`,
          descricao: `Questões essenciais de ${c.sigla} (${questoes.length} itens comentados).`,
          notaMinimaBloco: Math.ceil(questoes.length * 0.5),
          questoesIds: questoes.map((q) => q.id),
        },
      ],
      questoes,
    });
  }

  return [...existentes, ...novos];
}
