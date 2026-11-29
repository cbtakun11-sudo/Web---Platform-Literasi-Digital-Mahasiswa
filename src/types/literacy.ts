export type PageId = 'beranda' | 'artikel' | 'etika' | 'kuis';

export type ArticlesTab = 'artikel' | 'istilah';

export type Language = 'id' | 'en';

export type ThemeMode = 'light' | 'dark';

export type QuizQuestionType = 'multiple-choice' | 'true-false';

export type QuizSourceKind = 'artikel' | 'istilah' | 'etika';

export interface DeviceUserProfile {
  clientId: string;
  deviceId: string;
  name: string;
  registeredAt: string;
}

export interface ArticleSource {
  title: string;
  publisher: string;
  url: string;
}

export interface ArticleItem {
  id: string;
  category: string;
  readMinutes: number;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  paragraphs: string[];
  checklistTitle: string;
  checklist: string[];
  sources: ArticleSource[];
}

export interface GlossaryVariant {
  name: string;
  description: string;
}

export interface GlossaryTerm {
  id: string;
  category: string;
  readMinutes: number;
  term: string;
  definition: string;
  overview: string[];
  variantsTitle: string;
  variants: GlossaryVariant[];
  sampleExample: string;
  realCasesTitle: string;
  realCases: string[];
  preventionTips: string[];
  sources: ArticleSource[];
}

export interface PancasilaPrinciple {
  number: number;
  silaTitle: string;
  shortLabel: string;
  digitalValue: string;
  explanation: string;
  applicationLabel: string;
  applicationText: string;
}

export interface CivicItem {
  id: string;
  number: string;
  title: string;
  description: string;
  scenarioLabel: string;
  scenarioText: string;
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  sourceKind: QuizSourceKind;
  sourceId: string;
  sourceLabel: string;
  topic: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizReviewItem {
  question: QuizQuestion;
  userOptionId: string | null;
  userOptionLabel: string | null;
  correctOptionLabel: string;
  isCorrect: boolean;
}

export interface ScoreFeedback {
  title: string;
  summary: string;
}

export interface QuizEvaluation {
  correctCount: number;
  totalCount: number;
  percentage: number;
  feedback: ScoreFeedback;
  reviews: QuizReviewItem[];
}

export type QuizMode = 10 | 15 | 20;

export const QUIZ_MODES: readonly QuizMode[] = [10, 15, 20] as const;

export type LeaderboardSyncMode = 'cloud' | 'local';

export interface LeaderboardEntry {
  id: string;
  clientId?: string;
  deviceId?: string;
  playerName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  rankScore?: number;
  mode?: QuizMode;
  completedAt: string;
}

export type LeaderboardRecordStatus = 'created' | 'improved' | 'not-improved';
