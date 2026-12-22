/**
 * Números do acervo usados na página de vendas e nos planos.
 * Ficam aqui, e não calculados, para a página inicial não baixar o banco de questões.
 * `numeros.test.ts` compara cada um com a base e falha se ela mudar.
 */
export const ACERVO = {
  questoesOficiais: 6424,
  questoesTreino: 6097,
  provasOficiais: 85,
  aulas: 358,
  leisIntegrais: 60,
  discursivas: 83,
  flashcards: 2160,
  carreiras: 160,
} as const;

export const numero = (n: number) => n.toLocaleString('pt-BR');
