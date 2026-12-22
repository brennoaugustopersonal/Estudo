import type { BateriaDeAula } from '../baterias';

const BNCC: [string, string] = ['Base Nacional Comum Curricular · Ensino Médio', 'https://basenacionalcomum.mec.gov.br/'];

export const BATERIAS_EXATAS: BateriaDeAula[] = [
  {
    aula: 'mat-basica-numeros-equacoes', disciplina: 'matematica-militar', fonte: BNCC,
    itens: [
      ['O mínimo múltiplo comum entre 12, 18 e 30 é 180.', 'C', '12 = 2²·3, 18 = 2·3² e 30 = 2·3·5. O MMC usa os maiores expoentes: 2²·3²·5 = 180.'],
      ['O máximo divisor comum entre 48 e 36 é 6.', 'E', '48 = 2⁴·3 e 36 = 2²·3². O MDC usa os menores expoentes comuns: 2²·3 = 12.'],
      ['A soma das raízes da equação x² − 7x + 10 = 0 é 7.', 'C', 'A soma é −b/a = 7 e o produto é c/a = 10. As raízes são 2 e 5.'],
      ['A equação x² + 4x + 5 = 0 tem duas raízes reais distintas.', 'E', 'O discriminante é 16 − 20 = −4. Com delta negativo, não há raiz real.'],
      ['Se 5 bombas esvaziam um tanque em 12 horas, 6 bombas iguais o esvaziam em 10 horas.', 'C', 'São grandezas inversas: 5 · 12 = 6 · t, logo t = 10.'],
      ['Uma viatura a 90 km/h percorre 25 metros por segundo.', 'C', 'De km/h para m/s, divide-se por 3,6: 90 / 3,6 = 25 m/s.'],
      ['A dízima 0,333... é um número irracional.', 'E', 'Toda dízima periódica é racional. Aqui, 0,333... = 1/3.'],
    ],
    multiplas: [
      { comando: 'Três sirenes tocam a cada 20, 30 e 45 minutos. Se tocaram juntas às 8h, voltarão a tocar juntas às:', certa: '11h.', erradas: [['9h30.', 'Noventa minutos não é múltiplo de 20.'], ['10h.', 'Cento e vinte minutos não é múltiplo de 45.'], ['12h.', 'É múltiplo de 20 e 30, mas 240 não é múltiplo de 45.'], ['13h.', 'Seriam 300 minutos, e o MMC é 180.']], comentario: 'O MMC de 20, 30 e 45 é 180 minutos, ou seja, 3 horas.' },
      { comando: 'Um pelotão tem 40 militares entre soldados e cabos. O número de soldados supera o de cabos em 16. O número de cabos é:', certa: '12.', erradas: [['16.', 'Esse é o valor da diferença.'], ['24.', 'Seriam 40 no total com diferença negativa.'], ['28.', 'Esse é o número de soldados.'], ['20.', 'Seria a divisão em partes iguais, sem a diferença de 16.']], comentario: 's + c = 40 e s − c = 16. Somando, s = 28; logo, c = 12.' },
      { comando: 'Dividindo 360 litros de combustível em partes diretamente proporcionais a 2, 3 e 4, a maior parte tem:', certa: '160 litros.', erradas: [['120 litros.', 'É a parte proporcional a 3.'], ['80 litros.', 'É a parte proporcional a 2.'], ['180 litros.', 'Metade do total não corresponde a 4/9.'], ['200 litros.', 'Passa da fração correta, que é 4/9 do total.']], comentario: 'A soma é 9 e cada parte vale 40 litros. A maior é 4 · 40 = 160.' },
    ],
  },
  {
    aula: 'mat-polinomios-complexos-analitica', disciplina: 'matematica-militar', fonte: BNCC,
    itens: [
      ['O resto da divisão de P(x) = x³ − 2x + 5 por x − 2 é 9.', 'C', 'Pelo teorema do resto, P(2) = 8 − 4 + 5 = 9.'],
      ['O número complexo i²⁰²⁶ é igual a −1.', 'C', '2026 dividido por 4 deixa resto 2, e i² = −1.'],
      ['O módulo do número complexo 3 − 4i é 7.', 'E', 'O módulo é a raiz da soma dos quadrados: √(9 + 16) = 5.'],
      ['A distância entre os pontos A(1, 2) e B(4, 6) é 5.', 'C', 'A distância vem do teorema de Pitágoras: √(3² + 4²) = √25 = 5.'],
      ['As retas y = 2x + 1 e y = −2x + 3 são perpendiculares.', 'E', 'O produto dos coeficientes angulares é −4. Seria perpendicular se o produto fosse −1.'],
      ['Se um polinômio de coeficientes reais tem a raiz 2 + i, também tem a raiz 2 − i.', 'C', 'Raízes complexas de polinômios com coeficientes reais aparecem aos pares conjugados.'],
      ['A equação x² + y² − 6x + 4y − 12 = 0 representa uma circunferência de raio 5.', 'C', 'Completando quadrados: (x − 3)² + (y + 2)² = 12 + 9 + 4 = 25.'],
    ],
    multiplas: [
      { comando: 'A reta que passa pelos pontos (0, 3) e (2, 7) tem equação:', certa: 'y = 2x + 3.', erradas: [['y = 3x + 2.', 'Troca o coeficiente angular pelo linear.'], ['y = 4x + 3.', 'Usou a variação de y sem dividir por 2.'], ['y = −2x + 3.', 'O sinal da inclinação está invertido.'], ['y = 2x − 3.', 'O coeficiente linear é +3, pois a reta passa em (0, 3).']], comentario: 'm = (7 − 3)/(2 − 0) = 2, e a reta corta o eixo y em 3.' },
      { comando: 'O produto (2 + 3i)(1 − i) é igual a:', certa: '5 + i.', erradas: [['2 − 3i.', 'Multiplicou só as partes correspondentes.'], ['−1 + i.', 'Tratou −3i² como −3.'], ['5 − i.', 'Errou o sinal da parte imaginária.'], ['2 + i.', 'Falta somar o termo −3i², que vale 3.']], comentario: 'Como i² = −1, temos 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i.' },
      { comando: 'As raízes de x³ − 6x² + 11x − 6 = 0 são 1, 2 e 3. A soma dos produtos das raízes, tomadas duas a duas, é:', certa: '11.', erradas: [['6.', 'É a soma e também o produto das três raízes.'], ['−11.', 'Pelas relações de Girard, o sinal é positivo.'], ['5.', 'Faltou uma das parcelas.'], ['−6.', 'É o termo independente, e não o coeficiente de x.']], comentario: '1·2 + 1·3 + 2·3 = 11, igual a c/a nas relações de Girard.' },
    ],
  },
  {
    aula: 'fis-optica-ondas', disciplina: 'fisica-militar', fonte: BNCC,
    itens: [
      ['Na reflexão, o ângulo de incidência é igual ao ângulo de reflexão, medidos em relação à normal.', 'C', 'É a segunda lei da reflexão. Os dois ângulos são medidos a partir da normal.'],
      ['A luz, ao passar do ar para a água, aumenta de velocidade.', 'E', 'O índice de refração da água é maior, e por isso a velocidade diminui.'],
      ['Uma onda de frequência 5 Hz e comprimento de onda 2 m se propaga a 10 m/s.', 'C', 'Pela equação fundamental da ondulatória, v = λ · f = 2 · 5 = 10 m/s.'],
      ['O som se propaga no vácuo, embora mais devagar que no ar.', 'E', 'O som é onda mecânica e precisa de meio material.'],
      ['Na refração, a frequência da onda não se altera.', 'C', 'Mudam a velocidade e o comprimento de onda. A frequência depende da fonte.'],
      ['Uma lente divergente forma, de um objeto real, imagem sempre virtual, direita e menor.', 'C', 'Por espalhar os raios de luz, é usada na correção da miopia.'],
      ['A sirene de uma viatura que se afasta parece mais aguda ao observador parado.', 'E', 'Ao se afastar, a frequência percebida diminui e o som parece mais grave. É o efeito Doppler.'],
    ],
    multiplas: [
      { comando: 'A lente indicada para corrigir a hipermetropia é a:', certa: 'convergente.', erradas: [['divergente.', 'Corrige a miopia.'], ['cilíndrica.', 'Corrige o astigmatismo.'], ['plana.', 'Não altera a convergência da luz.'], ['bifocal, em qualquer caso.', 'É usada quando há correção para longe e para perto.']], comentario: 'Na hipermetropia, a imagem se forma atrás da retina, e a lente convergente a aproxima.' },
      { comando: 'O fenômeno que permite guiar a luz por uma fibra óptica é a:', certa: 'reflexão total.', erradas: [['difração.', 'Difração é o contorno de obstáculos.'], ['interferência.', 'É a superposição de ondas.'], ['dispersão.', 'É a separação das cores.'], ['refração sem desvio.', 'A fibra depende de a luz não sair do núcleo.']], comentario: 'Ocorre quando a luz vai do meio mais refringente para o menos refringente com ângulo maior que o limite.' },
      { comando: 'Um objeto está a 30 cm de um espelho plano. A distância entre o objeto e sua imagem é de:', certa: '60 cm.', erradas: [['30 cm.', 'É a distância do objeto ao espelho.'], ['15 cm.', 'A imagem não se forma na metade do caminho.'], ['90 cm.', 'Somou a distância três vezes.'], ['45 cm.', 'A imagem fica à mesma distância do espelho que o objeto.']], comentario: 'A imagem fica 30 cm atrás do espelho: 30 + 30 = 60 cm.' },
    ],
  },
  {
    aula: 'fis-eletromagnetismo', disciplina: 'fisica-militar', fonte: BNCC,
    itens: [
      ['Um resistor de 20 Ω ligado a 220 V é percorrido por corrente de 11 A.', 'C', 'Pela primeira lei de Ohm, i = U/R = 220/20 = 11 A.'],
      ['Dois resistores de 6 Ω em paralelo equivalem a um resistor de 12 Ω.', 'E', 'Em paralelo, dois iguais dão a metade: 3 Ω. Em série é que somam 12 Ω.'],
      ['Se a distância entre duas cargas dobra, a força elétrica entre elas cai para um quarto.', 'C', 'Pela Lei de Coulomb, a força varia com o inverso do quadrado da distância.'],
      ['Um chuveiro de 5.500 W ligado por 30 minutos consome 2,75 kWh.', 'C', 'Energia é potência vezes tempo: 5,5 kW · 0,5 h = 2,75 kWh.'],
      ['Ao quebrar um ímã ao meio, obtém-se um polo norte e um polo sul isolados.', 'E', 'Cada pedaço vira um novo ímã com os dois polos.'],
      ['O transformador comum funciona com corrente contínua constante.', 'E', 'Ele depende da variação do fluxo magnético, obtida com corrente alternada.'],
      ['Em um circuito em série, a corrente é a mesma em todos os resistores.', 'C', 'Em série, o que se divide é a tensão. Em paralelo, a tensão é igual e a corrente se divide.'],
    ],
    multiplas: [
      { comando: 'Uma bateria de 12 V alimenta dois resistores em série, de 2 Ω e 4 Ω. A tensão no resistor de 4 Ω é de:', certa: '8 V.', erradas: [['4 V.', 'É a tensão no resistor de 2 Ω.'], ['6 V.', 'Só seria metade se os resistores fossem iguais.'], ['12 V.', 'É a tensão total.'], ['2 V.', 'Esse número é a corrente, em ampères.']], comentario: 'A corrente é 12/6 = 2 A. No resistor de 4 Ω, U = 4 · 2 = 8 V.' },
      { comando: 'O aparelho que protege a pessoa contra choque ao detectar fuga de corrente é o:', certa: 'dispositivo diferencial residual (DR).', erradas: [['disjuntor termomagnético.', 'Protege a instalação contra sobrecarga e curto.'], ['transformador.', 'Altera a tensão.'], ['fusível.', 'Interrompe a sobrecorrente, sem detectar fuga pequena.'], ['resistor de aterramento.', 'O aterramento desvia a corrente, mas não a interrompe.']], comentario: 'O DR compara a corrente que entra com a que sai e desliga quando há diferença.' },
      { comando: 'A geração de energia em uma usina hidrelétrica se baseia na:', certa: 'indução eletromagnética.', erradas: [['eletrólise.', 'É reação química provocada por corrente.'], ['eletrização por atrito.', 'Produz cargas estáticas.'], ['emissão termiônica.', 'É a liberação de elétrons por aquecimento.'], ['combustão do vapor.', 'É a base das termelétricas, e nem nelas é o vapor que queima.']], comentario: 'O giro do rotor varia o fluxo magnético nas espiras e induz tensão, como descreve a Lei de Faraday.' },
    ],
  },
  {
    aula: 'qui-atomistica-tabela-ligacoes', disciplina: 'quimica-militar', fonte: BNCC,
    itens: [
      ['O número atômico corresponde à quantidade de prótons do núcleo.', 'C', 'É ele que identifica o elemento químico.'],
      ['Isótopos têm o mesmo número de massa e números atômicos diferentes.', 'E', 'Isótopos têm o mesmo número atômico e massas diferentes. A descrição é de isóbaros.'],
      ['O átomo com Z = 11 e A = 23 tem 12 nêutrons.', 'C', 'O número de nêutrons é N = A − Z = 23 − 11 = 12.'],
      ['Na ligação iônica, os átomos compartilham pares de elétrons.', 'E', 'O compartilhamento é da ligação covalente. Na iônica há transferência de elétrons.'],
      ['O raio atômico aumenta de cima para baixo em um grupo da tabela periódica.', 'C', 'A cada período, há mais uma camada eletrônica.'],
      ['O modelo de Rutherford propôs um núcleo pequeno, denso e positivo.', 'C', 'Ele concluiu isso pelo desvio de partículas alfa em uma lâmina de ouro.'],
      ['Os gases nobres são muito reativos por terem a última camada incompleta.', 'E', 'São pouco reativos porque a camada de valência está completa.'],
    ],
    multiplas: [
      { comando: 'O cloreto de sódio conduz corrente elétrica quando está:', certa: 'fundido ou dissolvido em água.', erradas: [['sólido, em qualquer temperatura.', 'No sólido, os íons estão presos no retículo.'], ['gasoso, à temperatura ambiente.', 'Nessa temperatura ele é sólido.'], ['misturado com óleo.', 'O sal não se dissocia em óleo.'], ['sólido e finamente moído.', 'Moer não liberta os íons do retículo.']], comentario: 'É preciso haver íons livres para transportar carga.' },
      { comando: 'A propriedade que mede a tendência do átomo de atrair elétrons em uma ligação é a:', certa: 'eletronegatividade.', erradas: [['energia de ionização.', 'É a energia para retirar um elétron.'], ['densidade.', 'É a relação entre massa e volume.'], ['eletropositividade.', 'É a tendência de ceder elétrons.'], ['massa atômica.', 'Não mede atração de elétrons.']], comentario: 'O flúor é o elemento mais eletronegativo.' },
      { comando: 'O cátion Fe³⁺ (Z = 26) tem quantos elétrons?', certa: '23.', erradas: [['26.', 'É o número do átomo neutro.'], ['29.', 'Somou os três elétrons em vez de retirar.'], ['56.', 'É o número de massa do isótopo mais comum.'], ['3.', 'É o número de elétrons perdidos.']], comentario: 'O átomo neutro tem 26 elétrons e perdeu 3.' },
    ],
  },
  {
    aula: 'qui-termoquimica-cinetica-equilibrio', disciplina: 'quimica-militar', fonte: BNCC,
    itens: [
      ['Toda combustão é uma reação exotérmica.', 'C', 'A combustão libera calor, com ΔH negativo.'],
      ['O catalisador acelera a reação porque aumenta a energia de ativação.', 'E', 'Ele oferece um caminho com energia de ativação menor e não altera o ΔH.'],
      ['Triturar um sólido aumenta a velocidade da reação.', 'C', 'A superfície de contato cresce. É por isso que poeira combustível pode explodir.'],
      ['No equilíbrio químico, as reações direta e inversa param.', 'E', 'Elas continuam, com velocidades iguais. O equilíbrio é dinâmico.'],
      ['Uma solução de pH 3 é dez vezes mais ácida que uma de pH 4.', 'C', 'A escala é logarítmica: cada unidade multiplica por dez a concentração de H⁺.'],
      ['O aumento da temperatura desloca o equilíbrio no sentido da reação endotérmica.', 'C', 'Pelo princípio de Le Chatelier, o sistema consome parte do calor adicionado.'],
      ['Uma reação com ΔH positivo libera calor para o ambiente.', 'E', 'ΔH positivo indica reação endotérmica, que absorve calor.'],
    ],
    multiplas: [
      { comando: 'Na síntese da amônia, N₂ + 3H₂ ⇌ 2NH₃, o aumento da pressão:', certa: 'favorece a formação de amônia.', erradas: [['favorece a decomposição da amônia.', 'Do lado dos reagentes há mais mols de gás.'], ['não altera o equilíbrio.', 'Só não alteraria se o número de mols de gás fosse igual nos dois lados.'], ['aumenta a constante de equilíbrio.', 'A constante só muda com a temperatura.'], ['diminui a velocidade das duas reações.', 'Mais pressão em gases aumenta a frequência de colisões.']], comentario: 'São 4 mols de gás nos reagentes e 2 no produto. A pressão desloca para o lado de menor volume.' },
      { comando: 'Um alimento se conserva mais tempo na geladeira porque a baixa temperatura:', certa: 'reduz a velocidade das reações de decomposição.', erradas: [['mata todos os microrganismos.', 'O frio desacelera, mas não esteriliza.'], ['aumenta a energia de ativação.', 'Ela não depende da temperatura nesse modelo.'], ['torna as reações exotérmicas.', 'O sinal do ΔH não muda.'], ['elimina a água do alimento.', 'Refrigerar não desidrata por completo.']], comentario: 'Com menos energia cinética, há menos choques eficazes entre as moléculas.' },
      { comando: 'A queima de 1 mol de metano libera cerca de 890 kJ. A queima de 48 g de metano (massa molar 16 g/mol) libera:', certa: '2.670 kJ.', erradas: [['890 kJ.', 'É o valor para 1 mol.'], ['1.780 kJ.', 'Seria o valor para 2 mols.'], ['42.720 kJ.', 'Multiplicou pela massa em gramas.'], ['300 kJ.', 'O calor aumenta com a quantidade queimada.']], comentario: 'A massa molar do metano é 16 g/mol, então 48 g são 3 mols: 3 · 890 = 2.670 kJ.' },
    ],
  },
];
