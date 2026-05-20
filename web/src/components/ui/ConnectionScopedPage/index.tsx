import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { Alert, Box, Button, CircularProgress } from "@mui/material";
import { Link as RouterLink, useParams } from "react-router-dom";
import { useAuth } from "../../../shared/auth";
import { useConnection } from "../../../shared/hooks/useConnection";
import { ConnectionSubnav } from "../ConnectionSubnav";
import type { ConnectionScopedPageProps } from "./types";

export function ConnectionScopedPage({
  activeTab,
  children,
}: ConnectionScopedPageProps) {
  const { connectionId = "" } = useParams<{ connectionId: string }>();
  const { user } = useAuth();
  const {
    connection,
    loading: connectionLoading,
    error: connectionError,
  } = useConnection(connectionId);
  const forbidden = connection && user && connection.userId !== user.uid;

  if (!connectionId) {
    return (
      <Alert severity="error">
        Conexão inválida.{" "}
        <Button component={RouterLink} to="/connections" size="small">
          Voltar para conexões
        </Button>
      </Alert>
    );
  }

  if (connectionLoading) {
    return (
      <Box className="flex justify-center py-16">
        <CircularProgress />
      </Box>
    );
  }

  if (connectionError || forbidden || !connection) {
    return (
      <div className="flex flex-col gap-4">
        <Button
          component={RouterLink}
          to="/connections"
          startIcon={<ArrowBackIcon />}
          className="self-start"
        >
          Voltar
        </Button>
        <Alert severity="error">
          {forbidden
            ? "Você não tem permissão para acessar esta conexão."
            : "Conexão não encontrada ou indisponível."}
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <ConnectionSubnav connectionId={connectionId} activeTab={activeTab} />
        {children({ connection, connectionId })}
      </div>
    </div>
  );
}
