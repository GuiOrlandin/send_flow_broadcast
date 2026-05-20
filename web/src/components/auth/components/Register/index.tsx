import { zodResolver } from "@hookform/resolvers/zod";
import {
  CampaignOutlined as CampaignOutlinedIcon,
  EmailOutlined as EmailOutlinedIcon,
  LockOutlined as LockOutlinedIcon,
} from "@mui/icons-material";
import {
  Alert,
  Button,
  CircularProgress,
  InputAdornment,
  Link as MuiLink,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { signUpWithEmail } from "../../../../services/auth";
import {
  registerSchema,
  type RegisterFormValues,
} from "../../schemas/registerSchema";
import { getAuthErrorMessage } from "./utils/getAuthErrorMessage";

export function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: RegisterFormValues) {
    setError(null);

    try {
      await signUpWithEmail(data.email, data.password);
      navigate("/connections", { replace: true });
    } catch (submitError) {
      setError(getAuthErrorMessage(submitError));
    }
  }

  return (
    <div className="relative flex min-h-full items-center justify-center overflow-hidden bg-[#0f0618] px-4 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-1/4 size-72 animate-pulse-soft rounded-full bg-brand-600/25 blur-3xl" />
        <div className="absolute -right-16 bottom-1/4 size-80 animate-float rounded-full bg-brand-500/20 blur-3xl" />
      </div>

      <Paper
        elevation={0}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-white to-brand-50 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.08),0_25px_50px_-12px_rgba(88,28,135,0.35)]"
      >
        <div className="flex flex-col items-center gap-3 px-6 pt-8 pb-4 text-center sm:px-8">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand-600 to-brand-700 shadow-lg shadow-brand-600/30">
            <CampaignOutlinedIcon className="text-[32px] text-white" />
          </div>
          <Typography
            variant="h5"
            component="h1"
            className="font-bold tracking-tight"
          >
            Criar conta
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Preencha os dados abaixo para se cadastrar
          </Typography>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 px-6 pb-8 sm:px-8"
        >
          {error ? (
            <Alert severity="error" variant="outlined">
              {error}
            </Alert>
          ) : null}

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="E-mail"
                type="email"
                autoComplete="email"
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
                required
                fullWidth
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlinedIcon color="primary" fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Senha"
                type="password"
                autoComplete="new-password"
                error={Boolean(fieldState.error)}
                helperText={
                  fieldState.error?.message ?? "Mínimo de 6 caracteres"
                }
                required
                fullWidth
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon color="primary" fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Confirmar senha"
                type="password"
                autoComplete="new-password"
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
                required
                fullWidth
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon color="primary" fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            disabled={isSubmitting}
            className="mt-1"
          >
            {isSubmitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Criar conta"
            )}
          </Button>

          <Typography
            variant="body2"
            color="text.secondary"
            className="mt-1 text-center"
          >
            Já tem uma conta?{" "}
            <MuiLink
              component={Link}
              to="/login"
              variant="body2"
              className="font-semibold"
            >
              Entrar
            </MuiLink>
          </Typography>
        </form>
      </Paper>
    </div>
  );
}
