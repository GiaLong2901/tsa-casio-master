import { TSATrack } from '../types/curriculum';

export const TRACK_4_LOGIC_NUMBER: TSATrack = {
  id: 'track-4-logic-number',
  order: 4,
  code: 'CHẶNG 4',
  title: 'Số học & Tư duy Logic',
  subtitle: 'Đặc trưng riêng của kỳ thi Đánh giá Tư duy Bách khoa',
  description:
    'Chinh phục nhóm câu hỏi phân loại đặc trưng của đề thi TSA ĐHBK Hà Nội: số học chia hết, đồng dư bằng Casio fx-580VN X và kỹ thuật giải quyết bài toán thực tế, đọc hiểu bảng biểu, tối ưu hóa, suy luận logic.',
  weightBadge: '~20% đề TSA',
  color: 'purple',
  lessons: [
    {
      id: 'lesson-4-1',
      code: 'Bài 4.1',
      trackId: 'track-4-logic-number',
      order: 1,
      title: 'Số học cơ bản & Phép chia có dư',
      subtitle:
        'Kiểm tra số nguyên tố & phân tích thừa số FACT, tìm GCD/LCM, đếm ước số, tìm dư phép chia bằng ÷R, TABLE & đồng dư',
      mode: 'casio',
      difficulty: 'easy',
      xpReward: 100,
      estimatedMinutes: 18,
      tags: ['FACT', 'GCD / LCM', 'Đếm ước số', 'Đồng dư & TABLE'],
      studyGuide: {
        overview:
          'Phần Số học trong đề thi TSA thường khai thác phép phân tích thừa số nguyên tố, bài toán ƯCLN/BCNN gắn với bối cảnh thực tế, đếm số ước và tìm số dư của lũy thừa bậc cao. Với máy tính Casio fx-580VN X, bạn có thể xử lý trọn vẹn các thao tác FACT, GCD, LCM, phép chia lấy dư ÷R và quét nghiệm nguyên bằng TABLE chỉ trong vài giây.',
        coreFormulas: [
          {
            title: 'Phân tích thừa số nguyên tố & Số ước nguyên dương',
            latex:
              'N = p_1^{a_1} \\cdot p_2^{a_2} \\cdots p_k^{a_k} \\implies d(N) = (a_1 + 1)(a_2 + 1)\\cdots(a_k + 1)',
            note: 'Với $p_1, p_2, \\dots, p_k$ là các số nguyên tố phân biệt. Nếu đề hỏi tổng số ước nguyên (cả âm và dương) thì nhân thêm $2$.'
          },
          {
            title: 'Liên hệ giữa ƯCLN và BCNN',
            latex: '\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = |a \\cdot b|',
            note: 'Mọi ước chung của $a$ và $b$ đều là ước của $\\gcd(a, b)$. Khi tìm $\\gcd$ hoặc $\\operatorname{lcm}$ của $3$ số, lồng hai hàm: $\\gcd(\\gcd(a,b), c)$.'
          },
          {
            title: 'Phép chia có dư & Đồng dư thức',
            latex: 'a = bq + r \\; (0 \\le r < b) \\iff a \\equiv r \\pmod{b}',
            note: 'Nếu $a \\equiv r_1 \\pmod{m}$ và $b \\equiv r_2 \\pmod{m}$ thì $a \\pm b \\equiv r_1 \\pm r_2$, $ab \\equiv r_1 r_2$ và $a^k \\equiv r_1^k \\pmod{m}$.'
          },
          {
            title: 'Định lý nhỏ Fermat & Hạ bậc lũy thừa',
            latex: 'a^{p-1} \\equiv 1 \\pmod{p} \\quad (p \\text{ nguyên tố}, \\; \\gcd(a, p) = 1)',
            note: 'Giúp rút gọn nhanh số mũ cực lớn (như $2^{2025}, 7^{100}$) bằng cách lấy số mũ chia cho chu kỳ $k$ sao cho $a^k \\equiv 1 \\pmod{m}$.'
          }
        ],
        recognitionTips: {
          whenCasio: [
            'Phân tích một số tự nhiên ra thừa số nguyên tố hoặc kiểm tra số nguyên tố nhanh bằng phím FACT.',
            'Tính nhanh ƯCLN (GCD), BCNN (LCM) cho các bài toán chia nhóm, chu kỳ lặp lại của đèn/lịch trình.',
            'Tìm thương và số dư tức thời bằng phím chia có dư ÷R (ALPHA + ÷).',
            'Đếm số nghiệm nguyên thỏa mãn điều kiện chia hết trong một đoạn nhỏ (ví dụ $1 \\le x \\le 50$) bằng chế độ TABLE (MENU 8).'
          ],
          whenManual: [
            'Lũy thừa có số mũ quá lớn vượt giới hạn hiển thị $10^{99}$ của máy tính (như $2^{2025}, 7^{100}$): cần kết hợp hạ bậc đồng dư tay và bấm Casio kiểm tra chu kỳ nhỏ.',
            'Hệ phương trình đồng dư nhiều ẩn hoặc số chia lớn cần biến đổi đại số (nhân thêm hằng số để đưa về cùng số dư) rồi mới kiểm chứng.'
          ],
          tsaTraps: [
            'Nhầm lẫn giữa "số hộp/số nhóm nhiều nhất" ($\\gcd$) với "số lượng phần tử trong mỗi hộp" (tổng các thương $a/\\gcd + b/\\gcd$).',
            'Quên đổi đơn vị thời gian (giây sang phút, phút sang giờ) sau khi tính $\\operatorname{lcm}$ trong bài toán chu kỳ.',
            'Khi dùng $\\text{FACT}$ trên Casio, nếu màn hình vẫn giữ nguyên số ban đầu (không tách thành tích) thì đó là số nguyên tố (hoặc có ước nguyên tố quá lớn $> 10^3$ không tách tiếp được — cần chú ý dấu ngoặc trên máy).'
          ]
        },
        casioWorkflow: [
          {
            step: 1,
            title: 'Phân tích thừa số nguyên tố (FACT)',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '1', variant: 'number' },
              { label: 'Nhập số', variant: 'text' },
              { label: '=', variant: 'equals' },
              { label: 'SHIFT', variant: 'shift' },
              { label: '° \' "', variant: 'function' }
            ],
            why: 'Phím phụ FACT nằm trên phím độ (° \' ") giúp phân tích ngay kết quả vừa tính thành tích các thừa số nguyên tố dạng $p_1^{a_1} \\times p_2^{a_2}$, từ đó đọc trực tiếp số mũ để tính số ước $d(N)$.',
            lcdPreview: '360 = 2³ × 3² × 5'
          },
          {
            step: 2,
            title: 'Tính ƯCLN (GCD) và BCNN (LCM)',
            keys: [
              { label: 'ALPHA', variant: 'alpha' },
              { label: '×', variant: 'operator' },
              { label: 'a', variant: 'text' },
              { label: 'SHIFT', variant: 'shift' },
              { label: ')', variant: 'operator' },
              { label: 'b', variant: 'text' },
              { label: ')', variant: 'operator' },
              { label: '=', variant: 'equals' }
            ],
            why: 'ALPHA + × gọi hàm GCD(, còn ALPHA + ÷ (hoặc trên một số bản là ALPHA + × / ÷: trên fx-580VN X, GCD là ALPHA + × và LCM là ALPHA + ÷ trong menu hoặc nhấn trực tiếp phím chữ đỏ). Dấu phẩy ngăn cách hai số bấm bằng SHIFT + ). Với 3 số, bấm lồng GCD(GCD(a,b),c).',
            lcdPreview: 'GCD(168, 252) = 84'
          },
          {
            step: 3,
            title: 'Phép chia có dư tức thời (÷R)',
            keys: [
              { label: 'Số bị chia', variant: 'text' },
              { label: 'ALPHA', variant: 'alpha' },
              { label: 'R (phím phân số / ÷R)', variant: 'function' },
              { label: 'Số chia', variant: 'text' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Lệnh ÷R trên fx-580VN X (nhấn ALPHA rồi phím có chữ đỏ ÷R) trả về đồng thời thương nguyên $q$ và số dư $r$, cực nhanh khi kiểm tra tính chia hết và tìm chu kỳ đồng dư.',
            lcdPreview: '2025 ÷R 17  ->  119, R=2'
          },
          {
            step: 4,
            title: 'Quét nghiệm nguyên chia hết bằng TABLE',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '8', variant: 'number' },
              { label: 'Nhập f(x) = (3x+5)/7', variant: 'text' },
              { label: '=', variant: 'equals' },
              { label: 'Start: 1, End: 30, Step: 1', variant: 'text' }
            ],
            why: 'Biểu thức $A(x)$ chia hết cho $m$ khi và chỉ khi $f(x) = \\frac{A(x)}{m}$ nhận giá trị nguyên. Dùng TABLE quét với Step $= 1$ giúp tìm ngay quy luật cấp số cộng của nghiệm $x$ mà không sợ tính nhầm.',
            lcdPreview: 'x=3 -> f(x)=2 ; x=10 -> f(x)=5'
          }
        ],
        workedExamples: [
          {
            title: 'Ví dụ 1: Đếm số ước nguyên dương & tìm ước chung bằng FACT và GCD',
            problem: 'Tìm số ước nguyên dương chung của hai số $A = 540$ và $B = 720$.',
            steps: [
              {
                label: 'Bước 1: Tìm $\\gcd(540, 720)$ bằng Casio',
                detail:
                  'Ước chung của $A$ và $B$ chính là ước của $\\gcd(A, B)$. Bấm hàm GCD trên máy tính.',
                keys: [
                  { label: 'ALPHA', variant: 'alpha' },
                  { label: '×', variant: 'operator' },
                  { label: '540', variant: 'number' },
                  { label: 'SHIFT', variant: 'shift' },
                  { label: ')', variant: 'operator' },
                  { label: '720', variant: 'number' },
                  { label: ')', variant: 'operator' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: 'GCD(540, 720) = 180'
              },
              {
                label: 'Bước 2: Phân tích $180$ ra thừa số nguyên tố bằng FACT',
                detail: 'Từ kết quả $180$ đang hiển thị trên màn hình, bấm tổ hợp phím FACT.',
                keys: [
                  { label: 'SHIFT', variant: 'shift' },
                  { label: '° \' "', variant: 'function' }
                ],
                lcdOutput: '2² × 3² × 5'
              },
              {
                label: 'Bước 3: Áp dụng công thức đếm ước',
                detail:
                  'Vì $180 = 2^2 \\cdot 3^2 \\cdot 5^1$, số ước nguyên dương của $180$ là $(2+1)(2+1)(1+1) = 3 \\cdot 3 \\cdot 2 = 18$.'
              }
            ],
            finalAnswer: 'Hai số $540$ và $720$ có tất cả **$18$** ước nguyên dương chung.'
          },
          {
            title: 'Ví dụ 2: Tìm số dư của lũy thừa lớn bằng chu kỳ đồng dư',
            problem: 'Tìm số dư khi chia $3^{2026}$ cho $13$.',
            steps: [
              {
                label: 'Bước 1: Dò chu kỳ lũy thừa của $3$ theo modulo $13$',
                detail:
                  'Tính lần lượt $3^1, 3^2, 3^3$ chia cho $13$ bằng phím $\\div R$ hoặc nhẩm trực tiếp.',
                keys: [
                  { label: '3', variant: 'number' },
                  { label: 'x^□', variant: 'function' },
                  { label: '3', variant: 'number' },
                  { label: 'ALPHA', variant: 'alpha' },
                  { label: '÷R', variant: 'function' },
                  { label: '13', variant: 'number' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '27 ÷R 13  ->  2, R=1'
              },
              {
                label: 'Bước 2: Chia số mũ $2026$ cho chu kỳ $3$',
                detail: 'Vì $3^3 = 27 \\equiv 1 \\pmod{13}$, ta lấy $2026 \\div R \\; 3$ trên Casio.',
                keys: [
                  { label: '2026', variant: 'number' },
                  { label: 'ALPHA', variant: 'alpha' },
                  { label: '÷R', variant: 'function' },
                  { label: '3', variant: 'number' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '675, R=1'
              },
              {
                label: 'Bước 3: Kết luận số dư',
                detail:
                  'Ta có $3^{2026} = 3^{3 \\cdot 675 + 1} = (3^3)^{675} \\cdot 3^1 \\equiv 1^{675} \\cdot 3 = 3 \\pmod{13}$.'
              }
            ],
            finalAnswer: 'Số dư khi chia $3^{2026}$ cho $13$ là **$3$**.'
          }
        ]
      },
      questions: [
        {
          id: 'q4-1-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt: 'Phân tích số $N = 2024$ ra thừa số nguyên tố. Kết quả nào sau đây đúng?',
          hint: 'Nhập $2024 =$ rồi bấm tổ hợp phím SHIFT + ° \' " (FACT) trên Casio fx-580VN X.',
          options: [
            { id: 'A', label: 'A', content: '$2^3 \\cdot 11 \\cdot 23$' },
            { id: 'B', label: 'B', content: '$2^2 \\cdot 11 \\cdot 46$' },
            { id: 'C', label: 'C', content: '$2^3 \\cdot 3 \\cdot 83$' },
            { id: 'D', label: 'D', content: '$2^4 \\cdot 11 \\cdot 13$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Nhập số $2024$ vào màn hình tính toán',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '1', variant: 'number' },
                { label: '2024', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '2024',
              note: 'Bắt buộc phải nhấn phím = để lưu giá trị $2024$ vào bộ nhớ kết quả trước khi dùng lệnh FACT.'
            },
            {
              stepNumber: 2,
              title: 'Gọi chức năng phân tích thừa số FACT',
              keys: [
                { label: 'SHIFT', variant: 'shift' },
                { label: '° \' "', variant: 'function' }
              ],
              screenPreview: '2³ × 11 × 23',
              note: 'Máy hiển thị ngay phân tích thừa số nguyên tố $2^3 \\times 11 \\times 23$. Lưu ý đáp án B có $46$ không phải số nguyên tố.'
            }
          ],
          mathExplanation:
            'Ta chia liên tiếp $2024$ cho $2$: $2024 = 2 \\cdot 1012 = 2^2 \\cdot 506 = 2^3 \\cdot 253$. Tiếp theo, $253$ có tổng các chữ số ở vị trí lẻ trừ vị trí chẵn bằng $2 + 3 - 5 = 0$ nên chia hết cho $11$: $253 = 11 \\cdot 23$. Vì $2, 11, 23$ đều là số nguyên tố nên $2024 = 2^3 \\cdot 11 \\cdot 23$. Chọn **A**.'
        },
        {
          id: 'q4-1-2',
          type: 'short-answer',
          difficulty: 'easy',
          prompt: 'Tìm số dư khi chia $2025$ cho $17$.',
          hint: 'Dùng tính năng chia có dư $\\div R$ (ALPHA + phím phân số/÷R) trên Casio fx-580VN X.',
          acceptedAnswers: ['2'],
          placeholder: 'Nhập số dư...',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Thực hiện phép chia có dư $2025 \\div R \\; 17$',
              keys: [
                { label: '2025', variant: 'number' },
                { label: 'ALPHA', variant: 'alpha' },
                { label: '÷R', variant: 'function' },
                { label: '17', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '119, R=2',
              note: 'Kết quả `119, R=2` nghĩa là thương nguyên bằng $119$ và số dư bằng $2$.'
            }
          ],
          mathExplanation:
            'Ta có $17 \\cdot 100 = 1700$, suy ra $2025 - 1700 = 325$. Tiếp tục lấy $325 = 17 \\cdot 19 + 2$ (vì $17 \\cdot 19 = 323$). Do đó $2025 = 17 \\cdot 119 + 2$, nên số dư khi chia $2025$ cho $17$ là **$2$**.'
        },
        {
          id: 'q4-1-3',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt: 'Số tự nhiên $N = 360$ có bao nhiêu ước số nguyên dương?',
          hint: 'Phân tích $360$ ra thừa số nguyên tố bằng FACT rồi áp dụng $d(N) = (a_1+1)(a_2+1)\\cdots(a_k+1)$.',
          options: [
            { id: 'A', label: 'A', content: '$18$' },
            { id: 'B', label: 'B', content: '$20$' },
            { id: 'C', label: 'C', content: '$24$' },
            { id: 'D', label: 'D', content: '$30$' }
          ],
          correctOptionId: 'C',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Phân tích $360$ bằng FACT',
              keys: [
                { label: '360', variant: 'number' },
                { label: '=', variant: 'equals' },
                { label: 'SHIFT', variant: 'shift' },
                { label: '° \' "', variant: 'function' }
              ],
              screenPreview: '2³ × 3² × 5',
              note: 'Đọc số mũ của các thừa số nguyên tố: $a_1 = 3$, $a_2 = 2$, $a_3 = 1$ (nhớ số $5$ có số mũ ngầm định là $1$).'
            },
            {
              stepNumber: 2,
              title: 'Tính tích các (số mũ + 1)',
              keys: [
                { label: '4', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '3', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '2', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '24',
              note: 'Áp dụng công thức đếm ước nguyên dương $d(360) = (3+1)(2+1)(1+1) = 24$.'
            }
          ],
          mathExplanation:
            'Phân tích ra thừa số nguyên tố: $360 = 36 \\cdot 10 = 2^3 \\cdot 3^2 \\cdot 5^1$. Số ước nguyên dương của $360$ là $d(360) = (3 + 1)(2 + 1)(1 + 1) = 4 \\cdot 3 \\cdot 2 = 24$. Chọn **C**.'
        },
        {
          id: 'q4-1-4',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Một phân xưởng có $168$ linh kiện loại I và $252$ linh kiện loại II. Người quản lý muốn chia đều cả hai loại linh kiện vào các hộp sao cho số hộp là nhiều nhất có thể và mỗi hộp có số lượng từng loại như nhau. Khi đó, mỗi hộp chứa tổng cộng bao nhiêu linh kiện?',
          hint: 'Số hộp nhiều nhất là $\\gcd(168, 252)$. Cẩn thận: đề hỏi TỔNG SỐ LINH KIỆN TRONG MỖI HỘP, không phải số hộp!',
          options: [
            { id: 'A', label: 'A', content: '$5$' },
            { id: 'B', label: 'B', content: '$84$' },
            { id: 'C', label: 'C', content: '$7$' },
            { id: 'D', label: 'D', content: '$10$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tìm số hộp nhiều nhất bằng GCD',
              keys: [
                { label: 'ALPHA', variant: 'alpha' },
                { label: '×', variant: 'operator' },
                { label: '168', variant: 'number' },
                { label: 'SHIFT', variant: 'shift' },
                { label: ')', variant: 'operator' },
                { label: '252', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'GCD(168, 252) = 84',
              note: 'Số hộp nhiều nhất có thể chia là $84$ hộp. Đừng vội chọn đáp án B!'
            },
            {
              stepNumber: 2,
              title: 'Tính tổng số linh kiện trong mỗi hộp',
              keys: [
                { label: '(', variant: 'operator' },
                { label: '168', variant: 'number' },
                { label: '+', variant: 'operator' },
                { label: '252', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '÷', variant: 'operator' },
                { label: 'Ans', variant: 'function' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '5',
              note: 'Lấy tổng số linh kiện chia cho số hộp $84$ thu được $5$ linh kiện/hộp.'
            }
          ],
          mathExplanation:
            'Để chia đều cả hai loại linh kiện vào nhiều hộp nhất, số hộp phải là ước chung lớn nhất của $168$ và $252$. Ta có $168 = 2^3 \\cdot 3 \\cdot 7$ và $252 = 2^2 \\cdot 3^2 \\cdot 7$, suy ra $\\gcd(168, 252) = 2^2 \\cdot 3 \\cdot 7 = 84$ (hộp). Khi đó mỗi hộp có $\\frac{168}{84} = 2$ linh kiện loại I và $\\frac{252}{84} = 3$ linh kiện loại II. Tổng số linh kiện mỗi hộp là $2 + 3 = 5$. Chọn **A**.'
        },
        {
          id: 'q4-1-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt: 'Cho hai số nguyên dương $a = 120$ và $b = 180$. Xét tính đúng sai của các mệnh đề sau:',
          hint: 'Dùng GCD, LCM và FACT trên Casio để kiểm chứng từng mệnh đề một cách tuyệt đối chính xác.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: '$\\gcd(120, 180) = 60$.',
              isTrue: true,
              explanation:
                'Ta có $120 = 2^3 \\cdot 3 \\cdot 5$ và $180 = 2^2 \\cdot 3^2 \\cdot 5$, nên $\\gcd(120, 180) = 2^2 \\cdot 3 \\cdot 5 = 60$. Mệnh đề **Đúng**.'
            },
            {
              id: 'b',
              label: 'b',
              content: '$\\operatorname{lcm}(120, 180) = 720$.',
              isTrue: false,
              explanation:
                '$\\operatorname{lcm}(120, 180) = \\frac{120 \\cdot 180}{60} = 360 \\neq 720$. Mệnh đề **Sai**.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Số ước nguyên dương chung của $120$ và $180$ là $12$.',
              isTrue: true,
              explanation:
                'Các ước chung của $120$ và $180$ chính là ước của $\\gcd(120, 180) = 60 = 2^2 \\cdot 3^1 \\cdot 5^1$. Số ước nguyên dương là $(2+1)(1+1)(1+1) = 12$. Mệnh đề **Đúng**.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Tích $a \\cdot b = 21600$ có đúng $48$ ước nguyên dương.',
              isTrue: false,
              explanation:
                '$21600 = 2^5 \\cdot 3^3 \\cdot 5^2$, nên số ước nguyên dương là $(5+1)(3+1)(2+1) = 6 \\cdot 4 \\cdot 3 = 72 \\neq 48$. Mệnh đề **Sai**.'
            }
          ],
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Kiểm tra GCD và LCM bằng Casio',
              keys: [
                { label: 'ALPHA', variant: 'alpha' },
                { label: '×', variant: 'operator' },
                { label: '120', variant: 'number' },
                { label: 'SHIFT', variant: 'shift' },
                { label: ')', variant: 'operator' },
                { label: '180', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'GCD(120, 180) = 60',
              note: 'Sau đó bấm SHIFT + ° \' " (FACT) ngay trên $60$ để ra $2^2 \\times 3 \\times 5$ kiểm tra mệnh đề c.'
            },
            {
              stepNumber: 2,
              title: 'Phân tích $21600$ bằng FACT cho mệnh đề d',
              keys: [
                { label: '120', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '180', variant: 'number' },
                { label: '=', variant: 'equals' },
                { label: 'SHIFT', variant: 'shift' },
                { label: '° \' "', variant: 'function' }
              ],
              screenPreview: '2⁵ × 3³ × 5²',
              note: 'Số ước nguyên dương là $(5+1)(3+1)(2+1) = 72$, khác $48$.'
            }
          ],
          mathExplanation:
            'Ta có $120 = 2^3 \\cdot 3 \\cdot 5$ và $180 = 2^2 \\cdot 3^2 \\cdot 5$. Từ đó suy ra $\\gcd(120, 180) = 60 = 2^2 \\cdot 3 \\cdot 5$ (có $12$ ước nguyên dương), $\\operatorname{lcm}(120, 180) = 360$, và $120 \\cdot 180 = 21600 = 2^5 \\cdot 3^3 \\cdot 5^2$ có $72$ ước nguyên dương. Vậy: **a) Đúng, b) Sai, c) Đúng, d) Sai**.'
        },
        {
          id: 'q4-1-6',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Ba đèn tín hiệu tại một trạm kiểm soát nhấp nháy theo chu kỳ lần lượt là $18$ giây, $24$ giây và $30$ giây. Lúc $8\\text{h}00$, cả ba đèn cùng sáng. Hỏi sau ít nhất bao nhiêu phút thì cả ba đèn lại cùng sáng lần tiếp theo?',
          hint: 'Tính $\\operatorname{lcm}(18, 24, 30)$ (đơn vị giây) rồi chia cho $60$ để đổi sang phút.',
          acceptedAnswers: ['6'],
          placeholder: 'Nhập số phút...',
          unit: 'phút',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính BCNN của 3 số bằng hàm LCM lồng nhau',
              keys: [
                { label: 'LCM(', variant: 'function' },
                { label: 'LCM(', variant: 'function' },
                { label: '18', variant: 'number' },
                { label: ',', variant: 'operator' },
                { label: '24', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: ',', variant: 'operator' },
                { label: '30', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'LCM(LCM(18,24),30) = 360',
              note: 'Thời gian ngắn nhất để cả 3 đèn cùng sáng lại là $360$ giây.'
            },
            {
              stepNumber: 2,
              title: 'Đổi từ giây sang phút',
              keys: [
                { label: '÷', variant: 'operator' },
                { label: '60', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '6',
              note: 'Chú ý đơn vị đề bài hỏi là PHÚT: $360 \\div 60 = 6$ phút.'
            }
          ],
          mathExplanation:
            'Khoảng thời gian ngắn nhất (tính bằng giây) để cả ba đèn lại cùng sáng là $T = \\operatorname{lcm}(18, 24, 30)$. Phân tích: $18 = 2 \\cdot 3^2$, $24 = 2^3 \\cdot 3$, $30 = 2 \\cdot 3 \\cdot 5 \\implies T = 2^3 \\cdot 3^2 \\cdot 5 = 360$ giây. Đổi sang phút: $\\frac{360}{60} = 6$ phút.'
        },
        {
          id: 'q4-1-7',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Có bao nhiêu số nguyên $x$ thỏa mãn $1 \\le x \\le 50$ sao cho $3x + 5$ chia hết cho $7$?',
          hint: 'Dùng TABLE nhập $f(x) = \\frac{3x+5}{7}$ hoặc giải đồng dư $3x + 5 \\equiv 0 \\pmod{7}$.',
          options: [
            { id: 'A', label: 'A', content: '$6$' },
            { id: 'B', label: 'B', content: '$7$' },
            { id: 'C', label: 'C', content: '$8$' },
            { id: 'D', label: 'D', content: '$9$' }
          ],
          correctOptionId: 'B',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Vào chế độ TABLE và nhập $f(x) = \\frac{3x+5}{7}$',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
                { label: '(3X+5)÷7', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'f(x) = (3x+5)/7',
              note: '$3x + 5$ chia hết cho $7$ khi và chỉ khi $f(x)$ là số nguyên.'
            },
            {
              stepNumber: 2,
              title: 'Thiết lập miền quét để tìm quy luật nghiệm',
              keys: [
                { label: 'Start: 1', variant: 'text' },
                { label: 'End: 25', variant: 'text' },
                { label: 'Step: 1', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'x=3 -> 2 ; x=10 -> 5 ; x=17 -> 8',
              note: 'Các nghiệm tạo thành cấp số cộng công sai $7$: $3, 10, 17, 24, 31, 38, 45$. Đếm được $7$ giá trị.'
            }
          ],
          mathExplanation:
            'Ta giải phương trình đồng dư: $3x + 5 \\equiv 0 \\pmod{7} \\iff 3x \\equiv -5 \\equiv 2 \\equiv 9 \\pmod{7}$. Vì $\\gcd(3, 7) = 1$, chia cả hai vế cho $3$ ta được $x \\equiv 3 \\pmod{7}$, hay $x = 7k + 3$ ($k \\in \\mathbb{Z}$). Với $1 \\le 7k + 3 \\le 50 \\iff -\\frac{2}{7} \\le k \\le \\frac{47}{7} \\approx 6{,}71$, ta có $k \\in \\{0, 1, 2, 3, 4, 5, 6\\}$. Vậy có đúng $7$ số nguyên $x$ thỏa mãn. Chọn **B**.'
        },
        {
          id: 'q4-1-8',
          type: 'multiple-choice',
          difficulty: 'hard',
          prompt: 'Tìm số dư khi chia $2^{2025}$ cho $7$.',
          hint: 'Tìm số mũ nhỏ nhất $k$ sao cho $2^k \\equiv 1 \\pmod{7}$ (chú ý $2^3 = 8$), rồi chia $2025$ cho $k$.',
          options: [
            { id: 'A', label: 'A', content: '$1$' },
            { id: 'B', label: 'B', content: '$2$' },
            { id: 'C', label: 'C', content: '$4$' },
            { id: 'D', label: 'D', content: '$6$' }
          ],
          correctOptionId: 'A',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Kiểm tra chu kỳ của $2^k$ theo modulo $7$',
              keys: [
                { label: '2', variant: 'number' },
                { label: 'x^□', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: 'ALPHA', variant: 'alpha' },
                { label: '÷R', variant: 'function' },
                { label: '7', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '1, R=1',
              note: 'Vì $2^3 = 8 \\equiv 1 \\pmod{7}$ nên chu kỳ lặp lại của số dư là $3$.'
            },
            {
              stepNumber: 2,
              title: 'Chia số mũ $2025$ cho chu kỳ $3$',
              keys: [
                { label: '2025', variant: 'number' },
                { label: 'ALPHA', variant: 'alpha' },
                { label: '÷R', variant: 'function' },
                { label: '3', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '675, R=0',
              note: '$2025$ chia hết cho $3$, nên $2^{2025} = (2^3)^{675} \\equiv 1^{675} = 1 \\pmod{7}$.'
            }
          ],
          mathExplanation:
            'Ta có $2^3 = 8 \\equiv 1 \\pmod{7}$. Xét số mũ $2025$: vì tổng các chữ số là $2 + 0 + 2 + 5 = 9$ chia hết cho $3$, ta viết $2025 = 3 \\cdot 675$. Suy ra $2^{2025} = (2^3)^{675} \\equiv 1^{675} = 1 \\pmod{7}$. Vậy số dư cần tìm là $1$. Chọn **A**.'
        },
        {
          id: 'q4-1-9',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Tìm số nguyên dương nhỏ nhất $n$ sao cho khi chia $n$ cho $5$ dư $3$, chia $n$ cho $7$ dư $4$ và chia $n$ cho $9$ dư $5$.',
          hint: 'Nhận xét quy luật của $2n$: chia $5$ dư $6 \\equiv 1$, chia $7$ dư $8 \\equiv 1$, chia $9$ dư $10 \\equiv 1$!',
          acceptedAnswers: ['158'],
          placeholder: 'Nhập số nguyên dương n...',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính BCNN của $5, 7, 9$',
              keys: [
                { label: '5', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '7', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '9', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '315',
              note: 'Vì $5, 7, 9$ đôi một nguyên tố cùng nhau nên $\\operatorname{lcm}(5, 7, 9) = 315$. Từ $2n - 1 = 315k$, chọn $k = 1$ để $2n$ chẵn.'
            },
            {
              stepNumber: 2,
              title: 'Tìm $n$ và kiểm chứng lại bằng $\\div R$',
              keys: [
                { label: '(', variant: 'operator' },
                { label: '315', variant: 'number' },
                { label: '+', variant: 'operator' },
                { label: '1', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '÷', variant: 'operator' },
                { label: '2', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '158',
              note: 'Thử lại bằng $\\div R$: $158 \\div R \\; 5 = 31, R=3$; $158 \\div R \\; 7 = 22, R=4$; $158 \\div R \\; 9 = 17, R=5$. Chính xác!'
            }
          ],
          mathExplanation:
            'Theo giả thiết ta có hệ đồng dư: $n \\equiv 3 \\pmod{5}$, $n \\equiv 4 \\pmod{7}$, $n \\equiv 5 \\pmod{9}$. Nhân hai vế của cả ba đồng dư thức với $2$, ta được: $2n \\equiv 6 \\equiv 1 \\pmod{5}$, $2n \\equiv 8 \\equiv 1 \\pmod{7}$, $2n \\equiv 10 \\equiv 1 \\pmod{9}$. Do đó $2n - 1$ là bội chung của $5, 7, 9$. Vì $\\operatorname{lcm}(5, 7, 9) = 315$ và $n$ nguyên dương nhỏ nhất, ta chọn $2n - 1 = 315 \\implies 2n = 316 \\implies n = 158$.'
        },
        {
          id: 'q4-1-10',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Xét số tự nhiên $A = 7^{100} - 1$ và các tính chất chia hết của nó. Các khẳng định sau đúng hay sai?',
          hint: 'Dùng đồng dư hạ bậc theo chu kỳ: $7^2 = 49$, $7^4 = 2401$, và kiểm tra $7^k \\pmod{13}$ bằng Casio.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Chữ số tận cùng của $7^{100}$ là $1$.',
              isTrue: true,
              explanation:
                'Ta có $7^4 = 2401 \\equiv 1 \\pmod{10}$, nên $7^{100} = (7^4)^{25} \\equiv 1^{25} = 1 \\pmod{10}$. Mệnh đề **Đúng**.'
            },
            {
              id: 'b',
              label: 'b',
              content: '$A$ chia hết cho $10$.',
              isTrue: true,
              explanation:
                'Vì $7^{100}$ có chữ số tận cùng là $1$ nên $A = 7^{100} - 1$ có chữ số tận cùng là $0$, suy ra $10 \\mid A$. Mệnh đề **Đúng**.'
            },
            {
              id: 'c',
              label: 'c',
              content: '$A$ chia hết cho $48$.',
              isTrue: true,
              explanation:
                'Ta có $7^2 = 49 \\equiv 1 \\pmod{48} \\implies 7^{100} = (7^2)^{50} \\equiv 1^{50} = 1 \\pmod{48}$, nên $48 \\mid (7^{100} - 1)$. Mệnh đề **Đúng**.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Số dư của $7^{100}$ khi chia cho $13$ là $3$.',
              isTrue: false,
              explanation:
                'Theo định lý nhỏ Fermat, $7^{12} \\equiv 1 \\pmod{13}$. Vì $100 = 12 \\cdot 8 + 4$, ta có $7^{100} \\equiv 7^4 = 2401 \\pmod{13}$. Mà $2401 = 13 \\cdot 184 + 9$, nên số dư là $9 \\neq 3$. Mệnh đề **Sai**.'
            }
          ],
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Kiểm tra $7^4 \\div R \\; 10$ và $7^2 \\div R \\; 48$',
              keys: [
                { label: '7', variant: 'number' },
                { label: 'x^□', variant: 'function' },
                { label: '4', variant: 'number' },
                { label: 'ALPHA', variant: 'alpha' },
                { label: '÷R', variant: 'function' },
                { label: '10', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '240, R=1',
              note: '$7^4 \\equiv 1 \\pmod{10}$ và $7^2 = 49 \\equiv 1 \\pmod{48}$ xác nhận nhanh các mệnh đề a, b, c.'
            },
            {
              stepNumber: 2,
              title: 'Tìm số dư của $7^{100}$ chia cho $13$',
              keys: [
                { label: '7', variant: 'number' },
                { label: 'x^□', variant: 'function' },
                { label: '4', variant: 'number' },
                { label: 'ALPHA', variant: 'alpha' },
                { label: '÷R', variant: 'function' },
                { label: '13', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '184, R=9',
              note: 'Theo Fermat nhỏ, $7^{12} \\equiv 1 \\pmod{13}$ và $100 \\div R \\; 12$ dư $4$, nên $7^{100} \\equiv 7^4 \\equiv 9 \\pmod{13}$.'
            }
          ],
          mathExplanation:
            'Ta có $7^4 = 2401 \\equiv 1 \\pmod{10} \\implies 7^{100} = (7^4)^{25} \\equiv 1 \\pmod{10}$, nên a) và b) Đúng. Tiếp theo $7^2 = 49 \\equiv 1 \\pmod{48} \\implies 7^{100} = (7^2)^{50} \\equiv 1 \\pmod{48}$, nên c) Đúng. Với modulo $13$, theo định lý nhỏ Fermat $7^{12} \\equiv 1 \\pmod{13}$ và $100 = 12 \\cdot 8 + 4$, nên $7^{100} \\equiv 7^4 = 2401 \\equiv 9 \\pmod{13} \\neq 3$, do đó d) Sai. Kết quả: **a) Đúng, b) Đúng, c) Đúng, d) Sai**.'
        }
      ]
    },
    {
      id: 'lesson-4-2',
      code: 'Bài 4.2',
      trackId: 'track-4-logic-number',
      order: 2,
      title: 'Toán thực tế, Tối ưu hóa & Đọc hiểu bảng biểu/số liệu',
      subtitle:
        'Kỹ thuật phân tích dữ liệu, phần trăm tăng trưởng, tối ưu chi phí/lợi nhuận và loại trừ nhanh chuẩn đề TSA',
      mode: 'thinking',
      difficulty: 'hard',
      xpReward: 140,
      estimatedMinutes: 24,
      tags: ['Đọc bảng biểu', 'Tăng trưởng %', 'Tối ưu hóa', 'Tư duy loại trừ'],
      studyGuide: {
        overview:
          'Đây là nhóm câu hỏi "đinh" tạo nên bản sắc của kỳ thi Đánh giá Tư duy (TSA) Bách khoa Hà Nội. Thay vì yêu cầu thuộc công thức máy móc, đề bài đặt bạn vào các tình huống thực tiễn: đọc bảng số liệu kinh tế/năng lượng, tính tăng trưởng kép, tối ưu lợi nhuận hoặc chi phí vật liệu, quy hoạch tuyến tính và suy luận logic loại trừ. Chìa khóa thành công là mô hình hóa đúng biến số, tránh bẫy phần trăm và tận dụng Casio để kiểm tra cực trị cực nhanh.',
        coreFormulas: [
          {
            title: 'Tốc độ tăng trưởng & Phần trăm thay đổi',
            latex:
              '\\Delta\\% = \\frac{V_{\\text{mới}} - V_{\\text{cũ}}}{V_{\\text{cũ}}} \\times 100\\%',
            note: 'Luôn chia cho giá trị **gốc ($V_{\\text{cũ}}$)**. Phân biệt rõ "% thay đổi tương đối" với "điểm phần trăm" (hiệu trực tiếp hai tỷ trọng).'
          },
          {
            title: 'Tăng trưởng kép (Lãi kép / Dân số / Giảm giá liên tiếp)',
            latex: 'A_n = A_0 (1 + r)^n',
            note: 'Nếu giảm $r_1$ rồi giảm tiếp $r_2$ trên giá mới thì hệ số là $(1 - r_1)(1 - r_2)$, KHÔNG phải $1 - (r_1 + r_2)$.'
          },
          {
            title: 'Hàm lợi nhuận & Tối ưu bậc hai / Bất đẳng thức AM-GM',
            latex:
              'L(x) = R(x) - C(x), \\quad x_0 = -\\frac{b}{2a} \\quad \\text{hoặc} \\quad u + v + w \\ge 3\\sqrt[3]{uvw}',
            note: 'Với bài toán chi phí hình học dạng $T(x) = ax^2 + \\frac{b}{x}$, tách $\\frac{b}{x} = \\frac{b}{2x} + \\frac{b}{2x}$ để dùng AM-GM hoặc đạo hàm $T\'(x) = 0$.'
          },
          {
            title: 'Vận tốc trung bình & Quy hoạch tuyến tính cơ bản',
            latex:
              'v_{\\text{tb}} = \\frac{S_{\\text{tổng}}}{t_{\\text{tổng}}}, \\quad F(x, y) = ax + by \\text{ đạt cực trị tại đỉnh miền nghiệm}',
            note: 'Vận tốc trung bình trên hai chặng bằng nhau là trung bình điều hòa $\\frac{2v_1 v_2}{v_1 + v_2}$, luôn nhỏ hơn trung bình cộng $\\frac{v_1 + v_2}{2}$.'
          }
        ],
        recognitionTips: {
          whenCasio: [
            'Tính nhanh tỷ lệ phần trăm tăng trưởng, tỷ trọng bảng biểu và lãi kép bằng `COMP` (chú ý bấm logarit $\\log_{1+r}(A/A_0)$ để tìm số kỳ $n$).',
            'Tìm cực trị hàm lợi nhuận/chi phí nguyên trên một đoạn bằng `TABLE` (MENU 8) để kiểm chứng kết quả giải tay.',
            'Giải nhanh hệ phương trình tìm tọa độ đỉnh miền nghiệm trong bài toán quy hoạch tuyến tính bằng `EQN` (MENU 9 -> 1 -> 2).'
          ],
          whenManual: [
            'Đọc hiểu điều kiện ràng buộc trong bài toán suy luận logic (xếp chỗ, phân công, lịch trình): phải vẽ sơ đồ vị trí và loại trừ từng trường hợp chặt chẽ.',
            'Thiết lập hàm mục tiêu $L(x), T(x)$ từ mô tả bằng lời: đây là bước quyết định đúng/sai trước khi bấm máy.'
          ],
          tsaTraps: [
            'Bẫy cộng dồn phần trăm: Giảm $15\\%$ rồi giảm tiếp $10\\%$ chỉ tương đương giảm $23{,}5\\%$, không phải $25\\%$.',
            'Bẫy "tăng tuyệt đối lớn nhất" vs "tốc độ tăng trưởng (%) lớn nhất": một hạng mục có quy mô lớn có thể tăng nhiều đơn vị nhất nhưng tốc độ % lại thấp hơn hạng mục quy mô nhỏ.',
            'Bẫy "điểm phần trăm" vs "phần trăm": tỷ trọng giảm từ $30\\%$ xuống $27{,}5\\%$ là giảm $2{,}5$ điểm phần trăm (không phải giảm $2{,}5\\%$).',
            'Bẫy điều kiện nguyên: nghiệm tối ưu $x$ của bài toán sản xuất hay số năm gửi tiết kiệm $n$ bắt buộc phải làm tròn hợp lý theo yêu cầu đề bài.'
          ]
        },
        casioWorkflow: [
          {
            step: 1,
            title: 'Tìm số kỳ $n$ trong bài toán tăng trưởng kép bằng Logarit',
            keys: [
              { label: 'log_□(□)', variant: 'function' },
              { label: '1+r', variant: 'text' },
              { label: '▶', variant: 'nav' },
              { label: 'A/A₀', variant: 'text' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Từ $A_0(1+r)^n > A \\iff n > \\log_{1+r}(A/A_0)$, bấm trực tiếp logarit cơ số $1+r$ cho ra ngưỡng chính xác rồi làm tròn lên số nguyên gần nhất.',
            lcdPreview: 'log₁.₀₆(1.5) = 6.9585...'
          },
          {
            step: 2,
            title: 'Tìm giao điểm miền ràng buộc bằng hệ phương trình (MENU 9)',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '9', variant: 'number' },
              { label: '1', variant: 'number' },
              { label: '2', variant: 'number' },
              { label: 'Nhập hệ số', variant: 'text' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Trong bài toán tối ưu hai sản phẩm (quy hoạch tuyến tính), giá trị lớn nhất của hàm lợi nhuận $F(x,y) = ax + by$ thường đạt tại giao điểm của hai đường ràng buộc nguồn lực.',
            lcdPreview: 'x = 6 ; y = 4'
          },
          {
            step: 3,
            title: 'Kiểm chứng cực trị hàm thực tế bằng TABLE',
            keys: [
              { label: 'MENU', variant: 'menu' },
              { label: '8', variant: 'number' },
              { label: 'Nhập L(x)', variant: 'text' },
              { label: '=', variant: 'equals' }
            ],
            why: 'Sau khi lập xong hàm lợi nhuận hoặc chi phí, quét nhanh bảng giá trị xung quanh điểm nghi ngờ giúp phát hiện ngay sai sót dấu hoặc nhầm lẫn đơn vị.',
            lcdPreview: 'x=29 -> 399 ; x=30 -> 400 ; x=31 -> 399'
          }
        ],
        workedExamples: [
          {
            title: 'Ví dụ 1: Phân tích bảng số liệu & tránh bẫy phần trăm',
            problem:
              'Doanh thu của một cửa hàng tăng $20\\%$ trong tháng 5 so với tháng 4, sau đó giảm $20\\%$ trong tháng 6 so với tháng 5. Hỏi doanh thu tháng 6 thay đổi bao nhiêu phần trăm so với tháng 4?',
            steps: [
              {
                label: 'Bước 1: Chuẩn hóa giá trị gốc tháng 4 bằng $100$',
                detail:
                  'Đặt doanh thu tháng 4 là $100$ đơn vị. Tháng 5 tăng $20\\%$ nên đạt $100 \\times (1 + 0{,}2) = 120$.'
              },
              {
                label: 'Bước 2: Tính doanh thu tháng 6 theo gốc tháng 5',
                detail:
                  'Tháng 6 giảm $20\\%$ so với tháng 5 nên đạt $120 \\times (1 - 0{,}2) = 96$.',
                keys: [
                  { label: '100', variant: 'number' },
                  { label: '×', variant: 'operator' },
                  { label: '1.2', variant: 'number' },
                  { label: '×', variant: 'operator' },
                  { label: '0.8', variant: 'number' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '96'
              },
              {
                label: 'Bước 3: So sánh với tháng 4',
                detail:
                  '$\\Delta\\% = \\frac{96 - 100}{100} \\times 100\\% = -4\\%$. Doanh thu tháng 6 giảm $4\\%$ chứ không phải "không đổi"!'
              }
            ],
            finalAnswer: 'Doanh thu tháng 6 **giảm $4\\%$** so với tháng 4.'
          },
          {
            title: 'Ví dụ 2: Tối ưu doanh thu theo giá bán',
            problem:
              'Một cửa hàng bán áo với giá $200$ nghìn đồng/chiếc thì bán được $50$ chiếc/tuần. Cứ giảm giá $10$ nghìn đồng thì bán thêm được $5$ chiếc/tuần. Tìm giá bán để doanh thu tuần đạt lớn nhất.',
            steps: [
              {
                label: 'Bước 1: Gọi biến $k$ là số lần giảm giá $10$ nghìn đồng',
                detail:
                  'Giá bán mới: $P(k) = 200 - 10k$ (nghìn đồng). Số lượng bán: $Q(k) = 50 + 5k$ (chiếc).'
              },
              {
                label: 'Bước 2: Lập hàm doanh thu bậc hai và tìm đỉnh',
                detail:
                  '$R(k) = (200 - 10k)(50 + 5k) = -50k^2 + 500k + 10000$. Đỉnh parabol tại $k_0 = -\\frac{500}{2(-50)} = 5$.',
                keys: [
                  { label: '200', variant: 'number' },
                  { label: '-', variant: 'operator' },
                  { label: '10', variant: 'number' },
                  { label: '×', variant: 'operator' },
                  { label: '5', variant: 'number' },
                  { label: '=', variant: 'equals' }
                ],
                lcdOutput: '150'
              },
              {
                label: 'Bước 3: Kiểm tra lại giá trị cực đại',
                detail:
                  'Với $k = 5$, giá bán là $150$ nghìn đồng, bán được $75$ chiếc, doanh thu cực đại là $150 \\times 75 = 11\\,250$ nghìn đồng.'
              }
            ],
            finalAnswer: 'Giá bán tối ưu là **$150$ nghìn đồng/chiếc**.'
          }
        ]
      },
      questions: [
        {
          id: 'q4-2-1',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Bảng số liệu doanh thu (tỷ đồng) của công ty X trong 4 quý năm 2024: Quý I: $120$, Quý II: $150$, Quý III: $135$, Quý IV: $180$. Tỷ lệ phần trăm tăng trưởng doanh thu của Quý II so với Quý I là bao nhiêu?',
          hint: 'Áp dụng công thức $\\Delta\\% = \\frac{V_{\\text{Quý II}} - V_{\\text{Quý I}}}{V_{\\text{Quý I}}} \\times 100\\%$.',
          options: [
            { id: 'A', label: 'A', content: '$20\\%$' },
            { id: 'B', label: 'B', content: '$25\\%$' },
            { id: 'C', label: 'C', content: '$30\\%$' },
            { id: 'D', label: 'D', content: '$15\\%$' }
          ],
          correctOptionId: 'B',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính phần trăm tăng trưởng so với Quý I',
              keys: [
                { label: '(', variant: 'operator' },
                { label: '150', variant: 'number' },
                { label: '-', variant: 'operator' },
                { label: '120', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '÷', variant: 'operator' },
                { label: '120', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '100', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '25',
              note: 'Luôn chia cho giá trị mốc ban đầu (Quý I = $120$), không chia cho $150$.'
            }
          ],
          mathExplanation:
            'Mức tăng tuyệt đối từ Quý I sang Quý II là $150 - 120 = 30$ (tỷ đồng). Tỷ lệ tăng trưởng phần trăm so với Quý I là $\\frac{30}{120} \\times 100\\% = 25\\%$. Chọn **B**.'
        },
        {
          id: 'q4-2-2',
          type: 'short-answer',
          difficulty: 'easy',
          prompt:
            'Một mặt hàng có giá niêm yết $800\\,000$ đồng. Cửa hàng giảm giá $15\\%$ nhân dịp khai trương, sau đó khách hàng thành viên được giảm tiếp $10\\%$ trên giá đã giảm. Hỏi khách hàng thành viên phải trả bao nhiêu nghìn đồng cho mặt hàng đó?',
          hint: 'Tính nhân liên tiếp $800 \\times (1 - 0{,}15) \\times (1 - 0{,}10)$. Tránh bẫy cộng dồn $15\\% + 10\\% = 25\\%$!',
          acceptedAnswers: ['612'],
          placeholder: 'Nhập số nghìn đồng...',
          unit: 'nghìn đồng',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính giá sau hai lần giảm liên tiếp',
              keys: [
                { label: '800', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '0.85', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '0.9', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '612',
              note: 'Giảm $15\\%$ còn $85\\%$ ($0{,}85$), giảm tiếp $10\\%$ trên giá mới còn $90\\%$ ($0{,}9$). Kết quả là $612$ nghìn đồng.'
            }
          ],
          mathExplanation:
            'Giá sau lần giảm thứ nhất ($15\\%$) là $800 \\times 0{,}85 = 680$ (nghìn đồng). Giá sau lần giảm thứ hai ($10\\%$ trên giá đã giảm) là $680 \\times 0{,}9 = 612$ (nghìn đồng). Đáp số: **$612$**.'
        },
        {
          id: 'q4-2-3',
          type: 'multiple-choice',
          difficulty: 'easy',
          prompt:
            'Một người đi xe máy từ A đến B với vận tốc $40\\text{ km/h}$, rồi quay ngay từ B về A trên cùng tuyến đường với vận tốc $60\\text{ km/h}$. Vận tốc trung bình của người đó trên cả quãng đường đi và về là:',
          hint: 'Dùng công thức vận tốc trung bình $v_{\\text{tb}} = \\frac{2v_1 v_2}{v_1 + v_2}$, không lấy trung bình cộng $\\frac{40+60}{2}$!',
          options: [
            { id: 'A', label: 'A', content: '$50\\text{ km/h}$' },
            { id: 'B', label: 'B', content: '$48\\text{ km/h}$' },
            { id: 'C', label: 'C', content: '$45\\text{ km/h}$' },
            { id: 'D', label: 'D', content: '$52\\text{ km/h}$' }
          ],
          correctOptionId: 'B',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Tính trung bình điều hòa của $40$ và $60$',
              keys: [
                { label: '2', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '40', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '60', variant: 'number' },
                { label: '÷', variant: 'operator' },
                { label: '(', variant: 'operator' },
                { label: '40', variant: 'number' },
                { label: '+', variant: 'operator' },
                { label: '60', variant: 'number' },
                { label: ')', variant: 'operator' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '48',
              note: 'Thời gian đi với vận tốc chậm lâu hơn nên kéo vận tốc trung bình xuống dưới $50\\text{ km/h}$, đúng bằng $48\\text{ km/h}$.'
            }
          ],
          mathExplanation:
            'Gọi độ dài quãng đường AB là $S$ ($S > 0$). Tổng quãng đường đi và về là $2S$. Tổng thời gian di chuyển là $t = \\frac{S}{40} + \\frac{S}{60} = \\frac{5S}{120} = \\frac{S}{24}$. Suy ra vận tốc trung bình $v_{\\text{tb}} = \\frac{2S}{S/24} = 48\\text{ km/h}$. Chọn **B**.'
        },
        {
          id: 'q4-2-4',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Một xưởng sản xuất đồ gỗ có chi phí sản xuất $x$ chiếc bàn mỗi ngày được mô hình hóa bởi hàm $C(x) = x^2 - 40x + 500$ (triệu đồng), với $x \\in \\mathbb{N}^*$. Giá bán cố định mỗi chiếc bàn là $20$ triệu đồng (giả sử bán hết). Hỏi mỗi ngày xưởng cần sản xuất bao nhiêu chiếc bàn để lợi nhuận đạt lớn nhất?',
          hint: 'Lập hàm lợi nhuận $L(x) = 20x - C(x)$ rồi tìm hoành độ đỉnh parabol $x_0 = -\\frac{b}{2a}$.',
          options: [
            { id: 'A', label: 'A', content: '$20$' },
            { id: 'B', label: 'B', content: '$25$' },
            { id: 'C', label: 'C', content: '$30$' },
            { id: 'D', label: 'D', content: '$40$' }
          ],
          correctOptionId: 'C',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Kiểm tra cực đại hàm lợi nhuận $L(x) = -x^2 + 60x - 500$ bằng TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
                { label: '-X²+60X-500', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'x=25 -> 375 ; x=30 -> 400 ; x=35 -> 375',
              note: 'Quét Start $= 20$, End $= 40$, Step $= 5$ thấy rõ lợi nhuận đạt đỉnh $400$ triệu đồng tại $x = 30$.'
            }
          ],
          mathExplanation:
            'Doanh thu khi bán $x$ chiếc bàn là $R(x) = 20x$ (triệu đồng). Hàm lợi nhuận là $L(x) = R(x) - C(x) = 20x - (x^2 - 40x + 500) = -x^2 + 60x - 500 = 400 - (x - 30)^2 \\le 400$. Dấu bằng xảy ra khi và chỉ khi $x = 30$. Vậy xưởng cần sản xuất $30$ chiếc bàn mỗi ngày để đạt lợi nhuận lớn nhất. Chọn **C**.'
        },
        {
          id: 'q4-2-5',
          type: 'true-false',
          difficulty: 'medium',
          prompt:
            'Thống kê sản lượng điện tiêu thụ (đơn vị: triệu kWh) của 3 khu vực trong 2 năm như sau: Năm 2023: Khu A $= 200$, Khu B $= 300$, Khu C $= 500$. Năm 2024: Khu A $= 250$, Khu B $= 330$, Khu C $= 620$. Xét tính đúng sai của các nhận định sau:',
          hint: 'Tính tổng sản lượng từng năm ($1000$ và $1200$), rồi tính riêng tốc độ tăng trưởng % và tỷ trọng cho từng khu vực.',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Tổng sản lượng điện tiêu thụ năm 2024 tăng $20\\%$ so với năm 2023.',
              isTrue: true,
              explanation:
                'Tổng năm 2023 là $200 + 300 + 500 = 1000$; tổng năm 2024 là $250 + 330 + 620 = 1200$. Mức tăng là $\\frac{1200 - 1000}{1000} \\times 100\\% = 20\\%$. Mệnh đề **Đúng**.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Khu vực có tốc độ tăng trưởng phần trăm cao nhất là Khu C.',
              isTrue: false,
              explanation:
                'Tốc độ tăng trưởng: Khu A là $\\frac{50}{200} = 25\\%$, Khu B là $\\frac{30}{300} = 10\\%$, Khu C là $\\frac{120}{500} = 24\\%$. Dù Khu C tăng tuyệt đối nhiều nhất ($120$), nhưng Khu A mới có tốc độ tăng trưởng % cao nhất ($25\\%$). Mệnh đề **Sai**.'
            },
            {
              id: 'c',
              label: 'c',
              content:
                'Tỷ trọng sản lượng của Khu B trong tổng sản lượng năm 2024 giảm $2{,}5$ điểm phần trăm so với năm 2023.',
              isTrue: true,
              explanation:
                'Tỷ trọng Khu B năm 2023 là $\\frac{300}{1000} = 30\\%$; năm 2024 là $\\frac{330}{1200} = 27{,}5\\%$. Hiệu tỷ trọng là $30\\% - 27{,}5\\% = 2{,}5$ điểm phần trăm. Mệnh đề **Đúng**.'
            },
            {
              id: 'd',
              label: 'd',
              content:
                'Nếu giữ nguyên tốc độ tăng trưởng $25\\%$/năm của Khu A thì đến năm 2026, sản lượng của Khu A vượt mốc $400$ triệu kWh.',
              isTrue: false,
              explanation:
                'Sản lượng Khu A năm 2026 là $250 \\times (1{,}25)^2 = 250 \\times 1{,}5625 = 390{,}625 < 400$ triệu kWh. Mệnh đề **Sai**.'
            }
          ],
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Kiểm tra tỷ trọng Khu B năm 2024 và dự báo Khu A năm 2026',
              keys: [
                { label: '250', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '1.25', variant: 'number' },
                { label: 'x²', variant: 'function' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '390.625',
              note: 'Kết quả $390{,}625 < 400$ chứng minh ngay mệnh đề d sai.'
            }
          ],
          mathExplanation:
            'Tổng sản lượng tăng từ $1000$ lên $1200$, tức tăng $20\\%$ (a Đúng). Tốc độ tăng trưởng lần lượt là A: $25\\%$, B: $10\\%$, C: $24\\%$, nên A cao nhất chứ không phải C (b Sai). Tỷ trọng Khu B giảm từ $30\\%$ xuống $27{,}5\\%$, tức giảm $2{,}5$ điểm phần trăm (c Đúng). Với tốc độ $25\\%$/năm, sản lượng Khu A năm 2026 là $250 \\cdot 1{,}25^2 = 390{,}625 < 400$ (d Sai). Vậy: **a) Đúng, b) Sai, c) Đúng, d) Sai**.'
        },
        {
          id: 'q4-2-6',
          type: 'short-answer',
          difficulty: 'medium',
          prompt:
            'Anh Minh gửi tiết kiệm $100$ triệu đồng vào ngân hàng với lãi suất $6\\%$/năm theo hình thức lãi kép (lãi cuối mỗi năm được nhập vào gốc). Hỏi sau ít nhất bao nhiêu năm thì tổng số tiền anh Minh nhận được vượt quá $150$ triệu đồng?',
          hint: 'Giải bất phương trình $100(1{,}06)^n > 150 \\iff n > \\log_{1{,}06}(1{,}5)$ bằng Casio rồi làm tròn lên số nguyên.',
          acceptedAnswers: ['7'],
          placeholder: 'Nhập số năm...',
          unit: 'năm',
          casioModeHint: 'COMP',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Bấm logarit tìm ngưỡng số năm $n$',
              keys: [
                { label: 'log_□(□)', variant: 'function' },
                { label: '1.06', variant: 'number' },
                { label: '▶', variant: 'nav' },
                { label: '1.5', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '6.958515...',
              note: 'Vì $n > 6{,}9585$ và $n$ là số nguyên dương nên cần ít nhất $7$ năm.'
            }
          ],
          mathExplanation:
            'Sau $n$ năm, tổng số tiền nhận được là $A_n = 100(1 + 0{,}06)^n = 100(1{,}06)^n$ (triệu đồng). Để $A_n > 150 \\iff (1{,}06)^n > 1{,}5 \\iff n > \\log_{1{,}06}(1{,}5) \\approx 6{,}96$. Kiểm chứng: sau $6$ năm được $100(1{,}06)^6 \\approx 141{,}85$ triệu; sau $7$ năm được $100(1{,}06)^7 \\approx 150{,}36$ triệu $> 150$ triệu. Vậy cần ít nhất **$7$** năm.'
        },
        {
          id: 'q4-2-7',
          type: 'multiple-choice',
          difficulty: 'medium',
          prompt:
            'Một rạp chiếu phim bán vé với giá $100\\,000$ đồng/vé thì trung bình mỗi suất chiếu có $200$ khán giả. Theo khảo sát, cứ giảm giá vé đi $5\\,000$ đồng thì số khán giả trung bình tăng thêm $20$ người. Hỏi rạp nên bán vé với giá bao nhiêu nghìn đồng để doanh thu mỗi suất chiếu đạt lớn nhất?',
          hint: 'Gọi $k$ là số lần giảm $5$ nghìn đồng. Lập hàm doanh thu $R(k) = (100 - 5k)(200 + 20k)$ và tìm $k$ tối ưu.',
          options: [
            { id: 'A', label: 'A', content: '$70$' },
            { id: 'B', label: 'B', content: '$75$' },
            { id: 'C', label: 'C', content: '$80$' },
            { id: 'D', label: 'D', content: '$85$' }
          ],
          correctOptionId: 'B',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Quét hàm doanh thu $R(x) = (100 - 5x)(200 + 20x)$ bằng TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
                { label: '(100-5X)(200+20X)', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'x=4 -> 22400 ; x=5 -> 22500 ; x=6 -> 22400',
              note: 'Đạt cực đại tại $x = 5$ lần giảm giá, suy ra giá vé tối ưu là $100 - 5 \\cdot 5 = 75$ nghìn đồng.'
            }
          ],
          mathExplanation:
            'Gọi $k$ là số lần giảm $5$ nghìn đồng. Khi đó giá vé là $100 - 5k$ (nghìn đồng) và số khán giả là $200 + 20k$ (người). Hàm doanh thu mỗi suất chiếu là $R(k) = (100 - 5k)(200 + 20k) = -100k^2 + 1000k + 20000 = 22500 - 100(k - 5)^2 \\le 22500$ (nghìn đồng). Doanh thu đạt lớn nhất khi $k = 5$, tương ứng với giá vé $100 - 5 \\cdot 5 = 75$ (nghìn đồng). Chọn **B**.'
        },
        {
          id: 'q4-2-8',
          type: 'multiple-choice',
          difficulty: 'hard',
          prompt:
            'Một công ty cần sản xuất một hộp giấy hình hộp chữ nhật không nắp có đáy là hình vuông cạnh $x$ (dm) và thể tích cố định $V = 16\\text{ dm}^3$. Chi phí làm vật liệu mặt đáy là $40\\,000\\text{ đ/dm}^2$ và chi phí làm các mặt bên là $10\\,000\\text{ đ/dm}^2$. Hỏi cạnh đáy $x$ bằng bao nhiêu dm để tổng chi phí làm hộp là nhỏ nhất?',
          hint: 'Biểu diễn chiều cao $h = \\frac{16}{x^2}$, lập hàm chi phí $T(x) = 40x^2 + 10 \\cdot 4xh = 40x^2 + \\frac{640}{x}$ rồi dùng AM-GM hoặc đạo hàm.',
          options: [
            { id: 'A', label: 'A', content: '$1{,}5\\text{ dm}$' },
            { id: 'B', label: 'B', content: '$2\\text{ dm}$' },
            { id: 'C', label: 'C', content: '$2{,}5\\text{ dm}$' },
            { id: 'D', label: 'D', content: '$4\\text{ dm}$' }
          ],
          correctOptionId: 'B',
          casioModeHint: 'TABLE',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Dò giá trị nhỏ nhất của $T(x) = 40x^2 + \\frac{640}{x}$ trên TABLE',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '8', variant: 'number' },
                { label: '40X²+640÷X', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'x=1.5 -> 516.7 ; x=2 -> 480 ; x=2.5 -> 506',
              note: 'Tại $x = 2$, tổng chi phí đạt cực tiểu $480$ nghìn đồng.'
            }
          ],
          mathExplanation:
            'Thể tích hình hộp là $V = x^2 h = 16 \\implies h = \\frac{16}{x^2}$ (dm). Diện tích mặt đáy là $S_{\\text{đáy}} = x^2$, diện tích xung quanh (4 mặt bên) là $S_{\\text{xq}} = 4xh = \\frac{64}{x}$. Tổng chi phí (tính bằng nghìn đồng) là $T(x) = 40x^2 + 10 \\cdot \\frac{64}{x} = 40x^2 + \\frac{640}{x}$. Áp dụng bất đẳng thức AM-GM cho $3$ số dương: $T(x) = 40x^2 + \\frac{320}{x} + \\frac{320}{x} \\ge 3\\sqrt[3]{40x^2 \\cdot \\frac{320}{x} \\cdot \\frac{320}{x}} = 3\\sqrt[3]{4096000} = 480$. Dấu bằng xảy ra khi $40x^2 = \\frac{320}{x} \\iff x^3 = 8 \\iff x = 2\\text{ dm}$. Chọn **B**.'
        },
        {
          id: 'q4-2-9',
          type: 'short-answer',
          difficulty: 'hard',
          prompt:
            'Một xưởng may sản xuất hai loại sản phẩm A và B. Để may một sản phẩm A cần $2$ giờ công và $3\\text{ m}$ vải, thu lãi $50$ nghìn đồng. Để may một sản phẩm B cần $3$ giờ công và $2\\text{ m}$ vải, thu lãi $60$ nghìn đồng. Trong một ngày, xưởng có tối đa $24$ giờ công và $26\\text{ m}$ vải. Hỏi lợi nhuận tối đa trong một ngày của xưởng là bao nhiêu nghìn đồng?',
          hint: 'Lập hệ ràng buộc $2x + 3y \\le 24$, $3x + 2y \\le 26$ ($x, y \\ge 0$) rồi tính $F(x,y) = 50x + 60y$ tại các đỉnh miền nghiệm.',
          acceptedAnswers: ['540'],
          placeholder: 'Nhập lợi nhuận tối đa...',
          unit: 'nghìn đồng',
          casioModeHint: 'EQN',
          casioSteps: [
            {
              stepNumber: 1,
              title: 'Giải hệ phương trình tìm giao điểm hai đường ràng buộc',
              keys: [
                { label: 'MENU', variant: 'menu' },
                { label: '9', variant: 'number' },
                { label: '1', variant: 'number' },
                { label: '2', variant: 'number' },
                { label: '2, 3, 24 ; 3, 2, 26', variant: 'text' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: 'x = 6 ; y = 4',
              note: 'Giao điểm $(6; 4)$ có tọa độ nguyên đẹp, thỏa mãn hoàn toàn bài toán sản xuất.'
            },
            {
              stepNumber: 2,
              title: 'So sánh giá trị lợi nhuận tại các đỉnh',
              keys: [
                { label: '50', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '6', variant: 'number' },
                { label: '+', variant: 'operator' },
                { label: '60', variant: 'number' },
                { label: '×', variant: 'operator' },
                { label: '4', variant: 'number' },
                { label: '=', variant: 'equals' }
              ],
              screenPreview: '540',
              note: 'Tại $(0; 8)$ lãi $480$; tại $(8; 0)$ lãi $400$; tại $(6; 4)$ lãi lớn nhất là $540$ nghìn đồng.'
            }
          ],
          mathExplanation:
            'Gọi $x, y \\in \\mathbb{N}$ lần lượt là số sản phẩm loại A và B may trong ngày. Hệ bất phương trình ràng buộc: $2x + 3y \\le 24$, $3x + 2y \\le 26$, $x \\ge 0, y \\ge 0$. Hàm mục tiêu là $F(x, y) = 50x + 60y$. Miền nghiệm là tứ giác có các đỉnh: $O(0; 0) \\to F = 0$; $A(0; 8) \\to F = 480$; $B(6; 4)$ (giao của $2x+3y=24$ và $3x+2y=26$) $\\to F = 50 \\cdot 6 + 60 \\cdot 4 = 540$; $C(\\frac{26}{3}; 0) \\to F = 433{,}3$. Vậy lợi nhuận tối đa đạt **$540$** nghìn đồng khi may $6$ sản phẩm A và $4$ sản phẩm B.'
        },
        {
          id: 'q4-2-10',
          type: 'true-false',
          difficulty: 'hard',
          prompt:
            'Năm học sinh An, Bình, Chi, Dũng, Em xếp thành một hàng ngang chụp ảnh (đánh số vị trí từ $1$ đến $5$ từ trái sang phải) thỏa mãn đồng thời 4 điều kiện sau: (1) An đứng ngay bên trái Bình; (2) Dũng đứng ở một trong hai đầu hàng (vị trí $1$ hoặc $5$); (3) Chi đứng ngay bên phải Bình; (4) Em không đứng cạnh An. Xét tính đúng sai của các kết luận sau:',
          hint: 'Gộp (1) và (3) thành khối 3 người liên tiếp (An - Bình - Chi), rồi xét đủ 3 vị trí có thể của khối này để loại trừ bằng điều kiện (2) và (4).',
          statements: [
            {
              id: 'a',
              label: 'a',
              content: 'Có đúng $2$ cách xếp hàng thỏa mãn tất cả các điều kiện đã cho.',
              isTrue: true,
              explanation:
                'Chỉ có đúng $2$ cấu hình thỏa mãn: (An, Bình, Chi, Em, Dũng) và (Dũng, An, Bình, Chi, Em). Mệnh đề **Đúng**.'
            },
            {
              id: 'b',
              label: 'b',
              content: 'Bình luôn đứng ở vị trí $2$ hoặc vị trí $3$.',
              isTrue: true,
              explanation:
                'Ở cách 1, Bình đứng ở vị trí $2$; ở cách 2, Bình đứng ở vị trí $3$. Mệnh đề **Đúng**.'
            },
            {
              id: 'c',
              label: 'c',
              content: 'Em luôn đứng ở bên phải Chi.',
              isTrue: true,
              explanation:
                'Ở cách 1: Chi ở $3$, Em ở $4$; ở cách 2: Chi ở $4$, Em ở $5$. Trong mọi trường hợp Em đều đứng ngay bên phải Chi. Mệnh đề **Đúng**.'
            },
            {
              id: 'd',
              label: 'd',
              content: 'Dũng không thể đứng ở vị trí $1$.',
              isTrue: false,
              explanation:
                'Ở cách xếp (Dũng, An, Bình, Chi, Em), Dũng đứng ở vị trí $1$ và thỏa mãn toàn bộ $4$ điều kiện. Mệnh đề **Sai**.'
            }
          ],
          mathExplanation:
            'Từ điều kiện (1) và (3), ba bạn tạo thành một khối cố định thứ tự **(An – Bình – Chi)** đứng ở 3 vị trí liên tiếp. Xét $3$ trường hợp vị trí của khối này:\n- **TH1**: (An, Bình, Chi) ở $(1, 2, 3)$. Từ (2), Dũng ở vị trí $5$, suy ra Em ở vị trí $4$. Kiểm tra (4): Em ($4$) không cạnh An ($1$) $\\implies$ **Thỏa mãn**.\n- **TH2**: (An, Bình, Chi) ở $(2, 3, 4)$. Hai vị trí còn lại là $1$ và $5$. Vì Em không đứng cạnh An ($2$) nên Em không thể ở $1 \\implies$ Em ở $5$ và Dũng ở $1$ (thỏa (2)) $\\implies$ **Thỏa mãn**.\n- **TH3**: (An, Bình, Chi) ở $(3, 4, 5)$. Từ (2), Dũng ở vị trí $1$, suy ra Em ở vị trí $2$ — nhưng vị trí $2$ lại đứng cạnh An ($3$), vi phạm (4) $\\implies$ **Loại**.\nVậy có đúng $2$ cách xếp hợp lệ, dẫn đến kết quả: **a) Đúng, b) Đúng, c) Đúng, d) Sai**.'
        }
      ]
    }
  ]
};
