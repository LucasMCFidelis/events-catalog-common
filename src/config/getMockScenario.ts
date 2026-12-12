import type { FastifyRequest } from "fastify";

export type MockedService = "auth" | "email" | "event" | "mapbox" | "user" ;

/** Lê `x-mock-<serviço>-scenario`; só tem efeito com ACTIVE_MOCK="true". */
export function getMockScenario(request: FastifyRequest, service: MockedService) {
  const header = request.headers[`x-mock-${service}-scenario`];

  return process.env.ACTIVE_MOCK === "true" && typeof header === "string"
    ? header
    : undefined;
}
