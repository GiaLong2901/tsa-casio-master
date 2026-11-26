import type { Question } from '../types/curriculum';

/**
 * TSA Casio Master v4.0 — Extra Practice Questions Part 2 (Tracks 4 & 5)
 * 5 brand-new, mathematically verified TSA questions for each of the 12 lessons
 * in Tracks 4–5 (60 questions total), bringing every lesson from 10 to 15 questions.
 *
 * Every question includes:
 *  - Detailed Casio fx-580VN X step-by-step guide (casioSteps)
 *  - Full analytical step-by-step hand solution (manualSolution)
 *  - Concise summary explanation (mathExplanation)
 *  - Common student trap warning (commonMistake)
 *  - Domain tag (topicDomain) & anti-Casio flag (isAntiCasio) where applicable
 */
export const EXTRA_QUESTIONS_PART2: Record<string, Question[]> = {
  // ===========================================================================
  // BÀI 4.1: GIỚI HẠN DÃY SỐ & GIỚI HẠN HÀM SỐ (LIM) — 5 câu (q-4-1-11..15)
  // ===========================================================================
  'lesson-4-1': [
    {
      id: 'q-4-1-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Tính giới hạn của dãy số $L = \\lim_{n \\to +\\infty} \\frac{4^{n+1} - 3^n + 2}{2 \\cdot 4^n + 3^{n+1}}$.',
      hint: 'Chia cả tử và mẫu cho cơ số lớn nhất là $4^n$, hoặc nhập hàm theo $x$ rồi bấm `CALC` tại $x = 30$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$2$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{1}{2}$' },
        { id: 'opt-c', label: 'C', content: '$4$' },
        { id: 'opt-d', label: 'D', content: '$\\frac{4}{3}$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức dãy số theo biến $x$ ở chế độ COMP',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '1', variant: 'number' },
            { label: 'a/b', variant: 'function' },
          ],
          screenPreview: '(4^(x+1)-3^x+2)/(2×4^x+3^(x+1))',
          note: 'Với giới hạn lũy thừa $a^n$, không gán $x = 10^6$ vì máy sẽ báo Math ERROR (tràn số trên $10^{99}$).',
        },
        {
          stepNumber: 2,
          title: 'Bấm CALC với $x = 30$ (đủ lớn nhưng không tràn bộ nhớ)',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '3', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '1.99928... → 2',
          note: 'Với $x = 50$, màn hình cho `1.999997...`, hội tụ rõ ràng về $2$.',
        },
      ],
      manualSolution:
        'Chia cả tử và mẫu cho $4^n$ (lũy thừa có cơ số lớn nhất):\n' +
        '$$L = \\lim_{n \\to +\\infty} \\frac{4 \\cdot 4^n - 3^n + 2}{2 \\cdot 4^n + 3 \\cdot 3^n} = \\lim_{n \\to +\\infty} \\frac{4 - \\left(\\frac{3}{4}\\right)^n + \\frac{2}{4^n}}{2 + 3 \\cdot \\left(\\frac{3}{4}\\right)^n}$$\n' +
        'Vì $\\left|\\frac{3}{4}\\right| < 1$ và $\\left|\\frac{1}{4}\\right| < 1$ nên $\\lim \\left(\\frac{3}{4}\\right)^n = 0$ và $\\lim \\frac{2}{4^n} = 0$.\n' +
        'Suy ra $L = \\frac{4 - 0 + 0}{2 + 0} = 2$.',
      mathExplanation:
        'Tách $4^{n+1} = 4 \\cdot 4^n$ rồi chia tử và mẫu cho $4^n$, giới hạn bằng tỉ số hệ số của $4^n$ là $\\frac{4}{2} = 2$.',
      commonMistake:
        'Nhiều bạn quên tách $4^{n+1} = 4 \\cdot 4^n$ nên lấy nhầm tỉ số $\\frac{1}{2}$, hoặc bấm Casio gán $x = 10^6$ khiến $4^{10^6}$ bị tràn số (Math ERROR).',
    },
    {
      id: 'q-4-1-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Tính giới hạn $L = \\lim_{x \\to -\\infty} \\left(\\sqrt{4x^2 - 6x + 1} + 2x\\right)$.',
      hint: 'Chú ý $x \\to -\\infty$ nên $2x < 0$, đây là dạng vô định $\\infty - \\infty$. Bấm `CALC` với $x = -10^5$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$-\\frac{3}{2}$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{3}{2}$' },
        { id: 'opt-c', label: 'C', content: '$-3$' },
        { id: 'opt-d', label: 'D', content: '$+\\infty$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức $\\sqrt{4x^2 - 6x + 1} + 2x$',
          keys: [
            { label: '√', variant: 'function' },
            { label: '4', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: 'x²', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '+', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: 'x', variant: 'alpha' },
          ],
          screenPreview: '√(4x²-6x+1)+2x',
          note: 'Nhớ bấm phím mũi tên phải ▶ để thoát khỏi dấu căn trước khi nhập `+2x`.',
        },
        {
          stepNumber: 2,
          title: 'Bấm CALC với $x = -10^5$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '(-)', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '5', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '1.4999915... → 3/2',
          note: 'Giá trị hội tụ về $1.5 = \\frac{3}{2}$ (không gán $-10^{10}$ vì dễ mất chữ số có nghĩa khi trừ hai số lớn).',
        },
      ],
      manualSolution:
        'Nhân và chia với lượng liên hợp $\\sqrt{4x^2 - 6x + 1} - 2x$:\n' +
        '$$L = \\lim_{x \\to -\\infty} \\frac{(4x^2 - 6x + 1) - 4x^2}{\\sqrt{4x^2 - 6x + 1} - 2x} = \\lim_{x \\to -\\infty} \\frac{-6x + 1}{\\sqrt{4x^2 - 6x + 1} - 2x}$$\n' +
        'Vì $x \\to -\\infty$ nên $x < 0 \\Rightarrow \\sqrt{x^2} = |x| = -x$. Chia cả tử và mẫu cho $x$:\n' +
        '$$L = \\lim_{x \\to -\\infty} \\frac{-6 + \\frac{1}{x}}{-\\sqrt{4 - \\frac{6}{x} + \\frac{1}{x^2}} - 2} = \\frac{-6}{-2 - 2} = \\frac{-6}{-4} = \\frac{3}{2}.$$',
      mathExplanation:
        'Nhân liên hợp khử $4x^2$, sau đó đưa $x$ ra khỏi căn với dấu trừ ($\\sqrt{x^2} = -x$ khi $x \\to -\\infty$) thu được $L = \\frac{-6}{-4} = \\frac{3}{2}$.',
      commonMistake:
        'Lỗi kinh điển là đưa $x^2$ ra khỏi căn thành $+x$ thay vì $-x$ khi $x \\to -\\infty$, dẫn đến mẫu là $2 - 2 = 0$ hoặc nhầm dấu đáp án thành $-\\frac{3}{2}$.',
    },
    {
      id: 'q-4-1-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Cho hàm số $f(x) = \\frac{\\sqrt{x + 3} - 2}{x^2 - 1}$ xác định trên $[-3; +\\infty) \\setminus \\{-1; 1\\}$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Dùng `CALC` kiểm tra từng giới hạn tại $1 + 10^{-6}$, $-1 + 10^{-6}$ và $10^6$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: '$\\lim_{x \\to 1} f(x) = \\frac{1}{8}$.',
          isTrue: true,
          explanation:
            'Đúng. Nhân liên hợp tử: $f(x) = \\frac{x - 1}{(x - 1)(x + 1)(\\sqrt{x + 3} + 2)} = \\frac{1}{(x + 1)(\\sqrt{x + 3} + 2)}$. Khi $x \\to 1$, $f(x) \\to \\frac{1}{2 \\cdot 4} = \\frac{1}{8}$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: '$\\lim_{x \\to (-1)^+} f(x) = +\\infty$.',
          isTrue: true,
          explanation:
            'Đúng. Khi $x \\to (-1)^+$ (ví dụ $x = -0{,}999$), tử tiến về $\\sqrt{2} - 2 < 0$, mẫu $x^2 - 1 < 0$ và tiến về $0^-$. Tỉ số hai số âm tiến về $+\\infty$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: '$\\lim_{x \\to +\\infty} f(x) = 1$.',
          isTrue: false,
          explanation:
            'Sai. Bậc của tử là $\\frac{1}{2}$ nhỏ hơn bậc của mẫu là $2$, nên $\\lim_{x \\to +\\infty} f(x) = 0$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Đồ thị hàm số $y = f(x)$ có đúng 2 đường tiệm cận đứng là $x = 1$ và $x = -1$.',
          isTrue: false,
          explanation:
            'Sai. Vì $\\lim_{x \\to 1} f(x) = \\frac{1}{8}$ (hữu hạn) nên $x = 1$ không phải tiệm cận đứng. Đồ thị chỉ có 1 tiệm cận đứng là $x = -1$.',
        },
      ],
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập hàm $f(x) = \\frac{\\sqrt{x+3}-2}{x^2-1}$ và CALC tại $x = 1 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '1', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '0.1249999... (= 1/8)',
          note: 'Xác nhận ý (a) Đúng và suy ra ngay $x = 1$ không phải tiệm cận đứng nên ý (d) Sai.',
        },
        {
          stepNumber: 2,
          title: 'Bấm CALC tại $x = -1 + 10^{-6}$ và $x = 10^6$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '(-)', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '2.9289×10⁵ → +∞',
          note: 'Tại $-1 + 10^{-6}$ ra số dương cực lớn ($+\\infty$, ý b Đúng); tại $10^6$ ra $\\approx 10^{-9} \\to 0$ (ý c Sai).',
        },
      ],
      manualSolution:
        '• **Ý (a):** Khử dạng $\\frac{0}{0}$ bằng liên hợp:\n' +
        '$$\\lim_{x \\to 1} \\frac{\\sqrt{x + 3} - 2}{x^2 - 1} = \\lim_{x \\to 1} \\frac{x - 1}{(x - 1)(x + 1)(\\sqrt{x + 3} + 2)} = \\frac{1}{(1 + 1)(2 + 2)} = \\frac{1}{8}.$$\n' +
        '• **Ý (b):** Khi $x \\to (-1)^+$, ta có $x > -1$ và $|x| < 1 \\Rightarrow x^2 - 1 \\to 0^-$. Trong khi đó $\\sqrt{x + 3} - 2 \\to \\sqrt{2} - 2 < 0$. Do đó $\\lim_{x \\to (-1)^+} f(x) = +\\infty$.\n' +
        '• **Ý (c):** Chia tử và mẫu cho $x^2$: $\\lim_{x \\to +\\infty} \\frac{\\sqrt{\\frac{1}{x^3} + \\frac{3}{x^4}} - \\frac{2}{x^2}}{1 - \\frac{1}{x^2}} = \\frac{0}{1} = 0$.\n' +
        '• **Ý (d):** Do $x = 1$ triệt tiêu được nhân tử với tử số nên giới hạn tại $1$ hữu hạn, không sinh tiệm cận đứng. Chỉ có $x = -1$ là tiệm cận đứng.',
      mathExplanation:
        'Kết quả 4 mệnh đề lần lượt là: a) Đúng, b) Đúng, c) Sai, d) Sai.',
      commonMistake:
        'Nhiều học sinh thấy mẫu $x^2 - 1 = 0$ có 2 nghiệm $x = \\pm 1$ liền kết luận vội có 2 tiệm cận đứng mà quên kiểm tra nghiệm $x = 1$ cũng là nghiệm của tử.',
    },
    {
      id: 'q-4-1-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Tính giới hạn $L = \\lim_{x \\to 0} \\frac{\\sin(5x) + e^{3x} - 1}{2x}$ (nhập kết quả dưới dạng số nguyên).',
      hint: 'Chuyển máy sang chế độ **RAD** (`SHIFT MENU 2 2`) trước khi bấm `CALC` tại $x = 10^{-6}$.',
      acceptedAnswers: ['4', '4.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Đổi đơn vị góc sang Radian (RAD)',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: 'MENU', variant: 'menu' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: 'R (góc trên LCD)',
          note: 'Bắt buộc có chữ `R` trên màn hình khi tính giới hạn chứa hàm lượng giác $\\sin, \\cos, \\tan$.',
        },
        {
          stepNumber: 2,
          title: 'Nhập biểu thức và bấm CALC tại $x = 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '4.00000225 → 4',
          note: 'Kết quả tiến rất sát số nguyên $4$.',
        },
      ],
      manualSolution:
        'Tách phân thức thành tổng hai giới hạn cơ bản:\n' +
        '$$L = \\lim_{x \\to 0} \\frac{\\sin(5x)}{2x} + \\lim_{x \\to 0} \\frac{e^{3x} - 1}{2x}$$\n' +
        'Áp dụng công thức $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$ và $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$:\n' +
        '$$L = \\frac{5}{2} \\lim_{x \\to 0} \\frac{\\sin(5x)}{5x} + \\frac{3}{2} \\lim_{x \\to 0} \\frac{e^{3x} - 1}{3x} = \\frac{5}{2} + \\frac{3}{2} = \\frac{8}{2} = 4.$$',
      mathExplanation:
        'Tách thành $\\frac{5}{2} \\cdot 1 + \\frac{3}{2} \\cdot 1 = 4$.',
      commonMistake:
        'Để máy tính ở chế độ Độ (DEG) thay vì Radian (RAD) sẽ làm $\\lim_{x \\to 0} \\frac{\\sin(5x)}{2x} \\approx 0{,}0436$ và ra đáp án sai $\\approx 1{,}54$.',
    },
    {
      id: 'q-4-1-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      prompt:
        'Biết $\\lim_{x \\to 2} \\frac{ax^2 + bx - 6}{x - 2} = 7$ với $a, b \\in \\mathbb{R}$. Tính giá trị biểu thức $S = a + b$.',
      hint: 'Để giới hạn hữu hạn khi mẫu tiến về $0$, tử số bắt buộc phải có nghiệm $x = 2$. Dùng điều kiện đó rút $b$ theo $a$.',
      acceptedAnswers: ['1', '1.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lập hệ 2 phương trình từ điều kiện triệt tiêu tử và đạo hàm L\'Hôpital',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '1', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: '4a + 2b = 6 ; 4a + b = 7',
          note: 'Phương trình 1: tử bằng $0$ tại $x=2 \\Rightarrow 4a + 2b = 6$. Phương trình 2: đạo hàm tử tại $x=2$ bằng $7 \\Rightarrow 4a + b = 7$.',
        },
        {
          stepNumber: 2,
          title: 'Giải hệ và tính $S = a + b$',
          keys: [{ label: '=', variant: 'equals' }],
          screenPreview: 'x = 2, y = -1 → S = 1',
          note: 'Thu được $a = 2, b = -1$, suy ra $S = 2 + (-1) = 1$.',
        },
      ],
      manualSolution:
        'Vì mẫu $x - 2 \\to 0$ khi $x \\to 2$ mà giới hạn hữu hạn bằng $7$, nên tử số $P(x) = ax^2 + bx - 6$ bắt buộc phải có nghiệm $x = 2$:\n' +
        '$$P(2) = 4a + 2b - 6 = 0 \\iff b = 3 - 2a.$$\n' +
        'Thay $b = 3 - 2a$ vào tử số và phân tích nhân tử:\n' +
        '$$ax^2 + (3 - 2a)x - 6 = ax(x - 2) + 3(x - 2) = (x - 2)(ax + 3).$$\n' +
        'Khi đó:\n' +
        '$$\\lim_{x \\to 2} \\frac{(x - 2)(ax + 3)}{x - 2} = \\lim_{x \\to 2} (ax + 3) = 2a + 3.$$\n' +
        'Theo đề bài: $2a + 3 = 7 \\iff a = 2 \\Rightarrow b = 3 - 2(2) = -1$.\n' +
        'Vậy $S = a + b = 2 + (-1) = 1$.',
      mathExplanation:
        'Từ $P(2) = 0$ và $\\lim_{x \\to 2} (ax + 3) = 7$ tìm được $a = 2, b = -1$, do đó $S = a + b = 1$.',
      commonMistake:
        'Quên điều kiện cần $P(2) = 0$ nên không tìm đủ hai phương trình cho hai ẩn $a, b$, hoặc nhầm dấu khi thay $b = 3 - 2a$.',
    },
  ],

  // ===========================================================================
  // BÀI 4.2: HÀM SỐ LIÊN TỤC & THAM SỐ m — 5 câu (q-4-2-11..15)
  // ===========================================================================
  'lesson-4-2': [
    {
      id: 'q-4-2-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Tìm giá trị của tham số thực $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{x^2 - 5x + 6}{x - 2} & \\text{khi } x \\ne 2 \\\\ 3m - 4 & \\text{khi } x = 2 \\end{cases}$ liên tục tại điểm $x_0 = 2$.',
      hint: 'Tính $\\lim_{x \\to 2} f(x)$ bằng `CALC` với $x = 2 + 10^{-6}$, sau đó cho bằng $f(2) = 3m - 4$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$m = 1$' },
        { id: 'opt-b', label: 'B', content: '$m = -1$' },
        { id: 'opt-c', label: 'C', content: '$m = \\frac{5}{3}$' },
        { id: 'opt-d', label: 'D', content: '$m = 2$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập $\\frac{x^2 - 5x + 6}{x - 2}$ và bấm CALC tại $x = 2 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '2', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '-0.999999 → -1',
          note: 'Giới hạn của hàm số khi $x \\to 2$ bằng $-1$.',
        },
        {
          stepNumber: 2,
          title: 'Cho $3m - 4 = -1$ để tìm $m$',
          keys: [
            { label: '3', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '-', variant: 'operator' },
            { label: '4', variant: 'number' },
            { label: 'ALPHA', variant: 'alpha' },
            { label: 'CALC', variant: 'action' },
            { label: '(-)', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: 'SHIFT', variant: 'shift' },
            { label: 'CALC', variant: 'action' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x = 1',
          note: 'Thu được $m = 1$.',
        },
      ],
      manualSolution:
        'Ta có $f(2) = 3m - 4$.\n' +
        'Tính giới hạn khi $x \\to 2$:\n' +
        '$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{(x - 2)(x - 3)}{x - 2} = \\lim_{x \\to 2} (x - 3) = 2 - 3 = -1.$$\n' +
        'Hàm số liên tục tại $x_0 = 2$ khi và chỉ khi:\n' +
        '$$\\lim_{x \\to 2} f(x) = f(2) \\iff 3m - 4 = -1 \\iff 3m = 3 \\iff m = 1.$$',
      mathExplanation:
        'Rút gọn $f(x) = x - 3$ với $x \\ne 2$ nên $\\lim_{x \\to 2} f(x) = -1$. Cho $3m - 4 = -1$ được $m = 1$.',
      commonMistake:
        'Phân tích nhầm $x^2 - 5x + 6 = (x - 2)(x + 3)$ dẫn đến giới hạn sai là $5$ và tìm ra $m = 3$.',
    },
    {
      id: 'q-4-2-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Tìm tham số $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{\\sqrt{2x + 5} - 3}{x - 2} & \\text{khi } x > 2 \\\\ mx - \\dfrac{5}{3} & \\text{khi } x \\le 2 \\end{cases}$ liên tục tại $x = 2$.',
      hint: 'Tính giới hạn phải $\\lim_{x \\to 2^+} f(x)$ bằng `CALC` tại $x = 2 + 10^{-6}$, rồi cho bằng $f(2) = 2m - \\frac{5}{3}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$m = 0$' },
        { id: 'opt-b', label: 'B', content: '$m = 1$' },
        { id: 'opt-c', label: 'C', content: '$m = \\frac{2}{3}$' },
        { id: 'opt-d', label: 'D', content: '$m = -1$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm CALC nhánh $x > 2$ tại $x = 2 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '2', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '0.3333333... (= 1/3)',
          note: 'Đọc được $\\lim_{x \\to 2^+} f(x) = \\frac{1}{3}$.',
        },
        {
          stepNumber: 2,
          title: 'Giải phương trình $2m - \\frac{5}{3} = \\frac{1}{3}$',
          keys: [{ label: '=', variant: 'equals' }],
          screenPreview: '2m = 2 → m = 1',
          note: 'Suy ra $m = 1$, chọn đáp án B.',
        },
      ],
      manualSolution:
        'Ta có giá trị tại $x = 2$ và giới hạn trái:\n' +
        '$$\\lim_{x \\to 2^-} f(x) = f(2) = 2m - \\frac{5}{3}.$$\n' +
        'Tính giới hạn phải bằng cách nhân lượng liên hợp:\n' +
        '$$\\lim_{x \\to 2^+} \\frac{\\sqrt{2x + 5} - 3}{x - 2} = \\lim_{x \\to 2^+} \\frac{(2x + 5) - 9}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\lim_{x \\to 2^+} \\frac{2(x - 2)}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\frac{2}{3 + 3} = \\frac{1}{3}.$$\n' +
        'Để $f(x)$ liên tục tại $x = 2$ thì:\n' +
        '$$2m - \\frac{5}{3} = \\frac{1}{3} \\iff 2m = 2 \\iff m = 1.$$',
      mathExplanation:
        'Giới hạn phải bằng $\\frac{1}{3}$, cho bằng $f(2) = 2m - \\frac{5}{3}$ ta tìm được $m = 1$.',
      commonMistake:
        'Quên nhân hệ số $2$ của $2x$ khi nhân liên hợp tử $(2x + 5) - 9 = 2(x - 2)$, dẫn đến tính nhầm giới hạn phải thành $\\frac{1}{6}$.',
    },
    {
      id: 'q-4-2-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Xét phương trình $x^3 - 3x + 1 = 0$ và hàm số $f(x) = x^3 - 3x + 1$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Dùng `MENU 8` (TABLE) hoặc `MENU 9 2 3` (EQN bậc 3) để kiểm tra dấu của $f(x)$ và vị trí các nghiệm.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Hàm số $f(x)$ liên tục trên $\\mathbb{R}$.',
          isTrue: true,
          explanation: 'Đúng. $f(x) = x^3 - 3x + 1$ là hàm đa thức nên liên tục trên toàn bộ $\\mathbb{R}$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: '$f(0) \\cdot f(1) < 0$ nên phương trình có ít nhất một nghiệm thuộc khoảng $(0; 1)$.',
          isTrue: true,
          explanation:
            'Đúng. $f(0) = 1 > 0$ và $f(1) = -1 < 0$, suy ra $f(0) \\cdot f(1) = -1 < 0$. Theo định lí giá trị trung gian, phương trình có nghiệm trong $(0; 1)$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Phương trình $f(x) = 0$ có đúng 1 nghiệm thực trên $\\mathbb{R}$.',
          isTrue: false,
          explanation:
            'Sai. Ta có $f(-2) = -1 < 0, f(0) = 1 > 0, f(1) = -1 < 0, f(2) = 3 > 0$, nên phương trình có tới 3 nghiệm thực phân biệt.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Cả 3 nghiệm thực của phương trình đều nằm trong khoảng $(-2; 2)$.',
          isTrue: true,
          explanation:
            'Đúng. Ba nghiệm lần lượt thuộc 3 khoảng rời nhau $(-2; 0)$, $(0; 1)$ và $(1; 2)$, tất cả đều nằm trong $(-2; 2)$.',
        },
      ],
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải trực tiếp phương trình bậc 3 bằng MENU 9 2 3',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '3', variant: 'number' },
          ],
          screenPreview: '1x³ + 0x² - 3x + 1 = 0',
          note: 'Nhập hệ số $a = 1, b = 0, c = -3, d = 1$.',
        },
        {
          stepNumber: 2,
          title: 'Đọc 3 nghiệm thực trên màn hình LCD',
          keys: [{ label: '=', variant: 'equals' }],
          screenPreview: 'x₁ ≈ 1.532 ; x₂ ≈ 0.347 ; x₃ ≈ -1.879',
          note: 'Thấy ngay có 3 nghiệm thực (ý c Sai), có nghiệm $0.347 \\in (0;1)$ (ý b Đúng) và cả 3 nghiệm đều thuộc $(-2; 2)$ (ý d Đúng).',
        },
      ],
      manualSolution:
        '• **Ý (a):** $f(x) = x^3 - 3x + 1$ là hàm đa thức nên liên tục trên $\\mathbb{R}$ (**Đúng**).\n' +
        '• **Ý (b):** $f(0) = 1$, $f(1) = 1 - 3 + 1 = -1 \\Rightarrow f(0) \\cdot f(1) = -1 < 0$. Do $f$ liên tục trên $[0; 1]$, tồn tại ít nhất một nghiệm $c \\in (0; 1)$ (**Đúng**).\n' +
        '• **Ý (c) & (d):** Tính thêm các giá trị đặc biệt:\n' +
        '  $f(-2) = (-2)^3 - 3(-2) + 1 = -1 < 0$, $f(2) = 2^3 - 3(2) + 1 = 3 > 0$.\n' +
        '  Ta có $f(-2)f(0) < 0$, $f(0)f(1) < 0$, $f(1)f(2) < 0$ nên phương trình có ít nhất 3 nghiệm phân biệt thuộc $(-2; 0)$, $(0; 1)$ và $(1; 2)$. Vì phương trình bậc 3 có tối đa 3 nghiệm nên nó có đúng 3 nghiệm và cả 3 nghiệm đều nằm trong $(-2; 2)$. Vậy (c) **Sai**, (d) **Đúng**.',
      mathExplanation:
        'Phương trình bậc 3 có 3 nghiệm thực phân biệt $x_1 \\approx -1{,}88; x_2 \\approx 0{,}35; x_3 \\approx 1{,}53$, tất cả thuộc $(-2; 2)$. Đáp án: Đ - Đ - S - Đ.',
      commonMistake:
        'Chỉ kiểm tra một khoảng $(0; 1)$ thấy đổi dấu mà không kiểm tra thêm các đầu mút $-2$ và $2$ nên dễ đánh giá sai số nghiệm của phương trình.',
    },
    {
      id: 'q-4-2-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Tìm tổng tất cả các giá trị thực của tham số $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{x^3 - 8}{x - 2} & \\text{khi } x \\ne 2 \\\\ m^2 - 2m + 4 & \\text{khi } x = 2 \\end{cases}$ liên tục tại $x = 2$.',
      hint: 'Tính $\\lim_{x \\to 2} f(x)$ bằng `CALC` rồi giải phương trình bậc hai theo $m$.',
      acceptedAnswers: ['2', '2.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm CALC hàm $\\frac{x^3 - 8}{x - 2}$ tại $x = 2 + 10^{-6}$',
          keys: [
            { label: 'CALC', variant: 'action' },
            { label: '2', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '10^x', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '12.000006 → 12',
          note: 'Giới hạn của hàm số tại $x = 2$ bằng $12$.',
        },
        {
          stepNumber: 2,
          title: 'Giải phương trình $m^2 - 2m + 4 = 12$ bằng MENU 9 2 2',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: 'm₁ = 4, m₂ = -2 → Tổng = 2',
          note: 'Cả hai nghiệm đều thực, tổng là $4 + (-2) = 2$.',
        },
      ],
      manualSolution:
        'Phân tích hằng đẳng thức hiệu hai lập phương:\n' +
        '$$\\lim_{x \\to 2} \\frac{x^3 - 8}{x - 2} = \\lim_{x \\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{x - 2} = 2^2 + 2(2) + 4 = 12.$$\n' +
        'Điều kiện để $f(x)$ liên tục tại $x = 2$ là:\n' +
        '$$m^2 - 2m + 4 = 12 \\iff m^2 - 2m - 8 = 0 \\iff \\left[\\begin{array}{l} m = 4 \\\\ m = -2 \\end{array}\\right.$$\n' +
        'Tổng các giá trị thực của $m$ là $4 + (-2) = 2$.',
      mathExplanation:
        'Từ $\\lim_{x \\to 2} f(x) = 12$ ta có $m^2 - 2m - 8 = 0$, có hai nghiệm thực $4$ và $-2$, tổng bằng $2$.',
      commonMistake:
        'Khai triển sai hằng đẳng thức $x^3 - 8 = (x - 2)(x^2 + 4x + 4)$ (nhầm hệ số ở giữa thành $4x$) nên ra giới hạn $16$ thay vì $12$.',
    },
    {
      id: 'q-4-2-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      prompt:
        'Cho hàm số $f(x) = \\begin{cases} x^2 + ax + 1 & \\text{khi } x < 1 \\\\ 2x + b & \\text{khi } 1 \\le x \\le 3 \\\\ x^2 - 2x + 5 & \\text{khi } x > 3 \\end{cases}$ liên tục trên $\\mathbb{R}$. Tính giá trị biểu thức $T = a + 2b$.',
      hint: 'Hàm số liên tục trên $\\mathbb{R}$ khi và chỉ khi nó liên tục tại cả hai điểm nối $x = 1$ và $x = 3$. Tìm $b$ từ $x = 3$ trước!',
      acceptedAnswers: ['6', '6.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Khớp liên tục tại điểm nối $x = 3$ trước để tìm $b$',
          keys: [
            { label: '3', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '5', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '8 → 2(3)+b = 8 → b = 2',
          note: 'Nhánh phải tại $x = 3$ bằng $8$, suy ra $6 + b = 8 \\Rightarrow b = 2$.',
        },
        {
          stepNumber: 2,
          title: 'Khớp liên tục tại $x = 1$ để tìm $a$, rồi tính $T = a + 2b$',
          keys: [
            { label: '2', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'a + 2 = 4 → a = 2 → T = 6',
          note: 'Tại $x = 1$: $1 + a + 1 = 2(1) + 2 \\Rightarrow a = 2$. Suy ra $T = 2 + 2(2) = 6$.',
        },
      ],
      manualSolution:
        'Trên các khoảng $(-\\infty; 1)$, $(1; 3)$ và $(3; +\\infty)$, $f(x)$ là các hàm đa thức nên luôn liên tục. Do đó $f(x)$ liên tục trên $\\mathbb{R}$ khi và chỉ khi liên tục tại $x = 1$ và $x = 3$.\n' +
        '• **Tại $x = 3$:**\n' +
        '  $\\lim_{x \\to 3^+} f(x) = 3^2 - 2(3) + 5 = 8$.\n' +
        '  $\\lim_{x \\to 3^-} f(x) = f(3) = 2(3) + b = 6 + b$.\n' +
        '  Liên tục tại $x = 3 \\iff 6 + b = 8 \\iff b = 2$.\n' +
        '• **Tại $x = 1$:**\n' +
        '  $\\lim_{x \\to 1^-} f(x) = 1^2 + a(1) + 1 = a + 2$.\n' +
        '  $\\lim_{x \\to 1^+} f(x) = f(1) = 2(1) + b = 2 + 2 = 4$.\n' +
        '  Liên tục tại $x = 1 \\iff a + 2 = 4 \\iff a = 2$.\n' +
        'Vậy $T = a + 2b = 2 + 2(2) = 6$.',
      mathExplanation:
        'Khớp giới hạn hai bên tại $x = 3$ được $b = 2$, khớp tiếp tại $x = 1$ được $a = 2$, suy ra $T = a + 2b = 6$.',
      commonMistake:
        'Nhầm nhánh công thức khi thế $x = 1$ (thế vào nhánh $x > 3$ thay vì nhánh $1 \\le x \\le 3$) hoặc tính nhầm $T = a + b = 4$ thay vì $a + 2b = 6$.',
    },
  ],

  // ===========================================================================
  // BÀI 4.3: ĐẠO HÀM CƠ BẢN & TIẾP TUYẾN (d/dx) — 5 câu (q-4-3-11..15)
  // ===========================================================================
  'lesson-4-3': [
    {
      id: 'q-4-3-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt: 'Cho hàm số $f(x) = \\frac{2x - 1}{x + 1}$. Giá trị của $f\'(1)$ bằng bao nhiêu?',
      hint: 'Bấm trực tiếp phím đạo hàm `SHIFT ∫` ($\\frac{d}{dx}$) tại $x = 1$ trên Casio.',
      options: [
        { id: 'opt-a', label: 'A', content: '$\\frac{3}{4}$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{1}{4}$' },
        { id: 'opt-c', label: 'C', content: '$-\\frac{3}{4}$' },
        { id: 'opt-d', label: 'D', content: '$\\frac{3}{2}$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Gọi phím đạo hàm $\\frac{d}{dx}$ và nhập $\\frac{2x - 1}{x + 1}$ tại $x = 1$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: 'a/b', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '-', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '▼', variant: 'nav' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '▶', variant: 'nav' },
            { label: '1', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'd/dx((2x-1)/(x+1))|_{x=1} = 0.75',
          note: 'Kết quả `0.75` chính là $\\frac{3}{4}$.',
        },
      ],
      manualSolution:
        'Áp dụng công thức đạo hàm hàm phân thức bậc nhất $\\left(\\frac{ax + b}{cx + d}\\right)\' = \\frac{ad - bc}{(cx + d)^2}$:\n' +
        '$$f\'(x) = \\frac{2 \\cdot 1 - (-1) \\cdot 1}{(x + 1)^2} = \\frac{3}{(x + 1)^2}.$$\n' +
        'Thay $x = 1$ vào biểu thức đạo hàm:\n' +
        '$$f\'(1) = \\frac{3}{(1 + 1)^2} = \\frac{3}{4}.$$',
      mathExplanation:
        'Đạo hàm $f\'(x) = \\frac{3}{(x + 1)^2}$, suy ra $f\'(1) = \\frac{3}{4}$.',
      commonMistake:
        'Nhầm dấu trong công thức $ad - bc$: tính $2 \\cdot 1 - 1 \\cdot 1 = 1$ (quên dấu trừ của $b = -1$), dẫn đến đáp án sai $\\frac{1}{4}$.',
    },
    {
      id: 'q-4-3-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Phương trình tiếp tuyến của đồ thị hàm số $(C): y = x^3 - 3x^2 + 2$ tại điểm có hoành độ $x_0 = 3$ là:',
      hint: 'Tính $y_0 = f(3)$ và $k = f\'(3)$ bằng phím `d/dx`, sau đó ráp vào $y = k(x - 3) + y_0$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$y = 9x - 25$' },
        { id: 'opt-b', label: 'B', content: '$y = 9x + 25$' },
        { id: 'opt-c', label: 'C', content: '$y = 9x - 29$' },
        { id: 'opt-d', label: 'D', content: '$y = 3x - 7$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính hệ số góc $k = y\'(3)$ bằng phím `d/dx`',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: 'x', variant: 'alpha' },
            { label: 'x³', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: 'x²', variant: 'function' },
            { label: '+', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '3', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'd/dx(x³-3x²+2)|_{x=3} = 9',
          note: 'Hệ số góc tiếp tuyến là $k = 9$.',
        },
        {
          stepNumber: 2,
          title: 'Tính $y_0 = 3^3 - 3 \\cdot 3^2 + 2 = 2$ và hệ số tự do $y_0 - k x_0$',
          keys: [
            { label: '2', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: '9', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '-25 → y = 9x - 25',
          note: 'Phương trình tiếp tuyến là $y = 9x - 25$.',
        },
      ],
      manualSolution:
        '• Tại $x_0 = 3$, tung độ tiếp điểm là: $y_0 = 3^3 - 3(3^2) + 2 = 27 - 27 + 2 = 2$.\n' +
        '• Đạo hàm của hàm số: $y\' = 3x^2 - 6x$.\n' +
        '• Hệ số góc tiếp tuyến tại $x_0 = 3$: $k = y\'(3) = 3(3^2) - 6(3) = 27 - 18 = 9$.\n' +
        '• Phương trình tiếp tuyến là:\n' +
        '$$y = 9(x - 3) + 2 = 9x - 25.$$',
      mathExplanation:
        'Tiếp điểm $(3; 2)$ và hệ số góc $y\'(3) = 9$ cho phương trình tiếp tuyến $y = 9(x - 3) + 2 = 9x - 25$.',
      commonMistake:
        'Nhầm dấu khi cộng $y_0$: viết $y = 9(x - 3) - 2 = 9x - 29$ (đáp án C) thay vì cộng $+2$.',
    },
    {
      id: 'q-4-3-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Cho đồ thị hàm số $(C): y = x^3 - 3x + 1$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Tìm đạo hàm $y\' = 3x^2 - 3$, giải phương trình $y\' = 9$ và viết tiếp tuyến tại $x_0 = 0$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Đạo hàm của hàm số là $y\' = 3x^2 - 3$.',
          isTrue: true,
          explanation: 'Đúng. $(x^3 - 3x + 1)\' = 3x^2 - 3$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Hệ số góc của tiếp tuyến với $(C)$ tại điểm $M(2; 3)$ bằng $9$.',
          isTrue: true,
          explanation:
            'Đúng. Điểm $M(2; 3) \\in (C)$ vì $2^3 - 3(2) + 1 = 3$, và $k = y\'(2) = 3(2^2) - 3 = 9$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Có đúng 2 tiếp tuyến của $(C)$ song song với đường thẳng $d: y = 9x - 5$.',
          isTrue: true,
          explanation:
            'Đúng. Giải $y\' = 9 \\iff 3x^2 - 3 = 9 \\iff x = \\pm 2$. Hai tiếp tuyến là $y = 9x - 15$ và $y = 9x + 17$, đều khác $d$ nên cả 2 đều song song với $d$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Tiếp tuyến của $(C)$ tại điểm có hoành độ $x_0 = 0$ đi qua điểm $A(1; 1)$.',
          isTrue: false,
          explanation:
            'Sai. Tại $x_0 = 0$: $y_0 = 1, y\'(0) = -3 \\Rightarrow$ tiếp tuyến là $y = -3x + 1$. Thay $x = 1$ được $y = -2 \\ne 1$, nên không đi qua $A(1; 1)$.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra hệ số góc tại $x = 2$ và $x = 0$ bằng `d/dx`',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: 'x', variant: 'alpha' },
            { label: 'x³', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x=2 → 9 ; x=0 → -3',
          note: 'Xác nhận ý (b) Đúng; tại $x = 0$, $y\'(0) = -3$ nên tiếp tuyến là $y = -3x + 1$ không qua $A(1; 1)$ (ý d Sai).',
        },
      ],
      manualSolution:
        '• **Ý (a):** $y\' = (x^3)\' - (3x)\' + (1)\' = 3x^2 - 3$ (**Đúng**).\n' +
        '• **Ý (b):** $y(2) = 8 - 6 + 1 = 3 \\Rightarrow M(2; 3) \\in (C)$ và $y\'(2) = 3(4) - 3 = 9$ (**Đúng**).\n' +
        '• **Ý (c):** Tiếp tuyến song song với $d: y = 9x - 5$ có hệ số góc $k = 9$:\n' +
        '  $3x_0^2 - 3 = 9 \\iff x_0^2 = 4 \\iff x_0 = 2$ hoặc $x_0 = -2$.\n' +
        '  - Với $x_0 = 2 \\Rightarrow y_0 = 3 \\Rightarrow y = 9(x - 2) + 3 = 9x - 15$ (khác $d$, nhận).\n' +
        '  - Với $x_0 = -2 \\Rightarrow y_0 = -1 \\Rightarrow y = 9(x + 2) - 1 = 9x + 17$ (khác $d$, nhận).\n' +
        '  Vậy có đúng 2 tiếp tuyến thỏa mãn (**Đúng**).\n' +
        '• **Ý (d):** Tại $x_0 = 0$: $y_0 = 1, y\'(0) = -3 \\Rightarrow y = -3x + 1$. Với $x = 1$, $y = -2 \\ne 1$ (**Sai**).',
      mathExplanation:
        'Đáp án 4 mệnh đề là: a) Đúng, b) Đúng, c) Đúng, d) Sai.',
      commonMistake:
        'Khi làm ý (c) về tiếp tuyến song song, nhiều bạn quên kiểm tra xem tiếp tuyến tìm được có bị **trùng** với đường thẳng $d$ hay không.',
    },
    {
      id: 'q-4-3-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Một chất điểm chuyển động thẳng với phương trình quãng đường $s(t) = t^3 - 6t^2 + 15t + 2$ (trong đó $t \\ge 0$ tính bằng giây, $s$ tính bằng mét). Tính vận tốc tức thời nhỏ nhất của chất điểm (đơn vị: m/s).',
      hint: 'Vận tốc tức thời là đạo hàm của quãng đường: $v(t) = s\'(t) = 3t^2 - 12t + 15$. Tìm giá trị nhỏ nhất của hàm bậc hai này.',
      acceptedAnswers: ['3', '3.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập giá trị vận tốc (m/s)...',
      unit: 'm/s',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tìm hàm vận tốc $v(t) = s\'(t) = 3t^2 - 12t + 15$',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: '3x² - 12x + 15 = 0',
          note: 'Nhập tam thức bậc hai $3x^2 - 12x + 15$ vào chế độ giải phương trình bậc hai của fx-580VN X.',
        },
        {
          stepNumber: 2,
          title: 'Nhấn `=` liên tiếp để đọc thẳng tọa độ cực tiểu (Min)',
          keys: [
            { label: '=', variant: 'equals' },
            { label: '=', variant: 'equals' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'Min x = 2 ; Min y = 3',
          note: 'Casio fx-580VN X hiển thị ngay giá trị nhỏ nhất `Min y = 3` đạt tại $t = 2$ giây.',
        },
      ],
      manualSolution:
        'Vận tốc tức thời của chất điểm tại thời điểm $t$ là đạo hàm của phương trình chuyển động:\n' +
        '$$v(t) = s\'(t) = 3t^2 - 12t + 15.$$\n' +
        'Biến đổi về dạng bình phương hoàn chỉnh:\n' +
        '$$v(t) = 3(t^2 - 4t + 4) + 3 = 3(t - 2)^2 + 3 \\ge 3, \\quad \\forall t \\ge 0.$$\n' +
        'Dấu bằng xảy ra khi $t = 2$ (giây). Vậy vận tốc nhỏ nhất của chất điểm là $3\\text{ m/s}$.',
      mathExplanation:
        '$v(t) = s\'(t) = 3(t - 2)^2 + 3 \\ge 3$, đạt giá trị nhỏ nhất bằng $3\\text{ m/s}$ tại $t = 2\\text{ s}$.',
      commonMistake:
        'Nhầm giữa thời điểm đạt cực tiểu ($t = 2$) với giá trị vận tốc nhỏ nhất ($v_{\\min} = 3$) nên điền nhầm đáp án là `2`.',
    },
    {
      id: 'q-4-3-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      prompt:
        'Cho hàm số $f(x) = \\ln(x^2 + 3) + \\sqrt{2x + 7}$. Tính $f\'(1)$ (nhập phân số tối giản dạng `a/b` hoặc số thập phân làm tròn 2 chữ số).',
      hint: 'Bấm trực tiếp phím `SHIFT ∫` ($\\frac{d}{dx}$) trên Casio tại $x = 1$, hoặc tính đạo hàm hàm hợp bằng tay.',
      acceptedAnswers: ['5/6', '0.83', '0.833'],
      numericTolerance: 0.01,
      placeholder: 'Nhập phân số (VD: 5/6)...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức đạo hàm tại $x = 1$ bằng `SHIFT ∫`',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: '∫', variant: 'function' },
            { label: 'ln', variant: 'function' },
            { label: 'x', variant: 'alpha' },
            { label: 'x²', variant: 'function' },
            { label: '+', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: ')', variant: 'operator' },
            { label: '+', variant: 'operator' },
            { label: '√', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: '7', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '▶', variant: 'nav' },
            { label: '1', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '0.8333333333 (= 5/6)',
          note: 'Số thập phân tuần hoàn `0.83333...` chính là phân số $\\frac{5}{6}$.',
        },
      ],
      manualSolution:
        'Áp dụng quy tắc đạo hàm hàm hợp $(\\ln u)\' = \\frac{u\'}{u}$ và $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$:\n' +
        '$$f\'(x) = \\frac{(x^2 + 3)\'}{x^2 + 3} + \\frac{(2x + 7)\'}{2\\sqrt{2x + 7}} = \\frac{2x}{x^2 + 3} + \\frac{2}{2\\sqrt{2x + 7}} = \\frac{2x}{x^2 + 3} + \\frac{1}{\\sqrt{2x + 7}}.$$\n' +
        'Thay $x = 1$:\n' +
        '$$f\'(1) = \\frac{2}{1 + 3} + \\frac{1}{\\sqrt{9}} = \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}.$$',
      mathExplanation:
        '$f\'(1) = \\frac{2}{4} + \\frac{1}{3} = \\frac{5}{6}$.',
      commonMistake:
        'Quên nhân $u\'$ khi lấy đạo hàm hàm hợp: viết $(\\ln(x^2+3))\' = \\frac{1}{x^2+3}$ hoặc $(\\sqrt{2x+7})\' = \\frac{1}{2\\sqrt{2x+7}}$.',
    },
  ],

  // ===========================================================================
  // BÀI 4.4: ĐỌC BBT & NHẬN DIỆN ĐỒ THỊ CƠ BẢN (Anti-Casio) — 5 câu (q-4-4-11..15)
  // ===========================================================================
  'lesson-4-4': [
    {
      id: 'q-4-4-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Đồ thị hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ có nhánh ngoài cùng bên phải đi xuống ($y \\to -\\infty$ khi $x \\to +\\infty$), cắt trục tung tại điểm $(0; 2)$ và có hai điểm cực trị tại $x_1 = -1$, $x_2 = 3$. Khẳng định nào sau đây ĐÚNG về dấu các hệ số?',
      hint: 'Đọc dấu $a$ từ nhánh phải, dấu $d$ từ giao điểm trục tung, rồi dùng hệ thức Vi-ét cho $y\' = 3ax^2 + 2bx + c = 0$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$a < 0,\\; b > 0,\\; c > 0,\\; d > 0$' },
        { id: 'opt-b', label: 'B', content: '$a < 0,\\; b < 0,\\; c > 0,\\; d > 0$' },
        { id: 'opt-c', label: 'C', content: '$a < 0,\\; b > 0,\\; c < 0,\\; d > 0$' },
        { id: 'opt-d', label: 'D', content: '$a > 0,\\; b < 0,\\; c < 0,\\; d > 0$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Tư duy định tính kết hợp chọn hàm mẫu kiểm chứng',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'Anti-Casio: Chọn a = -1 → y\' = -3(x+1)(x-3)',
          note: 'Casio không thể đọc trực tiếp dấu hệ số từ mô tả hình học. Bạn suy luận bằng Vi-ét, hoặc chọn nhanh $a = -1$ rồi khai triển $-3(x+1)(x-3) = -3x^2 + 6x + 9$ để đối chiếu dấu $b = 3 > 0, c = 9 > 0$.',
        },
      ],
      manualSolution:
        '• **Xét dấu $a$:** Nhánh ngoài cùng bên phải đi xuống ($\\lim_{x \\to +\\infty} y = -\\infty$) suy ra $a < 0$.\n' +
        '• **Xét dấu $d$:** Đồ thị cắt trục tung tại $(0; 2)$ nên $y(0) = d = 2 > 0$.\n' +
        '• **Xét dấu $b, c$:** Đạo hàm $y\' = 3ax^2 + 2bx + c = 0$ có hai nghiệm $x_1 = -1, x_2 = 3$. Theo định lí Vi-ét:\n' +
        '  - $x_1 + x_2 = -\\frac{2b}{3a} = -1 + 3 = 2 > 0$. Vì $a < 0$ nên $-2b < 0 \\Rightarrow b > 0$.\n' +
        '  - $x_1 x_2 = \\frac{c}{3a} = (-1) \\cdot 3 = -3 < 0$. Vì $a < 0$ nên $c > 0$.\n' +
        'Vậy $a < 0, b > 0, c > 0, d > 0$. Chọn đáp án **A**.',
      mathExplanation:
        'Nhánh phải đi xuống $\\Rightarrow a < 0$; $y(0) = 2 \\Rightarrow d > 0$; Vi-ét cho $x_1 + x_2 = 2 > 0 \\Rightarrow b > 0$ và $x_1 x_2 = -3 < 0 \\Rightarrow c > 0$.',
      commonMistake:
        'Quên rằng $a < 0$ khi nhân chéo trong bất đẳng thức Vi-ét ($-\\frac{2b}{3a} > 0$ và $\\frac{c}{3a} < 0$), dẫn đến đảo ngược dấu của cả $b$ và $c$.',
    },
    {
      id: 'q-4-4-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số $y = \\frac{ax + b}{cx + d}$ ($c \\ne 0, ad - bc \\ne 0$) có đồ thị nhận đường thẳng $x = 2$ làm tiệm cận đứng, đường thẳng $y = -3$ làm tiệm cận ngang và đi qua điểm $M(1; 1)$. Giá trị biểu thức $P = \\frac{a + b}{c}$ bằng:',
      hint: 'Từ tiệm cận đứng $x = -\\frac{d}{c} = 2$ và tiệm cận ngang $y = \\frac{a}{c} = -3$, chia cả tử và mẫu cho $c$ rồi thế tọa độ $M(1; 1)$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$-1$' },
        { id: 'opt-b', label: 'B', content: '$-5$' },
        { id: 'opt-c', label: 'C', content: '$1$' },
        { id: 'opt-d', label: 'D', content: '$5$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Chuẩn hóa $c = 1$ rồi kiểm tra bằng tư duy',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'Anti-Casio: Đặt c = 1 → a = -3, d = -2',
          note: 'Do bài toán chứa tỉ số đồng bậc nên Casio không giải trực tiếp 4 ẩn. Ta chuẩn hóa $c = 1$ để giảm ngay về 1 ẩn $b$ rồi thế điểm $M(1; 1)$.',
        },
      ],
      manualSolution:
        'Vì $c \\ne 0$, chia cả tử và mẫu cho $c$ (tương đương chuẩn hóa $c = 1$):\n' +
        '• Tiệm cận đứng $x = -\\frac{d}{c} = 2 \\Rightarrow \\frac{d}{c} = -2$.\n' +
        '• Tiệm cận ngang $y = \\frac{a}{c} = -3$.\n' +
        'Khi đó hàm số viết lại thành: $y = \\frac{-3x + \\frac{b}{c}}{x - 2}$.\n' +
        'Đồ thị đi qua điểm $M(1; 1)$ nên:\n' +
        '$$1 = \\frac{-3(1) + \\frac{b}{c}}{1 - 2} = \\frac{-3 + \\frac{b}{c}}{-1} \\iff -1 = -3 + \\frac{b}{c} \\iff \\frac{b}{c} = 2.$$\n' +
        'Suy ra $P = \\frac{a + b}{c} = \\frac{a}{c} + \\frac{b}{c} = -3 + 2 = -1$.',
      mathExplanation:
        'Có $\\frac{a}{c} = -3$, $\\frac{d}{c} = -2$, thay $M(1; 1)$ tìm được $\\frac{b}{c} = 2$, suy ra $P = -3 + 2 = -1$.',
      commonMistake:
        'Nhầm công thức tiệm cận đứng là $x = \\frac{d}{c}$ (thiếu dấu trừ) dẫn đến thế $x + 2$ ở mẫu và tính sai $\\frac{b}{c} = 6$.',
    },
    {
      id: 'q-4-4-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đạo hàm $f\'(x) = x^2(x - 1)(x + 2)^3$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Chỉ các nghiệm **bội lẻ** của $f\'(x) = 0$ mới làm đạo hàm đổi dấu và tạo ra điểm cực trị!',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Hàm số $y = f(x)$ có đúng 3 điểm cực trị.',
          isTrue: false,
          explanation:
            'Sai. $f\'(x) = 0$ có 3 nghiệm $x = -2$ (bội 3), $x = 0$ (bội 2), $x = 1$ (bội 1). Nghiệm bội chẵn $x = 0$ không làm đổi dấu $f\'(x)$ nên hàm số chỉ có 2 điểm cực trị.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Hàm số đạt cực đại tại $x = -2$.',
          isTrue: true,
          explanation:
            'Đúng. Bảng xét dấu $f\'(x)$: dương trên $(-\\infty; -2)$ và âm trên $(-2; 1)$, nên $f\'(x)$ đổi dấu từ $+$ sang $-$ qua $x = -2$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Hàm số nghịch biến trên khoảng $(-2; 1)$.',
          isTrue: true,
          explanation:
            'Đúng. Trên $(-2; 1)$, ta có $f\'(x) \\le 0$ và $f\'(x) = 0$ chỉ tại một điểm hữu hạn $x = 0$, do đó hàm số nghịch biến trên toàn khoảng $(-2; 1)$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: '$f(0) > f(1)$.',
          isTrue: true,
          explanation:
            'Đúng. Vì $f(x)$ liên tục trên $[-2; 1]$ và nghịch biến trên $(-2; 1)$, với $0 < 1$ ta suy ra $f(0) > f(1)$.',
        },
      ],
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Chỉ dùng CALC thử dấu $f\'(x)$ nếu sợ nhầm dấu',
          keys: [{ label: 'CALC', variant: 'action' }],
          screenPreview: 'x=-3 → + ; x=-1 → - ; x=0.5 → - ; x=2 → +',
          note: 'Trọng tâm là tư duy nghiệm bội chẵn/lẻ. Nếu muốn chắc chắn 100% dấu của $f\'(x)$ trên từng khoảng, bạn nhập $f\'(x)$ và bấm `CALC` tại $-3, -1, 0.5, 2$.',
        },
      ],
      manualSolution:
        '• Giải $f\'(x) = 0 \\iff x^2(x - 1)(x + 2)^3 = 0 \\iff x \\in \\{-2; 0; 1\\}$.\n' +
        '  Trong đó: $x = -2$ (bội 3 — lẻ), $x = 0$ (bội 2 — chẵn), $x = 1$ (bội 1 — lẻ).\n' +
        '• Bảng xét dấu $f\'(x)$:\n' +
        '  - $x \\in (1; +\\infty)$: $f\'(x) > 0$.\n' +
        '  - $x \\in (0; 1)$: $f\'(x) < 0$.\n' +
        '  - $x \\in (-2; 0)$: $f\'(x) < 0$ (không đổi dấu qua nghiệm bội chẵn $x = 0$).\n' +
        '  - $x \\in (-\\infty; -2)$: $f\'(x) > 0$.\n' +
        '• Kết luận:\n' +
        '  - (a) **Sai**: chỉ có 2 điểm cực trị ($x = -2$ và $x = 1$).\n' +
        '  - (b) **Đúng**: $f\'(x)$ đổi dấu $+$ sang $-$ tại $x = -2$.\n' +
        '  - (c) **Đúng**: $f\'(x) \\le 0$ trên $(-2; 1)$ và chỉ bằng $0$ tại điểm cô lập $x = 0$.\n' +
        '  - (d) **Đúng**: $f$ nghịch biến trên $[-2; 1]$ nên $0 < 1 \\Rightarrow f(0) > f(1)$.',
      mathExplanation:
        'Nghiệm $x = 0$ bội chẵn không phải cực trị; $f\'(x)$ dương trên $(-\\infty; -2) \\cup (1; +\\infty)$ và âm trên $(-2; 1) \\setminus \\{0\\}$. Đáp án: S - Đ - Đ - Đ.',
      commonMistake:
        'Đếm luôn nghiệm bội chẵn $x = 0$ là điểm cực trị (chọn sai ý a) hoặc nghĩ hàm không nghịch biến trên $(-2; 1)$ chỉ vì $f\'(0) = 0$.',
    },
    {
      id: 'q-4-4-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có $f\'(x) > 0$ trên $(-\\infty; -3)$ và $(2; 5)$; $f\'(x) < 0$ trên $(-3; 2)$ và $(5; +\\infty)$. Biết $f(-3) = 4$, $f(2) = -1$, $f(5) = 6$ và $\\lim_{x \\to \\pm\\infty} f(x) = -\\infty$. Có bao nhiêu giá trị nguyên của tham số $m$ để phương trình $f(x) = m$ có đúng 4 nghiệm thực phân biệt?',
      hint: 'Vẽ nhanh dáng điệu BBT dạng chữ M với hai đỉnh cao $(4$ và $6)$ và một đáy $(-1)$, rồi cắt ngang bằng đường thẳng $y = m$.',
      acceptedAnswers: ['4', '4.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số giá trị nguyên của m...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Phác họa nhanh BBT hình chữ M',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: '-∞ ↗ 4 ↘ -1 ↗ 6 ↘ -∞',
          note: 'Không có công thức tường minh của $f(x)$ nên Casio không thể bấm. Vẽ sơ đồ mũi tên lên–xuống và đếm giao điểm với đường thẳng ngang $y = m$.',
        },
      ],
      manualSolution:
        'Từ dấu của $f\'(x)$ và các giá trị cực trị, ta lập dáng điệu bảng biến thiên của $y = f(x)$:\n' +
        '• Trên $(-\\infty; -3)$: $f(x)$ tăng từ $-\\infty$ lên cực đại $4$.\n' +
        '• Trên $(-3; 2)$: $f(x)$ giảm từ $4$ xuống cực tiểu $-1$.\n' +
        '• Trên $(2; 5)$: $f(x)$ tăng từ $-1$ lên cực đại $6$.\n' +
        '• Trên $(5; +\\infty)$: $f(x)$ giảm từ $6$ xuống $-\\infty$.\n' +
        'Số nghiệm của phương trình $f(x) = m$ là số giao điểm của đồ thị $y = f(x)$ và đường thẳng nằm ngang $y = m$.\n' +
        'Để cắt đồ thị tại đúng 4 điểm phân biệt, đường thẳng $y = m$ phải nằm chặt giữa cực tiểu $-1$ và cực đại thấp hơn $4$:\n' +
        '$$-1 < m < 4.$$\n' +
        'Vì $m \\in \\mathbb{Z}$ nên $m \\in \\{0; 1; 2; 3\\}$. Vậy có **4** giá trị nguyên của $m$.',
      mathExplanation:
        'Điều kiện để $y = m$ cắt đồ thị hình chữ M tại 4 điểm phân biệt là $-1 < m < 4$, cho 4 giá trị nguyên $m \\in \\{0; 1; 2; 3\\}$.',
      commonMistake:
        'Lấy nhầm cận trên là cực đại cao hơn ($-1 < m < 6$) hoặc lấy cả dấu bằng ($-1 \\le m \\le 4$ chỉ có 3 nghiệm).',
    },
    {
      id: 'q-4-4-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số trùng phương $y = ax^4 + bx^2 + c$ ($a \\ne 0$) có đồ thị cắt trục tung tại điểm $A(0; -3)$, nhận $A$ làm điểm cực đại và có hai điểm cực tiểu $B, C$ sao cho tam giác $ABC$ vuông cân tại $A$ với cạnh huyền $BC = 2$. Tính giá trị biểu thức $T = a - b - c$.',
      hint: 'Tam giác $ABC$ vuông cân tại $A(0; -3)$ có $BC = 2$ nên $B(-1; -4)$ và $C(1; -4)$. Từ đó tìm $a, b, c$.',
      acceptedAnswers: ['6', '6.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Suy tọa độ $B, C$ từ hình học rồi giải hệ tìm $a, b$',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'A(0;-3), B(-1;-4), C(1;-4) → a=1, b=-2, c=-3',
          note: 'Bài toán hình học–đồ thị yêu cầu xác định tọa độ cực trị bằng tính chất tam giác vuông cân trước khi tính $T = a - b - c = 6$.',
        },
      ],
      manualSolution:
        '• Đồ thị cắt trục tung tại $A(0; -3) \\Rightarrow y(0) = c = -3$.\n' +
        '• Vì $A$ là cực đại và $B, C$ là hai cực tiểu đối xứng qua trục tung $Oy$, đặt $B(-x_0; y_0)$ và $C(x_0; y_0)$ với $x_0 > 0, y_0 < -3$.\n' +
        '• Cạnh huyền $BC = 2x_0 = 2 \\Rightarrow x_0 = 1$.\n' +
        '• Do $\\triangle ABC$ vuông cân tại $A$ nên đường cao $AH = \\frac{BC}{2} = 1$, suy ra $y_0 = y_A - 1 = -3 - 1 = -4$. Vậy $C(1; -4)$.\n' +
        '• Ta có $y\' = 4ax^3 + 2bx = 2x(2ax^2 + b)$. Vì $x = 1$ là điểm cực trị nên:\n' +
        '  $2a(1)^2 + b = 0 \\iff b = -2a$.\n' +
        '• Đồ thị qua $C(1; -4)$ nên:\n' +
        '  $a(1)^4 + b(1)^2 - 3 = -4 \\iff a + b = -1$.\n' +
        '• Thay $b = -2a$ vào được $-a = -1 \\iff a = 1 \\Rightarrow b = -2$.\n' +
        'Vậy $T = a - b - c = 1 - (-2) - (-3) = 6$.',
      mathExplanation:
        'Tìm được $c = -3$, $C(1; -4) \\Rightarrow a = 1, b = -2$. Do đó $T = 1 - (-2) - (-3) = 6$.',
      commonMistake:
        'Nhầm dấu khi cộng chiều cao tam giác ($y_0 = -3 + 1 = -2$ thay vì $-3 - 1 = -4$ do $A$ là cực đại nằm cao hơn $B, C$).',
    },
  ],

  // ===========================================================================
  // BÀI 4.5: CỰC TRỊ & MIN/MAX BẰNG TABLE VÀ d/dx — 5 câu (q-4-5-11..15)
  // ===========================================================================
  'lesson-4-5': [
    {
      id: 'q-4-5-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Tìm giá trị lớn nhất $M$ và giá trị nhỏ nhất $m$ của hàm số $y = x^3 - 3x^2 - 9x + 5$ trên đoạn $[-2; 2]$.',
      hint: 'Dùng `MENU 8` (TABLE) nhập $f(x)$, `Start = -2`, `End = 2`, `Step = 0.5` để quét ngay $M$ và $m$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$M = 10,\\; m = -17$' },
        { id: 'opt-b', label: 'B', content: '$M = 10,\\; m = 3$' },
        { id: 'opt-c', label: 'C', content: '$M = 3,\\; m = -17$' },
        { id: 'opt-d', label: 'D', content: '$M = 5,\\; m = -17$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào chế độ TABLE (`MENU 8`) và nhập hàm số',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: 'x³', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: 'x²', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '9', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: '5', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'f(x)=x³-3x²-9x+5',
          note: 'Bấm `=` bỏ qua $g(x)$.',
        },
        {
          stepNumber: 2,
          title: 'Thiết lập Start = -2, End = 2, Step = 0.5 và đọc cột $f(x)$',
          keys: [
            { label: '(-)', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
            { label: '0', variant: 'number' },
            { label: '.', variant: 'number' },
            { label: '5', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x=-1 → 10 (Max) ; x=2 → -17 (Min)',
          note: 'Quét dọc cột $f(x)$ thấy ngay $M = 10$ tại $x = -1$ và $m = -17$ tại $x = 2$.',
        },
      ],
      manualSolution:
        'Tính đạo hàm: $y\' = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3)$.\n' +
        'Giải $y\' = 0 \\iff x = -1$ (thuộc $[-2; 2]$) hoặc $x = 3$ (loại vì $3 \\notin [-2; 2]$).\n' +
        'Tính giá trị hàm số tại các đầu mút và điểm cực trị trong đoạn:\n' +
        '• $y(-2) = (-2)^3 - 3(-2)^2 - 9(-2) + 5 = -8 - 12 + 18 + 5 = 3$.\n' +
        '• $y(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 5 = -1 - 3 + 9 + 5 = 10$.\n' +
        '• $y(2) = 2^3 - 3(2)^2 - 9(2) + 5 = 8 - 12 - 18 + 5 = -17$.\n' +
        'Vậy $M = 10$ và $m = -17$.',
      mathExplanation:
        'Trên $[-2; 2]$, $y\' = 0$ có nghiệm duy nhất $x = -1$; so sánh $y(-2) = 3, y(-1) = 10, y(2) = -17$ suy ra $M = 10, m = -17$.',
      commonMistake:
        'Quên loại nghiệm $x = 3$ nằm ngoài đoạn $[-2; 2]$ rồi tính $y(3) = -22$ và chọn nhầm $m = -22$.',
    },
    {
      id: 'q-4-5-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Giá trị nhỏ nhất của hàm số $f(x) = x + \\frac{9}{x - 1}$ trên khoảng $(1; +\\infty)$ bằng bao nhiêu?',
      hint: 'Tách $x = (x - 1) + 1$ rồi áp dụng bất đẳng thức Cô-si, hoặc dùng `TABLE` quét từ $x = 1.5$ đến $x = 8$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$6$' },
        { id: 'opt-b', label: 'B', content: '$7$' },
        { id: 'opt-c', label: 'C', content: '$8$' },
        { id: 'opt-d', label: 'D', content: '$5$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào `MENU 8` (TABLE), nhập $f(x) = x + \\frac{9}{x - 1}$',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: 'a/b', variant: 'function' },
            { label: '9', variant: 'number' },
            { label: '▼', variant: 'nav' },
            { label: 'x', variant: 'alpha' },
            { label: '-', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'Start=1.5, End=8, Step=0.5',
          note: 'Quét bảng giá trị trên khoảng $(1; +\\infty)$.',
        },
        {
          stepNumber: 2,
          title: 'Đọc điểm đáy trong bảng TABLE',
          keys: [{ label: '=', variant: 'equals' }],
          screenPreview: 'x=3.5→7.1 ; x=4→7 ; x=4.5→7.07',
          note: 'Giá trị giảm xuống đáy đúng bằng $7$ tại $x = 4$ rồi tăng trở lại.',
        },
      ],
      manualSolution:
        '• **Cách 1 (Bất đẳng thức Cô-si):** Với $x > 1 \\Rightarrow x - 1 > 0$, ta viết:\n' +
        '$$f(x) = (x - 1) + \\frac{9}{x - 1} + 1 \\ge 2\\sqrt{(x - 1) \\cdot \\frac{9}{x - 1}} + 1 = 2 \\cdot 3 + 1 = 7.$$\n' +
        'Dấu bằng xảy ra khi $(x - 1)^2 = 9 \\iff x - 1 = 3 \\iff x = 4 \\in (1; +\\infty)$.\n' +
        '• **Cách 2 (Đạo hàm):** $f\'(x) = 1 - \\frac{9}{(x - 1)^2} = 0 \\iff x = 4$ (do $x > 1$). BBT cho thấy $f$ đạt cực tiểu và cũng là GTNN tại $x = 4$ với $f(4) = 7$.',
      mathExplanation:
        'Biến đổi $f(x) = (x - 1) + \\frac{9}{x - 1} + 1 \\ge 2\\sqrt{9} + 1 = 7$, đạt được tại $x = 4$.',
      commonMistake:
        'Quên cộng bù $+1$ sau khi tách $x = (x - 1) + 1$, dẫn đến chọn nhầm đáp án $6$ (đáp án A).',
    },
    {
      id: 'q-4-5-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Cho hàm số $y = \\frac{x^2 + 2x + 5}{x + 1}$ xét trên khoảng $(-1; +\\infty)$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Chia đa thức đưa về $y = x + 1 + \\frac{4}{x + 1}$ hoặc dùng `MENU 8` (TABLE) quét trên $(-0.5; 4)$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Hàm số đạt cực tiểu tại $x = 1$.',
          isTrue: true,
          explanation:
            'Đúng. $y\' = 1 - \\frac{4}{(x + 1)^2} = 0 \\iff (x + 1)^2 = 4 \\iff x = 1$ (do $x > -1$), và $y\'$ đổi dấu từ $-$ sang $+$ qua $x = 1$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Giá trị cực tiểu của hàm số bằng $4$.',
          isTrue: true,
          explanation: 'Đúng. Thay $x = 1$ vào hàm số: $y(1) = \\frac{1 + 2 + 5}{1 + 1} = 4$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Hàm số nghịch biến trên khoảng $(-1; 2)$.',
          isTrue: false,
          explanation:
            'Sai. Hàm số chỉ nghịch biến trên $(-1; 1)$ và đồng biến trên $(1; +\\infty)$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Trên đoạn $[0; 3]$, giá trị lớn nhất của hàm số bằng $5$.',
          isTrue: true,
          explanation:
            'Đúng. Ta có $y(0) = 5$, $y(1) = 4$, $y(3) = \\frac{9 + 6 + 5}{4} = 5$. Vậy $\\max_{[0;3]} y = 5$.',
        },
      ],
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Dùng `MENU 8` (TABLE) nhập $f(x) = \\frac{x^2 + 2x + 5}{x + 1}$ trên $[0; 3]$ với Step = 0.5',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: 'a/b', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x=0→5 ; x=1→4 ; x=2→4.33 ; x=3→5',
          note: 'Từ bảng thấy rõ cực tiểu $y = 4$ tại $x = 1$ (a, b Đúng), đồng biến từ $1$ trở đi (c Sai) và Max trên $[0; 3]$ bằng $5$ (d Đúng).',
        },
      ],
      manualSolution:
        'Chia tử cho mẫu: $y = \\frac{(x + 1)^2 + 4}{x + 1} = (x + 1) + \\frac{4}{x + 1}$.\n' +
        'Tính đạo hàm trên $(-1; +\\infty)$:\n' +
        '$$y\' = 1 - \\frac{4}{(x + 1)^2} = \\frac{(x + 1)^2 - 4}{(x + 1)^2}.$$\n' +
        'Giải $y\' = 0 \\iff x + 1 = 2 \\iff x = 1$ (vì $x > -1$).\n' +
        '• $y\' < 0$ trên $(-1; 1)$ và $y\' > 0$ trên $(1; +\\infty)$ nên hàm số đạt cực tiểu tại $x = 1$ với $y_{\\text{CT}} = y(1) = 4$ $\\Rightarrow$ **(a) Đúng, (b) Đúng, (c) Sai**.\n' +
        '• Trên $[0; 3]$: so sánh $y(0) = 5, y(1) = 4, y(3) = \\frac{20}{4} = 5 \\Rightarrow \\max_{[0;3]} y = 5$ $\\Rightarrow$ **(d) Đúng**.',
      mathExplanation:
        'Hàm số giảm trên $(-1; 1)$ và tăng trên $(1; +\\infty)$, đạt cực tiểu $y(1) = 4$; trên $[0; 3]$ có Max bằng $y(0) = y(3) = 5$. Đáp án: Đ - Đ - S - Đ.',
      commonMistake:
        'Khi bấm đạo hàm thương bằng tay dễ nhầm dấu hoặc quên kiểm tra cả hai đầu mút $x = 0$ và $x = 3$ ở ý (d).',
    },
    {
      id: 'q-4-5-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Tìm giá trị lớn nhất của hàm số $y = x + \\sqrt{8 - x^2}$ trên tập xác định của nó (nhập số nguyên).',
      hint: 'Tập xác định $[-2\\sqrt{2}; 2\\sqrt{2}] \\approx [-2.82; 2.82]$. Dùng `TABLE` quét từ $-2.8$ đến $2.8$, hoặc áp dụng bất đẳng thức Bunhiacopxki.',
      acceptedAnswers: ['4', '4.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào `MENU 8` (TABLE), nhập $f(x) = x + \\sqrt{8 - x^2}$',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: '√', variant: 'function' },
            { label: '8', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: 'x', variant: 'alpha' },
            { label: 'x²', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'Start=-2.8, End=2.8, Step=0.4',
          note: 'Tập xác định $8 - x^2 \\ge 0 \\iff -2\\sqrt{2} \\le x \\le 2\\sqrt{2} \\approx 2.828$.',
        },
        {
          stepNumber: 2,
          title: 'Đọc đỉnh lớn nhất trên bảng TABLE',
          keys: [{ label: '=', variant: 'equals' }],
          screenPreview: 'x=1.6→3.93 ; x=2→4 ; x=2.4→3.89',
          note: 'Giá trị lớn nhất đạt đúng bằng $4$ tại $x = 2$.',
        },
      ],
      manualSolution:
        'Tập xác định: $D = [-2\\sqrt{2}; 2\\sqrt{2}]$.\n' +
        '• **Cách 1 (Đạo hàm):** Với $x \\in (-2\\sqrt{2}; 2\\sqrt{2})$:\n' +
        '$$y\' = 1 - \\frac{x}{\\sqrt{8 - x^2}} = 0 \\iff \\sqrt{8 - x^2} = x \\iff \\begin{cases} x \\ge 0 \\\\ 8 - x^2 = x^2 \\end{cases} \\iff x = 2.$$\n' +
        'Tính giá trị tại $x = 2$ và hai đầu mút:\n' +
        '$y(-2\\sqrt{2}) = -2\\sqrt{2}$; $y(2\\sqrt{2}) = 2\\sqrt{2} \\approx 2{,}83$; $y(2) = 2 + \\sqrt{8 - 4} = 4$.\n' +
        '• **Cách 2 (Bunhiacopxki):** $(1 \\cdot x + 1 \\cdot \\sqrt{8 - x^2})^2 \\le (1^2 + 1^2)(x^2 + 8 - x^2) = 16 \\Rightarrow y \\le 4$, dấu bằng tại $x = 2$.\n' +
        'Vậy giá trị lớn nhất của hàm số là $4$.',
      mathExplanation:
        'Đạo hàm triệt tiêu tại $x = 2$, cho giá trị lớn nhất $y(2) = 2 + \\sqrt{4} = 4$.',
      commonMistake:
        'Bình phương hai vế phương trình $\\sqrt{8 - x^2} = x$ mà quên điều kiện $x \\ge 0$ nên lấy thêm nghiệm $x = -2$ (tại đó $y(-2) = 0$ không phải cực trị).',
    },
    {
      id: 'q-4-5-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      prompt:
        'Tìm giá trị thực của tham số $m$ để hàm số $y = x^3 - 3mx^2 + 3(m^2 - 1)x + 2$ đạt cực tiểu tại $x = 2$.',
      hint: 'Hàm số đạt cực tiểu tại $x = 2$ cần đồng thời hai điều kiện: $y\'(2) = 0$ VÀ $y\'\'(2) > 0$. Đừng quên thử lại!',
      acceptedAnswers: ['1', '1.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập giá trị của m...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải $y\'(2) = 0$ bằng `MENU 9 2 2` (EQN bậc 2)',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: '3m² - 12m + 9 = 0 → m = 1 ; m = 3',
          note: 'Từ $y\'(x) = 3x^2 - 6mx + 3(m^2 - 1)$, thay $x = 2$ được $3m^2 - 12m + 9 = 0 \\iff m = 1$ hoặc $m = 3$.',
        },
        {
          stepNumber: 2,
          title: 'Kiểm tra $y\'\'(2) = 12 - 6m > 0$ để loại nghiệm cực đại',
          keys: [
            { label: '1', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'm=1 → y\'\'(2)=6>0 (CT) ; m=3 → -6<0 (CĐ)',
          note: 'Chỉ có $m = 1$ thỏa mãn điều kiện cực tiểu ($y\'\'(2) > 0$).',
        },
      ],
      manualSolution:
        'Tính đạo hàm cấp 1 và cấp 2 của hàm số:\n' +
        '$$y\' = 3x^2 - 6mx + 3(m^2 - 1), \\qquad y\'\' = 6x - 6m.$$\n' +
        '• **Điều kiện cần** để hàm số đạt cực tiểu tại $x = 2$ là $y\'(2) = 0$:\n' +
        '$$3(2)^2 - 6m(2) + 3(m^2 - 1) = 0 \\iff 3m^2 - 12m + 9 = 0 \\iff m^2 - 4m + 3 = 0 \\iff \\left[\\begin{array}{l} m = 1 \\\\ m = 3 \\end{array}\\right.$$\n' +
        '• **Điều kiện đủ** để $x = 2$ là điểm cực tiểu là $y\'\'(2) > 0$:\n' +
        '  - Với $m = 1$: $y\'\'(2) = 6(2) - 6(1) = 6 > 0 \\Rightarrow x = 2$ là điểm **cực tiểu** (Nhận).\n' +
        '  - Với $m = 3$: $y\'\'(2) = 6(2) - 6(3) = -6 < 0 \\Rightarrow x = 2$ là điểm **cực đại** (Loại).\n' +
        'Vậy $m = 1$.',
      mathExplanation:
        '$y\'(2) = 0$ cho $m = 1$ hoặc $m = 3$; kiểm tra $y\'\'(2) = 12 - 6m > 0$ loại $m = 3$ và nhận $m = 1$.',
      commonMistake:
        'Chỉ giải $y\'(2) = 0$ mà không kiểm tra $y\'\'(2) > 0$, dẫn đến nhầm lẫn giữa cực đại ($m = 3$) và cực tiểu ($m = 1$).',
    },
  ],

  // ===========================================================================
  // BÀI 4.6: HÀM SỐ MŨ & LOGARIT, LÃI SUẤT — 5 câu (q-4-6-11..15)
  // ===========================================================================
  'lesson-4-6': [
    {
      id: 'q-4-6-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt: 'Tập nghiệm của phương trình $\\log_2(x - 1) + \\log_2(x + 1) = 3$ là:',
      hint: 'Chú ý điều kiện xác định $x > 1$ trước khi gộp logarit, hoặc dùng `SHIFT CALC` (SOLVE) trên Casio.',
      options: [
        { id: 'opt-a', label: 'A', content: '$S = \\{3\\}$' },
        { id: 'opt-b', label: 'B', content: '$S = \\{-3; 3\\}$' },
        { id: 'opt-c', label: 'C', content: '$S = \\{5\\}$' },
        { id: 'opt-d', label: 'D', content: '$S = \\{2\\}$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'SOLVE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập phương trình và bấm `SHIFT CALC` (SOLVE) tại $x = 2$',
          keys: [
            { label: 'log_■', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: 'x', variant: 'alpha' },
            { label: '-', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '+', variant: 'operator' },
            { label: 'log_■', variant: 'function' },
            { label: 'SHIFT', variant: 'shift' },
            { label: 'CALC', variant: 'action' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x = 3 ; L-R = 0',
          note: 'Máy tìm ra ngay nghiệm $x = 3$. Kiểm tra thử $x = -3$ bằng `CALC` máy báo Math ERROR nên loại đáp án B.',
        },
      ],
      manualSolution:
        'Điều kiện xác định: $\\begin{cases} x - 1 > 0 \\\\ x + 1 > 0 \\end{cases} \\iff x > 1$.\n' +
        'Với điều kiện $x > 1$, phương trình tương đương:\n' +
        '$$\\log_2\\big((x - 1)(x + 1)\\big) = 3 \\iff x^2 - 1 = 2^3 = 8 \\iff x^2 = 9 \\iff \\left[\\begin{array}{l} x = 3 \\text{ (nhận)} \\\\ x = -3 \\text{ (loại)} \\end{array}\\right.$$\n' +
        'Vậy tập nghiệm của phương trình là $S = \\{3\\}$.',
      mathExplanation:
        'Gộp thành $\\log_2(x^2 - 1) = 3 \\iff x = \\pm 3$, đối chiếu điều kiện $x > 1$ chỉ nhận $x = 3$.',
      commonMistake:
        'Gộp ngay thành $\\log_2(x^2 - 1) = 3$ mà quên đặt điều kiện ban đầu $x - 1 > 0$, dẫn đến nhận cả nghiệm ngoại lai $x = -3$ (đáp án B).',
    },
    {
      id: 'q-4-6-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Đặt $a = \\log_2 3$ và $b = \\log_2 5$. Hãy biểu diễn $\\log_{15} 24$ theo $a$ và $b$.',
      hint: 'Lưu $\\log_2 3 \\to A$, $\\log_2 5 \\to B$ bằng phím `STO`, rồi so sánh giá trị $\\log_{15} 24$ với 4 đáp án.',
      options: [
        { id: 'opt-a', label: 'A', content: '$\\frac{3 + a}{a + b}$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{3 + b}{a + b}$' },
        { id: 'opt-c', label: 'C', content: '$\\frac{3a}{a + b}$' },
        { id: 'opt-d', label: 'D', content: '$\\frac{3 + a}{ab}$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu $\\log_2 3$ vào biến `A` và $\\log_2 5$ vào biến `B`',
          keys: [
            { label: 'log_■', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '3', variant: 'number' },
            { label: 'STO', variant: 'action' },
            { label: 'A', variant: 'alpha' },
          ],
          screenPreview: 'log₂(3) → A (≈1.58496)',
          note: 'Làm tương tự với $\\log_2 5 \\to B$ ($\\approx 2.32193$).',
        },
        {
          stepNumber: 2,
          title: 'Tính $\\log_{15} 24$ trừ từng đáp án, đáp án nào ra $0$ là đúng',
          keys: [
            { label: 'log_■', variant: 'function' },
            { label: '1', variant: 'number' },
            { label: '5', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '2', variant: 'number' },
            { label: '4', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: 'a/b', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'log₁₅(24) - (3+A)/(A+B) = 0',
          note: 'Hiệu bằng đúng $0$ nên chọn ngay đáp án A.',
        },
      ],
      manualSolution:
        'Áp dụng công thức đổi cơ số sang cơ số $2$:\n' +
        '$$\\log_{15} 24 = \\frac{\\log_2 24}{\\log_2 15} = \\frac{\\log_2(2^3 \\cdot 3)}{\\log_2(3 \\cdot 5)} = \\frac{\\log_2 2^3 + \\log_2 3}{\\log_2 3 + \\log_2 5} = \\frac{3 + a}{a + b}.$$',
      mathExplanation:
        'Đổi về cơ số $2$: $\\log_2 24 = 3 + \\log_2 3 = 3 + a$ và $\\log_2 15 = \\log_2 3 + \\log_2 5 = a + b$.',
      commonMistake:
        'Nhầm công thức $\\log(uv) = \\log u \\cdot \\log v$ thay vì $\\log u + \\log v$, dẫn đến chọn nhầm đáp án C hoặc D.',
    },
    {
      id: 'q-4-6-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt: 'Xét bất phương trình $4^x - 5 \\cdot 2^x + 4 \\le 0$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Đặt ẩn phụ $t = 2^x > 0$ rồi giải bất phương trình bậc hai theo $t$, sau đó nhớ trả về biến $x$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Đặt $t = 2^x$ ($t > 0$), bất phương trình trở thành $t^2 - 5t + 4 \\le 0$.',
          isTrue: true,
          explanation: 'Đúng. Vì $4^x = (2^2)^x = (2^x)^2 = t^2$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Tập nghiệm của bất phương trình đã cho là đoạn $[1; 4]$.',
          isTrue: false,
          explanation:
            'Sai. $[1; 4]$ là tập giá trị của $t = 2^x$. Giải $1 \\le 2^x \\le 4$ ta được $0 \\le x \\le 2$, nên tập nghiệm theo $x$ là $[0; 2]$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Bất phương trình có đúng 3 nghiệm nguyên.',
          isTrue: true,
          explanation: 'Đúng. Tập nghiệm là $[0; 2]$ chứa 3 số nguyên là $0, 1, 2$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Tổng tất cả các nghiệm nguyên của bất phương trình bằng $3$.',
          isTrue: true,
          explanation: 'Đúng. Tổng các nghiệm nguyên là $0 + 1 + 2 = 3$.',
        },
      ],
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Dùng `MENU 8` (TABLE) nhập $f(x) = 4^x - 5 \\cdot 2^x + 4$ với `Start = -1, End = 3, Step = 1`',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x=-1→1.75 ; x=0→0 ; x=1→-2 ; x=2→0 ; x=3→28',
          note: 'Thấy ngay $f(x) \\le 0$ chỉ tại $x \\in [0; 2]$ với đúng 3 nghiệm nguyên $0, 1, 2$ có tổng bằng $3$.',
        },
      ],
      manualSolution:
        'Đặt $t = 2^x > 0$, ta có $4^x = t^2$. Bất phương trình trở thành:\n' +
        '$$t^2 - 5t + 4 \\le 0 \\iff 1 \\le t \\le 4.$$\n' +
        'Thay trả lại $t = 2^x$:\n' +
        '$$1 \\le 2^x \\le 4 \\iff 2^0 \\le 2^x \\le 2^2 \\iff 0 \\le x \\le 2.$$\n' +
        '• Tập nghiệm là $S = [0; 2]$ $\\Rightarrow$ **(a) Đúng**, **(b) Sai**.\n' +
        '• Các nghiệm nguyên là $x \\in \\{0; 1; 2\\}$: có 3 nghiệm nguyên và tổng bằng $0 + 1 + 2 = 3$ $\\Rightarrow$ **(c) Đúng**, **(d) Đúng**.',
      mathExplanation:
        'Giải theo $t = 2^x$ được $1 \\le 2^x \\le 4 \\iff 0 \\le x \\le 2$, có 3 nghiệm nguyên $0, 1, 2$ với tổng bằng $3$. Đáp án: Đ - S - Đ - Đ.',
      commonMistake:
        'Quên bước đổi ngược từ $t \\in [1; 4]$ về $x \\in [0; 2]$ nên kết luận nhầm tập nghiệm là $[1; 4]$ (bẫy ở ý b).',
    },
    {
      id: 'q-4-6-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Một người gửi tiết kiệm $100$ triệu đồng vào ngân hàng theo thể thức lãi kép kỳ hạn 1 năm với lãi suất $6\\%/\\text{năm}$ (không rút lãi). Hỏi sau ít nhất bao nhiêu năm nguyên thì tổng số tiền người đó nhận được vượt quá $150$ triệu đồng?',
      hint: 'Dùng công thức lãi kép $T = A(1 + r)^n > 150$, suy ra $n > \\log_{1{,}06}(1{,}5)$ rồi làm tròn lên số nguyên gần nhất.',
      acceptedAnswers: ['7', '7.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số năm nguyên...',
      unit: 'năm',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm trực tiếp $\\log_{1{,}06}(1{,}5)$ trên Casio fx-580VN X',
          keys: [
            { label: 'log_■', variant: 'function' },
            { label: '1', variant: 'number' },
            { label: '.', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '6', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '1', variant: 'number' },
            { label: '.', variant: 'number' },
            { label: '5', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '6.958515... → 7 năm',
          note: 'Vì cần số năm nguyên để tiền vượt quá $150$ triệu nên ta làm tròn lên thành $7$ năm.',
        },
      ],
      manualSolution:
        'Áp dụng công thức lãi kép với vốn gốc $A = 100$ (triệu đồng) và lãi suất $r = 6\\% = 0{,}06$:\n' +
        '$$T_n = 100(1 + 0{,}06)^n = 100 \\cdot 1{,}06^n.$$\n' +
        'Yêu cầu bài toán:\n' +
        '$$100 \\cdot 1{,}06^n > 150 \\iff 1{,}06^n > 1{,}5 \\iff n > \\log_{1{,}06}(1{,}5) \\approx 6{,}96.$$\n' +
        'Vì $n$ là số nguyên dương nên giá trị nhỏ nhất của $n$ là $7$ năm (khi đó $T_7 \\approx 150{,}36$ triệu đồng).',
      mathExplanation:
        'Từ $1{,}06^n > 1{,}5 \\iff n > \\log_{1{,}06}(1{,}5) \\approx 6{,}96$, chọn số nguyên nhỏ nhất là $7$ năm.',
      commonMistake:
        'Tính theo lãi đơn $100(1 + 0{,}06n) > 150 \\Rightarrow n > 8{,}33$ nên trả lời sai là `9`, hoặc làm tròn xuống thành `6` năm.',
    },
    {
      id: 'q-4-6-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      prompt:
        'Tính tích tất cả các nghiệm thực của phương trình $\\log_3^2 x - 5\\log_3 x + 6 = 0$.',
      hint: 'Đặt $t = \\log_3 x$ để tìm $t_1 + t_2 = 5$, suy ra $x_1 x_2 = 3^{t_1 + t_2} = 3^5$.',
      acceptedAnswers: ['243', '243.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải phương trình bậc hai $t^2 - 5t + 6 = 0$ bằng `MENU 9 2 2`',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: 't₁ = 3, t₂ = 2',
          note: 'Thu được $\\log_3 x = 3 \\Rightarrow x_1 = 27$ và $\\log_3 x = 2 \\Rightarrow x_2 = 9$.',
        },
        {
          stepNumber: 2,
          title: 'Tính tích $x_1 \\cdot x_2 = 27 \\times 9$ (hoặc $3^5$)',
          keys: [
            { label: '3', variant: 'number' },
            { label: 'x^■', variant: 'function' },
            { label: '5', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '243',
          note: 'Tích hai nghiệm bằng $243$.',
        },
      ],
      manualSolution:
        'Điều kiện xác định: $x > 0$.\n' +
        'Đặt $t = \\log_3 x$, phương trình trở thành:\n' +
        '$$t^2 - 5t + 6 = 0 \\iff \\left[\\begin{array}{l} t = 2 \\\\ t = 3 \\end{array}\\right.$$\n' +
        '• Với $t = 2 \\Rightarrow \\log_3 x = 2 \\iff x_1 = 3^2 = 9$.\n' +
        '• Với $t = 3 \\Rightarrow \\log_3 x = 3 \\iff x_2 = 3^3 = 27$.\n' +
        'Tích các nghiệm là $x_1 \\cdot x_2 = 9 \\cdot 27 = 243$ (hoặc nhanh hơn theo Vi-ét: $x_1 x_2 = 3^{t_1 + t_2} = 3^5 = 243$).',
      mathExplanation:
        'Hai nghiệm là $x_1 = 9$ và $x_2 = 27$, tích $x_1 x_2 = 243$.',
      commonMistake:
        'Áp dụng máy móc định lí Vi-ét ra $t_1 t_2 = 6$ rồi ghi nhầm đáp án là `6` hoặc $3^6 = 729$ thay vì $x_1 x_2 = 3^{t_1 + t_2} = 3^5 = 243$.',
    },
  ],

  // ===========================================================================
  // BÀI 4.7: NGUYÊN HÀM, TÍCH PHÂN & STO A CHỐNG CASIO — 5 câu (q-4-7-11..15)
  // ===========================================================================
  'lesson-4-7': [
    {
      id: 'q-4-7-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      prompt:
        'Biết $\\int_1^3 \\frac{2x + 1}{x}\\,dx = a + \\ln b$ với $a, b$ là các số nguyên dương. Giá trị của $a + b$ bằng:',
      hint: 'Tách $\\frac{2x + 1}{x} = 2 + \\frac{1}{x}$ để tính nguyên hàm, hoặc bấm tích phân lưu vào `A` rồi thử $e^{A - a} = b$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$7$' },
        { id: 'opt-b', label: 'B', content: '$5$' },
        { id: 'opt-c', label: 'C', content: '$6$' },
        { id: 'opt-d', label: 'D', content: '$9$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm tích phân và lưu vào biến `A` (`STO A`)',
          keys: [
            { label: '∫', variant: 'function' },
            { label: 'a/b', variant: 'function' },
            { label: 'STO', variant: 'action' },
            { label: 'A', variant: 'alpha' },
          ],
          screenPreview: '∫₁³ (2x+1)/x dx → A ≈ 5.098612',
          note: 'Lưu giá trị tích phân vào `A`.',
        },
        {
          stepNumber: 2,
          title: 'Dùng TABLE quét $f(x) = e^{A - x}$ để tìm cặp số nguyên $(a; b)$',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: 'SHIFT', variant: 'shift' },
            { label: 'ln', variant: 'function' },
            { label: 'A', variant: 'alpha' },
            { label: '-', variant: 'operator' },
            { label: 'x', variant: 'alpha' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x = 4 → f(4) = 3.000000',
          note: 'Tại $a = 4$ cho ngay $b = 3$ (nguyên dương). Vậy $a + b = 7$.',
        },
      ],
      manualSolution:
        'Chia từng hạng tử cho $x$:\n' +
        '$$\\int_1^3 \\frac{2x + 1}{x}\\,dx = \\int_1^3 \\left(2 + \\frac{1}{x}\\right)dx = \\Big(2x + \\ln|x|\\Big)\\Big|_1^3 = (6 + \\ln 3) - (2 + \\ln 1) = 4 + \\ln 3.$$\n' +
        'Đối chiếu với $a + \\ln b$ ta có $a = 4, b = 3 \\Rightarrow a + b = 7$.',
      mathExplanation:
        'Nguyên hàm là $2x + \\ln x$, thay cận từ $1$ đến $3$ được $4 + \\ln 3$, suy ra $a = 4, b = 3$ và $a + b = 7$.',
      commonMistake:
        'Quên trừ cận dưới $2(1) = 2$ nên ra nhầm $6 + \\ln 3$ và chọn sai đáp án D ($9$).',
    },
    {
      id: 'q-4-7-12',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Biết $I = \\int_0^1 \\frac{dx}{x^2 + 3x + 2} = \\ln\\left(\\frac{a}{b}\\right)$ với $a, b \\in \\mathbb{Z}^+$ và phân số $\\frac{a}{b}$ tối giản. Giá trị $a + b$ bằng:',
      hint: 'Bấm tích phân lưu vào `A`, sau đó tính $e^A$ trên Casio sẽ ra ngay phân số $\\frac{a}{b}$!',
      options: [
        { id: 'opt-a', label: 'A', content: '$5$' },
        { id: 'opt-b', label: 'B', content: '$7$' },
        { id: 'opt-c', label: 'C', content: '$9$' },
        { id: 'opt-d', label: 'D', content: '$11$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm tích phân $I$ và lưu vào biến `A`',
          keys: [
            { label: '∫', variant: 'function' },
            { label: 'a/b', variant: 'function' },
            { label: 'STO', variant: 'action' },
            { label: 'A', variant: 'alpha' },
          ],
          screenPreview: '∫₀¹ 1/(x²+3x+2) dx → A ≈ 0.287682',
          note: 'Do $I = \\ln\\left(\\frac{a}{b}\\right)$ nên $e^A = \\frac{a}{b}$.',
        },
        {
          stepNumber: 2,
          title: 'Tính $e^A$ để đọc thẳng phân số $\\frac{a}{b}$',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: 'ln', variant: 'function' },
            { label: 'A', variant: 'alpha' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '1.333333333 (= 4/3)',
          note: 'Số $1.33333... = \\frac{4}{3} \\Rightarrow a = 4, b = 3 \\Rightarrow a + b = 7$.',
        },
      ],
      manualSolution:
        'Phân tích mẫu số thành nhân tử và tách phân thức:\n' +
        '$$\\frac{1}{x^2 + 3x + 2} = \\frac{1}{(x + 1)(x + 2)} = \\frac{1}{x + 1} - \\frac{1}{x + 2}.$$\n' +
        'Tính tích phân:\n' +
        '$$I = \\int_0^1 \\left(\\frac{1}{x + 1} - \\frac{1}{x + 2}\\right)dx = \\ln\\left|\\frac{x + 1}{x + 2}\\right|\\Bigg|_0^1 = \\ln\\frac{2}{3} - \\ln\\frac{1}{2} = \\ln\\left(\\frac{2}{3} : \\frac{1}{2}\\right) = \\ln\\frac{4}{3}.$$\n' +
        'Suy ra $a = 4, b = 3 \\Rightarrow a + b = 7$.',
      mathExplanation:
        'Tách thành $\\frac{1}{x+1} - \\frac{1}{x+2}$ cho $I = \\ln\\frac{2}{3} - \\ln\\frac{1}{2} = \\ln\\frac{4}{3}$, nên $a + b = 4 + 3 = 7$.',
      commonMistake:
        'Quên trừ cận dưới $\\ln\\frac{1}{2}$ nên viết $I = \\ln\\frac{2}{3}$ và chọn nhầm đáp án A ($2 + 3 = 5$).',
    },
    {
      id: 'q-4-7-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $\\int_0^2 f(x)\\,dx = 5$ và $\\int_2^5 f(x)\\,dx = -2$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Áp dụng các tính chất cộng cận, đổi cận, tuyến tính và đổi biến $u = 2x$ của tích phân.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: '$\\int_0^5 f(x)\\,dx = 3$.',
          isTrue: true,
          explanation:
            'Đúng. Theo tính chất cộng cận: $\\int_0^5 f(x)\\,dx = \\int_0^2 f(x)\\,dx + \\int_2^5 f(x)\\,dx = 5 + (-2) = 3$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: '$\\int_0^2 \\left[2f(x) + 3x^2\\right]dx = 18$.',
          isTrue: true,
          explanation:
            'Đúng. $\\int_0^2 2f(x)\\,dx + \\int_0^2 3x^2\\,dx = 2 \\cdot 5 + x^3\\big|_0^2 = 10 + 8 = 18$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: '$\\int_0^1 f(2x)\\,dx = 10$.',
          isTrue: false,
          explanation:
            'Sai. Đặt $u = 2x \\Rightarrow dx = \\frac{du}{2}$. Khi đó $\\int_0^1 f(2x)\\,dx = \\frac{1}{2}\\int_0^2 f(u)\\,du = \\frac{5}{2} = 2{,}5$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: '$\\int_5^2 f(x)\\,dx = 2$.',
          isTrue: true,
          explanation:
            'Đúng. Đổi cận tích phân thì đổi dấu: $\\int_5^2 f(x)\\,dx = -\\int_2^5 f(x)\\,dx = -(-2) = 2$.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Dùng Casio tính nhanh thành phần tường minh $\\int_0^2 3x^2\\,dx$ ở ý (b)',
          keys: [
            { label: '∫', variant: 'function' },
            { label: '3', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: 'x²', variant: 'function' },
            { label: '▶', variant: 'nav' },
            { label: '0', variant: 'number' },
            { label: '▲', variant: 'nav' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '8 → 2(5) + 8 = 18',
          note: 'Phần còn lại kiểm tra bằng tính chất tích phân: cộng cận, đổi cận và đổi biến $u = 2x$.',
        },
      ],
      manualSolution:
        '• **Ý (a):** $\\int_0^5 f(x)\\,dx = \\int_0^2 f(x)\\,dx + \\int_2^5 f(x)\\,dx = 5 + (-2) = 3$ (**Đúng**).\n' +
        '• **Ý (b):** $\\int_0^2 [2f(x) + 3x^2]\\,dx = 2\\int_0^2 f(x)\\,dx + \\left.x^3\\right|_0^2 = 2(5) + (8 - 0) = 18$ (**Đúng**).\n' +
        '• **Ý (c):** Đặt $u = 2x \\Rightarrow du = 2dx \\Rightarrow dx = \\frac{1}{2}du$. Đổi cận: $x = 0 \\Rightarrow u = 0$; $x = 1 \\Rightarrow u = 2$.\n' +
        '  Suy ra $\\int_0^1 f(2x)\\,dx = \\frac{1}{2}\\int_0^2 f(u)\\,du = \\frac{5}{2} \\ne 10$ (**Sai**).\n' +
        '• **Ý (d):** $\\int_5^2 f(x)\\,dx = -\\int_2^5 f(x)\\,dx = -(-2) = 2$ (**Đúng**).',
      mathExplanation:
        'Các mệnh đề đúng là (a), (b), (d); mệnh đề (c) sai vì phải chia cho $2$ khi đổi biến $u = 2x$. Đáp án: Đ - Đ - S - Đ.',
      commonMistake:
        'Nhầm $dx = 2du$ thay vì $dx = \\frac{1}{2}du$ khi đặt $u = 2x$, dẫn đến nhân đôi kết quả thành $10$ ở ý (c).',
    },
    {
      id: 'q-4-7-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      prompt:
        'Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = x^2 - 4x + 3$ và trục hoành (nhập phân số tối giản dạng `a/b` hoặc số thập phân làm tròn 2 chữ số).',
      hint: 'Tìm hai giao điểm với trục hoành ($x = 1, x = 3$) rồi bấm tích phân $\\int_1^3 |x^2 - 4x + 3|\\,dx$ bằng phím `SHIFT (` (Abs).',
      acceptedAnswers: ['4/3', '1.33', '1.333'],
      numericTolerance: 0.01,
      placeholder: 'Nhập phân số (VD: 4/3)...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tìm hai cận $x = 1, x = 3$ rồi bấm $\\int_1^3 |x^2 - 4x + 3|\\,dx$',
          keys: [
            { label: '∫', variant: 'function' },
            { label: 'SHIFT', variant: 'shift' },
            { label: '(', variant: 'operator' },
            { label: 'x', variant: 'alpha' },
            { label: 'x²', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '4', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '+', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '1', variant: 'number' },
            { label: '▲', variant: 'nav' },
            { label: '3', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '1.333333333 (= 4/3)',
          note: 'Có dấu trị tuyệt đối `Abs` nên không bao giờ bị ra diện tích âm!',
        },
      ],
      manualSolution:
        'Phương trình hoành độ giao điểm với trục hoành ($y = 0$):\n' +
        '$$x^2 - 4x + 3 = 0 \\iff \\left[\\begin{array}{l} x = 1 \\\\ x = 3 \\end{array}\\right.$$\n' +
        'Trên đoạn $[1; 3]$, ta có $x^2 - 4x + 3 \\le 0$. Diện tích hình phẳng là:\n' +
        '$$S = \\int_1^3 |x^2 - 4x + 3|\\,dx = \\int_1^3 (-x^2 + 4x - 3)\\,dx = \\left(-\\frac{x^3}{3} + 2x^2 - 3x\\right)\\Bigg|_1^3$$\n' +
        '$$= (-9 + 18 - 9) - \\left(-\\frac{1}{3} + 2 - 3\\right) = 0 - \\left(-\\frac{4}{3}\\right) = \\frac{4}{3}.$$',
      mathExplanation:
        'Hoành độ giao điểm $x = 1$ và $x = 3$; $S = \\int_1^3 |x^2 - 4x + 3|\\,dx = \\frac{(3 - 1)^3}{6} = \\frac{4}{3}$.',
      commonMistake:
        'Quên dấu trị tuyệt đối nên bấm $\\int_1^3 (x^2 - 4x + 3)\\,dx = -\\frac{4}{3}$ và điền đáp án âm.',
    },
    {
      id: 'q-4-7-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      prompt:
        'Biết tích phân $I = \\int_0^1 (3x + 2)e^x\\,dx = ae + b$ với $a, b \\in \\mathbb{Z}$. Tính giá trị biểu thức $S = a + b$.',
      hint: 'Dùng kỹ thuật `STO A` kết hợp `TABLE` quét $f(x) = A - x \\cdot e$ với $x \\in [-5; 5]$, cặp $(x; f(x))$ nguyên chính là $(a; b)$!',
      acceptedAnswers: ['3', '3.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số nguyên...',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm tích phân $I = \\int_0^1 (3x + 2)e^x\\,dx$ và lưu vào `A`',
          keys: [
            { label: '∫', variant: 'function' },
            { label: 'STO', variant: 'action' },
            { label: 'A', variant: 'alpha' },
          ],
          screenPreview: 'A ≈ 6.436563657',
          note: 'Vì $A = ae + b$ nên $b = A - ae$.',
        },
        {
          stepNumber: 2,
          title: 'Vào `MENU 8` (TABLE), nhập $f(x) = A - x \\cdot e$, quét từ $-5$ đến $5$ (Step = 1)',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: 'A', variant: 'alpha' },
            { label: '-', variant: 'operator' },
            { label: 'x', variant: 'alpha' },
            { label: 'ALPHA', variant: 'alpha' },
            { label: '×10^x', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'x = 2 → f(2) = 1.000000',
          note: 'Đọc ngay cặp số nguyên duy nhất $a = 2, b = 1 \\Rightarrow S = a + b = 3$.',
        },
      ],
      manualSolution:
        'Áp dụng phương pháp tích phân từng phần:\n' +
        'Đặt $\\begin{cases} u = 3x + 2 \\\\ dv = e^x\\,dx \\end{cases} \\Rightarrow \\begin{cases} du = 3\\,dx \\\\ v = e^x \\end{cases}$.\n' +
        'Khi đó:\n' +
        '$$I = (3x + 2)e^x\\Big|_0^1 - \\int_0^1 3e^x\\,dx = (5e - 2) - 3e^x\\Big|_0^1 = (5e - 2) - 3(e - 1) = 2e + 1.$$\n' +
        'Đối chiếu với $ae + b$ ta được $a = 2, b = 1 \\Rightarrow S = a + b = 3$.',
      mathExplanation:
        'Tích phân từng phần cho $I = 2e + 1$, suy ra $a = 2, b = 1$ và $S = 3$.',
      commonMistake:
        'Quên trừ giá trị cận dưới $e^0 = 1$ khi thế cận vào $(3x + 2)e^x$ và $3e^x$, dẫn đến tính sai hệ số tự do $b$.',
    },
  ],

  // ===========================================================================
  // BÀI 4.8: TƯƠNG GIAO HÀM HỢP & GHÉP TRỤC (Anti-Casio) — 5 câu (q-4-8-11..15)
  // ===========================================================================
  'lesson-4-8': [
    {
      id: 'q-4-8-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đạo hàm $f\'(x) = (x - 1)(x - 3)$. Hỏi hàm số $g(x) = f(x^2 - 2x)$ có bao nhiêu điểm cực trị?',
      hint: 'Tính $g\'(x) = (2x - 2)f\'(x^2 - 2x)$ và đếm số nghiệm bội lẻ của $g\'(x) = 0$ (hoặc ghép trục $u = x^2 - 2x$).',
      options: [
        { id: 'opt-a', label: 'A', content: '$3$' },
        { id: 'opt-b', label: 'B', content: '$4$' },
        { id: 'opt-c', label: 'C', content: '$5$' },
        { id: 'opt-d', label: 'D', content: '$6$' },
      ],
      correctOptionId: 'opt-c',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Tư duy đạo hàm hàm hợp (Casio chỉ hỗ trợ giải phương trình bậc 2)',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: 'x-1=0 ; x²-2x-1=0 ; x²-2x-3=0 → 5 nghiệm đơn',
          note: 'Không có công thức $f(x)$ nên không thể dùng TABLE trực tiếp. Ta viết $g\'(x) = 0$ thành 3 phương trình nhỏ và đếm tổng số nghiệm đơn phân biệt là $5$.',
        },
      ],
      manualSolution:
        'Tính đạo hàm hàm hợp $g(x) = f(x^2 - 2x)$:\n' +
        '$$g\'(x) = (2x - 2) \\cdot f\'(x^2 - 2x) = 2(x - 1)(x^2 - 2x - 1)(x^2 - 2x - 3).$$\n' +
        'Giải phương trình $g\'(x) = 0$:\n' +
        '• $x - 1 = 0 \\iff x = 1$.\n' +
        '• $x^2 - 2x - 1 = 0 \\iff x = 1 \\pm \\sqrt{2}$.\n' +
        '• $x^2 - 2x - 3 = 0 \\iff x = -1$ hoặc $x = 3$.\n' +
        'Cả 5 nghiệm này đều đôi một phân biệt và là nghiệm đơn (bội lẻ) nên $g\'(x)$ đổi dấu qua cả 5 điểm.\n' +
        'Vậy hàm số $g(x)$ có đúng **5** điểm cực trị.',
      mathExplanation:
        '$g\'(x) = 2(x - 1)(x^2 - 2x - 1)(x^2 - 2x - 3) = 0$ có 5 nghiệm đơn phân biệt nên $g(x)$ có 5 điểm cực trị.',
      commonMistake:
        'Quên nhân thêm thừa số $u\'(x) = 2x - 2$ khi đạo hàm hàm hợp, dẫn đến thiếu nghiệm $x = 1$ và chọn nhầm đáp án B ($4$).',
    },
    {
      id: 'q-4-8-12',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số bậc ba $y = f(x)$ đạt cực đại tại $x = -1$ với $f(-1) = 4$ và đạt cực tiểu tại $x = 1$ với $f(1) = 0$. Hỏi phương trình $f\\big(f(x)\\big) = 0$ có bao nhiêu nghiệm thực phân biệt?',
      hint: 'Đặt $t = f(x)$, trước hết tìm các nghiệm của $f(t) = 0$ dựa vào dáng điệu đồ thị bậc ba, rồi đếm số giao điểm của $y = f(x)$ với từng đường ngang $y = t$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$2$' },
        { id: 'opt-b', label: 'B', content: '$3$' },
        { id: 'opt-c', label: 'C', content: '$4$' },
        { id: 'opt-d', label: 'D', content: '$5$' },
      ],
      correctOptionId: 'opt-c',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Phác họa đồ thị bậc ba và giải theo 2 tầng $t = f(x)$',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'f(t)=0 ↔ t=1 (3 nghiệm x) ∨ t=-2 (1 nghiệm x)',
          note: 'Đây là dạng tương giao hàm hợp 2 tầng. Bạn có thể suy trực tiếp từ dáng điệu BBT (hoặc khôi phục nhanh $f(x) = x^3 - 3x + 2$ để kiểm chứng).',
        },
      ],
      manualSolution:
        '• **Bước 1 (Dáng điệu đồ thị $y = f(x)$):** Vì $f(x)$ là hàm bậc ba đạt cực đại $(-1; 4)$ và cực tiểu $(1; 0)$, đồ thị đi từ $-\\infty \\nearrow 4 \\searrow 0 \\nearrow +\\infty$.\n' +
        '• **Bước 2 (Giải $f(t) = 0$ với $t = f(x)$):** Đường thẳng $y = 0$ tiếp xúc với đồ thị tại điểm cực tiểu $(1; 0)$ và cắt nhánh trái tại đúng 1 điểm có hoành độ $t_0 < -1$ (cụ thể $t_0 = -2$).\n' +
        '  Vậy $f(t) = 0 \\iff t = 1$ hoặc $t = t_0$ (với $t_0 < -1 < 0$).\n' +
        '• **Bước 3 (Đếm nghiệm $x$ của từng phương trình):**\n' +
        '  - Với $f(x) = 1$: Vì $0 < 1 < 4$ (nằm giữa cực tiểu và cực đại), đường thẳng $y = 1$ cắt đồ thị tại **3** điểm phân biệt.\n' +
        '  - Với $f(x) = t_0 < 0$: Đường thẳng $y = t_0$ nằm dưới cực tiểu $0$ nên cắt đồ thị tại **1** điểm duy nhất.\n' +
        'Vì $1 \\ne t_0$ nên hai tập nghiệm rời nhau. Tổng cộng có $3 + 1 = 4$ nghiệm thực phân biệt.',
      mathExplanation:
        '$f(t) = 0$ cho $t = 1$ (sinh 3 nghiệm $x$) và $t_0 < -1$ (sinh 1 nghiệm $x$). Tổng cộng phương trình có 4 nghiệm thực phân biệt.',
      commonMistake:
        'Thấy cực tiểu nằm trên trục hoành nên nhầm $f(t) = 0$ chỉ có 1 nghiệm $t = 1$ (quên mất nhánh trái đi xuống $-\\infty$ còn cắt trục hoành thêm 1 điểm $t_0 < -1$).',
    },
    {
      id: 'q-4-8-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số $y = f(x)$ có đạo hàm $f\'(x) = x(x - 2)$ với mọi $x \\in \\mathbb{R}$. Xét hàm số hợp $g(x) = f(x^2 - 2)$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Viết tường minh $g\'(x) = 2x(x^2 - 2)(x^2 - 4)$ rồi lập bảng xét dấu $g\'(x)$ trên $\\mathbb{R}$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: '$g\'(x) = 2x \\cdot f\'(x^2 - 2)$.',
          isTrue: true,
          explanation: 'Đúng. Áp dụng công thức đạo hàm hàm hợp $(f(u(x)))\' = u\'(x) \\cdot f\'(u(x))$ với $u(x) = x^2 - 2$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Hàm số $g(x)$ có đúng 5 điểm cực trị.',
          isTrue: true,
          explanation:
            'Đúng. $g\'(x) = 2x(x^2 - 2)(x^2 - 4) = 0$ có 5 nghiệm đơn phân biệt là $\\{-2; -\\sqrt{2}; 0; \\sqrt{2}; 2\\}$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Hàm số $g(x)$ đồng biến trên khoảng $(0; 1)$.',
          isTrue: true,
          explanation:
            'Đúng. Trên $(0; \\sqrt{2})$, ta có $2x > 0$, $x^2 - 2 < 0$, $x^2 - 4 < 0 \\Rightarrow g\'(x) > 0$. Vì $(0; 1) \\subset (0; \\sqrt{2})$ nên $g(x)$ đồng biến trên $(0; 1)$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Hàm số $g(x)$ đạt cực đại tại $x = 0$.',
          isTrue: false,
          explanation:
            'Sai. Trên $(-\\sqrt{2}; 0)$ ta có $g\'(x) < 0$ và trên $(0; \\sqrt{2})$ ta có $g\'(x) > 0$, nên $g(x)$ đạt **cực tiểu** tại $x = 0$.',
        },
      ],
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Sau khi khai triển $g\'(x) = 2x(x^2-2)(x^2-4)$, dùng CALC kiểm dấu',
          keys: [{ label: 'CALC', variant: 'action' }],
          screenPreview: 'x=-0.5 → g\'<0 ; x=0.5 → g\'>0 (Cực tiểu tại 0)',
          note: 'Chỉ cần thử nhanh $x = -0.5$ và $x = 0.5$ là thấy ngay $g\'$ đổi dấu từ âm sang dương qua $0$ (ý c Đúng, ý d Sai).',
        },
      ],
      manualSolution:
        '• **Ý (a):** $g\'(x) = (x^2 - 2)\' \\cdot f\'(x^2 - 2) = 2x \\cdot f\'(x^2 - 2)$ (**Đúng**).\n' +
        '• **Ý (b):** Thay $f\'(u) = u(u - 2)$ với $u = x^2 - 2$:\n' +
        '  $$g\'(x) = 2x(x^2 - 2)(x^2 - 4) = 0 \\iff x \\in \\{-2; -\\sqrt{2}; 0; \\sqrt{2}; 2\\}.$$\n' +
        '  Cả 5 nghiệm đều là nghiệm đơn nên $g(x)$ có 5 điểm cực trị (**Đúng**).\n' +
        '• **Ý (c) & (d):** Vì hệ số bậc cao nhất của $g\'(x)$ là $+2 > 0$, dấu của $g\'(x)$ đan xen từ phải sang trái bắt đầu bằng dấu $+$ trên $(2; +\\infty)$:\n' +
        '  - $(2; +\\infty): +$; $(\\sqrt{2}; 2): -$; $(0; \\sqrt{2}): +$; $(-\\sqrt{2}; 0): -$; $(-2; -\\sqrt{2}): +$; $(-\\infty; -2): -$.\n' +
        '  Do $(0; 1) \\subset (0; \\sqrt{2})$ nên $g\'(x) > 0$ trên $(0; 1)$ $\\Rightarrow$ **(c) Đúng**.\n' +
        '  Qua $x = 0$, $g\'(x)$ đổi dấu từ $-$ sang $+$ nên $x = 0$ là điểm **cực tiểu** $\\Rightarrow$ **(d) Sai**.',
      mathExplanation:
        '$g\'(x) = 2x(x^2 - 2)(x^2 - 4)$ có 5 nghiệm đơn, dương trên $(0; \\sqrt{2})$ và âm trên $(-\\sqrt{2}; 0)$ nên đạt cực tiểu tại $x = 0$. Đáp án: Đ - Đ - Đ - S.',
      commonMistake:
        'Thấy $u = x^2 - 2$ đạt cực tiểu tại $x = 0$ nhưng quên xét chiều biến thiên của $f(u)$ quanh $u = -2$ (nơi $f\'(-2) > 0$) nên dễ phán đoán nhầm cực đại/cực tiểu ở ý (d).',
    },
    {
      id: 'q-4-8-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$, đồng biến trên $(-\\infty; -1)$ và $(3; +\\infty)$, nghịch biến trên $(-1; 3)$, có $f(-1) = 5$, $f(3) = -2$ và $\\lim_{x \\to \\pm\\infty} f(x) = \\pm\\infty$. Hỏi hàm số $h(x) = |f(x)|$ có bao nhiêu điểm cực trị?',
      hint: 'Áp dụng công thức nhanh: Số cực trị của $|f(x)|$ = (Số cực trị của $f(x)$) + (Số nghiệm đơn/bội lẻ của $f(x) = 0$).',
      acceptedAnswers: ['5', '5.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số điểm cực trị...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Áp dụng quy tắc lật đối xứng đồ thị qua trục $Ox$',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'Số cực trị |f(x)| = a + b = 2 + 3 = 5',
          note: 'Đồ thị $|f(x)|$ giữ nguyên phần trên $Ox$ và lật ngược phần dưới $Ox$ lên trên. Mỗi lần cắt ngang $Ox$ tạo thêm 1 góc nhọn (điểm cực tiểu mới).',
        },
      ],
      manualSolution:
        'Ta áp dụng công thức đếm số điểm cực trị của hàm giá trị tuyệt đối $h(x) = |f(x)|$:\n' +
        '$$\\text{Số cực trị của } |f(x)| = a + b$$\n' +
        'trong đó:\n' +
        '• $a$ là số điểm cực trị của hàm số $y = f(x)$. Theo đề bài, $f(x)$ có $2$ điểm cực trị là $x = -1$ và $x = 3$, nên $a = 2$.\n' +
        '• $b$ là số giao điểm cắt ngang (nghiệm bội lẻ) của đồ thị $y = f(x)$ với trục hoành $y = 0$.\n' +
        '  Từ BBT: $f(x)$ tăng từ $-\\infty$ lên $5$ (cắt $Ox$ 1 lần), giảm từ $5$ xuống $-2$ (cắt $Ox$ 1 lần), rồi tăng từ $-2$ lên $+\\infty$ (cắt $Ox$ 1 lần). Suy ra $b = 3$.\n' +
        'Vậy số điểm cực trị của $h(x) = |f(x)|$ là $a + b = 2 + 3 = 5$.',
      mathExplanation:
        'Hàm $f(x)$ có $2$ cực trị và cắt trục hoành tại $3$ điểm phân biệt nên $|f(x)|$ có $2 + 3 = 5$ điểm cực trị.',
      commonMistake:
        'Nhầm sang công thức hàm chẵn $f(|x|)$ là $2a_+ + 1$ thay vì công thức hàm trị tuyệt đối ngoài $|f(x)|$ là $a + b$.',
    },
    {
      id: 'q-4-8-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'calculus',
      isAntiCasio: true,
      prompt:
        'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đạo hàm $f\'(x) = (x + 1)(x - 2)$. Có bao nhiêu giá trị nguyên của tham số $m \\in [-10; 10]$ để hàm số $g(x) = f(x^2 + 2x + m)$ có đúng 3 điểm cực trị?',
      hint: 'Dùng phương pháp ghép trục với $u = x^2 + 2x + m = (x + 1)^2 + m - 1 \\ge m - 1$. Để $g(x)$ có đúng 3 cực trị thì $u_{\\min} = m - 1$ phải nằm giữa $-1$ và $2$ (cẩn thận dấu bằng!).',
      acceptedAnswers: ['3', '3.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số giá trị nguyên của m...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Ghép trục $u = (x + 1)^2 + m - 1$ và xét vị trí $m - 1$',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: '-1 ≤ m - 1 < 2 ↔ 0 ≤ m < 3 → m ∈ {0; 1; 2}',
          note: 'Phương pháp ghép trục giải quyết gọn bài toán tham số hàm hợp chỉ trong 2 dòng bất đẳng thức.',
        },
      ],
      manualSolution:
        'Đặt $u(x) = x^2 + 2x + m = (x + 1)^2 + (m - 1)$. Ta có $u\'(x) = 2x + 2 = 0 \\iff x = -1$, tại đó $u_{\\min} = m - 1$.\n' +
        'Đạo hàm của $g(x)$:\n' +
        '$$g\'(x) = 2(x + 1) \\cdot f\'(u) = 2(x + 1)(x^2 + 2x + m + 1)(x^2 + 2x + m - 2).$$\n' +
        'Xét hai phương trình bậc hai:\n' +
        '• $(1): x^2 + 2x + m + 1 = 0 \\iff (x + 1)^2 = -m$.\n' +
        '• $(2): x^2 + 2x + m - 2 = 0 \\iff (x + 1)^2 = 3 - m$.\n' +
        'Do $g\'(x)$ luôn có nhân tử $(x + 1)$ (bội lẻ khi không bị cộng thêm 1 nghiệm đơn), để $g(x)$ có đúng **3** điểm cực trị thì:\n' +
        '  - Phương trình $(2)$ phải có 2 nghiệm phân biệt khác $-1$: $3 - m > 0 \\iff m < 3$.\n' +
        '  - Phương trình $(1)$ phải vô nghiệm hoặc có nghiệm kép $x = -1$ (khi $m = 0$, $x = -1$ trở thành nghiệm bội $1 + 2 = 3$ — vẫn là bội lẻ!): $-m \\le 0 \\iff m \\ge 0$.\n' +
        'Kết hợp lại: $0 \\le m < 3$. Vì $m \\in \\mathbb{Z}$ nên $m \\in \\{0; 1; 2\\}$.\n' +
        'Vậy có **3** giá trị nguyên của $m$.',
      mathExplanation:
        'Điều kiện để $g(x)$ có đúng 3 điểm cực trị là $-1 \\le m - 1 < 2 \\iff 0 \\le m < 3$, cho 3 giá trị nguyên $m \\in \\{0; 1; 2\\}$.',
      commonMistake:
        'Quên kiểm tra dấu bằng tại $m = 0$ (khi $m = 0$, nghiệm kép $x = -1$ ghép với nghiệm đơn $x = -1$ của $u\'(x)$ thành nghiệm bội 3 vẫn đổi dấu!), dẫn đến thiếu 1 giá trị và trả lời sai là `2`.',
    },
  ],

  // ===========================================================================
  // BÀI 5.1: HÌNH HỌC PHẲNG Oxy & HỆ THỨC LƯỢNG — 5 câu (q-5-1-11..15)
  // ===========================================================================
  'lesson-5-1': [
    {
      id: 'q-5-1-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'geometry',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, khoảng cách từ điểm $M(2; -1)$ đến đường thẳng $\\Delta: 3x - 4y + 5 = 0$ bằng:',
      hint: 'Áp dụng công thức $d(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$3$' },
        { id: 'opt-b', label: 'B', content: '$\\frac{7}{5}$' },
        { id: 'opt-c', label: 'C', content: '$\\frac{11}{5}$' },
        { id: 'opt-d', label: 'D', content: '$5$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm trực tiếp công thức khoảng cách $\\frac{|3(2) - 4(-1) + 5|}{\\sqrt{3^2 + (-4)^2}}$',
          keys: [
            { label: 'a/b', variant: 'function' },
            { label: 'SHIFT', variant: 'shift' },
            { label: '(', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: '4', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '(-)', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '5', variant: 'number' },
            { label: '▼', variant: 'nav' },
            { label: '√', variant: 'function' },
            { label: '3', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '+', variant: 'operator' },
            { label: '4', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '3',
          note: 'Kết quả ra đúng $3$.',
        },
      ],
      manualSolution:
        'Áp dụng công thức khoảng cách từ điểm $M(x_0; y_0)$ đến đường thẳng $\\Delta: ax + by + c = 0$:\n' +
        '$$d(M, \\Delta) = \\frac{|3 \\cdot 2 - 4 \\cdot (-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 4 + 5|}{\\sqrt{9 + 16}} = \\frac{15}{5} = 3.$$',
      mathExplanation:
        'Thay tọa độ $M(2; -1)$ vào công thức khoảng cách được $\\frac{|6 + 4 + 5|}{5} = 3$.',
      commonMistake:
        'Nhầm dấu khi thay $y_0 = -1$ thành $-4 \\cdot 1 = -4$ nên ra tử số $|6 - 4 + 5| = 7$ và chọn nhầm đáp án B ($\\frac{7}{5}$).',
    },
    {
      id: 'q-5-1-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'geometry',
      prompt:
        'Cho tam giác $ABC$ có $AB = 5$, $AC = 8$ và $\\widehat{BAC} = 60^\\circ$. Độ dài cạnh $BC$ bằng:',
      hint: 'Áp dụng định lí Cô-sin: $BC = \\sqrt{AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos 60^\\circ}$ (nhớ để máy ở chế độ **DEG**).',
      options: [
        { id: 'opt-a', label: 'A', content: '$6$' },
        { id: 'opt-b', label: 'B', content: '$7$' },
        { id: 'opt-c', label: 'C', content: '$\\sqrt{129}$' },
        { id: 'opt-d', label: 'D', content: '$8$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Đảm bảo máy ở chế độ Độ (`D`) rồi bấm $\\sqrt{5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos(60)}$',
          keys: [
            { label: '√', variant: 'function' },
            { label: '5', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '+', variant: 'operator' },
            { label: '8', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '-', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '5', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '8', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: 'cos', variant: 'function' },
            { label: '6', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: ')', variant: 'operator' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '7',
          note: 'Kết quả chính xác là $BC = 7$.',
        },
      ],
      manualSolution:
        'Áp dụng định lí Cô-sin trong tam giác $ABC$:\n' +
        '$$BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos\\widehat{BAC} = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ$$\n' +
        '$$= 25 + 64 - 80 \\cdot \\frac{1}{2} = 89 - 40 = 49 \\Rightarrow BC = 7.$$',
      mathExplanation:
        'Theo định lí Cô-sin: $BC^2 = 25 + 64 - 40 = 49$, suy ra $BC = 7$.',
      commonMistake:
        'Nhầm dấu trừ thành dấu cộng trong định lí Cô-sin ($25 + 64 + 40 = 129$) nên chọn nhầm đáp án C ($\\sqrt{129}$).',
    },
    {
      id: 'q-5-1-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'geometry',
      prompt:
        'Trong mặt phẳng tọa độ $Oxy$, cho đường tròn $(C): x^2 + y^2 - 4x + 6y - 12 = 0$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Từ dạng khai triển $x^2 + y^2 - 2ax - 2by + c = 0$, ta có tâm $I(a; b)$ và bán kính $R = \\sqrt{a^2 + b^2 - c}$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Tâm của đường tròn $(C)$ là điểm $I(2; -3)$.',
          isTrue: true,
          explanation: 'Đúng. Chia hệ số của $x$ và $y$ cho $-2$: $a = \\frac{-4}{-2} = 2$, $b = \\frac{6}{-2} = -3$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Bán kính của đường tròn $(C)$ là $R = 5$.',
          isTrue: true,
          explanation: 'Đúng. $R = \\sqrt{2^2 + (-3)^2 - (-12)} = \\sqrt{4 + 9 + 12} = \\sqrt{25} = 5$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Điểm $A(5; 1)$ nằm trên đường tròn $(C)$.',
          isTrue: true,
          explanation:
            'Đúng. Thay $A(5; 1)$ vào phương trình $(C)$: $5^2 + 1^2 - 4(5) + 6(1) - 12 = 25 + 1 - 20 + 6 - 12 = 0$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Tiếp tuyến của $(C)$ tại điểm $A(5; 1)$ có phương trình là $3x + 4y - 11 = 0$.',
          isTrue: false,
          explanation:
            'Sai. Vectơ pháp tuyến là $\\overrightarrow{IA} = (3; 4)$, tiếp tuyến đi qua $A(5; 1)$ nên có phương trình $3(x - 5) + 4(y - 1) = 0 \\iff 3x + 4y - 19 = 0$.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính nhanh bán kính $R$ và kiểm tra $IA$ trên Casio',
          keys: [
            { label: '√', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '+', variant: 'operator' },
            { label: '3', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '+', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'R = 5 ; 3(5) + 4(1) = 19 ≠ 11',
          note: 'Thay $A(5; 1)$ vào phương trình ở ý (d) được $3(5) + 4(1) - 11 = 8 \\ne 0$, suy ra ngay ý (d) Sai!',
        },
      ],
      manualSolution:
        '• **Ý (a):** So sánh với $x^2 + y^2 - 2ax - 2by + c = 0$ ta có $a = 2, b = -3, c = -12 \\Rightarrow I(2; -3)$ (**Đúng**).\n' +
        '• **Ý (b):** $R = \\sqrt{a^2 + b^2 - c} = \\sqrt{4 + 9 - (-12)} = \\sqrt{25} = 5$ (**Đúng**).\n' +
        '• **Ý (c):** $IA = \\sqrt{(5 - 2)^2 + (1 - (-3))^2} = \\sqrt{3^2 + 4^2} = 5 = R \\Rightarrow A \\in (C)$ (**Đúng**).\n' +
        '• **Ý (d):** Tiếp tuyến tại $A(5; 1)$ nhận $\\overrightarrow{IA} = (3; 4)$ làm vectơ pháp tuyến nên có phương trình:\n' +
        '  $$3(x - 5) + 4(y - 1) = 0 \\iff 3x + 4y - 19 = 0 \\ne 3x + 4y - 11 = 0$$\n' +
        '  Vậy ý (d) **Sai**.',
      mathExplanation:
        'Đường tròn có tâm $I(2; -3)$, $R = 5$, đi qua $A(5; 1)$ và tiếp tuyến tại $A$ là $3x + 4y - 19 = 0$. Đáp án: Đ - Đ - Đ - S.',
      commonMistake:
        'Tính nhầm bán kính $R = \\sqrt{2^2 + (-3)^2 - 12} = 1$ do quên đổi dấu trừ của $c = -12$.',
    },
    {
      id: 'q-5-1-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'geometry',
      prompt:
        'Cho tam giác $ABC$ có độ dài ba cạnh lần lượt là $a = 13$, $b = 14$, $c = 15$. Tính bán kính đường tròn nội tiếp $r$ của tam giác $ABC$.',
      hint: 'Tính nửa chu vi $p = \\frac{a + b + c}{2} = 21$, diện tích theo công thức Hê-rông $S = \\sqrt{p(p-a)(p-b)(p-c)}$, rồi suy ra $r = \\frac{S}{p}$.',
      acceptedAnswers: ['4', '4.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập bán kính r...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính nửa chu vi $p = 21$ rồi bấm thẳng công thức $r = \\frac{\\sqrt{p(p-a)(p-b)(p-c)}}{p}$',
          keys: [
            { label: 'a/b', variant: 'function' },
            { label: '√', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: '1', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '8', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '7', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '▼', variant: 'nav' },
            { label: '2', variant: 'number' },
            { label: '1', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '84 / 21 = 4',
          note: 'Bán kính đường tròn nội tiếp bằng đúng $4$.',
        },
      ],
      manualSolution:
        '• Nửa chu vi tam giác $ABC$:\n' +
        '$$p = \\frac{a + b + c}{2} = \\frac{13 + 14 + 15}{2} = 21.$$\n' +
        '• Diện tích tam giác $ABC$ theo công thức Hê-rông:\n' +
        '$$S = \\sqrt{p(p - a)(p - b)(p - c)} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84.$$\n' +
        '• Từ công thức $S = p \\cdot r$, suy ra bán kính đường tròn nội tiếp:\n' +
        '$$r = \\frac{S}{p} = \\frac{84}{21} = 4.$$',
      mathExplanation:
        'Có $p = 21$ và $S = 84$, suy ra $r = \\frac{S}{p} = 4$.',
      commonMistake:
        'Dùng nhầm chu vi $2p = 42$ thay vì nửa chu vi $p = 21$ khi chia $S$, dẫn đến đáp án sai là `2`.',
    },
    {
      id: 'q-5-1-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'geometry',
      prompt:
        'Trong mặt phẳng $Oxy$, cho đường thẳng $d: x + y - 4 = 0$ và hai điểm $A(1; 1)$, $B(2; 0)$. Tìm hoành độ điểm $M \\in d$ sao cho tổng độ dài $MA + MB$ đạt giá trị nhỏ nhất (nhập số thập phân hoặc phân số).',
      hint: 'Kiểm tra thấy $A, B$ nằm cùng phía so với $d$. Lấy đối xứng $A\'(3; 3)$ của $A$ qua $d$, khi đó $M = A\'B \\cap d$.',
      acceptedAnswers: ['2.5', '5/2'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập hoành độ x_M (VD: 2.5)...',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tham số hóa $M(x; 4 - x) \\in d$ và nhập hàm $f(x) = MA + MB$ vào `MENU 8` (TABLE)',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: '√', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'f(x)=√((x-1)²+(3-x)²)+√((x-2)²+(4-x)²)',
          note: 'Mẹo Casio cực mạnh: quét `Start = 1, End = 4, Step = 0.25` sẽ thấy ngay đáy Min của $MA + MB$!',
        },
        {
          stepNumber: 2,
          title: 'Đọc hoành độ $x$ tại điểm đạt giá trị nhỏ nhất',
          keys: [{ label: '=', variant: 'equals' }],
          screenPreview: 'x=2.25→3.19 ; x=2.5→3.162 (Min) ; x=2.75→3.19',
          note: 'Giá trị nhỏ nhất đạt tại đúng $x = 2.5 = \\frac{5}{2}$ (ứng với $MA + MB = \\sqrt{10} \\approx 3.162$).',
        },
      ],
      manualSolution:
        '• **Kiểm tra vị trí tương đối:** Đặt $P(x; y) = x + y - 4$. Ta có $P(A) = 1 + 1 - 4 = -2 < 0$ và $P(B) = 2 + 0 - 4 = -2 < 0$, nên $A$ và $B$ nằm **cùng phía** đối với đường thẳng $d$.\n' +
        '• **Lấy điểm $A\'$ đối xứng với $A(1; 1)$ qua $d: x + y - 4 = 0$:**\n' +
        '  Đường thẳng qua $A$ vuông góc với $d$ là $x - y = 0$, cắt $d$ tại $H(2; 2)$. Vì $H$ là trung điểm $AA\'$ nên $A\'(3; 3)$.\n' +
        '• **Tìm $M$:** Với mọi $M \\in d$, ta có $MA + MB = MA\' + MB \\ge A\'B$. Dấu bằng xảy ra khi $M = A\'B \\cap d$.\n' +
        '  - Phương trình đường thẳng $A\'B$ đi qua $B(2; 0)$ và $A\'(3; 3)$ có hệ số góc $k = \\frac{3 - 0}{3 - 2} = 3$, suy ra $y = 3(x - 2) = 3x - 6$.\n' +
        '  - Giao điểm $M$ với $d: x + y - 4 = 0$ thỏa mãn:\n' +
        '    $$x + (3x - 6) - 4 = 0 \\iff 4x = 10 \\iff x = \\frac{5}{2} = 2{,}5.$$',
      mathExplanation:
        'Đối xứng của $A(1; 1)$ qua $d$ là $A\'(3; 3)$. Giao điểm của $A\'B: y = 3x - 6$ và $d: x + y = 4$ có hoành độ $x_M = 2{,}5$.',
      commonMistake:
        'Không kiểm tra $A, B$ cùng phía hay khác phía mà lấy ngay giao điểm $AB \\cap d$, dẫn đến kết quả sai (điểm cực đại thay vì cực tiểu).',
    },
  ],

  // ===========================================================================
  // BÀI 5.2: TỌA ĐỘ KHÔNG GIAN Oxyz (MENU 5 - VECTOR) — 5 câu (q-5-2-11..15)
  // ===========================================================================
  'lesson-5-2': [
    {
      id: 'q-5-2-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'geometry',
      prompt:
        'Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; -2; 3)$ và $\\vec{v} = (2; 1; -1)$. Tọa độ của tích có hướng $[\\vec{u}, \\vec{v}]$ là:',
      hint: 'Dùng `MENU 5` (VECTOR) nhập `VctA = (1, -2, 3)`, `VctB = (2, 1, -1)` rồi bấm `VctA × VctB`.',
      options: [
        { id: 'opt-a', label: 'A', content: '$(-1; 7; 5)$' },
        { id: 'opt-b', label: 'B', content: '$(-1; -7; 5)$' },
        { id: 'opt-c', label: 'C', content: '$(1; 7; -5)$' },
        { id: 'opt-d', label: 'D', content: '$(-1; 7; -5)$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'VECTOR',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào chế độ VECTOR (`MENU 5`), nhập `VctA` và `VctB` (kích thước 3)',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '5', variant: 'number' },
            { label: '1', variant: 'number' },
            { label: '3', variant: 'number' },
          ],
          screenPreview: 'VctA = [1, -2, 3] ; VctB = [2, 1, -1]',
          note: 'Sau khi nhập xong `VctA`, bấm `OPTN 1 2 3` để nhập `VctB`.',
        },
        {
          stepNumber: 2,
          title: 'Bấm `AC` rồi tính tích có hướng `VctA × VctB`',
          keys: [
            { label: 'AC', variant: 'action' },
            { label: 'OPTN', variant: 'action' },
            { label: '3', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: 'OPTN', variant: 'action' },
            { label: '4', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '[-1, 7, 5]',
          note: 'Casio hiển thị trực tiếp kết quả $(-1; 7; 5)$, không bao giờ nhầm dấu tọa độ giữa!',
        },
      ],
      manualSolution:
        'Áp dụng công thức tích có hướng của $\\vec{u} = (1; -2; 3)$ và $\\vec{v} = (2; 1; -1)$:\n' +
        '• Hoành độ: $(-2)(-1) - 3 \\cdot 1 = 2 - 3 = -1$.\n' +
        '• Tung độ: $3 \\cdot 2 - 1 \\cdot (-1) = 6 + 1 = 7$.\n' +
        '• Cao độ: $1 \\cdot 1 - (-2) \\cdot 2 = 1 + 4 = 5$.\n' +
        'Vậy $[\\vec{u}, \\vec{v}] = (-1; 7; 5)$.',
      mathExplanation:
        'Tính từng định thức cấp 2 theo quy tắc vòng tròn thu được $[\\vec{u}, \\vec{v}] = (-1; 7; 5)$.',
      commonMistake:
        'Tính ngược chiều định thức ở tọa độ tung độ $y$ ($1(-1) - 3(2) = -7$ thay vì $3(2) - 1(-1) = 7$), dẫn đến chọn nhầm đáp án B.',
    },
    {
      id: 'q-5-2-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'geometry',
      prompt:
        'Trong không gian $Oxyz$, khoảng cách từ điểm $A(1; -2; 3)$ đến mặt phẳng $(P): 2x - y + 2z - 1 = 0$ bằng:',
      hint: 'Áp dụng công thức $d(A, (P)) = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$2$' },
        { id: 'opt-b', label: 'B', content: '$3$' },
        { id: 'opt-c', label: 'C', content: '$\\frac{5}{3}$' },
        { id: 'opt-d', label: 'D', content: '$9$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bấm trực tiếp $\\frac{|2(1) - (-2) + 2(3) - 1|}{\\sqrt{2^2 + (-1)^2 + 2^2}}$ ở chế độ COMP',
          keys: [
            { label: 'a/b', variant: 'function' },
            { label: 'SHIFT', variant: 'shift' },
            { label: '(', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '▼', variant: 'nav' },
            { label: '√', variant: 'function' },
            { label: '9', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '9 / 3 = 3',
          note: 'Khoảng cách bằng đúng $3$.',
        },
      ],
      manualSolution:
        'Áp dụng công thức khoảng cách từ điểm $A(1; -2; 3)$ đến mặt phẳng $(P): 2x - y + 2z - 1 = 0$:\n' +
        '$$d\\big(A, (P)\\big) = \\frac{|2 \\cdot 1 - (-2) + 2 \\cdot 3 - 1|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|2 + 2 + 6 - 1|}{\\sqrt{4 + 1 + 4}} = \\frac{9}{3} = 3.$$',
      mathExplanation:
        'Tử số bằng $|2 + 2 + 6 - 1| = 9$, mẫu số bằng $\\sqrt{9} = 3$, nên khoảng cách bằng $3$.',
      commonMistake:
        'Quên chia cho độ dài vectơ pháp tuyến $\\sqrt{a^2 + b^2 + c^2} = 3$ (chọn nhầm D) hoặc thay nhầm $-(-2) = -2$ (chọn nhầm C).',
    },
    {
      id: 'q-5-2-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'geometry',
      prompt:
        'Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 2)$, $B(3; 2; 0)$, $C(0; 1; 3)$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Dùng `MENU 5` (VECTOR) nhập $\\overrightarrow{AB}, \\overrightarrow{AC}$, tính tích có hướng $[\\overrightarrow{AB}, \\overrightarrow{AC}]$ để suy ra pháp tuyến và diện tích $\\triangle ABC$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: '$\\overrightarrow{AB} = (2; 2; -2)$ và $\\overrightarrow{AC} = (-1; 1; 1)$.',
          isTrue: true,
          explanation:
            'Đúng. Lấy tọa độ điểm sau trừ điểm trước: $\\overrightarrow{AB} = (3-1; 2-0; 0-2) = (2; 2; -2)$ và $\\overrightarrow{AC} = (0-1; 1-0; 3-2) = (-1; 1; 1)$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Mặt phẳng $(ABC)$ có một vectơ pháp tuyến là $\\vec{n} = (1; 0; 1)$.',
          isTrue: true,
          explanation:
            'Đúng. $[\\overrightarrow{AB}, \\overrightarrow{AC}] = (4; 0; 4) = 4(1; 0; 1)$, nên $\\vec{n} = (1; 0; 1)$ là một vectơ pháp tuyến của $(ABC)$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Phương trình mặt phẳng $(ABC)$ là $x + z - 3 = 0$.',
          isTrue: true,
          explanation:
            'Đúng. Mặt phẳng đi qua $A(1; 0; 2)$ với $\\vec{n} = (1; 0; 1)$ có phương trình $1(x - 1) + 0(y - 0) + 1(z - 2) = 0 \\iff x + z - 3 = 0$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Diện tích tam giác $ABC$ bằng $4\\sqrt{2}$.',
          isTrue: false,
          explanation:
            'Sai. Diện tích tam giác là $S_{\\triangle ABC} = \\frac{1}{2}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right| = \\frac{1}{2}\\sqrt{4^2 + 0^2 + 4^2} = 2\\sqrt{2}$ (không phải $4\\sqrt{2}$).',
        },
      ],
      casioModeHint: 'VECTOR',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập `VctA = (2, 2, -2)`, `VctB = (-1, 1, 1)` trong `MENU 5` và tính `VctA × VctB`',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '5', variant: 'number' },
            { label: 'OPTN', variant: 'action' },
            { label: '3', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: 'OPTN', variant: 'action' },
            { label: '4', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'VctAns = [4, 0, 4]',
          note: 'Rút gọn $(4; 0; 4)$ được $\\vec{n} = (1; 0; 1)$ (ý b Đúng).',
        },
        {
          stepNumber: 2,
          title: 'Tính diện tích tam giác bằng `0.5 × Abs(VctAns)`',
          keys: [
            { label: '0', variant: 'number' },
            { label: '.', variant: 'number' },
            { label: '5', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: 'SHIFT', variant: 'shift' },
            { label: '(', variant: 'operator' },
            { label: 'OPTN', variant: 'action' },
            { label: '▼', variant: 'nav' },
            { label: '1', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '2.828427... (= 2√2)',
          note: 'Diện tích là $2\\sqrt{2}$, khẳng định ngay ý (d) Sai.',
        },
      ],
      manualSolution:
        '• **Ý (a):** $\\overrightarrow{AB} = (2; 2; -2)$ và $\\overrightarrow{AC} = (-1; 1; 1)$ (**Đúng**).\n' +
        '• **Ý (b):** Tính tích có hướng:\n' +
        '  $$[\\overrightarrow{AB}, \\overrightarrow{AC}] = \\big(2(1) - (-2)(1);\\; (-2)(-1) - 2(1);\\; 2(1) - 2(-1)\\big) = (4; 0; 4).$$\n' +
        '  Chia cho $4$ được vectơ pháp tuyến $\\vec{n} = (1; 0; 1)$ (**Đúng**).\n' +
        '• **Ý (c):** Phương trình $(ABC)$ đi qua $A(1; 0; 2)$: $1(x - 1) + 0(y - 0) + 1(z - 2) = 0 \\iff x + z - 3 = 0$ (**Đúng**).\n' +
        '• **Ý (d):** $S_{\\triangle ABC} = \\frac{1}{2}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right| = \\frac{1}{2}\\sqrt{4^2 + 0^2 + 4^2} = \\frac{4\\sqrt{2}}{2} = 2\\sqrt{2} \\ne 4\\sqrt{2}$ (**Sai**).',
      mathExplanation:
        'Tích có hướng là $(4; 0; 4)$ cho mặt phẳng $(ABC): x + z - 3 = 0$ và $S_{\\triangle ABC} = 2\\sqrt{2}$. Đáp án: Đ - Đ - Đ - S.',
      commonMistake:
        'Quên nhân hệ số $\\frac{1}{2}$ trong công thức diện tích tam giác $S = \\frac{1}{2}|[\\overrightarrow{AB}, \\overrightarrow{AC}]|$ (nhầm với diện tích hình bình hành $4\\sqrt{2}$).',
    },
    {
      id: 'q-5-2-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'geometry',
      prompt:
        'Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1; 0; 0)$, $B(0; 2; 0)$, $C(0; 0; 3)$ và $D(2; 2; 3)$. Tính thể tích $V$ của khối tứ diện $ABCD$.',
      hint: 'Dùng `MENU 5` nhập 3 vectơ $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ rồi bấm $V = \\frac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD}\\right|$.',
      acceptedAnswers: ['3', '3.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập thể tích V...',
      casioModeHint: 'VECTOR',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập `VctA = (-1, 2, 0)`, `VctB = (-1, 0, 3)`, `VctC = (1, 2, 3)` trong `MENU 5`',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '5', variant: 'number' },
            { label: '1', variant: 'number' },
            { label: '3', variant: 'number' },
          ],
          screenPreview: 'VctA=AB, VctB=AC, VctC=AD',
          note: 'Lần lượt lưu $\\overrightarrow{AB} \\to \\text{VctA}$, $\\overrightarrow{AC} \\to \\text{VctB}$, $\\overrightarrow{AD} \\to \\text{VctC}$.',
        },
        {
          stepNumber: 2,
          title: 'Tính tích hỗn tạp rồi chia cho $6$: `Abs((VctA × VctB) · VctC) ÷ 6`',
          keys: [
            { label: 'OPTN', variant: 'action' },
            { label: '3', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: 'OPTN', variant: 'action' },
            { label: '4', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '[6, 3, 2] · [1, 2, 3] = 18 → V = 18/6 = 3',
          note: 'Dùng `OPTN ▼ 2` (Dot Product) để bấm tích vô hướng với `VctC`, sau đó chia $6$ được $V = 3$.',
        },
      ],
      manualSolution:
        'Tính tọa độ 3 vectơ xuất phát từ đỉnh $A$:\n' +
        '• $\\overrightarrow{AB} = (-1; 2; 0)$.\n' +
        '• $\\overrightarrow{AC} = (-1; 0; 3)$.\n' +
        '• $\\overrightarrow{AD} = (1; 2; 3)$.\n' +
        'Tính tích có hướng:\n' +
        '$$[\\overrightarrow{AB}, \\overrightarrow{AC}] = \\big(2 \\cdot 3 - 0;\\; 0 - (-1) \\cdot 3;\\; (-1) \\cdot 0 - 2(-1)\\big) = (6; 3; 2).$$\n' +
        'Tính tích vô hướng với $\\overrightarrow{AD}$:\n' +
        '$$[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD} = 6 \\cdot 1 + 3 \\cdot 2 + 2 \\cdot 3 = 6 + 6 + 6 = 18.$$\n' +
        'Thể tích khối tứ diện $ABCD$ là:\n' +
        '$$V = \\frac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD}\\right| = \\frac{18}{6} = 3.$$',
      mathExplanation:
        'Tích hỗn tạp $[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD} = 18$, suy ra $V = \\frac{18}{6} = 3$.',
      commonMistake:
        'Chia cho $3$ thay vì chia cho $6$ (nhầm công thức thể tích tứ diện $\\frac{1}{6}$ với công thức $\\frac{1}{3}Sh$ hoặc thể tích lăng trụ).',
    },
    {
      id: 'q-5-2-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'geometry',
      prompt:
        'Trong không gian $Oxyz$, tính góc giữa đường thẳng $d: \\begin{cases} x = 1 + t \\\\ y = 2 \\\\ z = 3 + t \\end{cases}$ và mặt phẳng $(P): x + y - 5 = 0$ (nhập số đo góc theo đơn vị độ).',
      hint: 'Góc $\\varphi$ giữa đường thẳng và mặt phẳng tính theo **sin**: $\\sin\\varphi = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d| \\cdot |\\vec{n}_P|}$ (KHÔNG phải cos!).',
      acceptedAnswers: ['30', '30.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số đo góc (độ)...',
      unit: 'độ',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Xác định $\\vec{u}_d = (1; 0; 1)$ và $\\vec{n}_P = (1; 1; 0)$, bấm `SHIFT sin` (`arcsin`) ở chế độ DEG',
          keys: [
            { label: 'SHIFT', variant: 'shift' },
            { label: 'sin', variant: 'function' },
            { label: 'a/b', variant: 'function' },
            { label: '1', variant: 'number' },
            { label: '▼', variant: 'nav' },
            { label: '√', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '×', variant: 'operator' },
            { label: '√', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'sin⁻¹(1/2) = 30°',
          note: 'Nếu dùng `MENU 5` bấm góc `Angle(VctA, VctB)` máy trả về $60^\\circ$ (góc giữa 2 vectơ), phải lấy $90^\\circ - 60^\\circ = 30^\\circ$!',
        },
      ],
      manualSolution:
        '• Đường thẳng $d$ có vectơ chỉ phương $\\vec{u}_d = (1; 0; 1) \\Rightarrow |\\vec{u}_d| = \\sqrt{1^2 + 0^2 + 1^2} = \\sqrt{2}$.\n' +
        '• Mặt phẳng $(P)$ có vectơ pháp tuyến $\\vec{n}_P = (1; 1; 0) \\Rightarrow |\\vec{n}_P| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$.\n' +
        '• Góc $\\varphi \\in [0^\\circ; 90^\\circ]$ giữa đường thẳng $d$ và mặt phẳng $(P)$ thỏa mãn:\n' +
        '$$\\sin\\varphi = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d| \\cdot |\\vec{n}_P|} = \\frac{|1 \\cdot 1 + 0 \\cdot 1 + 1 \\cdot 0|}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}.$$\n' +
        'Suy ra $\\varphi = 30^\\circ$.',
      mathExplanation:
        'Ta có $\\sin\\varphi = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d||\\vec{n}_P|} = \\frac{1}{2} \\Rightarrow \\varphi = 30^\\circ$.',
      commonMistake:
        'Dùng nhầm công thức $\\cos\\varphi = \\frac{1}{2}$ (công thức góc giữa 2 đường thẳng hoặc 2 mặt phẳng) nên trả lời sai là `60` độ.',
    },
  ],

  // ===========================================================================
  // BÀI 5.3: HÌNH HỌC KHÔNG GIAN CỔ ĐIỂN (Anti-Casio) — 5 câu (q-5-3-11..15)
  // ===========================================================================
  'lesson-5-3': [
    {
      id: 'q-5-3-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'geometry',
      isAntiCasio: true,
      prompt:
        'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA = a\\sqrt{3}$. Thể tích khối chóp $S.ABCD$ bằng:',
      hint: 'Sử dụng công thức $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$ với $h = SA$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$\\frac{a^3\\sqrt{3}}{3}$' },
        { id: 'opt-b', label: 'B', content: '$a^3\\sqrt{3}$' },
        { id: 'opt-c', label: 'C', content: '$\\frac{a^3\\sqrt{3}}{6}$' },
        { id: 'opt-d', label: 'D', content: '$\\frac{a^3}{3}$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Tư duy hình học xác định chiều cao $h = SA$ trước khi tính',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'Anti-Casio: V = (1/3) × a² × a√3 = (a³√3)/3',
          note: 'Với bài toán hình học chứa tham số $a$, ta xác định đường cao $SA \\perp (ABCD)$ rồi ráp công thức thể tích khối chóp (có thể cho $a = 1$ để bấm kiểm tra hệ số).',
        },
      ],
      manualSolution:
        '• Diện tích đáy hình vuông cạnh $a$: $S_{ABCD} = a^2$.\n' +
        '• Vì $SA \\perp (ABCD)$ nên chiều cao của khối chóp là $h = SA = a\\sqrt{3}$.\n' +
        '• Thể tích khối chóp $S.ABCD$:\n' +
        '$$V = \\frac{1}{3} S_{ABCD} \\cdot SA = \\frac{1}{3} \\cdot a^2 \\cdot a\\sqrt{3} = \\frac{a^3\\sqrt{3}}{3}.$$',
      mathExplanation:
        '$V = \\frac{1}{3} \\cdot a^2 \\cdot a\\sqrt{3} = \\frac{a^3\\sqrt{3}}{3}$.',
      commonMistake:
        'Quên nhân hệ số $\\frac{1}{3}$ của khối chóp (chọn nhầm B) hoặc nhầm công thức diện tích hình vuông thành tam giác $\\frac{1}{2}a^2$ (chọn nhầm C).',
    },
    {
      id: 'q-5-3-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'geometry',
      isAntiCasio: true,
      prompt:
        'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác vuông cân tại $B$ với $AB = BC = a$, cạnh bên $SA \\perp (ABC)$ và $SA = a\\sqrt{2}$. Góc giữa đường thẳng $SC$ và mặt phẳng $(ABC)$ bằng:',
      hint: 'Hình chiếu vuông góc của $SC$ lên $(ABC)$ là $AC$. Tính cạnh huyền $AC$ của $\\triangle ABC$ rồi xét tam giác vuông $SAC$.',
      options: [
        { id: 'opt-a', label: 'A', content: '$30^\\circ$' },
        { id: 'opt-b', label: 'B', content: '$45^\\circ$' },
        { id: 'opt-c', label: 'C', content: '$60^\\circ$' },
        { id: 'opt-d', label: 'D', content: '$90^\\circ$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Dựng hình chiếu $AC$ của $SC$ lên $(ABC)$',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'tan(SCA) = SA / AC = (a√2)/(a√2) = 1 → 45°',
          note: 'Cần xác định đúng góc là $\\widehat{SCA}$ (chứ không phải $\\widehat{SCB}$) bằng hình học không gian trước khi tính tỉ số lượng giác.',
        },
      ],
      manualSolution:
        '• Vì $SA \\perp (ABC)$ nên $A$ là hình chiếu vuông góc của $S$ trên mặt phẳng $(ABC)$.\n' +
        '• Do đó $AC$ là hình chiếu vuông góc của $SC$ trên $(ABC)$, suy ra góc giữa $SC$ và $(ABC)$ chính là $\\widehat{SCA}$.\n' +
        '• Trong tam giác $ABC$ vuông cân tại $B$: $AC = \\sqrt{AB^2 + BC^2} = \\sqrt{a^2 + a^2} = a\\sqrt{2}$.\n' +
        '• Xét tam giác $SAC$ vuông tại $A$:\n' +
        '$$\\tan\\widehat{SCA} = \\frac{SA}{AC} = \\frac{a\\sqrt{2}}{a\\sqrt{2}} = 1 \\Rightarrow \\widehat{SCA} = 45^\\circ.$$',
      mathExplanation:
        'Hình chiếu của $SC$ lên $(ABC)$ là $AC = a\\sqrt{2} = SA$, nên $\\triangle SAC$ vuông cân tại $A$ và góc cần tìm bằng $45^\\circ$.',
      commonMistake:
        'Nhầm đáy vuông tại $A$ thay vì vuông tại $B$ nên lấy nhầm $AC = a$, tính $\\tan\\widehat{SCA} = \\sqrt{2}$ hoặc nhầm sang $\\widehat{SCB}$.',
    },
    {
      id: 'q-5-3-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'geometry',
      isAntiCasio: true,
      prompt:
        'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $a$. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Nhớ hệ thức đường cao tứ diện vuông $\\frac{1}{d^2} = \\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2}$ và dời song song $B\'C \\parallel A\'D$ để tính góc.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Đường chéo $AC\'$ có độ dài bằng $a\\sqrt{3}$.',
          isTrue: true,
          explanation: 'Đúng. Đường chéo hình lập phương cạnh $a$ là $AC\' = \\sqrt{a^2 + a^2 + a^2} = a\\sqrt{3}$.',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Thể tích khối tứ diện $A\'ABD$ bằng $\\frac{a^3}{6}$.',
          isTrue: true,
          explanation:
            'Đúng. $V_{A\'ABD} = \\frac{1}{3} \\cdot AA\' \\cdot S_{\\triangle ABD} = \\frac{1}{3} \\cdot a \\cdot \\frac{1}{2}a^2 = \\frac{a^3}{6}$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Khoảng cách từ điểm $A$ đến mặt phẳng $(A\'BD)$ bằng $\\frac{a\\sqrt{3}}{3}$.',
          isTrue: true,
          explanation:
            'Đúng. Vì $AA\', AB, AD$ đôi một vuông góc và đều bằng $a$ nên $\\frac{1}{d^2} = \\frac{1}{a^2} + \\frac{1}{a^2} + \\frac{1}{a^2} = \\frac{3}{a^2} \\Rightarrow d = \\frac{a\\sqrt{3}}{3}$.',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Góc giữa hai đường thẳng chéo nhau $A\'B$ và $B\'C$ bằng $90^\\circ$.',
          isTrue: false,
          explanation:
            'Sai. Vì $B\'C \\parallel A\'D$ nên góc giữa $A\'B$ và $B\'C$ bằng góc $\\widehat{BA\'D}$. Tam giác $A\'BD$ có 3 cạnh đều là đường chéo mặt vuông ($a\\sqrt{2}$) nên là tam giác đều, suy ra góc bằng $60^\\circ$.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Khai thác tính đối xứng của hình lập phương (hoặc gắn hệ trục Oxyz)',
          keys: [{ label: 'AC', variant: 'action' }],
          screenPreview: 'A\'B = A\'D = BD = a√2 → △A\'BD đều → 60°',
          note: 'Tư duy hình học cổ điển giải quyết cả 4 ý trong chưa đầy 30 giây mà không cần bấm máy phức tạp.',
        },
      ],
      manualSolution:
        '• **Ý (a):** $AC\' = \\sqrt{AB^2 + AD^2 + AA\'^2} = \\sqrt{3a^2} = a\\sqrt{3}$ (**Đúng**).\n' +
        '• **Ý (b):** $AA\' \\perp (ABD)$ nên $V_{A\'ABD} = \\frac{1}{3} \\cdot AA\' \\cdot \\frac{1}{2}AB \\cdot AD = \\frac{a^3}{6}$ (**Đúng**).\n' +
        '• **Ý (c):** Tứ diện $A.A\'BD$ có 3 cạnh $AA\', AB, AD$ đôi một vuông góc tại $A$ nên khoảng cách $d = d(A, (A\'BD))$ thỏa mãn:\n' +
        '  $$\\frac{1}{d^2} = \\frac{1}{AA\'^2} + \\frac{1}{AB^2} + \\frac{1}{AD^2} = \\frac{3}{a^2} \\Rightarrow d = \\frac{a}{\\sqrt{3}} = \\frac{a\\sqrt{3}}{3}$$\n' +
        '  (**Đúng**).\n' +
        '• **Ý (d):** Do $A\'B\'CD$ là hình bình hành nên $B\'C \\parallel A\'D$, suy ra $(A\'B, B\'C) = (A\'B, A\'D)$.\n' +
        '  Ta có $A\'B = A\'D = BD = a\\sqrt{2} \\Rightarrow \\triangle A\'BD$ đều $\\Rightarrow \\widehat{BA\'D} = 60^\\circ \\ne 90^\\circ$ (**Sai**).',
      mathExplanation:
        'Đường chéo $a\\sqrt{3}$, $V = \\frac{a^3}{6}$, $d(A, (A\'BD)) = \\frac{a\\sqrt{3}}{3}$, nhưng góc $(A\'B, B\'C) = 60^\\circ$ (do $\\triangle A\'BD$ đều). Đáp án: Đ - Đ - Đ - S.',
      commonMistake:
        'Nhìn trực giác hai đường chéo của hai mặt kề nhau tưởng vuông góc $90^\\circ$ (chọn sai ý d), quên rằng $\\triangle A\'BD$ là tam giác đều có góc $60^\\circ$.',
    },
    {
      id: 'q-5-3-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'geometry',
      isAntiCasio: true,
      prompt:
        'Cho khối chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6\\sqrt{2}$ và cạnh bên bằng $10$. Tính thể tích $V$ của khối chóp $S.ABCD$.',
      hint: 'Gọi $O$ là tâm hình vuông đáy $ABCD$. Tính $OA = \\frac{AC}{2}$, sau đó tính chiều cao $SO = \\sqrt{SA^2 - OA^2}$ rồi áp dụng $V = \\frac{1}{3} S_{ABCD} \\cdot SO$.',
      acceptedAnswers: ['192', '192.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập thể tích V...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Dựng chiều cao $SO$ rồi dùng Casio tính gọn phép nhân',
          keys: [
            { label: 'a/b', variant: 'function' },
            { label: '1', variant: 'number' },
            { label: '▼', variant: 'nav' },
            { label: '3', variant: 'number' },
            { label: '▶', variant: 'nav' },
            { label: '×', variant: 'operator' },
            { label: '7', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '8', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'OA=6 → SO=√(10²-6²)=8 → V = (1/3)×72×8 = 192',
          note: 'Cốt lõi là xác định hình chiếu $O$ của đỉnh $S$ trùng tâm đáy và tính đúng bán kính ngoại tiếp đáy $OA = 6$.',
        },
      ],
      manualSolution:
        'Gọi $O = AC \\cap BD$ là tâm của hình vuông đáy $ABCD$. Vì $S.ABCD$ là hình chóp tứ giác đều nên $SO \\perp (ABCD)$.\n' +
        '• Diện tích hình vuông đáy: $S_{ABCD} = (6\\sqrt{2})^2 = 72$.\n' +
        '• Đường chéo hình vuông: $AC = AB\\sqrt{2} = (6\\sqrt{2})\\sqrt{2} = 12 \\Rightarrow OA = \\frac{AC}{2} = 6$.\n' +
        '• Trong tam giác $SOA$ vuông tại $O$, chiều cao của khối chóp là:\n' +
        '$$SO = \\sqrt{SA^2 - OA^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8.$$\n' +
        '• Thể tích khối chóp $S.ABCD$:\n' +
        '$$V = \\frac{1}{3} S_{ABCD} \\cdot SO = \\frac{1}{3} \\cdot 72 \\cdot 8 = 192.$$',
      mathExplanation:
        'Ta có $S_{\\text{đáy}} = 72$, $OA = 6 \\Rightarrow SO = 8$, suy ra $V = \\frac{1}{3} \\cdot 72 \\cdot 8 = 192$.',
      commonMistake:
        'Nhầm $OA$ bằng nửa cạnh đáy ($3\\sqrt{2}$) thay vì nửa đường chéo ($6$), dẫn đến tính sai chiều cao $SO$.',
    },
    {
      id: 'q-5-3-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'geometry',
      isAntiCasio: true,
      prompt:
        'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông tại $B$ với $AB = 3$, $BC = 4$ và chiều cao $AA\' = 12$. Tính bán kính $R$ của mặt cầu ngoại tiếp hình lăng trụ (nhập số thập phân hoặc phân số).',
      hint: 'Áp dụng công thức bán kính mặt cầu ngoại tiếp hình lăng trụ đứng: $R = \\sqrt{r_{\\text{đáy}}^2 + \\left(\\frac{h}{2}\\right)^2}$, trong đó $r_{\\text{đáy}} = \\frac{AC}{2}$.',
      acceptedAnswers: ['6.5', '13/2'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập bán kính R (VD: 6.5)...',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Câu hỏi Anti-Casio: Xác định tâm mặt cầu là trung điểm đoạn nối tâm 2 đáy',
          keys: [
            { label: '√', variant: 'function' },
            { label: '2', variant: 'number' },
            { label: '.', variant: 'number' },
            { label: '5', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '+', variant: 'operator' },
            { label: '6', variant: 'number' },
            { label: 'x²', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '√(2.5² + 6²) = 13/2 = 6.5',
          note: 'Cần nhận ra trục đường tròn ngoại tiếp đáy đi qua trung điểm cạnh huyền $AC$ và áp dụng Py-ta-go trong mặt phẳng chứa trục.',
        },
      ],
      manualSolution:
        '• Đáy $ABC$ là tam giác vuông tại $B$ nên cạnh huyền $AC = \\sqrt{AB^2 + BC^2} = \\sqrt{3^2 + 4^2} = 5$.\n' +
        '• Bán kính đường tròn ngoại tiếp tam giác đáy $ABC$ là:\n' +
        '$$r_{\\text{đáy}} = \\frac{AC}{2} = \\frac{5}{2} = 2{,}5.$$\n' +
        '• Với hình lăng trụ đứng có chiều cao $h = AA\' = 12$, bán kính mặt cầu ngoại tiếp được tính theo công thức:\n' +
        '$$R = \\sqrt{r_{\\text{đáy}}^2 + \\left(\\frac{h}{2}\\right)^2} = \\sqrt{(2{,}5)^2 + 6^2} = \\sqrt{6{,}25 + 36} = \\sqrt{42{,}25} = 6{,}5 = \\frac{13}{2}.$$',
      mathExplanation:
        'Bán kính ngoại tiếp đáy $r_{\\text{đáy}} = 2{,}5$ và nửa chiều cao $\\frac{h}{2} = 6$ cho $R = \\sqrt{2{,}5^2 + 6^2} = 6{,}5$.',
      commonMistake:
        'Quên chia đôi chiều cao $h$ trong công thức (tính $\\sqrt{2{,}5^2 + 12^2}$ thay vì $\\sqrt{2{,}5^2 + 6^2}$).',
    },
  ],

  // ===========================================================================
  // BÀI 5.4: TOÁN THỰC TẾ, TỐI ƯU HÓA & BẢNG BIỂU TSA — 5 câu (q-5-4-11..15)
  // ===========================================================================
  'lesson-5-4': [
    {
      id: 'q-5-4-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'number-logic',
      prompt:
        'Một trang trại muốn rào một khu đất hình chữ nhật bằng $80\\text{ m}$ lưới thép, trong đó một cạnh tận dụng bức tường có sẵn (không cần rào cạnh đó). Diện tích lớn nhất của khu đất có thể rào được là:',
      hint: 'Gọi chiều rộng vuông góc tường là $x$, chiều dài song song tường là $80 - 2x$. Tìm Max của $S(x) = x(80 - 2x)$ bằng `MENU 9 2 2`.',
      options: [
        { id: 'opt-a', label: 'A', content: '$800\\text{ m}^2$' },
        { id: 'opt-b', label: 'B', content: '$400\\text{ m}^2$' },
        { id: 'opt-c', label: 'C', content: '$600\\text{ m}^2$' },
        { id: 'opt-d', label: 'D', content: '$1600\\text{ m}^2$' },
      ],
      correctOptionId: 'opt-a',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lập hàm $S(x) = -2x^2 + 80x$ và nhập vào `MENU 9 2 2` (EQN bậc 2)',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: '-2x² + 80x + 0 = 0',
          note: 'Nhập $a = -2, b = 80, c = 0$.',
        },
        {
          stepNumber: 2,
          title: 'Nhấn `=` liên tiếp để đọc thẳng tọa độ đỉnh Max',
          keys: [
            { label: '=', variant: 'equals' },
            { label: '=', variant: 'equals' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'Max x = 20 ; Max y = 800',
          note: 'Đọc ngay diện tích lớn nhất `Max y = 800` m² (đạt tại $x = 20\\text{ m}$).',
        },
      ],
      manualSolution:
        'Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với bức tường ($0 < x < 40$). Khi đó độ dài cạnh song song với bức tường là $80 - 2x$ (m).\n' +
        'Diện tích khu đất hình chữ nhật là:\n' +
        '$$S(x) = x(80 - 2x) = -2x^2 + 80x = -2(x - 20)^2 + 800 \\le 800.$$\n' +
        'Dấu bằng xảy ra khi $x = 20\\text{ m}$ (và cạnh còn lại dài $40\\text{ m}$).\n' +
        'Vậy diện tích lớn nhất là $800\\text{ m}^2$.',
      mathExplanation:
        'Hàm diện tích $S(x) = x(80 - 2x) = -2(x - 20)^2 + 800$ đạt cực đại bằng $800\\text{ m}^2$ tại $x = 20\\text{ m}$.',
      commonMistake:
        'Quên rằng một cạnh đã có tường nên dùng nhầm chu vi 4 cạnh $2x + 2y = 80 \\Rightarrow S_{\\max} = 20 \\times 20 = 400\\text{ m}^2$ (đáp án B).',
    },
    {
      id: 'q-5-4-12',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'number-logic',
      prompt:
        'Từ một tấm bìa hình vuông cạnh $12\\text{ cm}$, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh $x\\text{ cm}$ ($0 < x < 6$) rồi gập lên thành một chiếc hộp không nắp hình hộp chữ nhật. Để thể tích hộp đạt giá trị lớn nhất thì $x$ bằng:',
      hint: 'Thể tích hộp là $V(x) = x(12 - 2x)^2$. Dùng `MENU 8` (TABLE) quét $x$ từ $0.5$ đến $5.5$ với `Step = 0.5`.',
      options: [
        { id: 'opt-a', label: 'A', content: '$1\\text{ cm}$' },
        { id: 'opt-b', label: 'B', content: '$2\\text{ cm}$' },
        { id: 'opt-c', label: 'C', content: '$3\\text{ cm}$' },
        { id: 'opt-d', label: 'D', content: '$4\\text{ cm}$' },
      ],
      correctOptionId: 'opt-b',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào `MENU 8` (TABLE), nhập $f(x) = x(12 - 2x)^2$',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '8', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: '(', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: '2', variant: 'number' },
            { label: 'x', variant: 'alpha' },
            { label: ')', variant: 'operator' },
            { label: 'x²', variant: 'function' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'Start=1, End=5, Step=0.5',
          note: 'Quét bảng giá trị trên khoảng $(0; 6)$.',
        },
        {
          stepNumber: 2,
          title: 'Đọc vị trí $x$ cho giá trị $f(x)$ lớn nhất',
          keys: [{ label: '=', variant: 'equals' }],
          screenPreview: 'x=1.5→121.5 ; x=2→128 (Max) ; x=2.5→122.5',
          note: 'Thể tích đạt cực đại $128\\text{ cm}^3$ tại đúng $x = 2\\text{ cm}$.',
        },
      ],
      manualSolution:
        'Sau khi cắt bỏ 4 góc vuông cạnh $x$, đáy hộp là hình vuông cạnh $12 - 2x$ và chiều cao hộp là $x$ ($0 < x < 6$).\n' +
        'Thể tích chiếc hộp:\n' +
        '$$V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x.$$\n' +
        'Tính đạo hàm:\n' +
        '$$V\'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12) = 12(x - 2)(x - 6).$$\n' +
        'Trên khoảng $(0; 6)$, $V\'(x) = 0 \\iff x = 2$. Qua $x = 2$, $V\'(x)$ đổi dấu từ $+$ sang $-$ nên $V(x)$ đạt giá trị lớn nhất tại $x = 2\\text{ cm}$.',
      mathExplanation:
        'Đạo hàm $V\'(x) = 12(x - 2)(x - 6) = 0$ có nghiệm duy nhất $x = 2 \\in (0; 6)$, cho thể tích lớn nhất $128\\text{ cm}^3$.',
      commonMistake:
        'Viết nhầm cạnh đáy sau khi cắt là $12 - x$ (chỉ trừ 1 góc thay vì trừ 2 góc ở hai đầu cạnh) nên giải ra sai $x = 4\\text{ cm}$.',
    },
    {
      id: 'q-5-4-13',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'number-logic',
      prompt:
        'Doanh thu (đơn vị: tỉ đồng) của một công ty công nghệ trong 4 quý năm 2025 được ghi nhận như sau: **Quý I: $20$; Quý II: $25$; Quý III: $30$; Quý IV: $45$**. Xét tính đúng/sai của các mệnh đề sau:',
      hint: 'Nhớ công thức tăng trưởng: $\\frac{\\text{Sau} - \\text{Trước}}{\\text{Trước}} \\times 100\\%$ và tỉ trọng: $\\frac{\\text{Thành phần}}{\\text{Tổng}} \\times 100\\%$.',
      statements: [
        {
          id: 'st-a',
          label: 'a',
          content: 'Tổng doanh thu cả năm 2025 của công ty là $120$ tỉ đồng.',
          isTrue: true,
          explanation: 'Đúng. Tổng doanh thu là $20 + 25 + 30 + 45 = 120$ (tỉ đồng).',
        },
        {
          id: 'st-b',
          label: 'b',
          content: 'Tốc độ tăng trưởng doanh thu của Quý II so với Quý I là $25\\%$.',
          isTrue: true,
          explanation: 'Đúng. Tốc độ tăng trưởng là $\\frac{25 - 20}{20} \\times 100\\% = 25\\%$.',
        },
        {
          id: 'st-c',
          label: 'c',
          content: 'Doanh thu Quý IV chiếm $45\\%$ tổng doanh thu cả năm.',
          isTrue: false,
          explanation:
            'Sai. Tỉ trọng Quý IV là $\\frac{45}{120} \\times 100\\% = 37{,}5\\%$ (không phải $45\\%$).',
        },
        {
          id: 'st-d',
          label: 'd',
          content: 'Doanh thu trung bình mỗi quý của năm 2025 bằng đúng doanh thu Quý III.',
          isTrue: true,
          explanation: 'Đúng. Doanh thu trung bình mỗi quý là $\\frac{120}{4} = 30$ tỉ đồng, đúng bằng doanh thu Quý III.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra nhanh tổng, trung bình và tỉ trọng Quý IV trên Casio',
          keys: [
            { label: '4', variant: 'number' },
            { label: '5', variant: 'number' },
            { label: '÷', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '37.5 (%) ≠ 45%',
          note: 'Nhanh chóng phát hiện bẫy ở ý (c): $45$ là giá trị tỉ đồng chứ không phải $45\\%$.',
        },
      ],
      manualSolution:
        '• **Ý (a):** Tổng doanh thu cả năm: $20 + 25 + 30 + 45 = 120$ tỉ đồng (**Đúng**).\n' +
        '• **Ý (b):** Tốc độ tăng trưởng Quý II so với Quý I:\n' +
        '  $$\\frac{25 - 20}{20} \\times 100\\% = \\frac{5}{20} \\times 100\\% = 25\\%$$\n' +
        '  (**Đúng**).\n' +
        '• **Ý (c):** Tỉ trọng doanh thu Quý IV trong cả năm:\n' +
        '  $$\\frac{45}{120} \\times 100\\% = 37{,}5\\% \\ne 45\\%$$\n' +
        '  (**Sai**).\n' +
        '• **Ý (d):** Doanh thu trung bình mỗi quý là $\\frac{120}{4} = 30$ tỉ đồng, bằng đúng doanh thu Quý III (**Đúng**).',
      mathExplanation:
        'Tổng là $120$ tỉ, trung bình $30$ tỉ/quý, tăng trưởng Q2/Q1 là $25\\%$, tỉ trọng Q4 là $37{,}5\\%$. Đáp án: Đ - Đ - S - Đ.',
      commonMistake:
        'Đọc lướt thấy Quý IV bằng $45$ tỉ đồng nên đánh nhầm ý (c) Đúng, hoặc lấy mẫu số là $25$ thay vì $20$ khi tính tăng trưởng Quý II so với Quý I.',
    },
    {
      id: 'q-5-4-14',
      type: 'short-answer',
      difficulty: 'hard',
      topicDomain: 'number-logic',
      prompt:
        'Một nhà máy sản xuất $x$ sản phẩm mỗi ngày ($x \\in \\mathbb{Z}^+$) với tổng chi phí $C(x) = x^2 + 40x + 900$ (nghìn đồng) và bán hết toàn bộ sản phẩm với giá $160$ nghìn đồng/sản phẩm. Hỏi nhà máy cần sản xuất bao nhiêu sản phẩm mỗi ngày để lợi nhuận thu được là lớn nhất?',
      hint: 'Lập hàm lợi nhuận $P(x) = \\text{Doanh thu} - \\text{Chi phí} = 160x - (x^2 + 40x + 900)$ rồi tìm đỉnh parabol bằng `MENU 9 2 2`.',
      acceptedAnswers: ['60', '60.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số sản phẩm x...',
      unit: 'sản phẩm',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Rút gọn $P(x) = -x^2 + 120x - 900$ và nhập vào `MENU 9 2 2`',
          keys: [
            { label: 'MENU', variant: 'menu' },
            { label: '9', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '2', variant: 'number' },
          ],
          screenPreview: '-1x² + 120x - 900 = 0',
          note: 'Nhập $a = -1, b = 120, c = -900$.',
        },
        {
          stepNumber: 2,
          title: 'Bấm `=` liên tiếp để đọc hoành độ cực đại `Max x`',
          keys: [
            { label: '=', variant: 'equals' },
            { label: '=', variant: 'equals' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: 'Max x = 60 ; Max y = 2700',
          note: 'Lợi nhuận đạt tối đa $2700$ nghìn đồng khi sản xuất đúng $60$ sản phẩm/ngày.',
        },
      ],
      manualSolution:
        '• Doanh thu khi bán $x$ sản phẩm: $R(x) = 160x$ (nghìn đồng).\n' +
        '• Hàm lợi nhuận theo $x$:\n' +
        '$$P(x) = R(x) - C(x) = 160x - (x^2 + 40x + 900) = -x^2 + 120x - 900.$$\n' +
        '• Tính đạo hàm: $P\'(x) = -2x + 120 = 0 \\iff x = 60$.\n' +
        '• Vì $a = -1 < 0$, $P(x)$ đạt giá trị lớn nhất tại $x = 60$ sản phẩm/ngày (lợi nhuận cực đại $P(60) = 2700$ nghìn đồng).',
      mathExplanation:
        'Hàm lợi nhuận $P(x) = -x^2 + 120x - 900$ đạt cực đại tại hoành độ đỉnh $x = -\\frac{b}{2a} = 60$ sản phẩm.',
      commonMistake:
        'Tìm cực trị của hàm chi phí $C(x)$ thay vì hàm lợi nhuận $P(x) = R(x) - C(x)$, hoặc nhầm giữa số sản phẩm ($60$) với giá trị lợi nhuận tối đa ($2700$).',
    },
    {
      id: 'q-5-4-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'number-logic',
      prompt:
        'Một hãng xe công nghệ tính giá cước bậc thang như sau: giá mở cửa cho $2\\text{ km}$ đầu tiên là $25\\,000$ đồng; từ km thứ $3$ đến hết km thứ $10$ có giá $12\\,000$ đồng/km; từ km thứ $11$ trở đi có giá $10\\,000$ đồng/km. Một hành khách trả tổng cộng $171\\,000$ đồng cho chuyến đi. Hỏi quãng đường hành khách đã đi dài bao nhiêu km?',
      hint: 'Tính tổng tiền cho $10\\text{ km}$ đầu tiên ($25\\,000 + 8 \\times 12\\,000 = 121\\,000$ đồng), rồi lấy phần tiền dư chia cho đơn giá bậc 3 ($10\\,000$ đồng/km).',
      acceptedAnswers: ['15', '15.0'],
      numericTolerance: 1e-3,
      placeholder: 'Nhập số km...',
      unit: 'km',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính tổng cước của $10\\text{ km}$ đầu tiên trên Casio',
          keys: [
            { label: '2', variant: 'number' },
            { label: '5', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '8', variant: 'number' },
            { label: '×', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '121 (nghìn đồng cho 10 km đầu)',
          note: 'Từ km thứ $3$ đến hết km thứ $10$ gồm đúng $10 - 2 = 8\\text{ km}$.',
        },
        {
          stepNumber: 2,
          title: 'Tính số km vượt bậc 3 và cộng thêm $10\\text{ km}$',
          keys: [
            { label: '(', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '7', variant: 'number' },
            { label: '1', variant: 'number' },
            { label: '-', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '2', variant: 'number' },
            { label: '1', variant: 'number' },
            { label: ')', variant: 'operator' },
            { label: '÷', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '+', variant: 'operator' },
            { label: '1', variant: 'number' },
            { label: '0', variant: 'number' },
            { label: '=', variant: 'equals' },
          ],
          screenPreview: '5 + 10 = 15 (km)',
          note: 'Tổng quãng đường hành khách đã đi là $15\\text{ km}$.',
        },
      ],
      manualSolution:
        '• Cước cho $2\\text{ km}$ đầu tiên: $25\\,000$ đồng.\n' +
        '• Cước cho $8\\text{ km}$ tiếp theo (từ km thứ $3$ đến hết km thứ $10$): $8 \\times 12\\,000 = 96\\,000$ đồng.\n' +
        '• Tổng cước cho $10\\text{ km}$ đầu tiên: $25\\,000 + 96\\,000 = 121\\,000$ đồng.\n' +
        '• Vì $171\\,000 > 121\\,000$ nên quãng đường đi lớn hơn $10\\text{ km}$. Phần tiền cước ở bậc 3 là:\n' +
        '$$171\\,000 - 121\\,000 = 50\\,000 \\text{ (đồng)}.$$\n' +
        '• Số km đi thêm ở bậc 3: $\\frac{50\\,000}{10\\,000} = 5\\text{ km}$.\n' +
        '• Tổng quãng đường đã đi: $10 + 5 = 15\\text{ km}$.',
      mathExplanation:
        '$10\\text{ km}$ đầu hết $121\\,000$ đồng; còn dư $50\\,000$ đồng tương ứng $5\\text{ km}$ ở bậc 3, tổng cộng $15\\text{ km}$.',
      commonMistake:
        'Đếm nhầm từ km thứ $3$ đến hết km thứ $10$ là $7\\text{ km}$ (thay vì $10 - 2 = 8\\text{ km}$) hoặc quên cộng lại $10\\text{ km}$ đầu nên trả lời sai là `5`.',
    },
  ],
};
