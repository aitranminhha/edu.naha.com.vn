# NAHA EDU — Nền tảng Đào tạo Công nghệ & LMS (`edu.naha.com.vn`)

> **Học thực chiến – Làm chủ công nghệ**  
> Đơn vị chủ quản: **NAHA Software Co.,Ltd**

- **Tên miền mục tiêu**: `https://edu.naha.com.vn` (Cloud Run service: `naha-edu-lms`)
- **Kho mã nguồn GitHub**: https://github.com/aitranminhha/edu.naha.com.vn
- **Thư mục Google Drive**: `edu.naha.com.vn`
- **Hotline**: `0877 952 666` | **Email**: `edu@naha.com.vn`
- **Địa chỉ**: 11 Nguyễn Thái Học, P. Tam Thắng, TP.HCM

## Cấu trúc thư mục dự án (đồng bộ GitHub & Google Drive)

| Thư mục | Mục đích lưu trữ |
|---|---|
| `00_Quan_Ly_Du_An/` | Kế hoạch dự án, lộ trình, biên bản, quản lý tiến độ |
| `01_Tai_Lieu_Ky_Thuat/` | Kiến trúc hệ thống, mô hình dữ liệu Firestore, quy chuẩn bảo mật |
| `02_Ma_Nguon/` | Mã nguồn ứng dụng Full-Stack (React 19 + Vite 6 + Tailwind v4 + Express 5 + Firestore) |
| `03_Kiem_Thu_QA/` | Kịch bản kiểm thử, báo cáo build, audit bảo mật Firestore Rules |
| `04_Dong_Goi_Phat_Hanh/` | Checklist triển khai Cloud Run, cấu hình tên miền `edu.naha.com.vn` & Firebase Auth |
| `05_Thiet_Ke_UI_UX/` | Bộ nhận diện thương hiệu (Logo SVG, bảng màu Navy `#0F172A` – Electric Blue `#2563EB` – Cyan `#06B6D4`) |
| `06_Noi_Dung_Khoa_Hoc/` | Giáo trình & đề cương 4 nhóm khóa học (MOS, Phần cứng, Mạng, Lập trình) |
| `07_Huong_Dan_Van_Hanh/` | Tài liệu Word hướng dẫn vận hành cho Admin, Giảng viên và Học viên |
| `08_Backup/` | Script sao lưu tự động Cloud Firestore `naha-edu-db` và thư mục `backups/` |
| `09_Tai_Lieu_Upload/` | Học liệu, đề thi mẫu, slide bài giảng và tài nguyên tải lên |

## 4 Nhóm chương trình đào tạo cốt lõi (9 khóa học)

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
