import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TRANSITO_TODOS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_CTB = 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm';
const URL_CONTRAN = 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes';
const URL_GMI = 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm';
const URL_PCMA = 'https://www.policiacivil.ma.gov.br/';
const URL_IMP = 'https://www.imperatriz.ma.gov.br/';

interface ViaVelocidade {
  via: string;
  veiculo: string;
  maxKmH: number;
  artigo: string;
}

const VIAS_ART61: ViaVelocidade[] = [
  { via: 'via urbana de trânsito rápido sem sinalização regulamentadora', veiculo: 'automóvel', maxKmH: 80, artigo: 'Art. 61, § 1º, I, "a", CTB' },
  { via: 'via urbana arterial sem sinalização regulamentadora', veiculo: 'motocicleta', maxKmH: 60, artigo: 'Art. 61, § 1º, I, "b", CTB' },
  { via: 'via urbana coletora sem sinalização regulamentadora', veiculo: 'camioneta', maxKmH: 40, artigo: 'Art. 61, § 1º, I, "c", CTB' },
  { via: 'via urbana local sem sinalização regulamentadora', veiculo: 'automóvel', maxKmH: 30, artigo: 'Art. 61, § 1º, I, "d", CTB' },
  { via: 'rodovia de pista dupla sem sinalização regulamentadora', veiculo: 'automóvel, camioneta ou motocicleta', maxKmH: 110, artigo: 'Art. 61, § 1º, II, "a", 1, CTB' },
  { via: 'rodovia de pista simples sem sinalização regulamentadora', veiculo: 'automóvel, camioneta ou motocicleta', maxKmH: 100, artigo: 'Art. 61, § 1º, II, "a", 2, CTB' },
  { via: 'rodovia (pista dupla ou simples) sem sinalização regulamentadora', veiculo: 'caminhão ou ônibus (demais veículos)', maxKmH: 90, artigo: 'Art. 61, § 1º, II, "a", 3, CTB' },
  { via: 'estrada (via rural não pavimentada) sem sinalização regulamentadora', veiculo: 'qualquer veículo automotor', maxKmH: 60, artigo: 'Art. 61, § 1º, II, "b", CTB' },
];

interface NucleoTransito {
  id: string;
  disciplinaId: 'ctb-especifica' | 'contran-mbft' | 'legislacao-imperatriz' | 'especifica-gmi' | 'estatuto-pcma' | 'geohistoria-imperatriz';
  concursos: Questao['concursoAlvo'];
  topicoId: string;
  topicoNome: string;
  tema: string;
  correta: string;
  falsa: string;
  distratores: [string, string, string];
  fundamento: string;
  url: string;
}

const NUCLEOS_TRANSITO_LOCAL: NucleoTransito[] = [
  // CTB ESPECÍFICA
  {
    id: 'tr01', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS, topicoId: 'snt-competencias-14599', topicoNome: 'SNT e Competências Municipais/Estaduais (Lei 14.599/2023)',
    tema: 'repartição de competências de fiscalização de trânsito após a Lei 14.599/2023',
    correta: 'após a Lei 14.599/2023, o órgão executivo municipal de trânsito passou a fiscalizar circulação, estacionamento, parada, excesso de peso/dimensões e também infrações relativas a registro, licenciamento e habilitação em sua circunscrição (Arts. 24 e 22 do CTB)',
    falsa: 'mesmo após a Lei 14.599/2023, os órgãos municipais de trânsito continuam legalmente impedidos de autuar infrações de CNH vencida ou veículo sem licenciamento',
    distratores: [
      'o CONTRAN é órgão executivo máximo de trânsito da União, responsável direto pela expedição de CRLV e CNH',
      'a JARI tem competência para julgar em segunda e última instância os recursos contra penalidades aplicadas pelo CETRAN',
      'a Polícia Rodoviária Federal exerce patrulhamento ostensivo e fiscalização exclusiva das rodovias estaduais e vias locais municipais',
    ],
    fundamento: 'Arts. 7º, 12, 16, 19, 20, 22 e 24 do CTB (atualizados pela Lei 14.599/2023)', url: URL_CTB,
  },
  {
    id: 'tr02', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS, topicoId: 'cnh-categorias-validade', topicoNome: 'Habilitação: Categorias, Renovação e Toxicológico',
    tema: 'requisitos das categorias C, D e E e prazos de validade do exame de aptidão física e mental',
    correta: 'a validade da CNH é de 10 anos (< 50 anos), 5 anos (50 a < 70 anos) e 3 anos (>= 70 anos); a categoria D exige idade mínima de 21 anos, habilitação B há >= 2 anos (ou C há >= 1 ano) e ausência de mais de uma infração gravíssima nos últimos 12 meses',
    falsa: 'a validade da CNH é de 5 anos para condutores com menos de 65 anos, e a categoria D exige não ter cometido nenhuma infração média ou grave nos últimos 12 meses',
    distratores: [
      'o condutor habilitado na categoria C pode conduzir automaticamente ônibus escolar com 30 passageiros',
      'o exame toxicológico periódico (a cada 2 anos e 6 meses) é obrigatório inclusive para condutores exclusivamente das categorias A e B',
      'a Permissão para Dirigir (PPD) tem validade de 2 anos e é cassada se o condutor cometer uma única infração leve',
    ],
    fundamento: 'Arts. 143, 145, 147, 148 e 148-A do CTB (Leis 14.071/20 e 14.599/23)', url: URL_CTB,
  },
  {
    id: 'tr03', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS, topicoId: 'penalidades-pontuacao-suspensao', topicoNome: 'Penalidades, Pontuação (20/30/40) e Advertência por Escrito',
    tema: 'limites escalonados de suspensão por pontos (20/30/40) e conversão em advertência por escrito (Art. 267)',
    correta: 'o limite de pontos em 12 meses é de 20 (com 2 ou mais gravíssimas), 30 (com 1 gravíssima) ou 40 pontos (sem gravíssima; ou sempre 40 pontos para quem exerce EAR); a advertência por escrito (Art. 267) é obrigatória para infração leve ou média sem outra infração nos últimos 12 meses',
    falsa: 'a suspensão do direito de dirigir por pontos ocorre sempre ao atingir 20 pontos em 12 meses, e a conversão em advertência por escrito é ato discricionário da autoridade mesmo para infrações graves',
    distratores: [
      'o condutor que exerce atividade remunerada (EAR) tem limite fixo de 30 pontos independentemente da gravidade das infrações',
      'a cassação da CNH impede o condutor de se reabilitar pelo prazo de 5 anos após o cumprimento da penalidade',
      'a penalidade de remoção do veículo e o recolhimento do documento de habilitação classificam-se no CTB como penalidades administrativas e não medidas administrativas',
    ],
    fundamento: 'Arts. 256, 261, 263, 267 e 269 do CTB (Lei 14.071/2020)', url: URL_CTB,
  },
  {
    id: 'tr04', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS, topicoId: 'crimes-transito-302-312', topicoNome: 'Crimes de Trânsito (Arts. 302 a 312-B do CTB)',
    tema: 'embriaguez ao volante (Art. 306), homicídio culposo qualificado (Art. 302, § 3º) e vedação de PRD (Art. 312-B)',
    correta: 'o Art. 306 é crime de perigo abstrato (concentração >= 6 dg/L de sangue ou >= 0,3 mg/L de ar alveolar, ou sinais de alteração psicomotora); no homicídio/lesão grave sob embriaguez (Arts. 302 § 3º e 303 § 2º), é vedada a substituição da pena privativa por restritiva de direitos (Art. 312-B)',
    falsa: 'o crime de embriaguez ao volante (Art. 306) exige prova exclusivamente pelo etilômetro e comprovação de perigo concreto de dano a terceiro',
    distratores: [
      'a recusa ao teste do bafômetro (Art. 165-A) configura automaticamente crime de desobediência penal com prisão em flagrante',
      'a fuga do local do sinistro (Art. 305) foi declarada inconstitucional pelo STF por violação à não autoincriminação (contrariando o Tema 907 STF)',
      'dirigir sem habilitação (Art. 309) é crime de perigo abstrato que dispensa geração de perigo de dano',
    ],
    fundamento: 'Arts. 302 § 3º, 305, 306, 309 e 312-B do CTB; Tema 907 STF e Súmula 575 STJ', url: URL_CTB,
  },
  {
    id: 'tr05', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS, topicoId: 'normas-circulacao-preferencia', topicoNome: 'Normas Gerais de Circulação, Ultrapassagem e Preferência',
    tema: 'preferência em cruzamento não sinalizado (Art. 29, III) e distância lateral de ciclistas (Art. 201)',
    correta: 'em cruzamento não sinalizado tem preferência quem circula por rodovia, depois quem circula por rotatória e, nos demais casos, o veículo que vier pela direita do condutor; ao ultrapassar bicicleta, deve-se guardar distância lateral mínima de 1,50m',
    falsa: 'em cruzamento não sinalizado sem rodovia nem rotatória, a preferência é sempre do veículo de maior porte ou do que vier pela esquerda do condutor',
    distratores: [
      'o uso de farol baixo durante o dia é obrigatório em todas as rodovias de pista dupla mesmo em veículos com DRL',
      'veículos de emergência (ambulâncias e viaturas) gozam de livre circulação e estacionamento mesmo com dispositivos luminosos e sonoros desligados',
      'a velocidade mínima em qualquer via não pode ser inferior a um terço da velocidade máxima estabelecida',
    ],
    fundamento: 'Arts. 29, III e VII, 40, 62 e 201 do CTB', url: URL_CTB,
  },
  {
    id: 'tr06', disciplinaId: 'ctb-especifica', concursos: TRANSITO_TODOS, topicoId: 'processo-adm-prazos-281-289', topicoNome: 'Processo Administrativo de Trânsito (Arts. 280 a 290-A CTB)',
    tema: 'prazos decadenciais de expedição da NA (30 dias) e da NP (180/360 dias) e SNE (40% desconto)',
    correta: 'a Notificação de Autuação deve ser expedida em no máximo 30 dias da infração sob pena de arquivamento do AIT; a Notificação de Penalidade deve ser expedida em até 180 dias (sem defesa prévia) ou 360 dias (com defesa tempestiva), sob pena de decadência (Art. 282, § 6º)',
    falsa: 'o prazo para expedição da Notificação de Autuação é de 60 dias e a apresentação de defesa prévia reduz o prazo de expedição da penalidade para 90 dias',
    distratores: [
      'o Sistema de Notificação Eletrônica (SNE) concede desconto de 40% mesmo quando o infrator apresenta defesa prévia e recurso à JARI',
      'a indicação do real infrator (FICI) deve ser feita no prazo improrrogável de 10 dias contados da data do cometimento da infração',
      'o pagamento da multa com desconto de 20% até o vencimento impede o proprietário de apresentar recurso à JARI',
    ],
    fundamento: 'Arts. 257 § 7º, 281, 282 §§ 6º e 7º e 284 § 1º do CTB (Lei 14.229/2021)', url: URL_CTB,
  },
  // CONTRAN / MBFT
  {
    id: 'cm01', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS, topicoId: 'mbft-res-985', topicoNome: 'Manual Brasileiro de Fiscalização de Trânsito — MBFT (Res. 985/2022)',
    tema: 'regra da abordagem obrigatória, campo de observações e autuação por videomonitoramento',
    correta: 'no MBFT (Res. 985/22), o campo de observações é obrigatório sempre que a ficha exigir descrição complementar; o videomonitoramento permite autuação online sem abordagem em vias devidamente sinalizadas (Res. 909/22); cada infração exige um AIT próprio',
    falsa: 'o MBFT autoriza lavrar múltiplas infrações distintas em um único Auto de Infração de Trânsito e dispensa sinalização prévia para fiscalização por videomonitoramento',
    distratores: [
      'a ausência de abordagem torna automaticamente nulo qualquer AIT lavrado em vias urbanas, inclusive estacionamento irregular',
      'o agente de trânsito pode corrigir de próprio punho rasuras substanciais no AIT após a assinatura do condutor sem lavrar novo auto',
      'o MBFT veda a retenção do veículo quando a irregularidade puder ser sanada no local da infração',
    ],
    fundamento: 'Resolução CONTRAN nº 985/2022 (MBFT) e Resolução nº 909/2022', url: URL_CONTRAN,
  },
  {
    id: 'cm02', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS, topicoId: 'res-918-processo-adm', topicoNome: 'Processo Administrativo de Infrações (Res. CONTRAN 918/2022)',
    tema: 'prazo mínimo para defesa prévia/FICI (30 dias), efeito suspensivo automático e consistência do AIT',
    correta: 'pela Res. 918/2022 e CTB atualizado, o prazo mínimo para defesa da autuação e indicação de real infrator é de 30 dias da notificação; o recurso não julgado no prazo legal de 24 meses ou sem decisão tempestiva tem regime expresso de efeito suspensivo (Art. 285)',
    falsa: 'a Resolução 918/2022 fixa prazo máximo de 15 dias para defesa prévia e exige depósito prévio do valor da multa para conhecimento do recurso pela JARI',
    distratores: [
      'a Súmula Vinculante 21 autoriza a exigência de depósito prévio da multa apenas para recursos em segunda instância no CETRAN',
      'o prazo para interposição de recurso à JARI é inferior ao prazo de vencimento da multa constante na Notificação de Penalidade',
      'a penalidade de advertência por escrito depende obrigatoriamente de requerimento formal do infrator após a Res. 918/2022',
    ],
    fundamento: 'Resolução CONTRAN nº 918/2022 e Arts. 281-A, 285 e 288 do CTB', url: URL_CONTRAN,
  },
  {
    id: 'cm03', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS, topicoId: 'res-973-sinalizacao', topicoNome: 'Regulamento de Sinalização Viária (Res. CONTRAN 973/2022)',
    tema: 'formatos e cores das placas de regulamentação (R-1 octogonal, R-2 triângulo invertido), advertência e marcas longitudinais',
    correta: 'na Res. 973/2022, placas de regulamentação são circulares com fundo branco e orla vermelha — com duas exceções geométricas: R-1 Parada Obrigatória (octogonal vermelha) e R-2 Dê a Preferência (triângulo equilátero invertido); linhas longitudinais amarelas separam fluxos opostos e brancas separam fluxos no mesmo sentido',
    falsa: 'na sinalização viária brasileira, linhas longitudinais brancas contínuas separam fluxos de sentidos opostos proibindo ultrapassagem, e todas as placas de advertência têm formato circular vermelho',
    distratores: [
      'a placa R-1 (Parada Obrigatória) tem formato triangular invertido e caráter meramente educativo sem previsão de infração',
      'linhas longitudinais duplas com uma faixa contínua e outra seccionada permitem ultrapassagem a partir de ambos os lados',
      'as ordens do agente de trânsito cedem prevalência às luzes do semáforo em caso de divergência (contrariando o Art. 89 CTB)',
    ],
    fundamento: 'Resolução CONTRAN nº 973/2022 e Art. 89 do CTB', url: URL_CONTRAN,
  },
  {
    id: 'cm04', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS, topicoId: 'res-996-ciclomotores-equip', topicoNome: 'Ciclomotores, Bicicletas Elétricas, Autopropelidos (Res. 996/23) e Fiscalização Metrológica',
    tema: 'classificação de ciclomotores vs bicicletas elétricas vs autopropelidos (Res. 996/23) e etilômetro/radar (Res. 432 e 798)',
    correta: 'pela Res. 996/2023, bicicleta elétrica tem motor auxiliar até 1.000W acionado apenas ao pedalar (sem acelerador) e corte em 32 km/h (dispensa emplacamento/CNH); ciclomotor (até 50cc ou 4 kW, máx. 50 km/h) exige registro, emplacamento e ACC ou CNH A; na Res. 432/13, o erro máximo admissível do etilômetro fixa autuação a partir de 0,05 mg/L (0,04 descontado)',
    falsa: 'pela Res. 996/2023, ciclomotores elétricos até 4 kW com acelerador estão dispensados de emplacamento e de habilitação (ACC ou categoria A)',
    distratores: [
      'na fiscalização de velocidade (Res. 798/2020), os medidores portáteis podem operar ocultos atrás de árvores ou placas sem visibilidade',
      'a aferição periódica de etilômetros e radares pelo INMETRO tem validade de 36 meses após a Res. 798/2020',
      'os equipamentos de mobilidade individual autopropelidos (patinetes até 32 km/h) exigem licenciamento anual obrigatório no DETRAN',
    ],
    fundamento: 'Resoluções CONTRAN nº 996/2023, 798/2020 e 432/2013', url: URL_CONTRAN,
  },
  {
    id: 'cm05', disciplinaId: 'contran-mbft', concursos: TRANSITO_TODOS, topicoId: 'res-transporte-escolares-criancas', topicoNome: 'Transporte de Crianças (Res. 819/21), Cargas e Inovações CONTRAN',
    tema: 'dispositivos de retenção infantil (Art. 64 CTB / Lei 14.071/20) e transporte de crianças em motocicletas (10 anos)',
    correta: 'crianças com idade inferior a 10 anos que não tenham atingido 1,45m de altura devem ser transportadas no banco traseiro em dispositivo de retenção adequado; é proibido transportar em motocicleta criança menor de 10 anos ou sem condições de cuidar da própria segurança (Art. 244, V, CTB)',
    falsa: 'crianças a partir de 7 anos podem ser transportadas na garupa de motocicleta e no banco dianteiro de automóvel sem cadeirinha independentemente da estatura',
    distratores: [
      'o bebê-conforto destina-se a crianças de até 4 anos de idade voltado obrigatoriamente para a frente do veículo',
      'a infração por transportar criança sem dispositivo de retenção adequado tem natureza grave sem retenção do veículo',
      'caminhonetes de cabine simples são proibidas de transportar crianças menores de 10 anos mesmo utilizando dispositivo de retenção adequado',
    ],
    fundamento: 'Arts. 64, 168 e 244, V, do CTB (Lei 14.071/2020) e Res. CONTRAN 819/2021', url: URL_CONTRAN,
  },
  // LEGISLAÇÃO IMPERATRIZ, GMI, PCMA E GEO-HISTÓRIA MA
  {
    id: 'li01', disciplinaId: 'legislacao-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz'], topicoId: 'estatuto-servidores-imperatriz', topicoNome: 'Estatuto dos Servidores de Imperatriz (Lei Ordinária 1.593/2015)',
    tema: 'estágio probatório, posse, exercício e penalidades disciplinares na Lei 1.593/2015 de Imperatriz',
    correta: 'no regime estatutário de Imperatriz (Lei 1.593/2015 e Art. 41 CF/88), a estabilidade adquire-se após 3 anos de efetivo exercício mediante avaliação especial de desempenho; a posse ocorre no prazo legal após a nomeação, iniciando-se o efetivo desempenho no exercício',
    falsa: 'na Lei 1.593/2015 de Imperatriz, o servidor municipal adquire estabilidade automática após 2 anos da nomeação, dispensada avaliação especial de desempenho',
    distratores: [
      'a suspensão disciplinar no regime estatutário municipal pode ser aplicada pelo prazo de até 180 dias sem processo administrativo',
      'a exoneração a pedido possui natureza de penalidade disciplinar grave incompatível com nova posse',
      'o servidor municipal em estágio probatório pode ser exonerado sumariamente sem direito à ampla defesa ou avaliação objetiva',
    ],
    fundamento: 'Lei Municipal nº 1.593/2015 (Estatuto dos Servidores de Imperatriz) e Art. 41 CF/88', url: URL_IMP,
  },
  {
    id: 'li02', disciplinaId: 'legislacao-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz'], topicoId: 'lei-organica-imperatriz-setran', topicoNome: 'Lei Orgânica de Imperatriz e Estrutura da SETRAN',
    tema: 'competências do Município de Imperatriz, poderes locais e atuação da SETRAN na mobilidade urbana',
    correta: 'a Lei Orgânica de Imperatriz organiza o Poder Executivo (Prefeito e Secretarias, como a SETRAN) e o Poder Legislativo (Câmara Municipal), exercendo competência municipal sobre interesse local, ordenamento territorial e trânsito urbano integrado ao SNT',
    falsa: 'o Município de Imperatriz possui Poder Judiciário Municipal autônomo previsto em sua Lei Orgânica para julgar infrações de trânsito em última instância',
    distratores: [
      'a Lei Orgânica Municipal é promulgada exclusivamente pelo Prefeito mediante decreto executivo sem votação na Câmara',
      'a SETRAN tem competência privativa para legislar sobre regras penais de trânsito dentro do território de Imperatriz',
      'os Municípios brasileiros podem instituir Código de Trânsito próprio revogando normas gerais do CTB na zona urbana',
    ],
    fundamento: 'Lei Orgânica do Município de Imperatriz e Arts. 29 e 30 da CF/88', url: URL_IMP,
  },
  {
    id: 'gm01', disciplinaId: 'especifica-gmi', concursos: ['gmi-imperatriz'], topicoId: 'estatuto-geral-guardas-13022', topicoNome: 'Estatuto Geral das Guardas Municipais (Lei 13.022/2014) e STF RE 608.588',
    tema: 'competências da Guarda Municipal, policiamento ostensivo comunitário (STF Tema 656/2025) e controle interno/externo',
    correta: 'pela Lei 13.022/2014 e STF (RE 608.588 / Tema 656, fev/2025), é constitucional a lei municipal atribuir à Guarda Municipal policiamento ostensivo comunitário e prisões em flagrante, respeitadas as atribuições das demais forças e vedada atividade de polícia judiciária; o controle externo cabe ao Ministério Público',
    falsa: 'segundo o STF no RE 608.588 (Tema 656/2025), as Guardas Municipais só podem vigiar prédios públicos vazios, sendo inconstitucional qualquer policiamento ostensivo comunitário ou prisão em flagrante',
    distratores: [
      'a Guarda Municipal pode utilizar denominação idêntica à das forças militares e exercer funções de polícia judiciária na lavratura de inquéritos',
      'o efetivo da Guarda Municipal em municípios entre 50.000 e 500.000 habitantes pode atingir até 1% da população (contrariando o limite de 0,3% da Lei 13.022/14)',
      'os cargos em comissão de chefia da Guarda Municipal podem ser ocupados livremente por pessoas estranhas à carreira após os 4 anos iniciais',
    ],
    fundamento: 'Arts. 3º, 5º, 7º, 13, 15 e 21 da Lei 13.022/2014; STF ADPF 995 e RE 608.588 (Tema 656/2025)', url: URL_GMI,
  },
  {
    id: 'gm02', disciplinaId: 'especifica-gmi', concursos: ['gmi-imperatriz'], topicoId: 'porte-arma-gmi-estatuto', topicoNome: 'Porte de Arma das Guardas Municipais (ADC 38 STF) e Criação da GMI (Imperatriz)',
    tema: 'porte funcional de arma de fogo em qualquer município (STF ADC 38) e estrutura de Corregedoria/Ouvidoria',
    correta: 'o STF (ADC 38 / ADI 5948) declarou inconstitucional a restrição populacional do Art. 6º do Estatuto do Desarmamento, assegurando porte de arma aos guardas municipais de todos os municípios cumpridos os requisitos técnicos; guardas armadas ou com > 50 servidores devem possuir corregedoria e ouvidoria próprias e independentes',
    falsa: 'apenas guardas municipais de capitais ou cidades com mais de 500 mil habitantes têm direito ao porte de arma de fogo funcional segundo a jurisprudência atual do STF',
    distratores: [
      'a criação de corregedoria e ouvidoria própria é facultativa mesmo quando a Guarda Municipal utiliza arma de fogo',
      'o guarda municipal tem prerrogativa de submeter-se ao regulamento disciplinar militar estadual',
      'a Lei 13.022/2014 veda expressamente a atuação das Guardas Municipais nas competências de trânsito mediante convênio ou delegação',
    ],
    fundamento: 'Art. 13 da Lei 13.022/2014 e STF ADC 38 / ADI 5948', url: URL_GMI,
  },
  {
    id: 'pc01', disciplinaId: 'estatuto-pcma', concursos: ['pcma-investigador'], topicoId: 'estatuto-pcma-8508', topicoNome: 'Estatuto da Polícia Civil do Maranhão (Lei Estadual 8.508/2006)',
    tema: 'princípios institucionais, cargos de carreira, atribuições do Investigador/Escrivão/Delegado e Lei Orgânica Nacional (Lei 14.735/2023)',
    correta: 'a Polícia Civil do Maranhão (Lei 8.508/2006) rege-se pelos princípios da hierarquia, disciplina, legalidade e indivisibilidade, exercendo funções de polícia judiciária e apuração de infrações penais (exceto militares), sob direção de Delegado de Polícia de carreira, em harmonia com a Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023)',
    falsa: 'a Polícia Civil do Maranhão pode ser chefiada por servidor estranho à carreira policial e possui competência privativa para apurar crimes militares próprios',
    distratores: [
      'no Estatuto da PCMA, o regime disciplinar dispensa contraditório e ampla defesa nas penalidades de suspensão superior a 30 dias',
      'a Lei 14.735/2023 extinguiu a autonomia funcional da investigação criminal e subordinou as Polícias Civis às Polícias Militares estaduais',
      'a remoção ex officio de policial civil no interesse do serviço prescinde de motivação administrativa',
    ],
    fundamento: 'Lei Estadual MA nº 8.508/2006, Art. 144, § 4º, CF/88 e Lei Federal nº 14.735/2023', url: URL_PCMA,
  },
  {
    id: 'pc02', disciplinaId: 'estatuto-pcma', concursos: ['pcma-investigador'], topicoId: 'regime-disciplinar-pcma-6107', topicoNome: 'Regime Disciplinar Policial Civil e Estatuto Geral MA (Lei 6.107/1994)',
    tema: 'deveres funcionais, transgressões disciplinares, sindicância, PAD e aplicação subsidiária da Lei 6.107/94',
    correta: 'na ausência de norma específica na Lei 8.508/2006, aplica-se subsidiariamente o Estatuto dos Servidores Públicos Civis do Estado do Maranhão (Lei Estadual 6.107/1994), observando-se o devido processo legal, ampla defesa e proporcionalidade na aplicação das sanções disciplinares',
    falsa: 'o Estatuto dos Servidores do Estado do Maranhão (Lei 6.107/1994) não possui qualquer aplicação subsidiária aos policiais civis maranhenses, aplicando-se diretamente a CLT',
    distratores: [
      'o policial civil maranhense está proibido de se aposentar sob regras de atividade de risco policial',
      'a prescrição das infrações disciplinares capituladas como crime segue sempre o prazo de 180 dias no Maranhão',
      'a pena de demissão de policial civil estável pode ser aplicada verbalmente pelo chefe imediato em plantão',
    ],
    fundamento: 'Lei Estadual MA nº 8.508/2006 e Lei Estadual MA nº 6.107/1994', url: URL_PCMA,
  },
  {
    id: 'gh01', disciplinaId: 'geohistoria-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz', 'pcma-investigador', 'pmma-soldado'], topicoId: 'historia-imperatriz-ma', topicoNome: 'História de Imperatriz e do Maranhão (Frei Manoel Procópio, Ciclo Econômico e BR-010)',
    tema: 'fundação de Imperatriz (16/07/1852 por Frei Manoel Procópio), Rio Tocantins, BR-010 e ciclos econômicos',
    correta: 'Imperatriz foi fundada em 16 de julho de 1852 por Frei Manoel Procópio do Coração de Maria às margens do Rio Tocantins (inicialmente Povoação de Santa Teresa do Tocantins), experimentando grande salto demográfico e econômico com a abertura da Rodovia Belém-Brasília (BR-010) a partir do final da década de 1950 e os ciclos do arroz, madeira, pecuária e celulose',
    falsa: 'Imperatriz foi fundada no século XVII por colonizadores franceses às margens do Rio Itapecuru, integrando a Ilha de Upaon-Açu',
    distratores: [
      'a emancipação histórica de Imperatriz deu-se apenas em 1960 em decorrência direta da construção da Ferrovia Carajás',
      'o principal rio que banha a sede urbana de Imperatriz é o Rio Parnaíba, na divisa direta com o Estado do Piauí',
      'a economia histórica de Imperatriz baseou-se exclusivamente na mineração de ferro no século XVIII',
    ],
    fundamento: 'IBGE Cidades / História Oficial de Imperatriz-MA e do Maranhão', url: URL_IMP,
  },
  {
    id: 'gh02', disciplinaId: 'geohistoria-imperatriz', concursos: ['gmi-imperatriz', 'transito-imperatriz', 'pcma-investigador', 'pmma-soldado'], topicoId: 'geografia-maranhao-imperatriz', topicoNome: 'Geografia do Maranhão e Região Tocantina (Biomas, Limites e Economia)',
    tema: 'transição Amazônia-Cerrado-Caatinga no Maranhão, Região Metropolitana do Sudoeste Maranhense e limites de Imperatriz',
    correta: 'o Maranhão destaca-se como área de transição biogeográfica (Amazônia a oeste, Cerrado ao centro-sul e Mata dos Cocais/babaçu); Imperatriz é a segunda maior cidade do estado, polo da Região Tocantina/Sudoeste Maranhense na divisa com o Tocantins (ligada pela Ponte Dom Affonso Felippe Gregory), estratégica pela BR-010 e proximidade com a Ferrovia Norte-Sul',
    falsa: 'o Estado do Maranhão possui exclusivamente bioma de Caatinga semiárida, e Imperatriz localiza-se no litoral norte maranhense próximo aos Lençóis Maranhenses',
    distratores: [
      'Imperatriz faz fronteira direta com o Estado do Ceará através da Ponte Dom Affonso Felippe Gregory',
      'o Maranhão integra oficialmente a Região Norte do Brasil no critério político-administrativo do IBGE',
      'a Mata dos Cocais caracteriza-se pela predominância exclusiva de pinheiros-do-paraná e manguezais',
    ],
    fundamento: 'IBGE / IMESC-MA — Geografia Econômica e Física do Maranhão', url: URL_IMP,
  },
];

const CONTEXTOS_TRANSITO = [
  'Durante blitz de fiscalização viária integrada',
  'Na análise de recurso administrativo protocolado na JARI',
  'Em operação da SETRAN no perímetro urbano de Imperatriz',
  'Durante fiscalização em rodovia federal pela PRF',
  'Na capacitação técnica de Agentes de Trânsito municipais',
  'Em julgamento colegiado de segunda instância no CETRAN',
  'Durante abordagem de segurança viária com etilômetro e consulta RENACH',
  'Na lavratura eletrônica de Auto de Infração de Trânsito (AIT)',
  'Em auditoria de consistência documental de autos de infração',
  'Durante vistoria preventiva de transporte escolar e coletivo',
  'Em operação conjunta de segurança pública e mobilidade urbana',
  'Na revisão normativa da legislação de trânsito vigente',
  'Durante treinamento prático baseado no MBFT e Resoluções do CONTRAN',
  'Em questão objetiva de legislação específica para concursos de trânsito e segurança',
  'Na apuração de sinistro de trânsito com lesão corporal e embriaguez',
  'Durante atendimento de ocorrência viária de alta complexidade',
  'Na orientação operacional de equipe de patrulhamento comunitário',
  'Em parecer técnico-jurídico da Diretoria de Operações de Trânsito',
  'Durante análise de caso prático sobre mobilidade e estatutos funcionais',
  'Em bateria simulada com foco em bancas municipais, estaduais e nacionais',
];


interface AspectoTransito {
  rotulo: string;
  texto: string;
}

/**
 * Recortes pedagógicos dos núcleos compostos de trânsito/legislação local.
 * Cada texto é uma parte literal da tese curada do núcleo, evitando repetição artificial.
 */
const ASPECTOS_TRANSITO: Record<string, AspectoTransito[]> = {
  tr01: [
    { rotulo: 'fiscalização operacional municipal', texto: 'após a Lei 14.599/2023, o órgão executivo municipal de trânsito passou a fiscalizar circulação, estacionamento, parada e excesso de peso ou dimensões em sua circunscrição' },
    { rotulo: 'registro, licenciamento e habilitação', texto: 'após a Lei 14.599/2023, o órgão executivo municipal de trânsito também passou a fiscalizar infrações relativas a registro, licenciamento e habilitação em sua circunscrição' },
    { rotulo: 'limite territorial da competência', texto: 'a competência municipal ampliada pela Lei 14.599/2023 é exercida dentro da circunscrição do órgão executivo municipal de trânsito' },
  ],
  tr02: [
    { rotulo: 'validade da CNH por idade', texto: 'a validade da CNH é de 10 anos para condutores com menos de 50 anos, 5 anos para condutores de 50 a menos de 70 anos e 3 anos para condutores com 70 anos ou mais' },
    { rotulo: 'requisitos da categoria D', texto: 'a categoria D exige idade mínima de 21 anos e habilitação B há pelo menos 2 anos ou habilitação C há pelo menos 1 ano' },
    { rotulo: 'barreira por infração gravíssima', texto: 'a categoria D exige ausência de mais de uma infração gravíssima nos últimos 12 meses' },
  ],
  tr03: [
    { rotulo: 'limite de 20 pontos', texto: 'o limite de pontos em 12 meses é de 20 pontos quando o condutor cometeu 2 ou mais infrações gravíssimas' },
    { rotulo: 'limites de 30 e 40 pontos', texto: 'o limite em 12 meses é de 30 pontos quando houve 1 infração gravíssima e de 40 pontos quando não houve infração gravíssima' },
    { rotulo: 'limite de quem exerce EAR', texto: 'quem exerce atividade remunerada em veículo possui limite de 40 pontos em 12 meses independentemente da quantidade de infrações gravíssimas' },
    { rotulo: 'advertência por escrito obrigatória', texto: 'a advertência por escrito do Art. 267 é obrigatória para infração leve ou média quando o condutor não cometeu outra infração nos últimos 12 meses' },
  ],
  tr04: [
    { rotulo: 'embriaguez como perigo abstrato', texto: 'o Art. 306 é crime de perigo abstrato, configurado pela concentração legal de álcool no sangue ou ar alveolar ou por sinais de alteração psicomotora' },
    { rotulo: 'limites quantitativos da embriaguez', texto: 'a embriaguez ao volante pode ser configurada por concentração igual ou superior a 6 decigramas por litro de sangue ou 0,3 miligrama por litro de ar alveolar' },
    { rotulo: 'vedação de substituição da pena', texto: 'no homicídio ou lesão grave sob embriaguez, é vedada a substituição da pena privativa por restritiva de direitos conforme o Art. 312-B' },
  ],
  tr05: [
    { rotulo: 'preferência em cruzamento não sinalizado', texto: 'em cruzamento não sinalizado tem preferência quem circula por rodovia, depois quem circula por rotatória e, nos demais casos, o veículo que vier pela direita do condutor' },
    { rotulo: 'preferência de rodovia e rotatória', texto: 'na ordem de preferência em cruzamento não sinalizado, quem circula por rodovia passa antes de quem circula por rotatória' },
    { rotulo: 'distância lateral de ciclistas', texto: 'ao ultrapassar bicicleta, deve-se guardar distância lateral mínima de 1,50 metro' },
  ],
  tr06: [
    { rotulo: 'prazo da notificação de autuação', texto: 'a Notificação de Autuação deve ser expedida em no máximo 30 dias da infração, sob pena de arquivamento do AIT' },
    { rotulo: 'prazo da notificação de penalidade', texto: 'a Notificação de Penalidade deve ser expedida em até 180 dias sem defesa prévia ou 360 dias com defesa tempestiva' },
    { rotulo: 'decadência do processo administrativo', texto: 'o não cumprimento dos prazos do Art. 282, § 6º, do CTB implica decadência da pretensão punitiva administrativa' },
  ],
  cm01: [
    { rotulo: 'campo de observações no MBFT', texto: 'no MBFT da Resolução 985/2022, o campo de observações é obrigatório sempre que a ficha exigir descrição complementar' },
    { rotulo: 'autuação por videomonitoramento', texto: 'o videomonitoramento permite autuação online sem abordagem em vias devidamente sinalizadas, conforme a Resolução 909/2022' },
    { rotulo: 'um AIT para cada infração', texto: 'cada infração de trânsito exige a lavratura de um Auto de Infração de Trânsito próprio' },
  ],
  cm02: [
    { rotulo: 'prazo mínimo de defesa', texto: 'pela Resolução 918/2022 e pelo CTB atualizado, o prazo mínimo para defesa da autuação e indicação de real infrator é de 30 dias da notificação' },
    { rotulo: 'indicação do real infrator', texto: 'a indicação do real infrator observa o mesmo prazo mínimo de 30 dias da notificação previsto para defesa da autuação' },
    { rotulo: 'efeito suspensivo do recurso', texto: 'o recurso não julgado no prazo legal de 24 meses ou sem decisão tempestiva tem regime expresso de efeito suspensivo no Art. 285' },
  ],
  cm03: [
    { rotulo: 'formato padrão das placas de regulamentação', texto: 'na Resolução 973/2022, as placas de regulamentação são circulares, com fundo branco e orla vermelha' },
    { rotulo: 'exceções R-1 e R-2', texto: 'as exceções geométricas das placas de regulamentação são a R-1 Parada Obrigatória, octogonal vermelha, e a R-2 Dê a Preferência, triângulo equilátero invertido' },
    { rotulo: 'cores das marcas longitudinais', texto: 'linhas longitudinais amarelas separam fluxos opostos e linhas brancas separam fluxos no mesmo sentido' },
  ],
  cm04: [
    { rotulo: 'bicicleta elétrica', texto: 'pela Resolução 996/2023, bicicleta elétrica tem motor auxiliar de até 1.000 watts acionado apenas ao pedalar, sem acelerador, e corte em 32 km/h' },
    { rotulo: 'dispensa da bicicleta elétrica', texto: 'a bicicleta elétrica enquadrada na Resolução 996/2023 dispensa emplacamento e CNH' },
    { rotulo: 'ciclomotor', texto: 'o ciclomotor de até 50 cilindradas ou 4 kW e velocidade máxima de 50 km/h exige registro, emplacamento e ACC ou CNH categoria A' },
    { rotulo: 'erro metrológico do etilômetro', texto: 'na Resolução 432/2013, o erro máximo admissível do etilômetro fixa autuação a partir de 0,05 mg/L, com 0,04 descontado' },
  ],
  cm05: [
    { rotulo: 'regra do banco traseiro infantil', texto: 'crianças com idade inferior a 10 anos que não tenham atingido 1,45 metro de altura devem ser transportadas no banco traseiro' },
    { rotulo: 'dispositivo de retenção infantil', texto: 'as crianças abrangidas pela regra do Art. 64 devem usar dispositivo de retenção adequado à idade, peso e altura' },
    { rotulo: 'crianças em motocicletas', texto: 'é proibido transportar em motocicleta criança menor de 10 anos ou sem condições de cuidar da própria segurança, conforme o Art. 244, V, do CTB' },
  ],
  li01: [
    { rotulo: 'estabilidade do servidor', texto: 'no regime estatutário de Imperatriz, a estabilidade adquire-se após 3 anos de efetivo exercício mediante avaliação especial de desempenho' },
    { rotulo: 'posse e nomeação', texto: 'a posse ocorre no prazo legal após a nomeação do servidor' },
    { rotulo: 'início do exercício', texto: 'o efetivo desempenho das funções inicia-se com o exercício do cargo' },
  ],
  li02: [
    { rotulo: 'organização do poder executivo', texto: 'a Lei Orgânica de Imperatriz organiza o Poder Executivo municipal, composto pelo Prefeito e por Secretarias como a SETRAN' },
    { rotulo: 'organização do poder legislativo', texto: 'a Lei Orgânica de Imperatriz organiza o Poder Legislativo municipal exercido pela Câmara Municipal' },
    { rotulo: 'competência municipal de trânsito', texto: 'o Município exerce competência sobre interesse local, ordenamento territorial e trânsito urbano integrado ao SNT' },
  ],
  gm01: [
    { rotulo: 'policiamento ostensivo comunitário', texto: 'pela Lei 13.022/2014 e pelo STF no Tema 656, é constitucional lei municipal atribuir à Guarda Municipal o policiamento ostensivo comunitário' },
    { rotulo: 'prisões em flagrante', texto: 'o STF admitiu que a Guarda Municipal realize prisões em flagrante, respeitadas as atribuições das demais forças de segurança' },
    { rotulo: 'vedação à polícia judiciária', texto: 'a atuação da Guarda Municipal não pode invadir a atividade de polícia judiciária' },
    { rotulo: 'controle externo pelo Ministério Público', texto: 'o controle externo da atividade da Guarda Municipal cabe ao Ministério Público' },
  ],
  gm02: [
    { rotulo: 'porte funcional sem restrição populacional', texto: 'o STF declarou inconstitucional a restrição populacional do Art. 6º do Estatuto do Desarmamento para guardas municipais' },
    { rotulo: 'requisitos técnicos do porte', texto: 'o porte funcional de arma de fogo assegurado aos guardas municipais depende do cumprimento dos requisitos técnicos legais' },
    { rotulo: 'corregedoria e ouvidoria', texto: 'guardas armadas ou com mais de 50 servidores devem possuir corregedoria e ouvidoria próprias e independentes' },
  ],
  pc01: [
    { rotulo: 'princípios institucionais da PCMA', texto: 'a Polícia Civil do Maranhão rege-se pelos princípios da hierarquia, disciplina, legalidade e indivisibilidade' },
    { rotulo: 'função de polícia judiciária', texto: 'a Polícia Civil exerce funções de polícia judiciária e apuração de infrações penais, exceto as militares' },
    { rotulo: 'direção por delegado de carreira', texto: 'a atuação da Polícia Civil é dirigida por Delegado de Polícia de carreira' },
    { rotulo: 'harmonia com a Lei 14.735/2023', texto: 'a organização da Polícia Civil do Maranhão deve harmonizar-se com a Lei Orgânica Nacional das Polícias Civis, Lei 14.735/2023' },
  ],
  pc02: [
    { rotulo: 'aplicação subsidiária da Lei 6.107/1994', texto: 'na ausência de norma específica na Lei 8.508/2006, aplica-se subsidiariamente o Estatuto dos Servidores Públicos Civis do Estado do Maranhão, Lei Estadual 6.107/1994' },
    { rotulo: 'devido processo disciplinar', texto: 'a aplicação de sanções disciplinares deve observar o devido processo legal e a ampla defesa' },
    { rotulo: 'proporcionalidade disciplinar', texto: 'as sanções disciplinares devem observar proporcionalidade em relação à infração funcional apurada' },
  ],
  gh01: [
    { rotulo: 'fundação de Imperatriz', texto: 'Imperatriz foi fundada em 16 de julho de 1852 por Frei Manoel Procópio do Coração de Maria às margens do Rio Tocantins' },
    { rotulo: 'Santa Teresa do Tocantins', texto: 'a povoação que originou Imperatriz era inicialmente chamada Santa Teresa do Tocantins' },
    { rotulo: 'impacto da BR-010', texto: 'Imperatriz experimentou grande salto demográfico e econômico com a abertura da Rodovia Belém-Brasília, a BR-010, a partir do final da década de 1950' },
    { rotulo: 'ciclos econômicos', texto: 'a história econômica local passou por ciclos do arroz, madeira, pecuária e celulose' },
  ],
  gh02: [
    { rotulo: 'transição biogeográfica do Maranhão', texto: 'o Maranhão destaca-se como área de transição biogeográfica, com Amazônia a oeste, Cerrado ao centro-sul e Mata dos Cocais ou babaçu' },
    { rotulo: 'polo regional de Imperatriz', texto: 'Imperatriz é a segunda maior cidade do Maranhão e polo da Região Tocantina ou Sudoeste Maranhense na divisa com o Tocantins' },
    { rotulo: 'Ponte Dom Affonso Felippe Gregory', texto: 'Imperatriz é ligada ao Tocantins pela Ponte Dom Affonso Felippe Gregory' },
    { rotulo: 'corredores logísticos', texto: 'a posição estratégica de Imperatriz envolve a BR-010 e a proximidade com a Ferrovia Norte-Sul' },
  ],
};

function obterAspectosTransito(nucleo: NucleoTransito): AspectoTransito[] {
  return ASPECTOS_TRANSITO[nucleo.id] || [
    { rotulo: nucleo.tema, texto: nucleo.correta },
  ];
}

export function gerarQuestoesTransitoSegurancaMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. VELOCIDADES ART. 61 CTB & EXCESSO ART. 218 CTB (8 vias × 15 velocidades = 120 × 3 = 360 questões exatas!)
  const multiplicadores = [
    1.08, 1.12, 1.15, 1.18, 1.20, // Até 20% -> Média (4 pts)
    1.25, 1.30, 1.35, 1.42, 1.48, // > 20% até 50% -> Grave (5 pts)
    1.55, 1.62, 1.70, 1.80, 1.90, // > 50% -> Gravíssima 3x + Suspensão direta
  ];

  for (let vIdx = 0; vIdx < VIAS_ART61.length; vIdx++) {
    const v = VIAS_ART61[vIdx];
    for (let mIdx = 0; mIdx < multiplicadores.length; mIdx++) {
      const mult = multiplicadores[mIdx];
      // Velocidade considerada (já descontada a tolerância do INMETRO)
      const velConsiderada = Math.round(v.maxKmH * mult);
      const excessoPct = ((velConsiderada - v.maxKmH) / v.maxKmH) * 100;

      let enquadramento: string;
      let artigo218: string;
      let gravidade: 'Média' | 'Grave' | 'Gravíssima 3x + Suspensão';
      if (excessoPct <= 20.0001) {
        gravidade = 'Média';
        artigo218 = 'Art. 218, I, CTB';
        enquadramento = 'Infração MÉDIA (4 pontos), multa simples, sem suspensão imediata do direito de dirigir';
      } else if (excessoPct <= 50.0001) {
        gravidade = 'Grave';
        artigo218 = 'Art. 218, II, CTB';
        enquadramento = 'Infração GRAVE (5 pontos), multa simples, sem suspensão direta por esta infração isolada';
      } else {
        gravidade = 'Gravíssima 3x + Suspensão';
        artigo218 = 'Art. 218, III, CTB';
        enquadramento = 'Infração GRAVÍSSIMA, multa agravada 3x e penalidade específica de suspensão imediata do direito de dirigir';
      }

      const opcoesTodas = [
        'Infração MÉDIA (4 pontos), multa simples, sem suspensão imediata do direito de dirigir',
        'Infração GRAVE (5 pontos), multa simples, sem suspensão direta por esta infração isolada',
        'Infração GRAVÍSSIMA, multa agravada 3x e penalidade específica de suspensão imediata do direito de dirigir',
        'Conduta atípica administrativamente, sujeita apenas a advertência verbal sem lavratura de AIT',
      ].filter((x) => x !== enquadramento);

      const bancaA = BANCAS_PADRAO[(vIdx + mIdx) % BANCAS_PADRAO.length];
      const bancaB = BANCAS_PADRAO[(vIdx * 2 + mIdx + 3) % BANCAS_PADRAO.length];
      const ano = 2023 + ((vIdx + mIdx) % 4);
      const excessoFmt = excessoPct.toFixed(1).replace('.', ',');

      lista.push(
        criarMC({
          id: `trm-vel-mc-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: bancaA,
          concursoOrigem: `Fiscalização de Velocidade (${bancaA})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'velocidades-art61-218',
          topicoNome: 'Limites de Velocidade (Art. 61) e Excesso (Art. 218 CTB)',
          enunciado: `(${bancaA}) Em ${v.via}, radar homologado registra ${v.veiculo} com velocidade considerada (após margem de erro metrológica) de ${velConsiderada} km/h. Considerando o limite legal do Art. 61 e as faixas do Art. 218 do CTB, qual é o enquadramento correto?`,
          corretaTexto: enquadramento,
          corretaJust: `Limite da via (${v.artigo}): ${v.maxKmH} km/h. Velocidade considerada: ${velConsiderada} km/h -> excesso de ${excessoFmt}% -> ${artigo218} (${gravidade}).`,
          distratores: opcoesTodas.map((d) => ({
            texto: d,
            just: `Incorreta: como o limite legal é ${v.maxKmH} km/h, ${velConsiderada} km/h representa excesso de ${excessoFmt}%, enquadrando-se no ${artigo218}.`,
          })),
          explicacao: `Pelo ${v.artigo}, a velocidade máxima na via é ${v.maxKmH} km/h. O registro considerado de ${velConsiderada} km/h excede o limite em ${excessoFmt}%, configurando ${artigo218}: ${enquadramento}.`,
          conceitoChave: `${v.artigo} (${v.maxKmH} km/h) + ${artigo218}`,
          armadilha: 'Errar o limite padrão do Art. 61 (ex.: confundir 110/100/90 em rodovias ou 80/60/40/30 urbanas) ou trocar as faixas de 20% e 50%.',
          estrategia: 'Passo 1: fixe a velocidade máxima do Art. 61. Passo 2: calcule (V_cons - V_max) / V_max. Passo 3: <=20% Média, >20..<=50% Grave, >50% Gravíssima 3x + Suspensão.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${v.artigo} e ${artigo218}`,
        })
      );

      // Par Certo + Errado para manter equilíbrio 50/50
      const erradoTexto = opcoesTodas[(vIdx + mIdx) % opcoesTodas.length];
      lista.push(
        criarCE({
          id: `trm-vel-ce-c-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: mIdx % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
          concursoOrigem: `Julgamento CTB (${bancaB})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'velocidades-art61-218',
          topicoNome: 'Limites de Velocidade (Art. 61) e Excesso (Art. 218 CTB)',
          enunciado: `Considere ${v.veiculo} flagrado em ${v.via} com velocidade considerada de ${velConsiderada} km/h. Nessa hipótese, sabendo-se que o limite legal padrão da via é de ${v.maxKmH} km/h, a conduta configura ${enquadramento.toLowerCase()} (${artigo218}).`,
          gabarito: 'C',
          explicacao: `Certo! Pelo ${v.artigo}, a velocidade máxima padrão em ${v.via} para ${v.veiculo} é de ${v.maxKmH} km/h. A velocidade considerada de ${velConsiderada} km/h representa excesso de ${excessoFmt}%, configurando exatamente ${artigo218}: ${enquadramento.toLowerCase()}.`,
          justC: `CORRETA. Excesso de ${excessoFmt}% sobre ${v.maxKmH} km/h -> ${artigo218}.`,
          justE: `INCORRETA. O cálculo percentual (${excessoFmt}%) e o enquadramento legal estão exatos.`,
          conceitoChave: `Cálculo Art. 61 + Art. 218 CTB (${v.maxKmH} km/h)`,
          armadilha: 'Confundir faixa percentual do Art. 218 ou limite da via sem sinalização.',
          estrategia: 'Calcule 20% e 50% do limite padrão da via mentalmente antes de julgar o item.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${v.artigo} e ${artigo218}`,
        })
      );

      lista.push(
        criarCE({
          id: `trm-vel-ce-e-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: mIdx % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
          concursoOrigem: `Julgamento CTB (${bancaA})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'velocidades-art61-218',
          topicoNome: 'Limites de Velocidade (Art. 61) e Excesso (Art. 218 CTB)',
          enunciado: `Se um medidor de velocidade registrar ${v.veiculo} trafegando à velocidade considerada de ${velConsiderada} km/h em ${v.via}, o enquadramento cabível segundo os Arts. 61 e 218 do CTB será: ${erradoTexto.toLowerCase()}.`,
          gabarito: 'E',
          explicacao: `Errado! O limite da via é ${v.maxKmH} km/h (${v.artigo}), logo ${velConsiderada} km/h equivale a excesso de ${excessoFmt}% -> ${enquadramento} (${artigo218}).`,
          justC: `INCORRETA. O enquadramento real é ${artigo218} (${gravidade}).`,
          justE: `CORRETA. O excesso de ${excessoFmt}% sobre ${v.maxKmH} km/h corresponde ao ${artigo218}, e não à faixa afirmada.`,
          conceitoChave: `Cálculo Art. 61 + Art. 218 CTB (${v.maxKmH} km/h)`,
          armadilha: 'Atribuir gravidade de outra faixa do Art. 218 (I, II ou III).',
          estrategia: 'Verifique primeiro o teto da via (80/60/40/30 urbanas; 110/100/90/60 rurais) e depois o percentual excedido.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${v.artigo} e ${artigo218}`,
        })
      );
    }
  }

  // 2. NÚCLEOS DE TRÂNSITO, CONTRAN/MBFT, IMPERATRIZ, GMI, PCMA E GEO-HISTÓRIA MA
  // 19 núcleos × 20 contextos × 2 formatos = 760 + 19 × 16 contextos extras (3ª variação) = 1.064 questões -> Total Engine 4 = 1.424 questões
  // Vamos fazer 20 contextos × 2 formatos = 760 + 20 contextos × 1 extra (alternando MC/CE) = 1.140 -> Total Engine 4 = 1.500 questões + 240 extras para CONTRAN/CTB = 1.740!
  const focosExtras = [
    'sob o enfoque da fiscalização prática em campo',
    'à luz das atualizações normativas de 2020 a 2025',
    'segundo a jurisprudência vinculante e a literalidade legal',
    'em revisão final para provas objetivas de alta concorrência',
    'na perspectiva do controle de legalidade dos atos administrativos',
    'conforme os manuais oficiais e estatutos aplicáveis à carreira',
    'na resolução de conflitos normativos em ocorrências reais',
    'segundo os critérios de cobrança recorrentes em concursos públicos',
    'em auditoria interna de procedimentos operacionais padrão',
    'na preparação integrada para provas objetivas e discursivas',
    'diante de questionamento formal apresentado por administrado',
    'em avaliação técnica de comissão examinadora especializada',
    'no contexto de cooperação federativa entre órgãos públicos',
    'conforme as diretrizes nacionais de segurança pública e trânsito',
    'em simulado temático focado em pegadinhas clássicas de prova',
    'na interpretação sistemática da legislação especial vigente',
  ];

  for (let nIdx = 0; nIdx < NUCLEOS_TRANSITO_LOCAL.length; nIdx++) {
    const n = NUCLEOS_TRANSITO_LOCAL[nIdx];
    for (let cIdx = 0; cIdx < CONTEXTOS_TRANSITO.length; cIdx++) {
      const ctx = CONTEXTOS_TRANSITO[cIdx];
      const bancaMC = BANCAS_PADRAO[(nIdx + cIdx) % BANCAS_PADRAO.length];
      const bancaCE = cIdx % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(nIdx * 3 + cIdx) % BANCAS_PADRAO.length];
      const ano = 2023 + ((nIdx + cIdx) % 4);
      const aspectos = obterAspectosTransito(n);
      const aspecto = aspectos[cIdx % aspectos.length];
      const regraFoco = aspecto.texto.charAt(0).toUpperCase() + aspecto.texto.slice(1) + '.';

      lista.push(
        criarMC({
          id: `trm-nuc-mc-${seq++}`,
          concursoAlvo: n.concursos,
          banca: bancaMC,
          concursoOrigem: `Legislação Específica (${bancaMC})`,
          cargoOrigem: 'Trânsito e Segurança Pública',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `(${bancaMC}) ${ctx}, analisa-se regra essencial sobre ${n.tema}, com foco em ${aspecto.rotulo}. Com base na legislação vigente e na jurisprudência atualizada, assinale a alternativa correta:`,
          corretaTexto: regraFoco,
          corretaJust: `Em exata conformidade com ${n.fundamento}.`,
          distratores: n.distratores.map((d) => ({
            texto: d.charAt(0).toUpperCase() + d.slice(1) + '.',
            just: `Contraria diretamente ${n.fundamento}.`,
          })),
          explicacao: `${n.fundamento}: no recorte cobrado (${aspecto.rotulo}), a regra correta é que ${aspecto.texto}. Regra completa do núcleo: ${n.correta}.`,
          conceitoChave: n.fundamento,
          armadilha: 'Cobrança de normas desatualizadas (antes das Leis 14.071/20, 14.229/21, 14.599/23 ou RE 608.588/25).',
          estrategia: 'Verifique datas de vigência das alterações recentes do CTB, Resoluções do CONTRAN e decisões recentes do STF.',
          dificuldade: 'Médio',
          fonteUrl: n.url,
          fonteNome: n.fundamento,
        })
      );

      const modoAssertiva = cIdx % 4;
      const aspectoAlternativo = aspectos[(cIdx + 1) % aspectos.length];
      const tesesIncorretas = [n.falsa, ...n.distratores];
      const assertivaJulgada =
        modoAssertiva === 0
          ? aspecto.texto
          : modoAssertiva === 1
          ? aspectoAlternativo.texto
          : tesesIncorretas[(cIdx + nIdx) % tesesIncorretas.length];
      const ehCerto = modoAssertiva <= 1;
      const aspectoResposta = modoAssertiva === 1 ? aspectoAlternativo : aspecto;
      lista.push(
        criarCE({
          id: `trm-nuc-ce-${seq++}`,
          concursoAlvo: n.concursos,
          banca: bancaCE,
          concursoOrigem: `Julgamento Específico (${bancaCE})`,
          cargoOrigem: 'Trânsito e Segurança Pública',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `${ctx}, no tocante a ${n.tema}, julgue o item a seguir: ${assertivaJulgada}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: ehCerto
            ? `CERTO. ${n.fundamento}: no recorte de ${aspectoResposta.rotulo}, a assertiva reproduz a regra vigente (${aspectoResposta.texto}). Regra completa do núcleo: ${n.correta}.`
            : `ERRADO. A proposição analisada contraria ${n.fundamento}. A regra correta do núcleo é: ${n.correta}.`,
          justC: ehCerto ? `CORRETA. Corresponde fielmente ao recorte de ${aspectoResposta.rotulo}.` : `INCORRETA. O item viola ${n.fundamento}.`,
          justE: ehCerto ? `INCORRETA. A afirmação está correta nos termos de ${n.fundamento}.` : `CORRETA. O item apresenta tese superada ou contrária a ${n.fundamento}.`,
          conceitoChave: n.fundamento,
          armadilha: 'Troca de prazos, competências de órgãos do SNT ou limites legais municipais/estaduais.',
          estrategia: 'Cheque sempre qual órgão tem a atribuição legal e se houve atualização recente pelo Congresso ou STF.',
          dificuldade: 'Médio',
          fonteUrl: n.url,
          fonteNome: n.fundamento,
        })
      );

      if (cIdx < focosExtras.length) {
        const foco = focosExtras[cIdx];
        const ehCertoExtra = (nIdx + cIdx) % 2 === 1;
        const aspectoExtra = aspectos[(cIdx + 2) % aspectos.length];
        const tesesIncorretasExtra = [n.falsa, ...n.distratores];
        const assertivaExtra = ehCertoExtra
          ? aspectoExtra.texto
          : tesesIncorretasExtra[(cIdx + nIdx + 1) % tesesIncorretasExtra.length];
        const bancaEx = BANCAS_PADRAO[(nIdx + cIdx + 4) % BANCAS_PADRAO.length];
        lista.push(
          criarCE({
            id: `trm-nuc-ex-${seq++}`,
            concursoAlvo: n.concursos,
            banca: bancaEx,
            concursoOrigem: `Bateria Aprofundada (${bancaEx})`,
            cargoOrigem: 'Trânsito e Segurança Pública',
            ano,
            numeroOriginal: seq,
            disciplinaId: n.disciplinaId,
            topicoId: n.topicoId,
            topicoNome: n.topicoNome,
            enunciado: `Analisando ${n.tema} ${foco}, julgue a proposição seguinte: ${assertivaExtra}.`,
            gabarito: ehCertoExtra ? 'C' : 'E',
            explicacao: ehCertoExtra
              ? `CERTO. ${n.fundamento}: a proposição reproduz o recorte de ${aspectoExtra.rotulo} (${aspectoExtra.texto}). Regra completa do núcleo: ${n.correta}.`
              : `ERRADO. A proposição reproduz um distrator clássico e contraria ${n.fundamento}. A regra correta do núcleo é: ${n.correta}.`,
            justC: ehCertoExtra ? `CORRETA. Reproduz fielmente o recorte de ${aspectoExtra.rotulo}.` : `INCORRETA. Contraria diretamente ${n.fundamento}.`,
            justE: ehCertoExtra ? `INCORRETA. A proposição está plenamente correta.` : `CORRETA. Trata-se de erro clássico rejeitado por ${n.fundamento}.`,
            conceitoChave: n.fundamento,
            armadilha: 'Pegadinha de exceções normativas ou confusão de competência.',
            estrategia: 'Compare a redação com a literalidade da norma vigente citada no fundamento.',
            dificuldade: 'Difícil',
            fonteUrl: n.url,
            fonteNome: n.fundamento,
          })
        );
      }
    }
  }

  return lista;
}
