import React from 'react';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { Gancho, Marcacao, Numeros } from './cenas/Abertura';
import { Recurso } from './cenas/Recurso';
import { Celulares, Ferramentas, Final, Planos } from './cenas/Fechamento';

export type ApresentacaoProps = { readonly chamada: string; readonly endereco: string };

const T = 12; // duração de cada transição (frames)

/** Vídeo de apresentação completa, 16:9, ~60 s. */
export const Apresentacao: React.FC<ApresentacaoProps> = ({ chamada, endereco }) => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Gancho" durationInFrames={120}>
      <Gancho />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Marca" durationInFrames={150}>
      <Marcacao />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Números" durationInFrames={165}>
      <Numeros />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Questões" durationInFrames={195}>
      <Recurso
        rotulo="Banco de questões"
        titulo="Questões com"
        destaque="comentário de cada alternativa"
        itens={['Filtro por carreira, banca e disciplina', 'Armadilha da banca explicada', 'Erros vão para o caderno de erros']}
        captura="capturas/d-claro-questao-explicacao.png"
        origem="40% 40%"
        etiqueta="Análise de todas as alternativas"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Teoria" durationInFrames={195}>
      <Recurso
        rotulo="Teoria"
        titulo="Teoria curada,"
        destaque="tópico a tópico"
        itens={['Tabelas comparativas de prova', 'Mnemônicos e pegadinhas', 'Jurisprudência e casos práticos']}
        captura="capturas/d-claro-teoria-tabela.png"
        origem="60% 45%"
        etiqueta="Quadro comparativo"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Simulados" durationInFrames={195}>
      <Recurso
        rotulo="Simulados"
        titulo="Simulado com"
        destaque="cara de prova"
        itens={['Cronômetro e cartão-resposta', 'Conferência antes de entregar', 'Resultado por disciplina']}
        captura="capturas/d-claro-simulado-cartao.png"
        captura2="capturas/d-claro-simulado-conferencia.png"
        origem="50% 40%"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Painel" durationInFrames={195}>
      <Recurso
        rotulo="Desempenho"
        titulo="Sua evolução"
        destaque="em números"
        itens={['Acerto e tempo por questão', 'Evolução por dia e por disciplina', 'Resumo semanal automático']}
        captura="capturas/d-claro-painel-graficos.png"
        origem="40% 60%"
        etiqueta="Resumo da semana"
        nota="Números de uma conta de demonstração"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Ferramentas" durationInFrames={180}>
      <Ferramentas />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Celulares" durationInFrames={165}>
      <Celulares />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Planos" durationInFrames={240}>
      <Planos />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
    <TransitionSeries.Sequence name="Final" durationInFrames={120}>
      <Final chamada={chamada} endereco={endereco} />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// 120+150+165+195*4+180+165+240+120 − 9×12
export const DURACAO_APRESENTACAO = 1812;
