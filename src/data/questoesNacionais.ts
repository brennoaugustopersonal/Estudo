import type { Questao, ConcursoId } from '../types';
import { ESTADOS_BRASIL_META } from './brasilEstados';

const TODOS_PM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => (e.pmExistenteId || `pm${e.ufLower}-soldado`) as ConcursoId
);
const TODOS_CBM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => (e.cbmExistenteId || `cbm${e.ufLower}-soldado`) as ConcursoId
);
const TODOS_CFO_PM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => (e.cfoPmExistenteId || `cfo-pm${e.ufLower}`) as ConcursoId
);
const TODOS_CFO_CBM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => `cfo-cbm${e.ufLower}` as ConcursoId
);
const TODOS_PP: ConcursoId[] = [
  'policia-penal',
  ...ESTADOS_BRASIL_META.map((e) => `pp-${e.ufLower}` as ConcursoId),
];
const TODOS_FFAA: ConcursoId[] = [
  'esa-sargento',
  'eear-sargento',
  'espcex-cadete',
  'cfn-fuzileiro',
];

const PM_POR_REGIAO = (regiao: string): ConcursoId[] =>
  ESTADOS_BRASIL_META.filter((e) => e.regiao === regiao).flatMap((e) => [
    (e.pmExistenteId || `pm${e.ufLower}-soldado`) as ConcursoId,
    (e.cfoPmExistenteId || `cfo-pm${e.ufLower}`) as ConcursoId,
  ]);

const TODOS_MILITARES_ESTADUAIS: ConcursoId[] = [
  ...TODOS_PM,
  ...TODOS_CBM,
  ...TODOS_CFO_PM,
  ...TODOS_CFO_CBM,
];

/**
 * Pack curado de questões comentadas e inéditas para a Expansão Nacional:
 * - Forças Armadas (ESA, EEAR, EsPCEx, CFN)
 * - Polícia Rodoviária Federal (PRF)
 * - Corpos de Bombeiros (APH, Combate a Incêndio, Defesa Civil, Física/Química)
 * - Polícias Penais Estaduais (LEP, RDD, Regras de Mandela/Bangkok, EC 104/19)
 * - PMs / CFOs Estaduais (Lei 14.751/23, Lei 13.967/19, CPM/CPPM, estatutos regionais)
 */
export const QUESTOES_NACIONAIS: Questao[] = [
  // ===================== FORÇAS ARMADAS — ESTATUTO & RDE =====================
  {
    id: 'nac-ffaa-est-01',
    tipo: 'INEDITA',
    concursoAlvo: [...TODOS_FFAA, ...TODOS_CFO_PM.slice(0, 6)],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'DECEx / Exército',
    concursoOrigem: 'Simulado Nacional — Estatuto dos Militares',
    cargoOrigem: 'Sargento / Cadete das Forças Armadas',
    ano: 2026,
    numeroOriginal: 1,
    disciplinaId: 'direito-militar',
    disciplinaNome: 'Direito Militar',
    topicoId: 'estatuto-militares-6880',
    topicoNome: 'Estatuto dos Militares (Lei 6.880/1980)',
    enunciado:
      'Segundo a Lei nº 6.880/1980 (Estatuto dos Militares), a hierarquia militar e a disciplina constituem a base institucional das Forças Armadas. Assinale a alternativa correta sobre esses pilares.',
    alternativas: [
      { letra: 'A', texto: 'A hierarquia é a rigorosa observância e o acatamento integral das leis e regulamentos, enquanto a disciplina é a ordenação da autoridade em níveis diferentes.' },
      { letra: 'B', texto: 'A hierarquia é a ordenação da autoridade em níveis diferentes, dentro da estrutura das Forças Armadas, sendo o respeito à hierarquia consubstanciado no espírito de acatamento à sequência de autoridade.' },
      { letra: 'C', texto: 'A autoridade e a responsabilidade decrescem com o grau hierárquico, cabendo maior responsabilidade aos praças mais modernos.' },
      { letra: 'D', texto: 'Em tempo de paz, a disciplina militar dispensa o cumprimento das ordens emitidas por superiores quando houver divergência técnica do subordinado.' },
      { letra: 'E', texto: 'A precedência entre militares da ativa do mesmo grau hierárquico é definida exclusivamente pela idade cronológica do militar.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A letra B reproduz com precisão o art. 14, § 1º, da Lei nº 6.880/1980 (Estatuto dos Militares). Hierarquia é a ordenação da autoridade em níveis diferentes dentro da estrutura das Forças Armadas, feita por postos (oficiais) e graduações (praças). Já a disciplina (art. 14, § 2º) é a rigorosa observância e o acatamento integral das leis, regulamentos, normas e disposições que fundamentam o organismo militar. A letra A inverte os dois conceitos clássicos. A letra C erra porque autoridade e responsabilidade crescem com o grau hierárquico (art. 14, § 1º). A letra D viola o dever de obediência (salvo ordem manifestamente criminosa). A letra E erra porque a precedência no mesmo grau se dá pela antiguidade no posto ou graduação (art. 17).',
    conceitoChave: 'Diferença legal entre Hierarquia (ordenação da autoridade) e Disciplina (acatamento às normas) no art. 14 da Lei 6.880/80.',
    padraoCobranca: 'Literalidade do Estatuto dos Militares com inversão conceitual entre hierarquia e disciplina.',
    padraoErroExplorado: 'Trocar as definições dos §§ 1º e 2º do art. 14 ou confundir antiguidade com idade.',
    armadilhaIdentificada: 'A alternativa A mantém redação técnica perfeita, mas inverte propositalmente os rótulos de hierarquia e disciplina.',
    estrategiaResolucao: 'Memorize: H = Hierarquia = Escada/Ordenação de autoridade; D = Disciplina = Deveres/Acatamento às leis e regulamentos.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l6880.htm',
    fonteNome: 'Lei nº 6.880/1980 — Estatuto dos Militares',
  },
  {
    id: 'nac-ffaa-rde-02',
    tipo: 'INEDITA',
    concursoAlvo: [...TODOS_FFAA],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'DECEx / Exército',
    concursoOrigem: 'Simulado Nacional — RDE',
    cargoOrigem: 'Sargento / Oficial (Exército)',
    ano: 2026,
    numeroOriginal: 2,
    disciplinaId: 'direito-militar',
    disciplinaNome: 'Direito Militar',
    topicoId: 'rde-decreto-4346',
    topicoNome: 'Regulamento Disciplinar do Exército (RDE)',
    enunciado:
      'De acordo com o Regulamento Disciplinar do Exército (Decreto nº 4.346/2002) e a Constituição Federal (art. 5º, LXI), assinale a alternativa correta acerca das transgressões disciplinares e punições nas Forças Armadas.',
    alternativas: [
      { letra: 'A', texto: 'A Lei nº 13.967/2019 extinguiu a prisão administrativa disciplinar tanto para as Polícias Militares estaduais quanto para o Exército, Marinha e Aeronáutica.' },
      { letra: 'B', texto: 'As transgressões disciplinares nas Forças Armadas classificam-se em leves, médias e graves, admitindo-se punição privativa de liberdade nos termos da exceção constitucional do art. 5º, LXI.' },
      { letra: 'C', texto: 'Toda transgressão disciplinar constitui automaticamente crime propriamente militar sujeito ao julgamento pela Justiça Militar da União.' },
      { letra: 'D', texto: 'A punição disciplinar pode ser aplicada sem contraditório e ampla defesa sempre que a falta for presenciada pelo comandante da unidade.' },
      { letra: 'E', texto: 'Advertência e repreensão são as únicas punições previstas no RDE para praças com mais de dois anos de serviço.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A alternativa B está correta. No RDE (Decreto nº 4.346/2002), as transgressões disciplinares dividem-se em leves, médias e graves (art. 21), e as punições disciplinares abrangem advertência, impedimento disciplinar, repreensão, detenção disciplinar, prisão disciplinar e licenciamento/exclusão a bem da disciplina. Ponto decisivo de prova: a Lei nº 13.967/2019 alterou o Decreto-Lei 667/69, extinguindo a prisão administrativa disciplinar apenas para as PMs e CBMs estaduais/distritais — ela NÃO revogou o RDE das Forças Armadas (Exército, Marinha e Aeronáutica), que seguem amparadas pelo art. 5º, LXI, da CF/88. Também é obrigatório assegurar contraditório e ampla defesa (art. 5º, LV, CF) antes de aplicar a punição disciplinar.',
    conceitoChave: 'Diferença crucial: Lei 13.967/2019 atingiu PMs/CBMs, mas NÃO aboliu detenção/prisão disciplinar nas Forças Armadas (RDE).',
    padraoCobranca: 'Comparação entre regime disciplinar federal (FFAA) e estadual (PM/CBM).',
    padraoErroExplorado: 'Estender indevidamente a proibição da Lei 13.967/2019 às Forças Armadas.',
    armadilhaIdentificada: 'A alternativa A mistura uma atualização legislativa verdadeira (Lei 13.967/19) com alcance falso (Forças Armadas).',
    estrategiaResolucao: 'Lembre-se: PM/CBM = DL 667/69 (sem prisão disciplinar); Forças Armadas = RDE/RDM/RDAer (mantém previsão legal).',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/decreto/2002/d4346.htm',
    fonteNome: 'Decreto nº 4.346/2002 — Regulamento Disciplinar do Exército',
  },

  // ===================== FORÇAS ARMADAS — MATEMÁTICA, FÍSICA, QUÍMICA, INGLÊS, HIST/GEO =====================
  {
    id: 'nac-ffaa-mat-01',
    tipo: 'INEDITA',
    concursoAlvo: [...TODOS_FFAA, ...TODOS_CFO_PM, ...TODOS_CFO_CBM],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'DECEx / Exército',
    concursoOrigem: 'Simulado Nacional — ESA / EsPCEx / EEAR',
    cargoOrigem: 'Sargento / Cadete / Oficial',
    ano: 2026,
    numeroOriginal: 3,
    disciplinaId: 'matematica-militar',
    disciplinaNome: 'Matemática Militar',
    topicoId: 'logaritmos-funcoes',
    topicoNome: 'Logaritmos e Funções Exponenciais',
    enunciado:
      'Um pelotão de comunicações analisa o alcance de sinal descrito por f(x) = log₂(x - 3) + log₂(x + 1). O valor real de x pertencente ao domínio dessa função que satisfaz f(x) = 5 é:',
    alternativas: [
      { letra: 'A', texto: 'x = 5' },
      { letra: 'B', texto: 'x = 7' },
      { letra: 'C', texto: 'x = -5' },
      { letra: 'D', texto: 'x = 9' },
      { letra: 'E', texto: 'x = 6' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'Primeiro verificamos a condição de existência (domínio) dos logaritmos: x - 3 > 0 e x + 1 > 0, logo x > 3. Em seguida, aplicamos a propriedade do logaritmo do produto: log₂[(x - 3)(x + 1)] = 5. Convertendo para a forma exponencial: (x - 3)(x + 1) = 2⁵ = 32. Desenvolvendo: x² - 2x - 3 = 32 ⇒ x² - 2x - 35 = 0. Fatorando: (x - 7)(x + 5) = 0. As raízes algébricas são x = 7 e x = -5. Como a condição de existência exige x > 3, descartamos x = -5 e concluímos que a única solução válida é x = 7. Substituindo para conferir: log₂(4) + log₂(8) = 2 + 3 = 5. Gabarito: B.',
    conceitoChave: 'Propriedade log(a) + log(b) = log(a·b) combinada com checagem obrigatória da condição de existência (logaritmando > 0).',
    padraoCobranca: 'Equação logarítmica que produz uma raiz negativa/inválida como distrator.',
    padraoErroExplorado: 'Esquecer a condição de existência x > 3 ou errar o cálculo de 2⁵.',
    armadilhaIdentificada: 'A raiz x = -5 resolve a equação quadrática, mas zera/negativa os logaritmandos e deve ser eliminada imediatamente.',
    estrategiaResolucao: 'Antes de resolver qualquer equação logarítmica, escreva o domínio à direita; ao final, risque as raízes que o violarem.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://esa.eb.mil.br',
    fonteNome: 'Caderno Inédito MetaConcursos — Padrão ESA/EEAR/EsPCEx',
  },
  {
    id: 'nac-ffaa-fis-01',
    tipo: 'INEDITA',
    concursoAlvo: ['eear-sargento', 'espcex-cadete', 'prf-policial', ...TODOS_CBM, ...TODOS_CFO_CBM],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'DEPENS / FAB',
    concursoOrigem: 'Simulado Nacional — EEAR / EsPCEx / CBM / PRF',
    cargoOrigem: 'Sargento FAB / Cadete / Bombeiro / PRF',
    ano: 2026,
    numeroOriginal: 4,
    disciplinaId: 'fisica-militar',
    disciplinaNome: 'Física Militar',
    topicoId: 'cinematica-frenagem',
    topicoNome: 'Cinemática e Frenagem (MRUV)',
    enunciado:
      'Uma viatura trafega em linha reta a 72 km/h quando o condutor aciona os freios, imprimindo desaceleração constante de módulo 4 m/s² até a parada completa. A distância percorrida pela viatura durante a frenagem é igual a:',
    alternativas: [
      { letra: 'A', texto: '25 m' },
      { letra: 'B', texto: '40 m' },
      { letra: 'C', texto: '50 m' },
      { letra: 'D', texto: '100 m' },
      { letra: 'E', texto: '648 m' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'O primeiro passo obrigatório é converter a velocidade inicial para o Sistema Internacional (SI): 72 km/h ÷ 3,6 = 20 m/s. Como a viatura para completamente, a velocidade final é v = 0 m/s e a aceleração é a = -4 m/s². Aplicando a equação de Torricelli: v² = v₀² + 2·a·ΔS ⇒ 0² = 20² + 2·(-4)·ΔS ⇒ 0 = 400 - 8·ΔS ⇒ 8·ΔS = 400 ⇒ ΔS = 50 metros. Note que se o candidato esquecesse de converter km/h para m/s chegaria a 72²/8 = 648 m (armadilha da letra E). Se esquecesse o fator 2 em Torricelli, marcaria 100 m (armadilha da letra D). Gabarito: C.',
    conceitoChave: 'Conversão km/h → m/s (dividir por 3,6) e aplicação direta da Equação de Torricelli (v² = v₀² + 2aΔS).',
    padraoCobranca: 'Problema clássico de frenagem cobrado em EEAR, EsPCEx e PRF (cinemática de sinistros).',
    padraoErroExplorado: 'Misturar unidades (km/h com m/s²) ou esquecer o fator 2 da equação de Torricelli.',
    armadilhaIdentificada: 'A alternativa E (648 m) resulta de substituir 72 diretamente sem dividir por 3,6; a alternativa D (100 m) esquece o 2 de 2aΔS.',
    estrategiaResolucao: 'Regra de ouro em cinemática militar/PRF: converta toda velocidade para m/s antes de escrever a primeira fórmula.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://ingresso.eear.aer.mil.br',
    fonteNome: 'Caderno Inédito MetaConcursos — Padrão EEAR/PRF',
  },
  {
    id: 'nac-ffaa-qui-01',
    tipo: 'INEDITA',
    concursoAlvo: ['espcex-cadete', ...TODOS_CBM, ...TODOS_CFO_CBM],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'DECEx / VUNESP',
    concursoOrigem: 'Simulado Nacional — EsPCEx / Bombeiros',
    cargoOrigem: 'Cadete / Bombeiro Militar',
    ano: 2026,
    numeroOriginal: 5,
    disciplinaId: 'quimica-militar',
    disciplinaNome: 'Química Militar',
    topicoId: 'combustao-estequiometria',
    topicoNome: 'Combustão Completa vs Incompleta e CO',
    enunciado:
      'Em um incêndio em ambiente confinado com baixa disponibilidade de oxigênio, a combustão do metano (CH₄) ocorre de forma incompleta. Sobre esse fenômeno e os riscos ao socorrista, assinale a alternativa correta.',
    alternativas: [
      { letra: 'A', texto: 'A combustão incompleta produz exclusivamente gás carbônico (CO₂) e vapor d’água, sendo totalmente inofensiva.' },
      { letra: 'B', texto: 'A escassez de oxigênio favorece a formação de monóxido de carbono (CO), gás tóxico e inflamável que apresenta alta afinidade pela hemoglobina (carboxi-hemoglobina).' },
      { letra: 'C', texto: 'A reação de combustão é endotérmica (absorve calor do ambiente), reduzindo a temperatura do compartimento.' },
      { letra: 'D', texto: 'Em qualquer incêndio, basta abrir janelas amplamente sem ventilação controlada, pois o oxigênio adicional sempre reduz o risco de backdraft.' },
      { letra: 'E', texto: 'A fuligem formada corresponde a nitrogênio líquido condensado pela alta pressão do local.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A combustão completa de hidrocarbonetos gera CO₂ + H₂O com liberação máxima de calor. Quando há insuficiência de comburente (O₂), típico de incêndios em compartimentos fechados, ocorre combustão incompleta formando monóxido de carbono (CO) e/ou carbono elementar (fuligem), além de H₂O. O CO é altamente perigoso por dois motivos clássicos de prova de EsPCEx e CBM: (1) é tóxico, pois se liga à hemoglobina com afinidade muito superior à do O₂, formando carboxi-hemoglobina e impedindo o transporte de oxigênio; e (2) é inflamável, podendo causar explosão ambiental (backdraft) se houver entrada súbita de oxigênio (razão pela qual a letra D está perigosamente errada). Toda combustão é exotérmica (ΔH < 0).',
    conceitoChave: 'Combustão incompleta em ambiente confinado gera CO (tóxico + inflamável) e risco de backdraft.',
    padraoCobranca: 'Integração entre estequiometria/termoquímica e segurança operacional de bombeiros.',
    padraoErroExplorado: 'Confundir combustão completa (CO₂) com incompleta (CO/C) e sinal de entalpia (exotérmica).',
    armadilhaIdentificada: 'A alternativa D inverte o conceito físico do fenômeno backdraft (entrada súbita de oxigênio provoca ignição explosiva).',
    estrategiaResolucao: 'Associe: Pouco O₂ → CO (venenoso + explode) + fuligem; Combustão sempre libera calor (ΔH < 0, exotérmica).',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://espcex.eb.mil.br',
    fonteNome: 'Caderno Inédito MetaConcursos — Padrão EsPCEx/CBM',
  },
  {
    id: 'nac-ffaa-ing-01',
    tipo: 'INEDITA',
    concursoAlvo: ['esa-sargento', 'eear-sargento', 'espcex-cadete', 'prf-policial'],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'DEPENS / FAB',
    concursoOrigem: 'Simulado Nacional — Língua Inglesa Militar',
    cargoOrigem: 'Sargento / Cadete / PRF',
    ano: 2026,
    numeroOriginal: 6,
    disciplinaId: 'direito-militar',
    disciplinaNome: 'Língua Inglesa & Base Militar',
    topicoId: 'ingles-modal-false-cognate',
    topicoNome: 'Inglês Instrumental (Modal Verbs & Cognatos)',
    enunciado:
      'Read the sentence: "During night patrol, officers ____ verify whether the perimeter is secure before entering. Actually, the alarm was only a minor sensor fault." Choose the option that correctly fills the blank and translates the highlighted adverb "Actually":',
    alternativas: [
      { letra: 'A', texto: 'must / atualmente' },
      { letra: 'B', texto: 'must / na verdade' },
      { letra: 'C', texto: 'might not / atualmente' },
      { letra: 'D', texto: 'used to / brevemente' },
      { letra: 'E', texto: 'should not / de fato atual' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A questão cobra dois tópicos clássicos das provas de Inglês da ESA, EEAR e EsPCEx: (1) Modal Verbs de obrigação/dever: o contexto de segurança operacional exige "must" (devem obrigatoriamente verificar se o perímetro está seguro antes de entrar); (2) False Cognates (falsos cognatos): "actually" NÃO significa "atualmente" (que em inglês é "currently" ou "nowadays"), mas sim "na verdade / de fato / realmente". Portanto, "must / na verdade" (letra B) é a única resposta correta.',
    conceitoChave: 'Modal verb de obrigação ("must") e falso cognato clássico ("actually" = na verdade vs "currently" = atualmente).',
    padraoCobranca: 'Lacuna com modal verb combinada com vocabulário de falso cognato.',
    padraoErroExplorado: 'Traduzir "actually" como "atualmente" por semelhança gráfica com o português.',
    armadilhaIdentificada: 'A alternativa A acerta o modal verb "must", mas captura quem cai no falso cognato "actually = atualmente".',
    estrategiaResolucao: 'Revise a lista de ouro de false friends militares: actually (na verdade), pretend (fingir), push (empurrar), parents (pais).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://ingresso.eear.aer.mil.br',
    fonteNome: 'Caderno Inédito MetaConcursos — Padrão ESA/EEAR/EsPCEx',
  },
  {
    id: 'nac-ffaa-geohist-01',
    tipo: 'INEDITA',
    concursoAlvo: ['esa-sargento', 'espcex-cadete', ...TODOS_CFO_PM],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'DECEx / Exército',
    concursoOrigem: 'Simulado Nacional — História e Geografia do Brasil',
    cargoOrigem: 'Sargento / Cadete / Oficial',
    ano: 2026,
    numeroOriginal: 7,
    disciplinaId: 'geohistoria-militar',
    disciplinaNome: 'História e Geografia Militar',
    topicoId: 'feb-brasil-republica',
    topicoNome: 'Força Expedicionária Brasileira (FEB) e Era Vargas',
    enunciado:
      'No contexto da Segunda Guerra Mundial e do governo Getúlio Vargas, a participação militar do Brasil no teatro de operações europeu por meio da Força Expedicionária Brasileira (FEB) ficou marcada por:',
    alternativas: [
      { letra: 'A', texto: 'Atuação nas ilhas do Pacífico Sul, combatendo ao lado da Marinha Imperial do Japão.' },
      { letra: 'B', texto: 'Integração ao V Exército dos Estados Unidos na campanha da Itália, com destaque para a tomada de Monte Castello em fevereiro de 1945.' },
      { letra: 'C', texto: 'Envio exclusivo de médicos civis sem participação de tropas combatentes ou da Força Aérea Brasileira.' },
      { letra: 'D', texto: 'Neutralidade armada permanente até o final do conflito, sem nenhum confronto terrestre ou aéreo.' },
      { letra: 'E', texto: 'Desembarque principal na Normandia (Dia D) sob comando britânico em junho de 1944.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A Força Expedicionária Brasileira (FEB), comandada pelo Marechal Mascarenhas de Moraes, foi enviada em 1944 para combater na Itália, integrada ao V Exército norte-americano (general Mark Clark). Sua vitória mais emblemática ocorreu em 21 de fevereiro de 1945, com a conquista de Monte Castello, além das tomadas de Castelnuovo, Montese e a rendição da 148ª Divisão Alemã em Fornovo di Taro. A Força Aérea Brasileira (FAB) também atuou bravamente com o 1º Grupo de Aviação de Caça ("Senta a Pua!"). A atuação brasileira na Europa evidenciou a contradição de lutar contra o fascismo enquanto o país vivia a ditadura do Estado Novo, contribuindo para o fim do regime em 1945.',
    conceitoChave: 'FEB (1944–1945) na Itália, integrada ao V Exército dos EUA, vitória em Monte Castello e impacto no fim do Estado Novo.',
    padraoCobranca: 'Marco histórico-militar obrigatório nas provas da ESA e EsPCEx.',
    padraoErroExplorado: 'Confundir a campanha da Itália com o Dia D (Normandia) ou Pacífico.',
    armadilhaIdentificada: 'A alternativa E parece plausível pela data (junho de 1944), mas os brasileiros desembarcaram em Nápoles (Itália) em julho de 1944.',
    estrategiaResolucao: 'Fixe o trinômio da FEB: Itália (Monte Castello / Montese) + Mascarenhas de Moraes + V Exército dos EUA.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://esa.eb.mil.br',
    fonteNome: 'Caderno Inédito MetaConcursos — História Militar do Brasil',
  },

  // ===================== PRF — TRÂNSITO, GEOPOLÍTICA, CEBRASPE C/E =====================
  {
    id: 'nac-prf-ctb-01',
    tipo: 'INEDITA',
    concursoAlvo: ['prf-policial', 'transito-nacional', 'detran-sutran'],
    formato: 'CERTO_ERRADO',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Simulado Nacional — PRF',
    cargoOrigem: 'Policial Rodoviário Federal',
    ano: 2026,
    numeroOriginal: 8,
    disciplinaId: 'ctb-especifica',
    disciplinaNome: 'Legislação de Trânsito (CTB)',
    topicoId: 'recusa-etilometro-165a',
    topicoNome: 'Recusa ao Etilômetro (Art. 165-A CTB)',
    enunciado:
      'Acerca da fiscalização de alcoolemia nas rodovias federais, julgue o item: A recusa do condutor a submeter-se ao teste do etilômetro, mesmo sem demonstração de sinais visíveis de embriaguez, configura infração administrativa gravíssima autônoma (art. 165-A do CTB), cuja constitucionalidade foi reconhecida pelo Supremo Tribunal Federal.',
    alternativas: [
      { letra: 'C', texto: 'CERTO' },
      { letra: 'E', texto: 'ERRADO' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'Item CERTO! Conforme o art. 165-A do Código de Trânsito Brasileiro (CTB), recusar-se a ser submetido a teste, exame clínico, perícia ou outro procedimento que permita certificar influência de álcool ou outra substância psicoativa constitui infração gravíssima autônoma, sujeita a multa multiplicada por 10 (R$ 2.934,70), suspensão do direito de dirigir por 12 meses e medidas administrativas de recolhimento da habilitação e retenção do veículo. O STF, no julgamento da ADI 4.103 / RE 1.224.374 (Tema 1.079), reconheceu que o art. 165-A é plenamente constitucional e não viola a garantia da não autoincriminação (nemo tenetur se detegere). Atenção à distinção: para o crime do art. 306 do CTB exige-se prova de alteração da capacidade psicomotora (por teste, vídeo, testemunhas ou termo de sinais).',
    conceitoChave: 'Art. 165-A CTB (recusa = infração autônoma constitucional — Tema 1.079 STF) vs Art. 306 CTB (crime exige prova de alteração).',
    padraoCobranca: 'Julgamento C/E padrão Cebraspe combinando texto do CTB e jurisprudência do STF.',
    padraoErroExplorado: 'Confundir a esfera administrativa (recusa basta) com a penal (exige alteração comprovada).',
    armadilhaIdentificada: 'Candidatos que invocam genericamente o nemo tenetur se detegere costumam marcar Errado ignorando o Tema 1.079 do STF.',
    estrategiaResolucao: 'Separe sempre: Infração 165-A = recusou, autuou (mesmo sem sinais); Crime 306 = precisa comprovar alteração psicomotora.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
    fonteNome: 'Lei nº 9.503/1997 (CTB) e STF Tema 1.079',
  },
  {
    id: 'nac-prf-geo-02',
    tipo: 'INEDITA',
    concursoAlvo: ['prf-policial', 'pf-agente'],
    formato: 'CERTO_ERRADO',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Simulado Nacional — PRF',
    cargoOrigem: 'Policial Rodoviário Federal',
    ano: 2026,
    numeroOriginal: 9,
    disciplinaId: 'constitucional',
    disciplinaNome: 'Direito Constitucional & Segurança',
    topicoId: 'prf-competencia-art144',
    topicoNome: 'Competência Constitucional da PRF (Art. 144, §2º)',
    enunciado:
      'A Polícia Rodoviária Federal, órgão permanente organizado e mantido pela União e estruturado em carreira, destina-se, na forma da lei, ao patrulhamento ostensivo das rodovias federais, podendo exercer funções exclusivas de polícia judiciária da União na apuração de infrações penais contra a ordem política.',
    alternativas: [
      { letra: 'C', texto: 'CERTO' },
      { letra: 'E', texto: 'ERRADO' },
    ],
    gabaritoOficial: 'E',
    explicacao:
      'Item ERRADO! A primeira parte está correta (art. 144, § 2º, da CF/88: a PRF é órgão permanente, organizado e mantido pela União, destinado ao patrulhamento ostensivo das rodovias federais). Contudo, a parte final mistura atribuição privativa da Polícia Federal! Nos termos do art. 144, § 1º, IV, da CF/88, cabe exclusivamente à Polícia Federal (PF) exercer as funções de polícia judiciária da União e apurar infrações penais contra a ordem política e social ou em detrimento de bens, serviços e interesses da União. A PRF atua em policiamento ostensivo rodoviário e, em caso de crime, realiza prisão em flagrante e encaminha à polícia judiciária competente.',
    conceitoChave: 'Art. 144, § 2º (PRF = patrulhamento ostensivo das rodovias federais) vs § 1º (PF = polícia judiciária da União).',
    padraoCobranca: 'Mistura de premissa verdadeira com atribuição de outro órgão do art. 144 CF.',
    padraoErroExplorado: 'Ignorar a cláusula de exclusividade da Polícia Federal na função de polícia judiciária da União.',
    armadilhaIdentificada: 'A assertiva copia literalmente o § 2º no início para induzir o candidato a marcar Certo sem ler o final.',
    estrategiaResolucao: 'Em itens longos do Cebraspe, leia o núcleo do verbo final e cheque se a competência pertence exatamente ao órgão citado no sujeito.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    fonteNome: 'CF/88 — Art. 144, §§ 1º e 2º',
  },

  // ===================== BOMBEIROS (CBM) — APH, INCÊNDIO, DEFESA CIVIL =====================
  {
    id: 'nac-cbm-aph-01',
    tipo: 'INEDITA',
    concursoAlvo: [...TODOS_CBM, ...TODOS_CFO_CBM],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FGV',
    concursoOrigem: 'Simulado Nacional — Corpo de Bombeiros Militar',
    cargoOrigem: 'Soldado / Oficial Bombeiro',
    ano: 2026,
    numeroOriginal: 10,
    disciplinaId: 'aph-incendio',
    disciplinaNome: 'APH, Combate a Incêndio & Defesa Civil',
    topicoId: 'xabcde-trauma',
    topicoNome: 'Protocolo XABCDE no Trauma',
    enunciado:
      'No Atendimento Pré-Hospitalar (APH) ao paciente politraumatizado, o protocolo atualizado PHTLS substituiu a sequência ABCDE por XABCDE. A letra "X" adicionada no início da avaliação primária corresponde a:',
    alternativas: [
      { letra: 'A', texto: 'Exposição completa do corpo da vítima com prevenção de hipotermia antes de checar vias aéreas.' },
      { letra: 'B', texto: 'Controle imediato de hemorragias externas exsanguinantes (massivas), antes mesmo do manejo das vias aéreas.' },
      { letra: 'C', texto: 'Realização de raio-X portátil da coluna cervical ainda na cena do acidente.' },
      { letra: 'D', texto: 'Avaliação neurológica pela Escala de Coma de Glasgow com resposta pupilar.' },
      { letra: 'E', texto: 'Administração de oxigênio em alto fluxo em todas as vítimas conscientes.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'No protocolo XABCDE (PHTLS), a letra "X" representa "eXsanguinating hemorrhage" (hemorragia externa grave/exsanguinante). Como um sangramento arterial massivo pode levar ao óbito em poucos minutos, ele passou a ter prioridade absoluta sobre as vias aéreas (A). As medidas imediatas incluem pressão direta, curativo compressivo, preenchimento de ferida e uso de torniquete em extremidades quando indicado. Os demais itens permanecem: A (Airway + restrição de movimento cervical), B (Breathing/ventilação), C (Circulation/perfusão e demais sangramentos), D (Disability/neurológico) e E (Exposure + prevenção de hipotermia).',
    conceitoChave: 'Sequência XABCDE: X = Hemorragia exsanguinante vem ANTES de A (Vias aéreas).',
    padraoCobranca: 'Atualização de protocolo PHTLS exigida em praticamente todos os editais de CBM.',
    padraoErroExplorado: 'Confundir X (exsanguinante) com E (exposição) ou exame de imagem.',
    armadilhaIdentificada: 'A alternativa A descreve corretamente a etapa E (Exposição), tentando confundir pelo som parecido com "X".',
    estrategiaResolucao: 'Lembre-se da ordem vital: primeiro estanca o sangue jorrando (X), depois abre a boca/via aérea (A).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cbm.df.gov.br',
    fonteNome: 'Caderno Inédito MetaConcursos — APH / PHTLS',
  },
  {
    id: 'nac-cbm-fogo-02',
    tipo: 'INEDITA',
    concursoAlvo: [...TODOS_CBM, ...TODOS_CFO_CBM],
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'IDECAN',
    concursoOrigem: 'Simulado Nacional — Corpo de Bombeiros Militar',
    cargoOrigem: 'Soldado / Oficial Bombeiro',
    ano: 2026,
    numeroOriginal: 11,
    disciplinaId: 'aph-incendio',
    disciplinaNome: 'APH, Combate a Incêndio & Defesa Civil',
    topicoId: 'classes-incendio-extintores',
    topicoNome: 'Classes de Incêndio e Agentes Extintores',
    enunciado:
      'Em uma subestação elétrica energizada ocorre princípio de incêndio em um quadro de disjuntores de média tensão. Considerando a classificação oficial de incêndios, qual é a classe do fogo e o agente extintor seguro para uso inicial?',
    alternativas: [
      { letra: 'A', texto: 'Classe A — Jato pleno de água pressurizada.' },
      { letra: 'B', texto: 'Classe B — Espuma mecânica comum.' },
      { letra: 'C', texto: 'Classe C — Gás carbônico (CO₂) ou Pó Químico Seco (BC/ABC), jamais água.' },
      { letra: 'D', texto: 'Classe D — Água nebulizada com detergente.' },
      { letra: 'E', texto: 'Classe K — Sabão neutro líquido.' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'Incêndios em equipamentos elétricos energizados pertencem à Classe C (cuidado: se a energia for desligada, o material residual geralmente passa a ser Classe A ou B). Como a água e a espuma mecânica conduzem eletricidade, seu uso em equipamento energizado expõe o combatente a risco grave de choque elétrico. Os agentes extintores recomendados para Classe C são não condutores: Gás Carbônico (CO₂), que atua por abafamento e leve resfriamento sem deixar resíduos (ideal para eletrônicos), e Pó Químico Seco (PQS). Resumo: A = sólidos fibrosos; B = líquidos/gases inflamáveis; C = elétricos energizados; D = metais pirofóricos; K = óleos e gorduras de cozinha.',
    conceitoChave: 'Classe C = equipamentos elétricos energizados → CO₂ ou Pó Químico (nunca água ou espuma).',
    padraoCobranca: 'Associação direta entre classe do incêndio e agente extintor compatível/proibido.',
    padraoErroExplorado: 'Confundir Classe B (líquidos) com Classe C (elétricos) ou esquecer a condutividade da água.',
    armadilhaIdentificada: 'A espuma mecânica contém água e é condutora de corrente elétrica — nunca deve ser aplicada em Classe C.',
    estrategiaResolucao: 'Regra mnemônica: A (Apara/madeira), B (Botijão/líquidos), C (Choque/elétrico), D (Duro/metais), K (Kitchen/cozinha).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.bombeiros.pr.gov.br',
    fonteNome: 'Caderno Inédito MetaConcursos — Combate a Incêndio',
  },

  // ===================== POLÍCIA PENAL ESTADUAL — LEP, MANDELA, EC 104 =====================
  {
    id: 'nac-pp-lep-01',
    tipo: 'INEDITA',
    concursoAlvo: TODOS_PP,
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'SELECON',
    concursoOrigem: 'Simulado Nacional — Polícia Penal Estadual',
    cargoOrigem: 'Policial Penal',
    ano: 2026,
    numeroOriginal: 12,
    disciplinaId: 'execucao-penal',
    disciplinaNome: 'Execução Penal (LEP)',
    topicoId: 'rdd-pacote-anticrime',
    topicoNome: 'Regime Disciplinar Diferenciado — RDD (Art. 52 LEP)',
    enunciado:
      'À luz da Lei de Execução Penal (Lei nº 7.210/1984), com as alterações do Pacote Anticrime (Lei nº 13.964/2019), sobre o Regime Disciplinar Diferenciado (RDD), assinale a alternativa correta.',
    alternativas: [
      { letra: 'A', texto: 'O RDD pode ter duração máxima de até 360 dias, vedada qualquer prorrogação.' },
      { letra: 'B', texto: 'O RDD tem duração máxima de até 2 (dois) anos, sem prejuízo de repetição da sanção por nova falta grave de mesma espécie, com recolhimento em cela individual e visitas quinzenais monitoradas.' },
      { letra: 'C', texto: 'A inclusão no RDD pode ser determinada de ofício pelo diretor da unidade prisional sem necessidade de decisão judicial.' },
      { letra: 'D', texto: 'Aplica-se o RDD exclusivamente a presos condenados definitivamente, sendo vedado ao preso provisório.' },
      { letra: 'E', texto: 'Durante o RDD, o preso fica privado do direito ao banho de sol diário por todo o período de cumprimento.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A Lei nº 13.964/2019 (Pacote Anticrime) endureceu substancialmente o art. 52 da LEP. O prazo máximo do RDD passou de 360 dias para até 2 (dois) anos, admitida repetição por nova falta grave de mesma espécie (e prorrogações sucessivas por 1 ano se persistir liderança de organização criminosa). Características obrigatórias: recolhimento em cela individual; visitas quinzenais de 2 pessoas (com gravação e sem contato físico); direito à saída da cela por 2 horas diárias para banho de sol (em grupos de até 4 presos sem vínculo com a mesma facção); entrevistas com advogado monitoradas salvo autorização judicial diversa. Exige decisão judicial (art. 54 LEP) — nunca ato unilateral do diretor — e alcança tanto preso condenado quanto provisório.',
    conceitoChave: 'RDD pós-Pacote Anticrime: até 2 anos, cela individual, banho de sol 2h/dia, decisão judicial, aplica-se a preso provisório e condenado.',
    padraoCobranca: 'Pegadinha de prazo antigo (360 dias) vs prazo atual (2 anos) e competência judicial.',
    padraoErroExplorado: 'Marcar o prazo pré-2019 (360 dias) ou atribuir inclusão definitiva ao diretor do presídio.',
    armadilhaIdentificada: 'A alternativa A traz exatamente o texto revogado antes da Lei 13.964/2019.',
    estrategiaResolucao: 'Atualize seu checklist mental da LEP: RDD = 2 anos · cela individual · 2h banho de sol · Juiz decide (diretor apenas inclui preventivamente por 10 dias em urgência, se previsto? Não — art. 60 prevê isolamento preventivo de até 10 dias pela autoridade administrativa).',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'ADAPTADA_LEGISLACAO_VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm',
    fonteNome: 'Lei nº 7.210/1984 (LEP) atualizada pela Lei 13.964/2019',
  },
  {
    id: 'nac-pp-ec104-02',
    tipo: 'INEDITA',
    concursoAlvo: TODOS_PP,
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'IDECAN',
    concursoOrigem: 'Simulado Nacional — Polícia Penal',
    cargoOrigem: 'Policial Penal',
    ano: 2026,
    numeroOriginal: 13,
    disciplinaId: 'constitucional',
    disciplinaNome: 'Direito Constitucional',
    topicoId: 'policias-penais-ec104',
    topicoNome: 'Polícias Penais (EC nº 104/2019)',
    enunciado:
      'Com a promulgação da Emenda Constitucional nº 104/2019, as Polícias Penais foram inseridas formalmente no rol do art. 144 da Constituição Federal. Nos termos do § 5º-A do referido artigo, cabe às Polícias Penais:',
    alternativas: [
      { letra: 'A', texto: 'O policiamento ostensivo e a preservação da ordem pública nas vias urbanas e rurais.' },
      { letra: 'B', texto: 'A apuração de infrações penais contra a vida e a direção de inquérito policial civil.' },
      { letra: 'C', texto: 'A segurança dos estabelecimentos penais, com subordinação ao órgão administrador do sistema penal da respectiva unidade federativa.' },
      { letra: 'D', texto: 'A fiscalização do trânsito nas rodovias e estradas federais em todo o território nacional.' },
      { letra: 'E', texto: 'A defesa civil, prevenção e combate a incêndios em edificações públicas.' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'A EC nº 104/2019 criou as Polícias Penais federal, estaduais e distrital, incluindo o inciso VI e o § 5º-A ao art. 144 da Constituição Federal. Sua atribuição constitucional específica é a segurança dos estabelecimentos penais, ficando vinculadas ao órgão administrador do sistema penal da respectiva unidade federativa (no âmbito federal, estadual ou distrital). O preenchimento do quadro ocorre exclusivamente por meio de concurso público e pela transformação dos cargos isolados/carreiras dos antigos agentes penitenciários equivalentes. As demais alternativas correspondem à PM (A), Polícia Civil (B), PRF (D) e CBM (E).',
    conceitoChave: 'Art. 144, § 5º-A CF (EC 104/2019): segurança dos estabelecimentos penais.',
    padraoCobranca: 'Diferenciação literal das atribuições de cada órgão do art. 144 da CF/88.',
    padraoErroExplorado: 'Trocar o órgão de subordinação (órgão administrador do sistema penal, não necessariamente Polícia Civil).',
    armadilhaIdentificada: 'A alternativa B e A descrevem atribuições típicas das polícias civis e militares.',
    estrategiaResolucao: 'Ligue cada órgão ao verbo-chave do art. 144: PF (judiciária União), PRF (rodovias federais), PC (judiciária estadual), PM (ostensiva), CBM (defesa civil), PP (estabelecimentos penais).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc104.htm',
    fonteNome: 'EC nº 104/2019 — Constituição Federal',
  },

  // ===================== PM & CFO ESTADUAIS — LEI 14.751/23 & REGIONAIS =====================
  {
    id: 'nac-pm-14751-01',
    tipo: 'INEDITA',
    concursoAlvo: TODOS_MILITARES_ESTADUAIS,
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'VUNESP',
    concursoOrigem: 'Simulado Nacional — PM / CBM / CFO',
    cargoOrigem: 'Soldado / Oficial PM e CBM',
    ano: 2026,
    numeroOriginal: 14,
    disciplinaId: 'direito-militar-estadual',
    disciplinaNome: 'Direito Militar Estadual',
    topicoId: 'lei-organica-14751',
    topicoNome: 'Lei Orgânica Nacional das PMs e CBMs (Lei 14.751/2023)',
    enunciado:
      'Acerca da Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares (Lei nº 14.751/2023), assinale a alternativa correta.',
    alternativas: [
      { letra: 'A', texto: 'O cargo de Comandante-Geral da Polícia Militar poderá ser ocupado por delegado de polícia civil indicado livremente pelo governador.' },
      { letra: 'B', texto: 'A Lei nº 14.751/2023 retira das PMs e dos CBMs a condição constitucional de forças auxiliares e reserva do Exército Brasileiro.' },
      { letra: 'C', texto: 'O comando-geral da PM e do CBM cabe privativamente a oficial da ativa do último posto (Coronel) do quadro de oficiais combatentes, assegurando-se autonomia administrativa nos termos da lei.' },
      { letra: 'D', texto: 'Os códigos de ética estaduais passam a permitir pena disciplinar de prisão administrativa de até 30 dias sem decisão judicial.' },
      { letra: 'E', texto: 'A garantia de livre porte de arma de fogo do militar estadual restringe-se apenas ao horário de serviço fardado.' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'A Lei nº 14.751/2023 consolidou as normas gerais de organização, funcionamento, garantias e competências das PMs e CBMs de todo o Brasil. O comando-geral é privativo de oficial da ativa do último posto (Coronel) do quadro combatente (art. 10/11), respeitada a condição constitucional de forças auxiliares e reserva do Exército (art. 144, § 6º, CF). A vedação de medidas privativas e restritivas de liberdade nos códigos de ética disciplinares (introduzida pela Lei 13.967/2019) foi mantida integralmente. Além disso, é garantido o livre porte de arma ao militar na ativa e na inatividade conforme requisitos legais.',
    conceitoChave: 'Lei 14.751/2023: Comandante-Geral = Coronel da ativa do quadro combatente; mantém força auxiliar/reserva e fim da prisão disciplinar.',
    padraoCobranca: 'Norma federal unificadora com cobrança crescente em todas as 27 UFs.',
    padraoErroExplorado: 'Achar que a nova lei restabeleceu prisão administrativa ou restringiu porte fora de serviço.',
    armadilhaIdentificada: 'A alternativa D tenta ressuscitar a prisão administrativa disciplinar extinta pela Lei nº 13.967/2019.',
    estrategiaResolucao: 'Grave 4 pilares da Lei 14.751/23: Coronel da ativa comanda · Reserva do Exército · Sem prisão disciplinar · Livre porte legal.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14751.htm',
    fonteNome: 'Lei Federal nº 14.751/2023',
  },
  {
    id: 'nac-pm-cpm-02',
    tipo: 'INEDITA',
    concursoAlvo: TODOS_MILITARES_ESTADUAIS,
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FCC',
    concursoOrigem: 'Simulado Nacional — Direito Penal Militar',
    cargoOrigem: 'Soldado / Oficial PM e CBM',
    ano: 2026,
    numeroOriginal: 15,
    disciplinaId: 'direito-militar',
    disciplinaNome: 'Direito Militar (CPM/CPPM)',
    topicoId: 'cpm-art9-13491',
    topicoNome: 'Crime Militar por Extensão (Lei 13.491/2017)',
    enunciado:
      'Após a reforma promovida pela Lei nº 13.491/2017 no art. 9º, II, do Código Penal Militar (CPM), considera-se crime militar em tempo de paz:',
    alternativas: [
      { letra: 'A', texto: 'Apenas os delitos expressamente tipificados na Parte Especial do CPM, excluindo-se totalmente os crimes previstos na legislação penal comum e especial.' },
      { letra: 'B', texto: 'Os crimes previstos no CPM e também os previstos na legislação penal comum (como abuso de autoridade e tortura), quando praticados nas hipóteses do inciso II do art. 9º do CPM.' },
      { letra: 'C', texto: 'Todo e qualquer crime doloso contra a vida de civil praticado por policial militar estadual, que passa a ser julgado pela Justiça Militar estadual.' },
      { letra: 'D', texto: 'Apenas crimes praticados dentro de quartéis federais, ficando a PM excluída do conceito de crime militar.' },
      { letra: 'E', texto: 'Apenas as transgressões disciplinares de natureza grave.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'A Lei nº 13.491/2017 ampliou o conceito de crime militar em tempo de paz (art. 9º, II, do CPM), passando a abranger não apenas os delitos tipificados no próprio CPM, mas também aqueles previstos na legislação penal comum (Código Penal e leis extravagantes como Abuso de Autoridade, Tortura e Drogas), quando presentes os nexos militares do inciso II (militar contra militar, em lugar sujeito à administração militar, em serviço etc.). Ponto de ouro da letra C: crime DOLOSO contra a vida de civil praticado por policial militar ESTADUAL continua sendo julgado pelo Tribunal do Júri comum (art. 125, § 4º, CF e art. 9º, § 1º, CPM)!',
    conceitoChave: 'Lei 13.491/17 criou os crimes militares por extensão (leis penais comuns), preservando o Tribunal do Júri para doloso contra vida de civil (PM/BM).',
    padraoCobranca: 'Diferença entre crime militar próprio, impróprio e por extensão + competência do Júri.',
    padraoErroExplorado: 'Achar que crime doloso contra vida de civil praticado por PM vai para a Justiça Militar Estadual.',
    armadilhaIdentificada: 'A alternativa C confunde a regra das Forças Armadas (§ 2º do art. 9º) com a regra constitucional das PMs estaduais (sempre Júri).',
    estrategiaResolucao: 'Grave: PM matou civil com dolo → sempre Tribunal do Júri. Lei 13.491/17 trouxe leis comuns (abuso/tortura) para o rol de crime militar.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'ADAPTADA_LEGISLACAO_VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm',
    fonteNome: 'CPM — Art. 9º (redação da Lei nº 13.491/2017)',
  },
  // Regionais representativas (Norte, Nordeste, Centro-Oeste, Sudeste, Sul)
  {
    id: 'nac-reg-norte-01',
    tipo: 'INEDITA',
    concursoAlvo: PM_POR_REGIAO('Norte'),
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Simulado Regional — PMs do Norte',
    cargoOrigem: 'Soldado / Oficial PM (Região Norte)',
    ano: 2026,
    numeroOriginal: 16,
    disciplinaId: 'direito-militar-estadual',
    disciplinaNome: 'Legislação Militar Regional (Norte)',
    topicoId: 'competencia-fronteira-amazonia',
    topicoNome: 'Atuação Estadual em Fronteira e Amazônia Legal',
    enunciado:
      'Nas ações integradas de segurança pública em municípios de fronteira e áreas de proteção ambiental nos estados da Região Norte (AC, AM, AP, PA, RO, RR, TO), à luz do art. 144 da CF/88 e da Lei do SUSP (Lei nº 13.675/2018), assinale a opção correta.',
    alternativas: [
      { letra: 'A', texto: 'A Polícia Militar estadual substitui definitivamente a Polícia Federal na função de polícia de fronteira internacional.' },
      { letra: 'B', texto: 'As Polícias Militares estaduais atuam em policiamento ostensivo e preservação da ordem pública, cooperando operacionalmente com PF, PRF, Forças Armadas e órgãos ambientais nos termos do SUSP.' },
      { letra: 'C', texto: 'É vedada qualquer operação integrada entre órgãos federais e estaduais em território da Amazônia Legal.' },
      { letra: 'D', texto: 'A competência do policiamento ambiental ostensivo na região cabe exclusivamente às Guardas Municipais.' },
      { letra: 'E', texto: 'Os militares estaduais perdem a condição de servidores estaduais ao cooperarem em operações conjuntas.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'O Sistema Único de Segurança Pública — SUSP (Lei nº 13.675/2018) tem como princípio central a integração e a cooperação operacional entre os órgãos federais, estaduais, distritais e municipais, respeitadas as competências constitucionais do art. 144 da CF/88. Na Região Norte, onde há extensas fronteiras terrestres e bacias hidrográficas, a PM realiza policiamento ostensivo, preservação da ordem e policiamento ambiental estadual em apoio mútuo com PF (polícia marítima/aeroportuária/fronteiras), PRF (rodovias federais) e Forças Armadas (faixa de fronteira — LC 97/99).',
    conceitoChave: 'SUSP (Lei 13.675/18): cooperação operacional sem supressão das competências constitucionais do art. 144.',
    padraoCobranca: 'Contextualização regional de fronteira e integração federativa.',
    padraoErroExplorado: 'Confundir cooperação integrada com transferência de competência constitucional.',
    armadilhaIdentificada: 'A alternativa A afirma equivocadamente que a PM substitui a PF na polícia de fronteira.',
    estrategiaResolucao: 'Em questões do SUSP, sempre escolha a alternativa que preserva a cooperação + respeito às competências originais de cada força.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13675.htm',
    fonteNome: 'Lei nº 13.675/2018 — SUSP',
  },
  {
    id: 'nac-reg-nordeste-01',
    tipo: 'INEDITA',
    concursoAlvo: PM_POR_REGIAO('Nordeste'),
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FCC',
    concursoOrigem: 'Simulado Regional — PMs do Nordeste',
    cargoOrigem: 'Soldado / Oficial PM (Região Nordeste)',
    ano: 2026,
    numeroOriginal: 17,
    disciplinaId: 'direito-militar-estadual',
    disciplinaNome: 'Legislação Militar Regional (Nordeste)',
    topicoId: 'regime-disciplinar-ne',
    topicoNome: 'Perda de Posto/Patente e Garantias Constitucionais',
    enunciado:
      'Um Capitão da Polícia Militar de estado do Nordeste foi condenado na Justiça Comum à pena privativa de liberdade superior a dois anos. Conforme o art. 142, § 3º, VI e VII, c/c art. 42, § 1º, da CF/88, acerca da perda do posto e da patente, é correto afirmar que:',
    alternativas: [
      { letra: 'A', texto: 'A perda do posto e da patente opera-se automaticamente pelo trânsito em julgado da condenação penal, independentemente de novo procedimento.' },
      { letra: 'B', texto: 'O oficial só perderá o posto e a patente se for julgado indigno do oficialato ou com ele incompatível por decisão de tribunal militar de caráter permanente (onde houver) ou de tribunal especial (Tribunal de Justiça).' },
      { letra: 'C', texto: 'Compete ao Governador do Estado decretar diretamente a perda da patente por meio de decreto administrativo simples.' },
      { letra: 'D', texto: 'O oficial só perde a patente se a pena imposta for superior a 10 anos de reclusão.' },
      { letra: 'E', texto: 'A perda do posto e da patente é decisão exclusiva do Comandante-Geral da Corporação após sindicância.' },
    ],
    gabaritoOficial: 'B',
    explicacao:
      'Garantia clássica cobrada em todas as PMs e CFOs do Nordeste (BA, PE, CE, MA, PI, PB, RN, AL, SE): nos termos do art. 142, § 3º, VI e VII, aplicável aos militares estaduais por força do art. 42, § 1º, da CF/88, o oficial condenado à pena privativa de liberdade superior a 2 (dois) anos será submetido a julgamento específico quanto à indignidade ou incompatibilidade para o oficialato perante Tribunal Militar permanente (nos estados com TJM — SP, MG e RS) ou Tribunal de Justiça estadual (nos demais estados). Não há perda automática por decreto do Governador nem por ato do Comandante-Geral!',
    conceitoChave: 'Oficial condenado a > 2 anos: perda de posto/patente exige decisão de Tribunal (TJ ou TJM), nunca ato administrativo.',
    padraoCobranca: 'Diferenciação entre garantia de oficial (TJ/TJM) e praça.',
    padraoErroExplorado: 'Achar que condenação > 2 anos gera perda automática ou ato do Governador.',
    armadilhaIdentificada: 'A alternativa A seduz com a expressão "trânsito em julgado", mas a Constituição exige juízo específico de indignidade/incompatibilidade.',
    estrategiaResolucao: 'Lembre-se do número 2: Oficial > 2 anos → Tribunal decide se é indigno/incompatível (TJ nos estados sem TJM; TJM em SP, MG e RS).',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    fonteNome: 'CF/88 — Arts. 42 e 142 §3º VI e VII',
  },
  {
    id: 'nac-reg-co-01',
    tipo: 'INEDITA',
    concursoAlvo: PM_POR_REGIAO('Centro-Oeste'),
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'Instituto AOCP',
    concursoOrigem: 'Simulado Regional — PMs do Centro-Oeste',
    cargoOrigem: 'Soldado / Oficial PM (DF, GO, MS, MT)',
    ano: 2026,
    numeroOriginal: 18,
    disciplinaId: 'constitucional',
    disciplinaNome: 'Direito Constitucional',
    topicoId: 'regime-pmdf-uniao',
    topicoNome: 'Regime Peculiar da PMDF/CBMDF vs Estados (CO)',
    enunciado:
      'No tocante à organização e manutenção das forças de segurança pública na Região Centro-Oeste (DF, GO, MS e MT), assinale a alternativa correta segundo a Constituição Federal de 1988.',
    alternativas: [
      { letra: 'A', texto: 'A Polícia Militar e o Corpo de Bombeiros Militar do Distrito Federal são organizados e mantidos pela União, embora subordinados ao Governador do DF.' },
      { letra: 'B', texto: 'A PMGO e a PMMT são custeadas diretamente pelo orçamento da União, assim como a PMDF.' },
      { letra: 'C', texto: 'A PMDF subordina-se administrativamente ao Presidente da República, sem qualquer vinculação com o Governador do DF.' },
      { letra: 'D', texto: 'O Distrito Federal possui competência legislativa plena para dispor sobre organização e vencimentos da PMDF por lei distrital ordinária.' },
      { letra: 'E', texto: 'Nos estados de MS e MT, compete à Justiça Federal julgar os crimes militares estaduais.' },
    ],
    gabaritoOficial: 'A',
    explicacao:
      'Tema campeoníssimo em concursos do Centro-Oeste (especialmente PMDF, CBMDF, CFO-PMDF e PMGO)! Por força do art. 21, XIV, da CF/88, compete à UNIÃO organizar e manter a Polícia Civil, a Polícia Militar e o Corpo de Bombeiros Militar do Distrito Federal (e prestar assistência financeira via Fundo Constitucional). Porém, nos termos do art. 144, § 6º, da CF/88, a PMDF e o CBMDF subordinam-se operacional e administrativamente ao Governador do Distrito Federal! Já as forças estaduais de GO, MS e MT são organizadas, mantidas e subordinadas aos respectivos Estados.',
    conceitoChave: 'PMDF/CBMDF: União organiza e mantém (art. 21, XIV) + Governador do DF comanda/subordina (art. 144, § 6º).',
    padraoCobranca: 'Pegadinha recorrente da Súmula Vinculante 39 do STF e art. 21 XIV CF.',
    padraoErroExplorado: 'Confundir quem paga/legisla (União) com quem subordina (Governador do DF).',
    armadilhaIdentificada: 'A alternativa D contraria a Súmula Vinculante 39 do STF (compete privativamente à União legislar sobre vencimentos da PMDF).',
    estrategiaResolucao: 'Memorize o binômio PMDF/CBMDF: Bolso e Lei = União; Subordinação operacional = Governador do DF.',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    fonteNome: 'CF/88 — Arts. 21, XIV e 144, §6º (SV 39 STF)',
  },
  {
    id: 'nac-reg-sudeste-01',
    tipo: 'INEDITA',
    concursoAlvo: PM_POR_REGIAO('Sudeste'),
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'VUNESP',
    concursoOrigem: 'Simulado Regional — PMs do Sudeste',
    cargoOrigem: 'Soldado / Oficial PM (SP, MG, RJ, ES)',
    ano: 2026,
    numeroOriginal: 19,
    disciplinaId: 'direito-militar-estadual',
    disciplinaNome: 'Direito Militar Estadual (Sudeste)',
    topicoId: 'tjm-sp-mg-rs',
    topicoNome: 'Tribunal de Justiça Militar Estadual (SP e MG)',
    enunciado:
      'Segundo o art. 125, § 3º, da Constituição Federal, a lei estadual poderá criar, mediante proposta do Tribunal de Justiça, a Justiça Militar estadual constituída, em segundo grau, pelo próprio Tribunal de Justiça ou por Tribunal de Justiça Militar (TJM) nos estados em que o efetivo militar seja superior a:',
    alternativas: [
      { letra: 'A', texto: '10.000 (dez mil) integrantes.' },
      { letra: 'B', texto: '15.000 (quinze mil) integrantes.' },
      { letra: 'C', texto: '20.000 (vinte mil) integrantes.' },
      { letra: 'D', texto: '30.000 (trinta mil) integrantes.' },
      { letra: 'E', texto: '50.000 (cinquenta mil) integrantes.' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'Nos termos do art. 125, § 3º, da Constituição Federal, a criação de Tribunal de Justiça Militar (TJM) como órgão de 2º grau exige efetivo militar estadual superior a 20.000 (vinte mil) integrantes. Atualmente, apenas três estados brasileiros possuem Tribunal de Justiça Militar instalado: São Paulo (TJM-SP), Minas Gerais (TJM-MG) e Rio Grande do Sul (TJM-RS). Nos demais estados (inclusive RJ e ES), o 2º grau da Justiça Militar estadual é exercido pelo próprio Tribunal de Justiça (TJ). Atenção ao detalhe: embora o requisito constitucional seja > 20.000, a criação depende de proposta do TJ e lei estadual.',
    conceitoChave: 'TJM (2º grau): efetivo > 20.000 militares (atualmente apenas SP, MG e RS possuem TJM).',
    padraoCobranca: 'Número exato da Constituição Federal cobrado em Vunesp, CRS/PMMG e Fundatec.',
    padraoErroExplorado: 'Trocar 20.000 por 10.000 ou achar que todo estado do Sudeste possui TJM.',
    armadilhaIdentificada: 'Embora o RJ tenha efetivo alto, o 2º grau da Justiça Militar fluminense funciona no próprio TJ-RJ (não há TJM-RJ).',
    estrategiaResolucao: 'Fixe: > 20 mil + trio "SP, MG e RS" (únicos TJMs do Brasil).',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    fonteNome: 'CF/88 — Art. 125, §3º',
  },
  {
    id: 'nac-reg-sul-01',
    tipo: 'INEDITA',
    concursoAlvo: PM_POR_REGIAO('Sul'),
    formato: 'MULTIPLA_ESCOLHA',
    banca: 'FUNDATEC',
    concursoOrigem: 'Simulado Regional — Região Sul',
    cargoOrigem: 'Soldado / Oficial PM (PR, SC, RS)',
    ano: 2026,
    numeroOriginal: 20,
    disciplinaId: 'dir-processual-penal',
    disciplinaNome: 'Processo Penal & Militar',
    topicoId: 'ipm-prazos-cppm',
    topicoNome: 'Prazos do Inquérito Policial Militar (IPM)',
    enunciado:
      'Em investigação de crime militar conduzida por oficial da Brigada Militar (RS), PMPR ou PMSC, instaurado Inquérito Policial Militar (IPM), quais são os prazos legais de conclusão previstos no art. 20 do CPPM (Decreto-Lei nº 1.002/1969)?',
    alternativas: [
      { letra: 'A', texto: '10 dias se o indiciado estiver preso; 30 dias se estiver solto.' },
      { letra: 'B', texto: '15 dias se preso; 30 dias prorrogáveis por mais 15 se solto.' },
      { letra: 'C', texto: '20 dias se o indiciado estiver preso (contados da execução da prisão); 40 dias se estiver solto, prorrogáveis por mais 20 dias.' },
      { letra: 'D', texto: '30 dias se preso; 60 dias improrrogáveis se solto.' },
      { letra: 'E', texto: '5 dias se preso; 15 dias se solto.' },
    ],
    gabaritoOficial: 'C',
    explicacao:
      'Pegadinha clássica entre CPP comum e CPPM militar! No Código de Processo Penal comum (art. 10), o prazo do IP é 10 dias (preso) e 30 dias (solto). Já no Código de Processo Penal Militar (art. 20 do DL 1.002/1969), os prazos do IPM são exatamente o dobro no preso: 20 dias se o indiciado estiver preso (contados da execução da prisão) e 40 dias se estiver solto (contados da instauração), prorrogáveis por mais 20 dias pela autoridade militar superior em caso de necessidade (não havendo indiciado preso). Essa distinção é cobrada reiteradamente por Fundatec, IBFC, NC/UFPR e Cebraspe.',
    conceitoChave: 'Prazo do IPM (CPPM art. 20): 20 dias preso / 40 + 20 dias solto (diferente do IP comum: 10 / 30 dias).',
    padraoCobranca: 'Comparação direta entre prazos do CPP comum (10/30) e CPPM militar (20/40+20).',
    padraoErroExplorado: 'Marcar automaticamente 10 e 30 dias lembrando apenas do Inquérito Policial Civil.',
    armadilhaIdentificada: 'A alternativa A reproduz fielmente o art. 10 do CPP comum, armadilha número 1 em provas de PM.',
    estrategiaResolucao: 'Regra de memorização: Civil (CPP) = 10/30; Militar (CPPM) = 20/40 (+20); Federal (Lei 5.010) = 15+15/30.',
    nivelDificuldade: 'Fácil',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1002.htm',
    fonteNome: 'CPPM — Art. 20 (DL 1.002/1969)',
  },
];

const TOPICOS_MILITARES_NACIONAIS = new Set([
  'cpm-crime-militar-art9', 'cppm-ipm-prisao-militar', 'mil-crimes-autoridade-disciplina-servico',
  'mil-ipm-prisao-menagem-cppm', 'pmma-lei-organica-14751', 'lei-organica-14751-2023',
  'competencia-jm-13491', 'desercao-insubmissao-cpm', 'ipm-cppm-prazos', 'menagem-prisoes-cppm',
  'garantias-vedacoes-militares-cf', 'penas-cpm-aplicacao',
]);

// O pacote nacional já define seus próprios recortes por região, carreira e estado.
export const ALVOS_EXPLICITOS = new Set(QUESTOES_NACIONAIS.map(q => q.id));

export function aplicarVinculoMatrizNacional(questoes: Questao[]): Questao[] {
  return questoes.map((q) => {
    if (ALVOS_EXPLICITOS.has(q.id)) return q;
    const extras = new Set<ConcursoId>();
    const d = q.disciplinaId;

    // 1. Núcleo universal de Português & RLM
    if (d === 'portugues') {
      for (const id of TODOS_FFAA) extras.add(id);
      extras.add('prf-policial');
      for (const id of TODOS_PM) extras.add(id);
      for (const id of TODOS_CBM) extras.add(id);
      for (const id of TODOS_CFO_PM) extras.add(id);
      for (const id of TODOS_CFO_CBM) extras.add(id);
      for (const id of TODOS_PP) extras.add(id);
    } else if (d === 'raciocinio-logico') {
      extras.add('prf-policial');
      for (const id of TODOS_PM) extras.add(id);
      for (const id of TODOS_CFO_PM) extras.add(id);
      for (const id of TODOS_PP) extras.add(id);
    } else if (d === 'matematica-militar') {
      for (const id of TODOS_FFAA) extras.add(id);
      for (const id of TODOS_CBM) extras.add(id);
      for (const id of TODOS_CFO_PM) extras.add(id);
      for (const id of TODOS_CFO_CBM) extras.add(id);
    } else if (d === 'fisica-militar') {
      extras.add('eear-sargento');
      extras.add('espcex-cadete');
      extras.add('prf-policial');
      for (const id of TODOS_CBM) extras.add(id);
      for (const id of TODOS_CFO_CBM) extras.add(id);
    } else if (d === 'quimica-militar') {
      extras.add('espcex-cadete');
      for (const id of TODOS_CBM) extras.add(id);
      for (const id of TODOS_CFO_CBM) extras.add(id);
    } else if (d === 'aph-incendio') {
      for (const id of TODOS_CBM) extras.add(id);
      for (const id of TODOS_CFO_CBM) extras.add(id);
    } else if (d === 'geohistoria-militar' && q.topicoId === 'historia-brasil-militar-republica') {
      extras.add('esa-sargento');
      extras.add('espcex-cadete');
      for (const id of TODOS_CFO_PM) extras.add(id);
      for (const id of TODOS_CFO_CBM) extras.add(id);
    } else if ((d === 'direito-militar' || d === 'direito-militar-estadual') && TOPICOS_MILITARES_NACIONAIS.has(q.topicoId)) {
      for (const id of TODOS_MILITARES_ESTADUAIS) extras.add(id);
    } else if (d === 'execucao-penal') {
      for (const id of TODOS_PP) extras.add(id);
    } else if (d === 'ctb-especifica' || d === 'contran-mbft') {
      extras.add('prf-policial');
    } else if (
      d === 'constitucional' ||
      d === 'dir-administrativo' ||
      d === 'dir-penal' ||
      d === 'dir-processual-penal' ||
      d === 'legislacao-especial' ||
      d === 'direitos-humanos'
    ) {
      extras.add('prf-policial');
      for (const id of TODOS_PM) extras.add(id);
      for (const id of TODOS_CFO_PM) extras.add(id);
      for (const id of TODOS_PP) extras.add(id);
    } else if (d === 'informatica') {
      extras.add('prf-policial');
      for (const id of TODOS_PP) extras.add(id);
    }

    if (extras.size === 0) return q;

    const merged = new Set<ConcursoId>(q.concursoAlvo);
    for (const id of extras) merged.add(id);
    return {
      ...q,
      concursoAlvo: Array.from(merged),
    };
  });
}
