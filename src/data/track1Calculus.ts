import type { TSATrack } from '../types/curriculum';

export const TRACK_1_CALCULUS: TSATrack = {
  id: 'track-1-calculus',
  order: 1,
  code: 'CHẶNG 1',
  title: 'Giải tích',
  subtitle: 'Chiếm tỷ trọng lớn nhất đề TSA',
  description:
    'Làm chủ toàn bộ mảng Giải tích trọng tâm của kỳ thi Đánh giá Tư duy Bách khoa: Khảo sát hàm số, Tương giao hàm hợp, Mũ–Logarit và Tích phân thực chiến.',
  weightBadge: '~35% đề TSA',
  color: 'green',
  lessons: [
    // =========================================================================
    // BÀI 1.1: KHẢO SÁT HÀM SỐ & ỨNG DỤNG ĐẠO HÀM
    // =========================================================================
    {
      id: 'lesson-1-1',
      code: 'Bài 1.1',
      trackId: 'track-1-calculus',
      order: 1,
      title: 'Khảo sát hàm số & Ứng dụng đạo hàm',
      subtitle:
        'Đơn điệu, Cực trị, Min/Max và Tiệm cận siêu tốc bằng TABLE (MENU 8) & đạo hàm d/dx',
      mode: 'hybrid',
      difficulty: 'easy',
      xpReward: 150,
      estimatedMinutes: 18,
      tags: ['TABLE', 'd/dx', 'Min-Max', 'Tiệm cận'],
      studyGuide: {
        overview:
          'Khảo sát hàm số là nền tảng chiếm 10–15% điểm số đề TSA. Bạn sẽ học cách kết hợp tư duy đạo hàm với chế độ TABLE (MENU 8), phím đạo hàm d/dx và CALC giới hạn để tìm cực trị, Min/Max trên đoạn và đếm số đường tiệm cận chính xác trong 15–30 giây.',
        coreFormulas: [
          {
            title: 'Điều kiện đơn điệu trên khoảng K',
            latex:
              'f\'(x) \\ge 0 \\; (\\forall x \\in K) \\text{ và } f\'(x)=0 \\text{ tại hữu hạn điểm} \\implies f \\text{ đồng biến trên } K',
            note: 'Với hàm bậc ba $y = ax^3 + bx^2 + cx + d$ ($a > 0$), đồng biến trên $\\mathbb{R} \\iff \\Delta_{y\'} = b^2 - 3ac \\le 0$.',
          },
          {
            title: 'Dấu hiệu cực trị qua đạo hàm',
            latex:
              'f\'(x_0) = 0 \\text{ và } f\'(x) \\text{ đổi dấu } (- \\to +) \\implies x_0 \\text{ là điểm cực tiểu}',
            note: 'Nếu $f\'(x)$ đổi dấu từ dương sang âm $(+ \\to -)$ thì $x_0$ là điểm cực đại.',
          },
          {
            title: 'Định nghĩa Tiệm cận đứng & Tiệm cận ngang',
            latex:
              '\\lim_{x \\to \\pm\\infty} f(x) = y_0 \\;(\\text{TCN}) \\qquad ; \\qquad \\lim_{x \\to x_0^{\\pm}} f(x) = \\pm\\infty \\;(\\text{TCĐ})',
            note: 'Nhớ kiểm tra cả hai phía $+\\infty$ và $-\\infty$ khi hàm chứa căn bậc hai $\\sqrt{x^2 + c}$.',
          },
          {
            title: 'GTLN – GTNN trên đoạn đóng [a; b]',
            latex:
              'M = \\max_{[a;b]} f(x) = \\max\\{f(a),\\, f(b),\\, f(x_i)\\} \\quad \\text{với } f\'(x_i)=0,\\, x_i \\in (a;b)',
            note: 'Trên Casio, quét TABLE với bước nhảy $\\text{Step} = \\frac{b - a}{20}$ sẽ khoanh vùng ngay cực trị và Min/Max.',
          },
        ],
        recognitionTips: {
          whenCasio: [
            'Tìm Min/Max của hàm số tường minh trên đoạn $[a; b]$ cụ thể -> quét TABLE cực nhanh.',
            'Kiểm tra điểm cực trị hoặc chiều biến thiên của hàm phức tạp -> bấm $\\frac{d}{dx}$ tại điểm nghi ngờ và lân cận $x_0 \\pm 0.01$.',
            'Tìm tiệm cận ngang/đứng của hàm chứa căn -> dùng CALC với $x = \\pm 10^6$ và $x = x_0 \\pm 10^{-6}$.',
          ],
          whenManual: [
            'Bài toán chứa tham số $m$ yêu cầu hàm bậc ba đồng biến trên $\\mathbb{R}$ hoặc có cực trị -> tính $y\'$ và giải $\\Delta\' \\le 0$ hoặc $\\Delta\' > 0$ nhanh hơn bấm máy.',
            'Hàm phân thức bậc nhất $y = \\frac{ax + b}{cx + d}$ -> nhẩm ngay TCĐ $x = -\\frac{d}{c}$, TCN $y = \\frac{a}{c}$ và dấu $y\'$ bằng $ad - bc$.',
          ],
          tsaTraps: [
            'Quên kiểm tra cả hai đầu vô cực $+\\infty$ và $-\\infty$ ở hàm có $\\sqrt{x^2 + k}$ dẫn đến đếm thiếu 1 tiệm cận ngang.',
            'Nhầm lẫn giữa **điểm cực trị** ($x_0$) với **giá trị cực trị** ($y_0 = f(x_0)$).',
            'Khi quét TABLE với Step quá thô có thể bỏ lỡ điểm cực trị nằm giữa hai bước nhảy -> luôn thu hẹp khoảng quét nếu cần.',
          ],
        },
        casioWorkflow: [
          {
            step: 1,
            title: 'Mở chế độ TABLE và nhập hàm số $f(x)$',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '8', variant: 'number' },
            ],
            why: 'Chế độ TABLE tự động tính đồng loạt hàng chục giá trị $f(x)$ giúp nhìn rõ bảng biến thiên và đọc ngay Min/Max.',
            lcdPreview: 'f(x)=',
          },
          {
            step: 2,
            title: 'Chọn Start, End và Step hợp lý',
            keys: [
              { label: 'Start', variant: 'text' },
              { label: '=', variant: 'equals' },
              { label: 'End', variant: 'text' },
              { label: '=', variant: 'equals' },
              { label: 'Step', variant: 'text' },
              { label: '=', variant: 'equals' },
            ],
            why: 'Lấy $\\text{Step} = \\frac{\\text{End} - \\text{Start}}{20}$ đảm bảo đủ mịn mà không bị tràn bộ nhớ bảng giá trị.',
            lcdPreview: 'Start:-2  End:4  Step:0.5',
          },
          {
            step: 3,
            title: 'Kiểm chứng cực trị bằng phím đạo hàm $\\frac{d}{dx}$',
            keys: [
              { label: 'SHIFT', variant: 'shift' },
              { label: '∫', variant: 'function' },
            ],
            why: 'Tại điểm cực trị $x_0$, máy cho $\\frac{d}{dx}\\Big|_{x_0} \\approx 0$ và đổi dấu khi thay $x_0 - 0.01$ sang $x_0 + 0.01$.',
            lcdPreview: 'd/dx(f(x))|x=x0',
          },
        ],
        workedExamples: [
          {
            title: 'Ví dụ 1: Tìm GTLN trên đoạn bằng TABLE',
            problem:
              'Tìm giá trị lớn nhất của hàm số $y = x^3 - 3x^2 - 9x + 5$ trên đoạn $[-2; 4]$.',
            steps: [
              {
                label: 'Bước 1',
                detail: 'Vào chế độ TABLE (`MENU 8`), nhập $f(x) = x^3 - 3x^2 - 9x + 5$, bỏ qua $g(x)$.',
                keys: [
                  { label: 'MENU', variant: 'menu' },
                  { label: '8', variant: 'number' },
                ],
                lcdOutput: 'f(x)=x³-3x²-9x+5',
              },
              {
                label: 'Bước 2',
                detail: 'Thiết lập `Start = -2`, `End = 4`, `Step = 0.5` và nhấn `=`.',
                lcdOutput: 'x=-2→3 | x=-1→10 | x=3→-22 | x=4→-15',
              },
              {
                label: 'Bước 3',
                detail: 'Dò cột $f(x)$ thấy giá trị lớn nhất đạt $10$ tại $x = -1$.',
              },
            ],
            finalAnswer: '$\\max_{[-2; 4]} y = 10$ (đạt tại $x = -1$)',
          },
          {
            title: 'Ví dụ 2: Đếm tiệm cận chứa căn bằng CALC',
            problem:
              'Tìm tổng số đường tiệm cận đứng và ngang của đồ thị $y = \\frac{\\sqrt{x^2 + 4}}{x - 1}$.',
            steps: [
              {
                label: 'Bước 1',
                detail: 'Tìm TCN: nhập hàm vào COMP, bấm `CALC` với $x = 10^6$ rồi $x = -10^6$.',
                keys: [
                  { label: 'CALC', variant: 'action' },
                  { label: '10^x', variant: 'function' },
                  { label: '6', variant: 'number' },
                  { label: '=', variant: 'equals' },
                ],
                lcdOutput: 'x=10⁶ → 1.000001 | x=-10⁶ → -0.999999',
              },
              {
                label: 'Bước 2',
                detail: 'Suy ra có 2 TCN là $y = 1$ và $y = -1$. Tiếp tục tìm TCĐ tại nghiệm mẫu $x = 1$: bấm `CALC` tại $x = 1 + 10^{-6}$ thấy kết quả tiến về $+\\infty$.',
                lcdOutput: 'x=1+10⁻⁶ → 2.236×10⁶ (+∞)',
              },
            ],
            finalAnswer: 'Tổng cộng có $3$ đường tiệm cận ($2$ TCN và $1$ TCĐ).',
          },
        ],
      },
      questions: [
        {
          id: 'q-1-1-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Giá trị lớn nhất của hàm số $y = x^3 - 3x^2 - 9x + 5$ trên đoạn $[-2; 4]$ bằng:',
          hint: 'Quét TABLE (MENU 8) trên đoạn $[-2; 4]$ với $Step = 0.5$ để đọc trực tiếp giá trị lớn nhất.',
          options: [
            { id: 'opt-a', label: 'A', content: '$3$' },
            { id: 'opt-b', label: 'B', content: '$10$' },
            { id: 'opt-c', label: 'C', content: '$5$' },
            { id: 'opt-d', label: 'D', content: '$-15$' },
          ],
          correctOptionId: 'opt-b',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Vào TABLE và nhập $f(x) = x^3 - 3x^2 - 9x + 5$',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
                { label: 'x', variant: 'alpha' },
                { label: 'x^y', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: '▶', variant: 'nav' },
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
              note: 'Nhập chính xác đa thức cần tìm Min/Max, nhấn `=` bỏ qua $g(x)$.',
            },
            {
              stepNumber: 2,
              title: 'Quét miền $[-2; 4]$ với $Step = 0.5$',
              keys: [
                { label: '-', variant: 'operator' },
                { label: '2', variant: 'number' },
                { label: '=', variant: 'equals' },
                { label: '4', variant: 'number' },
                { label: '=', variant: 'equals' },
                { label: '0', variant: 'number' },
                { label: '.', variant: 'number' },
                { label: '5', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'x=-1 → f(x)=10 (Max)',
              note: 'Chọn $Step = 0.5$ đi qua mọi điểm nguyên và bán nguyên; đọc ngay $f(-1) = 10$ là lớn nhất.',
            },
          ],
          mathExplanation:
            'Ta có $y\' = 3x^2 - 6x - 9 = 0 \\iff x = -1$ hoặc $x = 3$ (đều thuộc $[-2; 4]$). Tính $y(-2) = 3$, $y(-1) = 10$, $y(3) = -22$, $y(4) = -15$. Vậy $\\max_{[-2; 4]} y = 10$.',
        },
        {
          id: 'q-1-1-2',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\frac{2x - 3}{x + 1}$ lần lượt là:',
          hint: 'Với hàm phân thức bậc nhất $y = \\frac{ax+b}{cx+d}$, TCĐ là nghiệm mẫu $x = -\\frac{d}{c}$, TCN là tỉ số hệ số $y = \\frac{a}{c}$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$x = -1$ và $y = 2$' },
            { id: 'opt-b', label: 'B', content: '$x = 1$ và $y = 2$' },
            { id: 'opt-c', label: 'C', content: '$x = -1$ và $y = -3$' },
            { id: 'opt-d', label: 'D', content: '$x = 2$ và $y = -1$' },
          ],
          correctOptionId: 'opt-a',
          casioModeHint: 'CALC',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Kiểm tra TCN bằng CALC tại $x = 10^6$',
              keys: [
                { label: 'CALC', variant: 'action' },
                { label: '10^x', variant: 'function' },
                { label: '6', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'Ans = 1.999995 → y=2',
              note: 'Giá trị tiến sát $2$ khẳng định TCN là $y = 2$. Nghiệm mẫu $x + 1 = 0 \\iff x = -1$ là TCĐ.',
            },
          ],
          mathExplanation:
            'Mẫu số $x + 1 = 0 \\iff x = -1$ (tử số tại $x = -1$ bằng $-5 \\ne 0$) nên TCĐ là $x = -1$. Ta có $\\lim_{x \\to \\pm\\infty} \\frac{2x - 3}{x + 1} = 2$ nên TCN là $y = 2$.',
        },
        {
          id: 'q-1-1-3',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Tìm giá trị nhỏ nhất của hàm số $y = x + \\frac{9}{x}$ trên đoạn $[1; 6]$.',
          hint: 'Quét TABLE trên $[1; 6]$ với $Step = 0.5$ hoặc áp dụng bất đẳng thức AM-GM $x + \\frac{9}{x} \\ge 2\\sqrt{9}$.',
          acceptedAnswers: ['6', '6.0'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập GTNN...',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập $f(x) = x + \\frac{9}{x}$ vào TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
                { label: 'x', variant: 'alpha' },
                { label: '+', variant: 'operator' },
                { label: 'a/b', variant: 'function' },
                { label: '9', variant: 'number' },
                { label: '▼', variant: 'nav' },
                { label: 'x', variant: 'alpha' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'f(x)=x+9/x',
              note: 'Thiết lập `Start = 1`, `End = 6`, `Step = 0.5`.',
            },
            {
              stepNumber: 2,
              title: 'Đọc GTNN trong bảng giá trị',
              keys: [{ label: '▼', variant: 'nav' }],
              screenPreview: 'x=3 → f(3)=6 (Min)',
              note: 'Tại $x = 3 \\in [1; 6]$, $f(x)$ đạt giá trị nhỏ nhất bằng $6$.',
            },
          ],
          mathExplanation:
            'Với $x \\in [1; 6]$, ta có $y\' = 1 - \\frac{9}{x^2} = 0 \\iff x = 3$. So sánh $y(1) = 10$, $y(3) = 6$, $y(6) = 7{,}5$, suy ra $\\min_{[1; 6]} y = 6$.',
        },
        {
          id: 'q-1-1-4',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt: 'Các điểm cực tiểu của hàm số $y = x^4 - 8x^2 + 5$ là:',
          hint: 'Dùng phím đạo hàm $\\frac{d}{dx}$ kiểm tra tại các nghiệm $x_0$: đạo hàm đổi dấu từ âm sang dương là điểm cực tiểu.',
          options: [
            { id: 'opt-a', label: 'A', content: '$x = 0$' },
            { id: 'opt-b', label: 'B', content: '$x = 2$' },
            { id: 'opt-c', label: 'C', content: '$x = -2$ và $x = 2$' },
            { id: 'opt-d', label: 'D', content: '$x = -4$ và $x = 4$' },
          ],
          correctOptionId: 'opt-c',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Bấm $\\frac{d}{dx}(x^4 - 8x^2 + 5)$ tại $x = 2$',
              keys: [
                { label: 'SHIFT', variant: 'shift' },
                { label: '∫', variant: 'function' },
              ],
              screenPreview: 'd/dx|x=2 = 0',
              note: 'Kiểm tra tiếp tại $x = 1.99$ (ra âm) và $x = 2.01$ (ra dương) -> $x = 2$ là cực tiểu. Do hàm chẵn nên $x = -2$ cũng là cực tiểu.',
            },
          ],
          mathExplanation:
            'Ta có $y\' = 4x^3 - 16x = 4x(x^2 - 4) = 0 \\iff x \\in \\{-2; 0; 2\\}$. Vì $y\'\' = 12x^2 - 16$ có $y\'\'(0) = -16 < 0$ (cực đại) và $y\'\'(\\pm 2) = 32 > 0$ nên hàm số đạt cực tiểu tại $x = -2$ và $x = 2$.',
        },
        {
          id: 'q-1-1-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt:
            'Cho hàm số $y = \\frac{3x - 1}{x + 2}$ xét trên đoạn $[0; 3]$. Xét tính đúng/sai của các khẳng định sau:',
          hint: 'Quét TABLE trên $[0; 3]$ với $Step = 0.5$ để kiểm chứng đồng thời chiều biến thiên, Min và Max.',
          casioModeHint: 'TABLE',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content: 'Hàm số đồng biến trên đoạn $[0; 3]$.',
              isTrue: true,
              explanation:
                'Ta có $y\' = \\frac{3 \\cdot 2 - (-1) \\cdot 1}{(x + 2)^2} = \\frac{7}{(x + 2)^2} > 0$ trên $[0; 3]$, nên hàm đồng biến.',
            },
            {
              id: 'st-b',
              label: 'b',
              content:
                'Giá trị nhỏ nhất của hàm số trên $[0; 3]$ bằng $-\\frac{1}{2}$.',
              isTrue: true,
              explanation:
                'Do hàm đồng biến trên $[0; 3]$ nên $\\min_{[0; 3]} y = y(0) = -\\frac{1}{2}$.',
            },
            {
              id: 'st-c',
              label: 'c',
              content: 'Giá trị lớn nhất của hàm số trên $[0; 3]$ bằng $2$.',
              isTrue: false,
              explanation:
                '$\\max_{[0; 3]} y = y(3) = \\frac{3(3) - 1}{3 + 2} = \\frac{8}{5} = 1{,}6 \\ne 2$.',
            },
            {
              id: 'st-d',
              label: 'd',
              content: 'Đồ thị hàm số có đường tiệm cận ngang là $y = 3$.',
              isTrue: true,
              explanation:
                '$\\lim_{x \\to \\pm\\infty} \\frac{3x - 1}{x + 2} = 3$, suy ra TCN là $y = 3$.',
            },
          ],
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Quét $f(x) = \\frac{3x - 1}{x + 2}$ trên $[0; 3]$, $Step = 0.5$',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'x=0→-0.5 | x=3→1.6',
              note: 'Cột $f(x)$ tăng đều từ $-0.5$ đến $1.6$, xác nhận ngay mệnh đề a, b đúng và c sai.',
            },
          ],
          mathExplanation:
            'Hàm phân thức có $y\' = \\frac{7}{(x + 2)^2} > 0$ nên đồng biến trên $[0; 3]$. Suy ra $\\min = y(0) = -\\frac{1}{2}$, $\\max = y(3) = \\frac{8}{5}$ và TCN là $y = 3$.',
        },
        {
          id: 'q-1-1-6',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\frac{\\sqrt{x^2 + 4}}{x - 1}$ là bao nhiêu?',
          hint: 'Dùng `CALC` kiểm tra cả $x = +10^6$, $x = -10^6$ (cho TCN) và $x = 1 + 10^{-6}$ (cho TCĐ).',
          acceptedAnswers: ['3'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số đường tiệm cận...',
          unit: 'đường',
          casioModeHint: 'CALC',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập hàm và CALC tại $x = 10^6$ và $x = -10^6$',
              keys: [
                { label: 'CALC', variant: 'action' },
                { label: '10^x', variant: 'function' },
                { label: '6', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'x=10⁶ → 1 | x=-10⁶ → -1',
              note: 'Thu được 2 TCN phân biệt là $y = 1$ và $y = -1$.',
            },
            {
              stepNumber: 2,
              title: 'Kiểm tra TCĐ tại nghiệm mẫu $x = 1$',
              keys: [
                { label: 'CALC', variant: 'action' },
                { label: '1', variant: 'number' },
                { label: '+', variant: 'operator' },
                { label: '10^x', variant: 'function' },
                { label: '-', variant: 'operator' },
                { label: '6', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'Ans = 2.236×10⁶ (+∞)',
              note: 'Giới hạn ra vô cực nên $x = 1$ là 1 TCĐ. Tổng cộng $2 + 1 = 3$ tiệm cận.',
            },
          ],
          mathExplanation:
            'Ta có $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 4}}{x - 1} = 1$ và $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 4}}{x - 1} = -1$ nên có $2$ TCN ($y = 1, y = -1$). Tại $x = 1$, mẫu bằng $0$ và tử bằng $\\sqrt{5} \\ne 0$ nên $x = 1$ là $1$ TCĐ. Tổng cộng có $3$ đường tiệm cận.',
        },
        {
          id: 'q-1-1-7',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Hàm số $y = \\frac{1}{3}x^3 - x^2 - 3x + 2$ nghịch biến trên khoảng nào sau đây?',
          hint: 'Tính đạo hàm $y\' = x^2 - 2x - 3$ hoặc quét TABLE trên $[-3; 5]$ xem cột $f(x)$ giảm trên khoảng nào.',
          options: [
            { id: 'opt-a', label: 'A', content: '$(-\\infty; -1)$' },
            { id: 'opt-b', label: 'B', content: '$(-1; 3)$' },
            { id: 'opt-c', label: 'C', content: '$(3; +\\infty)$' },
            { id: 'opt-d', label: 'D', content: '$(-3; 1)$' },
          ],
          correctOptionId: 'opt-b',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Quét TABLE từ $-2$ đến $4$ với $Step = 1$',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'x=-1→3.67 | x=0→2 | x=3→-7',
              note: 'Hàm giảm liên tục từ $x = -1$ đến $x = 3$, nên nghịch biến trên $(-1; 3)$.',
            },
          ],
          mathExplanation:
            'Ta có $y\' = x^2 - 2x - 3 = (x + 1)(x - 3)$. Bất phương trình $y\' < 0 \\iff -1 < x < 3$. Vậy hàm số nghịch biến trên khoảng $(-1; 3)$.',
        },
        {
          id: 'q-1-1-8',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Tìm giá trị nhỏ nhất của hàm số $y = \\frac{x^2 - 3x + 3}{x - 1}$ trên đoạn $\\left[\\frac{3}{2}; 5\\right]$.',
          hint: 'Quét TABLE từ $1.5$ đến $5$ với $Step = 0.25$ hoặc tách $y = (x - 1) + \\frac{1}{x - 1} - 1$.',
          acceptedAnswers: ['1', '1.0'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập GTNN...',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập $f(x) = \\frac{x^2 - 3x + 3}{x - 1}$ vào TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'Start:1.5  End:5  Step:0.25',
              note: 'Chọn $Step = 0.25$ để quét mịn toàn bộ đoạn $[1.5; 5]$.',
            },
            {
              stepNumber: 2,
              title: 'Đọc GTNN trong bảng',
              keys: [{ label: '▼', variant: 'nav' }],
              screenPreview: 'x=2 → f(2)=1 (Min)',
              note: 'Hàm giảm từ $1.5$ xuống $1$ tại $x = 2$, rồi tăng lên $3.25$ tại $x = 5$.',
            },
          ],
          mathExplanation:
            'Viết lại $y = (x - 1) + \\frac{1}{x - 1} - 1$. Với $x \\in \\left[\\frac{3}{2}; 5\\right]$ thì $x - 1 > 0$, theo AM-GM ta có $y \\ge 2\\sqrt{(x - 1) \\cdot \\frac{1}{x - 1}} - 1 = 1$. Dấu bằng xảy ra tại $x - 1 = 1 \\iff x = 2 \\in \\left[\\frac{3}{2}; 5\\right]$. Vậy $\\min y = 1$.',
        },
        {
          id: 'q-1-1-9',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Cho hàm số $f(x) = x^3 - 3mx + 2$ với $m$ là tham số thực. Xét tính đúng/sai của các khẳng định sau:',
          hint: 'Tính đạo hàm $f\'(x) = 3x^2 - 3m = 3(x^2 - m)$ rồi kiểm tra từng khẳng định.',
          casioModeHint: 'COMP',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content:
                'Với $m = 1$, hàm số có hai điểm cực trị là $x = -1$ và $x = 1$.',
              isTrue: true,
              explanation:
                'Khi $m = 1$, $f\'(x) = 3x^2 - 3 = 0 \\iff x = \\pm 1$ (hai nghiệm đơn nên đều là điểm cực trị).',
            },
            {
              id: 'st-b',
              label: 'b',
              content: 'Hàm số có cực trị khi và chỉ khi $m > 0$.',
              isTrue: true,
              explanation:
                '$f\'(x) = 3(x^2 - m)$ có 2 nghiệm phân biệt đổi dấu khi và chỉ khi $m > 0$.',
            },
            {
              id: 'st-c',
              label: 'c',
              content: 'Với $m = 0$, hàm số đạt cực tiểu tại $x = 0$.',
              isTrue: false,
              explanation:
                'Khi $m = 0$, $f\'(x) = 3x^2 \\ge 0$ không đổi dấu qua $x = 0$, nên hàm không có cực trị.',
            },
            {
              id: 'st-d',
              label: 'd',
              content:
                'Với $m = 4$, hiệu hoành độ hai điểm cực trị thỏa mãn $|x_1 - x_2| = 4$.',
              isTrue: true,
              explanation:
                'Khi $m = 4$, $x^2 = 4 \\iff x_1 = -2, x_2 = 2 \\implies |x_1 - x_2| = 4$.',
            },
          ],
          mathExplanation:
            'Đạo hàm $f\'(x) = 3(x^2 - m)$. Hàm bậc ba có cực trị khi và chỉ khi $f\'(x) = 0$ có hai nghiệm phân biệt, tức $m > 0$; khi đó $x = \\pm\\sqrt{m}$ và $|x_1 - x_2| = 2\\sqrt{m}$.',
        },
        {
          id: 'q-1-1-10',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Có bao nhiêu giá trị nguyên của tham số $m \\in [-10; 10]$ để hàm số $y = \\frac{1}{3}x^3 - mx^2 + (m + 6)x - 1$ đồng biến trên $\\mathbb{R}$?',
          hint: 'Hàm bậc ba có $a > 0$ đồng biến trên $\\mathbb{R} \\iff y\' \\ge 0 \\; \\forall x \\in \\mathbb{R} \\iff \\Delta\' \\le 0$. Dùng chế độ EQN/INEQ giải bất phương trình bậc 2 theo $m$.',
          acceptedAnswers: ['6'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số giá trị nguyên...',
          unit: 'giá trị',
          casioModeHint: 'EQN',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Lập điều kiện $\\Delta\' = m^2 - m - 6 \\le 0$ và giải nghiệm biên',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '9', variant: 'number' },
                { label: '2', variant: 'number' },
                { label: '2', variant: 'number' },
              ],
              screenPreview: 'x1=3, x2=-2 → -2≤m≤3',
              note: 'Bấm giải phương trình $m^2 - m - 6 = 0$ tìm được 2 nghiệm $-2$ và $3$. Vì $a = 1 > 0$ nên lấy trong khoảng hai nghiệm: $-2 \\le m \\le 3$.',
            },
          ],
          mathExplanation:
            'Ta có $y\' = x^2 - 2mx + m + 6$. Để hàm số đồng biến trên $\\mathbb{R}$ thì $y\' \\ge 0 \\; \\forall x \\in \\mathbb{R} \\iff \\Delta\' = m^2 - (m + 6) \\le 0 \\iff m^2 - m - 6 \\le 0 \\iff -2 \\le m \\le 3$. Các giá trị nguyên của $m$ là $\\{-2; -1; 0; 1; 2; 3\\}$, gồm $6$ giá trị.',
        },
      ],
    },

    // =========================================================================
    // BÀI 1.2: NHẬN DIỆN ĐỒ THỊ & TƯƠNG GIAO HÀM HỢP (CHỐNG CASIO)
    // =========================================================================
    {
      id: 'lesson-1-2',
      code: 'Bài 1.2',
      trackId: 'track-1-calculus',
      order: 2,
      title: 'Nhận diện đồ thị & Tương giao hàm hợp',
      subtitle:
        'Phương pháp ghép trục & đọc bảng biến thiên xử lý gọn bài toán chống Casio TSA',
      mode: 'thinking',
      difficulty: 'medium',
      xpReward: 180,
      estimatedMinutes: 20,
      tags: ['Chống Casio', 'Ghép trục', 'Hàm hợp'],
      studyGuide: {
        overview:
          'Đây là dạng toán phân loại "đặc sản chống Casio" của đề thi TSA: đề không cho công thức tường minh của $f(x)$ mà chỉ cho bảng biến thiên, đồ thị hoặc biểu thức $f\'(x)$. Bạn sẽ làm chủ kỹ thuật **Ghép trục**, **Tịnh tiến – Đối xứng đồ thị** và **Đếm cực trị hàm hợp** chỉ trong 3 dòng.',
        coreFormulas: [
          {
            title: 'Đạo hàm hàm hợp để tìm cực trị',
            latex:
              'g(x) = f(u(x)) \\implies g\'(x) = u\'(x) \\cdot f\'(u(x))',
            note: 'Số điểm cực trị của $g(x)$ bằng tổng số **nghiệm bội lẻ** phân biệt của $u\'(x) = 0$ và $f\'(u(x)) = 0$.',
          },
          {
            title: 'Phép biến đổi đồ thị hàm chẵn f(|x|)',
            latex:
              'y = f(|x|) \\text{ nhận trục } Oy \\text{ làm trục đối xứng}',
            note: 'Giữ nguyên nhánh đồ thị $f(x)$ bên phải $Oy$ ($x \\ge 0$), bỏ nhánh trái rồi lấy đối xứng nhánh phải qua $Oy$.',
          },
          {
            title: 'Tịnh tiến đồ thị hàm số',
            latex:
              'y = f(x - a) + b \\iff \\text{dịch phải } a \\text{ đơn vị, dịch lên } b \\text{ đơn vị}',
            note: 'Lưu ý dấu ngược theo trục hoành: $f(x - 2)$ là dịch sang **phải** $2$ đơn vị.',
          },
        ],
        recognitionTips: {
          whenCasio: [
            'Khi đề cho công thức tường minh $f(x)$ (như $f(x) = x^3 - 3x^2 + 2$) -> có thể dùng TABLE phác nhanh giá trị cực trị trước khi vẽ đồ thị $f(|x|)$.',
          ],
          whenManual: [
            'Đề chỉ cho bảng biến thiên hoặc đồ thị $f(x)$ và hỏi số nghiệm của $f(u(x)) = m$ -> bắt buộc dùng đặt ẩn phụ $u = u(x)$ hoặc ghép trục.',
            'Đề cho biểu thức $f\'(x)$ ở dạng tích $(x - a)^k(x - b)^p$ -> bỏ qua mọi nhân tử mũ chẵn, chỉ xét nghiệm bội lẻ!',
          ],
          tsaTraps: [
            'Đếm nhầm **nghiệm bội chẵn** (như $(x + 2)^2 = 0$) là điểm cực trị — nghiệm bội chẵn KHÔNG làm đạo hàm đổi dấu!',
            'Quên kiểm tra **miền giá trị của ẩn phụ $u = u(x)$** (ví dụ $u = x^2 \\ge 0$ thì mọi nghiệm $u < 0$ đều bị loại; $u = 0$ cho $1$ nghiệm $x$; $u > 0$ cho $2$ nghiệm $x$).',
            'Nhầm lẫn giữa số nghiệm của $f(x) = m$ với số nghiệm của $f(|x|) = m$.',
          ],
        },
        workedExamples: [
          {
            title: 'Ví dụ 1: Đếm nghiệm hàm hợp bằng đặt ẩn phụ & miền giá trị',
            problem:
              'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$, đồng biến trên $(-\\infty; 0)$ và $(2; +\\infty)$, nghịch biến trên $(0; 2)$, biết $f(0) = 4$, $f(2) = 0$, $\\lim_{x \\to \\pm\\infty} f(x) = \\pm\\infty$. Tìm số nghiệm thực của $f(x^2) = 2$.',
            steps: [
              {
                label: 'Bước 1',
                detail:
                  'Đặt $u = x^2 \\ge 0$. Với mỗi $u > 0$ ta có $2$ nghiệm $x = \\pm\\sqrt{u}$; với $u = 0$ có $1$ nghiệm $x = 0$; với $u < 0$ vô nghiệm.',
              },
              {
                label: 'Bước 2',
                detail:
                  'Xét phương trình $f(u) = 2$ trên $[0; +\\infty)$: trên $[0; 2]$, $f(u)$ giảm từ $4$ về $0$ nên có $1$ nghiệm $u_1 \\in (0; 2)$; trên $(2; +\\infty)$, $f(u)$ tăng từ $0$ lên $+\\infty$ nên có $1$ nghiệm $u_2 \\in (2; +\\infty)$.',
              },
              {
                label: 'Bước 3',
                detail:
                  'Cả $u_1$ và $u_2$ đều dương, nên mỗi nghiệm sinh ra $2$ nghiệm $x$. Tổng cộng $2 \\times 2 = 4$ nghiệm.',
              },
            ],
            finalAnswer: 'Phương trình $f(x^2) = 2$ có $4$ nghiệm thực phân biệt.',
          },
          {
            title: 'Ví dụ 2: Đếm cực trị hàm hợp từ biểu thức $f\'(x)$',
            problem:
              'Cho hàm số $f(x)$ có đạo hàm $f\'(x) = x(x - 2)$. Tìm số điểm cực trị của hàm hợp $g(x) = f(x^2 - 2x)$.',
            steps: [
              {
                label: 'Bước 1',
                detail:
                  'Tính đạo hàm hàm hợp: $g\'(x) = (2x - 2) \\cdot f\'(x^2 - 2x) = 2(x - 1)(x^2 - 2x)(x^2 - 2x - 2)$.',
              },
              {
                label: 'Bước 2',
                detail:
                  'Giải $g\'(x) = 0$: được $x = 1$; $x = 0, x = 2$; và $x = 1 \\pm \\sqrt{3}$.',
              },
              {
                label: 'Bước 3',
                detail:
                  'Cả $5$ nghiệm đều phân biệt và là nghiệm đơn (bội 1) nên $g\'(x)$ đổi dấu tại cả $5$ điểm.',
              },
            ],
            finalAnswer: 'Hàm số $g(x)$ có đúng $5$ điểm cực trị.',
          },
        ],
      },
      questions: [
        {
          id: 'q-1-2-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Cho hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ có $\\lim_{x \\to +\\infty} y = +\\infty$ và đồ thị cắt trục tung $Oy$ tại điểm $(0; -2)$. Dấu của hệ số $a$ và $d$ là:',
          hint: 'Nhánh ngoài cùng bên phải đi lên cho biết dấu của $a$; giao điểm với $Oy$ cho biết chính xác giá trị của $d = y(0)$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$a > 0,\\; d < 0$' },
            { id: 'opt-b', label: 'B', content: '$a > 0,\\; d > 0$' },
            { id: 'opt-c', label: 'C', content: '$a < 0,\\; d < 0$' },
            { id: 'opt-d', label: 'D', content: '$a < 0,\\; d > 0$' },
          ],
          correctOptionId: 'opt-a',
          mathExplanation:
            'Vì $\\lim_{x \\to +\\infty} (ax^3 + bx^2 + cx + d) = +\\infty$ nên hệ số bậc cao nhất $a > 0$. Đồ thị cắt $Oy$ tại $(0; -2)$ suy ra $y(0) = d = -2 < 0$.',
        },
        {
          id: 'q-1-2-2',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có $\\lim_{x \\to -\\infty} f(x) = -\\infty$, $\\lim_{x \\to +\\infty} f(x) = +\\infty$, đạt cực đại $f(-1) = 4$ và cực tiểu $f(1) = -2$. Số nghiệm thực của phương trình $2f(x) - 3 = 0$ là:',
          hint: 'Cô lập $f(x) = \\frac{3}{2} = 1{,}5$ rồi so sánh với giá trị cực tiểu $-2$ và cực đại $4$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$1$' },
            { id: 'opt-b', label: 'B', content: '$2$' },
            { id: 'opt-c', label: 'C', content: '$3$' },
            { id: 'opt-d', label: 'D', content: '$4$' },
          ],
          correctOptionId: 'opt-c',
          mathExplanation:
            'Phương trình tương đương $f(x) = \\frac{3}{2}$. Vì $-2 < \\frac{3}{2} < 4$ nên đường thẳng nằm ngang $y = \\frac{3}{2}$ cắt đồ thị tại $3$ điểm phân biệt (mỗi nhánh đơn điệu cắt tại $1$ điểm).',
        },
        {
          id: 'q-1-2-3',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$, đồng biến trên $(-\\infty; -1)$ và $(2; +\\infty)$, nghịch biến trên $(-1; 2)$, biết $f(-1) = 5$, $f(2) = -1$, $\\lim_{x \\to \\pm\\infty} f(x) = \\pm\\infty$. Có bao nhiêu giá trị nguyên của $m$ để phương trình $f(x) = m$ có đúng $3$ nghiệm thực phân biệt?',
          hint: 'Đường thẳng $y = m$ cắt đồ thị tại 3 điểm phân biệt khi và chỉ khi $m$ nằm nghiêm ngặt giữa giá trị cực tiểu và giá trị cực đại.',
          acceptedAnswers: ['5'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số giá trị nguyên...',
          unit: 'giá trị',
          mathExplanation:
            'Dựa vào bảng biến thiên, $f(x) = m$ có đúng $3$ nghiệm thực phân biệt khi và chỉ khi $y_{\\text{CT}} < m < y_{\\text{CĐ}} \\iff -1 < m < 5$. Các giá trị nguyên của $m$ là $\\{0; 1; 2; 3; 4\\}$, gồm $5$ giá trị.',
        },
        {
          id: 'q-1-2-4',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$, đồng biến trên $(-\\infty; 0)$ và $(2; +\\infty)$, nghịch biến trên $(0; 2)$, biết $f(0) = 4$, $f(2) = 0$, $\\lim_{x \\to -\\infty} f(x) = -\\infty$ và $\\lim_{x \\to +\\infty} f(x) = +\\infty$. Số nghiệm thực của phương trình $f(x^2) = 2$ là:',
          hint: 'Đặt $u = x^2 \\ge 0$. Chỉ giữ lại các nghiệm $u \\ge 0$ của $f(u) = 2$, sau đó mỗi $u > 0$ cho $2$ nghiệm $x$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$2$' },
            { id: 'opt-b', label: 'B', content: '$3$' },
            { id: 'opt-c', label: 'C', content: '$4$' },
            { id: 'opt-d', label: 'D', content: '$6$' },
          ],
          correctOptionId: 'opt-c',
          mathExplanation:
            'Đặt $u = x^2 \\ge 0$. Phương trình $f(u) = 2$ có $2$ nghiệm dương là $u_1 \\in (0; 2)$ và $u_2 \\in (2; +\\infty)$ (nghiệm âm bị loại vì $u \\ge 0$). Mỗi giá trị $u_i > 0$ cho $2$ nghiệm $x = \\pm\\sqrt{u_i}$, nên tổng cộng có $4$ nghiệm thực.',
        },
        {
          id: 'q-1-2-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt:
            'Cho hàm số bậc ba $y = f(x)$ có đồ thị đạt cực đại tại điểm $(-1; 3)$ và cực tiểu tại điểm $(1; -1)$. Xét hàm số $g(x) = f(x - 2) + 1$, cho biết tính đúng/sai của các khẳng định sau:',
          hint: 'Nhớ quy tắc tịnh tiến: $g(x) = f(x - 2) + 1$ dịch toàn bộ đồ thị sang phải $2$ đơn vị và lên trên $1$ đơn vị.',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content:
                'Đồ thị $g(x)$ thu được bằng cách tịnh tiến đồ thị $f(x)$ sang phải $2$ đơn vị và lên trên $1$ đơn vị.',
              isTrue: true,
              explanation:
                'Thay $x \\to x - 2$ là dịch phải $2$ đơn vị; cộng $1$ vào tung độ là dịch lên trên $1$ đơn vị.',
            },
            {
              id: 'st-b',
              label: 'b',
              content:
                'Hàm số $g(x)$ đạt cực đại tại $x = 1$ với giá trị cực đại bằng $4$.',
              isTrue: true,
              explanation:
                'Điểm cực đại $(-1; 3)$ sau tịnh tiến thành $(-1 + 2; 3 + 1) = (1; 4)$.',
            },
            {
              id: 'st-c',
              label: 'c',
              content: 'Hàm số $g(x)$ đạt cực tiểu tại $x = -1$.',
              isTrue: false,
              explanation:
                'Điểm cực tiểu $(1; -1)$ sau tịnh tiến thành $(1 + 2; -1 + 1) = (3; 0)$, tức đạt cực tiểu tại $x = 3$.',
            },
            {
              id: 'st-d',
              label: 'd',
              content:
                'Phương trình $g(x) = 0$ có đúng $2$ nghiệm thực phân biệt.',
              isTrue: true,
              explanation:
                'Hàm bậc ba $g(x)$ có giá trị cực tiểu bằng $0$ (tại $x = 3$) và cực đại bằng $4 > 0$, nên trục hoành $y = 0$ tiếp xúc tại điểm cực tiểu và cắt thêm tại $1$ điểm nữa -> đúng $2$ nghiệm.',
            },
          ],
          mathExplanation:
            'Phép tịnh tiến theo vectơ $\\vec{v} = (2; 1)$ biến cực đại $(-1; 3) \\mapsto (1; 4)$ và cực tiểu $(1; -1) \\mapsto (3; 0)$. Do giá trị cực tiểu của $g(x)$ bằng $0$, phương trình $g(x) = 0$ có đúng $2$ nghiệm phân biệt.',
        },
        {
          id: 'q-1-2-6',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Cho hàm số $f(x) = x^3 - 3x^2 + 2$. Có bao nhiêu giá trị nguyên của tham số $m$ để phương trình $f(|x|) = m$ có đúng $4$ nghiệm thực phân biệt?',
          hint: 'Khảo sát $f(x)$ trên $[0; +\\infty)$ (có $f(0) = 2$ và $f(2) = -2$) rồi lấy đối xứng qua trục $Oy$.',
          acceptedAnswers: ['3'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số giá trị nguyên...',
          unit: 'giá trị',
          mathExplanation:
            'Trên $[0; +\\infty)$, $f\'(x) = 3x^2 - 6x = 0 \\iff x = 0$ hoặc $x = 2$. Hàm giảm từ $f(0) = 2$ xuống $f(2) = -2$ rồi tăng lên $+\\infty$. Lấy đối xứng qua $Oy$ được đồ thị $y = f(|x|)$ hình chữ W với cực đại $(0; 2)$ và hai cực tiểu $(\\pm 2; -2)$. Để đường $y = m$ cắt tại đúng $4$ điểm thì $-2 < m < 2 \\implies m \\in \\{-1; 0; 1\\}$ ($3$ giá trị).',
        },
        {
          id: 'q-1-2-7',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Cho hàm số $y = f(x)$ có đạo hàm $f\'(x) = (x - 1)(x + 2)^2(x - 3)$ với mọi $x \\in \\mathbb{R}$. Số điểm cực trị của hàm số $y = f(x)$ là:',
          hint: 'Chỉ đếm các nghiệm **bội lẻ** của phương trình $f\'(x) = 0$ (nơi đạo hàm đổi dấu).',
          options: [
            { id: 'opt-a', label: 'A', content: '$1$' },
            { id: 'opt-b', label: 'B', content: '$2$' },
            { id: 'opt-c', label: 'C', content: '$3$' },
            { id: 'opt-d', label: 'D', content: '$4$' },
          ],
          correctOptionId: 'opt-b',
          mathExplanation:
            'Phương trình $f\'(x) = 0$ có $x = 1$ (nghiệm đơn), $x = 3$ (nghiệm đơn) và $x = -2$ (nghiệm kép bội 2, không đổi dấu). Do đó hàm số có đúng $2$ điểm cực trị là $x = 1$ và $x = 3$.',
        },
        {
          id: 'q-1-2-8',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Cho hàm số $f(x)$ có đạo hàm $f\'(x) = x(x - 2)$ với mọi $x \\in \\mathbb{R}$. Tìm số điểm cực trị của hàm hợp $g(x) = f(x^2 - 2x)$.',
          hint: 'Tính $g\'(x) = (2x - 2) \\cdot f\'(x^2 - 2x)$ và đếm tổng số nghiệm đơn phân biệt.',
          acceptedAnswers: ['5'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số điểm cực trị...',
          unit: 'điểm',
          mathExplanation:
            'Ta có $g\'(x) = 2(x - 1)(x^2 - 2x)(x^2 - 2x - 2) = 0 \\iff x \\in \\{1;\\; 0;\\; 2;\\; 1 - \\sqrt{3};\\; 1 + \\sqrt{3}\\}$. Cả $5$ nghiệm đều phân biệt và là nghiệm đơn, nên hàm số $g(x)$ có đúng $5$ điểm cực trị.',
        },
        {
          id: 'q-1-2-9',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Cho hàm số $f(x)$ có đạo hàm $f\'(x) = (x + 1)(x - 3)$ với mọi $x \\in \\mathbb{R}$. Xét hàm số $h(x) = f(x^2 - 4x)$, cho biết tính đúng/sai của các khẳng định sau:',
          hint: 'Viết $h\'(x) = 2(x - 2)(x^2 - 4x + 1)(x^2 - 4x - 3)$ rồi lập trục xét dấu qua $5$ nghiệm đơn.',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content: 'Hàm số $h(x)$ có đúng $5$ điểm cực trị.',
              isTrue: true,
              explanation:
                '$h\'(x) = 0$ có $5$ nghiệm đơn phân biệt: $2 - \\sqrt{7} < 2 - \\sqrt{3} < 2 < 2 + \\sqrt{3} < 2 + \\sqrt{7}$.',
            },
            {
              id: 'st-b',
              label: 'b',
              content: 'Điểm $x = 2$ là điểm cực tiểu của hàm số $h(x)$.',
              isTrue: true,
              explanation:
                'Xét dấu $h\'(x)$ từ phải sang trái ($+$ trên $(2 + \\sqrt{7}; +\\infty)$): trên $(2 - \\sqrt{3}; 2)$ mang dấu âm, trên $(2; 2 + \\sqrt{3})$ mang dấu dương -> $x = 2$ là điểm cực tiểu.',
            },
            {
              id: 'st-c',
              label: 'c',
              content: 'Hàm số $h(x)$ đồng biến trên khoảng $(2; 3)$.',
              isTrue: true,
              explanation:
                'Vì $2 + \\sqrt{3} \\approx 3{,}73 > 3$ nên $(2; 3) \\subset (2; 2 + \\sqrt{3})$, nơi $h\'(x) > 0$.',
            },
            {
              id: 'st-d',
              label: 'd',
              content: 'Hàm số $h(x)$ có đúng $3$ điểm cực đại.',
              isTrue: false,
              explanation:
                'Trong $5$ cực trị xen kẽ bắt đầu từ cực tiểu ngoài cùng bên trái, có $3$ điểm cực tiểu và chỉ có $2$ điểm cực đại ($x = 2 \\pm \\sqrt{3}$).',
            },
          ],
          mathExplanation:
            'Ta có $h\'(x) = 2(x - 2)(x^2 - 4x + 1)(x^2 - 4x - 3)$ có hệ số bậc cao nhất dương và $5$ nghiệm đơn sắp tăng dần: $2 - \\sqrt{7},\\; 2 - \\sqrt{3},\\; 2,\\; 2 + \\sqrt{3},\\; 2 + \\sqrt{7}$. Đan dấu từ phải sang trái thu được $3$ điểm cực tiểu (gồm $x = 2$) và $2$ điểm cực đại.',
        },
        {
          id: 'q-1-2-10',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$, đồng biến trên $(-\\infty; -1)$ và $(1; +\\infty)$, nghịch biến trên $(-1; 1)$, biết $f(-1) = 3$, $f(1) = -1$, $\\lim_{x \\to -\\infty} f(x) = -\\infty$ và $\\lim_{x \\to +\\infty} f(x) = +\\infty$. Tìm số nghiệm thực phân biệt của phương trình $f(x^2 - 2x) = 1$.',
          hint: 'Đặt $u = x^2 - 2x = (x - 1)^2 - 1 \\ge -1$. Đếm các nghiệm $u \\ge -1$ của $f(u) = 1$ rồi quy đổi ra số nghiệm $x$.',
          acceptedAnswers: ['4'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số nghiệm...',
          unit: 'nghiệm',
          mathExplanation:
            'Đặt $u = x^2 - 2x \\ge -1$. Trên $[-1; 1]$, $f(u)$ giảm từ $3$ xuống $-1$ nên có $1$ nghiệm $u_1 \\in (-1; 1)$; trên $(1; +\\infty)$, $f(u)$ tăng từ $-1$ lên $+\\infty$ nên có $1$ nghiệm $u_2 \\in (1; +\\infty)$. Vì cả $u_1, u_2 > -1$, phương trình $(x - 1)^2 = u_i + 1 > 0$ cho $2$ nghiệm $x$ ứng với mỗi $u_i$. Tổng cộng có $4$ nghiệm thực phân biệt.',
        },
      ],
    },

    // =========================================================================
    // BÀI 1.3: HÀM SỐ MŨ & LOGARIT
    // =========================================================================
    {
      id: 'lesson-1-3',
      code: 'Bài 1.3',
      trackId: 'track-1-calculus',
      order: 3,
      title: 'Hàm số Mũ & Logarit',
      subtitle:
        'Giải nhanh PT/BPT mũ – logarit bằng SOLVE & TABLE và xử lý gọn bài toán lãi suất – tăng trưởng',
      mode: 'casio',
      difficulty: 'medium',
      xpReward: 160,
      estimatedMinutes: 16,
      tags: ['SOLVE', 'TABLE', 'Lãi kép', 'Tăng trưởng'],
      studyGuide: {
        overview:
          'Mũ & Logarit xuất hiện đều đặn trong đề TSA cả ở dạng phương trình/bất phương trình thuần túy lẫn bài toán thực tế (lãi kép ngân hàng, tăng trưởng vi khuẩn, phân rã phóng xạ). Bạn sẽ thành thạo lệnh SHIFT + CALC (SOLVE) dò nghiệm, TABLE đếm nghiệm nguyên và bộ công thức tăng trưởng mũ.',
        coreFormulas: [
          {
            title: 'Định nghĩa & điều kiện Logarit',
            latex:
              '\\log_a b = c \\iff a^c = b \\qquad (0 < a \\ne 1,\\; b > 0)',
            note: 'Luôn kiểm tra điều kiện biểu thức trong logarit phải **dương hẳn** ($b > 0$) trước khi nhận nghiệm!',
          },
          {
            title: 'Công thức lãi kép ngân hàng',
            latex: 'T_n = A \\cdot (1 + r)^n \\implies n = \\log_{1+r}\\frac{T_n}{A}',
            note: 'Trong đó $A$ là số vốn ban đầu, $r$ là lãi suất mỗi kì hạn, $n$ là số kì hạn.',
          },
          {
            title: 'Mô hình tăng trưởng mũ liên tục',
            latex:
              'N(t) = N_0 \\cdot e^{rt} \\qquad \\text{với } \\frac{N(t_2)}{N(t_1)} = e^{r(t_2 - t_1)}',
            note: 'Mẹo TSA: giữ nguyên cụm $e^{kr}$ thay vì tính xấp xỉ $r$ để tránh sai số làm tròn.',
          },
          {
            title: 'Công thức phân rã phóng xạ (chu kì bán rã T)',
            latex:
              'm(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{t}{T}} = m_0 \\cdot e^{-\\frac{\\ln 2}{T} t}',
            note: 'Phân biệt rõ khối lượng **còn lại** $m(t)$ và khối lượng **đã bị phân rã** $\\Delta m = m_0 - m(t)$.',
          },
        ],
        recognitionTips: {
          whenCasio: [
            'Phương trình mũ/logarit có 1 ẩn (kể cả dạng không cùng cơ số như $3^x + 4^x = 5^x$) -> dùng `SHIFT + CALC` (SOLVE) ra nghiệm trong 5 giây.',
            'Đếm số nghiệm nguyên của bất phương trình mũ – logarit -> nhập vào TABLE với $Step = 1$, đếm các dòng thỏa mãn (tự động loại điểm vi phạm TXĐ báo ERROR).',
            'Tính số kì hạn lãi kép $n = \\log_{1+r}(T/A)$ -> bấm trực tiếp phím `log_□(□)` trên Casio.',
          ],
          whenManual: [
            'Bài toán hỏi tổng/tích các nghiệm của phương trình bậc 2 ẩn phụ $t = a^x$ hoặc $t = \\log_a x$ -> dùng Vi-ét cực nhanh: $x_1 + x_2 = \\log_a(t_1 t_2)$.',
            'Bài toán tăng trưởng cho tỉ số sau $k$ giờ -> nâng lũy thừa cụm $e^{kr}$ cho kết quả chính xác tuyệt đối.',
          ],
          tsaTraps: [
            'Quên đổi chiều bất phương trình khi cơ số $0 < a < 1$ (ví dụ $\\log_{0.5} x > 2 \\iff 0 < x < 0.25$).',
            'Đọc lướt câu hỏi phân rã phóng xạ: đề hỏi lượng **đã phân rã** nhưng thí sinh lại điền lượng **còn lại**!',
            'Trong bài toán lãi kép hỏi "ít nhất bao nhiêu năm để vượt quá", nếu kết quả là $9{,}006$ năm thì phải làm tròn **lên** $10$ năm.',
          ],
        },
        casioWorkflow: [
          {
            step: 1,
            title: 'Nhập phương trình $f(x) - g(x)$ và nhấn SOLVE',
            keys: [
              { label: 'SHIFT', variant: 'shift' },
              { label: 'CALC', variant: 'action' },
            ],
            why: 'Lệnh SOLVE dùng thuật toán Newton-Raphson tìm nghiệm xấp xỉ cực nhanh mà không cần biến đổi cơ số.',
            lcdPreview: 'Solve for x: x = 1',
          },
          {
            step: 2,
            title: 'Nhập giá trị khởi đầu $x_0$ và nhấn `=` hai lần',
            keys: [
              { label: '1', variant: 'number' },
              { label: '=', variant: 'equals' },
              { label: '=', variant: 'equals' },
            ],
            why: 'Nếu phương trình có nhiều nghiệm, nhập nhiều giá trị $x_0$ khác nhau (ví dụ $-5, 0, 5$) hoặc chia cho $(x - x_1)$ để dò nghiệm tiếp theo.',
            lcdPreview: 'x = 2   |   L-R = 0',
          },
          {
            step: 3,
            title: 'Dùng phím `log_□(□)` tính nhanh kì hạn lãi kép',
            keys: [{ label: 'log■', variant: 'function' }],
            why: 'Tránh phải bấm đổi cơ số thủ công, giảm nguy cơ sai dấu ngoặc.',
            lcdPreview: 'log_1.08(2) = 9.00646',
          },
        ],
        workedExamples: [
          {
            title: 'Ví dụ 1: Giải phương trình mũ khác cơ số bằng SOLVE',
            problem: 'Tìm nghiệm thực của phương trình $3^x + 4^x = 5^x$.',
            steps: [
              {
                label: 'Bước 1',
                detail: 'Nhập $3^x + 4^x - 5^x$ ở chế độ COMP.',
                lcdOutput: '3^x+4^x-5^x',
              },
              {
                label: 'Bước 2',
                detail: 'Nhấn `SHIFT` + `CALC` (SOLVE), nhập $x_0 = 1$ rồi nhấn `=`.',
                keys: [
                  { label: 'SHIFT', variant: 'shift' },
                  { label: 'CALC', variant: 'action' },
                  { label: '1', variant: 'number' },
                  { label: '=', variant: 'equals' },
                ],
                lcdOutput: 'x = 2  |  L-R = 0',
              },
            ],
            finalAnswer: '$x = 2$ (nghiệm duy nhất vì vế trái sau khi chia $5^x$ nghịch biến).',
          },
          {
            title: 'Ví dụ 2: Bài toán lãi kép TSA',
            problem:
              'Gửi $100$ triệu đồng lãi suất $8\\%/\\text{năm}$ (lãi kép). Sau ít nhất bao nhiêu năm số tiền vượt $200$ triệu đồng?',
            steps: [
              {
                label: 'Bước 1',
                detail: 'Lập bất phương trình $100 \\cdot (1{,}08)^n > 200 \\iff n > \\log_{1{,}08} 2$.',
              },
              {
                label: 'Bước 2',
                detail: 'Bấm phím `log■` nhập cơ số `1.08`, biểu thức `2`.',
                keys: [
                  { label: 'log■', variant: 'function' },
                  { label: '1.08', variant: 'number' },
                  { label: '▶', variant: 'nav' },
                  { label: '2', variant: 'number' },
                  { label: '=', variant: 'equals' },
                ],
                lcdOutput: '9.00646834',
              },
            ],
            finalAnswer: 'Cần ít nhất $10$ năm (vì sau $9$ năm chỉ đạt $199{,}9$ triệu đồng).',
          },
        ],
      },
      questions: [
        {
          id: 'q-1-3-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt: 'Nghiệm của phương trình $2^{3x - 1} = 16$ là:',
          hint: 'Đưa $16 = 2^4$ hoặc bấm `SHIFT + CALC` (SOLVE) cho $2^{3x - 1} - 16$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$x = 1$' },
            { id: 'opt-b', label: 'B', content: '$x = \\frac{5}{3}$' },
            { id: 'opt-c', label: 'C', content: '$x = 2$' },
            { id: 'opt-d', label: 'D', content: '$x = \\frac{4}{3}$' },
          ],
          correctOptionId: 'opt-b',
          casioModeHint: 'SOLVE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập $2^{3x - 1} - 16$ và bấm SOLVE',
              keys: [
                { label: 'SHIFT', variant: 'shift' },
                { label: 'CALC', variant: 'action' },
                { label: '1', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'x = 1.6666667 (= 5/3)',
              note: 'Bấm `S<=>D` hoặc so sánh $1.6667 = \\frac{5}{3}$.',
            },
          ],
          mathExplanation:
            'Ta có $2^{3x - 1} = 16 = 2^4 \\iff 3x - 1 = 4 \\iff x = \\frac{5}{3}$.',
        },
        {
          id: 'q-1-3-2',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt: 'Nghiệm của phương trình $\\log_3(2x - 1) = 2$ là:',
          hint: 'Dùng định nghĩa $2x - 1 = 3^2 = 9$ hoặc dùng SOLVE.',
          options: [
            { id: 'opt-a', label: 'A', content: '$x = 3$' },
            { id: 'opt-b', label: 'B', content: '$x = 4$' },
            { id: 'opt-c', label: 'C', content: '$x = 5$' },
            { id: 'opt-d', label: 'D', content: '$x = 6$' },
          ],
          correctOptionId: 'opt-c',
          casioModeHint: 'SOLVE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập $\\log_3(2x - 1) - 2$ và bấm SOLVE với $x_0 = 2$',
              keys: [
                { label: 'log■', variant: 'function' },
                { label: 'SHIFT', variant: 'shift' },
                { label: 'CALC', variant: 'action' },
                { label: '2', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'x = 5  |  L-R = 0',
              note: 'Chú ý chọn $x_0 > 0.5$ để biểu thức trong logarit xác định.',
            },
          ],
          mathExplanation:
            'Điều kiện $x > \\frac{1}{2}$. Phương trình $\\iff 2x - 1 = 3^2 = 9 \\iff 2x = 10 \\iff x = 5$ (thỏa mãn điều kiện).',
        },
        {
          id: 'q-1-3-3',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Có bao nhiêu nghiệm nguyên của bất phương trình $\\log_2(x - 1) \\le 3$?',
          hint: 'Đừng quên điều kiện xác định $x - 1 > 0$! Dùng TABLE với $f(x) = \\log_2(x - 1) - 3$, $Step = 1$ để đếm.',
          acceptedAnswers: ['8'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số nghiệm nguyên...',
          unit: 'nghiệm',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập $f(x) = \\log_2(x - 1) - 3$ vào TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'Start:0  End:12  Step:1',
              note: 'Các giá trị $x \\le 1$ báo `ERROR` (tự động loại vì vi phạm điều kiện $x > 1$). Đếm từ $x = 2$ đến $x = 9$ có $8$ nghiệm.',
            },
          ],
          mathExplanation:
            'Điều kiện: $x > 1$. Bất phương trình $\\iff x - 1 \\le 2^3 = 8 \\iff x \\le 9$. Kết hợp điều kiện: $1 < x \\le 9$, các nghiệm nguyên là $\\{2; 3; 4; 5; 6; 7; 8; 9\\}$, gồm $8$ nghiệm.',
        },
        {
          id: 'q-1-3-4',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt: 'Tổng các nghiệm của phương trình $4^x - 5 \\cdot 2^x + 4 = 0$ bằng:',
          hint: 'Đặt $t = 2^x > 0$ rồi giải phương trình bậc 2 bằng `MENU 9 2 2` (hoặc dùng Vi-ét $2^{x_1 + x_2} = 4$).',
          options: [
            { id: 'opt-a', label: 'A', content: '$5$' },
            { id: 'opt-b', label: 'B', content: '$2$' },
            { id: 'opt-c', label: 'C', content: '$4$' },
            { id: 'opt-d', label: 'D', content: '$1$' },
          ],
          correctOptionId: 'opt-b',
          casioModeHint: 'EQN',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Giải phương trình bậc hai $t^2 - 5t + 4 = 0$ ở chế độ EQN',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '9', variant: 'number' },
                { label: '2', variant: 'number' },
                { label: '2', variant: 'number' },
              ],
              screenPreview: 't1 = 4,  t2 = 1',
              note: 'Suy ra $2^x = 4 \\implies x = 2$ và $2^x = 1 \\implies x = 0$. Tổng bằng $2 + 0 = 2$.',
            },
          ],
          mathExplanation:
            'Đặt $t = 2^x > 0$, phương trình thành $t^2 - 5t + 4 = 0 \\iff t = 1$ hoặc $t = 4$, tương ứng $x = 0$ hoặc $x = 2$. Vậy tổng các nghiệm bằng $0 + 2 = 2$.',
        },
        {
          id: 'q-1-3-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt:
            'Cho phương trình $\\log_2^2 x - 3\\log_2 x + 2 = 0$. Xét tính đúng/sai của các khẳng định sau:',
          hint: 'Đặt $t = \\log_2 x$, giải phương trình bậc hai theo $t$ rồi suy ra $x = 2^t$.',
          casioModeHint: 'EQN',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content: 'Điều kiện xác định của phương trình là $x > 0$.',
              isTrue: true,
              explanation: 'Biểu thức $\\log_2 x$ xác định khi và chỉ khi $x > 0$.',
            },
            {
              id: 'st-b',
              label: 'b',
              content: 'Phương trình có hai nghiệm là $x = 1$ và $x = 2$.',
              isTrue: false,
              explanation:
                '$t = \\log_2 x \\in \\{1; 2\\}$ nên $x = 2^1 = 2$ và $x = 2^2 = 4$ (không phải $1$ và $2$).',
            },
            {
              id: 'st-c',
              label: 'c',
              content: 'Tích các nghiệm của phương trình bằng $8$.',
              isTrue: true,
              explanation: 'Tích hai nghiệm là $2 \\cdot 4 = 8$.',
            },
            {
              id: 'st-d',
              label: 'd',
              content: 'Tổng các nghiệm của phương trình bằng $6$.',
              isTrue: true,
              explanation: 'Tổng hai nghiệm là $2 + 4 = 6$.',
            },
          ],
          mathExplanation:
            'Với $x > 0$, đặt $t = \\log_2 x$ ta được $t^2 - 3t + 2 = 0 \\iff t = 1$ hoặc $t = 2$, suy ra $x = 2$ hoặc $x = 4$. Tổng hai nghiệm bằng $6$ và tích bằng $8$.',
        },
        {
          id: 'q-1-3-6',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Ông An gửi tiết kiệm $100$ triệu đồng vào ngân hàng với lãi suất $8\\%/\\text{năm}$ theo thể thức lãi kép (lãi nhập gốc hằng năm). Hỏi sau ít nhất bao nhiêu năm thì số tiền cả gốc lẫn lãi vượt quá $200$ triệu đồng?',
          hint: 'Giải $100 \\cdot (1{,}08)^n > 200 \\iff n > \\log_{1{,}08} 2$ bằng Casio rồi làm tròn lên số nguyên gần nhất.',
          acceptedAnswers: ['10'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số năm...',
          unit: 'năm',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Bấm trực tiếp $\\log_{1.08}(2)$',
              keys: [
                { label: 'log■', variant: 'function' },
                { label: '1', variant: 'number' },
                { label: '.', variant: 'number' },
                { label: '0', variant: 'number' },
                { label: '8', variant: 'number' },
                { label: '▶', variant: 'nav' },
                { label: '2', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'log_1.08(2) = 9.006468',
              note: 'Vì $n > 9{,}006$ nên cần ít nhất $10$ năm (sau $9$ năm chỉ đạt $199{,}9$ triệu đồng).',
            },
          ],
          mathExplanation:
            'Sau $n$ năm, số tiền nhận được là $T_n = 100(1 + 0{,}08)^n$. Yêu cầu $100 \\cdot 1{,}08^n > 200 \\iff 1{,}08^n > 2 \\iff n > \\log_{1{,}08} 2 \\approx 9{,}006$. Vậy cần ít nhất $10$ năm.',
        },
        {
          id: 'q-1-3-7',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt: 'Nghiệm thực của phương trình $3^x + 4^x = 5^x$ là:',
          hint: 'Dùng `SHIFT + CALC` (SOLVE) nhập $3^x + 4^x - 5^x$ để tìm nghiệm ngay lập tức.',
          options: [
            { id: 'opt-a', label: 'A', content: '$x = 1$' },
            { id: 'opt-b', label: 'B', content: '$x = \\frac{3}{2}$' },
            { id: 'opt-c', label: 'C', content: '$x = 2$' },
            { id: 'opt-d', label: 'D', content: '$x = 3$' },
          ],
          correctOptionId: 'opt-c',
          casioModeHint: 'SOLVE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập $3^x + 4^x - 5^x$ và nhấn SHIFT + CALC',
              keys: [
                { label: 'SHIFT', variant: 'shift' },
                { label: 'CALC', variant: 'action' },
                { label: '1', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: 'x = 2  |  L-R = 0',
              note: 'Máy hội tụ chính xác về $x = 2$.',
            },
          ],
          mathExplanation:
            'Chia hai vế cho $5^x > 0$ ta được $\\left(\\frac{3}{5}\\right)^x + \\left(\\frac{4}{5}\\right)^x = 1$. Vế trái là hàm nghịch biến trên $\\mathbb{R}$ nên phương trình có tối đa $1$ nghiệm; thử $x = 2$ thỏa mãn ($3^2 + 4^2 = 5^2$).',
        },
        {
          id: 'q-1-3-8',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Trong phòng thí nghiệm, số lượng vi khuẩn $N(t)$ sau $t$ giờ tuân theo quy luật tăng trưởng mũ $N(t) = N_0 \\cdot e^{rt}$. Biết ban đầu có $100$ vi khuẩn và sau $3$ giờ số lượng tăng lên thành $400$ vi khuẩn. Hỏi sau $6$ giờ (kể từ lúc ban đầu), số lượng vi khuẩn là bao nhiêu?',
          hint: 'Rút $e^{3r} = \\frac{400}{100} = 4$, sau đó tính $N(6) = 100 \\cdot (e^{3r})^2$.',
          acceptedAnswers: ['1600'],
          numericTolerance: 1e-2,
          placeholder: 'Nhập số vi khuẩn...',
          unit: 'vi khuẩn',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính nhanh $100 \\times 4^2$',
              keys: [
                { label: '1', variant: 'number' },
                { label: '0', variant: 'number' },
                { label: '0', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '4', variant: 'number' },
                { label: 'x²', variant: 'function' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: '1600',
              note: 'Cứ sau mỗi $3$ giờ số lượng vi khuẩn tăng gấp $4$ lần, nên sau $6$ giờ tăng gấp $16$ lần.',
            },
          ],
          mathExplanation:
            'Từ $N_0 = 100$ và $N(3) = 100 e^{3r} = 400$ suy ra $e^{3r} = 4$. Vậy $N(6) = 100 e^{6r} = 100 (e^{3r})^2 = 100 \\cdot 4^2 = 1600$ vi khuẩn.',
        },
        {
          id: 'q-1-3-9',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Một chất phóng xạ có khối lượng ban đầu $m_0 = 80\\text{ g}$ phân rã theo công thức $m(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{t}{T}}$, trong đó chu kì bán rã $T = 10$ ngày. Xét tính đúng/sai của các khẳng định sau:',
          hint: 'Chú ý phân biệt khối lượng **còn lại** $m(t)$ với khối lượng **đã bị phân rã** $m_0 - m(t)$.',
          casioModeHint: 'COMP',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content:
                'Sau $10$ ngày, khối lượng chất phóng xạ còn lại là $40\\text{ g}$.',
              isTrue: true,
              explanation:
                '$m(10) = 80 \\cdot \\left(\\frac{1}{2}\\right)^1 = 40\\text{ g}$.',
            },
            {
              id: 'st-b',
              label: 'b',
              content:
                'Sau $30$ ngày, khối lượng chất phóng xạ đã bị phân rã là $10\\text{ g}$.',
              isTrue: false,
              explanation:
                'Sau $30$ ngày, khối lượng **còn lại** là $m(30) = 80 \\cdot \\left(\\frac{1}{2}\\right)^3 = 10\\text{ g}$, còn khối lượng **đã bị phân rã** là $80 - 10 = 70\\text{ g}$.',
            },
            {
              id: 'st-c',
              label: 'c',
              content:
                'Hằng số phân rã $r$ trong công thức $m(t) = m_0 \\cdot e^{-rt}$ bằng $\\frac{\\ln 2}{10}$.',
              isTrue: true,
              explanation:
                'Vì $\\left(\\frac{1}{2}\\right)^{t/10} = e^{-\\frac{\\ln 2}{10} t}$ nên $r = \\frac{\\ln 2}{10}$.',
            },
            {
              id: 'st-d',
              label: 'd',
              content:
                'Sau $20$ ngày, tỉ lệ phần trăm khối lượng còn lại so với ban đầu là $25\\%$.',
              isTrue: true,
              explanation:
                '$\\frac{m(20)}{m_0} = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4} = 25\\%$.',
            },
          ],
          mathExplanation:
            'Sau $k$ chu kì bán rã, khối lượng còn lại là $\\frac{m_0}{2^k}$ và lượng đã phân rã là $m_0\\left(1 - \\frac{1}{2^k}\\right)$. Bẫy kinh điển ở ý b là đánh tráo "còn lại" thành "đã bị phân rã".',
        },
        {
          id: 'q-1-3-10',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Có bao nhiêu giá trị nguyên của $x \\in [-10; 10]$ thỏa mãn bất phương trình $(2^x - 2)\\left(\\log_3(x + 4) - 2\\right) \\le 0$?',
          hint: 'Dùng TABLE (MENU 8) nhập vế trái, quét từ $-5$ đến $10$ với $Step = 1$ và đếm các dòng có $f(x) \\le 0$.',
          acceptedAnswers: ['5'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập số giá trị nguyên...',
          unit: 'giá trị',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập $f(x) = (2^x - 2)(\\log_3(x + 4) - 2)$ vào TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'Start:-5  End:10  Step:1',
              note: 'Các giá trị $x \\le -4$ báo `ERROR` (vi phạm TXĐ $x > -4$). Đọc bảng thấy $x \\in \\{1; 2; 3; 4; 5\\}$ cho $f(x) \\le 0$.',
            },
          ],
          mathExplanation:
            'Điều kiện $x > -4$. Nghiệm của từng nhân tử là $2^x - 2 = 0 \\iff x = 1$ và $\\log_3(x + 4) - 2 = 0 \\iff x = 5$. Vì cả hai nhân tử đều đồng biến nên tích của chúng $\\le 0 \\iff 1 \\le x \\le 5$. Các giá trị nguyên là $\\{1; 2; 3; 4; 5\\}$, gồm $5$ giá trị.',
        },
      ],
    },

    // =========================================================================
    // BÀI 1.4: NGUYÊN HÀM, TÍCH PHÂN & ỨNG DỤNG DIỆN TÍCH / THỂ TÍCH
    // =========================================================================
    {
      id: 'lesson-1-4',
      code: 'Bài 1.4',
      trackId: 'track-1-calculus',
      order: 4,
      title: 'Nguyên hàm, Tích phân & Ứng dụng diện tích/thể tích',
      subtitle:
        'Kỹ thuật tích phân số, lưu biến STO A và quét TABLE phá đảo tích phân chống Casio',
      mode: 'casio',
      difficulty: 'hard',
      xpReward: 200,
      estimatedMinutes: 20,
      tags: ['STO A', 'TABLE', 'Tích phân', 'Diện tích'],
      studyGuide: {
        overview:
          'Tích phân chống Casio dạng $I = m\\ln 2 + n\\ln 3 + p$ là câu hỏi "tủ" của đề thi TSA. Bằng cách bấm tích phân lưu toàn bộ 10 chữ số vào biến `A` (`STO A`) rồi rút một ẩn chạy `TABLE` tìm cặp số nguyên đẹp, bạn có thể giải chính xác mọi câu hỏi tích phân trong dưới 40 giây!',
        coreFormulas: [
          {
            title: 'Diện tích hình phẳng giới hạn bởi hai đồ thị',
            latex: 'S = \\int_a^b |f(x) - g(x)| \\, dx',
            note: 'Nhớ bấm dấu giá trị tuyệt đối `Abs(...)` (`SHIFT` + `(`) để không bao giờ bị sai dấu diện tích!',
          },
          {
            title: 'Thể tích khối tròn xoay quay quanh trục Ox',
            latex: 'V = \\pi \\int_a^b [f(x)]^2 \\, dx',
            note: 'Lỗi hay gặp nhất: quên nhân hệ số $\\pi$ hoặc quên bình phương $f(x)$.',
          },
          {
            title: 'Mẹo rút ẩn tìm bộ nguyên (m, n) từ tích phân A',
            latex:
              'A = m\\ln 2 + n\\ln 3 \\implies m = \\frac{A - n\\ln 3}{\\ln 2}',
            note: 'Nhập $f(x) = \\frac{A - x\\ln 3}{\\ln 2}$ vào TABLE chạy $x \\in [-6; 6]$ với $Step = 1$, dòng nào ra $f(x)$ nguyên đẹp chính là cặp $(n, m)$.',
          },
          {
            title: 'Mẹo mũ hóa cho 3 ẩn nguyên (a, b, c)',
            latex:
              'A = a + b\\ln 2 + c\\ln 3 \\implies e^{A - a} = 2^b \\cdot 3^c',
            note: 'Chạy TABLE hàm $f(x) = e^{A - x}$ để tìm $x = a$ sao cho $f(x)$ là phân số đẹp dạng $\\frac{2^p}{3^q}$.',
          },
        ],
        recognitionTips: {
          whenCasio: [
            'Tích phân xác định có cận cụ thể -> bấm thẳng phím `∫` ở chế độ COMP (nhớ chuyển `RAD` nếu có hàm lượng giác!).',
            'Tích phân chống Casio cho $I = a + b\\ln 2$ hoặc $I = m\\ln 2 + n\\ln 3$ -> dùng combo `STO A` + `TABLE` tìm nghiệm nguyên.',
            'Tính diện tích/thể tích khi đã biết hai cận -> bấm trực tiếp `∫(Abs(f-g))` hoặc `π·∫(f²)`.',
          ],
          whenManual: [
            'Bài toán cho giá trị tích phân hàm ẩn $\\int_a^b f(x) dx = M$ và yêu cầu tính $\\int f(kx) dx$ -> dùng phép đổi biến tuyến tính $u = kx$ nhanh hơn nhiều.',
          ],
          tsaTraps: [
            'Quên chuyển đơn vị góc sang **RAD** khi bấm tích phân chứa $\\sin x, \\cos x$.',
            'Nhầm lẫn khi tính $\\int_a^b [2f(x) + c] dx$: quên nhân hằng số $c$ với độ dài cận $(b - a)$!',
            'Không giữ đầy đủ chữ số của tích phân (chỉ chép tay 2 chữ số thập phân) khiến bảng TABLE không ra số nguyên đẹp -> **bắt buộc dùng `STO A`**.',
          ],
        },
        casioWorkflow: [
          {
            step: 1,
            title: 'Tính tích phân và lưu trọn độ chính xác vào biến A',
            keys: [
              { label: '∫', variant: 'function' },
              { label: '=', variant: 'equals' },
              { label: 'STO', variant: 'action' },
              { label: 'A', variant: 'alpha' },
            ],
            why: 'Lưu vào ô nhớ `A` giữ nguyên 10–15 chữ số thập phân, đảm bảo sai số bằng 0 khi dò nghiệm nguyên.',
            lcdPreview: 'Ans → A = 0.28768207',
          },
          {
            step: 2,
            title: 'Mở TABLE và nhập công thức rút một ẩn theo A',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '8', variant: 'number' },
            ],
            why: 'Biến bài toán 2 ẩn thành hàm 1 biến $f(x)$ để máy tự quét mọi giá trị nguyên trong 1 giây.',
            lcdPreview: 'f(x)=(A-x·ln(3))/ln(2)',
          },
          {
            step: 3,
            title: 'Quét $x \\in [-6; 6]$ với $Step = 1$ và nhặt cặp số nguyên',
            keys: [
              { label: '-', variant: 'operator' },
              { label: '6', variant: 'number' },
              { label: '=', variant: 'equals' },
              { label: '6', variant: 'number' },
              { label: '=', variant: 'equals' },
              { label: '1', variant: 'number' },
              { label: '=', variant: 'equals' },
            ],
            why: 'Các đề TSA thường chọn hệ số nguyên nhỏ trong $[-6; 6]$; chỉ duy nhất 1 dòng cho ra số nguyên chính xác.',
            lcdPreview: 'x=-1 → f(x)=2',
          },
        ],
        workedExamples: [
          {
            title: 'Ví dụ 1: Tích phân chống Casio 2 ẩn bằng STO A + TABLE',
            problem:
              'Biết $I = \\int_1^2 \\frac{1}{x(x + 1)} \\, dx = a\\ln 2 + b\\ln 3$ với $a, b \\in \\mathbb{Z}$. Tính $T = 2a - b$.',
            steps: [
              {
                label: 'Bước 1',
                detail: 'Bấm tích phân $I$ ở chế độ COMP rồi nhấn `STO` -> `A`.',
                keys: [
                  { label: '∫', variant: 'function' },
                  { label: 'STO', variant: 'action' },
                  { label: 'A', variant: 'alpha' },
                ],
                lcdOutput: 'A = 0.2876820725',
              },
              {
                label: 'Bước 2',
                detail: 'Vào `MENU 8`, rút $a = \\frac{A - b\\ln 3}{\\ln 2}$, nhập $f(x) = \\frac{A - x\\ln 3}{\\ln 2}$, chạy `Start = -5`, `End = 5`, `Step = 1`.',
                lcdOutput: 'x=-1 → f(-1)=2',
              },
              {
                label: 'Bước 3',
                detail: 'Đọc ngay $b = -1, a = 2 \\implies T = 2(2) - (-1) = 5$.',
              },
            ],
            finalAnswer: '$T = 5$',
          },
          {
            title: 'Ví dụ 2: Bài toán chuyển động chậm dần đều (ứng dụng tích phân)',
            problem:
              'Ô tô đang chạy $20\\text{ m/s}$ thì đạp phanh, vận tốc giảm theo $v(t) = 20 - 4t\\text{ (m/s)}$. Tính quãng đường ô tô đi được từ lúc phanh đến khi dừng hẳn.',
            steps: [
              {
                label: 'Bước 1',
                detail: 'Tìm thời điểm dừng hẳn: $v(t) = 0 \\iff 20 - 4t = 0 \\iff t = 5\\text{ s}$.',
              },
              {
                label: 'Bước 2',
                detail: 'Bấm tích phân quãng đường $s = \\int_0^5 (20 - 4x)\\,dx$.',
                keys: [
                  { label: '∫', variant: 'function' },
                  { label: '=', variant: 'equals' },
                ],
                lcdOutput: '50',
              },
            ],
            finalAnswer: 'Quãng đường đi được là $50\\text{ m}$.',
          },
        ],
      },
      questions: [
        {
          id: 'q-1-4-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt: 'Giá trị của tích phân $I = \\int_0^2 (3x^2 - 2x + 1) \\, dx$ bằng:',
          hint: 'Bấm trực tiếp phím tích phân `∫` ở chế độ COMP.',
          options: [
            { id: 'opt-a', label: 'A', content: '$4$' },
            { id: 'opt-b', label: 'B', content: '$6$' },
            { id: 'opt-c', label: 'C', content: '$8$' },
            { id: 'opt-d', label: 'D', content: '$10$' },
          ],
          correctOptionId: 'opt-b',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Bấm trực tiếp tích phân $\\int_0^2 (3x^2 - 2x + 1) dx$',
              keys: [
                { label: '∫', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: 'x', variant: 'alpha' },
                { label: 'x²', variant: 'function' },
                { label: '-', variant: 'operator' },
                { label: '2', variant: 'number' },
                { label: 'x', variant: 'alpha' },
                { label: '+', variant: 'operator' },
                { label: '1', variant: 'number' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: '∫(3x²-2x+1, 0, 2) = 6',
              note: 'Nhập hàm, cận dưới $0$, cận trên $2$ rồi bấm `=` ra ngay $6$.',
            },
          ],
          mathExplanation:
            'Ta có $I = \\Big[x^3 - x^2 + x\\Big]_0^2 = (8 - 4 + 2) - 0 = 6$.',
        },
        {
          id: 'q-1-4-2',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Diện tích hình phẳng giới hạn bởi đồ thị $y = x^2 - 2x$, trục hoành $y = 0$ và hai đường thẳng $x = 0,\\; x = 2$ bằng:',
          hint: 'Bấm tích phân $S = \\int_0^2 |x^2 - 2x| \\, dx$ bằng phím `Abs` (`SHIFT` + `(`).',
          options: [
            { id: 'opt-a', label: 'A', content: '$\\frac{4}{3}$' },
            { id: 'opt-b', label: 'B', content: '$-\\frac{4}{3}$' },
            { id: 'opt-c', label: 'C', content: '$\\frac{8}{3}$' },
            { id: 'opt-d', label: 'D', content: '$2$' },
          ],
          correctOptionId: 'opt-a',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Bấm $\\int_0^2 |x^2 - 2x| \\, dx$',
              keys: [
                { label: '∫', variant: 'function' },
                { label: 'SHIFT', variant: 'shift' },
                { label: '(', variant: 'function' },
                { label: 'x', variant: 'alpha' },
                { label: 'x²', variant: 'function' },
                { label: '-', variant: 'operator' },
                { label: '2', variant: 'number' },
                { label: 'x', variant: 'alpha' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: '1.3333333 (= 4/3)',
              note: 'Diện tích luôn dương; bấm `S<=>D` đổi $1.333333$ thành $\\frac{4}{3}$.',
            },
          ],
          mathExplanation:
            'Trên $[0; 2]$ ta có $x^2 - 2x \\le 0$, do đó $S = \\int_0^2 |x^2 - 2x| \\, dx = \\int_0^2 (2x - x^2) \\, dx = \\Big[x^2 - \\frac{x^3}{3}\\Big]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$.',
        },
        {
          id: 'q-1-4-3',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi $y = \\sqrt{x}$, trục $Ox$, $x = 0$ và $x = 4$ quanh trục $Ox$ có dạng $k\\pi$. Tìm giá trị của $k$.',
          hint: 'Áp dụng công thức $V = \\pi \\int_0^4 (\\sqrt{x})^2 \\, dx = \\pi \\int_0^4 x \\, dx$.',
          acceptedAnswers: ['8', '8.0'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập giá trị k...',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Bấm tích phân $k = \\int_0^4 (\\sqrt{x})^2 dx$',
              keys: [
                { label: '∫', variant: 'function' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: '∫(x, 0, 4) = 8',
              note: 'Bỏ $\\pi$ ra ngoài để đọc trực tiếp hệ số $k = 8$.',
            },
          ],
          mathExplanation:
            'Ta có $V = \\pi \\int_0^4 (\\sqrt{x})^2 \\, dx = \\pi \\int_0^4 x \\, dx = \\pi \\Big[\\frac{x^2}{2}\\Big]_0^4 = 8\\pi$. Vậy $k = 8$.',
        },
        {
          id: 'q-1-4-4',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Biết $\\int_0^1 \\frac{2x + 3}{x + 1} \\, dx = a + b\\ln 2$ với $a, b \\in \\mathbb{Z}$. Tính giá trị của $S = a + b$.',
          hint: 'Lưu tích phân vào `A` (`STO A`), rồi chạy TABLE $f(x) = A - x\\ln 2$ với $x = b \\in [-5; 5]$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$2$' },
            { id: 'opt-b', label: 'B', content: '$3$' },
            { id: 'opt-c', label: 'C', content: '$4$' },
            { id: 'opt-d', label: 'D', content: '$5$' },
          ],
          correctOptionId: 'opt-b',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính tích phân và lưu STO A',
              keys: [
                { label: '∫', variant: 'function' },
                { label: 'STO', variant: 'action' },
                { label: 'A', variant: 'alpha' },
              ],
              screenPreview: 'A = 2.69314718',
              note: 'Lưu vào biến `A` giữ trọn độ chính xác.',
            },
            {
              stepNumber: 2,
              title: 'Quét $f(x) = A - x\\ln(2)$ trong TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'x=1 → f(1)=2',
              note: 'Thu được $b = 1, a = 2 \\implies S = a + b = 3$.',
            },
          ],
          mathExplanation:
            'Tách $\\frac{2x + 3}{x + 1} = 2 + \\frac{1}{x + 1}$, suy ra $I = \\Big[2x + \\ln(x + 1)\\Big]_0^1 = 2 + \\ln 2$. Vậy $a = 2, b = 1 \\implies S = 3$.',
        },
        {
          id: 'q-1-4-5',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Biết $I = \\int_1^2 \\frac{1}{x(x + 1)} \\, dx = a\\ln 2 + b\\ln 3$ với $a, b \\in \\mathbb{Z}$. Tính giá trị biểu thức $T = 2a - b$.',
          hint: 'Lưu $I$ vào `A`, rồi quét TABLE hàm $f(x) = \\frac{A - x\\ln 3}{\\ln 2}$ trên $[-5; 5]$ với $Step = 1$.',
          acceptedAnswers: ['5'],
          numericTolerance: 1e-3,
          placeholder: 'Nhập giá trị T...',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính $I$ và lưu STO A, sau đó chạy TABLE $f(x) = \\frac{A - x\\ln 3}{\\ln 2}$',
              keys: [
                { label: '∫', variant: 'function' },
                { label: 'STO', variant: 'action' },
                { label: 'A', variant: 'alpha' },
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'x=-1 → f(-1)=2',
              note: 'Đọc được $b = -1, a = 2 \\implies T = 2(2) - (-1) = 5$.',
            },
          ],
          mathExplanation:
            'Phân tích $\\frac{1}{x(x + 1)} = \\frac{1}{x} - \\frac{1}{x + 1} \\implies I = \\Big[\\ln\\left|\\frac{x}{x + 1}\\right|\\Big]_1^2 = \\ln\\frac{2}{3} - \\ln\\frac{1}{2} = 2\\ln 2 - \\ln 3$. Vậy $a = 2, b = -1 \\implies T = 5$.',
        },
        {
          id: 'q-1-4-6',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Diện tích hình phẳng giới hạn bởi hai đồ thị $y = x^2$ và $y = 3x$ bằng:',
          hint: 'Giải phương trình hoành độ giao điểm $x^2 = 3x \\iff x = 0, x = 3$ rồi bấm $\\int_0^3 |x^2 - 3x| \\, dx$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$\\frac{3}{2}$' },
            { id: 'opt-b', label: 'B', content: '$3$' },
            { id: 'opt-c', label: 'C', content: '$\\frac{9}{2}$' },
            { id: 'opt-d', label: 'D', content: '$9$' },
          ],
          correctOptionId: 'opt-c',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tìm giao điểm $x = 0, x = 3$ và bấm $\\int_0^3 |x^2 - 3x| dx$',
              keys: [
                { label: '∫', variant: 'function' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: '4.5 (= 9/2)',
              note: 'Bấm `S<=>D` đổi $4.5$ thành phân số $\\frac{9}{2}$.',
            },
          ],
          mathExplanation:
            'Phương trình hoành độ giao điểm $x^2 - 3x = 0 \\iff x = 0$ hoặc $x = 3$. Diện tích $S = \\int_0^3 (3x - x^2) \\, dx = \\Big[\\frac{3x^2}{2} - \\frac{x^3}{3}\\Big]_0^3 = \\frac{27}{2} - 9 = \\frac{9}{2}$.',
        },
        {
          id: 'q-1-4-7',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Cho tích phân $I = \\int_0^1 \\frac{3x + 2}{x + 2} \\, dx = a + b\\ln 2 + c\\ln 3$ với $a, b, c \\in \\mathbb{Z}$. Xét tính đúng/sai của các khẳng định sau:',
          hint: 'Tính $I$ lưu vào `A`, sau đó dùng mẹo mũ hóa $f(x) = e^{A - x}$ trong TABLE để tìm $a$ nguyên cho phân số đẹp $2^b \\cdot 3^c$.',
          casioModeHint: 'TABLE',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content: 'Giá trị xấp xỉ của $I$ lớn hơn $1{,}3$.',
              isTrue: true,
              explanation: 'Bấm máy được $I \\approx 1{,}3781 > 1{,}3$.',
            },
            {
              id: 'st-b',
              label: 'b',
              content: 'Giá trị của $a$ bằng $3$.',
              isTrue: true,
              explanation:
                'Chia đa thức $\\frac{3x + 2}{x + 2} = 3 - \\frac{4}{x + 2}$ cho phần nguyên $a = 3$.',
            },
            {
              id: 'st-c',
              label: 'c',
              content: 'Hai số nguyên $b$ và $c$ trái dấu nhau.',
              isTrue: true,
              explanation: 'Ta có $b = 4 > 0$ và $c = -4 < 0$ nên chúng trái dấu.',
            },
            {
              id: 'st-d',
              label: 'd',
              content: 'Tổng $a + b + c = 11$.',
              isTrue: false,
              explanation: 'Tổng đúng là $a + b + c = 3 + 4 + (-4) = 3 \\ne 11$.',
            },
          ],
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Lưu $I$ vào biến A và quét $f(x) = e^{A - x}$ trong TABLE',
              keys: [
                { label: '∫', variant: 'function' },
                { label: 'STO', variant: 'action' },
                { label: 'A', variant: 'alpha' },
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'x=3 → f(3)=0.19753 = 16/81 = 2⁴·3⁻⁴',
              note: 'Đọc ngay bộ số nguyên $a = 3, b = 4, c = -4$.',
            },
          ],
          mathExplanation:
            'Ta có $\\frac{3x + 2}{x + 2} = 3 - \\frac{4}{x + 2}$, nên $I = \\Big[3x - 4\\ln(x + 2)\\Big]_0^1 = (3 - 4\\ln 3) - (0 - 4\\ln 2) = 3 + 4\\ln 2 - 4\\ln 3$. Suy ra $a = 3, b = 4, c = -4$ và $a + b + c = 3$.',
        },
        {
          id: 'q-1-4-8',
          type: 'multiple-choice',
          difficulty: 'hard',
          prompt:
            'Cho tích phân $I = \\int_1^2 \\frac{x + 2}{x^2 + x} \\, dx = m\\ln 2 + n\\ln 3$ với $m, n \\in \\mathbb{Z}$. Giá trị của $m^2 + n^2$ bằng:',
          hint: 'Lưu $I$ vào `A`, rồi quét TABLE hàm $f(x) = \\frac{A - x\\ln 3}{\\ln 2}$ với $x = n \\in [-5; 5]$.',
          options: [
            { id: 'opt-a', label: 'A', content: '$5$' },
            { id: 'opt-b', label: 'B', content: '$10$' },
            { id: 'opt-c', label: 'C', content: '$13$' },
            { id: 'opt-d', label: 'D', content: '$8$' },
          ],
          correctOptionId: 'opt-b',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Lưu $I$ vào biến A rồi quét TABLE $f(x) = \\frac{A - x\\ln 3}{\\ln 2}$',
              keys: [
                { label: '∫', variant: 'function' },
                { label: 'STO', variant: 'action' },
                { label: 'A', variant: 'alpha' },
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
              ],
              screenPreview: 'x=-1 → f(-1)=3',
              note: 'Suy ra $n = -1, m = 3 \\implies m^2 + n^2 = 9 + 1 = 10$.',
            },
          ],
          mathExplanation:
            'Phân tích $\\frac{x + 2}{x(x + 1)} = \\frac{2}{x} - \\frac{1}{x + 1}$. Do đó $I = \\Big[2\\ln x - \\ln(x + 1)\\Big]_1^2 = (2\\ln 2 - \\ln 3) - (0 - \\ln 2) = 3\\ln 2 - \\ln 3$. Vậy $m = 3, n = -1 \\implies m^2 + n^2 = 10$.',
        },
        {
          id: 'q-1-4-9',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Một ô tô đang chạy với vận tốc $20\\text{ m/s}$ thì người lái đạp phanh; từ thời điểm đó, ô tô chuyển động chậm dần đều với vận tốc $v(t) = 20 - 4t\\text{ (m/s)}$ ($t$ tính bằng giây). Hỏi từ lúc đạp phanh đến khi dừng hẳn, ô tô còn di chuyển bao nhiêu mét?',
          hint: 'Tìm thời điểm dừng $v(t) = 0 \\implies t = 5\\text{ s}$, sau đó tính quãng đường $s = \\int_0^5 (20 - 4t) \\, dt$.',
          acceptedAnswers: ['50', '50.0'],
          numericTolerance: 1e-2,
          placeholder: 'Nhập quãng đường...',
          unit: 'm',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Bấm tích phân $s = \\int_0^5 (20 - 4x) \\, dx$',
              keys: [
                { label: '∫', variant: 'function' },
                { label: '=', variant: 'equals' },
              ],
              screenPreview: '∫(20-4x, 0, 5) = 50',
              note: 'Ô tô dừng sau $t = \\frac{20}{4} = 5\\text{ s}$ và đi thêm đúng $50\\text{ m}$.',
            },
          ],
          mathExplanation:
            'Ô tô dừng hẳn khi $v(t) = 20 - 4t = 0 \\iff t = 5\\text{ (s)}$. Quãng đường đi được là $s = \\int_0^5 (20 - 4t) \\, dt = \\Big[20t - 2t^2\\Big]_0^5 = 100 - 50 = 50\\text{ m}$.',
        },
        {
          id: 'q-1-4-10',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $\\int_0^2 f(x) \\, dx = 6$ và $\\int_2^5 f(x) \\, dx = -2$. Xét tính đúng/sai của các khẳng định sau:',
          hint: 'Áp dụng tính chất cộng cận, tính chất tuyến tính (chú ý tích phân của hằng số) và đổi biến $u = 2x$.',
          casioModeHint: 'COMP',
          statements: [
            {
              id: 'st-a',
              label: 'a',
              content: '$\\int_0^5 f(x) \\, dx = 4$.',
              isTrue: true,
              explanation:
                '$\\int_0^5 f(x) dx = \\int_0^2 f(x) dx + \\int_2^5 f(x) dx = 6 + (-2) = 4$.',
            },
            {
              id: 'st-b',
              label: 'b',
              content: '$\\int_0^2 [2f(x) + 3] \\, dx = 15$.',
              isTrue: false,
              explanation:
                'Ta có $2\\int_0^2 f(x) dx + \\int_0^2 3 \\, dx = 2(6) + 3(2 - 0) = 18 \\ne 15$.',
            },
            {
              id: 'st-c',
              label: 'c',
              content: '$\\int_0^1 f(2x) \\, dx = 3$.',
              isTrue: true,
              explanation:
                'Đặt $u = 2x \\implies dx = \\frac{du}{2}$, đổi cận $0 \\to 0, 1 \\to 2$: $\\frac{1}{2}\\int_0^2 f(u) du = \\frac{1}{2} \\cdot 6 = 3$.',
            },
            {
              id: 'st-d',
              label: 'd',
              content: '$\\int_5^2 f(x) \\, dx = 2$.',
              isTrue: true,
              explanation:
                'Đổi hai cận làm đổi dấu tích phân: $\\int_5^2 f(x) dx = -\\int_2^5 f(x) dx = -(-2) = 2$.',
            },
          ],
          mathExplanation:
            'Các tính chất cơ bản của tích phân: cộng cận ($6 - 2 = 4$), tuyến tính ($\\int_0^2 3dx = 6$ nên tổng là $18$, không phải $15$), đổi biến tuyến tính $\\int_a^b f(kx)dx = \\frac{1}{k}\\int_{ka}^{kb} f(u)du$, và đổi cận đổi dấu.',
        },
      ],
    },
  ],
};
