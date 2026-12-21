import React, { useState, useEffect, useMemo, useRef, useLayoutEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
import { CASOS_DISCURSIVOS, ProvaDiscursivaCaso } from '../data/discursivas';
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
  const { concursoAtivo } = useApp();
  return <LaboratorioDiscursiva key={concursoAtivo.id} />;
};

const LaboratorioDiscursiva: React.FC = () => {
  const {
    concursoAtivo,
    adicionarXP,
    historicoXP,
    historicoDiscursivas,
    salvarDiscursiva,
    removerDiscursiva,
  } = useApp();

  const [mostrarTodasCarreiras, setMostrarTodasCarreiras] = useState(false);
  const daCarreira = useMemo(() => {
    const casos = CASOS_DISCURSIVOS.filter(c => c.concursoId === concursoAtivo.id);
    return casos.length ? casos : CASOS_DISCURSIVOS;
  }, [concursoAtivo.id]);
  const casosDisponiveis = mostrarTodasCarreiras ? CASOS_DISCURSIVOS : daCarreira;
  const [casoId, setCasoId] = useState(daCarreira[0].id);
  const casoAtual = casosDisponiveis.find(c => c.id === casoId) ?? casosDisponiveis[0];
  const concursoCaso = CONCURSOS_DATA.find(c => c.id === casoAtual.concursoId)!;
  const faixa = faixaLinhasDiscursiva(casoAtual);

  const [textoRedacao, setTextoRedacao] = useState('');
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

  const editarTexto = (texto: string) => {
    cancelarIA();
    setTextoRedacao(texto);
    setAvaliacaoOffline(null);
    setAvaliacaoIA(undefined);
    setCasoFinalizado(false);
  };

  const abrirCaso = (caso: ProvaDiscursivaCaso, registro?: RegistroDiscursivaSalva) => {
    if (caso.id === casoAtual.id && !registro) return;
    setCasoId(caso.id);
    setRegistroSalvoId(registro?.id);
    editarTexto(registro?.texto ?? '');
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

  const alternarFiltro = () => {
    if (mostrarTodasCarreiras && !daCarreira.some(c => c.id === casoAtual.id)) {
      abrirCaso(daCarreira[0]);
    }
    setMostrarTodasCarreiras(!mostrarTodasCarreiras);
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
    if (offline.impedimento) return;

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
        setErroIA(typeof data.error === 'string' ? data.error : 'Parecer indisponível. Confira o diagnóstico offline.');
        return;
      }
      setAvaliacaoIA(data.avaliacao);
      salvar(offline, data.avaliacao);
    } catch {
      if (!controle.signal.aborted) {
        setErroIA('Não foi possível obter o parecer da IA. Confira o diagnóstico offline.');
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
    const caso = CASOS_DISCURSIVOS.find(c => c.id === item.casoId);
    if (!caso) return;
    if (!daCarreira.some(c => c.id === caso.id)) setMostrarTodasCarreiras(true);
    abrirCaso(caso, item);
  };

  const minutos = Math.floor(tempoRestanteSegundos / 60);
  const segundos = tempoRestanteSegundos % 60;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-3 dark:border-[#1b1b22]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1 dark:text-[#9898a6]">
            <span>Prova Discursiva & Corretor Ativo</span>
            <span aria-hidden="true">·</span>
            <span>Motor Offline Instantâneo + Avaliação Profunda IA Opcional</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700 dark:text-[#cfcfd8]">{concursoCaso.sigla}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
            Laboratório de Redação & Corretor de Discursivas
          </h1>
        </div>

        <button
          type="button"
          onClick={alternarFiltro}
          className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer self-start md:self-auto dark:text-[#cfcfd8] dark:bg-[#0b0b0f] dark:border-[#23232c] dark:hover:bg-[#15151d]"
        >
          {mostrarTodasCarreiras
            ? `Filtrar temas de ${concursoAtivo.sigla}`
            : `Ver todos os ${CASOS_DISCURSIVOS.length} casos (${new Set(CASOS_DISCURSIVOS.map((c) => c.concursoId)).size} carreiras)`}
        </button>
      </div>

      {/* Seletor de Temas de Casos Práticos */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-700 mr-1 flex items-center gap-1.5 dark:text-[#cfcfd8]">
          <BookOpen className="w-3.5 h-3.5" /> Caso Prático ({casosDisponiveis.length}):
        </span>
        {casosDisponiveis.map((caso, idx) => (
          <button
            key={caso.id}
            type="button"
            onClick={() => abrirCaso(caso)}
            aria-pressed={caso.id === casoAtual.id}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              caso.id === casoAtual.id
                ? 'bg-orange-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-[#0b0b0f] dark:border-[#1b1b22] dark:text-[#cfcfd8] dark:hover:bg-[#15151d]'
            }`}
          >
            Tema {idx + 1}: {caso.titulo.length > 36 ? `${caso.titulo.substring(0, 36)}...` : caso.titulo}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Coluna 1: Proposta, Cronômetro e Folha de Resposta */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-orange-700 dark:text-[#f97316]">Estudo de caso</span>
              <span className="text-slate-500 font-mono tabular-nums dark:text-[#9898a6]">
                Pontuação Máxima: {pesoTotalMaximo}.0 pts
              </span>
            </div>

            <h3 className="font-bold text-slate-900 text-base dark:text-[#e6e6eb]">{casoAtual.titulo}</h3>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-800 leading-relaxed font-serif dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#dcdce4]">
              <strong className="font-sans text-slate-900 block mb-1 dark:text-[#e6e6eb]">Situação Hipotética Fática:</strong>
              {casoAtual.contextoCasoPratico}
            </div>

            <div className="bg-orange-600 text-white p-4 rounded-lg text-xs space-y-1.5">
              <strong className="text-amber-400 block font-semibold">Comando da Prova:</strong>
              <p className="whitespace-pre-line leading-relaxed text-slate-200 font-sans">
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
                Esqueleto Guiado por Parágrafo + Banco de Conectivos
              </div>
              <div className="flex items-center gap-2">
                {confirmandoEsqueleto ? (
                  <>
                    <span className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">
                      Substituir rascunho atual?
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
                    Inserir Estrutura Base
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEsqueletoAberto((prev) => !prev)}
                  className="px-2.5 py-1 text-[11px] font-semibold rounded-lg border border-slate-200 dark:border-[#23232c] text-slate-700 dark:text-[#cfcfd8] hover:bg-slate-50 dark:hover:bg-[#14141c] cursor-pointer"
                >
                  {esqueletoAberto ? 'Ocultar Guia' : 'Abrir Guia'}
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
                        <span className="text-[10px] font-mono text-orange-700 dark:text-[#facc15]">
                          {faixa.max < 30 ? `Total de ${faixa.descricao}` : p.linhasSugeridas}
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
                    Clique em um conectivo para inserir no seu texto:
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
                  <PenTool className="w-3.5 h-3.5" /> Folha Definitiva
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
                  <span>Corrigir Agora (Offline)</span>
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
                  <span>{carregandoIA ? 'Avaliando com IA...' : 'Avaliação Profunda IA'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setEspelhoAberto(!espelhoAberto)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#cfcfd8] dark:bg-[#0b0b0f] dark:border-[#23232c] dark:hover:bg-[#15151d]"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{espelhoAberto ? 'Ocultar Espelho' : 'Ver Espelho'}</span>
              </button>
            </div>

            {erroIA && (
              <div
                role="alert"
                className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed dark:bg-amber-400/10 dark:border-amber-400/35 dark:text-[#facc15]"
              >
                <strong>Aviso da Avaliação IA: </strong>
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
                    Corretor Determinístico 100% Offline
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm dark:text-[#e6e6eb]">
                    Cobertura de termos e estrutura do texto
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 uppercase font-mono block dark:text-[#9898a6]">
                    Estimativa offline
                  </span>
                  <span className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                    {avaliacaoOffline.notaLiquidaCebraspeEstimada.toFixed(1)} / {pesoTotalMaximo}.0
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs bg-slate-50 border border-slate-100 rounded-lg p-3 dark:bg-[#101016] dark:border-[#1b1b22]">
                <div>
                  <span className="text-[10px] text-slate-500 block dark:text-[#9898a6]">Grade estimada</span>
                  <strong className="font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                    {avaliacaoOffline.notaConteudoEstimada.toFixed(1)} pts
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block dark:text-[#9898a6]">Alertas de estrutura</span>
                  <strong className="font-mono tabular-nums text-amber-800 dark:text-[#facc15]">
                    {avaliacaoOffline.desviosEstruturaisEstimados}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block dark:text-[#9898a6]">Conectivos Coesivos</span>
                  <strong className="font-mono tabular-nums text-orange-700 dark:text-[#f97316]">
                    {avaliacaoOffline.conectivosEncontrados.length}
                  </strong>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{avaliacaoOffline.resumoGeral}</p>

              {/* Alertas Linguísticos e Estruturais */}
              {avaliacaoOffline.alertasLinguisticos.length > 0 && (
                <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-xs space-y-1 dark:bg-amber-400/10 dark:border-amber-400/35">
                  <strong className="text-amber-950 block dark:text-[#facc15]">Pontos de Atenção Estrutural:</strong>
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
                        Quesito #{diag.criterioIndex + 1}: {diag.criterio}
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
                          ? '● COBERTO'
                          : diag.status === 'PARCIAL'
                          ? '▲ PARCIAL'
                          : '■ AUSENTE'}{' '}
                        ({diag.notaSugerida.toFixed(1)}/{diag.pesoMaximo})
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
                  {avaliacaoIA.notaFinalSugerida.toFixed(1)} / {pesoTotalMaximo}.0
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{avaliacaoIA.parecerExaminador}</p>
              {avaliacaoIA.pontosFortes.length > 0 && (
                <div>
                  <strong className="text-emerald-800 block mb-0.5 dark:text-emerald-300">Pontos Fortes:</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-[#cfcfd8]">
                    {avaliacaoIA.pontosFortes.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
              {avaliacaoIA.lacunasConteudo.length > 0 && (
                <div>
                  <strong className="text-rose-800 block mb-0.5 dark:text-rose-300">Lacunas de Conteúdo:</strong>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-[#cfcfd8]">
                    {avaliacaoIA.lacunasConteudo.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </div>
              )}
              {avaliacaoIA.sugestoesReescrita.length > 0 && (
                <div>
                  <strong className="text-orange-800 block mb-0.5 dark:text-[#f97316]">Sugestões de Reescrita:</strong>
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
                <span className="text-[10px] text-slate-500 uppercase font-mono block dark:text-[#9898a6]">Nota Grade</span>
                <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                  {notaTotalObtida.toFixed(1)} / {pesoTotalMaximo}.0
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
                          Quesito #{idx + 1}: {crit.criterio}
                        </strong>
                        <span className="text-slate-600 text-[11px] block dark:text-[#b4b4c2]">{crit.descricao}</span>
                      </div>
                      <span className="font-bold text-slate-800 font-mono tabular-nums shrink-0 dark:text-[#dcdce4]">
                        {notaAtual.toFixed(1)}/{crit.pesoMaximo}.0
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
                        0.0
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
                        {metade.toFixed(1)}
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
                        {crit.pesoMaximo}.0
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs dark:bg-[#101016] dark:border-[#1b1b22]">
              <p role="status">
                {carregandoIA ? 'Aguarde o parecer da IA ou use a correção offline.'
                  : !avaliacaoOffline ? 'Escreva uma resposta própria e corrija a versão atual antes de concluir.'
                  : avaliacaoOffline.impedimento ?? (
                    <>
                      Nota para o histórico ({avaliacaoOffline.notasManuais ? 'manual' : avaliacaoIA ? 'IA' : 'offline'}):
                      <strong> {notaDaCorrecao(avaliacaoOffline, avaliacaoIA).toFixed(1)} / {pesoTotalMaximo}</strong>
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
            Histórico de Redações & Discursivas Salvas ({historicoDiscursivas.length})
          </h2>
          <span className="text-xs text-slate-500 dark:text-[#9898a6]">Salvo offline e incluído no backup JSON</span>
        </div>

        {historicoDiscursivas.length === 0 ? (
          <p className="text-xs text-slate-500 py-3 dark:text-[#9898a6]">
            Nenhuma redação corrigida ainda. Escreva sua primeira discursiva acima e clique em <strong>Corrigir Agora (Offline)</strong> para registrar sua evolução de notas.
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
                    {item.avaliacaoIA ? 'Corrigida Offline + IA' : 'Corrigida Offline'}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                    {item.notaFinal.toFixed(1)}/{item.pesoMaximo}.0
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
