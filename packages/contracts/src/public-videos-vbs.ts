import vbsCatalog from "./public-videos-vbs.json" with { type: "json" };
import type { SupportedLocale } from "./locale";
import type { FilmAsset, FilmFormat, PublicFilm } from "./public-videos";

/**
 * guteneo by victor buck services films (docs/VBS_EDITION.md): the canonical
 * narration, captions and durations under pictures in the edition's art
 * direction. Only the VBS build imports this module; it has no top-level work,
 * so the canonical bundle drops it entirely.
 */
export const vbsVideoCatalog = vbsCatalog satisfies {
  introduction: Record<SupportedLocale, Record<FilmFormat, FilmAsset>>;
  roles: Record<SupportedLocale, FilmAsset>;
};

export function vbsFilmAsset(
  film: PublicFilm,
  locale: SupportedLocale,
  format: FilmFormat = "horizontal",
): FilmAsset {
  return film === "roles"
    ? vbsVideoCatalog.roles[locale]
    : vbsVideoCatalog.introduction[locale][format];
}

/** Exact VBS movie paths, for the static Workers' byte ranges. */
export function vbsVideoPaths(): string[] {
  return [
    ...Object.values(vbsVideoCatalog.introduction).flatMap((formats) =>
      Object.values(formats).map((asset) => asset.movie),
    ),
    ...Object.values(vbsVideoCatalog.roles).map((asset) => asset.movie),
  ];
}
