import { z } from "zod";
import { normalizePhone } from "../utils/normalizePhone";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nome é obrigatório.")
    .max(100, "O nome deve ter no máximo 100 caracteres."),
  phone: z
    .string()
    .trim()
    .min(1, "Telefone é obrigatório.")
    .superRefine((value, context) => {
      const digits = normalizePhone(value);

      if (digits.length < 10) {
        context.addIssue({
          code: "custom",
          message: "Informe um telefone válido com DDD.",
        });
      }

      if (digits.length > 15) {
        context.addIssue({
          code: "custom",
          message: "O telefone deve ter no máximo 15 dígitos.",
        });
      }
    }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
