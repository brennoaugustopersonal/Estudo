import { aula } from './construtor';

/**
 * Assistentes técnicos da SEAD-MA (agrimensura, edificações, enfermagem do
 * trabalho, informática e contabilidade). NBC TSP Estrutura Conceitual (R1)
 * lida no site do Conselho Federal de Contabilidade; leis no Planalto; NR-32
 * no Ministério do Trabalho. Consulta em dezembro de 2026.
 */

export const AULAS_CONTABILIDADE_PUBLICA = [
  aula({
    id: 'cont-nbctsp-estrutura-conceitual-elementos',
    titulo: 'NBC TSP Estrutura Conceitual: Informação, Elementos e Mensuração',
    subtitulo: 'Usuários, seis características, restrições, ativo, passivo, receita, despesa e reconhecimento',
    disciplina: 'contabilidade-pf',
    base: ['NBC TSP Estrutura Conceitual, de 2016', 'NBC TSP Estrutura Conceitual (R1), DOU de 07/04/2026, para exercícios iniciados a partir de 1º de janeiro de 2027', 'Manual de Contabilidade Aplicada ao Setor Público'],
    resumo:
      'A informação pública serve a duas coisas: prestar contas e decidir. Os usuários principais são quem recebe os serviços e quem fornece os recursos. Um item só entra no balanço se atende à definição do elemento e pode ser mensurado.',
    secoes: [
      ['Qual versão estudar', 'A Estrutura Conceitual revisada saiu no Diário Oficial de 7 de abril de 2026 e se aplica aos exercícios iniciados a partir de 1º de janeiro de 2027. Até lá, vale a de 2016. O edital da SEAD cita a norma sem dizer a versão; confira a data de corte da legislação. A maior parte dos conceitos desta aula está nas duas.', ['R1: exercícios a partir de 2027']],
      ['Objetivo e usuários', 'Os relatórios contábeis de propósito geral, os RCPGs, fornecem informação para prestação de contas e responsabilização, a accountability, e para tomada de decisão. Usuários primários: usuários dos serviços e provedores de recursos, com seus representantes, como o Legislativo. Contribuinte entra como quem fornece recurso. Órgão que pode exigir relatório próprio não é o alvo principal.', ['Prestar contas + decidir', 'Quem usa e quem paga']],
      ['Características e restrições', 'São seis características: relevância, representação fidedigna, compreensibilidade, tempestividade, comparabilidade e verificabilidade (3.2). São três restrições: materialidade, custo-benefício e equilíbrio entre as características (3.3). Representar fielmente exige informação completa, neutra e livre de erro material. Informação é material se omiti-la ou distorcê-la pode influenciar a prestação de contas ou a decisão; depende da natureza e do valor.', ['Seis características, três restrições', 'Materialidade é restrição']],
      ['Elementos', 'Ativo: recurso controlado no presente pela entidade como resultado de evento passado. O recurso pode trazer potencial de serviço ou benefício econômico; não precisa gerar caixa. Passivo: obrigação presente, derivada de evento passado, com saída ou transferência de recursos. Receita aumenta a situação patrimonial líquida, sem ser aporte de proprietário; despesa a diminui, sem ser distribuição a ele.', ['Controle, presente, passado', 'Potencial de serviço vale']],
      ['Reconhecer e desreconhecer', 'Um item é reconhecido quando satisfaz a definição de elemento e pode ser mensurado de modo que respeite as características qualitativas e as restrições (6.2). Divulgar em nota não substitui reconhecer. Desreconhecer é retirar do balanço o que deixou de cumprir os critérios. Incerteza não elimina o reconhecimento: exige julgamento e estimativa.', ['Definição + mensuração']],
      ['Mensurar', 'Ativo pode ser medido a custo histórico ou a valor corrente. A revisão lista custo histórico, valor corrente operacional e valor justo como bases principais dos ativos; nos passivos, custo histórico, custo de cumprimento da obrigação e valor justo. Valor de entrada é o de aquisição ou reposição; o de saída vem da venda ou do uso. Prudência é cautela na incerteza, e não esconder ativo nem criar passivo.', ['Prudência não é subavaliar']],
    ],
    tabela: { titulo: 'Item entra no balanço?', colunas: ['Situação', 'Entra?', 'Motivo'], linhas: [['Escola em uso', 'Sim', 'Potencial de serviço e controle'], ['Intenção de comprar ônibus em 2028', 'Não', 'Falta evento passado'], ['Serviço recebido e não pago', 'Sim, no passivo', 'Obrigação presente'], ['Processo com perda apenas possível', 'Não', 'Vai para nota explicativa']] },
    mnemonicos: [['RE-CO-TE-VE-RE-CO', 'Relevância, Compreensibilidade, Tempestividade, Verificabilidade, Representação fidedigna, Comparabilidade', 'As seis características.'], ['MA-CU-E', 'Materialidade, Custo-benefício, Equilíbrio', 'As três restrições.']],
    dicas: ['Banca troca característica por restrição: materialidade é restrição.', 'Se a questão falar em controle “futuro”, desconfie: o ativo exige controle no presente.'],
    pegadinhas: [['Ativo público não precisa gerar caixa.', 'Exigir benefício econômico sempre.'], ['Propriedade legal ajuda, mas o critério é o controle.', 'Pedir escritura para reconhecer.'], ['Previsão no orçamento não cria passivo.', 'Lançar obrigação só porque há dotação.']],
    armadilha: 'Orçamento aprovado autoriza gastar; não gera, sozinho, ativo ou passivo patrimonial.',
    exemplo: { titulo: 'Ponte construída pelo município', cenario: 'A ponte não cobra pedágio. O município a mantém e controla o acesso.', passos: ['Há recurso? Sim: potencial de serviço.', 'Há controle no presente? Sim.', 'Há evento passado? Sim: a obra.', 'Dá para medir? Sim: custo da obra.', 'Reconhecer como bem e depreciar.'], conclusao: 'Não ter pedágio não impede o reconhecimento. O serviço à população é o motivo do ativo.' },
    quiz: [['A materialidade, na Estrutura Conceitual, é:', ['característica qualitativa', 'restrição à informação', 'elemento da receita', 'base de mensuração'], 1, 'Item 3.3, com custo-benefício e equilíbrio.'], ['Usuários primários dos RCPGs são os usuários dos serviços e:', ['os fornecedores de software', 'os provedores de recursos', 'só os bancos', 'a imprensa'], 1, 'Com seus representantes, como o Legislativo.']],
  }),
  aula({
    id: 'cont-dcasp-calculo-superavit-resultado',
    titulo: 'Demonstrações Públicas em Conta: Resultado e Superávit Financeiro',
    subtitulo: 'Balanço orçamentário, financeiro e patrimonial, DVP, restos a pagar e crédito adicional',
    disciplina: 'contabilidade-pf',
    base: ['Lei nº 4.320/1964, arts. 35, 36, 43, 92 e 101 a 105', 'Lei nº 10.180/2001', 'Manual de Contabilidade Aplicada ao Setor Público, partes I, II, IV e V'],
    resumo:
      'Resultado orçamentário compara receita arrecadada e despesa empenhada. Superávit financeiro é ativo financeiro menos passivo financeiro. Resultado patrimonial é variação aumentativa menos diminutiva. Os três podem ter sinais diferentes no mesmo ano.',
    secoes: [
      ['Balanço orçamentário', 'Confronta receitas e despesas previstas com realizadas (Lei nº 4.320/1964, art. 102). Receita arrecadada maior que a prevista: excesso de arrecadação. Dotação maior que o empenho: economia de despesa. Receita arrecadada menos despesa empenhada: resultado da execução. Pelo art. 35, pertencem ao exercício as receitas nele arrecadadas e as despesas nele legalmente empenhadas.', ['Arrecadada − empenhada']],
      ['Balanço financeiro', 'Mostra receita e despesa orçamentárias, recebimentos e pagamentos extraorçamentários e saldo que veio e que vai (art. 103). Restos a pagar inscritos entram como receita extraorçamentária para compensar a despesa que já foi incluída sem pagamento. Ao pagar restos de ano anterior, há saída extraorçamentária. Depósito de terceiro também passa por aqui, pois precisa ser devolvido.', ['Inscrever: entra; pagar: sai']],
      ['Balanço patrimonial', 'Pela lei, separa ativo financeiro, ativo permanente, passivo financeiro, passivo permanente, saldo patrimonial e compensação (art. 105). Financeiro é o que não depende de autorização orçamentária. A ordem do manual usa circulante e não circulante e traz um quadro com a separação da lei. As duas visões convivem e respondem a perguntas diferentes.', ['Financeiro: sem nova autorização']],
      ['Superávit financeiro', 'Ativo financeiro menos passivo financeiro, conjugados os saldos de créditos adicionais transferidos e as operações de crédito a eles vinculadas (art. 43, § 2º). É fonte para crédito adicional do exercício seguinte. Outras fontes: excesso de arrecadação, anulação de dotação e operação de crédito. Superávit orçamentário não é a mesma coisa.', ['Fonte: balanço do ano anterior']],
      ['Variações patrimoniais', 'A DVP evidencia alterações no patrimônio e indica o resultado patrimonial (art. 104). Imposto reconhecido: aumentativa. Salário, consumo e depreciação: diminutivas. Compra de veículo não reduz patrimônio: troca caixa por bem. Venda de bem pelo valor contábil também não gera resultado. Empréstimo traz caixa e dívida.', ['Resultado = VPA − VPD']],
      ['Restos a pagar e sistemas', 'Despesa empenhada e não paga até 31 de dezembro. Processado: já liquidada; não processado: ainda não liquidada (art. 36). Dívida flutuante inclui restos a pagar, serviço da dívida a pagar, depósitos e débitos de tesouraria (art. 92). A Lei nº 10.180/2001 organiza os sistemas de planejamento, orçamento, administração financeira, contabilidade e controle federal; SIAFI registra e acompanha a execução na União.', ['Liquidou? Processado']],
    ],
    tabela: { titulo: 'O mesmo ano, três resultados', colunas: ['Pergunta', 'Conta', 'Demonstração'], linhas: [['Arrecadou mais do que empenhou?', 'Receita arrecadada − empenhada', 'Orçamentário'], ['Sobrou recurso financeiro?', 'Ativo financeiro − passivo financeiro', 'Patrimonial, no quadro próprio'], ['O patrimônio cresceu?', 'VPA − VPD', 'DVP'], ['De onde veio o caixa?', 'Entradas e saídas', 'Financeiro e DFC']] },
    mnemonicos: [['A-E, AF-PF, VPA-VPD', 'Três contas de resultado', 'Orçamentário, financeiro e patrimonial.'], ['Liquidado é processado', 'Restos a pagar', 'Pergunte se houve liquidação.']],
    dicas: ['No resultado orçamentário, use empenhado, e não pago.', 'Se a conta pede fonte para crédito, procure o superávit financeiro.'],
    pegadinhas: [['Superávit patrimonial não significa dinheiro em caixa.', 'Usá-lo como fonte de crédito.'], ['Comprar bem não gera VPD na aquisição.', 'Reduzir o patrimônio na data da compra.'], ['Pagar restos a pagar é saída extraorçamentária.', 'Lançar como nova despesa do ano.']],
    armadilha: 'Somar operação de crédito ao resultado patrimonial é erro: ela aumenta caixa e dívida ao mesmo tempo.',
    exemplo: { titulo: 'Fechar o ano', cenario: 'Receita arrecadada: 900. Empenhada: 860. Paga: 800. Ativo financeiro: 250; passivo financeiro: 180. VPA: 950; VPD: 970.', passos: ['Resultado orçamentário: 900 − 860 = 40.', 'Restos a pagar do ano: 860 − 800 = 60.', 'Superávit financeiro: 250 − 180 = 70.', 'Resultado patrimonial: 950 − 970 = −20.'], conclusao: 'Há superávit orçamentário e financeiro, mas o patrimônio diminuiu 20. Não há contradição.' },
    quiz: [['Ativo financeiro de 500 e passivo financeiro de 380 indicam, sem créditos a ajustar:', ['déficit de 120', 'superávit de 120', 'excesso de arrecadação de 120', 'VPA de 880'], 1, '500 − 380 = 120.'], ['Despesa empenhada e liquidada, mas não paga em 31 de dezembro, gera:', ['restos a pagar processados', 'restos não processados', 'receita corrente', 'crédito especial'], 0, 'A liquidação define o processado.']],
  }),
];

export const AULAS_SUPORTE_INFORMATICA = [
  aula({
    id: 'inf-suporte-service-desk-diagnostico',
    titulo: 'Suporte Técnico: Service Desk, ITIL, Diagnóstico e Peças',
    subtitulo: 'Incidente, requisição, problema, SLA, níveis de atendimento, BIOS/UEFI, fonte, RAM e SSD',
    disciplina: 'informatica',
    base: ['ITIL: práticas de incidente, requisição, problema e conhecimento', 'ABNT NBR ISO/IEC 27001 e 27002', 'Lei nº 13.709/2018 (LGPD)'],
    resumo:
      'Incidente interrompe ou reduz a qualidade do serviço; requisição é pedido previsto. Primeiro se restabelece o serviço; depois se busca a causa. Em hardware, teste do simples ao complexo e troque uma peça por vez.',
    secoes: [
      ['Incidente, requisição e problema', 'Incidente: interrupção não planejada ou queda de qualidade. Requisição: pedido de rotina, como acesso ou instalação. Problema: causa, ou possível causa, de um ou mais incidentes. Reiniciar o servidor resolve o incidente; achar o vazamento de memória trata o problema. Erro conhecido tem causa e solução de contorno registradas. Mudança altera serviço com risco avaliado.', ['Voltar primeiro, investigar depois']],
      ['Service Desk', 'Ponto único de contato: registra, classifica, prioriza, resolve ou encaminha, informa e encerra com aceite. Prioridade cruza impacto e urgência. Primeiro nível trata caso conhecido; segundo, especializado; terceiro, fabricante ou desenvolvimento. Escalonar não é abandonar: o chamado continua acompanhado. Base de conhecimento reduz tempo e evita resposta diferente para o mesmo erro.', ['Prioridade = impacto × urgência']],
      ['Acordos e medida', 'SLA é o compromisso com quem usa o serviço; OLA, entre equipes internas; contrato de apoio, com fornecedor. Tempo de resposta não é tempo de solução. Meça chamados reabertos, resolvidos no primeiro contato e satisfação, não só quantidade. Relógio pode parar quando se aguarda o usuário, se a regra permitir. O edital cita ITIL 4 e versão 5: confira o termo pedido.', ['SLA: usuário; OLA: equipe']],
      ['Diagnóstico', 'Identifique o sintoma, pergunte o que mudou, reproduza, levante hipótese, teste, aplique, confirme e documente. Mude uma variável por vez. Antes de formatar, salve dados com autorização. No Windows: Visualizador de Eventos, Gerenciador de Tarefas e de Dispositivos. No Linux: journalctl, top, df e dmesg. Computador lento pode ser disco cheio, calor ou programa, e não falta de processador.', ['Uma mudança por teste', 'Backup antes']],
      ['Peças', 'UEFI sucede a BIOS: inicia, testa e chama o sistema; aceita GPT e inicialização segura. Fonte: potência em watts, tensões de 3,3, 5 e 12 volts e proteção. Memórias DDR4 e DDR5 não são compatíveis no mesmo encaixe. M.2 é formato; NVMe, protocolo; SATA pode usar M.2. IDE é antigo. Bipes e LEDs ajudam. Use pulseira antiestática e desligue da tomada.', ['M.2 não garante NVMe']],
      ['Dados e segurança', 'Acesso remoto exige autorização e registro. Nunca peça a senha da pessoa. Senha de administrador não se compartilha. Dado encontrado no conserto é sigiloso. Regra 3-2-1: três cópias, duas mídias, uma fora. Teste a restauração. Para descarte, apague com método adequado ou destrua a mídia: excluir o arquivo não basta. Suspeita de invasão pede isolar e comunicar, sem apagar vestígio.', ['Backup sem teste é promessa']],
    ],
    tabela: { titulo: 'Classifique o chamado', colunas: ['Relato', 'Tipo', 'Primeira ação'], linhas: [['Sistema fora para todos', 'Incidente de alta prioridade', 'Restabelecer e comunicar'], ['Preciso de acesso à pasta', 'Requisição', 'Verificar autorização'], ['O servidor cai toda segunda', 'Problema', 'Buscar a causa comum'], ['Trocar a versão do sistema', 'Mudança', 'Avaliar risco e plano de volta']] },
    mnemonicos: [['I-U-P', 'Impacto e Urgência dão Prioridade', 'Ordem da fila.'], ['3-2-1', 'Três cópias, duas mídias, uma fora', 'Backup.']],
    dicas: ['Se todos pararam, é impacto alto; se o prazo vence hoje, é urgência alta.', 'POST é o teste feito ao ligar.'],
    pegadinhas: [['Encerrar o incidente não elimina o problema.', 'Tratar os dois como iguais.'], ['Todo SSD M.2 não é NVMe.', 'Decidir pelo encaixe.'], ['Tempo de resposta mede o começo do atendimento.', 'Confundi-lo com solução.']],
    armadilha: 'Formatar logo destrói dado e vestígio e pode não resolver, se a causa for a memória ou o disco.',
    exemplo: { titulo: 'Computador que desliga', cenario: 'Desliga após 20 minutos, sempre com programas pesados.', passos: ['Ver histórico, eventos e temperatura.', 'Conferir poeira, ventoinha e pasta térmica.', 'Testar fonte e memória.', 'Trocar só a peça com defeito.', 'Repetir a carga e registrar a solução.'], conclusao: 'O padrão sugere calor ou fonte. Reinstalar o sistema seria a última hipótese.' },
    quiz: [['Pedido de instalação de programa autorizado é:', ['incidente', 'requisição de serviço', 'problema', 'erro conhecido'], 1, 'Não houve falha; é pedido previsto.'], ['M.2 define principalmente:', ['o formato físico', 'a senha do disco', 'a potência da fonte', 'o endereço IP'], 0, 'O protocolo pode ser SATA ou NVMe.']],
  }),
  aula({
    id: 'inf-redes-suporte-cabeamento-wifi-monitoramento',
    titulo: 'Rede no Suporte: Cabos, Wi-Fi, Endereços, VoIP e Monitoramento',
    subtitulo: 'Categorias, switch, roteador, DHCP, DNS, NAT, WPA3, comandos e QoS',
    disciplina: 'informatica',
    base: ['ABNT NBR 14565: cabeamento estruturado', 'IEEE 802.11: redes sem fio', 'Conjunto de protocolos TCP/IP'],
    resumo:
      'Resolva rede por camadas: cabo, enlace, endereço, rota, nome e serviço. Se o endereço responde e o nome não, suspeite do DNS. Switch liga máquinas da rede local; roteador liga redes diferentes.',
    secoes: [
      ['Cabo', 'Par trançado usa conector RJ-45 de oito vias, nos padrões T568A ou T568B; use o mesmo nas duas pontas. Cat5e atende 1 Gb/s; Cat6 aceita 10 Gb/s em distância menor; Cat6A, até 100 m. O canal de par trançado tem limite de 100 m. Fibra não sofre interferência elétrica: multimodo para curta distância, monomodo para longa. Mantenha longe de cabo de energia e respeite a curvatura.', ['Par trançado: 100 m', 'Cat6A: 10 Gb/s a 100 m']],
      ['Equipamentos', 'Switch encaminha quadro pelo endereço MAC. Roteador encaminha pacote entre redes pelo IP. Ponto de acesso dá Wi-Fi. Firewall filtra conforme regra. VLAN separa redes lógicas no mesmo switch; para conversarem, precisam de roteamento. Patch panel organiza o cabeamento, sem decidir caminho. PoE leva energia pelo cabo a câmera, telefone ou ponto de acesso.', ['Switch: MAC; roteador: IP']],
      ['Endereços', 'IPv4 tem 32 bits; IPv6, 128. Faixas privadas: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. Endereço 169.254.x.x indica que não veio resposta do DHCP. Em /24 há 254 endereços úteis; em /26, 62; em /30, 2. DHCP entrega configuração; DNS traduz nome; NAT troca endereço privado por público. Gateway é a porta para outras redes.', ['169.254: olhe o DHCP', '/26: 62 úteis']],
      ['Wi-Fi', '2,4 GHz alcança mais e sofre mais interferência; 5 GHz tem mais canais e menos alcance; 6 GHz aparece no Wi-Fi 6E e no 7. Padrões: n é Wi-Fi 4; ac, 5; ax, 6; be, 7. Em 2,4 GHz, canais 1, 6 e 11 não se sobrepõem. WEP e WPA são inseguros; prefira WPA3 ou WPA2 com AES. Esconder o nome da rede não protege.', ['1, 6 e 11', 'WPA3 ou WPA2-AES']],
      ['Testes', 'ping verifica resposta; tracert, no Windows, ou traceroute, no Linux, mostra o caminho; nslookup consulta DNS; ipconfig, no Windows, e ip addr, no Linux, mostram endereço. Ordem: luz do cabo, IP, gateway, IP externo, nome, porta do serviço. Falta de resposta ao ping não prova que a máquina caiu: o firewall pode bloquear. ipconfig /flushdns limpa a memória de nomes.', ['IP responde, nome não: DNS']],
      ['Voz e acompanhamento', 'VoIP transporta voz em pacotes e sofre com atraso, variação do atraso, o jitter, e perda. QoS dá prioridade ao tráfego sensível; não cria banda. Zabbix coleta dado e gera alerta; Prometheus coleta séries de métrica; Grafana mostra painéis a partir de fontes. SNMP consulta equipamentos. Alerta bom tem limite, responsável e ação; alarme demais é ignorado.', ['QoS prioriza, não aumenta', 'Grafana mostra']],
    ],
    tabela: { titulo: 'Sintoma e suspeita', colunas: ['Sintoma', 'Suspeita', 'Teste'], linhas: [['IP 169.254.10.5', 'DHCP', 'Cabo, VLAN e servidor DHCP'], ['8.8.8.8 responde; site não abre', 'DNS', 'nslookup'], ['Só a rede local funciona', 'Gateway ou rota', 'ping no gateway'], ['Voz picotada', 'Jitter ou perda', 'QoS e medição']] },
    mnemonicos: [['CIGNoS', 'Cabo, IP, Gateway, Nome, Serviço', 'Ordem do diagnóstico.'], ['2 na potência, menos 2', '2^(32−prefixo) − 2', 'Endereços úteis em IPv4 comum.']],
    dicas: ['Teste com outro cabo antes de trocar a placa.', 'Um só setor sem rede aponta para switch, VLAN ou cabo da área.'],
    pegadinhas: [['WPA2 com TKIP é mais fraco que com AES.', 'Tratar todo WPA2 como igual.'], ['QoS não aumenta a velocidade contratada.', 'Usá-lo como solução para link pequeno.'], ['Ping bloqueado não significa servidor desligado.', 'Concluir pela queda.']],
    armadilha: 'Fixar um IP qualquer para “resolver” o DHCP pode gerar conflito e derrubar outra máquina.',
    exemplo: { titulo: 'Quantos cabem?', cenario: 'O setor tem 50 computadores e precisa de uma sub-rede sem sobra exagerada.', passos: ['/27: 32 − 2 = 30. Não cabe.', '/26: 64 − 2 = 62. Cabe.', 'Máscara: 255.255.255.192.', 'Reservar um endereço para o gateway.'], conclusao: 'Use /26: atende 50 máquinas e o gateway, com espaço para crescer.' },
    quiz: [['Uma máquina com IP 169.254.8.20 provavelmente não recebeu configuração do:', ['DNS', 'DHCP', 'Grafana', 'NAT'], 1, 'A faixa é usada na autoconfiguração.'], ['Quantos endereços úteis há em um /26?', ['30', '62', '64', '126'], 1, '2^6 − 2 = 62.']],
  }),
];

export const AULAS_TECNICO_TERRITORIO_EDIFICACAO = [
  aula({
    id: 'agrim-regularizacao-fundiaria-memorial',
    titulo: 'Regularização Fundiária, Parcelamento e Memorial Descritivo',
    subtitulo: 'Reurb-S e Reurb-E, legitimação, loteamento, desmembramento, função social e peças técnicas',
    disciplina: 'geociencias',
    base: ['Lei nº 13.465/2017, arts. 9º a 28', 'Lei nº 6.766/1979, arts. 2º a 4º', 'Lei nº 4.504/1964', 'CF, arts. 183 a 186 e 191'],
    resumo:
      'Loteamento abre rua; desmembramento aproveita a que existe. Reurb-S atende baixa renda; Reurb-E, os demais. A legitimação fundiária alcança núcleo informal consolidado em 22 de dezembro de 2016. O memorial descreve o perímetro com vértices, azimutes, distâncias e confrontantes.',
    secoes: [
      ['Parcelar o solo urbano', 'Loteamento: divide a gleba em lotes, com abertura, prolongamento, mudança ou ampliação de via (Lei nº 6.766/1979, art. 2º, § 1º). Desmembramento: divide aproveitando o sistema viário, sem criar nem prolongar via (§ 2º). Em regra, lote tem ao menos 125 m² e 5 m de frente; há exceção para urbanização específica e interesse social. Área com risco ou sem saneamento exige correção antes.', ['Abriu rua: loteamento', '125 m² e 5 m de frente']],
      ['Reurb', 'Reúne medidas jurídicas, urbanísticas, ambientais e sociais para incorporar núcleo informal à cidade e dar título (Lei nº 13.465/2017, art. 9º). Reurb-S: baixa renda, assim declarada pelo Executivo municipal. Reurb-E: demais casos (art. 13). Registros da Reurb-S têm isenção de custas e emolumentos previstos na lei. Um núcleo pode ter as duas modalidades conforme o caso.', ['S: social; E: específico']],
      ['Dar o título', 'Legitimação fundiária: forma originária de adquirir propriedade, por ato do poder público, na Reurb, em núcleo consolidado existente em 22 de dezembro de 2016 (art. 23). Legitimação de posse: reconhece a posse e pode ser convertida em direito real (art. 25); não se aplica a imóvel de titularidade pública. Usucapião exige posse e prazo; bem público não se adquire por usucapião.', ['Fundiária: propriedade', 'Posse: converte-se']],
      ['Área rural', 'Imóvel rural se define pela destinação, qualquer que seja sua localização (Estatuto da Terra, art. 4º). Função social pede, ao mesmo tempo: uso racional, cuidado ambiental, respeito às relações de trabalho e bem-estar (CF, art. 186). Pequena e média propriedade, se única, e propriedade produtiva não podem ser desapropriadas para reforma agrária (art. 185). Usucapião rural: até 50 ha e cinco anos; urbana: até 250 m² e cinco anos, com os demais requisitos.', ['Rural: 50 ha', 'Urbana: 250 m²']],
      ['Memorial e planta', 'Memorial traz proprietário, matrícula, município, área, perímetro, vértices, coordenadas, azimutes, distâncias, confrontantes, sistema de referência e responsável. O caminho segue um sentido e fecha no ponto inicial. Texto, planta e tabela precisam bater. Anote nome e matrícula do confrontante, e não “terra de João”. Em imóvel rural sujeito a georreferenciamento, use a norma do INCRA e a certificação.', ['Fecha onde começou', 'Planta e memorial iguais']],
      ['Conferir', 'Some áreas; calcule distância por coordenadas; confira azimute e sentido; compare com matrícula; verifique sobreposição. Diferença entre documento e campo não se corrige no computador por conta própria: exige procedimento de retificação e ouvir confrontantes. Registre equipamento, precisão e data. Responsabilidade técnica precisa de registro no conselho.', ['Medir não muda matrícula']],
    ],
    tabela: { titulo: 'Escolha o instituto', colunas: ['Caso', 'Instituto', 'Detalhe'], linhas: [['Gleba dividida com rua nova', 'Loteamento', 'Abertura de via'], ['Terreno dividido na rua existente', 'Desmembramento', 'Sem nova via'], ['Bairro informal de baixa renda', 'Reurb-S', 'Declaração do município'], ['Dúvida entre matrícula e campo', 'Retificação', 'Não se altera só a planta']] },
    mnemonicos: [['LOTE-RUA', 'Loteamento abre rua', 'Desmembramento usa a que existe.'], ['V-A-D-C', 'Vértice, Azimute, Distância, Confrontante', 'Sequência do memorial.']],
    dicas: ['Data de 22 de dezembro de 2016: legitimação fundiária.', 'Azimute vai de 0° a 360°; rumo, de 0° a 90°, com quadrante.'],
    pegadinhas: [['Imóvel rural pode estar dentro do perímetro urbano, conforme sua destinação.', 'Classificar só pela localização.'], ['Desmembramento não prolonga rua.', 'Admitir extensão pequena.'], ['Bem público não sofre usucapião.', 'Confundir com regularização promovida pelo poder público.']],
    armadilha: 'Aprovar lotes numa área de risco porque “já há casas” ignora que a regularização pode exigir obra, estudo ou realocação.',
    exemplo: { titulo: 'Conferir um lado', cenario: 'Vértice A: E = 100 m, N = 100 m. Vértice B: E = 130 m, N = 140 m. O memorial traz 60 m.', passos: ['Diferença em E: 30 m.', 'Diferença em N: 40 m.', 'Distância: raiz de 30² + 40² = 50 m.', 'Azimute: arco cuja tangente é 30/40, cerca de 36°52’.', 'Corrigir após conferir o original.'], conclusao: 'O texto não bate com as coordenadas. Entregar assim levaria à devolução pelo cartório.' },
    quiz: [['Subdivisão de gleba com abertura de rua é:', ['desmembramento', 'loteamento', 'remembramento', 'usucapião'], 1, 'Art. 2º, § 1º, da Lei nº 6.766/1979.'], ['A Reurb-S se destina, predominantemente, a:', ['empresas', 'população de baixa renda', 'áreas sem ocupação', 'chácaras de lazer'], 1, 'Art. 13, I, da Lei nº 13.465/2017.']],
  }),
  aula({
    id: 'civil-manutencao-acabamento-acessibilidade',
    titulo: 'Manutenção Predial, Acabamentos e Acessibilidade',
    subtitulo: 'Corretiva, preventiva e preditiva, revestimento, pintura, fissura, infiltração e rampas',
    disciplina: 'engenharia',
    base: ['ABNT NBR 5674: manutenção de edificações', 'ABNT NBR 9050: acessibilidade', 'Lei nº 10.098/2000', 'Lei nº 13.146/2015'],
    resumo:
      'Preventiva segue plano; preditiva segue medição; corretiva chega depois da falha. Pintar sobre umidade esconde a causa por pouco tempo. Acessibilidade precisa formar um caminho contínuo, do acesso ao sanitário.',
    secoes: [
      ['Tipos de manutenção', 'Rotineira: limpeza e verificação simples. Preventiva: programada por prazo ou uso, antes da falha. Preditiva: acompanha um sinal, como vibração ou temperatura, e intervém quando ele muda. Corretiva: depois do defeito; pode ser urgente ou planejada. O programa precisa de lista de sistemas, periodicidade, responsável, custo, registro e indicador. Laudo guardado sem conserto não é manutenção.', ['Prazo, sinal ou falha']],
      ['Revestimento', 'Camadas clássicas: chapisco dá aderência; emboço regulariza; reboco dá acabamento. Massa única reúne as duas últimas. Placa cerâmica exige base limpa, argamassa adequada, tempo de uso, espalhamento e junta. Argamassa AC-I é para interno comum; AC-II, para áreas interna e externa em condição usual; AC-III, para maior aderência. Som oco e falta de junta antecipam queda.', ['Chapisco, emboço, reboco']],
      ['Pintura', 'Base seca, firme, limpa e curada. Selador uniformiza a absorção; fundo preparador agrega parede fraca; massa PVA é para interior seco; massa acrílica resiste à umidade. Tinta látex acrílica serve em fachada; esmalte, em metal e madeira, com fundo próprio. Bolha, descascamento e mancha indicam umidade, base ruim ou intervalo curto. Demãos finas cobrem melhor que uma grossa.', ['Massa PVA não vai para fora']],
      ['Fissura e umidade', 'Fissura de 45 graus perto de janela sugere recalque ou falta de verga. Horizontal no topo pode vir da laje. Mapeada, da retração. Marque, meça e acompanhe para saber se está ativa. Umidade que sobe do piso é capilar; pontual e constante, vazamento; após chuva, fachada ou cobertura. Corrija a origem antes de fechar. Trinca estrutural exige profissional habilitado.', ['Causa antes da massa']],
      ['Telhado e piso', 'Inclinação segue telha e recobrimento. Calha entupida transborda para dentro. Laje exposta requer impermeabilização, caimento e proteção mecânica; teste com lâmina d’água antes de cobrir. Piso externo e molhado precisa de resistência ao escorregamento. Junta de dilatação não pode ser coberta por argamassa rígida. Contrapiso sem caimento cria poça.', ['Teste antes de cobrir']],
      ['Acessibilidade', 'Rota acessível é contínua, desobstruída e sinalizada: calçada, entrada, circulação, atendimento e sanitário. Inclinação de rampa = altura ÷ comprimento × 100; o limite de 8,33% equivale a 1 para 12 e varia conforme o desnível. Inclua corrimão, patamar, piso tátil, área de manobra e comunicação. A Lei nº 10.098/2000 e o Estatuto da Pessoa com Deficiência tornam isso obrigação.', ['8,33% = 1:12', 'Rota sem interrupção']],
    ],
    tabela: { titulo: 'Defeito e caminho', colunas: ['Sinal', 'Hipótese', 'Antes de reparar'], linhas: [['Mancha após chuva', 'Fachada, calha ou cobertura', 'Achar a entrada de água'], ['Mancha subindo do rodapé', 'Umidade capilar', 'Ver impermeabilização da base'], ['Azulejo com som oco', 'Perda de aderência', 'Isolar e mapear'], ['Fissura crescente', 'Movimento em andamento', 'Monitorar e chamar habilitado']] },
    mnemonicos: [['CHER', 'Chapisco, Emboço, Reboco', 'Ordem das camadas.'], ['PRE-VÊ no calendário; PRE-DIZ no sinal', 'Preventiva e preditiva', 'Prazo ou medição.']],
    dicas: ['Altura de 0,5 m a 8,33% pede 6 m de rampa.', 'Reparo durável começa pelo motivo da falha.'],
    pegadinhas: [['Preditiva depende de medição da condição.', 'Chamá-la de troca por data fixa.'], ['Uma rampa isolada não garante rota acessível.', 'Aceitar porta estreita depois dela.'], ['Junta de dilatação trabalha.', 'Preenchê-la com argamassa rígida.']],
    armadilha: 'Aplicar massa e tinta sobre parede úmida faz a bolha voltar e gasta duas vezes.',
    exemplo: { titulo: 'Rampa da escola', cenario: 'Desnível de 0,75 m e espaço de 7 m. A direção quer uma rampa reta.', passos: ['Inclinação: 0,75 ÷ 7 × 100 = 10,7%.', 'Passa de 8,33%.', 'Comprimento mínimo a 8,33%: 0,75 ÷ 0,0833 = 9 m.', 'Prever dois lances com patamar e corrimão.'], conclusao: 'Não cabe em 7 m retos. A solução é dobrar o percurso, usar outra entrada ou plataforma.' },
    quiz: [['Trocar um componente a cada seis meses, sem esperar a falha, é manutenção:', ['corretiva', 'preditiva', 'preventiva', 'emergencial'], 2, 'O critério é o prazo.'], ['Desnível de 1 m com inclinação de 8,33% pede cerca de:', ['6 m', '8 m', '12 m', '20 m'], 2, '1 ÷ 0,0833 = 12 m.']],
  }),
];

export const AULA_SAUDE_TRABALHADOR = aula({
  id: 'enf-saude-trabalhador-toxicologia-doencas',
  titulo: 'Saúde do Trabalhador: Vigilância, Toxicologia e Doenças Ocupacionais',
  subtitulo: 'SUS, notificação, agentes químicos, pneumoconioses, LER/DORT, perfurocortante e imunização',
  disciplina: 'enfermagem-clinica',
  base: ['Lei nº 8.080/1990, art. 6º, § 3º', 'NR-32: serviços de saúde', 'NR-7: PCMSO', 'Lei nº 8.213/1991, arts. 20 e 22'],
  resumo:
    'O SUS cuida de todo trabalhador, formal ou não. A enfermagem do trabalho liga a queixa à atividade, acompanha exames, vacina, notifica e orienta. Após acidente com agulha, lave, comunique e procure atendimento imediato.',
  secoes: [
    ['Saúde do trabalhador no SUS', 'Conjunto de ações de vigilância epidemiológica e sanitária, promoção, proteção, recuperação e reabilitação (Lei nº 8.080/1990, art. 6º, § 3º). Inclui atender acidentado, estudar riscos, avaliar tecnologia, informar trabalhador e sindicato e rever a lista de doenças. Vale para informal, autônomo e servidor. Centros de referência apoiam a rede. A pergunta que muda a consulta: “O que você faz no trabalho?”.', ['Formal ou informal', 'Pergunte a ocupação']],
    ['Enfermagem do trabalho', 'Participa do PCMSO e do gerenciamento de riscos, faz acolhimento, sinais vitais, curativo, medicação prescrita, vacinação, educação, campanha e registro. Observa sinais coletivos: vários casos no mesmo setor indicam causa no ambiente. Não informa diagnóstico ao chefe; comunica aptidão e restrição, pelo fluxo médico. Atua no primeiro socorro e aciona emergência.', ['Sigilo com a chefia']],
    ['Toxicologia', 'Vias: respiratória, pele, digestiva e acidental. Efeito depende de dose, tempo, via e suscetibilidade. Agudo surge após exposição curta; crônico, após longo período. Benzeno afeta a medula e pode causar leucemia; chumbo causa anemia, cólica e lesão nervosa; mercúrio, tremor e alteração neurológica; monóxido de carbono impede o transporte de oxigênio; organofosforado causa salivação, miose, sudorese e dificuldade respiratória.', ['Dose, tempo e via', 'Organofosforado: tudo molha']],
    ['Doenças frequentes', 'Silicose: poeira de sílica, irreversível. Asbestose: amianto, também ligado a câncer e mesotelioma. Perda auditiva por ruído: costuma ser bilateral, irreversível e começa em frequências altas. LER/DORT: repetição, força, postura e pouca pausa. Dermatite: cimento, solvente, luva. Asma ocupacional: melhora nas folgas é pista. Transtorno mental pode ter relação com a organização do trabalho.', ['Melhora na folga? Investigue']],
    ['Serviço de saúde', 'NR-32: vacina gratuita contra tétano, difteria, hepatite B e as previstas no PCMSO; lavatório próprio; proibição de adorno, alimento e lente de contato no posto; plano para perfurocortante. É vedado reencapar e desconectar agulha à mão. Trabalhadora grávida sai da radiação ionizante. Quem usa o perfurocortante cuida do descarte. Caixa enche até a linha indicada.', ['Não reencapar', 'Vacina gratuita']],
    ['Acidente biológico', 'Pare a atividade; lave ferida com água e sabão, ou mucosa com água ou soro; não esprema nem use produto irritante; comunique; avalie fonte, exposição, vacina e exames; inicie profilaxia quando indicada, de preferência nas primeiras horas e em até 72 horas para HIV; emita CAT; notifique e acompanhe. Não ter afastamento não dispensa o registro. A pessoa-fonte tem direito a sigilo e consentimento.', ['Lavar, comunicar, avaliar', 'Primeiras horas contam']],
  ],
  tabela: { titulo: 'Agente e efeito', colunas: ['Exposição', 'Efeito típico', 'Prevenção'], linhas: [['Sílica', 'Silicose', 'Processo úmido e exaustão'], ['Benzeno', 'Lesão da medula óssea', 'Substituir e enclausurar'], ['Ruído', 'Perda auditiva', 'Reduzir na fonte e audiometria'], ['Repetição', 'LER/DORT', 'Rever tarefa, ritmo e pausa']] },
  mnemonicos: [['LAVA-FALA-AVALIA', 'Lavar, comunicar e buscar atendimento', 'Acidente com material biológico.'], ['Sílica: cicatriz no pulmão', 'Silicose', 'Não regride.']],
  dicas: ['Nexo se constrói com história ocupacional, exame e ambiente.', 'Máscara cirúrgica não protege contra vapor químico.'],
  pegadinhas: [['Saúde do trabalhador no SUS não exige carteira assinada.', 'Restringi-la ao empregado formal.'], ['Perda auditiva por ruído não se recupera com repouso.', 'Confundir com fadiga temporária.'], ['Agulha não se reencapa, nem com cuidado.', 'Admitir técnica de duas mãos.']],
  armadilha: 'Tratar só o punho dolorido, sem olhar a tarefa, devolve a pessoa ao mesmo risco.',
  exemplo: { titulo: 'Três casos no laboratório', cenario: 'Três pessoas relatam dor de cabeça e tontura que somem no fim de semana.', passos: ['Registrar horário, setor e tarefa.', 'Ver produtos, ventilação e ficha de segurança.', 'Encaminhar para avaliação médica.', 'Comunicar a equipe de segurança.', 'Corrigir exaustão e acompanhar o grupo.'], conclusao: 'Melhora na folga e repetição no setor sugerem causa ambiental. O cuidado é individual e coletivo.' },
  quiz: [['Após picada com agulha usada, a primeira medida é:', ['espremer com força', 'lavar com água e sabão', 'esperar os sintomas', 'aplicar solvente'], 1, 'Depois, comunicar e buscar avaliação imediata.'], ['A silicose é causada por inalação de:', ['algodão', 'poeira de sílica', 'vapor d’água', 'pólen'], 1, 'É fibrose pulmonar irreversível.']],
});
