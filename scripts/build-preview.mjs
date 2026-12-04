import { execFileSync } from "node:child_process";
import { readFile, readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";
import { build } from "vite";
import { buildPublicPages } from "./build-public-pages.mjs";
import { buildIntegrationPackage } from "../integrations/build.mjs";
import versionInfo from "../package.json" with { type: "json" };
import site from "../packages/contracts/src/public-site.json" with { type: "json" };
import vbsVideos from "../packages/contracts/src/public-videos-vbs.json" with { type: "json" };

import {
  collectAssets,
  liveReleaseSending,
  releaseProfiles,
  sha256 as digest,
  sourceSnapshot,
} from "./release-source.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const git = (...args) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8" });

async function keepEditionFilms(output, catalog) {
  const assets = [
    ...Object.values(catalog.introduction).flatMap((formats) =>
      Object.values(formats),
    ),
    ...Object.values(catalog.roles),
  ];
  const kept = new Set(
    assets.flatMap((asset) => [asset.movie, asset.poster, asset.captions]),
  );
  const directory = join(output, "videos");
  for (const name of await readdir(directory))
    if (!kept.has(`/videos/${name}`))
      await rm(join(directory, name), { force: true });
  for (const path of kept)
    await readFile(join(output, path)).catch(() => {
      throw new Error(`The VBS build is missing ${path}.`);
    });
}

/** Builds static frontends. The local VBS fixture has no release profile. */
export async function buildStaticSite(target) {
  const profile =
    target === "vbs-fixture"
      ? {
          ...releaseProfiles.vbs,
          publicPreview: true,
          mode: "vbs-design-preview",
          output: "dist/vbs-fixture",
        }
      : releaseProfiles[target];
  if (!profile || target === "live") throw new Error("Invalid static site");
  const output = join(root, profile.output);
  const sourcePaths = profile.scope;
  const sourceCommit = git("rev-parse", "HEAD").trim();
  const sourceTree = git("rev-parse", "HEAD^{tree}").trim();
  const sourceDirty =
    git("status", "--porcelain", "--", ...sourcePaths).trim().length > 0;
  const sourceSnapshotSha256 = await sourceSnapshot(root, sourcePaths);
  process.env.VITE_PUBLIC_PREVIEW = String(profile.publicPreview);
  // Set explicitly so a shell variable can never rebrand another profile.
  process.env.VITE_EDITION = profile.edition;
  await build({
    configFile: join(root, "apps/web/vite.config.ts"),
    build: { outDir: output, emptyOutDir: true },
  });
  await buildPublicPages({
    root,
    output,
    indexable: profile.edition === "guteneo",
  });
  await buildIntegrationPackage(join(output, "integrations"));
  // The preview Worker refuses these backend paths before its asset binding.
  // Remove copied business assets before publishing their manifest hashes.
  for (const prefix of ["review", ...site.privatePrefixes])
    await rm(join(output, prefix), { recursive: true, force: true });
  // The VBS edition plays its own films over the canonical narration: keep
  // only the films, posters and captions its catalogue names.
  if (profile.edition === "vbs") await keepEditionFilms(output, vbsVideos);
  if (sourceSnapshotSha256 !== (await sourceSnapshot(root, sourcePaths)))
    throw new Error(
      "Source changed during the preview build. Rebuild before deployment.",
    );

  const builtAt = new Date().toISOString();
  if (!profile.publicPreview) {
    // Only this frontend contacts the canonical API. All other CSP directives
    // come from the same public policy as the canonical build.
    const file = join(output, "_headers");
    const headers = await readFile(file, "utf8");
    for (const directive of ["connect-src", "img-src"])
      if (!headers.includes(`${directive} 'self'`))
        throw new Error(`Missing ${directive} policy`);
    await writeFile(
      file,
      headers.replace(
        /(connect-src|img-src) 'self'/g,
        "$1 'self' https://guteneo.com",
      ),
    );
    await writeFile(
      join(output, "health.json"),
      JSON.stringify({
        status: "ok",
        mode: profile.mode,
        version: versionInfo.version,
        sourceCommit,
        builtAt,
      }) + "\n",
    );
  }
  const assets = await collectAssets(output);
  const release = {
    product: "Guteneo",
    mode: profile.mode,
    edition: profile.edition,
    publicPreview: profile.publicPreview,
    ...(profile.publicPreview
      ? { liveSendsEnabled: false }
      : { version: versionInfo.version, ...(await liveReleaseSending(root)) }),
    sourceCommit,
    sourceTree,
    sourceDirty,
    sourceSnapshotSha256,
    sourceSnapshotScope: sourcePaths,
    builtAt,
    assetsSha256: digest(JSON.stringify(assets)),
    assets,
  };
  await writeFile(
    join(output, "release.json"),
    `${JSON.stringify(release, null, 2)}\n`,
  );
  if (profile.publicPreview)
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
  await buildStaticSite("preview");
