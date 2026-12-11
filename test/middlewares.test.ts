import assert from "node:assert/strict";
import { test } from "node:test";
import fastify from "fastify";
import { authorizeUserById, checkRole, authMiddleware } from "../src/index.js";

const ID = "3f2b8c1e-9a4d-4e7b-8c2a-1d5f6e7a8b90";
const OTHER = "7a1c2d3e-4f5a-4b6c-9d7e-8f9a0b1c2d3e";

function app(roleName: string) {
  const server = fastify();
  const fakeAuth = async (request: any) => {
    request.user = { userId: ID, userEmail: "a@a.com", roleName };
  };
  server.get<{ Querystring: { userId?: string } }>(
    "/owner",
    { preHandler: [fakeAuth, authorizeUserById] },
    async () => ({ ok: true })
  );
  server.get("/admin", { preHandler: [fakeAuth, checkRole("Admin")] }, async () => ({ ok: true }));
  server.get("/private", { preHandler: [authMiddleware] }, async () => ({ ok: true }));
  return server;
}

const status = async (role: string, url: string) => (await app(role).inject(url)).statusCode;

test("authorizeUserById", async () => {
  assert.equal(await status("User", `/owner?userId=${ID}`), 200);
  assert.equal(await status("User", `/owner?userId=${OTHER}`), 403);
  assert.equal(await status("Admin", `/owner?userId=${OTHER}`), 200);
  assert.equal(await status("Admin", "/owner?userId=abc"), 400);
});

test("checkRole", async () => {
  assert.equal(await status("Admin", "/admin"), 200);
  assert.equal(await status("User", "/admin"), 403);
});

test("authMiddleware sem token", async () => {
  assert.equal(await status("User", "/private"), 401);
});
