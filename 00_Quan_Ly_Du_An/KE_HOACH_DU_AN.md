# Kế hoạch Dự án — NAHA EDU (`edu.naha.com.vn`)

- **Tên dự án**: `edu.naha.com.vn` — Nền tảng Đào tạo & LMS NAHA EDU
- **Đơn vị chủ quản**: NAHA Software Co.,Ltd
- **Slogan**: *Học thực chiến – Làm chủ công nghệ*
- **Kho lưu trữ**: GitHub (`aitranminhha/edu.naha.com.vn`) + Google Drive (`edu.naha.com.vn`)

## Các giai đoạn triển khai
1. **Giai đoạn 1 (Hoàn thành)**: Khởi tạo dự án `edu.naha.com.vn`, tạo kho GitHub và 10 phân khu lưu trữ khoa học trên Google Drive.
2. **Giai đoạn 2 (Hoàn thành)**: Nhân bản kiến trúc LMS lõi, xây dựng nhận diện thương hiệu NAHA EDU (Logo SVG, favicon, bảng màu Navy `#0F172A`/`#1E3A8A` + Electric Blue `#2563EB` + Cyan `#06B6D4`, song ngữ `VI | EN`).
3. **Giai đoạn 3 (Hoàn thành)**: Cập nhật 4 nhóm chương trình đào tạo và 9 khóa học thực chiến (MOS, Phần cứng, Mạng, Lập trình), giữ nguyên 100% luồng LMS, Firebase Auth, Firestore Rules 5/5 và VietQR Checkout.
4. **Giai đoạn 4 (Hoàn thành)**: Kiểm thử `tsc --noEmit`, `vite build`, `eslint firestore.rules`, kiểm tra cú pháp Node.js và audit sạch toàn bộ metadata/URL sang `edu.naha.com.vn`.
5. **Giai đoạn 5 (Chờ phê duyệt deploy)**: Sau khi Ban quản trị kiểm tra danh sách file cập nhật, tiến hành tạo DB `naha-edu-db`, phát hành `firestore.rules`, deploy Cloud Run `naha-edu-lms` và gắn tên miền `edu.naha.com.vn`.
