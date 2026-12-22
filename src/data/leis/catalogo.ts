/**
 * Leis com texto integral, tirado da legislação consolidada da Câmara dos Deputados ou
 * do Planalto por `npm run gerar:leis`; aqui ficam só os nomes e o endereço.
 */
export interface LeiCatalogo {
  id: string;
  sigla: string;
  nome: string;
  norma: string;
  /** Caminho em https://www2.camara.leg.br/legin/fed/ ou endereço completo no Planalto. */
  fonte: string;
}

const PLANALTO = 'https://www.planalto.gov.br/ccivil_03/';

export const CATALOGO_LEIS: LeiCatalogo[] = [
  { id: 'cf', sigla: 'CF', nome: 'Constituição Federal', norma: 'CF/1988', fonte: 'consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html' },
  { id: 'cp', sigla: 'CP', nome: 'Código Penal', norma: 'Decreto-Lei nº 2.848/1940', fonte: 'declei/1940-1949/decreto-lei-2848-7-dezembro-1940-412868-normaatualizada-pe.html' },
  { id: 'cpp', sigla: 'CPP', nome: 'Código de Processo Penal', norma: 'Decreto-Lei nº 3.689/1941', fonte: 'declei/1940-1949/decreto-lei-3689-3-outubro-1941-322206-normaatualizada-pe.html' },
  { id: 'lep', sigla: 'LEP', nome: 'Lei de Execução Penal', norma: 'Lei nº 7.210/1984', fonte: 'lei/1980-1987/lei-7210-11-julho-1984-356938-normaatualizada-pl.html' },
  { id: 'ctb', sigla: 'CTB', nome: 'Código de Trânsito Brasileiro', norma: 'Lei nº 9.503/1997', fonte: 'lei/1997/lei-9503-23-setembro-1997-372348-normaatualizada-pl.html' },
  { id: 'drogas', sigla: 'Drogas', nome: 'Lei de Drogas', norma: 'Lei nº 11.343/2006', fonte: 'lei/2006/lei-11343-23-agosto-2006-545399-normaatualizada-pl.html' },
  { id: 'desarmamento', sigla: 'Armas', nome: 'Estatuto do Desarmamento', norma: 'Lei nº 10.826/2003', fonte: 'lei/2003/lei-10826-22-dezembro-2003-490580-normaatualizada-pl.html' },
  { id: 'maria-da-penha', sigla: 'LMP', nome: 'Lei Maria da Penha', norma: 'Lei nº 11.340/2006', fonte: 'lei/2006/lei-11340-7-agosto-2006-545133-normaatualizada-pl.html' },
  { id: 'hediondos', sigla: 'Hediondos', nome: 'Lei dos Crimes Hediondos', norma: 'Lei nº 8.072/1990', fonte: 'lei/1990/lei-8072-25-julho-1990-372192-normaatualizada-pl.html' },
  { id: 'abuso-autoridade', sigla: 'Abuso', nome: 'Lei de Abuso de Autoridade', norma: 'Lei nº 13.869/2019', fonte: 'lei/2019/lei-13869-5-setembro-2019-789094-normaatualizada-pl.html' },
  { id: 'tortura', sigla: 'Tortura', nome: 'Lei de Tortura', norma: 'Lei nº 9.455/1997', fonte: 'lei/1997/lei-9455-7-abril-1997-349431-normaatualizada-pl.html' },
  { id: 'organizacao-criminosa', sigla: 'ORCRIM', nome: 'Lei das Organizações Criminosas', norma: 'Lei nº 12.850/2013', fonte: 'lei/2013/lei-12850-2-agosto-2013-776714-normaatualizada-pl.html' },
  { id: 'crime-organizado-2026', sigla: 'Antifacção', nome: 'Lei do Crime Organizado Ultraviolento', norma: 'Lei nº 15.358/2026', fonte: 'lei/2026/lei-15358-24-marco-2026-798846-publicacaooriginal-178585-pl.html' },
  { id: 'lavagem', sigla: 'Lavagem', nome: 'Lei de Lavagem de Dinheiro', norma: 'Lei nº 9.613/1998', fonte: 'lei/1998/lei-9613-3-marco-1998-372359-normaatualizada-pl.html' },
  { id: 'interceptacao', sigla: 'Interceptação', nome: 'Lei de Interceptação Telefônica', norma: 'Lei nº 9.296/1996', fonte: 'lei/1996/lei-9296-24-julho-1996-349049-normaatualizada-pl.html' },
  { id: 'racismo', sigla: 'Racismo', nome: 'Lei dos Crimes de Racismo', norma: 'Lei nº 7.716/1989', fonte: 'lei/1989/lei-7716-5-janeiro-1989-356354-normaatualizada-pl.html' },
  { id: 'eca', sigla: 'ECA', nome: 'Estatuto da Criança e do Adolescente', norma: 'Lei nº 8.069/1990', fonte: 'lei/1990/lei-8069-13-julho-1990-372211-normaatualizada-pl.html' },
  { id: 'juizados', sigla: 'JECRIM', nome: 'Lei dos Juizados Especiais', norma: 'Lei nº 9.099/1995', fonte: 'lei/1995/lei-9099-26-setembro-1995-348608-normaatualizada-pl.html' },
  { id: 'prisao-temporaria', sigla: 'Temporária', nome: 'Lei da Prisão Temporária', norma: 'Lei nº 7.960/1989', fonte: 'lei/1989/lei-7960-21-dezembro-1989-365581-normaatualizada-pl.html' },
  { id: 'identificacao-criminal', sigla: 'Identificação', nome: 'Lei de Identificação Criminal', norma: 'Lei nº 12.037/2009', fonte: 'lei/2009/lei-12037-1-outubro-2009-591435-normaatualizada-pl.html' },
  { id: 'investigacao-delegado', sigla: 'Investigação', nome: 'Lei da Investigação Criminal', norma: 'Lei nº 12.830/2013', fonte: 'lei/2013/lei-12830-20-junho-2013-776286-publicacaooriginal-140173-pl.html' },
  { id: 'pessoa-idosa', sigla: 'Idoso', nome: 'Estatuto da Pessoa Idosa', norma: 'Lei nº 10.741/2003', fonte: 'lei/2003/lei-10741-1-outubro-2003-497511-normaatualizada-pl.html' },
  { id: 'pessoa-deficiencia', sigla: 'LBI', nome: 'Estatuto da Pessoa com Deficiência', norma: 'Lei nº 13.146/2015', fonte: 'lei/2015/lei-13146-6-julho-2015-781174-normaatualizada-pl.html' },
  { id: 'henry-borel', sigla: 'Henry Borel', nome: 'Lei Henry Borel', norma: 'Lei nº 14.344/2022', fonte: 'lei/2022/lei-14344-24-maio-2022-792692-normaatualizada-pl.html' },
  { id: 'crimes-tributarios', sigla: 'Ordem tributária', nome: 'Crimes contra a Ordem Tributária', norma: 'Lei nº 8.137/1990', fonte: 'lei/1990/lei-8137-27-dezembro-1990-367271-normaatualizada-pl.html' },
  { id: 'crimes-ambientais', sigla: 'Ambientais', nome: 'Lei de Crimes Ambientais', norma: 'Lei nº 9.605/1998', fonte: 'lei/1998/lei-9605-12-fevereiro-1998-365397-normaatualizada-pl.html' },
  { id: 'susp', sigla: 'SUSP', nome: 'Sistema Único de Segurança Pública', norma: 'Lei nº 13.675/2018', fonte: 'lei/2018/lei-13675-11-junho-2018-786843-normaatualizada-pl.html' },
  { id: 'policias-civis', sigla: 'PC', nome: 'Lei Orgânica das Polícias Civis', norma: 'Lei nº 14.735/2023', fonte: 'lei/2023/lei-14735-23-novembro-2023-794983-normaatualizada-pl.html' },
  { id: 'policias-militares', sigla: 'PM e CBM', nome: 'Lei Orgânica das PMs e dos Bombeiros', norma: 'Lei nº 14.751/2023', fonte: 'lei/2023/lei-14751-12-dezembro-2023-795052-normaatualizada-pl.html' },
  { id: 'guardas-municipais', sigla: 'Guardas', nome: 'Estatuto Geral das Guardas Municipais', norma: 'Lei nº 13.022/2014', fonte: 'lei/2014/lei-13022-8-agosto-2014-779152-normaatualizada-pl.html' },
  { id: 'cpm', sigla: 'CPM', nome: 'Código Penal Militar', norma: 'Decreto-Lei nº 1.001/1969', fonte: 'declei/1960-1969/decreto-lei-1001-21-outubro-1969-376258-normaatualizada-pe.html' },
  { id: 'cppm', sigla: 'CPPM', nome: 'Código de Processo Penal Militar', norma: 'Decreto-Lei nº 1.002/1969', fonte: 'declei/1960-1969/decreto-lei-1002-21-outubro-1969-376259-normaatualizada-pe.html' },
  { id: 'estatuto-militares', sigla: 'Militares', nome: 'Estatuto dos Militares', norma: 'Lei nº 6.880/1980', fonte: 'lei/1980-1987/lei-6880-9-dezembro-1980-356681-normaatualizada-pl.html' },
  { id: 'processo-administrativo', sigla: 'PAF', nome: 'Lei do Processo Administrativo Federal', norma: 'Lei nº 9.784/1999', fonte: 'lei/1999/lei-9784-29-janeiro-1999-322239-normaatualizada-pl.html' },
  { id: 'improbidade', sigla: 'LIA', nome: 'Lei de Improbidade Administrativa', norma: 'Lei nº 8.429/1992', fonte: 'lei/1992/lei-8429-2-junho-1992-357452-normaatualizada-pl.html' },
  { id: 'licitacoes', sigla: 'Licitações', nome: 'Lei de Licitações e Contratos', norma: 'Lei nº 14.133/2021', fonte: 'lei/2021/lei-14133-1-abril-2021-791222-normaatualizada-pl.html' },
  { id: 'servidores-federais', sigla: '8.112', nome: 'Estatuto dos Servidores Federais', norma: 'Lei nº 8.112/1990', fonte: 'lei/1990/lei-8112-11-dezembro-1990-322161-normaatualizada-pl.html' },
  { id: 'acesso-informacao', sigla: 'LAI', nome: 'Lei de Acesso à Informação', norma: 'Lei nº 12.527/2011', fonte: 'lei/2011/lei-12527-18-novembro-2011-611802-normaatualizada-pl.html' },
  { id: 'lgpd', sigla: 'LGPD', nome: 'Lei Geral de Proteção de Dados', norma: 'Lei nº 13.709/2018', fonte: 'lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html' },
  { id: 'marco-civil', sigla: 'Marco Civil', nome: 'Marco Civil da Internet', norma: 'Lei nº 12.965/2014', fonte: 'lei/2014/lei-12965-23-abril-2014-778630-normaatualizada-pl.html' },
  { id: 'sus', sigla: 'SUS', nome: 'Lei Orgânica da Saúde', norma: 'Lei nº 8.080/1990', fonte: 'lei/1990/lei-8080-19-setembro-1990-365093-normaatualizada-pl.html' },
  { id: 'enfermagem', sigla: 'Enfermagem', nome: 'Lei do Exercício da Enfermagem', norma: 'Lei nº 7.498/1986', fonte: 'lei/1980-1987/lei-7498-25-junho-1986-368005-normaatualizada-pl.html' },
  { id: 'codigo-civil', sigla: 'CC', nome: 'Código Civil', norma: 'Lei nº 10.406/2002', fonte: 'lei/2002/lei-10406-10-janeiro-2002-432893-normaatualizada-pl.html' },
  { id: 'codigo-tributario', sigla: 'CTN', nome: 'Código Tributário Nacional', norma: 'Lei nº 5.172/1966', fonte: 'lei/1960-1969/lei-5172-25-outubro-1966-358971-normaatualizada-pl.html' },
  { id: 'responsabilidade-fiscal', sigla: 'LRF', nome: 'Lei de Responsabilidade Fiscal', norma: 'Lei Complementar nº 101/2000', fonte: 'leicom/2000/leicomplementar-101-4-maio-2000-351480-normaatualizada-pl.html' },
  { id: 'codigo-florestal', sigla: 'Florestal', nome: 'Código Florestal', norma: 'Lei nº 12.651/2012', fonte: 'lei/2012/lei-12651-25-maio-2012-613076-normaatualizada-pl.html' },
  { id: 'snuc', sigla: 'SNUC', nome: 'Lei das Unidades de Conservação', norma: 'Lei nº 9.985/2000', fonte: 'lei/2000/lei-9985-18-julho-2000-359708-normaatualizada-pl.html' },
  { id: 'codigo-eleitoral', sigla: 'Eleitoral', nome: 'Código Eleitoral', norma: 'Lei nº 4.737/1965', fonte: 'lei/1960-1969/lei-4737-15-julho-1965-356297-normaatualizada-pl.html' },
  { id: 'inelegibilidade', sigla: 'LC 64', nome: 'Lei das Inelegibilidades', norma: 'Lei Complementar nº 64/1990', fonte: 'leicom/1990/leicomplementar-64-18-maio-1990-363991-normaatualizada-pl.html' },
  { id: 'ldb', sigla: 'LDB', nome: 'Lei de Diretrizes e Bases da Educação', norma: 'Lei nº 9.394/1996', fonte: `${PLANALTO}leis/l9394compilado.htm` },
  { id: 'psicologia-escola', sigla: '13.935', nome: 'Psicologia e Serviço Social na Educação Básica', norma: 'Lei nº 13.935/2019', fonte: `${PLANALTO}_ato2019-2022/2019/lei/l13935.htm` },
  { id: 'violencia-escolar', sigla: '14.811', nome: 'Proteção contra a Violência Escolar', norma: 'Lei nº 14.811/2024', fonte: `${PLANALTO}_ato2023-2026/2024/lei/l14811.htm` },
  { id: 'servico-social', sigla: '8.662', nome: 'Lei da Profissão de Assistente Social', norma: 'Lei nº 8.662/1993', fonte: `${PLANALTO}leis/l8662.htm` },
  { id: 'direito-financeiro', sigla: '4.320', nome: 'Normas Gerais de Direito Financeiro', norma: 'Lei nº 4.320/1964', fonte: `${PLANALTO}leis/l4320.htm` },
  { id: 'regimes-proprios', sigla: '9.717', nome: 'Normas Gerais dos Regimes Próprios de Previdência', norma: 'Lei nº 9.717/1998', fonte: `${PLANALTO}leis/l9717.htm` },
  { id: 'calculo-aposentadorias', sigla: '10.887', nome: 'Cálculo de Proventos do Servidor', norma: 'Lei nº 10.887/2004', fonte: `${PLANALTO}_ato2004-2006/2004/lei/l10.887.htm` },
  { id: 'usuario-servico-publico', sigla: '13.460', nome: 'Código de Defesa do Usuário do Serviço Público', norma: 'Lei nº 13.460/2017', fonte: `${PLANALTO}_ato2015-2018/2017/lei/l13460.htm` },
  { id: 'anticorrupcao', sigla: '12.846', nome: 'Lei Anticorrupção', norma: 'Lei nº 12.846/2013', fonte: `${PLANALTO}_ato2011-2014/2013/lei/l12846.htm` },
  { id: 'estatais', sigla: '13.303', nome: 'Lei das Estatais', norma: 'Lei nº 13.303/2016', fonte: `${PLANALTO}_ato2015-2018/2016/lei/l13303.htm` },
  { id: 'sistemas-financeiros', sigla: '10.180', nome: 'Sistemas de Planejamento, Finanças e Controle', norma: 'Lei nº 10.180/2001', fonte: `${PLANALTO}leis/leis_2001/l10180.htm` },
];

export const enderecoDaLei = (fonte: string) => (fonte.startsWith('https://') ? fonte : `https://www2.camara.leg.br/legin/fed/${fonte}`);
