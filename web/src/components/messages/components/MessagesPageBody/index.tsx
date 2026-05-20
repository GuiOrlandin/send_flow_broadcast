import {
  DeleteOutlined as DeleteOutlinedIcon,
  EditOutlined as EditOutlinedIcon,
} from "@mui/icons-material";
import {
  Alert,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/material";
import {
  createMessage,
  deleteMessage,
  updateMessage,
} from "../../../../services/messages";
import { formatDate } from "../../../connections/utils/formatDate";
import { useContacts } from "../../../contacts/hooks/useContacts";
import { ListPaper } from "../../../ui/ListPaper";
import { PageHeader } from "../../../ui/PageHeader";
import { useMessages } from "../../hooks/useMessages";
import type {
  MessageEditFormValues,
  MessageFormValues,
} from "../../schemas/messageSchema";
import type { MessageStatusFilter } from "../../types";
import { formatContactRecipients } from "../../utils/formatContactRecipients";
import { formatMessageStatus } from "../../utils/formatMessageStatus";
import {
  getMessageDisplayDate,
  getMessageDisplayDateLabel,
} from "../../utils/messageDisplayDate";
import { fromDateTimeLocalValue } from "../../utils/toDateTimeLocalValue";
import { DeleteMessageDialog } from "../DeleteMessageDialog";
import { MessageFormDialog } from "../MessageFormDialog";
import type { MessagesPageBodyProps } from "./types";

export function MessagesPageBody({
  connection,
  connectionId,
  user,
  statusFilter,
  setStatusFilter,
  dialog,
  setDialog,
  showSnackbar,
  SnackbarView,
}: MessagesPageBodyProps) {
  const {
    data: contacts,
    loading: contactsLoading,
    error: contactsError,
  } = useContacts(connectionId);
  const {
    data: messages,
    loading: messagesLoading,
    error: messagesError,
  } = useMessages(connectionId, statusFilter);

  const loading = contactsLoading || messagesLoading;

  async function handleCreate(values: MessageFormValues) {
    if (!user) {
      return;
    }

    await createMessage(user.uid, connectionId, {
      body: values.body,
      contactIds: values.contactIds,
      sendMode: values.sendMode,
      scheduledAt:
        values.sendMode === "schedule" && values.scheduledAt
          ? fromDateTimeLocalValue(values.scheduledAt)
          : undefined,
    });
    showSnackbar(
      values.sendMode === "now"
        ? "Mensagem enviada com sucesso."
        : "Mensagem agendada com sucesso.",
    );
  }

  async function handleUpdate(values: MessageEditFormValues) {
    if (dialog.type !== "edit") {
      return;
    }

    await updateMessage(dialog.message.id, {
      body: values.body,
      contactIds: values.contactIds,
      scheduledAt: fromDateTimeLocalValue(values.scheduledAt),
    });
    showSnackbar("Mensagem atualizada com sucesso.");
  }

  async function handleDelete(messageId: string) {
    await deleteMessage(messageId);
    showSnackbar("Mensagem excluída com sucesso.");
  }

  return (
    <>
      <PageHeader
        title="Mensagens"
        subtitle={
          <>
            Conexão: <strong>{connection.name}</strong>
          </>
        }
        actionLabel="Nova mensagem"
        onAction={() => setDialog({ type: "create" })}
      />

      <ToggleButtonGroup
        exclusive
        value={statusFilter}
        onChange={(_, value: MessageStatusFilter | null) => {
          if (value) {
            setStatusFilter(value);
          }
        }}
        size="small"
        className="self-start"
      >
        <ToggleButton value="all">Todas</ToggleButton>
        <ToggleButton value="sent">Enviadas</ToggleButton>
        <ToggleButton value="scheduled">Agendadas</ToggleButton>
      </ToggleButtonGroup>

      {messagesError || contactsError ? (
        <Alert severity="error">
          Não foi possível carregar as mensagens. Verifique sua conexão e tente
          novamente.
        </Alert>
      ) : null}

      <ListPaper
        loading={loading}
        isEmpty={messages.length === 0}
        emptyTitle="Nenhuma mensagem ainda"
        emptyDescription="Envie agora ou agende mensagens para os contatos desta conexão."
        createLabel="Nova mensagem"
        onCreate={() => setDialog({ type: "create" })}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Destinatários</TableCell>
                <TableCell>Mensagem</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Data</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {messages.map((message) => (
                <TableRow key={message.id} hover>
                  <TableCell className="max-w-[180px] truncate">
                    {formatContactRecipients(contacts, message.contactIds)}
                  </TableCell>
                  <TableCell className="max-w-[240px] truncate">
                    {message.body}
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={formatMessageStatus(message.status)}
                      color={message.status === "sent" ? "success" : "warning"}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip title={getMessageDisplayDateLabel(message)}>
                      <span>{formatDate(getMessageDisplayDate(message))}</span>
                    </Tooltip>
                  </TableCell>
                  <TableCell align="right">
                    {message.status === "scheduled" ? (
                      <IconButton
                        aria-label="Editar mensagem agendada"
                        onClick={() => setDialog({ type: "edit", message })}
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    ) : null}
                    <IconButton
                      aria-label="Excluir mensagem"
                      color="error"
                      onClick={() => setDialog({ type: "delete", message })}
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

      <MessageFormDialog
        key={
          dialog.type === "edit"
            ? `edit-${dialog.message.id}`
            : dialog.type === "create"
              ? "create"
              : "closed"
        }
        open={dialog.type === "create" || dialog.type === "edit"}
        mode={dialog.type === "edit" ? "edit" : "create"}
        message={dialog.type === "edit" ? dialog.message : null}
        contacts={contacts}
        onClose={() => setDialog({ type: "closed" })}
        onSubmit={async (values) => {
          if (dialog.type === "edit") {
            await handleUpdate(values as MessageEditFormValues);
          } else {
            await handleCreate(values as MessageFormValues);
          }
        }}
      />

      <DeleteMessageDialog
        open={dialog.type === "delete"}
        message={dialog.type === "delete" ? dialog.message : null}
        onClose={() => setDialog({ type: "closed" })}
        onConfirm={handleDelete}
      />

      {SnackbarView}
    </>
  );
}
