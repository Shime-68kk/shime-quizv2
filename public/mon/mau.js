// Môn mẫu: thử công thức (LaTeX) và đủ các dạng câu của đề thi hiện hành (THPT từ 2025, ĐGTD Bách khoa).
// hidden: true nên chỉ thầy thấy; muốn cho học sinh nào làm thì giao môn này cho bạn đó trong trang Quản lý học sinh.
// Câu hỏi và số liệu do Shime tự soạn để minh hoạ, không chép từ đề thi.
//
// Cách viết công thức: đặt giữa $…$ (trong dòng) hoặc $$…$$ (dòng riêng). Trong chuỗi JS phải gõ hai dấu \\ cho mỗi dấu \.
//   Toán, Lý: $\\dfrac{1}{2}mv^2$, $\\sqrt{2gh}$, $\\int_0^1 2x\\,dx$, $R = 3\\ \\Omega$, $W_\\text{đ}$ (chữ Việt trong công thức để trong \\text{…})
//   Hoá: $\\ce{2H2 + O2 -> 2H2O}$, $\\ce{H+}$, $\\ce{Fe^3+}$, $\\ce{CaCO3 ->[t^o] CaO + CO2 ^}$
// Các dạng câu: xem chú thích "các dạng câu" trong public/app.js.
// Câu kéo thả: chỗ trống viết {0}, {1}…; tránh viết số mũ dạng ^{2} trong câu kéo thả (dùng ^2).
'use strict';
(window.SHIME_SUBJECTS = window.SHIME_SUBJECTS || {}).mau = {
  id: 'mau',
  name: 'Dạng đề mới (mẫu)',
  short: 'Mẫu đề',
  icon: 'spark',
  term: 'Công thức & các dạng câu thi mới',
  hidden: true,
  topics: [
    {
      id: 'ly', name: 'Vật lí', icon: 'wind',
      tips: ['Rơi tự do: $v = \\sqrt{2gh}$.', 'Động năng: $W_\\text{đ} = \\dfrac{1}{2}mv^2$.', 'Định luật Ôm: $I = \\dfrac{U}{R}$.'],
      imagine: 'Thả một quả bóng từ tầng 3: càng xuống thấp càng nhanh, thế năng $mgh$ đổi dần thành động năng $\\frac{1}{2}mv^2$.',
    },
    {
      id: 'hoa', name: 'Hoá học', icon: 'flask',
      tips: ['$\\mathrm{pH} = -\\log[\\ce{H+}]$; ở 25 °C: $\\mathrm{pH} + \\mathrm{pOH} = 14$.', 'Pha loãng axit 10 lần thì pH tăng 1 (không vượt quá 7).', 'Chất xúc tác làm phản ứng nhanh hơn mà không bị mất đi.'],
      imagine: 'Mỗi lần đổ thêm nước gấp 10, ion $\\ce{H+}$ thưa đi 10 lần, thang pH nhích lên một bậc về phía 7.',
    },
    {
      id: 'sinh', name: 'Sinh học', icon: 'cell',
      tips: ['$Aa \\times Aa$: kiểu gen 1 : 2 : 1, kiểu hình 3 : 1.', 'Enzyme là protein: quá nóng thì biến tính, lạnh thì chỉ chậm lại.', 'ADN → (phiên mã) → mARN → (dịch mã, ở ribosome) → chuỗi pôlipeptit.'],
      imagine: 'Enzyme như một chiếc khoá: nóng quá thì khoá bị chảy, không mở được nữa.',
    },
    {
      id: 'toan', name: 'Toán', icon: 'divide',
      tips: ['GTLN trên đoạn: so sánh giá trị tại điểm tới hạn và hai đầu mút.', '$\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$.', '$\\log_a b = c \\Leftrightarrow a^c = b$.'],
      imagine: 'Tìm đỉnh cao nhất trên một đoạn đường: kiểm tra các đỉnh dốc ở giữa và hai đầu đường.',
    },
  ],
  // Đoạn thông tin dùng chung cho nhiều câu (như đề ĐGTD: một ngữ liệu khoa học, sau đó vài câu hỏi).
  ctx: {
    ph: {
      title: 'Thí nghiệm: pha loãng dung dịch HCl',
      html: `<p>Một nhóm học sinh lấy 10 mL dung dịch HCl 0,01 M rồi đo pH. Sau đó cứ mỗi lần pha loãng dung dịch 10 lần bằng nước cất (ở 25 °C) lại đo pH một lần.</p>
<table><tr><th>Lần pha loãng</th><th>0</th><th>1</th><th>2</th><th>3</th></tr>
<tr><td>$C_{\\ce{HCl}}$ (M)</td><td>$10^{-2}$</td><td>$10^{-3}$</td><td>$10^{-4}$</td><td>$10^{-5}$</td></tr>
<tr><td>pH đo được</td><td>2,0</td><td>3,0</td><td>4,0</td><td>5,0</td></tr></table>
<p>Biết $\\mathrm{pH} = -\\log[\\ce{H+}]$ và ở 25 °C: $[\\ce{H+}]\\cdot[\\ce{OH-}] = 10^{-14}$.</p>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
    enzyme: {
      title: 'Thí nghiệm: nhiệt độ và hoạt tính enzyme amylase',
      html: `<p>Cho enzyme amylase vào dung dịch tinh bột ở các nhiệt độ khác nhau, đo lượng tinh bột bị phân giải sau 10 phút. Mức hoạt tính lớn nhất được tính là 100%.</p>
<table><tr><th>Nhiệt độ (°C)</th><th>20</th><th>37</th><th>60</th><th>80</th></tr>
<tr><td>Hoạt tính (%)</td><td>30</td><td>100</td><td>45</td><td>0</td></tr></table>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
  },
  questions: [
    // ---------- Vật lí ----------
    { id: 'm1', t: 'ly', q: 'Một vật rơi tự do từ độ cao $h$ (bỏ qua sức cản không khí). Tốc độ của vật ngay khi chạm đất là',
      o: ['$v = \\sqrt{2gh}$', '$v = 2gh$', '$v = \\sqrt{gh}$', '$v = \\dfrac{gh}{2}$'], a: 0,
      hint: 'Bảo toàn cơ năng: thế năng $mgh$ ở trên cao biến hết thành động năng $\\frac{1}{2}mv^2$ khi chạm đất.',
      why: 'Bảo toàn cơ năng: $$mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh}.$$' },
    { id: 'm2', t: 'ly', q: 'Một vật khối lượng $m = 2\\ \\text{kg}$ chuyển động với tốc độ $v = 3\\ \\text{m/s}$. Động năng $W_\\text{đ} = \\dfrac{1}{2}mv^2$ của vật bằng bao nhiêu?',
      ans: '9', unit: 'J',
      hint: 'Bình phương tốc độ trước: $3^2 = 9$.',
      why: '$$W_\\text{đ} = \\frac{1}{2}\\cdot 2 \\cdot 3^2 = 9\\ \\text{J}.$$' },
    { id: 'm3', t: 'ly', q: 'Cho định luật Ôm $I = \\dfrac{U}{R}$. Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Với một điện trở không đổi, cường độ dòng điện tỉ lệ thuận với hiệu điện thế giữa hai đầu điện trở.', true],
        ['Đơn vị của điện trở là vôn (V).', false],
        ['Hai điện trở $R_1 = 4\\ \\Omega$ và $R_2 = 6\\ \\Omega$ mắc nối tiếp có điện trở tương đương $10\\ \\Omega$.', true],
        ['Hai điện trở cùng $6\\ \\Omega$ mắc song song có điện trở tương đương $12\\ \\Omega$.', false],
      ],
      hint: 'Mắc song song thì điện trở tương đương nhỏ hơn mỗi điện trở thành phần.',
      why: 'Điện trở đo bằng ôm ($\\Omega$). Nối tiếp: $R = R_1 + R_2 = 10\\ \\Omega$. Song song: $\\dfrac{1}{R} = \\dfrac{1}{6} + \\dfrac{1}{6}$ nên $R = 3\\ \\Omega$.' },

    // ---------- Hoá học ----------
    { id: 'm4', t: 'hoa', q: 'Cân bằng phương trình $\\ce{Fe + Cl2 -> FeCl3}$ với các hệ số nguyên tối giản. Tổng các hệ số bằng',
      o: ['5', '6', '7', '9'], a: 2,
      hint: 'Clo đi theo cặp ($\\ce{Cl2}$), còn $\\ce{FeCl3}$ có 3 nguyên tử Cl: bội chung nhỏ nhất của 2 và 3 là 6.',
      why: '$\\ce{2Fe + 3Cl2 -> 2FeCl3}$, tổng hệ số 2 + 3 + 2 = 7.' },
    { id: 'm5', t: 'hoa', ctx: 'ph', q: 'Dựa vào thí nghiệm trên, mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Dung dịch HCl 0,01 M có pH = 2.', true],
        ['Mỗi lần pha loãng 10 lần, pH của dung dịch giảm 1 đơn vị.', false],
        ['Nếu tiếp tục pha loãng rất nhiều lần, pH tiến gần tới 7 nhưng không vượt quá 7.', true],
        ['Sau lần pha loãng thứ nhất, nồng độ $[\\ce{OH-}]$ trong dung dịch bằng $10^{-11}$ M.', true],
      ],
      hint: 'Nhìn hàng pH trong bảng: pha loãng thì pH tăng hay giảm?',
      why: '$\\mathrm{pH} = -\\log 10^{-2} = 2$. Pha loãng 10 lần thì $[\\ce{H+}]$ giảm 10 lần nên pH tăng 1. Axit pha loãng mãi vẫn là axit nên pH chỉ tiến gần 7. Sau lần 1, pH = 3 nên $[\\ce{OH-}] = 10^{-14} : 10^{-3} = 10^{-11}$ M.' },
    { id: 'm6', t: 'hoa', ctx: 'ph', q: 'Theo quy luật trong bảng, pH của dung dịch sau lần pha loãng thứ 4 là bao nhiêu?',
      ans: '6', tol: 0.05,
      hint: 'Mỗi lần pha loãng 10 lần, pH tăng thêm 1.',
      why: 'Lần 3 có pH = 5, lần 4 nồng độ $10^{-6}$ M nên pH = 6 (vẫn nhỏ hơn 7 nên quy luật còn đúng).' },
    { id: 'm7', t: 'hoa', q: 'Tính pH của dung dịch NaOH 0,001 M ở 25 °C.',
      ans: '11',
      hint: 'Tính pOH trước: $\\mathrm{pOH} = -\\log[\\ce{OH-}]$, rồi $\\mathrm{pH} = 14 - \\mathrm{pOH}$.',
      why: '$[\\ce{OH-}] = 10^{-3}$ M nên pOH = 3 và pH = 14 − 3 = 11.' },
    { id: 'm8', t: 'hoa', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Trong phản ứng $\\ce{2H2O2 ->[MnO2] 2H2O + O2 ^}$, chất $\\ce{MnO2}$ đóng vai trò {0}. Khi tăng nhiệt độ, tốc độ phản ứng {1}.',
      o: ['chất xúc tác', 'tăng', 'chất oxi hoá', 'giảm', 'chất khử'], a: [0, 1],
      hint: 'Sau phản ứng, $\\ce{MnO2}$ vẫn còn nguyên.',
      why: '$\\ce{MnO2}$ làm phản ứng nhanh hơn mà không bị tiêu hao nên là chất xúc tác. Nhiệt độ cao, các phân tử va chạm nhiều và mạnh hơn nên tốc độ phản ứng tăng.' },
    { id: 'm9', t: 'hoa', q: 'Những chất nào sau đây là chất điện li mạnh khi tan trong nước?',
      o: ['$\\ce{HCl}$', '$\\ce{NaOH}$', '$\\ce{CH3COOH}$', '$\\ce{NaCl}$', '$\\ce{C2H5OH}$'], a: [0, 1, 3],
      hint: 'Axit mạnh, bazơ mạnh và hầu hết muối tan là chất điện li mạnh.',
      why: 'HCl (axit mạnh), NaOH (bazơ mạnh), NaCl (muối tan) phân li hoàn toàn. $\\ce{CH3COOH}$ là axit yếu, chỉ phân li một phần. Ethanol $\\ce{C2H5OH}$ không điện li.' },

    // ---------- Sinh học ----------
    { id: 'm10', t: 'sinh', ctx: 'enzyme', q: 'Dựa vào bảng trên, mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Trong các nhiệt độ đã thử, enzyme hoạt động mạnh nhất ở khoảng 37 °C.', true],
        ['Ở 80 °C enzyme mất hoạt tính vì cấu trúc không gian bị phá huỷ (biến tính).', true],
        ['Ở 20 °C hoạt tính thấp vì enzyme đã bị biến tính vĩnh viễn.', false],
        ['Hoạt tính ở 60 °C cao hơn ở 20 °C.', true],
      ],
      hint: 'Nhiệt độ thấp và nhiệt độ cao ảnh hưởng tới enzyme khác nhau thế nào?',
      why: '37 °C cho hoạt tính 100%, cao nhất. Nhiệt độ quá cao làm enzyme (protein) biến tính, mất hoạt tính. Nhiệt độ thấp chỉ làm enzyme hoạt động chậm, ấm lên lại hoạt động bình thường. 45% lớn hơn 30% nên ý cuối đúng.' },
    { id: 'm11', t: 'sinh', q: 'Cho phép lai $Aa \\times Aa$, alen A trội hoàn toàn so với a. Tỉ lệ kiểu hình ở đời con là',
      o: ['3 trội : 1 lặn', '1 : 2 : 1', '1 trội : 1 lặn', '100% trội'], a: 0,
      hint: 'Viết ra các tổ hợp: AA, Aa, Aa, aa. Kiểu hình chỉ cần biết có alen A hay không.',
      why: 'Đời con có kiểu gen 1 AA : 2 Aa : 1 aa. AA và Aa cùng biểu hiện tính trạng trội nên kiểu hình là 3 trội : 1 lặn. Tỉ lệ 1 : 2 : 1 là tỉ lệ kiểu gen.' },
    { id: 'm12', t: 'sinh', q: 'Phép lai $AaBb \\times AaBb$, hai cặp gen phân li độc lập. Đời con có bao nhiêu loại kiểu gen?',
      ans: '9',
      hint: 'Tách riêng từng cặp gen rồi nhân kết quả lại.',
      why: 'Mỗi cặp $Aa \\times Aa$ cho 3 kiểu gen (AA, Aa, aa). Hai cặp phân li độc lập nên có $3 \\times 3 = 9$ kiểu gen.' },
    { id: 'm13', t: 'sinh', q: 'Những thành phần nào có ở cả tế bào nhân sơ và tế bào nhân thực?',
      o: ['Màng sinh chất', 'Ribosome', 'Ti thể', 'Tế bào chất', 'Lưới nội chất'], a: [0, 1, 3],
      hint: 'Tế bào nhân sơ không có bào quan có màng bao bọc.',
      why: 'Tế bào nào cũng có màng sinh chất, tế bào chất và ribosome. Ti thể và lưới nội chất là bào quan có màng, chỉ có ở tế bào nhân thực.' },
    { id: 'm14', t: 'sinh', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Phiên mã dùng một mạch của {0} làm khuôn để tổng hợp {1} mang thông tin mã hoá prôtêin. Sau đó dịch mã diễn ra ở {2}, tạo ra chuỗi pôlipeptit.',
      o: ['ADN', 'mARN', 'ribosome', 'nhân con', 'lipit', 'prôtêin'], a: [0, 1, 2],
      hint: 'Thông tin di truyền đi theo chiều: ADN → mARN → prôtêin.',
      why: 'ADN làm khuôn để phiên mã ra mARN; mARN tới ribosome để dịch mã thành chuỗi pôlipeptit.' },

    // ---------- Toán ----------
    { id: 'm15', t: 'toan', q: 'Cho $f(x) = x^3 - 3x + 1$. Giá trị lớn nhất của $f(x)$ trên đoạn $[0; 2]$ bằng bao nhiêu?',
      ans: '3',
      hint: 'Tính đạo hàm, tìm nghiệm trong đoạn, rồi so sánh giá trị tại nghiệm và tại hai đầu mút.',
      why: "$f'(x) = 3x^2 - 3 = 0 \\Leftrightarrow x = 1$ (thuộc đoạn). $f(0) = 1$, $f(1) = -1$, $f(2) = 3$. Lớn nhất là 3." },
    { id: 'm16', t: 'toan', q: 'Tích phân $\\displaystyle\\int_0^1 2x\\,dx$ bằng',
      o: ['$1$', '$2$', '$\\dfrac{1}{2}$', '$0$'], a: 0,
      hint: 'Một nguyên hàm của $2x$ là $x^2$.',
      why: '$$\\int_0^1 2x\\,dx = \\left. x^2 \\right|_0^1 = 1 - 0 = 1.$$' },
    { id: 'm17', t: 'toan', q: 'Mỗi khẳng định sau đúng hay sai?',
      tf: [
        ['$\\displaystyle\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$', true],
        ["Đạo hàm của $y = \\ln x$ (với $x > 0$) là $y' = \\dfrac{1}{x}$.", true],
        ['$\\log_2 8 = 4$', false],
        ['Phương trình $x^2 + 1 = 0$ có hai nghiệm thực phân biệt.', false],
      ],
      hint: '$2$ mũ mấy thì bằng $8$?',
      why: '$\\log_2 8 = 3$ vì $2^3 = 8$. Với mọi $x$ thực, $x^2 + 1 \\ge 1 > 0$ nên phương trình vô nghiệm thực.' },
  ],
};
