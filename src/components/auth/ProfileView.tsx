import React, { useMemo, useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, Flame, History, Settings, Trophy, User, X, Zap } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useProgressStore } from '../../store/useProgressStore';
import { getAllLessons } from '../../data/curriculumData';
import { TSA_MOCK_EXAMS } from '../../data/mockExamsData';
import { MathText } from '../learning/MathText';
import { DetailedSolutionBox } from '../learning/DetailedSolutionBox';
import type { MockExam } from '../../types/curriculum';
import type { ProfileTab } from './UserMenu';

interface ProfileViewProps {
  initialTab: ProfileTab;
  onBack: () => void;
}

function fmtTime(sec: number): string {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

function fmtDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

export const ProfileView: React.FC<ProfileViewProps> = ({ initialTab, onBack }) => {
  const user = useAuthStore((s) => s.currentUser);
  const openAuthModal = useAuthStore((s) => s.openAuthModal);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const xp = useProgressStore((s) => s.xp);
  const streak = useProgressStore((s) => s.streak);
  const bestStreak = useProgressStore((s) => s.bestStreak);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const mockExamHistory = useProgressStore((s) => s.mockExamHistory);
  const examAttempts = useProgressStore((s) => s.examAttempts);
  const resetProgress = useProgressStore((s) => s.resetProgress);

  const [tab, setTab] = useState<ProfileTab>(initialTab);
  const [name, setName] = useState(user?.displayName ?? '');
  const [target, setTarget] = useState(user?.targetScore ?? 80);
  const [msg, setMsg] = useState('');
  const [reviewExam, setReviewExam] = useState<MockExam | null>(null);

  const totalLessons = useMemo(() => getAllLessons().length, []);
  const doneCount = Object.keys(completedLessons).length;
  const bestMock = Math.max(0, ...Object.values(mockExamHistory).map((r) => r.bestScore));

  if (!user) return null;

  const stat = (icon: React.ReactNode, label: string, value: string, color: string) => (
    <div className="rounded-2xl border-2 border-[#E5E5E5] border-b-4 bg-white p-4">
      <div className={`mb-1 flex items-center gap-1.5 text-xs font-extrabold uppercase ${color}`}>
        {icon}
        {label}
      </div>
      <div className="text-2xl font-black text-[#2B2B2B]">{value}</div>
    </div>
  );

  const tabBtn = (id: ProfileTab, icon: React.ReactNode, label: string) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-extrabold cursor-pointer border-b-2 ${
        tab === id ? 'bg-[#58CC02] text-white border-[#46A302]' : 'border-transparent text-slate-600 hover:bg-white'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="mx-auto max-w-4xl px-3 sm:px-6 py-6 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#1CB0F6] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Quay lại lộ trình
      </button>

      <div className="mb-5 flex items-center gap-4 rounded-3xl border-2 border-[#E5E5E5] border-b-4 bg-white p-4 sm:p-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#CE82FF] border-b-4 border-[#A55EE0] text-3xl font-black text-white">
          {user.isGuest ? '?' : user.displayName.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <div className="truncate text-xl font-black text-[#2B2B2B]">{user.displayName}</div>
          <div className="truncate text-sm font-semibold text-slate-400">
            {user.isGuest ? 'Tài khoản Khách' : user.email}
          </div>
          <div className="mt-1 inline-flex items-center gap-1 rounded-lg bg-[#FFF4D6] px-2 py-0.5 text-xs font-extrabold text-[#B45309]">
            <Award className="h-3.5 w-3.5" /> Mục tiêu: {user.targetScore}+ điểm TSA
          </div>
        </div>
      </div>

      {user.isGuest && (
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border-2 border-[#FFC800] bg-[#FFF9DB] p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-extrabold text-[#8A6A00]">
            Đăng ký tài khoản để lưu vĩnh viễn XP và lịch sử thi thử — toàn bộ tiến độ Khách hiện tại sẽ được chuyển sang tài khoản mới.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal('register')}
            className="btn-duo-green shrink-0 rounded-xl px-4 py-2 text-sm font-extrabold cursor-pointer"
          >
            Tạo tài khoản
          </button>
        </div>
      )}

      <div className="mb-5 flex gap-1 rounded-2xl bg-[#F7F9FA] p-1 border border-[#E5E5E5]">
        {tabBtn('overview', <User className="h-4 w-4" />, 'Hồ sơ học tập')}
        {tabBtn('history', <History className="h-4 w-4" />, 'Lịch sử thi thử')}
        {tabBtn('settings', <Settings className="h-4 w-4" />, 'Cài đặt')}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stat(<Zap className="h-4 w-4" />, 'Tổng XP', String(xp), 'text-[#1CB0F6]')}
          {stat(<Flame className="h-4 w-4" />, 'Streak cao nhất', `${Math.max(bestStreak, streak)} ngày`, 'text-[#FF9600]')}
          {stat(<CheckCircle2 className="h-4 w-4" />, 'Bài đã xong', `${doneCount}/${totalLessons}`, 'text-[#58CC02]')}
          {stat(<Trophy className="h-4 w-4" />, 'Thi thử cao nhất', `${bestMock}/40`, 'text-[#CE82FF]')}
        </div>
      )}

      {tab === 'history' && (
        <div className="rounded-2xl border-2 border-[#E5E5E5] bg-white overflow-hidden">
          {examAttempts.length === 0 ? (
            <div className="p-8 text-center text-sm font-bold text-slate-400">
              Chưa có lần thi thử nào. Hãy vào “Phòng Thi Thử TSA” để bắt đầu!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-[#F7F9FA] text-xs font-extrabold uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Ngày thi</th>
                    <th className="px-4 py-3">Mã đề</th>
                    <th className="px-4 py-3">Điểm</th>
                    <th className="px-4 py-3">Thời gian</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {examAttempts.map((a) => {
                    const exam = TSA_MOCK_EXAMS.find((e) => e.id === a.examId);
                    return (
                      <tr key={a.id} className="border-t border-slate-100 font-bold text-slate-700">
                        <td className="px-4 py-3">{fmtDate(a.completedAt)}</td>
                        <td className="px-4 py-3">{exam?.code ?? a.examId}</td>
                        <td className="px-4 py-3 text-[#58A700]">
                          {a.score}/{a.totalQuestions}
                        </td>
                        <td className="px-4 py-3">{fmtTime(a.timeSpentSec)}</td>
                        <td className="px-4 py-3 text-right">
                          {exam && (
                            <button
                              type="button"
                              onClick={() => setReviewExam(exam)}
                              className="btn-duo-outline rounded-lg px-3 py-1 text-xs font-extrabold cursor-pointer"
                            >
                              Xem lại
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'settings' && (
        <div className="space-y-4 rounded-2xl border-2 border-[#E5E5E5] bg-white p-5">
          {user.isGuest ? (
            <p className="text-sm font-bold text-slate-500">Hãy tạo tài khoản để chỉnh sửa hồ sơ.</p>
          ) : (
            <>
              <label className="block text-xs font-extrabold text-slate-500">
                Tên hiển thị
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-2xl border-2 border-[#E5E5E5] bg-[#F7F7F7] px-4 py-2.5 text-sm font-bold text-[#3C3C3C] focus:border-[#1CB0F6] focus:outline-none"
                />
              </label>
              <div>
                <div className="mb-1.5 text-xs font-extrabold text-slate-500">Mục tiêu điểm TSA</div>
                <div className="grid grid-cols-3 gap-2">
                  {[70, 80, 90].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setTarget(v)}
                      className={`rounded-xl border-2 py-2 text-xs font-extrabold cursor-pointer ${
                        target === v
                          ? 'border-[#1CB0F6] bg-[#DDF4FF] text-[#1899D6]'
                          : 'border-[#E5E5E5] text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {v}+ điểm
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  const r = await updateProfile({ displayName: name, targetScore: target });
                  setMsg(r.ok ? r.info ?? 'Đã lưu.' : r.error ?? 'Lỗi.');
                }}
                className="btn-duo-green rounded-xl px-5 py-2 text-sm font-extrabold cursor-pointer"
              >
                Lưu thay đổi
              </button>
              {msg && <div className="text-sm font-extrabold text-[#58A700]">{msg}</div>}
            </>
          )}
          <div className="border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Xóa toàn bộ XP, streak và tiến độ của tài khoản này?')) resetProgress();
              }}
              className="rounded-xl border-2 border-[#FF4B4B] px-4 py-2 text-sm font-extrabold text-[#FF4B4B] hover:bg-rose-50 cursor-pointer"
            >
              Đặt lại toàn bộ tiến độ học
            </button>
          </div>
        </div>
      )}

      {reviewExam && (
        <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/40 p-3 sm:p-6">
          <div className="mx-auto max-w-3xl rounded-3xl bg-[#F7F9FA] p-4 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-black text-[#2B2B2B]">Xem lại {reviewExam.title}</div>
                <div className="text-xs font-semibold text-slate-400">
                  Đề và lời giải chi tiết (Cách 1 bấm máy · Cách 2 giải tay) của toàn bộ {reviewExam.questions.length} câu.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReviewExam(null)}
                className="rounded-full p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer"
                aria-label="Đóng"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">
              {reviewExam.questions.map((q, i) => (
                <div key={q.id} className="rounded-2xl border-2 border-[#E5E5E5] bg-white p-4">
                  <div className="mb-2 text-xs font-extrabold uppercase text-[#1CB0F6]">Câu {i + 1}</div>
                  <div className="mb-3 text-sm font-semibold text-[#3C3C3C]">
                    <MathText text={q.prompt} />
                  </div>
                  <DetailedSolutionBox question={q} isCorrect={true} defaultExpanded />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileView;
