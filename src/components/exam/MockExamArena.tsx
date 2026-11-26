import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  FileCheck2,
  Trophy,
  Play,
  Target,
  Calculator,
  CheckCircle2,
  Sparkles,
  BarChart3,
} from 'lucide-react';
import { TSA_MOCK_EXAMS } from '../../data/mockExamsData';
import type { MockExam } from '../../types/curriculum';
import { useProgressStore } from '../../store/useProgressStore';
import { ExamRunner } from './ExamRunner';

export interface MockExamArenaProps {
  onBackToPath: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const MockExamArena: React.FC<MockExamArenaProps> = ({ onBackToPath }) => {
  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const mockExamHistory = useProgressStore((s) => s.mockExamHistory);
  const recordMockExam = useProgressStore((s) => s.recordMockExam);

  if (activeExam) {
    return (
      <ExamRunner
        mode="mock-exam"
        id={activeExam.id}
        title={activeExam.title}
        subtitle={activeExam.subtitle}
        durationMinutes={activeExam.durationMinutes}
        passThresholdPercent={70}
        questions={activeExam.questions}
        onExit={() => setActiveExam(null)}
        onComplete={({ score, totalQuestions, timeSpentSec }) => {
          if (typeof recordMockExam === 'function') {
            recordMockExam(activeExam.id, score, totalQuestions, timeSpentSec);
          }
        }}
      />
    );
  }

  const completedCount = TSA_MOCK_EXAMS.filter(
    (exam) => (mockExamHistory?.[exam.id]?.attempts ?? 0) > 0
  ).length;

  const highestScore = TSA_MOCK_EXAMS.reduce((max, exam) => {
    const rec = mockExamHistory?.[exam.id];
    return rec ? Math.max(max, rec.bestScore) : max;
  }, 0);

  return (
    <div className="min-h-screen bg-[#F7F9FA] pb-16">
      {/* Top Banner Header */}
      <div className="bg-white border-b-2 border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5">
          <button
            type="button"
            onClick={onBackToPath}
            className="btn-duo-outline px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại Lộ trình học
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-black uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Phòng thi thử chuẩn ĐHBK Hà Nội (HUST TSA)
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                Đấu trường Đề thi thử Tư duy Toán học
              </h1>
              <p className="text-sm sm:text-base font-semibold text-slate-600 mt-1">
                Mô phỏng 100% cấu trúc kỳ thi Đánh giá tư duy TSA: 40 câu / 60 phút / 40 điểm, tích
                hợp máy tính Casio fx-580VN X và phân tích điểm yếu theo 4 mảng kiến thức.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 px-4 py-3 text-center">
                <div className="text-[11px] font-extrabold uppercase text-amber-700">
                  Điểm cao nhất
                </div>
                <div className="text-2xl font-black text-amber-900">
                  {highestScore > 0 ? `${highestScore}/40` : '—'}
                </div>
              </div>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 px-4 py-3 text-center">
                <div className="text-[11px] font-extrabold uppercase text-emerald-700">
                  Đã thử sức
                </div>
                <div className="text-2xl font-black text-emerald-900">
                  {completedCount}/{TSA_MOCK_EXAMS.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Official TSA Blueprint Card */}
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-[#1CB0F6]" />
            <h2 className="text-base font-black text-slate-800">
              Ma trận chuẩn đề thi Tư duy Toán học TSA (40 câu — 60 phút — 40 điểm)
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5">
              <div className="text-xs font-extrabold text-sky-700">Giải tích</div>
              <div className="text-xl font-black text-sky-900 mt-0.5">14 câu (35%)</div>
              <div className="text-[11px] font-semibold text-sky-700/80 mt-0.5">
                Giới hạn, Đạo hàm, Cực trị, Mũ-Loga, Tích phân
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
              <div className="text-xs font-extrabold text-emerald-700">Đại số & Xác suất</div>
              <div className="text-xl font-black text-emerald-900 mt-0.5">10 câu (25%)</div>
              <div className="text-[11px] font-semibold text-emerald-700/80 mt-0.5">
                PT/BPT, Dãy số, Lượng giác, Tổ hợp, Xác suất
              </div>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5">
              <div className="text-xs font-extrabold text-amber-700">Hình học</div>
              <div className="text-xl font-black text-amber-900 mt-0.5">8 câu (20%)</div>
              <div className="text-[11px] font-semibold text-amber-700/80 mt-0.5">
                Oxy, Oxyz, Góc, Khoảng cách, Thể tích HHKG
              </div>
            </div>
            <div className="rounded-2xl bg-purple-50 border border-purple-200 p-3.5">
              <div className="text-xs font-extrabold text-purple-700">Số học & Logic</div>
              <div className="text-xl font-black text-purple-900 mt-0.5">8 câu (20%)</div>
              <div className="text-[11px] font-semibold text-purple-700/80 mt-0.5">
                FACT/GCD/Đồng dư, Thực tế, Tối ưu hóa, Bảng số
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-bold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-sky-600" />
              Kết hợp Trắc nghiệm, Đúng/Sai (a–d) & Trả lời ngắn
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-emerald-600" />
              Được phép dùng Casio fx-580VN X ngay trên màn hình
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Target className="w-4 h-4 text-amber-600" />
              Chấm điểm tự động + Lời giải 2 cách (Casio & Tự luận)
            </span>
          </div>
        </div>

        {/* 3 Official Mock Exam Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TSA_MOCK_EXAMS.map((exam, idx) => {
            const record = mockExamHistory?.[exam.id];
            const accentStyles = [
              {
                topBar: 'from-[#1CB0F6] to-sky-600',
                badge: 'bg-sky-100 text-sky-800 border-sky-200',
                btn: 'btn-duo-blue',
              },
              {
                topBar: 'from-[#FF9600] to-amber-600',
                badge: 'bg-amber-100 text-amber-800 border-amber-200',
                btn: 'btn-duo-orange',
              },
              {
                topBar: 'from-[#CE82FF] to-purple-600',
                badge: 'bg-purple-100 text-purple-800 border-purple-200',
                btn: 'btn-duo-purple',
              },
            ][idx % 3];

            return (
              <div
                key={exam.id}
                className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between hover:border-slate-300 transition"
              >
                <div>
                  <div className={`h-2.5 bg-gradient-to-r ${accentStyles.topBar}`} />
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-xl text-xs font-black border ${accentStyles.badge}`}
                      >
                        {exam.code}
                      </span>
                      <span className="text-xs font-extrabold text-slate-500">
                        {exam.difficultyBadge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-black text-slate-900">{exam.title}</h3>
                      <p className="text-xs font-bold text-slate-500 mt-0.5">{exam.subtitle}</p>
                    </div>

                    <p className="text-sm text-slate-600 font-semibold leading-relaxed">
                      {exam.description}
                    </p>

                    <div className="flex items-center gap-3 text-xs font-extrabold text-slate-600 pt-1">
                      <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg">
                        <FileCheck2 className="w-3.5 h-3.5 text-slate-500" />
                        {exam.questions.length} câu
                      </span>
                      <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        {exam.durationMinutes} phút
                      </span>
                      <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg">
                        <Trophy className="w-3.5 h-3.5 text-amber-500" />
                        {exam.totalScore} điểm
                      </span>
                    </div>

                    {/* User Record Box */}
                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs">
                      {record && record.attempts > 0 ? (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between font-extrabold text-emerald-700">
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Điểm cao nhất:
                            </span>
                            <span className="text-sm font-black">
                              {record.bestScore} / {record.totalQuestions} điểm
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-slate-500 font-bold">
                            <span>Số lượt thi: {record.attempts}</span>
                            <span>Lần gần nhất: {formatDuration(record.lastTimeSpentSec)}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-slate-500 font-bold text-center py-1">
                          Chưa có lịch sử làm bài — Sẵn sàng chinh phục!
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    type="button"
                    onClick={() => setActiveExam(exam)}
                    className={`w-full ${accentStyles.btn} py-3 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Bắt đầu thi thử (60 phút)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
