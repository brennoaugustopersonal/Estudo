import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { QUESTOES_DATA } from '../data/questoes';
import { artigoLeiSecaCorrespondeBusca, resolverPresetQuestoesArtigo } from './leiSecaSearch';

describe('leiSecaSearch', () => {
  it('normaliza pontuação, ordinal e acentos para deep links de lei seca', () => {
    const diploma = DIPLOMAS_LEI_SECA.find((d) => d.id === 'leis-carreiras-militar-guarda-2026');
    assert.ok(diploma, 'diploma PM/GM ausente');

    const artigo14751 = diploma.artigos.find((a) => a.id === 'lei14751-art2-natureza');
    const artigo12896 = diploma.artigos.find((a) => a.id === 'lei12896-art1-3-subordinacao');
    assert.ok(artigo14751 && artigo12896, 'artigos novos ausentes');

    assert.equal(artigoLeiSecaCorrespondeBusca(artigo14751, 'Lei 14.751/2023'), true);
    assert.equal(artigoLeiSecaCorrespondeBusca(artigo12896, 'Lei 12.896/2026 Maranhão'), true);
  });

  it('resolve preset de questões para o tópico específico da lei, não para o banco amplo', () => {
    const diploma = DIPLOMAS_LEI_SECA.find((d) => d.id === 'leis-carreiras-militar-guarda-2026');
    assert.ok(diploma, 'diploma PM/GM ausente');
    const artigo = diploma.artigos.find((a) => a.id === 'lei14751-art2-natureza');
    assert.ok(artigo, 'artigo 14.751 ausente');

    const preset = resolverPresetQuestoesArtigo(artigo, QUESTOES_DATA, 'direito-militar');
    assert.equal(preset.disciplinaId, 'direito-militar');
    assert.equal(preset.busca, 'Lei Orgânica Nacional das PMs e CBMs');

    const termo = preset.busca!.toLowerCase();
    const relacionadas = QUESTOES_DATA.filter(
      (q) =>
        q.disciplinaId === 'direito-militar' &&
        `${q.enunciado} ${q.topicoNome} ${q.conceitoChave} ${q.concursoOrigem}`.toLowerCase().includes(termo)
    );
    assert.ok(relacionadas.length >= 4, `esperado núcleo específico, encontrado ${relacionadas.length}`);
    assert.ok(relacionadas.some((q) => q.id.startsWith('pmma26-lei14751-')));
  });
});
