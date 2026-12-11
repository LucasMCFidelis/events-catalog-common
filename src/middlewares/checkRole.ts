import type { FastifyReply, FastifyRequest } from "fastify";
import "../types/index.js";

export function checkRole(requiredRole: string) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    if (!request.user) {
      return reply.status(401).send({
        error: "Erro de autenticação",
        message: "Usuário não autenticado.",
      });
    }

    const userRole = request.user.roleName;

    if (userRole !== requiredRole) {
      return reply.status(403).send({
        error: "Erro de autorização",
        message:
          `Permissão insuficiente. Requerido: ${requiredRole}, atual: ${userRole}`.toLowerCase(),
      });
    }
  };
}
