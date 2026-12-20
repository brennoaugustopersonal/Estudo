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
  geral: [
    {
      conceitoA: 'Regra Geral do Tópico',
      conceitoB: 'Exceção Expressa',
      diferencaChave:
        'Bancas de alto nível raramente cobram apenas a definição pura: elas testam se você reconhece os limites e exceções que invertem o gabarito.',
    },
    {
      conceitoA: 'Termo Restritivo ("somente", "sempre")',
      conceitoB: 'Termo Relativo ("em regra", "salvo")',
      diferencaChave:
        'Advérbios absolutistas tendem a invalidar assertivas quando há exceção prevista; expressões de ressalva geralmente preservam a correção.',
    },
  ],
};

function detectarAreaModulo(moduloId: string, titulo: string): string {
  const texto = `${moduloId} ${titulo}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (texto.includes('portugues') || texto.includes('gramatica') || texto.includes('crase')) return 'portugues';
  if (texto.includes('constitucional')) return 'constitucional';
  if (texto.includes('administrativo')) return 'administrativo';
  if (texto.includes('penal') || texto.includes('processo') || texto.includes('criminal')) return 'penal';
  if (texto.includes('geografia') || texto.includes('historia') || texto.includes('geopolitica') || texto.includes('educacao fisica'))
    return 'geral';
  if (texto.includes('fisica') || texto.includes('cinematica') || texto.includes('dinamica') || texto.includes('mecanica'))
    return 'fisica';
  if (texto.includes('transito') || texto.includes('ctb') || texto.includes('contran') || texto.includes('rodoviaria'))
    return 'transito';
  if (texto.includes('contabilidade') || texto.includes('balanco') || texto.includes('patrimonio'))
    return 'contabilidade';
  if (texto.includes('raciocinio') || texto.includes('logico') || texto.includes('matematica')) return 'rlm';
  if (texto.includes('informatica') || texto.includes('ti-') || texto.includes('seguranca-da-informacao'))
    return 'informatica';
  if (texto.includes('militar') || texto.includes('estatuto') || texto.includes('esa') || texto.includes('eear'))
    return 'militar';
  return 'geral';
}

export function gerarCamadasDidaticasTopico(
  moduloId: string,
  topico: TopicoTeoriaItem
): CamadasDidaticasTopico {
  const area = detectarAreaModulo(moduloId, topico.titulo);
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

  const analogiaCotidiano = `Pense em "${topico.titulo}" como um protocolo operacional com regra-base e exceções claras: primeiro fixe o núcleo (${primeiroPonto.slice(0, 130)}${primeiroPonto.length > 130 ? '...' : ''}), e depois teste cada alternativa perguntando se ela respeita os limites previstos na norma.`;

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
      acao: 'Descarte alternativas com premissa certa + conclusão errada; confirme a opção coerente com a letra vigente e jurisprudência.',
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
    quadroNaoConfunda: QUADROS_POR_AREA[area] || QUADROS_POR_AREA.administrativo,
    passoAPassoAplicado,
    checklistMemorizacao,
  };
}

export const BANCO_CONECTIVOS_DISCURSIVA: GrupoConectivos[] = [
  {
    categoria: 'Abertura / Contextualização',
    conectivos: [
      'No cenário contemporâneo da Administração Pública,',
      'À luz da Constituição Federal de 1988,',
      'Sob a ótica da segurança pública e da legalidade,',
      'Em análise ao caso concreto apresentado,',
    ],
  },
  {
    categoria: 'Desenvolvimento / Fundamentação',
    conectivos: [
      'Em primeiro plano, cumpre destacar que',
      'Outrossim, observa-se que',
      'Nesse sentido, conforme preconiza o ordenamento jurídico,',
      'Ademais, é imprescindível salientar que',
    ],
  },
  {
    categoria: 'Contraposição / Ressalva Técnica',
    conectivos: [
      'Entretanto, importa ressalvar que',
      'Não obstante a regra geral,',
      'Por outro lado, sob pena de nulidade,',
    ],
  },
  {
    categoria: 'Conclusão / Fechamento',
    conectivos: [
      'Portanto, conclui-se que',
      'Diante do exposto, impõe-se a adoção de medidas que',
      'Em síntese, a observância rigorosa desses parâmetros assegura',
    ],
  },
];

export function gerarEsqueletoDiscursivaGuiado(
  caso: ProvaDiscursivaCaso
): EsqueletoDiscursivaGuiado {
  const criterios = caso.criteriosAvaliacao || [];
  const c1 = criterios[0]?.criterio || 'primeiro eixo jurídico/técnico exigido pelo comando';
  const c2 = criterios[1]?.criterio || 'segundo eixo de aprofundamento e aplicação prática';
  const c3 = criterios[2]?.criterio || 'consequências operacionais e fechamento técnico';

  const paragrafos: ParagrafoEsqueletoDiscursiva[] = [
    {
      ordem: 1,
      titulo: '1. Introdução (Tese + Roteiro)',
      linhasSugeridas: '5 a 6 linhas',
      objetivo: `Apresente o tema "${caso.titulo}" e antecipe os pontos centrais que serão respondidos.`,
      modeloInicio: `À luz da Constituição Federal e das diretrizes aplicáveis ao tema "${caso.titulo}", a questão exige análise técnica quanto aos fundamentos normativos e às providências cabíveis.`,
    },
    {
      ordem: 2,
      titulo: '2. Desenvolvimento 1 (Eixo Principal)',
      linhasSugeridas: '7 a 8 linhas',
      objetivo: `Responda objetivamente ao 1º critério do espelho: ${c1}.`,
      modeloInicio: `Em primeiro plano, cumpre destacar, no tocante a ${c1.toLowerCase()}, que a atuação estatal deve observar rigorosamente os limites legais e os princípios aplicáveis.`,
    },
    {
      ordem: 3,
      titulo: '3. Desenvolvimento 2 (Aprofundamento & Aplicação)',
      linhasSugeridas: '7 a 8 linhas',
      objetivo: `Aprofunde o 2º critério (${c2}) conectando regra, exceção e efeito prático.`,
      modeloInicio: `Outrossim, no que concerne a ${c2.toLowerCase()}, verifica-se que a aplicação adequada ao caso concreto demanda fundamentação expressa e respeito às garantias vigentes.`,
    },
    {
      ordem: 4,
      titulo: '4. Conclusão (Síntese / Proposta)',
      linhasSugeridas: '5 a 6 linhas',
      objetivo: `Feche retomando a tese e contemplando ${c3}.`,
      modeloInicio: `Portanto, diante do exposto, conclui-se que a observância dos critérios normativos e operacionais analisados é indispensável para assegurar legalidade, eficiência e segurança jurídica.`,
    },
  ];

  const rascunhoBase = paragrafos.map((p) => p.modeloInicio).join('\n\n');

  return {
    casoId: caso.id,
    paragrafos,
    conectivos: BANCO_CONECTIVOS_DISCURSIVA,
    rascunhoBase,
  };
}
