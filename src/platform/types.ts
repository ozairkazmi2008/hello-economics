export type BookId = 'macro' | 'ied';

export type PrimarySectionId =
  | 'learn'
  | 'question-bank'
  | 'practical'
  | 'revision'
  | 'mock-tests';

export interface SixMarkAnswer {
  id: string;
  book: BookId;
  chapterNum: number;
  chapterTitle: string;
  topic: string;
  question: string;
  directIntro: string;
  definition: string;
  numberedPoints: { heading: string; explanation: string }[];
  economicReasoning: string;
  formula?: string;
  diagramOrTableTitle?: string;
  diagramOrTable?: {
    headers: string[];
    rows: string[][];
  };
  example: string;
  conclusion: string;
  keywords: string[];
}

export interface MacroNumericalProblem {
  id: string;
  chapterNum: number;
  chapterTitle: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Board-Level';
  title: string;
  question: string;
  given: string[];
  formula: string;
  substitution: string;
  calculation: string[];
  finalAnswer: string;
  explanation: string;
  commonMistake: string;
  validShortcut?: string;
}

export interface UnifiedQuestionItem {
  id: string;
  book: BookId;
  chapterNum: number;
  chapterTitle: string;
  topic: string;
  marks: '1 Mark' | '2 Marks' | '3 Marks' | '4 Marks' | '6 Marks';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questionType:
    | 'Very Short'
    | 'Short Answer'
    | 'Long Answer'
    | 'Numerical'
    | 'Case-Based'
    | 'Assertion-Reason'
    | 'Application'
    | 'CBSE PYQ-Aligned';
  commandWord: 'Define' | 'Explain' | 'Distinguish' | 'Calculate' | 'Discuss' | 'Analyse' | 'Identify';
  sourceNote?: string;
  question: string;
  answerPoints: string[];
  comparisonTable?: { headers: string[]; rows: string[][] };
  keywords: string[];
}

export interface UnifiedCaseStudy {
  id: string;
  book: BookId;
  chapterNum: number;
  chapterTitle: string;
  topicTag: string;
  title: string;
  authenticityNote: string;
  passage: string;
  subQuestions: {
    label: string;
    marks: number;
    q: string;
    answer: string;
    explanation: string;
  }[];
}

export interface MacroDefinitionItem {
  id: string;
  chapterNum: number;
  term: string;
  definition: string;
  easyMeaning: string;
  example: string;
}

export interface MacroFormulaItem {
  id: string;
  chapterNum: number;
  name: string;
  formula: string;
  symbols: string;
  assumptions: string;
  example: string;
}

export interface MacroComparisonItem {
  id: string;
  chapterNum: number;
  title: string;
  headers: [string, string, string];
  rows: string[][];
}

export interface ChapterQuickRevisionPack {
  book: BookId;
  chapterNum: number;
  chapterTitle: string;
  onePageSummary: string[];
  definitions: { term: string; meaning: string }[];
  formulas?: { name: string; formula: string }[];
  keywords: string[];
  comparisonHighlights: string[];
  diagramNames: string[];
  sixMarkOutlines: string[];
  importantFacts: string[];
  frequentlyTested: string[];
  checklist: string[];
}

export interface BookmarkEntry {
  id: string;
  book: BookId;
  kind: 'topic' | 'definition' | 'formula' | 'diagram' | 'six-mark' | 'question';
  title: string;
  subtitle: string;
  chapterNum?: number;
}

export interface ChapterPerformance {
  key: string; // e.g. 'macro_ch1' or 'ied_ch4'
  book: BookId;
  chapterNum: number;
  chapterTitle: string;
  attempts: number;
  lastPct: number;
  bestPct: number;
}

export interface MockExamQuestion {
  id: string;
  book: BookId;
  chapterNum: number;
  section: 'A' | 'B' | 'C' | 'D';
  marks: 1 | 3 | 4 | 6;
  kind: 'MCQ' | 'AR' | 'Numerical' | 'Case' | 'Subjective';
  question: string;
  options?: [string, string, string, string];
  correct?: number;
  explanation?: string;
  markingPoints?: string[];
}
