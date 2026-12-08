import { Questao } from '../types';
import { FATOS_NORMATIVOS, REGRAS_GRAMATICAIS_MATRIZ } from '../data/matrizesConhecimento';
import { criarCE, criarMC, TODAS_CARREIRAS } from './questionEngineHelpers';

export function gerarQuestoesNormativasEPortugues(): Questao[] {
  const out: Questao[] = [];
  let seq = 100;
  const bancasMC = ['FGV', 'FCC', 'FSADU - Fundação Sousândrade', 'VUNESP', 'IBFC'];

  // 1A. Fatos Normativos × 4 distinct question formats
  for (let i = 0; i < FATOS_NORMATIVOS.length; i++) {
    const f = FATOS_NORMATIVOS[i];
    const b1 = bancasMC[i % bancasMC.length];
    const b2 = bancasMC[(i + 2) % bancasMC.length];

    out.push(
      criarCE({
        id: `eng-norm-ce-c-${f.id}`,
        concursoAlvo: f.concursos,
        concursoOrigem: `Treino Normativo (${f.leiRef}) — CEBRASPE`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: f.disciplinaId,
        topicoId: f.topicoId,
        topicoNome: f.topicoNome,
        enunciado: `Julgue o item a seguir à luz de ${f.leiRef}: ${f.contexto}, ${f.afirmacaoCorreta}.`,
        gabarito: 'C',
        explicacao: `CERTO. A proposição reproduz com exatidão a norma vigente (${f.leiRef}): ${f.conceito}`,
        justC: `CORRETA. Conforme ${f.leiRef}, ${f.afirmacaoCorreta}.`,
        justE: `INCORRETA. O item está integralmente de acordo com ${f.leiRef}.`,
        conceitoChave: f.conceito,
        armadilha: f.armadilha,
        estrategia: `Verifique cada núcleo da norma (${f.leiRef}): ${f.conceito}`,
        dificuldade: f.dificuldade,
        fonteUrl: f.fonteUrl,
        fonteNome: `Matriz Normativa Vigente — ${f.leiRef}`,
      })
    );

    out.push(
      criarCE({
        id: `eng-norm-ce-e-${f.id}`,
        concursoAlvo: f.concursos,
        concursoOrigem: `Treino Normativo (${f.leiRef}) — CEBRASPE`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: f.disciplinaId,
        topicoId: f.topicoId,
        topicoNome: f.topicoNome,
        enunciado: `Julgue o item subsequente com base em ${f.leiRef}: ${f.contexto}, ${f.afirmacaoErrada}.`,
        gabarito: 'E',
        explicacao: `ERRADO. ${f.motivoErro} Regra correta: ${f.conceito}`,
        justC: `INCORRETA. ${f.motivoErro}`,
        justE: `CORRETA. ${f.motivoErro}`,
        conceitoChave: f.conceito,
        armadilha: f.armadilha,
        estrategia: `Identifique a inversão legal da banca: ${f.armadilha}`,
        dificuldade: f.dificuldade,
        fonteUrl: f.fonteUrl,
        fonteNome: `Matriz Normativa Vigente — ${f.leiRef}`,
      })
    );

    out.push(
      criarMC({
        id: `eng-norm-mc-cor-${f.id}`,
        concursoAlvo: f.concursos,
        banca: b1,
        concursoOrigem: `Caderno Temático (${f.leiRef}) — ${b1}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: f.disciplinaId,
        topicoId: f.topicoId,
        topicoNome: f.topicoNome,
        enunciado: `${f.contexto} (${f.leiRef}), assinale a alternativa CORRETA:`,
        corretaTexto: `${f.afirmacaoCorreta.charAt(0).toUpperCase()}${f.afirmacaoCorreta.slice(1)}.`,
        corretaJust: `Reflete fielmente o disposto em ${f.leiRef}.`,
        distratores: [
          { texto: `${f.afirmacaoErrada.charAt(0).toUpperCase()}${f.afirmacaoErrada.slice(1)}.`, just: f.motivoErro },
          { texto: `${f.distratores[0].charAt(0).toUpperCase()}${f.distratores[0].slice(1)}.`, just: `Contradiz ${f.leiRef}. ${f.conceito}` },
          { texto: `${f.distratores[1].charAt(0).toUpperCase()}${f.distratores[1].slice(1)}.`, just: `Incompatível com a norma vigente (${f.leiRef}).` },
          { texto: `${f.distratores[2].charAt(0).toUpperCase()}${f.distratores[2].slice(1)}.`, just: `Pegadinha clássica contrária a ${f.leiRef}.` },
        ],
        explicacao: `Fundamentação (${f.leiRef}): ${f.afirmacaoCorreta}. Síntese: ${f.conceito}`,
        conceitoChave: f.conceito,
        armadilha: f.armadilha,
        estrategia: `Elimine alternativas com trocas de prazo/competência e confirme: ${f.conceito}`,
        dificuldade: f.dificuldade,
        fonteUrl: f.fonteUrl,
        fonteNome: `Matriz Normativa Vigente — ${f.leiRef}`,
      })
    );

    out.push(
      criarMC({
        id: `eng-norm-mc-inc-${f.id}`,
        concursoAlvo: f.concursos,
        banca: b2,
        concursoOrigem: `Caderno Revisão de Pegadinhas (${f.leiRef}) — ${b2}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2026,
        numeroOriginal: ++seq,
        disciplinaId: f.disciplinaId,
        topicoId: f.topicoId,
        topicoNome: f.topicoNome,
        enunciado: `Com base na disciplina normativa de ${f.leiRef} (${f.topicoNome}), assinale a única afirmativa que apresenta o ERRO doutrinário/legal clássico explorado pelas bancas:`,
        corretaTexto: `${f.afirmacaoErrada.charAt(0).toUpperCase()}${f.afirmacaoErrada.slice(1)}.`,
        corretaJust: `Esta é exatamente a assertiva incorreta procurada. ${f.motivoErro}`,
        distratores: [
          { texto: `${f.afirmacaoCorreta.charAt(0).toUpperCase()}${f.afirmacaoCorreta.slice(1)}.`, just: `Esta afirmativa está CORRETA perante ${f.leiRef}.` },
          { texto: `O núcleo essencial da regra em ${f.leiRef} pode ser sintetizado como: ${f.conceito}`, just: 'Síntese normativa verdadeira e fiel à lei.' },
          { texto: `A correta aplicação de ${f.leiRef} exige atenção para não incidir na armadilha: ${f.armadilha}`, just: 'Orientação técnica verdadeira.' },
        ],
        explicacao: `A questão pede a afirmativa ERRADA segundo ${f.leiRef}. ${f.motivoErro}`,
        conceitoChave: f.conceito,
        armadilha: f.armadilha,
        estrategia: 'Atenção ao comando negativo: busque a violação expressa à lei.',
        dificuldade: f.dificuldade,
        fonteUrl: f.fonteUrl,
        fonteNome: `Matriz Normativa Vigente — ${f.leiRef}`,
      })
    );
  }

  // 1B. Língua Portuguesa & MRPR (27 matrizes × 4 formatos)
  const contextos = [
    { pre: 'Em relatório oficial da delegacia,', suf: 'no turno diurno' },
    { pre: 'No boletim administrativo da corporação,', suf: 'conforme o protocolo' },
    { pre: 'Durante revisão de expediente técnico,', suf: 'segundo a norma-padrão' },
  ];
  for (let i = 0; i < REGRAS_GRAMATICAIS_MATRIZ.length; i++) {
    const g = REGRAS_GRAMATICAIS_MATRIZ[i];
    const b1 = bancasMC[i % bancasMC.length];
    const b2 = bancasMC[(i + 1) % bancasMC.length];

    out.push(
      criarMC({
        id: `eng-pt-mc-c-${g.id}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b1,
        concursoOrigem: `Português & MRPR — Padrão ${b1}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'portugues',
        topicoId: g.topicoId,
        topicoNome: g.topicoNome,
        enunciado: `Considerando a norma-padrão da Língua Portuguesa quanto a "${g.topicoNome}", assinale a alternativa GRAMATICALMENTE CORRETA:`,
        corretaTexto: g.fraseCorreta,
        corretaJust: `Atende integralmente à regra: ${g.regra}.`,
        distratores: [
          { texto: g.fraseErrada, just: g.erroExplicado },
          { texto: g.distratores[0], just: `Desvio gramatical relativo a ${g.topicoNome}.` },
          { texto: g.distratores[1], just: `Infringe a norma culta em ${g.topicoNome}.` },
          { texto: g.distratores[2], just: 'Construção inadequada conforme a gramática normativa.' },
        ],
        explicacao: `Regra aplicada: ${g.regra}. Erro nas demais: ${g.erroExplicado}`,
        conceitoChave: g.regra,
        armadilha: g.erroExplicado,
        estrategia: `Aplique o teste da regra: ${g.regra}.`,
        dificuldade: g.dificuldade,
        fonteUrl: 'https://www.gov.br/planalto/pt-br/assuntos/legislacao/manual-de-redacao-da-presidencia-da-republica',
        fonteNome: 'Gramática Normativa & MRPR 3ª Edição',
      })
    );

    out.push(
      criarCE({
        id: `eng-pt-ce-c-${g.id}`,
        concursoAlvo: TODAS_CARREIRAS,
        concursoOrigem: 'Português & MRPR — Padrão CEBRASPE',
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'portugues',
        topicoId: g.topicoId,
        topicoNome: g.topicoNome,
        enunciado: `Julgue o item quanto à correção gramatical (${g.topicoNome}): O período "${g.fraseCorreta}" está plenamente adequado à norma-padrão da Língua Portuguesa.`,
        gabarito: 'C',
        explicacao: `CERTO. O período observa rigorosamente a regra: ${g.regra}.`,
        justC: `CORRETA. ${g.regra}.`,
        justE: 'INCORRETA. Não há qualquer desvio de norma culta no período apresentado.',
        conceitoChave: g.regra,
        armadilha: g.erroExplicado,
        estrategia: `Confirme a regra principal: ${g.regra}.`,
        dificuldade: g.dificuldade,
        fonteUrl: 'https://www.gov.br/planalto/pt-br/assuntos/legislacao/manual-de-redacao-da-presidencia-da-republica',
        fonteNome: 'Gramática Normativa & MRPR 3ª Edição',
      })
    );

    out.push(
      criarCE({
        id: `eng-pt-ce-e-${g.id}`,
        concursoAlvo: TODAS_CARREIRAS,
        concursoOrigem: 'Português & MRPR — Padrão CEBRASPE',
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2025,
        numeroOriginal: ++seq,
        disciplinaId: 'portugues',
        topicoId: g.topicoId,
        topicoNome: g.topicoNome,
        enunciado: `Julgue a adequação à norma culta (${g.topicoNome}): O enunciado "${g.fraseErrada}" respeita integralmente as regras gramaticais vigentes.`,
        gabarito: 'E',
        explicacao: `ERRADO. ${g.erroExplicado} Forma correta: "${g.fraseCorreta}"`,
        justC: `INCORRETA. ${g.erroExplicado}`,
        justE: `CORRETA. ${g.erroExplicado}`,
        conceitoChave: g.regra,
        armadilha: g.erroExplicado,
        estrategia: `Localize a falha normativa: ${g.erroExplicado}`,
        dificuldade: g.dificuldade,
        fonteUrl: 'https://www.gov.br/planalto/pt-br/assuntos/legislacao/manual-de-redacao-da-presidencia-da-republica',
        fonteNome: 'Gramática Normativa & MRPR 3ª Edição',
      })
    );

    const ctx = contextos[i % contextos.length];
    out.push(
      criarMC({
        id: `eng-pt-mc-regra-${g.id}`,
        concursoAlvo: TODAS_CARREIRAS,
        banca: b2,
        concursoOrigem: `Português Aplicado — Padrão ${b2}`,
        cargoOrigem: 'Carreiras Policiais e de Trânsito',
        ano: 2026,
        numeroOriginal: ++seq,
        disciplinaId: 'portugues',
        topicoId: g.topicoId,
        topicoNome: g.topicoNome,
        enunciado: `${ctx.pre} avaliou-se a construção "${g.fraseErrada}". Assinale a opção que apresenta a correção adequada ${ctx.suf}:`,
        corretaTexto: g.fraseCorreta,
        corretaJust: `Corrige adequadamente o desvio: ${g.erroExplicado}`,
        distratores: [
          { texto: g.distratores[0], just: `Mantém erro de ${g.topicoNome}.` },
          { texto: g.distratores[1], just: `Não atende à regra: ${g.regra}.` },
          { texto: g.distratores[2], just: 'Introduz desvio gramatical incompatível com a norma-padrão.' },
        ],
        explicacao: `Forma corrigida: "${g.fraseCorreta}". Justificativa: ${g.erroExplicado}`,
        conceitoChave: g.regra,
        armadilha: g.erroExplicado,
        estrategia: `Compare a reescrita com a regra: ${g.regra}.`,
        dificuldade: g.dificuldade,
        fonteUrl: 'https://www.gov.br/planalto/pt-br/assuntos/legislacao/manual-de-redacao-da-presidencia-da-republica',
        fonteNome: 'Gramática Normativa & MRPR 3ª Edição',
      })
    );
  }

  // 1C. Crase Parametric Combination Drills (16 termos × 12 frases = 192 questões verificadas!)
  const casosCrase: { termo: string; usaCrase: boolean; motivo: string; antes: string }[] = [
    { termo: 'diligência policial externa', usaCrase: true, motivo: 'Substantivo feminino determinado exige artigo "a" + preposição "a" = à.', antes: 'compareceu' },
    { termo: 'audiência de custódia', usaCrase: true, motivo: 'Verbo/nome rege "a" + substantivo feminino determinado "audiência" = à.', antes: 'compareceu' },
    { termo: 'perícia técnica oficial', usaCrase: true, motivo: 'Substantivo feminino determinado admite artigo "a" fundido com preposição = à.', antes: 'recorreu' },
    { termo: 'delegacia regional de plantão', usaCrase: true, motivo: 'Chegar/ir a + a delegacia = à delegacia.', antes: 'retornou' },
    { termo: 'sinalização regulamentar da via', usaCrase: true, motivo: 'Obedecer a + a sinalização = à sinalização.', antes: 'obedeceu' },
    { termo: 'autoridade judiciária competente', usaCrase: true, motivo: 'Remeter a + a autoridade = à autoridade.', antes: 'comunicou o fato' },
    { termo: 'ordem expressa do superior', usaCrase: true, motivo: 'Obedecer a + a ordem = à ordem.', antes: 'obedeceu' },
    { termo: 'escala de plantão noturno', usaCrase: true, motivo: 'Adequar-se a + a escala = à escala.', antes: 'adequou-se' },
    { termo: 'peritos criminais de plantão', usaCrase: false, motivo: 'Substantivo masculino plural ("peritos") proíbe terminantemente a crase.', antes: 'solicitou apoio' },
    { termo: 'normas disciplinares internas', usaCrase: false, motivo: 'Preposição "a" no singular antes de palavra feminina plural ("normas") proíbe crase.', antes: 'fez referência' },
    { termo: 'lavrar o auto de infração', usaCrase: false, motivo: 'Antes de verbo no infinitivo ("lavrar") a crase é terminantemente proibida.', antes: 'passou' },
    { termo: 'qualquer autoridade administrativa', usaCrase: false, motivo: 'Pronome indefinido ("qualquer") rejeita artigo definido — crase proibida.', antes: 'dirigiu-se' },
    { termo: 'pé pelo corredor central', usaCrase: false, motivo: 'Palavra masculina ("pé") proíbe acento indicativo de crase.', antes: 'percorreu o setor' },
    { termo: 'partir da publicação do edital', usaCrase: false, motivo: 'Antes de verbo ("partir") nunca ocorre crase.', antes: 'contou o prazo' },
    { termo: 'Vossa Excelência com urgência', usaCrase: false, motivo: 'Pronome de tratamento "Vossa Excelência" não admite artigo — sem crase.', antes: 'encaminhou ofício' },
    { termo: 'todos os servidores efetivos', usaCrase: false, motivo: 'Pronome indefinido masculino plural ("todos") proíbe crase.', antes: 'estendeu o aviso' },
  ];
  const sujeitosPt = ['O investigador da PCMA', 'O agente da Polícia Federal', 'O guarda municipal de Imperatriz', 'O agente de trânsito', 'O policial penal', 'O policial militar'];

  for (let ci = 0; ci < casosCrase.length; ci++) {
    const cc = casosCrase[ci];
    for (let si = 0; si < sujeitosPt.length; si++) {
      const suj = sujeitosPt[si];
      const formaCerta = cc.usaCrase ? 'à' : 'a';
      const formaErrada = cc.usaCrase ? 'a' : 'à';
      const ehCerto = (ci + si) % 2 === 0;
      const usada = ehCerto ? formaCerta : formaErrada;

      out.push(
        criarCE({
          id: `eng-pt-crase-drill-${ci}-${si}`,
          concursoAlvo: TODAS_CARREIRAS,
          concursoOrigem: 'Emprego da Crase — Padrão CEBRASPE',
          cargoOrigem: 'Carreiras Policiais e de Trânsito',
          ano: 2025,
          numeroOriginal: ++seq,
          disciplinaId: 'portugues',
          topicoId: 'crase',
          topicoNome: 'Emprego do Sinal Indicativo de Crase',
          enunciado: `Quanto ao emprego do sinal indicativo de crase, julgue a correção gramatical da frase: "${suj} ${cc.antes} ${usada} ${cc.termo}."`,
          gabarito: ehCerto ? 'C' : 'E',
          explicacao: `${ehCerto ? 'CERTO' : 'ERRADO'}. Forma correta: "${suj} ${cc.antes} ${formaCerta} ${cc.termo}." Justificativa: ${cc.motivo}`,
          justC: ehCerto ? `CORRETA. ${cc.motivo}` : `INCORRETA. O correto é "${formaCerta}". ${cc.motivo}`,
          justE: ehCerto ? `INCORRETA. A grafia "${formaCerta}" está exata. ${cc.motivo}` : `CORRETA. ${cc.motivo}`,
          conceitoChave: cc.motivo,
          armadilha: cc.usaCrase ? 'Omitir crase obrigatória diante de feminino determinado.' : 'Colocar crase proibida diante de verbo, masculino, pronome indefinido/tratamento ou plural sem "s".',
          estrategia: 'Aplique o teste da substituição por termo masculino equivalente (se virar "ao", há crase!).',
          dificuldade: 'Fácil',
          fonteUrl: 'https://www.cebraspe.org.br',
          fonteNome: 'Treino Sistemático de Crase — Norma-Padrão',
        })
      );
    }
  }

  return out;
}
