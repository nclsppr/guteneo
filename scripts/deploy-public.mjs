import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  collectAssets,
  releaseProfiles,
  sha256,
  sourceSnapshot,
  liveReleaseSending,
} from "./release-source.mjs";
import { parseReleaseVerifyConcurrency } from "./verify-release.mjs";

function fail(code) {
  throw new Error(code);
}
function git(root, args) {
  try {
    return execFileSync("git", args, {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 30_000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    }).trim();
  } catch {
    fail("RELEASE_GIT_CHECK_FAILED");
  }
}
function cleanMain(root) {
  if (git(root, ["symbolic-ref", "-q", "HEAD"]) !== "refs/heads/main")
    fail("RELEASE_MAIN_REQUIRED");
  if (git(root, ["status", "--porcelain=v1", "--untracked-files=all"]))
    fail("RELEASE_CLEAN_TREE_REQUIRED");
  // These index flags can hide changed tracked bytes from an otherwise clean status.
  if (
    git(root, ["ls-files", "-v", "-z"])
      .split("\0")
      .some((entry) => /^[a-zS] /.test(entry))
  )
    fail("RELEASE_CLEAN_TREE_REQUIRED");
  return git(root, ["rev-parse", "HEAD"]);
}
export function verifyMainSource(root) {
  cleanMain(root);
  // Never trust a stale remote-tracking ref; no local branch is reset or merged.
  git(root, [
    "fetch",
    "--no-tags",
    "--no-recurse-submodules",
    "origin",
    "+refs/heads/main:refs/remotes/origin/main",
  ]);
  const head = cleanMain(root);
  if (
    !/^[a-f0-9]{40}$/.test(head) ||
    head !== git(root, ["rev-parse", "refs/remotes/origin/main"])
  )
    fail("RELEASE_ORIGIN_MAIN_MISMATCH");
  return head;
}

export async function readReleaseVersion(root) {
  let version;
  try {
    version = JSON.parse(
      await readFile(join(root, "package.json"), "utf8"),
    ).version;
  } catch {
    fail("RELEASE_VERSION_INVALID");
  }
  if (
    typeof version !== "string" ||
    version !== version.trim() ||
    !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)
  )
    fail("RELEASE_VERSION_INVALID");
  let notes;
  try {
    notes = await readFile(
      join(root, "docs/releases", `${version}.md`),
      "utf8",
    );
  } catch {
    fail("RELEASE_NOTES_REQUIRED");
  }
  if (
    !notes.startsWith(`# Guteneo ${version}\n`) &&
    !notes.startsWith(`# Guteneo ${version} — `)
  )
    fail("RELEASE_NOTES_VERSION_MISMATCH");
  return version;
}

/** Named production releases require the exact remote version tag. */
export async function verifyReleaseTag(root, sourceCommit) {
  const version = await readReleaseVersion(root);
  const ref = `refs/tags/v${version}`;
  const rows = git(root, ["ls-remote", "--tags", "origin", ref, `${ref}^{}`])
    .split("\n")
    .filter(Boolean)
    .map((row) => row.split("\t"));
  if (!rows.length) fail("RELEASE_REMOTE_TAG_REQUIRED");
  if (
    rows.some(
      ([sha, name, extra]) =>
        extra !== undefined ||
        !/^[a-f0-9]{40}$/.test(sha) ||
        (name !== ref && name !== `${ref}^{}`),
    ) ||
    rows.filter(([, name]) => name === ref).length !== 1 ||
    rows.filter(([, name]) => name === `${ref}^{}`).length > 1
  )
    fail("RELEASE_REMOTE_TAG_INVALID");
  const commit = (rows.find(([, name]) => name === `${ref}^{}`) ?? rows[0])[0];
  if (commit !== sourceCommit) fail("RELEASE_REMOTE_TAG_MISMATCH");
  return { version, tag: `v${version}`, sourceCommit };
}

export async function verifyLocalRelease(root, target, sourceCommit) {
  if (!Object.hasOwn(releaseProfiles, target)) fail("RELEASE_TARGET_INVALID");
  const profile = releaseProfiles[target];
  const output = join(root, profile.output);
  const sending = profile.publicPreview
    ? { liveSendsEnabled: false, liveSendChannels: undefined }
    : await liveReleaseSending(root);
  let manifest;
  try {
    manifest = JSON.parse(await readFile(join(output, "release.json"), "utf8"));
  } catch {
    fail("RELEASE_MANIFEST_INVALID");
  }
  if (
    manifest.sourceCommit !== sourceCommit ||
    manifest.sourceDirty !== false ||
    manifest.mode !== profile.mode ||
    (target === "vbs" && manifest.edition !== "vbs") ||
    manifest.publicPreview !== profile.publicPreview ||
    manifest.liveSendsEnabled !== sending.liveSendsEnabled ||
    JSON.stringify(manifest.liveSendChannels) !==
      JSON.stringify(sending.liveSendChannels) ||
    JSON.stringify(manifest.sourceSnapshotScope) !==
      JSON.stringify(profile.scope)
  )
    fail("RELEASE_MANIFEST_MISMATCH");
  if (
    manifest.sourceSnapshotSha256 !==
    (await sourceSnapshot(root, profile.scope))
  )
    fail("RELEASE_SOURCE_DIGEST_MISMATCH");
  const assets = await collectAssets(
    output,
    profile.publicPreview
      ? ["/release.json", "/health.json"]
      : ["/release.json"],
  );
  if (
    !assets.length ||
    JSON.stringify(manifest.assets) !== JSON.stringify(assets) ||
    manifest.assetsSha256 !== sha256(JSON.stringify(assets))
  )
    fail("RELEASE_ASSETS_MISMATCH");
  if (profile.publicPreview) {
    if (manifest.sourceTree !== git(root, ["rev-parse", "HEAD^{tree}"]))
      fail("RELEASE_MANIFEST_MISMATCH");
    let health;
    try {
      health = JSON.parse(await readFile(join(output, "health.json"), "utf8"));
    } catch {
      fail("RELEASE_HEALTH_MISMATCH");
    }
    const expected = {
      status: "ok",
      mode: manifest.mode,
      liveSendsEnabled: false,
      sourceCommit,
      sourceSnapshotSha256: manifest.sourceSnapshotSha256,
      assetsSha256: manifest.assetsSha256,
      builtAt: manifest.builtAt,
    };
    if (JSON.stringify(health) !== JSON.stringify(expected))
      fail("RELEASE_HEALTH_MISMATCH");
  }
  return manifest;
}

/** Only the canonical Actions publisher supplies a qualified push as its release anchor. */
export async function deployPublic(
  target,
  {
    root = fileURLToPath(new URL("../", import.meta.url)),
    execute = (command, args, options) => execFileSync(command, args, options),
    beforePublish = async () => {},
    qualifyApplication,
  } = {},
) {
  if (!Object.hasOwn(releaseProfiles, target)) fail("RELEASE_TARGET_INVALID");
  const profile = releaseProfiles[target];
  const production = !profile.publicPreview;
  let verificationConcurrency;
  if (production) {
    try {
      verificationConcurrency = parseReleaseVerifyConcurrency(
        process.env.GUTENEO_RELEASE_VERIFY_CONCURRENCY,
      );
    } catch {
      fail("RELEASE_VERIFY_CONCURRENCY_INVALID");
    }
  }
  const sourceCommit = verifyMainSource(root);
  const verifyAnchor =
    target === "live" && qualifyApplication
      ? qualifyApplication
      : verifyReleaseTag;
  const anchor = production ? await verifyAnchor(root, sourceCommit) : null;
  if (production && anchor?.sourceCommit !== sourceCommit)
    fail("RELEASE_SOURCE_CHANGED");
  await execute(process.execPath, [join(root, profile.build)], {
    cwd: root,
    stdio: "inherit",
  });
  if (verifyMainSource(root) !== sourceCommit) fail("RELEASE_SOURCE_CHANGED");
  const manifest = await verifyLocalRelease(root, target, sourceCommit);
  if (anchor && manifest.version !== anchor.version)
    fail("RELEASE_MANIFEST_MISMATCH");
  await beforePublish();
  if (
    JSON.stringify(await verifyLocalRelease(root, target, sourceCommit)) !==
    JSON.stringify(manifest)
  )
    fail("RELEASE_ASSETS_CHANGED");
  if (production) {
    const current = await verifyAnchor(root, sourceCommit);
    if (
      current?.sourceCommit !== sourceCommit ||
      current.version !== manifest.version
    )
      fail("RELEASE_SOURCE_CHANGED");
  }
  if (verifyMainSource(root) !== sourceCommit) fail("RELEASE_SOURCE_CHANGED");
  await execute(
    process.execPath,
    [
      join(root, "node_modules/wrangler/bin/wrangler.js"),
      "deploy",
      "--config",
      profile.config,
    ],
    { cwd: root, stdio: "inherit" },
  );
  if (production) {
    try {
      await execute(
        process.execPath,
        [
          join(root, "scripts/verify-release.mjs"),
          target === "vbs" ? "https://vbs.guteneo.com" : "https://guteneo.com",
          join(root, profile.output, "release.json"),
        ],
        {
          cwd: root,
          stdio: "inherit",
          env: {
            ...process.env,
            GUTENEO_RELEASE_VERIFY_CONCURRENCY: String(verificationConcurrency),
          },
        },
      );
    } catch {
      fail("RELEASE_VERIFICATION_FAILED");
    }
  }
  return { target, sourceCommit };
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    if (process.argv.length !== 3) fail("RELEASE_TARGET_INVALID");
    await deployPublic(process.argv[2]);
  } catch (error) {
    // No Git stderr (it can contain credential-bearing remote URLs) or process env.
    console.error(
      /^RELEASE_[A-Z_]+$/.test(error.message)
        ? error.message
        : "RELEASE_FAILED",
    );
    process.exitCode = 1;
  }
}
