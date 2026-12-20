import React, { useState } from 'react';
import { PERFIS_BANCAS } from '../data/bancasPerfil';
import { ShieldCheck, HelpCircle } from 'lucide-react';

export const BancaProfileView: React.FC = () => {
  const [bancaSelecionada, setBancaSelecionada] = useState<'cebraspe' | 'fsadu' | 'fgv' | 'idecan' | 'uema' | 'nucepe'>('cebraspe');
  const perfil = PERFIS_BANCAS[bancaSelecionada];

  const opcoesBanca: { id: 'cebraspe' | 'fsadu' | 'fgv' | 'idecan' | 'uema' | 'nucepe'; label: string }[] = [
    { id: 'cebraspe', label: 'CEBRASPE' },
    { id: 'fsadu', label: 'FSADU' },
    { id: 'fgv', label: 'FGV (PMTO)' },
    { id: 'idecan', label: 'IDECAN (PMCE)' },
    { id: 'uema', label: 'UEMA / PAES' },
    { id: 'nucepe', label: 'NUCEPE (PMPI)' },
  ];

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Engenharia Reversa de Estilo</span>
            <span aria-hidden="true">·</span>
            <span>6 Bancas Mapeadas</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Perfil Técnico das Bancas Organizadoras
          </h1>
        </div>

        {/* Banca Selector */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-zinc-900 rounded-lg shrink-0">
          {opcoesBanca.map((b) => (
            <button
              key={b.id}
              onClick={() => setBancaSelecionada(b.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                bancaSelecionada === b.id
                  ? 'bg-white dark:bg-[#0e0e11] text-slate-900 dark:text-orange-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Profile Info */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 shadow-xs">
        <div>
          <span className="text-xs text-slate-500 block mb-0.5">{perfil.origem}</span>
          <h2 className="text-xl font-bold text-slate-900">{perfil.nome} ({perfil.apelido})</h2>
        </div>

        {/* Grid de Características Técnicas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-1">
            <span className="font-semibold text-slate-700 block">Formatos de Questão</span>
            <ul className="text-slate-600 list-disc pl-4 space-y-0.5">
              {perfil.formatosPredominantes.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-1">
            <span className="font-semibold text-slate-700 block">Extensão dos Enunciados</span>
            <p className="text-slate-600">{perfil.extensaoMediaEnunciados}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-1">
            <span className="font-semibold text-slate-700 block">Uso de Textos-Base</span>
            <p className="text-slate-600">{perfil.usoTextosBase}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-1">
            <span className="font-semibold text-slate-700 block">Situações Hipotéticas (Casos)</span>
            <p className="text-slate-600">{perfil.incidenciaSituacoesHipoteticas}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-1">
            <span className="font-semibold text-slate-700 block">Memorização Literal vs Aplicação</span>
            <p className="text-slate-600">Literal: {perfil.exigenciaMemorizacaoLiteral}</p>
            <p className="text-slate-600">Aplicação: {perfil.exigenciaInterpretacaoAplicacao}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-1">
            <span className="font-semibold text-slate-700 block">Administração do Tempo</span>
            <p className="text-slate-600">{perfil.recomendaçõesTempo}</p>
          </div>
        </div>

        {/* Foco Específico em Segurança Pública */}
        <div className="p-4 bg-indigo-600 text-white rounded-xl text-xs space-y-1">
          <div className="flex items-center gap-2 font-semibold text-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Padrão de Segurança Pública & Carreiras Policiais:
          </div>
          <p className="text-slate-300 leading-relaxed">{perfil.perfilEspecificoSeguranca}</p>
        </div>

        {/* Estrutura Documentada de Distratores */}
        <div className="space-y-4 pt-2">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-slate-600" />
            Mecanismos Reais de Distratores e Armadilhas da Banca
          </h3>

          <div className="space-y-3">
            {perfil.estruturaDistratores.map((dist, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-4 bg-white hover:border-slate-300 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h4 className="font-bold text-slate-900 text-sm">{dist.mecanismo}</h4>
                  <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded shrink-0">
                    Incidência: {dist.incidenciaAmostra}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mb-2">{dist.descricao}</p>
                <div className="bg-slate-50 p-3 rounded text-xs space-y-1 border border-slate-100">
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Exemplo Observado em Prova: </strong>
                    {dist.exemploReal}
                  </p>
                  <p className="text-emerald-800">
                    <strong className="text-emerald-950">Como Neutralizar: </strong>
                    {dist.comoIdentificar}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
