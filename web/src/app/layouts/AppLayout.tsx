import {
  CampaignOutlined as CampaignOutlinedIcon,
  LogoutOutlined as LogoutOutlinedIcon,
} from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
import { signOut } from '../../services/auth'
import { useAuth } from "../../shared/auth";

export function AppLayout() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/login", { replace: true });
  }

  return (
    <Box className="flex min-h-screen flex-col bg-[#faf5ff]">
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        className="border-b border-black/5 bg-white"
      >
        <Toolbar className="gap-3">
          <CampaignOutlinedIcon color="primary" />
          <Typography variant="h6" component="div" className="grow font-bold">
            Send Flow Broadcast
          </Typography>
          {user?.email ? (
            <Typography
              variant="body2"
              color="text.secondary"
              className="hidden sm:block"
            >
              {user.email}
            </Typography>
          ) : null}
          <Button
            color="inherit"
            startIcon={<LogoutOutlinedIcon />}
            onClick={handleSignOut}
          >
            Sair
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" className="grow py-8">
        <Outlet />
      </Container>
    </Box>
  );
}
