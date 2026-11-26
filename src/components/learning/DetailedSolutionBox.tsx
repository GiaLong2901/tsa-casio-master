import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronUp,
  PenTool,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import type { Question } from '../../types/curriculum';
import { MathText } from './MathText';
import { CasioKeySequence } from './CasioStepsGuide';

interface DetailedSolutionBoxProps {
  question: Question;
  isCorrect: boolean;
  defaultExpanded?: boolean;
}

export const DetailedSolutionBox: React.FC<DetailedSolutionBoxProps> = ({
  question,
  isCorrect,
  defaultExpanded = false,
}) => {
  // Automatically expanded (never collapsed initially!) whenever the student answers WRONG
  const [isExpanded, setIsExpanded] = useState<boolean>(!isCorrect || defaultExpanded);

  useEffect(() => {
    setIsExpanded(!isCorrect || defaultExpanded);
  }, [question.id, isCorrect, defaultExpanded]);

  const hasCasioSteps =
    !question.isAntiCasio &&
    Array.isArray(question.casioSteps) &&
    question.casioSteps.length > 0;

  const manualText = question.manualSolution || question.mathExplanation;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className={`rounded-2xl border-2 bg-white overflow-hidden shadow-xs ${
        !isCorrect ? 'border-[#FF9600]/60' : 'border-[#1CB0F6]/40'
      }`}
    >
      {/* Header Bar */}
      <button
        type="button"
        onClick={() => setIsExpanded((s) => !s)}
        className={`w-full flex items-center justify-between px-4 py-3 transition-colors text-left cursor-pointer ${
          !isCorrect
            ? 'bg-amber-50 hover:bg-amber-100/80'
            : 'bg-[#F0F9FF] hover:bg-[#E0F2FE]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen
            className={`h-4 w-4 shrink-0 ${
              !isCorrect ? 'text-[#D97706]' : 'text-[#0284C7]'
            }`}
          />
          <span
            className={`text-sm font-black truncate ${
              !isCorrect ? 'text-amber-900' : 'text-[#0369A1]'
            }`}
          >
            {!isCorrect
              ? 'Phân tích lỗi sai & Lời giải chi tiết (2 Cách)'
              : 'Lời giải chi tiết (Cách 1: Casio + Cách 2: Tự luận)'}
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp
            className={`h-5 w-5 shrink-0 ${
              !isCorrect ? 'text-amber-700' : 'text-[#0284C7]'
            }`}
          />
        ) : (
          <ChevronDown
            className={`h-5 w-5 shrink-0 ${
              !isCorrect ? 'text-amber-700' : 'text-[#0284C7]'
            }`}
          />
        )}
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="p-4 sm:p-5 space-y-4 border-t border-slate-200/80">
              {/* Common Mistake Warning Callout */}
              {question.commonMistake && (
                <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/90 p-3.5 sm:p-4 flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                  <div className="space-y-1 text-xs sm:text-sm">
                    <div className="font-black uppercase tracking-wide text-rose-700">
                      Cảnh báo lỗi sai thường gặp
                    </div>
                    <div className="font-semibold text-rose-950 leading-relaxed">
                      <MathText text={question.commonMistake} />
                    </div>
                  </div>
                </div>
              )}

              {/* METHOD 1: Casio fx-580VN X Step-by-Step */}
              <div className="rounded-2xl border-2 border-[#58CC02]/35 bg-[#F6FFF0] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#58CC02] text-white">
                      <Calculator className="h-3.5 w-3.5" />
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-[#2D6A00] uppercase tracking-wide">
                      Cách 1 — Bấm máy Casio fx-580VN X từng bước
                    </h4>
                  </div>
                  {question.casioModeHint && hasCasioSteps && (
                    <span className="rounded-lg bg-white border border-[#58CC02]/30 px-2 py-0.5 text-[11px] font-extrabold text-[#2D6A00]">
                      Chế độ: {question.casioModeHint}
                    </span>
                  )}
                </div>

                {hasCasioSteps ? (
                  <div className="space-y-2.5">
                    {question.casioSteps!.map((step) => (
                      <div
                        key={step.stepNumber}
                        className="rounded-xl border border-[#58CC02]/25 bg-white p-3 space-y-2"
                      >
                        <div className="flex items-start gap-2">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6] text-[11px] font-extrabold text-white mt-0.5">
                            {step.stepNumber}
                          </span>
                          <div className="text-xs sm:text-sm font-extrabold text-[#2B2B2B]">
                            <MathText text={step.title} />
                          </div>
                        </div>

                        {step.keys.length > 0 && (
                          <div className="pl-7">
                            <CasioKeySequence
                              keys={step.keys}
                              keyPrefix={`sol-${question.id}-${step.stepNumber}`}
                            />
                          </div>
                        )}

                        {step.screenPreview && (
                          <div className="ml-7 flex items-center gap-2 rounded-lg bg-[#D8E5D0] border border-[#B3C7A7] px-2.5 py-1.5 font-mono text-xs font-bold text-[#1E3320]">
                            <Terminal className="h-3.5 w-3.5 shrink-0 opacity-75" />
                            <span className="break-all">{step.screenPreview}</span>
                          </div>
                        )}

                        {step.note && (
                          <div className="pl-7 text-xs font-semibold text-slate-600 leading-relaxed">
                            <MathText text={step.note} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-purple-200 bg-purple-50/90 p-3.5 flex items-start gap-2.5">
                    <ShieldAlert className="h-5 w-5 shrink-0 text-purple-600 mt-0.5" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <span className="inline-block rounded-md bg-purple-600 px-2 py-0.5 text-[11px] font-black text-white uppercase">
                        Bài toán chống Casio
                      </span>
                      <p className="font-semibold text-purple-950 leading-relaxed">
                        Đây là dạng câu hỏi tư duy bản chất / chống bấm máy trực tiếp trong đề
                        TSA. Máy tính Casio không thể thay thế bước suy luận — hãy xem kỹ{' '}
                        <strong className="font-black">Cách 2 (Giải tay tự luận)</strong> bên
                        dưới!
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* METHOD 2: Detailed Analytical / Hand-written Solution */}
              <div className="rounded-2xl border-2 border-[#1CB0F6]/35 bg-[#F0F9FF]/70 p-4 space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#1CB0F6] text-white">
                    <PenTool className="h-3.5 w-3.5" />
                  </span>
                  <h4 className="text-xs sm:text-sm font-black text-[#0369A1] uppercase tracking-wide">
                    Cách 2 — Giải tay tự luận chi tiết
                  </h4>
                </div>
                <div className="rounded-xl bg-white border border-[#BAE6FD]/70 p-3.5 text-sm sm:text-base font-medium text-[#3C3C3C] leading-relaxed">
                  <MathText text={manualText} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
