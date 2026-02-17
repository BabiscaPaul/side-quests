export type OptionValue = string | number;

export interface QuizOption {
  label: string;
  value: OptionValue;
}

export interface QuizQuestion {
  id: keyof QuizAnswers;
  companion: string;
  question: string;
  options: QuizOption[];
  multiSelect?: boolean;
}

export interface QuizAnswers {
  anxiety_level?: number;
  triggers?: string[];
  goals?: string[];
  difficulty?: string;
}
