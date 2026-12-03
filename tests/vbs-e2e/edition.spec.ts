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
    if (url.hostname.endsWith("victorbuckservices.com"))
      external.push(url.href);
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

test("the homepage carries the edition, the VBS backing and the workshop scene once", async ({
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
  // The backing section is this page's endorsement; the footer does not
  // repeat it here.
  await expect(page.locator(".vbs-endorsement")).toHaveCount(0);
  // The closing keeps its invitation; the edition keeps only the guteneo
  // logo from the canonical motifs: no city view, swallows or printed stamp.
  await expect(page.locator("#home-closing-title")).toBeVisible();
  await expect(page.locator("svg.vbs-workshop-scene")).toHaveCount(1);
  await expect(page.locator(".public-footer-panorama picture")).toHaveCount(0);
  await expect(
    page.locator(".footer-bird, .public-margin-swallow, .founding-stamp"),
  ).toHaveCount(0);
  // One stamp closes the page and one postmark signs the footer: the
  // homepage never repeats a motif or the VBS logo.
  await expect(page.locator("svg.vbs-closing-stamp")).toHaveCount(1);
  await expect(page.locator("svg.vbs-footer-postmark")).toHaveCount(1);
  await expect(page.locator(".vbs-splash-proof")).toHaveCount(0);
  const visibleLogos = await page
    .locator("img.vbs-logo")
    .evaluateAll(
      (images) =>
        images.filter((image) => image.getBoundingClientRect().width > 0)
          .length,
    );
  expect(visibleLogos).toBe(1);
  const logo = await page.request.get(
    "/brand/vbs/victor-buck-services-logo-blue.svg",
  );
  expect(logo.status()).toBe(200);
  expect(logo.headers()["content-type"]).toContain("image/svg+xml");
  await expectNoHorizontalOverflow(page);
  expect(requests.external).toEqual([]);
  expect(requests.backend).toEqual([]);
});

test("the splash keeps the full post office legible in the first viewport", async ({
  page,
  isMobile,
}) => {
  const viewports = isMobile
    ? [page.viewportSize()!]
    : [
        { width: 1280, height: 700 },
        { width: 1470, height: 830 },
        { width: 3840, height: 2160 },
      ];
  await page.goto("/");
  await page
    .locator('.public-header[data-render-state="interactive"]')
    .waitFor();
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    const splash = await page.evaluate(async () => {
      await document.fonts.ready;
      const bounds = (selector: string) =>
        document.querySelector(selector)!.getBoundingClientRect().toJSON();
      return {
        box: bounds(".vbs-splash"),
        stage: bounds(".vbs-splash-stage"),
        portico: bounds(".vbs-splash-portico"),
        heading: bounds(".vbs-splash-heading"),
        actions: [
          ...document.querySelectorAll(".vbs-splash-actions .button"),
        ].map((button) => ({
          height: button.getBoundingClientRect().height,
          fontSize: parseFloat(getComputedStyle(button).fontSize),
        })),
      };
    });
    expect(splash.box.left).toBe(0);
    expect(splash.box.width).toBeCloseTo(viewport.width, 0);
    expect(splash.box.bottom).toBeGreaterThanOrEqual(viewport.height - 1);
    expect(splash.stage.width).toBeCloseTo(viewport.width, 0);
    // Measure the actual building from the roof to its last step: it must
    // stay large, keep its proportions (a flattened elevation fails the
    // ratio) and remain whole inside the first screen.
    expect(splash.portico.width / viewport.width).toBeGreaterThan(
      isMobile ? 0.8 : 0.33,
    );
    expect(splash.portico.height / viewport.height).toBeGreaterThan(
      isMobile ? 0.2 : 0.3,
    );
    expect(splash.portico.height / splash.portico.width).toBeGreaterThan(0.45);
    expect(splash.portico.left).toBeGreaterThan(12);
    expect(splash.portico.right).toBeLessThan(viewport.width - 12);
    expect(splash.portico.top).toBeGreaterThan(splash.heading.bottom + 12);
    expect(splash.portico.bottom).toBeLessThan(viewport.height);
    expect(splash.actions).toHaveLength(2);
    for (const action of splash.actions) {
      expect(action.height).toBeGreaterThanOrEqual(48);
      expect(action.fontSize).toBeGreaterThanOrEqual(16);
    }
  }
});

test("films open on perforated VBS posters without loading the canonical artwork", async ({
  page,
}) => {
  const posters: string[] = [];
  page.on("request", (request) => {
    if (/poster/i.test(new URL(request.url()).pathname))
      posters.push(request.url());
  });
  await page.goto("/how-it-works/");
  // Act once React has taken over the prerendered page.
  await page
    .locator('.public-header[data-render-state="interactive"]')
    .waitFor();
  const poster = page.locator(".homepage-film-frame .vbs-film-poster");
  await poster.scrollIntoViewIfNeeded();
  await expect(poster).toBeVisible();
  await expect(page.locator(".homepage-film-play")).toBeVisible();
  // The poster is a stamp cut by a perforation mask; the footer keeps the
  // page's only postmark.
  expect(
    await poster.evaluate((element) => {
      const style = getComputedStyle(element);
      return style.maskImage || style.webkitMaskImage;
    }),
  ).toContain("radial-gradient");
  await expect(poster.locator("textPath")).toHaveCount(0);
  await expect(page.locator("svg.vbs-footer-postmark")).toHaveCount(1);
  expect(posters).toEqual([]);
});

test("the play control starts the edition's own film with the canonical captions", async ({
  page,
  isMobile,
}) => {
  await page.goto("/how-it-works/");
  await page
    .locator('.public-header[data-render-state="interactive"]')
    .waitFor();
  const film = page.locator(".homepage-film");
  await film.locator(".homepage-film-play").click();
  const video = film.locator("video");
  // Phones receive the vertical cut; both keep the published narration track.
  await expect(video).toHaveAttribute(
    "src",
    isMobile
      ? "/videos/guteneo-vbs-vertical-v1-fr.mp4"
      : "/videos/guteneo-vbs-horizontal-v1-fr.mp4",
  );
  await expect(video.locator("track")).toHaveAttribute(
    "src",
    "/videos/guteneo-v8.fr.vtt",
  );
  const range = await page.request.get(
    "/videos/guteneo-vbs-horizontal-v1-fr.mp4",
    { headers: { Range: "bytes=0-7" } },
  );
  expect(range.status()).toBe(206);
  expect((await range.body()).toString("ascii", 4, 8)).toBe("ftyp");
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
    // Journal articles keep their editorial layout; every other page,
    // assistant guides included, shows the band sketch.
    if (!/^\/journal\/.+/.test(path)) {
      const sketch = page.locator(".vbs-intro-sketch svg.blueprint-sketch");
      await expect(sketch).toHaveCount(1);
      if (!isMobile) await expect(sketch).toBeVisible();
    }
    await expectNoHorizontalOverflow(page);
  });

test("edition copy follows the selected language", async ({ page }) => {
  await page.goto("/?lang=lb");
  await expect(page.locator("#home-title")).toContainText("Dokumenter");
  await expect(page.locator(".vbs-splash-badge")).toContainText(
    "POST Luxembourg Grupp",
  );
  await page.goto("/?lang=de");
  await expect(page.locator("#home-title")).toContainText("Dokumente");
});

test("dark appearance uses the white VBS logo, white stamp paper and ivory postmark ink", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  // The header signature shows from 721 px; narrow screens hide it.
  if (!isMobile) {
    const source = await page
      .locator(".public-header .edition-signature img")
      .evaluate((image: HTMLImageElement) => image.currentSrc);
    expect(source).toMatch(/victor-buck-services-logo-white\.svg$/);
  }
  // The stamp keeps its paper; the postmark follows the wordmark's ivory.
  const paper = await page
    .locator("svg.vbs-closing-stamp > path")
    .first()
    .evaluate((path) => getComputedStyle(path).fill);
  expect(paper).toBe("rgb(255, 255, 255)");
  await expect(page.locator("svg.vbs-footer-postmark")).toHaveCSS(
    "color",
    "rgb(246, 245, 239)",
  );
});

test("reduced motion shows every sketch still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pricing/");
  await expect(page.locator(".public-header")).toHaveAttribute(
    "data-render-state",
    "interactive",
  );
  await expect(page.locator(".vbs-intro-sketch .bs-line").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("public navigation keeps working through the page transition", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The mobile menu has its own navigation suite.");
  await page.goto("/");
  await page.locator(".public-desktop-navigation a[href='/pricing/']").click();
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
