import type { ModuloDisciplinaTeoria } from './teoriaCompleta';

/**
 * 6 NOVOS MÓDULOS DISCIPLINARES COMPLETOS (Disciplinas 15 a 20):
 * - 15. Lei de Execução Penal (LEP), Polícia Penal MA (Lei 11.342/20) & Sistema Penitenciário Federal
 * - 16. Direito Penal Militar (CPM), Processo Penal Militar (CPPM) & Estatuto PMMA (Lei 6.513/95)
 * - 17. Resoluções CONTRAN (918, 973, 985 MBFT, 996, 1.031/26), Direção Defensiva & Primeiros Socorros
 * - 18. Contabilidade Geral para Carreiras Policiais (PF / PC — CPC 00 & Lei 6.404/76)
 * - 19. Estatística Descritiva, Probabilidade & Inferência (Polícia Federal)
 * - 20. TI Avançada PF: Banco de Dados (SQL/NoSQL), Redes TCP/IP, Python/R & Ciência de Dados
 */
export const TEORIA_NOVOS_MODULOS_CARREIRAS: ModuloDisciplinaTeoria[] = [
  // 15. EXECUÇÃO PENAL (POLÍCIA PENAL)
  {
    id: 'execucao-penal',
    nome: 'Execução Penal (LEP), Polícia Penal MA & Sistema Federal',
    sigla: 'LEP / PP',
    concursosAlvo: ['policia-penal', 'pp-ma', 'ma-monitor-ressocializacao'],
    descricao:
      'Lei de Execução Penal (Lei nº 7.210/1984 atualizada pelo Pacote Anticrime e Lei 14.843/2024), RDD, Faltas Graves, Progressão Art. 112, Remição, Polícia Penal MA (Lei 11.342/20) e Regras de Mandela.',
    topicos: [
      {
        id: 'lep-orgaos-classificacao-assistencias',
        titulo: 'LEP: Finalidade, Órgãos da Execução, Classificação e Assistências (Arts. 1º a 43)',
        subtitulo: 'Princípio da Ressocialização, CTC, Exame Criminológico, Trabalho do Preso e Assistências Obrigatórias',
        artigosOuFundamentos: [
          'Art. 1º LEP: Efetivar disposições de sentença/decisão criminal e proporcionar condições para harmônica integração social',
          'Art. 61 LEP: 8 Órgãos da Execução (CNPCP, Juízo da Execução, MP, Conselho Penitenciário, Departamentos Penitenciários, Patronato, Conselho da Comunidade e Defensoria Pública)',
          'Art. 11 LEP: 6 Assistências ao preso (Material, Saúde, Jurídica, Educacional, Social e Religiosa) — egressos têm assistência por 1 ano após saída (Art. 26)',
          'Art. 28 e 29 LEP: Trabalho do preso NÃO está sujeito à CLT; remuneração mínima de 3/4 do salário mínimo; obrigatório para condenado, facultativo para preso provisório (Art. 31)',
        ],
        resumoDoutrinario:
          'A Lei de Execução Penal (Lei nº 7.210/1984) aplica-se igualmente ao preso provisório e ao condenado pela Justiça Eleitoral ou Militar quando recolhido a estabelecimento sujeito à jurisdição ordinária (Art. 2º, parágrafo único). A identificação do perfil genético (DNA — Art. 9º-A, redação da Lei nº 15.295/2025) é obrigatória para todo condenado a pena de reclusão em regime inicial fechado, no ingresso no presídio, e a recusa é FALTA GRAVE. Atenção: o trabalho interno é DEVER do condenado (recusa gera falta grave), mas FACULTATIVO para o preso provisório e para o condenado por crime político (Art. 200).',
        mnemonicos: [
          {
            sigla: 'M-S-J-E-S-R (6 Assistências da LEP)',
            significado: 'Material, Saúde, Jurídica, Educacional, Social, Religiosa',
            aplicacao: 'Lembre-se que o preso tem direito a todas as 6 assistências; o egresso (liberado definitivo pelo prazo de 1 ano ou em livramento condicional) também recebe assistência.',
          },
        ],
        armadilhaBanca:
          'Afirmar que o trabalho do preso é regido pela CLT ou que o preso provisório é obrigado a trabalhar. ERRADO! O trabalho prisional NÃO segue a CLT (remuneração >= 3/4 do SM) e é facultativo para preso provisório.',
        questoesRelacionadasIds: ['carreira-pp-lep-01'],
      },
      {
        id: 'lep-faltas-sancoes-rdd',
        titulo: 'Faltas Disciplinares (Art. 50), Sanções e RDD Atualizado (Art. 52 LEP)',
        subtitulo: 'Competência do Diretor vs. Juiz, Isolamento Preventivo (10 dias) e RDD do Pacote Anticrime (até 2 anos)',
        artigosOuFundamentos: [
          'Art. 49 LEP: Faltas graves previstas em Lei Federal (LEP); faltas leves e médias definidas pela legislação local',
          'Art. 50 LEP: Faltas graves (incitar ou participar de movimento de subversão, fugir, possuir celular ou rádio, provocar acidente de trabalho, recusar a identificação do perfil genético e, desde a Lei nº 15.410/2026, aproximar-se da casa ou do trabalho da vítima de violência doméstica, havendo medida protetiva)',
          'Art. 53 e 54 LEP: Advertência, repreensão, suspensão de direitos (até 30 dias) e isolamento na própria cela (até 30 dias) são aplicados pelo DIRETOR; RDD exige decisão do JUIZ',
          'Art. 52 LEP (Pacote Anticrime): RDD tem duração máxima de até 2 ANOS (prorrogável por períodos de 1 ano se persistir risco), visitas quinzenais de 2 pessoas por 2h (sem contato físico), banho de sol 2h/dia em grupos de até 4 presos',
        ],
        resumoDoutrinario:
          'Tema mais cobrado da Polícia Penal (CEBRASPE): o Diretor do estabelecimento pode aplicar sanções de advertência, repreensão, suspensão/restrição de direitos (até 30 dias) e isolamento celular (até 30 dias), além de decretar isolamento PREVENTIVO por até 10 dias no interesse da disciplina (Art. 60). Porém, a inclusão no Regime Disciplinar Diferenciado (RDD) é EXCLUSIVA do Juiz da Execução (a pedido do Diretor, do MP ou de outra autoridade administrativa). Desde a Lei nº 15.407/2026, o juiz decide liminarmente e dá a decisão final em até 15 dias, depois de abrir prazo ao MP e à defesa. O Pacote Anticrime endureceu o RDD: prazo passou de 360 dias para até 2 anos (renovável), visitas passaram a ser quinzenais sem contato físico (por parlatório/vidro), fiscalização de correspondências e entrevistas monitoradas (exceto com advogado).',
        tabelaComparativa: {
          titulo: 'Regime Disciplinar Diferenciado (RDD) — Regras Vigentes (Pacote Anticrime)',
          colunas: ['Item do RDD', 'Regra Atual (Lei 13.964/19)', 'Pegadinha Antiga (Derrubada)'],
          linhas: [
            ['Duração Máxima', 'Até 2 ANOS (renovável por períodos de 1 ano)', '360 dias (texto antigo revogado!)'],
            ['Visitas', 'Quinzenais, 2 pessoas por vez, 2h, sem contato físico', 'Semanais com contato'],
            ['Banho de Sol', '2 horas diárias, grupos de até 4 presos (mesma facção vedada)', 'Individual obrigatório apenas'],
            ['Autoridade Competente', 'Exclusivamente JUIZ da Execução Penal', 'Diretor do Presídio (ERRADO!)'],
          ],
        },
        armadilhaBanca:
          'Cobrar o prazo antigo de 360 dias do RDD ou dizer que o Diretor do presídio pode decretar o RDD. ERRADO! O prazo vigente é de até 2 anos (renovável por 1 ano) e somente o Juiz decreta o RDD.',
        questoesRelacionadasIds: ['carreira-pp-rdd-01'],
      },
      {
        id: 'lep-progressao-remicao-saida',
        titulo: 'Progressão de Regime (Art. 112), Remição (Art. 126) e Lei nº 14.843/2024',
        subtitulo: 'Frações de 1/6 a 85% (Leis 15.358 e 15.402/2026), Cálculo de Remição (3:1 / 12h:1 / +1/3) e Restrições à Saída Temporária',
        artigosOuFundamentos: [
          'Art. 112 LEP (Leis 15.358 e 15.402/2026): 1/6 (regra geral), 20% (reincidente s/ violência), 25% (primário c/ violência), 30% (reincidente c/ violência), 70% (hediondo primário), 75% (hediondo c/ morte, feminicídio, comando de organização ultraviolenta ou milícia, se primário), 80% (hediondo reincidente), 85% (hediondo c/ morte reincidente, vedado LC)',
          'Art. 112, § 1º (Lei 14.843/2024): Exame criminológico tornou-se requisito para aferir mérito na progressão de regime (além de boa conduta)',
          'Art. 126 LEP: Remição = 1 dia de pena a cada 3 dias de trabalho OU a cada 12 horas de estudo (divididas em no mínimo 3 dias); conclusão de ensino aumenta 1/3 do tempo remido',
          'Art. 122 LEP (Lei 14.843/2024): Extinguiu saídas temporárias para visita à família/convívio social, mantendo apenas para cursos profissionalizantes/ensino médio/superior (vedada a hediondos e crimes com violência/grave ameaça)',
        ],
        resumoDoutrinario:
          'A tabela do Art. 112 da LEP foi refeita em 2026. Memorize a regra geral de 1/6 e as exceções (20, 25, 30, 70, 75, 80 e 85%), sabendo que os percentuais dos hediondos anteriores a 25/3/2026 eram 40, 50, 55, 60 e 70% e ainda regem os fatos daquela época. Guarde também a regra especial da gestante/mãe (Art. 112, § 3º: 1/8 da pena para crime sem violência/grave ameaça e não praticado contra filho). Na remição, o preso em regime FECHADO ou SEMIABERTO pode remir por trabalho ou estudo (no ABERTO e no livramento condicional, APENAS por estudo!). Em caso de falta grave, o juiz pode revogar até 1/3 (um terço) do tempo remido (Art. 127), recomeçando a contagem a partir da data da infração. O preso impossibilitado de trabalhar/estudar por acidente continua gozando da remição (Art. 126, § 4º).',
        tabelaComparativa: {
          titulo: 'Tabela de Progressão de Regime (Art. 112 LEP)',
          colunas: ['Situação do condenado', 'Fração mínima hoje', 'Livramento condicional?'],
          linhas: [
            ['Comum s/ violência — Primário / Reincidente', '1/6 / 20%', 'Admitido (regras art. 83 CP)'],
            ['Comum c/ violência — Primário / Reincidente', '25% / 30%', 'Admitido (regras art. 83 CP)'],
            ['Hediondo s/ morte — Primário / Reincidente', '70% / 80% (fatos até 24/3/2026: 40% / 60%)', 'Primário sim (2/3); Reincidente específico vedado'],
            ['Hediondo c/ morte — Primário / Reincidente', '75% / 85% (fatos até 24/3/2026: 50% / 70%)', 'VEDADO expressamente'],
          ],
        },
        armadilhaBanca:
          'Dizer que a falta grave faz o preso perder TODOS os dias remidos (ERRADO — Art. 127 limita a perda a ATÉ 1/3!) ou que o preso em regime aberto pode remir pena pelo trabalho (ERRADO — no regime aberto só cabe remição por ESTUDO!).',
        questoesRelacionadasIds: ['carreira-pp-prog-01'],
      },
      {
        id: 'policia-penal-ma-federal-mandela',
        titulo: 'Polícia Penal (EC 104/2019), SEAP-MA (Lei 11.342/20), Sistema Federal e Regras de Mandela',
        subtitulo: 'Art. 144 § 5º-A CF, Lei 11.671/2008 (Presídios Federais) e Regras Mínimas da ONU (Mandela & Bangkok)',
        artigosOuFundamentos: [
          'EC nº 104/2019 (Art. 144, § 5º-A CF): Instituiu as Polícias Penais federal, estaduais e distrital, incumbidas da custódia, da ordem e disciplina e da segurança dos estabelecimentos penais (redação da EC nº 142/2026)',
          'Lei Estadual nº 11.342/2020 (MA): institui a Polícia Penal do Maranhão, vinculada à SEAP-MA',
          'Lei nº 11.671/2008 (Sistema Penitenciário Federal): Prazo de permanência de até 3 anos (renovável por iguais períodos — Pacote Anticrime)',
          'Regras de Mandela (ONU): Proíbe isolamento solitário indefinido e solitário prolongado (> 15 dias consecutivos); Regras de Bangkok protegem mulheres presas e gestantes',
        ],
        resumoDoutrinario:
          'Com a Emenda Constitucional nº 104/2019, os antigos agentes penitenciários foram transformados em Policiais Penais, integrando formalmente o rol do Art. 144 da Constituição. No Sistema Penitenciário Federal (Catanduvas, Campo Grande, Porto Velho, Mossoró e Brasília — gerido pela SENAPPEN), a inclusão de presos de alta periculosidade dura até 3 anos, renovável por iguais períodos (Lei 11.671/08 alterada pela Lei 13.964/19). As Regras de Mandela da ONU proíbem tortura, celas escuras, redução de alimentação/água como castigo e confinamento solitário superior a 15 dias consecutivos; as Regras de Bangkok vedam uso de algemas em mulheres durante o trabalho de parto e pós-parto imediato (também no Art. 292, parágrafo único do CPP e SV 11 STF).',
        armadilhaBanca:
          'Afirmar que a Polícia Penal possui atribuição de polícia judiciária/investigativa (ERRADO — cabe-lhe a segurança dos estabelecimentos penais e escolta/custódia) ou que o prazo máximo no presídio federal ainda é de 360 dias (ERRADO — o Pacote Anticrime ampliou para até 3 anos renováveis!).',
        questoesRelacionadasIds: ['carreira-pp-federal-01'],
      },
    ],
  },

  // 16. DIREITO MILITAR & ESTATUTO PMMA
  {
    id: 'direito-militar',
    nome: 'Direito Penal Militar (CPM), CPPM & Estatuto PMMA',
    sigla: 'MILITAR',
    concursosAlvo: ['pmma-soldado'],
    descricao:
      'Estatuto dos Policiais Militares do Maranhão (Lei Estadual nº 6.513/1995), Código Penal Militar (DL 1.001/69 + Lei 13.491/17) e Código de Processo Penal Militar (DL 1.002/69 — IPM e Prisões).',
    topicos: [
      {
        id: 'estatuto-pmma-6513',
        titulo: 'Estatuto dos Policiais Militares do Maranhão (Lei Estadual nº 6.513/1995)',
        subtitulo: 'Hierarquia, Disciplina, Círculos, Postos vs. Graduações, Agregação, Reversão e Exclusão',
        artigosOuFundamentos: [
          'Lei Estadual nº 6.513/1995 (art. 17): a hierarquia e a disciplina são as bases institucionais da Polícia Militar',
          'Posto é o grau hierárquico do OFICIAL, conferido por decreto do Governador e confirmado em Carta Patente; graduação é o grau hierárquico da PRAÇA, conferido por ato do Comandante-Geral (art. 19, §§ 1º e 2º)',
          'Agregação: situação temporária na qual o PM da ativa deixa de ocupar vaga na escala hierárquica do seu quadro, nela permanecendo sem número',
          'Reversão: retorno do policial militar agregado ao respectivo quadro, cessado o motivo que determinou a agregação',
        ],
        resumoDoutrinario:
          'A Lei Estadual nº 6.513/1995 é o estatuto mater da Polícia Militar do Maranhão (PMMA). A hierarquia é a ordenação da autoridade em níveis diferentes dentro da estrutura da Corporação, materializada em Postos (Oficiais: 2º Tenente a Coronel) e Graduações (Praças: Soldado, Cabo, 3º/2º/1º Sargento e Subtenente; Aspirante-a-Oficial e Aluno-Oficial são praças especiais). Atenção às situações especiais muito cobradas: Ausente (mais de 24 horas consecutivas fora sem licença), Desertor (ausência superior a 8 dias — configura crime militar), Desaparecido (paradeiro ignorado por mais de 8 dias em operação/calamidade) e Extraviado (desaparecido por mais de 30 dias). Aos militares da ativa são proibidas a sindicalização, a greve e a filiação a partido político (Art. 142, § 3º, IV e V c/c Art. 42 CF).',
        tabelaComparativa: {
          titulo: 'Situações Especiais do Estatuto dos Policiais Militares (Lei 6.513/95)',
          colunas: ['Instituto', 'Prazo / Conceito Legal', 'Efeito Principal'],
          linhas: [
            ['Ausente', 'Mais de 24 horas consecutivas sem licença ou sem aviso (art. 111)', 'Seguem-se as formalidades da legislação específica; ainda não é deserção'],
            ['Desertor', 'Mais de 8 dias de ausência injustificada', 'Crime militar (Art. 187 CPM) + agregação/exclusão'],
            ['Desaparecido', 'Paradeiro ignorado por mais de 8 dias seguidos em serviço, viagem, operação ou calamidade (art. 113)', 'Só vale se não houver indício de deserção'],
            ['Extraviado', 'Desaparecido por mais de 30 dias (art. 114)', 'Agregação e, 6 meses depois dela, exclusão do serviço ativo (art. 146)'],
          ],
        },
        armadilhaBanca:
          'Trocar "Posto" (exclusivo de Oficiais) por "Graduação" (exclusivo de Praças), ou dizer que a ausência por 48 horas já consuma o crime de deserção (ERRADO — o prazo de graça da deserção é de MAIS DE 8 DIAS!).',
        questoesRelacionadasIds: ['carreira-pmma-estatuto-01'],
      },
      {
        id: 'cpm-crime-militar-art9',
        titulo: 'Código Penal Militar (DL 1.001/1969): Crime Militar em Tempo de Paz (Art. 9º)',
        subtitulo: 'Crimes Militares Próprios vs. Impróprios, Lei nº 13.491/2017 e Competência do Tribunal do Júri',
        artigosOuFundamentos: [
          'Art. 9º, II do CPM (redação da Lei nº 13.491/2017): Ampliou o conceito de crime militar impróprio para abranger crimes previstos na legislação penal comum/extravagante (ex.: abuso de autoridade, tortura, tráfico) praticados em situação militar',
          'Art. 9º, § 1º CPM: Crimes dolosos contra a vida praticados por militares ESTADUAIS contra CIVIS são de competência do TRIBUNAL DO JÚRI (Justiça Comum)',
          'Art. 9º, § 2º CPM: Crimes dolosos contra a vida praticados por militares das FORÇAS ARMADAS contra civis em operações de GLO/segurança institucional são julgados pela Justiça Militar da União',
          'Art. 125, § 4º CF: A Justiça Militar Estadual NUNCA julga civis (diferente da Justiça Militar da União, que pode julgar civis)',
        ],
        resumoDoutrinario:
          'Questão obrigatória em PMMA e CFO: Crime militar PRÓPRIO só existe no CPM e só pode ser praticado por militar (ex.: deserção, recusa de obediência, dormir em serviço — Art. 5º, LXI CF permite prisão sem mandado em crime propriamente militar). Crime militar IMPRÓPRIO também existe na lei penal comum (ex.: homicídio, furto, lesão corporal, abuso de autoridade após a Lei 13.491/2017). REGRA DE OURO CONSTITUCIONAL: (1) A Justiça Militar Estadual (PMMA/CBMMA) JAMAIS julga civis — apenas militares estaduais nos crimes militares definidos em lei; (2) Homicídio doloso de PM contra civil vai para o Tribunal do Júri; (3) Homicídio doloso de PM contra outro PM em serviço é julgado pela Justiça Militar Estadual (Conselho de Justiça).',
        armadilhaBanca:
          'Afirmar que a Justiça Militar Estadual pode julgar civil que agride policial militar em serviço (ERRADO — Art. 125, § 4º CF veda expressamente!) ou que o crime de abuso de autoridade praticado por PM em serviço nunca pode ser crime militar (ERRADO — Lei 13.491/17 incluiu a legislação extravagante no Art. 9º, II!).',
        questoesRelacionadasIds: ['carreira-pmma-cpm-01'],
      },
      {
        id: 'cpm-crimes-especie',
        titulo: 'Crimes Militares em Espécie: Motim, Revolta, Insubordinação e Deserção',
        subtitulo: 'Diferença entre Motim e Revolta (Armamento), Recusa de Obediência e Violência contra Superior',
        artigosOuFundamentos: [
          'Art. 149 CPM — Motim: Reunirem-se militares (concurso necessário) agindo contra ordem superior ou recusando obediência',
          'Art. 149, parágrafo único — Revolta: É o MOTIM praticado com agentes ARMADOS (pena mais grave: reclusão de 8 a 20 anos)',
          'Art. 163 CPM — Recusa de obediência: Recusar obedecer a ordem de superior sobre assunto ou matéria de serviço (crime militar próprio)',
          'Art. 187 CPM — Deserção: Ausentar-se o militar, sem licença, da unidade por MAIS DE 8 DIAS (prazo de graça contado a partir da 0h do dia seguinte ao da ausência)',
        ],
        resumoDoutrinario:
          'Memorize as distinções clássicas cobradas pelas bancas de Polícia Militar: Motim (Art. 149) exige pluralidade de agentes (crime plurissubjetivo) DESARMADOS; se os amotinados estiverem ARMADOS, o crime passa a se chamar REVOLTA (Art. 149, parágrafo único). A Conspiração (Art. 152) pune o simples ajuste prévio para a prática de motim ou revolta (exceção à regra de que atos preparatórios são impuníveis!). O Desrespeito a superior (Art. 160) exige a presença de outro militar. Na Deserção (Art. 187), o prazo de 8 dias é chamado de "prazo de graça": o crime só se consuma no 9º dia completo de ausência.',
        armadilhaBanca:
          'Trocar Motim (sem armas) por Revolta (armados), ou afirmar que 1 único militar sozinho pode praticar motim (ERRADO — motim é crime de concurso necessário!).',
        questoesRelacionadasIds: ['carreira-pmma-especie-01'],
      },
      {
        id: 'cppm-ipm-prisao-militar',
        titulo: 'CPPM (DL 1.002/1969): Polícia Judiciária Militar, IPM e Prisões Militares',
        subtitulo: 'Prazos do IPM (20 dias preso / 40+20 dias solto), Encarregado (Oficial) e Menagem',
        artigosOuFundamentos: [
          'Art. 7º e 8º CPPM: Polícia Judiciária Militar exercida pelas autoridades militares (delegável a Oficial da ativa de posto superior ou mais antigo que o indiciado)',
          'Art. 20 CPPM: Prazo de conclusão do IPM — 20 DIAS se o indiciado estiver PRESO (improrrogável!); 40 DIAS se estiver SOLTO (prorrogável por mais 20 dias pela autoridade militar superior)',
          'Art. 18 CPPM: Encarregado do IPM pode determinar detenção do indiciado por até 30 dias? CUIDADO: o art. 5º, LXI, da CF exige ordem judicial fora do flagrante, com ressalva só para a transgressão militar e o crime propriamente militar.',
          'Art. 263 CPPM: Menagem (medida cautelar militar de recolhimento em lugar designado, sem rigor carcerário, para crimes com pena máxima <= 4 anos)',
        ],
        resumoDoutrinario:
          'Atenção total à tabela comparativa de prazos entre o Inquérito Policial Comum (CPP: 10 dias preso / 30 solto) e o Inquérito Policial Militar (CPPM: 20 dias preso / 40 dias solto + 20 de prorrogação)! No IPM, o encarregado deve ser, sempre que possível, Oficial de posto não inferior ao de Capitão (ou sempre de posto superior/mais antigo que o investigado). O encarregado do IPM pode pedir o arquivamento? NÃO — assim como no CPP, a autoridade militar NÃO pode mandar arquivar os autos do IPM (Art. 24 CPPM), cabendo a promoção ao Ministério Público Militar.',
        tabelaComparativa: {
          titulo: 'Inquérito Policial Comum (CPP) vs. IPM (CPPM) vs. PF',
          colunas: ['Procedimento', 'Indiciado Preso', 'Indiciado Solto'],
          linhas: [
            ['IP Comum Estadual (CPP Art. 10)', '10 dias (+15 juiz garantias)', '30 dias (prorrogável)'],
            ['IP Polícia Federal (Lei 5.010/66)', '15 dias (+15 dias)', '30 dias (prorrogável)'],
            ['IP Lei de Drogas (Lei 11.343/06)', '30 dias (+30 dias)', '90 dias (+90 dias)'],
            ['IPM Militar (CPPM Art. 20)', '20 dias (improrrogável)', '40 dias (+20 dias)'],
          ],
        },
        armadilhaBanca:
          'Trocar os prazos do IPM (20 preso / 40+20 solto) pelos prazos do CPP comum (10 preso / 30 solto) ou dizer que o encarregado do IPM pode arquivar o inquérito por falta de provas.',
        questoesRelacionadasIds: ['carreira-pmma-ipm-01'],
      },
    ],
  },

  // 17. RESOLUÇÕES CONTRAN, MBFT, DIREÇÃO DEFENSIVA E PRIMEIROS SOCORROS
  {
    id: 'contran-mbft',
    nome: 'Resoluções CONTRAN, MBFT, Direção Defensiva & Primeiros Socorros',
    sigla: 'CONTRAN',
    concursosAlvo: ['transito-imperatriz', 'transito-nacional', 'gmi-imperatriz'],
    descricao:
      'Resoluções CONTRAN mais cobradas em concursos de Agente de Trânsito de todos os estados (918/22, 973/22, 985/22 MBFT, 996/23, 1.031/26), Direção Defensiva e Primeiros Socorros.',
    topicos: [
      {
        id: 'contran-918-processo-adm',
        titulo: 'Resolução CONTRAN nº 918/2022 — Processo Administrativo, Multas e Notificações',
        subtitulo: 'Prazo de 30 dias da Notificação da Autuação (NA), Indicação de Condutor, Defesa Prévia, JARI e CETRAN',
        artigosOuFundamentos: [
          'Resolução CONTRAN nº 918/2022 (substituiu a antiga Res. 619/2016)',
          'CTB Art. 281, § 1º, II: Prazo máximo de 30 DIAS para expedição da Notificação da Autuação (NA), sob pena de arquivamento do AIT',
          'CTB Art. 282, § 6º (Lei 14.229/21): Prazo de 180 dias (sem defesa prévia) ou 360 dias (com defesa prévia) para expedição da Notificação da Penalidade (NP), sob pena de decadência',
          'Súmula 312 STJ: É obrigatória a dupla notificação (Autuação + Penalidade) no processo administrativo de trânsito',
        ],
        resumoDoutrinario:
          'A Resolução CONTRAN nº 918/2022 regula toda a marcha do processo administrativo de multas cobrada em DETRANs (DF, SP, CE, PA, BA, MA) e autarquias municipais de trânsito. Após a lavratura do Auto de Infração de Trânsito (AIT), o órgão autuador tem até 30 dias para expedir a Notificação da Autuação (NA) — abrindo prazo não inferior a 30 dias para Defesa Prévia e indicação do real infrator (FICI). Indeferida ou não apresentada defesa, expede-se a Notificação de Imposição de Penalidade (NP), da qual cabe recurso em 1ª instância à JARI e, em 2ª instância, ao CETRAN/CONTRANDIFE. A adesão ao SNE (Sistema de Notificação Eletrônica) concede até 40% de desconto na multa caso o infrator reconheça a infração e abra mão de defesa/recurso.',
        armadilhaBanca:
          'Confundir o prazo de 30 dias para expedição da Notificação da Autuação (NA) com o prazo de recebimento nos Correios (o CTB exige EXPEDIÇÃO em 30 dias!) ou confundir os prazos decadenciais de 180/360 dias da Notificação de Penalidade (NP).',
        questoesRelacionadasIds: ['carreira-transito-918-01'],
      },
      {
        id: 'contran-985-mbft-973-sinalizacao',
        titulo: 'MBFT (Resolução 985/2022) e Sinalização Viária (Resolução 973/2022)',
        subtitulo: 'Infrações Concorrentes, Concomitantes e Sucessivas, Competências de Fiscalização e Hierarquia da Sinalização',
        artigosOuFundamentos: [
          'Resolução CONTRAN nº 985/2022: Aprova o Manual Brasileiro de Fiscalização de Trânsito (MBFT)',
          'MBFT — Infrações Concorrentes: uma tem como pressuposto ou consequência outra -> lavra-se APENAS UM AIT (ex.: dirigir sem CNH e sem portar CNH)',
          'MBFT — Infrações Concomitantes: condutas independentes flagradas juntas -> lavram-se DOIS OU MAIS AITs (ex.: avançar sinal vermelho + sem cinto)',
          'Resolução CONTRAN nº 973/2022 e Art. 89 CTB: Ordem de prevalência: (1º) Ordens do Agente > (2º) Semáforo > (3º) Demais sinais > (4º) Normas gerais',
        ],
        resumoDoutrinario:
          'O MBFT (Res. 985/2022) é a "bíblia" operacional do Agente de Trânsito em todo o Brasil! Diferencie com precisão cirúrgica: (a) Infrações CONCORRENTES — uma é pressuposto da outra (ex.: motorista inabilitado naturalmente não porta a CNH -> autua-se só o art. 162, I, jamais ambos); (b) Infrações CONCOMITANTES — condutas autônomas praticadas ao mesmo tempo (ex.: falar ao celular sem cinto -> dois AITs distintos); (c) Infrações CONTINUADAS/SUCESSIVAS — a mesma infração reiterada em sequência (se o condutor permanece em velocidade excessiva ou sem capacete sem interrupção, avalia-se conforme ficha do MBFT). Na Sinalização Viária (Res. 973/2022): Regulamentação = fundo branco, borda vermelha, circular (exceto R-1 Parada Obrigatória octogonal e R-2 Dê a Preferência triangular); Advertência = fundo amarelo, losangular.',
        tabelaComparativa: {
          titulo: 'Classificação Operacional de Infrações no MBFT (Res. 985/2022)',
          colunas: ['Tipo no MBFT', 'Conceito', 'Atuação do Agente'],
          linhas: [
            ['Concorrentes', 'Uma infração é pressuposto lógico da outra', 'Lavra APENAS 1 AIT (a mais específica/grave)'],
            ['Concomitantes', 'Infrações autônomas flagradas simultaneamente', 'Lavra 1 AIT para CADA infração'],
            ['De Múltipla Competência', 'Após Lei 14.599/23: Estados e Municípios fiscalizam juntos diversas infrações', 'A ficha do MBFT indica quem pode autuar'],
          ],
        },
        armadilhaBanca:
          'Afirmar que infrações concorrentes exigem a lavratura de dois autos de infração (ERRADO — concorrentes = 1 único AIT; concomitantes = múltiplos AITs!) ou inverter o formato da placa R-1 (octogonal) e R-2 (triângulo invertido).',
        questoesRelacionadasIds: ['carreira-transito-mbft-01'],
      },
      {
        id: 'contran-996-1031-mobilidade-alcoolemia',
        titulo: 'Resoluções CONTRAN nº 996/2023 (Ciclomotores/Autopropelidos) e nº 1.031/2026 (Alcoolemia)',
        subtitulo: 'Bicicletas Elétricas vs. Autopropelidos vs. Ciclomotores e Novas Normas de Fiscalização da Lei Seca',
        artigosOuFundamentos: [
          'Resolução CONTRAN nº 996/2023: Bicicleta elétrica (pedal assistido sem acelerador, até 1000W, velocidade assistida até 32 km/h) -> DISPENSADA de registro, emplacamento e CNH/ACC',
          'Res. 996/2023: Equipamento de mobilidade individual autopropelido (patinete, monociclo ou bicicleta com acelerador: até 1.000 W, 32 km/h, 70 cm de largura e 130 cm entre eixos) -> dispensado de registro e CNH; em áreas de pedestres, máx. 6 km/h; em ciclovias, a velocidade definida pelo órgão de trânsito local',
          'Res. 996/2023: Ciclomotor (até 50cc ou motor elétrico até 4 kW, velocidade máx. 50 km/h) -> EXIGE registro, licenciamento, placa, capacete e ACC ou CNH categoria A!',
          'Resolução CONTRAN nº 1.031/2026 (revogou a nº 432/2013): 0,05 mg/L no visor já é infração e 0,34 mg/L é também crime; pré-teste passivo só para triagem; pelo menos dois sinais de alteração; recusa sem dois sinais é art. 165-A, com dois sinais é art. 165',
        ],
        resumoDoutrinario:
          'Duas das resoluções mais cobradas nos editais modernos de Trânsito! A Res. 996/2023 acabou com a confusão nas ruas brasileiras: se o veículo elétrico tem acelerador e ultrapassa os parâmetros de bicicleta/autopropelido (até 4 kW e 50 km/h), é CICLOMOTOR e exige emplacamento + ACC ou CNH A + capacete! Já a bicicleta elétrica com pedal assistido até 32 km/h (até 1.000W) não exige CNH nem placa, mas exige indicador de velocidade, campainha, sinalização noturna e espelho retrovisor esquerdo. Quanto à alcoolemia (Res. 1.031/2026), mantém-se o rigor do CTB: qualquer concentração >= 0,05 mg/L de ar alveolar já gera infração gravíssima 10x (Art. 165) e medição >= 0,34 mg/L (após desconto do erro máximo admissível de 0,04 mg/L sobre 0,30 mg/L) configura o CRIME do Art. 306 do CTB.',
        armadilhaBanca:
          'Afirmar que ciclomotor dispensa habilitação ou emplacamento, ou dizer que 0,30 mg/L no visor do etilômetro (antes do desconto do erro máximo admissível) já configura crime do Art. 306 (ERRADO — no visor é necessário >= 0,34 mg/L para restar >= 0,30 mg/L líquidos!).',
        questoesRelacionadasIds: ['carreira-transito-996-01'],
      },
      {
        id: 'direcao-defensiva-primeiros-socorros',
        titulo: 'Direção Defensiva, Condições Adversas e Primeiros Socorros no Trânsito',
        subtitulo: '5 Elementos (CAPDH), Aquaplanagem, Distância de Reação/Frenagem/Parada e Condutas em Sinistros',
        artigosOuFundamentos: [
          '5 Elementos da Direção Defensiva: Conhecimento, Atenção, Previsão, Decisão e Habilidade (CAPDH)',
          'Distância de Parada = Distância de Reação + Distância de Frenagem (Regra dos 2 segundos para distância de seguimento)',
          'Aquaplanagem (hidroplanagem): NÃO frear bruscamente! Tirar o pé do acelerador e segurar firmemente o volante em linha reta',
          'Primeiros Socorros: Sinalizar o local (regra da velocidade da via em passos longos; em chuva/noite/curva dobrar distância), acionar SAMU 192 / Bombeiros 193, NUNCA retirar capacete de motociclista nem dar líquidos à vítima',
        ],
        resumoDoutrinario:
          'Disciplina comum nos editais de trânsito. Os sinistros decorrem principalmente de falha humana (imprudência = agir sem cautela; negligência = deixar de fazer manutenção/cuidado; imperícia = falta de técnica/habilidade). Na sinalização de sinistros de trânsito: em pista seca de dia, conte 1 passo longo por km/h da velocidade máxima da via (ex.: via de 60 km/h = 60 passos; 80 km/h = 80 passos); à noite, sob chuva ou neblina, DOBRE a distância (ex.: 60 km/h -> 120 passos). Em primeiros socorros, jamais movimente a vítima (salvo risco iminente de incêndio/explosão), jamais remova objetos encravados nem retire o capacete do motociclista.',
        mnemonicos: [
          {
            sigla: 'C-A-P-D-H',
            significado: 'Conhecimento, Atenção, Previsão, Decisão, Habilidade',
            aplicacao: 'Os 5 elementos fundamentais da Direção Defensiva cobrados literalmente em provas de trânsito.',
          },
        ],
        armadilhaBanca:
          'Recomendar pisar forte no freio durante aquaplanagem (ERRADO — trava rodas e causa capotamento!) ou retirar o capacete do motociclista para ajudá-lo a respirar (ERRADO — risco gravíssimo de lesão medular cervical!).',
        questoesRelacionadasIds: ['carreira-transito-dd-01'],
      },
    ],
  },

  // 18. CONTABILIDADE GERAL PARA CARREIRAS POLICIAIS (PF / PC)
  {
    id: 'contabilidade-pf',
    nome: 'Contabilidade Geral (Polícia Federal / PC — Bloco III)',
    sigla: 'CONTAB',
    concursosAlvo: ['pf-agente'],
    descricao:
      'Estrutura Conceitual (CPC 00), Equação Patrimonial, Partidas Dobradas, Fatos Contábeis, Balanço Patrimonial (Lei 6.404/76), DRE, Estoques (PEPS/MPM) e Depreciação.',
    topicos: [
      {
        id: 'contab-cpc00-equacao',
        titulo: 'CPC 00 (R2), Patrimônio e Equação Fundamental da Contabilidade',
        subtitulo: 'Características Qualitativas (Relevância e Representação Fidedigna), Ativo, Passivo, PL e Passivo a Descoberto',
        artigosOuFundamentos: [
          'CPC 00 (R2): Características qualitativas FUNDAMENTAIS = Relevância e Representação Fidedigna; de MELHORIA = Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade',
          'Equação Fundamental: ATIVO (Bens + Direitos) = PASSIVO EXIGÍVEL (Obrigações) + PATRIMÔNIO LÍQUIDO (PL)',
          'Situação Líquida: Positiva/Superavitária (A > P -> PL > 0); Nula (A = P -> PL = 0); Negativa/Passivo a Descoberto (A < P -> PL < 0)',
          'Ativo (CPC 00): Recurso econômico presente CONTROLADO pela entidade como resultado de eventos passados (NÃO exige propriedade jurídica!)',
        ],
        resumoDoutrinario:
          'Contabilidade Geral vale 24 itens (20% de toda a prova!) no concurso de Agente da Polícia Federal (CEBRASPE). Ponto nº 1 do CPC 00: um Ativo NÃO precisa pertencer juridicamente à empresa (ex.: arrendamento mercantil financeiro — leasing — entra no Ativo porque há CONTROLE e potencial de benefícios econômicos, prevalecendo a Essência sobre a Forma). A soma do Passivo Exigível + Patrimônio Líquido representa as ORIGENS de recursos (capital de terceiros + capital próprio), enquanto o Ativo representa as APLICAÇÕES de recursos. Quando o Passivo supera o Ativo (PL negativo), temos o famoso "Passivo a Descoberto".',
        mnemonicos: [
          {
            sigla: 'RE-RE (Fundamentais) vs. CO-VE-TE-CO (Melhoria)',
            significado: 'Relevância e Representação Fidedigna | Comparabilidade, Verificabilidade, Tempestividade, Compreensibilidade',
            aplicacao: 'CEBRASPE mistura características fundamentais com de melhoria para testar se você sabe quais são só duas.',
          },
        ],
        armadilhaBanca:
          'Dizer que para reconhecer um bem no Ativo é indispensável a propriedade jurídica formal (ERRADO — basta o CONTROLE, prevalecendo a essência econômica sobre a forma jurídica!).',
        questoesRelacionadasIds: ['carreira-pf-contab-01'],
      },
      {
        id: 'contab-fatos-partidas-dobradas',
        titulo: 'Método das Partidas Dobradas, Natureza das Contas e Fatos Contábeis',
        subtitulo: 'Débito vs. Crédito, 1ª a 4ª Fórmulas de Lançamento e Fatos Permutativos, Modificativos e Mistos',
        artigosOuFundamentos: [
          'Regra de Natureza: ATIVO e DESPESAS têm natureza DEVEDORA (aumentam a Débito); PASSIVO, PL e RECEITAS têm natureza CREDORA (aumentam a Crédito)',
          'Contas Retificadoras: Têm natureza INVERSA ao grupo (ex.: Depreciação Acumulada é retificadora do Ativo -> natureza CREDORA; Ações em Tesouraria é retificadora do PL -> natureza DEVEDORA)',
          'Fato Permutativo (Qualitativo): NÃO altera o PL (ex.: compra de veículo à vista ou a prazo)',
          'Fato Modificativo (Quantitativo): ALTERA o PL (ex.: pagamento de despesa de aluguel, recebimento de receita de serviços); Fato Misto: permuta + altera o PL (ex.: pagamento de duplicata com juros ou desconto)',
        ],
        resumoDoutrinario:
          'Esqueça o senso comum bancário de "débito = ruim": na Contabilidade, Débito significa aplicação (aumenta Ativo e Despesa) e Crédito significa origem (aumenta Passivo, PL e Receita). Em todo lançamento contábil, a soma dos débitos é SEMPRE igual à soma dos créditos (Método das Partidas Dobradas — Frei Luca Pacioli). As 4 fórmulas de lançamento são: 1ª Fórmula (1D / 1C — simples), 2ª Fórmula (1D / vários C), 3ª Fórmula (vários D / 1C) e 4ª Fórmula (vários D / vários C). Macete para Fatos Contábeis: se envolver apenas contas patrimoniais sem mexer no PL (ex.: comprar mercadoria a prazo) = Permutativo; se envolver receita ou despesa alterando o PL = Modificativo ou Misto (se houver juros/desconto/lucro na venda).',
        tabelaComparativa: {
          titulo: 'Fórmulas de Lançamento Contábil',
          colunas: ['Fórmula', 'Estrutura (D x C)', 'Mnemônico "11 - 12 - 21 - 22"'],
          linhas: [
            ['1ª Fórmula', '1 conta Debitada e 1 Creditada', '11 (Simples)'],
            ['2ª Fórmula', '1 conta Debitada e 2+ Creditadas', '12 (Composta)'],
            ['3ª Fórmula', '2+ contas Debitadas e 1 Creditada', '21 (Composta)'],
            ['4ª Fórmula', '2+ contas Debitadas e 2+ Creditadas', '22 (Complexa)'],
          ],
        },
        armadilhaBanca:
          'Classificar compra de mercadorias a prazo como fato modificativo aumentativo (ERRADO — aumenta Ativo Estoque e aumenta Passivo Fornecedores no mesmo valor, logo o PL fica inalterado = Fato PERMUTATIVO!).',
        questoesRelacionadasIds: ['carreira-pf-contab-02'],
      },
      {
        id: 'contab-bp-dre-lei6404',
        titulo: 'Balanço Patrimonial (Lei nº 6.404/76) e Demonstração do Resultado do Exercício (DRE)',
        subtitulo: 'Ordem Decrescente de Liquidez, Grupos do BP (AC, ANC, PC, PNC, PL) e Estrutura da DRE',
        artigosOuFundamentos: [
          'Lei nº 6.404/76 Art. 178: Ativo dividido em Circulante (AC) e Não Circulante (ANC: Realizável a Longo Prazo, Investimentos, Imobilizado e Intangível)',
          'Ativo disposto em ordem DECRESCENTE de grau de liquidez; Passivo em ordem DECRESCENTE de exigibilidade',
          'DRE (Regime de Competência): Receita Bruta (-) Deduções/Devoluções/Impostos s/ Vendas = Receita Líquida (-) CMV = Lucro Bruto (-) Despesas Operacionais = LAIR (-) IR/CSLL = Lucro Líquido',
          'Regime de Competência: Receitas e despesas são reconhecidas no período em que OCORREM (fato gerador), independentemente do recebimento ou pagamento em caixa',
        ],
        resumoDoutrinario:
          'O Balanço Patrimonial é uma fotografia ESTÁTICA do patrimônio em determinada data, enquanto a DRE é um filme DINÂMICO que apura o lucro ou prejuízo ao longo do exercício social pelo Regime de Competência. Atenção aos subgrupos do Ativo Não Circulante (ANC — Lei 6.404/76): RLP (Realizável a Longo Prazo), Investimentos (ex.: participações societárias permanentes e propriedades para investimento), Imobilizado (bens corpóreos de uso na atividade-fim) e Intangível (marcas, patentes, softwares). CUIDADO: o "Ativo Diferido" foi EXTINTO pela Lei nº 11.941/2009!',
        armadilhaBanca:
          'Incluir "Ativo Diferido" ou "Lucros Acumulados" com saldo positivo no Balanço Patrimonial de Sociedades Anônimas (ambos alterados/extintos pelas Leis 11.638/07 e 11.941/09) ou apurar a DRE pelo regime de caixa.',
        questoesRelacionadasIds: ['carreira-pf-contab-03'],
      },
      {
        id: 'contab-estoques-depreciacao-provisoes',
        titulo: 'Avaliação de Estoques (CMV, PEPS, MPM), Depreciação e Provisões (CPC 25)',
        subtitulo: 'Fórmula CMV = EI + C - EF, Vedação Fiscal ao UEPS, Depreciação Linear e Passivo Contingente',
        artigosOuFundamentos: [
          'CMV (Custo das Mercadorias Vendidas) = Estoque Inicial (EI) + Compras Líquidas (C) - Estoque Final (EF)',
          'Critérios de Estoque: PEPS (Primeiro que Entra, Primeiro que Sai — maior lucro em inflação), Média Ponderada Móvel (MPM); UEPS (Último que Entra, Primeiro que Sai) é VEDADO pelo CPC 16 e pelo Fisco brasileiro',
          'Depreciação Linear Anual = (Valor de Aquisição - Valor Residual) / Vida Útil (terrenos NÃO sofrem depreciação)',
          'CPC 25: Provisão (obrigação presente + saída PROVÁVEL + estimativa confiável -> CONTABILIZA no Passivo); Passivo Contingente (saída POSSÍVEL -> apenas NOTA EXPLICATIVA; REMOTA -> nada)',
        ],
        resumoDoutrinario:
          'As questões de CMV e depreciação são de conta curta: vale automatizar as fórmulas. Lembre-se que em economia inflacionária (preços crescentes): PEPS gera MENOR CMV, MAIOR Estoque Final e MAIOR Lucro Bruto; UEPS (proibido no Brasil) geraria o inverso; Média Ponderada fica sempre no meio. Na depreciação linear, JAMAIS esqueça de subtrair o Valor Residual antes de dividir pela vida útil, e lembre que terrenos (em regra) não depreciam. No CPC 25 (Provisões): somente obrigações com probabilidade PROVÁVEL (>50%) são reconhecidas no Balanço; passivos contingentes possíveis vão apenas em notas explicativas.',
        armadilhaBanca:
          'Calcular depreciação sem abater o valor residual ou afirmar que o método UEPS é aceito pelo CPC 16 e pela legislação tributária brasileira (ERRADO — UEPS é expressamente proibido no Brasil!).',
        questoesRelacionadasIds: ['carreira-pf-contab-04'],
      },
    ],
  },

  // 19. ESTATÍSTICA DESCRITIVA E INFERENCIAL (POLÍCIA FEDERAL)
  {
    id: 'estatistica-pf',
    nome: 'Estatística Descritiva, Probabilidade & Inferência (PF)',
    sigla: 'ESTAT',
    concursosAlvo: ['pf-agente'],
    descricao:
      'Medidas de Posição (Média, Mediana, Moda), Dispersão (Variância, Desvio Padrão, CV), Probabilidade Condicional/Bayes, Distribuições (Normal, Binomial, Poisson) e Testes de Hipóteses.',
    topicos: [
      {
        id: 'estat-posicao-dispersao',
        titulo: 'Estatística Descritiva: Medidas de Tendência Central e Dispersão',
        subtitulo: 'Média, Mediana (Rol), Moda, Variância Populacional vs. Amostral (n-1), Desvio Padrão e CV',
        artigosOuFundamentos: [
          'Média Aritmética (x̄): soma dos valores dividida por n — sensível a outliers (valores extremos)',
          'Mediana (Md): valor central do conjunto ORDENADO (rol); se n par, média dos dois centrais — ROBUSTA a outliers',
          'Variância Populacional (σ²) divide por N; Variância Amostral (s²) divide por (n - 1) [Correção de Bessel]',
          'Desvio Padrão = √Variância; Coeficiente de Variação (CV) = (Desvio Padrão / Média) × 100% (medida adimensional de dispersão relativa)',
        ],
        resumoDoutrinario:
          'Propriedades de ouro cobradas pelo CEBRASPE na PF: (1) Somar uma constante k a todos os dados soma k à Média/Mediana/Moda, mas NÃO ALTERA a Variância nem o Desvio Padrão! (2) Multiplicar todos os dados por uma constante k multiplica a Média e o Desvio Padrão por |k|, e multiplica a Variância por k²! (3) A Mediana equivale ao 2º Quartil (Q2) e ao 50º Percentil (P50). (4) O Coeficiente de Variação (CV) permite comparar a dispersão entre grandezas de unidades diferentes (ex.: altura em cm vs. peso em kg): quanto menor o CV, mais homogêneo é o conjunto.',
        armadilhaBanca:
          'Dizer que somar 10 pontos a todas as notas de uma turma aumenta o desvio padrão em 10 (ERRADO — translação não altera dispersão!) ou esquecer de ordenar os dados antes de achar a mediana.',
        questoesRelacionadasIds: ['carreira-pf-estat-01'],
      },
      {
        id: 'estat-probabilidade-bayes',
        titulo: 'Probabilidade, Eventos Independentes, Probabilidade Condicional e Teorema de Bayes',
        subtitulo: 'Regra da Soma P(A∪B), Produto P(A∩B), Condicional P(A|B) e Atualização Bayesiana',
        artigosOuFundamentos: [
          'União: P(A ∪ B) = P(A) + P(B) - P(A ∩ B); se mutuamente exclusivos, P(A ∩ B) = 0',
          'Probabilidade Condicional: P(A | B) = P(A ∩ B) / P(B), com P(B) > 0',
          'Eventos Independentes: P(A ∩ B) = P(A) · P(B), o que equivale a P(A | B) = P(A)',
          'Teorema de Bayes: P(A | B) = [P(B | A) · P(A)] / P(B)',
        ],
        resumoDoutrinario:
          'A pegadinha nº 1 do CEBRASPE em probabilidade é confundir "eventos mutuamente exclusivos (disjuntos)" com "eventos independentes"! Dois eventos com probabilidades positivas que são mutuamente exclusivos (P(A∩B) = 0) NUNCA são independentes, porque se um acontece o outro fica com probabilidade ZERO (logo um depende totalmente do outro!). Já o Teorema de Bayes é clássico em problemas de exames toxicológicos/periciais da PF (falso positivo vs. verdadeiro positivo): calcula a probabilidade a posteriori de o suspeito ser culpado/positivo dado que o teste deu positivo.',
        armadilhaBanca:
          'Afirmar que dois eventos mutuamente exclusivos de probabilidade não nula são independentes (ERRADO — são necessariamente DEPENDENTES!).',
        questoesRelacionadasIds: ['carreira-pf-estat-02'],
      },
      {
        id: 'estat-distribuicoes-testes',
        titulo: 'Distribuições (Binomial, Poisson, Normal) e Testes de Hipóteses (Erros Tipo I e II)',
        subtitulo: 'Esperança/Variância, Curva Normal (68-95-99,7%), P-valor e Nível de Significância (α)',
        artigosOuFundamentos: [
          'Binomial X ~ Bin(n, p): E(X) = n·p; Var(X) = n·p·(1 - p) [n ensaios independentes de Bernoulli]',
          'Poisson X ~ Pois(λ): E(X) = λ; Var(X) = λ (média IGUAL à variância — eventos raros em intervalo de tempo/espaço)',
          'Normal Padrão Z = (X - μ)/σ: simétrica em torno da média (Média = Mediana = Moda); ±1σ ≈ 68%, ±2σ ≈ 95%, ±3σ ≈ 99,7%',
          'Testes de Hipóteses: Erro Tipo I (α — significância) = Rejeitar H0 quando H0 é VERDADEIRA; Erro Tipo II (β) = Não rejeitar H0 quando H0 é FALSA; Poder do Teste = 1 - β',
        ],
        resumoDoutrinario:
          'Na Distribuição Normal (curva em sino de Gauss), a área total sob a curva vale 1 (100%) e Média = Mediana = Moda. Na Distribuição de Poisson (muito usada para modelar chegadas de ocorrências por hora), a Esperança e a Variância são numericamente IGUAIS a λ! Em Testes de Hipóteses, memorize a regra do P-valor: se p-valor < α (nível de significância), REJEITA-SE H0 (a hipótese nula). Para lembrar Erro Tipo I: "Condenar um inocente" (H0 = inocente verdadeira, mas foi rejeitada!).',
        armadilhaBanca:
          'Inverter Erro Tipo I (rejeitar H0 verdadeira = α) com Erro Tipo II (aceitar H0 falsa = β) ou dizer que p-valor < α leva à aceitação de H0 (ERRADO — p-valor baixo leva à REJEIÇÃO de H0!).',
        questoesRelacionadasIds: ['carreira-pf-estat-03'],
      },
    ],
  },

  // 20. TI AVANÇADA POLÍCIA FEDERAL (BLOCO II — 36 ITENS)
  {
    id: 'ti-avancada-pf',
    nome: 'TI Avançada PF: Banco de Dados, SQL, Redes, Python & Big Data',
    sigla: 'TI-PF',
    concursosAlvo: ['pf-agente'],
    descricao:
      'Bloco II de Agente da Polícia Federal (36 itens): Modelagem Relacional, Normalização, SQL, NoSQL, Redes TCP/IP/OSI, IPv4/CIDR, Python/R, Ciência de Dados e Segurança Avançada.',
    topicos: [
      {
        id: 'ti-pf-bd-sql-acid',
        titulo: 'Banco de Dados Relacional, Normalização (1FN/2FN/3FN), SQL e Propriedades ACID',
        subtitulo: 'Chaves Primária/Estrangeira, Integridade Referencial, JOINs, GROUP BY/HAVING e Transações',
        artigosOuFundamentos: [
          'ACID em SGBDs Relacionais: Atomicidade (tudo ou nada), Consistência, Isolamento e Durabilidade',
          'Normalização: 1FN (valores atômicos, sem atributos multivalorados); 2FN (1FN + sem dependência parcial da chave composta); 3FN (2FN + sem dependência transitiva)',
          'SQL: DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK)',
          'WHERE filtra linhas ANTES do agrupamento (não aceita SUM/COUNT); HAVING filtra grupos DEPOIS do GROUP BY',
        ],
        resumoDoutrinario:
          'Banco de Dados é o pilar central do Bloco II da Polícia Federal! Entenda com clareza: Chave Primária (PK) identifica unicamente cada tupla e NÃO pode ser nula (Integridade de Entidade); Chave Estrangeira (FK) referencia uma PK de outra tabela (ou dela mesma) e PODE ser nula (salvo restrição NOT NULL), garantindo Integridade Referencial. Em SQL, o `INNER JOIN` retorna apenas correspondências nas duas tabelas, enquanto `LEFT JOIN` preserva todas as linhas da tabela da esquerda preenchendo com `NULL` onde não houver par. Para Data Warehouse (OLAP — análise histórica): dados são orientados a assunto, integrados, variantes no tempo e NÃO VOLÁTEIS (não sofrem DELETE/UPDATE operacionais como OLTP).',
        mnemonicos: [
          {
            sigla: 'A-C-I-D',
            significado: 'Atomicidade, Consistência, Isolamento, Durabilidade',
            aplicacao: 'As 4 propriedades garantidas nas transações de bancos relacionais (OLTP).',
          },
        ],
        armadilhaBanca:
          'Afirmar que WHERE pode filtrar funções de agregação como COUNT(*) ou SUM() (ERRADO — funções agregadas são filtradas no HAVING!), ou dizer que Data Warehouse (OLAP) é volátil e atualizado por transações diárias individuais.',
        questoesRelacionadasIds: ['carreira-pf-ti-bd-01'],
      },
      {
        id: 'ti-pf-redes-osi-tcpip-cidr',
        titulo: 'Redes de Computadores: Modelo OSI, Arquitetura TCP/IP, Portas e Sub-redes IPv4/CIDR',
        subtitulo: '7 Camadas OSI vs. 4 TCP/IP, TCP vs. UDP, Cálculo de Hosts 2^(32-n)-2, DNS, HTTPS e VPN',
        artigosOuFundamentos: [
          'Modelo OSI (7 camadas): Física, Enlace (Switch/MAC), Rede (Roteador/IP), Transporte (TCP/UDP), Sessão, Apresentação, Aplicação',
          'TCP (orientado à conexão, confiável, controle de fluxo/congestionamento, handshake 3 vias) vs. UDP (sem conexão, rápido, streaming/DNS/VoIP)',
          'Portas clássicas: FTP (20/21), SSH (22), Telnet (23), SMTP (25/587), DNS (53), HTTP (80), POP3 (110), IMAP (143), HTTPS (443)',
          'Sub-rede IPv4 /n: Total de IPs = 2^(32 - n); Hosts válidos = 2^(32 - n) - 2 (desconta endereço de Rede e Broadcast)',
        ],
        resumoDoutrinario:
          'Em provas da Polícia Federal (CEBRASPE), Redes de Computadores mistura protocolos e cálculo de sub-rede CIDR. Exemplo clássico: uma rede `192.168.10.0/26` possui `32 - 26 = 6` bits de host -> `2^6 = 64` endereços totais e `64 - 2 = 62` hosts válidos (o 1º é rede e o último é broadcast). Lembre-se da hierarquia de equipamentos: Hub (Camada 1 Física — 1 domínio de colisão e 1 de broadcast), Switch (Camada 2 Enlace — separa domínios de colisão por porta, mas mantém domínio de broadcast, salvo VLAN) e Roteador (Camada 3 Rede — separa domínios de broadcast e faz roteamento IP).',
        armadilhaBanca:
          'Esquecer de subtrair 2 (endereço de rede e broadcast) ao calcular o número de hosts utilizáveis em uma sub-rede IPv4, ou dizer que UDP garante entrega ordenada dos pacotes.',
        questoesRelacionadasIds: ['carreira-pf-ti-redes-01'],
      },
      {
        id: 'ti-pf-python-dados',
        titulo: 'Programação Python & R para Ciência de Dados (PF Agente)',
        subtitulo: 'Listas (mutáveis) vs. Tuplas (imutáveis), Dicionários, Slicing [inicio:fim:passo] e Aprendizado de Máquina',
        artigosOuFundamentos: [
          'Python: Índices começam em 0; slicing lista[a:b] inclui o índice "a" e EXCLUI o índice "b" (intervalo semiaberto [a, b))',
          'Estruturas Python: list [1,2] (ordenada, mutável), tuple (1,2) (ordenada, IMUTÁVEL), dict {"k": v} (chave-valor), set {1,2} (sem duplicatas)',
          'Aprendizado Supervisionado (dados rotulados: Classificação e Regressão) vs. Não Supervisionado (dados sem rótulo: Agrupamento/Clustering e Associação)',
          'Big Data (5 Vs): Volume, Velocidade, Variedade, Veracidade e Valor',
        ],
        resumoDoutrinario:
          'O CEBRASPE cobra leitura e execução mental de pequenos trechos de código Python na prova da PF! Regras essenciais: (1) `lista[1:4]` pega os índices `1, 2, 3` (NUNCA o índice 4!); (2) Índice negativo `lista[-1]` retorna o ÚLTIMO elemento; (3) `set([1, 2, 2, 3])` elimina duplicatas ficando com tamanho 3; (4) `range(1, 5)` gera `1, 2, 3, 4`. Em Ciência de Dados / Machine Learning: Classificação (prever categoria, ex.: fraude/não-fraude) e Regressão (prever número contínuo) são Supervisionados; Clustering (ex.: K-Means — agrupar suspeitos sem rótulo prévio) é Não Supervisionado.',
        armadilhaBanca:
          'Incluir o índice final no slicing Python (`lista[1:3]` tem 2 elementos, índices 1 e 2, e NÃO 3!) ou classificar K-Means/Clustering como aprendizado supervisionado.',
        questoesRelacionadasIds: ['carreira-pf-ti-python-01'],
      },
      {
        id: 'ti-pf-criptografia-pki',
        titulo: 'Segurança Avançada: Criptografia Simétrica, Assimétrica, Hash e Assinatura Digital (ICP-Brasil)',
        subtitulo: 'AES vs. RSA, SHA-256, Chave Privada (Assina) vs. Chave Pública (Verifica/Cifra) e Forense Digital',
        artigosOuFundamentos: [
          'Criptografia Simétrica (AES, 3DES): mesma chave cifra e decifra — muito rápida, garante CONFIDENCIALIDADE',
          'Criptografia Assimétrica (RSA, ECC): par de chaves (Pública e Privada); o que uma cifra só a outra decifra',
          'Função Hash (SHA-256, SHA-3): mão única (irreversível), tamanho fixo — garante INTEGRIDADE (base da cadeia de custódia digital forense!)',
          'Assinatura Digital: gera-se o HASH do documento e cifra-se com a CHAVE PRIVADA do remetente -> garante Autenticidade, Integridade e Não Repúdio (NÃO garante confidencialidade por si só!)',
        ],
        resumoDoutrinario:
          'Para garantir CONFIDENCIALIDADE com chave assimétrica, o remetente cifra a mensagem com a CHAVE PÚBLICA do destinatário (pois só o destinatário possui sua própria chave privada para ler). Já na ASSINATURA DIGITAL, o remetente cifra o resumo criptográfico (hash) com a SUA PRÓPRIA CHAVE PRIVADA — qualquer pessoa valida com a chave pública do remetente, provando Autenticidade, Integridade e Irretratabilidade (Não Repúdio), mas NÃO sigilo! Na perícia digital policial, calcula-se o hash SHA-256 da imagem forense do disco/celular para comprovar que a evidência digital não foi alterada na cadeia de custódia.',
        tabelaComparativa: {
          titulo: 'Qual Chave Usar? (Tabela Definitiva CEBRASPE)',
          colunas: ['Objetivo', 'Chave usada pelo Remetente', 'Chave usada pelo Destinatário'],
          linhas: [
            ['Confidencialidade (Sigilo)', 'Chave PÚBLICA do Destinatário', 'Chave PRIVADA do Destinatário'],
            ['Assinatura Digital (Autenticidade + Não Repúdio)', 'Chave PRIVADA do Remetente (sobre o Hash)', 'Chave PÚBLICA do Remetente'],
            ['Integridade Forense (Cadeia de Custódia)', 'Função Hash (SHA-256)', 'Recalcular e comparar o Hash'],
          ],
        },
        armadilhaBanca:
          'Afirmar que a assinatura digital garante confidencialidade do documento (ERRADO — garante Autenticidade, Integridade e Não Repúdio; para confidencialidade é preciso cifrar o conteúdo!) ou dizer que função hash pode ser revertida para recuperar o texto original.',
        questoesRelacionadasIds: ['carreira-pf-ti-cripto-01'],
      },
    ],
  },
];
