import type { FastifyReply, FastifyRequest } from "fastify";
import { handleError } from "../errors/handleError.js";
import { schemaId } from "../schemas/schemaId.js";
import "../types/index.js";

/** Libera Admin ou o próprio dono de `?userId=`. Use depois do authMiddleware. */
export async function authorizeUserById(
  request: FastifyRequest<{ Querystring: { userId?: string } }>,
  reply: FastifyReply
) {
  const { user } = request;
  const targetUserId = request.query.userId;

  try {
    await schemaId.validateAsync({ id: targetUserId });
  } catch (error) {
    return handleError(error, reply);
  }

  if (!user) {
    return reply.status(401).send({
      error: "Erro de autenticação",
      message: "Usuário não autenticado.",
    });
  }

  if (user.roleName !== "Admin" && targetUserId !== user.userId) {
    return reply.status(403).send({
      error: "Erro de autorização",
      message:
        "Acesso negado. O ID do usuário logado não corresponde ao ID solicitado para a operação.",
    });
  }
}
