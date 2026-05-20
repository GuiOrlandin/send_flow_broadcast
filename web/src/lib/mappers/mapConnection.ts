import type { DocumentData } from "firebase/firestore";
import type { Connection } from "../../shared/types";
import { toDate } from "../firestore/toDate";

export function mapConnection(id: string, data: DocumentData): Connection {
  return {
    id,
    userId: String(data.userId ?? ""),
    name: String(data.name ?? ""),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}
