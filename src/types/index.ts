export interface AnalysisResult {
  sentiment: number;
  focus: 'Political' | 'Economic' | 'Social';
  tone: 'Sensationalist' | 'Objective';
  bias_score: number;
}

export interface Article {
  id: number;
  label: string;
  text: string;
  analysis: AnalysisResult | null;
}
