import { useState } from "react";
import { useAuth } from "../../shared/auth";
import { useSnackbar } from "../../shared/hooks/useSnackbar";
import { ConnectionScopedPage } from "../ui/ConnectionScopedPage";
import { ContactsPageBody } from "./components/ContactsPageBody";
import type { DialogState } from "./types";

export function Contacts() {
  const { user } = useAuth();
  const [dialog, setDialog] = useState<DialogState>({ type: "closed" });
  const { showSnackbar, SnackbarView } = useSnackbar();

  return (
    <ConnectionScopedPage activeTab="contacts">
      {({ connection, connectionId }) => (
        <ContactsPageBody
          connection={connection}
          connectionId={connectionId}
          user={user}
          dialog={dialog}
          setDialog={setDialog}
          showSnackbar={showSnackbar}
          SnackbarView={SnackbarView}
        />
      )}
    </ConnectionScopedPage>
  );
}
