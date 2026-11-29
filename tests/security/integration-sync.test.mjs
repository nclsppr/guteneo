import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { packageFiles } from "../../integrations/package-files.mjs";
import { skillCatalogFile } from "../../integrations/mcp-skills.mjs";
import {
  requireDependencyVersion,
  runtimeDependencyDigest,
  runtimeFile,
} from "../../integrations/runtime-dependencies.mjs";
import {
  syncFile,
  syncIntegrationPackage,
  validateIntegrationSync,
} from "../../integrations/sync.mjs";

const manifests = [
  "package.json",
  "integrations/guteneo/plugin.json",
  "integrations/guteneo/.claude-plugin/plugin.json",
  "integrations/guteneo/.cursor-plugin/plugin.json",
  "integrations/claude/plugins/guteneo/.claude-plugin/plugin.json",
];

async function put(root, file, value) {
  const path = join(root, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, value);
}

async function version(root, value) {
  for (const file of manifests) {
    const manifest = { version: value };
    if (file === "integrations/guteneo/plugin.json")
      manifest.extensions = { "com.openai": { publication: {} } };
    await put(root, file, JSON.stringify(manifest));
  }
  await put(
    root,
    `docs/releases/${value}.md`,
    `# Guteneo ${value}\n\n## Changes\n\nSynthetic update.\n`,
  );
}

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "guteneo-integration-sync-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await put(
    root,
    "apps/api/src/mcp.ts",
    'import { schema } from "../../../packages/contracts/src/mcp-input";\n',
  );
  await put(
    root,
    "packages/contracts/src/mcp-input.ts",
    'export const schema = "original";\n',
  );
  for (const file of packageFiles.filter(
    (file) => file !== "mcp-contract.json",
  ))
    await put(
      root,
      `integrations/guteneo/${file}`,
      file.endsWith("/SKILL.md")
        ? `---\nname: ${file.split("/")[1]}\ndescription: Fixture skill.\n---\n\nFixture instructions.\n`
        : `fixture ${file}\n`,
    );
  await version(root, "0.3.4");
  await put(
    root,
    "package-lock.json",
    JSON.stringify({ packages: { "": {} } }),
  );
  return root;
}

test("the committed package synchronization record matches source", async () => {
  const state = await validateIntegrationSync();
  const plugin = JSON.parse(
    await readFile(
      new URL("../../integrations/guteneo/plugin.json", import.meta.url),
      "utf8",
    ),
  );
  assert.equal(state.pluginVersion, plugin.version);
  assert.ok(state.sources["apps/api/src/mcp.ts"]);
  assert.ok(state.sources["apps/api/src/auth.ts"]);
});

test("unchanged synchronization is deterministic and does not bump versions", async (t) => {
  const root = await fixture(t);
  const first = await syncIntegrationPackage(root);
  const bytes = await readFile(join(root, syncFile));
  assert.deepEqual(await validateIntegrationSync(root), first);
  assert.deepEqual(await syncIntegrationPackage(root), first);
  assert.deepEqual(await readFile(join(root, syncFile)), bytes);
});

test("MCP runtime dependencies in the manifest and lockfile require a synchronized version increase", async (t) => {
  const root = await fixture(t);
  const base = { version: "0.3.4" };
  const baseLock = { packages: { "": {} } };
  await syncIntegrationPackage(root);
  for (const [candidate, lock] of [
    [{ ...base, optionalDependencies: { agents: "1.0.0" } }, baseLock],
    [
      base,
      {
        packages: {
          "": { devDependencies: { "@modelcontextprotocol/client": "^2.0.0" } },
        },
      },
    ],
    [
      base,
      {
        packages: {
          "": {},
          "node_modules/other/node_modules/agents": { version: "1.0.0" },
        },
      },
    ],
    [
      base,
      {
        packages: {
          "": {},
          "node_modules/@modelcontextprotocol/server": { version: "2.0.0" },
        },
      },
    ],
  ]) {
    await put(root, "package.json", JSON.stringify(candidate));
    await put(root, "package-lock.json", JSON.stringify(lock));
    await assert.rejects(
      validateIntegrationSync(root),
      /runtime dependency synchronization record is stale/,
    );
    await assert.rejects(syncIntegrationPackage(root), /higher plugin version/);
    assert.throws(
      () => requireDependencyVersion(base, baseLock, candidate, lock),
      /higher synchronized plugin version/,
    );
    requireDependencyVersion(
      base,
      baseLock,
      { ...candidate, version: "0.3.5" },
      lock,
    );
  }
  await version(root, "0.3.5");
  await syncIntegrationPackage(root);
  await validateIntegrationSync(root);
  const receipt = JSON.parse(await readFile(join(root, runtimeFile), "utf8"));
  assert.equal(receipt.pluginVersion, "0.3.5");
  assert.notEqual(receipt.sha256, runtimeDependencyDigest(base, baseLock));
  assert.ok(!packageFiles.includes("mcp-runtime-dependencies.json"));
});

test("MCP version gate ignores unrelated package changes and lockfile JSON key ordering", () => {
  const manifest = { version: "1.4.0", dependencies: { agents: "1.0.0" } };
  const before = {
    packages: {
      "": manifest,
      "node_modules/agents": { version: "1.0.0", integrity: "sha512-fixture" },
    },
  };
  const after = {
    packages: {
      "node_modules/agents": { integrity: "sha512-fixture", version: "1.0.0" },
      "node_modules/other": { version: "3.2.1" },
      "": manifest,
    },
  };
  requireDependencyVersion(
    manifest,
    before,
    { ...manifest, devDependencies: { other: "3.2.1" } },
    after,
  );
});

test("synchronization projects the versioned release summary and rejects stale portal text", async (t) => {
  const root = await fixture(t);
  const path = "integrations/guteneo/plugin.json";
  const readPlugin = async () =>
    JSON.parse(await readFile(join(root, path), "utf8"));
  const notePath = "docs/releases/0.3.4.md";
  await put(
    root,
    notePath,
    "# Guteneo 0.3.4\n\n## Workflows\n\nFirst line\nand second line.\n\nAnother paragraph.\n",
  );
  const state = await syncIntegrationPackage(root);
  const plugin = await readPlugin();
  assert.equal(
    plugin.extensions["com.openai"].publication.release_notes,
    "Guteneo 0.3.4. First line and second line.",
  );
  plugin.extensions["com.openai"].publication.release_notes =
    "Guteneo 0.3.3. Old notes.";
  await put(root, path, JSON.stringify(plugin));
  await assert.rejects(
    validateIntegrationSync(root),
    /publication notes are stale/,
  );
  await syncIntegrationPackage(root);
  assert.deepEqual(await validateIntegrationSync(root), state);
  await put(root, notePath, "# Guteneo 0.3.4\n\nA different summary.\n");
  const before = await readFile(join(root, path));
  await assert.rejects(syncIntegrationPackage(root), /higher plugin version/);
  assert.deepEqual(await readFile(join(root, path)), before);
});

test("MCP changes fail until the plugin version and archive metadata are refreshed", async (t) => {
  const root = await fixture(t);
  const before = await syncIntegrationPackage(root);
  await put(
    root,
    "apps/api/src/mcp.ts",
    'export const tools = ["new-tool"];\n',
  );
  await assert.rejects(validateIntegrationSync(root), /plugin is stale/);
  await assert.rejects(syncIntegrationPackage(root), /higher plugin version/);
  await version(root, "0.3.5");
  const after = await syncIntegrationPackage(root);
  assert.equal(after.pluginVersion, "0.3.5");
  assert.notEqual(after.mcpSourceSha256, before.mcpSourceSha256);
  assert.notEqual(after.packageSha256, before.packageSha256);
  assert.deepEqual(await validateIntegrationSync(root), after);
});

test("shared schema edits and newly imported MCP files invalidate the record", async (t) => {
  const root = await fixture(t);
  await syncIntegrationPackage(root);
  await put(
    root,
    "packages/contracts/src/mcp-input.ts",
    'export const schema = "changed";\n',
  );
  await assert.rejects(validateIntegrationSync(root), /plugin is stale/);
  await version(root, "0.3.5");
  await syncIntegrationPackage(root);
  await put(root, "apps/api/src/new-tool.ts", 'export const tool = "new";\n');
  await put(
    root,
    "apps/api/src/mcp.ts",
    'import { tool } from "./new-tool";\n',
  );
  await assert.rejects(validateIntegrationSync(root), /plugin is stale/);
  await version(root, "0.3.6");
  const state = await syncIntegrationPackage(root);
  assert.ok(state.sources["apps/api/src/new-tool.ts"]);
  await put(
    root,
    "apps/api/src/new-tool.ts",
    'export const tool = "changed";\n',
  );
  await assert.rejects(validateIntegrationSync(root), /plugin is stale/);
});

test("changed skill content, mismatched versions and version downgrades are rejected", async (t) => {
  const root = await fixture(t);
  await syncIntegrationPackage(root);
  await put(
    root,
    "integrations/guteneo/skills/get-started/SKILL.md",
    "---\nname: get-started\ndescription: Fixture skill.\n---\n\nChanged instructions.\n",
  );
  await assert.rejects(validateIntegrationSync(root), /plugin is stale/);
  await assert.rejects(syncIntegrationPackage(root), /higher plugin version/);
  await put(root, "integrations/guteneo/plugin.json", '{"version":"0.3.5"}');
  await assert.rejects(syncIntegrationPackage(root), /versions disagree/);
  await version(root, "0.3.3");
  await assert.rejects(syncIntegrationPackage(root), /higher plugin version/);
});

test("a missing synchronization record fails validation", async (t) => {
  const root = await fixture(t);
  await assert.rejects(validateIntegrationSync(root), /record is missing/);
});

test("pinned App resource metadata changes require a synchronized newer package", async (t) => {
  const root = await fixture(t);
  const path = "packages/contracts/src/app-resource.json";
  await put(
    root,
    path,
    JSON.stringify({
      resourceUri: "ui://fixture/upload",
      sha256: "a".repeat(64),
    }),
  );
  await put(
    root,
    "apps/api/src/mcp.ts",
    'import manifest from "../../../packages/contracts/src/app-resource.json";\nexport const uri = manifest.resourceUri;\n',
  );
  const before = await syncIntegrationPackage(root);
  assert.ok(before.sources[path]);
  await put(
    root,
    path,
    JSON.stringify({
      resourceUri: "ui://fixture/upload",
      sha256: "b".repeat(64),
    }),
  );
  await assert.rejects(validateIntegrationSync(root), /plugin is stale/);
  await assert.rejects(syncIntegrationPackage(root), /higher plugin version/);
  await version(root, "0.3.5");
  const after = await syncIntegrationPackage(root);
  assert.notEqual(after.mcpSourceSha256, before.mcpSourceSha256);
  assert.deepEqual(await validateIntegrationSync(root), after);
});

test("MCP skill references travel with each skill and share content by digest", async (t) => {
  const root = await fixture(t);
  const entry = "integrations/guteneo/skills/email/SKILL.md";
  const source = await readFile(join(root, entry), "utf8");
  await put(
    root,
    entry,
    source + "[Transfer](../get-started/references/original-pdf-transfer.md)\n",
  );
  const current = await syncIntegrationPackage(root);
  assert.ok(current.sources[skillCatalogFile]);
  const catalog = JSON.parse(
    await readFile(join(root, skillCatalogFile), "utf8"),
  );
  const email = catalog.skills.find(
    (skill) => skill.frontmatter.name === "email",
  );
  const gettingStarted = catalog.skills.find(
    (skill) => skill.frontmatter.name === "get-started",
  );
  const localUri = new URL("references/original-pdf-transfer.md", email.uri)
    .href;
  const localReference = email.resources.find(
    (resource) => resource.uri === localUri,
  );
  const canonicalReference = gettingStarted.resources.find((resource) =>
    resource.uri.endsWith("/original-pdf-transfer.md"),
  );
  assert.equal(localReference.digest, canonicalReference.digest);
  const instructions =
    catalog.texts[
      email.resources.find((resource) => resource.uri === email.uri).digest
    ];
  assert.match(
    instructions,
    /\[Transfer\]\(references\/original-pdf-transfer\.md\)/,
  );
  assert.equal(
    catalog.texts[localReference.digest],
    "fixture skills/get-started/references/original-pdf-transfer.md\n",
  );

  await put(root, skillCatalogFile, "{}");
  await assert.rejects(validateIntegrationSync(root), /skill catalog is stale/);
  await syncIntegrationPackage(root);
  assert.deepEqual(await validateIntegrationSync(root), current);
});

test("MCP skills reject relative links to unbundled files", async (t) => {
  const root = await fixture(t);
  const entry = "integrations/guteneo/skills/email/SKILL.md";
  const source = await readFile(join(root, entry), "utf8");
  await put(
    root,
    entry,
    source + "[Helper](../../scripts/upload-private-pdf.py)\n",
  );
  await assert.rejects(
    syncIntegrationPackage(root),
    /Unbundled link in MCP skill email/,
  );
});
