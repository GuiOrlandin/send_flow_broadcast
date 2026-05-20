import type { Message } from "../../../../shared/types";

export type DeleteMessageDialogProps = {
  open: boolean;
  message: Message | null;
  onClose: () => void;
  onConfirm: (messageId: string) => Promise<void>;
};
