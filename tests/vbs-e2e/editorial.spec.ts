import { expect, test } from "@playwright/test";

const issues = [
  ["from-gutenberg-to-digital", "gutenberg-to-digital"],
  ["printing-history-luxembourg", "luxembourg-printing"],
];

for (const [slug, drawing] of issues) {
  test(`the ${drawing} plate follows the selected appearance and has a matching sharing image`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto(`/journal/${slug}/`);
    const picture = page.locator(".article-hero img");
    const source = `/editorial/vbs/${drawing}`;
    await expect(picture).toHaveAttribute("src", source + ".svg");
    await expect(picture).not.toHaveAttribute("srcset");
    await picture.evaluate((img: HTMLImageElement) => img.decode());
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://vbs.guteneo.com" + source + ".webp",
    );
    expect(
      (await page.request.get(source + ".webp")).headers()["content-type"],
    ).toContain("image/webp");
    const signature = page.locator(".public-header .brand-wordmark");
    await expect(signature).toHaveCSS("color", "rgb(24, 27, 34)");
    const light = await picture.screenshot();
    await page.locator(".public-header [data-theme-toggle]").first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect
      .poll(async () => (await picture.screenshot()).equals(light))
      .toBe(false);
    await expect(signature).toHaveCSS("color", "rgb(246, 245, 239)");
    await expect(signature).toHaveText("guteneo");
    await expect(signature).toHaveCSS("font-family", /EB Garamond/);
    await expect(page.locator(".public-header img.brand-mark")).toHaveAttribute(
      "src",
      "/brand/guteneo-portrait-128.webp",
    );
  });
}
