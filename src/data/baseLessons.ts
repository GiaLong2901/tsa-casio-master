import type { CasioKeyToken, CasioKeyVariant, Lesson } from '../types/curriculum';

const k = (label: string, variant: CasioKeyVariant = 'text'): CasioKeyToken => ({
  label,
  variant,
});

// =============================================================================
// BÀI 1.1: LÀM CHỦ 5 TUYỆT KỸ CASIO fx-580VN X NỀN TẢNG
// =============================================================================
export const LESSON_1_1_CASIO_BASICS: Lesson = {
  id: 'lesson-1-1',
  code: 'Bài 1.1',
  trackId: 'track-1-basics',
  order: 1,
  title: 'Làm chủ 5 tuyệt kỹ Casio fx-580VN X nền tảng',
  subtitle: 'SHIFT, ALPHA, phân số 2 tầng a/b, S<=>D, lưu biến STO, CALC và đổi góc Deg/Rad',
  mode: 'casio',
  difficulty: 'very-easy',
  xpReward: 100,
  estimatedMinutes: 12,
  tags: ['SHIFT/ALPHA', 'Phân số a/b', 'S<=>D', 'STO', 'CALC', 'Deg/Rad'],
  studyGuide: {
    overview:
      'Trước khi chinh phục các bài toán Tư duy Toán học TSA hóc búa, bạn cần biến chiếc Casio fx-580VN X thành cánh tay phải thực sự. Bài học mở đầu này giúp bạn nắm trọn 5 kỹ năng sống còn: đọc màu phím SHIFT (vàng) / ALPHA (đỏ), nhập phân số 2 tầng gọn đẹp bằng mũi tên điều hướng, chuyển đổi S<=>D, lưu biến liên hoàn STO và tính nhanh biểu thức bằng CALC cùng chuyển đổi Deg/Rad chuẩn xác.',
    coreFormulas: [
      {
        title: 'Quy tắc màu phím SHIFT (vàng) & ALPHA (đỏ)',
        latex: '\\text{SHIFT} \\to \\text{chức năng chữ vàng} \\qquad ; \\qquad \\text{ALPHA} \\to \\text{biến chữ đỏ } (A, B, C, X, Y)',
        note: 'Mọi ký hiệu in màu vàng phía trên phím bấm kích hoạt bằng `SHIFT` (như $\\pi$, $\\sqrt[3]{\\square}$, `SOLVE`), còn chữ cái màu đỏ kích hoạt bằng `ALPHA`.',
      },
      {
        title: 'Chuyển đổi kết quả chính xác & thập phân (S<=>D)',
        latex: '\\frac{a}{b} \\;\\Longleftrightarrow\\; d_0.d_1d_2\\dots \\qquad (\\text{nhấn phím } S\\Leftrightarrow D)',
        note: 'Trong đề TSA điền đáp án hoặc so sánh trắc nghiệm, luôn nhấn `S<=>D` để đối chiếu cả dạng phân số/căn thức tối giản lẫn giá trị thập phân.',
      },
      {
        title: 'Lưu biến STO và tính giá trị biểu thức CALC',
        latex: '\\text{Giá trị} \\xrightarrow{\\text{STO } A} A \\qquad ; \\qquad f(X) \\xrightarrow{\\text{CALC } X=x_0} f(x_0)',
        note: 'Phím `STO` lưu kết quả trung gian dài (căn thức, số vô tỉ) vào ô nhớ $A, B, C, D, E, F$ giúp tính liên hoàn không sai số làm tròn.',
      },
      {
        title: 'Chuyển đổi đơn vị góc Độ (Deg) & Radian (Rad)',
        latex: '180^\\circ = \\pi \\text{ rad} \\qquad ; \\qquad \\text{SHIFT} + \\text{MENU} \\to 2 \\to \\begin{cases} 1: \\text{Deg (D)} \\\\ 2: \\text{Rad (R)} \\end{cases}',
        note: 'Nhìn góc trên màn hình LCD: ký hiệu `D` dùng cho góc có ký hiệu độ ($30^\\circ, 45^\\circ$), ký hiệu `R` bắt buộc dùng khi góc chứa $\\pi$ hoặc giải tích.',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Biểu thức số học nhiều tầng phân số, căn thức lồng nhau -> nhập đúng dạng tự nhiên `a/b` và dùng mũi tên `▲ ▼ ◀ ▶` để thoát khỏi tử/mẫu hoặc dấu căn.',
        'Cần tính cùng một biểu thức $f(x)$ tại nhiều giá trị $x$ khác nhau -> nhập biểu thức 1 lần rồi bấm `CALC` liên tiếp.',
        'Biểu thức chứa các số vô tỉ dài lặp lại nhiều lần (như $a = \\sqrt{7 + 4\\sqrt{3}}$) -> lưu `STO A`, `STO B` rồi nhập biểu thức theo $A, B$.',
      ],
      whenManual: [
        'Phép cộng trừ số nguyên đơn giản ($15 + 27$, $3 \\times 4$) -> nhẩm trực tiếp nhanh hơn bấm máy.',
        'Nhận diện hằng đẳng thức quen thuộc như $(a+b)(a-b) = a^2 - b^2$ để kiểm tra chéo kết quả máy tính.',
      ],
      tsaTraps: [
        'Quên nhấn mũi tên phải `▶` sau khi nhập xong căn thức hoặc mẫu số khiến phần phía sau bị kẹt bên trong dấu căn/phân số.',
        'Để nhầm chế độ `Deg` (chữ `D`) khi tính $\\sin\\left(\\frac{\\pi}{6}\\right)$ -> máy trả về $0.00914$ thay vì $\\frac{1}{2}$.',
        'Làm tròn số trung gian bằng tay (ví dụ ghi $3.73$ thay vì lưu `STO A`) gây sai lệch đáp án ở bước tính lũy thừa bậc cao.',
      ],
    },
    casioWorkflow: [
      {
        step: 1,
        title: 'Nhập phân số 2 tầng và điều hướng mũi tên',
        keys: [k('a/b', 'function'), k('▼', 'nav'), k('▶', 'nav')],
        why: 'Phím `a/b` tạo khung phân số trực quan như trên giấy; nhấn `▼` để xuống mẫu và nhấn `▶` để thoát khỏi phân số trước khi bấm phép cộng/trừ tiếp theo.',
        lcdPreview: '(3/4 + 5/6) / (7/3 - 1/2)',
      },
      {
        step: 2,
        title: 'Chuyển đổi kết quả bằng S<=>D',
        keys: [k('=', 'equals'), k('S<=>D', 'action')],
        why: 'Mặc định máy hiển thị phân số/căn thức đẹp. Nhấn `S<=>D` giúp xem ngay giá trị thập phân để so sánh lớn bé hoặc đối chiếu đáp án làm tròn.',
        lcdPreview: '19/22  ↔  0.863636...',
      },
      {
        step: 3,
        title: 'Lưu kết quả trung gian vào biến nhớ STO',
        keys: [k('STO', 'action'), k('A', 'alpha')],
        why: 'Trên fx-580VN X, bấm thẳng `STO` rồi bấm phím chứa chữ cái đỏ `A` (không cần bấm `ALPHA`) để cất giữ toàn bộ 15 chữ số chính xác vào biến $A$.',
        lcdPreview: '2+√3 → A',
      },
      {
        step: 4,
        title: 'Tính nhanh giá trị hàm bằng phím CALC',
        keys: [k('CALC', 'action'), k('-2', 'number'), k('=', 'equals'), k('=', 'equals')],
        why: 'Thay vì gõ lại cả đa thức nhiều lần và dễ sai dấu ngoặc với số âm, `CALC` tự động bọc ngoặc an toàn khi thay $X = -2$ vào toàn bộ biểu thức.',
        lcdPreview: 'X? -2  →  -49',
      },
      {
        step: 5,
        title: 'Đổi đơn vị góc Deg ↔ Rad bằng SHIFT + MENU',
        keys: [k('SHIFT', 'shift'), k('MENU', 'menu'), k('2', 'number'), k('2', 'number')],
        why: 'Vào Setup -> Angle Unit (`2`) -> chọn `1` cho Độ (`D`) hoặc `2` cho Radian (`R`). Luôn liếc biểu tượng `D`/`R` trên đỉnh LCD trước khi bấm lượng giác.',
        lcdPreview: 'Angle Unit: 1:Deg  2:Rad',
      },
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Nhập phân số lồng nhau và đổi S<=>D',
        problem: 'Tính giá trị chính xác của biểu thức $A = \\dfrac{1 + \\frac{2}{3}}{2 - \\frac{1}{4}}$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Nhấn `a/b` để tạo phân số lớn. Ở tử số, nhập `1 +`, nhấn `a/b`, nhập `2 ▼ 3`.',
            keys: [k('a/b', 'function'), k('1', 'number'), k('+', 'operator'), k('a/b', 'function'), k('2', 'number'), k('▼', 'nav'), k('3', 'number')],
            lcdOutput: '(1 + 2/3) / □',
          },
          {
            label: 'Bước 2',
            detail: 'Nhấn `▼` để nhảy xuống mẫu số lớn, nhập `2 -`, nhấn `a/b`, nhập `1 ▼ 4` rồi nhấn `=`.',
            keys: [k('▼', 'nav'), k('2', 'number'), k('-', 'operator'), k('a/b', 'function'), k('1', 'number'), k('▼', 'nav'), k('4', 'number'), k('=', 'equals')],
            lcdOutput: '20/21',
          },
          {
            label: 'Bước 3',
            detail: 'Nhấn `S<=>D` nếu muốn kiểm tra dạng thập phân xấp xỉ.',
            keys: [k('S<=>D', 'action')],
            lcdOutput: '0.9523809524',
          },
        ],
        finalAnswer: '$A = \\dfrac{20}{21} \\approx 0.9524$.',
      },
      {
        title: 'Ví dụ 2: Lưu biến STO A, B để tính biểu thức liên hoàn',
        problem: 'Cho $a = \\sqrt{5} + 2$ và $b = \\sqrt{5} - 2$. Tính giá trị biểu thức $P = a^3 - b^3$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Nhập $\\sqrt{5} + 2$ (nhớ bấm `▶` thoát khỏi dấu căn trước khi bấm `+ 2`), rồi nhấn `STO` + `A`.',
            keys: [k('√', 'function'), k('5', 'number'), k('▶', 'nav'), k('+', 'operator'), k('2', 'number'), k('STO', 'action'), k('A', 'alpha')],
            lcdOutput: '√5+2 → A',
          },
          {
            label: 'Bước 2',
            detail: 'Tương tự nhập $\\sqrt{5} - 2$, nhấn `STO` + `B`.',
            keys: [k('√', 'function'), k('5', 'number'), k('▶', 'nav'), k('-', 'operator'), k('2', 'number'), k('STO', 'action'), k('B', 'alpha')],
            lcdOutput: '√5-2 → B',
          },
          {
            label: 'Bước 3',
            detail: 'Nhập biểu thức $A^3 - B^3$ bằng phím `ALPHA` rồi nhấn `=`.',
            keys: [k('ALPHA', 'alpha'), k('A', 'alpha'), k('x³', 'function'), k('-', 'operator'), k('ALPHA', 'alpha'), k('B', 'alpha'), k('x³', 'function'), k('=', 'equals')],
            lcdOutput: '76',
          },
        ],
        finalAnswer: '$P = a^3 - b^3 = 76$.',
      },
    ],
  },
  questions: [
    {
      id: 'l11-q1',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Tính giá trị chính xác của biểu thức phân số hai tầng sau: $$A = \\frac{\\frac{3}{4} + \\frac{5}{6}}{\\frac{7}{3} - \\frac{1}{2}}$$',
      hint: 'Nhấn phím a/b tạo phân số lớn trước, sau đó lồng các phân số con ở tử và mẫu bằng mũi tên ▼ ▶.',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{19}{22}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{22}{19}$' },
        { id: 'c', label: 'C', content: '$\\dfrac{17}{22}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{19}{11}$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tạo phân số lớn và nhập tử số',
          keys: [k('a/b', 'function'), k('a/b', 'function'), k('3', 'number'), k('▼', 'nav'), k('4', 'number'), k('▶', 'nav'), k('+', 'operator'), k('a/b', 'function'), k('5', 'number'), k('▼', 'nav'), k('6', 'number')],
          screenPreview: '(3/4 + 5/6) / □',
          note: 'Nhấn ▶ sau số 4 để thoát khỏi mẫu số của 3/4 rồi mới bấm dấu +.',
        },
        {
          stepNumber: 2,
          title: 'Xuống mẫu số lớn, nhập và ra kết quả',
          keys: [k('▼', 'nav'), k('a/b', 'function'), k('7', 'number'), k('▼', 'nav'), k('3', 'number'), k('▶', 'nav'), k('-', 'operator'), k('a/b', 'function'), k('1', 'number'), k('▼', 'nav'), k('2', 'number'), k('=', 'equals')],
          screenPreview: '19/22',
          note: 'Nhấn = máy tự động rút gọn phân số tối giản 19/22.',
        },
      ],
      mathExplanation:
        'Quy đồng tử số và mẫu số:\n- Tử số: $\\frac{3}{4} + \\frac{5}{6} = \\frac{9 + 10}{12} = \\frac{19}{12}$.\n- Mẫu số: $\\frac{7}{3} - \\frac{1}{2} = \\frac{14 - 3}{6} = \\frac{11}{6} = \\frac{22}{12}$.\nSuy ra $A = \\frac{19}{12} : \\frac{22}{12} = \\frac{19}{22}$. Chọn **A**.',
    },
    {
      id: 'l11-q2',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Rút gọn biểu thức chứa căn thức sau về phân số tối giản: $$B = \\frac{\\sqrt{75} - \\sqrt{12}}{\\sqrt{27}} + \\frac{1}{3}$$',
      hint: 'Nhớ bấm mũi tên ▶ sau mỗi số trong căn để thoát dấu căn trước khi bấm phép trừ hoặc cộng.',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{2}{3}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{4}{3}$' },
        { id: 'c', label: 'C', content: '$\\dfrac{5}{3}$' },
        { id: 'd', label: 'D', content: '$2$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập phân số căn thức',
          keys: [k('a/b', 'function'), k('√', 'function'), k('75', 'number'), k('▶', 'nav'), k('-', 'operator'), k('√', 'function'), k('12', 'number'), k('▼', 'nav'), k('√', 'function'), k('27', 'number')],
          screenPreview: '(√75 - √12) / √27',
          note: 'Nhấn ▶ sau 75 để dấu trừ nằm ngoài căn thứ nhất.',
        },
        {
          stepNumber: 2,
          title: 'Thoát phân số, cộng 1/3 và nhấn =',
          keys: [k('▶', 'nav'), k('▶', 'nav'), k('+', 'operator'), k('a/b', 'function'), k('1', 'number'), k('▼', 'nav'), k('3', 'number'), k('=', 'equals')],
          screenPreview: '4/3',
          note: 'Cần nhấn ▶ 2 lần (thoát căn 27, rồi thoát phân số) trước khi cộng 1/3.',
        },
      ],
      mathExplanation:
        'Ta có $\\sqrt{75} = 5\\sqrt{3}$, $\\sqrt{12} = 2\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$.\nDo đó $B = \\frac{5\\sqrt{3} - 2\\sqrt{3}}{3\\sqrt{3}} + \\frac{1}{3} = \\frac{3\\sqrt{3}}{3\\sqrt{3}} + \\frac{1}{3} = 1 + \\frac{1}{3} = \\frac{4}{3}$. Chọn **B**.',
    },
    {
      id: 'l11-q3',
      type: 'short-answer',
      difficulty: 'very-easy',
      prompt: 'Sử dụng phím `CALC`, tính giá trị của đa thức $P(x) = 2x^3 - 5x^2 + 3x - 7$ tại $x = -2$.',
      hint: 'Nhập 2X³ - 5X² + 3X - 7, bấm CALC, nhập -2 rồi bấm = hai lần.',
      acceptedAnswers: ['-49'],
      placeholder: 'Nhập số nguyên (vd: -49)',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập đa thức theo biến X',
          keys: [k('2', 'number'), k('X', 'alpha'), k('x³', 'function'), k('-', 'operator'), k('5', 'number'), k('X', 'alpha'), k('x²', 'function'), k('+', 'operator'), k('3', 'number'), k('X', 'alpha'), k('-', 'operator'), k('7', 'number')],
          screenPreview: '2X³-5X²+3X-7',
          note: 'Trên fx-580VN X có phím X chuyên dụng cạnh phím ALPHA, bấm rất nhanh.',
        },
        {
          stepNumber: 2,
          title: 'Gán X = -2 bằng phím CALC',
          keys: [k('CALC', 'action'), k('-', 'operator'), k('2', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'X? -2  →  -49',
          note: 'Dùng CALC giúp tránh hoàn toàn lỗi quên đóng ngoặc (-2)² khi thế số âm bằng tay.',
        },
      ],
      mathExplanation:
        'Thay $x = -2$ vào biểu thức:\n$$P(-2) = 2(-2)^3 - 5(-2)^2 + 3(-2) - 7 = 2(-8) - 5(4) - 6 - 7 = -16 - 20 - 6 - 7 = -49.$$',
    },
    {
      id: 'l11-q4',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Sử dụng phím `CALC` hai biến $X, Y$, tính giá trị của biểu thức $M(x, y) = \\dfrac{x^2 + 2xy - y^2}{x - y}$ tại $x = 3$ và $y = -1$.',
      hint: 'Nhập biến Y bằng tổ hợp ALPHA + phím S<=>D (hoặc phím có chữ Y đỏ), rồi bấm CALC lần lượt nhập X = 3, Y = -1.',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{1}{2}$' },
        { id: 'b', label: 'B', content: '$2$' },
        { id: 'c', label: 'C', content: '$-\\dfrac{1}{2}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{3}{4}$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập phân thức chứa X và Y',
          keys: [k('a/b', 'function'), k('X', 'alpha'), k('x²', 'function'), k('+', 'operator'), k('2', 'number'), k('X', 'alpha'), k('ALPHA', 'alpha'), k('Y', 'alpha'), k('-', 'operator'), k('ALPHA', 'alpha'), k('Y', 'alpha'), k('x²', 'function'), k('▼', 'nav'), k('X', 'alpha'), k('-', 'operator'), k('ALPHA', 'alpha'), k('Y', 'alpha')],
          screenPreview: '(X²+2XY-Y²)/(X-Y)',
          note: 'Dùng ALPHA để gọi chữ Y màu đỏ. Máy hiểu liền 2XY là phép nhân 2·X·Y.',
        },
        {
          stepNumber: 2,
          title: 'Bấm CALC và nhập lần lượt X = 3, Y = -1',
          keys: [k('CALC', 'action'), k('3', 'number'), k('=', 'equals'), k('-', 'operator'), k('1', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: '1/2',
          note: 'Máy tự hỏi lần lượt X? rồi Y?, nhấn = thêm một lần để xuất kết quả 1/2.',
        },
      ],
      mathExplanation:
        'Thay $x = 3, y = -1$:\n- Tử số: $3^2 + 2(3)(-1) - (-1)^2 = 9 - 6 - 1 = 2$.\n- Mẫu số: $3 - (-1) = 4$.\nSuy ra $M(3, -1) = \\frac{2}{4} = \\frac{1}{2}$. Chọn **A**.',
    },
    {
      id: 'l11-q5',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Chuyển máy sang chế độ Độ (`Deg`) và tính giá trị biểu thức: $$T = \\sin 30^\\circ + \\cos 60^\\circ + \\tan 45^\\circ$$',
      hint: 'Kiểm tra chữ D trên màn hình LCD (nếu chưa có, bấm SHIFT + MENU -> 2 -> 1).',
      options: [
        { id: 'a', label: 'A', content: '$1$' },
        { id: 'b', label: 'B', content: '$\\dfrac{3}{2}$' },
        { id: 'c', label: 'C', content: '$2$' },
        { id: 'd', label: 'D', content: '$1 + \\sqrt{3}$' },
      ],
      correctOptionId: 'c',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Đảm bảo máy đang ở chế độ Độ (D)',
          keys: [k('SHIFT', 'shift'), k('MENU', 'menu'), k('2', 'number'), k('1', 'number')],
          screenPreview: 'LCD hiển thị chữ [D]',
          note: 'Góc cho ở đơn vị độ (°) nên bắt buộc chọn Angle Unit là 1:Degree.',
        },
        {
          stepNumber: 2,
          title: 'Nhập biểu thức lượng giác (nhớ đóng ngoặc mỗi góc)',
          keys: [k('sin', 'function'), k('30', 'number'), k(')', 'operator'), k('+', 'operator'), k('cos', 'function'), k('60', 'number'), k(')', 'operator'), k('+', 'operator'), k('tan', 'function'), k('45', 'number'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: 'sin(30)+cos(60)+tan(45) = 2',
          note: 'Luôn đóng ngoặc ) ngay sau mỗi góc để tránh máy hiểu nhầm sin(30 + cos(60)...).',
        },
      ],
      mathExplanation:
        'Ta có $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, $\\tan 45^\\circ = 1$.\nSuy ra $T = \\frac{1}{2} + \\frac{1}{2} + 1 = 2$. Chọn **C**.',
    },
    {
      id: 'l11-q6',
      type: 'true-false',
      difficulty: 'easy',
      prompt: 'Xét các khẳng định sau về thao tác phím nền tảng trên máy tính Casio fx-580VN X. Chọn **Đúng** hoặc **Sai** cho từng phát biểu:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Để nhập ký hiệu màu vàng in phía trên phím (như $\\pi$, $\\sqrt[3]{\\square}$), ta nhấn phím `SHIFT` trước khi nhấn phím đó.',
          isTrue: true,
          explanation: 'Đúng. Phím `SHIFT` màu vàng kích hoạt toàn bộ chức năng phụ in màu vàng phía trên phím.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Để nhập tên biến màu đỏ (như $A, B, C, X, Y$) vào biểu thức, ta nhấn phím `SHIFT` rồi nhấn phím tương ứng.',
          isTrue: false,
          explanation: 'Sai. Tên biến in màu đỏ phải được kích hoạt bằng phím `ALPHA` (màu đỏ), không phải `SHIFT`.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Khi màn hình đang hiển thị chữ `D` (`Deg`), bấm $\\sin\\left(\\frac{\\pi}{6}\\right)$ sẽ cho kết quả đúng bằng $\\frac{1}{2}$.',
          isTrue: false,
          explanation: 'Sai. Ở chế độ `Deg`, máy hiểu $\\frac{\\pi}{6} \\approx 0.5236^\\circ$ nên cho $\\approx 0.00914$. Phải đổi sang `Rad` (`SHIFT MENU 2 2`) mới ra $\\frac{1}{2}$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Phím `S<=>D` dùng để chuyển đổi qua lại giữa dạng phân số/căn thức chính xác và dạng số thập phân xấp xỉ.',
          isTrue: true,
          explanation: 'Đúng. `S<=>D` (Standard ↔ Decimal) là phím cực kỳ hữu ích để đối chiếu đáp án trắc nghiệm và điền số.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm chứng ý (c) trên máy tính',
          keys: [k('SHIFT', 'shift'), k('MENU', 'menu'), k('2', 'number'), k('1', 'number'), k('sin', 'function'), k('SHIFT', 'shift'), k('π', 'function'), k('÷', 'operator'), k('6', 'number'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: '[D] sin(π/6) = 9.138×10⁻³',
          note: 'Nhìn thấy ngay kết quả sai lệch hoàn toàn nếu quên chuyển sang Radian [R].',
        },
      ],
      mathExplanation:
        'Ghi nhớ quy tắc màu sắc trên Casio fx-580VN X: **SHIFT = vàng**, **ALPHA = đỏ**, **S<=>D = đổi phân số ↔ thập phân**, và **góc có $\\pi$ bắt buộc để chế độ Radian (`R`)**.',
    },
    {
      id: 'l11-q7',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Chuyển máy sang chế độ Radian (`Rad`) và tính giá trị chính xác của biểu thức: $$K = 2\\sin\\left(\\frac{\\pi}{3}\\right) + 4\\cos\\left(\\frac{\\pi}{6}\\right) - \\sqrt{3}\\tan\\left(\\frac{\\pi}{3}\\right)$$',
      hint: 'Bấm SHIFT MENU 2 2 để chuyển sang Radian [R], sau đó nhập biểu thức (lấy π bằng SHIFT + ×10ˣ).',
      options: [
        { id: 'a', label: 'A', content: '$3\\sqrt{3} - 3$' },
        { id: 'b', label: 'B', content: '$3\\sqrt{3} + 3$' },
        { id: 'c', label: 'C', content: '$\\sqrt{3} - 3$' },
        { id: 'd', label: 'D', content: '$2\\sqrt{3} - 1$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Chuyển sang đơn vị góc Radian (R)',
          keys: [k('SHIFT', 'shift'), k('MENU', 'menu'), k('2', 'number'), k('2', 'number')],
          screenPreview: 'LCD hiển thị chữ [R]',
          note: 'Mọi góc chứa π bắt buộc dùng chế độ Radian.',
        },
        {
          stepNumber: 2,
          title: 'Nhập biểu thức và nhấn =',
          keys: [k('2', 'number'), k('sin', 'function'), k('a/b', 'function'), k('SHIFT', 'shift'), k('π', 'function'), k('▼', 'nav'), k('3', 'number'), k('▶', 'nav'), k(')', 'operator'), k('+', 'operator'), k('4', 'number'), k('cos', 'function'), k('a/b', 'function'), k('SHIFT', 'shift'), k('π', 'function'), k('▼', 'nav'), k('6', 'number'), k('▶', 'nav'), k(')', 'operator'), k('-', 'operator'), k('√', 'function'), k('3', 'number'), k('▶', 'nav'), k('tan', 'function'), k('a/b', 'function'), k('SHIFT', 'shift'), k('π', 'function'), k('▼', 'nav'), k('3', 'number'), k('▶', 'nav'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: '-3+3√3',
          note: 'Nhấn ▶ sau số 3 trong √3 để phím tan nằm bên ngoài dấu căn.',
        },
      ],
      mathExplanation:
        'Ta có $\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$, $\\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}$, $\\tan\\frac{\\pi}{3} = \\sqrt{3}$.\nDo đó $K = 2\\cdot\\frac{\\sqrt{3}}{2} + 4\\cdot\\frac{\\sqrt{3}}{2} - \\sqrt{3}\\cdot\\sqrt{3} = \\sqrt{3} + 2\\sqrt{3} - 3 = 3\\sqrt{3} - 3$. Chọn **A**.',
    },
    {
      id: 'l11-q8',
      type: 'short-answer',
      difficulty: 'medium',
      prompt: 'Cho $a = \\sqrt{7 + 4\\sqrt{3}}$ và $b = \\sqrt{7 - 4\\sqrt{3}}$. Sử dụng tính năng lưu biến `STO A`, `STO B` để tính giá trị chính xác của biểu thức $S = a^3 + b^3$.',
      hint: 'Lưu a vào biến A, b vào biến B rồi bấm A³ + B³ =.',
      acceptedAnswers: ['52'],
      placeholder: 'Nhập số nguyên (vd: 52)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu a vào ô nhớ A',
          keys: [k('√', 'function'), k('7', 'number'), k('+', 'operator'), k('4', 'number'), k('√', 'function'), k('3', 'number'), k('STO', 'action'), k('A', 'alpha')],
          screenPreview: '√(7+4√3) → A  (3.73205...)',
          note: 'Lưu toàn bộ độ chính xác 15 chữ số của a vào A để tránh sai số khi lập phương.',
        },
        {
          stepNumber: 2,
          title: 'Lưu b vào ô nhớ B',
          keys: [k('√', 'function'), k('7', 'number'), k('-', 'operator'), k('4', 'number'), k('√', 'function'), k('3', 'number'), k('STO', 'action'), k('B', 'alpha')],
          screenPreview: '√(7-4√3) → B  (0.26794...)',
          note: 'Bấm STO rồi bấm thẳng phím có chữ B đỏ (không cần ALPHA).',
        },
        {
          stepNumber: 3,
          title: 'Tính A³ + B³',
          keys: [k('ALPHA', 'alpha'), k('A', 'alpha'), k('x³', 'function'), k('+', 'operator'), k('ALPHA', 'alpha'), k('B', 'alpha'), k('x³', 'function'), k('=', 'equals')],
          screenPreview: 'A³+B³ = 52',
          note: 'Kết quả ra số nguyên đẹp 52 ngay lập tức.',
        },
      ],
      mathExplanation:
        'Cách giải tay để kiểm chứng: $7 \\pm 4\\sqrt{3} = (2 \\pm \\sqrt{3})^2$, nên $a = 2 + \\sqrt{3}$ và $b = 2 - \\sqrt{3}$.\nSuy ra $a + b = 4$ và $ab = 4 - 3 = 1$.\nDo đó $S = a^3 + b^3 = (a+b)^3 - 3ab(a+b) = 4^3 - 3\\cdot 1\\cdot 4 = 64 - 12 = 52$.',
    },
    {
      id: 'l11-q9',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Đặt $A = \\dfrac{1 + \\sqrt{5}}{2}$ và $B = \\dfrac{1 - \\sqrt{5}}{2}$. Sử dụng `STO A`, `STO B` tính giá trị của biểu thức $E = A^4 + B^4$.',
      hint: 'Lưu A, B vào bộ nhớ rồi nhập A^4 + B^4 bằng phím x^■.',
      options: [
        { id: 'a', label: 'A', content: '$5$' },
        { id: 'b', label: 'B', content: '$7$' },
        { id: 'c', label: 'C', content: '$9$' },
        { id: 'd', label: 'D', content: '$11$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu A và B vào bộ nhớ',
          keys: [k('a/b', 'function'), k('1', 'number'), k('+', 'operator'), k('√', 'function'), k('5', 'number'), k('▼', 'nav'), k('2', 'number'), k('STO', 'action'), k('A', 'alpha')],
          screenPreview: '(1+√5)/2 → A',
          note: 'Tương tự nhập (1-√5)/2 rồi bấm STO B.',
        },
        {
          stepNumber: 2,
          title: 'Tính A⁴ + B⁴',
          keys: [k('ALPHA', 'alpha'), k('A', 'alpha'), k('x^■', 'function'), k('4', 'number'), k('▶', 'nav'), k('+', 'operator'), k('ALPHA', 'alpha'), k('B', 'alpha'), k('x^■', 'function'), k('4', 'number'), k('=', 'equals')],
          screenPreview: 'A⁴+B⁴ = 7',
          note: 'Nhớ bấm ▶ sau số mũ 4 để hạ con trỏ xuống trước khi bấm dấu +.',
        },
      ],
      mathExplanation:
        'Ta có $A + B = 1$ và $AB = \\frac{1 - 5}{4} = -1$.\nSuy ra $A^2 + B^2 = (A+B)^2 - 2AB = 1 - 2(-1) = 3$.\nTiếp tục bình phương: $A^4 + B^4 = (A^2 + B^2)^2 - 2(AB)^2 = 3^2 - 2(-1)^2 = 9 - 2 = 7$. Chọn **B**.',
    },
    {
      id: 'l11-q10',
      type: 'true-false',
      difficulty: 'medium',
      prompt: 'Cho hàm số $f(x) = \\dfrac{x^2 + 1}{x - 2}$ và số thực $A = \\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6}$. Xét tính đúng sai của các mệnh đề sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Giá trị của $A$ bằng $1$.',
          isTrue: true,
          explanation: 'Đúng. $A = \\frac{3 + 2 + 1}{6} = \\frac{6}{6} = 1$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Khi lưu $A$ vào ô nhớ `A` (`STO A`) và tính $f(A)$ bằng `CALC`, máy trả về kết quả $-2$.',
          isTrue: true,
          explanation: 'Đúng. $f(1) = \\frac{1^2 + 1}{1 - 2} = \\frac{2}{-1} = -2$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Với $x = 2$, bấm `CALC` cho $f(x)$ máy báo lỗi `Math ERROR` vì mẫu số bằng $0$.',
          isTrue: true,
          explanation: 'Đúng. Tại $x = 2$, mẫu số $x - 2 = 0$ nên biểu thức không xác định và máy báo `Math ERROR`.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Giá trị của $\\cos\\left(\\frac{\\pi}{3}\\right)$ (chế độ `Rad`) lớn hơn giá trị của $\\sin 45^\\circ$ (chế độ `Deg`).',
          isTrue: false,
          explanation: 'Sai. $\\cos\\left(\\frac{\\pi}{3}\\right) = 0.5$, còn $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2} \\approx 0.7071 > 0.5$.',
        },
      ],
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính A và kiểm tra f(A), f(2) bằng CALC',
          keys: [k('a/b', 'function'), k('X', 'alpha'), k('x²', 'function'), k('+', 'operator'), k('1', 'number'), k('▼', 'nav'), k('X', 'alpha'), k('-', 'operator'), k('2', 'number'), k('CALC', 'action'), k('1', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'X=1 → -2 | X=2 → Math ERROR',
          note: 'CALC cho phép kiểm tra nhanh cả giá trị hợp lệ lẫn điểm làm mẫu bằng 0.',
        },
      ],
      mathExplanation:
        'Ta có $A = 1 \\implies f(1) = \\frac{2}{-1} = -2$. Tại $x = 2$ hàm không xác định (`Math ERROR`). Cuối cùng, $\\cos\\frac{\\pi}{3} = 0.5 < \\frac{\\sqrt{2}}{2} = \\sin 45^\\circ$ nên ý **d** sai.',
    },
  ],
};

// =============================================================================
// BÀI 1.2: PHƯƠNG TRÌNH, HỆ PHƯƠNG TRÌNH & BẤT PHƯƠNG TRÌNH
// =============================================================================
export const LESSON_1_2_EQUATIONS_INEQ: Lesson = {
  id: 'lesson-1-2',
  code: 'Bài 1.2',
  trackId: 'track-1-basics',
  order: 2,
  title: 'Phương trình, Hệ phương trình & Bất phương trình',
  subtitle: 'Giải nhanh bằng MENU 9, SOLVE (SHIFT+CALC) và quét dấu TABLE (MENU 8)',
  mode: 'casio',
  difficulty: 'easy',
  prerequisiteLabel: 'Nền tảng cần có: Bài 1.1',
  xpReward: 120,
  estimatedMinutes: 15,
  tags: ['MENU 9', 'SOLVE', 'TABLE', 'Hệ phương trình', 'Bất phương trình'],
  studyGuide: {
    overview:
      'Giải phương trình, hệ phương trình và đếm nghiệm nguyên của bất phương trình xuất hiện xuyên suốt mọi chuyên đề TSA. Thay vì biến đổi dài dòng dễ nhầm dấu, bạn sẽ làm chủ bộ ba vũ khí cực mạnh trên Casio fx-580VN X: `MENU 9` (giải đa thức bậc 2–4 & hệ 2–4 ẩn), `SHIFT SOLVE` (dò nghiệm phương trình chứa căn/phân thức) và `MENU 8 TABLE` (quét dấu và đếm nghiệm nguyên bất phương trình trong 10 giây).',
    coreFormulas: [
      {
        title: 'Định lý Vi-ét cho phương trình bậc hai',
        latex: 'ax^2 + bx + c = 0 \\;(a \\ne 0) \\implies \\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} \\\\ x_1 x_2 = \\dfrac{c}{a} \\end{cases}',
        note: 'Có thể kiểm chứng tổng, tích nghiệm hoặc tổng bình phương $x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2$ ngay sau khi giải bằng `MENU 9`.',
      },
      {
        title: 'Điều kiện tương đương phương trình chứa căn',
        latex: '\\sqrt{A(x)} = B(x) \\iff \\begin{cases} B(x) \\ge 0 \\\\ A(x) = [B(x)]^2 \\end{cases}',
        note: 'Cực kỳ quan trọng: khi bình phương hai vế mà quên điều kiện $B(x) \\ge 0$ sẽ sinh **nghiệm ngoại lai**. Dùng `SOLVE` hoặc `CALC` thử lại trực tiếp sẽ loại ngay nghiệm ngoại lai.',
      },
      {
        title: 'Nguyên tắc loại nghiệm ngoại lai phương trình phân thức',
        latex: '\\frac{P(x)}{Q(x)} = 0 \\iff \\begin{cases} Q(x) \\ne 0 \\\\ P(x) = 0 \\end{cases}',
        note: 'Nghiệm làm mẫu $Q(x) = 0$ luôn bị loại (Casio báo `Math ERROR` khi `CALC`).',
      },
      {
        title: 'Đếm số nguyên trong đoạn [a; b]',
        latex: 'N = b - a + 1 \\quad (a, b \\in \\mathbb{Z},\\; a \\le b)',
        note: 'Khi quét `TABLE` với `Step = 1` cho bất phương trình, chỉ cần đếm số dòng nguyên $x$ thỏa mãn điều kiện dấu của $f(x)$.',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Phương trình bậc 2, bậc 3, bậc 4 hoặc hệ phương trình tuyến tính 2, 3, 4 ẩn -> dùng thẳng `MENU 9` (nhanh và chính xác tuyệt đối, hiện cả cực trị của Parabol).',
        'Phương trình chứa căn thức, phân thức một ẩn -> nhập nguyên phương trình với dấu `=` màu đỏ (`ALPHA CALC`) rồi bấm `SHIFT SOLVE`.',
        'Đếm số nghiệm nguyên của bất phương trình trên đoạn $[a; b]$ -> vào `MENU 8` (`TABLE`), nhập vế trái trừ vế phải, đặt `Step = 1` rồi đếm các dòng thỏa dấu.',
      ],
      whenManual: [
        'Phương trình chứa tham số $m$ cần tìm điều kiện có 2 nghiệm phân biệt -> dùng $\\Delta > 0$ và Vi-ét.',
        'Bất phương trình phân thức đơn giản $\\frac{x - a}{x - b} \\le 0$ -> lập trục xét dấu nhanh chỉ mất 5 giây.',
      ],
      tsaTraps: [
        'Quên điều kiện $B(x) \\ge 0$ ở phương trình $\\sqrt{A} = B$ khiến nhận nhầm nghiệm ngoại lai.',
        'Chỉ bấm `SHIFT SOLVE` một lần và dừng lại -> dễ bỏ sót nghiệm thứ 2! Luôn dò thêm ở vùng khác (nhập giá trị khởi tạo âm/dương) hoặc chia cho $(x - x_1)$ để tìm tiếp.',
        'Lấy cả đầu mút làm mẫu số bằng $0$ vào tập nghiệm của bất phương trình phân thức (ví dụ viết $[-2; 1]$ thay vì $(-2; 1]$).',
      ],
    },
    casioWorkflow: [
      {
        step: 1,
        title: 'Giải hệ phương trình 2–4 ẩn bằng MENU 9 → 1',
        keys: [k('MENU', 'menu'), k('9', 'number'), k('1', 'number'), k('2', 'number')],
        why: 'Chế độ `1: Simul Equation` giải tức thì hệ phương trình tuyến tính $a_1x + b_1y = c_1$ (nhớ chuyển hằng số tự do sang vế phải!).',
        lcdPreview: '1:Simul Eq  2:Polynomial',
      },
      {
        step: 2,
        title: 'Giải phương trình bậc 2–4 bằng MENU 9 → 2',
        keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number')],
        why: 'Chế độ `2: Polynomial` chọn bậc `2`, `3`, hoặc `4`, nhập hệ số từ bậc cao đến thấp để lấy toàn bộ nghiệm thực lẫn nghiệm phức.',
        lcdPreview: 'ax²+bx+c=0  → x1=3, x2=-1/2',
      },
      {
        step: 3,
        title: 'Dò nghiệm phương trình căn/phân thức bằng SHIFT SOLVE',
        keys: [k('ALPHA', 'alpha'), k('=', 'equals'), k('SHIFT', 'shift'), k('CALC', 'action'), k('0', 'number'), k('=', 'equals')],
        why: 'Dùng `ALPHA + CALC` để gõ dấu `=` đỏ của phương trình, sau đó bấm `SHIFT + CALC` (`SOLVE`), nhập giá trị khởi tạo gần nghiệm (ví dụ `0` hoặc `5`) và nhấn `=`.',
        lcdPreview: '√(2X+3)=X → X=3  L-R=0',
      },
      {
        step: 4,
        title: 'Quét dấu & đếm nghiệm nguyên bất phương trình bằng TABLE',
        keys: [k('MENU', 'menu'), k('8', 'number'), k('Start', 'text'), k('End', 'text'), k('1', 'number'), k('=', 'equals')],
        why: 'Chuyển bất phương trình về dạng $f(x) \\le 0$ (hoặc $< 0$), nhập vào `TABLE` với `Step = 1`. Các dòng $f(x)$ âm/bằng 0 chính là nghiệm nguyên; dòng `ERROR` là điểm không xác định.',
        lcdPreview: 'x=-1→0 | x=0→-6 | ... | x=6→0',
      },
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Giải hệ phương trình 2 ẩn bằng MENU 9',
        problem: 'Giải hệ phương trình $\\begin{cases} 2x + 3y = 11 \\\\ 4x - y = 1 \\end{cases}$ và tính $x + y$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Bấm `MENU 9 1 2` để chọn hệ phương trình 2 ẩn.',
            keys: [k('MENU', 'menu'), k('9', 'number'), k('1', 'number'), k('2', 'number')],
            lcdOutput: '0x+0y=0',
          },
          {
            label: 'Bước 2',
            detail: 'Nhập lần lượt các hệ số: `2 = 3 = 11 = 4 = -1 = 1 =`, sau đó nhấn `=` để đọc nghiệm.',
            keys: [k('2', 'number'), k('=', 'equals'), k('3', 'number'), k('=', 'equals'), k('11', 'number'), k('=', 'equals'), k('4', 'number'), k('=', 'equals'), k('-1', 'number'), k('=', 'equals'), k('1', 'number'), k('=', 'equals'), k('=', 'equals')],
            lcdOutput: 'x = 1  |  y = 3',
          },
        ],
        finalAnswer: 'Hệ có nghiệm $(x; y) = (1; 3) \\implies x + y = 4$.',
      },
      {
        title: 'Ví dụ 2: Tìm nghiệm nguyên bất phương trình bằng TABLE',
        problem: 'Đếm số nghiệm nguyên của bất phương trình $x^2 - 4x - 5 < 0$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Vào `MENU 8` (`TABLE`), nhập $f(x) = x^2 - 4x - 5$, bỏ qua $g(x)$.',
            keys: [k('MENU', 'menu'), k('8', 'number')],
            lcdOutput: 'f(x)=X²-4X-5',
          },
          {
            label: 'Bước 2',
            detail: 'Đặt `Start = -3`, `End = 7`, `Step = 1` rồi nhấn `=`.',
            lcdOutput: 'x=-1→0 | x=0→-5 | x=1→-8 | x=2→-9 | x=3→-8 | x=4→-5 | x=5→0',
          },
          {
            label: 'Bước 3',
            detail: 'Vì bất phương trình yêu cầu $< 0$ (nghiêm ngặt), loại $x=-1$ và $x=5$, nhận $x \\in \\{0, 1, 2, 3, 4\\}$.',
          },
        ],
        finalAnswer: 'Có $5$ nghiệm nguyên thỏa mãn.',
      },
    ],
  },
  questions: [
    {
      id: 'l12-q1',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Gọi $x_1, x_2$ là hai nghiệm của phương trình $2x^2 - 5x - 3 = 0$. Giá trị của biểu thức $x_1^2 + x_2^2$ bằng:',
      hint: 'Dùng MENU 9 → 2 → 2 để tìm nhanh hai nghiệm rồi bình phương cộng lại, hoặc áp dụng Vi-ét.',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{37}{4}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{25}{4}$' },
        { id: 'c', label: 'C', content: '$\\dfrac{13}{4}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{49}{4}$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải phương trình bậc 2 bằng MENU 9',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number'), k('2', 'number'), k('=', 'equals'), k('-5', 'number'), k('=', 'equals'), k('-3', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'x1 = 3  |  x2 = -1/2',
          note: 'Nhập đúng dấu hệ số a = 2, b = -5, c = -3.',
        },
        {
          stepNumber: 2,
          title: 'Tính tổng bình phương nghiệm',
          keys: [k('MENU', 'menu'), k('1', 'number'), k('3', 'number'), k('x²', 'function'), k('+', 'operator'), k('(', 'operator'), k('-1/2', 'number'), k(')', 'operator'), k('x²', 'function'), k('=', 'equals')],
          screenPreview: '37/4',
          note: 'Quay về COMP (MENU 1) để tính 3² + (-1/2)² = 37/4.',
        },
      ],
      mathExplanation:
        'Phương trình $2x^2 - 5x - 3 = 0$ có hai nghiệm $x_1 = 3$ và $x_2 = -\\frac{1}{2}$.\nDo đó $x_1^2 + x_2^2 = 3^2 + \\left(-\\frac{1}{2}\\right)^2 = 9 + \\frac{1}{4} = \\frac{37}{4}$. Chọn **A**.',
    },
    {
      id: 'l12-q2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Nghiệm lớn nhất của phương trình bậc ba $x^3 - 6x^2 + 11x - 6 = 0$ là:',
      hint: 'Dùng MENU 9 → 2 → 3 để nhập hệ số phương trình bậc 3.',
      options: [
        { id: 'a', label: 'A', content: '$1$' },
        { id: 'b', label: 'B', content: '$2$' },
        { id: 'c', label: 'C', content: '$3$' },
        { id: 'd', label: 'D', content: '$6$' },
      ],
      correctOptionId: 'c',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Chọn giải phương trình bậc 3',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('3', 'number')],
          screenPreview: 'ax³+bx²+cx+d=0',
          note: 'Chế độ Polynomial bậc 3 giải ra đủ cả 3 nghiệm.',
        },
        {
          stepNumber: 2,
          title: 'Nhập hệ số 1, -6, 11, -6',
          keys: [k('1', 'number'), k('=', 'equals'), k('-6', 'number'), k('=', 'equals'), k('11', 'number'), k('=', 'equals'), k('-6', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'x1=3 | x2=2 | x3=1',
          note: 'Đọc ngay nghiệm lớn nhất là x = 3.',
        },
      ],
      mathExplanation:
        'Phân tích nhân tử: $x^3 - 6x^2 + 11x - 6 = (x - 1)(x - 2)(x - 3) = 0$.\nCác nghiệm là $x \\in \\{1; 2; 3\\}$, nghiệm lớn nhất là $3$. Chọn **C**.',
    },
    {
      id: 'l12-q3',
      type: 'short-answer',
      difficulty: 'easy',
      prompt: 'Cho $(x; y)$ là nghiệm của hệ phương trình $\\begin{cases} 3x + 2y = 12 \\\\ 5x - y = 7 \\end{cases}$. Tính giá trị của biểu thức $T = 2x + 3y$.',
      hint: 'Bấm MENU 9 → 1 → 2 nhập lần lượt 3, 2, 12, 5, -1, 7.',
      acceptedAnswers: ['13'],
      placeholder: 'Nhập số nguyên (vd: 13)',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải hệ 2 ẩn bằng MENU 9 → 1 → 2',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('1', 'number'), k('2', 'number'), k('3', 'number'), k('=', 'equals'), k('2', 'number'), k('=', 'equals'), k('12', 'number'), k('=', 'equals'), k('5', 'number'), k('=', 'equals'), k('-1', 'number'), k('=', 'equals'), k('7', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'x = 2  |  y = 3',
          note: 'Chú ý hệ số của y ở phương trình hai là -1.',
        },
        {
          stepNumber: 2,
          title: 'Tính T = 2x + 3y',
          keys: [k('MENU', 'menu'), k('1', 'number'), k('2', 'number'), k('×', 'operator'), k('2', 'number'), k('+', 'operator'), k('3', 'number'), k('×', 'operator'), k('3', 'number'), k('=', 'equals')],
          screenPreview: '13',
          note: 'Thay x = 2, y = 3 thu được T = 13.',
        },
      ],
      mathExplanation:
        'Từ phương trình thứ hai có $y = 5x - 7$. Thế vào phương trình thứ nhất: $3x + 2(5x - 7) = 12 \\iff 13x = 26 \\iff x = 2 \\implies y = 3$.\nVậy $T = 2(2) + 3(3) = 4 + 9 = 13$.',
    },
    {
      id: 'l12-q4',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Cho $(x; y; z)$ là nghiệm của hệ phương trình $\\begin{cases} x + y + z = 6 \\\\ 2x - y + z = 3 \\\\ x + 2y - z = 2 \\end{cases}$. Giá trị tích $xyz$ bằng:',
      hint: 'Dùng MENU 9 → 1 → 3 để giải trực tiếp hệ 3 ẩn trong 5 giây.',
      options: [
        { id: 'a', label: 'A', content: '$4$' },
        { id: 'b', label: 'B', content: '$6$' },
        { id: 'c', label: 'C', content: '$8$' },
        { id: 'd', label: 'D', content: '$12$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Mở chế độ hệ phương trình 3 ẩn',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('1', 'number'), k('3', 'number')],
          screenPreview: 'ax+by+cz=d (3 ẩn)',
          note: 'Đảm bảo các phương trình đã sắp đúng thứ tự cột x, y, z và hằng số ở vế phải.',
        },
        {
          stepNumber: 2,
          title: 'Nhập ma trận hệ số và đọc nghiệm',
          keys: [k('1,1,1,6', 'text'), k('2,-1,1,3', 'text'), k('1,2,-1,2', 'text'), k('=', 'equals')],
          screenPreview: 'x = 1 | y = 2 | z = 3',
          note: 'Nhấn = liên tiếp để đọc x = 1, y = 2, z = 3. Suy ra xyz = 6.',
        },
      ],
      mathExplanation:
        'Cộng phương trình (1) và (3): $2x + 3y = 8$. Cộng phương trình (2) và (3): $3x + y = 5 \\implies y = 5 - 3x$.\nThế vào được $2x + 3(5 - 3x) = 8 \\iff -7x = -7 \\iff x = 1 \\implies y = 2, z = 3$.\nVậy $xyz = 1 \\cdot 2 \\cdot 3 = 6$. Chọn **B**.',
    },
    {
      id: 'l12-q5',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Tập nghiệm thực của phương trình chứa căn $\\sqrt{2x + 3} = x$ là:',
      hint: 'Cẩn thận nghiệm ngoại lai! Hãy bấm SHIFT SOLVE hoặc kiểm tra điều kiện vế phải x ≥ 0.',
      options: [
        { id: 'a', label: 'A', content: '$\\{3\\}$' },
        { id: 'b', label: 'B', content: '$\\{-1\\}$' },
        { id: 'c', label: 'C', content: '$\\{-1; 3\\}$' },
        { id: 'd', label: 'D', content: '$\\varnothing$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'SOLVE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập phương trình bằng dấu = đỏ (ALPHA CALC)',
          keys: [k('√', 'function'), k('2', 'number'), k('X', 'alpha'), k('+', 'operator'), k('3', 'number'), k('▶', 'nav'), k('ALPHA', 'alpha'), k('=', 'equals'), k('X', 'alpha')],
          screenPreview: '√(2X+3)=X',
          note: 'Nhớ bấm ▶ thoát dấu căn trước khi nhập dấu = đỏ.',
        },
        {
          stepNumber: 2,
          title: 'Dò nghiệm bằng SHIFT SOLVE',
          keys: [k('SHIFT', 'shift'), k('CALC', 'action'), k('1', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'X = 3  |  L-R = 0',
          note: 'L-R = 0 khẳng định x = 3 là nghiệm đúng. Thử dò ở x = -1 máy vẫn hội tụ về x = 3 vì -1 là nghiệm ngoại lai.',
        },
      ],
      mathExplanation:
        'Điều kiện: $x \\ge 0$. Bình phương hai vế: $2x + 3 = x^2 \\iff x^2 - 2x - 3 = 0 \\iff x = 3$ (nhận) hoặc $x = -1$ (loại vì không thỏa $x \\ge 0$).\nTập nghiệm là $\\{3\\}$. Chọn **A**.',
    },
    {
      id: 'l12-q6',
      type: 'true-false',
      difficulty: 'medium',
      prompt: 'Xét hai phương trình $(1): \\dfrac{x^2 - 4}{x - 2} = 5$ và $(2): \\sqrt{x + 7} = x + 1$. Xét tính đúng sai của các phát biểu sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Điều kiện xác định của phương trình $(1)$ là $x \\ne 2$.',
          isTrue: true,
          explanation: 'Đúng. Mẫu số $x - 2 \\ne 0 \\iff x \\ne 2$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Phương trình $(1)$ có nghiệm duy nhất là $x = 3$.',
          isTrue: true,
          explanation: 'Đúng. Với $x \\ne 2$, rút gọn $\\frac{(x-2)(x+2)}{x-2} = 5 \\iff x + 2 = 5 \\iff x = 3$ (thỏa mãn $x \\ne 2$).',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Phương trình $(2)$ có hai nghiệm thực phân biệt là $x = 2$ và $x = -3$.',
          isTrue: false,
          explanation: 'Sai. Điều kiện vế phải $x + 1 \\ge 0 \\iff x \\ge -1$, do đó $x = -3$ bị loại (thay vào cho $\\sqrt{4} = -2$, vô lý). Phương trình $(2)$ chỉ có nghiệm duy nhất $x = 2$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Khi dùng `SHIFT SOLVE` giải phương trình $(2)$ với giá trị dò ban đầu $x = 0$, máy trả về nghiệm $x = 2$ với `L-R = 0`.',
          isTrue: true,
          explanation: 'Đúng. `SOLVE` kiểm tra trực tiếp phương trình gốc chứa căn nên tự động cho nghiệm thực đúng $x = 2$.',
        },
      ],
      casioModeHint: 'SOLVE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Dò nghiệm phương trình (2) bằng SHIFT SOLVE',
          keys: [k('√', 'function'), k('X', 'alpha'), k('+', 'operator'), k('7', 'number'), k('▶', 'nav'), k('ALPHA', 'alpha'), k('=', 'equals'), k('X', 'alpha'), k('+', 'operator'), k('1', 'number'), k('SHIFT', 'shift'), k('CALC', 'action'), k('0', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'X = 2  |  L-R = 0',
          note: 'SOLVE không bị bẫy nghiệm ngoại lai x = -3 như khi bình phương quên điều kiện.',
        },
      ],
      mathExplanation:
        'Phương trình $(1)$ có ĐKXĐ $x \\ne 2$, nghiệm duy nhất $x = 3$. Phương trình $(2)$: $x \\ge -1$ và $x + 7 = x^2 + 2x + 1 \\iff x^2 + x - 6 = 0 \\iff x = 2$ (nhận) hoặc $x = -3$ (loại).',
    },
    {
      id: 'l12-q7',
      type: 'short-answer',
      difficulty: 'medium',
      prompt: 'Có bao nhiêu giá trị nguyên của $x$ thỏa mãn bất phương trình $x^2 - 5x - 6 \\le 0$?',
      hint: 'Dùng TABLE (MENU 8) nhập f(x) = X² - 5X - 6 với Start = -3, End = 8, Step = 1 rồi đếm các dòng f(x) ≤ 0.',
      acceptedAnswers: ['8'],
      placeholder: 'Nhập số lượng nghiệm nguyên',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào TABLE nhập f(x) = X² - 5X - 6',
          keys: [k('MENU', 'menu'), k('8', 'number'), k('X', 'alpha'), k('x²', 'function'), k('-', 'operator'), k('5', 'number'), k('X', 'alpha'), k('-', 'operator'), k('6', 'number'), k('=', 'equals')],
          screenPreview: 'f(x)=X²-5X-6',
          note: 'Bỏ qua g(x) bằng cách nhấn = thêm lần nữa.',
        },
        {
          stepNumber: 2,
          title: 'Quét với Step = 1 và đếm dòng f(x) ≤ 0',
          keys: [k('-3', 'number'), k('=', 'equals'), k('8', 'number'), k('=', 'equals'), k('1', 'number'), k('=', 'equals')],
          screenPreview: 'x=-1→0 | x=0→-6 | ... | x=6→0',
          note: 'Các giá trị x nguyên làm f(x) ≤ 0 chạy liên tục từ -1 đến 6: gồm 8 số.',
        },
      ],
      mathExplanation:
        'Ta có $x^2 - 5x - 6 \\le 0 \\iff (x + 1)(x - 6) \\le 0 \\iff -1 \\le x \\le 6$.\nSố giá trị nguyên của $x$ là $6 - (-1) + 1 = 8$ (gồm $-1, 0, 1, 2, 3, 4, 5, 6$).',
    },
    {
      id: 'l12-q8',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Tập nghiệm của bất phương trình phân thức $\\dfrac{x - 1}{x + 2} \\le 0$ là:',
      hint: 'Chú ý nghiệm mẫu x = -2 KHÔNG được lấy dấu ngoặc vuông! Có thể quét TABLE kiểm tra dấu.',
      options: [
        { id: 'a', label: 'A', content: '$[-2; 1]$' },
        { id: 'b', label: 'B', content: '$(-2; 1]$' },
        { id: 'c', label: 'C', content: '$(-2; 1)$' },
        { id: 'd', label: 'D', content: '$(-\\infty; -2) \\cup [1; +\\infty)$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Quét dấu bằng TABLE (MENU 8)',
          keys: [k('MENU', 'menu'), k('8', 'number'), k('a/b', 'function'), k('X', 'alpha'), k('-', 'operator'), k('1', 'number'), k('▼', 'nav'), k('X', 'alpha'), k('+', 'operator'), k('2', 'number'), k('=', 'equals')],
          screenPreview: 'f(x)=(X-1)/(X+2)',
          note: 'Đặt Start = -3, End = 3, Step = 1.',
        },
        {
          stepNumber: 2,
          title: 'Đọc bảng giá trị để loại điểm ERROR',
          keys: [k('▼', 'nav')],
          screenPreview: 'x=-2→ERROR | x=-1→-2 | x=0→-0.5 | x=1→0',
          note: 'Tại x = -2 máy báo ERROR nên ngoặc tròn (-2; còn tại x = 1 cho f(1) = 0 thỏa ≤ 0 nên ngoặc vuông 1].',
        },
      ],
      mathExplanation:
        'Nghiệm tử là $x = 1$, nghiệm mẫu là $x = -2$ (điều kiện $x \\ne -2$). Xét dấu thương $\\frac{x-1}{x+2}$ ta thấy biểu thức âm trên $(-2; 1)$ và bằng $0$ tại $x = 1$.\nVậy tập nghiệm là $(-2; 1]$. Chọn **B**.',
    },
    {
      id: 'l12-q9',
      type: 'short-answer',
      difficulty: 'hard',
      prompt: 'Có bao nhiêu số nguyên $x \\in [-5; 5]$ thỏa mãn bất phương trình $\\dfrac{x^2 - 9}{x - 1} < 0$?',
      hint: 'Dùng MENU 8 (TABLE) nhập f(x) = (X² - 9)/(X - 1), đặt Start = -5, End = 5, Step = 1 rồi đếm các dòng f(x) < 0 (lưu ý dấu < nghiêm ngặt!).',
      acceptedAnswers: ['3'],
      placeholder: 'Nhập số lượng số nguyên',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập phân thức vào chế độ TABLE',
          keys: [k('MENU', 'menu'), k('8', 'number'), k('a/b', 'function'), k('X', 'alpha'), k('x²', 'function'), k('-', 'operator'), k('9', 'number'), k('▼', 'nav'), k('X', 'alpha'), k('-', 'operator'), k('1', 'number'), k('=', 'equals')],
          screenPreview: 'f(x)=(X²-9)/(X-1)',
          note: 'Quét trực tiếp trên đoạn đề bài yêu cầu [-5; 5] với Step = 1.',
        },
        {
          stepNumber: 2,
          title: 'Đọc các dòng có f(x) < 0',
          keys: [k('-5', 'number'), k('=', 'equals'), k('5', 'number'), k('=', 'equals'), k('1', 'number'), k('=', 'equals')],
          screenPreview: 'x=-5→-2.67 | x=-4→-1.4 | x=2→-5',
          note: 'Các giá trị x = -3, 3 cho f(x) = 0 (loại vì < 0); x = 1 cho ERROR (loại). Còn đúng 3 số: -5, -4, 2.',
        },
      ],
      mathExplanation:
        'Lập bảng xét dấu $f(x) = \\frac{(x - 3)(x + 3)}{x - 1}$:\n- $f(x) < 0 \\iff x \\in (-\\infty; -3) \\cup (1; 3)$.\nGiao với các số nguyên thuộc $[-5; 5]$, ta thu được $x \\in \\{-5; -4; 2\\}$.\nVậy có đúng $3$ số nguyên thỏa mãn.',
    },
    {
      id: 'l12-q10',
      type: 'true-false',
      difficulty: 'hard',
      prompt: 'Xét phương trình $\\sqrt{x + 2} + \\sqrt{7 - x} = 3$. Chọn **Đúng** hoặc **Sai** cho từng khẳng định sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Tập xác định của phương trình là đoạn $[-2; 7]$.',
          isTrue: true,
          explanation: 'Đúng. Điều kiện $\\begin{cases} x + 2 \\ge 0 \\\\ 7 - x \\ge 0 \\end{cases} \\iff -2 \\le x \\le 7$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Nếu chỉ bấm `SHIFT SOLVE` một lần duy nhất mà không kiểm tra thêm bằng `TABLE` hoặc dò đầu mút khác, ta rất dễ bỏ sót nghiệm thứ hai.',
          isTrue: true,
          explanation: 'Đúng. `SOLVE` chỉ trả về 1 nghiệm gần giá trị khởi tạo nhất, nên với phương trình có nhiều nghiệm cần kết hợp `TABLE` quét trên $[-2; 7]$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Phương trình có đúng $2$ nghiệm thực phân biệt là $x = -2$ và $x = 7$.',
          isTrue: true,
          explanation: 'Đúng. Bình phương hai vế: $(x + 2) + (7 - x) + 2\\sqrt{(x+2)(7-x)} = 9 \\iff 2\\sqrt{(x+2)(7-x)} = 0 \\iff x = -2$ hoặc $x = 7$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Tổng các nghiệm của phương trình bằng $9$.',
          isTrue: false,
          explanation: 'Sai. Tổng hai nghiệm là $(-2) + 7 = 5$, không phải $9$.',
        },
      ],
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Quét TABLE trên tập xác định [-2; 7]',
          keys: [k('MENU', 'menu'), k('8', 'number'), k('√', 'function'), k('X', 'alpha'), k('+', 'operator'), k('2', 'number'), k('▶', 'nav'), k('+', 'operator'), k('√', 'function'), k('7', 'number'), k('-', 'operator'), k('X', 'alpha'), k('▶', 'nav'), k('-', 'operator'), k('3', 'number'), k('=', 'equals')],
          screenPreview: 'x=-2→0 | x=0→1.06 | x=7→0',
          note: 'Đặt Start = -2, End = 7, Step = 1 thấy ngay f(x) = 0 tại đúng 2 đầu mút x = -2 và x = 7, còn ở giữa luôn dương.',
        },
      ],
      mathExplanation:
        'Điều kiện $-2 \\le x \\le 7$. Bình phương hai vế không âm:\n$$9 + 2\\sqrt{(x+2)(7-x)} = 9 \\iff (x+2)(7-x) = 0 \\iff \\left[\\begin{array}{l} x = -2 \\\\ x = 7 \\end{array}\\right.$$\nTổng hai nghiệm là $-2 + 7 = 5$.',
    },
  ],
};

// =============================================================================
// BÀI 2.1: HÀM SỐ SƠ CẤP, TÍNH CHẴN LẺ & ĐỒ THỊ PARABOL
// =============================================================================
export const LESSON_2_1_BASIC_FUNCTIONS: Lesson = {
  id: 'lesson-2-1',
  code: 'Bài 2.1',
  trackId: 'track-2-functions-trig',
  order: 1,
  title: 'Hàm số sơ cấp, Tính chẵn lẻ & Đồ thị Parabol',
  subtitle: 'Tập xác định, mẹo CALC kiểm tra chẵn/lẻ, đỉnh Parabol và tương giao bậc hai',
  mode: 'hybrid',
  difficulty: 'easy',
  prerequisiteLabel: 'Nền tảng cần có: Bài 1.3',
  xpReward: 120,
  estimatedMinutes: 15,
  tags: ['Tập xác định', 'Hàm chẵn lẻ', 'Parabol', 'CALC', 'Tương giao'],
  studyGuide: {
    overview:
      'Hàm số sơ cấp và Parabol bậc hai là cầu nối trực tiếp sang toàn bộ chương Giải tích 12. Trong bài học này, bạn sẽ kết hợp tư duy đại số sắc bén với Casio fx-580VN X: tìm nhanh tập xác định hàm căn/phân thức, dùng mẹo `CALC` thử cặp $(x; -x)$ nhận diện hàm chẵn/lẻ trong 5 giây, đọc tọa độ đỉnh Parabol bằng `MENU 9 2 2`, và xử lý gọn bài toán tương giao Parabol – đường thẳng chứa tham số $m$.',
    coreFormulas: [
      {
        title: 'Điều kiện xác định hàm phân thức & căn bậc chẵn',
        latex: '\\frac{1}{A(x)} \\implies A(x) \\ne 0 \\quad ; \\quad \\sqrt{B(x)} \\implies B(x) \\ge 0 \\quad ; \\quad \\frac{1}{\\sqrt{C(x)}} \\implies C(x) > 0',
        note: 'Đặc biệt chú ý biểu thức căn nằm **dưới mẫu**: bắt buộc lấy dấu lớn hơn hẳn ($> 0$), tuyệt đối không lấy dấu bằng.',
      },
      {
        title: 'Định nghĩa Hàm số chẵn & Hàm số lẻ',
        latex: '\\forall x \\in D,\\; -x \\in D : \\quad \\begin{cases} f(-x) = f(x) \\implies \\text{Hàm chẵn (đối xứng qua } Oy\\text{)} \\\\ f(-x) = -f(x) \\implies \\text{Hàm lẻ (đối xứng qua } O\\text{)} \\end{cases}',
        note: 'Điều kiện cần đầu tiên là tập xác định $D$ phải **đối xứng qua $0$**. Mẹo Casio: nhập $f(X)$, bấm `CALC` tại $X = 1.7$ và $X = -1.7$ để so sánh.',
      },
      {
        title: 'Tọa độ đỉnh & Trục đối xứng Parabol bậc hai',
        latex: 'y = ax^2 + bx + c \\;(a \\ne 0) \\implies I\\left(-\\frac{b}{2a};\\; -\\frac{\\Delta}{4a}\\right), \\quad \\text{Trục đối xứng } x = -\\frac{b}{2a}',
        note: 'Khi $a > 0$, bề lõm hướng lên ($\\min y = y_I$); khi $a < 0$, bề lõm hướng xuống ($\\max y = y_I$). Trên fx-580VN X, `MENU 9 2 2` tự động in luôn tọa độ đỉnh $(x_I; y_I)$ sau khi bấm `=` qua các nghiệm!',
      },
      {
        title: 'Tương giao Parabol (P) và đường thẳng (d)',
        latex: 'ax^2 + bx + c = kx + m \\iff ax^2 + (b-k)x + (c-m) = 0 \\quad \\begin{cases} \\Delta > 0 : \\text{cắt tại 2 điểm phân biệt} \\\\ \\Delta = 0 : \\text{tiếp xúc} \\\\ \\Delta < 0 : \\text{không cắt} \\end{cases}',
        note: 'Số giao điểm của hai đồ thị chính bằng số nghiệm thực của phương trình hoành độ giao điểm.',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Hỏi hàm số nào là hàm chẵn/hàm lẻ trong 4 đáp án -> nhập biểu thức và bấm `CALC` tại $x = 1.7$ và $x = -1.7$ (hoặc $x = 2$ và $x = -2$) cho kết quả tức thì.',
        'Cần tìm nhanh tọa độ đỉnh $(x_I; y_I)$ hoặc Min/Max của Parabol $y = ax^2 + bx + c$ cụ thể -> vào `MENU 9 2 2`, nhấn `=` qua 2 nghiệm, máy hiện ngay `Min/Max of y: x = ..., y = ...`.',
        'Kiểm tra tập xác định bằng cách `CALC` tại các điểm biên (nếu báo `Math ERROR` thì điểm đó bị loại).',
      ],
      whenManual: [
        'Bài toán chứa tham số $m$ tìm điều kiện để đường thẳng $d$ cắt hoặc tiếp xúc Parabol $(P)$ -> lập phương trình hoành độ giao điểm và giải $\\Delta\' > 0$ hoặc $\\Delta\' = 0$.',
        'Hàm đa thức thuần bậc chẵn ($x^4, x^2, c$) -> nhận ngay là hàm chẵn; thuần bậc lẻ ($x^3, x$) -> nhận ngay là hàm lẻ.',
      ],
      tsaTraps: [
        'Quên điều kiện tập xác định đối xứng khi xét tính chẵn lẻ (ví dụ $y = \\sqrt{x}$ không chẵn cũng không lẻ vì $D = [0; +\\infty)$ không đối xứng).',
        'Lấy nhầm dấu $\\ge 0$ thay vì $> 0$ khi căn thức nằm ở mẫu số ($\\frac{1}{\\sqrt{x - 3}}$ có TXĐ $(3; +\\infty)$, không có ngoặc vuông).',
        'Nhầm chiều biến thiên của Parabol khi hệ số $a < 0$: với $a < 0$, hàm đồng biến trên $(-\\infty; x_I)$ và nghịch biến trên $(x_I; +\\infty)$.',
      ],
    },
    casioWorkflow: [
      {
        step: 1,
        title: 'Mẹo CALC kiểm tra nhanh tính chẵn/lẻ của hàm số',
        keys: [k('CALC', 'action'), k('2', 'number'), k('=', 'equals'), k('CALC', 'action'), k('-2', 'number'), k('=', 'equals')],
        why: 'Nếu $f(-2) = f(2)$ -> nghi ngờ hàm chẵn; nếu $f(-2) = -f(2)$ -> nghi ngờ hàm lẻ; nếu hai số khác hẳn nhau về độ lớn -> chắc chắn không chẵn không lẻ (loại ngay).',
        lcdPreview: 'X=2 → 11  |  X=-2 → 11 (Chẵn)',
      },
      {
        step: 2,
        title: 'Kiểm tra điểm biên tập xác định bằng CALC',
        keys: [k('CALC', 'action'), k('3', 'number'), k('=', 'equals'), k('=', 'equals')],
        why: 'Thử các điểm biên như $x = 3$ hoặc $x = 3 - 0.01$: nếu máy hiện `Math ERROR` thì giá trị đó không thuộc tập xác định, giúp phân biệt cực nhanh ngoặc tròn `(` và ngoặc vuông `[`.',
        lcdPreview: 'X=3 → Math ERROR (Loại x=3)',
      },
      {
        step: 3,
        title: 'Đọc tọa độ đỉnh Parabol siêu tốc bằng MENU 9 → 2 → 2',
        keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number'), k('=', 'equals')],
        why: 'Casio fx-580VN X tích hợp sẵn tính năng tìm cực trị Parabol: sau khi hiện $x_1, x_2$, nhấn `=` tiếp hai lần máy sẽ hiển thị chính xác hoành độ đỉnh $x_I$ và tung độ đỉnh $y_I$.',
        lcdPreview: 'Min of y: x=2  |  y=-3',
      },
      {
        step: 4,
        title: 'Kiểm tra ngược đáp án tham số m bằng MENU 9',
        keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number')],
        why: 'Với bài trắc nghiệm tìm $m$, có thể chọn 1 giá trị $m$ thuộc đáp án, thay vào phương trình hoành độ giao điểm rồi bấm `MENU 9 2 2`: nếu có 2 nghiệm thực không chứa chữ `i` thì $m$ thỏa mãn.',
        lcdPreview: 'Không có chữ i → 2 giao điểm thực',
      },
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tìm tọa độ đỉnh Parabol bằng MENU 9 → 2 → 2',
        problem: 'Tìm tọa độ đỉnh $I$ và giá trị nhỏ nhất của Parabol $(P): y = x^2 - 4x + 7$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Bấm `MENU 9 2 2` để vào chế độ phương trình bậc 2.',
            keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number')],
            lcdOutput: 'ax²+bx+c=0',
          },
          {
            label: 'Bước 2',
            detail: 'Nhập các hệ số `1 = -4 = 7 =`, nhấn `=` qua 2 nghiệm phức $2 \\pm \\sqrt{3}i$, sau đó nhấn `=` thêm 2 lần nữa.',
            keys: [k('1', 'number'), k('=', 'equals'), k('-4', 'number'), k('=', 'equals'), k('7', 'number'), k('=', 'equals'), k('=', 'equals'), k('=', 'equals'), k('=', 'equals')],
            lcdOutput: 'Min of y=x²-4x+7:  x=2  |  y=3',
          },
        ],
        finalAnswer: 'Đỉnh $I(2; 3)$ và $\\min_{\\mathbb{R}} y = 3$.',
      },
      {
        title: 'Ví dụ 2: Dùng CALC kiểm tra tính chẵn/lẻ',
        problem: 'Xét tính chẵn lẻ của hàm số $f(x) = \\dfrac{x^3 - 2x}{x^2 + 1}$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Nhận xét mẫu số $x^2 + 1 > 0 \\;(\\forall x \\in \\mathbb{R})$ nên TXĐ $D = \\mathbb{R}$ đối xứng qua $0$.',
          },
          {
            label: 'Bước 2',
            detail: 'Nhập biểu thức vào màn hình COMP, bấm `CALC` với $x = 2$, sau đó bấm `CALC` với $x = -2$.',
            keys: [k('CALC', 'action'), k('2', 'number'), k('=', 'equals'), k('=', 'equals'), k('CALC', 'action'), k('-2', 'number'), k('=', 'equals'), k('=', 'equals')],
            lcdOutput: 'f(2) = 4/5  |  f(-2) = -4/5',
          },
          {
            label: 'Bước 3',
            detail: 'Thấy $f(-2) = -f(2)$, kiểm tra lý thuyết $f(-x) = \\frac{-x^3 + 2x}{x^2 + 1} = -f(x)$ -> Hàm số lẻ.',
          },
        ],
        finalAnswer: 'Hàm số $f(x)$ là **hàm số lẻ** trên $\\mathbb{R}$.',
      },
    ],
  },
  questions: [
    {
      id: 'l21-q1',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Tập xác định của hàm số $y = \\dfrac{2x + 1}{\\sqrt{x - 3}}$ là:',
      hint: 'Biểu thức trong căn nằm ở mẫu số nên điều kiện là x - 3 > 0 (không có dấu bằng!).',
      options: [
        { id: 'a', label: 'A', content: '$[3; +\\infty)$' },
        { id: 'b', label: 'B', content: '$(3; +\\infty)$' },
        { id: 'c', label: 'C', content: '$\\mathbb{R} \\setminus \\{3\\}$' },
        { id: 'd', label: 'D', content: '$(-\\infty; 3)$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập hàm số và thử điểm biên x = 3 bằng CALC',
          keys: [k('a/b', 'function'), k('2', 'number'), k('X', 'alpha'), k('+', 'operator'), k('1', 'number'), k('▼', 'nav'), k('√', 'function'), k('X', 'alpha'), k('-', 'operator'), k('3', 'number'), k('CALC', 'action'), k('3', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'X=3 → Math ERROR | X=4 → 9',
          note: 'Tại x = 3 báo lỗi nên loại đáp án A có ngoặc vuông [3; tại x = 4 có nghĩa và x = 2 báo lỗi nên chọn (3; +∞).',
        },
      ],
      mathExplanation:
        'Hàm số xác định khi và chỉ khi biểu thức trong căn ở mẫu dương: $x - 3 > 0 \\iff x > 3$.\nVậy tập xác định $D = (3; +\\infty)$. Chọn **B**.',
    },
    {
      id: 'l21-q2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Tập xác định của hàm số $y = \\sqrt{4 - x} + \\dfrac{1}{x - 1}$ là:',
      hint: 'Kết hợp hai điều kiện: biểu thức trong căn không âm (4 - x ≥ 0) và mẫu số khác 0 (x - 1 ≠ 0).',
      options: [
        { id: 'a', label: 'A', content: '$(-\\infty; 4]$' },
        { id: 'b', label: 'B', content: '$(-\\infty; 4) \\setminus \\{1\\}$' },
        { id: 'c', label: 'C', content: '$(-\\infty; 4] \\setminus \\{1\\}$' },
        { id: 'd', label: 'D', content: '$[4; +\\infty) \\setminus \\{1\\}$' },
      ],
      correctOptionId: 'c',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Thử nhanh các điểm biên x = 4, x = 1, x = 5 bằng CALC',
          keys: [k('CALC', 'action'), k('4', 'number'), k('=', 'equals'), k('CALC', 'action'), k('1', 'number'), k('=', 'equals')],
          screenPreview: 'X=4 → 1/3 | X=1 → ERROR | X=5 → ERROR',
          note: 'x = 4 xác định (lấy ngoặc vuông 4]), x = 1 báo lỗi (loại {1}), x = 5 báo lỗi (loại (4; +∞)).',
        },
      ],
      mathExplanation:
        'Điều kiện xác định: $\\begin{cases} 4 - x \\ge 0 \\\\ x - 1 \\ne 0 \\end{cases} \\iff \\begin{cases} x \\le 4 \\\\ x \\ne 1 \\end{cases}$.\nVậy $D = (-\\infty; 4] \\setminus \\{1\\}$. Chọn **C**.',
    },
    {
      id: 'l21-q3',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Hàm số nào sau đây là **hàm số chẵn** trên $\\mathbb{R}$?',
      hint: 'Hàm chẵn thỏa mãn f(-x) = f(x). Dùng CALC thử x = 2 và x = -2 nếu cần kiểm tra nhanh.',
      options: [
        { id: 'a', label: 'A', content: '$y = x^3 - 3x$' },
        { id: 'b', label: 'B', content: '$y = x^4 - 2x^2 + 3$' },
        { id: 'c', label: 'C', content: '$y = x^2 + x$' },
        { id: 'd', label: 'D', content: '$y = \\sin x + x$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra đáp án B bằng CALC tại x = 2 và x = -2',
          keys: [k('X', 'alpha'), k('x^■', 'function'), k('4', 'number'), k('▶', 'nav'), k('-', 'operator'), k('2', 'number'), k('X', 'alpha'), k('x²', 'function'), k('+', 'operator'), k('3', 'number'), k('CALC', 'action'), k('2', 'number'), k('=', 'equals')],
          screenPreview: 'f(2) = 11  |  f(-2) = 11',
          note: 'Hai giá trị bằng nhau tuyệt đối; biểu thức chỉ gồm các lũy thừa bậc chẵn và hằng số nên là hàm chẵn.',
        },
      ],
      mathExplanation:
        'Xét $f(x) = x^4 - 2x^2 + 3$ có TXĐ $D = \\mathbb{R}$ đối xứng qua $0$.\nTa có $f(-x) = (-x)^4 - 2(-x)^2 + 3 = x^4 - 2x^2 + 3 = f(x) \\;(\\forall x \\in \\mathbb{R})$.\nVậy $y = x^4 - 2x^2 + 3$ là hàm số chẵn. Chọn **B**.',
    },
    {
      id: 'l21-q4',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Hàm số nào sau đây là **hàm số lẻ** trên $\\mathbb{R}$?',
      hint: 'Hàm lẻ thỏa mãn f(-x) = -f(x). Bấm CALC thử x = 2 và x = -2 để thấy hai kết quả đối dấu nhau.',
      options: [
        { id: 'a', label: 'A', content: '$y = \\dfrac{x^3 + x}{x^2 + 1}$' },
        { id: 'b', label: 'B', content: '$y = |x| + 1$' },
        { id: 'c', label: 'C', content: '$y = x^2 - 4$' },
        { id: 'd', label: 'D', content: '$y = x^3 + 1$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra đáp án A bằng CALC tại x = 2 và x = -2',
          keys: [k('a/b', 'function'), k('X', 'alpha'), k('x³', 'function'), k('+', 'operator'), k('X', 'alpha'), k('▼', 'nav'), k('X', 'alpha'), k('x²', 'function'), k('+', 'operator'), k('1', 'number'), k('CALC', 'action'), k('2', 'number'), k('=', 'equals')],
          screenPreview: 'f(2) = 2  |  f(-2) = -2',
          note: 'f(-2) = -f(2) đúng tính chất hàm lẻ. Các đáp án B, C là hàm chẵn, còn D (x³ + 1) không chẵn không lẻ.',
        },
      ],
      mathExplanation:
        'Xét $f(x) = \\frac{x^3 + x}{x^2 + 1}$ xác định trên $\\mathbb{R}$ (vì $x^2 + 1 > 0$). Thực chất $f(x) = \\frac{x(x^2+1)}{x^2+1} = x$.\nTa có $f(-x) = -x = -f(x) \\;(\\forall x \\in \\mathbb{R})$ nên đây là hàm số lẻ. Chọn **A**.',
    },
    {
      id: 'l21-q5',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Tọa độ đỉnh $I$ của Parabol $(P): y = 2x^2 - 8x + 5$ là:',
      hint: 'Dùng công thức x_I = -b/(2a) hoặc bấm MENU 9 → 2 → 2 và nhấn = liên tiếp qua phần nghiệm.',
      options: [
        { id: 'a', label: 'A', content: '$I(2; -3)$' },
        { id: 'b', label: 'B', content: '$I(-2; 29)$' },
        { id: 'c', label: 'C', content: '$I(2; 3)$' },
        { id: 'd', label: 'D', content: '$I(4; 5)$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Đọc đỉnh Parabol bằng MENU 9 → 2 → 2',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number'), k('2', 'number'), k('=', 'equals'), k('-8', 'number'), k('=', 'equals'), k('5', 'number'), k('=', 'equals'), k('=', 'equals'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'Min of y: x = 2  |  y = -3',
          note: 'Nhấn = qua hai nghiệm x1, x2 máy sẽ tự động hiện tọa độ đỉnh (2; -3).',
        },
      ],
      mathExplanation:
        'Hoành độ đỉnh: $x_I = -\\frac{b}{2a} = -\\frac{-8}{2 \\cdot 2} = 2$.\nTung độ đỉnh: $y_I = 2(2)^2 - 8(2) + 5 = 8 - 16 + 5 = -3$.\nVậy đỉnh $I(2; -3)$. Chọn **A**.',
    },
    {
      id: 'l21-q6',
      type: 'short-answer',
      difficulty: 'easy',
      prompt: 'Giá trị nhỏ nhất của hàm số bậc hai $y = x^2 - 6x + 11$ trên $\\mathbb{R}$ bằng bao nhiêu?',
      hint: 'Vì hệ số a = 1 > 0 nên GTNN đạt tại tung độ đỉnh y_I. Bấm MENU 9 → 2 → 2 để đọc ngay.',
      acceptedAnswers: ['2'],
      placeholder: 'Nhập giá trị nhỏ nhất',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tìm Min of y bằng MENU 9 → 2 → 2',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number'), k('1', 'number'), k('=', 'equals'), k('-6', 'number'), k('=', 'equals'), k('11', 'number'), k('=', 'equals'), k('=', 'equals'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'Min of y: x = 3  |  y = 2',
          note: 'Máy hiển thị trực tiếp giá trị nhỏ nhất y = 2 đạt tại x = 3.',
        },
      ],
      mathExplanation:
        'Ta viết lại $y = x^2 - 6x + 11 = (x - 3)^2 + 2 \\ge 2$ với mọi $x \\in \\mathbb{R}$.\nDấu bằng xảy ra khi $x = 3$. Vậy giá trị nhỏ nhất bằng $2$.',
    },
    {
      id: 'l21-q7',
      type: 'true-false',
      difficulty: 'medium',
      prompt: 'Cho Parabol $(P): y = -x^2 + 4x - 3$. Xét tính đúng sai của các khẳng định sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Trục đối xứng của $(P)$ là đường thẳng $x = 2$.',
          isTrue: true,
          explanation: 'Đúng. $x_I = -\\frac{b}{2a} = -\\frac{4}{2(-1)} = 2$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Tọa độ đỉnh của $(P)$ là $I(2; 1)$.',
          isTrue: true,
          explanation: 'Đúng. $y_I = -(2)^2 + 4(2) - 3 = -4 + 8 - 3 = 1$, nên $I(2; 1)$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Hàm số đồng biến trên khoảng $(2; +\\infty)$.',
          isTrue: false,
          explanation: 'Sai. Vì $a = -1 < 0$ (bề lõm úp xuống), hàm số đồng biến trên $(-\\infty; 2)$ và **nghịch biến** trên $(2; +\\infty)$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Đồ thị $(P)$ cắt trục hoành $Ox$ tại hai điểm phân biệt có hoành độ $x = 1$ và $x = 3$.',
          isTrue: true,
          explanation: 'Đúng. Giải $-x^2 + 4x - 3 = 0 \\iff x = 1$ hoặc $x = 3$.',
        },
      ],
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra cả nghiệm lẫn đỉnh bằng MENU 9 → 2 → 2',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number'), k('-1', 'number'), k('=', 'equals'), k('4', 'number'), k('=', 'equals'), k('-3', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'x1=3, x2=1 | Max of y: x=2, y=1',
          note: 'Chỉ một lệnh MENU 9 kiểm chứng được cả 4 mệnh đề: nghiệm cắt Ox (1 và 3), đỉnh (2; 1) và là điểm cực đại (nên sau x=2 hàm đi xuống).',
        },
      ],
      mathExplanation:
        'Với $a = -1 < 0$, Parabol có đỉnh $I(2; 1)$ (giá trị cực đại), trục đối xứng $x = 2$, đồng biến trên $(-\\infty; 2)$, nghịch biến trên $(2; +\\infty)$ và cắt $Ox$ tại $x = 1, x = 3$.',
    },
    {
      id: 'l21-q8',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Tìm tất cả các giá trị của tham số $m$ để đường thẳng $d: y = 2x + m$ cắt Parabol $(P): y = x^2 - 2x + 3$ tại hai điểm phân biệt.',
      hint: 'Lập phương trình hoành độ giao điểm x² - 2x + 3 = 2x + m rồi đặt điều kiện Δ\' > 0.',
      options: [
        { id: 'a', label: 'A', content: '$m > -1$' },
        { id: 'b', label: 'B', content: '$m \\ge -1$' },
        { id: 'c', label: 'C', content: '$m > 1$' },
        { id: 'd', label: 'D', content: '$m < -1$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm chứng nhanh bằng MENU 9 với giá trị thử m = 0 và m = -1',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number'), k('1', 'number'), k('=', 'equals'), k('-4', 'number'), k('=', 'equals'), k('3', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'm=0 → x1=3, x2=1 (2 nghiệm thực)',
          note: 'Với m = 0 (thuộc A, B nhưng không thuộc C, D) có 2 nghiệm thực phân biệt; với m = -1 chỉ có nghiệm kép x = 2 nên loại B.',
        },
      ],
      mathExplanation:
        'Phương trình hoành độ giao điểm:\n$$x^2 - 2x + 3 = 2x + m \\iff x^2 - 4x + (3 - m) = 0.$$\nĐể $d$ cắt $(P)$ tại hai điểm phân biệt thì $\\Delta\' = (-2)^2 - 1\\cdot(3 - m) > 0 \\iff 4 - 3 + m > 0 \\iff m > -1$. Chọn **A**.',
    },
    {
      id: 'l21-q9',
      type: 'short-answer',
      difficulty: 'hard',
      prompt: 'Cho Parabol $(P): y = x^2 - 4x + 5$ và đường thẳng $d: y = 2x + m$. Tìm giá trị của tham số $m$ để đường thẳng $d$ **tiếp xúc** với Parabol $(P)$.',
      hint: 'Đường thẳng tiếp xúc với Parabol khi phương trình hoành độ giao điểm có nghiệm kép (Δ\' = 0).',
      acceptedAnswers: ['-4'],
      placeholder: 'Nhập giá trị m (vd: -4)',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra lại kết quả m = -4 bằng MENU 9 → 2 → 2',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('2', 'number'), k('2', 'number'), k('1', 'number'), k('=', 'equals'), k('-6', 'number'), k('=', 'equals'), k('9', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'x = 3 (nghiệm kép duy nhất)',
          note: 'Khi thay m = -4 vào x² - 6x + (5 - m) = 0, máy chỉ trả về 1 nghiệm duy nhất x = 3, xác nhận tiếp xúc.',
        },
      ],
      mathExplanation:
        'Phương trình hoành độ giao điểm:\n$$x^2 - 4x + 5 = 2x + m \\iff x^2 - 6x + (5 - m) = 0.$$\nĐiều kiện để $d$ tiếp xúc với $(P)$ là phương trình có nghiệm kép:\n$$\\Delta\' = (-3)^2 - (5 - m) = 0 \\iff 9 - 5 + m = 0 \\iff m = -4.$$',
    },
    {
      id: 'l21-q10',
      type: 'true-false',
      difficulty: 'hard',
      prompt: 'Cho hàm số $f(x) = \\sqrt{x + 3} - \\sqrt{3 - x}$ và họ Parabol $(P_m): y = x^2 - 2mx + m^2 - 1$. Xét tính đúng sai của các khẳng định sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Tập xác định của hàm số $f(x)$ là đoạn $[-3; 3]$ (tập đối xứng qua $0$).',
          isTrue: true,
          explanation: 'Đúng. Điều kiện $x + 3 \\ge 0$ và $3 - x \\ge 0 \\iff -3 \\le x \\le 3$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Hàm số $f(x)$ là hàm số lẻ trên $[-3; 3]$.',
          isTrue: true,
          explanation: 'Đúng. $f(-x) = \\sqrt{-x + 3} - \\sqrt{3 - (-x)} = \\sqrt{3 - x} - \\sqrt{x + 3} = -f(x)$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Tung độ đỉnh của Parabol $(P_m)$ luôn bằng $-1$ với mọi tham số thực $m$.',
          isTrue: true,
          explanation: 'Đúng. $y = (x - m)^2 - 1$ nên đỉnh luôn là $I(m; -1)$, tung độ không phụ thuộc $m$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Tồn tại giá trị của $m$ sao cho Parabol $(P_m)$ không cắt trục hoành $Ox$.',
          isTrue: false,
          explanation: 'Sai. Phương trình $(x - m)^2 - 1 = 0 \\iff x = m \\pm 1$ luôn có 2 nghiệm phân biệt với mọi $m$, nên $(P_m)$ luôn cắt $Ox$ tại 2 điểm phân biệt.',
        },
      ],
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm chứng tính lẻ của f(x) bằng CALC tại x = 1 và x = -1',
          keys: [k('√', 'function'), k('X', 'alpha'), k('+', 'operator'), k('3', 'number'), k('▶', 'nav'), k('-', 'operator'), k('√', 'function'), k('3', 'number'), k('-', 'operator'), k('X', 'alpha'), k('CALC', 'action'), k('1', 'number'), k('=', 'equals')],
          screenPreview: 'f(1) = 2-√2  |  f(-1) = √2-2',
          note: 'f(-1) = -f(1) xác nhận hàm số lẻ.',
        },
      ],
      mathExplanation:
        'Ta có $f(x)$ xác định trên $[-3; 3]$ và $f(-x) = -f(x)$ nên là hàm lẻ. Với $(P_m): y = (x - m)^2 - 1$, đỉnh $I(m; -1)$ nằm dưới trục hoành trong khi $a = 1 > 0$, nên đồ thị luôn cắt $Ox$ tại $x = m - 1$ và $x = m + 1$ với mọi $m$.',
    },
  ],
};

// =============================================================================
// BÀI 2.3: CÔNG THỨC LƯỢNG GIÁC & GIÁ TRỊ LƯỢNG GIÁC
// =============================================================================
export const LESSON_2_3_TRIG_FORMULAS: Lesson = {
  id: 'lesson-2-3',
  code: 'Bài 2.3',
  trackId: 'track-2-functions-trig',
  order: 3,
  title: 'Công thức Lượng giác & Giá trị lượng giác',
  subtitle: 'Đường tròn lượng giác, công thức cộng/nhân đôi/hạ bậc & mẹo CALC thử đẳng thức 5 giây',
  mode: 'casio',
  difficulty: 'easy',
  prerequisiteLabel: 'Nền tảng cần có: Bài 2.2',
  xpReward: 120,
  estimatedMinutes: 15,
  tags: ['Lượng giác', 'CALC', 'Rad', 'Công thức cộng', 'Nhân đôi'],
  studyGuide: {
    overview:
      'Lượng giác thường làm học sinh lo lắng vì hàng chục công thức cộng, nhân đôi, hạ bậc dễ nhầm dấu. Với bài học này, bạn vừa nắm gọn 4 nhóm công thức cốt lõi nhất, vừa làm chủ tuyệt kỹ "CALC $x = 0.7$ (`Rad`)" trên Casio fx-580VN X — giúp rút gọn biểu thức lượng giác và kiểm tra Đúng/Sai mọi đẳng thức lượng giác chỉ trong 5 giây mà không bao giờ sợ nhầm dấu!',
    coreFormulas: [
      {
        title: 'Hệ thức lượng giác cơ bản & dấu theo góc phần tư',
        latex: '\\sin^2\\alpha + \\cos^2\\alpha = 1 \\qquad ; \\qquad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha} \\qquad ; \\qquad \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}',
        note: 'Nhớ dấu trên 4 góc phần tư: Góc I ($\\sin+, \\cos+$), Góc II ($\\sin+, \\cos-$), Góc III ($\\sin-, \\cos-$), Góc IV ($\\sin-, \\cos+$).',
      },
      {
        title: 'Công thức cộng (Sin thì sin cos cos sin, Cos thì cos cos sin sin dấu trừ)',
        latex: '\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b \\qquad ; \\qquad \\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b',
        note: 'Với $\\tan$: $\\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a\\tan b}$ (lưu ý mẫu mang dấu ngược với tử).',
      },
      {
        title: 'Công thức nhân đôi',
        latex: '\\sin 2x = 2\\sin x\\cos x \\qquad ; \\qquad \\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x',
        note: 'Công thức $\\cos 2x$ là công thức xuất hiện nhiều nhất trong cả Lượng giác lẫn Tích phân TSA.',
      },
      {
        title: 'Công thức hạ bậc',
        latex: '\\sin^2 x = \\frac{1 - \\cos 2x}{2} \\qquad ; \\qquad \\cos^2 x = \\frac{1 + \\cos 2x}{2}',
        note: 'Mẹo nhớ không nhầm dấu: **sin** đi với dấu **trừ** ($1 - \\cos 2x$), **cos** đi với dấu **cộng** ($1 + \\cos 2x$).',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Rút gọn biểu thức lượng giác $M(x)$ thành một trong 4 đáp án A, B, C, D -> chuyển máy sang `Rad`, nhập `(Đề bài) - (Đáp án)` rồi `CALC` tại $x = 0.7$. Đáp án đúng cho kết quả bằng `0` (hoặc $\\sim 10^{-13}$).',
        'Kiểm tra câu Đúng/Sai chứa đẳng thức lượng giác -> lấy Vế Trái trừ Vế Phải rồi `CALC` tại $a = 0.7, b = 1.1$ (`Rad`). Nếu khác $0$ -> chắc chắn **Sai**.',
        'Cho $\\tan\\alpha = k$, tính biểu thức thuần nhất bậc nhất/hai theo $\\sin\\alpha, \\cos\\alpha$ -> bấm $\\tan^{-1}(k)$, lưu `STO A` rồi bấm thẳng biểu thức theo `A`.',
      ],
      whenManual: [
        'Bài cho $\\sin\\alpha$ kèm góc phần tư (ví dụ $\\frac{\\pi}{2} < \\alpha < \\pi$) -> dùng $\\cos\\alpha = \\pm\\sqrt{1 - \\sin^2\\alpha}$ và tự chọn dấu theo góc phần tư sẽ cực nhanh và tránh nhầm góc khi dùng $\\sin^{-1}$.',
        'Các góc đặc biệt quen thuộc ($\\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}$) -> nhẩm kết hợp kiểm tra lại bằng máy.',
      ],
      tsaTraps: [
        'Quên chuyển máy sang `Rad` (`SHIFT MENU 2 2`) khi thử $x = 0.7$ hoặc tính góc chứa $\\pi$.',
        'Chọn giá trị thử đặc biệt như $x = 0$ hoặc $x = \\frac{\\pi}{4}$ khi `CALC` -> dễ bị trùng ngẫu nhiên 2 đáp án (ví dụ $\\sin x = \\cos x$ tại $\\frac{\\pi}{4}$). Luôn dùng số lẻ không đặc biệt như $x = 0.7$ hoặc $x = 1.23$!',
        'Dùng $\\sin^{-1}(\\frac{3}{5})$ trên máy luôn trả về góc nhọn ở góc phần tư I -> nếu đề cho $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư II) phải lấy $\\pi - \\sin^{-1}(\\frac{3}{5})$!',
      ],
    },
    casioWorkflow: [
      {
        step: 1,
        title: 'Chuyển máy sang chế độ Radian [R]',
        keys: [k('SHIFT', 'shift'), k('MENU', 'menu'), k('2', 'number'), k('2', 'number')],
        why: 'Mọi bài lượng giác dùng $\\pi$ và mẹo thử $x = 0.7$ đều hoạt động chuẩn nhất ở chế độ Radian.',
        lcdPreview: 'LCD hiển thị chữ [R]',
      },
      {
        step: 2,
        title: 'Tuyệt kỹ CALC x = 0.7 rút gọn biểu thức lượng giác',
        keys: [k('CALC', 'action'), k('0.7', 'number'), k('=', 'equals'), k('=', 'equals')],
        why: 'Số $0.7$ rad ($\\approx 40.1^\\circ$) không rơi vào bất kỳ góc đặc biệt nào ($0, \\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}$), đảm bảo phân biệt duy nhất đáp án đúng.',
        lcdPreview: 'M(0.7) = 0.842288  |  tan(0.7) = 0.842288',
      },
      {
        step: 3,
        title: 'Kiểm tra Đúng/Sai đẳng thức bằng hiệu (VT - VP)',
        keys: [k('-', 'operator'), k('(', 'operator'), k('VP', 'text'), k(')', 'operator'), k('CALC', 'action'), k('0.7', 'number'), k('=', 'equals')],
        why: 'Thay vì so sánh 2 số thập phân dài, nhập thẳng `VT - (VP)` rồi `CALC`. Nếu kết quả bằng `0` (hoặc nhỏ cỡ $10^{-13}$) thì đẳng thức đúng.',
        lcdPreview: 'VT - VP = 0 → ĐẲNG THỨC ĐÚNG',
      },
      {
        step: 4,
        title: 'Lưu góc α từ tan α = k bằng SHIFT tan + STO A',
        keys: [k('SHIFT', 'shift'), k('tan', 'function'), k('2', 'number'), k(')', 'operator'), k('STO', 'action'), k('A', 'alpha')],
        why: 'Mọi phân thức đồng bậc theo $\\sin\\alpha, \\cos\\alpha$ chỉ phụ thuộc vào $\\tan\\alpha$, nên lưu $\\alpha = \\tan^{-1}(k)$ vào `A` rồi tính biểu thức cho ra ngay đáp án chính xác.',
        lcdPreview: 'tan⁻¹(2) → A  |  E(A) = 7',
      },
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Rút gọn biểu thức lượng giác trong 5 giây bằng CALC',
        problem: 'Rút gọn biểu thức $A = \\dfrac{1 - \\cos 2x}{\\sin 2x}$ (với điều kiện xác định).',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Đảm bảo máy ở chế độ `Rad` (`SHIFT MENU 2 2`). Nhập $\\frac{1 - \\cos(2X)}{\\sin(2X)}$ vào màn hình COMP.',
            keys: [k('a/b', 'function'), k('1', 'number'), k('-', 'operator'), k('cos', 'function'), k('2', 'number'), k('X', 'alpha'), k(')', 'operator'), k('▼', 'nav'), k('sin', 'function'), k('2', 'number'), k('X', 'alpha'), k(')', 'operator')],
            lcdOutput: '(1-cos(2X))/sin(2X)',
          },
          {
            label: 'Bước 2',
            detail: 'Bấm `CALC`, nhập `0.7`, nhấn `=` hai lần để lấy giá trị tham chiếu.',
            keys: [k('CALC', 'action'), k('0.7', 'number'), k('=', 'equals'), k('=', 'equals')],
            lcdOutput: '0.8422883805',
          },
          {
            label: 'Bước 3',
            detail: 'Tính thử $\\tan(0.7)$ thấy trùng khớp hoàn toàn $0.8422883805$.',
            keys: [k('tan', 'function'), k('0.7', 'number'), k(')', 'operator'), k('=', 'equals')],
            lcdOutput: '0.8422883805',
          },
        ],
        finalAnswer: '$A = \\tan x$ (vì $\\frac{2\\sin^2 x}{2\\sin x\\cos x} = \\tan x$).',
      },
      {
        title: 'Ví dụ 2: Tính giá trị biểu thức khi biết tan α bằng STO A',
        problem: 'Cho $\\tan\\alpha = 3$. Tính giá trị biểu thức $P = \\dfrac{2\\sin\\alpha - \\cos\\alpha}{\\sin\\alpha + 2\\cos\\alpha}$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Tính $\\alpha = \\tan^{-1}(3)$ và lưu ngay vào biến `A`.',
            keys: [k('SHIFT', 'shift'), k('tan', 'function'), k('3', 'number'), k(')', 'operator'), k('STO', 'action'), k('A', 'alpha')],
            lcdOutput: 'tan⁻¹(3) → A',
          },
          {
            label: 'Bước 2',
            detail: 'Nhập phân thức $\\frac{2\\sin(A) - \\cos(A)}{\\sin(A) + 2\\cos(A)}$ và nhấn `=`.',
            keys: [k('a/b', 'function'), k('2', 'number'), k('sin', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('-', 'operator'), k('cos', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('▼', 'nav'), k('sin', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('+', 'operator'), k('2', 'number'), k('cos', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('=', 'equals')],
            lcdOutput: '1',
          },
        ],
        finalAnswer: '$P = \\dfrac{2(3) - 1}{3 + 2} = \\dfrac{5}{5} = 1$.',
      },
    ],
  },
  questions: [
    {
      id: 'l23-q1',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Giá trị của biểu thức $A = \\sin\\left(\\dfrac{5\\pi}{6}\\right) + \\cos\\left(\\dfrac{2\\pi}{3}\\right) + \\tan\\left(\\dfrac{3\\pi}{4}\\right)$ là:',
      hint: 'Chuyển máy sang Radian (SHIFT MENU 2 2) trước khi bấm các góc chứa π.',
      options: [
        { id: 'a', label: 'A', content: '$-1$' },
        { id: 'b', label: 'B', content: '$0$' },
        { id: 'c', label: 'C', content: '$1$' },
        { id: 'd', label: 'D', content: '$-2$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Chuyển sang chế độ Radian [R]',
          keys: [k('SHIFT', 'shift'), k('MENU', 'menu'), k('2', 'number'), k('2', 'number')],
          screenPreview: 'LCD hiển thị chữ [R]',
          note: 'Các góc đề bài cho theo π nên bắt buộc để Radian.',
        },
        {
          stepNumber: 2,
          title: 'Nhập trực tiếp biểu thức và nhấn =',
          keys: [k('sin', 'function'), k('5π/6', 'text'), k(')', 'operator'), k('+', 'operator'), k('cos', 'function'), k('2π/3', 'text'), k(')', 'operator'), k('+', 'operator'), k('tan', 'function'), k('3π/4', 'text'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: '-1',
          note: 'Đóng ngoặc đầy đủ sau mỗi cung lượng giác.',
        },
      ],
      mathExplanation:
        'Ta có $\\sin\\frac{5\\pi}{6} = \\frac{1}{2}$, $\\cos\\frac{2\\pi}{3} = -\\frac{1}{2}$, $\\tan\\frac{3\\pi}{4} = -1$.\nSuy ra $A = \\frac{1}{2} + \\left(-\\frac{1}{2}\\right) + (-1) = -1$. Chọn **A**.',
    },
    {
      id: 'l23-q2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Cho $\\sin\\alpha = \\dfrac{3}{5}$ với $\\dfrac{\\pi}{2} < \\alpha < \\pi$. Giá trị của $\\cos\\alpha$ bằng:',
      hint: 'Góc α thuộc góc phần tư thứ II nên cos α mang dấu âm!',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{4}{5}$' },
        { id: 'b', label: 'B', content: '$-\\dfrac{4}{5}$' },
        { id: 'c', label: 'C', content: '$-\\dfrac{3}{4}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{3}{4}$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính góc α ở góc phần tư II bằng π - sin⁻¹(3/5)',
          keys: [k('SHIFT', 'shift'), k('π', 'function'), k('-', 'operator'), k('SHIFT', 'shift'), k('sin', 'function'), k('a/b', 'function'), k('3', 'number'), k('▼', 'nav'), k('5', 'number'), k('▶', 'nav'), k(')', 'operator'), k('STO', 'action'), k('A', 'alpha')],
          screenPreview: 'π - sin⁻¹(3/5) → A',
          note: 'Bẫy Casio: sin⁻¹(3/5) cho góc nhọn ở Q1, phải lấy π - sin⁻¹(3/5) để đưa góc về Q2 (π/2 < α < π).',
        },
        {
          stepNumber: 2,
          title: 'Tính cos(A)',
          keys: [k('cos', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: '-4/5',
          note: 'Máy trả về chính xác -4/5.',
        },
      ],
      mathExplanation:
        'Ta có $\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{9}{25} = \\frac{16}{25} \\implies \\cos\\alpha = \\pm\\frac{4}{5}$.\nVì $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư II) nên $\\cos\\alpha < 0$, suy ra $\\cos\\alpha = -\\frac{4}{5}$. Chọn **B**.',
    },
    {
      id: 'l23-q3',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Cho $\\sin\\alpha = \\dfrac{3}{5}$ và $0 < \\alpha < \\dfrac{\\pi}{2}$. Giá trị của $\\sin 2\\alpha$ bằng:',
      hint: 'Dùng công thức sin 2α = 2 sin α cos α, hoặc lưu α = sin⁻¹(3/5) vào A rồi bấm sin(2A).',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{12}{25}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{24}{25}$' },
        { id: 'c', label: 'C', content: '$\\dfrac{7}{25}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{6}{5}$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu α = sin⁻¹(3/5) vào biến A',
          keys: [k('SHIFT', 'shift'), k('sin', 'function'), k('a/b', 'function'), k('3', 'number'), k('▼', 'nav'), k('5', 'number'), k('▶', 'nav'), k(')', 'operator'), k('STO', 'action'), k('A', 'alpha')],
          screenPreview: 'sin⁻¹(3/5) → A',
          note: 'Vì 0 < α < π/2 (góc nhọn Q1) nên sin⁻¹(3/5) chính là α.',
        },
        {
          stepNumber: 2,
          title: 'Tính sin(2A)',
          keys: [k('sin', 'function'), k('2', 'number'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: '24/25',
          note: 'Ra ngay phân số tối giản 24/25.',
        },
      ],
      mathExplanation:
        'Với $0 < \\alpha < \\frac{\\pi}{2}$ thì $\\cos\\alpha = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\frac{4}{5}$.\nTheo công thức nhân đôi: $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}$. Chọn **B**.',
    },
    {
      id: 'l23-q4',
      type: 'short-answer',
      difficulty: 'easy',
      prompt: 'Cho $\\cos\\alpha = \\dfrac{1}{3}$. Tính giá trị của biểu thức $P = 9\\cos 2\\alpha$.',
      hint: 'Áp dụng công thức cos 2α = 2cos²α - 1 (không cần biết α thuộc góc phần tư nào!).',
      acceptedAnswers: ['-7'],
      placeholder: 'Nhập số nguyên (vd: -7)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm trực tiếp 9 × (2 × (1/3)² - 1) hoặc dùng cos⁻¹',
          keys: [k('9', 'number'), k('×', 'operator'), k('(', 'operator'), k('2', 'number'), k('×', 'operator'), k('(', 'operator'), k('1/3', 'number'), k(')', 'operator'), k('x²', 'function'), k('-', 'operator'), k('1', 'number'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: '-7',
          note: 'Hoặc bấm thẳng 9 × cos(2 × cos⁻¹(1/3)) = -7.',
        },
      ],
      mathExplanation:
        'Ta có $\\cos 2\\alpha = 2\\cos^2\\alpha - 1 = 2\\left(\\frac{1}{3}\\right)^2 - 1 = \\frac{2}{9} - 1 = -\\frac{7}{9}$.\nSuy ra $P = 9\\cos 2\\alpha = 9 \\cdot \\left(-\\frac{7}{9}\\right) = -7$.',
    },
    {
      id: 'l23-q5',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Với điều kiện biểu thức có nghĩa, rút gọn $M = \\dfrac{\\sin 2x}{1 + \\cos 2x}$ ta được:',
      hint: 'Chuyển máy sang Rad, nhập M rồi CALC tại x = 0.7 và so sánh với 4 đáp án.',
      options: [
        { id: 'a', label: 'A', content: '$\\tan x$' },
        { id: 'b', label: 'B', content: '$\\cot x$' },
        { id: 'c', label: 'C', content: '$\\sin x$' },
        { id: 'd', label: 'D', content: '$\\cos x$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức M và CALC tại x = 0.7 (Rad)',
          keys: [k('a/b', 'function'), k('sin', 'function'), k('2', 'number'), k('X', 'alpha'), k(')', 'operator'), k('▼', 'nav'), k('1', 'number'), k('+', 'operator'), k('cos', 'function'), k('2', 'number'), k('X', 'alpha'), k(')', 'operator'), k('CALC', 'action'), k('0.7', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'M(0.7) = 0.8422883805',
          note: 'Giá trị này trùng chính xác với tan(0.7) = 0.8422883805.',
        },
      ],
      mathExplanation:
        'Áp dụng công thức nhân đôi $\\sin 2x = 2\\sin x\\cos x$ và $1 + \\cos 2x = 2\\cos^2 x$:\n$$M = \\frac{2\\sin x\\cos x}{2\\cos^2 x} = \\frac{\\sin x}{\\cos x} = \\tan x.$$\nChọn **A**.',
    },
    {
      id: 'l23-q6',
      type: 'true-false',
      difficulty: 'medium',
      prompt: 'Áp dụng mẹo `CALC` với $a = 0.7, b = 1.1$ (chế độ `Rad`) hoặc lý thuyết để kiểm tra tính đúng sai của 4 đẳng thức lượng giác sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: '$\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$ với mọi $a, b \\in \\mathbb{R}$.',
          isTrue: true,
          explanation: 'Đúng. Đây là công thức cộng chuẩn của $\\sin(a + b)$.',
        },
        {
          id: 'b',
          label: 'b',
          content: '$\\cos 2x = 1 - 2\\sin^2 x$ với mọi $x \\in \\mathbb{R}$.',
          isTrue: true,
          explanation: 'Đúng. Công thức nhân đôi của $\\cos 2x$.',
        },
        {
          id: 'c',
          label: 'c',
          content: '$\\cos(a + b) = \\cos a\\cos b + \\sin a\\sin b$ với mọi $a, b \\in \\mathbb{R}$.',
          isTrue: false,
          explanation: 'Sai. Công thức đúng phải đổi dấu: $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$. Thử `CALC` $a=0.7, b=1.1$ cho hiệu khác $0$ ngay lập tức.',
        },
        {
          id: 'd',
          label: 'd',
          content: '$\\sin^2 x = \\dfrac{1 + \\cos 2x}{2}$ với mọi $x \\in \\mathbb{R}$.',
          isTrue: false,
          explanation: 'Sai. Công thức hạ bậc đúng là $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$ (còn $\\frac{1 + \\cos 2x}{2}$ là của $\\cos^2 x$).',
        },
      ],
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra nhanh ý (d) bằng VT - VP tại x = 0.7',
          keys: [k('(', 'operator'), k('sin', 'function'), k('0.7', 'number'), k(')', 'operator'), k(')', 'operator'), k('x²', 'function'), k('-', 'operator'), k('a/b', 'function'), k('1', 'number'), k('+', 'operator'), k('cos', 'function'), k('1.4', 'number'), k(')', 'operator'), k('▼', 'nav'), k('2', 'number'), k('=', 'equals')],
          screenPreview: '-0.169967 ≠ 0 → SAI',
          note: 'Chỉ cần hiệu VT - VP khác 0 tại 1 điểm bất kỳ là đủ bác bỏ đẳng thức ngay trong 5 giây.',
        },
      ],
      mathExplanation:
        'Hai đẳng thức **a, b** đúng theo công thức cộng và nhân đôi. Ý **c** sai dấu ở vế phải (đúng là dấu trừ), ý **d** sai dấu trên tử (đúng là $\\frac{1 - \\cos 2x}{2}$).',
    },
    {
      id: 'l23-q7',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Giá trị của biểu thức $Q = \\sin^4 x - \\cos^4 x + 2\\cos^2 x$ (không phụ thuộc vào $x$) bằng:',
      hint: 'Nhập Q vào Casio rồi CALC tại x = 0.7 (Rad) để đọc ngay hằng số kết quả!',
      options: [
        { id: 'a', label: 'A', content: '$0$' },
        { id: 'b', label: 'B', content: '$1$' },
        { id: 'c', label: 'C', content: '$2$' },
        { id: 'd', label: 'D', content: '$\\cos 2x$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức và CALC tại x = 0.7',
          keys: [k('(', 'operator'), k('sin', 'function'), k('X', 'alpha'), k(')', 'operator'), k(')', 'operator'), k('x^■', 'function'), k('4', 'number'), k('▶', 'nav'), k('-', 'operator'), k('(', 'operator'), k('cos', 'function'), k('X', 'alpha'), k(')', 'operator'), k(')', 'operator'), k('x^■', 'function'), k('4', 'number'), k('▶', 'nav'), k('+', 'operator'), k('2', 'number'), k('(', 'operator'), k('cos', 'function'), k('X', 'alpha'), k(')', 'operator'), k(')', 'operator'), k('x²', 'function'), k('CALC', 'action'), k('0.7', 'number'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: '1',
          note: 'Thử thêm x = 1.3 cũng ra đúng 1 -> khẳng định biểu thức đồng nhất bằng 1.',
        },
      ],
      mathExplanation:
        'Dùng hằng đẳng thức $a^2 - b^2 = (a - b)(a + b)$:\n$$Q = (\\sin^2 x - \\cos^2 x)(\\sin^2 x + \\cos^2 x) + 2\\cos^2 x = (\\sin^2 x - \\cos^2 x)\\cdot 1 + 2\\cos^2 x = \\sin^2 x + \\cos^2 x = 1.$$\nChọn **B**.',
    },
    {
      id: 'l23-q8',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Cho $\\tan\\alpha = 2$. Giá trị của biểu thức $E = \\dfrac{3\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}$ là:',
      hint: 'Chia cả tử và mẫu cho cos α, hoặc bấm SHIFT tan(2) lưu STO A rồi tính trực tiếp E(A).',
      options: [
        { id: 'a', label: 'A', content: '$5$' },
        { id: 'b', label: 'B', content: '$7$' },
        { id: 'c', label: 'C', content: '$-7$' },
        { id: 'd', label: 'D', content: '$\\dfrac{7}{3}$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu α = tan⁻¹(2) vào ô nhớ A',
          keys: [k('SHIFT', 'shift'), k('tan', 'function'), k('2', 'number'), k(')', 'operator'), k('STO', 'action'), k('A', 'alpha')],
          screenPreview: 'tan⁻¹(2) → A',
          note: 'Biểu thức đồng bậc theo sin α và cos α nên góc α đại diện này cho kết quả chính xác tuyệt đối.',
        },
        {
          stepNumber: 2,
          title: 'Nhập phân thức theo biến A và nhấn =',
          keys: [k('a/b', 'function'), k('3', 'number'), k('sin', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('+', 'operator'), k('cos', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('▼', 'nav'), k('sin', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('-', 'operator'), k('cos', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: '7',
          note: 'Kết quả trả về số nguyên đẹp 7.',
        },
      ],
      mathExplanation:
        'Vì $\\tan\\alpha = 2$ nên $\\cos\\alpha \\ne 0$. Chia cả tử và mẫu cho $\\cos\\alpha$:\n$$E = \\frac{3\\tan\\alpha + 1}{\\tan\\alpha - 1} = \\frac{3(2) + 1}{2 - 1} = \\frac{7}{1} = 7.$$\nChọn **B**.',
    },
    {
      id: 'l23-q9',
      type: 'short-answer',
      difficulty: 'hard',
      prompt: 'Cho $\\tan\\alpha = 3$. Tính giá trị của biểu thức $K = \\tan\\left(\\alpha + \\dfrac{\\pi}{4}\\right)$.',
      hint: 'Dùng công thức tan(α + π/4) = (tan α + 1)/(1 - tan α), hoặc để Rad bấm tan(tan⁻¹(3) + π/4).',
      acceptedAnswers: ['-2'],
      placeholder: 'Nhập số nguyên (vd: -2)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm trực tiếp trên Casio ở chế độ Radian [R]',
          keys: [k('tan', 'function'), k('SHIFT', 'shift'), k('tan', 'function'), k('3', 'number'), k(')', 'operator'), k('+', 'operator'), k('a/b', 'function'), k('SHIFT', 'shift'), k('π', 'function'), k('▼', 'nav'), k('4', 'number'), k('▶', 'nav'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: 'tan(tan⁻¹(3)+π/4) = -2',
          note: 'Đảm bảo máy đang ở chế độ Radian [R] vì có π/4.',
        },
      ],
      mathExplanation:
        'Áp dụng công thức cộng cho hàm $\\tan$ với $\\tan\\frac{\\pi}{4} = 1$:\n$$K = \\tan\\left(\\alpha + \\frac{\\pi}{4}\\right) = \\frac{\\tan\\alpha + \\tan\\frac{\\pi}{4}}{1 - \\tan\\alpha\\tan\\frac{\\pi}{4}} = \\frac{3 + 1}{1 - 3\\cdot 1} = \\frac{4}{-2} = -2.$$',
    },
    {
      id: 'l23-q10',
      type: 'true-false',
      difficulty: 'hard',
      prompt: 'Cho góc $\\alpha$ thỏa mãn $\\cos\\alpha = -\\dfrac{5}{13}$ và $\\pi < \\alpha < \\dfrac{3\\pi}{2}$. Xét tính đúng sai của các mệnh đề sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Góc $\\alpha$ thuộc góc phần tư thứ III nên $\\sin\\alpha < 0$.',
          isTrue: true,
          explanation: 'Đúng. Trên góc phần tư thứ III ($\\pi < \\alpha < \\frac{3\\pi}{2}$), cả $\\sin\\alpha$ và $\\cos\\alpha$ đều âm.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Giá trị của $\\sin\\alpha$ bằng $-\\dfrac{12}{13}$.',
          isTrue: true,
          explanation: 'Đúng. $\\sin\\alpha = -\\sqrt{1 - \\left(-\\frac{5}{13}\\right)^2} = -\\sqrt{\\frac{144}{169}} = -\\frac{12}{13}$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Giá trị của $\\tan\\alpha$ bằng $-\\dfrac{12}{5}$.',
          isTrue: false,
          explanation: 'Sai. Vì cả $\\sin\\alpha$ và $\\cos\\alpha$ đều âm nên $\\tan\\alpha = \\frac{-12/13}{-5/13} = \\frac{12}{5} > 0$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Giá trị của $\\sin 2\\alpha$ bằng $\\dfrac{120}{169}$.',
          isTrue: true,
          explanation: 'Đúng. $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2\\left(-\\frac{12}{13}\\right)\\left(-\\frac{5}{13}\\right) = \\frac{120}{169}$.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu đúng góc α ở Q3 bằng 2π - cos⁻¹(-5/13)',
          keys: [k('2', 'number'), k('SHIFT', 'shift'), k('π', 'function'), k('-', 'operator'), k('SHIFT', 'shift'), k('cos', 'function'), k('-5/13', 'text'), k(')', 'operator'), k('STO', 'action'), k('A', 'alpha')],
          screenPreview: '2π - cos⁻¹(-5/13) → A',
          note: 'cos⁻¹(-5/13) cho góc ở Q2, lấy 2π trừ đi sẽ đưa góc đối xứng xuống Q3 (π < α < 3π/2).',
        },
        {
          stepNumber: 2,
          title: 'Kiểm tra lần lượt sin(A), tan(A), sin(2A)',
          keys: [k('sin', 'function'), k('ALPHA', 'alpha'), k('A', 'alpha'), k(')', 'operator'), k('=', 'equals')],
          screenPreview: 'sin(A)=-12/13 | tan(A)=12/5 | sin(2A)=120/169',
          note: 'Cả 3 giá trị đều ra phân số chính xác để đối chiếu trực tiếp 4 phát biểu.',
        },
      ],
      mathExplanation:
        'Vì $\\pi < \\alpha < \\frac{3\\pi}{2}$ (Q3) nên $\\sin\\alpha < 0$, $\\cos\\alpha < 0$, suy ra $\\tan\\alpha > 0$.\nTa tính được $\\sin\\alpha = -\\frac{12}{13}$, $\\tan\\alpha = \\frac{12}{5}$ và $\\sin 2\\alpha = 2\\left(-\\frac{12}{13}\\right)\\left(-\\frac{5}{13}\\right) = \\frac{120}{169}$.',
    },
  ],
};
