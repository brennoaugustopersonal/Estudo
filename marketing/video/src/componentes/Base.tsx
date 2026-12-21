import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CLAMP, COR, fontFamily, MOLA, SUAVE } from '../tema';

/** Fundo obsidiana com brilho laranja que se desloca devagar e grade sutil. */
export const Fundo: React.FC<{ claro?: boolean }> = ({ claro = false }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: claro ? '#f6f6f7' : COR.fundo, fontFamily }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(55% 45% at ${interpolate(frame, [0, 900], [28, 72], CLAMP)}% 18%, rgba(249,115,22,${claro ? 0.16 : 0.24}), transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(40% 35% at ${interpolate(frame, [0, 900], [85, 40], CLAMP)}% 95%, rgba(194,65,12,${claro ? 0.1 : 0.2}), transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${claro ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.035)'} 1px, transparent 1px), linear-gradient(90deg, ${claro ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.035)'} 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(70% 70% at 50% 45%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(70% 70% at 50% 45%, black, transparent)',
        }}
      />
    </AbsoluteFill>
  );
};

/** Selo "MC" do app (M branco, C laranja). */
export const Selo: React.FC<{ tamanho: number }> = ({ tamanho }) => (
  <div
    style={{
      width: tamanho,
      height: tamanho,
      borderRadius: tamanho * 0.26,
      background: 'linear-gradient(145deg, #17171d, #0b0b0f)',
      border: `${Math.max(2, tamanho * 0.025)}px solid rgba(249,115,22,0.55)`,
      boxShadow: `0 ${tamanho * 0.12}px ${tamanho * 0.4}px rgba(249,115,22,0.28)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily,
      fontWeight: 800,
      fontSize: tamanho * 0.42,
      letterSpacing: -tamanho * 0.02,
      color: COR.branco,
    }}
  >
    M<span style={{ color: COR.laranja }}>C</span>
  </div>
);

/** Nome "MetaConcursos" como no app. */
export const Marca: React.FC<{ tamanho: number; claro?: boolean }> = ({ tamanho, claro = false }) => (
  <span style={{ fontFamily, fontWeight: 800, fontSize: tamanho, letterSpacing: -tamanho * 0.03, color: claro ? '#0b0b0f' : COR.branco }}>
    Meta<span style={{ color: COR.laranja }}>Concursos</span>
  </span>
);

/** Rótulo pequeno em caixa-alta acima dos títulos. */
export const Rotulo: React.FC<{ texto: string; tamanho?: number }> = ({ texto, tamanho = 26 }) => (
  <div
    style={{
      fontFamily,
      fontWeight: 700,
      fontSize: tamanho,
      letterSpacing: tamanho * 0.16,
      textTransform: 'uppercase',
      color: COR.laranja,
    }}
  >
    {texto}
  </div>
);

type JanelaProps = {
  readonly src: string;
  readonly largura: number;
  readonly zoomFinal?: number;
  readonly origem?: string;
  readonly endereco?: string;
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
};

/** Janela de navegador com a captura do app e um zoom lento (Ken Burns). */
export const JanelaNavegador: React.FC<JanelaProps> = ({
  src,
  largura,
  zoomFinal = 1.08,
  origem = '50% 30%',
  endereco = 'MetaConcursos',
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const barra = Math.round(largura * 0.036);
  const alturaImg = Math.round(largura / 1.6);
  return (
    <div
      style={{
        width: largura,
        borderRadius: largura * 0.014,
        overflow: 'hidden',
        background: '#17171d',
        border: `1px solid ${COR.borda}`,
        boxShadow: '0 40px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)',
        position: 'relative',
        ...style,
      }}
    >
      <div style={{ height: barra, display: 'flex', alignItems: 'center', gap: barra * 0.24, paddingLeft: barra * 0.45 }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <div key={c} style={{ width: barra * 0.3, height: barra * 0.3, borderRadius: '50%', background: c }} />
        ))}
        <div
          style={{
            marginLeft: barra * 0.5,
            height: barra * 0.56,
            width: largura * 0.32,
            borderRadius: barra,
            background: 'rgba(255,255,255,0.06)',
            color: COR.textoSuave,
            fontFamily,
            fontSize: barra * 0.34,
            display: 'flex',
            alignItems: 'center',
            paddingLeft: barra * 0.4,
          }}
        >
          {endereco}
        </div>
      </div>
      <div style={{ width: largura, height: alturaImg, overflow: 'hidden', position: 'relative' }}>
        <Img
          src={staticFile(src)}
          style={{
            width: largura,
            height: alturaImg,
            objectFit: 'cover',
            transformOrigin: origem,
            scale: interpolate(frame, [0, durationInFrames], [1, zoomFinal], { ...CLAMP, easing: SUAVE }),
          }}
        />
        {children}
      </div>
    </div>
  );
};

type CelularProps = {
  readonly src?: string;
  readonly largura: number;
  readonly zoomFinal?: number;
  readonly origem?: string;
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
};

/** Moldura de celular (proporção 390×844) com captura ou vídeo dentro. */
export const Celular: React.FC<CelularProps> = ({ src, largura, zoomFinal = 1.04, origem = '50% 20%', style, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const borda = Math.round(largura * 0.035);
  const larguraTela = largura - borda * 2;
  const alturaTela = Math.round(larguraTela * (844 / 390));
  const raio = largura * 0.13;
  return (
    <div
      style={{
        width: largura,
        height: alturaTela + borda * 2,
        borderRadius: raio,
        padding: borda,
        background: 'linear-gradient(160deg, #2a2a31, #0d0d11 45%, #1d1d23)',
        boxShadow: '0 50px 140px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.08)',
        position: 'relative',
        ...style,
      }}
    >
      <div style={{ width: larguraTela, height: alturaTela, borderRadius: raio - borda, overflow: 'hidden', position: 'relative', background: '#000' }}>
        {src ? (
          <Img
            src={staticFile(src)}
            style={{
              width: larguraTela,
              height: alturaTela,
              objectFit: 'cover',
              transformOrigin: origem,
              scale: interpolate(frame, [0, durationInFrames], [1, zoomFinal], { ...CLAMP, easing: SUAVE }),
            }}
          />
        ) : null}
        {children}
        <div
          style={{
            position: 'absolute',
            top: larguraTela * 0.025,
            left: '50%',
            translate: '-50% 0',
            width: larguraTela * 0.3,
            height: larguraTela * 0.075,
            borderRadius: larguraTela,
            background: '#000',
          }}
        />
      </div>
    </div>
  );
};

/** Item de lista com marcador laranja que entra deslizando. */
export const ItemLista: React.FC<{ texto: string; atraso: number; tamanho: number }> = ({ texto, atraso, tamanho }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: tamanho * 0.5,
        opacity: interpolate(frame, [atraso, atraso + 14], [0, 1], CLAMP),
        translate: interpolate(frame, [atraso, atraso + 18], ['-40px 0px', '0px 0px'], { ...CLAMP, easing: MOLA }),
      }}
    >
      <div
        style={{
          width: tamanho * 1.15,
          height: tamanho * 1.15,
          borderRadius: tamanho * 0.32,
          background: 'rgba(249,115,22,0.16)',
          border: '1px solid rgba(249,115,22,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: COR.laranja,
          fontSize: tamanho * 0.75,
          fontWeight: 800,
          flexShrink: 0,
        }}
      >
        ✓
      </div>
      <span style={{ fontFamily, fontSize: tamanho, fontWeight: 600, color: COR.texto, lineHeight: 1.2 }}>{texto}</span>
    </div>
  );
};

/** Etiqueta flutuante que aponta um detalhe da tela. */
export const Etiqueta: React.FC<{ texto: string; atraso: number; tamanho: number; style?: React.CSSProperties }> = ({
  texto,
  atraso,
  tamanho,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        padding: `${tamanho * 0.45}px ${tamanho * 0.8}px`,
        borderRadius: tamanho * 2,
        background: COR.laranjaForte,
        color: COR.branco,
        fontFamily,
        fontWeight: 700,
        fontSize: tamanho,
        boxShadow: '0 18px 50px rgba(194,65,12,0.45)',
        whiteSpace: 'nowrap',
        opacity: interpolate(frame, [atraso, atraso + 10], [0, 1], CLAMP),
        scale: interpolate(frame, [atraso, atraso + 16], [0.6, 1], { ...CLAMP, easing: MOLA }),
        ...style,
      }}
    >
      {texto}
    </div>
  );
};

/** Região de uma captura, em frações da imagem (x e w sobre a largura, y sobre a altura). */
export type Regiao = { readonly x: number; readonly y: number; readonly w: number };

type RecorteProps = {
  readonly src: string;
  readonly largura: number;
  readonly altura: number;
  readonly de: Regiao;
  readonly ate?: Regiao;
  readonly proporcao?: number;
  readonly style?: React.CSSProperties;
};

/** Mostra só uma região da captura, com aproximação suave de `de` até `ate`. */
export const Recorte: React.FC<RecorteProps> = ({ src, largura, altura, de, ate, proporcao = 1.6, style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = ate ? interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], { ...CLAMP, easing: SUAVE }) : 0;
  const fim = ate ?? de;
  const w = de.w + (fim.w - de.w) * p;
  const x = de.x + (fim.x - de.x) * p;
  const y = de.y + (fim.y - de.y) * p;
  const larguraImg = largura / w;
  const alturaImg = larguraImg / proporcao;
  return (
    <div style={{ width: largura, height: altura, overflow: 'hidden', position: 'relative', background: '#fff', ...style }}>
      <Img src={staticFile(src)} style={{ position: 'absolute', width: larguraImg, height: alturaImg, left: -x * larguraImg, top: -y * alturaImg }} />
    </div>
  );
};
