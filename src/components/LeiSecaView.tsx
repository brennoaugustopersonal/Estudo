import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { ArtigoLeiSeca, GrifoArtigo, TipoGrifoLei } from '../types/autonomy';
import {
  Scale,
  Search,
  Star,
  CheckCircle2,
  Eye,
  EyeOff,
  Bookmark,
  Clock,
  AlertTriangle,
  ShieldAlert,
  Gavel,
  ArrowRight,
  RotateCcw,
  StickyNote,
} from 'lucide-react';

const ESTILO_GRIFO: Record<
  TipoGrifoLei,
  { rotulo: string; badgeClass: string; markClass: string; Icone: React.ComponentType<{ className?: string }> }
> = {
  PRAZO: {
    rotulo: 'Prazo Fatal',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    markClass: 'bg-amber-100/90 dark:bg-yellow-500/20 text-amber-950 dark:text-yellow-200 border-b-2 border-amber-400 dark:border-yellow-400 px-0.5 rounded-xs',
    Icone: Clock,
  },
  EXCECAO: {
    rotulo: 'Exceção / Regra',
    badgeClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    markClass: 'bg-indigo-100/80 dark:bg-orange-500/20 text-indigo-950 dark:text-orange-200 border-b-2 border-indigo-400 dark:border-orange-400 px-0.5 rounded-xs',
    Icone: ShieldAlert,
  },
  PEGADINHA: {
    rotulo: 'Pegadinha de Banca',
    badgeClass: 'bg-rose-50 text-rose-900 border-rose-200',
    markClass: 'bg-rose-100/90 dark:bg-rose-500/20 text-rose-950 dark:text-rose-200 border-b-2 border-rose-400 dark:border-rose-400 px-0.5 rounded-xs',
    Icone: AlertTriangle,
  },
  SUMULA: {
    rotulo: 'Jurisprudência STF/STJ',
    badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    markClass: 'bg-emerald-100/80 dark:bg-emerald-500/20 text-emerald-950 dark:text-emerald-200 border-b-2 border-emerald-500 dark:border-emerald-400 px-0.5 rounded-xs',
    Icone: Gavel,
  },
};

function renderizarTextoComGrifos(texto: string, grifos: GrifoArtigo[]): React.ReactNode {
  if (!grifos.length) return texto;

  type Segmento = { texto: string; grifo?: GrifoArtigo };
  let segmentos: Segmento[] = [{ texto }];

  grifos.forEach((grifo) => {
    const novos: Segmento[] = [];
    segmentos.forEach((seg) => {
      if (seg.grifo || !grifo.trecho) {
        novos.push(seg);
        return;
      }
      const idx = seg.texto.toLowerCase().indexOf(grifo.trecho.toLowerCase());
      if (idx === -1) {
        novos.push(seg);
        return;
      }
      const antes = seg.texto.slice(0, idx);
      const exato = seg.texto.slice(idx, idx + grifo.trecho.length);
      const depois = seg.texto.slice(idx + grifo.trecho.length);
      if (antes) novos.push({ texto: antes });
      novos.push({ texto: exato, grifo });
      if (depois) novos.push({ texto: depois });
    });
    segmentos = novos;
  });

  return segmentos.map((seg, i) => {
    if (!seg.grifo) return <React.Fragment key={i}>{seg.texto}</React.Fragment>;
    const cfg = ESTILO_GRIFO[seg.grifo.tipo];
    return (
      <mark key={i} className={cfg.markClass} title={`${cfg.rotulo}: ${seg.grifo.nota}`}>
        {seg.texto}
      </mark>
    );
  });
}

function mapearDisciplinaLeiParaQuestoes(diplomaId: string, disciplinaId: string): string | undefined {
  if (diplomaId.includes('contran') || diplomaId.includes('mbft')) return 'contran-mbft';
  switch (disciplinaId) {
    case 'direito-constitucional':
      return 'constitucional';
    case 'direito-administrativo':
      return 'dir-administrativo';
    case 'direito-penal':
      return 'dir-penal';
    case 'direito-processual-penal':
      return 'dir-processual-penal';
    case 'legislacao-transito':
      return 'ctb-especifica';
    case 'execucao-penal':
      return 'execucao-penal';
    case 'legislacao-guarda':
      return 'especifica-gmi';
    case 'legislacao-especial':
      return 'legislacao-especial';
    case 'direito-penal-militar':
      return 'direito-militar';
    case 'legislacao-estadual':
      if (diplomaId.includes('to')) return 'estatuto-pcto';
      return diplomaId.includes('pmma') ? 'direito-militar' : 'estatuto-pcma';
    case 'estatuto-pcto':
      return 'estatuto-pcto';
    case 'geohistoria-tocantins':
      return 'geohistoria-tocantins';
    case 'licitacoes-improbidade':
      return 'dir-administrativo';
    case 'legislacao-municipal':
      return 'legislacao-imperatriz';
    default:
      return diplomaId === 'licitacoes-improbidade' ? 'dir-administrativo' : undefined;
  }
}

export const LeiSecaView: React.FC = () => {
  const {
    concursoAtivo,
    progressoLeiSeca,
    alternarArtigoLido,
    alternarArtigoFavorito,
    salvarNotaArtigo,
    registrarAcertoLacuna,
    abrirQuestoesComFiltro,
    leiSecaPreset,
    setLeiSecaPreset,
  } = useApp();

  // Ordena diplomas priorizando os vinculados ao concurso ativo
  const diplomasOrdenados = useMemo(() => {
    return [...DIPLOMAS_LEI_SECA].sort((a, b) => {
      const aPrior = a.concursosAlvo.includes(concursoAtivo.id) ? 0 : 1;
      const bPrior = b.concursosAlvo.includes(concursoAtivo.id) ? 0 : 1;
      return aPrior - bPrior;
    });
  }, [concursoAtivo.id]);

  const [diplomaAtivoId, setDiplomaAtivoId] = useState<string>(
    leiSecaPreset?.diplomaId || diplomasOrdenados[0]?.id || 'cf88-seguranca'
  );
  const [busca, setBusca] = useState(leiSecaPreset?.busca || '');
  const [filtroTipo, setFiltroTipo] = useState<'TODOS' | 'FAVORITOS' | TipoGrifoLei>('TODOS');
  const [modoLacuna, setModoLacuna] = useState(false);
  const [lacunasReveladas, setLacunasReveladas] = useState<Record<string, boolean>>({});
  const [notaAbertaId, setNotaAbertaId] = useState<string | null>(null);
  const [rascunhoNota, setRascunhoNota] = useState('');

  // Ao receber preset vindo do Edital ou da Teoria, posiciona diretamente no diploma e termo
  useEffect(() => {
    if (leiSecaPreset) {
      if (leiSecaPreset.diplomaId) {
        setDiplomaAtivoId(leiSecaPreset.diplomaId);
      }
      setBusca(leiSecaPreset.busca || '');
      setFiltroTipo('TODOS');
      setLeiSecaPreset(null);
    }
  }, [leiSecaPreset, setLeiSecaPreset]);

  // Ao trocar de carreira, seleciona o primeiro diploma prioritário dessa carreira
  useEffect(() => {
    if (!leiSecaPreset && diplomasOrdenados[0]) {
      setDiplomaAtivoId(diplomasOrdenados[0].id);
    }
  }, [concursoAtivo.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const diplomaAtual =
    diplomasOrdenados.find((d) => d.id === diplomaAtivoId) || diplomasOrdenados[0];

  const totalArtigosAcervo = useMemo(
    () => DIPLOMAS_LEI_SECA.reduce((acc, d) => acc + d.artigos.length, 0),
    []
  );

  const artigosFiltrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    const base: { artigo: ArtigoLeiSeca; diplomaSigla: string }[] = q
      ? diplomasOrdenados.flatMap((d) =>
          d.artigos.map((artigo) => ({ artigo, diplomaSigla: d.sigla }))
        )
      : diplomaAtual.artigos.map((artigo) => ({
          artigo,
          diplomaSigla: diplomaAtual.sigla,
        }));

    return base.filter(({ artigo }) => {
      if (filtroTipo === 'FAVORITOS' && !progressoLeiSeca.artigosFavoritos.includes(artigo.id)) {
        return false;
      }
      if (
        filtroTipo !== 'TODOS' &&
        filtroTipo !== 'FAVORITOS' &&
        !artigo.grifos.some((g) => g.tipo === filtroTipo)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        artigo.numero.toLowerCase().includes(q) ||
        artigo.epigrafe.toLowerCase().includes(q) ||
        artigo.texto.toLowerCase().includes(q) ||
        artigo.topicoRelacionado.toLowerCase().includes(q)
      );
    });
  }, [busca, diplomaAtual, diplomasOrdenados, filtroTipo, progressoLeiSeca.artigosFavoritos]);

  const handleRevelarLacuna = (chave: string) => {
    if (lacunasReveladas[chave]) return;
    setLacunasReveladas((prev) => ({ ...prev, [chave]: true }));
    registrarAcertoLacuna(1);
  };

  const renderizarTextoModoLacuna = (artigo: ArtigoLeiSeca): React.ReactNode => {
    if (!artigo.lacunas.length) return artigo.texto;

    type Part = { texto: string; lacunaIdx?: number };
    let parts: Part[] = [{ texto: artigo.texto }];

    artigo.lacunas.forEach((termo, idx) => {
      const next: Part[] = [];
      parts.forEach((p) => {
        if (p.lacunaIdx !== undefined) {
          next.push(p);
          return;
        }
        const pos = p.texto.toLowerCase().indexOf(termo.toLowerCase());
        if (pos === -1) {
          next.push(p);
          return;
        }
        const before = p.texto.slice(0, pos);
        const exact = p.texto.slice(pos, pos + termo.length);
        const after = p.texto.slice(pos + termo.length);
        if (before) next.push({ texto: before });
        next.push({ texto: exact, lacunaIdx: idx });
        if (after) next.push({ texto: after });
      });
      parts = next;
    });

    return parts.map((p, i) => {
      if (p.lacunaIdx === undefined) return <React.Fragment key={i}>{p.texto}</React.Fragment>;
      const chave = `${artigo.id}-lac-${p.lacunaIdx}`;
      const revelada = !!lacunasReveladas[chave];
      if (revelada) {
        return (
          <span
            key={chave}
            className="inline-block bg-emerald-100 text-emerald-950 font-semibold px-1.5 py-0.5 mx-0.5 rounded border border-emerald-300 font-sans text-[13px]"
          >
            {p.texto}
          </span>
        );
      }
      return (
        <button
          key={chave}
          type="button"
          onClick={() => handleRevelarLacuna(chave)}
          className="inline-flex items-center gap-1 bg-slate-900 hover:bg-indigo-700 text-white font-sans text-xs font-semibold px-2.5 py-0.5 mx-0.5 rounded transition-colors cursor-pointer align-baseline"
          title="Tente lembrar o termo exato da lei e clique para revelar (+5 XP)"
        >
          <span>[ revelar termo ]</span>
        </button>
      );
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Vade Mecum Curado de Alta Incidência</span>
            <span aria-hidden="true">·</span>
            <span>Priorizado para {concursoAtivo.sigla}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-slate-700">
              {progressoLeiSeca.artigosLidos.length}/{totalArtigosAcervo} artigos lidos
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Lei Seca Grifada & Modo Lacuna Ativo
          </h1>
        </div>

        {/* Controles do Modo Lacuna */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setModoLacuna((prev) => !prev)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 border transition-colors cursor-pointer ${
              modoLacuna
                ? 'bg-indigo-700 text-white border-indigo-700 shadow-xs'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {modoLacuna ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{modoLacuna ? 'Modo Lacuna Ativo (Recordação)' : 'Ativar Modo Lacuna'}</span>
          </button>

          {modoLacuna && Object.keys(lacunasReveladas).length > 0 && (
            <button
              type="button"
              onClick={() => setLacunasReveladas({})}
              className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ocultar Lacunas</span>
            </button>
          )}
        </div>
      </div>

      {/* Barra de Busca e Filtros Semânticos */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar artigo, prazo ou tema em todas as leis (ex.: 24 horas, art. 121-A, RDD)..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              { id: 'TODOS', label: 'Todos' },
              { id: 'FAVORITOS', label: `Favoritos (${progressoLeiSeca.artigosFavoritos.length})` },
              { id: 'PRAZO', label: 'Prazos Fatais' },
              { id: 'PEGADINHA', label: 'Pegadinhas' },
              { id: 'EXCECAO', label: 'Exceções' },
              { id: 'SUMULA', label: 'STF / STJ' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFiltroTipo(f.id)}
              className={`px-2.5 py-1.5 rounded-md font-medium border transition-colors cursor-pointer ${
                filtroTipo === f.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Layout Split-Pane: Índice de Diplomas (30%) + Leitor Jurídico Editorial (70%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coluna Esquerda: Índice de Diplomas Legais */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-slate-700" />
              Diplomas do Edital ({diplomasOrdenados.length})
            </span>
            <span className="text-[11px] font-mono tabular-nums text-slate-500">
              {progressoLeiSeca.acertosLacunasTotal} lacunas
            </span>
          </div>

          <div className="max-h-[680px] overflow-y-auto divide-y divide-slate-100">
            {diplomasOrdenados.map((dip) => {
              const ativo = dip.id === diplomaAtual.id && !busca.trim();
              const prioritario = dip.concursosAlvo.includes(concursoAtivo.id);
              const lidosDip = dip.artigos.filter((a) =>
                progressoLeiSeca.artigosLidos.includes(a.id)
              ).length;

              return (
                <button
                  key={dip.id}
                  type="button"
                  onClick={() => {
                    setDiplomaAtivoId(dip.id);
                    setBusca('');
                  }}
                  className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                    ativo
                      ? 'bg-slate-900 text-white'
                      : 'bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs">{dip.sigla}</span>
                    <span
                      className={`text-[10px] font-mono tabular-nums ${
                        ativo ? 'text-white' : 'text-slate-500'
                      }`}
                    >
                      {lidosDip}/{dip.artigos.length} lidos
                    </span>
                  </div>
                  <p
                    className={`text-[11px] mt-0.5 line-clamp-2 leading-snug ${
                      ativo ? 'text-white' : 'text-slate-600'
                    }`}
                  >
                    {dip.titulo}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px]">
                    <span className={ativo ? 'text-amber-100 font-semibold' : prioritario ? 'text-indigo-700 font-semibold' : 'text-slate-400'}>
                      {prioritario ? `● Prioritário ${concursoAtivo.sigla}` : 'Complementar'}
                    </span>
                    <span className={`truncate max-w-[140px] ${ativo ? 'text-orange-50' : 'text-slate-400'}`}>
                      {dip.numeroNorma}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Coluna Direita: Leitor Editorial dos Artigos */}
        <section className="lg:col-span-8 space-y-5">
          {/* Cabeçalho do Diploma Selecionado */}
          {!busca.trim() && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-700">{diplomaAtual.numeroNorma}</span>
                <span className="text-emerald-800 font-medium">Atualização: {diplomaAtual.ultimaAtualizacao}</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{diplomaAtual.titulo}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{diplomaAtual.resumoEstrategico}</p>
            </div>
          )}

          {/* Lista de Artigos */}
          {artigosFiltrados.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-800">
                Nenhum artigo encontrado para os filtros aplicados.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBusca('');
                  setFiltroTipo('TODOS');
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
              >
                Limpar filtros da Lei Seca
              </button>
            </div>
          ) : (
            artigosFiltrados.map(({ artigo, diplomaSigla }) => {
              const lido = progressoLeiSeca.artigosLidos.includes(artigo.id);
              const favorito = progressoLeiSeca.artigosFavoritos.includes(artigo.id);
              const notaSalva = progressoLeiSeca.notasArtigos[artigo.id] || '';
              const editandoNota = notaAbertaId === artigo.id;

              return (
                <article
                  key={artigo.id}
                  className={`bg-white border rounded-xl p-6 space-y-4 transition-colors ${
                    lido ? 'border-emerald-300' : 'border-slate-200'
                  }`}
                >
                  {/* Meta Header do Artigo */}
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-bold text-slate-900">{diplomaSigla}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-bold text-indigo-700">{artigo.numero}</span>
                        {artigo.atualizacao && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-700 font-semibold">{artigo.atualizacao}</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{artigo.epigrafe}</h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => alternarArtigoFavorito(artigo.id)}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          favorito
                            ? 'bg-amber-50 border-amber-300 text-amber-700'
                            : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                        }`}
                        title={favorito ? 'Remover dos favoritos' : 'Favoritar artigo crítico'}
                        aria-label="Favoritar artigo"
                      >
                        <Star className={`w-3.5 h-3.5 ${favorito ? 'fill-amber-500' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (editandoNota) {
                            setNotaAbertaId(null);
                          } else {
                            setNotaAbertaId(artigo.id);
                            setRascunhoNota(notaSalva);
                          }
                        }}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          notaSalva
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                            : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                        }`}
                        title="Anotação pessoal neste artigo"
                        aria-label="Abrir nota do artigo"
                      >
                        <StickyNote className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => alternarArtigoLido(artigo.id, `${diplomaSigla} ${artigo.numero}`)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          lido
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{lido ? 'Artigo Lido' : 'Marcar Lido (+20 XP)'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Texto Legal Editorial (Serifado com alta legibilidade) */}
                  <div className="font-serif text-[15px] leading-[1.85] text-slate-900 max-w-[70ch]">
                    {modoLacuna
                      ? renderizarTextoModoLacuna(artigo)
                      : renderizarTextoComGrifos(artigo.texto, artigo.grifos)}
                  </div>

                  {/* Notas Explicativas dos Grifos Semânticos */}
                  {artigo.grifos.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {artigo.grifos.map((g, idx) => {
                        const cfg = ESTILO_GRIFO[g.tipo];
                        const Icone = cfg.Icone;
                        return (
                          <div
                            key={idx}
                            className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 ${cfg.badgeClass}`}
                          >
                            <Icone className="w-4 h-4 shrink-0 mt-0.5" />
                            <div className="leading-relaxed">
                              <strong className="font-semibold">{cfg.rotulo}: </strong>
                              <span>{g.nota}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Nota Pessoal do Candidato */}
                  {(editandoNota || notaSalva) && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                          <Bookmark className="w-3.5 h-3.5 text-indigo-600" />
                          Sua Anotação Pessoal
                        </span>
                        {!editandoNota && (
                          <button
                            type="button"
                            onClick={() => {
                              setNotaAbertaId(artigo.id);
                              setRascunhoNota(notaSalva);
                            }}
                            className="inline-block py-1 text-indigo-700 hover:underline font-medium cursor-pointer"
                          >
                            Editar nota
                          </button>
                        )}
                      </div>
                      {editandoNota ? (
                        <div className="space-y-2">
                          <textarea
                            rows={2}
                            value={rascunhoNota}
                            onChange={(e) => setRascunhoNota(e.target.value)}
                            placeholder="Anote macetes, súmulas ou erros recorrentes sobre este artigo..."
                            className="w-full p-2.5 border border-slate-300 rounded-md bg-white text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
                          />
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setNotaAbertaId(null)}
                              className="px-2.5 py-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                            >
                              Cancelar
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                salvarNotaArtigo(artigo.id, rascunhoNota);
                                setNotaAbertaId(null);
                              }}
                              className="px-3 py-1 font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 cursor-pointer"
                            >
                              Salvar Nota
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-slate-700 whitespace-pre-line">{notaSalva}</p>
                      )}
                    </div>
                  )}

                  {/* Rodapé de Ação Direta para Questões */}
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">
                      Assunto vinculado: <strong className="text-slate-700">{artigo.topicoRelacionado}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        abrirQuestoesComFiltro({
                          concursoId: diplomaAtual.concursosAlvo.includes(concursoAtivo.id)
                            ? concursoAtivo.id
                            : 'TODOS',
                          disciplinaId: mapearDisciplinaLeiParaQuestoes(
                            diplomaAtual.id,
                            artigo.disciplinaId
                          ),
                        })
                      }
                      className="text-indigo-700 hover:text-indigo-900 font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Praticar questões desta lei</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>
    </div>
  );
};
