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
  connectionSchema,
  type ConnectionFormValues,
} from "../../schemas/connectionSchema";
import type { ConnectionFormDialogProps } from "./types";

export function ConnectionFormDialog({
  open,
  mode,
  connection,
  onClose,
  onSubmit,
}: ConnectionFormDialogProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const isCreate = mode === "create";

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ConnectionFormValues>({
    resolver: zodResolver(connectionSchema),
    defaultValues: {
      name: connection?.name ?? "",
    },
  });

  async function onValidSubmit(data: ConnectionFormValues) {
    setSubmitError(null);

    try {
      await onSubmit(data);
      onClose();
    } catch {
      setSubmitError("Não foi possível salvar a conexão. Tente novamente.");
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      {open ? (
        <form onSubmit={handleSubmit(onValidSubmit)} noValidate>
          <DialogTitle>
            {isCreate ? "Nova conexão" : "Editar conexão"}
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
