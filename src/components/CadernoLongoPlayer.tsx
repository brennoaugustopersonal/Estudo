import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { CadernoCompletoOficial } from '../types/autonomy';
import {
  calcularResultadoSimulado,
  calcularDesempenhoPorDisciplina,
  ResultadoSimuladoCalculado,
} from '../utils/scoring';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import {
  BookOpenText,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Flag,
  Highlighter,
  Strikethrough,
  ChevronDown,
  ChevronUp,
  Award,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';

interface CadernoLongoPlayerProps {
  cadernoInicialId?: string | null;
}

export const CadernoLongoPlayer: React.FC<CadernoLongoPlayerProps> = ({ cadernoInicialId }) => {
  const { concursoAtivo, registrarTentativa, registrarSimuladoConcluido } = useApp();

  const cadernosOrdenados = useMemo(() => {
    return [...CADERNOS_COMPLETOS_DATA].sort((a, b) => {
      const aAtivo = a.concursoId === concursoAtivo.id ? 0 : 1;
      const bAtivo = b.concursoId === concursoAtivo.id ? 0 : 1;
      return aAtivo - bAtivo;
    });
  }, [concursoAtivo.id]);

  const [cadernoAtivo, setCadernoAtivo] = useState<CadernoCompletoOficial | null>(null);
  const [buscaCaderno, setBuscaCaderno] = useState('');
  const [mostrarTodosCadernos, setMostrarTodosCadernos] = useState(false);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [riscadas, setRiscadas] = useState<Record<string, string[]>>({});
  const [marcadasRevisao, setMarcadasRevisao] = useState<string[]>([]);
  const [paragrafosGrifados, setParagrafosGrifados] = useState<Record<string, boolean>>({});
  const [tempoRestanteSeg, setTempoRestanteSeg] = useState(2400);
  const [finalizado, setFinalizado] = useState(false);
  const [resultado, setResultado] = useState<ResultadoSimuladoCalculado | null>(null);
  const [textoMobileAberto, setTextoMobileAberto] = useState(true);

  const iniciarCaderno = (caderno: CadernoCompletoOficial) => {
    setCadernoAtivo(caderno);
    setIndiceAtual(0);
    setRespostas({});
    setRiscadas({});
    setMarcadasRevisao([]);
    setParagrafosGrifados({});
    setTempoRestanteSeg(caderno.duracaoMinutos * 60);
    setFinalizado(false);
    setResultado(null);
    setTextoMobileAberto(true);
  };

  useEffect(() => {
    if (!cadernoInicialId || cadernoInicialId === '__CATALOGO__') return;
    const encontrado = CADERNOS_COMPLETOS_DATA.find((c) => c.id === cadernoInicialId);
    if (encontrado) {
      iniciarCaderno(encontrado);
    }
  }, [cadernoInicialId]);

  useEffect(() => {
    if (!cadernoAtivo || finalizado) return;
    const timer = setInterval(() => {
      setTempoRestanteSeg((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cadernoAtivo, finalizado]);

  const finalizarCaderno = () => {
    if (!cadernoAtivo) return;
    const itens = cadernoAtivo.questoes.map((q) => ({
      questaoId: q.id,
      respostaUsuario: respostas[q.id] || '',
      gabaritoOficial: q.gabaritoOficial,
      foiAnulada: q.foiAnulada,
      peso: 1,
    }));

    const corte = Math.ceil((cadernoAtivo.questoes.length * cadernoAtivo.notaCortePercentual) / 100);
    const res = calcularResultadoSimulado(itens, {
      temPenalizacaoErro: cadernoAtivo.fatorPenalidade > 0,
      fatorPenalizacao: cadernoAtivo.fatorPenalidade,
      notaMinimaAprovacao: corte,
      pontuacaoMaxima: cadernoAtivo.questoes.length,
    });

    setResultado(res);
    setFinalizado(true);

    const gasto = Math.max(1, cadernoAtivo.duracaoMinutos * 60 - tempoRestanteSeg);
    cadernoAtivo.questoes.forEach((q) => {
      const r = respostas[q.id];
      if (r) {
        registrarTentativa(
          q,
          r,
          Math.max(5, Math.round(gasto / Math.max(1, cadernoAtivo.questoes.length))),
          'MEDIA'
        );
      }
    });

    registrarSimuladoConcluido({
      aprovado: res.aprovado,
      titulo: cadernoAtivo.titulo,
      pontosLiquidos: res.pontosLiquidos,
    });
  };

  // Tela de Catálogo dos 7 Cadernos Completos com Textos Longos
  if (!cadernoAtivo) {
    return (
      <div className="space-y-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wider block">
              Modo Leitura Split-Screen (Texto Fixo à Esquerda + Questões à Direita)
            </span>
            <h2 className="text-base font-bold text-slate-900 mt-0.5">
              Cadernos Completos com Textos Longos de Prova ({cadernosOrdenados.length} Carreiras)
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Treine resistência de leitura com textos editoriais longos e casos policiais/viários integrados no padrão oficial de cada banca.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-slate-600 shrink-0">
            {cadernosOrdenados.length} cadernos oficiais prontos
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <input
            type="search"
            value={buscaCaderno}
            onChange={(e) => {
              setBuscaCaderno(e.target.value);
              setMostrarTodosCadernos(false);
            }}
            placeholder="Buscar caderno por sigla, estado ou banca (ex: PMESP, ESA, PRF, Bahia)..."
            aria-label="Buscar caderno completo"
            className="w-full sm:max-w-md px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
          />
          {buscaCaderno && (
            <button
              type="button"
              onClick={() => setBuscaCaderno('')}
              className="text-xs font-semibold text-orange-600 hover:underline self-start sm:self-auto cursor-pointer"
            >
              Limpar busca
            </button>
          )}
        </div>

        {(() => {
          const termo = buscaCaderno
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
          const filtradosCad = termo
            ? cadernosOrdenados.filter((cad) =>
                `${cad.titulo} ${cad.subtitulo} ${cad.banca} ${cad.concursoId}`
                  .normalize('NFD')
                  .replace(/[\u0300-\u036f]/g, '')
                  .toLowerCase()
                  .includes(termo)
              )
            : cadernosOrdenados;
          const visiveisCad = mostrarTodosCadernos || termo ? filtradosCad : filtradosCad.slice(0, 12);

          return (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visiveisCad.map((cad) => {
                  const ehDaCarreira = cad.concursoId === concursoAtivo.id;
                  return (
                    <div
                      key={cad.id}
                      className={`bg-white border rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                        ehDaCarreira ? 'border-indigo-400 ring-1 ring-indigo-100' : 'border-slate-200'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="font-mono font-bold text-slate-700">
                            {cad.banca} · {cad.formato === 'CERTO_ERRADO' ? 'C/E' : 'Múltipla Escolha'}
                          </span>
                          {ehDaCarreira && (
                            <span className="font-bold text-indigo-700">● Recomendado ({concursoAtivo.sigla})</span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 leading-snug">{cad.titulo}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{cad.subtitulo}</p>

                        <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-slate-600 font-mono tabular-nums">
                          <div className="bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                            <span className="text-slate-400 block text-[10px] font-sans">Textos-Base</span>
                            <strong className="text-slate-900">
                              {cad.textosBase.length === 1 ? '1 longo' : `${cad.textosBase.length} longos`}
                            </strong>
                          </div>
                          <div className="bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                            <span className="text-slate-400 block text-[10px] font-sans">Questões</span>
                            <strong className="text-slate-900">{cad.questoes.length} itens</strong>
                          </div>
                          <div className="bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                            <span className="text-slate-400 block text-[10px] font-sans">Penalidade</span>
                            <strong className="text-slate-900">
                              {cad.fatorPenalidade > 0 ? '1:1 CESPE' : 'Sem desconto'}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => iniciarCaderno(cad)}
                        className="w-full px-4 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <BookOpenText className="w-3.5 h-3.5" />
                        <span>Abrir Caderno em Tela Dividida</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {!termo && !mostrarTodosCadernos && filtradosCad.length > 12 && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setMostrarTodosCadernos(true)}
                    className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    Mostrar todos os {filtradosCad.length} cadernos disponíveis
                  </button>
                </div>
              )}
            </>
          );
        })()}
      </div>
    );
  }

  // Tela de Boletim por Bloco & Revisão Comentada
  if (finalizado && resultado) {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-semibold text-slate-500 block">{cadernoAtivo.banca}</span>
              <h2 className="text-lg font-bold text-slate-900">{cadernoAtivo.titulo}</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => iniciarCaderno(cadernoAtivo)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Refazer Caderno
              </button>
              <button
                type="button"
                onClick={() => setCadernoAtivo(null)}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Escolher Outro Caderno
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block">Nota Líquida</span>
              <strong className="text-2xl font-mono font-bold tabular-nums text-slate-900">
                {resultado.pontosLiquidos.toFixed(1)} / {cadernoAtivo.questoes.length}
              </strong>
            </div>
            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200">
              <span className="text-emerald-700 block">Acertos</span>
              <strong className="text-2xl font-mono font-bold tabular-nums text-emerald-900">
                {resultado.totalAcertos}
              </strong>
            </div>
            <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200">
              <span className="text-rose-700 block">Erros</span>
              <strong className="text-2xl font-mono font-bold tabular-nums text-rose-900">
                {resultado.totalErros}
              </strong>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block">Status no Corte</span>
              <strong
                className={`text-sm font-bold inline-flex items-center gap-1 mt-1 ${
                  resultado.aprovado ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                <Award className="w-4 h-4" />
                {resultado.aprovado ? 'APROVADO' : 'ABAIXO DO CORTE'}
              </strong>
            </div>
          </div>

          {/* Desempenho por Bloco (ex.: PF Blocos I, II e III) */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Desempenho por Bloco da Prova
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {cadernoAtivo.blocos.map((bloco) => {
                const qsBloco = cadernoAtivo.questoes.filter((q) => bloco.questoesIds.includes(q.id));
                let acertosB = 0;
                let errosB = 0;
                qsBloco.forEach((q) => {
                  const r = respostas[q.id];
                  if (!r) return;
                  if (r.toUpperCase() === q.gabaritoOficial.toUpperCase()) acertosB += 1;
                  else errosB += 1;
                });
                const liqB = Math.max(0, acertosB - errosB * cadernoAtivo.fatorPenalidade);
                const atingiuMin = bloco.notaMinimaBloco ? liqB >= bloco.notaMinimaBloco : true;

                return (
                  <div key={bloco.id} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
                    <strong className="text-slate-900 block">{bloco.nome}</strong>
                    <span className="text-[11px] text-slate-500 block">{bloco.descricao}</span>
                    <div className="flex items-center justify-between pt-1.5 font-mono tabular-nums">
                      <span className="font-bold text-slate-900">
                        {liqB.toFixed(1)}/{qsBloco.length} pts
                      </span>
                      <span className={atingiuMin ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                        {atingiuMin ? '● OK' : `■ Mín. ${bloco.notaMinimaBloco}`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desempenho por Disciplina */}
          {(() => {
            const porDisciplina = calcularDesempenhoPorDisciplina(
              cadernoAtivo.questoes.map((q) => ({
                disciplinaId: q.disciplinaId,
                disciplinaNome: q.disciplinaNome,
                respostaUsuario: respostas[q.id] || '',
                gabaritoOficial: q.gabaritoOficial,
                foiAnulada: q.foiAnulada,
              })),
              cadernoAtivo.fatorPenalidade
            );
            if (porDisciplina.length === 0) return null;
            return (
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Desempenho por Disciplina
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                  {porDisciplina.map((disc) => (
                    <div
                      key={disc.disciplinaId}
                      className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <strong className="text-slate-900 block truncate">{disc.disciplinaNome}</strong>
                        <span className="text-[11px] text-slate-500 font-mono">
                          {disc.acertos}✓ · {disc.erros}✗ · {disc.emBranco} br. ({disc.totalQuestoes} q.)
                        </span>
                      </div>
                      <span
                        className={`font-mono font-bold tabular-nums shrink-0 ${
                          disc.percentual >= 70
                            ? 'text-emerald-700'
                            : disc.percentual >= 50
                            ? 'text-amber-700'
                            : 'text-rose-700'
                        }`}
                      >
                        {disc.percentual}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Revisão Comentada das Questões */}
        <div className="space-y-3">
          {cadernoAtivo.questoes.map((q, idx) => {
            const resp = respostas[q.id];
            const acertou = resp && resp.toUpperCase() === q.gabaritoOficial.toUpperCase();
            const urlSegura = sanitizarUrlExterna(q.fonteOficialUrl);
            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-bold text-slate-900">
                    Item {idx + 1} · {q.disciplinaNome} ({q.topicoNome})
                  </span>
                  <span
                    className={`font-bold inline-flex items-center gap-1 ${
                      !resp ? 'text-slate-500' : acertou ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {!resp ? (
                      'Em Branco'
                    ) : acertou ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Acertou ({resp})
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" /> Sua: {resp} · Gabarito: {q.gabaritoOficial}
                      </>
                    )}
                  </span>
                </div>
                <p className="text-slate-800 whitespace-pre-line leading-relaxed">{q.enunciado}</p>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 leading-relaxed whitespace-pre-line">
                  <strong className="text-slate-900">Comentário Oficial: </strong>
                  {q.explicacao}
                </div>
                {q.armadilhaIdentificada && (
                  <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-lg text-[11px] text-amber-950">
                    <strong className="text-amber-900">Pegadinha da Banca: </strong>
                    {q.armadilhaIdentificada}
                  </div>
                )}
                {q.estrategiaResolucao && (
                  <div className="p-2.5 bg-indigo-50/60 border border-indigo-200 rounded-lg text-[11px] text-indigo-950">
                    <strong className="text-indigo-900">Estratégia Rápida: </strong>
                    {q.estrategiaResolucao}
                  </div>
                )}
                {urlSegura && (
                  <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
                    <span className="truncate">{q.fonteNome}</span>
                    <a
                      href={urlSegura}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:underline shrink-0"
                    >
                      <span>Fonte Oficial</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Sala Split-Screen Ativa
  const questao = cadernoAtivo.questoes[indiceAtual];
  const textoVinculado =
    cadernoAtivo.textosBase.find((t) => t.id === questao.textoBaseId) || cadernoAtivo.textosBase[0];
  const blocoVinculado = cadernoAtivo.blocos.find((b) => b.id === questao.blocoId);

  const min = Math.floor(tempoRestanteSeg / 60);
  const seg = tempoRestanteSeg % 60;
  const totalResp = Object.keys(respostas).length;

  const alternarParagrafoGrifado = (chave: string) => {
    setParagrafosGrifados((prev) => ({ ...prev, [chave]: !prev[chave] }));
  };

  const alternarRiscar = (qId: string, letra: string) => {
    setRiscadas((prev) => {
      const atual = prev[qId] || [];
      return {
        ...prev,
        [qId]: atual.includes(letra) ? atual.filter((l) => l !== letra) : [...atual, letra],
      };
    });
  };

  return (
    <div className="space-y-4">
      {/* Barra Superior Compacta da Sala Split-Screen */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCadernoAtivo(null)}
            className="text-slate-500 hover:text-slate-900 font-semibold cursor-pointer"
          >
            ← Cadernos
          </button>
          <span className="text-slate-300">|</span>
          <strong className="text-slate-900">{cadernoAtivo.titulo}</strong>
          {blocoVinculado && (
            <>
              <span className="text-slate-300">·</span>
              <span className="text-indigo-700 font-semibold">{blocoVinculado.nome}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono tabular-nums text-slate-600">
            Respondidas: <strong className="text-slate-900">{totalResp}/{cadernoAtivo.questoes.length}</strong>
          </span>
          <span className="font-mono font-bold tabular-nums text-slate-900 inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md">
            <Clock className="w-3.5 h-3.5 text-slate-600" />
            {String(min).padStart(2, '0')}:{String(seg).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={finalizarCaderno}
            className="px-3 py-1.5 font-bold text-white bg-rose-700 hover:bg-rose-800 rounded-lg cursor-pointer"
          >
            Entregar Caderno
          </button>
        </div>
      </div>

      {/* Layout Split-Screen 50/50 no Desktop (Colapsável no Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Painel Esquerdo: Texto-Base Longo Fixo (50%) */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                {textoVinculado.referencia}
              </span>
              <h3 className="text-sm font-bold text-slate-900 truncate">{textoVinculado.titulo}</h3>
            </div>
            <button
              type="button"
              onClick={() => setTextoMobileAberto((prev) => !prev)}
              className="lg:hidden px-2.5 py-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md inline-flex items-center gap-1"
            >
              <span>{textoMobileAberto ? 'Recolher' : 'Ler Texto'}</span>
              {textoMobileAberto ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div
            className={`${
              textoMobileAberto ? 'block' : 'hidden lg:block'
            } p-5 space-y-4 max-h-[620px] overflow-y-auto`}
          >
            <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <Highlighter className="w-3.5 h-3.5 text-amber-600" />
              Clique em qualquer parágrafo abaixo para grifar passagens-chave durante a leitura.
            </p>
            <div className="space-y-4 font-serif text-[15px] leading-[1.8] text-slate-900">
              {textoVinculado.paragrafos.map((par, idx) => {
                const chave = `${textoVinculado.id}-p-${idx}`;
                const grifado = !!paragrafosGrifados[chave];
                return (
                  <div
                    key={chave}
                    onClick={() => alternarParagrafoGrifado(chave)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        alternarParagrafoGrifado(chave);
                      }
                    }}
                    className={`p-3 rounded-lg transition-colors cursor-pointer border ${
                      grifado
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-transparent border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold text-slate-400 mr-2 select-none">
                      §{idx + 1}
                    </span>
                    <span>{par}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Painel Direito: Questão Vinculada + Navegador (50%) */}
        <section className="lg:col-span-6 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900">
                  Questão {indiceAtual + 1} de {cadernoAtivo.questoes.length}
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-600 font-medium">{questao.disciplinaNome}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setMarcadasRevisao((prev) =>
                    prev.includes(questao.id)
                      ? prev.filter((id) => id !== questao.id)
                      : [...prev, questao.id]
                  )
                }
                className={`px-2.5 py-1 rounded-md font-semibold inline-flex items-center gap-1 cursor-pointer ${
                  marcadasRevisao.includes(questao.id)
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Flag className="w-3 h-3" />
                <span>{marcadasRevisao.includes(questao.id) ? 'Marcada' : 'Revisar'}</span>
              </button>
            </div>

            <div className="font-serif text-[15px] leading-relaxed text-slate-900 whitespace-pre-line">
              {questao.enunciado}
            </div>

            <div className="space-y-2.5">
              {questao.alternativas?.map((alt) => {
                const selecionada = respostas[questao.id] === alt.letra;
                const riscada = (riscadas[questao.id] || []).includes(alt.letra);
                return (
                  <div key={alt.letra} className="flex items-stretch gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRespostas((prev) => {
                          if (prev[questao.id] === alt.letra) {
                            const copia = { ...prev };
                            delete copia[questao.id];
                            return copia;
                          }
                          return { ...prev, [questao.id]: alt.letra };
                        })
                      }
                      className={`flex-1 text-left p-3.5 rounded-lg border text-xs flex items-start gap-3 transition-colors cursor-pointer ${
                        selecionada
                          ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900 font-semibold text-slate-900'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-800'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md font-mono font-bold flex items-center justify-center shrink-0 ${
                          selecionada ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {alt.letra}
                      </span>
                      <span className={`pt-0.5 leading-relaxed ${riscada ? 'line-through opacity-45' : ''}`}>
                        {alt.texto}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => alternarRiscar(questao.id, alt.letra)}
                      aria-label={`Riscar alternativa ${alt.letra}`}
                      className={`px-2.5 rounded-lg border cursor-pointer ${
                        riscada
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Strikethrough className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                disabled={indiceAtual === 0}
                onClick={() => setIndiceAtual((prev) => Math.max(0, prev - 1))}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Anterior
              </button>

              {indiceAtual === cadernoAtivo.questoes.length - 1 ? (
                <button
                  type="button"
                  onClick={finalizarCaderno}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
                >
                  Finalizar e Corrigir
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setIndiceAtual((prev) => Math.min(cadernoAtivo.questoes.length - 1, prev + 1))
                  }
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                >
                  Próxima <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Cartão de Navegação Rápida */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-900">Cartão de Itens do Caderno</span>
              <span className="font-mono text-[11px]">
                {cadernoAtivo.fatorPenalidade > 0 ? 'Penalidade 1:1 (pode deixar em branco)' : 'Sem penalidade'}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cadernoAtivo.questoes.map((q, i) => {
                const resp = respostas[q.id];
                const atual = i === indiceAtual;
                const marcada = marcadasRevisao.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setIndiceAtual(i)}
                    className={`w-8 h-8 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer ${
                      atual
                        ? 'bg-slate-900 text-white ring-2 ring-slate-900'
                        : marcada
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : resp
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
