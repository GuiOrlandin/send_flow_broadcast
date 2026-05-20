import type { Contact } from "../../shared/types";
import type { CrudDialogState } from "../../shared/types/dialog";

export type DialogState = CrudDialogState<Contact, "contact">;
