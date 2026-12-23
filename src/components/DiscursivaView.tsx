import React, { useState, useEffect, useMemo, useRef, useLayoutEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
import { CASOS_DISCURSIVOS, ProvaDiscursivaCaso } from '../data/discursivas';
import { casoPorId, casosDaCarreira } from '../utils/casosDiscursivos';
import { chaveAluno } from '../utils/studentStorage';
import {
  avaliarDiscursivaOffline,
  correcaoAtual,
  DiagnosticoDiscursiva,
  faixaLinhasDiscursiva,
  notaDaCorrecao,
  parecerValido,
  recompensaDiscursiva,
  restaurarCorrecao,
} from '../utils/discursivaEvaluator';
import { gerarEsqueletoDiscursivaGuiado } from '../utils/didaticaDiscursivaEngine';
import { fetchIA } from '../utils/aiClient';
import { AvaliacaoDiscursivaIA, RegistroDiscursivaSalva } from '../types/autonomy';
import {
  PenTool,
  CheckCircle,
  Eye,
  Clock,
  RotateCcw,
  Play,
  Pause,
  Sparkles,
  BookOpen,
  FileCheck2,
  History,
  Trash2,
  Loader2,
} from 'lucide-react';

export const DiscursivaView: React.FC = () => {
  const { concursoAtivo, casoDiscursivoId } = useApp();
  return <LaboratorioDiscursiva key={`${concursoAtivo.id}:${casoDiscursivoId ?? ''}`} />;
};

const pontos = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

interface Rascunhos {
  ultimo?: string;
  textos: Record<string, string>;
}

function lerRascunhos(chave: string): Rascunhos {
  try {
    const salvo = JSON.parse(localStorage.getItem(chave) ?? 'null');
    if (!salvo || typeof salvo.textos !== 'object' || !salvo.textos) return { textos: {} };
    const textos = Object.fromEntries(
      Object.entries(salvo.textos).filter((par): par is [string, string] => typeof par[1] === 'string')
    );
    return { ultimo: typeof salvo.ultimo === 'string' ? salvo.ultimo : undefined, textos };
  } catch {
    return { textos: {} };
  }
}

const LaboratorioDiscursiva: React.FC = () => {
  const {
    uid,
    concursoAtivo,
    casoDiscursivoId,
    adicionarXP,
    historicoXP,
    historicoDiscursivas,
    salvarDiscursiva,
    removerDiscursiva,
  } = useApp();

  const [mostrarTodasCarreiras, setMostrarTodasCarreiras] = useState(false);
  const { proprios, proximos } = useMemo(() => casosDaCarreira(concursoAtivo), [concursoAtivo]);
  const daCarreira = useMemo(() => {
    const casos = [...proprios, ...proximos];
    return casos.length ? casos : CASOS_DISCURSIVOS;
  }, [proprios, proximos]);
  const chaveRascunhos = chaveAluno(uid, 'rascunhos');
  const rascunhos = useRef<Rascunhos | null>(null);
  rascunhos.current ??= lerRascunhos(chaveRascunhos);
  const [casoId, setCasoId] = useState(() => {
    const pedido = casoDiscursivoId && casoPorId(casoDiscursivoId)?.id;
    const ultimo = daCarreira.find((c) => c.id === rascunhos.current?.ultimo)?.id;
    return pedido || ultimo || daCarreira[0].id;
  });
  const casoAtual = casoPorId(casoId) ?? daCarreira[0];
  const outros = mostrarTodasCarreiras || !daCarreira.some((c) => c.id === casoAtual.id)
    ? CASOS_DISCURSIVOS.filter((c) => !daCarreira.some((d) => d.id === c.id))
    : [];
  const concursoCaso = CONCURSOS_DATA.find(c => c.id === casoAtual.concursoId)!;
  const faixa = faixaLinhasDiscursiva(casoAtual);

  const [textoRedacao, setTextoRedacao] = useState(() => rascunhos.current?.textos[casoId] ?? '');
  const [espelhoAberto, setEspelhoAberto] = useState(false);
  const [esqueletoAberto, setEsqueletoAberto] = useState(false);
  const [confirmandoEsqueleto, setConfirmandoEsqueleto] = useState(false);

  const esqueletoGuiado = useMemo(() => gerarEsqueletoDiscursivaGuiado(casoAtual), [casoAtual]);

  // Cronômetro da Prova Discursiva (60 min)
  const [tempoRestanteSegundos, setTempoRestanteSegundos] = useState(3600);
  const [timerAtivo, setTimerAtivo] = useState(false);

  const [casoFinalizado, setCasoFinalizado] = useState(false);
  const [avaliacaoOffline, setAvaliacaoOffline] = useState<DiagnosticoDiscursiva | null>(null);
  const [avaliacaoIA, setAvaliacaoIA] = useState<AvaliacaoDiscursivaIA>();
  const [carregandoIA, setCarregandoIA] = useState(false);
  const [erroIA, setErroIA] = useState<string | null>(null);
  const [registroSalvoId, setRegistroSalvoId] = useState<string>();
  const requisicao = useRef<AbortController | null>(null);
  useLayoutEffect(() => () => requisicao.current?.abort(), []);

  const cancelarIA = () => {
    requisicao.current?.abort();
    requisicao.current = null;
    setCarregandoIA(false);
    setErroIA(null);
  };

  const guardarRascunho = (id: string, texto: string) => {
    const { textos } = rascunhos.current!;
    if (texto.trim()) textos[id] = texto;
    else delete textos[id];
    rascunhos.current = { ultimo: id, textos };
    try {
      localStorage.setItem(chaveRascunhos, JSON.stringify(rascunhos.current));
    } catch {
      // Sem espaço no aparelho: o texto continua na tela.
    }
  };

  const editarTexto = (texto: string, id = casoAtual.id) => {
    cancelarIA();
    setTextoRedacao(texto);
    guardarRascunho(id, texto);
    setAvaliacaoOffline(null);
    setAvaliacaoIA(undefined);
    setCasoFinalizado(false);
  };

  const abrirCaso = (caso: ProvaDiscursivaCaso, registro?: RegistroDiscursivaSalva) => {
    if (caso.id === casoAtual.id && !registro) return;
    setCasoId(caso.id);
    setRegistroSalvoId(registro?.id);
    editarTexto(registro?.texto ?? rascunhos.current?.textos[caso.id] ?? '', caso.id);
    setEspelhoAberto(false);
    setEsqueletoAberto(false);
    setTempoRestanteSegundos(3600);
    setTimerAtivo(false);
    if (registro) {
      const { offline, ia } = restaurarCorrecao(caso, registro);
      setAvaliacaoOffline(offline);
      setAvaliacaoIA(ia);
    }
  };

  // Timer loop
  useEffect(() => {
    if (!timerAtivo) return;
    const interval = setInterval(() => {
      setTempoRestanteSegundos((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerAtivo(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerAtivo]);

  const contagemPalavras =
    textoRedacao.trim() === '' ? 0 : textoRedacao.trim().split(/\s+/).length;
  const contagemLinhasEstimada = contagemPalavras === 0 ? 0 : Math.max(1, Math.round(contagemPalavras / 9));
  const contagemParagrafos = textoRedacao.trim()
    ? textoRedacao
        .trim()
        .split(/\n+/)
        .filter((p) => p.trim().length > 0).length
    : 0;

  const pesoTotalMaximo = casoAtual.criteriosAvaliacao.reduce(
    (acc, crit) => acc + crit.pesoMaximo,
    0
  );

  const notasCriterios = avaliacaoOffline?.notasManuais ??
    avaliacaoOffline?.diagnosticoCriterios.map(d => d.notaSugerida) ?? [];
  const notaTotalObtida = Math.round(notasCriterios.reduce((s, n) => s + n, 0) * 10) / 10;
  const podeConcluir = !carregandoIA && !casoFinalizado &&
    correcaoAtual(casoAtual, textoRedacao, avaliacaoOffline);

  const handleAtribuirNota = (idx: number, valor: number) => {
    if (!podeConcluir || !avaliacaoOffline) return;
    const notasManuais = [...notasCriterios];
    notasManuais[idx] = valor;
    setAvaliacaoOffline({ ...avaliacaoOffline, notasManuais });
  };

  const salvar = (offline: DiagnosticoDiscursiva, ia?: AvaliacaoDiscursivaIA) => {
    if (!correcaoAtual(casoAtual, textoRedacao, offline)) return;
    const id = registroSalvoId ?? `disc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setRegistroSalvoId(id);
    salvarDiscursiva({
      id,
      casoId: casoAtual.id,
      casoTitulo: casoAtual.titulo,
      concursoId: concursoCaso.id,
      dataIso: new Date().toISOString(),
      texto: textoRedacao,
      notaOffline: offline.notaLiquidaCebraspeEstimada,
      notaFinal: notaDaCorrecao(offline, ia),
      pesoMaximo: pesoTotalMaximo,
      contagemLinhas: offline.contagemLinhasEstimada,
      avaliacaoOffline: offline,
      avaliacaoIA: ia,
    });
  };

  const corrigir = () => {
    cancelarIA();
    const offline = avaliarDiscursivaOffline(textoRedacao, casoAtual);
    setAvaliacaoOffline(offline);
    setAvaliacaoIA(undefined);
    setCasoFinalizado(false);
    return offline;
  };

  const handleCorrigirOffline = () => salvar(corrigir());

  const handleCorrigirComIA = async () => {
    if (textoRedacao.length > 4000 || textoRedacao.trim().length < 60) {
      setErroIA('A avaliação com IA aceita entre 60 e 4.000 caracteres.');
      return;
    }
    cancelarIA();
    const offline = avaliacaoOffline && correcaoAtual(casoAtual, textoRedacao, avaliacaoOffline)
      ? avaliacaoOffline : corrigir();
    if (offline.impedimento) {
      setErroIA(offline.impedimento);
      return;
    }

    const controle = new AbortController();
    requisicao.current = controle;
    setCarregandoIA(true);
    try {
      const resp = await fetchIA('/api/discursiva/corrigir', {
        method: 'POST',
        signal: controle.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          texto: textoRedacao,
          tituloCaso: casoAtual.titulo,
          concurso: `${concursoCaso.sigla} - ${concursoCaso.cargo}`,
          banca: concursoCaso.banca,
          comando: casoAtual.perguntaComando,
          espelhoOficial: casoAtual.padraoRespostaOficial,
          pesoMaximo: pesoTotalMaximo,
        }),
      });
      const data = await resp.json();
      if (!correcaoAtual(casoAtual, textoRedacao, offline, controle.signal)) return;
      if (!resp.ok || !parecerValido(data.avaliacao, pesoTotalMaximo)) {
        setErroIA(typeof data.error === 'string' ? data.error : 'Parecer indisponível. Confira a correção automática.');
        return;
      }
      setAvaliacaoIA(data.avaliacao);
      salvar(offline, data.avaliacao);
    } catch {
      if (!controle.signal.aborted) {
        setErroIA('Não foi possível obter o parecer da IA. Confira a correção automática.');
      }
    } finally {
      if (!controle.signal.aborted) {
        requisicao.current = null;
        setCarregandoIA(false);
      }
    }
  };

  const recompensa = recompensaDiscursiva(casoAtual, historicoXP);

  const handleConcluirCaso = () => {
    if (!podeConcluir || !avaliacaoOffline) return;
    salvar(avaliacaoOffline, avaliacaoIA);
    setCasoFinalizado(true);
    setTimerAtivo(false);
    if (recompensa) adicionarXP(100, recompensa, 'LICAO');
  };

  const handleCarregarDoHistorico = (item: RegistroDiscursivaSalva) => {
    const caso = casoPorId(item.casoId);
    if (!caso) return;
    abrirCaso(caso, item);
    window.scrollTo({ top: 0 });
  };

  const minutos = Math.floor(tempoRestanteSegundos / 60);
  const segundos = tempoRestanteSegundos % 60;

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4 space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Discursivas</h1>
        <p className="text-sm text-slate-600">
          Escreva a resposta, corrija na hora e compare com o padrão esperado. O rascunho fica salvo neste aparelho.
        </p>
        {concursoAtivo.regrasPontuacao.temDiscursiva ? (
          concursoAtivo.edital?.discursiva && (
            <p className="text-sm text-slate-900">
              <strong className="font-semibold">Na prova de {concursoAtivo.sigla}:</strong> {concursoAtivo.edital.discursiva}
            </p>
          )
        ) : (
          <p role="status" className="text-sm text-slate-900">
            {concursoAtivo.anoReferencia
              ? `O edital de ${concursoAtivo.anoReferencia} de ${concursoAtivo.sigla} não teve prova discursiva.`
              : `O modelo de prova de ${concursoAtivo.sigla} não prevê discursiva.`}{' '}
            Priorize as questões objetivas. O treino daqui serve para o caso de o próximo edital cobrar.
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end gap-3">
        <label className="flex-1 min-w-0 space-y-1.5">
          <span className="block text-xs font-semibold text-slate-700">Caso</span>
          <select
            value={casoAtual.id}
            onChange={(e) => {
              const caso = casoPorId(e.target.value);
              if (caso) abrirCaso(caso);
            }}
            className="w-full min-h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
          >
            {proprios.length > 0 && (
              <optgroup label={`Do seu concurso (${proprios.length})`}>
                {proprios.map((caso) => <option key={caso.id} value={caso.id}>{caso.titulo}</option>)}
              </optgroup>
            )}
            {proximos.length > 0 && (
              <optgroup label={`De carreiras próximas (${proximos.length})`}>
                {proximos.map((caso) => <option key={caso.id} value={caso.id}>{caso.titulo}</option>)}
              </optgroup>
            )}
            {outros.length > 0 && (
              <optgroup label={`Outras carreiras (${outros.length})`}>
                {outros.map((caso) => <option key={caso.id} value={caso.id}>{caso.titulo}</option>)}
              </optgroup>
            )}
          </select>
        </label>
        {daCarreira.length < CASOS_DISCURSIVOS.length && (
          <label className="inline-flex items-center gap-2 min-h-11 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={mostrarTodasCarreiras}
              onChange={(e) => setMostrarTodasCarreiras(e.target.checked)}
              className="size-4 accent-orange-600"
            />
            Incluir outras carreiras
          </label>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Coluna 1: Proposta, Cronômetro e Folha de Resposta */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-orange-700 dark:text-[#f97316]">{casoAtual.titulo.startsWith('Redação') ? 'Redação' : 'Estudo de caso'}</span>
              <span className="text-slate-500 font-mono tabular-nums dark:text-[#9898a6]">
                Vale {pesoTotalMaximo} pontos
              </span>
            </div>

            <h3 className="font-bold text-slate-900 text-base dark:text-[#e6e6eb]">{casoAtual.titulo}</h3>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-800 leading-relaxed font-serif dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#dcdce4]">
              <strong className="font-sans text-slate-900 block mb-1 dark:text-[#e6e6eb]">{casoAtual.titulo.startsWith('Redação') ? 'Texto de apoio' : 'Situação'}</strong>
              {casoAtual.contextoCasoPratico}
            </div>

            <div className="bg-orange-700 text-white p-4 rounded-lg text-xs space-y-1.5">
              <strong className="text-amber-100 block font-semibold">Comando</strong>
              <p className="whitespace-pre-line leading-relaxed text-white font-sans">
                {casoAtual.perguntaComando}
              </p>
            </div>

            <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-1 dark:text-[#b4b4c2] dark:bg-[#101016] dark:border-[#1b1b22]">
              <strong className="text-slate-800 block text-[11px] dark:text-[#dcdce4]">
                Dicas de redação
              </strong>
              <ul className="list-disc pl-4 space-y-1 text-[11px]">
                {casoAtual.dicasRedacaoBanca.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Treinador Guiado de Estrutura Discursiva (Parágrafo a Parágrafo + Conectivos) */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-[#e6e6eb]">
                <BookOpen className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
                Roteiro da resposta
              </div>
              <div className="flex items-center gap-2">
                {confirmandoEsqueleto ? (
                  <>
                    <span className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">
                      Trocar o rascunho atual?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        editarTexto(esqueletoGuiado.rascunhoBase);
                        setConfirmandoEsqueleto(false);
                      }}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer"
                    >
                      Confirmar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmandoEsqueleto(false)}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-lg border border-slate-200 dark:border-[#23232c] text-slate-700 dark:text-[#cfcfd8] hover:bg-slate-50 dark:hover:bg-[#14141c] cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (textoRedacao.trim().length > 0) {
                        setConfirmandoEsqueleto(true);
                        return;
                      }
                      editarTexto(esqueletoGuiado.rascunhoBase);
                    }}
                    className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer"
                  >
                    Usar roteiro
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEsqueletoAberto((prev) => !prev)}
                  className="px-2.5 py-1 text-[11px] font-semibold rounded-lg border border-slate-200 dark:border-[#23232c] text-slate-700 dark:text-[#cfcfd8] hover:bg-slate-50 dark:hover:bg-[#14141c] cursor-pointer"
                >
                  {esqueletoAberto ? 'Fechar' : 'Ver roteiro'}
                </button>
              </div>
            </div>

            {esqueletoAberto && (
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-[#1b1b22]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                  {esqueletoGuiado.paragrafos.map((p) => (
                    <div
                      key={p.ordem}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-200 dark:border-[#1b1b22] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-[#e6e6eb]">{p.titulo}</span>
                        <span className="text-[11px] font-mono text-orange-700 dark:text-[#facc15]">
                          {p.linhasSugeridas}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-[#9898a6] leading-relaxed">
                        {p.objetivo}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-[#9898a6] block">
                    Toque em um conectivo para inserir no texto:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {esqueletoGuiado.conectivos.flatMap((g) => g.conectivos).map((con) => (
                      <button
                        key={con}
                        type="button"
                        onClick={() =>
                          editarTexto(
                            textoRedacao.trim() ? `${textoRedacao.trimEnd()}\n\n${con} ` : `${con} `
                          )
                        }
                        className="px-2.5 py-1 text-[11px] rounded-md bg-slate-100 dark:bg-[#14141c] border border-slate-200 dark:border-[#23232c] text-slate-700 dark:text-[#cfcfd8] hover:border-orange-400 hover:text-orange-700 dark:hover:text-[#facc15] transition-colors cursor-pointer"
                      >
                        + {con}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Folha de Resposta Digital com Cronômetro */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 text-xs text-slate-500 dark:border-[#1b1b22] dark:text-[#9898a6]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-800 flex items-center gap-1.5 dark:text-[#dcdce4]">
                  <PenTool className="w-3.5 h-3.5" /> Sua resposta
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-mono text-slate-700 dark:text-[#cfcfd8]">
                  {contagemPalavras} pal. · ~{contagemLinhasEstimada}/{faixa.max} linhas · {contagemParagrafos} pár.
                </span>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200 dark:bg-[#101016] dark:border-[#1b1b22]">
                <Clock className="w-3.5 h-3.5 text-slate-500 dark:text-[#9898a6]" />
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-[#e6e6eb]">
                  {String(minutos).padStart(2, '0')}:{String(segundos).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerAtivo(!timerAtivo)}
                  className="size-11 grid place-items-center rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-600 cursor-pointer dark:text-[#b4b4c2]"
                  aria-label={timerAtivo ? 'Pausar cronômetro' : 'Iniciar cronômetro'}
                >
                  {timerAtivo ? <Pause className="size-4" /> : <Play className="size-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerAtivo(false);
                    setTempoRestanteSegundos(3600);
                  }}
                  className="size-11 grid place-items-center rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-600 cursor-pointer dark:text-[#b4b4c2]"
                  aria-label="Reiniciar cronômetro"
                >
                  <RotateCcw className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] px-1">
              <span
                className={`font-medium ${
                  contagemLinhasEstimada < faixa.min
                    ? 'text-amber-700'
                    : contagemLinhasEstimada > faixa.max
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {contagemLinhasEstimada < faixa.min
                  ? 'Abaixo da referência'
                  : contagemLinhasEstimada > faixa.max
                  ? 'Acima da referência'
                  : 'Referência de extensão'}
              </span>
              <span className="text-slate-500 font-mono dark:text-[#9898a6]">{faixa.descricao}</span>
            </div>

            <textarea
              rows={13}
              value={textoRedacao}
              onChange={(e) => editarTexto(e.target.value)}
              aria-label="Resposta discursiva"
              maxLength={12000}
              placeholder="Responda a cada quesito com suas palavras e justifique a solução com os fatos do caso."
              className="w-full p-4 border border-slate-300 rounded-lg text-xs leading-relaxed focus:outline-none focus:ring-1 focus:ring-orange-600 font-sans bg-white dark:border-[#23232c] dark:bg-[#0b0b0f]"
            />

            {/* Ações de Correção Ativa (Camada 1 Offline + Camada 2 IA Opcional) */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={contagemPalavras < 10}
                  onClick={handleCorrigirOffline}
                  className="px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-40 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>Corrigir</span>
                </button>

                <button
                  type="button"
                  disabled={carregandoIA || textoRedacao.trim().length < 60}
                  onClick={handleCorrigirComIA}
                  className="px-3.5 py-2 text-xs font-semibold text-orange-800 bg-orange-50 hover:bg-orange-100 border border-orange-200 disabled:opacity-40 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#f97316] dark:bg-orange-500/12 dark:hover:bg-orange-500/20 dark:border-orange-500/35"
                >
                  {carregandoIA ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{carregandoIA ? 'Avaliando com IA...' : 'Corrigir com IA'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setEspelhoAberto(!espelhoAberto)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#cfcfd8] dark:bg-[#0b0b0f] dark:border-[#23232c] dark:hover:bg-[#15151d]"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{espelhoAberto ? 'Fechar padrão' : 'Ver padrão de resposta'}</span>
              </button>
            </div>

            {erroIA && (
              <div
                role="alert"
                className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed dark:bg-amber-400/10 dark:border-amber-400/35 dark:text-[#facc15]"
              >
                <strong>Correção com IA: </strong>
                {erroIA}
              </div>
            )}
          </div>
        </div>

        {/* Coluna 2: Diagnóstico Automático + Matriz de Rubrica + Espelho */}
        <div className="space-y-4">
          {/* Painel do Diagnóstico Offline (Camada 1) */}
          {avaliacaoOffline && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-[#1b1b22]">
                <div>
                  <span className="text-[11px] font-semibold text-orange-700 uppercase tracking-wider block dark:text-[#f97316]">
                    Correção automática
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm dark:text-[#e6e6eb]">
                    Cobertura de termos e estrutura do texto
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-500 uppercase font-mono block dark:text-[#9898a6]">
                    Estimativa
                  </span>
                  <span className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                    {pontos(avaliacaoOffline.notaLiquidaCebraspeEstimada)} / {pesoTotalMaximo}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs bg-slate-50 border border-slate-100 rounded-lg p-3 dark:bg-[#101016] dark:border-[#1b1b22]">
                <div>
                  <span className="text-[11px] text-slate-500 block dark:text-[#9898a6]">Grade estimada</span>
                  <strong className="font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                    {pontos(avaliacaoOffline.notaConteudoEstimada)} pts
                  </strong>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block dark:text-[#9898a6]">Alertas de estrutura</span>
                  <strong className="font-mono tabular-nums text-amber-800 dark:text-[#facc15]">
                    {avaliacaoOffline.desviosEstruturaisEstimados}
                  </strong>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block dark:text-[#9898a6]">Conectivos</span>
                  <strong className="font-mono tabular-nums text-orange-700 dark:text-[#f97316]">
                    {avaliacaoOffline.conectivosEncontrados.length}
                  </strong>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{avaliacaoOffline.resumoGeral}</p>

              {/* Alertas Linguísticos e Estruturais */}
              {avaliacaoOffline.alertasLinguisticos.length > 0 && (
                <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-xs space-y-1 dark:bg-amber-400/10 dark:border-amber-400/35">
                  <strong className="text-amber-950 block dark:text-[#facc15]">Pontos de atenção</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-amber-900 text-[11px] dark:text-[#facc15]">
                    {avaliacaoOffline.alertasLinguisticos.map((alerta, i) => (
                      <li key={i}>{alerta}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Cobertura por Critério do Espelho */}
              <div className="space-y-2">
                {avaliacaoOffline.diagnosticoCriterios.map((diag) => (
                  <div
                    key={diag.criterioIndex}
                    className="p-3 rounded-lg border border-slate-200 bg-slate-50/60 text-xs space-y-1.5 dark:border-[#1b1b22] dark:bg-[#101016]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 dark:text-[#e6e6eb]">
                        {diag.criterioIndex + 1}. {diag.criterio}
                      </span>
                      <span
                        className={`font-mono font-bold text-[11px] shrink-0 ${
                          diag.status === 'COBERTO'
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : diag.status === 'PARCIAL'
                            ? 'text-amber-700 dark:text-[#facc15]'
                            : 'text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {diag.status === 'COBERTO'
                          ? 'Coberto'
                          : diag.status === 'PARCIAL'
                          ? 'Parcial'
                          : 'Ausente'}{' '}
                        ({pontos(diag.notaSugerida)}/{diag.pesoMaximo})
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-[#b4b4c2]">{diag.feedback}</p>
                    {diag.termosEncontrados.length > 0 && (
                      <p className="text-[11px] text-emerald-800 dark:text-emerald-300">
                        <strong>Identificados:</strong> {diag.termosEncontrados.join(', ')}
                      </p>
                    )}
                    {diag.termosFaltantes.length > 0 && (
                      <p className="text-[11px] text-rose-800 dark:text-rose-300">
                        <strong>Confira no seu texto:</strong> {diag.termosFaltantes.join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Painel da Avaliação Profunda IA (Camada 2 — quando disponível) */}
          {avaliacaoIA && (
            <div className="bg-white border border-orange-300 rounded-xl p-5 shadow-xs space-y-3 text-xs dark:bg-[#0b0b0f] dark:border-orange-500/35">
              <div className="flex items-center justify-between border-b border-orange-100 pb-2 dark:border-orange-500/35">
                <span className="font-bold text-orange-900 flex items-center gap-1.5 dark:text-[#f97316]">
                  <Sparkles className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
                  Parecer sugerido pela IA
                </span>
                <span className="font-mono font-bold text-base text-orange-900 tabular-nums dark:text-[#f97316]">
                  {pontos(avaliacaoIA.notaFinalSugerida)} / {pesoTotalMaximo}
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{avaliacaoIA.parecerExaminador}</p>
              {avaliacaoIA.pontosFortes.length > 0 && (
                <div>
                  <strong className="text-emerald-800 block mb-0.5 dark:text-emerald-300">Pontos fortes</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-[#cfcfd8]">
                    {avaliacaoIA.pontosFortes.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
              {avaliacaoIA.lacunasConteudo.length > 0 && (
                <div>
                  <strong className="text-rose-800 block mb-0.5 dark:text-rose-300">O que faltou</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-[#cfcfd8]">
                    {avaliacaoIA.lacunasConteudo.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </div>
              )}
              {avaliacaoIA.sugestoesReescrita.length > 0 && (
                <div>
                  <strong className="text-orange-800 block mb-0.5 dark:text-[#f97316]">Como reescrever</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-[#cfcfd8]">
                    {avaliacaoIA.sugestoesReescrita.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Grade de Pontuação Ajustável + Espelho */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#1b1b22]">
              <div>
                <h3 className="font-bold text-slate-900 text-sm dark:text-[#e6e6eb]">
                  Grade de autoavaliação
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                  Corrija o texto para ajustar a grade. O ajuste manual passa a valer como nota ao concluir.
                </p>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-slate-500 uppercase font-mono block dark:text-[#9898a6]">Nota</span>
                <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                  {pontos(notaTotalObtida)} / {pesoTotalMaximo}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {casoAtual.criteriosAvaliacao.map((crit, idx) => {
                const notaAtual = notasCriterios[idx] || 0;
                const metade = Math.round((crit.pesoMaximo / 2) * 10) / 10;
                return (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs dark:bg-[#101016] dark:border-[#1b1b22]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <strong className="text-slate-900 block font-semibold dark:text-[#e6e6eb]">
                          {idx + 1}. {crit.criterio}
                        </strong>
                        <span className="text-slate-600 text-[11px] block dark:text-[#b4b4c2]">{crit.descricao}</span>
                      </div>
                      <span className="font-bold text-slate-800 font-mono tabular-nums shrink-0 dark:text-[#dcdce4]">
                        {pontos(notaAtual)}/{crit.pesoMaximo}
                      </span>
                    </div>
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        disabled={!podeConcluir}
                        onClick={() => handleAtribuirNota(idx, 0)}
                        className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${
                          notaAtual === 0
                            ? 'bg-rose-100 text-rose-800 border border-rose-300 font-bold'
                            : 'bg-white border border-slate-200 text-slate-600 dark:bg-[#0b0b0f] dark:border-[#1b1b22] dark:text-[#b4b4c2]'
                        }`}
                      >
                        0
                      </button>
                      <button
                        type="button"
                        disabled={!podeConcluir}
                        onClick={() => handleAtribuirNota(idx, metade)}
                        className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${
                          notaAtual === metade
                            ? 'bg-amber-100 text-amber-900 border border-amber-300 font-bold dark:bg-amber-400/18 dark:text-[#facc15] dark:border-amber-400/35'
                            : 'bg-white border border-slate-200 text-slate-600 dark:bg-[#0b0b0f] dark:border-[#1b1b22] dark:text-[#b4b4c2]'
                        }`}
                      >
                        {pontos(metade)}
                      </button>
                      <button
                        type="button"
                        disabled={!podeConcluir}
                        onClick={() => handleAtribuirNota(idx, crit.pesoMaximo)}
                        className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${
                          notaAtual === crit.pesoMaximo
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35'
                            : 'bg-white border border-slate-200 text-slate-600 dark:bg-[#0b0b0f] dark:border-[#1b1b22] dark:text-[#b4b4c2]'
                        }`}
                      >
                        {crit.pesoMaximo}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs dark:bg-[#101016] dark:border-[#1b1b22]">
              <p role="status">
                {carregandoIA ? 'Aguarde o parecer da IA.'
                  : !avaliacaoOffline ? 'Escreva uma resposta própria e corrija a versão atual antes de concluir.'
                  : avaliacaoOffline.impedimento ?? (
                    <>
                      Nota para o histórico ({avaliacaoOffline.notasManuais ? 'sua nota' : avaliacaoIA ? 'IA' : 'automática'}):
                      <strong> {pontos(notaDaCorrecao(avaliacaoOffline, avaliacaoIA))} / {pesoTotalMaximo}</strong>
                    </>
                  )}
              </p>
              <p>A cobertura é uma estimativa de treino. Confira a exatidão do conteúdo com o espelho.</p>
            </div>

            <div className="flex items-center justify-end">
              {casoFinalizado ? (
                <span className="text-xs text-emerald-700 font-semibold inline-flex items-center gap-1.5 dark:text-emerald-300">
                  <CheckCircle className="w-4 h-4" /> Redação salva no histórico
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleConcluirCaso}
                  disabled={!podeConcluir}
                  className="px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-40 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Salvar no histórico e concluir{recompensa && ' (+100 XP)'}</span>
                </button>
              )}
            </div>

            {espelhoAberto && (
              <div className="pt-4 border-t border-slate-200 text-xs space-y-2 dark:border-[#1b1b22]">
                <span className="font-bold text-slate-900 flex items-center gap-1.5 text-sm dark:text-[#e6e6eb]">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-300" />
                  Resposta de referência
                </span>
                <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl text-slate-800 whitespace-pre-line leading-relaxed font-serif text-xs dark:bg-emerald-500/12 dark:border-emerald-500/35 dark:text-[#dcdce4]">
                  {casoAtual.padraoRespostaOficial}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Histórico Persistente de Redações Corrigidas */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-[#1b1b22]">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 dark:text-[#e6e6eb]">
            <History className="w-4 h-4 text-slate-700 dark:text-[#cfcfd8]" />
            Respostas salvas ({historicoDiscursivas.length})
          </h2>
        </div>

        {historicoDiscursivas.length === 0 ? (
          <p className="text-xs text-slate-500 py-3 dark:text-[#9898a6]">
            Nenhuma resposta corrigida ainda. Escreva a primeira acima e toque em <strong>Corrigir</strong>.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 text-xs dark:divide-[#1b1b22]">
            {historicoDiscursivas.map((item) => (
              <div
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <strong className="text-slate-900 block truncate dark:text-[#e6e6eb]">{item.casoTitulo}</strong>
                  <span className="text-[11px] text-slate-500 font-mono dark:text-[#9898a6]">
                    {new Date(item.dataIso).toLocaleDateString('pt-BR')} · ~{item.contagemLinhas} linhas ·{' '}
                    {item.avaliacaoIA ? 'correção automática e IA' : 'correção automática'}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                    {pontos(item.notaFinal)}/{item.pesoMaximo}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCarregarDoHistorico(item)}
                    className="px-2.5 py-1 text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-md cursor-pointer dark:text-[#f97316] dark:bg-orange-500/12 dark:hover:bg-orange-500/20"
                  >
                    Reabrir
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (registroSalvoId === item.id) {
                        editarTexto(textoRedacao);
                        setRegistroSalvoId(undefined);
                      }
                      removerDiscursiva(item.id);
                    }}
                    aria-label="Excluir redação salva"
                    className="p-1 text-slate-500 hover:text-rose-600 cursor-pointer dark:text-[#9898a6]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
