import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  EDITIONS,
  editionPublicFiles,
  resolveEdition,
  transformEditionHtml,
} from "../../apps/web/edition-plugin.mjs";
import { glyphs } from "../../apps/web/src/guteneo-icons";
import { sketches } from "../../apps/web/src/blueprint-sketches";
import { sketchForPage } from "../../apps/web/src/vbs-public";
import editionCatalog from "../../apps/web/src/locales/messages-vbs-edition.json";
import provenance from "../../assets/brand/vbs/victor-buck-services-logos.json";
import site from "../../packages/contracts/src/public-site.json";
import { getMessageCatalogs } from "../../apps/web/src/message-catalogs-source";

// guteneo by victor buck services: docs/VBS_EDITION.md.
describe("brand edition build", () => {
  it("resolves only known editions and never falls back silently", () => {
    expect(EDITIONS).toEqual(["guteneo", "vbs"]);
    expect(resolveEdition(undefined)).toBe("guteneo");
    expect(resolveEdition("")).toBe("guteneo");
    expect(resolveEdition("vbs")).toBe("vbs");
    expect(() => resolveEdition("VBS")).toThrow(/Unknown VITE_EDITION/);
  });

  it("marks only the VBS shell and keeps the canonical one unchanged", () => {
    const shell =
      '<!doctype html><html lang="en"><head><meta name="theme-color" content="#2450db" /></head></html>';
    expect(transformEditionHtml(shell, "guteneo")).toBe(shell);
    const vbs = transformEditionHtml(shell, "vbs");
    expect(vbs).toContain('<html lang="en" data-edition="vbs">');
    expect(vbs).toContain('content="#003595"');
  });

  it("serves the official VBS logos byte for byte, and nothing for guteneo.com", () => {
    expect(editionPublicFiles("guteneo").size).toBe(0);
    const files = editionPublicFiles("vbs");
    expect(
      [...files.keys()].filter((path) => path.startsWith("/brand/")).sort(),
    ).toEqual(provenance.files.map((file) => file.servedAt).sort());
    for (const file of provenance.files) {
      const bytes = readFileSync(files.get(file.servedAt)!);
      expect(bytes.length).toBe(file.bytes);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(
        file.sha256,
      );
      expect(bytes.toString("utf8")).not.toMatch(
        /<script|onload=|javascript:|xlink:href|<foreignObject|https?:\/\/(?!www\.w3\.org\/)/i,
      );
    }
  });
});

describe("edition copy", () => {
  it("adds complete four-language copy without redefining ordinary strings", () => {
    const ordinary = getMessageCatalogs(true);
    for (const [french, translations] of Object.entries(
      editionCatalog as Record<string, string[]>,
    )) {
      expect(translations, french).toHaveLength(3);
      for (const text of [french, ...translations])
        expect(text.trim(), french).not.toBe("");
      expect(Object.hasOwn(ordinary.english, translations[0]), french).toBe(
        false,
      );
      // Emphasis markers must pair up in every language.
      for (const text of [french, ...translations])
        expect(text.split("*").length % 2, text).toBe(1);
    }
  });

  it("keeps French high punctuation on its line", () => {
    for (const french of Object.keys(editionCatalog))
      expect(french, french).not.toMatch(/ [:;%?!]/);
  });
});

describe("architect sketches and glyphs", () => {
  it("draws every public page except the homepage hero", () => {
    for (const path of [
      ...site.paths.filter((path) => path !== "/"),
      "/sign-in",
    ]) {
      const name = sketchForPage(path);
      expect(name, path).toBeDefined();
      expect(Object.keys(sketches), path).toContain(name);
    }
    expect(sketchForPage("/sign-in")).toBe("key");
  });

  it("keeps glyph geometry to plain path commands on the 24-unit grid", () => {
    for (const [name, glyph] of Object.entries(glyphs)) {
      for (const d of [glyph.tone, glyph.line]) {
        expect(d, name).toMatch(/^M[\d\s.,MmLlHhVvCcSsQqTtAaZz-]+$/);
        const numbers = d.match(/-?\d*\.?\d+/g)!.map(Number);
        expect(Math.max(...numbers.map(Math.abs)), name).toBeLessThanOrEqual(
          24,
        );
      }
    }
  });
});
