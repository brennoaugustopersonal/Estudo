import { Questao } from '../types';
import {
  BANCAS_PADRAO,
  TODAS_CARREIRAS,
  criarCE,
  criarMC,
  formatarNum,
  formatarReais,
} from './questionEngineHelpers';

const URL_CPC = 'https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos';
const URL_PF = 'https://www.gov.br/pf/pt-br';
const URL_RFC = 'https://www.rfc-editor.org/';

interface ContaContabil {
  nome: string;
  grupo: 'Ativo' | 'Retificadora do Ativo' | 'Passivo' | 'Patrimônio Líquido' | 'Retificadora do PL' | 'Despesa' | 'Receita';
  natureza: 'DEVEDORA' | 'CREDORA';
  dica: string;
}

const CONTAS_CONTABEIS: ContaContabil[] = [
  { nome: 'Caixa e Equivalentes de Caixa', grupo: 'Ativo', natureza: 'DEVEDORA', dica: 'Bens e direitos (Ativo) aumentam a Débito e diminuem a Crédito.' },
  { nome: 'Estoques de Mercadorias', grupo: 'Ativo', natureza: 'DEVEDORA', dica: 'Ativo Circulante de natureza devedora.' },
  { nome: 'Despesas Antecipadas (Seguros a Vencer)', grupo: 'Ativo', natureza: 'DEVEDORA', dica: 'Pegadinha clássica: apesar do nome "Despesa", representa um DIREITO no Ativo Circulante (natureza devedora).' },
  { nome: 'Adiantamento a Fornecedores', grupo: 'Ativo', natureza: 'DEVEDORA', dica: 'Adiantamento feito A fornecedor gera um direito de receber mercadoria -> Ativo (devedora).' },
  { nome: 'Depreciação Acumulada de Veículos', grupo: 'Retificadora do Ativo', natureza: 'CREDORA', dica: 'Conta retificadora do Ativo Imobilizado possui natureza oposta ao Ativo: CREDORA.' },
  { nome: 'Perdas Estimadas com Créditos de Liquidação Duvidosa (PECLD)', grupo: 'Retificadora do Ativo', natureza: 'CREDORA', dica: 'Reduz o valor realizável de Clientes no Ativo Circulante -> natureza CREDORA.' },
  { nome: 'Amortização Acumulada de Softwares', grupo: 'Retificadora do Ativo', natureza: 'CREDORA', dica: 'Conta retificadora do Ativo Intangível -> natureza CREDORA.' },
  { nome: 'Fornecedores a Pagar', grupo: 'Passivo', natureza: 'CREDORA', dica: 'Obrigações (Passivo) aumentam a Crédito e diminuem a Débito.' },
  { nome: 'Adiantamento de Clientes', grupo: 'Passivo', natureza: 'CREDORA', dica: 'Pegadinha clássica: dinheiro recebido antecipadamente de cliente gera OBRIGAÇÃO de entregar bem/serviço -> Passivo (credora).' },
  { nome: 'Salários e Encargos Sociais a Pagar', grupo: 'Passivo', natureza: 'CREDORA', dica: 'Obrigação trabalhista no Passivo Circulante -> natureza CREDORA.' },
  { nome: 'Receitas Diferidas / Receitas Antecipadas', grupo: 'Passivo', natureza: 'CREDORA', dica: 'Obrigação de prestar serviço futuro no Passivo -> natureza CREDORA.' },
  { nome: 'Capital Social Subscrito', grupo: 'Patrimônio Líquido', natureza: 'CREDORA', dica: 'Conta principal do Patrimônio Líquido -> natureza CREDORA.' },
  { nome: 'Reserva Legal', grupo: 'Patrimônio Líquido', natureza: 'CREDORA', dica: 'Reserva de lucros no PL (5% do lucro líquido até 20% do capital) -> natureza CREDORA.' },
  { nome: 'Ações em Tesouraria', grupo: 'Retificadora do PL', natureza: 'DEVEDORA', dica: 'Pegadinha campeã da PF/CEBRASPE: Ações em Tesouraria reduzem o PL -> natureza DEVEDORA.' },
  { nome: 'Capital Social a Integralizar', grupo: 'Retificadora do PL', natureza: 'DEVEDORA', dica: 'Conta redutora do Capital Social no Patrimônio Líquido -> natureza DEVEDORA.' },
  { nome: 'Prejuízos Acumulados', grupo: 'Retificadora do PL', natureza: 'DEVEDORA', dica: 'Reduz o saldo do Patrimônio Líquido -> natureza DEVEDORA.' },
  { nome: 'Custo das Mercadorias Vendidas (CMV)', grupo: 'Despesa', natureza: 'DEVEDORA', dica: 'Conta de resultado (custo/despesa) -> natureza DEVEDORA (encerrada na ARE).' },
  { nome: 'Despesa com Depreciação do Período', grupo: 'Despesa', natureza: 'DEVEDORA', dica: 'Diferente da Depreciação Acumulada (retificadora credora do Ativo), a Despesa com Depreciação vai à DRE e tem natureza DEVEDORA.' },
  { nome: 'Receita Bruta de Vendas', grupo: 'Receita', natureza: 'CREDORA', dica: 'Conta de resultado credora que aumenta o Patrimônio Líquido via ARE.' },
  { nome: 'Descontos Incondicionais Concedidos', grupo: 'Despesa', natureza: 'DEVEDORA', dica: 'Conta redutora da Receita Bruta na DRE -> natureza DEVEDORA.' },
];

interface PermissaoLinux {
  octal: string;
  simbolico: string;
  dono: string;
  grupo: string;
  outros: string;
  usoComum: string;
}

const PERMISSOES_LINUX: PermissaoLinux[] = [
  { octal: '755', simbolico: 'rwxr-xr-x', dono: 'leitura, escrita e execução (7)', grupo: 'leitura e execução (5)', outros: 'leitura e execução (5)', usoComum: 'diretórios e scripts executáveis públicos' },
  { octal: '644', simbolico: 'rw-r--r--', dono: 'leitura e escrita (6)', grupo: 'apenas leitura (4)', outros: 'apenas leitura (4)', usoComum: 'arquivos comuns de texto e páginas web' },
  { octal: '700', simbolico: 'rwx------', dono: 'leitura, escrita e execução (7)', grupo: 'nenhuma permissão (0)', outros: 'nenhuma permissão (0)', usoComum: 'diretórios privados como ~/.ssh' },
  { octal: '600', simbolico: 'rw-------', dono: 'leitura e escrita (6)', grupo: 'nenhuma permissão (0)', outros: 'nenhuma permissão (0)', usoComum: 'chaves privadas SSH e arquivos sigilosos' },
  { octal: '750', simbolico: 'rwxr-x---', dono: 'leitura, escrita e execução (7)', grupo: 'leitura e execução (5)', outros: 'nenhuma permissão (0)', usoComum: 'diretórios restritos à equipe do grupo' },
  { octal: '640', simbolico: 'rw-r-----', dono: 'leitura e escrita (6)', grupo: 'apenas leitura (4)', outros: 'nenhuma permissão (0)', usoComum: 'arquivos de log e configuração de sistema' },
  { octal: '775', simbolico: 'rwxrwxr-x', dono: 'leitura, escrita e execução (7)', grupo: 'leitura, escrita e execução (7)', outros: 'leitura e execução (5)', usoComum: 'pastas colaborativas de desenvolvimento' },
  { octal: '664', simbolico: 'rw-rw-r--', dono: 'leitura e escrita (6)', grupo: 'leitura e escrita (6)', outros: 'apenas leitura (4)', usoComum: 'documentos editáveis pelo grupo' },
  { octal: '770', simbolico: 'rwxrwx---', dono: 'leitura, escrita e execução (7)', grupo: 'leitura, escrita e execução (7)', outros: 'nenhuma permissão (0)', usoComum: 'diretórios compartilhados internos sem acesso externo' },
  { octal: '660', simbolico: 'rw-rw----', dono: 'leitura e escrita (6)', grupo: 'leitura e escrita (6)', outros: 'nenhuma permissão (0)', usoComum: 'arquivos de banco de dados compartilhados pelo grupo' },
  { octal: '444', simbolico: 'r--r--r--', dono: 'apenas leitura (4)', grupo: 'apenas leitura (4)', outros: 'apenas leitura (4)', usoComum: 'arquivos somente leitura para todos os usuários' },
  { octal: '400', simbolico: 'r--------', dono: 'apenas leitura (4)', grupo: 'nenhuma permissão (0)', outros: 'nenhuma permissão (0)', usoComum: 'chaves privadas protegidas contra alteração acidental' },
  { octal: '555', simbolico: 'r-xr-xr-x', dono: 'leitura e execução (5)', grupo: 'leitura e execução (5)', outros: 'leitura e execução (5)', usoComum: 'binários ou diretórios somente leitura/execução' },
  { octal: '711', simbolico: 'rwx--x--x', dono: 'leitura, escrita e execução (7)', grupo: 'apenas execução/travessia (1)', outros: 'apenas execução/travessia (1)', usoComum: 'diretórios onde terceiros atravessam sem listar conteúdo' },
  { octal: '777', simbolico: 'rwxrwxrwx', dono: 'leitura, escrita e execução (7)', grupo: 'leitura, escrita e execução (7)', outros: 'leitura, escrita e execução (7)', usoComum: 'permissão total irrestrita (risco grave de segurança)' },
];

interface NucleoTiInfo {
  id: string;
  disciplinaId: 'ti-avancada-pf' | 'informatica';
  concursos: Questao['concursoAlvo'];
  topicoId: string;
  topicoNome: string;
  tema: string;
  correta: string;
  falsa: string;
  distratores: [string, string, string];
  fundamento: string;
}

const NUCLEOS_TI_INFO: NucleoTiInfo[] = [
  {
    id: 'ti01', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'], topicoId: 'sql-banco-dados-pf', topicoNome: 'SQL Avançado, WHERE vs HAVING e JOINs',
    tema: 'diferença entre cláusulas WHERE e HAVING e comportamento de COUNT(*) vs COUNT(coluna)',
    correta: 'em SQL, WHERE filtra linhas individuais ANTES do agrupamento (GROUP BY) e não aceita funções de agregação; HAVING filtra grupos já formados e aceita agregações (SUM, COUNT, AVG); COUNT(*) conta todas as tuplas inclusive nulas, enquanto COUNT(coluna) ignora valores NULL',
    falsa: 'em SQL, a cláusula WHERE filtra resultados após o GROUP BY utilizando funções de agregação, e COUNT(coluna) contabiliza obrigatoriamente os registros com valor NULL',
    distratores: [
      'LEFT OUTER JOIN retorna exclusivamente os registros que possuem correspondência exata em ambas as tabelas',
      'o comando TRUNCATE TABLE pertence à categoria DML e permite filtragem linha a linha via cláusula WHERE',
      'em SQL padrão, a comparação "coluna = NULL" retorna verdadeiro para todos os campos vazios (substituindo IS NULL)',
    ],
    fundamento: 'Padrão ISO/IEC 9075 (SQL) — Bancos de Dados Relacionais',
  },
  {
    id: 'ti02', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'], topicoId: 'modelagem-normalizacao-acid', topicoNome: 'Normalização (1FN, 2FN, 3FN), Propriedades ACID e Data Warehouse',
    tema: 'Formas Normais (1FN, 2FN, 3FN), transações ACID e OLTP vs OLAP',
    correta: 'na normalização relacional, a 1FN exige atributos atômicos (sem grupos repetitivos), a 2FN elimina dependências parciais da chave composta e a 3FN elimina dependências transitivas entre atributos não-chave; ACID significa Atomicidade, Consistência, Isolamento e Durabilidade',
    falsa: 'a 3ª Forma Normal (3FN) trata exclusivamente da eliminação de atributos multivalorados, e a propriedade Atomicidade garante a persistência física definitiva após o COMMIT',
    distratores: [
      'sistemas OLAP (Data Warehouse) são otimizados para alta taxa de inserções/atualizações transacionais concorrentes em tempo real',
      'em um Data Warehouse, os dados são voláteis e constantemente sobrescritos a cada transação diária (contrariando Inmon)',
      'no esquema Estrela (Star Schema), as tabelas de dimensão são rigorosamente normalizadas até a 5ª Forma Normal',
    ],
    fundamento: 'Elmasri & Navathe (Sistemas de Banco de Dados) e Kimball/Inmon (BI)',
  },
  {
    id: 'ti03', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'], topicoId: 'redes-osi-tcpip-pf', topicoNome: 'Redes TCP/IP, Camadas OSI, Sub-redes CIDR e DNS/HTTP',
    tema: 'camadas do modelo TCP/IP vs OSI, TCP vs UDP e cálculo de hosts úteis em sub-rede IPv4',
    correta: 'TCP é orientado à conexão, confiável (controle de fluxo/congestionamento e handshaking em 3 vias SYN/SYN-ACK/ACK); UDP é não orientado à conexão e sem garantia de entrega (usado em DNS/streaming/VoIP); em IPv4 com máscara /26 (6 bits de host), existem 2⁶ - 2 = 62 endereços válidos para hosts',
    falsa: 'o protocolo UDP realiza handshake em três vias garantindo entrega ordenada dos pacotes, e uma sub-rede IPv4 /26 disponibiliza 126 endereços válidos para hosts',
    distratores: [
      'o protocolo ICMP (utilizado pelo comando ping) opera na camada de Aplicação acima do protocolo TCP',
      'switches gerenciáveis tradicionais operam na camada Física (camada 1), replicando quadros em broadcast para todas as portas como um hub',
      'o endereço IPv4 127.0.0.1 corresponde ao endereço público padrão de roteamento na Internet',
    ],
    fundamento: 'Tanenbaum / Kurose & Ross — Redes de Computadores e RFCs TCP/IP',
  },
  {
    id: 'ti04', disciplinaId: 'ti-avancada-pf', concursos: ['pf-agente'], topicoId: 'python-estruturas-dados-pf', topicoNome: 'Python, Estruturas de Dados, Big Data e Machine Learning',
    tema: 'tipos mutáveis vs imutáveis em Python (list/dict vs tuple/str), complexidade e aprendizado supervisionado vs não supervisionado',
    correta: 'em Python, listas (list) e dicionários (dict) são mutáveis, enquanto tuplas (tuple) e strings (str) são imutáveis; em Machine Learning, algoritmos supervisionados (regressão/classificação) usam dados rotulados, enquanto não supervisionados (clusterização K-Means, associação) encontram padrões sem rótulos prévios',
    falsa: 'em Python, tuplas e strings são estruturas mutáveis in-place, e o algoritmo K-Means é exemplo clássico de aprendizado supervisionado de regressão logística',
    distratores: [
      'uma Pilha (Stack) obedece à política FIFO (First In, First Out), enquanto uma Fila (Queue) obedece à política LIFO',
      'overfitting ocorre quando o modelo apresenta erro elevado tanto nos dados de treinamento quanto nos dados de teste (subajuste)',
      'em Python, o fatiamento lista[1:4] inclui o índice 4 e exclui o índice 1',
    ],
    fundamento: 'Documentação Oficial Python 3 e Engenharia de Dados/ML',
  },
  {
    id: 'in01', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS, topicoId: 'seguranca-criptografia-assinatura', topicoNome: 'Segurança da Informação, Criptografia Assimétrica e Assinatura Digital',
    tema: 'pilares CIDAL, assinatura digital (chave privada do remetente + hash) vs sigilo (chave pública do destinatário)',
    correta: 'na criptografia assimétrica, para garantir CONFIDENCIALIDADE cifra-se com a chave pública do destinatário (que decifra com sua privada); para ASSINATURA DIGITAL (autenticidade, integridade e não repúdio), cifra-se o resumo criptográfico (hash) com a chave PRIVADA do remetente e verifica-se com sua chave pública',
    falsa: 'na assinatura digital, o documento é cifrado com a chave pública do remetente para garantir confidencialidade absoluta, dispensando função de hash',
    distratores: [
      'a criptografia simétrica (como AES) utiliza um par distinto de chaves (pública e privada) e é muito mais lenta que o algoritmo RSA',
      'uma função de hash criptográfico (como SHA-256) é facilmente reversível para recuperar o arquivo original',
      'o certificado digital ICP-Brasil garante exclusivamente disponibilidade física do servidor de rede',
    ],
    fundamento: 'Cartilha de Segurança CERT.br e ICP-Brasil / ISO 27001',
  },
  {
    id: 'in02', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS, topicoId: 'malwares-ataques-redes', topicoNome: 'Malwares, Engenharia Social, Backup e Portas Padrão',
    tema: 'diferença entre Vírus, Worm, Trojan, Ransomware, Spyware, Phishing e tipos de Backup (Completo/Incremental/Diferencial)',
    correta: 'worm se propaga automaticamente pela rede explorando vulnerabilidades sem precisar de hospedeiro; ransomware sequestra dados por criptografia exigindo resgate; backup incremental copia apenas o alterado desde o último backup (qualquer tipo) e limpa o bit de arquivamento, enquanto o diferencial copia tudo alterado desde o último completo sem limpar o bit',
    falsa: 'o worm depende obrigatoriamente de um arquivo hospedeiro infectado e ação humana para se propagar, e o backup diferencial sempre ocupa menos espaço que o incremental',
    distratores: [
      'o protocolo HTTPS opera por padrão na porta TCP 21 e o protocolo SSH opera na porta TCP 80 sem criptografia',
      'o ataque de Phishing consiste na sobrecarga distribuída de pacotes de rede (DDoS) para derrubar servidores web',
      'um Firewall tradicional substitui completamente o antivírus e impede qualquer ataque de engenharia social por e-mail',
    ],
    fundamento: 'Cartilha CERT.br e RFCs de Portas Padrão IANA',
  },
  {
    id: 'in03', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS, topicoId: 'planilhas-excel-calc', topicoNome: 'Planilhas Eletrônicas (Excel / LibreOffice Calc) e Referências',
    tema: 'referências absolutas ($A$1), funções SE, CONT.SE, SOMASE, PROCV e prioridade de operadores',
    correta: 'em Excel/Calc, o cifrão ($) fixa coluna e/ou linha na cópia de fórmulas ($A$1 absoluta, $A1/A$1 mistas); PROCV(valor;matriz;col;FALSO) busca correspondência exata na primeira coluna à esquerda da matriz; na precedência aritmética, exponenciação (^) precede multiplicação/divisão (*, /), que precedem adição/subtração',
    falsa: 'no Excel/Calc, a referência A$1 fixa simultaneamente a coluna A e a linha 1 ao arrastar a fórmula, e o argumento VERDADEIRO no PROCV exige correspondência exata em tabela desordenada',
    distratores: [
      'a função CONT.NÚM conta todas as células preenchidas inclusive textos e strings vazias',
      'o operador ":" em =SOMA(A1:A5) soma exclusivamente as células A1 e A5, ignorando A2, A3 e A4',
      'a função MÉDIA(A1:A5) considera células completamente vazias como valor zero no denominador da divisão',
    ],
    fundamento: 'Documentação Oficial Microsoft Excel e LibreOffice Calc',
  },
  {
    id: 'in04', disciplinaId: 'informatica', concursos: TODAS_CARREIRAS, topicoId: 'portas-protocolos-internet', topicoNome: 'Protocolos de E-mail, Navegação Web, Nuvem (IaaS/PaaS/SaaS) e SO',
    tema: 'SMTP vs POP3 vs IMAP, modelos de computação em nuvem (IaaS, PaaS, SaaS) e memória RAM vs ROM vs Cache',
    correta: 'SMTP (portas 25/465/587) realiza o ENVIO de e-mails; POP3 (110/995) baixa mensagens (em regra removendo-as do servidor) e IMAP (143/993) sincroniza mensagens mantendo-as no servidor; em nuvem, IaaS fornece infraestrutura (VMs/redes), PaaS fornece plataforma de desenvolvimento e SaaS entrega software pronto ao usuário final',
    falsa: 'o protocolo IMAP é utilizado exclusivamente para envio de mensagens de correio eletrônico na porta 25, e o modelo SaaS exige que o cliente gerencie o sistema operacional e o hipervisor da máquina virtual',
    distratores: [
      'a memória RAM é não volátil e armazena permanentemente o firmware BIOS/UEFI após o desligamento do computador',
      'a navegação anônima (privativa) do navegador torna o usuário invisível ao provedor de internet e ao firewall corporativo',
      'no Windows, a exclusão de arquivo via Shift+Delete move o arquivo temporariamente para a Lixeira com restauração automática',
    ],
    fundamento: 'RFCs IETF (SMTP/IMAP/POP3), NIST SP 800-145 (Cloud Computing)',
  },
];

const CONTEXTOS_TI = [
  'Em auditoria forense de sistemas conduzida pela Polícia Federal',
  'Durante manutenção crítica no ambiente de produção governamental',
  'Na análise de banco de dados de investigação criminal',
  'Em prova objetiva de Tecnologia da Informação para Carreiras Policiais',
  'Durante resposta a incidente de segurança cibernética',
  'Na configuração de servidores Linux e políticas de firewall',
  'Em relatório técnico de perícia em informática forense',
  'Durante migração de sistemas legados para nuvem corporativa',
  'Na elaboração de consulta analítica sobre base de ocorrências',
  'Em simulado intensivo voltado ao edital da Polícia Federal',
  'Durante validação de planilhas e automação administrativa',
  'Na revisão de arquitetura de redes e protocolos corporativos',
  'Em capacitação técnica sobre criptografia e certificação digital',
  'Durante diagnóstico de vulnerabilidades em aplicação web',
  'Na checagem de integridade e recuperação de backups institucionais',
  'Em bateria de revisão normativa sobre sistemas operacionais e dados',
  'Durante avaliação técnica de ciência de dados e aprendizado de máquina',
  'No treinamento de agentes sobre boas práticas de segurança digital',
];


interface AspectoTiInfo {
  rotulo: string;
  texto: string;
}

const ASPECTOS_TI_INFO: Record<string, AspectoTiInfo[]> = {
  ti01: [
    { rotulo: 'função da cláusula WHERE', texto: 'em SQL, WHERE filtra linhas individuais antes do agrupamento e não aceita funções de agregação' },
    { rotulo: 'função da cláusula HAVING', texto: 'em SQL, HAVING filtra grupos já formados e aceita agregações como SUM, COUNT e AVG' },
    { rotulo: 'COUNT asterisco versus COUNT coluna', texto: 'COUNT(*) conta todas as tuplas inclusive nulas, enquanto COUNT(coluna) ignora valores NULL' },
  ],
  ti02: [
    { rotulo: 'primeira forma normal', texto: 'na normalização relacional, a 1FN exige atributos atômicos, sem grupos repetitivos' },
    { rotulo: 'segunda e terceira formas normais', texto: 'a 2FN elimina dependências parciais da chave composta e a 3FN elimina dependências transitivas entre atributos não-chave' },
    { rotulo: 'propriedades ACID', texto: 'ACID significa Atomicidade, Consistência, Isolamento e Durabilidade' },
  ],
  ti03: [
    { rotulo: 'TCP orientado à conexão', texto: 'TCP é orientado à conexão e confiável, com controle de fluxo, controle de congestionamento e handshake em três vias SYN, SYN-ACK e ACK' },
    { rotulo: 'UDP não orientado à conexão', texto: 'UDP é não orientado à conexão, não garante entrega e é usado em aplicações como DNS, streaming e VoIP' },
    { rotulo: 'cálculo de hosts em /26', texto: 'em IPv4 com máscara /26, restam 6 bits de host e existem 2⁶ menos 2, ou seja, 62 endereços válidos para hosts' },
  ],
  ti04: [
    { rotulo: 'mutabilidade em Python', texto: 'em Python, listas e dicionários são mutáveis, enquanto tuplas e strings são imutáveis' },
    { rotulo: 'aprendizado supervisionado', texto: 'algoritmos supervisionados de Machine Learning, como regressão e classificação, usam dados rotulados' },
    { rotulo: 'aprendizado não supervisionado', texto: 'algoritmos não supervisionados, como clusterização K-Means e regras de associação, encontram padrões sem rótulos prévios' },
  ],
  in01: [
    { rotulo: 'confidencialidade com chave pública', texto: 'na criptografia assimétrica, para garantir confidencialidade cifra-se com a chave pública do destinatário, que decifra com sua chave privada' },
    { rotulo: 'assinatura digital com chave privada', texto: 'para assinatura digital, cifra-se o resumo criptográfico com a chave privada do remetente e verifica-se com sua chave pública' },
    { rotulo: 'garantias da assinatura digital', texto: 'a assinatura digital preserva autenticidade, integridade e não repúdio' },
  ],
  in02: [
    { rotulo: 'comportamento de worm', texto: 'worm se propaga automaticamente pela rede explorando vulnerabilidades, sem precisar de hospedeiro' },
    { rotulo: 'comportamento de ransomware', texto: 'ransomware sequestra dados por criptografia e exige resgate' },
    { rotulo: 'backup incremental', texto: 'backup incremental copia apenas o alterado desde o último backup de qualquer tipo e limpa o bit de arquivamento' },
    { rotulo: 'backup diferencial', texto: 'backup diferencial copia tudo o que foi alterado desde o último backup completo e não limpa o bit de arquivamento' },
  ],
  in03: [
    { rotulo: 'referências absolutas e mistas', texto: 'em Excel e Calc, o cifrão fixa coluna ou linha na cópia de fórmulas, como em $A$1 absoluta e $A1 ou A$1 mistas' },
    { rotulo: 'PROCV com correspondência exata', texto: 'PROCV com o último argumento FALSO busca correspondência exata na primeira coluna à esquerda da matriz' },
    { rotulo: 'precedência aritmética', texto: 'na precedência aritmética de planilhas, exponenciação precede multiplicação e divisão, que precedem adição e subtração' },
  ],
  in04: [
    { rotulo: 'SMTP para envio', texto: 'SMTP, nas portas 25, 465 ou 587, realiza o envio de e-mails' },
    { rotulo: 'POP3 versus IMAP', texto: 'POP3 baixa mensagens, em regra removendo-as do servidor, enquanto IMAP sincroniza mensagens mantendo-as no servidor' },
    { rotulo: 'modelos de computação em nuvem', texto: 'em nuvem, IaaS fornece infraestrutura, PaaS fornece plataforma de desenvolvimento e SaaS entrega software pronto ao usuário final' },
  ],
};

function obterAspectosTiInfo(nucleo: NucleoTiInfo): AspectoTiInfo[] {
  return ASPECTOS_TI_INFO[nucleo.id] || [
    { rotulo: nucleo.tema, texto: nucleo.correta },
  ];
}

export function gerarQuestoesExatasTiContabMassivo(): Questao[] {
  const lista: Questao[] = [];
  let seq = 1;

  // 1. CONTABILIDADE PF — NATUREZA DAS CONTAS E PARTIDAS DOBRADAS (20 contas × 10 contextos × 2 formatos = 400 questões)
  const contextosCont = [
    'No encerramento do balanço patrimonial de sociedade anônima (Lei 6.404/76)',
    'Em auditoria contábil forense conduzida por perito da Polícia Federal',
    'Na escrituração mensal pelo método das partidas dobradas (CPC 00)',
    'Durante conferência de balancete de verificação de empresa investigada',
    'Na classificação das contas patrimoniais e de resultado',
    'Em questão objetiva calibrada para o edital da Polícia Federal',
    'Durante conciliação contábil de exercício financeiro anual',
    'Na análise das demonstrações contábeis obrigatórias (BP e DRE)',
    'Em perícia econômico-financeira de contrato investigado',
    'Na revisão técnica de plano de contas empresarial brasileiro',
  ];

  for (let i = 0; i < CONTAS_CONTABEIS.length; i++) {
    const c = CONTAS_CONTABEIS[i];
    const gruposTodos = ['Ativo', 'Retificadora do Ativo', 'Passivo', 'Patrimônio Líquido', 'Retificadora do PL', 'Despesa', 'Receita'] as const;
    const outrosGrupos = gruposTodos.filter((g) => g !== c.grupo);
    const aumentaCom = c.natureza === 'DEVEDORA' ? 'DÉBITO' : 'CRÉDITO';
    const diminuiCom = c.natureza === 'DEVEDORA' ? 'CRÉDITO' : 'DÉBITO';

    for (let k = 0; k < contextosCont.length; k++) {
      const ctx = contextosCont[k];
      const bancaMC = BANCAS_PADRAO[(i + k) % BANCAS_PADRAO.length];
      const bancaCE = k % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(i * 2 + k + 1) % BANCAS_PADRAO.length];
      const ano = 2023 + ((i + k) % 4);

      lista.push(
        criarMC({
          id: `ex-cont-mc-${seq++}`,
          concursoAlvo: ['pf-agente'],
          banca: bancaMC,
          concursoOrigem: `Contabilidade Geral (${bancaMC})`,
          cargoOrigem: 'Agente / Escrivão PF',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'contabilidade-pf',
          topicoId: 'escrituracao-partidas-dobradas',
          topicoNome: 'Escrituração Contábil, Natureza das Contas e Partidas Dobradas',
          enunciado: `(${bancaMC}) ${ctx}, analisa-se a conta "${c.nome}". Qual é a classificação contábil correta quanto ao grupo e à natureza do saldo?`,
          corretaTexto: `${c.grupo} — natureza ${c.natureza} (aumenta a ${aumentaCom} e diminui a ${diminuiCom})`,
          corretaJust: `${c.dica}`,
          distratores: [
            { texto: `${c.grupo} — natureza ${c.natureza === 'DEVEDORA' ? 'CREDORA' : 'DEVEDORA'}`, just: `Grupo certo, mas natureza invertida: ${c.dica}` },
            { texto: `${outrosGrupos[0]} — natureza ${c.natureza === 'DEVEDORA' ? 'CREDORA' : 'DEVEDORA'}`, just: `Classificação incorreta: "${c.nome}" pertence ao grupo ${c.grupo}.` },
            { texto: `${outrosGrupos[1]} — natureza ${c.natureza}`, just: `Grupo incorreto: "${c.nome}" classifica-se como ${c.grupo}.` },
          ],
          explicacao: `"${c.nome}" integra o grupo ${c.grupo} com natureza ${c.natureza} (aumenta a ${aumentaCom}). ${c.dica}`,
          conceitoChave: `Natureza das Contas: Ativo/Despesa/Ret.PL = Devedora; Passivo/PL/Receita/Ret.Ativo = Credora.`,
          armadilha: 'Deixar-se enganar pelo nome em contas como Despesas Antecipadas (Ativo), Adiantamento de Clientes (Passivo) ou Ações em Tesouraria (Retificadora PL devedora).',
          estrategia: 'Verifique a essência econômica (CPC 00): é bem/direito, obrigação, redutora ou resultado?',
          dificuldade: 'Médio',
          fonteUrl: URL_CPC,
          fonteNome: 'Lei 6.404/76 e CPC 00 (R2)',
        })
      );

      const ehCerto = (i + k) % 2 === 0;
      lista.push(
        criarCE({
          id: `ex-cont-ce-${seq++}`,
          concursoAlvo: ['pf-agente'],
          banca: bancaCE,
          concursoOrigem: `Julgamento Contabilidade (${bancaCE})`,
          cargoOrigem: 'Agente / Escrivão PF',
          ano,
          numeroOriginal: seq,
          disciplinaId: 'contabilidade-pf',
          topicoId: 'escrituracao-partidas-dobradas',
          topicoNome: 'Escrituração Contábil, Natureza das Contas e Partidas Dobradas',
          enunciado: `${ctx}, a conta "${c.nome}" classifica-se como ${c.grupo}, possuindo natureza ${ehCerto ? `${c.natureza.toLowerCase()} (seu saldo aumenta por meio de lançamento a ${aumentaCom.toLowerCase()})` : `${c.natureza === 'DEVEDORA' ? 'credora' : 'devedora'} (seu saldo aumenta por meio de lançamento a ${diminuiCom.toLowerCase()})`}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `Contas patrimoniais e de resultado seguem o mecanismo das partidas dobradas (CPC 00): "${c.nome}" pertence ao grupo ${c.grupo}, possui natureza ${c.natureza} (aumenta a ${aumentaCom} e diminui a ${diminuiCom}). ${c.dica}`,
          justC: ehCerto ? `CORRETA. ${c.dica}` : `INCORRETA. A conta tem natureza ${c.natureza} (aumenta a ${aumentaCom}).`,
          justE: ehCerto ? `INCORRETA. A classificação e o mecanismo de débito/crédito estão exatos.` : `CORRETA. A natureza da conta foi invertida na assertiva.`,
          conceitoChave: `Partidas Dobradas — ${c.nome}`,
          armadilha: 'Inverter natureza de contas retificadoras (Depreciação Acumulada, PECLD, Ações em Tesouraria).',
          estrategia: 'Retificadora sempre tem natureza OPOSTA ao grupo que reduz.',
          dificuldade: 'Médio',
          fonteUrl: URL_CPC,
          fonteNome: 'Lei 6.404/76 e CPC 00',
        })
      );
    }
  }

  // 2. CONTABILIDADE PF — ÍNDICES DE LIQUIDEZ, CCL E IMPAIRMENT CPC 01 (25 balanços × 3 questões × 3 = 225 questões numéricas exatas)
  for (let idx = 0; idx < 25; idx++) {
    const pc = (idx + 2) * 10000; // 20.000 a 260.000
    const multAC = [1.5, 1.8, 2.0, 2.2, 2.5][idx % 5];
    const ac = Math.round(pc * multAC);
    const estoques = Math.round(pc * 0.5);
    const disp = Math.round(pc * 0.3);
    const ccl = ac - pc;
    const lc = ac / pc;
    const ls = (ac - estoques) / pc;
    const li = disp / pc;

    // Impairment CPC 01: valor contábil vs max(valor justo líquido, valor em uso)
    const vc = (idx + 5) * 20000;
    const vjl = vc - (idx % 3 === 0 ? 15000 : 25000);
    const vu = vc - (idx % 2 === 0 ? 10000 : 30000);
    const vr = Math.max(vjl, vu);
    const perdaImp = Math.max(0, vc - vr);

    const bancaA = BANCAS_PADRAO[idx % BANCAS_PADRAO.length];
    const bancaB = BANCAS_PADRAO[(idx + 4) % BANCAS_PADRAO.length];
    const ano = 2023 + (idx % 4);

    // 2a. Liquidez Corrente e Seca (MC)
    lista.push(
      criarMC({
        id: `ex-liq-mc-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: bancaA,
        concursoOrigem: `Análise de Balanços (${bancaA})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'contabilidade-pf',
        topicoId: 'indices-liquidez-ccl',
        topicoNome: 'Análise das Demonstrações Contábeis: Liquidez e CCL',
        enunciado: `(${bancaA}) Uma empresa apresentou Ativo Circulante de R$ ${formatarReais(ac)} (incluindo Estoques de R$ ${formatarReais(estoques)} e Disponibilidades de R$ ${formatarReais(disp)}) e Passivo Circulante de R$ ${formatarReais(pc)}. Quais são, respectivamente, a Liquidez Corrente (LC), a Liquidez Seca (LS) e o Capital Circulante Líquido (CCL)?`,
        corretaTexto: `LC = ${formatarNum(lc, 2)}; LS = ${formatarNum(ls, 2)}; CCL = R$ ${formatarReais(ccl)}`,
        corretaJust: `LC = AC/PC = ${formatarNum(lc, 2)}; LS = (AC - Estoques)/PC = ${formatarNum(ls, 2)}; CCL = AC - PC = R$ ${formatarReais(ccl)}.`,
        distratores: [
          { texto: `LC = ${formatarNum(ls, 2)}; LS = ${formatarNum(lc, 2)}; CCL = R$ ${formatarReais(ccl)}`, just: 'Inverteu Liquidez Corrente com Liquidez Seca.' },
          { texto: `LC = ${formatarNum(lc, 2)}; LS = ${formatarNum(li, 2)}; CCL = R$ ${formatarReais(ac - estoques)}`, just: 'Usou Liquidez Imediata no lugar da Seca e errou o CCL.' },
          { texto: `LC = ${formatarNum(lc + 0.5, 2)}; LS = ${formatarNum(ls + 0.3, 2)}; CCL = R$ ${formatarReais(ac + pc)}`, just: 'Somou AC + PC em vez de subtrair AC - PC.' },
        ],
        explicacao: `LC = ${ac}/${pc} = ${formatarNum(lc, 2)}; LS = (${ac}-${estoques})/${pc} = ${formatarNum(ls, 2)}; CCL = ${ac} - ${pc} = R$ ${formatarReais(ccl)}.`,
        conceitoChave: 'LC = AC/PC; LS = (AC - Estoques)/PC; LI = Disp/PC; CCL = AC - PC',
        armadilha: 'Subtrair disponibilidades em vez de estoques na Liquidez Seca ou inverter o denominador.',
        estrategia: 'Seca = "tira o que seca/encalha" (Estoques e Despesas Antecipadas).',
        dificuldade: 'Médio',
        fonteUrl: URL_CPC,
        fonteNome: 'Análise de Demonstrações Contábeis — Lei 6.404/76',
      })
    );

    // 2b. Impairment CPC 01 (MC)
    lista.push(
      criarMC({
        id: `ex-imp-mc-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: bancaB,
        concursoOrigem: `CPC 01 — Impairment (${bancaB})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'contabilidade-pf',
        topicoId: 'cpc01-impairment-estoques',
        topicoNome: 'Redução ao Valor Recuperável (CPC 01 — Impairment)',
        enunciado: `(${bancaB}) No teste de recuperabilidade (CPC 01), um equipamento possui Valor Contábil Líquido de R$ ${formatarReais(vc)}, Valor Justo Líquido de Despesas de Venda de R$ ${formatarReais(vjl)} e Valor em Uso de R$ ${formatarReais(vu)}. Qual é o Valor Recuperável e a perda por impairment a reconhecer?`,
        corretaTexto: `Valor Recuperável = R$ ${formatarReais(vr)}; Perda por Impairment = R$ ${formatarReais(perdaImp)}`,
        corretaJust: `Valor Recuperável = MAIOR entre Valor Justo Líquido (R$ ${formatarReais(vjl)}) e Valor em Uso (R$ ${formatarReais(vu)}) = R$ ${formatarReais(vr)}. Perda = VC - VR = R$ ${formatarReais(perdaImp)}.`,
        distratores: [
          { texto: `Valor Recuperável = R$ ${formatarReais(Math.min(vjl, vu))}; Perda por Impairment = R$ ${formatarReais(vc - Math.min(vjl, vu))}`, just: 'Pegadinha clássica: usou o MENOR valor em vez do MAIOR entre VJL e Valor em Uso.' },
          { texto: `Valor Recuperável = R$ ${formatarReais(vc)}; Perda por Impairment = R$ 0,00`, just: 'Há perda porque o Valor Contábil excede o Valor Recuperável.' },
          { texto: `Valor Recuperável = R$ ${formatarReais(Math.round((vjl + vu) / 2))}; Perda por Impairment = R$ ${formatarReais(vc - Math.round((vjl + vu) / 2))}`, just: 'CPC 01 não utiliza média aritmética, mas o maior dos dois valores.' },
        ],
        explicacao: `CPC 01 (R1): Valor Recuperável = max(VJL, VU) = R$ ${formatarReais(vr)}. Como VC (${formatarReais(vc)}) > VR (${formatarReais(vr)}), reconhece-se perda de R$ ${formatarReais(perdaImp)}.`,
        conceitoChave: 'Impairment (CPC 01): VR = max(Valor Justo Líquido, Valor em Uso); Perda = max(0, VC - VR).',
        armadilha: 'Usar o menor valor (regra de Estoques CPC 16) no lugar do maior valor (regra do CPC 01).',
        estrategia: 'Impairment = MAIOR dos dois (empresa escolhe a melhor alternativa econômica: vender ou usar).',
        dificuldade: 'Difícil',
        fonteUrl: URL_CPC,
        fonteNome: 'Pronunciamento Técnico CPC 01 (R1)',
      })
    );

    // 2c. CE equilibrado sobre Liquidez / Impairment
    const ehCertoImp = idx % 2 === 0;
    lista.push(
      criarCE({
        id: `ex-cont-num-ce-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: idx % 2 === 0 ? 'CEBRASPE / CESPE' : bancaA,
        concursoOrigem: `Julgamento Contábil (${bancaA})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'contabilidade-pf',
        topicoId: 'cpc01-impairment-estoques',
        topicoNome: 'Análise de Balanços e CPC 01 (Impairment)',
        enunciado: `Em balanço com Ativo Circulante de R$ ${formatarReais(ac)}, Estoques de R$ ${formatarReais(estoques)} e Passivo Circulante de R$ ${formatarReais(pc)}, ${ehCertoImp ? `a Liquidez Corrente é ${formatarNum(lc, 2)} e o Capital Circulante Líquido positivo soma R$ ${formatarReais(ccl)}` : `a Liquidez Seca é igual a ${formatarNum(lc, 2)} porque os estoques não são excluídos do numerador`}.`,
        gabarito: ehCertoImp ? 'C' : 'E',
        explicacao: `Na análise de balanços (Lei nº 6.404/76): LC = AC / PC = ${formatarNum(lc, 2)}; LS = (AC − Estoques) / PC = ${formatarNum(ls, 2)} (exclui estoques e despesas antecipadas); e CCL = AC − PC = R$ ${formatarReais(ccl)}.`,
        justC: ehCertoImp ? 'CORRETA. Cálculos exatos de LC e CCL.' : 'INCORRETA. A Liquidez Seca exclui os estoques do numerador.',
        justE: ehCertoImp ? 'INCORRETA. Os valores de LC e CCL estão corretos.' : 'CORRETA. A assertiva errou o conceito de Liquidez Seca.',
        conceitoChave: 'Fórmulas de Liquidez e CCL',
        armadilha: 'Confundir numerador de Liquidez Corrente e Liquidez Seca.',
        estrategia: 'LC usa AC total; LS subtrai Estoques (e Despesas Antecipadas).',
        dificuldade: 'Médio',
        fonteUrl: URL_CPC,
        fonteNome: 'Análise Contábil — Lei 6.404/76',
      })
    );
  }

  // 3. ESTATÍSTICA PF — INTERVALO DE CONFIANÇA, REGRESSÃO LINEAR & COEF. VARIAÇÃO (30 conjuntos × 6 = 180 + 30 × 6 = 180 + 30 × 6 = 180 = 540 questões exatas!)
  const tamanhosN = [16, 25, 36, 64, 100, 144, 400];
  const zTabela = [
    { conf: '95%', z: 1.96 },
    { conf: '90%', z: 1.64 },
    { conf: '99%', z: 2.58 },
  ];

  for (let i = 0; i < 35; i++) {
    const n = tamanhosN[i % tamanhosN.length];
    const raizN = Math.sqrt(n);
    const sigma = (2 + (i % 7)) * raizN; // garante erro padrão = sigma / sqrt(n) inteiro!
    const ep = sigma / raizN;
    const xBar = 50 + i * 3;
    const zObj = zTabela[i % zTabela.length];
    const margem = Number((zObj.z * ep).toFixed(2));
    const limInf = Number((xBar - margem).toFixed(2));
    const limSup = Number((xBar + margem).toFixed(2));
    const bancaA = BANCAS_PADRAO[i % BANCAS_PADRAO.length];
    const bancaB = BANCAS_PADRAO[(i + 3) % BANCAS_PADRAO.length];
    const ano = 2023 + (i % 4);

    // 3a. Intervalo de Confiança (MC + CE C + CE E = 105 questões)
    lista.push(
      criarMC({
        id: `ex-ic-mc-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: bancaA,
        concursoOrigem: `Estatística Inferencial (${bancaA})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'estatistica-pf',
        topicoId: 'intervalo-confianca-inferencia',
        topicoNome: 'Inferência Estatística: Intervalo de Confiança e Erro Padrão',
        enunciado: `(${bancaA}) De uma população normal com desvio padrão conhecido σ = ${sigma}, extraiu-se amostra aleatória de tamanho n = ${n}, obtendo média amostral X̄ = ${xBar}. Adotando Z = ${formatarNum(zObj.z, 2)} para confiança de ${zObj.conf}, qual é o erro padrão da média e o intervalo de confiança bilateral para μ?`,
        corretaTexto: `Erro padrão = ${ep}; IC(${zObj.conf}) = [${formatarNum(limInf, 2)}; ${formatarNum(limSup, 2)}]`,
        corretaJust: `EP = σ/√n = ${sigma}/${raizN} = ${ep}. Margem de erro E = Z·EP = ${formatarNum(zObj.z, 2)} × ${ep} = ${formatarNum(margem, 2)}. IC = ${xBar} ± ${formatarNum(margem, 2)} = [${formatarNum(limInf, 2)}; ${formatarNum(limSup, 2)}].`,
        distratores: [
          { texto: `Erro padrão = ${sigma}; IC(${zObj.conf}) = [${formatarNum(xBar - zObj.z * sigma, 2)}; ${formatarNum(xBar + zObj.z * sigma, 2)}]`, just: 'Esqueceu de dividir o desvio padrão por √n.' },
          { texto: `Erro padrão = ${formatarNum(sigma / n, 2)}; IC(${zObj.conf}) = [${formatarNum(xBar - zObj.z * (sigma / n), 2)}; ${formatarNum(xBar + zObj.z * (sigma / n), 2)}]`, just: 'Dividiu por n em vez de √n.' },
          { texto: `Erro padrão = ${ep}; IC(${zObj.conf}) = [${formatarNum(xBar - ep, 2)}; ${formatarNum(xBar + ep, 2)}]`, just: 'Esqueceu de multiplicar o erro padrão pelo escore Z.' },
        ],
        explicacao: `No Intervalo de Confiança para média com σ conhecido: primeiro calcula-se o erro padrão EP = σ / √n = ${sigma} / √${n} = ${ep}; depois a margem E = Z · EP = ${formatarNum(zObj.z, 2)} × ${ep} = ${formatarNum(margem, 2)}, resultando em IC(${zObj.conf}) = [${formatarNum(limInf, 2)}; ${formatarNum(limSup, 2)}].`,
        conceitoChave: 'IC = X̄ ± Z · (σ / √n). Quadruplicar n reduz a margem de erro pela metade.',
        armadilha: 'Dividir por n em vez de √n ou esquecer o multiplicador Z.',
        estrategia: 'Calcule primeiro √n, depois EP = σ/√n, depois E = Z·EP e some/subtraia de X̄.',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Estatística Inferencial — Edital Polícia Federal',
      })
    );

    const ehCertoIC = i % 2 === 0;
    lista.push(
      criarCE({
        id: `ex-ic-ce-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: i % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
        concursoOrigem: `Julgamento Estatística (${bancaB})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'estatistica-pf',
        topicoId: 'intervalo-confianca-inferencia',
        topicoNome: 'Inferência Estatística: Intervalo de Confiança e Erro Padrão',
        enunciado: `Em estimação da média populacional com σ = ${sigma}, n = ${n}, X̄ = ${xBar} e Z = ${formatarNum(zObj.z, 2)} (${zObj.conf}), ${ehCertoIC ? `o erro padrão da média é ${ep}, a amplitude total do intervalo é ${formatarNum(2 * margem, 2)} e quadruplicar a amostra para ${4 * n} reduziria a margem de erro pela metade` : `a margem de erro vale ${formatarNum(margem, 2)} e dobrar o tamanho da amostra para ${2 * n} reduziria exatamente pela metade a margem de erro`}.`,
        gabarito: ehCertoIC ? 'C' : 'E',
        explicacao: `Como a margem de erro é proporcional a 1/√n, para reduzi-la pela metade é necessário QUADRUPLICAR (4×) o tamanho da amostra, e não apenas dobrar (2×). Aplicação ao item: com n = ${n}, erro padrão ${ep} e margem ${formatarNum(margem, 2)}, dobrar para ${2 * n} dividiria a margem por √2; apenas a amostra ${4 * n} reduziria a margem pela metade.`,
        justC: ehCertoIC ? 'CORRETA. EP = σ/√n, amplitude = 2E e 4n -> E/2.' : 'INCORRETA. Dobrar n divide a margem por √2 (~1,41), não por 2.',
        justE: ehCertoIC ? 'INCORRETA. Todos os cálculos e a propriedade de √n estão exatos.' : 'CORRETA. Pegadinha clássica do CEBRASPE: para cortar o erro pela metade, precisa de 4n.',
        conceitoChave: 'Relação raiz quadrada no tamanho da amostra: n' + ' = 4n => E' + ' = E/2',
        armadilha: 'Achar que dobrar n reduz o erro pela metade (na verdade precisa quadruplicar n).',
        estrategia: 'Lembre-se sempre da raiz quadrada no denominador: √4 = 2.',
        dificuldade: 'Difícil',
        fonteUrl: URL_PF,
        fonteNome: 'Estatística Inferencial — Edital PF',
      })
    );

    // 3b. Regressão Linear Simples & Coeficiente de Determinação R² = r² (35 × 2 = 70 questões)
    const b0 = 10 + (i % 9) * 5;
    const b1 = 2 + (i % 6);
    const xVal = 4 + (i % 10);
    const yChap = b0 + b1 * xVal;
    const rList = [-0.9, -0.8, -0.7, -0.6, 0.6, 0.7, 0.8, 0.9];
    const rVal = rList[i % rList.length];
    const r2Pct = Math.round(rVal * rVal * 100);

    lista.push(
      criarMC({
        id: `ex-reg-mc-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: bancaB,
        concursoOrigem: `Regressão e Correlação (${bancaB})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'estatistica-pf',
        topicoId: 'regressao-linear-correlacao',
        topicoNome: 'Regressão Linear Simples, Correlação (r) e Determinação (R²)',
        enunciado: `(${bancaB}) Um modelo de regressão linear simples ajustado por Mínimos Quadrados Ordinários gerou a equação Ŷ = ${b0} + ${b1}X, com coeficiente de correlação linear de Pearson r = ${formatarNum(rVal, 1)}. Qual é o valor predito Ŷ para X = ${xVal} e o percentual da variabilidade de Y explicado pelo modelo (R²)?`,
        corretaTexto: `Ŷ = ${yChap} e R² = ${r2Pct}%`,
        corretaJust: `Ŷ = ${b0} + ${b1}×${xVal} = ${yChap}. Na regressão linear simples, R² = r² = (${formatarNum(rVal, 1)})² = ${formatarNum(rVal * rVal, 2)} = ${r2Pct}% (sempre positivo!).`,
        distratores: [
          { texto: `Ŷ = ${yChap} e R² = ${Math.round(rVal * 100)}%`, just: 'Confundiu R² com r (R² = r² e nunca é negativo).' },
          { texto: `Ŷ = ${b0 * xVal + b1} e R² = ${r2Pct}%`, just: 'Inverteu o intercepto β₀ com o coeficiente angular β₁.' },
          { texto: `Ŷ = ${yChap + b1} e R² = ${100 - r2Pct}%`, just: 'Usou 1 - R² (variância não explicada) e errou a substituição de X.' },
        ],
        explicacao: `Na reta de regressão linear simples Ŷ = β₀ + β₁X ajustada por MQO, para X = ${xVal} tem-se Ŷ = ${b0} + ${b1}×(${xVal}) = ${yChap}. Já o coeficiente de determinação vale R² = r² = (${formatarNum(rVal, 1)})² = ${r2Pct}% (sempre não negativo, mesmo quando r < 0).`,
        conceitoChave: 'Ŷ = β₀ + β₁X; na regressão simples R² = r² ∈ [0, 1].',
        armadilha: 'Manter sinal negativo em R² quando r < 0 ou confundir R² com r.',
        estrategia: 'Eleve r ao quadrado (sempre fica >= 0) e multiplique por 100 para obter o percentual explicado.',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Estatística — Regressão Linear Simples (MQO)',
      })
    );

    const ehCertoReg = i % 2 === 1;
    lista.push(
      criarCE({
        id: `ex-reg-ce-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: i % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
        concursoOrigem: `Julgamento Regressão (${bancaA})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'estatistica-pf',
        topicoId: 'regressao-linear-correlacao',
        topicoNome: 'Regressão Linear Simples, Correlação (r) e Determinação (R²)',
        enunciado: `Em regressão linear simples Ŷ = ${b0} + ${b1}X com correlação de Pearson r = ${formatarNum(rVal, 1)}, ${ehCertoReg ? `cada aumento de 1 unidade em X eleva o valor esperado de Ŷ em ${b1} unidades e o modelo explica ${r2Pct}% da variação total de Y` : `o coeficiente de determinação R² vale ${formatarNum(rVal, 1)} e indica que ${100 - r2Pct}% da variabilidade de Y é explicada pela reta ajustada`}.`,
        gabarito: ehCertoReg ? 'C' : 'E',
        explicacao: `β₁ = ${b1} mede a variação média de Ŷ por unidade de X; R² = r² = ${r2Pct}% explica a variação total de Y.`,
        justC: ehCertoReg ? 'CORRETA. Interpretação exata de β₁ e R² = r².' : 'INCORRETA. R² = r² = ' + r2Pct + '% (e não r nem 1 - R²).',
        justE: ehCertoReg ? 'INCORRETA. A interpretação dos parâmetros está perfeita.' : 'CORRETA. A assertiva confundiu r com R² e com a variação residual.',
        conceitoChave: 'Interpretação de β₁ e R² = r²',
        armadilha: 'Confundir R² (variação explicada) com 1 - R² (variação residual) ou com r.',
        estrategia: 'Cheque sempre se r foi elevado ao quadrado.',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Estatística — Regressão Linear Simples',
      })
    );

    // 3c. Coeficiente de Variação CV = (σ/μ)*100% (35 × 2 = 70 questões)
    const mediaCV = (4 + (i % 8)) * 10; // 40 a 110
    const dpCV = Math.round(mediaCV * ([0.1, 0.15, 0.2, 0.25, 0.3][i % 5]));
    const cvPct = Math.round((dpCV / mediaCV) * 100);
    const cvClass = cvPct <= 15 ? 'baixa dispersão (série homogênea)' : cvPct <= 30 ? 'dispersão moderada' : 'alta dispersão (série heterogênea)';

    lista.push(
      criarMC({
        id: `ex-cv-mc-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: bancaA,
        concursoOrigem: `Estatística Descritiva (${bancaA})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'estatistica-pf',
        topicoId: 'medidas-dispersao-cv',
        topicoNome: 'Medidas de Dispersão: Variância, Desvio Padrão e Coeficiente de Variação',
        enunciado: `(${bancaA}) Um conjunto de dados operacionais apresentou média aritmética igual a ${mediaCV} e desvio padrão igual a ${dpCV}. Qual é o Coeficiente de Variação (CV) de Pearson desse conjunto?`,
        corretaTexto: `${cvPct}% (medida adimensional de dispersão relativa)`,
        corretaJust: `CV = (s / X̄) × 100% = (${dpCV} / ${mediaCV}) × 100% = ${cvPct}% (${cvClass}).`,
        distratores: [
          { texto: `${Math.round((mediaCV / dpCV) * 100)}%`, just: 'Inverteu a fórmula dividindo a média pelo desvio padrão.' },
          { texto: `${cvPct * 2}%`, just: 'Cálculo incorreto da razão desvio padrão / média.' },
          { texto: `${dpCV}% (igual ao próprio desvio padrão absoluto)`, just: 'Confundiu desvio padrão absoluto com coeficiente de variação relativo.' },
        ],
        explicacao: `CV = (${dpCV} / ${mediaCV}) × 100% = ${cvPct}%. Por ser adimensional, permite comparar a dispersão de variáveis em unidades diferentes.`,
        conceitoChave: 'CV = (σ / μ) × 100% — medida relativa e adimensional.',
        armadilha: 'Usar a variância (σ²) em vez do desvio padrão (σ) no numerador do CV.',
        estrategia: 'Sempre extraia a raiz quadrada caso o enunciado dê a variância, e divida pela média.',
        dificuldade: 'Fácil',
        fonteUrl: URL_PF,
        fonteNome: 'Estatística Descritiva — Edital PF',
      })
    );

    const ehCertoCV = i % 2 === 0;
    lista.push(
      criarCE({
        id: `ex-cv-ce-${seq++}`,
        concursoAlvo: ['pf-agente'],
        banca: i % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
        concursoOrigem: `Julgamento Descritiva (${bancaB})`,
        cargoOrigem: 'Agente / Escrivão PF',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'estatistica-pf',
        topicoId: 'medidas-dispersao-cv',
        topicoNome: 'Medidas de Dispersão e Propriedades de Média/Variância',
        enunciado: `Considere uma série de dados com média ${mediaCV} e desvio padrão ${dpCV}. Se todos os valores dessa série forem acrescidos de uma constante +10, ${ehCertoCV ? `a nova média passará a ${mediaCV + 10}, enquanto o desvio padrão permanecerá inalterado em ${dpCV} (reduzindo o Coeficiente de Variação)` : `tanto a média quanto o desvio padrão serão acrescidos de 10 unidades, mantendo o Coeficiente de Variação igual a ${cvPct}%`}.`,
        gabarito: ehCertoCV ? 'C' : 'E',
        explicacao: `Somar uma constante k desloca a média em +k (${mediaCV + 10}), mas NÃO altera a variância nem o desvio padrão (continua ${dpCV}), o que reduz o CV.`,
        justC: ehCertoCV ? 'CORRETA. Desvio padrão é invariante à soma de constante.' : 'INCORRETA. Somar constante não altera o desvio padrão.',
        justE: ehCertoCV ? 'INCORRETA. Propriedade exata de translação de dados.' : 'CORRETA. Pegadinha clássica: soma de constante só muda média/mediana, nunca desvio padrão.',
        conceitoChave: 'Y = X + k => Média(Y) = Média(X) + k; DP(Y) = DP(X).',
        armadilha: 'Achar que somar constante altera desvio padrão ou variância (só multiplicação por constante altera!).',
        estrategia: 'Soma/subtração de constante desloca tudo junto sem espalhar os dados -> DP não muda.',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Estatística Descritiva — Propriedades de Dispersão',
      })
    );
  }

  // 4. PERMISSÕES LINUX CHMOD (15 permissões × 8 contextos × 2 = 240 questões — ti-avancada-pf e informatica)
  const contextosLinux = [
    'Em servidor Linux de banco de dados da Polícia Federal',
    'Na configuração de permissões de arquivo de log no Ubuntu Server',
    'Durante hardening de estação de trabalho pericial Linux',
    'Em script de automação administrativa executado via terminal Bash',
    'Na auditoria de segurança de diretórios críticos do sistema (/etc e /var)',
    'Durante configuração de chaves criptográficas e diretórios de usuário',
    'Em questão técnica de sistemas operacionais Linux para concursos',
    'Na verificação de controle de acesso discricionário (DAC) no Linux',
  ];

  for (let i = 0; i < PERMISSOES_LINUX.length; i++) {
    const p = PERMISSOES_LINUX[i];
    const outras = PERMISSOES_LINUX.filter((x) => x.octal !== p.octal);

    for (let k = 0; k < contextosLinux.length; k++) {
      const ctx = contextosLinux[k];
      const bancaMC = BANCAS_PADRAO[(i + k) % BANCAS_PADRAO.length];
      const bancaCE = k % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(i * 2 + k + 3) % BANCAS_PADRAO.length];
      const ano = 2023 + ((i + k) % 4);
      const discId = (i + k) % 2 === 0 ? 'ti-avancada-pf' : 'informatica';
      const alvo = discId === 'ti-avancada-pf' ? (['pf-agente'] as Questao['concursoAlvo']) : TODAS_CARREIRAS;

      lista.push(
        criarMC({
          id: `ex-lnx-mc-${seq++}`,
          concursoAlvo: alvo,
          banca: bancaMC,
          concursoOrigem: `Sistemas Linux (${bancaMC})`,
          cargoOrigem: discId === 'ti-avancada-pf' ? 'Agente / Escrivão PF' : 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: discId,
          topicoId: 'linux-permissoes-chmod',
          topicoNome: 'Linux: Permissões de Arquivos e Comando chmod (Octal/Simbólico)',
          enunciado: `(${bancaMC}) ${ctx}, um administrador executa o comando "chmod ${p.octal} arquivo.dat" (padrão típico de ${p.usoComum}). Qual representação simbólica (dono/grupo/outros) corresponde exatamente a essa permissão?`,
          corretaTexto: `${p.simbolico} — dono: ${p.dono}; grupo: ${p.grupo}; outros: ${p.outros}`,
          corretaJust: `Na tabela octal (r=4, w=2, x=1), ${p.octal} converte-se dígito a dígito em ${p.simbolico}.`,
          distratores: [
            { texto: `${outras[(i + k) % outras.length].simbolico}`, just: `Corresponde ao octal ${outras[(i + k) % outras.length].octal}, e não ${p.octal}.` },
            { texto: `${outras[(i + k + 3) % outras.length].simbolico}`, just: `Corresponde ao octal ${outras[(i + k + 3) % outras.length].octal}, e não ${p.octal}.` },
            { texto: `${outras[(i + k + 7) % outras.length].simbolico}`, just: `Corresponde ao octal ${outras[(i + k + 7) % outras.length].octal}, e não ${p.octal}.` },
          ],
          explicacao: `No sistema octal de permissões POSIX/Linux, cada trio (dono, grupo, outros) soma os bits r=4 (leitura), w=2 (escrita) e x=1 (execução). Convertendo cada dígito de "${p.octal}", obtém-se "${p.simbolico}" (${p.dono}; ${p.grupo}; ${p.outros}).`,
          conceitoChave: 'Octal Linux: r=4, w=2, x=1 (7=rwx, 6=rw-, 5=r-x, 4=r--, 1=--x, 0=---).',
          armadilha: 'Confundir 5 (r-x = 4+1) com 6 (rw- = 4+2) ou inverter a ordem dono/grupo/outros.',
          estrategia: 'Decodifique cada dígito isoladamente somando 4(r) + 2(w) + 1(x).',
          dificuldade: 'Fácil',
          fonteUrl: URL_RFC,
          fonteNome: 'POSIX / Linux Manual — chmod(1)',
        })
      );

      const ehCerto = (i + k) % 2 === 0;
      const simbErrado = outras[(i + k + 1) % outras.length].simbolico;
      lista.push(
        criarCE({
          id: `ex-lnx-ce-${seq++}`,
          concursoAlvo: alvo,
          banca: bancaCE,
          concursoOrigem: `Julgamento Linux (${bancaCE})`,
          cargoOrigem: discId === 'ti-avancada-pf' ? 'Agente / Escrivão PF' : 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: discId,
          topicoId: 'linux-permissoes-chmod',
          topicoNome: 'Linux: Permissões de Arquivos e Comando chmod',
          enunciado: `${ctx}, o comando "chmod ${p.octal} recurso" aplica a máscara simbólica "${ehCerto ? p.simbolico : simbErrado}" (onde r=4, w=2, x=1).`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `Octal ${p.octal} equivale exatamente a ${p.simbolico} (dono: ${p.dono}; grupo: ${p.grupo}; outros: ${p.outros}).`,
          justC: ehCerto ? `CORRETA. ${p.octal} = ${p.simbolico}.` : `INCORRETA. ${p.octal} equivale a ${p.simbolico}, e não ${simbErrado}.`,
          justE: ehCerto ? 'INCORRETA. A conversão octal-simbólica está exata.' : `CORRETA. A máscara simbólica correta para ${p.octal} é ${p.simbolico}.`,
          conceitoChave: `chmod ${p.octal} = ${p.simbolico}`,
          armadilha: 'Trocar bits de escrita (2) e execução (1).',
          estrategia: 'Some os pesos 4-2-1 para cada trio de letras.',
          dificuldade: 'Fácil',
          fonteUrl: URL_RFC,
          fonteNome: 'POSIX / Linux Manual — chmod(1)',
        })
      );
    }
  }

  // 5. NÚCLEOS DE TI AVANÇADA PF (4) E INFORMÁTICA (4) = 8 núcleos × 18 contextos × 3 = 432 questões!
  for (let nIdx = 0; nIdx < NUCLEOS_TI_INFO.length; nIdx++) {
    const n = NUCLEOS_TI_INFO[nIdx];
    for (let cIdx = 0; cIdx < CONTEXTOS_TI.length; cIdx++) {
      const ctx = CONTEXTOS_TI[cIdx];
      const bancaMC = BANCAS_PADRAO[(nIdx + cIdx) % BANCAS_PADRAO.length];
      const bancaCE = cIdx % 2 === 0 ? 'CEBRASPE / CESPE' : BANCAS_PADRAO[(nIdx * 3 + cIdx) % BANCAS_PADRAO.length];
      const ano = 2023 + ((nIdx + cIdx) % 4);
      const aspectos = obterAspectosTiInfo(n);
      const aspecto = aspectos[cIdx % aspectos.length];
      const regraFoco = aspecto.texto.charAt(0).toUpperCase() + aspecto.texto.slice(1) + '.';

      lista.push(
        criarMC({
          id: `ex-ti-mc-${seq++}`,
          concursoAlvo: n.concursos,
          banca: bancaMC,
          concursoOrigem: `${n.disciplinaId === 'ti-avancada-pf' ? 'TI Avançada PF' : 'Informática'} (${bancaMC})`,
          cargoOrigem: n.disciplinaId === 'ti-avancada-pf' ? 'Agente / Escrivão PF' : 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `(${bancaMC}) ${ctx}, avalia-se conhecimento técnico sobre ${n.tema}, com foco em ${aspecto.rotulo}. Assinale a alternativa tecnicamente correta:`,
          corretaTexto: regraFoco,
          corretaJust: `Em conformidade técnica com ${n.fundamento}.`,
          distratores: n.distratores.map((d) => ({
            texto: d.charAt(0).toUpperCase() + d.slice(1) + '.',
            just: `Conceito incorreto segundo ${n.fundamento}.`,
          })),
          explicacao: `${n.fundamento}: no recorte cobrado (${aspecto.rotulo}), a regra técnica correta é que ${aspecto.texto}. Regra completa do núcleo: ${n.correta}.`,
          conceitoChave: n.fundamento,
          armadilha: 'Inversão de chaves na assinatura digital, troca de WHERE/HAVING ou confusão entre backups/protocolos.',
          estrategia: 'Associe cada protocolo ou conceito à sua função exata antes de marcar.',
          dificuldade: 'Médio',
          fonteUrl: URL_RFC,
          fonteNome: n.fundamento,
        })
      );

      const modoAssertiva = cIdx % 4;
      const aspectoAlternativo = aspectos[(cIdx + 1) % aspectos.length];
      const tesesIncorretas = [n.falsa, ...n.distratores];
      const assertivaJulgada =
        modoAssertiva === 0
          ? aspecto.texto
          : modoAssertiva === 1
          ? aspectoAlternativo.texto
          : tesesIncorretas[(cIdx + nIdx) % tesesIncorretas.length];
      const ehCerto = modoAssertiva <= 1;
      const aspectoResposta = modoAssertiva === 1 ? aspectoAlternativo : aspecto;
      lista.push(
        criarCE({
          id: `ex-ti-ce-${seq++}`,
          concursoAlvo: n.concursos,
          banca: bancaCE,
          concursoOrigem: `Julgamento TI (${bancaCE})`,
          cargoOrigem: n.disciplinaId === 'ti-avancada-pf' ? 'Agente / Escrivão PF' : 'Todas as Carreiras',
          ano,
          numeroOriginal: seq,
          disciplinaId: n.disciplinaId,
          topicoId: n.topicoId,
          topicoNome: n.topicoNome,
          enunciado: `${ctx}, acerca de ${n.tema}, julgue o item seguinte: ${assertivaJulgada}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: ehCerto
            ? `CERTO. ${n.fundamento}: no recorte de ${aspectoResposta.rotulo}, a assertiva reproduz a regra técnica vigente (${aspectoResposta.texto}). Regra completa do núcleo: ${n.correta}.`
            : `ERRADO. A proposição analisada contraria ${n.fundamento}. A regra técnica correta do núcleo é: ${n.correta}.`,
          justC: ehCerto ? `CORRETA. Reproduz o recorte de ${aspectoResposta.rotulo}.` : 'INCORRETA. Há inversão técnica no enunciado.',
          justE: ehCerto ? 'INCORRETA. A afirmação técnica está correta.' : 'CORRETA. O item contraria os fundamentos técnicos.',
          conceitoChave: n.fundamento,
          armadilha: 'Pegadinha clássica de inversão de conceitos técnicos de TI.',
          estrategia: 'Valide palavras-chave como chave privada/pública, WHERE/HAVING, FIFO/LIFO e portas padrão.',
          dificuldade: 'Médio',
          fonteUrl: URL_RFC,
          fonteNome: n.fundamento,
        })
      );

      if (cIdx < 12) {
        const ehCertoEx = (nIdx + cIdx) % 2 === 1;
        const aspectoExtra = aspectos[(cIdx + 2) % aspectos.length];
        const tesesIncorretasExtra = [n.falsa, ...n.distratores];
        const assertivaExtra = ehCertoEx
          ? aspectoExtra.texto
          : tesesIncorretasExtra[(cIdx + nIdx + 1) % tesesIncorretasExtra.length];
        const bancaEx = BANCAS_PADRAO[(nIdx + cIdx + 5) % BANCAS_PADRAO.length];
        lista.push(
          criarCE({
            id: `ex-ti-ex-${seq++}`,
            concursoAlvo: n.concursos,
            banca: bancaEx,
            concursoOrigem: `Bateria Técnica (${bancaEx})`,
            cargoOrigem: n.disciplinaId === 'ti-avancada-pf' ? 'Agente / Escrivão PF' : 'Todas as Carreiras',
            ano,
            numeroOriginal: seq,
            disciplinaId: n.disciplinaId,
            topicoId: n.topicoId,
            topicoNome: n.topicoNome,
            enunciado: `Em verificação técnica (${ctx.toLowerCase()}) sobre ${n.tema}, julgue a afirmação: ${assertivaExtra}.`,
            gabarito: ehCertoEx ? 'C' : 'E',
            explicacao: ehCertoEx
              ? `CERTO. ${n.fundamento}: a proposição reproduz o recorte de ${aspectoExtra.rotulo} (${aspectoExtra.texto}). Regra completa do núcleo: ${n.correta}.`
              : `ERRADO. A proposição reproduz um distrator técnico e contraria ${n.fundamento}. A regra correta do núcleo é: ${n.correta}.`,
            justC: ehCertoEx ? `CORRETA. Reproduz o recorte de ${aspectoExtra.rotulo}.` : 'INCORRETA.',
            justE: ehCertoEx ? 'INCORRETA.' : 'CORRETA.',
            conceitoChave: n.fundamento,
            armadilha: 'Distrator técnico comum em provas da PF e carreiras policiais.',
            estrategia: 'Revise a definição canônica de cada protocolo/comando.',
            dificuldade: 'Difícil',
            fonteUrl: URL_RFC,
            fonteNome: n.fundamento,
          })
        );
      }
    }
  }

  // 6. RACIOCÍNIO LÓGICO E MATEMÁTICA — JUROS COMPOSTOS, AUMENTOS SUCESSIVOS, COMBINATÓRIA E CONJUNTOS (60 cenários × 6 = 360 questões exatas!)
  // 6a. Juros Compostos & Aumentos/Descontos Sucessivos (45 cenários × 3 = 135 questões)
  const taxasJC = [10, 20, 5, 15, 25];
  for (let i = 0; i < 45; i++) {
    const cap = (i + 1) * 1000;
    const taxa = taxasJC[i % taxasJC.length];
    const t = i % 2 === 0 ? 2 : 3;
    const montante = Number((cap * Math.pow(1 + taxa / 100, t)).toFixed(2));
    const juros = Number((montante - cap).toFixed(2));
    const jurosSimples = Number((cap * (taxa / 100) * t).toFixed(2));
    const bancaA = BANCAS_PADRAO[i % BANCAS_PADRAO.length];
    const bancaB = BANCAS_PADRAO[(i + 5) % BANCAS_PADRAO.length];
    const ano = 2023 + (i % 4);

    lista.push(
      criarMC({
        id: `ex-jc-mc-${seq++}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: bancaA,
        concursoOrigem: `Matemática Financeira (${bancaA})`,
        cargoOrigem: 'Todas as Carreiras',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'juros-compostos-porcentagem',
        topicoNome: 'Juros Compostos, Porcentagem e Variações Sucessivas',
        enunciado: `(${bancaA}) Um capital de R$ ${formatarReais(cap)} é aplicado em regime de juros compostos à taxa de ${taxa}% ao período durante ${t} períodos consecutivos. Qual é o montante acumulado e o total de juros produzidos ao final do prazo?`,
        corretaTexto: `Montante = R$ ${formatarReais(montante)} (Juros = R$ ${formatarReais(juros)})`,
        corretaJust: `M = C·(1 + i)^t = ${cap} × (1,${taxa < 10 ? '0' + taxa : taxa})^${t} = R$ ${formatarReais(montante)}. J = M - C = R$ ${formatarReais(juros)}.`,
        distratores: [
          { texto: `Montante = R$ ${formatarReais(cap + jurosSimples)} (Juros = R$ ${formatarReais(jurosSimples)})`, just: 'Calculou por juros SIMPLES em vez de juros compostos (esqueceu os juros sobre juros).' },
          { texto: `Montante = R$ ${formatarReais(montante + cap * (taxa / 100))} (Juros = R$ ${formatarReais(juros + cap * (taxa / 100))})`, just: 'Aplicou um período adicional indevido.' },
          { texto: `Montante = R$ ${formatarReais(cap * (1 + taxa / 100))} (Juros = R$ ${formatarReais(cap * (taxa / 100))})`, just: 'Calculou apenas o primeiro período.' },
        ],
        explicacao: `Pela fórmula dos juros compostos M = C(1+i)^t: R$ ${formatarReais(cap)} × (${formatarNum(1 + taxa / 100, 2)})^${t} = R$ ${formatarReais(montante)}, gerando juros de R$ ${formatarReais(juros)}.`,
        conceitoChave: 'Juros Compostos: M = C · (1 + i)^t (juros incidem sobre o montante anterior).',
        armadilha: 'Somar as taxas linearmente (juros simples) em vez de multiplicar fatores (1+i).',
        estrategia: 'Aplique o fator multiplicativo (1+i) passo a passo a cada período.',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Matemática Financeira — Editais Policiais',
      })
    );

    const ehCertoJC = i % 2 === 0;
    lista.push(
      criarCE({
        id: `ex-jc-ce-${seq++}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: i % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
        concursoOrigem: `Julgamento Matemática (${bancaB})`,
        cargoOrigem: 'Todas as Carreiras',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'juros-compostos-porcentagem',
        topicoNome: 'Juros Compostos e Variações Percentuais',
        enunciado: `Ao aplicar R$ ${formatarReais(cap)} sob capitalização composta à taxa de ${taxa}% ao período por ${t} períodos, ${ehCertoJC ? `o montante final atinge R$ ${formatarReais(montante)}, superando em R$ ${formatarReais(Number((juros - jurosSimples).toFixed(2)))} o rendimento obtido em juros simples` : `o rendimento total em juros compostos equivale exatamente a R$ ${formatarReais(jurosSimples)}, idêntico ao regime de juros simples`}.`,
        gabarito: ehCertoJC ? 'C' : 'E',
        explicacao: `Em juros compostos: J = R$ ${formatarReais(juros)}; em juros simples: J = R$ ${formatarReais(jurosSimples)}. Diferença = R$ ${formatarReais(Number((juros - jurosSimples).toFixed(2)))}.`,
        justC: ehCertoJC ? 'CORRETA. Cálculos compostos e diferença exatos.' : 'INCORRETA. Para t > 1, juros compostos sempre superam juros simples.',
        justE: ehCertoJC ? 'INCORRETA. Os valores calculados estão corretos.' : 'CORRETA. Juros compostos geram juros sobre juros quando t >= 2.',
        conceitoChave: 'Diferença entre Juros Compostos e Juros Simples para t >= 2',
        armadilha: 'Igualar capitalização simples e composta em prazos acima de 1 período.',
        estrategia: 'Compare (1+i)^t com (1 + i·t).',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Matemática Financeira — Editais Policiais',
      })
    );
  }

  // 6b. Teoria dos Conjuntos (Inclusão-Exclusão) e Análise Combinatória (60 cenários × 4 = 240 questões exatas!)
  const fatorial = (n: number): number => (n <= 1 ? 1 : n * fatorial(n - 1));
  const combinacao = (n: number, p: number): number => Math.round(fatorial(n) / (fatorial(p) * fatorial(n - p)));
  const arranjo = (n: number, p: number): number => Math.round(fatorial(n) / fatorial(n - p));

  for (let i = 0; i < 60; i++) {
    const bancaA = BANCAS_PADRAO[i % BANCAS_PADRAO.length];
    const bancaB = BANCAS_PADRAO[(i + 7) % BANCAS_PADRAO.length];
    const ano = 2023 + (i % 4);

    // Conjuntos: total = nA + nB - inter + nenhum
    const nA = 40 + (i % 15) * 4;
    const nB = 35 + (i % 12) * 3;
    const inter = 10 + (i % 10) * 2;
    const nenhum = 5 + (i % 8) * 3;
    const totalEntrev = nA + nB - inter + nenhum;
    const soA = nA - inter;

    lista.push(
      criarMC({
        id: `ex-conj-mc-${seq++}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: bancaA,
        concursoOrigem: `Teoria dos Conjuntos (${bancaA})`,
        cargoOrigem: 'Todas as Carreiras',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'conjuntos-inclusao-exclusao',
        topicoNome: 'Teoria dos Conjuntos e Princípio da Inclusão-Exclusão',
        enunciado: `(${bancaA}) Em um treinamento com ${totalEntrev} policiais, ${nA} concluíram o módulo de Tiro Tático, ${nB} concluíram o módulo de Direção Defensiva e ${nenhum} não concluíram nenhum dos dois módulos. Quantos concluíram AMBOS os módulos e quantos concluíram APENAS Tiro Tático?`,
        corretaTexto: `${inter} concluíram ambos os módulos e ${soA} concluíram apenas Tiro Tático`,
        corretaJust: `União = ${totalEntrev} - ${nenhum} = ${totalEntrev - nenhum}. Interseção = ${nA} + ${nB} - ${totalEntrev - nenhum} = ${inter}. Apenas Tiro = ${nA} - ${inter} = ${soA}.`,
        distratores: [
          { texto: `${inter + nenhum} concluíram ambos e ${nA - inter - nenhum} apenas Tiro Tático`, just: 'Esqueceu de descontar os policiais que não fizeram nenhum módulo.' },
          { texto: `${inter} concluíram ambos e ${nA} concluíram apenas Tiro Tático`, just: 'Esqueceu de subtrair a interseção para encontrar "apenas A".' },
          { texto: `${nB - inter} concluíram ambos e ${soA} apenas Tiro Tático`, just: 'Confundiu "apenas B" com a interseção.' },
        ],
        explicacao: `n(A∪B) = ${totalEntrev} - ${nenhum} = ${totalEntrev - nenhum}. Logo n(A∩B) = ${nA} + ${nB} - ${totalEntrev - nenhum} = ${inter}, e apenas A = ${nA} - ${inter} = ${soA}.`,
        conceitoChave: 'n(A∪B) = n(A) + n(B) - n(A∩B); Apenas A = n(A) - n(A∩B).',
        armadilha: 'Esquecer de subtrair os elementos externos ("nenhum dos dois") antes de achar a interseção.',
        estrategia: 'Desenhe o Diagrama de Venn sempre começando pela interseção e subtraindo o "fora" do total.',
        dificuldade: 'Fácil',
        fonteUrl: URL_PF,
        fonteNome: 'Raciocínio Lógico — Teoria dos Conjuntos',
      })
    );

    const ehCertoConj = i % 2 === 0;
    lista.push(
      criarCE({
        id: `ex-conj-ce-${seq++}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: i % 2 === 0 ? 'CEBRASPE / CESPE' : bancaB,
        concursoOrigem: `Julgamento Conjuntos (${bancaB})`,
        cargoOrigem: 'Todas as Carreiras',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'conjuntos-inclusao-exclusao',
        topicoNome: 'Teoria dos Conjuntos (Diagrama de Venn)',
        enunciado: `Em turma de ${totalEntrev} agentes onde ${nA} dominam Linux, ${nB} dominam SQL e ${nenhum} não dominam nenhuma das duas ferramentas, ${ehCertoConj ? `exatamente ${inter} agentes dominam ambas as ferramentas e ${nA - inter + (nB - inter)} dominam exatamente uma delas` : `exatamente ${inter + nenhum} agentes dominam ambas as ferramentas`}.`,
        gabarito: ehCertoConj ? 'C' : 'E',
        explicacao: `Pelo Diagrama de Venn / Princípio da Inclusão-Exclusão: primeiro desconte quem não domina nenhuma ferramenta (União = ${totalEntrev} − ${nenhum} = ${totalEntrev - nenhum}); depois ache a interseção (${nA} + ${nB} − ${totalEntrev - nenhum} = ${inter}) e os exclusivos ((${nA}−${inter}) + (${nB}−${inter}) = ${nA + nB - 2 * inter}).`,
        justC: ehCertoConj ? 'CORRETA. Cálculo exato pelo Diagrama de Venn.' : `INCORRETA. A interseção é ${inter}, e não ${inter + nenhum}.`,
        justE: ehCertoConj ? 'INCORRETA. Valores de interseção e diferença simétrica corretos.' : 'CORRETA. Esqueceu de subtrair o grupo "nenhum".',
        conceitoChave: 'Inclusão-Exclusão em 2 conjuntos',
        armadilha: 'Somar os elementos fora dos conjuntos à interseção.',
        estrategia: 'Sempre faça Total - Nenhum = União primeiro.',
        dificuldade: 'Fácil',
        fonteUrl: URL_PF,
        fonteNome: 'Raciocínio Lógico — Conjuntos',
      })
    );

    // Combinatória: Combinação (comissão sem cargos) vs Arranjo (com cargos distintos)
    const nCand = 5 + (i % 7); // 5 a 11
    const pEscolhidos = 2 + (i % 3); // 2 a 4 (sempre p < n)
    const ehComb = i % 2 === 0;
    const resComb = combinacao(nCand, pEscolhidos);
    const resArr = arranjo(nCand, pEscolhidos);
    const resposta = ehComb ? resComb : resArr;
    const distratorPrincipal = ehComb ? resArr : resComb;

    const d3Val = resposta + nCand;
    let d2Val = nCand * pEscolhidos;
    if ([resposta, distratorPrincipal, d3Val].includes(d2Val)) {
      d2Val = nCand * (pEscolhidos + 1);
      while ([resposta, distratorPrincipal, d3Val].includes(d2Val)) {
        d2Val += nCand;
      }
    }

    lista.push(
      criarMC({
        id: `ex-comb-mc-${seq++}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: bancaB,
        concursoOrigem: `Análise Combinatória (${bancaB})`,
        cargoOrigem: 'Todas as Carreiras',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'analise-combinatoria',
        topicoNome: 'Análise Combinatória: Arranjo vs Combinação',
        enunciado: `(${bancaB}) Em uma delegacia com ${nCand} agentes disponíveis, deseja-se formar ${ehComb ? `uma equipe operacional indistinta (sem distinção de função) composta por ${pEscolhidos} agentes` : `uma diretoria com ${pEscolhidos} cargos distintos e hierárquicos (1º, 2º${pEscolhidos >= 3 ? ', 3º' : ''}${pEscolhidos === 4 ? ', 4º' : ''}) ocupados por agentes diferentes`}. De quantas maneiras distintas essa escolha pode ser feita?`,
        corretaTexto: `${resposta} maneiras`,
        corretaJust: ehComb
          ? `Como a ordem NÃO importa (equipe sem cargos distintos), usa-se Combinação: C(${nCand},${pEscolhidos}) = ${nCand}! / (${pEscolhidos}!·${nCand - pEscolhidos}!) = ${resComb}.`
          : `Como a ordem IMPORTA (cargos distintos), usa-se Arranjo: A(${nCand},${pEscolhidos}) = ${nCand}! / ${nCand - pEscolhidos}! = ${resArr}.`,
        distratores: [
          { texto: `${distratorPrincipal} maneiras`, just: ehComb ? 'Usou Arranjo em vez de Combinação (esqueceu de dividir por p!).' : 'Usou Combinação em vez de Arranjo (ignorou que os cargos são distintos).' },
          {
            texto: `${d2Val} maneiras`,
            just: 'Apenas multiplicou os parâmetros sem aplicar a fórmula combinatória correta.',
          },
          { texto: `${d3Val} maneiras`, just: 'Erro de simplificação fatorial.' },
        ],
        explicacao: ehComb
          ? `A ordem de escolha não altera a equipe (comissão indistinta), aplicando-se Combinação Simples: C(${nCand},${pEscolhidos}) = ${nCand}! / (${pEscolhidos}!·${nCand - pEscolhidos}!) = ${resComb} maneiras.`
          : `Os cargos são distintos e hierárquicos, logo a ordem altera o resultado, aplicando-se Arranjo Simples: A(${nCand},${pEscolhidos}) = ${nCand}! / ${nCand - pEscolhidos}! = ${resArr} maneiras.`,
        conceitoChave: 'Ordem não importa = Combinação C(n,p); Ordem importa = Arranjo A(n,p).',
        armadilha: 'Confundir comissão/equipe sem cargos (Combinação) com cargos distintos/pódio (Arranjo).',
        estrategia: 'Teste trocando dois nomes de lugar: se forma o mesmo grupo -> Combinação; se muda o resultado -> Arranjo.',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Análise Combinatória — Editais Policiais',
      })
    );

    const ehCertoComb = i % 2 === 1;
    lista.push(
      criarCE({
        id: `ex-comb-ce-${seq++}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: i % 2 === 1 ? 'CEBRASPE / CESPE' : bancaA,
        concursoOrigem: `Julgamento Combinatória (${bancaA})`,
        cargoOrigem: 'Todas as Carreiras',
        ano,
        numeroOriginal: seq,
        disciplinaId: 'raciocinio-logico',
        topicoId: 'analise-combinatoria',
        topicoNome: 'Análise Combinatória: Arranjo e Combinação',
        enunciado: `Dispondo-se de ${nCand} peritos para selecionar ${pEscolhidos} integrantes destinados a ${ehComb ? 'uma comissão técnica sem hierarquia interna' : 'cargos distintos de liderança e relatoria'}, o número total de formações possíveis é ${ehCertoComb ? `igual a ${resposta}` : `igual a ${distratorPrincipal}`}.`,
        gabarito: ehCertoComb ? 'C' : 'E',
        explicacao: `Na análise combinatória, avalie se a ordem dos elementos escolhidos altera o resultado: como trata-se de ${ehComb ? 'comissão sem distinção de cargos (ordem irrelevante), usa-se Combinação Simples C(' + nCand + ',' + pEscolhidos + ') = ' + resComb : 'cargos distintos e hierárquicos (ordem relevante), usa-se Arranjo Simples A(' + nCand + ',' + pEscolhidos + ') = ' + resArr}.`,
        justC: ehCertoComb ? `CORRETA. Resultado exato: ${resposta}.` : `INCORRETA. O correto é ${resposta}, e não ${distratorPrincipal}.`,
        justE: ehCertoComb ? 'INCORRETA. O valor calculado está exato.' : 'CORRETA. Trocou Arranjo por Combinação (ou vice-versa).',
        conceitoChave: 'Combinação vs Arranjo',
        armadilha: 'Trocar A(n,p) por C(n,p).',
        estrategia: 'Pergunte sempre: a ordem dos escolhidos altera o resultado?',
        dificuldade: 'Médio',
        fonteUrl: URL_PF,
        fonteNome: 'Análise Combinatória — Editais Policiais',
      })
    );
  }

  return lista;
}
