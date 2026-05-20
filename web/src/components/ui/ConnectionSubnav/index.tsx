import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import type { ConnectionSubnavProps, ConnectionSubnavTab } from "./types";

export function ConnectionSubnav({
  connectionId,
  activeTab,
}: ConnectionSubnavProps) {
  const siblingTab: ConnectionSubnavTab =
    activeTab === "contacts" ? "messages" : "contacts";
  const siblingLabel = siblingTab === "contacts" ? "Contatos" : "Mensagens";
  const siblingPath = `/connections/${connectionId}/${siblingTab}`;

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        component={RouterLink}
        to="/connections"
        startIcon={<ArrowBackIcon />}
        className="self-start"
      >
        Conexões
      </Button>
      <Button
        component={RouterLink}
        to={siblingPath}
        variant="outlined"
        className="self-start"
      >
        {siblingLabel}
      </Button>
    </div>
  );
}
