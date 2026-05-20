import { ConfirmDeleteDialog } from "../../../ui/ConfirmDeleteDialog";
import type { DeleteContactDialogProps } from "./types";

export function DeleteContactDialog({
  open,
  contact,
  onClose,
  onConfirm,
}: DeleteContactDialogProps) {
  return (
    <ConfirmDeleteDialog
      open={open}
      onClose={onClose}
      title="Excluir contato"
      description={
        <>
          Tem certeza que deseja excluir{" "}
          <strong>{contact?.name ?? "este contato"}</strong>? Esta ação não pode
          ser desfeita.
        </>
      }
      confirmDisabled={!contact}
      errorMessage="Não foi possível excluir o contato. Tente novamente."
      onConfirm={async () => {
        if (!contact) {
          return;
        }
        await onConfirm(contact.id);
      }}
    />
  );
}
