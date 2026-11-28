import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { join, relative } from "node:path";
import ts from "typescript";

/** Publishing must describe the reviewed transport configuration, never a stale flag. */
export async function liveReleaseSending(root) {
  const path = join(root, "wrangler.live.jsonc");
  const parsed = ts.parseConfigFileTextToJson(
    path,
    await readFile(path, "utf8"),
  );
  const vars = parsed.config?.vars;
  if (
    parsed.error ||
    vars?.ENVIRONMENT !== "production" ||
    vars?.MODE !== "production" ||
    !["true", "false"].includes(vars?.LIVE_SENDS_ENABLED)
  )
    throw new Error("RELEASE_SENDING_CONFIGURATION_INVALID");
  const enabled = vars.LIVE_SENDS_ENABLED === "true";
  const channels =
    typeof vars.LIVE_SEND_CHANNELS === "string"
      ? vars.LIVE_SEND_CHANNELS.split(",")
      : [];
  // Fax, postal and Resend email transport are reviewed. Narrowing or disabling remains a rollback.
  // Further channels require a source review, not only a configuration change.
  if (
    enabled &&
    (!channels.length ||
      channels.some(
        (channel) => !["fax", "postal", "email"].includes(channel),
      ) ||
      new Set(channels).size !== channels.length)
  )
    throw new Error("RELEASE_SENDING_CONFIGURATION_INVALID");
  if (
    enabled &&
    channels.includes("email") &&
    (vars.EMAIL_PROVIDER !== "resend" ||
      vars.RESEND_SENDS_ENABLED !== "true" ||
      vars.RESEND_VERIFIED_DOMAIN !== "guteneo.com" ||
      !vars.RESEND_ACCOUNT_ID ||
      !vars.RESEND_DOMAIN_ID ||
      !vars.RESEND_TARIFF_QUALIFIED_UNTIL)
  )
    throw new Error("RELEASE_SENDING_CONFIGURATION_INVALID");
  return {
    liveSendsEnabled: enabled,
    liveSendChannels: enabled ? channels : [],
  };
}

const common = [
  "apps/mcp-document-upload",
  "scripts/build-mcp-document-upload.mjs",
  "scripts/build-mcp-document-upload.d.mts",
  "apps/mcp-ui-probe",
  "scripts/build-mcp-ui-probe.mjs",
  "scripts/build-mcp-ui-probe.d.mts",
  "scripts/release-source.mjs",
  "scripts/deploy-public.mjs",
  "scripts/build-public-pages.mjs",
  "scripts/verify-release.mjs",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
];
export const releaseProfiles = Object.freeze({
  live: Object.freeze({
    output: "dist/web",
    config: "wrangler.live.jsonc",
    build: "scripts/build-live.mjs",
    mode: "production",
    edition: "guteneo",
    publicPreview: false,
    scope: Object.freeze([
      "apps/api",
      "apps/web",
      "packages",
      "migrations",
      "integrations",
      "scripts/build-live.mjs",
      "wrangler.live.jsonc",
      ...common,
    ]),
  }),
  preview: Object.freeze({
    output: "dist/preview",
    config: "wrangler.preview.jsonc",
    build: "scripts/build-preview.mjs",
    mode: "public-design-preview",
    edition: "guteneo",
    publicPreview: true,
    scope: Object.freeze([
      // The downloadable plugin is fingerprinted against MCP implementation sources.
      "apps/api",
      "apps/web",
      "apps/preview",
      "packages",
      "integrations",
      "scripts/build-preview.mjs",
      "wrangler.preview.jsonc",
      ...common,
    ]),
  }),
  // guteneo by victor buck services: the same fictional design preview with
  // the VBS presentation edition, on its own Worker (docs/VBS_EDITION.md).
  vbs: Object.freeze({
    output: "dist/vbs",
    config: "wrangler.vbs.jsonc",
    build: "scripts/build-vbs.mjs",
    mode: "vbs-design-preview",
    edition: "vbs",
    publicPreview: true,
    scope: Object.freeze([
      "apps/api",
      "apps/web",
      "apps/preview",
      "packages",
      "integrations",
      "scripts/build-preview.mjs",
      "scripts/build-vbs.mjs",
      "wrangler.vbs.jsonc",
      ...common,
    ]),
  }),
});
export const sha256 = (value) =>
  createHash("sha256").update(value).digest("hex");

/** Shared by build and deployment: hash the exact bytes, not only the Git tree. */
export async function sourceSnapshot(root, scope) {
  const paths = execFileSync(
    "git",
    [
      "ls-files",
      "-z",
      "--cached",
      "--others",
      "--exclude-standard",
      "--",
      ...scope,
    ],
    { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  )
    .split("\0")
    .filter(Boolean)
    .sort();
  const digest = createHash("sha256");
  for (const path of paths) {
    try {
      digest
        .update(path)
        .update("\0")
        .update(await readFile(join(root, path)))
        .update("\0");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  return digest.digest("hex");
}

export async function collectAssets(output, omit = []) {
  const assets = [];
  async function visit(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = join(directory, entry.name);
      const path = `/${relative(output, file).split("\\").join("/")}`;
      if (omit.includes(path)) continue;
      if (entry.isDirectory()) await visit(file);
      else if (entry.isFile()) {
        const bytes = await readFile(file);
        assets.push({ path, bytes: bytes.length, sha256: sha256(bytes) });
      } else throw new Error("Release assets must be regular files.");
    }
  }
  await visit(output);
  return assets.sort((left, right) => left.path.localeCompare(right.path));
}
