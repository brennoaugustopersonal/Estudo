import { Concurso, TopicoEdital } from '../types';
import { aplicarDisciplinasExtrasEditais } from './editaisExpansaoCompleta';

/**
 * Expansão equilibrada dos Editais Verticalizados das 8 carreiras.
 * Adiciona tópicos complementares reais (sem duplicar IDs existentes) e reforça
 * o detalhamento programático de PC-TO, GMI, SETRAN-ITZ, TRÂNSITO-BR, PMMA, POL-PENAL e PF/PRF.
 */
const TOPICOS_EXTRAS_POR_DISCIPLINA: Record<string, Record<string, TopicoEdital[]>> = {
  'pcto-investigador': {
    informatica: [
      {
        id: 'pcto-info-forense-evidencia',
        nome: '4. Computação Forense, Metadados, Hash & Crimes Cibernéticos (Lei 12.737/12 & 14.155/21)',
        subitens: [
          'Coleta e preservação de evidências digitais (cadeia de custódia lógica e imagem bit-a-bit)',
          'Funções hash (SHA-256) para garantia de integridade e não repúdio de provas digitais',
          'Invasão de dispositivo informático (art. 154-A CP) e fraude eletrônica (art. 171 §2º-A CP)',
          'Governança e boas práticas de segurança da informação (ISO/IEC 27001 e 27002)',
        ],
        incidenciaHistorica: 22.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Informática tem 17 questões na PC-TO e une segurança cibernética à investigação policial.',
        teoriaModuloId: 'ti-avancada-pf',
        teoriaTopicoId: 'pf-auditoria-sistemas-governanca-forense',
        questoesDisciplinaId: 'ti-avancada-pf',
      },
    ],
    'geohistoria-tocantins': [
      {
        id: 'pcto-to-sociedade-cultura',
        nome: '3. Formação Social, Povos Indígenas, Patrimônio Cultural & Demografia do Tocantins',
        subitens: [
          'Terras indígenas (Xerente, Karajá/Iny, Apinajé, Krahô, Javaé) e comunidades quilombolas (Kalunga/Mumbuca)',
          'Manifestações culturais tocantinenses (Festa do Divino, Cavalhadas, artesanato em capim-dourado)',
          'Rede urbana estadual: Palmas (capital planejada), Araguaína, Gurupi, Porto Nacional e Paraíso do TO',
        ],
        incidenciaHistorica: 35.0,
        prioridadeEstudo: 'Média',
        projecaoCobranca: 'Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Questões regionais do CEBRASPE frequentemente articulam cultura, povos tradicionais e urbanização.',
        teoriaModuloId: 'historia-geo-tocantins',
        teoriaTopicoId: 'to-sociedade-cultura-povos-indigenas',
        questoesDisciplinaId: 'geohistoria-tocantins',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
    ],
    'legislacao-pcto': [
      {
        id: 'pcto-estatuto-pad-1818',
        nome: '3. Regime Disciplinar PC-TO (Lei nº 3.461/19), PAD & Lei Civil TO nº 1.818/2007',
        subitens: [
          'Transgressões leves, médias e graves, sanções (repreensão, suspensão, demissão) e competências',
          'Sindicância, Processo Administrativo Disciplinar (PAD) e garantias de ampla defesa/contraditório',
          'Aplicação subsidiária da Lei nº 1.818/2007 (posse, exercício, licenças e vacância) e Lei Orgânica 14.735/23',
        ],
        incidenciaHistorica: 45.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Diferencia quem domina o regime específico do Tocantins (não confundir com leis de MA ou 8.112).',
        teoriaModuloId: 'estatuto-pcto-leis-estaduais',
        teoriaTopicoId: 'pcto-regime-disciplinar-pad-3461',
        questoesDisciplinaId: 'estatuto-pcto',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
    ],
  },
  'gmi-imperatriz': {
    'especifica-gmi': [
      {
        id: 'gmi-uso-forca-dh',
        nome: '3. Uso Progressivo da Força (Lei nº 13.060/14) & Proteção à Mulher (Maria da Penha)',
        subitens: [
          'Instrumentos de menor potencial ofensivo e princípios (legalidade, necessidade, proporcionalidade)',
          'Atuação preventiva da Patrulha Maria da Penha e art. 12-C (afastamento imediato do agressor)',
          'Integração comunitária, prevenção primária e vedação ao uso de arma contra pessoa em fuga desarmada',
        ],
        incidenciaHistorica: 22.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Prática operacional central da Guarda Municipal de Imperatriz.',
        teoriaModuloId: 'direitos-humanos-completo',
        teoriaTopicoId: 'uso-forca-regras-mandela-vulneraveis',
        questoesDisciplinaId: 'direitos-humanos',
      },
    ],
    'legislacao-imperatriz': [
      {
        id: 'gmi-posturas-urbanismo',
        nome: '3. Código de Posturas, Bens Públicos Municipais & Licitações Locais (Noções)',
        subitens: [
          'Uso regular de praças, mercados públicos, sossego urbano e poluição sonora',
          'Atributos do poder de polícia municipal (discricionariedade, autoexecutoriedade e coercibilidade)',
          'Acesso à informação pública (Lei 12.527/11) e ética no serviço público municipal',
        ],
        incidenciaHistorica: 18.0,
        prioridadeEstudo: 'Média',
        projecaoCobranca: 'Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Complementa o núcleo municipal de Imperatriz cobrado pela FSADU.',
        teoriaModuloId: 'legislacao-municipal-imperatriz',
        teoriaTopicoId: 'itz-codigo-posturas-poder-policia-municipal',
        questoesDisciplinaId: 'legislacao-imperatriz',
        leiSecaDiplomaId: 'legislacao-municipal-itz',
      },
    ],
  },
  'transito-imperatriz': {
    'ctb-especifica': [
      {
        id: 'setran-sinalizacao-engenharia',
        nome: '4. Sinalização Viária, Educação para o Trânsito & Ordem de Prevalência (Art. 89 CTB)',
        subitens: [
          'Hierarquia da sinalização: ordens do agente > semáforo > placas/demais sinais',
          'Sinalização vertical (regulamentação, advertência, indicação), horizontal e dispositivos auxiliares',
          'Campanhas educativas obrigatórias, engenharia de tráfego e competência municipal (Art. 24 CTB)',
        ],
        incidenciaHistorica: 24.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Ordem de prevalência e classes de placas aparecem em quase todo edital municipal de trânsito.',
        teoriaModuloId: 'ctb-legislacao-transito',
        teoriaTopicoId: 'sinalizacao-transito-ordem-prevalencia',
        questoesDisciplinaId: 'ctb-especifica',
        leiSecaDiplomaId: 'ctb-lei-9503',
      },
      {
        id: 'setran-resolucoes-contran',
        nome: '5. Resoluções CONTRAN Essenciais (918/22, 985/22 MBFT, 996/23) & Lei 14.599/23',
        subitens: [
          'Notificações, defesa prévia, JARI, CETRAN e efeito suspensivo (Res. 918/2022)',
          'Cicloelétricos, autopropelidos, bicicletas elétricas e regras de circulação (Res. 996/2023)',
          'Fiscalização municipal concorrente e exame toxicológico periódico (Lei nº 14.599/2023)',
        ],
        incidenciaHistorica: 20.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Atualizações de 2022–2023 são recorrentes em provas recentes de agentes viários.',
        teoriaModuloId: 'contran-mbft',
        teoriaTopicoId: 'contran-996-1031-mobilidade-alcoolemia',
        questoesDisciplinaId: 'contran-mbft',
        leiSecaDiplomaId: 'resolucoes-contran',
      },
    ],
  },
  'transito-nacional': {
    'ctb-especifica': [
      {
        id: 'trans-br-prf-fisica',
        nome: '4. Física Aplicada a Sinistros de Trânsito & Cinemática (Padrão PRF)',
        subitens: [
          'Movimento uniforme (MU), uniformemente variado (MUV), desaceleração e distância de frenagem',
          'Conservação da quantidade de movimento (colisões elásticas e inelásticas) e impulso',
          'Energia cinética (E = mv²/2), atrito pneu-asfalto e leitura técnica de marcas de frenagem',
        ],
        incidenciaHistorica: 22.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Diferencial da PRF integrado à trilha nacional de trânsito.',
        teoriaModuloId: 'contran-mbft',
        teoriaTopicoId: 'prf-fisica-veicular-cinematica',
        questoesDisciplinaId: 'contran-mbft',
      },
    ],
    'contran-mbft': [
      {
        id: 'trans-br-prf-direitos-etica',
        nome: '4. Ética no Serviço Público, Geopolítica Brasileira & Atualidades Viárias (PRF)',
        subitens: [
          'Decreto nº 1.171/1994 (Código de Ética Profissional do Servidor Público Civil Federal)',
          'Integração rodoviária nacional, corredores logísticos, fronteiras e segurança viária',
          'Resolução CONTRAN nº 1.031/2025 e atualização do Manual Brasileiro de Fiscalização (MBFT)',
        ],
        incidenciaHistorica: 18.0,
        prioridadeEstudo: 'Média',
        projecaoCobranca: 'Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Alinha o edital TRÂNSITO-BR ao escopo completo de PRF + DETRANs.',
        teoriaModuloId: 'direito-administrativo-completo',
        teoriaTopicoId: 'prf-etica-servico-publico',
        questoesDisciplinaId: 'dir-administrativo',
      },
    ],
  },
  'pmma-soldado': {
    'direito-militar': [
      {
        id: 'pmma-crimes-militares-especie',
        nome: '4. Crimes Militares em Espécie (Motim, Revolta, Deserção, Abandono de Posto)',
        subitens: [
          'Insubordinação, recusa de obediência, motim vs. revolta (uso de armas)',
          'Deserção (mais de 8 dias de ausência injustificada) e abandono de posto',
          'Competência da Justiça Militar Estadual (Art. 125 §4º CF) e Tribunal do Júri em doloso contra a vida de civil',
        ],
        incidenciaHistorica: 32.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Crimes propriamente militares são campeões em provas de Polícia Militar.',
        teoriaModuloId: 'direito-militar',
        teoriaTopicoId: 'cpm-crime-militar-art9',
        questoesDisciplinaId: 'direito-militar',
        leiSecaDiplomaId: 'cpm-cppm',
      },
      {
        id: 'pmma-dh-abuso-abordagem',
        nome: '5. Abuso de Autoridade (13.869/19), Uso da Força & Busca Pessoal (Art. 244 CPP)',
        subitens: [
          'Fundada suspeita objetiva na busca pessoal/veicular (jurisprudência STJ RHC 158.580)',
          'Uso de algemas (Súmula Vinculante 11 STF) e crimes de abuso em abordagem ostensiva',
          'Integração entre Polícia Ostensiva (PM) e Polícia Judiciária (PC) na preservação do local de crime',
        ],
        incidenciaHistorica: 24.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Conecta o cotidiano do Soldado PM às jurisprudências mais cobradas.',
        teoriaModuloId: 'legislacao-penal-extravagante',
        teoriaTopicoId: 'abuso-autoridade-13869',
        questoesDisciplinaId: 'legislacao-especial',
        leiSecaDiplomaId: 'abuso-autoridade-13869',
      },
    ],
  },
  'policia-penal': {
    'execucao-penal': [
      {
        id: 'pp-lei-14843-saidas-criminologico',
        nome: '5. Atualizações da LEP (Lei nº 14.843/2024): Saída Temporária & Exame Criminológico',
        subitens: [
          'Restrição da saída temporária (apenas estudo, vedada visita à família/convívio em regra)',
          'Retorno da obrigatoriedade do exame criminológico para progressão de regime',
          'Monitoração eletrônica, trabalho prisional (remição 3:1) e estudo (remição 12h:1d)',
        ],
        incidenciaHistorica: 30.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'A Lei nº 14.843/2024 é a atualização mais quente para Polícias Penais 2025–2027.',
        teoriaModuloId: 'execucao-penal',
        teoriaTopicoId: 'lep-progressao-remicao-saida',
        questoesDisciplinaId: 'execucao-penal',
        leiSecaDiplomaId: 'lep-lei-7210',
      },
      {
        id: 'pp-feminicidio-lei-14994-lep',
        nome: '6. Pacote Antifeminicídio (Lei nº 14.994/2024) na Execução Penal',
        subitens: [
          'Vedação a visita íntima/conjugal para condenados por feminicídio ou violência doméstica',
          'Transferência de preso para estabelecimento distante da residência da vítima',
          'Progressão de regime diferenciada (75% para o primário, Lei 15.358/2026) e vedação ao livramento condicional no feminicídio',
        ],
        incidenciaHistorica: 22.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Reforma legal recente com reflexo direto na rotina prisional.',
        teoriaModuloId: 'execucao-penal',
        teoriaTopicoId: 'lep-faltas-sancoes-rdd',
        questoesDisciplinaId: 'execucao-penal',
        leiSecaDiplomaId: 'lep-lei-7210',
      },
    ],
  },
  'pf-agente': {
    'ti-avancada-pf': [
      {
        id: 'pf-ti-governanca-forense',
        nome: '4. Computação Forense, Governança de TI (COBIT/ITIL), ISO 27001/27002 & Blockchain',
        subitens: [
          'Aquisição forense bit-a-bit, cadeia de custódia digital, hash criptográfico e análise de logs',
          'Governança COBIT 2019 vs. Gerenciamento de Serviços ITIL v4 e gestão de riscos (ISO 27005)',
          'Criptomoedas, rastreabilidade on-chain (lavagem de dinheiro), Cloud (Zero Trust) e APIs REST',
        ],
        incidenciaHistorica: 24.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Muito Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Tópicos frequentes nas provas recentes da PF para investigação cibernética.',
        teoriaModuloId: 'ti-avancada-pf',
        teoriaTopicoId: 'pf-auditoria-sistemas-governanca-forense',
        questoesDisciplinaId: 'ti-avancada-pf',
      },
    ],
    portugues: [
      {
        id: 'pf-lingua-estrangeira-const109',
        nome: '5. Língua Estrangeira Funcional (Leitura Técnica), Competência Federal (Art. 109) & Direitos Humanos',
        subitens: [
          'Estratégias de compreensão textual (skimming/scanning) em relatórios técnicos internacionais',
          'Competência penal da Justiça Federal (Art. 109 CF — Súmulas 42, 73, 122, 140 STJ)',
          'Cooperação jurídica internacional, extradição, expulsão e Lei de Migração (Lei 13.445/17)',
        ],
        incidenciaHistorica: 20.0,
        prioridadeEstudo: 'Alta',
        projecaoCobranca: 'Alta',
        grauConfianca: 'Alto (amostra robusta)',
        justificativaPrioridade: 'Completa o quadro de matérias diferenciais do Bloco I da Polícia Federal.',
        teoriaModuloId: 'direito-constitucional-seguranca',
        teoriaTopicoId: 'pf-competencias-federais-109',
        questoesDisciplinaId: 'constitucional',
        leiSecaDiplomaId: 'cf88-seguranca',
      },
    ],
  },
};

export function aplicarExpansaoEditais(concursos: Concurso[]): Concurso[] {
  const comTopicosExtras = concursos.map((concurso) => {
    const extrasDoConcurso = TOPICOS_EXTRAS_POR_DISCIPLINA[concurso.id];
    if (!extrasDoConcurso) return concurso;

    return {
      ...concurso,
      disciplinas: concurso.disciplinas.map((disc) => {
        const extras = extrasDoConcurso[disc.id];
        if (!extras || extras.length === 0) return disc;
        const idsExistentes = new Set(disc.topicos.map((t) => t.id));
        const novos = extras.filter((t) => !idsExistentes.has(t.id));
        if (novos.length === 0) return disc;
        return {
          ...disc,
          topicos: [...disc.topicos, ...novos],
        };
      }),
    };
  });
  return aplicarDisciplinasExtrasEditais(comTopicosExtras);
}
