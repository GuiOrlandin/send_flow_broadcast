import type { DocumentData } from "firebase/firestore";
import type { Message, MessageStatus } from "../../shared/types";
import { toDate } from "../firestore/toDate";

function toNullableDate(value: unknown): Date | null {
  if (value == null) {
    return null;
  }

  const date = toDate(value);
  return date.getTime() === 0 ? null : date;
}

function toStatus(value: unknown): MessageStatus {
  return value === "sent" ? "sent" : "scheduled";
}

export function mapMessage(id: string, data: DocumentData): Message {
  return {
    id,
    userId: String(data.userId ?? ""),
    connectionId: String(data.connectionId ?? ""),
    contactIds: Array.isArray(data.contactIds)
      ? data.contactIds.map(String)
      : [],
    body: String(data.body ?? ""),
    status: toStatus(data.status),
    scheduledAt: toNullableDate(data.scheduledAt),
    sentAt: toNullableDate(data.sentAt),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}
