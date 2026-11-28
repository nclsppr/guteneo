type PrintSubject = "gutenberg-to-digital" | "luxembourg-printing";

export function editorialImage(subject: PrintSubject) {
  return __VBS_EDITION__
    ? `/editorial/vbs/${subject}.svg`
    : `/editorial/${subject}.webp`;
}

/** Social readers use a WebP impression of the same edition drawing. */
export function editorialSocialImage(source: string) {
  return __VBS_EDITION__
    ? "https://vbs.guteneo.com" + source.replace(/\.svg$/, ".webp")
    : source;
}
