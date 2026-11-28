import type { SVGProps } from "react";

/**
 * Guteneo duotone glyphs on a 24-unit grid. Each glyph has a line layer
 * (currentColor) and a tone layer printed slightly off register, a nod to
 * two-colour letterpress. Strokes keep their pixel width at every size, so
 * large glyphs stay as fine as small ones. Colors come from the active
 * edition: `--glyph-tone` and `--glyph-stroke` (see edition-vbs.css).
 *
 * Small dots use zero-length segments (`h.01`) drawn with round caps.
 */
const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

const envelope =
  "M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z";
const page = "M6 3h8l4 4v14H6zM14 3v4h4";
const pageBody = "M6 3h8l4 4v14H6z";
const disc = circle(12, 12, 8.5);
const perforatedStamp =
  "M4 4H5A1 1 0 0 0 7 4H9A1 1 0 0 0 11 4H13A1 1 0 0 0 15 4H17A1 1 0 0 0 19 4H20V5A1 1 0 0 0 20 7V9A1 1 0 0 0 20 11V13A1 1 0 0 0 20 15V17A1 1 0 0 0 20 19V20H19A1 1 0 0 0 17 20H15A1 1 0 0 0 13 20H11A1 1 0 0 0 9 20H7A1 1 0 0 0 5 20H4V19A1 1 0 0 0 4 17V15A1 1 0 0 0 4 13V11A1 1 0 0 0 4 9V7A1 1 0 0 0 4 5Z";

export const glyphs = {
  letter: {
    tone: envelope,
    line: `${envelope}M14.5 8.75h3.5v4h-3.5zM6 13.5h5.5M6 16h3.5`,
  },
  email: { tone: envelope, line: `${envelope}M3.6 7.2 12 13l8.4-5.8` },
  fax: {
    tone: "M3 11.5A1.5 1.5 0 0 1 4.5 10h15a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z",
    line: "M3 11.5A1.5 1.5 0 0 1 4.5 10h15a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18zM7 10V3.5h7.5L17 6v4M14.5 3.5V6H17M6 13.5h6M6 16.5h4M15 13.5h.01M17.5 13.5h.01M15 16.5h.01M17.5 16.5h.01",
  },
  document: { tone: pageBody, line: `${page}M9 12h6M9 15h6M9 18h3.5` },
  documentCheck: { tone: pageBody, line: `${page}M8.8 14.2l2.2 2.2 4.4-4.6` },
  review: {
    tone: circle(10.5, 10.5, 6),
    line: `${circle(10.5, 10.5, 6)}M15 15l5 5M8 10.6l1.8 1.8 3.4-3.6`,
  },
  approval: {
    tone: `M5.5 14h13v3h-13z${circle(12, 5.2, 2.2)}`,
    line: `${circle(12, 5.2, 2.2)}M10.75 7.3v3.2M13.25 7.3v3.2M8.2 10.5h7.6l1.2 3.5H7zM5.5 14h13v3h-13zM5 20.5h14`,
  },
  tracking: {
    tone: "M15.5 2.8a3.2 3.2 0 0 1 3.2 3.2c0 2.4-3.2 5.6-3.2 5.6S12.3 8.4 12.3 6a3.2 3.2 0 0 1 3.2-3.2z",
    line: "M15.5 2.8a3.2 3.2 0 0 1 3.2 3.2c0 2.4-3.2 5.6-3.2 5.6S12.3 8.4 12.3 6a3.2 3.2 0 0 1 3.2-3.2zM15.5 6h.01M5 19h.01M7.4 19h4.6a3.5 3.5 0 0 0 3.5-3.5v-1.9",
  },
  template: {
    tone: "M5 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z",
    line: "M5 3h10a1 1 0 0 1 1 1v8M16 19.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M6.5 5.5h7v3h-7zM6.5 11.5h7M6.5 14h4.5M13.2 21l.7-3 5.6-5.6a1.6 1.6 0 0 1 2.3 2.3l-5.6 5.6z",
  },
  nib: {
    tone: "M12 21.5 6.2 11.3a1.4 1.4 0 0 1 .25-1.65L12 4l5.55 5.65a1.4 1.4 0 0 1 .25 1.65z",
    line: `M12 21.5 6.2 11.3a1.4 1.4 0 0 1 .25-1.65L12 4l5.55 5.65a1.4 1.4 0 0 1 .25 1.65zM12 21.5v-6.9${circle(12, 13, 1.6)}M9.5 2.5h5`,
  },
  data: {
    tone: "M3 6a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 6v3H3z",
    line: "M4.5 4.5h15A1.5 1.5 0 0 1 21 6v12a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V6a1.5 1.5 0 0 1 1.5-1.5zM3 9h18M3 14.25h18M9 9v10.5M15 9v10.5",
  },
  generation: {
    tone: "M4 7h9l3 3v11H4z",
    line: "M4 7h9l3 3v11H4zM13 7v3h3M7.5 7V3.5H16l3 3v11h-3M7 14h6M7 17h4",
  },
  correspondence: {
    tone: "M3 10.5A1.5 1.5 0 0 1 4.5 9h9a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 17.5z",
    line: "M3 10.5A1.5 1.5 0 0 1 4.5 9h9a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 17.5zM3.6 10.1 9 14l5.4-3.9M16 3h5v5M21 3l-5.5 5.5",
  },
  myDocuments: {
    tone: "M3 8.5V18a1.5 1.5 0 0 0 1.5 1.5h15A1.5 1.5 0 0 0 21 18V9.5A1.5 1.5 0 0 0 19.5 8h-7.6L10 5.5H4.5A1.5 1.5 0 0 0 3 7z",
    line: `M3 8.5V18a1.5 1.5 0 0 0 1.5 1.5h15A1.5 1.5 0 0 0 21 18V9.5A1.5 1.5 0 0 0 19.5 8h-7.6L10 5.5H4.5A1.5 1.5 0 0 0 3 7z${circle(12, 12.7, 1.8)}M8.8 17.2a3.2 3.2 0 0 1 6.4 0`,
  },
  administration: {
    tone: `${circle(9, 7, 2)}${circle(15, 12, 2)}${circle(7, 17, 2)}`,
    line: `${circle(9, 7, 2)}${circle(15, 12, 2)}${circle(7, 17, 2)}M3.5 7H7M11 7h9.5M3.5 12H13M17 12h3.5M3.5 17H5M9 17h11.5`,
  },
  shield: {
    tone: "M12 3l7 2.8v5.7c0 4.4-2.9 8-7 9.5-4.1-1.5-7-5.1-7-9.5V5.8z",
    line: `M12 3l7 2.8v5.7c0 4.4-2.9 8-7 9.5-4.1-1.5-7-5.1-7-9.5V5.8z${circle(12, 10.4, 1.6)}M12 12v2.8`,
  },
  assistant: {
    tone: "M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-8l-4 3.5V16h-1A1.5 1.5 0 0 1 4 14.5z",
    line: "M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-8l-4 3.5V16h-1A1.5 1.5 0 0 1 4 14.5zM12 6.6l.95 2.25 2.25.95-2.25.95L12 13l-.95-2.25-2.25-.95 2.25-.95z",
  },
  quote: {
    tone: "M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z",
    line: "M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4zM14.8 8.6A3.3 3.3 0 1 0 14.8 14.4M8.8 10.6h4.4M8.8 12.4h4.4M8.5 17h7",
  },
  business: {
    tone: "M5 21V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V21z",
    line: "M5 21V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5a1.5 1.5 0 0 1 1.5 1.5V21M3 21h18M8 8h.01M12 8h.01M8 11.5h.01M12 11.5h.01M8 15h.01M12 15h.01M17.5 14h.01M17.5 17h.01M9 21v-2.5h2V21",
  },
  person: {
    tone: `${circle(12, 8, 3.5)}M5 20a7 7 0 0 1 14 0z`,
    line: `${circle(12, 8, 3.5)}M5 20a7 7 0 0 1 14 0`,
  },
  globe: {
    tone: disc,
    line: `${disc}M12 3.5c-2.4 2.3-3.6 5.1-3.6 8.5s1.2 6.2 3.6 8.5c2.4-2.3 3.6-5.1 3.6-8.5S14.4 5.8 12 3.5zM3.5 12h17M5.2 7.6h13.6M5.2 16.4h13.6`,
  },
  accessibility: {
    tone: disc,
    line: `${disc}${circle(12, 7.4, 1.1)}M7.8 10.2 12 11l4.2-.8M12 11v3.4M12 14.4 9.9 18M12 14.4l2.1 3.6`,
  },
  team: {
    tone: `${circle(9, 8.5, 3)}M3.5 19a5.5 5.5 0 0 1 11 0z`,
    line: `${circle(9, 8.5, 3)}M3.5 19a5.5 5.5 0 0 1 11 0${circle(16.8, 9.2, 2.4)}M15.6 14.2a4.6 4.6 0 0 1 5.4 4.8`,
  },
  code: {
    tone: "M3 6a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 6v12a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z",
    line: "M3 6a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 6v12a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18zM3 8.5h18M9.5 11.5 7 14l2.5 2.5M14.5 11.5 17 14l-2.5 2.5M5.5 6.5h.01M7.5 6.5h.01",
  },
  support: {
    tone: `${disc}${circle(12, 12, 3.5)}`,
    line: `${disc}${circle(12, 12, 3.5)}M6 6l3.5 3.5M14.5 14.5 18 18M18 6l-3.5 3.5M9.5 14.5 6 18`,
  },
  stamp: {
    tone: "M7 7h10v10H7z",
    line: `${perforatedStamp}M7 7h10v10H7z${circle(14.3, 9.6, 1.1)}M7 15l3-3 2.4 2.4 1.6-1.6L17 15.8`,
  },
  archive: {
    tone: "M4.5 8.5h15v10A1.5 1.5 0 0 1 18 20H6a1.5 1.5 0 0 1-1.5-1.5z",
    line: "M3.5 4.5h17a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-17A.5.5 0 0 1 3 8V5a.5.5 0 0 1 .5-.5zM4.5 8.5v10A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-10M10 12h4",
  },
  calendar: {
    tone: "M3.5 6.5A1.5 1.5 0 0 1 5 5h14a1.5 1.5 0 0 1 1.5 1.5v3h-17z",
    line: "M5 5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5v-12A1.5 1.5 0 0 1 5 5zM3.5 9.5h17M8 3v4M16 3v4M8.8 14.6l2 2 4.4-4.4",
  },
  campaign: {
    tone: "M3 10.5A1.5 1.5 0 0 1 4.5 9h12a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 3 18.5z",
    line: "M3 10.5A1.5 1.5 0 0 1 4.5 9h12a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 3 18.5zM3.6 10.1l6.9 5 6.9-5M6 9V7.5A1.5 1.5 0 0 1 7.5 6h12A1.5 1.5 0 0 1 21 7.5v8a1.5 1.5 0 0 1-1.5 1.5H18",
  },
  contacts: {
    tone: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z",
    line: `M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z${circle(8.5, 10.4, 1.9)}M5.6 15.6a2.9 2.9 0 0 1 5.8 0M13.5 10h4.5M13.5 13h4.5M13.5 16h3`,
  },
  signature: {
    tone: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z",
    line: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM6 9h7M6 11.5h4.5M6 15.5c1-1.6 2-1.6 2.6 0s1.4 1.4 2.4-.6M14 15.5h4",
  },
  overview: {
    tone: "M13.5 4.5h6v6h-6z",
    line: "M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z",
  },
  plug: {
    tone: "M7 9h10v3.5a5 5 0 0 1-10 0z",
    line: "M7 9h10v3.5a5 5 0 0 1-10 0zM9.5 9V4.5M14.5 9V4.5M12 17.5V21",
  },
  chart: {
    tone: "M5 13h3v7H5zM10.5 8h3v12h-3zM16 11h3v9h-3z",
    line: "M5 13h3v7H5zM10.5 8h3v12h-3zM16 11h3v9h-3zM3.5 20.5h17",
  },
  download: {
    tone: "M4 14.5v4A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-4z",
    line: "M4 14.5v4A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-4M12 4v11M7.8 10.8 12 15l4.2-4.2",
  },
  settings: {
    tone: `${circle(17, 7.5, 2)}${circle(7, 16.5, 2)}`,
    line: `M7 4.5h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6zM7 13.5h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6z${circle(17, 7.5, 2)}${circle(7, 16.5, 2)}`,
  },
  audit: {
    tone: "M10 5.5h10.5V9H10z",
    line: "M4 7.2l1.2 1.2L7.6 6M4 12.7l1.2 1.2 2.4-2.4M4 18.2l1.2 1.2 2.4-2.4M10.5 7.25H20M10.5 12.75H20M10.5 18.25H17",
  },
  signal: {
    tone: circle(12, 16.5, 1.9),
    line: `${circle(12, 16.5, 1.5)}M8 13.5a5 5 0 0 1 8 0M5.5 10.5a8.6 8.6 0 0 1 13 0M3.2 7.6a12 12 0 0 1 17.6 0`,
  },
  operations: {
    tone: "M4.5 4.5h15A1.5 1.5 0 0 1 21 6v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16V6a1.5 1.5 0 0 1 1.5-1.5z",
    line: "M4.5 4.5h15A1.5 1.5 0 0 1 21 6v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16V6a1.5 1.5 0 0 1 1.5-1.5zM9 21h6M12 17.5V21M6 11.5h2.5l1.5-3 2.5 6 1.5-3H18",
  },
  dispatch: {
    tone: "M20.5 3.5 10.3 12.9l2.7 6.8z",
    line: "M20.5 3.5 3.5 10.2l6.8 2.7 2.7 6.8zM10.3 12.9 20.5 3.5",
  },
  belvedere: {
    tone: "M9.5 12V8.5L12 6l2.5 2.5V12z",
    line: "M8 21l1.5-9h5L16 21M7 12h10M9.5 12V8.5L12 6l2.5 2.5V12M12 3v3M10.6 16.5h2.8",
  },
} satisfies Record<string, { tone: string; line: string }>;

export type GlyphName = keyof typeof glyphs;

export function Glyph({
  name,
  size = 24,
  className,
  ...props
}: {
  name: GlyphName;
  size?: number;
} & Omit<SVGProps<SVGSVGElement>, "name" | "children">) {
  const glyph = glyphs[name];
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className ? `glyph ${className}` : "glyph"}
      focusable="false"
      aria-hidden="true"
      {...props}
    >
      <path className="glyph-tone" d={glyph.tone} />
      <path className="glyph-line" d={glyph.line} />
    </svg>
  );
}
