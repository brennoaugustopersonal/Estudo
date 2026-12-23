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
          questoesDisciplinaId: 'portugues',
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
          questoesDisciplinaId: 'portugues',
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
            'Proibição de disparo contra fura-bloqueio sem risco imediato (Lei 13.060/14)',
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
            'Estrutura discursiva de 30 linhas e fórmula NPD = NC − 2×NE/TL',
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



  'policia-penal': [
    {
      id: 'pp-criminologia-susp-disc',
      nome: 'Criminologia, SUSP & Políticas Penitenciárias',
      peso: 1,
      questoesQtd: 10,
      topicos: [
        {
          id: 'pp-crim-escolas-cifras',
          nome: '1. Escolas Criminológicas, Teorias Sociológicas e Prevenção Terciária',
          subitens: [
            'Escola Clássica vs. Positiva (Lombroso/Ferri/Garófalo) e Labeling Approach',
            'Prevenção primária, secundária e terciária (reintegração do egresso)',
            'Vitimização primária/secundária/terciária e cifra negra/dourada/amarela',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'criminologia-escolas-cifra-negra',
          questoesDisciplinaId: 'direitos-humanos',
        },
        {
          id: 'pp-susp-integracao',
          nome: '2. SUSP (13.675/18) & Uso Diferenciado da Força no Sistema Prisional',
          subitens: [
            'Polícia Penal como órgão operacional permanente (EC 104/19 + SUSP)',
            'Lei 13.060/14 (IMPO), SV 11 (algemas) e dever de socorro imediato',
            'Regras de Mandela (ONU 2015) e proibição de confinamento solitário > 15 dias',
            'Reformas da LEP: Lei 14.843/24 (exame criminológico e saída temporária) e Lei 14.994/24',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'susp-lei-13675-2018',
          questoesDisciplinaId: 'execucao-penal',
        },
      ],
    },
    {
      id: 'pp-dir-adm-redacao',
      nome: 'Direito Administrativo Penitenciário & Redação Oficial',
      peso: 1,
      questoesQtd: 10,
      topicos: [
        {
          id: 'pp-adm-principios-improbidade',
          nome: '1. Princípios, Poderes, Atos, Lei 6.107/94 (MA) e Improbidade (14.230/21)',
          subitens: [
            'Poder disciplinar, hierárquico e de polícia; atributos e extinção de atos',
            'Responsabilidade civil do Estado (custódia estatal — responsabilidade objetiva)',
            'Lei de Abuso de Autoridade (13.869/19) e vedação ao tratamento degradante',
            'Improbidade administrativa pós-Lei 14.230/21 (exigência exclusiva de dolo)',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'responsabilidade-civil-estado',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: 'pp-redacao-discursiva',
          nome: '2. Redação Oficial (2018) & Discursiva/Estudo de Caso Penal',
          subitens: [
            'Padrão Ofício único, fechos e pronomes de tratamento atualizados',
            'Roteiro R-B-E para estudos de caso de falta grave, RDD e Lei 14.843/24',
            'Elaboração técnica de relatórios de incidentes e ocorrências prisionais',
          ],
          teoriaModuloId: 'redacao-oficial-discursiva',
          teoriaTopicoId: 'red-estudo-caso-policial-espelho',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'pp-info-rlm',
      nome: 'Noções de Informática & Raciocínio Lógico (Polícia Penal)',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: 'pp-info-redes-backup',
          nome: '1. Segurança da Informação, Backup, LGPD e Office/LibreOffice',
          subitens: [
            'Ameaças cibernéticas, firewall, criptografia e proteção de dados de custodiados',
            'Planilhas eletrônicas (SE, PROCV, SOMA) e atalhos Windows/Linux',
            'Tipos de backup (completo, incremental e diferencial) e regra 3-2-1',
            'Navegação segura, phishing e boas práticas de segurança institucional',
          ],
          teoriaModuloId: 'informatica-seguranca-cibernetica',
          teoriaTopicoId: 'inf-office-calc-navegadores-lgpd',
          questoesDisciplinaId: 'informatica',
        },
        {
          id: 'pp-rlm-proposicoes',
          nome: '2. Lógica Proposicional, Negação, Equivalência e Porcentagem',
          subitens: [
            'Tabela-verdade, negação de proposições compostas e regra NE-MA',
            'Porcentagem, frações de progressão de regime (art. 112 LEP) e regra de três',
            'Cálculo prático de remição (trabalho 3:1 e estudo 12h:1) e perda máxima de 1/3',
            'Conjuntos numéricos, diagramas de Venn e quantificadores (Todo/Algum/Nenhum)',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'conjuntos-diagramas-quantificadores',
          questoesDisciplinaId: 'raciocinio-logico',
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
