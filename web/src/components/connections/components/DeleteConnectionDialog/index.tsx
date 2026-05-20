import { ConfirmDeleteDialog } from "../../../ui/ConfirmDeleteDialog";
import type { DeleteConnectionDialogProps } from "./types";

export function DeleteConnectionDialog({
  open,
  connection,
  onClose,
  onConfirm,
}: DeleteConnectionDialogProps) {
  return (
    <ConfirmDeleteDialog
      open={open}
      onClose={onClose}
      title="Excluir conexão"
      description={
        "Tem certeza que deseja excluir, esta ação não pode ser desfeita."
      }
      confirmDisabled={!connection}
      errorMessage="Não foi possível excluir a conexão. Tente novamente."
      onConfirm={async () => {
        if (!connection) {
          return;
        }
        await onConfirm(connection.id);
      }}
    />
  );
}
