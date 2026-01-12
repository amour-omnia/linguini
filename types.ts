
export interface VerbBreakdown {
  original: string;
  conjugated: string;
  meaning: string;
  notes: string;
}

export interface NounBreakdown {
  word: string;
  meaning: string;
  gender: 'M' | 'F' | 'N/A';
}

export interface ConversationTurn {
  role: 'user' | 'assistant';
  content: string;
  translation?: string;
  responseIt?: string;
  responseEn?: string;
  verbs?: VerbBreakdown[];
  nouns?: NounBreakdown[];
  followUpIt?: string;
  followUpEn?: string;
  timestamp: number;
}

export interface ApiResponse {
  translatedText: string;
  response: {
    it: string;
    en: string;
  };
  breakdown: {
    verbs: VerbBreakdown[];
    nouns: NounBreakdown[];
  };
  followUp: {
    it: string;
    en: string;
  };
}
