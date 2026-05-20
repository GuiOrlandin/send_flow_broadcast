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
} from 'firebase/firestore'
import { normalizePhone } from '../components/contacts/utils/normalizePhone'
import { db } from '../shared/firebase/config'

export function contactsQuery(userId: string, connectionId: string) {
  return query(
    collection(db, 'contacts'),
    where('userId', '==', userId),
    where('connectionId', '==', connectionId),
    orderBy('createdAt', 'desc'),
  )
}

export async function createContact(
  userId: string,
  connectionId: string,
  input: { name: string; phone: string },
) {
  return addDoc(collection(db, 'contacts'), {
    userId,
    connectionId,
    name: input.name.trim(),
    phone: normalizePhone(input.phone),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateContact(
  contactId: string,
  input: { name: string; phone: string },
) {
  return updateDoc(doc(db, 'contacts', contactId), {
    name: input.name.trim(),
    phone: normalizePhone(input.phone),
    updatedAt: serverTimestamp(),
  })
}

export async function deleteContact(contactId: string) {
  return deleteDoc(doc(db, 'contacts', contactId))
}
