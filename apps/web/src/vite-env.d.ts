/// <reference types="vite/client" />

/**
 * Build-time brand edition: true only in the separately built "guteneo by
 * victor buck services" edition (`VITE_EDITION=vbs`, vbs.guteneo.com).
 * Vite replaces it with a literal in every module, so gate edition-only code
 * with it directly (`__VBS_EDITION__ && …`): the canonical bundle then drops
 * that code, its imports, styles and copy. It changes presentation only and
 * never authority, channels, prices or approval. See docs/VBS_EDITION.md.
 */
declare const __VBS_EDITION__: boolean;
