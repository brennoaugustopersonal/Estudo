/**
 * Números do acervo usados na página de vendas e nos planos.
 * Ficam aqui, e não calculados, para a página inicial não baixar o banco de questões.
 * `numeros.test.ts` compara cada um com a base e falha se ela mudar.
 */
export const ACERVO = {
  questoesOficiais: 6664,
  questoesTreino: 8601,
  provasOficiais: 88,
  aulas: 680,
  leisIntegrais: 138,
  discursivas: 119,
  flashcards: 4141,
  carreiras: 231,
} as const;

export const numero = (n: number) => n.toLocaleString('pt-BR');
