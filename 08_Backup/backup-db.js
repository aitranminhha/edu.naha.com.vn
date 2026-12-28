/**
 * NAHA EDU (edu.naha.com.vn) — Script sao lưu độc lập dữ liệu Firestore (naha-edu-db)
 * Đơn vị: NAHA Software Co.,Ltd
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ID = process.env.GCP_PROJECT_ID || 'formal-shift-44flp';
const DATABASE_ID = process.env.FIRESTORE_DATABASE_ID || 'naha-edu-db';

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
  const app = getApps().length > 0 ? getApps()[0] : initializeApp({ projectId: PROJECT_ID });
  const db = getFirestore(app, DATABASE_ID);
  console.log(`Đang kết nối Firestore [${PROJECT_ID} / ${DATABASE_ID}]...`);

  const exportPayload = {
    projectId: PROJECT_ID,
    databaseId: DATABASE_ID,
    site: 'edu.naha.com.vn',
    exportedAt: new Date().toISOString(),
    counts: {},
    collections: {},
  };

  let totalDocs = 0;
  for (const colName of COLLECTIONS) {
    const snap = await db.collection(colName).get();
    const rows = snap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
    exportPayload.collections[colName] = rows;
    exportPayload.counts[colName] = rows.length;
    totalDocs += rows.length;
    console.log(`  - ${colName}: ${rows.length} bản ghi`);
  }

  const backupDir = resolveBackupDir();
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const outFile = path.join(backupDir, `naha-edu-db-backup-${stamp}.json`);
  fs.writeFileSync(outFile, JSON.stringify(exportPayload, null, 2), 'utf8');
  console.log(`\nHoàn tất! Đã sao lưu tổng cộng ${totalDocs} bản ghi vào:\n  ${outFile}`);
}

main().catch((err) => {
  console.error('\nLỗi khi sao lưu dữ liệu Firestore:', err?.message || err);
  console.error('\nGợi ý: Chạy "gcloud auth application-default login" 1 lần trên máy cá nhân rồi chạy lại.');
  process.exit(1);
});
