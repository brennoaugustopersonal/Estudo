import React, { useState } from 'react';
import { AlertTriangle, Clock, Eye, EyeOff, Gavel, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ArtigoLeiSeca, GrifoArtigo, TipoGrifoLei } from '../../types/autonomy';
import type { LeiDoAcervo } from '../../utils/leiSecaAcervo';
import { AcoesArtigo, NotaArtigo } from './AcoesArtigo';

const ESTILO_GRIFO: Record<
  TipoGrifoLei,
  { rotulo: string; badgeClass: string; markClass: string; Icone: React.ComponentType<{ className?: string }> }
> = {
  PRAZO: {
    rotulo: 'Prazo',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    markClass: 'bg-amber-100/90 dark:bg-yellow-500/20 text-amber-950 dark:text-yellow-200 border-b-2 border-amber-400 dark:border-yellow-400 px-0.5 rounded-xs',
    Icone: Clock,
  },
  EXCECAO: {
    rotulo: 'Exceção',
    badgeClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    markClass: 'bg-indigo-100/80 dark:bg-orange-500/20 text-indigo-950 dark:text-orange-200 border-b-2 border-indigo-400 dark:border-orange-400 px-0.5 rounded-xs',
    Icone: ShieldAlert,
  },
  PEGADINHA: {
    rotulo: 'Pegadinha',
    badgeClass: 'bg-rose-50 text-rose-900 border-rose-200',
    markClass: 'bg-rose-100/90 dark:bg-rose-500/20 text-rose-950 dark:text-rose-200 border-b-2 border-rose-400 dark:border-rose-400 px-0.5 rounded-xs',
    Icone: AlertTriangle,
  },
  SUMULA: {
    rotulo: 'STF e STJ',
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

const TextoComLacunas: React.FC<{ artigo: ArtigoLeiSeca }> = ({ artigo }) => {
  const { registrarAcertoLacuna } = useApp();
  const [reveladas, setReveladas] = useState<Set<number>>(new Set());
  let partes: { texto: string; lacuna?: number }[] = [{ texto: artigo.texto }];
  artigo.lacunas.forEach((termo, lacuna) => {
    partes = partes.flatMap((p) => {
      const pos = p.lacuna === undefined ? p.texto.toLowerCase().indexOf(termo.toLowerCase()) : -1;
      if (pos < 0) return [p];
      return [
        { texto: p.texto.slice(0, pos) },
        { texto: p.texto.slice(pos, pos + termo.length), lacuna },
        { texto: p.texto.slice(pos + termo.length) },
      ].filter((x) => x.texto);
    });
  });
  return partes.map((p, i) => {
    if (p.lacuna === undefined) return <React.Fragment key={i}>{p.texto}</React.Fragment>;
    if (reveladas.has(p.lacuna)) {
      return (
        <span key={i} className="font-semibold text-emerald-800 bg-emerald-50 px-0.5 rounded-xs">
          {p.texto}
        </span>
      );
    }
    return (
      <button
        key={i}
        type="button"
        aria-label="Mostrar trecho escondido"
        onClick={() => {
          setReveladas((r) => new Set(r).add(p.lacuna!));
          registrarAcertoLacuna(1);
        }}
        className="align-baseline mx-0.5 px-2 rounded bg-slate-200 text-slate-600 hover:bg-slate-300 font-sans text-xs font-bold tracking-widest cursor-pointer"
      >
        ···
      </button>
    );
  });
};

const Comentado: React.FC<{ lei: LeiDoAcervo; artigo: ArtigoLeiSeca; memoria: boolean }> = ({ lei, artigo, memoria }) => {
  const [anotando, setAnotando] = useState(false);
  const rotulo = `${lei.sigla} ${artigo.numero}`;
  return (
    <article className="px-4 py-5 sm:px-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-slate-600">
            {artigo.numero}
            {artigo.atualizacao && ` · ${artigo.atualizacao}`}
          </p>
          <h3 className="text-base font-bold text-slate-900">{artigo.epigrafe}</h3>
        </div>
        <AcoesArtigo id={artigo.id} rotulo={rotulo} anotando={anotando} onAnotar={() => setAnotando((v) => !v)} />
      </div>
      <div className="font-serif text-base leading-relaxed text-slate-900 max-w-[72ch] whitespace-pre-line">
        {memoria ? <TextoComLacunas artigo={artigo} /> : renderizarTextoComGrifos(artigo.texto, artigo.grifos)}
      </div>
      {artigo.grifos.length > 0 && (
        <ul className="space-y-2">
          {artigo.grifos.map((g, i) => {
            const { Icone, badgeClass, rotulo: tipo } = ESTILO_GRIFO[g.tipo];
            return (
              <li key={i} className={`p-3 rounded-lg border text-sm flex items-start gap-2.5 ${badgeClass}`}>
                <Icone className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong className="font-semibold">{tipo}: </strong>
                  {g.nota}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <NotaArtigo id={artigo.id} rotulo={rotulo} anotando={anotando} onAnotar={setAnotando} />
    </article>
  );
};

/** Normas estaduais, municipais e resoluções: trechos escolhidos, sem o texto integral. */
export const ArtigosComentados: React.FC<{ lei: LeiDoAcervo }> = ({ lei }) => {
  const [memoria, setMemoria] = useState(false);
  const temLacunas = lei.comentados.some((a) => a.lacunas.length);
  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
      <div className="p-3 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="text-slate-600">
          Pontos selecionados desta norma. Leia o texto completo no diário oficial antes da prova.
        </p>
        {temLacunas && (
          <button
            type="button"
            aria-pressed={memoria}
            onClick={() => setMemoria((v) => !v)}
            className={`px-3 py-1.5 rounded-md font-medium border inline-flex items-center gap-1.5 cursor-pointer ${
              memoria
                ? 'bg-indigo-700 text-white border-indigo-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {memoria ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            Treinar memória
          </button>
        )}
      </div>
      {lei.comentados.map((artigo) => (
        <Comentado key={artigo.id} lei={lei} artigo={artigo} memoria={memoria} />
      ))}
    </div>
  );
};
