import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { calcularProntidaoPreparacao } from '../utils/readiness';
import {
  ROTULOS_TIPO_ERRO,
  calcularMetricasReaisProntidao,
} from '../utils/studyAnalytics';
import {
  Download,
  Upload,
  RotateCcw,
  BookOpen,
  PieChart,
  Target,
  Award,
  Trash2,
  AlertCircle,
  X,
  Scale,
  BookOpenText,
  PenTool,
  CalendarClock,
  ShieldCheck,
  ArrowRight,
  ListChecks,
} from 'lucide-react';
import { MedalIcon } from './MedalIcon';
import { MetasSemanaisCard } from './MetasSemanaisCard';
import type { resumoPainel } from '../utils/resumoPainel';
import { prepararPacoteOffline, type PacoteOffline } from '../utils/pacotesOffline';
import { gerarCronogramaSemanalAdaptativo } from '../utils/cronogramaEngine';
import { avaliarDesempenhoTAF } from '../utils/tafEngine';
import { calcularEstatisticasEditalVerticalizado } from '../utils/editalLinks';
import { NIVEIS_DEFINICAO } from '../utils/gamification';

declare const __RESUMO_PAINEL__: typeof resumoPainel;

const PerformanceChartsSection = React.lazy(() =>
  import('./PerformanceChartsSection').then(({ PerformanceChartsSection }) => ({ default: PerformanceChartsSection }))
);

function GraficosAoRolar(props: React.ComponentProps<typeof PerformanceChartsSection>) {
  const secao = React.useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    if (!secao.current || typeof IntersectionObserver === 'undefined') {
      setVisivel(true);
      return;
    }
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVisivel(true);
        observador.disconnect();
      }
    }, { rootMargin: '200px' });
    observador.observe(secao.current);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={secao} className="min-h-52">
      {visivel && (
        <React.Suspense fallback={<p role="status">Carregando gráficos…</p>}>
          <PerformanceChartsSection {...props} />
        </React.Suspense>
      )}
    </div>
  );
}

function PacotesOffline() {
  const [ativo, setAtivo] = useState<PacoteOffline | null>(null);
  const [aviso, setAviso] = useState('');

  async function preparar(pacote: PacoteOffline) {
    if (!navigator.serviceWorker.controller) {
      setAviso('A instalação ainda está em andamento. Recarregue a página e tente novamente.');
      return;
    }
    setAtivo(pacote);
    setAviso('Preparando arquivos…');
    try {
      await prepararPacoteOffline(pacote);
      setAviso(`${pacote === 'estudo' ? 'Módulos baixados' : 'Imagens baixadas'}. Mantenha esta sessão aberta para estudar sem conexão.`);
    } catch {
      setAviso('Não foi possível concluir. Verifique a conexão e o espaço disponível e tente novamente.');
    } finally {
      setAtivo(null);
    }
  }

  return (
    <details className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700">
      <summary className="font-semibold cursor-pointer">Preparar esta sessão para estudar sem conexão</summary>
      <p className="mt-2">Baixe os módulos e, para questões com figuras, as imagens. Ao reabrir ou atualizar o aplicativo, você precisará de internet para validar seu acesso.</p>
      <div className="flex flex-wrap items-center gap-2 mt-2">
        {(['estudo', 'provas'] as const).map((pacote) => (
          <button
            key={pacote}
            type="button"
            disabled={ativo !== null}
            onClick={() => preparar(pacote)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-semibold cursor-pointer disabled:opacity-60"
          >
            {pacote === 'estudo' ? 'Baixar módulos de estudo' : 'Baixar imagens das provas'}
          </button>
        ))}
        <span role="status">{aviso}</span>
      </div>
    </details>
  );
}

export const PerformanceDashboard: React.FC = () => {
  const {
    concursoAtivo,
    tentativas,
    todasQuestoes,
    estatisticas,
    topicosEstudados,
    setAbaAtiva,
    exportarDadosJson,
    importarDadosJson,
    reiniciarProgresso,
    xpTotal,
    nivelUsuario,
    medalhas,
    historicoXP,
    progressoLeiSeca,
    historicoDiscursivas,
    estadoCronograma,
    estadoTAF,
    metadadosBackup,
    itensRevisao,
    setSimuladoPreset,
    editalVerticalizado,
  } = useApp();

  const [importJsonTexto, setImportJsonTexto] = useState('');
  const [modalImportAberto, setModalImportAberto] = useState(false);
  const [modalResetAberto, setModalResetAberto] = useState(false);
  const [erroImportacao, setErroImportacao] = useState<string | null>(null);
  const [mensagemSucesso, setMensagemSucesso] = useState('');

  useEffect(() => {
    if (!modalImportAberto && !modalResetAberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalImportAberto(false);
        setModalResetAberto(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalImportAberto, modalResetAberto]);

  // Total de tópicos no edital ativo
  const totalTopicosEdital = concursoAtivo.disciplinas.reduce(
    (acc, d) => acc + d.topicos.length,
    0
  );

  let topicosLidos = 0;
  let topicosPraticados = 0;
  let topicosRevisados = 0;
  let topicosDominados = 0;

  Object.values(topicosEstudados).forEach((status) => {
    if (status === 'LIDO') topicosLidos++;
    if (status === 'PRATICADO') topicosPraticados++;
    if (status === 'REVISADO') topicosRevisados++;
    if (status === 'DOMINADO') topicosDominados++;
  });

  const metricasReais = useMemo(
    () =>
      calcularMetricasReaisProntidao({
        tentativas,
        todasQuestoes,
        historicoXP,
      }),
    [tentativas, todasQuestoes, historicoXP]
  );

  const prontidao = calcularProntidaoPreparacao({
    totalTopicosEdital,
    topicosLidos,
    topicosPraticados,
    topicosRevisados,
    topicosDominados,
    questoesTotaisResolvidas: estatisticas.totalResolvidas,
    questoesAcertadas: estatisticas.totalAcertos,
    questoesDificeisResolvidas: metricasReais.questoesDificeisResolvidas,
    questoesDificeisAcertadas: metricasReais.questoesDificeisAcertadas,
    simuladosCompletados: metricasReais.simuladosCompletados,
  });

  const resumoAutonomia = useMemo(() => {
    const { diplomas, cadernos } = __RESUMO_PAINEL__;
    const diplomasCarreira = diplomas.filter((d) =>
      d.concursosAlvo.includes(concursoAtivo.id)
    );
    const totalArtigosCarreira = diplomasCarreira.reduce((acc, d) => acc + d.artigos.length, 0);
    const lidosSet = new Set(progressoLeiSeca.artigosLidos);
    const artigosLidosCarreira = diplomasCarreira.reduce(
      (acc, d) => acc + d.artigos.filter((id) => lidosSet.has(id)).length,
      0
    );

    const cadernoCarreira =
      cadernos.find((c) => c.concursoId === concursoAtivo.id) || cadernos[0];

    const discursivasCarreira = historicoDiscursivas.filter(
      (h) => h.concursoId === concursoAtivo.id
    );
    const ultimaDiscursiva = discursivasCarreira[0] || historicoDiscursivas[0] || null;

    const cronograma = gerarCronogramaSemanalAdaptativo({
      concurso: concursoAtivo,
      config: estadoCronograma.config,
      tentativas,
      todasQuestoes,
      itensRevisao,
      progressoLeiSeca,
    });
    const hoje = new Date();
    const hojeIso = cronograma.datasPorDia[hoje.getDay()];
    const blocosHoje = cronograma.blocosPorDia[hoje.getDay()] || [];
    const concluidosHojeSet = new Set(estadoCronograma.blocosConcluidosPorData[hojeIso] || []);
    const blocosHojeTotal = blocosHoje.length;
    const blocosHojeConcluidos = blocosHoje.filter((b) => concluidosHojeSet.has(b.id)).length;

    const resumoTAF = avaliarDesempenhoTAF({
      concursoId: concursoAtivo.id,
      sexo: estadoTAF.sexo,
      registros: estadoTAF.registros,
    });
    const percentualTAF = Math.round(
      (resumoTAF.totalAptos / Math.max(1, resumoTAF.totalExercicios)) * 100
    );

    const diasDesdeBackup = metadadosBackup.ultimoBackupIso
      ? Math.floor(
          (Date.now() - new Date(metadadosBackup.ultimoBackupIso).getTime()) / (1000 * 3600 * 24)
        )
      : null;

    const statsEdital = calcularEstatisticasEditalVerticalizado(concursoAtivo, editalVerticalizado);

    return {
      totalArtigosCarreira,
      artigosLidosCarreira,
      cadernoCarreira,
      totalDiscursivas: historicoDiscursivas.length,
      ultimaDiscursiva,
      blocosHojeTotal,
      blocosHojeConcluidos,
      resumoTAF,
      percentualTAF,
      diasDesdeBackup,
      statsEdital,
    };
  }, [
    concursoAtivo,
    progressoLeiSeca,
    historicoDiscursivas,
    tentativas,
    todasQuestoes,
    itensRevisao,
    estadoCronograma,
    estadoTAF,
    metadadosBackup,
    editalVerticalizado,
  ]);

  const handleDownloadBackup = () => {
    const jsonStr = exportarDadosJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_estudos_concurso_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMensagemSucesso('Backup offline v3 baixado com sucesso (questões, Lei Seca, discursivas, cronograma e TAF).');
    setTimeout(() => setMensagemSucesso(''), 4000);
  };

  const handleCarregarArquivoBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImportJsonTexto(String(reader.result || ''));
      setErroImportacao(null);
    };
    reader.readAsText(arquivo);
  };

  const handleImportar = () => {
    if (!importJsonTexto.trim()) {
      setErroImportacao('Cole o conteúdo JSON ou selecione um arquivo de backup antes de restaurar.');
      return;
    }

    if (importarDadosJson(importJsonTexto)) {
      setMensagemSucesso('Dados restaurados com sucesso!');
      setErroImportacao(null);
      setModalImportAberto(false);
      setImportJsonTexto('');
      setTimeout(() => setMensagemSucesso(''), 4000);
    } else {
      setErroImportacao(
        'Arquivo JSON inválido ou incompatível com o backup do MetaConcursos. Verifique o arquivo selecionado.'
      );
    }
  };

  const handleConfirmarReset = () => {
    reiniciarProgresso();
    setModalResetAberto(false);
    setMensagemSucesso('Progresso local zerado. A nuvem será atualizada na sincronização.');
    setTimeout(() => setMensagemSucesso(''), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Header do Dashboard */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>{concursoAtivo.nome}</span>
            <span aria-hidden="true">·</span>
            <span>{concursoAtivo.cargo}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Painel de Desempenho & Prontidão
          </h1>
        </div>

        {/* Ações de Backup & Exportação */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="px-3 py-1.5 font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Exportar Backup
          </button>
          <button
            type="button"
            onClick={() => {
              setErroImportacao(null);
              setModalImportAberto(true);
            }}
            className="px-3 py-1.5 font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" /> Restaurar
          </button>
          <button
            type="button"
            onClick={() => setModalResetAberto(true)}
            className="px-3 py-1.5 font-semibold text-rose-700 bg-white border border-rose-200 hover:bg-rose-50 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Zerar Dados
          </button>
        </div>
      </div>

      {mensagemSucesso && (
        <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-950 p-3 rounded-lg text-xs font-semibold">
          {mensagemSucesso}
        </div>
      )}

      {/* Faixa de Saúde do Backup Offline Local */}
      <div
        className={`rounded-xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
          metadadosBackup.alteracoesDesdeBackup >= 15 ||
          (resumoAutonomia.diasDesdeBackup !== null && resumoAutonomia.diasDesdeBackup >= 7)
            ? 'bg-amber-50 border-amber-200 text-amber-950'
            : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}
      >
        <div className="flex items-start sm:items-center gap-2.5">
          <ShieldCheck
            className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
              metadadosBackup.alteracoesDesdeBackup >= 15 ? 'text-amber-700' : 'text-emerald-700'
            }`}
          />
          <div>
            <span className="font-semibold text-slate-900">
              Cofre 100% Offline Local:
            </span>{' '}
            {metadadosBackup.ultimoBackupIso ? (
              <span>
                Último backup em{' '}
                <strong className="font-mono tabular-nums">
                  {new Date(metadadosBackup.ultimoBackupIso).toLocaleDateString('pt-BR')}
                </strong>
                .
              </span>
            ) : (
              <span>Nenhum arquivo de backup exportado ainda.</span>
            )}{' '}
            <span className="font-mono tabular-nums font-semibold">
              {metadadosBackup.alteracoesDesdeBackup}
            </span>{' '}
            {metadadosBackup.alteracoesDesdeBackup === 1
              ? 'alteração nova desde o último backup.'
              : 'alterações novas desde o último backup.'}
          </div>
        </div>
        <button
          type="button"
          onClick={handleDownloadBackup}
          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Baixar Backup Agora</span>
        </button>
      </div>

      {import.meta.env.PROD && 'serviceWorker' in navigator && <PacotesOffline />}

      {/* Central de Preparação Autônoma (5 Pilares) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <button
          type="button"
          onClick={() => setAbaAtiva('edital')}
          className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-4 shadow-xs transition-all group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 rounded-lg bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <ListChecks className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 transition-colors" />
          </div>
          <div className="text-xs font-bold text-slate-900">Edital Verticalizado</div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono tabular-nums">
            {resumoAutonomia.statsEdital.percentualGeral}% · {resumoAutonomia.statsEdital.totalSubitens} subitens
          </div>
        </button>

        <button
          type="button"
          onClick={() => setAbaAtiva('lei-seca')}
          className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-4 shadow-xs transition-all group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 rounded-lg bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Scale className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 transition-colors" />
          </div>
          <div className="text-xs font-bold text-slate-900">Vade Mecum & Lei Seca</div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono tabular-nums">
            {resumoAutonomia.artigosLidosCarreira}/{resumoAutonomia.totalArtigosCarreira} artigos lidos ·{' '}
            {progressoLeiSeca.acertosLacunasTotal} lacunas
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setSimuladoPreset({ cadernoCompletoId: resumoAutonomia.cadernoCarreira.id });
            setAbaAtiva('simulado');
          }}
          className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-4 shadow-xs transition-all group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 rounded-lg bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <BookOpenText className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 transition-colors" />
          </div>
          <div className="text-xs font-bold text-slate-900">Caderno Longo Split-Screen</div>
          <div className="text-[11px] text-slate-500 mt-1 truncate">
            {resumoAutonomia.cadernoCarreira.banca} · {resumoAutonomia.cadernoCarreira.totalItens} itens
          </div>
        </button>

        <button
          type="button"
          onClick={() => setAbaAtiva('discursiva')}
          className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-4 shadow-xs transition-all group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 rounded-lg bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <PenTool className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 transition-colors" />
          </div>
          <div className="text-xs font-bold text-slate-900">Corretor de Discursiva</div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono tabular-nums">
            {resumoAutonomia.totalDiscursivas} redações salvas
            {resumoAutonomia.ultimaDiscursiva
              ? ` · Última: ${resumoAutonomia.ultimaDiscursiva.notaFinal}/${resumoAutonomia.ultimaDiscursiva.pesoMaximo}`
              : ''}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setAbaAtiva('cronograma')}
          className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-4 shadow-xs transition-all group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 rounded-lg bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <CalendarClock className="w-4 h-4" />
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 transition-colors" />
          </div>
          <div className="text-xs font-bold text-slate-900">Cronograma & TAF ({estadoTAF.sexo === 'MASCULINO' ? 'Masc.' : 'Fem.'})</div>
          <div className="text-[11px] text-slate-500 mt-1 font-mono tabular-nums">
            {resumoAutonomia.blocosHojeTotal > 0
              ? `Hoje: ${resumoAutonomia.blocosHojeConcluidos}/${resumoAutonomia.blocosHojeTotal} blocos`
              : 'Hoje: Descanso'} · TAF {resumoAutonomia.percentualTAF}%
          </div>
        </button>
      </div>

      {/* Seção 1: Índice de Prontidão (Readiness Score) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Avaliação de Evidências Reais
            </span>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-4xl font-extrabold text-slate-900 tabular-nums">
                {prontidao.indiceGeralProntidao}%
              </span>
              <span className="text-sm font-semibold text-indigo-700">
                · Nível: {prontidao.nivelClassificacao}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-2 max-w-2xl leading-relaxed">
              {prontidao.diagnosticoPedagogico}
            </p>
          </div>

          <div className="text-right text-xs text-slate-500 shrink-0">
            <span className="block font-medium text-slate-700">Confiabilidade Estatística:</span>
            <span className="text-indigo-800 font-semibold">{prontidao.grauConfiancaEstatistica}</span>
          </div>
        </div>

        {/* 4 Barras de Composição */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs pt-2">
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100">
            <span className="text-slate-500 block mb-1">Cobertura do Edital</span>
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="font-bold text-slate-900 text-base tabular-nums">
                {prontidao.coberturaEditalPercentual}%
              </span>
              <span className="text-[11px] text-slate-400">
                {topicosPraticados + topicosDominados} de {totalTopicosEdital} tópicos
              </span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-slate-900 h-full rounded-full"
                style={{ width: `${prontidao.coberturaEditalPercentual}%` }}
              />
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100">
            <span className="text-slate-500 block mb-1">Aproveitamento Global</span>
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="font-bold text-slate-900 text-base tabular-nums">
                {estatisticas.totalResolvidas > 0
                  ? Math.round((estatisticas.totalAcertos / estatisticas.totalResolvidas) * 100)
                  : 0}%
              </span>
              <span className="text-[11px] text-slate-400">
                {estatisticas.totalAcertos} acertos / {estatisticas.totalResolvidas} questões
              </span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full"
                style={{
                  width: `${estatisticas.totalResolvidas > 0 ? (estatisticas.totalAcertos / estatisticas.totalResolvidas) * 100 : 0}%`,
                }}
              />
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100">
            <span className="text-slate-500 block mb-1">Estabilidade de Retenção</span>
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="font-bold text-slate-900 text-base tabular-nums">
                {prontidao.estabilidadeRetencao}%
              </span>
              <span className="text-[11px] text-slate-400">revisões em dia</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full"
                style={{ width: `${prontidao.estabilidadeRetencao}%` }}
              />
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100">
            <span className="text-slate-500 block mb-1">Tempo Médio / Questão</span>
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="font-bold text-slate-900 text-base tabular-nums">
                {estatisticas.tempoMedioSegundos}s
              </span>
              <span className="text-[11px] text-slate-400">
                meta: &lt;120s
              </span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  estatisticas.tempoMedioSegundos <= 120 ? 'bg-emerald-600' : 'bg-amber-600'
                }`}
                style={{
                  width: `${Math.min(100, (estatisticas.tempoMedioSegundos / 180) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Aviso de Limites Metodológicos (Obrigatório pela Seção 11 do prompt) */}
        <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-[11px] text-amber-900 leading-relaxed">
          <strong>Aviso Metodológico: </strong>
          {prontidao.limitesEstimativaAviso.replace(/^Aviso metodológico:\s*/i, '')}
        </div>
      </div>

      {/* Seção 1.5: Gráficos de Evolução Temporal (Recharts) */}
      <GraficosAoRolar
        tentativas={tentativas}
        onIrParaQuestoes={() => setAbaAtiva('questoes')}
      />

      {/* Seção 2: Metas Semanais & Diárias (com barras de progresso circulares) */}
      <MetasSemanaisCard />

      {/* Seção 3: Sistema de Nível, XP & Gamificação Pedagógica */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 dark:from-orange-600 dark:to-amber-500 text-white dark:text-zinc-950 flex flex-col items-center justify-center font-extrabold shadow-sm shrink-0">
              <span className="text-[10px] uppercase font-semibold text-indigo-200 dark:text-zinc-900 tracking-wider">Nível</span>
              <span className="text-xl tabular-nums leading-none">{nivelUsuario.nivel}</span>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h2 className="text-lg font-bold text-slate-900">{nivelUsuario.titulo}</h2>
                <span className="text-xs font-semibold font-mono text-emerald-700 tabular-nums">
                  · {xpTotal.toLocaleString('pt-BR')} XP Total
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Evolução contínua baseada em acertos de questões, revisões ativas e conclusão de lições.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end justify-center text-xs text-slate-500">
            {nivelUsuario.xpProximoNivel ? (
              <>
                <span className="text-slate-700 font-semibold">
                  Próximo Nível: <span className="text-slate-900 font-bold">{nivelUsuario.nivel + 1}</span>
                </span>
                <span className="text-[11px] text-slate-500">
                  Faltam {Math.max(0, nivelUsuario.xpProximoNivel - nivelUsuario.xpAtual)} XP ({nivelUsuario.progressoNivelPercentual}% concluído)
                </span>
              </>
            ) : (
              <span className="text-amber-800 font-bold bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                ★ Nível Máximo de Maestria Atingido
              </span>
            )}
          </div>
        </div>

        {/* Trilha de Patentes Militares & Progresso */}
        {(() => {
          const proxNivel = NIVEIS_DEFINICAO.find((n) => n.nivel === nivelUsuario.nivel + 1);
          const faltaXP = Math.max(0, nivelUsuario.xpProximoNivel - nivelUsuario.xpAtual);
          return (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>
                    {proxNivel
                      ? `Promoção para ${proxNivel.titulo} (Patente ${proxNivel.nivel}/12)`
                      : 'Patente Máxima: Coronel'}
                  </span>
                  <span className="tabular-nums font-mono text-indigo-700">
                    {nivelUsuario.progressoNivelPercentual}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="bg-gradient-to-r from-emerald-600 via-indigo-600 to-slate-900 dark:from-orange-600 dark:via-orange-500 dark:to-yellow-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${nivelUsuario.progressoNivelPercentual}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
                  <span>{nivelUsuario.titulo} ({nivelUsuario.xpMinimoNivelAtual.toLocaleString('pt-BR')} XP)</span>
                  <span>
                    {proxNivel
                      ? `${proxNivel.titulo} (${proxNivel.xpMin.toLocaleString('pt-BR')} XP · faltam ${faltaXP.toLocaleString('pt-BR')} XP)`
                      : `${nivelUsuario.xpProximoNivel.toLocaleString('pt-BR')} XP`}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
                {NIVEIS_DEFINICAO.map((patente) => {
                  const alcancada = nivelUsuario.nivel > patente.nivel;
                  const atual = nivelUsuario.nivel === patente.nivel;
                  return (
                    <div
                      key={patente.nivel}
                      className={`px-2 py-1.5 rounded-lg border text-[10px] leading-tight transition-colors ${
                        atual
                          ? 'bg-slate-900 text-white border-slate-900 font-bold'
                          : alcancada
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-200 font-semibold'
                          : 'bg-slate-50 text-slate-500 border-slate-200'
                      }`}
                    >
                      <div className="font-mono tabular-nums opacity-75">#{patente.nivel}</div>
                      <div className="truncate">{patente.titulo}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Quadro de Medalhas & Conquistas */}
        <div className="pt-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                Medalhas & Distintivos de Mérito
              </h3>
              <p className="text-xs text-slate-500">
                Desbloqueie distintivos resolvendo questões, completando lições e mantendo revisões ativas.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span className="text-slate-900 font-bold">
                {medalhas.filter((m) => m.desbloqueada).length} de {medalhas.length}
              </span>
              <span>desbloqueadas</span>
            </div>
          </div>

          {/* Grid de Medalhas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {medalhas.map((medalha) => {
              const progresso = Math.min(100, Math.round((medalha.progressoAtual / medalha.metaProgresso) * 100));

              return (
                <div
                  key={medalha.id}
                  className={`p-4 rounded-xl border transition-all text-xs flex flex-col justify-between ${
                    medalha.desbloqueada
                      ? 'bg-gradient-to-br from-emerald-50/70 to-white dark:from-orange-950/35 dark:to-[#111115] border-emerald-300 dark:border-amber-500/50 shadow-xs ring-1 ring-emerald-200/50 dark:ring-orange-500/30'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        medalha.desbloqueada
                          ? 'bg-amber-50 text-amber-600 border border-amber-300'
                          : 'bg-slate-200 text-slate-400 border border-slate-300 opacity-60'
                      }`}
                    >
                      <MedalIcon nomeIcone={medalha.icone} desbloqueada={medalha.desbloqueada} />
                    </div>
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-bold truncate ${medalha.desbloqueada ? 'text-slate-900' : 'text-slate-600'}`}>
                          {medalha.titulo}
                        </span>
                        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded shrink-0">
                          +{medalha.xpRecompensa} XP
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                        {medalha.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-col gap-1.5">
                    {medalha.desbloqueada ? (
                      <div className="flex items-center justify-between text-[11px] text-emerald-800 font-semibold">
                        <span className="inline-flex items-center gap-1">
                          ✓ Desbloqueada
                        </span>
                        {medalha.dataDesbloqueio && (
                          <span className="text-slate-400 font-normal">
                            {new Date(medalha.dataDesbloqueio).toLocaleDateString('pt-BR')}
                          </span>
                        )}
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>Progresso: {medalha.progressoAtual}/{medalha.metaProgresso}</span>
                          <span className="font-mono text-slate-700 font-semibold">{progresso}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-indigo-600 h-full rounded-full transition-all"
                            style={{ width: `${progresso}%` }}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Histórico Recente de XP */}
        {historicoXP.length > 0 && (
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <span className="font-bold text-slate-900 text-xs block">Histórico de Conquistas & XP Recente:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {historicoXP.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-xs flex items-center justify-between gap-2"
                >
                  <div className="truncate min-w-0">
                    <span className="font-medium text-slate-800 block truncate">{item.descricao}</span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(item.data).toLocaleDateString('pt-BR')} · {item.origem}
                    </span>
                  </div>
                  <span className="font-bold text-emerald-700 font-mono text-xs shrink-0">
                    +{item.pontosXP} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Seção 3: KPIs Gerais de Estudo */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs text-slate-400 block">Questões Resolvidas</span>
          <span className="text-2xl font-bold text-slate-900 tabular-nums">
            {estatisticas.totalResolvidas}
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">
            {estatisticas.totalAcertos} acertos · {estatisticas.totalErros} erros
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs text-slate-400 block">Pontuação Líquida Estimada</span>
          <span className="text-2xl font-bold text-emerald-700 tabular-nums">
            {estatisticas.pontosLiquidosEstimados} pts
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">
            {concursoAtivo.regrasPontuacao.temPenalizacaoErro ? 'Penalidade Cespe ativa' : 'Pontuação Direta'}
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs text-slate-400 block">Horas de Estudo Estimadas</span>
          <span className="text-2xl font-bold text-slate-900 tabular-nums">
            {estatisticas.horasEstudoEstimadas} h
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">questões + aulas</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs text-slate-400 block">Tópicos Dominados</span>
          <span className="text-2xl font-bold text-indigo-700 tabular-nums">
            {topicosDominados}
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">de {totalTopicosEdital} tópicos do edital</span>
        </div>
      </div>

      {/* Seção 3: Diagnóstico de Erros (Taxonomia de Desvios) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribuição dos Tipos de Erro */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <PieChart className="w-4 h-4 text-slate-700" />
              Taxonomia Real de Erros do Candidato
            </h3>
            <span className="text-xs text-slate-400">Classificação individual</span>
          </div>

          <div className="space-y-2 text-xs">
            {Object.entries(estatisticas.distribuicaoErros).map(([tipo, qtd]) => (
              <div key={tipo} className="flex items-center justify-between py-1 border-b border-slate-50">
                <span className="text-slate-700">
                  {ROTULOS_TIPO_ERRO[tipo as keyof typeof ROTULOS_TIPO_ERRO] || tipo}
                </span>
                <span className="font-bold font-mono text-slate-900 tabular-nums">{qtd} ocorrências</span>
              </div>
            ))}
          </div>
        </div>

        {/* Próximas Ações Recomendadas */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Target className="w-4 h-4 text-slate-700" />
              Próximos Passos Prioritários
            </h3>
            <span className="text-xs text-slate-400">Baseado em Evidências</span>
          </div>

          <div className="space-y-3 text-xs">
            {prontidao.proximosPassosPrioritarios.map((passo, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-slate-700 leading-relaxed">{passo}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={() => setAbaAtiva('caderno-erros')}
              className="px-3.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Abrir Caderno de Erros
            </button>
            <button
              onClick={() => setAbaAtiva('aulas')}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" /> Aulas & Leis dos Editais
            </button>
            <button
              onClick={() => setAbaAtiva('simulado')}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" /> Simulado Cronometrado
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Importação */}
      {modalImportAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-import-title"
          className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 id="modal-import-title" className="font-bold text-slate-900 text-base">
                Restaurar Dados de Estudo (JSON)
              </h3>
              <button
                type="button"
                onClick={() => setModalImportAberto(false)}
                aria-label="Fechar modal de restauração"
                className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Selecione o arquivo <code className="font-mono">.json</code> exportado anteriormente ou cole o conteúdo abaixo para recuperar suas tentativas, anotações, recortes e cronograma.
            </p>
            <div>
              <label
                htmlFor="upload-backup-json"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5" /> Carregar arquivo .json
              </label>
              <input
                id="upload-backup-json"
                type="file"
                accept=".json,application/json"
                onChange={handleCarregarArquivoBackup}
                className="sr-only"
              />
            </div>
            <textarea
              rows={7}
              value={importJsonTexto}
              onChange={(e) => {
                setImportJsonTexto(e.target.value);
                if (erroImportacao) setErroImportacao(null);
              }}
              placeholder="Cole o código JSON aqui..."
              aria-label="Conteúdo JSON do backup"
              className="w-full p-3 border border-slate-300 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
            {erroImportacao && (
              <div
                role="alert"
                className="bg-rose-50 border border-rose-200 text-rose-800 px-3 py-2 rounded-lg text-xs flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{erroImportacao}</span>
              </div>
            )}
            <div className="flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => setModalImportAberto(false)}
                className="px-3 py-1.5 text-slate-600 hover:text-slate-800 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleImportar}
                className="px-4 py-2 font-bold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                Restaurar Dados
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Reset */}
      {modalResetAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-reset-title"
          className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="modal-reset-title" className="font-bold text-slate-900 text-base">
              Zerar progresso em todos os aparelhos?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              A sincronização zerará o resumo na nuvem, tentativas, revisões, XP e medalhas em todos os aparelhos. Neste navegador, apagará também notas de questões, recortes, discursivas, cronograma e TAF. Exporte um backup antes.
            </p>
            <div className="flex items-center justify-end gap-2 text-xs pt-2">
              <button
                type="button"
                onClick={() => setModalResetAberto(false)}
                className="px-3 py-1.5 font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmarReset}
                className="px-4 py-2 font-bold text-white bg-rose-700 hover:bg-rose-800 rounded-lg cursor-pointer"
              >
                Confirmar e Zerar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
