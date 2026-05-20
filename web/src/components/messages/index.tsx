import { useState } from "react";
import { useAuth } from "../../shared/auth";
import { useSnackbar } from "../../shared/hooks/useSnackbar";
import { ConnectionScopedPage } from "../ui/ConnectionScopedPage";
import { MessagesPageBody } from "./components/MessagesPageBody";
import type { DialogState, MessageStatusFilter } from "./types";

export function Messages() {
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState<MessageStatusFilter>("all");
  const [dialog, setDialog] = useState<DialogState>({ type: "closed" });
  const { showSnackbar, SnackbarView } = useSnackbar();

  return (
    <ConnectionScopedPage activeTab="messages">
      {({ connection, connectionId }) => (
        <MessagesPageBody
          connection={connection}
          connectionId={connectionId}
          user={user}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          dialog={dialog}
          setDialog={setDialog}
          showSnackbar={showSnackbar}
          SnackbarView={SnackbarView}
        />
      )}
    </ConnectionScopedPage>
  );
}
