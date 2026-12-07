// Ôn TSA (Đánh giá tư duy Bách khoa) · phần Khoa học · Hoá học. Soạn cho Long (12/2026).
// Chủ đề chọn theo các đợt thi thật hay gặp nhất: điện phân / luyện nhôm / pin điện, este – xà phòng hoá,
// pH, oxi hoá – khử ứng dụng (máy đo nồng độ cồn), tốc độ phản ứng, kim loại và xử lí nước thải
// (theo review đề TSA 2025 đợt 2, 3 và TSA 2026 đợt 1 của Hocmai, Dân trí, tailieuonthi).
// Mỗi phần giống một "cụm" trong đề TSA: một đoạn thông tin (ctx) rồi 5 câu nhiều dạng.
// Câu hỏi và số liệu do Shime tự soạn, không chép đề. Sửa câu thì giữ id để không mất tiến độ.
'use strict';
(window.SHIME_SUBJECTS = window.SHIME_SUBJECTS || {})['tsa-hoa'] = {
  id: 'tsa-hoa',
  name: 'Hoá học (ôn TSA)',
  short: 'TSA Hoá',
  icon: 'flask',
  term: 'Đánh giá tư duy · phần Khoa học',
  hidden: true,
  topics: [
    {
      id: 'oxh', name: 'Oxi hoá – khử: máy đo nồng độ cồn', icon: 'spark',
      tips: [
        'Chất khử nhường electron (số oxi hoá tăng), chất oxi hoá nhận electron (số oxi hoá giảm). "Khử cho – O nhận".',
        'Cr trong $\\ce{K2Cr2O7}$ có số oxi hoá +6 (màu da cam); $\\ce{Cr^3+}$ có màu xanh lục.',
        'Tính theo phương trình: đổi ra mol, nhân tỉ lệ hệ số, rồi đổi lại ra khối lượng.',
      ],
      imagine: 'Hơi thở có cồn đi qua ống da cam: ethanol "cướp" oxi, nhường electron cho crom, ống đổi sang xanh lục như đèn báo.',
    },
    {
      id: 'toc-do', name: 'Tốc độ phản ứng & chất xúc tác', icon: 'clock',
      tips: [
        'Tốc độ tăng khi: tăng nồng độ, tăng nhiệt độ, tăng diện tích bề mặt, thêm chất xúc tác.',
        'Quy tắc Van’t Hoff: tăng 10 °C thì tốc độ tăng $\\gamma$ lần; tăng $10n$ °C thì tăng $\\gamma^n$ lần.',
        'Chất xúc tác làm giảm năng lượng hoạt hoá, không bị tiêu hao và không làm thay đổi lượng sản phẩm cuối cùng.',
      ],
      imagine: 'Chất xúc tác như một đường hầm xuyên núi: xe (phân tử) đi nhanh hơn, nhưng điểm đến (lượng sản phẩm) vẫn vậy.',
    },
    {
      id: 'ph', name: 'pH, axit – bazơ trong cơ thể', icon: 'apple',
      tips: [
        '$\\mathrm{pH} = -\\log[\\ce{H+}]$. pH giảm 1 đơn vị thì $[\\ce{H+}]$ tăng 10 lần.',
        'pH < 7: axit; = 7: trung tính; > 7: bazơ. Máu pH ≈ 7,4 (hơi kiềm), dịch vị pH ≈ 1,5–2.',
        'Trộn axit với bazơ: tính mol $\\ce{H+}$ và $\\ce{OH-}$, chất nào dư thì tính pH theo chất đó trên tổng thể tích.',
      ],
      imagine: 'Thang pH như cầu thang 14 bậc: mỗi bậc xuống là độ chua mạnh gấp 10 lần.',
    },
    {
      id: 'dien-hoa', name: 'Pin điện & điện phân (luyện nhôm)', icon: 'bulb',
      tips: [
        'Pin điện: cực âm (anode) xảy ra oxi hoá, cực dương (cathode) xảy ra khử. Electron đi qua dây dẫn ngoài.',
        'Điện phân: cực âm (cathode) xảy ra khử, cực dương (anode) xảy ra oxi hoá. Nhớ: "Cathode – Khử" ở cả hai.',
        'Định luật Faraday: $n_e = \\dfrac{It}{F}$, $F \\approx 96\\,500$ C/mol; $m = \\dfrac{A\\,I\\,t}{n\\,F}$.',
      ],
      imagine: 'Nhà máy nhôm như một bồn tắm khổng lồ toàn chất nóng chảy: đáy bồn là cực âm hứng nhôm lỏng, các thỏi than cắm từ trên xuống cháy dần thành $\\ce{CO2}$.',
    },
    {
      id: 'este', name: 'Este, chất béo & xà phòng hoá', icon: 'cube',
      tips: [
        'Chất béo = triester của glycerol với acid béo. Xà phòng hoá: chất béo + 3 NaOH (KOH) → 3 muối (xà phòng) + glycerol.',
        'Chỉ số xà phòng hoá = số mg KOH để xà phòng hoá hết 1 g chất béo. Với triglyceride tinh khiết: $\\dfrac{3 \\cdot 56 \\cdot 1000}{M}$.',
        'Thuỷ phân este trong axit là thuận nghịch; trong kiềm (xà phòng hoá) là một chiều.',
      ],
      imagine: 'Một phân tử chất béo như cái lược 3 răng: NaOH bẻ rời 3 răng (thành 3 phân tử xà phòng), còn lại sống lược là glycerol.',
    },
    {
      id: 'kim-loai', name: 'Kim loại & xử lí nước thải', icon: 'parts',
      tips: [
        'Phản ứng nhiệt nhôm: $\\ce{2Al + Fe2O3 ->[t^o] Al2O3 + 2Fe}$, toả rất nhiều nhiệt (hàn đường ray).',
        'Kim loại mạnh (K, Na, Ca, Mg, Al) chỉ điều chế được bằng điện phân nóng chảy.',
        'Ion kim loại nặng trong nước thải thường được loại bằng cách nâng pH cho kết tủa hydroxide.',
      ],
      imagine: 'Nhôm như "kẻ cướp oxi" mạnh tay: giật oxi khỏi gỉ sắt, nóng tới mức sắt chảy lỏng ra.',
    },
  ],
  ctx: {
    con: {
      title: 'Máy đo nồng độ cồn kiểu ống thổi',
      html: `<p>Ống thử chứa silica gel tẩm dung dịch $\\ce{K2Cr2O7}$ trong $\\ce{H2SO4}$, có màu da cam. Khi người thổi có cồn trong hơi thở, ethanol bị oxi hoá thành acetic acid, còn crom chuyển sang $\\ce{Cr^3+}$ màu xanh lục. Chiều dài đoạn đổi màu cho biết lượng cồn.</p>
$$\\begin{aligned}&\\ce{2K2Cr2O7 + 3C2H5OH + 8H2SO4}\\\\ &\\ce{{}-> 2Cr2(SO4)3 + 3CH3COOH}\\\\ &\\ce{{}+ 2K2SO4 + 11H2O}\\end{aligned}$$
<p>Nguyên tử khối: H = 1, C = 12, O = 16, K = 39, Cr = 52.</p>`,
    },
    h2o2: {
      title: 'Thí nghiệm: phân huỷ $\\ce{H2O2}$',
      html: `<p>Mỗi thí nghiệm dùng 50 mL dung dịch $\\ce{H2O2}$ 0,2 M (riêng TN4 dùng 0,4 M), đo thể tích khí $\\ce{O2}$ thoát ra sau 60 giây.</p>
$$\\ce{2H2O2 -> 2H2O + O2 ^}$$
<table><tr><th>TN</th><th>Điều kiện</th><th>$V_{\\ce{O2}}$ sau 60 s</th></tr>
<tr><td>1</td><td>20 °C, không xúc tác</td><td>2 mL</td></tr>
<tr><td>2</td><td>20 °C, có bột $\\ce{MnO2}$</td><td>40 mL</td></tr>
<tr><td>3</td><td>30 °C, không xúc tác</td><td>5 mL</td></tr>
<tr><td>4</td><td>20 °C, có $\\ce{MnO2}$, $\\ce{H2O2}$ 0,4 M</td><td>80 mL</td></tr></table>
<p>Thể tích khí đo ở điều kiện chuẩn (25 °C, 1 bar): 1 mol khí chiếm 24,79 L.</p>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
    'tieu-hoa': {
      title: 'pH trong cơ thể và quanh ta',
      html: `<table><tr><th>Chất</th><th>pH</th></tr>
<tr><td>Dịch vị dạ dày</td><td>1,5 – 2</td></tr><tr><td>Nước chanh</td><td>2,4</td></tr>
<tr><td>Nước mưa sạch</td><td>5,6</td></tr><tr><td>Nước nguyên chất (25 °C)</td><td>7,0</td></tr>
<tr><td>Máu người</td><td>7,35 – 7,45</td></tr><tr><td>Dịch ruột non</td><td>≈ 8</td></tr><tr><td>Nước xà phòng</td><td>≈ 10</td></tr></table>
<p>Dạ dày tiết HCl tạo môi trường axit để enzyme pepsin phân giải protein. Khi thừa axit (ợ chua), người ta dùng thuốc "kháng acid" chứa $\\ce{NaHCO3}$, $\\ce{Mg(OH)2}$ hoặc $\\ce{Al(OH)3}$.</p>`,
    },
    nhom: {
      title: 'Sản xuất nhôm bằng điện phân nóng chảy',
      html: `<p>Nhôm oxide $\\ce{Al2O3}$ nóng chảy ở khoảng 2050 °C. Trong công nghiệp, người ta hoà tan $\\ce{Al2O3}$ trong cryolite ($\\ce{Na3AlF6}$) nóng chảy, chỉ cần khoảng 950 °C, rồi điện phân.</p>
<p>Cực âm là đáy thùng bằng than chì, nhôm lỏng đọng ở đáy. Cực dương là các khối than chì; khí $\\ce{O2}$ sinh ra ở cực dương đốt cháy dần than thành $\\ce{CO2}$.</p>
$$\\ce{2Al2O3 ->[\\text{đpnc}] 4Al + 3O2}$$
<p>Hằng số Faraday $F \\approx 96\\,500$ C/mol; Al = 27.</p>`,
    },
    'xa-phong': {
      title: 'Chỉ số xà phòng hoá của chất béo',
      html: `<p>Chất béo là triester của glycerol với acid béo. Khi đun với kiềm:</p>
$$\\begin{aligned}&\\ce{(RCOO)3C3H5 + 3KOH}\\\\ &\\ce{{}-> 3RCOOK + C3H5(OH)3}\\end{aligned}$$
<p><b>Chỉ số xà phòng hoá</b> là số miligam KOH cần để xà phòng hoá hoàn toàn 1 gam chất béo. Chỉ số này càng lớn thì phân tử khối trung bình của chất béo càng nhỏ.</p>
<table><tr><th>Chất béo</th><th>Công thức</th><th>M (g/mol)</th></tr>
<tr><td>Tripalmitin</td><td>$\\ce{(C15H31COO)3C3H5}$</td><td>806</td></tr>
<tr><td>Triolein</td><td>$\\ce{(C17H33COO)3C3H5}$</td><td>884</td></tr>
<tr><td>Tristearin</td><td>$\\ce{(C17H35COO)3C3H5}$</td><td>890</td></tr></table>
<p>KOH = 56; NaOH = 40; glycerol $\\ce{C3H5(OH)3}$ = 92.</p>`,
    },
    'nuoc-thai': {
      title: 'Xử lí nước thải chứa ion $\\ce{Ni^2+}$',
      html: `<p>Nước thải mạ điện chứa ion $\\ce{Ni^2+}$. Người ta thêm dung dịch kiềm để nâng pH, ion nickel tạo kết tủa $\\ce{Ni(OH)2}$ màu xanh lục rồi được lọc bỏ.</p>
<table><tr><th>pH</th><th>6</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>% $\\ce{Ni^2+}$ bị loại</td><td>10</td><td>60</td><td>95</td><td>99</td></tr></table>
<p>Ni = 59; Na = 23; O = 16; H = 1.</p>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
  },
  questions: [
    // ---------- Oxi hoá – khử: máy đo nồng độ cồn ----------
    { id: 'h1', t: 'oxh', ctx: 'con', q: 'Trong phản ứng ở ống thử, chất khử là',
      o: ['$\\ce{C2H5OH}$', '$\\ce{K2Cr2O7}$', '$\\ce{H2SO4}$', '$\\ce{Cr2(SO4)3}$'], a: 0,
      hint: 'Chất khử là chất nhường electron, số oxi hoá của nguyên tố trong nó tăng.',
      why: 'Ethanol bị oxi hoá thành acetic acid (C nhường electron) nên ethanol là chất khử. $\\ce{K2Cr2O7}$ là chất oxi hoá, $\\ce{H2SO4}$ chỉ là môi trường.' },
    { id: 'h2', t: 'oxh', ctx: 'con', q: 'Mỗi phát biểu sau về ống thử nồng độ cồn đúng hay sai?',
      tf: [
        ['Số oxi hoá của Cr trong $\\ce{K2Cr2O7}$ là +6.', true],
        ['Trong phản ứng, crom(VI) bị oxi hoá thành $\\ce{Cr^3+}$.', false],
        ['Ống chuyển từ da cam sang xanh lục chứng tỏ hơi thở có ethanol.', true],
        ['$\\ce{H2SO4}$ là chất oxi hoá trong phản ứng này.', false],
      ],
      hint: 'Từ +6 xuống +3 là nhận hay nhường electron?',
      why: 'K +1, O −2: $2(+1) + 2x + 7(-2) = 0$ nên $x = +6$. Cr từ +6 xuống +3 là nhận electron, tức bị khử. Lưu huỳnh trong $\\ce{H2SO4}$ giữ nguyên +6 nên $\\ce{H2SO4}$ chỉ là môi trường.' },
    { id: 'h3', t: 'oxh', ctx: 'con', q: 'Khi một phân tử $\\ce{C2H5OH}$ chuyển thành $\\ce{CH3COOH}$, nó nhường bao nhiêu electron?',
      ans: '4',
      hint: 'Tính số oxi hoá trung bình của C: trong $\\ce{C2H6O}$ và trong $\\ce{C2H4O2}$.',
      why: 'Trong $\\ce{C2H6O}$: $2x + 6 - 2 = 0 \\Rightarrow x = -2$. Trong $\\ce{C2H4O2}$: $2x + 4 - 4 = 0 \\Rightarrow x = 0$. Mỗi C tăng 2, hai C nên nhường 4 electron. Kiểm tra: 2 Cr mỗi nguyên tử nhận 3 e, 2 phân tử $\\ce{K2Cr2O7}$ nhận 12 e = 3 ethanol × 4 e.' },
    { id: 'h4', t: 'oxh', ctx: 'con', q: 'Để oxi hoá hết 6,9 mg ethanol cần tối thiểu bao nhiêu miligam $\\ce{K2Cr2O7}$?',
      ans: '29,4', tol: 0.1, unit: 'mg',
      hint: 'Ethanol M = 46, $\\ce{K2Cr2O7}$ M = 294. Tỉ lệ mol $\\ce{K2Cr2O7} : \\ce{C2H5OH} = 2 : 3$.',
      why: '$n_{\\ce{C2H5OH}} = 6{,}9 : 46 = 0{,}15$ mmol. $n_{\\ce{K2Cr2O7}} = \\dfrac{2}{3} \\cdot 0{,}15 = 0{,}1$ mmol. Khối lượng $= 0{,}1 \\cdot 294 = 29{,}4$ mg.' },
    { id: 'h5', t: 'oxh', ctx: 'con', q: 'Khi người thổi có uống rượu, những thay đổi nào sau đây xảy ra trong ống thử?',
      o: ['Crom(VI) nhận electron', 'Ethanol bị oxi hoá thành acetic acid', 'Lượng ion $\\ce{Cr^3+}$ tăng lên', '$\\ce{H2SO4}$ bị khử thành $\\ce{SO2}$', 'Số oxi hoá của K thay đổi'], a: [0, 1, 2],
      hint: 'Chỉ có hai nguyên tố đổi số oxi hoá: Cr và C.',
      why: 'Cr(+6) nhận electron thành $\\ce{Cr^3+}$; ethanol nhường electron thành acetic acid. S và K giữ nguyên số oxi hoá, không sinh $\\ce{SO2}$.' },

    // ---------- Tốc độ phản ứng ----------
    { id: 'h6', t: 'toc-do', ctx: 'h2o2', q: 'So sánh TN1 và TN2 cho thấy yếu tố nào ảnh hưởng đến tốc độ phản ứng?',
      o: ['Chất xúc tác', 'Nhiệt độ', 'Nồng độ', 'Áp suất'], a: 0,
      hint: 'Tìm điểm khác nhau duy nhất giữa hai thí nghiệm.',
      why: 'TN1 và TN2 cùng 20 °C, cùng nồng độ, chỉ khác có $\\ce{MnO2}$. Thể tích $\\ce{O2}$ tăng từ 2 lên 40 mL nên $\\ce{MnO2}$ là chất xúc tác.' },
    { id: 'h7', t: 'toc-do', ctx: 'h2o2', q: 'Dựa vào bảng, mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Tăng nhiệt độ từ 20 °C lên 30 °C làm tốc độ phản ứng tăng khoảng 2,5 lần.', true],
        ['Sau TN2, khối lượng bột $\\ce{MnO2}$ giảm vì đã tham gia phản ứng.', false],
        ['Nếu để phản ứng xảy ra hoàn toàn, tổng thể tích $\\ce{O2}$ thu được ở TN1 và TN2 bằng nhau.', true],
        ['Kết quả TN2 và TN4 phù hợp với việc tốc độ phản ứng tỉ lệ thuận với nồng độ $\\ce{H2O2}$.', true],
      ],
      hint: 'Chất xúc tác làm phản ứng nhanh hơn, nhưng có làm thay đổi lượng chất ban đầu không?',
      why: 'TN3/TN1: 5 : 2 = 2,5 lần. Chất xúc tác không bị tiêu hao. TN1 và TN2 cùng lượng $\\ce{H2O2}$ nên cuối cùng cho cùng lượng $\\ce{O2}$, chỉ khác nhanh hay chậm. Nồng độ gấp đôi (TN4) cho thể tích sau 60 s gấp đôi TN2.' },
    { id: 'h8', t: 'toc-do', ctx: 'h2o2', q: 'Ở TN1, nếu $\\ce{H2O2}$ phân huỷ hoàn toàn thì thu được tối đa bao nhiêu mL khí $\\ce{O2}$ (điều kiện chuẩn)?',
      ans: '124', tol: 1.5, unit: 'mL',
      hint: 'Tính số mol $\\ce{H2O2}$ = nồng độ × thể tích (lít), rồi chia 2.',
      why: '$n_{\\ce{H2O2}} = 0{,}2 \\cdot 0{,}05 = 0{,}01$ mol $\\Rightarrow n_{\\ce{O2}} = 0{,}005$ mol. $V = 0{,}005 \\cdot 24{,}79 \\approx 0{,}124$ L = 124 mL.' },
    { id: 'h9', t: 'toc-do', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Chất xúc tác làm tăng tốc độ phản ứng vì nó {0} năng lượng hoạt hoá. Khi tăng nhiệt độ, số va chạm hiệu quả giữa các phân tử {1}.',
      o: ['làm giảm', 'tăng', 'làm tăng', 'giảm', 'giữ nguyên'], a: [0, 1],
      hint: 'Năng lượng hoạt hoá giống "độ cao con dốc" mà phân tử phải vượt qua.',
      why: 'Chất xúc tác mở ra con đường phản ứng có năng lượng hoạt hoá thấp hơn. Nhiệt độ cao, phân tử chuyển động nhanh nên va chạm nhiều và mạnh hơn, số va chạm hiệu quả tăng.' },
    { id: 'h10', t: 'toc-do', ctx: 'h2o2', q: 'Giả sử cứ tăng 10 °C thì tốc độ phản ứng tăng 2,5 lần (như TN1 và TN3). Tăng nhiệt độ từ 20 °C lên 40 °C thì tốc độ tăng bao nhiêu lần?',
      o: ['5', '6,25', '2,5', '12,5'], a: 1,
      hint: 'Tăng 20 °C là hai lần tăng 10 °C, mỗi lần nhân 2,5.',
      why: 'Quy tắc Van’t Hoff: $\\gamma^{\\Delta t/10} = 2{,}5^2 = 6{,}25$ lần (nhân chứ không cộng).' },

    // ---------- pH ----------
    { id: 'h11', t: 'ph', ctx: 'tieu-hoa', q: 'Nồng độ $\\ce{H+}$ trong dung dịch có pH = 2 lớn gấp bao nhiêu lần dung dịch có pH = 4?',
      o: ['100', '2', '20', '$\\dfrac{1}{100}$'], a: 0,
      hint: 'Mỗi đơn vị pH ứng với 10 lần nồng độ $\\ce{H+}$.',
      why: '$[\\ce{H+}] = 10^{-2}$ và $10^{-4}$ M, chênh $10^2 = 100$ lần.' },
    { id: 'h12', t: 'ph', ctx: 'tieu-hoa', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Enzyme pepsin hoạt động tốt nhất trong môi trường axit mạnh của dạ dày.', true],
        ['Khi thức ăn xuống ruột non (pH ≈ 8), pepsin vẫn hoạt động mạnh như trong dạ dày.', false],
        ['Nước mưa sạch có pH ≈ 5,6 vì hoà tan khí $\\ce{CO2}$ tạo carbonic acid.', true],
        ['Máu có pH ≈ 7,4 nên có tính axit yếu.', false],
      ],
      hint: 'pH lớn hơn 7 là môi trường gì?',
      why: 'Pepsin hoạt động tốt nhất ở pH khoảng 1,5–2; ở môi trường kiềm của ruột non nó gần như mất hoạt tính. $\\ce{CO2 + H2O <=> H2CO3}$ làm nước mưa hơi chua. pH 7,4 lớn hơn 7 nên máu hơi kiềm.' },
    { id: 'h13', t: 'ph', ctx: 'tieu-hoa', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Uống thuốc chứa {0} làm giảm lượng {1} dư trong dạ dày, đồng thời sinh ra khí {2} gây ợ hơi.',
      o: ['$\\ce{NaHCO3}$', '$\\ce{HCl}$', '$\\ce{CO2}$', '$\\ce{NaOH}$', '$\\ce{O2}$', '$\\ce{H2}$'], a: [0, 1, 2],
      hint: 'Muối hydrogencarbonate gặp axit thì sủi bọt khí.',
      why: '$\\ce{NaHCO3 + HCl -> NaCl + H2O + CO2 ^}$. Không dùng NaOH vì là bazơ mạnh, ăn mòn niêm mạc.' },
    { id: 'h14', t: 'ph', q: 'Trộn 100 mL dung dịch HCl 0,02 M với 100 mL dung dịch NaOH 0,01 M. Tính pH của dung dịch thu được (làm tròn đến hàng phần mười).',
      ans: '2,3', tol: 0.02,
      hint: 'Tính mol $\\ce{H+}$ và $\\ce{OH-}$, chất nào dư? Nhớ thể tích sau khi trộn là 200 mL.',
      why: '$n_{\\ce{H+}} = 0{,}002$, $n_{\\ce{OH-}} = 0{,}001$ mol. Dư $0{,}001$ mol $\\ce{H+}$ trong 0,2 L: $[\\ce{H+}] = 0{,}005$ M, $\\mathrm{pH} = -\\log 0{,}005 \\approx 2{,}3$.' },
    { id: 'h15', t: 'ph', ctx: 'tieu-hoa', q: 'Những chất nào sau đây có thể dùng trong thuốc trung hoà bớt axit dạ dày?',
      o: ['$\\ce{NaHCO3}$', '$\\ce{Mg(OH)2}$', '$\\ce{Al(OH)3}$', '$\\ce{NaOH}$', '$\\ce{CH3COOH}$'], a: [0, 1, 2],
      hint: 'Cần chất phản ứng được với axit nhưng không ăn mòn.',
      why: 'Ba chất đầu phản ứng với HCl và đủ dịu với cơ thể. NaOH là kiềm mạnh, gây bỏng niêm mạc. $\\ce{CH3COOH}$ là axit, càng làm chua thêm.' },

    // ---------- Pin điện & điện phân ----------
    { id: 'h16', t: 'dien-hoa', ctx: 'nhom', q: 'Quá trình xảy ra ở cực âm (cathode) của thùng điện phân là',
      o: ['$\\ce{Al^3+ + 3e -> Al}$', '$\\ce{2O^2- -> O2 + 4e}$', '$\\ce{Al -> Al^3+ + 3e}$', '$\\ce{C + O2 -> CO2}$'], a: 0,
      hint: 'Cực âm hút ion dương và cho ion đó electron.',
      why: 'Cathode là nơi xảy ra sự khử: $\\ce{Al^3+}$ nhận 3 electron thành nhôm. Ở anode, $\\ce{O^2-}$ nhường electron thành $\\ce{O2}$, rồi $\\ce{O2}$ đốt cháy than.' },
    { id: 'h17', t: 'dien-hoa', ctx: 'nhom', q: 'Mỗi phát biểu sau về sản xuất nhôm đúng hay sai?',
      tf: [
        ['Cryolite được thêm vào để hạ nhiệt độ nóng chảy, giúp tiết kiệm năng lượng.', true],
        ['Các khối than ở cực dương bị hao mòn dần nên phải thay định kì.', true],
        ['Ở cực âm của thùng điện phân xảy ra sự oxi hoá.', false],
        ['Có thể điều chế nhôm bằng cách dùng CO khử $\\ce{Al2O3}$ ở nhiệt độ cao như luyện gang.', false],
      ],
      hint: 'Nhôm là kim loại hoạt động mạnh: oxide của nó rất bền.',
      why: 'Cryolite hạ nhiệt độ từ khoảng 2050 °C xuống 950 °C. $\\ce{O2}$ ở anode đốt than thành $\\ce{CO2}$ nên anode bị mòn. Cathode luôn là nơi xảy ra sự khử. CO không khử được $\\ce{Al2O3}$, chỉ điện phân nóng chảy mới được.' },
    { id: 'h18', t: 'dien-hoa', ctx: 'nhom', q: 'Điện phân với dòng điện 96 500 A trong 1 giờ, hiệu suất 100%. Khối lượng nhôm thu được là bao nhiêu kg?',
      ans: '32,4', tol: 0.1, unit: 'kg',
      hint: '$n_e = \\dfrac{It}{F}$ với $t$ tính bằng giây; mỗi $\\ce{Al^3+}$ cần 3 electron.',
      why: '$n_e = \\dfrac{96\\,500 \\cdot 3600}{96\\,500} = 3600$ mol. $n_{\\ce{Al}} = 3600 : 3 = 1200$ mol, $m = 1200 \\cdot 27 = 32\\,400$ g = 32,4 kg.' },
    { id: 'h19', t: 'dien-hoa', q: 'Kéo thẻ vào chỗ trống cho đúng về pin điện hoá Zn – Cu.',
      drop: 'Trong pin Zn – Cu, điện cực {0} là cực âm và bị oxi hoá. Electron đi từ Zn sang Cu qua {1}. Ion $\\ce{Cu^2+}$ trong dung dịch bị {2} thành Cu bám lên điện cực.',
      o: ['kẽm', 'dây dẫn ngoài', 'khử', 'đồng', 'cầu muối', 'oxi hoá'], a: [0, 1, 2],
      hint: 'Kim loại mạnh hơn nhường electron. Cầu muối chỉ cho ion đi qua, không cho electron.',
      why: 'Zn hoạt động mạnh hơn Cu nên Zn nhường electron (cực âm). Electron chạy qua dây dẫn ngoài sang điện cực Cu; tại đó $\\ce{Cu^2+ + 2e -> Cu}$ (sự khử). Cầu muối giữ cân bằng điện tích bằng dòng ion.' },
    { id: 'h20', t: 'dien-hoa', q: 'Cho $E^\\circ_{\\ce{Cu^2+/Cu}} = +0{,}34$ V và $E^\\circ_{\\ce{Zn^2+/Zn}} = -0{,}76$ V. Sức điện động chuẩn của pin Zn – Cu bằng bao nhiêu vôn?',
      ans: '1,1', tol: 0.005, unit: 'V',
      hint: '$E^\\circ_{\\text{pin}} = E^\\circ_{(+)} - E^\\circ_{(-)}$.',
      why: '$E^\\circ_{\\text{pin}} = 0{,}34 - (-0{,}76) = 1{,}10$ V.' },

    // ---------- Este, chất béo ----------
    { id: 'h21', t: 'este', ctx: 'xa-phong', q: 'Xà phòng hoá hoàn toàn một chất béo bằng dung dịch NaOH thu được',
      o: ['muối natri của acid béo và glycerol', 'acid béo và glycerol', 'muối natri của acid béo và ethanol', 'este và nước'], a: 0,
      hint: 'Kiềm tạo muối với gốc acid; phần rượu của chất béo là glycerol.',
      why: '$\\ce{(RCOO)3C3H5 + 3NaOH}$ $\\ce{-> 3RCOONa + C3H5(OH)3}$. Muối natri của acid béo chính là xà phòng.' },
    { id: 'h22', t: 'este', ctx: 'xa-phong', q: 'Tính chỉ số xà phòng hoá của triolein tinh khiết (làm tròn đến hàng đơn vị).',
      ans: '190', tol: 1, unit: 'mg KOH/g',
      hint: '1 mol triolein (884 g) cần 3 mol KOH (3 × 56 g). Tính cho 1 g, đổi ra mg.',
      why: '$\\dfrac{3 \\cdot 56 \\cdot 1000}{884} \\approx 190$ mg KOH cho mỗi gam triolein.' },
    { id: 'h23', t: 'este', ctx: 'xa-phong', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Với triglyceride tinh khiết, phân tử khối càng lớn thì chỉ số xà phòng hoá càng nhỏ.', true],
        ['Phản ứng xà phòng hoá là phản ứng thuận nghịch.', false],
        ['Tripalmitin có chỉ số xà phòng hoá lớn hơn tristearin.', true],
        ['Dầu thực vật ở thể lỏng vì chứa nhiều gốc acid béo không no.', true],
      ],
      hint: 'Chỉ số xà phòng hoá $= \\dfrac{168\\,000}{M}$: M nằm ở mẫu số.',
      why: 'M ở mẫu nên M lớn thì chỉ số nhỏ; tripalmitin (806) nhỏ hơn tristearin (890) nên có chỉ số lớn hơn. Thuỷ phân trong kiềm là một chiều (trong axit mới thuận nghịch). Gốc không no (có liên kết đôi C=C) làm chất béo khó xếp chặt nên ở thể lỏng.' },
    { id: 'h24', t: 'este', ctx: 'xa-phong', q: 'Xà phòng hoá hoàn toàn 8,9 kg tristearin bằng NaOH. Khối lượng glycerol thu được là bao nhiêu kg?',
      ans: '0,92', tol: 0.005, unit: 'kg',
      hint: 'Mỗi phân tử chất béo cho đúng 1 phân tử glycerol.',
      why: '$n = 8{,}9 : 890 = 0{,}01$ kmol tristearin $\\Rightarrow$ 0,01 kmol glycerol, $m = 0{,}01 \\cdot 92 = 0{,}92$ kg.' },
    { id: 'h25', t: 'este', q: 'Những chất nào sau đây là este?',
      o: ['$\\ce{CH3COOC2H5}$', '$\\ce{HCOOCH3}$', '$\\ce{(C17H35COO)3C3H5}$', '$\\ce{CH3COOH}$', '$\\ce{C2H5OH}$'], a: [0, 1, 2],
      hint: 'Este có nhóm $\\ce{-COO-}$ nối với gốc hydrocarbon ở cả hai phía.',
      why: 'Ethyl acetate, methyl formate và tristearin đều có dạng $\\ce{RCOOR\'}$. $\\ce{CH3COOH}$ là carboxylic acid (đuôi $\\ce{-COOH}$), $\\ce{C2H5OH}$ là alcohol.' },

    // ---------- Kim loại & nước thải ----------
    { id: 'h26', t: 'kim-loai', q: 'Trong phản ứng nhiệt nhôm $\\ce{2Al + Fe2O3 ->[t^o] Al2O3 + 2Fe}$ dùng để hàn đường ray, nhôm đóng vai trò',
      o: ['chất khử', 'chất oxi hoá', 'chất xúc tác', 'môi trường'], a: 0,
      hint: 'Al từ 0 lên +3.',
      why: 'Al nhường electron (0 → +3) nên là chất khử; $\\ce{Fe^3+}$ nhận electron thành Fe. Phản ứng toả nhiệt lớn làm sắt nóng chảy, chảy vào khe ray.' },
    { id: 'h27', t: 'kim-loai', q: 'Khối lượng nhôm tối thiểu để khử hoàn toàn 16 g $\\ce{Fe2O3}$ trong phản ứng nhiệt nhôm là bao nhiêu gam? (Fe = 56, O = 16, Al = 27)',
      ans: '5,4', tol: 0.05, unit: 'g',
      hint: '$M_{\\ce{Fe2O3}} = 160$. Tỉ lệ $\\ce{Al} : \\ce{Fe2O3} = 2 : 1$.',
      why: '$n_{\\ce{Fe2O3}} = 16 : 160 = 0{,}1$ mol $\\Rightarrow n_{\\ce{Al}} = 0{,}2$ mol, $m = 0{,}2 \\cdot 27 = 5{,}4$ g.' },
    { id: 'h28', t: 'kim-loai', ctx: 'nuoc-thai', q: 'Dựa vào thông tin xử lí nước thải, mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Ion $\\ce{Ni^2+}$ được loại bỏ dưới dạng kết tủa $\\ce{Ni(OH)2}$.', true],
        ['Tăng pH từ 6 lên 9 làm tỉ lệ $\\ce{Ni^2+}$ bị loại bỏ tăng.', true],
        ['Ở pH = 6, phần lớn ion $\\ce{Ni^2+}$ đã bị loại khỏi nước thải.', false],
        ['Phương trình ion thu gọn của quá trình là $\\ce{Ni^2+ + 2OH- -> Ni(OH)2 v}$.', true],
      ],
      hint: 'Đọc hàng % trong bảng ở pH = 6.',
      why: 'Kiềm cung cấp $\\ce{OH-}$ kết hợp với $\\ce{Ni^2+}$ tạo kết tủa. Theo bảng: pH 6 chỉ loại 10%, pH 9 loại 95%.' },
    { id: 'h29', t: 'kim-loai', ctx: 'nuoc-thai', q: 'Để kết tủa hết 0,59 g ion $\\ce{Ni^2+}$ cần tối thiểu bao nhiêu gam NaOH?',
      ans: '0,8', tol: 0.01, unit: 'g',
      hint: 'Mỗi ion $\\ce{Ni^2+}$ cần 2 ion $\\ce{OH-}$.',
      why: '$n_{\\ce{Ni^2+}} = 0{,}59 : 59 = 0{,}01$ mol $\\Rightarrow n_{\\ce{NaOH}} = 0{,}02$ mol, $m = 0{,}02 \\cdot 40 = 0{,}8$ g.' },
    { id: 'h30', t: 'kim-loai', q: 'Trong công nghiệp, những kim loại nào chỉ điều chế được bằng phương pháp điện phân nóng chảy?',
      o: ['Na', 'Al', 'Mg', 'Fe', 'Cu'], a: [0, 1, 2],
      hint: 'Kim loại đứng đầu dãy hoạt động hoá học (mạnh) thì ion của chúng rất khó bị khử.',
      why: 'Na, Mg, Al là kim loại mạnh, không chất khử thông thường nào khử được oxide của chúng, phải điện phân nóng chảy. Fe điều chế bằng CO khử oxide (luyện gang); Cu bằng nhiệt luyện hoặc điện phân dung dịch.' },
  ],
};
