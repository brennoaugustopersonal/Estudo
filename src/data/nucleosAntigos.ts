import type { Questao } from '../types';

interface FamiliaAntiga {
  prefixo: string;
  /** Tipos de questão, na ordem em que cada tópico recebia seus números. */
  sequencia: (repeticoes: number) => string[];
  topicos: [topicoId: string, primeiroNumero: number, repeticoes: number, versao?: string][];
}

const repetir = (tipos: string[], vezes: number) => Array.from({ length: vezes }, () => tipos).flat();
const emOrdem = (topicos: string, inicio: number, passo: number, repeticoes: number) =>
  topicos.split(' ').map((id, i): [string, number, number] => [id, inicio + i * passo, repeticoes]);

const FAMILIAS: FamiliaAntiga[] = [
  {
    prefixo: 'ppl-nuc',
    sequencia: () => [...repetir(['mc', 'ce', 'ce2'], 12), ...repetir(['mc', 'ce'], 12)],
    topicos: emOrdem('aplicacao-lei-penal erro-tipo-proibicao iter-criminis crimes-contra-pessoa crimes-patrimonio crimes-adm-publica concurso-crimes inquerito-policial prisoes-cautelares cadeia-custodia-provas anpp-acao-penal busca-apreensao-competencia recursos-tribunal-juri lei-drogas-11343 lei-maria-penha-11340 lei-abuso-autoridade-13869 lei-orcrim-12850 estatuto-desarmamento-10826 tortura-hediondos tratados-status-hierarquia sistema-interamericano-uso-forca geracoes-caracteristicas-dh', 241, 60, 1),
  },
  {
    prefixo: 'lm-nuc',
    sequencia: () => [...repetir(['mc', 'ce', 'ex'], 18), ...repetir(['mc', 'ce'], 4)],
    topicos: [
      ...emOrdem('progressao-regime-112 faltas-graves-art50 rdd-art52-lep saida-temporaria-14843 sistema-penitenciario-federal policia-penal-ma-ec104 estabelecimentos-penais-trabalho assistencias-orgaos-monitoracao competencia-jm-13491 desercao-insubmissao-cpm ipm-cppm-prazos', 325, 62, 1),
      ['menagem-prisoes-cppm', 1007, 1, '-v2'],
      ...emOrdem('estatuto-pmma-6513 garantias-vedacoes-militares-cf penas-cpm-aplicacao conselhos-justica-disciplina', 1069, 62, 1),
    ],
  },
  {
    prefixo: 'trm-nuc',
    sequencia: () => [...repetir(['mc', 'ce', 'ex'], 16), ...repetir(['mc', 'ce'], 4)],
    topicos: emOrdem('snt-competencias-14599 cnh-categorias-validade penalidades-pontuacao-suspensao crimes-transito-302-312 normas-circulacao-preferencia processo-adm-prazos-281-289 mbft-res-985 res-918-processo-adm res-973-sinalizacao res-996-ciclomotores-equip res-transporte-escolares-criancas estatuto-servidores-imperatriz lei-organica-imperatriz-setran estatuto-geral-guardas-13022 porte-arma-gmi-estatuto estatuto-pcma-8508 regime-disciplinar-pcma-6107 historia-imperatriz-ma geografia-maranhao-imperatriz', 361, 56, 1),
  },
  {
    prefixo: 'ca-adm',
    sequencia: (n) => repetir(['mc', 'ce'], 20 * n),
    topicos: [
      ['atos-administrativos', 1089, 3], ['licitacoes-14133', 1209, 3], ['improbidade-14230', 1329, 2],
      ['organizacao-administrativa', 1409, 2], ['responsabilidade-civil-estado', 1489, 1], ['processo-administrativo-9784', 1529, 1],
      ['poderes-administrativos', 1569, 1], ['agentes-publicos-8112', 1609, 2], ['controle-administracao', 1689, 1],
    ],
  },
  {
    prefixo: 'ex-ti',
    sequencia: () => [...repetir(['mc', 'ce', 'ex'], 12), ...repetir(['mc', 'ce'], 6)],
    topicos: emOrdem('sql-banco-dados-pf modelagem-normalizacao-acid redes-osi-tcpip-pf python-estruturas-dados-pf seguranca-criptografia-assinatura malwares-ataques-redes planilhas-excel-calc portas-protocolos-internet', 926, 48, 1),
  },
];

/**
 * Questões repetitivas que saíram do banco e a questão nova do mesmo tópico e formato.
 * Sem isso, o desempenho por matéria de quem já as respondeu se perderia.
 */
export function apelidosDosNucleosAntigos(novas: Questao[]): [string, string][] {
  const porTopico = new Map<string, Questao[]>();
  for (const q of novas) {
    const chave = `${q.topicoId}|${q.formato}`;
    porTopico.set(chave, [...(porTopico.get(chave) ?? []), q]);
  }
  return FAMILIAS.flatMap(({ prefixo, sequencia, topicos }) =>
    topicos.flatMap(([topicoId, inicio, repeticoes, versao = '']) =>
      sequencia(repeticoes).map((tipo, i): [string, string] => {
        const destinos = porTopico.get(`${topicoId}|${tipo === 'mc' ? 'MULTIPLA_ESCOLHA' : 'CERTO_ERRADO'}`)!;
        return [`${prefixo}-${tipo}-${inicio + i}${versao}`, destinos[i % destinos.length].id];
      })
    )
  );
}

/**
 * Variações do mesmo fato que saíram dos geradores e a versão que continua no banco.
 * `atuais` liga cada ID gerado à questão que está no banco: ele mesmo ou a sua equivalente.
 */
export function apelidosDosFormatosRetirados(atuais: Map<string, string>): [string, string][] {
  const trocas: [atual: string, retirado: string][] = [
    ['eng-norm-mc-cor-', 'eng-norm-mc-inc-'],
    ['eng-mil-mc-cor-', 'eng-mil-mc-inc-'],
    ['eng-pt-mc-c-', 'eng-pt-mc-regra-'],
  ];
  const variacoes = [...atuais].flatMap(([id, destino]) =>
    trocas.filter(([atual]) => id.startsWith(atual)).map(([atual, retirado]): [string, string] => [id.replace(atual, retirado), destino])
  );
  const diasDeDesercao = Array.from({ length: 15 }, (_, i): [string, string] => [
    `eng-mil-desercao-dia-${i + 1}`,
    atuais.get(i + 1 > 8 ? 'eng-mil-desercao-dia-9' : 'eng-mil-desercao-dia-8')!,
  ]);
  return [...variacoes, ...diasDeDesercao].filter(([retirado]) => !atuais.has(retirado));
}
