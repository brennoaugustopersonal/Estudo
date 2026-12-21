import React from 'react';
import { Composition, Folder, Still } from 'remotion';
import { Apresentacao } from './Apresentacao';
import { Gancho, Marcacao, Numeros } from './cenas/Abertura';
import { Celulares, Ferramentas, Final, Planos } from './cenas/Fechamento';
import { Recurso } from './cenas/Recurso';
import { Peca } from './Estaticos';
import { Reels, Ugc } from './Vertical';

// Textos de chamada ficam editáveis no Studio (defaultProps).
// "endereco": troque pelo domínio ou @perfil oficial antes de publicar.

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Videos">
      <Composition
        id="Apresentacao"
        component={Apresentacao}
        durationInFrames={1812}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ chamada: 'Teste grátis por 7 dias', endereco: 'Link na descrição' }}
      />
      <Composition
        id="Reels"
        component={Reels}
        durationInFrames={800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ chamada: 'Comece seu teste grátis', endereco: 'Link na bio' }}
      />
    </Folder>

    <Folder name="UGC">
      <Composition
        id="UgcSimulado"
        component={Ugc}
        durationInFrames={477}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          gancho: 'Erro clássico em simulado:\n*entregar sem conferir*',
          trechos: [
            { tipo: 'gravacao', inicioSegundos: 22.8, duracao: 147 },
            { tipo: 'captura', src: 'capturas/m-claro-conferencia.png', origem: '50% 22%', duracao: 110 },
            {
              tipo: 'recorte',
              src: 'capturas/d-claro-simulado-cartao.png',
              de: { x: 0.69, y: 0.24, w: 0.26 },
              ate: { x: 0.715, y: 0.275, w: 0.215 },
              altura: 1060,
              duracao: 100,
            },
          ],
          falas: [
            { texto: 'Aqui o simulado tem *cronômetro de prova*', de: 0, ate: 62 },
            { texto: 'Na hora de entregar, ele *confere com você*', de: 62, ate: 147 },
            { texto: 'Mostra o que ficou *em branco*', de: 147, ate: 202 },
            { texto: 'e o que você marcou *pra revisar*', de: 202, ate: 257 },
            { texto: 'E o *cartão-resposta* leva direto a qualquer questão', de: 257, ate: 357 },
          ],
          chamada: 'Teste 7 dias grátis',
          endereco: 'Link na bio',
        }}
      />
      <Composition
        id="UgcTeoria"
        component={Ugc}
        durationInFrames={500}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          gancho: 'Teoria pra concurso\n*sem enrolação*',
          trechos: [
            { tipo: 'gravacao', inicioSegundos: 16.0, duracao: 140 },
            { tipo: 'captura', src: 'capturas/m-claro-teoria.png', origem: '50% 62%', duracao: 120 },
            {
              tipo: 'recorte',
              src: 'capturas/d-claro-teoria-tabela.png',
              de: { x: 0.37, y: 0.3, w: 0.56 },
              ate: { x: 0.375, y: 0.35, w: 0.54 },
              altura: 700,
              duracao: 120,
            },
          ],
          falas: [
            { texto: 'Cada tópico vem com *esquema e mnemônico*', de: 0, ate: 70 },
            { texto: 'e a matéria explicada com a *lei atualizada*', de: 70, ate: 140 },
            { texto: '*Ponto-chave* do que a banca cobra', de: 140, ate: 260 },
            { texto: 'E *quadro comparativo* do que mais confunde', de: 260, ate: 380 },
          ],
          chamada: 'Teste 7 dias grátis',
          endereco: 'Link na bio',
        }}
      />
      <Composition
        id="UgcQuestoes"
        component={Ugc}
        durationInFrames={418}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          gancho: 'Estudar por questões\n*do jeito certo*',
          trechos: [
            { tipo: 'gravacao', inicioSegundos: 10.0, duracao: 168 },
            {
              tipo: 'recorte',
              src: 'capturas/d-claro-caderno-erros.png',
              de: { x: 0, y: 0, w: 1 },
              ate: { x: 0.06, y: 0.12, w: 0.5 },
              altura: 588,
              duracao: 130,
            },
          ],
          falas: [
            { texto: '*1.* Filtra pela sua carreira e pela banca', de: 0, ate: 58 },
            { texto: '*2.* Responde e lê o comentário *de cada alternativa*', de: 58, ate: 168 },
            { texto: '*3.* Errou? Vai pro *caderno de erros* pra revisar', de: 168, ate: 298 },
          ],
          chamada: 'Teste 7 dias grátis',
          endereco: 'Link na bio',
        }}
      />
    </Folder>

    <Folder name="Imagens">
      <Still id="Carrossel1" component={Peca} width={1080} height={1350} defaultProps={{ peca: 'capa', endereco: 'Link na bio' }} />
      <Still id="Carrossel2" component={Peca} width={1080} height={1350} defaultProps={{ peca: 'questoes', endereco: 'Link na bio' }} />
      <Still id="Carrossel3" component={Peca} width={1080} height={1350} defaultProps={{ peca: 'teoria', endereco: 'Link na bio' }} />
      <Still id="Carrossel4" component={Peca} width={1080} height={1350} defaultProps={{ peca: 'simulado', endereco: 'Link na bio' }} />
      <Still id="Carrossel5" component={Peca} width={1080} height={1350} defaultProps={{ peca: 'planos', endereco: 'Link na bio' }} />
      <Still id="Feed" component={Peca} width={1080} height={1080} defaultProps={{ peca: 'feed', endereco: 'Link na bio' }} />
      <Still id="Story" component={Peca} width={1080} height={1920} defaultProps={{ peca: 'story', endereco: 'Link na bio' }} />
      <Still id="Banner" component={Peca} width={1200} height={628} defaultProps={{ peca: 'banner', endereco: 'Link na bio' }} />
    </Folder>

    <Folder name="Apresentacao-Cenas">
      <Composition id="CenaGancho" component={Gancho} durationInFrames={120} fps={30} width={1920} height={1080} />
      <Composition id="CenaMarca" component={Marcacao} durationInFrames={150} fps={30} width={1920} height={1080} />
      <Composition id="CenaNumeros" component={Numeros} durationInFrames={165} fps={30} width={1920} height={1080} />
      <Composition
        id="CenaQuestoes"
        component={Recurso}
        durationInFrames={195}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          rotulo: 'Banco de questões',
          titulo: 'Questões com',
          destaque: 'comentário de cada alternativa',
          itens: ['Filtro por carreira, banca e disciplina', 'Armadilha da banca explicada', 'Erros vão para o caderno de erros'],
          captura: 'capturas/d-claro-questao-explicacao.png',
          origem: '40% 40%',
          etiqueta: 'Análise de todas as alternativas',
        }}
      />
      <Composition id="CenaFerramentas" component={Ferramentas} durationInFrames={180} fps={30} width={1920} height={1080} />
      <Composition id="CenaCelulares" component={Celulares} durationInFrames={165} fps={30} width={1920} height={1080} />
      <Composition id="CenaPlanos" component={Planos} durationInFrames={240} fps={30} width={1920} height={1080} />
      <Composition
        id="CenaFinal"
        component={Final}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ chamada: 'Teste grátis por 7 dias', endereco: 'Link na descrição' }}
      />
    </Folder>
  </>
);
