import { Snackbar } from "@mui/material";
import { useCallback, useState } from "react";

export function useSnackbar() {
  const [message, setMessage] = useState<string | null>(null);

  const showSnackbar = useCallback((text: string) => {
    setMessage(text);
  }, []);

  const closeSnackbar = useCallback(() => {
    setMessage(null);
  }, []);

  const SnackbarView = (
    <Snackbar
      open={Boolean(message)}
      autoHideDuration={4000}
      onClose={closeSnackbar}
      message={message}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    />
  );

  return { showSnackbar, closeSnackbar, SnackbarView };
}
