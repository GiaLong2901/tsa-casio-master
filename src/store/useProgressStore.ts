import { create } from 'zustand';
import type { ExamAttempt } from '../types/auth';
import { pushProgress } from '../lib/cloudSync';
import type {
  ChapterTestRecord,
  LessonCompletion,
  MockExamRecord,
  UserProgressState,
} from '../types/curriculum';

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayDateString(): string {
  return formatLocalDate(new Date());
}

function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return formatLocalDate(d);
}

function computeNextStreak(lastActiveDate: string | null, currentStreak: number): number {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  if (lastActiveDate === today) {
    return Math.max(1, currentStreak);
  }
  if (lastActiveDate === yesterday) {
    return currentStreak + 1;
  }
  return 1;
}

const INITIAL_MAX_HEARTS = 5;

export type ProgressSnapshot = Pick<
  UserProgressState,
  | 'xp'
  | 'streak'
  | 'lastActiveDate'
  | 'hearts'
  | 'maxHearts'
  | 'freeUnlockMode'
  | 'studiedLessons'
  | 'completedLessons'
  | 'completedChapterTests'
  | 'mockExamHistory'
  | 'endlessDrillsCompleted'
> & {
  bestStreak: number;
  examAttempts: ExamAttempt[];
};

export type ProgressStore = UserProgressState & {
  bestStreak: number;
  examAttempts: ExamAttempt[];
};

export const progressKey = (userId: string): string => `tsa_progress_${userId}`;
export const GUEST_ID = 'guest';
const LEGACY_KEY = 'tsa-casio-master-v2-progress';

function defaultSnapshot(): ProgressSnapshot {
  return {
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    hearts: INITIAL_MAX_HEARTS,
    maxHearts: INITIAL_MAX_HEARTS,
    freeUnlockMode: false,
    studiedLessons: {},
    completedLessons: {},
    completedChapterTests: {},
    mockExamHistory: {},
    endlessDrillsCompleted: 0,
    bestStreak: 0,
    examAttempts: [],
  };
}

function readSnapshot(userId: string): ProgressSnapshot {
  try {
    let raw = localStorage.getItem(progressKey(userId));
    // One-time migration of the pre-auth single-user progress into the guest profile.
    if (!raw && userId === GUEST_ID) {
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        const parsed = JSON.parse(legacy) as { state?: unknown };
        if (parsed && parsed.state) {
          raw = JSON.stringify(parsed.state);
          localStorage.setItem(progressKey(GUEST_ID), raw);
        }
      }
    }
    if (!raw) return defaultSnapshot();
    return { ...defaultSnapshot(), ...(JSON.parse(raw) as Partial<ProgressSnapshot>) };
  } catch {
    return defaultSnapshot();
  }
}

export const useProgressStore = create<ProgressStore>()(
    (set, get) => ({
      bestStreak: 0,
      examAttempts: [],
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      hearts: INITIAL_MAX_HEARTS,
      maxHearts: INITIAL_MAX_HEARTS,
      freeUnlockMode: false,
      studiedLessons: {},
      completedLessons: {},
      completedChapterTests: {},
      mockExamHistory: {},
      endlessDrillsCompleted: 0,
      isFloatingCalcOpen: false,

      toggleFreeUnlockMode: (enabled?: boolean) => {
        set((state) => ({
          freeUnlockMode: typeof enabled === 'boolean' ? enabled : !state.freeUnlockMode,
        }));
      },

      toggleFloatingCalc: (open?: boolean) => {
        set((state) => ({
          isFloatingCalcOpen: typeof open === 'boolean' ? open : !state.isFloatingCalcOpen,
        }));
      },

      markLessonStudied: (lessonId: string) => {
        set((state) => ({
          studiedLessons: {
            ...state.studiedLessons,
            [lessonId]: true,
          },
        }));
      },

      loseHeart: () => {
        set((state) => ({
          hearts: Math.max(0, state.hearts - 1),
        }));
      },

      refillHearts: () => {
        set((state) => ({
          hearts: state.maxHearts,
        }));
      },

      completeLesson: (
        lessonId: string,
        score: number,
        totalQuestions: number,
        xpReward: number
      ) => {
        const state = get();
        const today = getTodayDateString();
        const nextStreak = computeNextStreak(state.lastActiveDate, state.streak);

        const existing = state.completedLessons[lessonId];
        const accuracy = totalQuestions > 0 ? score / totalQuestions : 1;
        const earnedXp = existing
          ? Math.max(10, Math.round(xpReward * 0.3 * Math.max(0.5, accuracy)))
          : Math.max(20, Math.round(xpReward * Math.max(0.6, accuracy)));

        const updatedRecord: LessonCompletion = {
          lessonId,
          completedAt: new Date().toISOString(),
          bestScore: existing ? Math.max(existing.bestScore, score) : score,
          totalQuestions,
          xpEarned: existing ? Math.max(existing.xpEarned, earnedXp) : earnedXp,
        };

        set({
          xp: state.xp + earnedXp,
          streak: nextStreak,
          lastActiveDate: today,
          hearts: Math.min(state.maxHearts, state.hearts + 1),
          studiedLessons: {
            ...state.studiedLessons,
            [lessonId]: true,
          },
          completedLessons: {
            ...state.completedLessons,
            [lessonId]: updatedRecord,
          },
        });
      },

      completeChapterTest: (
        testId: string,
        score: number,
        totalQuestions: number,
        passed: boolean,
        xpReward: number,
        timeSpentSec: number
      ) => {
        const state = get();
        const today = getTodayDateString();
        const nextStreak = computeNextStreak(state.lastActiveDate, state.streak);
        const existing = state.completedChapterTests[testId];

        const isFirstPass = passed && !existing?.passed;
        const earnedXp = isFirstPass ? xpReward : passed ? 50 : 15;

        const updatedRecord: ChapterTestRecord = {
          testId,
          bestScore: existing ? Math.max(existing.bestScore, score) : score,
          totalQuestions,
          passed: Boolean(existing?.passed || passed),
          attempts: (existing?.attempts ?? 0) + 1,
          completedAt: new Date().toISOString(),
          timeSpentSec,
        };

        set({
          xp: state.xp + earnedXp,
          streak: nextStreak,
          lastActiveDate: today,
          hearts: Math.min(state.maxHearts, state.hearts + (passed ? 2 : 0)),
          completedChapterTests: {
            ...state.completedChapterTests,
            [testId]: updatedRecord,
          },
        });
      },

      recordMockExam: (
        examId: string,
        score: number,
        totalQuestions: number,
        timeSpentSec: number
      ) => {
        const state = get();
        const today = getTodayDateString();
        const nextStreak = computeNextStreak(state.lastActiveDate, state.streak);
        const existing = state.mockExamHistory[examId];

        const earnedXp = Math.max(30, Math.round(score * 5));

        const updatedRecord: MockExamRecord = {
          examId,
          bestScore: existing ? Math.max(existing.bestScore, score) : score,
          totalQuestions,
          attempts: (existing?.attempts ?? 0) + 1,
          lastCompletedAt: new Date().toISOString(),
          lastTimeSpentSec: timeSpentSec,
        };

        set({
          xp: state.xp + earnedXp,
          streak: nextStreak,
          lastActiveDate: today,
          mockExamHistory: {
            ...state.mockExamHistory,
            [examId]: updatedRecord,
          },
          examAttempts: [
            {
              id: `att_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
              examId,
              score,
              totalQuestions,
              timeSpentSec,
              completedAt: new Date().toISOString(),
            },
            ...state.examAttempts,
          ].slice(0, 200),
        });
      },

      recordEndlessDrill: (xpEarned: number) => {
        const state = get();
        const today = getTodayDateString();
        const nextStreak = computeNextStreak(state.lastActiveDate, state.streak);

        set({
          xp: state.xp + Math.max(5, Math.round(xpEarned)),
          streak: nextStreak,
          lastActiveDate: today,
          endlessDrillsCompleted: state.endlessDrillsCompleted + 1,
        });
      },

      resetProgress: () => {
        set({
          xp: 0,
          streak: 0,
          lastActiveDate: null,
          hearts: INITIAL_MAX_HEARTS,
          maxHearts: INITIAL_MAX_HEARTS,
          freeUnlockMode: false,
          studiedLessons: {},
          completedLessons: {},
          completedChapterTests: {},
          mockExamHistory: {},
          endlessDrillsCompleted: 0,
          bestStreak: 0,
          examAttempts: [],
          isFloatingCalcOpen: false,
        });
      },
    })
);

/* ------------------------------------------------------------------ */
/* Per-account persistence: every user has their own `tsa_progress_<id>` key */
/* ------------------------------------------------------------------ */

let activeUserId: string | null = null;
let cloudUserId: string | null = null;
let cloudTimer: ReturnType<typeof setTimeout> | null = null;

export function getProgressSnapshot(): ProgressSnapshot {
  const s = useProgressStore.getState();
  return {
    xp: s.xp,
    streak: s.streak,
    lastActiveDate: s.lastActiveDate,
    hearts: s.hearts,
    maxHearts: s.maxHearts,
    freeUnlockMode: s.freeUnlockMode,
    studiedLessons: s.studiedLessons,
    completedLessons: s.completedLessons,
    completedChapterTests: s.completedChapterTests,
    mockExamHistory: s.mockExamHistory,
    endlessDrillsCompleted: s.endlessDrillsCompleted,
    bestStreak: s.bestStreak,
    examAttempts: s.examAttempts,
  };
}

export function applyProgressSnapshot(snapshot: Partial<ProgressSnapshot>): void {
  useProgressStore.setState({ ...defaultSnapshot(), ...snapshot });
}

/**
 * Switch the progress store to another account (or to the empty default when `userId` is null).
 * `cloud` enables debounced background sync to Supabase for that account.
 */
export function switchProgressUser(userId: string | null, cloud = false): void {
  activeUserId = null; // pause saving while the state is swapped
  cloudUserId = cloud ? userId : null;
  useProgressStore.setState({
    ...(userId ? readSnapshot(userId) : defaultSnapshot()),
    isFloatingCalcOpen: false,
  });
  activeUserId = userId;
}

/** Copy the guest progress to a freshly created account (then clear the guest profile). */
export function migrateGuestProgress(targetUserId: string): void {
  try {
    const guestRaw = localStorage.getItem(progressKey(GUEST_ID));
    if (guestRaw) {
      localStorage.setItem(progressKey(targetUserId), guestRaw);
      localStorage.removeItem(progressKey(GUEST_ID));
    }
  } catch {
    /* storage unavailable */
  }
}

export function hasStoredProgress(userId: string): boolean {
  try {
    return localStorage.getItem(progressKey(userId)) !== null;
  } catch {
    return false;
  }
}

useProgressStore.subscribe((state) => {
  if (state.streak > state.bestStreak) {
    useProgressStore.setState({ bestStreak: state.streak });
    return;
  }
  if (!activeUserId) return;
  const snapshot = getProgressSnapshot();
  try {
    localStorage.setItem(progressKey(activeUserId), JSON.stringify(snapshot));
  } catch {
    /* storage full or unavailable */
  }
  if (cloudUserId) {
    const uid = cloudUserId;
    if (cloudTimer) clearTimeout(cloudTimer);
    cloudTimer = setTimeout(() => {
      void pushProgress(uid, snapshot);
    }, 1500);
  }
});