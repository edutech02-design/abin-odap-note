export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface AnalysisResult {
  subject: Subject;
  topic: string;
  conceptAnalysis: string;
  keyConcepts: string[];
  fillInTheBlanks: FillInTheBlank[];
  generatedProblems: GeneratedProblem[];
}

export interface GeneratedProblem {
  number: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInTheBlank {
  sentence: string;
  blanks: string[];
}
