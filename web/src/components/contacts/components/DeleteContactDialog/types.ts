import type { Contact } from "../../../../shared/types";

export type DeleteContactDialogProps = {
  open: boolean;
  contact: Contact | null;
  onClose: () => void;
  onConfirm: (contactId: string) => Promise<void>;
};
