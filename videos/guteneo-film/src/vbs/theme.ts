import { loadFont } from "@remotion/fonts";
import { Easing, staticFile } from "remotion";
// Importing the canonical design module registers EB Garamond and IBM Plex.
import { mono, sans, serif } from "../design";

/**
 * guteneo by victor buck services: the film version of the edition's art
 * direction (docs/VBS_EDITION.md). Values mirror apps/web/src/edition-vbs.css
 * in its light appearance; the film never reads the web stylesheet.
 */
export const V = {
  navy: "#003595",
  navyDeep: "#002266",
  bandTop: "#00287a",
  bandEnd: "#1e52b8",
  pink: "#e31c79",
  pinkAction: "#d81b72",
  cyan: "#06e1ff",
  sky: "#1f8bd8",
  skyLight: "#6cc6ff",
  paper: "#f3f5f9",
  surface: "#ffffff",
  ink: "#111a2e",
  /** Lowercase guteneo lettering stays ink black (docs/BRAND_IDENTITY.md). */
  brandInk: "#181b22",
  muted: "#535d76",
  line: "#d8deea",
  tone: "#a9d5fa",
  toneOnBand: "#ffffff26",
  bandInk: "#ffffff",
  bandMuted: "#d3defb",
} as const;

export const band = `linear-gradient(152deg, ${V.bandTop} 0%, ${V.navy} 52%, ${V.bandEnd} 100%)`;

export const display = "Montserrat, Arial, sans-serif";
export { mono, sans, serif };

/** Emil Kowalski's curves: a quick start and a long, soft landing. */
export const easeOut = Easing.bezier(0.23, 1, 0.32, 1);
export const easeInOut = Easing.bezier(0.77, 0, 0.175, 1);
/** A pen accelerates, then slows before lifting. */
export const drawEase = Easing.bezier(0.6, 0.04, 0.3, 1);

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const latin =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const latinExtended =
  "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

// Montserrat variable (OFL, @fontsource-variable/montserrat 5.3.0), the same
// subsets the edition serves on the web.
void Promise.all([
  loadFont({
    family: "Montserrat",
    url: staticFile("fonts/montserrat-latin.woff2"),
    weight: "100 900",
    unicodeRange: latin,
  }),
  loadFont({
    family: "Montserrat",
    url: staticFile("fonts/montserrat-latin-ext.woff2"),
    weight: "100 900",
    unicodeRange: latinExtended,
  }),
]);
