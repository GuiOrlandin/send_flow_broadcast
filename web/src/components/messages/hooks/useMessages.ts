import { useMemo } from "react";
import { mapMessage } from "../../../lib/mappers/mapMessage";
import { messagesQuery } from "../../../services/messages";
import { useAuth } from "../../../shared/auth";
import { useFirestoreCollection } from "../../../shared/hooks/useFirestoreCollection";
import type { MessageStatus } from "../../../shared/types";
import type { MessageStatusFilter } from "../types";

function toQueryStatus(
  filter: MessageStatusFilter,
): MessageStatus | undefined {
  if (filter === "all") {
    return undefined;
  }

  return filter;
}

export function useMessages(
  connectionId: string,
  statusFilter: MessageStatusFilter,
) {
  const { user } = useAuth();

  const query = useMemo(
    () =>
      messagesQuery(user!.uid, connectionId, toQueryStatus(statusFilter)),
    [user, connectionId, statusFilter],
  );

  return useFirestoreCollection(query, mapMessage);
}
