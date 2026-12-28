# Hướng dẫn Sao lưu Dữ liệu Firestore — NAHA EDU (`naha-edu-db`)

Thư mục này chứa công cụ xuất toàn bộ 14 collections của Cloud Firestore Enterprise (`naha-edu-db`) ra tệp JSON để lưu trữ định kỳ trên máy tính và đồng bộ Google Drive (`edu.naha.com.vn/08_Backup/backups/`).

## Chạy sao lưu thủ công
```bash
cd 02_Ma_Nguon
npm run backup
```
Hoặc chỉ định thư mục xuất tuỳ chọn:
```bash
BACKUP_DIR="G:\My Drive\edu.naha.com.vn\08_Backup\backups" node 08_Backup/backup-db.js
```

## Các collection được sao lưu
- `users`, `courses`, `articles`, `classes`, `assignments`, `exams`, `examAttempts`
- `submissions`, `submissionAudio`, `pronunciationAttempts`, `orders`, `paymentSettings`, `consultations`, `honorStudents`, `lessonPlans`

## Quy ước đặt tên tệp
`naha-edu-backup-YYYY-MM-DD_HH-mm-ss.json`
