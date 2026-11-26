import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Flame,
  Heart,
  Infinity as InfinityIcon,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { Casio580VNX } from '../calculator';
import { useProgressStore } from '../../store/useProgressStore';
import { generateSingleVariant } from '../../utils/variantGenerator';
import type { CalculatorMode, Lesson, Question } from '../../types/curriculum';
import { StudyGuideView } from './StudyGuideView';
import {
  AnswerState,
  QuestionCard,
  createEmptyAnswerState,
  evaluateQuestionAnswer,
  getCorrectAnswerSummary,
  isAnswerComplete,
} from './QuestionCard';
import { CasioStepsGuide } from './CasioStepsGuide';
import { DetailedSolutionBox } from './DetailedSolutionBox';
import { MathText } from './MathText';

interface LessonViewProps {
  lesson: Lesson;
  onExit: () => void;
}

type LessonTab = 'study' | 'practice' | 'endless';

function mapModeHintToCalculatorMode(
  hint?: Question['casioModeHint']
): CalculatorMode {
  if (
    hint === 'COMP' ||
    hint === 'CMPLX' ||
    hint === 'VECTOR' ||
    hint === 'STAT' ||
    hint === 'TABLE' ||
    hint === 'EQN'
  ) {
    return hint;
  }
  return 'COMP';
}

export const LessonView: React.FC<LessonViewProps> = ({ lesson, onExit }) => {
  const {
    hearts,
    maxHearts,
    streak,
    completedLessons,
    studiedLessons,
    loseHeart,
    refillHearts,
    markLessonStudied,
    completeLesson,
    recordEndlessDrill,
  } = useProgressStore();

  // Always start on Mandatory Screen 1: Study Guide
  const [activeTab, setActiveTab] = useState<LessonTab>('study');
  const [isPracticeComplete, setIsPracticeComplete] = useState(false);

  // Practice state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState<AnswerState>(createEmptyAnswerState);
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  // Endless variant drill state
  const [endlessQuestion, setEndlessQuestion] = useState<Question>(() =>
    generateSingleVariant(lesson)
  );
  const [endlessCount, setEndlessCount] = useState(1);
  const [endlessCorrect, setEndlessCorrect] = useState(0);
  const [endlessAnswer, setEndlessAnswer] = useState<AnswerState>(createEmptyAnswerState);
  const [endlessChecked, setEndlessChecked] = useState(false);
  const [endlessIsCorrect, setEndlessIsCorrect] = useState(false);

  // Mobile slide-up Casio drawer
  const [mobileCasioOpen, setMobileCasioOpen] = useState(false);

  // Completion stats preview
  const [earnedXpPreview, setEarnedXpPreview] = useState(lesson.xpReward);
  const [heartRestoredOnComplete, setHeartRestoredOnComplete] = useState(false);

  // Reset when lesson changes
  useEffect(() => {
    setActiveTab('study');
    setIsPracticeComplete(false);
    setQuestionIndex(0);
    setAnswer(createEmptyAnswerState());
    setIsChecked(false);
    setIsCorrect(false);
    setCorrectCount(0);
    setEndlessQuestion(generateSingleVariant(lesson));
    setEndlessCount(1);
    setEndlessCorrect(0);
    setEndlessAnswer(createEmptyAnswerState());
    setEndlessChecked(false);
    setEndlessIsCorrect(false);
    setMobileCasioOpen(false);
  }, [lesson]);

  const questions = lesson.questions;
  const totalQuestions = questions.length;
  const currentPracticeQuestion: Question | undefined = questions[questionIndex];

  const activeQuestion =
    activeTab === 'endless' ? endlessQuestion : currentPracticeQuestion;
  const activeAnswer = activeTab === 'endless' ? endlessAnswer : answer;
  const activeChecked = activeTab === 'endless' ? endlessChecked : isChecked;
  const activeIsCorrect = activeTab === 'endless' ? endlessIsCorrect : isCorrect;

  const progressPct = useMemo(() => {
    if (activeTab === 'study') return studiedLessons[lesson.id] ? 15 : 8;
    if (activeTab === 'endless') return 100;
    if (isPracticeComplete) return 100;
    if (totalQuestions === 0) return 100;
    const completedSteps = questionIndex + (isChecked ? 1 : 0);
    return Math.min(100, Math.round(15 + (completedSteps / totalQuestions) * 85));
  }, [activeTab, studiedLessons, lesson.id, isPracticeComplete, questionIndex, isChecked, totalQuestions]);

  const handleStartPracticeFromGuide = () => {
    markLessonStudied(lesson.id);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEndless = () => {
    markLessonStudied(lesson.id);
    setEndlessQuestion(generateSingleVariant(lesson));
    setEndlessAnswer(createEmptyAnswerState());
    setEndlessChecked(false);
    setEndlessIsCorrect(false);
    setActiveTab('endless');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canCheck =
    Boolean(activeQuestion) &&
    !activeChecked &&
    (activeTab === 'endless' || hearts > 0) &&
    isAnswerComplete(activeQuestion!, activeAnswer);

  const handleCheck = () => {
    if (!activeQuestion || activeChecked) return;
    if (activeTab === 'practice' && hearts <= 0) return;

    const ok = evaluateQuestionAnswer(activeQuestion, activeAnswer);

    if (activeTab === 'endless') {
      setEndlessChecked(true);
      setEndlessIsCorrect(ok);
      if (ok) {
        setEndlessCorrect((c) => c + 1);
        recordEndlessDrill(15);
      }
      return;
    }

    setIsChecked(true);
    setIsCorrect(ok);
    if (ok) {
      setCorrectCount((c) => c + 1);
    } else {
      loseHeart();
    }
  };

  const handleNext = () => {
    if (activeTab === 'endless') {
      setEndlessQuestion(generateSingleVariant(lesson));
      setEndlessCount((c) => c + 1);
      setEndlessAnswer(createEmptyAnswerState());
      setEndlessChecked(false);
      setEndlessIsCorrect(false);
      return;
    }

    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((i) => i + 1);
      setAnswer(createEmptyAnswerState());
      setIsChecked(false);
      setIsCorrect(false);
    } else {
      const existing = completedLessons[lesson.id];
      const accuracy = totalQuestions > 0 ? correctCount / totalQuestions : 1;
      const estimatedXp = existing
        ? Math.max(10, Math.round(lesson.xpReward * 0.3 * Math.max(0.5, accuracy)))
        : Math.max(20, Math.round(lesson.xpReward * Math.max(0.6, accuracy)));

      setEarnedXpPreview(estimatedXp);
      setHeartRestoredOnComplete(hearts < maxHearts);
      completeLesson(lesson.id, correctCount, totalQuestions, lesson.xpReward);
      setIsPracticeComplete(true);
    }
  };

  const handleRestartPractice = () => {
    setIsPracticeComplete(false);
    setQuestionIndex(0);
    setAnswer(createEmptyAnswerState());
    setIsChecked(false);
    setIsCorrect(false);
    setCorrectCount(0);
    setActiveTab('practice');
  };

  const accuracyPct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;

  const isQuizSurfaceVisible =
    (activeTab === 'practice' && !isPracticeComplete && Boolean(currentPracticeQuestion)) ||
    activeTab === 'endless';

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FA]">
      {/* Sticky Lesson Header + 2-Stage Tab Switcher */}
      <header className="sticky top-0 z-30 border-b-2 border-[#E5E5E5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 pt-3 pb-2.5 space-y-2.5">
          {/* Row 1: Exit, Title + Progress, Hearts */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onExit}
              aria-label="Thoát bài học"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#E5E5E5] bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[2.5]" />
            </button>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
                      lesson.mode === 'casio'
                        ? 'bg-[#E0F2FE] text-[#0369A1]'
                        : lesson.mode === 'thinking'
                          ? 'bg-[#F3E8FF] text-[#7E22CE]'
                          : 'bg-[#FEF3C7] text-[#B45309]'
                    }`}
                  >
                    {lesson.mode === 'casio' ? (
                      <>
                        <Calculator className="h-3 w-3" /> Bấm máy
                      </>
                    ) : lesson.mode === 'thinking' ? (
                      <>
                        <Lightbulb className="h-3 w-3" /> Tư duy
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3 w-3" /> Bấm máy + Tư duy
                      </>
                    )}
                  </span>
                  <h1 className="truncate text-xs sm:text-sm font-black text-[#2B2B2B]">
                    {lesson.code}: <MathText text={lesson.title} />
                  </h1>
                </div>
                <span className="text-xs font-extrabold text-[#58CC02] shrink-0">
                  {progressPct}%
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="h-full rounded-full bg-[#58CC02]"
                />
              </div>
            </div>

            {/* Hearts Counter */}
            <div
              className={`flex shrink-0 items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-sm font-black ${
                hearts === 0
                  ? 'border-[#FF4B4B] bg-[#FFDFE0] text-[#B91C1C]'
                  : 'border-[#E5E5E5] bg-white text-[#FF4B4B]'
              }`}
            >
              <Heart className={`h-4 w-4 ${hearts > 0 ? 'fill-current' : ''}`} />
              <span>{hearts}</span>
            </div>
          </div>

          {/* Row 2: 2-Stage Tab Switcher + Endless Practice Pill */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('study')}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'study'
                  ? 'border-[#1CB0F6] bg-[#E8F7FF] text-[#0369A1]'
                  : 'border-[#E5E5E5] bg-[#F7F9FA] text-slate-600 hover:bg-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>1. Lý thuyết & Cách bấm máy</span>
            </button>

            <button
              type="button"
              onClick={() => {
                markLessonStudied(lesson.id);
                setActiveTab('practice');
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'practice'
                  ? 'border-[#58CC02] bg-[#D7FFB8]/70 text-[#2D6A00]'
                  : 'border-[#E5E5E5] bg-[#F7F9FA] text-slate-600 hover:bg-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>2. Luyện tập ({totalQuestions} câu)</span>
            </button>

            <button
              type="button"
              onClick={handleOpenEndless}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ml-auto ${
                activeTab === 'endless'
                  ? 'border-[#CE82FF] bg-[#F3E8FF] text-[#7E22CE]'
                  : 'border-[#E5E5E5] bg-white text-[#7E22CE] hover:bg-[#FAF5FF]'
              }`}
            >
              <InfinityIcon className="h-3.5 w-3.5" />
              <span>Luyện thêm không giới hạn</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="flex-1">
        {/* TAB 1: MANDATORY STUDY GUIDE */}
        {activeTab === 'study' && (
          <StudyGuideView
            lesson={lesson}
            onStartPractice={handleStartPracticeFromGuide}
          />
        )}

        {/* TAB 2 (PRACTICE) & TAB 3 (ENDLESS VARIANT DRILL) */}
        {isQuizSurfaceVisible && activeQuestion && (
          <div className="mx-auto max-w-6xl px-3 sm:px-6 py-5 pb-40">
            {/* Endless Mode Header Banner */}
            {activeTab === 'endless' && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#CE82FF]/50 bg-[#FAF5FF] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#CE82FF] text-white">
                    <InfinityIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-black text-[#6B21A8]">
                      Chế độ Luyện thêm không giới hạn (Biến thể tự động)
                    </div>
                    <div className="text-xs font-semibold text-purple-700">
                      Câu biến thể #{endlessCount} • Không mất tim • +15 XP cho mỗi câu đúng!
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-purple-200 px-3 py-1 text-xs font-black text-[#7E22CE]">
                  Đúng: {endlessCorrect}/{endlessChecked ? endlessCount : endlessCount - 1}
                </div>
              </div>
            )}

            {/* Zero-Hearts Recovery Banner (Practice Mode) */}
            {activeTab === 'practice' && hearts === 0 && (
              <div className="mb-5 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border-2 border-[#FF4B4B] bg-[#FFDFE0] p-4">
                <div className="flex items-center gap-3">
                  <Heart className="h-7 w-7 text-[#FF4B4B] shrink-0" />
                  <div>
                    <div className="text-sm font-black text-[#991B1B]">
                      Bạn đã hết tim luyện tập!
                    </div>
                    <div className="text-xs font-semibold text-[#B91C1C]">
                      Hãy hồi đầy tim miễn phí để tiếp tục chinh phục bài học này nhé.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={refillHearts}
                  className="btn-duo-green rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Hồi tim luyện tập ({maxHearts} ❤️)
                </button>
              </div>
            )}

            {/* Desktop Split-Screen (Left: Question + Detailed Explanation | Right: Casio580VNX + CasioStepsGuide) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-4">
                <QuestionCard
                  question={activeQuestion}
                  questionIndex={activeTab === 'endless' ? endlessCount - 1 : questionIndex}
                  totalQuestions={activeTab === 'endless' ? endlessCount : totalQuestions}
                  answer={activeAnswer}
                  isChecked={activeChecked}
                  onChange={(next) => {
                    if (activeTab === 'endless') {
                      setEndlessAnswer(next);
                    } else {
                      setAnswer(next);
                    }
                  }}
                  onSubmitShortcut={canCheck ? handleCheck : undefined}
                />

                {/* Post-check Dual Solution Box (Auto-expanded when WRONG!) */}
                <AnimatePresence>
                  {activeChecked && (
                    <DetailedSolutionBox
                      question={activeQuestion}
                      isCorrect={activeIsCorrect}
                      defaultExpanded={lesson.mode === 'thinking'}
                    />
                  )}
                </AnimatePresence>

                {/* Mobile inline Casio Steps Guide preview when drawer is closed */}
                {activeQuestion.casioSteps && activeQuestion.casioSteps.length > 0 && (
                  <div className="lg:hidden">
                    <CasioStepsGuide
                      steps={activeQuestion.casioSteps}
                      questionId={activeQuestion.id}
                      modeHint={activeQuestion.casioModeHint}
                    />
                  </div>
                )}
              </div>

              {/* Right Column (Desktop Split-screen Embedded Casio580VNX + Step Guide) */}
              <div className="hidden lg:block lg:col-span-5 space-y-4 lg:sticky lg:top-28">
                <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-3.5 shadow-xs flex justify-center">
                  <Casio580VNX
                    key={`calc-${lesson.id}`}
                    mode="embedded"
                    initialCalculatorMode={mapModeHintToCalculatorMode(
                      activeQuestion.casioModeHint
                    )}
                    className="w-full"
                  />
                </div>

                {activeQuestion.casioSteps && activeQuestion.casioSteps.length > 0 && (
                  <CasioStepsGuide
                    steps={activeQuestion.casioSteps}
                    questionId={activeQuestion.id}
                    modeHint={activeQuestion.casioModeHint}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {/* PRACTICE COMPLETION CELEBRATION SCREEN */}
        {activeTab === 'practice' && isPracticeComplete && (
          <div className="mx-auto max-w-xl px-4 py-10 sm:py-14">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="rounded-3xl border-2 border-[#E5E5E5] border-b-4 bg-white p-6 sm:p-8 text-center shadow-sm space-y-6"
            >
              <motion.div
                initial={{ rotate: -10, scale: 0.8 }}
                animate={{ rotate: [0, -6, 6, 0], scale: 1 }}
                transition={{ duration: 0.6 }}
                className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#FFC800] to-[#FF9600] text-white shadow-lg ring-8 ring-amber-100"
              >
                <Trophy className="h-12 w-12" />
              </motion.div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D7FFB8] px-3 py-1 text-xs font-extrabold text-[#2D6A00]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Hoàn thành {lesson.code}!
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#2B2B2B]">
                  <MathText text={lesson.title} />
                </h2>
                <p className="text-sm font-semibold text-slate-500">
                  Tuyệt vời! Bạn đã mở khóa bài học tiếp theo trong lộ trình TSA!
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border-2 border-[#FFC800] bg-[#FFFBEB] p-3">
                  <div className="text-[11px] font-extrabold uppercase text-amber-700">
                    Kinh nghiệm
                  </div>
                  <div className="mt-1 flex items-center justify-center gap-1 text-xl font-black text-[#FF9600]">
                    <Zap className="h-5 w-5 fill-current" />+{earnedXpPreview}
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-[#58CC02] bg-[#F2FFE8] p-3">
                  <div className="text-[11px] font-extrabold uppercase text-[#2D6A00]">
                    Chính xác
                  </div>
                  <div className="mt-1 text-xl font-black text-[#58CC02]">
                    {accuracyPct}%
                  </div>
                  <div className="text-[11px] font-bold text-slate-500">
                    {correctCount}/{totalQuestions} câu
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-[#1CB0F6] bg-[#F0F9FF] p-3">
                  <div className="text-[11px] font-extrabold uppercase text-[#0369A1]">
                    Chuỗi ngày
                  </div>
                  <div className="mt-1 flex items-center justify-center gap-1 text-xl font-black text-[#FF9600]">
                    <Flame className="h-5 w-5 fill-current" />
                    {streak}
                  </div>
                </div>
              </div>

              {heartRestoredOnComplete && (
                <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-rose-600 flex items-center justify-center gap-2">
                  <Heart className="h-4 w-4 fill-current" />
                  <span>Thưởng hoàn thành bài học: +1 Tim luyện tập!</span>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenEndless}
                  className="btn-duo-purple w-full rounded-2xl px-5 py-3.5 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <InfinityIcon className="h-5 w-5" />
                  <span>Luyện thêm không giới hạn (Biến thể mới)</span>
                </button>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRestartPractice}
                    className="btn-duo-outline w-full sm:w-auto flex-1 rounded-2xl px-5 py-3 text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Luyện lại
                  </button>
                  <button
                    type="button"
                    onClick={onExit}
                    className="btn-duo-green w-full sm:w-auto flex-1 rounded-2xl px-5 py-3 text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Quay về lộ trình</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* MOBILE STICKY FLOATING "Mở máy tính Casio" BUTTON */}
      {isQuizSurfaceVisible && !mobileCasioOpen && (
        <button
          type="button"
          onClick={() => setMobileCasioOpen(true)}
          className="lg:hidden fixed right-4 bottom-24 z-30 btn-duo-blue rounded-full px-4 py-3 text-xs font-extrabold flex items-center gap-2 shadow-xl cursor-pointer"
        >
          <Calculator className="h-4 w-4" />
          <span>Mở máy tính Casio</span>
        </button>
      )}

      {/* MOBILE SLIDE-UP CASIO DRAWER */}
      <AnimatePresence>
        {mobileCasioOpen && activeQuestion && (
          <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileCasioOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative z-10 max-h-[88vh] overflow-y-auto rounded-t-3xl border-t-2 border-[#E5E5E5] bg-white p-4 pb-8 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-[#1CB0F6]" />
                  <span className="text-sm font-black text-[#2B2B2B]">
                    Máy tính Casio fx-580VN X
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileCasioOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex justify-center">
                <Casio580VNX
                  mode="embedded"
                  initialCalculatorMode={mapModeHintToCalculatorMode(
                    activeQuestion.casioModeHint
                  )}
                  className="w-full max-w-sm"
                />
              </div>

              {activeQuestion.casioSteps && activeQuestion.casioSteps.length > 0 && (
                <CasioStepsGuide
                  steps={activeQuestion.casioSteps}
                  questionId={activeQuestion.id}
                  modeHint={activeQuestion.casioModeHint}
                />
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BOTTOM STICKY ACTION / FEEDBACK BAR */}
      {isQuizSurfaceVisible && activeQuestion && (
        <div
          className={`fixed bottom-0 inset-x-0 z-30 border-t-2 transition-colors ${
            !activeChecked
              ? 'border-[#E5E5E5] bg-white'
              : activeIsCorrect
                ? 'border-[#58CC02] bg-[#D7FFB8]'
                : 'border-[#FF4B4B] bg-[#FFDFE0]'
          }`}
        >
          <motion.div
            key={activeChecked ? (activeIsCorrect ? 'ok' : 'err') : 'idle'}
            animate={
              activeChecked && !activeIsCorrect ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }
            }
            transition={{ duration: 0.35 }}
            className="mx-auto flex max-w-6xl flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4"
          >
            {/* Left Feedback Text */}
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              {!activeChecked ? (
                <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Sparkles className="h-4 w-4 text-[#1CB0F6]" />
                  <span>
                    Bấm máy Casio fx-580VN X ở cột phải hoặc giải nhanh rồi nhấn Kiểm tra.
                  </span>
                </div>
              ) : activeIsCorrect ? (
                <>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#58CC02] text-white shadow-xs">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-base sm:text-lg font-black text-[#2D6A00]">
                      Chính xác! Xuất sắc!
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#3B8700]">
                      {activeTab === 'endless'
                        ? '+15 XP thưởng luyện biến thể không giới hạn!'
                        : `Tiến độ chuẩn xác • Đang tích lũy +${lesson.xpReward} XP`}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF4B4B] text-white shadow-xs">
                    <XCircle className="h-7 w-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-base sm:text-lg font-black text-[#B91C1C]">
                      Chưa chính xác! {activeTab === 'practice' ? '(-1 ❤️)' : ''}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#991B1B] truncate">
                      Đáp án đúng:{' '}
                      <MathText text={getCorrectAnswerSummary(activeQuestion)} />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Right Primary Action Button */}
            <div className="shrink-0">
              {!activeChecked ? (
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={handleCheck}
                  className="btn-duo-green w-full sm:w-44 rounded-2xl px-6 py-3 text-sm sm:text-base font-extrabold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Kiểm tra
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className={`w-full sm:w-52 rounded-2xl px-6 py-3 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 cursor-pointer ${
                    activeIsCorrect ? 'btn-duo-green' : 'btn-duo-orange'
                  }`}
                >
                  <span>
                    {activeTab === 'endless'
                      ? 'Câu biến thể tiếp theo'
                      : questionIndex + 1 < totalQuestions
                        ? 'Tiếp tục'
                        : 'Xem kết quả'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
