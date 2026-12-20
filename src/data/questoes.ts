import { Questao } from '../types';
import { DISCIPLINAS_CANONICAS_MAP } from './matrizesConhecimento';
import { QUESTOES_EXPANSAO_PCMA_1 } from './questoesExpansaoPCMA1';
import { QUESTOES_EXPANSAO_IMPERATRIZ_1 } from './questoesExpansaoImperatriz1';
import { QUESTOES_EXPANSAO_TRANSVERSAL } from './questoesExpansaoTransversal';
import { QUESTOES_EXPANSAO_AVANCADA } from './questoesExpansaoAvancada';
import { QUESTOES_EXPANSAO_CARREIRAS_1 } from './questoesExpansaoCarreiras1';
import { QUESTOES_EXPANSAO_CARREIRAS_2 } from './questoesExpansaoCarreiras2';
import { QUESTOES_EXPANSAO_PF_PRF } from './questoesExpansaoPFPRF';
import { QUESTOES_EXPANSAO_PCTO } from './questoesExpansaoPCTO';
import { QUESTOES_EXPANSAO_LACUNAS } from './questoesExpansaoLacunas';
import { QUESTOES_MILITARES } from './questoesMilitares';
import { QUESTOES_SUTRAN_ENFERMAGEM } from './questoesSutranEnfermagem';
import { gerarQuestoesCarreiras2026 } from './questoesExpansaoCarreiras2026';
import { gerarQuestoesPcma2026 } from './questoesExpansaoPcma2026';
import { ALVOS_EXPLICITOS, QUESTOES_NACIONAIS, aplicarVinculoMatrizNacional } from './questoesNacionais';
import { gerarBancoQuestoesMassivo } from '../utils/questionBankEngine';

function padronizarBancaExibicao(banca: string): string {
  const upper = banca.toUpperCase();
  if (upper.includes('DECEX') && upper.includes('VUNESP')) return 'DECEx / VUNESP';
  if (upper.includes('DECEX') || upper.includes('EXÉRCITO') || upper.includes('EXERCITO')) {
    return 'DECEx / Exército';
  }
  if (upper.includes('DEPENS') || upper.includes('FAB')) return 'DEPENS / FAB';
  if (upper.includes('CPESPM') || upper.includes('MARINHA')) return 'CPESPM / Marinha';
  if (upper.includes('FUNDATEC')) return 'FUNDATEC';
  if (upper.includes('SELECON')) return 'SELECON';
  if (upper.includes('CEBRASPE') || upper.includes('CESPE')) return 'CEBRASPE / CESPE';
  if (upper.includes('FSADU') || upper.includes('SOUSÂNDRADE') || upper.includes('SOUSANDRADE')) {
    return 'FSADU - Fundação Sousândrade';
  }
  if (upper.includes('UEMA') || upper.includes('PAES')) return 'UEMA / PAES';
  if (upper.includes('NUCEPE') || upper.includes('UESPI')) return 'NUCEPE / UESPI';
  if (upper.includes('FGV') || upper.includes('GETULIO')) return 'FGV';
  if (upper.includes('FCC') || upper.includes('CARLOS CHAGAS')) return 'FCC';
  if (upper.includes('VUNESP')) return 'VUNESP';
  if (upper.includes('IBFC')) return 'IBFC';
  if (upper.includes('IDECAN')) return 'IDECAN';
  if (upper.includes('AOCP')) return 'Instituto AOCP';
  if (upper.includes('IADES')) return 'IADES';
  if (upper.includes('QUADRIX')) return 'QUADRIX';
  return banca.trim();
}

const DISCIPLINA_CANONICA: Record<string, { id: string; nome: string }> = {
  'direito-militar': { id: 'direito-militar', nome: DISCIPLINAS_CANONICAS_MAP['direito-militar'] },
  administrativo: { id: 'dir-administrativo', nome: 'Noções de Direito Administrativo' },
  'dir-administrativo': { id: 'dir-administrativo', nome: 'Noções de Direito Administrativo' },
  penal: { id: 'dir-penal', nome: 'Noções de Direito Penal' },
  'dir-penal': { id: 'dir-penal', nome: 'Noções de Direito Penal' },
  'processo-penal': { id: 'dir-processual-penal', nome: 'Noções de Direito Processual Penal' },
  'dir-processual-penal': { id: 'dir-processual-penal', nome: 'Noções de Direito Processual Penal' },
  geohistoria: { id: 'geohistoria-imperatriz', nome: 'História e Geografia de Imperatriz e do Maranhão' },
  'historia-imperatriz': { id: 'geohistoria-imperatriz', nome: 'História e Geografia de Imperatriz e do Maranhão' },
  'historia-maranhao': { id: 'geohistoria-imperatriz', nome: 'História e Geografia de Imperatriz e do Maranhão' },
  'geohistoria-imperatriz': { id: 'geohistoria-imperatriz', nome: 'História e Geografia de Imperatriz e do Maranhão' },
};

// Preserva os vínculos de estudo até conferir caderno completo, versão, página,
// número, gabarito definitivo e anulações de cada item com a banca.
const ORIGEM_PENDENTE = 'Treino adaptado. Correspondência com o caderno e gabarito definitivo pendente de conferência.';

const QUESTOES_BASE_DATA: Questao[] = [
  // 1. CEBRASPE - PCMA Oficial Investigador - Crase & Regência
  {
    id: 'cebraspe-pcma-port-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2017,
    numeroOriginal: 4,
    disciplinaId: 'portugues',
    disciplinaNome: 'Língua Portuguesa',
    topicoId: 'crase',
    topicoNome: 'Emprego do Sinal Indicativo de Crase',
    enunciado:
      'Considerando as regras gramaticais de regência e o emprego do sinal indicativo de crase na norma-padrão da língua portuguesa, assinale a opção correta a respeito do fragmento: "O oficial de polícia judiciária compareceu ___ diligência externa para dar cumprimento ___ ordens judiciais relativas ___ investigações preliminares."',
    alternativas: [
      { letra: 'A', texto: 'à – às – às' },
      { letra: 'B', texto: 'a – as – às' },
      { letra: 'C', texto: 'à – a – as' },
      { letra: 'D', texto: 'a – às – a' },
      { letra: 'E', texto: 'à – as – a' },
    ],
    gabaritoOficial: 'A',
    gabaritoPreliminar: 'A',
    gabaritoDefinitivo: 'A',
    historicoAlteracao: 'Registro legado sem verificação: Gabarito preliminar ratificado no gabarito definitivo da banca sem divergências.',
    foiAnulada: false,
    explicacao:
      'A opção correta é a letra A (à – às – às).\n\n1ª lacuna: "comparecer" é verbo intransitivo ou transitivo indireto que, na acepção de ir a determinado local, rege a preposição "a" (comparecer a algum lugar). O substantivo feminino "diligência" é determinado pelo adjetivo "externa", exigindo o artigo feminino "a". Ocorre a fusão: a (preposição) + a (artigo) = à.\n2ª lacuna: a locução "dar cumprimento" rege a preposição "a" (quem dá cumprimento, dá cumprimento a algo). O substantivo "ordens" está no plural e determinado ("ordens judiciais"), exigindo o artigo feminino plural "as". Fusão: a (preposição) + as (artigo) = às.\n3ª lacuna: o adjetivo "relativas" rege a preposição "a" (relativo a algo). O substantivo "investigações" está no plural e especificado ("investigações preliminares"), admitindo o artigo "as". Fusão: a (preposição) + as (artigo) = às.',
    justificativaAlternativas: {
      A: 'CORRETA. Todas as três posições exigem acento grave em virtude da presença cumulativa da preposição regencial e do artigo definido feminino singular/plural.',
      B: 'INCORRETA. Na primeira lacuna omitiu a crase obrigatória de regência do verbo comparecer.',
      C: 'INCORRETA. Erra na segunda e na terceira lacunas ao ignorar que "dar cumprimento" e "relativas" regem a preposição "a".',
      D: 'INCORRETA. Omitiu a crase na primeira lacuna e na terceira lacuna deixou no singular preposicionado sem crase.',
      E: 'INCORRETA. Na segunda lacuna considerou apenas o artigo "as" sem a preposição regida pelo substantivo cumprimento.',
    },
    conceitoChave: 'Regência com preposição "a" cumulada com artigo definido feminino determinado singular e plural.',
    padraoCobranca: 'Preenchimento em cadeia avaliando paralelamente regência verbal e regência nominal no contexto de polícia judiciária.',
    padraoErroExplorado: 'Confundir o complemento nominal introduzido por adjetivo com objeto direto desprovido de preposição.',
    armadilhaIdentificada: 'O candidato desatento costuma achar que "dar cumprimento" rege "de" ou "com", esquecendo que o padrão formal é dar cumprimento A.',
    estrategiaResolucao: 'Isole cada termo regente: 1) compareceu [A onde?] -> à diligência; 2) dar cumprimento [A que?] -> às ordens; 3) relativas [A que?] -> às investigações.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br/concursos/pc_ma_17',
    fonteNome: 'Referência de treino · CEBRASPE PCMA 2017/2018 - Cargo Oficial Investigador de Polícia',
  },

  // 2. CEBRASPE - PCMA Investigador - Inquérito Policial
  {
    id: 'cebraspe-pcma-procpenal-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2017,
    numeroOriginal: 31,
    disciplinaId: 'dir-processual-penal',
    disciplinaNome: 'Noções de Direito Processual Penal',
    topicoId: 'inquerito-policial',
    topicoNome: 'Inquérito Policial',
    enunciado:
      'A respeito do inquérito policial e das atribuições dos agentes de polícia civil durante a investigação criminal, assinale a opção correta com base no Código de Processo Penal e na jurisprudência dos tribunais superiores:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A autoridade policial poderá mandar arquivar autos de inquérito policial caso constate, de plano, a manifesta atipicidade da conduta investigada.',
      },
      {
        letra: 'B',
        texto:
          'O inquérito policial é procedimento administrativo de natureza inquisitorial, motivo pelo qual o defensor legalmente constituído não pode ter acesso a nenhum elemento de prova antes da remessa dos autos ao Poder Judiciário.',
      },
      {
        letra: 'C',
        texto:
          'O despacho que indeferir o requerimento de abertura de inquérito policial formulado pelo ofendido ou por seu representante legal é irrecorrível na esfera administrativa.',
      },
      {
        letra: 'D',
        texto:
          'O sigilo do inquérito policial não se estende aos atos probatórios já documentados e formalizados nos autos que digam respeito ao exercício do direito de defesa, consoante a Súmula Vinculante 14 do STF.',
      },
      {
        letra: 'E',
        texto:
          'A instauração de inquérito policial em crimes de ação penal pública condicionada prescinde da representação do ofendido quando houver comoção social generalizada.',
      },
    ],
    gabaritoOficial: 'D',
    gabaritoPreliminar: 'D',
    gabaritoDefinitivo: 'D',
    historicoAlteracao: 'Registro legado sem verificação: Confirmado no gabarito definitivo do Cebraspe.',
    foiAnulada: false,
    explicacao:
      'A opção correta é a D.\n\nFundamentação:\n- Súmula Vinculante nº 14 do STF: "É direito do defensor, no interesse do representado, ter amplo acesso aos elementos de prova que, já documentados em procedimento investigatório realizado por órgão com competência de polícia judiciária, digam respeito ao exercício do direito de defesa." O sigilo pode recair sobre diligências em andamento (ex: interceptação em curso, mandado pendente de cumprimento), mas jamais sobre atos já findos e formalizados.\n- Art. 17 do CPP: "A autoridade policial não poderá mandar arquivar autos de inquérito" (invalida a A).\n- Art. 5º, § 2º do CPP: Do despacho que indeferir a abertura de IP cabe recurso ao Chefe de Polícia / Delegado-Geral (invalida a C).\n- Em crimes de ação condicionada, a representação é condição de procedibilidade inderrogável, mesmo com clamor público (invalida a E).',
    justificativaAlternativas: {
      A: 'INCORRETA. Art. 17 do CPP veda categoricamente o arquivamento de inquérito pela autoridade policial (princípio da indisponibilidade do IP).',
      B: 'INCORRETA. O defensor tem direito ao acesso aos elementos já documentados (Súmula Vinculante 14 do STF e Lei 8.906/94 art. 7º, XIV).',
      C: 'INCORRETA. Cabe recurso administrativo ao Chefe de Polícia (Delegado-Geral de Polícia Civil), nos termos do art. 5º, § 2º do CPP.',
      D: 'CORRETA. Enuncia a tese consolidada na Súmula Vinculante 14 do STF.',
      E: 'INCORRETA. A representação da vítima é condição de procedibilidade absoluta, não podendo ser suprida por comoção social.',
    },
    conceitoChave: 'Indisponibilidade do IP pelo Delegado (art. 17 CPP) e alcance do sigilo mitigado pela Súmula Vinculante 14 do STF.',
    padraoCobranca: 'Confronto entre literalidade do CPP e Súmulas Vinculantes do Supremo Tribunal Federal.',
    padraoErroExplorado: 'Confundir a regra do sigilo inquisitivo com a proibição de acesso do advogado a provas já encartadas.',
    armadilhaIdentificada: 'Afirmar que a autoridade policial pode arquivar inquérito em caso de flagrante atipicidade; mesmo evidente, apenas o Judiciário/MP arquivam.',
    estrategiaResolucao: 'Lembre-se sempre: Delegado NUNCA arquiva inquérito policial (art. 17 CPP). Exclua imediatamente assertivas que autorizam o delegado a arquivar.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br/concursos/pc_ma_17',
    fonteNome: 'Referência de treino · CEBRASPE PCMA 2017/2018 - Cargo Oficial Investigador de Polícia',
  },

  // 3. FSADU - Guarda Municipal de Imperatriz - Estatuto Geral Lei 13.022/2014
  {
    id: 'fsadu-gmi-especifica-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU - Fundação Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz - MA',
    cargoOrigem: 'Guarda Municipal de Imperatriz',
    ano: 2019,
    numeroOriginal: 21,
    disciplinaId: 'especifica-gmi',
    disciplinaNome: 'Legislação Específica e Segurança Pública',
    topicoId: 'lei-13022',
    topicoNome: 'Estatuto Geral das Guardas Municipais (Lei Federal nº 13.022/2014)',
    enunciado:
      'De acordo com o Estatuto Geral das Guardas Municipais (Lei Federal nº 13.022/2014), são princípios mínimos de atuação das guardas municipais, EXCETO:',
    alternativas: [
      { letra: 'A', texto: 'Preservação da vida, redução do sofrimento e diminuição das perdas.' },
      { letra: 'B', texto: 'Uso progressivo da força.' },
      { letra: 'C', texto: 'Compromisso com a evolução social da comunidade.' },
      {
        letra: 'D',
        texto:
          'Subordinação hierárquica e disciplinar direta ao comando regional das Forças Armadas.',
      },
    ],
    gabaritoOficial: 'D',
    gabaritoPreliminar: 'D',
    gabaritoDefinitivo: 'D',
    historicoAlteracao: 'Registro legado sem verificação: Gabarito mantido no resultado definitivo sem alterações.',
    foiAnulada: false,
    explicacao:
      'A opção que NÃO constitui princípio mínimo é a letra D.\n\nFundamentação legal:\nO Artigo 3º da Lei Federal nº 13.022/2014 estabelece expressamente:\n"Art. 3º São princípios mínimos de atuação das guardas municipais:\nI - proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas;\nII - preservação da vida, redução do sofrimento e diminuição das perdas;\nIII - patrulhamento preventivo;\nIV - compromisso com a evolução social da comunidade; e\nV - uso progressivo da força."\n\nAdemais, as guardas municipais são subordinadas ao Chefe do Poder Executivo Municipal (Prefeito), conforme o art. 144, § 8º da CF/88 e art. 6º da Lei 13.022/14, não possuindo vínculo com as Forças Armadas.',
    justificativaAlternativas: {
      A: 'INCORRETA quanto ao comando (pois é princípio verdadeiro do art. 3º, II).',
      B: 'INCORRETA quanto ao comando (pois é princípio verdadeiro do art. 3º, V).',
      C: 'INCORRETA quanto ao comando (pois é princípio verdadeiro do art. 3º, IV).',
      D: 'CORRETA (Gabarito da questão). As Guardas Municipais não possuem subordinação às Forças Armadas nem natureza militar; são instituições civis subordinadas ao Prefeito.',
    },
    conceitoChave: 'Princípios mínimos do Art. 3º da Lei 13.022/2014 e subordinação estritamente municipal.',
    padraoCobranca: 'Cobrança literal de incisos da Lei Federal 13.022/2014 no modelo de exceção ("EXCETO").',
    padraoErroExplorado: 'Tentar induzir o candidato a confundir a disciplina da guarda municipal com o militarismo das Forças Armadas.',
    armadilhaIdentificada: 'A Lei 13.022/14 veda expressamente a adoção de denominação e estrutura idêntica à das forças militares.',
    estrategiaResolucao: 'Memorize os 5 princípios do Art. 3º: Direitos Humanos, Preservação da Vida, Patrulhamento Preventivo, Evolução Social e Uso Progressivo da Força.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    fonteNome: 'Referência de treino · FSADU Imperatriz 2019 - Guarda Municipal',
  },

  // 4. FSADU - Agente de Trânsito Imperatriz - Penalidade vs Medida Administrativa
  {
    id: 'fsadu-transito-ctb-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU - Fundação Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz - MA (SETRAN)',
    cargoOrigem: 'Agente de Trânsito',
    ano: 2019,
    numeroOriginal: 26,
    disciplinaId: 'ctb-especifica',
    disciplinaNome: 'Legislação de Trânsito (Código de Trânsito Brasileiro - CTB)',
    topicoId: 'penalidades-medidas',
    topicoNome: 'Penalidades vs Medidas Administrativas',
    enunciado:
      'Durante fiscalização de trânsito em via urbana de Imperatriz, o Agente de Trânsito constata que um condutor trafega sem utilizar o cinto de segurança (infração grave, art. 167 do CTB). De acordo com o Código de Trânsito Brasileiro, assinale a opção que indica a MEDIDA ADMINISTRATIVA a ser adotada no local:',
    alternativas: [
      { letra: 'A', texto: 'Aplicação imediata de penalidade de multa pelo agente autuador.' },
      { letra: 'B', texto: 'Retenção do veículo até a colocação do cinto pelo infrator.' },
      { letra: 'C', texto: 'Remoção do veículo para o depósito público municipal.' },
      { letra: 'D', texto: 'Apreensão do documento de habilitação do motorista.' },
    ],
    gabaritoOficial: 'B',
    gabaritoPreliminar: 'B',
    gabaritoDefinitivo: 'B',
    historicoAlteracao: 'Registro legado sem verificação: Gabarito oficial ratificado sem retificações.',
    foiAnulada: false,
    explicacao:
      'A opção correta é a letra B.\n\nFundamentação legal:\nArt. 167 do CTB: "Deixar o condutor ou passageiro de usar o cinto de segurança, conforme previsto no art. 65:\nInfração - grave;\nPenalidade - multa;\nMedida administrativa - retenção do veículo até colocação do cinto pelo infrator."\n\nDistinção dogmática fundamental:\n- Penalidade de multa: aplicada pela autoridade de trânsito (Diretor da SETRAN), após o devido processo administrativo com notificação da autuação e prazo de defesa, e não no ato da blitz pelo agente de campo (invalida a A).\n- Retenção: o veículo fica parado no local até sanar a irregularidade (colocar o cinto). Sanada, é liberado. Não cabe remoção para depósito (invalida a C).\n- A penalidade de apreensão do veículo foi revogada da legislação de trânsito (Lei 13.281/16).',
    justificativaAlternativas: {
      A: 'INCORRETA. O agente de trânsito lavra o Auto de Infração de Trânsito (AIT); quem aplica a penalidade de multa é a autoridade de trânsito após o contraditório.',
      B: 'CORRETA. A medida administrativa expressa no art. 167 é a retenção do veículo até a colocação do cinto pelo infrator.',
      C: 'INCORRETA. Remoção só ocorre quando a irregularidade não puder ser sanada no local ou quando o veículo oferecer risco/obstrução à via (ex: estacionamento proibido).',
      D: 'INCORRETA. O CTB prevê recolhimento do documento em hipóteses específicas (ex: embriaguez, suspensão), o que não é o caso do não uso de cinto.',
    },
    conceitoChave: 'Diferença entre Medida Administrativa no ato da abordagem e Penalidade posterior, e previsão expressa do Art. 167 CTB.',
    padraoCobranca: 'Cobrança do desfecho administrativo operacional de infração comum.',
    padraoErroExplorado: 'Confundir aplicação da multa (que é penalidade do dirigente) com a lavratura da autuação e retenção temporária do carro.',
    armadilhaIdentificada: 'Dizer que o agente "aplica a multa" no momento da blitz. O agente aplica MEDIDAS ADMINISTRATIVAS e autua.',
    estrategiaResolucao: 'Lembre-se: O agente retém o veículo para que o infrator coloque o cinto. Colocou, seguiu viagem. Nenhuma taxa de guincho é devida.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    fonteNome: 'Referência de treino · FSADU Imperatriz 2019 - Cargo Agente de Trânsito',
  },

  // 5. FSADU - Guarda Municipal / Agente de Trânsito Imperatriz - Estatuto Municipal Lei 1.593/2015
  {
    id: 'fsadu-itz-legislacao-01',
    tipo: 'ADAPTADA',
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU - Fundação Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz - MA',
    cargoOrigem: 'Guarda Municipal / Agente de Trânsito',
    ano: 2019,
    numeroOriginal: 35,
    disciplinaId: 'especifica-gmi',
    disciplinaNome: 'Legislação Específica e Segurança Pública',
    topicoId: 'lei-municipal-844',
    topicoNome: 'Estatuto dos Servidores de Imperatriz (Lei Municipal nº 1.593/2015)',
    enunciado:
      'Segundo o Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015) em consonância com a Constituição Federal, a estabilidade no serviço público municipal é adquirida pelo servidor nomeado para cargo de provimento efetivo em virtude de concurso público após o cumprimento do seguinte prazo de efetivo exercício:',
    alternativas: [
      { letra: 'A', texto: '2 (dois) anos de efetivo exercício.' },
      { letra: 'B', texto: '3 (três) anos de efetivo exercício e aprovação em avaliação especial de desempenho.' },
      { letra: 'C', texto: '5 (cinco) anos ininterruptos de atividade.' },
      { letra: 'D', texto: '1 (um) ano após o término do estágio probatório.' },
    ],
    gabaritoOficial: 'B',
    gabaritoPreliminar: 'B',
    gabaritoDefinitivo: 'B',
    historicoAlteracao: 'Registro legado sem verificação: Gabarito ratificado em consonância com o Art. 41 da Constituição Federal (redação da EC 19/1998).',
    foiAnulada: false,
    explicacao:
      'A opção correta é a letra B.\n\nFundamentação:\nConforme o art. 41 da Constituição Federal (reproduzido pelos estatutos municipais atualizados, incluindo a Lei Municipal nº 1.593/2015 de Imperatriz), são estáveis após 3 (três) anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público, sendo obrigatória a avaliação especial de desempenho por comissão instituída para essa finalidade.',
    justificativaAlternativas: {
      A: 'INCORRETA. O prazo de 2 anos foi alterado nacionalmente pela EC 19/1998 para 3 anos.',
      B: 'CORRETA. 3 anos de efetivo exercício cumulado com aprovação em avaliação especial de desempenho.',
      C: 'INCORRETA. Prazo de 5 anos inexiste para estabilidade inicial de servidor estatutário concursado.',
      D: 'INCORRETA. Invenção da banca sem base normativa.',
    },
    conceitoChave: 'Estabilidade do servidor estatutário: 3 anos de efetivo exercício e avaliação especial de desempenho (Art. 41 CF/88 e Lei Municipal nº 1.593/2015).',
    padraoCobranca: 'Aplicação da regra constitucional de eficácia plena sobre o regime estatutário municipal.',
    padraoErroExplorado: 'Fazer o candidato marcar "2 anos" por confundir com redações antigas anteriores à EC 19/98.',
    armadilhaIdentificada: 'Textos desatualizados anteriores à EC 19/98. A banca cobra a regra constitucional vigente dos 3 anos.',
    estrategiaResolucao: 'Para qualquer concurso público no Brasil: estabilidade exige sempre 3 anos de efetivo exercício + avaliação de desempenho.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'ADAPTADA_LEGISLACAO_VIGENTE',
    notaAdaptacao: 'Referência atualizada para o Estatuto vigente de Imperatriz (Lei Municipal nº 1.593/2015) e Art. 41 da CF/88.',
    fonteOficialUrl: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    fonteNome: 'Referência de treino · FSADU Imperatriz 2019 - Prova Geral',
  },

  // 6. FSADU - História e Geografia de Imperatriz
  {
    id: 'fsadu-geohistoria-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU - Fundação Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz - MA',
    cargoOrigem: 'Guarda Municipal / Agente de Trânsito',
    ano: 2019,
    numeroOriginal: 16,
    disciplinaId: 'geohistoria-imperatriz',
    disciplinaNome: 'História e Geografia de Imperatriz e do Maranhão',
    topicoId: 'imperatriz-formacao',
    topicoNome: 'Formação Histórica, Economia e Geografia de Imperatriz',
    enunciado:
      'A fundação de Imperatriz remonta a meados do século XIX, tendo como marco histórico a expedição liderada por uma figura religiosa e desbravadora que aportou às margens do Rio Tocantins em 16 de julho de 1852. O fundador histórico do município de Imperatriz foi:',
    alternativas: [
      { letra: 'A', texto: 'Frei Manoel Procópio do Coração de Maria.' },
      { letra: 'B', texto: 'Bernardo Sayão Carvalho Araújo.' },
      { letra: 'C', texto: 'Governador Benedito Leite.' },
      { letra: 'D', texto: 'Manoel Beckman.' },
    ],
    gabaritoOficial: 'A',
    gabaritoPreliminar: 'A',
    gabaritoDefinitivo: 'A',
    historicoAlteracao: 'Registro legado sem verificação: Gabarito oficial mantido.',
    foiAnulada: false,
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação histórica:\nO povoamento de Imperatriz teve início oficial em 16 de julho de 1852 com a expedição colonizadora chefiada por Frei Manoel Procópio do Coração de Maria, capelão da expedição enviada pelo presidente da província do Maranhão. O núcleo inicial denominou-se Colônia Militar de Santa Teresa do Tocantins, posteriormente elevada a vila e depois à cidade de Imperatriz, em homenagem à Imperatriz Teresa Cristina Maria de Bourbon, esposa de Dom Pedro II.',
    justificativaAlternativas: {
      A: 'CORRETA. Frei Manoel Procópio do Coração de Maria é reconhecido oficialmente pela historiografia maranhense como o fundador de Imperatriz.',
      B: 'INCORRETA. Bernardo Sayão foi o engenheiro pioneiro responsável pela abertura da rodovia Belém-Brasília (BR-010) no final dos anos 1950.',
      C: 'INCORRETA. Benedito Leite foi governador e senador do Maranhão no período republicano.',
      D: 'INCORRETA. Manoel Beckman foi o líder da Revolta de Beckman ocorrida em São Luís em 1684 no período colonial.',
    },
    conceitoChave: 'Fundador histórico de Imperatriz (Frei Manoel Procópio) e data magna (16 de julho de 1852).',
    padraoCobranca: 'Conhecimento da história local de Imperatriz exigido pela FSADU em concursos da Prefeitura.',
    padraoErroExplorado: 'Confundir o fundador do século XIX (Frei Procópio) com o construtor da Belém-Brasília no século XX (Bernardo Sayão).',
    armadilhaIdentificada: 'Bernardo Sayão dá nome a uma das principais avenidas de Imperatriz, o que induz candidatos que não estudaram a história de 1852 ao erro.',
    estrategiaResolucao: 'Associe: 1852 + Rio Tocantins = Frei Manoel Procópio; Anos 1950 + BR-010 Belém-Brasília = Bernardo Sayão.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    fonteNome: 'Referência de treino · FSADU Imperatriz 2019 - História de Imperatriz',
  },

  // 7. QUESTÃO INÉDITA - Padrão CEBRASPE - Crase e Reescrita Frasal (Simulado PCMA)
  {
    id: 'inedita-crase-pcma-01',
    tipo: 'INEDITA',
    concursoAlvo: ['pcma-investigador'],
    formato: 'CERTO_ERRADO',
    banca: 'CEBRASPE / CESPE (Simulado no Padrão da Banca)',
    concursoOrigem: 'Simulado Preparatório Oficial Investigador PCMA',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2026,
    numeroOriginal: 1,
    disciplinaId: 'portugues',
    disciplinaNome: 'Língua Portuguesa',
    topicoId: 'crase',
    topicoNome: 'Emprego do Sinal Indicativo de Crase',
    textoBase:
      'Em razão das diligências no local do crime, a equipe policial deu pronto atendimento à ocorrência registrada pelo delegado de plantão e solicitou apoio à perícia técnica oficial.',
    enunciado:
      'Julgue o item a seguir a respeito do emprego dos sinais de pontuação e do sinal indicativo de crase no texto:\n\nA substituição do trecho "solicitou apoio à perícia técnica oficial" por "solicitou apoio a peritos criminais" preservaria a correção gramatical do texto, sendo facultativo o emprego do sinal indicativo de crase antes de "peritos criminais".',
    alternativas: [
      { letra: 'C', texto: 'CERTO' },
      { letra: 'E', texto: 'ERRADO' },
    ],
    gabaritoOficial: 'E',
    explicacao:
      'O item está ERRADO.\n\nJustificativa gramatical:\n1. A expressão "peritos criminais" é formada por substantivo masculino no plural ("peritos").\n2. Na língua portuguesa padrão, a crase é TERMINANTEMENTE PROIBIDA diante de substantivos masculinos (salvo na elipse de "à moda de", o que não ocorre na frase).\n3. Portanto, não é facultativo o uso da crase diante de "peritos criminais"; é ESTRITAMENTE PROIBIDO.\n4. Caso se inserisse acento grave ("à peritos criminais"), haveria erro crasso, tanto pela presença de palavra masculina quanto pelo fato de a preposição "a" estar no singular antes de termo plural.',
    justificativaAlternativas: {
      C: 'INCORRETA. Afirmar que a crase é facultativa antes de palavra masculina no plural viola as regras gramaticais básicas da norma culta.',
      E: 'CORRETA (gabarito de treino). O item erra ao categorizar o acento como facultativo; ele é expressamente vedado antes de substantivo masculino.',
    },
    conceitoChave: 'Proibição categórica da crase antes de palavras masculinas e antes de termos plurais com "a" singular.',
    padraoCobranca: 'Modelo CEBRASPE de Certo/Errado: assertiva propõe reescrita e falseia a classificação normativa da regra (chamando de facultativo o que é proibido).',
    padraoErroExplorado: 'Confundir caso facultativo ("Até a sua Maria") com caso vedado.',
    armadilhaIdentificada: 'A banca usa a palavra "facultativo" para fazer o candidato achar que tanto faz colocar ou tirar o acento em qualquer palavra.',
    estrategiaResolucao: 'Veja o termo seguinte à preposição: "peritos". É masculino? Sim. Então crase é PROIBIDA. Logo, classificar como facultativa torna o item ERRADO.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Elaboração Didática Inédita calibrada no padrão Cebraspe PCMA',
  },

  // 8. QUESTÃO INÉDITA - Padrão FSADU - CTB Sinalização e Fiscalização
  {
    id: 'inedita-ctb-fsadu-01',
    tipo: 'INEDITA',
    concursoAlvo: ['transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU (Simulado no Padrão da Banca)',
    concursoOrigem: 'Simulado Preparatório Agente de Trânsito SETRAN Imperatriz',
    cargoOrigem: 'Agente de Trânsito',
    ano: 2026,
    numeroOriginal: 2,
    disciplinaId: 'ctb-especifica',
    disciplinaNome: 'Legislação de Trânsito (Código de Trânsito Brasileiro - CTB)',
    topicoId: 'infracoes-crime-transito',
    topicoNome: 'Infrações em Espécie e Crimes de Trânsito',
    enunciado:
      'Em operação de fiscalização de alcoolemia ("Lei Seca") realizada na Avenida Bernardo Sayão, em Imperatriz, um motorista é abordado por Agentes de Trânsito e recusa-se categoricamente a realizar o teste do etilômetro (bafômetro) ou exame clínico. Com base no Artigo 165-A do Código de Trânsito Brasileiro (CTB), o condutor:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Não comete infração de trânsito em virtude do princípio constitucional da não autoincriminação, sendo liberado incontinenti com seu veículo.',
      },
      {
        letra: 'B',
        texto:
          'Comete infração gravíssima, sujeita a penalidade de multa multiplicada por 10 (dez vezes) e suspensão do direito de dirigir por 12 meses, além de recolhimento da habilitação e retenção do veículo.',
      },
      {
        letra: 'C',
        texto:
          'Comete crime de trânsito inafiançável com prisão em flagrante obrigatória conduzida imediatamente à delegacia de polícia.',
      },
      {
        letra: 'D',
        texto:
          'Comete infração leve, recebendo apenas advertência por escrito caso não possua registro de pontuação nos últimos doze meses.',
      },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A opção correta é a letra B.\n\nFundamentação legal:\nArtigo 165-A do CTB (introduzido pela Lei nº 13.281/2016 e julgado 100% constitucional pelo STF no Tema 1.079 de Repercussão Geral):\n"Recusar-se a ser submetido a teste, exame clínico, perícia ou outro procedimento que permita certificar influência de álcool ou outra substância psicoativa:\nInfração - gravíssima;\nPenalidade - multa (dez vezes) e suspensão do direito de dirigir por 12 (doze) meses;\nMedida administrativa - recolhimento do documento de habilitação e retenção do veículo..."\n\nA recusa em si constitui infração administrativa autônoma, sem necessidade de comprovação de embriaguez, não se confundindo com o crime do art. 306 (que exige alteração da capacidade psicomotora).',
    justificativaAlternativas: {
      A: 'INCORRETA. O STF pacificou que a sanção administrativa pela recusa é plenamente válida e não fere o princípio do nemo tenetur se detegere.',
      B: 'CORRETA. Reproduz as exatas consequências do Artigo 165-A do CTB: gravíssima x10, suspensão de 12 meses, recolhimento da CNH e retenção do veículo.',
      C: 'INCORRETA. A mera recusa ao bafômetro não é crime per se; é infração administrativa gravíssima. O crime (art. 306) exige prova da alteração psicomotora.',
      D: 'INCORRETA. Não é infração leve e jamais admite conversão em advertência.',
    },
    conceitoChave: 'Art. 165-A do CTB: infração gravíssima de mera recusa, fator multiplicador x10 e medidas administrativas correspondentes.',
    padraoCobranca: 'Estilo FSADU: cobrança rigorosa dos desdobramentos de infração de trânsito em vias de Imperatriz.',
    padraoErroExplorado: 'Confundir o aspecto penal (crime do art. 306) com a sanção administrativa da recusa (art. 165-A).',
    armadilhaIdentificada: 'A alegação de que a recusa não pode ser punida por direito ao silêncio. O STF já rejeitou essa tese na esfera administrativa.',
    estrategiaResolucao: 'Tanto a embriaguez comprovada (art. 165) quanto a recusa (art. 165-A) possuem as mesmas sanções administrativas: multa multiplicada por 10 e suspensão por 12 meses.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
    fonteNome: 'Elaboração Didática Inédita baseada no Art. 165-A do CTB e jurisprudência do STF',
  },

  // 10. FSADU - Guarda Municipal de Imperatriz - História de Imperatriz
  {
    id: 'fsadu-gmi-historia-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU / Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz / MA',
    cargoOrigem: 'Guarda Municipal de Imperatriz',
    ano: 2019,
    numeroOriginal: 16,
    disciplinaId: 'historia-imperatriz',
    disciplinaNome: 'História e Geografia de Imperatriz',
    topicoId: 'fundacao-imperatriz',
    topicoNome: 'Fundação e Origens de Imperatriz',
    enunciado:
      'A história da fundação de Imperatriz remonta a meados do século XIX, tendo como marco decisivo uma expedição fluvial militar e catequizadora que desceu o Rio Tocantins. A respeito das origens históricas do município de Imperatriz, assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A cidade foi fundada oficialmente em 16 de julho de 1852, tendo como líder religioso e capelão da expedição Frei Manoel Procópio do Coração de Maria, recebendo originariamente o nome de Povoação de Santa Teresa do Tocantins.',
      },
      {
        letra: 'B',
        texto:
          'A fundação decorreu da interiorização da estrada de ferro Carajás na década de 1980 por iniciativa de mineradoras multinacionais.',
      },
      {
        letra: 'C',
        texto:
          'O povoamento foi iniciado por bandeirantes paulistas que buscavam jazidas auríferas no leito do Rio Itapecuru no final do século XVII.',
      },
      {
        letra: 'D',
        texto:
          'Imperatriz nasceu como quartel-general das tropas legalistas durante a Revolta de Beckman, em homenagem à Imperatriz Leopoldina.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nImperatriz foi fundada oficialmente em 16 de julho de 1852 pela expedição militar e catequizadora liderada pelo capelão Frei Manoel Procópio do Coração de Maria, na margem direita do Rio Tocantins. A primeira denominação foi "Povoação de Santa Teresa do Tocantins", em honra à Imperatriz Teresa Cristina Maria de Bourbon, esposa do Imperador Dom Pedro II. A cidade foi posteriormente elevada à categoria de vila em 1882 e cidade em 1924.',
    justificativaAlternativas: {
      A: 'CORRETA. Data exata (16 de julho de 1852), fundador histórico (Frei Manoel Procópio) e denominação inicial (Santa Teresa do Tocantins).',
      B: 'INCORRETA. A ferrovia Carajás é do final do século XX e não fundou a cidade.',
      C: 'INCORRETA. O rio que banha a cidade é o Rio Tocantins, não o Itapecuru.',
      D: 'INCORRETA. A Revolta de Beckman ocorreu em São Luís (1684), sem relação com o povoamento de Imperatriz.',
    },
    conceitoChave: 'Fundação de Imperatriz em 16/07/1852 por Frei Manoel Procópio e a denominação Santa Teresa do Tocantins.',
    padraoCobranca: 'Estilo clássico da FSADU cobrando fatos, datas e personagens da história regional de Imperatriz.',
    padraoErroExplorado: 'Confundir os rios maranhenses e anacronismos temporais com ferrovias modernas.',
    armadilhaIdentificada: 'Afirmar que a homenagem da cidade foi à Imperatriz Leopoldina (primeira esposa de D. Pedro I) em vez de Teresa Cristina (esposa de D. Pedro II).',
    estrategiaResolucao: 'Lembre-se: Frei Manoel Procópio + Rio Tocantins + 16 de julho de 1852.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.fsadu.org.br',
    fonteNome: 'Referência de treino · FSADU - Guarda Municipal de Imperatriz (Edital 001/2019)',
  },

  // 11. FSADU - Guarda Municipal de Imperatriz - Raciocínio Lógico Matemático
  {
    id: 'fsadu-rlm-negacao-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU / Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz / MA',
    cargoOrigem: 'Agente de Trânsito / Guarda Municipal',
    ano: 2019,
    numeroOriginal: 12,
    disciplinaId: 'raciocinio-logico',
    disciplinaNome: 'Raciocínio Lógico Matemático',
    topicoId: 'negacao-equivalencia-de-morgan',
    topicoNome: 'Negação de Proposições Compostas e Equivalências Lógicas',
    enunciado:
      'Considere a seguinte proposição composta condicional verdadeira no âmbito das normas de conduta da corporação: "Se o guarda municipal cumpre a escala de plantão, então a segurança no terminal rodoviário de Imperatriz é reforçada." Assinale a alternativa que apresenta a negação lógica correta dessa proposição:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Se o guarda municipal não cumpre a escala de plantão, então a segurança no terminal rodoviário de Imperatriz não é reforçada.',
      },
      {
        letra: 'B',
        texto:
          'O guarda municipal cumpre a escala de plantão e a segurança no terminal rodoviário de Imperatriz não é reforçada.',
      },
      {
        letra: 'C',
        texto:
          'O guarda municipal não cumpre a escala de plantão ou a segurança no terminal rodoviário de Imperatriz é reforçada.',
      },
      {
        letra: 'D',
        texto:
          'Se a segurança no terminal rodoviário de Imperatriz não é reforçada, então o guarda municipal não cumpriu a escala de plantão.',
      },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A opção correta é a letra B.\n\nA proposição apresentada tem a estrutura de uma condicional: P -> Q, onde:\nP = "o guarda municipal cumpre a escala de plantão"\nQ = "a segurança no terminal rodoviário de Imperatriz é reforçada"\n\nA regra lógica para negar uma condicional (regra do MANÉ) estabelece:\n~(P -> Q) <-> P ^ ~Q\n(Mantém a primeira E Nega a segunda).\n\nAplicação:\n- Mantém P: "O guarda municipal cumpre a escala de plantão"\n- Conectivo: "e"\n- Nega Q: "a segurança no terminal rodoviário de Imperatriz NÃO é reforçada".\n\nResultado: "O guarda municipal cumpre a escala de plantão e a segurança no terminal rodoviário de Imperatriz não é reforçada."',
    justificativaAlternativas: {
      A: 'INCORRETA. Negar uma condicional nunca gera outra condicional. A opção A apenas negou os antecedentes e consequentes (falácia da negação do antecedente).',
      B: 'CORRETA. Aplicação perfeita da regra do MANÉ: P ^ ~Q.',
      C: 'INCORRETA. Esta é uma forma equivalente (~P v Q), não a sua negação.',
      D: 'INCORRETA. Esta é a equivalência contrapositiva (~Q -> ~P), que preserva o mesmo valor lógico, não negando a sentença.',
    },
    conceitoChave: 'Negação da condicional: ~(P -> Q) = P ^ ~Q (Regra do MANÉ: Mantém a primeira E nega a segunda).',
    padraoCobranca: 'Cobrança tradicional de lógica sentencial da banca FSADU em concursos municipais.',
    padraoErroExplorado: 'O candidato desavisado tenta negar a condicional colocando "Se... não... então não...".',
    armadilhaIdentificada: 'Confundir negação lógica com equivalência contrapositiva.',
    estrategiaResolucao: 'Para negar o "Se... então", tire o "Se" da frase, coloque o "E" no meio, e negue apenas a segunda parte.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.fsadu.org.br',
    fonteNome: 'Referência de treino · FSADU - Concurso Público de Imperatriz',
  },

  // 12. FSADU - Legislação Municipal de Imperatriz (Lei Municipal nº 1.593/2015)
  {
    id: 'fsadu-gmi-estatuto-848-01',
    tipo: 'ADAPTADA',
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU / Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz / MA',
    cargoOrigem: 'Guarda Municipal / Agente de Trânsito',
    ano: 2019,
    numeroOriginal: 24,
    disciplinaId: 'legislacao-imperatriz',
    disciplinaNome: 'Legislação Municipal de Imperatriz',
    topicoId: 'estatuto-imperatriz-prazos',
    topicoNome: 'Estatuto dos Servidores de Imperatriz (Lei Municipal nº 1.593/2015)',
    enunciado:
      'De acordo com o Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015), após tomar posse formal no cargo público de provimento efetivo, o servidor tem o prazo improrrogável de quantos dias para entrar em efetivo exercício, sob pena de exoneração de ofício?',
    alternativas: [
      { letra: 'A', texto: '15 (quinze) dias.' },
      { letra: 'B', texto: '30 (trinta) dias.' },
      { letra: 'C', texto: '45 (quarenta e cinco) dias.' },
      { letra: 'D', texto: '60 (sessenta) dias.' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (15 dias).\n\nConforme o Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015):\n- Para a POSSE: 30 dias contados da publicação do ato de nomeação;\n- Para o EXERCÍCIO: 15 DIAS contados da data da posse.\n\nSe o servidor empossado não entrar em exercício dentro desse prazo legal de 15 dias, será exonerado de ofício pela autoridade municipal competente.',
    justificativaAlternativas: {
      A: 'CORRETA. O Estatuto de Imperatriz fixa estritamente 15 dias para o início do exercício funcional.',
      B: 'INCORRETA. 30 dias é o prazo da Lei Estadual 6.107/94 (Maranhão). No Município de Imperatriz, o prazo de exercício é de 15 dias.',
      C: 'INCORRETA. Prazo inexistente no estatuto de Imperatriz.',
      D: 'INCORRETA. Prazo de 60 dias não se aplica ao exercício inicial.',
    },
    conceitoChave: 'Estatuto de Imperatriz (Lei nº 1.593/2015): Exercício ocorre em 15 dias contados da posse.',
    padraoCobranca: 'Literalidade de prazos do regime jurídico municipal de Imperatriz.',
    padraoErroExplorado: 'Confundir os 15 dias de Imperatriz com os 30 dias previstos no Estatuto Estadual do Maranhão.',
    armadilhaIdentificada: 'A aplicação automática do prazo estadual de 30 dias.',
    estrategiaResolucao: 'Em Imperatriz: Posse em 30 dias; Exercício em 15 dias.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'ADAPTADA_LEGISLACAO_VIGENTE',
    notaAdaptacao: 'Referência legal corrigida para a Lei Municipal nº 1.593/2015 (Estatuto do Servidor Público Municipal Efetivo de Imperatriz).',
    fonteOficialUrl: 'https://www.imperatriz.ma.gov.br',
    fonteNome: 'Lei Municipal nº 1.593/2015 da Prefeitura de Imperatriz/MA',
  },

  // 13. CEBRASPE - PCMA - Direito Constitucional (Art. 144)
  {
    id: 'cebraspe-pcma-const-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2017,
    numeroOriginal: 21,
    disciplinaId: 'constitucional',
    disciplinaNome: 'Direito Constitucional',
    topicoId: 'art-144-seguranca-publica',
    topicoNome: 'Artigo 144 da CF/88: Sistema Constitucional de Segurança Pública',
    enunciado:
      'A respeito da disciplina constitucional da segurança pública no Brasil (Artigo 144 da Constituição Federal de 1988) e das atribuições conferidas aos órgãos estaduais e municipais, assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares.',
      },
      {
        letra: 'B',
        texto:
          'Os municípios são proibidos de instituir guardas municipais com porte de arma de fogo ou com competências para atuação na fiscalização viária de trânsito.',
      },
      {
        letra: 'C',
        texto:
          'A polícia penal federal, distrital e estaduais não integra o rol formal dos órgãos de segurança pública previstos na Constituição Federal.',
      },
      {
        letra: 'D',
        texto:
          'A polícia militar acumula com exclusividade a apuração das infrações penais comuns praticadas por civis e a execução da segurança das prisões estaduais.',
      },
      {
        letra: 'E',
        texto:
          'A segurança pública é dever privativo da União, não cabendo aos Estados ou Municípios qualquer responsabilidade subsidiária.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação constitucional direta:\nArt. 144, § 4º da CF/88:\n"Às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares."',
    justificativaAlternativas: {
      A: 'CORRETA. Transcrição literal do Artigo 144, § 4º da Constituição da República.',
      B: 'INCORRETA. O § 8º autoriza guardas municipais, e o STF pacificou tanto o porte de arma (ADC 38, ADIs 5.948 e 5.538) quanto o poder de trânsito (Tema 472 — RE 658.570).',
      C: 'INCORRETA. A Polícia Penal foi incorporada expressamente ao rol do Artigo 144 (inciso VI) pela Emenda Constitucional nº 104/2019.',
      D: 'INCORRETA. À PM cabe a polícia ostensiva e preservação da ordem pública; a apuração penal comum pertence à Polícia Civil.',
      E: 'INCORRETA. O caput do art. 144 estabelece que a segurança pública é dever do Estado, direito e responsabilidade de TODOS.',
    },
    conceitoChave: 'Art. 144, § 4º da CF/88: Atribuições constitucionais da Polícia Civil como polícia judiciária.',
    padraoCobranca: 'Cebraspe: literalidade combinada com atualizações constitucionais recentes (EC 104).',
    padraoErroExplorado: 'Confundir competências entre Polícia Civil e Militar ou desconhecer a inserção da Polícia Penal.',
    armadilhaIdentificada: 'Esquecer a ressalva das infrações militares e da competência da União.',
    estrategiaResolucao: 'A Polícia Civil investiga (polícia judiciária repressiva) e a Polícia Militar patrulha ostensivamente (preventiva).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Maranhão',
  },

  // 14. FSADU - Geografia e Hidrografia de Imperatriz
  {
    id: 'fsadu-gmi-geografia-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU / Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz / MA',
    cargoOrigem: 'Guarda Municipal de Imperatriz',
    ano: 2019,
    numeroOriginal: 18,
    disciplinaId: 'geohistoria-imperatriz',
    disciplinaNome: 'História e Geografia de Imperatriz e do Maranhão',
    topicoId: 'geografia-imperatriz-tocantins',
    topicoNome: 'Geografia, Bacia do Rio Tocantins e Economia Regional',
    enunciado:
      'Imperatriz, segundo maior polo econômico e demográfico do Estado do Maranhão, situa-se em uma posição geográfica estratégica no sudoeste maranhense. A respeito da hidrografia, relevo e das conexões de transporte que estruturam o município de Imperatriz, assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'O município é banhado pelo Rio Tocantins em sua margem direita, integrando a Bacia Hidrográfica Araguaia-Tocantins, tendo sido decisivamente integrado à malha rodoviária nacional com a construção da BR-010 (Rodovia Belém-Brasília).',
      },
      {
        letra: 'B',
        texto:
          'A cidade está localizada nas margens do Rio Parnaíba, fazendo divisa fluvial direta com o Estado do Piauí.',
      },
      {
        letra: 'C',
        texto:
          'O relevo predominante de Imperatriz é composto por depressões montanhosas litorâneas com clima semiárido equatorial e vegetação exclusiva de caatinga hiperxerófila.',
      },
      {
        letra: 'D',
        texto:
          'A principal via de escoamento industrial de grãos e celulose da Região Tocantina é a hidrovia do Rio Munim, que deságua no Delta das Américas.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação geográfica:\n1. Hidrografia: Imperatriz localiza-se na margem direita do Rio Tocantins, integrando a Região Hidrográfica do Tocantins-Araguaia e servindo de divisa natural com o Estado do Tocantins (município vizinho de São Miguel do Tocantins/Praia Norte).\n2. Rodovia e Integração: O rompimento do isolamento fluvial e o grande ciclo de crescimento demográfico e econômico ocorreram a partir do final da década de 1950 com a abertura da Rodovia Belém-Brasília (BR-010), pioneiramente desbravada por Bernardo Sayão.\n3. Bioma: Área de transição ecológica (ecótono) entre o Cerrado e a Floresta Amazônica.',
    justificativaAlternativas: {
      A: 'CORRETA. Rio Tocantins na margem direita e conexão vital com a BR-010 Belém-Brasília.',
      B: 'INCORRETA. O Rio Parnaíba fica na divisa leste do Maranhão com o Piauí. Imperatriz está no oeste maranhense banhada pelo Rio Tocantins.',
      C: 'INCORRETA. Imperatriz não possui litoral nem clima semiárido; o clima é tropical semiúmido com transição Cerrado/Amazônia.',
      D: 'INCORRETA. O Rio Munim banha a porção norte/leste próxima aos Lençóis Maranhenses; o escoamento tocantino dá-se por rodovias e pela Estrada de Ferro Carajás rumo ao Porto do Itaqui.',
    },
    conceitoChave: 'Rio Tocantins, Bacia Tocantins-Araguaia e eixo rodoviário da BR-010 Bernardo Sayão.',
    padraoCobranca: 'FSADU: localização espacial, hidrografia e eixos de transporte de Imperatriz.',
    padraoErroExplorado: 'Confundir o Rio Tocantins (oeste) com o Rio Parnaíba (leste) ou Rio Itapecuru (centro).',
    armadilhaIdentificada: 'Atribuir a fundação ou escoamento a rios distantes da mesorregião oeste.',
    estrategiaResolucao: 'Lembre-se: Imperatriz = Rio Tocantins + BR-010 Belém-Brasília.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.fsadu.org.br',
    fonteNome: 'Referência de treino · FSADU - Guarda Municipal de Imperatriz',
  },

  // 15. CEBRASPE - PCMA - História do Maranhão (A Balaiada)
  {
    id: 'cebraspe-pcma-balaiada-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 19,
    disciplinaId: 'historia-maranhao',
    disciplinaNome: 'História e Realidade do Maranhão',
    topicoId: 'balaiada-maranhao',
    topicoNome: 'A Balaiada (1838–1841) no Maranhão',
    enunciado:
      'A Balaiada (1838-1841) foi a mais importante insurreição popular ocorrida no Maranhão durante o Período Regencial brasileiro. A respeito das motivações, dos protagonistas e do desfecho desse conflito histórico, assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A revolta reuniu camadas populares oprimidas, como sertanejos, vaqueiros e negros escravizados sob as lideranças de Manuel dos Anjos Ferreira ("o Balaio"), Raimundo Gomes ("o Cara Preta") e Cosme Bento das Chagas, tendo sido reprimida militarmente pelas forças governamentais lideradas pelo então Coronel Luís Alves de Lima e Silva (posterior Duque de Caxias).',
      },
      {
        letra: 'B',
        texto:
          'Tratou-se de uma rebelião promovida com exclusividade pelos grandes senhores de engenho e fazendeiros de algodão da Baixada Maranhense para proclamar a independência da República do Grão-Pará.',
      },
      {
        letra: 'C',
        texto:
          'O movimento foi pacificado de forma imediata e sem conflitos armados pelo imperador Dom Pedro I, que assinou um tratado de anistia ampla na cidade de Caxias.',
      },
      {
        letra: 'D',
        texto:
          'A Balaiada extinguiu o regime escravocrata no Maranhão cinco décadas antes da Lei Áurea, instaurando um governo republicano quilombola permanente em São Luís.',
      },
      {
        letra: 'E',
        texto:
          'O levante militar foi financiado pela coroa holandesa que planejava retomar o domínio colonial sobre a foz do Rio Anil.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação histórica:\nA Balaiada (1838–1841) eclodiu no Maranhão em meio às disputas entre liberais (bem-te-vis) e conservadores (cabanos), mas ganhou dimensão de revolta social profunda das classes subalternas:\n- Raimundo Gomes ("o Cara Preta"): vaqueiro que deu o estopim ao invadir a cadeia da Vila da Manga.\n- Manuel dos Anjos Ferreira ("o Balaio"): artesão que se insurgiu após violência policial contra suas filhas.\n- Cosme Bento das Chagas: ex-escravizado e líder de mais de 3.000 quilombolas organizados em quilombos.\nA regência imperial nomeou Luís Alves de Lima e Silva como presidente da província e comandante das armas. A vitória militar do império rendeu-lhe o título de Barão de Caxias (cidade maranhense pacificada).',
    justificativaAlternativas: {
      A: 'CORRETA. Cita os três líderes emblemáticos (Balaio, Raimundo Gomes e Cosme Bento) e o comandante repressor Luís Alves de Lima e Silva.',
      B: 'INCORRETA. Foi uma insurreição essencialmente popular e sertaneja, e não das elites agrárias.',
      C: 'INCORRETA. Ocorreu durante o Período Regencial (D. Pedro I já havia abdicado e retornado a Portugal), e houve violenta repressão armada.',
      D: 'INCORRETA. A revolta foi derrotada pelas tropas imperiais e a escravidão foi mantida.',
      E: 'INCORRETA. O domínio holandês em São Luís ocorreu no século XVII (1641-1644), dois séculos antes.',
    },
    conceitoChave: 'Lideranças da Balaiada (Manuel dos Anjos, Raimundo Gomes, Cosme Bento) e papel do Duque de Caxias.',
    padraoCobranca: 'Cebraspe: contextualização sociopolítica das revoltas regenciais maranhenses.',
    padraoErroExplorado: 'Confundir Balaiada (popular regencial) com Revolta de Beckman (colonial mercantilista de 1684).',
    armadilhaIdentificada: 'Tentar associar D. Pedro I ao desfecho da Balaiada.',
    estrategiaResolucao: 'Balaiada = 1838 a 1841 + Balaio, Raimundo Gomes, Negro Cosme + Barão de Caxias.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Estado do Maranhão',
  },

  // 16. FSADU - RLM: Conceito de Proposição Lógica
  {
    id: 'fsadu-rlm-proposicoes-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU / Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz / MA',
    cargoOrigem: 'Agente de Trânsito / Guarda Municipal',
    ano: 2019,
    numeroOriginal: 11,
    disciplinaId: 'raciocinio-logico',
    disciplinaNome: 'Raciocínio Lógico Matemático',
    topicoId: 'conectivos-tabelas-verdade',
    topicoNome: 'Proposições e Tabela-Verdade dos Conectivos Lógicos',
    enunciado:
      'Na lógica sentencial clássica, proposição é toda sentença declarativa que exprime um juízo completo e pode ser classificada unicamente como verdadeira (V) ou falsa (F). Entre as alternativas a seguir, assinale a única que representa uma PROPOSIÇÃO LÓGICA:',
    alternativas: [
      {
        letra: 'A',
        texto: 'A frota operacional da Guarda Municipal de Imperatriz possui viaturas blindadas.',
      },
      {
        letra: 'B',
        texto: 'Apresente imediatamente a Carteira Nacional de Habilitação!',
      },
      {
        letra: 'C',
        texto: 'Quantos agentes de trânsito participaram da blitz na ponte Dom Afonso Felipe Gregory?',
      },
      {
        letra: 'D',
        texto: 'Que excelente atuação policial no centro da cidade!',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação lógica:\n- Uma proposição lógica deve ser uma oração declarativa com sujeito e predicado, que afirme ou negue algo, admitindo exclusivamente um dos dois valores verdade: Verdadeiro ou Falso (Princípios da Não-Contradição e do Terceiro Excluído).\n- Análise das alternativas:\n  * A: Sentença declarativa afirmativa ("A frota... possui viaturas blindadas"). É passível de verificação factual como V ou F -> É PROPOSIÇÃO LÓGICA.\n  * B: Frase imperativa (ordem). Não admite julgamento em V ou F -> NÃO é proposição.\n  * C: Frase interrogativa (pergunta). Não pode ser V nem F -> NÃO é proposição.\n  * D: Frase exclamativa. Exprime emoção, não tendo valor lógico -> NÃO é proposição.',
    justificativaAlternativas: {
      A: 'CORRETA. Trata-se de oração declarativa com valor de verdade atribuível (V ou F).',
      B: 'INCORRETA. Frase imperativa (comando operacional).',
      C: 'INCORRETA. Frase interrogativa.',
      D: 'INCORRETA. Frase exclamativa.',
    },
    conceitoChave: 'Definição de proposição: sentença declarativa (exclui perguntas, ordens, exclamações e sentenças abertas).',
    padraoCobranca: 'FSADU: identificação dos axiomas básicos de proposição lógica.',
    padraoErroExplorado: 'Confundir ordens funcionais ou exclamações com proposições com valor de verdade.',
    armadilhaIdentificada: 'A presença de vocabulário policial induz o candidato a achar que qualquer texto da área é proposição.',
    estrategiaResolucao: 'Elimine frases com exclamação (!), interrogação (?) ou verbos no imperativo (faça, apresente, cumpra).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.fsadu.org.br',
    fonteNome: 'Referência de treino · FSADU - Raciocínio Lógico Matemático',
  },

  // 17. CEBRASPE - PCMA - Art. 5º da CF/88: Inviolabilidade Domiciliar
  {
    id: 'cebraspe-pcma-const-02',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 22,
    disciplinaId: 'constitucional',
    disciplinaNome: 'Direito Constitucional',
    topicoId: 'art-5-garantias-fundamentais',
    topicoNome: 'Artigo 5º da CF/88: Inviolabilidades e Remédios Constitucionais',
    enunciado:
      'Em cumprimento a diligências investigatórias de repressão a organização criminosa armada, policiais civis obtêm mandado judicial de busca e apreensão domiciliar expedido pelo juiz da vara criminal competente. De acordo com o Artigo 5º, inciso XI, da Constituição Federal de 1988 e a jurisprudência do Supremo Tribunal Federal, o cumprimento da referida determinação judicial no domicílio do investigado:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Poderá ser efetuado durante o dia ou durante a noite, desde que com autorização expressa do delegado de polícia no mandado.',
      },
      {
        letra: 'B',
        texto:
          'Só pode ser executado durante o dia, sendo vedado o ingresso domiciliar forçado mediante mandado judicial durante o período noturno sem o consentimento do morador.',
      },
      {
        letra: 'C',
        texto:
          'Pode ser executado a qualquer hora do dia ou da noite, em face da supremacia do interesse público na persecução criminal.',
      },
      {
        letra: 'D',
        texto:
          'Depende de intimação prévia do investigado com 48 horas de antecedência para facultar sua presença.',
      },
      {
        letra: 'E',
        texto:
          'É dispensável caso a equipe policial suspeite de ocultação de armas de fogo, independentemente de justa causa prévia.',
      },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A opção correta é a letra B.\n\nFundamentação constitucional:\nArt. 5º, XI da CF/88:\n"A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial."\n\nRegra fundamental:\n- Com Mandado Judicial: APENAS DURANTE O DIA.\n- Sem consentimento e à noite: somente em Flagrante Delito, Desastre ou Prestação de Socorro.\nO mandado judicial não tem eficácia para arrombamento noturno, sob pena de crime de abuso de autoridade (Lei 13.869/19) e nulidade da prova obtida (art. 157 CPP).',
    justificativaAlternativas: {
      A: 'INCORRETA. O mandado judicial autoriza ingresso APENAS durante o dia; delegado não tem poder de autorizar busca noturna.',
      B: 'CORRETA. Transcrição e aplicação exata da cláusula constitucional: determinação judicial apenas durante o dia.',
      C: 'INCORRETA. Viola frontalmente a garantia fundamental da inviolabilidade domiciliar.',
      D: 'INCORRETA. A busca domiciliar é medida cautelar surpresa; intimação prévia frustraria a eficácia da prova.',
      E: 'INCORRETA. O STF pacificou no Tema 280 da Repercussão Geral a indispensabilidade de fundadas razões concretas prévias.',
    },
    conceitoChave: 'Mandado judicial de busca e apreensão só pode ser executado DURANTE O DIA (Art. 5º, XI CF).',
    padraoCobranca: 'Cebraspe: literalidade estrita combinada com limites da atuação policial de campo.',
    padraoErroExplorado: 'A ilusão de que uma ordem judicial permite ao policial arrombar a porta à meia-noite.',
    armadilhaIdentificada: 'Confundir hipótese de flagrante delito (dia/noite) com determinação judicial (só dia).',
    estrategiaResolucao: 'Lembre-se: Juiz mandou? Só DE DIA. Quer entrar à noite? Só com FLAGRANTE, DESASTRE ou SOCORRO.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Maranhão',
  },

  // 18. CEBRASPE - PCMA - Direito Penal: Excludentes de Ilicitude
  {
    id: 'cebraspe-pcma-penal-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 33,
    disciplinaId: 'dir-penal',
    disciplinaNome: 'Noções de Direito Penal',
    topicoId: 'teoria-do-crime-tripartite',
    topicoNome: 'Teoria Analítica do Crime: Fato Típico, Ilicitude e Culpabilidade',
    enunciado:
      'Um policial civil, devidamente identificado, durante perseguição a indivíduo que acabara de cometer roubo à mão armada, é atacado pelo assaltante com disparos de revólver. Para preservar sua própria vida e a de transeuntes, o agente efetua disparo de arma de fogo que atinge e neutraliza o agressor. De acordo com o Código Penal brasileiro e a teoria analítica do crime, a conduta praticada pelo policial:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Configura fato típico, porém lícito, em virtude da excludente de legítima defesa própria e de terceiros.',
      },
      {
        letra: 'B',
        texto:
          'Configura fato atípico, uma vez que a legítima defesa exclui a própria conduta e o nexo de causalidade penal.',
      },
      {
        letra: 'C',
        texto:
          'Configura crime consumado de lesão corporal ou homicídio, cabendo exclusivamente ao juiz conceder perdão judicial na sentença.',
      },
      {
        letra: 'D',
        texto:
          'Exclui a culpabilidade do agente em decorrência de inexigibilidade de conduta diversa.',
      },
      {
        letra: 'E',
        texto:
          'Subsume-se à excludente de estado de necessidade, pois a agressão partiu de ser humano consciente.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação dogmática penal:\n1. Teoria Tripartite do Crime: Crime = Fato Típico + Ilicitude (Antijuridicidade) + Culpabilidade.\n2. Subsunção:\n   - O disparo com ferimento/morte preenche os elementos do Fato Típico (conduta, resultado, nexo causal e tipicidade legal).\n   - Todavia, o agente repeliu agressão injusta, atual e iminente a direito próprio e alheio, com uso moderado dos meios necessários (Art. 25 do Código Penal - Legítima Defesa).\n   - A legítima defesa opera no 2º substrato do crime: EXCLUI A ILICITUDE (Art. 23, II do CP).\n   - Logo, o fato é típico, mas NÃO é ilícito, restando afastada a existência de crime.',
    justificativaAlternativas: {
      A: 'CORRETA. O fato continua típico (houve disparo e subsunção formal), mas a ilicitude é afastada pela legítima defesa.',
      B: 'INCORRETA. A legítima defesa exclui a ilicitude/antijuridicidade, jamais a tipicidade.',
      C: 'INCORRETA. Não há crime; ausente a ilicitude, não há crime nem condenação que dependa de perdão judicial.',
      D: 'INCORRETA. A culpabilidade avalia imputabilidade, consciência e exigibilidade; aqui a exclusão opera na ilicitude.',
      E: 'INCORRETA. Agressão humana injusta enseja legítima defesa (art. 25). Estado de necessidade decorre de perigo/conflito de bens (art. 24).',
    },
    conceitoChave: 'Legítima defesa (Art. 25 CP) afasta a ilicitude, mantendo o fato típico (Teoria Tripartite).',
    padraoCobranca: 'Cebraspe: relação dogmática entre fato típico e causas de justificação do Art. 23 CP.',
    padraoErroExplorado: 'Confundir excludente de ilicitude (legítima defesa) com atipicidade ou excludente de culpabilidade.',
    armadilhaIdentificada: 'Afirmar que a legítima defesa torna o fato "atípico". O fato é típico, porém lícito.',
    estrategiaResolucao: 'Lembre-se: Art. 23 exclui a ILICITUDE. O fato é TÍPICO, mas NÃO É CRIME porque é LÍCITO.',
    nivelDificuldade: 'Difícil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Maranhão',
  },

  // 19. CEBRASPE - PCMA - Direito Penal: Concussão vs Corrupção Passiva
  {
    id: 'cebraspe-pcma-penal-02',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 35,
    disciplinaId: 'dir-penal',
    disciplinaNome: 'Noções de Direito Penal',
    topicoId: 'crimes-contra-administracao-publica',
    topicoNome: 'Crimes Praticados por Funcionário Público contra a Administração',
    enunciado:
      'Um servidor público policial civil, no exercício de suas atribuições, durante a condução de procedimento apuratório, EXIGE diretamente de um comerciante a quantia de R$ 5.000,00 para não lavrar auto de infração e não apreender mercadorias regulares, afirmando que caso a quantia não seja paga o estabelecimento será interditado. Nessa situação hipotética, considerando as disposições do Código Penal, o servidor praticou o crime de:',
    alternativas: [
      { letra: 'A', texto: 'Concussão (Artigo 316 do Código Penal).' },
      { letra: 'B', texto: 'Corrupção Passiva (Artigo 317 do Código Penal).' },
      { letra: 'C', texto: 'Prevaricação (Artigo 319 do Código Penal).' },
      { letra: 'D', texto: 'Peculato mediante erro de outrem (Artigo 313 do Código Penal).' },
      { letra: 'E', texto: 'Condescendência Criminosa (Artigo 320 do Código Penal).' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (Concussão).\n\nFundamentação dos verbos nucleares do Código Penal:\n- Concussão (Art. 316 CP): "EXIGIR, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida". Pena: reclusão de 2 a 12 anos e multa (alterada pela Lei 13.964/19 - Pacote Anticrime).\n- Corrupção Passiva (Art. 317 CP): "SOLICITAR ou RECEBER, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou ACEITAR promessa de tal vantagem".\n- O núcleo "EXIGIR" denota imposição, intimidação e temor de dano estatal, caracterizando formal e consumadamente o crime de Concussão.',
    justificativaAlternativas: {
      A: 'CORRETA. O verbo "exigir" é elementar típica exclusiva da Concussão (Art. 316).',
      B: 'INCORRETA. Corrupção passiva tem como verbos "solicitar", "receber" ou "aceitar promessa", sem a nota de imposição coercitiva.',
      C: 'INCORRETA. Prevaricação consiste em retardar ou deixar de praticar ato de ofício para satisfazer interesse ou sentimento pessoal (sem exigir dinheiro).',
      D: 'INCORRETA. Peculato-estelionato exige apropriação de bem que entrou na posse por erro espontâneo de outrem.',
      E: 'INCORRETA. Condescendência criminosa é a leniência por indulgência com subordinado que cometeu infração funcional.',
    },
    conceitoChave: 'Verbo EXIGIR = Concussão (art. 316); Verbos SOLICITAR/RECEBER = Corrupção Passiva (art. 317).',
    padraoCobranca: 'Cebraspe: identificação do crime funcional pela elementar do verbo nuclear da conduta.',
    padraoErroExplorado: 'Confundir concussão com corrupção passiva quando há pedido pecuniário ilícito.',
    armadilhaIdentificada: 'O candidato lê "dinheiro indevido" e marca corrupção passiva automaticamente, sem atentar para o verbo EXIGIR.',
    estrategiaResolucao: 'Macete infalível: EXIGIU? É Concussão. PEDIU/SOLICITOU? É Corrupção Passiva. AMIGO/SENTIMENTO PESSOAL? É Prevaricação.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Maranhão',
  },

  // 20. CEBRASPE - PCMA - Processo Penal: Espécies de Flagrante Delito
  {
    id: 'cebraspe-pcma-procpenal-02',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 37,
    disciplinaId: 'dir-processual-penal',
    disciplinaNome: 'Noções de Direito Processual Penal',
    topicoId: 'prisoes-flagrante-cautelares',
    topicoNome: 'Espécies de Prisão: Flagrante, Preventiva e Temporária',
    enunciado:
      'Imediatamente após a prática de furto qualificado em uma agência bancária, os suspeitos empreendem fuga em veículo automotor. Acionada pela central, uma equipe de investigadores da Polícia Civil inicia perseguição ininterrupta pela rodovia, vindo a interceptar o automóvel e deter os ocupantes a 30 km do local do delito. De acordo com o Artigo 302 do Código de Processo Penal, a situação descrita caracteriza hipótese de flagrante:',
    alternativas: [
      { letra: 'A', texto: 'Impróprio ou quase-flagrante (Artigo 302, inciso III, do CPP).' },
      { letra: 'B', texto: 'Próprio ou perfeito (Artigo 302, incisos I ou II, do CPP).' },
      { letra: 'C', texto: 'Presumido ou ficto (Artigo 302, inciso IV, do CPP).' },
      { letra: 'D', texto: 'Preparado ou provocado pelo agente policial, ensejando crime impossível.' },
      { letra: 'E', texto: 'Forjado e ilícito, exigindo o relaxamento imediato da prisão.' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (Flagrante Impróprio ou Quase-flagrante).\n\nFundamentação legal do Artigo 302 do Código de Processo Penal:\n- Flagrante Próprio (incisos I e II): "está cometendo a infração penal" ou "acaba de cometê-la" (no local do fato, sem perseguição).\n- Flagrante Impróprio ou Quase-Flagrante (inciso III): "é perseguido, logo após, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração".\n- Flagrante Presumido ou Ficto (inciso IV): "é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele autor da infração" (não houve perseguição imediata, mas o agente foi localizado posteriormente com o produto do crime).\n\nComo na questão os agentes empreenderam perseguição ininterrupta logo após a fuga, a classificação exata é FLAGRANTE IMPRÓPRIO (inciso III).',
    justificativaAlternativas: {
      A: 'CORRETA. Perseguição encetada logo após configura flagrante impróprio (art. 302, III).',
      B: 'INCORRETA. Flagrante próprio ocorre no momento dos atos executórios ou imediatamente após sem perseguição.',
      C: 'INCORRETA. O flagrante ficto caracteriza-se pelo encontro posterior do suspeito com a res furtiva, sem perseguição contínua.',
      D: 'INCORRETA. Não houve induzimento ou provocação da autoridade policial; o crime foi praticado livremente pelos infratores.',
      E: 'INCORRETA. O flagrante é plenamente legítimo, hígido e regular.',
    },
    conceitoChave: 'Perseguição ininterrupta logo após = Flagrante Impróprio / Quase-flagrante (Art. 302, III CPP).',
    padraoCobranca: 'Cebraspe: distinção entre os 4 incisos do Art. 302 do CPP.',
    padraoErroExplorado: 'Confundir perseguição ("logo após" - impróprio) com encontro fortuito com objetos ("logo depois" - ficto).',
    armadilhaIdentificada: 'A distância física percorrida (30 km). A perseguição legítima não tem limite geográfico ou temporal pré-fixado, desde que ininterrupta.',
    estrategiaResolucao: 'Tem PERSEGUIÇÃO contínua? É Flagrante IMPRÓPRIO. Foi ENCONTRADO com a arma/dinheiro sem perseguição? É FICTO/PRESUMIDO.',
    nivelDificuldade: 'Difícil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Maranhão',
  },

  // 21. CEBRASPE - PCMA - Língua Portuguesa: Concordância com Verbo Haver e Partícula SE
  {
    id: 'cebraspe-pcma-concordancia-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 8,
    disciplinaId: 'portugues',
    disciplinaNome: 'Língua Portuguesa',
    topicoId: 'concordancia-verbal-nominal',
    topicoNome: 'Sintaxe de Concordância Verbal & Nominal',
    enunciado:
      'Considerando as normas gramaticais de concordância verbal prescritas pela norma-padrão da língua portuguesa, assinale a opção correta a respeito do emprego dos verbos em textos oficiais da corporação:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Na oração "Durante a operação integrada na região tocantina, haviam muitos indícios de fraudes documentais", o verbo "haver" está flexionado em plena conformidade com a sintaxe padrão.',
      },
      {
        letra: 'B',
        texto:
          'Na oração "Apurou-se, durante as diligências periciais, várias irregularidades no registro das armas apreendidas", a forma verbal "apurou-se" deveria estar flexionada no plural ("apuraram-se") para concordar com o sujeito paciente plural.',
      },
      {
        letra: 'C',
        texto:
          'O verbo "fazer", quando empregado para indicar tempo decorrido, flexiona-se obrigatoriamente no plural para concordar com o numeral cardinal ("Fazem três anos que a delegacia foi inaugurada").',
      },
      {
        letra: 'D',
        texto:
          'Em "Tratam-se de ocorrências de alta complexidade investigativa", a concordância está correta pela presença do pronome apassivador.',
      },
      {
        letra: 'E',
        texto:
          'Expressões partitivas seguidas de substantivo plural ("A maioria dos investigadores...") exigem concordância verbal exclusivamente no singular.',
      },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A opção correta é a letra B.\n\nFundamentação sintática:\n1. Na oração "Apurou-se (...) várias irregularidades", a partícula "se" atua como PARTÍCULA APASSIVADORA (ou pronome apassivador), uma vez que o verbo "apurar" é transitivo direto (VTD). O termo "várias irregularidades" funciona como SUJEITO PACIENTE (voz passiva sintética: "várias irregularidades foram apuradas"). Por conseguinte, o verbo DEVE concordar no plural com o seu sujeito paciente: "Apuraram-se várias irregularidades". Portanto, a assertiva B está correta ao afirmar que deveria estar no plural.\n2. Análise dos erros:\n- A: O verbo "haver" no sentido de existir ou ocorrer é IMPESSOAL, ficando restrito à 3ª pessoa do singular: "havia muitos indícios".\n- C: O verbo "fazer" indicando tempo decorrido é impessoal, mantendo-se no singular: "Faz três anos".\n- D: "Tratar-se de" é verbo transitivo indireto (VTI), tornando a partícula "se" índice de indeterminação do sujeito (IIS). O verbo fica invariável no singular: "Trata-se de ocorrências".\n- E: Expressões partitivas admitem concordância atrativa facultativa tanto no singular quanto no plural.',
    justificativaAlternativas: {
      A: 'INCORRETA. Haver no sentido de existir é impessoal: o correto é "havia muitos indícios".',
      B: 'CORRETA. VTD + se apassivador exige concordância no plural com o sujeito paciente plural ("apuraram-se várias irregularidades").',
      C: 'INCORRETA. Fazer indicando tempo decorrido é impessoal ("faz três anos").',
      D: 'INCORRETA. VTI com preposição ("de") torna o "se" índice de indeterminação, ficando no singular ("trata-se de").',
      E: 'INCORRETA. Admite concordância facultativa (com o núcleo no singular ou com o adjunto no plural).',
    },
    conceitoChave: 'VTD + partícula apassivadora "se" exige concordância com o sujeito paciente; haver e fazer com tempo são impessoais.',
    padraoCobranca: 'Cebraspe: identificação das funções da partícula "se" e impessoalidade dos verbos haver/fazer.',
    padraoErroExplorado: 'Não perceber o sujeito paciente posposto em orações com pronome apassivador.',
    armadilhaIdentificada: 'Confundir partícula apassivadora com índice de indeterminação do sujeito.',
    estrategiaResolucao: 'Passe para a voz passiva analítica: se "várias irregularidades foram apuradas" faz sentido, então o "se" é apassivador e o verbo vai para o plural.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Estado do Maranhão',
  },

  // 22. CEBRASPE - PCMA - Legislação Especial: Lei de Drogas (Lei nº 11.343/2006)
  {
    id: 'cebraspe-pcma-drogas-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 44,
    disciplinaId: 'legislacao-especial',
    disciplinaNome: 'Legislação Especial Penal',
    topicoId: 'lei-drogas-porte-trafico',
    topicoNome: 'Lei de Drogas (Lei nº 11.343/2006): Art. 28 vs Art. 33',
    enunciado:
      'Durante revista de rotina em barreira policial em São Luís, policiais civis apreendem pequena quantidade de substância entorpecente com um indivíduo que declara ser destinada exclusivamente para seu próprio consumo. Com base nas disposições da Lei Federal nº 11.343/2006 (Lei de Drogas) e na jurisprudência consolidada dos Tribunais Superiores, assinale a opção correta a respeito da conduta do agente:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A conduta do Artigo 28 da Lei de Drogas (porte para consumo pessoal) não admite a imposição de pena privativa de liberdade, sujeitando o autor unicamente a advertência sobre os efeitos das drogas, prestação de serviços à comunidade e medida educativa de comparecimento a programa ou curso educativo.',
      },
      {
        letra: 'B',
        texto:
          'O agente deve ser imediatamente preso em flagrante delito e recolhido à cela de triagem da delegacia caso se recuse a assinar o termo de compromisso de comparecimento judicial.',
      },
      {
        letra: 'C',
        texto:
          'A posse de drogas para consumo pessoal é punível com pena de detenção de 6 meses a 2 anos, cabendo fiança arbitrada pelo delegado de polícia.',
      },
      {
        letra: 'D',
        texto:
          'A reincidência na conduta do Artigo 28 autoriza a conversão automática das medidas educativas em pena de reclusão de 1 a 3 anos.',
      },
      {
        letra: 'E',
        texto:
          'Em razão da teoria da insignificância, a conduta de portar entorpecentes para consumo pessoal é atípica para qualquer tipo ou quantidade de droga em todo o território nacional.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação na Lei de Drogas (Lei nº 11.343/2006):\n1. O Artigo 28 da Lei 11.343/06 estabelece expressamente:\n"Quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo, para consumo pessoal, drogas sem autorização ou em desacordo com determinação legal ou regulamentar será submetido às seguintes penas:\nI - advertência sobre os efeitos das drogas;\nII - prestação de serviços à comunidade;\nIII - medida educativa de comparecimento a programa ou curso educativo."\n2. O legislador optou pela DESPENALIZAÇÃO (ausência de qualquer pena privativa de liberdade como prisão, reclusão ou detenção).\n3. O § 2º do Art. 48 da Lei de Drogas veda categoricamente a prisão em flagrante: "Tratando-se das condutas previstas no art. 28 desta Lei, não se imporá prisão em flagrante, devendo o autor do fato ser imediatamente encaminhado ao juízo competente ou, na falta deste, assumir o compromisso de a ele comparecer, lavrando-se termo circunstanciado e providenciando-se as necessárias requisições dos exames e perícias."',
    justificativaAlternativas: {
      A: 'CORRETA. O art. 28 prevê apenas advertência, prestação de serviços e medida educativa, sem nenhuma pena de prisão.',
      B: 'INCORRETA. O art. 48, § 2º veda expressamente a imposição de prisão em flagrante para o usuário do art. 28.',
      C: 'INCORRETA. Não há previsão de pena de detenção no art. 28.',
      D: 'INCORRETA. A reincidência apenas aumenta o prazo das medidas comunitárias de 5 para 10 meses (§ 4º), jamais cominando reclusão.',
      E: 'INCORRETA. O STF e o STJ reiteram que o princípio da insignificância é inaplicável aos crimes de posse de drogas, por tutelarem a saúde pública abstrata.',
    },
    conceitoChave: 'Artigo 28 da Lei 11.343/06: despenalização (sem pena de prisão) e vedação à prisão em flagrante (Art. 48, § 2º).',
    padraoCobranca: 'Cebraspe: cobrança das penas taxativas do Art. 28 e do procedimento sumaríssimo na delegacia de polícia.',
    padraoErroExplorado: 'Achar que a recusa do usuário ou a reincidência autorizam prisão preventiva ou reclusão.',
    armadilhaIdentificada: 'Afirmar que o usuário é preso em flagrante ou condenado a pena privativa de liberdade.',
    estrategiaResolucao: 'Lembre-se: Artigo 28 NUNCA tem cadeia (nem detenção, nem reclusão). Lavra-se Termo Circunstanciado de Ocorrência (TCO) e libera.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Estado do Maranhão',
  },

  // 23. CEBRASPE - PCMA - Legislação Especial: Lei de Abuso de Autoridade (Lei nº 13.869/2019)
  {
    id: 'cebraspe-pcma-abuso-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2022,
    numeroOriginal: 48,
    disciplinaId: 'legislacao-especial',
    disciplinaNome: 'Legislação Especial Penal',
    topicoId: 'abuso-autoridade-13869',
    topicoNome: 'Lei de Abuso de Autoridade (Lei nº 13.869/2019)',
    enunciado:
      'Com base na Lei nº 13.869/2019 (Nova Lei de Abuso de Autoridade), para que qualquer uma das condutas tipificadas na referida legislação seja caracterizada como crime praticado por agente público, é IMPRESCINDÍVEL a demonstração de:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Elemento subjetivo especial (dolo específico) de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal.',
      },
      {
        letra: 'B',
        texto:
          'Culpa gravíssima decorrente de negligência inescusável na condução da investigação policial.',
      },
      {
        letra: 'C',
        texto:
          'Divergência na interpretação de lei ou na avaliação de fatos e provas no relatório de investigação criminal.',
      },
      {
        letra: 'D',
        texto:
          'Prejuízo material financeiro comprovado contra o patrimônio do erário municipal ou estadual.',
      },
      {
        letra: 'E',
        texto:
          'Condenação transitada em julgado anterior por infração administrativa disciplinar perante a corregedoria de polícia.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação legal na Lei nº 13.869/2019:\n1. Art. 1º, § 1º: "As condutas descritas nesta Lei constituem crime de abuso de autoridade quando praticadas pelo agente com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal."\n2. Não existe modalidade culposa em nenhum dos crimes da Lei de Abuso de Autoridade (invalida a B).\n3. Art. 1º, § 2º (Vedação ao Crime de Hermenêutica): "A divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade" (invalida a C).\n4. A lei não exige prejuízo financeiro nem prévia sanção disciplinar na corregedoria.',
    justificativaAlternativas: {
      A: 'CORRETA. Transcrição expressa do Art. 1º, § 1º: exige dolo com finalidade específica.',
      B: 'INCORRETA. A Lei 13.869/19 não admite forma culposa em nenhum dispositivo.',
      C: 'INCORRETA. O § 2º veda expressamente criminalizar a divergência de interpretação (crime de hermenêutica).',
      D: 'INCORRETA. Não se exige prejuízo ao erário público.',
      E: 'INCORRETA. A responsabilidade penal é independente das esferas civil e administrativa.',
    },
    conceitoChave: 'Art. 1º, § 1º da Lei 13.869/19: exigência cumulativa de dolo específico e vedação ao crime de hermenêutica (§ 2º).',
    padraoCobranca: 'Cebraspe: elemento subjetivo especial dos crimes de abuso de autoridade.',
    padraoErroExplorado: 'Tentar punir agente público por divergência interpretativa técnica ou por culpa.',
    armadilhaIdentificada: 'Afirmar que a mera conduta objetiva sem o dolo especial configura crime de abuso.',
    estrategiaResolucao: 'Procure sempre a cláusula do dolo específico: "prejudicar outrem, beneficiar a si ou capricho pessoal". Sem isso, NÃO há crime de abuso.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Carreiras Policiais',
  },

  // 24. CEBRASPE - PCMA - Noções de Informática: Segurança da Informação e Malware
  {
    id: 'cebraspe-pcma-info-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 51,
    disciplinaId: 'informatica',
    disciplinaNome: 'Noções de Informática',
    topicoId: 'seguranca-informacao-malware',
    topicoNome: 'Segurança da Informação, Redes e Malwares',
    enunciado:
      'Em investigação sobre ataques virtuais contra sistemas governamentais, peritos e investigadores constatam que os arquivos de um servidor corporativo foram cifrados com algoritmos criptográficos robustos, acompanhados de uma mensagem na tela exigindo pagamento de valores em criptomoedas para o fornecimento da chave de decodificação. O tipo específico de software malicioso (malware) utilizado nesse ataque cibernético denomina-se:',
    alternativas: [
      { letra: 'A', texto: 'Ransomware.' },
      { letra: 'B', texto: 'Spyware.' },
      { letra: 'C', texto: 'Keylogger.' },
      { letra: 'D', texto: 'Adware.' },
      { letra: 'E', texto: 'Rootkit.' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (Ransomware).\n\nConceitos de Segurança da Informação da cartilha do CERT.br / Cebraspe:\n- Ransomware: Programa malicioso que torna inacessíveis os dados armazenados em um equipamento, geralmente utilizando criptografia de alta complexidade, e que exige pagamento de resgate (ransom) — frequentemente em criptomoedas — para restabelecer o acesso do usuário.\n- Spyware: Software espião projetado para monitorar as atividades do sistema e enviar informações a terceiros.\n- Keylogger: Tipo de spyware que captura as teclas digitadas pelo usuário no teclado.\n- Adware: Software que exibe anúncios publicitários indesejados.\n- Rootkit: Conjunto de ferramentas que visa assegurar e manter a presença do invasor em um computador comprometido, ocultando vestígios no sistema operacional.',
    justificativaAlternativas: {
      A: 'CORRETA. Ransomware é o malware extorsivo que criptografa arquivos e exige resgate monetário.',
      B: 'INCORRETA. Spyware monitora e espiona, sem cobrar resgate por criptografia.',
      C: 'INCORRETA. Keylogger apenas registra digitação de senhas.',
      D: 'INCORRETA. Adware veicula propaganda comercial.',
      E: 'INCORRETA. Rootkit esconde processos invasores no núcleo do sistema operacional.',
    },
    conceitoChave: 'Ransomware = malware extorsivo por sequestro e cifragem criptográfica de dados.',
    padraoCobranca: 'Cebraspe: distinção taxonômica dos tipos de códigos maliciosos.',
    padraoErroExplorado: 'Confundir sequestro com espionagem de credenciais (spyware).',
    armadilhaIdentificada: 'A presença de "chave de decodificação" direciona unicamente para Ransomware.',
    estrategiaResolucao: 'Criptografou e cobrou resgate? É RANSOMWARE (de "ransom" = resgate).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Maranhão',
  },

  // 25. CEBRASPE - PCMA - Direito Administrativo: Princípios LIMPE e Atos Administrativos
  {
    id: 'cebraspe-pcma-adm-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 26,
    disciplinaId: 'dir-administrativo',
    disciplinaNome: 'Noções de Direito Administrativo',
    topicoId: 'principios-atos-administrativos',
    topicoNome: 'Princípios Constitucionais (LIMPE), Atos e Poderes Administrativos',
    enunciado:
      'No exercício da autotutela administrativa, um órgão da administração pública estadual constata que determinado ato administrativo concessivo de vantagem pecuniária foi praticado com vício insanável de legalidade. Paralelamente, outro ato válido tornou-se inconveniente ao interesse público em razão de reorganização operacional. À luz das Súmulas 346 e 473 do STF e da doutrina do Direito Administrativo, assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A Administração deve anular o ato ilegal, com efeitos em regra retroativos (ex tunc), e pode revogar o ato válido inconveniente, com efeitos prospectivos (ex nunc), respeitados os direitos adquiridos.',
      },
      {
        letra: 'B',
        texto:
          'A Administração deve revogar o ato ilegal e anular o ato inconveniente, dependendo em ambos os casos de autorização prévia do Poder Judiciário.',
      },
      {
        letra: 'C',
        texto:
          'O Poder Judiciário pode revogar atos discricionários da Administração Pública sempre que discordar do mérito de conveniência e oportunidade.',
      },
      {
        letra: 'D',
        texto:
          'A anulação do ato administrativo ilegal produz efeitos exclusivamente futuros (ex nunc), jamais atingindo situações constituídas desde a origem do vício.',
      },
      {
        letra: 'E',
        texto:
          'A revogação aplica-se tanto a atos vinculados quanto a atos ilegais, extinguindo-os desde a data de sua edição.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação (Súmula 473 do STF e Art. 53 da Lei nº 9.784/1999):\n- ANULAÇÃO: incide sobre atos ILEGAIS; pode ser feita pela própria Administração (autotutela) ou pelo Judiciário; produz em regra efeitos retroativos (ex tunc), ressalvados terceiros de boa-fé.\n- REVOGAÇÃO: incide sobre atos VÁLIDOS e DISCRICIONÁRIOS que se tornaram inconvenientes ou inoportunos; é privativa da própria Administração (Judiciário não revoga mérito administrativo de outro Poder); produz efeitos prospectivos (ex nunc), respeitados os direitos adquiridos.',
    justificativaAlternativas: {
      A: 'CORRETA. Reproduz exatamente a Súmula 473 do STF: anulação (ilegalidade, ex tunc) x revogação (mérito, ex nunc).',
      B: 'INCORRETA. Inverte os institutos e ignora o princípio da autotutela (independe do Judiciário).',
      C: 'INCORRETA. O Judiciário controla apenas a legalidade, não o mérito (conveniência/oportunidade) de atos discricionários.',
      D: 'INCORRETA. A anulação opera ex tunc (retroage à origem do vício).',
      E: 'INCORRETA. Atos vinculados e atos ilegais não se revogam (ilegal se anula; vinculado não tem margem de mérito).',
    },
    conceitoChave: 'Súmula 473 STF: Anulação = vício de legalidade (ex tunc); Revogação = conveniência/oportunidade (ex nunc).',
    padraoCobranca: 'Cebraspe: distinção rigorosa entre anulação, revogação, autotutela e controle judicial.',
    padraoErroExplorado: 'Trocar os efeitos temporais ex tunc e ex nunc ou atribuir revogação ao Judiciário.',
    armadilhaIdentificada: 'Usar a palavra "revogar" para atos ilegais — ilegalidade sempre exige ANULAÇÃO.',
    estrategiaResolucao: 'Lembre-se: AnuLA = iLeGal (ex Tunc = Testa pra trás). ReVoga = Válido (ex Nunc = Nunca retroage).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Estado do Maranhão',
  },

  // 26. CEBRASPE - PCMA/Carreiras Policiais - Nova Lei de Improbidade Administrativa (Lei 14.230/21)
  {
    id: 'cebraspe-pcma-adm-02',
    tipo: 'ADAPTADA',
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2022,
    numeroOriginal: 29,
    disciplinaId: 'dir-administrativo',
    disciplinaNome: 'Noções de Direito Administrativo',
    topicoId: 'improbidade-administrativa-14230',
    topicoNome: 'Nova Lei de Improbidade Administrativa (Lei nº 8.429/92 atualizada pela Lei nº 14.230/21)',
    enunciado:
      'Considerando as alterações substanciais promovidas pela Lei nº 14.230/2021 na Lei de Improbidade Administrativa (Lei nº 8.429/1992), assinale a alternativa correta acerca do elemento subjetivo e das espécies de atos de improbidade:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A configuração de qualquer ato de improbidade administrativa exige a comprovação de dolo, entendido como a vontade livre e consciente de alcançar o resultado ilícito tipificado em lei, não mais se admitindo a modalidade culposa.',
      },
      {
        letra: 'B',
        texto:
          'Os atos de improbidade que causam lesão ao erário (Art. 10) continuam sendo puníveis tanto na modalidade dolosa quanto na modalidade culposa grave.',
      },
      {
        letra: 'C',
        texto:
          'O mero exercício da função ou desempenho de competências públicas, sem comprovação de ato doloso com fim ilícito, já basta para caracterizar improbidade administrativa.',
      },
      {
        letra: 'D',
        texto:
          'O rol de atos que atentam contra os princípios da Administração Pública (Art. 11) permanece meramente exemplificativo após a Lei nº 14.230/2021.',
      },
      {
        letra: 'E',
        texto:
          'As sanções previstas na Lei de Improbidade têm natureza penal e substituem integralmente eventual ação penal por crimes contra a Administração.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação legal (Lei nº 8.429/1992 com redação da Lei nº 14.230/2021):\n1. Art. 1º, § 1º e § 2º: Consideram-se atos de improbidade administrativa as condutas DOLOSAS tipificadas nos arts. 9º, 10 e 11. Foi extinta a improbidade culposa (inclusive no art. 10).\n2. Art. 1º, § 3º: O mero exercício da função ou desempenho de competências públicas, sem comprovação de ato doloso com fim ilícito, afasta a responsabilidade por ato de improbidade.\n3. Art. 11: Passou a ter rol TAXATIVO (numerus clausus) de condutas contra princípios.\n4. Natureza: As sanções de improbidade têm natureza político-administrativa/cível (Art. 37, § 4º, CF), independentes da esfera penal.',
    justificativaAlternativas: {
      A: 'CORRETA. A Lei 14.230/21 aboliu a modalidade culposa e exige dolo específico (vontade livre e consciente de alcançar resultado ilícito).',
      B: 'INCORRETA. Essa era a redação antiga (anterior a 2021). Hoje não existe improbidade culposa no Art. 10.',
      C: 'INCORRETA. O Art. 1º, § 3º afasta expressamente a responsabilização sem dolo específico.',
      D: 'INCORRETA. O Art. 11 passou a ser taxativo; apenas arts. 9º e 10 mantiveram caráter exemplificativo ("notadamente").',
      E: 'INCORRETA. Natureza cível/político-administrativa, sem prejuízo da ação penal cabível.',
    },
    conceitoChave: 'Lei 14.230/21: Improbidade exige DOLO ESPECÍFICO em todas as modalidades (fim da improbidade culposa) e Art. 11 taxativo.',
    padraoCobranca: 'Cebraspe/FGV/FSADU: testar se o candidato está atualizado com a reforma de 2021 na LIA.',
    padraoErroExplorado: 'Estudar por apostila desatualizada que ainda admite lesão culposa ao erário no Art. 10.',
    armadilhaIdentificada: 'Inserir "culpa grave" no Art. 10 como se ainda vigorasse.',
    estrategiaResolucao: 'Regra de ouro pós-2021: Improbidade = SEMPRE DOLOSA. Falou em "culposa", elimine imediatamente.',
    nivelDificuldade: 'Difícil',
    statusLegislacao: 'ADAPTADA_LEGISLACAO_VIGENTE',
    notaAdaptacao: 'Atualizada integralmente conforme a Lei nº 14.230/2021 e entendimento do STF (Tema 1199).',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm',
    fonteNome: 'Lei nº 8.429/1992 (redação da Lei nº 14.230/2021) - Estilo CEBRASPE',
  },

  // 27. CEBRASPE - PCMA - Direitos Humanos: DUDH e Pacto de San José da Costa Rica
  {
    id: 'cebraspe-pcma-dh-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 58,
    disciplinaId: 'direitos-humanos',
    disciplinaNome: 'Direitos Humanos',
    topicoId: 'tratados-dudh-pacto-san-jose',
    topicoNome: 'Declaração Universal (DUDH), Pacto de San José e Hierarquia dos Tratados',
    enunciado:
      'Acerca da hierarquia normativa dos tratados internacionais de direitos humanos no ordenamento jurídico brasileiro (Art. 5º, § 3º, CF/88 e jurisprudência do STF) e das garantias previstas na Convenção Americana sobre Direitos Humanos (Pacto de San José da Costa Rica), assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Os tratados internacionais sobre direitos humanos aprovados em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, equivalem às emendas constitucionais; os demais tratados de direitos humanos possuem status supralegal.',
      },
      {
        letra: 'B',
        texto:
          'A Declaração Universal dos Direitos Humanos (1948) é um tratado formalmente ratificado pelo rito das emendas constitucionais no Brasil, possuindo força vinculante penal direta.',
      },
      {
        letra: 'C',
        texto:
          'O Pacto de San José da Costa Rica admite a prisão civil do depositário infiel e do devedor de tributos fiscais em caso de inadimplemento voluntário.',
      },
      {
        letra: 'D',
        texto:
          'Os tratados internacionais de direitos humanos que não observam o quórum qualificado de 3/5 em dois turnos ingressam no Brasil com status de lei ordinária comum.',
      },
      {
        letra: 'E',
        texto:
          'A Convenção Americana sobre Direitos Humanos permite o restabelecimento da pena de morte nos Estados que já a tenham abolido, mediante plebiscito nacional.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação constitucional e jurisprudencial (STF - RE 466.343 e Súmula Vinculante 25):\n1. Rito do Art. 5º, § 3º da CF/88 (2 turnos, 2 Casas, 3/5 dos votos): status de EMENDA CONSTITUCIONAL (ex.: Convenção sobre Direitos das Pessoas com Deficiência; Tratado de Marraqueche; Convenção Interamericana contra o Racismo).\n2. Sem o rito qualificado do § 3º (ex.: Pacto de San José da Costa Rica): status SUPRALEGAL (acima das leis ordinárias/complementares, abaixo da Constituição).\n3. Súmula Vinculante 25 STF: É ilícita a prisão civil de depositário infiel (Pacto de San José admite apenas inadimplemento de pensão alimentícia).\n4. DUDH (1948): É uma Resolução da Assembleia Geral da ONU (não é tratado formal, embora integre o costume internacional imperativo).',
    justificativaAlternativas: {
      A: 'CORRETA. Tese da dupla estatutura constitucional/supralegal pacificada pelo STF.',
      B: 'INCORRETA. A DUDH foi aprovada como Resolução da Assembleia Geral da ONU em 1948, não sendo tratado submetido ao rito do § 3º.',
      C: 'INCORRETA. O Pacto de San José admite prisão civil APENAS por obrigação alimentar (SV 25 STF).',
      D: 'INCORRETA. Possuem status SUPRALEGAL (acima das leis ordinárias), não de lei ordinária comum.',
      E: 'INCORRETA. O Art. 4º, item 3 do Pacto proíbe categoricamente o restabelecimento da pena de morte onde já foi abolida.',
    },
    conceitoChave: 'Tratado de DH: rito 2-2-3/5 = Emenda Constitucional; rito comum (Pacto de San José) = Supralegal (acima das leis, abaixo da CF).',
    padraoCobranca: 'Cebraspe: hierarquia dos tratados de direitos humanos e efeitos da Súmula Vinculante 25.',
    padraoErroExplorado: 'Atribuir status de lei ordinária ao Pacto de San José ou chamar a DUDH de tratado.',
    armadilhaIdentificada: 'Misturar o quórum de Emenda Constitucional (3/5) com maioria absoluta (lei complementar).',
    estrategiaResolucao: 'Memorize a escada do STF: Constituição + Tratado DH (3/5, 2 turnos) > Tratado DH comum (Supralegal) > Leis.',
    nivelDificuldade: 'Difícil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Polícia Civil do Estado do Maranhão',
  },

  // 28. CEBRASPE - PCMA - Estatuto da Polícia Civil do Maranhão (Lei Estadual nº 8.508/2006)
  {
    id: 'cebraspe-pcma-estatuto-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 64,
    disciplinaId: 'estatuto-pcma',
    disciplinaNome: 'Estatuto da Polícia Civil do Maranhão',
    topicoId: 'estatuto-pcma-8508',
    topicoNome: 'Lei Estadual nº 8.508/2006: Organização, Regime Disciplinar e Garantias da PCMA',
    enunciado:
      'De acordo com a Lei Estadual nº 8.508/2006 (Estatuto da Polícia Civil do Estado do Maranhão) e o Art. 144, § 4º da Constituição Federal, acerca dos princípios institucionais, da hierarquia e do regime funcional dos integrantes da Polícia Civil maranhense, assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A Polícia Civil do Estado do Maranhão é instituição permanente, essencial à função jurisdicional do Estado, incumbida das funções de polícia judiciária e da apuração de infrações penais, exceto as militares, sendo dirigida por Delegado de Polícia de carreira.',
      },
      {
        letra: 'B',
        texto:
          'A Polícia Civil maranhense é subordinada operacionalmente ao Poder Judiciário Estadual e pode ser dirigida por oficial superior da Polícia Militar indicado pelo Secretário de Segurança.',
      },
      {
        letra: 'C',
        texto:
          'Compete à Polícia Civil do Maranhão o policiamento ostensivo fardado e a preservação da ordem pública nas rodovias federais do Estado.',
      },
      {
        letra: 'D',
        texto:
          'O servidor policial civil em estágio probatório está dispensado de cumprir os deveres de hierarquia e disciplina até adquirir estabilidade funcional.',
      },
      {
        letra: 'E',
        texto:
          'A sindicância administrativa disciplinar na Polícia Civil dispensa o contraditório e a ampla defesa mesmo quando resultar em aplicação direta de penalidade de suspensão.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação (Art. 144, § 4º da CF/88 e Lei Estadual nº 8.508/2006 - Estatuto da PCMA):\n1. Natureza e Direção: A Polícia Civil é órgão permanente do Poder Executivo estadual (subordinada ao Governador do Estado, não ao Judiciário), dirigida privativamente por Delegado de Polícia de carreira.\n2. Competência: Polícia judiciária e apuração de infrações penais, RESSALVADA a competência da União e EXCETO as infrações penais militares.\n3. Regime Disciplinar: Hierarquia e disciplina vinculam todos os servidores desde a posse (inclusive em estágio probatório), e qualquer aplicação de sanção disciplinar exige respeito ao devido processo legal, contraditório e ampla defesa.',
    justificativaAlternativas: {
      A: 'CORRETA. Reproduz fielmente o perfil institucional da PCMA na Lei 8.508/2006 e Art. 144, § 4º CF.',
      B: 'INCORRETA. Subordina-se ao Governador do Estado (Poder Executivo) e é dirigida exclusivamente por Delegado de Polícia de carreira.',
      C: 'INCORRETA. Policiamento ostensivo cabe à PM; rodovias federais cabem à PRF.',
      D: 'INCORRETA. Hierarquia e disciplina aplicam-se integralmente durante o estágio probatório.',
      E: 'INCORRETA. Toda penalidade disciplinar exige contraditório e ampla defesa (Art. 5º, LV, CF).',
    },
    conceitoChave: 'PCMA (Lei 8.508/06 + Art. 144, § 4º CF): Polícia judiciária estadual, exceto infrações militares, dirigida por Delegado de carreira.',
    padraoCobranca: 'Cebraspe: estrutura orgânica, direção privativa por Delegado de carreira e regime disciplinar estadual.',
    padraoErroExplorado: 'Confundir subordinação da Polícia Civil (Poder Executivo / Governador) com o Poder Judiciário.',
    armadilhaIdentificada: 'O termo "polícia judiciária" induz o candidato a achar que a PC pertence ao Poder Judiciário.',
    estrategiaResolucao: 'Polícia Judiciária = AUXILIA o Judiciário investigando crimes, mas PERTENCE ao Poder Executivo (Governador).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - PCMA (Lei Estadual nº 8.508/2006)',
  },

  // 29. CEBRASPE - PCMA - Lei Maria da Penha (Lei nº 11.340/2006)
  {
    id: 'cebraspe-pcma-maria-penha-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 46,
    disciplinaId: 'legislacao-especial',
    disciplinaNome: 'Legislação Especial Penal',
    topicoId: 'lei-maria-da-penha-11340',
    topicoNome: 'Lei Maria da Penha (Lei nº 11.340/2006): Medidas Protetivas e Ação Penal',
    enunciado:
      'Acerca da Lei nº 11.340/2006 (Lei Maria da Penha) e das súmulas consolidadas do Superior Tribunal de Justiça sobre violência doméstica e familiar contra a mulher, assinale a opção correta:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'A prática de crime ou contravenção penal contra a mulher com violência ou grave ameaça no ambiente doméstico impossibilita a substituição da pena privativa de liberdade por restritiva de direitos, sendo também inaplicável o princípio da insignificância.',
      },
      {
        letra: 'B',
        texto:
          'Nos crimes de lesão corporal leve praticados contra a mulher no âmbito das relações domésticas, a ação penal é pública condicionada à representação da ofendida.',
      },
      {
        letra: 'C',
        texto:
          'Aplica-se integralmente aos crimes praticados com violência doméstica contra a mulher o rito despenalizador da Lei nº 9.099/1995 (transação penal e suspensão condicional do processo).',
      },
      {
        letra: 'D',
        texto:
          'O afastamento do agressor do lar somente pode ser determinado pelo juiz, jamais podendo ser aplicado por delegado de polícia ou policial em município que não seja sede de comarca.',
      },
      {
        letra: 'E',
        texto:
          'É admitida a aplicação isolada de pena de cesta básica ou prestação pecuniária quando o agressor for primário e de bons antecedentes.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação (Lei 11.340/06 + Súmulas do STJ):\n- Súmula 588 STJ: A prática de crime ou contravenção penal contra a mulher com violência ou grave ameaça no ambiente doméstico impossibilita a substituição da pena privativa de liberdade por restritiva de direitos.\n- Súmula 589 STJ: É inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas.\n- Súmula 542 STJ: A ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é PÚBLICA INCONDICIONADA (invalida B).\n- Art. 41 e Súmula 536 STJ: Veda-se a Lei 9.099/95 (invalida C).\n- Art. 12-C (Lei 13.827/19): Em risco atual ou iminente, o afastamento do lar pode ser determinado pelo Delegado (se não for sede de comarca) ou pelo Policial (se não houver delegado disponível no momento), comunicando-se o juiz em 24h (invalida D).\n- Art. 17: É vedada a pena de cesta básica ou pagamento isolado de multa (invalida E).',
    justificativaAlternativas: {
      A: 'CORRETA. Consolida literalmente as Súmulas 588 e 589 do STJ.',
      B: 'INCORRETA. A ação penal na lesão corporal contra mulher em violência doméstica é pública INCONDICIONADA (Súmula 542 STJ).',
      C: 'INCORRETA. O Art. 41 veda expressamente a aplicação da Lei 9.099/95.',
      D: 'INCORRETA. O Art. 12-C autoriza o delegado ou policial a afastar o agressor em caso de risco iminente quando não for sede de comarca/não houver delegado.',
      E: 'INCORRETA. Art. 17 proíbe expressamente cesta básica e multa isolada.',
    },
    conceitoChave: 'Maria da Penha: Súmula 542 (ação pública incondicionada), Súmulas 588/589 (sem restritiva de direitos nem insignificância), Art. 12-C (afastamento pelo delegado/policial).',
    padraoCobranca: 'Cebraspe: súmulas 536, 542, 588, 589 e 600 do STJ e art. 12-C.',
    padraoErroExplorado: 'Achar que lesão corporal leve depende de representação ou que o delegado nunca pode afastar o agressor.',
    armadilhaIdentificada: 'Misturar a regra geral da Lei 9.099/95 (lesão leve condicionada) com a regra especial da Maria da Penha (incondicionada).',
    estrategiaResolucao: 'Na Lei Maria da Penha: NÃO tem Lei 9.099, NÃO tem cesta básica, NÃO tem insignificância, e lesão corporal é INCONDICIONADA.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Lei Maria da Penha e Súmulas STJ',
  },

  // 30. CEBRASPE - PCMA - Estatuto do Desarmamento (Lei nº 10.826/2003)
  {
    id: 'cebraspe-pcma-desarmamento-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador de Polícia',
    ano: 2018,
    numeroOriginal: 47,
    disciplinaId: 'legislacao-especial',
    disciplinaNome: 'Legislação Especial Penal',
    topicoId: 'estatuto-desarmamento-10826',
    topicoNome: 'Estatuto do Desarmamento (Lei nº 10.826/2003): Posse vs Porte e Uso Restrito/Proibido',
    enunciado:
      'Um cidadão sem registro ou autorização legal mantém guardada no interior de sua residência uma pistola calibre 9mm de uso permitido com numeração íntegra. Em outro caso, um indivíduo é abordado em via pública portando na cintura um revólver calibre .38 sem autorização. De acordo com o Estatuto do Desarmamento (Lei nº 10.826/2003), as condutas configuram, respectivamente:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Posse irregular de arma de fogo de uso permitido (Art. 12) e porte ilegal de arma de fogo de uso permitido (Art. 14).',
      },
      {
        letra: 'B',
        texto:
          'Porte ilegal de arma de fogo de uso permitido (Art. 14) em ambos os casos, pois a guarda residencial sem registro equipara-se ao porte.',
      },
      {
        letra: 'C',
        texto:
          'Fato atípico no primeiro caso (por estar dentro da residência inviolável) e omissão de cautela (Art. 13) no segundo caso.',
      },
      {
        letra: 'D',
        texto:
          'Posse ou porte ilegal de arma de fogo de uso restrito (Art. 16) no primeiro caso e comércio ilegal (Art. 17) no segundo.',
      },
      {
        letra: 'E',
        texto:
          'Crime inafiançável no segundo caso, visto que o Art. 14 veda expressamente a concessão de liberdade provisória ou fiança.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A.\n\nFundamentação na Lei nº 10.826/2003:\n- Art. 12 (Posse irregular de arma de fogo de uso permitido): possuir ou manter sob sua guarda arma de fogo, acessório ou munição de uso permitido no INTERIOR de sua residência (ou dependência desta) ou no local de trabalho (desde que seja o titular ou responsável legal). Pena: detenção de 1 a 3 anos e multa.\n- Art. 14 (Porte ilegal de arma de fogo de uso permitido): portar, deter, adquirir, fornecer, transportar, etc., FORA da residência ou local de trabalho (ex.: via pública, interior de veículo). Pena: reclusão de 2 a 4 anos e multa.\n- Obs.: O STF na ADI 3112 declarou inconstitucional a vedação absoluta de fiança nos arts. 14 e 15.',
    justificativaAlternativas: {
      A: 'CORRETA. Dentro da residência = Posse irregular (Art. 12); em via pública = Porte ilegal (Art. 14).',
      B: 'INCORRETA. O Estatuto distingue expressamente posse intramuros (Art. 12, detenção) de porte em via pública (Art. 14, reclusão).',
      C: 'INCORRETA. Omissão de cautela (Art. 13) é deixar de impedir que menor de 18 anos ou pessoa com deficiência mental se apodere de arma.',
      D: 'INCORRETA. Ambas as armas descritas são de uso permitido com numeração íntegra (Art. 16 trata de uso restrito/proibido ou numeração raspada).',
      E: 'INCORRETA. O STF declarou inconstitucional a inafiançabilidade prevista no parágrafo único do Art. 14 (ADI 3112).',
    },
    conceitoChave: 'Art. 12 (Posse = dentro de casa/trabalho, detenção 1-3a) x Art. 14 (Porte = via pública/fora de casa, reclusão 2-4a) x Art. 16 (Uso restrito/proibido ou numeração raspada).',
    padraoCobranca: 'Cebraspe: distinção espacial entre posse (Art. 12) e porte (Art. 14) + ADI 3112 STF.',
    padraoErroExplorado: 'Confundir posse (intramuros) com porte (extramuros) ou esquecer a inconstitucionalidade da vedação à fiança no Art. 14.',
    armadilhaIdentificada: 'Citar o texto antigo do parágrafo único do Art. 14 sobre inafiançabilidade já derrubado pelo STF.',
    estrategiaResolucao: 'Dentro de casa ou empresa (titular) = POSSE (Art. 12). Na rua ou no carro = PORTE (Art. 14). Numeração raspada = Art. 16 (equiparado a restrito).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'Referência de treino · CEBRASPE - Estatuto do Desarmamento',
  },

  // 31. CEBRASPE - PCDF 2021 (CERTO/ERRADO) - Processo Penal: Cadeia de Custódia (CPP arts. 158-A a 158-F)
  {
    id: 'cebraspe-pcdf-custodia-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: 'Numeração interna. A atribuição anterior ao item 92 de Agente da PCDF (2021) diverge do caderno.',
    concursoAlvo: ['pcma-investigador'],
    formato: 'CERTO_ERRADO',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Treino de cadeia de custódia · numeração interna',
    cargoOrigem: 'Treino para carreiras policiais',
    ano: 2021,
    numeroOriginal: 1,
    disciplinaId: 'dir-processual-penal',
    disciplinaNome: 'Noções de Direito Processual Penal',
    topicoId: 'cadeia-custodia-provas',
    topicoNome: 'Cadeia de Custódia dos Vestígios (CPP Arts. 158-A a 158-F)',
    textoBase:
      'Com o advento do Pacote Anticrime (Lei nº 13.964/2019), o Código de Processo Penal passou a regulamentar detalhadamente a cadeia de custódia dos vestígios criminais, impondo deveres objetivos aos agentes públicos que primeiro tiverem contato com o local do crime.',
    enunciado:
      'De acordo com o Art. 158-A do Código de Processo Penal, o início da cadeia de custódia dá-se com a preservação do local de crime ou com procedimentos policiais ou periciais nos quais seja detectada a existência de vestígio, sendo o agente público que reconhecer um elemento como de potencial interesse para a produção da prova pericial responsável por sua preservação.',
    alternativas: [
      { letra: 'C', texto: 'CERTO' },
      { letra: 'E', texto: 'ERRADO' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'Gabarito: CERTO.\n\nFundamentação literal (Art. 158-A, §§ 1º e 2º do CPP):\n- § 1º: "O início da cadeia de custódia dá-se com a preservação do local de crime ou com procedimentos policiais ou periciais nos quais seja detectada a existência de vestígio."\n- § 2º: "O agente público que reconhecer um elemento como de potencial interesse para a produção da prova pericial fica responsável por sua preservação."\n\nAtenção: A responsabilidade inicial pela preservação (etapas de reconhecimento e isolamento) é de QUALQUER agente público (policial civil, militar, guarda municipal) que primeiro chegar ao local, e não apenas do perito oficial!',
    justificativaAlternativas: {
      C: 'CORRETA. Transcrição fiel dos §§ 1º e 2º do Art. 158-A do Código de Processo Penal.',
      E: 'INCORRETA. Não há erro conceitual nem extrapolação no enunciado.',
    },
    conceitoChave: 'Cadeia de custódia inicia-se com a preservação do local de crime (Art. 158-A, § 1º CPP); o primeiro agente público responde pela preservação.',
    padraoCobranca: 'Cebraspe Certo/Errado: literalidade do Pacote Anticrime (arts. 158-A a 158-F do CPP).',
    padraoErroExplorado: 'Achar que a cadeia de custódia só começa quando o perito oficial chega ao local ou recolhe o vestígio.',
    armadilhaIdentificada: 'Dúvida se o investigador/policial não perito já integra a cadeia de custódia.',
    estrategiaResolucao: 'Lembre-se das 10 etapas (Art. 158-B): começa no RECONHECIMENTO e ISOLAMENTO feitos pelo primeiro agente público.',
    nivelDificuldade: 'Difícil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',
    fonteNome: 'Fundamento de estudo · Código de Processo Penal, arts. 158-A a 158-F',
  },

  // 32. CEBRASPE - PCDF 2021 (CERTO/ERRADO) - Processo Penal: Coleta de Vestígios x Descarte
  {
    id: 'cebraspe-pcdf-custodia-02',
    tipo: 'ADAPTADA',
    notaAdaptacao: 'Numeração interna. A atribuição anterior ao item 94 de Agente da PCDF (2021) diverge do caderno.',
    concursoAlvo: ['pcma-investigador'],
    formato: 'CERTO_ERRADO',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Treino de cadeia de custódia · numeração interna',
    cargoOrigem: 'Treino para carreiras policiais',
    ano: 2021,
    numeroOriginal: 2,
    disciplinaId: 'dir-processual-penal',
    disciplinaNome: 'Noções de Direito Processual Penal',
    topicoId: 'cadeia-custodia-provas',
    topicoNome: 'Cadeia de Custódia dos Vestígios (CPP Arts. 158-A a 158-F)',
    enunciado:
      'Segundo o Art. 158-C do Código de Processo Penal, a coleta dos vestígios deverá ser realizada obrigatoriamente por qualquer policial presente na cena do crime, sendo vedado ao perito oficial encaminhar o material à central de custódia antes da conclusão do inquérito policial.',
    alternativas: [
      { letra: 'C', texto: 'CERTO' },
      { letra: 'E', texto: 'ERRADO' },
    ],
    gabaritoOficial: 'E',
    explicacao:
      'Gabarito: ERRADO.\n\nFundamentação (Art. 158-C, caput e § 2º do CPP):\n- Art. 158-C, caput: "A coleta dos vestígios deverá ser realizada PREFERENCIALMENTE por PERITO OFICIAL, que dará o encaminhamento necessário para a central de custódia, mesmo quando for necessária a realização de exames complementares."\n- Art. 158-C, § 2º: "É proibida a entrada em locais isolados bem como a remoção de quaisquer vestígios de locais de crime antes da liberação por parte do perito responsável, sendo tipificada como fraude processual a sua realização."\n\nLogo, a assertiva contém dois erros grosseiros: a coleta é preferencialmente do perito oficial (não de qualquer policial) e o encaminhamento à central de custódia é imediato, independentemente do fim do inquérito.',
    justificativaAlternativas: {
      C: 'INCORRETA. Contraria diretamente o Art. 158-C do CPP.',
      E: 'CORRETA. A coleta cabe preferencialmente ao perito oficial, que encaminha o vestígio à central de custódia.',
    },
    conceitoChave: 'Coleta de vestígios = preferencialmente por perito oficial (Art. 158-C CPP); remoção sem liberação = fraude processual.',
    padraoCobranca: 'Cebraspe Certo/Errado: trocar "preferencialmente por perito oficial" por "obrigatoriamente por qualquer policial".',
    padraoErroExplorado: 'Confundir o dever de preservar/isolar (de qualquer agente) com a coleta (preferencialmente do perito oficial).',
    armadilhaIdentificada: 'Termos absolutos ("obrigatoriamente", "vedado") em desacordo com o texto legal.',
    estrategiaResolucao: 'Isolar/Preservar = qualquer agente público. Coletar = preferencialmente PERITO OFICIAL.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',
    fonteNome: 'Fundamento de estudo · Código de Processo Penal, arts. 158-A a 158-F',
  },

  // 33. CEBRASPE - PRF 2021 (CERTO/ERRADO) - CTB: Pontuação CNH (Lei 14.071/2020)
  {
    id: 'cebraspe-prf-ctb-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['transito-imperatriz'],
    formato: 'CERTO_ERRADO',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Rodoviária Federal (PRF)',
    cargoOrigem: 'Policial Rodoviário Federal',
    ano: 2021,
    numeroOriginal: 68,
    disciplinaId: 'ctb-especifica',
    disciplinaNome: 'Legislação de Trânsito (Código de Trânsito Brasileiro - CTB)',
    topicoId: 'normas-circulacao-pontuacao-ctb',
    topicoNome: 'Normas de Circulação, Velocidades e Sistema Escalonado de Pontuação (Lei nº 14.071/20)',
    enunciado:
      'Conforme a redação atual do Art. 261 do Código de Trânsito Brasileiro (atualizado pela Lei nº 14.071/2020), a penalidade de suspensão do direito de dirigir será imposta ao infrator que atingir, no período de 12 meses, a contagem de 40 pontos caso não conste nenhuma infração gravíssima na pontuação, 30 pontos caso conste uma infração gravíssima, ou 20 pontos caso constem duas ou mais infrações gravíssimas.',
    alternativas: [
      { letra: 'C', texto: 'CERTO' },
      { letra: 'E', texto: 'ERRADO' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'Gabarito: CERTO.\n\nFundamentação legal (Art. 261, I, do CTB - redação da Lei nº 14.071/2020):\nEscalonamento em 12 meses para condutores comuns:\n- 20 pontos: se houver 2 ou mais infrações gravíssimas;\n- 30 pontos: se houver 1 infração gravíssima;\n- 40 pontos: se não houver nenhuma infração gravíssima.\n\nRegra especial (Art. 261, § 5º): Para o condutor que exerce atividade remunerada ao veículo (EAR na CNH), o limite será SEMPRE de 40 pontos, independentemente da natureza das infrações cometidas.',
    justificativaAlternativas: {
      C: 'CORRETA. Descreve com precisão cirúrgica o escalonamento 40 / 30 / 20 pontos do Art. 261, I do CTB.',
      E: 'INCORRETA. A afirmação corresponde exatamente à lei vigente.',
    },
    conceitoChave: 'CTB Art. 261 (Lei 14.071/20): 40 pts (0 gravíssimas) | 30 pts (1 gravíssima) | 20 pts (2+ gravíssimas); EAR = sempre 40 pts.',
    padraoCobranca: 'Cebraspe PRF e FSADU Trânsito: atualização legislativa da Lei 14.071/2020 no CTB.',
    padraoErroExplorado: 'Achar que o teto continua sendo fixo em 20 pontos para todos os motoristas.',
    armadilhaIdentificada: 'Inverter os limites (20 para zero gravíssimas e 40 para duas gravíssimas).',
    estrategiaResolucao: 'Quanto MAIS infrações gravíssimas, MENOR o teto de pontos (0->40, 1->30, 2+->20). EAR sempre 40.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br/concursos/prf_21',
    fonteNome: 'Referência de treino · CEBRASPE - PRF (2021) · Bloco II CTB',
  },

  // 34. CEBRASPE - PRF 2021 (CERTO/ERRADO) - CTB: Normas de Circulação e Preferência em Rotatória
  {
    id: 'cebraspe-prf-ctb-02',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['transito-imperatriz'],
    formato: 'CERTO_ERRADO',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Rodoviária Federal (PRF)',
    cargoOrigem: 'Policial Rodoviário Federal',
    ano: 2021,
    numeroOriginal: 74,
    disciplinaId: 'ctb-especifica',
    disciplinaNome: 'Legislação de Trânsito (Código de Trânsito Brasileiro - CTB)',
    topicoId: 'normas-circulacao-pontuacao-ctb',
    topicoNome: 'Normas de Circulação, Velocidades e Sistema Escalonado de Pontuação (Lei nº 14.071/20)',
    enunciado:
      'Segundo o Art. 29, inciso III, do Código de Trânsito Brasileiro, quando veículos transitando por fluxos que se cruzem se aproximarem de local não sinalizado, terá preferência de passagem, no caso de rotatória, aquele que vier pela direita do condutor, mesmo que outro veículo já esteja circulando pela rotatória.',
    alternativas: [
      { letra: 'C', texto: 'CERTO' },
      { letra: 'E', texto: 'ERRADO' },
    ],
    gabaritoOficial: 'E',
    explicacao:
      'Gabarito: ERRADO.\n\nFundamentação (Art. 29, inciso III, do CTB):\nEm local NÃO SINALIZADO, a preferência de passagem pertence:\na) no caso de apenas um fluxo ser proveniente de RODOVIA, àquele que estiver circulando por ela;\nb) no caso de ROTATÓRIA, àquele que estiver CIRCULANDO POR ELA;\nc) nos DEMAIS CASOS, ao que vier pela DIREITA do condutor.\n\nPortanto, na rotatória a preferência é de quem JÁ ESTÁ CIRCULANDO POR ELA, e não de quem vem pela direita!',
    justificativaAlternativas: {
      C: 'INCORRETA. Confunde a regra da rotatória (alínea b) com a regra residual dos demais cruzamentos (alínea c).',
      E: 'CORRETA. Na rotatória, a preferência é de quem já circula por ela.',
    },
    conceitoChave: 'Art. 29, III CTB (cruzamento sem sinalização): Rodovia > Rotatória (quem já circula) > Direita (demais casos).',
    padraoCobranca: 'Cebraspe e FSADU: troca entre as três alíneas do Art. 29, III do CTB.',
    padraoErroExplorado: 'Aplicar a "regra da direita" em rotatórias ou fluxos oriundos de rodovia.',
    armadilhaIdentificada: 'Misturar alínea "b" (rotatória) com alínea "c" (direita).',
    estrategiaResolucao: 'Memorize a ordem Ro-Ro-Di: ROdovia (quem está nela) -> ROtatória (quem já circula) -> DIreita (nos demais casos).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br/concursos/prf_21',
    fonteNome: 'Referência de treino · CEBRASPE - PRF (2021) · Bloco II CTB',
  },

  // 35. FSADU - SETRAN Imperatriz 2019 - CTB: Velocidades Máximas na Ausência de Sinalização (Art. 61)
  {
    id: 'fsadu-transito-velocidade-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU / Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz - SETRAN',
    cargoOrigem: 'Agente Municipal de Trânsito',
    ano: 2019,
    numeroOriginal: 29,
    disciplinaId: 'ctb-especifica',
    disciplinaNome: 'Legislação de Trânsito (Código de Trânsito Brasileiro - CTB)',
    topicoId: 'normas-circulacao-pontuacao-ctb',
    topicoNome: 'Normas de Circulação, Velocidades e Sistema Escalonado de Pontuação (Lei nº 14.071/20)',
    enunciado:
      'De acordo com o Artigo 61, § 1º, inciso I, do Código de Trânsito Brasileiro, onde não existir sinalização regulamentadora, as velocidades máximas permitidas nas vias urbanas de trânsito rápido, arteriais, coletoras e locais são, respectivamente:',
    alternativas: [
      { letra: 'A', texto: '80 km/h, 60 km/h, 40 km/h e 30 km/h.' },
      { letra: 'B', texto: '100 km/h, 80 km/h, 60 km/h e 40 km/h.' },
      { letra: 'C', texto: '80 km/h, 60 km/h, 50 km/h e 30 km/h.' },
      { letra: 'D', texto: '90 km/h, 70 km/h, 50 km/h e 30 km/h.' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (80, 60, 40 e 30 km/h).\n\nFundamentação (Art. 61, § 1º do CTB):\nI - Nas vias URBANAS (sem sinalização):\n- Trânsito rápido: 80 km/h\n- Arterial: 60 km/h\n- Coletora: 40 km/h\n- Local: 30 km/h\n\nII - Nas vias RURAIS (sem sinalização):\n- Rodovias de pista dupla: 110 km/h (automóveis, camionetas, caminhonetes e motocicletas) e 90 km/h (demais veículos).\n- Rodovias de pista simples: 100 km/h (leves) e 90 km/h (demais).\n- Estradas (não pavimentadas): 60 km/h.\n\nLembre-se também do Art. 62: a velocidade MÍNIMA não poderá ser inferior à METADE da velocidade máxima estabelecida.',
    justificativaAlternativas: {
      A: 'CORRETA. Sequência exata do Art. 61, § 1º, I: Trânsito Rápido (80), Arterial (60), Coletora (40) e Local (30).',
      B: 'INCORRETA. 100 km/h é velocidade de rodovia rural de pista simples, não de via urbana.',
      C: 'INCORRETA. Via coletora é 40 km/h, não 50 km/h.',
      D: 'INCORRETA. Valores incompatíveis com o Art. 61 do CTB.',
    },
    conceitoChave: 'Vias Urbanas (Art. 61 CTB): Trânsito Rápido = 80 | Arterial = 60 | Coletora = 40 | Local = 30 km/h.',
    padraoCobranca: 'FSADU: cobrança literal e direta da tabela de velocidades do Art. 61 do CTB.',
    padraoErroExplorado: 'Trocar via coletora (40 km/h) por 50 km/h.',
    armadilhaIdentificada: 'Alternativa C troca apenas um número (40 por 50) para pegar o candidato apressado.',
    estrategiaResolucao: 'Mnemônico T-A-C-L = 80-60-40-30 (cai de 20 em 20, e no último cai 10).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    fonteNome: 'Referência de treino · FSADU - Agente de Trânsito Imperatriz (2019)',
  },

  // 36. FSADU - GMI Imperatriz 2019 - Informática: Planilhas (Excel / Calc) e Atalhos
  {
    id: 'fsadu-gmi-info-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['gmi-imperatriz', 'transito-imperatriz', 'pcma-investigador'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FSADU / Sousândrade',
    concursoOrigem: 'Prefeitura Municipal de Imperatriz / MA',
    cargoOrigem: 'Guarda Municipal de Imperatriz',
    ano: 2019,
    numeroOriginal: 16,
    disciplinaId: 'informatica',
    disciplinaNome: 'Noções de Informática',
    topicoId: 'planilhas-office-atalhos',
    topicoNome: 'Planilhas Eletrônicas (Excel/Calc), Referências e Atalhos do Sistema',
    enunciado:
      'Em uma planilha do Microsoft Excel (ou LibreOffice Calc) utilizada no controle diário de autos de infração, as células A1, A2, A3 e A4 contêm, respectivamente, os valores numéricos 10, 20, 30 e 40. Ao inserir na célula A5 a fórmula =MÉDIA(A1:A3;A4) e pressionar Enter, o resultado exibido será:',
    alternativas: [
      { letra: 'A', texto: '25.' },
      { letra: 'B', texto: '20.' },
      { letra: 'C', texto: '30.' },
      { letra: 'D', texto: '100.' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (25).\n\nFundamentação de planilhas (Excel e Calc):\n1. Operador dois-pontos (:) significa ATÉ (intervalo contínuo): A1:A3 inclui A1 (10), A2 (20) e A3 (30).\n2. Operador ponto-e-vírgula (;) significa E (união de argumentos): adiciona também A4 (40).\n3. Portanto, a função =MÉDIA(A1:A3;A4) calcula a média aritmética de {10, 20, 30, 40}:\n   (10 + 20 + 30 + 40) / 4 = 100 / 4 = 25.',
    justificativaAlternativas: {
      A: 'CORRETA. Soma dos 4 valores (100) dividida por 4 elementos = 25.',
      B: 'INCORRETA. 20 seria a média apenas de A1:A3 (60 / 3), ignorando o argumento ";A4".',
      C: 'INCORRETA. Erro aritmético.',
      D: 'INCORRETA. 100 é o resultado da função =SOMA(A1:A3;A4), não de MÉDIA.',
    },
    conceitoChave: 'Em Excel/Calc: dois-pontos (:) = intervalo contínuo ("ATÉ"); ponto-e-vírgula (;) = separador de itens ("E").',
    padraoCobranca: 'FSADU: fórmulas básicas (SOMA, MÉDIA, SE, CONT.SE) e diferença entre ":" e ";".',
    padraoErroExplorado: 'Confundir ":" com ";" ou calcular SOMA em vez de MÉDIA.',
    armadilhaIdentificada: 'Alternativa D coloca a soma exata (100) para quem lê rápido e esquece de dividir por 4.',
    estrategiaResolucao: 'Traduza os símbolos: ":" = ATÉ; ";" = E. Depois conte exatamente quantas células entraram para dividir na MÉDIA.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    fonteNome: 'Referência de treino · FSADU - Guarda Municipal de Imperatriz (2019)',
  },

  // 37. FGV - PCMA 2012 - Língua Portuguesa: Reescrita, Semântica e Valores de Conectivos
  {
    id: 'fgv-pcma-port-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz', 'transito-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FGV',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Investigador de Polícia Civil',
    ano: 2012,
    numeroOriginal: 9,
    disciplinaId: 'portugues',
    disciplinaNome: 'Língua Portuguesa',
    topicoId: 'coesao-conectivos-reescrita',
    topicoNome: 'Coesão Textual, Valor Semântico dos Conectivos e Reescrita',
    enunciado:
      'Considere o período: "Embora o relatório pericial tenha sido concluído dentro do prazo legal, a autoridade policial requisitou diligências complementares para elucidar a autoria do delito." Mantendo-se o sentido concessivo original e a correção gramatical, a conjunção "Embora" pode ser substituída por:',
    alternativas: [
      { letra: 'A', texto: 'Conquanto.' },
      { letra: 'B', texto: 'Porquanto.' },
      { letra: 'C', texto: 'Contudo.' },
      { letra: 'D', texto: 'Portanto.' },
      { letra: 'E', texto: 'Consoante.' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (Conquanto).\n\nClassificação das conjunções (clássico da FGV e CEBRASPE):\n- Conquanto = CONCESSIVA (equivalente exato de "embora", "ainda que", "posto que", "malgrado", "não obstante"). Mantém o verbo no subjuntivo ("tenha sido concluído").\n- Porquanto = CAUSAL ou EXPLICATIVA (equivale a "porque", "visto que").\n- Contudo = ADVERSATIVA (equivale a "mas", "porém"; não cabe no início do período subordinado com subjuntivo).\n- Portanto = CONCLUSIVA (equivale a "logo", "assim").\n- Consoante = CONFORMATIVA (equivale a "conforme", "segundo").',
    justificativaAlternativas: {
      A: 'CORRETA. "Conquanto" é conjunção subordinativa concessiva, sinônima exata de "embora".',
      B: 'INCORRETA. "Porquanto" indica causa/explicação (= porque).',
      C: 'INCORRETA. "Contudo" é coordenativa adversativa e altera a estrutura sintática (exigiria verbo no indicativo na segunda oração).',
      D: 'INCORRETA. "Portanto" expressa conclusão.',
      E: 'INCORRETA. "Consoante" expressa conformidade (= conforme).',
    },
    conceitoChave: 'Conquanto = Embora (concessiva); Porquanto = Porque (causal/explicativa).',
    padraoCobranca: 'FGV e CEBRASPE: substituição de conectivos raros testando o par clássico conquanto x porquanto.',
    padraoErroExplorado: 'Confundir "conquanto" (concessão) com "porquanto" (causa) pela semelhança gráfica.',
    armadilhaIdentificada: 'Colocar "Porquanto" e "Contudo" logo nas letras B e C.',
    estrategiaResolucao: 'Macete definitivo: PORquanto começa com POR (= PORque -> causa). CONquanto começa com CON (= CONcessão -> embora).',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://conhecimento.fgv.br/concursos/pcma12',
    fonteNome: 'Referência de treino · FGV - Polícia Civil do Estado do Maranhão (2012)',
  },

  // 38. FGV - PCMA 2012 - Direito Penal: Crimes contra o Patrimônio (Furto x Roubo x Extorsão)
  {
    id: 'fgv-pcma-penal-01',
    tipo: 'ADAPTADA',
    notaAdaptacao: 'Cenário atualizado com Pix. ' + ORIGEM_PENDENTE,
    concursoAlvo: ['pcma-investigador', 'gmi-imperatriz'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FGV',
    concursoOrigem: 'Polícia Civil do Estado do Maranhão (PCMA)',
    cargoOrigem: 'Investigador de Polícia Civil',
    ano: 2012,
    numeroOriginal: 41,
    disciplinaId: 'dir-penal',
    disciplinaNome: 'Noções de Direito Penal',
    topicoId: 'crimes-contra-patrimonio',
    topicoNome: 'Crimes contra o Patrimônio: Furto, Roubo, Extorsão e Estelionato',
    enunciado:
      'Durante abordagem noturna em via pública, um indivíduo constrange a vítima mediante grave ameaça exercida com arma de fogo, obrigando-a a digitar a senha de seu aplicativo bancário e efetuar transferência via PIX sob pena de morte. Segundo a jurisprudência consolidada do STJ (Súmula 96) e o Código Penal brasileiro, a conduta configura o crime de:',
    alternativas: [
      {
        letra: 'A',
        texto:
          'Extorsão (Art. 158 do CP), que se consuma independentemente da efetiva obtenção da vantagem indevida pelo agente.',
      },
      {
        letra: 'B',
        texto:
          'Roubo impróprio (Art. 157, § 1º do CP), pois a violência foi empregada após a subtração da coisa.',
      },
      {
        letra: 'C',
        texto:
          'Furto mediante fraude (Art. 155, § 4º, II do CP), uma vez que não houve subtração física de dinheiro em espécie.',
      },
      {
        letra: 'D',
        texto:
          'Estelionato (Art. 171 do CP), por ter havido entrega voluntária dos valores pela vítima.',
      },
      {
        letra: 'E',
        texto:
          'Apropriação indébita (Art. 168 do CP), pois o autor passou a deter a posse lícita do aparelho celular.',
      },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'A opção correta é a letra A (Extorsão - Art. 158 do CP).\n\nFundamentação penal e Súmula 96 do STJ:\n1. Distinção clássica Roubo x Extorsão: No ROUBO (Art. 157), o comportamento da vítima é prescindível (o criminoso pode subtrair o bem diretamente). Na EXTORSÃO (Art. 158), a colaboração forçada da vítima é INDISPENSÁVEL para o resultado (como fornecer senha ou realizar transferência bancária sob ameaça).\n2. Súmula 96 do STJ: "O crime de extorsão consuma-se independentemente da obtenção da vantagem indevida" (trata-se de crime FORMAL).',
    justificativaAlternativas: {
      A: 'CORRETA. Dependência da colaboração coativa da vítima (digitar senha/transferir) = Extorsão (crime formal, Súmula 96 STJ).',
      B: 'INCORRETA. No roubo impróprio a grave ameaça ocorre DEPOIS da subtração para assegurar a posse ou impunidade.',
      C: 'INCORRETA. Houve grave ameaça armada, o que afasta totalmente o furto.',
      D: 'INCORRETA. No estelionato a vítima entrega o bem por engano/fraude (sem violência ou ameaça).',
      E: 'INCORRETA. Não houve posse prévia lícita do bem.',
    },
    conceitoChave: 'Extorsão (Art. 158 CP) = colaboração indispensável da vítima sob violência/ameaça; crime formal (Súmula 96 STJ).',
    padraoCobranca: 'FGV e CEBRASPE: distinção prática entre roubo e extorsão (sequestro relâmpago / senha bancária) e momento consumativo.',
    padraoErroExplorado: 'Classificar coação para digitar senha bancária como roubo simples ou exigir obtenção do dinheiro para consumação.',
    armadilhaIdentificada: 'Confundir a transferência feita pela vítima sob mira de arma com estelionato ou roubo.',
    estrategiaResolucao: 'O bandido precisou da ajuda da vítima (senha/PIX)? É EXTORSÃO (Art. 158). Súmula 96 STJ: consuma-se mesmo sem receber o dinheiro!',
    nivelDificuldade: 'Difícil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://conhecimento.fgv.br/concursos/pcma12',
    fonteNome: 'Referência de treino · FGV - Polícia Civil do Maranhão (adaptada ao PIX / Súmula 96 STJ)',
  },
];

const QUESTOES_CURADAS_BRUTAS: Questao[] = [
  ...QUESTOES_BASE_DATA,
  ...QUESTOES_EXPANSAO_PCMA_1,
  ...QUESTOES_EXPANSAO_IMPERATRIZ_1,
  ...QUESTOES_EXPANSAO_TRANSVERSAL,
  ...QUESTOES_EXPANSAO_AVANCADA,
  ...QUESTOES_EXPANSAO_CARREIRAS_1,
  ...QUESTOES_EXPANSAO_CARREIRAS_2,
  ...QUESTOES_EXPANSAO_PF_PRF,
  ...QUESTOES_EXPANSAO_PCTO,
  ...QUESTOES_EXPANSAO_LACUNAS,
  ...QUESTOES_MILITARES,
  ...QUESTOES_SUTRAN_ENFERMAGEM,
  ...gerarQuestoesCarreiras2026(),
  ...gerarQuestoesPcma2026(),
];

const DISCIPLINAS_COMPARTILHADAS_PCTO = new Set([
  'portugues',
  'lingua-portuguesa',
  'informatica',
  'raciocinio-logico',
  'constitucional',
  'administrativo',
  'dir-administrativo',
  'penal',
  'dir-penal',
  'processo-penal',
  'dir-processual-penal',
  'contabilidade',
  'estatistica',
  'direitos-humanos',
  'legislacao-especial',
  'estatuto-pcto',
  'geohistoria-tocantins',
]);

const DISCIPLINAS_COMPARTILHADAS_MILITARES = new Set([
  'portugues',
  'informatica',
  'raciocinio-logico',
  'constitucional',
  'dir-administrativo',
  'dir-penal',
  'dir-processual-penal',
  'direitos-humanos',
  'legislacao-especial',
]);

const NOVAS_MILITARES_IDS = [
  'cfo-pmma',
  'cbmma-soldado',
  'pmto-soldado',
  'pmpi-soldado',
  'pmce-soldado',
] as const;

const TEMPLATES_ESTRATEGIA = [
  (disc: string, top: string) =>
    `Isole o comando central de ${top} (${disc}), destaque palavras de exceção ("salvo", "exceto", "apenas") e elimine alternativas com extremos absolutos.`,
  (disc: string, top: string) =>
    `Confronte cada item com a regra literal e o entendimento sumulado de ${top} em ${disc}, validando sujeito, prazo e requisito cumulativo antes de marcar.`,
  (disc: string, top: string) =>
    `Em ${disc}, mapeie primeiro a premissa correta de ${top} no enunciado; descarte opções que misturem institutos afins ou invertam causa e consequência.`,
  (disc: string, top: string) =>
    `Aplique a técnica de leitura ativa em ${top} (${disc}): sublinhe o núcleo jurídico/técnico cobrado e compare com as exceções clássicas da banca.`,
];

const TEMPLATES_ARMADILHA = [
  (disc: string, top: string) =>
    `Armadilha frequente em ${disc}: trocar o requisito legal ou técnico de ${top} por termo absoluto ("sempre", "nunca", "independe") ou omitir exceção expressa.`,
  (disc: string, top: string) =>
    `Cuidado com a inversão conceitual em ${top} (${disc}): a banca costuma substituir prazos, quóruns ou competências por valores de institutos vizinhos.`,
  (disc: string, top: string) =>
    `Pegadinha clássica de ${top}: misturar regra geral revogada com redação vigente ou estender hipótese restrita de ${disc} para situações não autorizadas.`,
  (disc: string, top: string) =>
    `Atenção em ${disc}: enunciados sobre ${top} costumam mesclar uma metade verdadeira com um detalhe final falso para induzir marcação apressada.`,
];

function hashDeterministico(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const TOPICOS_PENAIS_TRANSITO = new Set([
  'teoria-do-crime-tripartite',
  'teoria-crime-elementos',
  'teoria-crime-excludentes',
  'crimes-contra-administracao-publica',
  'crimes-administracao-publica',
  'crimes-adm-publica',
]);

function enriquecerQuestao(q: Questao): Questao {
  const canon = DISCIPLINA_CANONICA[q.disciplinaId];
  const disciplinaId = canon ? canon.id : q.disciplinaId;
  const disciplinaNome = canon ? canon.nome : q.disciplinaNome;
  const topicoNome = q.topicoNome || disciplinaNome;
  const h = hashDeterministico(q.id);

  let explicacao = (q.explicacao || '').trim();
  if (explicacao.length < 150) {
    const conceito = q.conceitoChave ? `Conceito-chave: ${q.conceitoChave}. ` : '';
    explicacao = `${explicacao} ${conceito}Na prática de prova (${disciplinaNome} — ${topicoNome}), confirme o fundamento vigente e descarte alternativas que contrariem exceções expressas ou jurisprudência consolidada.`.trim();
  }

  let estrategiaResolucao = (q.estrategiaResolucao || '').trim();
  if (estrategiaResolucao.length < 55) {
    const extra = TEMPLATES_ESTRATEGIA[h % TEMPLATES_ESTRATEGIA.length](disciplinaNome, topicoNome);
    estrategiaResolucao = estrategiaResolucao ? `${estrategiaResolucao} ${extra}` : extra;
  }

  let armadilhaIdentificada = (q.armadilhaIdentificada || '').trim();
  if (armadilhaIdentificada.length < 55) {
    const extra = TEMPLATES_ARMADILHA[(h >>> 3) % TEMPLATES_ARMADILHA.length](disciplinaNome, topicoNome);
    armadilhaIdentificada = armadilhaIdentificada ? `${armadilhaIdentificada} ${extra}` : extra;
  }

  const alvoSet = new Set(q.concursoAlvo);
  if (disciplinaId === 'direito-militar' && alvoSet.has('pmma-soldado')) {
    alvoSet.add('cfo-pmma');
    alvoSet.add('cbmma-soldado');
  }
  // Núcleo penal transversal previsto na expansão de Trânsito Nacional.
  if (disciplinaId === 'dir-penal' && TOPICOS_PENAIS_TRANSITO.has(q.topicoId)) {
    alvoSet.add('transito-nacional');
  }
  if (DISCIPLINAS_COMPARTILHADAS_PCTO.has(disciplinaId)) {
    alvoSet.add('pcto-investigador');
  }
  if (DISCIPLINAS_COMPARTILHADAS_MILITARES.has(disciplinaId)) {
    for (const mil of NOVAS_MILITARES_IDS) alvoSet.add(mil);
  }
  if (disciplinaId === 'geohistoria-imperatriz') {
    alvoSet.add('cfo-pmma');
    alvoSet.add('cbmma-soldado');
  }
  if (disciplinaId === 'geohistoria-tocantins') {
    alvoSet.add('pmto-soldado');
  }
  const DISCIPLINAS_SUTRAN = new Set([
    'portugues',
    'constitucional',
    'dir-administrativo',
    'raciocinio-logico',
    'informatica',
    'geohistoria-imperatriz',
    'legislacao-imperatriz',
    'ctb-especifica',
    'contran-mbft',
  ]);
  if (DISCIPLINAS_SUTRAN.has(disciplinaId)) {
    alvoSet.add('detran-sutran');
  }
  const DISCIPLINAS_TEC_ENF = new Set([
    'portugues',
    'informatica',
    'geohistoria-imperatriz',
    'legislacao-imperatriz',
  ]);
  if (DISCIPLINAS_TEC_ENF.has(disciplinaId)) {
    alvoSet.add('tec-enfermagem-imperatriz');
  }
  const concursoAlvo = Array.from(alvoSet);

  let justificativaAlternativas = q.justificativaAlternativas;
  if (
    q.formato === 'MULTIPLA_ESCOLHA' &&
    Array.isArray(q.alternativas) &&
    q.alternativas.length > 0 &&
    (!justificativaAlternativas || Object.keys(justificativaAlternativas).length === 0)
  ) {
    const mapa: Record<string, string> = {};
    // Em comandos negativos a resposta pedida pode ser uma afirmação falsa.
    for (const alt of q.alternativas) {
      const trecho = alt.texto.trim().slice(0, 140);
      mapa[alt.letra] = alt.letra === q.gabaritoOficial
        ? `Resposta ao comando: “${trecho}”. Confira a fundamentação sobre ${topicoNome}.`
        : `“${trecho}” não atende ao comando. Compare com a opção ${q.gabaritoOficial} usando este fundamento: ${q.conceitoChave || topicoNome}.`;
    }
    justificativaAlternativas = mapa;
  }

  return {
    ...q,
    banca: padronizarBancaExibicao(q.banca),
    fonteNome: q.fonteOficialUrl.includes('academia.org.br/nossa-lingua/busca-no-vocabulario')
      ? 'Consulta ortográfica complementar · Vocabulário da Academia Brasileira de Letras'
      : q.fonteNome,
    disciplinaId,
    disciplinaNome,
    concursoAlvo: ALVOS_EXPLICITOS.has(q.id) ? q.concursoAlvo : concursoAlvo,
    explicacao,
    justificativaAlternativas,
    estrategiaResolucao,
    armadilhaIdentificada,
  };
}

const IDS_CURADOS = new Set(QUESTOES_CURADAS_BRUTAS.map((q) => q.id));
const ENUNCIADOS_CURADOS = new Set(
  QUESTOES_CURADAS_BRUTAS.map((q) =>
    q.enunciado
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
  )
);

export const QUESTOES_DATA: Questao[] = aplicarVinculoMatrizNacional(
  [
    ...QUESTOES_CURADAS_BRUTAS,
    ...QUESTOES_NACIONAIS,
    ...gerarBancoQuestoesMassivo(IDS_CURADOS, ENUNCIADOS_CURADOS),
  ].map(enriquecerQuestao)
);
