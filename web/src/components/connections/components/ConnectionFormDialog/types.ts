import type { Connection } from "../../../../shared/types";
import type { ConnectionFormValues } from "../../schemas/connectionSchema";

export type ConnectionFormDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  connection?: Connection | null;
  onClose: () => void;
  onSubmit: (values: ConnectionFormValues) => Promise<void>;
};
