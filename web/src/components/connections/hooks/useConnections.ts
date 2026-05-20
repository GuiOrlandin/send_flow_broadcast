import { useMemo } from "react";
import { mapConnection } from "../../../lib/mappers/mapConnection";
import { connectionsQuery } from "../../../services/connections";
import { useAuth } from "../../../shared/auth";
import { useFirestoreCollection } from "../../../shared/hooks/useFirestoreCollection";

export function useConnections() {
  const { user } = useAuth();

  const query = useMemo(() => connectionsQuery(user!.uid), [user]);

  return useFirestoreCollection(query, mapConnection);
}
