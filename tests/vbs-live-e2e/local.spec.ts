import { randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";

const edition = "http://localhost:8894";
const service = "http://localhost:8887";

async function canonicalResponse(
  page: Page,
  method: string,
  path: string,
  act: () => Promise<unknown>,
) {
  const [response] = await Promise.all([
    page.waitForResponse((candidate) => {
      const url = new URL(candidate.url());
      return (
        url.origin === service &&
        url.pathname === path &&
        candidate.request().method() === method
      );
    }),
    act(),
  ]);
  expect(response.ok(), `${method} ${path} returned ${response.status()}`).toBe(
    true,
  );
  expect(await response.headerValue("access-control-allow-origin")).toBe(
    edition,
  );
  expect(await response.headerValue("access-control-allow-credentials")).toBe(
    "true",
  );
  return response;
}

test("a local browser session reads all four spaces, creates and removes a private template, then signs out", async ({
  page,
  context,
  browserName,
}) => {
  // Let the browser do its real preflights and send its actual host-only cookie.
  // Block other destinations before any network traffic can leave loopback.
  const outside: string[] = [];
  await context.route(
    (url) =>
      /^https?:$/.test(url.protocol) &&
      ![service, edition].includes(url.origin),
    (route) => {
      outside.push(new URL(route.request().url()).origin);
      return route.abort();
    },
  );
  const login = await context.request.post(service + "/api/dev/login", {
    headers: { Origin: service },
    data: { organization: browserName === "webkit" ? "studio" : "atelier" },
  });
  expect(login.status()).toBe(200);
  const setCookie = login.headers()["set-cookie"] ?? "";
  expect(
    /^guteneo_session=/.test(setCookie) &&
      /; HttpOnly/i.test(setCookie) &&
      !/; Domain=/i.test(setCookie),
  ).toBe(true);
  const session = await login.json();

  for (const [route, resource] of [
    ["/app/dispatches", "/api/dispatches"],
    ["/app/administration", "/api/administration/overview"],
    ["/app/my-documents", "/api/personal/documents"],
    ["/app/studio/templates", "/api/templates"],
  ]) {
    await canonicalResponse(page, "GET", resource, () =>
      page.goto(edition + "/#" + route),
    );
    await expect(page.locator(".workspace-identity-name")).toHaveText(
      session.user.name,
    );
    await expect(page.locator("html")).toHaveAttribute("data-edition", "vbs");
    expect(new URL(page.url()).origin).toBe(edition);
  }

  const title = "Local VBS template " + randomUUID();
  await page
    .getByRole("button", { name: "Nouveau modèle", exact: true })
    .click();
  const form = page.locator("#blank-template-form");
  await form.getByRole("textbox").fill(title);
  const creation = await canonicalResponse(page, "POST", "/api/templates", () =>
    form.getByRole("button").click(),
  );
  const model = await creation.json();
  try {
    expect(model.state).toBe("draft");
    expect(model.visibility).toBe("private");
    expect(
      (await creation.request().headerValue("x-csrf-token")) ===
        session.csrfToken,
    ).toBe(true);
    await expect(page).toHaveURL(
      new RegExp("#/app/studio/template/" + model.id + "$"),
    );
    await page.goto(edition + "/#/app/studio/templates");
    const row = page.locator(".studio-template-row").filter({ hasText: title });
    await expect(row.getByRole("link", { name: title })).toBeVisible();
    await row
      .getByRole("button", { name: `Supprimer le modèle ${title}` })
      .click();
    await canonicalResponse(page, "DELETE", "/api/templates/" + model.id, () =>
      row
        .getByRole("button", { name: "Supprimer le modèle", exact: true })
        .click(),
    );
    await expect(row).toHaveCount(0);
  } finally {
    // The worker owns a persistent but isolated local D1. Clean up this test's
    // own draft if a UI assertion failed before the delete reached the Worker.
    const itemUrl = service + "/api/templates/" + model.id;
    const remaining = await context.request.get(itemUrl);
    if (remaining.ok()) {
      const current = await remaining.json();
      const cleanup = await context.request.delete(itemUrl, {
        headers: { Origin: service, "X-CSRF-Token": session.csrfToken },
        data: { expectedRevision: current.revision },
      });
      expect(cleanup.ok()).toBe(true);
    } else expect(remaining.status()).toBe(404);
  }

  await page.locator(".workspace-identity-trigger").click();
  const logout = await canonicalResponse(page, "POST", "/api/logout", () =>
    page.locator(".workspace-sign-out").click(),
  );
  expect(
    (await logout.request().headerValue("x-csrf-token")) === session.csrfToken,
  ).toBe(true);
  await expect(page).toHaveURL(edition + "/");
  const denied = await page.evaluate(async (origin) => {
    const paths = ["/api/session", "/api/personal/session"];
    return Promise.all(
      paths.map(
        async (path) =>
          (await fetch(origin + path, { credentials: "include" })).status,
      ),
    );
  }, service);
  expect(denied).toEqual([401, 401]);
  expect(
    (await context.cookies(service)).some(
      (cookie) => cookie.name === "guteneo_session",
    ),
  ).toBe(false);
  expect(outside).toEqual([]);
});
