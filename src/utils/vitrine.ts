import type { Concurso } from '../types';

/** Resumo do catálogo mostrado na página de vendas: total e nove carreiras por região. */
export function montarVitrine(concursos: Concurso[]) {
  const regioes = [...new Set(concursos.map((c) => c.regiao ?? 'Nacional'))];
  return Object.fromEntries(
    regioes.map((regiao) => {
      const daRegiao = concursos.filter((c) => (c.regiao ?? 'Nacional') === regiao);
      const carreiras = [...daRegiao]
        .sort((a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)) || a.sigla.localeCompare(b.sigla, 'pt-BR'))
        .slice(0, 9)
        .map(({ id, sigla, cargo, banca, uf, disciplinas }) => ({ id, sigla, cargo, banca, uf: uf ?? '', materias: disciplinas.length }));
      return [regiao, { total: daRegiao.length, carreiras }];
    })
  );
}
