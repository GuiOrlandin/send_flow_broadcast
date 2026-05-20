import { getFirebaseAuthErrorCode } from "../../../lib/getFirebaseAuthErrorCode";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "auth/email-already-in-use": "Este e-mail já está cadastrado.",
  "auth/invalid-email": "Informe um e-mail válido.",
  "auth/weak-password": "A senha deve ter pelo menos 6 caracteres.",
  "auth/operation-not-allowed": "Cadastro por e-mail não está habilitado.",
  "auth/too-many-requests": "Muitas tentativas. Tente novamente mais tarde.",
  "auth/network-request-failed":
    "Falha na conexão. Verifique sua internet e tente novamente.",
  "auth/internal-error": "Ocorreu um erro interno. Tente novamente mais tarde.",
};

const DEFAULT_MESSAGE = "Não foi possível criar a conta. Tente novamente.";

export function getAuthErrorMessage(error: unknown): string {
  const code = getFirebaseAuthErrorCode(error);
  return (code && AUTH_ERROR_MESSAGES[code]) ?? DEFAULT_MESSAGE;
}
