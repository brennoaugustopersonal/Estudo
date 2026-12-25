import type { BancaId, RegiaoBrasil, UFBrasil, UFSiglaLower } from '../types';

export interface EstadoBrasilMeta {
  uf: UFBrasil;
  ufLower: UFSiglaLower;
  nome: string;
  /** "Polícia Penal da Bahia", "Polícia Penal de Goiás". */
  preposicao: 'de' | 'do' | 'da';
  capital: string;
  regiao: Exclude<RegiaoBrasil, 'Nacional'>;
  siglaPM: string;
  siglaCBM: string;
  siglaPP: string;
  bancaPP: { id: BancaId; nome: string };
  formatoPP: 'Múltipla Escolha (A, B, C, D, E)' | 'Certo / Errado com Penalidade' | 'Múltipla Escolha (A, B, C, D)';
  estatutoPM: string;
  estatutoCBM: string;
  estatutoPP: string;
  orgaoPP: string;
  linkPM: string;
  linkCBM: string;
  destaque?: boolean;
}

export const REGIOES_ORDEM: RegiaoBrasil[] = [
  'Nacional',
  'Norte',
  'Nordeste',
  'Centro-Oeste',
  'Sudeste',
  'Sul',
];

export const ESTADOS_BRASIL_META: EstadoBrasilMeta[] = [
  // ===================== NORTE (7) =====================
  {
    uf: 'AC', ufLower: 'ac', nome: 'Acre', preposicao: 'do', capital: 'Rio Branco', regiao: 'Norte',
    siglaPM: 'PMAC', siglaCBM: 'CBMAC', siglaPP: 'IAPEN-AC',
    bancaPP: { id: 'ibfc', nome: 'IBFC' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC AC nº 164/2006 (Estatuto dos Militares do Acre)',
    estatutoCBM: 'LC AC nº 164/2006 e normas técnicas CBMAC',
    estatutoPP: 'Lei Estadual AC (Carreira Penitenciária IAPEN-AC)',
    orgaoPP: 'Instituto de Administração Penitenciária do Acre (IAPEN-AC)',
    linkPM: 'https://www.ac.gov.br', linkCBM: 'https://www.ac.gov.br',
  },
  {
    uf: 'AM', ufLower: 'am', nome: 'Amazonas', preposicao: 'do', capital: 'Manaus', regiao: 'Norte',
    siglaPM: 'PMAM', siglaCBM: 'CBMAM', siglaPP: 'SEAP-AM',
    bancaPP: { id: 'fgv', nome: 'FGV' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei AM nº 1.154/1975 (Estatuto dos Policiais Militares do AM)',
    estatutoCBM: 'Lei AM nº 1.154/1975 e Lei de Organização CBMAM',
    estatutoPP: 'Lei Estadual AM (Polícia Penal / SEAP-AM)',
    orgaoPP: 'Secretaria de Administração Penitenciária do Amazonas (SEAP-AM)',
    linkPM: 'https://www.pm.am.gov.br', linkCBM: 'https://www.cbm.am.gov.br',
  },
  {
    uf: 'AP', ufLower: 'ap', nome: 'Amapá', preposicao: 'do', capital: 'Macapá', regiao: 'Norte',
    siglaPM: 'PMAP', siglaCBM: 'CBMAP', siglaPP: 'IAPEN-AP',
    bancaPP: { id: 'fgv', nome: 'FGV' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC AP nº 0084/2014 (Estatuto dos Militares do Amapá)',
    estatutoCBM: 'LC AP nº 0084/2014 e normas CBMAP',
    estatutoPP: 'Lei Estadual AP (Carreira Polícia Penal IAPEN-AP)',
    orgaoPP: 'Instituto de Administração Penitenciária do Amapá (IAPEN-AP)',
    linkPM: 'https://www.portal.ap.gov.br', linkCBM: 'https://www.portal.ap.gov.br',
  },
  {
    uf: 'PA', ufLower: 'pa', nome: 'Pará', preposicao: 'do', capital: 'Belém', regiao: 'Norte',
    siglaPM: 'PMPA', siglaCBM: 'CBMPA', siglaPP: 'SEAP-PA',
    bancaPP: { id: 'cebraspe', nome: 'CEBRASPE / CESPE' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei PA nº 5.251/1985 (Estatuto da PMPA)',
    estatutoCBM: 'Lei PA nº 5.251/1985 e Código de Ética CBMPA',
    estatutoPP: 'Lei PA nº 5.810/1994 e Lei da Polícia Penal PA',
    orgaoPP: 'Secretaria de Estado de Administração Penitenciária do Pará (SEAP-PA)',
    linkPM: 'https://www.pm.pa.gov.br', linkCBM: 'https://www.bombeiros.pa.gov.br',
    destaque: true,
  },
  {
    uf: 'RO', ufLower: 'ro', nome: 'Rondônia', preposicao: 'de', capital: 'Porto Velho', regiao: 'Norte',
    siglaPM: 'PMRO', siglaCBM: 'CBMRO', siglaPP: 'SEJUS-RO',
    bancaPP: { id: 'ibade', nome: 'IBADE' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Decreto-Lei RO nº 09-A/1982 (Estatuto da PMRO)',
    estatutoCBM: 'Decreto-Lei RO nº 09-A/1982 e normas CBMRO',
    estatutoPP: 'LC RO nº 308/2004 (Carreira Penal SEJUS-RO)',
    orgaoPP: 'Secretaria de Estado de Justiça de Rondônia (SEJUS-RO)',
    linkPM: 'https://www.pm.ro.gov.br', linkCBM: 'https://www.cbm.ro.gov.br',
  },
  {
    uf: 'RR', ufLower: 'rr', nome: 'Roraima', preposicao: 'de', capital: 'Boa Vista', regiao: 'Norte',
    siglaPM: 'PMRR', siglaCBM: 'CBMRR', siglaPP: 'SEJUC-RR',
    bancaPP: { id: 'idecan', nome: 'IDECAN' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC RR nº 194/2012 (Estatuto dos Militares de Roraima)',
    estatutoCBM: 'LC RR nº 194/2012 e normas CBMRR',
    estatutoPP: 'Lei Estadual RR (Carreira Polícia Penal SEJUC-RR)',
    orgaoPP: 'Secretaria de Justiça e Cidadania de Roraima (SEJUC-RR)',
    linkPM: 'https://www.pm.rr.gov.br', linkCBM: 'https://www.cbm.rr.gov.br',
  },
  {
    uf: 'TO', ufLower: 'to', nome: 'Tocantins', preposicao: 'do', capital: 'Palmas', regiao: 'Norte',
    siglaPM: 'PMTO', siglaCBM: 'CBMTO', siglaPP: 'SECIJU-TO',
    bancaPP: { id: 'cebraspe', nome: 'CEBRASPE / CESPE' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei TO nº 2.578/2012 (Estatuto dos Militares do Tocantins)',
    estatutoCBM: 'Lei TO nº 2.578/2012 e Lei Orgânica CBMTO',
    estatutoPP: 'Lei TO nº 1.818/2007 e Estatuto da Polícia Penal TO',
    orgaoPP: 'Secretaria de Cidadania e Justiça do Tocantins (SECIJU-TO)',
    linkPM: 'https://www.pm.to.gov.br', linkCBM: 'https://www.bombeiros.to.gov.br',
  },

  // ===================== NORDESTE (9) =====================
  {
    uf: 'AL', ufLower: 'al', nome: 'Alagoas', preposicao: 'de', capital: 'Maceió', regiao: 'Nordeste',
    siglaPM: 'PMAL', siglaCBM: 'CBMAL', siglaPP: 'SERIS-AL',
    bancaPP: { id: 'cebraspe', nome: 'CEBRASPE / CESPE' },
    formatoPP: 'Certo / Errado com Penalidade',
    estatutoPM: 'Lei AL nº 5.346/1992 (Estatuto da PMAL)',
    estatutoCBM: 'Lei AL nº 5.346/1992 e normas CBMAL',
    estatutoPP: 'Lei Estadual AL (Polícia Penal / SERIS-AL)',
    orgaoPP: 'Secretaria de Ressocialização e Inclusão Social de Alagoas (SERIS-AL)',
    linkPM: 'https://www.pm.al.gov.br', linkCBM: 'https://www.bombeiros.al.gov.br',
  },
  {
    uf: 'BA', ufLower: 'ba', nome: 'Bahia', preposicao: 'da', capital: 'Salvador', regiao: 'Nordeste',
    siglaPM: 'PMBA', siglaCBM: 'CBMBA', siglaPP: 'SEAP-BA',
    bancaPP: { id: 'fgv', nome: 'FGV' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei BA nº 7.990/2001 (Estatuto dos Policiais Militares da Bahia)',
    estatutoCBM: 'Lei BA nº 7.990/2001 e Lei CBMBA nº 13.202/2014',
    estatutoPP: 'Lei BA nº 6.677/1994 e Carreira Polícia Penal BA',
    orgaoPP: 'Secretaria de Administração Penitenciária e Ressocialização (SEAP-BA)',
    linkPM: 'https://www.pm.ba.gov.br', linkCBM: 'https://www.cbm.ba.gov.br',
    destaque: true,
  },
  {
    uf: 'CE', ufLower: 'ce', nome: 'Ceará', preposicao: 'do', capital: 'Fortaleza', regiao: 'Nordeste',
    siglaPM: 'PMCE', siglaCBM: 'CBMCE', siglaPP: 'SAP-CE',
    bancaPP: { id: 'idecan', nome: 'IDECAN' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei CE nº 13.729/2006 e Código Disciplinar CE nº 13.407/2003',
    estatutoCBM: 'Lei CE nº 13.729/2006 e normas CBMCE',
    estatutoPP: 'Lei CE nº 14.582/2009 e alterações SAP-CE',
    orgaoPP: 'Secretaria da Administração Penitenciária do Ceará (SAP-CE)',
    linkPM: 'https://www.pm.ce.gov.br', linkCBM: 'https://www.bombeiros.ce.gov.br',
  },
  {
    uf: 'MA', ufLower: 'ma', nome: 'Maranhão', preposicao: 'do', capital: 'São Luís', regiao: 'Nordeste',
    siglaPM: 'PMMA', siglaCBM: 'CBMMA', siglaPP: 'SEAP-MA',
    bancaPP: { id: 'cebraspe', nome: 'CEBRASPE / CESPE' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei MA nº 6.513/1995 (Estatuto da PMMA)',
    estatutoCBM: 'Lei MA nº 6.513/1995 e normas CBMMA',
    estatutoPP: 'Lei MA nº 6.107/1994 e Lei da Polícia Penal MA',
    orgaoPP: 'Secretaria de Estado de Administração Penitenciária do MA (SEAP-MA)',
    linkPM: 'https://www.pm.ma.gov.br', linkCBM: 'https://www.cbm.ma.gov.br',
    destaque: true,


  },
  {
    uf: 'PB', ufLower: 'pb', nome: 'Paraíba', preposicao: 'da', capital: 'João Pessoa', regiao: 'Nordeste',
    siglaPM: 'PMPB', siglaCBM: 'CBMPB', siglaPP: 'SEAP-PB',
    bancaPP: { id: 'ibfc', nome: 'IBFC' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei PB nº 3.909/1977 (Estatuto da PMPB)',
    estatutoCBM: 'Lei PB nº 3.909/1977 e normas CBMPB',
    estatutoPP: 'Lei Complementar PB (Polícia Penal / SEAP-PB)',
    orgaoPP: 'Secretaria de Administração Penitenciária da Paraíba (SEAP-PB)',
    linkPM: 'https://www.pm.pb.gov.br', linkCBM: 'https://www.bombeiros.pb.gov.br',
  },
  {
    uf: 'PE', ufLower: 'pe', nome: 'Pernambuco', preposicao: 'de', capital: 'Recife', regiao: 'Nordeste',
    siglaPM: 'PMPE', siglaCBM: 'CBMPE', siglaPP: 'SERES-PE',
    bancaPP: { id: 'cebraspe', nome: 'CEBRASPE / CESPE' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei PE nº 6.783/1974 (Estatuto dos Militares PE)',
    estatutoCBM: 'Lei PE nº 6.783/1974 e Código Disciplinar PE nº 11.817/00',
    estatutoPP: 'LC PE nº 150/2009 e alterações Polícia Penal PE',
    orgaoPP: 'Secretaria de Administração Penitenciária de Pernambuco (SEAP-PE)',
    linkPM: 'https://www.pm.pe.gov.br', linkCBM: 'https://www.bombeiros.pe.gov.br',
    destaque: true,
  },
  {
    uf: 'PI', ufLower: 'pi', nome: 'Piauí', preposicao: 'do', capital: 'Teresina', regiao: 'Nordeste',
    siglaPM: 'PMPI', siglaCBM: 'CBMPI', siglaPP: 'SEJUS-PI',
    bancaPP: { id: 'nucepe', nome: 'NUCEPE / UESPI' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei PI nº 3.808/1981 (Estatuto da PMPI)',
    estatutoCBM: 'Lei PI nº 3.808/1981 e normas CBMPI',
    estatutoPP: 'Lei Estadual PI (Carreira Polícia Penal SEJUS-PI)',
    orgaoPP: 'Secretaria de Estado da Justiça do Piauí (SEJUS-PI)',
    linkPM: 'https://www.pm.pi.gov.br', linkCBM: 'https://www.cbm.pi.gov.br',
  },
  {
    uf: 'RN', ufLower: 'rn', nome: 'Rio Grande do Norte', preposicao: 'do', capital: 'Natal', regiao: 'Nordeste',
    siglaPM: 'PMRN', siglaCBM: 'CBMRN', siglaPP: 'SEAP-RN',
    bancaPP: { id: 'idecan', nome: 'IDECAN' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei RN nº 4.630/1976 (Estatuto dos Militares RN)',
    estatutoCBM: 'Lei RN nº 4.630/1976 e normas CBMRN',
    estatutoPP: 'LC RN nº 566/2016 (Polícia Penal RN)',
    orgaoPP: 'Secretaria da Administração Penitenciária do RN (SEAP-RN)',
    linkPM: 'https://www.pm.rn.gov.br', linkCBM: 'https://www.cbm.rn.gov.br',
  },
  {
    uf: 'SE', ufLower: 'se', nome: 'Sergipe', preposicao: 'de', capital: 'Aracaju', regiao: 'Nordeste',
    siglaPM: 'PMSE', siglaCBM: 'CBMSE', siglaPP: 'SEJUC-SE',
    bancaPP: { id: 'idecan', nome: 'IDECAN' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC SE nº 277/2016 (Estatuto dos Militares de Sergipe)',
    estatutoCBM: 'LC SE nº 277/2016 e normas CBMSE',
    estatutoPP: 'LC SE nº 272/2016 (Carreira Guarda Prisional / PP-SE)',
    orgaoPP: 'Secretaria de Estado da Justiça de Sergipe (SEJUC-SE)',
    linkPM: 'https://www.pm.se.gov.br', linkCBM: 'https://www.cbm.se.gov.br',
  },

  // ===================== CENTRO-OESTE (4) =====================
  {
    uf: 'DF', ufLower: 'df', nome: 'Distrito Federal', preposicao: 'do', capital: 'Brasília', regiao: 'Centro-Oeste',
    siglaPM: 'PMDF', siglaCBM: 'CBMDF', siglaPP: 'SEAPE-DF',
    bancaPP: { id: 'aocp', nome: 'Instituto AOCP' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei Federal nº 7.289/1984 (Estatuto da PMDF)',
    estatutoCBM: 'Lei Federal nº 7.479/1986 (Estatuto do CBMDF)',
    estatutoPP: 'LC DF nº 840/2011 e Carreira Execução Penal DF',
    orgaoPP: 'Secretaria de Estado de Administração Penitenciária do DF (SEAPE-DF)',
    linkPM: 'https://www.pm.df.gov.br', linkCBM: 'https://www.cbm.df.gov.br',
    destaque: true,
  },
  {
    uf: 'GO', ufLower: 'go', nome: 'Goiás', preposicao: 'de', capital: 'Goiânia', regiao: 'Centro-Oeste',
    siglaPM: 'PMGO', siglaCBM: 'CBMGO', siglaPP: 'DGAP-GO',
    bancaPP: { id: 'iades', nome: 'IADES' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei GO nº 8.033/1975 (Estatuto da PMGO)',
    estatutoCBM: 'Lei GO nº 11.416/1991 (Estatuto do CBMGO)',
    estatutoPP: 'Lei GO nº 20.756/2020 (Estatuto dos Servidores GO)',
    orgaoPP: 'Diretoria-Geral de Administração Penitenciária de Goiás (DGAP-GO)',
    linkPM: 'https://www.pm.go.gov.br', linkCBM: 'https://www.bombeiros.go.gov.br',
  },
  {
    uf: 'MS', ufLower: 'ms', nome: 'Mato Grosso do Sul', preposicao: 'de', capital: 'Campo Grande', regiao: 'Centro-Oeste',
    siglaPM: 'PMMS', siglaCBM: 'CBMMS', siglaPP: 'AGEPEN-MS',
    bancaPP: { id: 'ibfc', nome: 'IBFC' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC MS nº 053/1990 (Estatuto dos Militares MS)',
    estatutoCBM: 'LC MS nº 053/1990 e normas CBMMS',
    estatutoPP: 'Lei MS nº 4.490/2014 (Carreira AGEPEN-MS)',
    orgaoPP: 'Agência Estadual de Administração do Sistema Penitenciário (AGEPEN-MS)',
    linkPM: 'https://www.pm.ms.gov.br', linkCBM: 'https://www.bombeiros.ms.gov.br',
  },
  {
    uf: 'MT', ufLower: 'mt', nome: 'Mato Grosso', preposicao: 'de', capital: 'Cuiabá', regiao: 'Centro-Oeste',
    siglaPM: 'PMMT', siglaCBM: 'CBMMT', siglaPP: 'SESP-MT',
    bancaPP: { id: 'selecon', nome: 'SELECON' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC MT nº 555/2014 (Estatuto dos Militares MT)',
    estatutoCBM: 'LC MT nº 555/2014 e normas CBMMT',
    estatutoPP: 'LC MT nº 389/2010 (Polícia Penal MT)',
    orgaoPP: 'Secretaria de Estado de Segurança Pública — Polícia Penal MT (SESP-MT)',
    linkPM: 'https://www.pm.mt.gov.br', linkCBM: 'https://www.bombeiros.mt.gov.br',
  },

  // ===================== SUDESTE (4) =====================
  {
    uf: 'ES', ufLower: 'es', nome: 'Espírito Santo', preposicao: 'do', capital: 'Vitória', regiao: 'Sudeste',
    siglaPM: 'PMES', siglaCBM: 'CBMES', siglaPP: 'SEJUS-ES',
    bancaPP: { id: 'ibade', nome: 'IBADE' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei ES nº 3.196/1978 (Estatuto da PMES)',
    estatutoCBM: 'Lei ES nº 3.196/1978 e normas CBMES',
    estatutoPP: 'LC ES nº 46/1994 e Lei Polícia Penal ES',
    orgaoPP: 'Secretaria de Estado da Justiça do Espírito Santo (SEJUS-ES)',
    linkPM: 'https://www.pm.es.gov.br', linkCBM: 'https://www.cbm.es.gov.br',
  },
  {
    uf: 'MG', ufLower: 'mg', nome: 'Minas Gerais', preposicao: 'de', capital: 'Belo Horizonte', regiao: 'Sudeste',
    siglaPM: 'PMMG', siglaCBM: 'CBMMG', siglaPP: 'SEJUSP-MG',
    bancaPP: { id: 'selecon', nome: 'SELECON' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei MG nº 5.301/1969 (EMEMG) e CEDM Lei MG nº 14.310/02',
    estatutoCBM: 'Lei MG nº 5.301/1969 e normas CBMMG',
    estatutoPP: 'Lei MG nº 14.695/2003 (Carreira Polícia Penal MG)',
    orgaoPP: 'Secretaria de Estado de Justiça e Segurança Pública de MG (SEJUSP-MG)',
    linkPM: 'https://www.policiamilitar.mg.gov.br', linkCBM: 'https://www.bombeiros.mg.gov.br',
    destaque: true,
  },
  {
    uf: 'RJ', ufLower: 'rj', nome: 'Rio de Janeiro', preposicao: 'do', capital: 'Rio de Janeiro', regiao: 'Sudeste',
    siglaPM: 'PMERJ', siglaCBM: 'CBMRJ', siglaPP: 'SEAP-RJ',
    bancaPP: { id: 'iades', nome: 'IADES' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei RJ nº 443/1981 (Estatuto da PMERJ)',
    estatutoCBM: 'Lei RJ nº 880/1985 (Estatuto do CBMRJ)',
    estatutoPP: 'Lei RJ nº 4.583/2005 e Decreto-Lei 220/75',
    orgaoPP: 'Secretaria de Estado de Administração Penitenciária do RJ (SEAP-RJ)',
    linkPM: 'https://www.pmerj.rj.gov.br', linkCBM: 'https://www.cbmerj.rj.gov.br',
    destaque: true,
  },
  {
    uf: 'SP', ufLower: 'sp', nome: 'São Paulo', preposicao: 'de', capital: 'São Paulo', regiao: 'Sudeste',
    siglaPM: 'PMESP', siglaCBM: 'CBMSP', siglaPP: 'SAP-SP',
    bancaPP: { id: 'vunesp', nome: 'VUNESP' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC SP nº 893/2001 (RDPM-SP) e Estatuto Militar SP',
    estatutoCBM: 'LC SP nº 893/2001 e normas técnicas CBMSP',
    estatutoPP: 'LC SP nº 959/2004 e EC SP nº 51/2022 (Polícia Penal)',
    orgaoPP: 'Secretaria da Administração Penitenciária de São Paulo (SAP-SP)',
    linkPM: 'https://www.policiamilitar.sp.gov.br', linkCBM: 'https://www.corpodebombeiros.sp.gov.br',
    destaque: true,
  },

  // ===================== SUL (3) =====================
  {
    uf: 'PR', ufLower: 'pr', nome: 'Paraná', preposicao: 'do', capital: 'Curitiba', regiao: 'Sul',
    siglaPM: 'PMPR', siglaCBM: 'CBMPR', siglaPP: 'DEPPEN-PR',
    bancaPP: { id: 'aocp', nome: 'Instituto AOCP' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei PR nº 1.943/1954 (Código da PMPR)',
    estatutoCBM: 'Lei PR nº 1.943/1954 e EC PR nº 52/2022 (CBMPR)',
    estatutoPP: 'LC PR nº 245/2022 (Quadro Próprio Polícia Penal PR)',
    orgaoPP: 'Departamento de Polícia Penal do Paraná (DEPPEN-PR)',
    linkPM: 'https://www.pmpr.pr.gov.br', linkCBM: 'https://www.bombeiros.pr.gov.br',
    destaque: true,
  },
  {
    uf: 'RS', ufLower: 'rs', nome: 'Rio Grande do Sul', preposicao: 'do', capital: 'Porto Alegre', regiao: 'Sul',
    siglaPM: 'BMRS', siglaCBM: 'CBMRS', siglaPP: 'SUSEPE-RS',
    bancaPP: { id: 'fundatec', nome: 'FUNDATEC' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'LC RS nº 10.990/1997 (Estatuto Brigada Militar RS)',
    estatutoCBM: 'LC RS nº 10.990/1997 e LC RS nº 14.376/2013 (Lei Kiss)',
    estatutoPP: 'Lei RS nº 13.259/2009 (Polícia Penal / SUSEPE-RS)',
    orgaoPP: 'Superintendência dos Serviços Penitenciários do RS (SUSEPE-RS)',
    linkPM: 'https://www.brigadamilitar.rs.gov.br', linkCBM: 'https://www.bombeiros.rs.gov.br',
    destaque: true,
  },
  {
    uf: 'SC', ufLower: 'sc', nome: 'Santa Catarina', preposicao: 'de', capital: 'Florianópolis', regiao: 'Sul',
    siglaPM: 'PMSC', siglaCBM: 'CBMSC', siglaPP: 'SAP-SC',
    bancaPP: { id: 'fadesp', nome: 'FADESP' },
    formatoPP: 'Múltipla Escolha (A, B, C, D, E)',
    estatutoPM: 'Lei SC nº 6.218/1983 (Estatuto dos Militares SC)',
    estatutoCBM: 'Lei SC nº 6.218/1983 e normas CBMSC',
    estatutoPP: 'LC SC nº 774/2021 (Polícia Penal SC)',
    orgaoPP: 'Secretaria de Administração Prisional e Socioeducativa de SC (SAP-SC)',
    linkPM: 'https://www.pm.sc.gov.br', linkCBM: 'https://www.cbm.sc.gov.br',
  },
];

export const MAPA_ESTADOS_UF = new Map<UFBrasil, EstadoBrasilMeta>(
  ESTADOS_BRASIL_META.map((e) => [e.uf, e])
);

export const MAPA_ESTADOS_LOWER = new Map<UFSiglaLower, EstadoBrasilMeta>(
  ESTADOS_BRASIL_META.map((e) => [e.ufLower, e])
);
