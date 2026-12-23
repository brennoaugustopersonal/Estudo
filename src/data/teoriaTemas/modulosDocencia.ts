import { AULA_EF_SOCIOEDUCACAO } from './humanasSocioeducativo';
import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { AULAS_ARTE, AULAS_EDUCACAO_FISICA } from './arteEducacaoFisica';
import { AULAS_FILOSOFIA, AULAS_SOCIOLOGIA } from './filosofiaSociologia';
import { AULAS_BRAILLE, AULAS_LIBRAS } from './librasBraille';
import { AULAS_INGLES_DOCENCIA } from './linguasMatematicaDocencia';

/** Matérias que só entraram com os cargos de professor da SEDUC. */
export const MODULOS_DOCENCIA: ModuloDisciplinaTeoria[] = [
  {
    id: 'arte-ensino',
    nome: 'Arte e Ensino de Arte',
    sigla: 'ARTE',
    concursosAlvo: [],
    descricao: 'Abordagem triangular, história da arte, arte brasileira, música, dança, teatro, audiovisual e cultura popular.',
    topicos: AULAS_ARTE,
  },
  {
    id: 'educacao-fisica-escolar',
    nome: 'Educação Física Escolar',
    sigla: 'ED-FÍSICA',
    concursosAlvo: [],
    descricao: 'Cultura corporal, esportes, jogos, danças, lutas, saúde, biomecânica, aprendizagem motora e inclusão.',
    topicos: [...AULAS_EDUCACAO_FISICA, AULA_EF_SOCIOEDUCACAO],
  },
  {
    id: 'filosofia-ensino',
    nome: 'Filosofia',
    sigla: 'FILOSOFIA',
    concursosAlvo: [],
    descricao: 'Do mito à razão, conhecimento, ciência, ética, política, estética, linguagem, existência e ensino de Filosofia.',
    topicos: AULAS_FILOSOFIA,
  },
  {
    id: 'sociologia-ensino',
    nome: 'Sociologia e Antropologia',
    sigla: 'SOCIOLOGIA',
    concursosAlvo: [],
    descricao: 'Clássicos, pesquisa social, cultura, desigualdade, movimentos sociais, trabalho, globalização e Sociologia no Brasil.',
    topicos: AULAS_SOCIOLOGIA,
  },
  {
    id: 'libras-educacao-surdos',
    nome: 'Libras e Educação de Surdos',
    sigla: 'LIBRAS',
    concursosAlvo: [],
    descricao: 'Linguística da Libras, cultura surda, legislação, ensino como primeira e segunda língua, tradução e interpretação.',
    topicos: AULAS_LIBRAS,
  },
  {
    id: 'braille-deficiencia-visual',
    nome: 'Sistema Braille e Deficiência Visual',
    sigla: 'BRAILLE',
    concursosAlvo: [],
    descricao: 'Sinais, normas de transcrição e revisão, produção e impressão, tecnologia e direitos da pessoa com deficiência visual.',
    topicos: AULAS_BRAILLE,
  },
  {
    id: 'lingua-inglesa-docencia',
    nome: 'Língua Inglesa: Gramática, Leitura e Ensino',
    sigla: 'INGLÊS',
    concursosAlvo: [],
    descricao: 'Tempos verbais, modais, voz passiva, relativas, comparativos, conectivos, estratégias de leitura e metodologias de ensino.',
    topicos: AULAS_INGLES_DOCENCIA,
  },
];
