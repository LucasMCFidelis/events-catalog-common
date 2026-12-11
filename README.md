# @lucasmcfidelis/events-catalog-common

Funções compartilhadas pelos serviços (Fastify) do Catálogo de Eventos.

| Export | O que faz |
|---|---|
| `authMiddleware` | Valida o Bearer token no AuthService e preenche `request.user` |
| `authorizeUserById` | Libera Admin ou o dono de `?userId=` |
| `checkRole(role)` | Exige um papel específico |
| `handleError`, `handleAxiosError` | Respostas de erro padronizadas |
| `resolveServiceUrl(nome)` | Lê `<NOME>_SERVICE_URL_DEV` ou `_PROD` |
| `getMockScenario(request, serviço)` | Lê o header de cenário de mock |
| `schemaId`, `ErrorResponse`, `UserTokenPayload` | Validação de UUID v4 e tipos |

## Instalação

```bash
npm install https://github.com/LucasMCFidelis/events-catalog-common/releases/download/v1.0.0/lucasmcfidelis-events-catalog-common-1.0.0.tgz
```

O serviço precisa ter `fastify`, `axios` e `joi` instalados.

## Uso

```ts
import { authMiddleware, authorizeUserById, checkRole } from "@lucasmcfidelis/events-catalog-common";

server.delete("/", { preHandler: [authMiddleware, authorizeUserById] }, handler);
server.put("/admin", { preHandler: [authMiddleware, checkRole("Admin")] }, handler);
```

Variáveis de ambiente: `NODE_ENV`, `AUTH_SERVICE_URL_DEV` / `AUTH_SERVICE_URL_PROD` e `ACTIVE_MOCK` (opcional).

## Nova versão

```bash
npm version patch        # ou minor / major
git push --follow-tags   # o workflow testa, empacota e publica a release
```

Depois, cada serviço atualiza a URL quando quiser adotar a versão.
