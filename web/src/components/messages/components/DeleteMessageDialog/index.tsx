import { ConfirmDeleteDialog } from "../../../ui/ConfirmDeleteDialog";
import type { DeleteMessageDialogProps } from "./types";

export function DeleteMessageDialog({
  open,
  message,
  onClose,
  onConfirm,
}: DeleteMessageDialogProps) {
  const preview =
    message?.body && message.body.length > 80
      ? `${message.body.slice(0, 80)}…`
      : message?.body;

  return (
    <ConfirmDeleteDialog
      open={open}
      onClose={onClose}
      title="Excluir mensagem"
      description={
        <>
          Tem certeza que deseja excluir esta mensagem
          {preview ? (
            <>
              {" "}
              (<em>{preview}</em>)
            </>
          ) : null}
          ? Esta ação não pode ser desfeita.
        </>
      }
      confirmDisabled={!message}
      errorMessage="Não foi possível excluir a mensagem. Tente novamente."
      onConfirm={async () => {
        if (!message) {
          return;
        }
        await onConfirm(message.id);
      }}
    />
  );
}
