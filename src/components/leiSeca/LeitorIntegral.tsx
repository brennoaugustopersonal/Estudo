import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronUp, Eye, EyeOff, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ArtigoIntegral, LeiIntegral, ParagrafoLei } from '../../data/leis/tipos';
import type { GrifoArtigo } from '../../types/autonomy';
import { idArtigo } from '../../utils/artigosLidos';
import { carregarLei, type LeiDoAcervo } from '../../utils/leiSecaAcervo';
import {
  anoDaNota,
  buscarNaLei,
  dicasPorArtigo,
  ehArtigo,
  esconderTermos,
  indiceDoArtigo,
  lerNumeroArtigo,
  mudouRecentemente,
  notaDe,
  semAcento,
  textoDe,
} from '../../utils/leiSecaTexto';
import { AcoesArtigo, NotaArtigo } from './AcoesArtigo';

const LOTE = 30;
const SEM_DICAS: GrifoArtigo[] = [];
type Filtro = 'TUDO' | 'COBRADOS' | 'MUDOU' | 'FAVORITOS';

function recuoDe(texto: string): string {
  if (/^[a-z]{1,2}(-[A-Z])?\s?\)/.test(texto)) return 'pl-8 sm:pl-12';
  if (/^\d+\s?[-.)–]/.test(texto)) return 'pl-10 sm:pl-16';
  if (/^[IVXLCDM]+(\s?-\s?[A-Z]{1,2})?\s?[-–.)]/.test(texto)) return 'pl-4 sm:pl-6';
  return '';
}

function destacar(texto: string, termos: string[]): React.ReactNode {
  if (!termos.length) return texto;
  const alvo = semAcento(texto);
  // Com letra que muda de tamanho sem acento, a posição não bate: melhor não grifar.
  if (alvo.length !== texto.length) return texto;
  const partes: React.ReactNode[] = [];
  let fim = 0;
  while (fim < texto.length) {
    const achados = termos.map((t) => [alvo.indexOf(t, fim), t.length]).filter(([i]) => i >= 0);
    if (!achados.length) break;
    const [i, tamanho] = achados.reduce((a, b) => (b[0] < a[0] ? b : a));
    partes.push(texto.slice(fim, i), <mark key={i} className="bg-amber-200 text-amber-950 rounded-xs">{texto.slice(i, i + tamanho)}</mark>);
    fim = i + tamanho;
  }
  partes.push(texto.slice(fim));
  return partes;
}

const TermoOculto: React.FC<{ texto: string }> = ({ texto }) => {
  const [visivel, setVisivel] = useState(false);
  if (visivel) return <span className="font-semibold text-emerald-800 bg-emerald-50 px-0.5 rounded-xs">{texto}</span>;
  return (
    <button
      type="button"
      onClick={() => setVisivel(true)}
      aria-label="Mostrar trecho escondido"
      className="align-baseline mx-0.5 px-2 rounded bg-slate-200 text-slate-600 hover:bg-slate-300 font-sans text-xs font-bold tracking-widest cursor-pointer"
    >
      ···
    </button>
  );
};

/** O que o STF derrubou continua no texto oficial: o aviso precisa saltar aos olhos. */
const Nota: React.FC<{ texto: string }> = ({ texto }) => {
  const derrubado = /^(Inconstitucional|Execução suspensa)/.test(texto);
  const recente = !derrubado && anoDaNota(texto) >= 2025;
  const estilo = derrubado
    ? 'text-[11px] font-semibold text-rose-800 bg-rose-50 border border-rose-200 rounded px-1.5 py-0.5'
    : recente
      ? 'text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded px-1.5 py-0.5 whitespace-nowrap'
      : 'font-normal text-xs text-slate-500';
  return <span className={`font-sans ml-1.5 ${estilo}`}>{derrubado || recente ? texto : `(${texto})`}</span>;
};

const Paragrafo: React.FC<{ p: ParagrafoLei; termos: string[]; memoria: boolean; abertura?: React.ReactNode }> = ({
  p,
  termos,
  memoria,
  abertura,
}) => {
  const texto = textoDe(p);
  const nota = notaDe(p);
  if (nota === 'rubrica') return <p className="font-sans text-sm font-semibold text-slate-900 pt-2">{texto}</p>;
  return (
    <p className={`${recuoDe(texto)} ${/^Penas?\b/.test(texto) ? 'font-semibold' : ''}`}>
      {abertura}
      {memoria
        ? esconderTermos(texto).map((t, i) =>
            t.oculto ? <TermoOculto key={i} texto={t.texto} /> : <React.Fragment key={i}>{t.texto}</React.Fragment>
          )
        : destacar(texto, termos)}
      {nota?.split(' · ').map((parte) => <Nota key={parte} texto={parte} />)}
    </p>
  );
};

const Artigo: React.FC<{
  lei: LeiDoAcervo;
  artigo: ArtigoIntegral;
  termos: string[];
  memoria: boolean;
  foco: boolean;
  dicas: GrifoArtigo[];
}> = React.memo(({ lei, artigo, termos, memoria, foco, dicas }) => {
  const [anotando, setAnotando] = useState(false);
  const definicao = artigo.n === 'Anexo I';
  const id = idArtigo(lei.id, artigo.n);
  const rotulo = `${lei.sigla}, art. ${artigo.n}`;

  return (
    <article
      className={`px-4 py-5 sm:px-6 space-y-3 scroll-mt-40 ${foco ? 'bg-amber-50/60' : ''}`}
      data-artigo={artigo.n}
    >
      {!definicao && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">
            Art. {artigo.n}
            {artigo.r && <span className="font-semibold text-slate-600"> · {artigo.r}</span>}
          </h3>
          <AcoesArtigo id={id} rotulo={rotulo} anotando={anotando} onAnotar={() => setAnotando((v) => !v)} />
        </div>
      )}
      <div className="font-serif text-base leading-relaxed text-slate-900 max-w-[72ch] space-y-2.5 break-words">
        {artigo.p.map((p, i) => (
          <Paragrafo
            key={i}
            p={p}
            termos={termos}
            memoria={memoria}
            abertura={definicao && i === 0 ? <strong className="font-sans text-sm">{artigo.r}: </strong> : undefined}
          />
        ))}
      </div>
      {dicas.length > 0 && !memoria && (
        <ul className="rounded-lg bg-orange-50 border border-orange-200 px-4 py-3 space-y-1.5 text-sm text-orange-950 max-w-[72ch]">
          {dicas.map((g, i) => (
            <li key={i}>
              <strong>Como cai:</strong> {g.nota}
            </li>
          ))}
        </ul>
      )}
      {!definicao && <NotaArtigo id={id} rotulo={rotulo} anotando={anotando} onAnotar={setAnotando} />}
    </article>
  );
});

export const LeitorIntegral: React.FC<{ lei: LeiDoAcervo; artigoInicial?: string }> = ({ lei, artigoInicial }) => {
  const { progressoLeiSeca } = useApp();
  const [texto, setTexto] = useState<LeiIntegral | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<Filtro>('TUDO');
  const [memoria, setMemoria] = useState(false);
  const [janela, setJanela] = useState({ inicio: 0, fim: LOTE });
  const [foco, setFoco] = useState<number | null>(null);
  const [limiteLista, setLimiteLista] = useState(LOTE);
  const areaRef = useRef<HTMLDivElement>(null);
  const fimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ativo = true;
    setFalhou(false);
    carregarLei(lei.id).then(
      (t) => ativo && setTexto(t),
      () => ativo && setFalhou(true)
    );
    return () => {
      ativo = false;
    };
  }, [lei.id, tentativa]);

  const irPara = useCallback((indice: number, comFoco = true) => {
    setBusca('');
    setFiltro('TUDO');
    setJanela({ inicio: Math.max(0, indice), fim: indice + LOTE });
    setFoco(comFoco ? indice : null);
    requestAnimationFrame(() => areaRef.current?.scrollIntoView({ block: 'start' }));
  }, []);

  // Abre no artigo pedido pela aula, pelo edital ou pela busca geral.
  useEffect(() => {
    if (!texto || !artigoInicial) return;
    const indice = indiceDoArtigo(texto, artigoInicial);
    if (indice >= 0) irPara(indice);
  }, [texto, artigoInicial, irPara]);

  const lidos = useMemo(() => new Set(progressoLeiSeca.artigosLidos), [progressoLeiSeca.artigosLidos]);
  const { totalLidos, continuar, recentes, favoritos, titulos } = useMemo(() => {
    const r = { totalLidos: 0, continuar: -1, recentes: [] as number[], favoritos: [] as number[], titulos: [] as [number, string, number][] };
    if (!texto) return r;
    const marcados = new Set(progressoLeiSeca.artigosFavoritos);
    let ultimo = -1;
    texto.blocos.forEach((b, i) => {
      if (!ehArtigo(b)) {
        r.titulos.push([i, b.t, b.l]);
        return;
      }
      const id = idArtigo(lei.id, b.n);
      if (lidos.has(id)) {
        r.totalLidos++;
        ultimo = i;
      }
      if (marcados.has(id)) r.favoritos.push(i);
      if (mudouRecentemente(b)) r.recentes.push(i);
    });
    if (ultimo >= 0) r.continuar = texto.blocos.findIndex((b, i) => i > ultimo && ehArtigo(b));
    return r;
  }, [texto, lidos, progressoLeiSeca.artigosFavoritos, lei.id]);

  const dicas = useMemo(() => (texto ? dicasPorArtigo(texto, lei.comentados) : null), [texto, lei.comentados]);

  const numeroBuscado = lerNumeroArtigo(busca);
  const termos = useMemo(
    () => (numeroBuscado || busca.trim().length < 3 ? [] : semAcento(busca).split(/\s+/).filter((t) => t.length > 2)),
    [busca, numeroBuscado]
  );
  const encontrados = useMemo(() => {
    if (!texto) return null;
    if (termos.length) return buscarNaLei(texto, busca);
    if (filtro === 'COBRADOS') return [...(dicas?.keys() ?? [])].sort((a, b) => a - b);
    if (filtro === 'MUDOU') return recentes;
    if (filtro === 'FAVORITOS') return favoritos;
    return null;
  }, [texto, termos, busca, filtro, dicas, recentes, favoritos]);

  useEffect(() => setLimiteLista(LOTE), [encontrados]);

  // Continua a leitura sozinho quando o fim do trecho aparece na tela.
  const total = texto?.blocos.length ?? 0;
  useEffect(() => {
    const alvo = fimRef.current;
    if (!alvo) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        if (encontrados) setLimiteLista((n) => n + LOTE);
        else setJanela((j) => ({ ...j, fim: j.fim + LOTE }));
      },
      { rootMargin: '600px' }
    );
    observador.observe(alvo);
    return () => observador.disconnect();
  }, [encontrados, janela.fim, limiteLista, total]);

  if (falhou) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
        <p className="text-sm text-slate-700">Não deu para baixar o texto da lei. Confira sua internet.</p>
        <button
          type="button"
          onClick={() => setTentativa((n) => n + 1)}
          className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
        >
          Tentar de novo
        </button>
      </div>
    );
  }
  if (!texto) {
    return (
      <p role="status" className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
        Abrindo {lei.nome}…
      </p>
    );
  }

  const indices = encontrados
    ? encontrados.slice(0, limiteLista)
    : Array.from({ length: Math.min(janela.fim, total) - janela.inicio }, (_, i) => janela.inicio + i);
  const temMais = encontrados ? encontrados.length > limiteLista : janela.fim < total;
  const enviarBusca = (e: React.FormEvent) => {
    e.preventDefault();
    if (!numeroBuscado) return;
    const indice = indiceDoArtigo(texto, numeroBuscado);
    if (indice >= 0) irPara(indice);
  };
  const semArtigo = numeroBuscado !== null && indiceDoArtigo(texto, numeroBuscado) < 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl">
      {/* No celular só a busca fica presa no topo; os filtros rolam com o texto. */}
      <div className="contents sm:block sm:sticky sm:top-16 sm:z-10 sm:bg-white sm:dark:bg-[#0b0b0f] sm:border-b sm:border-slate-200 sm:dark:border-[#1b1b22] sm:rounded-t-xl sm:px-6 sm:py-3 sm:space-y-2.5">
        <div className="sticky top-16 z-10 sm:static flex gap-2 bg-white p-3 sm:p-0 border-b border-slate-200 sm:border-0 rounded-t-xl">
          <form onSubmit={enviarBusca} className="relative flex-1 min-w-0" role="search">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              aria-label={`Buscar em ${lei.nome}`}
              placeholder="Artigo ou palavra"
              className="w-full pl-9 pr-20 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
            {numeroBuscado && !semArtigo && (
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md cursor-pointer"
              >
                Abrir
              </button>
            )}
          </form>
          {titulos.length > 1 && (
            <select
              aria-label="Ir para um título da lei"
              value=""
              onChange={(e) => irPara(Number(e.target.value), false)}
              className="w-28 sm:w-56 px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-800"
            >
              <option value="" disabled>
                Ir para…
              </option>
              {titulos.map(([i, t, nivel]) => (
                <option key={i} value={i}>
                  {'\u00a0\u00a0'.repeat(Math.max(0, nivel - 1)) + t}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-xs p-3 sm:p-0 border-b border-slate-200 sm:border-0">
          {(
            [
              ['TUDO', 'Lei inteira', 1],
              ['COBRADOS', `Com dica de prova (${dicas?.size})`, dicas?.size],
              ['MUDOU', `Mudou desde 2025 (${recentes.length})`, recentes.length],
              ['FAVORITOS', `Favoritos (${favoritos.length})`, favoritos.length],
            ] as const
          ).map(([id, rotulo, visivel]) =>
            visivel ? (
              <button
                key={id}
                type="button"
                aria-pressed={filtro === id && !termos.length}
                onClick={() => {
                  setBusca('');
                  setFiltro(id);
                }}
                className={`px-3 py-1.5 rounded-md font-medium border transition-colors cursor-pointer ${
                  filtro === id && !termos.length
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {rotulo}
              </button>
            ) : null
          )}
          <button
            type="button"
            aria-pressed={memoria}
            onClick={() => setMemoria((v) => !v)}
            title="Esconde prazos, penas e palavras que as bancas trocam. Toque para conferir."
            className={`px-3 py-1.5 rounded-md font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              memoria
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {memoria ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            Treinar memória
          </button>
          {continuar >= 0 && filtro === 'TUDO' && !termos.length && (
            <button
              type="button"
              onClick={() => irPara(continuar)}
              className="px-3 py-1.5 rounded-md font-semibold text-orange-700 hover:underline cursor-pointer"
            >
              Continuar no art. {(texto.blocos[continuar] as ArtigoIntegral).n}
            </button>
          )}
          <span className="ml-auto text-slate-600 tabular-nums">
            {totalLidos} de {lei.integral!.artigos} lidos
          </span>
        </div>
      </div>

      <div ref={areaRef} className="scroll-mt-44">
        {termos.length > 0 && encontrados && (
          <p role="status" className="px-4 sm:px-6 pt-4 text-sm text-slate-600 flex items-center justify-between gap-2">
            <span>
              {encontrados.length === 0
                ? `Nenhum artigo desta lei traz “${busca.trim()}”.`
                : `${encontrados.length} ${encontrados.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}`}
            </span>
            <button
              type="button"
              onClick={() => setBusca('')}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-slate-700 hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Limpar busca
            </button>
          </p>
        )}
        {semArtigo && (
          <p role="status" className="px-4 sm:px-6 pt-4 text-sm text-slate-600">
            {lei.nome} não tem o artigo {busca.trim().replace(/^art\S*\s*/i, '')}.
          </p>
        )}
        {!encontrados && janela.inicio > 0 && (
          <button
            type="button"
            onClick={() => setJanela((j) => ({ ...j, inicio: Math.max(0, j.inicio - LOTE) }))}
            className="w-full py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 border-b border-slate-100 inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" /> Mostrar artigos anteriores
          </button>
        )}
        <div className="divide-y divide-slate-100">
          {indices.map((i) => {
            const b = texto.blocos[i];
            if (!ehArtigo(b)) {
              return (
                <h2
                  key={i}
                  className={`px-4 sm:px-6 py-3 bg-slate-50 text-slate-900 ${b.l <= 2 ? 'text-sm font-bold' : 'text-xs font-semibold text-slate-700'}`}
                >
                  {b.t}
                </h2>
              );
            }
            return (
              <Artigo
                key={i}
                lei={lei}
                artigo={b}
                termos={termos}
                memoria={memoria}
                foco={i === foco}
                dicas={dicas?.get(i) ?? SEM_DICAS}
              />
            );
          })}
        </div>
        {temMais && <div ref={fimRef} className="h-10" aria-hidden="true" />}
      </div>
    </div>
  );
};
