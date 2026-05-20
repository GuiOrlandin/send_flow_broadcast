import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { db } from "../lib/admin";
import { findDueMessages, toSentPatch } from "../lib/messages";

export const processScheduledMessages = onSchedule(
  {
    schedule: "every 1 minutes",
    timeZone: "America/Sao_Paulo",
  },
  async () => {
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
      return;
    }

    const batch = db.batch();
    const patch = toSentPatch(() => FieldValue.serverTimestamp());

    for (const id of dueIds) {
      batch.update(db.collection("messages").doc(id), patch);
    }

    await batch.commit();
  },
);
