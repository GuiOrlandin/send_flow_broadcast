import { Add as AddIcon } from "@mui/icons-material";
import { Button, Typography } from "@mui/material";
import type { PageHeaderProps } from "./types";

export function PageHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
  actionIcon = <AddIcon />,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </div>
      <Button
        variant="contained"
        startIcon={actionIcon}
        onClick={onAction}
        className="shrink-0 self-start sm:self-auto"
      >
        {actionLabel}
      </Button>
    </div>
  );
}
