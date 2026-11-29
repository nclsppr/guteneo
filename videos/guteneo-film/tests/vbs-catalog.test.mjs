import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { buildVbsJobs, validateVbsCatalog, vbsCatalogEntry, vbsFilmSpec } from "../scripts/vbs-catalog.mjs";

const repository = new URL("../../../", import.meta.url);
const readJson = async (path) => JSON.parse(await readFile(new URL(path, repository), "utf8"));

test("VBS films have immutable paths and their own compositions", () => {
  assert.deepEqual(vbsFilmSpec("introduction", "lb", "vertical"), {
    kind: "introduction",
    locale: "lb",
    format: "vertical",
    id: "Vbs-iPhone-Natural-C-LB",
    movie: "/videos/guteneo-vbs-vertical-v1-lb.mp4",
    poster: "/videos/guteneo-vbs-vertical-v1-lb.webp",
  });
  assert.equal(vbsFilmSpec("roles", "fr").id, "Vbs-Roles-FR-Natural-C");
  assert.throws(() => vbsFilmSpec("roles", "fr", "vertical"), /Unsupported/);
  assert.throws(() => vbsFilmSpec("introduction", "it"), /Unsupported/);
});

test("every VBS film takes the soundtrack of its published canonical film", async () => {
  const canonical = await readJson("packages/contracts/src/public-videos.json");
  const jobs = buildVbsJobs(canonical, ["fr", "en", "de", "lb"], "all", { fr: 6.9 });
  assert.equal(jobs.length, 12);
  for (const job of jobs) {
    const asset = job.kind === "roles" ? canonical.roles[job.locale] : canonical.introduction[job.locale][job.format];
    assert.equal(job.source, asset.movie);
    assert.deepEqual(vbsCatalogEntry(canonical, job), {
      movie: job.movie,
      poster: job.poster,
      captions: asset.captions,
      durationSeconds: asset.durationSeconds,
    });
  }
  assert.equal(jobs.find((job) => job.kind === "roles" && job.locale === "fr").posterSeconds, 6.9);
  assert.throws(() => buildVbsJobs(canonical, ["fr", "fr"]), /at most once/);
  assert.throws(() => buildVbsJobs(canonical, ["fr"], "trailer"), /kind/);
});

test("the film's Victor Buck Services logos are the official files, unchanged", async () => {
  const { createHash } = await import("node:crypto");
  const provenance = await readJson("assets/brand/vbs/victor-buck-services-logos.json");
  for (const file of provenance.files) {
    const bytes = await readFile(new URL(`videos/guteneo-film/public${file.servedAt}`, repository));
    assert.equal(bytes.length, file.bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), file.sha256);
  }
});

test("the published VBS catalogue and manifest cover exactly twelve films", async () => {
  const canonical = await readJson("packages/contracts/src/public-videos.json");
  const catalog = await readJson("packages/contracts/src/public-videos-vbs.json");
  const manifest = await readJson("apps/preview/src/vbs-video-manifest.json");
  assert.equal(validateVbsCatalog(catalog, canonical, manifest).length, 12);
  const extra = { ...manifest, "/videos/guteneo-vbs-trailer-v1-fr.mp4": { bytes: 1, sha256: "0".repeat(64) } };
  assert.throws(() => validateVbsCatalog(catalog, canonical, extra), /exactly/);
  const drifted = structuredClone(catalog);
  drifted.roles.de.durationSeconds += 1;
  assert.throws(() => validateVbsCatalog(drifted, canonical, manifest), /canonical captions and duration/);
});
