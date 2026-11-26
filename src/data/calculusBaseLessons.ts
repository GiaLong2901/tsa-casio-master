import type { Lesson } from '../types/curriculum';

// =============================================================================
// BÀI 4.1: GIỚI HẠN DÃY SỐ & GIỚI HẠN HÀM SỐ (LIM) TOÀN TẬP
// =============================================================================
export const LESSON_4_1_LIMITS: Lesson = {
  id: 'lesson-4-1',
  code: 'Bài 4.1',
  trackId: 'track-4-calculus',
  order: 1,
  title: 'Giới hạn dãy số & Giới hạn hàm số ($\\lim$) toàn tập',
  subtitle:
    'Xử lý mọi dạng vô định $\\frac{0}{0}, \\frac{\\infty}{\\infty}, \\infty - \\infty$ và giới hạn một bên bằng CALC trong 5 giây',
  mode: 'casio',
  difficulty: 'easy',
  prerequisiteLabel: 'Nền tảng cần có: Bài 3.2',
  xpReward: 130,
  estimatedMinutes: 16,
  tags: ['CALC', 'Giới hạn', 'Vô định'],
  studyGuide: {
    overview:
      'Giới hạn ($\\lim$) là cánh cửa bước vào toàn bộ chương Giải tích. Thay vì biến đổi nhân liên hợp hay chia lũy thừa dễ nhầm dấu, bạn có thể dùng phím **CALC** trên Casio fx-580VN X gán giá trị cực sát $x_0 \\pm 10^{-6}$ hoặc $\\pm 10^6$ để đọc ngay kết quả của cả 4 dạng giới hạn cơ bản.',
    coreFormulas: [
      {
        title: 'Giới hạn dãy số & phân thức tại vô cực',
        latex:
          '\\lim_{n \\to +\\infty} \\frac{a_k n^k + \\dots + a_0}{b_k n^k + \\dots + b_0} = \\frac{a_k}{b_k}',
        note: 'Bậc tử bằng bậc mẫu thì giới hạn bằng tỉ số hai hệ số bậc cao nhất; bậc tử nhỏ hơn bậc mẫu thì giới hạn bằng $0$.',
      },
      {
        title: 'Giới hạn lượng giác & hàm mũ cơ bản',
        latex:
          '\\lim_{x \\to 0} \\frac{\\sin(kx)}{x} = k \\qquad ; \\qquad \\lim_{x \\to 0} \\frac{e^{kx} - 1}{x} = k',
        note: 'Bắt buộc chuyển Casio sang đơn vị **RAD** khi bấm giới hạn chứa $\\sin, \\cos, \\tan$.',
      },
      {
        title: 'Khử căn thức dạng $\\infty - \\infty$ bằng liên hợp',
        latex:
          '\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + bx + c} - x\\right) = \\frac{b}{2}',
        note: 'Nhớ mẹo: khi $x \\to -\\infty$ thì $\\sqrt{x^2} = |x| = -x$ (dễ mất dấu trừ nếu nhẩm vội!).',
      },
      {
        title: 'Quy tắc gán CALC & đọc màn hình LCD',
        latex:
          'x \\to x_0^{\\pm} \\Rightarrow \\text{CALC } x_0 \\pm 10^{-6} \\quad ; \\quad x \\to \\pm\\infty \\Rightarrow \\text{CALC } \\pm 10^6',
        note: 'Trên LCD: kết quả cỡ $10^9$ đọc là $+\\infty$, cỡ $-10^9$ đọc là $-\\infty$, cỡ $10^{-9}$ đọc là $0$.',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Mọi giới hạn không chứa tham số (dãy số, $\\frac{0}{0}$, căn thức, lượng giác, mũ, giới hạn một bên) -> bấm CALC ra đáp số ngay trong 5–10 giây.',
        'Kiểm tra dấu khi $x \\to -\\infty$ có chứa $\\sqrt{x^2 + c}$ -> bấm CALC với $x = -10^6$ không bao giờ nhầm dấu.',
      ],
      whenManual: [
        'Phân thức bậc cao đơn giản như $\\lim \\frac{3n^2 - 2n}{2n^2 + 5}$ -> nhìn thẳng tỉ số hệ số bậc cao nhất $\\frac{3}{2}$ nhanh hơn bấm máy.',
      ],
      tsaTraps: [
        'Bấm giới hạn lượng giác $\\lim_{x \\to 0} \\frac{\\sin 3x}{2x}$ nhưng quên đổi máy sang **RAD** (để DEG sẽ ra kết quả sai $\\approx 0{,}026$).',
        'Gán $x = 10^{12}$ cho dạng $\\sqrt{x^2 + 8x} - x$: hai số quá lớn trừ nhau gây tràn sai số máy tính (ra $0$ thay vì $4$) -> chỉ nên gán $x = 10^5$ hoặc $10^6$!',
        'Quên đổi dấu $|x| = -x$ khi đưa $x$ ra ngoài căn bậc hai ở giới hạn $x \\to -\\infty$.',
      ],
    },
    casioWorkflow: [
      {
        step: 1,
        title: 'Nhập nguyên biểu thức $f(x)$ ở chế độ COMP',
        keys: [
          { label: 'MENU', variant: 'menu' },
          { label: '1', variant: 'number' },
          { label: 'a/b', variant: 'function' },
        ],
        why: 'Với giới hạn dãy số theo biến $n$, thay chữ $n$ thành biến `x` trên máy tính.',
        lcdPreview: '(x³-1)/(x²-1)',
      },
      {
        step: 2,
        title: 'Nhấn CALC và gán giá trị đại diện phù hợp',
        keys: [
          { label: 'CALC', variant: 'action' },
          { label: '1', variant: 'number' },
          { label: '+', variant: 'operator' },
          { label: '10^x', variant: 'function' },
          { label: '-', variant: 'operator' },
          { label: '6', variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        why: 'Gán $x_0 + 10^{-6}$ cho $x \\to x_0^+$, $x_0 - 10^{-6}$ cho $x \\to x_0^-$, và $\\pm 10^6$ cho $x \\to \\pm\\infty$.',
        lcdPreview: 'x = 1+10⁻⁶',
      },
      {
        step: 3,
        title: 'Đọc kết quả hội tụ trên màn hình LCD',
        keys: [{ label: '=', variant: 'equals' }],
        why: 'Số cỡ `1.50000075` chính là $1.5 = \\frac{3}{2}$; số cỡ `10^7` trở lên là $+\\infty$; số cỡ `10^-7` trở xuống là $0$.',
        lcdPreview: 'Ans = 1.50000075',
      },
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Giới hạn dạng $\\frac{0}{0}$ chứa căn thức',
        problem: 'Tính $L = \\lim_{x \\to 0} \\frac{\\sqrt{x + 4} - 2}{x}$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Nhập phân thức $\\frac{\\sqrt{x + 4} - 2}{x}$ ở chế độ COMP.',
            lcdOutput: '(√(x+4)-2)/x',
          },
          {
            label: 'Bước 2',
            detail: 'Nhấn `CALC`, nhập $0 + 10^{-6}$ rồi nhấn `=`.',
            keys: [
              { label: 'CALC', variant: 'action' },
              { label: '10^x', variant: 'function' },
              { label: '-', variant: 'operator' },
              { label: '6', variant: 'number' },
              { label: '=', variant: 'equals' },
            ],
            lcdOutput: '0.24999998',
          },
        ],
        finalAnswer: '$L = 0{,}25 = \\frac{1}{4}$',
      },
      {
        title: 'Ví dụ 2: Bẫy giới hạn $x \\to -\\infty$ chứa căn bậc hai',
        problem: 'Tính $L = \\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 1} + x}{x - 3}$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Nhập biểu thức vào COMP, nhấn `CALC` và gán $x = -10^6$ (chú ý dấu trừ!).',
            keys: [
              { label: 'CALC', variant: 'action' },
              { label: '-', variant: 'operator' },
              { label: '10^x', variant: 'function' },
              { label: '6', variant: 'number' },
              { label: '=', variant: 'equals' },
            ],
            lcdOutput: '-0.999997',
          },
        ],
        finalAnswer: '$L = -1$ (vì $x < 0$ nên $\\sqrt{4x^2} = -2x$)',
      },
    ],
  },
  questions: [
    {
      id: 'q-4-1-1',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Tính giới hạn dãy số $L = \\lim \\frac{3n^2 - 2n + 1}{2n^2 + 5}$.',
      hint: 'Nhập $\\frac{3x^2 - 2x + 1}{2x^2 + 5}$ rồi bấm `CALC` với $x = 10^6$ (hoặc lấy tỉ số hệ số bậc cao nhất).',
      options: [
        { id: 'opt-a', label: 'A', content: '$\\frac{1}{5}$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{3}{2}$' },
        { id: 'opt-c', label: 'C', content: '$0$' },
        { id: 'opt-d', label: 'D', content: '$+\\infty$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập $\\frac{3x^2 - 2x + 1}{2x^2 + 5}$ và bấm CALC tại $x = 10^6$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '10^x', variant: 'function' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '1.499999 → 3/2',
          note: 'Kết quả tiến sát $1.5 = \\frac{3}{2}$.',
        },
      ],
      mathExplanation:
        'Chia cả tử và mẫu cho $n^2$: $\\lim \\frac{3 - \\frac{2}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n^2}} = \\frac{3}{2}$.',
    },
    {
      id: 'q-4-1-2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Tính giới hạn $L = \\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$.',
      hint: 'Nhập $\\frac{x^2 - 4}{x - 2}$, nhấn `CALC` gán $x = 2 + 10^{-6}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$0$' },
        { id: 'opt-b', label: 'B', content: '$2$' },
        { id: 'opt-c', label: 'C', content: '$4$' },
        { id: 'opt-d', label: 'D', content: '$+\\infty$' },
      ],
      correctOptionId: 'opt-c',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm CALC tại $x = 2 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '2', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '4.000001',
          note: 'Đọc ngay giới hạn bằng $4$.',
        },
      ],
      mathExplanation:
        'Khử dạng $\\frac{0}{0}$: $\\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$.',
    },
    {
      id: 'q-4-1-3',
      type: 'short-answer',
      difficulty: 'easy',
      prompt: 'Tính giới hạn $L = \\lim_{x \\to 1} \\frac{x^3 - 1}{x^2 - 1}$ (nhập số thập phân hoặc phân số).',
      hint: 'Dùng `CALC` với $x = 1 + 10^{-6}$.',
      acceptedAnswers: ['1.5', '3/2'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập kết quả (VD: 1.5 hoặc 3/2)...',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập $\\frac{x^3 - 1}{x^2 - 1}$ và CALC tại $x = 1 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '1', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '1.50000075',
          note: 'Kết quả chính xác là $1.5 = \\frac{3}{2}$.',
        },
      ],
      mathExplanation:
        'Ta có $\\lim_{x \\to 1} \\frac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 1)} = \\lim_{x \\to 1} \\frac{x^2 + x + 1}{x + 1} = \\frac{3}{2} = 1{,}5$.',
    },
    {
      id: 'q-4-1-4',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Tính giới hạn $L = \\lim_{x \\to 0} \\frac{\\sqrt{x + 4} - 2}{x}$.',
      hint: 'Nhập $\\frac{\\sqrt{x + 4} - 2}{x}$, bấm `CALC` tại $x = 10^{-6}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$\\frac{1}{4}$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{1}{2}$' },
        { id: 'opt-c', label: 'C', content: '$1$' },
        { id: 'opt-d', label: 'D', content: '$0$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm CALC tại $x = 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '0.24999998 (= 1/4)',
          note: 'Giá trị xấp xỉ $0.25 = \\frac{1}{4}$.',
        },
      ],
      mathExplanation:
        'Nhân lượng liên hợp: $\\lim_{x \\to 0} \\frac{x + 4 - 4}{x(\\sqrt{x + 4} + 2)} = \\lim_{x \\to 0} \\frac{1}{\\sqrt{x + 4} + 2} = \\frac{1}{4}$.',
    },
    {
      id: 'q-4-1-5',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Tính giới hạn lượng giác $L = \\lim_{x \\to 0} \\frac{\\sin(3x)}{2x}$.',
      hint: 'Nhớ chuyển đơn vị góc sang **RAD** (`SHIFT + MENU`) trước khi bấm `CALC` tại $x = 10^{-6}$!',
      options: [
        { id: 'opt-a', label: 'A', content: '$\\frac{2}{3}$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{3}{2}$' },
        { id: 'opt-c', label: 'C', content: '$3$' },
        { id: 'opt-d', label: 'D', content: '$0$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Đổi máy sang RAD và bấm CALC tại $x = 10^{-6}$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: 'MENU', variant: 'menu' },
            { label: 'CALC', variant: 'action' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'R | Ans = 1.5',
          note: 'Ở chế độ RAD, kết quả ra chính xác $1.5 = \\frac{3}{2}$.',
        },
      ],
      mathExplanation:
        'Áp dụng $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$: $\\lim_{x \\to 0} \\frac{\\sin(3x)}{2x} = \\frac{3}{2} \\lim_{x \\to 0} \\frac{\\sin(3x)}{3x} = \\frac{3}{2}$.',
    },
    {
      id: 'q-4-1-6',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'Tính giới hạn $L = \\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 8x + 1} - x\\right)$.',
      hint: 'Bấm `CALC` với $x = 10^5$ (tránh nhập quá lớn như $10^{12}$), hoặc dùng công thức nhanh $\\frac{b}{2}$.',
      acceptedAnswers: ['4', '4.0'],
      numericTolerance: 1e-2,
      placeholder: 'Nhập kết quả...',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập $\\sqrt{x^2 + 8x + 1} - x$ và CALC tại $x = 10^5$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '10^x', variant: 'function' },
            { label: '5', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '3.999925 → 4',
          note: 'Hội tụ sát về $4$.',
        },
      ],
      mathExplanation:
        'Nhân liên hợp: $\\lim_{x \\to +\\infty} \\frac{8x + 1}{\\sqrt{x^2 + 8x + 1} + x} = \\frac{8}{1 + 1} = 4$.',
    },
    {
      id: 'q-4-1-7',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Tính giới hạn $L = \\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$.',
      hint: 'Nhập $\\frac{e^{2x} - 1}{x}$ và bấm `CALC` tại $x = 10^{-6}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$0$' },
        { id: 'opt-b', label: 'B', content: '$1$' },
        { id: 'opt-c', label: 'C', content: '$2$' },
        { id: 'opt-d', label: 'D', content: '$e^2$' },
      ],
      correctOptionId: 'opt-c',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm CALC tại $x = 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '2.000002',
          note: 'Kết quả hội tụ về $2$.',
        },
      ],
      mathExplanation:
        'Áp dụng giới hạn cơ bản $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$: $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x} = 2 \\lim_{x \\to 0} \\frac{e^{2x} - 1}{2x} = 2$.',
    },
    {
      id: 'q-4-1-8',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'Cho hàm số $f(x) = \\frac{3x - 2}{x - 1}$. Xét tính đúng/sai của các khẳng định về giới hạn sau:',
      hint: 'Dùng `CALC` với $x = \\pm 10^6$ và $x = 1 \\pm 10^{-6}$ để kiểm chứng từng giới hạn.',
      casioModeHint: 'CALC',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: '$\\lim_{x \\to +\\infty} f(x) = 3$.',
          isTrue: true,
          explanation: 'Chia tử và mẫu cho $x$ thu được giới hạn bằng $3$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: '$\\lim_{x \\to -\\infty} f(x) = -3$.',
          isTrue: false,
          explanation:
            'Hàm phân thức bậc nhất có $\\lim_{x \\to -\\infty} \\frac{3x - 2}{x - 1} = 3$ (không đổi dấu).',
        },
        {
          id: 'st-c',
          label: 'c',
          content: '$\\lim_{x \\to 1^+} f(x) = +\\infty$.',
          isTrue: true,
          explanation:
            'Khi $x \\to 1^+$, tử tiến về $1 > 0$ và mẫu $x - 1 \\to 0^+$ nên kết quả là $+\\infty$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: '$\\lim_{x \\to 1^-} f(x) = -\\infty$.',
          isTrue: true,
          explanation:
            'Khi $x \\to 1^-$, tử tiến về $1 > 0$ và mẫu $x - 1 \\to 0^-$ nên kết quả là $-\\infty$.',
        },
      ],
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm CALC lần lượt tại $1 + 10^{-6}$ và $1 - 10^{-6}$',
          keys: [{ label: 'CALC', variant: 'action' }],
          screenPreview: '1+10⁻⁶→+10⁶ | 1-10⁻⁶→-10⁶',
          note: 'Số dương cực lớn là $+\\infty$, số âm cực lớn là $-\\infty$.',
        },
      ],
      mathExplanation:
        'Ta có $\\lim_{x \\to \\pm\\infty} f(x) = 3$. Tại $x = 1$, tử số $3(1) - 2 = 1 > 0$ nên dấu của vô cực phụ thuộc hoàn toàn vào dấu của mẫu $x - 1$: bên phải ra $+\\infty$, bên trái ra $-\\infty$.',
    },
    {
      id: 'q-4-1-9',
      type: 'short-answer',
      difficulty: 'hard',
      prompt: 'Tính giới hạn dãy số $L = \\lim \\frac{6 \\cdot 5^n + 2^n}{2 \\cdot 5^n - 3^n}$.',
      hint: 'Chia cả tử và mẫu cho lũy thừa cơ số lớn nhất $5^n$, hoặc bấm `CALC` với $x = 50$ (tránh gán $x = 10^6$ vì $5^{10^6}$ sẽ báo lỗi tràn số!).',
      acceptedAnswers: ['3', '3.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập kết quả...',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập $\\frac{6 \\cdot 5^x + 2^x}{2 \\cdot 5^x - 3^x}$ và CALC tại $x = 50$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '5', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '3',
          note: 'Với giới hạn chứa hàm mũ $a^n$, chỉ cần gán $x = 50$ là đủ hội tụ mà không bị Math ERROR.',
        },
      ],
      mathExplanation:
        'Chia cả tử và mẫu cho $5^n$: $\\lim \\frac{6 + (2/5)^n}{2 - (3/5)^n} = \\frac{6 + 0}{2 - 0} = 3$.',
    },
    {
      id: 'q-4-1-10',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'Tính giới hạn $L = \\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 1} + x}{x - 3}$.',
      hint: 'Cẩn thận bẫy $x \\to -\\infty$! Hãy bấm `CALC` với $x = -10^6$ để tránh nhầm dấu căn.',
      options: [
        { id: 'opt-a', label: 'A', content: '$-1$' },
        { id: 'opt-b', label: 'B', content: '$3$' },
        { id: 'opt-c', label: 'C', content: '$1$' },
        { id: 'opt-d', label: 'D', content: '$-3$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức và bấm CALC tại $x = -10^6$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '-', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '-0.999997 → -1',
          note: 'Bấm máy tự động xử lý đúng $\\sqrt{4x^2} = |2x| = -2x$ khi $x < 0$.',
        },
      ],
      mathExplanation:
        'Khi $x \\to -\\infty$ thì $x < 0$ nên $\\sqrt{4x^2 + 1} = -x\\sqrt{4 + \\frac{1}{x^2}}$. Chia tử và mẫu cho $x$: $L = \\lim_{x \\to -\\infty} \\frac{-\\sqrt{4 + \\frac{1}{x^2}} + 1}{1 - \\frac{3}{x}} = \\frac{-2 + 1}{1} = -1$.',
    },
  ],
};

// =============================================================================
// BÀI 4.2: HÀM SỐ LIÊN TỤC TẠI MỘT ĐIỂM & TRÊN KHOẢNG
// =============================================================================
export const LESSON_4_2_CONTINUITY: Lesson = {
  id: 'lesson-4-2',
  code: 'Bài 4.2',
  trackId: 'track-4-calculus',
  order: 2,
  title: 'Hàm số liên tục tại một điểm & trên khoảng',
  subtitle:
    'Kiểm tra nhanh điều kiện liên tục và tìm tham số $m$ bằng giới hạn trái/phải CALC',
  mode: 'casio',
  difficulty: 'easy',
  prerequisiteLabel: 'Nền tảng cần có: Bài 4.1',
  xpReward: 130,
  estimatedMinutes: 15,
  tags: ['CALC', 'Liên tục', 'Tham số m'],
  studyGuide: {
    overview:
      'Hàm số liên tục là cầu nối giữa Giới hạn và Đạo hàm. Trong đề TSA, 90% câu hỏi phần này yêu cầu **tìm tham số $m$ để hàm số cho bởi nhiều nhánh liên tục tại $x_0$**, hoặc **chứng minh phương trình có nghiệm trên khoảng $(a; b)$** bằng dấu $f(a) \\cdot f(b) < 0$.',
    coreFormulas: [
      {
        title: 'Điều kiện liên tục tại một điểm x₀',
        latex:
          '\\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = f(x_0)',
        note: 'Cả 3 đại lượng (giới hạn phải, giới hạn trái và giá trị tại điểm) phải cùng tồn tại hữu hạn và bằng nhau.',
      },
      {
        title: 'Dạng hàm 2 nhánh $x \\ne x_0$ và $x = x_0$',
        latex:
          'f \\text{ liên tục tại } x_0 \\iff \\lim_{x \\to x_0} f(x) = f(x_0)',
        note: 'Bấm CALC nhánh $x \\ne x_0$ tại $x_0 + 10^{-6}$ rồi cho bằng biểu thức nhánh $x = x_0$ để giải ra $m$.',
      },
      {
        title: 'Định lí giá trị trung gian (tồn tại nghiệm)',
        latex:
          'f \\text{ liên tục trên } [a; b] \\text{ và } f(a) \\cdot f(b) < 0 \\implies \\exists c \\in (a; b): f(c) = 0',
        note: 'Dùng TABLE quét đổi dấu $f(x)$ để đếm nhanh số nghiệm của phương trình bậc cao.',
      },
      {
        title: 'Điều kiện để phân thức dạng 0/0 có giới hạn hữu hạn',
        latex:
          '\\lim_{x \\to x_0} \\frac{P(x)}{x - x_0} \\text{ hữu hạn} \\implies P(x_0) = 0',
        note: 'Cực kỳ hữu ích cho câu hỏi nâng cao tìm tổng $a + b$ khi tử thức chứa 2 tham số!',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Hàm 2 nhánh chứa phân thức hoặc căn thức -> bấm `CALC` tại $x_0 + 10^{-6}$ tìm ngay giá trị giới hạn mà không cần nhân liên hợp.',
        'Đếm khoảng chứa nghiệm của đa thức bậc cao -> quét `TABLE` tìm các khoảng đổi dấu.',
      ],
      whenManual: [
        'Bài toán tử thức chứa 2 tham số $a, b$ như $\\frac{x^2 + ax + b}{x - 1}$ -> đặt $P(1) = 0$ suy ra ngay $a + b = -1$ trong 3 giây.',
      ],
      tsaTraps: [
        'Quên đổi sang chế độ **RAD** khi nhánh hàm có chứa $\\sin x, \\cos x$.',
        'Nhầm $f(x_0)$ vào nhánh không có dấu bằng (`<` hoặc `>`) thay vì nhánh có dấu bằng (`<=` hoặc `>=`).',
      ],
    },
    casioWorkflow: [
      {
        step: 1,
        title: 'Nhập biểu thức nhánh không chứa tham số $m$',
        keys: [{ label: 'a/b', variant: 'function' }],
        why: 'Tách riêng việc tính giới hạn số học để có giá trị chuẩn xác.',
        lcdPreview: '(√(x+3)-2)/(x-1)',
      },
      {
        step: 2,
        title: 'Bấm CALC tại $x_0 + 10^{-6}$ (hoặc $x_0 - 10^{-6}$)',
        keys: [
          { label: 'CALC', variant: 'action' },
          { label: '1', variant: 'number' },
          { label: '+', variant: 'operator' },
          { label: '10^x', variant: 'function' },
          { label: '-', variant: 'operator' },
          { label: '6', variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        why: 'Cho ra ngay giá trị giới hạn $\\lim_{x \\to x_0} f(x)$.',
        lcdPreview: 'Ans = 0.25 (= 1/4)',
      },
      {
        step: 3,
        title: 'Cho kết quả bằng nhánh còn lại tại $x_0$ để tìm $m$',
        keys: [{ label: '=', variant: 'equals' }],
        why: 'Giải phương trình bậc nhất đơn giản theo $m$ để chốt đáp án.',
        lcdPreview: 'f(1) = 1/4',
      },
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tìm tham số $m$ bằng CALC',
        problem:
          'Tìm $m$ để $f(x) = \\begin{cases} \\frac{x^2 - 3x + 2}{x - 2} & \\text{khi } x \\ne 2 \\\\ 2m - 3 & \\text{khi } x = 2 \\end{cases}$ liên tục tại $x = 2$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Nhập $\\frac{x^2 - 3x + 2}{x - 2}$, bấm `CALC` tại $x = 2 + 10^{-6}$.',
            keys: [
              { label: 'CALC', variant: 'action' },
              { label: '2', variant: 'number' },
              { label: '+', variant: 'operator' },
              { label: '10^x', variant: 'function' },
              { label: '-', variant: 'operator' },
              { label: '6', variant: 'number' },
              { label: '=', variant: 'equals' },
            ],
            lcdOutput: '1.000001 → 1',
          },
          {
            label: 'Bước 2',
            detail: 'Cho $f(2) = 1 \\iff 2m - 3 = 1 \\iff m = 2$.',
          },
        ],
        finalAnswer: '$m = 2$',
      },
      {
        title: 'Ví dụ 2: Mẹo khử mẫu dạng $\\frac{0}{0}$ có 2 tham số',
        problem:
          'Biết $f(x) = \\begin{cases} \\frac{x^2 + ax + b}{x - 1} & \\text{khi } x \\ne 1 \\\\ 5 & \\text{khi } x = 1 \\end{cases}$ liên tục tại $x = 1$. Tính $a + b$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Để giới hạn tại $x = 1$ hữu hạn (bằng $5$), tử số bắt buộc phải nhận $x = 1$ làm nghiệm.',
          },
          {
            label: 'Bước 2',
            detail: 'Thay $x = 1$ vào tử số: $1^2 + a(1) + b = 0 \\implies a + b = -1$.',
          },
        ],
        finalAnswer: '$a + b = -1$',
      },
    ],
  },
  questions: [
    {
      id: 'q-4-2-1',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Hàm số nào sau đây **gián đoạn** tại điểm $x = 2$?',
      hint: 'Hàm sơ cấp gián đoạn tại điểm không thuộc tập xác định (mẫu số bằng $0$).',
      options: [
        { id: 'opt-a', label: 'A', content: '$y = x^3 - 2x + 1$' },
        { id: 'opt-b', label: 'B', content: '$y = \\frac{x + 1}{x - 2}$' },
        { id: 'opt-c', label: 'C', content: '$y = \\sin x$' },
        { id: 'opt-d', label: 'D', content: '$y = \\frac{x}{x^2 + 4}$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra mẫu số tại $x = 2$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'Math ERROR',
          note: 'Tại $x = 2$, mẫu số $x - 2 = 0$ làm hàm không xác định nên gián đoạn.',
        },
      ],
      mathExplanation:
        'Hàm $y = \\frac{x + 1}{x - 2}$ có tập xác định $\\mathbb{R} \\setminus \\{2\\}$ nên gián đoạn tại $x = 2$. Ba hàm còn lại đều liên tục trên $\\mathbb{R}$.',
    },
    {
      id: 'q-4-2-2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'Tìm giá trị của tham số $m$ để hàm số $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{khi } x \\ne 3 \\\\ m & \\text{khi } x = 3 \\end{cases}$ liên tục tại $x = 3$.',
      hint: 'Bấm `CALC` phân thức $\\frac{x^2 - 9}{x - 3}$ tại $x = 3 + 10^{-6}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$m = 0$' },
        { id: 'opt-b', label: 'B', content: '$m = 3$' },
        { id: 'opt-c', label: 'C', content: '$m = 6$' },
        { id: 'opt-d', label: 'D', content: '$m = 9$' },
      ],
      correctOptionId: 'opt-c',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập $\\frac{x^2 - 9}{x - 3}$ và CALC tại $x = 3 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '3', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '6.000001 → m = 6',
          note: 'Để hàm liên tục thì $m = \\lim_{x \\to 3} f(x) = 6$.',
        },
      ],
      mathExplanation:
        'Ta có $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$. Để hàm số liên tục tại $x = 3$ thì $f(3) = 6 \\iff m = 6$.',
    },
    {
      id: 'q-4-2-3',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'Tìm tham số $m$ để hàm số $f(x) = \\begin{cases} 2x + m & \\text{khi } x \\ge 1 \\\\ x^2 + 5 & \\text{khi } x < 1 \\end{cases}$ liên tục tại $x = 1$.',
      hint: 'Cho giới hạn phải ($2(1) + m$) bằng giới hạn trái ($1^2 + 5$).',
      acceptedAnswers: ['4', '4.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập giá trị m...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính $f(1^-) = 1^2 + 5 = 6$ rồi giải $2 + m = 6$',
          keys: [
            { label: '6', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '4',
          note: 'Hai nhánh khớp nhau tại $x = 1$ khi $m = 4$.',
        },
      ],
      mathExplanation:
        'Ta có $\\lim_{x \\to 1^+} f(x) = f(1) = 2 + m$ và $\\lim_{x \\to 1^-} f(x) = 1^2 + 5 = 6$. Hàm liên tục tại $x = 1 \\iff 2 + m = 6 \\iff m = 4$.',
    },
    {
      id: 'q-4-2-4',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'Tìm tham số $a$ để hàm số $f(x) = \\begin{cases} \\frac{\\sqrt{x + 3} - 2}{x - 1} & \\text{khi } x \\ne 1 \\\\ a & \\text{khi } x = 1 \\end{cases}$ liên tục tại $x = 1$.',
      hint: 'Bấm `CALC` nhánh phân thức tại $x = 1 + 10^{-6}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$a = \\frac{1}{2}$' },
        { id: 'opt-b', label: 'B', content: '$a = \\frac{1}{4}$' },
        { id: 'opt-c', label: 'C', content: '$a = 1$' },
        { id: 'opt-d', label: 'D', content: '$a = 4$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'CALC biểu thức $\\frac{\\sqrt{x + 3} - 2}{x - 1}$ tại $x = 1 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '1', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '0.24999998 (= 1/4)',
          note: 'Giá trị giới hạn bằng $\\frac{1}{4}$, suy ra $a = \\frac{1}{4}$.',
        },
      ],
      mathExplanation:
        'Nhân liên hợp: $\\lim_{x \\to 1} \\frac{x + 3 - 4}{(x - 1)(\\sqrt{x + 3} + 2)} = \\lim_{x \\to 1} \\frac{1}{\\sqrt{x + 3} + 2} = \\frac{1}{4} \\implies a = \\frac{1}{4}$.',
    },
    {
      id: 'q-4-2-5',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'Tìm giá trị của $m$ để hàm số $f(x) = \\begin{cases} \\frac{x^2 - 3x + 2}{x - 2} & \\text{khi } x \\ne 2 \\\\ 2m - 3 & \\text{khi } x = 2 \\end{cases}$ liên tục tại $x = 2$.',
      hint: 'Tính $\\lim_{x \\to 2} \\frac{x^2 - 3x + 2}{x - 2}$ bằng `CALC`, rồi giải $2m - 3 = L$.',
      acceptedAnswers: ['2', '2.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập giá trị m...',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'CALC phân thức tại $x = 2 + 10^{-6}$',
          keys: [{ label: 'CALC', variant: 'action' }],
          screenPreview: '1.000001 → L = 1',
          note: 'Giải $2m - 3 = 1 \\iff m = 2$.',
        },
      ],
      mathExplanation:
        'Ta có $\\lim_{x \\to 2} \\frac{(x - 1)(x - 2)}{x - 2} = 1$. Hàm liên tục tại $x = 2 \\iff 2m - 3 = 1 \\iff m = 2$.',
    },
    {
      id: 'q-4-2-6',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Tìm tham số $k$ để hàm số $f(x) = \\begin{cases} \\frac{\\sqrt{2x + 1} - 3}{x - 4} & \\text{khi } x > 4 \\\\ kx + 1 & \\text{khi } x \\le 4 \\end{cases}$ liên tục tại $x = 4$.',
      hint: 'Tính giới hạn phải bằng `CALC` tại $x = 4 + 10^{-6}$, sau đó cho bằng $4k + 1$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$k = -\\frac{1}{6}$' },
        { id: 'opt-b', label: 'B', content: '$k = \\frac{1}{6}$' },
        { id: 'opt-c', label: 'C', content: '$k = -\\frac{1}{3}$' },
        { id: 'opt-d', label: 'D', content: '$k = \\frac{1}{3}$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'CALC nhánh $x > 4$ tại $x = 4 + 10^{-6}$',
          keys: [{ label: 'CALC', variant: 'action' }],
          screenPreview: '0.333333 (= 1/3)',
          note: 'Cho $4k + 1 = \\frac{1}{3} \\implies 4k = -\\frac{2}{3} \\implies k = -\\frac{1}{6}$.',
        },
      ],
      mathExplanation:
        '$\\lim_{x \\to 4^+} \\frac{2x + 1 - 9}{(x - 4)(\\sqrt{2x + 1} + 3)} = \\frac{2}{3 + 3} = \\frac{1}{3}$. Để hàm liên tục tại $x = 4$ thì $4k + 1 = \\frac{1}{3} \\iff k = -\\frac{1}{6}$.',
    },
    {
      id: 'q-4-2-7',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1} & \\text{khi } x > 1 \\\\ 2x & \\text{khi } x \\le 1 \\end{cases}$. Xét tính đúng/sai của các khẳng định sau:',
      hint: 'Tính riêng $f(1)$, $\\lim_{x \\to 1^+} f(x)$ và $\\lim_{x \\to 1^-} f(x)$ rồi đối chiếu.',
      casioModeHint: 'CALC',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: '$f(1) = 2$.',
          isTrue: true,
          explanation: 'Vì $x = 1$ thuộc nhánh $x \\le 1$ nên $f(1) = 2(1) = 2$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: '$\\lim_{x \\to 1^+} f(x) = 2$.',
          isTrue: true,
          explanation: '$\\lim_{x \\to 1^+} \\frac{x^2 - 1}{x - 1} = \\lim_{x \\to 1^+} (x + 1) = 2$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: '$\\lim_{x \\to 1^-} f(x) = 1$.',
          isTrue: false,
          explanation: '$\\lim_{x \\to 1^-} (2x) = 2 \\ne 1$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Hàm số $f(x)$ liên tục trên $\\mathbb{R}$.',
          isTrue: true,
          explanation:
            'Cả hai nhánh đều liên tục trên từng khoảng tương ứng và khớp nhau tại $x = 1$ ($2 = 2 = 2$), nên liên tục trên $\\mathbb{R}$.',
        },
      ],
      mathExplanation:
        'Tại $x = 1$, ta có $\\lim_{x \\to 1^+} f(x) = \\lim_{x \\to 1^-} f(x) = f(1) = 2$, suy ra hàm số liên tục tại $x = 1$ và do đó liên tục trên toàn bộ $\\mathbb{R}$.',
    },
    {
      id: 'q-4-2-8',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Tìm giá trị dương của tham số $a$ để hàm số $f(x) = \\begin{cases} \\frac{\\sin(2x)}{x} & \\text{khi } x \\ne 0 \\\\ a^2 - 2 & \\text{khi } x = 0 \\end{cases}$ liên tục tại $x = 0$.',
      hint: 'Đổi sang chế độ **RAD**, bấm `CALC` cho $\\frac{\\sin(2x)}{x}$ tại $x = 10^{-6}$ rồi giải $a^2 - 2 = L$ với $a > 0$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$a = 1$' },
        { id: 'opt-b', label: 'B', content: '$a = 2$' },
        { id: 'opt-c', label: 'C', content: '$a = \\sqrt{2}$' },
        { id: 'opt-d', label: 'D', content: '$a = 4$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Đổi sang RAD và CALC $\\frac{\\sin(2x)}{x}$ tại $x = 10^{-6}$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: 'MENU', variant: 'menu' },
            { label: 'CALC', variant: 'action' },
          ],
          screenPreview: 'R | Ans = 2',
          note: 'Giải $a^2 - 2 = 2 \\iff a^2 = 4 \\implies a = 2$ (vì $a > 0$).',
        },
      ],
      mathExplanation:
        'Ta có $\\lim_{x \\to 0} \\frac{\\sin(2x)}{x} = 2$. Hàm liên tục tại $x = 0 \\iff a^2 - 2 = 2 \\iff a = \\pm 2$. Vì $a > 0$ nên $a = 2$.',
    },
    {
      id: 'q-4-2-9',
      type: 'short-answer',
      difficulty: 'hard',
      prompt:
        'Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 + ax + b}{x - 1} & \\text{khi } x \\ne 1 \\\\ 5 & \\text{khi } x = 1 \\end{cases}$ liên tục tại $x = 1$. Tính tổng $S = a + b$.',
      hint: 'Để giới hạn tại $x = 1$ tồn tại hữu hạn (không ra vô cực), tử số $x^2 + ax + b$ bắt buộc phải bằng $0$ tại $x = 1$!',
      acceptedAnswers: ['-1'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập tổng a + b...',
      casioModeHint: 'COMP',
      mathExplanation:
        'Vì mẫu số tiến về $0$ khi $x \\to 1$, để $\\lim_{x \\to 1} \\frac{x^2 + ax + b}{x - 1} = 5$ (hữu hạn) thì tử số phải có nghiệm $x = 1$, tức $1^2 + a(1) + b = 0 \\iff a + b = -1$. (Cụ thể $a = 3, b = -4$).',
    },
    {
      id: 'q-4-2-10',
      type: 'true-false',
      difficulty: 'hard',
      prompt:
        'Xét phương trình $x^3 - 3x + 1 = 0$, đặt $f(x) = x^3 - 3x + 1$. Xét tính đúng/sai của các khẳng định sau:',
      hint: 'Dùng TABLE (MENU 8) chạy $x \\in [-2; 2]$ với $Step = 1$ để xem dấu $f(-2), f(-1), f(0), f(1), f(2)$.',
      casioModeHint: 'TABLE',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Hàm số $f(x)$ liên tục trên $\\mathbb{R}$.',
          isTrue: true,
          explanation: '$f(x)$ là hàm đa thức nên liên tục trên toàn bộ $\\mathbb{R}$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content:
            'Vì $f(0) \\cdot f(1) < 0$ nên phương trình có ít nhất một nghiệm trong khoảng $(0; 1)$.',
          isTrue: true,
          explanation: '$f(0) = 1 > 0$ và $f(1) = -1 < 0 \\implies f(0)f(1) < 0$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Phương trình không có nghiệm nào trong khoảng $(-2; 0)$.',
          isTrue: false,
          explanation:
            'Ta có $f(-2) = -1 < 0$ và $f(0) = 1 > 0 \\implies f(-2)f(0) < 0$, nên có ít nhất 1 nghiệm trong $(-2; 0)$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Phương trình đã cho có đúng $3$ nghiệm thực phân biệt.',
          isTrue: true,
          explanation:
            'Hàm đổi dấu trên $3$ khoảng rời nhau $(-2; 0)$, $(0; 1)$ và $(1; 2)$ (vì $f(2) = 3 > 0$), mà đa thức bậc 3 có tối đa 3 nghiệm nên có đúng 3 nghiệm.',
        },
      ],
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Quét TABLE $f(x) = x^3 - 3x + 1$ trên $[-2; 2]$, $Step = 1$',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
          ],
          screenPreview: 'f(-2)=-1 | f(0)=1 | f(1)=-1 | f(2)=3',
          note: 'Đổi dấu $3$ lần trên $3$ khoảng liên tiếp $\\implies$ có đúng $3$ nghiệm thực.',
        },
      ],
      mathExplanation:
        'Ta có $f(-2) = -1$, $f(0) = 1$, $f(1) = -1$, $f(2) = 3$. Theo định lí giá trị trung gian, phương trình có nghiệm trong mỗi khoảng $(-2; 0)$, $(0; 1)$, $(1; 2)$ — tổng cộng đúng $3$ nghiệm thực phân biệt.',
    },
  ],
};

// =============================================================================
// BÀI 4.3: ĐẠO HÀM CƠ BẢN & TIẾP TUYẾN CỦA ĐỒ THỊ HÀM SỐ (d/dx)
// =============================================================================
export const LESSON_4_3_DERIVATIVES_TANGENT: Lesson = {
  id: 'lesson-4-3',
  code: 'Bài 4.3',
  trackId: 'track-4-calculus',
  order: 3,
  title: 'Đạo hàm cơ bản & Tiếp tuyến của đồ thị hàm số ($\\frac{d}{dx}$)',
  subtitle:
    'Bảng đạo hàm, quy tắc hàm hợp, phím d/dx (SHIFT + ∫) kiểm tra công thức và viết phương trình tiếp tuyến',
  mode: 'casio',
  difficulty: 'easy',
  prerequisiteLabel: 'Nền tảng cần có: Bài 4.2',
  xpReward: 130,
  estimatedMinutes: 16,
  tags: ['d/dx', 'Đạo hàm', 'Tiếp tuyến'],
  studyGuide: {
    overview:
      'Đạo hàm là công cụ đo tốc độ biến thiên tức thời và là chìa khóa cho toàn bộ phần khảo sát hàm số. Trên Casio fx-580VN X, phím đạo hàm số **`d/dx`** (`SHIFT` + `∫`) giúp bạn tính trực tiếp $f\'(x_0)$, kiểm tra công thức đạo hàm trắc nghiệm trong 5 giây và viết ngay phương trình tiếp tuyến!',
    coreFormulas: [
      {
        title: 'Bảng đạo hàm sơ cấp & hàm hợp',
        latex:
          '(x^n)\' = n x^{n-1} \\quad ; \\quad (\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}} \\quad ; \\quad (\\sin u)\' = u\' \\cos u',
        note: 'Luôn nhân thêm $u\'$ khi tính đạo hàm hàm hợp (ví dụ $(\\sin 2x)\' = 2\\cos 2x$).',
      },
      {
        title: 'Đạo hàm nhanh hàm phân thức bậc nhất',
        latex:
          '\\left(\\frac{ax + b}{cx + d}\\right)\' = \\frac{ad - bc}{(cx + d)^2}',
        note: 'Mẹo nhớ: nhân chéo từ trái xuống phải trừ đi tích chéo ngược lại, chia bình phương mẫu.',
      },
      {
        title: 'Phương trình tiếp tuyến tại điểm M(x₀; y₀)',
        latex: 'y = f\'(x_0)(x - x_0) + f(x_0)',
        note: 'Trong đó $k = f\'(x_0)$ là hệ số góc tiếp tuyến. Hai đường song song có $k_1 = k_2$; hai đường vuông góc có $k_1 \\cdot k_2 = -1$.',
      },
      {
        title: 'Ý nghĩa vật lí của đạo hàm',
        latex: 'v(t) = s\'(t) \\qquad ; \\qquad a(t) = v\'(t) = s\'\'(t)',
        note: 'Vận tốc tức thời là đạo hàm bậc nhất của quãng đường; gia tốc là đạo hàm của vận tốc.',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Tính $f\'(x_0)$ hoặc hệ số góc tiếp tuyến tại $x_0$ -> bấm thẳng `SHIFT + ∫` (`d/dx`) không cần đạo hàm tay.',
        'Trắc nghiệm hỏi "Đạo hàm của $f(x)$ là biểu thức nào?" -> bấm `d/dx(f(x))|_{x=1.23} - Đáp_án(1.23)`, đáp án nào ra $0$ là ĐÚNG!',
      ],
      whenManual: [
        'Đạo hàm đa thức đơn giản như $x^3 - 2x^2 + 5x$ hoặc phân thức bậc nhất -> nhẩm tay mất 3 giây.',
        'Tìm tiếp tuyến song song/vuông góc đường thẳng $y = kx + b$ -> giải phương trình $f\'(x_0) = k$ (hoặc $-\\frac{1}{k}$).',
      ],
      tsaTraps: [
        'Quên nhân thêm $u\'$ khi đạo hàm hàm hợp (ví dụ nhầm $(\\sin(2x+1))\' = \\cos(2x+1)$ thay vì $2\\cos(2x+1)$).',
        'Khi kiểm tra công thức đạo hàm lượng giác bằng `d/dx`, quên đổi máy sang **RAD**!',
        'Khi viết tiếp tuyến song song $d: y = kx + b$, quên loại tiếp tuyến bị **trùng** với đường thẳng $d$.',
      ],
    },
    casioWorkflow: [
      {
        step: 1,
        title: 'Mở khung đạo hàm số `d/dx` bằng phím SHIFT + ∫',
        keys: [
          { label: 'SHIFT', variant: 'shift' },
          { label: '∫', variant: 'function' },
        ],
        why: 'Khung `d/dx( □ )|_{x=□}` cho phép máy tính đạo hàm xấp xỉ siêu chính xác tại bất kì điểm $x_0$ nào.',
        lcdPreview: 'd/dx( □ )|x=□',
      },
      {
        step: 2,
        title: 'Nhập hàm số $f(x)$ và giá trị $x_0$ rồi nhấn `=`',
        keys: [
          { label: '▶', variant: 'nav' },
          { label: 'x0', variant: 'text' },
          { label: '=', variant: 'equals' },
        ],
        why: 'Nhận ngay hệ số góc tiếp tuyến $k = f\'(x_0)$ hoặc vận tốc tức thời $v(t_0)$.',
        lcdPreview: 'd/dx(x³-3x+2)|x=2 = 9',
      },
      {
        step: 3,
        title: 'Mẹo thử đáp án công thức đạo hàm tại $x = 1.23$',
        keys: [
          { label: '-', variant: 'operator' },
          { label: 'Ans', variant: 'action' },
        ],
        why: 'Lấy `d/dx(đề)|_{x=1.23}` trừ đi giá trị từng đáp án tại $x = 1.23$: đáp án đúng sẽ cho hiệu bằng `0`.',
        lcdPreview: 'Hiệu = 0 → Đáp án ĐÚNG',
      },
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tìm phương trình tiếp tuyến bằng `d/dx`',
        problem:
          'Viết phương trình tiếp tuyến của đồ thị $y = x^2 - 4x + 5$ tại điểm $M(3; 2)$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Bấm `SHIFT + ∫` tính hệ số góc $k = y\'(3)$.',
            keys: [
              { label: 'SHIFT', variant: 'shift' },
              { label: '∫', variant: 'function' },
              { label: '=', variant: 'equals' },
            ],
            lcdOutput: 'd/dx(x²-4x+5)|x=3 = 2',
          },
          {
            label: 'Bước 2',
            detail: 'Thay vào công thức: $y = 2(x - 3) + 2 = 2x - 4$.',
          },
        ],
        finalAnswer: '$y = 2x - 4$',
      },
      {
        title: 'Ví dụ 2: Tính vận tốc tức thời bằng `d/dx`',
        problem:
          'Chất điểm chuyển động theo phương trình $s(t) = t^3 - 3t^2 + 9t$. Tính vận tốc tại $t = 3\\text{ s}$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Vì $v(3) = s\'(3)$, bấm `SHIFT + ∫` nhập $x^3 - 3x^2 + 9x$ tại $x = 3$.',
            keys: [
              { label: 'SHIFT', variant: 'shift' },
              { label: '∫', variant: 'function' },
              { label: '=', variant: 'equals' },
            ],
            lcdOutput: '18',
          },
        ],
        finalAnswer: '$v(3) = 18\\text{ m/s}$',
      },
    ],
  },
  questions: [
    {
      id: 'q-4-3-1',
      type: 'multiple-choice',
      difficulty: 'very-easy',
      prompt: 'Đạo hàm của hàm số $y = x^3 - 2x^2 + 5x - 1$ tại $x = 1$ bằng:',
      hint: 'Bấm `SHIFT + ∫` (`d/dx`) nhập $x^3 - 2x^2 + 5x - 1$ tại $x = 1$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$2$' },
        { id: 'opt-b', label: 'B', content: '$3$' },
        { id: 'opt-c', label: 'C', content: '$4$' },
        { id: 'opt-d', label: 'D', content: '$6$' },
      ],
      correctOptionId: 'opt-c',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm `d/dx(x^3 - 2x^2 + 5x - 1)` tại $x = 1$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '4',
          note: 'Kết quả đạo hàm tại $x = 1$ là $4$.',
        },
      ],
      mathExplanation:
        'Ta có $y\' = 3x^2 - 4x + 5 \\implies y\'(1) = 3(1) - 4(1) + 5 = 4$.',
    },
    {
      id: 'q-4-3-2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt: 'Đạo hàm của hàm số $y = \\frac{2x + 1}{x - 1}$ là:',
      hint: 'Dùng công thức $\\frac{ad - bc}{(cx + d)^2}$ hoặc bấm `d/dx` tại $x = 2$ rồi thử các đáp án.',
      options: [
        { id: 'opt-a', label: 'A', content: '$y\' = \\frac{-3}{(x - 1)^2}$' },
        { id: 'opt-b', label: 'B', content: '$y\' = \\frac{3}{(x - 1)^2}$' },
        { id: 'opt-c', label: 'C', content: '$y\' = \\frac{-1}{(x - 1)^2}$' },
        { id: 'opt-d', label: 'D', content: '$y\' = \\frac{1}{(x - 1)^2}$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm `d/dx((2x+1)/(x-1))` tại $x = 2$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '-3',
          note: 'Tại $x = 2$, chỉ có đáp án A cho $\\frac{-3}{(2 - 1)^2} = -3$.',
        },
      ],
      mathExplanation:
        'Áp dụng công thức đạo hàm phân thức bậc nhất: $y\' = \\frac{2(-1) - 1 \\cdot 1}{(x - 1)^2} = \\frac{-3}{(x - 1)^2}$.',
    },
    {
      id: 'q-4-3-3',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'Tính giá trị đạo hàm $f\'(4)$ của hàm số $f(x) = \\sqrt{x^2 + 9}$ (nhập số thập phân hoặc phân số).',
      hint: 'Bấm trực tiếp `d/dx(√(x²+9))` tại $x = 4$.',
      acceptedAnswers: ['0.8', '4/5'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập kết quả (VD: 0.8)...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm `d/dx(√(x²+9))` tại $x = 4$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '0.8 (= 4/5)',
          note: 'Kết quả là $0.8 = \\frac{4}{5}$.',
        },
      ],
      mathExplanation:
        'Ta có $f\'(x) = \\frac{2x}{2\\sqrt{x^2 + 9}} = \\frac{x}{\\sqrt{x^2 + 9}} \\implies f\'(4) = \\frac{4}{\\sqrt{16 + 9}} = \\frac{4}{5} = 0{,}8$.',
    },
    {
      id: 'q-4-3-4',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'Hệ số góc của tiếp tuyến với đồ thị hàm số $y = x^3 - 3x + 2$ tại điểm có hoành độ $x_0 = 2$ bằng:',
      hint: 'Hệ số góc tiếp tuyến chính là $k = y\'(2)$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$3$' },
        { id: 'opt-b', label: 'B', content: '$4$' },
        { id: 'opt-c', label: 'C', content: '$6$' },
        { id: 'opt-d', label: 'D', content: '$9$' },
      ],
      correctOptionId: 'opt-d',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm `d/dx(x^3 - 3x + 2)` tại $x = 2$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '9',
          note: 'Hệ số góc tiếp tuyến là $k = 9$.',
        },
      ],
      mathExplanation:
        'Ta có $y\' = 3x^2 - 3 \\implies k = y\'(2) = 3(2)^2 - 3 = 9$.',
    },
    {
      id: 'q-4-3-5',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Phương trình tiếp tuyến của đồ thị hàm số $y = x^2 - 4x + 5$ tại điểm $M(3; 2)$ là:',
      hint: 'Tính $k = y\'(3)$ rồi thay vào $y = k(x - 3) + 2$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$y = 2x + 4$' },
        { id: 'opt-b', label: 'B', content: '$y = 2x - 4$' },
        { id: 'opt-c', label: 'C', content: '$y = -2x + 8$' },
        { id: 'opt-d', label: 'D', content: '$y = 4x - 10$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm `d/dx(x^2 - 4x + 5)` tại $x = 3$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '2',
          note: 'Thay $k = 2$: $y = 2(x - 3) + 2 = 2x - 4$.',
        },
      ],
      mathExplanation:
        'Ta có $y\' = 2x - 4 \\implies y\'(3) = 2$. Phương trình tiếp tuyến tại $M(3; 2)$ là $y = 2(x - 3) + 2 = 2x - 4$.',
    },
    {
      id: 'q-4-3-6',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'Tính đạo hàm cấp hai $f\'\'(1)$ của hàm số $f(x) = x^4 - x^3 + 2x^2$.',
      hint: 'Tính đạo hàm hai lần liên tiếp: $f\'(x) = 4x^3 - 3x^2 + 4x$, rồi tính $f\'\'(1)$ bằng tay hoặc bấm `d/dx` của $f\'(x)$ tại $x = 1$.',
      acceptedAnswers: ['10', '10.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập giá trị f\'\'(1)...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm `d/dx(4x^3 - 3x^2 + 4x)` tại $x = 1$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '10',
          note: 'Đạo hàm của $f\'(x)$ tại $x = 1$ bằng $10$.',
        },
      ],
      mathExplanation:
        'Ta có $f\'(x) = 4x^3 - 3x^2 + 4x$ và $f\'\'(x) = 12x^2 - 6x + 4$. Do đó $f\'\'(1) = 12 - 6 + 4 = 10$.',
    },
    {
      id: 'q-4-3-7',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt: 'Đạo hàm của hàm hợp $y = \\sin(2x + 1)$ là:',
      hint: 'Nhớ công thức $(\\sin u)\' = u\' \\cos u$, hoặc đổi máy sang **RAD** rồi thử `d/dx` tại $x = 0.5$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$y\' = \\cos(2x + 1)$' },
        { id: 'opt-b', label: 'B', content: '$y\' = 2\\cos(2x + 1)$' },
        { id: 'opt-c', label: 'C', content: '$y\' = -2\\cos(2x + 1)$' },
        { id: 'opt-d', label: 'D', content: '$y\' = -2\\sin(2x + 1)$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Đổi sang RAD và bấm `d/dx(sin(2x+1))|_{x=0.5} - 2cos(2)`',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '0',
          note: 'Hiệu bằng $0$ khẳng định đáp án B chính xác.',
        },
      ],
      mathExplanation:
        'Áp dụng quy tắc đạo hàm hàm hợp với $u = 2x + 1$: $y\' = (2x + 1)\' \\cos(2x + 1) = 2\\cos(2x + 1)$.',
    },
    {
      id: 'q-4-3-8',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'Cho đồ thị $(C): y = x^3 - 3x^2 + 2$ và điểm $M(1; 0) \\in (C)$. Xét tính đúng/sai của các khẳng định sau:',
      hint: 'Tính $k = y\'(1) = -3$ bằng `d/dx`, sau đó viết phương trình tiếp tuyến tại $M(1; 0)$.',
      casioModeHint: 'COMP',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Hệ số góc tiếp tuyến của $(C)$ tại $M$ bằng $-3$.',
          isTrue: true,
          explanation: '$y\' = 3x^2 - 6x \\implies y\'(1) = 3 - 6 = -3$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Phương trình tiếp tuyến của $(C)$ tại $M$ là $y = -3x + 3$.',
          isTrue: true,
          explanation: '$y = -3(x - 1) + 0 = -3x + 3$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Tiếp tuyến tại $M$ cắt trục tung tại điểm có tung độ bằng $-3$.',
          isTrue: false,
          explanation: 'Thay $x = 0$ vào $y = -3x + 3$ được tung độ giao điểm là $3$, không phải $-3$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content:
            'Tiếp tuyến tại $M$ vuông góc với đường thẳng $d: y = \\frac{1}{3}x + 1$.',
          isTrue: true,
          explanation: 'Tích hai hệ số góc là $(-3) \\cdot \\frac{1}{3} = -1$ nên hai đường thẳng vuông góc.',
        },
      ],
      mathExplanation:
        'Hệ số góc tại $M(1; 0)$ là $y\'(1) = -3$, suy ra tiếp tuyến $y = -3x + 3$. Tiếp tuyến cắt $Oy$ tại $(0; 3)$ và vuông góc với $y = \\frac{1}{3}x + 1$.',
    },
    {
      id: 'q-4-3-9',
      type: 'short-answer',
      difficulty: 'hard',
      prompt:
        'Một chất điểm chuyển động có phương trình $s(t) = t^3 - 3t^2 + 9t$ ($s$ tính bằng mét, $t$ tính bằng giây). Tính vận tốc tức thời của chất điểm tại thời điểm $t = 3\\text{ s}$.',
      hint: 'Vận tốc tức thời là $v(3) = s\'(3)$. Bấm thẳng `d/dx(x^3 - 3x^2 + 9x)` tại $x = 3$.',
      acceptedAnswers: ['18', '18.0'],
      numericTolerance: 1e-2,
      placeholder: 'Nhập vận tốc...',
      unit: 'm/s',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm `d/dx(x^3 - 3x^2 + 9x)` tại $x = 3$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '18',
          note: 'Vận tốc tại $t = 3\\text{ s}$ là $18\\text{ m/s}$.',
        },
      ],
      mathExplanation:
        'Vận tốc tức thời là $v(t) = s\'(t) = 3t^2 - 6t + 9$. Tại $t = 3\\text{ s}$: $v(3) = 3(9) - 6(3) + 9 = 18\\text{ m/s}$.',
    },
    {
      id: 'q-4-3-10',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'Có bao nhiêu tiếp tuyến của đồ thị $(C): y = x^3 - 3x + 1$ song song với đường thẳng $d: y = 9x + 5$?',
      hint: 'Giải $y\'(x_0) = 9 \\iff 3x_0^2 - 3 = 9$, sau đó viết thử từng tiếp tuyến để kiểm tra xem có đường nào bị trùng với $d$ không.',
      options: [
        { id: 'opt-a', label: 'A', content: '$0$' },
        { id: 'opt-b', label: 'B', content: '$1$' },
        { id: 'opt-c', label: 'C', content: '$2$' },
        { id: 'opt-d', label: 'D', content: '$3$' },
      ],
      correctOptionId: 'opt-c',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải $3x^2 - 12 = 0$ tìm được $x_0 = 2$ và $x_0 = -2$',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
          ],
          screenPreview: 'x1 = 2,  x2 = -2',
          note: 'Kiểm tra hệ số tự do: $y(2) - 9(2) = -15 \\ne 5$ và $y(-2) - 9(-2) = 17 \\ne 5$ -> cả 2 tiếp tuyến đều song song (không trùng $d$).',
        },
      ],
      mathExplanation:
        'Tiếp tuyến song song với $d: y = 9x + 5$ có hệ số góc $k = 9 \\iff 3x_0^2 - 3 = 9 \\iff x_0 = \\pm 2$. Tại $x_0 = 2$ được $y = 9x - 15$; tại $x_0 = -2$ được $y = 9x + 17$. Cả $2$ đường đều không trùng $d$, nên có $2$ tiếp tuyến thỏa mãn.',
    },
  ],
};

// =============================================================================
// BÀI 4.4: ĐỌC BẢNG BIẾN THIÊN & NHẬN DIỆN ĐỒ THỊ HÀM SỐ CƠ BẢN
// =============================================================================
export const LESSON_4_4_BBT_GRAPHS: Lesson = {
  id: 'lesson-4-4',
  code: 'Bài 4.4',
  trackId: 'track-4-calculus',
  order: 4,
  title: 'Đọc Bảng biến thiên & Nhận diện Đồ thị hàm số cơ bản',
  subtitle:
    'Phân tích nhanh dấu hệ số $a, b, c, d$, cực trị và tiệm cận của hàm bậc ba, trùng phương & phân thức',
  mode: 'thinking',
  difficulty: 'medium',
  prerequisiteLabel: 'Nền tảng cần có: Bài 4.3',
  xpReward: 150,
  estimatedMinutes: 18,
  tags: ['Tư duy đồ thị', 'Bảng biến thiên', 'Nhận diện hệ số'],
  studyGuide: {
    overview:
      'Trước khi giải các bài tương giao hàm hợp khó ở Bài 4.8, bạn cần đọc thông thạo **Bảng biến thiên (BBT)** và **Nhận diện đồ thị** của 3 họ hàm kinh điển: Bậc ba ($ax^3 + bx^2 + cx + d$), Trùng phương ($ax^4 + bx^2 + c$) và Phân thức bậc nhất ($\\frac{ax + b}{cx + d}$). Nắm chắc quy tắc 4 bước nhìn nhánh – cắt trục – cực trị – tiệm cận, bạn sẽ chọn đúng đáp án trong 10 giây mà không cần tính toán!',
    coreFormulas: [
      {
        title: 'Hàm bậc ba y = ax³ + bx² + cx + d',
        latex:
          '\\lim_{x \\to +\\infty} y = +\\infty \\iff a > 0 \\quad ; \\quad x_1 + x_2 = -\\frac{2b}{3a} \\quad ; \\quad x_1 x_2 = \\frac{c}{3a}',
        note: 'Nhánh ngoài cùng bên phải đi lên $\\Rightarrow a > 0$; giao $Oy$ cho ngay dấu $d = y(0)$; dùng Vi-ét cực trị suy ra dấu $b, c$.',
      },
      {
        title: 'Hàm trùng phương y = ax⁴ + bx² + c',
        latex:
          '\\text{Có } 3 \\text{ cực trị} \\iff a \\cdot b < 0 \\qquad ; \\qquad \\text{Có } 1 \\text{ cực trị} \\iff a \\cdot b \\ge 0',
        note: 'Đồ thị luôn đối xứng qua trục $Oy$: hình chữ **W** ($a > 0, b < 0$), hình chữ **M** ($a < 0, b > 0$).',
      },
      {
        title: 'Hàm phân thức y = (ax + b)/(cx + d)',
        latex:
          '\\text{TCĐ: } x = -\\frac{d}{c} \\quad ; \\quad \\text{TCN: } y = \\frac{a}{c} \\quad ; \\quad \\text{Tâm đối xứng } I\\left(-\\frac{d}{c}; \\frac{a}{c}\\right)',
        note: 'Hai nhánh đồ thị đi lên từ trái sang phải $\\iff ad - bc > 0$ (đồng biến); đi xuống $\\iff ad - bc < 0$ (nghịch biến).',
      },
      {
        title: 'Đọc khoảng đơn điệu & cực trị từ BBT',
        latex:
          'f\'(x) > 0 \\iff \\text{mũi tên đi lên (đồng biến)} \\quad ; \\quad f\'(x) < 0 \\iff \\text{mũi tên đi xuống (nghịch biến)}',
        note: 'Luôn đọc khoảng đồng biến/nghịch biến theo dòng **$x$** (không đọc theo dòng $y$!).',
      },
    ],
    recognitionTips: {
      whenCasio: [
        'Khi đề cho sẵn 4 công thức hàm ở 4 đáp án A, B, C, D và hỏi đồ thị là của hàm nào -> dùng `CALC` thay tọa độ 1–2 điểm đi qua (như giao $Oy$, cực trị) để loại trừ siêu tốc.',
      ],
      whenManual: [
        'Khi đề chỉ cho hình vẽ đồ thị/BBT và hỏi dấu của $a, b, c, d$ -> áp dụng quy tắc 4 bước: (1) Nhánh phải $\\to a$; (2) Giao $Oy \\to d/c$; (3) Vị trí cực trị / tiệm cận $\\to b, c$.',
      ],
      tsaTraps: [
        'Đọc nhầm **khoảng đơn điệu** theo giá trị dòng $y$ thay vì dòng $x$.',
        'Nhầm lẫn dấu trong Vi-ét cực trị bậc ba: $x_1 + x_2 = -\\frac{2b}{3a}$ (có dấu trừ đằng trước!).',
        'Trong hàm phân thức $y = \\frac{ax + b}{x + c}$, quên dấu trừ ở tiệm cận đứng $x = -c$.',
      ],
    },
    workedExamples: [
      {
        title: 'Ví dụ 1: Xác định dấu $a, b, c$ của hàm bậc ba từ vị trí cực trị',
        problem:
          'Cho hàm số $y = ax^3 + bx^2 + cx + d$ có $\\lim_{x \\to +\\infty} y = +\\infty$, đạt cực trị tại $x_1 = 1$ và $x_2 = 3$. Xác định dấu của $a, b, c$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Nhánh bên phải đi lên ($\\lim_{x \\to +\\infty} y = +\\infty$) suy ra $a > 0$.',
          },
          {
            label: 'Bước 2',
            detail: 'Hai điểm cực trị là nghiệm của $y\' = 3ax^2 + 2bx + c = 0$. Theo Vi-ét: $x_1 + x_2 = -\\frac{2b}{3a} = 4 > 0$, mà $a > 0 \\implies b < 0$.',
          },
          {
            label: 'Bước 3',
            detail: 'Tích hai nghiệm: $x_1 x_2 = \\frac{c}{3a} = 3 > 0$, mà $a > 0 \\implies c > 0$.',
          },
        ],
        finalAnswer: '$a > 0,\\; b < 0,\\; c > 0$',
      },
      {
        title: 'Ví dụ 2: Tìm hệ số hàm phân thức từ tiệm cận & điểm đi qua',
        problem:
          'Đồ thị hàm số $y = \\frac{2x + b}{x + c}$ có tiệm cận đứng $x = -3$ và đi qua điểm $A(0; 2)$. Tính $b + c$.',
        steps: [
          {
            label: 'Bước 1',
            detail: 'Tiệm cận đứng là nghiệm mẫu $x + c = 0 \\iff x = -c$. Theo đề $-c = -3 \\implies c = 3$.',
          },
          {
            label: 'Bước 2',
            detail: 'Đồ thị đi qua $A(0; 2)$ nên $y(0) = \\frac{b}{c} = \\frac{b}{3} = 2 \\implies b = 6$.',
          },
        ],
        finalAnswer: '$b + c = 6 + 3 = 9$',
      },
    ],
  },
  questions: [
    {
      id: 'q-4-4-1',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'Hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ có nhánh ngoài cùng bên phải đi xuống ($\\lim_{x \\to +\\infty} y = -\\infty$) và cắt trục tung $Oy$ tại điểm có tung độ dương. Khẳng định nào sau đây đúng?',
      hint: 'Nhánh phải đi xuống cho biết dấu $a$; giao trục tung $Oy$ tại $x = 0$ cho biết dấu $d$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$a > 0,\\; d > 0$' },
        { id: 'opt-b', label: 'B', content: '$a > 0,\\; d < 0$' },
        { id: 'opt-c', label: 'C', content: '$a < 0,\\; d < 0$' },
        { id: 'opt-d', label: 'D', content: '$a < 0,\\; d > 0$' },
      ],
      correctOptionId: 'opt-d',
      mathExplanation:
        'Vì $\\lim_{x \\to +\\infty} y = -\\infty$ nên $a < 0$. Giao với trục tung là $(0; d)$ nằm phía trên trục hoành nên $d > 0$.',
    },
    {
      id: 'q-4-4-2',
      type: 'multiple-choice',
      difficulty: 'easy',
      prompt:
        'Hàm số trùng phương $y = ax^4 + bx^2 + c$ ($a \\ne 0$) có đúng $3$ điểm cực trị khi và chỉ khi:',
      hint: 'Giải $y\' = 4ax^3 + 2bx = 2x(2ax^2 + b) = 0$: để có $3$ nghiệm phân biệt thì $x^2 = -\\frac{b}{2a} > 0$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$a \\cdot b < 0$' },
        { id: 'opt-b', label: 'B', content: '$a \\cdot b > 0$' },
        { id: 'opt-c', label: 'C', content: '$a \\cdot b \\ge 0$' },
        { id: 'opt-d', label: 'D', content: '$b = 0$' },
      ],
      correctOptionId: 'opt-a',
      mathExplanation:
        'Đạo hàm $y\' = 2x(2ax^2 + b) = 0$ có $3$ nghiệm phân biệt khi và chỉ khi $-\\frac{b}{2a} > 0 \\iff a \\cdot b < 0$.',
    },
    {
      id: 'q-4-4-3',
      type: 'short-answer',
      difficulty: 'easy',
      prompt:
        'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có bảng biến thiên: $f\'(x) > 0$ trên $(-\\infty; -2)$ và $(1; +\\infty)$, $f\'(x) < 0$ trên $(-2; 1)$, biết $f(-2) = 5$ và $f(1) = -3$. Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số.',
      hint: 'Giá trị cực đại là $y_{\\text{CĐ}} = f(-2)$ và giá trị cực tiểu là $y_{\\text{CT}} = f(1)$.',
      acceptedAnswers: ['2', '2.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập tổng...',
      mathExplanation:
        'Đạo hàm đổi dấu từ $+$ sang $-$ tại $x = -2$ nên $y_{\\text{CĐ}} = 5$; đổi dấu từ $-$ sang $+$ tại $x = 1$ nên $y_{\\text{CT}} = -3$. Tổng bằng $5 + (-3) = 2$.',
    },
    {
      id: 'q-4-4-4',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Đồ thị hàm phân thức $y = \\frac{ax + b}{cx + d}$ có tiệm cận đứng $x = 1$, tiệm cận ngang $y = 2$ và đi qua điểm $(0; -1)$. Hàm số đó là:',
      hint: 'Kiểm tra nhanh 3 yếu tố: nghiệm mẫu $x = 1$, tỉ số hệ số $x$ bằng $2$, và thay $x = 0$ ra $y = -1$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$y = \\frac{2x + 1}{x - 1}$' },
        { id: 'opt-b', label: 'B', content: '$y = \\frac{2x - 1}{x - 1}$' },
        { id: 'opt-c', label: 'C', content: '$y = \\frac{2x + 1}{x + 1}$' },
        { id: 'opt-d', label: 'D', content: '$y = \\frac{x + 1}{x - 1}$' },
      ],
      correctOptionId: 'opt-a',
      mathExplanation:
        'Hàm $y = \\frac{2x + 1}{x - 1}$ có TCĐ $x = 1$, TCN $y = 2$, và $y(0) = \\frac{1}{-1} = -1$. Cả $3$ điều kiện đều thỏa mãn.',
    },
    {
      id: 'q-4-4-5',
      type: 'true-false',
      difficulty: 'medium',
      prompt:
        'Cho hàm số trùng phương $y = ax^4 + bx^2 + c$ có đồ thị hình chữ **W** (hai nhánh ngoài đi lên, có $3$ điểm cực trị) và cắt trục $Oy$ tại điểm $(0; -2)$. Xét tính đúng/sai của các khẳng định sau:',
      hint: 'Hình chữ W ứng với $a > 0$, $3$ cực trị ứng với $ab < 0$, giao $Oy$ cho ngay $c$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Hệ số $a > 0$.',
          isTrue: true,
          explanation: 'Hai nhánh ngoài cùng đi lên ($\\lim_{x \\to \\pm\\infty} y = +\\infty$) nên $a > 0$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Hệ số $b > 0$.',
          isTrue: false,
          explanation: 'Hàm có $3$ cực trị nên $ab < 0$; vì $a > 0$ nên $b < 0$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Hệ số $c = -2$.',
          isTrue: true,
          explanation: 'Đồ thị cắt trục tung tại $(0; -2)$ suy ra $y(0) = c = -2$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Hàm số đạt cực đại tại $x = 0$.',
          isTrue: true,
          explanation: 'Đồ thị hình chữ W có đỉnh nhô lên ở chính giữa tại $x = 0$ (cực đại) và $2$ cực tiểu đối xứng hai bên.',
        },
      ],
      mathExplanation:
        'Đồ thị chữ W của hàm trùng phương luôn có $a > 0, b < 0$, đạt cực đại tại $x = 0$ (với tung độ $y(0) = c = -2$) và có hai điểm cực tiểu đối xứng qua $Oy$.',
    },
    {
      id: 'q-4-4-6',
      type: 'multiple-choice',
      difficulty: 'medium',
      prompt:
        'Cho hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ có $\\lim_{x \\to +\\infty} y = +\\infty$ và đạt cực trị tại hai điểm $x_1 = 1,\\; x_2 = 3$. Dấu của các hệ số $a, b, c$ là:',
      hint: 'Dùng Vi-ét cho $y\' = 3ax^2 + 2bx + c = 0$: $x_1 + x_2 = -\\frac{2b}{3a}$ và $x_1 x_2 = \\frac{c}{3a}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$a > 0,\\; b > 0,\\; c > 0$' },
        { id: 'opt-b', label: 'B', content: '$a > 0,\\; b < 0,\\; c > 0$' },
        { id: 'opt-c', label: 'C', content: '$a > 0,\\; b < 0,\\; c < 0$' },
        { id: 'opt-d', label: 'D', content: '$a < 0,\\; b > 0,\\; c < 0$' },
      ],
      correctOptionId: 'opt-b',
      mathExplanation:
        'Ta có $a > 0$. Vì $x_1 + x_2 = -\\frac{2b}{3a} = 4 > 0 \\implies b < 0$, và $x_1 x_2 = \\frac{c}{3a} = 3 > 0 \\implies c > 0$.',
    },
    {
      id: 'q-4-4-7',
      type: 'short-answer',
      difficulty: 'medium',
      prompt:
        'Cho đồ thị hàm số $y = \\frac{2x + b}{x + c}$ có tiệm cận đứng $x = -3$ và đi qua điểm $A(0; 2)$. Tính tổng $b + c$.',
      hint: 'Từ tiệm cận đứng $x = -c = -3$ suy ra $c$, rồi thay $x = 0, y = 2$ tìm $b$.',
      acceptedAnswers: ['9', '9.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập tổng b + c...',
      mathExplanation:
        'Tiệm cận đứng là $x = -c = -3 \\implies c = 3$. Thay $A(0; 2)$ vào hàm số: $\\frac{b}{3} = 2 \\implies b = 6$. Vậy $b + c = 9$.',
    },
    {
      id: 'q-4-4-8',
      type: 'multiple-choice',
      difficulty: 'hard',
      prompt:
        'Cho hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ có $\\lim_{x \\to +\\infty} y = +\\infty$, đạt cực đại tại $x = -1$ và cực tiểu tại $x = 2$. Trong ba hệ số $a, b, c$, có bao nhiêu số mang giá trị **âm**?',
      hint: 'Tính tổng $x_1 + x_2 = 1 > 0$ và tích $x_1 x_2 = -2 < 0$ rồi dùng Vi-ét suy ra dấu của $b$ và $c$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$0$' },
        { id: 'opt-b', label: 'B', content: '$1$' },
        { id: 'opt-c', label: 'C', content: '$2$' },
        { id: 'opt-d', label: 'D', content: '$3$' },
      ],
      correctOptionId: 'opt-c',
      mathExplanation:
        'Nhánh phải đi lên nên $a > 0$. Theo Vi-ét cho $y\' = 3ax^2 + 2bx + c = 0$: $x_1 + x_2 = -\\frac{2b}{3a} = 1 > 0 \\implies b < 0$; $x_1 x_2 = \\frac{c}{3a} = -2 < 0 \\implies c < 0$. Vậy có $2$ hệ số âm ($b$ và $c$).',
    },
    {
      id: 'q-4-4-9',
      type: 'true-false',
      difficulty: 'hard',
      prompt:
        'Cho hàm phân thức $y = \\frac{ax + b}{x + c}$ có tiệm cận đứng $x = 2$, tiệm cận ngang $y = -1$ và đồng biến trên từng khoảng xác định. Xét tính đúng/sai của các khẳng định sau:',
      hint: 'Tìm $a$ từ TCN, tìm $c$ từ TCĐ, rồi lập điều kiện đồng biến $y\' > 0 \\iff ac - b > 0$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Giá trị của $a$ bằng $-1$.',
          isTrue: true,
          explanation: 'Tiệm cận ngang là $y = a = -1$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Giá trị của $c$ bằng $2$.',
          isTrue: false,
          explanation: 'Tiệm cận đứng là $x = -c = 2 \\implies c = -2$ (không phải $2$).',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Hệ số $b$ thỏa mãn $b < 2$.',
          isTrue: true,
          explanation:
            'Hàm đồng biến $\\iff ac - b > 0 \\iff (-1)(-2) - b > 0 \\iff b < 2$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Tâm đối xứng của đồ thị hàm số là điểm $I(2; -1)$.',
          isTrue: true,
          explanation: 'Tâm đối xứng là giao điểm của TCĐ $x = 2$ và TCN $y = -1$, tức $I(2; -1)$.',
        },
      ],
      mathExplanation:
        'Từ hai tiệm cận có $a = -1$ và $c = -2$, nên tâm đối xứng là $I(2; -1)$. Điều kiện đồng biến: $y\' = \\frac{ac - b}{(x + c)^2} = \\frac{2 - b}{(x - 2)^2} > 0 \\iff b < 2$.',
    },
    {
      id: 'q-4-4-10',
      type: 'short-answer',
      difficulty: 'hard',
      prompt:
        'Cho hàm số trùng phương $y = x^4 - 2mx^2 + 3$ có đúng $3$ điểm cực trị, trong đó hai điểm cực tiểu đều có tung độ bằng $-1$. Tìm giá trị của tham số $m$.',
      hint: 'Điều kiện $3$ cực trị: $m > 0$. Hai cực tiểu tại $x^2 = m$, thay vào $y$ cho bằng $-1$.',
      acceptedAnswers: ['2', '2.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập giá trị m...',
      mathExplanation:
        'Ta có $y\' = 4x(x^2 - m) = 0$. Hàm có $3$ cực trị khi $m > 0$, với hai điểm cực tiểu tại $x = \\pm\\sqrt{m}$. Tung độ cực tiểu là $y(\\pm\\sqrt{m}) = m^2 - 2m^2 + 3 = 3 - m^2 = -1 \\iff m^2 = 4 \\implies m = 2$ (vì $m > 0$).',
    },
  ],
};
