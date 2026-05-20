import type { MessageStatus } from "../../../shared/types";

export function formatMessageStatus(status: MessageStatus) {
  return status === "sent" ? "Enviada" : "Agendada";
}
