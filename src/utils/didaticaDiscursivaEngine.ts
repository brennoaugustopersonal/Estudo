import type { TopicoTeoriaItem } from '../data/teoriaCompleta';
import type { ProvaDiscursivaCaso } from '../data/discursivas';

export type CamadaDidaticaId = 'COMPLETA' | 'MODO_DIRETO' | 'MODO_PROVA' | 'APLICACAO_PRATICA';

export interface QuadroComparativoItem {
  conceitoA: string;
  conceitoB: string;
  diferencaChave: string;
}

export interface PassoAplicacaoPratica {
  passo: number;
  titulo: string;
  acao: string;
}

export interface CamadasDidaticasTopico {
  resumoUmaFrase: string;
  analogiaCotidiano: string;
  sinalAlertaProva: string;
  quadroNaoConfunda: QuadroComparativoItem[];
  passoAPassoAplicado: PassoAplicacaoPratica[];
  checklistMemorizacao: string[];
}

export interface ParagrafoEsqueletoDiscursiva {
  ordem: number;
  titulo: string;
  linhasSugeridas: string;
  objetivo: string;
  modeloInicio: string;
}

export interface GrupoConectivos {
  categoria: string;
  conectivos: string[];
}

export interface EsqueletoDiscursivaGuiado {
  casoId: string;
  paragrafos: ParagrafoEsqueletoDiscursiva[];
  conectivos: GrupoConectivos[];
  rascunhoBase: string;
}

const QUADROS_POR_AREA: Record<string, QuadroComparativoItem[]> = {
  portugues: [
    {
      conceitoA: 'Complemento Nominal',
      conceitoB: 'Adjunto Adnominal',
      diferencaChave:
        'Complemento nominal é paciente (alvo da ação) e liga-se a substantivo abstrato, adjetivo ou advérbio; adjunto adnominal é agente/posse e liga-se a substantivo.',
    },
    {
      conceitoA: 'Crase Obrigatória',
      conceitoB: 'Crase Facultativa',
      diferencaChave:
        'Obrigatória antes de locuções femininas e regência "a" + artigo "a"; facultativa antes de nome próprio feminino, pronome possessivo feminino singular e após "até".',
    },
  ],
  constitucional: [
    {
      conceitoA: 'Direitos Fundamentais (Art. 5º)',
      conceitoB: 'Direitos Sociais (Art. 6º)',
      diferencaChave:
        'Art. 5º foca em liberdades individuais/coletivas e remédios constitucionais; Art. 6º traz prestações positivas do Estado (educação, saúde, segurança, moradia).',
    },
    {
      conceitoA: 'Competência Privativa (Art. 22)',
      conceitoB: 'Competência Concorrente (Art. 24)',
      diferencaChave:
        'Privativa da União pode ser delegada por Lei Complementar aos Estados; Concorrente divide normas gerais (União) e suplementares (Estados/DF).',
    },
  ],
  administrativo: [
    {
      conceitoA: 'Anulação do Ato',
      conceitoB: 'Revogação do Ato',
      diferencaChave:
        'Anulação corrige ilegalidade (efeito ex tunc — retroage; Administração ou Judiciário); Revogação retira ato legal por conveniência/oportunidade (ex nunc; só Administração).',
    },
    {
      conceitoA: 'Desconcentração',
      conceitoB: 'Descentralização',
      diferencaChave:
        'Desconcentração cria órgãos internos na mesma pessoa jurídica (há hierarquia); Descentralização transfere serviço a outra pessoa jurídica (autarquia/concessionária — vinculação).',
    },
  ],
  penal: [
    {
      conceitoA: 'Dolo Eventual',
      conceitoB: 'Culpa Consciente',
      diferencaChave:
        'Em ambos há previsão do resultado: no dolo eventual o agente assume o risco ("tanto faz"); na culpa consciente acredita sinceramente que consegue evitá-lo.',
    },
    {
      conceitoA: 'Flagrante Preparado',
      conceitoB: 'Flagrante Esperado',
      diferencaChave:
        'Preparado (provocado) torna o crime impossível (Súmula 145 STF); Esperado é válido porque a polícia apenas aguarda sem induzir o autor.',
    },
  ],
  rlm: [
    {
      conceitoA: 'Condicional (P → Q)',
      conceitoB: 'Negação da Condicional',
      diferencaChave:
        'P → Q só é falsa quando P=V e Q=F; sua negação é "P e não Q" (regra do MANÉ: mantém a primeira e nega a segunda).',
    },
    {
      conceitoA: 'Equivalência Contrapositiva',
      conceitoB: 'Equivalência Disjuntiva',
      diferencaChave:
        'P → Q equivale a (~Q → ~P) ("volta negando") e também a (~P ∨ Q) ("nega a primeira OU mantém a segunda").',
    },
  ],
  informatica: [
    {
      conceitoA: 'Phishing',
      conceitoB: 'Ransomware',
      diferencaChave:
        'Phishing engana o usuário para roubar credenciais/dados; Ransomware criptografa arquivos e exige resgate financeiro.',
    },
    {
      conceitoA: 'Autenticidade',
      conceitoB: 'Integridade',
      diferencaChave:
        'Autenticidade comprova quem enviou a mensagem (assinatura digital); Integridade garante que o conteúdo não foi alterado no caminho (hash).',
    },
  ],
  militar: [
    {
      conceitoA: 'Hierarquia Militar',
      conceitoB: 'Disciplina Militar',
      diferencaChave:
        'Hierarquia é a ordenação da autoridade em níveis diferentes (postos e graduações); Disciplina é a rigorosa observância das leis, regulamentos e ordens.',
    },
    {
      conceitoA: 'Crime Propriamente Militar',
      conceitoB: 'Crime Impropriamente Militar',
      diferencaChave:
        'Propriamente militar só existe no CPM e só pode ser praticado por militar (ex.: deserção); Impropriamente militar tem previsão também no CP comum.',
    },
  ],
  fisica: [
    {
      conceitoA: 'Velocidade Média (Δs/Δt)',
      conceitoB: 'Aceleração Média (Δv/Δt)',
      diferencaChave:
        'Velocidade mede a variação da posição no tempo (m/s ou km/h); Aceleração mede a variação da velocidade no tempo (m/s²).',
    },
    {
      conceitoA: 'Peso (Força = m·g)',
      conceitoB: 'Massa (kg)',
      diferencaChave:
        'Massa é constante em qualquer lugar; Peso é uma força vetorial que depende da gravidade local e é medida em Newtons (N).',
    },
  ],
  transito: [
    {
      conceitoA: 'Medida Administrativa',
      conceitoB: 'Penalidade de Trânsito',
      diferencaChave:
        'Medidas administrativas (retenção, remoção, recolhimento) têm caráter imediato e complementar; Penalidades (multa, suspensão, cassação) dependem de processo administrativo.',
    },
    {
      conceitoA: 'Parada',
      conceitoB: 'Estacionamento',
      diferencaChave:
        'Parada é a imobilização estritamente necessária para embarque/desembarque; Estacionamento é a imobilização por tempo superior a esse fim.',
    },
  ],
  contabilidade: [
    {
      conceitoA: 'Regime de Competência',
      conceitoB: 'Regime de Caixa',
      diferencaChave:
        'Na Competência, receitas e despesas são reconhecidas no fato gerador; no Caixa, apenas quando há efetivo recebimento ou pagamento.',
    },
    {
      conceitoA: 'Despesa',
      conceitoB: 'Custo',
      diferencaChave:
        'Custo é o gasto ligado diretamente à produção/prestação do serviço; Despesa refere-se aos gastos administrativos ou comerciais para gerar receita.',
    },
  ],
  sql: [
    {
      conceitoA: 'WHERE',
      conceitoB: 'HAVING',
      diferencaChave: 'WHERE filtra linhas antes do agrupamento. HAVING filtra grupos e permite condições como COUNT(*) > 1.',
    },
    {
      conceitoA: 'INNER JOIN',
      conceitoB: 'LEFT JOIN',
      diferencaChave: 'INNER JOIN exige correspondência. LEFT JOIN preserva também as linhas da esquerda sem par, com NULL nas colunas da direita.',
    },
  ],
};

// Um módulo reúne assuntos diferentes. Só use comparações cujo tema aparece na aula.
function montarQuadro(topico: TopicoTeoriaItem, ponto: string, alerta: string): QuadroComparativoItem[] {
  const titulo = topico.titulo.toLowerCase();
  if (/\bsql\b/.test(titulo)) return QUADROS_POR_AREA.sql;

  const temas: [RegExp, QuadroComparativoItem][] = [
    [/complemento nominal|adjunto adnominal/, QUADROS_POR_AREA.portugues[0]],
    [/crase/, QUADROS_POR_AREA.portugues[1]],
    [/direitos fundamentais|direitos sociais/, QUADROS_POR_AREA.constitucional[0]],
    [/competências legislativas/, QUADROS_POR_AREA.constitucional[1]],
    [/atos administrativos/, QUADROS_POR_AREA.administrativo[0]],
    [/organização administrativa|descentralização/, QUADROS_POR_AREA.administrativo[1]],
    [/teoria do crime|dolo eventual/, QUADROS_POR_AREA.penal[0]],
    [/flagrante/, QUADROS_POR_AREA.penal[1]],
    [/\bcondicional\b|de morgan/, QUADROS_POR_AREA.rlm[0]],
    [/\bcondicional\b|de morgan/, QUADROS_POR_AREA.rlm[1]],
    [/phishing|malware|ransomware/, QUADROS_POR_AREA.informatica[0]],
    [/assinatura digital|integridade/, QUADROS_POR_AREA.informatica[1]],
    [/hierarquia militar/, QUADROS_POR_AREA.militar[0]],
    [/crimes militares/, QUADROS_POR_AREA.militar[1]],
    [/cinemática/, QUADROS_POR_AREA.fisica[0]],
    [/\bdinâmica\b|leis de newton/, QUADROS_POR_AREA.fisica[1]],
    [/penalidades de trânsito|medidas administrativas/, QUADROS_POR_AREA.transito[0]],
    [/estacionamento/, QUADROS_POR_AREA.transito[1]],
    [/regime de competência/, QUADROS_POR_AREA.contabilidade[0]],
    [/custos/, QUADROS_POR_AREA.contabilidade[1]],
  ];
  const quadro = temas.filter(([padrao]) => padrao.test(titulo)).map(([, item]) => item);
  for (const par of topico.pegadinhasComparadas ?? []) {
    if (quadro.length >= 2) break;
    quadro.push({
      conceitoA: 'Referência',
      conceitoB: 'Armadilha',
      diferencaChave: `${par.certo} Atenção ao erro: ${par.pegadinha}`,
    });
  }
  if (!quadro.length) {
    quadro.push({ conceitoA: 'Ponto de estudo', conceitoB: 'Erro a evitar', diferencaChave: `${ponto} Atenção: ${alerta}` });
  }
  if (quadro.length === 1) {
    quadro.push({
      conceitoA: 'Comando',
      conceitoB: 'Resposta',
      diferencaChave: `Ao revisar “${topico.titulo}”, confira se a questão pede a afirmação correta ou a exceção. ${topico.dicasProva?.[1] || topico.subtitulo}`,
    });
  }
  return quadro;
}

export function gerarCamadasDidaticasTopico(
  _moduloId: string,
  topico: TopicoTeoriaItem
): CamadasDidaticasTopico {
  const resumoBase = (topico.resumoDoutrinario || topico.subtitulo || topico.titulo).trim();
  const primeiroPonto =
    topico.dicasProva?.[0] ||
    topico.artigosOuFundamentos?.[0] ||
    resumoBase;
  const primeiraPegadinha =
    (topico.armadilhaBanca || '').trim() ||
    topico.pegadinhasComparadas?.[0]?.pegadinha ||
    'A banca costuma inverter a regra geral com a exceção ou inserir advérbios absolutistas ("sempre", "nunca", "exclusivamente").';

  const sentencaMatch = resumoBase.match(/^.{35,240}?[.!?](?=\s|$)/);
  const resumoUmaFrase = (
    sentencaMatch?.[0] ||
    (resumoBase.length > 220 ? `${resumoBase.slice(0, 217).trim()}...` : resumoBase)
  ).trim();

  const analogiaCotidiano = `Pense em "${topico.titulo}" como um protocolo operacional com regra-base e exceções claras: primeiro fixe o núcleo (${primeiroPonto.slice(0, 130)}${primeiroPonto.length > 130 ? '...' : ''}), e depois teste cada alternativa perguntando se ela respeita os limites previstos no assunto estudado.`;

  const passoAPassoAplicado: PassoAplicacaoPratica[] = [
    {
      passo: 1,
      titulo: 'Identifique o comando exato da banca',
      acao: 'Sublinhe se a questão pede a regra correta, a incorreta, a exceção legal ou a aplicação a um caso hipotético.',
    },
    {
      passo: 2,
      titulo: 'Acione o núcleo do conceito',
      acao: `Recupere o ponto central de ${topico.titulo}: ${primeiroPonto}`,
    },
    {
      passo: 3,
      titulo: 'Aplique o filtro anti-pegadinha',
      acao: `Cheque termos restritivos/absolutos e a armadilha clássica: ${primeiraPegadinha}`,
    },
    {
      passo: 4,
      titulo: 'Elimine distratores e valide o gabarito',
      acao: 'Descarte alternativas com premissa certa + conclusão errada; confirme a opção coerente com os fundamentos deste tópico.',
    },
  ];

  const checklistMemorizacao = [
    ...(topico.dicasProva || []).slice(0, 2),
    ...(topico.artigosOuFundamentos || []).slice(0, 2).map((a) => `Fundamento-chave: ${a}`),
    `Rever pegadinha clássica: ${primeiraPegadinha}`,
  ];

  return {
    resumoUmaFrase,
    analogiaCotidiano,
    sinalAlertaProva: primeiraPegadinha,
    quadroNaoConfunda: montarQuadro(topico, primeiroPonto, primeiraPegadinha),
    passoAPassoAplicado,
    checklistMemorizacao,
  };
}

export const BANCO_CONECTIVOS_DISCURSIVA: GrupoConectivos[] = [
  { categoria: 'Fundamentar', conectivos: ['Nos termos do art.', 'Conforme o Tema', 'Segundo a jurisprudência do STF,'] },
  { categoria: 'Aplicar aos fatos', conectivos: ['No caso,', 'Os fatos mostram que', 'Diante disso,'] },
  { categoria: 'Ressalvar', conectivos: ['Entretanto,', 'A exceção está em', 'Por outro lado,'] },
  { categoria: 'Concluir', conectivos: ['Portanto,', 'Por conseguinte,', 'Em suma,'] },
];

const CRITERIO_DE_FORMA = /norma|linguag|reda[çc][ãa]o|coes[ãa]o|clareza|escrita|gram[áa]tic|estrutura|s[íi]ntese|precis[ãa]o/i;

/** Um parágrafo por item cobrado: regra, aplicação aos fatos e consequência. */
export function gerarEsqueletoDiscursivaGuiado(
  caso: ProvaDiscursivaCaso
): EsqueletoDiscursivaGuiado {
  const conteudo = caso.criteriosAvaliacao.filter((c) => !CRITERIO_DE_FORMA.test(c.criterio));
  const itens = conteudo.length >= 2 ? conteudo : caso.criteriosAvaliacao;
  const total = itens.reduce((soma, c) => soma + c.pesoMaximo, 0) || 1;
  const paragrafos: ParagrafoEsqueletoDiscursiva[] = itens.map((c, i) => ({
    ordem: i + 1,
    titulo: `${i + 1}. ${c.criterio}`,
    linhasSugeridas: `${Math.round((c.pesoMaximo / total) * 100)}% do texto`,
    objetivo: c.descricao,
    modeloInicio: `[${c.criterio}]\nResponda de forma direta: \nFundamento legal ou jurisprudência: \nComo isso se aplica aos fatos do caso: `,
  }));

  const rascunhoBase = paragrafos.map((p) => p.modeloInicio).join('\n\n');

  return {
    casoId: caso.id,
    paragrafos,
    conectivos: BANCO_CONECTIVOS_DISCURSIVA,
    rascunhoBase,
  };
}
