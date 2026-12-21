import React from 'react';
import { AbsoluteFill, Img, Interactive, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Celular, Fundo, Marca, Rotulo, Selo } from '../componentes/Base';
import { CLAMP, COR, fontFamily, MOLA, PRECOS, SUAVE } from '../tema';

const FERRAMENTAS = [
  { nome: 'Edital verticalizado', captura: 'capturas/d-claro-edital.png' },
  { nome: 'Lei seca grifada', captura: 'capturas/d-claro-lei-seca.png' },
  { nome: 'Flashcards', captura: 'capturas/d-claro-flashcards.png' },
  { nome: 'Discursivas', captura: 'capturas/d-claro-discursiva.png' },
  { nome: 'Caderno de erros', captura: 'capturas/d-claro-caderno-erros.png' },
  { nome: 'Cronograma adaptativo', captura: 'capturas/d-claro-cronograma.png' },
] as const;

/** Cena — grade com as outras ferramentas do app. */
export const Ferramentas: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 96, gap: 56 }}>
        <Interactive.Div
          name="Título"
          style={{
            fontSize: 80,
            fontWeight: 800,
            letterSpacing: -2.2,
            color: COR.branco,
            opacity: interpolate(frame, [0, 12], [0, 1], CLAMP),
            translate: interpolate(frame, [0, 20], ['0px 30px', '0px 0px'], { ...CLAMP, easing: MOLA }),
          }}
        >
          E o resto que o <span style={{ color: COR.laranja }}>edital pede</span>
        </Interactive.Div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 520px)', gap: '34px 40px' }}>
          {FERRAMENTAS.map((f, i) => {
            const inicio = 10 + i * 6;
            return (
              <div
                key={f.nome}
                style={{
                  opacity: interpolate(frame, [inicio, inicio + 12], [0, 1], CLAMP),
                  scale: interpolate(frame, [inicio, inicio + 20], [0.86, 1], { ...CLAMP, easing: MOLA }),
                }}
              >
                <div style={{ width: 520, height: 300, borderRadius: 22, overflow: 'hidden', border: `1px solid ${COR.borda}`, boxShadow: '0 24px 60px rgba(0,0,0,0.45)' }}>
                  <Img src={staticFile(f.captura)} style={{ width: 520, height: 325, objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                <div style={{ fontSize: 38, fontWeight: 700, color: COR.texto, marginTop: 14, textAlign: 'center' }}>{f.nome}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Cena — o app no celular, em tema claro e escuro. */
export const Celulares: React.FC = () => {
  const frame = useCurrentFrame();
  const entrada = (atraso: number) => ({
    opacity: interpolate(frame, [atraso, atraso + 12], [0, 1], CLAMP),
    translate: interpolate(frame, [atraso, atraso + 26], ['0px 220px', '0px 0px'], { ...CLAMP, easing: MOLA }),
  });
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 70 }}>
        <Interactive.Div
          name="Título"
          style={{ fontSize: 80, fontWeight: 800, letterSpacing: -2.2, color: COR.branco, opacity: interpolate(frame, [0, 12], [0, 1], CLAMP) }}
        >
          No celular. <span style={{ color: COR.laranja }}>No claro ou no escuro.</span>
        </Interactive.Div>
        <div style={{ position: 'absolute', top: 230, display: 'flex', alignItems: 'flex-start', gap: 70 }}>
          <Interactive.Div name="Celular esquerdo" style={{ ...entrada(8), rotate: '-5deg', marginTop: 60 }}>
            <Celular src="capturas/m-claro-questao.png" largura={330} />
          </Interactive.Div>
          <Interactive.Div name="Celular central" style={entrada(0)}>
            <Celular src="capturas/m-escuro-questao-explicacao.png" largura={380} />
          </Interactive.Div>
          <Interactive.Div name="Celular direito" style={{ ...entrada(14), rotate: '5deg', marginTop: 60 }}>
            <Celular src="capturas/m-claro-teoria.png" largura={330} />
          </Interactive.Div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Cartões de preço (valores reais dos planos no Stripe). */
export const CartoesPreco: React.FC<{ escala: number; vertical?: boolean; atraso?: number }> = ({ escala, vertical = false, atraso = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', gap: 36 * escala }}>
      {PRECOS.map((p, i) => {
        const inicio = atraso + i * 7;
        return (
          <div
            key={p.plano}
            style={{
              width: (vertical ? 860 : 470) * escala,
              padding: `${(vertical ? 34 : 44) * escala}px ${44 * escala}px`,
              borderRadius: 30 * escala,
              background: p.destaque ? 'linear-gradient(160deg, rgba(249,115,22,0.22), rgba(194,65,12,0.12))' : 'rgba(255,255,255,0.04)',
              border: `${2 * escala}px solid ${p.destaque ? COR.laranja : COR.borda}`,
              display: 'flex',
              flexDirection: vertical ? 'row' : 'column',
              alignItems: vertical ? 'center' : 'flex-start',
              justifyContent: 'space-between',
              gap: 10 * escala,
              position: 'relative',
              opacity: interpolate(frame, [inicio, inicio + 12], [0, 1], CLAMP),
              translate: interpolate(frame, [inicio, inicio + 22], ['0px 60px', '0px 0px'], { ...CLAMP, easing: MOLA }),
            }}
          >
            <div>
              <div style={{ fontSize: 40 * escala, fontWeight: 700, color: COR.texto }}>{p.plano}</div>
              <div style={{ fontSize: 30 * escala, fontWeight: 500, color: COR.textoSuave, marginTop: 4 * escala }}>{p.detalhe}</div>
            </div>
            <div style={{ textAlign: vertical ? 'right' : 'left' }}>
              <div style={{ fontSize: (vertical ? 76 : 70) * escala, fontWeight: 800, letterSpacing: -2 * escala, color: COR.branco, lineHeight: 1.05, whiteSpace: 'nowrap' }}>
                {p.preco}
              </div>
              <div style={{ fontSize: 30 * escala, fontWeight: 500, color: COR.textoSuave }}>{p.periodo}</div>
            </div>
            {p.destaque ? (
              <div
                style={{
                  position: 'absolute',
                  top: -22 * escala,
                  right: 30 * escala,
                  padding: `${8 * escala}px ${18 * escala}px`,
                  borderRadius: 40 * escala,
                  background: COR.laranjaForte,
                  color: COR.branco,
                  fontSize: 26 * escala,
                  fontWeight: 800,
                }}
              >
                Menor preço por mês
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

/** Cena — planos e teste grátis. */
export const Planos: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 64 }}>
        <div style={{ textAlign: 'center' }}>
          <Interactive.Div name="Rótulo" style={{ opacity: interpolate(frame, [0, 10], [0, 1], CLAMP) }}>
            <Rotulo texto="Planos e preços" tamanho={28} />
          </Interactive.Div>
          <Interactive.Div
            name="Título"
            style={{
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: -2.8,
              color: COR.branco,
              marginTop: 14,
              opacity: interpolate(frame, [4, 16], [0, 1], CLAMP),
              translate: interpolate(frame, [4, 24], ['0px 30px', '0px 0px'], { ...CLAMP, easing: MOLA }),
            }}
          >
            Comece com <span style={{ color: COR.laranja }}>7 dias grátis</span>
          </Interactive.Div>
          <Interactive.Div
            name="Sem cartão"
            style={{ fontSize: 40, fontWeight: 500, color: COR.textoSuave, marginTop: 14, opacity: interpolate(frame, [16, 28], [0, 1], CLAMP) }}
          >
            Sem cartão e sem cobrança automática no fim do teste.
          </Interactive.Div>
        </div>
        <CartoesPreco escala={1} atraso={22} />
        <Interactive.Div
          name="Pagamento"
          style={{ fontSize: 36, fontWeight: 600, color: COR.texto, opacity: interpolate(frame, [50, 62], [0, 1], CLAMP) }}
        >
          Pagamento por <span style={{ color: COR.laranja }}>Pix</span> ou <span style={{ color: COR.laranja }}>cartão</span>
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type FinalProps = { readonly chamada: string; readonly endereco: string };

/** Cena final — marca e chamada para ação. */
export const Final: React.FC<FinalProps> = ({ chamada, endereco }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Fundo />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 40 }}>
        <Interactive.Div
          name="Marca"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 34,
            opacity: interpolate(frame, [0, 12], [0, 1], CLAMP),
            scale: interpolate(frame, [0, 22], [0.8, 1], { ...CLAMP, easing: MOLA }),
          }}
        >
          <Selo tamanho={130} />
          <Marca tamanho={110} />
        </Interactive.Div>
        <Interactive.Div
          name="Chamada"
          style={{
            marginTop: 20,
            padding: '30px 64px',
            borderRadius: 100,
            background: COR.laranjaForte,
            color: COR.branco,
            fontSize: 60,
            fontWeight: 800,
            boxShadow: '0 30px 90px rgba(194,65,12,0.5)',
            opacity: interpolate(frame, [14, 26], [0, 1], CLAMP),
            scale: interpolate(frame, [14, 30, 60, 75, 90], [0.7, 1, 1, 1.04, 1], { ...CLAMP, easing: SUAVE }),
          }}
        >
          {chamada}
        </Interactive.Div>
        <Interactive.Div
          name="Endereço"
          style={{ fontSize: 44, fontWeight: 600, color: COR.texto, opacity: interpolate(frame, [26, 38], [0, 1], CLAMP) }}
        >
          {endereco}
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
