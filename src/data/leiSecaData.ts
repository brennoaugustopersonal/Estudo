import { DiplomaLegal } from '../types/autonomy';
import { ARTIGOS_EXPANSAO_POR_DIPLOMA, DIPLOMAS_LEI_SECA_NOVOS } from './leiSecaExpansao';
import { DIPLOMAS_LEI_SECA_MILITARES } from './leiSecaMilitares';
import { DIPLOMA_SUS_ENFERMAGEM } from './leiSecaEnfermagem';
import { vincularDiplomasNacionais } from './leiSecaNacional';

const DIPLOMAS_LEI_SECA_RAW: DiplomaLegal[] = [
  {
    id: 'cf88-seguranca',
    sigla: 'CF/88',
    titulo: 'Constituição Federal — Direitos Fundamentais, Adm. Pública e Segurança Pública',
    numeroNorma: 'CRFB/1988 (Arts. 5º, 37, 42 e 144)',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'EC nº 142/2026 (segurança pública)',
    resumoEstrategico:
      'Base de todas as carreiras policiais. Domine as exceções da inviolabilidade domiciliar, sigilo de comunicações, requisitos de prisão, princípios do LIMPE e competências exatas do art. 144 (PF, PRF, PC, PM, Polícias Penais, Polícias Municipais e Guardas Municipais).',
    concursosAlvo: [
      'pcma-investigador',
      'gmi-imperatriz',
      'transito-imperatriz',
      'transito-nacional',
      'pmma-soldado',
      'policia-penal',
      'pf-agente',
    ],
    artigos: [
      {
        id: 'cf-art5-xi',
        numero: 'Art. 5º, XI',
        epigrafe: 'Inviolabilidade de Domicílio',
        texto:
          'A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
        grifos: [
          {
            trecho: 'flagrante delito ou desastre, ou para prestar socorro',
            tipo: 'EXCECAO',
            nota: 'Autorizam o ingresso a QUALQUER HORA (dia ou noite), sem mandado judicial.',
          },
          {
            trecho: 'durante o dia, por determinação judicial',
            tipo: 'PEGADINHA',
            nota: 'Mandado judicial SOMENTE durante o dia! Pela Lei 13.869/19 (Abuso de Autoridade), art. 22 §1º III, é crime cumprir busca domiciliar entre 21h e 5h.',
          },
          {
            trecho: 'casa é asilo inviolável',
            tipo: 'SUMULA',
            nota: 'Tema 280 STF (RE 603.616): entrada sem mandado em crime permanente exige fundadas razões prévias; denúncia anônima isolada não basta.',
          },
        ],
        lacunas: ['consentimento do morador', 'flagrante delito', 'durante o dia', 'determinação judicial'],
        disciplinaId: 'direito-constitucional',
        topicoRelacionado: 'Direitos e Garantias Fundamentais',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'cf-art5-xii',
        numero: 'Art. 5º, XII',
        epigrafe: 'Sigilo de Correspondência e Interceptação Telefônica',
        texto:
          'É inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.',
        grifos: [
          {
            trecho: 'por ordem judicial',
            tipo: 'EXCECAO',
            nota: 'Reserva de jurisdição absoluta: CPI, Delegado de Polícia e MP NÃO podem decretar interceptação telefônica.',
          },
          {
            trecho: 'investigação criminal ou instrução processual penal',
            tipo: 'PEGADINHA',
            nota: 'Bancas trocam por "processo administrativo disciplinar ou cível". A interceptação só pode ser decretada na esfera penal (embora possa ser emprestada depois ao PAD — Súmula 591 STJ).',
          },
        ],
        lacunas: ['ordem judicial', 'investigação criminal', 'instrução processual penal'],
        disciplinaId: 'direito-constitucional',
        topicoRelacionado: 'Sigilo das Comunicações',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'cf-art5-lxi-lxiii',
        numero: 'Art. 5º, LXI a LXIII',
        epigrafe: 'Prisão, Comunicação Imediata e Direito ao Silêncio',
        texto:
          'Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar, definidos em lei. A prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente e à família do preso ou à pessoa por ele indicada. O preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado.',
        grifos: [
          {
            trecho: 'transgressão militar ou crime propriamente militar',
            tipo: 'EXCECAO',
            nota: 'Exceção constitucional à reserva de jurisdição para prisão fora de flagrante (muito cobrada na PMMA).',
          },
          {
            trecho: 'comunicados imediatamente',
            tipo: 'PRAZO',
            nota: 'Comunicação ao juiz, MP, família/pessoa indicada é IMEDIATA; o envio do APF ao juiz e a nota de culpa têm prazo de até 24 horas (art. 306 CPP).',
          },
          {
            trecho: 'permanecer calado',
            tipo: 'SUMULA',
            nota: 'Direito à não autoincriminação (nemo tenetur se detegere). O silêncio não pode ser interpretado em prejuízo da defesa.',
          },
        ],
        lacunas: ['flagrante delito', 'ordem escrita e fundamentada', 'transgressão militar', 'permanecer calado'],
        disciplinaId: 'direito-constitucional',
        topicoRelacionado: 'Prisão e Garantias do Preso',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'cf-art37-caput-6',
        numero: 'Art. 37, caput e § 6º',
        epigrafe: 'Princípios da Administração Pública e Responsabilidade Civil do Estado',
        texto:
          'A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência. § 6º As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
        grifos: [
          {
            trecho: 'legalidade, impessoalidade, moralidade, publicidade e eficiência',
            tipo: 'PEGADINHA',
            nota: 'LIMPE: Eficiência entrou pela EC nº 19/1998. Razoabilidade e proporcionalidade são princípios implícitos na CF.',
          },
          {
            trecho: 'dolo ou culpa',
            tipo: 'EXCECAO',
            nota: 'Estado responde OBJETIVAMENTE (Teoria do Risco Administrativo); o agente público só responde em ação regressiva SUBJETIVAMENTE (comprovado dolo ou culpa).',
          },
        ],
        lacunas: ['legalidade', 'impessoalidade', 'moralidade', 'publicidade', 'eficiência', 'dolo ou culpa'],
        disciplinaId: 'direito-administrativo',
        topicoRelacionado: 'Princípios e Responsabilidade Civil do Estado',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'cf-art144-seguranca',
        numero: 'Art. 144, §§ 2º, 4º, 5º-A, 8º, 8º-A e 10',
        epigrafe: 'Órgãos da Segurança Pública e Segurança Viária (redação da EC nº 142/2026)',
        texto:
          'A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida em regime de cooperação federativa, para a preservação da ordem pública, da incolumidade das pessoas e do patrimônio, por meio da atuação integrada e descentralizada dos seguintes órgãos: I - polícia federal; II - polícia rodoviária federal; III - (revogado); IV - polícias civis; V - polícias militares e corpos de bombeiros militares; VI - polícias penais federal, estaduais e distrital; VII - polícias municipais. § 2º A polícia rodoviária federal, órgão permanente, organizado e mantido pela União e estruturado em carreira, destina-se, na forma da lei, a exercer o policiamento ostensivo das rodovias, ferrovias e hidrovias federais, ressalvadas as competências das Forças Armadas. § 4º Às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares. § 5º-A Às polícias penais federal, estaduais e distrital, órgãos de natureza civil, estruturados em carreiras, vinculados ao órgão administrador do sistema penal da unidade federativa a que pertencem, cabem a custódia, a ordem e disciplina e a segurança dos estabelecimentos penais, na forma da lei. § 8º Os Municípios poderão constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações, conforme dispuser a lei. § 8º-A Os Municípios poderão constituir polícias municipais, de natureza civil, organizadas em carreira, para a realização de ações de policiamento ostensivo e comunitário (...). § 10 A segurança viária compete, no âmbito dos Estados, do Distrito Federal e dos Municípios, aos respectivos órgãos ou entidades executivos e seus agentes de trânsito.',
        grifos: [
          {
            trecho: 'polícias penais federal, estaduais e distrital',
            tipo: 'PEGADINHA',
            nota: 'Incluídas pela EC nº 104/2019. A EC nº 142/2026 ampliou o § 5º-A: além da segurança, cabem a elas a custódia, a ordem e a disciplina. NÃO existe Polícia Penal Municipal.',
          },
          {
            trecho: 'polícias municipais',
            tipo: 'PEGADINHA',
            nota: 'Inciso VII e § 8º-A, incluídos pela EC nº 142/2026. O Município PODE criar (faculdade), exige acreditação pelo conselho estadual de segurança pública e capacidade financeira própria, e não pode manter dois órgãos municipais com atribuições sobrepostas.',
          },
          {
            trecho: 'rodovias, ferrovias e hidrovias federais',
            tipo: 'PEGADINHA',
            nota: 'Até a EC nº 142/2026 a PRF cuidava só das rodovias federais e existia, no papel, a Polícia Ferroviária Federal (inciso III e § 3º, hoje revogados). Edital publicado antes de dezembro de 2026 cobra a redação anterior.',
          },
          {
            trecho: 'guardas municipais destinadas à proteção de seus bens, serviços e instalações',
            tipo: 'SUMULA',
            nota: 'STF ADPF 995 e Tema 656 (RE 608.588): Guardas Municipais integram o SUSP e podem exercer policiamento ostensivo comunitário preventivo.',
          },
          {
            trecho: 'agentes de trânsito',
            tipo: 'EXCECAO',
            nota: 'EC nº 82/2014 constitucionalizou a segurança viária (§ 10) e a carreira dos agentes de trânsito estruturada em lei.',
          },
        ],
        lacunas: ['polícias penais', 'polícias municipais', 'rodovias, ferrovias e hidrovias federais', 'estabelecimentos penais', 'guardas municipais', 'segurança viária', 'agentes de trânsito'],
        disciplinaId: 'direito-constitucional',
        topicoRelacionado: 'Segurança Pública (Art. 144 CF)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'EC nº 104/2019, EC nº 142/2026 e ADPF 995 STF',
      },
    ],
  },
  {
    id: 'codigo-penal',
    sigla: 'CP',
    titulo: 'Código Penal — Parte Geral, Feminicídio Autônomo e Crimes contra a Administração',
    numeroNorma: 'Decreto-Lei nº 2.848/1940',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Atualizado pela Lei nº 14.994/2024 (Pacote Antifeminicídio)',
    resumoEstrategico:
      'Concentra as maiores pegadinhas de Direito Penal: dolo x culpa, excludentes de ilicitude, o novo crime autônomo de Feminicídio (art. 121-A, pena de 20 a 40 anos) e a distinção exata entre Peculato, Concussão, Corrupção Passiva e Prevaricação.',
    concursosAlvo: ['pcma-investigador', 'pf-agente', 'pmma-soldado', 'policia-penal', 'gmi-imperatriz'],
    artigos: [
      {
        id: 'cp-art121a-feminicidio',
        numero: 'Art. 121-A (Lei 14.994/2024)',
        epigrafe: 'Feminicídio como Crime Autônomo',
        texto:
          'Matar mulher por razões da condição do sexo feminino: Pena - reclusão, de 20 (vinte) a 40 (quarenta) anos. § 1º Considera-se que há razões da condição do sexo feminino quando o crime envolve violência doméstica e familiar ou menosprezo ou discriminação à condição de mulher. § 2º A pena do feminicídio é aumentada de 1/3 (um terço) até a metade se o crime é praticado durante a gestação, nos 3 (três) meses posteriores ao parto, contra menor de 14 anos, maior de 60 anos, pessoa com deficiência, na presença física ou virtual de descendente ou ascendente, ou em descumprimento de medidas protetivas de urgência.',
        grifos: [
          {
            trecho: 'reclusão, de 20 (vinte) a 40 (quarenta) anos',
            tipo: 'PEGADINHA',
            nota: 'NÃO é mais qualificadora de 12 a 30 anos! Desde outubro/2024 (Lei 14.994/24), o feminicídio é crime autônomo com pena de 20 a 40 anos.',
          },
          {
            trecho: '3 (três) meses posteriores ao parto',
            tipo: 'PRAZO',
            nota: 'Prazo expresso da causa de aumento de 1/3 até a metade.',
          },
          {
            trecho: 'presença física ou virtual',
            tipo: 'EXCECAO',
            nota: 'Inclui videochamada ou transmissão ao vivo perante ascendente ou descendente da vítima.',
          },
        ],
        lacunas: ['20 (vinte) a 40 (quarenta) anos', '1/3 (um terço) até a metade', '3 (três) meses', 'presença física ou virtual'],
        disciplinaId: 'direito-penal',
        topicoRelacionado: 'Crimes contra a Vida e Feminicídio',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.994/2024',
      },
      {
        id: 'cp-art25-legitima-defesa',
        numero: 'Art. 25 e Parágrafo Único',
        epigrafe: 'Legítima Defesa e Agente de Segurança Pública',
        texto:
          'Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem. Parágrafo único. Observados os requisitos previstos no caput deste artigo, considera-se também em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes.',
        grifos: [
          {
            trecho: 'injusta agressão, atual ou iminente',
            tipo: 'PEGADINHA',
            nota: 'Não existe legítima defesa de agressão PASSADA (vingança) nem de agressão FUTURA incerta.',
          },
          {
            trecho: 'vítima mantida refém',
            tipo: 'EXCECAO',
            nota: 'Incluído pelo Pacote Anticrime (Lei 13.964/19), exigindo expressamente a observância dos requisitos do caput.',
          },
        ],
        lacunas: ['moderadamente', 'meios necessários', 'atual ou iminente', 'vítima mantida refém'],
        disciplinaId: 'direito-penal',
        topicoRelacionado: 'Excludentes de Ilicitude',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 13.964/2019',
      },
      {
        id: 'cp-art312-peculato',
        numero: 'Art. 312, caput e §§ 1º–3º',
        epigrafe: 'Peculato (Apropriação, Desvio, Furto e Culposo)',
        texto:
          'Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio: Pena - reclusão, de dois a doze anos, e multa. § 2º Se o funcionário concorre culposamente para o crime de outrem: Pena - detenção, de três meses a um ano. § 3º No caso do parágrafo anterior, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.',
        grifos: [
          {
            trecho: 'precede à sentença irrecorrível, extingue a punibilidade',
            tipo: 'PRAZO',
            nota: 'Atenção máxima: extinção da punibilidade pela reparação do dano só vale no PECULATO CULPOSO (§ 3º), jamais no peculato doloso!',
          },
          {
            trecho: 'reduz de metade a pena imposta',
            tipo: 'EXCECAO',
            nota: 'Se a reparação no peculato culposo ocorrer APÓS o trânsito em julgado, reduz a pena pela metade.',
          },
        ],
        lacunas: ['posse em razão do cargo', 'culposamente', 'sentença irrecorrível', 'extingue a punibilidade', 'reduz de metade'],
        disciplinaId: 'direito-penal',
        topicoRelacionado: 'Crimes contra a Administração Pública',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'cp-art316-317-concussao-corrupcao',
        numero: 'Arts. 316 e 317',
        epigrafe: 'Concussão vs. Corrupção Passiva',
        texto:
          'Art. 316 (Concussão): Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida: Pena - reclusão, de 2 a 12 anos, e multa. Art. 317 (Corrupção Passiva): Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem: Pena - reclusão, de 2 a 12 anos, e multa.',
        grifos: [
          {
            trecho: 'Exigir',
            tipo: 'PEGADINHA',
            nota: 'CONCUSSÃO = EXIGIR (imposição/ameaça). Pena foi igualada a 2–12 anos pelo Pacote Anticrime!',
          },
          {
            trecho: 'Solicitar ou receber',
            tipo: 'PEGADINHA',
            nota: 'CORRUPÇÃO PASSIVA = SOLICITAR, RECEBER ou ACEITAR PROMESSA. Ambos são crimes formais (consumam-se independentemente do efetivo recebimento, salvo na modalidade receber).',
          },
        ],
        lacunas: ['Exigir', '2 a 12 anos', 'Solicitar ou receber', 'aceitar promessa'],
        disciplinaId: 'direito-penal',
        topicoRelacionado: 'Crimes contra a Administração Pública',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 13.964/2019',
      },
    ],
  },
  {
    id: 'codigo-processo-penal',
    sigla: 'CPP',
    titulo: 'Código de Processo Penal — Inquérito, Cadeia de Custódia e Prisões',
    numeroNorma: 'Decreto-Lei nº 3.689/1941',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Atualizado pela Lei nº 13.964/2019 (Pacote Anticrime)',
    resumoEstrategico:
      'Disciplina mais decisiva para PCMA e Polícia Federal. Foque nos prazos do Inquérito Policial, indisponibilidade (art. 17), etapas da Cadeia de Custódia (arts. 158-A a 158-F), busca pessoal (art. 244) e prazos de 24h no flagrante e audiência de custódia.',
    concursosAlvo: ['pcma-investigador', 'pf-agente', 'pmma-soldado', 'policia-penal', 'gmi-imperatriz'],
    artigos: [
      {
        id: 'cpp-art10-17-ip',
        numero: 'Arts. 10 e 17',
        epigrafe: 'Prazos e Indisponibilidade do Inquérito Policial',
        texto:
          'Art. 10. O inquérito deverá terminar no prazo de 10 dias, se o indiciado tiver sido preso em flagrante, ou estiver preso preventivamente, contado o prazo, nesta hipótese, a partir do dia em que se executar a ordem de prisão, ou no prazo de 30 dias, quando estiver solto, mediante fiança ou sem ela. Art. 17. A autoridade policial não poderá mandar arquivar autos de inquérito.',
        grifos: [
          {
            trecho: '10 dias, se o indiciado tiver sido preso',
            tipo: 'PRAZO',
            nota: 'Regra geral CPP: 10 dias preso / 30 dias solto. Na Justiça Federal (Lei 5.010/66): 15+15 preso. Na Lei de Drogas: 30+30 preso / 90+90 solto.',
          },
          {
            trecho: 'não poderá mandar arquivar autos de inquérito',
            tipo: 'PEGADINHA',
            nota: 'Princípio da Indisponibilidade do IP: Delegado NUNCA arquiva inquérito policial, mesmo verificando atipicidade manifesta.',
          },
        ],
        lacunas: ['10 dias', '30 dias', 'não poderá mandar arquivar'],
        disciplinaId: 'direito-processual-penal',
        topicoRelacionado: 'Inquérito Policial',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'cpp-art158a-cadeia',
        numero: 'Arts. 158-A e 158-B',
        epigrafe: 'Cadeia de Custódia — Conceito e Etapas',
        texto:
          'Considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio a partir de seu reconhecimento até o descarte. § 1º O início da cadeia de custódia dá-se com a preservação do local de crime ou com procedimentos policiais ou periciais nos quais seja detectada a existência de vestígio.',
        grifos: [
          {
            trecho: 'preservação do local de crime',
            tipo: 'PEGADINHA',
            nota: 'O início da cadeia de custódia NÃO ocorre apenas na perícia: começa já na preservação do local ou na detecção do vestígio (art. 158-A, § 1º).',
          },
          {
            trecho: 'reconhecimento até o descarte',
            tipo: 'EXCECAO',
            nota: 'Memorize as 10 etapas (art. 158-B): Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento, Transporte, Recebimento, Processamento, Armazenamento e Descarte.',
          },
        ],
        lacunas: ['história cronológica do vestígio', 'reconhecimento até o descarte', 'preservação do local de crime'],
        disciplinaId: 'direito-processual-penal',
        topicoRelacionado: 'Cadeia de Custódia e Provas',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 13.964/2019',
      },
      {
        id: 'cpp-art244-busca',
        numero: 'Art. 244',
        epigrafe: 'Busca Pessoal Independente de Mandado',
        texto:
          'A busca pessoal independerá de mandado, no caso de prisão ou quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou quando a medida for determinada no curso de busca domiciliar.',
        grifos: [
          {
            trecho: 'fundada suspeita',
            tipo: 'SUMULA',
            nota: 'STJ e STF: fundada suspeita exige elementos objetivos e concretos (ex.: volume na cintura, descarte de droga), não bastando nervosismo genérico ou denúncia anônima isolada.',
          },
        ],
        lacunas: ['independerá de mandado', 'fundada suspeita', 'corpo de delito', 'busca domiciliar'],
        disciplinaId: 'direito-processual-penal',
        topicoRelacionado: 'Busca Pessoal e Provas',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'cpp-art306-310-flagrante',
        numero: 'Arts. 306 e 310',
        epigrafe: 'Formalização do Flagrante e Audiência de Custódia',
        texto:
          'Art. 306, § 1º Em até 24 (vinte e quatro) horas após a realização da prisão, será encaminhado ao juiz competente o auto de prisão em flagrante e, caso o autuado não informe o nome de seu advogado, cópia integral para a Defensoria Pública. § 2º No mesmo prazo, será entregue ao preso, mediante recibo, a nota de culpa, assinada pela autoridade, com o motivo da prisão, o nome do condutor e os das testemunhas. Art. 310. Após receber o auto de prisão em flagrante, no prazo máximo de até 24 (vinte e quatro) horas após a realização da prisão, o juiz deverá promover, por meio de videoconferência em tempo real, audiência de custódia com a presença do acusado, seu advogado constituído ou membro da Defensoria Pública e o membro do Ministério Público, e, nessa audiência, o juiz deverá, fundamentadamente: I - relaxar a prisão ilegal; ou II - converter a prisão em flagrante em preventiva, quando presentes os requisitos constantes do art. 312 deste Código, e se revelarem inadequadas ou insuficientes as medidas cautelares diversas da prisão; ou III - conceder liberdade provisória, com ou sem fiança.',
        grifos: [
          {
            trecho: 'Em até 24 (vinte e quatro) horas',
            tipo: 'PRAZO',
            nota: 'Triplo prazo de 24h: (1) envio do APF ao juiz/DPE; (2) entrega da nota de culpa ao preso; (3) realização da audiência de custódia.',
          },
          {
            trecho: 'por meio de videoconferência em tempo real',
            tipo: 'PEGADINHA',
            nota: 'Mudança da Lei nº 15.358/2026: a videoconferência virou a regra, e a audiência presencial fica para situações excepcionais (§ 13). O preso tem direito a entrevista prévia e reservada com o defensor (§ 9º).',
          },
          {
            trecho: 'nota de culpa',
            tipo: 'PEGADINHA',
            nota: 'Deve conter: motivo da prisão, nome do condutor e nome das testemunhas, assinada pela autoridade policial.',
          },
        ],
        lacunas: ['24 (vinte e quatro) horas', 'Defensoria Pública', 'nota de culpa', 'videoconferência em tempo real', 'audiência de custódia'],
        disciplinaId: 'direito-processual-penal',
        topicoRelacionado: 'Prisão em Flagrante e Custódia',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Leis nº 13.964/2019, 15.272/2025 e 15.358/2026',
      },
    ],
  },
  {
    id: 'ctb-lei-9503',
    sigla: 'CTB',
    titulo: 'Código de Trânsito Brasileiro — Competências, Infrações, Medidas e Crimes',
    numeroNorma: 'Lei nº 9.503/1997',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Atualizado pelas Leis nº 14.071/20, 14.229/21 e 14.599/23',
    resumoEstrategico:
      'Lei de ouro para SETRAN Imperatriz, Agentes de Trânsito Estaduais/Municipais e PRF. Cobre 70% das questões específicas: divisão de competências (art. 24), alcoolemia (165/165-A/306), pontuação 20/30/40 (art. 261), advertência obrigatória (art. 267) e medidas administrativas (arts. 269–271).',
    concursosAlvo: ['transito-imperatriz', 'transito-nacional', 'gmi-imperatriz'],
    artigos: [
      {
        id: 'ctb-art165-165a',
        numero: 'Arts. 165 e 165-A',
        epigrafe: 'Dirigir sob Influência de Álcool e Recusa ao Etilômetro',
        texto:
          'Art. 165. Dirigir sob a influência de álcool ou de qualquer outra substância psicoativa que determine dependência: Infração - gravíssima; Penalidade - multa (dez vezes) e suspensão do direito de dirigir por 12 (doze) meses. Medida administrativa - recolhimento do documento de habilitação e retenção do veículo. Art. 165-A. Recusar-se a ser submetido a teste, exame clínico, perícia ou outro procedimento que permita certificar influência de álcool ou outra substância psicoativa: Infração - gravíssima; Penalidade - multa (dez vezes) e suspensão do direito de dirigir por 12 (doze) meses.',
        grifos: [
          {
            trecho: 'multa (dez vezes) e suspensão do direito de dirigir por 12 (doze) meses',
            tipo: 'PRAZO',
            nota: 'Em caso de reincidência no período de até 12 meses, aplica-se a multa em DOBRO (20x)!',
          },
          {
            trecho: 'Recusar-se a ser submetido a teste',
            tipo: 'SUMULA',
            nota: 'STF ADI 4.103: o art. 165-A é plenamente constitucional e não viola o direito à não autoincriminação.',
          },
          {
            trecho: 'recolhimento do documento de habilitação e retenção do veículo',
            tipo: 'PEGADINHA',
            nota: 'O veículo é RETIDO até chegar condutor habilitado; sem ele, vai ao depósito. O texto do CTB ainda fala em recolher a habilitação, mas a Resolução CONTRAN nº 1.031/2026 (art. 12) diz que o agente não promove esse recolhimento.',
          },
        ],
        lacunas: ['gravíssima', 'dez vezes', '12 (doze) meses', 'recolhimento do documento', 'retenção do veículo'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Infrações de Alcoolemia e Recusa',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'ctb-art261-pontuacao',
        numero: 'Art. 261, I (Lei 14.071/2020)',
        epigrafe: 'Suspensão do Direito de Dirigir por Pontuação Escalonada',
        texto:
          'A penalidade de suspensão do direito de dirigir será imposta sempre que o infrator atingir, no período de 12 (doze) meses, a seguinte contagem de pontos: a) 20 (vinte) pontos, caso constem 2 (duas) ou mais infrações gravíssimas na pontuação; b) 30 (trinta) pontos, caso conste 1 (uma) infração gravíssima na pontuação; c) 40 (quarenta) pontos, caso não conste nenhuma infração gravíssima na pontuação. § 5º No caso do condutor que exerce atividade remunerada ao veículo (EAR), a penalidade de suspensão será imposta quando atingir 40 (quarenta) pontos, independentemente da natureza das infrações cometidas.',
        grifos: [
          {
            trecho: '20 (vinte) pontos, caso constem 2 (duas) ou mais infrações gravíssimas',
            tipo: 'PRAZO',
            nota: 'Regra escalonada da Lei 14.071/20: 20 pts (2+ gravíssimas), 30 pts (1 gravíssima), 40 pts (0 gravíssima).',
          },
          {
            trecho: 'atividade remunerada ao veículo (EAR), a penalidade de suspensão será imposta quando atingir 40 (quarenta) pontos',
            tipo: 'EXCECAO',
            nota: 'Motorista EAR tem limite fixo de 40 pontos independente de quantas gravíssimas cometeu e pode fazer curso preventivo ao atingir 30 pontos!',
          },
        ],
        lacunas: ['12 (doze) meses', '20 (vinte) pontos', '30 (trinta) pontos', '40 (quarenta) pontos', 'atividade remunerada'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Penalidades e Pontuação CNH',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.071/2020',
      },
      {
        id: 'ctb-art267-advertencia',
        numero: 'Art. 267 (Lei 14.071/2020)',
        epigrafe: 'Obrigatoriedade da Advertência por Escrito',
        texto:
          'Deverá ser imposta a penalidade de advertência por escrito à infração de natureza leve ou média, passível de ser punida com multa, caso o infrator não tenha cometido nenhuma outra infração nos últimos 12 (doze) meses.',
        grifos: [
          {
            trecho: 'Deverá ser imposta',
            tipo: 'PEGADINHA',
            nota: 'Antes era "poderá" (discricionário). Após a Lei 14.071/2020 passou a ser DEVERÁ (ato vinculado/obrigatório)!',
          },
          {
            trecho: 'natureza leve ou média',
            tipo: 'EXCECAO',
            nota: 'NUNCA se aplica a infrações graves ou gravíssimas, e exige ficha limpa de qualquer infração nos últimos 12 meses (não apenas a mesma infração).',
          },
        ],
        lacunas: ['Deverá ser imposta', 'leve ou média', 'nenhuma outra infração', '12 (doze) meses'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Penalidades no CTB',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.071/2020',
      },
      {
        id: 'ctb-art270-271-medidas',
        numero: 'Arts. 270 e 271, §§ 9º a 9º-B',
        epigrafe: 'Retenção vs. Remoção de Veículos e Regra do Guincho',
        texto:
          'Art. 270, § 1º Quando a irregularidade puder ser sanada no local da infração, o veículo será liberado tão logo seja regularizada a situação. § 2º Não sendo possível sanar a falha no local da infração, o veículo, desde que ofereça condições de segurança para circulação, deverá ser liberado e entregue a condutor regularmente habilitado, mediante recolhimento do Certificado de Licenciamento Anual, contra apresentação de recibo, assinalando-se ao condutor prazo razoável, não superior a 30 (trinta) dias, para regularizar a situação. Art. 271, § 9º Não caberá remoção nos casos em que a irregularidade for sanada no local da infração. § 9º-A Quando não for possível sanar a irregularidade no local da infração, o veículo, desde que ofereça condições de segurança para circulação, será liberado e entregue a condutor regularmente habilitado, mediante recolhimento do Certificado de Licenciamento Anual, contra a apresentação de recibo, e prazo razoável, não superior a 15 (quinze) dias, será assinalado ao condutor para regularizar a situação. § 9º-B O disposto no § 9º-A deste artigo não se aplica às infrações previstas no inciso V do caput do art. 230 e no inciso VIII do caput do art. 231 deste Código.',
        grifos: [
          {
            trecho: 'não superior a 30 (trinta) dias',
            tipo: 'PRAZO',
            nota: 'Prazo máximo na RETENÇÃO (art. 270, § 2º, redação da Lei 14.071/2020). Não confunda com os 15 dias da REMOÇÃO (art. 271, § 9º-A, da Lei 14.229/2021).',
          },
          {
            trecho: 'Não caberá remoção nos casos em que a irregularidade for sanada no local da infração',
            tipo: 'EXCECAO',
            nota: 'É o § 9º que resolve o caso do carro mal estacionado: o condutor chega e o retira, a irregularidade está sanada e não há remoção. O auto de infração continua valendo.',
          },
        ],
        lacunas: ['sanada no local', 'condições de segurança', '30 (trinta) dias', '15 (quinze) dias'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Medidas Administrativas (Arts. 269–271)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.229/2021',
      },
      {
        id: 'ctb-art281-306',
        numero: 'Arts. 281, Parágrafo Único, II e 306',
        epigrafe: 'Prazo de 30 Dias da Notificação e Crime de Embriaguez ao Volante',
        texto:
          'Art. 281, Parágrafo único. O auto de infração será arquivado e seu registro julgado insubsistente: II - se, no prazo máximo de trinta dias, não for expedida a notificação da autuação. Art. 306. Conduzir veículo automotor com capacidade psicomotora alterada em razão da influência de álcool ou de outra substância psicoativa que determine dependência: Pena - detenção, de seis meses a três anos, multa e suspensão ou proibição de se obter a permissão ou a habilitação. § 1º As condutas previstas no caput serão constatadas por concentração igual ou superior a 6 decigramas de álcool por litro de sangue ou igual ou superior a 0,3 miligrama de álcool por litro de ar alveolar, ou por sinais que indiquem alteração da capacidade psicomotora.',
        grifos: [
          {
            trecho: 'prazo máximo de trinta dias, não for expedida a notificação da autuação',
            tipo: 'PRAZO',
            nota: 'Súmula 312 STJ e Art. 281 CTB: expedição (não recebimento!) em até 30 dias, sob pena de decadência/arquivamento do AIT.',
          },
          {
            trecho: '6 decigramas de álcool por litro de sangue ou igual ou superior a 0,3 miligrama',
            tipo: 'PEGADINHA',
            nota: 'Atenção à unidade: 6 dg/L de SANGUE ou 0,3 mg/L de AR ALVEOLAR (com tolerância metrológica do etilômetro, crime a partir de 0,34 mg/L na medição bruta).',
          },
        ],
        lacunas: ['trinta dias', 'notificação da autuação', 'seis meses a três anos', '6 decigramas', '0,3 miligrama'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Processo Administrativo e Crimes de Trânsito',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
  {
    id: 'resolucoes-contran',
    sigla: 'CONTRAN',
    titulo: 'Resoluções CONTRAN Essenciais (918/22, 985/22 MBFT e 996/23)',
    numeroNorma: 'Resoluções CONTRAN nº 918/22, 985/22 e 996/23',
    esfera: 'NORMATIVO',
    ultimaAtualizacao: 'Vigentes 2023–2026',
    resumoEstrategico:
      'As três resoluções mais cobradas em provas de Agentes de Trânsito e PRF: processo administrativo e dupla notificação (Res. 918/22), Manual Brasileiro de Fiscalização de Trânsito — infrações concorrentes x concomitantes (Res. 985/22) e classificação de ciclomotores, bicicletas elétricas e autopropelidos (Res. 996/23).',
    concursosAlvo: ['transito-imperatriz', 'transito-nacional'],
    artigos: [
      {
        id: 'contran-res996-classificacao',
        numero: 'Res. 996/2023 — Arts. 2º e 3º',
        epigrafe: 'Bicicleta Elétrica, Autopropelido e Ciclomotor',
        texto:
          'Bicicleta elétrica é o veículo de propulsão humana dotado de motor elétrico auxiliar com potência nominal máxima de até 1.000 W, sistema que garanta funcionamento apenas quando o condutor pedalar (pedal assistido), sem acelerador manual, e velocidade máxima assistida de até 32 km/h. Equipamento de mobilidade individual autopropelido possui potência máxima de até 1.000 W, velocidade máxima de fabricação de até 32 km/h, largura de até 70 cm e distância entre eixos de até 130 cm; pode ter acelerador. Ciclomotor é o veículo de 2 ou 3 rodas com motor de combustão até 50 cm³ ou motor elétrico de até 4 kW (4.000 W) cuja velocidade máxima de fabricação não exceda 50 km/h, exigindo registro, licenciamento, emplacamento, uso de capacete e ACC ou CNH categoria A.',
        grifos: [
          {
            trecho: 'até 1.000 W',
            tipo: 'PRAZO',
            nota: 'Bicicleta elétrica e autopropelido: limite máximo de 1.000W e 32 km/h (dispensam emplacamento e CNH).',
          },
          {
            trecho: 'apenas quando o condutor pedalar (pedal assistido), sem acelerador manual',
            tipo: 'PEGADINHA',
            nota: 'Com acelerador, deixa de ser bicicleta elétrica. Até 1.000 W, 32 km/h, 70 cm de largura e 130 cm entre eixos, é autopropelido. Acima disso, é ciclomotor ou motocicleta.',
          },
          {
            trecho: 'até 4 kW (4.000 W) cuja velocidade máxima de fabricação não exceda 50 km/h',
            tipo: 'EXCECAO',
            nota: 'Ciclomotor exige obrigatoriamente placa, capacete e ACC ou CNH categoria A.',
          },
        ],
        lacunas: ['1.000 W', 'pedal assistido', '32 km/h', '4 kW', '50 km/h', 'ACC ou CNH categoria A'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Resolução CONTRAN 996/2023',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Res. CONTRAN nº 996/2023',
      },
      {
        id: 'contran-res985-mbft',
        numero: 'Res. 985/2022 (MBFT)',
        epigrafe: 'Infrações Concorrentes vs. Infrações Concomitantes',
        texto:
          'Infrações concorrentes são aquelas em que o cometimento de uma tem como consequência obrigatória o cometimento de outra, devendo o agente lavrar APENAS UM Auto de Infração de Trânsito (ex.: dirigir sem possuir CNH — art. 162, I — absorve o não porte da CNH — art. 232). Infrações concomitantes são aquelas em que o cometimento de uma não implica necessariamente o cometimento da outra, devendo o agente lavrar UM AIT PARA CADA infração constatada (ex.: dirigir sem CNH e sem cinto de segurança).',
        grifos: [
          {
            trecho: 'APENAS UM Auto de Infração de Trânsito',
            tipo: 'PEGADINHA',
            nota: 'Concorrentes = consequência lógica/obrigatória = 1 único AIT! Quem não tem CNH obviamente não pode portá-la.',
          },
          {
            trecho: 'UM AIT PARA CADA infração constatada',
            tipo: 'EXCECAO',
            nota: 'Concomitantes = condutas autônomas praticadas ao mesmo tempo = lavram-se tantos AITs quantas forem as infrações.',
          },
        ],
        lacunas: ['consequência obrigatória', 'APENAS UM Auto de Infração', 'UM AIT PARA CADA'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Manual Brasileiro de Fiscalização (MBFT)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Res. CONTRAN nº 985/2022',
      },
    ],
  },
  {
    id: 'lep-lei-7210',
    sigla: 'LEP',
    titulo: 'Lei de Execução Penal — Falta Grave, RDD, Progressão e Remição',
    numeroNorma: 'Lei nº 7.210/1984',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Atualizada até a Lei nº 15.410/2026 (progressão das Leis 15.358 e 15.402/2026)',
    resumoEstrategico:
      'Matéria central da Polícia Penal (SEAP-MA / SENAPPEN) e frequente em PCMA/PF. Memorize os prazos do RDD (até 2 anos), isolamento preventivo (até 10 dias), percentuais do art. 112 (de 1/6 a 85%, redação de 2026), remição 3:1 trabalho / 12h estudo e as mudanças da Lei 14.843/2024.',
    concursosAlvo: ['policia-penal', 'pp-ma', 'ma-monitor-ressocializacao', 'pcma-investigador', 'pf-agente'],
    artigos: [
      {
        id: 'lep-art50-52-rdd',
        numero: 'Arts. 50, 52 e 60',
        epigrafe: 'Falta Grave, Regime Disciplinar Diferenciado (RDD) e Isolamento Preventivo',
        texto:
          'Art. 50. Comete falta grave o condenado à pena privativa de liberdade que: VII - tiver em sua posse, utilizar ou fornecer aparelho telefônico, de rádio ou similar, que permita a comunicação com outros presos ou com o ambiente externo. Art. 52. O Regime Disciplinar Diferenciado (RDD) terá duração máxima de até 2 (dois) anos, sem prejuízo de repetição da sanção por nova falta grave de mesma espécie, recolhimento em cela individual, visitas quinzenais de 2 (duas) pessoas por vez com duração de 2 (duas) horas e banho de sol de 2 (duas) horas diárias. Art. 60. A autoridade administrativa poderá decretar o isolamento preventivo do faltoso pelo prazo de até 10 (dez) dias, sendo a inclusão no RDD de competência exclusiva do juiz competente.',
        grifos: [
          {
            trecho: 'até 2 (dois) anos',
            tipo: 'PRAZO',
            nota: 'Pacote Anticrime elevou o RDD de 360 dias para até 2 anos (regra mnemônica dos 2: 2 anos, 2 pessoas, 2 horas de visita, 2 horas de banho de sol).',
          },
          {
            trecho: 'isolamento preventivo do faltoso pelo prazo de até 10 (dez) dias',
            tipo: 'EXCECAO',
            nota: 'O Diretor do presídio PODE aplicar isolamento preventivo (até 10 dias), mas NUNCA pode decretar RDD (reserva judicial absoluta).',
          },
          {
            trecho: 'falta grave',
            tipo: 'SUMULA',
            nota: 'Súmula 533 STJ: reconhecimento de falta grave exige obrigatoriamente PAD instaurado pelo diretor com defesa técnica!',
          },
        ],
        lacunas: ['aparelho telefônico', '2 (dois) anos', 'quinzenais', '10 (dez) dias', 'competência exclusiva do juiz'],
        disciplinaId: 'execucao-penal',
        topicoRelacionado: 'Disciplina, Falta Grave e RDD',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 13.964/2019',
      },
      {
        id: 'lep-art112-122-lei14843',
        numero: 'Arts. 112 e 122 (redação de 2026)',
        epigrafe: 'Progressão de Regime, Exame Criminológico e Saída Temporária',
        texto:
          'Art. 112. A pena privativa de liberdade será executada de forma progressiva com a transferência para regime menos rigoroso, a ser determinada pelo juiz, quando o preso tiver cumprido ao menos 1/6 (um sexto) da pena no regime anterior e seu mérito indicar a progressão, observadas as seguintes exceções: 25% (primário, com violência ou grave ameaça); 30% (reincidente, com violência ou grave ameaça); 20% (reincidente em crime diverso); 70% (primário em crime hediondo ou equiparado); 75% (hediondo com resultado morte, comando de organização criminosa ultraviolenta, milícia privada ou feminicídio, se primário); 80% (reincidente em hediondo); 85% (reincidente em hediondo com resultado morte, vedado o livramento condicional). § 1º Em todos os casos, o apenado somente terá direito à progressão de regime se ostentar boa conduta carcerária, comprovada pelo diretor do estabelecimento, e pelos resultados do exame criminológico. Art. 122, § 2º Não terá direito à saída temporária o condenado que cumpre pena por praticar crime hediondo ou com violência ou grave ameaça contra pessoa.',
        grifos: [
          {
            trecho: '70% (primário em crime hediondo ou equiparado)',
            tipo: 'PEGADINHA',
            nota: 'Lei 15.358/2026: os antigos 40, 50, 55, 60 e 70% dos hediondos viraram 70, 75, 80 e 85%. Por ser mais grave, a regra nova só vale para fatos a partir de 25/3/2026.',
          },
          {
            trecho: '1/6 (um sexto)',
            tipo: 'PEGADINHA',
            nota: 'Lei 15.402/2026: a regra geral deixou de ser 16% e voltou a ser 1/6 da pena.',
          },
          {
            trecho: 'resultados do exame criminológico',
            tipo: 'PEGADINHA',
            nota: 'A Lei nº 14.843/2024 passou a exigir exame criminológico para progressão de regime! Pegadinha quente em 2025/2026.',
          },
          {
            trecho: 'Não terá direito à saída temporária o condenado que cumpre pena por praticar crime hediondo ou com violência ou grave ameaça',
            tipo: 'EXCECAO',
            nota: 'A Lei 14.843/2024 restringiu drasticamente a "saidinha" (mantendo basicamente para frequência a curso supletivo/profissionalizante ou ensino médio/superior no semiaberto).',
          },
        ],
        lacunas: ['exame criminológico', '1/6 (um sexto)', '70%', '75%', '80%', '85%', 'crime hediondo ou com violência ou grave ameaça'],
        disciplinaId: 'execucao-penal',
        topicoRelacionado: 'Progressão e Saída Temporária (Lei 14.843/24)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Leis nº 15.358/2026 e nº 15.402/2026',
      },
      {
        id: 'lep-art126-127-remicao',
        numero: 'Arts. 126 e 127',
        epigrafe: 'Remição pelo Trabalho/Estudo e Limite de Perda por Falta Grave',
        texto:
          'Art. 126, § 1º A contagem de tempo será feita à razão de: I - 1 (um) dia de pena a cada 12 (doze) horas de frequência escolar divididas, no mínimo, em 3 (três) dias; II - 1 (um) dia de pena a cada 3 (três) dias de trabalho. § 5º O tempo a remir em função das horas de estudo será acrescido de 1/3 (um terço) no caso de conclusão do ensino fundamental, médio ou superior durante o cumprimento da pena. Art. 127. Em caso de falta grave, o juiz poderá revogar até 1/3 (um terço) do tempo remido, recomeçando a contagem a partir da data da infração disciplinar.',
        grifos: [
          {
            trecho: '12 (doze) horas de frequência escolar divididas, no mínimo, em 3 (três) dias',
            tipo: 'PRAZO',
            nota: 'Estudo = 12h em pelo menos 3 dias -> 1 dia remido (acréscimo de +1/3 se concluir nível escolar). Trabalho = 3 dias -> 1 dia remido.',
          },
          {
            trecho: 'revogar até 1/3 (um terço) do tempo remido',
            tipo: 'PEGADINHA',
            nota: 'Nunca se perde 100% dos dias remidos! O teto máximo de revogação pelo JUIZ (não pelo diretor) é de até 1/3.',
          },
        ],
        lacunas: ['12 (doze) horas', '3 (três) dias de trabalho', 'acrescido de 1/3', 'revogar até 1/3'],
        disciplinaId: 'execucao-penal',
        topicoRelacionado: 'Remição da Pena',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
  {
    id: 'estatuto-guardas-13022',
    sigla: 'Lei 13.022/14',
    titulo: 'Estatuto Geral das Guardas Municipais + Precedentes STF',
    numeroNorma: 'Lei nº 13.022/2014',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Jurisprudência STF: ADPF 995, ADC 38 e Tema 656',
    resumoEstrategico:
      'Legislação obrigatória da Guarda Municipal de Imperatriz (GMI). Foque nos 5 princípios mínimos (art. 3º), competências específicas (art. 5º), limites de efetivo (art. 7º), requisitos de investidura (art. 10), controle interno/externo (art. 13) e porte de arma sem critério populacional.',
    concursosAlvo: ['gmi-imperatriz'],
    artigos: [
      {
        id: 'gm-art3-5-competencias',
        numero: 'Arts. 3º e 5º',
        epigrafe: 'Princípios Mínimos e Competências Específicas das Guardas Municipais',
        texto:
          'Art. 3º São princípios mínimos de atuação das guardas municipais: I - proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas; II - preservação da vida, redução do sofrimento e diminuição das perdas; III - patrulhamento preventivo; IV - compromisso com a evolução social da comunidade; e V - uso progressivo da força. Art. 5º, VI - exercer as competências de trânsito que lhes forem conferidas, nas vias e logradouros municipais, nos termos do CTB, ou de forma concorrente, mediante convênio celebrado com órgão de trânsito estadual ou municipal; XIV - encaminhar ao delegado de polícia, diante de flagrante delito, o autor da infração, preservando o local do crime, quando possível e sempre que necessário.',
        grifos: [
          {
            trecho: 'patrulhamento preventivo',
            tipo: 'PEGADINHA',
            nota: 'Bancas FSADU trocam por "policiamento investigativo/repressivo judiciário". A GM atua preventivamente e encaminha flagrantes ao Delegado.',
          },
          {
            trecho: 'uso progressivo da força',
            tipo: 'EXCECAO',
            nota: 'Um dos 5 princípios mínimos expressos no art. 3º da Lei 13.022/14.',
          },
        ],
        lacunas: ['patrulhamento preventivo', 'uso progressivo da força', 'competências de trânsito', 'delegado de polícia'],
        disciplinaId: 'legislacao-guarda',
        topicoRelacionado: 'Estatuto Geral das Guardas Municipais',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'gm-art7-10-16-efetivo-porte',
        numero: 'Arts. 7º, 10 e 16 (ADC 38 STF)',
        epigrafe: 'Limites de Efetivo, Investidura e Porte de Arma',
        texto:
          'Art. 7º As guardas municipais não poderão ter efetivo superior a: I - 0,4% da população, em Municípios com até 50.000 habitantes; II - 0,3% da população, em Municípios com mais de 50.000 e menos de 500.000 habitantes; III - 0,2% da população, em Municípios com mais de 500.000 habitantes. Art. 10. Requisitos básicos para investidura: nacionalidade brasileira, gozo dos direitos políticos, quitação com obrigações militares e eleitorais, nível médio completo de escolaridade, idade mínima de 18 anos, aptidão física, mental e psicológica, e idoneidade moral. Art. 16. Aos guardas municipais é autorizado o porte de arma de fogo, conforme previsto em lei (STF ADC 38 / ADIs 5.538 e 5.948: assegurado a todos os municípios, sem limite populacional).',
        grifos: [
          {
            trecho: '0,4% da população, em Municípios com até 50.000 habitantes; II - 0,3%',
            tipo: 'PRAZO',
            nota: 'Imperatriz/MA (~273 mil hab.) enquadra-se na faixa II: limite de 0,3% da população!',
          },
          {
            trecho: 'nível médio completo de escolaridade, idade mínima de 18 anos',
            tipo: 'PEGADINHA',
            nota: 'A lei federal exige NÍVEL MÉDIO e 18 ANOS (bancas costumam trocar por 21 anos ou nível superior obrigatório).',
          },
          {
            trecho: 'sem limite populacional',
            tipo: 'SUMULA',
            nota: 'STF derrubou a regra antiga do Estatuto do Desarmamento que restringia porte de arma por faixa populacional.',
          },
        ],
        lacunas: ['0,4%', '0,3%', '0,2%', 'nível médio completo', '18 anos', 'sem limite populacional'],
        disciplinaId: 'legislacao-guarda',
        topicoRelacionado: 'Efetivo, Investidura e Porte de Arma GM',
        incidencia: 'ALTISSIMA',
        atualizacao: 'ADC 38 / ADPF 995 STF',
      },
    ],
  },
  {
    id: 'abuso-autoridade-13869',
    sigla: 'Lei 13.869/19',
    titulo: 'Lei de Abuso de Autoridade — Dolo Específico e Principais Crimes',
    numeroNorma: 'Lei nº 13.869/2019',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Vigente 2025',
    resumoEstrategico:
      'Cobrada em quase todas as carreiras policiais. O ponto nº 1 de prova é o elemento subjetivo específico do art. 1º, § 1º (não existe abuso culposo nem crime de hermenêutica), seguido pelos crimes de horário de busca domiciliar (21h–5h), algemas indevidas e omissão na comunicação de prisão.',
    concursosAlvo: [
      'pcma-investigador',
      'pf-agente',
      'pmma-soldado',
      'policia-penal',
      'gmi-imperatriz',
      'transito-imperatriz',
      'transito-nacional',
    ],
    artigos: [
      {
        id: 'abuso-art1-dolo',
        numero: 'Art. 1º, §§ 1º e 2º',
        epigrafe: 'Elemento Subjetivo Específico e Vedação ao Crime de Hermenêutica',
        texto:
          '§ 1º As condutas descritas nesta Lei constituem crime de abuso de autoridade quando praticadas pelo agente com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal. § 2º A divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.',
        grifos: [
          {
            trecho: 'finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal',
            tipo: 'PEGADINHA',
            nota: 'DOLO ESPECÍFICO obrigatório! Não existe crime de abuso de autoridade na modalidade culposa.',
          },
          {
            trecho: 'divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso',
            tipo: 'EXCECAO',
            nota: 'Proíbe o chamado "crime de hermenêutica".',
          },
        ],
        lacunas: ['finalidade específica', 'mero capricho ou satisfação pessoal', 'divergência na interpretação de lei'],
        disciplinaId: 'legislacao-especial',
        topicoRelacionado: 'Lei de Abuso de Autoridade',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'abuso-art22-busca-noturna',
        numero: 'Arts. 12, 13 e 22, § 1º, III',
        epigrafe: 'Comunicação de Prisão, Exposição do Preso e Busca Domiciliar Noturna',
        texto:
          'Art. 12. Deixar injustificadamente de comunicar prisão em flagrante à autoridade judiciária no prazo legal. Art. 13. Constranger o preso ou o detento, mediante violência, grave ameaça ou redução de sua capacidade de resistência, a exibir-se ou ter seu corpo ou parte dele exibido à curiosidade pública. Art. 22, § 1º, III - Incorre na mesma pena (detenção, de 1 a 4 anos, e multa) quem cumpre mandado de busca e apreensão domiciliar após as 21h (vinte e uma horas) ou antes das 5h (cinco horas).',
        grifos: [
          {
            trecho: 'após as 21h (vinte e uma horas) ou antes das 5h (cinco horas)',
            tipo: 'PRAZO',
            nota: 'Critério cronológico objetivo da Lei de Abuso de Autoridade para cumprimento de mandado domiciliar: proibido entre 21h e 5h!',
          },
          {
            trecho: 'exibir-se ou ter seu corpo ou parte dele exibido à curiosidade pública',
            tipo: 'PEGADINHA',
            nota: 'Inclui constranger o preso a posar para imprensa/fotos ou produzir prova contra si mesmo.',
          },
        ],
        lacunas: ['comunicar prisão em flagrante', 'curiosidade pública', 'após as 21h', 'antes das 5h'],
        disciplinaId: 'legislacao-especial',
        topicoRelacionado: 'Crimes em Espécie — Lei 13.869/19',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
  {
    id: 'drogas-lavagem',
    sigla: 'Drogas & Lavagem',
    titulo: 'Lei de Drogas (11.343/06) & Lavagem de Capitais (9.613/98)',
    numeroNorma: 'Leis nº 11.343/2006 e nº 9.613/1998',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Atualizado Lei 14.478/22 (Ativos Virtuais) e RE 635.659 STF',
    resumoEstrategico:
      'Tema obrigatório em Polícia Federal, PCMA, PMMA e Polícia Penal. Domine o tráfico privilegiado (art. 33 § 4º — não hediondo), os prazos do IP de drogas (30+30 preso / 90+90 solto), a descriminalização administrativa do porte de maconha até 40g (STF 2024) e a lavagem de 3ª geração com criptoativos.',
    concursosAlvo: ['pf-agente', 'pcma-investigador', 'pmma-soldado', 'policia-penal'],
    artigos: [
      {
        id: 'drogas-art33-51',
        numero: 'Arts. 33, § 4º e 51 (Lei 11.343/06)',
        epigrafe: 'Tráfico Privilegiado e Prazos do Inquérito de Drogas',
        texto:
          'Art. 33, § 4º Nos delitos definidos no caput e no § 1º deste artigo, as penas poderão ser reduzidas de um sexto a dois terços, desde que o agente seja primário, de bons antecedentes, não se dedique às atividades criminosas nem integre organização criminosa. Art. 51. O inquérito policial será concluído no prazo de 30 (trinta) dias, se o indiciado estiver preso, e de 90 (noventa) dias, quando solto. Parágrafo único. Os prazos a que se refere este artigo podem ser duplicados pelo juiz, ouvido o Ministério Público, mediante pedido justificado da autoridade de polícia judiciária.',
        grifos: [
          {
            trecho: 'reduzidas de um sexto a dois terços',
            tipo: 'SUMULA',
            nota: 'STF e art. 112 §5º LEP: o tráfico privilegiado NÃO tem natureza hedionda!',
          },
          {
            trecho: '30 (trinta) dias, se o indiciado estiver preso, e de 90 (noventa) dias, quando solto',
            tipo: 'PRAZO',
            nota: 'Podem ser DUPLICADOS pelo juiz (30+30 preso / 90+90 solto), ouvido o MP.',
          },
        ],
        lacunas: ['um sexto a dois terços', 'primário', '30 (trinta) dias', '90 (noventa) dias', 'duplicados pelo juiz'],
        disciplinaId: 'legislacao-especial',
        topicoRelacionado: 'Lei de Drogas',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'lavagem-art1-cripto',
        numero: 'Art. 1º, caput e § 4º (Lei 9.613/98)',
        epigrafe: 'Lavagem de Capitais de 3ª Geração e Ativos Virtuais',
        texto:
          'Ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes, direta ou indiretamente, de infração penal. Pena: reclusão, de 3 a 10 anos, e multa. § 4º A pena será aumentada de 1/3 (um terço) a 2/3 (dois terços) se os crimes definidos nesta Lei forem cometidos de forma reiterada, por intermédio de organização criminosa ou por meio da utilização de ativo virtual.',
        grifos: [
          {
            trecho: 'infração penal',
            tipo: 'PEGADINHA',
            nota: '3ª Geração (Lei 12.683/12): QUALQUER crime ou contravenção penal (ex.: jogo do bicho) serve como infração antecedente.',
          },
          {
            trecho: 'utilização de ativo virtual',
            tipo: 'EXCECAO',
            nota: 'Incluído pela Lei nº 14.478/2022: usar criptomoedas/ativos virtuais aumenta a pena de 1/3 a 2/3! Tema predileto da Polícia Federal.',
          },
        ],
        lacunas: ['infração penal', '3 a 10 anos', '1/3 (um terço) a 2/3 (dois terços)', 'ativo virtual'],
        disciplinaId: 'legislacao-especial',
        topicoRelacionado: 'Lavagem de Capitais',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 14.478/2022',
      },
    ],
  },
  {
    id: 'cpm-cppm',
    sigla: 'CPM / CPPM',
    titulo: 'Código Penal Militar & Código de Processo Penal Militar',
    numeroNorma: 'Decretos-Lei nº 1.001/69 e nº 1.002/69',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Atualizado pela Lei nº 13.491/2017',
    resumoEstrategico:
      'Diferencial decisivo para PMMA. Memorize a ampliação do crime militar por extensão (art. 9º, II, CPM), a competência do Tribunal do Júri em crime doloso contra a vida de civil praticado por PM estadual (art. 125 §4º CF) e os prazos do IPM (20 preso / 40+20 solto).',
    concursosAlvo: ['pmma-soldado'],
    artigos: [
      {
        id: 'cpm-art9-crime-militar',
        numero: 'Art. 9º, II e § 1º (CPM)',
        epigrafe: 'Crime Militar por Extensão e Ressalva do Tribunal do Júri',
        texto:
          'Consideram-se crimes militares, em tempo de paz: II - os crimes previstos neste Código e os previstos na legislação penal, quando praticados: a) por militar da ativa contra militar na mesma situação; b) por militar da ativa, em lugar sujeito à administração militar, contra militar da reserva ou reformado ou contra civil; c) por militar em serviço ou atuando em razão da função, em comissão de natureza militar, ou em formatura, ainda que fora do lugar sujeito à administração militar contra militar da reserva, ou reformado, ou civil; d) por militar, durante o período de manobras ou exercício, contra militar da reserva ou reformado ou contra civil; e) por militar da ativa contra o patrimônio sob a administração militar ou contra a ordem administrativa militar. § 1º Os crimes de que trata este artigo, quando dolosos contra a vida e cometidos por militares contra civil, serão da competência do Tribunal do Júri.',
        grifos: [
          {
            trecho: 'e os previstos na legislação penal',
            tipo: 'PEGADINHA',
            nota: 'Lei 13.491/17 passou a incluir crimes da legislação comum e extravagante (como Abuso de Autoridade e Tortura) na competência da Justiça Militar quando praticados por militar em serviço.',
          },
          {
            trecho: 'dolosos contra a vida e cometidos por militares contra civil, serão da competência do Tribunal do Júri',
            tipo: 'EXCECAO',
            nota: 'Para PM estadual contra civil em crime doloso contra a vida = SEMPRE Tribunal do Júri (Art. 125, § 4º, CF).',
          },
        ],
        lacunas: ['previstos na legislação penal', 'em razão da função', 'dolosos contra a vida', 'Tribunal do Júri'],
        disciplinaId: 'direito-penal-militar',
        topicoRelacionado: 'Crime Militar (Art. 9º CPM)',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Leis nº 13.491/2017 e 14.688/2023',
      },
      {
        id: 'cppm-art20-24-ipm',
        numero: 'Arts. 20 e 24 (CPPM)',
        epigrafe: 'Prazos e Proibição de Arquivamento do IPM',
        texto:
          'Art. 20. O inquérito deverá terminar dentro em vinte dias, se o indiciado estiver preso, contado esse prazo a partir do dia em que se executar a ordem de prisão; ou no prazo de quarenta dias, quando o indiciado estiver solto, contados a partir da data em que se instaurar o inquérito. § 1º Este último prazo poderá ser prorrogado por mais vinte dias pela autoridade militar superior. Art. 24. A autoridade militar não poderá mandar arquivar autos de inquérito, embora conclusivo da inexistência de crime ou de inimputabilidade do indiciado.',
        grifos: [
          {
            trecho: 'vinte dias, se o indiciado estiver preso',
            tipo: 'PRAZO',
            nota: 'IPM preso = 20 dias (improrrogável). IPM solto = 40 dias + 20 dias de prorrogação. Não confunda com o CPP comum (10/30)!',
          },
          {
            trecho: 'não poderá mandar arquivar autos de inquérito',
            tipo: 'PEGADINHA',
            nota: 'Mesmo concluindo que não houve crime, a autoridade militar NÃO pode arquivar o IPM.',
          },
        ],
        lacunas: ['vinte dias', 'quarenta dias', 'mais vinte dias', 'não poderá mandar arquivar'],
        disciplinaId: 'direito-penal-militar',
        topicoRelacionado: 'Inquérito Policial Militar (IPM)',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
  {
    id: 'legislacao-estadual-ma',
    sigla: 'Leis MA',
    titulo: 'Legislação Estadual do Maranhão — PCMA, PMMA e Polícia Penal (SEAP-MA)',
    numeroNorma: 'Leis Estaduais MA nº 8.508/06, nº 6.513/95 e nº 11.342/20',
    esfera: 'ESTADUAL_MA',
    ultimaAtualizacao: 'Atualizado com Lei Orgânica Nacional das Polícias Civis (Lei 14.735/23)',
    resumoEstrategico:
      'Normas institucionais estaduais do Maranhão: Estatuto da Polícia Civil do MA (Lei 8.508/06) combinado com a nova nomenclatura de Oficial Investigador de Polícia (Lei 14.735/23), Estatuto dos Policiais Militares do MA (Lei 6.513/95) e carreira de Policial Penal do MA (Lei 11.342/20).',
    concursosAlvo: ['pcma-investigador', 'pmma-soldado', 'pp-ma', 'ma-monitor-ressocializacao'],
    artigos: [
      {
        id: 'ma-pcma-8508',
        numero: 'Lei MA nº 8.508/2006, arts. 1º, 6º e 7º',
        epigrafe: 'Estatuto da Polícia Civil do Maranhão — natureza e direção',
        texto:
          'Art. 1º Esta Lei reorganiza a Polícia Civil, unidade de execução programática da estrutura da Secretaria de Estado de Segurança Pública, essencial à justiça e indispensável à segurança pública, estruturada em carreira típica de Estado. Art. 6º A direção da Polícia Civil é exercida pelo Delegado Geral, diretamente subordinado ao Secretário de Estado de Segurança Pública. Art. 7º O Delegado-Geral será nomeado por livre escolha do Governador, dentre os integrantes ativos da carreira de Delegado de Polícia Civil, com 10 (dez) anos no efetivo exercício da atividade policial.',
        grifos: [
          {
            trecho: 'essencial à justiça',
            tipo: 'PEGADINHA',
            nota: 'Ser essencial à justiça não põe a Polícia Civil no Poder Judiciário: ela integra o Executivo.',
          },
          {
            trecho: '10 (dez) anos no efetivo exercício da atividade policial',
            tipo: 'PEGADINHA',
            nota: 'A lei nacional (Lei nº 14.735/2023) pede delegado da classe mais elevada. Veja qual lei o enunciado cita.',
          },
        ],
        lacunas: ['carreira típica de Estado', 'Delegado Geral', 'livre escolha do Governador', '10 (dez) anos'],
        disciplinaId: 'legislacao-estadual',
        topicoRelacionado: 'Estatuto da Polícia Civil do Maranhão (Lei 8.508/2006)',
        incidencia: 'ALTA',
      },
      {
        id: 'ma-pmma-6513',
        numero: 'Lei MA nº 6.513/1995, arts. 17 e 20',
        epigrafe: 'Estatuto dos Policiais Militares do Maranhão — hierarquia, disciplina e precedência',
        texto:
          'Art. 17. A hierarquia e a disciplina são as bases institucionais da Polícia Militar, sendo que a autoridade e a responsabilidade crescem com o grau hierárquico. § 2º A disciplina é a rigorosa observância e o acatamento integral às leis, regulamentos, normas e disposições que fundamentem o organismo policial-militar e coordenam o seu funcionamento regular e harmônico, traduzido pelo perfeito cumprimento do dever por parte de todos e de cada um dos integrantes da Organização Policial-Militar. Art. 20. A precedência hierárquica é regulada: I - pelo posto ou graduação; II - pela antiguidade no posto ou graduação, salvo quando ocorrer precedência funcional, estabelecida em lei.',
        grifos: [
          {
            trecho: 'salvo quando ocorrer precedência funcional, estabelecida em lei',
            tipo: 'EXCECAO',
            nota: 'A prova da PMMA de 2026 cobrou esta ressalva: a precedência funcional prevalece sobre a antiguidade.',
          },
        ],
        lacunas: ['hierarquia e a disciplina', 'rigorosa observância', 'posto ou graduação', 'precedência funcional'],
        disciplinaId: 'legislacao-estadual',
        topicoRelacionado: 'Estatuto da PMMA (Lei 6.513/95)',
        incidencia: 'ALTA',
      },
      {
        id: 'ma-pp-11342-art2',
        numero: 'Lei MA nº 11.342/2020, art. 2º',
        epigrafe: 'Instituição da Polícia Penal do Maranhão',
        texto:
          'Fica instituída, no âmbito do Poder Executivo, como órgão do Sistema de Segurança Pública, a Polícia Penal do Estado do Maranhão, que tem por atribuição realizar a segurança dos estabelecimentos penais estaduais. § 1º A Polícia Penal integrará a estrutura da Secretaria de Estado de Administração Penitenciária - SEAP. § 2º O preenchimento do quadro de servidores da Polícia Penal dar-se-á, exclusivamente, por meio de concurso público e por meio da transformação dos cargos efetivos de Inspetor Estadual de Execução Penal e de Agente Estadual de Execução Penal em Inspetor de Polícia Penal.',
        grifos: [
          { trecho: 'realizar a segurança dos estabelecimentos penais estaduais', tipo: 'PEGADINHA', nota: 'A lei não dá à Polícia Penal a investigação de crimes comuns, que é da polícia judiciária.' },
          { trecho: 'exclusivamente, por meio de concurso público', tipo: 'EXCECAO', nota: 'A única outra via é a transformação dos dois cargos citados no próprio parágrafo.' },
        ],
        lacunas: ['Poder Executivo', 'segurança dos estabelecimentos penais estaduais', 'Secretaria de Estado de Administração Penitenciária', 'concurso público'],
        disciplinaId: 'execucao-penal',
        topicoRelacionado: 'Polícia Penal do Maranhão (Lei 11.342/2020)',
        incidencia: 'ALTA',
      },
      {
        id: 'ma-pp-11342-art4',
        numero: 'Lei MA nº 11.342/2020, art. 4º',
        epigrafe: 'Atribuições do Inspetor de Polícia Penal',
        texto:
          'As atribuições dos cargos de Inspetor de Polícia Penal I e II, que integram a Polícia Penal Estadual são essenciais, próprias e típicas de Estado, têm caráter técnico-científico, na forma da Constituição Federal de 1988.',
        grifos: [
          { trecho: 'essenciais, próprias e típicas de Estado', tipo: 'PEGADINHA', nota: 'Por serem típicas de Estado, não podem ser entregues a empresa terceirizada.' },
        ],
        lacunas: ['essenciais', 'típicas de Estado', 'caráter técnico-científico'],
        disciplinaId: 'execucao-penal',
        topicoRelacionado: 'Polícia Penal do Maranhão (Lei 11.342/2020)',
        incidencia: 'ALTA',
      },
    ],
  },
  {
    id: 'legislacao-municipal-itz',
    sigla: 'Leis Imperatriz',
    titulo: 'Legislação Municipal de Imperatriz/MA — GMI e SETRAN',
    numeroNorma: 'Lei Orgânica, Lei nº 1.593/2015 e Lei nº 850/1997',
    esfera: 'MUNICIPAL_ITZ',
    ultimaAtualizacao: 'Normas Municipais Vigentes de Imperatriz/MA',
    resumoEstrategico:
      'Prazos do Estatuto do Servidor, regras da Lei Orgânica e do Código de Posturas, com o texto publicado pela Prefeitura, e as competências locais de trânsito.',
    concursosAlvo: ['gmi-imperatriz', 'transito-imperatriz'],
    artigos: [
      {
        id: 'itz-lei-1593-gmi',
        numero: 'Lei nº 13.022/2014 aplicada à GMI (Resumo)',
        epigrafe: 'Natureza e Atribuições da Guarda Municipal',
        texto:
          'A Guarda Municipal de Imperatriz (GMI) é instituição de caráter civil, uniformizada e armada conforme a legislação federal, subordinada ao Chefe do Poder Executivo Municipal, com competência para proteção preventiva dos bens, serviços, logradouros públicos municipais e instalações do Município, colaboração integrada com a SETRAN na fiscalização e educação de trânsito mediante competência legal, e atuação comunitária em parceria com os órgãos estaduais e federais de segurança pública.',
        grifos: [
          {
            trecho: 'caráter civil, uniformizada e armada',
            tipo: 'PEGADINHA',
            nota: 'Guarda Municipal tem caráter CIVIL (jamais militar!), não podendo utilizar patentes/postos militares.',
          },
          {
            trecho: 'subordinada ao Chefe do Poder Executivo Municipal',
            tipo: 'EXCECAO',
            nota: 'Subordina-se ao Prefeito Municipal (art. 6º da Lei 13.022/14).',
          },
        ],
        lacunas: ['caráter civil', 'Chefe do Poder Executivo Municipal', 'proteção preventiva', 'SETRAN'],
        disciplinaId: 'legislacao-municipal',
        topicoRelacionado: 'Legislação Municipal de Imperatriz',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'itz-setran-competencia',
        numero: 'CTB Art. 24 c/c Competências da SETRAN-ITZ',
        epigrafe: 'Competência Municipal de Trânsito em Imperatriz/MA',
        texto:
          'Compete à Secretaria Municipal de Trânsito e Transportes de Imperatriz (SETRAN), como órgão executivo de trânsito integrado ao Sistema Nacional de Trânsito (SNT), planejar, projetar, regulamentar e operar o trânsito de veículos, pedestres e animais nas vias urbanas sob circunscrição do Município, bem como aplicar e arrecadar as multas impostas por infrações de circulação, estacionamento e parada previstas no CTB, exercendo o poder de polícia administrativa viária.',
        grifos: [
          {
            trecho: 'circulação, estacionamento e parada',
            tipo: 'PEGADINHA',
            nota: 'Regra do Art. 24 do CTB (Lei 14.599/23): o Município fiscaliza em suas vias as infrações do CTB, salvo as reservadas ao Estado (art. 22, § 2º); registro e licenciamento de veículos automotores competem ao DETRAN!',
          },
        ],
        lacunas: ['Sistema Nacional de Trânsito', 'circulação, estacionamento e parada', 'poder de polícia administrativa'],
        disciplinaId: 'legislacao-transito',
        topicoRelacionado: 'Competência Municipal SETRAN (Art. 24 CTB)',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
  {
    id: 'leis-carreiras-militar-guarda-2026',
    sigla: 'PM/GM',
    titulo: 'Lei Orgânica Nacional, PMMA 2026 e Estatuto das Guardas',
    numeroNorma: 'Lei nº 14.751/2023, Lei MA nº 12.896/2026 e Lei nº 13.022/2014',
    esfera: 'NORMATIVO',
    ultimaAtualizacao: 'Textos oficiais até a Lei nº 12.896/2026 do Maranhão',
    resumoEstrategico:
      'Núcleo literal para PMMA 2026 e GMI: separar natureza militar estadual da natureza civil da Guarda, comando hierárquico, princípios, competências e controle institucional. É o bloco em que uma única troca de sujeito ou natureza transforma o item Certo/Errado em erro.',
    concursosAlvo: ['pmma-soldado', 'gmi-imperatriz', 'policia-penal', 'pcma-investigador'],
    artigos: [
      {
        id: 'lei14751-art2-natureza',
        numero: 'Lei nº 14.751/2023, art. 2º',
        epigrafe: 'Natureza das PMs e CBMs',
        texto:
          'As polícias militares e os corpos de bombeiros militares dos Estados, do Distrito Federal e dos Territórios são instituições militares permanentes, exclusivas e típicas de Estado, essenciais à Justiça Militar, na condição de forças auxiliares e reserva do Exército, organizadas com base na hierarquia e na disciplina militares e comandadas por oficial da ativa do último posto, integrante do Quadro de Oficiais de Estado-Maior (QOEM) da respectiva instituição.',
        grifos: [
          {
            trecho: 'instituições militares permanentes, exclusivas e típicas de Estado',
            tipo: 'PEGADINHA',
            nota: 'PM é estadual e militar. Não é órgão civil, federal ou subordinado operacionalmente ao Judiciário.',
          },
          {
            trecho: 'forças auxiliares e reserva do Exército',
            tipo: 'EXCECAO',
            nota: 'A condição de reserva do Exército não transfere o comando ordinário da PM ao Comando Militar.',
          },
        ],
        lacunas: ['instituições militares permanentes', 'típicas de Estado', 'forças auxiliares e reserva do Exército', 'hierarquia e na disciplina militares'],
        disciplinaId: 'direito-militar',
        topicoRelacionado: 'Lei Orgânica Nacional das PMs e CBMs',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'lei14751-art3-principios',
        numero: 'Lei nº 14.751/2023, art. 3º',
        epigrafe: 'Princípios básicos',
        texto:
          'São princípios básicos a serem observados pelas polícias militares e pelos corpos de bombeiros militares: hierarquia; disciplina; proteção, promoção e respeito aos direitos humanos; legalidade; impessoalidade; publicidade, com transparência e prestação de contas; moralidade; eficiência; efetividade; razoabilidade e proporcionalidade; universalidade na prestação do serviço; participação e interação comunitária.',
        grifos: [
          {
            trecho: 'razoabilidade e proporcionalidade',
            tipo: 'PEGADINHA',
            nota: 'A banca tenta excluir razoabilidade/proporcionalidade da atuação militar ou tratá-las como valores apenas civis.',
          },
          {
            trecho: 'participação e interação comunitária',
            tipo: 'EXCECAO',
            nota: 'A interação comunitária permanece expressa na lei orgânica nacional.',
          },
        ],
        lacunas: ['direitos humanos', 'razoabilidade e proporcionalidade', 'participação e interação comunitária'],
        disciplinaId: 'direito-militar',
        topicoRelacionado: 'Lei Orgânica Nacional das PMs e CBMs',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'lei12896-art1-3-subordinacao',
        numero: 'Lei MA nº 12.896/2026, arts. 1º a 3º',
        epigrafe: 'PMMA: natureza, princípios e subordinação',
        texto:
          'A Polícia Militar do Maranhão, instituição militar permanente, exclusiva e típica de Estado, considerada força auxiliar e reserva do Exército, integrante do Sistema de Segurança Pública do Estado e do Sistema Único de Segurança Pública, fica reorganizada nos termos desta Lei. A PMMA rege-se pelos princípios e diretrizes da Lei Federal nº 14.751/2023. Como órgão da administração direta, de regime especial, subordina-se hierarquicamente ao Governador do Estado e vincula-se à Secretaria de Estado da Segurança Pública.',
        grifos: [
          {
            trecho: 'subordina-se hierarquicamente ao Governador do Estado',
            tipo: 'PEGADINHA',
            nota: 'Não confundir vinculação administrativa com subordinação operacional ao Exército ou ao Ministério da Justiça.',
          },
          {
            trecho: 'vincula-se à Secretaria de Estado da Segurança Pública',
            tipo: 'EXCECAO',
            nota: 'A vinculação é à secretaria estadual de segurança pública, não ao Poder Judiciário.',
          },
        ],
        lacunas: ['administração direta', 'regime especial', 'Governador do Estado', 'Secretaria de Estado da Segurança Pública'],
        disciplinaId: 'direito-militar',
        topicoRelacionado: 'Organização Básica da PMMA',
        incidencia: 'ALTISSIMA',
        atualizacao: 'Lei nº 12.896/2026',
      },
      {
        id: 'lei13022-art2-3-guarda',
        numero: 'Lei nº 13.022/2014, arts. 2º e 3º',
        epigrafe: 'Natureza e princípios das Guardas Municipais',
        texto:
          'Incumbe às guardas municipais, instituições de caráter civil, uniformizadas e armadas conforme previsto em lei, a função de proteção municipal preventiva. São princípios mínimos de atuação: proteção dos direitos humanos fundamentais, preservação da vida, patrulhamento preventivo, compromisso com a evolução social da comunidade e uso progressivo da força.',
        grifos: [
          {
            trecho: 'caráter civil, uniformizadas e armadas',
            tipo: 'PEGADINHA',
            nota: 'Caráter civil não significa desarmada nem sem uniforme; significa ausência de natureza militar.',
          },
          {
            trecho: 'uso progressivo da força',
            tipo: 'EXCECAO',
            nota: 'A progressividade exige escalonamento; uso máximo/imediato como regra é formulação errada.',
          },
        ],
        lacunas: ['caráter civil', 'proteção municipal preventiva', 'uso progressivo da força'],
        disciplinaId: 'especifica-gmi',
        topicoRelacionado: 'Estatuto Geral das Guardas Municipais',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'lei13022-art13-controle',
        numero: 'Lei nº 13.022/2014, art. 13',
        epigrafe: 'Controle interno e externo das Guardas',
        texto:
          'O funcionamento das guardas municipais será acompanhado por órgãos próprios, permanentes, autônomos e com atribuições de fiscalização, investigação e auditoria, mediante controle interno, exercido por corregedoria, e controle externo, exercido por ouvidoria independente em relação à direção da respectiva guarda.',
        grifos: [
          {
            trecho: 'controle interno, exercido por corregedoria',
            tipo: 'PEGADINHA',
            nota: 'Corregedoria é interna; ouvidoria é externa. Inversão de rótulos é pegadinha recorrente.',
          },
          {
            trecho: 'ouvidoria independente em relação à direção',
            tipo: 'EXCECAO',
            nota: 'A independência é em relação à direção da guarda; não é controle diretamente subordinado ao comandante.',
          },
        ],
        lacunas: ['corregedoria', 'ouvidoria independente', 'fiscalização, investigação e auditoria'],
        disciplinaId: 'especifica-gmi',
        topicoRelacionado: 'Controle institucional da Guarda Municipal',
        incidencia: 'ALTA',
      },
    ],
  },
];

const DIPLOMAS_COMPARTILHADOS_PCTO = new Set([
  'cf88-seguranca',
  'codigo-penal',
  'codigo-processo-penal',
  'abuso-autoridade-13869',
  'drogas-lavagem',
  'lep-lei-7210',
]);

const NOVAS_MILITARES_LEI = [
  'cfo-pmma',
  'cbmma-soldado',
  'pmto-soldado',
  'pmpi-soldado',
  'pmce-soldado',
] as const;

const DIPLOMAS_COMPARTILHADOS_MILITARES = new Set([
  'cf88-seguranca',
  'codigo-penal',
  'codigo-processo-penal',
  'abuso-autoridade-13869',
  'drogas-lavagem',
  'cpm-cppm',
]);

const DIPLOMAS_COMPARTILHADOS_SUTRAN = new Set([
  'cf88-seguranca',
  'ctb-lei-9503',
  'resolucoes-contran',
  'abuso-autoridade-13869',
  'legislacao-municipal-itz',
]);

export const DIPLOMAS_LEI_SECA: DiplomaLegal[] = vincularDiplomasNacionais([
  ...DIPLOMAS_LEI_SECA_RAW.map((diploma) => {
    const extras = ARTIGOS_EXPANSAO_POR_DIPLOMA[diploma.id] || [];
    const idsExistentes = new Set(diploma.artigos.map((a) => a.id));
    const artigosFiltrados = extras.filter((a) => !idsExistentes.has(a.id));
    let concursosAlvo =
      DIPLOMAS_COMPARTILHADOS_PCTO.has(diploma.id) &&
      !diploma.concursosAlvo.includes('pcto-investigador')
        ? [...diploma.concursosAlvo, 'pcto-investigador' as const]
        : diploma.concursosAlvo;

    if (DIPLOMAS_COMPARTILHADOS_MILITARES.has(diploma.id)) {
      const set = new Set(concursosAlvo);
      for (const mil of NOVAS_MILITARES_LEI) set.add(mil);
      concursosAlvo = Array.from(set);
    } else if (diploma.id === 'legislacao-estadual-ma') {
      const set = new Set(concursosAlvo);
      set.add('cfo-pmma');
      set.add('cbmma-soldado');
      concursosAlvo = Array.from(set);
    }

    if (DIPLOMAS_COMPARTILHADOS_SUTRAN.has(diploma.id)) {
      const set = new Set(concursosAlvo);
      set.add('detran-sutran');
      concursosAlvo = Array.from(set);
    }
    if (diploma.id === 'legislacao-municipal-itz') {
      const set = new Set(concursosAlvo);
      set.add('tec-enfermagem-imperatriz');
      concursosAlvo = Array.from(set);
    }

    return {
      ...diploma,
      concursosAlvo,
      artigos: [...diploma.artigos, ...artigosFiltrados],
    };
  }),
  ...DIPLOMAS_LEI_SECA_NOVOS.map((diploma) => {
    const set = new Set(diploma.concursosAlvo);
    if (DIPLOMAS_COMPARTILHADOS_SUTRAN.has(diploma.id)) set.add('detran-sutran');
    if (diploma.id === 'legislacao-municipal-itz') set.add('tec-enfermagem-imperatriz');
    return {
      ...diploma,
      concursosAlvo: Array.from(set),
    };
  }),
  ...DIPLOMAS_LEI_SECA_MILITARES,
  DIPLOMA_SUS_ENFERMAGEM,
]);
