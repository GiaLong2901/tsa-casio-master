import type {
  Lesson,
  Question,
  TSADomain,
  TSATrack,
  TrackId,
} from '../types/curriculum';
import {
  LESSON_1_1_CASIO_BASICS,
  LESSON_1_2_EQUATIONS_INEQ,
  LESSON_2_1_BASIC_FUNCTIONS,
  LESSON_2_3_TRIG_FORMULAS,
} from './baseLessons';
import {
  LESSON_4_1_LIMITS,
  LESSON_4_2_CONTINUITY,
  LESSON_4_3_DERIVATIVES_TANGENT,
  LESSON_4_4_BBT_GRAPHS,
} from './calculusBaseLessons';
import { EXTRA_QUESTIONS_PART1 } from './extraQuestionsPart1';
import { EXTRA_QUESTIONS_PART2 } from './extraQuestionsPart2';
import { TRACK_1_CALCULUS } from './track1Calculus';
import { TRACK_2_ALGEBRA_PROB } from './track2AlgebraProb';
import { TRACK_3_GEOMETRY } from './track3Geometry';
import { TRACK_4_LOGIC_NUMBER } from './track4LogicNumber';

const EXTRA_QUESTIONS_MAP: Record<string, Question[]> = {
  ...EXTRA_QUESTIONS_PART1,
  ...EXTRA_QUESTIONS_PART2,
};

function resolveLessonDomain(lessonId: string, trackId: TrackId): TSADomain {
  if (lessonId === 'lesson-1-3' || lessonId === 'lesson-5-4') {
    return 'number-logic';
  }
  if (trackId === 'track-4-calculus') {
    return 'calculus';
  }
  if (trackId === 'track-5-geometry-logic') {
    return 'geometry';
  }
  return 'algebra-prob';
}

const DEFAULT_COMMON_MISTAKES: Record<string, string> = {
  'lesson-1-1':
    'Dễ quên bấm mũi tên `▶` thoát khỏi mẫu số/dấu căn trước khi nhập phép toán tiếp theo, hoặc nhầm chế độ góc `DEG`/`RAD`.',
  'lesson-1-2':
    'Thường quên đặt điều kiện xác định của căn thức/mẫu số và quên kiểm tra lại nghiệm ngoại lai sau khi bấm `SOLVE` hoặc giải tay.',
  'lesson-1-3':
    'Hay quên trường hợp số dư âm khi đồng dư, hoặc bỏ sót số nguyên tố $2$ khi đếm ước và phân tích thừa số `FACT`.',
  'lesson-2-1':
    'Dễ nhầm công thức hoành độ đỉnh Parabol $x_I = -\\frac{b}{2a}$ (quên dấu trừ) hoặc quên xét điều kiện mẫu khác $0$ khi tìm tập xác định.',
  'lesson-2-2':
    'Hay nhầm chỉ số bắt đầu của cấp số ($u_1$ với $u_0$) hoặc quên điều kiện $|q| < 1$ khi dùng công thức tổng cấp số nhân lùi vô hạn.',
  'lesson-2-3':
    'Quên đổi Casio sang chế độ **RAD** khi thử đẳng thức lượng giác bằng `CALC`, hoặc nhầm dấu $\\cos$ ở góc phần tư thứ II và III.',
  'lesson-2-4':
    'Bỏ sót nghiệm kép (chạm $0$ nhưng không đổi dấu) khi quét `TABLE`, hoặc để `Step` quá thô làm lướt qua nghiệm trên đoạn $[a; b]$.',
  'lesson-3-1':
    'Dễ nhầm giữa chỉnh hợp $A_n^k$ (`nPr`, có thứ tự) và tổ hợp $C_n^k$ (`nCr`, không thứ tự), hoặc đếm trùng trường hợp khi chia nhỏ biến cố.',
  'lesson-3-2':
    'Hay quên nhập cột tần số (`Frequency`) trong `MENU 6 (STAT)`, hoặc nhầm giữa độ lệch chuẩn mẫu $s_x$ với độ lệch chuẩn tổng thể $\\sigma_x$.',
  'lesson-4-1':
    'Gán $x = 10^{12}$ cho dạng $\\infty - \\infty$ gây tràn sai số máy tính, quên đổi `RAD` khi có $\\sin x$, hoặc quên $|x| = -x$ khi $x \\to -\\infty$.',
  'lesson-4-2':
    'Hay thay $x_0$ nhầm vào nhánh không có dấu bằng (`<` hoặc `>`) thay vì nhánh chứa dấu bằng (`<=` hoặc `>=`) khi tính $f(x_0)$.',
  'lesson-4-3':
    'Quên nhân thêm $u\'$ khi đạo hàm hàm hợp, hoặc quên loại tiếp tuyến bị trùng với đường thẳng cho trước trong bài toán tiếp tuyến song song.',
  'lesson-4-4':
    'Hay đọc nhầm khoảng đồng biến/nghịch biến theo dòng $y$ thay vì dòng $x$, hoặc quên dấu trừ trong hệ thức Vi-ét $x_1 + x_2 = -\\frac{2b}{3a}$.',
  'lesson-4-5':
    'Nhầm lẫn giữa **điểm cực trị** ($x_0$) với **giá trị cực trị** ($y_0$), hoặc quên kiểm tra cả hai đầu vô cực $\\pm\\infty$ khi đếm tiệm cận ngang.',
  'lesson-4-6':
    'Quên điều kiện biểu thức trong logarit phải dương hẳn ($b > 0$), quên đổi chiều bất phương trình khi cơ số $0 < a < 1$, hoặc nhầm lượng còn lại với lượng đã phân rã.',
  'lesson-4-7':
    'Không lưu tích phân vào biến `A` (`STO A`) mà làm tròn tay khiến `TABLE` không ra số nguyên đẹp, hoặc quên nhân hệ số $\\pi$ khi tính thể tích tròn xoay.',
  'lesson-4-8':
    'Đếm nhầm nghiệm bội chẵn là điểm cực trị, hoặc quên kiểm tra miền giá trị của ẩn phụ $u = u(x)$ khi quy đổi ra số nghiệm $x$.',
  'lesson-5-1':
    'Nhầm thứ tự tọa độ vectơ $\\overrightarrow{AB} = B - A$ thành $A - B$, hoặc để sai chế độ góc `DEG`/`RAD` khi tính góc giữa hai vectơ.',
  'lesson-5-2':
    'Nhầm giữa góc của hai vectơ (từ $0^\\circ$ đến $180^\\circ$) với góc giữa hai đường thẳng/mặt phẳng (luôn lấy trị tuyệt đối $\\cos$, từ $0^\\circ$ đến $90^\\circ$).',
  'lesson-5-3':
    'Xác định sai hình chiếu vuông góc của đỉnh xuống đáy hoặc quên kẻ đường vuông góc từ chân đường cao tới giao tuyến khi dựng góc phẳng nhị diện.',
  'lesson-5-4':
    'Đọc lướt đơn vị đo hoặc mốc thời gian trong bảng số liệu, nhầm giữa phần trăm **tăng thêm** với phần trăm **so với ban đầu**.',
};

function enrichQuestion(q: Question, lesson: Lesson): Question {
  const domain = q.topicDomain ?? resolveLessonDomain(lesson.id, lesson.trackId);
  const manualSolution =
    q.manualSolution && q.manualSolution.trim().length > 0
      ? q.manualSolution
      : q.mathExplanation;
  const commonMistake =
    q.commonMistake && q.commonMistake.trim().length > 0
      ? q.commonMistake
      : DEFAULT_COMMON_MISTAKES[lesson.id] ??
        'Hãy kiểm tra kĩ điều kiện xác định, đơn vị góc `DEG`/`RAD` và đọc lại chính xác yêu cầu câu hỏi trước khi chốt đáp án.';
  const isAntiCasio =
    q.isAntiCasio !== undefined ? q.isAntiCasio : lesson.mode === 'thinking';

  return {
    ...q,
    topicDomain: domain,
    manualSolution,
    commonMistake,
    isAntiCasio,
  };
}

function buildLesson(baseLesson: Lesson): Lesson {
  const extras = EXTRA_QUESTIONS_MAP[baseLesson.id] ?? [];
  const mergedQuestions = [...baseLesson.questions, ...extras].map((q) =>
    enrichQuestion(q, baseLesson)
  );
  return {
    ...baseLesson,
    questions: mergedQuestions,
  };
}

const RAW_TSA_TRACKS: TSATrack[] = [
  // =========================================================================
  // CHẶNG 1: NHẬP MÔN CASIO & ĐẠI SỐ NỀN TẢNG (3 bài — 45 câu)
  // =========================================================================
  {
    id: 'track-1-basics',
    order: 1,
    code: 'CHẶNG 1',
    title: 'Nhập môn Casio & Đại số nền tảng',
    subtitle: 'Rất dễ — Bắt buộc học đầu tiên',
    description:
      'Khởi động từ con số 0: làm chủ 5 tuyệt kỹ Casio fx-580VN X, giải nhanh phương trình – hệ – bất phương trình và số học cơ bản.',
    weightBadge: 'Nền tảng bắt buộc',
    color: 'teal',
    lessons: [
      {
        ...LESSON_1_1_CASIO_BASICS,
        id: 'lesson-1-1',
        code: 'Bài 1.1',
        trackId: 'track-1-basics',
        order: 1,
        difficulty: 'very-easy',
      },
      {
        ...LESSON_1_2_EQUATIONS_INEQ,
        id: 'lesson-1-2',
        code: 'Bài 1.2',
        trackId: 'track-1-basics',
        order: 2,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 1.1',
      },
      {
        ...TRACK_4_LOGIC_NUMBER.lessons[0],
        id: 'lesson-1-3',
        code: 'Bài 1.3',
        trackId: 'track-1-basics',
        order: 3,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 1.2',
      },
    ],
  },

  // =========================================================================
  // CHẶNG 2: HÀM SỐ SƠ CẤP, DÃY SỐ & LƯỢNG GIÁC (4 bài — 60 câu)
  // =========================================================================
  {
    id: 'track-2-functions-trig',
    order: 2,
    code: 'CHẶNG 2',
    title: 'Hàm số sơ cấp, Dãy số & Lượng giác',
    subtitle: 'Nền tảng tính toán tốc độ cao',
    description:
      'Xây chắc nền móng hàm số bậc hai, cấp số cộng – nhân, công thức lượng giác và phương trình lượng giác bằng TABLE & phím Σ.',
    weightBadge: '~15% đề TSA',
    color: 'blue',
    lessons: [
      {
        ...LESSON_2_1_BASIC_FUNCTIONS,
        id: 'lesson-2-1',
        code: 'Bài 2.1',
        trackId: 'track-2-functions-trig',
        order: 1,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 1.3',
      },
      {
        ...TRACK_2_ALGEBRA_PROB.lessons[0],
        id: 'lesson-2-2',
        code: 'Bài 2.2',
        trackId: 'track-2-functions-trig',
        order: 2,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 2.1',
      },
      {
        ...LESSON_2_3_TRIG_FORMULAS,
        id: 'lesson-2-3',
        code: 'Bài 2.3',
        trackId: 'track-2-functions-trig',
        order: 3,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 2.2',
      },
      {
        ...TRACK_2_ALGEBRA_PROB.lessons[1],
        id: 'lesson-2-4',
        code: 'Bài 2.4',
        trackId: 'track-2-functions-trig',
        order: 4,
        difficulty: 'medium',
        prerequisiteLabel: 'Nền tảng cần có: Bài 2.3',
      },
    ],
  },

  // =========================================================================
  // CHẶNG 3: TỔ HỢP, XÁC SUẤT & THỐNG KÊ (2 bài — 30 câu)
  // =========================================================================
  {
    id: 'track-3-combinatorics-stats',
    order: 3,
    code: 'CHẶNG 3',
    title: 'Tổ hợp, Xác suất & Thống kê',
    subtitle: 'Tư duy đếm & Phân tích số liệu',
    description:
      'Thành thạo quy tắc đếm, tổ hợp nCr/nPr, xác suất biến cố và thống kê mẫu số liệu ghép nhóm bằng MENU 6 (STAT).',
    weightBadge: '~15% đề TSA',
    color: 'purple',
    lessons: [
      {
        ...TRACK_2_ALGEBRA_PROB.lessons[2],
        id: 'lesson-3-1',
        code: 'Bài 3.1',
        trackId: 'track-3-combinatorics-stats',
        order: 1,
        difficulty: 'medium',
        prerequisiteLabel: 'Nền tảng cần có: Bài 2.4',
      },
      {
        ...TRACK_2_ALGEBRA_PROB.lessons[3],
        id: 'lesson-3-2',
        code: 'Bài 3.2',
        trackId: 'track-3-combinatorics-stats',
        order: 2,
        difficulty: 'medium',
        prerequisiteLabel: 'Nền tảng cần có: Bài 3.1',
      },
    ],
  },

  // =========================================================================
  // CHẶNG 4: GIẢI TÍCH TỪ GỐC ĐẾN NGỌN (8 bài — 120 câu)
  // =========================================================================
  {
    id: 'track-4-calculus',
    order: 4,
    code: 'CHẶNG 4',
    title: 'Giải tích từ gốc đến ngọn',
    subtitle: 'Trọng tâm lớn nhất của kỳ thi TSA',
    description:
      'Lộ trình Giải tích bài bản từ Giới hạn, Liên tục, Đạo hàm, Đọc BBT cho tới Cực trị, Mũ–Logarit, Tích phân chống Casio và Tương giao hàm hợp.',
    weightBadge: '~35% đề TSA',
    color: 'green',
    lessons: [
      {
        ...LESSON_4_1_LIMITS,
        id: 'lesson-4-1',
        code: 'Bài 4.1',
        trackId: 'track-4-calculus',
        order: 1,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 3.2',
      },
      {
        ...LESSON_4_2_CONTINUITY,
        id: 'lesson-4-2',
        code: 'Bài 4.2',
        trackId: 'track-4-calculus',
        order: 2,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.1',
      },
      {
        ...LESSON_4_3_DERIVATIVES_TANGENT,
        id: 'lesson-4-3',
        code: 'Bài 4.3',
        trackId: 'track-4-calculus',
        order: 3,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.2',
      },
      {
        ...LESSON_4_4_BBT_GRAPHS,
        id: 'lesson-4-4',
        code: 'Bài 4.4',
        trackId: 'track-4-calculus',
        order: 4,
        difficulty: 'medium',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.3',
      },
      {
        ...TRACK_1_CALCULUS.lessons[0],
        id: 'lesson-4-5',
        code: 'Bài 4.5',
        trackId: 'track-4-calculus',
        order: 5,
        difficulty: 'medium',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.4',
      },
      {
        ...TRACK_1_CALCULUS.lessons[2],
        id: 'lesson-4-6',
        code: 'Bài 4.6',
        trackId: 'track-4-calculus',
        order: 6,
        difficulty: 'medium',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.5',
      },
      {
        ...TRACK_1_CALCULUS.lessons[3],
        id: 'lesson-4-7',
        code: 'Bài 4.7',
        trackId: 'track-4-calculus',
        order: 7,
        difficulty: 'hard',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.6',
      },
      {
        ...TRACK_1_CALCULUS.lessons[1],
        id: 'lesson-4-8',
        code: 'Bài 4.8',
        trackId: 'track-4-calculus',
        order: 8,
        difficulty: 'tsa-challenge',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.7',
      },
    ],
  },

  // =========================================================================
  // CHẶNG 5: HÌNH HỌC & TƯ DUY LOGIC THỰC CHIẾN (4 bài — 60 câu)
  // =========================================================================
  {
    id: 'track-5-geometry-logic',
    order: 5,
    code: 'CHẶNG 5',
    title: 'Hình học & Tư duy Logic thực chiến',
    subtitle: 'Về đích chinh phục điểm cao TSA',
    description:
      'Bứt tốc về đích với Hình học phẳng Oxy, Tọa độ không gian Oxyz bằng MENU 5 VECTOR, Hình học không gian cổ điển và Toán thực tế – Logic TSA.',
    weightBadge: '~35% đề TSA',
    color: 'orange',
    lessons: [
      {
        ...TRACK_3_GEOMETRY.lessons[0],
        id: 'lesson-5-1',
        code: 'Bài 5.1',
        trackId: 'track-5-geometry-logic',
        order: 1,
        difficulty: 'easy',
        prerequisiteLabel: 'Nền tảng cần có: Bài 4.8',
      },
      {
        ...TRACK_3_GEOMETRY.lessons[1],
        id: 'lesson-5-2',
        code: 'Bài 5.2',
        trackId: 'track-5-geometry-logic',
        order: 2,
        difficulty: 'medium',
        prerequisiteLabel: 'Nền tảng cần có: Bài 5.1',
      },
      {
        ...TRACK_3_GEOMETRY.lessons[2],
        id: 'lesson-5-3',
        code: 'Bài 5.3',
        trackId: 'track-5-geometry-logic',
        order: 3,
        difficulty: 'hard',
        prerequisiteLabel: 'Nền tảng cần có: Bài 5.2',
      },
      {
        ...TRACK_4_LOGIC_NUMBER.lessons[1],
        id: 'lesson-5-4',
        code: 'Bài 5.4',
        trackId: 'track-5-geometry-logic',
        order: 4,
        difficulty: 'tsa-challenge',
        prerequisiteLabel: 'Nền tảng cần có: Bài 5.3',
      },
    ],
  },
];

export const TSA_TRACKS: TSATrack[] = RAW_TSA_TRACKS.map((track) => ({
  ...track,
  lessons: track.lessons.map(buildLesson),
}));

export function getAllLessons(): Lesson[] {
  return TSA_TRACKS.flatMap((track) => track.lessons);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  for (const track of TSA_TRACKS) {
    const found = track.lessons.find((lesson) => lesson.id === lessonId);
    if (found) return found;
  }
  return undefined;
}

export function getTrackById(trackId: TrackId): TSATrack | undefined {
  return TSA_TRACKS.find((track) => track.id === trackId);
}
