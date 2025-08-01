export interface Summary {
  id: string;
  title: string;
  originalText: string;
  summary: string;
  summaryType: 'brief' | 'standard' | 'detailed';
  timestamp: Date;
  wordCount: {
    original: number;
    summary: number;
  };
  url?: string;
}

export interface SummaryRequest {
  text: string;
  type: 'brief' | 'standard' | 'detailed';
  url?: string;
}