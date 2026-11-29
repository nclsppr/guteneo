import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const runtimeFile = "integrations/mcp-runtime-dependencies.json";

export function versionParts(version) {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version))
    throw new Error(
      "Integration versions must use stable SemVer (major.minor.patch).",
    );
  return version.split(".").map(BigInt);
}

export function isNewer(version, previous) {
  const next = versionParts(version);
  const prior = versionParts(previous);
  for (let i = 0; i < next.length; i++) {
    if (next[i] !== prior[i]) return next[i] > prior[i];
  }
  return false;
}

const sections = [
  "dependencies",
  "devDependencies",
  "optionalDependencies",
  "peerDependencies",
];
const mcpPackage = (name) =>
  name === "agents" || name.startsWith("@modelcontextprotocol/");
const mcpLockPath =
  /(?:^|\/)node_modules\/(?:agents|@modelcontextprotocol\/[^/]+)$/;

function declared(manifest) {
  return Object.fromEntries(
    sections.map((section) => [
      section,
      Object.fromEntries(
        Object.entries(manifest[section] ?? {}).filter(([name]) =>
          mcpPackage(name),
        ),
      ),
    ]),
  );
}

function ordered(value) {
  if (Array.isArray(value)) return value.map(ordered);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .map((key) => [key, ordered(value[key])]),
  );
}

export function runtimeDependencyDigest(manifest, lock) {
  if (!lock?.packages?.[""])
    throw new Error(
      "A complete npm lockfile with its root metadata is required.",
    );
  const state = {
    manifest: declared(manifest),
    root: declared(lock.packages[""]),
    packages: Object.fromEntries(
      Object.entries(lock.packages).filter(([path]) => mcpLockPath.test(path)),
    ),
  };
  return createHash("sha256")
    .update(JSON.stringify(ordered(state)))
    .digest("hex");
}

export function requireDependencyVersion(
  base,
  baseLock,
  candidate,
  candidateLock,
) {
  if (
    runtimeDependencyDigest(base, baseLock) !==
      runtimeDependencyDigest(candidate, candidateLock) &&
    !isNewer(candidate.version, base.version)
  ) {
    throw new Error(
      "Changed MCP runtime dependencies require a higher synchronized plugin version.",
    );
  }
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const [base] = process.argv.slice(2);
  if (process.argv.length !== 3 || !/^[a-f0-9]{40}$/.test(base))
    throw new Error(
      "Expected the exact pull request base or previous main revision.",
    );
  const original = (name) =>
    JSON.parse(
      execFileSync(
        "gh",
        [
          "api",
          "-H",
          "Accept: application/vnd.github.raw+json",
          `repos/{owner}/{repo}/contents/${name}?ref=${base}`,
        ],
        {
          encoding: "utf8",
          maxBuffer: 16 * 1024 * 1024,
        },
      ),
    );
  const current = async (name) => JSON.parse(await readFile(name, "utf8"));
  requireDependencyVersion(
    original("package.json"),
    original("package-lock.json"),
    await current("package.json"),
    await current("package-lock.json"),
  );
}
