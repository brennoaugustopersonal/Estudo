import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — INFORMÁTICA BÁSICA (4 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_INFO: Record<string, ConteudoAprofundadoTopico> = {
  'redes-protocolos-nuvem-navegadores': {
    secoesDoutrina: [
      {
        titulo: '1. Protocolos de Rede, Portas Padrão, HTTP/HTTPS, E-mail e DNS',
        conteudo:
          'Memorize a função e a porta dos protocolos TCP/IP: (1) HTTP (porta 80) = transferência de hipertexto em texto claro; HTTPS (porta 443) = HTTP sobre TLS/SSL (criptografia + autenticidade com certificado digital + integridade!); (2) DNS (porta 53 — UDP/TCP) = resolve nomes de domínio ("pf.gov.br") em endereços IP; (3) DHCP = atribui automaticamente IP, máscara de sub-rede, gateway padrão e DNS na rede local; (4) FTP (portas 20/21) = transferência de arquivos; SSH (porta 22) = acesso remoto criptografado (substitui o inseguro Telnet porta 23!); (5) Protocolos de E-MAIL: SMTP (portas 25/587/465) = ENVIO de e-mails (Sua Mensagem Tá Partindo!); POP3 (porta 110 / 995 segura) = RECEBIMENTO com download local (regra padrão: baixa e apaga do servidor); IMAP (porta 143 / 993 segura) = RECEBIMENTO com sincronização em tempo real diretamente no servidor!',
        pontosChave: [
          'VPN (Virtual Private Network): cria túnel criptografado seguro sobre uma rede pública (Internet), garantindo confidencialidade e integridade no acesso remoto a sistemas policiais restritos.',
          'Intranet vs Extranet vs Internet: Intranet = rede privada interna (acesso restrito a servidores da PC/PF); Extranet = parte da rede interna aberta, com controle, a parceiros externos (ex: fornecedor ou órgão conveniado que consulta um sistema). O servidor que entra na intranet de casa, por VPN, continua usando a intranet.',
          'TCP é orientado à conexão e confirma a entrega. UDP não abre conexão e é mais rápido: streaming, DNS e VoIP.',
        ],
      },
      {
        titulo: '2. Computação em Nuvem (IaaS, PaaS, SaaS) & Navegadores (Navegação Privativa, Cookies e Cache)',
        conteudo:
          'Modelos de Serviço em Nuvem (NIST): IaaS (Infraestrutura como Serviço — máquinas virtuais, armazenamento e redes brutas, ex: AWS EC2, Azure VM); PaaS (Plataforma como Serviço — ambiente pronto para programadores publicarem apps sem gerenciar hardware, ex: Google App Engine, Heroku); SaaS (Software como Serviço — aplicativo pronto via navegador para o usuário final, ex: Gmail, Google Docs, Microsoft 365). Modelos de Implantação: Nuvem Pública, Privada, Híbrida e Comunitária.',
        pontosChave: [
          'Navegação Anônima / InPrivate (Ctrl+Shift+N no Chrome/Edge; Ctrl+Shift+P no Firefox): NÃO grava histórico, cookies nem formulários no computador LOCAL ao fechar as janelas — MAS NÃO TORNA O USUÁRIO ANÔNIMO NA INTERNET (provedor ISP, sites visitados e rede corporativa continuam enxergando o acesso!) E os downloads/favoritos salvos permanecem no disco!',
          'Cookies = pequenos arquivos de texto armazenados pelo site no navegador para manter sessão, login e preferências; Cache = cópia local de imagens/páginas para acelerar carregamentos futuros.',
          'Quem administra o quê: no IaaS, o cliente cuida do sistema operacional, dos dados e dos aplicativos; no PaaS, dos dados e dos aplicativos; no SaaS, só usa o programa pronto.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Informática — SMTP vs IMAP, HTTPS & Modo Anônimo no Inquérito',
      cenario:
        'Suspeito navega no Chrome usando janela anônima pensando estar invisível para rastreamento policial; em outra situação, técnico configura cliente de e-mail para manter mensagens sincronizadas no servidor em múltiplos dispositivos.',
      analisePassoAPasso: [
        '1º — A janela anônima apaga apenas o histórico/cookies locais ao encerrar a sessão, NÃO oculta o endereço IP perante o provedor (ISP), servidores ou rastreamento judicial por quebra de logs (Marco Civil da Internet!).',
        '2º — Para sincronizar e-mails em múltiplos aparelhos mantendo cópia no servidor, usa-se IMAP (e SMTP para envio).',
      ],
      conclusaoBanca: 'Anônimo não esconde IP na rede; IMAP sincroniza no servidor; SMTP envia.',
    },
    jurisprudenciaVinculada: [
      'Lei nº 12.965/2014 (Marco Civil da Internet — Art. 13 e 15): Guarda obrigatória de registros de conexão por 1 ano (provedor de conexão) e registros de acesso a aplicações por 6 meses (provedor de aplicação).',
    ],
    mnemonicos: [
      {
        sigla: 'SMTP = Sua Mensagem Tá Partindo (Envio) · IMAP = Mantém no Servidor · POP3 = Puxa p/ PC',
        significado: 'Protocolos de correio eletrônico',
        aplicacao: 'SMTP apenas envia (ou trafega entre servidores); quem entrega na caixa do usuário para leitura é POP3 ou IMAP.',
      },
      {
        sigla: 'IaaS (Infra/VM) · PaaS (Plataforma/Dev) · SaaS (Software Pronto/Usuário Final)',
        significado: 'Três camadas clássicas da Computação em Nuvem',
        aplicacao: 'Ex: Gmail e Docs = SaaS; servidor virtual na AWS = IaaS.',
      },
    ],
    dicasProva: [
      'TCP (orientado à conexão, confiável, confirma entrega — HTTP, HTTPS, SMTP, FTP) vs UDP (sem conexão, rápido, sem confirmação — DNS consultas, streaming de vídeo, VoIP, DHCP).',
      'Atalhos universais de navegadores: Ctrl+T (nova aba), Ctrl+Shift+T (reabre aba fechada), Ctrl+H (histórico), Ctrl+J (downloads), F5/Ctrl+R (atualiza), Ctrl+F5 (atualiza ignorando cache).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O modo de navegação privativa/anônima impede o registro local de histórico e cookies após o fechamento da janela, mas mantém arquivos baixados e não oculta o IP na rede.',
        pegadinha: 'Afirmar que o modo anônimo do Chrome ou Firefox criptografa o tráfego igual a uma VPN ou impede que o provedor de internet registre o acesso.',
      },
      {
        certo: 'O SMTP envia mensagens. Para receber, usa-se o IMAP, que mantém as mensagens sincronizadas no servidor, ou o POP3, que as baixa para o computador.',
        pegadinha: 'Afirmar que o protocolo SMTP é utilizado para baixar mensagens do servidor de e-mail para o computador do usuário.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Um investigador precisa configurar seu cliente de e-mail institucional para enviar mensagens e mantê-las sincronizadas simultaneamente no celular e no computador da delegacia. Os protocolos corretos são:',
        opcoes: [
          'SMTP para envio e IMAP para recebimento/sincronização.',
          'POP3 para envio e SMTP para recebimento.',
          'DNS para envio e DHCP para sincronização.',
        ],
        corretaIndex: 0,
        explicacao: 'SMTP envia mensagens; IMAP mantém pastas e status sincronizados diretamente no servidor.',
      },
      {
        pergunta: 'O serviço em nuvem no qual o usuário apenas utiliza aplicativos prontos via navegador sem gerenciar servidores, sistema operacional ou código (como o Google Docs ou Microsoft 365 Web) classifica-se como:',
        opcoes: ['SaaS (Software as a Service).', 'IaaS (Infrastructure as a Service).', 'PaaS (Platform as a Service).'],
        corretaIndex: 0,
        explicacao: 'Aplicações prontas ao usuário final configuram Software como Serviço (SaaS).',
      },
    ],
  },

  'sistemas-operacionais-office-backup': {
    secoesDoutrina: [
      {
        titulo: '1. Windows 10/11, Linux (Conceitos Essenciais), Backup Completo / Incremental / Diferencial',
        conteudo:
          'Tipos clássicos de BACKUP (cuidado com a comparação): (1) BACKUP COMPLETO / NORMAL: copia TODOS os arquivos selecionados e LIMPA (zera) o bit/atributo de arquivamento ("archive"); (2) BACKUP INCREMENTAL: copia SOMENTE os arquivos criados ou alterados desde o ÚLTIMO backup (seja normal ou incremental) e LIMPA o atributo de arquivamento → é o MAIS RÁPIDO na gravação e ocupa MENOR espaço, porém a restauração é MAIS LENTA (exige o último Completo + TODOS os Incrementais em sequência!); (3) BACKUP DIFERENCIAL: copia TODOS os arquivos alterados desde o último backup COMPLETO, e NÃO limpa o atributo de arquivamento → restauração mais rápida que o incremental (exige apenas o último Completo + o ÚLTIMO Diferencial!), porém gera arquivos maiores a cada dia!',
        pontosChave: [
          'Backup Diário (Windows): copia apenas arquivos modificados naquele dia específico e NÃO altera o atributo de arquivamento!',
          'Regra de Restauração: Completo + Último Diferencial (apenas 2 mídias!); Completo + TODOS os Incrementais na ordem (várias mídias!).',
          'Exclusão no Windows: Delete = envia para a Lixeira; Shift+Delete = exclusão definitiva sem passar pela Lixeira! Arrastar arquivo na MESMA partição/disco = MOVE; arrastar para OUTRO disco/pendrive = COPIA!',
          'Arquivo apagado com Shift+Delete não passa pela Lixeira, mas a perícia ainda pode recuperá-lo se o espaço não tiver sido sobrescrito.',
        ],
      },
      {
        titulo: '2. Pacote Office (Word/Writer & Excel/Calc) — Fórmulas e Atalhos Decisivos',
        conteudo:
          'No Excel / LibreOffice Calc, fórmulas essenciais: (1) SOMA(A1:A5) soma o intervalo contínuo de A1 até A5 (dois-pontos ":" indica ATÉ / intervalo contínuo; ponto-e-vírgula ";" indica E / células separadas!); (2) SE(teste_logico; se_verdadeiro; se_falso); (3) CONT.SE(intervalo; criterio) conta quantas células atendem ao critério; SOMASE(intervalo; criterio; intervalo_soma); (4) Referência ABSOLUTA usa cifrão "$" antes da coluna e/ou linha (ex: $A$1 trava coluna e linha ao copiar/arrastar a fórmula; F4 alterna entre A1, $A$1, A$1, $A1!).',
        pontosChave: [
          'Precedência matemática no Excel/Calc: Parênteses () → Porcentagem % → Exponenciação ^ → Multiplicação * e Divisão / → Soma + e Subtração - → Concatenação & → Comparação (=, >, <).',
          'Atenção à função HOJE() (retorna apenas a DATA atual) vs AGORA() (retorna DATA e HORA atuais)! E atenção a MAIOR(intervalo; k) vs MÁXIMO(intervalo): MAIOR(A1:A5; 2) retorna o 2º maior valor!',
          'CONT.NÚM conta só números. CONT.VALORES conta qualquer célula preenchida, inclusive texto.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Informática — Rotina de Backup & Referência Absoluta ($A$1) no Calc/Excel',
      cenario:
        'Delegacia realiza backup Completo no domingo, Incremental na segunda, terça e quarta. Na quinta-feira de manhã o servidor sofre pane total; além disso, escrivão cria planilha com =A1*$B$1 na célula C1 e arrasta para C2.',
      analisePassoAPasso: [
        '1º — Na pane de quinta, para recuperar tudo usando estratégia incremental, será obrigatório restaurar o Completo de domingo + o Incremental de segunda + o de terça + o de quarta!',
        '2º — Ao arrastar =A1*$B$1 de C1 para C2, A1 (relativa) vira A2, enquanto $B$1 (absoluta com cifrão) permanece travada em $B$1!',
      ],
      conclusaoBanca: 'Incremental exige todos os backups desde o último completo; $ trava linha/coluna ao arrastar.',
    },
    jurisprudenciaVinculada: [
      'NBR ISO/IEC 27002: recomenda cópias de segurança testadas e guardadas em local distinto. Prática de mercado: regra de backup 3-2-1 (3 cópias, 2 mídias distintas, 1 cópia fora do local físico / nuvem imutável contra ransomware).',
    ],
    mnemonicos: [
      {
        sigla: 'INCREMENTAL = Zera Bit · Rápido p/ Gravar · Lento p/ Restaurar (Precisa de TODOS)',
        significado: 'Backup Incremental vs Diferencial (Não zera bit · Restaura só Completo + Último)',
        aplicacao: 'Use a inicial "I" de Incremental = "Inteiro em cadeia" na restauração.',
      },
      {
        sigla: 'DOIS PONTOS (:) = ATÉ (Intervalo) · PONTO E VÍRGULA (;) = E (Lista)',
        significado: 'Sintaxe de argumentos em Excel / LibreOffice Calc',
        aplicacao: '=SOMA(A1:A3) soma A1+A2+A3; =SOMA(A1;A3) soma apenas A1+A3!',
      },
    ],
    dicasProva: [
      'No LibreOffice Calc/Writer vs Microsoft Word/Excel em português: atalhos de Word/Excel são diferentes em alguns pontos! Word BR usa Ctrl+N (Negrito), Ctrl+I (Itálico), Ctrl+S (Sublinhado), Ctrl+B (Salvar); já o LibreOffice Writer usa Ctrl+B (Bold/Negrito), Ctrl+I (Itálico), Ctrl+U (Underline), Ctrl+S (Save/Salvar)!',
      'Extensões padrão abertas vs proprietárias: Word (.docx), Excel (.xlsx), Writer (.odt), Calc (.ods), Impress (.odp).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O backup diferencial copia todos os arquivos modificados desde o último backup completo e NÃO limpa o marcador de arquivamento.',
        pegadinha: 'Afirmar que o backup diferencial marca/limpa o bit de arquivamento e exige todos os diferenciais anteriores na restauração.',
      },
      {
        certo: 'A expressão =SOMA(A1;A4) no Excel soma exclusivamente as células A1 e A4 (ignorando A2 e A3).',
        pegadinha: 'Confundir ponto-e-vírgula (;) com dois-pontos (:) e somar todo o intervalo de A1 até A4.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Uma instituição faz backup Completo no domingo e backups Diferenciais de segunda a sexta. Se o disco falhar no sábado pela manhã, quantos conjuntos de backup precisam ser restaurados para recuperar tudo?',
        opcoes: [
          'Apenas dois: o Completo de domingo e o Diferencial de sexta-feira.',
          'Seis: o Completo de domingo mais todos os cinco Diferenciais da semana.',
          'Apenas um: o último Diferencial de sexta-feira já contém todo o sistema operacional.',
        ],
        corretaIndex: 0,
        explicacao: 'Como o diferencial não limpa o bit de arquivamento, o diferencial de sexta já acumulou todas as alterações desde domingo!',
      },
      {
        pergunta: 'No Microsoft Excel (ou LibreOffice Calc), se A1=10, A2=20, A3=30 e B1=2, qual o resultado da fórmula =SOMA(A1;A3)*$B$1?',
        opcoes: ['80.', '120.', '40.'],
        corretaIndex: 0,
        explicacao: 'SOMA(A1;A3) = 10 + 30 = 40 (ponto e vírgula soma apenas A1 e A3); 40 * 2 = 80.',
      },
    ],
  },

  'inf-windows-linux-comandos-permissoes': {
    secoesDoutrina: [
      {
        titulo: '1. Estrutura de Diretórios Linux, Comandos Essenciais & Permissões (chmod / rwx)',
        conteudo:
          'No Linux (Kernel monolítico modular criado por Linus Torvalds, Case Sensitive — "Prova.txt" é diferente de "prova.txt"!): o diretório RAIZ é "/" (barra normal, diferente da "\\" do Windows!). Diretórios padrão (FHS): /home (pastas dos usuários comuns), /root (pasta do superusuário administrador root — NÃO fica dentro de /home!), /etc (arquivos de configuração do sistema), /bin e /sbin (binários essenciais), /var (logs e dados variáveis), /tmp (temporários), /dev (arquivos de dispositivos). Comandos vitais: ls (listar), cd (mudar diretório), pwd (mostrar diretório atual), cp (copiar), mv (mover ou RENOMEAR!), rm -rf (remover), mkdir (criar pasta), cat/less (ler arquivo), grep (buscar texto), ps/top (processos), sudo (executar como root).',
        pontosChave: [
          'Permissões no Linux (r = 4 leitura · w = 2 escrita · x = 1 execução): organizadas em 3 trios = Dono (User), Grupo (Group) e Outros (Others)! Ex: chmod 754 arquivo → Dono = 7 (4+2+1 = rwx), Grupo = 5 (4+1 = r-x), Outros = 4 (r--)!',
          'Dica de Prova: No Linux, para entrar (acessar) um diretório via "cd", o usuário precisa da permissão de EXECUÇÃO ("x") naquele diretório!',
          'Outros exemplos de permissão: 644 = rw-r--r--; 755 = rwxr-xr-x; 700 = rwx------.',
          'chmod muda a permissão, chown muda o dono, find procura arquivos e kill encerra processos. Os usuários ficam em /etc/passwd e as senhas cifradas, em /etc/shadow.',
        ],
      },
      {
        titulo: '2. Windows 10/11: Sistemas de Arquivos (NTFS vs FAT32), Registro e Atalhos Produtivos',
        conteudo:
          'Sistemas de arquivos no Windows: FAT32 (antigo, compatível com quase tudo, MAS limite máximo de 4 GB por arquivo individual e sem suporte nativo a permissões avançadas/criptografia!); NTFS (padrão moderno do Windows: suporta arquivos gigantes > 4 GB, journaling contra corrupção, cotas de disco, compressão, criptografia EFS e controle de permissões ACL por usuário!); exFAT (ideal para pendrives/cartões SD grandes que precisem guardar arquivos > 4 GB em Windows e Mac!).',
        pontosChave: [
          'Atalhos do Windows 10/11: Win + L (bloqueia tela imediatamente!); Win + E (abre Explorador de Arquivos); Win + D (mostra/oculta Área de Trabalho); Win + R (Executar); Win + V (Histórico da Área de Transferência); Ctrl + Shift + Esc (abre DIRETAMENTE o Gerenciador de Tarefas!); Alt + Tab (alterna janelas abertas).',
          'Memória RAM (volátil, acesso rápido direto da CPU) vs Memória ROM/BIOS/UEFI (não volátil, rotinas iniciais de boot/POST) vs Memória Cache (SRAM ultra-rápida integrada ao processador: L1 mais rápida/menor → L2 → L3).',
          'Arrastar um arquivo para outra pasta na mesma partição move; para partição diferente, copia.',
          'A criptografia EFS existe nas edições Pro e Enterprise do Windows, e não na Home.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Sistemas Operacionais — chmod 750 no Linux & Limite de 4 GB do FAT32',
      cenario:
        'Perito copia imagem forense de 12 GB para pendrive formatado em FAT32 e recebe erro de arquivo grande demais, mesmo com 64 GB livres; em paralelo, analisa servidor Linux onde um script tem permissão "rwxr-x---".',
      analisePassoAPasso: [
        '1º — FAT32 não suporta arquivos individuais maiores que 4 GB (necessário formatar em NTFS ou exFAT para copiar arquivos de 12 GB!).',
        '2º — "rwxr-x---" no Linux equivale em octal a: rwx (4+2+1=7), r-x (4+0+1=5), --- (0) → chmod 750!',
      ],
      conclusaoBanca: 'FAT32 trava em 4 GB por arquivo; rwxr-x--- equivale a 750 no chmod.',
    },
    jurisprudenciaVinculada: [
      'Padrão FHS Linux & Documentação Microsoft Windows: Diferenciação de permissões ACL (NTFS) vs POSIX (rwx), e comportamento Case Sensitive do Linux.',
    ],
    mnemonicos: [
      {
        sigla: 'CHMOD: r = 4 · w = 2 · x = 1 (Ordem: Dono · Grupo · Outros)',
        significado: 'Tabela binária/octal de permissões em sistemas Unix/Linux',
        aplicacao: 'Some os valores de cada grupo de 3 bits (ex: rw- = 4+2 = 6; rwx = 7).',
      },
      {
        sigla: 'WIN + L = Lock (Bloquear) · WIN + E = Explorer · CTRL + SHIFT + ESC = Gerenciador de Tarefas',
        significado: 'Atalhos mais importantes de Windows 10/11',
        aplicacao: 'Win+L é essencial para segurança física da estação na delegacia!',
      },
    ],
    dicasProva: [
      'No Linux, NÃO existe um comando "rename" padrão único usado no dia a dia — para renomear um arquivo via terminal usa-se o comando "mv nome_antigo nome_novo"!',
      'Arquivos ocultos no Linux começam com um ponto "." no nome (ex: .bashrc, .env) e aparecem apenas com o comando "ls -a"!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O sistema Linux é case sensitive, diferenciando letras maiúsculas e minúsculas em nomes de arquivos e comandos.',
        pegadinha: 'Afirmar que no Linux não podem coexistir dois arquivos chamados "laudo.pdf" e "Laudo.pdf" na mesma pasta (no Windows não pode; no Linux PODE!).',
      },
      {
        certo: 'O diretório pessoal do administrador (root) no Linux localiza-se em "/root", e não dentro de "/home".',
        pegadinha: 'Dizer que a pasta pessoal do superusuário root fica obrigatoriamente em "/home/root".',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No terminal Linux, ao executar o comando "chmod 751 relatorio.sh", quais permissões são atribuídas ao DONO, ao GRUPO e aos OUTROS usuários?',
        opcoes: [
          'Dono: leitura, escrita e execução; Grupo: leitura e execução; Outros: apenas execução.',
          'Dono: apenas leitura; Grupo: escrita; Outros: leitura, escrita e execução.',
          'Dono: leitura e escrita; Grupo: leitura e escrita; Outros: somente leitura.',
        ],
        corretaIndex: 0,
        explicacao: '7 = 4+2+1 (rwx); 5 = 4+1 (r-x); 1 = 1 (--x).',
      },
      {
        pergunta: 'Qual atalho de teclado no Windows 10/11 abre DIRETAMENTE o Gerenciador de Tarefas sem passar pela tela intermediária de bloqueio?',
        opcoes: ['Ctrl + Shift + Esc.', 'Ctrl + Alt + Del.', 'Windows + Tab.'],
        corretaIndex: 0,
        explicacao: 'Ctrl+Alt+Del abre a tela de opções de segurança; Ctrl+Shift+Esc abre diretamente o Gerenciador de Tarefas.',
      },
    ],
  },

  'inf-office-calc-navegadores-lgpd': {
    secoesDoutrina: [
      {
        titulo: '1. Segurança de Dados, Certificação Digital (ICP-Brasil), Firewall e LGPD (Lei 13.709/18)',
        conteudo:
          'Certificado Digital (Padrão ICP-Brasil — Criptografia Assimétrica com par de Chaves Pública e Privada!): para GARANTIR CONFIDENCIALIDADE, criptografa-se com a chave PÚBLICA do destinatário (só ele abre com a chave privada dele!). Para GARANTIR ASSINATURA DIGITAL (Autenticidade, Integridade e Não-Repúdio/Irretratabilidade!), o remetente assina o resumo criptográfico (HASH) com a SUA PRÓPRIA CHAVE PRIVADA, e todos conferem usando a chave PÚBLICA do remetente! Atenção: Assinatura Digital com chave privada NÃO garante sigilo/confidencialidade sozinha — garante autenticidade, integridade e não-repúdio!',
        pontosChave: [
          'Firewall = barreira de rede que filtra pacotes/conexões segundo regras (portas/IPs), mas NÃO substitui o Antivírus (se você baixar um arquivo malicioso pela porta liberada 443 HTTPS, o firewall não detecta dentro do arquivo sem inspeção antivírus/IPS!).',
          'LGPD (Lei nº 13.709/2018): Controlador (toma as decisões sobre o tratamento) vs Operador (realiza o tratamento em nome do controlador) vs Encarregado/DPO (canal de comunicação com o titular e a ANPD!). Dado Pessoal Sensível (Art. 5º, II): origem racial/étnica, convicção religiosa, opinião política, filiação sindical/religiosa, dado referente à SAÚDE ou à vida sexual, dado GENÉTICO ou BIOMÉTRICO! ATENÇÃO À EXCEÇÃO DO ART. 4º, III: A LGPD NÃO SE APLICA ao tratamento de dados realizado para fins exclusivos de SEGURANÇA PÚBLICA, defesa nacional, segurança do Estado ou atividades de INVESTIGAÇÃO E REPRESSÃO DE INFRAÇÕES PENAIS!',
          'ANPD: desde a Lei nº 15.352/2026, Agência Nacional de Proteção de Dados, autarquia de natureza especial ligada ao Ministério da Justiça e Segurança Pública.',
          'Multa simples de até 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração.',
          'Dado anonimizado não é dado pessoal (art. 12), salvo se o processo puder ser revertido.',
        ],
      },
      {
        titulo: '2. LibreOffice Calc / Excel Avançado, Phishing Avançado e Autenticação em 2 Fatores',
        conteudo:
          'Funções avançadas cobradas em concursos recentes: PROCV(valor_procurado; matriz_tabela; num_indice_coluna; [procurar_intervalo]) busca verticalmente na PRIMEIRA coluna da matriz e retorna o valor da coluna indicada (se o 4º argumento for FALSO ou 0 = correspondência EXATA!). SE(condição; V; F) e funções lógicas E(...) / OU(...). Em ataques digitais: Spear Phishing = phishing direcionado a um alvo específico (ex: delegado ou perito); Whaling = direcionado a "peixes grandes" (executivos/autoridades); Pharming = envenenamento de DNS ou arquivo hosts redirecionando o usuário mesmo digitando a URL correta!; Ransomware = criptografa arquivos e exige resgate; Rootkit = oculta a presença do invasor/malware no núcleo do sistema.',
        pontosChave: [
          'Autenticação Multifator (MFA / 2FA): combina pelo menos dois fatores de categorias distintas — (1) Algo que você SABE (senha/PIN); (2) Algo que você TEM (token/celular/chave FIDO2); (3) Algo que você É (biometria digital/facial)!',
          'Backup imutável / offline é a única defesa restauradora definitiva contra Ransomware (não basta sincronizar na nuvem em tempo real porque a criptografia do ransomware também sincroniza e corrompe a nuvem se não houver versionamento imutável!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Segurança & LGPD — Chave Privada na Assinatura & Exceção Policial da LGPD',
      cenario:
        'Advogado de investigado peticiona à Delegacia exigindo a exclusão imediata dos dados biométricos e antecedentes do cliente do sistema de inquérito policial invocando a LGPD; em paralelo, escrivão assina laudo em PDF usando seu token A3 com chave privada.',
      analisePassoAPasso: [
        '1º — Art. 4º, III da LGPD (Lei 13.709/18): a LGPD NÃO se aplica ao tratamento de dados realizado para fins exclusivos de segurança pública e atividades de investigação e repressão de infrações penais (que seguem legislação própria).',
        '2º — Assinar o PDF com a chave PRIVADA do remetente garante Autenticidade, Integridade e Não-Repúdio (qualquer pessoa valida usando a chave pública correspondente!), mas não criptografa o conteúdo contra leitura!',
      ],
      conclusaoBanca: 'Investigação penal e segurança pública estão na exceção do Art. 4º III da LGPD; assinatura digital usa a chave privada de quem assina.',
    },
    jurisprudenciaVinculada: [
      'Lei nº 13.709/2018 (LGPD Art. 4º, III e Art. 5º, II): Definição de dados sensíveis (saúde, biometria, genética, religião/raça/política) e inaplicabilidade direta à investigação criminal/segurança pública.',
    ],
    mnemonicos: [
      {
        sigla: 'ASSINAR = Sua Chave PRIVADA (Autenticidade/Integridade/Não-Repúdio) · SIGILO = Chave PÚBLICA do Destinatário',
        significado: 'Regra de ouro da criptografia assimétrica em provas policiais',
        aplicacao: 'Assinatura digital NUNCA garante confidencialidade sozinha — quem garante confidencialidade é a cifragem com a chave pública de quem vai receber!',
      },
    ],
    dicasProva: [
      'Pharming é mais sutil que Phishing: no Pharming, mesmo digitando perfeitamente o endereço do site oficial do banco ou tribunal, o ataque envenena o DNS/hosts levando você a uma página falsa clonada!',
      'Na LGPD, dados anonimizados NÃO são considerados dados pessoais (Art. 12), salvo quando o processo de anonimização puder ser revertido com esforços razoáveis!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A assinatura digital utilizando a chave privada do emissor assegura autenticidade, integridade e irretratabilidade, mas não garante sigilo/confidencialidade.',
        pegadinha: 'Afirmar que assinar digitalmente um documento com certificado ICP-Brasil já o torna automaticamente confidencial/ilegível para terceiros.',
      },
      {
        certo: 'O tratamento de dados voltado exclusivamente à segurança pública e à investigação de infrações penais não é regido diretamente pelas regras gerais da LGPD (Art. 4º, III).',
        pegadinha: 'Dizer que a Polícia Civil ou Federal precisa de consentimento prévio do investigado nos termos da LGPD para incluir seu nome em inquérito policial.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para enviar um relatório policial sigiloso usando criptografia assimétrica de modo que SOMENTE o Delegado destinatário consiga ler o conteúdo, deve-se criptografar o arquivo com:',
        opcoes: [
          'A chave PÚBLICA do Delegado destinatário.',
          'A chave PRIVADA do Delegado destinatário.',
          'A chave PRIVADA do investigador remetente apenas.',
        ],
        corretaIndex: 0,
        explicacao: 'Para sigilo/confidencialidade, cifra-se com a chave PÚBLICA do destinatário — apenas a chave PRIVADA correspondente (em posse exclusiva dele) decifra!',
      },
      {
        pergunta: 'Segundo a Lei Geral de Proteção de Dados (Lei nº 13.709/18), constitui "Dado Pessoal Sensível":',
        opcoes: [
          'Dado biométrico, genético, referente à saúde ou à origem racial/étnica.',
          'Apenas o número do CPF e o endereço residencial completo.',
          'Qualquer dado empresarial publicado no Diário Oficial.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 5º, II da LGPD define dado sensível como origem racial/étnica, convicção religiosa, opinião política, saúde, vida sexual, dado genético ou biométrico.',
      },
    ],
  },
};
