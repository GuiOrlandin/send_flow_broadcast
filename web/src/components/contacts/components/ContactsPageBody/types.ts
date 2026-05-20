import type { User } from "firebase/auth";
import type { ReactNode } from "react";
import type { Connection } from "../../../../shared/types";
import type { DialogState } from "../../types";

export type ContactsPageBodyProps = {
  connection: Connection;
  connectionId: string;
  user: User | null;
  dialog: DialogState;
  setDialog: (state: DialogState) => void;
  showSnackbar: (text: string) => void;
  SnackbarView: ReactNode;
};
