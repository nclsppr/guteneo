import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Brand editions share every page, route and authority of the web
 * application; only presentation changes. The canonical "guteneo" edition is
 * unaffected: its edition stylesheet is empty and it has no edition public
 * file. See docs/VBS_EDITION.md.
 */
export const EDITION_STYLESHEET = "virtual:guteneo-edition.css";
export const EDITIONS = Object.freeze(["guteneo", "vbs"]);

const themeColor = { guteneo: "#2450db", vbs: "#003595" };
const types = {
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".mp4": "video/mp4",
};

/** An unknown edition fails the build rather than falling back silently. */
export function resolveEdition(value) {
  if (value === undefined || value === "") return "guteneo";
  if (EDITIONS.includes(value)) return value;
  throw new Error(`Unknown VITE_EDITION: ${value}`);
}

function listFiles(directory) {
  let entries;
  try {
    entries = readdirSync(directory);
  } catch {
    return [];
  }
  return entries.flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory() ? listFiles(path) : [path];
  });
}

/** Files served at the site root by this edition's build only. */
export function editionPublicFiles(edition) {
  const directory = fileURLToPath(
    new URL(`./editions/${edition}/public`, import.meta.url),
  );
  return new Map(
    listFiles(directory).map((path) => [
      `/${relative(directory, path).split(sep).join("/")}`,
      path,
    ]),
  );
}

/** Marks the HTML shell of a non-canonical edition. */
export function transformEditionHtml(html, edition) {
  if (edition === "guteneo") return html;
  return html
    .replace(/<html\b([^>]*)>/i, `<html$1 data-edition="${edition}">`)
    .replace(
      /(<meta\s+name="theme-color"\s+content=")[^"]*(")/i,
      `$1${themeColor[edition]}$2`,
    );
}

export function editionPlugin(edition) {
  const stylesheet = fileURLToPath(
    new URL(`./src/edition-${edition}.css`, import.meta.url),
  );
  const publicFiles = editionPublicFiles(edition);
  return {
    name: "guteneo-edition",
    resolveId(source) {
      return source === EDITION_STYLESHEET ? stylesheet : null;
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = new URL(request.url ?? "/", "http://localhost")
          .pathname;
        const file = publicFiles.get(pathname);
        if (!file || !["GET", "HEAD"].includes(request.method ?? "")) {
          next();
          return;
        }
        response.setHeader(
          "Content-Type",
          types[extname(file)] ?? "application/octet-stream",
        );
        response.end(
          request.method === "HEAD" ? undefined : readFileSync(file),
        );
      });
    },
    generateBundle() {
      for (const [pathname, file] of publicFiles)
        this.emitFile({
          type: "asset",
          fileName: pathname.slice(1),
          source: readFileSync(file),
        });
    },
    transformIndexHtml(html) {
      return transformEditionHtml(html, edition);
    },
  };
}
