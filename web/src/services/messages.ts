import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../shared/firebase/config";
import type { MessageStatus } from "../shared/types";

export type CreateMessageInput = {
  body: string;
  contactIds: string[];
  sendMode: "now" | "schedule";
  scheduledAt?: Date;
};

export type UpdateMessageInput = {
  body: string;
  contactIds: string[];
  scheduledAt: Date;
};

export function messagesQuery(
  userId: string,
  connectionId: string,
  status?: MessageStatus,
) {
  const constraints = [
    where("userId", "==", userId),
    where("connectionId", "==", connectionId),
  ];

  if (status) {
    constraints.push(where("status", "==", status));
  }

  return query(
    collection(db, "messages"),
    ...constraints,
    orderBy("createdAt", "desc"),
  );
}

export async function createMessage(
  userId: string,
  connectionId: string,
  input: CreateMessageInput,
) {
  const base = {
    userId,
    connectionId,
    contactIds: input.contactIds,
    body: input.body.trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.sendMode === "now") {
    return addDoc(collection(db, "messages"), {
      ...base,
      status: "sent",
      scheduledAt: null,
      sentAt: serverTimestamp(),
    });
  }

  return addDoc(collection(db, "messages"), {
    ...base,
    status: "scheduled",
    scheduledAt: Timestamp.fromDate(input.scheduledAt!),
    sentAt: null,
  });
}

export async function updateMessage(
  messageId: string,
  input: UpdateMessageInput,
) {
  return updateDoc(doc(db, "messages", messageId), {
    body: input.body.trim(),
    contactIds: input.contactIds,
    scheduledAt: Timestamp.fromDate(input.scheduledAt),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteMessage(messageId: string) {
  return deleteDoc(doc(db, "messages", messageId));
}
