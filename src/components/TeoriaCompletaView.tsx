import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, Scale, Search, StickyNote, X } from 'lucide-react';
import { TEORIA_COMPLETA_DATA, type ModuloDisciplinaTeoria } from '../data/teoriaCompleta';
import { obterEsquemasModulo } from '../data/esquemasMnemonicos';
import { useApp } from '../context/AppContext';
import { useTheoryAnnotations } from '../hooks/useTheoryAnnotations';
import { conceitosParecidos } from '../utils/didaticaDiscursivaEngine';
import { materiasDoEdital } from '../utils/editalLinks';
import { rotuloRefLei } from '../utils/leiSecaAcervo';
import { aulaFoiLida } from '../utils/progressoEdital';
import { chaveAluno } from '../utils/studentStorage';
import { buscarTopicosTeoriaGlobal } from '../utils/studyAnalytics';
import { enriquecerTopicoTeoria } from '../utils/teoriaEnrichment';
import { resolverTreinoDaAula, rotuloTreino } from '../utils/treinoAula';
import { EsquemasMnemonicosPanel } from './EsquemasMnemonicosPanel';
import { ExercicioDaAula } from './teoria/ExercicioDaAula';
import { SecaoDaAula } from './teoria/SecaoDaAula';
import { TextoDaAula } from './teoria/TextoDaAula';

type Destino = { moduloId: string; aulaId: string };

const achar = (moduloId?: string, aulaId?: string) => {
  const modulo = TEORIA_COMPLETA_DATA.find((m) => m.id === moduloId);
  const aula = modulo?.topicos.find((t) => t.id === aulaId);
  return modulo && aula ? { moduloId: modulo.id, aulaId: aula.id } : null;
};

function lerUltimaAula(chave: string, concursoId: string): Destino | null {
  try {
    const salvo = JSON.parse(localStorage.getItem(chave) ?? '{}')[concursoId];
    return achar(salvo?.moduloId, salvo?.aulaId);
  } catch {
    return null;
  }
}

const CAMPO =
  'w-full min-h-11 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600';
/** Prefixo e marca das matérias fora do recorte do edital no seletor. */
const ACERVO = 'acervo';
const TITULO_BLOCO = 'text-lg font-bold text-slate-900';

export const TeoriaCompletaView: React.FC = () => {
  const {
    uid,
    concursoAtivo,
    setAbaAtiva,
    alternarAulaLida,
    topicosEstudados,
    todasQuestoes,
    bancoQuestoesCarregando,
    teoriaPreset,
    setTeoriaPreset,
    abrirQuestoesComFiltro,
    abrirLeiSecaComFiltro,
  } = useApp();
  const { definirGrifoSecao, obterGrifoSecao, salvarNotaTopico, obterNotaTopico } = useTheoryAnnotations();

  const doEdital = useMemo(() => materiasDoEdital(concursoAtivo), [concursoAtivo]);
  const materiaDaAula = (aulaId: string) => doEdital.find((m) => m.aulas.some((a) => a.aulaId === aulaId));
  const primeiraAula = (modulo: ModuloDisciplinaTeoria) => (modulo.topicos.find((t) => materiaDaAula(t.id)) ?? modulo.topicos[0]).id;
  const inicio = (): Destino =>
    doEdital[0]?.aulas[0] ?? { moduloId: TEORIA_COMPLETA_DATA[0].id, aulaId: TEORIA_COMPLETA_DATA[0].topicos[0].id };

  const chaveUltimaAula = chaveAluno(uid, 'aula');
  const [aberta, setAberta] = useState<Destino>(
    () => achar(teoriaPreset?.moduloId, teoriaPreset?.topicoId) ?? lerUltimaAula(chaveUltimaAula, concursoAtivo.id) ?? inicio()
  );
  // Matéria escolhida na lista: a mesma aula pode estar no edital e no acervo completo.
  const [lista, setLista] = useState('');
  const [aviso, setAviso] = useState('');
  const [busca, setBusca] = useState('');
  const [revisao, setRevisao] = useState(false);
  const [notaAberta, setNotaAberta] = useState(false);
  const aulaRef = useRef<HTMLElement>(null);

  const irPara = ({ moduloId, aulaId }: Destino, rolar = true) => {
    setAberta({ moduloId, aulaId });
    setAviso('');
    setBusca('');
    setNotaAberta(false);
    if (rolar) requestAnimationFrame(() => aulaRef.current?.scrollIntoView({ block: 'start' }));
  };

  // Link vindo do edital, do cronograma ou da busca geral.
  useEffect(() => {
    if (!teoriaPreset) return;
    const modulo = TEORIA_COMPLETA_DATA.find((m) => m.id === teoriaPreset.moduloId);
    const exata = achar(teoriaPreset.moduloId, teoriaPreset.topicoId);
    setLista('');
    irPara(exata ?? (modulo ? { moduloId: modulo.id, aulaId: primeiraAula(modulo) } : inicio()), false);
    if (!exata && (!modulo || teoriaPreset.topicoId)) {
      setAviso('Não encontramos a aula pedida. Esta é a mais próxima.');
    }
    setTeoriaPreset(null);
  }, [teoriaPreset, setTeoriaPreset]); // eslint-disable-line react-hooks/exhaustive-deps

  const carreira = useRef(concursoAtivo.id);
  useEffect(() => {
    if (carreira.current === concursoAtivo.id) return;
    carreira.current = concursoAtivo.id;
    setLista('');
    if (!teoriaPreset) irPara(lerUltimaAula(chaveUltimaAula, concursoAtivo.id) ?? inicio(), false);
  }, [concursoAtivo.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    try {
      const salvas = JSON.parse(localStorage.getItem(chaveUltimaAula) ?? '{}');
      localStorage.setItem(chaveUltimaAula, JSON.stringify({ ...salvas, [concursoAtivo.id]: aberta }));
    } catch {
      // Sem armazenamento, a tela só não lembra a última aula.
    }
  }, [aberta]); // eslint-disable-line react-hooks/exhaustive-deps

  const modulo = TEORIA_COMPLETA_DATA.find((m) => m.id === aberta.moduloId) ?? TEORIA_COMPLETA_DATA[0];
  const topico = modulo.topicos.find((t) => t.id === aberta.aulaId) ?? modulo.topicos[0];
  const naLista = doEdital.find((m) => m.id === lista && m.aulas.some((a) => a.aulaId === topico.id)) ?? materiaDaAula(topico.id);
  const materia = lista === ACERVO ? undefined : naLista;
  const aulas = useMemo(
    () =>
      materia
        ? materia.aulas.flatMap(({ moduloId, aulaId }) => {
            const t = TEORIA_COMPLETA_DATA.find((m) => m.id === moduloId)?.topicos.find((x) => x.id === aulaId);
            return t ? [{ moduloId, aulaId, titulo: t.titulo }] : [];
          })
        : modulo.topicos.map((t) => ({ moduloId: modulo.id, aulaId: t.id, titulo: t.titulo })),
    [materia, modulo]
  );
  const nomeMateria = materia?.nome ?? modulo.nome;
  const indice = Math.max(0, aulas.findIndex((a) => a.aulaId === topico.id));
  const aula = useMemo(() => enriquecerTopicoTeoria(modulo, topico), [modulo, topico]);
  const esquemas = useMemo(() => obterEsquemasModulo(modulo.id), [modulo.id]);
  const parecidos = useMemo(() => conceitosParecidos(aula.titulo), [aula.titulo]);
  const noEdital = Boolean(naLista);
  const concluida = aulaFoiLida(aula.id, topicosEstudados);
  const concluidasNaMateria = aulas.filter((a) => aulaFoiLida(a.aulaId, topicosEstudados)).length;
  const anterior = aulas[indice - 1];
  const proxima = aulas[indice + 1];

  const buscando = busca.trim().length > 1;
  const achados = useMemo(
    () => (buscando ? buscarTopicosTeoriaGlobal(TEORIA_COMPLETA_DATA, busca) : []),
    [buscando, busca]
  );

  const treino = useMemo(() => {
    const daAula = resolverTreinoDaAula(todasQuestoes, aula.id, concursoAtivo.id);
    if (daAula) {
      return {
        daCarreira: daAula.daCarreira,
        topicosIds: daAula.topicosIds,
        rotulo: `${rotuloTreino(daAula)}${daAula.daCarreira ? '' : ' (outras carreiras)'}`,
      };
    }
    const disciplina = todasQuestoes.filter((q) => q.disciplinaId === aula.questoesDisciplinaId);
    if (!disciplina.length) return undefined;
    const daCarreira = disciplina.some((q) => q.concursoAlvo.includes(concursoAtivo.id));
    return {
      daCarreira,
      topicosIds: undefined,
      rotulo: `Treinar ${disciplina[0].disciplinaNome}${daCarreira ? '' : ' (todas as carreiras)'}`,
    };
  }, [aula, todasQuestoes, concursoAtivo.id]);

  const treinar = () => {
    if (!treino) return;
    abrirQuestoesComFiltro({
      concursoId: treino.daCarreira ? concursoAtivo.id : 'TODOS',
      disciplinaId: treino.topicosIds ? undefined : aula.questoesDisciplinaId,
      topicosIds: treino.topicosIds,
      topicoNome: aula.titulo,
    });
  };

  const botaoConcluir = (
    <button
      type="button"
      aria-pressed={concluida}
      onClick={() => alternarAulaLida(aula.id, aula.titulo)}
      className={`min-h-11 px-4 text-sm font-semibold border rounded-lg inline-flex items-center gap-2 cursor-pointer transition-colors ${
        concluida
          ? 'text-emerald-800 bg-emerald-50 border-emerald-300'
          : 'text-slate-900 bg-white border-slate-300 hover:bg-slate-50'
      }`}
    >
      {concluida ? <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> : <Circle className="w-4 h-4" aria-hidden="true" />}
      {concluida ? 'Aula concluída' : 'Concluir aula'}
    </button>
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Teoria</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Cada aula traz a explicação, a base legal, um caso resolvido, as pegadinhas e exercícios.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAbaAtiva('edital')}
          className="min-h-9 text-sm font-semibold text-orange-700 hover:underline self-start sm:self-auto cursor-pointer"
        >
          Voltar ao edital
        </button>
      </header>

      <section aria-label="Escolher aula" className="bg-white border border-slate-200 rounded-xl p-4 grid gap-3 md:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Matéria</span>
          <select
            value={materia ? `edital:${materia.id}` : `${ACERVO}:${modulo.id}`}
            onChange={(e) => {
              const [grupo, ...resto] = e.target.value.split(':');
              const id = resto.join(':');
              if (grupo === ACERVO) {
                const novo = TEORIA_COMPLETA_DATA.find((m) => m.id === id)!;
                setLista(ACERVO);
                irPara({ moduloId: novo.id, aulaId: primeiraAula(novo) }, false);
              } else {
                const nova = doEdital.find((m) => m.id === id)!;
                setLista(id);
                irPara(nova.aulas.find((a) => !aulaFoiLida(a.aulaId, topicosEstudados)) ?? nova.aulas[0], false);
              }
            }}
            className={CAMPO}
          >
            {doEdital.length > 0 && (
              <optgroup label={`No edital de ${concursoAtivo.sigla}`}>
                {doEdital.map((m) => <option key={m.id} value={`edital:${m.id}`}>{m.nome}</option>)}
              </optgroup>
            )}
            <optgroup label="Todas as matérias do app">
              {TEORIA_COMPLETA_DATA.map((m) => <option key={m.id} value={`${ACERVO}:${m.id}`}>{m.nome}</option>)}
            </optgroup>
          </select>
        </label>

        <label className="space-y-1.5 lg:hidden">
          <span className="text-xs font-semibold text-slate-700">
            Aula ({concluidasNaMateria} de {aulas.length} concluídas)
          </span>
          <select
            value={aula.id}
            onChange={(e) => irPara(aulas.find((a) => a.aulaId === e.target.value)!)}
            className={CAMPO}
          >
            {aulas.map((t, i) => (
              <option key={t.aulaId} value={t.aulaId}>
                {aulaFoiLida(t.aulaId, topicosEstudados) ? '✓ ' : ''}{i + 1}. {t.titulo}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5 md:col-span-2 lg:col-span-1">
          <label htmlFor="busca-teoria" className="text-xs font-semibold text-slate-700">Buscar em todas as matérias</label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-500" aria-hidden="true" />
            <input
              id="busca-teoria"
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Ex.: cadeia de custódia, crase, improbidade"
              className={`${CAMPO} pl-9 pr-11`}
            />
            {busca && (
              <button
                type="button"
                onClick={() => setBusca('')}
                aria-label="Limpar busca"
                className="absolute right-0 top-0 w-11 h-11 grid place-items-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {buscando && (
          <div className="md:col-span-2 border-t border-slate-200 pt-3">
            <p className="text-sm text-slate-600" role="status">
              {achados.length === 0
                ? `Nenhuma aula fala de “${busca.trim()}”. Tente uma palavra mais curta.`
                : `${achados.length} ${achados.length === 1 ? 'aula encontrada' : 'aulas encontradas'}`}
            </p>
            <ul className="mt-2 max-h-80 overflow-y-auto divide-y divide-slate-200">
              {achados.map(({ disciplinaId, disciplinaSigla, topico }) => (
                <li key={`${disciplinaId}-${topico.id}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setLista('');
                      irPara({ moduloId: disciplinaId, aulaId: topico.id });
                    }}
                    className="w-full min-h-11 py-2 text-left cursor-pointer hover:bg-slate-50"
                  >
                    <span className="block text-sm font-semibold text-slate-900">{topico.titulo}</span>
                    <span className="block text-xs text-slate-600">
                      {disciplinaSigla}
                      {aulaFoiLida(topico.id, topicosEstudados) && ' · concluída'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {aviso && <p role="status" className="text-sm text-slate-700">{aviso}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <nav
          aria-label={`Aulas de ${nomeMateria}`}
          className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto bg-white border border-slate-200 rounded-xl print:hidden"
        >
          <p className="px-4 pt-4 pb-2 text-xs text-slate-600 tabular-nums">
            {concluidasNaMateria} de {aulas.length} aulas concluídas
          </p>
          <ol className="pb-2">
            {aulas.map((t, i) => {
              const ativa = t.aulaId === aula.id;
              const lida = aulaFoiLida(t.aulaId, topicosEstudados);
              return (
                <li key={t.aulaId}>
                  <button
                    type="button"
                    aria-current={ativa ? 'true' : undefined}
                    onClick={() => irPara(t)}
                    className={`w-full text-left px-4 py-2.5 text-sm leading-snug flex gap-2.5 cursor-pointer ${
                      ativa ? 'bg-slate-900 text-white font-semibold' : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-5 shrink-0 tabular-nums">{i + 1}.</span>
                    <span className="flex-1 min-w-0">{t.titulo}</span>
                    {obterNotaTopico(t.aulaId) && <StickyNote className="w-4 h-4 shrink-0 mt-0.5" aria-label="com anotação" />}
                    {lida && (
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${ativa ? '' : 'text-emerald-700'}`} aria-label="concluída" />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <article
          ref={aulaRef}
          className="lg:col-span-8 xl:col-span-9 bg-white border border-slate-200 rounded-xl p-5 sm:p-8 scroll-mt-20"
        >
          <div className="max-w-[72ch] space-y-8">
            <header className="space-y-4">
              <div>
                <p className="text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>{nomeMateria}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {aula.tempoLeituraMin} min
                  </span>
                  {!noEdital && <span>Fora do edital de {concursoAtivo.sigla}</span>}
                </p>
                <h2 className="text-2xl font-bold text-slate-900 leading-tight mt-2">{aula.titulo}</h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{aula.subtitulo}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <div className="inline-flex p-1 bg-slate-100 border border-slate-200 rounded-lg" role="group" aria-label="Modo de leitura">
                  {[['Aula completa', false], ['Revisão rápida', true]].map(([rotulo, modo]) => (
                    <button
                      key={String(rotulo)}
                      type="button"
                      aria-pressed={revisao === modo}
                      onClick={() => setRevisao(Boolean(modo))}
                      className={`min-h-9 px-3 text-sm font-semibold rounded-md cursor-pointer ${
                        revisao === modo ? 'bg-slate-900 text-white' : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {rotulo}
                    </button>
                  ))}
                </div>
                {botaoConcluir}
                <button
                  type="button"
                  aria-expanded={notaAberta}
                  onClick={() => setNotaAberta((v) => !v)}
                  className="min-h-11 px-3 text-sm font-semibold text-slate-700 hover:text-slate-900 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <StickyNote className="w-4 h-4" aria-hidden="true" />
                  {obterNotaTopico(aula.id) ? 'Minha anotação' : 'Anotar'}
                </button>
              </div>

              {notaAberta && (
                <label className="block space-y-1.5">
                  <span className="text-xs text-slate-600">Sua anotação, salva neste aparelho enquanto você digita</span>
                  <textarea
                    value={obterNotaTopico(aula.id)}
                    onChange={(e) => salvarNotaTopico(aula.id, e.target.value)}
                    rows={4}
                    placeholder="O que você quer lembrar desta aula?"
                    className={`${CAMPO} py-2.5 leading-relaxed`}
                  />
                </label>
              )}
            </header>

            <TextoDaAula texto={aula.resumoDoutrinario} destaque />

            {!revisao && (
              <details className="text-sm border-y border-slate-200 py-2.5 print:hidden">
                <summary className="cursor-pointer font-semibold text-slate-900 min-h-6">
                  Nesta aula ({aula.secoesDoutrina.length} partes)
                </summary>
                <ol className="mt-1">
                  {aula.secoesDoutrina.map((secao, i) => (
                    <li key={secao.titulo}>
                      <a href={`#secao-aula-${i}`} className="block py-1.5 text-orange-700 hover:underline">
                        {i + 1}. {secao.titulo}
                      </a>
                    </li>
                  ))}
                  <li><a href="#pegadinhas-aula" className="block py-1.5 text-orange-700 hover:underline">Pegadinhas</a></li>
                  <li><a href="#exercicio-aula" className="block py-1.5 text-orange-700 hover:underline">Exercícios</a></li>
                </ol>
              </details>
            )}

            <section className="space-y-3">
              <h3 className={TITULO_BLOCO}>Base legal e conceitos</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                {aula.artigosOuFundamentos.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {aula.leis.length > 0 && (
                <div className="flex flex-wrap gap-2 print:hidden">
                  {aula.leis.map((ref) => (
                    <button
                      key={`${ref.id}:${ref.artigo}`}
                      type="button"
                      onClick={() => abrirLeiSecaComFiltro({ leiId: ref.id, artigo: ref.artigo })}
                      className="min-h-9 px-3 text-xs font-semibold text-slate-800 border border-slate-300 hover:bg-slate-50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Scale className="w-3.5 h-3.5" aria-hidden="true" /> Ler {rotuloRefLei(ref)}
                    </button>
                  ))}
                </div>
              )}
            </section>

            {revisao
              ? aula.secoesDoutrina.some((s) => s.pontosChave?.length) && (
                  <section className="space-y-3">
                    <h3 className={TITULO_BLOCO}>Pontos-chave</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                      {aula.secoesDoutrina.flatMap((s) => s.pontosChave ?? []).map((ponto) => <li key={ponto}>{ponto}</li>)}
                    </ul>
                  </section>
                )
              : aula.secoesDoutrina.map((secao, i) => (
                  <SecaoDaAula
                    key={`${aula.id}-${i}`}
                    indice={i}
                    secao={secao}
                    cor={obterGrifoSecao(aula.id, i)}
                    onGrifar={(cor) => definirGrifoSecao(aula.id, i, cor)}
                  />
                ))}

            {aula.tabelaComparativa && (
              <section className="space-y-3">
                <h3 className={TITULO_BLOCO}>{aula.tabelaComparativa.titulo}</h3>
                <div
                  className="overflow-x-auto border border-slate-200 rounded-lg"
                  role="region"
                  aria-label={aula.tabelaComparativa.titulo}
                  tabIndex={0}
                >
                  <table className="min-w-full text-sm">
                    <thead className="bg-slate-100 text-slate-800">
                      <tr>
                        {aula.tabelaComparativa.colunas.map((coluna) => (
                          <th key={coluna} scope="col" className="px-3.5 py-2.5 text-left font-semibold">{coluna}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {aula.tabelaComparativa.linhas.map((linha) => (
                        <tr key={linha.join('|')}>
                          {linha.map((celula, j) => (
                            <td key={j} className="px-3.5 py-2.5 text-slate-800 align-top leading-relaxed min-w-36">{celula}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {parecidos.length > 0 && (
              <section className="space-y-3">
                <h3 className={TITULO_BLOCO}>Não confunda</h3>
                {parecidos.map((par) => (
                  <div key={par.conceitoA}>
                    <p className="text-sm font-semibold text-slate-900">{par.conceitoA} e {par.conceitoB}</p>
                    <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed mt-1">{par.diferencaChave}</p>
                  </div>
                ))}
              </section>
            )}

            {!revisao && (
              <section className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
                <h3 className={TITULO_BLOCO}>{aula.exemploAplicado.titulo}</h3>
                <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">{aula.exemploAplicado.cenario}</p>
                {aula.exemploAplicado.analisePassoAPasso.map((passo) => (
                  <p key={passo} className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">{passo}</p>
                ))}
                <p className="text-sm sm:text-[15px] text-slate-900 leading-relaxed border-t border-slate-200 pt-3">
                  <strong>Conclusão: </strong>{aula.exemploAplicado.conclusaoBanca}
                </p>
              </section>
            )}

            {!revisao && aula.jurisprudenciaVinculada.length > 0 && (
              <section className="space-y-3">
                <h3 className={TITULO_BLOCO}>Jurisprudência e cobrança</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {aula.jurisprudenciaVinculada.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}

            {aula.mnemonicos.length > 0 && (
              <section className="space-y-3">
                <h3 className={TITULO_BLOCO}>Para memorizar</h3>
                <dl className="space-y-3">
                  {aula.mnemonicos.map((m) => (
                    <div key={m.sigla}>
                      <dt className="text-base font-bold text-orange-700">{m.sigla}</dt>
                      <dd className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">{m.significado}</dd>
                      <dd className="text-sm text-slate-600 leading-relaxed">{m.aplicacao}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {aula.dicasProva.length > 0 && (
              <section className="space-y-3">
                <h3 className={TITULO_BLOCO}>Dicas para a prova</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {aula.dicasProva.map((dica) => <li key={dica}>{dica}</li>)}
                </ul>
              </section>
            )}

            {(aula.armadilhaBanca || aula.pegadinhasComparadas.length > 0) && (
              <section id="pegadinhas-aula" className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-5 space-y-4 scroll-mt-24">
                <h3 className="text-lg font-bold text-amber-950">Pegadinhas</h3>
                {aula.armadilhaBanca && (
                  <p className="text-sm sm:text-[15px] text-amber-950 leading-relaxed">{aula.armadilhaBanca}</p>
                )}
                {aula.pegadinhasComparadas.map((par) => (
                  <dl key={par.pegadinha} className="grid sm:grid-cols-2 gap-x-5 gap-y-2 border-t border-amber-200 pt-3 text-sm leading-relaxed text-slate-800">
                    <div>
                      <dt className="font-semibold text-rose-800">A banca escreve</dt>
                      <dd>{par.pegadinha}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-emerald-800">O certo é</dt>
                      <dd>{par.certo}</dd>
                    </div>
                  </dl>
                ))}
              </section>
            )}

            <ExercicioDaAula key={aula.id} aulaId={aula.id} titulo={aula.titulo} exercicios={aula.miniQuizFixacao} />

            {!revisao && esquemas && (
              <details className="border-t border-slate-200 pt-4">
                <summary className="cursor-pointer text-sm font-semibold text-slate-900 min-h-9">
                  Esquemas e mnemônicos da matéria inteira
                </summary>
                <div className="mt-3"><EsquemasMnemonicosPanel dados={esquemas} /></div>
              </details>
            )}

            <footer className="border-t border-slate-200 pt-5 space-y-3 print:hidden">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={!treino}
                  onClick={treinar}
                  className="min-h-11 px-4 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-50 rounded-lg inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {treino?.rotulo ?? (bancoQuestoesCarregando ? 'Carregando questões' : 'Ainda sem questões deste assunto')}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                {botaoConcluir}
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                {anterior && (
                  <button
                    type="button"
                    onClick={() => irPara(anterior)}
                    className="min-h-11 text-left text-sm text-slate-700 hover:text-slate-900 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" /> {anterior.titulo}
                  </button>
                )}
                {proxima && (
                  <button
                    type="button"
                    onClick={() => irPara(proxima)}
                    className="min-h-11 sm:ml-auto text-left text-sm font-semibold text-slate-900 inline-flex items-center gap-2 cursor-pointer"
                  >
                    Próxima: {proxima.titulo} <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
};
