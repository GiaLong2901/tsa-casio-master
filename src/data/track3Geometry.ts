import type { TSATrack } from '../types/curriculum';

export const TRACK_3_GEOMETRY: TSATrack = {
  id: 'track-3-geometry',
  order: 3,
  code: 'CHẶNG 3',
  title: 'Hình học & Đo lường',
  subtitle: 'Làm chủ Oxy, Oxyz bằng VECTOR và tư duy không gian',
  description:
    'Kết hợp sức mạnh chế độ MENU 5 (VECTOR) trên Casio fx-580VN X để xử lý siêu tốc bài toán tọa độ Oxy/Oxyz trong 15 giây, song song rèn luyện tư duy hình học không gian cổ điển cho các câu hỏi chống bấm máy đặc trưng của đề TSA.',
  weightBadge: '~20% đề TSA',
  color: 'orange',
  lessons: [
    // =========================================================================
    // BÀI 3.1: HÌNH HỌC PHẲNG OXY & HỆ THỨC LƯỢNG TRONG TAM GIÁC
    // =========================================================================
    {
      id: 'lesson-3-1',
      code: 'Bài 3.1',
      trackId: 'track-3-geometry',
      order: 1,
      title: 'Hình học phẳng Oxy & Hệ thức lượng trong tam giác',
      subtitle: 'Dùng VECTOR, định lý Sin/Cosin, diện tích tam giác và khoảng cách',
      mode: 'casio',
      difficulty: 'easy',
      xpReward: 120,
      estimatedMinutes: 18,
      tags: ['Oxy', 'Hệ thức lượng', 'MENU 5 VECTOR', 'Khoảng cách', 'Diện tích'],
      studyGuide: {
        overview:
          'Các bài toán Hình học phẳng Oxy và Hệ thức lượng trong tam giác xuất hiện rất đều trong đề TSA, đặc biệt dưới dạng bài toán thực tế đo đạc khoảng cách, tính diện tích mảnh đất và góc giữa hai đường thẳng. Khi kết hợp chế độ MENU 5 (VECTOR 2 chiều) với các công thức định lý Cosin, Heron và khoảng cách, bạn có thể rút ngắn 70% thời gian tính toán và tránh hoàn toàn sai sót dấu.',
        coreFormulas: [
          {
            title: 'Định lý Cosin & Định lý Sin',
            latex:
              'a^2 = b^2 + c^2 - 2bc\\cos A \\quad ; \\quad \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
            note: 'Dùng định lý Cosin khi biết 2 cạnh + góc xen giữa (hoặc 3 cạnh); dùng định lý Sin khi biết cạnh và góc đối diện.'
          },
          {
            title: 'Diện tích tam giác (Heron & Tọa độ Oxy)',
            latex:
              'S = \\frac{1}{2}ab\\sin C = \\sqrt{p(p-a)(p-b)(p-c)} = \\frac{1}{2}|x_1 y_2 - x_2 y_1|',
            note: 'Với $p = \\frac{a+b+c}{2}$ là nửa chu vi; $\\overrightarrow{AB} = (x_1; y_1)$ và $\\overrightarrow{AC} = (x_2; y_2)$.'
          },
          {
            title: 'Khoảng cách từ điểm đến đường thẳng',
            latex: 'd(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}',
            note: 'Với $M(x_0; y_0)$ và đường thẳng $\\Delta: ax + by + c = 0$. Thường dùng để xét vị trí tương đối với đường tròn.'
          },
          {
            title: 'Góc giữa hai vectơ & hai đường thẳng',
            latex:
              '\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}||\\vec{v}|} \\quad ; \\quad \\cos(\\Delta_1, \\Delta_2) = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}',
            note: 'Lưu ý: góc giữa hai vectơ thuộc $[0^\\circ; 180^\\circ]$, còn góc giữa hai đường thẳng luôn có dấu trị tuyệt đối nên thuộc $[0^\\circ; 90^\\circ]$.'
          }
        ],
        recognitionTips: {
          whenCasio: [
            'Bài toán cho tọa độ cụ thể của các điểm, vectơ trong $Oxy$ cần tính tích vô hướng, độ dài hoặc góc giữa 2 vectơ.',
            'Bài toán thực tế đo đạc cần bấm nhanh định lý Cosin, công thức Heron hoặc bán kính $r = \\frac{S}{p}$, $R = \\frac{abc}{4S}$.',
            'Cần kiểm tra nhanh khoảng cách từ tâm đường tròn đến đường thẳng và độ dài dây cung.'
          ],
          whenManual: [
            'Bài toán tìm điểm cực trị hình học (như tìm $M \\in \\Delta$ để $MA + MB$ nhỏ nhất) cần dựng điểm đối xứng trước khi tính.',
            'Bài toán chứng minh hình học thuần túy hoặc chứa tham số $m$ tổng quát.'
          ],
          tsaTraps: [
            'Quên chuyển đơn vị góc về Độ (`DEG`, chữ `D` trên màn hình) khi bấm $\\sin 60^\\circ, \\cos 30^\\circ$ hoặc hàm `Angle` trong `VECTOR`.',
            'Bấm `Angle(VctA, VctB)` ra góc tù (ví dụ $135^\\circ$) rồi chọn luôn làm góc giữa hai đường thẳng — phải lấy $180^\\circ - 135^\\circ = 45^\\circ$.',
            'Nhầm lẫn giữa vectơ pháp tuyến $\\vec{n} = (a; b)$ và vectơ chỉ phương $\\vec{u} = (-b; a)$ của đường thẳng $ax + by + c = 0$.'
          ]
        },
        casioWorkflow: [
          {
            step: 1,
            title: 'Vào chế độ VECTOR và chọn không gian 2D',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '5', variant: 'number' },
              { label: '1', variant: 'number' },
              { label: '2', variant: 'number' }
            ],
            why: 'Kích hoạt `MENU 5 (VECTOR)`, chọn tạo `VctA` (phím `1`) với số chiều là `2` cho mặt phẳng $Oxy$.',
            lcdPreview: 'VctA = [ 0   0 ]'
          },
          {
            step: 2,
            title: 'Nhập tọa độ VctA và tạo tiếp VctB',
            keys: [
              { label: 'OPTN', variant: 'function' },
              { label: '1', variant: 'number' },
              { label: '2', variant: 'number' },
              { label: '2', variant: 'number' }
            ],
            why: 'Sau khi nhập xong $x_A, y_A$ cho `VctA`, bấm `OPTN -> 1 (Define Vector) -> 2 (VctB) -> 2 (2D)` để lưu vectơ thứ hai.',
            lcdPreview: 'VctB = [ 0   0 ]'
          },
          {
            step: 3,
            title: 'Về màn hình tính toán và gọi phép toán DotP / Angle',
            keys: [
              { label: 'AC', variant: 'action' },
              { label: 'OPTN', variant: 'function' },
              { label: '▼', variant: 'nav' },
              { label: '2', variant: 'number' }
            ],
            why: 'Bấm `AC` để ra màn hình tính toán `VECTOR`. Trong menu `OPTN` trang 2 (`▼`), phím `2` là tích vô hướng `Dot Product`, phím `3` là tính góc `Angle`.',
            lcdPreview: 'VctA•VctB'
          },
          {
            step: 4,
            title: 'Tính nhanh độ dài vectơ bằng phím Abs',
            keys: [
              { label: 'SHIFT', variant: 'shift' },
              { label: '(', variant: 'operator' },
              { label: 'OPTN', variant: 'function' },
              { label: '3', variant: 'number' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Tổ hợp `SHIFT + (` gọi hàm trị tuyệt đối `Abs(...)`, khi đặt `VctA` bên trong sẽ trả về đúng độ dài $|\\vec{a}| = \\sqrt{x^2 + y^2}$.',
            lcdPreview: 'Abs(VctA) = 5'
          }
        ],
        workedExamples: [
          {
            title: 'Ví dụ 1: Tính góc và diện tích tam giác trong Oxy bằng MENU 5',
            problem:
              'Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(1; 2)$, $B(4; 6)$, $C(-2; 6)$. Tính $\\cos \\widehat{BAC}$ và diện tích tam giác $ABC$.',
            steps: [
              {
                label: 'Bước 1: Tìm tọa độ hai vectơ cạnh',
                detail:
                  'Ta có $\\overrightarrow{AB} = (4-1; 6-2) = (3; 4)$ và $\\overrightarrow{AC} = (-2-1; 6-2) = (-3; 4)$.'
              },
              {
                label: 'Bước 2: Nhập VctA = (3; 4) và VctB = (-3; 4) trên Casio',
                detail: 'Vào `MENU 5`, tạo `VctA` (2D) nhập `3, 4` và tạo `VctB` (2D) nhập `-3, 4`.',
                keys: [
                  { label: 'MENU', variant: 'menu' },
                  { label: '5', variant: 'number' },
                  { label: '1', variant: 'number' },
                  { label: '2', variant: 'number' }
                ],
                lcdOutput: 'VctA=[3, 4], VctB=[-3, 4]'
              },
              {
                label: 'Bước 3: Tính tích vô hướng và độ dài',
                detail:
                  'Bấm `VctA • VctB` được $7$; bấm `Abs(VctA)` được $5$, `Abs(VctB)` được $5$. Suy ra $\\cos \\widehat{BAC} = \\frac{7}{5 \\cdot 5} = \\frac{7}{25}$.',
                keys: [
                  { label: 'OPTN', variant: 'function' },
                  { label: '3', variant: 'number' },
                  { label: 'OPTN', variant: 'function' },
                  { label: '▼', variant: 'nav' },
                  { label: '2', variant: 'number' },
                  { label: 'OPTN', variant: 'function' },
                  { label: '4', variant: 'number' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: 'VctA•VctB = 7'
              },
              {
                label: 'Bước 4: Tính diện tích bằng công thức định thức 2D',
                detail:
                  '$S_{\\triangle ABC} = \\frac{1}{2}|3 \\cdot 4 - 4 \\cdot (-3)| = \\frac{1}{2}|12 + 12| = 12$.'
              }
            ],
            finalAnswer: '$\\cos \\widehat{BAC} = \\frac{7}{25}$ và $S_{\\triangle ABC} = 12$.'
          },
          {
            title: 'Ví dụ 2: Ứng dụng định lý Cosin đo khoảng cách qua sông',
            problem:
              'Để đo khoảng cách giữa hai điểm $B$ và $C$ ở hai bờ sông, kỹ sư chọn điểm $A$ và đo được $AB = 50\\text{ m}$, $AC = 80\\text{ m}$, $\\widehat{BAC} = 60^\\circ$. Tính độ dài $BC$.',
            steps: [
              {
                label: 'Bước 1: Áp dụng định lý Cosin trong tam giác ABC',
                detail:
                  '$BC = \\sqrt{AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos 60^\\circ}$.'
              },
              {
                label: 'Bước 2: Nhập trực tiếp vào Casio chế độ COMP (DEG)',
                detail: 'Đảm bảo màn hình hiện chữ `D`, bấm biểu thức căn bậc hai.',
                keys: [
                  { label: '√', variant: 'function' },
                  { label: '50', variant: 'number' },
                  { label: 'x²', variant: 'function' },
                  { label: '+', variant: 'operator' },
                  { label: '80', variant: 'number' },
                  { label: 'x²', variant: 'function' },
                  { label: '-', variant: 'operator' },
                  { label: '2×50×80×cos(60)', variant: 'text' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '70'
              }
            ],
            finalAnswer: 'Khoảng cách cần tìm là $BC = 70\\text{ m}$.'
          }
        ]
      },
      questions: [
        {
          id: 'q3-1-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Trong mặt phẳng $Oxy$, cho hai vectơ $\\vec{u} = (3; -4)$ và $\\vec{v} = (5; 12)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng bao nhiêu?',
          hint: 'Dùng công thức $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2$ hoặc `DotP` trong `MENU 5`.',
          options: [
            { id: 'A', label: 'A', content: '$-33$' },
            { id: 'B', label: 'B', content: '$63$' },
            { id: 'C', label: 'C', content: '$-63$' },
            { id: 'D', label: 'D', content: '$33$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tạo VctA = (3; -4) và VctB = (5; 12)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '2', variant: 'number' }
              ],
              screenPreview: 'VctA=[3, -4], VctB=[5, 12]',
              note: 'Vào chế độ VECTOR 2 chiều, nhập `VctA` rồi bấm `OPTN -> 1 -> 2 -> 2` để nhập `VctB`.'
            },
            {
              stepNumber: 2,
              title: 'Tính tích vô hướng VctA • VctB',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: 'OPTN', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: 'OPTN', variant: 'function' },
                { label: '▼', variant: 'nav' },
                { label: '2', variant: 'number' },
                { label: 'OPTN', variant: 'function' },
                { label: '4', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'VctA•VctB = -33',
              note: 'Phím `2` ở trang 2 của `OPTN` là phép nhân vô hướng `Dot Product`. Kết quả hiện `-33`.'
            }
          ],
          mathExplanation:
            'Áp dụng biểu thức tọa độ của tích vô hướng trong $Oxy$:\n$$\\vec{u} \\cdot \\vec{v} = 3 \\cdot 5 + (-4) \\cdot 12 = 15 - 48 = -33.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-1-2',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Cho tam giác $ABC$ có $AB = 5$, $AC = 8$ và $\\widehat{BAC} = 60^\\circ$. Độ dài cạnh $BC$ bằng:',
          hint: 'Áp dụng định lý Cosin cho cạnh $BC$ đối diện góc $A$.',
          options: [
            { id: 'A', label: 'A', content: '$7$' },
            { id: 'B', label: 'B', content: '$\\sqrt{129}$' },
            { id: 'C', label: 'C', content: '$6$' },
            { id: 'D', label: 'D', content: '$8$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Chuyển về chế độ COMP với đơn vị DEG',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '1', variant: 'number' }
              ],
              screenPreview: 'D  Math',
              note: 'Kiểm tra chữ `D` trên thanh trạng thái để chắc chắn máy đang tính theo Độ.'
            },
            {
              stepNumber: 2,
              title: 'Bấm trực tiếp công thức định lý Cosin',
              keys: [
                { label: '√', variant: 'function' },
                { label: '5²+8²-2×5×8×cos(60)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '7',
              note: 'Máy trả về giá trị chính xác $BC = 7$.'
            }
          ],
          mathExplanation:
            'Theo định lý Cosin trong $\\triangle ABC$:\n$$BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos 60^\\circ = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot \\frac{1}{2} = 49.$$\nSuy ra $BC = \\sqrt{49} = 7$. Chọn đáp án **A**.'
        },
        {
          id: 'q3-1-3',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Trong mặt phẳng $Oxy$, tính khoảng cách từ điểm $M(2; -1)$ đến đường thẳng $\\Delta: 3x - 4y + 5 = 0$.',
          hint: 'Thay tọa độ $M(2; -1)$ vào vế trái của $\\Delta$, lấy trị tuyệt đối rồi chia cho $\\sqrt{3^2 + (-4)^2}$.',
          acceptedAnswers: ['3', '3.0'],
          placeholder: 'Nhập kết quả (VD: 3)',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập phân thức công thức khoảng cách',
              keys: [
                { label: 'a/b', variant: 'function' },
                { label: 'SHIFT', variant: 'shift' },
                { label: '(', variant: 'operator' },
                { label: '3×2-4×(-1)+5', variant: 'text' },
                { label: '▼', variant: 'nav' },
                { label: '√', variant: 'function' },
                { label: '3²+(-4)²', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '3',
              note: 'Dùng `SHIFT + (` để gõ dấu trị tuyệt đối `Abs` trên tử số. Màn hình trả về `3`.'
            }
          ],
          mathExplanation:
            'Áp dụng công thức khoảng cách từ điểm đến đường thẳng:\n$$d(M, \\Delta) = \\frac{|3 \\cdot 2 - 4 \\cdot (-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 4 + 5|}{5} = \\frac{15}{5} = 3.$$'
        },
        {
          id: 'q3-1-4',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Cho tam giác $ABC$ có độ dài ba cạnh $a = 13$, $b = 14$, $c = 15$. Diện tích tam giác $ABC$ bằng:',
          hint: 'Tính nửa chu vi $p = \\frac{a+b+c}{2}$, sau đó áp dụng công thức Heron.',
          options: [
            { id: 'A', label: 'A', content: '$84$' },
            { id: 'B', label: 'B', content: '$42$' },
            { id: 'C', label: 'C', content: '$91$' },
            { id: 'D', label: 'D', content: '$78$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Lưu nửa chu vi p vào biến X',
              keys: [
                { label: '(13+14+15)÷2', variant: 'text' },
                { label: 'STO', variant: 'function' },
                { label: 'X', variant: 'alpha' }
              ],
              screenPreview: 'Ans → X   21',
              note: 'Lưu $p = 21$ vào biến nhớ `X` giúp bấm công thức Heron cực nhanh và không bị nhầm.'
            },
            {
              stepNumber: 2,
              title: 'Bấm công thức Heron theo biến X',
              keys: [
                { label: '√', variant: 'function' },
                { label: 'X(X-13)(X-14)(X-15)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '84',
              note: 'Kết quả diện tích hiện ngay là `84`.'
            }
          ],
          mathExplanation:
            'Nửa chu vi tam giác là $p = \\frac{13 + 14 + 15}{2} = 21$.\nTheo công thức Heron:\n$$S = \\sqrt{21(21-13)(21-14)(21-15)} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-1-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt:
            'Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(1; 1)$, $B(5; 1)$ và $C(3; 5)$. Xét tính đúng/sai của các mệnh đề sau:',
          hint: 'Tính tọa độ $\\overrightarrow{AB} = (4; 0)$, $\\overrightarrow{AC} = (2; 4)$ và $\\overrightarrow{BC} = (-2; 4)$ rồi nhập vào `MENU 5`.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Tam giác $ABC$ là tam giác cân tại $C$.',
              isTrue: true,
              explanation:
                'Ta có $AC = \\sqrt{2^2 + 4^2} = 2\\sqrt{5}$ và $BC = \\sqrt{(-2)^2 + 4^2} = 2\\sqrt{5}$, nên $\\triangle ABC$ cân tại $C$.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Diện tích tam giác $ABC$ bằng $8$.',
              isTrue: true,
              explanation:
                '$S = \\frac{1}{2}|x_{\\overrightarrow{AB}} y_{\\overrightarrow{AC}} - y_{\\overrightarrow{AB}} x_{\\overrightarrow{AC}}| = \\frac{1}{2}|4 \\cdot 4 - 0 \\cdot 2| = 8$.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Góc $\\widehat{BAC}$ là góc tù.',
              isTrue: false,
              explanation:
                '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4 \\cdot 2 + 0 \\cdot 4 = 8 > 0$, nên $\\cos \\widehat{BAC} > 0$, suy ra $\\widehat{BAC}$ là góc nhọn.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Độ dài đường cao kẻ từ $C$ của tam giác $ABC$ bằng $4$.',
              isTrue: true,
              explanation:
                'Ta có $AB = 4$, suy ra $h_C = \\frac{2S}{AB} = \\frac{16}{4} = 4$ (hoặc thấy $AB$ nằm trên $y = 1$ nên $h_C = |5 - 1| = 4$).'
            }
          ],
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập VctA = AB = (4; 0) và VctB = AC = (2; 4)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '2', variant: 'number' }
              ],
              screenPreview: 'VctA=[4, 0], VctB=[2, 4]',
              note: 'Lưu $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ để kiểm tra nhanh cả độ dài và góc.'
            },
            {
              stepNumber: 2,
              title: 'Kiểm tra dấu tích vô hướng và độ dài cạnh',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: 'OPTN', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: 'OPTN', variant: 'function' },
                { label: '▼', variant: 'nav' },
                { label: '2', variant: 'number' },
                { label: 'OPTN', variant: 'function' },
                { label: '4', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'VctA•VctB = 8',
              note: 'Tích vô hướng dương ($8 > 0$) chứng tỏ góc $\\widehat{BAC}$ nhọn.'
            }
          ],
          mathExplanation:
            'Ta có $\\overrightarrow{AB} = (4; 0) \\implies AB = 4$; $\\overrightarrow{AC} = (2; 4) \\implies AC = 2\\sqrt{5}$; $\\overrightarrow{BC} = (-2; 4) \\implies BC = 2\\sqrt{5}$.\n- **a) Đúng:** $AC = BC$ nên cân tại $C$.\n- **b) Đúng:** $S = \\frac{1}{2}|4 \\cdot 4 - 0 \\cdot 2| = 8$.\n- **c) Sai:** $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 8 > 0 \\implies \\widehat{BAC}$ nhọn.\n- **d) Đúng:** $h_C = \\frac{2S}{AB} = \\frac{16}{4} = 4$.'
        },
        {
          id: 'q3-1-6',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Trong mặt phẳng $Oxy$, góc giữa hai đường thẳng $\\Delta_1: x + 3y - 2 = 0$ và $\\Delta_2: 2x + y + 5 = 0$ bằng:',
          hint: 'Lấy hai vectơ pháp tuyến $\\vec{n}_1 = (1; 3)$, $\\vec{n}_2 = (2; 1)$ và dùng hàm `Angle` trong `MENU 5`.',
          options: [
            { id: 'A', label: 'A', content: '$45^\\circ$' },
            { id: 'B', label: 'B', content: '$30^\\circ$' },
            { id: 'C', label: 'C', content: '$60^\\circ$' },
            { id: 'D', label: 'D', content: '$135^\\circ$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập 2 vectơ pháp tuyến VctA = (1; 3) và VctB = (2; 1)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '2', variant: 'number' }
              ],
              screenPreview: 'VctA=[1, 3], VctB=[2, 1]',
              note: 'Đảm bảo máy đang ở chế độ Độ (`DEG`). Nhập lần lượt `VctA` và `VctB`.'
            },
            {
              stepNumber: 2,
              title: 'Gọi hàm Angle(VctA, VctB)',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: 'OPTN', variant: 'function' },
                { label: '▼', variant: 'nav' },
                { label: '3', variant: 'number' },
                { label: 'OPTN', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: 'SHIFT', variant: 'shift' },
                { label: ')', variant: 'operator' },
                { label: 'OPTN', variant: 'function' },
                { label: '4', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'Angle(VctA,VctB) = 45',
              note: 'Phím `SHIFT + )` gõ dấu phẩy ngăn cách. Kết quả là $45^\\circ$ (góc nhọn nên lấy luôn).'
            }
          ],
          mathExplanation:
            'Hai vectơ pháp tuyến là $\\vec{n}_1 = (1; 3)$ và $\\vec{n}_2 = (2; 1)$.\nTa có:\n$$\\cos(\\Delta_1, \\Delta_2) = \\frac{|1 \\cdot 2 + 3 \\cdot 1|}{\\sqrt{1^2 + 3^2}\\cdot\\sqrt{2^2 + 1^2}} = \\frac{5}{\\sqrt{10}\\cdot\\sqrt{5}} = \\frac{5}{5\\sqrt{2}} = \\frac{\\sqrt{2}}{2}.$$\nSuy ra góc giữa hai đường thẳng bằng $45^\\circ$. Chọn đáp án **A**.'
        },
        {
          id: 'q3-1-7',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Cho tam giác $ABC$ có độ dài ba cạnh $a = 10$, $b = 17$, $c = 21$. Bán kính đường tròn nội tiếp $r$ của tam giác $ABC$ bằng bao nhiêu?',
          hint: 'Tính diện tích $S$ bằng công thức Heron, sau đó dùng hệ thức $r = \\frac{S}{p}$.',
          acceptedAnswers: ['3.5', '3,5', '7/2'],
          placeholder: 'Nhập số thập phân hoặc phân số (VD: 3.5)',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Lưu nửa chu vi p = (10 + 17 + 21)/2 vào X',
              keys: [
                { label: '(10+17+21)÷2', variant: 'text' },
                { label: 'STO', variant: 'function' },
                { label: 'X', variant: 'alpha' }
              ],
              screenPreview: 'Ans → X   24',
              note: 'Nửa chu vi $p = 24$ được lưu vào biến `X`.'
            },
            {
              stepNumber: 2,
              title: 'Bấm trực tiếp r = S / p',
              keys: [
                { label: 'a/b', variant: 'function' },
                { label: '√', variant: 'function' },
                { label: 'X(X-10)(X-17)(X-21)', variant: 'text' },
                { label: '▼', variant: 'nav' },
                { label: 'X', variant: 'alpha' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '7/2  (3.5)',
              note: 'Bấm phím `S⇔D` để đổi $\\frac{7}{2}$ sang $3.5$.'
            }
          ],
          mathExplanation:
            'Nửa chu vi tam giác: $p = \\frac{10 + 17 + 21}{2} = 24$.\nDiện tích theo công thức Heron:\n$$S = \\sqrt{24(24-10)(24-17)(24-21)} = \\sqrt{24 \\cdot 14 \\cdot 7 \\cdot 3} = \\sqrt{7056} = 84.$$\nBán kính đường tròn nội tiếp: $r = \\frac{S}{p} = \\frac{84}{24} = \\frac{7}{2} = 3.5$.'
        },
        {
          id: 'q3-1-8',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Để đo chiều cao $CD$ của một tháp truyền hình mà không thể đến chân tháp, người ta chọn hai điểm $A, B$ thẳng hàng với chân tháp $D$ sao cho $AB = 40\\text{ m}$ ($B$ nằm giữa $A$ và $D$). Từ $A$ nhìn đỉnh tháp $C$ dưới góc nâng $30^\\circ$, từ $B$ nhìn đỉnh $C$ dưới góc nâng $60^\\circ$. Chiều cao $CD$ của tháp bằng:',
          hint: 'Tính góc $\\widehat{ACB}$ bằng tính chất góc ngoài tam giác, từ đó suy ra độ dài $BC$.',
          options: [
            { id: 'A', label: 'A', content: '$20\\sqrt{3}\\text{ m}$' },
            { id: 'B', label: 'B', content: '$20\\text{ m}$' },
            { id: 'C', label: 'C', content: '$40\\sqrt{3}\\text{ m}$' },
            { id: 'D', label: 'D', content: '$10\\sqrt{3}\\text{ m}$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính nhanh CD bằng định lý Sin kết hợp tam giác vuông',
              keys: [
                { label: '40×sin(30)×sin(60)÷sin(60-30)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '20√3',
              note: 'Công thức tổng quát cho bài toán 2 góc nâng $\\alpha, \\beta$: $h = \\frac{AB \\cdot \\sin\\alpha \\cdot \\sin\\beta}{\\sin(\\beta - \\alpha)}$.'
            }
          ],
          mathExplanation:
            'Trong $\\triangle ABC$, góc $\\widehat{CBD} = 60^\\circ$ là góc ngoài tại đỉnh $B$, nên:\n$$\\widehat{ACB} = 60^\\circ - 30^\\circ = 30^\\circ = \\widehat{CAB}.$$\nDo đó $\\triangle ABC$ cân tại $B$, suy ra $BC = AB = 40\\text{ m}$.\nXét $\\triangle BCD$ vuông tại $D$:\n$$CD = BC \\cdot \\sin 60^\\circ = 40 \\cdot \\frac{\\sqrt{3}}{2} = 20\\sqrt{3}\\text{ m}.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-1-9',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Trong mặt phẳng $Oxy$, cho đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 25$ và đường thẳng $d: 3x + 4y - 17 = 0$. Xét tính đúng/sai của các mệnh đề sau:',
          hint: 'Tìm tâm $I$, bán kính $R$, rồi tính khoảng cách $d(I, d)$ và áp dụng Pitago $AB = 2\\sqrt{R^2 - d^2}$.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Đường tròn $(C)$ có tâm $I(2; -1)$ và bán kính $R = 5$.',
              isTrue: true,
              explanation: 'Từ phương trình $(x-2)^2 + (y+1)^2 = 5^2$, ta đọc ngay $I(2; -1)$ và $R = 5$.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Khoảng cách từ tâm $I$ đến đường thẳng $d$ bằng $4$.',
              isTrue: false,
              explanation:
                '$d(I, d) = \\frac{|3(2) + 4(-1) - 17|}{\\sqrt{3^2 + 4^2}} = \\frac{|-15|}{5} = 3 \\neq 4$.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Đường thẳng $d$ cắt đường tròn $(C)$ theo một dây cung $AB$ có độ dài bằng $8$.',
              isTrue: true,
              explanation:
                'Vì $d(I, d) = 3 < R = 5$, độ dài dây cung $AB = 2\\sqrt{R^2 - d^2} = 2\\sqrt{25 - 9} = 8$.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Diện tích tam giác $IAB$ bằng $12$.',
              isTrue: true,
              explanation:
                '$S_{\\triangle IAB} = \\frac{1}{2} \\cdot d(I, d) \\cdot AB = \\frac{1}{2} \\cdot 3 \\cdot 8 = 12$.'
            }
          ],
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính khoảng cách d(I, d) và lưu vào A',
              keys: [
                { label: 'Abs(3×2+4×(-1)-17)÷√(3²+4²)', variant: 'text' },
                { label: 'STO', variant: 'function' },
                { label: 'A', variant: 'alpha' }
              ],
              screenPreview: 'Ans → A   3',
              note: 'Khoảng cách từ tâm đến đường thẳng là $3 < R = 5$, nên $d$ cắt $(C)$.'
            },
            {
              stepNumber: 2,
              title: 'Tính nhanh dây cung AB và diện tích tam giác IAB',
              keys: [
                { label: '2×√(5²-A²)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '8',
              note: 'Dây cung $AB = 8$, sau đó nhân $\\frac{1}{2} \\cdot 3 \\cdot 8 = 12$ cho diện tích $\\triangle IAB$.'
            }
          ],
          mathExplanation:
            'Đường tròn $(C)$ có tâm $I(2; -1)$, bán kính $R = 5$.\nKhoảng cách $d(I, d) = \\frac{|3 \\cdot 2 + 4 \\cdot (-1) - 17|}{\\sqrt{3^2+4^2}} = \\frac{15}{5} = 3 < R$.\n- **a) Đúng.**\n- **b) Sai:** $d(I, d) = 3$.\n- **c) Đúng:** $AB = 2\\sqrt{R^2 - d^2} = 2\\sqrt{25 - 9} = 8$.\n- **d) Đúng:** $S_{\\triangle IAB} = \\frac{1}{2} \\cdot 3 \\cdot 8 = 12$.'
        },
        {
          id: 'q3-1-10',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Trong mặt phẳng $Oxy$, cho hai điểm $A(1; 3)$, $B(5; 7)$ và đường thẳng $\\Delta: x - y = 0$. Điểm $M(x_0; y_0)$ thuộc $\\Delta$ sao cho $MA + MB$ đạt giá trị nhỏ nhất. Tính tổng $x_0 + y_0$.',
          hint: 'Kiểm tra $A, B$ nằm cùng phía với $\\Delta: y = x$. Lấy đối xứng $A$ qua $y = x$ được $A\'(3; 1)$, rồi tìm giao điểm $A\'B \\cap \\Delta$.',
          acceptedAnswers: ['8', '8.0'],
          placeholder: 'Nhập giá trị x₀ + y₀ (VD: 8)',
          casioModeHint: 'EQN',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Lập hệ phương trình giao điểm của A\'B và Δ',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '9', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '2', variant: 'number' }
              ],
              screenPreview: '3x - y = 8 ; x - y = 0',
              note: 'Đường thẳng $A\'B$ đi qua $A\'(3; 1)$ và $B(5; 7)$ có phương trình $3x - y = 8$. Giải hệ với $x - y = 0$.'
            },
            {
              stepNumber: 2,
              title: 'Đọc nghiệm và tính tổng',
              keys: [
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'x = 4, y = 4',
              note: 'Suy ra $M(4; 4)$ và $x_0 + y_0 = 8$.'
            }
          ],
          mathExplanation:
            'Đặt $f(x, y) = x - y$. Ta có $f(A) = 1 - 3 = -2 < 0$ và $f(B) = 5 - 7 = -2 < 0$, nên $A, B$ nằm cùng phía đối với $\\Delta$.\nLấy điểm $A\'$ đối xứng với $A(1; 3)$ qua đường phân giác $y = x$, ta được $A\'(3; 1)$.\nKhi đó $MA + MB = MA\' + MB \\ge A\'B$. Dấu bằng xảy ra khi $M = A\'B \\cap \\Delta$.\nĐường thẳng $A\'B$ có $\\overrightarrow{A\'B} = (2; 6) \\parallel (1; 3)$, phương trình $3(x - 3) - (y - 1) = 0 \\iff 3x - y = 8$.\nGiao với $y = x$ cho $2x = 8 \\implies x_0 = 4, y_0 = 4$. Vậy $x_0 + y_0 = 8$.'
        }
      ]
    },

    // =========================================================================
    // BÀI 3.2: PHƯƠNG PHÁP TỌA ĐỘ TRONG KHÔNG GIAN OXYZ
    // =========================================================================
    {
      id: 'lesson-3-2',
      code: 'Bài 3.2',
      trackId: 'track-3-geometry',
      order: 2,
      title: 'Phương pháp tọa độ trong không gian Oxyz',
      subtitle: 'Dùng MENU 5 (VECTOR) tính tích có hướng, khoảng cách, góc và thể tích trong 15 giây',
      mode: 'casio',
      difficulty: 'medium',
      xpReward: 150,
      estimatedMinutes: 22,
      tags: ['Oxyz', 'MENU 5 VECTOR', 'Tích có hướng', 'Khoảng cách', 'Thể tích tứ diện'],
      studyGuide: {
        overview:
          'Hình học không gian Oxyz là "mỏ điểm vàng" của Casio fx-580VN X trong kỳ thi TSA. Thay vì tính tay tích có hướng dễ nhầm dấu hàng chục lần, bạn chỉ cần nhập tọa độ vào chế độ MENU 5 (VECTOR 3 chiều) để bấm trọn gói diện tích tam giác, thể tích tứ diện, khoảng cách điểm-đường thẳng và khoảng cách giữa hai đường thẳng chéo nhau trong vòng 15 giây.',
        coreFormulas: [
          {
            title: 'Tích có hướng & Diện tích tam giác Oxyz',
            latex: 'S_{\\triangle ABC} = \\frac{1}{2}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right|',
            note: 'Trên Casio: `0.5 × Abs(VctA × VctB)` với `VctA` $= \\overrightarrow{AB}$, `VctB` $= \\overrightarrow{AC}$.'
          },
          {
            title: 'Thể tích khối tứ diện ABCD',
            latex:
              'V_{ABCD} = \\frac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD}\\right|',
            note: 'Trên Casio: tính `VctA × VctB` (lưu tự động vào `VctAns`), sau đó bấm `Abs(VctAns • VctC) ÷ 6`.'
          },
          {
            title: 'Khoảng cách từ điểm đến mặt phẳng & đường thẳng',
            latex:
              'd(M, (P)) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2+B^2+C^2}} \\quad ; \\quad d(M, \\Delta) = \\frac{\\left|[\\overrightarrow{AM}, \\vec{u}_\\Delta]\\right|}{|\\vec{u}_\\Delta|}',
            note: 'Với $A \\in \\Delta$ là một điểm bất kỳ trên đường thẳng $\\Delta$ và $\\vec{u}_\\Delta$ là vectơ chỉ phương.'
          },
          {
            title: 'Khoảng cách giữa hai đường thẳng chéo nhau',
            latex:
              'd(\\Delta_1, \\Delta_2) = \\frac{\\left|[\\vec{u}_1, \\vec{u}_2] \\cdot \\overrightarrow{M_1 M_2}\\right|}{\\left|[\\vec{u}_1, \\vec{u}_2]\\right|}',
            note: 'Trên Casio: nhập `VctA` $= \\vec{u}_1$, `VctB` $= \\vec{u}_2$, `VctC` $= \\overrightarrow{M_1 M_2}$, tính `VctA × VctB` rồi bấm `Abs(VctAns • VctC) ÷ Abs(VctAns)`.'
          }
        ],
        recognitionTips: {
          whenCasio: [
            'Mọi bài toán yêu cầu tính tích có hướng, diện tích tam giác, thể tích tứ diện/hình hộp trong $Oxyz$.',
            'Tính khoảng cách từ điểm đến đường thẳng hoặc khoảng cách giữa 2 đường thẳng chéo nhau.',
            'Tính nhanh góc giữa 2 đường thẳng, 2 mặt phẳng hoặc đường thẳng với mặt phẳng bằng `DotP` và `Abs`.'
          ],
          whenManual: [
            'Các bài toán tìm điểm cực trị trên mặt phẳng/mặt cầu cần dùng tư duy đối xứng hoặc tâm tỉ cự trước.',
            'Bài toán viết phương trình mặt cầu ngoại tiếp hoặc tiếp xúc cần lập luận hình học để tìm tâm $I$ trước khi bấm hệ.'
          ],
          tsaTraps: [
            'Quên hệ số $\\frac{1}{2}$ khi tính diện tích tam giác hoặc quên hệ số $\\frac{1}{6}$ khi tính thể tích tứ diện.',
            'Cực kỳ hay nhầm khi tính góc giữa đường thẳng và mặt phẳng: phải dùng $\\sin(d, (P)) = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d||\\vec{n}_P|}$ (dùng $\\sin$, KHÔNG dùng $\\cos$!).',
            'Nhập nhầm thứ tự tọa độ vectơ $\\overrightarrow{AB} = B - A$ thành $A - B$.'
          ]
        },
        casioWorkflow: [
          {
            step: 1,
            title: 'Khởi tạo VctA, VctB, VctC trong không gian 3D',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '5', variant: 'number' },
              { label: '1', variant: 'number' },
              { label: '3', variant: 'number' }
            ],
            why: 'Vào `MENU 5`, chọn `1 (VctA)` và chọn `3` (không gian 3 chiều $Oxyz$). Sau đó bấm `OPTN -> 1 -> 2 -> 3` để nhập `VctB`, tương tự cho `VctC`.',
            lcdPreview: 'VctA = [ x   y   z ]'
          },
          {
            step: 2,
            title: 'Tính tích có hướng VctA × VctB',
            keys: [
              { label: 'AC', variant: 'action' },
              { label: 'OPTN', variant: 'function' },
              { label: '3', variant: 'number' },
              { label: '×', variant: 'operator' },
              { label: 'OPTN', variant: 'function' },
              { label: '4', variant: 'number' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Phím nhân thường `×` trong chế độ `VECTOR` chính là phép tích có hướng. Kết quả tự động được lưu vào biến `VctAns` (`OPTN -> ▼ -> 1`).',
            lcdPreview: 'VctA×VctB = [ 2  -2  2 ]'
          },
          {
            step: 3,
            title: 'Tính độ dài tích có hướng (Diện tích / Mẫu số khoảng cách)',
            keys: [
              { label: 'SHIFT', variant: 'shift' },
              { label: '(', variant: 'operator' },
              { label: 'OPTN', variant: 'function' },
              { label: '▼', variant: 'nav' },
              { label: '1', variant: 'number' },
              { label: ')', variant: 'operator' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Bấm `Abs(VctAns)` trả về độ lớn $|[\\vec{a}, \\vec{b}]|$ ngay lập tức mà không cần tính lại tích có hướng.',
            lcdPreview: 'Abs(VctAns) = 3.4641...'
          },
          {
            step: 4,
            title: 'Tính tích hỗn tạp (Thể tích / Khoảng cách chéo nhau)',
            keys: [
              { label: 'SHIFT', variant: 'shift' },
              { label: '(', variant: 'operator' },
              { label: 'OPTN', variant: 'function' },
              { label: '▼', variant: 'nav' },
              { label: '1', variant: 'number' },
              { label: 'OPTN', variant: 'function' },
              { label: '▼', variant: 'nav' },
              { label: '2', variant: 'number' },
              { label: 'OPTN', variant: 'function' },
              { label: '5', variant: 'number' },
              { label: ')', variant: 'operator' },
              { label: '÷', variant: 'operator' },
              { label: '6', variant: 'number' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Tính `Abs(VctAns • VctC) ÷ 6` để ra ngay thể tích tứ diện $V_{ABCD}$, hoặc thay `÷ 6` bằng `÷ Abs(VctAns)` để ra khoảng cách 2 đường thẳng chéo nhau.',
            lcdPreview: 'Abs(VctAns•VctC)÷6'
          }
        ],
        workedExamples: [
          {
            title: 'Ví dụ 1: Tính diện tích tam giác trong Oxyz bằng MENU 5',
            problem:
              'Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 0)$, $B(0; 2; 0)$ và $C(0; 0; 2)$. Tính diện tích tam giác $ABC$.',
            steps: [
              {
                label: 'Bước 1: Tìm tọa độ hai vectơ cạnh',
                detail:
                  '$\\overrightarrow{AB} = (-1; 2; 0)$ và $\\overrightarrow{AC} = (-1; 0; 2)$.'
              },
              {
                label: 'Bước 2: Nhập vào MENU 5 và bấm tích có hướng',
                detail:
                  'Nhập `VctA = (-1; 2; 0)`, `VctB = (-1; 0; 2)` rồi bấm `VctA × VctB`.',
                keys: [
                  { label: 'OPTN', variant: 'function' },
                  { label: '3', variant: 'number' },
                  { label: '×', variant: 'operator' },
                  { label: 'OPTN', variant: 'function' },
                  { label: '4', variant: 'number' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '[ 4   2   2 ]'
              },
              {
                label: 'Bước 3: Tính diện tích S = 0.5 × Abs(VctAns)',
                detail:
                  '$|\\vec{n}| = \\sqrt{4^2 + 2^2 + 2^2} = \\sqrt{24} = 2\\sqrt{6} \\implies S = \\frac{1}{2} \\cdot 2\\sqrt{6} = \\sqrt{6}$.',
                keys: [
                  { label: '0.5×Abs(VctAns)', variant: 'text' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '2.449489743 (= √6)'
              }
            ],
            finalAnswer: '$S_{\\triangle ABC} = \\sqrt{6}$.'
          },
          {
            title: 'Ví dụ 2: Tính thể tích tứ diện ABCD trong 15 giây',
            problem:
              'Trong không gian $Oxyz$, cho $A(1; 0; 1)$, $B(2; 1; 1)$, $C(1; 2; 3)$, $D(0; 1; 2)$. Tính thể tích khối tứ diện $ABCD$.',
            steps: [
              {
                label: 'Bước 1: Tính 3 vectơ chung gốc A',
                detail:
                  '$\\overrightarrow{AB} = (1; 1; 0)$, $\\overrightarrow{AC} = (0; 2; 2)$, $\\overrightarrow{AD} = (-1; 1; 1)$.'
              },
              {
                label: 'Bước 2: Nhập VctA, VctB, VctC và bấm tích có hướng',
                detail: 'Bấm `VctA × VctB` để lưu kết quả vào `VctAns`.',
                keys: [
                  { label: 'OPTN', variant: 'function' },
                  { label: '3', variant: 'number' },
                  { label: '×', variant: 'operator' },
                  { label: 'OPTN', variant: 'function' },
                  { label: '4', variant: 'number' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '[ 2  -2   2 ]'
              },
              {
                label: 'Bước 3: Tính thể tích V = Abs(VctAns • VctC) ÷ 6',
                detail:
                  'Tích hỗn tạp: $2(-1) + (-2)(1) + 2(1) = -2$. Chia 6 được $\\frac{1}{3}$.',
                keys: [
                  { label: 'Abs(VctAns•VctC)÷6', variant: 'text' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '1/3'
              }
            ],
            finalAnswer: '$V_{ABCD} = \\frac{1}{3}$.'
          }
        ]
      },
      questions: [
        {
          id: 'q3-2-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; -2; 3)$ và $\\vec{v} = (2; 1; -1)$. Tích có hướng $[\\vec{u}, \\vec{v}]$ có tọa độ là:',
          hint: 'Nhập `VctA` và `VctB` (3 chiều) trong `MENU 5`, sau đó bấm `VctA × VctB`.',
          options: [
            { id: 'A', label: 'A', content: '$(-1; 7; 5)$' },
            { id: 'B', label: 'B', content: '$(-1; -7; 5)$' },
            { id: 'C', label: 'C', content: '$(1; 7; -5)$' },
            { id: 'D', label: 'D', content: '$(5; 7; -1)$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập VctA = (1; -2; 3) và VctB = (2; 1; -1)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '3', variant: 'number' }
              ],
              screenPreview: 'VctA=[1,-2,3], VctB=[2,1,-1]',
              note: 'Chọn số chiều `3` cho cả hai vectơ.'
            },
            {
              stepNumber: 2,
              title: 'Bấm tích có hướng VctA × VctB',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: 'OPTN', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: 'OPTN', variant: 'function' },
                { label: '4', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '[ -1   7   5 ]',
              note: 'Màn hình hiển thị ngay tọa độ $(-1; 7; 5)$.'
            }
          ],
          mathExplanation:
            'Ta tính từng thành phần của tích có hướng:\n- Hoành độ: $(-2)(-1) - 3 \\cdot 1 = -1$.\n- Tung độ: $3 \\cdot 2 - 1(-1) = 7$.\n- Cao độ: $1 \\cdot 1 - (-2) \\cdot 2 = 5$.\nVậy $[\\vec{u}, \\vec{v}] = (-1; 7; 5)$. Chọn đáp án **A**.'
        },
        {
          id: 'q3-2-2',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Trong không gian $Oxyz$, tính khoảng cách từ điểm $M(1; -2; 3)$ đến mặt phẳng $(P): 2x - 2y + z - 3 = 0$.',
          hint: 'Thay tọa độ $M$ vào vế trái $(P)$, lấy trị tuyệt đối rồi chia cho $\\sqrt{2^2 + (-2)^2 + 1^2}$.',
          acceptedAnswers: ['2', '2.0'],
          placeholder: 'Nhập khoảng cách (VD: 2)',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập công thức khoảng cách ở chế độ COMP',
              keys: [
                { label: 'a/b', variant: 'function' },
                { label: 'Abs(2×1-2×(-2)+3-3)', variant: 'text' },
                { label: '▼', variant: 'nav' },
                { label: '√(2²+(-2)²+1²)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '2',
              note: 'Tử số bằng $6$, mẫu số bằng $3$, kết quả hiện ngay `2`.'
            }
          ],
          mathExplanation:
            'Áp dụng công thức khoảng cách từ điểm đến mặt phẳng:\n$$d(M, (P)) = \\frac{|2(1) - 2(-2) + 3 - 3|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{|2 + 4 + 3 - 3|}{3} = \\frac{6}{3} = 2.$$'
        },
        {
          id: 'q3-2-3',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Trong không gian $Oxyz$, phương trình mặt phẳng đi qua điểm $A(1; -1; 2)$ và vuông góc với đường thẳng $d: \\frac{x-1}{2} = \\frac{y+2}{-1} = \\frac{z}{3}$ là:',
          hint: 'Mặt phẳng vuông góc với $d$ nên nhận vectơ chỉ phương $\\vec{u}_d = (2; -1; 3)$ làm vectơ pháp tuyến.',
          options: [
            { id: 'A', label: 'A', content: '$2x - y + 3z - 9 = 0$' },
            { id: 'B', label: 'B', content: '$2x - y + 3z + 9 = 0$' },
            { id: 'C', label: 'C', content: '$2x + y + 3z - 7 = 0$' },
            { id: 'D', label: 'D', content: '$x - y + 2z - 6 = 0$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính nhanh hệ số tự do D = -(Ax₀ + By₀ + Cz₀)',
              keys: [
                { label: '-(2×1-(-1)+3×2)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '-9',
              note: 'Hệ số tự do là $-9$, ghép với vectơ pháp tuyến $(2; -1; 3)$ ra ngay $2x - y + 3z - 9 = 0$.'
            }
          ],
          mathExplanation:
            'Mặt phẳng cần tìm nhận $\\vec{n} = \\vec{u}_d = (2; -1; 3)$ làm vectơ pháp tuyến và đi qua $A(1; -1; 2)$:\n$$2(x - 1) - 1(y + 1) + 3(z - 2) = 0 \\iff 2x - y + 3z - 9 = 0.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-2-4',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Trong không gian $Oxyz$, cho ba điểm $A(1; 1; 0)$, $B(3; 1; 0)$ và $C(1; 3; 2)$. Diện tích tam giác $ABC$ bằng:',
          hint: 'Tính $\\overrightarrow{AB} = (2; 0; 0)$, $\\overrightarrow{AC} = (0; 2; 2)$ rồi dùng $S = \\frac{1}{2}|[\\overrightarrow{AB}, \\overrightarrow{AC}]|$.',
          options: [
            { id: 'A', label: 'A', content: '$2\\sqrt{2}$' },
            { id: 'B', label: 'B', content: '$4\\sqrt{2}$' },
            { id: 'C', label: 'C', content: '$4$' },
            { id: 'D', label: 'D', content: '$2\\sqrt{3}$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập VctA = (2; 0; 0) và VctB = (0; 2; 2)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '3', variant: 'number' }
              ],
              screenPreview: 'VctA=[2,0,0], VctB=[0,2,2]',
              note: 'Nhập tọa độ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ vào `VctA` và `VctB`.'
            },
            {
              stepNumber: 2,
              title: 'Tính S = 0.5 × Abs(VctA × VctB)',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: '0.5×Abs(VctA×VctB)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '2.828427125 (= 2√2)',
              note: 'Bình phương kết quả ($Ans^2 = 8$) để đối chiếu ngay $S = \\sqrt{8} = 2\\sqrt{2}$.'
            }
          ],
          mathExplanation:
            'Ta có $\\overrightarrow{AB} = (2; 0; 0)$ và $\\overrightarrow{AC} = (0; 2; 2)$.\nTích có hướng $[\\overrightarrow{AB}, \\overrightarrow{AC}] = (0; -4; 4)$.\nSuy ra $S_{\\triangle ABC} = \\frac{1}{2}\\sqrt{0^2 + (-4)^2 + 4^2} = \\frac{1}{2} \\cdot 4\\sqrt{2} = 2\\sqrt{2}$. Chọn đáp án **A**.'
        },
        {
          id: 'q3-2-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt:
            'Trong không gian $Oxyz$, cho mặt cầu $(S): x^2 + y^2 + z^2 - 2x + 4y - 6z - 11 = 0$ và mặt phẳng $(P): 2x + y - 2z + 15 = 0$. Xét tính đúng/sai của các mệnh đề sau:',
          hint: 'Tìm tâm $I(a; b; c)$ bằng cách chia hệ số $x, y, z$ cho $-2$, sau đó tính $R = \\sqrt{a^2+b^2+c^2-d}$ và $d(I, (P))$.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Mặt cầu $(S)$ có tâm $I(1; -2; 3)$ và bán kính $R = 5$.',
              isTrue: true,
              explanation:
                'Tâm $I(1; -2; 3)$, bán kính $R = \\sqrt{1^2 + (-2)^2 + 3^2 - (-11)} = \\sqrt{25} = 5$.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Khoảng cách từ tâm $I$ đến mặt phẳng $(P)$ bằng $3$.',
              isTrue: true,
              explanation:
                '$d(I, (P)) = \\frac{|2(1) + (-2) - 2(3) + 15|}{\\sqrt{2^2 + 1^2 + (-2)^2}} = \\frac{9}{3} = 3$.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Mặt phẳng $(P)$ tiếp xúc với mặt cầu $(S)$.',
              isTrue: false,
              explanation:
                'Vì $d(I, (P)) = 3 < R = 5$ nên $(P)$ cắt $(S)$ theo một đường tròn, không phải tiếp xúc.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Bán kính đường tròn giao tuyến của $(P)$ và $(S)$ bằng $4$.',
              isTrue: true,
              explanation:
                'Bán kính giao tuyến $r = \\sqrt{R^2 - d^2} = \\sqrt{5^2 - 3^2} = 4$.'
            }
          ],
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính R và khoảng cách d(I, (P))',
              keys: [
                { label: '√(1²+(-2)²+3²+11)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '5',
              note: 'Sau đó bấm `Abs(2×1-2-2×3+15)÷√(4+1+4)` được `3`, rồi bấm `√(5²-3²)` được `4`.'
            }
          ],
          mathExplanation:
            'Mặt cầu $(S)$ có tâm $I(1; -2; 3)$ và bán kính $R = \\sqrt{1 + 4 + 9 + 11} = 5$.\nKhoảng cách $d(I, (P)) = \\frac{|2 - 2 - 6 + 15|}{\\sqrt{4 + 1 + 4}} = \\frac{9}{3} = 3 < R$.\nDo đó $(P)$ cắt $(S)$ theo đường tròn có bán kính $r = \\sqrt{R^2 - d^2} = \\sqrt{25 - 9} = 4$.\nVậy: **a) Đúng, b) Đúng, c) Sai, d) Đúng**.'
        },
        {
          id: 'q3-2-6',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Trong không gian $Oxyz$, cho tứ diện $ABCD$ với $A(1; 0; 2)$, $B(2; 1; 2)$, $C(1; 3; 4)$ và $D(0; 2; 5)$. Thể tích khối tứ diện $ABCD$ bằng bao nhiêu?',
          hint: 'Nhập $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ vào `VctA, VctB, VctC` rồi bấm `Abs((VctA × VctB) • VctC) ÷ 6`.',
          acceptedAnswers: ['0.5', '0,5', '1/2'],
          placeholder: 'Nhập phân số hoặc số thập phân (VD: 0.5)',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập VctA = AB = (1;1;0), VctB = AC = (0;3;2), VctC = AD = (-1;2;3)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '3', variant: 'number' }
              ],
              screenPreview: 'VctA, VctB, VctC (3D)',
              note: 'Lưu đủ 3 vectơ chung gốc $A$ vào bộ nhớ `VECTOR`.'
            },
            {
              stepNumber: 2,
              title: 'Bấm tích có hướng rồi tính thể tích',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: 'VctA×VctB', variant: 'text' },
                { label: '=', variant: 'equals' },
                { label: 'Abs(VctAns•VctC)÷6', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '1/2  (0.5)',
              note: 'Tích có hướng ra $[2, -2, 3]$, nhân vô hướng với `VctC` ra $3$, chia $6$ được $0.5$.'
            }
          ],
          mathExplanation:
            'Ta có $\\overrightarrow{AB} = (1; 1; 0)$, $\\overrightarrow{AC} = (0; 3; 2)$, $\\overrightarrow{AD} = (-1; 2; 3)$.\nTích có hướng $[\\overrightarrow{AB}, \\overrightarrow{AC}] = (2; -2; 3)$.\nTích hỗn tạp: $[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD} = 2(-1) + (-2)(2) + 3(3) = 3$.\nSuy ra $V_{ABCD} = \\frac{1}{6}|3| = \\frac{1}{2} = 0.5$.'
        },
        {
          id: 'q3-2-7',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Trong không gian $Oxyz$, góc giữa đường thẳng $d: \\begin{cases} x = 2 + t \\\\ y = -1 + t \\\\ z = 3 \\end{cases}$ và mặt phẳng $(P): x + z - 4 = 0$ bằng:',
          hint: 'Cẩn thận bẫy TSA: góc giữa đường thẳng và mặt phẳng dùng công thức $\\sin\\alpha = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d||\\vec{n}_P|}$!',
          options: [
            { id: 'A', label: 'A', content: '$30^\\circ$' },
            { id: 'B', label: 'B', content: '$60^\\circ$' },
            { id: 'C', label: 'C', content: '$45^\\circ$' },
            { id: 'D', label: 'D', content: '$90^\\circ$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập VctA = u_d = (1; 1; 0) và VctB = n_P = (1; 0; 1)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '3', variant: 'number' }
              ],
              screenPreview: 'VctA=[1,1,0], VctB=[1,0,1]',
              note: 'Lưu ý: $z = 3$ không có $t$ nên cao độ của $\\vec{u}_d$ là $0$; mặt phẳng khuyết $y$ nên tung độ của $\\vec{n}_P$ là $0$.'
            },
            {
              stepNumber: 2,
              title: 'Tính góc bằng 90° - Angle(VctA, VctB)',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: '90-Angle(VctA,VctB)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '30',
              note: 'Vì `Angle(VctA, VctB) = 60°` là góc giữa $\\vec{u}_d$ và $\\vec{n}_P$, nên góc giữa $d$ và $(P)$ là $90^\\circ - 60^\\circ = 30^\\circ$.'
            }
          ],
          mathExplanation:
            'Đường thẳng $d$ có VTCP $\\vec{u}_d = (1; 1; 0)$, mặt phẳng $(P)$ có VTPT $\\vec{n}_P = (1; 0; 1)$.\nTa có:\n$$\\sin(d, (P)) = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d|\\cdot|\\vec{n}_P|} = \\frac{|1 \\cdot 1 + 1 \\cdot 0 + 0 \\cdot 1|}{\\sqrt{1^2+1^2+0^2}\\cdot\\sqrt{1^2+0^2+1^2}} = \\frac{1}{2}.$$\nSuy ra $(d, (P)) = 30^\\circ$. Chọn đáp án **A** (tránh bẫy chọn nhầm $60^\\circ$).'
        },
        {
          id: 'q3-2-8',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Trong không gian $Oxyz$, tính khoảng cách từ điểm $M(1; 2; 3)$ đến đường thẳng $d: \\frac{x-1}{2} = \\frac{y}{1} = \\frac{z+1}{-2}$.',
          hint: 'Chọn $A(1; 0; -1) \\in d$, tính $\\overrightarrow{AM} = (0; 2; 4)$ và $\\vec{u}_d = (2; 1; -2)$ rồi bấm `Abs(VctA × VctB) ÷ Abs(VctB)`.',
          acceptedAnswers: ['4', '4.0'],
          placeholder: 'Nhập khoảng cách (VD: 4)',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập VctA = AM = (0; 2; 4) và VctB = u_d = (2; 1; -2)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '3', variant: 'number' }
              ],
              screenPreview: 'VctA=[0,2,4], VctB=[2,1,-2]',
              note: 'Điểm $A(1; 0; -1)$ đọc trực tiếp từ tử số của phương trình chính tắc đường thẳng $d$.'
            },
            {
              stepNumber: 2,
              title: 'Bấm trực tiếp Abs(VctA × VctB) ÷ Abs(VctB)',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: 'Abs(VctA×VctB)÷Abs(VctB)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '4',
              note: 'Máy trả về kết quả nguyên cực đẹp là `4`.'
            }
          ],
          mathExplanation:
            'Đường thẳng $d$ đi qua $A(1; 0; -1)$ và có VTCP $\\vec{u}_d = (2; 1; -2)$ ($|\\vec{u}_d| = 3$).\nTa có $\\overrightarrow{AM} = (0; 2; 4)$.\nTích có hướng $[\\overrightarrow{AM}, \\vec{u}_d] = (-8; 8; -4)$, suy ra $|[\\overrightarrow{AM}, \\vec{u}_d]| = \\sqrt{64 + 64 + 16} = 12$.\nVậy $d(M, d) = \\frac{12}{3} = 4$.'
        },
        {
          id: 'q3-2-9',
          type: 'multiple-choice',
          difficulty: 'hard',
          prompt:
            'Trong không gian $Oxyz$, khoảng cách giữa hai đường thẳng chéo nhau $d_1: \\begin{cases} x = t \\\\ y = 1 + t \\\\ z = 0 \\end{cases}$ và $d_2: \\begin{cases} x = 1 \\\\ y = -1 + s \\\\ z = 2s \\end{cases}$ bằng:',
          hint: 'Nhập $\\vec{u}_1 = (1; 1; 0)$, $\\vec{u}_2 = (0; 1; 2)$ và $\\overrightarrow{M_1 M_2} = (1; -2; 0)$ vào `MENU 5`.',
          options: [
            { id: 'A', label: 'A', content: '$2$' },
            { id: 'B', label: 'B', content: '$3$' },
            { id: 'C', label: 'C', content: '$\\frac{4}{3}$' },
            { id: 'D', label: 'D', content: '$\\sqrt{2}$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'VECTOR',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập VctA = u₁ = (1;1;0), VctB = u₂ = (0;1;2), VctC = M₁M₂ = (1;-2;0)',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '5', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '3', variant: 'number' }
              ],
              screenPreview: 'VctA, VctB, VctC (3D)',
              note: 'Lấy $M_1(0; 1; 0) \\in d_1$ và $M_2(1; -1; 0) \\in d_2 \\implies \\overrightarrow{M_1 M_2} = (1; -2; 0)$.'
            },
            {
              stepNumber: 2,
              title: 'Tính VctA × VctB rồi bấm công thức khoảng cách',
              keys: [
                { label: 'AC', variant: 'action' },
                { label: 'VctA×VctB', variant: 'text' },
                { label: '=', variant: 'equals' },
                { label: 'Abs(VctAns•VctC)÷Abs(VctAns)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '2',
              note: '`VctAns = [2, -2, 1]` có độ dài $3$, tích hỗn tạp bằng $6$, kết quả `6 ÷ 3 = 2`.'
            }
          ],
          mathExplanation:
            'Ta có $M_1(0; 1; 0), \\vec{u}_1 = (1; 1; 0)$ và $M_2(1; -1; 0), \\vec{u}_2 = (0; 1; 2)$.\nSuy ra $\\overrightarrow{M_1 M_2} = (1; -2; 0)$ và $[\\vec{u}_1, \\vec{u}_2] = (2; -2; 1)$.\nTa tính được $|[\\vec{u}_1, \\vec{u}_2]| = \\sqrt{4 + 4 + 1} = 3$ và $[\\vec{u}_1, \\vec{u}_2] \\cdot \\overrightarrow{M_1 M_2} = 2(1) + (-2)(-2) + 1(0) = 6$.\nVậy $d(d_1, d_2) = \\frac{|6|}{3} = 2$. Chọn đáp án **A**.'
        },
        {
          id: 'q3-2-10',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Trong không gian $Oxyz$, cho mặt phẳng $(P): x + 2y - 2z + 10 = 0$ và hai điểm $A(1; 0; 1)$, $B(1; 2; 2)$. Xét tính đúng/sai của các mệnh đề sau:',
          hint: 'Thay tọa độ $A, B$ vào vế trái $(P)$ để xét vị trí tương đối; tìm hình chiếu $H$ của $A$ lên $(P)$ theo công thức $H = A - \\frac{f(A)}{|\\vec{n}|^2}\\vec{n}$.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Hai điểm $A$ và $B$ nằm khác phía đối với mặt phẳng $(P)$.',
              isTrue: false,
              explanation:
                'Đặt $f(x,y,z) = x + 2y - 2z + 10$. Ta có $f(A) = 9 > 0$ và $f(B) = 11 > 0$, nên $A, B$ nằm cùng phía với $(P)$.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Khoảng cách từ điểm $A$ đến mặt phẳng $(P)$ bằng $3$.',
              isTrue: true,
              explanation:
                '$d(A, (P)) = \\frac{|f(A)|}{\\sqrt{1^2 + 2^2 + (-2)^2}} = \\frac{9}{3} = 3$.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Hình chiếu vuông góc của $A$ lên mặt phẳng $(P)$ có tọa độ $H(0; -2; 3)$.',
              isTrue: true,
              explanation:
                'Ta có $t = -\\frac{f(A)}{|\\vec{n}|^2} = -\\frac{9}{9} = -1$, nên $H = (1;0;1) - 1(1;2;-2) = (0; -2; 3)$.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Giá trị nhỏ nhất của tổng $MA + MB$ khi $M$ di động trên $(P)$ bằng $7$.',
              isTrue: true,
              explanation:
                'Điểm đối xứng của $A$ qua $(P)$ là $A\' = 2H - A = (-1; -4; 5)$. Khi đó $\\min(MA + MB) = A\'B = \\sqrt{2^2 + 6^2 + (-3)^2} = \\sqrt{49} = 7$.'
            }
          ],
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Dùng CALC để kiểm tra nhanh f(A) và f(B)',
              keys: [
                { label: 'X+2Y-2Z+10', variant: 'text' },
                { label: 'CALC', variant: 'function' }
              ],
              screenPreview: 'f(A) = 9 ; f(B) = 11',
              note: 'Cả hai đều dương nên $A, B$ cùng phía. Tỉ số $t = -\\frac{9}{9} = -1$ cho ngay $H(0; -2; 3)$ và $A\'(-1; -4; 5)$.'
            },
            {
              stepNumber: 2,
              title: 'Tính độ dài A\'B',
              keys: [
                { label: '√((1-(-1))²+(2-(-4))²+(2-5)²)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '7',
              note: 'Giá trị nhỏ nhất của $MA + MB$ bằng đúng $7$.'
            }
          ],
          mathExplanation:
            'Xét $f(x, y, z) = x + 2y - 2z + 10$ với $\\vec{n} = (1; 2; -2)$, $|\\vec{n}| = 3$.\n- **a) Sai:** $f(A) = 9 > 0$ và $f(B) = 11 > 0 \\implies A, B$ cùng phía với $(P)$.\n- **b) Đúng:** $d(A, (P)) = \\frac{9}{3} = 3$.\n- **c) Đúng:** Đường thẳng qua $A$ vuông góc $(P)$ cắt $(P)$ tại $H = A - \\frac{9}{9}\\vec{n} = (0; -2; 3)$.\n- **d) Đúng:** Đối xứng $A$ qua $H$ là $A\'(-1; -4; 5)$. Vì $A, B$ cùng phía nên $\\min(MA+MB) = A\'B = \\sqrt{2^2 + 6^2 + (-3)^2} = 7$.'
        }
      ]
    },

    // =========================================================================
    // BÀI 3.3: HÌNH HỌC KHÔNG GIAN CỔ ĐIỂN (TƯ DUY — CHỐNG CASIO)
    // =========================================================================
    {
      id: 'lesson-3-3',
      code: 'Bài 3.3',
      trackId: 'track-3-geometry',
      order: 3,
      title: 'Hình học không gian cổ điển',
      subtitle: 'Góc nhị diện, khoảng cách 2 đường chéo nhau & thể tích đa diện/tròn xoay — chống Casio',
      mode: 'thinking',
      difficulty: 'hard',
      xpReward: 180,
      estimatedMinutes: 25,
      tags: ['Tư duy không gian', 'Góc nhị diện', 'Khoảng cách', 'Thể tích', 'Khối tròn xoay'],
      studyGuide: {
        overview:
          'Các câu hỏi Hình học không gian cổ điển trong đề TSA được thiết kế chuyên biệt để "chống bấm máy": đề thường cho tham số cạnh $a$, yêu cầu tính tỉ số thể tích, xác định góc nhị diện (theo chương trình GDPT 2018) hoặc bài toán thực tế về khối tròn xoay (nón, trụ, cầu). Nắm vững 3 kỹ thuật dựng hình cốt lõi — tìm chân đường cao, định lý ba đường vuông góc và công thức tỉ số thể tích Simson — sẽ giúp bạn giải gọn mà không cần tọa độ hóa rườm rà.',
        coreFormulas: [
          {
            title: 'Thể tích khối chóp & khối lăng trụ',
            latex:
              'V_{\\text{chóp}} = \\frac{1}{3} S_{\\text{đáy}} \\cdot h \\quad ; \\quad V_{\\text{lăng trụ}} = S_{\\text{đáy}} \\cdot h',
            note: 'Luôn xác định đúng đường cao $h$ vuông góc với mặt đáy; không bao giờ quên hệ số $\\frac{1}{3}$ của khối chóp.'
          },
          {
            title: 'Công thức tỉ số thể tích Simson (Chóp tam giác)',
            latex:
              '\\frac{V_{S.A\'B\'C\'}}{V_{S.ABC}} = \\frac{SA\'}{SA} \\cdot \\frac{SB\'}{SB} \\cdot \\frac{SC\'}{SC}',
            note: 'Chỉ áp dụng trực tiếp cho khối chóp tam giác. Với chóp tứ giác, cần chia đôi đáy thành 2 tam giác.'
          },
          {
            title: 'Hệ thức khoảng cách từ chân đường cao (3 đường vuông góc)',
            latex:
              '\\frac{1}{d^2} = \\frac{1}{h^2} + \\frac{1}{d_{\\text{đáy}}^2} \\quad ; \\quad \\frac{1}{OH^2} = \\frac{1}{OA^2} + \\frac{1}{OB^2} + \\frac{1}{OC^2}',
            note: 'Từ chân đường cao $A$ của chóp $S.ABC$, kẻ $AM \\perp BC$ rồi $AH \\perp SM$ thì $AH = d(A, (SBC))$ và $\\widehat{SMA}$ là góc phẳng nhị diện $[S, BC, A]$.'
          },
          {
            title: 'Thể tích khối nón, khối trụ và khối cầu',
            latex:
              'V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h \\quad ; \\quad V_{\\text{trụ}} = \\pi R^2 h \\quad ; \\quad V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3',
            note: 'Với hình nón, luôn nhớ liên hệ Pitago $l^2 = R^2 + h^2$; diện tích mặt cầu là $S_{\\text{cầu}} = 4\\pi R^2$.'
          }
        ],
        recognitionTips: {
          whenCasio: [
            'Chỉ nên tọa độ hóa (gán $a = 1$) khi khối đa diện có sẵn 3 cạnh đôi một vuông góc tại một đỉnh (ví dụ $SA \\perp (ABCD)$ đáy hình chữ nhật/vuông) và câu hỏi tính khoảng cách/góc phức tạp.',
            'Dùng Casio chế độ `COMP` để rút gọn nhanh các biểu thức căn thức như $\\frac{1}{\\sqrt{1/3 + 2}}$.'
          ],
          whenManual: [
            'Bài toán tỉ số thể tích, cắt ghép khối đa diện, hoặc hình chóp/lăng trụ xiên không có góc vuông sẵn ở đáy.',
            'Bài toán xác định góc phẳng nhị diện $[P, d, Q]$ và mặt cầu ngoại tiếp hình chóp có cạnh bên vuông góc đáy.',
            'Bài toán thực tế khối tròn xoay (thả vật vào bình nước, cắt ghép hình nón/trụ).'
          ],
          tsaTraps: [
            'Quên nhân hệ số $\\frac{1}{3}$ khi tính thể tích khối chóp hoặc khối nón.',
            'Đề hỏi thể tích phần còn lại (khối chóp cụt / đa diện $ABCMNP$) sau khi cắt nhưng lại điền luôn thể tích chóp nhỏ $S.MNP$.',
            'Nhầm đường sinh $l$ với chiều cao $h$ của hình nón khi tính thể tích $V_{\\text{nón}}$.'
          ]
        },
        workedExamples: [
          {
            title: 'Ví dụ 1: Dựng góc phẳng nhị diện & khoảng cách từ chân đường cao',
            problem:
              'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Tính tang của góc phẳng nhị diện $[S, BD, A]$ và khoảng cách $d(A, (SBD))$.',
            steps: [
              {
                label: 'Bước 1: Dựng đường vuông góc xuống giao tuyến BD',
                detail:
                  'Gọi $O = AC \\cap BD$. Vì $ABCD$ là hình vuông nên $AO \\perp BD$ và $AO = \\frac{a\\sqrt{2}}{2}$.'
              },
              {
                label: 'Bước 2: Xác định góc phẳng nhị diện [S, BD, A]',
                detail:
                  'Vì $BD \\perp AO$ và $BD \\perp SA$ nên $BD \\perp (SAO) \\implies BD \\perp SO$. Do đó góc phẳng nhị diện $[S, BD, A]$ chính là $\\widehat{SOA}$. Ta có $\\tan\\widehat{SOA} = \\frac{SA}{AO} = \\frac{a\\sqrt{3}}{a\\sqrt{2}/2} = \\sqrt{6}$.'
              },
              {
                label: 'Bước 3: Tính khoảng cách d(A, (SBD))',
                detail:
                  'Kẻ $AH \\perp SO \\implies AH \\perp (SBD)$. Áp dụng hệ thức lượng trong $\\triangle SAO$ vuông tại $A$:\n$$\\frac{1}{AH^2} = \\frac{1}{SA^2} + \\frac{1}{AO^2} = \\frac{1}{3a^2} + \\frac{2}{a^2} = \\frac{7}{3a^2} \\implies AH = \\frac{a\\sqrt{21}}{7}.$$'
              }
            ],
            finalAnswer: '$\\tan[S, BD, A] = \\sqrt{6}$ và $d(A, (SBD)) = \\frac{a\\sqrt{21}}{7}$.'
          },
          {
            title: 'Ví dụ 2: Ứng dụng nhanh công thức tỉ số thể tích Simson',
            problem:
              'Cho khối chóp $S.ABC$ có thể tích $V = 24$. Gọi $M, P$ lần lượt là trung điểm của $SA, SC$ và $N$ thuộc cạnh $SB$ sao cho $SN = 2NB$. Tính thể tích khối chóp $S.MNP$.',
            steps: [
              {
                label: 'Bước 1: Xác định các tỉ số cạnh bên',
                detail:
                  '$\\frac{SM}{SA} = \\frac{1}{2}$, $\\frac{SN}{SB} = \\frac{2}{3}$, $\\frac{SP}{SC} = \\frac{1}{2}$.'
              },
              {
                label: 'Bước 2: Áp dụng công thức Simson',
                detail:
                  '$V_{S.MNP} = V_{S.ABC} \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{1}{2} = 24 \\cdot \\frac{1}{6} = 4$.'
              }
            ],
            finalAnswer: '$V_{S.MNP} = 4$.'
          }
        ]
      },
      questions: [
        {
          id: 'q3-3-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA = a\\sqrt{3}$. Thể tích khối chóp $S.ABCD$ bằng:',
          hint: 'Dùng công thức $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$.',
          options: [
            { id: 'A', label: 'A', content: '$\\frac{a^3\\sqrt{3}}{3}$' },
            { id: 'B', label: 'B', content: '$a^3\\sqrt{3}$' },
            { id: 'C', label: 'C', content: '$\\frac{a^3\\sqrt{3}}{6}$' },
            { id: 'D', label: 'D', content: '$\\frac{a^3}{3}$' }
          ],
          correctOptionId: 'A',
          mathExplanation:
            'Diện tích đáy là $S_{ABCD} = a^2$, chiều cao là $h = SA = a\\sqrt{3}$.\nThể tích khối chóp:\n$$V = \\frac{1}{3} S_{ABCD} \\cdot SA = \\frac{1}{3} \\cdot a^2 \\cdot a\\sqrt{3} = \\frac{a^3\\sqrt{3}}{3}.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-3-2',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Cho hình nón có bán kính đáy $R = 3$ và độ dài đường sinh $l = 5$. Thể tích khối nón đã cho bằng:',
          hint: 'Tính chiều cao $h = \\sqrt{l^2 - R^2}$ trước khi thay vào công thức $V = \\frac{1}{3}\\pi R^2 h$.',
          options: [
            { id: 'A', label: 'A', content: '$12\\pi$' },
            { id: 'B', label: 'B', content: '$15\\pi$' },
            { id: 'C', label: 'C', content: '$36\\pi$' },
            { id: 'D', label: 'D', content: '$20\\pi$' }
          ],
          correctOptionId: 'A',
          mathExplanation:
            'Chiều cao của hình nón là $h = \\sqrt{l^2 - R^2} = \\sqrt{5^2 - 3^2} = 4$.\nThể tích khối nón:\n$$V = \\frac{1}{3}\\pi R^2 h = \\frac{1}{3}\\pi \\cdot 3^2 \\cdot 4 = 12\\pi.$$\nChọn đáp án **A** (tránh bẫy dùng nhầm $l = 5$ thay cho $h = 4$).'
        },
        {
          id: 'q3-3-3',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Cho khối lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông cân tại $A$ với $AB = 4$ và chiều cao $AA\' = 6$. Thể tích khối lăng trụ đã cho bằng bao nhiêu?',
          hint: 'Khối lăng trụ KHÔNG có hệ số $\\frac{1}{3}$: $V = S_{ABC} \\cdot AA\'$.',
          acceptedAnswers: ['48', '48.0'],
          placeholder: 'Nhập thể tích (VD: 48)',
          mathExplanation:
            'Diện tích đáy tam giác vuông cân tại $A$: $S_{ABC} = \\frac{1}{2} \\cdot AB \\cdot AC = \\frac{1}{2} \\cdot 4 \\cdot 4 = 8$.\nThể tích khối lăng trụ đứng:\n$$V = S_{ABC} \\cdot AA\' = 8 \\cdot 6 = 48.$$'
        },
        {
          id: 'q3-3-4',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, đáy $ABC$ là tam giác đều cạnh $a$ và $SA = \\frac{3a}{2}$. Số đo góc phẳng nhị diện $[S, BC, A]$ bằng:',
          hint: 'Gọi $M$ là trung điểm $BC$. Chứng minh $BC \\perp (SAM)$ để suy ra $\\widehat{SMA}$ là góc phẳng nhị diện.',
          options: [
            { id: 'A', label: 'A', content: '$60^\\circ$' },
            { id: 'B', label: 'B', content: '$30^\\circ$' },
            { id: 'C', label: 'C', content: '$45^\\circ$' },
            { id: 'D', label: 'D', content: '$90^\\circ$' }
          ],
          correctOptionId: 'A',
          mathExplanation:
            'Gọi $M$ là trung điểm của $BC$. Vì $\\triangle ABC$ đều nên $AM \\perp BC$ và $AM = \\frac{a\\sqrt{3}}{2}$.\nLại có $SA \\perp BC \\implies BC \\perp (SAM) \\implies BC \\perp SM$.\nDo đó góc phẳng nhị diện $[S, BC, A]$ là $\\widehat{SMA}$.\nTrong $\\triangle SAM$ vuông tại $A$:\n$$\\tan\\widehat{SMA} = \\frac{SA}{AM} = \\frac{\\frac{3a}{2}}{\\frac{a\\sqrt{3}}{2}} = \\sqrt{3} \\implies \\widehat{SMA} = 60^\\circ.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-3-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt:
            'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $a$. Xét tính đúng/sai của các mệnh đề sau:',
          hint: 'Vẽ nhanh hình lập phương; nhớ đường chéo mặt bằng $a\\sqrt{2}$, đường chéo khối bằng $a\\sqrt{3}$.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Đường thẳng $BD$ vuông góc với mặt phẳng $(ACC\'A\')$.',
              isTrue: true,
              explanation:
                'Vì $BD \\perp AC$ (hai đường chéo hình vuông) và $BD \\perp AA\'$ (cạnh bên vuông góc đáy) nên $BD \\perp (ACC\'A\')$.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Độ dài đường chéo $AC\'$ bằng $a\\sqrt{2}$.',
              isTrue: false,
              explanation:
                'Đường chéo hình lập phương cạnh $a$ có độ dài $AC\' = \\sqrt{a^2 + a^2 + a^2} = a\\sqrt{3}$.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Góc giữa đường thẳng $A\'C$ và mặt phẳng $(ABCD)$ có tang bằng $\\frac{\\sqrt{2}}{2}$.',
              isTrue: true,
              explanation:
                'Hình chiếu của $A\'C$ lên $(ABCD)$ là $AC = a\\sqrt{2}$, nên $\\tan\\widehat{A\'CA} = \\frac{AA\'}{AC} = \\frac{a}{a\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Thể tích khối tứ diện $ACB\'D\'$ bằng $\\frac{a^3}{3}$.',
              isTrue: true,
              explanation:
                'Tứ diện $ACB\'D\'$ thu được bằng cách cắt bỏ 4 tứ diện vuông ở 4 góc hình lập phương, mỗi tứ diện có thể tích $\\frac{1}{6}a^3$. Vậy $V = a^3 - 4\\cdot\\frac{a^3}{6} = \\frac{a^3}{3}$.'
            }
          ],
          mathExplanation:
            'Trong hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$:\n- **a) Đúng:** $BD \\perp AC$ và $BD \\perp AA\' \\implies BD \\perp (ACC\'A\')$.\n- **b) Sai:** $AC\' = a\\sqrt{3}$.\n- **c) Đúng:** $\\tan(A\'C, (ABCD)) = \\frac{AA\'}{AC} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.\n- **d) Đúng:** $V_{ACB\'D\'} = a^3 - 4 \\cdot \\frac{1}{3} \\cdot \\frac{a^2}{2} \\cdot a = \\frac{a^3}{3}$.'
        },
        {
          id: 'q3-3-6',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Cho khối chóp $S.ABC$ có thể tích $V = 36$. Gọi $M$ là trung điểm của $SA$, $N$ thuộc cạnh $SB$ sao cho $SN = 2NB$ và $P$ thuộc cạnh $SC$ sao cho $SP = 2PC$. Thể tích khối đa diện $ABCMNP$ bằng bao nhiêu?',
          hint: 'Tính $V_{S.MNP}$ bằng công thức Simson, sau đó lấy $V_{S.ABC} - V_{S.MNP}$ để ra thể tích phần còn lại.',
          acceptedAnswers: ['28', '28.0'],
          placeholder: 'Nhập thể tích khối ABCMNP (VD: 28)',
          mathExplanation:
            'Theo công thức tỉ số thể tích Simson:\n$$\\frac{V_{S.MNP}}{V_{S.ABC}} = \\frac{SM}{SA} \\cdot \\frac{SN}{SB} \\cdot \\frac{SP}{SC} = \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{2}{3} = \\frac{2}{9}.$$\nSuy ra $V_{S.MNP} = 36 \\cdot \\frac{2}{9} = 8$.\nDo đó thể tích khối đa diện $ABCMNP$ (phần còn lại) là:\n$$V_{ABCMNP} = 36 - 8 = 28.$$'
        },
        {
          id: 'q3-3-7',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh đều bằng $a$. Khoảng cách từ tâm $O$ của đáy đến mặt phẳng $(SCD)$ bằng:',
          hint: 'Tính $SO = \\frac{a\\sqrt{2}}{2}$ và $OM = \\frac{a}{2}$ (với $M$ là trung điểm $CD$), sau đó áp dụng $\\frac{1}{OH^2} = \\frac{1}{SO^2} + \\frac{1}{OM^2}$.',
          options: [
            { id: 'A', label: 'A', content: '$\\frac{a\\sqrt{6}}{6}$' },
            { id: 'B', label: 'B', content: '$\\frac{a\\sqrt{3}}{3}$' },
            { id: 'C', label: 'C', content: '$\\frac{a\\sqrt{2}}{2}$' },
            { id: 'D', label: 'D', content: '$\\frac{a\\sqrt{6}}{3}$' }
          ],
          correctOptionId: 'A',
          mathExplanation:
            'Gọi $O = AC \\cap BD$, ta có $SO \\perp (ABCD)$ và $OC = \\frac{a\\sqrt{2}}{2}$.\nSuy ra $SO = \\sqrt{SC^2 - OC^2} = \\sqrt{a^2 - \\frac{a^2}{2}} = \\frac{a\\sqrt{2}}{2}$.\nGọi $M$ là trung điểm $CD \\implies OM \\perp CD$ và $OM = \\frac{a}{2}$.\nKẻ $OH \\perp SM \\implies OH = d(O, (SCD))$.\nTa có:\n$$\\frac{1}{OH^2} = \\frac{1}{SO^2} + \\frac{1}{OM^2} = \\frac{2}{a^2} + \\frac{4}{a^2} = \\frac{6}{a^2} \\implies OH = \\frac{a\\sqrt{6}}{6}.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-3-8',
          type: 'multiple-choice',
          difficulty: 'hard',
          prompt:
            'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Khoảng cách giữa hai đường thẳng chéo nhau $SC$ và $BD$ bằng:',
          hint: 'Chứng minh $BD \\perp (SAC)$ tại tâm $O$, sau đó kẻ $OH \\perp SC$ trong $(SAC)$ để được đoạn vuông góc chung.',
          options: [
            { id: 'A', label: 'A', content: '$\\frac{a\\sqrt{6}}{6}$' },
            { id: 'B', label: 'B', content: '$\\frac{a\\sqrt{3}}{3}$' },
            { id: 'C', label: 'C', content: '$\\frac{a\\sqrt{2}}{2}$' },
            { id: 'D', label: 'D', content: '$\\frac{a}{2}$' }
          ],
          correctOptionId: 'A',
          mathExplanation:
            'Gọi $O = AC \\cap BD$. Ta có $BD \\perp AC$ và $BD \\perp SA \\implies BD \\perp (SAC)$ tại $O$.\nTrong mặt phẳng $(SAC)$, kẻ $OH \\perp SC$ ($H \\in SC$). Vì $OH \\subset (SAC)$ nên $OH \\perp BD$.\nDo đó $OH$ là đoạn vuông góc chung của $SC$ và $BD$, tức $d(SC, BD) = OH$.\nTrong $\\triangle SAC$ vuông tại $A$: $SA = a$, $AC = a\\sqrt{2} \\implies SC = a\\sqrt{3}$.\nVì $\\triangle OHC \\sim \\triangle SAC$ nên:\n$$OH = \\frac{OC \\cdot SA}{SC} = \\frac{\\frac{a\\sqrt{2}}{2} \\cdot a}{a\\sqrt{3}} = \\frac{a\\sqrt{6}}{6}.$$\nChọn đáp án **A**.'
        },
        {
          id: 'q3-3-9',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Một chiếc cốc hình trụ có bán kính đáy $R = 3\\text{ cm}$ đang chứa nước. Người ta thả chìm hoàn toàn vào cốc một viên bi hình cầu đặc có bán kính $r = 3\\text{ cm}$ (nước không tràn ra ngoài). Mực nước trong cốc dâng lên thêm bao nhiêu $\\text{cm}$?',
          hint: 'Thể tích phần nước dâng lên hình trụ ($\\pi R^2 \\Delta h$) bằng đúng thể tích viên bi cầu ($\\frac{4}{3}\\pi r^3$).',
          acceptedAnswers: ['4', '4.0'],
          placeholder: 'Nhập chiều cao dâng thêm (VD: 4)',
          unit: 'cm',
          mathExplanation:
            'Theo định luật Ác-si-mét, thể tích phần nước dâng lên bằng thể tích viên bi cầu thả vào:\n$$\\Delta V = \\pi R^2 \\Delta h = \\frac{4}{3}\\pi r^3.$$\nThay $R = r = 3\\text{ cm}$:\n$$\\pi \\cdot 3^2 \\cdot \\Delta h = \\frac{4}{3}\\pi \\cdot 3^3 \\iff 9\\Delta h = 36 \\iff \\Delta h = 4\\text{ cm}.$$'
        },
        {
          id: 'q3-3-10',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác vuông cân tại $B$ với $AB = BC = 2a$, cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA = 2a$. Xét tính đúng/sai của các mệnh đề sau:',
          hint: 'Chứng minh $BC \\perp (SAB)$ để suy ra $\\widehat{SBC} = 90^\\circ$ và nhận xét $A, B$ cùng nhìn đoạn $SC$ dưới góc vuông.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Mặt phẳng $(SBC)$ vuông góc với mặt phẳng $(SAB)$.',
              isTrue: true,
              explanation:
                'Ta có $BC \\perp AB$ và $BC \\perp SA \\implies BC \\perp (SAB)$. Mà $BC \\subset (SBC)$ nên $(SBC) \\perp (SAB)$.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Góc phẳng nhị diện $[S, BC, A]$ bằng $45^\\circ$.',
              isTrue: true,
              explanation:
                'Vì $BC \\perp (SAB)$ nên góc phẳng nhị diện $[S, BC, A]$ là $\\widehat{SBA}$. Do $\\triangle SAB$ vuông cân tại $A$ ($SA = AB = 2a$) nên $\\widehat{SBA} = 45^\\circ$.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Thể tích khối chóp $S.ABC$ bằng $4a^3$.',
              isTrue: false,
              explanation:
                '$V = \\frac{1}{3} \\cdot \\left(\\frac{1}{2} \\cdot 2a \\cdot 2a\\right) \\cdot 2a = \\frac{4a^3}{3} \\neq 4a^3$.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Diện tích mặt cầu ngoại tiếp hình chóp $S.ABC$ bằng $12\\pi a^2$.',
              isTrue: true,
              explanation:
                'Vì $\\widehat{SAC} = \\widehat{SBC} = 90^\\circ$ nên $SC$ là đường kính mặt cầu ngoại tiếp. Ta có $SC = \\sqrt{SA^2 + AB^2 + BC^2} = 2a\\sqrt{3} \\implies R = a\\sqrt{3} \\implies S_{\\text{cầu}} = 4\\pi R^2 = 12\\pi a^2$.'
            }
          ],
          mathExplanation:
            'Ta có $BC \\perp AB$ và $BC \\perp SA \\implies BC \\perp (SAB)$.\n- **a) Đúng:** Vì $BC \\subset (SBC)$ và $BC \\perp (SAB)$.\n- **b) Đúng:** Giao tuyến $BC \\perp (SAB)$ nên góc phẳng nhị diện là $\\widehat{SBA} = 45^\\circ$ (do $SA = AB = 2a$).\n- **c) Sai:** $V = \\frac{1}{3} \\cdot 2a^2 \\cdot 2a = \\frac{4a^3}{3}$.\n- **d) Đúng:** Hai đỉnh $A, B$ cùng nhìn $SC$ dưới góc $90^\\circ$ nên mặt cầu ngoại tiếp có đường kính $SC = \\sqrt{(2a)^2 + (2a)^2 + (2a)^2} = 2a\\sqrt{3}$, bán kính $R = a\\sqrt{3}$, diện tích $S = 4\\pi R^2 = 12\\pi a^2$.'
        }
      ]
    }
  ]
};
