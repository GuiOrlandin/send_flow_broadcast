import type { Message } from "../../../shared/types";

export function getMessageDisplayDate(message: Message): Date {
  if (message.status === "sent" && message.sentAt) {
    return message.sentAt;
  }

  if (message.status === "scheduled" && message.scheduledAt) {
    return message.scheduledAt;
  }

  return message.createdAt;
}

export function getMessageDisplayDateLabel(message: Message): string {
  return message.status === "scheduled" ? "Agendada para" : "Enviada em";
}
