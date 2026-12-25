import { TEORIA_COMPLETA_DATA } from './teoriaCompleta';
import { DIPLOMAS_COMENTADOS, refDoComentado } from '../utils/leiSecaAcervo';
import type { RefLei } from './leis/leisPorAula';
import { enriquecerTopicoTeoria } from '../utils/teoriaEnrichment';

export type CategoriaFlashcard = 'QUESTAO' | 'PEGADINHA' | 'MNEMONICO' | 'LEI_SECA';

export interface FlashcardEstudo {
  id: string;
  disciplinaId: string;
  disciplinaNome: string;
  /** Aula ou artigo de onde saiu o cartão. */
  assunto: string;
  categoria: CategoriaFlashcard;
  /** O que o aluno deve fazer com a frente. */
  comando: string;
  frente: string;
  verso: string;
  detalhe?: string;
  moduloId?: string;
  topicoId?: string;
  lei?: RefLei;
}

// Perguntas que só fazem sentido com as alternativas à vista.
const PRECISA_DAS_OPCOES = /^(?:não )?é (?!vedad|sempre)|^não deve|^pertence ao|^meta adequada|qual (?:conduta|regra|atitude)\b|\bqua(?:l|is) (?:item|dest[ae]s|dess[ae]s)\b|em qual frase|não (?:consta|integra)\b|assinale|alternativa|seguintes|abaixo|\bitens?\b|incorret|é correto|está correta|exceto/i;
const NOTA_DE_ERRO = /\s*\((?:ERRAD|INCORRET|FALS)[^)]*\)\.?\s*$/i;
// "(texto revogado!)", "(a lei exige superior a 4 anos!)": a observação contaria a resposta na frente do cartão.
const NOTA_QUE_ENTREGA = /\.?\s*\((?=[^()]*(?:!|revogad|é a regra|é proibid|na verdade|\berro\b|esquecer))[^()]*\)\.?\s*$|\s+Ess[ae] era a regra\b.*$/i;
const SEGUNDA_AFIRMACAO = /,? (?:ou|e) que .*$/;
const AFIRMACAO = /^(?:Dizer|Afirmar|Achar|Pensar|Acreditar|Supor|Considerar|Concluir|Sustentar) que /;
const DESCREVE_O_ERRO = /^(?:A banca|O Cebraspe|A FSADU|A FGV|A questão|A prova|Se )|^\p{Lu}[\p{L}-]*(?:ar|er|ir|or|[áêí]-l[oa]s?) /u;

const maiuscula = (t: string) => t.charAt(0).toLocaleUpperCase('pt-BR') + t.slice(1);
const semAspas = (t: string) => t.trim().replace(/^["“]([^"“”]+)["”]\.?$/, '$1');

type Conteudo = Pick<FlashcardEstudo, 'comando' | 'frente' | 'verso' | 'detalhe'>;

const SEM_CONTEUDO = new Set(['dizer', 'para', 'como', 'pela', 'pelo', 'essa', 'esse', 'isso', 'apenas', 'sempre', 'pode', 'deve', 'quando', 'sobre']);
const radicais = (t: string) =>
  new Set(
    (t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z0-9]{4,}/g) ?? [])
      .filter((p) => !SEM_CONTEUDO.has(p)).map((p) => p.slice(0, 5))
  );

export function cartaoDePegadinha(certo: string, pegadinha: string): Conteudo {
  const erro = pegadinha.replace(NOTA_DE_ERRO, '').replace(NOTA_QUE_ENTREGA, '').trim();
  const temIntroducao = AFIRMACAO.test(erro);
  // "Dizer que A ou que B" vira só A: o aluno julga uma afirmação por vez.
  const afirmacao = semAspas(temIntroducao ? maiuscula(erro.replace(AFIRMACAO, '').replace(SEGUNDA_AFIRMACAO, '')) : erro);
  const regra = radicais(certo);
  const emComum = [...radicais(afirmacao)].filter((r) => regra.has(r)).length;
  const descreveErro = !temIntroducao && DESCREVE_O_ERRO.test(erro);
  if (descreveErro && emComum >= 2 && erro.length >= 45) {
    return { comando: 'Por que isto está errado?', frente: erro, verso: certo };
  }
  // Frases como "Chamá-la de taxativa" só se entendem ao lado da regra: mostra a regra.
  return descreveErro || emComum < 2
    ? { comando: 'Certo ou errado?', frente: certo, verso: 'Certo.', detalhe: `Erro comum: ${afirmacao}` }
    : { comando: 'Certo ou errado?', frente: afirmacao, verso: `Errado. ${certo}` };
}

/** A mesma regra pelo avesso: em vez de julgar, o aluno lembra qual erro a prova costuma plantar. */
export function cartaoDoErroComum(certo: string, pegadinha: string): Conteudo {
  return { comando: 'Que erro a banca costuma plantar aqui?', frente: certo, verso: maiuscula(pegadinha.replace(NOTA_DE_ERRO, '').trim()) };
}

export function cartaoDeMacete(m: { sigla: string; significado: string; aplicacao: string }): Conteudo {
  const detalhe = m.aplicacao || undefined;
  // Sigla curta: o aluno lembra o conteúdo. Frase-resumo já traz a resposta, então fica no verso.
  return m.sigla.length <= 18 && !/[=:|·→]/.test(m.sigla)
    ? { comando: 'O que este macete resume?', frente: m.sigla, verso: m.significado, detalhe }
    : { comando: 'Qual macete ajuda a lembrar?', frente: m.significado, verso: m.sigla, detalhe };
}

/** Esconde o trecho grifado dentro da frase do artigo em que ele aparece. */
export function cartaoDeLei(texto: string, trecho: string, nota: string): Conteudo | null {
  const inicio = texto.indexOf(trecho);
  if (inicio < 0) return null;
  const fim = inicio + trecho.length;
  const antes = texto.slice(Math.max(0, inicio - 260), inicio);
  const depois = texto.slice(fim, fim + 180);
  // Corta no começo da frase quando couber; senão, no espaço mais próximo.
  const limites = [...antes.matchAll(/(?<!\b(?:arts?|incs?|n|\d+))[.;:]\s|\n/gi)].map((m) => m.index + m[0].length);
  const quebra = limites.filter((n) => n <= antes.length - 25).at(-1);
  const comeco = quebra !== undefined ? antes.slice(quebra)
    : inicio > 260 ? `…${antes.slice(antes.indexOf(' ') + 1)}` : antes;
  const fimFrase = depois.search(/(?<!\b(?:arts?|incs?|n|\d+))[.;](\s|$)/i);
  const resto = fimFrase >= 0 ? depois.slice(0, fimFrase + 1)
    : fim + 180 < texto.length ? `${depois.slice(0, depois.lastIndexOf(' '))}…` : depois;
  if (!(comeco + resto).trim().match(/\p{L}{3}/u)) return null;
  const frente = `${comeco}_____${resto}`.replaceAll(trecho, '_____');
  return { comando: 'Complete o texto da lei', frente, verso: trecho, detalhe: nota };
}

function construirBancoFlashcards(): FlashcardEstudo[] {
  const cards: FlashcardEstudo[] = [];
  const vistos = new Set<string>();
  const adicionar = (card: Omit<FlashcardEstudo, keyof Conteudo> & Conteudo) => {
    const frente = card.frente.trim();
    if (!frente || !card.verso.trim() || vistos.has(card.id) || vistos.has(frente)) return;
    vistos.add(card.id).add(frente);
    cards.push(card);
  };

  for (const modulo of TEORIA_COMPLETA_DATA) {
    for (const topico of modulo.topicos) {
      const enr = enriquecerTopicoTeoria(modulo, topico);
      const base = {
        disciplinaId: modulo.id,
        disciplinaNome: modulo.nome,
        assunto: topico.titulo,
        moduloId: modulo.id,
        topicoId: topico.id,
      };
      enr.miniQuizFixacao.forEach((q, i) => {
        if (PRECISA_DAS_OPCOES.test(q.pergunta)) return;
        adicionar({
          ...base, id: `fc-qz-${topico.id}-${i}`, categoria: 'QUESTAO', comando: 'Responda',
          frente: q.pergunta, verso: q.opcoes[q.corretaIndex], detalhe: q.explicacao || undefined,
        });
      });
      enr.pegadinhasComparadas.slice(0, 2).forEach((p, i) => {
        if (!p.certo || !p.pegadinha) return;
        const cartao = cartaoDePegadinha(p.certo, p.pegadinha);
        // Com "Certo" em quase todas, o aluno acertaria no chute: parte dos cartões pergunta o erro comum.
        // O tamanho do ID decide, para o cartão não mudar quando entram aulas novas.
        const conteudo = (i % 2 || topico.id.length % 3 === 0) && cartao.verso === 'Certo.' ? cartaoDoErroComum(p.certo, p.pegadinha) : cartao;
        adicionar({ ...base, id: `fc-pg-${topico.id}-${i}`, categoria: 'PEGADINHA', ...conteudo });
      });
      enr.mnemonicos.slice(0, 2).forEach((m, i) => {
        if (!m.sigla || !m.significado) return;
        adicionar({ ...base, id: `fc-mn-${topico.id}-${i}`, categoria: 'MNEMONICO', ...cartaoDeMacete(m) });
      });
    }
  }

  for (const diploma of DIPLOMAS_COMENTADOS) {
    for (const art of diploma.artigos) {
      art.grifos.slice(0, 2).forEach((grifo, i) => {
        const conteudo = cartaoDeLei(art.texto, grifo.trecho, grifo.nota);
        if (!conteudo) return;
        adicionar({
          ...conteudo,
          id: `fc-ls-${art.id}-${i}`,
          disciplinaId: `leiseca-${diploma.id}`,
          disciplinaNome: `Lei seca: ${diploma.sigla}`,
          assunto: `${art.numero} · ${art.epigrafe}`,
          categoria: 'LEI_SECA',
          lei: refDoComentado(diploma.id, art),
        });
      });
    }
  }

  return cards;
}

export const FLASHCARDS_BANCO: FlashcardEstudo[] = construirBancoFlashcards();
