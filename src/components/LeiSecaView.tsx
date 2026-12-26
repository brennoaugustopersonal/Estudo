import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ExternalLink, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { enderecoDaLei } from '../data/leis/catalogo';
import type { LeiIntegral } from '../data/leis/tipos';
import {
  carregarLei,
  estudoDaLei,
  leiDoAcervo,
  separarLeisDoEdital,
  type LeiDoAcervo,
} from '../utils/leiSecaAcervo';
import { buscarNaLei, semAcento } from '../utils/leiSecaTexto';
import { ArtigosComentados } from './leiSeca/ArtigosComentados';
import { LeitorIntegral } from './leiSeca/LeitorIntegral';

const ondeConferir = (url: string) => {
  if (url.includes('planalto')) return 'no Planalto';
  if (url.includes('camara.leg.br')) return 'na Câmara';
  return 'na fonte oficial';
};

const CabecalhoLei: React.FC<{ lei: LeiDoAcervo }> = ({ lei }) => {
  const { abrirQuestoesComFiltro, abrirTeoriaTopico } = useApp();
  const estudo = useMemo(() => estudoDaLei(lei.id), [lei.id]);
  return (
    <header className="bg-white border border-slate-200 rounded-xl p-4 sm:px-6 sm:py-5 space-y-3">
      <div>
        <h2 className="text-lg font-bold text-slate-900">{lei.nome}</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          {lei.norma}
          {lei.integral?.ultima && ` · última mudança: ${lei.integral.ultima}`}
          {!lei.integral && lei.atualizacao && ` · ${lei.atualizacao}`}
          {lei.integral && (
            <>
              {' · '}
              <a
                href={enderecoDaLei(lei.integral.fonte)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-orange-700 hover:underline"
              >
                conferir {ondeConferir(enderecoDaLei(lei.integral.fonte))} <ExternalLink className="w-3 h-3" />
              </a>
            </>
          )}
        </p>
        {lei.resumo && <p className="text-sm text-slate-700 leading-relaxed mt-2">{lei.resumo}</p>}
        {lei.aviso && (
          <p className="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 leading-relaxed mt-3">
            <strong>Sobre este texto:</strong> {lei.aviso}
          </p>
        )}
      </div>
      {(estudo.topicosIds.length > 0 || estudo.aulas.length > 0) && (
        <div className="flex flex-wrap items-center gap-2">
          {estudo.topicosIds.length > 0 && (
            <button
              type="button"
              onClick={() =>
                abrirQuestoesComFiltro({ concursoId: 'TODOS', topicosIds: estudo.topicosIds, topicoNome: lei.nome })
              }
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              Treinar questões <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {estudo.aulas.length > 0 && (
            <details className="relative group">
              <summary className="list-none [&::-webkit-details-marker]:hidden px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer">
                <BookOpen className="w-3.5 h-3.5" />
                {estudo.aulas.length === 1 ? 'Aula desta lei' : `${estudo.aulas.length} aulas desta lei`}
                <ChevronDown className="w-3.5 h-3.5 group-open:rotate-180 transition-transform" />
              </summary>
              <ul className="absolute z-20 mt-1 w-[min(22rem,80vw)] max-h-72 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg py-1">
                {estudo.aulas.map((aula) => (
                  <li key={aula.topicoId}>
                    <button
                      type="button"
                      onClick={() => abrirTeoriaTopico(aula.moduloId, aula.topicoId)}
                      className="w-full text-left px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      {aula.titulo}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}
    </header>
  );
};

/** Procura uma expressão em todas as leis do edital, que são baixadas só quando o aluno pede. */
const BuscaNoEdital: React.FC<{ leis: LeiDoAcervo[]; onAbrir: (leiId: string, artigo: string) => void }> = ({
  leis,
  onAbrir,
}) => {
  const [termo, setTermo] = useState('');
  const [textos, setTextos] = useState<LeiIntegral[] | null>(null);
  const [falhou, setFalhou] = useState(false);
  const buscado = useDeferredValue(termo.trim());
  const integrais = useMemo(() => leis.filter((l) => l.integral), [leis]);

  useEffect(() => {
    if (buscado.length < 3) return;
    let ativo = true;
    setFalhou(false);
    Promise.all(integrais.map((l) => carregarLei(l.id))).then(
      (t) => ativo && setTextos(t),
      () => ativo && setFalhou(true)
    );
    return () => {
      ativo = false;
    };
  }, [buscado.length < 3, integrais]); // eslint-disable-line react-hooks/exhaustive-deps

  const achados = useMemo(() => {
    if (!textos || buscado.length < 3) return [];
    return textos
      .map((t) => ({ lei: leiDoAcervo(t.id)!, texto: t, indices: buscarNaLei(t, buscado) }))
      .filter((a) => a.indices.length)
      .sort((a, b) => b.indices.length - a.indices.length);
  }, [textos, buscado]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          aria-label="Buscar em todas as leis do edital"
          placeholder="Buscar em todas as leis do edital"
          className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
        />
      </div>
      {buscado.length >= 3 && (
        <div role="status" className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-sm">
          {falhou ? (
            <p className="text-slate-700">Não deu para baixar as leis. Confira sua internet e busque de novo.</p>
          ) : !textos ? (
            <p className="text-slate-600">Procurando em {integrais.length} leis…</p>
          ) : achados.length === 0 ? (
            <p className="text-slate-700">Nenhuma lei do seu edital traz “{buscado}”.</p>
          ) : (
            achados.map(({ lei, texto, indices }) => (
              <div key={lei.id} className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-slate-900 mr-1">{lei.nome}:</span>
                {indices.slice(0, 8).map((i) => {
                  const { n } = texto.blocos[i] as { n: string };
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setTermo('');
                        onAbrir(lei.id, n);
                      }}
                      className="px-2.5 py-1.5 text-xs font-medium text-orange-700 bg-orange-50 border border-orange-200 rounded-md hover:bg-orange-100 cursor-pointer"
                    >
                      {n === 'Anexo I' ? n : `art. ${n}`}
                    </button>
                  );
                })}
                {indices.length > 8 && <span className="text-xs text-slate-600">e mais {indices.length - 8}</span>}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export const LeiSecaView: React.FC = () => {
  const { concursoAtivo, progressoLeiSeca, leiSecaPreset, setLeiSecaPreset } = useApp();
  const { doEdital, outras } = useMemo(() => separarLeisDoEdital(concursoAtivo), [concursoAtivo]);
  const [aberta, setAberta] = useState<{ leiId?: string; artigo?: string }>(leiSecaPreset ?? {});
  const [listaAberta, setListaAberta] = useState(false);
  const [filtroLista, setFiltroLista] = useState('');

  useEffect(() => {
    if (!leiSecaPreset) return;
    setAberta(leiSecaPreset);
    setLeiSecaPreset(null);
  }, [leiSecaPreset, setLeiSecaPreset]);

  const lei = leiDoAcervo(aberta.leiId) ?? doEdital[0] ?? outras[0];
  const abrir = (leiId: string, artigo?: string) => {
    setAberta({ leiId, artigo });
    setListaAberta(false);
  };

  const lidosPorLei = useMemo(() => {
    const lidos = new Map<string, number>();
    for (const id of progressoLeiSeca.artigosLidos) {
      const fim = id.indexOf(':');
      if (fim > 0) lidos.set(id.slice(0, fim), (lidos.get(id.slice(0, fim)) ?? 0) + 1);
    }
    return lidos;
  }, [progressoLeiSeca.artigosLidos]);

  const alvo = semAcento(filtroLista.trim());
  const grupos = [
    { titulo: `No edital de ${concursoAtivo.sigla}`, leis: doEdital },
    { titulo: 'Outras leis', leis: outras },
  ].map((g) => ({
    ...g,
    leis: g.leis.filter((l) => semAcento(`${l.sigla} ${l.nome} ${l.norma} ${l.norma.replace(/\./g, '')}`).includes(alvo)),
  }));

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Lei Seca</h1>
          {doEdital.length === 0 && (
            <p role="status" className="text-sm text-slate-900 mt-1">
              O edital de {concursoAtivo.sigla} não cobra leis. As abaixo são de outras carreiras.
            </p>
          )}
          <p className="text-sm text-slate-600 mt-1">
            Texto integral das leis, tirado da fonte oficial, com o que mudou em 2025 e 2026 marcado no próprio artigo.
          </p>
        </div>
        <div className="lg:w-96">
          {doEdital.length > 0 && <BuscaNoEdital leis={doEdital} onAbrir={abrir} />}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <nav
          aria-label="Leis"
          className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20"
        >
          <button
            type="button"
            aria-expanded={listaAberta}
            onClick={() => setListaAberta((v) => !v)}
            className="lg:hidden w-full px-4 py-3 flex items-center justify-between gap-2 text-left cursor-pointer"
          >
            <span className="text-sm font-semibold text-slate-900">Trocar de lei</span>
            <ChevronDown className={`w-4 h-4 text-slate-600 transition-transform ${listaAberta ? 'rotate-180' : ''}`} />
          </button>
          <div className={`${listaAberta ? '' : 'hidden'} lg:block`}>
            <div className="p-3 border-b border-slate-100">
              <input
                type="search"
                value={filtroLista}
                onChange={(e) => setFiltroLista(e.target.value)}
                aria-label="Filtrar leis pelo nome ou número"
                placeholder="Nome ou número da lei"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>
            <div className="max-h-[60vh] lg:max-h-[calc(100vh-13rem)] overflow-y-auto">
              {grupos.map(
                (g) =>
                  g.leis.length > 0 && (
                    <section key={g.titulo}>
                      <h2 className="px-4 pt-3 pb-1 text-xs font-bold text-slate-600">{g.titulo}</h2>
                      <ul>
                        {g.leis.map((l) => {
                          const ativa = l.id === lei.id;
                          const lidos = lidosPorLei.get(l.id);
                          return (
                            <li key={l.id}>
                              <button
                                type="button"
                                aria-current={ativa || undefined}
                                onClick={() => abrir(l.id)}
                                className={`w-full text-left px-4 py-2.5 cursor-pointer ${
                                  ativa ? 'bg-slate-900 text-white' : 'text-slate-800 hover:bg-slate-50'
                                }`}
                              >
                                <span className="block text-sm font-medium leading-snug">{l.nome}</span>
                                <span className={`block text-xs mt-0.5 ${ativa ? 'text-white' : 'text-slate-600'}`}>
                                  {l.norma}
                                  {lidos ? ` · ${lidos} lidos` : ''}
                                  {l.integral?.mudancas ? ` · ${l.integral.mudancas} ${l.integral.mudancas === 1 ? 'mudou' : 'mudaram'}` : ''}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  )
              )}
              {grupos.every((g) => g.leis.length === 0) && (
                <p className="px-4 py-6 text-sm text-slate-600">Nenhuma lei com esse nome ou número.</p>
              )}
            </div>
          </div>
        </nav>

        <div className="lg:col-span-8 xl:col-span-9 space-y-4 min-w-0">
          <CabecalhoLei lei={lei} />
          {lei.integral ? (
            <LeitorIntegral key={lei.id} lei={lei} artigoInicial={aberta.artigo} />
          ) : (
            <ArtigosComentados key={lei.id} lei={lei} />
          )}
        </div>
      </div>
    </div>
  );
};
