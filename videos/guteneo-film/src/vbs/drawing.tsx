import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { V, clamp, drawEase, easeOut, mono } from "./theme";

/**
 * Frame-driven architect drawing: the same vocabulary as the edition's web
 * sketches (apps/web/src/blueprint-sketches.tsx), drawn by the frame instead
 * of CSS so every render is identical. Edges overshoot their corners,
 * construction lines are dashed, dimensions carry neutral numerals only.
 */
const OVERSHOOT = 8;
export const r1 = (value: number) => Math.round(value * 10) / 10;

export function box(x: number, y: number, w: number, h: number, o = OVERSHOOT) {
  return `M${x - o} ${y}H${x + w + o}M${x + w} ${y - o}V${y + h + o}M${x + w + o} ${y + h}H${x - o}M${x} ${y + h + o}V${y - o}`;
}

/** A closed rectangle, for tones and paper. */
export function rect(x: number, y: number, w: number, h: number) {
  return `M${x} ${y}h${w}v${h}h${-w}z`;
}

export function ring(cx: number, cy: number, r: number) {
  return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
}

/** Printer's registration mark. */
export function registration(x: number, y: number, size = 11) {
  return `M${x - size} ${y}H${x + size}M${x} ${y - size}V${y + size}${ring(x, y, size * 0.55)}`;
}

/** A closed stamp outline whose edges are bitten by round perforations. */
export function perforated(x: number, y: number, w: number, h: number, r = 6) {
  const edge = (length: number, at: (distance: number) => [number, number]) => {
    const step = r * 3;
    const count = Math.max(1, Math.floor(length / step));
    const pad = (length - count * step) / 2;
    let path = "";
    for (let index = 0; index < count; index += 1) {
      const start = pad + index * step + r / 2;
      const [x1, y1] = at(start);
      const [x2, y2] = at(start + 2 * r);
      path += `L${r1(x1)} ${r1(y1)}A${r} ${r} 0 0 0 ${r1(x2)} ${r1(y2)}`;
    }
    return path;
  };
  return `M${x} ${y}${edge(w, (d) => [x + d, y])}L${x + w} ${y}${edge(h, (d) => [x + w, y + d])}L${x + w} ${y + h}${edge(w, (d) => [x + w - d, y + h])}L${x} ${y + h}${edge(h, (d) => [x, y + h - d])}Z`;
}

/** Wavy cancellation lines struck beside a postmark. */
export function waves(x: number, y: number, width: number, rows: number, gap = 14, amplitude = 7) {
  let path = "";
  const period = amplitude * 4;
  for (let row = 0; row < rows; row += 1) {
    path += `M${x} ${y + row * gap}`;
    for (let travelled = 0; travelled < width; travelled += period)
      path += `q${period / 4} ${-amplitude} ${period / 2} 0t${period / 2} 0`;
  }
  return path;
}

/** Point on a cubic Bézier, for a letter travelling along a route. */
export function bezierPoint(
  [x0, y0]: readonly [number, number],
  [x1, y1]: readonly [number, number],
  [x2, y2]: readonly [number, number],
  [x3, y3]: readonly [number, number],
  t: number,
) {
  const u = 1 - t;
  return [
    u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
    u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
  ] as const;
}

export function useProgress(at: number, duration: number, easing = drawEase) {
  const frame = useCurrentFrame();
  return interpolate(frame, [at, at + duration], [0, 1], { ...clamp, easing });
}

type StrokeProps = {
  d: string;
  at?: number;
  dur?: number;
  width?: number;
  color?: string;
  opacity?: number;
};

/** A pen stroke traced from its start. */
export const Stroke: React.FC<StrokeProps> = ({
  d,
  at = 0,
  dur = 24,
  width = 3,
  color = "currentColor",
  opacity = 1,
}) => {
  const progress = useProgress(at, dur);
  if (progress <= 0) return null;
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="1 1"
      strokeDashoffset={1 - progress}
      opacity={opacity}
    />
  );
};

/** A dashed construction line, laid down before the drawing. */
export const Guide: React.FC<StrokeProps & { dash?: string }> = ({
  d,
  at = 0,
  dur = 16,
  width = 1.5,
  color = "currentColor",
  opacity = 0.45,
  dash = "6 9",
}) => {
  const visible = useProgress(at, dur, easeOut);
  if (visible <= 0) return null;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash}
      strokeLinecap="round"
      opacity={opacity * visible}
    />
  );
};

/** A flat light-blue tone printed under the line. */
export const Tone: React.FC<{ d: string; at?: number; dur?: number; color?: string }> = ({
  d,
  at = 0,
  dur = 14,
  color = V.tone,
}) => {
  const visible = useProgress(at, dur, easeOut);
  if (visible <= 0) return null;
  return <path d={d} fill={color} opacity={visible} />;
};

/** Horizontal dimension with extension lines, 45° ticks and a numeral. */
export const DimensionH: React.FC<{
  x1: number;
  x2: number;
  y: number;
  label: string;
  at?: number;
  color?: string;
  size?: number;
}> = ({ x1, x2, y, label, at = 0, color = "currentColor", size = 20 }) => {
  const middle = (x1 + x2) / 2;
  const gap = size * 1.5;
  const visible = useProgress(at + 10, 12, easeOut);
  return (
    <g>
      <Stroke
        d={`M${x1} ${y - 9}V${y + 6}M${x2} ${y - 9}V${y + 6}M${x1 - 5} ${y}H${middle - gap}M${middle + gap} ${y}H${x2 + 5}M${x1 - 4} ${y + 4}l8-8M${x2 - 4} ${y + 4}l8-8`}
        at={at}
        dur={18}
        width={1.6}
        color={color}
        opacity={0.7}
      />
      <text
        x={middle}
        y={y + size * 0.36}
        textAnchor="middle"
        fill={color}
        opacity={0.75 * visible}
        style={{ fontFamily: mono, fontSize: size, letterSpacing: 1 }}
      >
        {label}
      </text>
    </g>
  );
};

/** Vertical dimension; the numeral reads bottom to top. */
export const DimensionV: React.FC<{
  y1: number;
  y2: number;
  x: number;
  label: string;
  at?: number;
  color?: string;
  size?: number;
}> = ({ y1, y2, x, label, at = 0, color = "currentColor", size = 20 }) => {
  const middle = (y1 + y2) / 2;
  const gap = size * 1.5;
  const visible = useProgress(at + 10, 12, easeOut);
  return (
    <g>
      <Stroke
        d={`M${x - 6} ${y1}H${x + 9}M${x - 6} ${y2}H${x + 9}M${x} ${y1 - 5}V${middle - gap}M${x} ${middle + gap}V${y2 + 5}M${x - 4} ${y1 + 4}l8-8M${x - 4} ${y2 + 4}l8-8`}
        at={at}
        dur={18}
        width={1.6}
        color={color}
        opacity={0.7}
      />
      <text
        x={x}
        y={middle}
        dy={size * 0.36}
        textAnchor="middle"
        fill={color}
        opacity={0.75 * visible}
        transform={`rotate(-90 ${x} ${middle})`}
        style={{ fontFamily: mono, fontSize: size, letterSpacing: 1 }}
      >
        {label}
      </text>
    </g>
  );
};

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const envelope =
  "M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z";
const page = "M6 3h8l4 4v14H6zM14 3v4h4";
const pageBody = "M6 3h8l4 4v14H6z";

/** The edition's duotone glyphs (apps/web/src/guteneo-icons.tsx), 24-unit grid. */
export const glyphs = {
  letter: { tone: envelope, line: `${envelope}M14.5 8.75h3.5v4h-3.5zM6 13.5h5.5M6 16h3.5` },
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
  assistant: {
    tone: "M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-8l-4 3.5V16h-1A1.5 1.5 0 0 1 4 14.5z",
    line: "M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-8l-4 3.5V16h-1A1.5 1.5 0 0 1 4 14.5zM12 6.6l.95 2.25 2.25.95-2.25.95L12 13l-.95-2.25-2.25-.95 2.25-.95z",
  },
  person: { tone: `${circle(12, 8, 3.5)}M5 20a7 7 0 0 1 14 0z`, line: `${circle(12, 8, 3.5)}M5 20a7 7 0 0 1 14 0` },
  shield: {
    tone: "M12 3l7 2.8v5.7c0 4.4-2.9 8-7 9.5-4.1-1.5-7-5.1-7-9.5V5.8z",
    line: `M12 3l7 2.8v5.7c0 4.4-2.9 8-7 9.5-4.1-1.5-7-5.1-7-9.5V5.8z${circle(12, 10.4, 1.6)}M12 12v2.8`,
  },
  administration: {
    tone: `${circle(9, 7, 2)}${circle(15, 12, 2)}${circle(7, 17, 2)}`,
    line: `${circle(9, 7, 2)}${circle(15, 12, 2)}${circle(7, 17, 2)}M3.5 7H7M11 7h9.5M3.5 12H13M17 12h3.5M3.5 17H5M9 17h11.5`,
  },
  campaign: {
    tone: "M3 10.5A1.5 1.5 0 0 1 4.5 9h12a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 3 18.5z",
    line: "M3 10.5A1.5 1.5 0 0 1 4.5 9h12a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 3 18.5zM3.6 10.1l6.9 5 6.9-5M6 9V7.5A1.5 1.5 0 0 1 7.5 6h12A1.5 1.5 0 0 1 21 7.5v8a1.5 1.5 0 0 1-1.5 1.5H18",
  },
  chart: {
    tone: "M5 13h3v7H5zM10.5 8h3v12h-3zM16 11h3v9h-3z",
    line: "M5 13h3v7H5zM10.5 8h3v12h-3zM16 11h3v9h-3zM3.5 20.5h17",
  },
  archive: {
    tone: "M4.5 8.5h15v10A1.5 1.5 0 0 1 18 20H6a1.5 1.5 0 0 1-1.5-1.5z",
    line: "M3.5 4.5h17a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-17A.5.5 0 0 1 3 8V5a.5.5 0 0 1 .5-.5zM4.5 8.5v10A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-10M10 12h4",
  },
} as const;
export type GlyphName = keyof typeof glyphs;

/** A duotone glyph whose line is traced and whose tone settles under it. */
export const Glyph: React.FC<{
  name: GlyphName;
  x: number;
  y: number;
  size: number;
  at?: number;
  line?: string;
  tone?: string;
  stroke?: number;
}> = ({ name, x, y, size, at = 0, line = V.navy, tone = V.tone, stroke = 3 }) => {
  const glyph = glyphs[name];
  const scale = size / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Tone d={glyph.tone} at={at + 8} color={tone} />
      <Stroke d={glyph.line} at={at} dur={22} width={stroke / scale} color={line} />
    </g>
  );
};

/** Blueprint grid: fine cells and a major line every fifth. */
export const Grid: React.FC<{
  width: number;
  height: number;
  onBand?: boolean;
  cell?: number;
  offsetX?: number;
  offsetY?: number;
}> = ({ width, height, onBand = false, cell = 36, offsetX = 0, offsetY = 0 }) => {
  const id = onBand ? "vbs-grid-band" : "vbs-grid-paper";
  const minor = onBand ? "#ffffff14" : "#0035950c";
  const major = onBand ? "#ffffff24" : "#0035951a";
  const majorCell = cell * 5;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id={`${id}-minor`} width={cell} height={cell} patternUnits="userSpaceOnUse" x={offsetX} y={offsetY}>
          <path d={`M${cell} 0H0V${cell}`} fill="none" stroke={minor} strokeWidth={1} />
        </pattern>
        <pattern id={`${id}-major`} width={majorCell} height={majorCell} patternUnits="userSpaceOnUse" x={offsetX} y={offsetY}>
          <path d={`M${majorCell} 0H0V${majorCell}`} fill="none" stroke={major} strokeWidth={1.5} />
        </pattern>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}-minor)`} />
      <rect width={width} height={height} fill={`url(#${id}-major)`} />
    </svg>
  );
};
