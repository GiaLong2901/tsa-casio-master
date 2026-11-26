import type { Lesson, Question, QuestionOption } from '../types/curriculum';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

function nCr(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - i + 1)) / i;
  }
  return Math.round(res);
}

function buildNumericOptions(
  correctVal: number,
  offsets: number[],
  formatFn: (v: number) => string = (v) => `$${v}$`
): { options: QuestionOption[]; correctOptionId: string } {
  const uniqueVals = new Set<number>([correctVal]);
  for (const off of offsets) {
    if (uniqueVals.size >= 4) break;
    const candidate = Number((correctVal + off).toFixed(4));
    if (!uniqueVals.has(candidate)) {
      uniqueVals.add(candidate);
    }
  }
  let extra = 1;
  while (uniqueVals.size < 4) {
    const candidate = Number((correctVal + extra * 2).toFixed(4));
    uniqueVals.add(candidate);
    extra++;
  }

  const arr = Array.from(uniqueVals);
  // Shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  const labels = ['A', 'B', 'C', 'D'];
  let correctOptionId = 'opt-0';
  const options: QuestionOption[] = arr.map((val, idx) => {
    const id = `opt-${idx}`;
    if (Math.abs(val - correctVal) < 1e-9) {
      correctOptionId = id;
    }
    return {
      id,
      label: labels[idx],
      content: formatFn(val),
    };
  });

  return { options, correctOptionId };
}

function genId(prefix: string): string {
  return `var-${prefix}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

// ---------------- TRACK 1: CALCULUS ----------------

function genDerivativeVariant(): Question {
  const a = randInt(1, 3);
  const b = randInt(-4, 4) || 2;
  const c = randInt(-5, 5) || -3;
  const x0 = randInt(-2, 3);
  const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
  const useShort = Math.random() < 0.4;

  const bTerm = b >= 0 ? `+ ${b}x^2` : `- ${Math.abs(b)}x^2`;
  const cTerm = c >= 0 ? `+ ${c}x` : `- ${Math.abs(c)}x`;
  const expr = `${a === 1 ? '' : a}x^3 ${bTerm} ${cTerm} + 1`;

  const base: Omit<Question, 'type' | 'options' | 'correctOptionId' | 'acceptedAnswers'> = {
    id: genId('deriv'),
    difficulty: 'easy',
    prompt: `Cho hàm số $f(x) = ${expr}$. Tính giá trị đạo hàm $f'(${x0})$ bằng máy tính Casio.`,
    casioModeHint: 'COMP',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Mở tính năng đạo hàm tại một điểm',
        keys: [
          { label: 'SHIFT', variant: 'shift' },
          { label: '∫dx', variant: 'function' },
        ],
        screenPreview: 'd/dx( □ )|x=□',
        note: 'Phím SHIFT + ∫dx gọi hàm tính đạo hàm số d/dx trên Casio fx-580VN X.',
      },
      {
        stepNumber: 2,
        title: `Nhập biểu thức và điểm x = ${x0}`,
        keys: [
          { label: expr.replace(/\^/g, '^'), variant: 'text' },
          { label: '▶', variant: 'nav' },
          { label: String(x0), variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `= ${ans}`,
        note: `Máy tính trả về trực tiếp giá trị chính xác $f'(${x0}) = ${ans}$.`,
      },
    ],
    mathExplanation: `Ta có đạo hàm $f'(x) = ${3 * a}x^2 ${2 * b >= 0 ? `+ ${2 * b}` : `- ${Math.abs(2 * b)}`}x ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}$. Thay $x = ${x0}$ ta được $f'(${x0}) = ${3 * a}(${x0})^2 ${2 * b >= 0 ? `+ ${2 * b}` : `- ${Math.abs(2 * b)}`}(${x0}) ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = ${ans}$.`,
  };

  if (useShort) {
    return {
      ...base,
      type: 'short-answer',
      acceptedAnswers: [String(ans)],
      numericTolerance: 1e-2,
      placeholder: 'Nhập giá trị f\'(x0)...',
    };
  }

  const { options, correctOptionId } = buildNumericOptions(ans, [-4, -2, 2, 4, 6]);
  return { ...base, type: 'multiple-choice', options, correctOptionId };
}

function genLimitVariant(): Question {
  // lim_{x -> a} (x^2 + (b-a)x - a*b) / (x - a) = a + b
  const a = randInt(1, 5);
  const b = randInt(2, 7);
  const sumCoef = b - a;
  const constTerm = -a * b;
  const ans = a + b;

  const midStr =
    sumCoef === 0
      ? ''
      : sumCoef > 0
        ? `+ ${sumCoef === 1 ? '' : sumCoef}x`
        : `- ${Math.abs(sumCoef) === 1 ? '' : Math.abs(sumCoef)}x`;

  const { options, correctOptionId } = buildNumericOptions(ans, [-2, -1, 1, 2, 3]);

  return {
    id: genId('lim'),
    type: 'multiple-choice',
    difficulty: 'medium',
    prompt: `Tính giới hạn $L = \\lim_{x \\to ${a}} \\frac{x^2 ${midStr} - ${Math.abs(constTerm)}}{x - ${a}}$.`,
    options,
    correctOptionId,
    casioModeHint: 'CALC',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Nhập biểu thức phân thức vào màn hình COMP',
        keys: [
          { label: 'a/b', variant: 'function' },
          { label: 'ALPHA', variant: 'alpha' },
          { label: 'X', variant: 'alpha' },
          { label: 'x²', variant: 'function' },
        ],
        screenPreview: `(X^2 ${midStr} - ${Math.abs(constTerm)}) / (X - ${a})`,
        note: 'Không thay trực tiếp x = ' + a + ' vì sẽ gây Math ERROR (dạng 0/0).',
      },
      {
        stepNumber: 2,
        title: `Dùng CALC với x = ${a} + 10^(-6)`,
        keys: [
          { label: 'CALC', variant: 'action' },
          { label: `${a}+10^-6`, variant: 'text' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `≈ ${ans}.000001`,
        note: `Giá trị xấp xỉ rất sát ${ans}, suy ra giới hạn $L = ${ans}$.`,
      },
    ],
    mathExplanation: `Phân tích tử số: $x^2 ${midStr} - ${Math.abs(constTerm)} = (x - ${a})(x + ${b})$. Rút gọn thừa số $(x - ${a})$ ta được $L = \\lim_{x \\to ${a}} (x + ${b}) = ${a} + ${b} = ${ans}$.`,
  };
}

function genExpLogVariant(): Question {
  // Solve base^(k*x + m) = base^p  => k*x + m = p
  const base = pick([2, 3, 5]);
  const xAns = randInt(1, 5);
  const k = pick([1, 2]);
  const m = randInt(-3, 3);
  const p = k * xAns + m;
  const rhs = Math.pow(base, p);

  const mStr = m === 0 ? '' : m > 0 ? `+ ${m}` : `- ${Math.abs(m)}`;
  const expStr = `${k === 1 ? '' : k}x ${mStr}`.trim();

  return {
    id: genId('explog'),
    type: 'short-answer',
    difficulty: 'medium',
    prompt: `Tìm nghiệm thực $x$ của phương trình mũ $${base}^{${expStr}} = ${rhs}$.`,
    acceptedAnswers: [String(xAns)],
    numericTolerance: 1e-2,
    placeholder: 'Nhập nghiệm x...',
    casioModeHint: 'SOLVE',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Nhập phương trình vào chế độ COMP',
        keys: [
          { label: String(base), variant: 'number' },
          { label: 'x^□', variant: 'function' },
          { label: expStr, variant: 'text' },
          { label: 'ALPHA', variant: 'alpha' },
          { label: 'CALC (=)', variant: 'alpha' },
          { label: String(rhs), variant: 'number' },
        ],
        screenPreview: `${base}^(${expStr}) = ${rhs}`,
        note: 'Dùng ALPHA + CALC để gõ dấu "=" của phương trình.',
      },
      {
        stepNumber: 2,
        title: 'Bấm SHIFT + CALC (SOLVE) để tìm nghiệm',
        keys: [
          { label: 'SHIFT', variant: 'shift' },
          { label: 'CALC', variant: 'action' },
          { label: '1', variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `X = ${xAns}`,
        note: `Máy tính giải nhanh ra nghiệm duy nhất $x = ${xAns}$.`,
      },
    ],
    mathExplanation: `Vì $${rhs} = ${base}^{${p}}$, phương trình tương đương với $${expStr} = ${p} \\Leftrightarrow x = ${xAns}$.`,
  };
}

function genIntegralVariant(): Question {
  // \int_0^b (3a x^2 + 2c x + d) dx = a b^3 + c b^2 + d b
  const a = randInt(1, 2);
  const c = randInt(1, 3);
  const d = randInt(1, 4);
  const b = randInt(1, 3);
  const ans = a * b * b * b + c * b * b + d * b;

  const { options, correctOptionId } = buildNumericOptions(ans, [-4, -2, 2, 4, 6]);

  return {
    id: genId('int'),
    type: 'multiple-choice',
    difficulty: 'easy',
    prompt: `Tính tích phân xác định $I = \\int_0^{${b}} (${3 * a}x^2 + ${2 * c}x + ${d})\\,dx$.`,
    options,
    correctOptionId,
    casioModeHint: 'COMP',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Bấm phím tích phân ∫dx và nhập hàm',
        keys: [
          { label: '∫dx', variant: 'function' },
          { label: `${3 * a}X^2+${2 * c}X+${d}`, variant: 'text' },
        ],
        screenPreview: `∫(${3 * a}X²+${2 * c}X+${d}, 0, ${b})`,
        note: 'Dùng phím điều hướng ▶ để chuyển sang cận dưới 0 và cận trên ' + b + '.',
      },
      {
        stepNumber: 2,
        title: 'Nhấn "=" để xem kết quả',
        keys: [{ label: '=', variant: 'equals' }],
        screenPreview: `= ${ans}`,
        note: `Tích phân xác định có giá trị đúng bằng ${ans}.`,
      },
    ],
    mathExplanation: `Nguyên hàm của hàm số là $F(x) = ${a === 1 ? '' : a}x^3 + ${c === 1 ? '' : c}x^2 + ${d}x$. Do đó $I = F(${b}) - F(0) = ${a}\\cdot${b}^3 + ${c}\\cdot${b}^2 + ${d}\\cdot${b} = ${ans}$.`,
  };
}

// ---------------- TRACK 2: ALGEBRA & PROB ----------------

function genSequenceVariant(): Question {
  // Arithmetic progression sum S_n = n/2 * (2u1 + (n-1)d)
  const u1 = randInt(2, 8);
  const d = randInt(2, 5);
  const n = randInt(8, 15);
  const ans = (n * (2 * u1 + (n - 1) * d)) / 2;

  return {
    id: genId('seq'),
    type: 'short-answer',
    difficulty: 'easy',
    prompt: `Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = ${u1}$ và công sai $d = ${d}$. Tính tổng $S_{${n}}$ của $${n}$ số hạng đầu tiên.`,
    acceptedAnswers: [String(ans)],
    numericTolerance: 1e-2,
    placeholder: 'Nhập tổng S_n...',
    casioModeHint: 'COMP',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Dùng phím tổng xích-ma Σ(',
        keys: [
          { label: 'SHIFT', variant: 'shift' },
          { label: 'log_□', variant: 'function' },
        ],
        screenPreview: `Σ(${u1}+(X-1)×${d}, 1, ${n})`,
        note: `Công thức số hạng tổng quát $u_x = ${u1} + (x-1)\\cdot${d}$. Cho $x$ chạy từ 1 đến ${n}.`,
      },
      {
        stepNumber: 2,
        title: 'Bấm "=" nhận kết quả',
        keys: [{ label: '=', variant: 'equals' }],
        screenPreview: `= ${ans}`,
        note: `Tổng $${n}$ số hạng đầu tiên là $S_{${n}} = ${ans}$.`,
      },
    ],
    mathExplanation: `Áp dụng công thức tổng cấp số cộng: $S_{${n}} = \\frac{${n}}{2}\\left(2u_1 + (${n}-1)d\\right) = \\frac{${n}}{2}\\left(2\\cdot${u1} + ${n - 1}\\cdot${d}\\right) = ${ans}$.`,
  };
}

function genTrigVariant(): Question {
  // Count roots of sin(k*x) = 0 on [0, 2*pi] -> 2k + 1 roots
  const k = randInt(2, 5);
  const ans = 2 * k + 1;
  const { options, correctOptionId } = buildNumericOptions(ans, [-2, -1, 1, 2]);

  return {
    id: genId('trig'),
    type: 'multiple-choice',
    difficulty: 'medium',
    prompt: `Số nghiệm của phương trình $\\sin(${k}x) = 0$ thuộc đoạn $[0; 2\\pi]$ là bao nhiêu?`,
    options,
    correctOptionId,
    casioModeHint: 'TABLE',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Chuyển máy sang chế độ Radian (R)',
        keys: [
          { label: 'SHIFT', variant: 'shift' },
          { label: 'MENU', variant: 'menu' },
        ],
        screenPreview: 'Angle Unit: RAD (R)',
        note: 'Khoảng xét là $[0; 2\\pi]$ nên bắt buộc chuyển sang Radian.',
      },
      {
        stepNumber: 2,
        title: 'Mở MENU 8 (TABLE) quét hàm sin(' + k + 'X)',
        keys: [
          { label: 'MENU', variant: 'menu' },
          { label: '8', variant: 'number' },
        ],
        screenPreview: `f(x)=sin(${k}x), Start=0, End=2π`,
        note: `Đếm số lần $f(x) = 0$ hoặc đổi dấu trên $[0; 2\\pi]$ sẽ thấy đủ ${ans} nghiệm.`,
      },
    ],
    mathExplanation: `$\\sin(${k}x) = 0 \\Leftrightarrow ${k}x = m\\pi \\Leftrightarrow x = \\frac{m\\pi}{${k}}$ ($m \\in \\mathbb{Z}$). Vì $0 \\le \\frac{m\\pi}{${k}} \\le 2\\pi \\Leftrightarrow 0 \\le m \\le ${2 * k}$, nên có $${2 * k} - 0 + 1 = ${ans}$ nghiệm.`,
  };
}

function genCombinatoricsVariant(): Question {
  const n = randInt(8, 12);
  const k = randInt(3, 4);
  const ans = nCr(n, k);
  const { options, correctOptionId } = buildNumericOptions(ans, [-15, -5, 5, 15, 30]);

  return {
    id: genId('comb'),
    type: 'multiple-choice',
    difficulty: 'easy',
    prompt: `Một câu lạc bộ STEM có $${n}$ thành viên. Có bao nhiêu cách chọn ra một đội gồm $${k}$ thành viên để tham dự kỳ thi TSA?`,
    options,
    correctOptionId,
    casioModeHint: 'COMP',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Bấm tổ hợp nCr bằng SHIFT + ÷',
        keys: [
          { label: String(n), variant: 'number' },
          { label: 'SHIFT', variant: 'shift' },
          { label: '÷', variant: 'operator' },
          { label: String(k), variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `${n}C${k} = ${ans}`,
        note: 'Chọn đội không phân biệt thứ tự nên dùng tổ hợp $C_n^k$ (phím nCr).',
      },
    ],
    mathExplanation: `Số cách chọn $${k}$ thành viên từ $${n}$ thành viên (không xét thứ tự) là $C_{${n}}^{${k}} = \\frac{${n}!}{${k}!(${n - k})!} = ${ans}$.`,
  };
}

function genStatsVariant(): Question {
  const f1 = randInt(3, 6);
  const f2 = randInt(5, 9);
  const f3 = randInt(4, 7);
  const f4 = randInt(2, 5);
  const total = f1 + f2 + f3 + f4;
  // Midpoints: 5, 7, 9, 11
  const weightedSum = 5 * f1 + 7 * f2 + 9 * f3 + 11 * f4;
  const mean = Number((weightedSum / total).toFixed(2));

  return {
    id: genId('stat'),
    type: 'short-answer',
    difficulty: 'medium',
    prompt: `Mẫu số liệu ghép nhóm có 4 lớp với giá trị đại diện lần lượt là $5, 7, 9, 11$ và tần số tương ứng là $${f1}, ${f2}, ${f3}, ${f4}$. Tính số trung bình $\\bar{x}$ (làm tròn đến 2 chữ số thập phân).`,
    acceptedAnswers: [mean.toFixed(2), String(mean)],
    numericTolerance: 0.02,
    placeholder: 'VD: 7.85',
    casioModeHint: 'STAT',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Mở chế độ Thống kê MENU 6 (STAT)',
        keys: [
          { label: 'MENU', variant: 'menu' },
          { label: '6', variant: 'number' },
        ],
        screenPreview: '1-Variable: nhập X và Freq',
        note: `Nhập các giá trị đại diện $5, 7, 9, 11$ và tần số $${f1}, ${f2}, ${f3}, ${f4}$.`,
      },
      {
        stepNumber: 2,
        title: 'Đọc kết quả số trung bình x̄',
        keys: [{ label: '=', variant: 'equals' }],
        screenPreview: `x̄ ≈ ${mean.toFixed(2)}`,
        note: `Tổng tần số $n = ${total}$, số trung bình $\\bar{x} = \\frac{${weightedSum}}{${total}} \\approx ${mean.toFixed(2)}$.`,
      },
    ],
    mathExplanation: `Ta có $n = ${f1} + ${f2} + ${f3} + ${f4} = ${total}$. Số trung bình: $\\bar{x} = \\frac{5\\cdot${f1} + 7\\cdot${f2} + 9\\cdot${f3} + 11\\cdot${f4}}{${total}} = \\frac{${weightedSum}}{${total}} \\approx ${mean.toFixed(2)}$.`,
  };
}

// ---------------- TRACK 3: GEOMETRY ----------------

function genVectorOxyzVariant(): Question {
  const u = [randInt(-3, 4), randInt(-3, 4), randInt(-3, 4)];
  const v = [randInt(-3, 4), randInt(-3, 4), randInt(-3, 4)];
  const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const { options, correctOptionId } = buildNumericOptions(dot, [-5, -2, 2, 5, 7]);

  return {
    id: genId('vec'),
    type: 'multiple-choice',
    difficulty: 'easy',
    prompt: `Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (${u[0]}; ${u[1]}; ${u[2]})$ và $\\vec{v} = (${v[0]}; ${v[1]}; ${v[2]})$. Tính tích vô hướng $\\vec{u} \\cdot \\vec{v}$.`,
    options,
    correctOptionId,
    casioModeHint: 'VECTOR',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Mở MENU 5 (VECTOR) và nhập VctA, VctB',
        keys: [
          { label: 'MENU', variant: 'menu' },
          { label: '5', variant: 'number' },
        ],
        screenPreview: `VctA=(${u.join(',')}), VctB=(${v.join(',')})`,
        note: 'Chọn kích thước 3 chiều cho cả hai vectơ.',
      },
      {
        stepNumber: 2,
        title: 'Chọn phép toán tích vô hướng (Dot Product)',
        keys: [{ label: '=', variant: 'equals' }],
        screenPreview: `VctA • VctB = ${dot}`,
        note: `Máy trả về nhanh kết quả tích vô hướng bằng ${dot}.`,
      },
    ],
    mathExplanation: `Tích vô hướng hai vectơ trong $Oxyz$: $\\vec{u} \\cdot \\vec{v} = (${u[0]})(${v[0]}) + (${u[1]})(${v[1]}) + (${u[2]})(${v[2]}) = ${dot}$.`,
  };
}

function genSolidVolumeVariant(): Question {
  // Pyramid volume V = 1/3 * B * h
  const side = randInt(3, 8);
  const h = randInt(2, 6) * 3;
  const vol = (side * side * h) / 3;

  return {
    id: genId('vol'),
    type: 'short-answer',
    difficulty: 'medium',
    prompt: `Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $a = ${side}$ và chiều cao $h = ${h}$. Tính thể tích $V$ của khối chóp.`,
    acceptedAnswers: [String(vol)],
    numericTolerance: 1e-2,
    placeholder: 'Nhập thể tích V...',
    casioModeHint: 'COMP',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Bấm công thức V = (1/3) × S_đáy × h',
        keys: [
          { label: '1', variant: 'number' },
          { label: '÷', variant: 'operator' },
          { label: '3', variant: 'number' },
          { label: '×', variant: 'operator' },
          { label: String(side), variant: 'number' },
          { label: 'x²', variant: 'function' },
          { label: '×', variant: 'operator' },
          { label: String(h), variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `= ${vol}`,
        note: 'Đáy là hình vuông cạnh a nên $S_{\\text{đáy}} = a^2$.',
      },
    ],
    mathExplanation: `Diện tích đáy hình vuông là $S = ${side}^2 = ${side * side}$. Thể tích khối chóp $V = \\frac{1}{3} S \\cdot h = \\frac{1}{3} \\cdot ${side * side} \\cdot ${h} = ${vol}$.`,
  };
}

// ---------------- TRACK 4: LOGIC & NUMBER THEORY ----------------

function genGcdLcmVariant(): Question {
  const k = randInt(3, 9);
  const p = pick([2, 3, 5, 7]);
  const q = pick([4, 5, 8, 9]);
  const a = k * p;
  const b = k * q;
  const ans = lcm(a, b);
  const g = gcd(a, b);

  const { options, correctOptionId } = buildNumericOptions(ans, [-k * 2, -k, k, k * 2]);

  return {
    id: genId('lcm'),
    type: 'multiple-choice',
    difficulty: 'easy',
    prompt: `Tìm bội chung nhỏ nhất $\\text{BCNN}(${a}, ${b})$ của hai số nguyên dương $${a}$ và $${b}$.`,
    options,
    correctOptionId,
    casioModeHint: 'COMP',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Gọi hàm LCM trên Casio fx-580VN X',
        keys: [
          { label: 'ALPHA', variant: 'alpha' },
          { label: '÷', variant: 'operator' },
          { label: String(a), variant: 'number' },
          { label: 'SHIFT', variant: 'shift' },
          { label: ')', variant: 'operator' },
          { label: String(b), variant: 'number' },
          { label: ')', variant: 'operator' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `LCM(${a}, ${b}) = ${ans}`,
        note: 'Phím SHIFT + ) tạo dấu phẩy "," ngăn cách hai số trong hàm LCM.',
      },
    ],
    mathExplanation: `Ta có $\\text{ƯCLN}(${a}, ${b}) = ${g}$. Áp dụng hệ thức $\\text{BCNN}(a, b) = \\frac{a \\cdot b}{\\text{ƯCLN}(a, b)} = \\frac{${a} \\cdot ${b}}{${g}} = ${ans}$.`,
  };
}

function genCompoundGrowthVariant(): Question {
  const P = randInt(2, 8) * 10; // million VND
  const r = pick([5, 6, 8, 10]); // % per year
  const n = randInt(3, 5);
  const ans = Number((P * Math.pow(1 + r / 100, n)).toFixed(2));

  return {
    id: genId('growth'),
    type: 'short-answer',
    difficulty: 'medium',
    prompt: `Một người gửi tiết kiệm $${P}$ triệu đồng với lãi suất kép $${r}\\%$/năm (lãi nhập gốc hằng năm). Hỏi sau $${n}$ năm người đó nhận được tổng cộng bao nhiêu triệu đồng? (Làm tròn đến 2 chữ số thập phân)`,
    acceptedAnswers: [ans.toFixed(2), String(ans)],
    numericTolerance: 0.05,
    unit: 'triệu đồng',
    placeholder: 'VD: 63.81',
    casioModeHint: 'COMP',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Bấm công thức lãi kép P × (1 + r%)^n',
        keys: [
          { label: String(P), variant: 'number' },
          { label: '×', variant: 'operator' },
          { label: `(1+${r / 100})^${n}`, variant: 'text' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `≈ ${ans.toFixed(2)}`,
        note: `Thay $P = ${P}$, $r = ${r / 100}$, $n = ${n}$ trực tiếp vào máy tính.`,
      },
    ],
    mathExplanation: `Áp dụng công thức lãi kép: $T = P(1 + r)^n = ${P}\\cdot(1 + ${r / 100})^{${n}} \\approx ${ans.toFixed(2)}$ triệu đồng.`,
  };
}

// ---------------- TRACK 1 (v3.0): BASICS & ALGEBRA ----------------

function genFractionCalcBasicsVariant(): Question {
  const a = randInt(2, 5);
  const b = randInt(1, 6);
  const c = randInt(2, 4);
  const x0 = randInt(2, 5);
  const num = a * x0 + b;
  const den = c;
  // Choose x0 so (a*x0 + b) is divisible by c or compute clean decimal
  const val = Number((num / den).toFixed(2));
  const { options, correctOptionId } = buildNumericOptions(val, [-1.5, -0.5, 0.5, 1.5]);

  return {
    id: genId('calc-basic'),
    type: 'multiple-choice',
    difficulty: 'very-easy',
    prompt: `Dùng phím phân số $\\frac{\\square}{\\square}$ và phím \`CALC\` trên Casio fx-580VN X, tính giá trị của biểu thức $P(x) = \\frac{${a}x + ${b}}{${c}}$ tại $x = ${x0}$ (làm tròn 2 chữ số thập phân nếu cần).`,
    options,
    correctOptionId,
    casioModeHint: 'CALC',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Nhập biểu thức phân số vào màn hình MathIO',
        keys: [
          { label: 'a/b', variant: 'function' },
          { label: `${a}X+${b}`, variant: 'text' },
          { label: '▼', variant: 'nav' },
          { label: String(c), variant: 'number' },
        ],
        screenPreview: `(${a}X+${b})/${c}`,
        note: 'Dùng phím mũi tên ▼ để di chuyển con trỏ xuống mẫu số.',
      },
      {
        stepNumber: 2,
        title: `Bấm CALC và nhập X = ${x0}`,
        keys: [
          { label: 'CALC', variant: 'action' },
          { label: String(x0), variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `= ${val}`,
        note: `Nhấn S<=>D nếu muốn chuyển giữa dạng phân số và số thập phân (${val}).`,
      },
    ],
    mathExplanation: `Thay $x = ${x0}$ vào biểu thức ta có $P(${x0}) = \\frac{${a}\\cdot${x0} + ${b}}{${c}} = \\frac{${num}}{${c}} = ${val}$.`,
  };
}

function genQuadraticEqnVariant(): Question {
  // (x - r1)(x - r2) = x^2 - (r1+r2)x + r1*r2 = 0
  const r1 = randInt(1, 5);
  const r2 = randInt(r1 + 1, 8);
  const sum = r1 + r2;
  const prod = r1 * r2;

  return {
    id: genId('eqn-quad'),
    type: 'short-answer',
    difficulty: 'easy',
    prompt: `Giải phương trình bậc hai $x^2 - ${sum}x + ${prod} = 0$ bằng chế độ \`MENU 9\` (EQN). Nhập nghiệm lớn nhất của phương trình.`,
    acceptedAnswers: [String(r2)],
    numericTolerance: 1e-2,
    placeholder: 'Nhập nghiệm lớn nhất...',
    casioModeHint: 'EQN',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Mở chế độ Giải phương trình MENU 9 (EQN)',
        keys: [
          { label: 'MENU', variant: 'menu' },
          { label: '9', variant: 'number' },
        ],
        screenPreview: 'Polynomial Degree 2: ax²+bx+c=0',
        note: 'Chọn Polynomial (Đa thức) bậc 2 trên Casio fx-580VN X.',
      },
      {
        stepNumber: 2,
        title: `Nhập các hệ số a = 1, b = -${sum}, c = ${prod}`,
        keys: [
          { label: '1', variant: 'number' },
          { label: '=', variant: 'equals' },
          { label: `-${sum}`, variant: 'number' },
          { label: '=', variant: 'equals' },
          { label: String(prod), variant: 'number' },
          { label: '=', variant: 'equals' },
        ],
        screenPreview: `x1 = ${r2}, x2 = ${r1}`,
        note: `Hai nghiệm của phương trình là $x_1 = ${r2}$ và $x_2 = ${r1}$, nghiệm lớn nhất là $${r2}$.`,
      },
    ],
    mathExplanation: `Ta phân tích $x^2 - ${sum}x + ${prod} = (x - ${r1})(x - ${r2}) = 0 \\Leftrightarrow x = ${r1}$ hoặc $x = ${r2}$. Vậy nghiệm lớn nhất là $${r2}$.`,
  };
}

function genParabolaMinMaxVariant(): Question {
  // f(x) = (x - h)^2 + k = x^2 - 2hx + (h^2 + k) -> min = k at x = h
  const h = randInt(1, 5);
  const k = randInt(-4, 6);
  const c = h * h + k;
  const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
  const { options, correctOptionId } = buildNumericOptions(k, [-3, -1, 1, 3]);

  return {
    id: genId('parabola'),
    type: 'multiple-choice',
    difficulty: 'easy',
    prompt: `Tìm giá trị nhỏ nhất của hàm số bậc hai $f(x) = x^2 - ${2 * h}x ${cStr}$ trên $\\mathbb{R}$.`,
    options,
    correctOptionId,
    casioModeHint: 'TABLE',
    casioSteps: [
      {
        stepNumber: 1,
        title: 'Mở MENU 8 (TABLE) quét giá trị hàm số',
        keys: [
          { label: 'MENU', variant: 'menu' },
          { label: '8', variant: 'number' },
        ],
        screenPreview: `f(x)=X²-${2 * h}X${cStr}, Start=0, End=6, Step=1`,
        note: 'Hoặc dùng MENU 9 (EQN bậc 2) nhấn "=" liên tiếp để máy hiển thị trực tiếp tọa độ đỉnh Min.',
      },
      {
        stepNumber: 2,
        title: `Đọc giá trị nhỏ nhất tại x = ${h}`,
        keys: [{ label: '=', variant: 'equals' }],
        screenPreview: `Min y = ${k} tại x = ${h}`,
        note: `Parabol có hệ số $a = 1 > 0$ nên đạt GTNN tại đỉnh $x = ${h}$, $y_{\\min} = ${k}$.`,
      },
    ],
    mathExplanation: `Viết lại $f(x) = (x - ${h})^2 ${k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`} \\ge ${k}$ với mọi $x \\in \\mathbb{R}$. Dấu bằng xảy ra tại $x = ${h}$, nên $\\min f(x) = ${k}$.`,
  };
}

/**
 * Generates a fresh randomized TSA practice variant tailored to the given lesson/track (v3.0 5-Track & legacy compatible).
 */
export function generateSingleVariant(lesson: Lesson): Question {
  const id = lesson.id;
  const track = lesson.trackId;

  // Track 1 (v3.0): Nhập môn Casio & Đại số nền tảng
  if (track === 'track-1-basics') {
    if (id === 'lesson-1-1') return genFractionCalcBasicsVariant();
    if (id === 'lesson-1-2') return genQuadraticEqnVariant();
    if (id === 'lesson-1-3') return genGcdLcmVariant();
    return pick([genFractionCalcBasicsVariant, genQuadraticEqnVariant, genGcdLcmVariant])();
  }

  // Track 2 (v3.0): Hàm số, Lượng giác & Dãy số
  if (track === 'track-2-functions-trig') {
    if (id === 'lesson-2-1') return genParabolaMinMaxVariant();
    if (id === 'lesson-2-2') return genTrigVariant();
    if (id === 'lesson-2-3') return genSequenceVariant();
    return pick([genParabolaMinMaxVariant, genTrigVariant, genSequenceVariant])();
  }

  // Track 3 (v3.0): Tổ hợp, Xác suất & Thống kê
  if (track === 'track-3-combinatorics-stats') {
    if (id === 'lesson-3-1' || id === 'lesson-3-2') return genCombinatoricsVariant();
    if (id === 'lesson-3-3') return genStatsVariant();
    return pick([genCombinatoricsVariant, genStatsVariant])();
  }

  // Track 4 (v3.0): Giải tích Toàn diện (Giới hạn -> Đạo hàm -> BBT -> Mũ-Log -> Tích phân)
  if (track === 'track-4-calculus') {
    if (id === 'lesson-4-1' || id === 'lesson-4-2') return genLimitVariant();
    if (id === 'lesson-4-3' || id === 'lesson-4-4' || id === 'lesson-4-5') {
      return genDerivativeVariant();
    }
    if (id === 'lesson-4-6') return genExpLogVariant();
    if (id === 'lesson-4-7') return genIntegralVariant();
    return pick([genLimitVariant, genDerivativeVariant, genExpLogVariant, genIntegralVariant])();
  }

  // Track 5 (v3.0): Hình học & Tư duy Logic thực chiến
  if (track === 'track-5-geometry-logic') {
    if (id === 'lesson-5-1' || id === 'lesson-5-2') return genVectorOxyzVariant();
    if (id === 'lesson-5-3') return genSolidVolumeVariant();
    if (id === 'lesson-5-4') return genCompoundGrowthVariant();
    return pick([genVectorOxyzVariant, genSolidVolumeVariant, genCompoundGrowthVariant])();
  }

  // Legacy v2 track fallback
  if (track === 'track-1-calculus') {
    return pick([genDerivativeVariant, genLimitVariant, genExpLogVariant, genIntegralVariant])();
  }
  if (track === 'track-2-algebra-prob') {
    return pick([genSequenceVariant, genTrigVariant, genCombinatoricsVariant, genStatsVariant])();
  }
  if (track === 'track-3-geometry') {
    return pick([genVectorOxyzVariant, genSolidVolumeVariant])();
  }
  return pick([genGcdLcmVariant, genCompoundGrowthVariant])();
}

export function generateLessonVariants(lesson: Lesson, count = 5): Question[] {
  return Array.from({ length: count }, () => generateSingleVariant(lesson));
}
