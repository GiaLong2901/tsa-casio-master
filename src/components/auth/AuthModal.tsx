import React, { useState } from 'react';
import { Calculator, Eye, EyeOff, Loader2, Sparkles, UserRound, X } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const TARGETS: { value: number; label: string }[] = [
  { value: 70, label: '70+ điểm' },
  { value: 80, label: '80+ điểm' },
  { value: 90, label: '90+ điểm Bách khoa' },
];

interface AuthModalProps {
  /** Full-screen gate (no close button) shown when nobody is signed in. */
  gate?: boolean;
}

const inputCls =
  'w-full rounded-2xl border-2 border-[#E5E5E5] bg-[#F7F7F7] px-4 py-3 text-sm font-bold text-[#3C3C3C] placeholder:font-semibold placeholder:text-slate-400 focus:border-[#1CB0F6] focus:bg-white focus:outline-none';

export const AuthModal: React.FC<AuthModalProps> = ({ gate = false }) => {
  const tab = useAuthStore((s) => s.authModalTab);
  const open = useAuthStore((s) => s.authModalOpen);
  const cloudEnabled = useAuthStore((s) => s.cloudEnabled);
  const currentUser = useAuthStore((s) => s.currentUser);
  const { openAuthModal, closeAuthModal, login, register, loginWithGoogle, loginAsGuest } =
    useAuthStore.getState();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [confirm, setConfirm] = useState('');
  const [target, setTarget] = useState(80);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  if (!gate && !open) return null;

  const switchTab = (t: 'login' | 'register') => {
    setError('');
    setInfo('');
    openAuthModal(t);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (tab === 'register' && password !== confirm) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }
    setBusy(true);
    const res =
      tab === 'login'
        ? await login({ identifier, password, remember })
        : await register({ displayName, email, password, targetScore: target });
    setBusy(false);
    if (!res.ok) setError(res.error ?? 'Đã có lỗi xảy ra.');
    else if (res.info) setInfo(res.info);
  };

  const google = async () => {
    setError('');
    const res = await loginWithGoogle();
    if (!res.ok) setError(res.error ?? '');
  };

  const card = (
    <div className="relative w-full max-w-md rounded-3xl border-2 border-[#E5E5E5] border-b-[6px] bg-white p-5 sm:p-7 shadow-2xl">
      {!gate && (
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Đóng"
          className="absolute right-3 top-3 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      )}

      <div className="mb-4 flex items-center gap-3">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white">
          <Calculator className="h-6 w-6" />
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF9600] ring-2 ring-white">
            <Sparkles className="h-3 w-3" />
          </span>
        </div>
        <div>
          <div className="text-xl font-black text-[#2B2B2B]">
            TSA Casio <span className="text-[#58CC02]">Master</span>
          </div>
          <div className="text-xs font-bold text-slate-400">Luyện thi Đánh giá tư duy Bách khoa</div>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-1 rounded-2xl bg-[#F7F9FA] p-1 border border-[#E5E5E5]">
        {(['login', 'register'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => switchTab(t)}
            className={`rounded-xl py-2 text-sm font-extrabold cursor-pointer border-b-2 ${
              tab === t
                ? 'bg-[#58CC02] text-white border-[#46A302]'
                : 'border-transparent text-slate-600 hover:bg-white'
            }`}
          >
            {t === 'login' ? 'Đăng nhập' : 'Tạo tài khoản mới'}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-3">
        {tab === 'register' && (
          <>
            <input
              className={inputCls}
              placeholder="Họ và tên hiển thị"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              autoComplete="name"
              required
            />
            <input
              className={inputCls}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </>
        )}
        {tab === 'login' && (
          <input
            className={inputCls}
            placeholder="Email hoặc tên đăng nhập"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            autoComplete="username"
            required
          />
        )}

        <div className="relative">
          <input
            className={inputCls + ' pr-12'}
            type={showPw ? 'text' : 'password'}
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
            required
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>

        {tab === 'register' && (
          <>
            <input
              className={inputCls}
              type={showPw ? 'text' : 'password'}
              placeholder="Xác nhận mật khẩu"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              required
            />
            <div>
              <div className="mb-1.5 text-xs font-extrabold text-slate-500">Mục tiêu điểm TSA</div>
              <div className="grid grid-cols-3 gap-2">
                {TARGETS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setTarget(t.value)}
                    className={`rounded-xl border-2 px-1.5 py-2 text-[11px] sm:text-xs font-extrabold leading-tight cursor-pointer ${
                      target === t.value
                        ? 'border-[#1CB0F6] bg-[#DDF4FF] text-[#1899D6]'
                        : 'border-[#E5E5E5] bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'login' && (
          <label className="flex items-center gap-2 text-xs font-bold text-slate-500 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 accent-[#58CC02]"
            />
            Ghi nhớ đăng nhập
          </label>
        )}

        {error && (
          <div role="alert" className="rounded-xl bg-[#FFDFE0] px-3 py-2 text-xs font-extrabold text-[#B91C1C]">
            {error}
          </div>
        )}
        {info && (
          <div className="rounded-xl bg-[#D7FFB8] px-3 py-2 text-xs font-extrabold text-[#2D6A00]">{info}</div>
        )}

        <button
          type="submit"
          disabled={busy}
          className="btn-duo-green flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-black uppercase tracking-wide cursor-pointer disabled:opacity-60"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {tab === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3 text-[11px] font-extrabold uppercase text-slate-300">
        <span className="h-px flex-1 bg-slate-200" />
        hoặc
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={google}
          className="btn-duo-outline flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-extrabold cursor-pointer"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[11px] font-black text-[#4285F4]">
            G
          </span>
          Tiếp tục với Google
        </button>
        {(!currentUser || !currentUser.isGuest) && (
          <button
            type="button"
            onClick={loginAsGuest}
            className="btn-duo-outline flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-extrabold text-[#1CB0F6] cursor-pointer"
          >
            <UserRound className="h-4 w-4" />
            Học thử với tư cách Khách
          </button>
        )}
      </div>

      <p className="mt-3 text-center text-[11px] font-semibold text-slate-400">
        {cloudEnabled
          ? 'Tiến độ học được đồng bộ lên đám mây (Supabase).'
          : 'Chế độ Local: tài khoản và tiến độ được lưu ngay trên trình duyệt này.'}
      </p>
    </div>
  );

  if (gate) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-gradient-to-b from-[#E8F9D4] to-[#F7F9FA] p-4">
        {card}
      </div>
    );
  }
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-xs">
      {card}
    </div>
  );
};

export default AuthModal;
