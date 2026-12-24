import type { BateriaDeAula } from '../baterias';

const IBGE: [string, string] = ['IBGE Cidades: Maranhão', 'https://cidades.ibge.gov.br/brasil/ma/panorama'];
const ORG: [string, string] = ['Legislação institucional do CBMMA', 'https://cbm.ssp.ma.gov.br/cbmma/institucional/legislacao/'];

export const BATERIAS_MARANHAO: BateriaDeAula[] = [
  {
    aula: 'hist-maranhao-colonia', disciplina: 'geohistoria-imperatriz',
    fonte: ['IBGE Cidades: história de São Luís', 'https://cidades.ibge.gov.br/brasil/ma/sao-luis/historico'],
    itens: [
      ['São Luís foi fundada em 1612 no contexto da França Equinocial.', 'C', 'Daniel de La Touche, senhor de La Ravardière, comandou a expedição.'],
      ['A Batalha de Guaxenduba, em 1614, foi vencida pelos franceses, que ficaram no Maranhão até 1644.', 'E', 'Os portugueses venceram, e os franceses se renderam em 1615. O ano de 1644 é o da saída dos holandeses.'],
      ['O Estado do Maranhão, criado em 1621, era administrado separadamente do Estado do Brasil.', 'C', 'A distância e as correntes marítimas facilitavam a ligação direta com Lisboa.'],
      ['Os holandeses ocuparam São Luís em 1641 e foram expulsos em 1644.', 'C', 'Antônio Muniz Barreiros e Antônio Teixeira de Melo lideraram a resistência.'],
      ['A Revolta de Bequimão pretendia proclamar a independência do Maranhão.', 'E', 'Foi revolta nativista: atacava a Companhia de Comércio e os jesuítas, sem romper com Portugal.'],
      ['Os jesuítas foram alvo dos revoltosos de 1684 porque se opunham à escravização dos indígenas.', 'C', 'Os colonos queriam mão de obra, já que a Companhia não entregava os africanos prometidos.'],
      ['Jerônimo de Albuquerque comandou os franceses na fundação de São Luís.', 'E', 'Ele comandou os portugueses em Guaxenduba. Os franceses eram chefiados por La Ravardière.'],
    ],
    multiplas: [
      { comando: 'A Companhia de Comércio do Maranhão, criada em 1682, recebeu da Coroa:', certa: 'o monopólio do comércio por vinte anos.', erradas: [['a posse das terras indígenas.', 'O privilégio era comercial.'], ['o governo da capitania.', 'O governo continuou com os representantes da Coroa.'], ['a isenção definitiva de dízimos dos colonos.', 'Não era esse o objeto da companhia.'], ['o direito de cunhar moeda própria.', 'Não fazia parte do contrato.']], comentario: 'O monopólio encareceu produtos e desagradou os colonos, o que levou à revolta de 1684.' },
      { comando: 'O governador enviado pela Coroa em 1685 para encerrar a Revolta de Bequimão foi:', certa: 'Gomes Freire de Andrade.', erradas: [['Alexandre de Moura.', 'Comandou a expulsão dos franceses em 1615.'], ['Maurício de Nassau.', 'Governou o Brasil holandês em Pernambuco.'], ['Duque de Caxias.', 'Atuou contra a Balaiada, no século XIX.'], ['Jerônimo de Albuquerque.', 'Comandou Guaxenduba, em 1614.']], comentario: 'Manuel Beckman e Jorge de Sampaio foram executados, e a Companhia acabou extinta.' },
      { comando: 'A sequência cronológica correta é:', certa: 'fundação de São Luís, Guaxenduba, ocupação holandesa e Revolta de Bequimão.', erradas: [['Guaxenduba, fundação de São Luís, Bequimão e ocupação holandesa.', 'A fundação veio antes da batalha, e os holandeses antes de Bequimão.'], ['ocupação holandesa, fundação de São Luís, Guaxenduba e Bequimão.', 'Os holandeses chegaram em 1641.'], ['fundação de São Luís, ocupação holandesa, Guaxenduba e Bequimão.', 'Guaxenduba é de 1614.'], ['Bequimão, ocupação holandesa, Guaxenduba e fundação de São Luís.', 'Está na ordem inversa.']], comentario: 'As datas são 1612, 1614, 1641 e 1684, nessa ordem.' },
    ],
  },
  {
    aula: 'hist-maranhao-republica', disciplina: 'geohistoria-imperatriz', fonte: IBGE,
    itens: [
      ['Em 17 de novembro de 1889, libertos protestaram em São Luís contra a República recém-proclamada e foram reprimidos a tiros.', 'C', 'Muitos temiam a volta da escravidão, porque ligavam a Abolição à monarquia.'],
      ['Na Primeira República, o voto secreto impedia o controle dos coronéis sobre os eleitores.', 'E', 'O voto era aberto, o que facilitava o controle. O voto secreto veio com o Código Eleitoral de 1932.'],
      ['Depois da Revolução de 1930, o Maranhão foi governado por interventores nomeados.', 'C', 'Entre eles estão Astolfo Serra e Paulo Ramos.'],
      ['A Greve de 1951 contestou a posse do governador Eugênio Barros.', 'C', 'O movimento rendeu a São Luís o apelido de Ilha Rebelde.'],
      ['Vitorino Freire foi a principal liderança política do Maranhão na Primeira República.', 'E', 'O vitorinismo é do período de 1945 a 1965. Na Primeira República se destacaram Benedito Leite e Urbano Santos.'],
      ['A Lei de Terras estadual de 1969 distribuiu lotes aos posseiros e reduziu os conflitos agrários.', 'E', 'Ela facilitou a venda de grandes áreas e aumentou a concentração e os conflitos.'],
      ['O Programa Grande Carajás ligou, por ferrovia, a mineração do Pará ao litoral maranhense.', 'C', 'A Estrada de Ferro Carajás termina no terminal da Ponta da Madeira, em São Luís.'],
    ],
    multiplas: [
      { comando: 'O governo de Paulo Ramos no Maranhão está associado ao período do:', certa: 'Estado Novo.', erradas: [['Império.', 'Paulo Ramos é do século XX.'], ['Regime Militar.', 'Seu governo terminou em 1945.'], ['Governo Provisório de Deodoro.', 'Deodoro governou de 1889 a 1891.'], ['Plano Real.', 'É dos anos 1990.']], comentario: 'Ele assumiu em 1936 e foi mantido como interventor até 1945.' },
      { comando: 'O discurso do Maranhão Novo marcou a eleição, em 1965, de:', certa: 'José Sarney.', erradas: [['Vitorino Freire.', 'Era o grupo derrotado.'], ['Benedito Leite.', 'Governou no início do século XX.'], ['Eugênio Barros.', 'Governou nos anos 1950.'], ['João Castelo.', 'Governou depois, a partir de 1979.']], comentario: 'Ele assumiu em 1966 e encerrou o domínio vitorinista.' },
      { comando: 'As fábricas de tecidos instaladas em São Luís e Caxias no fim do século XIX resultaram, em boa parte:', certa: 'da busca de alternativa à crise da lavoura.', erradas: [['da instalação da Alumar.', 'A Alumar é dos anos 1980.'], ['da chegada da Ferrovia Norte-Sul.', 'A ferrovia é do fim do século XX.'], ['da mineração em Carajás.', 'O projeto é dos anos 1980.'], ['do fim da Segunda Guerra Mundial.', 'As fábricas são do século anterior.']], comentario: 'Proprietários aplicaram capital na indústria têxtil, aproveitando o algodão da região. Resposta completa: da busca de alternativa à crise da lavoura depois da Abolição.' },
    ],
  },
  {
    aula: 'geo-maranhao-fisica', disciplina: 'geohistoria-imperatriz', fonte: IBGE,
    itens: [
      ['O rio Parnaíba separa o Maranhão do Piauí, e o Gurupi, do Pará.', 'C', 'São os rios de divisa a leste e a oeste.'],
      ['O relevo maranhense é mais alto no norte, onde ficam as chapadas.', 'E', 'As chapadas estão no sul. O norte é planície litorânea.'],
      ['A Mata dos Cocais é formação de transição, com destaque para o babaçu.', 'C', 'Ela fica entre a Amazônia, o Cerrado e a Caatinga.'],
      ['O Parque Nacional da Chapada das Mesas fica na Baixada Maranhense.', 'E', 'Fica no sul, em municípios como Carolina, Riachão e Estreito.'],
      ['O rio Itapecuru é o principal manancial de abastecimento de São Luís.', 'C', 'O sistema Italuís capta água do Itapecuru.'],
      ['Área de Proteção Ambiental é unidade de uso sustentável e pode ter propriedade privada.', 'C', 'É o art. 15 da Lei nº 9.985/2000. O parque nacional é de proteção integral.'],
      ['Os Lençóis Maranhenses são um deserto, com chuva inferior a 250 mm por ano.', 'E', 'Chove bem mais que isso, e as lagoas entre as dunas se formam com a água da chuva.'],
    ],
    multiplas: [
      { comando: 'Os Lençóis Maranhenses receberam da Unesco, em 2024, o título de:', certa: 'Patrimônio Mundial Natural.', erradas: [['Patrimônio Imaterial da Humanidade.', 'Esse título é do Bumba Meu Boi, de 2019.'], ['Patrimônio Mundial Cultural.', 'É o do centro histórico de São Luís, de 1997.'], ['Reserva Biológica.', 'É categoria do SNUC, não título da Unesco.'], ['Geoparque Mundial.', 'É programa diferente da lista do Patrimônio Mundial.']], comentario: 'O parque nacional foi criado em 1981 e fica no litoral oriental.' },
      { comando: 'O litoral ocidental do Maranhão, recortado por baías e com extensos manguezais, é conhecido como:', certa: 'Reentrâncias Maranhenses.', erradas: [['Delta do Parnaíba.', 'Fica no extremo leste.'], ['Lençóis Maranhenses.', 'São as dunas do litoral oriental.'], ['Chapada das Mangabeiras.', 'Fica no extremo sul.'], ['Baixada Maranhense.', 'É a planície alagável do interior, vizinha do golfão.']], comentario: 'A área é APA estadual e sítio Ramsar, importante para aves migratórias.' },
      { comando: 'A maior quantidade de chuva no Maranhão ocorre no:', certa: 'noroeste, de influência amazônica.', erradas: [['sudeste, na divisa com o Piauí.', 'É a área mais seca.'], ['extremo sul, no Cerrado.', 'Tem estação seca bem marcada.'], ['centro-leste, na Mata dos Cocais.', 'É área de transição, com menos chuva.'], ['sul, na Chapada das Mesas.', 'Tem estação seca bem marcada.']], comentario: 'A chuva diminui do noroeste para o sudeste, acompanhando a passagem da floresta para formações mais secas.' },
    ],
  },
  {
    aula: 'geo-maranhao-economia', disciplina: 'geohistoria-imperatriz', fonte: IBGE,
    itens: [
      ['O Matopiba reúne áreas de Maranhão, Tocantins, Piauí e Bahia, com forte produção de soja.', 'C', 'No Maranhão, o centro dessa produção é Balsas.'],
      ['Segundo o Censo 2022, Imperatriz é o segundo município mais populoso do Maranhão.', 'C', 'São cerca de 273 mil habitantes, atrás de São Luís.'],
      ['A Estrada de Ferro Carajás escoa minério pelo porto público do Itaqui.', 'E', 'O minério vai para o terminal da Ponta da Madeira, da Vale.'],
      ['As Ferrovias Norte-Sul e Carajás se conectam em Açailândia.', 'C', 'A ligação permite levar grãos e celulose até São Luís.'],
      ['O centro de lançamento de Alcântara tira vantagem da proximidade com a linha do Equador.', 'C', 'A velocidade de rotação da Terra ali é maior, o que economiza combustível.'],
      ['O babaçu é explorado em grandes lavouras mecanizadas no litoral.', 'E', 'É extrativismo vegetal da Mata dos Cocais, com destaque para as quebradeiras de coco.'],
      ['O centro histórico de São Luís é Patrimônio Mundial desde 1997.', 'C', 'O casario dos séculos XVIII e XIX, com azulejos, motivou o título.'],
    ],
    multiplas: [
      { comando: 'A rodovia federal que liga Imperatriz a Belém e a Brasília é a:', certa: 'BR-010.', erradas: [['BR-135.', 'Sai de São Luís em direção ao sul do estado.'], ['BR-230.', 'É a Transamazônica.'], ['BR-316.', 'Liga Belém a Maceió, sem passar por Imperatriz.'], ['BR-222.', 'Cruza o estado no sentido leste-oeste.']], comentario: 'A Belém-Brasília impulsionou o crescimento de Imperatriz a partir dos anos 1960.' },
      { comando: 'São sotaques do Bumba Meu Boi do Maranhão:', certa: 'matraca, zabumba e orquestra.', erradas: [['frevo, maracatu e ciranda.', 'São manifestações ligadas a Pernambuco.'], ['carimbó, lundu e siriá.', 'São danças ligadas ao Pará.'], ['samba, jongo e caxambu.', 'São expressões do Sudeste.'], ['xote, baião e forró.', 'São ritmos nordestinos, e não sotaques do boi.']], comentario: 'Também são citados os sotaques da baixada e de costa de mão.' },
      { comando: 'A produção de alumina e alumínio no Maranhão se concentra em:', certa: 'São Luís.', erradas: [['Balsas.', 'Balsas é polo de soja.'], ['Barreirinhas.', 'É porta de entrada dos Lençóis, com turismo.'], ['Caxias.', 'Não tem esse complexo industrial.'], ['Imperatriz.', 'Destaca-se em celulose e comércio.']], comentario: 'O complexo da Alumar funciona desde os anos 1980, com terminal portuário próprio.' },
    ],
  },
  {
    aula: 'ma-lei-organizacao-pmma-cbmma', disciplina: 'direito-militar-estadual', fonte: ORG,
    itens: [
      ['A PMMA subordina-se ao Governador do Estado e vincula-se à Secretaria de Estado da Segurança Pública.', 'C', 'É o art. 3º da lei de organização básica de 2026.'],
      ['O Subcomandante-Geral da PMMA é nomeado pelo Comandante-Geral.', 'E', 'A nomeação é do Governador, por indicação do Comandante-Geral.'],
      ['O Alto Comando, o Fórum Consultivo e a Ouvidoria são órgãos de assessoramento da PMMA.', 'C', 'O grupo também inclui Ajudância-Geral, Controladoria, Assessorias e Comissões.'],
      ['É permitido à PMMA dar treinamento militar a instituições civis, desde que haja convênio.', 'E', 'A lei veda expressamente o treinamento militar para instituições civis.'],
      ['O CBMMA é o órgão central do Sistema Estadual de Proteção e Defesa Civil.', 'C', 'É o que diz o art. 1º da Lei estadual nº 10.230/2015.'],
      ['O CBMMA pode embargar e interditar obras e locais que não ofereçam segurança contra incêndio.', 'C', 'É atividade de polícia administrativa prevista no art. 2º, III.'],
      ['Desde a mudança de 2026, o Comandante Adjunto do CBMMA acumula obrigatoriamente a chefia do Estado-Maior Geral.', 'E', 'A Lei nº 12.898/2026 separou as funções: o Chefe do Estado-Maior substitui o Comandante Adjunto.'],
    ],
    multiplas: [
      { comando: 'O Comandante-Geral da PMMA deve apresentar o Plano de Comando em até:', certa: '60 dias da nomeação.', erradas: [['15 dias da nomeação.', 'Prazo não previsto.'], ['180 dias da posse do Governador.', 'O marco é a nomeação do Comandante.'], ['1 ano da nomeação.', 'Anual é o relatório de gestão, não o plano.'], ['90 dias do início do ano letivo.', 'A lei usa a data da nomeação.']], comentario: 'O plano traz objetivos e metas de comando.' },
      { comando: 'Na PMMA, as Diretorias e os Grandes Comandos são órgãos de:', certa: 'direção setorial.', erradas: [['direção geral.', 'A direção geral é Comando, Subcomando e Estado-Maior.'], ['assessoramento.', 'São Alto Comando, Ouvidoria e outros.'], ['execução.', 'São as unidades operacionais.'], ['apoio à saúde.', 'É outra categoria de órgão.']], comentario: 'A direção se divide em geral e setorial.' },
      { comando: 'Foi incluída pela Lei nº 12.898/2026, entre as competências do CBMMA:', certa: 'a terapia assistida com cães.', erradas: [['a perícia de incêndio.', 'Já constava da lei de 2015.'], ['o serviço de guarda-vidas.', 'Já constava da lei de 2015.'], ['a polícia judiciária.', 'Compete à Polícia Civil e, nos crimes militares, à autoridade militar.'], ['a fiscalização de trânsito urbano.', 'Não é a novidade da lei de 2026.']], comentario: 'O novo inciso XI prevê finalidade terapêutica, educativa, social e preventiva.' },
    ],
  },
  {
    aula: 'ma-lei-11390-incendio', disciplina: 'aph-incendio',
    fonte: ['Lei estadual nº 11.390/2020 (CBMMA)', 'https://cbm.ssp.ma.gov.br/wp-content/uploads/2021/03/REGULAMENTO-DE-SEGURANCA-CONTRA-INCENDIO-DO-ESTADO-DO-MARANHAO.pdf'],
    itens: [
      ['A edificação de uso exclusivamente unifamiliar está fora do regulamento de segurança contra incêndio do Maranhão.', 'C', 'É exclusão expressa do art. 4º, que também alcança a residência unifamiliar no pavimento superior.'],
      ['O CBMMA responde pela manutenção dos extintores das edificações que certificou.', 'E', 'A manutenção é dever do proprietário ou do usuário. A verificação do CBMMA é visual e por amostragem.'],
      ['A mudança de uso de um imóvel exige observar as medidas de segurança contra incêndio.', 'C', 'O regulamento também se aplica a construção, reforma, ampliação de área, aumento de altura e regularização.'],
      ['O pagamento da multa dispensa o proprietário de corrigir a irregularidade.', 'E', 'A multa não afasta a obrigação de corrigir e pode se somar a outras sanções.'],
      ['Havendo risco de dano grave ou irreparável, a interdição pode ser exigida imediatamente.', 'C', 'A regra protege a vida. O contraditório vem depois.'],
      ['Eventos temporários podem ser regularizados até dez dias depois do encerramento.', 'E', 'As instalações temporárias devem estar regularizadas antes do evento.'],
      ['Para microempresas, a fiscalização deve ser prioritariamente orientadora.', 'C', 'O tratamento simplificado vale para ME, EPP e MEI, sem isentar do cumprimento.'],
    ],
    multiplas: [
      { comando: 'São sanções previstas no regulamento maranhense:', certa: 'advertência, multa, interdição e embargo.', erradas: [['advertência, prisão simples e multa.', 'Prisão é sanção penal.'], ['multa, demolição e cassação do alvará municipal.', 'Demolição e alvará não são sanções dessa lei.'], ['suspensão, demissão e multa.', 'Suspensão e demissão são penas de servidor.'], ['censura e aposentadoria compulsória.', 'São sanções de servidores, e não de edificações.']], comentario: 'Estão no art. 34, e a multa pode ser cumulada.' },
      { comando: 'O objetivo a que a lei dá prioridade é:', certa: 'proteger a vida dos ocupantes.', erradas: [['reduzir o seguro do imóvel.', 'Não é objetivo legal.'], ['aumentar a arrecadação.', 'Não é objetivo legal.'], ['preservar os equipamentos.', 'O patrimônio é secundário diante da vida.'], ['punir o proprietário.', 'A sanção é meio, e não objetivo.']], comentario: 'O art. 2º também cita restringir a propagação e viabilizar as operações de emergência.' },
      { comando: 'Dimensionar as medidas de segurança no projeto é responsabilidade do:', certa: 'responsável técnico.', erradas: [['brigadista.', 'Atua na prevenção e no primeiro combate.'], ['Corpo de Bombeiros.', 'Analisa e aprova o projeto, sem dimensioná-lo.'], ['inquilino.', 'Responde pelo uso e pela manutenção.'], ['síndico, sem apoio técnico.', 'O dimensionamento exige profissional habilitado.']], comentario: 'É o profissional habilitado que assina o projeto e a execução.' },
    ],
  },
];
