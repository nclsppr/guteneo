import { useId, type CSSProperties } from "react";

/**
 * Postage drawings of the "guteneo by victor buck services" edition
 * (docs/VBS_EDITION.md): an engraved stamp of the splash's post office and a
 * date postmark. Both are decorative (`aria-hidden`), carry no postage value
 * and paint themselves with inline styles, so they render the same inside the
 * site, a film or a still without the edition stylesheet. Colors come from
 * custom properties with VBS defaults:
 *
 * - `--stamp-paper` (white), `--stamp-ink` (navy) and `--stamp-tint` (sky
 *   blue) for the stamp, whose paper stays white in both themes;
 * - `--postmark-ink` for the postmark, `currentColor` by default.
 *
 * Fonts follow `--font-display` and `--font-brand`, with fallbacks.
 */

const round = (value: number) => Math.round(value * 100) / 100;

const PAPER = "var(--stamp-paper, #ffffff)";
const INK = "var(--stamp-ink, #003595)";
const TINT = "var(--stamp-tint, #1f8bd8)";
const POSTMARK_INK = "var(--postmark-ink, currentColor)";
const DISPLAY_FONT = "var(--font-display, Montserrat, Arial, sans-serif)";
const BRAND_FONT = "var(--font-brand, 'EB Garamond', Georgia, serif)";

/**
 * Outline of a perforated stamp: semicircular holes centered on every edge,
 * spread evenly from half a pitch inside each corner so the four corners
 * match. Fill it with paper; the holes and corners stay transparent.
 */
export function perforationPath(
  x: number,
  y: number,
  width: number,
  height: number,
  pitch: number,
  radius: number,
) {
  const centres = (length: number) => {
    const count = Math.max(1, Math.round(length / pitch));
    return Array.from(
      { length: count },
      (_, index) => ((index + 0.5) * length) / count,
    );
  };
  const bite = (toX: number, toY: number) =>
    `A${radius} ${radius} 0 0 0 ${round(toX)} ${round(toY)}`;
  const across = centres(width);
  const down = centres(height);
  const right = x + width;
  const bottom = y + height;
  let path = `M${x} ${y}`;
  for (const c of across)
    path += `H${round(x + c - radius)}${bite(x + c + radius, y)}`;
  path += `H${right}`;
  for (const c of down)
    path += `V${round(y + c - radius)}${bite(right, y + c + radius)}`;
  path += `V${bottom}`;
  for (const c of across)
    path += `H${round(right - c + radius)}${bite(right - c - radius, bottom)}`;
  path += `H${x}`;
  for (const c of down)
    path += `V${round(bottom - c + radius)}${bite(x, bottom - c - radius)}`;
  return `${path}Z`;
}

/** Horizontal engraving lines `gap` apart, between y0 and y1. */
function rules(x0: number, x1: number, y0: number, y1: number, gap: number) {
  let path = "";
  for (let y = y0; y <= y1 + 1e-6; y += gap)
    path += `M${round(x0)} ${round(y)}H${round(x1)}`;
  return path;
}

/** Cross-hatching for the darkest areas: glass and the open door. */
function crossHatch(
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  gap: number,
) {
  let path = rules(x0, x1, y0 + gap / 2, y1 - gap / 2, gap);
  for (let x = x0 + gap / 2; x <= x1 - gap / 2 + 1e-6; x += gap)
    path += `M${round(x)} ${y0}V${y1}`;
  return path;
}

/** Cross-hatched disc: the oculus glass. */
function discHatch(cx: number, cy: number, radius: number, gap: number) {
  let path = "";
  for (let offset = -radius + gap / 2; offset < radius; offset += gap) {
    const half = Math.sqrt(radius * radius - offset * offset);
    path += `M${round(cx - half)} ${round(cy + offset)}H${round(cx + half)}`;
    path += `M${round(cx + offset)} ${round(cy - half)}V${round(cy + half)}`;
  }
  return path;
}

function ring(cx: number, cy: number, radius: number) {
  return `M${cx - radius} ${cy}a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0`;
}

function star(cx: number, cy: number, radius: number) {
  const points = Array.from({ length: 10 }, (_, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    const length = index % 2 ? radius * 0.42 : radius;
    return `${round(cx + length * Math.cos(angle))} ${round(cy + length * Math.sin(angle))}`;
  });
  return `M${points.join("L")}Z`;
}

/*
 * The stamp (viewBox 240 × 300): a perforated sheet, a double frame rule and
 * a full-bleed engraving. Sky in tint rules that thin out towards the
 * horizon, crossed by the splash's regulating circle and axis; the post
 * office in navy line, its recesses hatched by depth (tympanum, back wall,
 * then glass and door cross-hatched); a scale bar on the forecourt in place
 * of a postage value.
 */
const STAMP_WIDTH = 240;
const STAMP_HEIGHT = 300;
const PICTURE = { left: 19, right: 221, top: 19 };
const CENTER = 120;
const HORIZON = 256;
// The building is drawn standing on y 249, then enlarged onto the horizon.
const GROUND = 249;
const SCALE = 1.08;
const BUILDING_PLACEMENT = `matrix(${SCALE} 0 0 ${SCALE} ${round(CENTER * (1 - SCALE))} ${round(HORIZON - GROUND * SCALE)})`;
const COLUMNS = [56, 80, 104, 136, 160, 184];
const WINDOWS = [68, 92, 148, 172];

type Weighted = { width: number; d: string };
type StampArt = {
  outline: string;
  sky: Weighted[];
  guides: string;
  silhouette: string;
  tympanum: string;
  wall: string;
  paper: string;
  glass: string;
  bars: string;
  shafts: string;
  shading: Weighted[];
  fine: string;
  line: string;
  bold: string;
};

let stampArt: StampArt | undefined;

function stampGeometry(): StampArt {
  if (stampArt) return stampArt;
  const skyLines: number[] = [];
  for (let y = PICTURE.top + 2; y < HORIZON - 1; y += 2.5) skyLines.push(y);
  const bands = 10;
  const sky = Array.from({ length: bands }, (_, band) => ({
    width: round(0.12 + 0.6 * (1 - band / (bands - 1)) ** 1.3),
    d: skyLines
      .filter(
        (_, index) => Math.floor((index * bands) / skyLines.length) === band,
      )
      .map((y) => `M${PICTURE.left} ${round(y)}H${PICTURE.right}`)
      .join(""),
  }));
  // Regulating circle on the apex and the ground, and the vertical axis.
  const apex = HORIZON - (GROUND - 100) * SCALE;
  const radius = (HORIZON - apex) / 2;
  const guides = `${ring(CENTER, round(apex + radius), round(radius))}M${CENTER} ${PICTURE.top}V${round(apex)}`;
  // Pediment, entablature, back wall, podium and steps as one paper shape.
  const silhouette =
    "M28 249V245H33V241H38V237H42V230H48V158H46V141H38V136L120 100L202 136V141H194V158H192V230H198V237H202V241H207V245H212V249Z";
  // The tympanum: rules inside the inner raking line, around the oculus.
  let tympanum = "";
  for (let y = 109.5; y < 135.5; y += 1.7) {
    const half = ((y - 107) / 29) * 66.1 - 1.2;
    tympanum += `M${round(CENTER - half)} ${round(y)}H${round(CENTER + half)}`;
  }
  const wall = rules(48, 192, 159.2, 229.4, 1.4);
  const door = (r: number) =>
    `M${CENTER - r} 230V181a${r} ${r} 0 0 1 ${2 * r} 0V230Z`;
  // Door glass: chords inside the arch.
  let doorHatch = "";
  for (let y = 172.6; y < 230; y += 1.2) {
    const half = y < 181 ? Math.sqrt(81 - (181 - y) ** 2) : 9;
    doorHatch += `M${round(CENTER - half)} ${round(y)}H${round(CENTER + half)}`;
  }
  for (let x = 111.6; x < 129; x += 1.2) {
    const top = 181 - Math.sqrt(Math.max(0, 81 - (x - CENTER) ** 2));
    doorHatch += `M${round(x)} ${round(top)}V230`;
  }
  const paper = [
    ring(CENTER, 124, 6.8),
    door(11.5),
    "M116.5 172l-1-5.5h9l-1 5.5z",
    ...WINDOWS.map((x) => `M${x - 6} 173.5h12v31h-12z`),
  ].join("");
  const glass = [
    discHatch(CENTER, 124, 4.8, 1.2),
    doorHatch,
    ...WINDOWS.map((x) => crossHatch(x - 4, x + 4, 176, 202, 1.25)),
  ].join("");
  const bars = [
    `M${CENTER - 5} 124H${CENTER + 5}M${CENTER} 119V129`,
    `M${CENTER} 172V230`,
    ...WINDOWS.map((x) => `M${x} 176V202M${x - 4} 185H${x + 4}`),
  ].join("");
  const shafts = COLUMNS.map(
    (x) =>
      `M${x - 4.5} 163h9v63h-9zM${x - 7} 158h14v2.5h-14zM${x - 6} 160.5h12l-1.5 2.5h-9zM${x - 6} 226h12v2h-12zM${x - 6.5} 228h13v2h-13z`,
  ).join("");
  // Light from the left: three graded rules on each shaft's shaded side.
  const shading = [
    [1.3, 0.3],
    [2.3, 0.42],
    [3.3, 0.55],
  ].map(([offset, width]) => ({
    width,
    d: COLUMNS.map((x) => `M${x + offset} 164V225`).join(""),
  }));
  let dentils = "";
  for (let x = 48; x <= 190; x += 4) dentils += `M${x} 141v2.4h2v-2.4`;
  const fine = [
    dentils,
    // Raking-cornice molding, podium molding and step shadows.
    "M42.97 136L120 102.18L197.03 136M42 233.2H198M38 238.2H202M33 242.2H207M28 246.2H212",
    // Winged envelope on the frieze.
    "M114.5 144.5h11v7h-11zM114.5 144.5l5.5 3.6 5.5-3.6M114 146h-6M114 148.2h-8M114 150.4h-6M126 146h6M126 148.2h8M126 150.4h6",
    ring(CENTER, 124, 5),
  ].join("");
  const line = [
    "M53.9 136L120 107L186.1 136",
    "M38 136H202M38 141H202M38 136V141M202 136V141",
    "M46 141V158M194 141V158M46 152H194M46 158H194",
    "M42 230H198M42 237H198M42 230V237M198 230V237",
    "M38 237V241H202V237M33 241V245H207V241M28 245V249H212V245",
    ...WINDOWS.map(
      (x) =>
        `M${x - 7} 172H${x + 7}M${x - 6.5} 205H${x + 6.5}M${x - 4} 176h8v26h-8z`,
    ),
    "M108.5 230V181a11.5 11.5 0 0 1 23 0V230M111 230V181a9 9 0 0 1 18 0V230",
    "M116.5 172l-1-5.5h9l-1 5.5z",
    ring(CENTER, 124, 6.8),
  ].join("");
  stampArt = {
    outline: perforationPath(0, 0, STAMP_WIDTH, STAMP_HEIGHT, 12, 3.8),
    sky,
    guides,
    silhouette,
    tympanum,
    wall,
    paper,
    glass,
    bars,
    shafts,
    shading,
    fine,
    line,
    bold: "M38 136L120 100L202 136",
  };
  return stampArt;
}

type DrawingProps = { className?: string; style?: CSSProperties };

/**
 * The engraved stamp closing the VBS homepage. The page shows it once; the
 * footer carries the postmark.
 */
export function StampSketch({ className, style }: DrawingProps) {
  const art = stampGeometry();
  const ink = { fill: "none", stroke: INK } as const;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${STAMP_WIDTH} ${STAMP_HEIGHT}`}
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <path d={art.outline} style={{ fill: PAPER }} />
      <g style={ink}>
        <rect x="15" y="15" width="210" height="270" strokeWidth="1.4" />
        <rect x="18.5" y="18.5" width="203" height="263" strokeWidth="0.5" />
      </g>
      <g style={{ fill: "none", stroke: TINT }}>
        {art.sky.map((band) => (
          <path key={band.width} d={band.d} strokeWidth={band.width} />
        ))}
      </g>
      <path
        d={art.guides}
        style={{ ...ink, opacity: 0.7 }}
        strokeWidth="0.45"
        strokeDasharray="1.6 2.2"
      />
      <g transform={BUILDING_PLACEMENT}>
        <path d={art.silhouette} style={{ fill: PAPER }} />
        <g style={ink}>
          <path d={art.tympanum} strokeWidth="0.38" />
          <path d={art.wall} strokeWidth="0.45" />
        </g>
        <path d={art.paper} style={{ fill: PAPER }} />
        <path d={art.glass} style={ink} strokeWidth="0.42" />
        <path
          d={art.bars}
          style={{ fill: "none", stroke: PAPER }}
          strokeWidth="0.9"
        />
        <path
          d={art.shafts}
          style={{ fill: PAPER, stroke: INK }}
          strokeWidth="0.6"
        />
        <g style={ink}>
          {art.shading.map((rule) => (
            <path key={rule.width} d={rule.d} strokeWidth={rule.width} />
          ))}
          <path d={art.fine} strokeWidth="0.42" />
          <path d={art.line} strokeWidth="0.7" />
          <path d={art.bold} strokeWidth="1.05" />
        </g>
      </g>
      <g style={ink}>
        <path
          d={`M${PICTURE.left} ${HORIZON}H${PICTURE.right}`}
          strokeWidth="1.05"
        />
        <path
          d={`M${PICTURE.left} 258.4H${PICTURE.right}M84 262.5v2.5M102 263.5v1.5M120 262.5v2.5M138 263.5v1.5M156 262.5v2.5M84 265h72v3H84z`}
          strokeWidth="0.45"
        />
      </g>
      <path d="M84 265h18v3H84zM120 265h18v3h-18z" style={{ fill: INK }} />
      <g
        style={{
          fill: INK,
          fontFamily: DISPLAY_FONT,
          fontSize: 6.5,
          fontWeight: 500,
          letterSpacing: "0.04em",
        }}
        textAnchor="middle"
      >
        <text x="84" y="276.5">
          0
        </text>
        <text x="120" y="276.5">
          10
        </text>
        <text x="156" y="276.5">
          20 m
        </text>
      </g>
    </svg>
  );
}

/*
 * The postmark (viewBox 330 × 150): a double-ring date stamp with the place
 * on its upper arc and the signature on its lower one, the date between two
 * rules, and a six-line wavy cancellation. A fine grain and a slight loss of
 * pressure to the right make it read as ink rather than drawing.
 */
const MARK = { cx: 75, cy: 75, outer: 64, inner: 46 };

let postmarkArt:
  { rings: string; bridge: string; stars: string; waves: string } | undefined;

function postmarkGeometry() {
  if (postmarkArt) return postmarkArt;
  const { cx, cy, outer, inner } = MARK;
  const half = Math.sqrt(inner * inner - 11 * 11);
  postmarkArt = {
    rings: `${ring(cx, cy, outer)}`,
    bridge: `${ring(cx, cy, inner)}M${round(cx - half)} ${cy - 11}H${round(cx + half)}M${round(cx - half)} ${cy + 11}H${round(cx + half)}`,
    stars: `${star(cx - 55, cy, 3.4)}${star(cx + 55, cy, 3.4)}`,
    waves: Array.from(
      { length: 6 },
      (_, row) =>
        `M141 ${round(46 + row * 11.6)}${"q9 -10 18 0t18 0".repeat(5)}`,
    ).join(""),
  };
  return postmarkArt;
}

/**
 * The VBS date postmark: LUXEMBOURG above, the guteneo signature below and
 * the edition's first day (28 November 2026) in its centre. The shared
 * footer shows it once per page. A card that already signs with guteneo.com,
 * such as the films' end card, passes `signature={null}` so the lettering
 * appears once.
 */
export function PostmarkSketch({
  className,
  style,
  date = "28·11·26",
  signature = "guteneo",
}: DrawingProps & { date?: string; signature?: string | null }) {
  const id = useId();
  const art = postmarkGeometry();
  const { cx, cy } = MARK;
  return (
    <svg
      className={className}
      viewBox="0 0 330 150"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <defs>
        <path
          id={`${id}-top`}
          d={`M${cx - 51} ${cy}A51 51 0 0 1 ${cx + 51} ${cy}`}
        />
        <path
          id={`${id}-bottom`}
          d={`M${cx - 58} ${cy}A58 58 0 0 0 ${cx + 58} ${cy}`}
        />
        <linearGradient id={`${id}-pressure`} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b8b8b8" />
        </linearGradient>
        <pattern
          id={`${id}-grain`}
          width="13"
          height="11"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2.5" cy="3" r="0.7" />
          <circle cx="9" cy="8" r="0.55" />
          <path d="M6 1.4h1.5v0.8H6zM11 4.6h0.9v1.3H11zM3.6 8.6h0.8v0.8h-0.8z" />
        </pattern>
        <mask
          id={`${id}-ink`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="330"
          height="150"
        >
          <rect width="330" height="150" fill={`url(#${id}-pressure)`} />
          <rect width="330" height="150" fill={`url(#${id}-grain)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-ink)`}>
        <g style={{ fill: "none", stroke: POSTMARK_INK }} strokeLinecap="round">
          <path d={art.rings} strokeWidth="2.3" />
          <path d={art.bridge} strokeWidth="1.1" />
          <path d={art.waves} strokeWidth="1.7" />
        </g>
        <path d={art.stars} style={{ fill: POSTMARK_INK }} />
        <g style={{ fill: POSTMARK_INK }}>
          <text
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.18em",
            }}
          >
            <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
              LUXEMBOURG
            </textPath>
          </text>
          {signature && (
            <text
              style={{
                fontFamily: BRAND_FONT,
                fontSize: 15,
                fontWeight: 500,
                letterSpacing: "0.06em",
              }}
            >
              <textPath
                href={`#${id}-bottom`}
                startOffset="50%"
                textAnchor="middle"
              >
                {signature}
              </textPath>
            </text>
          )}
          <text
            x={cx}
            y={cy + 4.6}
            textAnchor="middle"
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.08em",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {date}
          </text>
        </g>
      </g>
    </svg>
  );
}
