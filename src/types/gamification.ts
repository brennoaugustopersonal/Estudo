export interface Medalha {
  id: string;
  titulo: string;
  descricao: string;
  icone: string;
  categoria: 'questoes' | 'aulas' | 'simulados' | 'revisao' | 'geral';
  desbloqueada: boolean;
  dataDesbloqueio?: string;
  progressoAtual: number;
  metaProgresso: number;
  xpRecompensa: number;
}

export interface NivelUsuario {
  nivel: number;
  titulo: string;
  xpAtual: number;
  xpMinimoNivelAtual: number;
  xpProximoNivel: number;
  progressoNivelPercentual: number;
}

export interface RegistroHistoricoXP {
  id: string;
  descricao: string;
  pontosXP: number;
  data: string;
  origem: 'QUESTAO' | 'LICAO' | 'SIMULADO' | 'REVISAO' | 'SM2' | 'MEDALHA' | 'DISCURSIVA';
}
