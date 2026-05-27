export type TabType = 'dashboard' | 'diagnostico' | 'irrigacao' | 'chat' | 'marketplace' | 'mapa' | 'relatorios' | 'gemeo' | 'projecto';

export interface DiagnosticResult {
  diagnostic: string;
  solution: string;
  confidenceScore: number;
}
