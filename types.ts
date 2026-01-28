
export type QuestionType = 'choice' | 'scale' | 'text';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  category: string;
}

export interface UserAnswer {
  questionId: string;
  answer: string | number;
  confidence: number;
}

export interface AnalysisResult {
  biasProfile: {
    name: string;
    description: string;
    level: number; // 0-100
  }[];
  decisionStyle: {
    trait: string;
    score: number; // 0-10
  }[];
  contradictions: string[];
  framingInsights: string;
  blindSpots: {
    title: string;
    explanation: string;
    suggestion: string;
  }[];
  summary: string;
}

export enum AppState {
  LANDING = 'LANDING',
  QUESTIONNAIRE = 'QUESTIONNAIRE',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  HOW_IT_WORKS = 'HOW_IT_WORKS',
  METHODOLOGY = 'METHODOLOGY',
  PRIVACY = 'PRIVACY'
}
