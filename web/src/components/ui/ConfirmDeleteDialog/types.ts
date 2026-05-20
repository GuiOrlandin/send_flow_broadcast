import type { ReactNode } from "react";

export type ConfirmDeleteDialogProps = {
  open: boolean;
  title: string;
  description: ReactNode;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  confirmDisabled?: boolean;
  errorMessage?: string;
};
