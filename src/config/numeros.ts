/**
 * Números do acervo usados na página de vendas e nos planos.
 * Ficam aqui, e não calculados, para a página inicial não baixar o banco de questões.
 * `numeros.test.ts` compara cada um com a base e falha se ela mudar.
 */
export const ACERVO = {
  questoesOficiais: 6424,
  questoesTreino: 6936,
  provasOficiais: 85,
  aulas: 437,
  leisIntegrais: 60,
  discursivas: 83,
  flashcards: 2645,
  carreiras: 178,
} as const;

export const numero = (n: number) => n.toLocaleString('pt-BR');
