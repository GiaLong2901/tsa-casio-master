import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Check,
  Clock,
  Crown,
  GitBranch,
  HelpCircle,
  Infinity as InfinityIcon,
  Lightbulb,
  Lock,
  Sparkles,
  Star,
  Timer,
  Trophy,
  Unlock,
  Zap,
} from 'lucide-react';
import { TSA_TRACKS } from '../../data/curriculumData';
import { getChapterTestByTrackId } from '../../data/chapterTestsData';
import { useProgressStore } from '../../store/useProgressStore';
import type { ChapterBossTest, Lesson, TSATrack, UnitColor } from '../../types/curriculum';
import { MathText } from './MathText';
import { getDifficultyMeta } from './difficultyMeta';

interface LearningPathProps {
  onSelectLesson: (lesson: Lesson) => void;
  onSelectBossTest: (test: ChapterBossTest) => void;
  onOpenMockArena: () => void;
}

const TRACK_THEMES: Record<
  UnitColor,
  {
    bg: string;
    border: string;
    nodeBg: string;
    nodeBorder: string;
    ring: string;
    pillText: string;
    anchorPill: string;
    anchorActive: string;
  }
> = {
  teal: {
    bg: 'bg-teal-500',
    border: 'border-teal-700',
    nodeBg: 'bg-teal-500',
    nodeBorder: 'border-teal-700',
    ring: 'ring-teal-500/30',
    pillText: 'text-teal-700',
    anchorPill: 'bg-teal-50 text-teal-800 border-teal-300 hover:bg-teal-100',
    anchorActive: 'bg-teal-500 text-white border-teal-700',
  },
  green: {
    bg: 'bg-[#58CC02]',
    border: 'border-[#46A302]',
    nodeBg: 'bg-[#58CC02]',
    nodeBorder: 'border-[#46A302]',
    ring: 'ring-[#58CC02]/30',
    pillText: 'text-[#46A302]',
    anchorPill: 'bg-[#D7FFB8] text-[#2D6A00] border-[#58CC02]/40 hover:bg-[#c5f99d]',
    anchorActive: 'bg-[#58CC02] text-white border-[#46A302]',
  },
  blue: {
    bg: 'bg-[#1CB0F6]',
    border: 'border-[#1488C4]',
    nodeBg: 'bg-[#1CB0F6]',
    nodeBorder: 'border-[#1488C4]',
    ring: 'ring-[#1CB0F6]/30',
    pillText: 'text-[#1488C4]',
    anchorPill: 'bg-[#E0F2FE] text-[#0369A1] border-[#1CB0F6]/40 hover:bg-[#bae6fd]',
    anchorActive: 'bg-[#1CB0F6] text-white border-[#1488C4]',
  },
  orange: {
    bg: 'bg-[#FF9600]',
    border: 'border-[#CC7800]',
    nodeBg: 'bg-[#FF9600]',
    nodeBorder: 'border-[#CC7800]',
    ring: 'ring-[#FF9600]/30',
    pillText: 'text-[#CC7800]',
    anchorPill: 'bg-[#FEF3C7] text-[#B45309] border-[#FF9600]/40 hover:bg-[#fde68a]',
    anchorActive: 'bg-[#FF9600] text-white border-[#CC7800]',
  },
  purple: {
    bg: 'bg-[#CE82FF]',
    border: 'border-[#A55EE0]',
    nodeBg: 'bg-[#CE82FF]',
    nodeBorder: 'border-[#A55EE0]',
    ring: 'ring-[#CE82FF]/30',
    pillText: 'text-[#9333EA]',
    anchorPill: 'bg-[#F3E8FF] text-[#7E22CE] border-[#CE82FF]/40 hover:bg-[#e9d5ff]',
    anchorActive: 'bg-[#A855F7] text-white border-[#7E22CE]',
  },
};

const MODE_META: Record<
  Lesson['mode'],
  { label: string; badgeClass: string; cornerBg: string }
> = {
  casio: {
    label: 'Bấm máy',
    badgeClass: 'bg-[#E0F2FE] text-[#0369A1]',
    cornerBg: 'bg-[#1CB0F6]',
  },
  thinking: {
    label: 'Tư duy',
    badgeClass: 'bg-[#F3E8FF] text-[#7E22CE]',
    cornerBg: 'bg-[#CE82FF]',
  },
  hybrid: {
    label: 'Bấm máy + Tư duy',
    badgeClass: 'bg-[#FEF3C7] text-[#B45309]',
    cornerBg: 'bg-[#FF9600]',
  },
};

// S-curve horizontal offsets (in px) for Duolingo zig-zag layout
const ZIGZAG_OFFSETS = [0, -56, -84, -40, 40, 84, 56, 0];

export const LearningPath: React.FC<LearningPathProps> = ({
  onSelectLesson,
  onSelectBossTest,
  onOpenMockArena,
}) => {
  const {
    completedLessons,
    completedChapterTests,
    studiedLessons,
    endlessDrillsCompleted,
    freeUnlockMode,
    toggleFreeUnlockMode,
  } = useProgressStore();

  const [lockedToast, setLockedToast] = useState<string | null>(null);
  const [selectedTrackFilter, setSelectedTrackFilter] = useState<string | null>(null);

  const sortedTracks: TSATrack[] = useMemo(
    () => [...TSA_TRACKS].sort((a, b) => a.order - b.order),
    []
  );

  // Flatten all lessons across all 5 tracks for continuous sequential unlocking
  const {
    unlockedIds,
    currentLessonId,
    totalLessons,
    completedCount,
    totalQuestionsCount,
  } = useMemo(() => {
    const ordered: Lesson[] = [];
    sortedTracks.forEach((track) => {
      const sortedLessons = [...track.lessons].sort((a, b) => a.order - b.order);
      ordered.push(...sortedLessons);
    });

    const unlocked = new Set<string>();
    let currentId: string | null = null;
    let doneCount = 0;
    let qCount = 0;

    ordered.forEach((lesson, idx) => {
      qCount += lesson.questions.length;
      const isDone = Boolean(completedLessons[lesson.id]);
      if (isDone) doneCount++;

      const prevDone = idx === 0 ? true : Boolean(completedLessons[ordered[idx - 1].id]);
      const isUnlocked = freeUnlockMode || idx === 0 || isDone || prevDone;

      if (isUnlocked) {
        unlocked.add(lesson.id);
        if (!isDone && currentId === null) {
          currentId = lesson.id;
        }
      }
    });

    return {
      unlockedIds: unlocked,
      currentLessonId: currentId,
      totalLessons: ordered.length,
      completedCount: doneCount,
      totalQuestionsCount: qCount,
    };
  }, [sortedTracks, completedLessons, freeUnlockMode]);

  const visibleTracks = useMemo(() => {
    if (!selectedTrackFilter) return sortedTracks;
    return sortedTracks.filter((t) => t.id === selectedTrackFilter);
  }, [sortedTracks, selectedTrackFilter]);

  const overallPct =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const handleLockedClick = (lessonTitle: string) => {
    setLockedToast(
      `Hoàn thành bài trước để mở khóa "${lessonTitle}" — hoặc bật Chế độ ôn thi tự do ở trên!`
    );
    window.setTimeout(() => {
      setLockedToast((prev) => (prev?.includes(lessonTitle) ? null : prev));
    }, 3500);
  };

  const handleTrackPillClick = (trackId: string | null) => {
    setSelectedTrackFilter(trackId);
    if (trackId) {
      window.setTimeout(() => {
        const el = document.getElementById(trackId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:py-8 pb-24 space-y-8">
      {/* TSA Mastery Hero Card */}
      <section className="rounded-3xl border-2 border-[#E5E5E5] border-b-4 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-extrabold text-teal-800">
              <Sparkles className="h-3.5 w-3.5 text-teal-600" />
              <span>
                Lộ trình ĐGTD Bách khoa (TSA) • {sortedTracks.length} Chặng từ Mất gốc → Chinh phục
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-[#2B2B2B]">
              Chinh phục Tư duy Toán học với Casio fx-580VN X
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              {totalLessons} bài học nối tiếp ({totalQuestionsCount}+ câu hỏi) • 5 cấp độ từ Rất dễ
              → Thử thách TSA • Lý thuyết chuẩn trước khi luyện tập.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#F7F9FA] border border-[#E5E5E5] px-4 py-3 shrink-0">
            <Trophy className="h-8 w-8 text-[#FF9600]" />
            <div>
              <div className="text-xs font-bold text-slate-500">Mức độ sẵn sàng TSA</div>
              <div className="text-lg font-black text-[#2B2B2B]">
                {completedCount}/{totalLessons} bài{' '}
                <span className="text-sm text-[#58CC02]">({overallPct}%)</span>
              </div>
              {endlessDrillsCompleted > 0 && (
                <div className="text-[11px] font-extrabold text-[#1CB0F6] flex items-center gap-1">
                  <InfinityIcon className="h-3 w-3" />
                  {endlessDrillsCompleted} câu luyện thêm
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="space-y-2">
          <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${overallPct}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-teal-500 via-[#58CC02] to-[#1CB0F6]"
            />
          </div>
        </div>

        {/* Quick-Jump / Filter Bar for ALL 5 Chặng + Free Unlock Toggle */}
        <div className="pt-3 border-t border-[#E5E5E5] flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => handleTrackPillClick(null)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                selectedTrackFilter === null
                  ? 'bg-slate-800 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-[#E5E5E5] hover:bg-slate-50'
              }`}
            >
              Tất cả ({sortedTracks.length} Chặng)
            </button>
            {sortedTracks.map((track) => {
              const theme = TRACK_THEMES[track.color] ?? TRACK_THEMES.green;
              const isSelected = selectedTrackFilter === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleTrackPillClick(isSelected ? null : track.id)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    isSelected ? theme.anchorActive : theme.anchorPill
                  }`}
                >
                  {track.code}: {track.title}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-bold text-slate-400">
              Hoàn thành từng bài theo thứ tự hoặc mở khóa tất cả để ôn thi nước rút:
            </span>
            <button
              type="button"
              onClick={() => toggleFreeUnlockMode()}
              className={`inline-flex items-center gap-2 rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer shrink-0 ${
                freeUnlockMode
                  ? 'border-[#1CB0F6] bg-[#E8F7FF] text-[#0369A1]'
                  : 'border-[#E5E5E5] bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {freeUnlockMode ? (
                <Unlock className="h-3.5 w-3.5 text-[#1CB0F6]" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span>Chế độ ôn thi: Mở khóa tự do</span>
              <span
                className={`ml-0.5 inline-block h-2.5 w-2.5 rounded-full ${
                  freeUnlockMode ? 'bg-[#58CC02]' : 'bg-slate-300'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Locked Lesson Toast */}
      <AnimatePresence>
        {lockedToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-md w-[92%] rounded-2xl border-2 border-slate-700 bg-slate-800 px-4 py-3 text-center text-xs sm:text-sm font-bold text-white shadow-xl"
          >
            <MathText text={lockedToast} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Continuous 5-Track Vertical Roadmap */}
      <div className="space-y-12">
        {visibleTracks.map((track) => {
          const theme = TRACK_THEMES[track.color] ?? TRACK_THEMES.green;
          const sortedLessons = [...track.lessons].sort((a, b) => a.order - b.order);
          const trackCompleted = sortedLessons.filter((l) =>
            Boolean(completedLessons[l.id])
          ).length;
          const trackPct =
            sortedLessons.length > 0
              ? Math.round((trackCompleted / sortedLessons.length) * 100)
              : 0;

          return (
            <section key={track.id} id={track.id} className="scroll-mt-24 space-y-6">
              {/* Track Header Banner */}
              <div
                className={`rounded-3xl ${theme.bg} border-b-[5px] ${theme.border} p-5 sm:p-6 text-white shadow-sm`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-black/20 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider">
                        {track.code}
                      </span>
                      <span className="rounded-lg bg-white/25 px-2.5 py-0.5 text-xs font-extrabold">
                        {track.weightBadge}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black leading-snug">
                      <MathText text={track.title} />
                    </h2>
                    <p className="text-sm font-extrabold text-white/95">
                      <MathText text={track.subtitle} />
                    </p>
                    <p className="text-xs font-semibold text-white/85 leading-relaxed">
                      <MathText text={track.description} />
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0 rounded-2xl bg-black/15 px-3.5 py-2.5">
                    <span className="text-xs font-extrabold text-white/90">Hoàn thành</span>
                    <span className="text-lg font-black">
                      {trackCompleted}/{sortedLessons.length}
                    </span>
                  </div>
                </div>

                {/* Track Progress Bar */}
                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-black/20">
                  <div
                    style={{ width: `${trackPct}%` }}
                    className="h-full rounded-full bg-white transition-all duration-500"
                  />
                </div>
              </div>

              {/* Zig-Zag Lesson Nodes */}
              <div className="relative flex flex-col items-center py-4 space-y-7">
                {/* Subtle vertical connector rail */}
                <div className="pointer-events-none absolute inset-y-8 left-1/2 -translate-x-1/2 w-1 rounded-full bg-slate-200/75" />

                {sortedLessons.map((lesson, idx) => {
                  const completion = completedLessons[lesson.id];
                  const isCompleted = Boolean(completion);
                  const isStudied = Boolean(studiedLessons[lesson.id]);
                  const isUnlocked = unlockedIds.has(lesson.id);
                  const isCurrent = currentLessonId === lesson.id;

                  const rawOffset = ZIGZAG_OFFSETS[idx % ZIGZAG_OFFSETS.length];
                  const diffBadge = getDifficultyMeta(lesson.difficulty);
                  const modeMeta = MODE_META[lesson.mode];

                  const ModeIcon =
                    lesson.mode === 'casio'
                      ? Calculator
                      : lesson.mode === 'thinking'
                        ? Lightbulb
                        : Sparkles;

                  return (
                    <div
                      key={lesson.id}
                      style={{ ['--zig-x' as string]: `${rawOffset}px` }}
                      className="relative z-10 flex flex-col items-center w-full max-w-md sm:translate-x-[var(--zig-x)] transition-transform"
                    >
                      {/* Floating "BẮT ĐẦU" popover for current active node */}
                      {isCurrent && (
                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                          className={`mb-2 rounded-xl border-2 border-[#E5E5E5] bg-white px-3.5 py-1 text-xs font-black uppercase tracking-wider shadow-md ${theme.pillText}`}
                        >
                          BẮT ĐẦU NGAY
                        </motion.div>
                      )}

                      {/* Circular Tactile Node Button */}
                      <motion.button
                        type="button"
                        whileHover={isUnlocked ? { scale: 1.06 } : undefined}
                        whileTap={isUnlocked ? { scale: 0.95 } : undefined}
                        onClick={() => {
                          if (isUnlocked) {
                            onSelectLesson(lesson);
                          } else {
                            handleLockedClick(lesson.title);
                          }
                        }}
                        className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] transition-all ${
                          isCompleted
                            ? 'bg-[#FFC800] border-[#D9A300] text-white shadow-md cursor-pointer'
                            : isUnlocked
                              ? `${theme.nodeBg} ${theme.nodeBorder} text-white shadow-md cursor-pointer ${
                                  isCurrent ? `ring-8 ${theme.ring}` : ''
                                }`
                              : 'bg-[#E5E5E5] border-[#CECECE] text-[#AFAFAF] cursor-not-allowed'
                        }`}
                      >
                        {isCompleted ? (
                          <div className="relative flex items-center justify-center">
                            <Check className="h-9 w-9 stroke-[3]" />
                            <Star className="absolute -right-4 -top-4 h-5 w-5 fill-[#FF9600] text-white drop-shadow-xs" />
                          </div>
                        ) : !isUnlocked ? (
                          <Lock className="h-7 w-7" />
                        ) : (
                          <ModeIcon className="h-8 w-8" />
                        )}

                        {/* Small Mode Corner Badge */}
                        <span
                          className={`absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-xs ${
                            !isUnlocked
                              ? 'bg-slate-400 text-white'
                              : `${modeMeta.cornerBg} text-white`
                          }`}
                          title={modeMeta.label}
                        >
                          <ModeIcon className="h-3.5 w-3.5" />
                        </span>
                      </motion.button>

                      {/* Node Info Card */}
                      <button
                        type="button"
                        onClick={() => {
                          if (isUnlocked) {
                            onSelectLesson(lesson);
                          } else {
                            handleLockedClick(lesson.title);
                          }
                        }}
                        className={`mt-2.5 w-full max-w-[340px] rounded-2xl border-2 px-4 py-3 text-center transition-all ${
                          isUnlocked
                            ? 'border-[#E5E5E5] border-b-4 bg-white hover:border-[#1CB0F6] cursor-pointer shadow-xs'
                            : 'border-slate-200 bg-slate-100/80 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-1.5">
                          <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-black text-slate-600">
                            {lesson.code}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
                              !isUnlocked ? 'bg-slate-200 text-slate-500' : modeMeta.badgeClass
                            }`}
                          >
                            {modeMeta.label}
                          </span>
                          <span
                            className={`rounded-lg border px-2 py-0.5 text-[11px] font-extrabold ${
                              !isUnlocked
                                ? 'bg-slate-200 text-slate-500 border-slate-300'
                                : diffBadge.className
                            }`}
                          >
                            {diffBadge.label}
                          </span>
                        </div>

                        <div
                          className={`text-sm font-black leading-snug ${
                            isUnlocked ? 'text-[#2B2B2B]' : 'text-slate-500'
                          }`}
                        >
                          <MathText text={lesson.title} />
                        </div>

                        {/* Prerequisite progression tag */}
                        {lesson.prerequisiteLabel && (
                          <div className="mt-1.5 inline-flex items-center justify-center gap-1 rounded-lg bg-slate-50 border border-slate-200/80 px-2 py-0.5 text-[11px] font-bold text-slate-500">
                            <GitBranch className="h-3 w-3 text-slate-400 shrink-0" />
                            <span>{lesson.prerequisiteLabel}</span>
                          </div>
                        )}

                        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-bold text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <HelpCircle className="h-3 w-3" />
                            {lesson.questions.length} câu
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {lesson.estimatedMinutes}p
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#FF9600]">
                            <Zap className="h-3 w-3 fill-current" />+{lesson.xpReward} XP
                          </span>
                          {isStudied && !isCompleted && (
                            <span className="inline-flex items-center gap-1 text-[#1CB0F6] font-extrabold">
                              <BookOpen className="h-3 w-3" />
                              Đã học LT
                            </span>
                          )}
                          {completion && (
                            <span className="inline-flex items-center gap-0.5 text-[#58CC02] font-extrabold">
                              • {completion.bestScore}/{completion.totalQuestions}
                            </span>
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })}

                {/* Gold Trophy Chapter Boss Test Node at bottom of each Track */}
                {(() => {
                  const bossTest = getChapterTestByTrackId(track.id);
                  if (!bossTest) return null;

                  const allTrackLessonsDone =
                    sortedLessons.length > 0 &&
                    sortedLessons.every((l) => Boolean(completedLessons[l.id]));
                  const bossRecord = completedChapterTests[bossTest.id];
                  const isBossUnlocked =
                    freeUnlockMode || allTrackLessonsDone || Boolean(bossRecord);
                  const isBossPassed = Boolean(bossRecord?.passed);

                  return (
                    <div className="relative z-10 flex flex-col items-center w-full max-w-md pt-3">
                      <motion.button
                        type="button"
                        whileHover={isBossUnlocked ? { scale: 1.07 } : undefined}
                        whileTap={isBossUnlocked ? { scale: 0.95 } : undefined}
                        onClick={() => {
                          if (isBossUnlocked) {
                            onSelectBossTest(bossTest);
                          } else {
                            handleLockedClick(bossTest.title);
                          }
                        }}
                        className={`relative flex h-24 w-24 items-center justify-center rounded-full border-b-[6px] transition-all ${
                          isBossPassed
                            ? 'bg-gradient-to-br from-amber-300 via-[#FFC800] to-amber-500 border-amber-700 text-white shadow-lg ring-8 ring-amber-200/70 cursor-pointer'
                            : isBossUnlocked
                              ? 'bg-gradient-to-br from-amber-400 to-[#FF9600] border-[#B45309] text-white shadow-lg ring-8 ring-amber-100 cursor-pointer'
                              : 'bg-[#E5E5E5] border-[#CECECE] text-[#AFAFAF] cursor-not-allowed'
                        }`}
                      >
                        {isBossUnlocked ? (
                          <Trophy className="h-11 w-11 drop-shadow-xs" />
                        ) : (
                          <Lock className="h-8 w-8" />
                        )}
                        <span
                          className={`absolute -top-2 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-sm ${
                            isBossUnlocked
                              ? 'bg-[#FF9600] text-white'
                              : 'bg-slate-400 text-white'
                          }`}
                        >
                          <Crown className="h-4 w-4" />
                        </span>
                      </motion.button>

                      <button
                        type="button"
                        onClick={() => {
                          if (isBossUnlocked) {
                            onSelectBossTest(bossTest);
                          } else {
                            handleLockedClick(bossTest.title);
                          }
                        }}
                        className={`mt-3 w-full max-w-[360px] rounded-2xl border-2 px-4 py-3.5 text-center transition-all ${
                          isBossUnlocked
                            ? 'border-amber-400 border-b-4 bg-gradient-to-b from-[#FFFBEB] to-white hover:border-amber-500 shadow-sm cursor-pointer'
                            : 'border-slate-200 bg-slate-100/80 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-black uppercase ${
                              isBossUnlocked
                                ? 'bg-amber-400/25 text-amber-900'
                                : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            <Trophy className="h-3 w-3" />
                            Cúp Tổng Hợp {track.code}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
                              isBossUnlocked
                                ? 'bg-[#FF9600] text-white'
                                : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            +{bossTest.xpReward} XP
                          </span>
                        </div>

                        <div
                          className={`text-sm sm:text-base font-black leading-snug ${
                            isBossUnlocked ? 'text-[#2B2B2B]' : 'text-slate-500'
                          }`}
                        >
                          <MathText text={bossTest.title} />
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-3 text-[11px] font-bold text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <HelpCircle className="h-3 w-3" />
                            {bossTest.questions.length} câu
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Timer className="h-3 w-3" />
                            {bossTest.durationMinutes} phút
                          </span>
                          <span>Đạt ≥{bossTest.passThresholdPercent}%</span>
                        </div>

                        {isBossPassed ? (
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#D7FFB8] border border-[#58CC02]/40 px-3 py-1 text-xs font-black text-[#2D6A00]">
                            <Award className="h-3.5 w-3.5" />
                            <span>
                              {bossTest.badgeTitle} • Kỷ lục: {bossRecord.bestScore}/
                              {bossRecord.totalQuestions}
                            </span>
                          </div>
                        ) : bossRecord ? (
                          <div className="mt-2 text-xs font-extrabold text-amber-700">
                            Điểm cao nhất: {bossRecord.bestScore}/{bossRecord.totalQuestions} — Thử
                            lại để nhận Huy hiệu!
                          </div>
                        ) : null}
                      </button>
                    </div>
                  );
                })()}
              </div>
            </section>
          );
        })}
      </div>

      {/* Grand Finish Card: Phòng Thi Thử TSA Chuẩn Bách khoa */}
      <section className="rounded-3xl border-2 border-amber-400 border-b-[5px] bg-gradient-to-br from-[#FFFBEB] via-white to-[#FFF7ED] p-6 sm:p-7 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-start gap-4 text-center sm:text-left">
            <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFC800] to-[#FF9600] text-white shadow-md">
              <Trophy className="h-9 w-9" />
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-0.5 text-xs font-black text-amber-900">
                <Timer className="h-3.5 w-3.5" />
                40 câu • 60 phút • Chuẩn cấu trúc ĐHBK Hà Nội
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#2B2B2B]">
                Phòng Thi Thử TSA Chuẩn Bách khoa
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-600">
                Trải nghiệm 3 đề thi thử thực chiến với đồng hồ đếm ngược, bảng câu hỏi 1–40,
                máy tính Casio fx-580VN X chế độ phòng thi và phân tích điểm mạnh/yếu theo 4 mảng
                kiến thức.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenMockArena}
            className="btn-duo-orange w-full sm:w-auto shrink-0 rounded-2xl px-6 py-3.5 text-sm sm:text-base font-black flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Vào Phòng Thi Thử</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </main>
  );
};
