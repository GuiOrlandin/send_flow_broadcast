import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  contactSchema,
  type ContactFormValues,
} from "../../schemas/contactSchema";
import { formatPhone } from "../../utils/formatPhone";
import type { ContactFormDialogProps } from "./types";

export function ContactFormDialog({
  open,
  mode,
  contact,
  onClose,
  onSubmit,
}: ContactFormDialogProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const isCreate = mode === "create";

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: contact?.name ?? "",
      phone: contact?.phone ? formatPhone(contact.phone) : "",
    },
  });

  async function onValidSubmit(data: ContactFormValues) {
    setSubmitError(null);

    try {
      await onSubmit(data);
      onClose();
    } catch {
      setSubmitError("Não foi possível salvar o contato. Tente novamente.");
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      {open ? (
        <form onSubmit={handleSubmit(onValidSubmit)} noValidate>
          <DialogTitle>
            {isCreate ? "Novo contato" : "Editar contato"}
          </DialogTitle>
          <DialogContent className="flex flex-col gap-4 pt-2">
            {submitError ? (
              <Alert severity="error" variant="outlined">
                {submitError}
              </Alert>
            ) : null}

            <Controller
              name="name"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="Nome"
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  required
                  fullWidth
                  autoFocus
                />
              )}
            />

            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="Telefone"
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ??
                    "Somente números; inclua DDD (ex.: 11999998888)."
                  }
                  required
                  fullWidth
                  inputMode="tel"
                  autoComplete="tel"
                />
              )}
            />
          </DialogContent>
          <DialogActions className="px-6 pb-4">
            <Button onClick={onClose} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained" disabled={isSubmitting}>
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : isCreate ? (
                "Criar"
              ) : (
                "Salvar"
              )}
            </Button>
          </DialogActions>
        </form>
      ) : null}
    </Dialog>
  );
}
