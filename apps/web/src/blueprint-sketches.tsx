import type { ReactNode } from "react";

/**
 * Architect-style sketches: a few confident strokes, as if a designer were
 * drawing the prototype. Edges overshoot their corners, construction lines
 * are dashed, dimensions carry ticks and neutral numbers only (no words, so
 * no translation), and printer's registration marks recall Guteneo's press.
 * Every sketch is decorative (`aria-hidden`); facts stay in HTML.
 *
 * `draw="load"` traces the strokes once when the page opens (hero only);
 * `draw="view"` traces them as the sketch scrolls into view where the
 * browser supports scroll-driven animation. Reduced motion shows them still.
 */
type Draw = "load" | "view" | "none";
type SketchProps = { className?: string; draw?: Draw };

const OVERSHOOT = 7;
const round = (value: number) => Math.round(value * 10) / 10;

/** A rectangle drawn edge by edge, each edge running past its corners. */
function box(x: number, y: number, w: number, h: number, o = OVERSHOOT) {
  return `M${x - o} ${y}H${x + w + o}M${x + w} ${y - o}V${y + h + o}M${x + w + o} ${y + h}H${x - o}M${x} ${y + h + o}V${y - o}`;
}

/** A straight stroke extended by `o` beyond both ends. */
function stroke(x1: number, y1: number, x2: number, y2: number, o = 0) {
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = ((x2 - x1) / length) * o;
  const uy = ((y2 - y1) / length) * o;
  return `M${round(x1 - ux)} ${round(y1 - uy)}L${round(x2 + ux)} ${round(y2 + uy)}`;
}

function ring(cx: number, cy: number, r: number) {
  return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
}

/** Printer's registration mark. */
function registration(x: number, y: number) {
  return `M${x - 8} ${y}H${x + 8}M${x} ${y - 8}V${y + 8}${ring(x, y, 4.5)}`;
}

function Line({ d }: { d: string }) {
  return <path className="bs-line" d={d} pathLength={1} />;
}
function Guide({ d }: { d: string }) {
  return <path className="bs-guide" d={d} />;
}
function Accent({ d }: { d: string }) {
  return <path className="bs-accent" d={d} pathLength={1} />;
}
function Tone({ d }: { d: string }) {
  return <path className="bs-tone" d={d} />;
}

/** Horizontal dimension with extension lines, 45° ticks and a label. */
function DimensionH({
  x1,
  x2,
  y,
  label,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
}) {
  const middle = (x1 + x2) / 2;
  return (
    <g className="bs-dimension">
      <path
        d={`M${x1} ${y - 6}V${y + 4}M${x2} ${y - 6}V${y + 4}M${x1 - 4} ${y}H${middle - 13}M${middle + 13} ${y}H${x2 + 4}M${x1 - 3} ${y + 3}l6-6M${x2 - 3} ${y + 3}l6-6`}
      />
      <text x={middle} y={y + 3} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

/** Vertical dimension; the label reads bottom to top, as on a drawing. */
function DimensionV({
  y1,
  y2,
  x,
  label,
}: {
  y1: number;
  y2: number;
  x: number;
  label: string;
}) {
  const middle = (y1 + y2) / 2;
  return (
    <g className="bs-dimension">
      <path
        d={`M${x - 4} ${y1}H${x + 6}M${x - 4} ${y2}H${x + 6}M${x} ${y1 - 4}V${middle - 13}M${x} ${middle + 13}V${y2 + 4}M${x - 3} ${y1 + 3}l6-6M${x - 3} ${y2 + 3}l6-6`}
      />
      <text
        x={x}
        y={middle}
        textAnchor="middle"
        transform={`rotate(-90 ${x} ${middle})`}
        dy="3"
      >
        {label}
      </text>
    </g>
  );
}

function Label({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text className="bs-note" x={x} y={y} textAnchor={anchor}>
      {children}
    </text>
  );
}

function Sketch({
  className,
  draw = "view",
  viewBox = "0 0 360 240",
  align,
  children,
}: SketchProps & { viewBox?: string; align?: string; children: ReactNode }) {
  return (
    <svg
      className={
        className ? `blueprint-sketch ${className}` : "blueprint-sketch"
      }
      viewBox={viewBox}
      preserveAspectRatio={align}
      data-draw={draw}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** A postage stamp outline with perforated, scalloped edges. */
function perforated(x: number, y: number, w: number, h: number, r = 2.2) {
  const step = r * 3;
  const edge = (
    length: number,
    move: (distance: number) => [number, number],
  ) => {
    const count = Math.max(1, Math.floor(length / step));
    const pad = (length - count * step) / 2;
    let path = "";
    for (let index = 0; index < count; index += 1) {
      const start = pad + index * step + r / 2;
      const [x1, y1] = move(start);
      const [x2, y2] = move(start + 2 * r);
      path += `L${round(x1)} ${round(y1)}A${r} ${r} 0 0 0 ${round(x2)} ${round(y2)}`;
    }
    return path;
  };
  return `M${x} ${y}${edge(w, (d) => [x + d, y])}L${x + w} ${y}${edge(h, (d) => [x + w, y + d])}L${x + w} ${y + h}${edge(w, (d) => [x + w - d, y + h])}L${x} ${y + h}${edge(h, (d) => [x, y + h - d])}Z`;
}

/** Wavy cancellation lines struck beside a postmark. */
function cancellation(x: number, y: number, width: number, rows: number) {
  let path = "";
  for (let row = 0; row < rows; row += 1) {
    path += `M${x} ${y + row * 11}`;
    for (let wave = 0; wave < width / 24; wave += 1) path += "q6-6 12 0t12 0";
  }
  return path;
}

/**
 * The drafting room and the post office in one wide elevation: sorting
 * cabinet, drawing board with T-square, set square, compass and lamp, a
 * franked envelope under a Luxembourg postmark, framed stamps and the rubber
 * stamp on its pad. It replaces the city panorama in the VBS edition only.
 */
export function WorkshopScene(props: SketchProps) {
  const cells = [115, 170, 225].map((x) => `M${x} 70V300`).join("");
  const shelves = [116, 162, 208, 254].map((y) => `M60 ${y}H280`).join("");
  const letters =
    "M68 104h38M68 100h30M123 150h40M123 146h28M178 104h40M233 196h40M233 192h26M68 242h40M178 242h38M178 238h24M123 288h40M233 288h40M233 284h30";
  return (
    <Sketch {...props} viewBox="0 0 1200 360">
      <Guide
        d={`${registration(24, 24)}${registration(1176, 336)}M330 58L250 300M700 58L790 300M20 330H1180`}
      />
      <Guide d="M650 52L560 128M670 54L640 128M690 56L720 128" />
      {/* Workbench */}
      <Line d="M20 300H1180M20 307H1180M60 307V350M600 307V350M1140 307V350" />
      {/* Sorting cabinet */}
      <Tone d="M115 116h55v46h-55zM225 208h55v46h-55z" />
      <Line d={`${box(60, 70, 220, 230)}${cells}${shelves}`} />
      <Line d={letters} />
      <Line d="M78 74h24v-14H78zM188 74h24v-14h-24z" />
      {/* Drawing board, sheet and letter layout */}
      <Line d={box(340, 110, 330, 180)} />
      <Tone d="M370 128h230v150H370z" />
      <Line
        d={`${box(370, 128, 230, 150, 5)}M388 146h40v22h-40zM388 186h70v26h-70zM388 228h150M388 240h170M388 252h120`}
      />
      {/* T-square, set square and compass */}
      <Line d="M326 218h12v28h-12zM338 228H648M338 236H648" />
      <Line d="M548 268L618 268L548 198ZM558 260L596 260L558 222Z" />
      <Line
        d={`${ring(476, 146, 5)}M476 141V128M474 150L454 206M478 150L496 206`}
      />
      <Guide d="M446 212a34 34 0 0 1 54 -4" />
      {/* Architect's lamp */}
      <Line
        d={`M704 112L772 54L694 24${ring(704, 112, 5)}${ring(772, 54, 4)}`}
      />
      <Line d="M694 24L660 34L672 62Z" />
      <Accent d="M666 48l-4 2" />
      {/* Franked envelope, postmark and cancellation waves */}
      <Line d={`${box(770, 258, 130, 26, 4)}${box(780, 234, 130, 24, 4)}`} />
      <Tone d="M800 150h150v84H800z" />
      <Line d={`${box(800, 150, 150, 84, 5)}M800 150L875 198L950 150`} />
      <Line d={perforated(912, 160, 30, 36)} />
      {/* A plain cancellation: the footer below carries the lettered
          postmark, so the scene does not repeat it. */}
      <Accent d={`${ring(938, 110, 40)}${ring(938, 110, 34)}`} />
      <Guide d={ring(938, 110, 22)} />
      <Accent d={cancellation(984, 88, 96, 5)} />
      {/* Framed stamps on the wall */}
      <Line
        d={`${perforated(1020, 58, 42, 52)}${perforated(1076, 52, 42, 52)}${perforated(1132, 60, 42, 52)}`}
      />
      <Tone d="M1026 64h30v40h-30zM1082 58h30v40h-30zM1138 66h30v40h-30z" />
      <Line d="M1030 92c6-8 12-8 16-2 4-8 10-8 14-4M1086 66h22v16h-22zM1086 66l11 8 11-8M1146 98V76l7-6 7 6v22M1150 98v-8h6v8" />
      {/* Rubber stamp and ink pad */}
      <Line d={`${box(1020, 282, 76, 18, 4)}M1028 288h60`} />
      <Line
        d={`${ring(1132, 220, 11)}M1126 231v14M1138 231v14M1118 245h28l6 14h-40z${box(1106, 259, 52, 12, 4)}`}
      />
      <Accent d="M1112 290h40" />
      <DimensionH x1={340} x2={670} y={96} label="841" />
      <DimensionV y1={110} y2={290} x={318} label="594" />
    </Sketch>
  );
}

/** One document, one approval, three routes: email, fax and post. */
export function DispatchSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(20, 24)}${registration(340, 222)}`} />
      <Guide d={`${ring(190, 119, 24)}M150 119H230M190 79V159`} />
      <Guide d="M131 92l7-7M131 106l7-7M131 120l7-7M131 134l7-7M131 148l7-7M131 162l7-7M131 176l7-7M48 191l7-7M62 191l7-7M76 191l7-7M90 191l7-7M104 191l7-7" />
      <Tone d="M54 70h28v14H54z" />
      <Line d="M33 58H108M108 58L126 76M108 51V76H133M126 69V187M133 180H33M40 187V51" />
      <Line d="M54 70h28v14H54zM54 100H106M54 112H112M54 124H98M54 148H86" />
      <Line d="M134 119H178" />
      <Line d={ring(190, 119, 11)} />
      <Accent d="M184.5 119.5l4 4 7.5-8" />
      <Line d="M201 114C232 114 238 62 270 62H284M201 119H284M201 124C232 124 238 176 270 176H284" />
      <Line d="M278 56l6 6-6 6M278 113l6 6-6 6M278 170l6 6-6 6" />
      <Line d={`${box(294, 47, 44, 30, 5)}M294 47L316 64L338 47`} />
      <Line
        d={`${box(294, 110, 44, 24, 5)}M302 110V96H324L330 102V110M321 119h9M321 126h9M301 122h12`}
      />
      <Line d={`${box(294, 161, 44, 30, 5)}M300 178h14M300 184h9`} />
      <Accent d="M324 166h9v11h-9z" />
      <DimensionH x1={40} x2={126} y={206} label="210" />
      <DimensionV y1={58} y2={180} x={22} label="297" />
      <Label x={245} y={54}>
        01
      </Label>
      <Label x={245} y={113}>
        02
      </Label>
      <Label x={245} y={196}>
        03
      </Label>
    </Sketch>
  );
}

/** A letter template on the drawing board, signed by the pencil. */
export function StudioSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M132 22V214M228 22V214M110 70H250`} />
      <Guide d="M132 76L190 104M190 76L132 104" />
      <Tone d="M132 44h30v18h-30z" />
      <Line d={box(118, 30, 124, 176)} />
      <Line d={`${box(132, 44, 30, 18, 4)}${box(132, 76, 58, 28, 4)}`} />
      <Line d="M132 122H228M132 132H228M132 142H210M132 152H220M132 162H196" />
      <Accent d="M186 184c5-9 10-9 12-1s6 7 10-1 7-5 10 1" />
      <Line d="M226 206l5-13 52-52 8 8-52 52zM231 193l8 8M275 149l8 8" />
      <DimensionH x1={118} x2={242} y={16} label="210" />
      <DimensionV y1={30} y2={206} x={260} label="297" />
      <DimensionV y1={76} y2={104} x={122} label="45" />
    </Sketch>
  );
}

/** A magnifier over the page: every detail is checked before approval. */
export function ReviewSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide
        d={`${registration(24, 24)}M140 120H264M200 60V180${ring(200, 120, 58)}`}
      />
      <Line
        d={`${box(70, 40, 110, 156)}M86 62H150M86 76H164M86 90H140M86 104H160M86 132H124`}
      />
      <Tone d={ring(200, 120, 46)} />
      <Line d={ring(200, 120, 46)} />
      <Line d="M232 153l38 38M240 145l38 38M270 191l8-8" />
      <Accent d="M182 121l12 12 24-26" />
      <DimensionH x1={154} x2={246} y={214} label="Ø 92" />
    </Sketch>
  );
}

/** A balance at rest: the price is known before you approve. */
export function PricingSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M180 34V214M60 132H300`} />
      <Line d="M180 77V196M136 196H224M150 196l10-12h40l10 12" />
      <Line d={`M92 78H268${ring(180, 72, 5)}`} />
      <Line d="M110 78L92 132M110 78L128 132M250 78L232 132M250 78L268 132" />
      <Line d="M86 132H134a24 9 0 0 1-48 0M226 132H274a24 9 0 0 1-48 0" />
      <Line d="M99 132V108H115L121 114V132M115 108v6h6" />
      <Line
        d={`M237 126a13 3.5 0 1 0 26 0a13 3.5 0 1 0-26 0M237 119a13 3.5 0 1 0 26 0a13 3.5 0 1 0-26 0M237 112a13 3.5 0 1 0 26 0a13 3.5 0 1 0-26 0`}
      />
      <Tone d="M166 83h28v8h-28z" />
      <Line d={box(166, 83, 28, 8, 3)} />
      <Accent d={ring(180, 87, 2.4)} />
      <Label x={250} y={100}>
        €
      </Label>
      <DimensionH x1={110} x2={250} y={58} label="±0" />
    </Sketch>
  );
}

/** A staircase: the first steps, measured and within reach. */
export function StairsSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M74 196L288 68`} />
      <Line d="M36 196H330M300 50V203" />
      <Line d="M60 203V196M60 196H112V164H164V132H216V100H268V68H300" />
      <Line d="M112 196V203M164 196V203M216 196V203M268 196V203" />
      <Tone d="M60 196H112V164H164V132H216V100H268V68H300V196z" />
      <Line d="M284 68V26" />
      <Accent d="M284 26H310L303 36L310 46H284" />
      <DimensionV y1={132} y2={164} x={150} label="32" />
      <DimensionH x1={164} x2={216} y={150} label="52" />
      <Label x={110} y={182} anchor="start">
        31°
      </Label>
    </Sketch>
  );
}

/** A tagged PDF beside its structure tree. */
export function AccessibilitySketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide
        d={`${registration(24, 24)}M130 58C170 58 180 58 214 58M118 124C160 124 170 124 190 116M110 160C190 160 230 140 256 120`}
      />
      <Line
        d={`${box(56, 36, 104, 148)}M70 58H130M70 76H146M70 86H138M70 96H142`}
      />
      <Tone d="M70 110h40v28H70z" />
      <Line d="M70 110h40v28H70zM70 110l40 28M70 160H146M70 170H120" />
      <Line
        d={`${box(214, 48, 46, 20, 4)}${box(184, 106, 40, 18, 4)}${box(244, 106, 40, 18, 4)}${box(226, 150, 40, 18, 4)}`}
      />
      <Line d="M237 68V88H204V106M237 88H264V106M264 124V137H246V150" />
      <Label x={237} y={62}>
        H1
      </Label>
      <Label x={204} y={119}>
        P
      </Label>
      <Label x={264} y={119}>
        Fig
      </Label>
      <Label x={246} y={163}>
        Alt
      </Label>
      <Line
        d={`${ring(306, 186, 15)}${ring(306, 179, 2)}M298 184l8 2 8-2M306 186v6M306 192l-4 7M306 192l4 7`}
      />
      <Accent d="M282 54l6 6 12-13" />
    </Sketch>
  );
}

/** A Luxembourg façade elevation: an established house. */
export function FacadeSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M180 22V214`} />
      <Line d="M30 200H330" />
      <Line d={`${box(80, 82, 200, 118)}M72 92H288`} />
      <Line d="M66 82L180 34L294 82" />
      <Accent d={ring(180, 63, 9)} />
      <Line d="M104 200V156a16 16 0 0 1 32 0V200M164 200V150a16 16 0 0 1 32 0V200M224 200V156a16 16 0 0 1 32 0V200" />
      <Tone d="M164 200V150a16 16 0 0 1 32 0V200z" />
      <Line
        d={`${box(104, 102, 32, 26, 3)}${box(164, 102, 32, 26, 3)}${box(224, 102, 32, 26, 3)}`}
      />
      <DimensionH x1={80} x2={280} y={220} label="24 m" />
      <DimensionV y1={34} y2={200} x={308} label="16 m" />
    </Sketch>
  );
}

/** Four human roles, and the assistant kept apart as its own actor. */
export function OrgSketch(props: SketchProps) {
  const person = (x: number, y: number) =>
    `${ring(x, y - 4, 4)}M${x - 8} ${y + 9}a8 8 0 0 1 16 0`;
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M180 22V214`} />
      <Tone d="M150 30h60v34h-60z" />
      <Line d={`${box(150, 30, 60, 34, 5)}${person(180, 46)}`} />
      <Line d="M180 64V84M90 84H270M90 84V104M180 84V104M270 84V104" />
      <Line
        d={`${box(60, 104, 60, 34, 5)}${box(150, 104, 60, 34, 5)}${box(240, 104, 60, 34, 5)}`}
      />
      <Line d={`${person(90, 120)}${person(180, 120)}${person(270, 120)}`} />
      <Guide d="M180 138V172M150 172h60v34h-60z" />
      <Accent d="M180 180l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z" />
    </Sketch>
  );
}

/** Two systems and the contract between them. */
export function ApiSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M30 120H330M85 40V200M275 40V200`} />
      <Tone d="M230 80h90v80h-90z" />
      <Line d={`${box(40, 80, 90, 80)}${box(230, 80, 90, 80)}`} />
      <Line d="M72 108l-10 12 10 12M98 108l10 12-10 12M88 104l-6 32" />
      <Line d="M134 106H222M214 100l8 6-8 6" />
      <Guide d="M226 136H138" />
      <Line d="M146 130l-8 6 8 6" />
      <Accent d="M258 112l8 8 16-17" />
      <Label x={178} y={98}>
        GET
      </Label>
      <Label x={182} y={152}>
        200
      </Label>
      <DimensionH x1={40} x2={320} y={204} label="REST · MCP" />
    </Sketch>
  );
}

/** A conversation prepares the document; the person still approves it. */
export function AssistantSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M224 100C246 100 236 128 244 132`} />
      <Tone d="M60 50h150a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H120l-26 22v-22H60a14 14 0 0 1-14-14V64a14 14 0 0 1 14-14z" />
      <Line d="M60 50h150a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H120l-26 22v-22H60a14 14 0 0 1-14-14V64a14 14 0 0 1 14-14z" />
      <Line d="M68 78H190M68 94H170M68 110H150" />
      <Accent d="M222 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
      <Line d="M244 96h52l18 18v92h-70zM296 96v18h18M256 132h46M256 146h46M256 160h30" />
      <Line d={ring(300, 196, 15)} />
      <Accent d="M293 196l5 5 9-10" />
    </Sketch>
  );
}

/** A lifebuoy and its rope. */
export function LifebuoySketch(props: SketchProps) {
  const bands = [45, 135, 225, 315].map((angle) => {
    const radians = (angle * Math.PI) / 180;
    const [cos, sin] = [Math.cos(radians), Math.sin(radians)];
    const edge = (offset: number) =>
      stroke(
        180 + cos * 34 - sin * offset,
        120 + sin * 34 + cos * offset,
        180 + cos * 70 - sin * offset,
        120 + sin * 70 + cos * offset,
        4,
      );
    return `${edge(-10)}${edge(10)}`;
  });
  return (
    <Sketch {...props}>
      <Guide
        d={`${registration(24, 24)}${ring(180, 120, 84)}M80 120H280M180 20V220`}
      />
      <Tone d={`${ring(180, 120, 70)}${ring(180, 120, 34)}`} />
      <Line d={`${ring(180, 120, 70)}${ring(180, 120, 34)}`} />
      <Line d={bands.join("")} />
      <Accent d="M278 56c10 6 20-4 30 2s14 16 22 10" />
      <DimensionH x1={110} x2={250} y={214} label="Ø 140" />
    </Sketch>
  );
}

/** A document and its seal. */
export function SealSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M112 22V214M200 22V214`} />
      <Line
        d={`${box(96, 34, 120, 166)}M112 58H184M112 72H200M112 86H192M112 100H200M112 114H170M112 138H190M112 152H160`}
      />
      <Tone d={ring(212, 178, 24)} />
      <Line d={`${ring(212, 178, 24)}${ring(212, 178, 17)}`} />
      <Line d="M198 197l-8 27 11-5 6 11 5-27M226 197l8 27-11-5-6 11-5-27" />
      <Accent d="M204 178l6 6 11-12" />
      <DimensionV y1={34} y2={200} x={78} label="297" />
    </Sketch>
  );
}

/** The screw press that started it all. */
export function PressSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M180 22V214`} />
      <Line d="M110 40V200M250 40V200M98 40H262M98 54H262M84 200H276" />
      <Line d="M172 54V114M188 54V114M172 62l16 7M172 74l16 7M172 86l16 7M172 98l16 7" />
      <Line d={`M188 94L266 76${ring(270, 75, 4)}`} />
      <Tone d="M140 114h80v12h-80z" />
      <Line d={box(140, 114, 80, 12, 5)} />
      <Line d="M120 160H240M146 148h68v12h-68z" />
      <Accent d="M126 160l-6 18H240l-6-18" />
      <DimensionV y1={40} y2={200} x={70} label="1450" />
    </Sketch>
  );
}

/** An office building for teams. */
export function OfficeSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide
        d={`${registration(24, 24)}M70 60H180M70 80H180M70 100H180M70 120H180M70 140H180M70 160H180M70 180H180M92 40V200M114 40V200M136 40V200M158 40V200`}
      />
      <Line d="M36 200H324" />
      <Line d={`${box(70, 40, 110, 160)}${box(180, 100, 100, 100)}`} />
      <Tone d="M114 100h22v20h-22z" />
      <Accent d="M114 100h22v20h-22z" />
      <Line d="M200 120h20v16h-20zM240 120h20v16h-20zM200 152h20v16h-20zM240 152h20v16h-20zM112 200v-22h26v22" />
      <DimensionV y1={40} y2={200} x={50} label="48 m" />
    </Sketch>
  );
}

/** A house and its letterbox for people at home. */
export function HouseSketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M210 72C238 62 248 86 254 108`} />
      <Line d="M36 200H324" />
      <Line
        d={`${box(84, 104, 116, 96)}M72 110L142 52L212 110M176 80V58h14v24`}
      />
      <Tone d="M128 200v-46h28v46z" />
      <Line d="M128 200v-46h28v46zM100 124h20v20h-20zM164 124h20v20h-20z" />
      <Line d="M262 200V140M240 140V114a22 16 0 0 1 44 0V140z" />
      <Accent d="M284 122h12v-14h-12" />
      <Line d="M206 54h22v14h-22zM206 54l11 8 11-8" />
    </Sketch>
  );
}

/** A secured rack: continuity, security and a shield. */
export function RackSketch(props: SketchProps) {
  const units = [52, 74, 96, 118, 140, 162, 184]
    .map((y) => `M90 ${y}H190`)
    .join("");
  const lights = [41, 63, 85, 107, 129, 151, 173, 195]
    .map((y) => `M178 ${y}h.01`)
    .join("");
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M60 210H310`} />
      <Line d={`${box(90, 30, 100, 180)}${units}`} />
      <Line d="M102 41h50M102 63h50M102 85h50M102 107h50M102 129h50M102 151h50M102 173h50M102 195h50" />
      <Accent d={lights} />
      <Tone d="M254 70l46 18v38c0 30-20 52-46 62-26-10-46-32-46-62V88z" />
      <Line
        d={`M254 70l46 18v38c0 30-20 52-46 62-26-10-46-32-46-62V88z${ring(254, 116, 8)}M254 124v18`}
      />
      <DimensionV y1={30} y2={210} x={70} label="42U" />
    </Sketch>
  );
}

/** A key and its lock: signing in. */
export function KeySketch(props: SketchProps) {
  return (
    <Sketch {...props}>
      <Guide d={`${registration(24, 24)}M40 120H330`} />
      <Tone d={ring(100, 120, 32)} />
      <Line d={`${ring(100, 120, 32)}${ring(100, 120, 11)}`} />
      <Line d="M132 114H252V138H244V126H234V134H224V126H132z" />
      <Line
        d={`${box(270, 72, 52, 96)}${ring(296, 108, 9)}M291 116l-4 26h18l-4-26`}
      />
      <Accent d="M200 92l12 12-12 12" />
      <DimensionH x1={68} x2={252} y={190} label="184" />
    </Sketch>
  );
}

/**
 * The homepage splash of the VBS edition: an architect's elevation of a post
 * office, its pediment franked with a perforated stamp, between the drafting
 * table where it is being drawn and the sorting room. Three dispatch routes
 * leave its door: email, fax and the letterbox.
 *
 * Everything shares one scale so the building keeps its proportions; the
 * splash sizes the drawing to the room it has and never stretches it. The
 * viewBox (2400 × 620) is mirrored in `.vbs-splash-scene` in edition-vbs.css.
 * Every station sits within the central 2080 units, so wide screens may
 * trim the empty margins; the central 1240 units (building, email and fax)
 * are the part narrow screens keep, `.vbs-splash-wings` holding the rest.
 */
export function SplashScene(props: SketchProps) {
  // Six columns with a wider central bay for the door.
  const columns = [836, 964, 1092, 1308, 1436, 1564];
  const shafts = columns
    .map((x) => `M${x - 16} 402V666M${x + 16} 402V666`)
    .join("");
  const capitals = columns
    .map((x) => `M${x - 28} 388h56v14h-56zM${x - 19} 409h38`)
    .join("");
  const bases = columns.map((x) => `M${x - 26} 666h52v14h-52z`).join("");
  const flutes = columns.map((x) => `M${x} 416V656`).join("");
  const windows = [900, 1028, 1372, 1500]
    .map(
      (x) =>
        `M${x - 24} 486h48v130h-48zM${x} 486V616M${x - 24} 528h48M${x - 32} 476h64M${x - 30} 622h60`,
    )
    .join("");
  const steps = [0, 1, 2, 3]
    .map((i) => {
      const y = 712 + i * 12;
      const left = 770 - i * 34;
      const right = 1630 + i * 34;
      return `M${left} ${y}H${right}M${left} ${y}V${y + 12}M${right} ${y}V${y + 12}`;
    })
    .join("");
  const pigeonholes = [2018, 2066, 2114, 2162]
    .map((x) => `M${x} 520V700`)
    .join("");
  const shelves = [556, 592, 628, 664].map((y) => `M1970 ${y}H2210`).join("");
  // The wall clock's twelve hour marks, longer at the quarters.
  const clockTicks = Array.from({ length: 12 }, (_, hour) => {
    const angle = (hour * Math.PI) / 6;
    const inner = hour % 3 === 0 ? 30 : 35;
    const x = Math.sin(angle);
    const y = -Math.cos(angle);
    return `M${round(2090 + x * inner)} ${round(432 + y * inner)}L${round(2090 + x * 40)} ${round(432 + y * 40)}`;
  }).join("");
  return (
    <Sketch {...props} viewBox="0 170 2400 620" align="xMidYMax slice">
      {/* Ground line, long enough to reach both edges of any screen. */}
      <Line d="M-2400 760H4800M-2400 768H4800" />
      {/* Regulating lines: axis, circle and triangle on the roof's apex. */}
      <Guide
        d={`M1200 176V788${ring(1200, 476, 270)}M668 760L1200 206L1732 760M600 438H1800`}
      />
      <g className="vbs-splash-portico">
        <Tone d="M824 388h752v292H824zM845 330L1200 222L1555 330z" />
        {/* Steps, podium, columns, entablature and pediment */}
        <Line d={steps} />
        <Line d={box(800, 680, 800, 32)} />
        <Line d={`${shafts}${capitals}${bases}`} />
        <Guide d={flutes} />
        <Line
          d={`${box(820, 340, 760, 48)}M820 372H1580M792 330H1608M804 340H1596`}
        />
        <Line d="M792 330L1200 206L1608 330M845 330L1200 222L1555 330" />
        {/* The winged envelope carved into the frieze identifies the post office. */}
        <Line d="M1178 344h44v24h-44zM1178 344l22 14 22-14M1178 349h-34l10 7h24m0 5h-16l8 6h8M1222 349h34l-10 7h-24m0 5h16l-8 6h-8" />
        <Line d={`${perforated(1175, 256, 50, 58, 2.4)}M1185 266h30v38h-30z`} />
        <Accent d="M1189 296l6-9 5 6 5-5 6 8" />
        {/* Arched door with its keystone, and four tall windows */}
        <Line d="M1128 680V520a72 72 0 0 1 144 0V680M1144 680V524a56 56 0 0 1 112 0V680M1200 468V680M1144 524H1256M1192 448l-3-12h22l-3 12" />
        <Line d={windows} />
      </g>
      {/* Email rises on the left of the door, fax on the right. */}
      <Accent d="M1144 696H824C760 696 696 650 688 468M680 478l8-10 8 10M1256 696H1576C1640 696 1704 650 1712 468M1704 478l8-10 8 10" />
      <Line
        d={`${box(658, 416, 60, 40, 4)}M658 416L688 440L718 416M622 426h22M614 436h26M626 446h14`}
      />
      <Line
        d={`${box(1684, 424, 56, 32, 4)}M1692 424V406h30l8 8v10M1698 414h18M1698 420h12M1694 440h16M1694 447h10M1724 440h8M1724 447h8`}
      />
      <g className="vbs-splash-wings">
        {/* The post route walks down the steps to the letterbox. */}
        <Accent d="M1262 702C1420 712 1520 752 1660 752C1748 752 1770 616 1818 616M1810 608l8 8-8 8" />
        <Tone d="M1830 560h96v84h-96z" />
        <Line d="M1878 760V644M1830 644V586a48 34 0 0 1 96 0V644zM1852 600h52M1926 600h16v-20h-16" />
        {/* Drafting table: the same elevation on the sheet, parallel rule,
            set square and lamp. */}
        <Tone d="M190 500h340v200H190z" />
        <Line
          d={`${box(190, 500, 340, 200)}${box(214, 522, 240, 150, 4)}M244 574L334 548L424 574M240 574H428M244 580H424M256 584V636M286 584V636M316 584V636M352 584V636M382 584V636M412 584V636M322 642V616a12 12 0 0 1 24 0V642M240 642H428M236 648H432`}
        />
        <Line d="M176 646h12v36h-12zM188 656H512M188 666H512M466 650L522 650L466 594Z" />
        <Line
          d={`M530 500L590 440L562 410${ring(530, 500, 6)}${ring(590, 440, 5)}M562 410L526 422L540 454Z`}
        />
        <Guide d="M534 448L456 522M548 452L526 522" />
        <Line d="M262 700L246 760M458 700L474 760M254 730H466" />
        <DimensionH x1={190} x2={530} y={482} label="841" />
        {/* Sorting cabinet under the post office clock. The lettered
            postmark stays the footer's: the page shows it once. */}
        <Line d={`${box(1970, 520, 240, 180)}${pigeonholes}${shelves}`} />
        <Accent d="M1978 528h32v20h-32zM1978 528l16 11 16-11M2170 600h32v20h-32zM2170 600l16 11 16-11" />
        <Line d="M2026 548h18M2074 584h14M2122 548h16M2074 656h16M1982 620h18M2122 692h14M2170 548h16M2026 692h12M1986 700V760M2194 700V760" />
        <Line
          d={`M2090 386V366M2076 366H2104${ring(2090, 432, 46)}${ring(2090, 432, 41)}${clockTicks}M2090 432L2073.6 420.5${ring(2090, 432, 3)}`}
        />
        <Accent d="M2090 432L2116 417" />
        {/* Title block in the sheet's corner */}
        <Line d={`${box(2096, 206, 132, 44, 4)}M2162 206V250`} />
        <Label x={2129} y={233}>
          1:200
        </Label>
        <Label x={2195} y={233}>
          A1
        </Label>
      </g>
    </Sketch>
  );
}

/**
 * A line-art postmark: double ring, place, signature, date and cancellation
 * waves. The VBS edition uses it in the shared footer, where guteneo.com
 * shows its printed stamp. The footer's endorsement names Victor Buck
 * Services, so the postmark does not repeat it.
 */
export function PostmarkSketch({
  className,
  date = "28.11.2026",
}: {
  className?: string;
  date?: string;
}) {
  return (
    <svg
      className={className ? `blueprint-sketch ${className}` : "blueprint-sketch"}
      viewBox="0 0 300 150"
      data-draw="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path id="postmark-top" d="M30 75a45 45 0 0 1 90 0" />
      </defs>
      <path className="bs-line" d={`${ring(75, 75, 58)}${ring(75, 75, 51)}`} />
      <path className="bs-guide" d={ring(75, 75, 36)} />
      <path className="bs-accent" d={cancellation(140, 50, 144, 5)} />
      <text className="bs-postmark">
        <textPath href="#postmark-top" startOffset="50%" textAnchor="middle">
          LUXEMBOURG
        </textPath>
      </text>
      <text
        className="bs-postmark bs-postmark-center"
        x="75"
        y="76"
        textAnchor="middle"
      >
        guteneo
      </text>
      <text className="bs-postmark" x="75" y="92" textAnchor="middle">
        {date}
      </text>
    </svg>
  );
}

/**
 * The large stamp closing the VBS homepage: the splash's post office engraved
 * in a perforated frame and franked with cancellation waves. The footer just
 * below keeps the postmark, so the two motifs never repeat each other.
 */
export function StampSketch({ className }: { className?: string }) {
  const columns = [84, 100, 116, 140, 156, 172];
  const shafts = columns
    .map((x) => `M${x - 3} 140V198M${x + 3} 140V198`)
    .join("");
  const capitals = columns
    .map((x) => `M${x - 5} 134h10v6h-10zM${x - 5} 198h10v4h-10z`)
    .join("");
  const windows = [92, 108, 148, 164]
    .map((x) => `M${x - 4} 160h8v24h-8z`)
    .join("");
  return (
    <svg
      className={className ? `blueprint-sketch ${className}` : "blueprint-sketch"}
      viewBox="0 0 280 290"
      data-draw="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="bs-tone" d="M40 40h176v206H40z" />
      <path className="bs-line" d={perforated(24, 24, 208, 238, 3)} />
      <path className="bs-line" d="M40 40h176v206H40z" />
      <path
        className="bs-guide"
        d={`${ring(128, 156, 66)}M128 84V232M52 222H204`}
      />
      <path
        className="bs-line"
        d={`M66 216H190M72 210H184M76 202H180${shafts}${capitals}${box(78, 120, 100, 14, 3)}M72 120L128 103L184 120M120 202V172a8 8 0 0 1 16 0V202${windows}${ring(128, 112, 4)}`}
      />
      <path className="bs-accent" d="M122 123h12v8h-12zM122 123l6 4 6-4" />
      <path className="bs-accent" d={cancellation(150, 30, 108, 4)} />
    </svg>
  );
}

/**
 * Film posters of the VBS edition: a large postage stamp on navy, its
 * perforation hugging the frame at any aspect ratio, with the dispatch
 * routes (introduction film) or the four roles (roles film) and a Luxembourg
 * postmark. The centre stays open for the shared play control.
 */
export function FilmPoster({ film }: { film: "introduction" | "roles" }) {
  const person = (x: number, y: number) =>
    `${ring(x, y - 16, 16)}M${x - 32} ${y + 38}a32 32 0 0 1 64 0`;
  return (
    <div className="vbs-film-poster" aria-hidden="true">
      <svg
        className="vbs-film-poster-frame"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        focusable="false"
      >
        <rect x="2.2" y="3.6" width="95.6" height="92.8" className="vbs-film-perforation" />
        <rect x="4.6" y="8.2" width="90.8" height="83.6" className="vbs-film-rule" />
      </svg>
      <svg
        className="blueprint-sketch vbs-film-poster-art"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        data-draw="none"
        focusable="false"
      >
        <Guide d={`${ring(800, 450, 150)}${ring(800, 450, 230)}M120 450H1480M800 110V790`} />
        {film === "introduction" ? (
          <>
            <Tone d="M290 290h190v270H290z" />
            <Line d={`M290 290h150l40 40v230H290zM440 290v40h40M320 360h120M320 390h130M320 420h100M320 470h80`} />
            <DimensionH x1={290} x2={480} y={600} label="210" />
            <Line d="M488 450H640" />
            <Accent d="M960 450C1040 450 1060 330 1150 330M960 450H1150M960 450C1040 450 1060 570 1150 570" />
            <Line d={`${box(1160, 300, 110, 64, 6)}M1160 300L1215 338L1270 300${box(1160, 422, 110, 56, 6)}M1176 422V398h56l12 12v12M1180 446h30M1180 458h20${box(1160, 538, 110, 64, 6)}M1236 548h22v26h-22zM1176 574h36M1176 586h22`} />
            <Label x={1100} y={318}>
              01
            </Label>
            <Label x={1100} y={440}>
              02
            </Label>
            <Label x={1100} y={598}>
              03
            </Label>
          </>
        ) : (
          <>
            <Tone d="M690 150h220v120H690z" />
            <Line d={`${box(690, 150, 220, 120, 8)}${person(800, 214)}`} />
            <Guide d="M800 270V330M330 330H1270" />
            <Line d={`${box(220, 590, 220, 120, 8)}${box(530, 590, 220, 120, 8)}${box(850, 590, 220, 120, 8)}${box(1160, 590, 220, 120, 8)}`} />
            <Line d={`${person(330, 652)}${person(640, 652)}${person(960, 652)}${person(1270, 652)}`} />
            <Guide d="M330 330V590M640 330V590M960 330V590M1270 330V590" />
            <Accent d="M1450 520l9 24 24 9-24 9-9 24-9-24-24-9 24-9z" />
          </>
        )}
        <Accent d={`${ring(1360, 205, 78)}${ring(1360, 205, 68)}`} />
        <Accent d={cancellation(1046, 170, 216, 5)} />
        <defs>
          <path id={`film-postmark-${film}`} d="M1305 205a55 55 0 0 1 110 0" />
        </defs>
        <text className="bs-postmark">
          <textPath
            href={`#film-postmark-${film}`}
            startOffset="50%"
            textAnchor="middle"
          >
            LUXEMBOURG
          </textPath>
        </text>
        <text
          className="bs-postmark bs-postmark-center"
          x="1360"
          y="222"
          textAnchor="middle"
        >
          guteneo
        </text>
      </svg>
    </div>
  );
}

export const sketches = {
  dispatch: DispatchSketch,
  studio: StudioSketch,
  review: ReviewSketch,
  pricing: PricingSketch,
  stairs: StairsSketch,
  accessibility: AccessibilitySketch,
  facade: FacadeSketch,
  org: OrgSketch,
  api: ApiSketch,
  assistant: AssistantSketch,
  lifebuoy: LifebuoySketch,
  seal: SealSketch,
  press: PressSketch,
  office: OfficeSketch,
  house: HouseSketch,
  rack: RackSketch,
  key: KeySketch,
};

export type SketchName = keyof typeof sketches;

export function BlueprintSketch({
  name,
  ...props
}: SketchProps & { name: SketchName }) {
  const Component = sketches[name];
  return <Component {...props} />;
}
