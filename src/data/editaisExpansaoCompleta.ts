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

  'pf-agente': [
    {
      id: 'pf-direito-publico-bloco1',
      nome: 'Bloco I · Direito Constitucional, Administrativo & Ética',
      peso: 1,
      questoesQtd: 12,
      topicos: [
        {
          id: 'pf-dir-const-144-109',
          nome: '1. Art. 5º, Art. 109 (Competência Federal) e Art. 144 (PF)',
          subitens: [
            'Inviolabilidade domiciliar (Tema 280 STF) e sigilo de comunicações',
            'Atribuições constitucionais exclusivas da Polícia Federal (polícia judiciária da União)',
            'Competência criminal da Justiça Federal (Súmulas 42, 73, 122 e 140 STJ)',
          ],
          teoriaModuloId: 'direito-constitucional-seguranca',
          teoriaTopicoId: 'pf-competencias-federais-109',
          questoesDisciplinaId: 'constitucional',
        },
        {
          id: 'pf-dir-adm-8112-14230',
          nome: '2. Atos, Poderes, Lei 8.112/90, Improbidade (14.230/21) e Licitações (14.133/21)',
          subitens: [
            'Organização administrativa direta/indireta, poderes e atos (anulação × revogação)',
            'Improbidade administrativa pós-Lei 14.230/21 (exigência exclusiva de dolo)',
            'Decreto nº 1.171/94 (censura ética) e LAI (prazos 25/15/5 anos)',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'improbidade-administrativa-14230',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: 'pf-dir-redacao-oficial',
          nome: '3. Redação Oficial (Manual 2018) & Discursiva Federal (30 linhas)',
          subitens: [
            'Padrão Ofício único, fechos, pronomes de tratamento e Decreto nº 9.758/2019',
            'Estudo de caso e dissertação policial (fórmula CEBRASPE NC − 2×NE/TL)',
          ],
          teoriaModuloId: 'redacao-oficial-discursiva',
          teoriaTopicoId: 'red-dissertacao-policial-cebraspe',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'pf-penal-cpp-especial',
      nome: 'Bloco I · Direito Penal, Processo Penal & Legislação Especial PF',
      peso: 1,
      questoesQtd: 12,
      topicos: [
        {
          id: 'pf-penal-lavagem-orcrim',
          nome: '1. Lavagem de Dinheiro (9.613/98), ORCRIM (12.850/13) e Drogas (11.343/06)',
          subitens: [
            'Fases da lavagem (colocação, ocultação e integração) e autonomia do delito',
            'Colaboração premiada, ação controlada e infiltração policial (inclusive virtual)',
            'Tráfico internacional/interestadual, Tema 506 STF e competência federal',
          ],
          teoriaModuloId: 'legislacao-penal-extravagante',
          teoriaTopicoId: 'leg-orcrim-12850-lavagem-9613',
          questoesDisciplinaId: 'legislacao-especial',
        },
        {
          id: 'pf-cpp-ip-provas-abuso',
          nome: '2. Inquérito Policial, Cadeia de Custódia, Prisões e Abuso de Autoridade',
          subitens: [
            'Características do IP, prazos federais (15+15 preso / 30 solto) e SV 14 STF',
            'Cadeia de custódia física e digital (arts. 158-A a 158-F CPP)',
            'Lei nº 13.869/19 (dolo específico) e Lei nº 13.675/18 (SUSP)',
          ],
          teoriaModuloId: 'direito-processual-penal-completo',
          teoriaTopicoId: 'inquerito-policial-caracteristicas',
          questoesDisciplinaId: 'dir-processual-penal',
        },
        {
          id: 'pf-criminologia-le',
          nome: '3. Criminologia Básica (Colarinho Branco) & Inglês Técnico',
          subitens: [
            'Cifra dourada, teoria da associação diferencial (Edwin Sutherland) e vitimologia',
            'Leitura técnica de relatórios INTERPOL/cibersegurança em inglês',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'criminologia-escolas-cifra-negra',
          questoesDisciplinaId: 'direitos-humanos',
        },
      ],
    },
    {
      id: 'pf-rlm-bloco1',
      nome: 'Bloco I · Raciocínio Lógico (PF)',
      peso: 1,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pf-rlm-proposicional',
          nome: '1. Lógica Proposicional, Equivalências e Diagramas Lógicos',
          subitens: [
            'Tautologia, contradição, contingência e validade de argumentos lógicos',
            'Negação de quantificadores (Todo/Algum/Nenhum) e regra do "Pelo menos um"',
            'Leis de De Morgan, contrapositiva (~q → ~p) e equivalência NE-MA (~p ∨ q)',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'rlm-argumentacao-diagramas-silogismos',
          questoesDisciplinaId: 'raciocinio-logico',
        },
        {
          id: 'pf-rlm-combinatoria-prob',
          nome: '2. Conjuntos, Análise Combinatória, Matrizes e Probabilidade',
          subitens: [
            'Princípio fundamental da contagem, permutações, arranjos e combinações',
            'Princípio da inclusão-exclusão, sistemas lineares (SPD/SPI/SI) e juros compostos',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'rlm-conjuntos-combinatoria',
          questoesDisciplinaId: 'raciocinio-logico',
        },
      ],
    },
  ],

  'pmma-soldado': [
    {
      id: 'pmma-rlm-matematica',
      nome: 'Raciocínio Lógico & Matemática Básica (PMMA)',
      peso: 1,
      questoesQtd: 10,
      topicos: [
        {
          id: 'pmma-rlm-logica',
          nome: '1. Conectivos, Tabela-Verdade, Negação e Equivalências',
          subitens: [
            'Conectivos lógicos e falsidade da condicional (V → F = F)',
            'Leis de De Morgan, contrapositiva e regra do NE-MA',
            'Diagramas lógicos (Todo, Algum, Nenhum) e silogismos válidos',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'conectivos-tabelas-verdade',
          questoesDisciplinaId: 'raciocinio-logico',
        },
        {
          id: 'pmma-mat-razao-porcentagem',
          nome: '2. Porcentagem, Regra de Três, Juros e Combinatória',
          subitens: [
            'Aumentos/descontos sucessivos e regra de três simples/composta',
            'Juros simples e compostos e resolução de sistemas lineares',
            'Razão, proporção, média aritmética/ponderada e interpretação de tabelas',
            'Análise combinatória (arranjo vs. combinação) e probabilidade básica',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'matematica-porcentagem-regra-tres-combinatoria',
          questoesDisciplinaId: 'raciocinio-logico',
        },
      ],
    },
    {
      id: 'pmma-geohistoria-ma',
      nome: 'História & Geografia do Maranhão',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: 'pmma-hist-balaiada-ma',
          nome: '1. Formação Histórica do Maranhão, Balaiada e Revoltas',
          subitens: [
            'França Equinocial, domínio português e Companhia Geral do Grão-Pará e Maranhão',
            'Balaiada (1838–1841), atuação de Duque de Caxias e lideranças populares',
            'Formação do sul do Maranhão, Imperatriz e emancipação de regiões tocantinas',
          ],
          teoriaModuloId: 'historia-geo-imperatriz-ma',
          teoriaTopicoId: 'balaiada-maranhao',
          questoesDisciplinaId: 'geohistoria-imperatriz',
        },
        {
          id: 'pmma-geo-biomas-logistica',
          nome: '2. Biomas, Bacias Hidrográficas, Porto do Itaqui & MATOPIBA',
          subitens: [
            'Transição Amazônia / Cerrado / Caatinga, Lençóis Maranhenses e bacia do Tocantins/Itapecuru',
            'Ferrovia Carajás, Porto do Itaqui, BR-010/BR-135 e corredor agroexportador',
            'Regiões Geográficas Intermediárias e Imediatas (IBGE 2017) e dinâmica demográfica do MA',
            'Desafios socioambientais: queimadas sazonais, desmatamento e Mata dos Cocais',
          ],
          teoriaModuloId: 'historia-geo-imperatriz-ma',
          teoriaTopicoId: 'geo-logistica-maranhao-tocantina',
          questoesDisciplinaId: 'geohistoria-imperatriz',
        },
      ],
    },
    {
      id: 'pmma-info-dh-susp',
      nome: 'Noções de Informática, Direitos Humanos & SUSP',
      peso: 1,
      questoesQtd: 10,
      topicos: [
        {
          id: 'pmma-info-seguranca',
          nome: '1. Segurança da Informação, Windows/Linux, Redes e Backup',
          subitens: [
            'Vírus, trojan, ransomware, phishing, firewall, SSL/TLS e tipos de backup',
            'Pacote Office / LibreOffice Calc e navegação segura',
            'Noções de Windows/Linux, gerenciamento de arquivos e atalhos essenciais',
            'LGPD (Lei 13.709/18): dados sensíveis e exceção para segurança pública',
          ],
          teoriaModuloId: 'informatica-seguranca-cibernetica',
          teoriaTopicoId: 'seguranca-informacao-malware',
          questoesDisciplinaId: 'informatica',
        },
        {
          id: 'pmma-susp-forca',
          nome: '2. SUSP (13.675/18), Uso da Força (13.060/14) e Redação Oficial',
          subitens: [
            'Polícia Militar como integrante operacional do SUSP e cooperação integrada',
            'Princípios L-N-P-M-C, mínimo de 2 IMPO e vedação a disparo em fuga desarmada',
            'Padrão Ofício (2018) e fechos oficiais em documentos militares',
            'Princípios constitucionais de direitos humanos e proibição de tortura (Lei 9.455/97)',
            'Prisão disciplinar e inconstitucionalidade da Lei nº 13.967/2019 (ADI 6.595)',
            'Limites constitucionais do habeas corpus em punições disciplinares (art. 142 §2º CF)',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'uso-diferenciado-forca-portaria-4226',
          questoesDisciplinaId: 'direitos-humanos',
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

  'gmi-imperatriz': [
    {
      id: 'gmi-redacao-susp-etica',
      nome: 'SUSP, Redação Oficial & Ética Municipal',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: 'gmi-susp-13675',
          nome: '1. SUSP (Lei nº 13.675/18) e Atuação Integrada da Guarda Municipal',
          subitens: [
            'Guarda Municipal como integrante operacional do SUSP (art. 9º, §2º, VII)',
            'ADPF 995 e Tema 656 (RE 608.588 STF — limites do policiamento preventivo)',
            'Controle externo da atividade policial pelo Ministério Público (art. 129, VII, CF)',
            'Uso progressivo da força, Lei 13.060/14 e preservação da cadeia de custódia em flagrante',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'susp-lei-13675-2018',
          questoesDisciplinaId: 'especifica-gmi',
        },
        {
          id: 'gmi-red-oficio',
          nome: '2. Redação Oficial (Manual 2018) & Relatórios de Ocorrência',
          subitens: [
            'Impessoalidade, concisão, Padrão Ofício único e fechos corretos',
            'Técnica de preenchimento técnico sem juízo de valor ou coloquialismos',
            'Comunicação oficial eletrônica e tratamento conforme Decreto nº 9.758/2019',
            'Estrutura objetiva de relatórios de ronda, encaminhamento ao delegado e auto de constatação',
          ],
          teoriaModuloId: 'redacao-oficial-discursiva',
          teoriaTopicoId: 'red-manual-presidencia-2018',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'gmi-rlm-basico',
      nome: 'Raciocínio Lógico & Matemática Básica (GMI)',
      peso: 1,
      questoesQtd: 5,
      topicos: [
        {
          id: 'gmi-rlm-top1',
          nome: '1. Lógica Proposicional, Negação e Diagramas',
          subitens: [
            'Conectivos lógicos, negação (De Morgan) e tabela-verdade',
            'Diagramas lógicos (Todo, Algum, Nenhum) e resolução de problemas com conjuntos',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'conectivos-tabelas-verdade',
          questoesDisciplinaId: 'raciocinio-logico',
        },
        {
          id: 'gmi-rlm-mat-efetivo',
          nome: '2. Porcentagem, Regra de Três & Cálculo de Efetivo (Art. 7º Lei 13.022/14)',
          subitens: [
            'Porcentagem, aumentos/descontos sucessivos, razão/proporção e regra de três simples',
            'Cálculo de efetivo máximo municipal (0,4% / 0,3% / 0,2% — mínimo 200 guardas em Imperatriz)',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'matematica-porcentagem-regra-tres-combinatoria',
          questoesDisciplinaId: 'raciocinio-logico',
        },
      ],
    },
  ],

  'transito-imperatriz': [
    {
      id: 'setran-dir-adm-const',
      nome: 'Direito Administrativo, Constitucional & Legislação Municipal ITZ',
      peso: 1,
      questoesQtd: 8,
      topicos: [
        {
          id: 'setran-adm-policia',
          nome: '1. Poder de Polícia de Trânsito, Atos Administrativos e Art. 144 §10 CF',
          subitens: [
            'Atributos (discricionariedade, autoexecutoriedade, coercibilidade) e ciclo de polícia',
            'Delegação de fases do poder de polícia (STF Tema 532 — BHTrans)',
            'Agentes de trânsito na CF/88 (art. 144 §10 — EC 82/2014) e no SUSP',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'principios-atos-administrativos',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: 'setran-itz-1593',
          nome: '2. Estatuto Municipal de Imperatriz (Lei nº 1.593/2015) & Posturas',
          subitens: [
            'Posse, exercício, estágio probatório, licenças e regime disciplinar municipal (ITZ)',
            'Código de Posturas e competências municipais de trânsito urbano',
            'Teto remuneratório municipal (subsídio do Prefeito) e acumulação lícita (art. 37 XVI CF)',
            'Limites da autoexecutoriedade na cobrança de multas administrativas e Súmula Vinculante 38',
          ],
          teoriaModuloId: 'legislacao-municipal-imperatriz',
          teoriaTopicoId: 'estatuto-imperatriz-prazos',
          questoesDisciplinaId: 'legislacao-imperatriz',
        },
      ],
    },
    {
      id: 'setran-info-rlm-etica',
      nome: 'Informática, RLM & Redação Oficial (SETRAN-ITZ)',
      peso: 1,
      questoesQtd: 6,
      topicos: [
        {
          id: 'setran-info-top',
          nome: '1. Noções de Informática, Planilhas e Segurança de Dados',
          subitens: [
            'Navegadores, correio eletrônico, backup e ameaças cibernéticas',
            'Planilhas (Excel/Calc) para relatórios de autuações e estatísticas viárias',
            'Noções de LGPD aplicada a bases de condutores, placas e câmeras urbanas',
          ],
          teoriaModuloId: 'informatica-seguranca-cibernetica',
          teoriaTopicoId: 'inf-office-calc-navegadores-lgpd',
          questoesDisciplinaId: 'informatica',
        },
        {
          id: 'setran-redacao-top',
          nome: '2. Redação Oficial (Manual 2018) & Uso Diferenciado da Força',
          subitens: [
            'Padrão Ofício, fechos e impessoalidade em autos de infração e recursos',
            'Lei nº 13.060/14 (fura-bloqueio sem risco imediato) e abordagem cidadã',
            'Regras de redação clara no campo de observações do AIT (MBFT Res. 985/22)',
          ],
          teoriaModuloId: 'redacao-oficial-discursiva',
          teoriaTopicoId: 'red-manual-presidencia-2018',
          questoesDisciplinaId: 'portugues',
        },
        {
          id: 'setran-rlm-mobilidade',
          nome: '3. Raciocínio Lógico, Estatística Viária & Política de Mobilidade (12.587/12)',
          subitens: [
            'Porcentagem, razão/proporção e interpretação de gráficos de sinistros de trânsito',
            'Prioridade legal aos modos não motorizados e ao transporte coletivo (Lei 12.587/12)',
            'Noções de cinemática veicular básica (distância de reação e frenagem)',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'matematica-porcentagem-regra-tres-combinatoria',
          questoesDisciplinaId: 'raciocinio-logico',
        },
      ],
    },
  ],

  'pcto-investigador': [
    {
      id: 'pcto-redacao-criminologia',
      nome: 'Redação Oficial, Discursiva, SUSP & Criminologia (PC-TO)',
      peso: 1,
      questoesQtd: 0,
      topicos: [
        {
          id: 'pcto-redacao-estudo-caso',
          nome: '1. Estudo de Caso Policial (15 linhas · 20 pts) & Manual de Redação 2018',
          subitens: [
            'Estrutura R-B-E (Resposta Direta · Base Legal/STF-STJ · Efeito Processual)',
            'Fórmula CEBRASPE de desconto gramatical e otimização das 15 linhas',
            'Padrão Ofício único, fechos e pronomes de tratamento (Decreto 9.758/19)',
          ],
          teoriaModuloId: 'redacao-oficial-discursiva',
          teoriaTopicoId: 'red-estudo-caso-policial-espelho',
          questoesDisciplinaId: 'portugues',
        },
        {
          id: 'pcto-susp-criminologia',
          nome: '2. SUSP (13.675/18), Uso da Força (13.060/14) & Criminologia Básica',
          subitens: [
            'Papel das Polícias Civis no SUSP e integração com forças estaduais/federais',
            'Escolas Criminológicas, vitimização secundária e cifras da criminalidade',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'criminologia-escolas-cifra-negra',
          questoesDisciplinaId: 'direitos-humanos',
        },
      ],
    },
  ],

  'pcma-investigador': [
    {
      id: 'pcma-redacao-criminologia',
      nome: 'Redação Oficial, Discursiva, SUSP & Criminologia (PCMA)',
      peso: 1,
      questoesQtd: 0,
      topicos: [
        {
          id: 'pcma-redacao-caso',
          nome: '1. Estudo de Caso Policial CEBRASPE & Manual de Redação (2018)',
          subitens: [
            'Método R-B-E, atendimento integral do espelho e súmulas vinculantes (SV 11 e 14)',
            'Padrão Ofício único, fechos ("Respeitosamente," / "Atenciosamente,")',
          ],
          teoriaModuloId: 'redacao-oficial-discursiva',
          teoriaTopicoId: 'red-estudo-caso-policial-espelho',
          questoesDisciplinaId: 'portugues',
        },
        {
          id: 'pcma-susp-crim',
          nome: '2. SUSP (13.675/18), Uso da Força & Criminologia Aplicada',
          subitens: [
            'Polícia Civil no SUSP e atuação integrada sem subordinação hierárquica',
            'Escolas Clássica/Positiva, associação diferencial, Labeling Approach e cifra negra',
          ],
          teoriaModuloId: 'seguranca-criminologia-susp',
          teoriaTopicoId: 'criminologia-escolas-cifra-negra',
          questoesDisciplinaId: 'direitos-humanos',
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
