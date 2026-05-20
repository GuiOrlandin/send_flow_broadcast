import type { Contact, Message } from "../../../../shared/types";
import type {
  MessageEditFormValues,
  MessageFormValues,
} from "../../schemas/messageSchema";

export type MessageFormDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  message?: Message | null;
  contacts: Contact[];
  onClose: () => void;
  onSubmit: (
    values: MessageFormValues | MessageEditFormValues,
  ) => Promise<void>;
};
