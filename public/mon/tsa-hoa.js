// Hoá học · lộ trình TSA (Đánh giá tư duy Bách khoa). Soạn cho Long (12/2026), học sinh lớp 10 chưa vững nền.
// Lộ trình 4 chặng, mở lần lượt (path: true): nền lớp 10 HK1 → lớp 10 HK2 → lớp 11 → luyện cụm đề TSA.
// Mỗi phần có bài học ngắn (lesson) trước khi làm câu.
// Chủ đề chọn theo các đợt thi thật hay gặp nhất: điện phân / luyện nhôm / pin điện, este – xà phòng hoá,
// pH, oxi hoá – khử ứng dụng (máy đo nồng độ cồn), tốc độ phản ứng, kim loại và xử lí nước thải
// (theo review đề TSA 2025 đợt 2, 3 và TSA 2026 đợt 1 của Hocmai, Dân trí, tailieuonthi).
// Mỗi phần giống một "cụm" trong đề TSA: một đoạn thông tin (ctx) rồi 5 câu nhiều dạng.
// Câu hỏi và số liệu do Shime tự soạn, không chép đề. Sửa câu thì giữ id để không mất tiến độ.
'use strict';
(window.SHIME_SUBJECTS = window.SHIME_SUBJECTS || {})['tsa-hoa'] = {
  id: 'tsa-hoa',
  name: 'Hoá học · lộ trình TSA',
  short: 'TSA Hoá',
  icon: 'flask',
  term: 'Từ nền lớp 10 đến đề Đánh giá tư duy',
  hidden: true,
  // Lộ trình: các phần mở lần lượt (xem unlocked() trong app.js).
  path: true,
  topics: [
    {
      id: 'mol', stage: 'Chặng 1 · Nền tảng (lớp 10, học kì 1)', name: 'Mol – đơn vị đếm của hoá học', icon: 'cube',
      lesson: `<h3>Mol là gì?</h3><p>Nguyên tử quá nhỏ để đếm từng hạt, nên hoá học đếm theo "lô": <b>1 mol</b> = $6{,}022 \\cdot 10^{23}$ hạt (số Avogadro). Giống như 1 tá = 12 cái.</p>
<h3>Khối lượng mol M</h3><p>Cộng nguyên tử khối của các nguyên tử trong phân tử. Ví dụ $M_{\\ce{H2O}} = 2 \\cdot 1 + 16 = 18$ g/mol.</p>
<h3>Ba công thức dùng suốt cấp 3</h3><ul><li>Theo khối lượng: $n = \\dfrac{m}{M}$ (m tính bằng gam).</li><li>Chất khí ở điều kiện chuẩn (25 °C, 1 bar): $n = \\dfrac{V}{24{,}79}$ (V tính bằng lít).</li><li>Chất tan trong dung dịch: $n = C_M \\cdot V$ (V tính bằng lít).</li></ul>
<div class="vd"><b>Ví dụ.</b> 9 g nước: $n = 9 : 18 = 0{,}5$ mol.</div>
<h3>Tính theo phương trình</h3><p>Hệ số trong phương trình cho biết <b>tỉ lệ số mol</b>. Với $\\ce{2H2 + O2 -> 2H2O}$: 2 mol $\\ce{H2}$ phản ứng với 1 mol $\\ce{O2}$ tạo 2 mol nước.</p>
<div class="vd"><b>Ví dụ.</b> Đốt 0,2 mol $\\ce{H2}$ cần 0,1 mol $\\ce{O2}$, tạo 0,2 mol $\\ce{H2O}$, tức $0{,}2 \\cdot 18 = 3{,}6$ g nước.</div>`,
      tips: [
        'Mọi bài tính: (1) đổi dữ kiện ra mol, (2) nhân theo tỉ lệ hệ số, (3) đổi mol ra thứ đề hỏi.',
        '$n = \\dfrac{m}{M}$; khí ở đkc: $n = \\dfrac{V}{24{,}79}$; dung dịch: $n = C_M \\cdot V$.',
        'Đổi đơn vị trước khi tính: mL chia 1000 ra L; mg chia 1000 ra g.',
      ],
      imagine: 'Mol như "một thùng" nguyên tử: người bán hàng không đếm từng hạt gạo mà cân theo bao. Hệ số phương trình là công thức trộn: 2 thùng hydrogen với 1 thùng oxygen.',
    },
    {
      id: 'nguyen-tu', stage: 'Chặng 1 · Nền tảng (lớp 10, học kì 1)', name: 'Cấu tạo nguyên tử', icon: 'spark',
      lesson: `<h3>Nguyên tử gồm gì?</h3><p>Ở giữa là <b>hạt nhân</b> gồm proton (p, mang điện +) và neutron (n, không mang điện). Bao quanh là <b>lớp vỏ</b> gồm các electron (e, mang điện −). Nguyên tử trung hoà điện nên số p = số e.</p>
<table><tr><th>Hạt</th><th>Điện tích</th><th>Khối lượng (amu)</th></tr><tr><td>proton</td><td>+1</td><td>≈ 1</td></tr><tr><td>neutron</td><td>0</td><td>≈ 1</td></tr><tr><td>electron</td><td>−1</td><td>≈ 0,00055</td></tr></table>
<p>Electron rất nhẹ nên khối lượng nguyên tử tập trung gần hết ở hạt nhân.</p>
<h3>Hai con số quan trọng</h3><ul><li><b>Số hiệu nguyên tử Z</b> = số proton = số electron. Z quyết định đó là nguyên tố gì.</li><li><b>Số khối A</b> = Z + N (N là số neutron).</li></ul>
<div class="vd"><b>Ví dụ.</b> $^{23}_{11}\\mathrm{Na}$: Z = 11 nên có 11 p, 11 e; N = 23 − 11 = 12 neutron.</div>
<h3>Ion</h3><p>Nguyên tử <b>nhường</b> electron thành ion dương ($\\ce{Na -> Na+ + e}$, còn 10 e); <b>nhận</b> electron thành ion âm ($\\ce{Cl + e -> Cl-}$, có 18 e). Số proton không đổi.</p>
<h3>Đồng vị</h3><p>Cùng số proton (cùng nguyên tố) nhưng khác số neutron, ví dụ $^{35}\\mathrm{Cl}$ và $^{37}\\mathrm{Cl}$. Nguyên tử khối trung bình tính theo % số nguyên tử:</p>
<div class="vd">Cl có 75% $^{35}\\mathrm{Cl}$ và 25% $^{37}\\mathrm{Cl}$: $\\bar{A} = 35 \\cdot 0{,}75 + 37 \\cdot 0{,}25 = 35{,}5$.</div>`,
      tips: [
        'p = e = Z (nguyên tử trung hoà); A = Z + N.',
        'Ion dương: mất electron; ion âm: nhận electron. Số proton giữ nguyên.',
        'Đồng vị: cùng Z, khác N. Nguyên tử khối trung bình = tổng (số khối × tỉ lệ %).',
      ],
      imagine: 'Nguyên tử như sân vận động: hạt nhân bé bằng hạt đậu ở giữa sân nhưng nặng gần hết, còn electron là mấy con muỗi bay quanh khán đài.',
    },
    {
      id: 'bang-th', stage: 'Chặng 1 · Nền tảng (lớp 10, học kì 1)', name: 'Cấu hình electron & bảng tuần hoàn', icon: 'parts',
      lesson: `<h3>Electron xếp vào các phân lớp</h3><p>Thứ tự điền: $1s \\to 2s \\to 2p \\to 3s \\to 3p \\to 4s \\to 3d \\dots$ Phân lớp s chứa tối đa 2 electron, p tối đa 6, d tối đa 10.</p>
<div class="vd"><b>Ví dụ.</b> Na (Z = 11): $1s^2 2s^2 2p^6 3s^1$, có 3 lớp electron, lớp ngoài cùng có 1 electron.</div>
<h3>Đọc vị trí trong bảng tuần hoàn</h3><ul><li>Số thứ tự ô = Z.</li><li>Số thứ tự chu kì = số lớp electron.</li><li>Nguyên tố nhóm A: số thứ tự nhóm = số electron lớp ngoài cùng.</li></ul>
<p>Lớp ngoài có 1, 2, 3 electron: thường là <b>kim loại</b> (dễ nhường e). Có 5, 6, 7 electron: thường là <b>phi kim</b> (dễ nhận e). Có 8 electron (He có 2): <b>khí hiếm</b>, rất bền.</p>
<h3>Xu hướng biến đổi</h3><table><tr><th></th><th>Trong chu kì (trái → phải)</th><th>Trong nhóm A (trên → dưới)</th></tr><tr><td>Bán kính nguyên tử</td><td>giảm</td><td>tăng</td></tr><tr><td>Độ âm điện</td><td>tăng</td><td>giảm</td></tr><tr><td>Tính kim loại</td><td>giảm</td><td>tăng</td></tr></table>`,
      tips: [
        'Ô = Z; chu kì = số lớp electron; nhóm A = số electron lớp ngoài cùng.',
        '1–3 e ngoài cùng: kim loại; 5–7 e: phi kim; 8 e: khí hiếm.',
        'Sang phải trong chu kì: bán kính giảm, độ âm điện tăng. Xuống dưới trong nhóm: bán kính tăng, kim loại mạnh hơn.',
      ],
      imagine: 'Bảng tuần hoàn như một khu chung cư: số tầng là chu kì (số lớp electron), số cột là nhóm (số electron lớp ngoài). Càng xuống tầng thấp, các "cư dân" kim loại càng hiếu động.',
    },
    {
      id: 'lien-ket', stage: 'Chặng 1 · Nền tảng (lớp 10, học kì 1)', name: 'Liên kết hoá học', icon: 'divide',
      lesson: `<h3>Vì sao nguyên tử liên kết?</h3><p>Để có 8 electron lớp ngoài cùng bền như khí hiếm (quy tắc octet; H chỉ cần 2 như He), nguyên tử nhường, nhận hoặc góp chung electron.</p>
<h3>Liên kết ion</h3><p>Kim loại nhường electron thành ion dương, phi kim nhận electron thành ion âm, hai ion trái dấu hút nhau. Ví dụ NaCl: $\\ce{Na -> Na+ + e}$ và $\\ce{Cl + e -> Cl-}$.</p>
<h3>Liên kết cộng hoá trị</h3><p>Giữa hai phi kim: góp chung cặp electron. Ví dụ $\\ce{H2}$ (H–H), $\\ce{H2O}$ (H–O–H). Hai nguyên tử giống nhau: <b>không phân cực</b>; khác nhau: <b>phân cực</b> (cặp e lệch về phía nguyên tử có độ âm điện lớn hơn).</p>
<h3>Phân loại theo hiệu độ âm điện $\\Delta\\chi$</h3><table><tr><th>$\\Delta\\chi$</th><th>Loại liên kết</th></tr><tr><td>từ 0 đến dưới 0,4</td><td>cộng hoá trị không phân cực</td></tr><tr><td>từ 0,4 đến dưới 1,7</td><td>cộng hoá trị phân cực</td></tr><tr><td>từ 1,7 trở lên</td><td>ion</td></tr></table>
<div class="vd"><b>Ví dụ.</b> HCl: $\\Delta\\chi = 3{,}16 - 2{,}20 = 0{,}96$, nên là liên kết cộng hoá trị phân cực.</div>
<h3>Liên kết hydrogen</h3><p>Lực hút yếu giữa nguyên tử H (đang gắn với F, O, N) và một nguyên tử F, O, N khác. Nhờ nó nước sôi ở 100 °C, cao hơn nhiều chất có phân tử cùng cỡ.</p>`,
      tips: [
        'Kim loại + phi kim: thường là liên kết ion. Phi kim + phi kim: liên kết cộng hoá trị.',
        '$\\Delta\\chi < 0{,}4$: không phân cực; $0{,}4 \\le \\Delta\\chi < 1{,}7$: phân cực; $\\Delta\\chi \\ge 1{,}7$: ion.',
        'Liên kết hydrogen làm nước sôi cao, băng nổi trên nước.',
      ],
      imagine: 'Liên kết ion như một người cho hẳn đồ chơi (electron) rồi hai bên dính nhau vì trái dấu; liên kết cộng hoá trị như hai bạn cùng góp tiền mua chung một món.',
    },
    {
      id: 'oxh', stage: 'Chặng 2 · Lớp 10, học kì 2', name: 'Oxi hoá – khử: máy đo nồng độ cồn', icon: 'spark',
      lesson: `<h3>Số oxi hoá</h3><p>Là "điện tích giả định" của nguyên tử trong hợp chất. Quy tắc: đơn chất = 0; H thường +1; O thường −2; kim loại nhóm IA là +1, IIA là +2, Al là +3; tổng số oxi hoá trong phân tử = 0, trong ion = điện tích ion.</p>
<div class="vd"><b>Ví dụ.</b> S trong $\\ce{H2SO4}$: $2(+1) + x + 4(-2) = 0 \\Rightarrow x = +6$.</div>
<h3>Chất khử và chất oxi hoá</h3><p><b>Chất khử</b> nhường electron, số oxi hoá tăng (nó bị oxi hoá). <b>Chất oxi hoá</b> nhận electron, số oxi hoá giảm (nó bị khử). Mẹo: "khử cho, O nhận".</p>
<div class="vd"><b>Ví dụ.</b> $\\ce{Fe + CuSO4 -> FeSO4 + Cu}$: Fe từ 0 lên +2 là chất khử; Cu từ +2 xuống 0 nên $\\ce{CuSO4}$ là chất oxi hoá.</div>
<h3>Cân bằng</h3><p>Tổng số electron chất khử nhường = tổng số electron chất oxi hoá nhận.</p>`,
      tips: [
        'Chất khử nhường electron (số oxi hoá tăng), chất oxi hoá nhận electron (số oxi hoá giảm). "Khử cho – O nhận".',
        'Cr trong $\\ce{K2Cr2O7}$ có số oxi hoá +6 (màu da cam); $\\ce{Cr^3+}$ có màu xanh lục.',
        'Tính theo phương trình: đổi ra mol, nhân tỉ lệ hệ số, rồi đổi lại ra khối lượng.',
      ],
      imagine: 'Hơi thở có cồn đi qua ống da cam: ethanol "cướp" oxi, nhường electron cho crom, ống đổi sang xanh lục như đèn báo.',
    },
    {
      id: 'toc-do', stage: 'Chặng 2 · Lớp 10, học kì 2', name: 'Tốc độ phản ứng & chất xúc tác', icon: 'clock',
      lesson: `<h3>Tốc độ phản ứng</h3><p>Là độ thay đổi nồng độ (hoặc lượng chất) trong một đơn vị thời gian: $\\bar{v} = \\dfrac{\\Delta C}{\\Delta t}$. Thuốc nổ phản ứng rất nhanh, sắt gỉ rất chậm.</p>
<h3>Thuyết va chạm</h3><p>Các phân tử phải va chạm, và va chạm đủ mạnh (vượt <b>năng lượng hoạt hoá</b>) mới phản ứng. Cái gì làm tăng số va chạm hiệu quả thì làm tăng tốc độ.</p>
<h3>Năm yếu tố</h3><ul><li><b>Nồng độ</b> tăng: nhiều va chạm hơn.</li><li><b>Nhiệt độ</b> tăng: phân tử nhanh, va chạm mạnh. Quy tắc Van’t Hoff: tăng 10 °C thì tốc độ tăng $\\gamma$ lần (thường 2–4).</li><li><b>Áp suất</b> (chất khí) tăng: giống tăng nồng độ.</li><li><b>Diện tích bề mặt</b> tăng (đập nhỏ, nghiền bột): nhanh hơn.</li><li><b>Chất xúc tác</b>: giảm năng lượng hoạt hoá, không bị tiêu hao.</li></ul>
<div class="vd"><b>Đời sống.</b> Để thức ăn trong tủ lạnh (giảm nhiệt độ) cho lâu hỏng; quạt bếp than (tăng $\\ce{O2}$) cho cháy mạnh.</div>`,
      tips: [
        'Tốc độ tăng khi: tăng nồng độ, tăng nhiệt độ, tăng diện tích bề mặt, thêm chất xúc tác.',
        'Quy tắc Van’t Hoff: tăng 10 °C thì tốc độ tăng $\\gamma$ lần; tăng $10n$ °C thì tăng $\\gamma^n$ lần.',
        'Chất xúc tác làm giảm năng lượng hoạt hoá, không bị tiêu hao và không làm thay đổi lượng sản phẩm cuối cùng.',
      ],
      imagine: 'Chất xúc tác như một đường hầm xuyên núi: xe (phân tử) đi nhanh hơn, nhưng điểm đến (lượng sản phẩm) vẫn vậy.',
    },
    {
      id: 'ph', stage: 'Chặng 3 · Lớp 11', name: 'pH, axit – bazơ trong cơ thể', icon: 'apple',
      lesson: `<h3>Axit, bazơ</h3><p>Theo Brønsted: axit cho $\\ce{H+}$, bazơ nhận $\\ce{H+}$. Trong nước, axit làm tăng $[\\ce{H+}]$, bazơ làm tăng $[\\ce{OH-}]$.</p>
<h3>Thang pH</h3><p>$\\mathrm{pH} = -\\log[\\ce{H+}]$, nghĩa là $[\\ce{H+}] = 10^{-\\mathrm{pH}}$. Ở 25 °C: $[\\ce{H+}]\\cdot[\\ce{OH-}] = 10^{-14}$ và pH + pOH = 14.</p>
<div class="vd"><b>Ví dụ.</b> HCl 0,01 M phân li hết: $[\\ce{H+}] = 10^{-2}$ nên pH = 2. NaOH 0,001 M: $[\\ce{OH-}] = 10^{-3}$, pOH = 3, pH = 11.</div>
<h3>Trung hoà</h3><p>$\\ce{H+ + OH- -> H2O}$. Trộn axit với bazơ: so sánh số mol $\\ce{H+}$ và $\\ce{OH-}$, chất nào dư quyết định pH; nhớ cộng thể tích hai dung dịch.</p>
<p>Tính log không cần máy: $\\log 10^k = k$; $\\log 2 \\approx 0{,}3$; $\\log 5 \\approx 0{,}7$.</p>`,
      tips: [
        '$\\mathrm{pH} = -\\log[\\ce{H+}]$. pH giảm 1 đơn vị thì $[\\ce{H+}]$ tăng 10 lần.',
        'pH < 7: axit; = 7: trung tính; > 7: bazơ. Máu pH ≈ 7,4 (hơi kiềm), dịch vị pH ≈ 1,5–2.',
        'Trộn axit với bazơ: tính mol $\\ce{H+}$ và $\\ce{OH-}$, chất nào dư thì tính pH theo chất đó trên tổng thể tích.',
      ],
      imagine: 'Thang pH như cầu thang 14 bậc: mỗi bậc xuống là độ chua mạnh gấp 10 lần.',
    },
    {
      id: 'dien-hoa', stage: 'Chặng 4 · Luyện cụm đề TSA', name: 'Pin điện & điện phân (luyện nhôm)', icon: 'bulb',
      lesson: `<p><i>Phần này thuộc lớp 12, nhưng đề TSA luôn cho sẵn thông tin cần dùng. Đọc kĩ bài học là làm được.</i></p>
<h3>Pin điện hoá: hoá năng thành điện năng</h3><p>Ghép hai kim loại khác nhau: kim loại mạnh hơn (Zn) nhường electron, là <b>cực âm</b>; electron chạy qua dây dẫn sang kim loại yếu hơn (Cu), nơi ion $\\ce{Cu^2+}$ nhận electron. Thế điện cực chuẩn $E^\\circ$ càng nhỏ, kim loại càng dễ nhường electron.</p>
<div class="vd">$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cực dương}} - E^\\circ_{\\text{cực âm}}$</div>
<h3>Điện phân: điện năng thành hoá năng</h3><p>Dùng dòng điện ép phản ứng xảy ra. <b>Cực âm (cathode)</b>: ion dương nhận electron (sự khử). <b>Cực dương (anode)</b>: sự oxi hoá. Điện phân nóng chảy dùng để điều chế kim loại mạnh (Na, Mg, Al).</p>
<h3>Định luật Faraday</h3><p>Số mol electron chạy qua: $n_e = \\dfrac{I \\cdot t}{F}$ ($I$ là ampe, $t$ là giây, $F \\approx 96\\,500$ C/mol). Ion $\\ce{M^{n+}}$ cần $n$ electron để tạo 1 nguyên tử kim loại.</p>
<div class="vd"><b>Ví dụ.</b> Dòng 9,65 A trong 1000 s: $n_e = 9{,}65 \\cdot 1000 : 96\\,500 = 0{,}1$ mol, thu được 0,05 mol Cu, tức $0{,}05 \\cdot 64 = 3{,}2$ g.</div>`,
      tips: [
        'Pin điện: cực âm (anode) xảy ra oxi hoá, cực dương (cathode) xảy ra khử. Electron đi qua dây dẫn ngoài.',
        'Điện phân: cực âm (cathode) xảy ra khử, cực dương (anode) xảy ra oxi hoá. Nhớ: "Cathode – Khử" ở cả hai.',
        'Định luật Faraday: $n_e = \\dfrac{It}{F}$, $F \\approx 96\\,500$ C/mol; $m = \\dfrac{A\\,I\\,t}{n\\,F}$.',
      ],
      imagine: 'Nhà máy nhôm như một bồn tắm khổng lồ toàn chất nóng chảy: đáy bồn là cực âm hứng nhôm lỏng, các thỏi than cắm từ trên xuống cháy dần thành $\\ce{CO2}$.',
    },
    {
      id: 'este', stage: 'Chặng 4 · Luyện cụm đề TSA', name: 'Este, chất béo & xà phòng hoá', icon: 'cube',
      lesson: `<p><i>Phần này thuộc lớp 12, nhưng đề TSA luôn cho sẵn thông tin cần dùng.</i></p>
<h3>Este là gì?</h3><p>Thay nhóm –OH của carboxylic acid bằng nhóm –OR’ ta được este $\\ce{RCOOR'}$. Điều chế từ acid và alcohol (xúc tác $\\ce{H2SO4}$ đặc, đun nóng); phản ứng thuận nghịch.</p>
<div class="vd">$\\ce{CH3COOH + C2H5OH}$<br>$\\ce{{}<=>[H2SO4][t^o] CH3COOC2H5 + H2O}$<br>Ethyl acetate có mùi thơm, dùng làm dung môi.</div>
<h3>Chất béo</h3><p>Là triester của glycerol với acid béo (acid mạch dài). Nhiều gốc no: thể rắn (mỡ); nhiều gốc không no: thể lỏng (dầu).</p>
<h3>Xà phòng hoá</h3><p>Thuỷ phân este trong kiềm: phản ứng một chiều, tạo muối của acid (xà phòng) và alcohol (với chất béo là glycerol). 1 phân tử chất béo cần 3 phân tử NaOH (hoặc KOH).</p>`,
      tips: [
        'Chất béo = triester của glycerol với acid béo. Xà phòng hoá: chất béo + 3 NaOH (KOH) → 3 muối (xà phòng) + glycerol.',
        'Chỉ số xà phòng hoá = số mg KOH để xà phòng hoá hết 1 g chất béo. Với triglyceride tinh khiết: $\\dfrac{3 \\cdot 56 \\cdot 1000}{M}$.',
        'Thuỷ phân este trong axit là thuận nghịch; trong kiềm (xà phòng hoá) là một chiều.',
      ],
      imagine: 'Một phân tử chất béo như cái lược 3 răng: NaOH bẻ rời 3 răng (thành 3 phân tử xà phòng), còn lại sống lược là glycerol.',
    },
    {
      id: 'kim-loai', stage: 'Chặng 4 · Luyện cụm đề TSA', name: 'Kim loại & xử lí nước thải', icon: 'parts',
      lesson: `<h3>Dãy hoạt động hoá học</h3><p>K, Na, Ca, Mg, Al, Zn, Fe, Ni, Sn, Pb, (H), Cu, Hg, Ag, Pt, Au. Càng về trước kim loại càng mạnh (dễ nhường electron). Kim loại đứng trước đẩy kim loại đứng sau ra khỏi dung dịch muối (trừ K, Na, Ca vì chúng phản ứng với nước trước).</p>
<div class="vd"><b>Mẹo nhớ.</b> "Khi Nào Cần May Áo Záp Sắt Nhìn Sang Phố Hỏi Cửa Hàng Á Phi Âu".</div>
<h3>Điều chế kim loại</h3><ul><li>Kim loại mạnh (K → Al): điện phân nóng chảy.</li><li>Kim loại trung bình (Zn, Fe, Pb…): nhiệt luyện, khử oxide bằng C, CO, $\\ce{H2}$ hoặc Al (nhiệt nhôm).</li><li>Kim loại yếu (Cu, Ag): thuỷ luyện hoặc điện phân dung dịch.</li></ul>
<h3>Kim loại nặng và môi trường</h3><p>Ion kim loại nặng ($\\ce{Pb^2+}$, $\\ce{Ni^2+}$, $\\ce{Cu^2+}$…) độc. Xử lí bằng cách cho tạo kết tủa (hydroxide, sulfide) rồi lọc bỏ.</p>`,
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
    // ---------- Chặng 1 · Mol ----------
    { id: 'c1', t: 'mol', q: 'Khối lượng mol của khí $\\ce{CO2}$ là bao nhiêu? (C = 12, O = 16)',
      o: ['44 g/mol', '28 g/mol', '32 g/mol', '40 g/mol'], a: 0,
      hint: 'Một nguyên tử C và hai nguyên tử O.',
      why: '$M_{\\ce{CO2}} = 12 + 2 \\cdot 16 = 44$ g/mol.' },
    { id: 'c2', t: 'mol', q: '11,7 g muối ăn NaCl là bao nhiêu mol? (Na = 23, Cl = 35,5)',
      ans: '0,2', tol: 0.001, unit: 'mol',
      hint: 'Tính $M_{\\ce{NaCl}}$ trước rồi dùng $n = \\dfrac{m}{M}$.',
      why: '$M = 23 + 35{,}5 = 58{,}5$ g/mol; $n = 11{,}7 : 58{,}5 = 0{,}2$ mol.' },
    { id: 'c3', t: 'mol', q: '0,5 mol khí $\\ce{O2}$ ở điều kiện chuẩn chiếm thể tích bao nhiêu lít? (làm tròn đến hàng phần mười)',
      ans: '12,4', tol: 0.01, unit: 'L',
      hint: 'Ở điều kiện chuẩn, 1 mol khí chiếm 24,79 L.',
      why: '$V = n \\cdot 24{,}79 = 0{,}5 \\cdot 24{,}79 \\approx 12{,}4$ L.' },
    { id: 'c4', t: 'mol', q: '200 mL dung dịch NaOH 0,5 M chứa bao nhiêu mol NaOH?',
      ans: '0,1', tol: 0.001, unit: 'mol',
      hint: 'Đổi 200 mL ra lít trước.',
      why: '$V = 0{,}2$ L; $n = C_M \\cdot V = 0{,}5 \\cdot 0{,}2 = 0{,}1$ mol.' },
    { id: 'c5', t: 'mol', q: 'Ghép mỗi đại lượng với công thức tính đúng.',
      pairs: [
        ['Số mol khi biết khối lượng', '$n = \\dfrac{m}{M}$'],
        ['Số mol chất khí ở đkc', '$n = \\dfrac{V}{24{,}79}$'],
        ['Số mol chất tan', '$n = C_M \\cdot V$'],
        ['Nồng độ mol', '$C_M = \\dfrac{n}{V}$'],
      ],
      hint: 'Khí thì có 24,79; dung dịch thì có $C_M$.',
      why: 'Ba cách tính số mol theo khối lượng, theo thể tích khí và theo dung dịch; nồng độ mol là số mol chất tan trong 1 lít dung dịch.' },
    { id: 'c6', t: 'mol', q: 'Nung 10 g đá vôi $\\ce{CaCO3}$: $\\ce{CaCO3 ->[t^o] CaO + CO2}$. Khối lượng vôi sống CaO thu được tối đa là (Ca = 40, C = 12, O = 16)',
      o: ['5,6 g', '4,4 g', '10 g', '2,8 g'], a: 0,
      hint: '$M_{\\ce{CaCO3}} = 100$, $M_{\\ce{CaO}} = 56$. Tỉ lệ mol 1 : 1.',
      why: '$n_{\\ce{CaCO3}} = 10 : 100 = 0{,}1$ mol $\\Rightarrow n_{\\ce{CaO}} = 0{,}1$ mol, $m = 0{,}1 \\cdot 56 = 5{,}6$ g. (4,4 g là khối lượng $\\ce{CO2}$.)' },
    { id: 'c7', t: 'mol', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['1 mol nước chứa khoảng $6{,}022 \\cdot 10^{23}$ phân tử nước.', true],
        ['Ở cùng điều kiện, 1 mol khí $\\ce{H2}$ và 1 mol khí $\\ce{O2}$ có thể tích bằng nhau.', true],
        ['1 mol $\\ce{H2}$ và 1 mol $\\ce{O2}$ có khối lượng bằng nhau.', false],
        ['Theo $\\ce{2H2 + O2 -> 2H2O}$, 4 g $\\ce{H2}$ phản ứng vừa đủ với 32 g $\\ce{O2}$.', true],
      ],
      hint: 'Thể tích khí chỉ phụ thuộc số mol (cùng điều kiện), còn khối lượng phụ thuộc M.',
      why: 'Mọi chất khí: cùng số mol thì cùng thể tích (cùng điều kiện). Nhưng $M_{\\ce{H2}} = 2$, $M_{\\ce{O2}} = 32$ nên khối lượng khác nhau. 4 g $\\ce{H2}$ = 2 mol cần 1 mol $\\ce{O2}$ = 32 g.' },

    // ---------- Chặng 1 · Cấu tạo nguyên tử ----------
    { id: 'n1', t: 'nguyen-tu', q: 'Hạt nào trong nguyên tử mang điện tích âm?',
      o: ['Electron', 'Proton', 'Neutron', 'Hạt nhân'], a: 0,
      hint: 'Hạt này chuyển động ở lớp vỏ.',
      why: 'Electron mang điện âm, proton mang điện dương, neutron không mang điện. Hạt nhân (gồm p và n) mang điện dương.' },
    { id: 'n2', t: 'nguyen-tu', q: 'Nguyên tử $^{27}_{13}\\mathrm{Al}$ có bao nhiêu neutron?',
      ans: '14',
      hint: 'N = A − Z.',
      why: 'A = 27, Z = 13 nên N = 27 − 13 = 14.' },
    { id: 'n3', t: 'nguyen-tu', q: 'Cho nguyên tử $^{56}_{26}\\mathrm{Fe}$. Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Nguyên tử Fe có 26 proton.', true],
        ['Nguyên tử Fe có 56 electron.', false],
        ['Nguyên tử Fe có 30 neutron.', true],
        ['Khối lượng nguyên tử tập trung chủ yếu ở lớp vỏ electron.', false],
      ],
      hint: 'Số nhỏ viết dưới là Z, số lớn viết trên là A.',
      why: 'Z = 26 nên có 26 p và 26 e; N = 56 − 26 = 30. Electron rất nhẹ nên khối lượng tập trung ở hạt nhân.' },
    { id: 'n4', t: 'nguyen-tu', q: 'Copper có hai đồng vị: $^{63}\\mathrm{Cu}$ chiếm 73% và $^{65}\\mathrm{Cu}$ chiếm 27% số nguyên tử. Tính nguyên tử khối trung bình của Cu (làm tròn 2 chữ số thập phân).',
      ans: '63,54', tol: 0.01,
      hint: 'Nhân mỗi số khối với tỉ lệ của nó rồi cộng lại.',
      why: '$\\bar{A} = 63 \\cdot 0{,}73 + 65 \\cdot 0{,}27 = 45{,}99 + 17{,}55 = 63{,}54$.' },
    { id: 'n5', t: 'nguyen-tu', q: 'Hai nguyên tử là đồng vị của nhau khi chúng có cùng',
      o: ['số proton', 'số neutron', 'số khối', 'khối lượng'], a: 0,
      hint: 'Đồng vị là các nguyên tử của cùng một nguyên tố.',
      why: 'Cùng số proton (cùng Z) thì cùng nguyên tố; đồng vị khác nhau ở số neutron nên số khối khác nhau.' },
    { id: 'n6', t: 'nguyen-tu', q: 'Ghép mỗi hạt hoặc đại lượng với mô tả đúng.',
      pairs: [
        ['Proton', 'Mang điện dương, nằm trong hạt nhân'],
        ['Neutron', 'Không mang điện, nằm trong hạt nhân'],
        ['Electron', 'Mang điện âm, chuyển động ở lớp vỏ'],
        ['Số khối A', 'Tổng số proton và neutron'],
      ],
      hint: 'Chỉ có một hạt nằm ngoài hạt nhân.',
      why: 'Hạt nhân gồm proton (+) và neutron (0); electron (−) ở lớp vỏ; A = Z + N.' },
    { id: 'n7', t: 'nguyen-tu', q: 'Ion $\\ce{Na+}$ (Na có Z = 11) có bao nhiêu electron?',
      ans: '10',
      hint: 'Dấu + nghĩa là nguyên tử đã mất bớt electron.',
      why: 'Nguyên tử Na có 11 electron, nhường 1 electron thành $\\ce{Na+}$ nên còn 10 electron (giống khí hiếm Ne).' },

    // ---------- Chặng 1 · Bảng tuần hoàn ----------
    { id: 'b1', t: 'bang-th', q: 'Cấu hình electron của nguyên tử Mg (Z = 12) là',
      o: ['$1s^2 2s^2 2p^6 3s^2$', '$1s^2 2s^2 2p^8$', '$1s^2 2s^2 2p^6 3s^1 3p^1$', '$1s^2 2s^2 2p^6 3p^2$'], a: 0,
      hint: 'Phân lớp 2p chứa tối đa 6 electron; điền 3s trước 3p.',
      why: 'Điền lần lượt: $1s^2$ (2), $2s^2$ (4), $2p^6$ (10), $3s^2$ (12). Phân lớp p không thể có 8 electron.' },
    { id: 'b2', t: 'bang-th', q: 'Nguyên tử có cấu hình $1s^2 2s^2 2p^6 3s^2 3p^5$ có bao nhiêu electron ở lớp ngoài cùng?',
      ans: '7',
      hint: 'Lớp ngoài cùng là lớp 3: cộng electron của 3s và 3p.',
      why: 'Lớp 3 có $3s^2 3p^5$: 2 + 5 = 7 electron. Đây là Cl (Z = 17), nhóm VIIA.' },
    { id: 'b3', t: 'bang-th', q: 'Nguyên tố chlorine có Z = 17. Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Cl thuộc chu kì 3.', true],
        ['Cl thuộc nhóm VIIA.', true],
        ['Cl là kim loại.', false],
        ['Nguyên tử Cl có xu hướng nhận thêm 1 electron để có cấu hình bền như khí hiếm.', true],
      ],
      hint: 'Viết cấu hình: $1s^2 2s^2 2p^6 3s^2 3p^5$.',
      why: '3 lớp electron nên ở chu kì 3; 7 electron lớp ngoài nên ở nhóm VIIA, là phi kim; nhận thêm 1 electron thành $\\ce{Cl-}$ có 8 electron lớp ngoài như Ar.' },
    { id: 'b4', t: 'bang-th', q: 'Trong chu kì 3 (từ Na đến Cl), đi từ trái sang phải thì',
      o: ['bán kính nguyên tử giảm dần', 'tính kim loại tăng dần', 'độ âm điện giảm dần', 'số lớp electron tăng dần'], a: 0,
      hint: 'Cùng số lớp nhưng điện tích hạt nhân tăng, hút electron mạnh hơn.',
      why: 'Trong một chu kì, số lớp electron như nhau nhưng số proton tăng nên hạt nhân hút electron chặt hơn: bán kính giảm, độ âm điện tăng, tính kim loại giảm.' },
    { id: 'b5', t: 'bang-th', q: 'Những nguyên tố nào sau đây là kim loại?',
      o: ['Na (Z = 11)', 'Mg (Z = 12)', 'Al (Z = 13)', 'S (Z = 16)', 'Cl (Z = 17)'], a: [0, 1, 2],
      hint: 'Đếm electron lớp ngoài cùng: 1–3 là kim loại.',
      why: 'Na, Mg, Al có 1, 2, 3 electron lớp ngoài nên là kim loại. S (6) và Cl (7) là phi kim.' },
    { id: 'b6', t: 'bang-th', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Nguyên tố X ở ô số 19 có cấu hình $1s^2 2s^2 2p^6 3s^2 3p^6 4s^1$, vậy X thuộc chu kì {0}, nhóm {1} và là {2}.',
      o: ['4', 'IA', 'kim loại', '3', 'VIIA', 'phi kim'], a: [0, 1, 2],
      hint: 'Lớp ngoài cùng là lớp số mấy, có mấy electron?',
      why: 'Có 4 lớp electron nên ở chu kì 4; 1 electron lớp ngoài (4s¹) nên ở nhóm IA, là kim loại (đây là potassium, K).' },
    { id: 'b7', t: 'bang-th', q: 'Trong nhóm IA, kim loại nào hoạt động mạnh nhất trong các kim loại sau?',
      o: ['Cs', 'Li', 'Na', 'K'], a: 0,
      hint: 'Trong một nhóm, càng xuống dưới bán kính càng lớn, electron ngoài cùng càng dễ mất.',
      why: 'Thứ tự từ trên xuống: Li, Na, K, Rb, Cs. Càng xuống dưới tính kim loại càng mạnh nên Cs mạnh nhất.' },

    // ---------- Chặng 1 · Liên kết hoá học ----------
    { id: 'l1', t: 'lien-ket', q: 'Liên kết trong phân tử muối ăn NaCl là',
      o: ['liên kết ion', 'liên kết cộng hoá trị không phân cực', 'liên kết cộng hoá trị phân cực', 'liên kết hydrogen'], a: 0,
      hint: 'Na là kim loại điển hình, Cl là phi kim điển hình.',
      why: 'Na nhường 1 electron thành $\\ce{Na+}$, Cl nhận electron thành $\\ce{Cl-}$; hai ion trái dấu hút nhau: liên kết ion.' },
    { id: 'l2', t: 'lien-ket', q: 'Ion $\\ce{Cl-}$ (Cl có Z = 17) có bao nhiêu electron?',
      ans: '18',
      hint: 'Dấu − nghĩa là nhận thêm electron.',
      why: 'Nguyên tử Cl có 17 electron, nhận thêm 1 thành 18 electron (giống khí hiếm Ar).' },
    { id: 'l3', t: 'lien-ket', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Trong phân tử $\\ce{H2}$, hai nguyên tử H góp chung một cặp electron.', true],
        ['Liên kết giữa O và H trong phân tử $\\ce{H2O}$ là liên kết ion.', false],
        ['Nguyên tử Na nhường 1 electron để có cấu hình electron bền như khí hiếm Ne.', true],
        ['Liên kết hydrogen giữa các phân tử nước làm nước có nhiệt độ sôi cao bất thường.', true],
      ],
      hint: 'O và H đều là phi kim.',
      why: 'Hai phi kim liên kết bằng cách góp chung electron (cộng hoá trị), nên O–H là cộng hoá trị phân cực, không phải ion. Na mất 1 e còn 10 e như Ne. Liên kết hydrogen giữ các phân tử nước với nhau nên phải đun tới 100 °C mới sôi.' },
    { id: 'l4', t: 'lien-ket', q: 'Độ âm điện của H là 2,20 và của Cl là 3,16. Tính hiệu độ âm điện $\\Delta\\chi$ trong phân tử HCl.',
      ans: '0,96', tol: 0.005,
      hint: 'Lấy số lớn trừ số nhỏ.',
      why: '$\\Delta\\chi = 3{,}16 - 2{,}20 = 0{,}96$.' },
    { id: 'l5', t: 'lien-ket', q: 'Với $\\Delta\\chi = 0{,}96$, liên kết trong phân tử HCl thuộc loại',
      o: ['cộng hoá trị phân cực', 'cộng hoá trị không phân cực', 'liên kết ion', 'liên kết kim loại'], a: 0,
      hint: '0,96 nằm trong khoảng nào: dưới 0,4, từ 0,4 đến dưới 1,7, hay từ 1,7 trở lên?',
      why: '$0{,}4 \\le 0{,}96 < 1{,}7$ nên là cộng hoá trị phân cực; cặp electron chung lệch về phía Cl.' },
    { id: 'l6', t: 'lien-ket', q: 'Ghép mỗi chất (hoặc hiện tượng) với loại liên kết đúng.',
      pairs: [
        ['NaCl', 'Liên kết ion'],
        ['$\\ce{Cl2}$', 'Cộng hoá trị không phân cực'],
        ['$\\ce{H2O}$ (giữa O và H)', 'Cộng hoá trị phân cực'],
        ['Giữa các phân tử nước với nhau', 'Liên kết hydrogen'],
      ],
      hint: 'Hai nguyên tử giống hệt nhau thì cặp electron chung nằm chính giữa.',
      why: 'Kim loại + phi kim: ion. Hai nguyên tử Cl giống nhau: không phân cực. O hút electron mạnh hơn H: phân cực. Giữa các phân tử nước là liên kết hydrogen.' },
    { id: 'l7', t: 'lien-ket', q: 'Những chất nào sau đây có liên kết ion?',
      o: ['NaCl', 'MgO', 'KF', '$\\ce{CH4}$', '$\\ce{CO2}$'], a: [0, 1, 2],
      hint: 'Tìm các chất gồm một kim loại và một phi kim.',
      why: 'NaCl, MgO, KF đều gồm kim loại điển hình và phi kim điển hình nên là hợp chất ion. $\\ce{CH4}$ và $\\ce{CO2}$ gồm toàn phi kim nên có liên kết cộng hoá trị.' },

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
