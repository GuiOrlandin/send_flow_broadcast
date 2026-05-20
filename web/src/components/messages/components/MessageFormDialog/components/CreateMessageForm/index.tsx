import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  messageSchema,
  type MessageFormValues,
} from "../../../../schemas/messageSchema";
import type { MessageFormDialogProps } from "../../types";
import { defaultScheduleAt } from "../../utils/defaultScheduleAt";
import { ContactIdsField } from "../ContactIdsField";

export function CreateMessageForm({
  contacts,
  onClose,
  onSubmit,
}: Pick<MessageFormDialogProps, "contacts" | "onClose" | "onSubmit">) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const hasContacts = contacts.length > 0;
  const contactOptions = contacts.map((contact) => ({
    id: contact.id,
    label: contact.name,
  }));

  const {
    control,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm<MessageFormValues>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      body: "",
      contactIds: [],
      sendMode: "now",
      scheduledAt: defaultScheduleAt(),
    },
  });

  const sendMode = watch("sendMode");

  async function onValidSubmit(data: MessageFormValues) {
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
      <DialogTitle>Nova mensagem</DialogTitle>
      <DialogContent className="flex flex-col gap-4 pt-2">
        {submitError ? (
          <Alert severity="error" variant="outlined">
            {submitError}
          </Alert>
        ) : null}

        {!hasContacts ? (
          <Alert severity="warning" variant="outlined">
            Cadastre contatos nesta conexão antes de enviar mensagens.
          </Alert>
        ) : null}

        <ContactIdsField
          control={control}
          contactOptions={contactOptions}
          hasContacts={hasContacts}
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
              autoFocus={hasContacts}
              fullWidth
              multiline
              minRows={3}
            />
          )}
        />

        <Controller
          name="sendMode"
          control={control}
          render={({ field }) => (
            <FormControl>
              <RadioGroup {...field} row>
                <FormControlLabel
                  value="now"
                  control={<Radio />}
                  label="Enviar agora"
                />
                <FormControlLabel
                  value="schedule"
                  control={<Radio />}
                  label="Agendar"
                />
              </RadioGroup>
            </FormControl>
          )}
        />

        {sendMode === "schedule" ? (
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
        ) : null}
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
          Salvar
        </Button>
      </DialogActions>
    </form>
  );
}
