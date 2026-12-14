export interface ChapterModule {
  id: string;
  ch: 1 | 2 | 3 | 4 | 5;
  num: string;
  title: string;
  time: string;
}

export interface MCQQuestion {
  id: number;
  q: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
}

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  correct: boolean;
  explanation: string;
}

export interface FillBlankQuestion {
  id: number;
  prompt: string;
  answers: string[];
  displayAnswer: string;
  explanation: string;
}

export interface AssertionReasonQuestion {
  id: number;
  assertion: string;
  reason: string;
  correct: 0 | 1 | 2 | 3; // 0: Both true & R explains A, 1: Both true & R doesn't explain A, 2: A true R false, 3: A false R true
  explanation: string;
}

export interface SubjectiveQuestion {
  id: number;
  marks: string;
  q: string;
  answer: string;
}

export interface CaseBasedSet {
  id: number;
  title: string;
  passage: string;
  questions: {
    label: string;
    q: string;
    answer: string;
    explanation: string;
  }[];
}

export interface GlossaryItem {
  term: string;
  definition: string;
  simpleExplanation: string;
  example?: string;
  examWording: string;
}

export interface UnderstandFromZeroTopic {
  id: string;
  title: string;
  simpleEnglish: string;
  dailyLifeExample: string;
  ncertDefinition: string;
  stepByStep: string[];
  howCbseAsks: string;
  examReadyAnswer: string;
}

export interface SolvedNumericalItem {
  id: string;
  title: string;
  category: string;
  question: string;
  given: string;
  required: string;
  formula: string;
  steps: string[];
  answer: string;
}

export interface ChapterPracticeBank {
  mcqs: MCQQuestion[];
  trueFalse: TrueFalseQuestion[];
  fillBlanks: FillBlankQuestion[];
  assertionReason: AssertionReasonQuestion[];
  shortAnswers: SubjectiveQuestion[];
  longAnswers: SubjectiveQuestion[];
  caseStudies: CaseBasedSet[];
}
