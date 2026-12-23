/**
 * Números do acervo usados na página de vendas e nos planos.
 * Ficam aqui, e não calculados, para a página inicial não baixar o banco de questões.
 * `numeros.test.ts` compara cada um com a base e falha se ela mudar.
 */
export const ACERVO = {
  questoesOficiais: 6469,
  questoesTreino: 9268,
  provasOficiais: 86,
  aulas: 659,
  leisIntegrais: 118,
  discursivas: 115,
  flashcards: 4006,
  carreiras: 230,
} as const;

export const numero = (n: number) => n.toLocaleString('pt-BR');
