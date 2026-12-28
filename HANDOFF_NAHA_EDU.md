# HANDOFF — Dự án NAHA EDU (`edu.naha.com.vn`)

> Tài liệu bàn giao ngắn gọn để tiếp tục ngay bước **Triển khai lên Google Cloud Run** trong một cuộc trò chuyện mới thuộc dự án **`edu.naha.com.vn`**.

## 1. Thông tin dự án & Tài nguyên đã hoàn tất
- **Thương hiệu**: `NAHA EDU` — *Học thực chiến – Làm chủ công nghệ*
- **Đơn vị chủ quản**: `NAHA Software Co.,Ltd` (Hotline `0877 952 666`, Email `edu@naha.com.vn`, Địa chỉ `11 Nguyễn Thái Học, P. Tam Thắng, TP.HCM`)
- **Tên miền mục tiêu**: `https://edu.naha.com.vn` (Cloud Run service: `naha-edu-lms`)
- **Admin mặc định**: `aitranminhha@gmail.com`
- **GitHub Repo**: `https://github.com/aitranminhha/edu.naha.com.vn` (nhánh `main`, đã push đầy đủ)
- **Google Drive gốc**: `https://drive.google.com/drive/folders/1F6rBtXXEoKmb5hoHMZib7ms5e8OO-rij` (`ID: 1F6rBtXXEoKmb5hoHMZib7ms5e8OO-rij`) gồm 10 thư mục chuẩn (`00_Quan_Ly_Du_An` -> `09_Tai_Lieu_Upload`) và 4 thư mục con khóa học.

## 2. Trạng thái hiện tại (Đã kiểm thử 100%)
- **Giao diện**: Bảng màu Công nghệ – Giáo dục Navy (`#0F172A` / `#1E3A8A`) + Electric Blue (`#2563EB`) + Cyan (`#06B6D4`) trên nền `slate-50`, song ngữ `VI | EN` với icon cờ SVG, logo & favicon vector mới.
- **4 nhóm khóa học & 9 khóa học mẫu** (trong `02_Ma_Nguon/seedData.js`):
  1. `Tin học văn phòng & Luyện thi MOS` (3 khóa)
  2. `Lắp ráp, cài đặt và sửa chữa cơ bản phần cứng máy tính` (2 khóa)
  3. `Khóa học mạng và quản trị mạng` (2 khóa)
  4. `Lập trình & Phát triển phần mềm` (2 khóa)
- **Kiểm thử đã vượt qua**:
  - `npm run build` (`tsc --noEmit && vite build`): 0 lỗi
  - `npm run lint:rules` (`eslint firestore.rules`): 0 lỗi (luật bảo mật server-authoritative 5/5)
  - `node --check` backend: 0 lỗi
  - Audit chuỗi cũ: 0 kết quả tồn dư

## 3. Việc tiếp theo cần làm khi mở cuộc trò chuyện mới trong dự án `edu.naha.com.vn`
Thực hiện trọn bộ các bước trong `04_Dong_Goi_Phat_Hanh/DEPLOY_CHECKLIST.md`:
1. Tạo Cloud Firestore Enterprise Database riêng **`naha-edu-db`** (project `formal-shift-44flp`, region `asia-south1`, `--free-tier-limited`).
2. Phát hành `02_Ma_Nguon/firestore.rules` lên `cloud.firestore/naha-edu-db`.
3. Build (`npm ci && npm run build && npm prune --omit=dev`) và deploy Cloud Run service **`naha-edu-lms`** trên `formal-shift-44flp` (`asia-south1`).
4. Cập nhật **Firebase Auth Authorized Domains** (nhớ đọc danh sách hiện có trước khi PATCH để giữ nguyên `deutsch-edu.cloud.run`, `ienglish-edu.cloud.run`, `localhost`...), thêm `edu.naha.com.vn`, URL `*.run.app` của `naha-edu-lms` (và tên miền `.cloud.run` nếu thầy muốn gắn thêm).
5. Kiểm thử trực tiếp `/api/health`, `/api/courses` (9 khóa học), đăng nhập Admin `aitranminhha@gmail.com` và các cổng LMS.

> **LƯU Ý CÔ LẬP TUYỆT ĐỐI**: Không chạm tới `deutsch-lms`, `deutsch-lms-db`, `deutsch-edu.cloud.run`, `ienglish-lms`, `ienglish-db`, `ienglish-edu.cloud.run`.
