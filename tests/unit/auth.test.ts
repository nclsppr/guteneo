import { authorizeBelvedere } from "../../apps/api/src/belvedere";
import type { Env } from "../../apps/api/src/env";
import { readFile, readdir } from "node:fs/promises";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { Miniflare, convertV4MiniflareOptions } from "miniflare";
import { discoverAuthorizationServerMetadata } from "@modelcontextprotocol/client";
import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT } from "jose";
import {
  authenticateBrowser,
  authenticateMcp,
  authFailureRedirect,
  AuthError,
  handleAuthRoute,
  hashSecret,
  hasMfa,
  hasVerifiedAccount,
  authenticationPolicy,
  isLocalSimulation,
  MCP_SCOPES,
  protectedResourceMetadata,
  requireSameOrigin,
  requireScope,
  safeReturnPath,
  validateAuth0Token,
  type AuthEnv,
} from "../../apps/api/src/auth";
import {
  handleMcp,
  MCP_LIMITS,
  type McpServices,
} from "../../apps/api/src/mcp";
import { recordSuccessfulConnectionTool } from "../../apps/api/src/connection-observations";
import { DomainService } from "../../packages/domain/src/index";
import worker from "../../apps/api/src/index";
import { DocumentService } from "../../apps/api/src/documents";
import { authenticatePersonalBrowser } from "../../apps/api/src/auth";
import { handlePersonalAccountRoute } from "../../apps/api/src/personal-auth";

let mf: Miniflare;
let env: AuthEnv;
const origin = "http://localhost:8787";
const request = (
  path: string,
  method = "GET",
  body?: unknown,
  headers: Record<string, string> = {},
) =>
  new Request(`${origin}${path}`, {
    method,
    headers: {
      Origin: origin,
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
const keyPair = await generateKeyPair("RS256");
const jwk = {
  ...(await exportJWK(keyPair.publicKey)),
  kid: "auth-test-key",
  alg: "RS256",
  use: "sig",
};
const issuer = "https://guteneo-identity-test.auth0.example/";
const realEnv = () => ({
  ...env,
  AUTH0_DOMAIN: new URL(issuer).hostname,
  AUTH0_CLIENT_ID: "guteneo-browser",
  AUTH0_CLIENT_SECRET: "fixture-confidential-client",
  AUTH0_AUDIENCE: `${origin}/mcp`,
});
async function token(audience: string, claims: Record<string, unknown> = {}) {
  return new SignJWT({ sub: "auth0|test-member", ...claims })
    .setProtectedHeader({ alg: "RS256", kid: jwk.kid })
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(keyPair.privateKey);
}
const betaEnv = () => ({
  ...realEnv(),
  MODE: "production",
  AUTH0_AUTH_POLICY: "verified_email",
});
/** Tests of workshop authority explicitly request the sending service after
 * account login. Signup itself never manufactures a workshop or credit. */
async function withExplicitWorkspace(
  response: Response | null,
  currentEnv: AuthEnv,
) {
  if (!response) return response;
  const cookie = response.headers
    .get("Set-Cookie")
    ?.match(/guteneo_session=[^;,]+/)?.[0];
  if (!cookie) return response;
  const principal = await authenticatePersonalBrowser(
    request("/api/personal/session", "GET", undefined, { Cookie: cookie }),
    currentEnv,
  );
  const existing = await currentEnv.DB.prepare(
    "SELECT 1 FROM memberships WHERE user_id=?",
  )
    .bind(principal.userId)
    .first();
  if (existing) return response;
  const created = await handlePersonalAccountRoute(
    request(
      "/api/personal/workspace",
      "POST",
      { name: "Mon espace" },
      { Cookie: cookie, "X-CSRF-Token": principal.csrfToken },
    ),
    currentEnv,
  );
  const headers = new Headers(response.headers);
  headers.set("Set-Cookie", created!.headers.get("Set-Cookie")!);
  return new Response(null, { status: response.status, headers });
}
async function signedBetaLogin(
  idChanges: Record<string, unknown> = {},
  accessChanges: Record<string, unknown> = {},
  options: {
    path?: string;
    subject?: string;
    headers?: Record<string, string>;
  } = {},
) {
  const configured = betaEnv();
  const started = await handleAuthRoute(
    request(options.path ?? "/auth/signup", "GET", undefined, options.headers),
    configured,
  );
  const destination = new URL(started!.headers.get("Location")!);
  const sub = options.subject ?? `auth0|beta-${crypto.randomUUID()}`;
  const claims = {
    sub,
    email: "verified-fixture@example.test",
    email_verified: true,
    amr: ["pwd"],
    "https://guteneo.com/verified_account": true,
  };
  const idToken = await token("guteneo-browser", {
    ...claims,
    nonce: destination.searchParams.get("nonce"),
    ...idChanges,
  });
  const accessToken = await token(`${origin}/mcp`, {
    sub,
    client_id: "guteneo-browser",
    "https://guteneo.com/verified_account": true,
    ...accessChanges,
  });
  vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
    const target = input instanceof Request ? input.url : String(input);
    if (target === `${issuer}oauth/token`)
      return Response.json({ id_token: idToken, access_token: accessToken });
    if (target === `${issuer}.well-known/jwks.json`)
      return Response.json({ keys: [jwk] });
    throw new Error("Unexpected fixture target");
  });
  const callback = request(
    `/auth/callback?state=${destination.searchParams.get("state")}&code=fixture-code`,
    "GET",
    undefined,
    { Cookie: started!.headers.get("Set-Cookie")!.split(";")[0] },
  );
  return {
    configured,
    sub,
    destination,
    callback,
    complete: async () =>
      withExplicitWorkspace(
        await handleAuthRoute(callback, configured),
        configured,
      ),
  };
}
async function login(organization = "atelier") {
  const response = await handleAuthRoute(
    request("/api/dev/login", "POST", { organization }),
    env,
  );
  const data = (await response!.json()) as {
    csrfToken: string;
    organization: { id: string };
  };
  return { data, cookie: response!.headers.get("Set-Cookie")!.split(";")[0] };
}
beforeAll(async () => {
  mf = new Miniflare(
    convertV4MiniflareOptions({
      name: "auth-tests",
      modules: true,
      script: 'export default {fetch(){return new Response("ok")}}',
      compatibilityDate: "2026-09-16",
      d1Databases: ["DB"],
    }),
  );
  const db = (await mf.getD1Database("DB")) as unknown as D1Database;
  env = {
    DB: db,
    ENVIRONMENT: "local",
    MODE: "simulation",
    APP_ORIGIN: origin,
  };
  // Use the actual migrations, not a hand-written fake database contract.
  const migrationNames = (
    await readdir(new URL("../../migrations/", import.meta.url))
  )
    .filter((n) => n.endsWith(".sql"))
    .sort();
  for (const filename of [
    ...migrationNames.map((name) => `migrations/${name}`),
    "scripts/seed.sql",
  ]) {
    const sql = await readFile(
      new URL(`../../${filename}`, import.meta.url),
      "utf8",
    );
    let statement = "";
    let trigger = false;
    for (const rawLine of sql.split("\n")) {
      const line = rawLine.trim();
      if (!line || line.startsWith("--")) continue;
      if (line.startsWith("CREATE TRIGGER") && !line.endsWith("END;"))
        trigger = true;
      statement += `${line}\n`;
      if ((trigger && line === "END;") || (!trigger && line.endsWith(";"))) {
        await db.prepare(statement).run();
        statement = "";
        trigger = false;
      }
    }
  }
});
afterEach(() => vi.restoreAllMocks());
afterAll(async () => {
  await mf?.dispose();
});

describe("production connection observations", () => {
  async function fixture(clientId = `opaque-${crypto.randomUUID()}`) {
    const flow = await signedBetaLogin();
    const completed = await flow.complete();
    const cookie = completed!.headers
      .get("Set-Cookie")!
      .match(/guteneo_session=[^;,]+/)![0];
    const browser = await authenticateBrowser(
      request("/api/connections", "GET", undefined, { Cookie: cookie }),
      flow.configured,
    );
    const headers = { Cookie: cookie, "X-CSRF-Token": browser.csrfToken };
    const signAccessToken = () =>
      token(`${origin}/mcp`, {
        sub: flow.sub,
        client_id: clientId,
        client_name: "ChatGPT",
        scope: "documents:read",
        "https://guteneo.com/verified_account": true,
      });
    let bearer = await signAccessToken();
    const authorization = () =>
      request(
        "/mcp",
        "POST",
        {},
        {
          Authorization: `Bearer ${bearer}`,
        },
      );
    const connections = async (configured: AuthEnv = flow.configured) => {
      const response = await handleAuthRoute(
        request("/api/connections", "GET", undefined, headers),
        configured,
      );
      return (
        (await response!.json()) as {
          items: Array<{
            id: string;
            client_id: string;
            status: string;
            verification: string;
            last_successful_tool_at: string | null;
            display_name: string | null;
            assistant: string | null;
          }>;
        }
      ).items;
    };
    const bind = async () => {
      const response = await handleAuthRoute(
        request("/api/connections", "POST", { clientId }, headers),
        flow.configured,
      );
      bearer = await signAccessToken();
      return response;
    };
    const services = (): McpServices => ({
      domain: new DomainService(env.DB, { mode: "production" }),
      documents: {
        async importFile() {
          throw new Error("Not used in this test");
        },
        async render() {
          throw new Error("Not used in this test");
        },
      },
      capabilities: () => ({ mode: "production", liveSendsEnabled: false }),
    });
    const rpc = async (
      method: string,
      params: unknown = {},
      dependencies = services(),
    ) => {
      const response = await handleMcp(
        request(
          "/mcp",
          "POST",
          {
            jsonrpc: "2.0",
            id: crypto.randomUUID(),
            method,
            params,
          },
          {
            Host: "localhost:8787",
            Authorization: `Bearer ${bearer}`,
            Accept: "application/json, text/event-stream",
            "MCP-Protocol-Version": "2025-11-25",
          },
        ),
        flow.configured,
        dependencies,
      );
      const raw = await response.text();
      const payload =
        raw.startsWith("event:") || raw.startsWith("data:")
          ? JSON.parse(
              raw
                .split("\n")
                .find((line) => line.startsWith("data:"))!
                .slice(5),
            )
          : JSON.parse(raw);
      expect(response.status, JSON.stringify(payload)).toBe(200);
      return payload;
    };
    return {
      ...flow,
      browser,
      headers,
      get authorization() {
        return authorization();
      },
      connections,
      bind,
      services,
      rpc,
    };
  }

  it("verifies only a successful authenticated tool call, without guessing the host or changing authority", async () => {
    const f = await fixture("chatgpt-looking-id");
    expect(await f.connections()).toEqual([]);
    await f.bind();
    const [initial] = await f.connections();
    expect(initial).toMatchObject({
      status: "active",
      verification: "unverified",
      last_successful_tool_at: null,
      display_name: null,
      assistant: null,
    });
    await authenticateMcp(f.authorization, f.configured);
    await f.rpc("tools/list");
    expect(await f.connections()).toEqual([initial]);
    for (const params of [
      { name: "get_document", arguments: {} },
      { name: "get_document", arguments: { documentId: crypto.randomUUID() } },
      {
        name: "cancel_dispatch",
        arguments: { dispatchId: crypto.randomUUID() },
      },
    ]) {
      const failed = await f.rpc("tools/call", params);
      expect(failed.result.isError).toBe(true);
      expect(await f.connections()).toEqual([initial]);
    }
    const connection = await env.DB.prepare(
      "SELECT * FROM authorized_connections WHERE id=?",
    )
      .bind(initial.id)
      .first();
    const now = new Date().toISOString();
    await env.DB.prepare(
      `INSERT INTO expert_approval_policies(connection_id,organization_id,user_id,enabled,revision,channels_json,max_per_dispatch_minor,max_daily_minor,max_daily_count,expires_at,created_at,updated_at) VALUES(?,?,?,1,1,'["fax"]',100,1000,10,?,?,?)`,
    )
      .bind(
        initial.id,
        f.browser.context.organizationId,
        f.browser.context.userId,
        new Date(Date.now() + 3600000).toISOString(),
        now,
        now,
      )
      .run();
    const policy = await env.DB.prepare(
      "SELECT * FROM expert_approval_policies WHERE connection_id=?",
    )
      .bind(initial.id)
      .first();
    const succeeded = await f.rpc("tools/call", {
      name: "get_capabilities",
      arguments: {},
    });
    expect(succeeded.result.structuredContent.ok).toBe(true);
    const [verified] = await f.connections();
    expect(verified).toMatchObject({
      ...initial,
      verification: "verified",
      last_successful_tool_at: expect.any(String),
    });
    expect(new Date(verified.last_successful_tool_at!).toISOString()).toBe(
      verified.last_successful_tool_at,
    );
    expect(
      await env.DB.prepare("SELECT * FROM authorized_connections WHERE id=?")
        .bind(initial.id)
        .first(),
    ).toEqual(connection);
    expect(
      await env.DB.prepare(
        "SELECT * FROM expert_approval_policies WHERE connection_id=?",
      )
        .bind(initial.id)
        .first(),
    ).toEqual(policy);
    expect(await f.connections()).toEqual([verified]);
    expect(
      await f.connections({ ...f.configured, MODE: "simulation" }),
    ).toEqual([{ ...initial }]);
  });

  it("does not verify invalid tool output and does not make a completed operation fail when evidence storage fails", async () => {
    const f = await fixture();
    const dependencies = f.services();
    vi.spyOn(dependencies.domain, "getDocument").mockResolvedValue({
      id: crypto.randomUUID(),
      organization_id: f.browser.context.organizationId,
      name: "fixture.pdf",
      sha256: "a".repeat(64),
      size: 0.5,
      pages: 1,
      status: "ready",
      source: "import",
      storage_key: "fixture",
      created_at: new Date().toISOString(),
    });
    const invalid = await f.rpc(
      "tools/call",
      { name: "get_document", arguments: { documentId: crypto.randomUUID() } },
      dependencies,
    );
    expect(invalid.result.isError).toBe(true);
    expect((await f.connections())[0].verification).toBe("unverified");
    const prepare = env.DB.prepare.bind(env.DB);
    f.configured.DB = new Proxy(env.DB, {
      get(target, key) {
        if (key === "prepare")
          return (query: string) => {
            if (query.includes("UPDATE connection_tool_observations"))
              throw new Error("Evidence storage unavailable");
            return prepare(query);
          };
        const value = Reflect.get(target, key);
        return typeof value === "function" ? value.bind(target) : value;
      },
    });
    const succeeded = await f.rpc("tools/call", {
      name: "get_capabilities",
      arguments: {},
    });
    expect(succeeded.result.structuredContent.ok).toBe(true);
    expect((await f.connections())[0]).toMatchObject({
      verification: "unverified",
      last_successful_tool_at: null,
    });
  });

  it("invalidates evidence on reassociation and revocation, including in-flight requests with an old revision", async () => {
    const f = await fixture();
    const identity = await authenticateMcp(f.authorization, f.configured);
    await f.rpc("tools/call", { name: "get_capabilities", arguments: {} });
    expect((await f.connections())[0].verification).toBe("verified");
    await f.bind();
    await recordSuccessfulConnectionTool(f.configured, identity);
    expect((await f.connections())[0]).toMatchObject({
      verification: "unverified",
      last_successful_tool_at: null,
    });
    const refreshed = await authenticateMcp(f.authorization, f.configured);
    const id = refreshed.connectionObservation!.connectionId;
    const dependencies = f.services();
    dependencies.capabilities = async () => {
      // Renewing even at an identical clock instant advances the revision.
      await env.DB.prepare(
        "UPDATE authorized_connections SET updated_at=updated_at WHERE id=?",
      )
        .bind(id)
        .run();
      return { mode: "production" };
    };
    expect(
      (
        await f.rpc(
          "tools/call",
          { name: "get_capabilities", arguments: {} },
          dependencies,
        )
      ).result.structuredContent.ok,
    ).toBe(true);
    expect((await f.connections())[0].verification).toBe("unverified");
    await f.rpc("tools/call", { name: "get_capabilities", arguments: {} });
    expect((await f.connections())[0].verification).toBe("verified");
    await handleAuthRoute(
      request(`/api/connections/${id}`, "DELETE", undefined, f.headers),
      f.configured,
    );
    await recordSuccessfulConnectionTool(f.configured, refreshed);
    expect((await f.connections())[0]).toMatchObject({
      status: "revoked",
      verification: "unverified",
      last_successful_tool_at: null,
    });
    await expect(
      authenticateMcp(f.authorization, f.configured),
    ).rejects.toMatchObject({ code: "CONNECTION_REVOKED" });
  });

  it("keeps evidence tenant scoped and excludes simulated identities and organizations", async () => {
    const a = await fixture("same-opaque-client");
    const first = await authenticateMcp(a.authorization, a.configured);
    const b = await fixture("same-opaque-client");
    const second = await authenticateMcp(b.authorization, b.configured);
    await recordSuccessfulConnectionTool(a.configured, {
      ...first,
      context: second.context,
    });
    await recordSuccessfulConnectionTool(
      { ...a.configured, MODE: "simulation" },
      first,
    );
    await recordSuccessfulConnectionTool(a.configured, {
      ...first,
      connectionObservation: undefined,
    });
    expect((await a.connections())[0].verification).toBe("unverified");
    expect((await b.connections())[0].verification).toBe("unverified");
    await recordSuccessfulConnectionTool(a.configured, first);
    expect((await a.connections())[0].verification).toBe("verified");
    expect((await b.connections())[0].verification).toBe("unverified");
    await env.DB.prepare(
      "UPDATE organizations SET mode='simulation' WHERE id=?",
    )
      .bind(second.context.organizationId)
      .run();
    await recordSuccessfulConnectionTool(b.configured, second);
    expect((await b.connections())[0].verification).toBe("unverified");
    const bSnapshot = second.connectionObservation!;
    await expect(
      env.DB.prepare(
        "UPDATE connection_tool_observations SET organization_id=? WHERE connection_id=?",
      )
        .bind(first.context.organizationId, bSnapshot.connectionId)
        .run(),
    ).rejects.toThrow(/FOREIGN KEY/);
    expect(
      (await env.DB.prepare("PRAGMA foreign_key_check").all()).results,
    ).toEqual([]);
  });
});

describe("identity and authentication boundaries", () => {
  it("issues a real local DB session and requires origin + CSRF for mutations", async () => {
    const auth = await login();
    const session = await authenticateBrowser(
      request("/api/documents", "GET", undefined, { Cookie: auth.cookie }),
      env,
    );
    expect(session.context.organizationId).toBe("org_atelier");
    expect(session.context.actor).toBe("browser");
    await expect(
      authenticateBrowser(
        request("/api/documents", "POST", {}, { Cookie: auth.cookie }),
        env,
        true,
      ),
    ).rejects.toMatchObject({ code: "CSRF_REJECTED" });
    await expect(
      authenticateBrowser(
        request(
          "/api/documents",
          "POST",
          {},
          {
            Cookie: auth.cookie,
            "X-CSRF-Token": auth.data.csrfToken,
            Origin: "https://attacker.invalid",
          },
        ),
        env,
        true,
      ),
    ).rejects.toMatchObject({ code: "ORIGIN_REJECTED" });
    await expect(
      authenticateBrowser(
        request(
          "/api/documents",
          "POST",
          {},
          { Cookie: auth.cookie, "X-CSRF-Token": auth.data.csrfToken },
        ),
        env,
        true,
      ),
    ).resolves.toMatchObject({ context: { organizationId: "org_atelier" } });
  });
  it("does not accept a client organization header, forged cookie or removed membership", async () => {
    const auth = await login();
    const session = await authenticateBrowser(
      request("/api/documents", "GET", undefined, {
        Cookie: auth.cookie,
        "X-Organization-Id": "org_studio",
      }),
      env,
    );
    expect(session.context.organizationId).toBe("org_atelier");
    await expect(
      authenticateBrowser(
        request("/api/documents", "GET", undefined, {
          Cookie: "guteneo_session=forged",
        }),
        env,
      ),
    ).rejects.toMatchObject({ code: "AUTHENTICATION_REQUIRED" });
    await env.DB.prepare("DELETE FROM browser_sessions WHERE token_hash=?")
      .bind(session.tokenHash)
      .run();
    await expect(
      authenticateBrowser(
        request("/api/documents", "GET", undefined, { Cookie: auth.cookie }),
        env,
      ),
    ).rejects.toMatchObject({ code: "SESSION_EXPIRED" });
  });
  it("development identity fails closed on public hosts, staging and production", async () => {
    for (const deniedEnv of [
      { ...env, ENVIRONMENT: "production" },
      { ...env, ENVIRONMENT: "staging" },
      { ...env, MODE: "production" },
    ]) {
      await expect(
        handleAuthRoute(
          request("/api/dev/login", "POST", { organization: "atelier" }),
          deniedEnv,
        ),
      ).rejects.toMatchObject({ code: "DEVELOPMENT_AUTH_FORBIDDEN" });
    }
    expect(
      isLocalSimulation(new Request("https://guteneo.com/api/dev/login"), env),
    ).toBe(false);
    expect(() =>
      requireSameOrigin(
        new Request(`${origin}/api/dev/login`, { method: "POST" }),
        env,
      ),
    ).toThrow();
  });
  it("stores only the session token hash and revokes the actual session on logout", async () => {
    const auth = await login();
    const raw = auth.cookie.split("=")[1];
    const row = await env.DB.prepare(
      "SELECT token_hash FROM browser_sessions WHERE token_hash=?",
    )
      .bind(await hashSecret(raw))
      .first<{ token_hash: string }>();
    expect(row?.token_hash).not.toBe(raw);
    await handleAuthRoute(
      request(
        "/api/logout",
        "POST",
        {},
        { Cookie: auth.cookie, "X-CSRF-Token": auth.data.csrfToken },
      ),
      env,
    );
    await expect(
      authenticateBrowser(
        request("/api/session", "GET", undefined, { Cookie: auth.cookie }),
        env,
      ),
    ).rejects.toMatchObject({ code: "SESSION_EXPIRED" });
  });
  it("mints a scoped short simulation MCP credential that is unusable remotely", async () => {
    const auth = await login("studio");
    const response = await handleAuthRoute(
      request(
        "/api/dev/mcp-token",
        "POST",
        {},
        { Cookie: auth.cookie, "X-CSRF-Token": auth.data.csrfToken },
      ),
      env,
    );
    const data = (await response!.json()) as { token: string };
    const identity = await authenticateMcp(
      request("/mcp", "POST", {}, { Authorization: `Bearer ${data.token}` }),
      env,
    );
    expect(identity.context).toMatchObject({
      organizationId: "org_studio",
      actor: "mcp",
    });
    expect(identity.scopes).toEqual(MCP_SCOPES);
    await expect(
      authenticateMcp(
        request("/mcp", "POST", {}, { Authorization: `Bearer ${data.token}` }),
        { ...env, ENVIRONMENT: "production" },
      ),
    ).rejects.toMatchObject({ code: "DEVELOPMENT_AUTH_FORBIDDEN" });
  });
  it("protects annual usage with current browser reporting rights and real OAuth read scope", async () => {
    const flow = await signedBetaLogin();
    const completed = await flow.complete();
    const cookie = completed!.headers.get("Set-Cookie")!.split(";")[0];
    const member = await env.DB.prepare(
      "SELECT m.organization_id,m.user_id FROM memberships m JOIN auth_identities i ON i.user_id=m.user_id WHERE i.subject=?",
    )
      .bind(flow.sub)
      .first<{ organization_id: string; user_id: string }>();
    const client = `annual-usage-${crypto.randomUUID()}`;
    const browserRead = () =>
      worker.fetch(
        request("/api/usage/activity", "GET", undefined, { Cookie: cookie }),
        flow.configured as Env,
      );
    const oauthRead = async (scope: string) =>
      worker.fetch(
        request("/api/usage/activity", "GET", undefined, {
          Authorization: `Bearer ${await token(`${origin}/mcp`, {
            sub: flow.sub,
            client_id: client,
            scope,
            "https://guteneo.com/verified_account": true,
          })}`,
        }),
        flow.configured as Env,
      );
    expect((await browserRead()).status).toBe(200);
    const deniedScope = await oauthRead("documents:read");
    expect(deniedScope.status).toBe(403);
    expect(await deniedScope.json()).toMatchObject({
      error: { code: "INSUFFICIENT_SCOPE" },
    });
    const authorized = await oauthRead("dispatches:read");
    expect(authorized.status).toBe(200);
    expect(await authorized.json()).toMatchObject({
      evidence: "production",
      timeZone: "UTC",
      days: [],
    });
    const remainingAdmin = `annual-admin-${crypto.randomUUID()}`;
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users(id,name,email,created_at) VALUES(?,'Fixture administrator','annual-admin@example.invalid',?)",
      ).bind(remainingAdmin, new Date().toISOString()),
      env.DB.prepare(
        "INSERT INTO memberships(organization_id,user_id,role,created_at) VALUES(?,?,'admin',?)",
      ).bind(member!.organization_id, remainingAdmin, new Date().toISOString()),
    ]);
    await env.DB.prepare(
      "UPDATE memberships SET role='supervisor',supervisor_can_report=0 WHERE organization_id=? AND user_id=?",
    )
      .bind(member!.organization_id, member!.user_id)
      .run();
    expect((await browserRead()).status).toBe(403);
    expect((await oauthRead("dispatches:read")).status).toBe(403);
    await env.DB.prepare(
      "UPDATE memberships SET supervisor_can_report=1 WHERE organization_id=? AND user_id=?",
    )
      .bind(member!.organization_id, member!.user_id)
      .run();
    expect((await browserRead()).status).toBe(200);
    expect((await oauthRead("dispatches:read")).status).toBe(200);
    await env.DB.prepare(
      "UPDATE memberships SET role='member',supervisor_can_report=0 WHERE organization_id=? AND user_id=?",
    )
      .bind(member!.organization_id, member!.user_id)
      .run();
    expect((await browserRead()).status).toBe(403);
    expect((await oauthRead("dispatches:read")).status).toBe(403);
  });
  it("verifies signatures, audience, issuer and expiry with real signed JWTs", async () => {
    const keys = createLocalJWKSet({ keys: [jwk] });
    const good = await token(`${origin}/mcp`, { scope: "documents:write" });
    await expect(
      validateAuth0Token(good, realEnv(), "access", keys),
    ).resolves.toMatchObject({ sub: "auth0|test-member" });
    await expect(
      validateAuth0Token(
        good,
        { ...realEnv(), AUTH0_AUDIENCE: "https://another-api.invalid" },
        "access",
        keys,
      ),
    ).rejects.toMatchObject({ code: "TOKEN_INVALID" });
    await expect(
      validateAuth0Token(
        good,
        { ...realEnv(), AUTH0_DOMAIN: "other-tenant.auth0.example" },
        "access",
        keys,
      ),
    ).rejects.toMatchObject({ code: "TOKEN_INVALID" });
    await expect(
      validateAuth0Token(
        `${good.slice(0, -10)}tampered`,
        realEnv(),
        "access",
        keys,
      ),
    ).rejects.toMatchObject({ code: "TOKEN_INVALID" });
    const expired = await new SignJWT({ sub: "auth0|test-member" })
      .setProtectedHeader({ alg: "RS256", kid: jwk.kid })
      .setIssuer(issuer)
      .setAudience(`${origin}/mcp`)
      .setIssuedAt(1)
      .setExpirationTime(2)
      .sign(keyPair.privateKey);
    await expect(
      validateAuth0Token(expired, realEnv(), "access", keys),
    ).rejects.toMatchObject({ code: "TOKEN_INVALID" });
    const longLived = await new SignJWT({ sub: "auth0|test-member" })
      .setProtectedHeader({ alg: "RS256", kid: jwk.kid })
      .setIssuer(issuer)
      .setAudience(`${origin}/mcp`)
      .setIssuedAt()
      .setExpirationTime("1d")
      .sign(keyPair.privateKey);
    await expect(
      validateAuth0Token(longLived, realEnv(), "access", keys),
    ).rejects.toMatchObject({ code: "TOKEN_INVALID" });
  });
  it("enforces tool scope and trusted MFA claims", () => {
    expect(() =>
      requireScope({ scopes: ["dispatches:read"] }, "dispatches:send"),
    ).toThrow();
    expect(hasMfa({ amr: ["pwd"] })).toBe(false);
    expect(hasMfa({ amr: ["pwd", "mfa"] })).toBe(true);
    expect(hasMfa({ "https://guteneo.com/mfa": true })).toBe(true);
    expect(hasMfa({ user_confirmed: true })).toBe(false);
  });
  it("creates PKCE-bound login state, rejects foreign browser state and advertises Auth0 discovery", async () => {
    const response = await handleAuthRoute(
      request("/auth/login?returnTo=%2Fapp%2Fdocuments"),
      realEnv(),
    );
    const destination = new URL(response!.headers.get("Location")!);
    expect(destination.origin).toBe(new URL(issuer).origin);
    expect(destination.searchParams.get("code_challenge_method")).toBe("S256");
    expect(destination.searchParams.get("code_challenge")).toHaveLength(43);
    const state = destination.searchParams.get("state")!;
    await expect(
      handleAuthRoute(
        request(`/auth/callback?state=${state}&code=test`, "GET", undefined, {
          Cookie: "guteneo_login=foreign-browser",
        }),
        realEnv(),
      ),
    ).rejects.toMatchObject({ code: "LOGIN_STATE_INVALID" });
    const discovery = (await protectedResourceMetadata(realEnv()).json()) as {
      resource: string;
      authorization_servers: string[];
    };
    expect(discovery.resource).toBe(`${origin}/mcp`);
    expect(discovery.authorization_servers).toEqual([issuer]);
    for (const path of [
      "//attacker.invalid",
      "/\\attacker.invalid",
      "/\t/attacker.invalid",
      "https://attacker.invalid",
    ])
      expect(safeReturnPath(path)).toBe("/#/app");
  });
  it.each(["login", "signup"])(
    "recovers %s errors in the chosen language and safe deep route without forwarding secrets",
    async (action) => {
      const target =
        "/#/app/prepare?entry=direct&channel=postal&document=doc_fixture&token=private-invitation&recipient=private-recipient&url=https%3A%2F%2Fprivate.invalid";
      const response = await worker.fetch(
        request(
          `/auth/${action}?locale=lb&returnTo=${encodeURIComponent(target)}`,
        ),
        env as Env,
      );
      expect(response.status).toBe(302);
      const destination = new URL(response.headers.get("Location")!);
      expect(destination.origin).toBe(origin);
      expect(destination.pathname).toBe("/");
      expect(destination.search).toBe("?auth=IDENTITY_NOT_CONFIGURED&lang=lb");
      expect(destination.hash).toBe(
        "#/app/prepare?entry=direct&channel=postal&document=doc_fixture",
      );
      expect(destination.href).not.toMatch(/private-|returnTo|token=/);
    },
  );
  it("bounds recovery routes and does not trust callback query parameters before state validation", () => {
    for (const target of [
      "//attacker.invalid/#/app/documents",
      "/\\attacker.invalid/#/app/documents",
      "https://attacker.invalid/#/app/documents",
      "/invitation#token=private-invitation",
      "/auth/mobile/authorize?state=private-native-state",
      "/belvedere/private-slug#jobs",
    ]) {
      const destination = new URL(
        authFailureRedirect(
          request(
            `/auth/login?locale=de&returnTo=${encodeURIComponent(target)}`,
          ),
          env,
          "LOGIN_STATE_INVALID",
        ),
      );
      expect(destination.origin).toBe(origin);
      expect(destination.hash).toBe("#/app");
      expect(destination.searchParams.get("lang")).toBe("de");
      expect(destination.href).not.toContain("private-");
    }
    const callback = new URL(
      authFailureRedirect(
        request(
          "/auth/callback?locale=en&ui_locales=en&returnTo=%2F%23%2Fapp%2Faccount",
          "GET",
          undefined,
          { "Accept-Language": "de-LU" },
        ),
        env,
        "LOGIN_STATE_INVALID",
      ),
    );
    expect(callback.hash).toBe("#/app");
    expect(callback.searchParams.get("lang")).toBe("de");
  });
  it.each([
    [
      "/#/app/account?connection=con_fixture",
      "#/app/account?connection=con_fixture",
    ],
    ["/#/app/templates?new=blank", "#/app/templates?new=blank"],
    [
      "/#/app/prepare?entry=other&channel=other&document=https%3A%2F%2Fprivate.invalid",
      "#/app/prepare",
    ],
    ["/#/app/dispatches?group=unknown", "#/app/dispatches"],
    ["/#http://[", "#/app"],
    ["/#//[", "#/app"],
    ["/#/app@https://[", "#/app"],
    [`/#/app/documents?document=${"x".repeat(121)}`, "#/app/documents"],
    [`/#/app/${"x".repeat(513)}`, "#/app"],
  ])("bounds recovery navigation for %s", (target, hash) => {
    const destination = new URL(
      authFailureRedirect(
        request(`/auth/login?returnTo=${encodeURIComponent(target)}`),
        env,
        "LOGIN_STATE_INVALID",
      ),
    );
    expect(destination.hash).toBe(hash);
  });
  it("also preserves recovery language and entry through the configuration preflight", async () => {
    const response = await worker.fetch(
      request(
        `/auth/signup?locale=en&returnTo=${encodeURIComponent("/app/prepare?entry=direct")}`,
      ),
      { ...env, ENVIRONMENT: "production", MODE: "production" } as Env,
    );
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe(
      `${origin}/?auth=IDENTITY_NOT_CONFIGURED&lang=en#/app/prepare?entry=direct`,
    );
  });
  it.each([
    "/.well-known/oauth-protected-resource",
    "/.well-known/oauth-protected-resource/mcp",
  ])(
    "discovers the exact Auth0 issuer from %s with the official MCP client and rejects issuer drift",
    async (path) => {
      const response = await handleAuthRoute(request(path), realEnv());
      expect(response?.status).toBe(200);
      const resourceMetadata = (await response!.json()) as {
        resource: string;
        authorization_servers: string[];
      };
      expect(resourceMetadata.resource).toBe(`${origin}/mcp`);
      const authorizationServer = resourceMetadata.authorization_servers[0];
      const authorizationMetadata = {
        issuer,
        authorization_endpoint: `${issuer}authorize`,
        token_endpoint: `${issuer}oauth/token`,
        response_types_supported: ["code"],
        code_challenge_methods_supported: ["S256"],
      };
      const fetchFn = vi.fn(
        async (input: RequestInfo | URL, init?: RequestInit) => {
          const target = input instanceof Request ? input.url : String(input);
          expect(target).toBe(
            `${issuer}.well-known/oauth-authorization-server`,
          );
          expect(init?.method ?? "GET").toBe("GET");
          return Response.json(authorizationMetadata);
        },
      );
      await expect(
        discoverAuthorizationServerMetadata(authorizationServer, { fetchFn }),
      ).resolves.toMatchObject({ issuer });
      expect(fetchFn).toHaveBeenCalledTimes(1);

      const foreignIssuer = "https://other-tenant.auth0.example/";
      fetchFn.mockResolvedValueOnce(
        Response.json({ ...authorizationMetadata, issuer: foreignIssuer }),
      );
      await expect(
        discoverAuthorizationServerMetadata(authorizationServer, { fetchFn }),
      ).rejects.toMatchObject({
        name: "IssuerMismatchError",
        kind: "metadata",
        expected: issuer,
        received: foreignIssuer,
      });
    },
  );
  it("keeps signup personal and grants one shared welcome credit only after explicit workshop creation", async () => {
    const configured = { ...realEnv(), MODE: "production" as const };
    const response = await handleAuthRoute(request("/auth/login"), configured);
    const destination = new URL(response!.headers.get("Location")!);
    const state = destination.searchParams.get("state")!;
    const nonce = destination.searchParams.get("nonce")!;
    const callbackCookie = response!.headers.get("Set-Cookie")!.split(";")[0];
    let idToken = await token("guteneo-browser", {
      nonce,
      name: "Fixture user",
      email: "fixture@example.test",
      email_verified: true,
      amr: ["pwd", "mfa"],
    });
    const accessToken = await token(`${origin}/mcp`, {
      client_id: "guteneo-browser",
    });
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (input, options) => {
        const target = input instanceof Request ? input.url : String(input);
        if (target === `${issuer}oauth/token`) {
          const body = JSON.parse(options!.body as string);
          expect(body.code_verifier).toHaveLength(43);
          expect(body.grant_type).toBe("authorization_code");
          return Response.json({
            id_token: idToken,
            access_token: accessToken,
          });
        }
        if (target === `${issuer}.well-known/jwks.json`)
          return Response.json({ keys: [jwk] });
        throw new Error("Unexpected network target");
      });
    const callbackRequest = request(
      `/auth/callback?state=${state}&code=fixture-code`,
      "GET",
      undefined,
      { Cookie: callbackCookie },
    );
    const callback = await handleAuthRoute(callbackRequest, configured);
    expect(callback?.status).toBe(302);
    expect(callback!.headers.get("Location")).toBe(`${origin}/#/app`);
    expect(fetchSpy).toHaveBeenCalled();
    const user = await env.DB.prepare(
      "SELECT user_id FROM auth_identities WHERE subject=?",
    )
      .bind("auth0|test-member")
      .first<{ user_id: string }>();
    expect(
      await env.DB.prepare("SELECT count(*) n FROM memberships WHERE user_id=?")
        .bind(user!.user_id)
        .first(),
    ).toEqual({ n: 0 });
    expect(
      await env.DB.prepare(
        "SELECT count(*) n FROM personal_workspace_creations WHERE user_id=?",
      )
        .bind(user!.user_id)
        .first(),
    ).toEqual({ n: 0 });
    await withExplicitWorkspace(callback, configured);
    const budgets = await env.DB.prepare(
      "SELECT limit_count,limit_minor FROM usage WHERE organization_id IN (SELECT organization_id FROM memberships WHERE user_id=?)",
    )
      .bind(user!.user_id)
      .all<{ limit_count: number; limit_minor: number }>();
    expect(budgets.results).toHaveLength(3);
    expect(
      budgets.results.every(
        (v) => v.limit_count === 10000 && v.limit_minor === 5000,
      ),
    ).toBe(true);
    const grants = () =>
      env.DB.prepare(
        "SELECT g.organization_id,g.amount_minor FROM welcome_credit_grants g JOIN memberships m ON m.organization_id=g.organization_id WHERE m.user_id=?",
      )
        .bind(user!.user_id)
        .all<{ organization_id: string; amount_minor: number }>();
    const firstGrant = await grants();
    expect(firstGrant.results).toHaveLength(1);
    expect(firstGrant.results[0].amount_minor).toBe(5000);
    const channels = await env.DB.prepare(
      "SELECT enabled FROM channel_controls WHERE organization_id=?",
    )
      .bind(firstGrant.results[0].organization_id)
      .all<{ enabled: number }>();
    expect(channels.results).toHaveLength(3);
    expect(channels.results.every((channel) => channel.enabled === 0)).toBe(
      true,
    );

    const again = await handleAuthRoute(request("/auth/login"), configured);
    const next = new URL(again!.headers.get("Location")!);
    idToken = await token("guteneo-browser", {
      nonce: next.searchParams.get("nonce"),
      name: "Fixture user",
      email: "fixture@example.test",
      email_verified: true,
      amr: ["pwd", "mfa"],
    });
    expect(
      (
        await handleAuthRoute(
          request(
            `/auth/callback?state=${next.searchParams.get("state")}&code=second-fixture-code`,
            "GET",
            undefined,
            { Cookie: again!.headers.get("Set-Cookie")!.split(";")[0] },
          ),
          configured,
        )
      )?.status,
    ).toBe(302);
    expect((await grants()).results).toEqual(firstGrant.results);
    await expect(
      handleAuthRoute(callbackRequest, configured),
    ).rejects.toMatchObject({ code: "LOGIN_STATE_INVALID" });
  });
  it("binds Belvédère privilege to the signed verified callback and preserves proof on session rotation", async () => {
    const flow = await signedBetaLogin({ email: "Nicolas@Pieper.fr" });
    const completed = await flow.complete();
    const cookie = completed!.headers
      .get("Set-Cookie")!
      .match(/guteneo_session=[^;,]+/)![0];
    const session = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: cookie }),
      flow.configured,
    );
    const proof = await env.DB.prepare(
      "SELECT issuer,subject,verified_email,authenticated_at FROM browser_identity_evidence WHERE token_hash=?",
    )
      .bind(session.tokenHash)
      .first();
    expect(proof).toMatchObject({
      issuer,
      subject: flow.sub,
      verified_email: "nicolas@pieper.fr",
    });
    const towerEnv = {
      ...flow.configured,
      ENVIRONMENT: "production",
      BELVEDERE_SECRET_SLUG: "fixture-secret-route-abcdefghijklmnopqrstuvwxyz",
    } as Env;
    expect(
      await authorizeBelvedere(
        request(
          "/belvedere/fixture-secret-route-abcdefghijklmnopqrstuvwxyz",
          "GET",
          undefined,
          { Cookie: `__Host-${cookie}` },
        ),
        towerEnv,
      ),
    ).toBe(session.context.userId);
    const nextOrg = `org_${crypto.randomUUID()}`;
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO organizations(id,name,mode,created_at) VALUES(?,'Second verified atelier','production',?)",
      ).bind(nextOrg, new Date().toISOString()),
      env.DB.prepare(
        "INSERT INTO memberships(organization_id,user_id,role,created_at) VALUES(?,?,'admin',?)",
      ).bind(nextOrg, session.context.userId, new Date().toISOString()),
    ]);
    const switched = await handleAuthRoute(
      request(
        "/api/account/workspace",
        "POST",
        { organizationId: nextOrg },
        { Cookie: cookie, "X-CSRF-Token": session.csrfToken },
      ),
      flow.configured,
    );
    const nextCookie = switched!.headers.get("Set-Cookie")!.split(";")[0];
    const next = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: nextCookie }),
      flow.configured,
    );
    expect(
      await env.DB.prepare(
        "SELECT issuer,subject,verified_email,authenticated_at FROM browser_identity_evidence WHERE token_hash=?",
      )
        .bind(next.tokenHash)
        .first(),
    ).toEqual(proof);
    expect(
      await env.DB.prepare(
        "SELECT 1 FROM browser_identity_evidence WHERE token_hash=?",
      )
        .bind(session.tokenHash)
        .first(),
    ).toBeNull();
    expect(
      await authorizeBelvedere(
        request(
          "/belvedere/fixture-secret-route-abcdefghijklmnopqrstuvwxyz",
          "GET",
          undefined,
          { Cookie: `__Host-${nextCookie}` },
        ),
        towerEnv,
      ),
    ).toBe(session.context.userId);
  });
  it("switches only between current memberships and rotates the browser session", async () => {
    const original = await login();
    await env.DB.prepare(
      "INSERT INTO memberships(organization_id,user_id,role,created_at) VALUES('org_studio','user_atelier','viewer',?)",
    )
      .bind(new Date().toISOString())
      .run();
    const session = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: original.cookie }),
      env,
    );
    const available = await handleAuthRoute(
      request("/api/account/workspaces", "GET", undefined, {
        Cookie: original.cookie,
      }),
      env,
    );
    const list = (await available!.json()) as {
      items: { id: string; role: string; current: boolean }[];
    };
    expect(list.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "org_atelier",
          role: "admin",
          current: true,
        }),
        expect.objectContaining({
          id: "org_studio",
          role: "viewer",
          current: false,
        }),
      ]),
    );
    const headers = {
      Cookie: original.cookie,
      "X-CSRF-Token": session.csrfToken,
    };
    await expect(
      handleAuthRoute(
        request(
          "/api/account/workspace",
          "POST",
          { organizationId: "org_foreign" },
          headers,
        ),
        env,
      ),
    ).rejects.toMatchObject({ code: "MEMBERSHIP_REQUIRED" });
    const switched = await handleAuthRoute(
      request(
        "/api/account/workspace",
        "POST",
        { organizationId: "org_studio" },
        headers,
      ),
      env,
    );
    const nextCookie = switched!.headers.get("Set-Cookie")!.split(";")[0];
    const next = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: nextCookie }),
      env,
    );
    expect(next.context).toMatchObject({
      organizationId: "org_studio",
      role: "viewer",
    });
    await expect(
      authenticateBrowser(
        request("/api/session", "GET", undefined, { Cookie: original.cookie }),
        env,
      ),
    ).rejects.toMatchObject({ code: "SESSION_EXPIRED" });
    await env.DB.prepare("DELETE FROM browser_sessions WHERE token_hash=?")
      .bind(next.tokenHash)
      .run();
    await env.DB.prepare(
      "DELETE FROM memberships WHERE organization_id='org_studio' AND user_id='user_atelier'",
    ).run();
  });
  it("does not recreate a session if access is revoked during a workspace switch", async () => {
    const original = await login();
    await env.DB.prepare(
      "INSERT INTO memberships(organization_id,user_id,role,created_at) VALUES('org_studio','user_atelier','viewer',?)",
    )
      .bind(new Date().toISOString())
      .run();
    const session = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: original.cookie }),
      env,
    );
    const db = env.DB;
    let revoked = false;
    const wrapped = new Proxy(db, {
      get(target, property) {
        if (property === "batch")
          return async (statements: D1PreparedStatement[]) => {
            if (!revoked) {
              revoked = true;
              await db
                .prepare("DELETE FROM browser_sessions WHERE token_hash=?")
                .bind(session.tokenHash)
                .run();
            }
            return db.batch(statements);
          };
        const value = Reflect.get(target, property);
        return typeof value === "function" ? value.bind(target) : value;
      },
    });
    await expect(
      handleAuthRoute(
        request(
          "/api/account/workspace",
          "POST",
          { organizationId: "org_studio" },
          { Cookie: original.cookie, "X-CSRF-Token": session.csrfToken },
        ),
        { ...env, DB: wrapped },
      ),
    ).rejects.toMatchObject({ code: "ACCESS_CHANGED" });
    expect(
      await db
        .prepare(
          "SELECT count(*) n FROM browser_sessions WHERE organization_id='org_studio' AND user_id='user_atelier'",
        )
        .first(),
    ).toEqual({ n: 0 });
    await db
      .prepare(
        "DELETE FROM memberships WHERE organization_id='org_studio' AND user_id='user_atelier'",
      )
      .run();
  });
  async function invitationLoginFixture(role = "supervisor") {
    const id = crypto.randomUUID();
    const organizationId = `org_invite_${id}`;
    const inviterId = `usr_inviter_${id}`;
    const invitationId = `invite_${id}`;
    const rawToken = btoa(
      String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))),
    )
      .replaceAll("+", "-")
      .replaceAll("/", "_")
      .replaceAll("=", "");
    const email = `collaborator-${id}@example.test`;
    const timestamp = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users(id,name,email,created_at) VALUES(?,?,?,?)",
      ).bind(
        inviterId,
        "Invitation administrator",
        `owner-${id}@example.test`,
        timestamp,
      ),
      env.DB.prepare(
        "INSERT INTO organizations(id,name,mode,created_at) VALUES(?,?,'production',?)",
      ).bind(organizationId, "Inviting atelier", timestamp),
      env.DB.prepare(
        "INSERT INTO memberships(organization_id,user_id,role,created_at) VALUES(?,?,'admin',?)",
      ).bind(organizationId, inviterId, timestamp),
      env.DB.prepare(
        "INSERT INTO workspace_invitations(id,organization_id,email,token_hash,role,supervisor_can_approve,supervisor_can_report,invited_by,status,delivery_status,created_at,expires_at) VALUES(?,?,?,?,?,?,0,?,'pending','sent',?,?)",
      ).bind(
        invitationId,
        organizationId,
        email,
        await hashSecret(rawToken),
        role,
        Number(role === "supervisor"),
        inviterId,
        timestamp,
        new Date(Date.now() + 86400000).toISOString(),
      ),
    ]);
    const handoff = await handleAuthRoute(
      request("/auth/invitation", "POST", { token: rawToken }),
      betaEnv(),
    );
    expect(handoff?.status).toBe(200);
    const invitationCookie = handoff!.headers.get("Set-Cookie")!.split(";")[0];
    return { organizationId, invitationId, email, rawToken, invitationCookie };
  }
  it("enrols an invited verified identity directly in its atelier with only the assigned rights", async () => {
    const invitation = await invitationLoginFixture();
    const before = await env.DB.prepare(
      "SELECT count(*) n FROM organizations",
    ).first<{ n: number }>();
    const flow = await signedBetaLogin(
      { email: invitation.email },
      {},
      { headers: { Cookie: invitation.invitationCookie } },
    );
    const transaction = await env.DB.prepare(
      "SELECT invitation_token_hash FROM auth_transactions WHERE state_hash=?",
    )
      .bind(await hashSecret(flow.destination.searchParams.get("state")!))
      .first<{ invitation_token_hash: string }>();
    expect(transaction?.invitation_token_hash).toBe(
      await hashSecret(invitation.rawToken),
    );
    const result = await flow.complete();
    expect(result?.status).toBe(302);
    const sessionCookie = result!.headers
      .get("Set-Cookie")!
      .match(/guteneo_session=[^;,]+/)![0];
    const session = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: sessionCookie }),
      flow.configured,
    );
    expect(session.context).toMatchObject({
      organizationId: invitation.organizationId,
      role: "supervisor",
      supervisorCanApprove: true,
      supervisorCanReport: false,
    });
    expect(
      await env.DB.prepare("SELECT count(*) n FROM organizations").first(),
    ).toEqual(before);
    expect(
      (
        await env.DB.prepare(
          "SELECT organization_id FROM memberships WHERE user_id=?",
        )
          .bind(session.context.userId)
          .all()
      ).results,
    ).toEqual([{ organization_id: invitation.organizationId }]);
    expect(
      await env.DB.prepare(
        "SELECT status,accepted_by FROM workspace_invitations WHERE id=?",
      )
        .bind(invitation.invitationId)
        .first(),
    ).toEqual({ status: "accepted", accepted_by: session.context.userId });
  });
  it("rejects invitation handoff from another origin or a bearer client", async () => {
    const input = { token: "a".repeat(43) };
    await expect(
      handleAuthRoute(
        request("/auth/invitation", "POST", input, {
          Origin: "https://foreign.invalid",
        }),
        betaEnv(),
      ),
    ).rejects.toMatchObject({ code: "ORIGIN_REJECTED" });
    await expect(
      handleAuthRoute(
        request("/auth/invitation", "POST", input, {
          Authorization: "Bearer fixture",
        }),
        betaEnv(),
      ),
    ).rejects.toMatchObject({ code: "BROWSER_REQUIRED" });
    await expect(
      handleAuthRoute(
        request("/auth/invitation", "POST", { ...input, role: "admin" }),
        betaEnv(),
      ),
    ).rejects.toMatchObject({ code: "INVALID_INPUT" });
  });
  it("does not create an account or atelier when the verified email differs from the invitation", async () => {
    const invitation = await invitationLoginFixture("member");
    const flow = await signedBetaLogin(
      { email: "wrong-recipient@example.test" },
      {},
      {
        path: "/auth/signup?locale=lb",
        headers: { Cookie: invitation.invitationCookie },
      },
    );
    const failed = await worker.fetch(flow.callback, flow.configured as Env);
    expect(failed.status).toBe(302);
    expect(failed.headers.get("Location")).toBe(
      `${origin}/?auth=INVITATION_EMAIL_MISMATCH&lang=lb#/app`,
    );
    expect(failed.headers.get("Location")).not.toContain(
      invitation.invitationCookie,
    );
    expect(
      await env.DB.prepare(
        "SELECT user_id FROM auth_identities WHERE subject=?",
      )
        .bind(flow.sub)
        .first(),
    ).toBeNull();
    expect(
      await env.DB.prepare(
        "SELECT status FROM workspace_invitations WHERE id=?",
      )
        .bind(invitation.invitationId)
        .first(),
    ).toEqual({ status: "pending" });
  });
  it("binds the invitation to PKCE state and refuses a revocation that occurs during sign-in", async () => {
    const invitation = await invitationLoginFixture("viewer");
    const other = await invitationLoginFixture("admin");
    const flow = await signedBetaLogin(
      { email: invitation.email },
      {},
      { headers: { Cookie: invitation.invitationCookie } },
    );
    await env.DB.prepare(
      "UPDATE workspace_invitations SET status='revoked',revoked_at=? WHERE id=?",
    )
      .bind(new Date().toISOString(), invitation.invitationId)
      .run();
    const headers = new Headers(flow.callback.headers);
    headers.set(
      "Cookie",
      `${headers.get("Cookie")}; ${other.invitationCookie}`,
    );
    await expect(
      handleAuthRoute(new Request(flow.callback, { headers }), flow.configured),
    ).rejects.toBeInstanceOf(Error);
    expect(
      await env.DB.prepare(
        "SELECT user_id FROM auth_identities WHERE subject=?",
      )
        .bind(flow.sub)
        .first(),
    ).toBeNull();
    expect(
      await env.DB.prepare(
        "SELECT status FROM workspace_invitations WHERE id=?",
      )
        .bind(other.invitationId)
        .first(),
    ).toEqual({ status: "pending" });
  });
  it("accepts a verified password signup in explicit free beta without manufacturing MFA", async () => {
    const flow = await signedBetaLogin();
    const result = await flow.complete();
    expect(result?.status).toBe(302);
    const cookie = result!.headers
      .get("Set-Cookie")!
      .match(/guteneo_session=[^;,]+/)![0];
    const session = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: cookie }),
      flow.configured,
    );
    expect(session).toMatchObject({
      mfa: false,
      verifiedAccount: true,
      simulation: false,
      context: { role: "admin" },
    });
    expect(
      await env.DB.prepare(
        "SELECT mfa,verified_account,is_development FROM browser_sessions WHERE token_hash=?",
      )
        .bind(session.tokenHash)
        .first(),
    ).toEqual({ mfa: 0, verified_account: 1, is_development: 0 });
    await expect(
      authenticateBrowser(
        request(
          "/api/account",
          "PATCH",
          {},
          { Cookie: cookie, "X-CSRF-Token": session.csrfToken },
        ),
        flow.configured,
        true,
      ),
    ).resolves.toMatchObject({ verifiedAccount: true });
    await expect(
      authenticateBrowser(
        request(
          "/api/account",
          "PATCH",
          {},
          {
            Cookie: cookie,
            "X-CSRF-Token": session.csrfToken,
            Origin: "https://attacker.invalid",
          },
        ),
        flow.configured,
        true,
      ),
    ).rejects.toMatchObject({ code: "ORIGIN_REJECTED" });
    await expect(
      authenticateBrowser(
        request("/api/session", "GET", undefined, { Cookie: cookie }),
        { ...flow.configured, AUTH0_AUTH_POLICY: undefined },
      ),
    ).rejects.toMatchObject({ code: "MFA_REQUIRED" });
    await env.DB.prepare(
      "UPDATE browser_sessions SET verified_account=0 WHERE token_hash=?",
    )
      .bind(session.tokenHash)
      .run();
    await expect(
      authenticateBrowser(
        request("/api/session", "GET", undefined, { Cookie: cookie }),
        flow.configured,
      ),
    ).rejects.toMatchObject({ code: "ACCOUNT_VERIFICATION_REQUIRED" });
  });
  it.each([
    {
      label: "mismatched signed access subject",
      id: { email: "nicolas@pieper.fr" },
      access: { sub: "auth0|mismatched-identity" },
      code: "LOGIN_STATE_INVALID",
    },
    {
      label: "missing ID proof",
      id: { "https://guteneo.com/verified_account": undefined },
      access: {},
      code: "ACCOUNT_VERIFICATION_REQUIRED",
    },
    {
      label: "string ID proof",
      id: { "https://guteneo.com/verified_account": "true" },
      access: {},
      code: "ACCOUNT_VERIFICATION_REQUIRED",
    },
    {
      label: "missing access proof",
      id: {},
      access: { "https://guteneo.com/verified_account": undefined },
      code: "ACCOUNT_VERIFICATION_REQUIRED",
    },
    {
      label: "false access proof",
      id: {},
      access: { "https://guteneo.com/verified_account": false },
      code: "ACCOUNT_VERIFICATION_REQUIRED",
    },
    {
      label: "unverified email despite custom proof",
      id: { email_verified: false },
      access: {},
      code: "EMAIL_VERIFICATION_REQUIRED",
    },
  ])(
    "free beta refuses $label before creating an account or grant",
    async ({ id, access, code }) => {
      const before = await env.DB.prepare(
        "SELECT (SELECT count(*) FROM browser_sessions) sessions,(SELECT count(*) FROM welcome_credit_grants) grants,(SELECT count(*) FROM browser_identity_evidence) proofs",
      ).first();
      const flow = await signedBetaLogin(id, access);
      await expect(flow.complete()).rejects.toMatchObject({ code });
      expect(
        await env.DB.prepare("SELECT 1 FROM auth_identities WHERE subject=?")
          .bind(flow.sub)
          .first(),
      ).toBeNull();
      expect(
        await env.DB.prepare(
          "SELECT (SELECT count(*) FROM browser_sessions) sessions,(SELECT count(*) FROM welcome_credit_grants) grants,(SELECT count(*) FROM browser_identity_evidence) proofs",
        ).first(),
      ).toEqual(before);
    },
  );
  it("requires the signed verified-account claim for MCP before binding a client, then preserves scope and revocation", async () => {
    const flow = await signedBetaLogin();
    await flow.complete();
    const client = "mcp-beta-" + crypto.randomUUID();
    const requestToken = async (claims: Record<string, unknown>) =>
      request("/mcp", "POST", undefined, {
        Authorization: `Bearer ${await token(`${origin}/mcp`, { sub: flow.sub, client_id: client, scope: "documents:read", ...claims })}`,
      });
    await expect(
      authenticateMcp(
        await requestToken({ amr: ["pwd", "mfa"] }),
        flow.configured,
      ),
    ).rejects.toMatchObject({ code: "ACCOUNT_VERIFICATION_REQUIRED" });
    expect(
      await env.DB.prepare(
        "SELECT 1 FROM authorized_connections WHERE client_id=?",
      )
        .bind(client)
        .first(),
    ).toBeNull();
    const authorized = await requestToken({
      "https://guteneo.com/verified_account": true,
    });
    const identity = await authenticateMcp(authorized, flow.configured);
    expect(identity.scopes).toEqual(["documents:read"]);
    expect(identity.context.role).toBe("admin");
    expect(() => requireScope(identity, "dispatches:send")).toThrow(AuthError);
    await env.DB.prepare(
      "UPDATE authorized_connections SET status='revoked' WHERE issuer=? AND user_id=? AND client_id=?",
    )
      .bind(issuer, identity.context.userId, client)
      .run();
    await expect(
      authenticateMcp(authorized, flow.configured),
    ).rejects.toMatchObject({ code: "CONNECTION_REVOKED" });
    // A later, independently signed access token models Auth0 renewal. A new
    // issuance time must never reactivate the locally revoked connection.
    const issuedAfterRevocation = Math.floor(Date.now() / 1000) + 1;
    const renewedToken = await new SignJWT({
      sub: flow.sub,
      client_id: client,
      scope: "documents:read offline_access",
      "https://guteneo.com/verified_account": true,
    })
      .setProtectedHeader({ alg: "RS256", kid: jwk.kid })
      .setIssuer(issuer)
      .setAudience(`${origin}/mcp`)
      .setIssuedAt(issuedAfterRevocation)
      .setExpirationTime(issuedAfterRevocation + 3600)
      .sign(keyPair.privateKey);
    await expect(
      authenticateMcp(
        request("/mcp", "POST", undefined, {
          Authorization: `Bearer ${renewedToken}`,
        }),
        flow.configured,
      ),
    ).rejects.toMatchObject({ code: "CONNECTION_REVOKED" });
    expect(
      await env.DB.prepare(
        "SELECT status FROM authorized_connections WHERE issuer=? AND user_id=? AND client_id=?",
      )
        .bind(issuer, identity.context.userId, client)
        .first(),
    ).toEqual({ status: "revoked" });
  });
  it("treats a passkey method as informational, and keeps legacy and invalid policies fail-closed", () => {
    expect(
      hasMfa({
        amr: ["passkey"],
        "https://guteneo.com/verified_account": true,
      }),
    ).toBe(false);
    expect(hasVerifiedAccount({ email_verified: true, amr: ["passkey"] })).toBe(
      false,
    );
    expect(
      hasVerifiedAccount({ "https://guteneo.com/verified_account": true }),
    ).toBe(true);
    expect(
      hasVerifiedAccount({ "https://guteneo.com/verified_account": "true" }),
    ).toBe(false);
    expect(authenticationPolicy({})).toBe("verified_email_and_mfa");
    expect(() => authenticationPolicy({ AUTH0_AUTH_POLICY: "typo" })).toThrow(
      AuthError,
    );
  });
  it.each(["fr", "en", "de", "lb"])(
    "binds %s to the signup transaction and new account",
    async (locale) => {
      const flow = await signedBetaLogin(
        {},
        {},
        { path: `/auth/signup?locale=${locale}` },
      );
      expect(flow.destination.searchParams.get("ui_locales")).toBe(
        locale === "lb" ? "de" : locale,
      );
      expect(
        await env.DB.prepare(
          "SELECT preferred_locale FROM auth_transactions WHERE state_hash=?",
        )
          .bind(await hashSecret(flow.destination.searchParams.get("state")!))
          .first(),
      ).toEqual({ preferred_locale: locale });
      const completed = await flow.complete();
      expect(completed!.status).toBe(302);
      const account = await env.DB.prepare(
        "SELECT u.preferred_locale FROM users u JOIN auth_identities i ON i.user_id=u.id WHERE i.issuer=? AND i.subject=?",
      )
        .bind(issuer, flow.sub)
        .first();
      expect(account).toEqual({ preferred_locale: locale });
      const sessionCookie = completed!.headers
        .get("Set-Cookie")!
        .match(/guteneo_session=[^;,]+/)![0];
      const session = await handleAuthRoute(
        request("/api/session", "GET", undefined, { Cookie: sessionCookie }),
        flow.configured,
      );
      expect(await session!.json()).toMatchObject({
        user: { preferredLocale: locale },
      });
    },
  );
  it("keeps an existing account preference when a subsequent login requests another interface language", async () => {
    const first = await signedBetaLogin(
      {},
      {},
      { path: "/auth/signup?locale=lb" },
    );
    await first.complete();
    const second = await signedBetaLogin(
      {},
      {},
      {
        path: "/auth/login?locale=en",
        subject: first.sub,
      },
    );
    await second.complete();
    expect(
      await env.DB.prepare(
        "SELECT u.preferred_locale FROM users u JOIN auth_identities i ON i.user_id=u.id WHERE i.issuer=? AND i.subject=?",
      )
        .bind(issuer, first.sub)
        .first(),
    ).toEqual({ preferred_locale: "lb" });
  });
  it("refreshes only the signed identity's verified address while preserving their name, language and login evidence", async () => {
    const first = await signedBetaLogin(
      { email: "first@example.test" },
      {},
      { path: "/auth/signup?locale=lb" },
    );
    await first.complete();
    const identity = await env.DB.prepare(
      "SELECT user_id FROM auth_identities WHERE issuer=? AND subject=?",
    )
      .bind(issuer, first.sub)
      .first<{ user_id: string }>();
    await env.DB.prepare(
      "UPDATE users SET name='Chosen personal name' WHERE id=?",
    )
      .bind(identity!.user_id)
      .run();
    const second = await signedBetaLogin(
      { email: "Changed@Example.test", name: "Provider replacement" },
      {},
      {
        path: "/auth/login?intent=switch-account&locale=en",
        subject: first.sub,
      },
    );
    const completed = await second.complete();
    expect(
      await env.DB.prepare(
        "SELECT name,email,preferred_locale FROM users WHERE id=?",
      )
        .bind(identity!.user_id)
        .first(),
    ).toEqual({
      name: "Chosen personal name",
      email: "changed@example.test",
      preferred_locale: "lb",
    });
    const cookie = completed!.headers
      .get("Set-Cookie")!
      .match(/guteneo_session=[^;,]+/)![0];
    // The login email is bound to this signed browser login. A mutable contact
    // address cannot masquerade as a different authenticated account.
    await env.DB.prepare(
      "UPDATE users SET email='contact-only@example.test' WHERE id=?",
    )
      .bind(identity!.user_id)
      .run();
    const session = await handleAuthRoute(
      request("/api/session", "GET", undefined, { Cookie: cookie }),
      second.configured,
    );
    expect(await session!.json()).toMatchObject({
      user: {
        id: identity!.user_id,
        name: "Chosen personal name",
        email: "changed@example.test",
        preferredLocale: "lb",
        role: "admin",
      },
    });
    const current = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: cookie }),
      second.configured,
    );
    const nextOrg = `org_${crypto.randomUUID()}`;
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO organizations(id,name,mode,created_at) VALUES(?,'Another workshop','production',?)",
      ).bind(nextOrg, new Date().toISOString()),
      env.DB.prepare(
        "INSERT INTO memberships(organization_id,user_id,role,created_at) VALUES(?,?,'viewer',?)",
      ).bind(nextOrg, identity!.user_id, new Date().toISOString()),
    ]);
    const rotated = await handleAuthRoute(
      request(
        "/api/account/workspace",
        "POST",
        {
          organizationId: nextOrg,
        },
        { Cookie: cookie, "X-CSRF-Token": current.csrfToken },
      ),
      second.configured,
    );
    expect(await rotated!.json()).toMatchObject({
      user: { email: "changed@example.test", role: "viewer" },
      organization: { id: nextOrg },
    });
    const unverified = await signedBetaLogin(
      { email: "unverified@example.test", email_verified: false },
      {},
      { subject: first.sub },
    );
    await expect(unverified.complete()).rejects.toMatchObject({
      code: "EMAIL_VERIFICATION_REQUIRED",
    });
    expect(
      await env.DB.prepare("SELECT email FROM users WHERE id=?")
        .bind(identity!.user_id)
        .first(),
    ).toEqual({ email: "contact-only@example.test" });
    const unrelated = await signedBetaLogin({
      email: "contact-only@example.test",
    });
    await unrelated.complete();
    const separate = await env.DB.prepare(
      "SELECT user_id FROM auth_identities WHERE issuer=? AND subject=?",
    )
      .bind(issuer, unrelated.sub)
      .first<{ user_id: string }>();
    expect(separate!.user_id).not.toBe(identity!.user_id);
    expect(
      await env.DB.prepare("SELECT name,preferred_locale FROM users WHERE id=?")
        .bind(identity!.user_id)
        .first(),
    ).toEqual({ name: "Chosen personal name", preferred_locale: "lb" });
  });
  it("negotiates new account language from browser preferences and bounds unsupported login hints", async () => {
    const flow = await signedBetaLogin(
      {},
      {},
      {
        headers: { "Accept-Language": "es-ES, de-LU;q=0.9, en;q=0.8" },
      },
    );
    expect(flow.destination.searchParams.get("ui_locales")).toBe("de");
    await flow.complete();
    expect(
      await env.DB.prepare(
        "SELECT u.preferred_locale FROM users u JOIN auth_identities i ON i.user_id=u.id WHERE i.issuer=? AND i.subject=?",
      )
        .bind(issuer, flow.sub)
        .first(),
    ).toEqual({ preferred_locale: "de" });
    const response = await handleAuthRoute(
      request("/auth/login?locale=unknown%20en"),
      realEnv(),
    );
    expect(
      new URL(response!.headers.get("Location")!).searchParams.get(
        "ui_locales",
      ),
    ).toBe("fr");
  });
  it("requests real signup and fresh authentication using the same PKCE flow", async () => {
    const response = await handleAuthRoute(
      request("/auth/signup?fresh=1"),
      realEnv(),
    );
    const destination = new URL(response!.headers.get("Location")!);
    expect(destination.searchParams.get("screen_hint")).toBe("signup");
    expect(destination.searchParams.get("ui_locales")).toBe("fr");
    expect(destination.searchParams.get("prompt")).toBe("login");
    expect(destination.searchParams.get("code_challenge_method")).toBe("S256");
    expect(destination.searchParams.get("scope")).toBe("openid profile email");
  });
  it("requests explicit account switching without changing ordinary SSO login or the PKCE binding", async () => {
    const regular = await handleAuthRoute(request("/auth/login"), realEnv());
    const regularDestination = new URL(regular!.headers.get("Location")!);
    expect(regularDestination.searchParams.has("prompt")).toBe(false);
    expect(regularDestination.searchParams.has("max_age")).toBe(false);
    const response = await handleAuthRoute(
      request("/auth/login?intent=switch-account&returnTo=%2F%23%2Fapp"),
      realEnv(),
    );
    const destination = new URL(response!.headers.get("Location")!);
    expect(destination.searchParams.get("prompt")).toBe("login");
    expect(destination.searchParams.get("max_age")).toBe("0");
    expect(destination.searchParams.get("code_challenge_method")).toBe("S256");
    expect(destination.searchParams.get("scope")).toBe("openid profile email");
    const state = destination.searchParams.get("state")!;
    await expect(
      handleAuthRoute(
        request(
          `/auth/callback?state=${state}&code=fixture-code`,
          "GET",
          undefined,
          { Cookie: "guteneo_login=foreign" },
        ),
        realEnv(),
      ),
    ).rejects.toMatchObject({ code: "LOGIN_STATE_INVALID" });
  });
  it("completes the VBS sign-in on the canonical callback and returns only navigation to the edition", async () => {
    const edition = "http://localhost:8794";
    const bridge =
      "/auth/vbs?" +
      new URLSearchParams({ path: "/#/app/my-documents?kind=personal" });
    const query = new URLSearchParams({
      context: "personal",
      locale: "de",
      returnTo: bridge,
    });
    const flow = await signedBetaLogin(
      {},
      {},
      { path: `/auth/login?${query}` },
    );
    const configured = { ...flow.configured, VBS_ORIGIN: edition };
    expect(flow.destination.searchParams.get("redirect_uri")).toBe(
      `${origin}/auth/callback`,
    );
    expect(flow.destination.searchParams.get("code_challenge_method")).toBe(
      "S256",
    );
    const completed = await handleAuthRoute(flow.callback, configured);
    expect(completed?.status).toBe(302);
    expect(completed?.headers.get("Location")).toBe(origin + bridge);
    const cookie = completed!.headers
      .getSetCookie()
      .find((value) => value.startsWith("guteneo_session="));
    expect(cookie).toContain("HttpOnly");
    expect(cookie).not.toMatch(/Domain=/i);
    const handedBack = await handleAuthRoute(request(bridge), configured);
    expect(handedBack?.headers.get("Location")).toBe(
      edition + "/#/app/my-documents?kind=personal",
    );
    expect(handedBack?.headers.has("Set-Cookie")).toBe(false);
    const personal = await handlePersonalAccountRoute(
      request("/api/personal/session", "GET", undefined, {
        Cookie: cookie!.split(";")[0],
        Origin: edition,
      }),
      configured,
    );
    expect(personal?.status).toBe(200);
  });
  it("recovers a rejected signed callback using its browser-bound transaction rather than callback hints", async () => {
    const flow = await signedBetaLogin(
      { email_verified: false },
      {},
      {
        path: `/auth/signup?locale=lb&returnTo=${encodeURIComponent("/#/app/prepare?entry=direct&channel=postal&document=doc_fixture")}`,
      },
    );
    const callback = new URL(flow.callback.url);
    callback.searchParams.set("locale", "en");
    callback.searchParams.set("returnTo", "/#/app/account?token=private-token");
    const sessionCount = await env.DB.prepare(
      "SELECT count(*) AS count FROM browser_sessions",
    ).first();
    const response = await worker.fetch(
      new Request(callback, flow.callback),
      flow.configured as Env,
    );
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe(
      `${origin}/?auth=EMAIL_VERIFICATION_REQUIRED&lang=lb#/app/prepare?entry=direct&channel=postal&document=doc_fixture`,
    );
    expect(response.headers.get("Set-Cookie") ?? "").not.toContain(
      "guteneo_session",
    );
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS count FROM browser_sessions",
      ).first(),
    ).toEqual(sessionCount);
    const replay = await worker.fetch(
      new Request(callback, flow.callback),
      flow.configured as Env,
    );
    expect(replay.headers.get("Location")).toBe(
      `${origin}/?auth=LOGIN_STATE_INVALID&lang=fr#/app`,
    );
  });
  it("uses validated state to recover a provider denial without exchanging a code or forwarding provider text", async () => {
    const started = await handleAuthRoute(
      request(
        `/auth/login?locale=de&returnTo=${encodeURIComponent("/#/app/dispatches?group=attention")}`,
      ),
      realEnv(),
    );
    const destination = new URL(started!.headers.get("Location")!);
    const callback = request(
      `/auth/callback?state=${destination.searchParams.get("state")}&error=access_denied&error_description=private-provider-text&locale=en&returnTo=%2F%23%2Fapp%2Faccount`,
      "GET",
      undefined,
      { Cookie: started!.headers.get("Set-Cookie")!.split(";")[0] },
    );
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const response = await worker.fetch(callback, realEnv() as Env);
    expect(response.headers.get("Location")).toBe(
      `${origin}/?auth=LOGIN_STATE_INVALID&lang=de#/app/dispatches?group=attention`,
    );
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(response.headers.get("Location")).not.toContain(
      "private-provider-text",
    );
    expect(
      await env.DB.prepare(
        "SELECT state_hash FROM auth_transactions WHERE state_hash=?",
      )
        .bind(await hashSecret(destination.searchParams.get("state")!))
        .first(),
    ).toBeNull();
  });
  it("keeps the original deep destination on successful verified login", async () => {
    const target = "/#/app/prepare?entry=direct&document=doc_fixture";
    const flow = await signedBetaLogin(
      {},
      {},
      { path: `/auth/login?locale=en&returnTo=${encodeURIComponent(target)}` },
    );
    const response = await flow.complete();
    expect(response!.headers.get("Location")).toBe(`${origin}${target}`);
    expect(response!.headers.get("Set-Cookie")).toContain("guteneo_session=");
  });
  it.each([
    {
      label: "unverified email",
      subject: "unverified",
      verified: false,
      amr: ["pwd", "mfa"],
      code: "EMAIL_VERIFICATION_REQUIRED",
    },
    {
      label: "verified email without MFA",
      subject: "without-mfa",
      verified: true,
      amr: ["pwd"],
      code: "MFA_REQUIRED",
    },
  ])(
    "never provisions $label or issues a session",
    async ({ subject, verified, amr, code }) => {
      const configured = { ...realEnv(), MODE: "production" as const };
      const grantCount = await env.DB.prepare(
        "SELECT count(*) AS count FROM welcome_credit_grants",
      ).first();
      const sessionCount = await env.DB.prepare(
        "SELECT count(*) AS count FROM browser_sessions",
      ).first<{ count: number }>();
      const response = await handleAuthRoute(
        request("/auth/signup"),
        configured,
      );
      const destination = new URL(response!.headers.get("Location")!);
      const sub = `auth0|${subject}-fixture`;
      const idToken = await token("guteneo-browser", {
        sub,
        nonce: destination.searchParams.get("nonce"),
        email: "unverified@example.test",
        email_verified: verified,
        amr,
      });
      const accessToken = await token(`${origin}/mcp`, {
        sub,
        client_id: "guteneo-browser",
      });
      vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
        const target = String(input);
        if (target === `${issuer}oauth/token`)
          return Response.json({
            id_token: idToken,
            access_token: accessToken,
          });
        if (target === `${issuer}.well-known/jwks.json`)
          return Response.json({ keys: [jwk] });
        throw new Error("Unexpected network target");
      });
      await expect(
        handleAuthRoute(
          request(
            `/auth/callback?state=${destination.searchParams.get("state")}&code=fixture-code`,
            "GET",
            undefined,
            { Cookie: response!.headers.get("Set-Cookie")!.split(";")[0] },
          ),
          configured,
        ),
      ).rejects.toMatchObject({ code });
      expect(
        await env.DB.prepare(
          "SELECT user_id FROM auth_identities WHERE subject=?",
        )
          .bind(sub)
          .first(),
      ).toBeNull();
      expect(
        await env.DB.prepare(
          "SELECT count(*) AS count FROM browser_sessions",
        ).first(),
      ).toEqual(sessionCount);
      expect(
        await env.DB.prepare(
          "SELECT count(*) AS count FROM welcome_credit_grants",
        ).first(),
      ).toEqual(grantCount);
    },
  );
  it.each(["network", "invalid JSON", "null JSON"])(
    "returns a safe retry error on token exchange %s failure",
    async (failure) => {
      const response = await handleAuthRoute(
        request(
          `/auth/login?locale=lb&returnTo=${encodeURIComponent("/#/app/prepare?entry=direct")}`,
        ),
        realEnv(),
      );
      const destination = new URL(response!.headers.get("Location")!);
      const state = destination.searchParams.get("state")!;
      const sessionCount = await env.DB.prepare(
        "SELECT count(*) AS count FROM browser_sessions",
      ).first();
      vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
        if (failure === "network")
          throw new Error("provider-private-response-fixture");
        if (failure === "null JSON") return Response.json(null);
        return new Response("provider-private-response-fixture", {
          status: 200,
        });
      });
      const callback = request(
        `/auth/callback?state=${state}&code=fixture-code`,
        "GET",
        undefined,
        {
          Cookie: response!.headers.get("Set-Cookie")!.split(";")[0],
        },
      );
      const error = await handleAuthRoute(callback, realEnv()).catch(
        (error: unknown) => error,
      );
      expect(error).toBeInstanceOf(AuthError);
      expect(error).toMatchObject({ code: "LOGIN_EXCHANGE_FAILED" });
      expect(String(error)).not.toContain("provider-private-response-fixture");
      expect(
        authFailureRedirect(
          callback,
          realEnv(),
          "LOGIN_EXCHANGE_FAILED",
          error,
        ),
      ).toBe(
        `${origin}/?auth=LOGIN_EXCHANGE_FAILED&lang=lb#/app/prepare?entry=direct`,
      );
      expect(
        await env.DB.prepare(
          "SELECT count(*) AS count FROM browser_sessions",
        ).first(),
      ).toEqual(sessionCount);
      expect(
        await env.DB.prepare(
          "SELECT state_hash FROM auth_transactions WHERE state_hash=?",
        )
          .bind(await hashSecret(state))
          .first(),
      ).toBeNull();
    },
  );
  it("bounds hosted login writes per source without retaining raw addresses", async () => {
    const hosted = {
      ...realEnv(),
      ENVIRONMENT: "production",
      APP_ORIGIN: "https://guteneo.test",
    };
    const request = () =>
      new Request("https://guteneo.test/auth/signup", {
        headers: { "CF-Connecting-IP": "192.0.2.9" },
      });
    for (let index = 0; index < 60; index++)
      expect((await handleAuthRoute(request(), hosted))?.status).toBe(302);
    await expect(handleAuthRoute(request(), hosted)).rejects.toMatchObject({
      code: "LOGIN_RATE_LIMITED",
    });
    const rows = await env.DB.prepare("SELECT key FROM auth_flow_limits").all<{
      key: string;
    }>();
    expect(rows.results).toHaveLength(1);
    expect(rows.results[0].key).toMatch(/^[a-f0-9]{64}$/);
    await expect(
      handleAuthRoute(new Request("https://guteneo.test/auth/signup"), hosted),
    ).rejects.toMatchObject({ code: "LOGIN_UNAVAILABLE" });
  });
});

describe("actual stateless MCP transport with shared D1 domain", () => {
  async function credential(organization = "atelier") {
    const auth = await login(organization);
    const response = await handleAuthRoute(
      request(
        "/api/dev/mcp-token",
        "POST",
        {},
        { Cookie: auth.cookie, "X-CSRF-Token": auth.data.csrfToken },
      ),
      env,
    );
    return { ...auth, ...((await response!.json()) as { token: string }) };
  }
  const services = (): McpServices => ({
    domain: new DomainService(env.DB, { mode: "simulation" }),
    documents: {
      async importFile() {
        throw new Error("Not used in this test");
      },
      async render() {
        throw new Error("Not used in this test");
      },
    },
    capabilities: () => ({ simulation: true }),
  });
  async function rpc(
    token: string,
    method: string,
    params: unknown = {},
    dependencies = services(),
  ) {
    const response = await handleMcp(
      request(
        "/mcp",
        "POST",
        { jsonrpc: "2.0", id: crypto.randomUUID(), method, params },
        {
          Host: "localhost:8787",
          Authorization: `Bearer ${token}`,
          Accept: "application/json, text/event-stream",
          "MCP-Protocol-Version": "2025-11-25",
        },
      ),
      env,
      dependencies,
    );
    const raw = await response.text();
    const payload =
      raw.startsWith("event:") || raw.startsWith("data:")
        ? JSON.parse(
            raw
              .split("\n")
              .find((line) => line.startsWith("data:"))!
              .slice(5),
          )
        : JSON.parse(raw);
    return { response, payload };
  }
  function streamedMcpRequest(
    token: string,
    chunks: Uint8Array[],
    options: {
      version?: string;
      headers?: Record<string, string>;
      signal?: AbortSignal;
      cancelNeverSettles?: boolean;
    } = {},
  ) {
    let chunk = 0;
    const cancel = vi.fn(() =>
      options.cancelNeverSettles ? new Promise<void>(() => {}) : undefined,
    );
    const pull = vi.fn(
      (controller: ReadableStreamDefaultController<Uint8Array>) => {
        if (chunk < chunks.length) controller.enqueue(chunks[chunk++]);
        else controller.close();
      },
    );
    const req = new Request(`${origin}/mcp`, {
      method: "POST",
      headers: {
        Origin: origin,
        Host: "localhost:8787",
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "MCP-Protocol-Version": options.version ?? "2025-11-25",
        ...options.headers,
      },
      body: new ReadableStream({ pull, cancel }, { highWaterMark: 0 }),
      duplex: "half",
      signal: options.signal,
    } as RequestInit);
    return { req, pull, cancel };
  }
  const mcpMessage = (method = "tools/list", params: unknown = {}) =>
    JSON.stringify({ jsonrpc: "2.0", id: "bounded-request", method, params });
  async function mcpWorker(request: Request) {
    return worker.fetch(request, env as Env);
  }
  async function mcpPayload(response: Response) {
    const text = await response.text();
    const data = text.split("\n").find((line) => line.startsWith("data:"));
    return JSON.parse(data ? data.slice(5) : text);
  }
  it("discovers the stable MCP revision without a handshake at the authenticated Worker entry", async () => {
    const version = "2026-07-28";
    const auth = await credential();
    const message = mcpMessage("server/discover", {
      _meta: {
        "io.modelcontextprotocol/protocolVersion": version,
        "io.modelcontextprotocol/clientInfo": {
          name: "guteneo-test",
          version: "1",
        },
        "io.modelcontextprotocol/clientCapabilities": {},
      },
    });
    const stream = streamedMcpRequest(
      auth.token,
      [new TextEncoder().encode(message)],
      {
        version,
        headers: { "Mcp-Method": "server/discover" },
      },
    );
    const response = await mcpWorker(stream.req);
    expect(response.status).toBe(200);
    expect(await mcpPayload(response)).toMatchObject({
      id: "bounded-request",
      result: {
        supportedVersions: expect.arrayContaining([version]),
        capabilities: {
          tools: {},
          resources: {},
          extensions: { "io.modelcontextprotocol/skills": {} },
        },
        _meta: { "io.modelcontextprotocol/serverInfo": { name: "guteneo" } },
      },
    });
  });
  it.each([
    ["2025-11-25", "missing"],
    ["2025-11-25", "underdeclared"],
    ["2026-07-28", "missing"],
    ["2026-07-28", "underdeclared"],
  ])(
    "MCP byte gate stops oversized %s bodies with %s length at the Worker entry",
    async (version, length) => {
      const auth = await credential();
      const render = vi.spyOn(DocumentService.prototype, "render");
      const message = new TextEncoder().encode(
        mcpMessage("tools/call", {
          name: "render_pdf",
          arguments: { name: "bounded", html: "<p>Synthetic</p>" },
        }),
      );
      const full = new Uint8Array(MCP_LIMITS.requestBytes).fill(32);
      full.set(message);
      const stream = streamedMcpRequest(
        auth.token,
        [full, new Uint8Array([32]), new Uint8Array([32])],
        {
          version,
          headers: {
            "Mcp-Method": "tools/call",
            "Mcp-Name": "render_pdf",
            ...(length === "underdeclared" ? { "Content-Length": "1" } : {}),
          },
          cancelNeverSettles: true,
        },
      );
      const response = await mcpWorker(stream.req);
      expect(response.status).toBe(413);
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      expect(response.headers.get("Access-Control-Allow-Origin")).toBe(origin);
      expect(await response.json()).toMatchObject({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32000 },
      });
      expect(stream.pull).toHaveBeenCalledTimes(2);
      expect(stream.cancel).toHaveBeenCalledTimes(1);
      expect(render).not.toHaveBeenCalled();
      expect(stream.req.body?.locked).toBe(false);
    },
  );
  it.each(["2025-11-25", "2026-07-28"])(
    "MCP byte gate accepts the exact UTF-8 byte boundary and discovery for %s",
    async (version) => {
      const auth = await credential();
      const base = mcpMessage("tools/list", {
        _meta: {
          padding: "",
          ...(version === "2026-07-28"
            ? {
                "io.modelcontextprotocol/protocolVersion": version,
                "io.modelcontextprotocol/clientCapabilities": {},
              }
            : {}),
        },
      });
      const remaining =
        MCP_LIMITS.requestBytes - new TextEncoder().encode(base).length;
      const padded = base.replace(
        '"padding":""',
        `"padding":"${"é".repeat(Math.floor(remaining / 2))}${" ".repeat(remaining % 2)}"`,
      );
      const bytes = new TextEncoder().encode(padded);
      expect(bytes.byteLength).toBe(MCP_LIMITS.requestBytes);
      expect(padded.length).toBeLessThan(MCP_LIMITS.requestBytes);
      const stream = streamedMcpRequest(
        auth.token,
        [bytes.subarray(0, 17), bytes.subarray(17)],
        { version, headers: { "Mcp-Method": "tools/list" } },
      );
      const response = await mcpWorker(stream.req);
      const payload = await mcpPayload(response);
      expect(response.status, JSON.stringify(payload)).toBe(200);
      const names = payload.result.tools.map(
        (tool: { name: string }) => tool.name,
      );
      expect(names).toEqual(
        expect.arrayContaining(["render_pdf", "get_pdf_validation_by_key"]),
      );
      expect(names).not.toContain("validate_pdf");
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      expect(response.headers.get("Access-Control-Allow-Origin")).toBe(origin);
      expect(stream.cancel).not.toHaveBeenCalled();
    },
  );
  it("MCP byte gate rejects a multibyte overrun delivered in one chunk", async () => {
    const auth = await credential();
    const bytes = new TextEncoder().encode(
      "é".repeat(MCP_LIMITS.requestBytes / 2 + 1),
    );
    const stream = streamedMcpRequest(auth.token, [bytes]);
    expect((await mcpWorker(stream.req)).status).toBe(413);
    expect(stream.pull).toHaveBeenCalledTimes(1);
    expect(stream.cancel).toHaveBeenCalledTimes(1);
  });
  it("MCP byte gate rejects declared oversize without reading and never parses an unauthenticated body", async () => {
    const auth = await credential();
    const declared = streamedMcpRequest(auth.token, [new Uint8Array([32])], {
      headers: { "Content-Length": String(MCP_LIMITS.requestBytes + 1) },
      cancelNeverSettles: true,
    });
    expect((await mcpWorker(declared.req)).status).toBe(413);
    expect(declared.pull).not.toHaveBeenCalled();
    expect(declared.cancel).toHaveBeenCalledTimes(1);
    const unauthenticated = streamedMcpRequest(
      "",
      [new Uint8Array(MCP_LIMITS.requestBytes + 1)],
      { headers: { Authorization: "" } },
    );
    const response = await mcpWorker(unauthenticated.req);
    expect(response.status).toBe(401);
    expect(response.headers.get("WWW-Authenticate")).toContain(
      "oauth-protected-resource/mcp",
    );
    expect(unauthenticated.pull).not.toHaveBeenCalled();
  });
  it.each(["host", "origin"])(
    "MCP byte gate preserves the SDK %s rejection for bounded requests",
    async (guard) => {
      const auth = await credential();
      const stream = streamedMcpRequest(
        auth.token,
        [new TextEncoder().encode(mcpMessage())],
        {
          headers:
            guard === "host"
              ? { Host: "foreign.invalid" }
              : { Origin: "https://foreign.invalid" },
        },
      );
      const response = await mcpWorker(stream.req);
      expect(response.status).toBe(403);
      expect(response.headers.get("Access-Control-Allow-Origin")).toBe(origin);
    },
  );
  it("MCP byte gate rejects an interrupted body without disclosing the stream error", async () => {
    const auth = await credential();
    const request = new Request(`${origin}/mcp`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${auth.token}`,
        "Content-Type": "application/json",
      },
      body: new ReadableStream(
        {
          pull(controller) {
            controller.error(new Error("private synthetic stream detail"));
          },
        },
        { highWaterMark: 0 },
      ),
      duplex: "half",
    } as RequestInit);
    const response = await mcpWorker(request);
    expect(response.status).toBe(400);
    expect(await response.text()).not.toContain("private synthetic");
    expect(request.body?.locked).toBe(false);
  });
  it("MCP byte gate cancels an aborted pending read without waiting for source cancellation", async () => {
    const auth = await credential();
    const controller = new AbortController();
    const cancel = vi.fn(() => new Promise<void>(() => {}));
    const request = new Request(`${origin}/mcp`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${auth.token}`,
        "Content-Type": "application/json",
      },
      body: new ReadableStream(
        {
          pull() {
            controller.abort();
          },
          cancel,
        },
        { highWaterMark: 0 },
      ),
      duplex: "half",
      signal: controller.signal,
    } as RequestInit);
    expect((await mcpWorker(request)).status).toBe(499);
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(request.body?.locked).toBe(false);
  });

  it("advertises exact file schema and never exposes a human approval tool", async () => {
    const auth = await credential();
    const { response, payload } = await rpc(auth.token, "tools/list");
    expect(response.status, JSON.stringify(payload)).toBe(200);
    const tools = payload.result.tools as Array<{
      name: string;
      _meta?: Record<string, unknown>;
      inputSchema: {
        properties: Record<
          string,
          { required?: string[]; properties?: object }
        >;
      };
    }>;
    expect(tools.map((t) => t.name)).not.toContain("approve_dispatch");
    const importer = tools.find((t) => t.name === "import_document")!;
    expect(importer._meta?.["openai/fileParams"]).toEqual(["file"]);
    expect(importer.inputSchema.properties.file.required).toEqual([
      "download_url",
      "file_id",
    ]);
    expect(
      Object.keys(importer.inputSchema.properties.file.properties!),
    ).toEqual(["download_url", "file_id", "mime_type", "file_name"]);
  });
  it("requires recorded browser approval and double confirmation creates one reservation", async () => {
    const auth = await credential();
    const call = (name: string, args: unknown, dependencies = services()) =>
      rpc(auth.token, "tools/call", { name, arguments: args }, dependencies);
    const prepared = await call("prepare_dispatch", {
      idempotencyKey: "mcp-prepare-test",
      channel: "email",
      recipient: { email: "reader@example.invalid" },
      subject: "Simulation",
      html: "<p>Bonjour.</p>",
    });
    const dispatch = prepared.payload.result.structuredContent.data as {
      id: string;
      fingerprint: string;
      approvalUrl: string;
    };
    expect(dispatch.approvalUrl).toBe(
      `${origin}/#/app/dispatch/${dispatch.id}`,
    );
    const refused = await call("confirm_dispatch", {
      dispatchId: dispatch.id,
      idempotencyKey: "mcp-confirm-test",
    });
    expect(refused.payload.result.structuredContent.error.code).toBe(
      "APPROVAL_REQUIRED",
    );
    const browser = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: auth.cookie }),
      env,
    );
    await services().domain.approveDispatch(
      browser.context,
      dispatch.id,
      dispatch.fingerprint,
    );
    const afterConfirmation = vi.fn(async () => {
      throw new Error("Queue temporarily unavailable");
    });
    const results = await Promise.all([
      call(
        "confirm_dispatch",
        { dispatchId: dispatch.id, idempotencyKey: "mcp-confirm-test" },
        { ...services(), afterConfirmation },
      ),
      call("confirm_dispatch", {
        dispatchId: dispatch.id,
        idempotencyKey: "mcp-confirm-test",
      }),
    ]);
    expect(
      results.every(
        (r) => r.payload.result.structuredContent.data.status === "queued",
      ),
    ).toBe(true);
    expect(afterConfirmation).toHaveBeenCalled();
    const rows = await env.DB.prepare(
      "SELECT count(*) n FROM reservations WHERE dispatch_id=?",
    )
      .bind(dispatch.id)
      .first<{ n: number }>();
    expect(rows?.n).toBe(1);
    const other = await credential("studio");
    const blocked = await rpc(other.token, "tools/call", {
      name: "get_dispatch_status",
      arguments: { dispatchId: dispatch.id },
    });
    expect(blocked.payload.result.structuredContent.error.code).toBe(
      "NOT_FOUND",
    );
  });
  it("rejects missing auth and shares the organization HTTP quota", async () => {
    const denied = await handleMcp(
      request("/mcp", "POST", {}),
      env,
      services(),
    );
    expect(denied.status).toBe(401);
    expect(denied.headers.get("WWW-Authenticate")).toContain(
      "/.well-known/oauth-protected-resource/mcp",
    );
    const auth = await credential("studio");
    await env.DB.prepare(
      "INSERT INTO http_limits(organization_id,window_start,count) VALUES(?,?,180) ON CONFLICT(organization_id,window_start) DO UPDATE SET count=180",
    )
      .bind("org_studio", Math.floor(Date.now() / 60000))
      .run();
    const result = await rpc(auth.token, "tools/list");
    expect(result.response.status).toBe(429);
    expect(result.response.headers.get("Retry-After")).toBe("60");
  });
});

describe("browser Auth0 custom domain with a stable identity namespace", () => {
  const canonical = "https://pieper.eu.auth0.com/";
  const custom = "https://auth.guteneo.com/";
  const configured = (browserDomain?: string): AuthEnv => ({
    ...betaEnv(),
    AUTH0_DOMAIN: "pieper.eu.auth0.com",
    ...(browserDomain === undefined
      ? {}
      : { AUTH0_BROWSER_DOMAIN: browserDomain }),
  });
  async function signedAt(
    tokenIssuer: string,
    audience: string,
    claims: Record<string, unknown>,
  ) {
    return new SignJWT(claims)
      .setProtectedHeader({ alg: "RS256", kid: jwk.kid })
      .setIssuer(tokenIssuer)
      .setAudience(audience)
      .setIssuedAt()
      .setExpirationTime("5m")
      .sign(keyPair.privateKey);
  }
  async function flow(
    startEnv = configured("auth.guteneo.com"),
    options: {
      path?: string;
      subject?: string;
      email?: string;
      idIssuer?: string;
      accessIssuer?: string;
      idAudience?: string;
      accessAudience?: string;
      idChanges?: Record<string, unknown>;
      accessChanges?: Record<string, unknown>;
    } = {},
  ) {
    const started = await handleAuthRoute(
      request(options.path ?? "/auth/login"),
      startEnv,
    );
    const destination = new URL(started!.headers.get("Location")!);
    const tokenIssuer = `${destination.origin}/`;
    const sub = options.subject ?? `auth0|alias-${crypto.randomUUID()}`;
    const tokens = {
      id_token: await signedAt(
        options.idIssuer ?? tokenIssuer,
        options.idAudience ?? "guteneo-browser",
        {
          sub,
          nonce: destination.searchParams.get("nonce"),
          email: options.email ?? "alias-fixture@example.test",
          email_verified: true,
          amr: ["pwd", "mfa"],
          "https://guteneo.com/verified_account": true,
          ...options.idChanges,
        },
      ),
      access_token: await signedAt(
        options.accessIssuer ?? tokenIssuer,
        options.accessAudience ?? `${origin}/mcp`,
        {
          sub,
          client_id: "guteneo-browser",
          "https://guteneo.com/verified_account": true,
          ...options.accessChanges,
        },
      ),
    };
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (input) => {
        const target = input instanceof Request ? input.url : String(input);
        if (target === `${tokenIssuer}oauth/token`)
          return Response.json(tokens);
        if (
          [canonical, custom].some(
            (base) => target === `${base}.well-known/jwks.json`,
          )
        )
          return Response.json({ keys: [jwk] });
        throw new Error("Unexpected custom-domain fixture network target");
      });
    const state = destination.searchParams.get("state")!;
    const callback = request(
      `/auth/callback?state=${state}&code=alias-fixture-code`,
      "GET",
      undefined,
      { Cookie: started!.headers.get("Set-Cookie")!.split(";")[0] },
    );
    return {
      startEnv,
      sub,
      state,
      destination,
      callback,
      fetchSpy,
      complete: async (callbackEnv = startEnv) =>
        withExplicitWorkspace(
          await handleAuthRoute(callback, callbackEnv),
          callbackEnv,
        ),
    };
  }
  async function browserSession(response: Response, currentEnv: AuthEnv) {
    const cookie = response.headers
      .get("Set-Cookie")!
      .match(/guteneo_session=[^;,]+/)![0];
    const session = await authenticateBrowser(
      request("/api/session", "GET", undefined, { Cookie: cookie }),
      currentEnv,
    );
    return { cookie, session };
  }
  it("reuses canonical identities, one welcome grant, preferences, existing sessions and reviewer restrictions", async () => {
    const before = await flow(configured());
    const first = await browserSession(
      (await before.complete())!,
      before.startEnv,
    );
    const userId = first.session.context.userId;
    await env.DB.batch([
      env.DB.prepare(
        "UPDATE users SET preferred_locale='de',name='Saved fixture name' WHERE id=?",
      ).bind(userId),
      env.DB.prepare(
        "INSERT INTO restricted_delivery_identities(issuer,subject) VALUES(?,?)",
      ).bind(canonical, before.sub),
    ]);
    const after = await flow(configured("auth.guteneo.com"), {
      subject: before.sub,
    });
    expect(after.destination.origin).toBe("https://auth.guteneo.com");
    const bound = await env.DB.prepare(
      "SELECT authorization_issuer,identity_issuer FROM auth_transactions WHERE state_hash=?",
    )
      .bind(await hashSecret(after.state))
      .first();
    expect(bound).toEqual({
      authorization_issuer: custom,
      identity_issuer: canonical,
    });
    const second = await browserSession(
      (await after.complete())!,
      after.startEnv,
    );
    expect(second.session.context).toEqual(first.session.context);
    expect(second.session.context.documentSessionHash).toBe(
      second.session.tokenHash,
    );
    expect(
      Object.getOwnPropertyDescriptor(
        second.session.context,
        "documentSessionHash",
      )?.enumerable,
    ).toBe(false);
    expect(JSON.stringify(second.session.context)).not.toContain(
      second.session.tokenHash,
    );
    expect(second.session.user).toMatchObject({
      name: "Saved fixture name",
      preferredLocale: "de",
    });
    expect(
      (
        await authenticateBrowser(
          request("/api/session", "GET", undefined, { Cookie: first.cookie }),
          after.startEnv,
        )
      ).context,
    ).toEqual(first.session.context);
    expect(
      await env.DB.prepare(
        "SELECT issuer,user_id FROM auth_identities WHERE subject=?",
      )
        .bind(before.sub)
        .all(),
    ).toMatchObject({ results: [{ issuer: canonical, user_id: userId }] });
    expect(
      await env.DB.prepare(
        "SELECT count(*) count FROM welcome_credit_grants g JOIN memberships m ON m.organization_id=g.organization_id WHERE m.user_id=?",
      )
        .bind(userId)
        .first(),
    ).toEqual({ count: 1 });
    expect(
      await env.DB.prepare(
        "SELECT user_id FROM prepare_only_users WHERE user_id=?",
      )
        .bind(userId)
        .first(),
    ).toEqual({ user_id: userId });
    expect(
      await env.DB.prepare(
        "SELECT issuer,subject FROM browser_identity_evidence WHERE token_hash=?",
      )
        .bind(second.session.tokenHash)
        .first(),
    ).toEqual({ issuer: canonical, subject: before.sub });
    expect(
      await env.DB.prepare(
        "SELECT enabled FROM channel_controls WHERE organization_id=?",
      )
        .bind(second.session.context.organizationId)
        .all(),
    ).toMatchObject({
      results: [{ enabled: 0 }, { enabled: 0 }, { enabled: 0 }],
    });
  });
  it("applies a pre-provisioned reviewer restriction on the first custom-domain login and never links by email", async () => {
    const subject = `auth0|restricted-alias-${crypto.randomUUID()}`;
    await env.DB.prepare(
      "INSERT INTO restricted_delivery_identities(issuer,subject) VALUES(?,?)",
    )
      .bind(canonical, subject)
      .run();
    const first = await flow(configured("auth.guteneo.com"), { subject });
    const reviewer = await browserSession(
      (await first.complete())!,
      first.startEnv,
    );
    expect(
      await env.DB.prepare(
        "SELECT user_id FROM prepare_only_users WHERE user_id=?",
      )
        .bind(reviewer.session.context.userId)
        .first(),
    ).toEqual({ user_id: reviewer.session.context.userId });
    const other = await flow(); // Same signed email, different signed subject.
    const unrelated = await browserSession(
      (await other.complete())!,
      other.startEnv,
    );
    expect(unrelated.session.context.userId).not.toBe(
      reviewer.session.context.userId,
    );
    expect(unrelated.session.context.organizationId).not.toBe(
      reviewer.session.context.organizationId,
    );
  });
  it("retains canonical signed identity evidence for the existing Belvédère gate", async () => {
    const started = await flow(configured("auth.guteneo.com"), {
      email: "nicolas@pieper.fr",
    });
    const signedIn = await browserSession(
      (await started.complete())!,
      started.startEnv,
    );
    expect(
      await authorizeBelvedere(
        request(
          "/belvedere/fixture-secret-route-abcdefghijklmnopqrstuvwxyz",
          "GET",
          undefined,
          { Cookie: `__Host-${signedIn.cookie}` },
        ),
        {
          ...started.startEnv,
          ENVIRONMENT: "production",
          BELVEDERE_SECRET_SLUG:
            "fixture-secret-route-abcdefghijklmnopqrstuvwxyz",
        } as Env,
      ),
    ).toBe(signedIn.session.context.userId);
  });
  it.each(["enable", "rollback", "legacy"])(
    "completes a bound transaction across %s without changing its endpoint",
    async (transition) => {
      const canonicalStart = transition !== "rollback";
      const started = await flow(
        canonicalStart ? configured() : configured("auth.guteneo.com"),
      );
      if (transition === "legacy")
        await env.DB.prepare(
          "UPDATE auth_transactions SET authorization_issuer=NULL,identity_issuer=NULL WHERE state_hash=?",
        )
          .bind(await hashSecret(started.state))
          .run();
      const callbackEnv = canonicalStart
        ? configured("auth.guteneo.com")
        : configured();
      expect((await started.complete(callbackEnv))?.status).toBe(302);
      const exchanges = started.fetchSpy.mock.calls
        .map(([input]) => String(input))
        .filter((url) => url.endsWith("oauth/token"));
      expect(exchanges).toContain(
        `${canonicalStart ? canonical : custom}oauth/token`,
      );
    },
  );
  it("preserves existing canonical MCP connections and discovery while rejecting custom-issued Bearer tokens", async () => {
    const started = await flow();
    const member = await browserSession(
      (await started.complete())!,
      started.startEnv,
    );
    const clientId = `review-client-${crypto.randomUUID()}`;
    const bearer = await signedAt(canonical, `${origin}/mcp`, {
      sub: started.sub,
      client_id: clientId,
      scope: "documents:read",
      "https://guteneo.com/verified_account": true,
    });
    const mcpRequest = (value: string) =>
      request("/mcp", "POST", {}, { Authorization: `Bearer ${value}` });
    const before = await authenticateMcp(mcpRequest(bearer), configured());
    const after = await authenticateMcp(
      mcpRequest(bearer),
      configured("auth.guteneo.com"),
    );
    expect(after.context).toEqual(before.context);
    expect(after.context.userId).toBe(member.session.context.userId);
    expect(
      await env.DB.prepare(
        "SELECT issuer,client_id,status FROM authorized_connections WHERE user_id=?",
      )
        .bind(member.session.context.userId)
        .all(),
    ).toMatchObject({
      results: [{ issuer: canonical, client_id: clientId, status: "active" }],
    });
    expect(
      await protectedResourceMetadata(started.startEnv).json(),
    ).toMatchObject({ authorization_servers: [canonical] });
    const customBearer = await signedAt(custom, `${origin}/mcp`, {
      sub: started.sub,
      client_id: clientId,
      "https://guteneo.com/verified_account": true,
    });
    await expect(
      authenticateMcp(mcpRequest(customBearer), started.startEnv),
    ).rejects.toMatchObject({ code: "TOKEN_INVALID" });
  });
  it.each([
    { idIssuer: canonical },
    { accessIssuer: canonical },
    { idAudience: "other-browser-client" },
    { accessAudience: "https://other-api.example/mcp" },
    { idIssuer: "https://untrusted.example/" },
    { accessChanges: { sub: "auth0|other-subject" } },
    { idChanges: { nonce: "other-flow" } },
    { idChanges: { email_verified: false } },
    { idChanges: { "https://guteneo.com/verified_account": false } },
    { accessChanges: { "https://guteneo.com/verified_account": false } },
  ])(
    "rejects mismatched browser token proofs before creating an identity: %j",
    async (changes) => {
      const started = await flow(configured("auth.guteneo.com"), changes);
      await expect(started.complete()).rejects.toBeInstanceOf(AuthError);
      expect(
        await env.DB.prepare(
          "SELECT user_id FROM auth_identities WHERE subject=?",
        )
          .bind(started.sub)
          .first(),
      ).toBeNull();
      expect(
        started.fetchSpy.mock.calls
          .map(([input]) => String(input))
          .every((url) =>
            [canonical, custom].some(
              (base) =>
                url === `${base}oauth/token` ||
                url === `${base}.well-known/jwks.json`,
            ),
          ),
      ).toBe(true);
    },
  );
  it("retains administrator MFA requirements when using the browser alias", async () => {
    const started = await flow(
      {
        ...configured("auth.guteneo.com"),
        AUTH0_AUTH_POLICY: "verified_email_and_mfa",
      },
      { idChanges: { amr: ["pwd"] } },
    );
    await expect(started.complete()).rejects.toMatchObject({
      code: "MFA_REQUIRED",
    });
    expect(
      await env.DB.prepare(
        "SELECT user_id FROM auth_identities WHERE subject=?",
      )
        .bind(started.sub)
        .first(),
    ).toBeNull();
  });
  it.each([
    { AUTH0_BROWSER_DOMAIN: "untrusted.example" },
    { AUTH0_BROWSER_DOMAIN: "auth.guteneo.com/path" },
    { AUTH0_BROWSER_DOMAIN: "auth.guteneo.com?redirect=untrusted" },
    { AUTH0_BROWSER_DOMAIN: "" },
    {
      AUTH0_BROWSER_DOMAIN: "auth.guteneo.com",
      AUTH0_DOMAIN: "another.auth0.com",
    },
  ])(
    "rejects unsupported browser configuration before network or transaction writes: %j",
    async (changes) => {
      const fetchSpy = vi.spyOn(globalThis, "fetch");
      const count = await env.DB.prepare(
        "SELECT count(*) count FROM auth_transactions",
      ).first();
      await expect(
        handleAuthRoute(request("/auth/login"), {
          ...configured(),
          ...changes,
        }),
      ).rejects.toMatchObject({ code: "IDENTITY_CONFIG_INVALID" });
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(
        await env.DB.prepare(
          "SELECT count(*) count FROM auth_transactions",
        ).first(),
      ).toEqual(count);
    },
  );
  it.each([
    { authorization: "https://untrusted.example/", identity: canonical },
    { authorization: null, identity: canonical },
    { authorization: custom, identity: null },
    { authorization: custom, identity: "https://other.auth0.com/" },
  ])(
    "fails closed on an unrecognized or incomplete transaction binding: %j",
    async ({ authorization, identity }) => {
      const started = await flow();
      await env.DB.prepare(
        "UPDATE auth_transactions SET authorization_issuer=?,identity_issuer=? WHERE state_hash=?",
      )
        .bind(authorization, identity, await hashSecret(started.state))
        .run();
      await expect(started.complete()).rejects.toMatchObject({
        code: "IDENTITY_CONFIG_INVALID",
      });
      expect(started.fetchSpy).not.toHaveBeenCalled();
    },
  );
  it("rejects a canonical namespace change during an already bound transaction", async () => {
    const started = await flow();
    await expect(
      started.complete({ ...configured(), AUTH0_DOMAIN: "another.auth0.com" }),
    ).rejects.toMatchObject({ code: "IDENTITY_CONFIG_INVALID" });
    expect(started.fetchSpy).not.toHaveBeenCalled();
  });
  it("uses German hosted UI for custom-domain Luxembourgish login while retaining its account language and destination", async () => {
    const target = "/#/app/prepare?entry=direct&document=doc_fixture";
    const started = await flow(configured("auth.guteneo.com"), {
      path: `/auth/login?locale=lb&returnTo=${encodeURIComponent(target)}`,
    });
    expect(started.destination.origin).toBe("https://auth.guteneo.com");
    expect(started.destination.searchParams.get("ui_locales")).toBe("de");
    expect(
      await env.DB.prepare(
        "SELECT preferred_locale,authorization_issuer,identity_issuer FROM auth_transactions WHERE state_hash=?",
      )
        .bind(await hashSecret(started.state))
        .first(),
    ).toEqual({
      preferred_locale: "lb",
      authorization_issuer: custom,
      identity_issuer: canonical,
    });
    const completed = (await started.complete())!;
    expect(completed.headers.get("Location")).toBe(`${origin}${target}`);
    const signedIn = await browserSession(completed, started.startEnv);
    expect(signedIn.session.user.preferredLocale).toBe("lb");
  });
  it("recovers a rejected custom-domain callback from its bound route and locale rather than callback hints", async () => {
    const target =
      "/#/app/prepare?entry=direct&channel=postal&document=doc_fixture";
    const started = await flow(configured("auth.guteneo.com"), {
      path: `/auth/login?locale=lb&returnTo=${encodeURIComponent(target)}`,
      idChanges: { email_verified: false },
    });
    const callback = new URL(started.callback.url);
    callback.searchParams.set("locale", "en");
    callback.searchParams.set("returnTo", "/#/app/account?token=private-token");
    const response = await worker.fetch(
      new Request(callback, started.callback),
      started.startEnv as Env,
    );
    expect(response.headers.get("Location")).toBe(
      `${origin}/?auth=EMAIL_VERIFICATION_REQUIRED&lang=lb#/app/prepare?entry=direct&channel=postal&document=doc_fixture`,
    );
    expect(response.headers.get("Location")).not.toMatch(
      /private-token|returnTo|locale=en/,
    );
    expect(response.headers.get("Set-Cookie") ?? "").not.toContain(
      "guteneo_session",
    );
    expect(
      await env.DB.prepare(
        "SELECT user_id FROM auth_identities WHERE subject=?",
      )
        .bind(started.sub)
        .first(),
    ).toBeNull();
  });
  it("consumes a custom-domain provider denial without exchanging a code or forwarding provider text", async () => {
    const target = "/#/app/dispatches?group=attention";
    const started = await flow(configured("auth.guteneo.com"), {
      path: `/auth/login?locale=de&returnTo=${encodeURIComponent(target)}`,
    });
    const callback = new URL(started.callback.url);
    callback.searchParams.delete("code");
    callback.searchParams.set("error", "access_denied");
    callback.searchParams.set("error_description", "private-provider-text");
    callback.searchParams.set("locale", "en");
    const response = await worker.fetch(
      new Request(callback, started.callback),
      started.startEnv as Env,
    );
    expect(response.headers.get("Location")).toBe(
      `${origin}/?auth=LOGIN_STATE_INVALID&lang=de#/app/dispatches?group=attention`,
    );
    expect(started.fetchSpy).not.toHaveBeenCalled();
    expect(response.headers.get("Location")).not.toContain(
      "private-provider-text",
    );
    expect(
      await env.DB.prepare(
        "SELECT state_hash FROM auth_transactions WHERE state_hash=?",
      )
        .bind(await hashSecret(started.state))
        .first(),
    ).toBeNull();
  });
  it("recovers an invalid custom-domain transaction without network or identity, credit, session or connection creation", async () => {
    const target = "/#/app/account?connection=con_fixture";
    const started = await flow(configured("auth.guteneo.com"), {
      path: `/auth/login?locale=en&returnTo=${encodeURIComponent(target)}`,
    });
    const counts = () =>
      Promise.all(
        [
          "auth_identities",
          "welcome_credit_grants",
          "browser_sessions",
          "authorized_connections",
        ].map((table) =>
          env.DB.prepare(`SELECT count(*) count FROM ${table}`).first(),
        ),
      );
    const before = await counts();
    await env.DB.prepare(
      "UPDATE auth_transactions SET authorization_issuer=? WHERE state_hash=?",
    )
      .bind("https://untrusted.example/", await hashSecret(started.state))
      .run();
    const response = await worker.fetch(
      started.callback,
      started.startEnv as Env,
    );
    expect(response.headers.get("Location")).toBe(
      `${origin}/?auth=IDENTITY_CONFIG_INVALID&lang=en#/app/account?connection=con_fixture`,
    );
    expect(started.fetchSpy).not.toHaveBeenCalled();
    expect(await counts()).toEqual(before);
    expect(
      await env.DB.prepare(
        "SELECT state_hash FROM auth_transactions WHERE state_hash=?",
      )
        .bind(await hashSecret(started.state))
        .first(),
    ).toBeNull();
  });
});
