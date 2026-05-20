import {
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

export function connectionsQuery(userId: string) {
  return query(
    collection(db, "connections"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
  );
}

export async function createConnection(userId: string, name: string) {
  return addDoc(collection(db, "connections"), {
    userId,
    name: name.trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateConnection(connectionId: string, name: string) {
  return updateDoc(doc(db, "connections", connectionId), {
    name: name.trim(),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteConnection(connectionId: string) {
  return deleteDoc(doc(db, "connections", connectionId));
}
