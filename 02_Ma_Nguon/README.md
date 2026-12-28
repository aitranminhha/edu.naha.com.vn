# NAHA EDU — Nền tảng Đào tạo & LMS Công nghệ (`edu.naha.com.vn`)

> **Học thực chiến – Làm chủ công nghệ**  
> Đơn vị chủ quản: **NAHA Software Co.,Ltd**

- Website: **https://edu.naha.com.vn**
- Hotline: **0877 952 666**
- Email: `edu@naha.com.vn`
- Địa chỉ: 11 Nguyễn Thái Học, P. Tam Thắng, TP.HCM

## 4 Nhóm Chương trình Đào tạo
1. **Tin học văn phòng & Luyện thi MOS**
   - Làm Chủ Máy Tính Từ Số 0 (Cơ Bản & Kỹ Năng Số)
   - Tin Học Văn Phòng Thực Chiến: Word – Excel – PowerPoint
   - Luyện Thi Chứng Chỉ Quốc Tế MOS (Word / Excel / PowerPoint)
2. **Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính**
   - Kỹ Thuật Viên Máy Tính: Lắp Ráp, Cài Đặt & Xử Lý Sự Cố Phần Cứng
   - Cài Đặt Windows, Phần Mềm & Bảo Trì PC/Laptop Toàn Tập
3. **Khóa học mạng và quản trị mạng**
   - Mạng Máy Tính Cơ Bản & Triển Khai Hệ Thống LAN/Wi-Fi
   - Quản Trị Mạng & Bảo Mật Hệ Thống Cho Doanh Nghiệp
4. **Lập trình & Phát triển phần mềm**
   - Lập Trình Python Từ Cơ Bản Đến Ứng Dụng Thực Tế
   - Thiết Kế & Lập Trình Website Full-Stack Từ Zero Đến Deploy

## Công nghệ sử dụng
- **Frontend**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 (Bảng màu Công nghệ – Giáo dục: Xanh Navy `#0F172A`/`#1E3A8A` + Electric Blue `#2563EB` + Cyan `#06B6D4`, hỗ trợ song ngữ `VI | EN` với icon cờ SVG).
- **Backend**: Node.js 22 + Express 5 (`server.js`) — chấm bài kiểm tra trắc nghiệm trên server, phòng luyện thuật ngữ IT AI (`en-US`), nộp bài & thu âm thuyết trình Lab, đặt khóa học VietQR, quản trị LMS.
- **Cơ sở dữ liệu & Xác thực**: Firebase Auth (Google Sign-In) + Cloud Firestore Enterprise (`naha-edu-db`).
- **Triển khai**: Google Cloud Run (service `naha-edu-lms`, project `formal-shift-44flp`, region `asia-south1`).

## Cấu trúc mã nguồn (`02_Ma_Nguon/`)
```
server.js                 Backend Express API + phục vụ SPA dist/
seedData.js               Dữ liệu mẫu 4 nhóm khóa học (9 khóa), bài viết công nghệ, lớp học, bài tập Lab, đề kiểm tra IT, 12 câu thuật ngữ IT AI Lab, giáo án, bảng vinh danh
pronunciationScore.js     Bộ chấm thuật ngữ IT & Voice Lab (server-authoritative)
firestore.rules           Luật bảo mật Cloud Firestore Enterprise (server-authoritative)
firebase-blueprint.json   Lược đồ các collection Firestore của NAHA EDU
firebase-applet-config.json Cấu hình Firebase Web SDK (trỏ tới naha-edu-db)
.env.example              Biến môi trường mẫu cho edu.naha.com.vn
backup-db.js              Script sao lưu toàn bộ Firestore naha-edu-db ra JSON
src/
  App.tsx                 Điều hướng Public Portal / Student / Teacher / Admin
  types.ts                Định nghĩa kiểu dữ liệu TypeScript
  lib/i18n.tsx            Chuyển đổi ngôn ngữ Việt – Anh (VI | EN)
  lib/firebase.ts         Khởi tạo Firebase Auth & Firestore
  components/             NahaLogo, LanguageSwitcher, PublicPortal, StudentDashboard, TeacherDashboard, AdminDashboard, PronunciationLab, AuthGateModal, CheckoutModal, SpeakingRecorder, RichTextEditor
```

## Phân quyền hệ thống
- **ADMIN**: `aitranminhha@gmail.com` (tự động cấp quyền Admin khi đăng nhập lần đầu)
- **TEACHER**: Do Admin nâng cấp trong Cổng Quản trị
- **STUDENT**: Mặc định cho học viên mới đăng ký

## Chạy cục bộ & Kiểm thử
```bash
npm install
npm run build          # tsc --noEmit && vite build -> dist/
npm start              # node server.js (PORT mặc định 8080)
npm run lint:rules     # kiểm tra firestore.rules
npm run backup         # sao lưu naha-edu-db ra JSON
```

## Triển khai Cloud Run (Tham khảo)
Xem chi tiết từng bước trong `04_Dong_Goi_Phat_Hanh/DEPLOY_CHECKLIST.md`.
