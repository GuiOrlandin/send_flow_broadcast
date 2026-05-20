import { Autocomplete, TextField } from "@mui/material";
import { Controller, type useForm } from "react-hook-form";
import type { MessageFormValues } from "../../../../schemas/messageSchema";

export type ContactOption = { id: string; label: string };

export function ContactIdsField({
  control,
  contactOptions,
  hasContacts,
}: {
  control: ReturnType<typeof useForm<MessageFormValues>>["control"];
  contactOptions: ContactOption[];
  hasContacts: boolean;
}) {
  return (
    <Controller
      name="contactIds"
      control={control}
      render={({ field, fieldState }) => (
        <Autocomplete
          fullWidth
          sx={{ minWidth: 0 }}
          options={contactOptions}
          getOptionLabel={(option) => option.label}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          value={contactOptions.filter((option) =>
            field.value.includes(option.id),
          )}
          onChange={(_, selected) => {
            field.onChange(selected.map((option) => option.id));
          }}
          multiple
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
  );
}
