import React, { useState } from 'react';
import { AULA_ESTATUTO_MA } from '../../data/aulas/estatutoMA';
import { useApp } from '../../context/AppContext';
import {
  Clock,
  Shield,
  AlertTriangle,
  CheckCircle2,
  FileText,
  RotateCcw,
  Sparkles,
  Award,
} from 'lucide-react';

export const EstatutoMAModule: React.FC = () => {
  const { concluirLicao, licoesConcluidas } = useApp();
  const licaoId = AULA_ESTATUTO_MA.id;
  const estaConcluida = licoesConcluidas.includes(licaoId);

  // Simulador de Situação Funcional
  const [cenarioSelecionado, setCenarioSelecionado] = useState<number>(0);

  const cenariosSimulador = [
    {
      titulo: 'Cenário 1: Nomeação do Concurso da PCMA',
      descricao: 'O candidato foi nomeado no Diário Oficial do Estado do Maranhão no dia 1º de março.',
      pergunta: 'Qual o prazo legal para a posse e o que ocorre se não comparecer?',
      respostaCorreta: 'Posse em até 30 dias da publicação (prorrogável por mais 30, a pedido). Se não tomar posse, o ato de nomeação torna-se sem efeito (não há demissão nem exoneração).',
      instituto: 'Nomeação e posse',
      artigo: 'Art. 17, §§ 1º e 6º, da Lei Estadual 6.107/94',
    },
    {
      titulo: 'Cenário 2: Servidor Empossado que não entra em Exercício',
      descricao: 'Investigador tomou posse formalmente, mas viajou e não se apresentou na delegacia nos 30 dias subsequentes.',
      pergunta: 'Qual a consequência jurídica formal?',
      respostaCorreta: 'O servidor será EXONERADO de ofício por descumprimento do prazo legal de 30 dias para entrar em exercício.',
      instituto: 'Exercício & Exoneração',
      artigo: 'Art. 20, § 2º da Lei Estadual 6.107/94',
    },
    {
      titulo: 'Cenário 3: Anulação Judicial da Demissão de Policial Estável',
      descricao: 'Servidor estável demitido injustamente obtém sentença transitada em julgado anulando o processo administrativo disciplinar.',
      pergunta: 'Qual a forma derivada de provimento e quais os efeitos financeiros?',
      respostaCorreta: 'REINTEGRAÇÃO. Volta ao cargo que ocupava (ou ao que resultou da transformação dele), com ressarcimento de todas as vantagens.',
      instituto: 'Reintegração com ressarcimento pleno',
      artigo: 'Art. 32 da Lei Estadual 6.107/94',
    },
    {
      titulo: 'Cenário 4: Retorno ao Cargo Anterior por Reprovação em Novo Concurso',
      descricao: 'Investigador estável da PCMA passou em concurso federal, mas foi reprovado no estágio probatório daquele novo cargo.',
      pergunta: 'Como se dá o retorno ao cargo de origem no Maranhão?',
      respostaCorreta: 'RECONDUÇÃO ao cargo que ocupava antes, porque já era estável nele. Se o cargo estiver provido, será aproveitado em outro compatível.',
      instituto: 'Recondução de Servidor Estável',
      artigo: 'Art. 33, §§ 1º e 2º, da Lei Estadual 6.107/94',
    },
  ];

  const cenarioAtual = cenariosSimulador[cenarioSelecionado];

  return (
    <div className="space-y-6">
      {/* Top Banner da Lição */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
            <span>Legislação Estadual do Maranhão</span>
            <span aria-hidden="true">·</span>
            <span>Regime Jurídico Único</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{AULA_ESTATUTO_MA.titulo}</h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {AULA_ESTATUTO_MA.subtitulo}
          </p>
        </div>

        <div className="shrink-0">
          {estaConcluida ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Aula concluída (+75 XP)</span>
            </div>
          ) : (
            <button
              onClick={() => concluirLicao(licaoId, AULA_ESTATUTO_MA.titulo)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>Concluir aula (+75 XP)</span>
            </button>
          )}
        </div>
      </div>

      {/* 1. Tabela de Prazos Decisivos de Prova */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <span className="text-sm text-slate-500 block mb-0.5">Memória de Prova</span>
          <h3 className="text-base font-bold text-slate-900">
            Prazos e regras para decorar
          </h3>
          <p className="text-sm text-slate-600">
            Estes números costumam ser trocados pelos da lei federal nas alternativas erradas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {AULA_ESTATUTO_MA.tabelaPrazosERegras.map((item, i) => (
            <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <strong className="text-slate-900 font-semibold">{item.assunto}</strong>
                <span className="font-mono text-xs text-orange-700 bg-orange-50 px-2 py-0.5 rounded font-bold">
                  {item.prazoRegra}
                </span>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">
                {item.detalheExaminador}
              </p>
              <span className="text-xs font-mono text-slate-500 block pt-1 border-t border-slate-200/60">
                {item.artigoLegal}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Simulador Interativo de Situações Funcionais */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <span className="text-sm text-slate-500 block mb-0.5">Laboratório de Casos Práticos</span>
          <h3 className="text-base font-bold text-slate-900">
            Simulador de Provimento, Prazos e Carreira
          </h3>
          <p className="text-sm text-slate-600">
            Selecione uma situação funcional para analisar o enquadramento no estatuto:
          </p>
        </div>

        {/* Seletor de Cenários */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
          {cenariosSimulador.map((cenario, idx) => (
            <button
              key={idx}
              onClick={() => setCenarioSelecionado(idx)}
              className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                cenarioSelecionado === idx
                  ? 'border-slate-900 bg-slate-900 text-white font-semibold'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <span className="block truncate text-sm">Cenário #{idx + 1}</span>
              <span className={`text-xs block truncate ${cenarioSelecionado === idx ? 'text-slate-300' : 'text-slate-500'}`}>
                {cenario.instituto.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>

        {/* Resolução do Cenário Ativo */}
        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-sm">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm">{cenarioAtual.titulo}</h4>
            <span className="font-mono text-xs text-slate-500">{cenarioAtual.artigo}</span>
          </div>

          <p className="text-slate-700 leading-relaxed font-serif">
            {cenarioAtual.descricao}
          </p>

          <div className="bg-slate-900 text-white p-3.5 rounded-lg space-y-1">
            <strong className="text-amber-400 block text-sm">Questão do Examinador:</strong>
            <p className="text-slate-200">{cenarioAtual.pergunta}</p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-lg space-y-1">
            <strong className="text-emerald-900 block font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Solução Conforme a Lei 6.107/94:
            </strong>
            <p className="text-emerald-950 leading-relaxed">{cenarioAtual.respostaCorreta}</p>
          </div>
        </div>
      </div>

      {/* 3. Formas de Provimento (Originário e Derivado) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Formas de Provimento em Cargo Público no Maranhão
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {AULA_ESTATUTO_MA.formasProvimento.map((forma, i) => (
            <div key={i} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-slate-900 text-sm">{forma.nome}</strong>
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded font-mono ${
                  forma.tipo === 'ORIGINÁRIO' ? 'bg-amber-100 text-amber-900' : 'bg-slate-200 text-slate-800'
                }`}>
                  {forma.tipo}
                </span>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">{forma.conceito}</p>
              <div className="bg-white p-2 rounded border border-slate-200 text-xs text-slate-500">
                <strong>Exemplo:</strong> {forma.exemploPratico}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Regime disciplinar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Penalidades e prescrição (arts. 221 a 233)</h3>
          <p className="text-sm text-slate-600 mt-1">
            Da mais leve à mais grave. A prescrição corre da prática do ato ou do conhecimento dele pela administração.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {AULA_ESTATUTO_MA.regimeDisciplinar.map((pena) => (
            <div key={pena.penalidade} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-sm">
              <strong className="text-slate-900 block">{pena.penalidade}</strong>
              <span className="text-xs text-slate-600 block">
                {pena.artigoLegal} · prescreve em {pena.prescricao}
              </span>
              <ul className="list-disc pl-4 space-y-1 text-slate-700">
                {pena.hipoteses.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Pegadinhas */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-2 text-sm text-amber-950">
        <strong className="text-amber-900 block font-bold text-sm flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-amber-700" /> Pegadinhas sobre o estatuto:
        </strong>
        <ul className="list-disc pl-4 space-y-1 text-xs">
          {AULA_ESTATUTO_MA.pegadinhas.map((peg, i) => (
            <li key={i}>{peg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
