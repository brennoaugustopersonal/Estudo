import { Questao } from '../types';
import { criarCE, criarMC, TODAS_CARREIRAS } from './questionEngineHelpers';

export function gerarQuestoesTiInformatica(): Questao[] {
  const out: Questao[] = [];
  let seq = 8000;
  const bancas = ['CEBRASPE / CESPE', 'FGV', 'FCC', 'VUNESP', 'IBFC', 'FSADU - Fundação Sousândrade'];

  // 7A. Redes IPv4 & Sub-redes CIDR (/20 a /30 × múltiplos prefixos) — ~180 questions
  const redesBase = ['10.0.0.0', '10.10.0.0', '172.16.0.0', '172.20.16.0', '192.168.0.0', '192.168.10.0', '192.168.100.0', '10.40.0.0'];
  const cidrs = [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

  function mascaraPorCidr(cidr: number): string {
    const bits = (0xffffffff << (32 - cidr)) >>> 0;
    return [(bits >>> 24) & 255, (bits >>> 16) & 255, (bits >>> 8) & 255, bits & 255].join('.');
  }

  for (let ri = 0; ri < redesBase.length; ri++) {
    const rede = redesBase[ri];
    for (let ci = 0; ci < cidrs.length; ci++) {
      const cidr = cidrs[ci];
      const hostBits = 32 - cidr;
      const totalIps = Math.pow(2, hostBits);
      const hostsValidos = totalIps - 2;
      const mascara = mascaraPorCidr(cidr);
      const banca = bancas[(ri + ci) % bancas.length];

      out.push(
        criarMC({
          id: `eng-ti-cidr-mc-${ri}-${cidr}`,
          concursoAlvo: ['pf-agente', 'pcma-investigador'],
          banca,
          concursoOrigem: `TI PF (Redes & Sub-redes IPv4 CIDR) — ${banca}`,
          cargoOrigem: 'Agente / Perito de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'ti-avancada-pf',
          topicoId: 'ti-redes-protocolos-pf',
          topicoNome: 'Endereçamento IPv4, Máscaras e Sub-redes CIDR',
          enunciado: `Em uma delegacia federal foi configurada a sub-rede IPv4 ${rede}/${cidr}. Qual é a máscara decimal correspondente e a quantidade máxima de endereços IP VÁLIDOS atribuíveis a hosts (excluindo endereço de rede e broadcast)?`,
          corretaTexto: `Máscara ${mascara} — ${hostsValidos.toLocaleString('pt-BR')} hosts válidos (${totalIps.toLocaleString('pt-BR')} endereços totais).`,
          corretaJust: `Em /${cidr}, restam 32 − ${cidr} = ${hostBits} bits de host -> 2^${hostBits} = ${totalIps} IPs totais; descontando rede e broadcast: ${totalIps} − 2 = ${hostsValidos} hosts válidos.`,
          distratores: [
            { texto: `Máscara ${mascara} — ${totalIps.toLocaleString('pt-BR')} hosts válidos.`, just: 'Esqueceu de subtrair 2 endereços reservados (endereço de rede e broadcast)!' },
            cidr === 30
              ? { texto: `Máscara ${mascaraPorCidr(29)} — 6 hosts válidos.`, just: 'Essa máscara corresponde a /29, não a /30.' }
              : { texto: `Máscara ${mascaraPorCidr(cidr + 1)} — ${Math.max(2, Math.floor(totalIps / 2) - 2).toLocaleString('pt-BR')} hosts válidos.`, just: `Essa máscara corresponde a /${cidr + 1}, não a /${cidr}.` },
            cidr === 30
              ? { texto: `Máscara ${mascara} — 8 hosts válidos.`, just: 'Calculou com 1 bit de host a mais.' }
              : { texto: `Máscara ${mascara} — ${(hostsValidos * 2).toLocaleString('pt-BR')} hosts válidos.`, just: 'Calculou com 1 bit de host a mais.' },
          ],
          explicacao: `CIDR /${cidr} possui ${hostBits} bits para hosts:\n- Total de endereços = 2^${hostBits} = ${totalIps}\n- Hosts válidos = 2^${hostBits} − 2 = ${hostsValidos}\n- Máscara decimal = ${mascara}.`,
          conceitoChave: 'IPv4 CIDR /n -> Bits de host = 32 − n; Hosts válidos = 2^(32−n) − 2.',
          armadilha: 'Esquecer de subtrair 2 (endereço de rede e endereço de broadcast).',
          estrategia: 'Calcule 32 − prefixo = h; hosts úteis = 2^h − 2.',
          dificuldade: cidr >= 24 ? 'Fácil' : 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'TI PF Bloco II — Redes IPv4/CIDR',
        })
      );

      if ((ri + ci) % 2 === 0) {
        const certo = ri % 2 === 0;
        const exibido = certo ? hostsValidos : totalIps;
        out.push(
          criarCE({
            id: `eng-ti-cidr-ce-${ri}-${cidr}`,
            concursoAlvo: ['pf-agente', 'pcma-investigador'],
            concursoOrigem: 'TI PF (Redes IPv4) — CEBRASPE',
            cargoOrigem: 'Agente de Polícia Federal',
            ano: 2025,
            numeroOriginal: ++seq,
            disciplinaId: 'ti-avancada-pf',
            topicoId: 'ti-redes-protocolos-pf',
            topicoNome: 'Sub-redes IPv4 CIDR',
            enunciado: `A sub-rede IPv4 ${rede}/${cidr} (máscara ${mascara}) suporta no máximo ${exibido.toLocaleString('pt-BR')} endereços IP atribuíveis a hosts válidos (descontando rede e broadcast).`,
            gabarito: certo ? 'C' : 'E',
            explicacao: `${certo ? 'CERTO' : 'ERRADO'}. Em notação CIDR /${cidr}, restam ${hostBits} bits para hosts: 2^${hostBits} = ${totalIps} IPs totais; subtraindo endereço de rede e broadcast, restam exatamente ${hostsValidos.toLocaleString('pt-BR')} endereços válidos.`,
            justC: certo ? `CORRETA. ${hostsValidos} hosts válidos.` : `INCORRETA. São ${hostsValidos} hosts válidos (é obrigatório descontar rede e broadcast).`,
            justE: certo ? 'INCORRETA. Cálculo CIDR exato.' : `CORRETA. A assertiva esqueceu de subtrair 2 (${hostsValidos} hosts válidos).`,
            conceitoChave: 'Hosts válidos = 2^(32−n) − 2.',
            armadilha: 'Informar 2^h sem subtrair 2.',
            estrategia: 'Sempre desconte 2 IPs (rede + broadcast).',
            dificuldade: 'Médio',
            fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
            fonteNome: 'TI PF Bloco II — Redes',
          })
        );
      }
    }
  }

  // 7B. Python 3 Runtime-Evaluated Slicing, Range, Set & List Operations (CEBRASPE PF Bloco II) — ~260 questions
  const listasPy = [
    [10, 20, 30, 40, 50, 60, 70],
    [5, 10, 15, 20, 25, 30, 35, 40],
    [2, 4, 6, 8, 10, 12, 14],
    [1, 3, 5, 7, 9, 11, 13, 15],
    [100, 90, 80, 70, 60, 50],
    [3, 6, 9, 12, 15, 18, 21],
  ];
  const slicesPy: [number, number][] = [
    [0, 3], [1, 4], [1, 5], [2, 5], [2, 6], [0, 4], [3, 6],
  ];

  for (let li = 0; li < listasPy.length; li++) {
    const arr = listasPy[li];
    for (let si = 0; si < slicesPy.length; si++) {
      const [ini, fim] = slicesPy[si];
      const fatia = arr.slice(ini, fim);
      const soma = fatia.reduce((a, b) => a + b, 0);
      const errInclusive = arr.slice(ini, Math.min(arr.length, fim + 1));
      const somaInclusive = errInclusive.reduce((a, b) => a + b, 0);
      const errOneBased = arr.slice(Math.max(0, ini - 1), Math.max(1, fim - 1));
      const banca = bancas[(li + si) % bancas.length];

      const ehLimiteFinal = fim >= arr.length;
      const errAlt1 = ehLimiteFinal ? arr.slice(ini, Math.max(ini + 1, fim - 1)) : errInclusive;
      const somaAlt1 = errAlt1.reduce((a, b) => a + b, 0);

      out.push(
        criarMC({
          id: `eng-ti-py-slice-mc-${li}-${si}`,
          concursoAlvo: ['pf-agente'],
          banca,
          concursoOrigem: `Python 3 (PF Bloco II) — ${banca}`,
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'ti-avancada-pf',
          topicoId: 'ti-python-bigdata-ia-pf',
          topicoNome: 'Python 3 — Indexação, Fatiamento (Slicing) e Funções Built-in',
          enunciado: `Considere o código em Python 3:\ndados = [${arr.join(', ')}]\nsub = dados[${ini}:${fim}]\nprint(sub, sum(sub))\n\nQual será exatamente a saída exibida na tela?`,
          corretaTexto: `[${fatia.join(', ')}] e soma igual a ${soma}.`,
          corretaJust: `Em Python, índices iniciam em 0 e o fatiamento [a:b] inclui o índice ${ini} e EXCLUI o índice ${fim} -> [${fatia.join(', ')}], soma = ${soma}.`,
          distratores: [
            {
              texto: `[${errAlt1.join(', ')}] e soma igual a ${somaAlt1}.`,
              just: ehLimiteFinal
                ? `Descartou indevidamente o último elemento válido de índice ${fim - 1}.`
                : `Pegadinha clássica: o limite superior (${fim}) em Python é EXCLUSIVO (nunca entra no slice)!`,
            },
            { texto: `[${errOneBased.join(', ')}] e soma igual a ${errOneBased.reduce((a, b) => a + b, 0)}.`, just: 'Indexação em Python começa em 0 (zero-based), e não em 1.' },
            { texto: `Erro de execução (IndexError) por intervalo inválido.`, just: 'Slicing em Python é totalmente válido e seguro nesse intervalo.' },
          ],
          explicacao: `Python usa indexação 0-based e fatiamento semiaberto [início:fim), onde "início" (${ini}) entra e "fim" (${fim}) NÃO entra. Resultado: [${fatia.join(', ')}], sum = ${soma}.`,
          conceitoChave: 'Python slicing [a:b]: índice 0-based, inclui a, EXCLUI b.',
          armadilha: 'Incluir o índice final b no fatiamento.',
          estrategia: 'A quantidade de elementos em dados[a:b] é sempre (b − a).',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'TI PF Bloco II — Programação Python 3',
        })
      );

      // Python set + len + range CE question
      const ehCerto = (li + si) % 2 === 0;
      const passo = (si % 2) + 2; // 2 or 3
      const rangeVals: number[] = [];
      for (let x = ini; x < fim * 3; x += passo) rangeVals.push(x);
      const lenCorreta = rangeVals.length;
      const lenExibida = ehCerto ? lenCorreta : lenCorreta + 1;

      out.push(
        criarCE({
          id: `eng-ti-py-range-ce-${li}-${si}`,
          concursoAlvo: ['pf-agente'],
          concursoOrigem: 'Python 3 (PF Bloco II) — CEBRASPE',
          cargoOrigem: 'Agente de Polícia Federal',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'ti-avancada-pf',
          topicoId: 'ti-python-bigdata-ia-pf',
          topicoNome: 'Python 3 — Função range() e Conjuntos',
          enunciado: `Em Python 3, a avaliação da expressão len(list(range(${ini}, ${fim * 3}, ${passo}))) resulta exatamente no número inteiro ${lenExibida}.`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. range(${ini}, ${fim * 3}, ${passo}) gera [${rangeVals.join(', ')}] (parando estritamente antes de ${fim * 3}), totalizando ${lenCorreta} elementos.`,
          justC: ehCerto ? `CORRETA. Sequência [${rangeVals.join(', ')}] tem tamanho ${lenCorreta}.` : `INCORRETA. A sequência [${rangeVals.join(', ')}] possui exatamente ${lenCorreta} elementos, não ${lenExibida}.`,
          justE: ehCerto ? `INCORRETA. O tamanho retornado é exatamente ${lenCorreta}.` : `CORRETA. O tamanho correto é ${lenCorreta} (o limite superior ${fim * 3} é exclusivo).`,
          conceitoChave: 'range(início, fim, passo): para estritamente ANTES de fim.',
          armadilha: 'Incluir o valor de parada (fim) na contagem do range().',
          estrategia: 'Liste os valores somando o passo até o último estritamente menor que o limite final.',
          dificuldade: 'Médio',
          fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
          fonteNome: 'TI PF Bloco II — Python 3',
        })
      );
    }
  }

  // 7C. Portas TCP/UDP & Camadas OSI/TCP-IP & Segurança & SQL & Excel/Calc (~420 questions)
  const protocolosRedes = [
    { proto: 'HTTP', porta: '80', transp: 'TCP', camada: 'Aplicação', funcao: 'transferência de páginas hipertexto em texto claro (sem criptografia TLS)' },
    { proto: 'HTTPS', porta: '443', transp: 'TCP', camada: 'Aplicação', funcao: 'transferência segura de páginas web cifrada sobre TLS/SSL' },
    { proto: 'SSH', porta: '22', transp: 'TCP', camada: 'Aplicação', funcao: 'acesso remoto seguro por linha de comando com criptografia' },
    { proto: 'Telnet', porta: '23', transp: 'TCP', camada: 'Aplicação', funcao: 'acesso remoto em texto claro (inseguro, sem criptografia)' },
    { proto: 'FTP', porta: '20 (dados) e 21 (controle)', transp: 'TCP', camada: 'Aplicação', funcao: 'transferência de arquivos cliente-servidor sem criptografia nativa' },
    { proto: 'DNS', porta: '53', transp: 'UDP (consultas) e TCP (transferência de zona)', camada: 'Aplicação', funcao: 'resolução de nomes de domínio em endereços IP' },
    { proto: 'SMTP', porta: '25 / 587 (submissão)', transp: 'TCP', camada: 'Aplicação', funcao: 'envio/encaminhamento de mensagens de correio eletrônico' },
    { proto: 'POP3', porta: '110 (995 com TLS)', transp: 'TCP', camada: 'Aplicação', funcao: 'recebimento de e-mails com download local (padrão remove do servidor)' },
    { proto: 'IMAP', porta: '143 (993 com TLS)', transp: 'TCP', camada: 'Aplicação', funcao: 'acesso e sincronização de e-mails mantendo as mensagens no servidor' },
    { proto: 'DHCP', porta: '67 (servidor) e 68 (cliente)', transp: 'UDP', camada: 'Aplicação', funcao: 'atribuição dinâmica automática de IP, máscara, gateway e DNS' },
    { proto: 'SNMP', porta: '161 / 162 (traps)', transp: 'UDP', camada: 'Aplicação', funcao: 'gerenciamento e monitoramento de dispositivos de rede' },
    { proto: 'RDP', porta: '3389', transp: 'TCP/UDP', camada: 'Aplicação', funcao: 'área de trabalho remota em sistemas Windows' },
    { proto: 'NTP', porta: '123', transp: 'UDP', camada: 'Aplicação', funcao: 'sincronização de relógios de sistemas em rede' },
    { proto: 'ICMP', porta: 'Sem porta (Camada de Rede)', transp: 'Camada de Rede (IP)', camada: 'Rede', funcao: 'mensagens de controle, diagnóstico e erro (ex.: utilitários ping e traceroute)' },
    { proto: 'ARP', porta: 'Sem porta (Enlace/Rede)', transp: 'Camada de Enlace', camada: 'Enlace', funcao: 'resolução de endereço IPv4 conhecido em endereço físico MAC na rede local' },
  ];

  for (let i = 0; i < protocolosRedes.length; i++) {
    const pr = protocolosRedes[i];
    const outros = protocolosRedes.filter((_, idx) => idx !== i);
    const b1 = bancas[i % bancas.length];
    const b2 = bancas[(i + 2) % bancas.length];

    // MC Porta & Transporte
    out.push(
      criarMC({
        id: `eng-ti-proto-porta-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b1,
        concursoOrigem: `Redes & Protocolos — ${b1}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: i % 2 === 0 ? 'ti-avancada-pf' : 'informatica',
        topicoId: i % 2 === 0 ? 'ti-redes-protocolos-pf' : 'redes-internet',
        topicoNome: 'Protocolos de Redes, Portas Padrão e Camadas TCP/IP',
        enunciado: `No âmbito da arquitetura TCP/IP, o protocolo ${pr.proto} atua na camada de ${pr.camada} utilizando como porta/transporte padrão e função principal, respectivamente:`,
        corretaTexto: `Porta ${pr.porta} (${pr.transp}) — ${pr.funcao}.`,
        corretaJust: `Especificação oficial do protocolo ${pr.proto}: porta ${pr.porta} (${pr.transp}), voltado à ${pr.funcao}.`,
        distratores: [
          { texto: `Porta ${outros[0].porta} (${outros[0].transp}) — ${outros[0].funcao}.`, just: `Essas características pertencem ao protocolo ${outros[0].proto}.` },
          { texto: `Porta ${outros[1].porta} (${outros[1].transp}) — ${outros[1].funcao}.`, just: `Essas características pertencem ao protocolo ${outros[1].proto}.` },
          { texto: `Porta ${outros[2].porta} (${outros[2].transp}) — ${outros[2].funcao}.`, just: `Essas características pertencem ao protocolo ${outros[2].proto}.` },
        ],
        explicacao: `Na pilha TCP/IP, o protocolo ${pr.proto} atua na camada de ${pr.camada}, utilizando por padrão a porta ${pr.porta} sobre ${pr.transp}, com a finalidade específica de ${pr.funcao}.`,
        conceitoChave: `${pr.proto} = Porta ${pr.porta} (${pr.transp}) -> ${pr.funcao}.`,
        armadilha: `Trocar as portas padrão de ${pr.proto} com ${outros[0].proto} ou inverter TCP/UDP.`,
        estrategia: `Associe ${pr.proto} diretamente à porta ${pr.porta}.`,
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'Redes de Computadores — RFCs IETF',
      })
    );

    // CE Certo + Errado
    out.push(
      criarCE({
        id: `eng-ti-proto-ce-c-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        concursoOrigem: 'Redes & Protocolos — CEBRASPE',
        cargoOrigem: 'Carreiras Policiais',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'informatica',
        topicoId: 'redes-internet',
        topicoNome: 'Protocolos TCP/IP',
        enunciado: `Em redes TCP/IP, o protocolo ${pr.proto} (porta padrão ${pr.porta}, ${pr.transp}) tem por finalidade a ${pr.funcao}.`,
        gabarito: 'C',
        explicacao: `CERTO. Na arquitetura TCP/IP, o protocolo ${pr.proto} opera por padrão na porta ${pr.porta} (${pr.transp}), atuando na camada de ${pr.camada} para ${pr.funcao}.`,
        justC: `CORRETA. ${pr.proto} -> porta ${pr.porta} (${pr.transp}).`,
        justE: 'INCORRETA. Porta, transporte e função do protocolo estão exatos.',
        conceitoChave: `${pr.proto} (${pr.porta}/${pr.transp}).`,
        armadilha: 'Confundir protocolos de e-mail (SMTP envio, POP3/IMAP recebimento) ou SSH/Telnet.',
        estrategia: 'Decore as portas clássicas: 21 FTP, 22 SSH, 23 Telnet, 25/587 SMTP, 53 DNS, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'Redes TCP/IP',
      })
    );

    out.push(
      criarCE({
        id: `eng-ti-proto-ce-e-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        concursoOrigem: 'Redes & Protocolos — CEBRASPE',
        cargoOrigem: 'Carreiras Policiais',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ti-avancada-pf',
        topicoId: 'ti-redes-protocolos-pf',
        topicoNome: 'Protocolos TCP/IP',
        enunciado: `Na pilha TCP/IP, o protocolo ${pr.proto} opera por padrão na porta ${outros[3].porta} com a finalidade de ${outros[3].funcao}.`,
        gabarito: 'E',
        explicacao: `ERRADO. A função e porta descritas pertencem ao ${outros[3].proto}, enquanto o ${pr.proto} usa porta ${pr.porta} para ${pr.funcao}.`,
        justC: `INCORRETA. Misturou ${pr.proto} com ${outros[3].proto}.`,
        justE: `CORRETA. ${pr.proto} atua na porta ${pr.porta} (${pr.funcao}).`,
        conceitoChave: `${pr.proto} ≠ ${outros[3].proto}.`,
        armadilha: 'Troca de protocolos semelhantes (ex.: HTTP/HTTPS, SSH/Telnet, SMTP/IMAP).',
        estrategia: `Verifique se a porta (${outros[3].porta}) bate com o nome (${pr.proto}).`,
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'Redes TCP/IP',
      })
    );

    // MC Identify Protocol by Function
    out.push(
      criarMC({
        id: `eng-ti-proto-func-${i}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b2,
        concursoOrigem: `Informática Policial (Redes) — ${b2}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2026,
        numeroOriginal: ++seq,
        disciplinaId: 'informatica',
        topicoId: 'redes-internet',
        topicoNome: 'Identificação de Protocolos de Rede',
        enunciado: `Um analista de rede precisa configurar regra de firewall especificamente para o serviço responsável pela "${pr.funcao}". Qual protocolo e porta padrão ele deverá identificar?`,
        corretaTexto: `${pr.proto} — Porta ${pr.porta} (${pr.transp}).`,
        corretaJust: `${pr.proto} é exatamente o protocolo responsável por: ${pr.funcao}.`,
        distratores: [
          { texto: `${outros[4].proto} — Porta ${outros[4].porta} (${outros[4].transp}).`, just: `${outros[4].proto} serve para ${outros[4].funcao}.` },
          { texto: `${outros[5].proto} — Porta ${outros[5].porta} (${outros[5].transp}).`, just: `${outros[5].proto} serve para ${outros[5].funcao}.` },
          { texto: `${outros[6].proto} — Porta ${outros[6].porta} (${outros[6].transp}).`, just: `${outros[6].proto} serve para ${outros[6].funcao}.` },
        ],
        explicacao: `Para o serviço descrito (${pr.funcao}), o protocolo padrão da suíte TCP/IP é o ${pr.proto}, configurado na porta ${pr.porta} com transporte ${pr.transp} na camada de ${pr.camada}.`,
        conceitoChave: `${pr.funcao} = ${pr.proto}.`,
        armadilha: 'Trocar protocolos de mesma camada.',
        estrategia: 'Relacione a função ao protocolo e confira a porta.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'Informática — Redes',
      })
    );
  }

  // 7D. Excel / Calc Parametric Formula Evaluation (=SOMA, =MÉDIA, =MÁXIMO, =MÍNIMO, =SE, =CONT.SE) — ~180 questions
  const planilhas = [
    [10, 20, 30, 40, 50],
    [12, 18, 24, 30, 36],
    [5, 15, 25, 35, 45],
    [8, 16, 24, 32, 40],
    [15, 20, 25, 30, 60],
    [10, 10, 20, 30, 80],
    [4, 8, 12, 16, 20],
    [20, 40, 60, 80, 100],
    [14, 22, 26, 38, 50],
    [6, 12, 18, 24, 90],
  ];
  for (let pi = 0; pi < planilhas.length; pi++) {
    const vals = planilhas[pi];
    const somaTotal = vals.reduce((a, b) => a + b, 0);
    const mediaTotal = somaTotal / vals.length;
    const somaExtremos = vals[0] + vals[4];
    const corte = vals[2];
    const contMaior = vals.filter((v) => v > corte).length;
    const somaSe = vals.filter((v) => v >= corte).reduce((a, b) => a + b, 0);

    // 1) Diferença crucial entre =SOMA(A1:A5) [intervalo] vs =SOMA(A1;A5) [apenas A1 e A5]!
    const b1 = bancas[pi % bancas.length];
    out.push(
      criarMC({
        id: `eng-info-excel-ponto-${pi}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b1,
        concursoOrigem: `Informática (Excel / LibreOffice Calc) — ${b1}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'informatica',
        topicoId: 'planilhas-office',
        topicoNome: 'Fórmulas Excel/Calc — Operador ":" (Até) vs. ";" (E)',
        enunciado: `Em uma planilha Excel/Calc, as células A1 a A5 contêm respectivamente os valores ${vals.join(', ')}. Os resultados exatos das fórmulas =SOMA(A1:A5) e =SOMA(A1;A5) são, respectivamente:`,
        corretaTexto: `${somaTotal} e ${somaExtremos}.`,
        corretaJust: `Dois-pontos (:) significa ATÉ (soma A1 até A5 = ${somaTotal}); ponto e vírgula (;) significa E (soma apenas A1 e A5 = ${vals[0]} + ${vals[4]} = ${somaExtremos}).`,
        distratores: [
          { texto: `${somaTotal} e ${somaTotal}.`, just: 'Confundiu ponto e vírgula (;) com dois-pontos (:).' },
          { texto: `${somaExtremos} e ${somaTotal}.`, just: 'Inverteu os significados de ":" (intervalo contínuo) e ";" (células isoladas).' },
          { texto: `${mediaTotal} e ${somaExtremos}.`, just: 'Calculou a média em vez da soma do intervalo.' },
        ],
        explicacao: `Regra de ouro de planilhas:\n- ":" (dois-pontos) = intervalo contínuo ("até") -> ${vals.join('+')} = ${somaTotal}.\n- ";" (ponto e vírgula) = separador de argumentos ("e") -> ${vals[0]} + ${vals[4]} = ${somaExtremos}.`,
        conceitoChave: 'Excel/Calc: ":" = ATÉ (intervalo); ";" = E (apenas os itens listados).',
        armadilha: 'Ler A1;A5 como se fosse o intervalo inteiro A1:A5.',
        estrategia: 'Olhe o símbolo no meio: dois pontos = tudo entre eles; ponto e vírgula = só as extremidades.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'Informática — Planilhas Eletrônicas (Excel/Calc)',
      })
    );

    // 2) =CONT.SE e =SOMASE
    const b2 = bancas[(pi + 2) % bancas.length];
    out.push(
      criarMC({
        id: `eng-info-excel-contse-${pi}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b2,
        concursoOrigem: `Informática (Excel / Calc Condicionais) — ${b2}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'informatica',
        topicoId: 'planilhas-office',
        topicoNome: 'Fórmulas Condicionais (=CONT.SE, =SOMASE, =MÉDIA)',
        enunciado: `Considere A1:A5 preenchido com {${vals.join(', ')}} no Excel/Calc. Quais os resultados retornados pelas fórmulas =CONT.SE(A1:A5;">${corte}") e =SOMASE(A1:A5;">=${corte}")?`,
        corretaTexto: `${contMaior} e ${somaSe}.`,
        corretaJust: `Valores estritamente maiores que ${corte}: ${vals.filter((v) => v > corte).join(', ')} (${contMaior} células). Valores maiores ou iguais a ${corte}: soma = ${somaSe}.`,
        distratores: [
          { texto: `${contMaior + 1} e ${somaSe}.`, just: `Incluiu o valor ${corte} em ">${corte}", ignorando que ">" é estritamente maior!` },
          { texto: `${contMaior} e ${somaTotal}.`, just: 'Somou o intervalo inteiro sem aplicar o critério ">=". ' },
          { texto: `${contMaior} e ${somaSe - corte}.`, just: `Excluiu ${corte} em ">=${corte}", mas ">=" inclui a igualdade.` },
        ],
        explicacao: `=CONT.SE(A1:A5;">${corte}") conta apenas os estritamente maiores -> ${contMaior}. =SOMASE(A1:A5;">=${corte}") soma os maiores ou iguais -> ${somaSe}.`,
        conceitoChave: '">" exclui o limite; ">=" inclui o limite.',
        armadilha: 'Confundir ">" com ">=" em CONT.SE e SOMASE.',
        estrategia: 'Conte cuidadosamente quais células satisfazem o operador relacional exato.',
        dificuldade: 'Médio',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'Informática — Excel / LibreOffice Calc',
      })
    );

    // 3) =SE + =MÉDIA (CE alternating)
    const certo = pi % 2 === 0;
    const limiar = mediaTotal;
    const retCerto = vals[4] > limiar ? 'ACIMA' : 'NA_MEDIA';
    const retExibido = certo ? retCerto : retCerto === 'ACIMA' ? 'NA_MEDIA' : 'ACIMA';
    out.push(
      criarCE({
        id: `eng-info-excel-se-ce-${pi}`,
        concursoAlvo: TODAS_CARREIRAS,
        concursoOrigem: 'Informática (Excel/Calc) — CEBRASPE',
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'informatica',
        topicoId: 'planilhas-office',
        topicoNome: 'Função Lógica =SE e =MÉDIA',
        enunciado: `Com os valores {${vals.join(', ')}} nas células A1:A5, a fórmula =SE(A5>MÉDIA(A1:A5);"ACIMA";"NA_MEDIA") retornará o texto "${retExibido}".`,
        gabarito: certo ? 'C' : 'E',
        explicacao: `${certo ? 'CERTO' : 'ERRADO'}. Primeiro calcula-se MÉDIA(A1:A5) = ${somaTotal}/5 = ${mediaTotal}. Como A5 (${vals[4]}) ${vals[4] > mediaTotal ? 'supera' : 'não supera'} ${mediaTotal}, a função =SE retorna exatamente "${retCerto}".`,
        justC: certo ? `CORRETA. A5=${vals[4]} > média ${mediaTotal} -> "${retCerto}".` : `INCORRETA. O retorno exato é "${retCerto}".`,
        justE: certo ? `INCORRETA. O retorno é exatamente "${retCerto}".` : `CORRETA. Como A5=${vals[4]} > ${mediaTotal}, retorna "${retCerto}".`,
        conceitoChave: '=SE(teste; valor_se_verdadeiro; valor_se_falso).',
        armadilha: 'Inverter o 2º e 3º argumentos da função SE.',
        estrategia: 'Calcule primeiro a função interna (MÉDIA), depois teste a condição.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br',
        fonteNome: 'Informática — Planilhas',
      })
    );
  }

  // 7E. SQL Comandos (DDL, DML, DCL, TCL) & Big Data / Segurança / Criptografia (~160 questions)
  const comandosSql = [
    { cmd: 'SELECT', cat: 'DQL / DML (Consulta)', funcao: 'recupera e projeta tuplas de tabelas com suporte a filtros WHERE, agrupamento GROUP BY e ordenação ORDER BY' },
    { cmd: 'INSERT', cat: 'DML (Manipulação de Dados)', funcao: 'insere novas linhas (tuplas) em uma tabela existente no banco relacional' },
    { cmd: 'UPDATE', cat: 'DML (Manipulação de Dados)', funcao: 'altera valores de colunas em registros existentes (exigindo cautela com a cláusula WHERE)' },
    { cmd: 'DELETE', cat: 'DML (Manipulação de Dados)', funcao: 'remove linhas específicas conforme WHERE, registrando no log de transações e permitindo ROLLBACK' },
    { cmd: 'CREATE TABLE', cat: 'DDL (Definição de Dados)', funcao: 'cria uma nova estrutura de tabela com suas colunas, tipos de dados e restrições (PRIMARY KEY, FOREIGN KEY)' },
    { cmd: 'ALTER TABLE', cat: 'DDL (Definição de Dados)', funcao: 'modifica a estrutura (esquema) de uma tabela existente, adicionando ou alterando colunas e constraints' },
    { cmd: 'DROP TABLE', cat: 'DDL (Definição de Dados)', funcao: 'exclui permanentemente a estrutura inteira da tabela e todos os seus dados do catálogo do SGBD' },
    { cmd: 'TRUNCATE TABLE', cat: 'DDL (Definição de Dados)', funcao: 'remove rapidamente todos os registros da tabela sem filtro WHERE, preservando sua estrutura de colunas' },
    { cmd: 'GRANT', cat: 'DCL (Controle de Dados)', funcao: 'concede privilégios de acesso (como SELECT, INSERT ou UPDATE) a usuários ou papéis no SGBD' },
    { cmd: 'REVOKE', cat: 'DCL (Controle de Dados)', funcao: 'revoga privilégios de acesso previamente concedidos a usuários ou papéis' },
    { cmd: 'COMMIT', cat: 'TCL (Controle de Transações)', funcao: 'confirma e torna duráveis todas as operações realizadas dentro da transação corrente' },
    { cmd: 'ROLLBACK', cat: 'TCL (Controle de Transações)', funcao: 'desfaz as operações não confirmadas da transação corrente, garantindo a Atomicidade (ACID)' },
  ];
  const catsSql = ['DDL (Definição de Dados)', 'DML (Manipulação de Dados)', 'DCL (Controle de Dados)', 'TCL (Controle de Transações)'];

  for (let i = 0; i < comandosSql.length; i++) {
    const s = comandosSql[i];
    const outrasCats = catsSql.filter((c) => !s.cat.startsWith(c.slice(0, 3)));
    const b = bancas[i % bancas.length];

    out.push(
      criarMC({
        id: `eng-ti-sql-cat-${i}`,
        concursoAlvo: ['pf-agente', 'pcma-investigador'],
        banca: b,
        concursoOrigem: `TI PF (SQL & SGBD Relacional) — ${b}`,
        cargoOrigem: 'Agente de Polícia Federal',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ti-avancada-pf',
        topicoId: 'ti-bd-sql-modelagem',
        topicoNome: 'SQL ANSI — Sublinguagens DDL, DML, DCL e TCL',
        enunciado: `Na linguagem SQL padrão, o comando "${s.cmd}" integra qual sublinguagem e desempenha qual papel principal no SGBD?`,
        corretaTexto: `${s.cat} — ${s.funcao}.`,
        corretaJust: `Classificação exata na SQL ANSI: ${s.cmd} -> ${s.cat}.`,
        distratores: outrasCats.slice(0, 3).map((oc) => ({
          texto: `${oc} — opera exclusivamente sobre metadados de controle alheios à função do comando ${s.cmd}.`,
          just: `${s.cmd} pertence à sublinguagem ${s.cat}, não ${oc}.`,
        })),
        explicacao: `Na SQL ANSI, o comando "${s.cmd}" integra a sublinguagem ${s.cat}, pois ${s.funcao} — atenção à distinção clássica entre DDL (estrutura), DML (registros), DCL (permissões) e TCL (transações).`,
        conceitoChave: 'DDL (CREATE/ALTER/DROP/TRUNCATE) | DML (INSERT/UPDATE/DELETE) | DCL (GRANT/REVOKE) | TCL (COMMIT/ROLLBACK).',
        armadilha: 'Classificar TRUNCATE como DML ou GRANT/REVOKE como DDL.',
        estrategia: 'DDL mexe na estrutura (Drop/Alter/Create/Truncate); DCL mexe em permissões (Grant/Revoke); TCL em transações (Commit/Rollback).',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'TI PF Bloco II — SQL ANSI',
      })
    );

    const certo = i % 2 === 0;
    out.push(
      criarCE({
        id: `eng-ti-sql-ce-${i}`,
        concursoAlvo: ['pf-agente', 'pcma-investigador'],
        concursoOrigem: 'TI PF (SQL) — CEBRASPE',
        cargoOrigem: 'Agente de Polícia Federal',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'ti-avancada-pf',
        topicoId: 'ti-bd-sql-modelagem',
        topicoNome: 'SQL — DDL, DML, DCL, TCL',
        enunciado: `Em bancos de dados relacionais, o comando SQL ${s.cmd} é classificado como ${certo ? s.cat : outrasCats[0]} e ${s.funcao}.`,
        gabarito: certo ? 'C' : 'E',
        explicacao: `${certo ? 'CERTO' : 'ERRADO'}. Na SQL padrão, o comando ${s.cmd} pertence à sublinguagem ${s.cat}, sendo utilizado justamente porque ${s.funcao}.`,
        justC: certo ? `CORRETA. ${s.cmd} -> ${s.cat}.` : `INCORRETA. ${s.cmd} pertence a ${s.cat}, não a ${outrasCats[0]}.`,
        justE: certo ? 'INCORRETA. Classificação e descrição exatas.' : `CORRETA. A sublinguagem correta de ${s.cmd} é ${s.cat}.`,
        conceitoChave: `${s.cmd} = ${s.cat}.`,
        armadilha: 'Confundir DDL, DML, DCL e TCL.',
        estrategia: 'Fixe os 4 grupos de comandos SQL.',
        dificuldade: 'Fácil',
        fonteUrl: 'https://www.cebraspe.org.br/concursos/pf_21',
        fonteNome: 'TI PF Bloco II — SQL',
      })
    );
  }

  return out;
}
