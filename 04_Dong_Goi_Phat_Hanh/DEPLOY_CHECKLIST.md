# Checklist Đóng gói & Triển khai Cloud Run — NAHA EDU (`edu.naha.com.vn`)

> Tài liệu dành cho quản trị viên kiểm tra trước khi deploy lên Google Cloud Run.  
> **Lưu ý cô lập**: Toàn bộ tài nguyên của NAHA EDU dùng database riêng `naha-edu-db` và service riêng `naha-edu-lms`, **không ảnh hưởng** tới các dự án đang chạy cùng GCP project (`formal-shift-44flp`).

## Bước 1: Kiểm tra trước khi phát hành
- [ ] Kiểm tra mã nguồn tại `02_Ma_Nguon/` (`npm run build` và `npm run lint:rules` thành công 0 lỗi).
- [ ] Kiểm tra `02_Ma_Nguon/firebase-applet-config.json` đã trỏ đúng `"firestoreDatabaseId": "naha-edu-db"`.
- [ ] Kiểm tra thông tin thương hiệu `NAHA EDU`, `edu.naha.com.vn`, `NAHA Software Co.,Ltd`, 4 nhóm khóa học và 9 khóa học mẫu.

## Bước 2: Khởi tạo Firestore Enterprise Database riêng (`naha-edu-db`)
```bash
gcloud firestore databases create \
  --database="naha-edu-db" \
  --location="asia-south1" \
  --type="firestore-native" \
  --edition="enterprise" \
  --free-tier-limited \
  --project="formal-shift-44flp" \
  --billing-project="formal-shift-44flp" \
  --quiet
```

## Bước 3: Phát hành Firestore Security Rules (`naha-edu-db`)
```bash
cd 02_Ma_Nguon
gcloud alpha firebase security-rules release "cloud.firestore/naha-edu-db" \
  --source=firestore.rules \
  --project="formal-shift-44flp" \
  --billing-project="formal-shift-44flp" \
  --quiet
```

## Bước 4: Build & Deploy lên Cloud Run (`naha-edu-lms`)
```bash
cd 02_Ma_Nguon
npm ci
npm run build
npm prune --omit=dev

CLOUDSDK_CORE_INTERACTIVE_UX_STYLE=OFF gcloud alpha run deploy naha-edu-lms \
  --project="formal-shift-44flp" \
  --billing-project="formal-shift-44flp" \
  --source . \
  --no-build \
  --base-image=nodejs22 \
  --run-upload \
  --region="asia-south1" \
  --allow-unauthenticated \
  --labels=managed-by=antigravity \
  --max=1 \
  --no-cpu-boost \
  --quiet
```

## Bước 5: Gắn tên miền & Cấu hình Firebase Auth Authorized Domains
1. **Gắn tên miền miễn phí `.cloud.run` (tuỳ chọn)** hoặc trỏ CNAME/Domain Mapping cho `edu.naha.com.vn` (DNS bản ghi `CNAME` hoặc `A/AAAA` theo hướng dẫn Cloud Run Domain Mapping / Cloudflare).
2. **Cập nhật danh sách Authorized Domains trên Firebase Auth**:
   - Đọc danh sách hiện có trước khi PATCH để **giữ nguyên 100%** các tên miền đang hoạt động (`localhost`, `formal-shift-44flp.firebaseapp.com`, các domain sản phẩm khác).
   - Bổ sung thêm: `edu.naha.com.vn`, URL `*.run.app` của `naha-edu-lms` (và `naha-edu.cloud.run` nếu gắn).

## Bước 6: Kiểm thử sau triển khai (Smoke Test)
- [ ] `GET https://edu.naha.com.vn/api/health` trả về `{ "status": "ok", "service": "naha-edu-lms", "site": "edu.naha.com.vn" }`.
- [ ] `GET https://edu.naha.com.vn/api/courses` trả về đúng 9 khóa học thuộc 4 nhóm.
- [ ] Đăng nhập Google bằng `aitranminhha@gmail.com` tự động vào **Cổng Quản trị (ADMIN)** và khởi tạo dữ liệu mẫu thành công.
- [ ] Kiểm tra luồng Học viên (xem khóa học, đặt VietQR, làm bài thi IT, luyện thuật ngữ IT AI Lab) và Giảng viên (chấm bài, soạn giáo án).
