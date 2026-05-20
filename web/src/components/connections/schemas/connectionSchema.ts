import { z } from "zod";

export const connectionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nome é obrigatório.")
    .max(100, "O nome deve ter no máximo 100 caracteres."),
});

export type ConnectionFormValues = z.infer<typeof connectionSchema>;
