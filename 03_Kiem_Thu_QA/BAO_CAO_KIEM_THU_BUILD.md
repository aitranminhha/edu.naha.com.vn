# Báo cáo Kiểm thử & Rà soát QA — NAHA EDU (`edu.naha.com.vn`)

## 1. Kết quả kiểm thử tự động
- **TypeScript & Vite Build (`npm run build`)**: Đạt (0 lỗi) — đã tạo `dist/index.html`, `dist/assets/index-*.css`, `dist/assets/index-*.js` trong 5.94s.
- **Kiểm tra luật bảo mật (`npm run lint:rules`)**: Đạt (0 lỗi ESLint trên `firestore.rules`, giữ nguyên bộ quy tắc server-authoritative đạt 5/5).
- **Kiểm tra cú pháp Backend (`node --check`)**: Đạt trên `server.js`, `seedData.js`, `pronunciationScore.js`, `backup-db.js`.

## 2. Kết quả đối chiếu dữ liệu & thương hiệu
- **Audit chuỗi dự án cũ (`rg`)**: 0 kết quả tồn dư trong toàn bộ thư mục `02_Ma_Nguon/`.
- **Kiểm tra 4 nhóm khóa học & 9 khóa học mẫu (`seedData.js`)**: Khớp 100% tiêu đề và phân nhóm:
  1. `Tin học văn phòng & Luyện thi MOS` (3 khóa)
  2. `Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính` (2 khóa)
  3. `Khóa học mạng và quản trị mạng` (2 khóa)
  4. `Lập trình & Phát triển phần mềm` (2 khóa)
- **Kiểm tra cô lập hạ tầng**:
  - `firebase-applet-config.json` trỏ riêng tới `naha-edu-db`.
  - `.env.example` và `server.js` cấu hình cho `edu.naha.com.vn` / `naha-edu-lms`.
  - Không thay đổi bất kỳ tệp nào thuộc các dự án khác.
