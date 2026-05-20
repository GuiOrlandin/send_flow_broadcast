import type { Connection } from "../../../../shared/types";

export type DeleteConnectionDialogProps = {
  open: boolean;
  connection: Connection | null;
  onClose: () => void;
  onConfirm: (connectionId: string) => Promise<void>;
};
