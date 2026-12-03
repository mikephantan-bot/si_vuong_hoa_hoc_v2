// Sĩ Vương Hoá Học — Ngân hàng 400 câu hỏi Hoá học 12
// Gồm: 260 Trắc nghiệm (15s) + 70 Đúng/Sai 4 ý giải thích chi tiết từng ý (30s) + 70 Trả lời ngắn (50s)

const KNOWLEDGE_CARDS = [
  {
    "code": 1,
    "short": "PET / PETE",
    "name": "Poly(ethylene terephthalate)",
    "props": "Trong suốt, nhẹ, bền cơ học, chống thấm khí và giữ hương vị đồ uống tốt.",
    "uses": "Chai nước suối, chai nước ngọt có gas, chai dầu ăn, chai nước súc miệng, lọ gia vị.",
    "safety": "Chỉ nên dùng 1 lần. Chịu nhiệt kém (biến dạng trên 70°C), không dùng trong lò vi sóng. Dùng lại nhiều lần dễ xước tích tụ vi khuẩn và thôi nhiễm kim loại nặng (antimony)."
  },
  {
    "code": 2,
    "short": "HDPE",
    "name": "High-Density Polyethylene (Polyethylene mật độ cao)",
    "props": "Cứng, màu trắng đục hoặc pha màu, chịu va đập tốt, trơ về mặt hóa học.",
    "uses": "Chai sữa tươi, bình sữa tắm, chai nước giặt, hộp nhựa dày, ống dẫn nước, đồ chơi trẻ em.",
    "safety": "Mức độ an toàn cao, có thể tái sử dụng. Chịu nhiệt khá tốt (lên tới 110°C), dễ tái chế nhất. Hạn chế quay lò vi sóng trừ khi có ký hiệu cho phép."
  },
  {
    "code": 3,
    "short": "PVC / V",
    "name": "Poly(vinyl chloride)",
    "props": "Cứng giòn (nguyên chất) hoặc mềm dẻo (khi pha phụ gia), cách điện tốt, khó cháy.",
    "uses": "Màng bọc thực phẩm công nghiệp, ống nhựa dẫn nước, áo mưa, rèm nhựa, vỏ dây cáp điện.",
    "safety": "Độc hại cao — tránh tiếp xúc thực phẩm nóng/dầu mỡ. Chứa chất hóa dẻo Phthalates (rối loạn nội tiết) và có thể giải phóng monomer vinyl chloride (gây ung thư) khi gặp nhiệt."
  },
  {
    "code": 4,
    "short": "LDPE",
    "name": "Low-Density Polyethylene (Polyethylene mật độ thấp)",
    "props": "Mềm, dẻo dai, trong mờ, chống thấm nước tốt.",
    "uses": "Túi nylon đi chợ, túi đựng rác, màng bọc thực phẩm gia dụng, vỏ bánh kẹo, chai mềm bóp được.",
    "safety": "An toàn ở nhiệt độ thường, không chứa BPA. Chịu nhiệt kém (nóng chảy 70°C – 80°C), không dùng trong lò vi sóng hoặc bọc thức ăn đang sôi/chiên rán."
  },
  {
    "code": 5,
    "short": "PP",
    "name": "Polypropylene",
    "props": "Cứng, bền cơ học, chịu nhiệt độ cao, kháng dầu mỡ, axit và kiềm nhẹ.",
    "uses": "Hộp đựng cơm trưa, hộp sữa chua, bình sữa trẻ em, ống hút, ly trà sữa chịu nhiệt, nắp chai.",
    "safety": "An toàn nhất cho thực phẩm! Chịu nhiệt tới 130°C – 160°C, tái sử dụng nhiều lần, an toàn với lò vi sóng (khi có ký hiệu Microwave Safe)."
  },
  {
    "code": 6,
    "short": "PS",
    "name": "Polystyrene",
    "props": "Cứng giòn (nhựa trong suốt) hoặc siêu nhẹ, cách nhiệt tốt (dạng bọt xốp).",
    "uses": "Hộp xốp đựng cơm/xôi, ly nhựa dùng 1 lần, chén đĩa/muỗng nĩa nhựa trắng đục, khay thịt cá.",
    "safety": "Chỉ dùng 1 lần — tuyệt đối không đựng đồ nóng (>70°C), chua (chanh, giấm) hoặc nhiều dầu mỡ vì dễ giải phóng monomer styrene (độc thần kinh, gan, nguy cơ ung thư)."
  },
  {
    "code": 7,
    "short": "OTHER (PC / PLA)",
    "name": "Polycarbonate (PC), ABS, PMMA và nhựa sinh học (PLA)",
    "props": "Đa dạng: PC cứng trong suốt; PLA từ tinh bột ngô/sắn có khả năng phân hủy sinh học.",
    "uses": "Bình nước lọc 20L, bình nước thể thao cứng (PC); vỏ thiết bị điện tử; hộp thực phẩm sinh học (PLA).",
    "safety": "Nhựa PC chứa BPA (rối loạn nội tiết) — ưu tiên chọn nhãn 'BPA Free'. Nhựa sinh học PLA an toàn, thân thiện môi trường nhưng chịu nhiệt kém, không dùng lò vi sóng."
  }
];

const QUESTION_BANK = [
  {
    "id": "mcq-1",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Chất dẻo là những vật liệu polymer có tính chất đặc trưng nào sau đây?",
    "options": [
      "Có tính đàn hồi, trở lại hình dạng ban đầu ngay khi thôi tác dụng lực.",
      "Bị biến dạng dưới tác dụng của nhiệt độ, áp suất và vẫn giữ nguyên sự biến dạng đó khi thôi tác dụng.",
      "Có cấu trúc dạng sợi dài, mảnh, xếp song song với nhau.",
      "Chỉ tan hoàn toàn trong nước lạnh ở điều kiện thường."
    ],
    "answer": 1,
    "explain": "Chất dẻo có tính dẻo: bị biến dạng dưới tác dụng của nhiệt độ, áp suất và giữ nguyên biến dạng đó khi thôi tác dụng."
  },
  {
    "id": "mcq-2",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Thành phần của một sản phẩm chất dẻo thông thường bao gồm:",
    "options": [
      "Chỉ gồm một loại monomer nguyên chất.",
      "Chỉ gồm kim loại nặng và chất độn vô cơ.",
      "Polymer kết hợp với lưu huỳnh tạo mạng không gian.",
      "Polymer (thành phần chính) và các chất phụ gia (chất hóa dẻo, chất độn, chất màu, chất ổn định nhiệt...)."
    ],
    "answer": 3,
    "explain": "Sản phẩm chất dẻo gồm thành phần chính là polymer kết hợp cùng các chất phụ gia để cải thiện tính chất."
  },
  {
    "id": "mcq-3",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Con số từ 1 đến 7 nằm bên trong biểu tượng tam giác mũi tên dưới đáy chai lọ, hộp nhựa được gọi là gì?",
    "options": [
      "Mã nhận diện nhựa (RIC – Resin Identification Code).",
      "Chỉ số số lần được phép tái sử dụng tối đa của sản phẩm.",
      "Chỉ số đo độ dày của lớp nhựa tính theo milimet.",
      "Thang đo thời gian phân hủy sinh học tính theo năm."
    ],
    "answer": 0,
    "explain": "Con số 1–7 trong hình tam giác mũi tên là Mã nhận diện nhựa (RIC – Resin Identification Code)."
  },
  {
    "id": "mcq-4",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Ý nghĩa chính của việc in mã nhận diện nhựa (từ 1 đến 7) dưới đáy sản phẩm là gì?",
    "options": [
      "Giúp người tiêu dùng biết giá thành sản xuất của hộp nhựa.",
      "Xác nhận tất cả các loại nhựa đều có thể dùng được trong lò vi sóng.",
      "Cho biết bản chất hóa học của loại polymer cấu tạo nên sản phẩm, phục vụ phân loại tái chế và xác định giới hạn an toàn khi sử dụng.",
      "Cho biết quốc gia xuất xứ và ngày sản xuất của sản phẩm nhựa."
    ],
    "answer": 2,
    "explain": "Mã RIC giúp nhận biết bản chất hóa học của polymer để phân loại tái chế và sử dụng an toàn."
  },
  {
    "id": "mcq-5",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây được điều chế trực tiếp từ phản ứng trùng hợp ethylene (CH<sub>2</sub>=CH<sub>2</sub>)?",
    "options": [
      "Polystyrene (PS).",
      "Polyethylene (PE).",
      "Poly(vinyl chloride) (PVC).",
      "Poly(ethylene terephthalate) (PET)."
    ],
    "answer": 1,
    "explain": "Trùng hợp ethylene (CH2=CH2) thu được Polyethylene (PE)."
  },
  {
    "id": "mcq-6",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Monomer dùng để tổng hợp nhựa PVC là chất nào sau đây?",
    "options": [
      "CH<sub>2</sub>=CHCl",
      "CH<sub>2</sub>=CH-CH<sub>3</sub>",
      "CH<sub>2</sub>=CH-C<sub>6</sub>H<sub>5</sub>",
      "CH<sub>2</sub>=CH-CN"
    ],
    "answer": 0,
    "explain": "PVC là Poly(vinyl chloride), được trùng hợp từ monomer vinyl chloride (CH2=CHCl)."
  },
  {
    "id": "mcq-7",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Nhựa sinh học PLA (Poly(lactic acid)) được sản xuất từ tinh bột ngô, sắn có ưu điểm nổi bật nào đối với môi trường?",
    "options": [
      "Chịu được nhiệt độ trên 300°C mà không biến dạng.",
      "Cứng hơn thép và không bao giờ bị phân hủy trong tự nhiên.",
      "Chứa nhiều chất hóa dẻo giúp tăng độ bền cơ học.",
      "Có khả năng phân hủy sinh học nhờ vi sinh vật thành CO<sub>2</sub>, H<sub>2</sub>O và sinh khối trong thời gian ngắn."
    ],
    "answer": 3,
    "explain": "PLA là nhựa sinh học thân thiện môi trường, có khả năng phân hủy sinh học thành CO2, H2O và sinh khối."
  },
  {
    "id": "mcq-8",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Nguyên nhân chủ yếu khiến rác thải nhựa tổng hợp truyền thống (PE, PP, PVC, PS) tồn tại hàng trăm năm trong môi trường là gì?",
    "options": [
      "Chúng có khối lượng riêng lớn hơn kim loại nên chìm sâu dưới đất.",
      "Chúng phản ứng mạnh với khí oxygen trong không khí tạo thành đá.",
      "Mạch carbon trong polymer rất bền vững, không bị vi sinh vật phân hủy sinh học.",
      "Chúng tự động nhân đôi kích thước khi tiếp xúc với ánh sáng mặt trời."
    ],
    "answer": 2,
    "explain": "Liên kết C–C trong mạch carbon của nhựa tổng hợp rất bền, vi sinh vật không thể phân hủy sinh học nhanh chóng."
  },
  {
    "id": "mcq-9",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Ký hiệu nhựa số 1 tương ứng với loại polymer nào sau đây?",
    "options": [
      "Polypropylene (PP).",
      "Polystyrene (PS).",
      "Poly(ethylene terephthalate) (PET hoặc PETE).",
      "High-Density Polyethylene (HDPE)."
    ],
    "answer": 2,
    "explain": "Nhựa số 1 là PET (hoặc PETE) — Poly(ethylene terephthalate)."
  },
  {
    "id": "mcq-10",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhóm sản phẩm nào sau đây thường được sản xuất từ nhựa số 1 (PET)?",
    "options": [
      "Chai nước suối, chai nước ngọt có gas, chai dầu ăn, chai nước súc miệng.",
      "Ống dẫn nước sinh hoạt, áo mưa, vỏ dây cáp điện.",
      "Hộp xốp đựng cơm, khay xốp đựng thực phẩm tươi sống.",
      "Hộp đựng cơm trưa chuyên dùng cho lò vi sóng, bình sữa trẻ em."
    ],
    "answer": 0,
    "explain": "PET trong suốt, nhẹ, chống thấm khí tốt nên phổ biến làm chai nước suối, nước ngọt có gas, dầu ăn."
  },
  {
    "id": "mcq-11",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Vì sao chai nhựa PET (số 1) được khuyến cáo chỉ nên dùng một lần và không đựng nước nóng trên 70°C?",
    "options": [
      "Vì nhựa PET sẽ ngay lập tức phát nổ khi gặp nước ấm.",
      "Vì nhựa PET tan hoàn toàn trong nước lọc ở nhiệt độ phòng.",
      "Vì nhựa PET chứa hàm lượng lớn monomer styrene gây độc thần kinh.",
      "Vì nhựa PET chịu nhiệt kém, dễ biến dạng, tạo vết xước siêu nhỏ tích tụ vi khuẩn và có nguy cơ thôi nhiễm kim loại nặng (antimony)."
    ],
    "answer": 3,
    "explain": "PET biến dạng trên 70°C, dễ xước tích tụ vi khuẩn và thôi nhiễm kim loại nặng antimony khi dùng lại nhiều lần hoặc đựng nước nóng."
  },
  {
    "id": "mcq-12",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Ký hiệu nhựa số 2 (HDPE) là tên viết tắt của loại polymer nào?",
    "options": [
      "Low-Density Polyethylene (Polyethylene mật độ thấp).",
      "High-Density Polyethylene (Polyethylene mật độ cao).",
      "Poly(methyl methacrylate).",
      "Poly(vinyl chloride)."
    ],
    "answer": 1,
    "explain": "HDPE là viết tắt của High-Density Polyethylene (Polyethylene mật độ cao)."
  },
  {
    "id": "mcq-13",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Loại nhựa nào có đặc tính cứng, màu đục, trơ với hóa chất, mức độ an toàn cao, dễ tái chế nhất và thường dùng làm chai sữa tươi, bình sữa tắm, chai nước giặt?",
    "options": [
      "Nhựa số 3 (PVC).",
      "Nhựa số 6 (PS).",
      "Nhựa số 2 (HDPE).",
      "Nhựa số 4 (LDPE)."
    ],
    "answer": 2,
    "explain": "Nhựa số 2 (HDPE) cứng, đục, chịu va đập, an toàn cao và dễ tái chế nhất."
  },
  {
    "id": "mcq-14",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhựa số 3 (PVC) được xếp vào nhóm độc hại cao và cần tránh tiếp xúc với thực phẩm nóng hoặc nhiều dầu mỡ vì lý do nào?",
    "options": [
      "Thường chứa chất hóa dẻo Phthalates gây rối loạn nội tiết và khi gặp nhiệt cao có nguy cơ giải phóng monomer vinyl chloride gây ung thư.",
      "Nhựa PVC luôn bị hòa tan thành dung dịch lỏng ngay ở 20°C.",
      "Nhựa PVC giải phóng khí oxygen làm ôi thiu thức ăn ngay lập tức.",
      "Nhựa PVC quá nhẹ nên không thể giữ được hình dạng khi đựng thức ăn."
    ],
    "answer": 0,
    "explain": "PVC chứa phụ gia Phthalates gây rối loạn nội tiết và có nguy cơ giải phóng vinyl chloride gây ung thư khi gặp nhiệt cao."
  },
  {
    "id": "mcq-15",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Loại chất phụ gia nào thường được nhà sản xuất thêm vào nhựa PVC (số 3) để tăng độ mềm dẻo nhưng lại có hại cho hệ nội tiết và sức khỏe sinh sản?",
    "options": [
      "Antimony.",
      "Phthalates.",
      "Bisphenol A (BPA).",
      "Cellulose."
    ],
    "answer": 1,
    "explain": "Phthalates là chất hóa dẻo thường thêm vào PVC nhưng gây rối loạn nội tiết và ảnh hưởng sức khỏe sinh sản."
  },
  {
    "id": "mcq-16",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Túi nylon đi chợ, màng bọc thực phẩm gia dụng, vỏ gói bánh kẹo và các chai nhựa mềm có thể bóp được chủ yếu làm từ loại nhựa nào?",
    "options": [
      "Nhựa số 1 (PET).",
      "Nhựa số 2 (HDPE).",
      "Nhựa số 5 (PP).",
      "Nhựa số 4 (LDPE)."
    ],
    "answer": 3,
    "explain": "Nhựa số 4 (LDPE) mềm, dẻo dai, trong mờ nên dùng làm túi nylon, màng bọc gia dụng, vỏ bánh kẹo."
  },
  {
    "id": "mcq-17",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhận định nào sau đây là đúng về nhựa số 4 (LDPE)?",
    "options": [
      "An toàn ở nhiệt độ thường, không chứa BPA nhưng chịu nhiệt kém (nóng chảy khoảng 70°C – 80°C), không dùng trong lò vi sóng.",
      "Có khả năng chịu nhiệt lên tới 160°C nên dùng để nướng bánh trong lò nướng.",
      "Là loại nhựa cứng nhất trong 7 loại, thường dùng làm bình nước lọc 20 lít.",
      "Chứa rất nhiều Phthalates nên tuyệt đối không được dùng làm túi đựng thực phẩm sống."
    ],
    "answer": 0,
    "explain": "LDPE an toàn ở nhiệt độ thường, không chứa BPA nhưng chịu nhiệt kém (nóng chảy 70°C – 80°C)."
  },
  {
    "id": "mcq-18",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Loại nhựa nào mang ký hiệu số 5 và được đánh giá là an toàn nhất để đựng thực phẩm?",
    "options": [
      "PE (Polyethylene).",
      "PC (Polycarbonate).",
      "PP (Polypropylene).",
      "PS (Polystyrene)."
    ],
    "answer": 2,
    "explain": "Nhựa số 5 là PP (Polypropylene) — an toàn nhất cho thực phẩm và chịu nhiệt tốt."
  },
  {
    "id": "mcq-19",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhựa PP (số 5) có khả năng chịu nhiệt cao lên tới khoảng bao nhiêu độ C?",
    "options": [
      "40°C – 50°C.",
      "130°C – 160°C.",
      "60°C – 70°C.",
      "80°C – 90°C."
    ],
    "answer": 1,
    "explain": "Nhựa PP chịu nhiệt rất tốt lên tới 130°C – 160°C."
  },
  {
    "id": "mcq-20",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Khi cần chọn hộp nhựa để đựng canh nóng, thức ăn nhiều dầu mỡ và hâm nóng trong lò vi sóng (có ký hiệu Microwave Safe), lựa chọn an toàn nhất là loại nhựa có mã số nào?",
    "options": [
      "Số 1 (PET).",
      "Số 3 (PVC).",
      "Số 6 (PS).",
      "Số 5 (PP)."
    ],
    "answer": 3,
    "explain": "Nhựa số 5 (PP) chịu nhiệt 130–160°C, kháng dầu mỡ và an toàn dùng trong lò vi sóng."
  },
  {
    "id": "mcq-21",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Hộp xốp đựng cơm/xôi, ly nhựa dùng một lần và muỗng nĩa nhựa trắng đục thường được sản xuất từ loại nhựa nào?",
    "options": [
      "Số 2 (HDPE).",
      "Số 5 (PP).",
      "Số 6 (PS – Polystyrene).",
      "Số 4 (LDPE)."
    ],
    "answer": 2,
    "explain": "Nhựa số 6 (PS – Polystyrene) ở dạng xốp hoặc cứng giòn dùng làm hộp xốp, ly và muỗng nĩa dùng một lần."
  },
  {
    "id": "mcq-22",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Khi đựng thức ăn đang nóng (trên 70°C), đồ ăn có tính axit (chanh, giấm) hoặc nhiều dầu mỡ trong hộp xốp PS (số 6), chất độc nào có nguy cơ thôi nhiễm vào thực phẩm?",
    "options": [
      "Kim loại nặng antimony.",
      "Monomer styrene (gây độc thần kinh, gan và có khả năng gây ung thư).",
      "Chất hóa dẻo Phthalates.",
      "Bisphenol A (BPA)."
    ],
    "answer": 1,
    "explain": "Hộp xốp PS gặp nhiệt trên 70°C, axit hoặc dầu mỡ nóng sẽ giải phóng monomer styrene rất độc."
  },
  {
    "id": "mcq-23",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhóm nhựa mang ký hiệu số 7 (OTHER) bao gồm những loại nào sau đây?",
    "options": [
      "Chỉ duy nhất nhựa Poly(vinyl chloride).",
      "Chỉ duy nhất các loại túi nylon dùng một lần.",
      "Các loại nhựa tái chế hoàn toàn từ chai nước suối PET.",
      "Tất cả các loại nhựa khác ngoài 6 nhóm trên, phổ biến như Polycarbonate (PC), ABS, Acrylic (PMMA) và nhựa sinh học (PLA)."
    ],
    "answer": 3,
    "explain": "Số 7 (OTHER) gồm các loại nhựa ngoài 6 nhóm đầu, tiêu biểu là PC, ABS, PMMA và nhựa sinh học PLA."
  },
  {
    "id": "mcq-24",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Bình nước lọc 20 lít hoặc bình nước thể thao cứng trong suốt làm từ nhựa Polycarbonate (PC – thuộc số 7) có nguy cơ giải phóng chất độc nào khi bị trầy xước hoặc đựng nước nóng?",
    "options": [
      "BPA (Bisphenol A).",
      "Monomer styrene.",
      "Vinyl chloride.",
      "Khí chlorine."
    ],
    "answer": 0,
    "explain": "Nhựa Polycarbonate (PC) có chứa BPA (Bisphenol A), dễ thôi nhiễm khi gặp nhiệt cao hoặc trầy xước."
  },
  {
    "id": "mcq-25",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Ký hiệu \"BPA Free\" in trên bình nước cá nhân hoặc bình sữa trẻ em có ý nghĩa gì?",
    "options": [
      "Sản phẩm làm từ 100% thủy tinh tự nhiên.",
      "Sản phẩm chỉ được phép sử dụng đúng một lần duy nhất.",
      "Sản phẩm không chứa hóa chất Bisphenol A gây rối loạn nội tiết.",
      "Sản phẩm có thể tự phân hủy hoàn toàn trong nước sau 24 giờ."
    ],
    "answer": 2,
    "explain": "\"BPA Free\" xác nhận sản phẩm không chứa Bisphenol A — chất gây rối loạn nội tiết tố."
  },
  {
    "id": "mcq-26",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Tổ hợp các loại nhựa nào sau đây tuyệt đối không nên dùng để đựng thực phẩm nóng, nhiều dầu mỡ hoặc quay trong lò vi sóng?",
    "options": [
      "Số 2 (HDPE) và số 5 (PP).",
      "Số 1 (PET), số 3 (PVC) và số 6 (PS).",
      "Số 5 (PP) và nhựa sinh học an toàn thực phẩm chịu nhiệt.",
      "Chỉ duy nhất số 2 (HDPE)."
    ],
    "answer": 1,
    "explain": "Nhựa số 1 (PET), số 3 (PVC) và số 6 (PS) đều không chịu nhiệt hoặc giải phóng chất độc khi gặp đồ nóng/dầu mỡ."
  },
  {
    "id": "mcq-27",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Bộ nguyên tắc 3R trong quản lý và xử lý rác thải nhựa là viết tắt của 3 từ nào sau đây?",
    "options": [
      "Reduce (Giảm thiểu) – Reuse (Tái sử dụng) – Recycle (Tái chế).",
      "Remove (Loại bỏ) – Repair (Sửa chữa) – Replace (Thay thế).",
      "React (Phản ứng) – Recover (Phục hồi) – Return (Trả lại).",
      "Read (Đọc) – Record (Ghi chép) – Report (Báo cáo)."
    ],
    "answer": 0,
    "explain": "3R là viết tắt của Reduce (Giảm thiểu) – Reuse (Tái sử dụng) – Recycle (Tái chế)."
  },
  {
    "id": "mcq-28",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Trong bộ nguyên tắc 3R, nguyên tắc nào giữ vai trò ưu tiên hàng đầu nhằm ngăn chặn rác thải nhựa phát sinh ngay từ nguồn?",
    "options": [
      "Recycle (Tái chế).",
      "Reuse (Tái sử dụng).",
      "Upcycling (Tái chế sáng tạo).",
      "Reduce (Giảm thiểu)."
    ],
    "answer": 3,
    "explain": "Reduce (Tiết giảm/Giảm thiểu) là ưu tiên hàng đầu để ngăn rác nhựa phát sinh ngay từ nguồn."
  },
  {
    "id": "mcq-29",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Thói quen nào sau đây của học sinh thể hiện rõ nhất việc thực hành nguyên tắc Reduce (Giảm thiểu) tại trường học?",
    "options": [
      "Mua 2 chai nước suối nhựa PET mỗi ngày rồi vứt vào thùng rác chung.",
      "Xin thêm nhiều túi nylon ở căng tin để bọc từng món đồ ăn vặt riêng lẻ.",
      "Mang bình nước cá nhân (inox, thủy tinh hoặc nhựa PP số 5) để lấy nước tại hệ thống lọc của trường.",
      "Đốt cháy tất cả vỏ chai nhựa sau giờ ra chơi."
    ],
    "answer": 2,
    "explain": "Mang bình nước cá nhân giúp cắt giảm trực tiếp lượng chai nhựa dùng một lần mỗi ngày."
  },
  {
    "id": "mcq-30",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Giải pháp nào dưới đây áp dụng hiệu quả nguyên tắc Reduce (Giảm thiểu) tại căng tin trường học?",
    "options": [
      "Chỉ bán đồ ăn đựng sẵn trong hộp xốp PS và kèm ống hút nhựa dùng một lần.",
      "Thay hộp xốp, ly nhựa dùng một lần bằng tô sứ, khay inox rửa lại được hoặc bao bì giấy/bã mía; giảm giá cho học sinh mang hộp, bình cá nhân.",
      "Tăng giá đồ ăn đối với học sinh tự mang bình nước cá nhân.",
      "Sử dụng màng bọc nhựa PVC quấn nhiều lớp quanh thức ăn nóng."
    ],
    "answer": 1,
    "explain": "Thay đồ nhựa 1 lần bằng tô sứ, khay inox, bao bì bã mía và khuyến khích mang hộp/bình cá nhân giúp giảm rác nhựa hiệu quả."
  },
  {
    "id": "mcq-31",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Trong các sự kiện ngoại khóa, hội thảo hoặc ngày hội của trường, biện pháp nào giúp giảm thiểu rác thải nhựa dùng một lần hiệu quả nhất?",
    "options": [
      "Dùng bình nước dung tích lớn (20 lít) kèm ly giấy thay cho hàng trăm chai nước suối nhỏ; tận dụng màn hình LED thay băng rôn nhựa PVC dùng một lần.",
      "Phát cho mỗi học sinh 3 chai nước suối nhựa PET loại nhỏ.",
      "In mới hàng chục băng rôn, phông bạt nhựa PVC cho mỗi buổi sinh hoạt 15 phút.",
      "Dùng hoàn toàn ly nhựa, đĩa nhựa và thìa xốp dùng một lần cho tiện dọn dẹp."
    ],
    "answer": 0,
    "explain": "Dùng bình 20L kèm ly giấy và màn hình LED thay thế hàng trăm chai nhựa và băng rôn PVC dùng 1 lần."
  },
  {
    "id": "mcq-32",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Mục tiêu cốt lõi của nguyên tắc Reuse (Tái sử dụng) là gì?",
    "options": [
      "Đem toàn bộ rác thải nhựa đi chôn lấp sâu dưới lòng đất.",
      "Nung chảy nhựa thành hạt nguyên liệu tại nhà máy hóa chất.",
      "Ngừng hoàn toàn việc mua mọi đồ dùng học tập.",
      "Kéo dài vòng đời của sản phẩm bằng cách dùng lại nhiều lần cho cùng mục đích hoặc sáng tạo mục đích sử dụng mới."
    ],
    "answer": 3,
    "explain": "Reuse tập trung kéo dài vòng đời sản phẩm thông qua việc dùng lại an toàn hoặc chuyển đổi công năng."
  },
  {
    "id": "mcq-33",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Hoạt động tận dụng vỏ chai nhựa PET (số 1) và can nhựa HDPE (số 2) đã làm sạch để làm chậu trồng cây ban công lớp học, ống đựng bút hoặc mô hình tên lửa nước STEM được gọi là gì?",
    "options": [
      "Phân hủy sinh học (Biodegradation).",
      "Nhiệt phân hóa học (Pyrolysis).",
      "Tái sử dụng sáng tạo (Upcycling).",
      "Giảm thiểu tại nguồn (Reduce)."
    ],
    "answer": 2,
    "explain": "Chuyển đổi công năng vỏ chai thành chậu cây, ống đựng bút, đồ dùng STEM là Tái sử dụng sáng tạo (Upcycling)."
  },
  {
    "id": "mcq-34",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Khi áp dụng nguyên tắc Reuse cho mục đích đựng nước uống và thức ăn mang đi học nhiều lần, học sinh chỉ nên tái sử dụng an toàn các sản phẩm làm từ loại nhựa nào?",
    "options": [
      "Nhựa số 1 (PET) và số 6 (PS).",
      "Nhựa số 2 (HDPE) và số 5 (PP).",
      "Nhựa số 3 (PVC) và số 6 (PS).",
      "Tất cả các loại nhựa từ số 1 đến số 7 đều dùng lại vô thời hạn."
    ],
    "answer": 1,
    "explain": "Chỉ nên tái sử dụng an toàn đồ đựng thực phẩm làm từ nhựa số 2 (HDPE), số 5 (PP) hoặc số 7 (Tritan/BPA-Free)."
  },
  {
    "id": "mcq-35",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Vì sao trong hướng dẫn sử dụng nhựa an toàn ở trường học, học sinh không được tái sử dụng chai nước suối PET (số 1) để đựng nước nóng hoặc nước chanh mang đi học nhiều ngày?",
    "options": [
      "Vì nhựa PET chỉ thiết kế cho một lần sử dụng, dễ biến dạng khi gặp nhiệt, tích tụ vi khuẩn ở vết xước và tăng nguy cơ thôi nhiễm chất độc hại.",
      "Vì nhựa PET quá nặng gây cong vẹo cột sống khi đeo cặp sách.",
      "Vì chai PET không thể vặn chặt nắp sau lần mở đầu tiên.",
      "Vì nhựa PET không thể tái chế được nếu đem rửa lại."
    ],
    "answer": 0,
    "explain": "Chai PET chỉ thiết kế dùng 1 lần, dễ biến dạng khi gặp nhiệt, xước tích tụ vi khuẩn và thôi nhiễm chất độc."
  },
  {
    "id": "mcq-36",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Yếu tố tiên quyết giúp nguyên tắc Recycle (Tái chế) đạt hiệu quả cao trong môi trường trường học là gì?",
    "options": [
      "Gom lẫn tất cả thức ăn thừa, lá cây và chai nhựa vào cùng một túi lớn.",
      "Đem toàn bộ rác thải nhựa chôn ở vườn trường.",
      "Chỉ thu gom hộp xốp dính dầu mỡ để tái chế.",
      "Thực hiện phân loại rác thải đúng quy định ngay tại nguồn."
    ],
    "answer": 3,
    "explain": "Phân loại rác thải đúng quy định ngay tại nguồn là điều kiện tiên quyết để tái chế đạt hiệu quả cao."
  },
  {
    "id": "mcq-37",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Hệ thống cụm thùng rác phân loại đồng bộ tại hành lang, sân trường và căng tin thường được chia thành 3 ngăn cơ bản nào?",
    "options": [
      "Nhựa nóng – Nhựa lạnh – Kim loại nặng.",
      "Rác nhẹ – Rác nặng – Rác lỏng.",
      "Rác thải hữu cơ – Nhựa/rác tái chế sạch – Rác thải còn lại.",
      "Rác màu xanh – Rác màu đỏ – Rác màu trắng."
    ],
    "answer": 2,
    "explain": "3 ngăn cơ bản gồm: Rác thải hữu cơ – Nhựa/rác tái chế sạch – Rác thải còn lại."
  },
  {
    "id": "mcq-38",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Trước khi bỏ vỏ chai nhựa vào thùng rác tái chế tại trường, học sinh cần thực hiện đúng quy tắc \"3 sạch\" theo trình tự nào?",
    "options": [
      "Đập vỡ vụn → Ngâm trong nước xà phòng đặc → Phơi nắng 3 ngày.",
      "Đổ rỗng nước/thức ăn thừa → Tráng sơ bằng nước → Ép dẹp chai nhựa.",
      "Giữ nguyên nước thừa bên trong → Vặn chặt nắp → Bỏ chung với rác hữu cơ.",
      "Bọc chai nhựa vào 2 lớp túi nylon mới → Bỏ vào thùng rác tái chế."
    ],
    "answer": 1,
    "explain": "Quy tắc làm sạch & làm xẹp: Đổ hết chất lỏng → Tráng sơ bằng nước → Bóp/ép dẹp chai nhựa."
  },
  {
    "id": "mcq-39",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Việc ép dẹp vỏ chai nhựa trước khi bỏ vào thùng rác tái chế mang lại lợi ích thiết thực nào?",
    "options": [
      "Giảm đáng kể thể tích chiếm chỗ, giúp thùng rác chứa được nhiều hơn và tối ưu quá trình vận chuyển đến nhà máy tái chế.",
      "Biến đổi trực tiếp nhựa PET thành nhựa PP ngay lập tức.",
      "Giúp chai nhựa tự phân hủy sinh học trong vòng 1 tuần.",
      "Tăng trọng lượng của chai nhựa lên gấp đôi."
    ],
    "answer": 0,
    "explain": "Ép dẹp vỏ chai giúp giảm thể tích chiếm chỗ và tối ưu công tác thu gom, vận chuyển tái chế."
  },
  {
    "id": "mcq-40",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Nguyên tắc 3R",
    "q": "Trong giờ ăn trưa tại trường, học sinh nên bỏ hộp xốp (số 6) dính nhiều dầu mỡ và túi nylon bẩn vào ngăn thùng rác nào?",
    "options": [
      "Ngăn rác thải hữu cơ để ủ làm phân bón cho cây xanh.",
      "Ngăn nhựa tái chế sạch cùng với chai nước suối PET đã tráng sạch.",
      "Ngăn thu gom pin và rác thải điện tử.",
      "Ngăn rác thải còn lại (vì nhựa bẩn, dính dầu mỡ khó làm sạch và gần như không thể tái chế)."
    ],
    "answer": 3,
    "explain": "Hộp xốp số 6 dính dầu mỡ và túi nylon bẩn rất khó tái chế nên phải bỏ vào ngăn rác thải còn lại."
  },
  {
    "id": "tf-1",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Hộp bã mía & PS",
    "q": "Năm 2005, sản phẩm “hộp bã mía” làm từ sợi bã mía tự nhiên (chịu nhiệt từ –40 đến 200 °C, dùng được trong lò vi sóng, lò nướng) đã ra đời nhằm thay thế hộp xốp. Xét các nhận định sau:",
    "statements": [
      "Thành phần chính của hộp bã mía là cellulose.",
      "Hộp bã mía phân huỷ sinh học được nên thân thiện với môi trường.",
      "Hộp xốp đựng thức ăn nhanh làm từ chất dẻo PS cũng là vật liệu dễ phân huỷ sinh học.",
      "Hộp bã mía có thành phần chính là polymer thiên nhiên, hộp xốp từ chất dẻo là polymer tổng hợp."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Sợi bã mía có nguồn gốc thực vật nên thành phần polymer chính là cellulose.<br><strong>b)</strong> Đúng — Cellulose từ thực vật dễ bị vi sinh vật phân hủy sinh học nên thân thiện môi trường.<br><strong>c)</strong> Sai — Hộp xốp làm từ chất dẻo PS (polystyrene) có mạch carbon rất bền, cực kỳ khó phân hủy sinh học.<br><strong>d)</strong> Đúng — Hộp bã mía chứa cellulose (polymer thiên nhiên), còn hộp xốp PS là polymer tổng hợp từ styrene.",
    "statementExplains": [
      "Đúng — Sợi bã mía có nguồn gốc thực vật nên thành phần polymer chính là cellulose.",
      "Đúng — Cellulose từ thực vật dễ bị vi sinh vật phân hủy sinh học nên thân thiện môi trường.",
      "Sai — Hộp xốp làm từ chất dẻo PS (polystyrene) có mạch carbon rất bền, cực kỳ khó phân hủy sinh học.",
      "Đúng — Hộp bã mía chứa cellulose (polymer thiên nhiên), còn hộp xốp PS là polymer tổng hợp từ styrene."
    ]
  },
  {
    "id": "tf-2",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa PET (Số 1)",
    "q": "Poly(ethylene terephthalate) (PET) là polymer được điều chế từ terephthalic acid và ethylene glycol, dùng sản xuất tơ, chai nước uống, hộp thực phẩm (in ký hiệu nhựa số 1). Xét các nhận định sau:",
    "statements": [
      "Tơ được chế tạo từ PET thuộc loại tơ tổng hợp.",
      "Trong một mắt xích PET, phần trăm khối lượng carbon là 62,5%.",
      "Phản ứng tổng hợp poly(ethylene terephthalate) từ terephthalic acid và ethylene glycol thuộc loại phản ứng trùng hợp.",
      "Trong dung dịch, ethylene glycol phản ứng với Cu(OH)<sub>2</sub> tạo dung dịch màu xanh lam."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — PET được tổng hợp từ terephthalic acid và ethylene glycol nên tơ chế tạo từ PET (tơ lapsan) là tơ tổng hợp.<br><strong>b)</strong> Đúng — Mắt xích PET có công thức C10H8O4 (M = 192), nên %C = (120 / 192) × 100% = 62,5%.<br><strong>c)</strong> Sai — Phản ứng tổng hợp PET từ diacid và diol giải phóng H2O nên thuộc loại phản ứng trùng ngưng, không phải trùng hợp.<br><strong>d)</strong> Đúng — Ethylene glycol (HO-CH2-CH2-OH) có 2 nhóm -OH liền kề nên hòa tan Cu(OH)2 tạo phức màu xanh lam.",
    "statementExplains": [
      "Đúng — PET được tổng hợp từ terephthalic acid và ethylene glycol nên tơ chế tạo từ PET (tơ lapsan) là tơ tổng hợp.",
      "Đúng — Mắt xích PET có công thức C10H8O4 (M = 192), nên %C = (120 / 192) × 100% = 62,5%.",
      "Sai — Phản ứng tổng hợp PET từ diacid và diol giải phóng H2O nên thuộc loại phản ứng trùng ngưng, không phải trùng hợp.",
      "Đúng — Ethylene glycol (HO-CH2-CH2-OH) có 2 nhóm -OH liền kề nên hòa tan Cu(OH)2 tạo phức màu xanh lam."
    ]
  },
  {
    "id": "tf-3",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa PP (Số 5)",
    "q": "Polypropylene (PP) được sản xuất từ propylene và được dùng nhiều trong sản xuất bao bì, hộp đựng thực phẩm. Xét các nhận định sau:",
    "statements": [
      "Polypropylene là chất nhiệt dẻo có thể tái chế.",
      "Monomer được dùng để trùng hợp tạo thành PP có công thức CH<sub>2</sub>=CHCH<sub>3</sub>.",
      "Polypropylene là polymer tổng hợp.",
      "Khi thủy phân polypropylene trong môi trường kiềm, đun nóng thu được propylene."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Polypropylene (PP) có mạch không phân nhánh, nóng chảy khi đun nên là chất nhiệt dẻo và tái chế được.<br><strong>b)</strong> Đúng — PP được trùng hợp từ monomer propylene có công thức cấu tạo CH2=CH-CH3.<br><strong>c)</strong> Đúng — PP được tổng hợp hoàn toàn bằng phương pháp hóa học nên là polymer tổng hợp.<br><strong>d)</strong> Sai — Mạch PP chỉ gồm các liên kết C–C bền vững, không có nhóm chức ester/amide nên không bị thủy phân trong kiềm.",
    "statementExplains": [
      "Đúng — Polypropylene (PP) có mạch không phân nhánh, nóng chảy khi đun nên là chất nhiệt dẻo và tái chế được.",
      "Đúng — PP được trùng hợp từ monomer propylene có công thức cấu tạo CH2=CH-CH3.",
      "Đúng — PP được tổng hợp hoàn toàn bằng phương pháp hóa học nên là polymer tổng hợp.",
      "Sai — Mạch PP chỉ gồm các liên kết C–C bền vững, không có nhóm chức ester/amide nên không bị thủy phân trong kiềm."
    ]
  },
  {
    "id": "tf-4",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa PVC (Số 3)",
    "q": "Poly(vinyl chloride) (PVC) là chất dẻo có tính cách điện tốt, bền với acid, dùng phổ biến để sản xuất vật liệu cách điện, ống dẫn nước, áo mưa. Xét các nhận định sau:",
    "statements": [
      "Poly(vinyl chloride) được điều chế từ vinyl chloride bằng phản ứng trùng ngưng.",
      "Công thức của vinyl chloride là CH<sub>2</sub>=CHCl.",
      "PVC khi đun nóng không nóng chảy mà bị phân hủy nên gọi là chất nhiệt rắn.",
      "Thủy phân PVC trong môi trường kiềm, đun nóng thu được poly(vinyl alcohol)."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Sai — PVC được điều chế từ vinyl chloride (CH2=CHCl) bằng phản ứng trùng hợp, không phải trùng ngưng.<br><strong>b)</strong> Đúng — Vinyl chloride có công thức cấu tạo là CH2=CH-Cl.<br><strong>c)</strong> Sai — PVC có mạch không phân nhánh, nóng chảy khi đun nóng nên là chất nhiệt dẻo, không phải chất nhiệt rắn.<br><strong>d)</strong> Đúng — Trong điều kiện kiềm đun nóng, nguyên tử Cl trong PVC có thể bị thế bởi nhóm -OH tạo poly(vinyl alcohol).",
    "statementExplains": [
      "Sai — PVC được điều chế từ vinyl chloride (CH2=CHCl) bằng phản ứng trùng hợp, không phải trùng ngưng.",
      "Đúng — Vinyl chloride có công thức cấu tạo là CH2=CH-Cl.",
      "Sai — PVC có mạch không phân nhánh, nóng chảy khi đun nóng nên là chất nhiệt dẻo, không phải chất nhiệt rắn.",
      "Đúng — Trong điều kiện kiềm đun nóng, nguyên tử Cl trong PVC có thể bị thế bởi nhóm -OH tạo poly(vinyl alcohol)."
    ]
  },
  {
    "id": "tf-5",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Nhựa PPF",
    "q": "Poly(phenol formaldehyde) (PPF) chủ yếu dùng để sản xuất bột ép, chất kết dính trong cao su... Xét các nhận định sau:",
    "statements": [
      "Poly(phenol formaldehyde) được điều chế từ phản ứng của formaldehyde với phenol, có mặt acid làm xúc tác.",
      "Các mạch polymer của PPF có thể tham gia phản ứng nối mạch polymer lại với nhau tạo thành mạng không gian.",
      "Poly(phenol formaldehyde) khi đun nóng không nóng chảy mà bị phân hủy nên gọi là chất nhiệt rắn.",
      "Poly(phenol formaldehyde) là chất dẻo có thể tái chế được."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Đun nóng phenol với formaldehyde có mặt xúc tác acid tạo nhựa poly(phenol-formaldehyde) (PPF).<br><strong>b)</strong> Đúng — Khi đun nóng tiếp (hoặc có chất đóng rắn), các mạch PPF liên kết ngang (nối mạch) tạo mạng không gian.<br><strong>c)</strong> Đúng — PPF dạng mạng không gian (rezit/bakelite) không nóng chảy khi đun mà bị phân hủy nên là chất nhiệt rắn.<br><strong>d)</strong> Sai — Vì là nhựa nhiệt rắn không nóng chảy được nên PPF không thể tái chế theo cách nung chảy thông thường.",
    "statementExplains": [
      "Đúng — Đun nóng phenol với formaldehyde có mặt xúc tác acid tạo nhựa poly(phenol-formaldehyde) (PPF).",
      "Đúng — Khi đun nóng tiếp (hoặc có chất đóng rắn), các mạch PPF liên kết ngang (nối mạch) tạo mạng không gian.",
      "Đúng — PPF dạng mạng không gian (rezit/bakelite) không nóng chảy khi đun mà bị phân hủy nên là chất nhiệt rắn.",
      "Sai — Vì là nhựa nhiệt rắn không nóng chảy được nên PPF không thể tái chế theo cách nung chảy thông thường."
    ]
  },
  {
    "id": "tf-6",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Lão hóa nhựa PP",
    "q": "Độ polymer hóa trung bình của polypropylene (nhựa PP – ký hiệu số 5) thường nằm từ 10 000 đến 20 000 đơn vị monomer; khi độ polymer hóa giảm xuống dưới 5 000 thì nhựa PP đã bị lão hóa và không nên tiếp tục sử dụng. Xét các nhận định sau:",
    "statements": [
      "Công thức cấu tạo của PP là (-CH<sub>2</sub>-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub>.",
      "PP thuộc loại polymer có thể tái chế được.",
      "PP được tổng hợp bằng phản ứng trùng hợp các monomer CH<sub>2</sub>=CHCH<sub>3</sub>.",
      "Đo được khối lượng mol phân tử trung bình của một mẫu nhựa PP là 126 000 g/mol, vậy mẫu PP này đã bị lão hóa."
    ],
    "answers": [
      false,
      true,
      true,
      true
    ],
    "explain": "<strong>a)</strong> Sai — Công thức cấu tạo đúng của PP là (-CH2-CH(CH3)-)n, không phải mạch thẳng (-CH2-CH2-CH2-)n.<br><strong>b)</strong> Đúng — PP là chất nhiệt dẻo (ký hiệu số 5) rất dễ tái chế.<br><strong>c)</strong> Đúng — PP được tổng hợp bằng phản ứng trùng hợp monomer propylene (CH2=CH-CH3).<br><strong>d)</strong> Đúng — M mắt xích PP = 42 g/mol → n = 126 000 / 42 = 3 000 < 5 000, chứng tỏ mẫu nhựa PP này đã bị lão hóa.",
    "statementExplains": [
      "Sai — Công thức cấu tạo đúng của PP là (-CH2-CH(CH3)-)n, không phải mạch thẳng (-CH2-CH2-CH2-)n.",
      "Đúng — PP là chất nhiệt dẻo (ký hiệu số 5) rất dễ tái chế.",
      "Đúng — PP được tổng hợp bằng phản ứng trùng hợp monomer propylene (CH2=CH-CH3).",
      "Đúng — M mắt xích PP = 42 g/mol → n = 126 000 / 42 = 3 000 < 5 000, chứng tỏ mẫu nhựa PP này đã bị lão hóa."
    ]
  },
  {
    "id": "tf-7",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Quy trình sản xuất PVC",
    "q": "Quy trình sản xuất khép kín PVC từ ethylene gồm 4 giai đoạn: (1) CH<sub>2</sub>=CH<sub>2</sub> + Cl<sub>2</sub> → ClCH<sub>2</sub>-CH<sub>2</sub>Cl; (2) ClCH<sub>2</sub>-CH<sub>2</sub>Cl (500°C) → CH<sub>2</sub>=CH-Cl + HCl; (3) HCl + O<sub>2</sub> (500°C) → Cl<sub>2</sub>; (4) CH<sub>2</sub>=CH-Cl → PVC. Xét các nhận định sau:",
    "statements": [
      "Phản ứng (1) thuộc loại phản ứng cộng, phản ứng (2) thuộc loại phản ứng tách.",
      "Phản ứng (3) giúp hạn chế ô nhiễm môi trường và làm tăng hiệu quả của quá trình sản xuất.",
      "Đốt cháy là phương pháp xử lí chất thải nhựa PVC không làm ô nhiễm môi trường.",
      "Để sản xuất 1 tấn PVC theo chu trình khép kín trên thì cần 576 kg chlorine biết lượng chlorine bị thất thoát mất 1,4%."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Phản ứng (1) là CH2=CH2 + Cl2 → ClCH2-CH2Cl (phản ứng cộng); phản ứng (2) tách HCl ở 500°C tạo vinyl chloride (phản ứng tách).<br><strong>b)</strong> Đúng — Phản ứng (3) oxi hóa HCl thừa thành Cl2 quay vòng tái sử dụng, vừa giảm khí thải độc hại vừa tiết kiệm nguyên liệu.<br><strong>c)</strong> Sai — Đốt cháy nhựa PVC sinh ra khí HCl ăn mòn, độc hại và có nguy cơ tạo dioxin gây ô nhiễm môi trường nặng.<br><strong>d)</strong> Đúng — Theo bảo toàn nguyên tố Cl: m(Cl2) lý thuyết = 1000 × 35,5 / 62,5 = 568 kg; do thất thoát 1,4% nên cần 568 / 0,986 ≈ 576 kg.",
    "statementExplains": [
      "Đúng — Phản ứng (1) là CH2=CH2 + Cl2 → ClCH2-CH2Cl (phản ứng cộng); phản ứng (2) tách HCl ở 500°C tạo vinyl chloride (phản ứng tách).",
      "Đúng — Phản ứng (3) oxi hóa HCl thừa thành Cl2 quay vòng tái sử dụng, vừa giảm khí thải độc hại vừa tiết kiệm nguyên liệu.",
      "Sai — Đốt cháy nhựa PVC sinh ra khí HCl ăn mòn, độc hại và có nguy cơ tạo dioxin gây ô nhiễm môi trường nặng.",
      "Đúng — Theo bảo toàn nguyên tố Cl: m(Cl2) lý thuyết = 1000 × 35,5 / 62,5 = 568 kg; do thất thoát 1,4% nên cần 568 / 0,986 ≈ 576 kg."
    ]
  },
  {
    "id": "short-1",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Ký hiệu RIC",
    "q": "Loại nhựa được đánh giá an toàn nhất cho thực phẩm (PP – Polypropylene) mang mã số nhận diện nhựa RIC là số mấy?",
    "acceptedAnswers": [
      "5",
      "số 5",
      "05"
    ],
    "displayAnswer": "5",
    "explain": "Nhựa PP (Polypropylene) mang ký hiệu số 5, chịu nhiệt tới 130°C – 160°C và an toàn nhất cho thực phẩm."
  },
  {
    "id": "short-2",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Ký hiệu RIC",
    "q": "Hộp xốp đựng cơm/xôi (nhựa PS – Polystyrene) tuyệt đối không dùng đựng đồ ăn nóng, chua hoặc nhiều dầu mỡ mang mã số RIC là bao nhiêu?",
    "acceptedAnswers": [
      "6",
      "số 6",
      "06"
    ],
    "displayAnswer": "6",
    "explain": "Hộp xốp Polystyrene (PS) mang mã số 6 trong tam giác tái chế."
  },
  {
    "id": "short-3",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Nhựa số 1 (PET)",
    "q": "Nhựa số 1 (PET) chịu nhiệt kém và bắt đầu biến dạng ở nhiệt độ trên bao nhiêu độ C? (Chỉ nhập số)",
    "acceptedAnswers": [
      "70",
      "70°c",
      "70c"
    ],
    "displayAnswer": "70",
    "explain": "Theo tài liệu, nhựa PET bắt đầu biến dạng ở nhiệt độ trên 70°C và tuyệt đối không dùng trong lò vi sóng."
  },
  {
    "id": "short-4",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Nhựa số 2 (HDPE)",
    "q": "Nhựa số 2 (HDPE) có độ an toàn cao, có thể tái sử dụng và chịu nhiệt lên tới tối đa bao nhiêu độ C? (Chỉ nhập số)",
    "acceptedAnswers": [
      "110",
      "110°c",
      "110c"
    ],
    "displayAnswer": "110",
    "explain": "Nhựa HDPE (số 2) chịu nhiệt khá tốt, lên tới 110°C."
  },
  {
    "id": "short-5",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Nhựa số 7 (PC)",
    "q": "Viết tắt 3 chữ cái tiếng Anh của hóa chất gây rối loạn nội tiết (Bisphenol A) có trong nhựa Polycarbonate (PC – số 7) là gì?",
    "acceptedAnswers": [
      "bpa"
    ],
    "displayAnswer": "BPA",
    "explain": "Bisphenol A viết tắt là BPA — nên ưu tiên chọn bình nước có nhãn 'BPA Free'."
  },
  {
    "id": "short-6",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Nhựa sinh học",
    "q": "Viết tắt 3 chữ cái của loại nhựa sinh học Poly(lactic acid) sản xuất từ tinh bột ngô, sắn có khả năng phân hủy sinh học là gì?",
    "acceptedAnswers": [
      "pla"
    ],
    "displayAnswer": "PLA",
    "explain": "PLA là viết tắt của Poly(lactic acid) — nhựa sinh học an toàn và thân thiện với môi trường."
  },
  {
    "id": "short-7",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Nguyên tắc 3R",
    "q": "Trong bộ nguyên tắc 3R (Reduce – Reuse – Recycle), viết từ tiếng Anh của nguyên tắc ưu tiên hàng đầu nhằm ngăn chặn rác nhựa ngay từ nguồn?",
    "acceptedAnswers": [
      "reduce"
    ],
    "displayAnswer": "Reduce",
    "explain": "Reduce (Tiết giảm / Giảm thiểu) là nguyên tắc ưu tiên hàng đầu trong bộ 3R."
  },
  {
    "id": "short-8",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Lão hóa PP",
    "q": "Một mẫu nhựa PP (M mắt xích = 42 g/mol) đo được khối lượng mol phân tử trung bình là 126 000 g/mol. Độ polymer hóa trung bình n của mẫu PP này bằng bao nhiêu?",
    "acceptedAnswers": [
      "3000",
      "3 000",
      "3.000",
      "3,000"
    ],
    "displayAnswer": "3000",
    "explain": "n = 126 000 / 42 = 3000 (< 5000 nên mẫu nhựa PP này đã bị lão hóa)."
  },
  {
    "id": "mcq-41",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Khi gọi tên polymer có tên monomer gồm hai từ trở lên (như vinyl chloride), cách viết nào đúng quy tắc danh pháp?",
    "options": [
      "Poly(vinyl chloride)",
      "Poly vinyl chloride",
      "Polyvinylchloride",
      "Poly-vinyl-chloride"
    ],
    "answer": 0,
    "explain": "Tên monomer gồm hai từ trở lên hoặc có nhóm thế phải đặt trong dấu ngoặc đơn sau tiền tố 'poly'."
  },
  {
    "id": "mcq-42",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Chất nào sau đây KHÔNG phải là polymer?",
    "options": [
      "Tinh bột",
      "Saccharose",
      "Cellulose",
      "Polyethylene"
    ],
    "answer": 1,
    "explain": "Saccharose (C12H22O11, M = 342) là disaccharide có phân tử khối nhỏ, không phải polymer."
  },
  {
    "id": "mcq-43",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Trong công thức của polyethylene (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub>, đại lượng n được gọi là gì?",
    "options": [
      "Số nguyên tử carbon",
      "Hệ số polymer hóa (độ polymer hóa)",
      "Hóa trị của monomer",
      "Chỉ số khúc xạ"
    ],
    "answer": 1,
    "explain": "n là hệ số polymer hóa (độ polymer hóa), biểu thị số mắt xích trung bình trong một phân tử polymer."
  },
  {
    "id": "mcq-44",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Điều kiện cần về cấu tạo của monomer để tham gia phản ứng trùng hợp là gì?",
    "options": [
      "Có ít nhất 2 nhóm -OH",
      "Có liên kết bội (C=C...) hoặc vòng kém bền",
      "Phải là chất rắn ở nhiệt độ thường",
      "Phải chứa nguyên tố nitrogen"
    ],
    "answer": 1,
    "explain": "Monomer tham gia trùng hợp phải có liên kết bội (C=C) hoặc vòng kém bền (như caprolactam)."
  },
  {
    "id": "mcq-45",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Điều kiện cần về cấu tạo của monomer để tham gia phản ứng trùng ngưng là gì?",
    "options": [
      "Chỉ cần có 1 liên kết đôi C=C",
      "Có ít nhất 2 nhóm chức có khả năng phản ứng tạo liên kết",
      "Phải là hydrocarbon no",
      "Không chứa nguyên tố oxygen"
    ],
    "answer": 1,
    "explain": "Phản ứng trùng ngưng đòi hỏi monomer có ít nhất 2 nhóm chức phản ứng tạo polymer và giải phóng phân tử nhỏ (như H2O)."
  },
  {
    "id": "mcq-46",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây thuộc loại polymer thiên nhiên?",
    "options": [
      "Polyethylene (PE)",
      "Poly(vinyl chloride) (PVC)",
      "Cellulose",
      "Nylon-6,6"
    ],
    "answer": 2,
    "explain": "Cellulose (có trong bông, gỗ) là polymer thiên nhiên; PE, PVC, nylon-6,6 đều là polymer tổng hợp."
  },
  {
    "id": "mcq-47",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây thuộc loại polymer bán tổng hợp (nhân tạo)?",
    "options": [
      "Tơ visco",
      "Nylon-6,6",
      "Polypropylene (PP)",
      "Tơ nitron"
    ],
    "answer": 0,
    "explain": "Tơ visco (và tơ cellulose acetate) được chế hóa từ cellulose thiên nhiên nên là polymer bán tổng hợp."
  },
  {
    "id": "mcq-48",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây có cấu trúc mạch phân nhánh?",
    "options": [
      "Amylopectin",
      "Amylose",
      "Polyethylene (PE)",
      "Cao su lưu hóa"
    ],
    "answer": 0,
    "explain": "Amylopectin và glycogen có mạch phân nhánh; amylose và PE mạch không nhánh; cao su lưu hóa có mạng không gian."
  },
  {
    "id": "mcq-49",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Ngoài amylopectin, polymer thiên nhiên nào sau đây cũng có cấu trúc mạch phân nhánh?",
    "options": [
      "Cellulose",
      "Glycogen",
      "Amylose",
      "Tơ tằm"
    ],
    "answer": 1,
    "explain": "Glycogen (tinh bột động vật) có cấu trúc mạch phân nhánh tương tự amylopectin."
  },
  {
    "id": "mcq-50",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây có cấu trúc mạng không gian?",
    "options": [
      "Amylose",
      "Poly(vinyl chloride)",
      "Cao su lưu hóa",
      "Cellulose"
    ],
    "answer": 2,
    "explain": "Cao su lưu hóa (cầu nối -S-S-) và nhựa bakelite (rezit) có cấu trúc mạng không gian."
  },
  {
    "id": "mcq-51",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Nhóm polymer nào sau đây ĐỀU có cấu trúc mạch không phân nhánh?",
    "options": [
      "Amylose, PE, PVC, cellulose",
      "Amylopectin, glycogen, PE",
      "Cao su lưu hóa, bakelite, PVC",
      "Amylopectin, cao su lưu hóa, cellulose"
    ],
    "answer": 0,
    "explain": "Amylose, PE, PVC và cellulose đều có cấu trúc mạch không phân nhánh."
  },
  {
    "id": "mcq-52",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Phản ứng thủy phân tinh bột hoặc cellulose trong môi trường acid thuộc loại phản ứng nào của polymer?",
    "options": [
      "Phản ứng cắt mạch polymer",
      "Phản ứng tăng mạch polymer",
      "Phản ứng giữ nguyên mạch",
      "Phản ứng trùng hợp"
    ],
    "answer": 0,
    "explain": "Thủy phân cắt đứt các liên kết glycoside làm giảm chiều dài mạch nên là phản ứng cắt mạch."
  },
  {
    "id": "mcq-53",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Phản ứng thủy phân poly(vinyl acetate) trong dung dịch NaOH tạo poly(vinyl alcohol) thuộc loại phản ứng nào?",
    "options": [
      "Phản ứng cắt mạch",
      "Phản ứng giữ nguyên mạch",
      "Phản ứng tăng mạch",
      "Phản ứng trùng ngưng"
    ],
    "answer": 1,
    "explain": "Phản ứng chỉ biến đổi nhóm chức ester thành nhóm -OH, không làm thay đổi mạch chính carbon."
  },
  {
    "id": "mcq-54",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Phản ứng nhiệt phân polystyrene (PS) ở nhiệt độ cao thu lại monomer styrene thuộc loại phản ứng nào?",
    "options": [
      "Phản ứng cắt mạch (giải trùng hợp)",
      "Phản ứng giữ nguyên mạch",
      "Phản ứng tăng mạch",
      "Phản ứng trùng ngưng"
    ],
    "answer": 0,
    "explain": "Nhiệt phân PS hoặc PMMA cắt đứt mạch polymer thu lại monomer ban đầu (phản ứng giải trùng hợp / cắt mạch)."
  },
  {
    "id": "mcq-55",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Phản ứng cộng HCl vào liên kết đôi C=C trong mạch cao su thiên nhiên thuộc loại phản ứng nào?",
    "options": [
      "Phản ứng giữ nguyên mạch",
      "Phản ứng cắt mạch",
      "Phản ứng tăng mạch",
      "Phản ứng trùng ngưng"
    ],
    "answer": 0,
    "explain": "Phản ứng cộng vào nối đôi không làm đứt hay nối thêm mạch chính nên là phản ứng giữ nguyên mạch."
  },
  {
    "id": "mcq-56",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Quá trình đun nóng nhựa rezol (mạch không nhánh) chuyển thành nhựa rezit (mạng không gian) thuộc loại phản ứng nào?",
    "options": [
      "Phản ứng tăng mạch (khâu mạch)",
      "Phản ứng cắt mạch",
      "Phản ứng giữ nguyên mạch",
      "Phản ứng thủy phân"
    ],
    "answer": 0,
    "explain": "Các mạch polymer liên kết ngang với nhau tạo mạng không gian là phản ứng tăng mạch (khâu mạch)."
  },
  {
    "id": "mcq-57",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Phát biểu nào sau đây ĐÚNG về tính chất vật lý chung của hầu hết các polymer?",
    "options": [
      "Là chất lỏng, dễ bay hơi",
      "Có nhiệt độ nóng chảy xác định rất rõ",
      "Là chất rắn, không bay hơi, không có nhiệt độ nóng chảy xác định",
      "Tan rất tốt trong nước lạnh"
    ],
    "answer": 2,
    "explain": "Polymer là hỗn hợp các đại phân tử có hệ số n khác nhau nên là chất rắn, không bay hơi và nóng chảy trong một khoảng nhiệt độ."
  },
  {
    "id": "mcq-58",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Dãy nào sau đây gồm các polymer ĐỀU được điều chế bằng phản ứng trùng hợp?",
    "options": [
      "PE, PVC, PS, tơ nitron",
      "PE, nylon-6,6, PVC, PP",
      "Tơ lapsan, nylon-6,6, PPF",
      "Cellulose, PE, PS, cao su buna"
    ],
    "answer": 0,
    "explain": "PE, PVC, PS và tơ nitron đều được tổng hợp bằng phản ứng trùng hợp từ các monomer có nối đôi C=C."
  },
  {
    "id": "mcq-59",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Dãy nào sau đây gồm các polymer ĐỀU được điều chế bằng phản ứng trùng ngưng?",
    "options": [
      "Nylon-6,6, tơ lapsan (PET), nhựa PPF",
      "PE, PP, PVC",
      "Cao su buna, PS, PMMA",
      "Tơ nitron, Teflon, cao su isopren"
    ],
    "answer": 0,
    "explain": "Nylon-6,6, PET (tơ lapsan) và nhựa PPF đều được điều chế bằng phản ứng trùng ngưng tách H2O."
  },
  {
    "id": "mcq-60",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Khái niệm 'đồng trùng hợp' dùng để chỉ quá trình nào sau đây?",
    "options": [
      "Trùng hợp đồng thời từ hai hay nhiều loại monomer khác nhau",
      "Trùng ngưng hai loại amino acid giống nhau",
      "Thủy phân polymer trong kiềm",
      "Đun nóng polymer với lưu huỳnh"
    ],
    "answer": 0,
    "explain": "Đồng trùng hợp kết hợp từ 2 loại monomer trở lên (như buta-1,3-diene và styrene tạo cao su buna-S)."
  },
  {
    "id": "mcq-61",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây chỉ chứa hai nguyên tố carbon và hydrogen?",
    "options": [
      "Polystyrene (PS)",
      "Poly(vinyl chloride) (PVC)",
      "Tơ nitron",
      "Nylon-6,6"
    ],
    "answer": 0,
    "explain": "PS (-CH2-CH(C6H5)-)n chỉ gồm C và H; PVC có Cl; tơ nitron có N; nylon-6,6 có N và O."
  },
  {
    "id": "mcq-62",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây có chứa nguyên tố nitrogen (N) trong phân tử?",
    "options": [
      "Tơ nitron (olon)",
      "Polyethylene (PE)",
      "Cao su buna",
      "Thủy tinh hữu cơ (PMMA)"
    ],
    "answer": 0,
    "explain": "Tơ nitron là polyacrylonitrile (-CH2-CH(CN)-)n chứa nguyên tố N."
  },
  {
    "id": "mcq-63",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây có chứa nguyên tố fluorine (F)?",
    "options": [
      "Teflon (PTFE)",
      "PVC",
      "PMMA",
      "Cao su chloroprene"
    ],
    "answer": 0,
    "explain": "Teflon là poly(tetrafluoroethylene) (-CF2-CF2-)n chứa nguyên tố fluorine."
  },
  {
    "id": "mcq-64",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây KHÔNG tan trong nước nhưng tan trong xăng, benzene tạo dung dịch nhớt?",
    "options": [
      "Cao su thiên nhiên chưa lưu hóa",
      "Cao su lưu hóa",
      "Nhựa bakelite (rezit)",
      "Cellulose"
    ],
    "answer": 0,
    "explain": "Cao su thiên nhiên mạch thẳng chưa lưu hóa tan được trong xăng, benzene (dùng làm nhựa vá săm)."
  },
  {
    "id": "mcq-65",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Chất nào sau đây có thể tự tham gia phản ứng trùng ngưng tạo polymer?",
    "options": [
      "H<sub>2</sub>N-(CH<sub>2</sub>)<sub>5</sub>-COOH (ε-aminocaproic acid)",
      "CH<sub>3</sub>-CH<sub>2</sub>-NH<sub>2</sub>",
      "CH<sub>3</sub>-COOH",
      "CH<sub>2</sub>=CH<sub>2</sub>"
    ],
    "answer": 0,
    "explain": "ε-aminocaproic acid có đủ 2 nhóm chức -NH2 và -COOH nên tự trùng ngưng tạo nylon-6."
  },
  {
    "id": "mcq-66",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Tại sao nhựa mạng không gian (bakelite, cao su lưu hóa) KHÔNG nóng chảy khi đun nóng?",
    "options": [
      "Vì các mạch polymer liên kết chặt chẽ bằng liên kết cộng hóa trị theo mọi hướng",
      "Vì phân tử khối quá nhỏ",
      "Vì dễ tan trong không khí",
      "Vì không chứa carbon"
    ],
    "answer": 0,
    "explain": "Cấu trúc mạng không gian giữ chặt các mạch nên không trượt lên nhau được; đun nóng mạnh sẽ bị phân hủy."
  },
  {
    "id": "mcq-67",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Phản ứng nào dùng để điều chế poly(vinyl alcohol) trong công nghiệp?",
    "options": [
      "Thủy phân poly(vinyl acetate) trong môi trường kiềm",
      "Trùng hợp trực tiếp vinyl alcohol (CH<sub>2</sub>=CH-OH)",
      "Trùng ngưng ethanol",
      "Oxi hóa polyethylene"
    ],
    "answer": 0,
    "explain": "Vinyl alcohol không bền nên phải điều chế poly(vinyl alcohol) gián tiếp qua thủy phân poly(vinyl acetate)."
  },
  {
    "id": "mcq-68",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Tơ nào sau đây có thể điều chế bằng CẢ trùng hợp mở vòng lẫn trùng ngưng?",
    "options": [
      "Tơ capron (nylon-6)",
      "Tơ nitron",
      "Nylon-6,6",
      "Tơ visco"
    ],
    "answer": 0,
    "explain": "Tơ capron điều chế được bằng trùng hợp mở vòng caprolactam hoặc trùng ngưng ε-aminocaproic acid."
  },
  {
    "id": "mcq-69",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Đặc điểm của nhựa nhiệt dẻo (như PE, PP, PVC) là gì?",
    "options": [
      "Nóng chảy khi đun nóng và đóng rắn lại khi để nguội, có thể tái chế nhiều lần",
      "Không nóng chảy khi đun nóng",
      "Luôn có cấu trúc mạng không gian",
      "Chỉ tan trong nước sôi"
    ],
    "answer": 0,
    "explain": "Nhựa nhiệt dẻo có mạch không nhánh hoặc ít nhánh nên nóng chảy khi đun và tái chế được."
  },
  {
    "id": "mcq-70",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Polymer nào sau đây thuộc loại nhựa nhiệt rắn?",
    "options": [
      "Poly(phenol-formaldehyde) (PPF / Bakelite)",
      "Polyethylene (PE)",
      "Polypropylene (PP)",
      "Polystyrene (PS)"
    ],
    "answer": 0,
    "explain": "PPF (bakelite) có cấu trúc mạng không gian nên là nhựa nhiệt rắn, không nóng chảy và không tái chế được."
  },
  {
    "id": "mcq-71",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Vật liệu composite thường gồm hai thành phần chính nào?",
    "options": [
      "Vật liệu nền (polymer) và vật liệu cốt (sợi thủy tinh, sợi carbon, bột gỗ...)",
      "Kim loại kiềm và muối ăn",
      "Nước cất và tinh bột",
      "Khí hiếm và dung môi hữu cơ"
    ],
    "answer": 0,
    "explain": "Composite gồm vật liệu nền liên kết với vật liệu cốt để tạo vật liệu nhẹ nhưng siêu bền."
  },
  {
    "id": "mcq-72",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Vật liệu composite nền polymer cốt sợi carbon thường dùng chế tạo vỏ máy bay, vợt thể thao cao cấp nhờ ưu điểm nào?",
    "options": [
      "Trọng lượng rất nhẹ nhưng độ bền cơ học và độ cứng cực cao",
      "Rất nặng để giữ thăng bằng",
      "Dễ bị gỉ sét trong nước biển",
      "Nóng chảy ngay ở 50°C"
    ],
    "answer": 0,
    "explain": "Composite sợi carbon nổi bật với khối lượng riêng nhỏ nhưng độ bền kéo và độ cứng vượt trội."
  },
  {
    "id": "mcq-73",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Keo dán epoxy hai thành phần có độ kết dính rất cao gồm nhựa epoxy và thành phần thứ hai là gì?",
    "options": [
      "Chất đóng rắn (thường là các amine)",
      "Nước vôi trong",
      "Khí CO<sub>2</sub>",
      "Dầu khoáng"
    ],
    "answer": 0,
    "explain": "Khi trộn nhựa epoxy với chất đóng rắn (amine), phản ứng khâu mạch tạo mạng không gian bám dính rất chắc."
  },
  {
    "id": "mcq-74",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Keo dán poly(urea-formaldehyde) dùng nhiều trong công nghiệp gỗ ép được tổng hợp từ hai chất nào?",
    "options": [
      "Urea và formaldehyde",
      "Phenol và ethylene",
      "Styrene và acrylonitrile",
      "Ethylene glycol và adipic acid"
    ],
    "answer": 0,
    "explain": "Keo poly(urea-formaldehyde) được điều chế bằng phản ứng trùng ngưng urea ((NH2)2CO) và formaldehyde (HCHO)."
  },
  {
    "id": "mcq-75",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Nhựa vá săm (keo vá ruột xe) là dung dịch keo của polymer nào hòa tan trong xăng/toluene?",
    "options": [
      "Cao su thiên nhiên",
      "Nhựa bakelite",
      "Teflon",
      "Nylon-6,6"
    ],
    "answer": 0,
    "explain": "Nhựa vá săm là dung dịch keo của cao su thiên nhiên trong dung môi hữu cơ dễ bay hơi."
  },
  {
    "id": "mcq-76",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Keo dán hồ tinh bột thuộc loại keo dán nào?",
    "options": [
      "Keo dán tự nhiên",
      "Keo dán tổng hợp epoxy",
      "Vật liệu composite",
      "Nhựa nhiệt rắn"
    ],
    "answer": 0,
    "explain": "Hồ tinh bột chế từ tinh bột thiên nhiên là keo dán tự nhiên phổ biến để dán giấy."
  },
  {
    "id": "mcq-77",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Hạt vi nhựa (microplastics, kích thước < 5 mm) gây hại cho hệ sinh thái biển chủ yếu vì sao?",
    "options": [
      "Sinh vật biển dễ ăn nhầm, tích tụ trong chuỗi thức ăn và hấp phụ chất độc hữu cơ",
      "Làm nước biển đóng băng nhanh hơn",
      "Tăng lượng oxygen trong nước",
      "Cung cấp dinh dưỡng cho san hô"
    ],
    "answer": 0,
    "explain": "Vi nhựa xâm nhập vào sinh vật biển, đi ngược lên chuỗi thức ăn và mang theo chất độc bám trên bề mặt."
  },
  {
    "id": "mcq-78",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Sản phẩm 'hộp bã mía' thay thế hộp xốp PS có thành phần polymer chính là gì?",
    "options": [
      "Cellulose (polymer thiên nhiên phân hủy sinh học)",
      "Polystyrene",
      "Poly(vinyl chloride)",
      "Teflon"
    ],
    "answer": 0,
    "explain": "Sợi bã mía giàu cellulose tự nhiên, chịu nhiệt tốt và dễ phân hủy sinh học."
  },
  {
    "id": "mcq-79",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Khi đốt cháy rác thải nhựa PVC ngoài trời, khí độc nào sinh ra gây ô nhiễm và mưa acid?",
    "options": [
      "Khí HCl (và nguy cơ sinh dioxin)",
      "Khí O<sub>2</sub>",
      "Khí N<sub>2</sub>",
      "Khí H<sub>2</sub>"
    ],
    "answer": 0,
    "explain": "PVC chứa chlorine nên khi đốt sinh ra khí HCl ăn mòn, độc hại và có thể sinh dioxin."
  },
  {
    "id": "mcq-80",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Phần 1: Chất dẻo & Môi trường",
    "q": "Tính chất vật lý nào giúp PE và PVC được dùng phổ biến làm vỏ bọc dây cáp điện?",
    "options": [
      "Tính cách điện tốt và bền cơ học",
      "Tính dẫn điện cao",
      "Tính tan tốt trong nước",
      "Tính dễ bay hơi"
    ],
    "answer": 0,
    "explain": "PE và PVC cách điện rất tốt, không thấm nước nên thích hợp làm vỏ bọc dây dẫn điện."
  },
  {
    "id": "mcq-81",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Poly(methyl methacrylate) (PMMA) dùng làm thủy tinh hữu cơ (Plexiglas) được trùng hợp từ monomer nào?",
    "options": [
      "Methyl methacrylate (CH<sub>2</sub>=C(CH<sub>3</sub>)-COOCH<sub>3</sub>)",
      "Methyl acrylate",
      "Vinyl acetate",
      "Acrylic acid"
    ],
    "answer": 0,
    "explain": "Trùng hợp methyl methacrylate tạo PMMA trong suốt, truyền sáng tốt hơn 90%."
  },
  {
    "id": "mcq-82",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Thủy tinh hữu cơ (PMMA) được dùng làm kính máy bay, kính bảo hộ, đèn ô tô vì ưu điểm nào?",
    "options": [
      "Trong suốt, truyền sáng tốt, nhẹ và khó vỡ hơn thủy tinh vô cơ",
      "Mềm dẻo như cao su",
      "Dẫn điện rất tốt",
      "Tan hoàn toàn trong nước nóng"
    ],
    "answer": 0,
    "explain": "PMMA nhẹ, trong suốt và bền va đập tốt hơn thủy tinh silicat thông thường."
  },
  {
    "id": "mcq-83",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Polymer nào bền nhiệt, bền hóa chất rất cao, thường dùng tráng lớp chống dính trên chảo?",
    "options": [
      "Poly(tetrafluoroethylene) (Teflon)",
      "Polystyrene (PS)",
      "Poly(vinyl chloride) (PVC)",
      "Polypropylene (PP)"
    ],
    "answer": 0,
    "explain": "Teflon (-CF2-CF2-)n có liên kết C–F rất bền, chịu nhiệt và chống dính vượt trội."
  },
  {
    "id": "mcq-84",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Công thức hóa học của monomer dùng điều chế nhựa Teflon (PTFE) là gì?",
    "options": [
      "CF<sub>2</sub>=CF<sub>2</sub>",
      "CH<sub>2</sub>=CHCl",
      "CH<sub>2</sub>=CF<sub>2</sub>",
      "CCl<sub>2</sub>=CCl<sub>2</sub>"
    ],
    "answer": 0,
    "explain": "Teflon được trùng hợp từ tetrafluoroethylene (CF2=CF2)."
  },
  {
    "id": "mcq-85",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Công thức mắt xích của Poly(vinyl chloride) (PVC) là gì?",
    "options": [
      "-CH<sub>2</sub>-CH(Cl)-",
      "-CH<sub>2</sub>-CH<sub>2</sub>-",
      "-CH<sub>2</sub>-CH(CH<sub>3</sub>)-",
      "-CF<sub>2</sub>-CF<sub>2</sub>-"
    ],
    "answer": 0,
    "explain": "Trùng hợp vinyl chloride (CH2=CHCl) tạo mắt xích -CH2-CH(Cl)-."
  },
  {
    "id": "mcq-86",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Polypropylene (PP – số 5) được điều chế bằng phản ứng trùng hợp monomer nào?",
    "options": [
      "Propylene (CH<sub>2</sub>=CH-CH<sub>3</sub>)",
      "Ethylene",
      "Buta-1,3-diene",
      "Styrene"
    ],
    "answer": 0,
    "explain": "Trùng hợp propylene tạo polypropylene (PP) có công thức (-CH2-CH(CH3)-)n."
  },
  {
    "id": "mcq-87",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Polystyrene (PS – số 6) được điều chế bằng phản ứng trùng hợp monomer nào?",
    "options": [
      "Styrene (C<sub>6</sub>H<sub>5</sub>-CH=CH<sub>2</sub>)",
      "Vinyl acetate",
      "Methyl methacrylate",
      "Tetrafluoroethylene"
    ],
    "answer": 0,
    "explain": "Trùng hợp styrene (vinylbenzene) tạo polystyrene (PS)."
  },
  {
    "id": "mcq-88",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhựa novolac (dạng mạch không nhánh của PPF) được điều chế từ phenol dư và formaldehyde với xúc tác nào?",
    "options": [
      "Xúc tác acid",
      "Xúc tác Na kim loại",
      "Xúc tác bột sắt",
      "Không cần đun nóng"
    ],
    "answer": 0,
    "explain": "Đun nóng phenol dư với formaldehyde có xúc tác acid thu được nhựa novolac."
  },
  {
    "id": "mcq-89",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Theo tài liệu 7 ký hiệu nhựa RIC, nhựa số 2 (HDPE) chịu nhiệt khá tốt lên tới khoảng bao nhiêu độ C?",
    "options": [
      "110°C",
      "50°C",
      "70°C",
      "250°C"
    ],
    "answer": 0,
    "explain": "Nhựa HDPE (số 2) chịu nhiệt khá tốt lên tới 110°C, an toàn cao và dễ tái chế nhất."
  },
  {
    "id": "mcq-90",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhựa số 4 (LDPE) bắt đầu nóng chảy ở khoảng nhiệt độ nào?",
    "options": [
      "70°C – 80°C",
      "130°C – 160°C",
      "200°C – 220°C",
      "30°C – 40°C"
    ],
    "answer": 0,
    "explain": "LDPE an toàn ở nhiệt độ thường nhưng chịu nhiệt kém, nóng chảy ở khoảng 70°C – 80°C."
  },
  {
    "id": "mcq-91",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Theo tài liệu, dấu hiệu nhận biết hộp nhựa số 5 (PP) đã bị lão hóa và cần thay mới là gì?",
    "options": [
      "Bề mặt bên trong trầy xước sâu, ngả màu đục hoặc bám mùi thức ăn lâu ngày",
      "Hộp trở nên trong suốt hơn",
      "Hộp nặng gấp đôi",
      "Hộp tự tan trong nước"
    ],
    "answer": 0,
    "explain": "Trầy xước sâu, ngả đục và bám mùi là dấu hiệu mạch polymer PP đã bị lão hóa."
  },
  {
    "id": "mcq-92",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nhựa sinh học PLA (thuộc nhóm số 7) có nhược điểm nào cần lưu ý khi sử dụng?",
    "options": [
      "Chịu nhiệt kém, không dùng được trong lò vi sóng",
      "Chứa hàm lượng lớn BPA",
      "Không bao giờ phân hủy sinh học",
      "Giải phóng khí chlorine khi gặp nước"
    ],
    "answer": 0,
    "explain": "PLA an toàn và thân thiện môi trường nhưng chịu nhiệt kém nên không dùng trong lò vi sóng."
  },
  {
    "id": "mcq-93",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "So sánh độ an toàn với lò vi sóng (khi có nhãn Microwave Safe), loại nhựa nào sau đây là lựa chọn đúng?",
    "options": [
      "Nhựa số 5 (PP)",
      "Nhựa số 1 (PET)",
      "Nhựa số 3 (PVC)",
      "Nhựa số 6 (PS)"
    ],
    "answer": 0,
    "explain": "Nhựa PP số 5 chịu nhiệt 130–160°C, là loại nhựa an toàn để hâm nóng trong lò vi sóng."
  },
  {
    "id": "mcq-94",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Kim loại nặng nào có nguy cơ thôi nhiễm từ chai nhựa PET (số 1) khi đựng nước nóng hoặc tái sử dụng nhiều lần?",
    "options": [
      "Antimony (Sb)",
      "Vàng (Au)",
      "Bạc (Ag)",
      "Sắt (Fe)"
    ],
    "answer": 0,
    "explain": "Tái sử dụng chai PET nhiều lần hoặc đựng nước >70°C làm tăng nguy cơ thôi nhiễm antimony."
  },
  {
    "id": "mcq-95",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Trong 7 loại nhựa RIC, loại nhựa nào được mệnh danh là dễ tái chế nhất và thường dùng làm bình sữa tắm, chai nước giặt, chai sữa tươi?",
    "options": [
      "Nhựa số 2 (HDPE)",
      "Nhựa số 3 (PVC)",
      "Nhựa số 6 (PS)",
      "Nhựa số 7 (PC)"
    ],
    "answer": 0,
    "explain": "HDPE (số 2) trơ hóa học, độ an toàn cao và là loại nhựa dễ tái chế nhất."
  },
  {
    "id": "mcq-96",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Chất nào sau đây có nguy cơ giải phóng khi nhựa PVC (số 3) gặp nhiệt độ cao, được xếp vào nhóm tác nhân gây ung thư?",
    "options": [
      "Monomer vinyl chloride",
      "Glucose",
      "Ethanol",
      "Khí nitrogen"
    ],
    "answer": 0,
    "explain": "PVC gặp nhiệt cao có nguy cơ giải phóng monomer vinyl chloride (tác nhân gây ung thư)."
  },
  {
    "id": "mcq-97",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Vì sao không nên dùng màng bọc thực phẩm LDPE (số 4) bọc trực tiếp thức ăn đang sôi hoặc đồ chiên rán nhiều dầu mỡ nóng?",
    "options": [
      "Vì LDPE chịu nhiệt kém (nóng chảy ở 70°C – 80°C)",
      "Vì LDPE chứa nhiều BPA",
      "Vì LDPE quá cứng không bọc được",
      "Vì LDPE phát nổ khi gặp dầu ăn"
    ],
    "answer": 0,
    "explain": "LDPE nóng chảy ở 70–80°C nên chỉ an toàn khi bọc thực phẩm ở nhiệt độ thường hoặc trong tủ lạnh."
  },
  {
    "id": "mcq-98",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Thành phần nào trong quy trình sản xuất PVC khép kín từ ethylene giúp giảm ô nhiễm môi trường và tăng hiệu suất?",
    "options": [
      "Oxi hóa khí HCl thải ra thành Cl<sub>2</sub> để quay vòng tái sử dụng",
      "Thải trực tiếp khí HCl ra không khí",
      "Đốt bỏ toàn bộ PVC dư",
      "Ngâm PVC trong xăng"
    ],
    "answer": 0,
    "explain": "Phản ứng 4HCl + O2 (500°C) → 2Cl2 + 2H2O tái thu hồi Cl2, hạn chế khí thải HCl gây ô nhiễm."
  },
  {
    "id": "mcq-99",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Trong sơ đồ sản xuất PVC từ ethylene: CH<sub>2</sub>=CH<sub>2</sub> + Cl<sub>2</sub> → ClCH<sub>2</sub>-CH<sub>2</sub>Cl → CH<sub>2</sub>=CH-Cl → PVC, phản ứng (1) và (2) lần lượt là:",
    "options": [
      "Phản ứng cộng và phản ứng tách",
      "Phản ứng thế và phản ứng cộng",
      "Phản ứng trùng ngưng và phản ứng tách",
      "Phản ứng thủy phân và phản ứng cộng"
    ],
    "answer": 0,
    "explain": "Ethylene cộng Cl2 tạo 1,2-dichloroethane (cộng); sau đó tách HCl ở 500°C tạo vinyl chloride (tách)."
  },
  {
    "id": "mcq-100",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Nắp chai nước suối thường được làm từ loại nhựa nào (có giá trị tái chế khác thân chai PET)?",
    "options": [
      "Nhựa PP (số 5) hoặc HDPE (số 2)",
      "Nhựa PS (số 6)",
      "Nhựa PVC (số 3)",
      "Nhựa bakelite"
    ],
    "answer": 0,
    "explain": "Thân chai thường làm bằng PET (số 1), còn nắp chai thường bằng PP (số 5) hoặc HDPE (số 2) nên cần tách riêng khi tái chế."
  },
  {
    "id": "mcq-101",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Loại nhựa nào trong nhóm số 7 (OTHER) thường được dùng thay thế PC để làm bình nước cá nhân an toàn không chứa BPA?",
    "options": [
      "Nhựa Tritan (BPA-Free)",
      "Nhựa PVC mềm",
      "Nhựa PS xốp",
      "Nhựa bakelite"
    ],
    "answer": 0,
    "explain": "Tài liệu khuyến nghị dùng bình nước inox, nhựa PP (số 5) hoặc nhựa Tritan (số 7, BPA-Free)."
  },
  {
    "id": "mcq-102",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Khay đựng thịt cá tươi sống trong siêu thị, hộp cơm xốp trắng và muỗng nĩa nhựa dùng 1 lần chủ yếu làm từ:",
    "options": [
      "Nhựa số 6 (PS – Polystyrene)",
      "Nhựa số 2 (HDPE)",
      "Nhựa số 5 (PP)",
      "Nhựa số 4 (LDPE)"
    ],
    "answer": 0,
    "explain": "PS dạng xốp siêu nhẹ cách nhiệt hoặc dạng cứng giòn dùng làm hộp xốp, khay thực phẩm và muỗng nĩa dùng 1 lần."
  },
  {
    "id": "mcq-103",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Khi mua đồ ăn nóng mang về, vật liệu nào sau đây an toàn nhất để đựng thức ăn thay cho hộp xốp PS?",
    "options": [
      "Hộp thủy tinh chịu nhiệt, hộp inox 304, gốm sứ hoặc hộp nhựa PP (số 5)",
      "Hộp nhựa PVC (số 3)",
      "Chai nhựa PET (số 1) cắt đôi",
      "Túi nylon mỏng không rõ nguồn gốc"
    ],
    "answer": 0,
    "explain": "Thủy tinh chịu nhiệt, inox 304, gốm sứ hoặc nhựa PP số 5 chịu nhiệt tốt và an toàn cho sức khỏe."
  },
  {
    "id": "mcq-104",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Để phân loại rác nhựa tái chế tại nguồn hiệu quả, nên tách riêng nhóm nào sau đây?",
    "options": [
      "Vỏ chai PET (số 1), nắp chai (PP/HDPE) và túi nilon sạch (số 4)",
      "Trộn chung vỏ chai với thức ăn thừa",
      "Trộn chung hộp xốp dính dầu mỡ với chai PET sạch",
      "Gom chung nhựa với pin cũ"
    ],
    "answer": 0,
    "explain": "Phân loại riêng vỏ chai PET, nắp chai PP/HDPE và túi nilon sạch giúp nâng cao chất lượng lô tái chế."
  },
  {
    "id": "mcq-105",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Phần 2: 7 Ký hiệu nhựa RIC",
    "q": "Tại sao cần tráng sơ chai lọ nhựa trước khi bỏ vào thùng rác tái chế?",
    "options": [
      "Tránh mùi hôi, nấm mốc và cặn thực phẩm làm hỏng cả lô nhựa tái chế",
      "Để làm nhựa nóng chảy nhanh hơn",
      "Để chuyển PET thành HDPE",
      "Để tăng khối lượng chai nhựa"
    ],
    "answer": 0,
    "explain": "Chất lỏng/thức ăn thừa gây mùi hôi, nấm mốc làm nhiễm bẩn và hỏng cả lô nhựa thu gom tái chế."
  },
  {
    "id": "mcq-106",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Đặc điểm cấu tạo chung của các polymer dùng làm tơ là gì?",
    "options": [
      "Mạch không phân nhánh, xếp song song, tương đối bền với dung môi thông thường",
      "Cấu trúc mạng không gian cứng giòn",
      "Mạch phân nhánh dày đặc",
      "Phân tử khối rất nhỏ"
    ],
    "answer": 0,
    "explain": "Polymer làm tơ cần có mạch thẳng, xếp song song để kéo thành sợi mảnh, dai và bền."
  },
  {
    "id": "mcq-107",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Dãy nào sau đây chỉ gồm các loại tơ THIÊN NHIÊN?",
    "options": [
      "Bông, đay, tơ tằm, len lông cừu",
      "Tơ tằm, tơ visco, bông",
      "Nylon-6,6, len, tơ capron",
      "Tơ cellulose acetate, tơ tằm, bông"
    ],
    "answer": 0,
    "explain": "Bông, đay (cellulose) và tơ tằm, len (protein) đều là tơ thiên nhiên."
  },
  {
    "id": "mcq-108",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Dãy nào sau đây chỉ gồm các loại tơ TỔNG HỢP?",
    "options": [
      "Tơ capron, nylon-6,6, tơ nitron, tơ lapsan",
      "Tơ visco, tơ capron, tơ nitron",
      "Tơ tằm, nylon-6,6, tơ acetate",
      "Bông, tơ lapsan, nylon-6,6"
    ],
    "answer": 0,
    "explain": "Tơ capron, nylon-6,6, tơ nitron và tơ lapsan đều là tơ tổng hợp hoàn toàn."
  },
  {
    "id": "mcq-109",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cặp tơ nào sau đây đều thuộc loại tơ bán tổng hợp (nhân tạo)?",
    "options": [
      "Tơ visco và tơ cellulose acetate",
      "Tơ tằm và bông",
      "Nylon-6,6 và tơ nitron",
      "Tơ capron và len"
    ],
    "answer": 0,
    "explain": "Tơ visco và tơ cellulose acetate được chế biến hóa học từ cellulose tự nhiên."
  },
  {
    "id": "mcq-110",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng giữa hai chất nào?",
    "options": [
      "Hexamethylenediamine và adipic acid",
      "Ethylene và styrene",
      "Caprolactam và nước",
      "Acrylonitrile và buta-1,3-diene"
    ],
    "answer": 0,
    "explain": "Trùng ngưng H2N-(CH2)6-NH2 và HOOC-(CH2)4-COOH thu được nylon-6,6."
  },
  {
    "id": "mcq-111",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Con số '6,6' trong tên gọi của tơ nylon-6,6 có ý nghĩa gì?",
    "options": [
      "Mỗi monomer (hexamethylenediamine và adipic acid) đều có 6 nguyên tử carbon",
      "Polymer chỉ gồm 66 mắt xích",
      "Nhiệt độ nóng chảy là 66°C",
      "Độ bền gấp 6,6 lần sợi bông"
    ],
    "answer": 0,
    "explain": "Cả hai monomer tạo nên nylon-6,6 đều chứa đúng 6 nguyên tử carbon."
  },
  {
    "id": "mcq-112",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Tơ nitron (olon) dai, giữ nhiệt tốt dùng dệt áo len ấm được trùng hợp từ monomer nào?",
    "options": [
      "Acrylonitrile (CH<sub>2</sub>=CH-CN)",
      "Vinyl chloride",
      "Styrene",
      "Isoprene"
    ],
    "answer": 0,
    "explain": "Trùng hợp acrylonitrile (vinyl cyanide) thu được polyacrylonitrile dùng kéo sợi tơ nitron."
  },
  {
    "id": "mcq-113",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Tơ lapsan (tơ polyester / PET) được điều chế bằng phản ứng trùng ngưng giữa hai chất nào?",
    "options": [
      "Terephthalic acid và ethylene glycol",
      "Adipic acid và hexamethylenediamine",
      "Phenol và formaldehyde",
      "Acrylic acid và ethanol"
    ],
    "answer": 0,
    "explain": "Trùng ngưng terephthalic acid với ethylene glycol tạo poly(ethylene terephthalate) (PET / tơ lapsan)."
  },
  {
    "id": "mcq-114",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Vì sao quần áo làm từ tơ polyamide (nylon-6, nylon-6,6) và tơ tằm KÉM BỀN trong môi trường acid mạnh hoặc kiềm mạnh?",
    "options": [
      "Vì chứa liên kết amide/peptide (-CO-NH-) dễ bị thủy phân",
      "Vì tan ngay trong nước lạnh",
      "Vì chứa nhiều nối đôi C=C",
      "Vì bị lưu hóa bởi kiềm"
    ],
    "answer": 0,
    "explain": "Các liên kết -CO-NH- trong mạch chính dễ bị thủy phân cắt mạch trong acid hoặc kiềm mạnh."
  },
  {
    "id": "mcq-115",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cách đơn giản để phân biệt vải dệt từ tơ tằm (protein) với vải dệt từ sợi bông (cellulose) là gì?",
    "options": [
      "Đốt mẫu sợi: tơ tằm có mùi khét như tóc cháy, sợi bông cháy không có mùi khét",
      "Ngâm vào nước lạnh: sợi bông tan hết",
      "Sờ tay: tơ tằm cứng như sắt",
      "Nhúng vào xăng: tơ tằm tan ngay"
    ],
    "answer": 0,
    "explain": "Tơ tằm có bản chất protein nên khi đốt có mùi khét đặc trưng giống tóc/lông cháy."
  },
  {
    "id": "mcq-116",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Tơ capron (nylon-6) có thể được điều chế bằng phản ứng trùng hợp mở vòng chất nào?",
    "options": [
      "Caprolactam",
      "Adipic acid",
      "Acrylonitrile",
      "Vinyl acetate"
    ],
    "answer": 0,
    "explain": "Trùng hợp mở vòng caprolactam thu được tơ capron (-NH-(CH2)5-CO-)n."
  },
  {
    "id": "mcq-117",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Tơ enang (nylon-7) được điều chế bằng phản ứng trùng ngưng monomer nào?",
    "options": [
      "ω-aminoenantoic acid (H<sub>2</sub>N-(CH<sub>2</sub>)<sub>6</sub>-COOH)",
      "ε-aminocaproic acid",
      "Adipic acid",
      "Acrylonitrile"
    ],
    "answer": 0,
    "explain": "ω-aminoenantoic acid có 7 nguyên tử C, trùng ngưng tạo tơ nylon-7 (enang)."
  },
  {
    "id": "mcq-118",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Loại tơ nào sau đây thuộc nhóm tơ polyamide?",
    "options": [
      "Nylon-6,6, tơ capron và tơ enang",
      "Tơ nitron và tơ visco",
      "Tơ lapsan và tơ cellulose acetate",
      "Bông và đay"
    ],
    "answer": 0,
    "explain": "Nylon-6 (capron), nylon-6,6 và nylon-7 (enang) đều chứa nhóm amide -CO-NH-."
  },
  {
    "id": "mcq-119",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Loại tơ nào sau đây KHÔNG thuộc nhóm tơ polyamide?",
    "options": [
      "Tơ nitron (olon)",
      "Tơ capron",
      "Nylon-6,6",
      "Tơ enang"
    ],
    "answer": 0,
    "explain": "Tơ nitron là polyacrylonitrile, thuộc nhóm tơ vinyl/acrylic, không chứa nhóm amide."
  },
  {
    "id": "mcq-120",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Tơ cellulose acetate được sản xuất bằng cách cho cellulose phản ứng với chất nào?",
    "options": [
      "Anhydride acetic ((CH<sub>3</sub>CO)<sub>2</sub>O)",
      "Dung dịch NaOH loãng",
      "Khí chlorine",
      "Formaldehyde"
    ],
    "answer": 0,
    "explain": "Este hóa cellulose bằng anhydride acetic tạo cellulose diacetate/triacetate dùng kéo sợi."
  },
  {
    "id": "mcq-121",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Nguyên liệu thiên nhiên chính để sản xuất tơ visco là gì?",
    "options": [
      "Cellulose (từ gỗ, tre, nứa)",
      "Tinh bột gạo",
      "Dầu mỏ thô",
      "Protein động vật"
    ],
    "answer": 0,
    "explain": "Tơ visco được sản xuất bằng cách chế biến hóa học cellulose từ gỗ, tre, nứa."
  },
  {
    "id": "mcq-122",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Loại tơ nào có nguồn gốc từ động vật (chứa liên kết peptide -CO-NH-)?",
    "options": [
      "Tơ tằm và len lông cừu",
      "Tơ visco và bông",
      "Tơ nitron và nylon-6,6",
      "Sợi đay và gai"
    ],
    "answer": 0,
    "explain": "Tơ tằm và len lông cừu là tơ thiên nhiên nguồn gốc động vật có bản chất protein."
  },
  {
    "id": "mcq-123",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Tính chất đặc trưng nhất giúp phân biệt cao su với chất dẻo và tơ là gì?",
    "options": [
      "Tính đàn hồi (trở lại hình dạng ban đầu khi thôi tác dụng lực)",
      "Giữ nguyên biến dạng khi thôi tác dụng lực",
      "Cứng giòn như thủy tinh",
      "Dẫn điện tốt"
    ],
    "answer": 0,
    "explain": "Cao su là vật liệu polymer có tính đàn hồi cao."
  },
  {
    "id": "mcq-124",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cao su thiên nhiên có thành phần chính là polymer của monomer nào?",
    "options": [
      "Isoprene (2-methylbuta-1,3-diene)",
      "Buta-1,3-diene",
      "Chloroprene",
      "Ethylene"
    ],
    "answer": 0,
    "explain": "Cao su thiên nhiên là cis-1,4-polyisoprene."
  },
  {
    "id": "mcq-125",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Trong cao su thiên nhiên, các mắt xích isoprene liên kết chủ yếu theo cấu hình nào?",
    "options": [
      "cis-1,4-polyisoprene",
      "trans-1,4-polyisoprene",
      "1,2-polyisoprene",
      "3,4-polyisoprene"
    ],
    "answer": 0,
    "explain": "Cấu hình cis-1,4 tạo mạch xoắn cuộn, mang lại tính đàn hồi tuyệt vời cho cao su thiên nhiên."
  },
  {
    "id": "mcq-126",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cao su buna được tổng hợp bằng phản ứng trùng hợp monomer nào (xúc tác Na)?",
    "options": [
      "Buta-1,3-diene",
      "Isoprene",
      "Propylene",
      "Styrene"
    ],
    "answer": 0,
    "explain": "Trùng hợp buta-1,3-diene với xúc tác Na tạo cao su buna."
  },
  {
    "id": "mcq-127",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Trong tên gọi 'cao su buna', hai chữ 'bu' và 'na' bắt nguồn từ đâu?",
    "options": [
      "Monomer buta-1,3-diene và xúc tác sodium (Na)",
      "Butane và khí nitrogen",
      "Tên một thành phố",
      "Butanol và NaCl"
    ],
    "answer": 0,
    "explain": "Buna ghép từ Bu (buta-1,3-diene) và Na (xúc tác kim loại Na)."
  },
  {
    "id": "mcq-128",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cao su buna-S có tính đàn hồi cao, dùng làm lốp xe được đồng trùng hợp từ buta-1,3-diene và chất nào?",
    "options": [
      "Styrene",
      "Lưu huỳnh (S)",
      "Acrylonitrile",
      "Chloroprene"
    ],
    "answer": 0,
    "explain": "Chữ S trong buna-S là viết tắt của Styrene, không phải lưu huỳnh!"
  },
  {
    "id": "mcq-129",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cao su buna-N có tính chống dầu rất tốt được đồng trùng hợp từ buta-1,3-diene và chất nào?",
    "options": [
      "Acrylonitrile",
      "Khí nitrogen (N<sub>2</sub>)",
      "Aniline",
      "Methylamine"
    ],
    "answer": 0,
    "explain": "Đồng trùng hợp buta-1,3-diene với acrylonitrile (CH2=CH-CN) tạo cao su buna-N chống dầu tốt."
  },
  {
    "id": "mcq-130",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cao su chloroprene (neoprene) bền dầu, chịu nhiệt, khó cháy được trùng hợp từ monomer nào?",
    "options": [
      "Chloroprene (CH<sub>2</sub>=C(Cl)-CH=CH<sub>2</sub>)",
      "Vinyl chloride",
      "Isoprene",
      "Buta-1,3-diene"
    ],
    "answer": 0,
    "explain": "Trùng hợp 2-chlorobuta-1,3-diene (chloroprene) tạo cao su chloroprene."
  },
  {
    "id": "mcq-131",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Bản chất hóa học của quá trình lưu hóa cao su (đun cao su với lưu huỳnh) là phản ứng thuộc loại nào?",
    "options": [
      "Phản ứng tăng mạch (khâu mạch) tạo cầu nối disulfide -S-S-",
      "Phản ứng cắt mạch",
      "Phản ứng giữ nguyên mạch",
      "Phản ứng xà phòng hóa"
    ],
    "answer": 0,
    "explain": "Lưu hóa cao su tạo cầu nối -S-S- nối các mạch cao su thành mạng không gian."
  },
  {
    "id": "mcq-132",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "So với cao su sống chưa lưu hóa, cao su đã lưu hóa có ưu điểm nào sau đây?",
    "options": [
      "Đàn hồi hơn, chịu nhiệt, lâu mòn và khó tan trong dung môi hữu cơ hơn",
      "Chảy dính ở nhiệt độ thường",
      "Tan nhanh hơn trong xăng",
      "Mất hoàn toàn tính đàn hồi"
    ],
    "answer": 0,
    "explain": "Cấu trúc mạng không gian sau lưu hóa cải thiện mạnh độ bền cơ học, chịu nhiệt và kháng dung môi."
  },
  {
    "id": "mcq-133",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Vì sao đồ dùng bằng cao su để lâu ngoài nắng gió dễ bị giòn, nứt (lão hóa)?",
    "options": [
      "Vì các liên kết đôi C=C trong mạch dễ bị oxi hóa bởi O<sub>2</sub>, O<sub>3</sub> và tia UV",
      "Vì cao su hòa tan trong nước mưa",
      "Vì cao su hút khí N<sub>2</sub>",
      "Vì cao su chuyển thành tinh bột"
    ],
    "answer": 0,
    "explain": "Liên kết đôi C=C trong mạch cao su bị oxi hóa bởi oxygen/ozone và tia UV gây giòn, nứt."
  },
  {
    "id": "mcq-134",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Do có liên kết đôi C=C trong mạch, cao su thiên nhiên có thể tham gia phản ứng cộng với nhóm chất nào?",
    "options": [
      "H<sub>2</sub>, Cl<sub>2</sub>, HCl",
      "NaOH, KOH",
      "NaCl, KNO<sub>3</sub>",
      "H<sub>2</sub>O ở nhiệt độ thường"
    ],
    "answer": 0,
    "explain": "Cao su thiên nhiên cộng được H2, halogen (Cl2, Br2) và HCl vào các liên kết đôi C=C."
  },
  {
    "id": "mcq-135",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Loại cao su tổng hợp nào thích hợp nhất để chế tạo gioăng, ống dẫn xăng dầu nhờ tính chống dầu vượt trội?",
    "options": [
      "Cao su buna-N hoặc cao su chloroprene",
      "Cao su buna thường",
      "Cao su thiên nhiên chưa lưu hóa",
      "Nhựa PS"
    ],
    "answer": 0,
    "explain": "Buna-N (có nhóm -CN) và chloroprene (có nguyên tử Cl) kháng dầu mỡ và xăng rất tốt."
  },
  {
    "id": "mcq-136",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Cao su isopren tổng hợp có cấu trúc gần giống cao su thiên nhiên được trùng hợp từ monomer nào?",
    "options": [
      "Isoprene (2-methylbuta-1,3-diene)",
      "Buta-1,3-diene",
      "Propylene",
      "Styrene"
    ],
    "answer": 0,
    "explain": "Trùng hợp isoprene với xúc tác đặc biệt thu được cao su isopren."
  },
  {
    "id": "mcq-137",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Trong các loại tơ: tơ tằm, tơ visco, tơ capron, tơ nitron, có bao nhiêu loại thuộc nhóm tơ tổng hợp?",
    "options": [
      "2 (tơ capron và tơ nitron)",
      "1 (chỉ tơ nitron)",
      "3 (tơ visco, capron, nitron)",
      "4 (tất cả)"
    ],
    "answer": 0,
    "explain": "Tơ tằm là thiên nhiên, tơ visco là bán tổng hợp; chỉ tơ capron và tơ nitron là tơ tổng hợp."
  },
  {
    "id": "mcq-138",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Trong các loại tơ: bông, tơ visco, tơ cellulose acetate, tơ lapsan, có bao nhiêu loại có nguồn gốc từ cellulose?",
    "options": [
      "3 (bông, tơ visco, tơ cellulose acetate)",
      "1 (chỉ bông)",
      "2 (bông và tơ visco)",
      "4 (tất cả)"
    ],
    "answer": 0,
    "explain": "Bông là cellulose tự nhiên; tơ visco và tơ cellulose acetate đều chế biến từ cellulose."
  },
  {
    "id": "mcq-139",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Trong các loại cao su: cao su thiên nhiên, cao su buna, cao su buna-S, cao su buna-N, có bao nhiêu loại là cao su tổng hợp?",
    "options": [
      "3 (buna, buna-S, buna-N)",
      "1",
      "2",
      "4"
    ],
    "answer": 0,
    "explain": "Cao su thiên nhiên khai thác từ mủ cây cao su; buna, buna-S và buna-N đều là cao su tổng hợp."
  },
  {
    "id": "mcq-140",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Phần 3: Tơ, Cao su & 3R",
    "q": "Loại tơ nào sau đây bền với nhiệt, bền cơ học, bền với acid hơn tơ nylon và được dùng dệt vải chống nhăn?",
    "options": [
      "Tơ lapsan (polyester / PET)",
      "Tơ tằm",
      "Tơ visco",
      "Sợi đay"
    ],
    "answer": 0,
    "explain": "Tơ lapsan (PET) rất bền cơ học, bền nhiệt, ít nhăn và bền với acid hơn tơ polyamide."
  },
  {
    "id": "mcq-141",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Polyethylene (PE) có công thức (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub> có phân tử khối trung bình là 56 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "2 000",
      "4 000",
      "1 000",
      "3 000"
    ],
    "answer": 0,
    "explain": "Mắt xích của Polyethylene (PE) có M = 28 g/mol → n = 56 000 / 28 = 2 000."
  },
  {
    "id": "mcq-142",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Polyethylene (PE) (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub> gồm trung bình 1 500 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "42 000 g/mol",
      "84 000 g/mol",
      "21 000 g/mol",
      "52 500 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 28 × 1 500 = 42 000 g/mol."
  },
  {
    "id": "mcq-143",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Polypropylene (PP) có công thức (-CH<sub>2</sub>-CH(CH<sub>3</sub>)-)<sub>n</sub> có phân tử khối trung bình là 126 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "3 000",
      "6 000",
      "1 500",
      "4 500"
    ],
    "answer": 0,
    "explain": "Mắt xích của Polypropylene (PP) có M = 42 g/mol → n = 126 000 / 42 = 3 000."
  },
  {
    "id": "mcq-144",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Polypropylene (PP) (-CH<sub>2</sub>-CH(CH<sub>3</sub>)-)<sub>n</sub> gồm trung bình 2 500 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "105 000 g/mol",
      "210 000 g/mol",
      "52 500 g/mol",
      "131 250 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 42 × 2 500 = 105 000 g/mol."
  },
  {
    "id": "mcq-145",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Poly(vinyl chloride) (PVC) có công thức (-CH<sub>2</sub>-CHCl-)<sub>n</sub> có phân tử khối trung bình là 250 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "4 000",
      "8 000",
      "2 000",
      "6 000"
    ],
    "answer": 0,
    "explain": "Mắt xích của Poly(vinyl chloride) (PVC) có M = 62.5 g/mol → n = 250 000 / 62.5 = 4 000."
  },
  {
    "id": "mcq-146",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Poly(vinyl chloride) (PVC) (-CH<sub>2</sub>-CHCl-)<sub>n</sub> gồm trung bình 3 200 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "200 000 g/mol",
      "400 000 g/mol",
      "100 000 g/mol",
      "250 000 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 62.5 × 3 200 = 200 000 g/mol."
  },
  {
    "id": "mcq-147",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Polystyrene (PS) có công thức (-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-)<sub>n</sub> có phân tử khối trung bình là 520 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "5 000",
      "10 000",
      "2 500",
      "7 500"
    ],
    "answer": 0,
    "explain": "Mắt xích của Polystyrene (PS) có M = 104 g/mol → n = 520 000 / 104 = 5 000."
  },
  {
    "id": "mcq-148",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Polystyrene (PS) (-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-)<sub>n</sub> gồm trung bình 4 200 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "436 800 g/mol",
      "873 600 g/mol",
      "218 400 g/mol",
      "546 000 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 104 × 4 200 = 436 800 g/mol."
  },
  {
    "id": "mcq-149",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Thủy tinh hữu cơ (PMMA) có công thức (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-)<sub>n</sub> có phân tử khối trung bình là 600 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "6 000",
      "12 000",
      "3 000",
      "9 000"
    ],
    "answer": 0,
    "explain": "Mắt xích của Thủy tinh hữu cơ (PMMA) có M = 100 g/mol → n = 600 000 / 100 = 6 000."
  },
  {
    "id": "mcq-150",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Thủy tinh hữu cơ (PMMA) (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-)<sub>n</sub> gồm trung bình 5 500 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "550 000 g/mol",
      "1 100 000 g/mol",
      "275 000 g/mol",
      "687 500 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 100 × 5 500 = 550 000 g/mol."
  },
  {
    "id": "mcq-151",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Teflon (PTFE) có công thức (-CF<sub>2</sub>-CF<sub>2</sub>-)<sub>n</sub> có phân tử khối trung bình là 800 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "8 000",
      "16 000",
      "4 000",
      "12 000"
    ],
    "answer": 0,
    "explain": "Mắt xích của Teflon (PTFE) có M = 100 g/mol → n = 800 000 / 100 = 8 000."
  },
  {
    "id": "mcq-152",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Teflon (PTFE) (-CF<sub>2</sub>-CF<sub>2</sub>-)<sub>n</sub> gồm trung bình 6 500 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "650 000 g/mol",
      "1 300 000 g/mol",
      "325 000 g/mol",
      "812 500 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 100 × 6 500 = 650 000 g/mol."
  },
  {
    "id": "mcq-153",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Tơ nitron (Olon) có công thức (-CH<sub>2</sub>-CH(CN)-)<sub>n</sub> có phân tử khối trung bình là 530 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "10 000",
      "20 000",
      "5 000",
      "15 000"
    ],
    "answer": 0,
    "explain": "Mắt xích của Tơ nitron (Olon) có M = 53 g/mol → n = 530 000 / 53 = 10 000."
  },
  {
    "id": "mcq-154",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Tơ nitron (Olon) (-CH<sub>2</sub>-CH(CN)-)<sub>n</sub> gồm trung bình 7 000 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "371 000 g/mol",
      "742 000 g/mol",
      "185 500 g/mol",
      "463 750 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 53 × 7 000 = 371 000 g/mol."
  },
  {
    "id": "mcq-155",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Tơ capron (Nylon-6) có công thức (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-)<sub>n</sub> có phân tử khối trung bình là 1 356 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "12 000",
      "24 000",
      "6 000",
      "18 000"
    ],
    "answer": 0,
    "explain": "Mắt xích của Tơ capron (Nylon-6) có M = 113 g/mol → n = 1 356 000 / 113 = 12 000."
  },
  {
    "id": "mcq-156",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Tơ capron (Nylon-6) (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-)<sub>n</sub> gồm trung bình 8 500 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "960 500 g/mol",
      "1 921 000 g/mol",
      "480 250 g/mol",
      "1 200 625 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 113 × 8 500 = 960 500 g/mol."
  },
  {
    "id": "mcq-157",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Nylon-6,6 có công thức (-NH-(CH<sub>2</sub>)<sub>6</sub>-NH-CO-(CH<sub>2</sub>)<sub>4</sub>-CO-)<sub>n</sub> có phân tử khối trung bình là 3 390 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "15 000",
      "30 000",
      "7 500",
      "22 500"
    ],
    "answer": 0,
    "explain": "Mắt xích của Nylon-6,6 có M = 226 g/mol → n = 3 390 000 / 226 = 15 000."
  },
  {
    "id": "mcq-158",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Nylon-6,6 (-NH-(CH<sub>2</sub>)<sub>6</sub>-NH-CO-(CH<sub>2</sub>)<sub>4</sub>-CO-)<sub>n</sub> gồm trung bình 11 000 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "2 486 000 g/mol",
      "4 972 000 g/mol",
      "1 243 000 g/mol",
      "3 107 500 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 226 × 11 000 = 2 486 000 g/mol."
  },
  {
    "id": "mcq-159",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Cao su buna có công thức (-CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-)<sub>n</sub> có phân tử khối trung bình là 1 080 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "20 000",
      "40 000",
      "10 000",
      "30 000"
    ],
    "answer": 0,
    "explain": "Mắt xích của Cao su buna có M = 54 g/mol → n = 1 080 000 / 54 = 20 000."
  },
  {
    "id": "mcq-160",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Cao su buna (-CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-)<sub>n</sub> gồm trung bình 14 000 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "756 000 g/mol",
      "1 512 000 g/mol",
      "378 000 g/mol",
      "945 000 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 54 × 14 000 = 756 000 g/mol."
  },
  {
    "id": "mcq-161",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Cao su thiên nhiên (polyisoprene) có công thức (-CH<sub>2</sub>-C(CH<sub>3</sub>)=CH-CH<sub>2</sub>-)<sub>n</sub> có phân tử khối trung bình là 170 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "2 500",
      "5 000",
      "1 250",
      "3 750"
    ],
    "answer": 0,
    "explain": "Mắt xích của Cao su thiên nhiên (polyisoprene) có M = 68 g/mol → n = 170 000 / 68 = 2 500."
  },
  {
    "id": "mcq-162",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Cao su thiên nhiên (polyisoprene) (-CH<sub>2</sub>-C(CH<sub>3</sub>)=CH-CH<sub>2</sub>-)<sub>n</sub> gồm trung bình 16 000 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "1 088 000 g/mol",
      "2 176 000 g/mol",
      "544 000 g/mol",
      "1 360 000 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 68 × 16 000 = 1 088 000 g/mol."
  },
  {
    "id": "mcq-163",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Cellulose có công thức (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> có phân tử khối trung bình là 567 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "3 500",
      "7 000",
      "1 750",
      "5 250"
    ],
    "answer": 0,
    "explain": "Mắt xích của Cellulose có M = 162 g/mol → n = 567 000 / 162 = 3 500."
  },
  {
    "id": "mcq-164",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Cellulose (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> gồm trung bình 18 000 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "2 916 000 g/mol",
      "5 832 000 g/mol",
      "1 458 000 g/mol",
      "3 645 000 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 162 × 18 000 = 2 916 000 g/mol."
  },
  {
    "id": "mcq-165",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Tơ lapsan (PET) có công thức (-OC-C<sub>6</sub>H<sub>4</sub>-COO-CH<sub>2</sub>-CH<sub>2</sub>-O-)<sub>n</sub> có phân tử khối trung bình là 864 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "4 500",
      "9 000",
      "2 250",
      "6 750"
    ],
    "answer": 0,
    "explain": "Mắt xích của Tơ lapsan (PET) có M = 192 g/mol → n = 864 000 / 192 = 4 500."
  },
  {
    "id": "mcq-166",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Tơ lapsan (PET) (-OC-C<sub>6</sub>H<sub>4</sub>-COO-CH<sub>2</sub>-CH<sub>2</sub>-O-)<sub>n</sub> gồm trung bình 12 500 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "2 400 000 g/mol",
      "4 800 000 g/mol",
      "1 200 000 g/mol",
      "3 000 000 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 192 × 12 500 = 2 400 000 g/mol."
  },
  {
    "id": "mcq-167",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Cao su chloroprene có công thức (-CH<sub>2</sub>-C(Cl)=CH-CH<sub>2</sub>-)<sub>n</sub> có phân tử khối trung bình là 663 750 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "7 500",
      "15 000",
      "3 750",
      "11 250"
    ],
    "answer": 0,
    "explain": "Mắt xích của Cao su chloroprene có M = 88.5 g/mol → n = 663 750 / 88.5 = 7 500."
  },
  {
    "id": "mcq-168",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Cao su chloroprene (-CH<sub>2</sub>-C(Cl)=CH-CH<sub>2</sub>-)<sub>n</sub> gồm trung bình 6 200 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "548 700 g/mol",
      "1 097 400 g/mol",
      "274 350 g/mol",
      "685 875 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 88.5 × 6 200 = 548 700 g/mol."
  },
  {
    "id": "mcq-169",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Hệ số polymer hóa",
    "q": "Một mẫu Poly(vinyl acetate) (PVA) có công thức (-CH<sub>2</sub>-CH(OCOCH<sub>3</sub>)-)<sub>n</sub> có phân tử khối trung bình là 774 000 g/mol. Hệ số polymer hóa n của mẫu này là bao nhiêu?",
    "options": [
      "9 000",
      "18 000",
      "4 500",
      "13 500"
    ],
    "answer": 0,
    "explain": "Mắt xích của Poly(vinyl acetate) (PVA) có M = 86 g/mol → n = 774 000 / 86 = 9 000."
  },
  {
    "id": "mcq-170",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Phân tử khối polymer",
    "q": "Một mạch Poly(vinyl acetate) (PVA) (-CH<sub>2</sub>-CH(OCOCH<sub>3</sub>)-)<sub>n</sub> gồm trung bình 5 200 mắt xích. Phân tử khối trung bình của mạch polymer này là:",
    "options": [
      "447 200 g/mol",
      "894 400 g/mol",
      "223 600 g/mol",
      "559 000 g/mol"
    ],
    "answer": 0,
    "explain": "M polymer = 86 × 5 200 = 447 200 g/mol."
  },
  {
    "id": "mcq-171",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 5,0 tấn ethylene với hiệu suất 80%, khối lượng PE thu được là bao nhiêu tấn?",
    "options": [
      "4,0 tấn",
      "5,0 tấn",
      "6,25 tấn",
      "2,0 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PE) = 5.0 × 80% = 4.0 tấn."
  },
  {
    "id": "mcq-172",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 4,0 tấn PE bằng phản ứng trùng hợp ethylene (hiệu suất 80%), khối lượng ethylene tối thiểu cần dùng là:",
    "options": [
      "5,0 tấn",
      "3,2 tấn",
      "4,0 tấn",
      "6,25 tấn"
    ],
    "answer": 0,
    "explain": "m(ethylene) cần dùng = 4.0 / (80%) = 5.0 tấn."
  },
  {
    "id": "mcq-173",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 10,0 tấn ethylene với hiệu suất 75%, khối lượng PE thu được là bao nhiêu tấn?",
    "options": [
      "7,5 tấn",
      "10,0 tấn",
      "13,33 tấn",
      "3,75 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PE) = 10.0 × 75% = 7.5 tấn."
  },
  {
    "id": "mcq-174",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 8,0 tấn PE bằng phản ứng trùng hợp ethylene (hiệu suất 75%), khối lượng ethylene tối thiểu cần dùng là:",
    "options": [
      "10,67 tấn",
      "6,0 tấn",
      "8,0 tấn",
      "13,34 tấn"
    ],
    "answer": 0,
    "explain": "m(ethylene) cần dùng = 8.0 / (75%) = 10.67 tấn."
  },
  {
    "id": "mcq-175",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 8,4 tấn propylene với hiệu suất 80%, khối lượng PP thu được là bao nhiêu tấn?",
    "options": [
      "6,72 tấn",
      "8,4 tấn",
      "10,5 tấn",
      "3,36 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PP) = 8.4 × 80% = 6.72 tấn."
  },
  {
    "id": "mcq-176",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 6,72 tấn PP bằng phản ứng trùng hợp propylene (hiệu suất 80%), khối lượng propylene tối thiểu cần dùng là:",
    "options": [
      "8,4 tấn",
      "5,38 tấn",
      "6,72 tấn",
      "10,5 tấn"
    ],
    "answer": 0,
    "explain": "m(propylene) cần dùng = 6.72 / (80%) = 8.4 tấn."
  },
  {
    "id": "mcq-177",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 12,6 tấn propylene với hiệu suất 75%, khối lượng PP thu được là bao nhiêu tấn?",
    "options": [
      "9,45 tấn",
      "12,6 tấn",
      "16,8 tấn",
      "4,72 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PP) = 12.6 × 75% = 9.45 tấn."
  },
  {
    "id": "mcq-178",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 10,08 tấn PP bằng phản ứng trùng hợp propylene (hiệu suất 75%), khối lượng propylene tối thiểu cần dùng là:",
    "options": [
      "13,44 tấn",
      "7,56 tấn",
      "10,08 tấn",
      "16,8 tấn"
    ],
    "answer": 0,
    "explain": "m(propylene) cần dùng = 10.08 / (75%) = 13.44 tấn."
  },
  {
    "id": "mcq-179",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 12,5 tấn vinyl chloride với hiệu suất 80%, khối lượng PVC thu được là bao nhiêu tấn?",
    "options": [
      "10,0 tấn",
      "12,5 tấn",
      "15,62 tấn",
      "5,0 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PVC) = 12.5 × 80% = 10.0 tấn."
  },
  {
    "id": "mcq-180",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 10,0 tấn PVC bằng phản ứng trùng hợp vinyl chloride (hiệu suất 80%), khối lượng vinyl chloride tối thiểu cần dùng là:",
    "options": [
      "12,5 tấn",
      "8,0 tấn",
      "10,0 tấn",
      "15,62 tấn"
    ],
    "answer": 0,
    "explain": "m(vinyl chloride) cần dùng = 10.0 / (80%) = 12.5 tấn."
  },
  {
    "id": "mcq-181",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 25,0 tấn vinyl chloride với hiệu suất 90%, khối lượng PVC thu được là bao nhiêu tấn?",
    "options": [
      "22,5 tấn",
      "25,0 tấn",
      "27,78 tấn",
      "11,25 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PVC) = 25.0 × 90% = 22.5 tấn."
  },
  {
    "id": "mcq-182",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 20,0 tấn PVC bằng phản ứng trùng hợp vinyl chloride (hiệu suất 90%), khối lượng vinyl chloride tối thiểu cần dùng là:",
    "options": [
      "22,22 tấn",
      "18,0 tấn",
      "20,0 tấn",
      "27,77 tấn"
    ],
    "answer": 0,
    "explain": "m(vinyl chloride) cần dùng = 20.0 / (90%) = 22.22 tấn."
  },
  {
    "id": "mcq-183",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 10,4 tấn styrene với hiệu suất 75%, khối lượng PS thu được là bao nhiêu tấn?",
    "options": [
      "7,8 tấn",
      "10,4 tấn",
      "13,87 tấn",
      "3,9 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PS) = 10.4 × 75% = 7.8 tấn."
  },
  {
    "id": "mcq-184",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 8,32 tấn PS bằng phản ứng trùng hợp styrene (hiệu suất 75%), khối lượng styrene tối thiểu cần dùng là:",
    "options": [
      "11,09 tấn",
      "6,24 tấn",
      "8,32 tấn",
      "13,86 tấn"
    ],
    "answer": 0,
    "explain": "m(styrene) cần dùng = 8.32 / (75%) = 11.09 tấn."
  },
  {
    "id": "mcq-185",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 20,8 tấn styrene với hiệu suất 80%, khối lượng PS thu được là bao nhiêu tấn?",
    "options": [
      "16,64 tấn",
      "20,8 tấn",
      "26,0 tấn",
      "8,32 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PS) = 20.8 × 80% = 16.64 tấn."
  },
  {
    "id": "mcq-186",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 16,64 tấn PS bằng phản ứng trùng hợp styrene (hiệu suất 80%), khối lượng styrene tối thiểu cần dùng là:",
    "options": [
      "20,8 tấn",
      "13,31 tấn",
      "16,64 tấn",
      "26,0 tấn"
    ],
    "answer": 0,
    "explain": "m(styrene) cần dùng = 16.64 / (80%) = 20.8 tấn."
  },
  {
    "id": "mcq-187",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 15,0 tấn methyl methacrylate với hiệu suất 80%, khối lượng PMMA thu được là bao nhiêu tấn?",
    "options": [
      "12,0 tấn",
      "15,0 tấn",
      "18,75 tấn",
      "6,0 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(PMMA) = 15.0 × 80% = 12.0 tấn."
  },
  {
    "id": "mcq-188",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 12,0 tấn PMMA bằng phản ứng trùng hợp methyl methacrylate (hiệu suất 80%), khối lượng methyl methacrylate tối thiểu cần dùng là:",
    "options": [
      "15,0 tấn",
      "9,6 tấn",
      "12,0 tấn",
      "18,75 tấn"
    ],
    "answer": 0,
    "explain": "m(methyl methacrylate) cần dùng = 12.0 / (80%) = 15.0 tấn."
  },
  {
    "id": "mcq-189",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 10,0 tấn tetrafluoroethylene với hiệu suất 85%, khối lượng Teflon thu được là bao nhiêu tấn?",
    "options": [
      "8,5 tấn",
      "10,0 tấn",
      "11,76 tấn",
      "4,25 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(Teflon) = 10.0 × 85% = 8.5 tấn."
  },
  {
    "id": "mcq-190",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 8,0 tấn Teflon bằng phản ứng trùng hợp tetrafluoroethylene (hiệu suất 85%), khối lượng tetrafluoroethylene tối thiểu cần dùng là:",
    "options": [
      "9,41 tấn",
      "6,8 tấn",
      "8,0 tấn",
      "11,76 tấn"
    ],
    "answer": 0,
    "explain": "m(tetrafluoroethylene) cần dùng = 8.0 / (85%) = 9.41 tấn."
  },
  {
    "id": "mcq-191",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 10,6 tấn acrylonitrile với hiệu suất 80%, khối lượng tơ nitron thu được là bao nhiêu tấn?",
    "options": [
      "8,48 tấn",
      "10,6 tấn",
      "13,25 tấn",
      "4,24 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(tơ nitron) = 10.6 × 80% = 8.48 tấn."
  },
  {
    "id": "mcq-192",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 8,48 tấn tơ nitron bằng phản ứng trùng hợp acrylonitrile (hiệu suất 80%), khối lượng acrylonitrile tối thiểu cần dùng là:",
    "options": [
      "10,6 tấn",
      "6,78 tấn",
      "8,48 tấn",
      "13,25 tấn"
    ],
    "answer": 0,
    "explain": "m(acrylonitrile) cần dùng = 8.48 / (80%) = 10.6 tấn."
  },
  {
    "id": "mcq-193",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 5,3 tấn acrylonitrile với hiệu suất 90%, khối lượng tơ nitron thu được là bao nhiêu tấn?",
    "options": [
      "4,77 tấn",
      "5,3 tấn",
      "5,89 tấn",
      "2,38 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(tơ nitron) = 5.3 × 90% = 4.77 tấn."
  },
  {
    "id": "mcq-194",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 4,24 tấn tơ nitron bằng phản ứng trùng hợp acrylonitrile (hiệu suất 90%), khối lượng acrylonitrile tối thiểu cần dùng là:",
    "options": [
      "4,71 tấn",
      "3,82 tấn",
      "4,24 tấn",
      "5,89 tấn"
    ],
    "answer": 0,
    "explain": "m(acrylonitrile) cần dùng = 4.24 / (90%) = 4.71 tấn."
  },
  {
    "id": "mcq-195",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 10,8 tấn buta-1,3-diene với hiệu suất 75%, khối lượng cao su buna thu được là bao nhiêu tấn?",
    "options": [
      "8,1 tấn",
      "10,8 tấn",
      "14,4 tấn",
      "4,05 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(cao su buna) = 10.8 × 75% = 8.1 tấn."
  },
  {
    "id": "mcq-196",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 8,64 tấn cao su buna bằng phản ứng trùng hợp buta-1,3-diene (hiệu suất 75%), khối lượng buta-1,3-diene tối thiểu cần dùng là:",
    "options": [
      "11,52 tấn",
      "6,48 tấn",
      "8,64 tấn",
      "14,4 tấn"
    ],
    "answer": 0,
    "explain": "m(buta-1,3-diene) cần dùng = 8.64 / (75%) = 11.52 tấn."
  },
  {
    "id": "mcq-197",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 13,6 tấn isoprene với hiệu suất 80%, khối lượng cao su isopren thu được là bao nhiêu tấn?",
    "options": [
      "10,88 tấn",
      "13,6 tấn",
      "17,0 tấn",
      "5,44 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(cao su isopren) = 13.6 × 80% = 10.88 tấn."
  },
  {
    "id": "mcq-198",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 10,88 tấn cao su isopren bằng phản ứng trùng hợp isoprene (hiệu suất 80%), khối lượng isoprene tối thiểu cần dùng là:",
    "options": [
      "13,6 tấn",
      "8,7 tấn",
      "10,88 tấn",
      "17,0 tấn"
    ],
    "answer": 0,
    "explain": "m(isoprene) cần dùng = 10.88 / (80%) = 13.6 tấn."
  },
  {
    "id": "mcq-199",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Hiệu suất trùng hợp",
    "q": "Trùng hợp hoàn toàn 17,7 tấn chloroprene với hiệu suất 80%, khối lượng cao su chloroprene thu được là bao nhiêu tấn?",
    "options": [
      "14,16 tấn",
      "17,7 tấn",
      "22,12 tấn",
      "7,08 tấn"
    ],
    "answer": 0,
    "explain": "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m(cao su chloroprene) = 17.7 × 80% = 14.16 tấn."
  },
  {
    "id": "mcq-200",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Tính lượng monomer",
    "q": "Để sản xuất được 14,16 tấn cao su chloroprene bằng phản ứng trùng hợp chloroprene (hiệu suất 80%), khối lượng chloroprene tối thiểu cần dùng là:",
    "options": [
      "17,7 tấn",
      "11,33 tấn",
      "14,16 tấn",
      "22,12 tấn"
    ],
    "answer": 0,
    "explain": "m(chloroprene) cần dùng = 14.16 / (80%) = 17.7 tấn."
  },
  {
    "id": "mcq-201",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Polyethylene (PE) có công thức (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub> là:",
    "options": [
      "28 g/mol",
      "42 g/mol",
      "16 g/mol",
      "56 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub> ta được 28 g/mol."
  },
  {
    "id": "mcq-202",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Polypropylene (PP) có công thức (-CH<sub>2</sub>-CH(CH<sub>3</sub>)-)<sub>n</sub> là:",
    "options": [
      "42 g/mol",
      "56 g/mol",
      "30 g/mol",
      "70 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-CH(CH<sub>3</sub>)-)<sub>n</sub> ta được 42 g/mol."
  },
  {
    "id": "mcq-203",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Poly(vinyl chloride) (PVC) có công thức (-CH<sub>2</sub>-CHCl-)<sub>n</sub> là:",
    "options": [
      "62,5 g/mol",
      "76,5 g/mol",
      "50,5 g/mol",
      "90,5 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-CHCl-)<sub>n</sub> ta được 62,5 g/mol."
  },
  {
    "id": "mcq-204",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Polystyrene (PS) có công thức (-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-)<sub>n</sub> là:",
    "options": [
      "104 g/mol",
      "118 g/mol",
      "92 g/mol",
      "132 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-)<sub>n</sub> ta được 104 g/mol."
  },
  {
    "id": "mcq-205",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Thủy tinh hữu cơ (PMMA) có công thức (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-)<sub>n</sub> là:",
    "options": [
      "100 g/mol",
      "114 g/mol",
      "88 g/mol",
      "128 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-)<sub>n</sub> ta được 100 g/mol."
  },
  {
    "id": "mcq-206",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Teflon (PTFE) có công thức (-CF<sub>2</sub>-CF<sub>2</sub>-)<sub>n</sub> là:",
    "options": [
      "100 g/mol",
      "114 g/mol",
      "88 g/mol",
      "128 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CF<sub>2</sub>-CF<sub>2</sub>-)<sub>n</sub> ta được 100 g/mol."
  },
  {
    "id": "mcq-207",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Tơ nitron (Olon) có công thức (-CH<sub>2</sub>-CH(CN)-)<sub>n</sub> là:",
    "options": [
      "53 g/mol",
      "67 g/mol",
      "41 g/mol",
      "81 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-CH(CN)-)<sub>n</sub> ta được 53 g/mol."
  },
  {
    "id": "mcq-208",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Tơ capron (Nylon-6) có công thức (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-)<sub>n</sub> là:",
    "options": [
      "113 g/mol",
      "127 g/mol",
      "101 g/mol",
      "141 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-)<sub>n</sub> ta được 113 g/mol."
  },
  {
    "id": "mcq-209",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Nylon-6,6 có công thức (-NH-(CH<sub>2</sub>)<sub>6</sub>-NH-CO-(CH<sub>2</sub>)<sub>4</sub>-CO-)<sub>n</sub> là:",
    "options": [
      "226 g/mol",
      "240 g/mol",
      "214 g/mol",
      "254 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-NH-(CH<sub>2</sub>)<sub>6</sub>-NH-CO-(CH<sub>2</sub>)<sub>4</sub>-CO-)<sub>n</sub> ta được 226 g/mol."
  },
  {
    "id": "mcq-210",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Cao su buna có công thức (-CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-)<sub>n</sub> là:",
    "options": [
      "54 g/mol",
      "68 g/mol",
      "42 g/mol",
      "82 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-)<sub>n</sub> ta được 54 g/mol."
  },
  {
    "id": "mcq-211",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Cao su thiên nhiên (polyisoprene) có công thức (-CH<sub>2</sub>-C(CH<sub>3</sub>)=CH-CH<sub>2</sub>-)<sub>n</sub> là:",
    "options": [
      "68 g/mol",
      "82 g/mol",
      "56 g/mol",
      "96 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-C(CH<sub>3</sub>)=CH-CH<sub>2</sub>-)<sub>n</sub> ta được 68 g/mol."
  },
  {
    "id": "mcq-212",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Cellulose có công thức (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> là:",
    "options": [
      "162 g/mol",
      "176 g/mol",
      "150 g/mol",
      "190 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> ta được 162 g/mol."
  },
  {
    "id": "mcq-213",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Tơ lapsan (PET) có công thức (-OC-C<sub>6</sub>H<sub>4</sub>-COO-CH<sub>2</sub>-CH<sub>2</sub>-O-)<sub>n</sub> là:",
    "options": [
      "192 g/mol",
      "206 g/mol",
      "180 g/mol",
      "220 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-OC-C<sub>6</sub>H<sub>4</sub>-COO-CH<sub>2</sub>-CH<sub>2</sub>-O-)<sub>n</sub> ta được 192 g/mol."
  },
  {
    "id": "mcq-214",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Cao su chloroprene có công thức (-CH<sub>2</sub>-C(Cl)=CH-CH<sub>2</sub>-)<sub>n</sub> là:",
    "options": [
      "88,5 g/mol",
      "102,5 g/mol",
      "76,5 g/mol",
      "116,5 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-C(Cl)=CH-CH<sub>2</sub>-)<sub>n</sub> ta được 88,5 g/mol."
  },
  {
    "id": "mcq-215",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Mắt xích polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Poly(vinyl acetate) (PVA) có công thức (-CH<sub>2</sub>-CH(OCOCH<sub>3</sub>)-)<sub>n</sub> là:",
    "options": [
      "86 g/mol",
      "100 g/mol",
      "74 g/mol",
      "114 g/mol"
    ],
    "answer": 0,
    "explain": "Tính tổng nguyên tử khối các nguyên tố trong 1 mắt xích (-CH<sub>2</sub>-CH(OCOCH<sub>3</sub>)-)<sub>n</sub> ta được 86 g/mol."
  },
  {
    "id": "mcq-216",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố chlorine (Cl) trong một mắt xích của PVC (-CH<sub>2</sub>-CHCl-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "56,80%",
      "43,20%",
      "65,30%",
      "49,60%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng chlorine (Cl) trong 1 mắt xích cho kết quả ≈ 56,80%."
  },
  {
    "id": "mcq-217",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích của PVC (-CH<sub>2</sub>-CHCl-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "38,40%",
      "61,60%",
      "46,90%",
      "31,20%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng carbon (C) trong 1 mắt xích cho kết quả ≈ 38,40%."
  },
  {
    "id": "mcq-218",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố fluorine (F) trong một mắt xích của Teflon (-CF<sub>2</sub>-CF<sub>2</sub>-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "76,00%",
      "24,00%",
      "84,50%",
      "68,80%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng fluorine (F) trong 1 mắt xích cho kết quả ≈ 76,00%."
  },
  {
    "id": "mcq-219",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích của Teflon (-CF<sub>2</sub>-CF<sub>2</sub>-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "24,00%",
      "76,00%",
      "32,50%",
      "16,80%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng carbon (C) trong 1 mắt xích cho kết quả ≈ 24,00%."
  },
  {
    "id": "mcq-220",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố nitrogen (N) trong một mắt xích của Tơ nitron (-CH<sub>2</sub>-CH(CN)-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "26,42%",
      "73,58%",
      "34,92%",
      "19,22%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng nitrogen (N) trong 1 mắt xích cho kết quả ≈ 26,42%."
  },
  {
    "id": "mcq-221",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích của Tơ nitron (-CH<sub>2</sub>-CH(CN)-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "67,92%",
      "32,08%",
      "76,42%",
      "60,72%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng carbon (C) trong 1 mắt xích cho kết quả ≈ 67,92%."
  },
  {
    "id": "mcq-222",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố nitrogen (N) trong một mắt xích của Tơ capron (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "12,39%",
      "87,61%",
      "20,89%",
      "5,19%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng nitrogen (N) trong 1 mắt xích cho kết quả ≈ 12,39%."
  },
  {
    "id": "mcq-223",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố nitrogen (N) trong một mắt xích của Nylon-6,6 gần nhất với giá trị nào sau đây?",
    "options": [
      "12,39%",
      "87,61%",
      "20,89%",
      "5,19%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng nitrogen (N) trong 1 mắt xích cho kết quả ≈ 12,39%."
  },
  {
    "id": "mcq-224",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích của PE (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "85,71%",
      "14,29%",
      "94,21%",
      "78,51%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng carbon (C) trong 1 mắt xích cho kết quả ≈ 85,71%."
  },
  {
    "id": "mcq-225",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố hydrogen (H) trong một mắt xích của PP (-CH<sub>2</sub>-CH(CH<sub>3</sub>)-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "14,29%",
      "85,71%",
      "22,79%",
      "7,09%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng hydrogen (H) trong 1 mắt xích cho kết quả ≈ 14,29%."
  },
  {
    "id": "mcq-226",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích của PS (-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "92,31%",
      "7,69%",
      "99,00%",
      "85,11%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng carbon (C) trong 1 mắt xích cho kết quả ≈ 92,31%."
  },
  {
    "id": "mcq-227",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố oxygen (O) trong một mắt xích của PMMA (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "32,00%",
      "68,00%",
      "40,50%",
      "24,80%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng oxygen (O) trong 1 mắt xích cho kết quả ≈ 32,00%."
  },
  {
    "id": "mcq-228",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích của Cao su thiên nhiên (-CH<sub>2</sub>-C(CH<sub>3</sub>)=CH-CH<sub>2</sub>-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "88,24%",
      "11,76%",
      "96,74%",
      "81,04%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng carbon (C) trong 1 mắt xích cho kết quả ≈ 88,24%."
  },
  {
    "id": "mcq-229",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích của Cao su buna (-CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "88,89%",
      "11,11%",
      "97,39%",
      "81,69%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng carbon (C) trong 1 mắt xích cho kết quả ≈ 88,89%."
  },
  {
    "id": "mcq-230",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Bài tập • Thành phần phần trăm",
    "q": "Phần trăm khối lượng nguyên tố chlorine (Cl) trong một mắt xích của Cao su chloroprene (-CH<sub>2</sub>-C(Cl)=CH-CH<sub>2</sub>-)<sub>n</sub> gần nhất với giá trị nào sau đây?",
    "options": [
      "40,11%",
      "59,89%",
      "48,61%",
      "32,91%"
    ],
    "answer": 0,
    "explain": "Tính % khối lượng chlorine (Cl) trong 1 mắt xích cho kết quả ≈ 40,11%."
  },
  {
    "id": "mcq-231",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Monomer nào dùng để điều chế Poly(vinyl acetate)?",
    "options": [
      "CH<sub>2</sub>=CH-OCOCH<sub>3</sub>",
      "CH<sub>2</sub>=CH-COOCH<sub>3</sub>",
      "CH<sub>2</sub>=CH-Cl",
      "CH<sub>2</sub>=CH-CN"
    ],
    "answer": 0,
    "explain": "Poly(vinyl acetate) trùng hợp từ vinyl acetate (CH2=CH-OCOCH3)."
  },
  {
    "id": "mcq-232",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Công thức nào biểu diễn đúng mắt xích của Poly(methyl methacrylate)?",
    "options": [
      "-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-",
      "-CH<sub>2</sub>-CH(OCOCH<sub>3</sub>)-",
      "-CH<sub>2</sub>-CH(COOCH<sub>3</sub>)-",
      "-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-"
    ],
    "answer": 0,
    "explain": "PMMA trùng hợp từ methyl methacrylate CH2=C(CH3)-COOCH3."
  },
  {
    "id": "mcq-233",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Polymer nào sau đây có mạch chính chứa liên kết glycoside?",
    "options": [
      "Tinh bột và cellulose",
      "PE và PP",
      "PVC và PS",
      "Nylon-6 và nylon-6,6"
    ],
    "answer": 0,
    "explain": "Tinh bột và cellulose gồm các mắt xích glucose nối nhau bằng liên kết glycoside."
  },
  {
    "id": "mcq-234",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Polymer nào sau đây bị thủy phân trong dung dịch HCl đun nóng tạo ra α-amino acid?",
    "options": [
      "Tơ tằm (protein)",
      "Polyethylene",
      "Tơ nitron",
      "Cao su buna"
    ],
    "answer": 0,
    "explain": "Tơ tằm là protein (polypeptide) nên thủy phân tạo các α-amino acid."
  },
  {
    "id": "mcq-235",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Polymer nào sau đây KHÔNG bị thủy phân trong dung dịch acid hay kiềm loãng đun nóng?",
    "options": [
      "Polyethylene (PE) và Polypropylene (PP)",
      "Tinh bột và cellulose",
      "Nylon-6,6 và tơ capron",
      "Tơ lapsan (PET)"
    ],
    "answer": 0,
    "explain": "PE và PP chỉ có liên kết C–C bền vững nên không bị thủy phân."
  },
  {
    "id": "mcq-236",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Phản ứng nào sau đây KHÔNG tạo ra polymer?",
    "options": [
      "Đun nóng ethanol với H<sub>2</sub>SO<sub>4</sub> đặc ở 170°C",
      "Trùng hợp ethylene",
      "Trùng ngưng ε-aminocaproic acid",
      "Đồng trùng hợp buta-1,3-diene và styrene"
    ],
    "answer": 0,
    "explain": "Đun nóng ethanol ở 170°C với H2SO4 đặc chỉ tạo khí ethylene (C2H4)."
  },
  {
    "id": "mcq-237",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Chất nào sau đây KHÔNG tham gia phản ứng trùng hợp tạo polymer?",
    "options": [
      "Toluene (C<sub>6</sub>H<sub>5</sub>-CH<sub>3</sub>)",
      "Styrene (C<sub>6</sub>H<sub>5</sub>-CH=CH<sub>2</sub>)",
      "Isoprene",
      "Vinyl chloride"
    ],
    "answer": 0,
    "explain": "Toluene không có nối đôi C=C ngoài vòng benzen nên không tham gia trùng hợp."
  },
  {
    "id": "mcq-238",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Chất nào sau đây có thể tham gia phản ứng trùng hợp tạo chất dẻo?",
    "options": [
      "Propylene",
      "Propane",
      "Ethanol",
      "Acetic acid"
    ],
    "answer": 0,
    "explain": "Propylene (CH2=CH-CH3) có liên kết đôi C=C nên trùng hợp tạo nhựa PP."
  },
  {
    "id": "mcq-239",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Mắt xích của tinh bột và cellulose đều có công thức chung là:",
    "options": [
      "-C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>-",
      "-C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>-",
      "-C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>-",
      "-C<sub>5</sub>H<sub>8</sub>-"
    ],
    "answer": 0,
    "explain": "Tinh bột và cellulose đều có công thức (C6H10O5)n."
  },
  {
    "id": "mcq-240",
    "type": "mcq",
    "topic": "p1",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Trong quá trình trùng ngưng điều chế nylon-6,6 từ 1 mol hexamethylenediamine và 1 mol adipic acid (H=100%), số mol H<sub>2</sub>O tách ra xấp xỉ:",
    "options": [
      "2 mol",
      "1 mol",
      "0,5 mol",
      "4 mol"
    ],
    "answer": 0,
    "explain": "Mỗi mắt xích nylon-6,6 hình thành tách ra 2 phân tử H2O."
  },
  {
    "id": "mcq-241",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Sản phẩm nào sau đây KHÔNG nên làm từ nhựa số 1 (PET)?",
    "options": [
      "Hộp đựng canh nóng quay lò vi sóng nhiều lần",
      "Chai nước suối dùng 1 lần",
      "Chai nước ngọt có gas",
      "Chai dầu ăn dùng 1 lần"
    ],
    "answer": 0,
    "explain": "PET biến dạng trên 70°C, không dùng trong lò vi sóng và chỉ nên dùng 1 lần."
  },
  {
    "id": "mcq-242",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Bình sữa trẻ em bằng nhựa an toàn thường được làm từ nhựa PP mang mã số RIC nào?",
    "options": [
      "Số 5",
      "Số 3",
      "Số 6",
      "Số 1"
    ],
    "answer": 0,
    "explain": "Nhựa PP số 5 an toàn nhất cho thực phẩm, chịu nhiệt 130–160°C, thường làm bình sữa trẻ em."
  },
  {
    "id": "mcq-243",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Ống dẫn nước sinh hoạt, áo mưa, rèm nhựa và vỏ dây cáp điện thường sản xuất từ loại nhựa nào?",
    "options": [
      "Nhựa số 3 (PVC)",
      "Nhựa số 6 (PS)",
      "Nhựa số 1 (PET)",
      "Nhựa sinh học PLA"
    ],
    "answer": 0,
    "explain": "PVC cứng bền hoặc mềm dẻo khi pha phụ gia, cách điện tốt nên làm ống nước, áo mưa, vỏ dây điện."
  },
  {
    "id": "mcq-244",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Trong 7 mã nhựa RIC, mã số nào đại diện cho 'OTHER' (gồm PC, ABS, PMMA, PLA...)?",
    "options": [
      "Số 7",
      "Số 4",
      "Số 5",
      "Số 6"
    ],
    "answer": 0,
    "explain": "Số 7 (OTHER hoặc O) bao gồm tất cả các loại nhựa ngoài 6 nhóm đầu tiên."
  },
  {
    "id": "mcq-245",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Nếu đáy một chai nước ghi ký hiệu tam giác số 2 và chữ HDPE, bạn có thể:",
    "options": [
      "Tái sử dụng an toàn ở nhiệt độ thường và thu gom tái chế dễ dàng",
      "Đun trực tiếp trên bếp gas",
      "Đốt cháy ngoài sân trường",
      "Vứt chung với thức ăn thừa"
    ],
    "answer": 0,
    "explain": "HDPE (số 2) an toàn cao, có thể tái sử dụng và là loại nhựa dễ tái chế nhất."
  },
  {
    "id": "mcq-246",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Nếu đáy hộp nhựa ghi số 6 và chữ PS, khuyến cáo an toàn quan trọng nhất là gì?",
    "options": [
      "Chỉ dùng một lần, tuyệt đối không đựng đồ nóng, chua hoặc nhiều dầu mỡ",
      "Dùng thoải mái trong lò vi sóng",
      "Tái sử dụng làm bình đựng nước sôi",
      "Đựng chanh giấm lâu ngày"
    ],
    "answer": 0,
    "explain": "PS dễ giải phóng monomer styrene độc hại khi gặp nhiệt >70°C, axit hoặc dầu mỡ."
  },
  {
    "id": "mcq-247",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Nguyên tắc nào trong bộ 3R khuyên học sinh mang bình nước cá nhân thay vì mua chai nước suối mỗi ngày?",
    "options": [
      "Reduce (Tiết giảm / Giảm thiểu)",
      "Recycle (Tái chế)",
      "Nhiệt phân",
      "Lưu hóa"
    ],
    "answer": 0,
    "explain": "Mang bình cá nhân giúp cắt giảm rác nhựa ngay từ nguồn — đó là nguyên tắc Reduce."
  },
  {
    "id": "mcq-248",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Khi một trường học thay băng rôn nhựa PVC dùng một lần bằng màn hình LED trong các buổi lễ, trường đang thực hành nguyên tắc nào?",
    "options": [
      "Reduce (Giảm thiểu)",
      "Upcycling",
      "Recycle",
      "Thủy phân"
    ],
    "answer": 0,
    "explain": "Không phát sinh băng rôn nhựa PVC dùng 1 lần là thực hành Reduce."
  },
  {
    "id": "mcq-249",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Giảm giá đồ uống cho học sinh tự mang ly/bình cá nhân tại căng tin là giải pháp thuộc nguyên tắc nào?",
    "options": [
      "Reduce (Giảm thiểu)",
      "Recycle (Tái chế)",
      "Chôn lấp",
      "Lưu hóa"
    ],
    "answer": 0,
    "explain": "Khuyến khích mang bình cá nhân giúp giảm ly nhựa dùng 1 lần ngay từ đầu (Reduce)."
  },
  {
    "id": "mcq-250",
    "type": "mcq",
    "topic": "p2",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Trong 3 ngăn thùng rác phân loại ở trường học (Hữu cơ – Tái chế sạch – Còn lại), vỏ chai PET đã tráng sạch và ép dẹp bỏ vào ngăn nào?",
    "options": [
      "Ngăn nhựa / rác tái chế sạch",
      "Ngăn rác thải hữu cơ",
      "Ngăn rác thải còn lại",
      "Ngăn rác nguy hại"
    ],
    "answer": 0,
    "explain": "Chai PET đã đổ rỗng, tráng sạch và ép dẹp là rác tái chế sạch có giá trị cao."
  },
  {
    "id": "mcq-251",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Khi thủy phân hoàn toàn nylon-6,6 trong dung dịch HCl dư, đun nóng, thu được hỗn hợp gồm:",
    "options": [
      "ClH<sub>3</sub>N-(CH<sub>2</sub>)<sub>6</sub>-NH<sub>3</sub>Cl và HOOC-(CH<sub>2</sub>)<sub>4</sub>-COOH",
      "Chỉ có adipic acid",
      "Ethylene và CO<sub>2</sub>",
      "Không xảy ra phản ứng"
    ],
    "answer": 0,
    "explain": "Liên kết amide bị thủy phân tạo adipic acid và muối amoni của hexamethylenediamine."
  },
  {
    "id": "mcq-252",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Khi thủy phân hoàn toàn tơ capron trong dung dịch NaOH dư, đun nóng, thu được muối nào?",
    "options": [
      "H<sub>2</sub>N-(CH<sub>2</sub>)<sub>5</sub>-COONa",
      "CH<sub>3</sub>COONa",
      "C<sub>6</sub>H<sub>5</sub>ONa",
      "HCOONa"
    ],
    "answer": 0,
    "explain": "Tơ capron thủy phân trong NaOH tạo muối natri của ε-aminocaproic acid."
  },
  {
    "id": "mcq-253",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Polymer nào sau đây thuộc loại tơ nhân tạo (bán tổng hợp)?",
    "options": [
      "Tơ cellulose acetate",
      "Tơ tằm",
      "Tơ capron",
      "Tơ lapsan"
    ],
    "answer": 0,
    "explain": "Tơ cellulose acetate và tơ visco là hai loại tơ bán tổng hợp tiêu biểu."
  },
  {
    "id": "mcq-254",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Nhóm chức đặc trưng có trong mạch chính của tơ lapsan (PET) là:",
    "options": [
      "Nhóm ester (-COO-)",
      "Nhóm amide (-CO-NH-)",
      "Nhóm cyanide (-CN)",
      "Nhóm ether (-O-)"
    ],
    "answer": 0,
    "explain": "Tơ lapsan là polyester nên chứa các nhóm chức ester (-COO-) trong mạch chính."
  },
  {
    "id": "mcq-255",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Nhóm chức đặc trưng lặp lại trong mạch chính của tơ nylon-6 và nylon-6,6 là:",
    "options": [
      "Nhóm amide (-CO-NH-)",
      "Nhóm ester (-COO-)",
      "Nhóm aldehyde (-CHO)",
      "Nhóm hydroxyl (-OH)"
    ],
    "answer": 0,
    "explain": "Các loại tơ nylon thuộc nhóm tơ polyamide, chứa liên kết amide -CO-NH-."
  },
  {
    "id": "mcq-256",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Mắt xích của cao su buna-S có nguồn gốc từ hai monomer nào?",
    "options": [
      "Buta-1,3-diene và styrene",
      "Buta-1,3-diene và lưu huỳnh",
      "Isoprene và styrene",
      "Ethylene và styrene"
    ],
    "answer": 0,
    "explain": "Cao su buna-S được điều chế bằng đồng trùng hợp buta-1,3-diene với styrene."
  },
  {
    "id": "mcq-257",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Mắt xích của cao su buna-N có nguồn gốc từ hai monomer nào?",
    "options": [
      "Buta-1,3-diene và acrylonitrile",
      "Buta-1,3-diene và khí N<sub>2</sub>",
      "Isoprene và aniline",
      "Ethylene và ammonia"
    ],
    "answer": 0,
    "explain": "Cao su buna-N đồng trùng hợp từ buta-1,3-diene và acrylonitrile."
  },
  {
    "id": "mcq-258",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Chất nào sau đây KHÔNG phải là tơ tổng hợp?",
    "options": [
      "Tơ tằm",
      "Tơ nitron",
      "Tơ capron",
      "Nylon-6,6"
    ],
    "answer": 0,
    "explain": "Tơ tằm là tơ thiên nhiên lấy từ kén tằm."
  },
  {
    "id": "mcq-259",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Để sản xuất cao su lưu hóa từ cao su thiên nhiên, người ta đun nóng cao su với chất nào (tỉ lệ khoảng 1–3%)?",
    "options": [
      "Lưu huỳnh (S)",
      "Nước cất",
      "Khí CO<sub>2</sub>",
      "Đá vôi"
    ],
    "answer": 0,
    "explain": "Đun nóng cao su với lưu huỳnh tạo cầu nối -S-S- (lưu hóa cao su)."
  },
  {
    "id": "mcq-260",
    "type": "mcq",
    "topic": "p3",
    "topicLabel": "Kiến thức • Polymer Hoá 12",
    "q": "Nhựa PP dùng làm hộp cơm có khả năng kháng tốt với các tác nhân nào sau đây ở điều kiện sử dụng thông thường?",
    "options": [
      "Dầu mỡ, acid yếu và kiềm nhẹ",
      "Lửa đốt trực tiếp 1000°C",
      "Tia gamma cường độ cao",
      "Kim loại nóng chảy"
    ],
    "answer": 0,
    "explain": "PP có độ bền cơ học cao, chịu nhiệt tốt và kháng dầu mỡ, acid, kiềm nhẹ."
  },
  {
    "id": "tf-8",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Khái niệm Polymer",
    "q": "Polymer là vật liệu quan trọng trong đời sống hiện đại. Xét các phát biểu sau về đại cương polymer:",
    "statements": [
      "Polymer là những hợp chất có phân tử khối rất lớn do nhiều mắt xích liên kết với nhau tạo nên.",
      "Tất cả các polymer đều có nhiệt độ nóng chảy xác định rất rõ ràng.",
      "Hầu hết các polymer là chất rắn, không bay hơi và không tan trong nước.",
      "Hệ số polymer hóa n biểu thị số lượng mắt xích trung bình trong một phân tử polymer."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Theo định nghĩa, polymer là hợp chất có phân tử khối rất lớn do nhiều mắt xích liên kết với nhau.<br><strong>b)</strong> Sai — Do gồm nhiều đại phân tử có hệ số n khác nhau nên hầu hết polymer nóng chảy trong một khoảng nhiệt độ rộng, không có nhiệt độ nóng chảy cố định.<br><strong>c)</strong> Đúng — Hầu hết polymer là chất rắn, không bay hơi và không tan trong nước ở điều kiện thường.<br><strong>d)</strong> Đúng — Hệ số polymer hóa n (độ polymer hóa) cho biết số mắt xích trung bình trong một phân tử polymer.",
    "statementExplains": [
      "Đúng — Theo định nghĩa, polymer là hợp chất có phân tử khối rất lớn do nhiều mắt xích liên kết với nhau.",
      "Sai — Do gồm nhiều đại phân tử có hệ số n khác nhau nên hầu hết polymer nóng chảy trong một khoảng nhiệt độ rộng, không có nhiệt độ nóng chảy cố định.",
      "Đúng — Hầu hết polymer là chất rắn, không bay hơi và không tan trong nước ở điều kiện thường.",
      "Đúng — Hệ số polymer hóa n (độ polymer hóa) cho biết số mắt xích trung bình trong một phân tử polymer."
    ]
  },
  {
    "id": "tf-9",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Cấu trúc mạch Polymer",
    "q": "Cấu trúc mạch quyết định nhiều tính chất cơ lý của polymer. Xét các nhận định sau:",
    "statements": [
      "Polyethylene (PE), PVC và amylose đều có cấu trúc mạch không phân nhánh.",
      "Amylopectin và glycogen là các polymer thiên nhiên có cấu trúc mạch phân nhánh.",
      "Cao su lưu hóa và nhựa bakelite có cấu trúc mạch mạng không gian.",
      "Polymer mạng không gian dễ dàng nóng chảy khi đun nóng nhẹ để tái chế."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PE, PVC và amylose đều có cấu trúc mạch thẳng (không phân nhánh).<br><strong>b)</strong> Đúng — Amylopectin (trong tinh bột) và glycogen (tinh bột động vật) đều có cấu trúc mạch phân nhánh.<br><strong>c)</strong> Đúng — Cao su lưu hóa (có cầu nối -S-S-) và nhựa bakelite có cấu trúc mạch mạng không gian.<br><strong>d)</strong> Sai — Polymer mạng không gian có các liên kết ngang bền chặt nên không nóng chảy khi đun nóng mà bị phân hủy.",
    "statementExplains": [
      "Đúng — PE, PVC và amylose đều có cấu trúc mạch thẳng (không phân nhánh).",
      "Đúng — Amylopectin (trong tinh bột) và glycogen (tinh bột động vật) đều có cấu trúc mạch phân nhánh.",
      "Đúng — Cao su lưu hóa (có cầu nối -S-S-) và nhựa bakelite có cấu trúc mạch mạng không gian.",
      "Sai — Polymer mạng không gian có các liên kết ngang bền chặt nên không nóng chảy khi đun nóng mà bị phân hủy."
    ]
  },
  {
    "id": "tf-10",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Trùng hợp & Trùng ngưng",
    "q": "Phản ứng trùng hợp và trùng ngưng là hai phương pháp chính tổng hợp polymer. Xét các phát biểu sau:",
    "statements": [
      "Monomer tham gia trùng hợp phải có liên kết bội hoặc vòng kém bền.",
      "Phản ứng trùng hợp luôn giải phóng phân tử nhỏ H<sub>2</sub>O.",
      "Monomer tham gia trùng ngưng phải có ít nhất 2 nhóm chức có khả năng phản ứng.",
      "Nylon-6,6 và nhựa PPF đều được điều chế bằng phản ứng trùng ngưng."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Điều kiện cần để trùng hợp là monomer phải có liên kết bội (C=C...) hoặc vòng kém bền mở được vòng.<br><strong>b)</strong> Sai — Phản ứng trùng hợp không giải phóng phân tử nhỏ; chỉ phản ứng trùng ngưng mới giải phóng phân tử nhỏ như H2O.<br><strong>c)</strong> Đúng — Monomer tham gia trùng ngưng bắt buộc phải có ít nhất 2 nhóm chức có khả năng phản ứng tạo liên kết.<br><strong>d)</strong> Đúng — Nylon-6,6 (từ diamine + diacid) và PPF (từ phenol + formaldehyde) đều được tổng hợp bằng phản ứng trùng ngưng.",
    "statementExplains": [
      "Đúng — Điều kiện cần để trùng hợp là monomer phải có liên kết bội (C=C...) hoặc vòng kém bền mở được vòng.",
      "Sai — Phản ứng trùng hợp không giải phóng phân tử nhỏ; chỉ phản ứng trùng ngưng mới giải phóng phân tử nhỏ như H2O.",
      "Đúng — Monomer tham gia trùng ngưng bắt buộc phải có ít nhất 2 nhóm chức có khả năng phản ứng tạo liên kết.",
      "Đúng — Nylon-6,6 (từ diamine + diacid) và PPF (từ phenol + formaldehyde) đều được tổng hợp bằng phản ứng trùng ngưng."
    ]
  },
  {
    "id": "tf-11",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Phản ứng của Polymer",
    "q": "Polymer có thể tham gia 3 loại phản ứng: cắt mạch, giữ nguyên mạch và tăng mạch. Xét các ví dụ sau:",
    "statements": [
      "Thủy phân tinh bột hoặc cellulose trong môi trường acid là phản ứng cắt mạch.",
      "Lưu hóa cao su bằng lưu huỳnh là phản ứng tăng mạch (khâu mạch).",
      "Thủy phân poly(vinyl acetate) trong NaOH tạo poly(vinyl alcohol) là phản ứng cắt mạch.",
      "Nhiệt phân polystyrene ở nhiệt độ cao thu lại styrene là phản ứng cắt mạch."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Thủy phân tinh bột/cellulose cắt đứt liên kết glycoside thành glucose nên là phản ứng cắt mạch polymer.<br><strong>b)</strong> Đúng — Lưu hóa cao su tạo cầu nối -S-S- nối các mạch với nhau thành mạng không gian nên là phản ứng tăng mạch.<br><strong>c)</strong> Sai — Thủy phân poly(vinyl acetate) thành poly(vinyl alcohol) chỉ thay đổi nhóm thế bên ngoài, giữ nguyên mạch chính carbon.<br><strong>d)</strong> Đúng — Nhiệt phân PS ở nhiệt độ cao cắt mạch thu lại monomer styrene (giải trùng hợp / cắt mạch).",
    "statementExplains": [
      "Đúng — Thủy phân tinh bột/cellulose cắt đứt liên kết glycoside thành glucose nên là phản ứng cắt mạch polymer.",
      "Đúng — Lưu hóa cao su tạo cầu nối -S-S- nối các mạch với nhau thành mạng không gian nên là phản ứng tăng mạch.",
      "Sai — Thủy phân poly(vinyl acetate) thành poly(vinyl alcohol) chỉ thay đổi nhóm thế bên ngoài, giữ nguyên mạch chính carbon.",
      "Đúng — Nhiệt phân PS ở nhiệt độ cao cắt mạch thu lại monomer styrene (giải trùng hợp / cắt mạch)."
    ]
  },
  {
    "id": "tf-12",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Phân loại theo nguồn gốc",
    "q": "Dựa vào nguồn gốc, polymer được chia thành thiên nhiên, bán tổng hợp và tổng hợp. Xét các nhận định sau:",
    "statements": [
      "Tinh bột, cellulose, tơ tằm và cao su thiên nhiên đều là polymer thiên nhiên.",
      "Tơ visco và tơ cellulose acetate thuộc loại polymer bán tổng hợp.",
      "PE, PP, PVC và nylon-6,6 đều là polymer tổng hợp.",
      "Cao su buna được khai thác trực tiếp từ mủ cây cao su."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Tinh bột, cellulose, tơ tằm và cao su thiên nhiên đều có sẵn trong tự nhiên (thực vật/động vật).<br><strong>b)</strong> Đúng — Tơ visco và tơ cellulose acetate chế biến hóa học từ cellulose thiên nhiên nên gọi là polymer bán tổng hợp.<br><strong>c)</strong> Đúng — PE, PP, PVC và nylon-6,6 đều do con người tổng hợp hoàn toàn từ các monomer hóa học.<br><strong>d)</strong> Sai — Cao su buna là cao su tổng hợp bằng phản ứng trùng hợp buta-1,3-diene, không lấy từ mủ cây cao su.",
    "statementExplains": [
      "Đúng — Tinh bột, cellulose, tơ tằm và cao su thiên nhiên đều có sẵn trong tự nhiên (thực vật/động vật).",
      "Đúng — Tơ visco và tơ cellulose acetate chế biến hóa học từ cellulose thiên nhiên nên gọi là polymer bán tổng hợp.",
      "Đúng — PE, PP, PVC và nylon-6,6 đều do con người tổng hợp hoàn toàn từ các monomer hóa học.",
      "Sai — Cao su buna là cao su tổng hợp bằng phản ứng trùng hợp buta-1,3-diene, không lấy từ mủ cây cao su."
    ]
  },
  {
    "id": "tf-13",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Vật liệu Composite",
    "q": "Vật liệu composite đang thay thế nhiều vật liệu truyền thống trong hàng không và xây dựng. Xét các nhận định sau:",
    "statements": [
      "Vật liệu composite gồm hai thành phần chính là vật liệu nền và vật liệu cốt.",
      "Vật liệu nền trong composite thường là polymer nhiệt dẻo hoặc polymer nhiệt rắn.",
      "Sợi thủy tinh và sợi carbon là các vật liệu cốt giúp tăng độ bền cơ học và độ cứng.",
      "Composite cốt sợi carbon nặng hơn thép gấp nhiều lần."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Vật liệu composite luôn gồm 2 thành phần chính: vật liệu nền và vật liệu cốt.<br><strong>b)</strong> Đúng — Vật liệu nền trong composite phổ biến nhất là polymer nhiệt dẻo hoặc polymer nhiệt rắn.<br><strong>c)</strong> Đúng — Vật liệu cốt dạng sợi (thủy tinh, carbon) chịu lực chính giúp tăng độ bền cơ học và độ cứng.<br><strong>d)</strong> Sai — Composite sợi carbon có khối lượng riêng rất nhỏ, nhẹ hơn thép nhiều lần nhưng bền tương đương hoặc hơn thép.",
    "statementExplains": [
      "Đúng — Vật liệu composite luôn gồm 2 thành phần chính: vật liệu nền và vật liệu cốt.",
      "Đúng — Vật liệu nền trong composite phổ biến nhất là polymer nhiệt dẻo hoặc polymer nhiệt rắn.",
      "Đúng — Vật liệu cốt dạng sợi (thủy tinh, carbon) chịu lực chính giúp tăng độ bền cơ học và độ cứng.",
      "Sai — Composite sợi carbon có khối lượng riêng rất nhỏ, nhẹ hơn thép nhiều lần nhưng bền tương đương hoặc hơn thép."
    ]
  },
  {
    "id": "tf-14",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Keo dán Epoxy",
    "q": "Keo dán epoxy (keo 2 thành phần) được sử dụng rộng rãi để dán kim loại, gỗ, gốm sứ, bê tông. Xét các nhận định sau:",
    "statements": [
      "Keo dán epoxy gồm hai thành phần chính là nhựa epoxy và chất đóng rắn (thường là amine).",
      "Khi trộn hai thành phần, phản ứng tạo mạng lưới không gian giúp mối dán cực kỳ bền chắc.",
      "Keo dán epoxy thuộc nhóm keo dán tự nhiên như hồ tinh bột.",
      "Mối dán bằng keo epoxy chịu lực tốt và chống thấm nước hiệu quả."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Keo dán epoxy 2 thành phần gồm nhựa epoxy và chất đóng rắn (thường là các hợp chất amine).<br><strong>b)</strong> Đúng — Khi trộn, phản ứng giữa nhóm epoxy và amine tạo mạng lưới không gian giúp mối dán cực bền chắc.<br><strong>c)</strong> Sai — Keo dán epoxy là keo dán tổng hợp, không phải keo dán tự nhiên.<br><strong>d)</strong> Đúng — Nhờ cấu trúc mạng không gian bền vững, mối dán epoxy chịu lực tốt và chống thấm nước hiệu quả.",
    "statementExplains": [
      "Đúng — Keo dán epoxy 2 thành phần gồm nhựa epoxy và chất đóng rắn (thường là các hợp chất amine).",
      "Đúng — Khi trộn, phản ứng giữa nhóm epoxy và amine tạo mạng lưới không gian giúp mối dán cực bền chắc.",
      "Sai — Keo dán epoxy là keo dán tổng hợp, không phải keo dán tự nhiên.",
      "Đúng — Nhờ cấu trúc mạng không gian bền vững, mối dán epoxy chịu lực tốt và chống thấm nước hiệu quả."
    ]
  },
  {
    "id": "tf-15",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Keo dán tự nhiên & tổng hợp",
    "q": "Xét các nhận định sau về các loại keo dán phổ biến trong đời sống:",
    "statements": [
      "Nhựa vá săm là dung dịch keo của cao su thiên nhiên hòa tan trong dung môi hữu cơ (xăng/toluene).",
      "Keo dán poly(urea-formaldehyde) được tổng hợp bằng phản ứng trùng ngưng urea và formaldehyde.",
      "Hồ tinh bột là một loại keo dán tự nhiên dùng để dán giấy.",
      "Tất cả các loại keo dán đều phải chứa kim loại nặng mới bám dính được."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Nhựa vá săm là dung dịch keo của cao su thiên nhiên hòa tan trong dung môi hữu cơ (xăng, toluene).<br><strong>b)</strong> Đúng — Keo poly(urea-formaldehyde) tạo từ phản ứng trùng ngưng urea với formaldehyde, hay dùng ép gỗ.<br><strong>c)</strong> Đúng — Hồ tinh bột điều chế từ tinh bột thiên nhiên là keo dán tự nhiên an toàn để dán giấy.<br><strong>d)</strong> Sai — Keo dán kết dính dựa trên tương tác bề mặt và đóng rắn polymer, không cần chứa kim loại nặng.",
    "statementExplains": [
      "Đúng — Nhựa vá săm là dung dịch keo của cao su thiên nhiên hòa tan trong dung môi hữu cơ (xăng, toluene).",
      "Đúng — Keo poly(urea-formaldehyde) tạo từ phản ứng trùng ngưng urea với formaldehyde, hay dùng ép gỗ.",
      "Đúng — Hồ tinh bột điều chế từ tinh bột thiên nhiên là keo dán tự nhiên an toàn để dán giấy.",
      "Sai — Keo dán kết dính dựa trên tương tác bề mặt và đóng rắn polymer, không cần chứa kim loại nặng."
    ]
  },
  {
    "id": "tf-16",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Nhựa sinh học PLA",
    "q": "Nhựa sinh học PLA (Poly(lactic acid)) là giải pháp thay thế thân thiện môi trường cho nhựa truyền thống. Xét các nhận định sau:",
    "statements": [
      "PLA được sản xuất từ nguồn nguyên liệu tái tạo như tinh bột ngô, sắn.",
      "PLA có khả năng phân hủy sinh học thành CO<sub>2</sub>, H<sub>2</sub>O và sinh khối nhờ vi sinh vật.",
      "Nhựa PLA chịu nhiệt rất cao (trên 250°C) nên dùng thoải mái trong lò nướng.",
      "Trong bảng 7 mã nhận diện RIC, nhựa sinh học PLA được xếp vào nhóm số 7 (OTHER)."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Nhựa sinh học PLA sản xuất từ lactic acid lên men từ tinh bột ngô, sắn (nguồn thực vật tái tạo).<br><strong>b)</strong> Đúng — PLA có liên kết ester dễ bị vi sinh vật phân hủy sinh học thành CO2, H2O và sinh khối.<br><strong>c)</strong> Sai — Nhựa PLA chịu nhiệt kém (dễ biến dạng quanh 50–60°C), không dùng được trong lò vi sóng hay lò nướng.<br><strong>d)</strong> Đúng — Trong 7 mã RIC, nhóm số 7 (OTHER) bao gồm PC, ABS, PMMA và cả nhựa sinh học PLA.",
    "statementExplains": [
      "Đúng — Nhựa sinh học PLA sản xuất từ lactic acid lên men từ tinh bột ngô, sắn (nguồn thực vật tái tạo).",
      "Đúng — PLA có liên kết ester dễ bị vi sinh vật phân hủy sinh học thành CO2, H2O và sinh khối.",
      "Sai — Nhựa PLA chịu nhiệt kém (dễ biến dạng quanh 50–60°C), không dùng được trong lò vi sóng hay lò nướng.",
      "Đúng — Trong 7 mã RIC, nhóm số 7 (OTHER) bao gồm PC, ABS, PMMA và cả nhựa sinh học PLA."
    ]
  },
  {
    "id": "tf-17",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Ô nhiễm rác thải nhựa",
    "q": "Rác thải nhựa và hạt vi nhựa là thách thức môi trường toàn cầu. Xét các nhận định sau:",
    "statements": [
      "Nhựa tổng hợp truyền thống (PE, PP, PVC, PS) tồn tại hàng trăm năm vì mạch carbon bền vững, khó bị vi sinh vật phân hủy.",
      "Đốt cháy nhựa PVC ngoài trời là biện pháp xử lý an toàn, không sinh khí độc.",
      "Vi nhựa (< 5 mm) có thể xâm nhập vào sinh vật biển và đi vào chuỗi thức ăn của con người.",
      "Áp dụng bộ nguyên tắc 3R giúp giảm thiểu đáng kể lượng rác thải nhựa ra môi trường."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Liên kết C–C không phân cực trong nhựa tổng hợp rất bền nên vi sinh vật khó phân hủy, tồn tại hàng trăm năm.<br><strong>b)</strong> Sai — Đốt nhựa PVC ngoài trời giải phóng khí HCl độc hại và có nguy cơ sinh chất độc dioxin.<br><strong>c)</strong> Đúng — Vi nhựa (< 5 mm) bị sinh vật biển ăn nhầm, tích tụ sinh học và đi vào chuỗi thức ăn của con người.<br><strong>d)</strong> Đúng — Thực hành 3R (Reduce – Reuse – Recycle) cắt giảm rác nhựa từ nguồn và tăng tỷ lệ tái chế.",
    "statementExplains": [
      "Đúng — Liên kết C–C không phân cực trong nhựa tổng hợp rất bền nên vi sinh vật khó phân hủy, tồn tại hàng trăm năm.",
      "Sai — Đốt nhựa PVC ngoài trời giải phóng khí HCl độc hại và có nguy cơ sinh chất độc dioxin.",
      "Đúng — Vi nhựa (< 5 mm) bị sinh vật biển ăn nhầm, tích tụ sinh học và đi vào chuỗi thức ăn của con người.",
      "Đúng — Thực hành 3R (Reduce – Reuse – Recycle) cắt giảm rác nhựa từ nguồn và tăng tỷ lệ tái chế."
    ]
  },
  {
    "id": "tf-18",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Polyethylene (PE)",
    "q": "Polyethylene (PE) là loại chất dẻo được sản xuất với sản lượng lớn hàng đầu thế giới. Xét các nhận định sau:",
    "statements": [
      "PE được điều chế bằng phản ứng trùng hợp monomer ethylene (CH<sub>2</sub>=CH<sub>2</sub>).",
      "Mắt xích của PE có phân tử khối là 28 g/mol.",
      "PE có khả năng cách điện tốt, không thấm nước và không tan trong nước.",
      "PE bị thủy phân nhanh chóng trong dung dịch NaOH loãng ở nhiệt độ thường."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PE được tổng hợp trực tiếp bằng phản ứng trùng hợp monomer ethylene (CH2=CH2).<br><strong>b)</strong> Đúng — Mắt xích PE (-CH2-CH2-) có công thức C2H4 nên M = 2×12 + 4 = 28 g/mol.<br><strong>c)</strong> Đúng — PE là polymer cách điện tốt, không thấm nước và hoàn toàn không tan trong nước.<br><strong>d)</strong> Sai — PE chỉ chứa liên kết C–C và C–H bền vững, không có nhóm chức bị thủy phân nên trơ với dung dịch NaOH.",
    "statementExplains": [
      "Đúng — PE được tổng hợp trực tiếp bằng phản ứng trùng hợp monomer ethylene (CH2=CH2).",
      "Đúng — Mắt xích PE (-CH2-CH2-) có công thức C2H4 nên M = 2×12 + 4 = 28 g/mol.",
      "Đúng — PE là polymer cách điện tốt, không thấm nước và hoàn toàn không tan trong nước.",
      "Sai — PE chỉ chứa liên kết C–C và C–H bền vững, không có nhóm chức bị thủy phân nên trơ với dung dịch NaOH."
    ]
  },
  {
    "id": "tf-19",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Thủy tinh hữu cơ (PMMA)",
    "q": "Poly(methyl methacrylate) (PMMA) còn gọi là thủy tinh hữu cơ (Plexiglas). Xét các nhận định sau:",
    "statements": [
      "PMMA được điều chế bằng phản ứng trùng hợp methyl methacrylate (CH<sub>2</sub>=C(CH<sub>3</sub>)-COOCH<sub>3</sub>).",
      "PMMA trong suốt, truyền ánh sáng tốt và nhẹ hơn thủy tinh vô cơ.",
      "Khối lượng phân tử của một mắt xích PMMA là 100 g/mol.",
      "PMMA là chất rắn có màu đen đục, không cho ánh sáng đi qua."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PMMA trùng hợp từ monomer methyl methacrylate có công thức CH2=C(CH3)-COOCH3.<br><strong>b)</strong> Đúng — PMMA trong suốt (truyền sáng > 90%), nhẹ và chịu va đập tốt hơn thủy tinh vô cơ.<br><strong>c)</strong> Đúng — Mắt xích PMMA (C5H8O2) có M = 60 + 8 + 32 = 100 g/mol.<br><strong>d)</strong> Sai — PMMA là chất rắn trong suốt như thủy tinh (nên gọi là thủy tinh hữu cơ), không có màu đen đục.",
    "statementExplains": [
      "Đúng — PMMA trùng hợp từ monomer methyl methacrylate có công thức CH2=C(CH3)-COOCH3.",
      "Đúng — PMMA trong suốt (truyền sáng > 90%), nhẹ và chịu va đập tốt hơn thủy tinh vô cơ.",
      "Đúng — Mắt xích PMMA (C5H8O2) có M = 60 + 8 + 32 = 100 g/mol.",
      "Sai — PMMA là chất rắn trong suốt như thủy tinh (nên gọi là thủy tinh hữu cơ), không có màu đen đục."
    ]
  },
  {
    "id": "tf-20",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Teflon (PTFE)",
    "q": "Teflon (poly(tetrafluoroethylene)) nổi tiếng với ứng dụng tráng chảo chống dính. Xét các nhận định sau:",
    "statements": [
      "Monomer dùng để tổng hợp Teflon là tetrafluoroethylene (CF<sub>2</sub>=CF<sub>2</sub>).",
      "Teflon có tính bền nhiệt và bền hóa chất rất cao nhờ liên kết C–F bền vững.",
      "Trong một mắt xích Teflon, phần trăm khối lượng nguyên tố fluorine là 76%.",
      "Teflon dễ dàng nóng chảy ở nhiệt độ 60°C."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Teflon (PTFE) được trùng hợp từ monomer tetrafluoroethylene (CF2=CF2).<br><strong>b)</strong> Đúng — Năng lượng liên kết C–F rất lớn nên Teflon cực kỳ bền nhiệt, bền hóa chất và chống dính.<br><strong>c)</strong> Đúng — Mắt xích C2F4 có M = 100 g/mol, trong đó F chiếm 4×19 = 76 g → %F = 76%.<br><strong>d)</strong> Sai — Teflon chịu nhiệt rất cao (nóng chảy trên 320°C), hoàn toàn không nóng chảy ở 60°C.",
    "statementExplains": [
      "Đúng — Teflon (PTFE) được trùng hợp từ monomer tetrafluoroethylene (CF2=CF2).",
      "Đúng — Năng lượng liên kết C–F rất lớn nên Teflon cực kỳ bền nhiệt, bền hóa chất và chống dính.",
      "Đúng — Mắt xích C2F4 có M = 100 g/mol, trong đó F chiếm 4×19 = 76 g → %F = 76%.",
      "Sai — Teflon chịu nhiệt rất cao (nóng chảy trên 320°C), hoàn toàn không nóng chảy ở 60°C."
    ]
  },
  {
    "id": "tf-21",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Polystyrene (PS)",
    "q": "Polystyrene (PS) được ứng dụng làm hộp xốp, khay thực phẩm và vật liệu cách nhiệt. Xét các nhận định sau:",
    "statements": [
      "PS được tổng hợp bằng phản ứng trùng hợp styrene (C<sub>6</sub>H<sub>5</sub>-CH=CH<sub>2</sub>).",
      "Khối lượng phân tử của một mắt xích PS là 104 g/mol.",
      "Trong tam giác tái chế RIC, nhựa PS mang ký hiệu số 6.",
      "Hộp xốp PS rất an toàn khi dùng để đựng canh đang sôi hoặc quay trong lò vi sóng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Polystyrene (PS) được tổng hợp bằng phản ứng trùng hợp styrene (C6H5-CH=CH2).<br><strong>b)</strong> Đúng — Mắt xích PS (C8H8) có M = 8×12 + 8 = 104 g/mol.<br><strong>c)</strong> Đúng — Trong bảng 7 ký hiệu nhựa RIC, Polystyrene (PS) mang ký hiệu số 6.<br><strong>d)</strong> Sai — Hộp xốp PS gặp nhiệt > 70°C sẽ giải phóng monomer styrene gây độc thần kinh, gan; tuyệt đối không quay lò vi sóng.",
    "statementExplains": [
      "Đúng — Polystyrene (PS) được tổng hợp bằng phản ứng trùng hợp styrene (C6H5-CH=CH2).",
      "Đúng — Mắt xích PS (C8H8) có M = 8×12 + 8 = 104 g/mol.",
      "Đúng — Trong bảng 7 ký hiệu nhựa RIC, Polystyrene (PS) mang ký hiệu số 6.",
      "Sai — Hộp xốp PS gặp nhiệt > 70°C sẽ giải phóng monomer styrene gây độc thần kinh, gan; tuyệt đối không quay lò vi sóng."
    ]
  },
  {
    "id": "tf-22",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Poly(vinyl acetate) & PVA",
    "q": "Xét quá trình điều chế poly(vinyl alcohol) từ poly(vinyl acetate):",
    "statements": [
      "Poly(vinyl acetate) được trùng hợp từ monomer CH<sub>2</sub>=CH-OCOCH<sub>3</sub>.",
      "Thủy phân poly(vinyl acetate) trong dung dịch NaOH tạo ra poly(vinyl alcohol) và CH<sub>3</sub>COONa.",
      "Phản ứng chuyển poly(vinyl acetate) thành poly(vinyl alcohol) là phản ứng giữ nguyên mạch.",
      "Có thể điều chế trực tiếp poly(vinyl alcohol) bằng cách trùng hợp vinyl alcohol bền vững."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Poly(vinyl acetate) được điều chế bằng phản ứng trùng hợp vinyl acetate (CH2=CH-OCOCH3).<br><strong>b)</strong> Đúng — Thủy phân nhóm ester trong NaOH tạo nhóm -OH gắn trên mạch carbon (poly(vinyl alcohol)) và muối CH3COONa.<br><strong>c)</strong> Đúng — Quá trình thủy phân chỉ biến đổi nhóm thế bên ngoài, không làm đứt mạch chính nên là phản ứng giữ nguyên mạch.<br><strong>d)</strong> Sai — Vinyl alcohol (CH2=CH-OH) không bền (tự đồng phân hóa thành CH3CHO) nên không thể trùng hợp trực tiếp.",
    "statementExplains": [
      "Đúng — Poly(vinyl acetate) được điều chế bằng phản ứng trùng hợp vinyl acetate (CH2=CH-OCOCH3).",
      "Đúng — Thủy phân nhóm ester trong NaOH tạo nhóm -OH gắn trên mạch carbon (poly(vinyl alcohol)) và muối CH3COONa.",
      "Đúng — Quá trình thủy phân chỉ biến đổi nhóm thế bên ngoài, không làm đứt mạch chính nên là phản ứng giữ nguyên mạch.",
      "Sai — Vinyl alcohol (CH2=CH-OH) không bền (tự đồng phân hóa thành CH3CHO) nên không thể trùng hợp trực tiếp."
    ]
  },
  {
    "id": "tf-23",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa số 1 (PET)",
    "q": "Nhựa số 1 (PET) xuất hiện rất phổ biến trên chai nước suối và nước ngọt có gas. Xét các nhận định sau:",
    "statements": [
      "Tên hóa học của PET là Poly(ethylene terephthalate).",
      "Chai nhựa PET chịu nhiệt kém, bắt đầu biến dạng ở nhiệt độ trên 70°C.",
      "Nên tái sử dụng chai nước suối PET nhiều tuần liền để đựng nước nóng mang đi học.",
      "Tái sử dụng chai PET nhiều lần làm xuất hiện vết xước tích tụ vi khuẩn và nguy cơ thôi nhiễm antimony."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — PET (số 1) là viết tắt của Poly(ethylene terephthalate).<br><strong>b)</strong> Đúng — Nhựa PET chịu nhiệt kém, bắt đầu biến dạng ở nhiệt độ trên 70°C và không dùng trong lò vi sóng.<br><strong>c)</strong> Sai — Chai PET chỉ thiết kế cho một lần sử dụng, không được tái sử dụng nhiều tuần hay đựng nước nóng.<br><strong>d)</strong> Đúng — Dùng lại nhiều lần làm chai xuất hiện vết xước siêu nhỏ tích tụ vi khuẩn và tăng nguy cơ thôi nhiễm antimony.",
    "statementExplains": [
      "Đúng — PET (số 1) là viết tắt của Poly(ethylene terephthalate).",
      "Đúng — Nhựa PET chịu nhiệt kém, bắt đầu biến dạng ở nhiệt độ trên 70°C và không dùng trong lò vi sóng.",
      "Sai — Chai PET chỉ thiết kế cho một lần sử dụng, không được tái sử dụng nhiều tuần hay đựng nước nóng.",
      "Đúng — Dùng lại nhiều lần làm chai xuất hiện vết xước siêu nhỏ tích tụ vi khuẩn và tăng nguy cơ thôi nhiễm antimony."
    ]
  },
  {
    "id": "tf-24",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa số 2 (HDPE)",
    "q": "Nhựa số 2 (HDPE) thường thấy ở chai sữa tươi, bình sữa tắm và chai nước giặt. Xét các nhận định sau:",
    "statements": [
      "HDPE là viết tắt của High-Density Polyethylene (Polyethylene mật độ cao).",
      "HDPE cứng, chịu va đập tốt, trơ về mặt hóa học và có mức độ an toàn cao.",
      "HDPE chịu nhiệt khá tốt (lên tới 110°C) và là loại nhựa dễ tái chế nhất.",
      "HDPE là loại nhựa độc hại nhất, tuyệt đối không được tái sử dụng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — HDPE là viết tắt của High-Density Polyethylene (Polyethylene mật độ cao).<br><strong>b)</strong> Đúng — HDPE cứng, bền va đập, trơ về mặt hóa học và có mức độ an toàn cao.<br><strong>c)</strong> Đúng — HDPE chịu nhiệt tới khoảng 110°C và là loại nhựa dễ tái chế nhất trong 7 nhóm.<br><strong>d)</strong> Sai — HDPE thuộc nhóm nhựa an toàn cao (cùng với PP số 5), có thể tái sử dụng đúng cách.",
    "statementExplains": [
      "Đúng — HDPE là viết tắt của High-Density Polyethylene (Polyethylene mật độ cao).",
      "Đúng — HDPE cứng, bền va đập, trơ về mặt hóa học và có mức độ an toàn cao.",
      "Đúng — HDPE chịu nhiệt tới khoảng 110°C và là loại nhựa dễ tái chế nhất trong 7 nhóm.",
      "Sai — HDPE thuộc nhóm nhựa an toàn cao (cùng với PP số 5), có thể tái sử dụng đúng cách."
    ]
  },
  {
    "id": "tf-25",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa số 3 (PVC)",
    "q": "Nhựa số 3 (PVC) phổ biến trong ống dẫn nước, áo mưa và vỏ dây điện. Xét các nhận định sau:",
    "statements": [
      "PVC là viết tắt của Poly(vinyl chloride).",
      "Để làm mềm PVC, nhà sản xuất thường thêm chất hóa dẻo Phthalates gây rối loạn nội tiết.",
      "PVC được xếp vào nhóm an toàn nhất để bọc thức ăn đang sôi và quay lò vi sóng.",
      "Khi gặp nhiệt độ cao, PVC có nguy cơ giải phóng monomer vinyl chloride gây ung thư."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — PVC là viết tắt của Poly(vinyl chloride), mang ký hiệu nhựa số 3.<br><strong>b)</strong> Đúng — Để làm mềm nhựa PVC, nhà sản xuất thường bổ sung chất hóa dẻo Phthalates gây rối loạn nội tiết.<br><strong>c)</strong> Sai — PVC thuộc nhóm độc hại cao, tuyệt đối tránh tiếp xúc thực phẩm nóng/dầu mỡ và không dùng lò vi sóng.<br><strong>d)</strong> Đúng — Ở nhiệt độ cao, PVC có nguy cơ giải phóng monomer vinyl chloride — tác nhân gây ung thư.",
    "statementExplains": [
      "Đúng — PVC là viết tắt của Poly(vinyl chloride), mang ký hiệu nhựa số 3.",
      "Đúng — Để làm mềm nhựa PVC, nhà sản xuất thường bổ sung chất hóa dẻo Phthalates gây rối loạn nội tiết.",
      "Sai — PVC thuộc nhóm độc hại cao, tuyệt đối tránh tiếp xúc thực phẩm nóng/dầu mỡ và không dùng lò vi sóng.",
      "Đúng — Ở nhiệt độ cao, PVC có nguy cơ giải phóng monomer vinyl chloride — tác nhân gây ung thư."
    ]
  },
  {
    "id": "tf-26",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa số 4 (LDPE)",
    "q": "Nhựa số 4 (LDPE) rất quen thuộc qua túi nylon đi chợ và màng bọc thực phẩm gia dụng. Xét các nhận định sau:",
    "statements": [
      "LDPE là viết tắt của Low-Density Polyethylene (Polyethylene mật độ thấp).",
      "LDPE mềm, dẻo dai, chống thấm nước tốt và không chứa BPA.",
      "LDPE có khả năng chịu nhiệt rất cao, lên tới 180°C.",
      "Không nên dùng màng bọc LDPE bọc trực tiếp thức ăn đang sôi hoặc dùng trong lò vi sóng."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — LDPE là viết tắt của Low-Density Polyethylene (Polyethylene mật độ thấp), ký hiệu số 4.<br><strong>b)</strong> Đúng — LDPE mềm, dẻo dai, chống thấm nước tốt và không chứa BPA.<br><strong>c)</strong> Sai — LDPE chịu nhiệt kém, nóng chảy ngay ở khoảng 70°C – 80°C (không thể chịu tới 180°C).<br><strong>d)</strong> Đúng — Do chịu nhiệt kém nên không dùng màng bọc LDPE bọc thức ăn đang sôi hay quay lò vi sóng.",
    "statementExplains": [
      "Đúng — LDPE là viết tắt của Low-Density Polyethylene (Polyethylene mật độ thấp), ký hiệu số 4.",
      "Đúng — LDPE mềm, dẻo dai, chống thấm nước tốt và không chứa BPA.",
      "Sai — LDPE chịu nhiệt kém, nóng chảy ngay ở khoảng 70°C – 80°C (không thể chịu tới 180°C).",
      "Đúng — Do chịu nhiệt kém nên không dùng màng bọc LDPE bọc thức ăn đang sôi hay quay lò vi sóng."
    ]
  },
  {
    "id": "tf-27",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa số 5 (PP)",
    "q": "Nhựa số 5 (PP) được khuyến nghị ưu tiên khi chọn hộp đựng thực phẩm. Xét các nhận định sau:",
    "statements": [
      "Tên hóa học của nhựa số 5 là Polypropylene.",
      "Nhựa PP chịu nhiệt cao lên tới 130°C – 160°C và kháng dầu mỡ tốt.",
      "Hộp nhựa PP có ký hiệu Microwave Safe có thể dùng an toàn trong lò vi sóng.",
      "Hộp nhựa PP có thể dùng mãi mãi kể cả khi bên trong đã trầy xước sâu và ngả đục."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Nhựa số 5 có tên hóa học là Polypropylene (PP).<br><strong>b)</strong> Đúng — PP chịu nhiệt cao lên tới 130°C – 160°C và kháng dầu mỡ, axit/kiềm nhẹ rất tốt.<br><strong>c)</strong> Đúng — Hộp nhựa PP có nhãn Microwave Safe là lựa chọn an toàn nhất để hâm nóng trong lò vi sóng.<br><strong>d)</strong> Sai — Khi hộp PP trầy xước sâu, ngả màu đục hoặc bám mùi lâu ngày là dấu hiệu lão hóa polymer, cần loại bỏ thay mới.",
    "statementExplains": [
      "Đúng — Nhựa số 5 có tên hóa học là Polypropylene (PP).",
      "Đúng — PP chịu nhiệt cao lên tới 130°C – 160°C và kháng dầu mỡ, axit/kiềm nhẹ rất tốt.",
      "Đúng — Hộp nhựa PP có nhãn Microwave Safe là lựa chọn an toàn nhất để hâm nóng trong lò vi sóng.",
      "Sai — Khi hộp PP trầy xước sâu, ngả màu đục hoặc bám mùi lâu ngày là dấu hiệu lão hóa polymer, cần loại bỏ thay mới."
    ]
  },
  {
    "id": "tf-28",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa số 6 (PS)",
    "q": "Hộp xốp đựng cơm/xôi thường được làm từ nhựa số 6 (PS). Xét các nhận định sau:",
    "statements": [
      "PS là viết tắt của Polystyrene.",
      "Ở dạng bọt xốp, PS siêu nhẹ và cách nhiệt tốt.",
      "Khi đựng đồ ăn nóng (>70°C), đồ chua (chanh, giấm) hoặc dầu mỡ, PS dễ giải phóng styrene độc hại.",
      "Hộp xốp PS dính dầu mỡ nên bỏ vào ngăn nhựa tái chế sạch."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PS là viết tắt của Polystyrene, mang ký hiệu số 6.<br><strong>b)</strong> Đúng — Ở dạng bọt xốp, PS siêu nhẹ và cách nhiệt tốt nên hay làm hộp cơm xốp.<br><strong>c)</strong> Đúng — Trên 70°C hoặc gặp axit (chanh, giấm) và dầu mỡ nóng, PS giải phóng monomer styrene độc hại.<br><strong>d)</strong> Sai — Hộp xốp PS dính dầu mỡ rất khó làm sạch và gần như không thể tái chế, phải bỏ vào ngăn rác thải còn lại.",
    "statementExplains": [
      "Đúng — PS là viết tắt của Polystyrene, mang ký hiệu số 6.",
      "Đúng — Ở dạng bọt xốp, PS siêu nhẹ và cách nhiệt tốt nên hay làm hộp cơm xốp.",
      "Đúng — Trên 70°C hoặc gặp axit (chanh, giấm) và dầu mỡ nóng, PS giải phóng monomer styrene độc hại.",
      "Sai — Hộp xốp PS dính dầu mỡ rất khó làm sạch và gần như không thể tái chế, phải bỏ vào ngăn rác thải còn lại."
    ]
  },
  {
    "id": "tf-29",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa số 7 (OTHER)",
    "q": "Nhóm nhựa mang ký hiệu số 7 (OTHER) bao gồm nhiều loại nhựa khác nhau. Xét các nhận định sau:",
    "statements": [
      "Nhóm số 7 gồm các loại nhựa ngoài 6 nhóm đầu, phổ biến như PC, ABS, PMMA và PLA.",
      "Nhựa Polycarbonate (PC) chứa BPA (Bisphenol A) gây rối loạn nội tiết.",
      "Ký hiệu 'BPA Free' chứng tỏ sản phẩm không chứa hóa chất Bisphenol A.",
      "Tất cả các loại nhựa thuộc nhóm số 7 đều độc hại như nhau."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Nhóm số 7 (OTHER) gồm tất cả các nhựa ngoài 6 nhóm đầu như PC, ABS, PMMA và PLA.<br><strong>b)</strong> Đúng — Nhựa Polycarbonate (PC) chứa Bisphenol A (BPA) gây rối loạn nội tiết khi gặp nhiệt cao hoặc trầy xước.<br><strong>c)</strong> Đúng — Nhãn 'BPA Free' xác nhận sản phẩm không chứa hóa chất Bisphenol A.<br><strong>d)</strong> Sai — Nhóm số 7 rất đa dạng: nhựa PC chứa BPA cần tránh đồ nóng, nhưng nhựa sinh học PLA hay Tritan BPA-Free lại an toàn.",
    "statementExplains": [
      "Đúng — Nhóm số 7 (OTHER) gồm tất cả các nhựa ngoài 6 nhóm đầu như PC, ABS, PMMA và PLA.",
      "Đúng — Nhựa Polycarbonate (PC) chứa Bisphenol A (BPA) gây rối loạn nội tiết khi gặp nhiệt cao hoặc trầy xước.",
      "Đúng — Nhãn 'BPA Free' xác nhận sản phẩm không chứa hóa chất Bisphenol A.",
      "Sai — Nhóm số 7 rất đa dạng: nhựa PC chứa BPA cần tránh đồ nóng, nhưng nhựa sinh học PLA hay Tritan BPA-Free lại an toàn."
    ]
  },
  {
    "id": "tf-30",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • So sánh các mã nhựa RIC",
    "q": "Xét mức độ an toàn của 7 loại nhựa RIC khi tiếp xúc với thực phẩm nóng:",
    "statements": [
      "Nhựa số 5 (PP) là lựa chọn an toàn nhất trong 7 loại nhựa để đựng thức ăn nóng.",
      "Tổ hợp nhựa số 1 (PET), số 3 (PVC) và số 6 (PS) đều không nên dùng đựng đồ nóng hoặc quay lò vi sóng.",
      "Mã nhận diện RIC dưới đáy chai cho biết bản chất hóa học của polymer tạo nên sản phẩm.",
      "Con số trong tam giác tái chế cho biết số lần tối đa được phép dùng lại chiếc hộp đó."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Trong 7 mã nhựa RIC, nhựa số 5 (PP) chịu nhiệt 130–160°C và an toàn nhất cho thực phẩm.<br><strong>b)</strong> Đúng — Nhựa số 1 (PET), số 3 (PVC) và số 6 (PS) đều chịu nhiệt kém hoặc thôi nhiễm chất độc khi đựng đồ nóng.<br><strong>c)</strong> Đúng — Mã nhận diện RIC cho biết bản chất hóa học của polymer để phân loại tái chế và dùng an toàn.<br><strong>d)</strong> Sai — Con số 1–7 chỉ là mã định danh loại polymer, KHÔNG phải số lần được phép tái sử dụng.",
    "statementExplains": [
      "Đúng — Trong 7 mã nhựa RIC, nhựa số 5 (PP) chịu nhiệt 130–160°C và an toàn nhất cho thực phẩm.",
      "Đúng — Nhựa số 1 (PET), số 3 (PVC) và số 6 (PS) đều chịu nhiệt kém hoặc thôi nhiễm chất độc khi đựng đồ nóng.",
      "Đúng — Mã nhận diện RIC cho biết bản chất hóa học của polymer để phân loại tái chế và dùng an toàn.",
      "Sai — Con số 1–7 chỉ là mã định danh loại polymer, KHÔNG phải số lần được phép tái sử dụng."
    ]
  },
  {
    "id": "tf-31",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Mã hóa học nhựa gia dụng",
    "q": "Xét thành phần và ứng dụng của một số sản phẩm nhựa hằng ngày:",
    "statements": [
      "Chai nước suối thường làm từ nhựa số 1 (PET), còn nắp chai thường làm từ PP (số 5) hoặc HDPE (số 2).",
      "Ống nhựa dẫn nước và vỏ dây cáp điện thường sản xuất từ nhựa số 3 (PVC).",
      "Bình sữa trẻ em và hộp sữa chua thường làm từ nhựa số 5 (PP).",
      "Túi nylon đi chợ chủ yếu được sản xuất từ nhựa số 6 (PS)."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Thân chai nước suối làm từ PET (số 1), còn nắp chai cứng hơn thường làm từ PP (số 5) hoặc HDPE (số 2).<br><strong>b)</strong> Đúng — PVC (số 3) bền cơ học, cách điện tốt nên phổ biến làm ống nước và vỏ dây cáp điện.<br><strong>c)</strong> Đúng — PP (số 5) an toàn thực phẩm, chịu nhiệt tốt nên dùng làm bình sữa trẻ em, hộp sữa chua.<br><strong>d)</strong> Sai — Túi nylon đi chợ dẻo dai chủ yếu làm từ LDPE (số 4) hoặc HDPE (số 2), không phải PS (số 6).",
    "statementExplains": [
      "Đúng — Thân chai nước suối làm từ PET (số 1), còn nắp chai cứng hơn thường làm từ PP (số 5) hoặc HDPE (số 2).",
      "Đúng — PVC (số 3) bền cơ học, cách điện tốt nên phổ biến làm ống nước và vỏ dây cáp điện.",
      "Đúng — PP (số 5) an toàn thực phẩm, chịu nhiệt tốt nên dùng làm bình sữa trẻ em, hộp sữa chua.",
      "Sai — Túi nylon đi chợ dẻo dai chủ yếu làm từ LDPE (số 4) hoặc HDPE (số 2), không phải PS (số 6)."
    ]
  },
  {
    "id": "tf-32",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhiệt độ giới hạn của nhựa",
    "q": "Nhiệt độ sử dụng là yếu tố quan trọng để tránh thôi nhiễm chất độc từ nhựa. Xét các nhận định sau:",
    "statements": [
      "Nhựa PET (số 1) bắt đầu biến dạng ở nhiệt độ trên 70°C.",
      "Nhựa LDPE (số 4) nóng chảy ở khoảng 70°C – 80°C.",
      "Nhựa HDPE (số 2) chịu nhiệt khá tốt lên tới khoảng 110°C.",
      "Nhựa PP (số 5) chỉ chịu được tối đa 60°C."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PET (số 1) chịu nhiệt kém, bắt đầu biến dạng trên 70°C.<br><strong>b)</strong> Đúng — LDPE (số 4) nóng chảy ở khoảng 70°C – 80°C.<br><strong>c)</strong> Đúng — HDPE (số 2) chịu nhiệt khá tốt lên tới khoảng 110°C.<br><strong>d)</strong> Sai — PP (số 5) chịu nhiệt rất cao, lên tới 130°C – 160°C (không phải tối đa 60°C).",
    "statementExplains": [
      "Đúng — PET (số 1) chịu nhiệt kém, bắt đầu biến dạng trên 70°C.",
      "Đúng — LDPE (số 4) nóng chảy ở khoảng 70°C – 80°C.",
      "Đúng — HDPE (số 2) chịu nhiệt khá tốt lên tới khoảng 110°C.",
      "Sai — PP (số 5) chịu nhiệt rất cao, lên tới 130°C – 160°C (không phải tối đa 60°C)."
    ]
  },
  {
    "id": "tf-33",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Chất phụ gia & thôi nhiễm",
    "q": "Xét các hóa chất có nguy cơ thôi nhiễm từ đồ nhựa khi sử dụng sai cách:",
    "statements": [
      "Nhựa PVC (số 3) thường chứa chất hóa dẻo Phthalates.",
      "Nhựa PC (số 7) có nguy cơ giải phóng Bisphenol A (BPA).",
      "Hộp xốp PS (số 6) có nguy cơ giải phóng monomer styrene khi gặp nhiệt/axit/dầu mỡ.",
      "Nhựa PP (số 5) giải phóng khí chlorine khi đựng nước lọc lạnh."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Phthalates thường được thêm vào PVC (số 3) làm chất hóa dẻo.<br><strong>b)</strong> Đúng — Nhựa Polycarbonate (PC – số 7) có nguy cơ giải phóng BPA (Bisphenol A).<br><strong>c)</strong> Đúng — Hộp xốp PS (số 6) có nguy cơ giải phóng monomer styrene khi gặp nhiệt/axit/dầu mỡ.<br><strong>d)</strong> Sai — PP chỉ cấu tạo từ C và H (hydrocarbon), hoàn toàn không chứa chlorine.",
    "statementExplains": [
      "Đúng — Phthalates thường được thêm vào PVC (số 3) làm chất hóa dẻo.",
      "Đúng — Nhựa Polycarbonate (PC – số 7) có nguy cơ giải phóng BPA (Bisphenol A).",
      "Đúng — Hộp xốp PS (số 6) có nguy cơ giải phóng monomer styrene khi gặp nhiệt/axit/dầu mỡ.",
      "Sai — PP chỉ cấu tạo từ C và H (hydrocarbon), hoàn toàn không chứa chlorine."
    ]
  },
  {
    "id": "tf-34",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Tính toán hệ số polymer hóa PE & PVC",
    "q": "Xét hai mẫu nhựa: mẫu PE có M = 280 000 g/mol và mẫu PVC có M = 312 500 g/mol. Xét các nhận định sau:",
    "statements": [
      "Phân tử khối một mắt xích PE là 28 g/mol.",
      "Hệ số polymer hóa trung bình của mẫu PE trên là 10 000.",
      "Phân tử khối một mắt xích PVC là 62,5 g/mol.",
      "Hệ số polymer hóa trung bình của mẫu PVC trên là 10 000."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Mắt xích PE (-CH2-CH2-) có M = 28 g/mol.<br><strong>b)</strong> Đúng — Hệ số polymer hóa của mẫu PE là n = 280 000 / 28 = 10 000.<br><strong>c)</strong> Đúng — Mắt xích PVC (-CH2-CHCl-) có M = 62,5 g/mol.<br><strong>d)</strong> Sai — Hệ số polymer hóa của mẫu PVC là n = 312 500 / 62,5 = 5 000, không phải 10 000.",
    "statementExplains": [
      "Đúng — Mắt xích PE (-CH2-CH2-) có M = 28 g/mol.",
      "Đúng — Hệ số polymer hóa của mẫu PE là n = 280 000 / 28 = 10 000.",
      "Đúng — Mắt xích PVC (-CH2-CHCl-) có M = 62,5 g/mol.",
      "Sai — Hệ số polymer hóa của mẫu PVC là n = 312 500 / 62,5 = 5 000, không phải 10 000."
    ]
  },
  {
    "id": "tf-35",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Tính toán sản xuất PE & PP",
    "q": "Xét phản ứng trùng hợp ethylene tạo PE và propylene tạo PP:",
    "statements": [
      "Từ 10 tấn ethylene trùng hợp với hiệu suất 80% thu được 8 tấn PE.",
      "Từ 8,4 tấn propylene trùng hợp với hiệu suất 75% thu được 6,3 tấn PP.",
      "Cả hai phản ứng trùng hợp trên đều không sinh ra sản phẩm phụ H<sub>2</sub>O.",
      "Để thu được 10 tấn PE (H = 80%) chỉ cần dùng 8 tấn ethylene."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Phản ứng trùng hợp bảo toàn khối lượng: m(PE) = 10 × 80% = 8 tấn.<br><strong>b)</strong> Đúng — m(PP) = 8,4 × 75% = 6,3 tấn.<br><strong>c)</strong> Đúng — Trùng hợp ethylene và propylene đều không tách ra phân tử nhỏ H2O.<br><strong>d)</strong> Sai — Để thu được 10 tấn PE với H = 80%, lượng ethylene cần dùng là 10 / 0,8 = 12,5 tấn (không phải 8 tấn).",
    "statementExplains": [
      "Đúng — Phản ứng trùng hợp bảo toàn khối lượng: m(PE) = 10 × 80% = 8 tấn.",
      "Đúng — m(PP) = 8,4 × 75% = 6,3 tấn.",
      "Đúng — Trùng hợp ethylene và propylene đều không tách ra phân tử nhỏ H2O.",
      "Sai — Để thu được 10 tấn PE với H = 80%, lượng ethylene cần dùng là 10 / 0,8 = 12,5 tấn (không phải 8 tấn)."
    ]
  },
  {
    "id": "tf-36",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Nhựa nhiệt dẻo vs Nhiệt rắn",
    "q": "Phân biệt nhựa nhiệt dẻo và nhựa nhiệt rắn trong thực tiễn tái chế:",
    "statements": [
      "PE, PP, PVC, PS và PMMA đều là các chất nhiệt dẻo.",
      "Nhựa nhiệt dẻo mềm chảy khi đun nóng và đóng rắn lại khi để nguội.",
      "Poly(phenol-formaldehyde) (nhựa bakelite) là chất nhiệt rắn, không tái chế bằng cách nấu chảy được.",
      "Tất cả các loại nhựa nhiệt rắn đều có mạch thẳng không phân nhánh."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PE, PP, PVC, PS và PMMA đều có mạch không nhánh/ít nhánh nên là nhựa nhiệt dẻo.<br><strong>b)</strong> Đúng — Nhựa nhiệt dẻo mềm chảy khi đun nóng và đóng rắn lại khi để nguội nên tái chế được.<br><strong>c)</strong> Đúng — Nhựa bakelite (PPF mạng không gian) là nhựa nhiệt rắn, không nóng chảy nên không tái chế bằng cách nấu chảy.<br><strong>d)</strong> Sai — Nhựa nhiệt rắn có cấu trúc mạng không gian liên kết ngang bền chặt, không phải mạch thẳng.",
    "statementExplains": [
      "Đúng — PE, PP, PVC, PS và PMMA đều có mạch không nhánh/ít nhánh nên là nhựa nhiệt dẻo.",
      "Đúng — Nhựa nhiệt dẻo mềm chảy khi đun nóng và đóng rắn lại khi để nguội nên tái chế được.",
      "Đúng — Nhựa bakelite (PPF mạng không gian) là nhựa nhiệt rắn, không nóng chảy nên không tái chế bằng cách nấu chảy.",
      "Sai — Nhựa nhiệt rắn có cấu trúc mạng không gian liên kết ngang bền chặt, không phải mạch thẳng."
    ]
  },
  {
    "id": "tf-37",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Tái chế nhựa PET",
    "q": "Chai nước suối PET là một trong những loại rác thải nhựa phổ biến nhất. Xét các nhận định sau:",
    "statements": [
      "PET thuộc nhóm polyester vì chứa các liên kết ester -COO- trong mạch chính.",
      "Cần đổ rỗng nước, tráng sơ và ép dẹp chai PET trước khi bỏ vào thùng tái chế.",
      "Nên tách riêng nắp chai (PP/HDPE) với thân chai PET khi phân loại sâu.",
      "Chai PET sau khi rửa sạch có thể chôn xuống vườn trường để tự phân hủy trong 1 tuần."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PET là poly(ethylene terephthalate), mạch chính có các nhóm ester -COO- nên thuộc nhóm polyester.<br><strong>b)</strong> Đúng — Đổ rỗng, tráng sơ và ép dẹp giúp chai sạch, không mốc và giảm thể tích vận chuyển tái chế.<br><strong>c)</strong> Đúng — Nắp chai (PP/HDPE) và thân chai (PET) là hai loại nhựa khác nhau nên tách riêng giúp tái chế tinh khiết hơn.<br><strong>d)</strong> Sai — PET là nhựa tổng hợp bền vững, tồn tại hàng trăm năm trong đất chứ không thể tự phân hủy trong 1 tuần.",
    "statementExplains": [
      "Đúng — PET là poly(ethylene terephthalate), mạch chính có các nhóm ester -COO- nên thuộc nhóm polyester.",
      "Đúng — Đổ rỗng, tráng sơ và ép dẹp giúp chai sạch, không mốc và giảm thể tích vận chuyển tái chế.",
      "Đúng — Nắp chai (PP/HDPE) và thân chai (PET) là hai loại nhựa khác nhau nên tách riêng giúp tái chế tinh khiết hơn.",
      "Sai — PET là nhựa tổng hợp bền vững, tồn tại hàng trăm năm trong đất chứ không thể tự phân hủy trong 1 tuần."
    ]
  },
  {
    "id": "tf-38",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Nguyên tắc 3R (Reduce)",
    "q": "Reduce (Tiết giảm) là nguyên tắc đầu tiên trong bộ 3R. Xét các hành động sau tại trường học:",
    "statements": [
      "Reduce giữ vai trò ưu tiên hàng đầu nhằm ngăn chặn rác nhựa phát sinh ngay từ nguồn.",
      "Mang bình nước cá nhân (inox, thủy tinh hoặc PP số 5) là thực hành Reduce.",
      "Thay băng rôn nhựa PVC dùng 1 lần bằng màn hình LED trong sự kiện là thực hành Reduce.",
      "Xin thêm nhiều túi nylon nhỏ để bọc riêng từng món đồ ăn vặt là thực hành Reduce."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Reduce (Giảm thiểu) luôn là ưu tiên hàng đầu để ngăn rác nhựa phát sinh ngay từ đầu.<br><strong>b)</strong> Đúng — Mang bình cá nhân giúp cắt giảm hàng trăm chai nước suối PET dùng 1 lần mỗi năm.<br><strong>c)</strong> Đúng — Dùng màn hình LED thay băng rôn nhựa PVC dùng 1 lần giúp giảm trực tiếp rác thải nhựa sự kiện.<br><strong>d)</strong> Sai — Xin thêm nhiều túi nylon nhỏ làm phát sinh thêm rác thải nhựa, hoàn toàn trái ngược với Reduce.",
    "statementExplains": [
      "Đúng — Reduce (Giảm thiểu) luôn là ưu tiên hàng đầu để ngăn rác nhựa phát sinh ngay từ đầu.",
      "Đúng — Mang bình cá nhân giúp cắt giảm hàng trăm chai nước suối PET dùng 1 lần mỗi năm.",
      "Đúng — Dùng màn hình LED thay băng rôn nhựa PVC dùng 1 lần giúp giảm trực tiếp rác thải nhựa sự kiện.",
      "Sai — Xin thêm nhiều túi nylon nhỏ làm phát sinh thêm rác thải nhựa, hoàn toàn trái ngược với Reduce."
    ]
  },
  {
    "id": "tf-39",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Nguyên tắc 3R (Reuse)",
    "q": "Reuse (Tái sử dụng) giúp kéo dài vòng đời sản phẩm nhựa. Xét các nhận định sau:",
    "statements": [
      "Mục tiêu của Reuse là dùng lại sản phẩm nhiều lần hoặc chuyển đổi công năng sáng tạo.",
      "Tận dụng vỏ chai PET sạch làm chậu trồng cây, ống đựng bút, tên lửa nước STEM gọi là Upcycling.",
      "Có thể tái sử dụng an toàn hộp nhựa số 2 (HDPE) và số 5 (PP) để đựng thực phẩm.",
      "Nên tái sử dụng hộp xốp số 6 (PS) nhiều lần để đựng canh nóng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Reuse nhằm kéo dài vòng đời sản phẩm qua việc dùng lại an toàn hoặc sáng tạo công năng mới.<br><strong>b)</strong> Đúng — Tận dụng vỏ chai nhựa sạch làm chậu cây, ống bút, tên lửa STEM gọi là Tái sử dụng sáng tạo (Upcycling).<br><strong>c)</strong> Đúng — Nhựa số 2 (HDPE) và số 5 (PP) an toàn cao, được phép tái sử dụng nhiều lần cho thực phẩm.<br><strong>d)</strong> Sai — Hộp xốp số 6 (PS) chỉ dùng 1 lần và tuyệt đối không đựng đồ ăn nóng vì thôi nhiễm styrene.",
    "statementExplains": [
      "Đúng — Reuse nhằm kéo dài vòng đời sản phẩm qua việc dùng lại an toàn hoặc sáng tạo công năng mới.",
      "Đúng — Tận dụng vỏ chai nhựa sạch làm chậu cây, ống bút, tên lửa STEM gọi là Tái sử dụng sáng tạo (Upcycling).",
      "Đúng — Nhựa số 2 (HDPE) và số 5 (PP) an toàn cao, được phép tái sử dụng nhiều lần cho thực phẩm.",
      "Sai — Hộp xốp số 6 (PS) chỉ dùng 1 lần và tuyệt đối không đựng đồ ăn nóng vì thôi nhiễm styrene."
    ]
  },
  {
    "id": "tf-40",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Nguyên tắc 3R (Recycle)",
    "q": "Recycle (Tái chế) giúp biến rác nhựa thành nguyên liệu mới. Xét các nhận định sau:",
    "statements": [
      "Phân loại rác thải đúng quy định ngay tại nguồn là yếu tố tiên quyết để tái chế hiệu quả.",
      "Hệ thống thùng rác 3 ngăn gồm: Rác hữu cơ – Nhựa/rác tái chế sạch – Rác thải còn lại.",
      "Ép dẹp vỏ chai nhựa giúp giảm đáng kể thể tích và tối ưu chi phí vận chuyển.",
      "Bỏ vỏ chai nhựa còn đầy nước ngọt lẫn với thức ăn thừa sẽ giúp tái chế nhanh hơn."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Phân loại rác đúng quy định ngay tại nguồn là yếu tố tiên quyết để tái chế đạt hiệu quả cao.<br><strong>b)</strong> Đúng — Cụm thùng rác chuẩn trường học chia 3 ngăn: Rác hữu cơ – Nhựa/rác tái chế sạch – Rác thải còn lại.<br><strong>c)</strong> Đúng — Ép dẹp vỏ chai làm giảm đáng kể thể tích chiếm chỗ, giúp vận chuyển tái chế hiệu quả hơn.<br><strong>d)</strong> Sai — Nước ngọt thừa và thức ăn gây mùi hôi, nấm mốc làm nhiễm bẩn và hỏng cả lô nhựa tái chế.",
    "statementExplains": [
      "Đúng — Phân loại rác đúng quy định ngay tại nguồn là yếu tố tiên quyết để tái chế đạt hiệu quả cao.",
      "Đúng — Cụm thùng rác chuẩn trường học chia 3 ngăn: Rác hữu cơ – Nhựa/rác tái chế sạch – Rác thải còn lại.",
      "Đúng — Ép dẹp vỏ chai làm giảm đáng kể thể tích chiếm chỗ, giúp vận chuyển tái chế hiệu quả hơn.",
      "Sai — Nước ngọt thừa và thức ăn gây mùi hôi, nấm mốc làm nhiễm bẩn và hỏng cả lô nhựa tái chế."
    ]
  },
  {
    "id": "tf-41",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Căng tin Xanh trường học",
    "q": "Xét các giải pháp xây dựng Căng tin Xanh giảm thiểu rác thải nhựa:",
    "statements": [
      "Thay hộp xốp PS và ly nhựa dùng 1 lần bằng tô sứ, khay inox rửa lại được hoặc hộp bã mía.",
      "Giảm giá đồ ăn/đồ uống cho học sinh tự mang hộp và bình nước cá nhân.",
      "Sử dụng bình nước lớn 20L kèm ly giấy trong hội thảo thay cho hàng trăm chai nước suối nhỏ.",
      "Quấn nhiều lớp màng bọc PVC quanh thức ăn đang bốc khói nóng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Thay hộp xốp, ly nhựa 1 lần bằng tô sứ, khay inox, hộp bã mía giúp giảm mạnh rác thải nhựa căng tin.<br><strong>b)</strong> Đúng — Chính sách giảm giá khuyến khích học sinh chủ động mang hộp, bình cá nhân hằng ngày.<br><strong>c)</strong> Đúng — Dùng bình 20L kèm ly giấy thay thế hàng trăm chai nước suối PET dùng 1 lần trong hội thảo.<br><strong>d)</strong> Sai — Quấn màng bọc PVC quanh thức ăn nóng làm thôi nhiễm Phthalates và vinyl chloride rất nguy hiểm.",
    "statementExplains": [
      "Đúng — Thay hộp xốp, ly nhựa 1 lần bằng tô sứ, khay inox, hộp bã mía giúp giảm mạnh rác thải nhựa căng tin.",
      "Đúng — Chính sách giảm giá khuyến khích học sinh chủ động mang hộp, bình cá nhân hằng ngày.",
      "Đúng — Dùng bình 20L kèm ly giấy thay thế hàng trăm chai nước suối PET dùng 1 lần trong hội thảo.",
      "Sai — Quấn màng bọc PVC quanh thức ăn nóng làm thôi nhiễm Phthalates và vinyl chloride rất nguy hiểm."
    ]
  },
  {
    "id": "tf-42",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Khái niệm & Phân loại Tơ",
    "q": "Tơ là vật liệu polymer quan trọng trong ngành dệt may. Xét các nhận định sau:",
    "statements": [
      "Polymer dùng làm tơ có mạch không phân nhánh, xếp song song với nhau.",
      "Bông, đay, tơ tằm và len lông cừu đều là tơ thiên nhiên.",
      "Tơ visco và tơ cellulose acetate thuộc nhóm tơ bán tổng hợp.",
      "Nylon-6,6 và tơ nitron thuộc nhóm tơ thiên nhiên."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Polymer dùng làm tơ phải có mạch không phân nhánh, xếp song song để dễ kéo sợi mảnh, dai và bền.<br><strong>b)</strong> Đúng — Bông, đay (cellulose) và tơ tằm, len (protein) đều là tơ thiên nhiên.<br><strong>c)</strong> Đúng — Tơ visco và tơ cellulose acetate chế biến từ cellulose tự nhiên nên là tơ bán tổng hợp.<br><strong>d)</strong> Sai — Nylon-6,6 và tơ nitron được tổng hợp hoàn toàn bằng phương pháp hóa học (tơ tổng hợp), không phải tơ thiên nhiên.",
    "statementExplains": [
      "Đúng — Polymer dùng làm tơ phải có mạch không phân nhánh, xếp song song để dễ kéo sợi mảnh, dai và bền.",
      "Đúng — Bông, đay (cellulose) và tơ tằm, len (protein) đều là tơ thiên nhiên.",
      "Đúng — Tơ visco và tơ cellulose acetate chế biến từ cellulose tự nhiên nên là tơ bán tổng hợp.",
      "Sai — Nylon-6,6 và tơ nitron được tổng hợp hoàn toàn bằng phương pháp hóa học (tơ tổng hợp), không phải tơ thiên nhiên."
    ]
  },
  {
    "id": "tf-43",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tơ Nylon-6,6",
    "q": "Nylon-6,6 là loại tơ polyamide tổng hợp rất phổ biến. Xét các nhận định sau:",
    "statements": [
      "Nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid.",
      "Mỗi monomer tạo nên nylon-6,6 đều có 6 nguyên tử carbon.",
      "Trong mạch nylon-6,6 có chứa nhiều nhóm amide (-CO-NH-).",
      "Vải dệt từ nylon-6,6 rất bền trong dung dịch acid đặc và kiềm đặc đun nóng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Nylon-6,6 điều chế bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid.<br><strong>b)</strong> Đúng — Cả hexamethylenediamine (6C) và adipic acid (6C) đều có 6 nguyên tử carbon (nên gọi là 6,6).<br><strong>c)</strong> Đúng — Mạch nylon-6,6 chứa nhiều liên kết amide (-CO-NH-) nên thuộc nhóm tơ polyamide.<br><strong>d)</strong> Sai — Liên kết amide (-CO-NH-) dễ bị thủy phân trong acid đặc và kiềm đặc đun nóng nên vải nylon kém bền.",
    "statementExplains": [
      "Đúng — Nylon-6,6 điều chế bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid.",
      "Đúng — Cả hexamethylenediamine (6C) và adipic acid (6C) đều có 6 nguyên tử carbon (nên gọi là 6,6).",
      "Đúng — Mạch nylon-6,6 chứa nhiều liên kết amide (-CO-NH-) nên thuộc nhóm tơ polyamide.",
      "Sai — Liên kết amide (-CO-NH-) dễ bị thủy phân trong acid đặc và kiềm đặc đun nóng nên vải nylon kém bền."
    ]
  },
  {
    "id": "tf-44",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tơ Capron (Nylon-6)",
    "q": "Tơ capron (nylon-6) có tính dai, bền, mềm mại, dùng dệt vải, làm lưới đánh cá, dây dù. Xét các nhận định sau:",
    "statements": [
      "Tơ capron có công thức mắt xích là -NH-(CH<sub>2</sub>)<sub>5</sub>-CO-.",
      "Có thể điều chế tơ capron bằng phản ứng trùng hợp mở vòng caprolactam.",
      "Có thể điều chế tơ capron bằng phản ứng trùng ngưng ε-aminocaproic acid.",
      "Tơ capron thuộc nhóm tơ polyester."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Tơ capron (nylon-6) có công thức mắt xích là -NH-(CH2)5-CO-.<br><strong>b)</strong> Đúng — Trùng hợp mở vòng caprolactam là phương pháp công nghiệp phổ biến sản xuất tơ capron.<br><strong>c)</strong> Đúng — Trùng ngưng ε-aminocaproic acid (H2N-(CH2)5-COOH) cũng thu được tơ capron.<br><strong>d)</strong> Sai — Tơ capron chứa nhóm amide (-CO-NH-) nên thuộc nhóm tơ polyamide, không phải tơ polyester.",
    "statementExplains": [
      "Đúng — Tơ capron (nylon-6) có công thức mắt xích là -NH-(CH2)5-CO-.",
      "Đúng — Trùng hợp mở vòng caprolactam là phương pháp công nghiệp phổ biến sản xuất tơ capron.",
      "Đúng — Trùng ngưng ε-aminocaproic acid (H2N-(CH2)5-COOH) cũng thu được tơ capron.",
      "Sai — Tơ capron chứa nhóm amide (-CO-NH-) nên thuộc nhóm tơ polyamide, không phải tơ polyester."
    ]
  },
  {
    "id": "tf-45",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tơ Nitron (Olon)",
    "q": "Tơ nitron (còn gọi là tơ olon) được dùng phổ biến để dệt vải may quần áo ấm. Xét các nhận định sau:",
    "statements": [
      "Tơ nitron được điều chế bằng phản ứng trùng hợp acrylonitrile (CH<sub>2</sub>=CH-CN).",
      "Tơ nitron dai, bền với nhiệt và giữ nhiệt tốt giống len tự nhiên.",
      "Khối lượng phân tử của một mắt xích tơ nitron là 53 g/mol.",
      "Tơ nitron thuộc nhóm tơ polyamide."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Tơ nitron (olon) điều chế bằng phản ứng trùng hợp acrylonitrile (CH2=CH-CN).<br><strong>b)</strong> Đúng — Tơ nitron dai, bền nhiệt và giữ nhiệt rất tốt giống len nên hay dùng may áo ấm.<br><strong>c)</strong> Đúng — Mắt xích C3H3N có M = 36 + 3 + 14 = 53 g/mol.<br><strong>d)</strong> Sai — Tơ nitron là polyacrylonitrile (tơ vinyl/acrylic), không chứa nhóm -CO-NH- nên không phải tơ polyamide.",
    "statementExplains": [
      "Đúng — Tơ nitron (olon) điều chế bằng phản ứng trùng hợp acrylonitrile (CH2=CH-CN).",
      "Đúng — Tơ nitron dai, bền nhiệt và giữ nhiệt rất tốt giống len nên hay dùng may áo ấm.",
      "Đúng — Mắt xích C3H3N có M = 36 + 3 + 14 = 53 g/mol.",
      "Sai — Tơ nitron là polyacrylonitrile (tơ vinyl/acrylic), không chứa nhóm -CO-NH- nên không phải tơ polyamide."
    ]
  },
  {
    "id": "tf-46",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tơ Lapsan (PET)",
    "q": "Tơ lapsan là loại tơ tổng hợp có độ bền cao, ít nhăn. Xét các nhận định sau:",
    "statements": [
      "Tơ lapsan có bản chất hóa học là poly(ethylene terephthalate) (PET).",
      "Tơ lapsan được tổng hợp bằng phản ứng trùng ngưng terephthalic acid và ethylene glycol.",
      "Tơ lapsan thuộc nhóm tơ polyester.",
      "Tơ lapsan được điều chế bằng phản ứng trùng hợp ethylene."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Tơ lapsan có bản chất hóa học là poly(ethylene terephthalate) (PET).<br><strong>b)</strong> Đúng — Tơ lapsan điều chế bằng trùng ngưng terephthalic acid và ethylene glycol.<br><strong>c)</strong> Đúng — Trong mạch chính chứa các nhóm ester (-COO-) nên tơ lapsan thuộc nhóm tơ polyester.<br><strong>d)</strong> Sai — Trùng hợp ethylene chỉ tạo nhựa PE, không tạo ra tơ lapsan.",
    "statementExplains": [
      "Đúng — Tơ lapsan có bản chất hóa học là poly(ethylene terephthalate) (PET).",
      "Đúng — Tơ lapsan điều chế bằng trùng ngưng terephthalic acid và ethylene glycol.",
      "Đúng — Trong mạch chính chứa các nhóm ester (-COO-) nên tơ lapsan thuộc nhóm tơ polyester.",
      "Sai — Trùng hợp ethylene chỉ tạo nhựa PE, không tạo ra tơ lapsan."
    ]
  },
  {
    "id": "tf-47",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tơ Tằm & Sợi Bông",
    "q": "So sánh tơ tằm và sợi bông trong đời sống:",
    "statements": [
      "Thành phần chính của sợi bông là cellulose (nguồn gốc thực vật).",
      "Thành phần chính của tơ tằm là protein (nguồn gốc động vật).",
      "Khi đốt, tơ tằm có mùi khét đặc trưng giống mùi tóc cháy còn sợi bông thì không.",
      "Nên giặt áo lụa tơ tằm bằng nước sôi và xà phòng có tính kiềm rất mạnh."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Sợi bông có nguồn gốc thực vật với thành phần chính là cellulose.<br><strong>b)</strong> Đúng — Tơ tằm có nguồn gốc động vật (kén tằm) với bản chất là protein.<br><strong>c)</strong> Đúng — Do chứa protein (có N, S) nên khi đốt tơ tằm có mùi khét như tóc cháy, còn sợi bông (cellulose) cháy như giấy.<br><strong>d)</strong> Sai — Nước sôi và xà phòng kiềm mạnh làm biến tính và thủy phân protein, nhanh làm hỏng áo lụa tơ tằm.",
    "statementExplains": [
      "Đúng — Sợi bông có nguồn gốc thực vật với thành phần chính là cellulose.",
      "Đúng — Tơ tằm có nguồn gốc động vật (kén tằm) với bản chất là protein.",
      "Đúng — Do chứa protein (có N, S) nên khi đốt tơ tằm có mùi khét như tóc cháy, còn sợi bông (cellulose) cháy như giấy.",
      "Sai — Nước sôi và xà phòng kiềm mạnh làm biến tính và thủy phân protein, nhanh làm hỏng áo lụa tơ tằm."
    ]
  },
  {
    "id": "tf-48",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tơ Visco & Tơ Acetate",
    "q": "Tơ visco và tơ cellulose acetate là hai loại tơ bán tổng hợp tiêu biểu. Xét các nhận định sau:",
    "statements": [
      "Cả hai loại tơ này đều xuất phát từ nguyên liệu thiên nhiên là cellulose.",
      "Tơ visco và tơ cellulose acetate còn được gọi là tơ nhân tạo.",
      "Tơ cellulose acetate được tạo ra khi cho cellulose tác dụng với anhydride acetic.",
      "Cả tơ visco và tơ cellulose acetate đều là polymer tổng hợp từ dầu mỏ."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cả tơ visco và tơ cellulose acetate đều sử dụng nguyên liệu đầu là cellulose tự nhiên.<br><strong>b)</strong> Đúng — Tơ bán tổng hợp còn có tên gọi quen thuộc là tơ nhân tạo.<br><strong>c)</strong> Đúng — Cho cellulose phản ứng este hóa với anhydride acetic tạo cellulose acetate dùng kéo sợi.<br><strong>d)</strong> Sai — Chúng xuất phát từ cellulose thiên nhiên nên không phải polymer tổng hợp hoàn toàn từ dầu mỏ.",
    "statementExplains": [
      "Đúng — Cả tơ visco và tơ cellulose acetate đều sử dụng nguyên liệu đầu là cellulose tự nhiên.",
      "Đúng — Tơ bán tổng hợp còn có tên gọi quen thuộc là tơ nhân tạo.",
      "Đúng — Cho cellulose phản ứng este hóa với anhydride acetic tạo cellulose acetate dùng kéo sợi.",
      "Sai — Chúng xuất phát từ cellulose thiên nhiên nên không phải polymer tổng hợp hoàn toàn từ dầu mỏ."
    ]
  },
  {
    "id": "tf-49",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Cao su thiên nhiên",
    "q": "Cao su thiên nhiên được khai thác từ mủ cây cao su (Hevea brasiliensis). Xét các nhận định sau:",
    "statements": [
      "Cao su thiên nhiên là polymer của isoprene với cấu hình cis-1,4-polyisoprene.",
      "Cao su thiên nhiên có tính đàn hồi, không dẫn điện, không thấm nước và khí.",
      "Cao su thiên nhiên chưa lưu hóa có thể tan trong xăng, benzene tạo dung dịch keo.",
      "Trong mạch cao su thiên nhiên không có liên kết đôi C=C."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cao su thiên nhiên có cấu hình cis-1,4-polyisoprene giúp mạch xoắn cuộn đàn hồi.<br><strong>b)</strong> Đúng — Cao su thiên nhiên đàn hồi tốt, cách điện, cách nhiệt, không thấm nước và khí.<br><strong>c)</strong> Đúng — Cao su thiên nhiên chưa lưu hóa (mạch thẳng) tan trong xăng, benzene tạo dung dịch keo nhớt.<br><strong>d)</strong> Sai — Mỗi mắt xích isoprene (-CH2-C(CH3)=CH-CH2-) đều chứa 1 liên kết đôi C=C.",
    "statementExplains": [
      "Đúng — Cao su thiên nhiên có cấu hình cis-1,4-polyisoprene giúp mạch xoắn cuộn đàn hồi.",
      "Đúng — Cao su thiên nhiên đàn hồi tốt, cách điện, cách nhiệt, không thấm nước và khí.",
      "Đúng — Cao su thiên nhiên chưa lưu hóa (mạch thẳng) tan trong xăng, benzene tạo dung dịch keo nhớt.",
      "Sai — Mỗi mắt xích isoprene (-CH2-C(CH3)=CH-CH2-) đều chứa 1 liên kết đôi C=C."
    ]
  },
  {
    "id": "tf-50",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Lưu hóa cao su",
    "q": "Lưu hóa cao su là công đoạn then chốt để sản xuất lốp xe và sản phẩm cao su kỹ thuật. Xét các nhận định sau:",
    "statements": [
      "Lưu hóa cao su là quá trình đun nóng cao su với một lượng nhỏ lưu huỳnh (1–3%).",
      "Quá trình lưu hóa tạo các cầu nối disulfide (-S-S-) giữa các mạch cao su.",
      "Cao su lưu hóa có cấu trúc mạng không gian, bền nhiệt, lâu mòn và đàn hồi hơn cao su sống.",
      "Cao su lưu hóa tan rất nhanh trong xăng so với cao su chưa lưu hóa."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Lưu hóa cao su là đun nóng cao su sống với khoảng 1–3% lưu huỳnh ở ~150°C.<br><strong>b)</strong> Đúng — Các nguyên tử lưu huỳnh tạo cầu nối disulfide (-S-S-) khâu các mạch cao su lại với nhau.<br><strong>c)</strong> Đúng — Mạng không gian sau lưu hóa giúp cao su tăng đàn hồi, chịu nhiệt, lâu mòn và bền cơ học hơn.<br><strong>d)</strong> Sai — Do có cấu trúc mạng không gian nên cao su lưu hóa khó tan hơn rất nhiều trong xăng so với cao su sống.",
    "statementExplains": [
      "Đúng — Lưu hóa cao su là đun nóng cao su sống với khoảng 1–3% lưu huỳnh ở ~150°C.",
      "Đúng — Các nguyên tử lưu huỳnh tạo cầu nối disulfide (-S-S-) khâu các mạch cao su lại với nhau.",
      "Đúng — Mạng không gian sau lưu hóa giúp cao su tăng đàn hồi, chịu nhiệt, lâu mòn và bền cơ học hơn.",
      "Sai — Do có cấu trúc mạng không gian nên cao su lưu hóa khó tan hơn rất nhiều trong xăng so với cao su sống."
    ]
  },
  {
    "id": "tf-51",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Cao su Buna",
    "q": "Cao su buna là một trong những loại cao su tổng hợp đầu tiên trên thế giới. Xét các nhận định sau:",
    "statements": [
      "Cao su buna được điều chế bằng phản ứng trùng hợp buta-1,3-diene có xúc tác Na.",
      "Công thức mắt xích của cao su buna là -CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-.",
      "Khối lượng phân tử của một mắt xích cao su buna là 54 g/mol.",
      "Cao su buna có tính đàn hồi tốt hơn cao su thiên nhiên."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cao su buna điều chế bằng trùng hợp buta-1,3-diene (CH2=CH-CH=CH2) với xúc tác Na.<br><strong>b)</strong> Đúng — Mắt xích cao su buna theo kiểu 1,4 có công thức -CH2-CH=CH-CH2-.<br><strong>c)</strong> Đúng — Mắt xích C4H6 có M = 4×12 + 6 = 54 g/mol.<br><strong>d)</strong> Sai — Cao su buna thường có tính đàn hồi và độ bền kéo kém hơn cao su thiên nhiên.",
    "statementExplains": [
      "Đúng — Cao su buna điều chế bằng trùng hợp buta-1,3-diene (CH2=CH-CH=CH2) với xúc tác Na.",
      "Đúng — Mắt xích cao su buna theo kiểu 1,4 có công thức -CH2-CH=CH-CH2-.",
      "Đúng — Mắt xích C4H6 có M = 4×12 + 6 = 54 g/mol.",
      "Sai — Cao su buna thường có tính đàn hồi và độ bền kéo kém hơn cao su thiên nhiên."
    ]
  },
  {
    "id": "tf-52",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Cao su Buna-S",
    "q": "Cao su buna-S là vật liệu chủ lực trong ngành sản xuất lốp ô tô. Xét các nhận định sau:",
    "statements": [
      "Cao su buna-S được điều chế bằng phản ứng đồng trùng hợp buta-1,3-diene và styrene.",
      "Chữ 'S' trong tên gọi buna-S là viết tắt của styrene.",
      "Cao su buna-S có tính đàn hồi và chịu mài mòn cao hơn cao su buna thường.",
      "Cao su buna-S được tạo ra bằng cách đun nóng cao su buna với lưu huỳnh."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cao su buna-S được điều chế bằng đồng trùng hợp buta-1,3-diene với styrene.<br><strong>b)</strong> Đúng — Chữ 'S' trong tên gọi buna-S là viết tắt của monomer Styrene.<br><strong>c)</strong> Đúng — Nhờ có mắt xích styrene, cao su buna-S đàn hồi cao và chịu mài mòn tốt hơn cao su buna thường.<br><strong>d)</strong> Sai — Đun cao su với lưu huỳnh là quá trình lưu hóa cao su, không phải cách tổng hợp cao su buna-S.",
    "statementExplains": [
      "Đúng — Cao su buna-S được điều chế bằng đồng trùng hợp buta-1,3-diene với styrene.",
      "Đúng — Chữ 'S' trong tên gọi buna-S là viết tắt của monomer Styrene.",
      "Đúng — Nhờ có mắt xích styrene, cao su buna-S đàn hồi cao và chịu mài mòn tốt hơn cao su buna thường.",
      "Sai — Đun cao su với lưu huỳnh là quá trình lưu hóa cao su, không phải cách tổng hợp cao su buna-S."
    ]
  },
  {
    "id": "tf-53",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Cao su Buna-N",
    "q": "Cao su buna-N được ứng dụng nhiều trong công nghiệp dầu khí và cơ khí. Xét các nhận định sau:",
    "statements": [
      "Cao su buna-N được điều chế bằng đồng trùng hợp buta-1,3-diene với acrylonitrile.",
      "Trong phân tử cao su buna-N có chứa nguyên tố nitrogen.",
      "Cao su buna-N có tính chống dầu rất tốt.",
      "Cao su buna-N tan hoàn toàn trong nước lạnh."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cao su buna-N được tổng hợp bằng đồng trùng hợp buta-1,3-diene với acrylonitrile (CH2=CH-CN).<br><strong>b)</strong> Đúng — Nhóm -CN từ acrylonitrile mang nguyên tố nitrogen vào phân tử cao su buna-N.<br><strong>c)</strong> Đúng — Nhờ nhóm -CN phân cực, cao su buna-N có tính chống dầu mỡ và xăng rất tốt.<br><strong>d)</strong> Sai — Cao su buna-N là polymer kỵ nước, hoàn toàn không tan trong nước lạnh.",
    "statementExplains": [
      "Đúng — Cao su buna-N được tổng hợp bằng đồng trùng hợp buta-1,3-diene với acrylonitrile (CH2=CH-CN).",
      "Đúng — Nhóm -CN từ acrylonitrile mang nguyên tố nitrogen vào phân tử cao su buna-N.",
      "Đúng — Nhờ nhóm -CN phân cực, cao su buna-N có tính chống dầu mỡ và xăng rất tốt.",
      "Sai — Cao su buna-N là polymer kỵ nước, hoàn toàn không tan trong nước lạnh."
    ]
  },
  {
    "id": "tf-54",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Cao su Chloroprene",
    "q": "Cao su chloroprene (neoprene) được dùng làm đồ lặn, ống dẫn dầu, băng tải chịu nhiệt. Xét các nhận định sau:",
    "statements": [
      "Monomer của cao su chloroprene là CH<sub>2</sub>=C(Cl)-CH=CH<sub>2</sub>.",
      "Trong thành phần phân tử cao su chloroprene có chứa nguyên tố chlorine.",
      "Cao su chloroprene có tính bền dầu, chịu nhiệt và khó cháy.",
      "Cao su chloroprene là một loại polymer thiên nhiên."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cao su chloroprene trùng hợp từ monomer chloroprene (2-chlorobuta-1,3-diene: CH2=C(Cl)-CH=CH2).<br><strong>b)</strong> Đúng — Mỗi mắt xích cao su chloroprene đều chứa 1 nguyên tử chlorine (Cl).<br><strong>c)</strong> Đúng — Cao su chloroprene nổi bật với khả năng bền dầu, chịu nhiệt và khó cháy.<br><strong>d)</strong> Sai — Cao su chloroprene là cao su tổng hợp, không có sẵn trong tự nhiên.",
    "statementExplains": [
      "Đúng — Cao su chloroprene trùng hợp từ monomer chloroprene (2-chlorobuta-1,3-diene: CH2=C(Cl)-CH=CH2).",
      "Đúng — Mỗi mắt xích cao su chloroprene đều chứa 1 nguyên tử chlorine (Cl).",
      "Đúng — Cao su chloroprene nổi bật với khả năng bền dầu, chịu nhiệt và khó cháy.",
      "Sai — Cao su chloroprene là cao su tổng hợp, không có sẵn trong tự nhiên."
    ]
  },
  {
    "id": "tf-55",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Lão hóa cao su",
    "q": "Xét hiện tượng lão hóa của các sản phẩm cao su trong tự nhiên:",
    "statements": [
      "Mạch cao su thiên nhiên và cao su buna đều chứa các liên kết đôi C=C.",
      "Khi để lâu ngoài ánh sáng mặt trời và không khí, nối đôi C=C dễ bị oxi hóa bởi O<sub>2</sub>, O<sub>3</sub>.",
      "Hiện tượng lão hóa làm cao su bị giòn, cứng, nứt và giảm tính đàn hồi.",
      "Bảo quản đồ cao su trực tiếp dưới nắng gắt sẽ giúp tăng tuổi thọ sản phẩm."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cả cao su thiên nhiên và cao su buna đều còn liên kết đôi C=C trong từng mắt xích.<br><strong>b)</strong> Đúng — Dưới tác dụng của tia UV, liên kết đôi C=C dễ bị oxi hóa bởi O2 và O3 trong không khí.<br><strong>c)</strong> Đúng — Quá trình lão hóa làm đứt mạch hoặc khâu mạch quá mức khiến cao su giòn, nứt và mất đàn hồi.<br><strong>d)</strong> Sai — Phơi trực tiếp dưới nắng gắt làm tia UV đẩy nhanh quá trình lão hóa, giảm tuổi thọ cao su.",
    "statementExplains": [
      "Đúng — Cả cao su thiên nhiên và cao su buna đều còn liên kết đôi C=C trong từng mắt xích.",
      "Đúng — Dưới tác dụng của tia UV, liên kết đôi C=C dễ bị oxi hóa bởi O2 và O3 trong không khí.",
      "Đúng — Quá trình lão hóa làm đứt mạch hoặc khâu mạch quá mức khiến cao su giòn, nứt và mất đàn hồi.",
      "Sai — Phơi trực tiếp dưới nắng gắt làm tia UV đẩy nhanh quá trình lão hóa, giảm tuổi thọ cao su."
    ]
  },
  {
    "id": "tf-56",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tính toán cao su Buna & Isopren",
    "q": "Xét hiệu suất tổng hợp cao su tổng hợp trong công nghiệp:",
    "statements": [
      "Trùng hợp 5,4 tấn buta-1,3-diene (H = 80%) thu được 4,32 tấn cao su buna.",
      "Trùng hợp 6,8 tấn isoprene (H = 75%) thu được 5,1 tấn cao su isopren.",
      "Mắt xích isoprene nặng hơn mắt xích buta-1,3-diene đúng 14 đvC (1 nhóm CH<sub>2</sub>).",
      "Phản ứng trùng hợp isoprene giải phóng khí H<sub>2</sub>."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Trùng hợp bảo toàn khối lượng: m(buna) = 5,4 × 80% = 4,32 tấn.<br><strong>b)</strong> Đúng — m(isopren) = 6,8 × 75% = 5,1 tấn.<br><strong>c)</strong> Đúng — Isoprene (C5H8, M = 68) hơn buta-1,3-diene (C4H6, M = 54) đúng 1 nhóm CH2 (14 đvC).<br><strong>d)</strong> Sai — Phản ứng trùng hợp chỉ mở liên kết đôi nối các monomer lại, không giải phóng khí H2.",
    "statementExplains": [
      "Đúng — Trùng hợp bảo toàn khối lượng: m(buna) = 5,4 × 80% = 4,32 tấn.",
      "Đúng — m(isopren) = 6,8 × 75% = 5,1 tấn.",
      "Đúng — Isoprene (C5H8, M = 68) hơn buta-1,3-diene (C4H6, M = 54) đúng 1 nhóm CH2 (14 đvC).",
      "Sai — Phản ứng trùng hợp chỉ mở liên kết đôi nối các monomer lại, không giải phóng khí H2."
    ]
  },
  {
    "id": "tf-57",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Thủy phân các Polymer",
    "q": "Xét khả năng phản ứng thủy phân của một số polymer phổ biến:",
    "statements": [
      "Tinh bột và cellulose bị thủy phân trong dung dịch acid đun nóng tạo glucose.",
      "Tơ tằm bị thủy phân trong môi trường acid hoặc kiềm tạo α-amino acid.",
      "Nylon-6,6 và tơ capron bị thủy phân trong dung dịch HCl hoặc NaOH đun nóng.",
      "Polyethylene (PE) và Polystyrene (PS) bị thủy phân dễ dàng trong dung dịch NaOH."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Tinh bột và cellulose đều là polysaccharide, thủy phân trong acid đun nóng tạo glucose.<br><strong>b)</strong> Đúng — Tơ tằm là protein nên thủy phân trong acid hoặc kiềm tạo hỗn hợp α-amino acid.<br><strong>c)</strong> Đúng — Nylon-6,6 và tơ capron chứa nhóm amide -CO-NH- nên bị thủy phân trong HCl hoặc NaOH đun nóng.<br><strong>d)</strong> Sai — PE và PS chỉ có liên kết C–C bền vững nên hoàn toàn không bị thủy phân trong NaOH.",
    "statementExplains": [
      "Đúng — Tinh bột và cellulose đều là polysaccharide, thủy phân trong acid đun nóng tạo glucose.",
      "Đúng — Tơ tằm là protein nên thủy phân trong acid hoặc kiềm tạo hỗn hợp α-amino acid.",
      "Đúng — Nylon-6,6 và tơ capron chứa nhóm amide -CO-NH- nên bị thủy phân trong HCl hoặc NaOH đun nóng.",
      "Sai — PE và PS chỉ có liên kết C–C bền vững nên hoàn toàn không bị thủy phân trong NaOH."
    ]
  },
  {
    "id": "tf-58",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Thành phần nguyên tố Polymer",
    "q": "Xét thành phần nguyên tố hóa học của các polymer sau:",
    "statements": [
      "PE, PP, PS, cao su buna và cao su thiên nhiên đều chỉ gồm hai nguyên tố C và H.",
      "PVC và cao su chloroprene đều chứa nguyên tố Cl.",
      "Tơ nitron, tơ capron và nylon-6,6 đều chứa nguyên tố N.",
      "Teflon chỉ gồm hai nguyên tố C và H."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — PE, PP, PS, cao su buna và cao su thiên nhiên đều là hydrocarbon polymer (chỉ gồm C và H).<br><strong>b)</strong> Đúng — PVC (-CH2-CHCl-)n và cao su chloroprene (-CH2-C(Cl)=CH-CH2-)n đều chứa nguyên tố Cl.<br><strong>c)</strong> Đúng — Tơ nitron (nhóm -CN), tơ capron và nylon-6,6 (nhóm -CO-NH-) đều chứa nguyên tố N.<br><strong>d)</strong> Sai — Teflon là (-CF2-CF2-)n, thành phần chỉ gồm hai nguyên tố C và F (không có H).",
    "statementExplains": [
      "Đúng — PE, PP, PS, cao su buna và cao su thiên nhiên đều là hydrocarbon polymer (chỉ gồm C và H).",
      "Đúng — PVC (-CH2-CHCl-)n và cao su chloroprene (-CH2-C(Cl)=CH-CH2-)n đều chứa nguyên tố Cl.",
      "Đúng — Tơ nitron (nhóm -CN), tơ capron và nylon-6,6 (nhóm -CO-NH-) đều chứa nguyên tố N.",
      "Sai — Teflon là (-CF2-CF2-)n, thành phần chỉ gồm hai nguyên tố C và F (không có H)."
    ]
  },
  {
    "id": "tf-59",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Tính chất cơ lý của Polymer",
    "q": "Xét mối liên hệ giữa cấu tạo và ứng dụng của vật liệu polymer:",
    "statements": [
      "Chất dẻo có tính dẻo: giữ nguyên biến dạng khi thôi tác dụng nhiệt và áp suất.",
      "Cao su có tính đàn hồi: phục hồi hình dạng ban đầu khi thôi tác dụng lực.",
      "Tơ có dạng sợi dài, mảnh, mạch không phân nhánh xếp song song.",
      "Tất cả các chất dẻo đều dẫn điện tốt hơn đồng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Tính dẻo là khả năng bị biến dạng dưới nhiệt/áp suất và giữ nguyên hình dạng đó khi thôi tác dụng.<br><strong>b)</strong> Đúng — Tính đàn hồi là khả năng phục hồi hình dạng ban đầu sau khi thôi tác dụng lực.<br><strong>c)</strong> Đúng — Tơ có hình sợi dài, mảnh nhờ các mạch polymer không nhánh xếp song song.<br><strong>d)</strong> Sai — Hầu hết chất dẻo là vật liệu cách điện rất tốt, không dẫn điện như kim loại đồng.",
    "statementExplains": [
      "Đúng — Tính dẻo là khả năng bị biến dạng dưới nhiệt/áp suất và giữ nguyên hình dạng đó khi thôi tác dụng.",
      "Đúng — Tính đàn hồi là khả năng phục hồi hình dạng ban đầu sau khi thôi tác dụng lực.",
      "Đúng — Tơ có hình sợi dài, mảnh nhờ các mạch polymer không nhánh xếp song song.",
      "Sai — Hầu hết chất dẻo là vật liệu cách điện rất tốt, không dẫn điện như kim loại đồng."
    ]
  },
  {
    "id": "tf-60",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Chuyển hóa Methane thành PVC",
    "q": "Trong công nghiệp, có thể điều chế PVC từ khí thiên nhiên (methane) qua sơ đồ: CH<sub>4</sub> → C<sub>2</sub>H<sub>2</sub> → CH<sub>2</sub>=CHCl → PVC. Xét các nhận định sau:",
    "statements": [
      "Ở giai đoạn 1, làm lạnh nhanh methane ở 1500°C thu được acetylene (C<sub>2</sub>H<sub>2</sub>) và H<sub>2</sub>.",
      "Ở giai đoạn 2, cho acetylene cộng HCl (xúc tác HgCl<sub>2</sub>, t°) thu được vinyl chloride.",
      "Giai đoạn 3 là phản ứng trùng hợp vinyl chloride tạo PVC.",
      "PVC thu được có phân tử khối một mắt xích là 53 g/mol."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — 2CH4 (1500°C, làm lạnh nhanh) → C2H2 + 3H2 là phương pháp điều chế acetylene từ khí thiên nhiên.<br><strong>b)</strong> Đúng — C2H2 + HCl (xúc tác HgCl2, t°) → CH2=CHCl (vinyl chloride).<br><strong>c)</strong> Đúng — Trùng hợp vinyl chloride thu được poly(vinyl chloride) (PVC).<br><strong>d)</strong> Sai — Mắt xích PVC (C2H3Cl) có M = 62,5 g/mol, không phải 53 g/mol (53 là của tơ nitron).",
    "statementExplains": [
      "Đúng — 2CH4 (1500°C, làm lạnh nhanh) → C2H2 + 3H2 là phương pháp điều chế acetylene từ khí thiên nhiên.",
      "Đúng — C2H2 + HCl (xúc tác HgCl2, t°) → CH2=CHCl (vinyl chloride).",
      "Đúng — Trùng hợp vinyl chloride thu được poly(vinyl chloride) (PVC).",
      "Sai — Mắt xích PVC (C2H3Cl) có M = 62,5 g/mol, không phải 53 g/mol (53 là của tơ nitron)."
    ]
  },
  {
    "id": "tf-61",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Ứng dụng vật liệu Composite",
    "q": "Xét các ứng dụng thực tế của vật liệu composite nền polymer:",
    "statements": [
      "Vật liệu composite cốt sợi thủy tinh thường dùng đóng vỏ tàu thuyền, bồn chứa hóa chất.",
      "Vật liệu composite cốt bột gỗ (gỗ nhựa) chống mối mọt, chịu nước tốt cho ngoại thất.",
      "Composite cốt sợi carbon dùng chế tạo cánh máy bay và xe đua công thức 1.",
      "Vật liệu composite luôn giòn và yếu hơn nhựa nguyên chất ban đầu."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Composite cốt sợi thủy tinh nhẹ, chống ăn mòn nước biển và hóa chất nên hay dùng đóng vỏ tàu, bồn chứa.<br><strong>b)</strong> Đúng — Gỗ nhựa composite (bột gỗ + nền nhựa) chống mối mọt, chịu nắng mưa tốt cho sàn/ốp ngoại thất.<br><strong>c)</strong> Đúng — Composite sợi carbon siêu nhẹ và siêu bền nên dùng trong hàng không và xe đua.<br><strong>d)</strong> Sai — Composite kết hợp ưu điểm của cả nền và cốt nên bền cơ học vượt trội hơn hẳn nhựa nguyên chất.",
    "statementExplains": [
      "Đúng — Composite cốt sợi thủy tinh nhẹ, chống ăn mòn nước biển và hóa chất nên hay dùng đóng vỏ tàu, bồn chứa.",
      "Đúng — Gỗ nhựa composite (bột gỗ + nền nhựa) chống mối mọt, chịu nắng mưa tốt cho sàn/ốp ngoại thất.",
      "Đúng — Composite sợi carbon siêu nhẹ và siêu bền nên dùng trong hàng không và xe đua.",
      "Sai — Composite kết hợp ưu điểm của cả nền và cốt nên bền cơ học vượt trội hơn hẳn nhựa nguyên chất."
    ]
  },
  {
    "id": "tf-62",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • So sánh HDPE và LDPE",
    "q": "Cả HDPE (số 2) và LDPE (số 4) đều là polyethylene nhưng khác nhau về cấu trúc mạch. Xét các nhận định sau:",
    "statements": [
      "Cả HDPE và LDPE đều được trùng hợp từ monomer ethylene (CH<sub>2</sub>=CH<sub>2</sub>).",
      "HDPE có mạch ít nhánh, xếp khít hơn nên cứng hơn và chịu nhiệt tốt hơn LDPE.",
      "LDPE mềm dẻo hơn nên thường dùng làm túi nylon, màng bọc gia dụng.",
      "HDPE chịu nhiệt kém hơn LDPE và nóng chảy ở 40°C."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cả HDPE và LDPE đều là polyethylene, trùng hợp từ monomer ethylene (CH2=CH2).<br><strong>b)</strong> Đúng — HDPE có mạch hầu như không nhánh, xếp khít nhau hơn nên tỷ trọng cao, cứng và chịu nhiệt tốt hơn.<br><strong>c)</strong> Đúng — LDPE có nhiều nhánh ngắn nên mềm, dẻo dai, phù hợp làm túi nylon và màng bọc gia dụng.<br><strong>d)</strong> Sai — HDPE chịu nhiệt tốt hơn LDPE (HDPE chịu tới ~110°C, còn LDPE nóng chảy ở 70–80°C).",
    "statementExplains": [
      "Đúng — Cả HDPE và LDPE đều là polyethylene, trùng hợp từ monomer ethylene (CH2=CH2).",
      "Đúng — HDPE có mạch hầu như không nhánh, xếp khít nhau hơn nên tỷ trọng cao, cứng và chịu nhiệt tốt hơn.",
      "Đúng — LDPE có nhiều nhánh ngắn nên mềm, dẻo dai, phù hợp làm túi nylon và màng bọc gia dụng.",
      "Sai — HDPE chịu nhiệt tốt hơn LDPE (HDPE chịu tới ~110°C, còn LDPE nóng chảy ở 70–80°C)."
    ]
  },
  {
    "id": "tf-63",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Phân loại Tơ Polyamide & Polyester",
    "q": "Xét các loại tơ tổng hợp sau: capron, nylon-6,6, enang, lapsan, nitron.",
    "statements": [
      "Capron (nylon-6), nylon-6,6 và enang (nylon-7) đều thuộc nhóm tơ polyamide.",
      "Lapsan thuộc nhóm tơ polyester.",
      "Nitron thuộc nhóm tơ vinyl/acrylic (polyacrylonitrile).",
      "Cả 5 loại tơ trên đều được điều chế bằng phản ứng trùng ngưng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Capron (nylon-6), nylon-6,6 và enang (nylon-7) đều chứa nhóm -CO-NH- nên thuộc nhóm tơ polyamide.<br><strong>b)</strong> Đúng — Lapsan (PET) chứa nhóm -COO- nên thuộc nhóm tơ polyester.<br><strong>c)</strong> Đúng — Nitron là polyacrylonitrile nên thuộc nhóm tơ vinyl/acrylic.<br><strong>d)</strong> Sai — Tơ nitron được điều chế bằng phản ứng trùng hợp acrylonitrile (không phải trùng ngưng).",
    "statementExplains": [
      "Đúng — Capron (nylon-6), nylon-6,6 và enang (nylon-7) đều chứa nhóm -CO-NH- nên thuộc nhóm tơ polyamide.",
      "Đúng — Lapsan (PET) chứa nhóm -COO- nên thuộc nhóm tơ polyester.",
      "Đúng — Nitron là polyacrylonitrile nên thuộc nhóm tơ vinyl/acrylic.",
      "Sai — Tơ nitron được điều chế bằng phản ứng trùng hợp acrylonitrile (không phải trùng ngưng)."
    ]
  },
  {
    "id": "tf-64",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Tái sử dụng & Tái chế đúng cách",
    "q": "Thực hành sử dụng nhựa an toàn giúp bảo vệ sức khỏe và môi trường. Xét các nhận định sau:",
    "statements": [
      "Không dùng chai nước suối PET (số 1) để đựng nước chanh hoặc nước nóng mang đi học nhiều ngày.",
      "Nên kiểm tra ký hiệu tam giác tái chế (1–7) dưới đáy hộp nhựa trước khi mua đựng thức ăn.",
      "Khi phân loại rác, nên bỏ chung túi nylon sạch với thức ăn thừa để tiết kiệm thùng rác.",
      "Ưu tiên sử dụng hộp thủy tinh, inox 304 hoặc gốm sứ khi đựng đồ ăn nóng và quay lò vi sóng."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Chai PET số 1 dùng 1 lần, không đựng nước nóng hay đồ chua (chanh) nhiều ngày để tránh vi khuẩn và thôi nhiễm.<br><strong>b)</strong> Đúng — Xem mã RIC (1–7) dưới đáy giúp chọn đúng loại nhựa an toàn (như số 5 PP, số 2 HDPE).<br><strong>c)</strong> Sai — Trộn túi nylon sạch với thức ăn thừa làm bẩn nhựa, không thể tái chế được.<br><strong>d)</strong> Đúng — Thủy tinh, inox 304 và gốm sứ trơ hoàn toàn ở nhiệt độ cao, an toàn nhất cho thức ăn nóng.",
    "statementExplains": [
      "Đúng — Chai PET số 1 dùng 1 lần, không đựng nước nóng hay đồ chua (chanh) nhiều ngày để tránh vi khuẩn và thôi nhiễm.",
      "Đúng — Xem mã RIC (1–7) dưới đáy giúp chọn đúng loại nhựa an toàn (như số 5 PP, số 2 HDPE).",
      "Sai — Trộn túi nylon sạch với thức ăn thừa làm bẩn nhựa, không thể tái chế được.",
      "Đúng — Thủy tinh, inox 304 và gốm sứ trơ hoàn toàn ở nhiệt độ cao, an toàn nhất cho thức ăn nóng."
    ]
  },
  {
    "id": "tf-65",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Cao su tổng hợp & Monomer",
    "q": "Xét nguồn nguyên liệu monomer của các loại cao su tổng hợp:",
    "statements": [
      "Cao su buna trùng hợp từ buta-1,3-diene.",
      "Cao su isopren trùng hợp từ 2-methylbuta-1,3-diene.",
      "Cao su chloroprene trùng hợp từ 2-chlorobuta-1,3-diene.",
      "Cao su buna-N trùng hợp từ ethylene và khí nitrogen."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Cao su buna trùng hợp từ monomer buta-1,3-diene (CH2=CH-CH=CH2).<br><strong>b)</strong> Đúng — Cao su isopren trùng hợp từ monomer isoprene (2-methylbuta-1,3-diene).<br><strong>c)</strong> Đúng — Cao su chloroprene trùng hợp từ monomer chloroprene (2-chlorobuta-1,3-diene).<br><strong>d)</strong> Sai — Cao su buna-N được đồng trùng hợp từ buta-1,3-diene và acrylonitrile, không phải ethylene và N2.",
    "statementExplains": [
      "Đúng — Cao su buna trùng hợp từ monomer buta-1,3-diene (CH2=CH-CH=CH2).",
      "Đúng — Cao su isopren trùng hợp từ monomer isoprene (2-methylbuta-1,3-diene).",
      "Đúng — Cao su chloroprene trùng hợp từ monomer chloroprene (2-chlorobuta-1,3-diene).",
      "Sai — Cao su buna-N được đồng trùng hợp từ buta-1,3-diene và acrylonitrile, không phải ethylene và N2."
    ]
  },
  {
    "id": "tf-66",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Danh pháp Polymer",
    "q": "Xét cách gọi tên theo danh pháp IUPAC của một số polymer:",
    "statements": [
      "Polyethylene được gọi tên từ monomer ethylene.",
      "Poly(vinyl chloride) phải đặt 'vinyl chloride' trong ngoặc đơn vì tên monomer gồm 2 từ.",
      "Poly(methyl methacrylate) là tên hóa học của thủy tinh hữu cơ.",
      "Polypropylene được tổng hợp từ monomer propane."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Thêm tiền tố 'poly' vào tên monomer ethylene ta được polyethylene.<br><strong>b)</strong> Đúng — Vì 'vinyl chloride' gồm 2 từ nên theo quy tắc danh pháp phải đặt trong ngoặc đơn: poly(vinyl chloride).<br><strong>c)</strong> Đúng — Poly(methyl methacrylate) (PMMA) là tên hóa học của thủy tinh hữu cơ Plexiglas.<br><strong>d)</strong> Sai — Polypropylene được tổng hợp từ monomer propylene (CH2=CH-CH3), không phải alkane propane.",
    "statementExplains": [
      "Đúng — Thêm tiền tố 'poly' vào tên monomer ethylene ta được polyethylene.",
      "Đúng — Vì 'vinyl chloride' gồm 2 từ nên theo quy tắc danh pháp phải đặt trong ngoặc đơn: poly(vinyl chloride).",
      "Đúng — Poly(methyl methacrylate) (PMMA) là tên hóa học của thủy tinh hữu cơ Plexiglas.",
      "Sai — Polypropylene được tổng hợp từ monomer propylene (CH2=CH-CH3), không phải alkane propane."
    ]
  },
  {
    "id": "tf-67",
    "type": "tf",
    "topic": "p1",
    "topicLabel": "Đúng/Sai • Phân biệt Monomer trùng hợp & trùng ngưng",
    "q": "Xét khả năng tạo polymer của các hợp chất hữu cơ sau:",
    "statements": [
      "Styrene (C<sub>6</sub>H<sub>5</sub>-CH=CH<sub>2</sub>) tham gia phản ứng trùng hợp tạo PS.",
      "Acrylonitrile (CH<sub>2</sub>=CH-CN) tham gia phản ứng trùng hợp tạo tơ nitron.",
      "Adipic acid và hexamethylenediamine tham gia phản ứng trùng ngưng tạo nylon-6,6.",
      "Benzene (C<sub>6</sub>H<sub>6</sub>) dễ dàng tham gia phản ứng trùng hợp tạo chất dẻo."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Styrene có nối đôi C=C ở nhánh vinyl nên trùng hợp tạo polystyrene (PS).<br><strong>b)</strong> Đúng — Acrylonitrile (CH2=CH-CN) có nối đôi C=C nên trùng hợp tạo tơ nitron.<br><strong>c)</strong> Đúng — Adipic acid (2 nhóm -COOH) và hexamethylenediamine (2 nhóm -NH2) trùng ngưng tạo nylon-6,6.<br><strong>d)</strong> Sai — Vòng thơm benzene rất bền vững, không tham gia phản ứng trùng hợp tạo chất dẻo.",
    "statementExplains": [
      "Đúng — Styrene có nối đôi C=C ở nhánh vinyl nên trùng hợp tạo polystyrene (PS).",
      "Đúng — Acrylonitrile (CH2=CH-CN) có nối đôi C=C nên trùng hợp tạo tơ nitron.",
      "Đúng — Adipic acid (2 nhóm -COOH) và hexamethylenediamine (2 nhóm -NH2) trùng ngưng tạo nylon-6,6.",
      "Sai — Vòng thơm benzene rất bền vững, không tham gia phản ứng trùng hợp tạo chất dẻo."
    ]
  },
  {
    "id": "tf-68",
    "type": "tf",
    "topic": "p2",
    "topicLabel": "Đúng/Sai • Độ bền hóa học của Polymer",
    "q": "Xét tính bền hóa học của một số chất dẻo thông dụng:",
    "statements": [
      "Teflon rất trơ về mặt hóa học, bền với hầu hết acid và kiềm mạnh.",
      "HDPE trơ về mặt hóa học, ít thôi nhiễm chất độc vào thực phẩm.",
      "PP kháng tốt với dầu mỡ, acid yếu và kiềm nhẹ.",
      "PE và PP dễ dàng tan hoàn toàn trong nước ở 25°C."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "explain": "<strong>a)</strong> Đúng — Teflon có liên kết C–F siêu bền nên trơ hóa học với hầu hết acid và kiềm mạnh.<br><strong>b)</strong> Đúng — HDPE trơ hóa học, an toàn cao và hầu như không thôi nhiễm chất độc vào thực phẩm.<br><strong>c)</strong> Đúng — PP kháng dầu mỡ, acid yếu và kiềm nhẹ rất tốt.<br><strong>d)</strong> Sai — PE và PP là các polymer kỵ nước, hoàn toàn không tan trong nước.",
    "statementExplains": [
      "Đúng — Teflon có liên kết C–F siêu bền nên trơ hóa học với hầu hết acid và kiềm mạnh.",
      "Đúng — HDPE trơ hóa học, an toàn cao và hầu như không thôi nhiễm chất độc vào thực phẩm.",
      "Đúng — PP kháng dầu mỡ, acid yếu và kiềm nhẹ rất tốt.",
      "Sai — PE và PP là các polymer kỵ nước, hoàn toàn không tan trong nước."
    ]
  },
  {
    "id": "tf-69",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • Ý nghĩa của Upcycling trong trường học",
    "q": "Hoạt động Upcycling (tái sử dụng sáng tạo) được nhiều câu lạc bộ STEM áp dụng. Xét các nhận định sau:",
    "statements": [
      "Dùng vỏ chai nhựa PET sạch làm chậu trồng cây ban công là một ví dụ của Upcycling.",
      "Dùng vỏ chai nhựa PET chế tạo mô hình tên lửa nước STEM giúp kéo dài vòng đời vật liệu.",
      "Upcycling biến chai PET thành đồ đựng nước sôi an toàn hơn.",
      "Upcycling giúp giảm lượng rác nhựa thải ra môi trường ngay tại lớp học."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Tận dụng vỏ chai PET sạch trồng cây là chuyển đổi công năng sáng tạo (Upcycling).<br><strong>b)</strong> Đúng — Chế tạo tên lửa nước STEM từ vỏ chai PET giúp kéo dài vòng đời vật liệu.<br><strong>c)</strong> Sai — Upcycling không làm thay đổi bản chất chịu nhiệt kém của PET; vẫn không dùng chai PET đựng nước sôi.<br><strong>d)</strong> Đúng — Tái sử dụng sáng tạo giúp giảm trực tiếp lượng rác nhựa thải ra môi trường.",
    "statementExplains": [
      "Đúng — Tận dụng vỏ chai PET sạch trồng cây là chuyển đổi công năng sáng tạo (Upcycling).",
      "Đúng — Chế tạo tên lửa nước STEM từ vỏ chai PET giúp kéo dài vòng đời vật liệu.",
      "Sai — Upcycling không làm thay đổi bản chất chịu nhiệt kém của PET; vẫn không dùng chai PET đựng nước sôi.",
      "Đúng — Tái sử dụng sáng tạo giúp giảm trực tiếp lượng rác nhựa thải ra môi trường."
    ]
  },
  {
    "id": "tf-70",
    "type": "tf",
    "topic": "p3",
    "topicLabel": "Đúng/Sai • So sánh Tơ thiên nhiên & Tơ tổng hợp",
    "q": "Xét ưu và nhược điểm giữa tơ thiên nhiên (bông, tơ tằm) và tơ tổng hợp (nylon, lapsan):",
    "statements": [
      "Tơ thiên nhiên (như bông, tơ tằm) thường thoáng khí, thấm hút mồ hôi tốt và phân hủy sinh học được.",
      "Tơ tổng hợp (như nylon-6,6, lapsan) thường có độ bền cơ học cao, ít bị nấm mốc và giá thành hạ.",
      "Tơ tổng hợp phân hủy sinh học nhanh hơn sợi bông ngoài tự nhiên.",
      "Có thể pha trộn sợi bông với sợi polyester (lapsan) để vải vừa thoáng mát vừa ít nhăn."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "explain": "<strong>a)</strong> Đúng — Bông và tơ tằm từ thiên nhiên thoáng mát, hút ẩm tốt và phân hủy sinh học được.<br><strong>b)</strong> Đúng — Tơ tổng hợp (nylon, lapsan) bền cơ học, chống nấm mốc tốt và sản xuất công nghiệp giá rẻ.<br><strong>c)</strong> Sai — Tơ tổng hợp có mạch bền vững nên rất khó phân hủy sinh học so với sợi bông thiên nhiên.<br><strong>d)</strong> Đúng — Vải pha cotton-polyester (CVC/TC) kết hợp sự thoáng mát của bông và tính ít nhăn, bền của lapsan.",
    "statementExplains": [
      "Đúng — Bông và tơ tằm từ thiên nhiên thoáng mát, hút ẩm tốt và phân hủy sinh học được.",
      "Đúng — Tơ tổng hợp (nylon, lapsan) bền cơ học, chống nấm mốc tốt và sản xuất công nghiệp giá rẻ.",
      "Sai — Tơ tổng hợp có mạch bền vững nên rất khó phân hủy sinh học so với sợi bông thiên nhiên.",
      "Đúng — Vải pha cotton-polyester (CVC/TC) kết hợp sự thoáng mát của bông và tính ít nhăn, bền của lapsan."
    ]
  },
  {
    "id": "short-9",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Ký hiệu RIC",
    "q": "Chai nước suối, chai nước ngọt có gas (nhựa PET) mang ký hiệu mã số nhựa RIC là số mấy?",
    "acceptedAnswers": [
      "1",
      "số 1",
      "01"
    ],
    "displayAnswer": "1",
    "explain": "Nhựa PET (Poly(ethylene terephthalate)) mang mã số 1."
  },
  {
    "id": "short-10",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Ký hiệu RIC",
    "q": "Chai sữa tươi, bình sữa tắm, chai nước giặt (nhựa HDPE) mang mã số nhận diện nhựa RIC là số mấy?",
    "acceptedAnswers": [
      "2",
      "số 2",
      "02"
    ],
    "displayAnswer": "2",
    "explain": "Nhựa HDPE (High-Density Polyethylene) mang mã số 2."
  },
  {
    "id": "short-11",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Ký hiệu RIC",
    "q": "Nhựa PVC (Poly(vinyl chloride)) dùng làm ống nước, áo mưa mang ký hiệu mã số nhựa RIC là số mấy?",
    "acceptedAnswers": [
      "3",
      "số 3",
      "03"
    ],
    "displayAnswer": "3",
    "explain": "Nhựa PVC mang mã số 3 trong tam giác tái chế."
  },
  {
    "id": "short-12",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Ký hiệu RIC",
    "q": "Túi nylon đi chợ, màng bọc thực phẩm gia dụng (nhựa LDPE) mang ký hiệu mã số RIC là số mấy?",
    "acceptedAnswers": [
      "4",
      "số 4",
      "04"
    ],
    "displayAnswer": "4",
    "explain": "Nhựa LDPE mang mã số 4."
  },
  {
    "id": "short-13",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Ký hiệu RIC",
    "q": "Nhóm nhựa OTHER (bao gồm Polycarbonate PC, ABS, PMMA, PLA) mang ký hiệu mã số RIC là số mấy?",
    "acceptedAnswers": [
      "7",
      "số 7",
      "07"
    ],
    "displayAnswer": "7",
    "explain": "Nhóm nhựa khác (OTHER) mang mã số 7."
  },
  {
    "id": "short-14",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Nhựa PP",
    "q": "Nhựa PP (số 5) chịu nhiệt tốt lên tới khoảng 130°C – 160°C. Khi độ polymer hóa giảm xuống dưới bao nhiêu đơn vị monomer thì nhựa PP được xem là đã bị lão hóa? (Chỉ nhập số)",
    "acceptedAnswers": [
      "5000",
      "5 000",
      "5.000"
    ],
    "displayAnswer": "5000",
    "explain": "Theo tài liệu, khi độ polymer hóa của PP giảm xuống dưới 5000 thì nhựa đã bị lão hóa."
  },
  {
    "id": "short-15",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Nhựa số 6 (PS)",
    "q": "Hộp xốp PS (số 6) có nguy cơ giải phóng monomer styrene khi đựng thức ăn ở nhiệt độ trên bao nhiêu độ C? (Chỉ nhập số)",
    "acceptedAnswers": [
      "70",
      "70°c",
      "70c"
    ],
    "displayAnswer": "70",
    "explain": "Ở nhiệt độ trên 70°C (hoặc gặp axit/dầu mỡ nóng), nhựa PS giải phóng styrene."
  },
  {
    "id": "short-16",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Nguyên tắc 3R",
    "q": "Trong nguyên tắc 3R (Reduce – Reuse – Recycle), viết từ tiếng Anh có nghĩa là 'Tái sử dụng'?",
    "acceptedAnswers": [
      "reuse"
    ],
    "displayAnswer": "Reuse",
    "explain": "Reuse nghĩa là Tái sử dụng — kéo dài vòng đời sản phẩm."
  },
  {
    "id": "short-17",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Nguyên tắc 3R",
    "q": "Trong nguyên tắc 3R (Reduce – Reuse – Recycle), viết từ tiếng Anh có nghĩa là 'Tái chế'?",
    "acceptedAnswers": [
      "recycle"
    ],
    "displayAnswer": "Recycle",
    "explain": "Recycle nghĩa là Tái chế — phân loại rác tại nguồn để đưa về nhà máy tái chế."
  },
  {
    "id": "short-18",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Phân loại rác",
    "q": "Hệ thống thùng rác phân loại đồng bộ tại trường học trong tài liệu thường được chia thành mấy ngăn cơ bản? (Chỉ nhập số)",
    "acceptedAnswers": [
      "3",
      "3 ngăn"
    ],
    "displayAnswer": "3",
    "explain": "Gồm 3 ngăn: Rác thải hữu cơ – Nhựa/rác tái chế sạch – Rác thải còn lại."
  },
  {
    "id": "short-19",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích polyethylene (-CH<sub>2</sub>-CH<sub>2</sub>-) là bao nhiêu?",
    "acceptedAnswers": [
      "28"
    ],
    "displayAnswer": "28",
    "explain": "C2H4 có M = 2×12 + 4 = 28 g/mol."
  },
  {
    "id": "short-20",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích polypropylene (-CH<sub>2</sub>-CH(CH<sub>3</sub>)-) là bao nhiêu?",
    "acceptedAnswers": [
      "42"
    ],
    "displayAnswer": "42",
    "explain": "C3H6 có M = 3×12 + 6 = 42 g/mol."
  },
  {
    "id": "short-21",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Poly(vinyl chloride) (-CH<sub>2</sub>-CHCl-) là bao nhiêu?",
    "acceptedAnswers": [
      "62.5",
      "62,5"
    ],
    "displayAnswer": "62,5",
    "explain": "C2H3Cl có M = 24 + 3 + 35,5 = 62,5 g/mol."
  },
  {
    "id": "short-22",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Polystyrene (-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-) là bao nhiêu?",
    "acceptedAnswers": [
      "104"
    ],
    "displayAnswer": "104",
    "explain": "C8H8 có M = 96 + 8 = 104 g/mol."
  },
  {
    "id": "short-23",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích thủy tinh hữu cơ PMMA (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-) là bao nhiêu?",
    "acceptedAnswers": [
      "100"
    ],
    "displayAnswer": "100",
    "explain": "C5H8O2 có M = 60 + 8 + 32 = 100 g/mol."
  },
  {
    "id": "short-24",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích Teflon (-CF<sub>2</sub>-CF<sub>2</sub>-) là bao nhiêu?",
    "acceptedAnswers": [
      "100"
    ],
    "displayAnswer": "100",
    "explain": "C2F4 có M = 24 + 4×19 = 100 g/mol."
  },
  {
    "id": "short-25",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích tơ nitron (-CH<sub>2</sub>-CH(CN)-) là bao nhiêu?",
    "acceptedAnswers": [
      "53"
    ],
    "displayAnswer": "53",
    "explain": "C3H3N có M = 36 + 3 + 14 = 53 g/mol."
  },
  {
    "id": "short-26",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích tơ capron (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-) là bao nhiêu?",
    "acceptedAnswers": [
      "113"
    ],
    "displayAnswer": "113",
    "explain": "C6H11NO có M = 72 + 11 + 14 + 16 = 113 g/mol."
  },
  {
    "id": "short-27",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích nylon-6,6 (-NH-(CH<sub>2</sub>)<sub>6</sub>-NH-CO-(CH<sub>2</sub>)<sub>4</sub>-CO-) là bao nhiêu?",
    "acceptedAnswers": [
      "226"
    ],
    "displayAnswer": "226",
    "explain": "C12H22N2O2 có M = 144 + 22 + 28 + 32 = 226 g/mol."
  },
  {
    "id": "short-28",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích cao su buna (-CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-) là bao nhiêu?",
    "acceptedAnswers": [
      "54"
    ],
    "displayAnswer": "54",
    "explain": "C4H6 có M = 48 + 6 = 54 g/mol."
  },
  {
    "id": "short-29",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích cao su thiên nhiên (-CH<sub>2</sub>-C(CH<sub>3</sub>)=CH-CH<sub>2</sub>-) là bao nhiêu?",
    "acceptedAnswers": [
      "68"
    ],
    "displayAnswer": "68",
    "explain": "C5H8 có M = 60 + 8 = 68 g/mol."
  },
  {
    "id": "short-30",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích cellulose (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>) là bao nhiêu?",
    "acceptedAnswers": [
      "162"
    ],
    "displayAnswer": "162",
    "explain": "C6H10O5 có M = 72 + 10 + 80 = 162 g/mol."
  },
  {
    "id": "short-31",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích nhựa PET (-OC-C<sub>6</sub>H<sub>4</sub>-COO-CH<sub>2</sub>-CH<sub>2</sub>-O-) là bao nhiêu?",
    "acceptedAnswers": [
      "192"
    ],
    "displayAnswer": "192",
    "explain": "C10H8O4 có M = 120 + 8 + 64 = 192 g/mol."
  },
  {
    "id": "short-32",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Mắt xích Polymer",
    "q": "Khối lượng phân tử (g/mol) của một mắt xích cao su chloroprene (-CH<sub>2</sub>-C(Cl)=CH-CH<sub>2</sub>-) là bao nhiêu?",
    "acceptedAnswers": [
      "88.5",
      "88,5"
    ],
    "displayAnswer": "88,5",
    "explain": "C4H5Cl có M = 48 + 5 + 35,5 = 88,5 g/mol."
  },
  {
    "id": "short-33",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu PE có phân tử khối trung bình là 280 000 g/mol. Hệ số polymer hóa n của mẫu PE này bằng bao nhiêu?",
    "acceptedAnswers": [
      "10000",
      "10 000",
      "10.000"
    ],
    "displayAnswer": "10000",
    "explain": "n = 280 000 / 28 = 10 000."
  },
  {
    "id": "short-34",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu PE có phân tử khối trung bình là 420 000 g/mol. Hệ số polymer hóa n của mẫu PE này bằng bao nhiêu?",
    "acceptedAnswers": [
      "15000",
      "15 000",
      "15.000"
    ],
    "displayAnswer": "15000",
    "explain": "n = 420 000 / 28 = 15 000."
  },
  {
    "id": "short-35",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu PVC có phân tử khối trung bình là 312 500 g/mol. Hệ số polymer hóa n của mẫu PVC này bằng bao nhiêu?",
    "acceptedAnswers": [
      "5000",
      "5 000",
      "5.000"
    ],
    "displayAnswer": "5000",
    "explain": "n = 312 500 / 62,5 = 5 000."
  },
  {
    "id": "short-36",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu PVC có phân tử khối trung bình là 625 000 g/mol. Hệ số polymer hóa n của mẫu PVC này bằng bao nhiêu?",
    "acceptedAnswers": [
      "10000",
      "10 000",
      "10.000"
    ],
    "displayAnswer": "10000",
    "explain": "n = 625 000 / 62,5 = 10 000."
  },
  {
    "id": "short-37",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu PP có phân tử khối trung bình là 420 000 g/mol. Độ polymer hóa n của mẫu PP này bằng bao nhiêu?",
    "acceptedAnswers": [
      "10000",
      "10 000",
      "10.000"
    ],
    "displayAnswer": "10000",
    "explain": "n = 420 000 / 42 = 10 000."
  },
  {
    "id": "short-38",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu PS có phân tử khối trung bình là 208 000 g/mol. Hệ số polymer hóa n của mẫu PS này bằng bao nhiêu?",
    "acceptedAnswers": [
      "2000",
      "2 000",
      "2.000"
    ],
    "displayAnswer": "2000",
    "explain": "n = 208 000 / 104 = 2 000."
  },
  {
    "id": "short-39",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu PMMA có phân tử khối trung bình là 350 000 g/mol. Hệ số polymer hóa n bằng bao nhiêu?",
    "acceptedAnswers": [
      "3500",
      "3 500",
      "3.500"
    ],
    "displayAnswer": "3500",
    "explain": "n = 350 000 / 100 = 3 500."
  },
  {
    "id": "short-40",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu Teflon (PTFE) có phân tử khối trung bình là 500 000 g/mol. Hệ số polymer hóa n bằng bao nhiêu?",
    "acceptedAnswers": [
      "5000",
      "5 000",
      "5.000"
    ],
    "displayAnswer": "5000",
    "explain": "n = 500 000 / 100 = 5 000."
  },
  {
    "id": "short-41",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một đoạn mạch tơ capron có phân tử khối trung bình là 16 950 g/mol. Số mắt xích trong đoạn mạch đó là bao nhiêu?",
    "acceptedAnswers": [
      "150"
    ],
    "displayAnswer": "150",
    "explain": "n = 16 950 / 113 = 150."
  },
  {
    "id": "short-42",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một đoạn mạch nylon-6,6 có phân tử khối trung bình là 27 120 g/mol. Số mắt xích nylon-6,6 là bao nhiêu?",
    "acceptedAnswers": [
      "120"
    ],
    "displayAnswer": "120",
    "explain": "n = 27 120 / 226 = 120."
  },
  {
    "id": "short-43",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một mẫu cao su thiên nhiên có phân tử khối trung bình là 204 000 g/mol. Số mắt xích isoprene trung bình là bao nhiêu?",
    "acceptedAnswers": [
      "3000",
      "3 000",
      "3.000"
    ],
    "displayAnswer": "3000",
    "explain": "n = 204 000 / 68 = 3 000."
  },
  {
    "id": "short-44",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Hệ số polymer hóa",
    "q": "Một đoạn mạch cellulose có phân tử khối trung bình là 1 620 000 g/mol. Số mắt xích glucose trong đoạn mạch đó là bao nhiêu?",
    "acceptedAnswers": [
      "10000",
      "10 000",
      "10.000"
    ],
    "displayAnswer": "10000",
    "explain": "n = 1 620 000 / 162 = 10 000."
  },
  {
    "id": "short-45",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Hiệu suất trùng hợp",
    "q": "Trùng hợp 10 tấn ethylene với hiệu suất 80%, thu được bao nhiêu tấn nhựa PE? (Chỉ nhập số)",
    "acceptedAnswers": [
      "8",
      "8.0",
      "8,0"
    ],
    "displayAnswer": "8",
    "explain": "m(PE) = 10 × 80% = 8 tấn."
  },
  {
    "id": "short-46",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hiệu suất trùng hợp",
    "q": "Trùng hợp 12,5 tấn vinyl chloride với hiệu suất 80%, thu được bao nhiêu tấn PVC? (Chỉ nhập số)",
    "acceptedAnswers": [
      "10",
      "10.0",
      "10,0"
    ],
    "displayAnswer": "10",
    "explain": "m(PVC) = 12,5 × 80% = 10 tấn."
  },
  {
    "id": "short-47",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hiệu suất trùng hợp",
    "q": "Trùng hợp 8,4 tấn propylene với hiệu suất 75%, thu được bao nhiêu tấn PP? (Chỉ nhập số)",
    "acceptedAnswers": [
      "6.3",
      "6,3"
    ],
    "displayAnswer": "6,3",
    "explain": "m(PP) = 8,4 × 75% = 6,3 tấn."
  },
  {
    "id": "short-48",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Hiệu suất trùng hợp",
    "q": "Trùng hợp 10,4 tấn styrene với hiệu suất 75%, thu được bao nhiêu tấn PS? (Chỉ nhập số)",
    "acceptedAnswers": [
      "7.8",
      "7,8"
    ],
    "displayAnswer": "7,8",
    "explain": "m(PS) = 10,4 × 75% = 7,8 tấn."
  },
  {
    "id": "short-49",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Hiệu suất trùng hợp",
    "q": "Trùng hợp 5,4 tấn buta-1,3-diene với hiệu suất 80%, thu được bao nhiêu tấn cao su buna? (Chỉ nhập số)",
    "acceptedAnswers": [
      "4.32",
      "4,32"
    ],
    "displayAnswer": "4,32",
    "explain": "m(buna) = 5,4 × 80% = 4,32 tấn."
  },
  {
    "id": "short-50",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Hiệu suất trùng hợp",
    "q": "Trùng hợp 6,8 tấn isoprene với hiệu suất 75%, thu được bao nhiêu tấn cao su isopren? (Chỉ nhập số)",
    "acceptedAnswers": [
      "5.1",
      "5,1",
      "5.10",
      "5,10"
    ],
    "displayAnswer": "5,1",
    "explain": "m(isopren) = 6,8 × 75% = 5,1 tấn."
  },
  {
    "id": "short-51",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Hiệu suất trùng hợp",
    "q": "Trùng hợp 5,3 tấn acrylonitrile với hiệu suất 90%, thu được bao nhiêu tấn tơ nitron? (Chỉ nhập số)",
    "acceptedAnswers": [
      "4.77",
      "4,77"
    ],
    "displayAnswer": "4,77",
    "explain": "m(nitron) = 5,3 × 90% = 4,77 tấn."
  },
  {
    "id": "short-52",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Tính lượng monomer",
    "q": "Để sản xuất được 12 tấn PE từ ethylene với hiệu suất 75%, cần dùng tối thiểu bao nhiêu tấn ethylene? (Chỉ nhập số)",
    "acceptedAnswers": [
      "16",
      "16.0"
    ],
    "displayAnswer": "16",
    "explain": "m(ethylene) = 12 / 0,75 = 16 tấn."
  },
  {
    "id": "short-53",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Tính lượng monomer",
    "q": "Để sản xuất được 18 tấn PVC từ vinyl chloride với hiệu suất 90%, cần dùng tối thiểu bao nhiêu tấn vinyl chloride? (Chỉ nhập số)",
    "acceptedAnswers": [
      "20",
      "20.0"
    ],
    "displayAnswer": "20",
    "explain": "m(vinyl chloride) = 18 / 0,9 = 20 tấn."
  },
  {
    "id": "short-54",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Phần trăm nguyên tố",
    "q": "Phần trăm khối lượng nguyên tố chlorine (Cl) trong một mắt xích PVC (-CH<sub>2</sub>-CHCl-) bằng bao nhiêu %? (Nhập số thập phân 1 chữ số)",
    "acceptedAnswers": [
      "56.8",
      "56,8",
      "56.8%",
      "56,8%"
    ],
    "displayAnswer": "56,8",
    "explain": "%Cl = (35,5 / 62,5) × 100% = 56,8%."
  },
  {
    "id": "short-55",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Phần trăm nguyên tố",
    "q": "Phần trăm khối lượng nguyên tố fluorine (F) trong một mắt xích Teflon (-CF<sub>2</sub>-CF<sub>2</sub>-) bằng bao nhiêu %? (Chỉ nhập số)",
    "acceptedAnswers": [
      "76",
      "76%"
    ],
    "displayAnswer": "76",
    "explain": "%F = (76 / 100) × 100% = 76%."
  },
  {
    "id": "short-56",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Phần trăm nguyên tố",
    "q": "Phần trăm khối lượng nguyên tố oxygen (O) trong một mắt xích PMMA (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-) bằng bao nhiêu %? (Chỉ nhập số)",
    "acceptedAnswers": [
      "32",
      "32%"
    ],
    "displayAnswer": "32",
    "explain": "%O = (32 / 100) × 100% = 32%."
  },
  {
    "id": "short-57",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Phần trăm nguyên tố",
    "q": "Phần trăm khối lượng nguyên tố carbon (C) trong một mắt xích PET (C<sub>10</sub>H<sub>8</sub>O<sub>4</sub>) bằng bao nhiêu %? (Nhập số thập phân 1 chữ số)",
    "acceptedAnswers": [
      "62.5",
      "62,5",
      "62.5%",
      "62,5%"
    ],
    "displayAnswer": "62,5",
    "explain": "%C = (120 / 192) × 100% = 62,5%."
  },
  {
    "id": "short-58",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Sản xuất PVC khép kín",
    "q": "Để sản xuất 1 tấn PVC theo chu trình khép kín (thất thoát chlorine 1,4%), cần dùng bao nhiêu kg khí chlorine? (Làm tròn đến hàng đơn vị)",
    "acceptedAnswers": [
      "576",
      "576 kg"
    ],
    "displayAnswer": "576",
    "explain": "m(Cl2) = (1000 × 35,5 / 62,5) / (1 − 0,014) ≈ 576 kg."
  },
  {
    "id": "short-59",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các polymer sau: tinh bột, cellulose, PE, PVC, tơ tằm, nylon-6,6. Có bao nhiêu polymer thiên nhiên trong dãy trên?",
    "acceptedAnswers": [
      "3"
    ],
    "displayAnswer": "3",
    "explain": "Có 3 polymer thiên nhiên: tinh bột, cellulose và tơ tằm."
  },
  {
    "id": "short-60",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các polymer: PE, PP, PVC, PS, nylon-6,6, nhựa PPF. Có bao nhiêu polymer được điều chế bằng phản ứng trùng hợp?",
    "acceptedAnswers": [
      "4"
    ],
    "displayAnswer": "4",
    "explain": "Có 4 polymer trùng hợp: PE, PP, PVC, PS (nylon-6,6 và PPF là trùng ngưng)."
  },
  {
    "id": "short-61",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các polymer: PE, nylon-6,6, tơ lapsan (PET), nhựa PPF, PS, tơ nitron. Có bao nhiêu polymer được điều chế bằng phản ứng trùng ngưng?",
    "acceptedAnswers": [
      "3"
    ],
    "displayAnswer": "3",
    "explain": "Có 3 polymer trùng ngưng: nylon-6,6, tơ lapsan (PET) và nhựa PPF."
  },
  {
    "id": "short-62",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các polymer: amylose, amylopectin, glycogen, PE, PVC, cao su lưu hóa. Có bao nhiêu polymer có cấu trúc mạch phân nhánh?",
    "acceptedAnswers": [
      "2"
    ],
    "displayAnswer": "2",
    "explain": "Có 2 polymer mạch phân nhánh: amylopectin và glycogen."
  },
  {
    "id": "short-63",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các polymer: PE, PVC, cao su lưu hóa, nhựa bakelite (rezit), cellulose. Có bao nhiêu polymer có cấu trúc mạng không gian?",
    "acceptedAnswers": [
      "2"
    ],
    "displayAnswer": "2",
    "explain": "Có 2 polymer mạng không gian: cao su lưu hóa và nhựa bakelite."
  },
  {
    "id": "short-64",
    "type": "short",
    "topic": "p1",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các polymer: tinh bột, cellulose, PE, PVC, nylon-6,6, tơ tằm. Có bao nhiêu polymer bị thủy phân trong môi trường acid đun nóng?",
    "acceptedAnswers": [
      "4"
    ],
    "displayAnswer": "4",
    "explain": "Có 4 polymer bị thủy phân: tinh bột, cellulose, nylon-6,6 và tơ tằm."
  },
  {
    "id": "short-65",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các loại nhựa: số 1 (PET), số 2 (HDPE), số 3 (PVC), số 5 (PP), số 6 (PS). Có bao nhiêu loại nhựa trong dãy trên được phép tái sử dụng an toàn để đựng thực phẩm nhiều lần?",
    "acceptedAnswers": [
      "2"
    ],
    "displayAnswer": "2",
    "explain": "Có 2 loại: số 2 (HDPE) và số 5 (PP)."
  },
  {
    "id": "short-66",
    "type": "short",
    "topic": "p2",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các polymer: PE, PP, PVC, PS, PMMA, nhựa PPF (bakelite). Có bao nhiêu chất thuộc loại nhựa nhiệt dẻo?",
    "acceptedAnswers": [
      "5"
    ],
    "displayAnswer": "5",
    "explain": "Có 5 nhựa nhiệt dẻo: PE, PP, PVC, PS, PMMA (chỉ PPF là nhựa nhiệt rắn)."
  },
  {
    "id": "short-67",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các loại tơ: bông, tơ tằm, tơ visco, tơ cellulose acetate, tơ capron, nylon-6,6. Có bao nhiêu loại thuộc nhóm tơ bán tổng hợp?",
    "acceptedAnswers": [
      "2"
    ],
    "displayAnswer": "2",
    "explain": "Có 2 loại tơ bán tổng hợp: tơ visco và tơ cellulose acetate."
  },
  {
    "id": "short-68",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các loại tơ: tơ capron, nylon-6,6, tơ enang, tơ nitron, tơ lapsan. Có bao nhiêu loại thuộc nhóm tơ polyamide?",
    "acceptedAnswers": [
      "3"
    ],
    "displayAnswer": "3",
    "explain": "Có 3 loại tơ polyamide: tơ capron (nylon-6), nylon-6,6 và tơ enang (nylon-7)."
  },
  {
    "id": "short-69",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các loại tơ: bông, đay, tơ tằm, len lông cừu, tơ visco, tơ nitron. Có bao nhiêu loại thuộc nhóm tơ thiên nhiên?",
    "acceptedAnswers": [
      "4"
    ],
    "displayAnswer": "4",
    "explain": "Có 4 loại tơ thiên nhiên: bông, đay, tơ tằm và len lông cừu."
  },
  {
    "id": "short-70",
    "type": "short",
    "topic": "p3",
    "topicLabel": "Trả lời ngắn • Câu hỏi đếm",
    "q": "Cho các loại cao su: cao su thiên nhiên, cao su buna, cao su buna-S, cao su buna-N, cao su chloroprene. Có bao nhiêu loại là cao su tổng hợp?",
    "acceptedAnswers": [
      "4"
    ],
    "displayAnswer": "4",
    "explain": "Có 4 loại cao su tổng hợp: buna, buna-S, buna-N và chloroprene."
  }
];

module.exports = { QUESTION_BANK, KNOWLEDGE_CARDS };
