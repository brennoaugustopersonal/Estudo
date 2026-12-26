import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { CadernoCompletoOficial } from '../types/autonomy';
import {
  avaliarSimulado,
  calcularDesempenhoPorDisciplina,
  ResultadoSimuladoCalculado,
} from '../utils/scoring';
import { AlternativasCorrigidas, EnunciadoQuestao, TextoProva } from './QuestaoConteudo';
import { BarraProvaMovel } from './BarraProvaMovel';
import { useTopoDaQuestao } from '../hooks/useTopoDaQuestao';
import { DialogoUI, acionadorDialogo } from './DialogoUI';
import { QuestionExplanation } from './QuestionExplanation';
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
} from 'lucide-react';

interface CadernoLongoPlayerProps {
  cadernoInicialId?: string | null;
}

export const CadernoLongoPlayer: React.FC<CadernoLongoPlayerProps> = ({ cadernoInicialId }) => {
  const { concursoAtivo, registrarResultadoSimulado } = useApp();

  const cadernosOrdenados = useMemo(() => {
    return [...CADERNOS_COMPLETOS_DATA].sort((a, b) => {
      const aAtivo = a.concursoId === concursoAtivo.id ? 0 : 1;
      const bAtivo = b.concursoId === concursoAtivo.id ? 0 : 1;
      return aAtivo - bAtivo;
    });
  }, [concursoAtivo.id]);

  const [cadernoAtivo, setCadernoAtivo] = useState<CadernoCompletoOficial | null>(null);
  const [confirmacao, setConfirmacao] = useState<'ENTREGAR' | 'SAIR' | null>(null);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [riscadas, setRiscadas] = useState<Record<string, string[]>>({});
  const [marcadasRevisao, setMarcadasRevisao] = useState<string[]>([]);
  const [paragrafosGrifados, setParagrafosGrifados] = useState<Record<string, boolean>>({});
  const [tempoRestanteSeg, setTempoRestanteSeg] = useState(2400);
  const [finalizado, setFinalizado] = useState(false);
  const [resultado, setResultado] = useState<ResultadoSimuladoCalculado | null>(null);
  const [textoMobileAberto, setTextoMobileAberto] = useState(true);
  const temposPorQuestao = useRef<Record<string, number>>({});
  const questaoAtualId = useRef<string | undefined>(undefined);
  const entregue = useRef(false);

  useEffect(() => {
    questaoAtualId.current = cadernoAtivo?.questoes[indiceAtual]?.id;
  }, [cadernoAtivo, indiceAtual]);
  const cartaoQuestaoRef = useTopoDaQuestao<HTMLDivElement>(cadernoAtivo?.questoes[indiceAtual]?.id);
  const cartaoRespostasRef = useRef<HTMLDivElement>(null);

  const iniciarCaderno = (caderno: CadernoCompletoOficial) => {
    entregue.current = false;
    temposPorQuestao.current = {};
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
    if (!cadernoInicialId) return;
    const encontrado = CADERNOS_COMPLETOS_DATA.find((c) => c.id === cadernoInicialId);
    if (encontrado) {
      iniciarCaderno(encontrado);
    }
  }, [cadernoInicialId]);

  useEffect(() => {
    if (!cadernoAtivo || finalizado) return;
    const timer = setInterval(() => {
      const id = questaoAtualId.current;
      if (id) temposPorQuestao.current[id] = (temposPorQuestao.current[id] ?? 0) + 1;
      setTempoRestanteSeg((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cadernoAtivo, finalizado]);

  const finalizarCaderno = () => {
    if (!cadernoAtivo || entregue.current) return;
    const { questoes, fatorPenalidade, notaCortePercentual, blocos } = cadernoAtivo;
    const { resultado, entradas } = avaliarSimulado(questoes, respostas, temposPorQuestao.current, {
      temPenalizacaoErro: fatorPenalidade > 0,
      fatorPenalizacao: fatorPenalidade,
      notaMinimaAprovacao: Math.ceil((questoes.length * notaCortePercentual) / 100),
      pontuacaoMaxima: questoes.length,
      blocos,
    });
    registrarResultadoSimulado({
      entradas,
      aprovado: resultado.aprovado,
      titulo: cadernoAtivo.titulo,
      pontosLiquidos: resultado.pontosLiquidos,
      totalQuestoes: questoes.length,
      acertos: resultado.totalAcertos,
    });
    entregue.current = true;
    setConfirmacao(null);
    setResultado(resultado);
    setFinalizado(true);
  };

  useEffect(() => {
    if (cadernoAtivo && !finalizado && tempoRestanteSeg === 0) finalizarCaderno();
  }, [cadernoAtivo, finalizado, tempoRestanteSeg]);

  if (!cadernoAtivo) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-slate-700 max-w-[75ch]">
          Cada caderno parte de um texto ou de uma ocorrência e traz questões de treino sobre ela, com o texto fixo ao lado.
          Eles cobrem {cadernosOrdenados.length} carreiras; os casos do seu concurso aparecem primeiro.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cadernosOrdenados.map((cad) => {
            const ehDaCarreira = cad.concursoId === concursoAtivo.id;
            return (
              <div
                key={cad.id}
                className={`bg-white border rounded-xl p-5 flex flex-col justify-between gap-4 ${
                  ehDaCarreira ? 'border-orange-400 ring-1 ring-orange-100' : 'border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  {ehDaCarreira && <p className="text-xs font-semibold text-orange-700">Do seu concurso</p>}
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{cad.titulo}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{cad.subtitulo}</p>
                  <p className="text-xs text-slate-700 tabular-nums">
                    {cad.questoes.length} questões {cad.formato === 'CERTO_ERRADO' ? 'de certo ou errado' : 'de múltipla escolha'}
                    {' '}· {cad.duracaoMinutos} min
                    {cad.fatorPenalidade > 0 && ' · cada erro anula um acerto'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => iniciarCaderno(cad)}
                  className="w-full min-h-11 px-4 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <BookOpenText className="w-3.5 h-3.5" aria-hidden="true" />
                  Abrir caderno
                </button>
              </div>
            );
          })}
        </div>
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
                <RotateCcw className="w-3.5 h-3.5" /> Refazer
              </button>
              <button
                type="button"
                onClick={() => setCadernoAtivo(null)}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Escolher outro caderno
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block">Nota líquida</span>
              <strong className="text-2xl font-mono font-bold tabular-nums text-slate-900">
                {resultado.pontosLiquidos.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} / {cadernoAtivo.questoes.length}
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
              <span className="text-slate-500 block">Nota de corte</span>
              <strong
                className={`text-sm font-bold inline-flex items-center gap-1 mt-1 ${
                  resultado.aprovado ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                <Award className="w-4 h-4" />
                {resultado.aprovado ? 'Atingiu o corte' : 'Abaixo do corte'}
              </strong>
            </div>
          </div>

          {/* Desempenho por Bloco (ex.: PF Blocos I, II e III) */}
          <div className="space-y-2">
            <p className="text-xs text-slate-700">
              {resultado.totalEmBranco} em branco. {resultado.mensagemCriterio}
            </p>
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Desempenho por bloco
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {resultado.blocos.map((bloco) => (
                  <div key={bloco.id} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
                    <strong className="text-slate-900 block">{bloco.nome}</strong>
                    <span className="text-[11px] text-slate-500 block">{bloco.descricao}</span>
                    <div className="flex items-center justify-between pt-1.5 font-mono tabular-nums">
                      <span className="font-bold text-slate-900">
                        {bloco.pontosLiquidos.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}/{bloco.totalQuestoes} pts
                      </span>
                      <span className={bloco.atingiuMinimo ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                        {bloco.atingiuMinimo ? 'Mínimo atingido' : `Mínimo: ${bloco.notaMinimaBloco}`}
                      </span>
                    </div>
                  </div>
              ))}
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
                  Desempenho por disciplina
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
                          {disc.acertos} certas · {disc.erros} erradas · {disc.emBranco} em branco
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
                    {q.foiAnulada ? 'Anulada (+1)' : !resp ? (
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
                <EnunciadoQuestao questao={{ ...q, textoBase: undefined }} tamanho="sm" />
                <AlternativasCorrigidas questao={q} resposta={resp} />
                <QuestionExplanation questao={q} compact />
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
            {...acionadorDialogo(() => (totalResp ? setConfirmacao('SAIR') : setCadernoAtivo(null)))}
            className="min-h-11 text-slate-600 hover:text-slate-900 font-semibold cursor-pointer inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Cadernos
          </button>
          <span className="text-slate-300">|</span>
          <strong className="text-slate-900">{cadernoAtivo.titulo}</strong>
          {blocoVinculado && (
            <>
              <span className="text-slate-300">·</span>
              <span className="text-orange-700 font-semibold">{blocoVinculado.nome}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden lg:inline font-mono tabular-nums text-slate-600">
            Respondidas: <strong className="text-slate-900">{totalResp}/{cadernoAtivo.questoes.length}</strong>
          </span>
          <span className="font-mono font-bold tabular-nums text-slate-900 hidden lg:inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md">
            <Clock className="w-3.5 h-3.5 text-slate-600" />
            {String(min).padStart(2, '0')}:{String(seg).padStart(2, '0')}
          </span>
          <button
            type="button"
            {...acionadorDialogo(() => setConfirmacao('ENTREGAR'))}
            className="min-h-11 px-3 py-1.5 font-bold text-white bg-rose-700 hover:bg-rose-800 rounded-lg cursor-pointer"
          >
            Entregar
          </button>
        </div>
      </div>

      <BarraProvaMovel
        segundosRestantes={tempoRestanteSeg}
        respondidas={totalResp}
        total={cadernoAtivo.questoes.length}
        cartao={cartaoRespostasRef}
      />

      {/* Layout Split-Screen 50/50 no Desktop (Colapsável no Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Painel Esquerdo: Texto-Base Longo Fixo (50%) */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block">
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
              Toque em um parágrafo para grifá-lo.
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
          <div ref={cartaoQuestaoRef} className="bg-white border border-slate-200 rounded-xl p-5 space-y-5 scroll-mt-36 lg:scroll-mt-20">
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

            <EnunciadoQuestao questao={{ ...questao, textoBase: undefined }} />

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
                      <span className={`min-w-0 pt-0.5 leading-relaxed wrap-anywhere ${riscada ? 'line-through opacity-45' : ''}`}>
                        <TextoProva texto={alt.textoMarcado ?? alt.texto} />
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
                  {...acionadorDialogo(() => setConfirmacao('ENTREGAR'))}
                  className="min-h-11 px-4 py-1.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
                >
                  Entregar e corrigir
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
          <div ref={cartaoRespostasRef} className="scroll-mt-36 bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-900">Cartão de respostas</span>
              <span className="font-mono text-[11px]">
                {cadernoAtivo.fatorPenalidade > 0 ? 'Cada erro anula um acerto' : 'Erro não desconta ponto'}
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
                    aria-label={`Questão ${i + 1}${resp ? ', respondida' : ''}${marcada ? ', marcada para revisar' : ''}`}
                    aria-current={atual ? 'step' : undefined}
                    className={`w-11 h-11 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer ${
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

      {confirmacao && (
        <DialogoUI tituloId="titulo-confirmar-caderno" aoFechar={() => setConfirmacao(null)}>
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 space-y-4 text-sm text-slate-700">
            <h2 id="titulo-confirmar-caderno" className="text-base font-bold text-slate-900">
              {confirmacao === 'ENTREGAR' ? 'Entregar o caderno?' : 'Sair sem entregar?'}
            </h2>
            <p>
              {confirmacao === 'SAIR'
                ? totalResp === 1 ? 'A resposta marcada será descartada.' : `As ${totalResp} respostas marcadas serão descartadas.`
                : totalResp < cadernoAtivo.questoes.length
                ? `Faltam ${cadernoAtivo.questoes.length - totalResp} de ${cadernoAtivo.questoes.length} questões. As que ficarem em branco não pontuam.`
                : 'Todas as questões estão respondidas.'}
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmacao(null)}
                className="min-h-11 px-4 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Continuar respondendo
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmacao === 'ENTREGAR') finalizarCaderno();
                  else {
                    setConfirmacao(null);
                    setCadernoAtivo(null);
                  }
                }}
                className="min-h-11 px-4 text-xs font-bold text-white bg-rose-700 hover:bg-rose-800 rounded-lg cursor-pointer"
              >
                {confirmacao === 'ENTREGAR' ? 'Entregar' : 'Sair'}
              </button>
            </div>
          </div>
        </DialogoUI>
      )}
    </div>
  );
};
