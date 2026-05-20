import { useMemo } from "react";
import { mapContact } from "../../../lib/mappers/mapContact";
import { contactsQuery } from "../../../services/contacts";
import { useAuth } from "../../../shared/auth";
import { useFirestoreCollection } from "../../../shared/hooks/useFirestoreCollection";

export function useContacts(connectionId: string) {
  const { user } = useAuth();

  const query = useMemo(
    () => contactsQuery(user!.uid, connectionId),
    [user, connectionId],
  );

  return useFirestoreCollection(query, mapContact);
}
