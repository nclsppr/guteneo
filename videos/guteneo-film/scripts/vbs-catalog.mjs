import assert from "node:assert/strict";

const locales = ["fr", "en", "de", "lb"];
const formats = ["horizontal", "vertical"];
const maximumBytes = 25 * 1024 * 1024;

/** One VBS film: its Remotion composition and immutable public paths. */
export function vbsFilmSpec(kind, locale, format = "horizontal") {
  if (!locales.includes(locale) || !["introduction", "roles"].includes(kind)
    || !formats.includes(format) || (kind === "roles" && format !== "horizontal"))
    throw new Error("Unsupported VBS film kind, locale or format.");
  const prefix = kind === "roles" ? "roles" : format;
  const suffix = locale.toUpperCase();
  return {
    kind,
    locale,
    format,
    id: kind === "roles" ? `Vbs-Roles-${suffix}-Natural-C`
      : `Vbs-${format === "horizontal" ? "Horizontal" : "iPhone"}-Natural-C-${suffix}`,
    movie: `/videos/guteneo-vbs-${prefix}-v1-${locale}.mp4`,
    poster: `/videos/guteneo-vbs-${prefix}-v1-${locale}.webp`,
  };
}

function canonicalAsset(canonical, kind, locale, format) {
  return kind === "roles" ? canonical.roles[locale] : canonical.introduction[locale][format];
}

/**
 * Each VBS film takes its soundtrack from the published canonical film of
 * the same language and format, so their timelines must be identical.
 */
export function buildVbsJobs(canonical, selectedLocales, kind = "all", rolesPosterSeconds = {}) {
  if (selectedLocales.some((locale) => !locales.includes(locale)) || new Set(selectedLocales).size !== selectedLocales.length)
    throw new Error("Choose each of fr, en, de and lb at most once.");
  if (!["all", "introduction", "roles"].includes(kind)) throw new Error("Use kind all, introduction or roles.");
  const job = (filmKind, locale, format) => ({
    ...vbsFilmSpec(filmKind, locale, format),
    source: canonicalAsset(canonical, filmKind, locale, format).movie,
    // The opening sheet is complete before its exit; roles show the first schedule.
    posterSeconds: filmKind === "roles" ? rolesPosterSeconds[locale] ?? 7 : 3.8,
  });
  return selectedLocales.flatMap((locale) => [
    ...(kind !== "roles" ? formats.map((format) => job("introduction", locale, format)) : []),
    ...(kind !== "introduction" ? [job("roles", locale, "horizontal")] : []),
  ]);
}

/** The VBS entry keeps the canonical captions and duration: same voice, same timing. */
export function vbsCatalogEntry(canonical, job) {
  const asset = canonicalAsset(canonical, job.kind, job.locale, job.format);
  return { movie: job.movie, poster: job.poster, captions: asset.captions, durationSeconds: asset.durationSeconds };
}

export function validateVbsCatalog(vbs, canonical, manifest) {
  assert.deepEqual(Object.keys(vbs), ["introduction", "roles"], "Unsupported VBS film catalog.");
  assert.deepEqual(Object.keys(vbs.introduction), locales, "Every VBS introduction locale is required.");
  assert.deepEqual(Object.keys(vbs.roles), locales, "Every VBS roles locale is required.");
  const movies = [];
  for (const locale of locales) {
    assert.deepEqual(Object.keys(vbs.introduction[locale]), formats);
    for (const [kind, format] of [["introduction", "horizontal"], ["introduction", "vertical"], ["roles", "horizontal"]]) {
      const spec = vbsFilmSpec(kind, locale, format);
      const entry = kind === "roles" ? vbs.roles[locale] : vbs.introduction[locale][format];
      assert.deepEqual(entry, vbsCatalogEntry(canonical, spec), `${spec.movie} must keep the canonical captions and duration.`);
      const qualified = manifest[spec.movie];
      assert.ok(qualified && Number.isSafeInteger(qualified.bytes) && qualified.bytes > 0 && qualified.bytes < maximumBytes
        && /^[a-f0-9]{64}$/.test(qualified.sha256), `${spec.movie} needs a qualified manifest entry.`);
      movies.push(spec.movie);
    }
  }
  assert.equal(new Set(movies).size, 12, "Each language and format needs its own VBS film.");
  assert.deepEqual(Object.keys(manifest).sort(), [...movies].sort(), "The VBS manifest covers exactly the VBS catalog.");
  return movies;
}
