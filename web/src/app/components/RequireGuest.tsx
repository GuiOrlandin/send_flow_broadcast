import { Box, CircularProgress } from "@mui/material";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../shared/auth";

export function RequireGuest() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Box className="flex min-h-screen items-center justify-center">
        <CircularProgress />
      </Box>
    );
  }

  if (user) {
    return <Navigate to="/connections" replace />;
  }

  return <Outlet />;
}
