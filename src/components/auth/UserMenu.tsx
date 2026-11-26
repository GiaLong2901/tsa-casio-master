import React, { useEffect, useRef, useState } from 'react';
import { History, LogOut, Settings, User, UserPlus, LogIn } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export type ProfileTab = 'overview' | 'history' | 'settings';

interface UserMenuProps {
  onOpenProfile: (tab: ProfileTab) => void;
}

export const UserMenu: React.FC<UserMenuProps> = ({ onOpenProfile }) => {
  const user = useAuthStore((s) => s.currentUser);
  const openAuthModal = useAuthStore((s) => s.openAuthModal);
  const logout = useAuthStore((s) => s.logout);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  if (!user || user.isGuest) {
    return (
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => openAuthModal('login')}
          className="btn-duo-outline inline-flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-extrabold cursor-pointer"
        >
          <LogIn className="h-4 w-4" />
          <span className="hidden sm:inline">Đăng nhập</span>
        </button>
        <button
          type="button"
          onClick={() => openAuthModal('register')}
          className="btn-duo-green inline-flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-extrabold cursor-pointer"
        >
          <UserPlus className="h-4 w-4" />
          <span className="hidden sm:inline">Tạo tài khoản</span>
        </button>
      </div>
    );
  }

  const initial = user.displayName.trim().charAt(0).toUpperCase() || '?';
  const go = (tab: ProfileTab) => {
    setOpen(false);
    onOpenProfile(tab);
  };

  const item =
    'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-extrabold text-slate-600 hover:bg-slate-100 cursor-pointer';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl border-2 border-[#E5E5E5] bg-white py-1 pl-1 pr-2.5 hover:bg-slate-50 cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#CE82FF] text-sm font-black text-white border-b-2 border-[#A55EE0]">
          {initial}
        </span>
        <span className="hidden max-w-[110px] truncate text-sm font-extrabold text-[#2B2B2B] sm:block">
          {user.displayName}
        </span>
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-60 rounded-2xl border-2 border-[#E5E5E5] bg-white p-2 shadow-xl">
          <div className="px-3 py-2">
            <div className="truncate text-sm font-black text-[#2B2B2B]">{user.displayName}</div>
            <div className="truncate text-xs font-semibold text-slate-400">{user.email}</div>
          </div>
          <div className="my-1 h-px bg-slate-100" />
          <button type="button" className={item} onClick={() => go('overview')}>
            <User className="h-4 w-4" /> Hồ sơ học tập
          </button>
          <button type="button" className={item} onClick={() => go('history')}>
            <History className="h-4 w-4" /> Lịch sử thi thử TSA
          </button>
          <button type="button" className={item} onClick={() => go('settings')}>
            <Settings className="h-4 w-4" /> Cài đặt tài khoản
          </button>
          <div className="my-1 h-px bg-slate-100" />
          <button
            type="button"
            className={item + ' text-[#FF4B4B] hover:bg-rose-50'}
            onClick={() => {
              setOpen(false);
              void logout();
            }}
          >
            <LogOut className="h-4 w-4" /> Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
