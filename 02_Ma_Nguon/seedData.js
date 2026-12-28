export const COURSE_GROUPS = [
  'Tin học văn phòng & Luyện thi MOS',
  'Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính',
  'Khóa học mạng và quản trị mạng',
  'Lập trình & Phát triển phần mềm',
];

export const SEED_COURSES = [
  // Nhóm 1: Tin học văn phòng & Luyện thi MOS
  {
    id: 'course-lam-chu-may-tinh',
    title: 'Làm Chủ Máy Tính Từ Số 0 (Cơ Bản & Kỹ Năng Số)',
    category: 'Tin học văn phòng & Luyện thi MOS',
    price: '1.800.000 đ',
    sessions: '12 buổi (1.5 tháng)',
    level: 'Cơ bản — Người mới bắt đầu',
    badge: 'Nền tảng số',
    color: 'from-[#0F172A] to-[#1E3A8A]',
    summary:
      'Khóa học thực hành 100% trên máy giúp người mới làm chủ Windows, quản lý tệp tin khoa học, gõ 10 ngón, dùng Internet/Email và Google Workspace an toàn.',
    features: [
      'Thao tác Windows 11, quản lý thư mục & sao lưu dữ liệu chuẩn',
      'Kỹ năng gõ văn bản nhanh, dùng Email, Google Drive & Zoom',
      'An toàn thông tin cá nhân, phòng tránh lừa đảo & virus cơ bản',
    ],
    syllabus: [
      'Bài 1–3: Làm quen phần cứng máy tính, hệ điều hành Windows & quản lý file',
      'Bài 4–6: Soạn thảo văn bản cơ bản, gõ tiếng Việt chuẩn & in ấn',
      'Bài 7–9: Internet, Email chuyên nghiệp, lưu trữ đám mây Google Drive',
      'Bài 10–12: An toàn thông tin, cài đặt ứng dụng thiết yếu & thực hành tổng hợp',
    ],
    order: 1,
  },
  {
    id: 'course-tin-hoc-van-phong',
    title: 'Tin Học Văn Phòng Thực Chiến: Word – Excel – PowerPoint',
    category: 'Tin học văn phòng & Luyện thi MOS',
    price: '2.900.000 đ',
    sessions: '20 buổi (2.5 tháng)',
    level: 'Cơ bản – Trung cấp (Đi làm)',
    badge: 'Phổ biến nhất',
    color: 'from-[#1E3A8A] to-[#2563EB]',
    summary:
      'Làm chủ trọn bộ bộ công cụ văn phòng Microsoft Office theo tình huống doanh nghiệp thực tế: soạn hợp đồng, báo cáo tự động Excel và thiết kế slide chuyên nghiệp.',
    features: [
      'Word: Trình bày văn bản hành chính, mục lục tự động, trộn thư Mail Merge',
      'Excel: Thành thạo hàm XLOOKUP, SUMIFS, PivotTable & biểu đồ Dashboard',
      'PowerPoint: Thiết kế slide thuyết trình hiện đại, trực quan hóa số liệu',
    ],
    syllabus: [
      'Module 1 (6 buổi): Microsoft Word nâng cao — chuẩn văn bản doanh nghiệp',
      'Module 2 (9 buổi): Microsoft Excel thực chiến — xử lý dữ liệu & báo cáo tự động',
      'Module 3 (5 buổi): Microsoft PowerPoint — tư duy bố cục & thuyết trình ấn tượng',
    ],
    order: 2,
  },
  {
    id: 'course-luyen-thi-mos',
    title: 'Luyện Thi Chứng Chỉ Quốc Tế MOS (Word / Excel / PowerPoint)',
    category: 'Tin học văn phòng & Luyện thi MOS',
    price: '3.500.000 đ',
    sessions: '18 buổi (2 tháng)',
    level: 'Chuẩn đầu ra Đại học & Doanh nghiệp',
    badge: 'Cam kết 850+ điểm',
    color: 'from-[#1E40AF] to-[#06B6D4]',
    summary:
      'Luyện thi sát đề Microsoft Office Specialist (MOS) chuẩn Certiport/IIG với phần mềm thi thử GMetrix mô phỏng 100% phòng thi thật.',
    features: [
      'Hệ thống bộ đề MOS Word / Excel / PowerPoint cập nhật mới nhất',
      'Thi thử tính giờ chuẩn giao diện Certiport, sửa chi tiết từng lỗi thao tác',
      'Chiến thuật xử lý 7 Project trong 50 phút đạt 850–1000 điểm',
    ],
    syllabus: [
      'Tuần 1–2: Tổng ôn toàn bộ kỹ năng cốt lõi theo khung đề MOS chính thức',
      'Tuần 3–5: Giải chi tiết 15+ Project thực hành chuẩn hóa tốc độ thao tác',
      'Tuần 6–8: Thi thử Mock Test tính giờ 50 phút & tối ưu điểm từng tiêu chí',
    ],
    order: 3,
  },

  // Nhóm 2: Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính
  {
    id: 'course-ktv-phan-cung',
    title: 'Kỹ Thuật Viên Máy Tính: Lắp Ráp, Cài Đặt & Xử Lý Sự Cố Phần Cứng',
    category: 'Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính',
    price: '5.500.000 đ',
    sessions: '24 buổi (3 tháng)',
    level: 'Thực hành 80% tại phòng Lab',
    badge: 'Thực chiến Lab',
    color: 'from-[#0F172A] via-[#1E3A8A] to-[#0891B2]',
    summary:
      'Đào tạo kỹ thuật viên PC/Laptop bài bản: hiểu kiến trúc linh kiện, tự tay lắp ráp máy tính hoàn chỉnh, cấu hình BIOS/UEFI và khoanh vùng xử lý lỗi phần cứng.',
    features: [
      'Phân tích thông số & chọn cấu hình CPU, Mainboard, RAM, SSD, GPU, PSU',
      'Thực hành tháo lắp PC/Laptop, đi dây gọn đẹp & tra keo tản nhiệt chuẩn',
      'Quy trình chẩn đoán lỗi không lên nguồn, màn hình xanh (BSOD), quá nhiệt',
    ],
    syllabus: [
      'Module 1: Kiến trúc linh kiện PC/Laptop & nguyên tắc tương thích phần cứng',
      'Module 2: Thực hành lắp ráp máy tính hoàn chỉnh, cấu hình BIOS/UEFI',
      'Module 3: Đo kiểm nguồn, RAM, ổ cứng & khoanh vùng sự cố phần cứng cơ bản',
      'Module 4: Nâng cấp, vệ sinh chuyên sâu & kiểm thử hiệu năng (Stress Test)',
    ],
    order: 4,
  },
  {
    id: 'course-cai-dat-windows-bao-tri',
    title: 'Cài Đặt Windows, Phần Mềm & Bảo Trì PC/Laptop Toàn Tập',
    category: 'Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính',
    price: '3.200.000 đ',
    sessions: '14 buổi (1.5 tháng)',
    level: 'Cơ bản – Kỹ thuật IT Helpdesk',
    badge: 'Học nhanh làm ngay',
    color: 'from-[#1E3A8A] to-[#0E7490]',
    summary:
      'Thành thạo tạo USB Boot cứu hộ, cài đặt Windows 10/11 sạch chuẩn bản quyền, chia phân vùng GPT/MBR, cứu dữ liệu và tối ưu hóa máy tính chạy mượt.',
    features: [
      'Tạo USB Boot đa năng, cài Windows UEFI/GPT & driver chuẩn hãng',
      'Sao lưu, nhân bản ổ cứng (Clone SSD) & phục hồi dữ liệu khi gặp sự cố',
      'Tối ưu hiệu năng Windows, xử lý lỗi phần mềm & bảo trì định kỳ cho văn phòng',
    ],
    syllabus: [
      'Buổi 1–4: Chuẩn ổ cứng MBR/GPT, tạo USB cứu hộ WinPE & phân vùng ổ đĩa',
      'Buổi 5–9: Cài đặt Windows 10/11 sạch, Driver, Office & bộ phần mềm chuẩn',
      'Buổi 10–14: Backup/Clone ổ đĩa, khôi phục dữ liệu & tối ưu hóa hệ thống',
    ],
    order: 5,
  },

  // Nhóm 3: Khóa học mạng và quản trị mạng
  {
    id: 'course-mang-lan-wifi',
    title: 'Mạng Máy Tính Cơ Bản & Triển Khai Hệ Thống LAN/Wi-Fi',
    category: 'Khóa học mạng và quản trị mạng',
    price: '4.600.000 đ',
    sessions: '20 buổi (2.5 tháng)',
    level: 'Nền tảng Mạng & Hạ tầng IT',
    badge: 'Chuẩn thực tế',
    color: 'from-[#0F172A] to-[#2563EB]',
    summary:
      'Hiểu bản chất mô hình OSI/TCP-IP, chia địa chỉ IP/Subnet, bấm cáp mạng chuẩn, cấu hình Router/Switch/Access Point và triển khai hệ thống mạng LAN/Wi-Fi ổn định.',
    features: [
      'Nắm vững TCP/IP, Subnetting, DHCP, DNS, NAT & VLAN thực tế',
      'Thực hành bấm cáp RJ45, đấu nối Switch, cấu hình Router & Wi-Fi Mesh',
      'Sử dụng lệnh ping, tracert, nslookup, Wireshark xử lý sự cố mất mạng',
    ],
    syllabus: [
      'Module 1: Kiến trúc mạng OSI, TCP/IP, địa chỉ IPv4 & chia mạng con (Subnetting)',
      'Module 2: Thi công cáp mạng, thiết bị Switch/Router/AP & sơ đồ mạng văn phòng',
      'Module 3: Cấu hình DHCP, DNS, Port Forwarding, Wi-Fi doanh nghiệp & Troubleshooting',
    ],
    order: 6,
  },
  {
    id: 'course-quan-tri-mang-bao-mat',
    title: 'Quản Trị Mạng & Bảo Mật Hệ Thống Cho Doanh Nghiệp',
    category: 'Khóa học mạng và quản trị mạng',
    price: '7.400.000 đ',
    sessions: '30 buổi (3.5 tháng)',
    level: 'Trung cấp – System & Network Admin',
    badge: 'Chuyên sâu Doanh nghiệp',
    color: 'from-[#1E3A8A] via-[#2563EB] to-[#06B6D4]',
    summary:
      'Làm chủ quản trị Windows Server / Linux Server, phân quyền Active Directory, thiết lập Firewall, VPN Site-to-Site và giám sát an toàn mạng doanh nghiệp.',
    features: [
      'Triển khai Active Directory, Group Policy, File Server & Backup tự động',
      'Cấu hình Firewall, VLAN Segmentation, VPN bảo mật truy cập từ xa',
      'Giám sát băng thông, phân tích log & phòng chống tấn công Ransomware',
    ],
    syllabus: [
      'Module 1: Quản trị Windows Server (AD DS, DNS, DHCP, GPO, phân quyền)',
      'Module 2: Quản trị Linux Server cơ bản, SSH, dịch vụ Web & sao lưu hệ thống',
      'Module 3: Firewall, VPN, phân tách VLAN & chính sách bảo mật mạng doanh nghiệp',
    ],
    order: 7,
  },

  // Nhóm 4: Lập trình & Phát triển phần mềm
  {
    id: 'course-lap-trinh-python',
    title: 'Lập Trình Python Từ Cơ Bản Đến Ứng Dụng Thực Tế',
    category: 'Lập trình & Phát triển phần mềm',
    price: '5.800.000 đ',
    sessions: '24 buổi (3 tháng)',
    level: 'Người mới bắt đầu – Ứng dụng thực tế',
    badge: 'Hot 2026',
    color: 'from-[#0F172A] via-[#1D4ED8] to-[#06B6D4]',
    summary:
      'Xây dựng tư duy lập trình vững chắc với Python: từ cú pháp, cấu trúc dữ liệu, OOP đến tự động hóa công việc Excel/Web, xử lý dữ liệu và xây API thực tế.',
    features: [
      'Tư duy thuật toán, biến, vòng lặp, hàm & lập trình hướng đối tượng (OOP)',
      'Tự động hóa tác vụ văn phòng: đọc/ghi Excel, PDF, gửi báo cáo tự động',
      'Thực chiến dự án Mini App xử lý dữ liệu, gọi REST API & tích hợp AI',
    ],
    syllabus: [
      'Module 1: Cú pháp Python chuẩn, cấu trúc dữ liệu List/Dict/Set & hàm',
      'Module 2: Lập trình hướng đối tượng (OOP), xử lý tệp & ngoại lệ',
      'Module 3: Tự động hóa (Automation), xử lý dữ liệu với Pandas & REST API',
      'Module 4: Đồ án cuối khóa hoàn chỉnh đưa lên GitHub Portfolio',
    ],
    order: 8,
  },
  {
    id: 'course-web-fullstack',
    title: 'Thiết Kế & Lập Trình Website Full-Stack Từ Zero Đến Deploy',
    category: 'Lập trình & Phát triển phần mềm',
    price: '8.900.000 đ',
    sessions: '36 buổi (4.5 tháng)',
    level: 'Zero to Hero — Dự án thực tế',
    badge: 'Cam kết có sản phẩm',
    color: 'from-[#1E3A8A] to-[#0284C7]',
    summary:
      'Tự tay xây dựng hoàn chỉnh một ứng dụng Web hiện đại từ giao diện React + Tailwind đến Backend Node.js/Express, cơ sở dữ liệu và triển khai thực tế lên Cloud Run.',
    features: [
      'Frontend hiện đại: HTML5, CSS3, Tailwind CSS, TypeScript & React',
      'Backend & Database: Node.js, Express REST API, xác thực người dùng & Cloud DB',
      'Quy trình Git/GitHub, tối ưu SEO & triển khai thực tế lên Cloud Run + tên miền',
    ],
    syllabus: [
      'Giai đoạn 1: HTML5, CSS3, Tailwind CSS & JavaScript/TypeScript nền tảng',
      'Giai đoạn 2: Xây dựng giao diện SPA chuyên nghiệp với React & Vite',
      'Giai đoạn 3: Thiết kế REST API với Node.js/Express, Authentication & Database',
      'Giai đoạn 4: Kiểm thử, bảo mật, gắn tên miền & Deploy sản phẩm lên Cloud Run',
    ],
    order: 9,
  },
];

export const SEED_ARTICLES = [
  {
    id: 'article-lo-trinh-mos',
    category: 'Tin học & MOS',
    readTime: '5 phút đọc',
    date: '28/12/2026',
    title: 'Lộ trình thi chứng chỉ quốc tế MOS (Word – Excel – PowerPoint) đạt 900+/1000 điểm',
    summary:
      'Hướng dẫn cách ôn tập theo 7 Project chuẩn Certiport, các bẫy thường gặp trong đề thi Excel/Word và chiến thuật phân bổ 50 phút hiệu quả.',
    content:
      'Chứng chỉ quốc tế MOS (Microsoft Office Specialist) là chuẩn đánh giá kỹ năng Tin học văn phòng uy tín nhất hiện nay, được công nhận rộng rãi tại các trường đại học và doanh nghiệp.\n\n1. Hiểu đúng cấu trúc đề thi MOS (50 phút — 7 Project):\n• Mỗi Project gồm 4–6 tác vụ (Task) yêu cầu thao tác trực tiếp trên phần mềm Microsoft Office thật.\n• Chấm điểm tự động theo kết quả cuối cùng của tệp, do đó chỉ cần sai vị trí vùng chọn hoặc gõ nhầm tên Sheet là có thể mất điểm câu đó.\n\n2. Ba mẹo đạt trên 900 điểm:\n• Đọc kỹ từ khóa lệnh (Apply, Insert, Configure, Modify) trước khi thao tác.\n• Thành thạo các hàm cốt lõi trong MOS Excel: SUMIFS, COUNTIFS, IF, VLOOKUP/XLOOKUP, Conditional Formatting và Chart.\n• Luyện ít nhất 5 đề Mock Test bấm giờ 50 phút trong hệ thống LMS của NAHA EDU để làm quen áp lực thời gian.',
    tagColor: 'bg-blue-100 text-[#1E3A8A]',
    order: 1,
  },
  {
    id: 'article-chan-doan-phan-cung',
    category: 'Phần cứng & Windows',
    readTime: '6 phút đọc',
    date: '26/12/2026',
    title: 'Cẩm nang lắp ráp PC, chẩn đoán lỗi phần cứng & tối ưu Windows cho người mới',
    summary:
      'Quy trình 5 bước kiểm tra khi máy tính bật không lên hình, cách phân biệt lỗi RAM/Nguồn/SSD và mẹo bảo trì giúp máy luôn bền bỉ.',
    content:
      'Khi máy tính bật quạt vẫn quay nhưng màn hình tối đen hoặc xuất hiện màn hình xanh (BSOD), người làm kỹ thuật cần tuân thủ quy trình khoanh vùng khoa học thay vì tháo lắp cảm tính:\n\n1. Kiểm tra nguồn & kết nối ngoại vi: Đảm bảo dây nguồn 24-pin, CPU 8-pin và cáp HDMI/DisplayPort cắm đúng cổng (VGA rời hay Mainboard).\n2. Kiểm tra đèn báo lỗi EZ Debug LED trên Mainboard (CPU – DRAM – VGA – BOOT): Đây là manh mối nhanh nhất xác định linh kiện đang gặp vấn đề.\n3. Vệ sinh chân đồng thanh RAM bằng gôm sạch và thử cắm từng thanh ở khe A2/B2.\n4. Kiểm tra sức khỏe ổ cứng SSD (SMART Health) và nhiệt độ CPU/GPU bằng công cụ chuyên dụng; vệ sinh bụi & thay keo tản nhiệt định kỳ 6–12 tháng/lần.\n\nTại phòng Lab NAHA EDU, học viên được thực hành trực tiếp trên máy thật với bộ tình huống sự cố đa dạng.',
    tagColor: 'bg-cyan-100 text-[#0E7490]',
    order: 2,
  },
  {
    id: 'article-chon-huong-it-2026',
    category: 'Mạng & Lập trình',
    readTime: '7 phút đọc',
    date: '24/12/2026',
    title: 'Từ Python cơ bản đến Full-Stack Web & Quản trị mạng: Chọn hướng đi IT nào năm 2026?',
    summary:
      'So sánh chi tiết 3 lộ trình nghề nghiệp công nghệ phổ biến: Kỹ thuật IT Helpdesk & Mạng, Lập trình Python tự động hóa và Lập trình Web Full-Stack.',
    content:
      'Bước vào ngành Công nghệ thông tin năm 2026, việc chọn đúng hướng đi phù hợp với nền tảng hiện tại giúp bạn rút ngắn tối đa thời gian đi làm thực tế:\n\n• Hướng 1 — IT Helpdesk, Phần cứng & Quản trị mạng: Phù hợp với người thích làm việc với hệ thống máy tính, thiết bị mạng, hỗ trợ vận hành doanh nghiệp. Lộ trình: Phần cứng PC/Windows → Mạng LAN/Wi-Fi → Quản trị mạng & Bảo mật.\n• Hướng 2 — Lập trình Python & Tự động hóa: Phù hợp với người mới bắt đầu viết code, dân văn phòng/kế toán/dữ liệu muốn tự động hóa công việc hoặc phát triển lên Backend/AI.\n• Hướng 3 — Lập trình Website Full-Stack: Phù hợp với bạn trẻ muốn tự tay xây dựng sản phẩm Web hoàn chỉnh (React, Node.js, Cloud) để làm việc tại công ty phần mềm hoặc nhận dự án Freelance.\n\nDù chọn hướng nào, triết lý tại NAHA EDU vẫn là: Học thực chiến – Làm chủ công nghệ qua dự án thật.',
    tagColor: 'bg-slate-900 text-[#06B6D4]',
    order: 3,
  },
];

export const SEED_CLASSES = [
  {
    id: 'class-naha-mos-k12',
    name: 'Tin học Văn phòng & MOS K12',
    courseTitle: 'Luyện Thi Chứng Chỉ Quốc Tế MOS (Word / Excel / PowerPoint)',
    schedule: 'Thứ 2 - Thứ 4 - Thứ 6 • 19:00 - 21:00',
    location: 'Phòng Lab 01 — 11 Nguyễn Thái Học, P. Tam Thắng, TP.HCM',
    mode: 'Trực tiếp',
    studentCount: 18,
    teacherId: 'seed-teacher-ha',
    teacherName: 'Thầy Minh Hà (NAHA Tech Lead)',
    createdAt: '2026-12-20T08:00:00.000Z',
  },
  {
    id: 'class-naha-net-k08',
    name: 'Kỹ thuật Phần cứng & Mạng LAN K08',
    courseTitle: 'Mạng Máy Tính Cơ Bản & Triển Khai Hệ Thống LAN/Wi-Fi',
    schedule: 'Thứ 3 - Thứ 5 - Thứ 7 • 18:30 - 20:30',
    location: 'Phòng Lab Hardware & Network — 11 Nguyễn Thái Học, TP.HCM',
    mode: 'Sắp diễn ra',
    studentCount: 14,
    teacherId: 'seed-teacher-khang',
    teacherName: 'Thầy Hoàng Khang (Network & System Admin)',
    createdAt: '2026-12-22T08:00:00.000Z',
  },
  {
    id: 'class-naha-dev-k15',
    name: 'Full-Stack Web & Python Thực Chiến K15',
    courseTitle: 'Thiết Kế & Lập Trình Website Full-Stack Từ Zero Đến Deploy',
    schedule: 'Thứ 7 - Chủ nhật • 09:00 - 11:30',
    location: 'Phòng Zoom #01 (Trực tuyến) + Lab NAHA',
    mode: 'Trực tuyến (Zoom)',
    studentCount: 20,
    teacherId: 'seed-teacher-ha',
    teacherName: 'Thầy Minh Hà (NAHA Tech Lead)',
    createdAt: '2026-12-24T08:00:00.000Z',
  },
];

export const SEED_ASSIGNMENTS = [
  {
    id: 'assign-mos-excel-dashboard',
    title: 'Thực hành Excel MOS — Xây dựng bảng doanh thu với SUMIFS, XLOOKUP & PivotTable',
    type: 'Bài tập',
    duration: '40 phút',
    deadline: '2027-01-05',
    classId: 'class-naha-mos-k12',
    className: 'Tin học Văn phòng & MOS K12',
    description:
      'Trình bày các công thức Excel đã dùng (XLOOKUP, SUMIFS, IFERROR) để tổng hợp doanh số theo chi nhánh và nêu cách tạo PivotChart tự động cập nhật.',
    teacherId: 'seed-teacher-ha',
    teacherName: 'Thầy Minh Hà',
    createdAt: '2026-12-25T09:00:00.000Z',
  },
  {
    id: 'assign-network-subnetting',
    title: 'Lab Mạng LAN — Quy hoạch dải IP 192.168.10.0/24 cho 4 phòng ban & Cấu hình VLAN',
    type: 'Tự luận',
    duration: '45 phút',
    deadline: '2027-01-08',
    classId: 'ALL',
    className: 'Tất cả các lớp',
    description:
      'Chia mạng con (Subnetting) cho 4 phòng ban (Kế toán, Kinh doanh, Kỹ thuật, Wi-Fi Khách), ghi rõ Network ID, Subnet Mask, Default Gateway và dải DHCP cho từng VLAN.',
    teacherId: 'seed-teacher-khang',
    teacherName: 'Thầy Hoàng Khang',
    createdAt: '2026-12-26T08:30:00.000Z',
  },
  {
    id: 'assign-python-api-pitch',
    title: 'Thực hành Bảo vệ Mini Project (Ghi âm 2 phút): Giới thiệu kiến trúc App Python / Web',
    type: 'Thực hành',
    duration: '20 phút',
    deadline: '2027-01-12',
    classId: 'ALL',
    className: 'Tất cả các lớp',
    description:
      'Ghi âm phần trình bày ngắn tối đa 2 phút mô tả bài toán, cấu trúc thư mục/CSDL và tính năng chính của đồ án Python hoặc Website Full-Stack bạn đang xây dựng.',
    teacherId: 'seed-teacher-ha',
    teacherName: 'Thầy Minh Hà',
    createdAt: '2026-12-27T07:00:00.000Z',
  },
];

export const SEED_EXAMS = [
  {
    id: 'exam-naha-it-foundation',
    title: 'Bài Thi Thử Trắc Nghiệm Tổng Hợp: Tin Học, Phần Cứng, Mạng & Lập Trình',
    description:
      'Gồm 5 câu hỏi thực tế phủ đủ 4 mảng đào tạo tại NAHA EDU (Excel MOS, Phần cứng PC, Mạng TCP/IP, Python và Web Full-Stack). Thời gian làm bài 05:00 phút, chấm điểm và giải thích đáp án tức thì.',
    durationSeconds: 300,
    classId: 'ALL',
    className: 'Tất cả các lớp',
    teacherId: 'seed-teacher-ha',
    teacherName: 'Thầy Minh Hà (NAHA Tech Lead)',
    createdAt: '2026-12-26T10:00:00.000Z',
    questions: [
      {
        id: 1,
        question: 'Trong Microsoft Excel, hàm nào sau đây dùng để tính tổng các ô thỏa mãn NHIỀU điều kiện cùng lúc?',
        options: ['SUMIF', 'SUMIFS', 'COUNTIF', 'VLOOKUP'],
        correct: 1,
        explanation:
          'SUMIFS cho phép tính tổng theo nhiều cặp điều kiện (ví dụ vừa lọc theo Chi nhánh vừa lọc theo Tháng), trong khi SUMIF chỉ hỗ trợ 1 điều kiện.',
      },
      {
        id: 2,
        question: 'Khi cài đặt Windows 11 chuẩn UEFI trên ổ cứng SSD mới dung lượng 1TB, chuẩn bảng phân vùng nào được khuyến nghị?',
        options: ['MBR', 'FAT16', 'GPT', 'EXT2'],
        correct: 2,
        explanation:
          'Chuẩn UEFI kết hợp với bảng phân vùng GPT (GUID Partition Table) hỗ trợ ổ đĩa trên 2TB, khởi động nhanh và bật được Secure Boot theo yêu cầu Windows 11.',
      },
      {
        id: 3,
        question: 'Trong mạng máy tính, dịch vụ nào chịu trách nhiệm tự động cấp phát địa chỉ IP cho các thiết bị trong mạng LAN/Wi-Fi?',
        options: ['DNS', 'HTTP', 'DHCP', 'SMTP'],
        correct: 2,
        explanation:
          'DHCP (Dynamic Host Configuration Protocol) tự động cấp phát IP, Subnet Mask, Default Gateway và DNS cho máy khách khi kết nối vào mạng.',
      },
      {
        id: 4,
        question: 'Trong ngôn ngữ lập trình Python, kết quả của biểu thức len([10, 20, 30, 40]) là bao nhiêu?',
        options: ['3', '4', '40', '100'],
        correct: 1,
        explanation:
          'Hàm tích hợp sẵn len() trả về số lượng phần tử có trong danh sách (list). Danh sách trên có 4 phần tử nên kết quả là 4.',
      },
      {
        id: 5,
        question: 'Trong kiến trúc REST API của Website Full-Stack, phương thức HTTP nào chuẩn nhất dùng để TẠO MỚI một bản ghi dữ liệu?',
        options: ['GET', 'POST', 'DELETE', 'HEAD'],
        correct: 1,
        explanation:
          'GET dùng để đọc dữ liệu, POST dùng để tạo mới tài nguyên trên server, PATCH/PUT dùng để cập nhật và DELETE dùng để xóa.',
      },
    ],
  },
];

export const SEED_SUBMISSIONS = [
  {
    id: 'sub-naha-101',
    ownerId: 'seed-student-minh-tuan',
    studentName: 'Nguyễn Minh Tuấn',
    assignmentId: 'assign-mos-excel-dashboard',
    assignmentTitle: 'Thực hành Excel MOS — Xây dựng bảng doanh thu với SUMIFS, XLOOKUP & PivotTable',
    content:
      'Em đã hoàn thiện file báo cáo: dùng XLOOKUP để tra cứu đơn giá từ Sheet DanhMuc, dùng SUMIFS tổng hợp doanh thu theo từng tháng & nhân viên, đồng thời tạo PivotTable + Slicer lọc trực quan theo khu vực.',
    status: 'pending',
    score: '',
    feedback: '',
    gradedBy: '',
    submittedAt: '2026-12-27T09:15:00.000Z',
    gradedAt: '',
  },
  {
    id: 'sub-naha-102',
    ownerId: 'seed-student-hoang-khoa',
    studentName: 'Trần Hoàng Khoa',
    assignmentId: 'assign-network-subnetting',
    assignmentTitle: 'Lab Mạng LAN — Quy hoạch dải IP 192.168.10.0/24 cho 4 phòng ban & Cấu hình VLAN',
    content:
      'Chia 192.168.10.0/24 thành 4 subnet /26 (Subnet Mask 255.255.255.192, mỗi subnet 62 host khả dụng):\n• VLAN 10 Kế toán: 192.168.10.0/26 (GW .1)\n• VLAN 20 Kinh doanh: 192.168.10.64/26 (GW .65)\n• VLAN 30 Kỹ thuật: 192.168.10.128/26 (GW .129)\n• VLAN 40 Wi-Fi Khách: 192.168.10.192/26 (GW .193, bật Client Isolation).',
    status: 'pending',
    score: '',
    feedback: '',
    gradedBy: '',
    submittedAt: '2026-12-27T10:30:00.000Z',
    gradedAt: '',
  },
  {
    id: 'sub-naha-103',
    ownerId: 'seed-student-ngoc-lan',
    studentName: 'Lê Ngọc Lan',
    assignmentId: 'assign-python-api-pitch',
    assignmentTitle: 'Thực hành Bảo vệ Mini Project (Ghi âm 2 phút): Giới thiệu kiến trúc App Python / Web',
    content:
      'Em xây dựng công cụ Python tự động đọc 50 file báo cáo Excel cuối tháng, làm sạch dữ liệu bằng Pandas và xuất báo cáo tổng hợp gửi email tự động. Mã nguồn đã đẩy lên GitHub và viết đủ README.',
    status: 'graded',
    score: '9.5',
    feedback:
      'Tư duy thiết kế sạch sẽ, giải quyết đúng bài toán thực tế doanh nghiệp. Em bổ sung thêm xử lý ngoại lệ khi file Excel bị thiếu cột nữa là hoàn hảo!',
    gradedBy: 'Thầy Minh Hà',
    submittedAt: '2026-12-26T16:40:00.000Z',
    gradedAt: '2026-12-26T19:00:00.000Z',
  },
];

export const SEED_CONSULTATIONS = [
  {
    id: 'consult-naha-1',
    name: 'Phạm Quốc Đạt',
    phone: '0901234567',
    email: 'quocdat.pham@example.com',
    course: 'Thiết Kế & Lập Trình Website Full-Stack Từ Zero Đến Deploy',
    status: 'Mới',
    createdAt: '2026-12-28T04:20:00.000Z',
    updatedAt: '2026-12-28T04:20:00.000Z',
  },
  {
    id: 'consult-naha-2',
    name: 'Võ Thảo Vy',
    phone: '0987654321',
    email: 'thaovy.vo@example.com',
    course: 'Luyện Thi Chứng Chỉ Quốc Tế MOS (Word / Excel / PowerPoint)',
    status: 'Đã liên hệ',
    createdAt: '2026-12-27T08:05:00.000Z',
    updatedAt: '2026-12-27T10:15:00.000Z',
  },
];

export const PRONUNCIATION_SENTENCES = [
  {
    id: 'it-term-1',
    level: 'Cơ bản (Tin học & Phần cứng)',
    text: 'Central Processing Unit and Random Access Memory',
    meaning: 'Bộ xử lý trung tâm (CPU) và Bộ nhớ truy cập ngẫu nhiên (RAM)',
    tip: 'Đọc rõ trọng âm "PRO-cessing", "MEM-o-ry" và âm cuối /t/ trong "Unit".',
  },
  {
    id: 'it-term-2',
    level: 'Cơ bản (Tin học & Phần cứng)',
    text: 'Solid State Drive improves Windows startup speed significantly',
    meaning: 'Ổ cứng thể rắn SSD cải thiện đáng kể tốc độ khởi động Windows',
    tip: 'Phát âm rõ cụm /dr/ trong "Drive" và trọng âm "sig-NIF-i-cant-ly".',
  },
  {
    id: 'it-term-3',
    level: 'Cơ bản (Tin học & Phần cứng)',
    text: 'Always create a clean backup before formatting the partition',
    meaning: 'Luôn tạo bản sao lưu sạch trước khi định dạng phân vùng ổ đĩa',
    tip: 'Nhấn mạnh "BACK-up", "FOR-matting" và âm /ʃn/ ở "par-TI-tion".',
  },
  {
    id: 'it-term-4',
    level: 'Cơ bản (Tin học & Phần cứng)',
    text: 'Use Pivot Tables and formulas to automate monthly reports',
    meaning: 'Dùng PivotTable và công thức để tự động hóa báo cáo hàng tháng',
    tip: 'Đọc rõ "PIV-ot", "AU-to-mate" và âm cuối /s/ trong "reports".',
  },
  {
    id: 'it-term-5',
    level: 'Trung cấp (Mạng & Quản trị)',
    text: 'Dynamic Host Configuration Protocol assigns local IP addresses',
    meaning: 'Giao thức DHCP tự động cấp phát địa chỉ IP trong mạng nội bộ',
    tip: 'Chú ý trọng âm "dy-NAM-ic", "con-fig-u-RA-tion" và "PRO-to-col".',
  },
  {
    id: 'it-term-6',
    level: 'Trung cấp (Mạng & Quản trị)',
    text: 'Configure VLAN segmentation and firewall rules to protect the server',
    meaning: 'Cấu hình phân tách VLAN và quy tắc tường lửa để bảo vệ máy chủ',
    tip: 'Đọc rõ "con-FIG-ure", "seg-men-TA-tion" và "FIRE-wall".',
  },
  {
    id: 'it-term-7',
    level: 'Trung cấp (Mạng & Quản trị)',
    text: 'Active Directory manages user accounts and security policies',
    meaning: 'Active Directory quản lý tài khoản người dùng và chính sách bảo mật',
    tip: 'Nhấn đúng trọng âm "di-REC-to-ry", "se-CU-ri-ty" và "POL-i-cies".',
  },
  {
    id: 'it-term-8',
    level: 'Trung cấp (Mạng & Quản trị)',
    text: 'Monitor network bandwidth and analyze system logs every day',
    meaning: 'Giám sát băng thông mạng và phân tích nhật ký hệ thống mỗi ngày',
    tip: 'Đọc rõ "BAND-width", "AN-a-lyze" và âm cuối /z/ ở "logs".',
  },
  {
    id: 'it-term-9',
    level: 'Nâng cao (Lập trình & Full-Stack)',
    text: 'Object Oriented Programming makes software easier to maintain',
    meaning: 'Lập trình hướng đối tượng giúp phần mềm dễ bảo trì hơn',
    tip: 'Nhấn rõ "OB-ject", "OR-i-en-ted" và "main-TAIN".',
  },
  {
    id: 'it-term-10',
    level: 'Nâng cao (Lập trình & Full-Stack)',
    text: 'Design secure REST APIs with token based authentication',
    meaning: 'Thiết kế REST API bảo mật với cơ chế xác thực dựa trên token',
    tip: 'Phát âm rõ "se-CURE" và trọng âm "au-then-ti-CA-tion".',
  },
  {
    id: 'it-term-11',
    level: 'Nâng cao (Lập trình & Full-Stack)',
    text: 'Deploy scalable full stack web applications to Google Cloud Run',
    meaning: 'Triển khai ứng dụng web full-stack có khả năng mở rộng lên Google Cloud Run',
    tip: 'Đọc rõ "de-PLOY", "SCAL-a-ble" và "ap-pli-CA-tions".',
  },
  {
    id: 'it-term-12',
    level: 'Nâng cao (Lập trình & Full-Stack)',
    text: 'Write clean modular Python code and push updates to GitHub',
    meaning: 'Viết mã Python sạch theo mô-đun và đẩy cập nhật lên GitHub',
    tip: 'Chú ý "MOD-u-lar", "PY-thon" và bật rõ âm /ʃ/ trong "push".',
  },
];

export const SEED_HONOR_STUDENTS = [
  {
    id: 'honor-naha-1',
    name: 'Nguyễn Minh Tuấn',
    avatarUrl: '/avatars/avatar-1.svg',
    className: 'Tin học Văn phòng & MOS K12',
    courseTitle: 'Luyện Thi Chứng Chỉ Quốc Tế MOS (Word / Excel / PowerPoint)',
    score: '980 / 1000',
    rank: 1,
    achievement: 'Đạt chứng chỉ MOS Excel & Word Expert xuất sắc trong 1 lần thi',
    order: 1,
  },
  {
    id: 'honor-naha-2',
    name: 'Trần Hoàng Khoa',
    avatarUrl: '/avatars/avatar-2.svg',
    className: 'Kỹ thuật Phần cứng & Mạng LAN K08',
    courseTitle: 'Quản Trị Mạng & Bảo Mật Hệ Thống Cho Doanh Nghiệp',
    score: '9.6 / 10',
    rank: 2,
    achievement: 'Hoàn thiện bài Lab triển khai hệ thống LAN + VLAN + VPN doanh nghiệp',
    order: 2,
  },
  {
    id: 'honor-naha-3',
    name: 'Lê Ngọc Lan',
    avatarUrl: '/avatars/avatar-3.svg',
    className: 'Full-Stack Web & Python Thực Chiến K15',
    courseTitle: 'Lập Trình Python Từ Cơ Bản Đến Ứng Dụng Thực Tế',
    score: '9.5 / 10',
    rank: 3,
    achievement: 'Đồ án Python tự động hóa báo cáo Excel cho doanh nghiệp xuất sắc nhất tháng',
    order: 3,
  },
  {
    id: 'honor-naha-4',
    name: 'Phạm Quốc Đạt',
    avatarUrl: '/avatars/avatar-4.svg',
    className: 'Full-Stack Web & Python Thực Chiến K15',
    courseTitle: 'Thiết Kế & Lập Trình Website Full-Stack Từ Zero Đến Deploy',
    score: '9.3 / 10',
    rank: 4,
    achievement: 'Triển khai thành công Web App bán hàng Full-Stack lên Cloud Run',
    order: 4,
  },
  {
    id: 'honor-naha-5',
    name: 'Võ Thảo Vy',
    avatarUrl: '/avatars/avatar-5.svg',
    className: 'Tin học Văn phòng & MOS K12',
    courseTitle: 'Tin Học Văn Phòng Thực Chiến: Word – Excel – PowerPoint',
    score: '9.2 / 10',
    rank: 5,
    achievement: 'Hoàn thành 100% bài tập Dashboard Excel & PowerPoint đúng hạn',
    order: 5,
  },
  {
    id: 'honor-naha-6',
    name: 'Đặng Bảo An',
    avatarUrl: '/avatars/avatar-6.svg',
    className: 'Kỹ thuật Phần cứng & Mạng LAN K08',
    courseTitle: 'Kỹ Thuật Viên Máy Tính: Lắp Ráp, Cài Đặt & Xử Lý Sự Cố Phần Cứng',
    score: '9.0 / 10',
    rank: 6,
    achievement: 'Lắp ráp hoàn chỉnh PC Workstation & xử lý chuẩn 10/10 tình huống Lab phần cứng',
    order: 6,
  },
];

export const SEED_LESSON_PLANS = [
  {
    id: 'lesson-naha-1',
    title: 'Buổi 4: Thiết kế Subnet LAN/VLAN & Chẩn đoán sự cố mạng thực tế',
    classId: 'class-naha-net-k08',
    className: 'Kỹ thuật Phần cứng & Mạng LAN K08',
    lessonDate: '2026-12-29',
    objectives:
      'Học viên nắm vững cách chia mạng con IPv4 (/24 → /26), cấu hình DHCP & VLAN cơ bản và sử dụng bộ lệnh ping/tracert/ipconfig xử lý sự cố mạng văn phòng.',
    content:
      '<p><strong>1. Khởi động & Kiểm tra kiến thức cũ (10p):</strong> Ôn nhanh mô hình TCP/IP và phân biệt lớp địa chỉ IP Private (10.x, 172.16.x, 192.168.x).</p><p><strong>2. Trọng tâm lý thuyết (25p):</strong> Nguyên tắc Subnetting nhanh không cần máy tính, Default Gateway và phân tách VLAN cho Wi-Fi nội bộ / Wi-Fi khách.</p><p><strong>3. Thực hành phòng Lab (45p):</strong> Bấm đầu cáp chuẩn T568B, cấu hình Router & Access Point, kiểm tra thông mạng giữa các phòng ban.</p><p><strong>4. Tổng kết & Giao bài tập LMS (10p):</strong> Giao bài Lab quy hoạch IP 192.168.10.0/24 trên cổng NAHA EDU.</p>',
    homeworkNote: 'Hoàn thành bài Lab Subnetting trên LMS edu.naha.com.vn trước ngày 08/01.',
    teacherId: 'seed-teacher-khang',
    teacherName: 'Thầy Hoàng Khang (Network & System Admin)',
    createdAt: '2026-12-28T08:00:00.000Z',
    updatedAt: '2026-12-28T08:00:00.000Z',
  },
];
