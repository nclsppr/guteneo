import { execFileSync } from "node:child_process";
import { rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";
import { build } from "vite";
import { buildPublicPages } from "./build-public-pages.mjs";
import { buildIntegrationPackage } from "../integrations/build.mjs";
import site from "../packages/contracts/src/public-site.json" with { type: "json" };

import {
  collectAssets,
  releaseProfiles,
  sha256 as digest,
  sourceSnapshot,
} from "./release-source.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const git = (...args) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8" });

/**
 * Builds a browser-only fictional design preview: the canonical preview
 * (`preview`) or a brand edition of it such as `vbs`. Both share the same
 * fixture model, Worker and refusal of every backend path; only the profile's
 * output, mode and presentation edition differ. See docs/PUBLIC_PREVIEW.md and
 * docs/VBS_EDITION.md.
 */
export async function buildDesignPreview(target) {
  const profile = releaseProfiles[target];
  if (!profile?.publicPreview)
    throw new Error(`Not a public design preview profile: ${target}`);
  const output = join(root, profile.output);
  const sourcePaths = profile.scope;
  const sourceCommit = git("rev-parse", "HEAD").trim();
  const sourceTree = git("rev-parse", "HEAD^{tree}").trim();
  const sourceDirty =
    git("status", "--porcelain", "--", ...sourcePaths).trim().length > 0;
  const sourceSnapshotSha256 = await sourceSnapshot(root, sourcePaths);
  process.env.VITE_PUBLIC_PREVIEW = "true";
  // Set explicitly so a shell variable can never rebrand another profile.
  process.env.VITE_EDITION = profile.edition;
  await build({
    configFile: join(root, "apps/web/vite.config.ts"),
    build: { outDir: output, emptyOutDir: true },
  });
  await buildPublicPages({ root, output, indexable: true });
  await buildIntegrationPackage(join(output, "integrations"));
  // The preview Worker refuses these backend paths before its asset binding.
  // Remove copied business assets before publishing their manifest hashes.
  for (const prefix of ["review", ...site.privatePrefixes])
    await rm(join(output, prefix), { recursive: true, force: true });
  if (sourceSnapshotSha256 !== (await sourceSnapshot(root, sourcePaths)))
    throw new Error(
      "Source changed during the preview build. Rebuild before deployment.",
    );

  const assets = await collectAssets(output);
  const release = {
    product: "Guteneo",
    mode: profile.mode,
    edition: profile.edition,
    publicPreview: true,
    liveSendsEnabled: false,
    sourceCommit,
    sourceTree,
    sourceDirty,
    sourceSnapshotSha256,
    sourceSnapshotScope: sourcePaths,
    builtAt: new Date().toISOString(),
    assetsSha256: digest(JSON.stringify(assets)),
    assets,
  };
  await writeFile(
    join(output, "release.json"),
    `${JSON.stringify(release, null, 2)}\n`,
  );
  await writeFile(
    join(output, "health.json"),
    `${JSON.stringify(
      {
        status: "ok",
        mode: release.mode,
        liveSendsEnabled: false,
        sourceCommit,
        sourceSnapshotSha256,
        assetsSha256: release.assetsSha256,
        builtAt: release.builtAt,
      },
      null,
      2,
    )}\n`,
  );
  console.log(
    `${profile.mode} built from ${sourceCommit}${sourceDirty ? " (working tree changes included)" : ""}.`,
  );
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await buildDesignPreview("preview");
