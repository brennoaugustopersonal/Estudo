import React, { useState } from 'react';
import { AULA_CRASE_COMPLETA } from '../data/aulas/crase';
import { AULAS_GUIADAS_EXPANSAO } from '../data/aulas/aulasGuiadasExpansao';
import { AULA_CRIMES_TRANSITO } from '../data/aulas/crimesTransito';
import { AULA_ESTATUTO_MA } from '../data/aulas/estatutoMA';
import { AULA_GUARDA_MUNICIPAL } from '../data/aulas/guardaMunicipal';
import { EstatutoMAModule } from './aulas/EstatutoMAModule';
import { CrimesTransitoModule } from './aulas/CrimesTransitoModule';
import { GuardaMunicipalModule } from './aulas/GuardaMunicipalModule';
import { AulaGuiadaGenerica } from './aulas/AulaGuiadaGenerica';
import { analisarOcorrenciaCrase, ContextoAnaliseCrase } from '../utils/craseEngine';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  Sparkles,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Scale,
  Car,
  Shield,
} from 'lucide-react';

const MODULOS = [
  { id: 'crase', aulaId: 'aula-crase-23-subtopicos', rotulo: 'Crase' },
  { id: 'crimes-transito', aulaId: AULA_CRIMES_TRANSITO.id, rotulo: 'Crimes de trânsito (CTB, arts. 302 a 312)' },
  { id: 'guarda-municipal', aulaId: AULA_GUARDA_MUNICIPAL.id, rotulo: 'Estatuto das Guardas Municipais (Lei 13.022/2014)' },
  { id: 'estatuto-ma', aulaId: AULA_ESTATUTO_MA.id, rotulo: 'Estatuto do Servidor do Maranhão (Lei 6.107/1994)' },
  ...AULAS_GUIADAS_EXPANSAO.map((aula) => ({ id: aula.chaveAba as string, aulaId: aula.id, rotulo: aula.rotuloAba })),
];

export const LessonView: React.FC = () => {
  const { setAbaAtiva, concluirLicao, licoesConcluidas } = useApp();
  const [moduloAtivo, setModuloAtivo] = useState<string>('crase');

  const licaoId = 'aula-crase-23-subtopicos';
  const estaConcluida = licoesConcluidas.includes(licaoId);
  const [subAba, setSubAba] = useState<'fundamentos' | 'regras' | 'simulador' | 'banca' | 'flashcards' | 'recuperacao'>('fundamentos');
  const [cardAtivo, setCardAtivo] = useState(0);
  const [cardVirado, setCardVirado] = useState(false);

  // Estado do Simulador de Decisão de Crase (Método dos 6 Passos)
  const [simuladorCtx, setSimuladorCtx] = useState<ContextoAnaliseCrase>({
    termoRegente: 'compareceu',
    exigePreposicaoA: true,
    termoRegido: 'delegacia',
    categoriaTermoRegido: 'substantivo_feminino',
    substituicaoMasculino: {
      termoMasculino: 'quartel',
      resultadoSubstituicao: 'ao',
    },
  });

  const resultadoSimulador = analisarOcorrenciaCrase(simuladorCtx);

  const exemplosPredefinidos: { rotulo: string; ctx: ContextoAnaliseCrase }[] = [
    {
      rotulo: 'Exemplo 1: Compareceu ___ delegacia',
      ctx: {
        termoRegente: 'compareceu',
        exigePreposicaoA: true,
        termoRegido: 'delegacia',
        categoriaTermoRegido: 'substantivo_feminino',
        substituicaoMasculino: { termoMasculino: 'quartel', resultadoSubstituicao: 'ao' },
      },
    },
    {
      rotulo: 'Exemplo 2: Começou ___ interrogar',
      ctx: {
        termoRegente: 'começou',
        exigePreposicaoA: true,
        termoRegido: 'interrogar',
        categoriaTermoRegido: 'verbo',
      },
    },
    {
      rotulo: 'Exemplo 3: Dirigiu-se ___ sua sala',
      ctx: {
        termoRegente: 'dirigiu-se',
        exigePreposicaoA: true,
        termoRegido: 'sua sala',
        categoriaTermoRegido: 'pronome_possessivo_feminino_singular',
      },
    },
    {
      rotulo: 'Exemplo 4: Aludiu ___quele relatório',
      ctx: {
        termoRegente: 'aludiu',
        exigePreposicaoA: true,
        termoRegido: 'aquele relatório',
        categoriaTermoRegido: 'pronome_demonstrativo_aquele',
      },
    },
    {
      rotulo: 'Exemplo 5: Viatura saiu ___ noite',
      ctx: {
        termoRegente: 'saiu',
        exigePreposicaoA: false,
        termoRegido: 'à noite',
        categoriaTermoRegido: 'locucao_adverbial_feminina',
      },
    },
    {
      rotulo: 'Exemplo 6: Ficaram cara ___ cara',
      ctx: {
        termoRegente: 'ficaram',
        exigePreposicaoA: false,
        termoRegido: 'cara a cara',
        categoriaTermoRegido: 'palavras_repetidas',
      },
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Aulas guiadas</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Aulas com simuladores e casos práticos para os assuntos em que só ler não basta.
        </p>
        <label className="block space-y-1.5 mt-4 max-w-xl">
          <span className="text-sm font-semibold text-slate-700">Aula</span>
          <select
            value={moduloAtivo}
            onChange={(e) => setModuloAtivo(e.target.value)}
            className="w-full min-h-11 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
          >
            {MODULOS.map(({ id, aulaId, rotulo }) => (
              <option key={id} value={id}>
                {licoesConcluidas.includes(aulaId) ? '✓ ' : ''}{rotulo}
              </option>
            ))}
          </select>
        </label>
      </header>

      {moduloAtivo === 'estatuto-ma' && <EstatutoMAModule />}
      {moduloAtivo === 'crimes-transito' && <CrimesTransitoModule />}
      {moduloAtivo === 'guarda-municipal' && <GuardaMunicipalModule />}
      {AULAS_GUIADAS_EXPANSAO.filter((a) => a.chaveAba === moduloAtivo).map((aula) => (
        <AulaGuiadaGenerica key={aula.id} aula={aula} />
      ))}

      {moduloAtivo === 'crase' && (
        <div className="space-y-6">
          {/* Lesson Header */}
          <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <span>Língua Portuguesa</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
            {AULA_CRASE_COMPLETA.titulo}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">
            {AULA_CRASE_COMPLETA.subtitulo}
          </p>
        </div>

        <div className="shrink-0">
          {estaConcluida ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Aula concluída</span>
            </div>
          ) : (
            <button
              onClick={() => concluirLicao(licaoId, AULA_CRASE_COMPLETA.titulo)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-300 dark:text-amber-100" />
              <span>Concluir aula (+75 XP)</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg text-sm font-medium">
        <button
          onClick={() => setSubAba('fundamentos')}
          className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
            subAba === 'fundamentos' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          O que é
        </button>
        <button
          onClick={() => setSubAba('regras')}
          className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
            subAba === 'regras' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Regras
        </button>
        <button
          onClick={() => setSubAba('simulador')}
          className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
            subAba === 'simulador' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Tem crase?
        </button>
        <button
          onClick={() => setSubAba('banca')}
          className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
            subAba === 'banca' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Na prova
        </button>
        <button
          onClick={() => setSubAba('flashcards')}
          className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
            subAba === 'flashcards' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Flashcards
        </button>
        <button
          onClick={() => setSubAba('recuperacao')}
          className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
            subAba === 'recuperacao' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Teste-se
        </button>
      </div>

      {/* 1. FUNDAMENTOS */}
      {subAba === 'fundamentos' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-slate-700" />
              O que é crase
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Definição</span>
                <p className="text-slate-600 leading-relaxed">{AULA_CRASE_COMPLETA.fundamentos.oQueE}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Para que serve</span>
                <p className="text-slate-600 leading-relaxed">{AULA_CRASE_COMPLETA.fundamentos.paraQueServe}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Como funciona</span>
                <p className="text-slate-600 leading-relaxed">{AULA_CRASE_COMPLETA.fundamentos.comoFunciona}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Com o que se relaciona</span>
                <p className="text-slate-600 leading-relaxed">{AULA_CRASE_COMPLETA.fundamentos.relacaoComOutrosConceitos}</p>
              </div>
            </div>

            {/* Elementos e Limites */}
            <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-bold text-slate-900 block mb-2">O que precisa haver</span>
                <ul className="space-y-1.5 pl-4 list-disc marker:text-slate-500 text-slate-600">
                  {AULA_CRASE_COMPLETA.fundamentos.elementosChave.map((elem, i) => (
                    <li key={i}>{elem}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-bold text-slate-900 block mb-2">Exceções</span>
                <ul className="space-y-1.5 pl-4 list-disc marker:text-amber-500 text-slate-600">
                  {AULA_CRASE_COMPLETA.fundamentos.limitesEExcecoes.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Glossário */}
            <div className="pt-4 border-t border-slate-200">
              <span className="font-bold text-slate-900 block mb-3 text-sm">Glossário</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {AULA_CRASE_COMPLETA.fundamentos.glossarioTermos.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded border border-slate-100 text-sm">
                    <span className="font-semibold text-slate-800 block">{item.termo}</span>
                    <span className="text-slate-600 mt-0.5 block">{item.definicao}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. REGRAS ESSENCIAIS (23 SUBTEMAS) */}
      {subAba === 'regras' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {AULA_CRASE_COMPLETA.desenvolvimento.regrasEssenciais.map((regra, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-colors">
                <h3 className="font-bold text-slate-900 text-sm mb-1">{regra.titulo}</h3>
                <p className="text-sm text-slate-600 mb-3">{regra.descricao}</p>

                <div className="space-y-2 text-sm">
                  {regra.exemplos.map((ex, i) => (
                    <div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-1">
                      <div className="flex items-start gap-2 text-emerald-800 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-600" />
                        <span>Correto: {ex.correto}</span>
                      </div>
                      {ex.incorreto && (
                        <div className="flex items-start gap-2 text-rose-800 font-medium">
                          <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-600" />
                          <span>Incorreto: {ex.incorreto}</span>
                        </div>
                      )}
                      <p className="text-slate-600 pt-0.5 pl-5 italic text-xs">{ex.explicacao}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tabela Comparativa de Casos */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm">
                Resumo das regras
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-700 font-semibold">
                    {AULA_CRASE_COMPLETA.desenvolvimento.tabelasComparativas[0].colunas.map((col, i) => (
                      <th key={i} className="py-2.5 px-4">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {AULA_CRASE_COMPLETA.desenvolvimento.tabelasComparativas[0].linhas.map((linha, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="py-2.5 px-4 font-semibold text-slate-900">{linha[0]}</td>
                      <td className="py-2.5 px-4">
                        <span
                          className={`font-semibold ${
                            linha[1].includes('OBRIGATÓRIA')
                              ? 'text-emerald-700'
                              : linha[1].includes('PROIBIDA')
                              ? 'text-rose-700'
                              : 'text-amber-700'
                          }`}
                        >
                          {linha[1]}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-slate-600">{linha[2]}</td>
                      <td className="py-2.5 px-4 font-mono text-xs text-slate-700">{linha[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. SIMULADOR DE DECISÃO (6 PASSOS) */}
      {subAba === 'simulador' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {AULA_CRASE_COMPLETA.metodoPassoAPasso.nomeMetodo}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Escolha um exemplo ou monte a frase e veja se há crase e por quê.
              </p>
            </div>

            {/* Presets Rápidos */}
            <div className="space-y-2">
              <span className="text-sm font-semibold text-slate-700 block">Comece por um exemplo</span>
              <div className="flex flex-wrap gap-2">
                {exemplosPredefinidos.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => setSimuladorCtx(ex.ctx)}
                    className="px-3 py-1 text-sm rounded bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors border border-slate-200"
                  >
                    {ex.rotulo}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs Interativos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm pt-2">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Termo Regente</label>
                <input
                  type="text"
                  value={simuladorCtx.termoRegente}
                  onChange={(e) => setSimuladorCtx({ ...simuladorCtx, termoRegente: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Exige a preposição "a"?</label>
                <select
                  aria-label="Exige a preposição &quot;a&quot;?"
                  value={simuladorCtx.exigePreposicaoA ? 'sim' : 'nao'}
                  onChange={(e) => setSimuladorCtx({ ...simuladorCtx, exigePreposicaoA: e.target.value === 'sim' })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-900"
                >
                  <option value="sim">Sim (VTI ou Regência Nominal pede "a")</option>
                  <option value="nao">Não (VTD ou sujeito sem preposição)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Categoria do Termo Regido</label>
                <select
                  aria-label="Categoria do termo regido"
                  value={simuladorCtx.categoriaTermoRegido}
                  onChange={(e) =>
                    setSimuladorCtx({
                      ...simuladorCtx,
                      categoriaTermoRegido: e.target.value as ContextoAnaliseCrase['categoriaTermoRegido'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-900"
                >
                  <option value="substantivo_feminino">Substantivo Feminino</option>
                  <option value="substantivo_masculino">Substantivo Masculino</option>
                  <option value="verbo">Verbo no Infinitivo</option>
                  <option value="pronome_possessivo_feminino_singular">Pronome Possessivo Fem. Singular</option>
                  <option value="nome_proprio_feminino_familiar">Nome Próprio Feminino (Familiar)</option>
                  <option value="locucao_adverbial_feminina">Locução Adverbial Feminina</option>
                  <option value="expressao_horas">Indicação de Horas Exatas</option>
                  <option value="palavras_repetidas">Palavras Repetidas (cara a cara)</option>
                  <option value="pronome_demonstrativo_aquele">Pronome Demonstrativo Aquele(a/o)</option>
                  <option value="apos_preposicao_ate">Após a preposição "até"</option>
                  <option value="a_moda_de">Expressão elíptica "à moda de"</option>
                  <option value="pronome_pessoal">Pronome Pessoal / Tratamento</option>
                </select>
              </div>
            </div>

            {/* Resultado do Diagnóstico */}
            <div
              className={`p-5 rounded-xl border text-sm space-y-3 ${
                resultadoSimulador.classificacao === 'OBRIGATORIA'
                  ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                  : resultadoSimulador.classificacao === 'PROIBIDA'
                  ? 'bg-rose-50/80 border-rose-300 text-rose-950'
                  : 'bg-amber-50/80 border-amber-300 text-amber-950'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm tracking-wide">
                  DIAGNÓSTICO: CRASE {resultadoSimulador.classificacao}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-white/70">
                  Método 6 Passos
                </span>
              </div>

              <p className="font-medium text-sm leading-relaxed">{resultadoSimulador.justificativaGramatical}</p>

              <div className="bg-white/80 p-3 rounded-lg border border-black/5 space-y-1">
                <p>
                  <strong>Regra Aplicada: </strong> {resultadoSimulador.regraAplicada}
                </p>
                <p>
                  <strong>Pegadinha: </strong> {resultadoSimulador.pegadinhaBancaComum}
                </p>
                <p>
                  <strong>Teste de Substituição ("ao"): </strong> {resultadoSimulador.explicacaoTeste}
                </p>
              </div>
            </div>

            {/* Descrição dos 6 Passos */}
            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-slate-900 text-sm">Passo a passo</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                {AULA_CRASE_COMPLETA.metodoPassoAPasso.passos.map((p) => (
                  <div key={p.ordem} className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex flex-col justify-between">
                    <div>
                      <span className="font-bold text-slate-800 block mb-1">Passo {p.ordem}: {p.perguntaChave}</span>
                      <p className="text-slate-600 text-xs">{p.acao}</p>
                    </div>
                    <p className="text-orange-800 text-xs mt-2 font-medium bg-orange-50 p-1.5 rounded">
                      Dica: {p.dicaPratica}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. APLICAÇÃO À BANCA & PEGADINHAS */}
      {subAba === 'banca' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Como a crase é cobrada</h2>
              <p className="text-sm text-slate-600 mt-1">{AULA_CRASE_COMPLETA.aplicacaoBanca.perfilCobranca}</p>
            </div>

            {/* Armadilhas Frequentes */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-sm">Pegadinhas mais comuns</h3>
              {AULA_CRASE_COMPLETA.aplicacaoBanca.armadilhasFrequentes.map((arm, i) => (
                <div key={i} className="bg-amber-50/60 border border-amber-200 rounded-lg p-4 text-sm space-y-1.5">
                  <span className="font-bold text-amber-950 text-sm block">#{i + 1} {arm.armadilha}</span>
                  <p className="text-amber-900">
                    <strong className="text-amber-950">Como evitar: </strong> {arm.comoEvitar}
                  </p>
                  <p className="text-slate-700 bg-white/70 p-2 rounded border border-amber-200/50">
                    <strong className="text-slate-900">Exemplo: </strong> {arm.exemploBanca}
                  </p>
                </div>
              ))}
            </div>

            {/* Estratégias de Eliminação */}
            <div className="pt-2">
              <h3 className="font-bold text-slate-900 text-sm mb-2">Como eliminar alternativas</h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {AULA_CRASE_COMPLETA.aplicacaoBanca.estrategiasEliminacao.map((est, i) => (
                  <li key={i}>{est}</li>
                ))}
              </ul>
            </div>

            {/* Botão para Praticar */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-sm text-slate-500">Agora treine com questões.</span>
              <button
                onClick={() => setAbaAtiva('questoes')}
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
              >
                Resolver questões
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. FLASHCARDS */}
      {subAba === 'flashcards' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Card {cardAtivo + 1} de {AULA_CRASE_COMPLETA.flashcards.length}</span>
              <span className="font-semibold text-orange-700">Recuperação Ativa</span>
            </div>

            {/* Card Content */}
            <div
              onClick={() => setCardVirado(!cardVirado)}
              className="min-h-[220px] p-6 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex flex-col justify-between cursor-pointer hover:bg-slate-100/60 transition-colors"
            >
              <div>
                <span className="text-sm font-semibold text-slate-500 block mb-2">
                  {cardVirado ? 'Resposta & Fundamento:' : 'Pergunta (Clique para revelar resposta):'}
                </span>
                <p className="text-base font-semibold text-slate-900">
                  {cardVirado
                    ? AULA_CRASE_COMPLETA.flashcards[cardAtivo].resposta
                    : AULA_CRASE_COMPLETA.flashcards[cardAtivo].pergunta}
                </p>
                {cardVirado && (
                  <p className="text-sm text-slate-600 mt-3 pt-3 border-t border-slate-200 italic">
                    {AULA_CRASE_COMPLETA.flashcards[cardAtivo].detalhe}
                  </p>
                )}
              </div>

              {cardVirado && (
                <div className="mt-4 pt-2 border-t border-slate-200 flex items-center justify-between text-sm text-orange-900 font-semibold">
                  <span>Regra: {AULA_CRASE_COMPLETA.flashcards[cardAtivo].regraDecisao}</span>
                </div>
              )}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between">
              <button
                disabled={cardAtivo === 0}
                onClick={() => {
                  setCardAtivo(cardAtivo - 1);
                  setCardVirado(false);
                }}
                className="px-3.5 py-1.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md disabled:opacity-40 transition-colors"
              >
                Anterior
              </button>

              <button
                onClick={() => setCardVirado(!cardVirado)}
                className="px-3.5 py-1.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {cardVirado ? 'Ver Pergunta' : 'Virar Card'}
              </button>

              <button
                disabled={cardAtivo === AULA_CRASE_COMPLETA.flashcards.length - 1}
                onClick={() => {
                  setCardAtivo(cardAtivo + 1);
                  setCardVirado(false);
                }}
                className="px-3.5 py-1.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md disabled:opacity-40 transition-colors"
              >
                Próximo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. RECUPERAÇÃO ATIVA */}
      {subAba === 'recuperacao' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Responda sem consultar</h2>
              <p className="text-sm text-slate-600 mt-1">
                Tente formular mentalmente a justificativa completa antes de expandir o critério de correção esperado.
              </p>
            </div>

            <div className="space-y-4">
              {AULA_CRASE_COMPLETA.recuperacaoAtivaPerguntas.map((item, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl p-5 bg-slate-50/60 space-y-3">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span className="font-bold text-slate-900 text-sm">{item.pergunta}</span>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-slate-200 text-sm space-y-2">
                    <div>
                      <span className="font-semibold text-slate-800 block mb-0.5">Resposta</span>
                      <p className="text-slate-600">{item.respostaEsperada}</p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 text-orange-900 font-medium">
                      Critério Objetivo de Domínio: {item.criterioDominio}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
        </div>
      )}
    </div>
  );
};
