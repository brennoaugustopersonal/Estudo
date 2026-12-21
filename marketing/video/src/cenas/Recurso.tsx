import React from 'react';
import { AbsoluteFill, Img, Interactive, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Etiqueta, Fundo, ItemLista, JanelaNavegador, Rotulo } from '../componentes/Base';
import { CLAMP, COR, fontFamily, MOLA } from '../tema';

export type RecursoProps = {
  readonly rotulo: string;
  readonly titulo: string;
  readonly destaque: string;
  readonly itens: readonly string[];
  readonly captura: string;
  readonly captura2?: string;
  readonly origem?: string;
  readonly etiqueta?: string;
  readonly nota?: string;
};

/** Cena de recurso: texto à esquerda, tela real do app à direita. */
export const Recurso: React.FC<RecursoProps> = ({ rotulo, titulo, destaque, itens, captura, captura2, origem, etiqueta, nota }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', padding: '0 90px 0 120px', gap: 70 }}>
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', gap: 30, flexShrink: 0 }}>
          <Interactive.Div name="Rótulo" style={{ opacity: interpolate(frame, [0, 10], [0, 1], CLAMP) }}>
            <Rotulo texto={rotulo} tamanho={28} />
          </Interactive.Div>
          <Interactive.Div
            name="Título"
            style={{
              fontSize: 80,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2.4,
              color: COR.branco,
              opacity: interpolate(frame, [4, 18], [0, 1], CLAMP),
              translate: interpolate(frame, [4, 24], ['0px 36px', '0px 0px'], { ...CLAMP, easing: MOLA }),
            }}
          >
            {titulo} <span style={{ color: COR.laranja }}>{destaque}</span>
          </Interactive.Div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 18 }}>
            {itens.map((item, i) => (
              <ItemLista key={item} texto={item} atraso={26 + i * 12} tamanho={40} />
            ))}
          </div>
        </div>
        <Interactive.Div
          name="Tela do app"
          style={{
            position: 'relative',
            opacity: interpolate(frame, [6, 20], [0, 1], CLAMP),
            translate: interpolate(frame, [6, 34], ['160px 0px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          <JanelaNavegador src={captura} largura={1010} origem={origem} zoomFinal={1.1}>
            {captura2 ? (
              <Img
                src={staticFile(captura2)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: interpolate(frame, [100, 114], [0, 1], CLAMP),
                }}
              />
            ) : null}
          </JanelaNavegador>
          {etiqueta ? <Etiqueta texto={etiqueta} atraso={70} tamanho={30} style={{ left: -40, bottom: 70 }} /> : null}
          {nota ? (
            <div style={{ position: 'absolute', bottom: -52, right: 0, fontSize: 24, fontWeight: 500, color: COR.textoSuave }}>{nota}</div>
          ) : null}
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
