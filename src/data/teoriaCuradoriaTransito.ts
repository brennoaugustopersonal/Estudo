import type { CuradoriaTopicoTeoria } from './teoriaCuradoriaTypes';

// Código de Trânsito Brasileiro e Resoluções do CONTRAN.
export const CURADORIA_TRANSITO: Record<string, CuradoriaTopicoTeoria> = {
  'ctb-penalidades-medidas-adm': {
    dicasProva: [
      'Penalidades (art. 256) são aplicadas pela autoridade de trânsito ao fim do processo: advertência por escrito, multa, suspensão do direito de dirigir, cassação da CNH ou da PPD e frequência obrigatória em curso de reciclagem.',
      'Medidas administrativas (art. 269) são adotadas pelo agente na via para fazer cessar a irregularidade: retenção e remoção do veículo, recolhimento do documento de habilitação, transbordo do excesso de carga e teste de alcoolemia, entre outras.',
      'Apreensão do veículo deixou de ser penalidade (revogada pela Lei 13.281/2016); hoje o veículo é removido como medida administrativa.',
    ],
  },
  'ctb-alcool-recusa-crimes': {
    tabelaComparativa: {
      titulo: 'Álcool ao Volante: Infração, Recusa e Crime',
      colunas: ['Dispositivo', 'Conduta', 'Consequência'],
      linhas: [
        ['Art. 165 (infração)', 'Dirigir sob a influência de álcool ou de outra substância psicoativa', 'Gravíssima com multa multiplicada por 10 e suspensão do direito de dirigir por 12 meses · Medidas: recolhimento do documento de habilitação e retenção do veículo'],
        ['Art. 165-A (infração)', 'Recusar-se a teste, exame clínico, perícia ou outro procedimento que verifique a influência de álcool', 'As mesmas penalidades e medidas do art. 165'],
        ['Art. 306 (crime)', 'Conduzir com capacidade psicomotora alterada: 6 dg/L ou mais de álcool no sangue, 0,3 mg/L ou mais de ar alveolar, ou sinais de alteração', 'Detenção de 6 meses a 3 anos, multa e suspensão ou proibição de obter a habilitação'],
        ['STF, Tema 1.079', 'Sanções administrativas a quem recusa o bafômetro', 'São constitucionais'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'MSRR',
        significado: 'Multa dez vezes, Suspensão do direito de dirigir por 12 meses, Recolhimento do documento de habilitação, Retenção do veículo',
        aplicacao: 'Consequências administrativas dos arts. 165 e 165-A do CTB: duas penalidades e duas medidas administrativas.',
      },
    ],
    dicasProva: [
      'Para a infração do art. 165 basta qualquer concentração de álcool no sangue; o crime do art. 306 exige 6 dg/L de sangue, 0,3 mg/L de ar alveolar ou sinais de alteração da capacidade psicomotora.',
      'Recusar o bafômetro não é crime, mas é infração autônoma (art. 165-A) com as mesmas penalidades do art. 165 — constitucional para o STF (Tema 1.079).',
      'Homicídio culposo na direção sob influência de álcool: reclusão de 5 a 8 anos (art. 302, § 3º); lesão grave ou gravíssima nessas condições: reclusão de 2 a 5 anos (art. 303, § 2º).',
    ],
  },
  'sinalizacao-transito-ordem-prevalencia': {
    tabelaComparativa: {
      titulo: 'Ordem de Prevalência da Sinalização (Art. 89 do CTB)',
      colunas: ['Prioridade', 'Prevalece', 'Sobre'],
      linhas: [
        ['1ª', 'Ordens do agente de trânsito', 'Normas de circulação e todos os outros sinais'],
        ['2ª', 'Indicações do semáforo', 'Demais sinais (placas e marcas)'],
        ['3ª', 'Indicações dos sinais (placas e marcas viárias)', 'Demais normas de trânsito'],
        ['Tipos de placas', 'Regulamentação: obrigações e proibições · Advertência: perigo à frente · Indicação: orientação e serviços', 'Manual Brasileiro de Sinalização de Trânsito (CONTRAN)'],
      ],
    },
  },
  'habilitacao-pontuacao-processo-administrativo': {
    tabelaComparativa: {
      titulo: 'Suspensão por Pontuação em 12 Meses (Art. 261 — Lei 14.071/2020)',
      colunas: ['Pontos', 'Condição', 'Consequência'],
      linhas: [
        ['20 pontos', 'Duas ou mais infrações gravíssimas no período', 'Suspensão do direito de dirigir'],
        ['30 pontos', 'Uma infração gravíssima', 'Suspensão do direito de dirigir'],
        ['40 pontos', 'Nenhuma infração gravíssima', 'Suspensão do direito de dirigir'],
        ['40 pontos (atividade remunerada)', 'Condutor com EAR, qualquer que seja a gravidade', 'Suspensão; ao atingir 30 pontos pode fazer curso preventivo de reciclagem'],
        ['Prazo da suspensão', '1ª vez: 6 meses a 1 ano', 'Reincidência em 12 meses: 8 meses a 2 anos'],
      ],
    },
  },
  'ctb-snt-competencias-detalhadas': {
    tabelaComparativa: {
      titulo: 'Sistema Nacional de Trânsito — Órgãos e Competências',
      colunas: ['Natureza', 'Órgãos', 'Exemplo de competência'],
      linhas: [
        ['Normativos, consultivos e coordenadores', 'CONTRAN (União), CETRAN (Estados) e CONTRANDIFE (DF)', 'O CONTRAN edita resoluções; o CETRAN julga recursos em 2ª instância'],
        ['Executivos de trânsito', 'SENATRAN (União), DETRAN (Estados) e órgão municipal', 'DETRAN: habilitação e registro de veículos · Município: fiscalizar as vias urbanas, com exclusividade em parada, estacionamento e velocidade'],
        ['Executivos rodoviários', 'DNIT (União), DER (Estados) e órgão rodoviário municipal', 'Engenharia e fiscalização nas rodovias sob sua circunscrição'],
        ['Polícia Rodoviária Federal', 'PRF', 'Patrulhamento e fiscalização nas rodovias federais (art. 20)'],
        ['Polícias Militares', 'PMs dos Estados e do DF', 'Policiamento ostensivo de trânsito, mediante convênio (art. 23)'],
        ['JARI', 'Junto a cada órgão executivo', 'Julga recursos em 1ª instância'],
      ],
    },
  },
  'ctb-normas-circulacao-preferencia': {
    tabelaComparativa: {
      titulo: 'Normas Gerais de Circulação (Arts. 26 a 67 do CTB)',
      colunas: ['Situação', 'Regra', 'Base'],
      linhas: [
        ['Cruzamento sem sinalização', 'Preferência de quem vem pela direita; em rodovia, de quem já está nela; em rotatória, de quem circula por ela', 'Art. 29, III'],
        ['Ultrapassagem', 'Pela esquerda; proibida em curvas e aclives sem visibilidade, faixas de pedestres, pontes e cruzamentos', 'Arts. 29, IX, e 32'],
        ['Veículos de emergência', 'Prioridade de trânsito com alarme sonoro e luz vermelha intermitente ligados', 'Art. 29, VII'],
        ['Velocidade urbana sem sinalização', 'Trânsito rápido: 80 km/h · arterial: 60 · coletora: 40 · local: 30', 'Art. 61, § 1º, I'],
        ['Velocidade em rodovias sem sinalização', 'Pista dupla: 110 km/h (automóveis, camionetas e motos) e 90 (demais) · Pista simples: 100 e 90', 'Art. 61, § 1º, II'],
        ['Farol baixo de dia', 'Obrigatório em rodovias de pista simples fora do perímetro urbano, para veículos sem luz de rodagem diurna', 'Art. 40, § 2º (Lei 14.071/2020)'],
      ],
    },
  },
  'ctb-processo-administrativo-918': {
    tabelaComparativa: {
      titulo: 'Prazos do Processo Administrativo de Trânsito',
      colunas: ['Etapa', 'Prazo', 'Consequência ou observação'],
      linhas: [
        ['Notificação da autuação (NA)', 'Expedida em até 30 dias da infração', 'Fora do prazo, o auto é arquivado (art. 281, § 1º, II)'],
        ['Indicação do condutor (FICI)', '30 dias da notificação da autuação', 'Prazo ampliado pela Lei 14.071/2020 (antes eram 15 dias)'],
        ['Notificação da penalidade (NP)', '180 dias sem defesa prévia ou 360 dias com defesa prévia tempestiva', 'Sob pena de decadência (Lei 14.229/2021)'],
        ['Recurso à JARI', 'Prazo não inferior a 30 dias; julgamento em até 24 meses', 'O recurso no prazo já tem efeito suspensivo (art. 285) · Sem julgamento em 24 meses, há prescrição (art. 289-A) · Não exige depósito prévio (SV 21)'],
        ['Pagamento com desconto', '20% até o vencimento · 40% para quem adere ao SNE e renuncia à defesa', 'Art. 284'],
      ],
    },
  },
  'ctb-crimes-transito-302-312b': {
    tabelaComparativa: {
      titulo: 'Crimes de Trânsito em Espécie',
      colunas: ['Crime', 'Pena', 'Destaque'],
      linhas: [
        ['Homicídio culposo (art. 302)', 'Detenção de 2 a 4 anos e suspensão ou proibição da habilitação', 'Aumento de 1/3 à metade: sem habilitação, na faixa de pedestres ou calçada, omissão de socorro ou motorista profissional de passageiros'],
        ['Homicídio culposo sob influência de álcool (art. 302, § 3º)', 'Reclusão de 5 a 8 anos', 'Lei 13.546/2017'],
        ['Lesão corporal culposa (art. 303)', 'Detenção de 6 meses a 2 anos', 'Grave ou gravíssima sob influência de álcool: reclusão de 2 a 5 anos (§ 2º)'],
        ['Fuga do local (art. 305)', 'Detenção de 6 meses a 1 ano', 'Constitucional (STF, Tema 907)'],
        ['Racha (art. 308)', 'Detenção de 6 meses a 3 anos', 'Com lesão grave: reclusão de 3 a 6 anos · Com morte: reclusão de 5 a 10 anos'],
        ['Art. 312-B', 'Vedada a substituição por pena restritiva de direitos', 'Nos crimes do art. 302, § 3º, e do art. 303, § 2º (Lei 14.071/2020)'],
      ],
    },
  },
  'contran-918-processo-adm': {
    tabelaComparativa: {
      titulo: 'Marcha do Processo (Resolução CONTRAN 918/2022)',
      colunas: ['Fase', 'O que ocorre', 'Prazo'],
      linhas: [
        ['Notificação da autuação (NA)', 'Informa a infração e abre prazo para defesa prévia e indicação do condutor', 'Expedida em até 30 dias da infração'],
        ['Defesa prévia e FICI', 'Proprietário contesta a autuação ou indica o real infrator', 'Prazo não inferior a 30 dias'],
        ['Notificação da penalidade (NP)', 'Aplica a multa após análise da defesa', '180 ou 360 dias, conforme haja defesa prévia'],
        ['Recurso à JARI', '1ª instância administrativa', 'Interposto em pelo menos 30 dias; julgado em até 24 meses'],
        ['Recurso ao CETRAN, CONTRANDIFE ou colegiado', '2ª instância administrativa', 'Interposto em 30 dias; julgado em até 24 meses; encerra a instância administrativa'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'ANDJC',
        significado: 'Autuação, Notificação da autuação, Defesa prévia, JARI, CETRAN',
        aplicacao: 'Sequência do processo administrativo de trânsito até a 2ª instância. Súmula 312 STJ: a dupla notificação (autuação e penalidade) é obrigatória.',
      },
    ],
    dicasProva: [
      'Sem expedição da notificação da autuação em 30 dias, o auto é arquivado e o registro julgado insubsistente (art. 281, § 1º, II).',
      'Quem adere ao SNE e não recorre paga a multa com 40% de desconto; fora dele, o desconto é de 20% até o vencimento (art. 284).',
      'Se o veículo de pessoa jurídica não tiver o condutor indicado no prazo, lavra-se nova multa ao proprietário, mantida a original (art. 257, § 8º).',
    ],
  },
  'contran-996-1031-mobilidade-alcoolemia': {
    tabelaComparativa: {
      titulo: 'Bicicleta Elétrica x Autopropelido x Ciclomotor (Res. CONTRAN 996/2023)',
      colunas: ['Veículo', 'Características', 'Exigências'],
      linhas: [
        ['Bicicleta elétrica', 'Motor auxiliar só com pedalada (sem acelerador), até 1.000 W e 32 km/h', 'Dispensa habilitação, registro e placa; exige indicador de velocidade, campainha, sinalização noturna e retrovisor esquerdo'],
        ['Equipamento autopropelido', 'Patinetes e monociclos elétricos de até 32 km/h e até 70 cm de largura', 'Dispensa habilitação e registro · Calçadas: até 6 km/h · Ciclovias: velocidade definida pelo órgão de trânsito da via'],
        ['Ciclomotor', 'Até 50 cilindradas ou motor elétrico de até 4 kW, velocidade máxima de 50 km/h', 'Exige registro, licenciamento, placa, capacete e ACC ou CNH categoria A'],
        ['Alcoolemia', 'O condutor de ciclomotor também se sujeita aos arts. 165, 165-A e 306', 'Mesmo rigor aplicado aos demais veículos automotores'],
      ],
    },
  },
  'direcao-defensiva-primeiros-socorros': {
    tabelaComparativa: {
      titulo: 'Os Cinco Elementos da Direção Defensiva',
      colunas: ['Elemento', 'Significado', 'Exemplo'],
      linhas: [
        ['Conhecimento', 'Dominar as regras de trânsito e o funcionamento do veículo', 'Saber a distância de seguimento segura'],
        ['Atenção', 'Manter o foco na via e nos demais usuários', 'Não usar o celular ao dirigir'],
        ['Previsão', 'Antecipar situações de risco', 'Prever que a criança na calçada pode atravessar'],
        ['Decisão', 'Escolher rapidamente a ação mais segura', 'Reduzir a velocidade antes do cruzamento'],
        ['Habilidade', 'Executar as manobras com segurança', 'Na aquaplanagem, não frear bruscamente e segurar firme o volante'],
        ['Distância de parada', 'Distância de reação + distância de frenagem', 'Cresce muito com a velocidade e com a pista molhada'],
      ],
    },
  },
  'contran-sinalizacao-viaria-973': {
    tabelaComparativa: {
      titulo: 'Marcas Viárias Longitudinais',
      colunas: ['Marca', 'Significado', 'Ultrapassagem ou troca de faixa'],
      linhas: [
        ['Linha simples contínua amarela', 'Separa fluxos opostos', 'Proibida a ultrapassagem e o deslocamento lateral'],
        ['Linha simples seccionada amarela', 'Separa fluxos opostos', 'Ultrapassagem permitida, com segurança'],
        ['Linha dupla contínua amarela', 'Separa fluxos opostos', 'Proibida nos dois sentidos'],
        ['Linha dupla mista amarela (contínua e seccionada)', 'Separa fluxos opostos', 'Permitida só para quem está do lado da seccionada'],
        ['Linha branca contínua', 'Separa faixas de mesmo sentido', 'Proibida a troca de faixa'],
        ['Linha branca seccionada', 'Separa faixas de mesmo sentido', 'Troca de faixa permitida'],
      ],
    },
  },
  'contran-equipamentos-peso-dimensoes': {
    tabelaComparativa: {
      titulo: 'Equipamentos, Crianças e Dimensões',
      colunas: ['Regra', 'Exigência', 'Base'],
      linhas: [
        ['Crianças no automóvel', 'Menores de 10 anos que não atingiram 1,45 m: banco traseiro com dispositivo de retenção adequado', 'Art. 64 do CTB e Res. CONTRAN 819/2021'],
        ['Crianças na motocicleta', 'Idade mínima de 10 anos completos para a garupa', 'Art. 244, V (Lei 14.071/2020)'],
        ['Capacete', 'Obrigatório para condutor e passageiro de moto, motoneta e ciclomotor', 'Arts. 54 e 55'],
        ['Excesso de peso', 'Infração média, com multa acrescida por faixa de excesso; medida: retenção para transbordo', 'Art. 231, V'],
        ['Dimensões máximas sem AET', 'Largura de 2,60 m, altura de 4,40 m e comprimento de 14 m para veículo simples', 'Res. CONTRAN 882/2021'],
        ['Extintor de incêndio', 'Facultativo para automóveis e utilitários; obrigatório para caminhões, ônibus, micro-ônibus e transporte coletivo de passageiros', 'Res. CONTRAN 919/2022'],
      ],
    },
  },
  'contran-primeiros-socorros-mecanica': {
    tabelaComparativa: {
      titulo: 'Protocolo XABCDE no Atendimento ao Trauma',
      colunas: ['Letra', 'Significado', 'Ação'],
      linhas: [
        ['X', 'Hemorragia exsanguinante', 'Compressão direta; torniquete no membro, se necessário'],
        ['A', 'Vias aéreas com proteção da coluna cervical', 'Desobstruir as vias aéreas mantendo a coluna alinhada'],
        ['B', 'Respiração (ventilação)', 'Verificar se a vítima respira e observar o tórax'],
        ['C', 'Circulação e controle do choque', 'Avaliar pulso e perfusão; manter a vítima aquecida'],
        ['D', 'Disfunção neurológica', 'Avaliar o nível de consciência (AVDI ou Glasgow)'],
        ['E', 'Exposição e controle do ambiente', 'Expor lesões e prevenir a hipotermia'],
      ],
    },
  },
};
