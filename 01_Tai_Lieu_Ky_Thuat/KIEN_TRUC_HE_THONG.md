# Kiến trúc Hệ thống — NAHA EDU (`edu.naha.com.vn`)

- **Nền tảng**: NAHA EDU — *Học thực chiến – Làm chủ công nghệ*
- **Đơn vị chủ quản**: NAHA Software Co.,Ltd
- **Cloud Project**: `formal-shift-44flp` (Region `asia-south1`)
- **Cloud Run Service**: `naha-edu-lms`
- **Firestore Enterprise Database**: `naha-edu-db` (độc lập hoàn toàn với các hệ thống khác)
- **Tên miền**: `edu.naha.com.vn` (và có thể gắn thêm `naha-edu.cloud.run`)

## 1. Kiến trúc tổng thể
- **Client SPA**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 (bảng màu `#0F172A` / `#1E3A8A` Navy + `#2563EB` Electric Blue + `#06B6D4` Cyan trên nền `slate-50`).
- **Song ngữ**: Context `src/lib/i18n.tsx` hỗ trợ chuyển đổi `VI | EN` với icon cờ SVG trong `LanguageSwitcher.tsx`.
- **Backend Server**: Express 5 (`02_Ma_Nguon/server.js`) chạy trên Node.js 22:
  - Phục vụ file tĩnh đã build từ `dist/` và SPA fallback.
  - Xác thực Bearer Firebase ID Token qua Firebase Admin SDK (`requireAuth`, `requireRole`).
  - Thực thi toàn bộ nghiệp vụ nhạy cảm phía server (server-authoritative): chấm bài thi trắc nghiệm IT, chấm luyện đọc thuật ngữ IT AI Lab, nộp bài Lab kèm ghi âm thuyết trình tối đa 2 phút, tạo đơn chuyển khoản VietQR (`NHxxxxxx`), nâng cấp vai trò, quản trị danh mục khóa học và thanh toán.
- **Database**: Cloud Firestore Enterprise (`naha-edu-db`) với 14 collections:
  - Công khai đọc: `courses`, `articles`, `honorStudents`, `paymentSettings`
  - Hệ thống LMS (cần đăng nhập): `users`, `classes`, `assignments`, `exams`, `examAttempts`, `submissions`, `submissionAudio` (server-only), `pronunciationAttempts`, `lessonPlans`, `orders`, `consultations`.

## 2. Bảo mật (`firestore.rules`)
- Kiểm soát quyền truy cập theo mô hình **server-authoritative** (đạt chuẩn 5/5):
  - Không cho phép client tự ghi đè `role` trong `users/{uid}`.
  - Không cho phép client tự sửa điểm thi (`examAttempts`), trạng thái thanh toán (`orders`), hay đọc ghi âm của học viên khác (`submissionAudio`).
  - Kiểm tra chặt chẽ `ownerId`, giới hạn kích thước trường dữ liệu và hợp lệ định dạng.

## 3. Luồng chức năng chính
1. **Public Portal (`PublicPortal.tsx`)**: Giới thiệu thương hiệu NAHA EDU, 4 khối lộ trình, bộ lọc 4 nhóm khóa học + 9 khóa mẫu, modal chi tiết khóa học (tóm tắt + syllabus), giỏ thanh toán VietQR (`CheckoutModal.tsx`), form đăng ký tư vấn, bảng vinh danh học viên, blog công nghệ, tìm kiếm toàn trang.
2. **Cổng Học viên (`StudentDashboard.tsx`)**: Tổng quan tiến độ, Lớp học của tôi, Bài tập Lab (hỗ trợ nộp văn bản + ghi âm thuyết trình), Kiểm tra trắc nghiệm IT bấm giờ, Thuật ngữ IT AI Lab (`PronunciationLab.tsx`, Web Speech API `en-US`), Đơn hàng & Học phí.
3. **Cổng Giảng viên (`TeacherDashboard.tsx`)**: Quản lý lớp học, Giao bài & Chấm bài Lab (nghe trực tiếp audio thuyết trình của học viên), Ngân hàng đề kiểm tra IT, Soạn giáo án rich-text (`RichTextEditor.tsx`).
4. **Cổng Quản trị (`AdminDashboard.tsx`)**: Tổng quan doanh thu/học viên, Quản lý 4 nhóm khóa học, Quản lý bài viết công nghệ, Duyệt đơn hàng VietQR & cấu hình tài khoản ngân hàng, Xử lý yêu cầu tư vấn, Phân quyền người dùng (`STUDENT` / `TEACHER` / `ADMIN`).
