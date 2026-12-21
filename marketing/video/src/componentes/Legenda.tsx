import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CLAMP, COR, fontFamily, MOLA } from '../tema';

export type Fala = { readonly texto: string; readonly de: number; readonly ate: number };

/** Texto com *trechos* destacados em laranja. */
export const TextoMarcado: React.FC<{ texto: string; cor?: string }> = ({ texto, cor = COR.laranja }) => (
  <>
    {texto.split(/(\*[^*]+\*)/g).map((parte, i) =>
      parte.startsWith('*') ? (
        <span key={i} style={{ color: cor }}>
          {parte.slice(1, -1)}
        </span>
      ) : (
        <React.Fragment key={i}>{parte}</React.Fragment>
      ),
    )}
  </>
);

/** Legendas grandes, uma fala por vez, no estilo de vídeo curto. */
export const Legendas: React.FC<{ falas: readonly Fala[]; topo: number; tamanho?: number }> = ({ falas, topo, tamanho = 64 }) => {
  const frame = useCurrentFrame();
  const atual = falas.find((f) => frame >= f.de && frame < f.ate);
  if (!atual) return null;
  return (
    <div style={{ position: 'absolute', top: topo, left: 80, right: 80, display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          maxWidth: 920,
          padding: `${tamanho * 0.32}px ${tamanho * 0.5}px`,
          borderRadius: tamanho * 0.36,
          background: 'rgba(5,5,6,0.88)',
          border: '2px solid rgba(249,115,22,0.6)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.55)',
          fontFamily,
          fontWeight: 800,
          fontSize: tamanho,
          lineHeight: 1.16,
          letterSpacing: -tamanho * 0.015,
          color: COR.branco,
          textAlign: 'center',
          opacity: interpolate(frame, [atual.de, atual.de + 5], [0, 1], CLAMP),
          scale: interpolate(frame, [atual.de, atual.de + 10], [0.85, 1], { ...CLAMP, easing: MOLA }),
        }}
      >
        <TextoMarcado texto={atual.texto} />
      </div>
    </div>
  );
};
