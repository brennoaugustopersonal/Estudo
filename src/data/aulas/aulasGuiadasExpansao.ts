export interface AulaGuiadaSecao {
  titulo: string;
  resumo: string;
  pontosChave: string[];
  tabela?: {
    colunas: string[];
    linhas: string[][];
  };
  pegadinha: string;
}

export interface AulaGuiadaFlashcard {
  pergunta: string;
  resposta: string;
  regra: string;
}

export interface AulaGuiadaExpansao {
  id: string;
  chaveAba: 'cadeia-custodia' | 'sql-seguranca' | 'fisica-transito';
  rotuloAba: string;
  disciplina: string;
  focoCarreiras: string;
  titulo: string;
  subtitulo: string;
  xp: number;
  secoes: AulaGuiadaSecao[];
  checklistPratico: string[];
  flashcards: AulaGuiadaFlashcard[];
}

export const AULAS_GUIADAS_EXPANSAO: AulaGuiadaExpansao[] = [
  {
    id: 'aula-cadeia-custodia-158a-f',
    chaveAba: 'cadeia-custodia',
    rotuloAba: 'Cadeia de Custódia (CPP 158-A–F)',
    disciplina: 'Direito Processual Penal & Forense',
    focoCarreiras: 'PC-TO · PCMA · PF · Polícia Penal',
    titulo: 'Cadeia de Custódia na Prática Policial: 10 Etapas, Hash Digital & Quebra da Prova',
    subtitulo: 'Domine os arts. 158-A a 158-F do CPP (Pacote Anticrime), a distinção entre vestígio e prova, o papel do primeiro policial e as consequências da quebra.',
    xp: 80,
    secoes: [
      {
        titulo: '1. Marco Inicial e Regra de Ouro (Art. 158-A)',
        resumo:
          'A cadeia de custódia é o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes, rastreando sua posse e manuseio do reconhecimento até o descarte.',
        pontosChave: [
          'Início (§ 1º): ocorre na PRESERVAÇÃO do local de crime ou em procedimentos policiais/periciais que detectem vestígio — jamais apenas no laboratório!',
          'Agente público responsável (§ 2º): quem reconhecer um elemento como de potencial interesse para a produção da prova pericial fica responsável por sua preservação.',
          'Vestígio (§ 3º): todo objeto ou material bruto, visível ou latente, constatado ou recolhido, que se relaciona à infração penal.',
        ],
        pegadinha:
          'As bancas afirmam que a cadeia de custódia começa apenas quando o perito criminal recebe o material na Central de Custódia. ERRADO! Começa já na preservação do local.',
      },
      {
        titulo: '2. As 10 Etapas Cronológicas (Art. 158-B) — Ordem Exata',
        resumo:
          'Decore a sequência literal e a definição de cada etapa do art. 158-B do CPP. A divisão em fase externa e interna é didática: não está na lei.',
        pontosChave: [
          'Fase externa (do local até a perícia): 1. Reconhecimento → 2. Isolamento → 3. Fixação → 4. Coleta → 5. Acondicionamento → 6. Transporte.',
          'Fase interna (no órgão pericial): 7. Recebimento → 8. Processamento → 9. Armazenamento → 10. Descarte.',
          'Coleta (art. 158-C): deve ser feita preferencialmente por perito oficial, que dará encaminhamento à Central de Custódia.',
        ],
        tabela: {
          colunas: ['Ordem', 'Etapa', 'Ação Prática / Objetivo', 'Ponto Cobrado em Prova'],
          linhas: [
            ['1–3', 'Reconhecimento, Isolamento e Fixação', 'Identificar vestígio, evitar contaminação e fotografar/croqui', 'Fixação registra o estado original'],
            ['4–6', 'Coleta, Acondicionamento e Transporte', 'Recolher, lacrar individualmente e transferir em segurança', 'Lacre inviolável numerado (art. 158-D)'],
            ['7–8', 'Recebimento e Processamento', 'Transferência formal com protocolo e exame pericial', 'Número do procedimento + data/hora'],
            ['9–10', 'Armazenamento e Descarte', 'Guardar para contraperícia e, ao final, liberar o vestígio', 'Autorização judicial quando pertinente, e não sempre'],
          ],
        },
        pegadinha:
          'Rompimento do lacre (art. 158-D, § 3º): o recipiente só pode ser aberto pelo perito que vai fazer a análise e, motivadamente, por pessoa autorizada. Cada rompimento vai para a ficha de acompanhamento do vestígio (§ 4º), e o lacre rompido fica dentro do novo recipiente (§ 5º).',
      },
      {
        titulo: '3. Cadeia de Custódia Digital & Quebra (STJ)',
        resumo:
          'Em provas digitais (PC-TO, PCMA e PF), a ausência de preservação física exige mecanismos matemáticos de auditoria como o hash SHA-256.',
        pontosChave: [
          'Hash criptográfico (SHA-256): gera resumo único e irreversível (efeito avalanche — 1 bit alterado muda todo o hash).',
          'Espelhamento forense (bit-a-bit): analisa-se a cópia verificada por hash, mantendo a mídia original lacrada em cofre ou Faraday bag.',
          'Quebra da cadeia de custódia (STJ): não gera necessariamente nulidade automática absoluta em todo caso, mas compromete a confiabilidade/valoração da prova caso ausente comprovação de mesmidade e integridade.',
        ],
        pegadinha:
          'Confundir criptografia reversível (confidencialidade) com função hash (integridade e auditabilidade unidirecional).',
      },
    ],
    checklistPratico: [
      'Sei citar em ordem as 10 etapas: R-I-F-C-A-T-R-P-A-D (Reconhecer, Isolar, Fixar, Coletar, Acondicionar, Transportar, Receber, Processar, Armazenar, Descartar).',
      'Diferencio preservação inicial (primeiro policial na cena) de coleta pericial preferencial (art. 158-C).',
      'Sei que o descarte respeita a legislação e só depende de autorização judicial quando pertinente (art. 158-B, X).',
    ],
    flashcards: [
      {
        pergunta: 'Quando se inicia oficialmente a cadeia de custódia segundo o art. 158-A, § 1º, do CPP?',
        resposta: 'Na preservação do local de crime ou em procedimentos policiais/periciais em que seja detectada a existência de vestígio.',
        regra: 'Nasce na cena do crime, nunca apenas na perícia!',
      },
      {
        pergunta: 'Qual a finalidade do hash SHA-256 na extração de celular apreendido?',
        resposta: 'Garantir INTEGRIDADE e auditabilidade: qualquer alteração de 1 único bit gera outro hash totalmente distinto.',
        regra: 'Hash = integridade (não confidencialidade).',
      },
      {
        pergunta: 'Quais são as 6 primeiras etapas da cadeia de custódia, na ordem (a chamada fase externa)?',
        resposta: 'Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento e Transporte.',
        regra: 'Mnemônico: R-I-F-C-A-T.',
      },
    ],
  },
  {
    id: 'aula-sql-seguranca-cibernetica',
    chaveAba: 'sql-seguranca',
    rotuloAba: 'SQL, Redes & Segurança (PF / PC-TO)',
    disciplina: 'Informática & Tecnologia da Informação',
    focoCarreiras: 'PC-TO · PF (Bloco II) · PCMA',
    titulo: 'SQL, Transações ACID, TCP/IP, Criptografia & OWASP para Concursos',
    subtitulo: 'Roteiro direto dos tópicos de informática e TI cobrados na PC-TO e na Polícia Federal.',
    xp: 85,
    secoes: [
      {
        titulo: '1. SQL Essencial: Ordem Lógica, JOINs & WHERE vs. HAVING',
        resumo:
          'Dois erros derrubam muita gente em SQL: inverter a ordem lógica das cláusulas e filtrar função de agregação dentro do WHERE.',
        pontosChave: [
          'Ordem lógica de execução: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
          'WHERE filtra linhas ANTES do agrupamento; HAVING filtra grupos APÓS o GROUP BY (ex.: HAVING SUM(valor) > 10000).',
          'INNER JOIN traz apenas correspondências; LEFT JOIN mantém todas as linhas da tabela à esquerda com NULL onde não há par.',
        ],
        tabela: {
          colunas: ['Sublinguagem', 'Comandos Principais', 'Finalidade'],
          linhas: [
            ['DDL (Definição)', 'CREATE, ALTER, DROP, TRUNCATE', 'Define ou altera estrutura do schema/tabela'],
            ['DML (Manipulação)', 'SELECT, INSERT, UPDATE, DELETE', 'Consulta e altera registros (há autores e bancas que separam o SELECT como DQL)'],
            ['DCL (Controle)', 'GRANT, REVOKE', 'Gerencia permissões de acesso de usuários'],
            ['TCL (Transação)', 'COMMIT, ROLLBACK, SAVEPOINT', 'Confirma ou desfaz transações (ACID)'],
          ],
        },
        pegadinha:
          'TRUNCATE é DDL (remove todos os registros de uma vez, sem WHERE), enquanto DELETE é DML (permite WHERE e gera log linha a linha).',
      },
      {
        titulo: '2. Transações ACID & Normalização (1FN, 2FN, 3FN)',
        resumo:
          'Transações financeiras e bancos relacionais investigados em crimes cibernéticos dependem rigorosamente das propriedades ACID e das Formas Normais.',
        pontosChave: [
          'Atomicidade ("tudo ou nada"), Consistência (regras de integridade preservadas), Isolamento (execuções concorrentes sem interferência), Durabilidade (gravado após COMMIT mesmo em queda de energia).',
          '1FN: valores atômicos (sem grupos repetidos/listas dentro da célula).',
          '2FN: está na 1FN + sem dependência funcional PARCIAL da chave primária composta.',
          '3FN: está na 2FN + sem dependência funcional TRANSITIVA (atributo não-chave dependendo de outro atributo não-chave).',
        ],
        pegadinha:
          'Se a chave primária é simples (uma única coluna), uma tabela que já está na 1FN está automaticamente na 2FN!',
      },
      {
        titulo: '3. Criptografia, Certificação X.509 & Portas TCP/IP',
        resumo:
          'Domine a troca de chaves híbrida no HTTPS/TLS e o que de fato está contido dentro de um certificado digital ICP-Brasil.',
        pontosChave: [
          'Simétrica (AES, DES, 3DES): mesma chave, rápida — garante confidencialidade em grandes volumes.',
          'Assimétrica (RSA, ECC): par de chaves pública/privada — assinatura digital (assina com PRIVADA do remetente, verifica com PÚBLICA do remetente).',
          'Certificado X.509: contém dados do titular, CHAVE PÚBLICA e assinatura da AC (NUNCA a chave privada!).',
          'Portas essenciais: FTP (20/21), SSH (22), Telnet (23), SMTP (25/587), DNS (53), HTTP (80), POP3 (110), IMAP (143), HTTPS (443), RDP (3389).',
        ],
        pegadinha:
          'Na assinatura digital, quem assina usa a PRÓPRIA chave privada; já para enviar mensagem sigilosa, o remetente usa a chave PÚBLICA do destinatário.',
      },
    ],
    checklistPratico: [
      'Sei diferenciar WHERE (antes do agrupamento) de HAVING (sobre agregações após GROUP BY).',
      'Memorizo as portas: SSH 22, DNS 53, HTTP 80, IMAP 143, HTTPS 443, SMTP 25/587.',
      'Não confundo criptografia de sigilo (chave pública do destinatário) com assinatura digital (chave privada do remetente).',
    ],
    flashcards: [
      {
        pergunta: 'Para filtrar `COUNT(*) > 5` após `GROUP BY setor`, usa-se WHERE ou HAVING?',
        resposta: 'HAVING! Funções agregadas nunca são filtradas diretamente no WHERE.',
        regra: 'WHERE = linhas · HAVING = grupos.',
      },
      {
        pergunta: 'Um certificado digital padrão X.509 contém qual chave do titular?',
        resposta: 'A CHAVE PÚBLICA do titular (jamais a chave privada).',
        regra: 'Chave privada nunca sai do cofre/token do dono.',
      },
      {
        pergunta: 'Qual propriedade ACID garante que uma transferência interrompida não debite só de uma conta?',
        resposta: 'Atomicidade ("tudo ou nada").',
        regra: 'A = tudo ou nada · D = persiste pós-COMMIT.',
      },
    ],
  },
  {
    id: 'aula-fisica-transito-prf',
    chaveAba: 'fisica-transito',
    rotuloAba: 'Física Viária & Sinistros (PRF / Trânsito)',
    disciplina: 'Física Aplicada ao Trânsito',
    focoCarreiras: 'PRF · Trânsito',
    titulo: 'Cinemática de Colisões, Frenagem, Reação e Conservação de Momento',
    subtitulo: 'Aprenda em passos rápidos as fórmulas usadas em questões de sinistros de trânsito e velocidade de impacto.',
    xp: 80,
    secoes: [
      {
        titulo: '1. Conversão de Velocidade & Distância de Parada',
        resumo:
          'Antes de aplicar qualquer fórmula no SI (metros e segundos), converta sempre km/h para m/s dividindo por 3,6.',
        pontosChave: [
          'km/h → m/s: ÷ 3,6 (ex.: 36 km/h = 10 m/s; 72 km/h = 20 m/s; 108 km/h = 30 m/s).',
          'Distância de reação (MRU): d_r = v × t_reacao (típico 0,75s a 1,5s — o carro segue em velocidade constante).',
          'Distância de frenagem (Torricelli): v_f² = v_0² + 2·a·d_f ⇒ d_f = v_0² / (2·μ·g).',
          'Atenção proporcional: dobrar a velocidade QUADRUPLICA a distância de frenagem (v²)!',
        ],
        tabela: {
          colunas: ['Velocidade (km/h)', 'Velocidade (m/s)', 'd_reacao (t=1s)', 'd_frenagem (a=5 m/s²)', 'Total'],
          linhas: [
            ['36 km/h', '10 m/s', '10 m', '10 m', '20 m'],
            ['72 km/h', '20 m/s', '20 m', '40 m', '60 m'],
            ['108 km/h', '30 m/s', '30 m', '90 m', '120 m'],
          ],
        },
        pegadinha:
          'Em pista molhada o coeficiente de atrito (μ) cai — logo, a frenagem aumenta drasticamente mesmo em velocidade baixa.',
      },
      {
        titulo: '2. Quantidade de Movimento & Colisões (Q = m · v)',
        resumo:
          'Em colisões isoladas rápidas, a quantidade de movimento total do sistema conserva-se antes e depois do impacto (Q_antes = Q_depois).',
        pontosChave: [
          'Colisão perfeitamente inelástica: os veículos seguem juntos com mesma velocidade final → m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v_f.',
          'Energia cinética: E_c = (m·v²)/2 — em colisões inelásticas, parte vira deformação da lataria e calor.',
          'Cuidado com o sinal: veículos em sentidos opostos possuem sinais vetoriais CONTRÁRIOS (+v₁ e −v₂)!',
        ],
        pegadinha:
          'Em colisões frontais, se você somar duas velocidades de sentidos opostos com o mesmo sinal, errará o resultado inteiro.',
      },
      {
        titulo: '3. Impulso, Airbag & Segurança Passiva',
        resumo:
          'Por que o cinto de segurança e o airbag reduzem lesões fatais mesmo sem mudar a variação de velocidade?',
        pontosChave: [
          'Teorema do Impulso: I = F_media · Δt = ΔQ = m · Δv.',
          'Como ΔQ é fixo para parar o corpo, o airbag e o cinto AUMENTAM o tempo de desaceleração (Δt), reduzindo drasticamente a FORÇA média (F_media) sobre o ocupante.',
          'Cinto de 3 pontos distribui a força pelas partes estruturais do corpo (tórax e pelve).',
        ],
        pegadinha:
          'Item errado clássico: dizer que o airbag "diminui a variação da quantidade de movimento (ΔQ)". ERRADO! Ele aumenta o tempo Δt para reduzir a força média.',
      },
    ],
    checklistPratico: [
      'Faço 36 → 10, 72 → 20 e 108 → 30 m/s instantaneamente sem calculadora.',
      'Lembro que dobrar v quadruplica a frenagem (v²) e dobra a distância de reação (v).',
      'Diferencio conservação de quantidade de movimento (sempre em sistema isolado) de energia cinética (não se conserva em choque inelástico).',
    ],
    flashcards: [
      {
        pergunta: 'Se um carro dobra a velocidade, o que acontece com sua distância de frenagem (mesmo atrito)?',
        resposta: 'Multiplica por 4 (quadruplica), pois d_f = v² / (2·a).',
        regra: 'Frenagem cresce com v²!',
      },
      {
        pergunta: 'Fisicamente, como o airbag protege o motorista em uma colisão?',
        resposta: 'Aumenta o tempo de contato (Δt) na desaceleração, reduzindo a força média aplicada (F = ΔQ / Δt).',
        regra: 'Mesmo ΔQ, maior Δt → menor força.',
      },
      {
        pergunta: 'Dois carros colidem frontalmente em alta velocidade. Qual sinal usar na conservação de Q?',
        resposta: 'Sinais vetoriais opostos (+v₁ e −v₂), pois movimento é grandeza vetorial.',
        regra: 'Mesmo sentido: soma · Opostos: subtrai.',
      },
    ],
  },
];
