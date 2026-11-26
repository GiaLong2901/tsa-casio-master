import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Calculator,
  CheckCircle2,
  Flame,
  Heart,
  Map,
  Sparkles,
  Timer,
  Trophy,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { getAllLessons } from '../../data/curriculumData';
import { useProgressStore } from '../../store/useProgressStore';
import { UserMenu, type ProfileTab } from '../auth/UserMenu';

interface TopBarProps {
  activeNav: 'path' | 'mock-arena' | 'profile';
  onSelectNav: (nav: 'path' | 'mock-arena') => void;
  onOpenProfile: (tab: ProfileTab) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ activeNav, onSelectNav, onOpenProfile }) => {
  const {
    xp,
    streak,
    hearts,
    maxHearts,
    completedLessons,
    isFloatingCalcOpen,
    toggleFloatingCalc,
    refillHearts,
  } = useProgressStore();

  const [heartMenuOpen, setHeartMenuOpen] = useState(false);
  const heartRef = useRef<HTMLDivElement>(null);

  const { totalLessons, completedCount } = useMemo(() => {
    const all = getAllLessons();
    const done = all.filter((l) => Boolean(completedLessons[l.id])).length;
    return { totalLessons: all.length, completedCount: done };
  }, [completedLessons]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (heartRef.current && !heartRef.current.contains(e.target as Node)) {
        setHeartMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#E5E5E5] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-3 sm:px-6 py-2.5">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onSelectNav('path')}
          className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white shadow-xs group-hover:brightness-105 transition-all">
            <Calculator className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF9600] text-white ring-2 ring-white">
              <Sparkles className="h-2.5 w-2.5" />
            </span>
          </div>
          <div className="leading-tight">
            <div className="text-base sm:text-lg font-black tracking-tight text-[#2B2B2B]">
              TSA Casio <span className="text-[#58CC02]">Master</span>
            </div>
            <div className="hidden sm:block text-[11px] font-bold text-slate-400">
              Luyện thi ĐGTD Bách khoa • fx-580VN X
            </div>
          </div>
        </button>

        {/* Center Navigation Tabs: Lộ trình học | Phòng Thi Thử TSA */}
        <nav
          aria-label="Điều hướng chính"
          className="order-3 lg:order-2 flex w-full lg:w-auto items-center justify-center gap-1.5 rounded-2xl bg-[#F7F9FA] p-1 border border-[#E5E5E5]"
        >
          <button
            type="button"
            onClick={() => onSelectNav('path')}
            className={`flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer border-b-2 ${
              activeNav === 'path'
                ? 'bg-[#58CC02] text-white border-[#46A302] shadow-xs'
                : 'border-transparent text-slate-600 hover:bg-white hover:text-[#2B2B2B]'
            }`}
          >
            <Map className="h-4 w-4" />
            <span>Lộ trình học</span>
            <span
              className={`hidden xl:inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                activeNav === 'path'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200/80 text-slate-600'
              }`}
            >
              <CheckCircle2 className="h-3 w-3" />
              {completedCount}/{totalLessons}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectNav('mock-arena')}
            className={`flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer border-b-2 ${
              activeNav === 'mock-arena'
                ? 'bg-gradient-to-r from-[#FF9600] to-[#F59E0B] text-white border-[#CC7800] shadow-xs'
                : 'border-transparent text-amber-700 bg-amber-50/70 hover:bg-amber-100/80'
            }`}
          >
            <Trophy className="h-4 w-4" />
            <span>Phòng Thi Thử TSA</span>
            <span
              className={`hidden sm:inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                activeNav === 'mock-arena'
                  ? 'bg-white/25 text-white'
                  : 'bg-amber-200/80 text-amber-900'
              }`}
            >
              <Timer className="h-3 w-3" />
              60p
            </span>
          </button>
        </nav>

        {/* Right: Gamification Stats + Floating Casio Toggle */}
        <div className="order-2 lg:order-3 flex items-center gap-1.5 sm:gap-2">
          {/* Streak */}
          <div
            title={`Chuỗi học tập: ${streak} ngày liên tiếp`}
            className="flex items-center gap-1 rounded-xl border-2 border-[#E5E5E5] bg-white px-2.5 py-1.5 text-xs sm:text-sm font-extrabold text-[#FF9600]"
          >
            <Flame className="h-4 w-4 fill-current" />
            <span>{streak}</span>
          </div>

          {/* XP */}
          <div
            title={`Tổng điểm kinh nghiệm: ${xp} XP`}
            className="flex items-center gap-1 rounded-xl border-2 border-[#E5E5E5] bg-white px-2.5 py-1.5 text-xs sm:text-sm font-extrabold text-[#1CB0F6]"
          >
            <Zap className="h-4 w-4 fill-current" />
            <span>{xp}</span>
          </div>

          {/* Hearts with refill popover */}
          <div className="relative" ref={heartRef}>
            <button
              type="button"
              onClick={() => setHeartMenuOpen((o) => !o)}
              title="Tim luyện tập"
              className={`flex items-center gap-1 rounded-xl border-2 px-2.5 py-1.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                hearts === 0
                  ? 'border-[#FF4B4B] bg-[#FFDFE0] text-[#B91C1C] animate-pulse'
                  : 'border-[#E5E5E5] bg-white text-[#FF4B4B] hover:bg-rose-50'
              }`}
            >
              <Heart className={`h-4 w-4 ${hearts > 0 ? 'fill-current' : ''}`} />
              <span>
                {hearts}/{maxHearts}
              </span>
            </button>

            {heartMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border-2 border-[#E5E5E5] bg-white p-4 shadow-xl z-50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-[#2B2B2B]">Tim luyện tập</span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: maxHearts }).map((_, idx) => (
                      <Heart
                        key={idx}
                        className={`h-4 w-4 ${
                          idx < hearts
                            ? 'text-[#FF4B4B] fill-current'
                            : 'text-slate-200 fill-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs font-semibold text-slate-500">
                  Mỗi câu trả lời sai trừ 1 tim. Hoàn thành bài học để hồi +1 tim!
                </p>
                {hearts < maxHearts ? (
                  <button
                    type="button"
                    onClick={() => {
                      refillHearts();
                      setHeartMenuOpen(false);
                    }}
                    className="btn-duo-green w-full rounded-xl py-2 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Hồi đầy {maxHearts} tim miễn phí
                  </button>
                ) : (
                  <div className="rounded-xl bg-[#D7FFB8] px-3 py-2 text-center text-xs font-extrabold text-[#2D6A00]">
                    Tim đã đầy! Sẵn sàng chinh phục TSA!
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Floating Casio Calculator Toggle (shown on path view) */}
          {activeNav === 'path' && (
            <button
              type="button"
              onClick={() => toggleFloatingCalc()}
              title="Bật/Tắt máy tính Casio fx-580VN X nổi"
              className={`rounded-xl px-3 py-1.5 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer ${
                isFloatingCalcOpen ? 'btn-duo-blue' : 'btn-duo-outline'
              }`}
            >
              <Calculator className="h-4 w-4" />
              <span className="hidden sm:inline">Casio 580</span>
            </button>
          )}

          <UserMenu onOpenProfile={onOpenProfile} />        </div>
      </div>
    </header>
  );
};
