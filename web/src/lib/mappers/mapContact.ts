import type { DocumentData } from "firebase/firestore";
import type { Contact } from "../../shared/types";
import { toDate } from "../firestore/toDate";

export function mapContact(id: string, data: DocumentData): Contact {
  return {
    id,
    userId: String(data.userId ?? ""),
    connectionId: String(data.connectionId ?? ""),
    name: String(data.name ?? ""),
    phone: String(data.phone ?? ""),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}
