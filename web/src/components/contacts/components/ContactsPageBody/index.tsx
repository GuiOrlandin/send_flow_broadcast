import {
  DeleteOutlined as DeleteOutlinedIcon,
  EditOutlined as EditOutlinedIcon,
} from "@mui/icons-material";
import {
  Alert,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import {
  createContact,
  deleteContact,
  updateContact,
} from "../../../../services/contacts";
import { formatDate } from "../../../connections/utils/formatDate";
import { ListPaper } from "../../../ui/ListPaper";
import { PageHeader } from "../../../ui/PageHeader";
import { useContacts } from "../../hooks/useContacts";
import type { ContactFormValues } from "../../schemas/contactSchema";
import { formatPhone } from "../../utils/formatPhone";
import { ContactFormDialog } from "../ContactFormDialog";
import { DeleteContactDialog } from "../DeleteContactDialog";
import type { ContactsPageBodyProps } from "./types";

export function ContactsPageBody({
  connection,
  connectionId,
  user,
  dialog,
  setDialog,
  showSnackbar,
  SnackbarView,
}: ContactsPageBodyProps) {
  const {
    data: contacts,
    loading: contactsLoading,
    error: contactsError,
  } = useContacts(connectionId);

  async function handleCreate(values: ContactFormValues) {
    if (!user) {
      return;
    }

    await createContact(user.uid, connectionId, values);
    showSnackbar("Contato criado com sucesso.");
  }

  async function handleUpdate(values: ContactFormValues) {
    if (dialog.type !== "edit") {
      return;
    }

    await updateContact(dialog.contact.id, values);
    showSnackbar("Contato atualizado com sucesso.");
  }

  async function handleDelete(contactId: string) {
    await deleteContact(contactId);
    showSnackbar("Contato excluído com sucesso.");
  }

  return (
    <>
      <PageHeader
        title="Contatos"
        subtitle={
          <>
            Conexão: <strong>{connection.name}</strong>
          </>
        }
        actionLabel="Novo contato"
        onAction={() => setDialog({ type: "create" })}
      />

      {contactsError ? (
        <Alert severity="error">
          Não foi possível carregar os contatos. Verifique sua conexão e tente
          novamente.
        </Alert>
      ) : null}

      <ListPaper
        loading={contactsLoading}
        isEmpty={contacts.length === 0}
        emptyTitle="Nenhum contato ainda"
        emptyDescription="Adicione contatos para esta conexão e use-os nas mensagens em massa."
        createLabel="Adicionar contato"
        onCreate={() => setDialog({ type: "create" })}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell>Telefone</TableCell>
                <TableCell>Criado em</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {contacts.map((contact) => (
                <TableRow key={contact.id} hover>
                  <TableCell className="font-medium">{contact.name}</TableCell>
                  <TableCell>{formatPhone(contact.phone)}</TableCell>
                  <TableCell>{formatDate(contact.createdAt)}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      aria-label={`Editar ${contact.name}`}
                      onClick={() => setDialog({ type: "edit", contact })}
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      aria-label={`Excluir ${contact.name}`}
                      color="error"
                      onClick={() => setDialog({ type: "delete", contact })}
                    >
                      <DeleteOutlinedIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </ListPaper>

      <ContactFormDialog
        key={
          dialog.type === "edit"
            ? `edit-${dialog.contact.id}`
            : dialog.type === "create"
              ? "create"
              : "closed"
        }
        open={dialog.type === "create" || dialog.type === "edit"}
        mode={dialog.type === "edit" ? "edit" : "create"}
        contact={dialog.type === "edit" ? dialog.contact : null}
        onClose={() => setDialog({ type: "closed" })}
        onSubmit={dialog.type === "edit" ? handleUpdate : handleCreate}
      />

      <DeleteContactDialog
        open={dialog.type === "delete"}
        contact={dialog.type === "delete" ? dialog.contact : null}
        onClose={() => setDialog({ type: "closed" })}
        onConfirm={handleDelete}
      />

      {SnackbarView}
    </>
  );
}
