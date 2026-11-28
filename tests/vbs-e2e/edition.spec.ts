import { expect, test, type Page } from "@playwright/test";
import site from "../../packages/contracts/src/public-site.json" with { type: "json" };

// guteneo by victor buck services (docs/VBS_EDITION.md): presentation only,
// over the fictional browser-only preview. These checks run against the
// built edition; they qualify no deployment, provider or real account.

function watchRequests(page: Page) {
  const external: string[] = [];
  const backend: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.hostname.endsWith("victorbuckservices.com")) external.push(url.href);
    if (/^\/(api|auth|oauth|mcp)(\/|$)/.test(url.pathname))
      backend.push(url.pathname);
  });
  return { external, backend };
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test("the homepage carries the edition, the VBS endorsement and the workshop scene", async ({
  page,
  isMobile,
}) => {
  const requests = watchRequests(page);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-edition", "vbs");
  await expect(page.locator("#home-title")).toContainText("documents");
  if (!isMobile)
    await expect(
      page.locator(".public-header .edition-signature img"),
    ).toBeVisible();
  await expect(page.locator(".vbs-backing")).toContainText("POST Luxembourg");
  await expect(page.locator(".vbs-credentials li")).toHaveCount(4);
  await expect(page.locator(".vbs-endorsement")).toContainText(
    "groupe POST Luxembourg",
  );
  // The closing keeps its invitation and swallows; the city view is replaced.
  await expect(page.locator("#home-closing-title")).toBeVisible();
  await expect(page.locator("svg.vbs-workshop-scene")).toHaveCount(1);
  await expect(page.locator(".public-footer-panorama picture")).toHaveCount(0);
  await expect(page.locator(".luxembourg-birds .footer-bird")).toHaveCount(3);
  const logo = await page.request.get(
    "/brand/vbs/victor-buck-services-logo-blue.svg",
  );
  expect(logo.status()).toBe(200);
  expect(logo.headers()["content-type"]).toContain("image/svg+xml");
  await expectNoHorizontalOverflow(page);
  expect(requests.external).toEqual([]);
  expect(requests.backend).toEqual([]);
});

for (const path of site.paths.filter((path) => path !== "/"))
  test(`${path} opens on its drafting band with the shared footer`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-edition", "vbs");
    await expect(page.locator(".vbs-endorsement")).toHaveCount(1);
    await expect(page.locator(".public-site-footer-navigation")).toBeVisible();
    // Article guides keep their own layout; the others show the band sketch.
    if (!/^\/(assistants|journal)\/.+/.test(path)) {
      const sketch = page.locator(".vbs-intro-sketch svg.blueprint-sketch");
      await expect(sketch).toHaveCount(1);
      if (!isMobile) await expect(sketch).toBeVisible();
    }
    await expectNoHorizontalOverflow(page);
  });

test("edition copy follows the selected language", async ({ page }) => {
  await page.goto("/?lang=lb");
  await expect(page.locator("#home-title")).toContainText("Dokumenter");
  await expect(page.locator(".vbs-endorsement")).toContainText(
    "POST Luxembourg Grupp",
  );
  await page.goto("/?lang=de");
  await expect(page.locator("#home-title")).toContainText("Dokumente");
});

test("dark appearance uses the white VBS logo on the dark surface", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The header signature is hidden on narrow screens.");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const source = await page
    .locator(".public-header .edition-signature img")
    .evaluate((image: HTMLImageElement) => image.currentSrc);
  expect(source).toMatch(/victor-buck-services-logo-white\.svg$/);
});

test("reduced motion shows every sketch still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pricing/");
  const animation = await page
    .locator(".vbs-intro-sketch .bs-line")
    .first()
    .evaluate((path) => getComputedStyle(path).animationName);
  expect(animation).toBe("none");
});

test("public navigation keeps working through the page transition", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The mobile menu has its own navigation suite.");
  await page.goto("/");
  await page
    .locator(".public-desktop-navigation a[href='/pricing/']")
    .click();
  await expect(page).toHaveURL(/\/pricing\/$/);
  await expect(page.locator(".public-detail-heading h1")).toBeVisible();
  await expect(page.locator(".vbs-intro-sketch")).toHaveCount(1);
});

test("the workspace frame shows the edition signature, glyphs and home band", async ({
  page,
}) => {
  const requests = watchRequests(page);
  await page.goto("/#/app");
  await expect(page.locator(".workspace-v2")).toBeVisible();
  await expect(page.locator(".sidebar-brand .edition-signature")).toHaveCount(
    1,
  );
  expect(
    await page.locator(".workspace-navigation svg.glyph").count(),
  ).toBeGreaterThan(5);
  await expect(page.locator(".page-heading.page-heading-band")).toHaveCount(1);
  await expectNoHorizontalOverflow(page);
  expect(requests.external).toEqual([]);
  expect(requests.backend).toEqual([]);
});
