import { z } from "zod";
import { fromDateTimeLocalValue } from "../utils/toDateTimeLocalValue";

const scheduledAtField = z.string().trim();

export const messageSchema = z
  .object({
    body: z
      .string()
      .trim()
      .min(1, "A mensagem é obrigatória.")
      .max(1000, "A mensagem deve ter no máximo 1000 caracteres."),
    contactIds: z.array(z.string()).min(1, "Selecione ao menos um contato."),
    sendMode: z.enum(["now", "schedule"]),
    scheduledAt: scheduledAtField.optional(),
  })
  .superRefine((values, context) => {
    if (values.sendMode !== "schedule") {
      return;
    }

    if (!values.scheduledAt) {
      context.addIssue({
        code: "custom",
        message: "Informe a data e hora do agendamento.",
        path: ["scheduledAt"],
      });
      return;
    }

    const scheduledDate = fromDateTimeLocalValue(values.scheduledAt);

    if (Number.isNaN(scheduledDate.getTime())) {
      context.addIssue({
        code: "custom",
        message: "Data e hora inválidas.",
        path: ["scheduledAt"],
      });
      return;
    }

    if (scheduledDate.getTime() <= Date.now()) {
      context.addIssue({
        code: "custom",
        message: "O agendamento deve ser em um horário futuro (horário de Brasília).",
        path: ["scheduledAt"],
      });
    }
  });

export const messageEditSchema = z
  .object({
    body: z
      .string()
      .trim()
      .min(1, "A mensagem é obrigatória.")
      .max(1000, "A mensagem deve ter no máximo 1000 caracteres."),
    contactIds: z.array(z.string()).min(1, "Selecione ao menos um contato."),
    scheduledAt: scheduledAtField.min(
      1,
      "Informe a data e hora do agendamento.",
    ),
  })
  .superRefine((values, context) => {
    const scheduledDate = fromDateTimeLocalValue(values.scheduledAt);

    if (Number.isNaN(scheduledDate.getTime())) {
      context.addIssue({
        code: "custom",
        message: "Data e hora inválidas.",
        path: ["scheduledAt"],
      });
      return;
    }

    if (scheduledDate.getTime() <= Date.now()) {
      context.addIssue({
        code: "custom",
        message: "O agendamento deve ser em um horário futuro (horário de Brasília).",
        path: ["scheduledAt"],
      });
    }
  });

export type MessageFormValues = z.infer<typeof messageSchema>;
export type MessageEditFormValues = z.infer<typeof messageEditSchema>;
