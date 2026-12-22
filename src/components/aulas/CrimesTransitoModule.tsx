import React, { useState } from 'react';
import { AULA_CRIMES_TRANSITO } from '../../data/aulas/crimesTransito';
import { useApp } from '../../context/AppContext';
import {
  Car,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Scale,
  Award,
} from 'lucide-react';

export const CrimesTransitoModule: React.FC = () => {
  const { concluirLicao, licoesConcluidas } = useApp();
  const licaoId = AULA_CRIMES_TRANSITO.id;
  const estaConcluida = licoesConcluidas.includes(licaoId);

  // Simulador de Alcoolemia e Dosimetria
  const [teorAlcoolico, setTeorAlcoolico] = useState<number>(0.35); // mg/L ar alveolar
  const [recusouTeste, setRecusouTeste] = useState<boolean>(false);
  const [houveVitima, setHouveVitima] = useState<'NENHUMA' | 'LESAO' | 'MORTE'>('NENHUMA');

  // Cálculo da tipificação jurídica
  const getEnquadramento = () => {
    if (houveVitima === 'MORTE') {
      if (teorAlcoolico >= 0.34 || recusouTeste) {
        return {
          crime: 'Art. 302, § 3º do CTB (Homicídio Culposo Qualificado por Embriaguez)',
          pena: 'Reclusão de 5 a 8 anos e suspensão do direito de dirigir.',
          esfera: 'PENAL QUALIFICADA',
          detalhe: 'Não admite fiança arbitrada por delegado (pena superior a 4 anos); sem suspensão condicional do processo.',
        };
      }
      return {
        crime: 'Art. 302, caput do CTB (Homicídio Culposo na Direção)',
        pena: 'Detenção de 2 a 4 anos e suspensão da habilitação.',
        esfera: 'PENAL SIMPLES',
        detalhe: 'Admite fiança na delegacia.',
      };
    }

    if (houveVitima === 'LESAO') {
      if (teorAlcoolico >= 0.34) {
        return {
          crime: 'Art. 303, § 2º do CTB c/c Art. 291, § 1º (Lesão Culposa com Embriaguez)',
          pena: 'Reclusão de 2 a 5 anos.',
          esfera: 'PENAL QUALIFICADA',
          detalhe: 'Ação penal pública incondicionada (não depende de representação da vítima).',
        };
      }
      return {
        crime: 'Art. 303, caput do CTB',
        pena: 'Detenção de 6 meses a 2 anos.',
        esfera: 'PENAL SIMPLES (JECRIM)',
        detalhe: 'Ação pública condicionada à representação.',
      };
    }

    // Sem vítima
    if (teorAlcoolico >= 0.34) {
      return {
        crime: 'Art. 306 do CTB (Crime de Embriaguez ao Volante)',
        pena: 'Detenção de 6 meses a 3 anos, multa e suspensão da CNH.',
        esfera: 'CRIME DE PERIGO ABSTRATO',
        detalhe: 'Prisão em flagrante + Infração gravíssima do art. 165 (R$ 2.934,70).',
      };
    }

    if (recusouTeste) {
      return {
        crime: 'Infração Administrativa do Art. 165-A do CTB (Recusa ao Teste)',
        pena: 'Multa de R$ 2.934,70 (10x), suspensão da CNH por 12 meses e retenção do veículo.',
        esfera: 'ADMINISTRATIVA AUTÔNOMA',
        detalhe: 'Não há crime se não houver sinais notórios de alteração da capacidade psicomotora.',
      };
    }

    if (teorAlcoolico > 0 && teorAlcoolico < 0.34) {
      return {
        crime: 'Infração Administrativa do Art. 165 do CTB (Tolerância Zero)',
        pena: 'Multa de R$ 2.934,70 (10x), suspensão da CNH por 12 meses.',
        esfera: 'ADMINISTRATIVA',
        detalhe: 'Abaixo do limite penal de 0,34 mg/L. Não há prisão em flagrante.',
      };
    }

    return {
      crime: 'Conduta Regular',
      pena: 'Nenhuma sanção aplicável.',
      esfera: 'REGULAR',
      detalhe: 'Condutor sóbrio dentro das normas viárias.',
    };
  };

  const enquadramento = getEnquadramento();

  return (
    <div className="space-y-6">
      {/* Banner da Lição */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Legislação Especial de Trânsito</span>
            <span aria-hidden="true">·</span>
            <span>CTB Arts. 302 a 312</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{AULA_CRIMES_TRANSITO.titulo}</h2>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            {AULA_CRIMES_TRANSITO.subtitulo}
          </p>
        </div>

        <div className="shrink-0">
          {estaConcluida ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Módulo Concluído (+75 XP)</span>
            </div>
          ) : (
            <button
              onClick={() => concluirLicao(licaoId, AULA_CRIMES_TRANSITO.titulo)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>Concluir Lição (+75 XP)</span>
            </button>
          )}
        </div>
      </div>

      {/* Simulador Interativo de Enquadramento */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <span className="text-xs text-slate-500 block mb-0.5">Simulador Operacional de Trânsito</span>
          <h3 className="text-base font-bold text-slate-900">
            Laboratório de Tipificação: Álcool, Recusa & Resultado Danoso
          </h3>
          <p className="text-xs text-slate-600">
            Ajuste os parâmetros da abordagem viária para verificar a subsunção penal e administrativa:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Slider Bafômetro */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex justify-between">
              <label className="font-semibold text-slate-800">Teor no Etilômetro:</label>
              <span className="font-mono font-bold text-slate-900">
                {recusouTeste ? 'Recusou' : `${teorAlcoolico.toFixed(2)} mg/L`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="0.80"
              step="0.02"
              disabled={recusouTeste}
              value={teorAlcoolico}
              onChange={(e) => setTeorAlcoolico(Number(e.target.value))}
              className="w-full disabled:opacity-40"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>0.00</span>
              <span className="text-amber-600 font-bold">0.05 (tolerância)</span>
              <span className="text-rose-600 font-bold">0.34 (limite crime)</span>
            </div>
          </div>

          {/* Toggle Recusa */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <label className="font-semibold text-slate-800 block">Conduta perante o Teste:</label>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setRecusouTeste(false)}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition-colors ${
                  !recusouTeste
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                Submeteu-se
              </button>
              <button
                type="button"
                onClick={() => setRecusouTeste(true)}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition-colors ${
                  recusouTeste
                    ? 'bg-amber-600 text-white font-bold'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                Recusou (Art. 165-A)
              </button>
            </div>
          </div>

          {/* Resultado Fático */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <label className="font-semibold text-slate-800 block">Resultado Fático:</label>
            <select
                  aria-label="Resultado fático"
              value={houveVitima}
              onChange={(e) => setHouveVitima(e.target.value as any)}
              className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
            >
              <option value="NENHUMA">Sem vítimas (Mera circulação)</option>
              <option value="LESAO">Houve Lesão Corporal (Art. 303)</option>
              <option value="MORTE">Houve Homicídio (Art. 302)</option>
            </select>
          </div>
        </div>

        {/* Resposta do Enquadramento */}
        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="font-bold text-slate-900 text-sm">{enquadramento.crime}</span>
            <span className="font-mono text-[11px] font-bold text-slate-800 bg-white px-2.5 py-0.5 rounded border border-slate-200">
              {enquadramento.esfera}
            </span>
          </div>

          <p className="text-slate-800 font-medium">
            <strong>Penalidade Oficial:</strong> {enquadramento.pena}
          </p>

          <p className="text-slate-600 text-[11px] leading-relaxed">
            <strong>Aspecto Processual Decisivo:</strong> {enquadramento.detalhe}
          </p>
        </div>
      </div>

      {/* Lista de Crimes Principais do CTB */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Catálogo dos Principais Crimes de Trânsito em Espécie
        </h3>

        <div className="space-y-3 text-xs">
          {AULA_CRIMES_TRANSITO.crimesPrincipais.map((crime, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <strong className="text-slate-900 text-sm">
                  {crime.artigo} - {crime.nome}
                </strong>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded font-mono ${
                  crime.modalidade === 'Doloso' ? 'bg-amber-100 text-amber-900' : 'bg-indigo-100 text-indigo-900'
                }`}>
                  {crime.modalidade}
                </span>
              </div>

              <p className="text-slate-800 font-medium">
                Pena: {crime.pena}
              </p>

              <p className="text-slate-600 text-[11px] leading-relaxed">
                {crime.diferencaChave}
              </p>

              {crime.causasAumento.length > 0 && (
                <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
                  <strong className="text-slate-700 block mb-0.5">Causas de Aumento de Pena:</strong>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {crime.causasAumento.map((causa, i) => (
                      <li key={i}>{causa}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pegadinhas */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-2 text-xs text-amber-950">
        <strong className="text-amber-900 block font-bold text-sm flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-amber-700" /> Armadilhas de Prova em Crimes de Trânsito:
        </strong>
        <ul className="list-disc pl-4 space-y-1 text-[11px]">
          {AULA_CRIMES_TRANSITO.armadilhasBanca.map((peg, i) => (
            <li key={i}>{peg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
