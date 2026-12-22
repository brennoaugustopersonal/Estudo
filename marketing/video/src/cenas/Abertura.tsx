import React from 'react';
import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from 'remotion';
import { Fundo, Marca, Rotulo, Selo } from '../componentes/Base';
import { CLAMP, COR, fontFamily, formatarNumero, MOLA, NUMEROS, SUAVE } from '../tema';

/** Cena 1 — gancho: a dúvida de quem acabou de ver o edital. */
export const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ justifyContent: 'center', padding: '0 160px', gap: 28 }}>
        <Interactive.Div
          name="Linha 1"
          style={{
            fontSize: 112,
            fontWeight: 800,
            letterSpacing: -3,
            color: COR.texto,
            opacity: interpolate(frame, [0, 12, 44, 60], [0, 1, 1, 0.38], CLAMP),
            translate: interpolate(frame, [0, 18], ['0px 40px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          Edital publicado.
        </Interactive.Div>
        <Interactive.Div
          name="Linha 2"
          style={{
            fontSize: 112,
            fontWeight: 800,
            letterSpacing: -3,
            color: COR.branco,
            opacity: interpolate(frame, [46, 58], [0, 1], CLAMP),
            translate: interpolate(frame, [46, 64], ['0px 40px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          Por onde você <span style={{ color: COR.laranja }}>começa?</span>
          <div
            style={{
              height: 10,
              marginTop: 14,
              borderRadius: 10,
              background: COR.laranja,
              width: interpolate(frame, [64, 92], [0, 700], { ...CLAMP, easing: SUAVE }),
            }}
          />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Cena 2 — marca e promessa (texto igual ao da página inicial do app). */
export const Marcacao: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 44 }}>
        <Interactive.Div
          name="Selo"
          style={{
            opacity: interpolate(frame, [0, 10], [0, 1], CLAMP),
            scale: interpolate(frame, [0, 22], [0.5, 1], { ...CLAMP, easing: MOLA }),
          }}
        >
          <Selo tamanho={168} />
        </Interactive.Div>
        <Interactive.Div
          name="Marca"
          style={{
            opacity: interpolate(frame, [12, 26], [0, 1], CLAMP),
            translate: interpolate(frame, [12, 30], ['0px 30px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          <Marca tamanho={104} />
        </Interactive.Div>
        <Interactive.Div
          name="Promessa"
          style={{
            textAlign: 'center',
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.18,
            letterSpacing: -1.5,
            color: COR.texto,
            maxWidth: 1400,
            opacity: interpolate(frame, [34, 50], [0, 1], CLAMP),
            translate: interpolate(frame, [34, 54], ['0px 30px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          Da teoria à revisão, <span style={{ color: COR.laranja }}>um plano de estudo</span>
          <br />
          para a sua carreira.
        </Interactive.Div>
        <Interactive.Div name="Rótulo" style={{ opacity: interpolate(frame, [56, 70], [0, 1], CLAMP) }}>
          <Rotulo texto="Concursos militares e policiais" tamanho={30} />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const CONTADORES = [
  { valor: NUMEROS.questoesOficiais, rotulo: 'questões de provas oficiais' },
  { valor: NUMEROS.provasOficiais, rotulo: 'provas da Cebraspe e da FGV' },
  { valor: NUMEROS.aulas, rotulo: 'aulas de teoria' },
  { valor: NUMEROS.flashcards, rotulo: 'flashcards' },
] as const;

/** Cena 3 — números verificados da base do app, contando para cima. */
export const Numeros: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 90 }}>
        <Interactive.Div
          name="Título"
          style={{
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: -2,
            color: COR.branco,
            opacity: interpolate(frame, [0, 14], [0, 1], CLAMP),
            translate: interpolate(frame, [0, 20], ['0px 30px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          Conteúdo de verdade, <span style={{ color: COR.laranja }}>já organizado</span>
        </Interactive.Div>
        <div style={{ display: 'flex', gap: 40 }}>
          {CONTADORES.map((c, i) => {
            const inicio = 14 + i * 9;
            return (
              <div
                key={c.rotulo}
                style={{
                  width: 380,
                  padding: '46px 30px',
                  borderRadius: 32,
                  background: 'rgba(255,255,255,0.035)',
                  border: `1px solid ${COR.borda}`,
                  textAlign: 'center',
                  opacity: interpolate(frame, [inicio, inicio + 12], [0, 1], CLAMP),
                  translate: interpolate(frame, [inicio, inicio + 20], ['0px 50px', '0px 0px'], { ...CLAMP, easing: MOLA }),
                }}
              >
                <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3, color: COR.laranja, fontVariantNumeric: 'tabular-nums' }}>
                  {formatarNumero(interpolate(frame, [inicio, inicio + 50], [0, c.valor], { ...CLAMP, easing: SUAVE }))}
                </div>
                <div style={{ fontSize: 34, fontWeight: 600, color: COR.texto, marginTop: 6, lineHeight: 1.2 }}>{c.rotulo}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
