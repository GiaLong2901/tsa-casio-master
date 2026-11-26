import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Check,
  X,
  Lightbulb,
} from 'lucide-react';
import type { Question } from '../../types/curriculum';
import { MathText } from './MathText';
import { getDifficultyMeta } from './difficultyMeta';

export interface AnswerState {
  selectedOptionId: string | null;
  trueFalseMap: Record<string, boolean>;
  shortAnswer: string;
}

export function createEmptyAnswerState(): AnswerState {
  return {
    selectedOptionId: null,
    trueFalseMap: {},
    shortAnswer: '',
  };
}

export function isAnswerComplete(question: Question, answer: AnswerState): boolean {
  if (question.type === 'multiple-choice') {
    return Boolean(answer.selectedOptionId);
  }
  if (question.type === 'true-false') {
    const stmts = question.statements ?? [];
    if (stmts.length === 0) return false;
    return stmts.every((s) => typeof answer.trueFalseMap[s.id] === 'boolean');
  }
  if (question.type === 'short-answer') {
    return answer.shortAnswer.trim().length > 0;
  }
  return false;
}

function parseNumericValue(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/−/g, '-');

  if (!cleaned) return null;

  // Support simple fraction like -3/4
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(cleaned)) {
    const [numStr, denStr] = cleaned.split('/');
    const num = Number(numStr);
    const den = Number(denStr);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
    return null;
  }

  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function evaluateQuestionAnswer(question: Question, answer: AnswerState): boolean {
  if (question.type === 'multiple-choice') {
    return answer.selectedOptionId === question.correctOptionId;
  }

  if (question.type === 'true-false') {
    const stmts = question.statements ?? [];
    if (stmts.length === 0) return false;
    return stmts.every((s) => answer.trueFalseMap[s.id] === s.isTrue);
  }

  if (question.type === 'short-answer') {
    const accepted = question.acceptedAnswers ?? [];
    const userRaw = answer.shortAnswer.trim();
    if (!userRaw || accepted.length === 0) return false;

    const normalizedUser = userRaw.toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
    const tolerance = question.numericTolerance ?? 1e-3;
    const userNum = parseNumericValue(userRaw);

    return accepted.some((ans) => {
      const normalizedAns = ans.trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
      if (normalizedUser === normalizedAns) return true;

      const ansNum = parseNumericValue(ans);
      if (userNum !== null && ansNum !== null) {
        return Math.abs(userNum - ansNum) <= tolerance;
      }
      return false;
    });
  }

  return false;
}

export function getCorrectAnswerSummary(question: Question): string {
  if (question.type === 'multiple-choice') {
    const opt = question.options?.find((o) => o.id === question.correctOptionId);
    return opt ? `${opt.label}. ${opt.content}` : '';
  }
  if (question.type === 'true-false') {
    return (question.statements ?? [])
      .map((s) => `${s.label}) ${s.isTrue ? 'Đúng' : 'Sai'}`)
      .join(' • ');
  }
  if (question.type === 'short-answer') {
    const primary = question.acceptedAnswers?.[0] ?? '';
    return question.unit ? `${primary} ${question.unit}` : primary;
  }
  return '';
}

const QUESTION_TYPE_LABELS: Record<Question['type'], string> = {
  'multiple-choice': 'Trắc nghiệm 4 lựa chọn',
  'true-false': 'Đúng / Sai (4 ý)',
  'short-answer': 'Điền đáp án ngắn',
};

interface QuestionCardProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  answer: AnswerState;
  isChecked: boolean;
  onChange: (next: AnswerState) => void;
  onSubmitShortcut?: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionIndex,
  totalQuestions,
  answer,
  isChecked,
  onChange,
  onSubmitShortcut,
}) => {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setShowHint(false);
  }, [question.id]);

  const diffMeta = getDifficultyMeta(question.difficulty);

  return (
    <div className="rounded-3xl border-2 border-[#E5E5E5] border-b-4 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
      {/* Meta badges */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">
            Câu {questionIndex + 1}/{totalQuestions}
          </span>
          <span
            className={`rounded-xl border px-2.5 py-1 text-xs font-extrabold ${diffMeta.className}`}
          >
            {diffMeta.label}
          </span>
          <span className="rounded-xl bg-[#F7F9FA] border border-[#E5E5E5] px-2.5 py-1 text-xs font-bold text-slate-500">
            {QUESTION_TYPE_LABELS[question.type]}
          </span>
        </div>

        {question.hint && !isChecked && (
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1 text-xs font-extrabold text-amber-700 transition-colors cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{showHint ? 'Ẩn gợi ý' : 'Gợi ý nhanh'}</span>
          </button>
        )}
      </div>

      {/* Quick Hint */}
      {showHint && question.hint && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm font-semibold text-amber-900 flex items-start gap-2.5">
          <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <div>
            <MathText text={question.hint} />
          </div>
        </div>
      )}

      {/* Question Prompt */}
      <div className="text-base sm:text-lg font-bold text-[#2B2B2B] leading-relaxed">
        <MathText text={question.prompt} />
      </div>

      {/* Answer Widget: Multiple Choice */}
      {question.type === 'multiple-choice' && question.options && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {question.options.map((opt) => {
            const isSelected = answer.selectedOptionId === opt.id;
            const isCorrectOpt = opt.id === question.correctOptionId;

            let cardStyle =
              'bg-white border-[#E5E5E5] border-b-4 hover:bg-[#F7F9FA] text-[#3C3C3C]';
            let badgeStyle = 'bg-slate-100 text-slate-600 border-slate-200';

            if (!isChecked && isSelected) {
              cardStyle =
                'bg-[#E8F7FF] border-[#1CB0F6] border-b-4 text-[#0369A1]';
              badgeStyle = 'bg-[#1CB0F6] text-white border-[#1CB0F6]';
            } else if (isChecked) {
              if (isCorrectOpt) {
                cardStyle =
                  'bg-[#D7FFB8] border-[#58CC02] border-b-4 text-[#2D6A00]';
                badgeStyle = 'bg-[#58CC02] text-white border-[#58CC02]';
              } else if (isSelected && !isCorrectOpt) {
                cardStyle =
                  'bg-[#FFDFE0] border-[#FF4B4B] border-b-4 text-[#B91C1C]';
                badgeStyle = 'bg-[#FF4B4B] text-white border-[#FF4B4B]';
              } else {
                cardStyle = 'bg-slate-50 border-[#E5E5E5] border-b-2 text-slate-400 opacity-75';
                badgeStyle = 'bg-slate-100 text-slate-400 border-slate-200';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isChecked}
                onClick={() =>
                  onChange({
                    ...answer,
                    selectedOptionId: opt.id,
                  })
                }
                className={`group flex items-start gap-3 rounded-2xl border-2 p-3.5 sm:p-4 text-left transition-all active:translate-y-[1px] ${cardStyle} ${
                  isChecked ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-sm font-black transition-colors ${badgeStyle}`}
                >
                  {opt.label}
                </span>
                <div className="flex-1 pt-0.5 text-sm sm:text-base font-bold leading-snug">
                  <MathText text={opt.content} />
                </div>
                {isChecked && isCorrectOpt && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#58CC02] mt-1" />
                )}
                {isChecked && isSelected && !isCorrectOpt && (
                  <XCircle className="h-5 w-5 shrink-0 text-[#FF4B4B] mt-1" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Answer Widget: True / False (4 statements) */}
      {question.type === 'true-false' && question.statements && (
        <div className="space-y-3">
          {question.statements.map((stmt) => {
            const userVal = answer.trueFalseMap[stmt.id];
            const isStmtCorrect = isChecked && userVal === stmt.isTrue;
            const isStmtWrong = isChecked && userVal !== stmt.isTrue;

            return (
              <div
                key={stmt.id}
                className={`rounded-2xl border-2 p-3.5 sm:p-4 transition-colors ${
                  isStmtCorrect
                    ? 'border-[#58CC02] bg-[#F2FFE8]'
                    : isStmtWrong
                      ? 'border-[#FF4B4B] bg-[#FFF5F5]'
                      : 'border-[#E5E5E5] bg-[#FAFCFD]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 flex-1">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 text-xs font-black text-slate-700 uppercase mt-0.5">
                      {stmt.label}
                    </span>
                    <div className="text-sm sm:text-base font-bold text-[#3C3C3C]">
                      <MathText text={stmt.content} />
                    </div>
                  </div>

                  {/* Đúng / Sai toggle pills */}
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      disabled={isChecked}
                      onClick={() =>
                        onChange({
                          ...answer,
                          trueFalseMap: {
                            ...answer.trueFalseMap,
                            [stmt.id]: true,
                          },
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                        userVal === true
                          ? 'bg-[#1CB0F6] border-[#1488C4] border-b-4 text-white'
                          : 'bg-white border-[#E5E5E5] border-b-4 text-slate-600 hover:bg-slate-50'
                      } ${isChecked ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      Đúng
                    </button>
                    <button
                      type="button"
                      disabled={isChecked}
                      onClick={() =>
                        onChange({
                          ...answer,
                          trueFalseMap: {
                            ...answer.trueFalseMap,
                            [stmt.id]: false,
                          },
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                        userVal === false
                          ? 'bg-[#FF9600] border-[#CC7800] border-b-4 text-white'
                          : 'bg-white border-[#E5E5E5] border-b-4 text-slate-600 hover:bg-slate-50'
                      } ${isChecked ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <X className="h-3.5 w-3.5" />
                      Sai
                    </button>
                  </div>
                </div>

                {/* Per-statement explanation after checking */}
                {isChecked && (
                  <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-start gap-2 text-xs sm:text-sm font-semibold">
                    {isStmtCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#58CC02] mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-[#FF4B4B] mt-0.5" />
                    )}
                    <div className="text-slate-700">
                      <span
                        className={`font-extrabold mr-1.5 ${
                          stmt.isTrue ? 'text-[#2D6A00]' : 'text-[#B91C1C]'
                        }`}
                      >
                        [Đáp án: {stmt.isTrue ? 'Đúng' : 'Sai'}]
                      </span>
                      <MathText text={stmt.explanation} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Answer Widget: Short Answer */}
      {question.type === 'short-answer' && (
        <div className="space-y-2">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Nhập kết quả của bạn (số nguyên, số thập phân hoặc phân số dạng a/b)
          </label>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                disabled={isChecked}
                value={answer.shortAnswer}
                onChange={(e) =>
                  onChange({
                    ...answer,
                    shortAnswer: e.target.value,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isChecked && onSubmitShortcut) {
                    onSubmitShortcut();
                  }
                }}
                placeholder={question.placeholder || 'Nhập đáp án...'}
                className={`w-full rounded-2xl border-2 px-4 py-3.5 font-mono text-base sm:text-lg font-bold outline-none transition-colors ${
                  isChecked
                    ? evaluateQuestionAnswer(question, answer)
                      ? 'border-[#58CC02] bg-[#D7FFB8]/40 text-[#2D6A00]'
                      : 'border-[#FF4B4B] bg-[#FFDFE0]/40 text-[#B91C1C]'
                    : 'border-[#E5E5E5] bg-[#F7F9FA] focus:border-[#1CB0F6] focus:bg-white text-[#2B2B2B]'
                }`}
              />
              {question.unit && (
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded-lg bg-slate-200/80 px-2.5 py-1 text-xs font-extrabold text-slate-600">
                  {question.unit}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
