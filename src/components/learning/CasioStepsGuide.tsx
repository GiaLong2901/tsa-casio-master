import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Eye, Sparkles, Terminal } from 'lucide-react';
import type { CasioKeyToken, CasioKeyVariant, CasioStep } from '../../types/curriculum';
import { MathText } from './MathText';

interface CasioStepsGuideProps {
  steps: CasioStep[];
  questionId: string;
  modeHint?: string;
}

const KEY_VARIANT_STYLES: Record<CasioKeyVariant, string> = {
  shift: 'bg-amber-100 text-amber-800 border-amber-400 border-b-2 font-extrabold',
  alpha: 'bg-rose-100 text-rose-700 border-rose-400 border-b-2 font-extrabold',
  menu: 'bg-indigo-100 text-indigo-800 border-indigo-400 border-b-2 font-bold',
  action: 'bg-orange-500 text-white border-orange-700 border-b-2 font-bold',
  function: 'bg-slate-700 text-white border-slate-900 border-b-2 font-semibold',
  number: 'bg-white text-slate-800 border-slate-300 border-b-2 font-bold',
  operator: 'bg-slate-200 text-slate-800 border-slate-400 border-b-2 font-bold',
  nav: 'bg-sky-100 text-sky-800 border-sky-400 border-b-2 font-bold',
  equals: 'bg-emerald-500 text-white border-emerald-700 border-b-2 font-extrabold',
  text: 'bg-transparent text-slate-600 border-transparent font-semibold px-1 shadow-none',
};

export const CasioKeyChip: React.FC<{ token: CasioKeyToken }> = ({ token }) => {
  const variant: CasioKeyVariant = token.variant ?? 'function';
  const style = KEY_VARIANT_STYLES[variant];

  if (variant === 'text') {
    return (
      <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 rounded px-1.5 py-0.5 border border-slate-200">
        {token.label}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-mono text-xs shadow-xs select-none ${style}`}
    >
      {token.label}
    </span>
  );
};

export const CasioKeySequence: React.FC<{ keys: CasioKeyToken[]; keyPrefix: string }> = ({
  keys,
  keyPrefix,
}) => {
  if (!keys || keys.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {keys.map((token, idx) => (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          <CasioKeyChip token={token} />
          {idx < keys.length - 1 && (
            <span className="text-[10px] font-bold text-slate-400">→</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export const CasioStepsGuide: React.FC<CasioStepsGuideProps> = ({
  steps,
  questionId,
  modeHint,
}) => {
  const [revealedCount, setRevealedCount] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    setRevealedCount(0);
    setIsExpanded(true);
  }, [questionId]);

  if (!steps || steps.length === 0) return null;

  const allRevealed = revealedCount >= steps.length;

  return (
    <div className="rounded-2xl border-2 border-[#E5E5E5] bg-white overflow-hidden">
      {/* Header */}
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[#F7F9FA] hover:bg-slate-100 transition-colors text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1CB0F6]/15 text-[#1CB0F6]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h4 className="text-sm font-extrabold text-[#3C3C3C] truncate">
              Hướng dẫn bấm máy từng bước
            </h4>
            <p className="text-xs font-semibold text-slate-500">
              {revealedCount}/{steps.length} bước đã mở
              {modeHint ? ` • Chế độ: ${modeHint}` : ''}
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-slate-400 shrink-0" />
        ) : (
          <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 space-y-3">
              {revealedCount === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-3.5 text-center">
                  <p className="text-xs font-semibold text-slate-500">
                    Hãy thử tự bấm máy Casio fx-580VN X ở trên trước! Nếu cần gợi ý phím bấm, nhấn
                    nút bên dưới.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {steps.slice(0, revealedCount).map((step) => (
                      <motion.div
                        key={step.stepNumber}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-xl border border-[#E5E5E5] bg-[#FAFCFD] p-3 space-y-2"
                      >
                        <div className="flex items-start gap-2">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6] text-[11px] font-extrabold text-white mt-0.5">
                            {step.stepNumber}
                          </span>
                          <div className="text-xs sm:text-sm font-extrabold text-[#2B2B2B]">
                            <MathText text={step.title} />
                          </div>
                        </div>

                        {/* Casio Keycap Sequence */}
                        {step.keys.length > 0 && (
                          <div className="pl-7">
                            <CasioKeySequence
                              keys={step.keys}
                              keyPrefix={`s-${step.stepNumber}`}
                            />
                          </div>
                        )}

                        {/* LCD Preview */}
                        {step.screenPreview && (
                          <div className="ml-7 flex items-center gap-2 rounded-lg bg-[#D8E5D0] border border-[#B3C7A7] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#1E3320]">
                            <Terminal className="h-3.5 w-3.5 shrink-0 opacity-70" />
                            <span className="break-all">{step.screenPreview}</span>
                          </div>
                        )}

                        {/* Prominent Note Explanation */}
                        {step.note && (
                          <div className="ml-7 rounded-lg bg-sky-50/80 border border-sky-200/70 px-2.5 py-1.5 text-xs font-semibold text-slate-700 leading-relaxed">
                            <MathText text={step.note} />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {!allRevealed ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setRevealedCount((c) => Math.min(steps.length, c + 1))}
                      className="btn-duo-blue flex-1 rounded-xl px-3.5 py-2 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Gợi ý bước tiếp theo ({revealedCount + 1}/{steps.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setRevealedCount(steps.length)}
                      className="btn-duo-outline rounded-xl px-3 py-2 text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Xem toàn bộ hướng dẫn
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRevealedCount(0)}
                    className="btn-duo-outline w-full rounded-xl px-3 py-2 text-xs font-bold cursor-pointer"
                  >
                    Ẩn hướng dẫn để tự bấm lại
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
