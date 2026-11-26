import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  GitBranch,
  Lightbulb,
  PenTool,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { Lesson } from '../../types/curriculum';
import { MathBlock, MathText } from './MathText';
import { CasioKeySequence } from './CasioStepsGuide';
import { getDifficultyMeta } from './difficultyMeta';

interface StudyGuideViewProps {
  lesson: Lesson;
  onStartPractice: () => void;
}

export const StudyGuideView: React.FC<StudyGuideViewProps> = ({
  lesson,
  onStartPractice,
}) => {
  const { studyGuide } = lesson;
  const diffMeta = getDifficultyMeta(lesson.difficulty);
  const hasWorkflow =
    Array.isArray(studyGuide.casioWorkflow) && studyGuide.casioWorkflow.length > 0;

  const workedExamplesNum = hasWorkflow ? 3 : 2;
  const recognitionTipsNum = hasWorkflow ? 4 : 3;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8 pb-20 space-y-6">
      {/* Header Card with 5-level Difficulty & Prerequisite */}
      <section className="rounded-3xl border-2 border-[#E5E5E5] border-b-4 bg-white p-5 sm:p-7 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#E0F2FE] px-3 py-1 text-xs font-extrabold text-[#0369A1]">
            <BookOpen className="h-3.5 w-3.5" />
            Cẩm nang Lý thuyết & Cách bấm máy • {lesson.code}
          </span>
          <span
            className={`rounded-xl border px-2.5 py-1 text-xs font-extrabold ${diffMeta.className}`}
          >
            {diffMeta.label}
          </span>
          {lesson.prerequisiteLabel && (
            <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600">
              <GitBranch className="h-3.5 w-3.5 text-slate-400" />
              {lesson.prerequisiteLabel}
            </span>
          )}
          <span className="rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
            {lesson.questions.length} câu luyện tập phía sau
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-[#2B2B2B] leading-snug">
          <MathText text={lesson.title} />
        </h2>
      </section>

      {/* SECTION 1: Khái niệm & Công thức cốt lõi */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2 px-1">
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#1CB0F6] text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <h3 className="text-base sm:text-lg font-black text-[#2B2B2B]">
            1. Khái niệm & Công thức cốt lõi
          </h3>
        </div>

        <div className="rounded-2xl border-2 border-[#E5E5E5] bg-white p-4 sm:p-5 text-sm sm:text-base font-medium text-[#4B4B4B] leading-relaxed shadow-xs">
          <MathText text={studyGuide.overview} />
        </div>

        {studyGuide.coreFormulas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {studyGuide.coreFormulas.map((formula, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-2 border-[#1CB0F6]/30 bg-gradient-to-br from-[#F0F9FF] to-white p-4 space-y-2.5 shadow-xs"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7]">
                  <MathText text={formula.title} />
                </div>
                <div className="rounded-xl bg-white border border-[#BAE6FD] px-3 py-2.5 text-base text-[#0F172A]">
                  <MathBlock latex={formula.latex} displayMode />
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed">
                  <MathText text={formula.note} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 2: Quy trình bấm Casio từng bước (when present) */}
      {hasWorkflow && studyGuide.casioWorkflow && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#58CC02] text-white">
              <Calculator className="h-4 w-4" />
            </span>
            <h3 className="text-base sm:text-lg font-black text-[#2B2B2B]">
              2. Quy trình bấm Casio từng bước
            </h3>
          </div>

          <div className="space-y-3">
            {studyGuide.casioWorkflow.map((wf) => (
              <div
                key={wf.step}
                className="rounded-2xl border-2 border-[#E5E5E5] bg-white p-4 sm:p-5 space-y-3 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6] text-xs font-black text-white">
                    {wf.step}
                  </span>
                  <div className="flex-1 space-y-2.5">
                    <div className="text-sm sm:text-base font-black text-[#2B2B2B]">
                      <MathText text={wf.title} />
                    </div>

                    {wf.keys.length > 0 && (
                      <CasioKeySequence keys={wf.keys} keyPrefix={`wf-${wf.step}`} />
                    )}

                    {wf.lcdPreview && (
                      <div className="flex items-center gap-2 rounded-xl bg-[#D8E5D0] border border-[#B3C7A7] px-3 py-2 font-mono text-xs font-bold text-[#1E3320]">
                        <Terminal className="h-4 w-4 shrink-0 opacity-75" />
                        <span className="break-all">{wf.lcdPreview}</span>
                      </div>
                    )}

                    {/* Highlighted WHY box */}
                    <div className="rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-amber-950">
                      <span className="font-black text-amber-700 mr-1.5">
                        Tại sao bấm như vậy?
                      </span>
                      <MathText text={wf.why} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: Ví dụ mẫu có hướng dẫn phím bấm */}
      {studyGuide.workedExamples.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#CE82FF] text-white">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            <h3 className="text-base sm:text-lg font-black text-[#2B2B2B]">
              {workedExamplesNum}. Ví dụ mẫu có hướng dẫn phím bấm
            </h3>
          </div>

          <div className="space-y-4">
            {studyGuide.workedExamples.map((ex, exIdx) => (
              <div
                key={exIdx}
                className="rounded-3xl border-2 border-[#FF9600]/35 bg-[#FFFBEB] p-5 sm:p-6 space-y-4 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-xl bg-[#FF9600] px-3 py-1 text-xs font-black text-white">
                    <MathText text={ex.title} />
                  </span>
                </div>

                {/* Problem */}
                <div className="rounded-2xl bg-white border border-amber-200 p-4 text-sm sm:text-base font-bold text-[#2B2B2B]">
                  <MathText text={ex.problem} />
                </div>

                {/* Steps */}
                <div className="space-y-3">
                  {ex.steps.map((st, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-2xl bg-white/90 border border-amber-200/70 p-3.5 space-y-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-black text-amber-800 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <div className="flex-1 space-y-1.5">
                          <div className="text-xs sm:text-sm font-black text-[#2B2B2B]">
                            <MathText text={st.label} />
                          </div>
                          <div className="text-xs sm:text-sm font-medium text-[#4B4B4B]">
                            <MathText text={st.detail} />
                          </div>

                          {st.keys && st.keys.length > 0 && (
                            <div className="pt-1">
                              <CasioKeySequence
                                keys={st.keys}
                                keyPrefix={`ex-${exIdx}-${sIdx}`}
                              />
                            </div>
                          )}

                          {st.lcdOutput && (
                            <div className="mt-1.5 flex items-center gap-2 rounded-lg bg-[#D8E5D0] border border-[#B3C7A7] px-2.5 py-1.5 font-mono text-xs font-bold text-[#1E3320]">
                              <Terminal className="h-3.5 w-3.5 shrink-0 opacity-75" />
                              <span className="break-all">{st.lcdOutput}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Final Boxed Answer */}
                <div className="rounded-2xl bg-[#D7FFB8] border-2 border-[#58CC02]/50 px-4 py-3 text-sm sm:text-base font-extrabold text-[#2D6A00]">
                  <span className="mr-1.5">Kết luận:</span>
                  <MathText text={ex.finalAnswer} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: Dấu hiệu nhận biết & Bẫy thường gặp */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#FF9600] text-white">
            <Lightbulb className="h-4 w-4" />
          </span>
          <h3 className="text-base sm:text-lg font-black text-[#2B2B2B]">
            {recognitionTipsNum}. Dấu hiệu nhận biết & Bẫy thường gặp
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* When Casio */}
          <div className="rounded-2xl border-2 border-[#58CC02]/35 bg-[#F2FFE8] p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#2D6A00]">
              <Calculator className="h-4 w-4 text-[#58CC02]" />
              Khi nào bấm Casio?
            </div>
            <ul className="space-y-2">
              {studyGuide.recognitionTips.whenCasio.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#2B4A14]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#58CC02] mt-0.5" />
                  <span>
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* When Manual */}
          <div className="rounded-2xl border-2 border-[#CE82FF]/40 bg-[#FAF5FF] p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#7E22CE]">
              <PenTool className="h-4 w-4 text-[#9333EA]" />
              Khi nào giải tay?
            </div>
            <ul className="space-y-2">
              {studyGuide.recognitionTips.whenManual.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#581C87]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7] mt-0.5" />
                  <span>
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* TSA Traps */}
          <div className="rounded-2xl border-2 border-[#FF4B4B]/35 bg-[#FFF5F5] p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#B91C1C]">
              <AlertTriangle className="h-4 w-4 text-[#FF4B4B]" />
              Bẫy thường gặp TSA
            </div>
            <ul className="space-y-2">
              {studyGuide.recognitionTips.tsaTraps.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#7F1D1D]"
                >
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#EF4444] mt-1" />
                  <span>
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Big 3D Green CTA Button */}
      <div className="pt-4">
        <button
          type="button"
          onClick={onStartPractice}
          className="btn-duo-green w-full rounded-2xl px-6 py-4 text-base sm:text-lg font-black flex items-center justify-center gap-2.5 shadow-md cursor-pointer"
        >
          <span>
            Tôi đã hiểu lý thuyết — Bắt đầu luyện tập ({lesson.questions.length} câu)
          </span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
