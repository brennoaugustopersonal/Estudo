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
      '1. Hierarquia da Sinalização e Recusa de Assinatura: Conforme o Art. 89 do CTB, as ordens do agente de trânsito ocupam o topo da hierarquia viária, prevalecendo sobre as indicações do semáforo, placas e normas gerais. A recusa do infrator em assinar o AIT não invalida o auto (Art. 280 CTB), bastando ao agente consignar o fato; quando presente, a assinatura vale apenas como ciência (não confissão).\n\n2. Decadência do AIT: Nos termos do Art. 281, § 1º, II do CTB e da Resolução CONTRAN nº 918/2022, não sendo expedida a Notificação de Autuação no prazo máximo de 30 dias da infração, o auto deve ser arquivado e seu registro julgado insubsistente (nulidade formal por decadência).\n\n3. Art. 22 vs Art. 24 CTB: Embora a SUTRAN tenha plena competência para engenharia/sinalização urbana (faixa de pedestres) e fiscalização concorrente de infrações de circulação/segurança viária (Lei nº 14.599/2023), permanecem sob competência do DETRAN (Art. 22) o registro, licenciamento (CRLV), vistoria, formação de condutores, suspensão por acúmulo de pontos e cassação da CNH. O Município só pode aplicar a suspensão quando ela é prevista de forma específica para a infração que autuou (Art. 24, XXII, e Art. 261, § 10).',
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
      'Mostre passo a passo a fórmula V ÷ (T × 3), a substituição dos valores e a unidade do resultado.',
      'Nunca escreva que o Técnico descarta vacinas sozinho — sempre segregar, identificar e notificar o Enfermeiro/Coordenação!',
    ],
  },
  {
    id: 'discursiva-tec-enf-02',
    concursoId: 'tec-enfermagem-imperatriz',
    titulo: 'Estudo de Caso: medicação no paciente errado, evento adverso e limites do Técnico',
    contextoCasoPratico:
      'No pronto atendimento, dois pacientes de sobrenome igual estão em leitos vizinhos. Um técnico de enfermagem, chamado às pressas, chama pelo sobrenome, recebe um "sim" e administra dipirona por via intravenosa. Não confere a pulseira nem a prescrição. O medicamento era do paciente ao lado. Quem o recebeu tem alergia à dipirona registrada no prontuário e, em minutos, apresenta placas pelo corpo, falta de ar e queda da pressão. Um colega sugere "não anotar nada, porque ele já está sendo tratado".',
    perguntaComando:
      'Em até 30 linhas, responda: (1) quais conferências falharam e como identificar corretamente o paciente; (2) se o ocorrido é quase-erro, incidente sem dano ou evento adverso, e o que o técnico deve fazer de imediato; e (3) o que fazer quanto ao registro, à notificação e à sugestão do colega, à luz da Lei nº 7.498/1986 e do Código de Ética da Enfermagem.',
    padraoRespostaOficial:
      '1. Falhou a identificação do paciente, primeira das metas de segurança. A conferência exige ao menos dois identificadores, como nome completo e data de nascimento, comparados com a pulseira e com a prescrição. Pedir que a própria pessoa diga o nome é mais seguro do que perguntar se é ela. Falharam também o medicamento certo para aquele paciente e a checagem de alergias antes da administração.\n\n2. Houve dano, portanto é evento adverso. Quase-erro é a falha que não chega ao paciente; incidente sem dano o alcança, mas não causa lesão. Placas pelo corpo, falta de ar e queda da pressão logo após o medicamento indicam anafilaxia, que é emergência. O técnico interrompe a administração, não deixa o paciente sozinho, chama de imediato o enfermeiro e o médico, mantém o acesso venoso, monitora os sinais vitais, oferece oxigênio conforme o protocolo e deixa pronto o material de emergência. A adrenalina intramuscular é o tratamento de primeira escolha e é aplicada por prescrição ou protocolo da unidade.\n\n3. O fato deve ser registrado no prontuário, de forma objetiva e com horário, e comunicado ao enfermeiro. A notificação vai ao Núcleo de Segurança do Paciente, previsto na RDC Anvisa nº 36/2013, e serve para corrigir o processo, não para esconder ou só punir. A sugestão do colega é inaceitável: omitir o registro fere o Código de Ética (Resolução Cofen nº 564/2017) e põe o paciente em novo risco. Pela Lei nº 7.498/1986, o técnico executa ações assistenciais, exceto as privativas do enfermeiro (art. 12), sempre sob orientação e supervisão do enfermeiro (art. 15).',
    criteriosAvaliacao: [
      { criterio: 'Identificação do paciente e conferências', pesoMaximo: 6, descricao: 'Dois identificadores, pulseira, prescrição e alergias.' },
      { criterio: 'Classificação do evento e conduta imediata', pesoMaximo: 7, descricao: 'Evento adverso, suspeita de anafilaxia, interrupção, chamado da equipe e monitoramento.' },
      { criterio: 'Registro, notificação e limites legais', pesoMaximo: 5, descricao: 'Prontuário, Núcleo de Segurança do Paciente e arts. 12 e 15 da Lei nº 7.498/1986.' },
      { criterio: 'Clareza e norma-padrão', pesoMaximo: 2, descricao: 'Texto objetivo, na ordem das perguntas.' },
    ],
    dicasRedacaoBanca: [
      'Defina os três tipos de incidente em uma frase cada e só depois classifique o caso.',
      'Não escreva que o técnico prescreve ou decide sozinho a adrenalina: ele aciona a equipe e aplica conforme prescrição ou protocolo.',
    ],
  },
  {
    id: 'discursiva-tec-enf-03',
    concursoId: 'tec-enfermagem-imperatriz',
    titulo: 'Estudo de Caso: insulina, hipoglicemia e acidente com agulha',
    contextoCasoPratico:
      'Na unidade básica, uma técnica de enfermagem deve aplicar 30 UI de insulina NPH (frasco de 100 UI por mL) em paciente que está sem comer desde a noite anterior. Antes da aplicação, ele fica pálido, sua frio e treme, mas está consciente e engole bem. A glicemia capilar marca 52 mg/dL. Mais tarde, ao terminar outra aplicação, a profissional reencapa a agulha, perfura o dedo e pensa em não avisar, porque "o paciente parece saudável".',
    perguntaComando:
      'Em até 30 linhas, responda: (1) qual volume corresponde a 30 UI e em que via a insulina NPH é aplicada; (2) qual é a conduta diante da glicemia de 52 mg/dL; e (3) qual norma foi descumprida no reencape e quais são as providências depois do acidente.',
    padraoRespostaOficial:
      '1. O frasco tem 100 UI em 1 mL. Logo, 30 ÷ 100 = 0,3 mL. A insulina NPH é aplicada por via subcutânea, com rodízio dos locais, e nunca por via intravenosa.\n\n2. Glicemia abaixo de 70 mg/dL é hipoglicemia. A insulina não deve ser aplicada naquele momento: a técnica suspende a aplicação e comunica o enfermeiro. Como o paciente está consciente e engole bem, oferecem-se cerca de 15 g de carboidrato de absorção rápida, por exemplo, uma colher de sopa de açúcar em água, e repete-se a glicemia em 15 minutos. Se continuar baixa, repete-se a oferta. Depois da melhora, ele faz um lanche. Se estivesse inconsciente ou sem engolir, nada seria dado pela boca, e a equipe trataria com glicose por prescrição ou protocolo. Tudo é registrado.\n\n3. A NR-32 veda o reencape e a desconexão manual de agulhas. O descarte é imediato, no coletor rígido, por quem usou o material. Depois do acidente, lava-se o local com água e sabão, sem espremer nem usar produto irritante. A profissional comunica a chefia e procura atendimento logo, pois a profilaxia contra o HIV deve começar o quanto antes, de preferência nas primeiras 2 horas e no máximo em 72 horas. Avaliam-se também as hepatites B e C e a situação vacinal, com testagem da pessoa-fonte, se ela consentir. A aparência saudável não exclui infecção. O acidente é notificado e, quando a trabalhadora é segurada do INSS, gera a Comunicação de Acidente de Trabalho.',
    criteriosAvaliacao: [
      { criterio: 'Cálculo e via de administração', pesoMaximo: 5, descricao: '0,3 mL, via subcutânea e rodízio dos locais.' },
      { criterio: 'Hipoglicemia', pesoMaximo: 6, descricao: 'Suspender a insulina, 15 g de carboidrato, nova medida em 15 minutos e comunicação.' },
      { criterio: 'NR-32 e conduta após o acidente', pesoMaximo: 7, descricao: 'Vedação do reencape, limpeza, notificação e profilaxia em até 72 horas.' },
      { criterio: 'Clareza e norma-padrão', pesoMaximo: 2, descricao: 'Texto objetivo, na ordem das perguntas.' },
    ],
    dicasRedacaoBanca: [
      'Mostre a conta: 100 UI estão em 1 mL, então 30 UI estão em 0,3 mL.',
      'Separe quem está consciente de quem não engole: a conduta muda, e a resposta precisa mostrar essa diferença.',
    ],
  },
];
