export type ErrorResponse =
  | false
  | "Erro de validação"
  | "Erro no servidor"
  | "Erro Not Found"
  | "Erro de autorização"
  | "Erro de autenticação"
  | "Erro de Conflito";

export type UserRole = "Admin" | "User";

export interface UserTokenPayload {
  userId: string;
  userEmail: string;
  roleName: string;
}

// Todo serviço que importar o package passa a ter `request.user` tipado
declare module "fastify" {
  interface FastifyRequest {
    user: UserTokenPayload;
  }
}
