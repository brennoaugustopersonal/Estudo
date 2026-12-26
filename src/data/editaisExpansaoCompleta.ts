import type { Concurso, DisciplinaEdital } from '../types';

/**
 * Expansão completa de disciplinas oficiais ausentes nos editais mais curtos,
 * equilibrando todas as 8 carreiras (PCMA, PC-TO, PF, PRF/TRÂNSITO-BR, PMMA,
 * POLÍCIA PENAL, GMI e SETRAN-ITZ) em nível integral de edital verticalizado.
 */
const DISCIPLINAS_EXTRAS_POR_CONCURSO: Record<string, DisciplinaEdital[]> = {
  'transito-nacional': [
    {
      id: 'fisica-aplicada-prf',
      nome: 'Física Aplicada ao Trânsito (Bloco II PRF)',
      peso: 2,
      questoesQtd: 6,
      topicos: [
        {
          id: 'prf-fis-cinematica',
          nome: '1. Cinemática Viária, Tempo de Reação e Distância de Frenagem',
          subitens: [
            'Conversão km/h ↔ m/s, MRU (reação) e MRUV/Torricelli (frenagem quadrática)',
            'Ultrapassagem de caminhões, velocidade relativa e média harmônica em trechos iguais',
            'Aclive vs. declive na frenagem e efeito do álcool/distração no tempo de reação',
          ],
          teoriaModuloId: 'fisica-prf',
          teoriaTopicoId: 'fis-cinematica-frenagem',
          questoesDisciplinaId: 'contran-mbft',
        },
        {
          id: 'prf-fis-dinamica-energia',
          nome: '2. Dinâmica, Força Centrípeta, Impulso, Airbag e Colisões',
          subitens: [
            'Três Leis de Newton aplicadas à colisão, inércia (cinto/encosto) e par ação-reação',
            'Atrito estático (ABS) vs. cinético, aquaplanagem e velocidade máxima em curvas planas',
            'Impulso, conservação da quantidade de movimento e colisões elástica/inelástica',
          ],
          teoriaModuloId: 'fisica-prf',
          teoriaTopicoId: 'fis-dinamica-centripeta-atrito',
          questoesDisciplinaId: 'contran-mbft',
        },
        {
          id: 'prf-fis-pascal-optica',
          nome: '3. Freios Hidráulicos (Pascal), Espelhos Retrovisores e Radar Doppler',
          subitens: [
            'Princípio de Pascal aplicado a freios hidráulicos e distribuição de carga por eixo',
            'Espelho retrovisor convexo (V-D-M) vs. plano e farol parabólico côncavo',
            'Efeito Doppler em radares móveis de velocidade e espalhamento em neblina',
          ],
          teoriaModuloId: 'fisica-prf',
          teoriaTopicoId: 'fis-estatica-hidrostatica-optica',
          questoesDisciplinaId: 'contran-mbft',
        },
      ],
    },
    {
      id: 'etica-geopolitica-prf-disc',
      nome: 'Ética no Serviço Público & Geopolítica Brasileira',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: 'prf-etica-dec-1171',
          nome: '1. Decreto nº 1.171/1994 e Comissão de Ética (Censura)',
          subitens: [
            'Princípios morais, bem comum, publicidade e vedação ao atraso/fila injustificada',
            'Deveres e vedações (embriaguez habitual, omissão da verdade, uso do cargo)',
            'Comissão de Ética (Dec. 6.029/07) e exclusividade da penalidade de censura',
          ],
          teoriaModuloId: 'etica-geopolitica-prf',
          teoriaTopicoId: 'etica-decreto-1171-94',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: 'prf-etica-8027-lai',
          nome: '2. Lei nº 8.027/90, Conflito de Interesses (12.813/13) e LAI (12.527/11)',
          subitens: [
            'Faltas passíveis de demissão (propina, sigilo) na Lei 8.027/90',
            'Conflito de interesses sem necessidade de dano ao erário e quarentena de 6 meses',
            'Prazos de sigilo na LAI (25/15/5 anos) e informações pessoais (até 100 anos)',
          ],
          teoriaModuloId: 'etica-geopolitica-prf',
          teoriaTopicoId: 'etica-lei-8027-conduta-policial',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: 'prf-geo-fronteiras',
          nome: '3. Geopolítica Brasileira, Faixa de Fronteira (150 km) e Matriz Energética',
          subitens: [
            'Fronteiras terrestres (10 países; exceto Chile e Equador) e faixa de 150 km (art. 20 §2º CF)',
            'Matriz elétrica (~88% renovável) vs. matriz energética (~49% renovável) e pré-sal',
            'Corredores rodoviários (BR-101/116/153/163), Arco Norte, MATOPIBA e Amazônia Azul',
          ],
          teoriaModuloId: 'etica-geopolitica-prf',
          teoriaTopicoId: 'geopolitica-brasileira-fronteiras-prf',
          questoesDisciplinaId: 'direitos-humanos',
        },
      ],
    },
    {
      id: 'lingua-estrangeira-disc',
      nome: 'Língua Estrangeira Instrumental (Inglês ou Espanhol)',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: 'prf-le-ingles',
          nome: '1. Inglês Instrumental: Falsos Cognatos, Conectivos e Modal Verbs',
          subitens: [
            'Skimming, scanning e referência pronominal (it/they/which/whose)',
            'False friends (actually, pretend, policy, resume, attend, parents)',
            'Modal verbs (may/might vs. must) e conectivos adversativos/condicionais (unless)',
          ],
          teoriaModuloId: 'lingua-estrangeira-prf',
          teoriaTopicoId: 'le-ingles-instrumental-prf',
          questoesDisciplinaId: 'lingua-estrangeira',
        },
        {
          id: 'prf-le-espanhol',
          nome: '2. Espanhol Instrumental: Heterossemânticos e Artigo Neutro LO',
          subitens: [
            'Falsos amigos críticos (todavía, presunto, oficina, fecha, largo, rato)',
            'Conectivos (sin embargo, aunque, mientras, puesto que) e artigo neutro LO',
            'Leitura de relatórios viários OMS/Mercosul e diferenças "by" × "to"',
          ],
          teoriaModuloId: 'lingua-estrangeira-prf',
          teoriaTopicoId: 'le-espanhol-instrumental-prf',
          questoesDisciplinaId: 'lingua-estrangeira',
        },
      ],
    },
    {
      id: 'direitos-penal-dh-prf',
      nome: 'Direito Penal, CPP, Legislação Especial & Direitos Humanos',
      peso: 1,
      questoesQtd: 12,
      topicos: [
        {
          id: 'prf-penal-cpp-base',
          nome: '1. Teoria do Crime, Crimes Contra a Adm. e Inquérito/Prisões',
          subitens: [
            'Fato típico, ilicitude, culpabilidade e peculato/concussão/corrupção passiva',
            'Prisão em flagrante, busca domiciliar (Tema 280 STF) e cadeia de custódia',
            'Crimes de trânsito (CTB arts. 302–312-B) e competência federal (art. 109 CF)',
          ],
          teoriaModuloId: 'direito-penal-completo',
          teoriaTopicoId: 'teoria-do-crime-tripartite',
          questoesDisciplinaId: 'dir-penal',
        },
        {
          id: 'prf-dh-uso-forca-susp',
          nome: '2. SUSP (13.675/18), Uso da Força (13.060/14) e Abuso de Autoridade',
          subitens: [
            'Órgãos operacionais do SUSP e coordenação pelo MJSP',
            'Proibição de disparo contra fura-bloqueio sem risco de morte ou lesão (Lei 13.060/14)',
            'Dolo específico e cumprimento noturno de mandado (Lei 13.869/19)',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'uso-diferenciado-forca-portaria-4226',
          questoesDisciplinaId: 'direitos-humanos',
        },
        {
          id: 'prf-redacao-oficial',
          nome: '3. Redação Oficial (Manual 2018) & Discursiva CEBRASPE',
          subitens: [
            'Padrão Ofício único, fechos ("Respeitosamente," / "Atenciosamente,") e Decreto 9.758/19',
            'Estrutura discursiva de 30 linhas e fórmula NPD = NC − 4×NE/TL (edital de 2021)',
          ],
          teoriaModuloId: 'redacao-oficial-discursiva',
          teoriaTopicoId: 'red-manual-presidencia-2018',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'rlm-info-prf',
      nome: 'Raciocínio Lógico-Matemático & Informática (Bloco I PRF)',
      peso: 1,
      questoesQtd: 14,
      topicos: [
        {
          id: 'prf-rlm-completo',
          nome: '1. RLM, Porcentagem, Funções e Análise Combinatória',
          subitens: [
            'Tabela-verdade, negação de proposições compostas (Leis de De Morgan) e equivalências',
            'Porcentagem sucessiva, regra de três composta e probabilidade básica',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'negacao-equivalencia-de-morgan',
          questoesDisciplinaId: 'raciocinio-logico',
        },
        {
          id: 'prf-info-completo',
          nome: '2. Redes, Segurança da Informação, Cloud & LGPD',
          subitens: [
            'Malwares, ransomware, phishing, firewall, VPN e criptografia simétrica/assimétrica',
            'Navegadores, URLs, HTTPS, computação em nuvem e princípios da LGPD',
          ],
          teoriaModuloId: 'informatica-seguranca-cibernetica',
          teoriaTopicoId: 'seguranca-informacao-malware',
          questoesDisciplinaId: 'informatica',
        },
      ],
    },
  ],
};

export function aplicarDisciplinasExtrasEditais(concursos: Concurso[]): Concurso[] {
  return concursos.map((concurso) => {
    const extras = DISCIPLINAS_EXTRAS_POR_CONCURSO[concurso.id];
    if (!extras || extras.length === 0) return concurso;
    const idsExistentes = new Set(concurso.disciplinas.map((d) => d.id));
    const novas = extras.filter((d) => !idsExistentes.has(d.id));
    if (novas.length === 0) return concurso;
    return {
      ...concurso,
      disciplinas: [...concurso.disciplinas, ...novas],
    };
  });
}
