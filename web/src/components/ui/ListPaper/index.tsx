import { Add as AddIcon } from "@mui/icons-material";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";
import type { ListPaperProps } from "./types";

export function ListPaper({
  loading,
  isEmpty,
  emptyTitle,
  emptyDescription,
  createLabel,
  onCreate,
  createIcon = <AddIcon />,
  children,
}: ListPaperProps) {
  return (
    <Paper elevation={0} className="overflow-hidden border border-black/5">
      {loading ? (
        <Box className="flex justify-center py-16">
          <CircularProgress />
        </Box>
      ) : isEmpty ? (
        <Box className="flex flex-col items-center gap-2 px-6 py-16 text-center">
          <Typography variant="h6">{emptyTitle}</Typography>
          <Typography variant="body2" color="text.secondary">
            {emptyDescription}
          </Typography>
          <Button
            variant="outlined"
            startIcon={createIcon}
            onClick={onCreate}
            className="mt-2"
          >
            {createLabel}
          </Button>
        </Box>
      ) : (
        children
      )}
    </Paper>
  );
}
