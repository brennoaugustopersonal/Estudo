/**
 * Números do acervo usados na página de vendas e nos planos.
 * Ficam aqui, e não calculados, para a página inicial não baixar o banco de questões.
 * `numeros.test.ts` compara cada um com a base e falha se ela mudar.
 */
export const ACERVO = {
  questoesOficiais: 6349,
  questoesTreino: 4719,
  provasOficiais: 85,
  aulas: 261,
  leisIntegrais: 49,
  discursivas: 61,
  flashcards: 1583,
  carreiras: 151,
} as const;

export const numero = (n: number) => n.toLocaleString('pt-BR');
