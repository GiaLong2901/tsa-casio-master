/**
 * TSA Casio Master v4.0 — Shared Data Contract
 * Unified TypeScript definitions consumed by:
 *  - [Agent-Casio-Fix]      src/components/calculator/* & src/utils/mathEngine.ts
 *  - [Agent-Expand-Lessons] src/data/extraQuestionsPart1.ts, extraQuestionsPart2.ts, curriculumData.ts
 *  - [Agent-Chapter-Tests]  src/data/chapterTestsData.ts
 *  - [Agent-Mock-Exams]     src/data/mockExamsData.ts & src/components/exam/*
 *  - [Agent-UI]             src/components/learning/*, src/store/useProgressStore.ts, src/App.tsx
 */

export type TrackId =
  | 'track-1-basics'
  | 'track-2-functions-trig'
  | 'track-3-combinatorics-stats'
  | 'track-4-calculus'
  | 'track-5-geometry-logic'
  // Legacy v2 aliases retained so existing track*.ts files remain 100% untouched & type-safe
  | 'track-1-calculus'
  | 'track-2-algebra-prob'
  | 'track-3-geometry'
  | 'track-4-logic-number';

export type LessonMode = 'casio' | 'thinking' | 'hybrid';

export type DifficultyLevel =
  | 'very-easy'
  | 'easy'
  | 'medium'
  | 'hard'
  | 'tsa-challenge';

export type QuestionType = 'multiple-choice' | 'true-false' | 'short-answer';

export type UnitColor = 'teal' | 'green' | 'blue' | 'orange' | 'purple';

export type CalculatorMode = 'COMP' | 'CMPLX' | 'VECTOR' | 'STAT' | 'TABLE' | 'EQN';

export type AngleUnit = 'DEG' | 'RAD';

export type TSADomain = 'calculus' | 'algebra-prob' | 'geometry' | 'number-logic';

export type CasioKeyVariant =
  | 'shift'
  | 'alpha'
  | 'menu'
  | 'action'
  | 'function'
  | 'number'
  | 'operator'
  | 'nav'
  | 'equals'
  | 'text';

export interface CasioKeyToken {
  label: string;
  variant?: CasioKeyVariant;
}

export interface CasioStep {
  stepNumber: number;
  title: string;
  keys: CasioKeyToken[];
  /** LCD preview text shown as monospace/math hint */
  screenPreview?: string;
  /** Detailed explanation of what & WHY this step accomplishes */
  note: string;
}

export interface QuestionOption {
  id: string;
  /** Display letter: 'A' | 'B' | 'C' | 'D' */
  label: string;
  /** Supports inline $...$ and display $$...$$ KaTeX */
  content: string;
}

export interface TrueFalseStatement {
  id: string;
  /** Display label: 'a' | 'b' | 'c' | 'd' */
  label: string;
  /** Supports inline $...$ and display $$...$$ KaTeX */
  content: string;
  isTrue: boolean;
  /** Explanation shown after checking answer (supports KaTeX) */
  explanation: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  /** Question prompt text (supports inline $...$ and display $$...$$ KaTeX) */
  prompt: string;
  /** Optional quick hint */
  hint?: string;
  /** Required when type === 'multiple-choice' */
  options?: QuestionOption[];
  correctOptionId?: string;
  /** Required when type === 'true-false' */
  statements?: TrueFalseStatement[];
  /** Required when type === 'short-answer' (e.g. ['12', '12.0', '3/2']) */
  acceptedAnswers?: string[];
  /** Optional numeric tolerance for short-answer checking (default 1e-3) */
  numericTolerance?: number;
  placeholder?: string;
  unit?: string;
  /** Detailed step-by-step Casio fx-580VN X button guide (Method 1) */
  casioSteps?: CasioStep[];
  /** Recommended Casio calculator mode for this question */
  casioModeHint?: CalculatorMode | 'SOLVE' | 'CALC';
  /** Full mathematical explanation (legacy / general explanation, supports KaTeX) */
  mathExplanation: string;
  /** Step-by-step analytical hand-written solution (Method 2, supports KaTeX) */
  manualSolution?: string;
  /** Warning explaining why students commonly get this question wrong */
  commonMistake?: string;
  /** Marks anti-Casio questions so Method 1 explains why Casio cannot directly solve it */
  isAntiCasio?: boolean;
  /** Knowledge domain for TSA Mock Exam & Boss Test analytics */
  topicDomain?: TSADomain;
}

export interface CoreFormula {
  title: string;
  /** Raw KaTeX string WITHOUT surrounding $ or $$ */
  latex: string;
  /** Concise explanation (supports inline $...$ KaTeX) */
  note: string;
}

export interface RecognitionTips {
  whenCasio: string[];
  whenManual: string[];
  tsaTraps: string[];
}

export interface CasioWorkflowStep {
  step: number;
  title: string;
  keys: CasioKeyToken[];
  /** Explains WHY we press these keys (supports inline $...$ KaTeX) */
  why: string;
  lcdPreview?: string;
}

export interface WorkedExampleStep {
  label: string;
  detail: string;
  keys?: CasioKeyToken[];
  lcdOutput?: string;
}

export interface WorkedExample {
  title: string;
  /** Problem statement (supports KaTeX) */
  problem: string;
  steps: WorkedExampleStep[];
  /** Final boxed conclusion (supports KaTeX) */
  finalAnswer: string;
}

export interface StudyGuide {
  overview: string;
  coreFormulas: CoreFormula[];
  recognitionTips: RecognitionTips;
  casioWorkflow?: CasioWorkflowStep[];
  workedExamples: WorkedExample[];
}

export interface Lesson {
  id: string;
  /** e.g. 'Bài 1.1', 'Bài 4.4' */
  code: string;
  trackId: TrackId;
  order: number;
  title: string;
  subtitle: string;
  mode: LessonMode;
  difficulty: DifficultyLevel;
  /** e.g. 'Nền tảng cần có: Bài 1.1' */
  prerequisiteLabel?: string;
  xpReward: number;
  estimatedMinutes: number;
  tags: string[];
  studyGuide: StudyGuide;
  /** 15 progressive TSA practice questions per lesson */
  questions: Question[];
}

export interface TSATrack {
  id: TrackId;
  order: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  weightBadge: string;
  color: UnitColor;
  lessons: Lesson[];
}

/**
 * Chapter Boss Test (20 questions / 30 minutes) at the end of each of the 5 Tracks
 */
export interface ChapterBossTest {
  id: string;
  trackId: TrackId;
  trackCode: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  passThresholdPercent: number;
  xpReward: number;
  badgeTitle: string;
  color: UnitColor;
  questions: Question[];
}

/**
 * Official-format TSA Mock Exam (40 questions / 60 minutes / 40 points)
 */
export interface MockExam {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  totalScore: number;
  difficultyBadge: string;
  description: string;
  questions: Question[];
}

/**
 * Shared Props Contract for [Agent-Casio-Fix] <-> [Agent-UI] / [Agent-Mock-Exams]
 */
export interface Casio580VNXProps {
  mode?: 'embedded' | 'floating';
  initialCalculatorMode?: CalculatorMode;
  initialAngleUnit?: AngleUnit;
  onModeChange?: (mode: CalculatorMode) => void;
  className?: string;
}

export type CasioCalculatorProps = Casio580VNXProps;

export interface FloatingCasioWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  initialCalculatorMode?: CalculatorMode;
}

export interface LessonCompletion {
  lessonId: string;
  completedAt: string;
  bestScore: number;
  totalQuestions: number;
  xpEarned: number;
}

export interface ChapterTestRecord {
  testId: string;
  bestScore: number;
  totalQuestions: number;
  passed: boolean;
  attempts: number;
  completedAt: string;
  timeSpentSec: number;
}

export interface MockExamRecord {
  examId: string;
  bestScore: number;
  totalQuestions: number;
  attempts: number;
  lastCompletedAt: string;
  lastTimeSpentSec: number;
}

export interface UserProgressState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  hearts: number;
  maxHearts: number;
  freeUnlockMode: boolean;
  studiedLessons: Record<string, boolean>;
  completedLessons: Record<string, LessonCompletion>;
  completedChapterTests: Record<string, ChapterTestRecord>;
  mockExamHistory: Record<string, MockExamRecord>;
  endlessDrillsCompleted: number;
  isFloatingCalcOpen: boolean;
  toggleFreeUnlockMode: (enabled?: boolean) => void;
  toggleFloatingCalc: (open?: boolean) => void;
  markLessonStudied: (lessonId: string) => void;
  loseHeart: () => void;
  refillHearts: () => void;
  completeLesson: (lessonId: string, score: number, totalQuestions: number, xpReward: number) => void;
  completeChapterTest: (
    testId: string,
    score: number,
    totalQuestions: number,
    passed: boolean,
    xpReward: number,
    timeSpentSec: number
  ) => void;
  recordMockExam: (
    examId: string,
    score: number,
    totalQuestions: number,
    timeSpentSec: number
  ) => void;
  recordEndlessDrill: (xpEarned: number) => void;
  resetProgress: () => void;
}
