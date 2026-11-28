import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import site from "../packages/contracts/src/public-site.json" with { type: "json" };
import mcpUiProbeManifest from "../packages/contracts/src/mcp-ui-probe-resource.json" with { type: "json" };
import mcpDocumentUploadManifest from "../packages/contracts/src/mcp-document-upload-resource.json" with { type: "json" };

const defaultDownloadConcurrency = 4;
const requestDeadlineMs = 30_000;

export function parseReleaseVerifyConcurrency(value) {
  if (value === undefined) return defaultDownloadConcurrency;
  if (typeof value !== "string" || !["1", "2", "3", "4"].includes(value))
    throw new Error("GUTENEO_RELEASE_VERIFY_CONCURRENCY must be 1, 2, 3 or 4.");
  return Number(value);
}

/** Verify internal localized bytes through their only public URL. */
function publicAssetPath(path) {
  if (
    path === site.localizedPrefix ||
    path.startsWith(`${site.localizedPrefix}/`)
  ) {
    const relative = path.slice(site.localizedPrefix.length + 1);
    const separator = relative.indexOf("/");
    const locale = relative.slice(0, separator);
    const document = relative.slice(separator);
    const pathname = document.endsWith("/index.html")
      ? document.slice(0, -"index.html".length)
      : null;
    if (!site.locales.includes(locale) || !site.paths.includes(pathname))
      throw new Error(`Invalid localized asset path: ${path}`);
    return `${pathname}?lang=${locale}`;
  }
  // Workers Static Assets canonicalizes /index.html to / with HTTP 307.
  return path.endsWith("/index.html")
    ? path.slice(0, -"index.html".length)
    : path;
}

export async function verifyRelease(
  originArgument,
  local,
  fetcher = fetch,
  { concurrency = defaultDownloadConcurrency } = {},
) {
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 4)
    throw new Error("Download concurrency must be an integer from 1 to 4.");
  const origin = new URL(originArgument);
  if (
    origin.protocol !== "https:" ||
    origin.pathname !== "/" ||
    origin.search ||
    origin.hash ||
    origin.username ||
    origin.password
  )
    throw new Error("A credential-free HTTPS origin is required.");
  if (local.sourceDirty || !/^[a-f0-9]{40}$/.test(local.sourceCommit))
    throw new Error("Final proof requires a clean committed local build.");
  const fetchPublic = async (path) => {
    if (!path.startsWith("/") || path.startsWith("//") || path.includes(".."))
      throw new Error("Invalid asset path.");
    const url = new URL(path, origin);
    if (url.origin !== origin.origin) throw new Error("Asset origin changed.");
    url.searchParams.set("release-proof", local.sourceCommit);
    const response = await fetcher(url, {
      redirect: "error",
      signal: AbortSignal.timeout(requestDeadlineMs),
      headers: { "Cache-Control": "no-cache" },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${path}`);
    return response;
  };
  const remote = await (await fetchPublic("/release.json")).json();
  for (const field of [
    "version",
    "sourceCommit",
    "sourceDirty",
    "sourceSnapshotSha256",
    "assetsSha256",
    "mode",
    "publicPreview",
    "edition",
    "liveSendsEnabled",
  ])
    if (remote[field] !== local[field])
      throw new Error(`Deployed release mismatch: ${field}`);
  if (
    JSON.stringify(remote.liveSendChannels) !==
    JSON.stringify(local.liveSendChannels)
  )
    throw new Error("Deployed release mismatch: liveSendChannels");
  let checked = 0;
  const files = [...local.assets];
  const configurationFiles = [];
  const dynamicResources = [];
  if (!files.some((entry) => entry.path === "/robots.txt"))
    throw new Error("Release manifest is missing robots.txt.");
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      for (;;) {
        const entry = files.shift();
        if (!entry) return;
        if (entry.path === "/_headers") {
          configurationFiles.push(entry.path);
          continue;
        }
        if (entry.path === "/robots.txt") {
          // The same bundle intentionally serves a different policy on fallback hosts.
          // Check the entire generated policy, never waive verification of this route.
          const response = await fetchPublic(entry.path);
          const expected =
            origin.origin === site.origin
              ? `User-agent: *\nAllow: /\n${site.privatePrefixes.map((prefix) => `Disallow: /${prefix}`).join("\n")}\nSitemap: ${site.origin}/sitemap.xml\n`
              : "User-agent: *\nDisallow: /\n";
          if (
            (await response.text()) !== expected ||
            !response.headers.get("content-type")?.startsWith("text/plain") ||
            response.headers.get("x-content-type-options") !== "nosniff" ||
            !response.headers.get("x-robots-tag")?.includes("noindex")
          )
            throw new Error("Host-specific robots policy differs: /robots.txt");
          dynamicResources.push(entry.path);
          continue;
        }
        // Verify the same document bytes at the canonical route without following
        // arbitrary redirects from a release manifest.
        const publicPath = publicAssetPath(entry.path);
        const response = await fetchPublic(publicPath);
        if (
          [mcpUiProbeManifest.path, mcpDocumentUploadManifest.path].includes(
            entry.path,
          ) &&
          (response.headers
            .get("content-type")
            ?.split(";")[0]
            .trim()
            .toLowerCase() !== "text/plain" ||
            response.headers.get("x-content-type-options") !== "nosniff" ||
            !response.headers.get("x-robots-tag")?.includes("noindex"))
        )
          throw new Error("Diagnostic source must remain inert public text.");
        const bytes = new Uint8Array(await response.arrayBuffer());
        const digest = createHash("sha256").update(bytes).digest("hex");
        if (digest !== entry.sha256 || bytes.length !== entry.bytes)
          throw new Error(`Served bytes differ: ${entry.path}`);
        checked++;
      }
    }),
  );
  const page = await fetchPublic("/");
  if (
    page.headers.get("x-content-type-options") !== "nosniff" ||
    !page.headers
      .get("content-security-policy")
      ?.includes("frame-ancestors 'none'")
  )
    throw new Error("Required public security headers are missing.");
  const pageRobots = page.headers.get("x-robots-tag") ?? "";
  if (
    origin.origin === site.origin
      ? /noindex|none/i.test(pageRobots)
      : !/noindex/i.test(pageRobots)
  )
    throw new Error("Public page indexing header does not match its host.");
  return {
    origin: origin.origin,
    version: remote.version,
    sourceCommit: remote.sourceCommit,
    sourceDirty: remote.sourceDirty,
    sourceSnapshotSha256: remote.sourceSnapshotSha256,
    publicAssetsVerified: checked,
    configurationFiles,
    dynamicResources,
    robotsPolicyVerified: true,
    securityHeadersVerified: true,
    downloadConcurrency: concurrency,
    requestDeadlineMs,
    verifiedAt: new Date().toISOString(),
  };
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const [originArgument, manifestPath] = process.argv.slice(2);
  if (!originArgument || !manifestPath)
    throw new Error(
      "Pass a public origin and its local release.json manifest.",
    );
  const concurrency = parseReleaseVerifyConcurrency(
    process.env.GUTENEO_RELEASE_VERIFY_CONCURRENCY,
  );
  const local = JSON.parse(await readFile(manifestPath, "utf8"));
  console.log(
    JSON.stringify(
      await verifyRelease(originArgument, local, fetch, { concurrency }),
      null,
      2,
    ),
  );
}
