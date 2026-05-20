import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Autocomplete,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toDateTimeLocalValue } from "../../../../utils/toDateTimeLocalValue";
import {
  messageEditSchema,
  type MessageEditFormValues,
} from "../../../../schemas/messageSchema";
import type { MessageFormDialogProps } from "../../types";
import { defaultScheduleAt } from "../../utils/defaultScheduleAt";

export function EditMessageForm({
  message,
  contacts,
  onClose,
  onSubmit,
}: Pick<
  MessageFormDialogProps,
  "message" | "contacts" | "onClose" | "onSubmit"
> & { message: NonNullable<MessageFormDialogProps["message"]> }) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const hasContacts = contacts.length > 0;
  const contactOptions = contacts.map((contact) => ({
    id: contact.id,
    label: contact.name,
  }));

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<MessageEditFormValues>({
    resolver: zodResolver(messageEditSchema),
    defaultValues: {
      body: message.body,
      contactIds: message.contactIds,
      scheduledAt: message.scheduledAt
        ? toDateTimeLocalValue(message.scheduledAt)
        : defaultScheduleAt(),
    },
  });

  async function onValidSubmit(data: MessageEditFormValues) {
    setSubmitError(null);

    try {
      await onSubmit(data);
      onClose();
    } catch {
      setSubmitError("Não foi possível salvar a mensagem. Tente novamente.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onValidSubmit)} noValidate>
      <DialogTitle>Editar mensagem agendada</DialogTitle>
      <DialogContent className="flex flex-col gap-4 pt-2">
        {submitError ? (
          <Alert severity="error" variant="outlined">
            {submitError}
          </Alert>
        ) : null}

        <Controller
          name="contactIds"
          control={control}
          render={({ field, fieldState }) => (
            <Autocomplete
              multiple
              options={contactOptions}
              getOptionLabel={(option) => option.label}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              value={contactOptions.filter((option) =>
                field.value.includes(option.id),
              )}
              onChange={(_, selected) => {
                field.onChange(selected.map((option) => option.id));
              }}
              disabled={!hasContacts}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Destinatários"
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  required
                />
              )}
            />
          )}
        />

        <Controller
          name="body"
          control={control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Mensagem"
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
              required
              fullWidth
              multiline
              minRows={4}
              autoFocus
            />
          )}
        />

        <Controller
          name="scheduledAt"
          control={control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Data e hora do envio"
              type="datetime-local"
              error={Boolean(fieldState.error)}
              helperText={
                fieldState.error?.message ?? "Horário de Brasília (UTC−3)."
              }
              required
              fullWidth
              slotProps={{
                inputLabel: { shrink: true },
              }}
            />
          )}
        />
      </DialogContent>
      <DialogActions className="px-6 pb-4">
        <Button onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting || !hasContacts}
        >
          Atualizar
        </Button>
      </DialogActions>
    </form>
  );
}
