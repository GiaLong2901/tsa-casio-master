import type { DifficultyLevel } from '../../types/curriculum';

export interface DifficultyBadgeStyle {
  label: string;
  className: string;
}

export const DIFFICULTY_META: Record<DifficultyLevel, DifficultyBadgeStyle> = {
  'very-easy': {
    label: 'Rất dễ',
    className: 'bg-teal-100 text-teal-800 border-teal-300',
  },
  easy: {
    label: 'Cơ bản',
    className: 'bg-sky-100 text-sky-800 border-sky-300',
  },
  medium: {
    label: 'Trung bình',
    className: 'bg-amber-100 text-amber-800 border-amber-300',
  },
  hard: {
    label: 'Khó',
    className: 'bg-rose-100 text-rose-800 border-rose-300',
  },
  'tsa-challenge': {
    label: 'Thử thách TSA',
    className:
      'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-purple-700 shadow-xs',
  },
};

export function getDifficultyMeta(level: DifficultyLevel): DifficultyBadgeStyle {
  return DIFFICULTY_META[level] ?? DIFFICULTY_META.medium;
}
