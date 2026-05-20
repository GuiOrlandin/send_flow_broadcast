import type { ReactNode } from "react";
import type { AuthContextValue } from "../../../../shared/auth";
import type { Connection } from "../../../../shared/types";
import type { DialogState, MessageStatusFilter } from "../../types";

export type MessagesPageBodyProps = {
  connection: Connection;
  connectionId: string;
  user: AuthContextValue["user"];
  statusFilter: MessageStatusFilter;
  setStatusFilter: (filter: MessageStatusFilter) => void;
  dialog: DialogState;
  setDialog: (state: DialogState) => void;
  showSnackbar: (text: string) => void;
  SnackbarView: ReactNode;
};
