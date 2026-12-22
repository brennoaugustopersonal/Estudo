import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { Celular, Fundo, ItemLista, JanelaNavegador, Marca, Recorte, Rotulo, Selo } from './componentes/Base';
import { TextoMarcado } from './componentes/Legenda';
import { CartoesPreco } from './cenas/Fechamento';
import { COR, fontFamily, NUMEROS, formatarNumero } from './tema';

export type PecaProps = {
  readonly peca: 'capa' | 'questoes' | 'teoria' | 'simulado' | 'planos' | 'feed' | 'story' | 'banner';
  readonly endereco: string;
};

const Cabecalho: React.FC<{ tamanho?: number; pagina?: string }> = ({ tamanho = 54, pagina }) => (
  <div style={{ position: 'absolute', top: 80, left: 80, right: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <Selo tamanho={tamanho * 1.2} />
      <Marca tamanho={tamanho} />
    </div>
    {pagina ? <div style={{ fontFamily, fontSize: 32, fontWeight: 700, color: COR.textoSuave }}>{pagina}</div> : null}
  </div>
);

const Titulo: React.FC<{ texto: string; tamanho: number; style?: React.CSSProperties }> = ({ texto, tamanho, style }) => (
  <div
    style={{
      fontFamily,
      fontWeight: 800,
      fontSize: tamanho,
      lineHeight: 1.04,
      letterSpacing: -tamanho * 0.028,
      color: COR.branco,
      whiteSpace: 'pre-line',
      ...style,
    }}
  >
    <TextoMarcado texto={texto} />
  </div>
);

const Arraste: React.FC<{ esquerda?: boolean }> = ({ esquerda = false }) => (
  <div style={{ position: 'absolute', bottom: 90, [esquerda ? 'left' : 'right']: 80, fontFamily, fontSize: 34, fontWeight: 700, color: COR.laranja }}>Arraste →</div>
);

const Conteudo: React.FC<PecaProps> = ({ peca, endereco }) => {
  switch (peca) {
    case 'capa':
      return (
        <>
          <Cabecalho pagina="1/5" />
          <div style={{ position: 'absolute', top: 230, left: 80, right: 80 }}>
            <Rotulo texto="Concursos militares e policiais" tamanho={30} />
            <Titulo texto={'Seu estudo para\nconcurso, *do edital\nà revisão*'} tamanho={100} style={{ marginTop: 26 }} />
          </div>
          <div style={{ position: 'absolute', top: 760, left: 560, rotate: '6deg' }}>
            <Celular src="capturas/m-escuro-questao-explicacao.png" largura={420} zoomFinal={1} />
          </div>
          <div style={{ position: 'absolute', top: 820, left: 80, display: 'flex', flexDirection: 'column', gap: 22 }}>
            <ItemLista texto="Questões" atraso={0} tamanho={44} />
            <ItemLista texto="Teoria" atraso={0} tamanho={44} />
            <ItemLista texto="Simulados" atraso={0} tamanho={44} />
            <ItemLista texto="Desempenho" atraso={0} tamanho={44} />
          </div>
          <Arraste esquerda />
        </>
      );
    case 'questoes':
      return (
        <>
          <Cabecalho pagina="2/5" />
          <div style={{ position: 'absolute', top: 220, left: 80, right: 80 }}>
            <Titulo texto={`*${formatarNumero(NUMEROS.questoesOficiais)} questões*\nde provas oficiais`} tamanho={96} />
            <div style={{ fontFamily, fontSize: 44, fontWeight: 600, color: COR.texto, marginTop: 24, lineHeight: 1.25 }}>
              {NUMEROS.provasOficiais} provas da Cebraspe e da FGV,
              <br />com gabarito definitivo.
            </div>
          </div>
          <div style={{ position: 'absolute', top: 640, left: '50%', marginLeft: -270 }}>
            <Celular src="capturas/m-claro-questao.png" largura={540} zoomFinal={1} />
          </div>
          <Arraste />
        </>
      );
    case 'teoria':
      return (
        <>
          <Cabecalho pagina="3/5" />
          <div style={{ position: 'absolute', top: 220, left: 80, right: 80 }}>
            <Titulo texto={'Teoria pelo edital,\n*aula por aula*'} tamanho={96} />
            <div style={{ fontFamily, fontSize: 44, fontWeight: 600, color: COR.texto, marginTop: 24, lineHeight: 1.25 }}>
              Quadros comparativos, macetes,
              <br />
              pegadinhas e jurisprudência.
            </div>
          </div>
          <div style={{ position: 'absolute', top: 650, left: 80, borderRadius: 36, overflow: 'hidden', border: `2px solid ${COR.borda}`, boxShadow: '0 40px 120px rgba(0,0,0,0.6)' }}>
            <Recorte src="capturas/d-claro-teoria-tabela.png" largura={920} altura={560} de={{ x: 0.305, y: 0.155, w: 0.605 }} />
          </div>
          <Arraste />
        </>
      );
    case 'simulado':
      return (
        <>
          <Cabecalho pagina="4/5" />
          <div style={{ position: 'absolute', top: 220, left: 80, right: 80 }}>
            <Titulo texto={'Simulado com\n*cara de prova*'} tamanho={96} />
            <div style={{ fontFamily, fontSize: 44, fontWeight: 600, color: COR.texto, marginTop: 24, lineHeight: 1.25 }}>
              Cronômetro, cartão-resposta e
              <br />
              conferência antes de entregar.
            </div>
          </div>
          <div style={{ position: 'absolute', top: 640, left: '50%', marginLeft: -270 }}>
            <Celular src="capturas/m-escuro-conferencia.png" largura={540} zoomFinal={1} />
          </div>
          <Arraste />
        </>
      );
    case 'planos':
      return (
        <>
          <Cabecalho pagina="5/5" />
          <div style={{ position: 'absolute', top: 220, left: 80, right: 80 }}>
            <Titulo texto={'Comece com\n*7 dias grátis*'} tamanho={100} />
            <div style={{ fontFamily, fontSize: 40, fontWeight: 600, color: COR.textoSuave, marginTop: 20 }}>Sem cartão e sem cobrança automática no fim do teste.</div>
          </div>
          <div style={{ position: 'absolute', top: 610, left: 153 }}>
            <CartoesPreco escala={0.9} vertical />
          </div>
          <div style={{ position: 'absolute', bottom: 90, left: 80, right: 80, fontFamily, fontSize: 38, fontWeight: 700, color: COR.texto }}>
            Pix ou cartão · <span style={{ color: COR.laranja }}>{endereco}</span>
          </div>
        </>
      );
    case 'feed':
      return (
        <>
          <Cabecalho tamanho={48} />
          <div style={{ position: 'absolute', top: 200, left: 80, right: 80 }}>
            <Titulo texto={'Da teoria à revisão,\n*um plano de estudo*\npara a sua carreira.'} tamanho={78} />
          </div>
          <div style={{ position: 'absolute', top: 540, left: 80 }}>
            <JanelaNavegador src="capturas/d-claro-questao-explicacao.png" largura={1240} zoomFinal={1} />
          </div>
        </>
      );
    case 'story':
      return (
        <>
          <Cabecalho />
          <div style={{ position: 'absolute', top: 240, left: 80, right: 80, textAlign: 'center' }}>
            <Titulo texto={'Questões, teoria\ne simulados\n*no mesmo app*'} tamanho={104} />
          </div>
          <div style={{ position: 'absolute', top: 760, left: '50%', marginLeft: -270 }}>
            <Celular src="capturas/m-escuro-questao-explicacao.png" largura={540} zoomFinal={1} />
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 160,
              left: '50%',
              translate: '-50% 0',
              padding: '30px 56px',
              borderRadius: 100,
              background: COR.laranjaForte,
              color: COR.branco,
              fontFamily,
              fontSize: 54,
              fontWeight: 800,
              whiteSpace: 'nowrap',
              boxShadow: '0 30px 90px rgba(194,65,12,0.6)',
            }}
          >
            7 dias grátis · {endereco}
          </div>
        </>
      );
    case 'banner':
      return (
        <>
          <div style={{ position: 'absolute', top: 64, left: 64, display: 'flex', alignItems: 'center', gap: 14 }}>
            <Selo tamanho={50} />
            <Marca tamanho={40} />
          </div>
          <div style={{ position: 'absolute', top: 160, left: 64, width: 560 }}>
            <Titulo texto={'Da teoria à revisão,\n*um plano de estudo*'} tamanho={56} />
            <div style={{ fontFamily, fontSize: 26, fontWeight: 600, color: COR.texto, marginTop: 22, lineHeight: 1.4 }}>
              {formatarNumero(NUMEROS.questoesOficiais)} questões de provas oficiais
              <br />
              {NUMEROS.carreiras} carreiras no catálogo
            </div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 28,
                padding: '16px 30px',
                borderRadius: 60,
                background: COR.laranjaForte,
                color: COR.branco,
                fontFamily,
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              Teste 7 dias grátis
            </div>
          </div>
          <div style={{ position: 'absolute', top: 120, left: 660 }}>
            <JanelaNavegador src="capturas/d-claro-painel-graficos.png" largura={760} zoomFinal={1} />
          </div>
          <div style={{ position: 'absolute', bottom: 18, right: 24, fontFamily, fontSize: 16, fontWeight: 500, color: COR.textoSuave }}>
            Tela do app com dados de demonstração
          </div>
        </>
      );
  }
};

/** Peças estáticas para redes sociais (carrossel, feed, story e banner). */
// As peças reaproveitam componentes animados: deslocamos o tempo para
// que tudo apareça já no estado final da animação.
export const Peca: React.FC<PecaProps> = (props) => (
  <AbsoluteFill style={{ fontFamily, overflow: 'hidden' }}>
    <Sequence from={-300} name="Estado final" layout="absolute-fill">
      <Fundo />
      <Conteudo {...props} />
    </Sequence>
  </AbsoluteFill>
);
