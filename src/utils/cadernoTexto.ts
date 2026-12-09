import type { CadernoCompletoOficial } from '../types/autonomy';

export function normalizarTextoComparacao(texto: string) {
  return texto.replace(/\s+/g, ' ').trim().toLowerCase();
}

export function comandoCurtoQuestao(
  questao: CadernoCompletoOficial['questoes'][number],
  textoVinculado?: CadernoCompletoOficial['textosBase'][number]
) {
  const comando = comandoRevisaoCurtoQuestao(questao);
  if (!comando) return null;
  const comandoNormalizado = normalizarTextoComparacao(comando);
  const jaEstaNoTextoBase = textoVinculado?.paragrafos.some((paragrafo) => {
    const textoNormalizado = normalizarTextoComparacao(paragrafo);
    return textoNormalizado.includes(comandoNormalizado) || comandoNormalizado.includes(textoNormalizado);
  });
  return jaEstaNoTextoBase ? null : comando;
}

export function comandoRevisaoCurtoQuestao(questao: CadernoCompletoOficial['questoes'][number]) {
  const comando = questao.textoBase?.trim();
  if (!comando || comando.length > 1000) return null;
  return comando;
}
