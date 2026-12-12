import axios from "axios";
import type { FastifyReply, FastifyRequest } from "fastify";
import { getMockScenario } from "../config/getMockScenario.js";
import { resolveServiceUrl } from "../config/resolveServiceUrl.js";
import { handleAxiosError } from "../errors/handleAxiosError.js";
import "../types/index.js";
import { buildServiceHeaders } from "../config/buildServiceHeaders.js";

export async function authMiddleware(request: FastifyRequest, reply: FastifyReply) {
  const authorizationHeader = request.headers.authorization;
  if (!authorizationHeader) {
    return reply
      .status(401)
      .send({ message: "Token não fornecido", error: "Erro de autenticação" });
  }

  const token = authorizationHeader.replace("Bearer ", "");

  try {
    const response = await axios.post(
      `${resolveServiceUrl("AUTH")}/validate-token`,
      {},
      {
        headers: buildServiceHeaders({
          bearerToken: token,
          scenario: getMockScenario(request, "auth"),
        }),
      }
    );

    request.user = response.data.decoded;
  } catch (error) {
    handleAxiosError(error);
  }
}
