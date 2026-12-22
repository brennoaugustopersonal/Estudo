import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { progressoDoEdital } from '../utils/progressoEdital';

export function useProgressoEdital() {
  const { concursoAtivo, editalVerticalizado, topicosEstudados, progressoLeiSeca } = useApp();
  const { artigosLidos } = progressoLeiSeca;
  return useMemo(
    () => progressoDoEdital(concursoAtivo, editalVerticalizado, topicosEstudados, artigosLidos),
    [concursoAtivo, editalVerticalizado, topicosEstudados, artigosLidos]
  );
}
