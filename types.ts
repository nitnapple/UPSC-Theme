
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  hint?: string;
  category: string;
  theme: string;
  sourceLabel: string;
  difficulty: 'Foundation' | 'UPSC Standard' | 'Advanced';
  isPyqLinked?: boolean;
}

export interface UserAnswer {
  questionId: number;
  answer: string | null;
}

export enum AppScreen {
  Welcome,
  Test,
  Result,
}

export enum QuestionStatus {
  NotAnswered,
  Answered,
  MarkedForReview,
  AnsweredAndMarkedForReview,
  NotVisited,
}
