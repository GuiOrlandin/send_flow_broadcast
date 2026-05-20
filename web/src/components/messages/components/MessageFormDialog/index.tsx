import { Dialog } from "@mui/material";
import { CreateMessageForm } from "./components/CreateMessageForm";
import { EditMessageForm } from "./components/EditMessageForm";
import type { MessageFormDialogProps } from "./types";

export function MessageFormDialog({
  open,
  mode,
  message,
  contacts,
  onClose,
  onSubmit,
}: MessageFormDialogProps) {
  const isCreate = mode === "create";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: { overflowX: "hidden" },
        },
      }}
    >
      {open && isCreate ? (
        <CreateMessageForm
          contacts={contacts}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      ) : null}
      {open && !isCreate && message ? (
        <EditMessageForm
          message={message}
          contacts={contacts}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      ) : null}
    </Dialog>
  );
}
