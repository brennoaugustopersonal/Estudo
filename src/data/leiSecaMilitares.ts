import { DiplomaLegal } from '../types/autonomy';

/**
 * Vade Mecum de Lei Seca Militar — Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023),
 * ADI 6.595 e prisão disciplinar (Lei nº 13.967/2019) e dispositivos comparados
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
      'Diploma central das carreiras militares estaduais. Atenção máxima à distinção entre a Lei nº 14.751/2023 (PMs e CBMs) e a Lei nº 14.735/2023 (Polícias Civis), à ADI 6.595 sobre a Lei nº 13.967/2019 e às particularidades de cada estatuto estadual.',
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
        numero: 'Lei 14.751/2023 · Arts. 2º e 7º',
        epigrafe: 'Natureza Jurídica, Forças Auxiliares e Subordinação',
        texto:
          'Art. 2º As polícias militares e os corpos de bombeiros militares dos Estados, do Distrito Federal e dos Territórios são instituições militares permanentes, exclusivas e típicas de Estado, essenciais à Justiça Militar, na condição de forças auxiliares e reserva do Exército, nos termos do § 6º do art. 144 da Constituição Federal, indispensáveis à preservação da ordem pública, à segurança pública, à incolumidade das pessoas e do patrimônio e ao regime democrático, organizadas com base na hierarquia e na disciplina militares e comandadas por oficial da ativa do último posto, integrante do Quadro de Oficiais de Estado-Maior (QOEM) da respectiva instituição. Art. 7º As polícias militares e os corpos de bombeiros militares dos Estados, do Distrito Federal e dos Territórios, instituições militares permanentes, subordinam-se aos governadores dos Estados, do Distrito Federal e dos Territórios.',
        grifos: [
          {
            trecho: 'forças auxiliares e reserva do Exército',
            tipo: 'PEGADINHA',
            nota: 'São reserva do EXÉRCITO, e não da Marinha, da Aeronáutica ou da Polícia Federal.',
          },
          {
            trecho: 'subordinam-se aos governadores',
            tipo: 'EXCECAO',
            nota: 'Ser reserva do Exército não muda a subordinação: em tempo de paz, quem manda é o governador.',
          },
        ],
        lacunas: ['hierarquia e na disciplina', 'forças auxiliares e reserva do Exército', 'governadores', 'último posto'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Lei Orgânica Nacional das PMs e CBMs (Lei 14.751/2023)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.751/2023',
      },
      {
        id: 'l14751-art5-6-competencias',
        numero: 'Lei 14.751/2023 · Arts. 5º, II, e 6º, II e III',
        epigrafe: 'Competências das Polícias Militares e dos Corpos de Bombeiros Militares',
        texto:
          'Art. 5º Compete às polícias militares: II - executar, ressalvada a competência da União, a polícia de preservação da ordem pública, a polícia ostensiva e, privativamente, a polícia judiciária militar dos Estados, do Distrito Federal e dos Territórios. Art. 6º Compete aos corpos de bombeiros militares: II - executar, prioritariamente, ressalvada as competências da União e dos Municípios, as ações de busca, salvamento e resgate e, privativamente, as ações de prevenção, combate e perícia administrativa de incêndios e de polícia judiciária militar; III - editar atos normativos de segurança contra incêndio, pânico e emergência.',
        grifos: [
          {
            trecho: 'a polícia de preservação da ordem pública, a polícia ostensiva',
            tipo: 'PEGADINHA',
            nota: 'Não confundir com a Lei 14.735/2023, a lei orgânica das Polícias Civis, que apuram crimes comuns.',
          },
          {
            trecho: 'executar, prioritariamente',
            tipo: 'EXCECAO',
            nota: 'Busca, salvamento e resgate são prioridade dos bombeiros, sem exclusividade. Privativas são a prevenção, o combate e a perícia administrativa de incêndios.',
          },
        ],
        lacunas: ['polícia ostensiva', 'privativamente', 'busca, salvamento e resgate', 'perícia administrativa de incêndios'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Competências PM x CBM na Lei 14.751/2023',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.751/2023',
      },
      {
        id: 'l14751-art12-14-quadros',
        numero: 'Lei 14.751/2023 · Arts. 13, IX, 15 e 39',
        epigrafe: 'Quadros e Escolaridade para Ingresso de Oficiais e Praças',
        texto:
          'Art. 13. São condições básicas para ingresso: IX - comprovar, na data de admissão, de incorporação ou de formatura, o grau de escolaridade superior, nos termos do art. 15 desta Lei e da legislação do ente federado. Art. 15, I - Quadro de Oficiais de Estado-Maior (QOEM), destinado ao exercício, entre outras, das funções de comando, chefia, direção e administração superior dos diversos órgãos da instituição e integrado por oficiais aprovados em concurso público, exigido bacharelado em direito, observado o disposto no inciso IX do caput do art. 13 desta Lei, facultada, para os oficiais dos corpos de bombeiros militares, outra graduação prevista na legislação do ente federado. Art. 39. A adoção do requisito de escolaridade para ingresso na instituição militar será processada no prazo de até 6 (seis) anos a contar da publicação desta Lei.',
        grifos: [
          {
            trecho: 'exigido bacharelado em direito',
            tipo: 'PEGADINHA',
            nota: 'A regra é do quadro de comando da PM. Para oficial bombeiro, a lei do estado pode prever outra graduação.',
          },
          {
            trecho: 'no prazo de até 6 (seis) anos',
            tipo: 'EXCECAO',
            nota: 'A lei é de 12/12/2023. Até o fim do prazo, um edital ainda pode seguir a escolaridade da lei estadual. Confira sempre o seu edital.',
          },
        ],
        lacunas: ['escolaridade superior', 'bacharelado em direito', '6 (seis) anos', 'concurso público'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Ingresso e Quadros na Lei 14.751/2023',
        incidencia: 'ALTA',
        atualizacao: 'Lei nº 14.751/2023',
      },
      {
        id: 'l13967-art18-dl667',
        numero: 'ADI 6.595 · Lei nº 13.967/2019 declarada inconstitucional',
        epigrafe: 'Contexto histórico e decisão do STF (síntese didática)',
        texto:
          'Texto histórico: a Lei nº 13.967/2019 previa Código de Ética e Disciplina e vedava medidas privativas ou restritivas de liberdade como sanção disciplinar para PMs e CBMs. O STF julgou procedente a ADI 6.595 e declarou a lei inconstitucional por vícios formais e materiais. A punição concreta exige base legal e respeito ao devido processo legal.',
        grifos: [
          {
            trecho: 'procedente a ADI 6.595',
            tipo: 'PEGADINHA',
            nota: 'Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais. Confira a legislação vigente do ente e da corporação.',
          },
        ],
        lacunas: ['Código de Ética e Disciplina', 'ADI 6.595', 'inconstitucional'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Controle de constitucionalidade da Lei nº 13.967/2019',
        incidencia: 'ALTISSIMA',
        atualizacao: 'STF · ADI 6.595/DF, Plenário, 2022',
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
          'No Estado do Tocantins, o regime jurídico dos militares estaduais é regido pela Lei Estadual nº 2.578/2012 (Estatuto dos Policiais Militares e Bombeiros Militares do Tocantins) e pela Lei Complementar nº 128/2021 (Organização Básica da PMTO). O ingresso nas carreiras da PMTO ocorre nos termos da lei estadual específica, assegurando-se estabilidade às praças com 3 anos de efetivo serviço e exigindo-se hierarquia estrita entre postos e graduações. Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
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
          'No Estado do Piauí, a Lei Estadual nº 3.808/1981 estabelece o Estatuto dos Policiais Militares do Estado do Piauí (PMPI), definindo os deveres, a ética militar, os postos e graduações, as situações de ativa e inatividade (reserva remunerada e reforma) e a precedência hierárquica pela antiguidade no posto ou graduação em igualdade de grau. Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais. Verifique a lei estadual aplicável, a competência da autoridade e o devido processo legal.',
        grifos: [
          {
            trecho: 'Lei Estadual nº 3.808/1981',
            tipo: 'PEGADINHA',
            nota: 'Analise a recepção pela CF/88 separadamente do julgamento da ADI 6.595.',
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
          'No Estado do Ceará, a Lei nº 13.729/2006 dispõe sobre o Estatuto dos Militares Estaduais (PMCE e CBMCE) e a Lei nº 13.407/2003 institui o Código Disciplinar da Polícia Militar e do Corpo de Bombeiros Militar do Ceará. O Código Disciplinar classifica as transgressões disciplinares em leves, médias e graves, prevê os comportamentos disciplinares das praças (excelente, ótimo, bom, regular e mau), prevê recursos e diferencia os prazos prescricionais conforme a sanção e a natureza do fato. Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
        grifos: [
          {
            trecho: 'leves, médias e graves',
            tipo: 'PEGADINHA',
            nota: 'Classificação clássica cobrada pelo IDECAN! Não há categoria "gravíssima" na Lei CE nº 13.407/2003 (diferente do CTB).',
          },
          {
            trecho: 'prazos prescricionais',
            tipo: 'PRAZO',
            nota: 'Art. 74, § 1º: 2 anos para advertência ou repreensão; 3 para permanência; 4 para custódia; 5 para reforma administrativa disciplinar, demissão, expulsão e proibição do uso do uniforme e do porte de arma. Se a transgressão também for crime, valem o prazo e as condições da legislação penal.',
          },
          {
            trecho: 'excelente, ótimo, bom, regular e mau',
            tipo: 'SUMULA',
            nota: 'Atenção à exceção: no CDM-CE, a classificação de comportamento disciplinar aplica-se às PRAÇAS (oficiais não possuem essa graduação de comportamento).',
          },
        ],
        lacunas: ['13.729/2006', '13.407/2003', 'leves, médias e graves', 'prazos prescricionais'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: 'Estatuto e Código Disciplinar da PMCE',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
];
