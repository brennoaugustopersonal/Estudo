import type { ProvaDiscursivaCaso } from './discursivas';

export const CASOS_DISCURSIVOS_SUTRAN_ENFERMAGEM: ProvaDiscursivaCaso[] = [
  {
    id: 'discursiva-detran-sutran-01',
    concursoId: 'detran-sutran',
    titulo: 'Estudo de Caso: Divisão Art. 22 vs Art. 24, Autuação Eletrônica & Recurso Administrativo',
    contextoCasoPratico:
      'Em uma avenida arterial de grande fluxo urbano em Imperatriz/MA, um município integrado ao SNT (SUTRAN) instalou faixa de pedestres elevada e fiscalizou condutor que avançou sinal vermelho mesmo após gesto manual de parada do agente. O condutor recusou-se a assinar o Auto de Infração de Trânsito (AIT) alegando nulidade e requereu cancelamento porque a Notificação de Autuação foi expedida 42 dias após a infração. Paralelamente, o órgão municipal anunciou que passaria a suspender carteiras de habilitação e emitir novos CRLVs sem participação do DETRAN.',
    perguntaComando:
      'Na condição de Agente e Fiscal de Trânsito, elabore parecer técnico fundamentado respondendo:\n1. A ordem do agente sobrepõe-se ao semáforo (Art. 89 CTB)? A recusa de assinatura invalida o AIT?\n2. Qual é o efeito jurídico da expedição da Notificação de Autuação após 42 dias (Art. 281 CTB / Res. 918/22)?\n3. O município/SUTRAN pode suspender CNH e emitir CRLV sem o DETRAN (Art. 22 vs Art. 24 CTB + Lei 14.599/23)?',
    padraoRespostaOficial:
      '1. Hierarquia da Sinalização e Recusa de Assinatura: Conforme o Art. 89 do CTB, as ordens do agente de trânsito ocupam o topo da hierarquia viária, prevalecendo sobre as indicações do semáforo, placas e normas gerais. A recusa do infrator em assinar o AIT não invalida o auto (Art. 280 CTB), bastando ao agente consignar o fato; quando presente, a assinatura vale apenas como ciência (não confissão).\n\n2. Decadência do AIT: Nos termos do Art. 281, § 1º, II do CTB e da Resolução CONTRAN nº 918/2022, não sendo expedida a Notificação de Autuação no prazo máximo de 30 dias da infração, o auto deve ser arquivado e seu registro julgado insubsistente (nulidade formal por decadência).\n\n3. Art. 22 vs Art. 24 CTB: Embora a SUTRAN tenha plena competência para engenharia/sinalização urbana (faixa de pedestres) e fiscalização concorrente de infrações de circulação/segurança viária (Lei nº 14.599/2023), permanecem sob competência do DETRAN (Art. 22) o registro, licenciamento (CRLV), vistoria, formação de condutores e a imposição das penalidades de suspensão e cassação da CNH.',
    criteriosAvaliacao: [
      { criterio: 'Hierarquia Art. 89 e Requisitos do AIT (Art. 280)', pesoMaximo: 6, descricao: 'Explicar prevalência do agente e efeitos da assinatura/recusa.' },
      { criterio: 'Decadência de 30 dias (Art. 281 / Res. 918/22)', pesoMaximo: 7, descricao: 'Identificar obrigatoriedade de expedição da NA em até 30 dias e arquivamento.' },
      { criterio: 'Competências DETRAN (Art. 22) vs SUTRAN (Art. 24 + Lei 14.599/23)', pesoMaximo: 5, descricao: 'Separar engenharia/fiscalização municipal de CNH e CRLV.' },
      { criterio: 'Coesão e Norma Padrão da Língua Portuguesa', pesoMaximo: 2, descricao: 'Clareza técnica, impessoalidade e correção gramatical.' },
    ],
    dicasRedacaoBanca: [
      'Destaque a diferença entre "expedir" a notificação (30 dias) e "receber" no endereço.',
      'Cite expressamente os artigos 22, 24, 89, 280 e 281 do CTB.',
    ],
  },
  {
    id: 'discursiva-tec-enf-01',
    concursoId: 'tec-enfermagem-imperatriz',
    titulo: 'Estudo de Caso Clínico: Biossegurança, PNI, Cálculo de Soroterapia & Ética COFEN',
    contextoCasoPratico:
      'Durante plantão em Unidade de Saúde de Imperatriz (SEMUS-ITZ), um Técnico de Enfermagem é escalado para: (1) acolher paciente com suspeita de tuberculose pulmonar bacilífera que será encaminhado ao exame radiológico; (2) conferir a temperatura da câmara fria da sala de vacinas, que marcou +11 °C após oscilação elétrica; e (3) preparar a infusão de 500 mL de SF 0,9% para correr em 4 horas (macrogotas/min).',
    perguntaComando:
      'Redija orientação técnica objetiva abordando:\n1. Qual precaução adicional e quais máscaras devem ser usadas pelo profissional e pelo paciente durante o transporte?\n2. A temperatura de +11 °C na sala de vacinas está adequada segundo o PNI? Qual a faixa obrigatória e a conduta imediata?\n3. Demonstre o cálculo exato do gotejamento em macrogotas/min e microgotas/min.',
    padraoRespostaOficial:
      '1. Precaução para Aerossóis: Diante da suspeita de tuberculose pulmonar bacilífera, impõe-se precaução respiratória para AEROSSÓIS. O profissional de enfermagem deve utilizar máscara N95/PFF2 (vedação facial) e o paciente deve utilizar máscara CIRÚRGICA durante todo o transporte fora do quarto privativo com pressão negativa.\n\n2. Rede de Frio PNI: A temperatura de +11 °C está INADEQUADA e configura excursão térmica. A faixa obrigatória na sala local (UBS) é rigorosamente de +2 °C a +8 °C (ideal +5 °C). Deve-se manter a porta fechada, segregar imediatamente os imunobiológicos como "sob suspeita" (não descartar por conta própria nem aplicar!), comunicar ao Enfermeiro/Coordenação de Imunização e preencher formulário de notificação de alteração de temperatura para análise técnica.\n\n3. Cálculo de Gotejamento: Macrogotas/min = Volume ÷ (Tempo em h × 3) = 500 ÷ (4 × 3) = 500 ÷ 12 = 41,66 ≈ 42 macrogotas/min. Microgotas/min = Volume ÷ Tempo em h = 500 ÷ 4 = 125 microgotas/min (equivalente a 3× o valor em macrogotas).',
    criteriosAvaliacao: [
      { criterio: 'Biossegurança e Precaução para Aerossóis (N95 vs Cirúrgica)', pesoMaximo: 6, descricao: 'Diferenciar EPI do profissional e proteção de transporte do paciente.' },
      { criterio: 'Rede de Frio PNI (+2 °C a +8 °C) e Conduta de Excursão', pesoMaximo: 6, descricao: 'Indicar faixa correta e bloqueio preventivo sem descarte precipitado.' },
      { criterio: 'Exatidão Matemática (42 macrogotas/min e 125 microgotas/min)', pesoMaximo: 6, descricao: 'Apresentar fórmulas e arredondamento correto.' },
      { criterio: 'Clareza Clínica e Norma Culta', pesoMaximo: 2, descricao: 'Redação técnica objetiva e organizada em parágrafos.' },
    ],
    dicasRedacaoBanca: [
      'Mostre passo a passo a fórmula V ÷ (T × 3) para assegurar pontuação integral no cálculo.',
      'Nunca escreva que o Técnico descarta vacinas sozinho — sempre segregar, identificar e notificar o Enfermeiro/Coordenação!',
    ],
  },
];
