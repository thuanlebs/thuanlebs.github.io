// ============================================================
//  NỘI DUNG PORTFOLIO — sửa file này để đổi chữ trên trang
//  Lưu ý: giữ đúng dấu phẩy, nháy đơn '...' và ngoặc [ ] { }
// ============================================================

// LIÊN HỆ — điền vào là nút tự hiện trên trang (để trống '' thì nút ẩn)
// linkedin: dán nguyên link hồ sơ, ví dụ 'https://www.linkedin.com/in/ten-cua-ban'
// zalo: số điện thoại Zalo, viết liền, ví dụ '0901234567'
const contact = {
  linkedin: "https://www.linkedin.com/in/thuanlebs/",
  zalo: "0876019798",
};

// Đường dẫn GitHub gốc
const GH = "https://github.com/thuanlebs/";

// 4 con số ở đầu trang: [số, đơn vị phía sau, nhãn]
const specs = [
  [10, "", "dự án giới thiệu"],
  [3, "", "repo nghiên cứu 2026"],
  [16, " th", "làm data engineering"],
  [19350, "", "cặp hỏi đáp y tế đã xử lý"],
];

// Biểu đồ nghiên cứu: a = gõ đúng (%), b = bỏ dấu (%); a: null nếu không có
const meters = [
  { n: "BM25 âm tiết", d: "tìm theo từ khóa", a: 55.9, b: 13.9 },
  {
    n: "BM25 chuẩn hóa không dấu",
    d: "cách khắc phục thử nghiệm",
    a: null,
    b: 48.9,
  },
  { n: "e5-large", d: "tìm theo ngữ nghĩa", a: 68.2, b: 6.6 },
];

// DANH SÁCH DỰ ÁN
// cat: 'ai' | 'web' | 'data'   ic: search, box, chart, car, grid, db, bed, cart, code
// feat: 1 = gắn nhãn Nổi bật   priv: 1 = repo riêng tư (ẩn link)   repo: tên repo trên GitHub
const P = [
  {
    cat: "ai",
    ic: "search",
    feat: 1,
    name: "ViMed Retrieval Robustness",
    year: "2026",
    st: "Đang viết bài báo",
    priv: 1,
    repo: "vimed-retrieval-robustness",
    sum: 'Bài báo nghiên cứu: hệ thống tìm kiếm y tế tiếng Việt chịu được câu hỏi "đời thật" đến đâu, khi người dùng gõ không dấu, sai chính tả, sót Telex hay viết tắt.',
    pts: [
      "So sánh BM25, dense (e5, bge-m3), hybrid và rerank trên ViHealthQA (10.015 cặp) và vietnamese-medical-qa (9.335 cặp)",
      "8 kiểu nhiễu cố định theo seed để tái lập được",
      "Đăng ký trước giả thuyết, nhật ký từng lần chạy kèm commit hash",
      "Chạy trên Colab/Kaggle, bản thảo LaTeX đồng bộ Overleaf",
    ],
    tags: ["Python", "sentence-transformers", "PyTorch", "LaTeX", "Colab"],
  },
  {
    cat: "ai",
    ic: "box",
    name: "vi-retrieval-kit",
    year: "2026",
    st: "v0.3.0",
    priv: 1,
    repo: "vi-retrieval-kit",
    sum: "Thư viện Python dùng chung cho các bài báo: sinh nhiễu tiếng Việt, các bộ truy hồi và bộ chấm điểm.",
    pts: [
      "BM25 (âm tiết, tách từ pyvi, không dấu), dense, hybrid RRF, cross-encoder rerank",
      "Recall@k, MRR@10, nDCG@10, paired bootstrap",
      "Khôi phục dấu bằng ViT5 và Llama qua Groq, có cache",
      "Có bộ test pytest; đã sửa 7 lỗi sau code review",
    ],
    tags: ["Python", "pytest", "pyvi", "ViT5", "Groq API"],
  },
  {
    cat: "ai",
    ic: "chart",
    name: "B2B Sales AI",
    year: "2026",
    st: "Đang chọn hướng",
    priv: 1,
    repo: "b2b-sales-ai",
    sum: "Bài báo thứ hai, nối AI với bán hàng doanh nghiệp: gợi ý gói thầu phù hợp từ dữ liệu đấu thầu công khai, hoặc chấm điểm lead B2B.",
    pts: [
      "Chấm điểm lead trên bộ Olist Marketing Funnel: 8.000 lead, 842 hợp đồng chốt",
      "Chủ động chặn rò rỉ nhãn: chỉ dùng thông tin có lúc lead mới vào",
      "Hướng đấu thầu tái dùng module retrieval của vi-retrieval-kit",
      "Chỉ dùng dữ liệu hợp lệ, không cào trái điều khoản",
    ],
    tags: ["Python", "Lead scoring", "Kaggle", "Retrieval"],
  },
  {
    cat: "ai",
    ic: "grid",
    name: "Nhận dạng sâu bệnh lá lúa",
    year: "2023",
    st: "Giải KK NCKH cấp trường",
    priv: 0,
    sum: "Đề tài NCKH sinh viên tại ĐH Mở TP.HCM: nhận dạng bệnh trên lá lúa từ ảnh chụp, giúp nông dân phát hiện bệnh sớm.",
    pts: [
      "Bộ dữ liệu 13 lớp (12 bệnh + lúa khỏe), khoảng 100 ảnh mỗi lớp",
      "Transfer learning với EfficientNetB3, tăng cường dữ liệu, độ chính xác khoảng 85%",
      "Phụ trách thu thập dữ liệu và nghiên cứu các bộ phân lớp học máy",
    ],
    tags: [
      "Python",
      "TensorFlow",
      "Keras",
      "EfficientNetB3",
      "Computer Vision",
    ],
  },
  {
    cat: "web",
    ic: "car",
    feat: 1,
    name: "Car Rental System",
    year: "2024",
    st: "Đồ án",
    priv: 1,
    repo: "CarRentalSystem",
    sum: "Hệ thống cho thuê xe hoàn chỉnh với ba vai trò khách hàng, nhân viên, quản trị; có thanh toán online và dashboard phân tích.",
    pts: [
      "Backend Spring Boot + Spring Security + JPA, MySQL 8",
      "Frontend React: đặt xe, Google Maps, xuất hóa đơn PDF, phản hồi khách hàng",
      "Thanh toán VNPay, xác thực Firebase",
      "Dashboard doanh thu bằng Cube.js; toàn hệ thống chạy bằng Docker Compose",
    ],
    tags: [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "Cube.js",
      "VNPay",
      "Docker",
    ],
  },
  {
    cat: "data",
    ic: "grid",
    name: "Analytics Dashboard",
    year: "2024",
    st: "Demo",
    priv: 0,
    repo: "Dashboard",
    sum: "Dashboard phân tích dựng trên template Berry (Material UI), nối Cube.js để truy vấn số liệu và vẽ biểu đồ.",
    pts: [
      "React + Vite, Redux Toolkit, Material UI",
      "Biểu đồ Chart.js và ApexCharts",
      "Cube.js chạy bằng Docker làm lớp semantic",
    ],
    tags: ["React", "Vite", "MUI", "Chart.js", "Cube.js"],
  },
  {
    cat: "data",
    ic: "db",
    name: "dbt models",
    year: "2024",
    st: "Riêng tư",
    priv: 1,
    repo: "dbt",
    sum: "Không gian làm việc dbt trong giai đoạn làm data engineering: biến đổi dữ liệu thô thành bảng phân tích.",
    pts: [
      "Dùng cùng Airbyte (nạp dữ liệu), Airflow (điều phối), ClickHouse (kho dữ liệu)",
      "Trình bày trực tiếp khi phỏng vấn",
    ],
    tags: ["dbt", "SQL", "ClickHouse", "Airflow"],
  },
  {
    cat: "web",
    ic: "bed",
    name: "Hotel Management",
    year: "2024",
    st: "Đồ án CNPM",
    priv: 0,
    repo: "CNPM",
    sum: "Phần mềm quản lý khách sạn: đặt phòng, nhận phòng, trả phòng và hóa đơn cho cả khách và nhân viên.",
    pts: [
      "Flask, SQLAlchemy, Flask-Login, Flask-Admin, MySQL",
      "Mô hình dữ liệu ~30 lớp: phòng, tiện nghi, đặt phòng, hóa đơn, chính sách, đánh giá",
      "REST API cho giỏ phòng, khách lưu trú, trạng thái hóa đơn",
    ],
    tags: ["Python", "Flask", "SQLAlchemy", "MySQL"],
  },
  {
    cat: "web",
    ic: "cart",
    name: "SaleApp (Java)",
    year: "2024",
    st: "Môn học",
    priv: 0,
    repo: "SaleAppDemo_Java",
    sum: "Website bán hàng theo kiến trúc nhiều tầng controller, service, repository.",
    pts: [
      "Spring MVC, Hibernate/JPA, Apache Tiles, JSP",
      "Sản phẩm, danh mục, thẻ, bình luận, đơn hàng",
      "Trang thống kê doanh thu",
    ],
    tags: ["Java", "Spring MVC", "Hibernate", "JSP"],
  },
  {
    cat: "web",
    ic: "code",
    name: "Flask SaleApp & Django CourseApp",
    year: "2023–24",
    st: "Môn học",
    priv: 0,
    repo: "FlaskSaleApp",
    repo2: "CNLTHD",
    sum: "Hai bài thực hành nền tảng: website bán hàng Flask + Jinja và ứng dụng khóa học Django.",
    pts: [
      "Flask: danh mục, chi tiết sản phẩm, dữ liệu JSON",
      "Django: model khóa học, admin, migration",
    ],
    tags: ["Flask", "Django", "Jinja"],
  },
];

// Các nút lọc
const cats = [
  ["all", "Tất cả"],
  ["ai", "Nghiên cứu & AI"],
  ["web", "Web full-stack"],
  ["data", "Dữ liệu"],
];

// Kinh nghiệm & học vấn: [thời gian, tiêu đề, mô tả]
const tl = [
  [
    "2026 – nay",
    "Thạc sĩ CNTT · Đại Học Công nghệ Thông tin (UIT)  Trường Đại Học Quốc Gia TP.HCM",
    "Nghiên cứu NLP và AI với các nghiên cứu khoa học",
  ],
  [
    "2026 – nay",
    "Sinh viên ngôn ngữ anh · Trường Đại Học Mở Thành Phố Hồ Chí Minh",
    "Rèn luyện tiếng Anh chuyên sâu để làm việc với khách hàng, đối tác và tài liệu quốc tế",
  ],
  [
    "03/2026",
    "Chứng chỉ · NVIDIA Deep Learning Institute",
    "AI for Anomaly Detection",
  ],
  [
    "01/2026 – 04/2026",
    "Sales Executive · Tech Horizon Corp",
    "Hỗ trợ đội kinh doanh trong quy trình bán hàng cho khách hàng doanh nghiệp",
  ],
  [
    "09/2024 – 01/2026",
    "Developer · Cloud Nine Solutions",
    "Pipeline dữ liệu với Airbyte, Airflow, dbt, ClickHouse; dashboard Cube.js và ReactJS",
  ],
  [
    "2025",
    "Cử nhân ngành Khoa học Máy tính · Trường Đại Học Mở Thành Phố Hồ Chí Minh",
    "Chuyên ngành công nghệ phần mềm ",
  ],
  [
    "2024",
    "Giải Khuyến khích NCKH cấp trường · Trường Đại Học Mở Thành Phố Hồ Chí Minh",
    // "Đề tài: Sâu bệnh hại lúa (Rice Pests and Diseases).Sinh viên nghiên cứu: thu thập, phân tích dữ liệu và viết báo cáo tổng kết.",
    "Đề tài: Sâu bệnh hại lúa (Rice Pests and Diseases).",
    "Sinh viên nghiên cứu: thu thập dữ liệu, nghiên cứu bộ phân lớp học máy. Mô hình EfficientNetB3 nhận diện 13 loại bệnh, độ chính xác khoảng 85%",
  ],
];

// Kỹ năng: [nhóm, [danh sách]]
const skills = [
  [
    "Kinh doanh",
    [
      "Hỗ trợ bán hàng B2B",
      "Trình bày giải pháp kỹ thuật cho khách hàng",
      // "Phân tích và chấm điểm lead",
    ],
  ],
  ["Ngôn ngữ lập trình", ["Python", "Java", "JavaScript", "SQL"]],
  ["Web", ["Spring Boot", "Flask", "Django", "React", "Vite", "Material UI"]],
  ["Dữ liệu", ["Airbyte", "Airflow", "dbt", "ClickHouse", "Cube.js", "MySQL"]],
  [
    "AI / NLP",
    [
      "BM25",
      "Dense retrieval",
      "Rerank",
      "sentence-transformers",
      "Đánh giá IR",
    ],
  ],
  ["Công cụ", ["Git", "Docker Compose", "Postman", "Colab", "Kaggle", "LaTeX"]],
  ["Ngoại ngữ", ["Tiếng Việt", "Tiếng Anh"]],
];

// CHỨNG CHỈ — thêm chứng chỉ mới: bỏ ảnh (.jpg/.png) và file PDF vào thư mục certs/, rồi chép thêm một khối { ... }
// img: ảnh hiển thị   pdf: file PDF gốc (để '' nếu không có)   id: mã chứng chỉ (để '' nếu không có)
const certs = [
  {
    name: "Applications of AI for Anomaly Detection",
    issuer: "NVIDIA Deep Learning Institute",
    date: "03/2026",
    img: "certs/nvidia-anomaly-detection.jpg",
    pdf: "certs/nvidia-anomaly-detection.pdf",
    id: "vEHiHm0ISZqgveUTfp44ZA",
  },
];

// Các vai trò hiện lần lượt ở dòng "Tôi là ..."
const roles = [
  "kỹ sư phần mềm",
  "data engineer",
  // "nhà nghiên cứu NLP tiếng Việt",
  "người làm sales hiểu công nghệ",
  "người nối kỹ thuật với khách hàng",
];
