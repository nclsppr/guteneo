import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { PDFME_VERSION } from "../../packages/contracts/src/templates";

type LockedPackage = {
  version?: string;
  peerDependencies?: Record<string, string>;
};
type Manifest = {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  overrides?: Record<string, unknown>;
};
type Lockfile = { packages: Record<string, LockedPackage> };

function resolvedDependency(
  packages: Lockfile["packages"],
  parent: string,
  dependency: string,
): LockedPackage | undefined {
  let cursor = parent;
  while (true) {
    const found =
      packages[`${cursor ? `${cursor}/` : ""}node_modules/${dependency}`];
    if (found) return found;
    if (!cursor) return undefined;
    const ancestor = cursor.lastIndexOf("/node_modules/");
    cursor = ancestor < 0 ? "" : cursor.slice(0, ancestor);
  }
}

export function requireDependencyCompatibility(
  manifest: Manifest,
  lockfile: Lockfile,
  engineVersion = PDFME_VERSION,
): void {
  const packages = lockfile.packages;
  for (const name of ["common", "generator", "schemas", "ui"]) {
    const dependency = `@pdfme/${name}`;
    assert.equal(
      manifest.dependencies?.[dependency],
      engineVersion,
      `${dependency} requires a reviewed template engine migration: the public and stored envelope contract advertises ${engineVersion}`,
    );
    assert.equal(
      packages[`node_modules/${dependency}`]?.version,
      engineVersion,
      `${dependency} must resolve to the advertised template engine version`,
    );
  }
  const pdfLib = manifest.dependencies?.["@pdfme/pdf-lib"];
  assert.match(
    pdfLib ?? "",
    /^\d+\.\d+\.\d+$/,
    "@pdfme/pdf-lib must be an explicit exact dependency so grouped updates cannot retain an incompatible wildcard transitive version",
  );
  assert.equal(packages["node_modules/@pdfme/pdf-lib"]?.version, pdfLib);

  const agents = packages["node_modules/agents"];
  assert.ok(
    agents?.version && agents.peerDependencies,
    "The locked agents package and its MCP peer metadata are required for compatibility evidence",
  );
  assert.equal(
    manifest.dependencies?.agents,
    agents.version,
    "The direct agents dependency must match its locked version",
  );
  for (const name of ["client", "server", "sdk"]) {
    const dependency = `@modelcontextprotocol/${name}`;
    const peer: string | undefined = agents.peerDependencies[dependency];
    assert.match(
      peer ?? "",
      /^\d+\.\d+\.\d+$/,
      `${dependency} requires complete exact agents peer metadata; qualify a changed peer contract before automatic updates`,
    );
    assert.equal(
      manifest.dependencies?.[dependency],
      peer,
      `${dependency} must retain the exact ${peer} peer required by agents; qualify an aligned agents/SDK update together`,
    );
    assert.equal(packages[`node_modules/${dependency}`]?.version, peer);
  }

  // Miniflare pins its transports exactly; these scoped overrides carry the
  // patched releases until an adopted Miniflare resolves them natively.
  const patchedTransports = { undici: "7.30.1", ws: "8.23.1" };
  assert.deepEqual(
    manifest.overrides?.miniflare,
    patchedTransports,
    "The undici and ws security overrides must cover every Miniflare version, including the next Wrangler dependency",
  );
  const miniflarePaths = Object.keys(packages).filter((path) =>
    /(?:^|\/)node_modules\/miniflare$/.test(path),
  );
  assert.ok(
    miniflarePaths.includes("node_modules/miniflare") &&
      packages["node_modules/miniflare"]?.version &&
      manifest.devDependencies?.miniflare,
    "The direct locked Miniflare package is required for patched transport compatibility evidence",
  );
  assert.equal(
    packages["node_modules/miniflare"].version,
    manifest.devDependencies.miniflare,
    "The direct Miniflare dependency must match its locked version",
  );
  for (const path of miniflarePaths) {
    for (const [transport, version] of Object.entries(patchedTransports)) {
      assert.equal(
        resolvedDependency(packages, path, transport)?.version,
        version,
        `${path} must resolve the qualified patched ${transport} version; a Wrangler update cannot reintroduce the vulnerable nested copy`,
      );
    }
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const root = new URL("../../", import.meta.url);
  const [manifest, lockfile] = await Promise.all(
    ["package.json", "package-lock.json"].map(async (name) =>
      JSON.parse(await readFile(new URL(name, root), "utf8")),
    ),
  );
  requireDependencyCompatibility(manifest, lockfile);
  console.log(
    "Dependency compatibility passed: template engine, exact MCP peers and patched Miniflare transport.",
  );
}
