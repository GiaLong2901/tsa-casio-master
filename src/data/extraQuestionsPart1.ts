import type { CasioKeyToken, CasioKeyVariant, Question } from '../types/curriculum';

const k = (label: string, variant: CasioKeyVariant = 'text'): CasioKeyToken => ({
  label,
  variant,
});

/**
 * 45 câu hỏi mở rộng cho Chặng 1 – Chặng 3 (5 câu / bài × 9 bài)
 * Nâng tổng số câu mỗi bài từ 10 lên 15 câu (Medium -> Hard -> TSA Challenge)
 */
export const EXTRA_QUESTIONS_PART1: Record<string, Question[]> = {
  // ===========================================================================
  // BÀI 1.1: CASIO fx-580VN X NỀN TẢNG (PHÂN SỐ 2 TẦNG, STO, CALC, S<=>D)
  // ===========================================================================
  'lesson-1-1': [
    {
      id: 'q-1-1-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'number-logic',
      prompt:
        'Tính giá trị chính xác dưới dạng phân số tối giản của liên phân số sau: $$A = 1 + \\dfrac{1}{2 + \\dfrac{1}{3 + \\dfrac{1}{4}}}$$',
      hint: 'Nhập từng tầng phân số bằng phím a/b và dùng mũi tên ▼ để đi sâu xuống từng tầng mẫu số.',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{43}{30}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{30}{43}$' },
        { id: 'c', label: 'C', content: '$\\dfrac{37}{30}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{41}{30}$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập tầng phân số thứ nhất và thứ hai',
          keys: [
            k('1', 'number'),
            k('+', 'operator'),
            k('a/b', 'function'),
            k('1', 'number'),
            k('▼', 'nav'),
            k('2', 'number'),
            k('+', 'operator'),
            k('a/b', 'function'),
            k('1', 'number'),
            k('▼', 'nav'),
          ],
          screenPreview: '1 + 1/(2 + 1/□)',
          note: 'Mỗi lần bấm a/b rồi ▼, con trỏ sẽ nhảy chính xác xuống mẫu số tầng kế tiếp mà không cần mở ngoặc thủ công.',
        },
        {
          stepNumber: 2,
          title: 'Hoàn tất tầng mẫu cuối cùng và bấm =',
          keys: [
            k('3', 'number'),
            k('+', 'operator'),
            k('a/b', 'function'),
            k('1', 'number'),
            k('▼', 'nav'),
            k('4', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '43/30',
          note: 'Màn hình LCD hiển thị ngay phân số tối giản 43/30, khớp với đáp án A.',
        },
      ],
      mathExplanation:
        'Rút gọn từ dưới lên: $3 + \\frac{1}{4} = \\frac{13}{4} \\Rightarrow 2 + \\frac{4}{13} = \\frac{30}{13} \\Rightarrow A = 1 + \\frac{13}{30} = \\frac{43}{30}$. Chọn **A**.',
      manualSolution:
        'Ta rút gọn liên phân số lần lượt từ tầng dưới cùng lên trên:\n' +
        '- **Bước 1:** $3 + \\dfrac{1}{4} = \\dfrac{12 + 1}{4} = \\dfrac{13}{4}$.\n' +
        '- **Bước 2:** $2 + \\dfrac{1}{\\frac{13}{4}} = 2 + \\dfrac{4}{13} = \\dfrac{26 + 4}{13} = \\dfrac{30}{13}$.\n' +
        '- **Bước 3:** $A = 1 + \\dfrac{1}{\\frac{30}{13}} = 1 + \\dfrac{13}{30} = \\dfrac{43}{30}$.\n' +
        'Vậy đáp án đúng là **A**.',
      commonMistake:
        'Học sinh hay quên bấm phím ▼ để xuống mẫu số trước khi cộng phân số tầng tiếp theo, dẫn đến nhập nhầm thành phép cộng cùng hàng ở tử số.',
    },
    {
      id: 'q-1-1-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'number-logic',
      prompt:
        'Cho hai số thực $a = \\sqrt{7 + 4\\sqrt{3}}$ và $b = \\sqrt{7 - 4\\sqrt{3}}$. Sử dụng chức năng lưu biến `STO`, tính giá trị đúng của biểu thức $P = a^4 + b^4$.',
      hint: 'Lưu a vào biến A (STO A), lưu b vào biến B (STO B), sau đó bấm A^4 + B^4 =.',
      acceptedAnswers: ['194'],
      placeholder: 'Nhập số nguyên (vd: 194)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu giá trị a vào biến nhớ A',
          keys: [
            k('√', 'function'),
            k('7', 'number'),
            k('+', 'operator'),
            k('4', 'number'),
            k('√', 'function'),
            k('3', 'number'),
            k('STO', 'action'),
            k('A', 'alpha'),
          ],
          screenPreview: '√(7+4√3) → A  (2+√3)',
          note: 'fx-580VN X tự động đơn giản căn bậc hai kép thành 2+√3 và lưu trọn vẹn độ chính xác vào biến A.',
        },
        {
          stepNumber: 2,
          title: 'Lưu giá trị b vào biến nhớ B',
          keys: [
            k('√', 'function'),
            k('7', 'number'),
            k('-', 'operator'),
            k('4', 'number'),
            k('√', 'function'),
            k('3', 'number'),
            k('STO', 'action'),
            k('B', 'alpha'),
          ],
          screenPreview: '√(7-4√3) → B  (2-√3)',
          note: 'Tương tự, lưu b vào biến B (không cần bấm ALPHA sau phím STO trên fx-580VN X).',
        },
        {
          stepNumber: 3,
          title: 'Tính biểu thức A⁴ + B⁴',
          keys: [
            k('ALPHA', 'alpha'),
            k('A', 'alpha'),
            k('x■', 'function'),
            k('4', 'number'),
            k('▶', 'nav'),
            k('+', 'operator'),
            k('ALPHA', 'alpha'),
            k('B', 'alpha'),
            k('x■', 'function'),
            k('4', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'A⁴+B⁴ = 194',
          note: 'Nhấn ▶ sau số mũ 4 để hạ con trỏ xuống dòng chính trước khi bấm dấu +. Kết quả ra đúng 194.',
        },
      ],
      mathExplanation:
        'Ta có $a^2 = 7 + 4\\sqrt{3}$ và $b^2 = 7 - 4\\sqrt{3}$. Do đó $P = a^4 + b^4 = (7 + 4\\sqrt{3})^2 + (7 - 4\\sqrt{3})^2 = 2(49 + 48) = 194$.',
      manualSolution:
        'Nhận xét không cần khai căn kép trước mà bình phương trực tiếp:\n' +
        '- **Bước 1:** $a^2 = 7 + 4\\sqrt{3}$ và $b^2 = 7 - 4\\sqrt{3}$.\n' +
        '- **Bước 2:** Tính tổng và tích của $a^2, b^2$:\n' +
        '$$a^2 + b^2 = 14 \\quad ; \\quad a^2 b^2 = (7 + 4\\sqrt{3})(7 - 4\\sqrt{3}) = 49 - 48 = 1.$$\n' +
        '- **Bước 3:** Áp dụng hằng đẳng thức:\n' +
        '$$P = a^4 + b^4 = (a^2 + b^2)^2 - 2a^2 b^2 = 14^2 - 2 \\cdot 1 = 196 - 2 = 194.$$',
      commonMistake:
        'Làm tròn thủ công $a \\approx 3{,}73$ và $b \\approx 0{,}27$ rồi bấm lũy thừa bậc 4 sẽ gây sai số lớn ($3{,}73^4 \\approx 193{,}57$) thay vì dùng STO giữ nguyên giá trị chính xác.',
    },
    {
      id: 'q-1-1-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'number-logic',
      prompt:
        'Chuyển máy sang chế độ Radian (`R`) và lưu $x = \\dfrac{\\pi}{12}$ vào biến `X`. Tính giá trị chính xác của biểu thức: $$Q = \\dfrac{\\sin x + \\cos x}{\\cos x - \\sin x} + \\dfrac{\\cos x - \\sin x}{\\sin x + \\cos x}$$',
      hint: 'Đổi sang Radian bằng SHIFT + MENU -> 2 -> 2, lưu π/12 vào X, nhập Q rồi nhấn =.',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{4\\sqrt{3}}{3}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{2\\sqrt{3}}{3}$' },
        { id: 'c', label: 'C', content: '$2\\sqrt{3}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{4}{3}$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Chuyển đơn vị góc sang Radian (R)',
          keys: [k('SHIFT', 'shift'), k('MENU', 'menu'), k('2', 'number'), k('2', 'number')],
          screenPreview: 'LCD hiển thị chữ [R]',
          note: 'Vì góc x chứa π (đơn vị Radian) nên bắt buộc chuyển sang chế độ R trước khi bấm lượng giác.',
        },
        {
          stepNumber: 2,
          title: 'Nhập biểu thức Q và dùng phím CALC tại X = π/12',
          keys: [
            k('a/b', 'function'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('▼', 'nav'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('▶', 'nav'),
            k('+', 'operator'),
            k('a/b', 'function'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('▼', 'nav'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
          ],
          screenPreview: '(sin(X)+cos(X))/(cos(X)-sin(X)) + ...',
          note: 'Nhớ đóng ngoặc sau mỗi biến X bên trong sin(X) và cos(X).',
        },
        {
          stepNumber: 3,
          title: 'Gán X = π/12 và đối chiếu S<=>D',
          keys: [
            k('CALC', 'action'),
            k('SHIFT', 'shift'),
            k('π', 'function'),
            k('a/b', 'function'),
            k('12', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: '2.309401077  (= 4√3 / 3)',
          note: 'Bấm 4√3/3 rồi nhấn S<=>D để kiểm tra thấy cùng giá trị 2.309401077, chọn A.',
        },
      ],
      mathExplanation:
        'Ta có $\\frac{\\sin x + \\cos x}{\\cos x - \\sin x} = \\frac{1 + \\tan x}{1 - \\tan x} = \\tan\\left(\\frac{\\pi}{4} + x\\right) = \\tan\\frac{\\pi}{3} = \\sqrt{3}$. Do đó $Q = \\sqrt{3} + \\frac{1}{\\sqrt{3}} = \\frac{4\\sqrt{3}}{3}$. Chọn **A**.',
      manualSolution:
        'Chia cả tử và mẫu của phân thức thứ nhất cho $\\cos x \\ne 0$:\n' +
        '- **Bước 1:** $$\\dfrac{\\sin x + \\cos x}{\\cos x - \\sin x} = \\dfrac{1 + \\tan x}{1 - \\tan x} = \\tan\\left(\\dfrac{\\pi}{4} + x\\right).$$\n' +
        '- **Bước 2:** Thay $x = \\dfrac{\\pi}{12}$ ta được $\\tan\\left(\\dfrac{\\pi}{4} + \\dfrac{\\pi}{12}\\right) = \\tan\\dfrac{\\pi}{3} = \\sqrt{3}$.\n' +
        '- **Bước 3:** Phân thức thứ hai là nghịch đảo của phân thức thứ nhất, nên:\n' +
        '$$Q = \\sqrt{3} + \\dfrac{1}{\\sqrt{3}} = \\dfrac{3 + 1}{\\sqrt{3}} = \\dfrac{4\\sqrt{3}}{3}.$$\n' +
        'Vậy đáp án đúng là **A**.',
      commonMistake:
        'Quên chuyển máy tính sang chế độ Radian (`R`) mà vẫn để Độ (`D`), khiến $\\sin(\\pi/12)$ bị tính theo $0{,}2618^\\circ$ và cho kết quả sai xấp xỉ $2{,}00004$.',
    },
    {
      id: 'q-1-1-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'number-logic',
      prompt:
        'Cho số thực $x_0 = \\sqrt[3]{2 + \\sqrt{5}} + \\sqrt[3]{2 - \\sqrt{5}}$ và đa thức $f(x) = x^3 + 3x - 4$. Xét tính đúng sai của các khẳng định sau:',
      hint: 'Nhập x₀ bằng phím căn bậc ba (SHIFT + √) rồi lưu vào biến A (STO A) để kiểm tra nhanh từng mệnh đề.',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Khi bấm máy và lưu $x_0$ vào biến $A$ bằng `STO A`, giá trị chính xác của $x_0$ là $1$.',
          isTrue: true,
          explanation: 'Đặt $u = \\sqrt[3]{2+\\sqrt{5}}, v = \\sqrt[3]{2-\\sqrt{5}} \\Rightarrow u^3 + v^3 = 4, uv = -1 \\Rightarrow x_0^3 = 4 - 3x_0 \\Rightarrow x_0^3 + 3x_0 - 4 = 0 \\Rightarrow x_0 = 1$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Giá trị của đa thức $f(x_0) = x_0^3 + 3x_0 - 4$ bằng $4$.',
          isTrue: false,
          explanation: 'Vì $x_0 = 1$ nên $f(x_0) = 1^3 + 3(1) - 4 = 0 \\ne 4$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Dùng phím `CALC` tính giá trị biểu thức $g(x) = x^5 - 2x^2 + 7$ tại $x = x_0$ thu được kết quả bằng $6$.',
          isTrue: true,
          explanation: 'Thay $x = x_0 = 1$ vào $g(x)$ ta có $g(1) = 1^5 - 2(1)^2 + 7 = 6$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Số $x_0$ là một số vô tỉ lớn hơn $1$.',
          isTrue: false,
          explanation: 'Dù biểu diễn dưới dạng tổng hai căn bậc ba chứa $\\sqrt{5}$, $x_0$ rút gọn đúng bằng số nguyên $1$.',
        },
      ],
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập căn bậc ba và lưu x₀ vào biến A',
          keys: [
            k('SHIFT', 'shift'),
            k('√', 'function'),
            k('2', 'number'),
            k('+', 'operator'),
            k('√', 'function'),
            k('5', 'number'),
            k('▶', 'nav'),
            k('▶', 'nav'),
            k('+', 'operator'),
            k('SHIFT', 'shift'),
            k('√', 'function'),
            k('2', 'number'),
            k('-', 'operator'),
            k('√', 'function'),
            k('5', 'number'),
            k('STO', 'action'),
            k('A', 'alpha'),
          ],
          screenPreview: '1 → A',
          note: 'Nhấn ▶ hai lần sau số 5 để thoát cả căn bậc hai và căn bậc ba trước khi bấm dấu +. Máy trả về chính xác 1.',
        },
        {
          stepNumber: 2,
          title: 'Kiểm tra f(A) và g(A) bằng CALC',
          keys: [
            k('X', 'alpha'),
            k('x⁵', 'function'),
            k('-', 'operator'),
            k('2', 'number'),
            k('X', 'alpha'),
            k('x²', 'function'),
            k('+', 'operator'),
            k('7', 'number'),
            k('CALC', 'action'),
            k('ALPHA', 'alpha'),
            k('A', 'alpha'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'X? A  →  6',
          note: 'Thay trực tiếp biến A vào CALC giúp xác nhận ngay mệnh đề (a), (c) đúng và (b), (d) sai.',
        },
      ],
      mathExplanation:
        'Lập phương hai vế của $x_0$ thu được $x_0^3 + 3x_0 - 4 = 0 \\Leftrightarrow (x_0 - 1)(x_0^2 + x_0 + 4) = 0 \\Leftrightarrow x_0 = 1$. Do đó: (a) Đúng, (b) Sai, (c) Đúng, (d) Sai.',
      manualSolution:
        'Đặt $u = \\sqrt[3]{2 + \\sqrt{5}}$ và $v = \\sqrt[3]{2 - \\sqrt{5}}$, ta có $x_0 = u + v$.\n' +
        '- **Bước 1:** Tính $u^3 + v^3 = (2 + \\sqrt{5}) + (2 - \\sqrt{5}) = 4$ và $uv = \\sqrt[3]{2^2 - (\\sqrt{5})^2} = \\sqrt[3]{-1} = -1$.\n' +
        '- **Bước 2:** Áp dụng hằng đẳng thức $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$:\n' +
        '$$x_0^3 = 4 - 3x_0 \\iff x_0^3 + 3x_0 - 4 = 0 \\iff (x_0 - 1)(x_0^2 + x_0 + 4) = 0.$$\n' +
        '- **Bước 3:** Vì $x_0^2 + x_0 + 4 = \\left(x_0 + \\dfrac{1}{2}\\right)^2 + \\dfrac{15}{4} > 0$, suy ra $x_0 = 1$.\n' +
        'Từ đó: $f(x_0) = 0$, $g(x_0) = 1 - 2 + 7 = 6$, và $x_0$ là số nguyên. Kết luận: **a) Đúng, b) Sai, c) Đúng, d) Sai**.',
      commonMistake:
        'Nhiều thí sinh thấy biểu thức chứa $\\sqrt{5}$ và căn bậc ba liền phán đoán vội $x_0$ là số vô tỉ mà không bấm máy kiểm tra hoặc lập phương rút gọn.',
    },
    {
      id: 'q-1-1-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'number-logic',
      prompt:
        'Cho tỉ lệ vàng $a = \\dfrac{1 + \\sqrt{5}}{2}$ và số liên hợp $b = \\dfrac{1 - \\sqrt{5}}{2}$. Sử dụng biến nhớ `STO` trên Casio fx-580VN X, tính giá trị chính xác của biểu thức $S = a^6 + b^6$.',
      hint: 'Lưu a vào A, b vào B bằng phím STO, sau đó tính A^6 + B^6.',
      acceptedAnswers: ['18'],
      placeholder: 'Nhập số nguyên (vd: 18)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu a vào biến A và b vào biến B',
          keys: [
            k('a/b', 'function'),
            k('1', 'number'),
            k('+', 'operator'),
            k('√', 'function'),
            k('5', 'number'),
            k('▼', 'nav'),
            k('2', 'number'),
            k('STO', 'action'),
            k('A', 'alpha'),
          ],
          screenPreview: '(1+√5)/2 → A',
          note: 'Tương tự, bấm (1-√5)/2 rồi nhấn STO B để lưu b vào biến B.',
        },
        {
          stepNumber: 2,
          title: 'Tính tổng lũy thừa bậc 6: A⁶ + B⁶',
          keys: [
            k('ALPHA', 'alpha'),
            k('A', 'alpha'),
            k('x■', 'function'),
            k('6', 'number'),
            k('▶', 'nav'),
            k('+', 'operator'),
            k('ALPHA', 'alpha'),
            k('B', 'alpha'),
            k('x■', 'function'),
            k('6', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'A⁶+B⁶ = 18',
          note: 'Kết quả hiện chính xác số nguyên 18 không có sai số thập phân.',
        },
      ],
      mathExplanation:
        'Ta có $a + b = 1$ và $ab = -1$. Suy ra $a^3 + b^3 = (a+b)^3 - 3ab(a+b) = 1 - 3(-1)(1) = 4$. Do đó $S = a^6 + b^6 = (a^3 + b^3)^2 - 2(ab)^3 = 4^2 - 2(-1)^3 = 18$.',
      manualSolution:
        'Ta sử dụng tính chất đối xứng của hai nghiệm phương trình $x^2 - x - 1 = 0$:\n' +
        '- **Bước 1:** Tính tổng và tích:\n' +
        '$$a + b = \\dfrac{1+\\sqrt{5}}{2} + \\dfrac{1-\\sqrt{5}}{2} = 1 \\quad ; \\quad ab = \\dfrac{1 - 5}{4} = -1.$$\n' +
        '- **Bước 2:** Tính $a^3 + b^3$:\n' +
        '$$a^3 + b^3 = (a + b)^3 - 3ab(a + b) = 1^3 - 3(-1)(1) = 4.$$\n' +
        '- **Bước 3:** Tính $a^6 + b^6$:\n' +
        '$$S = a^6 + b^6 = (a^3 + b^3)^2 - 2(ab)^3 = 4^2 - 2(-1)^3 = 16 + 2 = 18.$$',
      commonMistake:
        'Tính nhầm dấu ở bước $-2(ab)^3$: vì $ab = -1$ nên $(ab)^3 = -1$, dẫn đến $-2(-1) = +2$ (nhiều bạn ghi nhầm thành $16 - 2 = 14$).',
    },
  ],

  // ===========================================================================
  // BÀI 1.2: PT, HỆ PT, BPT BẰNG MENU 9, SOLVE, TABLE
  // ===========================================================================
  'lesson-1-2': [
    {
      id: 'q-1-2-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Biết bộ ba số $(x; y; z)$ là nghiệm của hệ phương trình bậc nhất ba ẩn sau: $$\\begin{cases} 2x - y + 3z = 9 \\\\ x + 2y - z = 2 \\\\ 3x - y + 2z = 7 \\end{cases}$$ Tính giá trị của biểu thức $T = x^2 + y^2 + z^2$.',
      hint: 'Dùng MENU 9 -> 1 -> 3 để giải nhanh hệ phương trình bậc nhất 3 ẩn.',
      options: [
        { id: 'a', label: 'A', content: '$14$' },
        { id: 'b', label: 'B', content: '$12$' },
        { id: 'c', label: 'C', content: '$16$' },
        { id: 'd', label: 'D', content: '$10$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào chế độ giải hệ phương trình 3 ẩn',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('1', 'number'), k('3', 'number')],
          screenPreview: 'Simul Equation: 3 unknowns',
          note: 'Chọn MENU 9 (Equation/Func) -> 1 (Simul Equation) -> 3 (hệ 3 ẩn x, y, z).',
        },
        {
          stepNumber: 2,
          title: 'Nhập ma trận hệ số từng dòng',
          keys: [
            k('2', 'number'),
            k('=', 'equals'),
            k('-1', 'number'),
            k('=', 'equals'),
            k('3', 'number'),
            k('=', 'equals'),
            k('9', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '2x - 1y + 3z = 9',
          note: 'Nhập tiếp dòng 2 (1, 2, -1, 2) và dòng 3 (3, -1, 2, 7), sau mỗi hệ số bấm =.',
        },
        {
          stepNumber: 3,
          title: 'Đọc nghiệm và tính T',
          keys: [k('=', 'equals'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'x = 1 ; y = 2 ; z = 3',
          note: 'Suy ra T = 1² + 2² + 3² = 1 + 4 + 9 = 14. Chọn A.',
        },
      ],
      mathExplanation:
        'Giải hệ ta được nghiệm duy nhất $(x; y; z) = (1; 2; 3)$. Do đó $T = 1^2 + 2^2 + 3^2 = 14$. Chọn **A**.',
      manualSolution:
        'Ta khử lần lượt các ẩn bằng phương pháp cộng đại số:\n' +
        '- **Bước 1:** Lấy phương trình (3) trừ phương trình (1): $(3x - y + 2z) - (2x - y + 3z) = 7 - 9 \\iff x - z = -2 \\iff z = x + 2$.\n' +
        '- **Bước 2:** Nhân phương trình (1) với $2$ rồi cộng phương trình (2): $(4x - 2y + 6z) + (x + 2y - z) = 18 + 2 \\iff 5x + 5z = 20 \\iff x + z = 4$.\n' +
        '- **Bước 3:** Từ $x + z = 4$ và $z - x = 2$, suy ra $x = 1, z = 3$. Thay vào (2): $1 + 2y - 3 = 2 \\iff y = 2$.\n' +
        'Vậy $T = 1^2 + 2^2 + 3^2 = 14$. Chọn **A**.',
      commonMistake:
        'Khi nhập hệ số vào Casio `MENU 9`, học sinh dễ quên dấu trừ trước $y$ (nhập `1` thay vì `-1`) hoặc nhập sai cột hằng số vế phải.',
    },
    {
      id: 'q-1-2-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Có bao nhiêu giá trị nguyên của $x$ thuộc đoạn $[-5; 5]$ thỏa mãn bất phương trình: $$x^3 - 3x^2 - 4x + 12 \\le 0$$',
      hint: 'Dùng chế độ giải BPT bậc 3 (MENU A -> 3 -> 4) hoặc lập bảng TABLE trên [-5; 5] với Step = 1 để đếm trực tiếp.',
      acceptedAnswers: ['6'],
      placeholder: 'Nhập số nguyên (vd: 6)',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải bất phương trình bậc 3 bằng MENU A',
          keys: [
            k('MENU', 'menu'),
            k('A', 'alpha'),
            k('3', 'number'),
            k('4', 'number'),
          ],
          screenPreview: 'ax³+bx²+cx+d ≤ 0',
          note: 'Trên fx-580VN X, phím (-) màu tím có chữ A là chế độ Inequality (Bất phương trình). Chọn bậc 3 rồi chọn dạng 4 (≤ 0).',
        },
        {
          stepNumber: 2,
          title: 'Nhập hệ số và đọc tập nghiệm',
          keys: [
            k('1', 'number'),
            k('=', 'equals'),
            k('-3', 'number'),
            k('=', 'equals'),
            k('-4', 'number'),
            k('=', 'equals'),
            k('12', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'x ≤ -2 , 2 ≤ x ≤ 3',
          note: 'Giao với đoạn [-5; 5] ta lấy các số nguyên x ∈ {-5, -4, -3, -2, 2, 3}, tổng cộng có 6 nghiệm nguyên.',
        },
      ],
      mathExplanation:
        'Phân tích nhân tử: $(x - 3)(x^2 - 4) \\le 0 \\iff x \\in (-\\infty; -2] \\cup [2; 3]$. Trên đoạn $[-5; 5]$ có $6$ nghiệm nguyên: $-5, -4, -3, -2, 2, 3$.',
      manualSolution:
        'Ta nhóm hạng tử để phân tích đa thức thành nhân tử:\n' +
        '- **Bước 1:** $x^3 - 3x^2 - 4x + 12 = x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4) = (x - 3)(x - 2)(x + 2)$.\n' +
        '- **Bước 2:** Lập bảng xét dấu với 3 nghiệm đơn $-2, 2, 3$ (hệ số bậc cao nhất dương):\n' +
        '$$x^3 - 3x^2 - 4x + 12 \\le 0 \\iff x \\in (-\\infty; -2] \\cup [2; 3].$$\n' +
        '- **Bước 3:** Kết hợp điều kiện $x \\in [-5; 5]$ và $x \\in \\mathbb{Z}$, ta được $x \\in \\{-5; -4; -3; -2; 2; 3\\}$.\n' +
        'Vậy có đúng **6** giá trị nguyên thỏa mãn.',
      commonMistake:
        'Quên lấy dấu bằng tại các đầu mút $x = -2, 2, 3$ (do bất phương trình là $\\le 0$ chứ không phải $< 0$), khiến đếm thiếu còn 3 nghiệm.',
    },
    {
      id: 'q-1-2-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Tính tổng bình phương tất cả các nghiệm thực của phương trình chứa căn thức sau: $$\\sqrt{2x^2 - 3x + 5} = x + 1$$',
      hint: 'Dùng SHIFT + SOLVE với hai giá trị khởi tạo khác nhau (vd X = 0 và X = 5) để dò đủ tất cả các nghiệm.',
      options: [
        { id: 'a', label: 'A', content: '$17$' },
        { id: 'b', label: 'B', content: '$5$' },
        { id: 'c', label: 'C', content: '$16$' },
        { id: 'd', label: 'D', content: '$25$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'SOLVE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập phương trình và dò nghiệm thứ nhất bằng SHIFT SOLVE',
          keys: [
            k('√', 'function'),
            k('2', 'number'),
            k('X', 'alpha'),
            k('x²', 'function'),
            k('-', 'operator'),
            k('3', 'number'),
            k('X', 'alpha'),
            k('+', 'operator'),
            k('5', 'number'),
            k('▶', 'nav'),
            k('ALPHA', 'alpha'),
            k('CALC', 'action'),
            k('X', 'alpha'),
            k('+', 'operator'),
            k('1', 'number'),
            k('SHIFT', 'shift'),
            k('CALC', 'action'),
            k('0', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'X = 1 ; L-R = 0',
          note: 'Bấm ALPHA + CALC để nhập dấu "=" màu đỏ. Khởi tạo X = 0 tìm được nghiệm đầu tiên x₁ = 1.',
        },
        {
          stepNumber: 2,
          title: 'Dò nghiệm thứ hai bằng cách chia nhân tử (X - 1) hoặc khởi tạo X = 10',
          keys: [
            k('SHIFT', 'shift'),
            k('CALC', 'action'),
            k('10', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'X = 4 ; L-R = 0',
          note: 'Tìm được nghiệm thứ hai x₂ = 4. Tổng bình phương các nghiệm là 1² + 4² = 17. Chọn A.',
        },
      ],
      mathExplanation:
        'Điều kiện $x \\ge -1$. Bình phương hai vế: $2x^2 - 3x + 5 = x^2 + 2x + 1 \\iff x^2 - 5x + 4 = 0 \\iff x = 1$ hoặc $x = 4$ (đều thỏa mãn). Tổng bình phương: $1^2 + 4^2 = 17$. Chọn **A**.',
      manualSolution:
        'Ta giải phương trình dạng $\\sqrt{A} = B \\iff \\begin{cases} B \\ge 0 \\\\ A = B^2 \\end{cases}$:\n' +
        '- **Bước 1:** Đặt điều kiện vế phải không âm: $x + 1 \\ge 0 \\iff x \\ge -1$.\n' +
        '- **Bước 2:** Bình phương hai vế:\n' +
        '$$2x^2 - 3x + 5 = (x + 1)^2 \\iff 2x^2 - 3x + 5 = x^2 + 2x + 1 \\iff x^2 - 5x + 4 = 0.$$\n' +
        '- **Bước 3:** Giải phương trình bậc hai thu được $x_1 = 1$ và $x_2 = 4$ (cả hai đều thỏa mãn $x \\ge -1$).\n' +
        'Tổng bình phương các nghiệm là $1^2 + 4^2 = 1 + 16 = 17$. Chọn **A**.',
      commonMistake:
        'Chỉ bấm `SHIFT SOLVE` một lần và dừng lại khi thấy $x = 1$ mà không thử khởi tạo thêm giá trị khác (hoặc chia $(X-1)$) nên bị sót nghiệm $x = 4$.',
    },
    {
      id: 'q-1-2-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Xét phương trình trùng phương $x^4 - 5x^2 + 4 = 0$ (có thể bấm trực tiếp bằng `MENU 9 -> 2 -> 4`). Đánh giá tính đúng sai của các khẳng định sau:',
      hint: 'Đặt t = x² ≥ 0 hoặc giải trực tiếp phương trình bậc 4 trên Casio fx-580VN X.',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Phương trình có đúng $4$ nghiệm thực phân biệt.',
          isTrue: true,
          explanation: 'Phương trình tương đương $(x^2 - 1)(x^2 - 4) = 0 \\iff x \\in \\{-2; -1; 1; 2\\}$, có 4 nghiệm thực phân biệt.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Tổng tất cả các nghiệm của phương trình bằng $5$.',
          isTrue: false,
          explanation: 'Tổng 4 nghiệm là $(-2) + (-1) + 1 + 2 = 0$ (còn $5$ là tổng hai nghiệm theo ẩn phụ $t = x^2$).',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Tích tất cả các nghiệm của phương trình bằng $4$.',
          isTrue: true,
          explanation: 'Tích 4 nghiệm là $(-2)(-1)(1)(2) = 4$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Bất phương trình $x^4 - 5x^2 + 4 < 0$ có đúng $2$ nghiệm nguyên.',
          isTrue: false,
          explanation: 'Tập nghiệm của bất phương trình là $(-2; -1) \\cup (1; 2)$, không chứa bất kỳ số nguyên nào.',
        },
      ],
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải phương trình bậc 4 bằng MENU 9 -> 2 -> 4',
          keys: [
            k('MENU', 'menu'),
            k('9', 'number'),
            k('2', 'number'),
            k('4', 'number'),
          ],
          screenPreview: 'ax⁴+bx³+cx²+dx+e = 0',
          note: 'Chọn Polynomial degree 4 để giải thẳng phương trình trùng phương.',
        },
        {
          stepNumber: 2,
          title: 'Nhập hệ số (nhớ nhập 0 cho x³ và x)',
          keys: [
            k('1', 'number'),
            k('=', 'equals'),
            k('0', 'number'),
            k('=', 'equals'),
            k('-5', 'number'),
            k('=', 'equals'),
            k('0', 'number'),
            k('=', 'equals'),
            k('4', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'x₁=2 ; x₂=1 ; x₃=-1 ; x₄=-2',
          note: 'Từ 4 nghiệm x ∈ {-2, -1, 1, 2}, dễ dàng kiểm chứng (a), (c) đúng và (b), (d) sai.',
        },
      ],
      mathExplanation:
        'Ta có $x^4 - 5x^2 + 4 = (x^2-1)(x^2-4) = 0 \\iff x \\in \\{-2; -1; 1; 2\\}$. Tổng nghiệm bằng $0$, tích nghiệm bằng $4$, và bất phương trình $< 0$ có tập nghiệm $(-2;-1) \\cup (1;2)$ không có nghiệm nguyên.',
      manualSolution:
        'Đặt $t = x^2$ ($t \\ge 0$), phương trình trở thành $t^2 - 5t + 4 = 0 \\iff t = 1$ hoặc $t = 4$.\n' +
        '- Với $t = 1 \\Rightarrow x = \\pm 1$; với $t = 4 \\Rightarrow x = \\pm 2$. Vậy phương trình có $4$ nghiệm thực phân biệt $\\{-2; -1; 1; 2\\}$ (**a Đúng**).\n' +
        '- Tổng các nghiệm: $(-2) + (-1) + 1 + 2 = 0 \\ne 5$ (**b Sai**).\n' +
        '- Tích các nghiệm: $(-2)(-1)(1)(2) = 4$ (**c Đúng**).\n' +
        '- Bất phương trình $x^4 - 5x^2 + 4 < 0 \\iff 1 < x^2 < 4 \\iff x \\in (-2; -1) \\cup (1; 2)$, không có số nguyên nào (**d Sai**).',
      commonMistake:
        'Nhầm lẫn hệ số khi bấm `MENU 9 -> 2 -> 4` (quên nhập số `0` cho hệ số bậc 3 và bậc 1) hoặc nhầm tổng nghiệm của $x$ với tổng nghiệm của $t = x^2$.',
    },
    {
      id: 'q-1-2-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'algebra-prob',
      prompt:
        'Phương trình bậc ba $x^3 - 3x + 1 = 0$ có ba nghiệm thực phân biệt $x_1, x_2, x_3$. Tính giá trị chính xác của biểu thức $P = x_1^2 + x_2^2 + x_3^2$.',
      hint: 'Có thể dùng MENU 9 -> 2 -> 3 lưu 3 nghiệm vào A, B, C rồi tính A² + B² + C², hoặc dùng định lý Vi-ét bậc ba.',
      acceptedAnswers: ['6'],
      placeholder: 'Nhập số nguyên (vd: 6)',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải phương trình bậc 3 và lưu 3 nghiệm vào A, B, C',
          keys: [
            k('MENU', 'menu'),
            k('9', 'number'),
            k('2', 'number'),
            k('3', 'number'),
            k('1', 'number'),
            k('=', 'equals'),
            k('0', 'number'),
            k('=', 'equals'),
            k('-3', 'number'),
            k('=', 'equals'),
            k('1', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'x₁ ≈ 1.532 ; x₂ ≈ 0.347 ; x₃ ≈ -1.879',
          note: 'Tại mỗi màn hình nghiệm x₁, x₂, x₃, lần lượt nhấn STO A, STO B, STO C để cất giữ toàn bộ 15 chữ số.',
        },
        {
          stepNumber: 2,
          title: 'Về MENU 1 và tính A² + B² + C²',
          keys: [
            k('MENU', 'menu'),
            k('1', 'number'),
            k('ALPHA', 'alpha'),
            k('A', 'alpha'),
            k('x²', 'function'),
            k('+', 'operator'),
            k('ALPHA', 'alpha'),
            k('B', 'alpha'),
            k('x²', 'function'),
            k('+', 'operator'),
            k('ALPHA', 'alpha'),
            k('C', 'alpha'),
            k('x²', 'function'),
            k('=', 'equals'),
          ],
          screenPreview: 'A²+B²+C² = 6',
          note: 'Máy tính ra chính xác kết quả bằng 6.',
        },
      ],
      mathExplanation:
        'Theo định lý Vi-ét cho phương trình $x^3 + 0x^2 - 3x + 1 = 0$: $x_1 + x_2 + x_3 = 0$ và $x_1x_2 + x_2x_3 + x_3x_1 = -3$. Suy ra $P = (x_1+x_2+x_3)^2 - 2(x_1x_2 + x_2x_3 + x_3x_1) = 0 - 2(-3) = 6$.',
      manualSolution:
        'Áp dụng định lý Vi-ét cho phương trình bậc ba $ax^3 + bx^2 + cx + d = 0$ với $a = 1, b = 0, c = -3, d = 1$:\n' +
        '- **Bước 1:** Ta có:\n' +
        '$$x_1 + x_2 + x_3 = -\\dfrac{b}{a} = 0 \\quad ; \\quad x_1 x_2 + x_2 x_3 + x_3 x_1 = \\dfrac{c}{a} = -3.$$\n' +
        '- **Bước 2:** Sử dụng hằng đẳng thức bình phương của tổng ba số:\n' +
        '$$P = x_1^2 + x_2^2 + x_3^2 = (x_1 + x_2 + x_3)^2 - 2(x_1 x_2 + x_2 x_3 + x_3 x_1).$$\n' +
        '- **Bước 3:** Thay số:\n' +
        '$$P = 0^2 - 2(-3) = 6.$$',
      commonMistake:
        'Ghi nhầm định lý Vi-ét bậc ba thành $x_1x_2 + x_2x_3 + x_3x_1 = -\\frac{c}{a} = 3$ (nhầm dấu âm dương của hệ số $c/a$), dẫn đến kết quả sai $-6$.',
    },
  ],

  // ===========================================================================
  // BÀI 1.3: SỐ HỌC TSA (FACT, GCD, LCM, CHIA HẾT / ĐỒNG DƯ)
  // ===========================================================================
  'lesson-1-3': [
    {
      id: 'q-1-3-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'number-logic',
      prompt:
        'Sử dụng chức năng phân tích thừa số nguyên tố `FACT` trên Casio fx-580VN X, tìm số ước nguyên dương của số $N = 2520$.',
      hint: 'Nhập 2520 = rồi bấm SHIFT + FACT (phím độ ° \' "), sau đó áp dụng công thức đếm ước (a+1)(b+1)...',
      options: [
        { id: 'a', label: 'A', content: '$48$' },
        { id: 'b', label: 'B', content: '$36$' },
        { id: 'c', label: 'C', content: '$24$' },
        { id: 'd', label: 'D', content: '$40$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Phân tích 2520 ra thừa số nguyên tố bằng FACT',
          keys: [
            k('2520', 'number'),
            k('=', 'equals'),
            k('SHIFT', 'shift'),
            k('° \' "', 'function'),
          ],
          screenPreview: '2³×3²×5×7',
          note: 'Chức năng FACT in màu vàng phía trên phím ° \' ". Máy phân tích ngay 2520 = 2³ · 3² · 5¹ · 7¹.',
        },
        {
          stepNumber: 2,
          title: 'Tính số ước nguyên dương theo các số mũ',
          keys: [
            k('4', 'number'),
            k('×', 'operator'),
            k('3', 'number'),
            k('×', 'operator'),
            k('2', 'number'),
            k('×', 'operator'),
            k('2', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '48',
          note: 'Mỗi số mũ cộng thêm 1 rồi nhân lại: (3+1)(2+1)(1+1)(1+1) = 48. Chọn A.',
        },
      ],
      mathExplanation:
        'Ta có $2520 = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1$. Số ước nguyên dương của $2520$ là $(3+1)(2+1)(1+1)(1+1) = 4 \\cdot 3 \\cdot 2 \\cdot 2 = 48$. Chọn **A**.',
      manualSolution:
        'Phân tích số $N = 2520$ ra thừa số nguyên tố:\n' +
        '- **Bước 1:** $2520 = 252 \\times 10 = (4 \\times 63) \\times (2 \\times 5) = (2^2 \\times 3^2 \\times 7) \\times (2 \\times 5) = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1$.\n' +
        '- **Bước 2:** Nếu $N = p_1^{a_1} p_2^{a_2} \\dots p_k^{a_k}$ thì số ước nguyên dương của $N$ là $(a_1 + 1)(a_2 + 1) \\dots (a_k + 1)$.\n' +
        '- **Bước 3:** Thay số mũ $a_1 = 3, a_2 = 2, a_3 = 1, a_4 = 1$:\n' +
        '$$d(2520) = (3 + 1)(2 + 1)(1 + 1)(1 + 1) = 4 \\times 3 \\times 2 \\times 2 = 48.$$\n' +
        'Chọn **A**.',
      commonMistake:
        'Quên rằng các thừa số nguyên tố viết không có mũ như $5$ và $7$ thực chất có số mũ bằng $1$ (phải nhân thêm $1+1=2$ cho mỗi thừa số đó).',
    },
    {
      id: 'q-1-3-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'number-logic',
      prompt:
        'Sử dụng hai phím hàm `LCM` và `GCD` trên Casio fx-580VN X, tính giá trị của biểu thức: $$K = \\text{LCM}(84, 126) - \\text{GCD}(84, 126)$$',
      hint: 'Bấm ALPHA + ÷ để gọi LCM( và ALPHA + × để gọi GCD(, ngăn cách hai số bằng dấu phẩy SHIFT + ).',
      acceptedAnswers: ['210'],
      placeholder: 'Nhập số nguyên (vd: 210)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập trực tiếp biểu thức LCM(84,126) - GCD(84,126)',
          keys: [
            k('ALPHA', 'alpha'),
            k('÷', 'operator'),
            k('84', 'number'),
            k('SHIFT', 'shift'),
            k(')', 'operator'),
            k('126', 'number'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('ALPHA', 'alpha'),
            k('×', 'operator'),
            k('84', 'number'),
            k('SHIFT', 'shift'),
            k(')', 'operator'),
            k('126', 'number'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: 'LCM(84,126)-GCD(84,126) = 210',
          note: 'Dấu phẩy "," được nhập bằng tổ hợp SHIFT + ). Máy tính trả thẳng kết quả 210.',
        },
      ],
      mathExplanation:
        'Ta có $84 = 2^2 \\cdot 3 \\cdot 7$ và $126 = 2 \\cdot 3^2 \\cdot 7$. Suy ra $\\text{GCD}(84, 126) = 42$ và $\\text{LCM}(84, 126) = 252$. Do đó $K = 252 - 42 = 210$.',
      manualSolution:
        'Phân tích hai số ra thừa số nguyên tố:\n' +
        '- **Bước 1:** $84 = 2^2 \\cdot 3^1 \\cdot 7^1$ và $126 = 2^1 \\cdot 3^2 \\cdot 7^1$.\n' +
        '- **Bước 2:** Ước chung lớn nhất lấy số mũ nhỏ nhất của các thừa số chung:\n' +
        '$$\\text{GCD}(84, 126) = 2^1 \\cdot 3^1 \\cdot 7^1 = 42.$$\n' +
        '- **Bước 3:** Bội chung nhỏ nhất lấy số mũ lớn nhất của tất cả các thừa số:\n' +
        '$$\\text{LCM}(84, 126) = 2^2 \\cdot 3^2 \\cdot 7^1 = 252.$$\n' +
        'Vậy $K = 252 - 42 = 210$.',
      commonMistake:
        'Nhầm phím dấu chấm thập phân `.` với dấu phẩy `,` (`SHIFT + )`) bên trong hàm `GCD` và `LCM`, dẫn đến lỗi `Syntax ERROR`.',
    },
    {
      id: 'q-1-3-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'number-logic',
      prompt: 'Tìm chữ số tận cùng (tức số dư khi chia cho $10$) của lũy thừa $7^{2026}$.',
      hint: 'Kiểm tra chu kỳ chữ số tận cùng của 7^1, 7^2, 7^3, 7^4 bằng TABLE hoặc tính tay, rồi lấy 2026 chia cho chu kỳ đó bằng phép chia có dư ÷R.',
      options: [
        { id: 'a', label: 'A', content: '$1$' },
        { id: 'b', label: 'B', content: '$3$' },
        { id: 'c', label: 'C', content: '$7$' },
        { id: 'd', label: 'D', content: '$9$' },
      ],
      correctOptionId: 'd',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra chu kỳ tận cùng của 7ⁿ',
          keys: [
            k('7', 'number'),
            k('x■', 'function'),
            k('4', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '7⁴ = 2401  (tận cùng 1)',
          note: 'Ta thấy 7¹=7, 7²=49 (9), 7³=343 (3), 7⁴=2401 (1). Chu kỳ chữ số tận cùng có độ dài bằng 4.',
        },
        {
          stepNumber: 2,
          title: 'Dùng phép chia có dư ÷R (ALPHA + nút phân số hoặc phím ÷R) lấy 2026 chia 4',
          keys: [
            k('2026', 'number'),
            k('ALPHA', 'alpha'),
            k('÷R', 'function'),
            k('4', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '506, R=2',
          note: 'Số dư là R = 2 nên chữ số tận cùng của 7²⁰²⁶ trùng với chữ số tận cùng của 7² = 49, tức là 9. Chọn D.',
        },
      ],
      mathExplanation:
        'Vì $7^4 = 2401 \\equiv 1 \\pmod{10}$ và $2026 = 4 \\cdot 506 + 2$, ta có $7^{2026} = (7^4)^{506} \\cdot 7^2 \\equiv 1^{506} \\cdot 49 \\equiv 9 \\pmod{10}$. Chọn **D**.',
      manualSolution:
        'Ta xét đồng dư theo modulo $10$:\n' +
        '- **Bước 1:** Tính các lũy thừa nhỏ của $7$ theo modulo $10$: $7^1 \\equiv 7$, $7^2 = 49 \\equiv 9$, $7^3 \\equiv 63 \\equiv 3$, $7^4 \\equiv 21 \\equiv 1 \\pmod{10}$.\n' +
        '- **Bước 2:** Chia số mũ $2026$ cho chu kỳ $4$: $2026 = 4 \\times 506 + 2$.\n' +
        '- **Bước 3:** Suy ra:\n' +
        '$$7^{2026} = (7^4)^{506} \\cdot 7^2 \\equiv 1^{506} \\cdot 9 = 9 \\pmod{10}.$$\n' +
        'Vậy chữ số tận cùng của $7^{2026}$ là $9$. Chọn **D**.',
      commonMistake:
        'Bấm trực tiếp $7^{2026}$ vào Casio sẽ báo `Math ERROR` (tràn bộ nhớ vì vượt $10^{99}$); cần giảm số mũ theo chu kỳ đồng dư trước.',
    },
    {
      id: 'q-1-3-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'number-logic',
      prompt:
        'Xét số tự nhiên $M = 1800$. Sử dụng phím `FACT` trên Casio fx-580VN X và các công thức đếm ước, đánh giá tính đúng sai của các khẳng định sau:',
      hint: 'Phân tích 1800 = 2³ · 3² · 5² bằng SHIFT + FACT rồi phân loại ước theo số mũ của 2 và 5.',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Phân tích ra thừa số nguyên tố của $1800$ là $2^3 \\cdot 3^2 \\cdot 5^2$.',
          isTrue: true,
          explanation: 'Ta có $2^3 \\cdot 3^2 \\cdot 5^2 = 8 \\cdot 9 \\cdot 25 = 1800$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Số $1800$ có đúng $36$ ước nguyên dương.',
          isTrue: true,
          explanation: 'Số ước nguyên dương là $(3+1)(2+1)(2+1) = 4 \\cdot 3 \\cdot 3 = 36$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Số ước nguyên dương **lẻ** của $1800$ là $12$.',
          isTrue: false,
          explanation: 'Ước lẻ không chứa thừa số $2$, tức chỉ chọn số mũ từ $3^2 \\cdot 5^2$, nên có $(2+1)(2+1) = 9$ ước lẻ (không phải 12).',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Số ước nguyên dương của $1800$ chia hết cho $10$ là $18$.',
          isTrue: true,
          explanation: 'Ước chia hết cho $10 = 2 \\cdot 5$ có dạng $2^a \\cdot 3^b \\cdot 5^c$ với $a \\in \\{1,2,3\\}$, $b \\in \\{0,1,2\\}$, $c \\in \\{1,2\\}$, nên có $3 \\cdot 3 \\cdot 2 = 18$ ước.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Phân tích 1800 bằng phím FACT',
          keys: [
            k('1800', 'number'),
            k('=', 'equals'),
            k('SHIFT', 'shift'),
            k('° \' "', 'function'),
          ],
          screenPreview: '2³×3²×5²',
          note: 'Xác nhận ngay mệnh đề (a) đúng.',
        },
        {
          stepNumber: 2,
          title: 'Tính nhanh các nhóm ước theo quy tắc nhân',
          keys: [
            k('4', 'number'),
            k('×', 'operator'),
            k('3', 'number'),
            k('×', 'operator'),
            k('3', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '36 (tổng ước) ; 9 (lẻ) ; 18 (⋮ 10)',
          note: 'Mệnh đề (a), (b), (d) đúng; mệnh đề (c) sai vì chỉ có 3 × 3 = 9 ước lẻ.',
        },
      ],
      mathExplanation:
        'Từ $1800 = 2^3 \\cdot 3^2 \\cdot 5^2$, tổng số ước dương là $36$, số ước lẻ là $3 \\cdot 3 = 9$, và số ước chia hết cho $10$ là $3 \\cdot 3 \\cdot 2 = 18$. Do đó: (a) Đúng, (b) Đúng, (c) Sai, (d) Đúng.',
      manualSolution:
        'Ta phân tích $1800 = 18 \\times 100 = (2 \\cdot 3^2)(2^2 \\cdot 5^2) = 2^3 \\cdot 3^2 \\cdot 5^2$ (**a Đúng**).\n' +
        '- Mọi ước nguyên dương của $1800$ có dạng $d = 2^a \\cdot 3^b \\cdot 5^c$ với $a \\in \\{0,1,2,3\\}, b \\in \\{0,1,2\\}, c \\in \\{0,1,2\\}$.\n' +
        '- Tổng số ước nguyên dương: $4 \\times 3 \\times 3 = 36$ (**b Đúng**).\n' +
        '- Ước lẻ ứng với $a = 0$: có $1 \\times 3 \\times 3 = 9 \\ne 12$ ước (**c Sai**).\n' +
        '- Ước chia hết cho $10 = 2 \\cdot 5$ ứng với $a \\in \\{1,2,3\\}$ (3 cách), $b \\in \\{0,1,2\\}$ (3 cách), $c \\in \\{1,2\\}$ (2 cách): có $3 \\times 3 \\times 2 = 18$ ước (**d Đúng**).',
      commonMistake:
        'Khi đếm ước chia hết cho $10$, học sinh hay nhầm lấy $36 / 10$ thay vì ràng buộc số mũ $a \\ge 1, c \\ge 1$ trong phân tích thừa số nguyên tố.',
    },
    {
      id: 'q-1-3-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'number-logic',
      prompt:
        'Tìm số tự nhiên nhỏ nhất $n > 100$ sao cho $n$ chia cho $5$ dư $2$, chia cho $7$ dư $3$ và chia cho $9$ dư $4$.',
      hint: 'Nhận xét 2n + 1 chia hết cho cả 5, 7 và 9; hoặc dùng TABLE quét n = 9X + 4 với X từ 11 trở lên.',
      acceptedAnswers: ['157'],
      placeholder: 'Nhập số nguyên dương (vd: 157)',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tìm bội chung nhỏ nhất của 5, 7, 9',
          keys: [
            k('5', 'number'),
            k('×', 'operator'),
            k('7', 'number'),
            k('×', 'operator'),
            k('9', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '315',
          note: 'Vì 2n + 1 chia hết cho cả 5, 7, 9 (đôi một nguyên tố cùng nhau) nên 2n + 1 là bội lẻ của 315.',
        },
        {
          stepNumber: 2,
          title: 'Tính n từ 2n + 1 = 315 và kiểm tra ngược bằng ÷R',
          keys: [
            k('a/b', 'function'),
            k('315', 'number'),
            k('-', 'operator'),
            k('1', 'number'),
            k('▼', 'nav'),
            k('2', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '157',
          note: 'Kiểm tra: 157 ÷R 5 = 31 R=2; 157 ÷R 7 = 22 R=3; 157 ÷R 9 = 17 R=4. Đáp số chính xác là 157.',
        },
      ],
      mathExplanation:
        'Nhân đôi các đồng dư ta được $2n \\equiv -1$ theo cả ba modulo $5, 7, 9$, nên $2n + 1$ chia hết cho $\\text{LCM}(5, 7, 9) = 315$. Giá trị nhỏ nhất cho $n > 100$ là $2n + 1 = 315 \\Rightarrow n = 157$.',
      manualSolution:
        'Ta chuyển hệ điều kiện số dư về dạng đồng dư cùng số dư:\n' +
        '- **Bước 1:** Từ giả thiết:\n' +
        '$$\\begin{cases} n \\equiv 2 \\pmod 5 \\\\ n \\equiv 3 \\pmod 7 \\\\ n \\equiv 4 \\pmod 9 \\end{cases} \\implies \\begin{cases} 2n \\equiv 4 \\equiv -1 \\pmod 5 \\\\ 2n \\equiv 6 \\equiv -1 \\pmod 7 \\\\ 2n \\equiv 8 \\equiv -1 \\pmod 9 \\end{cases}$$\n' +
        '- **Bước 2:** Suy ra $2n + 1$ chia hết cho cả $5, 7, 9$. Vì $\\text{LCM}(5, 7, 9) = 315$, ta có $2n + 1 = 315k$ ($k \\in \\mathbb{N}^*$).\n' +
        '- **Bước 3:** Do $2n + 1$ là số lẻ nên $k$ phải lẻ. Chọn $k = 1$ cho $2n + 1 = 315 \\iff n = 157 > 100$.\n' +
        'Vậy số tự nhiên nhỏ nhất cần tìm là $n = 157$.',
      commonMistake:
        'Quên điều kiện $k$ lẻ khi đặt $2n + 1 = 315k$ hoặc thử sai điều kiện dư cho 9 (nhầm $157 \\equiv 4 \\pmod 9$ thành dư 3).',
    },
  ],

  // ===========================================================================
  // BÀI 2.1: HÀM SỐ SƠ CẤP, CHẴN LẺ, PARABOL
  // ===========================================================================
  'lesson-2-1': [
    {
      id: 'q-2-1-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Biết parabol $(P): y = ax^2 + bx + c$ ($a \\ne 0$) đi qua điểm $A(0; 3)$ và có đỉnh $I(2; -1)$. Tính giá trị của biểu thức $S = a + b + c$.',
      hint: 'Viết parabol theo dạng đỉnh y = a(x - 2)² - 1, thay điểm A(0; 3) để tìm a rồi tính y(1) = a + b + c.',
      options: [
        { id: 'a', label: 'A', content: '$0$' },
        { id: 'b', label: 'B', content: '$2$' },
        { id: 'c', label: 'C', content: '$-2$' },
        { id: 'd', label: 'D', content: '$4$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Thiết lập hệ 3 phương trình cho a, b, c bằng MENU 9 -> 1 -> 3',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('1', 'number'), k('3', 'number')],
          screenPreview: 'c=3 ; 4a+2b+c=-1 ; 4a+b=0',
          note: 'Từ A(0;3) => c=3; từ đỉnh I(2;-1) => 4a+2b+c=-1 và hoành độ đỉnh -b/(2a)=2 <=> 4a+b=0.',
        },
        {
          stepNumber: 2,
          title: 'Đọc nghiệm a, b, c và tính S = a + b + c',
          keys: [k('=', 'equals'), k('=', 'equals'), k('=', 'equals')],
          screenPreview: 'a = 1 ; b = -4 ; c = 3',
          note: 'Suy ra S = 1 + (-4) + 3 = 0. Chọn A.',
        },
      ],
      mathExplanation:
        'Parabol có đỉnh $I(2; -1)$ nên có dạng $y = a(x - 2)^2 - 1$. Đi qua $A(0; 3) \\Rightarrow 4a - 1 = 3 \\Rightarrow a = 1$. Do đó $y = x^2 - 4x + 3$, suy ra $S = a + b + c = y(1) = 0$. Chọn **A**.',
      manualSolution:
        'Ta dùng phương trình parabol theo tọa độ đỉnh $I(x_I; y_I)$:\n' +
        '- **Bước 1:** Vì $(P)$ có đỉnh $I(2; -1)$ nên $(P)$ có dạng $y = a(x - 2)^2 - 1$.\n' +
        '- **Bước 2:** Điểm $A(0; 3) \\in (P) \\iff a(0 - 2)^2 - 1 = 3 \\iff 4a = 4 \\iff a = 1$.\n' +
        '- **Bước 3:** Khai triển $(P): y = (x - 2)^2 - 1 = x^2 - 4x + 3$, tức $a = 1, b = -4, c = 3$.\n' +
        'Vậy $S = a + b + c = 1 - 4 + 3 = 0$. Chọn **A**.',
      commonMistake:
        'Nhầm dấu công thức hoành độ đỉnh thành $x_I = \\frac{b}{2a}$ thay vì $-\\frac{b}{2a}$, dẫn đến giải ra $b = 4$ và tính sai $S$.',
    },
    {
      id: 'q-2-1-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Tìm giá trị lớn nhất của hàm số bậc hai $y = -2x^2 + 8x - 5$ trên đoạn $[0; 3]$.',
      hint: 'Dùng MENU 9 -> 2 -> 2 để Casio báo luôn tọa độ đỉnh Max của parabol, kiểm tra xem x_Max có thuộc [0; 3] hay không.',
      acceptedAnswers: ['3'],
      placeholder: 'Nhập số nguyên (vd: 3)',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Dùng MENU 9 -> 2 -> 2 tìm đỉnh Max của hàm bậc 2',
          keys: [
            k('MENU', 'menu'),
            k('9', 'number'),
            k('2', 'number'),
            k('2', 'number'),
            k('-2', 'number'),
            k('=', 'equals'),
            k('8', 'number'),
            k('=', 'equals'),
            k('-5', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'Maximum of y: x = 2 ; y = 3',
          note: 'Nhấn = bỏ qua x₁, x₂ để tới màn hình Maximum of y. Vì x = 2 ∈ [0; 3] nên GTLN trên đoạn chính là y = 3.',
        },
      ],
      mathExplanation:
        'Hàm số có hệ số $a = -2 < 0$ và hoành độ đỉnh $x_I = -\\frac{8}{2(-2)} = 2 \\in [0; 3]$. Do đó $\\max_{[0; 3]} y = y(2) = -2(4) + 8(2) - 5 = 3$.',
      manualSolution:
        'Xét hàm số $y = -2x^2 + 8x - 5$ trên đoạn $[0; 3]$:\n' +
        '- **Bước 1:** Hoành độ đỉnh của parabol là $x_I = -\\dfrac{b}{2a} = -\\dfrac{8}{2(-2)} = 2$.\n' +
        '- **Bước 2:** Vì $a = -2 < 0$, hàm số đồng biến trên $(-\\infty; 2]$ và nghịch biến trên $[2; +\\infty)$.\n' +
        '- **Bước 3:** Do $x_I = 2 \\in [0; 3]$, giá trị lớn nhất đạt tại đỉnh:\n' +
        '$$\\max_{[0; 3]} y = y(2) = -2(2)^2 + 8(2) - 5 = -8 + 16 - 5 = 3.$$',
      commonMistake:
        'Chỉ thay hai đầu mút $x = 0$ ($y = -5$) và $x = 3$ ($y = 1$) mà quên kiểm tra đỉnh $x_I = 2$ nằm bên trong đoạn $[0; 3]$.',
    },
    {
      id: 'q-2-1-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Trong bốn hàm số dưới đây, hàm số nào là **hàm số lẻ** trên tập xác định của nó?',
      hint: 'Dùng phím CALC thử X = 1.5 và X = -1.5; hàm số lẻ thỏa mãn f(-1.5) = -f(1.5) (tức f(1.5) + f(-1.5) = 0).',
      options: [
        { id: 'a', label: 'A', content: '$y = x^3 - 3x + 1$' },
        { id: 'b', label: 'B', content: '$y = \\dfrac{x^3 + 2x}{\\sqrt{x^2 + 1}}$' },
        { id: 'c', label: 'C', content: '$y = |x + 2| + |x - 2|$' },
        { id: 'd', label: 'D', content: '$y = x^2 \\sin x + \\cos x$' },
      ],
      correctOptionId: 'b',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức đáp án B và thử CALC tại X = 2 và X = -2',
          keys: [
            k('a/b', 'function'),
            k('X', 'alpha'),
            k('x³', 'function'),
            k('+', 'operator'),
            k('2', 'number'),
            k('X', 'alpha'),
            k('▼', 'nav'),
            k('√', 'function'),
            k('X', 'alpha'),
            k('x²', 'function'),
            k('+', 'operator'),
            k('1', 'number'),
            k('CALC', 'action'),
            k('2', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'f(2) = 12√5/5  ;  f(-2) = -12√5/5',
          note: 'Thử tiếp CALC X = -2 thấy f(-2) = -f(2). Kiểm tra tương tự thấy A, D không chẵn không lẻ, còn C là hàm chẵn. Chọn B.',
        },
      ],
      mathExplanation:
        'Hàm $f(x) = \\frac{x^3 + 2x}{\\sqrt{x^2 + 1}}$ có tập xác định $\\mathbb{R}$ (đối xứng) và $f(-x) = \\frac{(-x)^3 + 2(-x)}{\\sqrt{(-x)^2 + 1}} = -f(x)$ với mọi $x \\in \\mathbb{R}$, nên là hàm số lẻ. Chọn **B**.',
      manualSolution:
        'Ta kiểm tra điều kiện tập xác định đối xứng và $f(-x) = -f(x)$:\n' +
        '- **Đáp án A:** $f(1) = -1$, $f(-1) = 3 \\ne \\pm f(1)$ $\\Rightarrow$ không chẵn không lẻ (loại).\n' +
        '- **Đáp án B:** Tập xác định $D = \\mathbb{R}$ (vì $x^2 + 1 > 0$). Với mọi $x \\in \\mathbb{R}$:\n' +
        '$$f(-x) = \\dfrac{(-x)^3 + 2(-x)}{\\sqrt{(-x)^2 + 1}} = \\dfrac{-(x^3 + 2x)}{\\sqrt{x^2 + 1}} = -f(x).$$\n' +
        'Do đó đây là hàm số lẻ.\n' +
        '- **Đáp án C:** $f(-x) = |-x+2| + |-x-2| = |x-2| + |x+2| = f(x)$ $\\Rightarrow$ hàm chẵn (loại).\n' +
        '- **Đáp án D:** $f(-x) = -x^2\\sin x + \\cos x \\ne \\pm f(x)$ $\\Rightarrow$ không chẵn không lẻ (loại).\n' +
        'Vậy chọn **B**.',
      commonMistake:
        'Nhầm lẫn giữa hàm chẵn và hàm lẻ (chọn nhầm đáp án C vì thấy biểu thức đối xứng), hoặc chỉ thử $x = 0$ (không phân biệt được chẵn/lẻ).',
    },
    {
      id: 'q-2-1-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Cho parabol $(P): y = x^2 - 4x + 3$ và đường thẳng $d: y = 2x - 2$. Đánh giá tính đúng sai của các khẳng định sau:',
      hint: 'Giải phương trình hoành độ giao điểm x² - 6x + 5 = 0 bằng MENU 9 -> 2 -> 2 để tìm tọa độ A, B và kiểm tra đỉnh của (P).',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Parabol $(P)$ có đỉnh là $I(2; -1)$ và nghịch biến trên khoảng $(-\\infty; 2)$.',
          isTrue: true,
          explanation: 'Ta có $x_I = 2, y_I = 2^2 - 8 + 3 = -1$ và $a = 1 > 0$ nên hàm số nghịch biến trên $(-\\infty; 2)$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Đường thẳng $d$ cắt parabol $(P)$ tại hai điểm phân biệt $A(1; 0)$ và $B(5; 8)$.',
          isTrue: true,
          explanation: 'Phương trình hoành độ $x^2 - 4x + 3 = 2x - 2 \\iff x^2 - 6x + 5 = 0 \\iff x = 1$ ($y = 0$) hoặc $x = 5$ ($y = 8$).',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Độ dài đoạn thẳng $AB$ bằng $8$.',
          isTrue: false,
          explanation: 'Ta có $AB = \\sqrt{(5 - 1)^2 + (8 - 0)^2} = \\sqrt{16 + 64} = \\sqrt{80} = 4\\sqrt{5} \\ne 8$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Giá trị nhỏ nhất của hàm số $y = x^2 - 4x + 3$ trên đoạn $[3; 6]$ bằng $-1$.',
          isTrue: false,
          explanation: 'Hoành độ đỉnh $x_I = 2 \\notin [3; 6]$; trên đoạn $[3; 6]$ hàm số đồng biến nên $\\min_{[3; 6]} y = y(3) = 0 \\ne -1$.',
        },
      ],
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải phương trình giao điểm x² - 6x + 5 = 0 bằng MENU 9 -> 2 -> 2',
          keys: [
            k('MENU', 'menu'),
            k('9', 'number'),
            k('2', 'number'),
            k('2', 'number'),
            k('1', 'number'),
            k('=', 'equals'),
            k('-6', 'number'),
            k('=', 'equals'),
            k('5', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'x₁ = 5 ; x₂ = 1',
          note: 'Thay vào y = 2x - 2 được A(1; 0) và B(5; 8), xác nhận (b) đúng.',
        },
        {
          stepNumber: 2,
          title: 'Tính độ dài AB và kiểm tra min trên [3; 6]',
          keys: [
            k('MENU', 'menu'),
            k('1', 'number'),
            k('√', 'function'),
            k('(', 'operator'),
            k('5', 'number'),
            k('-', 'operator'),
            k('1', 'number'),
            k(')', 'operator'),
            k('x²', 'function'),
            k('+', 'operator'),
            k('8', 'number'),
            k('x²', 'function'),
            k('=', 'equals'),
          ],
          screenPreview: '4√5 (≈ 8.944)',
          note: '4√5 ≠ 8 nên (c) sai. Với (d), bấm MENU 8 (TABLE) hàm X²-4X+3 trên [3; 6] thấy min = 0 tại X = 3 nên (d) sai.',
        },
      ],
      mathExplanation:
        'Đỉnh $I(2; -1)$ nên (a) đúng; giao điểm $A(1;0), B(5;8)$ nên (b) đúng; $AB = 4\\sqrt{5} \\ne 8$ nên (c) sai; trên $[3; 6]$ hàm đồng biến có min $= y(3) = 0$ nên (d) sai.',
      manualSolution:
        '- **Mệnh đề (a):** $x_I = -\\dfrac{-4}{2} = 2$, $y_I = -1$, hệ số $a = 1 > 0$ nên nghịch biến trên $(-\\infty; 2)$ (**Đúng**).\n' +
        '- **Mệnh đề (b):** Phương trình hoành độ giao điểm $x^2 - 4x + 3 = 2x - 2 \\iff x^2 - 6x + 5 = 0 \\iff x = 1$ hoặc $x = 5$. Thay vào $d$ thu được $A(1; 0)$ và $B(5; 8)$ (**Đúng**).\n' +
        '- **Mệnh đề (c):** $AB = \\sqrt{(5-1)^2 + (8-0)^2} = \\sqrt{80} = 4\\sqrt{5} \\ne 8$ (**Sai**).\n' +
        '- **Mệnh đề (d):** Vì $2 \\notin [3; 6]$ và parabol đồng biến trên $[2; +\\infty)$, nên $\\min_{[3; 6]} y = y(3) = 9 - 12 + 3 = 0 \\ne -1$ (**Sai**).',
      commonMistake:
        'Ở mệnh đề (d), nhiều bạn lấy luôn tung độ đỉnh $y_I = -1$ làm GTNN mà không kiểm tra xem hoành độ đỉnh $x_I = 2$ có thuộc đoạn $[3; 6]$ hay không.',
    },
    {
      id: 'q-2-1-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'algebra-prob',
      prompt:
        'Có bao nhiêu giá trị nguyên của tham số $m \\in [-10; 10]$ để hàm số $y = \\sqrt{x^2 - 2mx + 4m + 5}$ có tập xác định là $\\mathbb{R}$?',
      hint: 'Biểu thức trong căn luôn không âm với mọi x ∈ ℝ khi và chỉ khi Δ\' ≤ 0. Giải bất phương trình bậc 2 theo m bằng MENU A -> 2.',
      acceptedAnswers: ['7'],
      placeholder: 'Nhập số nguyên (vd: 7)',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lập điều kiện Δ\' ≤ 0 theo tham số m',
          keys: [k('MENU', 'menu'), k('A', 'alpha'), k('2', 'number'), k('4', 'number')],
          screenPreview: 'm² - 4m - 5 ≤ 0',
          note: 'Vì a = 1 > 0, tam thức x² - 2mx + 4m + 5 ≥ 0 ∀x ∈ ℝ <=> Δ\' = m² - (4m + 5) ≤ 0. Vào MENU A -> 2 -> 4 giải BPT bậc 2.',
        },
        {
          stepNumber: 2,
          title: 'Nhập hệ số 1, -4, -5 và đếm số nguyên',
          keys: [
            k('1', 'number'),
            k('=', 'equals'),
            k('-4', 'number'),
            k('=', 'equals'),
            k('-5', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: '-1 ≤ m ≤ 5',
          note: 'Các giá trị nguyên của m là {-1, 0, 1, 2, 3, 4, 5}, tất cả đều nằm trong [-10; 10]. Tổng cộng có 7 giá trị.',
        },
      ],
      mathExplanation:
        'Điều kiện để $x^2 - 2mx + 4m + 5 \\ge 0$ với mọi $x \\in \\mathbb{R}$ là $\\Delta\' = m^2 - 4m - 5 \\le 0 \\iff -1 \\le m \\le 5$. Có $5 - (-1) + 1 = 7$ giá trị nguyên.',
      manualSolution:
        'Hàm số $y = \\sqrt{x^2 - 2mx + 4m + 5}$ có tập xác định $D = \\mathbb{R}$ khi và chỉ khi:\n' +
        '$$x^2 - 2mx + 4m + 5 \\ge 0 \\quad \\forall x \\in \\mathbb{R}.$$\n' +
        '- **Bước 1:** Do hệ số $a = 1 > 0$, theo định lý dấu tam thức bậc hai, điều kiện tương đương với:\n' +
        '$$\\Delta\' = (-m)^2 - 1 \\cdot (4m + 5) \\le 0 \\iff m^2 - 4m - 5 \\le 0.$$\n' +
        '- **Bước 2:** Giải bất phương trình $(m + 1)(m - 5) \\le 0 \\iff -1 \\le m \\le 5$.\n' +
        '- **Bước 3:** Vì $m \\in \\mathbb{Z}$ và $m \\in [-10; 10]$, ta nhận $m \\in \\{-1; 0; 1; 2; 3; 4; 5\\}$, tức có **7** giá trị nguyên.',
      commonMistake:
        'Đặt nhầm điều kiện thành $\\Delta\' < 0$ (bỏ mất dấu bằng tại $m = -1$ và $m = 5$), khiến đếm thiếu còn $5$ giá trị nguyên.',
    },
  ],

  // ===========================================================================
  // BÀI 2.2: DÃY SỐ, CSC, CSN, TỔNG Σ, TRUY HỒI ANS
  // ===========================================================================
  'lesson-2-2': [
    {
      id: 'q-2-2-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Cho cấp số cộng $(u_n)$ có $u_3 = 7$ và $u_8 = 22$. Tính tổng $20$ số hạng đầu tiên $S_{20}$ của cấp số cộng đó.',
      hint: 'Tìm u₁ và công sai d bằng MENU 9 -> 1 -> 2, sau đó tính S₂₀ bằng công thức hoặc phím tổng Σ.',
      options: [
        { id: 'a', label: 'A', content: '$590$' },
        { id: 'b', label: 'B', content: '$610$' },
        { id: 'c', label: 'C', content: '$570$' },
        { id: 'd', label: 'D', content: '$600$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tìm u₁ và công sai d bằng hệ phương trình MENU 9 -> 1 -> 2',
          keys: [k('MENU', 'menu'), k('9', 'number'), k('1', 'number'), k('2', 'number')],
          screenPreview: 'u₁ + 2d = 7 ; u₁ + 7d = 22  →  u₁=1, d=3',
          note: 'Nhập hệ số (1, 2, 7) và (1, 7, 22), máy trả ngay u₁ = 1 và d = 3.',
        },
        {
          stepNumber: 2,
          title: 'Dùng phím tổng Σ (SHIFT + x) tính S₂₀',
          keys: [
            k('MENU', 'menu'),
            k('1', 'number'),
            k('SHIFT', 'shift'),
            k('x', 'operator'),
            k('1', 'number'),
            k('+', 'operator'),
            k('(', 'operator'),
            k('X', 'alpha'),
            k('-', 'operator'),
            k('1', 'number'),
            k(')', 'operator'),
            k('×', 'operator'),
            k('3', 'number'),
            k('▶', 'nav'),
            k('1', 'number'),
            k('▲', 'nav'),
            k('20', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'Σ(1+(X-1)×3, 1, 20) = 590',
          note: 'Kết quả chính xác bằng 590. Chọn A.',
        },
      ],
      mathExplanation:
        'Ta có $5d = u_8 - u_3 = 15 \\Rightarrow d = 3$ và $u_1 = u_3 - 2d = 1$. Khi đó $S_{20} = \\frac{20}{2}(2u_1 + 19d) = 10(2 + 57) = 590$. Chọn **A**.',
      manualSolution:
        'Gọi $u_1$ là số hạng đầu và $d$ là công sai của cấp số cộng:\n' +
        '- **Bước 1:** Ta có hệ:\n' +
        '$$\\begin{cases} u_3 = u_1 + 2d = 7 \\\\ u_8 = u_1 + 7d = 22 \\end{cases} \\implies 5d = 15 \\implies d = 3 \\implies u_1 = 7 - 2(3) = 1.$$\n' +
        '- **Bước 2:** Áp dụng công thức tổng $n$ số hạng đầu của cấp số cộng:\n' +
        '$$S_{20} = \\dfrac{20}{2}\\big(2u_1 + (20 - 1)d\\big) = 10(2 \\cdot 1 + 19 \\cdot 3) = 10 \\cdot 59 = 590.$$\n' +
        'Chọn **A**.',
      commonMistake:
        'Nhầm công thức $S_n = \\frac{n}{2}(2u_1 + nd)$ (dùng $20d$ thay vì $19d$), cho ra đáp án nhiễu $620$ hoặc nhầm $u_3 = u_1 + 3d$.',
    },
    {
      id: 'q-2-2-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Sử dụng phím tổng $\\sum$ trên Casio fx-580VN X, tính giá trị chính xác của tổng sau: $$S = \\sum_{k=1}^{15} (3k^2 - 2k + 1)$$',
      hint: 'Bấm SHIFT + x (phím có chữ Σ màu vàng), nhập 3X² - 2X + 1, cận dưới 1, cận trên 15 rồi nhấn =.',
      acceptedAnswers: ['3495'],
      placeholder: 'Nhập số nguyên (vd: 3495)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Gọi ký hiệu tổng Σ và nhập biểu thức theo biến X',
          keys: [
            k('SHIFT', 'shift'),
            k('x', 'operator'),
            k('3', 'number'),
            k('X', 'alpha'),
            k('x²', 'function'),
            k('-', 'operator'),
            k('2', 'number'),
            k('X', 'alpha'),
            k('+', 'operator'),
            k('1', 'number'),
          ],
          screenPreview: 'Σ(3X²-2X+1)',
          note: 'Mọi chỉ số k, i, n trong đề bài đều thay bằng biến X khi bấm phím Σ trên Casio.',
        },
        {
          stepNumber: 2,
          title: 'Nhập cận dưới 1, cận trên 15 và nhấn =',
          keys: [
            k('▶', 'nav'),
            k('1', 'number'),
            k('▲', 'nav'),
            k('15', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '3495',
          note: 'Máy tính cộng dồn 15 số hạng trong chưa đầy 1 giây và trả về đúng 3495.',
        },
      ],
      mathExplanation:
        'Áp dụng công thức tổng chuẩn: $\\sum_{k=1}^{15} k^2 = \\frac{15\\cdot 16\\cdot 31}{6} = 1240$ và $\\sum_{k=1}^{15} k = \\frac{15\\cdot 16}{2} = 120$. Suy ra $S = 3(1240) - 2(120) + 15 = 3495$.',
      manualSolution:
        'Tách tổng thành ba tổng cơ bản với $n = 15$:\n' +
        '- **Bước 1:** $\\displaystyle\\sum_{k=1}^{15} k^2 = \\dfrac{15(15+1)(2\\cdot 15 + 1)}{6} = \\dfrac{15 \\cdot 16 \\cdot 31}{6} = 1240$.\n' +
        '- **Bước 2:** $\\displaystyle\\sum_{k=1}^{15} k = \\dfrac{15(15+1)}{2} = 120$ và $\\displaystyle\\sum_{k=1}^{15} 1 = 15$.\n' +
        '- **Bước 3:** Thay vào biểu thức $S$:\n' +
        '$$S = 3 \\cdot 1240 - 2 \\cdot 120 + 15 = 3720 - 240 + 15 = 3495.$$',
      commonMistake:
        'Khi tính tay quên nhân hằng số $1$ với số lượng số hạng $15$ (chỉ cộng $+1$ thay vì $+15$), dẫn đến ra sai $3481$.',
    },
    {
      id: 'q-2-2-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Cho dãy số $(u_n)$ xác định bởi công thức truy hồi $u_1 = 2$ và $u_{n+1} = 2u_n - 1$ với mọi $n \\ge 1$. Tính giá trị của số hạng $u_{10}$.',
      hint: 'Dùng kỹ thuật lặp Ans: bấm 2 = (được u₁), sau đó nhập 2Ans - 1 và nhấn phím = đúng 9 lần để ra u₁₀.',
      options: [
        { id: 'a', label: 'A', content: '$513$' },
        { id: 'b', label: 'B', content: '$511$' },
        { id: 'c', label: 'C', content: '$1025$' },
        { id: 'd', label: 'D', content: '$257$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Khởi tạo u₁ = 2 vào biến Ans',
          keys: [k('2', 'number'), k('=', 'equals')],
          screenPreview: '2  (Ans = u₁)',
          note: 'Bước này nạp u₁ = 2 vào bộ nhớ tạm Ans.',
        },
        {
          stepNumber: 2,
          title: 'Nhập công thức truy hồi 2Ans - 1 và bấm = đúng 9 lần',
          keys: [
            k('2', 'number'),
            k('Ans', 'action'),
            k('-', 'operator'),
            k('1', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'u₂=3 → u₃=5 → ... → u₁₀=513',
          note: 'Đếm cẩn thận: bấm = lần 1 là u₂=3, lần 2 là u₃=5, ..., lần 9 là u₁₀ = 513. Chọn A.',
        },
      ],
      mathExplanation:
        'Viết lại $u_{n+1} - 1 = 2(u_n - 1)$. Đặt $v_n = u_n - 1$ là cấp số nhân có $v_1 = 1, q = 2$, suy ra $u_n = 2^{n-1} + 1$. Do đó $u_{10} = 2^9 + 1 = 513$. Chọn **A**.',
      manualSolution:
        'Ta đưa dãy truy hồi tuyến tính về cấp số nhân bằng cách trừ đi điểm bất động $L = 2L - 1 \\iff L = 1$:\n' +
        '- **Bước 1:** Từ $u_{n+1} = 2u_n - 1$, trừ cả hai vế cho $1$: $u_{n+1} - 1 = 2(u_n - 1)$.\n' +
        '- **Bước 2:** Đặt $v_n = u_n - 1$, khi đó $(v_n)$ là cấp số nhân với $v_1 = u_1 - 1 = 1$ và công bội $q = 2$.\n' +
        '- **Bước 3:** Số hạng tổng quát $v_n = v_1 \\cdot q^{n-1} = 2^{n-1} \\Rightarrow u_n = 2^{n-1} + 1$.\n' +
        'Thay $n = 10$ ta có $u_{10} = 2^9 + 1 = 512 + 1 = 513$. Chọn **A**.',
      commonMistake:
        'Đếm lệch số lần bấm phím `=` khi dùng `Ans` (bấm 10 lần thay vì 9 lần sẽ ra $u_{11} = 1025$ — đáp án nhiễu C). Mẹo: dùng đồng thời bộ đếm `X=X+1 : A=2A-1` để không bao giờ đếm nhầm.',
    },
    {
      id: 'q-2-2-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Cho cấp số nhân lùi vô hạn $(u_n)$ có số hạng đầu $u_1 = 12$ và công bội $q = -\\dfrac{1}{2}$. Đánh giá tính đúng sai của các khẳng định sau:',
      hint: 'Nhớ công thức tổng cấp số nhân lùi vô hạn S = u₁ / (1 - q) và chú ý dấu âm của q = -1/2.',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Số hạng thứ $5$ của dãy là $u_5 = \\dfrac{3}{4}$.',
          isTrue: true,
          explanation: 'Ta có $u_5 = u_1 \\cdot q^4 = 12 \\cdot \\left(-\\frac{1}{2}\\right)^4 = \\frac{12}{16} = \\frac{3}{4}$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Tổng $4$ số hạng đầu tiên của dãy là $S_4 = \\dfrac{15}{2}$.',
          isTrue: true,
          explanation: 'Ta có $S_4 = 12 - 6 + 3 - 1{,}5 = 7{,}5 = \\frac{15}{2}$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Tổng của cấp số nhân lùi vô hạn $(u_n)$ bằng $24$.',
          isTrue: false,
          explanation: 'Vì $q = -\\frac{1}{2}$ nên $S = \\frac{u_1}{1 - q} = \\frac{12}{1 - (-1/2)} = \\frac{12}{3/2} = 8 \\ne 24$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Tổng của dãy trị tuyệt đối $\\displaystyle\\sum_{n=1}^{\\infty} |u_n|$ bằng $24$.',
          isTrue: true,
          explanation: 'Dãy $(|u_n|)$ là cấp số nhân có $|u_1| = 12$ và công bội $|q| = \\frac{1}{2}$, nên tổng bằng $\\frac{12}{1 - 1/2} = 24$.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra u₅ và S₄ bằng phím Σ',
          keys: [
            k('SHIFT', 'shift'),
            k('x', 'operator'),
            k('12', 'number'),
            k('×', 'operator'),
            k('(', 'operator'),
            k('-0.5', 'number'),
            k(')', 'operator'),
            k('x■', 'function'),
            k('X', 'alpha'),
            k('-', 'operator'),
            k('1', 'number'),
            k('▶', 'nav'),
            k('1', 'number'),
            k('▲', 'nav'),
            k('4', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '15/2',
          note: 'Xác nhận S₄ = 15/2 (b đúng). Thay cận trên là 50 thấy kết quả hội tụ ngay về 8 (nên c sai).',
        },
        {
          stepNumber: 2,
          title: 'Tính tổng S và tổng trị tuyệt đối',
          keys: [
            k('a/b', 'function'),
            k('12', 'number'),
            k('▼', 'nav'),
            k('1', 'number'),
            k('-', 'operator'),
            k('(', 'operator'),
            k('-0.5', 'number'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: '8  (và 12/(1-0.5) = 24)',
          note: 'Kết luận: a Đúng, b Đúng, c Sai, d Đúng.',
        },
      ],
      mathExplanation:
        'Ta có $u_5 = \\frac{3}{4}$, $S_4 = \\frac{15}{2}$, $S = \\frac{12}{1 - (-1/2)} = 8$, còn $\\sum_{n=1}^{\\infty} |u_n| = \\frac{12}{1 - 1/2} = 24$. Do đó: (a) Đúng, (b) Đúng, (c) Sai, (d) Đúng.',
      manualSolution:
        '- **Mệnh đề (a):** $u_5 = 12 \\cdot \\left(-\\dfrac{1}{2}\\right)^4 = \\dfrac{12}{16} = \\dfrac{3}{4}$ (**Đúng**).\n' +
        '- **Mệnh đề (b):** $S_4 = 12 \\cdot \\dfrac{1 - (-1/2)^4}{1 - (-1/2)} = 12 \\cdot \\dfrac{15/16}{3/2} = \\dfrac{15}{2}$ (**Đúng**).\n' +
        '- **Mệnh đề (c):** Do $|q| = \\dfrac{1}{2} < 1$, tổng cấp số nhân lùi vô hạn là $S = \\dfrac{u_1}{1 - q} = \\dfrac{12}{1 + 1/2} = 8 \\ne 24$ (**Sai**).\n' +
        '- **Mệnh đề (d):** $|u_n| = 12 \\cdot \\left(\\dfrac{1}{2}\\right)^{n-1}$ có công bội $\\dfrac{1}{2}$, nên $\\displaystyle\\sum_{n=1}^{\\infty} |u_n| = \\dfrac{12}{1 - 1/2} = 24$ (**Đúng**).',
      commonMistake:
        'Khi $q < 0$, học sinh rất hay quên dấu trừ kép ở mẫu $1 - q = 1 - (-\\frac{1}{2}) = \\frac{3}{2}$, lại bấm nhầm thành $1 - \\frac{1}{2} = \\frac{1}{2}$ nên ra sai $24$.',
    },
    {
      id: 'q-2-2-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'algebra-prob',
      prompt:
        'Một quả bóng cao su được thả rơi tự do từ độ cao $16\\text{ m}$ xuống mặt đất phẳng. Mỗi lần chạm đất, quả bóng nảy lên độ cao bằng $\\dfrac{3}{4}$ độ cao ngay trước đó. Tính tổng quãng đường mà quả bóng đi được cho đến khi dừng hẳn (đơn vị: mét).',
      hint: 'Chú ý lượt rơi đầu tiên 16 m chỉ đi 1 chiều xuống, còn mỗi lần nảy sau đó quả bóng vừa đi lên vừa rơi xuống (nhân 2).',
      acceptedAnswers: ['112'],
      placeholder: 'Nhập số nguyên (vd: 112)',
      unit: 'm',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập công thức tổng quãng đường cấp số nhân lùi vô hạn',
          keys: [
            k('16', 'number'),
            k('+', 'operator'),
            k('2', 'number'),
            k('×', 'operator'),
            k('a/b', 'function'),
            k('12', 'number'),
            k('▼', 'nav'),
            k('1', 'number'),
            k('-', 'operator'),
            k('a/b', 'function'),
            k('3', 'number'),
            k('▼', 'nav'),
            k('4', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '16 + 2 × 12/(1 - 3/4) = 112',
          note: 'Độ cao nảy lần 1 là 16 × 3/4 = 12 m. Tổng quãng đường lên và xuống sau lượt rơi đầu là 2 × 48 = 96 m, cộng 16 m ban đầu ra 112 m.',
        },
      ],
      mathExplanation:
        'Lượt rơi đầu là $16\\text{ m}$. Các lượt nảy lên – rơi xuống tiếp theo tạo thành cấp số nhân lùi vô hạn có số hạng đầu $2 \\cdot 16 \\cdot \\frac{3}{4} = 24$ và công bội $q = \\frac{3}{4}$. Tổng quãng đường là $16 + \\frac{24}{1 - 3/4} = 16 + 96 = 112\\text{ m}$.',
      manualSolution:
        'Ta phân tích chuyển động của quả bóng thành 2 phần:\n' +
        '- **Bước 1:** Lượt rơi đầu tiên từ độ cao $h_0 = 16\\text{ m}$ xuống đất đi được $16\\text{ m}$.\n' +
        '- **Bước 2:** Sau lần chạm đất thứ $k$ ($k \\ge 1$), bóng nảy lên độ cao $h_k = 16 \\cdot \\left(\\dfrac{3}{4}\\right)^k$ rồi lại rơi xuống đúng quãng đường đó, nên mỗi chu kỳ nảy đi được $2h_k$.\n' +
        '- **Bước 3:** Tổng quãng đường toàn bộ hành trình là:\n' +
        '$$S = 16 + 2\\sum_{k=1}^{\\infty} 16\\left(\\dfrac{3}{4}\\right)^k = 16 + 2 \\cdot \\dfrac{16 \\cdot \\frac{3}{4}}{1 - \\frac{3}{4}} = 16 + 2 \\cdot 48 = 112\\text{ (m)}.$$',
      commonMistake:
        'Quên nhân $2$ cho các lượt nảy lên – rơi xuống (tính ra $16 + 48 = 64\\text{ m}$) hoặc nhân $2$ luôn cả lượt rơi đầu tiên $16\\text{ m}$ (tính ra $128\\text{ m}$).',
    },
  ],

  // ===========================================================================
  // BÀI 2.3: CÔNG THỨC LƯỢNG GIÁC, RÚT GỌN BẰNG CALC
  // ===========================================================================
  'lesson-2-3': [
    {
      id: 'q-2-3-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Cho $\\sin\\alpha = \\dfrac{3}{5}$ với $\\dfrac{\\pi}{2} < \\alpha < \\pi$. Tính giá trị của biểu thức $P = \\sin 2\\alpha + \\cos 2\\alpha$.',
      hint: 'Lưu α = π - arcsin(3/5) (vì α thuộc góc phần tư thứ II) vào biến A ở chế độ Radian, rồi tính sin(2A) + cos(2A).',
      options: [
        { id: 'a', label: 'A', content: '$-\\dfrac{17}{25}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{31}{25}$' },
        { id: 'c', label: 'C', content: '$\\dfrac{17}{25}$' },
        { id: 'd', label: 'D', content: '$-\\dfrac{31}{25}$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tìm đúng góc α ∈ (π/2; π) và lưu vào biến A (chế độ R)',
          keys: [
            k('SHIFT', 'shift'),
            k('π', 'function'),
            k('-', 'operator'),
            k('SHIFT', 'shift'),
            k('sin', 'function'),
            k('a/b', 'function'),
            k('3', 'number'),
            k('▼', 'nav'),
            k('5', 'number'),
            k('▶', 'nav'),
            k(')', 'operator'),
            k('STO', 'action'),
            k('A', 'alpha'),
          ],
          screenPreview: 'π - sin⁻¹(3/5) → A  (≈ 2.4981)',
          note: 'Phím sin⁻¹ chỉ trả về góc nhọn trong [-π/2; π/2]; vì α thuộc (π/2; π) nên phải lấy π - sin⁻¹(3/5)!',
        },
        {
          stepNumber: 2,
          title: 'Tính sin(2A) + cos(2A)',
          keys: [
            k('sin', 'function'),
            k('2', 'number'),
            k('ALPHA', 'alpha'),
            k('A', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('cos', 'function'),
            k('2', 'number'),
            k('ALPHA', 'alpha'),
            k('A', 'alpha'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: '-0.68  (= -17/25)',
          note: 'Đổi -0.68 bằng S<=>D hoặc bấm -17/25 thấy khớp chính xác đáp án A.',
        },
      ],
      mathExplanation:
        'Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ nên $\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\frac{4}{5}$. Suy ra $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = -\\frac{24}{25}$ và $\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = \\frac{7}{25}$. Do đó $P = -\\frac{24}{25} + \\frac{7}{25} = -\\frac{17}{25}$. Chọn **A**.',
      manualSolution:
        'Ta xác định dấu của $\\cos\\alpha$ theo góc phần tư thứ II:\n' +
        '- **Bước 1:** Do $\\alpha \\in \\left(\\dfrac{\\pi}{2}; \\pi\\right)$ nên $\\cos\\alpha < 0$, suy ra:\n' +
        '$$\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\dfrac{9}{25}} = -\\dfrac{4}{5}.$$\n' +
        '- **Bước 2:** Áp dụng công thức nhân đôi:\n' +
        '$$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2\\left(\\dfrac{3}{5}\\right)\\left(-\\dfrac{4}{5}\\right) = -\\dfrac{24}{25}$$\n' +
        '$$\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = 1 - 2\\left(\\dfrac{9}{25}\\right) = \\dfrac{7}{25}.$$\n' +
        '- **Bước 3:** Cộng hai giá trị: $P = -\\dfrac{24}{25} + \\dfrac{7}{25} = -\\dfrac{17}{25}$. Chọn **A**.',
      commonMistake:
        'Bấm thẳng `SHIFT + sin(3/5)` rồi lưu vào $A$ mà quên bù góc $\\pi - \\arcsin(3/5)$, khiến $\\cos\\alpha$ bị lấy dấu dương ($+4/5$) và ra đáp án nhiễu **B** ($31/25$).',
    },
    {
      id: 'q-2-3-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Cho $\\tan x = 3$. Tính giá trị chính xác của biểu thức: $$A = \\dfrac{5\\sin x - 3\\cos x}{2\\sin x - 3\\cos x}$$',
      hint: 'Chia cả tử và mẫu cho cos x để chuyển về tan x, hoặc lưu X = arctan(3) vào biến X rồi bấm trực tiếp biểu thức A.',
      acceptedAnswers: ['4'],
      placeholder: 'Nhập số nguyên (vd: 4)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lưu x = tan⁻¹(3) vào biến X',
          keys: [
            k('SHIFT', 'shift'),
            k('tan', 'function'),
            k('3', 'number'),
            k(')', 'operator'),
            k('STO', 'action'),
            k('X', 'alpha'),
          ],
          screenPreview: 'tan⁻¹(3) → X',
          note: 'Biểu thức thuần nhất bậc nhất theo sin x và cos x nên giá trị không phụ thuộc vào góc phần tư của x.',
        },
        {
          stepNumber: 2,
          title: 'Nhập phân thức A theo biến X và bấm =',
          keys: [
            k('a/b', 'function'),
            k('5', 'number'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('3', 'number'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('▼', 'nav'),
            k('2', 'number'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('3', 'number'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: '4',
          note: 'Máy trả kết quả chính xác bằng 4.',
        },
      ],
      mathExplanation:
        'Vì $\\tan x = 3$ nên $\\cos x \\ne 0$. Chia cả tử và mẫu cho $\\cos x$: $A = \\frac{5\\tan x - 3}{2\\tan x - 3} = \\frac{5(3) - 3}{2(3) - 3} = \\frac{12}{3} = 4$.',
      manualSolution:
        'Do $\\tan x = 3$ xác định nên $\\cos x \\ne 0$. Chia cả tử số và mẫu số của $A$ cho $\\cos x$:\n' +
        '$$A = \\dfrac{5\\dfrac{\\sin x}{\\cos x} - 3}{2\\dfrac{\\sin x}{\\cos x} - 3} = \\dfrac{5\\tan x - 3}{2\\tan x - 3}.$$\n' +
        'Thay $\\tan x = 3$ ta được:\n' +
        '$$A = \\dfrac{5 \\cdot 3 - 3}{2 \\cdot 3 - 3} = \\dfrac{15 - 3}{6 - 3} = \\dfrac{12}{3} = 4.$$',
      commonMistake:
        'Lầm tưởng $\\sin x = 3, \\cos x = 1$ (bỏ qua hệ số tỉ lệ $\\sqrt{10}$) tuy tình cờ vẫn đúng với biểu thức đồng bậc, nhưng sẽ sai hoàn toàn nếu đề có thêm hằng số tự do.',
    },
    {
      id: 'q-2-3-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Với mọi giá trị của $x$ làm cho biểu thức có nghĩa, biểu thức lượng giác $$M = \\dfrac{\\sin x + \\sin 3x + \\sin 5x}{\\cos x + \\cos 3x + \\cos 5x}$$ rút gọn thành biểu thức nào sau đây?',
      hint: 'Dùng phím CALC thử một giá trị góc lẻ bất kỳ như X = 1.23 (Radian) cho biểu thức đề bài trừ đi từng đáp án; đáp án đúng cho hiệu bằng 0.',
      options: [
        { id: 'a', label: 'A', content: '$\\tan 3x$' },
        { id: 'b', label: 'B', content: '$\\cot 3x$' },
        { id: 'c', label: 'C', content: '$\\tan 2x$' },
        { id: 'd', label: 'D', content: '$\\tan 5x$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'CALC',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập hiệu M(X) - tan(3X) ở chế độ Radian',
          keys: [
            k('a/b', 'function'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('sin', 'function'),
            k('3', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('sin', 'function'),
            k('5', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('▼', 'nav'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('cos', 'function'),
            k('3', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('cos', 'function'),
            k('5', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('▶', 'nav'),
            k('-', 'operator'),
            k('tan', 'function'),
            k('3', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
          ],
          screenPreview: 'M(X) - tan(3X)',
          note: 'Kỹ thuật thử sai bằng CALC: nếu biểu thức rút gọn đúng thì hiệu bằng 0 tại mọi góc X bất kỳ.',
        },
        {
          stepNumber: 2,
          title: 'Bấm CALC tại X = 1.23 (góc lẻ tránh trùng hợp đặc biệt)',
          keys: [
            k('CALC', 'action'),
            k('1.23', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: '0',
          note: 'Hiệu ra đúng 0 (thử thêm X = 0.7 vẫn bằng 0). Chọn ngay đáp án A.',
        },
      ],
      mathExplanation:
        'Nhóm cặp ngoài cùng: $\\sin x + \\sin 5x = 2\\sin 3x\\cos 2x$ và $\\cos x + \\cos 5x = 2\\cos 3x\\cos 2x$. Đặt nhân tử chung $(2\\cos 2x + 1)$ ở cả tử và mẫu, rút gọn thu được $M = \\frac{\\sin 3x}{\\cos 3x} = \\tan 3x$. Chọn **A**.',
      manualSolution:
        'Ta áp dụng công thức biến đổi tổng thành tích cho số hạng đầu và số hạng cuối:\n' +
        '- **Bước 1 (Tử số):**\n' +
        '$$(\\sin 5x + \\sin x) + \\sin 3x = 2\\sin 3x\\cos 2x + \\sin 3x = \\sin 3x(2\\cos 2x + 1).$$\n' +
        '- **Bước 2 (Mẫu số):**\n' +
        '$$(\\cos 5x + \\cos x) + \\cos 3x = 2\\cos 3x\\cos 2x + \\cos 3x = \\cos 3x(2\\cos 2x + 1).$$\n' +
        '- **Bước 3:** Rút gọn nhân tử chung $(2\\cos 2x + 1)$ (khác $0$ do điều kiện xác định):\n' +
        '$$M = \\dfrac{\\sin 3x}{\\cos 3x} = \\tan 3x.$$\n' +
        'Chọn **A**.',
      commonMistake:
        'Chọn giá trị thử đặc biệt như $X = 0$ hoặc $X = \\pi/4$ khi bấm `CALC`, khiến nhiều đáp án cùng ra $0$ (ví dụ $\\tan 2x, \\tan 3x, \\tan 5x$ đều bằng $0$ tại $X = 0$). Luôn chọn số lẻ như $1{,}23$!',
    },
    {
      id: 'q-2-3-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Xét tính đúng sai của các đẳng thức và bất đẳng thức lượng giác sau (có thể kiểm chứng nhanh bằng Casio ở chế độ Độ hoặc Radian):',
      hint: 'Kiểm tra câu (a) ở chế độ Độ (D), câu (b) bằng CALC X = 1.23, câu (c) bằng tan⁻¹(1/2) + tan⁻¹(1/3), và câu (d) bằng điều kiện √(a²+b²).',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: '$\\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\cos 80^\\circ = \\dfrac{1}{8}$.',
          isTrue: true,
          explanation: 'Nhân và chia cho $2\\sin 20^\\circ$: $\\frac{\\sin 40^\\circ\\cos 40^\\circ\\cos 80^\\circ}{2\\sin 20^\\circ} = \\frac{\\sin 160^\\circ}{8\\sin 20^\\circ} = \\frac{1}{8}$.',
        },
        {
          id: 'b',
          label: 'b',
          content: '$\\sin^4 x + \\cos^4 x = 1 - \\dfrac{1}{2}\\sin^2 2x$ đúng với mọi $x \\in \\mathbb{R}$.',
          isTrue: true,
          explanation: 'Ta có $(\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x\\cos^2 x = 1 - \\frac{1}{2}(2\\sin x\\cos x)^2 = 1 - \\frac{1}{2}\\sin^2 2x$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Nếu hai góc nhọn $a, b \\in \\left(0; \\dfrac{\\pi}{2}\\right)$ thỏa mãn $\\tan a = \\dfrac{1}{2}$ và $\\tan b = \\dfrac{1}{3}$ thì $a + b = \\dfrac{\\pi}{3}$.',
          isTrue: false,
          explanation: 'Ta có $\\tan(a+b) = \\frac{1/2 + 1/3}{1 - 1/6} = 1 \\Rightarrow a + b = \\frac{\\pi}{4} \\ne \\frac{\\pi}{3}$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Giá trị lớn nhất của hàm số $y = 3\\sin x + 4\\cos x + 2$ trên $\\mathbb{R}$ bằng $7$.',
          isTrue: true,
          explanation: 'Vì $|3\\sin x + 4\\cos x| \\le \\sqrt{3^2 + 4^2} = 5$ nên $\\max y = 5 + 2 = 7$.',
        },
      ],
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra mệnh đề (a) ở chế độ Độ (D)',
          keys: [
            k('cos', 'function'),
            k('20', 'number'),
            k(')', 'operator'),
            k('×', 'operator'),
            k('cos', 'function'),
            k('40', 'number'),
            k(')', 'operator'),
            k('×', 'operator'),
            k('cos', 'function'),
            k('80', 'number'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: '0.125  (= 1/8)',
          note: 'Xác nhận ngay mệnh đề (a) đúng.',
        },
        {
          stepNumber: 2,
          title: 'Kiểm tra mệnh đề (c) ở chế độ Radian (R)',
          keys: [
            k('SHIFT', 'shift'),
            k('tan', 'function'),
            k('0.5', 'number'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('SHIFT', 'shift'),
            k('tan', 'function'),
            k('a/b', 'function'),
            k('1', 'number'),
            k('▼', 'nav'),
            k('3', 'number'),
            k('▶', 'nav'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: '1/4 π  (≠ 1/3 π)',
          note: 'Máy trả thẳng 1/4 π nên (c) sai. Kiểm tra (b) bằng CALC X=1.23 ra 0, (d) bằng √(3²+4²)+2 = 7. Kết luận: a, b, d Đúng; c Sai.',
        },
      ],
      mathExplanation:
        'Ta có $\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ = \\frac{1}{8}$ (a Đúng), $\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2 2x$ (b Đúng), $\\tan(a+b) = 1 \\Rightarrow a+b = \\frac{\\pi}{4}$ (c Sai), và $\\max(3\\sin x + 4\\cos x + 2) = 5 + 2 = 7$ (d Đúng).',
      manualSolution:
        '- **Mệnh đề (a):** Đặt $A = \\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ$. Nhân hai vế với $8\\sin 20^\\circ$:\n' +
        '$$8\\sin 20^\\circ \\cdot A = 4\\sin 40^\\circ\\cos 40^\\circ\\cos 80^\\circ = 2\\sin 80^\\circ\\cos 80^\\circ = \\sin 160^\\circ = \\sin 20^\\circ \\implies A = \\dfrac{1}{8}$$ (**Đúng**).\n' +
        '- **Mệnh đề (b):** $\\sin^4 x + \\cos^4 x = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x\\cos^2 x = 1 - \\dfrac{1}{2}\\sin^2 2x$ (**Đúng**).\n' +
        '- **Mệnh đề (c):** $\\tan(a+b) = \\dfrac{\\frac{1}{2} + \\frac{1}{3}}{1 - \\frac{1}{2}\\cdot\\frac{1}{3}} = \\dfrac{5/6}{5/6} = 1$. Do $a+b \\in (0; \\pi)$ nên $a + b = \\dfrac{\\pi}{4} \\ne \\dfrac{\\pi}{3}$ (**Sai**).\n' +
        '- **Mệnh đề (d):** Theo bất đẳng thức Bunhiacopxki: $3\\sin x + 4\\cos x \\le \\sqrt{3^2+4^2}\\sqrt{\\sin^2 x+\\cos^2 x} = 5$, suy ra $\\max y = 5 + 2 = 7$ (**Đúng**).',
      commonMistake:
        'Ở mệnh đề (d), học sinh hay cộng trực tiếp $3 + 4 + 2 = 9$ mà quên rằng $\\sin x$ và $\\cos x$ không thể đồng thời đạt giá trị $1$.',
    },
    {
      id: 'q-2-3-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'algebra-prob',
      prompt:
        'Biết $\\sin x + \\cos x = \\dfrac{1}{2}$. Tính giá trị chính xác của biểu thức $Q = 16(\\sin^3 x + \\cos^3 x)$.',
      hint: 'Bình phương hai vế của sin x + cos x = 1/2 để tìm tích sin x·cos x, sau đó áp dụng hằng đẳng thức a³ + b³ = (a + b)(a² - ab + b²).',
      acceptedAnswers: ['11'],
      placeholder: 'Nhập số nguyên (vd: 11)',
      casioModeHint: 'SOLVE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Dò một nghiệm x bằng SHIFT SOLVE (chế độ R) và lưu vào X',
          keys: [
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('ALPHA', 'alpha'),
            k('CALC', 'action'),
            k('0.5', 'number'),
            k('SHIFT', 'shift'),
            k('CALC', 'action'),
            k('1', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'X ≈ 1.9948  ;  L-R = 0',
          note: 'Sau khi SHIFT SOLVE xong, giá trị nghiệm chính xác đã tự động lưu sẵn trong biến X.',
        },
        {
          stepNumber: 2,
          title: 'Tính trực tiếp 16(sin(X)³ + cos(X)³)',
          keys: [
            k('16', 'number'),
            k('(', 'operator'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('x³', 'function'),
            k('+', 'operator'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('x³', 'function'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: '11',
          note: 'Biểu thức đối xứng chỉ phụ thuộc vào tổng sin x + cos x nên mọi nghiệm x đều cho đúng kết quả 11.',
        },
      ],
      mathExplanation:
        'Từ $(\\sin x + \\cos x)^2 = \\frac{1}{4} \\Rightarrow 1 + 2\\sin x\\cos x = \\frac{1}{4} \\Rightarrow \\sin x\\cos x = -\\frac{3}{8}$. Suy ra $\\sin^3 x + \\cos^3 x = \\frac{1}{2}\\left(1 + \\frac{3}{8}\\right) = \\frac{11}{16}$, do đó $Q = 16 \\cdot \\frac{11}{16} = 11$.',
      manualSolution:
        'Ta dùng hằng đẳng thức bậc ba kết hợp $\\sin^2 x + \\cos^2 x = 1$:\n' +
        '- **Bước 1:** Bình phương hai vế giả thiết:\n' +
        '$$(\\sin x + \\cos x)^2 = \\dfrac{1}{4} \\iff 1 + 2\\sin x\\cos x = \\dfrac{1}{4} \\iff \\sin x\\cos x = -\\dfrac{3}{8}.$$\n' +
        '- **Bước 2:** Khai triển tổng lập phương:\n' +
        '$$\\sin^3 x + \\cos^3 x = (\\sin x + \\cos x)(\\sin^2 x - \\sin x\\cos x + \\cos^2 x) = \\dfrac{1}{2}\\left(1 - \\left(-\\dfrac{3}{8}\\right)\\right) = \\dfrac{1}{2} \\cdot \\dfrac{11}{8} = \\dfrac{11}{16}.$$\n' +
        '- **Bước 3:** Nhân với $16$: $Q = 16 \\cdot \\dfrac{11}{16} = 11$.',
      commonMistake:
        'Quên đổi dấu trừ trước tích $\\sin x\\cos x = -\\frac{3}{8}$ trong ngoặc $(1 - \\sin x\\cos x)$, tính nhầm thành $1 - \\frac{3}{8} = \\frac{5}{8}$ dẫn đến kết quả sai là $5$.',
    },
  ],

  // ===========================================================================
  // BÀI 2.4: PT LƯỢNG GIÁC & ĐẾM NGHIỆM TRÊN ĐOẠN BẰNG TABLE
  // ===========================================================================
  'lesson-2-4': [
    {
      id: 'q-2-4-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Số nghiệm thực của phương trình $\\sin 2x = \\dfrac{\\sqrt{3}}{2}$ trên đoạn $[0; 2\\pi]$ là bao nhiêu?',
      hint: 'Chuyển máy sang Radian (R), dùng MENU 8 (TABLE) nhập f(X) = sin(2X) - √3/2 trên [0; 2π] với Step = π/12 để đếm số lần f(X) = 0.',
      options: [
        { id: 'a', label: 'A', content: '$2$' },
        { id: 'b', label: 'B', content: '$3$' },
        { id: 'c', label: 'C', content: '$4$' },
        { id: 'd', label: 'D', content: '$6$' },
      ],
      correctOptionId: 'c',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Vào chế độ TABLE (MENU 8) ở chế độ Radian',
          keys: [
            k('MENU', 'menu'),
            k('8', 'number'),
            k('sin', 'function'),
            k('2', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('a/b', 'function'),
            k('√', 'function'),
            k('3', 'number'),
            k('▼', 'nav'),
            k('2', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'f(X) = sin(2X) - √3/2',
          note: 'Nhấn = bỏ qua g(X) (hoặc tắt g(X) trong SHIFT+MENU để quét được tối đa 45 dòng).',
        },
        {
          stepNumber: 2,
          title: 'Thiết lập Start = 0, End = 2π, Step = π/12 và đếm số nghiệm',
          keys: [
            k('0', 'number'),
            k('=', 'equals'),
            k('2', 'number'),
            k('SHIFT', 'shift'),
            k('π', 'function'),
            k('=', 'equals'),
            k('SHIFT', 'shift'),
            k('π', 'function'),
            k('÷', 'operator'),
            k('12', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'f(X)=0 tại π/6, π/3, 7π/6, 4π/3',
          note: 'Dò cột f(X) thấy đúng 4 vị trí bằng 0. Chọn đáp án C.',
        },
      ],
      mathExplanation:
        'Với $x \\in [0; 2\\pi]$ thì $2x \\in [0; 4\\pi]$ gồm đúng $2$ vòng tròn lượng giác. Trên mỗi vòng $[0; 2\\pi]$, phương trình $\\sin t = \\frac{\\sqrt{3}}{2}$ có $2$ nghiệm, nên tổng cộng có $2 \\times 2 = 4$ nghiệm. Chọn **C**.',
      manualSolution:
        'Giải phương trình lượng giác cơ bản:\n' +
        '- **Bước 1:** $\\sin 2x = \\dfrac{\\sqrt{3}}{2} \\iff \\left[\\begin{array}{l} 2x = \\dfrac{\\pi}{3} + k2\\pi \\\\ 2x = \\dfrac{2\\pi}{3} + k2\\pi \\end{array}\\right. \\iff \\left[\\begin{array}{l} x = \\dfrac{\\pi}{6} + k\\pi \\\\ x = \\dfrac{\\pi}{3} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$.\n' +
        '- **Bước 2:** Xét điều kiện $x \\in [0; 2\\pi]$:\n' +
        '  + Họ $x = \\dfrac{\\pi}{6} + k\\pi$ nhận $k \\in \\{0; 1\\} \\Rightarrow x \\in \\left\\{\\dfrac{\\pi}{6}; \\dfrac{7\\pi}{6}\\right\\}$.\n' +
        '  + Họ $x = \\dfrac{\\pi}{3} + k\\pi$ nhận $k \\in \\{0; 1\\} \\Rightarrow x \\in \\left\\{\\dfrac{\\pi}{3}; \\dfrac{4\\pi}{3}\\right\\}$.\n' +
        '- **Bước 3:** Tổng cộng có **4** nghiệm phân biệt. Chọn **C**.',
      commonMistake:
        'Quên chia chu kỳ $k2\\pi$ cho $2$ khi giải $2x = \\frac{\\pi}{3} + k2\\pi$ (viết nhầm thành $x = \\frac{\\pi}{6} + k2\\pi$), dẫn đến đếm thiếu còn $2$ nghiệm.',
    },
    {
      id: 'q-2-4-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Biết tổng tất cả các nghiệm của phương trình $2\\cos^2 x - 3\\cos x + 1 = 0$ thuộc đoạn $[0; 2\\pi]$ có dạng $k\\pi$. Tìm giá trị của $k$.',
      hint: 'Giải phương trình bậc 2 theo cos x được cos x = 1 hoặc cos x = 1/2, sau đó liệt kê đủ các nghiệm trên đoạn đóng [0; 2π] (đừng quên hai đầu mút 0 và 2π).',
      acceptedAnswers: ['4'],
      placeholder: 'Nhập số nguyên (vd: 4)',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Giải phương trình bậc 2 theo ẩn t = cos x bằng MENU 9 -> 2 -> 2',
          keys: [
            k('MENU', 'menu'),
            k('9', 'number'),
            k('2', 'number'),
            k('2', 'number'),
            k('2', 'number'),
            k('=', 'equals'),
            k('-3', 'number'),
            k('=', 'equals'),
            k('1', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 't₁ = 1 ; t₂ = 1/2',
          note: 'Suy ra cos x = 1 hoặc cos x = 1/2.',
        },
        {
          stepNumber: 2,
          title: 'Dùng MENU 8 (TABLE) quét [0; 2π] với Step = π/6 để liệt kê nghiệm',
          keys: [
            k('MENU', 'menu'),
            k('8', 'number'),
            k('2', 'number'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('x²', 'function'),
            k('-', 'operator'),
            k('3', 'number'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('1', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'f(X)=0 tại 0, π/3, 5π/3, 2π',
          note: 'Tổng 4 nghiệm là 0 + π/3 + 5π/3 + 2π = 4π, suy ra k = 4.',
        },
      ],
      mathExplanation:
        'Phương trình tương đương $(\\cos x - 1)(2\\cos x - 1) = 0$. Trên đoạn $[0; 2\\pi]$: $\\cos x = 1 \\Rightarrow x \\in \\{0; 2\\pi\\}$; $\\cos x = \\frac{1}{2} \\Rightarrow x \\in \\{\\frac{\\pi}{3}; \\frac{5\\pi}{3}\\}$. Tổng các nghiệm là $0 + 2\\pi + \\frac{\\pi}{3} + \\frac{5\\pi}{3} = 4\\pi \\Rightarrow k = 4$.',
      manualSolution:
        'Ta giải phương trình bậc hai theo $\\cos x$:\n' +
        '- **Bước 1:** $2\\cos^2 x - 3\\cos x + 1 = 0 \\iff (\\cos x - 1)(2\\cos x - 1) = 0 \\iff \\left[\\begin{array}{l} \\cos x = 1 \\\\ \\cos x = \\dfrac{1}{2} \\end{array}\\right.$.\n' +
        '- **Bước 2:** Tìm tất cả nghiệm thuộc đoạn đóng $[0; 2\\pi]$:\n' +
        '  + $\\cos x = 1 \\iff x = k2\\pi \\xrightarrow{x \\in [0; 2\\pi]} x \\in \\{0; 2\\pi\\}$.\n' +
        '  + $\\cos x = \\dfrac{1}{2} \\iff x = \\pm\\dfrac{\\pi}{3} + k2\\pi \\xrightarrow{x \\in [0; 2\\pi]} x \\in \\left\\{\\dfrac{\\pi}{3}; \\dfrac{5\\pi}{3}\\right\\}$.\n' +
        '- **Bước 3:** Tổng tất cả các nghiệm là $0 + 2\\pi + \\dfrac{\\pi}{3} + \\dfrac{5\\pi}{3} = 4\\pi$. Vậy $k = 4$.',
      commonMistake:
        'Bỏ sót đầu mút $x = 2\\pi$ (vì đề cho đoạn đóng $[0; 2\\pi]$ chứ không phải nửa khoảng $[0; 2\\pi)$), khiến tính tổng nhầm thành $2\\pi$ ($k = 2$).',
    },
    {
      id: 'q-2-4-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Số nghiệm thực của phương trình $\\cos 2x + 3\\sin x - 2 = 0$ trên khoảng $(0; 3\\pi)$ là bao nhiêu?',
      hint: 'Đưa cos 2x = 1 - 2sin²x để giải theo sin x, rồi kiểm tra lại bằng TABLE trên (0; 3π) với Step = π/6.',
      options: [
        { id: 'a', label: 'A', content: '$4$' },
        { id: 'b', label: 'B', content: '$5$' },
        { id: 'c', label: 'C', content: '$6$' },
        { id: 'd', label: 'D', content: '$7$' },
      ],
      correctOptionId: 'c',
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Lập bảng TABLE hàm f(X) = cos(2X) + 3sin(X) - 2 ở chế độ Radian',
          keys: [
            k('MENU', 'menu'),
            k('8', 'number'),
            k('cos', 'function'),
            k('2', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('+', 'operator'),
            k('3', 'number'),
            k('sin', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('2', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'f(X) = cos(2X)+3sin(X)-2',
          note: 'Đặt Start = 0, End = 3π, Step = π/6 (19 dòng, rất gọn trong bộ nhớ TABLE).',
        },
        {
          stepNumber: 2,
          title: 'Đếm số điểm X ∈ (0; 3π) làm f(X) = 0',
          keys: [
            k('0', 'number'),
            k('=', 'equals'),
            k('3', 'number'),
            k('SHIFT', 'shift'),
            k('π', 'function'),
            k('=', 'equals'),
            k('SHIFT', 'shift'),
            k('π', 'function'),
            k('÷', 'operator'),
            k('6', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: 'X = π/6, π/2, 5π/6, 13π/6, 5π/2, 17π/6',
          note: 'Đếm đủ 6 lần f(X) = 0 bên trong khoảng (0; 3π). Chọn C.',
        },
      ],
      mathExplanation:
        'Thay $\\cos 2x = 1 - 2\\sin^2 x$ được $2\\sin^2 x - 3\\sin x + 1 = 0 \\iff \\sin x = 1$ hoặc $\\sin x = \\frac{1}{2}$. Trên $(0; 3\\pi)$, $\\sin x = 1$ có $2$ nghiệm ($\\frac{\\pi}{2}, \\frac{5\\pi}{2}$) và $\\sin x = \\frac{1}{2}$ có $4$ nghiệm ($\\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{13\\pi}{6}, \\frac{17\\pi}{6}$). Tổng cộng có $6$ nghiệm. Chọn **C**.',
      manualSolution:
        'Sử dụng công thức nhân đôi $\\cos 2x = 1 - 2\\sin^2 x$:\n' +
        '- **Bước 1:** Phương trình trở thành:\n' +
        '$$(1 - 2\\sin^2 x) + 3\\sin x - 2 = 0 \\iff 2\\sin^2 x - 3\\sin x + 1 = 0 \\iff \\left[\\begin{array}{l} \\sin x = 1 \\\\ \\sin x = \\dfrac{1}{2} \\end{array}\\right.$$\n' +
        '- **Bước 2:** Đếm nghiệm trên khoảng $(0; 3\\pi)$ (gồm $1{,}5$ vòng tròn lượng giác):\n' +
        '  + Với $\\sin x = 1 \\iff x = \\dfrac{\\pi}{2} + k2\\pi$: có $2$ nghiệm là $\\dfrac{\\pi}{2}$ và $\\dfrac{5\\pi}{2}$.\n' +
        '  + Với $\\sin x = \\dfrac{1}{2} \\iff x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\dfrac{5\\pi}{6} + k2\\pi$: có $4$ nghiệm là $\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}, \\dfrac{13\\pi}{6}, \\dfrac{17\\pi}{6}$.\n' +
        '- **Bước 3:** Tổng số nghiệm trên $(0; 3\\pi)$ là $2 + 4 = 6$. Chọn **C**.',
      commonMistake:
        'Khi dùng TABLE để bước nhảy quá lớn (ví dụ $\\text{Step} = \\pi/3$) sẽ nhảy qua các nghiệm $\\frac{\\pi}{6}, \\frac{\\pi}{2}$ nơi đồ thị tiếp xúc trục hoành ($\\sin x = 1$ là nghiệm kép không đổi dấu!), dẫn đến đếm sót nghiệm.',
    },
    {
      id: 'q-2-4-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Xét phương trình lượng giác $\\sin 3x - \\cos x = 0$ trên đoạn $[0; \\pi]$. Đánh giá tính đúng sai của các khẳng định sau:',
      hint: 'Đưa về sin 3x = sin(π/2 - x) rồi giải hai họ nghiệm; kiểm chứng lại bằng TABLE trên [0; π] với Step = π/8.',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Phương trình đã cho tương đương với $\\sin 3x = \\sin\\left(\\dfrac{\\pi}{2} - x\\right)$.',
          isTrue: true,
          explanation: 'Vì hai góc phụ nhau có $\\cos x = \\sin\\left(\\frac{\\pi}{2} - x\\right)$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Trên đoạn $[0; \\pi]$, phương trình có đúng $4$ nghiệm phân biệt.',
          isTrue: false,
          explanation: 'Trên $[0; \\pi]$, phương trình chỉ có $3$ nghiệm là $\\frac{\\pi}{8}, \\frac{\\pi}{4}, \\frac{5\\pi}{8}$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Nghiệm nhỏ nhất của phương trình trên đoạn $[0; \\pi]$ là $x = \\dfrac{\\pi}{8}$.',
          isTrue: true,
          explanation: 'Trong 3 nghiệm $\\frac{\\pi}{8} < \\frac{\\pi}{4} < \\frac{5\\pi}{8}$, nghiệm nhỏ nhất là $\\frac{\\pi}{8}$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Tổng tất cả các nghiệm của phương trình trên đoạn $[0; \\pi]$ bằng $\\pi$.',
          isTrue: true,
          explanation: 'Tổng 3 nghiệm là $\\frac{\\pi}{8} + \\frac{\\pi}{4} + \\frac{5\\pi}{8} = \\frac{1 + 2 + 5}{8}\\pi = \\pi$.',
        },
      ],
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Quét TABLE hàm f(X) = sin(3X) - cos(X) trên [0; π]',
          keys: [
            k('MENU', 'menu'),
            k('8', 'number'),
            k('sin', 'function'),
            k('3', 'number'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('-', 'operator'),
            k('cos', 'function'),
            k('X', 'alpha'),
            k(')', 'operator'),
            k('=', 'equals'),
          ],
          screenPreview: 'Start=0 ; End=π ; Step=π/8',
          note: 'Chọn Step = π/8 (chỉ có 9 dòng) giúp hiện chính xác từng nghiệm bội của π/8.',
        },
        {
          stepNumber: 2,
          title: 'Đọc bảng giá trị f(X) để kiểm tra cả 4 mệnh đề',
          keys: [k('▼', 'nav'), k('▼', 'nav'), k('▼', 'nav')],
          screenPreview: 'f(X)=0 tại X = π/8, 2π/8 (=π/4), 5π/8',
          note: 'Chỉ có đúng 3 nghiệm (nên b Sai), nhỏ nhất là π/8 (c Đúng) và tổng bằng 8π/8 = π (d Đúng).',
        },
      ],
      mathExplanation:
        'Phương trình $\\sin 3x = \\sin(\\frac{\\pi}{2} - x)$ cho hai họ nghiệm $x = \\frac{\\pi}{8} + \\frac{k\\pi}{2}$ và $x = \\frac{\\pi}{4} + k\\pi$. Trên $[0; \\pi]$ có 3 nghiệm: $\\frac{\\pi}{8}, \\frac{\\pi}{4}, \\frac{5\\pi}{8}$ với tổng bằng $\\pi$. Vậy: (a) Đúng, (b) Sai, (c) Đúng, (d) Đúng.',
      manualSolution:
        'Ta đưa phương trình về dạng $\\sin u = \\sin v$:\n' +
        '- **Bước 1:** $\\sin 3x = \\cos x = \\sin\\left(\\dfrac{\\pi}{2} - x\\right)$ (**a Đúng**).\n' +
        '- **Bước 2:** Giải hai họ nghiệm:\n' +
        '$$\\left[\\begin{array}{l} 3x = \\dfrac{\\pi}{2} - x + k2\\pi \\\\ 3x = \\pi - \\left(\\dfrac{\\pi}{2} - x\\right) + k2\\pi \\end{array}\\right. \\iff \\left[\\begin{array}{l} x = \\dfrac{\\pi}{8} + \\dfrac{k\\pi}{2} \\\\ x = \\dfrac{\\pi}{4} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z}).$$\n' +
        '- **Bước 3:** Xét $x \\in [0; \\pi]$:\n' +
        '  + Họ 1 nhận $k \\in \\{0; 1\\} \\Rightarrow x \\in \\left\\{\\dfrac{\\pi}{8}; \\dfrac{5\\pi}{8}\\right\\}$.\n' +
        '  + Họ 2 nhận $k = 0 \\Rightarrow x = \\dfrac{\\pi}{4}$.\n' +
        'Vậy có đúng $3$ nghiệm (**b Sai**), nghiệm nhỏ nhất là $\\dfrac{\\pi}{8}$ (**c Đúng**), tổng 3 nghiệm là $\\dfrac{\\pi}{8} + \\dfrac{2\\pi}{8} + \\dfrac{5\\pi}{8} = \\pi$ (**d Đúng**).',
      commonMistake:
        'Nhầm rằng $k = 2$ ở họ thứ nhất ($\\frac{\\pi}{8} + \\pi = \\frac{9\\pi}{8}$) vẫn thuộc $[0; \\pi]$ hoặc giải sai họ thứ hai thành $2x = \\frac{\\pi}{2} + k\\pi$.',
    },
    {
      id: 'q-2-4-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'algebra-prob',
      prompt:
        'Có bao nhiêu giá trị nguyên của tham số $m$ để phương trình $m\\sin x + (m - 1)\\cos x = 2m - 1$ có nghiệm thực?',
      hint: 'Phương trình cổ điển a·sin x + b·cos x = c có nghiệm khi và chỉ khi a² + b² ≥ c². Giải bất phương trình bậc 2 theo m bằng MENU A -> 2.',
      acceptedAnswers: ['2'],
      placeholder: 'Nhập số nguyên (vd: 2)',
      casioModeHint: 'EQN',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Thiết lập bất phương trình điều kiện a² + b² ≥ c²',
          keys: [k('MENU', 'menu'), k('A', 'alpha'), k('2', 'number'), k('4', 'number')],
          screenPreview: '2m² - 2m ≤ 0',
          note: 'Khai triển m² + (m - 1)² ≥ (2m - 1)² rút gọn được 2m² - 2m ≤ 0. Vào MENU A -> 2 -> 4 giải BPT bậc 2.',
        },
        {
          stepNumber: 2,
          title: 'Nhập hệ số (2, -2, 0) và đếm số nguyên m',
          keys: [
            k('2', 'number'),
            k('=', 'equals'),
            k('-2', 'number'),
            k('=', 'equals'),
            k('0', 'number'),
            k('=', 'equals'),
            k('=', 'equals'),
          ],
          screenPreview: '0 ≤ m ≤ 1',
          note: 'Chỉ có 2 giá trị nguyên của m là m = 0 và m = 1.',
        },
      ],
      mathExplanation:
        'Điều kiện có nghiệm của phương trình $a\\sin x + b\\cos x = c$ là $a^2 + b^2 \\ge c^2 \\iff m^2 + (m - 1)^2 \\ge (2m - 1)^2 \\iff 2m^2 - 2m \\le 0 \\iff 0 \\le m \\le 1$. Vậy có $2$ giá trị nguyên ($m \\in \\{0; 1\\}$).',
      manualSolution:
        'Phương trình bậc nhất đối với $\\sin x$ và $\\cos x$ dạng $a\\sin x + b\\cos x = c$ có nghiệm thực khi và chỉ khi $a^2 + b^2 \\ge c^2$:\n' +
        '- **Bước 1:** Thay $a = m, b = m - 1, c = 2m - 1$ vào điều kiện:\n' +
        '$$m^2 + (m - 1)^2 \\ge (2m - 1)^2.$$\n' +
        '- **Bước 2:** Khai triển hai vế:\n' +
        '$$m^2 + (m^2 - 2m + 1) \\ge 4m^2 - 4m + 1 \\iff 2m^2 - 2m \\le 0 \\iff m(m - 1) \\le 0 \\iff 0 \\le m \\le 1.$$\n' +
        '- **Bước 3:** Do $m \\in \\mathbb{Z}$ nên $m \\in \\{0; 1\\}$. Vậy có đúng **2** giá trị nguyên của $m$.',
      commonMistake:
        'Nhớ nhầm điều kiện thành $a^2 + b^2 > c^2$ (bỏ dấu bằng) nên loại mất cả hai nghiệm $m = 0$ và $m = 1$ (khi $m=0$ phương trình là $-\\cos x = -1$ vẫn có nghiệm $x = k2\\pi$!).',
    },
  ],

  // ===========================================================================
  // BÀI 3.1: TỔ HỢP, CHỈNH HỢP, NHỊ THỨC NEWTON & XÁC SUẤT
  // ===========================================================================
  'lesson-3-1': [
    {
      id: 'q-3-1-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Tìm hệ số của số hạng chứa $x^5$ trong khai triển nhị thức Newton của biểu thức $\\left(2x - \\dfrac{1}{x}\\right)^9$ ($x \\ne 0$).',
      hint: 'Số hạng tổng quát có lũy thừa x^(9 - 2k). Giải 9 - 2k = 5 tìm k = 2, sau đó bấm 9C2 × 2^7 × (-1)^2 bằng phím nCr.',
      options: [
        { id: 'a', label: 'A', content: '$4608$' },
        { id: 'b', label: 'B', content: '$-4608$' },
        { id: 'c', label: 'C', content: '$2304$' },
        { id: 'd', label: 'D', content: '$9216$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Xác định chỉ số k từ số mũ của x',
          keys: [k('9', 'number'), k('-', 'operator'), k('2', 'number'), k('k', 'text'), k('=', 'equals'), k('5', 'number')],
          screenPreview: '9 - 2k = 5  →  k = 2',
          note: 'Số hạng thứ k+1 có dạng C(9,k)·(2x)^(9-k)·(-x⁻¹)^k = C(9,k)·2^(9-k)·(-1)^k·x^(9-2k). Suy ra k = 2.',
        },
        {
          stepNumber: 2,
          title: 'Bấm máy tính hệ số bằng phím tổ hợp nCr (SHIFT + ÷)',
          keys: [
            k('9', 'number'),
            k('SHIFT', 'shift'),
            k('÷', 'operator'),
            k('2', 'number'),
            k('×', 'operator'),
            k('2', 'number'),
            k('x■', 'function'),
            k('7', 'number'),
            k('▶', 'nav'),
            k('×', 'operator'),
            k('(', 'operator'),
            k('-1', 'number'),
            k(')', 'operator'),
            k('x²', 'function'),
            k('=', 'equals'),
          ],
          screenPreview: '9C2 × 2⁷ × (-1)² = 4608',
          note: 'Kết quả ra chính xác 4608. Chọn A.',
        },
      ],
      mathExplanation:
        'Số hạng tổng quát là $C_9^k \\cdot 2^{9-k} \\cdot (-1)^k \\cdot x^{9-2k}$. Cho $9 - 2k = 5 \\Rightarrow k = 2$. Hệ số cần tìm là $C_9^2 \\cdot 2^7 \\cdot (-1)^2 = 36 \\cdot 128 = 4608$. Chọn **A**.',
      manualSolution:
        'Ta viết số hạng tổng quát thứ $k + 1$ ($0 \\le k \\le 9$) của khai triển:\n' +
        '- **Bước 1:** $$T_{k+1} = C_9^k (2x)^{9-k} \\left(-\\dfrac{1}{x}\\right)^k = C_9^k \\cdot 2^{9-k} \\cdot (-1)^k \\cdot x^{9 - 2k}.$$\n' +
        '- **Bước 2:** Số hạng chứa $x^5$ ứng với $9 - 2k = 5 \\iff k = 2$.\n' +
        '- **Bước 3:** Thay $k = 2$, hệ số của $x^5$ là:\n' +
        '$$C_9^2 \\cdot 2^{9-2} \\cdot (-1)^2 = \\dfrac{9 \\cdot 8}{2} \\cdot 128 \\cdot 1 = 36 \\cdot 128 = 4608.$$\n' +
        'Chọn **A**.',
      commonMistake:
        'Quên nâng hệ số $2$ lên lũy thừa $2^{9-k}$ (chỉ bấm $C_9^2 \\cdot 2$) hoặc quên đóng ngoặc $(-1)^2$ trên máy tính khiến máy hiểu thành $-(1^2) = -1$ và ra đáp án nhiễu **B**.',
    },
    {
      id: 'q-3-1-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Từ tập các chữ số $\\{0, 1, 2, 3, 4, 5\\}$, có thể lập được bao nhiêu số tự nhiên **chẵn** gồm $4$ chữ số đôi một khác nhau?',
      hint: 'Chia làm 2 trường hợp: chữ số tận cùng bằng 0 (dùng 5P3) và chữ số tận cùng thuộc {2, 4} (chọn chữ số đầu khác 0, khác chữ số cuối, rồi dùng 4P2).',
      acceptedAnswers: ['156'],
      placeholder: 'Nhập số nguyên (vd: 156)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập biểu thức đếm 2 trường hợp bằng phím chỉnh hợp nPr (SHIFT + ×)',
          keys: [
            k('5', 'number'),
            k('SHIFT', 'shift'),
            k('×', 'operator'),
            k('3', 'number'),
            k('+', 'operator'),
            k('2', 'number'),
            k('×', 'operator'),
            k('4', 'number'),
            k('×', 'operator'),
            k('4', 'number'),
            k('SHIFT', 'shift'),
            k('×', 'operator'),
            k('2', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '5P3 + 2×4×4P2 = 156',
          note: 'TH1 (tận cùng 0): 5P3 = 60 số; TH2 (tận cùng 2 hoặc 4): 2×4×4P2 = 96 số. Tổng 60 + 96 = 156 số.',
        },
      ],
      mathExplanation:
        'Gọi số cần tìm là $\\overline{abcd}$. TH1: $d = 0$ có $A_5^3 = 60$ số. TH2: $d \\in \\{2; 4\\}$ ($2$ cách), $a \\ne 0, d$ ($4$ cách), chọn $\\overline{bc}$ có $A_4^2 = 12$ cách $\\Rightarrow 2 \\cdot 4 \\cdot 12 = 96$ số. Tổng cộng $60 + 96 = 156$ số.',
      manualSolution:
        'Gọi số tự nhiên chẵn có $4$ chữ số đôi một khác nhau là $\\overline{abcd}$ ($a \\ne 0$):\n' +
        '- **Trường hợp 1 ($d = 0$):** Chọn $3$ chữ số còn lại từ $5$ chữ số $\\{1,2,3,4,5\\}$ và xếp thứ tự có $A_5^3 = 5 \\cdot 4 \\cdot 3 = 60$ số.\n' +
        '- **Trường hợp 2 ($d \\in \\{2, 4\\}$):**\n' +
        '  + Chọn $d$: có $2$ cách.\n' +
        '  + Chọn $a \\ne 0$ và $a \\ne d$: có $4$ cách.\n' +
        '  + Chọn và xếp $b, c$ từ $4$ chữ số còn lại: có $A_4^2 = 4 \\cdot 3 = 12$ cách.\n' +
        '  Suy ra có $2 \\cdot 4 \\cdot 12 = 96$ số.\n' +
        '- **Kết luận:** Theo quy tắc cộng, tổng số số lập được là $60 + 96 = 156$ số.',
      commonMistake:
        'Gộp chung $d \\in \\{0, 2, 4\\}$ vào một trường hợp duy nhất rồi nhân $3 \\cdot 4 \\cdot A_4^2 = 144$, sai vì khi $d = 0$ thì chữ số đầu $a$ có tới $5$ cách chọn chứ không phải $4$.',
    },
    {
      id: 'q-3-1-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Một hộp chứa $6$ viên bi đỏ, $5$ viên bi xanh và $4$ viên bi vàng (các viên bi có kích thước giống nhau). Lấy ngẫu nhiên đồng thời $3$ viên bi từ hộp. Tính xác suất để $3$ viên bi lấy ra có **đủ cả $3$ màu**.',
      hint: 'Không gian mẫu là 15C3. Biến cố đủ 3 màu tức mỗi màu lấy đúng 1 viên: 6C1 × 5C1 × 4C1.',
      options: [
        { id: 'a', label: 'A', content: '$\\dfrac{24}{91}$' },
        { id: 'b', label: 'B', content: '$\\dfrac{12}{91}$' },
        { id: 'c', label: 'C', content: '$\\dfrac{24}{455}$' },
        { id: 'd', label: 'D', content: '$\\dfrac{67}{91}$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập trực tiếp phân số xác suất bằng phím a/b và nCr',
          keys: [
            k('a/b', 'function'),
            k('6', 'number'),
            k('×', 'operator'),
            k('5', 'number'),
            k('×', 'operator'),
            k('4', 'number'),
            k('▼', 'nav'),
            k('15', 'number'),
            k('SHIFT', 'shift'),
            k('÷', 'operator'),
            k('3', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '(6×5×4) / 15C3 = 24/91',
          note: 'Máy tự động rút gọn 120/455 về phân số tối giản 24/91. Chọn A.',
        },
      ],
      mathExplanation:
        'Tổng số bi là $6 + 5 + 4 = 15$, nên $n(\\Omega) = C_{15}^3 = 455$. Số cách lấy 3 bi đủ 3 màu là $C_6^1 \\cdot C_5^1 \\cdot C_4^1 = 120$. Xác suất cần tìm là $P = \\frac{120}{455} = \\frac{24}{91}$. Chọn **A**.',
      manualSolution:
        'Ta áp dụng định nghĩa xác suất cổ điển:\n' +
        '- **Bước 1:** Tổng số viên bi trong hộp là $6 + 5 + 4 = 15$. Số phần tử không gian mẫu là:\n' +
        '$$n(\\Omega) = C_{15}^3 = \\dfrac{15 \\cdot 14 \\cdot 13}{3 \\cdot 2 \\cdot 1} = 455.$$\n' +
        '- **Bước 2:** Gọi $A$ là biến cố "3 bi lấy ra có đủ cả 3 màu" (tức gồm 1 đỏ, 1 xanh, 1 vàng):\n' +
        '$$n(A) = C_6^1 \\cdot C_5^1 \\cdot C_4^1 = 6 \\cdot 5 \\cdot 4 = 120.$$\n' +
        '- **Bước 3:** Xác suất của biến cố $A$ là:\n' +
        '$$P(A) = \\dfrac{120}{455} = \\dfrac{24}{91}.$$\n' +
        'Chọn **A**.',
      commonMistake:
        'Dùng quy tắc cộng ($6 + 5 + 4 = 15$) thay vì quy tắc nhân ($6 \\times 5 \\times 4 = 120$) khi chọn đồng thời 1 đỏ, 1 xanh và 1 vàng.',
    },
    {
      id: 'q-3-1-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Xét khai triển nhị thức Newton $(1 + 2x)^6 = a_0 + a_1 x + a_2 x^2 + \\dots + a_6 x^6$. Đánh giá tính đúng sai của các khẳng định sau:',
      hint: 'Dùng MENU 8 (TABLE) nhập f(X) = 6CX · 2^X với X từ 0 đến 6 (Step = 1) để xem toàn bộ 7 hệ số a₀..a₆ cùng lúc.',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Tổng tất cả các hệ số $a_0 + a_1 + a_2 + \\dots + a_6$ bằng $729$.',
          isTrue: true,
          explanation: 'Thay $x = 1$ vào khai triển ta có $a_0 + a_1 + \\dots + a_6 = (1 + 2)^6 = 3^6 = 729$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Hệ số của $x^3$ trong khai triển là $a_3 = 160$.',
          isTrue: true,
          explanation: 'Ta có $a_3 = C_6^3 \\cdot 2^3 = 20 \\cdot 8 = 160$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Tổng các hệ số ứng với lũy thừa bậc chẵn $a_0 + a_2 + a_4 + a_6$ bằng $364$.',
          isTrue: false,
          explanation: 'Ta có $a_0 + a_2 + a_4 + a_6 = \\frac{(1+2)^6 + (1-2)^6}{2} = \\frac{729 + 1}{2} = 365 \\ne 364$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Hệ số lớn nhất trong khai triển là $a_4 = 240$.',
          isTrue: true,
          explanation: 'Các hệ số lần lượt là $1, 12, 60, 160, 240, 192, 64$, nên lớn nhất là $a_4 = 240$.',
        },
      ],
      casioModeHint: 'TABLE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Dùng TABLE liệt kê toàn bộ hệ số aₖ = 6Ck · 2^k',
          keys: [
            k('MENU', 'menu'),
            k('8', 'number'),
            k('6', 'number'),
            k('SHIFT', 'shift'),
            k('÷', 'operator'),
            k('X', 'alpha'),
            k('×', 'operator'),
            k('2', 'number'),
            k('x■', 'function'),
            k('X', 'alpha'),
            k('=', 'equals'),
          ],
          screenPreview: 'Start=0 ; End=6 ; Step=1',
          note: 'Bảng TABLE hiển thị ngay: a₀=1, a₁=12, a₂=60, a₃=160, a₄=240, a₅=192, a₆=64.',
        },
        {
          stepNumber: 2,
          title: 'Kiểm tra trực tiếp các tổng từ bảng giá trị',
          keys: [k('▼', 'nav'), k('▼', 'nav'), k('▼', 'nav')],
          screenPreview: 'max = a₄ = 240 ; a₀+a₂+a₄+a₆ = 365',
          note: 'Thấy ngay a₃ = 160 (b Đúng), max = a₄ = 240 (d Đúng), tổng chẵn = 1+60+240+64 = 365 ≠ 364 (c Sai), tổng tất cả = 3⁶ = 729 (a Đúng).',
        },
      ],
      mathExplanation:
        'Hệ số tổng quát $a_k = C_6^k 2^k$. Tổng tất cả hệ số là $3^6 = 729$ (a Đúng), $a_3 = 160$ (b Đúng), tổng hệ số bậc chẵn là $\\frac{3^6 + (-1)^6}{2} = 365$ (c Sai), và $\\max a_k = a_4 = 240$ (d Đúng).',
      manualSolution:
        'Khai triển $(1 + 2x)^6 = \\displaystyle\\sum_{k=0}^{6} C_6^k 2^k x^k \\Rightarrow a_k = C_6^k 2^k$:\n' +
        '- **Mệnh đề (a):** Cho $x = 1$: $a_0 + a_1 + \\dots + a_6 = (1 + 2)^6 = 3^6 = 729$ (**Đúng**).\n' +
        '- **Mệnh đề (b):** $a_3 = C_6^3 \\cdot 2^3 = 20 \\cdot 8 = 160$ (**Đúng**).\n' +
        '- **Mệnh đề (c):** Cho $x = -1$: $a_0 - a_1 + a_2 - a_3 + a_4 - a_5 + a_6 = (-1)^6 = 1$. Cộng hai đẳng thức rồi chia $2$:\n' +
        '$$a_0 + a_2 + a_4 + a_6 = \\dfrac{729 + 1}{2} = 365 \\ne 364$$ (**Sai**).\n' +
        '- **Mệnh đề (d):** Tính trực tiếp: $a_0=1, a_1=12, a_2=60, a_3=160, a_4=240, a_5=192, a_6=64$. Hệ số lớn nhất là $a_4 = 240$ (**Đúng**).',
      commonMistake:
        'Ở mệnh đề (c), quên tính $(-1)^6 = +1$ (lại lấy $729 - 1 = 728$ rồi chia $2$ ra $364$, là tổng hệ số bậc **lẻ** chứ không phải bậc chẵn!).',
    },
    {
      id: 'q-3-1-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'algebra-prob',
      prompt:
        'Gieo đồng thời $3$ con xúc xắc cân đối và đồng chất. Biết xác suất để tổng số chấm xuất hiện trên $3$ mặt bằng $10$ là phân số tối giản $\\dfrac{a}{b}$ ($a, b \\in \\mathbb{N}^*$). Tính giá trị của $a + b$.',
      hint: 'Tổng số kết quả là 6³ = 216. Liệt kê các bộ 3 số từ 1 đến 6 có tổng bằng 10 rồi đếm số hoán vị của mỗi bộ.',
      acceptedAnswers: ['9'],
      placeholder: 'Nhập số nguyên (vd: 9)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính số trường hợp thuận lợi theo công thức chia kẹo Euler trừ ngoại lệ',
          keys: [
            k('9', 'number'),
            k('SHIFT', 'shift'),
            k('÷', 'operator'),
            k('2', 'number'),
            k('-', 'operator'),
            k('3', 'number'),
            k('×', 'operator'),
            k('3', 'number'),
            k('SHIFT', 'shift'),
            k('÷', 'operator'),
            k('2', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '9C2 - 3×3C2 = 27',
          note: 'Số nghiệm nguyên dương của x+y+z=10 là 9C2 = 36; trừ đi 3×3C2 = 9 bộ có một biến ≥ 7, còn đúng 27 bộ.',
        },
        {
          stepNumber: 2,
          title: 'Rút gọn xác suất 27 / 6³ trên Casio',
          keys: [
            k('a/b', 'function'),
            k('27', 'number'),
            k('▼', 'nav'),
            k('6', 'number'),
            k('x³', 'function'),
            k('=', 'equals'),
          ],
          screenPreview: '1/8',
          note: 'Phân số tối giản là a/b = 1/8, suy ra a + b = 1 + 8 = 9.',
        },
      ],
      mathExplanation:
        'Không gian mẫu có $6^3 = 216$ phần tử. Số bộ $(x, y, z) \\in \\{1..6\\}^3$ thỏa $x + y + z = 10$ là $27$. Xác suất là $\\frac{27}{216} = \\frac{1}{8}$, nên $a + b = 1 + 8 = 9$.',
      manualSolution:
        'Gọi kết quả gieo $3$ con xúc xắc lần lượt là $(x; y; z)$ với $x, y, z \\in \\{1; 2; 3; 4; 5; 6\\}$:\n' +
        '- **Bước 1:** Số phần tử không gian mẫu là $n(\\Omega) = 6^3 = 216$.\n' +
        '- **Bước 2:** Liệt kê tất cả các bộ không phân biệt thứ tự có tổng bằng $10$ và tính số hoán vị:\n' +
        '  + Ba số khác nhau: $\\{6, 3, 1\\}$, $\\{5, 4, 1\\}$, $\\{5, 3, 2\\}$ $\\Rightarrow 3 \\times 3! = 18$ bộ.\n' +
        '  + Có hai số giống nhau: $\\{6, 2, 2\\}$, $\\{4, 4, 2\\}$, $\\{4, 3, 3\\}$ $\\Rightarrow 3 \\times \\dfrac{3!}{2!} = 9$ bộ.\n' +
        '  Tổng số trường hợp thuận lợi là $18 + 9 = 27$.\n' +
        '- **Bước 3:** Xác suất là $P = \\dfrac{27}{216} = \\dfrac{1}{8} \\implies a = 1, b = 8 \\implies a + b = 9$.',
      commonMistake:
        'Đếm sót hoán vị (chỉ đếm $6$ bộ không thứ tự thay vì $27$ bộ có thứ tự) hoặc quên trừ các nghiệm có giá trị $\\ge 7$ khi dùng bài toán chia kẹo Euler.',
    },
  ],

  // ===========================================================================
  // BÀI 3.2: THỐNG KÊ MẪU SỐ LIỆU GHÉP NHÓM (MENU 6)
  // ===========================================================================
  'lesson-3-2': [
    {
      id: 'q-3-2-11',
      type: 'multiple-choice',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Thời gian hoàn thành một bài kiểm tra (đơn vị: phút) của $40$ thí sinh được cho trong bảng ghép nhóm sau:\n- $[20; 30)$: $6$ thí sinh\n- $[30; 40)$: $14$ thí sinh\n- $[40; 50)$: $12$ thí sinh\n- $[50; 60)$: $8$ thí sinh\n\nTính số trung bình cộng $\\bar{x}$ của mẫu số liệu ghép nhóm trên.',
      hint: 'Bật cột tần số Freq (SHIFT + MENU -> ▼ -> 3 -> 1), vào MENU 6 -> 1 nhập giá trị đại diện (25, 35, 45, 55) và tần số (6, 14, 12, 8), rồi bấm OPTN -> 2.',
      options: [
        { id: 'a', label: 'A', content: '$40{,}5$' },
        { id: 'b', label: 'B', content: '$41{,}0$' },
        { id: 'c', label: 'C', content: '$39{,}5$' },
        { id: 'd', label: 'D', content: '$42{,}5$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'STAT',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Bật cột tần số (Frequency ON) và vào MENU 6 -> 1 (1-Variable)',
          keys: [
            k('SHIFT', 'shift'),
            k('MENU', 'menu'),
            k('▼', 'nav'),
            k('3', 'number'),
            k('1', 'number'),
            k('MENU', 'menu'),
            k('6', 'number'),
            k('1', 'number'),
          ],
          screenPreview: 'Cột x | Cột Freq',
          note: 'Luôn bật Frequency ON trước khi nhập bảng tần số ghép nhóm.',
        },
        {
          stepNumber: 2,
          title: 'Nhập giá trị đại diện ở cột x và tần số ở cột Freq, rồi xem kết quả',
          keys: [
            k('25', 'number'),
            k('=', 'equals'),
            k('35', 'number'),
            k('=', 'equals'),
            k('45', 'number'),
            k('=', 'equals'),
            k('55', 'number'),
            k('=', 'equals'),
            k('OPTN', 'action'),
            k('2', 'number'),
          ],
          screenPreview: 'x̄ = 40.5  ;  n = 40',
          note: 'Sau khi nhập đủ cột Freq (6, 14, 12, 8), bấm OPTN -> 2 (1-Variable Calc) đọc ngay x̄ = 40.5. Chọn A.',
        },
      ],
      mathExplanation:
        'Giá trị đại diện của các nhóm lần lượt là $25, 35, 45, 55$. Số trung bình cộng là $\\bar{x} = \\frac{25\\cdot 6 + 35\\cdot 14 + 45\\cdot 12 + 55\\cdot 8}{40} = \\frac{1620}{40} = 40{,}5$. Chọn **A**.',
      manualSolution:
        'Ta tính giá trị đại diện $c_i = \\dfrac{a_i + b_i}{2}$ cho từng nhóm:\n' +
        '- Các giá trị đại diện lần lượt là: $c_1 = 25$, $c_2 = 35$, $c_3 = 45$, $c_4 = 55$.\n' +
        '- Cỡ mẫu: $n = 6 + 14 + 12 + 8 = 40$.\n' +
        '- Số trung bình cộng của mẫu số liệu ghép nhóm là:\n' +
        '$$\\bar{x} = \\dfrac{25 \\cdot 6 + 35 \\cdot 14 + 45 \\cdot 12 + 55 \\cdot 8}{40} = \\dfrac{150 + 490 + 540 + 440}{40} = \\dfrac{1620}{40} = 40{,}5.$$\n' +
        'Chọn **A**.',
      commonMistake:
        'Nhập đầu mút trái ($20, 30, 40, 50$) thay vì giá trị đại diện trung điểm ($25, 35, 45, 55$) vào cột $x$ của `MENU 6`, khiến $\\bar{x}$ bị hụt đi đúng $5$ đơn vị.',
    },
    {
      id: 'q-3-2-12',
      type: 'short-answer',
      difficulty: 'medium',
      topicDomain: 'algebra-prob',
      prompt:
        'Khảo sát thời gian tự học mỗi tuần (đơn vị: giờ) của $50$ học sinh thu được bảng ghép nhóm:\n- $[0; 4)$: $5$ học sinh\n- $[4; 8)$: $15$ học sinh\n- $[8; 12)$: $20$ học sinh\n- $[12; 16)$: $10$ học sinh\n\nTính trung vị $M_e$ của mẫu số liệu ghép nhóm trên.',
      hint: 'Xác định nhóm chứa trung vị (chứa phần tử thứ n/2 = 25 là nhóm [8; 12)), sau đó áp dụng công thức M_e = u_m + ((n/2 - C)/n_m)·h.',
      acceptedAnswers: ['9', '9.0'],
      placeholder: 'Nhập số (vd: 9)',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Xác định các tham số của nhóm chứa trung vị [8; 12)',
          keys: [k('50', 'number'), k('÷', 'operator'), k('2', 'number'), k('=', 'equals')],
          screenPreview: 'n/2 = 25  (20 < 25 ≤ 40)',
          note: 'Tần số tích lũy: 5, 20, 40, 50. Do 20 < 25 ≤ 40 nên nhóm chứa trung vị là [8; 12) với uₘ = 8, C = 20, nₘ = 20, h = 4.',
        },
        {
          stepNumber: 2,
          title: 'Bấm công thức nội suy trung vị',
          keys: [
            k('8', 'number'),
            k('+', 'operator'),
            k('a/b', 'function'),
            k('25', 'number'),
            k('-', 'operator'),
            k('20', 'number'),
            k('▼', 'nav'),
            k('20', 'number'),
            k('▶', 'nav'),
            k('×', 'operator'),
            k('4', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: '9',
          note: 'Chú ý: không đọc Med trực tiếp từ MENU 6 vì Casio tính trung vị dữ liệu rời rạc theo đại diện, khác công thức nội suy ghép nhóm SGK!',
        },
      ],
      mathExplanation:
        'Cỡ mẫu $n = 50 \\Rightarrow \\frac{n}{2} = 25$. Tần số tích lũy trước nhóm $[8; 12)$ là $C = 5 + 15 = 20$, tần số nhóm là $n_m = 20$, độ dài $h = 4$. Do đó $M_e = 8 + \\frac{25 - 20}{20} \\cdot 4 = 9$.',
      manualSolution:
        'Ta lập cột tần số tích lũy: $cf_1 = 5$, $cf_2 = 20$, $cf_3 = 40$, $cf_4 = 50$.\n' +
        '- **Bước 1:** Vì $\\dfrac{n}{2} = \\dfrac{50}{2} = 25$ thỏa mãn $20 < 25 \\le 40$, nên nhóm chứa trung vị là $[8; 12)$.\n' +
        '- **Bước 2:** Xác định các thông số: đầu mút trái $u_m = 8$, tần số tích lũy ngay trước đó $C = 20$, tần số nhóm $n_m = 20$, độ dài nhóm $h = 12 - 8 = 4$.\n' +
        '- **Bước 3:** Áp dụng công thức tính trung vị mẫu ghép nhóm:\n' +
        '$$M_e = u_m + \\dfrac{\\frac{n}{2} - C}{n_m} \\cdot h = 8 + \\dfrac{25 - 20}{20} \\cdot 4 = 8 + 1 = 9.$$',
      commonMistake:
        'Bấm `MENU 6` rồi lấy luôn giá trị `Med = 10` mà máy tính hiển thị — đây là bẫy rất phổ biến vì `MENU 6` chỉ lấy trung vị của dãy giá trị đại diện rời rạc, KHÔNG áp dụng công thức nội suy tuyến tính của mẫu ghép nhóm!',
    },
    {
      id: 'q-3-2-13',
      type: 'multiple-choice',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Chiều cao (đơn vị: cm) của $40$ cây giống trong vườn ươm được thống kê ở bảng ghép nhóm sau:\n- $[10; 20)$: $4$ cây\n- $[20; 30)$: $12$ cây\n- $[30; 40)$: $16$ cây\n- $[40; 50)$: $8$ cây\n\nTính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ của mẫu số liệu ghép nhóm trên.',
      hint: 'Tìm nhóm chứa Q₁ (vị trí n/4 = 10) và nhóm chứa Q₃ (vị trí 3n/4 = 30), áp dụng công thức nội suy rồi lấy Q₃ - Q₁.',
      options: [
        { id: 'a', label: 'A', content: '$13{,}75$' },
        { id: 'b', label: 'B', content: '$12{,}5$' },
        { id: 'c', label: 'C', content: '$15{,}0$' },
        { id: 'd', label: 'D', content: '$14{,}25$' },
      ],
      correctOptionId: 'a',
      casioModeHint: 'COMP',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Tính tứ phân vị thứ nhất Q₁ và lưu vào biến A',
          keys: [
            k('20', 'number'),
            k('+', 'operator'),
            k('a/b', 'function'),
            k('10', 'number'),
            k('-', 'operator'),
            k('4', 'number'),
            k('▼', 'nav'),
            k('12', 'number'),
            k('▶', 'nav'),
            k('×', 'operator'),
            k('10', 'number'),
            k('STO', 'action'),
            k('A', 'alpha'),
          ],
          screenPreview: '25 → A  (Q₁ = 25)',
          note: 'Với n/4 = 10 ∈ (4; 16], nhóm chứa Q₁ là [20; 30) với C = 4, n₁ = 12, h = 10.',
        },
        {
          stepNumber: 2,
          title: 'Tính Q₃, lưu vào B rồi lấy B - A',
          keys: [
            k('30', 'number'),
            k('+', 'operator'),
            k('a/b', 'function'),
            k('30', 'number'),
            k('-', 'operator'),
            k('16', 'number'),
            k('▼', 'nav'),
            k('16', 'number'),
            k('▶', 'nav'),
            k('×', 'operator'),
            k('10', 'number'),
            k('STO', 'action'),
            k('B', 'alpha'),
          ],
          screenPreview: '38.75 → B  ;  B - A = 13.75',
          note: 'Với 3n/4 = 30 ∈ (16; 32], nhóm chứa Q₃ là [30; 40). Bấm ALPHA B - ALPHA A = 13.75. Chọn A.',
        },
      ],
      mathExplanation:
        'Tần số tích lũy: $4, 16, 32, 40$. Ta có $Q_1 = 20 + \\frac{10 - 4}{12}\\cdot 10 = 25$ và $Q_3 = 30 + \\frac{30 - 16}{16}\\cdot 10 = 38{,}75$. Khoảng tứ phân vị $\\Delta_Q = 38{,}75 - 25 = 13{,}75$. Chọn **A**.',
      manualSolution:
        'Cỡ mẫu $n = 40$, dãy tần số tích lũy là $4; 16; 32; 40$:\n' +
        '- **Bước 1 (Tính $Q_1$):** Vì $\\dfrac{n}{4} = 10 \\in (4; 16]$ nên nhóm chứa $Q_1$ là $[20; 30)$ ($u = 20, C = 4, n_m = 12, h = 10$):\n' +
        '$$Q_1 = 20 + \\dfrac{10 - 4}{12} \\cdot 10 = 20 + 5 = 25.$$\n' +
        '- **Bước 2 (Tính $Q_3$):** Vì $\\dfrac{3n}{4} = 30 \\in (16; 32]$ nên nhóm chứa $Q_3$ là $[30; 40)$ ($u = 30, C = 16, n_m = 16, h = 10$):\n' +
        '$$Q_3 = 30 + \\dfrac{30 - 16}{16} \\cdot 10 = 30 + 8{,}75 = 38{,}75.$$\n' +
        '- **Bước 3:** Khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 38{,}75 - 25 = 13{,}75$. Chọn **A**.',
      commonMistake:
        'Lấy nhầm `Q3 - Q1` trực tiếp từ màn hình `MENU 6` (ra $35 - 25 = 10$) thay vì dùng công thức nội suy ghép nhóm.',
    },
    {
      id: 'q-3-2-14',
      type: 'true-false',
      difficulty: 'hard',
      topicDomain: 'algebra-prob',
      prompt:
        'Điểm kiểm tra môn Toán của $20$ học sinh được ghép nhóm như sau:\n- $[4; 6)$: $4$ học sinh\n- $[6; 8)$: $10$ học sinh\n- $[8; 10)$: $6$ học sinh\n\nĐánh giá tính đúng sai của các khẳng định sau (phương sai và độ lệch chuẩn tính theo công thức SGK chia cho cỡ mẫu $n$):',
      hint: 'Vào MENU 6 -> 1 nhập cột x = (5, 7, 9) và Freq = (4, 10, 6) để đọc ngay x̄, σ²x, σx; riêng Mốt M_o tính bằng công thức ghép nhóm.',
      statements: [
        {
          id: 'a',
          label: 'a',
          content: 'Số trung bình cộng của mẫu số liệu là $\\bar{x} = 7{,}2$.',
          isTrue: true,
          explanation: 'Ta có $\\bar{x} = \\frac{5\\cdot 4 + 7\\cdot 10 + 9\\cdot 6}{20} = \\frac{144}{20} = 7{,}2$.',
        },
        {
          id: 'b',
          label: 'b',
          content: 'Phương sai của mẫu số liệu ghép nhóm (ký hiệu $\\sigma^2 x$ trên Casio) bằng $1{,}96$.',
          isTrue: true,
          explanation: 'Ta có $s^2 = \\frac{4(5-7{,}2)^2 + 10(7-7{,}2)^2 + 6(9-7{,}2)^2}{20} = \\frac{39{,}2}{20} = 1{,}96$.',
        },
        {
          id: 'c',
          label: 'c',
          content: 'Độ lệch chuẩn của mẫu số liệu bằng $1{,}6$.',
          isTrue: false,
          explanation: 'Độ lệch chuẩn là $\\sigma = \\sqrt{1{,}96} = 1{,}4 \\ne 1{,}6$.',
        },
        {
          id: 'd',
          label: 'd',
          content: 'Mốt của mẫu số liệu ghép nhóm là $M_o = 7{,}2$.',
          isTrue: true,
          explanation: 'Nhóm chứa mốt là $[6; 8)$ ($n_m = 10, n_{m-1} = 4, n_{m+1} = 6, h = 2$). Do đó $M_o = 6 + \\frac{10 - 4}{(10 - 4) + (10 - 6)}\\cdot 2 = 6 + 1{,}2 = 7{,}2$.',
        },
      ],
      casioModeHint: 'STAT',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập bảng giá trị đại diện (5, 7, 9) và tần số (4, 10, 6) vào MENU 6 -> 1',
          keys: [
            k('MENU', 'menu'),
            k('6', 'number'),
            k('1', 'number'),
            k('5', 'number'),
            k('=', 'equals'),
            k('7', 'number'),
            k('=', 'equals'),
            k('9', 'number'),
            k('=', 'equals'),
          ],
          screenPreview: 'x: 5, 7, 9  |  Freq: 4, 10, 6',
          note: 'Sau khi nhập đủ cột Freq, nhấn OPTN -> 2 (1-Variable Calc).',
        },
        {
          stepNumber: 2,
          title: 'Đọc các thông số x̄, σ²x, σx trên LCD',
          keys: [k('OPTN', 'action'), k('2', 'number')],
          screenPreview: 'x̄ = 7.2 ; σ²x = 1.96 ; σx = 1.4',
          note: 'Đọc ngay (a) Đúng, (b) Đúng, (c) Sai (vì σx = 1.4). Tính Mốt M_o = 6 + 6/(6+4)×2 = 7.2 nên (d) Đúng.',
        },
      ],
      mathExplanation:
        'Từ `MENU 6 -> 1` với đại diện $5, 7, 9$ và tần số $4, 10, 6$ đọc được $\\bar{x} = 7{,}2$, $\\sigma^2 = 1{,}96$, $\\sigma = 1{,}4$. Mốt $M_o = 6 + \\frac{6}{6+4}\\cdot 2 = 7{,}2$. Vậy: (a) Đúng, (b) Đúng, (c) Sai, (d) Đúng.',
      manualSolution:
        'Giá trị đại diện các nhóm là $5, 7, 9$ với cỡ mẫu $n = 4 + 10 + 6 = 20$:\n' +
        '- **Mệnh đề (a):** $\\bar{x} = \\dfrac{5\\cdot 4 + 7\\cdot 10 + 9\\cdot 6}{20} = \\dfrac{144}{20} = 7{,}2$ (**Đúng**).\n' +
        '- **Mệnh đề (b):** Phương sai:\n' +
        '$$s^2 = \\dfrac{4(5 - 7{,}2)^2 + 10(7 - 7{,}2)^2 + 6(9 - 7{,}2)^2}{20} = \\dfrac{19{,}36 + 0{,}4 + 19{,}44}{20} = \\dfrac{39{,}2}{20} = 1{,}96$$ (**Đúng**).\n' +
        '- **Mệnh đề (c):** Độ lệch chuẩn $s = \\sqrt{1{,}96} = 1{,}4 \\ne 1{,}6$ (**Sai**).\n' +
        '- **Mệnh đề (d):** Nhóm có tần số lớn nhất là $[6; 8)$ ($n_m = 10, n_{m-1} = 4, n_{m+1} = 6, h = 2$):\n' +
        '$$M_o = 6 + \\dfrac{10 - 4}{(10 - 4) + (10 - 6)} \\cdot 2 = 6 + \\dfrac{6}{10} \\cdot 2 = 7{,}2$$ (**Đúng**).',
      commonMistake:
        'Đọc nhầm giá trị `s²x` ($\\approx 2{,}063$, phương sai mẫu hiệu chỉnh chia cho $n - 1$) thay vì `σ²x` ($1{,}96$, chia cho $n$ theo chương trình Toán THPT Việt Nam).',
    },
    {
      id: 'q-3-2-15',
      type: 'short-answer',
      difficulty: 'tsa-challenge',
      topicDomain: 'algebra-prob',
      prompt:
        'Một mẫu số liệu ghép nhóm gồm $3$ nhóm $[0; 10)$, $[10; 20)$, $[20; 30)$ có tần số tương ứng là $4$, $a$, $6$ (với $a \\in \\mathbb{N}^*$). Biết số trung bình cộng của mẫu số liệu bằng $16$, tìm giá trị của $a$.',
      hint: 'Giá trị đại diện là 5, 15, 25. Lập phương trình (5·4 + 15·X + 25·6) / (4 + X + 6) = 16 rồi giải nhanh bằng SHIFT SOLVE.',
      acceptedAnswers: ['10'],
      placeholder: 'Nhập số nguyên dương (vd: 10)',
      casioModeHint: 'SOLVE',
      casioSteps: [
        {
          stepNumber: 1,
          title: 'Nhập phương trình số trung bình cộng theo ẩn X = a',
          keys: [
            k('a/b', 'function'),
            k('5', 'number'),
            k('×', 'operator'),
            k('4', 'number'),
            k('+', 'operator'),
            k('15', 'number'),
            k('X', 'alpha'),
            k('+', 'operator'),
            k('25', 'number'),
            k('×', 'operator'),
            k('6', 'number'),
            k('▼', 'nav'),
            k('4', 'number'),
            k('+', 'operator'),
            k('X', 'alpha'),
            k('+', 'operator'),
            k('6', 'number'),
            k('▶', 'nav'),
            k('ALPHA', 'alpha'),
            k('CALC', 'action'),
            k('16', 'number'),
          ],
          screenPreview: '(20 + 15X + 150)/(10 + X) = 16',
          note: 'Dùng ALPHA + CALC để nhập dấu "=" màu đỏ.',
        },
        {
          stepNumber: 2,
          title: 'Bấm SHIFT SOLVE tìm nghiệm X',
          keys: [k('SHIFT', 'shift'), k('CALC', 'action'), k('5', 'number'), k('=', 'equals')],
          screenPreview: 'X = 10  ;  L-R = 0',
          note: 'Máy giải ra chính xác a = 10.',
        },
      ],
      mathExplanation:
        'Với các giá trị đại diện $5, 15, 25$, ta có phương trình $\\frac{5\\cdot 4 + 15a + 25\\cdot 6}{4 + a + 6} = 16 \\iff 170 + 15a = 160 + 16a \\iff a = 10$.',
      manualSolution:
        'Ta tính giá trị đại diện của ba nhóm lần lượt là $c_1 = 5$, $c_2 = 15$, $c_3 = 25$ và tổng cỡ mẫu $n = 4 + a + 6 = 10 + a$:\n' +
        '- **Bước 1:** Áp dụng công thức số trung bình cộng:\n' +
        '$$\\bar{x} = \\dfrac{5 \\cdot 4 + 15a + 25 \\cdot 6}{10 + a} = 16.$$\n' +
        '- **Bước 2:** Rút gọn và nhân chéo (do $10 + a > 0$):\n' +
        '$$\\dfrac{170 + 15a}{10 + a} = 16 \\iff 170 + 15a = 16(10 + a) \\iff 170 + 15a = 160 + 16a \\iff a = 10.$$\n' +
        'Vậy $a = 10$.',
      commonMistake:
        'Quên cộng ẩn $a$ ở mẫu số cỡ mẫu $n = 4 + a + 6$ (lại chỉ chia cho $4 + 6 = 10$), khiến giải ra số âm vô lý.',
    },
  ],
};
