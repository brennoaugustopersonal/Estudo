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
  const [resultado, setResultado] = useState<'NENHUMA' | 'LESAO_LEVE' | 'LESAO_GRAVE' | 'MORTE'>('NENHUMA');

  // Leitura no visor do etilômetro (Resolução Contran 1.031/2026): a partir de 0,05 mg/L há infração
  // e a partir de 0,34 mg/L também há crime. Com recusa não existe leitura.
  const comTeorDeCrime = !recusouTeste && teorAlcoolico >= 0.34;
  const comTeorDeInfracao = !recusouTeste && teorAlcoolico >= 0.05 && teorAlcoolico < 0.34;
  const MULTA = 'Multa de R$ 2.934,70 (dez vezes), suspensão do direito de dirigir por 12 meses, recolhimento da CNH e retenção do veículo.';
  const INFRACAO_JUNTO = recusouTeste
    ? ' Some-se a infração do art. 165-A pela recusa. A influência de álcool ainda pode ser provada por vídeo, testemunha ou exame clínico, e aí o enquadramento muda.'
    : comTeorDeInfracao
      ? ' Some-se a infração do art. 165. Se outras provas mostrarem a influência de álcool na direção, o enquadramento pode mudar.'
      : '';

  const getEnquadramento = () => {
    if (resultado === 'MORTE') {
      if (comTeorDeCrime) {
        return {
          crime: 'Art. 302, § 3º, do CTB (homicídio culposo sob influência de álcool)',
          pena: 'Reclusão de 5 a 8 anos e suspensão ou proibição do direito de dirigir.',
          esfera: 'PENAL QUALIFICADA',
          detalhe: 'O delegado não pode arbitrar fiança, porque a pena máxima passa de 4 anos (art. 322 do CPP). Quem presta pronto e integral socorro não é preso em flagrante (art. 301 do CTB).',
        };
      }
      return {
        crime: 'Art. 302, caput, do CTB (homicídio culposo na direção)',
        pena: 'Detenção de 2 a 4 anos e suspensão ou proibição do direito de dirigir.',
        esfera: 'PENAL SIMPLES',
        detalhe: `O delegado pode arbitrar fiança, salvo se houver causa de aumento que leve a pena máxima acima de 4 anos.${INFRACAO_JUNTO}`,
      };
    }

    if (resultado === 'LESAO_GRAVE' && comTeorDeCrime) {
      return {
        crime: 'Art. 303, § 2º, do CTB (lesão culposa grave ou gravíssima com embriaguez)',
        pena: 'Reclusão de 2 a 5 anos, sem prejuízo das outras penas do artigo.',
        esfera: 'PENAL QUALIFICADA',
        detalhe: 'Ação penal pública incondicionada: não depende de representação da vítima (art. 291, § 1º, I).',
      };
    }

    if (resultado === 'LESAO_LEVE' || resultado === 'LESAO_GRAVE') {
      if (comTeorDeCrime) {
        return {
          crime: 'Art. 303, caput, do CTB (lesão culposa leve), com o art. 306 também em análise',
          pena: 'Detenção de 6 meses a 2 anos pela lesão. O § 2º não se aplica, porque exige lesão grave ou gravíssima.',
          esfera: 'PENAL',
          detalhe: 'Por causa do álcool, a ação é pública incondicionada e exige inquérito policial (art. 291, §§ 1º, I, e 2º).',
        };
      }
      return {
        crime: 'Art. 303, caput, do CTB (lesão corporal culposa na direção)',
        pena: 'Detenção de 6 meses a 2 anos e suspensão ou proibição do direito de dirigir.',
        esfera: 'PENAL SIMPLES (JECRIM)',
        detalhe: `Em regra, a ação é pública condicionada à representação da vítima.${INFRACAO_JUNTO}`,
      };
    }

    // Sem vítima
    if (comTeorDeCrime) {
      return {
        crime: 'Art. 306 do CTB (embriaguez ao volante)',
        pena: 'Detenção de 6 meses a 3 anos, multa e suspensão ou proibição do direito de dirigir.',
        esfera: 'CRIME DE PERIGO ABSTRATO',
        detalhe: 'Prisão em flagrante, com fiança que o delegado pode arbitrar, mais a infração gravíssima do art. 165 (R$ 2.934,70).',
      };
    }

    if (recusouTeste) {
      return {
        crime: 'Art. 165-A do CTB (recusa ao teste)',
        pena: MULTA,
        esfera: 'ADMINISTRATIVA AUTÔNOMA',
        detalhe: 'A recusa não é crime. Mas, se houver sinais de alteração da capacidade psicomotora, eles podem provar o crime do art. 306.',
      };
    }

    if (comTeorDeInfracao) {
      return {
        crime: 'Art. 165 do CTB (dirigir sob influência de álcool)',
        pena: MULTA,
        esfera: 'ADMINISTRATIVA',
        detalhe: 'Abaixo de 0,34 mg/L no visor, o teste sozinho não prova o crime. Sinais de alteração da capacidade psicomotora ainda podem prová-lo.',
      };
    }

    return {
      crime: teorAlcoolico > 0 ? 'Dentro da margem de tolerância do aparelho' : 'Nenhuma infração por álcool',
      pena: 'Nenhuma sanção por álcool.',
      esfera: 'REGULAR',
      detalhe: 'O CTB pune qualquer concentração, mas a leitura abaixo de 0,05 mg/L fica na margem de tolerância fixada pelo Contran (art. 276, parágrafo único).',
    };
  };

  const enquadramento = getEnquadramento();

  return (
    <div className="space-y-6">
      {/* Banner da Lição */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
            <span>Legislação Especial de Trânsito</span>
            <span aria-hidden="true">·</span>
            <span>CTB Arts. 302 a 312</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{AULA_CRIMES_TRANSITO.titulo}</h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {AULA_CRIMES_TRANSITO.subtitulo}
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
              onClick={() => concluirLicao(licaoId, AULA_CRIMES_TRANSITO.titulo)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>Concluir aula (+75 XP)</span>
            </button>
          )}
        </div>
      </div>

      {/* Simulador Interativo de Enquadramento */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <span className="text-sm text-slate-500 block mb-0.5">Simulador Operacional de Trânsito</span>
          <h3 className="text-base font-bold text-slate-900">
            Álcool, recusa e resultado: qual é o enquadramento?
          </h3>
          <p className="text-sm text-slate-600">
            Ajuste os parâmetros da abordagem viária e veja o crime ou a infração que cabe:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          {/* Slider Bafômetro */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex justify-between">
              <label className="font-semibold text-slate-800">Teor no Etilômetro:</label>
              <span className="font-mono font-bold text-slate-900">
                {recusouTeste ? 'Recusou' : `${teorAlcoolico.toFixed(2).replace('.', ',')} mg/L`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="0.80"
              step="0.01"
              disabled={recusouTeste}
              value={teorAlcoolico}
              onChange={(e) => setTeorAlcoolico(Number(e.target.value))}
              className="w-full disabled:opacity-40"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono">
              <span>0,00</span>
              <span className="text-amber-600 font-bold">0,05 (infração)</span>
              <span className="text-rose-600 font-bold">0,34 (crime)</span>
            </div>
          </div>

          {/* Toggle Recusa */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <label className="font-semibold text-slate-800 block">Conduta perante o Teste:</label>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setRecusouTeste(false)}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition-colors ${
                  !recusouTeste
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                Submeteu-se
              </button>
              <button
                type="button"
                onClick={() => setRecusouTeste(true)}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition-colors ${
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
              value={resultado}
              onChange={(e) => setResultado(e.target.value as typeof resultado)}
              className="w-full p-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="NENHUMA">Sem vítimas</option>
              <option value="LESAO_LEVE">Lesão corporal leve (art. 303)</option>
              <option value="LESAO_GRAVE">Lesão grave ou gravíssima (art. 303)</option>
              <option value="MORTE">Morte (art. 302)</option>
            </select>
          </div>
        </div>

        {/* Resposta do Enquadramento */}
        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-sm">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="font-bold text-slate-900 text-sm">{enquadramento.crime}</span>
            <span className="font-mono text-xs font-bold text-slate-800 bg-white px-2.5 py-0.5 rounded border border-slate-200">
              {enquadramento.esfera}
            </span>
          </div>

          <p className="text-slate-800 font-medium">
            <strong>Penalidade:</strong> {enquadramento.pena}
          </p>

          <p className="text-slate-600 text-xs leading-relaxed">
            <strong>Na prática:</strong> {enquadramento.detalhe}
          </p>
        </div>
      </div>

      {/* Lista de Crimes Principais do CTB */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Catálogo dos Principais Crimes de Trânsito em Espécie
        </h3>

        <div className="space-y-3 text-sm">
          {AULA_CRIMES_TRANSITO.crimesPrincipais.map((crime, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <strong className="text-slate-900 text-sm">
                  {crime.artigo} - {crime.nome}
                </strong>
                <span className={`text-xs font-bold px-2 py-0.5 rounded font-mono ${
                  crime.modalidade === 'Doloso' ? 'bg-amber-100 text-amber-900' : 'bg-orange-100 text-orange-900'
                }`}>
                  {crime.modalidade}
                </span>
              </div>

              <p className="text-slate-800 font-medium">
                Pena: {crime.pena}
              </p>

              <p className="text-slate-600 text-xs leading-relaxed">
                {crime.diferencaChave}
              </p>

              {crime.causasAumento.length > 0 && (
                <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-500">
                  <strong className="text-slate-700 block mb-0.5">Causas de aumento e formas mais graves:</strong>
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
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-2 text-sm text-amber-950">
        <strong className="text-amber-900 block font-bold text-sm flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-amber-700" /> Armadilhas de Prova em Crimes de Trânsito:
        </strong>
        <ul className="list-disc pl-4 space-y-1 text-xs">
          {AULA_CRIMES_TRANSITO.armadilhasBanca.map((peg, i) => (
            <li key={i}>{peg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
