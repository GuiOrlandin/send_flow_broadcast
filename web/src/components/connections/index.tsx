import {
  ContactsOutlined as ContactsOutlinedIcon,
  DeleteOutlined as DeleteOutlinedIcon,
  EditOutlined as EditOutlinedIcon,
  SendOutlined as SendOutlinedIcon,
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
  Tooltip,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  createConnection,
  deleteConnection,
  updateConnection,
} from "../../services/connections";
import { useAuth } from "../../shared/auth";
import { useSnackbar } from "../../shared/hooks/useSnackbar";
import { ListPaper } from "../ui/ListPaper";
import { PageHeader } from "../ui/PageHeader";
import { ConnectionFormDialog } from "./components/ConnectionFormDialog";
import { DeleteConnectionDialog } from "./components/DeleteConnectionDialog";
import { useConnections } from "./hooks/useConnections";
import type { DialogState } from "./types";
import { formatDate } from "./utils/formatDate";

export function Connections() {
  const { user } = useAuth();
  const { data: connections, loading, error } = useConnections();
  const [dialog, setDialog] = useState<DialogState>({ type: "closed" });
  const { showSnackbar, SnackbarView } = useSnackbar();

  async function handleCreate(values: { name: string }) {
    if (!user) {
      return;
    }

    await createConnection(user.uid, values.name);
    showSnackbar("Conexão criada com sucesso.");
  }

  async function handleUpdate(values: { name: string }) {
    if (dialog.type !== "edit") {
      return;
    }

    await updateConnection(dialog.connection.id, values.name);
    showSnackbar("Conexão atualizada com sucesso.");
  }

  async function handleDelete(connectionId: string) {
    await deleteConnection(connectionId);
    showSnackbar("Conexão excluída com sucesso.");
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Conexões"
        subtitle="Gerencie as conexões da sua conta. Cada conexão agrupa contatos e mensagens."
        actionLabel="Nova conexão"
        onAction={() => setDialog({ type: "create" })}
      />

      {error ? (
        <Alert severity="error">
          Não foi possível carregar as conexões. Verifique sua conexão e tente
          novamente.
        </Alert>
      ) : null}

      <ListPaper
        loading={loading}
        isEmpty={connections.length === 0}
        emptyTitle="Nenhuma conexão ainda"
        emptyDescription="Crie sua primeira conexão para começar a organizar contatos e mensagens."
        createLabel="Criar conexão"
        onCreate={() => setDialog({ type: "create" })}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell>Criada em</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {connections.map((connection) => (
                <TableRow key={connection.id} hover>
                  <TableCell className="font-medium">
                    {connection.name}
                  </TableCell>
                  <TableCell>{formatDate(connection.createdAt)}</TableCell>
                  <TableCell align="right">
                    <Tooltip title="Ver contatos">
                      <IconButton
                        component={RouterLink}
                        to={`/connections/${connection.id}/contacts`}
                        aria-label={`Contatos de ${connection.name}`}
                        color="primary"
                      >
                        <ContactsOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Ver mensagens">
                      <IconButton
                        component={RouterLink}
                        to={`/connections/${connection.id}/messages`}
                        aria-label={`Mensagens de ${connection.name}`}
                        color="primary"
                      >
                        <SendOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Editar conexão">
                      <IconButton
                        aria-label={`Editar ${connection.name}`}
                        onClick={() => setDialog({ type: "edit", connection })}
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir conexão">
                      <IconButton
                        aria-label={`Excluir ${connection.name}`}
                        color="error"
                        onClick={() =>
                          setDialog({ type: "delete", connection })
                        }
                      >
                        <DeleteOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </ListPaper>

      <ConnectionFormDialog
        key={
          dialog.type === "edit"
            ? `edit-${dialog.connection.id}`
            : dialog.type === "create"
              ? "create"
              : "closed"
        }
        open={dialog.type === "create" || dialog.type === "edit"}
        mode={dialog.type === "edit" ? "edit" : "create"}
        connection={dialog.type === "edit" ? dialog.connection : null}
        onClose={() => setDialog({ type: "closed" })}
        onSubmit={dialog.type === "edit" ? handleUpdate : handleCreate}
      />

      <DeleteConnectionDialog
        open={dialog.type === "delete"}
        connection={dialog.type === "delete" ? dialog.connection : null}
        onClose={() => setDialog({ type: "closed" })}
        onConfirm={handleDelete}
      />

      {SnackbarView}
    </div>
  );
}
