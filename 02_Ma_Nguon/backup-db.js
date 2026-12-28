/**
 * NAHA EDU (edu.naha.com.vn) — Script sao lưu toàn bộ dữ liệu Firestore (naha-edu-db) về máy Local
 * Đơn vị: NAHA Software Co.,Ltd
 *
 * Cách chạy trên máy cá nhân (Windows / macOS / Linux):
 *   1. Lần đầu tiên chạy:
 *        gcloud auth application-default login
 *      (Đăng nhập bằng tài khoản Google aitranminhha@gmail.com)
 *   2. Chạy sao lưu:
 *        node backup-db.js
 *      hoặc:
 *        npm run backup
 *
 * Kết quả: Toàn bộ dữ liệu sẽ được lưu thành file JSON trong:
 *   - Windows (Google Drive Desktop): G:\My Drive\edu.naha.com.vn\08_Backup\backups\
 *   - Các máy khác: ./backups/
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configPath = path.join(__dirname, 'firebase-applet-config.json');
const firebaseConfig = fs.existsSync(configPath)
  ? JSON.parse(fs.readFileSync(configPath, 'utf8'))
  : { projectId: 'formal-shift-44flp', firestoreDatabaseId: 'naha-edu-db' };

const DATABASE_ID = process.env.FIRESTORE_DATABASE_ID || firebaseConfig.firestoreDatabaseId || 'naha-edu-db';

const COLLECTIONS = [
  'users',
  'courses',
  'articles',
  'classes',
  'assignments',
  'exams',
  'examAttempts',
  'submissions',
  'submissionAudio',
  'pronunciationAttempts',
  'orders',
  'settings',
  'consultations',
  'honorStudents',
  'lessonPlans',
  'lessonFiles',
];

function resolveBackupDir() {
  if (process.platform === 'win32') {
    const candidates = [
      'G:\\My Drive\\edu.naha.com.vn\\08_Backup',
      'G:\\My Drive\\NAHA_EDU\\08_Backup',
    ];
    for (const root of candidates) {
      if (fs.existsSync(root)) {
        return path.join(root, 'backups');
      }
    }
  }
  return path.join(__dirname, 'backups');
}

async function main() {
  const app =
    getApps().length > 0
      ? getApps()[0]
      : initializeApp({
          projectId: process.env.GCP_PROJECT_ID || firebaseConfig.projectId,
        });

  const db = getFirestore(app, DATABASE_ID);

  console.log(`Đang kết nối Firestore [${firebaseConfig.projectId} / ${DATABASE_ID}]...`);

  const exportPayload = {
    projectId: firebaseConfig.projectId,
    databaseId: DATABASE_ID,
    site: 'edu.naha.com.vn',
    exportedAt: new Date().toISOString(),
    counts: {},
    collections: {},
  };

  let totalDocs = 0;

  for (const colName of COLLECTIONS) {
    const snap = await db.collection(colName).get();
    const rows = snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
    exportPayload.collections[colName] = rows;
    exportPayload.counts[colName] = rows.length;
    totalDocs += rows.length;
    console.log(`  - ${colName}: ${rows.length} bản ghi`);
  }

  const backupDir = resolveBackupDir();
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const outFile = path.join(backupDir, `naha-edu-db-backup-${stamp}.json`);
  fs.writeFileSync(outFile, JSON.stringify(exportPayload, null, 2), 'utf8');

  console.log(`\nHoàn tất! Đã sao lưu tổng cộng ${totalDocs} bản ghi vào:\n  ${outFile}`);
}

main().catch((err) => {
  console.error('\nLỗi khi sao lưu dữ liệu Firestore:', err?.message || err);
  console.error(
    '\nGợi ý: Nếu chưa đăng nhập quyền đọc từ máy cá nhân, vui lòng chạy lệnh sau 1 lần rồi chạy lại:\n' +
      '  gcloud auth application-default login\n'
  );
  process.exit(1);
});
