import type { Concurso } from '../types';
import { montarConcurso } from './carreirasMilitares';
import type { EditalReferencia } from './editaisReferencia';

/**
 * Polícias Civis do Maranhão e do Tocantins (editais de 2026), Polícia Federal (2025) e Polícia Rodoviária Federal (2021).
 * Matérias, números e regras conferidos em cada edital.
 * O quadro segue o formato de editaisReferencia.ts; "bloco=id" mantém o ID antigo do tópico e o progresso do aluno.
 */

/** Edital de cada carreira. O teste físico (tafEditais.ts) usa o mesmo documento. */
export const REFERENCIAS_POLICIAIS: Record<string, EditalReferencia> = {
  'pcto-investigador': {
    banca: 'CEBRASPE / CESPE', bancaId: 'cebraspe', ano: '2026',
    edital: 'Edital nº 1 da PC-TO, de 17/12/2026 (Oficial Investigador de Polícia Civil)',
    fonteUrl: 'https://cdn.cebraspe.org.br/concursos/PC_TO_26_OFICIAL/arquivos/9AA639E159051A4D037572AAB72400EC68C7C5BBDA6A371FFE7E92A2FFC723B6.pdf',
    formato: 'ME5', pontos: 80, minimo: 40,
    regraMinima: 'Mínimo de 40 pontos na objetiva e de 10 pontos na redação.',
    discursiva: 'Redação de até 15 linhas, 20 pontos. A nota é NC − (4 × NE ÷ TL): conteúdo menos 4 vezes os erros de português divididos pelas linhas escritas',
    duracao: '4h30 para a objetiva e a redação',
    escolaridade: 'Nível superior em qualquer área e CNH categoria B na posse',
    vagas: '323',
    quadro: [
      'informatica|Informática|17|1|inf-win=pcto-info-so-redes inf-365 inf-ms=pcto-info-office-dados inf-plan inf-net inf-iagen inf-seg=pcto-info-seguranca-lgpd ti-cripto dig-ip dig-anon dig-fraude dig-evid=pcto-info-forense-evidencia dig-movel dig-osint dig-dados dig-cripto dig-leis dig-ciber',
      'portugues|Língua Portuguesa|10|1|port-interp=pcto-port-interpretacao-reescrita port-tipos port-ortog port-morf port-sint port-pont port-gram=pcto-port-gramatica-crase port-conc port-reg port-sem port-redof',
      'rlm|Matemática e Raciocínio Lógico|10|1|rlm-logica=pcto-rlm-logica rlm-neg rlm-arg rlm-conj rlm-mat=pcto-rlm-matematica rlm-comb mat-basica mat-eq mat-func mat-geo rlm-assoc',
      'dir-penal|Noções de Direito Penal|5|1|penal-lei=pcto-penal-teoria penal-erro penal-vida=pcto-penal-especial penal-patr penal-sex penal-adm leg-hediondos leg-tortura leg-abuso leg-eca leg-orcrim ctb leg-penha=pcto-leis-extravagantes leg-drogas leg-henry leg-amb leg-armas leg-juv',
      'dir-processual-penal|Noções de Direito Processual Penal|5|1|cpp-princ cpp-ip=pcto-cpp-ip-provas cpp-invest cpp-prova cpp-226 cpp-custodia cpp-prisao=pcto-cpp-prisoes leg-jecrim',
      'dir-administrativo|Noções de Direito Administrativo|5|1|adm-atos=pcto-adm-principios-atos-poderes adm-org adm-pod adm-lic=pcto-adm-lia-licitacoes-estatuto adm-improb adm-ag adm-resp adm-proc',
      'dir-constitucional|Noções de Direito Constitucional|5|1|const-princ const-teoria const-5=pcto-const-art5-garantias const-nac const-org=pcto-const-144-estado const-adm const-pod const-144',
      'direitos-humanos|Direitos Humanos|5|1|dh-teoria dh-trat=pcto-dh-tratados dh-pactos leg-idoso leg-igual dh-forca=pcto-dh-seguranca dh-pndh',
      'contabilidade-pf|Contabilidade|5|1|cont-eq=pcto-contab-equacao cont-fatos cont-plano cont-escr cont-est cont-merc cont-bp=pcto-contab-demonstracoes cont-nbc',
      'estatistica-pf|Estatística|5|1|estat=pcto-est-descritiva est-box est-pcond=pcto-est-prob-inferencia est-plano',
      'geohistoria-tocantins|História e Geografia do Tocantins|4|1|to-hist=pcto-to-historia-emancipacao to-pol to-geo=pcto-to-geo-economia to-eco to-cult=pcto-to-sociedade-cultura to-simb',
      'legislacao-pcto|Legislação Especial|4|1|pcto-estat=pcto-estatuto-3461-4653 pcto-dir pcto-disc pcto-pad pj-lonpc pj-ofic',
    ],
  },
  'pf-agente': {
    banca: 'CEBRASPE / CESPE', bancaId: 'cebraspe', ano: '2025',
    edital: 'Edital nº 1 da Polícia Federal, de 2025 (Agente de Polícia Federal)',
    fonteUrl: 'https://www.gov.br/pf/pt-br/acesso-a-informacao/servidores/concursos/edital/carreira-policial-2025/editais/edital-no-1_2025-dgp-pf.pdf',
    formato: 'CE', pontos: 120, minimo: 48,
    regraMinima: 'Mínimo de 48 pontos no total, 6 no bloco I, 3 no bloco II e 2 no bloco III. Na discursiva, o mínimo é 10 de 20.',
    discursiva: 'Texto dissertativo de até 30 linhas, 20 pontos',
    duracao: '4h30 para a objetiva e a discursiva',
    escolaridade: 'Nível superior em qualquer área e CNH categoria B',
    vagas: '630 para agente no edital de 2025',
    divisaoEstimada: 'pela contagem dos itens da prova de 2025. O edital fixa só o total de cada bloco: 60, 36 e 24',
    quadro: [
      'ti-avancada-pf|Bloco II · Informática|36|1|ti-bd=ti-bd-sql-normalizacao ti-model ti-sql ti-redes=ti-redes-python-ml ti-trans ti-py=ti-python-bigdata-cripto ti-big ti-dados ti-tgs ti-bio ti-cripto=ti-seguranca-owasp-scrum inf-seg inf-net inf-win inf-linux inf-365 inf-off inf-iagen ti-forense=pf-ti-governanca-forense',
      'contabilidade-pf|Bloco III · Contabilidade Geral|24|1|cont-eq=contab-equacao-fatos cont-fatos cont-plano cont-escr cont-bp=contab-bp-dre-estoques cont-est cont-merc cont-imob=contab-imobilizado-dfc-analise cont-nbc',
      'portugues|Bloco I · Língua Portuguesa|10|1|port-interp=interpretacao-coesao port-tipos port-ortog port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof=pf-dir-redacao-oficial red-manual',
      'legislacao-especial|Bloco I · Legislação Especial|10|1|leg-drogas=pf-bloco1-integrado leg-armas leg-tortura leg-eca leg-amb leg-segpriv leg-quim leg-migra leg-ident dig-leis=pf-penal-lavagem-orcrim',
      'estatistica-pf|Bloco I · Estatística|8|1|estat=estat-descritiva-prob est-box est-prob=estat-bayes-distribuicoes-testes est-pcond est-var est-cont est-tcl est-teste est-np est-amos=estat-inferencia-regressao est-estim est-anova',
      'rlm|Bloco I · Raciocínio Lógico|8|1|rlm-logica=proposicoes-tabelas rlm-neg rlm-arg=pf-rlm-proposicional rlm-conj rlm-comb=pf-rlm-combinatoria-prob rlm-mat mat-matriz mat-geo',
      'dir-administrativo|Bloco I · Direito Administrativo|6|1|adm-atos adm-org adm-pod adm-ag adm-8112=pf-dir-adm-8112-14230 adm-lic adm-resp',
      'constitucional|Bloco I · Direito Constitucional|6|1|const-5 const-nac const-pod=const-organizacao-poderes const-144 const-pf=pf-dir-const-144-109 const-ordsoc',
      'dir-penal|Bloco I · Direito Penal e Processual Penal|6|1|penal-lei penal-geral penal-erro penal-ilic penal-vida penal-patr penal-fe penal-adm cpp-ip=pf-cpp-ip-provas-abuso cpp-prova cpp-226 cpp-prisao',
      'direitos-humanos|Bloco I · Direitos Humanos|6|1|dh-teoria dh-trat dh-onu dh-refugio dh-forca leg-igual',
    ],
  },
  'prf-policial': {
    banca: 'CEBRASPE / CESPE', bancaId: 'cebraspe', ano: '2021',
    edital: 'Edital nº 1 da PRF, de 18/1/2021 (Policial Rodoviário Federal)',
    fonteUrl: 'https://cdn.cebraspe.org.br/concursos/PRF_21/arquivos/ED_1_PRF_2021_ABERTURA.PDF',
    formato: 'CE', pontos: 120, minimo: 50,
    regraMinima: 'Mínimo de 50 pontos no total, 15 no bloco I, 10 no bloco II e 10 no bloco III. Na discursiva, o mínimo é 10 de 20.',
    discursiva: 'Texto dissertativo de até 30 linhas, 20 pontos',
    duracao: '4h30 para a objetiva e a discursiva',
    escolaridade: 'Nível superior em qualquer área e CNH categoria B',
    vagas: '1.500 no edital de 2021',
    divisaoEstimada: 'pela contagem dos itens da prova de 2021. O edital fixa só o total de cada bloco: 55, 30 e 35',
    quadro: [
      'ctb-especifica|Bloco II · Legislação de Trânsito|30|1|ctb-snt=prf-ctb-normas ctb-normas ctb-pen ctb-hab ctb-reg ctb-susp ctb-proc ctb-autu ctb-sin ctb-sinalres ctb-mbft ctb-equip ctb-carga ctb-radar ctb-996 ctb-alcool=prf-ctb-crimes ctb',
      'portugues|Bloco I · Língua Portuguesa|18|1|port-interp=prf-port port-tipos port-ortog port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof=prf-redacao-oficial-lingua red-manual',
      'lingua-estrangeira|Bloco I · Inglês ou Espanhol|8|1|ing-read ing-gram esp',
      'informatica|Bloco I · Informática|7|1|inf-net inf-so inf-seg inf-ia inf-iagen ti-big',
      'fisica-militar|Bloco I · Física|6|1|fis-freio=prf-fis fis-newton fis-colisao fis-cin fis-mec',
      'rlm|Bloco I · Raciocínio Lógico e Matemática|6|1|rlm-mat=prf-rlm-inf mat-eq mat-func rlm-comb rlm-conj estat mat-geo rlm-logica rlm-arg',
      'etica-prf|Bloco I · Ética e Cidadania|5|1|etica etica-1171 etica-gov adm-lai adm-integr',
      'geopolitica-prf|Bloco I · Geopolítica|5|1|geopol-front geopol-rodov geo-br geo-pop geo-ind',
      'constitucional|Bloco III · Direito Constitucional|7|1|const-teoria const-princ const-5 const-nac const-org const-pod const-144=prf-dir-const const-ordsoc',
      'dir-administrativo|Bloco III · Direito Administrativo|5|1|adm-atos adm-org adm-pod adm-ag adm-8112 adm-lic adm-resp',
      'dir-penal|Bloco III · Direito Penal e Processual Penal|10|1|penal-geral=prf-dir-penal penal-erro penal-ilic penal-ext penal-vida penal-patr penal-sex penal-incol penal-fe penal-adm cpp-acao cpp-ip cpp-prova cpp-prisao cpp-invest',
      'legislacao-especial|Bloco III · Legislação Especial e Carreira|10|1|prf-carreira leg-drogas leg-armas leg-abuso leg-tortura leg-hediondos leg-orcrim leg-eca leg-amb leg-jecrim susp',
      'direitos-humanos|Bloco III · Direitos Humanos|3|1|dh-teoria dh-trat dh-pactos dh-forca',
    ],
  },
  'pcma-investigador': {
    banca: 'CEBRASPE / CESPE', bancaId: 'cebraspe', ano: '2026',
    edital: 'Edital nº 1 da PC-MA, de 2026 (Oficial Investigador de Polícia)',
    fonteUrl: 'https://cdn.cebraspe.org.br/concursos/PC_MA_26_INVESTIGADOR/arquivos/9EE70E72CE79EB274C5319BEEB5B9B7D8519FF48DA21986A0830B5DB02C4F8B0.pdf',
    formato: 'ME5', pontos: 100, minimo: 50,
    regraMinima: 'Mínimo de 50 pontos na objetiva e de 10 pontos na redação.',
    discursiva: 'Redação de até 30 linhas sobre tema da atualidade ligado ao cargo, 20 pontos',
    duracao: '5 horas para a objetiva e 1h30 para a redação, no turno da tarde',
    escolaridade: 'Nível superior em qualquer área e CNH categoria B',
    vagas: '357 imediatas e 714 de cadastro de reserva, num total de 1.071',
    quadro: [
      'portugues|Língua Portuguesa|10|1|port-interp=interpretacao-coesao port-tipos port-ortog port-morf port-sint=sintaxe-concordancia port-pont=pontuacao port-gram=crase port-conc port-reg=regencia-pronomes port-sem port-redof',
      'informatica|Informática|12|1|inf-so=windows-office inf-off inf-plan inf-net inf-ia ti-redes inf-seg=seguranca-redes ti-cripto dig-evid adm-lai dig-dados dig-cripto',
      'rlm|Raciocínio Lógico|6|1|rlm-logica=proposicoes-tabelas rlm-neg rlm-arg=rlm-conjuntos-quantificadores rlm-conj rlm-comb=rlm-matematica-combinatoria rlm-assoc mat-geo',
      'contabilidade-pf|Contabilidade|6|1|cont-eq cont-fatos cont-plano cont-escr cont-est cont-merc cont-bp cont-nbc',
      'estatistica-pf|Estatística|4|1|estat est-box est-prob est-var est-cont est-teste est-tcl est-estim est-anova est-amos',
      'administracao|Administração e Orçamento Público|4|1|admg admg-pes org-eq fin-orc fin-4320 fin-sis',
      'geohistoria-ma|História e Geografia do Maranhão|3|1|ma-hist-col ma-hist-prov ma-hist-adesao ma-hist-rep ma-geo-fis ma-geo-eco ma-cult',
      'dir-penal|Direito Penal|10|1|penal-lei=penal-aplicacao-concurso penal-geral=teoria-crime penal-ilic penal-erro penal-conc penal-vida=crimes-patrimonio-vida penal-honra penal-patr penal-sex penal-incol penal-fe penal-adm=crimes-adm-publica',
      'dir-processual-penal|Direito Processual Penal|8|1|cpp-princ cpp-ip=inquerito-policial cpp-prova=provas-cadeia-custodia cpp-226 cpp-custodia cpp-prisao=prisao-flagrante-cautelares',
      'dir-administrativo|Direito Administrativo|8|1|adm-atos=adm-principios-atos adm-org=adm-organizacao-resp adm-pod adm-resp adm-lic=adm-improbidade-licitacoes adm-improb adm-proc adm-8112 adm-4878 pcma-estat=estatuto-pcma-ma-edital pcma-disc ma-6107 pj-lonpc pj-ofic',
      'dir-constitucional|Direito Constitucional|8|1|const-teoria const-princ const-5=direitos-individuais const-nac const-org const-adm=const-nacionalidade-adm const-pod const-144=seguranca-publica const-ordsoc',
      'legislacao-especial|Legislação Especial|8|1|leg-drogas=drogas-armas-abuso leg-abuso=abuso-autoridade-edital leg-tortura leg-eca leg-armas=maria-penha-desarmamento-edital leg-amb leg-penha cpp-invest leg-lavagem leg-hediondos leg-jecrim leg-idoso ctb leg-eleit leg-orcrim leg-15358 leg-intercep',
      'direitos-humanos|Direitos Humanos|5|1|dh-teoria dh-trat=dh-tratados-dudh-edital dh-pactos leg-igual dh-forca=dh-uso-forca-grupos-edital',
      'medicina-legal|Medicina Legal|5|1|ml-doc ml-ident ml-trauma ml-asfixia ml-morte ml-sexo ml-psiq',
      'criminologia|Criminologia|3|1|crimin=pcma-susp-crim crimin-prev',
    ],
  },
};

const PCTO = montarConcurso('pcto-investigador', {
  nome: 'Polícia Civil do Estado do Tocantins (PC-TO)',
  sigla: 'PC-TO',
  orgao: 'Polícia Civil do Estado do Tocantins, Secretaria da Segurança Pública',
  cargo: 'Oficial Investigador de Polícia Civil',
  linkPaginaOficial: 'https://www.cebraspe.org.br/concursos/pc_to_26_oficial',
  uf: 'TO', regiao: 'Norte', categoria: 'OUTRAS', subcategoria: 'Polícia Civil', destaque: true,
  remuneracao: 'R$ 7.917,97 iniciais, 40 horas semanais',
  situacao: {
    rotulo: 'Inscrições de 11/1 a 1º/2/2027',
    texto: 'As provas objetiva e discursiva estão marcadas para 25/4/2027, em Palmas, Araguaína e Gurupi. Confira o cronograma no edital antes de se inscrever.',
    fonteNome: 'Edital nº 1 da PC-TO, de 17/12/2026',
    fonteUrl: 'https://cdn.cebraspe.org.br/concursos/PC_TO_26_OFICIAL/arquivos/9AA639E159051A4D037572AAB72400EC68C7C5BBDA6A371FFE7E92A2FFC723B6.pdf',
  },
}, REFERENCIAS_POLICIAIS['pcto-investigador'], 'pcto');

const PCMA = montarConcurso('pcma-investigador', {
  nome: 'Polícia Civil do Estado do Maranhão (PC-MA)',
  sigla: 'PCMA',
  orgao: 'Polícia Civil do Maranhão',
  cargo: 'Oficial Investigador de Polícia',
  linkPaginaOficial: 'https://www.cebraspe.org.br/concursos/pc_ma_26_investigador',
  uf: 'MA', regiao: 'Nordeste', categoria: 'OUTRAS', subcategoria: 'Polícia Civil', destaque: true,
  remuneracao: 'R$ 6.514,30 de subsídio, 40 horas semanais',
  situacao: {
    rotulo: 'Provas aplicadas em 6/12/2026',
    texto: 'A trilha segue o edital de 2026 e serve para a próxima seleção. O gabarito das questões reais desta prova ainda é o preliminar.',
    fonteNome: 'Página do concurso no Cebraspe',
    fonteUrl: 'https://www.cebraspe.org.br/concursos/pc_ma_26_investigador',
  },
}, REFERENCIAS_POLICIAIS['pcma-investigador'], 'pcma');

const PF = montarConcurso('pf-agente', {
  nome: 'Polícia Federal (PF)',
  sigla: 'PF',
  orgao: 'Polícia Federal, Ministério da Justiça e Segurança Pública',
  cargo: 'Agente de Polícia Federal',
  linkPaginaOficial: 'https://www.gov.br/pf/pt-br/acesso-a-informacao/servidores/concursos',
  uf: 'BR', regiao: 'Nacional', categoria: 'PF_PRF', subcategoria: 'Polícia Federal', destaque: true,
  remuneracao: 'R$ 14.164,81 no edital de 2025',
  situacao: {
    rotulo: 'Sem edital novo publicado',
    texto: 'O último concurso é o de 2025. A trilha segue o edital dele, e o próximo pode mudar matérias e pesos. O app troca a trilha quando sair o edital novo.',
    fonteNome: 'Edital nº 1 da Polícia Federal, de 2025',
    fonteUrl: REFERENCIAS_POLICIAIS['pf-agente'].fonteUrl,
  },
}, REFERENCIAS_POLICIAIS['pf-agente'], 'pf');

const PRF = montarConcurso('prf-policial', {
  nome: 'Polícia Rodoviária Federal (PRF)',
  sigla: 'PRF',
  orgao: 'Polícia Rodoviária Federal, Ministério da Justiça e Segurança Pública',
  cargo: 'Policial Rodoviário Federal',
  linkPaginaOficial: 'https://www.gov.br/prf',
  uf: 'BR', regiao: 'Nacional', categoria: 'PF_PRF', subcategoria: 'Polícia Rodoviária Federal', destaque: true,
  situacao: {
    rotulo: 'Sem edital novo publicado',
    texto: 'O último concurso é o de 2021. A trilha segue o edital dele, mas as aulas usam as leis e resoluções em vigor. Parte das resoluções listadas em 2021 já foi substituída.',
    fonteNome: 'Edital nº 1 da PRF, de 2021',
    fonteUrl: REFERENCIAS_POLICIAIS['prf-policial'].fonteUrl,
  },
}, REFERENCIAS_POLICIAIS['prf-policial'], 'prf');

export const EDITAIS_POLICIAIS_DATA: Concurso[] = [PCMA, PCTO, PF, PRF];
