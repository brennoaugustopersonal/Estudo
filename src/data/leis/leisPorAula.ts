/**
 * Leis que cada aula usa, na ordem em que vale a pena ler: `id` ou `id:artigo`.
 * O id é de CATALOGO_LEIS (texto integral) ou de DIPLOMAS_LEI_SECA (normas estaduais,
 * municipais e resoluções, que só têm artigos selecionados). Aula fora da lista não
 * depende de lei e não mostra o atalho.
 */
export const LEIS_POR_AULA: Record<string, string[]> = {
  // Constitucional
  'art-144-seguranca-publica': ['cf:144', 'susp:1'],
  'art-5-garantias-fundamentais': ['cf:5'],
  'nacionalidade-direitos-politicos': ['cf:12', 'cf:14'],
  'administracao-publica-cf-37-41': ['cf:37'],
  'controle-constitucionalidade-funcoes-essenciais': ['cf:92', 'cf:102', 'cf:127'],
  'const-teoria-aplicabilidade-normas': ['cf:5'],
  'const-nacionalidade-direitos-politicos': ['cf:12', 'cf:14'],
  'const-organizacao-estado-competencias': ['cf:18', 'cf:21'],
  'const-poderes-funcoes-essenciais-defesa': ['cf:44', 'cf:136', 'cf:142'],
  'pf-competencias-federais-109': ['cf:109', 'cf:144'],
  'const-fundamentos-principios-internacionais': ['cf:1', 'cf:6', 'cf:60'],
  'const-ordem-social-seguridade-familia': ['cf:193', 'cf:226'],
  // Penal
  'teoria-do-crime-tripartite': ['cp:13', 'cp:23'],
  'crimes-contra-administracao-publica': ['cp:312'],
  'crimes-contra-vida-feminicidio-2024': ['cp:121', 'cp:121-A'],
  'crimes-contra-patrimonio': ['cp:155'],
  'excludentes-ilicitude-concurso-pessoas': ['cp:23', 'cp:29'],
  'penal-aplicacao-lei-tempo-espaco': ['cp:1'],
  'penal-teoria-crime-erro': ['cp:14', 'cp:20'],
  'penal-concurso-pessoas-crimes': ['cp:29', 'cp:69'],
  'penal-extincao-punibilidade-crimes-especie': ['cp:107', 'cp:213'],
  'penal-dignidade-sexual-lei-15280': ['cp:213'],
  'penal-honra-liberdade-individual': ['cp:138', 'cp:146'],
  'penal-fe-publica-administracao-justica': ['cp:289', 'cp:338'],
  'penal-aplicacao-pena-dosimetria': ['cp:32', 'cp:59'],
  // Processo penal
  'inquerito-policial-caracteristicas': ['cpp:4', 'investigacao-delegado:1'],
  'prisoes-flagrante-cautelares': ['cpp:301', 'cpp:311', 'prisao-temporaria:1'],
  'provas-busca-domiciliar-interceptacao': ['cpp:155', 'cpp:240', 'interceptacao:1'],
  'acao-penal-competencia-anpp': ['cpp:24', 'cpp:28-A', 'cpp:310'],
  'cpp-acao-penal-anpp': ['cpp:24', 'cpp:28-A'],
  'cpp-competencia-criminal': ['cpp:69', 'cf:109'],
  'cpp-provas-reconhecimento-226': ['cpp:155', 'cpp:226'],
  'cpp-recursos-habeas-corpus-nulidades': ['cpp:563', 'cpp:574', 'cpp:647'],
  'cpp-procedimentos-citacoes-juri': ['cpp:351', 'cpp:394', 'cpp:406'],
  'cpp-investigacao-12830-identificacao-12037': ['investigacao-delegado:1', 'identificacao-criminal:1'],
  // Trânsito
  'ctb-penalidades-medidas-adm': ['ctb:256', 'ctb:269'],
  'ctb-alcool-recusa-crimes': ['ctb:165', 'ctb:277', 'ctb:306'],
  'snt-competencias-municipais-art24': ['ctb:24'],
  'normas-circulacao-conduta-ctb': ['ctb:26'],
  'sinalizacao-transito-ordem-prevalencia': ['ctb:80'],
  'habilitacao-pontuacao-processo-administrativo': ['ctb:140', 'ctb:261', 'ctb:280'],
  'ctb-snt-competencias-detalhadas': ['ctb:5'],
  'ctb-normas-circulacao-preferencia': ['ctb:26'],
  'ctb-processo-administrativo-918': ['ctb:280', 'resolucoes-contran'],
  'ctb-crimes-transito-302-312b': ['ctb:291'],
  'contran-918-processo-adm': ['resolucoes-contran', 'ctb:280'],
  'contran-985-mbft-973-sinalizacao': ['resolucoes-contran', 'ctb:80'],
  'contran-996-1031-mobilidade-alcoolemia': ['resolucoes-contran', 'ctb:277'],
  'direcao-defensiva-primeiros-socorros': ['ctb:28', 'ctb:304'],
  'contran-sinalizacao-viaria-973': ['resolucoes-contran', 'ctb:80'],
  'contran-equipamentos-peso-dimensoes': ['ctb:99', 'ctb:105', 'resolucoes-contran'],
  'contran-primeiros-socorros-mecanica': ['ctb:304'],
  'sutran-competencias-art22-art24': ['ctb:22', 'ctb:24'],
  'sutran-sinalizacao-mbft-985': ['resolucoes-contran', 'ctb:80'],
  'sutran-direcao-crimes-transito': ['ctb:291', 'ctb:28'],
  // Leis penais especiais
  'lei-drogas-porte-trafico': ['drogas:28', 'drogas:33'],
  'abuso-autoridade-13869': ['abuso-autoridade:1'],
  'crimes-hediondos-8072': ['hediondos:1'],
  'tortura-racismo-injuria-racial': ['tortura:1', 'racismo:1'],
  'organizacoes-criminosas-12850': ['organizacao-criminosa:1', 'crime-organizado-2026:2'],
  'leg-drogas-11343-tema506': ['drogas:28', 'drogas:33'],
  'leg-hediondos-8072-atualizada': ['hediondos:1', 'crime-organizado-2026:2'],
  'leg-orcrim-12850-lavagem-9613': ['organizacao-criminosa:1', 'lavagem:1'],
  'leg-interceptacao-9296-tortura-9455': ['interceptacao:1', 'tortura:1'],
  'leg-jecrim-9099': ['juizados:60'],
  'leg-eca-ato-infracional-crimes': ['eca:103', 'eca:171', 'eca:225'],
  'leg-idoso-pcd-crimes': ['pessoa-idosa:93', 'pessoa-deficiencia:88'],
  'leg-desarmamento-10826-completo': ['desarmamento:12'],
  'leg-tributarios-consumidor-economica': ['crimes-tributarios:1'],
  'leg-crimes-ciberneticos-provas-digitais': ['cp:154-A', 'marco-civil:10'],
  // Administrativo
  'principios-atos-administrativos': ['cf:37', 'processo-administrativo:2', 'processo-administrativo:53'],
  'improbidade-administrativa-14230': ['improbidade:1'],
  'organizacao-administrativa-indireta': ['cf:37'],
  'responsabilidade-civil-estado': ['cf:37'],
  'agentes-publicos-processo-administrativo': ['processo-administrativo:1', 'licitacoes:1'],
  'adm-organizacao-administrativa': ['cf:37'],
  'adm-agentes-publicos-8112': ['servidores-federais:1', 'cf:37'],
  'adm-bens-publicos-intervencao': ['codigo-civil:98', 'cf:5'],
  'adm-processo-9784-controle-improbidade': ['processo-administrativo:1', 'improbidade:1'],
  'prf-etica-servico-publico': ['cf:37', 'servidores-federais:116'],
  'adm-poderes-policia-servicos-publicos': ['cf:175', 'codigo-tributario:78'],
  'adm-licitacoes-contratos-14133': ['licitacoes:1', 'licitacoes:28', 'licitacoes:74'],
  'etica-decreto-1171-94': ['servidores-federais:116', 'cf:37'],
  'etica-lei-8027-conduta-policial': ['servidores-federais:116', 'acesso-informacao:1'],
  // Direitos humanos
  'tratados-dudh-pacto-san-jose': ['cf:5'],
  'uso-forca-regras-mandela-vulneraveis': ['tortura:1', 'pessoa-deficiencia:1'],
  'dh-teoria-geracoes-cadh': ['cf:4', 'cf:5'],
  'dh-regras-mandela-bangkok-uso-forca': ['lep:40', 'tortura:1'],
  'prf-geopolitica-direitos-rodovias': ['cf:144', 'cp:149', 'cp:149-A'],
  // Execução penal
  'lep-orgaos-classificacao-assistencias': ['lep:1', 'lep:61'],
  'lep-faltas-sancoes-rdd': ['lep:49', 'lep:52'],
  'lep-progressao-remicao-saida': ['lep:112', 'lep:122', 'lep:126'],
  'policia-penal-ma-federal-mandela': ['cf:144', 'legislacao-estadual-ma'],
  'lep-assistencias-trabalho-remicao': ['lep:10', 'lep:28', 'lep:126'],
  'lep-faltas-graves-rdd-sancoes': ['lep:44', 'lep:50', 'lep:52'],
  'lep-orgaos-execucao-incidentes': ['lep:61', 'lep:122', 'lep:180'],
  // Militar
  'estatuto-pmma-6513': ['legislacao-estadual-ma', 'policias-militares:1'],
  'cpm-crime-militar-art9': ['cpm:9'],
  'cpm-crimes-especie': ['cpm:149', 'cpm:187'],
  'cppm-ipm-prisao-militar': ['cppm:7', 'cppm:9', 'cppm:243'],
  'mil-crimes-autoridade-disciplina-servico': ['cpm:149', 'cpm:183'],
  'mil-ipm-prisao-menagem-cppm': ['cppm:9', 'cppm:243', 'cppm:263'],
  'mil-estatuto-pmma-rdpm': ['legislacao-estadual-ma', 'policias-militares:1'],
  'lei-organica-14751-2023': ['policias-militares:1', 'cf:42'],
  'codigo-disciplinar-ceara-13407': ['lei-14751-militares'],
  // Segurança pública e criminologia
  'susp-lei-13675-2018': ['susp:1', 'cf:144'],
  'uso-diferenciado-forca-portaria-4226': ['cp:23', 'cpp:284'],
  // Guardas e legislação municipal
  'estatuto-imperatriz-prazos': ['legislacao-municipal-itz'],
  'provimento-vacancia-estabilidade-1593': ['legislacao-municipal-itz'],
  'regime-disciplinar-pad-imperatriz': ['legislacao-municipal-itz'],
  'lei-organica-imperatriz': ['legislacao-municipal-itz'],
  'itz-carreira-agente-transito-1593': ['legislacao-municipal-itz'],
  'itz-codigo-posturas-poder-policia-municipal': ['legislacao-municipal-itz', 'codigo-tributario:78'],
  'guardas-principios-competencias': ['guardas-municipais:3', 'cf:144'],
  'criacao-investidura-controle-13022': ['guardas-municipais:6'],
  'porte-arma-susp-jurisprudencia-gmi': ['desarmamento:6', 'susp:9', 'guardas-municipais:16'],
  'gmi-stf-re608588-poder-policia-2025': ['cf:144', 'guardas-municipais:4'],
  // Polícias civis
  'estatuto-pcma-8508': ['legislacao-estadual-ma', 'policias-civis:1'],
  'lei-maria-da-penha-desarmamento': ['maria-da-penha:5', 'maria-da-penha:22', 'desarmamento:12'],
  'cadeia-custodia-provas': ['cpp:158-A'],
  'estatuto-servidores-maranhao-6107': ['legislacao-estadual-ma', 'cf:37'],
  'pcma-regime-disciplinar-pad-8508': ['legislacao-estadual-ma'],
  'pcto-estatuto-3461-carreira-unificada': ['legislacao-estadual-to', 'policias-civis:1'],
  'pcto-regime-disciplinar-pad-3461': ['legislacao-estadual-to'],
  'to-lei-1818-provimento-vacancia': ['legislacao-estadual-to'],
  'to-constituicao-seguranca-publica': ['policias-civis:1', 'legislacao-estadual-to'],
  'to-leis-especiais-policia-judiciaria': ['abuso-autoridade:1', 'drogas:28', 'maria-da-penha:5', 'desarmamento:12'],
  // Informática e redação
  'inf-office-calc-navegadores-lgpd': ['lgpd:1'],
  'red-estudo-caso-policial-espelho': ['cpp:6', 'cpp:304'],
  // Defesa civil
  'cbm-salvamento-defesa-civil-12608': ['defesa-civil-12608'],
  // Enfermagem
  'enf-sus-8080-8142-cf': ['sus:1', 'cf:196', 'legislacao-sus-enfermagem'],
  'enf-pnab-esf-vigilancia': ['sus:5'],
  'enf-etica-cofen-7498': ['enfermagem:1', 'legislacao-sus-enfermagem'],
  // Atualização legislativa
  'atual-penal-2025-2026': ['cp:155', 'cp:213', 'cp:121-A'],
  'atual-processo-execucao-especiais-2025-2026': ['lep:112', 'hediondos:1', 'crime-organizado-2026:2'],
  'atual-constituicao-ec142-administrativo-2026': ['cf:144', 'cf:15'],
  // Medicina legal
  'ml-tanatologia-tempo-morte': ['cpp:162'],
  'ml-traumatologia-instrumentos-paf': ['cp:129', 'cpp:158'],
  'ml-sexologia-obstetricia-infanticidio': ['cp:123', 'cp:213'],
  'ml-antropologia-identificacao': ['identificacao-criminal:1'],
  'ml-toxicologia-pericias-documentos': ['cpp:158', 'drogas:50'],
  // Civil e empresarial
  'civ-lindb-pessoas-personalidade': ['codigo-civil:1'],
  'civ-negocio-juridico-prescricao': ['codigo-civil:104', 'codigo-civil:189'],
  'civ-responsabilidade-obrigacoes': ['codigo-civil:186', 'codigo-civil:927'],
  'civ-bens-posse-propriedade': ['codigo-civil:79', 'codigo-civil:1.196', 'codigo-civil:1.228'],
  'emp-nocoes-empresarial': ['codigo-civil:966'],
  // Tributário e financeiro
  'trib-especies-limitacoes': ['cf:145', 'cf:150', 'codigo-tributario:3'],
  'trib-obrigacao-credito-ctn': ['codigo-tributario:113', 'codigo-tributario:142'],
  'fin-orcamento-publico-lrf': ['cf:165', 'responsabilidade-fiscal:1'],
  // Ambiental
  'amb-constituicao-pnma-licenciamento': ['cf:225'],
  'amb-florestal-snuc': ['codigo-florestal:1', 'snuc:1'],
  'amb-crimes-9605-lei-15587': ['crimes-ambientais:1', 'crimes-ambientais:29'],
  // Eleitoral
  'eleit-alistamento-justica-registro': ['codigo-eleitoral:42', 'inelegibilidade:1'],
  'eleit-propaganda-crimes-atuacao-policial': ['codigo-eleitoral:289', 'codigo-eleitoral:236'],
  // Finanças, controle e previdência
  'fin-lei-4320-receita-despesa': ['direito-financeiro:9', 'direito-financeiro:58'],
  'fin-lrf-artigos-1-59': ['responsabilidade-fiscal:1', 'responsabilidade-fiscal:19'],
  'fin-sistemas-10180-mto-conta-unica': ['sistemas-financeiros:1', 'direito-financeiro:56'],
  'cont-publica-mcasp-pcasp-dcasp': ['direito-financeiro:83', 'direito-financeiro:101'],
  'aud-controle-interno-coso-iso31000': ['cf:70', 'cf:74', 'sistemas-financeiros:19'],
  'adm-anticorrupcao-12846-estatais-lindb': ['anticorrupcao:1', 'estatais:1'],
  'prev-seguridade-rgps': ['cf:194', 'cf:201'],
  'prev-rpps-art-40-lei-9717': ['cf:40', 'regimes-proprios:1'],
  'prev-reformas-transicao-ec20-ec103': ['cf:40', 'calculo-aposentadorias:1'],
  'prev-beneficios-calculo-complementar': ['cf:202', 'calculo-aposentadorias:1', 'cf:40'],
  // Atendimento e trabalho
  'adm-atendimento-publico-usuario-13460': ['usuario-servico-publico:1', 'usuario-servico-publico:5'],
  'ctb-registro-licenciamento-remocao-leilao': ['ctb:120', 'ctb:130', 'ctb:271'],
  'ctb-habilitacao-educacao-transito': ['ctb:140', 'ctb:74'],
  // Educação, psicologia e serviço social
  'edu-ldb-direito-organizacao': ['ldb:1', 'cf:205'],
  'edu-ppp-gestao-equipe-multiprofissional': ['ldb:12', 'psicologia-escola:1'],
  'edu-inclusiva-especial-aee': ['ldb:58', 'cf:208'],
  'edu-violencia-escolar-bullying-14811': ['violencia-escolar:1', 'cp:146-A'],
  'edu-rede-protecao-cras-creas-caps-tutelar': ['eca:131', 'eca:13'],
  'psi-escolar-atuacao-institucional': ['psicologia-escola:1', 'ldb:12'],
  'ss-lei-8662-regulamentacao': ['servico-social:1', 'servico-social:4'],
  'ss-politica-educacao-atuacao': ['psicologia-escola:1', 'servico-social:4'],
};

export interface RefLei {
  id: string;
  artigo?: string;
}

export function leisDaAula(aulaId: string | undefined): RefLei[] {
  return ((aulaId && LEIS_POR_AULA[aulaId]) || []).map((ref) => {
    const [id, artigo] = ref.split(':');
    return artigo ? { id, artigo } : { id };
  });
}
