import { getFirebaseAuthErrorCode } from "../../../lib/getFirebaseAuthErrorCode";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "E-mail ou senha inválidos.",
  "auth/invalid-email": "Informe um e-mail válido.",
  "auth/too-many-requests": "Muitas tentativas. Tente novamente mais tarde.",
  "auth/user-disabled": "Esta conta foi desativada.",
  "auth/network-request-failed":
    "Falha na conexão. Verifique sua internet e tente novamente.",
  "auth/internal-error": "Ocorreu um erro interno. Tente novamente mais tarde.",
};

const DEFAULT_MESSAGE = "Não foi possível entrar. Tente novamente.";

export function getAuthErrorMessage(error: unknown): string {
  const code = getFirebaseAuthErrorCode(error);
  return (code && AUTH_ERROR_MESSAGES[code]) ?? DEFAULT_MESSAGE;
}
