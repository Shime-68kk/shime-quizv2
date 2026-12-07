// Ôn TSA (Đánh giá tư duy Bách khoa) · phần Khoa học · Sinh học. Soạn cho Long (12/2026).
// Chủ đề chọn theo các đợt thi thật hay gặp nhất: quang hợp, vận chuyển nước & chất trong cây, tế bào và lão hoá,
// enzyme – pH (pepsin), phiên mã – dịch mã, di truyền Mendel
// (theo review đề TSA 2025 đợt 2, 3 và TSA 2026 đợt 1 của Hocmai, Dân trí, tailieuonthi).
// Mỗi phần giống một "cụm" trong đề TSA: một đoạn thông tin (ctx) rồi 5 câu nhiều dạng.
// Câu hỏi và số liệu do Shime tự soạn, không chép đề. Sửa câu thì giữ id để không mất tiến độ.
'use strict';
(window.SHIME_SUBJECTS = window.SHIME_SUBJECTS || {})['tsa-sinh'] = {
  id: 'tsa-sinh',
  name: 'Sinh học (ôn TSA)',
  short: 'TSA Sinh',
  icon: 'cell',
  term: 'Đánh giá tư duy · phần Khoa học',
  hidden: true,
  topics: [
    {
      id: 'te-bao', name: 'Tế bào, phân bào & lão hoá', icon: 'cell',
      tips: [
        'Chu kì tế bào: kì trung gian (G1 → S nhân đôi ADN → G2) rồi nguyên phân (đầu → giữa → sau → cuối).',
        'Nguyên phân: 1 tế bào → 2 tế bào con giống hệt, giữ nguyên bộ NST. Phân chia $k$ lần liên tiếp → $2^k$ tế bào.',
        'Telomere ở đầu NST ngắn dần sau mỗi lần phân chia; quá ngắn thì tế bào ngừng phân chia (lão hoá). Telomerase kéo dài telomere.',
      ],
      imagine: 'Telomere như cái đầu bịt nhựa ở dây giày: mỗi lần phân chia bị mòn đi một chút, mòn hết thì dây giày (NST) bung, tế bào nghỉ hưu.',
    },
    {
      id: 'enzyme', name: 'Enzyme & tiêu hoá', icon: 'apple',
      tips: [
        'Mỗi enzyme có pH và nhiệt độ tối ưu riêng: pepsin (dạ dày) pH ≈ 2, trypsin (ruột non) pH ≈ 8, amylase nước bọt pH ≈ 7.',
        'Enzyme không bị biến đổi sau phản ứng, dùng lại được nhiều lần.',
        'Chất ức chế cạnh tranh giống cơ chất, chiếm trung tâm hoạt động; tăng nồng độ cơ chất sẽ lấn át được nó.',
      ],
      imagine: 'Enzyme là ổ khoá, cơ chất là chìa khoá vừa khít; chất ức chế cạnh tranh là chiếc chìa giả nhét vào ổ chiếm chỗ.',
    },
    {
      id: 'quang-hop', name: 'Quang hợp', icon: 'sun',
      tips: [
        'Tổng quát: $\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$ (cần ánh sáng và diệp lục).',
        'Pha sáng ở màng thylakoid: quang phân li nước, giải phóng $\\ce{O2}$, tạo ATP và NADPH. Pha tối (Calvin) ở chất nền: cố định $\\ce{CO2}$.',
        '$\\ce{O2}$ do quang hợp thải ra có nguồn gốc từ nước, không phải từ $\\ce{CO2}$.',
      ],
      imagine: 'Lục lạp như một nhà máy hai tầng: tầng trên (thylakoid) chạy pin mặt trời và xả khí $\\ce{O2}$, tầng dưới (chất nền) lắp ráp $\\ce{CO2}$ thành đường.',
    },
    {
      id: 'van-chuyen', name: 'Vận chuyển nước & chất trong cây', icon: 'sprout',
      tips: [
        'Mạch gỗ (tế bào chết, rỗng): nước và khoáng đi từ rễ lên. Mạch rây (tế bào sống): đường, amino acid đi từ lá tới nơi dùng, dự trữ.',
        'Nước đi lên nhờ: áp suất rễ (đẩy dưới), thoát hơi nước ở lá (kéo trên), lực liên kết giữa các phân tử nước và với thành mạch.',
        'Khoanh vỏ cắt mạch rây (nằm ở vỏ), không cắt mạch gỗ: phía trên vết khoanh phình to vì chất hữu cơ bị ứ lại.',
      ],
      imagine: 'Mạch gỗ là ống hút nước một chiều đi lên, mạch rây là băng chuyền chở đường từ "bếp" (lá) xuống "kho" (củ, quả).',
    },
    {
      id: 'phan-tu', name: 'Phiên mã – dịch mã', icon: 'parts',
      tips: [
        'Phiên mã: mạch gốc ADN (3’ → 5’) làm khuôn, tổng hợp mARN 5’ → 3’ theo bổ sung A–U, T–A, G–C, C–G.',
        'Dịch mã ở ribosome: mỗi codon 3 nucleotide ứng với 1 amino acid. AUG là bộ ba mở đầu (Met); UAA, UAG, UGA là bộ ba kết thúc, không mã hoá amino acid.',
        'Mã di truyền có tính thoái hoá: nhiều codon cùng mã hoá một amino acid.',
      ],
      imagine: 'ADN là cuốn sách gốc trong thư viện (nhân), mARN là bản photo mang ra ngoài, ribosome là thợ đọc từng cụm 3 chữ để lắp chuỗi amino acid.',
    },
    {
      id: 'di-truyen', name: 'Di truyền Mendel', icon: 'divide',
      tips: [
        '$Aa \\times Aa$: kiểu gen 1 AA : 2 Aa : 1 aa, kiểu hình 3 trội : 1 lặn. Lai phân tích $Aa \\times aa$: 1 : 1.',
        'Các gen phân li độc lập: nhân xác suất của từng cặp. Ví dụ $AaBb \\times AaBb$ có $3 \\times 3 = 9$ kiểu gen, kiểu hình 9 : 3 : 3 : 1.',
        'Nhóm máu ABO: $I^A, I^B$ trội so với $I^O$; $I^A$ và $I^B$ đồng trội (nhóm AB).',
      ],
      imagine: 'Mỗi cặp gen là một đồng xu tung độc lập; xác suất cả bộ bằng tích xác suất từng đồng.',
    },
  ],
  ctx: {
    'lao-hoa': {
      title: 'Telomere và lão hoá tế bào',
      html: `<p>Người ta nuôi cấy nguyên bào sợi người và đo chiều dài telomere (tính bằng cặp nucleotide, bp) sau một số lần phân chia.</p>
<table><tr><th>Số lần phân chia</th><th>0</th><th>10</th><th>20</th><th>30</th></tr>
<tr><td>Chiều dài telomere (bp)</td><td>10 000</td><td>9 000</td><td>8 000</td><td>7 000</td></tr></table>
<p>Khi telomere ngắn tới mức tới hạn, tế bào ngừng phân chia và bước vào trạng thái lão hoá. Ở tế bào gốc, tế bào sinh dục và phần lớn tế bào ung thư, enzyme telomerase hoạt động và kéo dài lại telomere.</p>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
    pepsin: {
      title: 'Hoạt tính của hai enzyme tiêu hoá protein theo pH',
      html: `<p>Pepsin được tiết ở dạ dày, trypsin được tiết từ tuyến tuỵ đổ vào ruột non. Người ta đo hoạt tính của mỗi enzyme ở các pH khác nhau (hoạt tính lớn nhất của mỗi enzyme tính là 100%).</p>
<table><tr><th>pH</th><th>1</th><th>2</th><th>4</th><th>6</th><th>8</th><th>10</th></tr>
<tr><td>Pepsin (%)</td><td>60</td><td>100</td><td>40</td><td>5</td><td>0</td><td>0</td></tr>
<tr><td>Trypsin (%)</td><td>0</td><td>0</td><td>10</td><td>60</td><td>100</td><td>50</td></tr></table>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
    rong: {
      title: 'Thí nghiệm: rong đuôi chó dưới ánh đèn',
      html: `<p>Đặt một cành rong đuôi chó trong ống nghiệm chứa nước, chiếu đèn ở các khoảng cách khác nhau và đếm số bọt khí thoát ra từ vết cắt trong 1 phút.</p>
<table><tr><th>Khoảng cách tới đèn</th><th>10 cm</th><th>20 cm</th><th>30 cm</th><th>40 cm</th><th>Trong tối</th></tr>
<tr><td>Số bọt khí / phút</td><td>40</td><td>22</td><td>12</td><td>7</td><td>0</td></tr></table>
<p>Lặp lại ở khoảng cách 20 cm nhưng hoà thêm một ít $\\ce{NaHCO3}$ vào nước (cung cấp $\\ce{CO2}$): đếm được 35 bọt khí/phút.</p>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
    'mach-cay': {
      title: 'Ba thí nghiệm về vận chuyển trong cây',
      html: `<p><b>TN1.</b> Cắm cành cần tây vào nước pha màu đỏ. Sau 2 giờ cắt ngang cuống thấy các chấm đỏ ở bó mạch.</p>
<p><b>TN2.</b> Khoanh bỏ một vòng vỏ quanh cành cam. Sau vài tuần, mép trên vết khoanh phình to; mép dưới không phình. Lá trên cành vẫn xanh.</p>
<p><b>TN3.</b> Cân chậu cây (đã bọc kín mặt đất) trước và sau 1 giờ ở ba điều kiện:</p>
<table><tr><th>Điều kiện</th><th>Bình thường</th><th>Có quạt gió</th><th>Bôi vaseline mặt dưới lá</th></tr>
<tr><td>Nước mất đi (g)</td><td>20</td><td>32</td><td>4</td></tr></table>
<p class="src">Số liệu minh hoạ do Shime soạn.</p>`,
    },
    'ma-di-truyen': {
      title: 'Một đoạn gen và bảng mã di truyền',
      html: `<p>Mạch gốc của một đoạn gen: <b>3’ – TAC AAA CGA ACC ATT – 5’</b></p>
<table><tr><th>Codon (mARN)</th><th>Amino acid</th></tr>
<tr><td>AUG</td><td>Met (mở đầu)</td></tr><tr><td>UUU</td><td>Phe</td></tr><tr><td>GUU</td><td>Val</td></tr>
<tr><td>GCU</td><td>Ala</td></tr><tr><td>UGG</td><td>Trp</td></tr><tr><td>UAA, UAG, UGA</td><td>Kết thúc</td></tr></table>`,
    },
  },
  questions: [
    // ---------- Tế bào, lão hoá ----------
    { id: 's1', t: 'te-bao', ctx: 'lao-hoa', q: 'Theo bảng, nếu tế bào ngừng phân chia khi telomere còn 5 000 bp thì tế bào phân chia được tối đa bao nhiêu lần?',
      ans: '50',
      hint: 'Mỗi lần phân chia telomere ngắn đi bao nhiêu bp?',
      why: 'Cứ 10 lần ngắn 1 000 bp, tức 100 bp mỗi lần. Từ 10 000 xuống 5 000 bp ngắn 5 000 bp: $5000 : 100 = 50$ lần (gần đúng với "giới hạn Hayflick" khoảng 50 lần của nguyên bào sợi người).' },
    { id: 's2', t: 'te-bao', ctx: 'lao-hoa', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Theo bảng, mỗi lần phân chia telomere ngắn đi khoảng 100 cặp nucleotide.', true],
        ['Tế bào ung thư có telomerase hoạt động nên có thể phân chia gần như không giới hạn.', true],
        ['Nguyên phân tạo ra hai tế bào con có bộ nhiễm sắc thể giảm đi một nửa.', false],
        ['Ở người trưởng thành, tế bào thần kinh phân chia liên tục suốt đời.', false],
      ],
      hint: 'Giảm một nửa bộ NST là đặc điểm của kiểu phân bào nào?',
      why: '1 000 bp sau 10 lần là 100 bp mỗi lần. Telomerase giữ telomere không ngắn đi nên tế bào ung thư "bất tử". Nguyên phân giữ nguyên bộ NST (giảm phân mới giảm một nửa). Tế bào thần kinh trưởng thành hầu như không phân chia.' },
    { id: 's3', t: 'te-bao', q: 'Kéo thẻ vào chỗ trống cho đúng về chu kì tế bào.',
      drop: 'Kì trung gian gồm pha G1, {0} (nhân đôi ADN) và pha G2. Trong nguyên phân, các NST kép xếp thành một hàng trên mặt phẳng xích đạo ở {1}; hai nhiễm sắc tử tách nhau đi về hai cực ở {2}.',
      o: ['pha S', 'kì giữa', 'kì sau', 'kì đầu', 'kì cuối', 'pha M'], a: [0, 1, 2],
      hint: 'S = Synthesis (tổng hợp ADN).',
      why: 'Pha S nhân đôi ADN. Kì giữa: NST co xoắn cực đại, xếp một hàng. Kì sau: tâm động tách, mỗi nhiễm sắc tử về một cực.' },
    { id: 's4', t: 'te-bao', q: 'Một tế bào nguyên phân liên tiếp 5 lần tạo ra bao nhiêu tế bào con?',
      o: ['32', '10', '25', '64'], a: 0,
      hint: 'Mỗi lần nguyên phân, số tế bào nhân đôi.',
      why: '$2^5 = 32$ tế bào con.' },
    { id: 's5', t: 'te-bao', q: 'Những cấu trúc nào trong tế bào nhân thực có chứa ADN?',
      o: ['Nhân', 'Ti thể', 'Lục lạp', 'Ribosome', 'Bộ máy Golgi'], a: [0, 1, 2],
      hint: 'Có hai bào quan "từng là vi khuẩn" nên còn giữ ADN riêng.',
      why: 'ADN chủ yếu nằm trong nhân; ti thể và lục lạp có ADN vòng riêng (thuyết nội cộng sinh). Ribosome gồm rARN và protein, Golgi không chứa ADN.' },

    // ---------- Enzyme ----------
    { id: 's6', t: 'enzyme', ctx: 'pepsin', q: 'Ở pH = 6, enzyme nào hoạt động mạnh hơn?',
      o: ['Trypsin', 'Pepsin', 'Hai enzyme như nhau', 'Cả hai đều không hoạt động'], a: 0,
      hint: 'Đọc cột pH = 6 trong bảng.',
      why: 'Ở pH 6, trypsin đạt 60% còn pepsin chỉ 5%.' },
    { id: 's7', t: 'enzyme', ctx: 'pepsin', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Pepsin hoạt động tốt nhất trong môi trường kiềm.', false],
        ['Khi thức ăn từ dạ dày xuống ruột non, pepsin gần như ngừng hoạt động.', true],
        ['Trypsin đạt hoạt tính cực đại ở khoảng pH = 8.', true],
        ['Enzyme bị biến đổi và mất đi sau mỗi lần xúc tác.', false],
      ],
      hint: 'Pepsin đạt 100% ở pH nào?',
      why: 'Pepsin cực đại ở pH 2 (axit mạnh), về 0 ở pH 8. Ruột non có pH khoảng 8 nên pepsin ngừng, trypsin làm tiếp. Enzyme không bị tiêu hao sau phản ứng.' },
    { id: 's8', t: 'enzyme', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Enzyme liên kết với cơ chất tại {0}. Một chất có cấu trúc giống cơ chất chiếm chỗ ở vị trí này là chất ức chế {1}; tăng nồng độ {2} có thể làm giảm tác dụng của chất ức chế này.',
      o: ['trung tâm hoạt động', 'cạnh tranh', 'cơ chất', 'không cạnh tranh', 'enzyme', 'sản phẩm'], a: [0, 1, 2],
      hint: 'Hai chất "tranh nhau" cùng một chỗ ngồi.',
      why: 'Chất ức chế cạnh tranh tranh chỗ với cơ chất ở trung tâm hoạt động. Thêm nhiều cơ chất thì cơ chất có nhiều cơ hội chiếm chỗ hơn, nên tác dụng ức chế giảm.' },
    { id: 's9', t: 'enzyme', ctx: 'pepsin', q: 'Ở pH = 4, hoạt tính của pepsin gấp bao nhiêu lần hoạt tính của trypsin?',
      ans: '4',
      hint: 'Đọc hai số ở cột pH = 4 rồi chia.',
      why: 'Pepsin 40%, trypsin 10%: $40 : 10 = 4$ lần.' },
    { id: 's10', t: 'enzyme', q: 'Những yếu tố nào ảnh hưởng đến hoạt tính của enzyme?',
      o: ['Nhiệt độ', 'pH', 'Nồng độ cơ chất', 'Chất ức chế', 'Màu của ống nghiệm'], a: [0, 1, 2, 3],
      hint: 'Chỉ có một phương án không liên quan gì tới phản ứng.',
      why: 'Nhiệt độ, pH, nồng độ cơ chất, nồng độ enzyme, chất ức chế và chất hoạt hoá đều ảnh hưởng tới hoạt tính enzyme. Màu ống nghiệm thì không.' },

    // ---------- Quang hợp ----------
    { id: 's11', t: 'quang-hop', ctx: 'rong', q: 'Khí tạo thành các bọt khí trong thí nghiệm chủ yếu là',
      o: ['$\\ce{O2}$', '$\\ce{CO2}$', '$\\ce{N2}$', 'Hơi nước'], a: 0,
      hint: 'Cây chiếu sáng thải ra khí gì?',
      why: 'Khi được chiếu sáng, rong quang hợp và thải $\\ce{O2}$. Số bọt khí/phút cho biết cường độ quang hợp.' },
    { id: 's12', t: 'quang-hop', ctx: 'rong', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Trong phạm vi thí nghiệm, đèn càng gần (ánh sáng càng mạnh) thì cường độ quang hợp càng lớn.', true],
        ['Thêm $\\ce{NaHCO3}$ làm tăng số bọt khí vì cung cấp thêm $\\ce{CO2}$ cho quang hợp.', true],
        ['$\\ce{O2}$ thải ra trong quang hợp có nguồn gốc từ $\\ce{CO2}$.', false],
        ['Trong tối không có bọt khí vì lúc đó rong ngừng cả hô hấp.', false],
      ],
      hint: 'Cây có hô hấp cả ngày lẫn đêm không?',
      why: 'Số bọt giảm dần khi đèn xa ra. Ở 20 cm, thêm $\\ce{CO2}$ tăng từ 22 lên 35 bọt. $\\ce{O2}$ sinh ra từ quang phân li nước ở pha sáng. Trong tối rong vẫn hô hấp (hút $\\ce{O2}$, thải $\\ce{CO2}$), chỉ ngừng quang hợp nên không có bọt $\\ce{O2}$.' },
    { id: 's13', t: 'quang-hop', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Pha sáng diễn ra ở {0} của lục lạp, tạo ATP, NADPH và giải phóng {1}. Pha tối (chu trình Calvin) diễn ra ở {2}, cố định $\\ce{CO2}$ thành đường.',
      o: ['màng thylakoid', '$\\ce{O2}$', 'chất nền (stroma)', 'ti thể', '$\\ce{CO2}$', 'nhân tế bào'], a: [0, 1, 2],
      hint: 'Sắc tố hấp thụ ánh sáng nằm trên màng.',
      why: 'Diệp lục nằm trên màng thylakoid nên pha sáng diễn ra ở đó và giải phóng $\\ce{O2}$. Chu trình Calvin dùng ATP, NADPH để cố định $\\ce{CO2}$ trong chất nền.' },
    { id: 's14', t: 'quang-hop', q: 'Theo phương trình $\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$, khi cây tổng hợp được 18 g glucose thì giải phóng bao nhiêu gam $\\ce{O2}$? (C = 12, H = 1, O = 16)',
      ans: '19,2', tol: 0.05, unit: 'g',
      hint: 'Glucose M = 180. Tỉ lệ mol glucose : $\\ce{O2}$ = 1 : 6.',
      why: '$n_{\\text{glucose}} = 18 : 180 = 0{,}1$ mol $\\Rightarrow n_{\\ce{O2}} = 0{,}6$ mol, $m = 0{,}6 \\cdot 32 = 19{,}2$ g.' },
    { id: 's15', t: 'quang-hop', q: 'Trong giới hạn nhất định, những yếu tố nào làm tăng cường độ quang hợp?',
      o: ['Tăng cường độ ánh sáng', 'Tăng nồng độ $\\ce{CO2}$', 'Tăng nhiệt độ lên 60 °C', 'Cung cấp đủ nước', 'Chiếu riêng ánh sáng màu lục'], a: [0, 1, 3],
      hint: 'Lá có màu xanh lục vì nó làm gì với ánh sáng lục?',
      why: 'Ánh sáng, $\\ce{CO2}$ và nước là nguyên liệu, điều kiện của quang hợp. 60 °C làm enzyme biến tính. Diệp lục hấp thụ ít ánh sáng lục (phản xạ lại nên lá có màu lục), chiếu riêng màu lục cây quang hợp rất yếu.' },

    // ---------- Vận chuyển trong cây ----------
    { id: 's16', t: 'van-chuyen', ctx: 'mach-cay', q: 'Ở TN1, các chấm đỏ xuất hiện ở bó mạch cho thấy nước được vận chuyển lên chủ yếu qua',
      o: ['mạch gỗ', 'mạch rây', 'tế bào biểu bì', 'lông hút'], a: 0,
      hint: 'Dòng nào đi từ dưới lên, mang nước và khoáng?',
      why: 'Nước và muối khoáng đi từ rễ lên lá theo mạch gỗ, nên phẩm màu đỏ theo nước nhuộm đỏ mạch gỗ.' },
    { id: 's17', t: 'van-chuyen', ctx: 'mach-cay', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Ở TN2, mép trên vết khoanh phình to vì chất hữu cơ từ lá vận chuyển xuống bị ứ lại.', true],
        ['Ở TN2, khoanh vỏ làm đứt mạch gỗ nên lá trên cành héo ngay.', false],
        ['Theo TN3, gió làm tăng tốc độ thoát hơi nước.', true],
        ['Kết quả bôi vaseline ở TN3 cho thấy khí khổng tập trung nhiều ở mặt dưới lá.', true],
      ],
      hint: 'Mạch rây nằm ở phần vỏ, mạch gỗ nằm ở phần gỗ bên trong.',
      why: 'Khoanh vỏ cắt mạch rây (ở vỏ) nên đường từ lá không xuống dưới được, ứ lại làm phình mép trên. Mạch gỗ bên trong còn nguyên nên lá vẫn có nước. Có gió nước mất 32 g so với 20 g. Bịt mặt dưới lá chỉ còn mất 4 g, vậy phần lớn hơi nước thoát qua khí khổng ở mặt dưới.' },
    { id: 's18', t: 'van-chuyen', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Động lực đẩy nước từ rễ lên là {0}; động lực kéo nước ở phía trên là {1}; ngoài ra lực liên kết giữa các phân tử nước và với thành mạch giúp tạo {2} liên tục trong mạch gỗ.',
      o: ['áp suất rễ', 'sự thoát hơi nước ở lá', 'cột nước', 'quang hợp', 'hô hấp', 'mạch rây'], a: [0, 1, 2],
      hint: 'Một lực đẩy từ dưới, một lực kéo từ trên, một lực giữ cho dòng không đứt.',
      why: 'Ba động lực của dòng mạch gỗ: áp suất rễ (đẩy), thoát hơi nước ở lá (kéo, quan trọng nhất), lực liên kết giữa các phân tử nước với nhau và với thành mạch (giữ cột nước liên tục).' },
    { id: 's19', t: 'van-chuyen', ctx: 'mach-cay', q: 'Theo TN3, bôi vaseline mặt dưới lá làm lượng nước mất đi giảm bao nhiêu phần trăm so với bình thường?',
      ans: '80', tol: 0.5, unit: '%',
      hint: 'Lượng giảm chia cho lượng ban đầu.',
      why: 'Giảm $20 - 4 = 16$ g; $16 : 20 = 0{,}8 = 80\\%$.' },
    { id: 's20', t: 'van-chuyen', q: 'Những phát biểu nào đúng về dòng mạch rây?',
      o: ['Vận chuyển chủ yếu đường saccharose', 'Vận chuyển cả amino acid, hormone thực vật', 'Đi từ lá tới nơi sử dụng hoặc dự trữ (rễ, củ, quả)', 'Chủ yếu vận chuyển nước từ rễ lên lá', 'Tế bào ống rây là tế bào chết'], a: [0, 1, 2],
      hint: 'Mạch rây mang sản phẩm quang hợp; tế bào ống rây vẫn sống.',
      why: 'Dịch mạch rây chủ yếu là saccharose, kèm amino acid, hormone, đi từ lá (nơi tạo) tới nơi dùng hoặc dự trữ. Nước từ rễ lên là việc của mạch gỗ. Ống rây là tế bào sống (mạch gỗ mới là tế bào chết).' },

    // ---------- Phiên mã – dịch mã ----------
    { id: 's21', t: 'phan-tu', ctx: 'ma-di-truyen', q: 'Kéo thẻ để hoàn thành trình tự mARN được phiên mã từ đoạn mạch gốc trên.',
      drop: "5’ – {0} {1} {2} UGG UAA – 3’",
      o: ['AUG', 'UUU', 'GCU', 'UAC', 'AAA', 'CGA'], a: [0, 1, 2],
      hint: 'Bổ sung: T → A, A → U, G → C, C → G.',
      why: 'TAC → AUG, AAA → UUU, CGA → GCU, ACC → UGG, ATT → UAA.' },
    { id: 's22', t: 'phan-tu', ctx: 'ma-di-truyen', q: 'Chuỗi pôlipeptit được dịch mã từ đoạn mARN này (chưa cắt bỏ Met mở đầu) gồm bao nhiêu amino acid?',
      ans: '4',
      hint: 'Bộ ba kết thúc không mã hoá amino acid.',
      why: 'AUG – UUU – GCU – UGG – UAA cho Met – Phe – Ala – Trp; UAA là bộ ba kết thúc. Vậy có 4 amino acid.' },
    { id: 's23', t: 'phan-tu', ctx: 'ma-di-truyen', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Trong phiên mã, nucleotide A trên mạch gốc liên kết bổ sung với U của môi trường.', true],
        ['Codon UAA mã hoá một amino acid.', false],
        ['Nếu nucleotide thứ 4 trên mạch gốc (tính từ đầu 3’) đổi từ A thành C, codon thứ hai trên mARN trở thành GUU, mã hoá Val.', true],
        ['Đột biến thay thế một cặp nucleotide không phải lúc nào cũng làm thay đổi amino acid.', true],
      ],
      hint: 'Mã di truyền có tính thoái hoá.',
      why: 'A bổ sung với U trong phiên mã. UAA là bộ ba kết thúc. Đổi A thành C ở vị trí 4: bộ ba gốc AAA thành CAA, codon thành GUU, mã hoá Val thay cho Phe. Do tính thoái hoá, một số thay thế vẫn cho cùng amino acid (đột biến câm).' },
    { id: 's24', t: 'phan-tu', q: 'Bộ ba mở đầu trên mARN là',
      o: ['AUG', 'UAA', 'UAG', 'AUA'], a: 0,
      hint: 'Nó mã hoá Met.',
      why: 'AUG vừa là tín hiệu mở đầu vừa mã hoá Met (ở sinh vật nhân thực). UAA, UAG, UGA là bộ ba kết thúc.' },
    { id: 's25', t: 'phan-tu', q: 'Những thành phần nào trực tiếp tham gia quá trình dịch mã?',
      o: ['mARN', 'tARN', 'Ribosome', 'Enzyme ADN polymerase', 'Mạch gốc ADN'], a: [0, 1, 2],
      hint: 'Dịch mã diễn ra ở tế bào chất, ADN nằm trong nhân.',
      why: 'mARN làm khuôn, tARN mang amino acid tới, ribosome là nơi lắp ráp. ADN polymerase dùng cho nhân đôi ADN; mạch gốc ADN dùng cho phiên mã.' },

    // ---------- Di truyền Mendel ----------
    { id: 's26', t: 'di-truyen', q: 'Phép lai phân tích $Aa \\times aa$ (A trội hoàn toàn) cho tỉ lệ kiểu hình ở đời con là',
      o: ['1 trội : 1 lặn', '3 trội : 1 lặn', '1 : 2 : 1', '100% trội'], a: 0,
      hint: 'Cây $aa$ chỉ cho một loại giao tử.',
      why: '$Aa$ cho giao tử A và a với tỉ lệ bằng nhau, $aa$ chỉ cho a. Đời con 1 Aa : 1 aa, tức 1 trội : 1 lặn.' },
    { id: 's27', t: 'di-truyen', q: 'Phép lai $AaBbDd \\times AaBbDd$, các gen phân li độc lập, trội hoàn toàn. Tỉ lệ đời con mang cả ba tính trạng trội là bao nhiêu? (ghi phân số hoặc số thập phân làm tròn 2 chữ số)',
      ans: '27/64', tol: 0.005,
      hint: 'Mỗi cặp $Aa \\times Aa$ cho $\\frac{3}{4}$ trội. Ba cặp độc lập thì nhân lại.',
      why: '$\\left(\\dfrac{3}{4}\\right)^3 = \\dfrac{27}{64} \\approx 0{,}42$.' },
    { id: 's28', t: 'di-truyen', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Lai phân tích dùng để xác định kiểu gen của cá thể mang tính trạng trội.', true],
        ['Cây $AaBb$ tự thụ phấn, các gen phân li độc lập, trội hoàn toàn, cho tỉ lệ kiểu hình 9 : 3 : 3 : 1.', true],
        ['Phép lai $Aa \\times Aa$ cho đời con 2 loại kiểu gen.', false],
        ['Ở người, bố truyền nhiễm sắc thể X của mình cho con trai.', false],
      ],
      hint: 'Con trai nhận Y từ bố hay X từ bố?',
      why: 'Lai với cá thể lặn sẽ lộ ra kiểu gen của cá thể trội. $AaBb$ tự thụ cho 9 : 3 : 3 : 1. $Aa \\times Aa$ cho 3 kiểu gen AA, Aa, aa. Con trai nhận Y từ bố, X từ mẹ.' },
    { id: 's29', t: 'di-truyen', q: 'Bố nhóm máu A có kiểu gen $I^AI^O$, mẹ nhóm máu B có kiểu gen $I^BI^O$. Con của họ có thể có những nhóm máu nào?',
      o: ['A', 'B', 'AB', 'O'], a: [0, 1, 2, 3],
      hint: 'Kẻ bảng 2 × 2 giao tử của bố và mẹ.',
      why: 'Bố cho $I^A$ hoặc $I^O$, mẹ cho $I^B$ hoặc $I^O$: $I^AI^B$ (AB), $I^AI^O$ (A), $I^BI^O$ (B), $I^OI^O$ (O). Cả 4 nhóm máu đều có thể.' },
    { id: 's30', t: 'di-truyen', q: 'Kéo thẻ vào chỗ trống cho đúng (đỏ trội hoàn toàn so với trắng).',
      drop: 'Ở đậu Hà Lan, P thuần chủng hoa đỏ × hoa trắng, F1 toàn {0}. Cho F1 tự thụ phấn, F2 phân li theo tỉ lệ {1}. Trong số cây hoa đỏ ở F2, cây thuần chủng chiếm tỉ lệ {2}.',
      o: ['hoa đỏ', '3 đỏ : 1 trắng', '1/3', 'hoa hồng', '1 : 2 : 1', '1/4'], a: [0, 1, 2],
      hint: 'Trong 3 phần hoa đỏ (1 AA + 2 Aa), phần nào thuần chủng?',
      why: 'F1 Aa toàn hoa đỏ. F2: 1 AA : 2 Aa : 1 aa, tức 3 đỏ : 1 trắng. Trong 3 phần hoa đỏ chỉ có 1 phần AA thuần chủng, chiếm 1/3.' },
  ],
};
