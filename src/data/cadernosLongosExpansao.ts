import { CadernoCompletoOficial } from '../types/autonomy';
import { QUESTOES_DATA } from './questoes';
import { Questao } from '../types';

type QuestaoCadernoComTexto = Questao & { textoBaseId?: string; blocoId?: string };

const CADERNO_PCTO_BASE: CadernoCompletoOficial = {
  id: 'caderno-completo-pcto',
  concursoId: 'pcto-investigador',
  titulo: 'Caderno Completo PC-TO — Oficial Investigador (CEBRASPE 2027 · A–E Sem Penalidade)',
  subtitulo:
    '24 itens completos cobrindo todas as 12 disciplinas do edital PC-TO (323 vagas): textos longos, Estatuto PC-TO (Lei 3.461/2019), unificação (Lei 4.653/2025), Informática, Contabilidade, Estatística, DH e História/Geo TO.',
  banca: 'CEBRASPE / CESPE',
  anoReferencia: 2027,
  formato: 'MULTIPLA_ESCOLHA',
  duracaoMinutos: 90,
  fatorPenalidade: 0,
  notaCortePercentual: 50,
  textosBase: [
    {
      id: 'txt-pcto-port-1',
      titulo: 'Texto I — Integração Investigativa e Cadeia Digital na Segurança Pública do Tocantins',
      referencia: 'Texto editorial calibrado no padrão CEBRASPE · Língua Portuguesa & Atualidades TO',
      categoria: 'PORTUGUES',
      paragrafos: [
        'A unificação das antigas carreiras de agente e escrivão no cargo de Oficial Investigador de Polícia, consolidada no Tocantins em consonância com a Lei Orgânica Nacional das Polícias Civis (Lei Federal nº 14.735/2023), transcende a mera reorganização nominal de quadros. Trata-se de uma resposta institucional à complexidade da criminalidade contemporânea, que opera simultaneamente em rodovias federais como a BR-153, em fluxos financeiros ocultos e em ambientes digitais descentralizados.',
        'Nesse contexto, a eficiência do inquérito policial passa a depender diretamente do domínio técnico de ferramentas de análise de dados, consultas estruturadas a bancos relacionais e verificação de integridade criptográfica de evidências digitais. Não basta apreender um dispositivo eletrônico: sem a geração imediata de hash verificável e o registro cronológico de custódia, o vestígio perde confiabilidade probatória perante o juízo.',
        'Todavia, nenhum ganho operacional legitima o afastamento das garantias constitucionais e convencionais. Quanto maior a capacidade investigativa do Estado tocantinense, tanto mais rigorosa deve ser a observância ao Pacto de San José da Costa Rica, à reserva de jurisdição e ao estatuto disciplinar vigente, sob pena de transformar a própria investigação em fonte de nulidades.',
      ],
    },
    {
      id: 'txt-pcto-caso-2',
      titulo: 'Texto II — Relatório Integrado da Operação Tocantins Seguro (Palmas / Araguaína)',
      referencia: 'Caso Integrado · Legislação TO, Informática, Contabilidade, Estatística, Penal e CPP',
      categoria: 'CASO_POLICIAL',
      paragrafos: [
        'Durante a Operação Tocantins Seguro, deflagrada em Palmas e Araguaína/TO, a equipe de Oficiais Investigadores da PC-TO cumpriu mandado judicial expedido para apurar esquema de lavagem de dinheiro vinculado ao tráfico interestadual pela BR-153. No imóvel alvo foram apreendidos um servidor local contendo banco de dados SQL de movimentações contábeis, balancetes empresariais com discrepância entre ativo circulante e passivo exigível, e três celulares utilizados pelo grupo.',
        'No momento da apreensão, o investigador responsável desconectou o servidor da rede mantendo registro fotográfico da tela, calculou o código hash SHA-256 da imagem forense gerada e lacrou cada aparelho em embalagem inviolável com numeração individualizada. Um dos integrantes da equipe sugeriu acessar o conteúdo privado de conversas no aplicativo do preso antes da autorização judicial complementar; a chefia recusou a medida imediatamente, invocando o art. 5º, XII, da CF/88 e a Lei de Abuso de Autoridade (Lei nº 13.869/2019).',
        'Ao analisar o relatório financeiro da operação, o setor técnico apurou que os depósitos suspeitos realizados em sete dias consecutivos foram, em milhares de reais: 12, 14, 15, 15, 18, 20 e 186. Na sequência, durante o procedimento disciplinar interno que apurou eventual vazamento sigiloso ocorrido no curso das diligências, aplicaram-se as normas da Lei Estadual nº 3.461/2019 (Estatuto da PC-TO), observando-se subsidiariamente a Lei nº 1.818/2007 quanto às regras gerais dos servidores civis do Tocantins.',
      ],
    },
  ],
  blocos: [
    {
      id: 'bloco-pcto-1',
      nome: 'Bloco I — Língua Portuguesa, Conhecimentos de TO e RLM (Textos I e II)',
      descricao: 'Compreensão textual CEBRASPE, reescrita, História/Geo do Tocantins e raciocínio lógico-matemático.',
      notaMinimaBloco: 3,
      questoesIds: ['cad-pcto-q1', 'cad-pcto-q2'],
    },
    {
      id: 'bloco-pcto-2',
      nome: 'Bloco II — Núcleo Técnico e Jurídico Integrado PC-TO',
      descricao: 'Informática, Contabilidade, Estatística, Legislação Estadual TO, Dir. Constitucional, Adm., Penal, CPP e DH.',
      notaMinimaBloco: 6,
      questoesIds: ['cad-pcto-q3', 'cad-pcto-q4'],
    },
  ],
  questoes: [
    {
      id: 'cad-pcto-q1',
      textoBaseId: 'txt-pcto-port-1',
      blocoId: 'bloco-pcto-1',
      tipo: 'INEDITA',
      concursoAlvo: ['pcto-investigador'],
      formato: 'MULTIPLA_ESCOLHA',
      banca: 'CEBRASPE / CESPE',
      concursoOrigem: 'Caderno Completo PC-TO 2027',
      cargoOrigem: 'Oficial Investigador de Polícia',
      ano: 2027,
      numeroOriginal: 1,
      disciplinaId: 'lingua-portuguesa',
      disciplinaNome: 'Língua Portuguesa',
      topicoId: 'interpretacao-textual',
      topicoNome: 'Interpretação de Texto e Coesão',
      enunciado: 'Considerando as ideias e a organização argumentativa do Texto I, assinale a opção correta.',
      alternativas: [
        { letra: 'A', texto: 'A unificação das carreiras na PC-TO resume-se à mudança nominal dos cargos, sem impacto sobre as competências investigativas.' },
        { letra: 'B', texto: 'A simples apreensão física de um dispositivo eletrônico garante, por si só, validade probatória plena da evidência digital.' },
        { letra: 'C', texto: 'O fortalecimento técnico da investigação policial deve coexistir com o respeito às garantias constitucionais, convencionais e disciplinares.' },
        { letra: 'D', texto: 'A reserva de jurisdição foi flexibilizada no Tocantins em razão da criação do cargo de Oficial Investigador pela Lei Federal nº 14.735/2023.' },
        { letra: 'E', texto: 'O emprego de hash criptográfico substitui integralmente o registro cronológico de cadeia de custódia previsto no CPP.' },
      ],
      gabaritoOficial: 'C',
      explicacao: 'A alternativa C sintetiza o argumento central do Texto I, especialmente o 3º parágrafo: o ganho operacional e tecnológico da PC-TO não legitima o afastamento das garantias constitucionais, do Pacto de San José da Costa Rica, da reserva de jurisdição e do estatuto disciplinar vigente. As demais opções contradizem diretamente os §§ 1º e 2º.',
      conceitoChave: 'Síntese textual e eliminação de extremos contraditórios',
      padraoCobranca: 'Compreensão global no padrão CEBRASPE (A–E)',
      padraoErroExplorado: 'Reducionismo ("resume-se"), suficiência indevida ("por si só") e flexibilização inexistente.',
      armadilhaIdentificada: 'A alternativa E tenta seduzir quem conhece hash ao afirmar que ele substitui o registro cronológico.',
      estrategiaResolucao: 'Releia as frases iniciais dos três parágrafos do Texto I e elimine qualquer opção com termos absolutos.',
      nivelDificuldade: 'Médio',
      statusLegislacao: 'VIGENTE',
      fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm',
      fonteNome: 'CEBRASPE / CESPE · Caderno Completo PC-TO',
    },
    {
      id: 'cad-pcto-q2',
      textoBaseId: 'txt-pcto-port-1',
      blocoId: 'bloco-pcto-1',
      tipo: 'INEDITA',
      concursoAlvo: ['pcto-investigador'],
      formato: 'MULTIPLA_ESCOLHA',
      banca: 'CEBRASPE / CESPE',
      concursoOrigem: 'Caderno Completo PC-TO 2027',
      cargoOrigem: 'Oficial Investigador de Polícia',
      ano: 2027,
      numeroOriginal: 2,
      disciplinaId: 'lingua-portuguesa',
      disciplinaNome: 'Língua Portuguesa',
      topicoId: 'coesao-reescrita',
      topicoNome: 'Coesão e Conectivos',
      enunciado: 'No início do 3º parágrafo do Texto I, o vocábulo "Todavia" introduz ideia de oposição e poderia ser substituído, sem alteração de sentido nem prejuízo gramatical, por:',
      alternativas: [
        { letra: 'A', texto: 'Porquanto' },
        { letra: 'B', texto: 'Consoante' },
        { letra: 'C', texto: 'Entretanto' },
        { letra: 'D', texto: 'Por conseguinte' },
        { letra: 'E', texto: 'Outrossim' },
      ],
      gabaritoOficial: 'C',
      explicacao: '"Todavia" é conjunção coordenativa adversativa (ideia de contraste/ressalva). "Entretanto" pertence à mesma classe e preserva sentido e pontuação originais. "Porquanto" indica causa/explicação; "Consoante" indica conformidade; "Por conseguinte" indica conclusão; "Outrossim" indica adição.',
      conceitoChave: 'Valor semântico das conjunções adversativas',
      padraoCobranca: 'Substituição lexical clássica da banca CEBRASPE',
      padraoErroExplorado: 'Confundir "porquanto" (causal) com "contudo/todavia" (adversativo).',
      armadilhaIdentificada: 'Palavras formais como "outrossim" e "porquanto" costumam enganar em substituições de adversativas.',
      estrategiaResolucao: 'Substitua mentalmente por "mas/porém": apenas "entretanto" mantém o contraste argumentativo.',
      nivelDificuldade: 'Fácil',
      statusLegislacao: 'VIGENTE',
      fonteOficialUrl: 'https://www.cebraspe.org.br',
      fonteNome: 'CEBRASPE / CESPE · Caderno Completo PC-TO',
    },
    {
      id: 'cad-pcto-q3',
      textoBaseId: 'txt-pcto-caso-2',
      blocoId: 'bloco-pcto-2',
      tipo: 'INEDITA',
      concursoAlvo: ['pcto-investigador'],
      formato: 'MULTIPLA_ESCOLHA',
      banca: 'CEBRASPE / CESPE',
      concursoOrigem: 'Caderno Completo PC-TO 2027',
      cargoOrigem: 'Oficial Investigador de Polícia',
      ano: 2027,
      numeroOriginal: 3,
      disciplinaId: 'estatistica',
      disciplinaNome: 'Estatística',
      topicoId: 'medidas-tendencia-central',
      topicoNome: 'Mediana vs Média em Valores Atípicos',
      enunciado: 'Com base na série de depósitos suspeitos citada no Texto II (12, 14, 15, 15, 18, 20 e 186 mil reais), assinale a afirmação estatisticamente correta.',
      alternativas: [
        { letra: 'A', texto: 'A média aritmética (40 mil reais) é a medida de posição mais resistente ao valor atípico (186 mil reais).' },
        { letra: 'B', texto: 'A mediana da série é 15 mil reais e sofre menor distorção causada pelo outlier 186 do que a média aritmética.' },
        { letra: 'C', texto: 'A moda da distribuição é 18 mil reais, pois corresponde ao valor imediatamente anterior ao máximo regular.' },
        { letra: 'D', texto: 'A exclusão do valor 186 aumenta a média aritmética e reduz a amplitude total da série.' },
        { letra: 'E', texto: 'A distribuição apresenta assimetria negativa (cauda alongada à esquerda) em razão da presença do valor 186.' },
      ],
      gabaritoOficial: 'B',
      explicacao: 'Ordenados os 7 valores (12, 14, 15, 15, 18, 20, 186), o termo central (4º elemento) é a mediana = 15 mil reais, enquanto a moda também é 15 e a média = (12+14+15+15+18+20+186)/7 = 280/7 = 40 mil reais. Como média > mediana, há forte assimetria positiva (à direita) puxada pelo outlier 186, tornando a mediana mais robusta.',
      conceitoChave: 'Robustez da mediana frente a outliers e assimetria positiva',
      padraoCobranca: 'Cálculo rápido e interpretação de distribuição em provas policiais',
      padraoErroExplorado: 'Achar que a média é resistente a extremos ou inverter o lado da assimetria.',
      armadilhaIdentificada: 'Quando a cauda vai para valores altos (186), a assimetria é positiva (à direita), nunca negativa.',
      estrategiaResolucao: 'Conte n=7, ache a posição (7+1)/2 = 4º termo (15) e compare com a média (40).',
      nivelDificuldade: 'Médio',
      statusLegislacao: 'VIGENTE',
      fonteOficialUrl: 'https://www.cebraspe.org.br',
      fonteNome: 'CEBRASPE / CESPE · Caderno Completo PC-TO',
    },
    {
      id: 'cad-pcto-q4',
      textoBaseId: 'txt-pcto-caso-2',
      blocoId: 'bloco-pcto-2',
      tipo: 'INEDITA',
      concursoAlvo: ['pcto-investigador'],
      formato: 'MULTIPLA_ESCOLHA',
      banca: 'CEBRASPE / CESPE',
      concursoOrigem: 'Caderno Completo PC-TO 2027',
      cargoOrigem: 'Oficial Investigador de Polícia',
      ano: 2027,
      numeroOriginal: 4,
      disciplinaId: 'estatuto-pcto',
      disciplinaNome: 'Legislação Especial & Estatuto PC-TO',
      topicoId: 'legislacao-to-pcto',
      topicoNome: 'Cadeia de Custódia, Hash e Regime Disciplinar PC-TO',
      enunciado: 'A conduta narrada no Texto II — geração de hash SHA-256, acondicionamento lacrado, recusa ao acesso de mensagens sem autorização judicial e aplicação da Lei nº 3.461/2019 — revela que:',
      alternativas: [
        { letra: 'A', texto: 'a recusa da chefia violou o dever de eficiência, pois a apreensão física do celular autoriza a leitura irrestrita das mensagens privadas sem ordem judicial.' },
        { letra: 'B', texto: 'a norma estatutária correta para reger o procedimento disciplinar da PC-TO é a Lei Estadual nº 8.508/2006.' },
        { letra: 'C', texto: 'os procedimentos respeitaram a cadeia de custódia (arts. 158-A a 158-F do CPP), a jurisprudência do STJ sobre sigilo de dados em celulares e o Estatuto vigente da PC-TO (Lei nº 3.461/2019).' },
        { letra: 'D', texto: 'o algoritmo hash SHA-256 permite a reversão matemática direta da assinatura digital para reconstruir arquivos eventualmente apagados.' },
        { letra: 'E', texto: 'a Lei Estadual nº 1.818/2007 revogou integralmente a Lei nº 3.461/2019 e proíbe normas estatutárias específicas para carreiras policiais no Tocantins.' },
      ],
      gabaritoOficial: 'C',
      explicacao: 'A alternativa C integra os três pilares do caso: (1) geração de hash e lacre preservam a cadeia de custódia dos arts. 158-A a 158-F do CPP (hash é unidirecional, não reversível!); (2) segundo STJ e art. 5º, XII, CF/88, a apreensão do aparelho não autoriza devassar mensagens privadas sem autorização judicial (salvo consentimento válido ou situações excepcionais estritas); (3) o Estatuto vigente da PC-TO é a Lei Estadual nº 3.461/2019 (não confundir com a Lei 8.508/2006, que é do Maranhão!), com aplicação subsidiária da Lei nº 1.818/2007.',
      conceitoChave: 'Separação TO vs MA + cadeia de custódia digital + STJ celular',
      padraoCobranca: 'Questão interdisciplinar típica do bloco específico PC-TO',
      padraoErroExplorado: 'Misturar lei estatual do MA (8.508/06) com a do TO (3.461/19) ou tratar hash como criptografia reversível.',
      armadilhaIdentificada: 'A alternativa B testa diretamente se o candidato confunde PCMA (8.508/2006) com PC-TO (3.461/2019).',
      estrategiaResolucao: 'Marque mentalmente: TO = 3.461/2019 (Estatuto PC-TO) + 4.653/2025 (Unificação) + 1.818/2007 (Civil TO); SHA-256 = unidirecional.',
      nivelDificuldade: 'Difícil',
      statusLegislacao: 'VIGENTE',
      fonteOficialUrl: 'https://www.al.to.leg.br',
      fonteNome: 'AL-TO / STJ · Caderno Completo PC-TO',
    },
  ],
};

function escolherExtrasParaCaderno(
  caderno: CadernoCompletoOficial,
  metaTotal: number,
  idsUsadosGlobal: Set<string>
): QuestaoCadernoComTexto[] {
  const faltam = Math.max(0, metaTotal - caderno.questoes.length);
  if (faltam === 0) return [];

  const idsJaNoCaderno = new Set(caderno.questoes.map((q) => q.id));
  const candidatosMesmoConcursoEFormato = QUESTOES_DATA.filter(
    (q) =>
      q.formato === caderno.formato &&
      q.concursoAlvo.includes(caderno.concursoId) &&
      !idsJaNoCaderno.has(q.id) &&
      !idsUsadosGlobal.has(q.id)
  );

  // Prioriza questões curadas recentes e de disciplinas variadas
  const ordenados = [...candidatosMesmoConcursoEFormato].sort((a, b) => {
    const pesoA = (a.tipo === 'INEDITA' || a.tipo === 'ADAPTADA' ? 1 : 0) + (a.ano >= 2024 ? 1 : 0);
    const pesoB = (b.tipo === 'INEDITA' || b.tipo === 'ADAPTADA' ? 1 : 0) + (b.ano >= 2024 ? 1 : 0);
    return pesoB - pesoA || b.ano - a.ano;
  });

  const porDisciplina = new Map<string, Questao[]>();
  for (const q of ordenados) {
    const lista = porDisciplina.get(q.disciplinaId) || [];
    lista.push(q);
    porDisciplina.set(q.disciplinaId, lista);
  }

  // Round-robin entre disciplinas para cobertura equilibrada de todo o edital
  const selecionadas: Questao[] = [];
  const chavesDisciplinas = Array.from(porDisciplina.keys());
  let rodada = 0;
  while (selecionadas.length < faltam && chavesDisciplinas.length > 0) {
    let adicionouNaRodada = false;
    for (const disc of chavesDisciplinas) {
      if (selecionadas.length >= faltam) break;
      const fila = porDisciplina.get(disc)!;
      if (rodada < fila.length) {
        selecionadas.push(fila[rodada]);
        adicionouNaRodada = true;
      }
    }
    if (!adicionouNaRodada) break;
    rodada += 1;
  }

  // Fallback: completa com questões do mesmo concurso (se houver) ou mesmo formato
  if (selecionadas.length < faltam) {
    const usadosLocal = new Set(selecionadas.map((s) => s.id));
    for (const q of QUESTOES_DATA) {
      if (selecionadas.length >= faltam) break;
      if (
        q.formato === caderno.formato &&
        !idsJaNoCaderno.has(q.id) &&
        !idsUsadosGlobal.has(q.id) &&
        !usadosLocal.has(q.id)
      ) {
        selecionadas.push(q);
        usadosLocal.add(q.id);
      }
    }
  }

  const textoPort = caderno.textosBase.find((t) => t.categoria === 'PORTUGUES')?.id || caderno.textosBase[0]?.id;
  const textoCaso =
    caderno.textosBase.find((t) => t.categoria !== 'PORTUGUES')?.id || caderno.textosBase[0]?.id;
  const blocoPort = caderno.blocos[0]?.id;
  const blocoEsp = caderno.blocos[caderno.blocos.length - 1]?.id || caderno.blocos[0]?.id;

  return selecionadas.map((q, idx) => {
    idsUsadosGlobal.add(q.id);
    const isPortugues = q.disciplinaId.includes('portugues');
    return {
      ...q,
      id: `${caderno.id}-ext-${idx + 1}-${q.id}`,
      numeroOriginal: caderno.questoes.length + idx + 1,
      textoBaseId: isPortugues ? textoPort : textoCaso,
      blocoId: isPortugues ? blocoPort : blocoEsp,
      fonteOficialUrl: q.fonteOficialUrl || 'https://www.planalto.gov.br',
      fonteNome: q.fonteNome || `${caderno.banca} · Caderno Completo MetaConcursos`,
    };
  });
}

/**
 * Expande os 7 cadernos originais para >= 22 itens cada (preservando todos os IDs originais)
 * e adiciona o 8º caderno oficial completo PC-TO (24 itens A–E sem penalidade).
 */
export function construirCadernosCompletosExpandidos(
  cadernosBase: CadernoCompletoOficial[]
): CadernoCompletoOficial[] {
  const todos = [...cadernosBase, CADERNO_PCTO_BASE];
  const idsUsadosGlobal = new Set<string>();

  return todos.map((caderno) => {
    const metaTotal = caderno.id === 'caderno-completo-pcto' ? 24 : 22;
    const extras = escolherExtrasParaCaderno(caderno, metaTotal, idsUsadosGlobal);
    const questoesFinais = [...caderno.questoes, ...extras];

    // Sincroniza blocos com os IDs das questões extras adicionadas
    const blocosAtualizados = caderno.blocos.map((bloco) => ({
      ...bloco,
      questoesIds: [
        ...bloco.questoesIds,
        ...extras.filter((q) => q.blocoId === bloco.id).map((q) => q.id),
      ],
    }));

    return {
      ...caderno,
      duracaoMinutos: Math.max(caderno.duracaoMinutos, caderno.id === 'caderno-completo-pcto' ? 90 : 75),
      blocos: blocosAtualizados,
      questoes: questoesFinais,
    };
  });
}
