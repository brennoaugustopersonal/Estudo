import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_CARREIRAS,
  TODAS_POLICIAS,
  TRANSITO_TODOS,
  criarCE,
  criarMC,
} from './questionEngineHelpers';

const URL_CTB = 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm';
const URL_CF = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
const URL_CP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
const URL_CPP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm';

interface ProposicaoLogica {
  id: string;
  p: string;
  q: string;
  tema: string;
}

const PROPS_LOGICA: ProposicaoLogica[] = [
  { id: 'l01', p: 'o agente lavra o AIT', q: 'a autuação segue para o órgão executivo', tema: 'fiscalização viária' },
  { id: 'l02', p: 'o delegado representa pela preventiva', q: 'o juiz analisa o periculum libertatis', tema: 'processo penal' },
  { id: 'l03', p: 'há flagrante delito', q: 'o ingresso domiciliar noturno é lícito', tema: 'garantias constitucionais' },
  { id: 'l04', p: 'o servidor comete falta grave', q: 'instaura-se processo disciplinar', tema: 'direito administrativo' },
  { id: 'l05', p: 'o apenado estuda 12 horas', q: 'há remição de 1 dia de pena', tema: 'execução penal' },
  { id: 'l06', p: 'o militar ausenta-se por mais de 8 dias', q: 'configura-se o crime de deserção', tema: 'direito militar' },
  { id: 'l07', p: 'o ativo aumenta', q: 'há um lançamento contábil a débito', tema: 'contabilidade geral' },
  { id: 'l08', p: 'a amostra é quadruplicada', q: 'a margem de erro cai pela metade', tema: 'estatística inferencial' },
  { id: 'l09', p: 'a mensagem é assinada com chave privada', q: 'garante-se autenticidade e integridade', tema: 'segurança da informação' },
  { id: 'l10', p: 'o verbo é transitivo indireto com se', q: 'o verbo permanece na 3ª pessoa do singular', tema: 'sintaxe portuguesa' },
  { id: 'l11', p: 'o condutor recusa o etilômetro', q: 'aplica-se a infração do Art. 165-A do CTB', tema: 'legislação de trânsito' },
  { id: 'l12', p: 'o ato administrativo é ilegal', q: 'a Administração pode anulá-lo com efeitos ex tunc', tema: 'atos administrativos' },
  { id: 'l13', p: 'o réu é primário e a pena é de 3 anos', q: 'o regime inicial cabível é o aberto', tema: 'dosimetria penal' },
  { id: 'l14', p: 'o crime é de violência doméstica', q: 'é vedada a aplicação da Lei 9.099/95', tema: 'legislação especial' },
  { id: 'l15', p: 'o tratado é aprovado em 2 turnos por 3/5', q: 'possui equivalência de emenda constitucional', tema: 'direitos humanos' },
  { id: 'l16', p: 'a consulta SQL filtra grupos agregados', q: 'emprega-se a cláusula HAVING', tema: 'bancos de dados' },
  { id: 'l17', p: 'o guarda municipal atua no patrulhamento', q: 'respeita os limites do Tema 656 do STF', tema: 'guarda municipal' },
  { id: 'l18', p: 'o investigado celebra ANPP', q: 'exige-se confissão formal e pena mínima inferior a 4 anos', tema: 'justiça penal negociada' },
  { id: 'l19', p: 'a via é arterial sem sinalização', q: 'o limite máximo padrão é de 60 km/h', tema: 'normas de circulação' },
  { id: 'l20', p: 'o policial militar comete homicídio doloso contra civil', q: 'a competência pertence ao Tribunal do Júri', tema: 'justiça militar' },
];

interface InfracaoCtbFoco {
  artigo: string;
  conduta: string;
  natureza: string;
  fator: string;
  medida: string;
}

const INFRACOES_CTB: InfracaoCtbFoco[] = [
  { artigo: 'Art. 162, I, CTB', conduta: 'dirigir veículo sem possuir CNH, PPD ou ACC', natureza: 'Gravíssima', fator: 'multa 3x (R$ 880,41)', medida: 'retenção do veículo até apresentação de condutor habilitado' },
  { artigo: 'Art. 162, II, CTB', conduta: 'dirigir veículo com CNH, PPD ou ACC cassada ou com suspensão do direito de dirigir', natureza: 'Gravíssima', fator: 'multa 3x (R$ 880,41)', medida: 'recolhimento do documento de habilitação e retenção do veículo' },
  { artigo: 'Art. 165, CTB', conduta: 'dirigir sob a influência de álcool ou de qualquer outra substância psicoativa', natureza: 'Gravíssima', fator: 'multa 10x (R$ 2.934,70) e suspensão por 12 meses', medida: 'recolhimento do documento de habilitação e retenção do veículo' },
  { artigo: 'Art. 165-A, CTB', conduta: 'recusar-se a ser submetido a teste, exame clínico ou perícia que certifique influência de álcool/droga', natureza: 'Gravíssima', fator: 'multa 10x (R$ 2.934,70) e suspensão por 12 meses', medida: 'recolhimento do documento de habilitação e retenção do veículo' },
  { artigo: 'Art. 167, CTB', conduta: 'deixar o condutor ou passageiro de usar o cinto de segurança', natureza: 'Grave (5 pontos)', fator: 'multa simples (R$ 195,23)', medida: 'retenção do veículo até colocação do cinto pelo infrator' },
  { artigo: 'Art. 173, CTB', conduta: 'disputar corrida (racha) em via pública', natureza: 'Gravíssima', fator: 'multa 10x, suspensão do direito de dirigir', medida: 'recolhimento do documento de habilitação e remoção do veículo' },
  { artigo: 'Art. 175, CTB', conduta: 'utilizar-se de veículo para demonstrar ou exibir manobra perigosa (arrancada brusca, derrapagem)', natureza: 'Gravíssima', fator: 'multa 10x e suspensão do direito de dirigir', medida: 'recolhimento do documento de habilitação e remoção do veículo' },
  { artigo: 'Art. 181, VIII, CTB', conduta: 'estacionar no passeio ou sobre faixa destinada a pedestre, ciclovia ou ciclofaixa', natureza: 'Grave (5 pontos)', fator: 'multa simples (R$ 195,23)', medida: 'remoção do veículo' },
  { artigo: 'Art. 181, XX, CTB', conduta: 'estacionar nas vagas reservadas às pessoas com deficiência ou idosos sem credencial', natureza: 'Gravíssima (7 pontos)', fator: 'multa simples (R$ 293,47)', medida: 'remoção do veículo' },
  { artigo: 'Art. 203, V, CTB', conduta: 'ultrapassar pela contramão outro veículo onde houver marcação viária longitudinal de linha dupla contínua amarela', natureza: 'Gravíssima', fator: 'multa 5x (R$ 1.467,35)', medida: 'sem remoção obrigatória (autuação de circulação)' },
  { artigo: 'Art. 208, CTB', conduta: 'avançar o sinal vermelho do semáforo ou o de parada obrigatória (exceto livre conversão à direita sinalizada)', natureza: 'Gravíssima (7 pontos)', fator: 'multa simples (R$ 293,47)', medida: 'sem medida administrativa de remoção ou retenção' },
  { artigo: 'Art. 230, V, CTB', conduta: 'conduzir o veículo que não esteja registrado e devidamente licenciado', natureza: 'Gravíssima (7 pontos)', fator: 'multa simples (R$ 293,47)', medida: 'remoção do veículo (salvo regularização eletrônica imediata no local — Art. 271 § 9º-A)' },
  { artigo: 'Art. 244, I, CTB', conduta: 'conduzir motocicleta, motoneta ou ciclomotor sem usar capacete de segurança ou vestuário de acordo com o CONTRAN', natureza: 'Gravíssima', fator: 'multa e suspensão do direito de dirigir', medida: 'retenção do veículo até regularização e recolhimento do documento de habilitação' },
  { artigo: 'Art. 252, parágrafo único, CTB', conduta: 'dirigir veículo segurando ou manuseando telefone celular', natureza: 'Gravíssima (7 pontos)', fator: 'multa simples (R$ 293,47)', medida: 'sem retenção ou remoção do veículo' },
];

interface CasoIntegradoPolicial {
  id: string;
  disciplinaId: 'constitucional' | 'dir-penal' | 'dir-processual-penal' | 'legislacao-especial' | 'dir-administrativo';
  concursos: Questao['concursoAlvo'];
  topicoId: string;
  topicoNome: string;
  caso: string;
  solucaoCorreta: string;
  solucaoErrada: string;
  distratores: [string, string, string];
  fundamento: string;
  url: string;
}

const CASOS_INTEGRADOS: CasoIntegradoPolicial[] = [
  {
    id: 'ci01', disciplinaId: 'dir-processual-penal', concursos: TODAS_POLICIAS,
    topicoId: 'audiencia-custodia-flagrante', topicoNome: 'Flagrante, Audiência de Custódia e Relaxamento vs Revogação',
    caso: 'conduzido é preso em flagrante ilegal por ausência de situação flagrancial (flagrante forjado), sendo apresentado ao juiz em audiência de custódia',
    solucaoCorreta: 'o juiz deve RELAXAR a prisão ilegal (Art. 5º, LXV, CF/88 e Art. 310, I, CPP), além de apurar possível crime de abuso de autoridade',
    solucaoErrada: 'o juiz deve conceder liberdade provisória com fiança para convalidar o flagrante forjado e manter a prova colhida',
    distratores: [
      'o juiz deve revogar a prisão preventiva de ofício e determinar prisão temporária por 5 dias',
      'o delegado deve manter a prisão até o julgamento do mérito pelo Tribunal de Justiça',
      'a ilegalidade do flagrante convalida-se automaticamente com o recebimento da denúncia',
    ],
    fundamento: 'Art. 5º, LXV, CF/88 e Art. 310, I, do CPP', url: URL_CPP,
  },
  {
    id: 'ci02', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    topicoId: 'excludentes-ilicitude-legitima-defesa', topicoNome: 'Excludentes de Ilicitude e Legítima Defesa Policial (Art. 25, p.u., CP)',
    caso: 'agente de segurança pública repele agressão injusta atual contra refém mantido sob mira de arma de fogo por criminoso armado',
    solucaoCorreta: 'configura-se legítima defesa (Art. 25, parágrafo único, CP — Pacote Anticrime), excluindo a ilicitude do fato típico se usados moderadamente os meios necessários',
    solucaoErrada: 'configura-se inexigibilidade de conduta diversa que exclui a tipicidade formal da conduta policial',
    distratores: [
      'configura-se estrito cumprimento de dever legal que exclui a culpabilidade por erro de proibição',
      'configura-se estado de necessidade agressivo, sujeitando o agente a pena reduzida de 1/3',
      'afasta-se qualquer excludente caso o refém não seja parente do agente policial',
    ],
    fundamento: 'Art. 23, II, e Art. 25, caput e parágrafo único, do Código Penal', url: URL_CP,
  },
  {
    id: 'ci03', disciplinaId: 'constitucional', concursos: TODAS_CARREIRAS,
    topicoId: 'controle-constitucionalidade-sumulas', topicoNome: 'Controle de Constitucionalidade e Súmula Vinculante',
    caso: 'órgão da Administração Pública estadual profere decisão administrativa contrariando diretamente enunciado de Súmula Vinculante editada pelo STF',
    solucaoCorreta: 'cabe Reclamação diretamente ao Supremo Tribunal Federal (Art. 103-A, § 3º, CF/88), exigindo-se o prévio esgotamento das vias administrativas (Lei 11.417/2006, Art. 7º, § 1º)',
    solucaoErrada: 'a Súmula Vinculante vincula também o Poder Legislativo em sua função típica de legislar, impedindo o Congresso de aprovar lei em sentido diverso',
    distratores: [
      'a aprovação de Súmula Vinculante exige quórum de maioria simples dos Ministros do STF presentes à sessão',
      'a Reclamação contra ato administrativo prescinde em qualquer hipótese do esgotamento prévio das vias administrativas',
      'a Súmula Vinculante vincula o próprio STF de forma absoluta, impedindo sua revisão ou cancelamento futuro',
    ],
    fundamento: 'Art. 103-A, caput e §§ 1º a 3º, CF/88 e Lei 11.417/2006', url: URL_CF,
  },
  {
    id: 'ci04', disciplinaId: 'dir-administrativo', concursos: TODAS_CARREIRAS,
    topicoId: 'principios-expresso-limpe', topicoNome: 'Princípios Constitucionais da Administração (LIMPE) e Nepotismo (SV 13)',
    caso: 'secretário estadual nomeia cônjuge sem qualificação técnica para cargo em comissão meramente administrativo na mesma secretaria',
    solucaoCorreta: 'ato nulo por violação direta aos princípios da moralidade e impessoalidade e à Súmula Vinculante 13 do STF (vedação ao nepotismo até o 3º grau, inclusive cruzado)',
    solucaoErrada: 'ato válido por tratar-se de cargo em comissão de livre nomeação e exoneração, sendo a Súmula Vinculante 13 aplicável apenas após lei formal local',
    distratores: [
      'a Súmula Vinculante 13 proíbe o parentesco até o 4º grau (incluindo primos) tanto em cargos administrativos quanto em concursos públicos',
      'a vedação ao nepotismo depende de prévia aprovação de lei complementar estadual para produzir efeitos',
      'a nomeação de parente para cargo político de Secretário de Estado sem qualificação técnica ou com fraude à lei é imune a controle judicial',
    ],
    fundamento: 'Art. 37, caput, CF/88 e Súmula Vinculante 13 do STF', url: URL_CF,
  },
  {
    id: 'ci05', disciplinaId: 'legislacao-especial', concursos: TODAS_POLICIAS,
    topicoId: 'pacote-anticrime-cadeia-juiz', topicoNome: 'Pacote Anticrime (Lei 13.964/19), Crimes Cibernéticos e LGPD Policial',
    caso: 'equipe policial investiga fraude bancária eletrônica interestadual praticada por associação criminosa mediante invasão de dispositivo informático e estelionato eletrônico',
    solucaoCorreta: 'aplica-se a qualificadora da fraude eletrônica no estelionato (Art. 171, § 2º-A, CP — pena de 4 a 8 anos, ação pública incondicionada desde a Lei 15.397/2026); a LGPD não se aplica integralmente a fins exclusivos de segurança pública e investigação penal (Art. 4º, III, Lei 13.709/18)',
    solucaoErrada: 'a Lei Geral de Proteção de Dados (LGPD) proíbe o tratamento de dados pessoais em investigações criminais sem consentimento prévio e expresso do investigado',
    distratores: [
      'o estelionato eletrônico cometido depois da Lei 15.397/2026 só pode ser processado se a vítima oferecer representação em seis meses',
      'a competência territorial no estelionato por transferência bancária/PIX pertence sempre ao local da agência onde o golpista abriu a conta (contrariando o Art. 70, § 4º, CPP)',
      'o crime de invasão de dispositivo informático (Art. 154-A CP) exige necessariamente prejuízo financeiro consumado',
    ],
    fundamento: 'Art. 171, § 2º-A, CP (Lei 15.397/2026 revogou o § 5º); Art. 70 § 4º CPP; Art. 4º, III, da Lei 13.709/2018 (LGPD)', url: URL_CP,
  },
  {
    id: 'ci06', disciplinaId: 'dir-penal', concursos: TODAS_POLICIAS,
    topicoId: 'principio-insignificancia-stf', topicoNome: 'Princípio da Insignificância (MARI) e Súmulas STJ 589 e 599',
    caso: 'agente subtrai objeto de valor irrisório em contexto de crime contra a Administração Pública ou de violência doméstica contra a mulher',
    solucaoCorreta: 'é INAPLICÁVEL o princípio da insignificância tanto nos crimes contra a Administração Pública (Súmula 599 STJ — salvo descaminho até R$ 20 mil) quanto nos crimes/contravenções contra a mulher no âmbito doméstico (Súmula 589 STJ)',
    solucaoErrada: 'o princípio da insignificância aplica-se automaticamente a qualquer crime com prejuízo inferior a 10% do salário mínimo, inclusive contra a Administração Pública e em violência doméstica',
    distratores: [
      'o princípio da insignificância exclui a culpabilidade do agente, mantendo íntegra a tipicidade material do fato',
      'os quatro vetores do STF (MARI) exigem apenas mínima ofensividade, dispensando análise da reprovabilidade da conduta',
      'a reincidência específica nunca interfere na análise da aplicabilidade do princípio da insignificância pelo STF',
    ],
    fundamento: 'Súmulas 589 e 599 do STJ; STF HC 84.412 (vetores MARI)', url: URL_CP,
  },
];

const CONTEXTOS_EXTRA = [
  'Em prova objetiva de alto nível para carreiras policiais e de trânsito',
  'Durante resolução de simulado nacional comentado',
  'Na análise técnica de questão inédita calibrada ao padrão da banca',
  'Em revisão estratégica dos temas de maior incidência estatística',
  'Durante estudo de caso operacional integrado',
  'Na validação final de requisitos legais e lógicos de prova',
  'Em bateria intensiva de fixação de jurisprudência e lei seca',
  'Durante plantão simulado com aplicação direta da norma vigente',
  'Na conferência de gabarito oficial de concurso de segurança pública',
  'Em treinamento avançado contra pegadinhas recorrentes de prova',
  'Durante exame de conformidade técnica e jurídica do procedimento',
  'Na consolidação interdisciplinar de conteúdos do edital',
  'Em exercício prático de raciocínio lógico-jurídico aplicado',
  'Durante auditoria operacional de rotinas policiais e viárias',
  'Na preparação reta final para concursos estaduais, municipais e federais',
  'Em avaliação diagnóstica de domínio normativo e lógico',
];


interface VarianteJulgamentoLogico {
  rotulo: string;
  texto: string;
  gabarito: 'C' | 'E';
  fundamento: string;
  armadilha: string;
  estrategia: string;
}

function montarVariantesJulgamentoLogico(pr: ProposicaoLogica, condicional: string): VarianteJulgamentoLogico[] {
  const pMaiusculo = pr.p.charAt(0).toUpperCase() + pr.p.slice(1);
  return [
    {
      rotulo: 'negação pelo MANÉ',
      texto: `a negação lógica de "${condicional}" equivale a "${pr.p} e não ocorre que ${pr.q}"`,
      gabarito: 'C',
      fundamento: 'A negação da condicional é ~(P → Q) ⇔ (P ∧ ~Q): mantém a primeira, troca por E e nega a segunda.',
      armadilha: 'Negar a condicional com outro Se-Então.',
      estrategia: 'Aplique o MANÉ: Mantém a primeira E Nega a segunda.',
    },
    {
      rotulo: 'inversa não equivalente',
      texto: `a proposição "${condicional}" é logicamente equivalente à sua inversa "se não ocorre que ${pr.p}, então não ocorre que ${pr.q}"`,
      gabarito: 'E',
      fundamento: 'A inversa (~P → ~Q) não equivale a (P → Q): quando P é falso e Q é verdadeiro, a condicional original é verdadeira e a inversa é falsa.',
      armadilha: 'Negar as duas partes sem inverter a ordem.',
      estrategia: 'Para equivalência contrapositiva, inverta a ordem e negue as duas partes.',
    },
    {
      rotulo: 'contrapositiva equivalente',
      texto: `a proposição "${condicional}" é logicamente equivalente a "se não ocorre que ${pr.q}, então não ocorre que ${pr.p}"`,
      gabarito: 'C',
      fundamento: 'A contrapositiva (P → Q) ⇔ (~Q → ~P) inverte a ordem das proposições e nega ambas.',
      armadilha: 'Inverter sem negar, ou negar sem inverter.',
      estrategia: 'Use o esquema “volta negando”: troque P e Q de posição e negue as duas.',
    },
    {
      rotulo: 'recíproca não equivalente',
      texto: `a proposição "${condicional}" é logicamente equivalente à sua recíproca "se ${pr.q}, então ${pr.p}"`,
      gabarito: 'E',
      fundamento: 'A recíproca (Q → P) não preserva o valor lógico de (P → Q); equivalência exige contrapositiva ou disjunção equivalente.',
      armadilha: 'Confundir recíproca com contrapositiva.',
      estrategia: 'Não basta inverter; também é obrigatório negar as duas proposições.',
    },
    {
      rotulo: 'equivalência disjuntiva NEyMAr',
      texto: `a proposição "${condicional}" é logicamente equivalente a "não ocorre que ${pr.p} ou ${pr.q}"`,
      gabarito: 'C',
      fundamento: 'A equivalência disjuntiva é (P → Q) ⇔ (~P ∨ Q): nega a primeira, usa OU e mantém a segunda.',
      armadilha: 'Trocar o conectivo OU por E.',
      estrategia: 'Aplique o NEyMAr: NEga a primeira, OU, MAntém a segunda.',
    },
    {
      rotulo: 'disjunção com negação invertida',
      texto: `a proposição "${condicional}" é logicamente equivalente a "${pr.p} ou não ocorre que ${pr.q}"`,
      gabarito: 'E',
      fundamento: 'Na equivalência disjuntiva, a negação recai sobre a primeira proposição: (~P ∨ Q), nunca (P ∨ ~Q).',
      armadilha: 'Negar a segunda em vez da primeira.',
      estrategia: 'Verifique qual proposição foi negada antes de marcar equivalência por OU.',
    },
    {
      rotulo: 'única linha falsa da condicional',
      texto: `a condicional "${condicional}" é falsa somente quando ocorre que ${pr.p}, mas não ocorre que ${pr.q}`,
      gabarito: 'C',
      fundamento: 'Na tabela-verdade, P → Q é falsa apenas na linha P verdadeiro e Q falso.',
      armadilha: 'Achar que a condicional é falsa sempre que a consequente é falsa.',
      estrategia: 'Procure a única combinação V → F.',
    },
    {
      rotulo: 'linha falsa invertida',
      texto: `a condicional "${condicional}" é falsa sempre que não ocorre que ${pr.p}, mas ocorre que ${pr.q}`,
      gabarito: 'E',
      fundamento: 'Quando P é falso, a condicional é verdadeira independentemente do valor de Q; a única linha falsa é P verdadeiro e Q falso.',
      armadilha: 'Confundir falsidade da condicional com falsidade da antecedente.',
      estrategia: 'Na condicional, antecedente falso torna a proposição automaticamente verdadeira.',
    },
    {
      rotulo: 'dupla negação por De Morgan',
      texto: `negar que "${pMaiusculo} e não ocorre que ${pr.q}" equivale a afirmar "não ocorre que ${pr.p} ou ${pr.q}"`,
      gabarito: 'C',
      fundamento: 'Por De Morgan, ~(P ∧ ~Q) equivale a (~P ∨ Q), que também é equivalente à condicional original.',
      armadilha: 'Negar conjunção sem trocar E por OU.',
      estrategia: 'Negue cada parte e troque o conectivo E por OU.',
    },
    {
      rotulo: 'conjunção não equivalente',
      texto: `a conjunção "${pMaiusculo} e ${pr.q}" é logicamente equivalente à condicional "${condicional}"`,
      gabarito: 'E',
      fundamento: 'A conjunção (P ∧ Q) não equivale a (P → Q); por exemplo, quando P é falso e Q é falso, a conjunção é falsa, mas a condicional é verdadeira.',
      armadilha: 'Confundir equivalência lógica com conjunção das duas proposições.',
      estrategia: 'Compare a linha P falso e Q falso na tabela-verdade.',
    },
  ];
}

export function gerarQuestoesCasuisticaIntegradaMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. EQUIVALÊNCIAS E NEGAÇÕES LÓGICAS DO CONDICIONAL (P -> Q) (20 proposições × 10 abordagens × 3 = 600 questões exatas de RLM!)
  // Negação de (P -> Q) = P e ~Q ("MANÉ": Mantém a 1ª e Nega a 2ª)
  // Equivalência 1 (Contrapositiva): ~Q -> ~P ("Volta negando")
  // Equivalência 2 (Disjunção): ~P ou Q ("NEyMAr": Nega a 1ª ou Mantém a 2ª)
  for (let i = 0; i < PROPS_LOGICA.length; i++) {
    const pr = PROPS_LOGICA[i];
    for (let k = 0; k < 10; k++) {
      const ctx = CONTEXTOS_EXTRA[(i + k) % CONTEXTOS_EXTRA.length];
      const bancaMC = BANCAS_PADRAO[(i + k) % BANCAS_PADRAO.length];
      const bancaCE = k % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(i * 2 + k + 3) % BANCAS_PADRAO.length];
      const ano = 2023 + ((i + k) % 4);

      const tipoPergunta = k % 3; // 0 = Negação, 1 = Contrapositiva, 2 = Equivalência OU
      const enunciadoBase = `Se ${pr.p}, então ${pr.q}`;

      if (tipoPergunta === 0) {
        // Negação: P e não Q
        const correta = `${pr.p.charAt(0).toUpperCase() + pr.p.slice(1)} E NÃO ocorre que ${pr.q}.`;
        lista.push(
          criarMC({
            id: `ci-log-mc-${seq++}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca: bancaMC,
            concursoOrigem: `Lógica Proposicional (${bancaMC})`,
            cargoOrigem: 'Todas as Carreiras',
            ano,
            numeroOriginal: seq,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'negacao-equivalencia-logica',
            topicoNome: 'Lógica Proposicional: Negações e Equivalências do Condicional',
            enunciado: `(${bancaMC}) ${ctx} (${pr.tema}, cenário #${k + 1}), considere a proposição condicional: "${enunciadoBase}". Qual alternativa apresenta uma NEGAÇÃO logicamente equivalente a essa proposição?`,
            corretaTexto: correta,
            corretaJust: 'A negação de (P → Q) é a conjunção (P ∧ ~Q): mantém a antecedente e nega a consequente (regra MANÉ).',
            distratores: [
              { texto: `Se NÃO ocorre que ${pr.p}, então NÃO ocorre que ${pr.q}.`, just: 'Erro clássico: a negação de condicional NÃO é outro condicional.' },
              { texto: `Se NÃO ocorre que ${pr.q}, então NÃO ocorre que ${pr.p}.`, just: 'Essa é a contrapositiva (equivalência), e não a negação!' },
              { texto: `NÃO ocorre que ${pr.p} OU ${pr.q}.`, just: 'Essa é a equivalência disjuntiva (~P ∨ Q), e não a negação.' },
            ],
            explicacao: `A negação lógica da condicional ~(P → Q) equivale à conjunção P ∧ ~Q (mnemônico MANÉ: Mantém a 1ª proposição, troca por "E", e Nega a 2ª). Jamais se nega uma condicional com outro "Se... então...". Resultado: "${correta}".`,
            conceitoChave: 'Negação do Condicional: ~(P → Q) ⇔ P ∧ ~Q (MANÉ).',
            armadilha: 'Tentar negar um "Se... então..." usando outro "Se... então...".',
            estrategia: 'Negação de Se-Então SEMPRE vira E: Mantém a 1ª E Nega a 2ª.',
            dificuldade: 'Médio',
            fonteUrl: URL_CF,
            fonteNome: 'Lógica Proposicional Clássica',
          })
        );
      } else if (tipoPergunta === 1) {
        // Contrapositiva: ~Q -> ~P
        const correta = `Se NÃO ocorre que ${pr.q}, então NÃO ocorre que ${pr.p}.`;
        lista.push(
          criarMC({
            id: `ci-log-mc-${seq++}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca: bancaMC,
            concursoOrigem: `Lógica Proposicional (${bancaMC})`,
            cargoOrigem: 'Todas as Carreiras',
            ano,
            numeroOriginal: seq,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'negacao-equivalencia-logica',
            topicoNome: 'Lógica Proposicional: Negações e Equivalências do Condicional',
            enunciado: `(${bancaMC}) ${ctx} (${pr.tema}, cenário #${k + 1}), dada a proposição verdadeira "${enunciadoBase}", assinale a alternativa que apresenta uma proposição LOGICAMENTE EQUIVALENTE (contrapositiva):`,
            corretaTexto: correta,
            corretaJust: 'Equivalência contrapositiva: (P → Q) ⇔ (~Q → ~P) — inverte a ordem e nega ambas.',
            distratores: [
              { texto: `Se ${pr.q}, então ${pr.p}.`, just: 'Essa é a recíproca (Q → P), que NÃO é logicamente equivalente a (P → Q).' },
              { texto: `Se NÃO ocorre que ${pr.p}, então NÃO ocorre que ${pr.q}.`, just: 'Essa é a inversa (~P → ~Q), que NÃO é equivalente a (P → Q).' },
              { texto: `${pr.p.charAt(0).toUpperCase() + pr.p.slice(1)} E NÃO ocorre que ${pr.q}.`, just: 'Essa é a negação, e não a equivalência.' },
            ],
            explicacao: `Pela equivalência contrapositiva da condicional, (P → Q) ⇔ (~Q → ~P): invertem-se as duas proposições de lugar e negam-se ambas (nunca confunda com a recíproca Q → P ou com a inversa ~P → ~Q). Resultado: "${correta}".`,
            conceitoChave: 'Contrapositiva: (P → Q) ⇔ (~Q → ~P).',
            armadilha: 'Confundir contrapositiva (~Q → ~P) com inversa (~P → ~Q) ou recíproca (Q → P).',
            estrategia: 'Inverta as duas proposições e negue ambas.',
            dificuldade: 'Médio',
            fonteUrl: URL_CF,
            fonteNome: 'Lógica Proposicional Clássica',
          })
        );
      } else {
        // Equivalência Disjuntiva: ~P ou Q
        const correta = `NÃO ocorre que ${pr.p}, OU ${pr.q}.`;
        lista.push(
          criarMC({
            id: `ci-log-mc-${seq++}`,
            concursoAlvo: TODAS_CARREIRAS,
            banca: bancaMC,
            concursoOrigem: `Lógica Proposicional (${bancaMC})`,
            cargoOrigem: 'Todas as Carreiras',
            ano,
            numeroOriginal: seq,
            disciplinaId: 'raciocinio-logico',
            topicoId: 'negacao-equivalencia-logica',
            topicoNome: 'Lógica Proposicional: Negações e Equivalências do Condicional',
            enunciado: `(${bancaMC}) ${ctx} (${pr.tema}, cenário #${k + 1}), qual disjunção inclusiva é LOGICAMENTE EQUIVALENTE à condicional "${enunciadoBase}"?`,
            corretaTexto: correta,
            corretaJust: 'Equivalência disjuntiva (regra NEyMAr): (P → Q) ⇔ (~P ∨ Q) — nega a 1ª OU mantém a 2ª.',
            distratores: [
              { texto: `${pr.p.charAt(0).toUpperCase() + pr.p.slice(1)}, OU NÃO ocorre que ${pr.q}.`, just: 'Inverteu qual proposição deve ser negada (deve negar a 1ª e manter a 2ª).' },
              { texto: `${pr.p.charAt(0).toUpperCase() + pr.p.slice(1)} E ${pr.q}.`, just: 'A conjunção (P ∧ Q) não é equivalente à condicional (P → Q).' },
              { texto: `NÃO ocorre que ${pr.p} E NÃO ocorre que ${pr.q}.`, just: 'Nega ambas com conectivo E — não equivale à condicional.' },
            ],
            explicacao: `Pela equivalência disjuntiva da condicional, (P → Q) ⇔ (~P ∨ Q) — mnemônico NEyMAr: NEga a 1ª proposição, troca por "OU", e MAntém a 2ª. Cuidado para não trocar o "OU" por "E". Resultado: "${correta}".`,
            conceitoChave: 'Equivalência disjuntiva: (P → Q) ⇔ (~P ∨ Q).',
            armadilha: 'Trocar o OU por E ou negar a segunda proposição em vez da primeira.',
            estrategia: 'Regra NEyMAr: NEga a primeira, troca por OU, MAntém a segunda.',
            dificuldade: 'Médio',
            fonteUrl: URL_CF,
            fonteNome: 'Lógica Proposicional Clássica',
          })
        );
      }

      // Dez julgamentos logicamente distintos por proposição (negação, contrapositiva,
      // recíproca/inversa, disjunção, tabela-verdade e De Morgan), sem repetir a mesma assertiva.
      const variantesLog = montarVariantesJulgamentoLogico(pr, enunciadoBase);
      const varianteLog = variantesLog[k % variantesLog.length];
      lista.push(
        criarCE({
          id: `ci-log-ce-${seq++}`,
          concursoAlvo: TODAS_CARREIRAS,
          banca: bancaCE,
          concursoOrigem: `Julgamento Lógico (${bancaCE})`,
          cargoOrigem: 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'raciocinio-logico',
          topicoId: 'negacao-equivalencia-logica',
          topicoNome: 'Lógica Proposicional: Negações e Equivalências',
          enunciado: `(${pr.tema} — ${varianteLog.rotulo}) Julgue a proposição metalógica a seguir: ${varianteLog.texto}.`,
          gabarito: varianteLog.gabarito,
          explicacao: `${varianteLog.gabarito === 'C' ? 'CERTO' : 'ERRADO'}. ${varianteLog.fundamento} Aplicação ao caso concreto: P = "${pr.p}"; Q = "${pr.q}"; proposição original: "${enunciadoBase}". Estratégia de resolução: ${varianteLog.estrategia}`,
          justC: varianteLog.gabarito === 'C' ? `CORRETA. ${varianteLog.fundamento}` : 'INCORRETA. A relação lógica apresentada não preserva o valor-verdade da proposição original.',
          justE: varianteLog.gabarito === 'E' ? `CORRETA. ${varianteLog.fundamento}` : 'INCORRETA. A proposição apresentada está logicamente correta.',
          conceitoChave: 'Regras de equivalência, negação e tabela-verdade do condicional',
          armadilha: varianteLog.armadilha,
          estrategia: varianteLog.estrategia,
          dificuldade: 'Médio',
          fonteUrl: URL_CF,
          fonteNome: 'Lógica Proposicional Clássica',
        })
      );
    }
  }

  // 2. INFRAÇÕES DE TRÂNSITO CTB: NATUREZA, FATOR MULTIPLICADOR E MEDIDAS ADMINISTRATIVAS (14 infrações × 16 contextos × 2 = 448 questões!)
  for (let i = 0; i < INFRACOES_CTB.length; i++) {
    const inf = INFRACOES_CTB[i];
    const outrasInf = INFRACOES_CTB.filter((x) => x.artigo !== inf.artigo);

    for (let k = 0; k < CONTEXTOS_EXTRA.length; k++) {
      const ctx = CONTEXTOS_EXTRA[k];
      const bancaMC = BANCAS_PADRAO[(i + k) % BANCAS_PADRAO.length];
      const bancaCE = k % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(i * 3 + k) % BANCAS_PADRAO.length];
      const ano = 2023 + ((i + k) % 4);

      const distratorCtb = [
        `Infração Leve (3 pontos); multa simples (R$ 88,38); medida administrativa: advertência verbal`,
        `Infração Média (4 pontos); multa simples (R$ 130,16); medida administrativa: cassação imediata da CNH no local`,
        'uso da revogada apreensão definitiva do veículo',
      ][(i + k) % 3];
      const analiseCtb = `No recorte "${ctx}", o enquadramento do ${inf.artigo} deve ser separado da distorção prioritária "${distratorCtb}". O ponto didático é distinguir natureza da infração, fator multiplicador da multa e medida administrativa sem ressuscitar a apreensão veicular revogada.`;

      lista.push(
        criarMC({
          id: `ci-ctb-mc-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: bancaMC,
          concursoOrigem: `Infrações e Medidas CTB (${bancaMC})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'infracoes-medidas-adm-ctb',
          topicoNome: 'Infrações de Trânsito, Multiplicadores e Medidas Administrativas',
          enunciado: `(${bancaMC}) ${ctx}, um condutor é autuado por "${inf.conduta}" (${inf.artigo}). Qual alternativa descreve corretamente a natureza da infração, a penalidade pecuniária/suspensiva e a medida administrativa previstas no CTB?`,
          corretaTexto: `${inf.natureza}; ${inf.fator}; medida administrativa: ${inf.medida}.`,
          corretaJust: `Literalidade exata do ${inf.artigo}.`,
          distratores: [
            { texto: `Infração Leve (3 pontos); multa simples (R$ 88,38); medida administrativa: advertência verbal.`, just: `Subestima a gravidade legal do ${inf.artigo}.` },
            { texto: `Infração Média (4 pontos); multa simples (R$ 130,16); medida administrativa: cassação imediata da CNH no local.`, just: `Cassação é penalidade (não medida administrativa) e o enquadramento viola o ${inf.artigo}.` },
            { texto: `${outrasInf[(i + k) % outrasInf.length].natureza}; ${outrasInf[(i + k + 2) % outrasInf.length].fator}; medida administrativa: apreensão definitiva do veículo.`, just: `A penalidade de apreensão de veículo foi revogada pela Lei 13.281/2016; confira o ${inf.artigo}.` },
          ],
          explicacao: `Nos termos do ${inf.artigo}: ${inf.natureza}, ${inf.fator}, medida administrativa: ${inf.medida}. ${analiseCtb}`,
          conceitoChave: `${inf.artigo} — Penalidade vs Medida Administrativa`,
          armadilha: 'Confundir penalidade (Art. 256: multa, suspensão, cassação) com medida administrativa (Art. 269: retenção, remoção, recolhimento — mnemônico 4R + T + R) ou citar a revogada "apreensão".',
          estrategia: 'Elimine qualquer alternativa que mencione "apreensão do veículo" (revogada em 2016) e confira o fator multiplicador da multa.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${inf.artigo}`,
        })
      );

      const ehCerto = (i + k) % 2 === 0;
      lista.push(
        criarCE({
          id: `ci-ctb-ce-${seq++}`,
          concursoAlvo: TRANSITO_TODOS,
          banca: bancaCE,
          concursoOrigem: `Julgamento Infrações CTB (${bancaCE})`,
          cargoOrigem: 'Agente de Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'ctb-especifica',
          topicoId: 'infracoes-medidas-adm-ctb',
          topicoNome: 'Infrações de Trânsito e Medidas Administrativas (CTB)',
          enunciado: `${ctx}, diante da conduta de "${inf.conduta}" (${inf.artigo}), ${ehCerto ? `o CTB comina natureza ${inf.natureza}, ${inf.fator} e medida administrativa de ${inf.medida}` : `o CTB estabelece penalidade de apreensão do veículo pelo prazo de 30 dias cumulada com infração de natureza leve`}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `O ${inf.artigo} prevê ${inf.natureza}, ${inf.fator} e ${inf.medida}. Além disso, a penalidade de apreensão do veículo foi revogada pela Lei 13.281/2016. ${analiseCtb}`,
          justC: ehCerto ? `CORRETA. Reproduz fielmente o ${inf.artigo}.` : `INCORRETA. Apreensão de veículo foi revogada e a gravidade real é ${inf.natureza}.`,
          justE: ehCerto ? `INCORRETA. O enquadramento está exato conforme ${inf.artigo}.` : `CORRETA. O item mistura gravidade incorreta com penalidade revogada.`,
          conceitoChave: `${inf.artigo} e revogação da apreensão (Lei 13.281/16)`,
          armadilha: 'Citar a extinta penalidade de apreensão do veículo ou errar o fator multiplicador.',
          estrategia: 'Memorize: apreensão não existe mais no CTB; retenção/remoção são medidas administrativas.',
          dificuldade: 'Médio',
          fonteUrl: URL_CTB,
          fonteNome: `CTB — ${inf.artigo}`,
        })
      );
    }
  }

  // 3. CASUÍSTICA POLICIAL INTEGRADA (6 casos × 16 contextos × 2 = 192 questões!)
  for (let i = 0; i < CASOS_INTEGRADOS.length; i++) {
    const c = CASOS_INTEGRADOS[i];
    for (let k = 0; k < CONTEXTOS_EXTRA.length; k++) {
      const ctx = CONTEXTOS_EXTRA[k];
      const bancaMC = BANCAS_PADRAO[(i + k) % BANCAS_PADRAO.length];
      const bancaCE = k % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(i * 2 + k + 4) % BANCAS_PADRAO.length];
      const ano = 2023 + ((i + k) % 4);

      const distratorFoco = c.distratores[k % c.distratores.length];
      const analiseCaso = `No recorte "${ctx}", a solução correta é confrontada com a tese incorreta "${c.solucaoErrada}" e com o distrator prioritário "${distratorFoco}". O ponto de decisão é aplicar ${c.fundamento} sem trocar a consequência jurídica adequada por resposta institucionalmente intuitiva.`;

      lista.push(
        criarMC({
          id: `ci-pol-mc-${seq++}`,
          concursoAlvo: c.concursos,
          banca: bancaMC,
          concursoOrigem: `Casuística Policial Integrada (${bancaMC})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: c.disciplinaId,
          topicoId: c.topicoId,
          topicoNome: c.topicoNome,
          enunciado: `(${bancaMC}) ${ctx}, analisa-se situação prática em que ${c.caso}. Assinale a solução jurídica correta segundo a legislação vigente e o STF/STJ:`,
          corretaTexto: c.solucaoCorreta.charAt(0).toUpperCase() + c.solucaoCorreta.slice(1) + '.',
          corretaJust: `Em estrita conformidade com ${c.fundamento}.`,
          distratores: c.distratores.map((d) => ({
            texto: d.charAt(0).toUpperCase() + d.slice(1) + '.',
            just: `Contraria ${c.fundamento}.`,
          })),
          explicacao: `${c.fundamento}: ${c.solucaoCorreta}. ${analiseCaso}`,
          conceitoChave: c.fundamento,
          armadilha: 'Confundir relaxamento (prisão ilegal) com revogação/liberdade provisória (prisão legal), ou desrespeitar súmulas vinculantes/STJ.',
          estrategia: 'Identifique primeiro a legalidade do ato inicial e a súmula vinculante/STJ diretamente incidente.',
          dificuldade: 'Difícil',
          fonteUrl: c.url,
          fonteNome: c.fundamento,
        })
      );

      const ehCerto = (i + k) % 2 === 0;
      lista.push(
        criarCE({
          id: `ci-pol-ce-${seq++}`,
          concursoAlvo: c.concursos,
          banca: bancaCE,
          concursoOrigem: `Julgamento Casuístico (${bancaCE})`,
          cargoOrigem: 'Carreiras Policiais e Trânsito',
          ano,
          numeroOriginal: seq,
          disciplinaId: c.disciplinaId,
          topicoId: c.topicoId,
          topicoNome: c.topicoNome,
          enunciado: `${ctx}, diante do cenário em que ${c.caso}, julgue o desfecho proposto: ${ehCerto ? c.solucaoCorreta : c.solucaoErrada}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${c.fundamento}: ${c.solucaoCorreta}. ${analiseCaso}`,
          justC: ehCerto ? `CORRETA. Alinhada a ${c.fundamento}.` : `INCORRETA. Contraria ${c.fundamento}.`,
          justE: ehCerto ? `INCORRETA. A solução jurídica está correta.` : `CORRETA. A proposição viola ${c.fundamento}.`,
          conceitoChave: c.fundamento,
          armadilha: 'Troca de institutos jurídicos afins em casos práticos policiais.',
          estrategia: 'Confronte a consequência jurídica afirmada com a súmula ou artigo de lei correspondente.',
          dificuldade: 'Difícil',
          fonteUrl: c.url,
          fonteNome: c.fundamento,
        })
      );
    }
  }

  return lista;
}
