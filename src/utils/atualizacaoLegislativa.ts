import type { Questao } from '../types';

/**
 * Provas antigas foram corrigidas pela lei da época. Cada regra indica uma mudança
 * posterior que pode alterar o gabarito, sem reescrever a questão oficial.
 */
interface MudancaLegislativa {
  /** Último ano de aplicação ainda regido pela redação anterior. */
  ate: number;
  disciplinas?: string[];
  termo: RegExp;
  /** Termo que mostra que a questão já cobra a regra nova. */
  salvo?: RegExp;
  aviso: string;
}

const PENAIS = ['dir-penal', 'dir-processual-penal', 'legislacao-especial', 'execucao-penal', 'criminologia', 'direitos-humanos'];
const PUBLICO = ['constitucional', 'dir-administrativo', 'administracao-geral', 'direitos-humanos', 'dir-civil', 'legislacao-especial'];
const MILITAR = ['direito-militar', 'direito-militar-estadual'];

const MUDANCAS: MudancaLegislativa[] = [
  {
    ate: 2019,
    disciplinas: PENAIS,
    termo: /preventiva.{0,120}de oficio|de oficio.{0,120}preventiva/,
    salvo: /13\.?964/,
    aviso: 'Desde a Lei nº 13.964/2019 o juiz não decreta prisão preventiva de ofício: depende de pedido do Ministério Público, do querelante ou do assistente, ou de representação da autoridade policial (art. 311 do CPP). O gabarito é o da época.',
  },
  {
    ate: 2021,
    disciplinas: ['ctb-especifica', 'contran-mbft'],
    termo: /tolerancia.{0,120}(peso|eixo)|(peso|eixo).{0,120}tolerancia/,
    salvo: /14\.?229/,
    aviso: 'A Lei nº 14.229/2021 fixou a tolerância de peso por eixo em 12,5%; antes eram 10%. Sobre o peso bruto total, continua em 5%.',
  },
  {
    ate: 2020,
    disciplinas: ['ctb-especifica', 'contran-mbft'],
    termo: /(antigo proprietario|proprietario antigo).{0,200}(trinta|30) dias|(trinta|30) dias.{0,200}(antigo proprietario|proprietario antigo)/,
    salvo: /14\.?071/,
    aviso: 'A Lei nº 14.071/2020 aumentou de 30 para 60 dias o prazo para o antigo proprietário comunicar a venda do veículo (art. 134 do CTB). O gabarito é o da época.',
  },
  // Mudanças de 2025 e 2026 primeiro: são as que ainda não estão em nenhum material antigo.
  {
    ate: 2026,
    disciplinas: ['constitucional', 'legislacao-especial', 'direitos-humanos', 'criminologia'],
    termo: /policia ferroviaria|ferrovias federais|(patrulhamento|policiamento) ostensivo das rodovias|art\.? ?144|orgaos (de|da) seguranca publica|seguranca publica.{0,80}(exercida|orgaos)/,
    salvo: /emenda constitucional n?.{0,4}142/,
    aviso: 'A EC nº 142/2026 mudou o art. 144: revogou a Polícia Ferroviária Federal, passou ferrovias e hidrovias federais para a PRF e criou as polícias municipais. Edital anterior a dezembro de 2026 cobra a redação antiga.',
  },
  {
    ate: 2026,
    disciplinas: ['constitucional', 'dir-eleitoral'],
    termo: /direitos politicos.{0,200}(suspens|suspend|perda|perder|cassa|preso|presa)|(suspens|suspend|perda|cassa|preso|presa).{0,200}direitos politicos/,
    salvo: /emenda constitucional n?.{0,4}142/,
    aviso: 'A EC nº 142/2026 incluiu a prisão provisória entre as causas de suspensão dos direitos políticos, enquanto durar o recolhimento (art. 15, III-A). Antes, só a condenação definitiva suspendia.',
  },
  {
    ate: 2026,
    disciplinas: ['legislacao-especial', 'dir-ambiental', 'dir-penal'],
    termo: /fauna silvestre|animais silvestres|especimes? .{0,30}silvestre/,
    salvo: /15\.?587/,
    aviso: 'A Lei nº 15.587, de 15/12/2026, aumentou as penas dos crimes contra a fauna: caçar ou apanhar animal silvestre (art. 29) e maltratá-lo (art. 32) passaram a ter reclusão de 2 a 5 anos.',
  },
  {
    ate: 2026,
    disciplinas: ['legislacao-especial', 'dir-penal'],
    termo: /pornografia infant|pornografi\w* .{0,60}(crianca|adolescente)|cena de sexo explicito|cenas de sexo explicito/,
    salvo: /15\.?487/,
    aviso: 'A Lei nº 15.487/2026 reescreveu os arts. 240 a 241-D do ECA: a lei agora fala em conteúdo de violência sexual, e não em pornografia, e as penas subiram (na posse, art. 241-B, são 3 a 6 anos).',
  },
  {
    ate: 2026,
    disciplinas: PENAIS,
    termo: /progress(ao|oes) (de|do|para o|ao) regime|progredir (de|para)|requisito objetivo.{0,60}progressao/,
    salvo: /15\.?358|15\.?402|exploracao de prestigio/,
    aviso: 'As Leis nº 15.358 e 15.402/2026 mudaram as frações do art. 112 da LEP para crimes praticados desde 25/3/2026. A prova usa a tabela anterior, que ainda vale para fatos mais antigos.',
  },
  {
    ate: 2026,
    disciplinas: PENAIS,
    termo: /audiencia de custodia/,
    salvo: /videoconferencia/,
    aviso: 'Desde a Lei nº 15.358/2026 a audiência de custódia é feita por videoconferência como regra, no mesmo prazo de 24 horas (art. 310 do CPP).',
  },
  {
    ate: 2025,
    disciplinas: PENAIS,
    termo: /prisao preventiva|preventiva .{0,40}decretad/,
    salvo: /15\.?272/,
    aviso: 'A Lei nº 15.272/2025 acrescentou ao CPP critérios para medir a periculosidade do agente e vedou a preventiva fundada só na gravidade abstrata do crime (art. 312, §§ 3º e 4º).',
  },
  {
    ate: 2026,
    disciplinas: PENAIS,
    termo: /estelionato.{0,300}(representacao|acao penal|condicionada)|(representacao|condicionada).{0,300}estelionato/,
    salvo: /15\.?397/,
    aviso: 'A Lei nº 15.397/2026 devolveu ao estelionato a ação penal pública incondicionada; entre 2020 e 2026 a regra era depender de representação da vítima.',
  },
  {
    ate: 2026,
    disciplinas: PENAIS,
    termo: /(furto|roubo|receptacao|latrocinio)\b.{0,250}(pena de|reclusao|detencao|anos de)/,
    salvo: /15\.?397/,
    aviso: 'A Lei nº 15.397/2026 aumentou as penas de furto, roubo, receptação e latrocínio. Os limites de pena citados na prova são os da época.',
  },
  {
    ate: 2024,
    disciplinas: PENAIS,
    termo: /ameaca\b.{0,250}(depende de|condicionad|necessidade de|mediante) .{0,20}representa|(depende de|condicionad|necessidade de|mediante) .{0,20}representa.{0,250}\bameaca\b/,
    salvo: /14\.?994|grave ameaca/,
    aviso: 'Desde a Lei nº 14.994/2024, a ameaça contra a mulher por razões da condição do sexo feminino é de ação pública incondicionada (CP, art. 147, § 2º). Nos demais casos, ela continua dependendo de representação.',
  },
  {
    ate: 2026,
    disciplinas: PENAIS,
    termo: /decadencia|decai\b|decaira|prazo .{0,40}(representacao|queixa)/,
    salvo: /15\.?438|doze meses/,
    aviso: 'Na violência doméstica e familiar contra a mulher, o prazo para queixa ou representação passou de 6 para 12 meses (Lei nº 15.438/2026). Nos demais casos continua em 6 meses.',
  },
  {
    ate: 2026,
    disciplinas: PUBLICO,
    termo: /improbidade.{0,250}prescri|prescri.{0,250}improbidade/,
    aviso: 'Em julho de 2026 o STF derrubou a prescrição intercorrente pela metade na Lei de Improbidade (ADIs 7.156 e 7.236): interrompido, o prazo volta a correr por 8 anos, com teto de 20.',
  },
  {
    ate: 2025,
    disciplinas: PENAIS,
    termo: /perfil genetico|material genetico|banco de dados genetico/,
    aviso: 'A Lei nº 15.295/2025 ampliou a coleta de DNA da LEP: hoje ela alcança todo condenado a pena de reclusão em regime inicial fechado (art. 9º-A).',
  },
  {
    ate: 2025,
    disciplinas: ['constitucional', 'dir-administrativo', 'legislacao-estadual', 'legislacao-especial'],
    termo: /acumula(cao|r|veis).{0,120}(cargos?|professor)/,
    aviso: 'A EC nº 138/2025 passou a permitir ao professor acumular o cargo com outro de qualquer natureza, se houver compatibilidade de horários (art. 37, XVI, "b").',
  },
  {
    ate: 2026,
    disciplinas: ['constitucional'],
    termo: /(quarenta e quatro|44) (\(quarenta e quatro\) )?horas/,
    aviso: 'A EC nº 141/2026 reduziu a jornada semanal máxima do art. 7º, XIII, de 44 para 40 horas, com dois dias de repouso. A mudança é gradual: 42 horas desde dezembro de 2026 e 40 horas a partir de dezembro de 2027.',
  },
  {
    ate: 2021,
    disciplinas: PUBLICO,
    termo: /improbidade|8\.?429/,
    salvo: /14\.?230/,
    aviso: 'A Lei nº 14.230/2021 reformou a Lei de Improbidade: a modalidade culposa acabou e todo ato exige dolo. Confira o gabarito à luz da redação atual.',
  },
  {
    ate: 2023,
    disciplinas: PUBLICO,
    termo: /licita(cao|coes|torio|r\b)|8\.?666|10\.?520|pregao|dispensa de licit|inexigibilidade/,
    salvo: /14\.?133/,
    aviso: 'As Leis nº 8.666/1993 e 10.520/2002 foram revogadas em 30/12/2023. Hoje a matéria é regida pela Lei nº 14.133/2021.',
  },
  {
    ate: 2019,
    disciplinas: PENAIS,
    termo: /abuso de autoridade|4\.?898/,
    salvo: /13\.?869/,
    aviso: 'A Lei nº 4.898/1965 foi revogada pela Lei nº 13.869/2019, em vigor desde janeiro de 2020, que trouxe novos tipos e exige finalidade específica do agente.',
  },
  {
    ate: 2024,
    disciplinas: PENAIS,
    termo: /feminicidio/,
    aviso: 'Desde a Lei nº 14.994/2024 o feminicídio é crime autônomo (art. 121-A do CP), com pena de 20 a 40 anos, e não mais uma qualificadora do homicídio.',
  },
  {
    ate: 2024,
    termo: /saidas? temporaria/,
    aviso: 'A Lei nº 14.843/2024 restringiu a saída temporária, que hoje se limita, em regra, à frequência a curso e não alcança condenados por crime hediondo ou com violência ou grave ameaça contra pessoa.',
  },
  {
    ate: 2024,
    disciplinas: PENAIS,
    termo: /(consumo pessoal|uso pessoal|consumo proprio|uso proprio|usuario de droga)/,
    aviso: 'Em junho de 2024, no Tema 506, o STF decidiu que portar maconha para uso pessoal não é crime, e sim ilícito não penal, com presunção relativa de até 40 g ou 6 plantas fêmeas.',
  },
  {
    ate: 2024,
    disciplinas: PENAIS,
    termo: /descumpri\w* .{0,40}medidas? protetivas?/,
    aviso: 'A Lei nº 14.994/2024 elevou a pena do descumprimento de medida protetiva (art. 24-A da Lei Maria da Penha) para reclusão de 2 a 5 anos, e multa.',
  },
  {
    ate: 2024,
    disciplinas: ['constitucional', 'dir-processual-penal'],
    termo: /foro (por prerrogativa|privilegiado|especial por)/,
    aviso: 'Em março de 2025 o STF ampliou o alcance do foro por prerrogativa de função: nos crimes funcionais, ele permanece mesmo depois da saída do cargo.',
  },
  {
    ate: 2023,
    disciplinas: MILITAR,
    termo: /codigo penal militar|\bcpm\b|crimes? (propriamente |impropriamente )?militar/,
    salvo: /14\.?688/,
    aviso: 'A Lei nº 14.688/2023 atualizou o Código Penal Militar. Compare a resposta com a redação atual do artigo cobrado.',
  },
  {
    ate: 2017,
    disciplinas: MILITAR,
    termo: /justica militar|crimes? militar/,
    aviso: 'A Lei nº 13.491/2017 ampliou o conceito de crime militar e a competência da Justiça Militar.',
  },
  {
    ate: 2023,
    disciplinas: ['constitucional'],
    termo: /(perd\w+|perda|cancelad\w+|adquir\w+|aquisicao|outra).{0,60}nacionalidade|nacionalidade.{0,60}(perd\w+|perda|cancelad\w+)|naturaliza/,
    salvo: /131\/2023/,
    aviso: 'A EC nº 131/2023 mudou o art. 12 da Constituição: adquirir outra nacionalidade deixou de causar, por si só, a perda da brasileira.',
  },
  {
    ate: 2023,
    disciplinas: [...PENAIS, 'constitucional'],
    salvo: /14\.?532/,
    termo: /injuria (racial|preconceituosa|qualificada)|7\.?716/,
    aviso: 'A Lei nº 14.532/2023 levou a injúria racial para a Lei nº 7.716/1989, equiparando-a ao crime de racismo.',
  },
  {
    ate: 2020,
    disciplinas: ['ctb-especifica', 'contran-mbft'],
    termo: /\d+ pontos|pontuacao|pontos na (cnh|carteira|habilitacao)|validade d[ao] (cnh|carteira|exame)|suspensao do direito de dirigir|exame toxicologico|recall/,
    aviso: 'A Lei nº 14.071/2020, em vigor desde abril de 2021, mudou o limite de pontos para suspensão, a validade da CNH e outras regras do CTB.',
  },
  {
    ate: 2019,
    disciplinas: ['constitucional', 'dir-administrativo', 'direitos-humanos'],
    termo: /aposentadoria/,
    aviso: 'A EC nº 103/2019 reformou as regras de aposentadoria dos servidores públicos.',
  },
  {
    ate: 2019,
    disciplinas: ['constitucional', 'execucao-penal'],
    termo: /orgaos d[ae] seguranca publica|seguranca publica.{0,60}(exercida|orgaos)/,
    salvo: /policias? pena(l|is)/,
    aviso: 'A EC nº 104/2019 incluiu as polícias penais entre os órgãos de segurança pública do art. 144 da Constituição.',
  },
  {
    ate: 2019,
    disciplinas: ['constitucional', 'dir-processual-penal'],
    termo: /execucao provisoria da pena|segunda instancia/,
    aviso: 'Em novembro de 2019 o STF decidiu que a pena só pode ser executada depois do trânsito em julgado, ressalvada a regra própria do Tribunal do Júri.',
  },
  {
    ate: 2018,
    disciplinas: PENAIS,
    termo: /estupro|dignidade sexual|assedio sexual|ato obsceno|importunacao/,
    aviso: 'A Lei nº 13.718/2018 criou o crime de importunação sexual e tornou pública incondicionada a ação penal dos crimes contra a dignidade sexual.',
  },
  {
    ate: 2019,
    disciplinas: PENAIS,
    termo: /\broubo\b.{0,400}\barma\b|\barma\b.{0,400}\broubo\b/,
    aviso: 'As Leis nº 13.654/2018 e 13.964/2019 mudaram as majorantes do roubo com emprego de arma branca, de arma de fogo e de arma de uso restrito ou proibido.',
  },
  {
    ate: 2025,
    disciplinas: PENAIS,
    termo: /(atenua\w+.{0,80}confissao|confissao.{0,80}atenua|sumulas? n?.{0,4}(545|630))/,
    aviso: 'Em setembro de 2025 o STJ reviu as Súmulas 545 e 630 (Tema 1.194): a confissão atenua a pena mesmo sem ter sido usada para formar o convencimento do juiz.',
  },
  {
    ate: 2019,
    disciplinas: PENAIS,
    termo: /progressao de regime|prisao preventiva|livramento condicional|cadeia de custodia|crimes? hediondo|organizac(ao|oes) criminosa|colaboracao premiada|delacao premiada|estelionato|trinta anos|30 anos|arquivamento do inquerito|interceptacao|regime disciplinar diferenciado/,
    salvo: /13\.?964/,
    aviso: 'O Pacote Anticrime (Lei nº 13.964/2019) mexeu neste tema depois da prova. Confira a redação atual antes de memorizar o gabarito.',
  },
  {
    ate: 2023,
    disciplinas: ['direito-militar-estadual'],
    termo: /decreto-lei n?.{0,4}667|lei organica/,
    aviso: 'A Lei nº 14.751/2023 instituiu a Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares.',
  },
  {
    ate: 2023,
    disciplinas: ['estatuto-pcma', 'legislacao-estadual'],
    termo: /policia(is)? civi(l|s)/,
    aviso: 'A Lei nº 14.735/2023 instituiu a Lei Orgânica Nacional das Polícias Civis. Confira também a versão atual do estatuto estadual.',
  },
  {
    ate: 2019,
    disciplinas: ['informatica'],
    termo: /windows (xp|vista|7|8)|office 20(03|07|10|13)|(word|excel|powerpoint|outlook) 20(03|07|10|13)|internet explorer/,
    aviso: 'A questão cita versões da época da prova. O conceito continua útil, mas menus e atalhos podem ter mudado.',
  },
];

const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ');

export function avisarMudancaLegislativa(
  questao: Pick<Questao, 'ano' | 'disciplinaId' | 'assunto' | 'enunciado' | 'alternativas' | 'gabaritoOficial'>
): string | undefined {
  if (questao.ano > 2026) return undefined;
  // Distratores e comentário citam institutos de passagem: vale o que a questão realmente cobra.
  const correta = questao.alternativas?.find((a) => a.letra === questao.gabaritoOficial)?.texto ?? '';
  const texto = normalizar([questao.assunto, questao.enunciado, correta].join(' '));
  const avisos = MUDANCAS.filter(
    (m) =>
      questao.ano <= m.ate &&
      (!m.disciplinas || m.disciplinas.includes(questao.disciplinaId)) &&
      m.termo.test(texto) &&
      !m.salvo?.test(texto)
  ).map((m) => m.aviso);
  // Mais de dois avisos viram ruído: as regras estão em ordem de especificidade.
  return avisos.length ? avisos.slice(0, 2).join(' ') : undefined;
}
