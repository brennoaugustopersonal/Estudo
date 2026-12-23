/**
 * Números do acervo usados na página de vendas e nos planos.
 * Ficam aqui, e não calculados, para a página inicial não baixar o banco de questões.
 * `numeros.test.ts` compara cada um com a base e falha se ela mudar.
 */
export const ACERVO = {
  questoesOficiais: 6469,
  questoesTreino: 9097,
  provasOficiais: 86,
  aulas: 645,
  leisIntegrais: 118,
  discursivas: 115,
  flashcards: 3918,
  carreiras: 230,
} as const;

export const numero = (n: number) => n.toLocaleString('pt-BR');
