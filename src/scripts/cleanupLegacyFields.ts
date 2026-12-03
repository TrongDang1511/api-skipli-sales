/**
 * ==============================================================================
 * DỰ ÁN: SKIPLI SALES INTERNAL CRM
 * FILE: backend/src/scripts/cleanupLegacyFields.ts
 * VAI TRÒ: Script bảo trì dọn sạch các trường legacy không còn dùng trong Firestore
 *          (salesPrefix trên users, assignedPrefix trên leads, authorPrefix trên lead_notes)
 * CÁCH CHẠY:
 *   - Xem trước (không sửa DB): npx ts-node src/scripts/cleanupLegacyFields.ts
 *   - Xóa thật trên DB:        npx ts-node src/scripts/cleanupLegacyFields.ts --apply
 * ==============================================================================
 */

import { FieldValue } from 'firebase-admin/firestore';
import { db } from '../config/firebase.config';

async function cleanupCollectionField(collectionName: string, fieldName: string, apply: boolean) {
  if (!db) {
    throw new Error('Firestore chưa được khởi tạo!');
  }

  const snap = await db.collection(collectionName).get();
  const targets = snap.docs.filter((doc) => doc.data()?.[fieldName] !== undefined);
  console.log(`[${collectionName}] Tìm thấy ${targets.length} document còn trường cũ '${fieldName}'.`);

  if (!apply || targets.length === 0) return;

  const batchSize = 400;
  for (let i = 0; i < targets.length; i += batchSize) {
    const batch = db.batch();
    targets.slice(i, i + batchSize).forEach((doc) => {
      batch.update(doc.ref, { [fieldName]: FieldValue.delete() });
    });
    await batch.commit();
  }

  console.log(`[${collectionName}] Đã xóa sạch '${fieldName}' trên ${targets.length} document!`);
}

async function main() {
  const apply = process.argv.includes('--apply');
  console.log(
    apply
      ? '🚀 BẮT ĐẦU DỌN SẠCH TRƯỜNG CŨ TRONG FIRESTORE (--apply)...'
      : '👀 ĐANG CHẠY CHẾ ĐỘ XEM TRƯỚC (--dry-run). Thêm --apply để xóa thật.'
  );

  await cleanupCollectionField('users', 'salesPrefix', apply);
  await cleanupCollectionField('leads', 'assignedPrefix', apply);
  await cleanupCollectionField('lead_notes', 'authorPrefix', apply);

  console.log('✅ Hoàn tất kiểm tra/dọn dẹp legacy fields.');
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Lỗi khi dọn dẹp:', err);
  process.exit(1);
});
