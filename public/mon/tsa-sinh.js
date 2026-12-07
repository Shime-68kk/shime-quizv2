// Sinh học · lộ trình TSA (Đánh giá tư duy Bách khoa). Soạn cho Long (12/2026), học sinh lớp 10 chưa vững nền.
// Lộ trình 4 chặng, mở lần lượt (path: true): nền lớp 10 HK1 → lớp 10 HK2 → lớp 11 → luyện cụm đề TSA.
// Mỗi phần có bài học ngắn (lesson) trước khi làm câu.
// Chủ đề chọn theo các đợt thi thật hay gặp nhất: quang hợp, vận chuyển nước & chất trong cây, tế bào và lão hoá,
// enzyme – pH (pepsin), phiên mã – dịch mã, di truyền Mendel
// (theo review đề TSA 2025 đợt 2, 3 và TSA 2026 đợt 1 của Hocmai, Dân trí, tailieuonthi).
// Mỗi phần giống một "cụm" trong đề TSA: một đoạn thông tin (ctx) rồi 5 câu nhiều dạng.
// Câu hỏi và số liệu do Shime tự soạn, không chép đề. Sửa câu thì giữ id để không mất tiến độ.
'use strict';
(window.SHIME_SUBJECTS = window.SHIME_SUBJECTS || {})['tsa-sinh'] = {
  id: 'tsa-sinh',
  name: 'Sinh học · lộ trình TSA',
  short: 'TSA Sinh',
  icon: 'cell',
  term: 'Từ nền lớp 10 đến đề Đánh giá tư duy',
  hidden: true,
  // Lộ trình: các phần mở lần lượt (xem unlocked() trong app.js).
  path: true,
  topics: [
    {
      id: 'hoa-sinh', stage: 'Chặng 1 · Nền tảng (lớp 10, học kì 1)', name: 'Thành phần hoá học của tế bào', icon: 'flask',
      lesson: `<h3>Các nguyên tố</h3><p>Chất sống chủ yếu gồm C, H, O, N. <b>Nguyên tố đại lượng</b> (C, H, O, N, P, S, K, Ca, Mg…) chiếm từ 0,01% khối lượng chất sống trở lên; <b>nguyên tố vi lượng</b> (Fe, Cu, Zn, I, Mo…) chiếm ít hơn nhưng vẫn không thể thiếu. Ví dụ thiếu iodine gây bướu cổ. Carbon tạo "bộ khung" cho mọi phân tử hữu cơ.</p>
<h3>Nước</h3><p>Phân tử nước phân cực, các phân tử nước hút nhau bằng liên kết hydrogen. Nhờ vậy nước là dung môi hoà tan nhiều chất, là môi trường của các phản ứng và giúp điều hoà nhiệt độ cơ thể.</p>
<h3>Bốn nhóm phân tử lớn</h3><table><tr><th>Nhóm</th><th>Đơn phân</th><th>Vai trò chính</th></tr><tr><td>Carbohydrate (đường, tinh bột, cellulose)</td><td>đường đơn, ví dụ glucose</td><td>năng lượng, cấu trúc (cellulose ở thành tế bào thực vật)</td></tr><tr><td>Lipid (mỡ, phospholipid, steroid)</td><td>không có đơn phân chung; mỡ gồm glycerol và acid béo</td><td>dự trữ năng lượng, cấu tạo màng, hormone</td></tr><tr><td>Protein</td><td>amino acid (20 loại)</td><td>enzyme, cấu trúc, vận chuyển, kháng thể, hormone</td></tr><tr><td>Nucleic acid (DNA, RNA)</td><td>nucleotide</td><td>lưu giữ và truyền thông tin di truyền</td></tr></table>
<h3>DNA và RNA</h3><p>Mỗi nucleotide gồm đường, nhóm phosphate và một base. DNA có hai mạch, base A, T, G, C, đường deoxyribose; hai mạch bắt cặp bổ sung <b>A – T, G – C</b>. RNA thường một mạch, đường ribose, dùng <b>U thay cho T</b>.</p>
<div class="vd"><b>Ví dụ.</b> DNA có A = 20% thì T = 20% (vì A bắt cặp T), còn lại G + C = 60% nên G = C = 30%.</div>`,
      tips: [
        'Protein ← amino acid; tinh bột, cellulose ← glucose; DNA, RNA ← nucleotide; mỡ ← glycerol + acid béo.',
        'DNA: A – T, G – C, nên A = T và G = C; A + G = 50%. RNA dùng U thay T.',
        'Protein bị biến tính (mất chức năng) khi gặp nhiệt độ cao hoặc pH quá mức.',
      ],
      imagine: 'Tế bào như một ngôi nhà xếp bằng đồ chơi lắp ghép: mỗi nhóm phân tử lớn là một bộ đồ chơi, ghép từ một loại mảnh nhỏ (đơn phân) lặp lại nhiều lần.',
    },
    {
      id: 'cau-truc', stage: 'Chặng 1 · Nền tảng (lớp 10, học kì 1)', name: 'Cấu trúc tế bào', icon: 'lens',
      lesson: `<h3>Hai kiểu tế bào</h3><table><tr><th></th><th>Nhân sơ (vi khuẩn)</th><th>Nhân thực (thực vật, động vật, nấm)</th></tr><tr><td>Màng nhân</td><td>chưa có, DNA nằm ở vùng nhân</td><td>có nhân hoàn chỉnh</td></tr><tr><td>Bào quan có màng</td><td>không có</td><td>có (ty thể, lưới nội chất, Golgi…)</td></tr><tr><td>Ribosome</td><td>có</td><td>có</td></tr><tr><td>Kích thước</td><td>rất nhỏ (1–5 µm)</td><td>lớn hơn nhiều</td></tr></table>
<p>Tế bào nhỏ có tỉ lệ diện tích bề mặt / thể tích (S/V) lớn nên trao đổi chất nhanh, sinh sản nhanh.</p>
<h3>Các bào quan chính</h3><ul><li><b>Nhân</b>: chứa DNA, điều khiển hoạt động tế bào.</li><li><b>Ribosome</b>: tổng hợp protein.</li><li><b>Lưới nội chất hạt</b>: tổng hợp protein để tiết ra; <b>lưới nội chất trơn</b>: tổng hợp lipid, khử độc.</li><li><b>Bộ máy Golgi</b>: sửa đổi, đóng gói, phân phối sản phẩm.</li><li><b>Ty thể</b>: hô hấp tế bào, tạo ATP.</li><li><b>Lục lạp</b> (chỉ ở thực vật): quang hợp.</li><li><b>Lysosome</b>: tiêu hoá nội bào.</li></ul>
<h3>Thực vật khác động vật</h3><p>Tế bào thực vật có thêm thành cellulose, lục lạp và không bào trung tâm lớn.</p>
<h3>Nhuộm Gram vi khuẩn</h3><div class="vd">Gram dương: thành peptidoglycan dày, giữ thuốc nhuộm, bắt màu <b>tím</b>. Gram âm: thành mỏng có thêm màng ngoài, bị tẩy màu tím rồi bắt màu <b>đỏ</b>.</div>`,
      tips: [
        'Nhân sơ: chưa có màng nhân, không có bào quan có màng, chỉ có ribosome.',
        'Ty thể tạo ATP, lục lạp quang hợp, ribosome làm protein, Golgi đóng gói.',
        'Gram dương: thành dày, màu tím. Gram âm: thành mỏng + màng ngoài, màu đỏ.',
      ],
      imagine: 'Tế bào như một nhà máy: nhân là phòng giám đốc giữ bản vẽ (DNA), ribosome là công nhân lắp ráp, Golgi là bộ phận đóng gói, ty thể là trạm phát điện.',
    },
    {
      id: 'mang', stage: 'Chặng 1 · Nền tảng (lớp 10, học kì 1)', name: 'Trao đổi chất qua màng', icon: 'wind',
      lesson: `<h3>Màng sinh chất</h3><p>Gồm lớp kép phospholipid với các phân tử protein xen giữa (mô hình khảm động). Màng <b>bán thấm</b>: chất nhỏ, không phân cực (như $\\ce{O2}$, $\\ce{CO2}$) qua dễ; ion và chất lớn cần protein giúp.</p>
<h3>Vận chuyển thụ động: không tốn ATP</h3><p>Chất đi từ nơi nồng độ <b>cao</b> đến nơi nồng độ <b>thấp</b> (xuôi chiều gradient).</p><ul><li>Khuếch tán đơn giản qua lớp phospholipid: $\\ce{O2}$, $\\ce{CO2}$.</li><li>Khuếch tán qua kênh protein: ion, glucose.</li><li>Thẩm thấu: nước đi qua kênh aquaporin, từ nơi ít chất tan sang nơi nhiều chất tan.</li></ul>
<h3>Ba loại môi trường</h3><table><tr><th>Môi trường</th><th>So với trong tế bào</th><th>Kết quả</th></tr><tr><td>Ưu trương</td><td>nhiều chất tan hơn</td><td>tế bào mất nước, co lại</td></tr><tr><td>Đẳng trương</td><td>bằng nhau</td><td>không đổi</td></tr><tr><td>Nhược trương</td><td>ít chất tan hơn (ví dụ nước cất)</td><td>tế bào hút nước, trương lên; hồng cầu có thể vỡ</td></tr></table>
<div class="vd"><b>Đời sống.</b> Rau muống ngâm nước muối mặn sẽ héo vì nước muối là môi trường ưu trương. Truyền dịch phải dùng nước muối sinh lí 0,9% (đẳng trương) để hồng cầu không bị vỡ hay teo.</div>
<h3>Vận chuyển chủ động: tốn ATP</h3><p>Chất đi <b>ngược</b> chiều nồng độ nhờ "bơm" protein, ví dụ bơm $\\ce{Na+}$–$\\ce{K+}$. Chất quá lớn thì tế bào nhập bào (bọc lấy đưa vào) hoặc xuất bào (đẩy ra), cũng tốn ATP.</p>`,
      tips: [
        'Thụ động: xuôi chiều nồng độ, không tốn ATP. Chủ động: ngược chiều, tốn ATP.',
        'Nước đi về phía có nhiều chất tan hơn.',
        'Ưu trương: tế bào mất nước; nhược trương: tế bào hút nước; đẳng trương: không đổi.',
      ],
      imagine: 'Khuếch tán như dòng người tự đi từ phòng đông ra phòng vắng; vận chuyển chủ động như đẩy xe lên dốc, phải tốn sức (ATP).',
    },
    {
      id: 'enzyme', stage: 'Chặng 2 · Lớp 10, học kì 2', name: 'Enzyme & tiêu hoá', icon: 'apple',
      lesson: `<h3>Enzyme là gì?</h3><p>Chất xúc tác sinh học, phần lớn là protein: làm phản ứng trong tế bào nhanh hơn hàng triệu lần mà không bị biến đổi sau phản ứng.</p>
<h3>Cơ chế</h3><p>Mỗi enzyme có một <b>trung tâm hoạt động</b> khớp với cơ chất riêng của nó, giống ổ khoá với chìa khoá.</p><div class="vd">enzyme + cơ chất → phức hợp enzyme – cơ chất → enzyme + sản phẩm</div>
<h3>Các yếu tố ảnh hưởng</h3><ul><li><b>Nhiệt độ</b>: tăng dần thì enzyme hoạt động mạnh lên tới nhiệt độ tối ưu (ở người khoảng 37 °C); quá cao thì protein biến tính, enzyme mất hoạt tính.</li><li><b>pH</b>: mỗi enzyme có pH tối ưu riêng.</li><li><b>Nồng độ cơ chất, nồng độ enzyme</b>: tăng thì tốc độ tăng, đến lúc bão hoà.</li><li><b>Chất ức chế</b>: cạnh tranh (giống cơ chất, chiếm trung tâm hoạt động) hoặc không cạnh tranh (gắn chỗ khác làm biến dạng enzyme).</li></ul>
<h3>Enzyme tiêu hoá ở người</h3><table><tr><th>Enzyme</th><th>Ở đâu</th><th>pH tối ưu</th><th>Phân giải</th></tr><tr><td>Amylase</td><td>nước bọt</td><td>≈ 7</td><td>tinh bột</td></tr><tr><td>Pepsin</td><td>dạ dày</td><td>≈ 2</td><td>protein</td></tr><tr><td>Trypsin, lipase</td><td>ruột non</td><td>≈ 8</td><td>protein, lipid</td></tr></table>
<div class="vd"><b>Vì sao?</b> Xuống ruột non, pepsin gặp môi trường kiềm nên gần như ngừng hoạt động.</div>`,
      tips: [
        'Mỗi enzyme có pH và nhiệt độ tối ưu riêng: pepsin (dạ dày) pH ≈ 2, trypsin (ruột non) pH ≈ 8, amylase nước bọt pH ≈ 7.',
        'Enzyme không bị biến đổi sau phản ứng, dùng lại được nhiều lần.',
        'Chất ức chế cạnh tranh giống cơ chất, chiếm trung tâm hoạt động; tăng nồng độ cơ chất sẽ lấn át được nó.',
      ],
      imagine: 'Enzyme là ổ khoá, cơ chất là chìa khoá vừa khít; chất ức chế cạnh tranh là chiếc chìa giả nhét vào ổ chiếm chỗ.',
    },
    {
      id: 'te-bao', stage: 'Chặng 2 · Lớp 10, học kì 2', name: 'Tế bào, phân bào & lão hoá', icon: 'cell',
      lesson: `<h3>Chu kì tế bào</h3><p>Gồm <b>kì trung gian</b> (dài nhất: G1 tế bào lớn lên → S nhân đôi DNA và NST → G2 chuẩn bị phân chia) và <b>quá trình nguyên phân</b>.</p>
<h3>Nguyên phân: 4 kì</h3><ul><li><b>Kì đầu</b>: NST kép co xoắn, màng nhân biến mất, thoi phân bào xuất hiện.</li><li><b>Kì giữa</b>: NST kép co xoắn cực đại, xếp một hàng ở mặt phẳng xích đạo.</li><li><b>Kì sau</b>: hai nhiễm sắc tử tách nhau, đi về hai cực.</li><li><b>Kì cuối</b>: màng nhân hình thành lại, tế bào chất phân chia.</li></ul>
<p>Kết quả: 1 tế bào (2n) tạo 2 tế bào con giống hệt nhau (2n). Dùng để lớn lên, tái tạo vết thương.</p>
<div class="vd"><b>Ví dụ.</b> 1 tế bào nguyên phân 3 lần liên tiếp tạo $2^3 = 8$ tế bào con.</div>
<h3>Giảm phân</h3><p>Xảy ra ở tế bào sinh giao tử: 1 tế bào (2n) qua 2 lần phân bào tạo 4 tế bào con (n), mỗi tế bào chỉ còn một nửa bộ NST.</p>
<h3>Ung thư và lão hoá</h3><p>Ung thư: tế bào mất kiểm soát chu kì, phân chia không ngừng. Lão hoá: đầu mút NST (telomere) ngắn dần sau mỗi lần phân chia, quá ngắn thì tế bào ngừng phân chia.</p>`,
      tips: [
        'Chu kì tế bào: kì trung gian (G1 → S nhân đôi DNA → G2) rồi nguyên phân (đầu → giữa → sau → cuối).',
        'Nguyên phân: 1 tế bào → 2 tế bào con giống hệt, giữ nguyên bộ NST. Phân chia $k$ lần liên tiếp → $2^k$ tế bào.',
        'Telomere ở đầu NST ngắn dần sau mỗi lần phân chia; quá ngắn thì tế bào ngừng phân chia (lão hoá). Telomerase kéo dài telomere.',
      ],
      imagine: 'Telomere như cái đầu bịt nhựa ở dây giày: mỗi lần phân chia bị mòn đi một chút, mòn hết thì dây giày (NST) bung, tế bào nghỉ hưu.',
    },
    {
      id: 'quang-hop', stage: 'Chặng 3 · Lớp 11', name: 'Quang hợp', icon: 'sun',
      lesson: `<h3>Phương trình tổng quát</h3><div class="vd">$\\ce{6CO2 + 6H2O}$<br>$\\ce{{}->[\\text{ánh sáng}][\\text{diệp lục}] C6H12O6 + 6O2}$</div>
<p>Quang hợp biến năng lượng ánh sáng thành năng lượng hoá học trong đường, đồng thời thải $\\ce{O2}$ cho cả sinh giới.</p>
<h3>Hai pha</h3><table><tr><th></th><th>Pha sáng</th><th>Pha tối (chu trình Calvin)</th></tr><tr><td>Nơi xảy ra</td><td>màng thylakoid</td><td>chất nền lục lạp (stroma)</td></tr><tr><td>Cần</td><td>ánh sáng, nước</td><td>$\\ce{CO2}$, ATP, NADPH</td></tr><tr><td>Tạo ra</td><td>$\\ce{O2}$, ATP, NADPH</td><td>đường</td></tr></table>
<p>$\\ce{O2}$ thải ra đến từ quá trình quang phân li <b>nước</b>.</p>
<h3>Các yếu tố ảnh hưởng</h3><ul><li><b>Ánh sáng</b>: cường độ tăng thì quang hợp tăng đến điểm bão hoà ánh sáng. Ở điểm bù ánh sáng, quang hợp bằng hô hấp.</li><li><b>Nồng độ $\\ce{CO2}$</b>: tương tự, có điểm bù và điểm bão hoà.</li><li><b>Nhiệt độ, nước</b>: thiếu nước thì khí khổng đóng, $\\ce{CO2}$ không vào được.</li></ul>
<div class="vd"><b>Tính nhanh.</b> Cứ 6 mol $\\ce{CO2}$ được cố định thì tạo 1 mol glucose và thải 6 mol $\\ce{O2}$.</div>`,
      tips: [
        'Tổng quát: 6 $\\ce{CO2}$ + 6 $\\ce{H2O}$ → glucose $\\ce{C6H12O6}$ + 6 $\\ce{O2}$, cần ánh sáng và diệp lục.',
        'Pha sáng ở màng thylakoid: quang phân li nước, giải phóng $\\ce{O2}$, tạo ATP và NADPH. Pha tối (Calvin) ở chất nền: cố định $\\ce{CO2}$.',
        '$\\ce{O2}$ do quang hợp thải ra có nguồn gốc từ nước, không phải từ $\\ce{CO2}$.',
      ],
      imagine: 'Lục lạp như một nhà máy hai tầng: tầng trên (thylakoid) chạy pin mặt trời và xả khí $\\ce{O2}$, tầng dưới (chất nền) lắp ráp $\\ce{CO2}$ thành đường.',
    },
    {
      id: 'van-chuyen', stage: 'Chặng 3 · Lớp 11', name: 'Vận chuyển nước & chất trong cây', icon: 'sprout',
      lesson: `<h3>Rễ hút nước</h3><p>Lông hút ở rễ hút nước bằng thẩm thấu, vì dịch tế bào lông hút đậm đặc hơn dung dịch đất. Đất mặn (quá nhiều muối) làm cây khó hút nước, có thể héo.</p>
<h3>Hai dòng vận chuyển</h3><table><tr><th></th><th>Mạch gỗ (xylem)</th><th>Mạch rây (phloem)</th></tr><tr><td>Tế bào</td><td>chết, rỗng, thành dày</td><td>sống</td></tr><tr><td>Chở gì</td><td>nước, ion khoáng</td><td>đường (saccharose), amino acid</td></tr><tr><td>Hướng</td><td>từ rễ lên lá</td><td>từ lá đến nơi sử dụng, dự trữ</td></tr></table>
<h3>Động lực đưa nước lên cao</h3><ul><li><b>Lực kéo</b> do thoát hơi nước ở lá (quan trọng nhất).</li><li><b>Lực đẩy</b> do áp suất rễ (thấy rõ ở hiện tượng ứ giọt, rỉ nhựa).</li><li><b>Lực liên kết</b> giữa các phân tử nước và với thành mạch, giữ cột nước không đứt.</li></ul>
<h3>Thoát hơi nước</h3><p>Chủ yếu qua khí khổng ở mặt lá. Vai trò: tạo lực kéo nước, hạ nhiệt cho lá, mở khí khổng cho $\\ce{CO2}$ vào.</p>
<div class="vd"><b>Thí nghiệm khoanh vỏ.</b> Bóc một vòng vỏ thân (cắt mạch rây, mạch gỗ còn nguyên): lá vẫn tươi, nhưng phía trên vết khoanh phình to vì đường từ lá xuống bị ứ lại.</div>`,
      tips: [
        'Mạch gỗ (tế bào chết, rỗng): nước và khoáng đi từ rễ lên. Mạch rây (tế bào sống): đường, amino acid đi từ lá tới nơi dùng, dự trữ.',
        'Nước đi lên nhờ: áp suất rễ (đẩy dưới), thoát hơi nước ở lá (kéo trên), lực liên kết giữa các phân tử nước và với thành mạch.',
        'Khoanh vỏ cắt mạch rây (nằm ở vỏ), không cắt mạch gỗ: phía trên vết khoanh phình to vì chất hữu cơ bị ứ lại.',
      ],
      imagine: 'Mạch gỗ là ống hút nước một chiều đi lên, mạch rây là băng chuyền chở đường từ "bếp" (lá) xuống "kho" (củ, quả).',
    },
    {
      id: 'phan-tu', stage: 'Chặng 4 · Luyện cụm đề TSA', name: 'Phiên mã – dịch mã', icon: 'parts',
      lesson: `<p><i>Phần này thuộc lớp 12, nhưng đề TSA luôn cho sẵn thông tin cần dùng (thường có bảng mã di truyền).</i></p>
<h3>Luồng thông tin di truyền</h3><div class="vd">DNA → (phiên mã) → mRNA → (dịch mã) → protein</div>
<h3>Phiên mã</h3><p>Diễn ra trong nhân. Enzyme RNA polymerase đọc <b>mạch gốc</b> của gen theo chiều 3’ → 5’, tổng hợp mRNA theo chiều 5’ → 3’ với nguyên tắc bổ sung:</p><table><tr><th>Mạch gốc DNA</th><td>A</td><td>T</td><td>G</td><td>C</td></tr><tr><th>mRNA</th><td>U</td><td>A</td><td>C</td><td>G</td></tr></table>
<div class="vd"><b>Ví dụ.</b> Mạch gốc 3’ TAC GGA ATT 5’ cho mRNA 5’ AUG CCU UAA 3’.</div>
<h3>Dịch mã</h3><p>Ở ribosome, mỗi bộ ba (codon) trên mRNA ứng với 1 amino acid. AUG là bộ ba mở đầu (Met). UAA, UAG, UGA là bộ ba kết thúc, không mã hoá amino acid.</p>
<div class="vd">mRNA ở ví dụ trên: AUG (Met), CCU (Pro), UAA (dừng), nên chuỗi có 2 amino acid. Một mRNA có $k$ codon (tính cả bộ ba kết thúc) tạo chuỗi $k - 1$ amino acid.</div>`,
      tips: [
        'Phiên mã: mạch gốc DNA (3’ → 5’) làm khuôn, tổng hợp mRNA 5’ → 3’ theo bổ sung A–U, T–A, G–C, C–G.',
        'Dịch mã ở ribosome: mỗi codon 3 nucleotide ứng với 1 amino acid. AUG là bộ ba mở đầu (Met); UAA, UAG, UGA là bộ ba kết thúc, không mã hoá amino acid.',
        'Mã di truyền có tính thoái hoá: nhiều codon cùng mã hoá một amino acid.',
      ],
      imagine: 'DNA là cuốn sách gốc trong thư viện (nhân), mRNA là bản photo mang ra ngoài, ribosome là thợ đọc từng cụm 3 chữ để lắp chuỗi amino acid.',
    },
    {
      id: 'di-truyen', stage: 'Chặng 4 · Luyện cụm đề TSA', name: 'Di truyền Mendel', icon: 'divide',
      lesson: `<p><i>Phần này học kĩ ở lớp 12; ở đây chỉ cần các ý cơ bản.</i></p>
<h3>Từ khoá</h3><ul><li><b>Gen</b> quy định một tính trạng; mỗi gen có các phiên bản gọi là <b>allele</b> (A trội, a lặn).</li><li><b>Kiểu gen</b>: AA, Aa (dị hợp), aa. <b>Kiểu hình</b>: tính trạng biểu hiện ra ngoài.</li><li>AA và Aa cùng kiểu hình trội; chỉ aa mới biểu hiện lặn.</li></ul>
<h3>Phép lai một cặp tính trạng</h3><p>Mỗi bố mẹ cho mỗi con một allele. Lập bảng (khung Punnett):</p><table><tr><th>$Aa \\times Aa$</th><th>A</th><th>a</th></tr><tr><th>A</th><td>AA</td><td>Aa</td></tr><tr><th>a</th><td>Aa</td><td>aa</td></tr></table>
<p>Kiểu gen 1 AA : 2 Aa : 1 aa, kiểu hình 3 trội : 1 lặn.</p>
<h3>Nhiều cặp gen phân li độc lập</h3><p>Tính riêng từng cặp rồi nhân lại.</p><div class="vd"><b>Ví dụ.</b> $AaBb \\times AaBb$: tỉ lệ con aabb = $\\dfrac{1}{4} \\cdot \\dfrac{1}{4} = \\dfrac{1}{16}$.</div>`,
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
<table><tr><th>Codon (mRNA)</th><th>Amino acid</th></tr>
<tr><td>AUG</td><td>Met (mở đầu)</td></tr><tr><td>UUU</td><td>Phe</td></tr><tr><td>GUU</td><td>Val</td></tr>
<tr><td>GCU</td><td>Ala</td></tr><tr><td>UGG</td><td>Trp</td></tr><tr><td>UAA, UAG, UGA</td><td>Kết thúc</td></tr></table>`,
    },
  },
  questions: [
    // ---------- Chặng 1 · Thành phần hoá học ----------
    { id: 'hs1', t: 'hoa-sinh', q: 'Đơn phân cấu tạo nên protein là',
      o: ['amino acid', 'glucose', 'nucleotide', 'acid béo'], a: 0,
      hint: 'Có 20 loại đơn phân này.',
      why: 'Protein là chuỗi các amino acid nối nhau bằng liên kết peptide. Glucose là đơn phân của tinh bột, nucleotide của DNA/RNA.' },
    { id: 'hs2', t: 'hoa-sinh', q: 'Ghép mỗi chất với đơn phân (hoặc thành phần) cấu tạo nên nó.',
      pairs: [
        ['Protein', 'Amino acid'],
        ['Tinh bột', 'Glucose'],
        ['DNA', 'Nucleotide'],
        ['Mỡ (chất béo)', 'Glycerol và acid béo'],
      ],
      hint: 'Tinh bột là một loại carbohydrate.',
      why: 'Protein ← amino acid; tinh bột (và cellulose) ← glucose; DNA, RNA ← nucleotide; chất béo gồm 1 glycerol và 3 acid béo.' },
    { id: 'hs3', t: 'hoa-sinh', q: 'Mỗi phát biểu sau về nước trong tế bào đúng hay sai?',
      tf: [
        ['Phân tử nước có tính phân cực.', true],
        ['Các phân tử nước liên kết với nhau bằng liên kết hydrogen.', true],
        ['Nước hoà tan tốt mọi loại lipid.', false],
        ['Nước giúp điều hoà nhiệt độ của cơ thể.', true],
      ],
      hint: 'Dầu ăn có tan trong nước không?',
      why: 'Nước phân cực nên hoà tan tốt chất phân cực (muối, đường) nhưng không hoà tan lipid. Liên kết hydrogen giúp nước hấp thụ nhiều nhiệt, ổn định nhiệt độ cơ thể.' },
    { id: 'hs4', t: 'hoa-sinh', q: 'Những chất nào sau đây là carbohydrate?',
      o: ['Glucose', 'Tinh bột', 'Cellulose', 'Cholesterol', 'Insulin'], a: [0, 1, 2],
      hint: 'Carbohydrate là nhóm đường và các chất do đường ghép thành.',
      why: 'Glucose (đường đơn), tinh bột và cellulose (đường đa) là carbohydrate. Cholesterol là lipid (steroid), insulin là hormone bản chất protein.' },
    { id: 'hs5', t: 'hoa-sinh', q: 'Nguyên tố nào sau đây là nguyên tố vi lượng? (thiếu nó dễ gây bướu cổ)',
      o: ['Iodine (I)', 'Carbon (C)', 'Nitrogen (N)', 'Oxygen (O)'], a: 0,
      hint: 'C, H, O, N chiếm phần lớn khối lượng chất sống.',
      why: 'Iodine cần rất ít (vi lượng) nhưng thiếu sẽ gây bướu cổ vì tuyến giáp cần iodine tạo hormone. C, N, O là nguyên tố đại lượng.' },
    { id: 'hs6', t: 'hoa-sinh', q: 'Một phân tử DNA có số nucleotide loại A chiếm 20% tổng số nucleotide. Loại G chiếm bao nhiêu phần trăm?',
      ans: '30', unit: '%',
      hint: 'A bắt cặp với T nên A = T; G = C.',
      why: 'A = T = 20% nên A + T = 40%; G + C = 60%, mà G = C nên G = 30%.' },
    { id: 'hs7', t: 'hoa-sinh', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Hai mạch DNA bắt cặp bổ sung: A với {0}, G với {1}. Trong RNA, base {2} thay cho T.',
      o: ['T', 'C', 'U', 'G'], a: [0, 1, 2],
      hint: 'RNA không có T.',
      why: 'Nguyên tắc bổ sung: A – T, G – C. RNA dùng uracil (U) thay thymine (T), nên trong RNA A bắt cặp với U.' },

    // ---------- Chặng 1 · Cấu trúc tế bào ----------
    { id: 'ct1', t: 'cau-truc', q: 'Bào quan nào là nơi hô hấp tế bào, tạo ra phần lớn ATP?',
      o: ['Ty thể', 'Lục lạp', 'Ribosome', 'Bộ máy Golgi'], a: 0,
      hint: 'Được gọi là "nhà máy điện" của tế bào.',
      why: 'Ty thể phân giải chất hữu cơ, tạo ATP. Lục lạp quang hợp, ribosome tổng hợp protein, Golgi đóng gói.' },
    { id: 'ct2', t: 'cau-truc', q: 'Ghép mỗi bào quan với chức năng chính của nó.',
      pairs: [
        ['Ribosome', 'Tổng hợp protein'],
        ['Ty thể', 'Hô hấp tế bào, tạo ATP'],
        ['Lục lạp', 'Quang hợp'],
        ['Bộ máy Golgi', 'Sửa đổi, đóng gói và phân phối sản phẩm'],
      ],
      hint: 'Lục lạp có màu xanh vì chứa diệp lục.',
      why: 'Ribosome lắp amino acid thành protein; ty thể tạo ATP; lục lạp hấp thụ ánh sáng để quang hợp; Golgi đóng gói rồi gửi sản phẩm đi.' },
    { id: 'ct3', t: 'cau-truc', q: 'Mỗi phát biểu sau về tế bào vi khuẩn (nhân sơ) đúng hay sai?',
      tf: [
        ['Tế bào vi khuẩn chưa có màng nhân.', true],
        ['Tế bào vi khuẩn có ty thể để tạo ATP.', false],
        ['Tế bào vi khuẩn có ribosome.', true],
        ['Kích thước nhỏ giúp vi khuẩn trao đổi chất và sinh sản nhanh.', true],
      ],
      hint: 'Nhân sơ không có bào quan nào có màng bao bọc.',
      why: 'Nhân sơ chưa có màng nhân và không có bào quan có màng (không có ty thể), nhưng có ribosome. Tế bào nhỏ có tỉ lệ S/V lớn nên trao đổi chất nhanh.' },
    { id: 'ct4', t: 'cau-truc', q: 'Những cấu trúc nào có ở tế bào thực vật nhưng không có ở tế bào động vật?',
      o: ['Thành cellulose', 'Lục lạp', 'Không bào trung tâm lớn', 'Ty thể', 'Ribosome'], a: [0, 1, 2],
      hint: 'Cả hai loại tế bào đều cần năng lượng và đều tổng hợp protein.',
      why: 'Thực vật có thêm thành cellulose, lục lạp và không bào trung tâm lớn. Ty thể và ribosome có ở cả hai.' },
    { id: 'ct5', t: 'cau-truc', q: 'Coi một tế bào là khối lập phương cạnh 2 µm. Tính tỉ lệ diện tích bề mặt / thể tích (S/V), đơn vị µm⁻¹.',
      ans: '3',
      hint: 'Khối lập phương cạnh $a$: $S = 6a^2$, $V = a^3$.',
      why: '$S = 6 \\cdot 2^2 = 24$ µm², $V = 2^3 = 8$ µm³, nên $S/V = 24 : 8 = 3$. Cạnh càng nhỏ thì S/V càng lớn.' },
    { id: 'ct6', t: 'cau-truc', q: 'Khi nhuộm Gram, vi khuẩn Gram dương giữ được màu tím vì',
      o: ['thành tế bào có lớp peptidoglycan dày', 'thành tế bào có thêm màng ngoài', 'tế bào có nhân hoàn chỉnh', 'tế bào không có thành'], a: 0,
      hint: 'Lớp thành càng dày thì thuốc nhuộm càng khó bị rửa trôi.',
      why: 'Gram dương có thành peptidoglycan dày, giữ phức thuốc nhuộm tím. Gram âm có thành mỏng và màng ngoài, bị tẩy màu tím rồi bắt màu đỏ.' },
    { id: 'ct7', t: 'cau-truc', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Protein để tiết ra ngoài được tổng hợp ở {0}, rồi chuyển đến {1} để đóng gói và đưa ra khỏi tế bào.',
      o: ['lưới nội chất hạt', 'bộ máy Golgi', 'lysosome', 'lục lạp'], a: [0, 1],
      hint: 'Lưới nội chất "hạt" vì có ribosome bám trên mặt.',
      why: 'Ribosome trên lưới nội chất hạt tổng hợp protein, túi vận chuyển đưa protein đến bộ máy Golgi để hoàn thiện, đóng gói rồi xuất bào.' },

    // ---------- Chặng 1 · Trao đổi chất qua màng ----------
    { id: 'm1', t: 'mang', q: 'Khí $\\ce{O2}$ đi vào tế bào theo cách nào?',
      o: ['Khuếch tán trực tiếp qua lớp phospholipid', 'Vận chuyển chủ động qua bơm', 'Nhập bào', 'Đi qua kênh aquaporin'], a: 0,
      hint: '$\\ce{O2}$ là phân tử nhỏ, không phân cực.',
      why: 'Phân tử nhỏ, không phân cực như $\\ce{O2}$, $\\ce{CO2}$ khuếch tán thẳng qua lớp phospholipid, xuôi chiều nồng độ, không tốn ATP. Aquaporin là kênh dành cho nước.' },
    { id: 'm2', t: 'mang', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Cho hồng cầu vào nước cất, hồng cầu hút nước và có thể bị vỡ.', true],
        ['Nước cất là môi trường ưu trương so với hồng cầu.', false],
        ['Vận chuyển chủ động cần tiêu tốn ATP.', true],
        ['Khuếch tán là sự di chuyển của chất từ nơi nồng độ thấp đến nơi nồng độ cao.', false],
      ],
      hint: 'Nước cất gần như không có chất tan.',
      why: 'Nước cất ít chất tan hơn tế bào, là môi trường nhược trương, nên nước đi vào làm hồng cầu căng và vỡ. Khuếch tán đi từ nơi nồng độ cao đến thấp; chỉ vận chuyển chủ động mới đi ngược lại và tốn ATP.' },
    { id: 'm3', t: 'mang', q: 'Ghép mỗi cách vận chuyển với ví dụ phù hợp.',
      pairs: [
        ['Khuếch tán đơn giản', '$\\ce{CO2}$ đi qua lớp phospholipid'],
        ['Thẩm thấu', 'Nước đi qua kênh aquaporin'],
        ['Vận chuyển chủ động', 'Bơm $\\ce{Na+}$–$\\ce{K+}$ dùng ATP'],
        ['Nhập bào', 'Bạch cầu bọc lấy và nuốt vi khuẩn'],
      ],
      hint: 'Vi khuẩn quá to để đi qua kênh hay bơm.',
      why: 'Chất nhỏ không phân cực khuếch tán trực tiếp; nước thẩm thấu qua aquaporin; bơm ion ngược chiều nồng độ cần ATP; vật lớn được tế bào bọc lại (nhập bào).' },
    { id: 'm4', t: 'mang', q: 'Ngâm rau sống vào nước muối rất mặn, một lúc sau rau héo. Giải thích đúng là',
      o: ['nước muối là môi trường ưu trương, nước từ tế bào rau đi ra ngoài', 'nước muối là môi trường nhược trương, nước đi vào tế bào', 'muối phá vỡ thành cellulose', 'muối vào tế bào bằng vận chuyển chủ động'], a: 0,
      hint: 'Nước đi về phía có nhiều chất tan hơn.',
      why: 'Bên ngoài nhiều chất tan hơn (ưu trương) nên nước thẩm thấu từ tế bào ra ngoài, tế bào mất nước, co nguyên sinh, rau héo.' },
    { id: 'm5', t: 'mang', q: 'Những hình thức vận chuyển nào tiêu tốn năng lượng ATP?',
      o: ['Vận chuyển chủ động', 'Nhập bào', 'Xuất bào', 'Khuếch tán đơn giản', 'Thẩm thấu'], a: [0, 1, 2],
      hint: 'Vận chuyển thụ động không tốn năng lượng.',
      why: 'Vận chuyển chủ động, nhập bào, xuất bào tốn ATP. Khuếch tán và thẩm thấu là vận chuyển thụ động, xuôi chiều nồng độ.' },
    { id: 'm6', t: 'mang', q: 'Kéo thẻ vào chỗ trống cho đúng.',
      drop: 'Đặt tế bào vào dung dịch có nồng độ chất tan cao hơn trong tế bào, tức môi trường {0}; khi đó nước đi {1} tế bào.',
      o: ['ưu trương', 'nhược trương', 'ra khỏi', 'vào trong'], a: [0, 2],
      hint: '"Ưu" là nhiều hơn.',
      why: 'Bên ngoài nhiều chất tan hơn là môi trường ưu trương; nước đi về phía nhiều chất tan nên đi ra khỏi tế bào.' },
    { id: 'm7', t: 'mang', q: 'Dịch trong một tế bào có nồng độ chất tan 0,3 M. Đặt tế bào này lần lượt vào 4 dung dịch có nồng độ 0,1 M; 0,3 M; 0,5 M; 0,9 M. Có bao nhiêu dung dịch làm tế bào mất nước?',
      ans: '2',
      hint: 'Tế bào chỉ mất nước trong môi trường ưu trương.',
      why: 'Chỉ dung dịch 0,5 M và 0,9 M đậm đặc hơn tế bào (ưu trương) nên làm tế bào mất nước. 0,3 M đẳng trương, 0,1 M nhược trương.' },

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
      drop: 'Kì trung gian gồm pha G1, {0} (nhân đôi DNA) và pha G2. Trong nguyên phân, các NST kép xếp thành một hàng trên mặt phẳng xích đạo ở {1}; hai nhiễm sắc tử tách nhau đi về hai cực ở {2}.',
      o: ['pha S', 'kì giữa', 'kì sau', 'kì đầu', 'kì cuối', 'pha M'], a: [0, 1, 2],
      hint: 'S = Synthesis (tổng hợp DNA).',
      why: 'Pha S nhân đôi DNA. Kì giữa: NST co xoắn cực đại, xếp một hàng. Kì sau: tâm động tách, mỗi nhiễm sắc tử về một cực.' },
    { id: 's4', t: 'te-bao', q: 'Một tế bào nguyên phân liên tiếp 5 lần tạo ra bao nhiêu tế bào con?',
      o: ['32', '10', '25', '64'], a: 0,
      hint: 'Mỗi lần nguyên phân, số tế bào nhân đôi.',
      why: '$2^5 = 32$ tế bào con.' },
    { id: 's5', t: 'te-bao', q: 'Những cấu trúc nào trong tế bào nhân thực có chứa DNA?',
      o: ['Nhân', 'Ti thể', 'Lục lạp', 'Ribosome', 'Bộ máy Golgi'], a: [0, 1, 2],
      hint: 'Có hai bào quan "từng là vi khuẩn" nên còn giữ DNA riêng.',
      why: 'DNA chủ yếu nằm trong nhân; ti thể và lục lạp có DNA vòng riêng (thuyết nội cộng sinh). Ribosome gồm rRNA và protein, Golgi không chứa DNA.' },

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
    { id: 's21', t: 'phan-tu', ctx: 'ma-di-truyen', q: 'Kéo thẻ để hoàn thành trình tự mRNA được phiên mã từ đoạn mạch gốc trên.',
      drop: "5’ – {0} {1} {2} UGG UAA – 3’",
      o: ['AUG', 'UUU', 'GCU', 'UAC', 'AAA', 'CGA'], a: [0, 1, 2],
      hint: 'Bổ sung: T → A, A → U, G → C, C → G.',
      why: 'TAC → AUG, AAA → UUU, CGA → GCU, ACC → UGG, ATT → UAA.' },
    { id: 's22', t: 'phan-tu', ctx: 'ma-di-truyen', q: 'Chuỗi pôlipeptit được dịch mã từ đoạn mRNA này (chưa cắt bỏ Met mở đầu) gồm bao nhiêu amino acid?',
      ans: '4',
      hint: 'Bộ ba kết thúc không mã hoá amino acid.',
      why: 'AUG – UUU – GCU – UGG – UAA cho Met – Phe – Ala – Trp; UAA là bộ ba kết thúc. Vậy có 4 amino acid.' },
    { id: 's23', t: 'phan-tu', ctx: 'ma-di-truyen', q: 'Mỗi phát biểu sau đúng hay sai?',
      tf: [
        ['Trong phiên mã, nucleotide A trên mạch gốc liên kết bổ sung với U của môi trường.', true],
        ['Codon UAA mã hoá một amino acid.', false],
        ['Nếu nucleotide thứ 4 trên mạch gốc (tính từ đầu 3’) đổi từ A thành C, codon thứ hai trên mRNA trở thành GUU, mã hoá Val.', true],
        ['Đột biến thay thế một cặp nucleotide không phải lúc nào cũng làm thay đổi amino acid.', true],
      ],
      hint: 'Mã di truyền có tính thoái hoá.',
      why: 'A bổ sung với U trong phiên mã. UAA là bộ ba kết thúc. Đổi A thành C ở vị trí 4: bộ ba gốc AAA thành CAA, codon thành GUU, mã hoá Val thay cho Phe. Do tính thoái hoá, một số thay thế vẫn cho cùng amino acid (đột biến câm).' },
    { id: 's24', t: 'phan-tu', q: 'Bộ ba mở đầu trên mRNA là',
      o: ['AUG', 'UAA', 'UAG', 'AUA'], a: 0,
      hint: 'Nó mã hoá Met.',
      why: 'AUG vừa là tín hiệu mở đầu vừa mã hoá Met (ở sinh vật nhân thực). UAA, UAG, UGA là bộ ba kết thúc.' },
    { id: 's25', t: 'phan-tu', q: 'Những thành phần nào trực tiếp tham gia quá trình dịch mã?',
      o: ['mRNA', 'tRNA', 'Ribosome', 'Enzyme DNA polymerase', 'Mạch gốc DNA'], a: [0, 1, 2],
      hint: 'Dịch mã diễn ra ở tế bào chất, DNA nằm trong nhân.',
      why: 'mRNA làm khuôn, tRNA mang amino acid tới, ribosome là nơi lắp ráp. DNA polymerase dùng cho nhân đôi DNA; mạch gốc DNA dùng cho phiên mã.' },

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
