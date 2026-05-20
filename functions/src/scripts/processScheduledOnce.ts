/**
 * Dispara manualmente a lógica de processScheduledMessages.
 * IRESTORE_EMULATOR_HOST=127.0.0.1:8080 npm run process-scheduled
 */
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { db } from "../lib/admin";
import { findDueMessages, toSentPatch } from "../lib/messages";

async function processScheduledOnce() {
  const now = Timestamp.now();
  const snapshot = await db
    .collection("messages")
    .where("status", "==", "scheduled")
    .where("scheduledAt", "<=", now)
    .limit(500)
    .get();

  const dueIds = findDueMessages(
    snapshot.docs.map((doc) => ({
      id: doc.id,
      scheduledAt: doc.get("scheduledAt") as Timestamp | null,
    })),
    now.toDate(),
  );

  if (dueIds.length === 0) {
    console.log("Nenhuma mensagem agendada vencida.");
    return;
  }

  const batch = db.batch();
  const patch = toSentPatch(() => FieldValue.serverTimestamp());

  for (const id of dueIds) {
    batch.update(db.collection("messages").doc(id), patch);
  }

  await batch.commit();
  console.log(`Marcadas como enviadas: ${dueIds.length} mensagem(ns).`);
}

processScheduledOnce().catch((error) => {
  console.error(error);
  process.exit(1);
});
