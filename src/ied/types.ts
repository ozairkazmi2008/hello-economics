export type IedUnitId = 6 | 7 | 8;

export interface IedTopicBlock {
  id: string;
  topicName: string;
  simpleMeaning: string;
  ncertDefinition: string;
  easyEnglish: string;
  detailedExplanation: string[];
  whyImportant: string;
  indianExample: string;
  features: string[];
  prosAndCons?: {
    advantages: string[];
    disadvantages: string[];
  };
  comparisonTable?: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  examPoints: string[];
  commonMistakes: string[];
  quickSummary: string;
  practiceQuestions: { q: string; marks: string; answer: string }[];
  extraKnowledge?: string; // Clearly separated supplementary info
}

export interface IedCaseStudy {
  title: string;
  contextTag: string;
  story: string;
  memorizeVsContextNote: string;
  questions: { q: string; answer: string }[];
}

export interface IedSubjectiveQuestion {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  marks: '1 Mark' | '2 Marks' | '3 Marks' | '4 Marks' | '6 Marks';
  category:
    | 'Very Short'
    | 'Short Answer'
    | 'Long Answer'
    | 'Difference Between'
    | 'Competency / Analyse'
    | 'Source / Case-Based';
  q: string;
  answerPoints: string[];
  keywords: string[];
  checklist: string;
}

export interface IedLesson {
  id: number; // 1 to 13
  unit: IedUnitId;
  unitTitle: string;
  title: string;
  subtitle: string;
  readTime: string;
  overview: string;
  syllabusNote?: string;
  topics: IedTopicBlock[];
  caseStudy: IedCaseStudy;
  subjectiveBank: IedSubjectiveQuestion[];
  numericalExercises?: {
    id: string;
    title: string;
    question: string;
    steps: string[];
    answer: string;
  }[];
}

export interface IedDefinitionItem {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  term: string;
  ncertDefinition: string;
  easyMeaning: string;
  example: string;
  keywords: string[];
}

export interface IedComparisonTable {
  id: string;
  title: string;
  unit: IedUnitId;
  lessonIds: number[];
  headers: [string, string, string] | [string, string, string, string];
  rows: string[][];
  examTip: string;
}

export interface IedMcqQuestion {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  q: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
}

export interface IedAssertionReason {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  assertion: string;
  reason: string;
  correct: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface IedTrueFalse {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  statement: string;
  correct: boolean;
  explanation: string;
}

export interface IedFillBlank {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  prompt: string;
  answers: string[];
  displayAnswer: string;
  explanation: string;
}

export interface IedMatchSet {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  title: string;
  pairs: { left: string; right: string }[];
}

export interface IedCaseQuestionSet {
  id: string;
  lessonId: number;
  unit: IedUnitId;
  title: string;
  passage: string;
  subQuestions: { label: string; q: string; answer: string; explanation: string }[];
}

export interface IedFlashcard {
  id: string;
  unit: IedUnitId;
  category: 'Definition' | 'Fact & Year' | 'Comparison' | 'Key Term' | 'Quick Recall';
  front: string;
  back: string;
  hint: string;
}
