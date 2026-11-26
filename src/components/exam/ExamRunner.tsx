import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Clock,
  Flag,
  Calculator,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Award,
  BarChart3,
  Eye,
  RotateCcw,
  LogOut,
  Send,
  X,
  ShieldAlert,
  BookOpen,
  Sparkles,
  Grid,
} from 'lucide-react';
import type {
  Question,
  TSADomain,
  CasioKeyToken,
  CasioKeyVariant,
} from '../../types/curriculum';
import { MathText } from '../learning/MathText';
import { Casio580VNX } from '../calculator';

export interface ExamRunnerProps {
  mode: 'boss-test' | 'mock-exam';
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  passThresholdPercent?: number;
  xpReward?: number;
  badgeTitle?: string;
  questions: Question[];
  onExit: () => void;
  onComplete: (result: {
    score: number;
    totalQuestions: number;
    passed: boolean;
    timeSpentSec: number;
  }) => void;
}

type ExamPhase = 'running' | 'report' | 'review';
type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'flagged';

interface UserAnswer {
  mcOptionId?: string;
  tfMap?: Record<string, boolean>;
  shortText?: string;
}

const DOMAIN_META: Record<
  TSADomain,
  { label: string; colorBar: string; bgBadge: string; textBadge: string; border: string }
> = {
  calculus: {
    label: 'Giải tích',
    colorBar: 'bg-[#1CB0F6]',
    bgBadge: 'bg-sky-50',
    textBadge: 'text-sky-700',
    border: 'border-sky-200',
  },
  'algebra-prob': {
    label: 'Đại số & Xác suất',
    colorBar: 'bg-[#58CC02]',
    bgBadge: 'bg-emerald-50',
    textBadge: 'text-emerald-700',
    border: 'border-emerald-200',
  },
  geometry: {
    label: 'Hình học',
    colorBar: 'bg-[#FF9600]',
    bgBadge: 'bg-amber-50',
    textBadge: 'text-amber-700',
    border: 'border-amber-200',
  },
  'number-logic': {
    label: 'Số học & Logic',
    colorBar: 'bg-[#CE82FF]',
    bgBadge: 'bg-purple-50',
    textBadge: 'text-purple-700',
    border: 'border-purple-200',
  },
};

const ALL_DOMAINS: TSADomain[] = ['calculus', 'algebra-prob', 'geometry', 'number-logic'];

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function parseNumericValue(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(/,/g, '.');
  if (!cleaned) return null;
  if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    const [numStr, denStr] = cleaned.split('/');
    const num = Number(numStr);
    const den = Number(denStr);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
    return null;
  }
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function isQuestionAnswered(q: Question, ans?: UserAnswer): boolean {
  if (!ans) return false;
  if (q.type === 'multiple-choice') {
    return Boolean(ans.mcOptionId);
  }
  if (q.type === 'true-false') {
    const statements = q.statements ?? [];
    if (statements.length === 0) return false;
    const map = ans.tfMap ?? {};
    return statements.every((st) => typeof map[st.id] === 'boolean');
  }
  if (q.type === 'short-answer') {
    return Boolean(ans.shortText && ans.shortText.trim().length > 0);
  }
  return false;
}

function isQuestionCorrect(q: Question, ans?: UserAnswer): boolean {
  if (!ans) return false;
  if (q.type === 'multiple-choice') {
    return Boolean(q.correctOptionId && ans.mcOptionId === q.correctOptionId);
  }
  if (q.type === 'true-false') {
    const statements = q.statements ?? [];
    if (statements.length === 0) return false;
    const map = ans.tfMap ?? {};
    return statements.every((st) => map[st.id] === st.isTrue);
  }
  if (q.type === 'short-answer') {
    const raw = (ans.shortText ?? '').trim();
    if (!raw) return false;
    const accepted = q.acceptedAnswers ?? [];
    const normalizedInput = raw.toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
    const numericInput = parseNumericValue(raw);
    const tol = q.numericTolerance ?? 1e-3;

    return accepted.some((acc) => {
      const normalizedAcc = acc.trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
      if (normalizedInput === normalizedAcc) return true;
      const numericAcc = parseNumericValue(acc);
      if (numericInput !== null && numericAcc !== null) {
        return Math.abs(numericInput - numericAcc) <= tol;
      }
      return false;
    });
  }
  return false;
}

function getKeyTokenStyle(variant?: CasioKeyVariant): string {
  switch (variant) {
    case 'shift':
      return 'bg-amber-400 text-slate-900 border-amber-600 font-extrabold';
    case 'alpha':
      return 'bg-rose-500 text-white border-rose-700 font-extrabold';
    case 'menu':
      return 'bg-sky-600 text-white border-sky-800 font-bold';
    case 'action':
      return 'bg-orange-500 text-white border-orange-700 font-bold';
    case 'function':
      return 'bg-slate-700 text-white border-slate-900 font-semibold';
    case 'number':
      return 'bg-white text-slate-900 border-slate-300 font-bold';
    case 'operator':
      return 'bg-slate-200 text-slate-900 border-slate-400 font-bold';
    case 'nav':
      return 'bg-indigo-100 text-indigo-800 border-indigo-300 font-bold';
    case 'equals':
      return 'bg-emerald-600 text-white border-emerald-800 font-extrabold';
    case 'text':
    default:
      return 'bg-slate-100 text-slate-700 border-slate-300 font-medium';
  }
}

const KeyChip: React.FC<{ token: CasioKeyToken }> = ({ token }) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs border border-b-2 font-mono shadow-xs ${getKeyTokenStyle(
      token.variant
    )}`}
  >
    {token.label}
  </span>
);

function getQuestionTypeLabel(type: Question['type']): string {
  switch (type) {
    case 'multiple-choice':
      return 'Trắc nghiệm 4 lựa chọn';
    case 'true-false':
      return 'Đúng / Sai (4 mệnh đề)';
    case 'short-answer':
      return 'Trả lời ngắn';
  }
}

export const ExamRunner: React.FC<ExamRunnerProps> = ({
  mode,
  id,
  title,
  subtitle,
  durationMinutes,
  passThresholdPercent = 70,
  xpReward = 500,
  badgeTitle,
  questions,
  onExit,
  onComplete,
}) => {
  const totalSeconds = Math.max(60, durationMinutes * 60);
  const [phase, setPhase] = useState<ExamPhase>('running');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSec, setRemainingSec] = useState(totalSeconds);
  const [timeSpentSec, setTimeSpentSec] = useState(0);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isMobilePaletteOpen, setIsMobilePaletteOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  const submittedRef = useRef(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const remainingRef = useRef(remainingSec);
  remainingRef.current = remainingSec;

  // Reset state if exam id changes
  useEffect(() => {
    setPhase('running');
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setRemainingSec(Math.max(60, durationMinutes * 60));
    setTimeSpentSec(0);
    setIsSubmitModalOpen(false);
    setReviewFilter('all');
    submittedRef.current = false;
  }, [id, durationMinutes]);

  const finalizeExam = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSubmitModalOpen(false);

    const elapsed = Math.min(totalSeconds, Math.max(1, totalSeconds - remainingRef.current));
    setTimeSpentSec(elapsed);

    const currentAnswers = answersRef.current;
    let correctCount = 0;
    for (const q of questions) {
      if (isQuestionCorrect(q, currentAnswers[q.id])) {
        correctCount++;
      }
    }

    const totalQuestions = questions.length;
    const accuracyPercent = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
    const passed = accuracyPercent >= passThresholdPercent;

    setPhase('report');
    onComplete({
      score: correctCount,
      totalQuestions,
      passed,
      timeSpentSec: elapsed,
    });
  }, [onComplete, passThresholdPercent, questions, totalSeconds]);

  // Real-time countdown timer
  useEffect(() => {
    if (phase !== 'running') return;

    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase]);

  // Auto-submit cleanly at 00:00
  useEffect(() => {
    if (phase === 'running' && remainingSec === 0) {
      finalizeExam();
    }
  }, [phase, remainingSec, finalizeExam]);

  const currentQuestion = questions[currentIndex];
  const isUrgent = remainingSec <= 300; // < 5:00

  const answeredCount = useMemo(
    () => questions.filter((q) => isQuestionAnswered(q, answers[q.id])).length,
    [questions, answers]
  );

  const flaggedCount = useMemo(
    () => questions.filter((q) => Boolean(flagged[q.id])).length,
    [questions, flagged]
  );

  const evaluation = useMemo(() => {
    let correctCount = 0;
    const domainStats: Record<TSADomain, { correct: number; total: number }> = {
      calculus: { correct: 0, total: 0 },
      'algebra-prob': { correct: 0, total: 0 },
      geometry: { correct: 0, total: 0 },
      'number-logic': { correct: 0, total: 0 },
    };

    const perQuestion = questions.map((q) => {
      const correct = isQuestionCorrect(q, answers[q.id]);
      const answered = isQuestionAnswered(q, answers[q.id]);
      if (correct) correctCount++;
      const dom: TSADomain = q.topicDomain ?? 'calculus';
      domainStats[dom].total += 1;
      if (correct) domainStats[dom].correct += 1;
      return { question: q, correct, answered };
    });

    const total = questions.length;
    const accuracyPercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = accuracyPercent >= passThresholdPercent;

    // Identify weakest active domain
    const activeDomains = ALL_DOMAINS.filter((d) => domainStats[d].total > 0);
    let weakestDomain: TSADomain | null = null;
    let lowestPct = 101;
    for (const d of activeDomains) {
      const pct = (domainStats[d].correct / domainStats[d].total) * 100;
      if (pct < lowestPct) {
        lowestPct = pct;
        weakestDomain = d;
      }
    }

    return {
      correctCount,
      total,
      accuracyPercent,
      passed,
      domainStats,
      perQuestion,
      weakestDomain,
      lowestPct: Math.round(lowestPct),
    };
  }, [questions, answers, passThresholdPercent]);

  const handleSelectMc = (qId: string, optionId: string) => {
    if (phase !== 'running') return;
    setAnswers((prev) => ({
      ...prev,
      [qId]: { ...prev[qId], mcOptionId: optionId },
    }));
  };

  const handleSelectTf = (qId: string, stmtId: string, value: boolean) => {
    if (phase !== 'running') return;
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        ...prev[qId],
        tfMap: { ...(prev[qId]?.tfMap ?? {}), [stmtId]: value },
      },
    }));
  };

  const handleChangeShort = (qId: string, value: string) => {
    if (phase !== 'running') return;
    setAnswers((prev) => ({
      ...prev,
      [qId]: { ...prev[qId], shortText: value },
    }));
  };

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleRestart = () => {
    submittedRef.current = false;
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setRemainingSec(totalSeconds);
    setTimeSpentSec(0);
    setReviewFilter('all');
    setPhase('running');
  };

  const filteredReviewIndices = useMemo(() => {
    return questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q, idx }) => {
        if (reviewFilter === 'all') return true;
        if (reviewFilter === 'correct') return evaluation.perQuestion[idx]?.correct;
        if (reviewFilter === 'incorrect') return !evaluation.perQuestion[idx]?.correct;
        if (reviewFilter === 'flagged') return Boolean(flagged[q.id]);
        return true;
      })
      .map(({ idx }) => idx);
  }, [questions, reviewFilter, evaluation.perQuestion, flagged]);

  // =========================================================================
  // REPORT SCREEN
  // =========================================================================
  if (phase === 'report') {
    const scoreLabel =
      mode === 'mock-exam'
        ? `${evaluation.correctCount} / ${evaluation.total} điểm`
        : `${evaluation.correctCount} / ${evaluation.total} câu`;

    return (
      <div className="min-h-screen bg-[#F7F9FA] pb-16">
        {/* Top bar */}
        <div className="sticky top-0 z-20 bg-white border-b-2 border-slate-200 px-4 sm:px-6 py-3">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                {mode === 'mock-exam' ? 'Kết quả thi thử TSA' : 'Kết quả Boss Test'}
              </span>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-800 line-clamp-1">
                {title}
              </h1>
            </div>
            <button
              type="button"
              onClick={onExit}
              className="btn-duo-outline px-4 py-2 rounded-xl text-sm font-extrabold flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Thoát
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          {/* Boss Test Pass/Badge Celebration Banner */}
          {mode === 'boss-test' && (
            <div
              className={`rounded-2xl p-5 border-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                evaluation.passed
                  ? 'bg-gradient-to-r from-emerald-50 via-lime-50 to-sky-50 border-emerald-300'
                  : 'bg-amber-50 border-amber-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    evaluation.passed
                      ? 'bg-[#58CC02] text-white shadow-md'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {evaluation.passed ? (
                    <Award className="w-8 h-8" />
                  ) : (
                    <AlertTriangle className="w-8 h-8" />
                  )}
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-slate-800">
                    {evaluation.passed
                      ? `Chúc mừng! Bạn đã vượt qua Boss Test (≥ ${passThresholdPercent}%)`
                      : `Chưa đạt ngưỡng ${passThresholdPercent}% — Hãy xem lời giải và thử lại!`}
                  </h2>
                  <p className="text-sm text-slate-600 font-semibold mt-0.5">
                    {evaluation.passed
                      ? `Phần thưởng: +${xpReward} XP${badgeTitle ? ` • Danh hiệu: "${badgeTitle}"` : ''}`
                      : `Bạn cần tối thiểu ${Math.ceil(
                          (evaluation.total * passThresholdPercent) / 100
                        )}/${evaluation.total} câu đúng để mở khóa huy hiệu.`}
                  </p>
                </div>
              </div>
              {evaluation.passed && badgeTitle && (
                <div className="px-4 py-2 rounded-xl bg-white border-2 border-emerald-300 text-emerald-700 font-extrabold text-sm flex items-center gap-2 shrink-0">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  {badgeTitle}
                </div>
              )}
            </div>
          )}

          {/* Big Score Summary Card */}
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-1 flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50 border-2 border-sky-200">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  Tổng điểm đạt được
                </span>
                <div className="text-4xl sm:text-5xl font-black text-slate-900 mt-2">
                  {scoreLabel}
                </div>
                <div className="mt-2 px-3 py-1 rounded-full bg-white border border-sky-200 text-sm font-extrabold text-sky-700">
                  Độ chính xác: {evaluation.accuracyPercent}%
                </div>
              </div>

              <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-4">
                  <div className="text-xs font-extrabold text-emerald-700 uppercase">Câu đúng</div>
                  <div className="text-3xl font-black text-emerald-700 mt-1">
                    {evaluation.correctCount}
                  </div>
                  <div className="text-xs text-emerald-600 font-semibold mt-0.5">
                    trên {evaluation.total} câu
                  </div>
                </div>

                <div className="rounded-2xl bg-rose-50 border-2 border-rose-200 p-4">
                  <div className="text-xs font-extrabold text-rose-700 uppercase">
                    Sai / Bỏ trống
                  </div>
                  <div className="text-3xl font-black text-rose-700 mt-1">
                    {evaluation.total - evaluation.correctCount}
                  </div>
                  <div className="text-xs text-rose-600 font-semibold mt-0.5">
                    Cần ôn lại ngay
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-1 rounded-2xl bg-slate-50 border-2 border-slate-200 p-4">
                  <div className="text-xs font-extrabold text-slate-600 uppercase">
                    Thời gian làm bài
                  </div>
                  <div className="text-3xl font-black text-slate-800 mt-1 font-mono">
                    {formatTime(timeSpentSec)}
                  </div>
                  <div className="text-xs text-slate-500 font-semibold mt-0.5">
                    Giới hạn {durationMinutes}:00
                  </div>
                </div>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="mt-6 pt-6 border-t-2 border-slate-100 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReviewFilter('all');
                  setCurrentIndex(0);
                  setPhase('review');
                }}
                className="btn-duo-blue px-6 py-3 rounded-2xl font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
              >
                <Eye className="w-5 h-5" />
                Xem lại chi tiết toàn bộ {evaluation.total} câu
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="btn-duo-outline px-5 py-3 rounded-2xl font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại bài thi
              </button>

              <button
                type="button"
                onClick={onExit}
                className="btn-duo-outline px-5 py-3 rounded-2xl font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer ml-auto"
              >
                Quay lại
              </button>
            </div>
          </div>

          {/* Domain Breakdown Chart */}
          <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2.5 mb-5">
              <BarChart3 className="w-6 h-6 text-[#1CB0F6]" />
              <div>
                <h2 className="text-lg font-black text-slate-800">
                  Phân tích năng lực theo 4 mảng Tư duy Toán học TSA
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-semibold">
                  Xác định điểm mạnh và mảng kiến thức cần ưu tiên ôn tập trước kỳ thi ĐHBK Hà Nội
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {ALL_DOMAINS.map((domain) => {
                const stat = evaluation.domainStats[domain];
                if (stat.total === 0) return null;
                const pct = Math.round((stat.correct / stat.total) * 100);
                const meta = DOMAIN_META[domain];

                return (
                  <div key={domain} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${meta.bgBadge} ${meta.textBadge} ${meta.border}`}
                        >
                          {meta.label}
                        </span>
                        <span className="font-bold text-slate-600">
                          {stat.correct} / {stat.total} câu đúng
                        </span>
                      </div>
                      <span className="font-black text-slate-800">{pct}%</span>
                    </div>
                    <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${meta.colorBar}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {evaluation.weakestDomain && (
              <div className="mt-6 rounded-2xl bg-amber-50 border-2 border-amber-200 p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900">
                  <span className="font-extrabold">Khuyến nghị cải thiện: </span>
                  {evaluation.lowestPct < 80 ? (
                    <>
                      Mảng{' '}
                      <strong className="font-black">
                        {DOMAIN_META[evaluation.weakestDomain].label}
                      </strong>{' '}
                      đang đạt {evaluation.lowestPct}%. Hãy bấm{' '}
                      <strong>"Xem lại chi tiết toàn bộ {evaluation.total} câu"</strong> để học kỹ
                      quy trình bấm máy Casio 580VN X và lời giải tự luận cho các câu sai ở mảng này.
                    </>
                  ) : (
                    <>
                      Phong độ rất ấn tượng trên tất cả các mảng (mảng thấp nhất{' '}
                      <strong className="font-black">
                        {DOMAIN_META[evaluation.weakestDomain].label}
                      </strong>{' '}
                      cũng đạt {evaluation.lowestPct}%). Hãy rà soát lại các bẫy chống Casio để tối
                      ưu tốc độ làm bài!
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // REVIEW MODE (DETAILED SOLUTIONS FOR EVERY QUESTION)
  // =========================================================================
  if (phase === 'review') {
    const activeReviewIndex = filteredReviewIndices.includes(currentIndex)
      ? currentIndex
      : (filteredReviewIndices[0] ?? 0);
    const reviewQuestion = questions[activeReviewIndex];
    const reviewAns = reviewQuestion ? answers[reviewQuestion.id] : undefined;
    const reviewIsCorrect = reviewQuestion ? isQuestionCorrect(reviewQuestion, reviewAns) : false;
    const posInFiltered = filteredReviewIndices.indexOf(activeReviewIndex);

    return (
      <div className="min-h-screen bg-[#F7F9FA] pb-16">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-white border-b-2 border-slate-200 px-4 sm:px-6 py-3">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPhase('report')}
                className="btn-duo-outline px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Bảng điểm
              </button>
              <div>
                <h1 className="text-sm sm:text-base font-black text-slate-800 line-clamp-1">
                  Xem lại lời giải chi tiết — {title}
                </h1>
                <p className="text-xs font-bold text-slate-500">
                  Kết quả: {evaluation.correctCount}/{evaluation.total} đúng (
                  {evaluation.accuracyPercent}%)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsCalcOpen((v) => !v)}
                className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer border-2 ${
                  isCalcOpen
                    ? 'bg-sky-100 border-sky-400 text-sky-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span className="hidden sm:inline">Máy tính Casio 580</span>
              </button>
              <button
                type="button"
                onClick={onExit}
                className="btn-duo-outline px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                Thoát
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
          {/* Filter bar */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {(
              [
                { key: 'all', label: `Tất cả (${questions.length})` },
                { key: 'correct', label: `Làm đúng (${evaluation.correctCount})` },
                {
                  key: 'incorrect',
                  label: `Sai / Bỏ trống (${questions.length - evaluation.correctCount})`,
                },
                { key: 'flagged', label: `Đã cắm cờ (${flaggedCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setReviewFilter(tab.key);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition cursor-pointer ${
                  reviewFilter === tab.key
                    ? 'bg-[#1CB0F6] text-white border-[#1488C4]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className={`grid gap-6 items-start ${
              isCalcOpen
                ? 'grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_360px]'
                : 'grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]'
            }`}
          >
            {/* Left Review Palette */}
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 lg:sticky lg:top-20">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                Danh sách câu hỏi
              </div>
              <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const correct = evaluation.perQuestion[idx]?.correct;
                  const isFlag = Boolean(flagged[q.id]);
                  const isActive = idx === activeReviewIndex;
                  const isInFilter = filteredReviewIndices.includes(idx);

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        if (!isInFilter) setReviewFilter('all');
                        setCurrentIndex(idx);
                      }}
                      className={`relative h-9 rounded-xl text-xs font-extrabold border-2 transition cursor-pointer flex items-center justify-center ${
                        correct
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : 'bg-rose-50 border-rose-400 text-rose-800'
                      } ${isActive ? 'ring-2 ring-offset-1 ring-[#1CB0F6] scale-105' : ''} ${
                        !isInFilter ? 'opacity-35' : ''
                      }`}
                    >
                      {idx + 1}
                      {isFlag && (
                        <Flag className="w-2.5 h-2.5 text-amber-500 fill-amber-500 absolute -top-1 -right-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center Detailed Review Card */}
            <div className="space-y-5 min-w-0">
              {filteredReviewIndices.length === 0 || !reviewQuestion ? (
                <div className="bg-white rounded-2xl border-2 border-slate-200 p-10 text-center">
                  <p className="text-slate-500 font-bold">
                    Không có câu hỏi nào khớp với bộ lọc hiện tại.
                  </p>
                </div>
              ) : (
                <>
                  <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-7 shadow-sm space-y-5">
                    {/* Question Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-xl bg-slate-900 text-white text-xs font-black">
                          Câu {activeReviewIndex + 1} / {questions.length}
                        </span>
                        {reviewQuestion.topicDomain && (
                          <span
                            className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${
                              DOMAIN_META[reviewQuestion.topicDomain].bgBadge
                            } ${DOMAIN_META[reviewQuestion.topicDomain].textBadge} ${
                              DOMAIN_META[reviewQuestion.topicDomain].border
                            }`}
                          >
                            {DOMAIN_META[reviewQuestion.topicDomain].label}
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">
                          {getQuestionTypeLabel(reviewQuestion.type)}
                        </span>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1.5 ${
                          reviewIsCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {reviewIsCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            Chính xác (+1 điểm)
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            Chưa chính xác (0 điểm)
                          </>
                        )}
                      </span>
                    </div>

                    {/* Prompt */}
                    <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                      <MathText text={reviewQuestion.prompt} />
                    </div>

                    {/* User Answer vs Correct Answer */}
                    {reviewQuestion.type === 'multiple-choice' && reviewQuestion.options && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {reviewQuestion.options.map((opt) => {
                          const isUserChoice = reviewAns?.mcOptionId === opt.id;
                          const isCorrectOpt = reviewQuestion.correctOptionId === opt.id;
                          let style = 'bg-white border-slate-200 text-slate-700';
                          if (isCorrectOpt) {
                            style = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                          } else if (isUserChoice && !isCorrectOpt) {
                            style = 'bg-rose-50 border-rose-500 text-rose-950';
                          }

                          return (
                            <div
                              key={opt.id}
                              className={`rounded-2xl border-2 p-3.5 flex items-start gap-3 ${style}`}
                            >
                              <span
                                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                                  isCorrectOpt
                                    ? 'bg-emerald-500 text-white'
                                    : isUserChoice
                                      ? 'bg-rose-500 text-white'
                                      : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {opt.label}
                              </span>
                              <div className="text-sm font-semibold flex-1">
                                <MathText text={opt.content} />
                                {isCorrectOpt && (
                                  <div className="text-xs font-extrabold text-emerald-700 mt-1">
                                    ✓ Đáp án đúng
                                  </div>
                                )}
                                {isUserChoice && !isCorrectOpt && (
                                  <div className="text-xs font-extrabold text-rose-700 mt-1">
                                    ✗ Lựa chọn của bạn
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {reviewQuestion.type === 'true-false' && reviewQuestion.statements && (
                      <div className="space-y-3">
                        {reviewQuestion.statements.map((st) => {
                          const userVal = reviewAns?.tfMap?.[st.id];
                          const isMatch = userVal === st.isTrue;
                          return (
                            <div
                              key={st.id}
                              className={`rounded-2xl border-2 p-4 space-y-2 ${
                                isMatch
                                  ? 'bg-emerald-50/70 border-emerald-300'
                                  : 'bg-rose-50/70 border-rose-300'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="text-sm font-bold text-slate-800">
                                  <span className="font-black text-sky-700 mr-1.5">
                                    {st.label})
                                  </span>
                                  <MathText text={st.content} />
                                </div>
                                <div className="flex flex-col items-end gap-1 shrink-0 text-xs font-extrabold">
                                  <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700">
                                    Đáp án: {st.isTrue ? 'ĐÚNG' : 'SAI'}
                                  </span>
                                  <span
                                    className={isMatch ? 'text-emerald-700' : 'text-rose-700'}
                                  >
                                    Bạn chọn:{' '}
                                    {typeof userVal === 'boolean'
                                      ? userVal
                                        ? 'Đúng'
                                        : 'Sai'
                                      : 'Bỏ trống'}
                                  </span>
                                </div>
                              </div>
                              <div className="text-xs text-slate-600 bg-white/80 rounded-xl p-2.5 border border-slate-200">
                                <MathText text={st.explanation} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {reviewQuestion.type === 'short-answer' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                          className={`rounded-2xl border-2 p-4 ${
                            reviewIsCorrect
                              ? 'bg-emerald-50 border-emerald-400'
                              : 'bg-rose-50 border-rose-400'
                          }`}
                        >
                          <div className="text-xs font-extrabold uppercase text-slate-500">
                            Câu trả lời của bạn
                          </div>
                          <div className="text-lg font-black mt-1 font-mono text-slate-900">
                            {reviewAns?.shortText?.trim() || '(Bỏ trống)'}{' '}
                            {reviewQuestion.unit ? reviewQuestion.unit : ''}
                          </div>
                        </div>
                        <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4">
                          <div className="text-xs font-extrabold uppercase text-emerald-700">
                            Đáp án chính xác
                          </div>
                          <div className="text-lg font-black mt-1 font-mono text-emerald-900">
                            {reviewQuestion.acceptedAnswers?.[0] ?? '—'}{' '}
                            {reviewQuestion.unit ? reviewQuestion.unit : ''}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Common Mistake Warning */}
                    {reviewQuestion.commonMistake && (
                      <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div className="text-sm text-amber-950">
                          <div className="font-black text-amber-800 mb-0.5">
                            Bẫy thường gặp cần tránh
                          </div>
                          <MathText text={reviewQuestion.commonMistake} />
                        </div>
                      </div>
                    )}

                    {/* Method 1: Casio fx-580VN X */}
                    <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-4 sm:p-5 space-y-3">
                      <div className="flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-sky-600" />
                        <h3 className="text-sm sm:text-base font-black text-sky-900">
                          Cách 1: Bấm máy Casio fx-580VN X từng bước
                        </h3>
                        {reviewQuestion.casioModeHint && (
                          <span className="ml-auto px-2.5 py-0.5 rounded-lg bg-sky-600 text-white text-xs font-extrabold font-mono">
                            MODE: {reviewQuestion.casioModeHint}
                          </span>
                        )}
                      </div>

                      {reviewQuestion.isAntiCasio ? (
                        <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 flex items-start gap-3">
                          <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          <div className="text-sm text-rose-900 font-semibold">
                            <span className="font-black">Câu hỏi chống Casio (Anti-Casio): </span>
                            Dạng bài này chứa tham số ẩn / suy luận định tính hoặc cấu trúc mà máy
                            tính bỏ túi không thể ra trực tiếp đáp án. Hãy áp dụng{' '}
                            <strong>Cách 2 (Giải tay tự luận)</strong> bên dưới để xử lý nhanh và
                            chắc chắn!
                          </div>
                        </div>
                      ) : null}

                      {reviewQuestion.casioSteps && reviewQuestion.casioSteps.length > 0 && (
                        <div className="space-y-3">
                          {reviewQuestion.casioSteps.map((step) => (
                            <div
                              key={step.stepNumber}
                              className="bg-white rounded-xl border border-sky-200 p-3.5 space-y-2"
                            >
                              <div className="text-xs sm:text-sm font-extrabold text-slate-800">
                                Bước {step.stepNumber}: <MathText text={step.title} />
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {step.keys.map((tk, kIdx) => (
                                  <KeyChip key={kIdx} token={tk} />
                                ))}
                              </div>
                              {step.screenPreview && (
                                <div className="rounded-lg bg-[#d8e6d1] border border-emerald-800/30 px-3 py-1.5 font-mono text-xs text-slate-900 font-bold">
                                  LCD: {step.screenPreview}
                                </div>
                              )}
                              <div className="text-xs sm:text-sm text-slate-600">
                                <MathText text={step.note} />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Method 2: Manual Analytical Solution */}
                    <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-2.5">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-emerald-600" />
                        <h3 className="text-sm sm:text-base font-black text-emerald-900">
                          Cách 2: Giải tay tự luận chi tiết
                        </h3>
                      </div>
                      <div className="text-sm text-slate-800 leading-relaxed bg-white rounded-xl border border-emerald-200 p-4 space-y-2">
                        {reviewQuestion.manualSolution && (
                          <div>
                            <MathText text={reviewQuestion.manualSolution} />
                          </div>
                        )}
                        {reviewQuestion.mathExplanation &&
                          reviewQuestion.mathExplanation !== reviewQuestion.manualSolution && (
                            <div className="pt-2 border-t border-slate-100 text-slate-600">
                              <span className="font-extrabold text-emerald-700">Kết luận: </span>
                              <MathText text={reviewQuestion.mathExplanation} />
                            </div>
                          )}
                      </div>
                    </div>
                  </div>

                  {/* Review Prev/Next */}
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={posInFiltered <= 0}
                      onClick={() => {
                        if (posInFiltered > 0) {
                          setCurrentIndex(filteredReviewIndices[posInFiltered - 1]);
                        }
                      }}
                      className="btn-duo-outline px-5 py-2.5 rounded-2xl text-sm font-extrabold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Câu trước
                    </button>

                    <button
                      type="button"
                      disabled={posInFiltered >= filteredReviewIndices.length - 1}
                      onClick={() => {
                        if (posInFiltered < filteredReviewIndices.length - 1) {
                          setCurrentIndex(filteredReviewIndices[posInFiltered + 1]);
                        }
                      }}
                      className="btn-duo-blue px-5 py-2.5 rounded-2xl text-sm font-extrabold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                    >
                      Câu tiếp theo
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Desktop Side-Docked Casio in Review Mode */}
            {isCalcOpen && (
              <div className="hidden lg:block sticky top-20">
                <div className="bg-white rounded-2xl border-2 border-slate-200 p-3 shadow-sm">
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
                    <span className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                      <Calculator className="w-4 h-4 text-sky-600" />
                      Casio fx-580VN X
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsCalcOpen(false)}
                      className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                      aria-label="Đóng máy tính"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <Casio580VNX mode="embedded" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Casio Drawer in Review Mode */}
        {isCalcOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 flex items-end justify-center">
            <div className="bg-white w-full max-w-md rounded-t-3xl p-4 max-h-[88vh] overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <span className="font-black text-slate-800 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-sky-600" />
                  Casio fx-580VN X
                </span>
                <button
                  type="button"
                  onClick={() => setIsCalcOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-100 text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <Casio580VNX mode="embedded" />
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // RUNNING EXAM MODE (STRICT — NO HINTS, NO EXPLANATIONS)
  // =========================================================================
  const currentAns = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isCurrentFlagged = currentQuestion ? Boolean(flagged[currentQuestion.id]) : false;
  const unansweredCount = questions.length - answeredCount;

  const renderPaletteGrid = (onSelect?: () => void) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
        <span>
          Đã làm: <strong className="text-[#1CB0F6]">{answeredCount}</strong>/{questions.length}
        </span>
        <span>
          Cắm cờ: <strong className="text-amber-600">{flaggedCount}</strong>
        </span>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
        {questions.map((q, idx) => {
          const answered = isQuestionAnswered(q, answers[q.id]);
          const isFlag = Boolean(flagged[q.id]);
          const isActive = idx === currentIndex;

          let tileClass = 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200';
          if (isFlag) {
            tileClass = 'bg-amber-100 border-amber-400 text-amber-900';
          } else if (answered) {
            tileClass = 'bg-[#1CB0F6] border-[#1488C4] text-white';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                onSelect?.();
              }}
              className={`relative h-9 rounded-xl text-xs font-extrabold border-2 transition cursor-pointer flex items-center justify-center ${tileClass} ${
                isActive ? 'ring-2 ring-offset-2 ring-slate-900 scale-105 z-10' : ''
              }`}
              title={`Câu ${idx + 1}${isFlag ? ' (Đánh dấu xem lại)' : answered ? ' (Đã làm)' : ' (Chưa làm)'}`}
            >
              {idx + 1}
              {isFlag && (
                <Flag className="w-2.5 h-2.5 text-amber-600 fill-amber-500 absolute -top-1 -right-1" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-1.5 text-[11px] font-bold text-slate-500">
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-slate-200 border border-slate-300 inline-block" />
          Chưa làm
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-[#1CB0F6] inline-block" />
          Đã làm
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-amber-300 border border-amber-500 inline-block" />
          Cắm cờ
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9FA] flex flex-col">
      {/* Top Exam Bar */}
      <header className="sticky top-0 z-30 bg-white border-b-2 border-slate-200 px-3 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onExit}
              className="p-2 rounded-xl border-2 border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer shrink-0"
              title="Thoát phòng thi"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[10px] font-black uppercase tracking-wider">
                  {mode === 'mock-exam' ? 'Phòng thi TSA' : 'Boss Test'}
                </span>
                <h1 className="text-sm sm:text-base font-black text-slate-800 truncate">{title}</h1>
              </div>
              <p className="hidden md:block text-xs font-semibold text-slate-500 truncate">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Center Countdown Timer */}
          <div
            className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl border-2 font-mono text-sm sm:text-base font-black shrink-0 ${
              isUrgent
                ? 'bg-rose-50 border-rose-500 text-rose-600 animate-pulse'
                : 'bg-slate-900 border-slate-900 text-white'
            }`}
          >
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>{formatTime(remainingSec)}</span>
          </div>

          {/* Right Controls: Casio Toggle + Mobile Palette + Submit */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCalcOpen((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 border-2 transition cursor-pointer ${
                isCalcOpen
                  ? 'bg-[#1CB0F6] text-white border-[#1488C4]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span className="hidden md:inline">Máy tính Casio 580</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobilePaletteOpen(true)}
              className="lg:hidden px-2.5 py-2 rounded-xl text-xs font-extrabold bg-white text-slate-700 border-2 border-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <Grid className="w-4 h-4" />
              <span>
                {answeredCount}/{questions.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsSubmitModalOpen(true)}
              className="btn-duo-green px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Nộp bài</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Exam Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5">
        <div
          className={`grid gap-5 items-start ${
            isCalcOpen
              ? 'grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_360px]'
              : 'grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]'
          }`}
        >
          {/* Left Desktop Question Palette */}
          <aside className="hidden lg:block bg-white rounded-2xl border-2 border-slate-200 p-4 sticky top-20 shadow-xs">
            <div className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
              Bảng câu hỏi (1–{questions.length})
            </div>
            {renderPaletteGrid()}
            <button
              type="button"
              onClick={() => setIsSubmitModalOpen(true)}
              className="mt-4 w-full btn-duo-green py-2.5 rounded-xl text-sm font-extrabold cursor-pointer"
            >
              Nộp bài thi
            </button>
          </aside>

          {/* Center Question Area */}
          <section className="min-w-0 space-y-4">
            {currentQuestion && (
              <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-7 shadow-xs space-y-5">
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-slate-900 text-white text-xs font-black">
                      Câu {currentIndex + 1} / {questions.length}
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600 text-xs font-extrabold">
                      {getQuestionTypeLabel(currentQuestion.type)}
                    </span>
                    {currentQuestion.topicDomain && (
                      <span
                        className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${
                          DOMAIN_META[currentQuestion.topicDomain].bgBadge
                        } ${DOMAIN_META[currentQuestion.topicDomain].textBadge} ${
                          DOMAIN_META[currentQuestion.topicDomain].border
                        }`}
                      >
                        {DOMAIN_META[currentQuestion.topicDomain].label}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFlag(currentQuestion.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 flex items-center gap-1.5 transition cursor-pointer ${
                      isCurrentFlagged
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Flag
                      className={`w-3.5 h-3.5 ${
                        isCurrentFlagged ? 'text-amber-600 fill-amber-500' : ''
                      }`}
                    />
                    {isCurrentFlagged ? 'Đã cắm cờ xem lại' : 'Đánh dấu xem lại'}
                  </button>
                </div>

                {/* Question Prompt */}
                <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  <MathText text={currentQuestion.prompt} />
                </div>

                {/* Multiple Choice Input */}
                {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {currentQuestion.options.map((opt) => {
                      const isSelected = currentAns?.mcOptionId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectMc(currentQuestion.id, opt.id)}
                          className={`text-left rounded-2xl border-2 border-b-4 p-4 flex items-start gap-3 transition cursor-pointer ${
                            isSelected
                              ? 'bg-sky-50 border-[#1CB0F6] text-slate-900'
                              : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black shrink-0 ${
                              isSelected
                                ? 'bg-[#1CB0F6] text-white'
                                : 'bg-slate-100 text-slate-600 border border-slate-200'
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span className="text-sm sm:text-base font-bold pt-0.5">
                            <MathText text={opt.content} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* True / False (4 statements a-d) Input */}
                {currentQuestion.type === 'true-false' && currentQuestion.statements && (
                  <div className="space-y-3 pt-1">
                    <p className="text-xs font-extrabold text-slate-500">
                      Chọn Đúng hoặc Sai cho cả 4 mệnh đề dưới đây:
                    </p>
                    {currentQuestion.statements.map((st) => {
                      const val = currentAns?.tfMap?.[st.id];
                      return (
                        <div
                          key={st.id}
                          className="rounded-2xl border-2 border-slate-200 bg-slate-50/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="text-sm sm:text-base font-bold text-slate-800">
                            <span className="font-black text-[#1CB0F6] mr-2">{st.label})</span>
                            <MathText text={st.content} />
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleSelectTf(currentQuestion.id, st.id, true)}
                              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition cursor-pointer ${
                                val === true
                                  ? 'bg-[#58CC02] text-white border-[#46A302]'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              Đúng
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSelectTf(currentQuestion.id, st.id, false)}
                              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition cursor-pointer ${
                                val === false
                                  ? 'bg-rose-500 text-white border-rose-700'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              Sai
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Short Answer Input */}
                {currentQuestion.type === 'short-answer' && (
                  <div className="pt-2 space-y-2">
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Nhập đáp án của bạn (số nguyên, số thập phân hoặc phân số dạng a/b):
                    </label>
                    <div className="flex items-center gap-3 max-w-md">
                      <input
                        type="text"
                        value={currentAns?.shortText ?? ''}
                        onChange={(e) => handleChangeShort(currentQuestion.id, e.target.value)}
                        placeholder={currentQuestion.placeholder ?? 'Ví dụ: 12 hoặc 3/2 hoặc 2.5'}
                        className="w-full rounded-2xl border-2 border-slate-300 focus:border-[#1CB0F6] focus:outline-none px-4 py-3 text-base font-extrabold font-mono text-slate-900 bg-white"
                      />
                      {currentQuestion.unit && (
                        <span className="text-sm font-extrabold text-slate-600 shrink-0">
                          {currentQuestion.unit}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="btn-duo-outline px-5 py-3 rounded-2xl text-sm font-extrabold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Câu trước
              </button>

              <div className="text-xs font-extrabold text-slate-500 hidden sm:block">
                Chế độ thi nghiêm túc — Đáp án & hướng dẫn Casio sẽ mở sau khi nộp bài
              </div>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="btn-duo-blue px-6 py-3 rounded-2xl text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  Câu tiếp theo
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="btn-duo-green px-6 py-3 rounded-2xl text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Hoàn thành & Nộp bài
                </button>
              )}
            </div>
          </section>

          {/* Right Desktop Side-Docked Casio Panel (Never overlaps question!) */}
          {isCalcOpen && (
            <aside className="hidden lg:block sticky top-20">
              <div className="bg-white rounded-2xl border-2 border-slate-200 p-3 shadow-sm">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
                  <span className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                    <Calculator className="w-4 h-4 text-[#1CB0F6]" />
                    Casio fx-580VN X (Phòng thi)
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsCalcOpen(false)}
                    className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                    aria-label="Ẩn máy tính"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <Casio580VNX mode="embedded" />
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Mobile Slide-Up Casio Drawer */}
      {isCalcOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-3xl p-4 max-h-[88vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="font-black text-slate-800 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#1CB0F6]" />
                Casio fx-580VN X
              </span>
              <button
                type="button"
                onClick={() => setIsCalcOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <Casio580VNX mode="embedded" />
          </div>
        </div>
      )}

      {/* Mobile Question Palette Drawer */}
      {isMobilePaletteOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="font-black text-slate-800">
                Bảng câu hỏi (1–{questions.length})
              </span>
              <button
                type="button"
                onClick={() => setIsMobilePaletteOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderPaletteGrid(() => setIsMobilePaletteOpen(false))}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border-2 border-slate-200 max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  unansweredCount > 0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                }`}
              >
                {unansweredCount > 0 ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : (
                  <CheckCircle2 className="w-6 h-6" />
                )}
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900">Xác nhận nộp bài?</h2>
                <p className="text-xs font-bold text-slate-500">
                  Thời gian còn lại: {formatTime(remainingSec)}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm font-bold text-slate-700">
              <div className="flex justify-between">
                <span>Số câu đã hoàn thành:</span>
                <span className="text-[#1CB0F6] font-black">
                  {answeredCount} / {questions.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Số câu chưa làm:</span>
                <span className={unansweredCount > 0 ? 'text-rose-600 font-black' : 'text-emerald-600 font-black'}>
                  {unansweredCount}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Số câu đang cắm cờ xem lại:</span>
                <span className="text-amber-600 font-black">{flaggedCount}</span>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs font-bold text-amber-900">
                Bạn vẫn còn <strong>{unansweredCount} câu chưa trả lời</strong>. Các câu bỏ trống sẽ
                tính 0 điểm. Bạn có chắc chắn muốn nộp bài ngay bây giờ?
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="btn-duo-outline px-5 py-2.5 rounded-2xl text-sm font-extrabold cursor-pointer"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={finalizeExam}
                className="btn-duo-green px-6 py-2.5 rounded-2xl text-sm font-extrabold cursor-pointer"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
