import React, { useState } from 'react';
import { CheckCircle2, Star, StickyNote } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  id: string;
  rotulo: string;
}

/** Favoritar, anotar e marcar como lido: os mesmos botões no texto integral e nos artigos comentados. */
export const AcoesArtigo: React.FC<Props & { anotando: boolean; onAnotar: () => void }> = ({
  id,
  rotulo,
  anotando,
  onAnotar,
}) => {
  const { progressoLeiSeca, alternarArtigoLido, alternarArtigoFavorito } = useApp();
  const lido = progressoLeiSeca.artigosLidos.includes(id);
  const favorito = progressoLeiSeca.artigosFavoritos.includes(id);
  const temNota = Boolean(progressoLeiSeca.notasArtigos[id]);

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={() => alternarArtigoFavorito(id)}
        aria-pressed={favorito}
        aria-label={`Favoritar ${rotulo}`}
        title={favorito ? 'Remover dos favoritos' : 'Favoritar'}
        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
          favorito
            ? 'bg-amber-50 border-amber-300 text-amber-700'
            : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
        }`}
      >
        <Star className={`w-4 h-4 ${favorito ? 'fill-amber-500' : ''}`} />
      </button>
      <button
        type="button"
        onClick={onAnotar}
        aria-expanded={anotando}
        aria-label={`Anotar em ${rotulo}`}
        title="Anotar"
        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
          temNota
            ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
            : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
        }`}
      >
        <StickyNote className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => alternarArtigoLido(id, rotulo)}
        aria-pressed={lido}
        aria-label={`${lido ? 'Desmarcar leitura de' : 'Marcar como lido'} ${rotulo}`}
        className={`px-3 py-2 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
          lido
            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
        }`}
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>{lido ? 'Lido' : 'Marcar lido'}</span>
      </button>
    </div>
  );
};

export const NotaArtigo: React.FC<Props & { anotando: boolean; onAnotar: (aberto: boolean) => void }> = ({
  id,
  rotulo,
  anotando,
  onAnotar,
}) => {
  const { progressoLeiSeca, salvarNotaArtigo } = useApp();
  const nota = progressoLeiSeca.notasArtigos[id] || '';
  const [rascunho, setRascunho] = useState(nota);
  if (!anotando && !nota) return null;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2 text-sm">
      {anotando ? (
        <>
          <textarea
            rows={3}
            autoFocus
            value={rascunho}
            aria-label={`Sua anotação em ${rotulo}`}
            onChange={(e) => setRascunho(e.target.value)}
            placeholder="Macete, súmula ou erro que você cometeu neste artigo"
            className="w-full p-2.5 border border-slate-300 rounded-md bg-white text-sm focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
          <div className="flex items-center justify-end gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setRascunho(nota);
                onAnotar(false);
              }}
              className="px-3 py-2 text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => {
                salvarNotaArtigo(id, rascunho);
                onAnotar(false);
              }}
              className="px-3 py-2 font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 cursor-pointer"
            >
              Salvar anotação
            </button>
          </div>
        </>
      ) : (
        <div className="flex items-start justify-between gap-3">
          <p className="text-slate-700 whitespace-pre-line">{nota}</p>
          <button
            type="button"
            onClick={() => onAnotar(true)}
            className="text-xs py-1 text-indigo-700 hover:underline font-medium cursor-pointer shrink-0"
          >
            Editar
          </button>
        </div>
      )}
    </div>
  );
};
