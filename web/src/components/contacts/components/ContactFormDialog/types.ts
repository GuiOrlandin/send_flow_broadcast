import type { Contact } from "../../../../shared/types";
import type { ContactFormValues } from "../../schemas/contactSchema";

export type ContactFormDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  contact?: Contact | null;
  onClose: () => void;
  onSubmit: (values: ContactFormValues) => Promise<void>;
};
