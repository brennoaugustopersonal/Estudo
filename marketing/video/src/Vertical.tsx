import React from 'react';
import { Video } from '@remotion/media';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { AbsoluteFill, Img, Interactive, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Celular, Etiqueta, Fundo, Marca, Recorte, Regiao, Rotulo, Selo } from './componentes/Base';
import { Fala, Legendas, TextoMarcado } from './componentes/Legenda';
import { CartoesPreco } from './cenas/Fechamento';
import { CLAMP, COR, fontFamily, formatarNumero, MOLA, NUMEROS, SUAVE } from './tema';

const GRAVACAO = 'gravacoes/mobile-escuro.mp4';

/** Título no topo das cenas verticais (área segura: 80 px nas laterais, 100 px no topo). */
const TituloVertical: React.FC<{ texto: string; tamanho?: number; atraso?: number }> = ({ texto, tamanho = 92, atraso = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Título"
      style={{
        position: 'absolute',
        top: 130,
        left: 80,
        right: 80,
        textAlign: 'center',
        fontFamily,
        fontWeight: 800,
        fontSize: tamanho,
        lineHeight: 1.06,
        letterSpacing: -tamanho * 0.025,
        color: COR.branco,
        whiteSpace: 'pre-line',
        opacity: interpolate(frame, [atraso, atraso + 12], [0, 1], CLAMP),
        translate: interpolate(frame, [atraso, atraso + 22], ['0px 40px', '0px 0px'], { ...CLAMP, easing: MOLA }),
      }}
    >
      <TextoMarcado texto={texto} />
    </Interactive.Div>
  );
};

/** Celular grande que sobe e "sangra" pela base da tela. */
const CelularSubindo: React.FC<{ src: string; origem?: string; children?: React.ReactNode }> = ({ src, origem, children }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Celular"
      style={{
        position: 'absolute',
        top: 560,
        left: '50%',
        marginLeft: -340,
        opacity: interpolate(frame, [4, 14], [0, 1], CLAMP),
        translate: interpolate(frame, [4, 30], ['0px 400px', '0px 0px'], { ...CLAMP, easing: MOLA }),
      }}
    >
      <Celular src={src} largura={680} zoomFinal={1.06} origem={origem}>
        {children}
      </Celular>
    </Interactive.Div>
  );
};

const CenaCelular: React.FC<{ titulo: string; src: string; origem?: string; etiqueta?: string }> = ({ titulo, src, origem, etiqueta }) => (
  <AbsoluteFill style={{ fontFamily }}>
    <Fundo />
    <TituloVertical texto={titulo} />
    <CelularSubindo src={src} origem={origem} />
    {etiqueta ? <Etiqueta texto={etiqueta} atraso={40} tamanho={40} style={{ top: 1180, left: 80 }} /> : null}
  </AbsoluteFill>
);

/** Cartão com recorte de uma tela de computador (para telas sem versão de celular capturada). */
const CartaoTela: React.FC<{ src: string; de: Regiao; ate?: Regiao; top: number; altura: number }> = ({ src, de, ate, top, altura }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Recorte da tela"
      style={{
        position: 'absolute',
        top,
        left: 70,
        borderRadius: 40,
        overflow: 'hidden',
        border: `2px solid ${COR.borda}`,
        boxShadow: '0 40px 120px rgba(0,0,0,0.6)',
        opacity: interpolate(frame, [4, 14], [0, 1], CLAMP),
        translate: interpolate(frame, [4, 30], ['0px 300px', '0px 0px'], { ...CLAMP, easing: MOLA }),
      }}
    >
      <Recorte src={src} largura={940} altura={altura} de={de} ate={ate} />
    </Interactive.Div>
  );
};

const GanchoVertical: React.FC<{ linha1: string; linha2: string }> = ({ linha1, linha2 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ justifyContent: 'center', padding: '0 90px', gap: 40 }}>
        <Interactive.Div
          name="Linha 1"
          style={{
            fontSize: 124,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: -3.5,
            color: COR.branco,
            opacity: interpolate(frame, [0, 10], [0, 1], CLAMP),
            translate: interpolate(frame, [0, 18], ['0px 50px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          <TextoMarcado texto={linha1} />
        </Interactive.Div>
        <Interactive.Div
          name="Linha 2"
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.15,
            color: COR.texto,
            opacity: interpolate(frame, [28, 40], [0, 1], CLAMP),
            translate: interpolate(frame, [28, 46], ['0px 40px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          <TextoMarcado texto={linha2} />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Cartão final vertical com preços e chamada. */
const FinalVertical: React.FC<{ chamada: string; endereco: string; comPrecos?: boolean }> = ({ chamada, endereco, comPrecos = true }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: comPrecos ? 50 : 70, padding: '100px 80px' }}>
        <Interactive.Div
          name="Marca"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            opacity: interpolate(frame, [0, 10], [0, 1], CLAMP),
            scale: interpolate(frame, [0, 20], [0.8, 1], { ...CLAMP, easing: MOLA }),
          }}
        >
          <Selo tamanho={110} />
          <Marca tamanho={84} />
        </Interactive.Div>
        <Interactive.Div
          name="Teste grátis"
          style={{
            textAlign: 'center',
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: -3,
            color: COR.branco,
            opacity: interpolate(frame, [6, 18], [0, 1], CLAMP),
          }}
        >
          <span style={{ color: COR.laranja }}>7 dias grátis</span>
          <div style={{ fontSize: 48, fontWeight: 600, letterSpacing: 0, color: COR.textoSuave, marginTop: 20, lineHeight: 1.25 }}>
            Sem cartão e sem cobrança
            <br />
            automática no fim do teste
          </div>
        </Interactive.Div>
        {comPrecos ? <CartoesPreco escala={1} vertical atraso={16} /> : null}
        <Interactive.Div
          name="Chamada"
          style={{
            padding: '30px 60px',
            borderRadius: 100,
            background: COR.laranjaForte,
            color: COR.branco,
            fontSize: 56,
            fontWeight: 800,
            textAlign: 'center',
            boxShadow: '0 30px 90px rgba(194,65,12,0.5)',
            opacity: interpolate(frame, [30, 40], [0, 1], CLAMP),
            scale: interpolate(frame, [30, 44, 80, 92, 104], [0.7, 1, 1, 1.05, 1], { ...CLAMP, easing: SUAVE }),
          }}
        >
          {chamada}
        </Interactive.Div>
        <Interactive.Div name="Endereço" style={{ fontSize: 46, fontWeight: 600, color: COR.texto, opacity: interpolate(frame, [38, 50], [0, 1], CLAMP) }}>
          {endereco}
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type ChamadaProps = { readonly chamada: string; readonly endereco: string };

const T = 10;

/** Reels/TikTok/Shorts de apresentação, 9:16, ~26 s. */
export const Reels: React.FC<ChamadaProps> = ({ chamada, endereco }) => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Gancho" durationInFrames={90}>
      <GanchoVertical linha1="Vai prestar *concurso*?" linha2="Olha o que cabe em um app só." />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Questões" durationInFrames={135}>
      <CenaCelular titulo={`*${formatarNumero(NUMEROS.questoesOficiais)} questões*\nde provas oficiais`} src="capturas/m-claro-questao.png" etiqueta="Cebraspe e FGV" />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Teoria" durationInFrames={135}>
      <CenaCelular titulo={'Teoria com *macete*\ne pegadinha'} src="capturas/m-claro-teoria.png" etiqueta="Aula completa ou revisão rápida" />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Simulado" durationInFrames={135}>
      <CenaCelular titulo={'Simulado com\n*conferência*'} src="capturas/m-escuro-conferencia.png" origem="50% 30%" etiqueta="Antes de entregar" />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Painel" durationInFrames={135}>
      <AbsoluteFill style={{ fontFamily }}>
        <Fundo />
        <TituloVertical texto={'Sua evolução\n*em números*'} />
        <CartaoTela
          src="capturas/d-claro-painel-graficos.png"
          de={{ x: 0.07, y: 0.24, w: 0.6 }}
          ate={{ x: 0.075, y: 0.255, w: 0.52 }}
          top={520}
          altura={900}
        />
        <div style={{ position: 'absolute', top: 1450, left: 80, right: 80, textAlign: 'center', fontSize: 34, fontWeight: 500, color: COR.textoSuave }}>
          Números de uma conta de demonstração
        </div>
      </AbsoluteFill>
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Final" durationInFrames={220}>
      <FinalVertical chamada={chamada} endereco={endereco} />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
// 90 + 135×4 + 220 − 5×10
export const DURACAO_REELS = 800;

/** Gravação de tela real do app, emoldurada, com um trecho escolhido. */
const Gravacao: React.FC<{ inicioSegundos: number }> = ({ inicioSegundos }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Gravação de tela"
      style={{
        position: 'absolute',
        top: 400,
        left: '50%',
        marginLeft: -300,
        width: 600,
        height: 1298,
        borderRadius: 48,
        overflow: 'hidden',
        border: '3px solid rgba(255,255,255,0.12)',
        boxShadow: '0 40px 120px rgba(0,0,0,0.6)',
        opacity: interpolate(frame, [0, 8], [0, 1], CLAMP),
        scale: interpolate(frame, [0, 16], [0.94, 1], { ...CLAMP, easing: MOLA }),
      }}
    >
      <Video src={staticFile(GRAVACAO)} trimBefore={Math.round(inicioSegundos * fps)} muted style={{ width: 600, height: 1298, objectFit: 'cover' }} />
    </Interactive.Div>
  );
};

const CapturaEmoldurada: React.FC<{ src: string; origem?: string }> = ({ src, origem = '50% 30%' }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <Interactive.Div
      name="Captura"
      style={{
        position: 'absolute',
        top: 400,
        left: '50%',
        marginLeft: -300,
        width: 600,
        height: 1298,
        borderRadius: 48,
        overflow: 'hidden',
        border: '3px solid rgba(255,255,255,0.12)',
        boxShadow: '0 40px 120px rgba(0,0,0,0.6)',
        opacity: interpolate(frame, [0, 8], [0, 1], CLAMP),
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: 600,
          height: 1298,
          objectFit: 'cover',
          transformOrigin: origem,
          scale: interpolate(frame, [0, durationInFrames], [1, 1.12], { ...CLAMP, easing: SUAVE }),
        }}
      />
    </Interactive.Div>
  );
};

const GanchoUgc: React.FC<{ texto: string }> = ({ texto }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Gancho"
      style={{
        position: 'absolute',
        top: 110,
        left: 80,
        right: 80,
        textAlign: 'center',
        fontFamily,
        fontWeight: 800,
        fontSize: 76,
        lineHeight: 1.08,
        letterSpacing: -1.8,
        color: COR.branco,
        whiteSpace: 'pre-line',
        opacity: interpolate(frame, [0, 8], [0, 1], CLAMP),
        translate: interpolate(frame, [0, 16], ['0px -30px', '0px 0px'], { ...CLAMP, easing: MOLA }),
      }}
    >
      <TextoMarcado texto={texto} />
    </Interactive.Div>
  );
};

export type Trecho =
  | { readonly tipo: 'gravacao'; readonly inicioSegundos: number; readonly duracao: number }
  | { readonly tipo: 'captura'; readonly src: string; readonly origem?: string; readonly duracao: number }
  | { readonly tipo: 'recorte'; readonly src: string; readonly de: Regiao; readonly ate?: Regiao; readonly altura: number; readonly duracao: number };

export type UgcProps = {
  readonly gancho: string;
  readonly trechos: readonly Trecho[];
  readonly falas: readonly Fala[];
  readonly chamada: string;
  readonly endereco: string;
};

/**
 * Vídeo curto no formato UGC sem rosto (gravação de tela + legenda), em tom de tutorial.
 * Não simula depoimento: mostra o app funcionando e diz só o que ele faz.
 */
export const Ugc: React.FC<UgcProps> = ({ gancho, trechos, falas, chamada, endereco }) => {
  const { fps } = useVideoConfig();
  let cursor = 0;
  const blocos = trechos.map((t, i) => {
    const de = cursor;
    cursor += t.duracao;
    return (
      <Sequence key={i} name={`Trecho ${i + 1}`} from={de} durationInFrames={t.duracao} layout="absolute-fill">
        {t.tipo === 'gravacao' ? <Gravacao inicioSegundos={t.inicioSegundos} /> : null}
        {t.tipo === 'captura' ? <CapturaEmoldurada src={t.src} origem={t.origem} /> : null}
        {t.tipo === 'recorte' ? <CartaoTela src={t.src} de={t.de} ate={t.ate} altura={t.altura} top={Math.round(400 + (1298 - t.altura) / 2)} /> : null}
      </Sequence>
    );
  });
  const fimConteudo = cursor;
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <Sequence name="Conteúdo" durationInFrames={fimConteudo} layout="absolute-fill">
        {blocos}
        <GanchoUgc texto={gancho} />
        <Legendas falas={falas} topo={1490} tamanho={62} />
        <div style={{ position: 'absolute', bottom: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Rotulo texto="Telas reais do app" tamanho={24} />
        </div>
      </Sequence>
      <Sequence name="Final" from={fimConteudo} durationInFrames={4 * fps} layout="absolute-fill">
        <FinalVertical chamada={chamada} endereco={endereco} comPrecos={false} />
      </Sequence>
    </AbsoluteFill>
  );
};
