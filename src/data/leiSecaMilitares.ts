import { DiplomaLegal } from '../types/autonomy';

/**
 * Vade Mecum de Lei Seca Militar — Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023),
 * Vedação de Prisão Disciplinar Administrativa (Lei nº 13.967/2019) e dispositivos comparados
 * estritamente separados por ente federativo:
 *   - MA: Lei Estadual nº 6.513/1995 (PMMA e CBMMA) — NÃO confundir com 8.508/06 (PCMA).
 *   - TO: Lei Estadual nº 2.578/2012 e LC nº 128/2021 (PMTO) — NÃO confundir com 3.461/19 (PCTO).
 *   - PI: Lei Estadual nº 3.808/1981 (PMPI).
 *   - CE: Lei Estadual nº 13.729/2006 (Estatuto PMCE) e Lei nº 13.407/2003 (CDM-CE).
 */
export const DIPLOMAS_LEI_SECA_MILITARES: DiplomaLegal[] = [
  {
    id: 'lei-14751-militares',
    sigla: 'Lei 14.751 & Estatutos',
    titulo: 'Lei Orgânica Nacional das PMs/CBMs (14.751/23), Lei 13.967/19 e Estatutos Estaduais',
    numeroNorma: 'Leis Federais nº 14.751/2023 e 13.967/2019 · MA 6.513/95 · TO 2.578/12 · PI 3.808/81 · CE 13.729/06 e 13.407/03',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Lei nº 14.751/2023 (DOU 13/12/2023) e Lei nº 13.967/2019',
    resumoEstrategico:
      'Diploma central das 6 carreiras militares (PMMA, CFO-PMMA, CBMMA, PMTO, PMPI e PMCE). Atenção máxima à distinção entre a Lei nº 14.751/2023 (PMs e CBMs) e a Lei nº 14.735/2023 (Polícias Civis), à proibição de detenção/prisão disciplinar administrativa pela Lei nº 13.967/2019 e às particularidades de cada estatuto estadual.',
    concursosAlvo: [
      'pmma-soldado',
      'cfo-pmma',
      'cbmma-soldado',
      'pmto-soldado',
      'pmpi-soldado',
      'pmce-soldado',
    ],
    artigos: [
      {
        id: 'l14751-art2-3-natureza',
        numero: 'Lei 14.751/2023 · Arts. 2º e 3º',
        epigrafe: 'Natureza Jurídica, Forças Auxiliares e Princípios Institucionais',
        texto:
          'As polícias militares e os corpos de bombeiros militares dos Estados, do Distrito Federal e dos Territórios são instituições militares permanentes, força auxiliar e reserva do Exército, organizadas com base na hierarquia e disciplina, essenciais à segurança pública e à defesa civil, subordinadas aos respectivos Governadores dos Estados e do Distrito Federal. São princípios institucionais das polícias militares e corpos de bombeiros militares, entre outros, a hierarquia, a disciplina, a legalidade, a preservação da ordem pública e da incolumidade das pessoas e do patrimônio, e a defesa dos direitos humanos.',
        grifos: [
          {
            trecho: 'força auxiliar e reserva do Exército',
            tipo: 'PEGADINHA',
            nota: 'CF art. 144 §6º e Lei 14.751/23: são força auxiliar e reserva do EXÉRCITO (não da Marinha, não da Aeronáutica e não da Polícia Federal).',
          },
          {
            trecho: 'subordinadas aos respectivos Governadores',
            tipo: 'EXCECAO',
            nota: 'Embora sejam reserva do Exército, subordinam-se administrativamente e operacionalmente aos Governadores dos Estados e do DF (e não ao Comandante do Exército em tempos de paz).',
          },
        ],
        lacunas: ['hierarquia e disciplina', 'força auxiliar e reserva do Exército', 'Governadores', 'direitos humanos'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Lei Orgânica Nacional das PMs e CBMs (Lei 14.751/2023)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.751/2023',
      },
      {
        id: 'l14751-art5-6-competencias',
        numero: 'Lei 14.751/2023 · Arts. 5º e 6º',
        epigrafe: 'Competências das Polícias Militares e dos Corpos de Bombeiros Militares',
        texto:
          'Compete às polícias militares o exercício exclusivo da polícia ostensiva e a preservação da ordem pública, bem como a polícia judiciária militar nos termos do Código de Processo Penal Militar, a guarda externa de presídios nos termos de lei estadual e o atendimento de ocorrências de trânsito quando atribuído em convênio. Compete aos corpos de bombeiros militares a execução das atividades de defesa civil, a prevenção e o combate a incêndios, a busca, o salvamento e o resgate de pessoas e bens, o atendimento pré-hospitalar e a perícia de incêndio e explosão para fins de prevenção e investigação técnica.',
        grifos: [
          {
            trecho: 'polícia ostensiva e a preservação da ordem pública',
            tipo: 'PEGADINHA',
            nota: 'Não confundir com a Lei 14.735/2023 (Lei Orgânica das Polícias Civis), cuja função é polícia judiciária e apuração de infrações penais comuns.',
          },
          {
            trecho: 'polícia judiciária militar',
            tipo: 'EXCECAO',
            nota: 'PM e CBM exercem polícia judiciária MILITAR (IPM) exclusivamente para apurar crimes militares (art. 9º CPM), nunca crimes comuns.',
          },
        ],
        lacunas: ['polícia ostensiva', 'polícia judiciária militar', 'defesa civil', 'combate a incêndios', 'perícia de incêndio'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Competências PM x CBM na Lei 14.751/2023',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.751/2023',
      },
      {
        id: 'l14751-art12-14-quadros',
        numero: 'Lei 14.751/2023 · Arts. 12 e 14',
        epigrafe: 'Carreiras, Quadros e Requisitos de Ingresso de Oficiais e Praças',
        texto:
          'Os militares dos Estados, do Distrito Federal e dos Territórios organizam-se em quadros de oficiais e quadros de praças. O ingresso no Quadro de Oficiais de Estado-Maior ou Combatentes (QOEM/QOPM) dar-se-á mediante concurso público de provas ou de provas e títulos, exigido diploma de bacharelado em Direito para os oficiais policiais militares conforme regra geral nacional, observados os prazos de transição definidos em lei. O ingresso no quadro de praças exige conclusão de nível superior de escolaridade, respeitadas as regras estaduais de transição previstas na norma federal.',
        grifos: [
          {
            trecho: 'bacharelado em Direito',
            tipo: 'PEGADINHA',
            nota: 'Atenção à regra de transição! A Lei 14.751/2023 fixou diretriz de nível superior/bacharelado em Direito para oficiais PM, prevendo prazo de adaptação para leis estaduais; confira sempre o edital específico (ex.: CFO-PMMA/UEMA).',
          },
          {
            trecho: 'quadros de oficiais e quadros de praças',
            tipo: 'SUMULA',
            nota: 'Oficiais exercem comando, direção e chefia (postos: 2º Tenente a Coronel). Praças atuam na execução operacional e chefia intermediária (graduações: Soldado a Subtenente).',
          },
        ],
        lacunas: ['quadros de oficiais', 'quadros de praças', 'bacharelado em Direito', 'concurso público'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Ingresso e Quadros na Lei 14.751/2023',
        incidencia: 'ALTA',
        atualizacao: 'Lei nº 14.751/2023',
      },
      {
        id: 'l13967-art18-dl667',
        numero: 'Lei 13.967/2019 · Art. 18 do DL 667/69',
        epigrafe: 'Extinção da Pena de Prisão Disciplinar Administrativa',
        texto:
          'As polícias militares e os corpos de bombeiros militares serão regidos por Código de Ética e Disciplina, aprovado por lei estadual ou federal para o Distrito Federal, específica, que tem por finalidade definir, especificar e classificar as transgressões disciplinares e estabelecer normas relativas a sanções disciplinares, conceitos, recursos e recompensas, observados, entre outros, os princípios da dignidade da pessoa humana, da legalidade, da presunção de inocência, do devido processo legal, do contraditório e da ampla defesa, e da razoabilidade e proporcionalidade, vedada a medida privativa e restritiva de liberdade como sanção disciplinar.',
        grifos: [
          {
            trecho: 'vedada a medida privativa e restritiva de liberdade',
            tipo: 'PEGADINHA',
            nota: 'Questão recordista em PMs! Desde a Lei nº 13.967/2019, NÃO cabem mais prisão ou detenção administrativa por transgressão disciplinar. A prisão permanece permitida apenas por flagrante delito ou ordem judicial (crime comum ou militar)!',
          },
          {
            trecho: 'dignidade da pessoa humana, da legalidade, da presunção de inocência',
            tipo: 'SUMULA',
            nota: 'O STF julgou improcedente a ADI 6.595, confirmando a constitucionalidade da Lei nº 13.967/2019 e a vedação da prisão disciplinar.',
          },
        ],
        lacunas: ['Código de Ética e Disciplina', 'contraditório e da ampla defesa', 'vedada a medida privativa e restritiva de liberdade'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Vedação de Prisão Disciplinar (Lei 13.967/2019)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 13.967/2019 (ADI 6.595 STF)',
      },
      {
        id: 'ma-6513-hierarquia-agregacao',
        numero: '[MA] Lei Estadual nº 6.513/1995 · Arts. 14 e 77',
        epigrafe: 'Hierarquia, Disciplina e Agregação (PMMA e CBMMA — Exclusivo MA)',
        texto:
          'No Estado do Maranhão, a Lei Estadual nº 6.513/1995 dispõe sobre o Estatuto dos Policiais Militares e Bombeiros Militares (PMMA e CBMMA). A hierarquia militar é a ordenação da autoridade em níveis diferentes dentro da estrutura da corporação, feita por postos (grau hierárquico do Oficial, conferido por ato do Governador do Estado) ou por graduações (grau hierárquico da Praça, conferido pelo Comandante-Geral). A agregação é a situação na qual o policial ou bombeiro militar da ativa deixa de ocupar vaga na escala hierárquica de seu quadro, nela permanecendo sem número.',
        grifos: [
          {
            trecho: 'Lei Estadual nº 6.513/1995',
            tipo: 'PEGADINHA',
            nota: 'ESTATUTO MILITAR DO MA! Não confundir com a Lei Estadual MA nº 8.508/2006 (Estatuto da Polícia Civil do MA) nem com a Lei MA nº 6.107/1994 (Servidores Civis).',
          },
          {
            trecho: 'deixa de ocupar vaga na escala hierárquica de seu quadro, nela permanecendo sem número',
            tipo: 'EXCECAO',
            nota: 'Definição clássica de AGREGAÇÃO: o militar continua na ATIVA, adido à corporação, mas SEM NÚMERO no almanaque/escala (não abre exclusão definitiva, apenas vaga transitória).',
          },
        ],
        lacunas: ['6.513/1995', 'postos', 'graduações', 'agregação', 'sem número'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Estatuto Militar do Maranhão (Lei 6.513/1995)',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'to-2578-estatuto-pmto',
        numero: '[TO] Lei Estadual nº 2.578/2012 · LC nº 128/2021',
        epigrafe: 'Estatuto da Polícia Militar do Tocantins (Exclusivo TO)',
        texto:
          'No Estado do Tocantins, o regime jurídico dos militares estaduais é regido pela Lei Estadual nº 2.578/2012 (Estatuto dos Policiais Militares e Bombeiros Militares do Tocantins) e pela Lei Complementar nº 128/2021 (Organização Básica da PMTO). O ingresso nas carreiras da PMTO ocorre nos termos da lei estadual específica, assegurando-se estabilidade às praças com 3 anos de efetivo serviço e exigindo-se hierarquia estrita entre postos e graduações, com aplicação da vedação de prisão disciplinar administrativa prevista na Lei Federal nº 13.967/2019.',
        grifos: [
          {
            trecho: 'Lei Estadual nº 2.578/2012',
            tipo: 'PEGADINHA',
            nota: 'ESTATUTO MILITAR DO TO! Não confundir com a Lei TO nº 3.461/2019 (Estatuto da Polícia Civil do TO) nem com a Lei TO nº 1.818/2007 (Servidores Civis do TO).',
          },
          {
            trecho: 'Lei Complementar nº 128/2021',
            tipo: 'EXCECAO',
            nota: 'Organização Básica da PMTO: define órgãos de direção geral, apoio e execução (CPMs, BPMs e CIPMs).',
          },
        ],
        lacunas: ['2.578/2012', '128/2021', 'estabilidade', '3 anos'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Estatuto e Organização Básica da PMTO',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'pi-3808-estatuto-pmpi',
        numero: '[PI] Lei Estadual nº 3.808/1981 · Arts. 1º a 18',
        epigrafe: 'Estatuto dos Policiais Militares do Piauí (Exclusivo PI)',
        texto:
          'No Estado do Piauí, a Lei Estadual nº 3.808/1981 estabelece o Estatuto dos Policiais Militares do Estado do Piauí (PMPI), definindo os deveres, a ética militar, os postos e graduações, as situações de ativa e inatividade (reserva remunerada e reforma) e a precedência hierárquica pela antiguidade no posto ou graduação em igualdade de grau. Em respeito à Constituição Federal de 1988 e à Lei Federal nº 13.967/2019, normas pré-constitucionais que previam prisão disciplinar ou restrições incompatíveis com o devido processo legal consideram-se não recepcionadas ou superadas.',
        grifos: [
          {
            trecho: 'Lei Estadual nº 3.808/1981',
            tipo: 'PEGADINHA',
            nota: 'Estatuto da PMPI editado em 1981 (pré-CF/88): a banca NUCEPE adora cobrar quais dispositivos foram recepcionados pela CF/88 e quais foram derrogados pela Lei 13.967/2019.',
          },
          {
            trecho: 'reserva remunerada e reforma',
            tipo: 'EXCECAO',
            nota: 'Na RESERVA REMUNERADA, o militar pode ser reconvocado ao serviço ativo em situações legais; na REFORMA, é desligamento definitivo do serviço ativo (ex.: idade-limite ou incapacidade definitiva).',
          },
        ],
        lacunas: ['3.808/1981', 'reserva remunerada', 'reforma', 'antiguidade'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Estatuto da PMPI (Lei Estadual nº 3.808/1981)',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'ce-13407-cdm-pmce',
        numero: '[CE] Leis nº 13.729/2006 e 13.407/2003 (CDM-CE)',
        epigrafe: 'Estatuto dos Militares e Código Disciplinar do Ceará (Exclusivo CE)',
        texto:
          'No Estado do Ceará, a Lei nº 13.729/2006 dispõe sobre o Estatuto dos Militares Estaduais (PMCE e CBMCE) e a Lei nº 13.407/2003 institui o Código Disciplinar da Polícia Militar e do Corpo de Bombeiros Militar do Ceará. O Código Disciplinar classifica as transgressões disciplinares em leves, médias e graves, prevê os comportamentos disciplinares das praças (excelente, ótimo, bom, regular e mau), consagra os recursos administrativos e o prazo prescricional da ação disciplinar em 5 anos contados da data do fato, e submete-se à proibição de sanções privativas de liberdade trazida pela Lei Federal nº 13.967/2019.',
        grifos: [
          {
            trecho: 'leves, médias e graves',
            tipo: 'PEGADINHA',
            nota: 'Classificação clássica cobrada pelo IDECAN! Não há categoria "gravíssima" na Lei CE nº 13.407/2003 (diferente do CTB).',
          },
          {
            trecho: '5 anos contados da data do fato',
            tipo: 'PRAZO',
            nota: 'Prazo prescricional da ação disciplinar no CDM-CE (Lei 13.407/2003, art. 71): 5 anos a contar da data em que foi praticado o ato.',
          },
          {
            trecho: 'excelente, ótimo, bom, regular e mau',
            tipo: 'SUMULA',
            nota: 'Atenção à exceção: no CDM-CE, a classificação de comportamento disciplinar aplica-se às PRAÇAS (oficiais não possuem essa graduação de comportamento).',
          },
        ],
        lacunas: ['13.729/2006', '13.407/2003', 'leves, médias e graves', '5 anos'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Estatuto e Código Disciplinar da PMCE',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
];
