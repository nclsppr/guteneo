#!/usr/bin/env node
/**
 * Renders the guteneo by victor buck services films (docs/VBS_EDITION.md):
 * new pictures on the qualified narration timelines, with the published
 * canonical soundtrack copied packet for packet. No voice is regenerated and
 * no provider is called; the canonical films and their manifest stay intact.
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { withFilmReact } from "../film-react-alias.mjs";
import { buildVbsJobs, vbsCatalogEntry } from "./vbs-catalog.mjs";

const filmRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(filmRoot, "../..");
const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));
const canonicalCatalog = await readJson(path.join(repoRoot, "packages/contracts/src/public-videos.json"));
const canonicalManifest = await readJson(path.join(repoRoot, "apps/api/src/public-video-manifest.json"));
const catalogFile = path.join(repoRoot, "packages/contracts/src/public-videos-vbs.json");
const manifestFile = path.join(repoRoot, "apps/preview/src/vbs-video-manifest.json");
const editionPublic = path.join(repoRoot, "apps/web/editions/vbs/public");

const { values } = parseArgs({
  options: {
    locales: { type: "string", default: "fr,en,de,lb" },
    kind: { type: "string", default: "all" },
    format: { type: "string", default: "all" },
    concurrency: { type: "string", default: "4" },
  },
});
const locales = values.locales.split(",");
const concurrency = Number(values.concurrency);
if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 16) throw new Error("Concurrency must be 1–16.");
const rolesPosterSeconds = {};
for (const locale of locales) {
  const timeline = await readJson(path.join(filmRoot, `narration/releases/roles-${locale}-natural-c-v1/timeline.json`));
  const administrator = timeline.scenes.find((scene) => scene.id === "administrator");
  rolesPosterSeconds[locale] = administrator.startFrame / 30 + 2.4;
}
if (!["all", "horizontal", "vertical"].includes(values.format)) throw new Error("Use format all, horizontal or vertical.");
const jobs = buildVbsJobs(canonicalCatalog, locales, values.kind, rolesPosterSeconds)
  .filter((job) => values.format === "all" || job.format === values.format);
for (const command of ["ffmpeg", "ffprobe", "cwebp"]) execFileSync(command, ["-version"], { stdio: "ignore" });

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const probe = (file) =>
  JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file], { encoding: "utf8" }));
/** AAC packets rewrapped as ADTS: equal hashes mean the same coded audio. */
const audioPackets = (file) =>
  sha256(execFileSync("ffmpeg", ["-v", "error", "-i", file, "-map", "0:a:0", "-c", "copy", "-f", "adts", "-"], { maxBuffer: 64 * 1024 * 1024 }));

// Qualify every soundtrack source against the canonical release manifest first.
for (const job of jobs) {
  const bytes = await readFile(path.join(repoRoot, "apps/web/public", job.source.slice(1)));
  const expected = canonicalManifest[job.source];
  if (!expected || expected.bytes !== bytes.length || expected.sha256 !== sha256(bytes))
    throw new Error(`${job.source} differs from the canonical release manifest.`);
}

const out = path.join(filmRoot, "out/vbs");
await mkdir(out, { recursive: true });
await mkdir(path.join(editionPublic, "videos"), { recursive: true });
const serveUrl = await bundle({
  entryPoint: path.join(filmRoot, "src/index.ts"),
  publicDir: path.join(filmRoot, "public"),
  outDir: path.join(out, "bundle"),
  rspack: true,
  webpackOverride: (config) => withFilmReact(config, filmRoot),
});

let catalog = { introduction: {}, roles: {} };
let manifest = {};
try {
  catalog = await readJson(catalogFile);
  manifest = await readJson(manifestFile);
} catch {
  // First run: both files are created below.
}
const proof = { generatedAt: new Date().toISOString(), remotion: "4.0.526", assets: [] };

for (const job of jobs) {
  const composition = await selectComposition({ serveUrl, id: job.id });
  const source = path.join(repoRoot, "apps/web/public", job.source.slice(1));
  const sourceVideo = probe(source).streams.find(({ codec_type }) => codec_type === "video");
  if (composition.durationInFrames !== Number(sourceVideo.nb_frames))
    throw new Error(`${job.id} has ${composition.durationInFrames} frames; ${job.source} has ${sourceVideo.nb_frames}.`);

  console.log(`Rendering ${job.id}`);
  const master = path.join(out, `${job.id}.mp4`);
  let lastLog = 0;
  await renderMedia({
    composition,
    serveUrl,
    codec: "h264",
    muted: true,
    outputLocation: master,
    crf: 16,
    imageFormat: "jpeg",
    pixelFormat: "yuv420p",
    concurrency,
    overwrite: true,
    onProgress: ({ progress }) => {
      if (Date.now() - lastLog > 20_000 || progress === 1) {
        console.log(`${job.id}: ${Math.round(progress * 100)}%`);
        lastLog = Date.now();
      }
    },
  });

  const movie = path.join(editionPublic, job.movie.slice(1));
  const staged = `${movie}.tmp.mp4`;
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", master, "-i", source, "-map", "0:v:0", "-map", "1:a:0",
    "-c:v", "libx264", "-preset", "slow", "-threads", "4", "-crf", "21", "-maxrate", "3200k", "-bufsize", "6400k",
    "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", staged]);
  const size = (await stat(staged)).size;
  if (size >= 25 * 1024 * 1024) throw new Error(`${job.movie} exceeds the Static Assets file limit.`);

  const metadata = probe(staged);
  const video = metadata.streams.find(({ codec_type }) => codec_type === "video");
  const audio = metadata.streams.find(({ codec_type }) => codec_type === "audio");
  const expectedDuration = composition.durationInFrames / 30;
  if (video.codec_name !== "h264" || video.width !== composition.width || video.height !== composition.height
    || video.r_frame_rate !== "30/1" || Number(video.nb_frames) !== composition.durationInFrames
    || Math.abs(Number(metadata.format.duration) - expectedDuration) > 0.1 || audio?.codec_name !== "aac" || audio.channels !== 2)
    throw new Error(`${job.id} failed metadata checks.`);
  const soundtrack = audioPackets(source);
  if (audioPackets(staged) !== soundtrack) throw new Error(`${job.id} does not carry the published soundtrack unchanged.`);

  const poster = path.join(editionPublic, job.poster.slice(1));
  const posterFrame = path.join(out, `${job.id}-poster.png`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(job.posterSeconds), "-i", staged, "-frames:v", "1", posterFrame]);
  execFileSync("cwebp", ["-quiet", "-q", "88", posterFrame, "-o", `${poster}.tmp.webp`]);
  await rename(staged, movie);
  await rename(`${poster}.tmp.webp`, poster);

  const bytes = await readFile(movie);
  const entry = vbsCatalogEntry(canonicalCatalog, job);
  if (job.kind === "roles") catalog.roles[job.locale] = entry;
  else (catalog.introduction[job.locale] ??= {})[job.format] = entry;
  manifest[job.movie] = { bytes: bytes.length, sha256: sha256(bytes) };
  proof.assets.push({ ...job, bytes: bytes.length, sha256: sha256(bytes), frames: Number(video.nb_frames),
    duration: expectedDuration, soundtrackAdtsSha256: soundtrack });
  // Persist after each film so an interrupted batch resumes with its evidence.
  await writeFile(catalogFile, `${JSON.stringify(sortCatalog(catalog), null, 2)}\n`);
  await writeFile(manifestFile, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2)}\n`);
  await writeFile(path.join(out, "render-proof.json"), `${JSON.stringify(proof, null, 2)}\n`);
  console.log(`Ready ${job.movie} (${(bytes.length / 1024 / 1024).toFixed(1)} MiB)`);
}

function sortCatalog(value) {
  const order = ["fr", "en", "de", "lb"];
  const introduction = Object.fromEntries(order.filter((locale) => value.introduction[locale]).map((locale) => [locale,
    Object.fromEntries(["horizontal", "vertical"].filter((format) => value.introduction[locale][format])
      .map((format) => [format, value.introduction[locale][format]]))]));
  const roles = Object.fromEntries(order.filter((locale) => value.roles[locale]).map((locale) => [locale, value.roles[locale]]));
  return { introduction, roles };
}
