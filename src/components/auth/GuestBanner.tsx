import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

/** Reminder shown under the top bar while the learner is using the Guest account. */
export const GuestBanner: React.FC = () => {
  const user = useAuthStore((s) => s.currentUser);
  const openAuthModal = useAuthStore((s) => s.openAuthModal);
  const [hidden, setHidden] = useState(false);

  if (!user?.isGuest || hidden) return null;
  return (
    <div className="border-b-2 border-[#FFC800] bg-[#FFF9DB]">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-3 sm:px-6 py-2">
        <p className="flex-1 text-xs sm:text-sm font-extrabold text-[#8A6A00]">
          Bạn đang học với tài khoản Khách. Đăng ký tài khoản để lưu vĩnh viễn XP và lịch sử thi thử!
        </p>
        <button
          type="button"
          onClick={() => openAuthModal('register')}
          className="btn-duo-orange shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold cursor-pointer"
        >
          Đăng ký ngay
        </button>
        <button
          type="button"
          onClick={() => setHidden(true)}
          aria-label="Ẩn"
          className="shrink-0 rounded-full p-1 text-[#8A6A00] hover:bg-[#FFE88A] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default GuestBanner;
