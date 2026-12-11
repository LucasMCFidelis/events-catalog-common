import axios from "axios";

export function handleAxiosError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    throw {
      status: error.response?.status || 500,
      message: error.response?.data?.message || "Erro ao validar token",
      error: "Erro de autenticação",
    };
  }

  throw {
    status: 500,
    message: "Erro interno ao validar token",
    error: "Erro no servidor",
  };
}
