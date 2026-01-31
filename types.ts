
export enum AppSection {
  HOME = 'home',
  DASHBOARD = 'dashboard',
  AI_AGENT = 'ai-agent',
  JOURNAL = 'journal'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface MentalHealthMetric {
  date: string;
  mood: number;
  stress: number;
  anxiety: number;
  focus: number;
  sleep: number;
}
