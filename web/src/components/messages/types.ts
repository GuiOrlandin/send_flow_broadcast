import type { Message } from "../../shared/types";
import type { CrudDialogState } from "../../shared/types/dialog";

export type MessageStatusFilter = "all" | "scheduled" | "sent";

export type DialogState = CrudDialogState<Message, "message">;
