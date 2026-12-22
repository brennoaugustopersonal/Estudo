/**
 * Números do acervo usados na página de vendas e nos planos.
 * Ficam aqui, e não calculados, para a página inicial não baixar o banco de questões.
 * `numeros.test.ts` compara cada um com a base e falha se ela mudar.
 */
export const ACERVO = {
  questoesOficiais: 6424,
  questoesTreino: 8668,
  provasOficiais: 85,
  aulas: 608,
  leisIntegrais: 60,
  discursivas: 92,
  flashcards: 3664,
  carreiras: 189,
} as const;

export const numero = (n: number) => n.toLocaleString('pt-BR');
