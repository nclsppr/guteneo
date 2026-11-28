import { expect, test, type Page } from "@playwright/test";
import type { Session } from "../../apps/web/src/api";
import type { PersonalSession } from "../../apps/web/src/personal-api";

const edition = "https://vbs.guteneo.com";
const service = "https://guteneo.com";
const csrf = "synthetic-vbs-csrf";
const sessionCookie = "synthetic-vbs-session";
const user = {
  id: "test-reader",
  name: "VBS test reader",
  email: "reader@example.invalid",
  preferredLocale: "en" as const,
};
const workspaceSession: Session = {
  user: { ...user, role: "observer" },
  organization: { id: "test-workspace", name: "VBS test workspace" },
  csrfToken: csrf,
  simulation: false,
};
const personalSession: PersonalSession = {
  user,
  csrfToken: csrf,
  simulation: false,
  mfa: true,
  strongAuthentication: true,
  verifiedAccount: true,
  amr: [],
  acr: null,
  authenticationPolicyVersion: null,
  authenticatedAt: null,
  workspaces: [],
};

test.use({ serviceWorkers: "block" });

// Browser sees both production origins, while every asset comes from the local
// release Worker and every canonical response is fulfilled entirely in memory.
async function offlineOrigins(
  page: Page,
  baseURL: string | undefined,
  {
    signedIn = true,
    grant = edition,
    role = "observer",
  }: { signedIn?: boolean; grant?: string; role?: "observer" | "admin" } = {},
) {
  const assets = new URL(baseURL!);
  if (assets.protocol !== "http:" || assets.hostname !== "127.0.0.1")
    throw new Error("The release fixture must use a local static server.");
  const denied: string[] = [];
  const reads: string[] = [];
  const writes: string[] = [];
  const context = page.context();
  if (signedIn) {
    await context.addCookies([
      {
        url: service,
        name: "__Host-guteneo_session",
        value: sessionCookie,
        secure: true,
        httpOnly: true,
        sameSite: "Lax",
      },
    ]);
    expect(await context.cookies(service)).toMatchObject([
      {
        name: "__Host-guteneo_session",
        domain: "guteneo.com",
        httpOnly: true,
        secure: true,
      },
    ]);
  }
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const method = request.method();
    if (
      url.origin === edition &&
      ["GET", "HEAD"].includes(method) &&
      !/^\/(?:api|auth|oauth|mcp|share|media|webhooks)(?:\/|$)/.test(
        url.pathname,
      )
    ) {
      if (
        request.isNavigationRequest() &&
        (await request.allHeaders()).cookie?.includes(sessionCookie)
      )
        denied.push("the service cookie was sent to the edition");
      const local = new URL(assets);
      local.pathname = url.pathname;
      local.search = url.search;
      const response = await fetch(local, { method, redirect: "manual" });
      const headers = Object.fromEntries(response.headers);
      delete headers["content-encoding"];
      delete headers["content-length"];
      delete headers["transfer-encoding"];
      return route.fulfill({
        status: response.status,
        headers,
        body: Buffer.from(await response.arrayBuffer()),
      });
    }
    if (url.origin !== service) {
      denied.push(`${method} ${url.origin}${url.pathname}`);
      return route.abort();
    }
    const headers = {
      "Access-Control-Allow-Origin": grant,
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Headers":
        "Content-Type, X-CSRF-Token, Idempotency-Key",
      "Access-Control-Allow-Methods": "GET, POST",
    };
    if (method === "OPTIONS") return route.fulfill({ status: 204, headers });
    if (url.pathname === "/auth/login" && request.isNavigationRequest())
      return route.fulfill({
        contentType: "text/html",
        body: "<title>Synthetic sign-in</title>",
      });
    const observed = await request.allHeaders();
    // Chromium exposes network cookies to interception. WebKit intercepts
    // before attaching them; the wildcard-grant test verifies its credential
    // mode through the actual browser CORS policy.
    if (
      signedIn &&
      context.browser()?.browserType().name() === "chromium" &&
      !observed.cookie?.includes(`__Host-guteneo_session=${sessionCookie}`)
    ) {
      denied.push(`missing browser session: ${url.pathname}`);
      return route.fulfill({ status: 401, headers, json: {} });
    }
    if (method === "GET") {
      reads.push(url.pathname);
      if (url.pathname === "/api/capabilities")
        return route.fulfill({
          headers,
          json: { registration: { enabled: true } },
        });
      if (
        !signedIn &&
        ["/api/session", "/api/personal/session"].includes(url.pathname)
      )
        return route.fulfill({
          status: 401,
          headers,
          json: { error: { code: "SIGN_IN_REQUIRED" } },
        });
      if (url.pathname === "/api/session")
        return route.fulfill({
          headers,
          json: { ...workspaceSession, user: { ...user, role } },
        });
      if (url.pathname === "/api/personal/session")
        return route.fulfill({ headers, json: personalSession });
      if (url.pathname === "/api/personal/documents/summary")
        return route.fulfill({
          headers,
          json: { shared: { total: 1 }, personal: { total: 0 }, senders: [] },
        });
      if (url.pathname === "/api/personal/documents")
        return route.fulfill({
          headers,
          json: {
            items: [
              {
                id: "test-document",
                title: "Synthetic private document",
                sender: "Test workspace",
                kind: "shared",
                status: "active",
                expiresAt: null,
              },
            ],
            nextCursor: null,
          },
        });
      if (
        url.pathname === "/api/administration/exports/report" &&
        role === "admin"
      )
        return route.fulfill({
          headers: {
            ...headers,
            "Access-Control-Expose-Headers": "Content-Disposition",
            "Content-Disposition":
              'attachment; filename="synthetic-workspace-report.xlsx"',
          },
          contentType:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          body: Buffer.from("synthetic export fixture"),
        });
      if (url.pathname === "/api/dispatches")
        return route.fulfill({
          headers,
          json: { items: [], nextCursor: null },
        });
    }
    if (
      method === "POST" &&
      url.pathname === "/api/logout" &&
      observed["x-csrf-token"] === csrf
    ) {
      writes.push(url.pathname);
      return route.fulfill({ headers, json: { ok: true } });
    }
    denied.push(`${method} ${url.pathname}`);
    return route.abort();
  });
  return { denied, reads, writes };
}

function authReturn(href: string) {
  const login = new URL(href);
  expect(login.origin).toBe(service);
  expect(login.pathname).toBe("/auth/login");
  const bridge = new URL(login.searchParams.get("returnTo")!, service);
  expect(bridge.origin).toBe(service);
  expect(bridge.pathname).toBe("/auth/vbs");
  return bridge.searchParams.get("path");
}

test("anonymous public entry and protected login use the canonical service and return to the edition", async ({
  page,
  baseURL,
}) => {
  const net = await offlineOrigins(page, baseURL, { signedIn: false });
  await page.goto(edition);
  await expect(page.locator("html")).toHaveAttribute("data-edition", "vbs");
  const direct = await page
    .locator(".vbs-splash-actions a[href*='/auth/login']")
    .getAttribute("href");
  expect(authReturn(direct!)).toBe("/#/app/prepare?entry=direct");
  expect(net.reads).toEqual([]);
  await page.goto(
    edition + "/#/app/dispatches?group=done&memo=private-fixture",
  );
  await expect(page).toHaveTitle("Synthetic sign-in");
  expect(authReturn(page.url())).toBe("/#/app/dispatches?group=done");
  expect(page.url()).not.toContain("private-fixture");
  expect(net.denied).toEqual([]);
});

test("workspace session, role and logout use the canonical host-only cookie and CSRF", async ({
  page,
  baseURL,
}) => {
  const net = await offlineOrigins(page, baseURL);
  await page.goto(edition + "/#/app/dispatches");
  await expect(page.locator(".workspace-identity-name")).toHaveText(user.name);
  await expect(page.locator(".dispatch-filter")).toBeVisible();
  await expect.poll(() => net.reads).toContain("/api/dispatches");
  await expect(page.locator(".heading-new-dispatch")).toHaveCount(0);
  await page.locator(".workspace-identity-trigger").click();
  const switchHref = await page
    .locator(".workspace-switch-account")
    .getAttribute("href");
  expect(authReturn(switchHref!)).toBe("/#/app/dispatches");
  expect(new URL(switchHref!).searchParams.get("intent")).toBe(
    "switch-account",
  );
  await page.locator(".workspace-sign-out").click();
  await expect(page).toHaveURL(edition + "/");
  expect(net.writes).toEqual(["/api/logout"]);
  expect(net.denied).toEqual([]);
});

test("personal documents use only the personal API and the canonical browser session", async ({
  page,
  baseURL,
}) => {
  const net = await offlineOrigins(page, baseURL);
  await page.goto(edition + "/#/app/my-documents");
  await expect(
    page.getByText("Synthetic private document").first(),
  ).toBeVisible();
  expect(net.reads).toContain("/api/personal/session");
  expect(net.reads).toContain("/api/personal/documents");
  expect(net.reads).not.toContain("/api/session");
  expect(net.writes).toEqual([]);
  expect(net.denied).toEqual([]);
});

test("credentialed private reads require an exact CORS grant", async ({
  page,
  baseURL,
}) => {
  const net = await offlineOrigins(page, baseURL, { grant: "*" });
  await page.goto(edition + "/#/app/dispatches");
  await expect(page).toHaveTitle("Synthetic sign-in");
  expect(net.reads).toContain("/api/session");
  expect(net.reads).not.toContain("/api/dispatches");
  expect(net.denied).toEqual([]);
});

test("an administrator downloads an export with its canonical response filename", async ({
  page,
  baseURL,
}) => {
  const net = await offlineOrigins(page, baseURL, { role: "admin" });
  await page.goto(
    edition + "/#/app/administration/reports?from=2026-10-01&to=2026-10-30",
  );
  const download = page.waitForEvent("download");
  await page
    .locator(".administration-export")
    .first()
    .getByRole("button")
    .click();
  expect((await download).suggestedFilename()).toBe(
    "synthetic-workspace-report.xlsx",
  );
  expect(net.reads).toContain("/api/administration/exports/report");
  expect(net.denied).toEqual([]);
});
